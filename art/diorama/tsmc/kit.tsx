// # Fresh drawings for the Short "Almost Every AI Chip Is Made by One Company" (owner rules r82/r83).
// # The world: BLUEPRINT DAY + CLEAN-ROOM NIGHT — a pale sky-blue blueprint paper with a fine white grid for the design
// # parts (architects, plans, paper planes), and a deep indigo clean-room night lit by mint and violet strips for the
// # factory, the chips and the money. An iridescent silicon wafer, a glowing chip with gold pins, a big white fab building
// # with a TSMC sign on a little green island marked TAIWAN, rolled blueprints, a server rack. Plain company names as
// # labels, no logos. Tall canvas 1080×1920; content inside x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const PAPER0 = '#E4F1FA', PAPER1 = '#C9E1F2', GRID = '#FFFFFF', BLUE = '#2F6FB5', BLUE2 = '#1D4E86', NAVYI = '#16234A'
export const NIGHT0 = '#0B0F2A', NIGHT1 = '#1B1F52', MINT = '#43E6B5', MINT2 = '#1FA982', VIOLET = '#8D6BFF', LIME = '#B8F04A'
export const GOLD = '#F2C14E', GOLD2 = '#C08F1E', CORAL = '#F2675A', WHITE = '#FFFFFF', SILVER = '#E3E8F2', SILVER2 = '#AAB4C8', NV = '#76B900'
export const SHADE = 'rgba(20,40,80,0.2)', SHADEN = 'rgba(0,0,0,0.4)'

// # fades in from a, out AFTER b (the next beat cross-fades over it)
export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
export const Blueprint: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs><linearGradient id={`${id}-p`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F2F8FD" /><stop offset="100%" stopColor={PAPER0} /></linearGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-p)`} />
    {Array.from({ length: 23 }, (_, i) => <line key={`v${i}`} x1={i * 48} y1={0} x2={i * 48} y2={FLOOR} stroke={BLUE} strokeWidth={1} opacity={i % 4 === 0 ? 0.16 : 0.07} />)}
    {Array.from({ length: 27 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 48} x2={W} y2={i * 48} stroke={BLUE} strokeWidth={1} opacity={i % 4 === 0 ? 0.16 : 0.07} />)}
    <circle cx={880} cy={380 + 6 * Math.sin(f / 40)} r={90} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="6 8" opacity={0.25} />
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill={PAPER1} />
    <rect x={-40} y={FLOOR} width={W + 80} height={6} fill={BLUE} opacity={0.35} />
  </g>
)
export const CleanRoom: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={NIGHT1} /><stop offset="100%" stopColor={NIGHT0} /></linearGradient>
      <radialGradient id={`${id}-g`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={VIOLET} stopOpacity={0.45} /><stop offset="100%" stopColor={VIOLET} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-n)`} />
    <ellipse cx={500} cy={780} rx={600} ry={480} fill={`url(#${id}-g)`} />
    {/* # ceiling light strips */}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={80 + i * 240} y={200} width={160} height={8} rx={4} fill={MINT} opacity={0.35 + 0.15 * Math.sin(f / 25 + i)} />)}
    {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={(i * 197) % W} cy={260 + ((i * 131 + f * 0.5) % 900)} r={2} fill={MINT} opacity={0.3} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#070A1E" />
    <rect x={-40} y={FLOOR} width={W + 80} height={5} fill={MINT} opacity={0.5} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000814" stopOpacity={k} /></radialGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-vig)`} />
  </g>
)

