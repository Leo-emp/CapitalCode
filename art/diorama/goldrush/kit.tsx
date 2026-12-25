// # Fresh drawings for the Short "The Gold Rush Made Shovel Sellers Rich" (owner rules r82/r83).
// # The world: AN OLD WEST RIVER CAMP AT SUNRISE (ochre canyon walls, dusty rose sky, a winding blue stream, pines, canvas
// # tents) for the 1849 story, and A NIGHT MINE OF LIGHT for today (deep teal-black hills lit from inside by gold data
// # glow, glowing server-rack "mine shafts"). Wooden general store with tools on the wall, gold pans, shovels, pickaxes,
// # covered wagons, bolts of denim and riveted trousers, gold nuggets. Tall canvas 1080×1920; content in x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const SKY0 = '#FFE7D2', SKY1 = '#F6C3A4', OCHRE = '#D9934A', OCHRE2 = '#A8642B', RIVER = '#5CA8D6', RIVER2 = '#2F78A8', PINE = '#3E6A4A', PINE2 = '#2A4B34'
export const WOOD = '#9A6A42', WOOD2 = '#6B4527', CANVAS = '#F3E6CC', DENIM = '#2E4F86', DENIM2 = '#1E3560', COPPER = '#C9773A', INK = '#2B1D14', INK2 = '#7A5E48'
export const GOLD = '#F6C445', GOLD2 = '#C8901B', WHITE = '#FFFFFF', RED = '#D9483A', GREEN = '#3AA867', NIGHT0 = '#04110F', NIGHT1 = '#0E2A27', NV = '#76B900'
export const SHADE = 'rgba(70,35,10,0.22)', SHADEN = 'rgba(0,0,0,0.45)'

