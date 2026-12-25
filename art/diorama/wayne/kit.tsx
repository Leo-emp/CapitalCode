// # Fresh drawings for the Short "He Sold 10 Percent of Apple for 800 Dollars" (owner rules r82/r83).
// # The world: 1976 IN A WARM WORKSHOP — mustard, burnt orange and walnut-brown 70s tones on a toasted-cream wall with
// # pegboard and a soft lamp glow for the story, and a deep brown-black night with an amber spotlight for the risk and
// # the auction. A chunky typewriter, the founding agreement (a cream sheet with a 45/45/10 pie), a house, a car and a
// # piggy bank for "your own things", a lender in a long coat, a gleaming tower for today's Apple, an auction podium.
// # Generic drawn cast only (no likenesses), names as plain labels. Tall canvas 1080×1920; content in x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const WALL0 = '#F6E7C8', WALL1 = '#EBD2A2', MUSTARD = '#E3A92B', MUSTARD2 = '#B47E12', RUST = '#D2602D', RUST2 = '#9E4219'
export const WALNUT = '#7B4A2A', WALNUT2 = '#5A331C', OLIVE = '#7E8E3A', TEAL = '#2F8F8A', CREAM = '#FFF6E2', INK = '#2B1C12', INK2 = '#7A5E48'
export const DUSK0 = '#1A110B', DUSK1 = '#3A2414', AMBER = '#FFB547', WHITE = '#FFFFFF', RED = '#D9483A', GREEN = '#3DA66A'
export const SHADE = 'rgba(60,30,10,0.22)', SHADEN = 'rgba(0,0,0,0.38)'

// # fades in from a, out AFTER b (so the next beat cross-fades over it)
export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
// # the workshop: toasted-cream wall with 70s stripes, a pegboard, a hanging lamp glow, a walnut workbench floor
export const Shop: React.FC<{ f: number; id: string; bench?: boolean }> = ({ f, id, bench = true }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={WALL0} /><stop offset="100%" stopColor={WALL1} /></linearGradient>
      <radialGradient id={`${id}-l`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor="#FFE1A0" stopOpacity={0.75} /><stop offset="100%" stopColor="#FFE1A0" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-w)`} />
    {/* # three 70s stripes across the wall */}
    {[MUSTARD, RUST, WALNUT].map((c, i) => <rect key={i} x={-40} y={200 + i * 26} width={W + 80} height={18} fill={c} opacity={0.5} />)}
    <ellipse cx={500} cy={640 + 8 * Math.sin(f / 50)} rx={520} ry={430} fill={`url(#${id}-l)`} />
    {/* # pegboard dots */}
    {Array.from({ length: 9 * 5 }, (_, i) => <circle key={i} cx={120 + (i % 9) * 100} cy={360 + Math.floor(i / 9) * 90} r={4} fill={WALNUT} opacity={0.12} />)}
    {bench && <g><rect x={-40} y={FLOOR} width={W + 80} height={H} fill={WALNUT} /><rect x={-40} y={FLOOR} width={W + 80} height={14} fill={WALNUT2} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={-40} y1={FLOOR + 60 + i * 70} x2={W + 40} y2={FLOOR + 60 + i * 70} stroke={WALNUT2} strokeWidth={3} opacity={0.4} />)}</g>}
  </g>
)
// # the dusk: brown-black with an amber spotlight cone from the top
export const Dusk: React.FC<{ f: number; id: string; spot?: number }> = ({ f, id, spot = 500 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={DUSK1} /><stop offset="100%" stopColor={DUSK0} /></linearGradient>
      <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={AMBER} stopOpacity={0.45} /><stop offset="100%" stopColor={AMBER} stopOpacity={0.05} /></linearGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    <path d={`M${spot - 90} 180 L${spot + 90} 180 L${spot + 380} ${FLOOR} L${spot - 380} ${FLOOR} Z`} fill={`url(#${id}-s)`} opacity={0.85 + 0.1 * Math.sin(f / 30)} />
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 233) % W} cy={260 + ((i * 151 + f * 0.4) % 900)} r={2 + (i % 2)} fill={AMBER} opacity={0.25} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#120A05" />
    <ellipse cx={spot} cy={FLOOR + 10} rx={380} ry={40} fill={AMBER} opacity={0.18} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#1A0C00" stopOpacity={k} /></radialGradient></defs>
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
export const Tag: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number }> = ({ x, y, t, o = 1, size = 46, col = RUST, tc = WHITE, s = 1 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2 + 5} y={-h / 2 + 7} width={w} height={h} rx={10} fill={SHADEN} />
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
    <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={RED} strokeWidth={16} strokeLinecap="round" />
  </g>
)

