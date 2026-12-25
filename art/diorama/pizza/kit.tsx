// # Fresh drawings for the Short "Two Pizzas for 10,000 Bitcoin" (owner rules r82/r83).
// # The world: A WARM PIZZERIA (butter-cream wall, red-and-white checked floor, a green neon PIZZA sign, wood counter)
// # for the everyday parts, and A 2010 COMPUTER SCREEN WORLD (deep green-black with faint scanlines, phosphor-green text,
// # chunky beige CRT monitors) for the forum and the money. Orange-gold bitcoin coins with a plain B mark (no logo artwork),
// # pizza boxes, dollar bills, a price line that climbs and falls. Tall canvas 1080×1920; content inside x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const MONO = (size: number): React.CSSProperties => ({ font: `600 ${size}px "JetBrains Mono"`, letterSpacing: 0 })

export const CREAM0 = '#FFF4DC', CREAM1 = '#F6E1B6', TOMATO = '#E2452F', TOMATO2 = '#A92E1E', BASIL = '#3E9B4F', CHEESE = '#FFC94A', CRUST = '#D9913E'
export const WOOD = '#8A5634', WOOD2 = '#5F3A22', INK = '#2A1F18', INK2 = '#7A6252', BTC = '#F7931A', BTC2 = '#C56F0A', WHITE = '#FFFFFF'
export const CRT0 = '#06140D', CRT1 = '#0F2A1C', PHOS = '#6CFF9A', PHOS2 = '#2FBF62', BEIGE = '#E6DCC4', BEIGE2 = '#B9AD92', CASH = '#7DBE6A', CASH2 = '#4E8F3F', RED = '#E2452F'
export const SHADE = 'rgba(70,30,10,0.22)', SHADEN = 'rgba(0,0,0,0.45)'

