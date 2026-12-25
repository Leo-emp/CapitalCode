// # Fresh drawings for the Short "Blockbuster Could Have Bought Netflix for 50 Million Dollars" (owner rules r82/r83).
// # The world: A 2000 VIDEO STORE for the story (pale sky-blue walls, royal-blue shelving packed with movie cases,
// # ticket-yellow price stickers, a returns slot, a till), and A NIGHT LIVING ROOM for what came next (deep ink-blue room
// # lit by a TV's cool glow, a sofa). Netflix = red DVD mailer envelopes; Blockbuster = a plain blue-and-yellow store sign
// # with its name as text, no logos. Tall canvas 1080×1920; content inside x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const SKY0 = '#EAF3FF', SKY1 = '#CFE1F7', ROYAL = '#1F4FB8', ROYAL2 = '#163A8A', TICKET = '#FFC928', TICKET2 = '#D99E00'
export const NRED = '#E0262E', NRED2 = '#A0141B', INK = '#16213A', INK2 = '#5A6886', WHITE = '#FFFFFF', GREEN = '#2DAA6A', GREY = '#A9B2C4'
export const NIGHT0 = '#070B1C', NIGHT1 = '#16204A', TVGLOW = '#7FD3FF', WOOD = '#8E6A4A'
export const SHADE = 'rgba(20,40,90,0.2)', SHADEN = 'rgba(0,0,0,0.45)'

export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
const CASES = ['#E0262E', '#2DAA6A', '#FFC928', '#7B5CFF', '#FF8A3D', '#1FA6B8', '#E85A9B']
export const Store: React.FC<{ f: number; id: string; shelves?: number }> = ({ f, id, shelves = 1 }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F5F9FF" /><stop offset="100%" stopColor={SKY0} /></linearGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-w)`} />
    {/* # back shelves full of movie cases */}
    <g opacity={0.17 * shelves}>
      {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-40} y={470 + r * 190} width={W + 80} height={16} fill={ROYAL2} />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-20 + i * 50} y={470 + r * 190 - 120 + ((i * 7 + r) % 3) * 6} width={40} height={114 - ((i * 7 + r) % 3) * 6} rx={3} fill={CASES[(i + r * 3) % CASES.length]} />)}</g>)}
    </g>
    {[0, 1, 2].map((i) => <rect key={i} x={140 + i * 320} y={220} width={200} height={14} rx={7} fill={WHITE} opacity={0.7 + 0.2 * Math.sin(f / 30 + i)} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill={SKY1} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-40 + i * 120} y={FLOOR} width={60} height={H} fill={WHITE} opacity={0.25} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={8} fill={ROYAL} />
  </g>
)
export const Living: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={NIGHT1} /><stop offset="100%" stopColor={NIGHT0} /></linearGradient>
      <radialGradient id={`${id}-tv`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={TVGLOW} stopOpacity={0.4} /><stop offset="100%" stopColor={TVGLOW} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    <ellipse cx={CX} cy={760} rx={560} ry={460} fill={`url(#${id}-tv)`} opacity={0.75 + 0.2 * Math.sin(f / 9)} />
    {[0, 1, 2].map((i) => <rect key={i} x={90 + i * 340} y={250} width={8} height={120} fill={TVGLOW} opacity={0.12} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#060914" />
    <rect x={-40} y={FLOOR} width={W + 80} height={4} fill={TVGLOW} opacity={0.35} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#020616" stopOpacity={k} /></radialGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-vig)`} />
  </g>
)

// ================================================================== TEXT
export type Head = [at: number, text: string, color?: string, size?: number]
export const Headline: React.FC<{ f: number; lines: Head[]; until?: number; y?: number; ink?: string }> = ({ f, lines: raw, until = 9e9, y = 330, ink = INK }) => {
  const lines = [...raw].sort((p, q) => p[0] - q[0])
  return <g>{lines.map(([a, text, color, size], k) => {
    const b = k + 1 < lines.length ? lines[k + 1][0] : until
    const o = on(f, a, 6) * (1 - easeOut(span(f, b - 6, b)))
    if (o < 0.001) return null
    const s = size ?? 96
    return <g key={k} transform={`translate(${CX} ${y}) scale(${0.95 + 0.05 * on(f, a, 8)})`} opacity={o}>
      <text y={s * 0.36} textAnchor="middle" fill={color ?? ink} style={TXT(s, 3)}>{text}</text>
    </g>
  })}</g>
}
export const Sticker: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number; r?: number }> = ({ x, y, t, o = 1, size = 46, col = TICKET, tc = INK, s = 1, r = 0 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-w / 2 + 5} y={-h / 2 + 7} width={w} height={h} rx={10} fill={SHADEN} opacity={0.45} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={col} />
    <text y={size * 0.36} textAnchor="middle" fill={tc} style={TXT(size)}>{t}</text>
  </g>
}
export const Glint: React.FC<{ f: number; at: number; x: number; y: number; col?: string }> = ({ f, at, x, y, col = WHITE }) => {
  const t = (f - at) / 18
  if (t < 0 || t > 1) return null
  const k = Math.sin(Math.PI * t)
  return <g transform={`translate(${x} ${y}) rotate(${30 * t}) scale(${k})`}><path d="M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z" fill={col} /></g>
}
export const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={WHITE} strokeWidth={28} strokeLinecap="round" />
    <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={NRED} strokeWidth={16} strokeLinecap="round" />
  </g>
)