// ================================================================== THINGS
// # a pie of the three shares (centre). `wayne` = Wayne's share 0..1 of the circle; extra slices (dilution) fill `others`
export const Pie: React.FC<{ x: number; y: number; r: number; parts: { v: number; col: string }[]; o?: number; s?: number; hi?: number }> = ({ x, y, r, parts, o = 1, s = 1, hi = -1 }) => {
  let a0 = -Math.PI / 2
  const tot = parts.reduce((p, q) => p + q.v, 0) || 1
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={r + 10} fill={SHADE} transform="translate(6 10)" />
    {parts.map((p, i) => { const a1 = a0 + (p.v / tot) * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0, mid = (a0 + a1) / 2, push = i === hi ? 18 : 0
      const d = `M${Math.cos(mid) * push} ${Math.sin(mid) * push} L${Math.cos(a0) * r + Math.cos(mid) * push} ${Math.sin(a0) * r + Math.sin(mid) * push} A${r} ${r} 0 ${large} 1 ${Math.cos(a1) * r + Math.cos(mid) * push} ${Math.sin(a1) * r + Math.sin(mid) * push} Z`
      a0 = a1
      return <path key={i} d={d} fill={p.col} stroke={CREAM} strokeWidth={5} strokeLinejoin="round" /> })}
  </g>
}
// # the founding agreement sheet (centre, 340×440 at s=1) with an optional price tag
export const Agreement: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; typed?: number; pie?: number; price?: string; priceO?: number; f?: number; stamp?: string; stampO?: number }> = ({ x, y, s = 1, r = 0, o = 1, typed = 1, pie = 0, price, priceO = 0, f = 0, stamp, stampO = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-170} y={-220} width={340} height={440} rx={10} fill={SHADEN} transform="translate(10 14)" />
    <rect x={-170} y={-220} width={340} height={440} rx={10} fill={CREAM} stroke="#E0C99A" strokeWidth={4} />
    <text y={-160} textAnchor="middle" fill={INK} style={{ font: '700 30px "JetBrains Mono"', letterSpacing: 1 }}>AGREEMENT</text>
    <text y={-122} textAnchor="middle" fill={INK2} style={{ font: '500 22px "JetBrains Mono"' }}>APRIL 1, 1976</text>
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-130} y={-92 + i * 30} width={(i % 2 ? 200 : 260) * Math.max(0, Math.min(1, typed * 6 - i))} height={10} rx={5} fill={INK2} opacity={0.45} />)}
    {pie > 0 && <g opacity={pie}><Pie x={0} y={130} r={66 * pie} parts={[{ v: 45, col: TEAL }, { v: 45, col: RUST }, { v: 10, col: MUSTARD }]} hi={2} /></g>}
    {stamp && stampO > 0 && <g opacity={stampO} transform={`translate(0 20) rotate(-14) scale(${0.85 + 0.15 * stampO})`}><rect x={-150} y={-46} width={300} height={92} rx={10} fill="none" stroke={RED} strokeWidth={9} /><text y={20} textAnchor="middle" fill={RED} style={TXT(62, 3)}>{stamp}</text></g>}
    {price && priceO > 0 && <g opacity={priceO} transform={`translate(150 -200) rotate(${12 + 5 * Math.sin(f / 9)})`}>
      <line x1={0} y1={0} x2={30} y2={50} stroke={INK} strokeWidth={4} />
      <g transform={`translate(70 100) scale(${priceO})`}><path d="M-90 -50 L60 -50 L100 0 L60 50 L-90 50 Z" fill={MUSTARD} stroke={MUSTARD2} strokeWidth={5} /><circle cx={62} cy={0} r={9} fill={CREAM} /><text x={-20} y={20} textAnchor="middle" fill={INK} style={TXT(58)}>{price}</text></g>
    </g>}
  </g>
)
// # a chunky 70s typewriter (bottom centre) whose keys bounce while `typing` 0..1
export const Typewriter: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; typing?: number }> = ({ x, y, s = 1, o = 1, f, typing = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={230} ry={20} fill={SHADE} />
    <rect x={-200} y={-140} width={400} height={140} rx={30} fill={OLIVE} />
    <rect x={-170} y={-130} width={340} height={60} rx={12} fill="#5E6B26" />
    {Array.from({ length: 18 }, (_, i) => { const row = Math.floor(i / 6), col = i % 6, b = typing > 0 && Math.floor(f / 3 + i * 7) % 5 === 0 ? 5 : 0
      return <circle key={i} cx={-125 + col * 50 + row * 12} cy={-116 + row * 22 + b} r={10} fill={CREAM} /> })}
    <rect x={-230} y={-200} width={460} height={44} rx={22} fill={WALNUT2} />
    <rect x={-140} y={-280} width={280} height={90} rx={6} fill={CREAM} />
  </g>
)
// # a house, a car, a piggy bank (bottom centre)
export const House: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={130} ry={14} fill={SHADE} />
    <rect x={-100} y={-150} width={200} height={150} fill={CREAM} stroke={WALNUT} strokeWidth={5} />
    <path d="M-124 -146 L0 -250 L124 -146 Z" fill={RUST} stroke={RUST2} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-26} y={-80} width={52} height={80} fill={WALNUT} /><rect x={-80} y={-120} width={44} height={40} fill="#BFE3F0" /><rect x={36} y={-120} width={44} height={40} fill="#BFE3F0" />
  </g>
)
export const Car: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill={SHADE} />
    <path d="M-150 -30 L-140 -70 L-80 -80 L-40 -130 L60 -130 L100 -80 L150 -70 L150 -30 Z" fill={TEAL} stroke="#1E6662" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-30 -120 L50 -120 L80 -84 L-60 -84 Z" fill="#BFE3F0" />
    <circle cx={-90} cy={-28} r={30} fill={INK} /><circle cx={-90} cy={-28} r={12} fill="#9A9A9A" /><circle cx={90} cy={-28} r={30} fill={INK} /><circle cx={90} cy={-28} r={12} fill="#9A9A9A" />
  </g>
)
export const Piggy: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={100} ry={12} fill={SHADE} />
    <rect x={-60} y={-40} width={22} height={40} rx={8} fill="#E48EA0" /><rect x={36} y={-40} width={22} height={40} rx={8} fill="#E48EA0" />
    <ellipse cx={0} cy={-80} rx={100} ry={70} fill="#F4A7B5" />
    <path d="M-40 -142 L-20 -180 L0 -146 Z" fill="#E48EA0" />
    <ellipse cx={96} cy={-84} rx={22} ry={26} fill="#E48EA0" /><circle cx={44} cy={-100} r={7} fill={INK} />
    <rect x={-20} y={-154} width={50} height={10} rx={5} fill="#B85C70" />
  </g>
)
// # a coin and a stack of coins
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string }> = ({ x, y, s = 1, o = 1, t = '$' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={6} r={40} fill={MUSTARD2} /><circle r={40} fill={MUSTARD} /><circle r={29} fill="none" stroke={MUSTARD2} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={MUSTARD2} style={TXT(t.length > 2 ? 30 : 42)}>{t}</text>
  </g>
)
export const Stack: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={70} ry={12} fill={SHADE} />
    {Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 4 - 2} ${-12 - i * 16})`}>
      <ellipse cx={0} cy={6} rx={60} ry={16} fill={MUSTARD2} /><ellipse cx={0} cy={0} rx={60} ry={16} fill={MUSTARD} />
    </g>)}
  </g>
)
// # a small computer shop (bottom centre)
export const ShopFront: React.FC<{ x: number; y: number; s?: number; o?: number; dark?: number }> = ({ x, y, s = 1, o = 1, dark = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill={SHADE} />
    <rect x={-130} y={-240} width={260} height={240} rx={8} fill="#E9D3A7" stroke={WALNUT} strokeWidth={5} />
    <rect x={-150} y={-300} width={300} height={70} rx={10} fill={TEAL} /><text y={-252} textAnchor="middle" fill={CREAM} style={TXT(46, 4)}>COMPUTER SHOP</text>
    <rect x={-100} y={-200} width={120} height={110} rx={6} fill="#BFE3F0" opacity={1 - 0.6 * dark} />
    <g transform="translate(-40 -150)"><rect x={-36} y={-30} width={72} height={52} rx={6} fill={INK} /><rect x={-28} y={-22} width={56} height={36} rx={4} fill={OLIVE} opacity={1 - dark} /></g>
    <rect x={40} y={-110} width={60} height={110} rx={4} fill={WALNUT} />
  </g>
)
// # a gleaming modern tower (bottom centre) that grows with `grow` 0..1 out of a small garage
export const Tower: React.FC<{ x: number; y: number; grow: number; s?: number; o?: number; f: number }> = ({ x, y, grow, s = 1, o = 1, f }) => {
  const h = lerp(150, 820, easeOut(grow))
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={220} ry={22} fill={SHADEN} />
    {grow < 0.35 && <g opacity={1 - grow / 0.35}><rect x={-140} y={-150} width={280} height={150} fill="#E9D3A7" stroke={WALNUT} strokeWidth={5} /><path d="M-160 -146 L0 -220 L160 -146 Z" fill={RUST} /><rect x={-90} y={-110} width={180} height={110} fill={WALNUT} />{[0, 1, 2, 3].map((k) => <line key={k} x1={-90} y1={-88 + k * 24} x2={90} y2={-88 + k * 24} stroke={WALNUT2} strokeWidth={4} />)}</g>}
    {grow >= 0.2 && <g opacity={Math.min(1, (grow - 0.2) / 0.2)}>
      <rect x={-130} y={-h} width={260} height={h} rx={16} fill="#D9E6EE" stroke="#9FB5C4" strokeWidth={5} />
      <rect x={-130} y={-h} width={110} height={h} rx={16} fill="#EEF5F9" />
      {Array.from({ length: Math.floor(h / 70) }, (_, r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-100 + k * 70} y={-h + 40 + r * 70} width={50} height={40} rx={5} fill={(r + k + Math.floor(f / 20)) % 5 === 0 ? AMBER : '#A9C6D8'} />))}
      <rect x={-150} y={-h - 70} width={300} height={70} rx={14} fill={INK} /><text y={-h - 20} textAnchor="middle" fill={CREAM} style={TXT(54, 8)}>APPLE</text>
    </g>}
  </g>
}
// # an auction podium (bottom centre) with a gavel that strikes on `hit` 0..1 and an easel holding the agreement
export const Podium: React.FC<{ x: number; y: number; s?: number; o?: number; hit?: number }> = ({ x, y, s = 1, o = 1, hit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={160} ry={16} fill={SHADEN} />
    <path d="M-110 0 L-130 -260 L130 -260 L110 0 Z" fill={WALNUT} stroke={WALNUT2} strokeWidth={5} />
    <rect x={-150} y={-290} width={300} height={40} rx={8} fill={WALNUT2} />
    <rect x={-60} y={-200} width={120} height={90} rx={8} fill={MUSTARD} opacity={0.9} /><text y={-140} textAnchor="middle" fill={INK} style={TXT(40, 3)}>LOT 1</text>
    <g transform={`translate(80 -300) rotate(${-50 + 60 * Math.sin(Math.PI * Math.min(1, hit))})`}>
      <rect x={-6} y={-6} width={110} height={14} rx={7} fill={WALNUT2} /><rect x={92} y={-26} width={40} height={56} rx={10} fill={WALNUT2} />
    </g>
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
