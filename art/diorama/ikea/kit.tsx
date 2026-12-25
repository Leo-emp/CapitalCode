// # Fresh drawings for the Short "Why IKEA Makes You Build It Yourself" (owner rules r82/r83).
// # The world: A SCANDI HOME (soft white walls, pale birch floorboards, a sage rug, a big window of pale-blue sky) for
// # the building parts, and A DUSK WAREHOUSE (blue-grey concrete, tall racks, warm yellow lamps) for shipping. Flat
// # cardboard boxes, a tiny hex key, screws, a birch bookcase that builds itself plank by plank, a little table, a car,
// # a delivery truck, a research lab with bidding paddles. Plain text labels only, no logos. Tall canvas 1080×1920.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const WALL0 = '#FAF8F3', WALL1 = '#EEEAE0', BIRCH = '#E8CFA2', BIRCH2 = '#C9A56C', SAGE = '#9DB89A', SAGE2 = '#6F8E6B', SKY = '#BFE1F5'
export const BOX = '#D8A867', BOX2 = '#A9783E', BLUE = '#2F6BB0', BLUE2 = '#1F4C82', SUN = '#F5C531', SUN2 = '#C99A0C', INK = '#22262E', INK2 = '#6B7080'
export const CONC0 = '#1B2430', CONC1 = '#33435A', LAMP = '#FFD36A', RED = '#E0533F', GREEN = '#3DA66E', WHITE = '#FFFFFF', STEEL = '#AEB6C2', STEEL2 = '#7C8594'
export const SHADE = 'rgba(60,40,20,0.18)', SHADEN = 'rgba(0,0,0,0.42)'

export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
export const Home: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={WALL0} /><stop offset="100%" stopColor={WALL1} /></linearGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-w)`} />
    {/* # a big window with sky and a drifting cloud */}
    <rect x={620} y={380} width={320} height={420} rx={12} fill={SKY} stroke={WHITE} strokeWidth={14} />
    <line x1={780} y1={380} x2={780} y2={800} stroke={WHITE} strokeWidth={10} /><line x1={620} y1={590} x2={940} y2={590} stroke={WHITE} strokeWidth={10} />
    <ellipse cx={680 + ((f * 0.4) % 260)} cy={460} rx={50} ry={18} fill={WHITE} opacity={0.8} />
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill={BIRCH} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-40 + i * 100} y1={FLOOR} x2={-40 + i * 100} y2={H} stroke={BIRCH2} strokeWidth={3} opacity={0.5} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={6} fill={BIRCH2} />
  </g>
)
export const Warehouse: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs><linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={CONC1} /><stop offset="100%" stopColor={CONC0} /></linearGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    {[140, 500, 860].map((x, i) => <g key={i}><line x1={x} y1={180} x2={x} y2={240} stroke={STEEL2} strokeWidth={4} /><path d={`M${x - 40} 240 L${x + 40} 240 L${x + 24} 270 L${x - 24} 270 Z`} fill={STEEL} /><ellipse cx={x} cy={600} rx={200} ry={380} fill={LAMP} opacity={0.08 + 0.02 * Math.sin(f / 20 + i)} /></g>)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#121820" />
    <rect x={-40} y={FLOOR} width={W + 80} height={5} fill={LAMP} opacity={0.4} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.22 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#0C0A06" stopOpacity={k} /></radialGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-vig)`} />
  </g>
)

// ================================================================== TEXT
export type Head = [at: number, text: string, color?: string, size?: number]
export const Headline: React.FC<{ f: number; lines: Head[]; until?: number; y?: number; ink?: string }> = ({ f, lines: raw, until = 9e9, y = 320, ink = INK }) => {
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
    <rect x={-w / 2} y={-h / 2 + 5} width={w} height={h} rx={6} fill={SHADEN} opacity={0.4} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={col} />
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
    <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={RED} strokeWidth={16} strokeLinecap="round" />
  </g>
)