export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
export const Pizzeria: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={CREAM0} /><stop offset="100%" stopColor={CREAM1} /></linearGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-w)`} />
    {/* # wall tiles near the top and a neon sign that hums */}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92} y={200} width={86} height={30} rx={4} fill={i % 2 ? TOMATO : WHITE} opacity={0.5} />)}
    <g opacity={0.25 + 0.08 * Math.sin(f / 7)}><text x={880} y={470} textAnchor="middle" fill={BASIL} style={TXT(80, 6)}>PIZZA</text></g>
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill={WHITE} />
    {Array.from({ length: 14 * 6 }, (_, i) => { const c = i % 14, r = Math.floor(i / 14)
      return (c + r) % 2 ? <rect key={i} x={-40 + c * 82} y={FLOOR + r * 82} width={82} height={82} fill={TOMATO} opacity={0.75} /> : null })}
    <rect x={-40} y={FLOOR} width={W + 80} height={8} fill={WOOD2} />
  </g>
)
export const Screen: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs><radialGradient id={`${id}-g`} cx="0.5" cy="0.45" r="0.7"><stop offset="0%" stopColor={CRT1} /><stop offset="100%" stopColor={CRT0} /></radialGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-g)`} />
    {Array.from({ length: 64 }, (_, i) => <rect key={i} x={0} y={i * 30} width={W} height={2} fill={PHOS} opacity={0.035} />)}
    <rect x={0} y={((f * 6) % 1600) + 200} width={W} height={60} fill={PHOS} opacity={0.03} />
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#030A06" />
    <rect x={-40} y={FLOOR} width={W + 80} height={4} fill={PHOS2} opacity={0.5} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#0A0500" stopOpacity={k} /></radialGradient></defs>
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
export const Tag: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number }> = ({ x, y, t, o = 1, size = 46, col = TOMATO, tc = WHITE, s = 1 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={12} fill={SHADEN} opacity={0.5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={col} />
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
// # an orange-gold coin with a plain B (centre); `glow` for value
export const BCoin: React.FC<{ x: number; y: number; s?: number; o?: number; glow?: number; dull?: number }> = ({ x, y, s = 1, o = 1, glow = 0, dull = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={64} fill={BTC} opacity={0.3 * glow} />}
    <circle cy={6} r={44} fill={BTC2} /><circle r={44} fill={dull > 0 ? '#B8A58C' : BTC} /><circle r={33} fill="none" stroke={dull > 0 ? '#8C7A64' : BTC2} strokeWidth={4} />
    <text y={17} textAnchor="middle" fill={WHITE} style={TXT(50)}>B</text>
    <rect x={-6} y={-30} width={4} height={10} fill={WHITE} /><rect x={2} y={-30} width={4} height={10} fill={WHITE} />
  </g>
)
// # a mound of coins (bottom centre) whose size follows `k` 0..1
export const CoinPile: React.FC<{ x: number; y: number; k: number; o?: number; glow?: number; w?: number }> = ({ x, y, k, o = 1, glow = 0, w = 1 }) => {
  // # a real mound: R rows, the bottom row widest, each row above one coin narrower
  const n = Math.round(lerp(0, 66, k)), R = Math.max(1, Math.ceil((Math.sqrt(8 * n + 1) - 1) / 2)), out: [number, number][] = []
  let left = n
  for (let r = 0; r < R && left > 0; r++) { const m = Math.min(left, R - r); for (let j = 0; j < m; j++) out.push([(j - (m - 1) / 2) * 50 * w, -r * 26]); left -= m }
  return <g transform={`translate(${x} ${y})`} opacity={o}>
    {glow > 0 && <ellipse cx={0} cy={-k * 160} rx={300 * k + 40} ry={200 * k + 30} fill={BTC} opacity={0.22 * glow} />}
    <ellipse cx={0} cy={6} rx={60 + 260 * k * w} ry={20} fill={SHADEN} />
    {out.map(([cx, cy], i) => <g key={i} transform={`translate(${cx} ${cy - 14})`}><ellipse cy={6} rx={30} ry={12} fill={BTC2} /><ellipse rx={30} ry={12} fill={BTC} /></g>)}
  </g>
}
// # a pizza box (bottom centre) — `open` 0..1 lifts the lid to show a pizza
export const PizzaBox: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number; r?: number }> = ({ x, y, s = 1, o = 1, open = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={180} ry={16} fill={SHADE} />
    <rect x={-170} y={-60} width={340} height={60} rx={6} fill="#E9C99A" stroke={CRUST} strokeWidth={4} />
    {open > 0 && <g>
      <ellipse cx={0} cy={-62} rx={150 * open} ry={34 * open} fill={CRUST} /><ellipse cx={0} cy={-64} rx={128 * open} ry={28 * open} fill={CHEESE} />
      {[[-50, -66], [30, -58], [70, -70], [-10, -76]].map(([px, py], k) => <ellipse key={k} cx={px * open} cy={py} rx={16 * open} ry={6 * open} fill={TOMATO} />)}
    </g>}
    <g transform={`translate(0 -60) rotate(${-110 * open} -170 0)`}>
      <rect x={-170} y={-14} width={340} height={14} rx={4} fill="#F2D6A8" stroke={CRUST} strokeWidth={4} />
      {open < 0.3 && <text x={0} y={-24} textAnchor="middle" fill={TOMATO2} style={TXT(40, 6)}>PIZZA</text>}
    </g>
  </g>
)
// # a 2010 beige CRT monitor (bottom centre) with screen children
export const CRT: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={260} ry={18} fill={SHADEN} />
    <rect x={-80} y={-60} width={160} height={60} rx={10} fill={BEIGE2} />
    <rect x={-300} y={-620} width={600} height={560} rx={40} fill={BEIGE} stroke={BEIGE2} strokeWidth={8} />
    <rect x={-260} y={-580} width={520} height={440} rx={26} fill={CRT0} />
    <g transform="translate(0 -360)">{children}</g>
    <circle cx={230} cy={-100} r={10} fill={PHOS2} />
  </g>
)
// # a dollar bill (centre)
export const Bill: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number }> = ({ x, y, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-44} width={180} height={88} rx={8} fill={CASH} stroke={CASH2} strokeWidth={4} />
    <circle r={26} fill="none" stroke={CASH2} strokeWidth={4} /><text y={12} textAnchor="middle" fill={CASH2} style={TXT(38)}>$</text>
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