// ================================================================== TEXT
export type Head = [at: number, text: string, color?: string, size?: number]
export const Headline: React.FC<{ f: number; lines: Head[]; until?: number; y?: number; ink?: string }> = ({ f, lines: raw, until = 9e9, y = 320, ink = NAVYI }) => {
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
export const Label: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number }> = ({ x, y, t, o = 1, size = 46, col = BLUE, tc = WHITE, s = 1 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={8} fill={SHADEN} opacity={0.5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={col} />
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
    <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={CORAL} strokeWidth={16} strokeLinecap="round" />
  </g>
)

// ================================================================== THINGS
// # a glowing chip (centre, 260 wide at s=1) with gold pins; `label` on its lid, `glow` 0..1
export const Chip: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; label?: string; glow?: number; f?: number; col?: string }> = ({ x, y, s = 1, o = 1, r = 0, label, glow = 0, f = 0, col = '#2A2F5E' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <rect x={-170} y={-170} width={340} height={340} rx={50} fill={MINT} opacity={0.25 * glow * (0.8 + 0.2 * Math.sin(f / 6))} />}
    {[0, 1, 2, 3].map((side) => <g key={side} transform={`rotate(${side * 90})`}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-96 + i * 30} y={-158} width={14} height={34} rx={4} fill={GOLD} />)}</g>)}
    <rect x={-130} y={-130} width={260} height={260} rx={22} fill={col} stroke={SILVER2} strokeWidth={5} />
    <rect x={-96} y={-96} width={192} height={192} rx={12} fill="#3A4180" />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-70 + k * 50} -96 L${-70 + k * 50} ${-40 + k * 20} L${-20 + k * 40} ${-10 + k * 20}`} fill="none" stroke={MINT} strokeWidth={4} opacity={0.6} />)}
    {label && <text y={18} textAnchor="middle" fill={WHITE} style={TXT(label.length > 6 ? 44 : 56, 3)}>{label}</text>}
  </g>
)
// # an iridescent wafer (centre) covered in a grid of tiny chips
export const Wafer: React.FC<{ x: number; y: number; r: number; o?: number; f: number; rot?: number }> = ({ x, y, r, o = 1, f, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <defs><linearGradient id="ts-wafer" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#9FD8FF" /><stop offset="35%" stopColor="#C9A8FF" /><stop offset="65%" stopColor="#8FF5D2" /><stop offset="100%" stopColor="#FFD88F" /></linearGradient>
      <clipPath id="ts-wclip"><circle r={r} /></clipPath></defs>
    <circle r={r + 8} fill={SHADEN} transform="translate(8 12)" />
    <circle r={r} fill="url(#ts-wafer)" />
    <g clipPath="url(#ts-wclip)">{Array.from({ length: 13 * 13 }, (_, i) => { const gx = (i % 13) - 6, gy = Math.floor(i / 13) - 6, s = (2 * r) / 13
      return <rect key={i} x={gx * s - s / 2 + 2} y={gy * s - s / 2 + 2} width={s - 4} height={s - 4} fill="#FFFFFF" opacity={0.18 + 0.12 * Math.sin(f / 10 + i)} /> })}</g>
    <path d={`M${-r * 0.15} ${r} L${r * 0.15} ${r} L0 ${r - 12} Z`} fill={NIGHT0} />
  </g>
)
// # the TSMC fab (bottom centre): a long white building with clean-room windows, ducts and a sign; `on` lights 0..1
export const Fab: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; lit?: number; sign?: string }> = ({ x, y, s = 1, o = 1, f, lit = 1, sign = 'TSMC' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={8} rx={360} ry={26} fill={SHADEN} />
    <rect x={-320} y={-300} width={640} height={300} rx={14} fill={SILVER} stroke={SILVER2} strokeWidth={5} />
    <rect x={-320} y={-300} width={640} height={50} rx={14} fill={WHITE} />
    {[-220, -60, 100].map((d, k) => <g key={k}><rect x={d} y={-400} width={60} height={110} rx={6} fill={SILVER2} /><circle cx={d + 30} cy={-410 - ((f / 2 + k * 20) % 40)} r={14} fill={WHITE} opacity={0.35} /></g>)}
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-290 + i * 60} y={-210} width={44} height={70} rx={6} fill={i % 3 === Math.floor(f / 15) % 3 ? MINT : '#9FD0E8'} opacity={0.6 + 0.4 * lit} />)}
    <rect x={-60} y={-110} width={120} height={110} rx={6} fill="#9FB3C8" />
    <rect x={130} y={-370} width={200} height={70} rx={10} fill={CORAL} /><text x={230} y={-322} textAnchor="middle" fill={WHITE} style={TXT(56, 6)}>{sign}</text>
  </g>
)
// # a little green island (centre) with a TAIWAN label
export const Island: React.FC<{ x: number; y: number; s?: number; o?: number; f: number }> = ({ x, y, s = 1, o = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={20} rx={420} ry={60} fill="#3A7BC8" opacity={0.6} />
    {[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={20} rx={420 + k * 30 + ((f / 2) % 30)} ry={60 + k * 8} fill="none" stroke={WHITE} strokeWidth={2} opacity={0.3 - k * 0.08} />)}
    <path d="M-80 10 Q-120 -40 -60 -90 Q-10 -150 40 -110 Q90 -60 70 0 Q40 40 -80 10 Z" fill="#5FBF6A" stroke="#3E8F49" strokeWidth={5} />
    <text y={90} textAnchor="middle" fill={WHITE} style={TXT(44, 6)}>TAIWAN</text>
  </g>
)
// # a rolled blueprint / plan sheet (centre) with a chip drawing
export const Plan: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; title?: string; draw?: number }> = ({ x, y, s = 1, o = 1, r = 0, title = 'CHIP PLAN', draw = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-160} y={-120} width={320} height={240} rx={10} fill={SHADE} transform="translate(8 10)" />
    <rect x={-160} y={-120} width={320} height={240} rx={10} fill={BLUE} stroke={WHITE} strokeWidth={4} />
    <rect x={-60} y={-60} width={120} height={120} rx={10} fill="none" stroke={WHITE} strokeWidth={4} strokeDasharray={`${480 * draw} 480`} />
    {draw > 0.5 && [0, 1, 2, 3].map((k) => <line key={k} x1={-60 + k * 40} y1={-60} x2={-60 + k * 40} y2={-80} stroke={WHITE} strokeWidth={3} />)}
    <text y={100} textAnchor="middle" fill={WHITE} style={TXT(32, 3)}>{title}</text>
  </g>
)
// # a server rack (bottom centre) with blinking lights; `chip` 0..1 slides a chip out of its front
export const Rack: React.FC<{ x: number; y: number; s?: number; o?: number; f: number }> = ({ x, y, s = 1, o = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={170} ry={18} fill={SHADEN} />
    <rect x={-140} y={-620} width={280} height={620} rx={14} fill="#20264F" stroke="#3A4180" strokeWidth={6} />
    {Array.from({ length: 9 }, (_, r) => <g key={r}><rect x={-118} y={-596 + r * 66} width={236} height={52} rx={6} fill="#2C336A" />
      {[0, 1, 2].map((k) => <circle key={k} cx={-96 + k * 22} cy={-570 + r * 66} r={6} fill={(r + k + Math.floor(f / 6)) % 4 === 0 ? MINT : '#4A5292'} />)}</g>)}
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string }> = ({ x, y, s = 1, o = 1, t = '$' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={6} r={40} fill={GOLD2} /><circle r={40} fill={GOLD} /><circle r={29} fill="none" stroke={GOLD2} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={GOLD2} style={TXT(t.length > 2 ? 30 : 42)}>{t}</text>
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