export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
export const Canyon: React.FC<{ f: number; id: string; river?: boolean }> = ({ f, id, river = true }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF3E6" /><stop offset="100%" stopColor={SKY0} /></linearGradient>
      <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor="#FFD08A" stopOpacity={0.9} /><stop offset="100%" stopColor="#FFD08A" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-s)`} />
    <circle cx={820} cy={430} r={300} fill={`url(#${id}-sun)`} />
    {/* # canyon walls */}
    <path d={`M-40 ${FLOOR} L-40 520 L120 470 L220 560 L330 500 L420 620 L420 ${FLOOR} Z`} fill={OCHRE} opacity={0.75} />
    <path d={`M1120 ${FLOOR} L1120 560 L960 500 L860 600 L760 540 L660 660 L660 ${FLOOR} Z`} fill={OCHRE2} opacity={0.6} />
    {[120, 210, 900, 980].map((x, k) => <path key={k} d={`M${x} ${FLOOR - 40} l-34 0 l34 -150 l34 150 Z`} fill={k % 2 ? PINE2 : PINE} opacity={0.85} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#E7C79A" />
    {river && <path d={`M-40 ${FLOOR + 60} Q300 ${FLOOR + 20 + 8 * Math.sin(f / 20)} 540 ${FLOOR + 80} T1120 ${FLOOR + 50} L1120 ${FLOOR + 130} Q700 ${FLOOR + 170} 400 ${FLOOR + 120} T-40 ${FLOOR + 140} Z`} fill={RIVER} opacity={0.8} />}
    <rect x={-40} y={FLOOR} width={W + 80} height={6} fill={OCHRE2} />
  </g>
)
export const NightMine: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={NIGHT1} /><stop offset="100%" stopColor={NIGHT0} /></linearGradient>
      <radialGradient id={`${id}-g`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={GOLD} stopOpacity={0.35} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 173) % W} cy={240 + ((i * 97) % 380)} r={1.5 + (i % 3)} fill={WHITE} opacity={0.3 + 0.3 * Math.sin(f / 15 + i)} />)}
    <path d={`M-40 ${FLOOR} L-40 760 L200 640 L420 760 L600 620 L820 740 L1120 660 L1120 ${FLOOR} Z`} fill="#0B201D" />
    <ellipse cx={CX} cy={980} rx={520} ry={300} fill={`url(#${id}-g)`} opacity={0.8 + 0.15 * Math.sin(f / 12)} />
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#020807" />
    <rect x={-40} y={FLOOR} width={W + 80} height={4} fill={GOLD} opacity={0.4} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#1A0B00" stopOpacity={k} /></radialGradient></defs>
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
// # a wooden plank sign (centre)
export const Plank: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number; r?: number }> = ({ x, y, t, o = 1, size = 46, col = WOOD, tc = CANVAS, s = 1, r = 0 }) => {
  const w = Math.max(120, t.length * size * 0.47 + 60), h = size + 28
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-w / 2 + 5} y={-h / 2 + 7} width={w} height={h} rx={6} fill={SHADEN} opacity={0.4} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={col} stroke={WOOD2} strokeWidth={4} />
    <circle cx={-w / 2 + 14} cy={0} r={4} fill={WOOD2} /><circle cx={w / 2 - 14} cy={0} r={4} fill={WOOD2} />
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
export const Shovel: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; chip?: boolean }> = ({ x, y, s = 1, r = 0, o = 1, chip }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-8} y={-220} width={16} height={200} rx={6} fill={WOOD} /><rect x={-34} y={-240} width={68} height={22} rx={10} fill={WOOD2} />
    <path d="M-50 -20 L50 -20 L44 70 Q0 110 -44 70 Z" fill={chip ? '#2A2F5E' : '#A7AEB8'} stroke={chip ? GOLD : '#6E7480'} strokeWidth={5} />
    {chip && <g>{[-30, -10, 10, 30].map((d) => <rect key={d} x={d - 4} y={70} width={8} height={18} fill={GOLD} />)}<rect x={-26} y={4} width={52} height={44} rx={6} fill="#3A4180" /></g>}
  </g>
)
export const Pan: React.FC<{ x: number; y: number; s?: number; o?: number; gold?: number }> = ({ x, y, s = 1, o = 1, gold = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={110} ry={34} fill="#6E7480" /><ellipse cx={0} cy={-6} rx={90} ry={24} fill="#9AA0AA" />
    {gold > 0 && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-50 + k * 20} cy={-6 + (k % 2) * 6} r={5 * gold} fill={GOLD} />)}
  </g>
)
export const Nugget: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-40 10 L-30 -30 L10 -40 L44 -10 L36 30 L-10 40 Z" fill={GOLD} stroke={GOLD2} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-20 -20 L6 -28 L20 -12" fill="none" stroke="#FFF1B8" strokeWidth={5} strokeLinecap="round" />
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string }> = ({ x, y, s = 1, o = 1, t = '$' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={6} r={40} fill={GOLD2} /><circle r={40} fill={GOLD} /><circle r={29} fill="none" stroke={GOLD2} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={GOLD2} style={TXT(42)}>{t}</text>
  </g>
)
// # a wooden general store (bottom centre) with a sign and tools on the porch
export const Store: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string; f?: number; tools?: boolean }> = ({ x, y, s = 1, o = 1, sign = 'GENERAL STORE', tools = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={300} ry={20} fill={SHADE} />
    <rect x={-260} y={-320} width={520} height={320} fill={WOOD} stroke={WOOD2} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-260} y1={-300 + i * 40} x2={260} y2={-300 + i * 40} stroke={WOOD2} strokeWidth={3} opacity={0.5} />)}
    <rect x={-290} y={-440} width={580} height={130} fill={WOOD} stroke={WOOD2} strokeWidth={6} />
    <rect x={-250} y={-420} width={500} height={84} rx={6} fill={CANVAS} /><text y={-362} textAnchor="middle" fill={INK} style={TXT(sign.length > 14 ? 50 : 62, 4)}>{sign}</text>
    <rect x={-50} y={-180} width={100} height={180} fill={WOOD2} />
    <rect x={-220} y={-250} width={120} height={90} fill="#FFE2A8" stroke={WOOD2} strokeWidth={5} /><rect x={100} y={-250} width={120} height={90} fill="#FFE2A8" stroke={WOOD2} strokeWidth={5} />
    {tools && <g><Shovel x={-150} y={-10} s={0.5} r={-8} /><Shovel x={150} y={-10} s={0.5} r={8} /><Pan x={210} y={-120} s={0.4} /></g>}
  </g>
)
export const Wagon: React.FC<{ x: number; y: number; s?: number; o?: number; f: number }> = ({ x, y, s = 1, o = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={220} ry={16} fill={SHADE} />
    <rect x={-180} y={-110} width={360} height={60} fill={WOOD} stroke={WOOD2} strokeWidth={5} />
    <path d="M-170 -110 Q-170 -260 0 -270 Q170 -260 170 -110 Z" fill={CANVAS} stroke="#D6C29E" strokeWidth={5} />
    {[-100, 0, 100].map((d) => <path key={d} d={`M${d} -112 Q${d} -230 ${d * 0.9} -262`} fill="none" stroke="#D6C29E" strokeWidth={4} />)}
    {[-120, 120].map((d) => <g key={d} transform={`translate(${d} -30) rotate(${f * 4})`}><circle r={44} fill="none" stroke={WOOD2} strokeWidth={8} />{[0, 45, 90, 135].map((a) => <line key={a} x1={0} y1={-44} x2={0} y2={44} stroke={WOOD2} strokeWidth={5} transform={`rotate(${a})`} />)}</g>)}
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
