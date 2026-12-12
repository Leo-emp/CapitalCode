// art/s3d/acting.ts
// -----------------------------------------------------------------------------
// Cast acting for the 3D Shorts studio (spec §6b level 3). Pure functions that
// return what a <HeroCard> needs at time t: pose, feet position, facing,
// squash (anticipation / landing) and hop (small jump). The cast is the
// approved 2D HD rig (art/rig); nothing here draws.
//   walkPath  walk along timed waypoints (walk cycle while moving, idle when still)
//   enter/exit walk in / out of the set
//   react     surprise / joy / worry / nod, with anticipation + overshoot
//   gestureOn hand gesture on each stressed word
//   handOff   giver reaches, item hops across, taker receives
//   lookAt    face a target
// -----------------------------------------------------------------------------
import { cyclePose, getPose, mixPose, type Pose, type PoseId } from '../rig/pose'
import { arc } from './act'
import type { V3 } from './look'

export const FPS = 30
export type ActState = { pose: Pose; p: V3; flip: boolean; squash: number; hop: number }
type WP = { at: number; p: V3 }

const IDLE = () => getPose('idle')
const smooth = (k: number) => k * k * (3 - 2 * k)

export function walkPath(t: number, path: WP[], stride = 14): ActState {
  const first = path[0], last = path[path.length - 1]
  if (t <= first.at) return { pose: IDLE(), p: first.p, flip: false, squash: 1, hop: 0 }
  if (t >= last.at) {
    const prev = path[path.length - 2] ?? first
    return { pose: IDLE(), p: last.p, flip: last.p[0] < prev.p[0], squash: 1, hop: 0 }
  }
  let i = 0
  while (t > path[i + 1].at) i++
  const a = path[i], b = path[i + 1]
  const k = smooth((t - a.at) / (b.at - a.at))
  const p: V3 = [a.p[0] + (b.p[0] - a.p[0]) * k, a.p[1] + (b.p[1] - a.p[1]) * k, a.p[2] + (b.p[2] - a.p[2]) * k]
  const moving = Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]) > 1e-6
  // # ease the walk cycle in/out over 0.15 s at each end of the segment
  const w = moving ? Math.min(1, (t - a.at) / 0.15, (b.at - t) / 0.15) : 0
  const pose = moving ? mixPose(IDLE(), cyclePose(t * FPS, 'walkA', 'walkB', stride), w) : IDLE()
  return { pose, p, flip: b.p[0] < a.p[0], squash: 1, hop: 0 }
}

// # walk in / out at ~1.1 m/s
const walkTime = (a: V3, b: V3, speed: number) => Math.hypot(b[0] - a[0], b[2] - a[2]) / speed
export const enter = (t: number, t0: number, from: V3, to: V3, speed = 1.1) => walkPath(t, [{ at: t0, p: from }, { at: t0 + walkTime(from, to, speed), p: to }])
export const exit = enter

// # reactions: 0.1 s anticipation dip → pose (+ hop for joy/surprise) → settle back to idle by 0.8 s
const REACT: Record<'surprise' | 'joy' | 'worry' | 'nod', { pose: PoseId; expression: Pose['expression']; hop: number }> = {
  surprise: { pose: 'shock', expression: 'shocked', hop: 0.05 },
  joy: { pose: 'celebrate', expression: 'smiling', hop: 0.08 },
  worry: { pose: 'nervous', expression: 'worried', hop: 0 },
  nod: { pose: 'nodA', expression: 'smiling', hop: 0 },
}
export function react(t: number, t0: number, kind: keyof typeof REACT): { pose: Pose; squash: number; hop: number } {
  const a = t - t0
  if (a < 0 || a >= 0.8) return { pose: IDLE(), squash: 1, hop: 0 }
  const r = REACT[kind]
  const target = kind === 'nod' ? cyclePose(t * FPS, 'nodA', 'nodB', 10) : getPose(r.pose)
  if (a < 0.1) return { pose: IDLE(), squash: 1 - 0.06 * Math.sin((a / 0.1) * Math.PI / 2), hop: 0 }
  const inW = Math.min(1, (a - 0.1) / 0.12), outW = Math.min(1, (0.8 - a) / 0.2)
  const pose = { ...mixPose(IDLE(), target, Math.min(inW, outW)), expression: r.expression }
  const hk = (a - 0.1) / 0.35
  return { pose, squash: 1, hop: hk < 1 ? r.hop * Math.sin(hk * Math.PI) : 0 }
}

// # a hand gesture for 0.6 s after each stressed word (cycles point / explain / countOne)
const GESTURES: PoseId[] = ['point', 'explain', 'countOne']
export function gestureOn(t: number, stressTimes: number[], base: Pose): Pose {
  for (let i = 0; i < stressTimes.length; i++) {
    const a = t - stressTimes[i]
    if (a >= 0 && a < 0.6) return mixPose(base, getPose(GESTURES[i % GESTURES.length]), Math.sin((a / 0.6) * Math.PI))
  }
  return base
}

// # hand-off: giver offers from t0-0.3, item hops giver hand → taker hand over `dur`, taker receives
export function handOff(t: number, t0: number, giver: V3, taker: V3, dur = 0.7, handY = 1.1) {
  const dir = Math.sign(taker[0] - giver[0]) || 1
  const gh: V3 = [giver[0] + 0.25 * dir, giver[1] + handY, giver[2]]
  const th: V3 = [taker[0] - 0.25 * dir, taker[1] + handY, taker[2]]
  const giving = t >= t0 - 0.3 && t < t0 + dur * 0.6
  const taking = t >= t0 + dur * 0.3 && t < t0 + dur + 0.4
  return {
    giverPose: giving ? getPose('offer') : IDLE(),
    takerPose: taking ? getPose('receive') : IDLE(),
    item: t < t0 ? gh : (arc(t, t0, dur, gh, th, 0.15) ?? gh),
  }
}

export const lookAt = (from: V3, target: V3) => ({
  flip: target[0] < from[0],
  headTilt: Math.max(-12, Math.min(12, (Math.atan2(target[1] - from[1], Math.hypot(target[0] - from[0], target[2] - from[2]) || 1) * 180) / Math.PI * 0.5)),
})
