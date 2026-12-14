// art/s3d/film.tsx
// -----------------------------------------------------------------------------
// Shot system for S3D films.
//   - a Shot = time range (seconds, on the voice clock) + a set + camera keys
//   - camera keys are eased; every shot also gets a tiny handheld drift so the
//     camera is never dead still (ref6: measured motion in every shot)
//   - S3DFilm lays shots end to end as Sequences and draws the 2D overlay
// -----------------------------------------------------------------------------
import { s3dMode } from './bridge'
import React from 'react'
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, Easing } from 'remotion'
import { S3DCanvas, type V3, type PostFXProps } from './look'

export type CamKey = { u: number; pos: V3; look: V3; fov?: number }
export type ShotCtx = { f: number; t: number; u: number; T: (sec: number) => number } // f = frame in shot, t = global seconds, u = 0..1 progress, T(sec) = global sec -> local frame
export type Shot = {
  id: string; from: number; to: number // seconds
  cam: CamKey[]; ease?: (x: number) => number
  post?: PostFXProps; exposure?: number; shake?: number
  scene: (c: ShotCtx) => React.ReactNode
  postAt?: (u: number) => PostFXProps // # post settings that change over the shot (e.g. blur only on the close-up end)
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]
export const EASE = Easing.bezier(0.45, 0, 0.25, 1)

export function camAt(keys: CamKey[], u: number, ease = EASE) {
  if (keys.length === 1) return { pos: keys[0].pos, look: keys[0].look, fov: keys[0].fov ?? 35 }
  let i = 0
  while (i < keys.length - 2 && u > keys[i + 1].u) i++
  const a = keys[i], b = keys[i + 1]
  const k = ease(Math.min(1, Math.max(0, (u - a.u) / Math.max(1e-6, b.u - a.u))))
  return { pos: lerp3(a.pos, b.pos, k), look: lerp3(a.look, b.look, k), fov: lerp(a.fov ?? 35, b.fov ?? 35, k) }
}

function ShotView({ shot, start = 0 }: { shot: Shot; start?: number }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const dur = (shot.to - shot.from) * fps
  const u = Math.min(1, frame / Math.max(1, dur - 1))
  const t = shot.from + frame / fps
  const c = camAt(shot.cam, u, shot.ease)
  // handheld drift: slow, small, layered sines (never dizzy)
  const s = shot.shake ?? 1
  const tt = frame / fps
  const pos: V3 = [c.pos[0] + Math.sin(tt * 0.9 + 1) * 0.012 * s, c.pos[1] + Math.sin(tt * 1.3) * 0.008 * s, c.pos[2] + Math.sin(tt * 0.7 + 2) * 0.01 * s]
  const look: V3 = [c.look[0] + Math.sin(tt * 1.1 + 3) * 0.008 * s, c.look[1] + Math.sin(tt * 0.8 + 1) * 0.006 * s, c.look[2]]
  const ctx: ShotCtx = { f: frame, t, u, T: (sec: number) => Math.round((sec - shot.from) * fps) }
  return (
    <S3DCanvas pos={pos} look={look} fov={c.fov} exposure={shot.exposure ?? 1} post={{ ...shot.post, ...(shot.postAt?.(u) ?? {}), frame }}
      dump={s3dMode() === 'dump' ? { frame: start + frame, shot: shot.id, post: { ...(shot.postAt?.(u) ?? {}), look } } : undefined}>
      {shot.scene(ctx)}
    </S3DCanvas>
  )
}

// Frame span of each shot. Start and end are both rounded from seconds the SAME way, so a shot
// that ends where the next begins always meets it exactly. (Rounding start and length separately
// left one-frame gaps: an empty frame flashed mid-video in incomes3 v2 at f873.) The last shot
// is stretched to the composition's end so the final frame is never empty.
export function shotSpans(shots: Shot[], fps: number, total: number) {
  return shots.map((s, i) => {
    const start = Math.round(s.from * fps)
    const end = i === shots.length - 1 ? Math.max(total, Math.round(s.to * fps)) : Math.round(s.to * fps)
    return { start, dur: Math.max(1, end - start) }
  })
}

export function S3DFilm({ shots, overlay }: { shots: Shot[]; overlay?: React.ReactNode }) {
  const { fps, durationInFrames } = useVideoConfig()
  const spans = shotSpans(shots, fps, durationInFrames)
  // # bridge modes: "overlay" = only the 2D layer on transparent (laid over the Blender video)
  if (s3dMode() === 'overlay') return <AbsoluteFill>{overlay}</AbsoluteFill>
  return (
    <AbsoluteFill style={{ background: '#1b1410' }}>
      {shots.map((s, i) => (
        <Sequence key={s.id} from={spans[i].start} durationInFrames={spans[i].dur}>
          <ShotView shot={s} start={spans[i].start} />
        </Sequence>
      ))}
      {s3dMode() === 'dump' ? null : overlay}
    </AbsoluteFill>
  )
}

// # helpers for acting on the voice clock
export const at = (t: number, sec: number) => t >= sec // has this word been spoken yet?
export const ramp = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))
export const blinkAt = (f: number, seed = 0) => { const p = (f + seed * 37) % 97; return p < 3 ? 1 - Math.abs(p - 1.5) / 1.5 : 0 }
