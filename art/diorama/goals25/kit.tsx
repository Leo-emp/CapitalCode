// # shared helpers for the "10 Financial Goals Before 25" pieces (same conventions as heropay/steps.tsx)
import React from 'react'
import { easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { type At } from '../story/kit'
import { TitleCard } from '../heropay/sets'

export const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
export const still = () => ({ x: 540, y: 960, z: 1 })
export const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }
export const H = 1.45 // # hero size in this video's sets (feet on FL, above the caption band)
export const fly = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, lift = 120) => {
  const t = easeInOut(clamp01((f - a) / d))
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t) - Math.sin(t * Math.PI) * lift, t }
}
// # the "NUMBER n" chapter card: one bold colour per goal + that goal's object growing in
const BGS: [string, string][] = [['#7FE0B4', '#1E9A60'], ['#FFC870', '#E08A20'], ['#6AB4F4', '#1F5FB8'], ['#B89AF0', '#6A3EC8'], ['#FF9A8A', '#D8443A'],
  ['#7AD8E8', '#1E8AA8'], ['#FF9AC8', '#C83A80'], ['#FFD86A', '#D89A10'], ['#9AE08A', '#3E9A2E'], ['#8AA8FF', '#3A4EC8']]
export const NumberCard: React.FC<{ n: number; f: number; at: number; children: React.ReactNode }> = ({ n, f, at, children }) => (
  <TitleCard id={`g25-t${n}`} t={f} k={pop(f, at, 8)} label={`NUMBER ${n}`} bg={BGS[(n - 1) % BGS.length]}>
    <g transform={`scale(${spring(f, at + 3)})`}>{children}</g>
  </TitleCard>
)