// ================================================================== THINGS
// # a movie case (centre, 140×200 at s=1)
export const Case: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; col?: string; sticker?: string }> = ({ x, y, s = 1, o = 1, r = 0, col = NRED, sticker }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-100} width={140} height={200} rx={8} fill={SHADEN} transform="translate(6 8)" />
    <rect x={-70} y={-100} width={140} height={200} rx={8} fill={col} stroke={INK} strokeWidth={4} />
    <rect x={-56} y={-86} width={112} height={110} rx={6} fill={WHITE} opacity={0.3} />
    <circle cx={0} cy={-30} r={30} fill={WHITE} opacity={0.4} />
    {sticker && <g transform="translate(30 60) rotate(-10)"><rect x={-44} y={-22} width={88} height={44} rx={8} fill={TICKET} stroke={TICKET2} strokeWidth={3} /><text y={12} textAnchor="middle" fill={INK} style={TXT(30)}>{sticker}</text></g>}
  </g>
)
// # a red DVD mailer envelope (centre, 260×170 at s=1), `open` shows the disc peeking out
export const Envelope: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; open?: number; label?: string }> = ({ x, y, s = 1, o = 1, r = 0, open = 0, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-130} y={-85} width={260} height={170} rx={10} fill={SHADEN} transform="translate(6 8)" />
    {open > 0 && <g transform={`translate(${60 * open} ${-40 * open})`}><circle r={70} fill="#D8DEE9" stroke={GREY} strokeWidth={4} /><circle r={18} fill={WHITE} /></g>}
    <rect x={-130} y={-85} width={260} height={170} rx={10} fill={NRED} />
    <path d="M-130 -85 L0 10 L130 -85" fill="none" stroke={NRED2} strokeWidth={6} />
    <rect x={-90} y={20} width={180} height={40} rx={6} fill={WHITE} opacity={0.9} />
    {label && <text y={50} textAnchor="middle" fill={NRED2} style={TXT(34, 3)}>{label}</text>}
  </g>
)
// # the video store front (bottom centre) with a plain sign; `dim` 0..1 turns the lights off
export const StoreFront: React.FC<{ x: number; y: number; s?: number; o?: number; dim?: number; sign?: string }> = ({ x, y, s = 1, o = 1, dim = 0, sign = 'BLOCKBUSTER' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={340} ry={22} fill={SHADEN} />
    <rect x={-300} y={-340} width={600} height={340} rx={10} fill={lerp(0, 1, dim) > 0.5 ? '#4A5470' : WHITE} stroke={ROYAL2} strokeWidth={6} />
    <rect x={-320} y={-430} width={640} height={100} rx={12} fill={dim > 0.5 ? '#2A3350' : ROYAL} />
    <text y={-362} textAnchor="middle" fill={dim > 0.5 ? '#7A6A2A' : TICKET} style={TXT(70, 6)}>{sign}</text>
    {[-200, 0, 200].map((d) => <rect key={d} x={d - 80} y={-280} width={160} height={170} rx={6} fill={dim > 0.5 ? '#1E2438' : '#BFE0FF'} />)}
    <rect x={-50} y={-110} width={100} height={110} fill={ROYAL2} />
  </g>
)
// # a TV on a stand (bottom centre) with screen children
export const TV: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={300} ry={20} fill={SHADEN} />
    <rect x={-240} y={-100} width={480} height={100} rx={8} fill={WOOD} />
    <rect x={-20} y={-160} width={40} height={60} fill="#20263C" />
    <rect x={-300} y={-560} width={600} height={400} rx={18} fill="#10141F" stroke="#2A3150" strokeWidth={8} />
    <g transform="translate(0 -360)">{children}</g>
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string; col?: string }> = ({ x, y, s = 1, o = 1, t = '$', col = TICKET }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={6} r={40} fill={TICKET2} /><circle r={40} fill={col} /><circle r={29} fill="none" stroke={TICKET2} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={INK} style={TXT(t.length > 2 ? 30 : 42)}>{t}</text>
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
