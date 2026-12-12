// art/s3d/ui.tsx
// -----------------------------------------------------------------------------
// Overlay layer for the 3D Shorts studio (ref7 look, spec §7):
//   Karaoke    big captions: said words white, coming words grey, numbers/key words yellow
//   HudRow     monospace counter panels at the top (only in the lines that say the number)
//   WorldLabel camera-facing pill that hangs over an object in the 3D world
//   textLoad   how many text items are on screen (gate: ≤ 3 besides captions)
// Logic lives in small pure functions so it is tested; the components only draw.
// -----------------------------------------------------------------------------
import React, { useRef } from 'react'
import * as THREE from 'three'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { useFrame, useThree } from '@react-three/fiber'
import { label } from './mats'
import type { V3 } from './look'

export const MONO = 'JetBrains Mono, monospace'
export const KEY = '#ffcf3f'

export type DataWord = { t: string; s: number; e: number; sid: string }
export type CapLine = { from: number; to: number; words: { w: string; s: number; key?: boolean }[] }

const bare = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '')
const isKey = (w: string, keys: Set<string>) => /[\d$%]/.test(w) || keys.has(bare(w))

// # caption lines: one sentence never shares a line with another; ≤ maxChars per line
export function buildLines(words: DataWord[], keyWords: Set<string>, maxChars = 22): CapLine[] {
  const raw: { s: number; words: CapLine['words'] }[] = []
  let cur: CapLine['words'] = [], sid = '', len = 0
  const flush = () => { if (cur.length) raw.push({ s: cur[0].s, words: cur }); cur = []; len = 0 }
  for (const w of words) {
    const add = (cur.length ? 1 : 0) + w.t.length
    if (w.sid !== sid || (cur.length && len + add > maxChars)) flush()
    sid = w.sid
    cur.push({ w: w.t, s: w.s, ...(isKey(w.t, keyWords) ? { key: true } : {}) })
    len += cur.length > 1 ? add : w.t.length
  }
  flush()
  const lastE = words.length ? words[words.length - 1].e : 0
  return raw.map((l, i) => ({ from: l.s, to: i + 1 < raw.length ? raw[i + 1].s : lastE + 0.6, words: l.words }))
}

export const lineAt = (lines: CapLine[], t: number) => lines.find((l) => t >= l.from && t < l.to) ?? null

export const textLoad = (t: number, items: { from: number; to: number }[]) => items.filter((i) => t >= i.from && t < i.to).length

// -----------------------------------------------------------------------------
// components
// -----------------------------------------------------------------------------
export function Karaoke({ lines, top = 1500 }: { lines: CapLine[]; top?: number }) {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps
  const L = lineAt(lines, t)
  if (!L) return null
  return (
    <AbsoluteFill style={{ alignItems: 'center' }}>
      <div style={{ position: 'absolute', top, display: 'flex', gap: 18, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 74, WebkitTextStroke: '4px rgba(10,12,16,0.95)', paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,0.45)', whiteSpace: 'nowrap' } as React.CSSProperties}>
        {L.words.map((w, i) => <span key={i} style={{ color: t < w.s ? 'rgba(255,255,255,0.45)' : w.key ? KEY : '#ffffff' }}>{w.w}</span>)}
      </div>
    </AbsoluteFill>
  )
}

export type PanelSpec = { label: string; value: string; col: string }
function Panel({ p, scale = 1 }: { p: PanelSpec; scale?: number }) {
  return (
    <div style={{ width: 300, height: 104, transform: `scale(${scale})`, background: 'rgba(14,18,24,0.84)', border: '2px solid rgba(255,255,255,0.10)', borderRadius: 16, padding: '14px 20px', boxSizing: 'border-box', fontFamily: MONO }}>
      <div style={{ color: '#9aa3ad', fontSize: 22, letterSpacing: 1.5 }}>{p.label}</div>
      <div style={{ color: p.col, fontSize: 44, fontWeight: 700, marginTop: 2 }}>{p.value}</div>
    </div>
  )
}
// # panels are passed per frame by the video (values count live); shown between from/to (seconds)
export function HudRow({ panels, from, to, top = 120 }: { panels: PanelSpec[]; from: number; to: number; top?: number }) {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps
  if (t < from || t >= to) return null
  const k = Math.min(1, (t - from) / 0.2), o = Math.min(1, (to - t) / 0.2)
  return (
    <AbsoluteFill style={{ flexDirection: 'row', justifyContent: 'center', gap: 22, paddingTop: top, opacity: Math.min(k, o) }}>
      {panels.map((p, i) => <Panel key={i} p={p} scale={0.9 + 0.1 * k} />)}
    </AbsoluteFill>
  )
}

// # world label: dark rounded pill with monospace text, always facing the camera
function pillTex(text: string, col: string) {
  return label('pill' + text + col, 512, 128, (g) => {
    g.clearRect(0, 0, 512, 128); g.fillStyle = 'rgba(16,20,26,0.92)'; g.beginPath(); g.roundRect(6, 10, 500, 108, 22); g.fill()
    g.lineWidth = 6; g.strokeStyle = col; g.stroke()
    g.fillStyle = col; g.font = `700 ${text.length > 12 ? 46 : 64}px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 66)
  })
}
export function WorldLabel({ p, text, col = '#5ee08a', w = 0.42, s = 1 }: { p: V3; text: string; col?: string; w?: number; s?: number }) {
  const cam = useThree((st) => st.camera)
  const ref = useRef<THREE.Mesh>(null)
  useFrame(() => { if (ref.current) ref.current.quaternion.copy(cam.quaternion) })
  if (s <= 0) return null
  return (
    <mesh ref={ref} position={p} scale={s} renderOrder={5}>
      <planeGeometry args={[w, w / 4]} />
      <meshBasicMaterial map={pillTex(text, col)} transparent toneMapped={false} depthTest={false} />
    </mesh>
  )
}