// ================================================================== THINGS
// # a flat cardboard box (centre, 360×90 at s=1, lying flat) — `open` lifts the lid
export const FlatBox: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number; r?: number; label?: string }> = ({ x, y, s = 1, o = 1, open = 0, r = 0, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-180} y={-45} width={360} height={90} rx={6} fill={SHADEN} opacity={0.4} transform="translate(6 8)" />
    <rect x={-180} y={-45} width={360} height={90} rx={6} fill={BOX} stroke={BOX2} strokeWidth={4} />
    <rect x={-180} y={-8} width={360} height={14} fill={BOX2} opacity={0.4} />
    {label && <text y={34} textAnchor="middle" fill={BOX2} style={TXT(30, 4)}>{label}</text>}
    {open > 0 && <rect x={-180} y={-45} width={360} height={20} rx={4} fill={BOX} stroke={BOX2} strokeWidth={4} transform={`rotate(${-50 * open} -180 -45)`} />}
  </g>
)
// # a birch bookcase (bottom centre) built to `k` 0..1 (sides, then shelves one by one)
export const Bookcase: React.FC<{ x: number; y: number; s?: number; o?: number; k?: number; books?: number }> = ({ x, y, s = 1, o = 1, k = 1, books = 0 }) => {
  const parts = Math.round(k * 7)
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={180} ry={14} fill={SHADE} />
    {parts >= 1 && <rect x={-150} y={-560} width={24} height={560} fill={BIRCH} stroke={BIRCH2} strokeWidth={4} />}
    {parts >= 2 && <rect x={126} y={-560} width={24} height={560} fill={BIRCH} stroke={BIRCH2} strokeWidth={4} />}
    {[0, 1, 2, 3, 4].map((i) => parts >= 3 + i && i < 5 ? <rect key={i} x={-126} y={-560 + i * 130} width={252} height={20} fill={BIRCH} stroke={BIRCH2} strokeWidth={4} /> : null)}
    {books > 0 && [0, 1, 2].map((r) => Array.from({ length: 6 }, (_, b) => <rect key={`${r}${b}`} x={-118 + b * 38} y={-540 + r * 130 + 30} width={30} height={100 * Math.min(1, books * 3 - r)} fill={[BLUE, SUN, SAGE, RED][(b + r) % 4]} opacity={0.9} />))}
  </g>
}
export const HexKey: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M0 0 L0 -120 Q0 -140 20 -140 L60 -140" fill="none" stroke={STEEL2} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 0 L0 -120 Q0 -140 20 -140 L60 -140" fill="none" stroke={STEEL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </g>
)
export const Screw: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-18} r={9} fill={STEEL} /><rect x={-3} y={-12} width={6} height={26} fill={STEEL2} />
  </g>
)
// # a small table (bottom centre); `legs` 0..1 takes the legs off
export const Table: React.FC<{ x: number; y: number; s?: number; o?: number; legs?: number; r?: number }> = ({ x, y, s = 1, o = 1, legs = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-160} y={-200} width={320} height={30} rx={6} fill={BIRCH} stroke={BIRCH2} strokeWidth={4} />
    {[-130, 110].map((d, k) => <rect key={k} x={d} y={-170 + legs * 0} width={20} height={170} fill={BIRCH2} opacity={legs} transform={`translate(${(1 - legs) * (k ? 120 : -120)} ${(1 - legs) * -60}) rotate(${(1 - legs) * (k ? 60 : -60)} ${d + 10} -85)`} />)}
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string }> = ({ x, y, s = 1, o = 1, t = '€' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={6} r={40} fill={SUN2} /><circle r={40} fill={SUN} /><circle r={29} fill="none" stroke={SUN2} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={SUN2} style={TXT(t.length > 2 ? 30 : 42)}>{t}</text>
  </g>
)
export const Heart: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 40 C-80 -20 -60 -90 0 -50 C60 -90 80 -20 0 40 Z" fill={RED} stroke={WHITE} strokeWidth={5} /></g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
