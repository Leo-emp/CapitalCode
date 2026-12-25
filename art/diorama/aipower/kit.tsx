// # Fresh drawings for the Short "Why AI Uses So Much Electricity" (owner rules r82/r83).
// # The world: A SUNNY ELECTRIC TOWN (pale lemon sky, charcoal power pylons with swooping cables, little white houses with
// # warm windows) for the everyday numbers, and A DATA-CENTRE NIGHT (deep navy-teal, rows of server halls lit electric cyan,
// # cooling fans spinning, heat shimmer in coral). Lightning bolts, a battery gauge, a TV with a seconds timer, a power meter,
// # house grids. Plain labels only, no logos. Tall canvas 1080×1920; content inside x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const LEMON0 = '#FFFBE6', LEMON1 = '#FFF0B8', VOLT = '#FFD400', VOLT2 = '#D4A800', CHAR = '#2B2D35', CHAR2 = '#555866', HOUSE = '#FFFFFF', ROOF = '#E2574C'
export const NAVY0 = '#06121C', NAVY1 = '#0F2A3A', CYAN = '#38E1FF', CYAN2 = '#1AA6C4', CORAL = '#FF6B57', MINT = '#3CE0A0', WHITE = '#FFFFFF', INK = '#1E2230', INK2 = '#666B7D', GREEN = '#2FAE6B'
export const SHADE = 'rgba(40,30,0,0.18)', SHADEN = 'rgba(0,0,0,0.45)'

export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
export const Town: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={LEMON0} /><stop offset="100%" stopColor={LEMON1} /></linearGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-s)`} />
    {/* # pylons and swooping cables with a pulse running along them */}
    {[90, 990].map((x, k) => <g key={k} opacity={0.55}><path d={`M${x - 40} ${FLOOR} L${x} 420 L${x + 40} ${FLOOR}`} fill="none" stroke={CHAR2} strokeWidth={8} /><line x1={x - 60} y1={480} x2={x + 60} y2={480} stroke={CHAR2} strokeWidth={8} /><line x1={x - 44} y1={560} x2={x + 44} y2={560} stroke={CHAR2} strokeWidth={6} /></g>)}
    {[480, 560].map((y, k) => <path key={k} d={`M30 ${y} Q540 ${y + 120} 1050 ${y}`} fill="none" stroke={CHAR2} strokeWidth={3} opacity={0.5} />)}
    <circle cx={30 + ((f * 9) % 1020)} cy={480 + 120 * 4 * (((f * 9) % 1020) / 1020) * (1 - ((f * 9) % 1020) / 1020) * 1} r={8} fill={VOLT} opacity={0.8} />
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#EADFB8" />
    <rect x={-40} y={FLOOR} width={W + 80} height={6} fill={CHAR2} opacity={0.4} />
  </g>
)
export const DCNight: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={NAVY1} /><stop offset="100%" stopColor={NAVY0} /></linearGradient>
      <radialGradient id={`${id}-g`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={CYAN} stopOpacity={0.35} /><stop offset="100%" stopColor={CYAN} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    <ellipse cx={CX} cy={900} rx={600} ry={420} fill={`url(#${id}-g)`} opacity={0.8 + 0.15 * Math.sin(f / 14)} />
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={240 + ((i * 89) % 400)} r={1.5 + (i % 2)} fill={WHITE} opacity={0.3 + 0.3 * Math.sin(f / 13 + i)} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#03090F" />
    <rect x={-40} y={FLOOR} width={W + 80} height={4} fill={CYAN} opacity={0.5} />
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
export const Tag: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number }> = ({ x, y, t, o = 1, size = 46, col = VOLT, tc = INK, s = 1 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={8} fill={SHADEN} opacity={0.4} />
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

// ================================================================== THINGS
export const Bolt: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string; r?: number }> = ({ x, y, s = 1, o = 1, col = VOLT, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M14 -90 L-46 10 L-6 10 L-20 90 L46 -16 L6 -16 Z" fill={col} stroke={VOLT2} strokeWidth={5} strokeLinejoin="round" />
  </g>
)
export const House: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number }> = ({ x, y, s = 1, o = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-40} y={-56} width={80} height={56} fill={HOUSE} stroke={CHAR2} strokeWidth={3} />
    <path d="M-50 -54 L0 -96 L50 -54 Z" fill={ROOF} />
    <rect x={-12} y={-40} width={24} height={22} fill={lit > 0.5 ? VOLT : '#C9CED8'} />
  </g>
)
// # a server hall (bottom centre) with rows of lit racks; `heat` 0..1 adds coral shimmer, `fans` spin
export const Hall: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; heat?: number; label?: string; w?: number }> = ({ x, y, s = 1, o = 1, f, heat = 0, label, w = 600 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={w / 2 + 40} ry={20} fill={SHADEN} />
    <rect x={-w / 2} y={-360} width={w} height={360} rx={12} fill="#0B2230" stroke={CYAN2} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 80) }, (_, k) => <g key={k} transform={`translate(${-w / 2 + 30 + k * 80} -320)`}>
      <rect x={0} y={0} width={56} height={290} rx={6} fill="#122F40" />
      {Array.from({ length: 7 }, (_, r) => <rect key={r} x={8} y={12 + r * 40} width={40} height={10} rx={3} fill={(r + k + Math.floor(f / 5)) % 4 === 0 ? CYAN : '#1F4F66'} />)}
    </g>)}
    {[-w / 2 + 70, w / 2 - 70].map((fx, k) => <g key={k} transform={`translate(${fx} -400)`}><circle r={40} fill="#173A4E" stroke={CYAN2} strokeWidth={4} /><g transform={`rotate(${f * 12})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0 L10 -34 L-10 -34 Z" fill={CYAN} transform={`rotate(${a})`} />)}</g></g>)}
    {heat > 0 && [0, 1, 2, 3].map((k) => <path key={k} d={`M${-w / 2 + 80 + k * (w / 4)} -380 q16 -30 0 -60 q-16 -30 0 -60`} fill="none" stroke={CORAL} strokeWidth={6} opacity={heat * (0.4 + 0.4 * Math.sin(f / 5 + k))} />)}
    {label && <g><rect x={-170} y={-470} width={340} height={64} rx={10} fill={CYAN} /><text y={-424} textAnchor="middle" fill={INK} style={TXT(42, 4)}>{label}</text></g>}
  </g>
)
export const TV: React.FC<{ x: number; y: number; s?: number; o?: number; t?: number; label?: string }> = ({ x, y, s = 1, o = 1, t = 0, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-200} y={-150} width={400} height={260} rx={16} fill={CHAR} />
    <rect x={-180} y={-130} width={360} height={220} rx={8} fill={CYAN2} opacity={0.6} />
    <path d="M-60 140 L60 140 L40 110 L-40 110 Z" fill={CHAR2} />
    <text y={20} textAnchor="middle" fill={WHITE} style={TXT(90)}>{label ?? `${Math.min(9, Math.floor(t * 9))}s`}</text>
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
