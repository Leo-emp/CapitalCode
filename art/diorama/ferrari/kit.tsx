// # Fresh drawings for the Short "Ferrari Makes Fewer Cars Than People Want" (owner rules r82/r83).
// # The world: AN ITALIAN PIAZZA AT GOLDEN HOUR for the explaining (terracotta walls, cream stone, a low apricot sun,
// # arched windows, cypress trees) and A NIGHT SHOWROOM for the money (polished black floor with reflections, warm spot
// # lights, a velvet rope). A low racing-red sports car (generic, no badge), a dealer desk, price tags, an hourglass, an
// # order-book scroll. Plain names as labels, no logos or crests. Tall canvas 1080×1920; content inside x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const SKY0 = '#FFE3BD', SKY1 = '#F7C08A', TERRA = '#D9774B', TERRA2 = '#B05A33', STONE = '#F3E3C8', STONE2 = '#D9C29E'
export const RED = '#D7262E', RED2 = '#9E141B', YEL = '#F6C21C', INK = '#2A1A14', INK2 = '#7C5E4E', CYP = '#3F6B3A', CYP2 = '#2C4F2A'
export const NIGHT0 = '#0E0B0C', NIGHT1 = '#2A1B1A', SPOT = '#FFD9A0', GREY = '#9AA0AA', GREY2 = '#6E7480', GREEN = '#2FA866', WHITE = '#FFFFFF'
export const SHADE = 'rgba(80,30,10,0.22)', SHADEN = 'rgba(0,0,0,0.45)'

// # fades in from a, out AFTER b (the next beat cross-fades over it)
export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
export const Piazza: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF1DC" /><stop offset="100%" stopColor={SKY0} /></linearGradient>
      <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor="#FFC27A" stopOpacity={0.9} /><stop offset="100%" stopColor="#FFC27A" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-s)`} />
    <circle cx={180} cy={460 + 4 * Math.sin(f / 60)} r={320} fill={`url(#${id}-sun)`} />
    {/* # terracotta houses along the back, arched windows */}
    {[0, 1, 2, 3, 4].map((i) => { const x = -40 + i * 230, h = 300 + (i % 2) * 90, col = i % 2 ? TERRA : '#E39A5E'
      return <g key={i}><rect x={x} y={FLOOR - 120 - h} width={230} height={h + 120} fill={col} opacity={0.55} />
        {[0, 1].map((k) => <path key={k} d={`M${x + 50 + k * 90} ${FLOOR - 60 - h * 0.6} l0 -60 a24 24 0 0 1 48 0 l0 60 Z`} fill={INK} opacity={0.18} />)}</g> })}
    {[880, 960].map((x, k) => <g key={k}><path d={`M${x} ${FLOOR - 40} Q${x - 30} ${FLOOR - 260} ${x} ${FLOOR - 400 + k * 40} Q${x + 30} ${FLOOR - 260} ${x} ${FLOOR - 40} Z`} fill={k ? CYP2 : CYP} opacity={0.8} /></g>)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill={STONE} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-40 + i * 100} y1={FLOOR} x2={-200 + i * 130} y2={H} stroke={STONE2} strokeWidth={3} opacity={0.6} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={6} fill={STONE2} />
  </g>
)
export const Showroom: React.FC<{ f: number; id: string; spot?: number }> = ({ f, id, spot = CX }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={NIGHT1} /><stop offset="100%" stopColor={NIGHT0} /></linearGradient>
      <linearGradient id={`${id}-sp`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SPOT} stopOpacity={0.4} /><stop offset="100%" stopColor={SPOT} stopOpacity={0.04} /></linearGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    {/* # tall glass panels at the back */}
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={20 + i * 180} y={240} width={160} height={FLOOR - 260} fill="#FFFFFF" opacity={0.03 + 0.015 * Math.sin(f / 40 + i)} />)}
    <path d={`M${spot - 80} 200 L${spot + 80} 200 L${spot + 360} ${FLOOR} L${spot - 360} ${FLOOR} Z`} fill={`url(#${id}-sp)`} />
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#151012" />
    <ellipse cx={spot} cy={FLOOR + 30} rx={420} ry={50} fill={SPOT} opacity={0.12} />
    <rect x={-40} y={FLOOR} width={W + 80} height={4} fill={SPOT} opacity={0.3} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#140500" stopOpacity={k} /></radialGradient></defs>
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
export const Tag: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number; r?: number }> = ({ x, y, t, o = 1, size = 46, col = RED, tc = WHITE, s = 1, r = 0 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={h / 2} fill={SHADEN} opacity={0.5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={col} />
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
// # a low racing sports car (bottom centre, ~520 wide at s=1); `col` body colour; `cover` 0..1 draws a silk cover over it
export const Car: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string; f?: number; cover?: number; flip?: boolean; shine?: number }> = ({ x, y, s = 1, o = 1, col = RED, f = 0, cover = 0, flip, shine = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={280} ry={22} fill={SHADEN} />
    <path d="M-260 -40 L-250 -80 Q-200 -100 -120 -110 L-60 -160 Q0 -180 80 -165 L160 -110 Q240 -100 262 -70 L266 -40 Z" fill={col} stroke={col === RED ? RED2 : GREY2} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-40 -150 Q10 -166 70 -154 L130 -112 L-90 -112 Z" fill="#2A3140" />
    <path d="M-30 -146 L40 -150 L60 -116 L-60 -116 Z" fill="#8FB8D8" opacity={0.6} />
    <rect x={-250} y={-62} width={516} height={10} rx={5} fill={WHITE} opacity={0.18 + 0.2 * shine} />
    <rect x={200} y={-90} width={50} height={14} rx={7} fill={YEL} opacity={0.9} />
    {[-160, 160].map((d) => <g key={d}><circle cx={d} cy={-32} r={44} fill="#1A1A1E" /><circle cx={d} cy={-32} r={24} fill="#B9BEC8" />
      {[0, 60, 120].map((a) => <rect key={a} x={d - 3} y={-54} width={6} height={44} fill="#80858F" transform={`rotate(${a + f * 4} ${d} -32)`} />)}</g>)}
    {cover > 0 && <path d={`M-290 0 Q-290 ${-120 - 60 * cover} 0 ${-190 - 20 * cover} Q290 ${-120 - 60 * cover} 290 0 Z`} fill="#6E1E2E" opacity={cover} />}
  </g>
)
// # a little person icon for crowds (bottom at y)
export const Dot: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string }> = ({ x, y, s = 1, o = 1, col = INK2 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-30} r={12} fill={col} /><path d="M-18 0 Q-18 -16 0 -16 Q18 -16 18 0 Z" fill={col} />
  </g>
)
// # a mini car icon for counting (centre)
export const MiniCar: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string }> = ({ x, y, s = 1, o = 1, col = RED }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-30 6 L-28 -6 L-14 -10 L-6 -20 L12 -20 L20 -10 L30 -6 L30 6 Z" fill={col} />
    <circle cx={-16} cy={8} r={6} fill="#1A1A1E" /><circle cx={16} cy={8} r={6} fill="#1A1A1E" />
  </g>
)
// # a swinging price tag (top = string point) with text; `slash` 0..1 strikes it
export const Price: React.FC<{ x: number; y: number; t: string; f: number; s?: number; o?: number; col?: string; slash?: number; sub?: string }> = ({ x, y, t, f, s = 1, o = 1, col = YEL, slash = 0, sub }) => (
  <g transform={`translate(${x} ${y}) rotate(${-6 + 5 * Math.sin(f / 10)}) scale(${s})`} opacity={o}>
    <line x1={0} y1={0} x2={0} y2={40} stroke={INK} strokeWidth={4} />
    <path d="M-110 40 L110 40 L110 150 L-110 150 Z" fill={col} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={58} r={8} fill={WHITE} />
    <text y={124} textAnchor="middle" fill={INK} style={TXT(60)}>{t}</text>
    {sub && <text y={180} textAnchor="middle" fill={RED} style={TXT(48)}>{sub}</text>}
    {slash > 0 && <line x1={-110} y1={100} x2={lerp(-110, 110, slash)} y2={100} stroke={RED} strokeWidth={12} strokeLinecap="round" />}
  </g>
)
export const Hourglass: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; t?: number }> = ({ x, y, s = 1, o = 1, f, t = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-170} width={180} height={24} rx={8} fill={TERRA2} /><rect x={-90} y={146} width={180} height={24} rx={8} fill={TERRA2} />
    <path d="M-70 -146 L70 -146 Q70 -40 10 0 Q70 40 70 146 L-70 146 Q-70 40 -10 0 Q-70 -40 -70 -146 Z" fill="#FFF6E8" opacity={0.85} stroke={TERRA2} strokeWidth={5} />
    <path d={`M${-60 * (1 - t)} ${-140 + 120 * t} L${60 * (1 - t)} ${-140 + 120 * t} L0 -6 Z`} fill={YEL} />
    <path d={`M-60 140 L60 140 L${40 * t + 10} ${140 - 110 * t} L${-40 * t - 10} ${140 - 110 * t} Z`} fill={YEL} />
    <line x1={0} y1={-6} x2={0} y2={140 - 110 * t} stroke={YEL} strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(f / 3)} />
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string }> = ({ x, y, s = 1, o = 1, t = '€' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={6} r={40} fill="#B98A12" /><circle r={40} fill={YEL} /><circle r={29} fill="none" stroke="#B98A12" strokeWidth={4} />
    <text y={14} textAnchor="middle" fill="#8A6408" style={TXT(t.length > 2 ? 30 : 42)}>{t}</text>
  </g>
)
export const Desk: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={200} ry={16} fill={SHADEN} />
    <rect x={-180} y={-150} width={360} height={150} rx={10} fill="#3A2A26" stroke="#5A4038" strokeWidth={4} />
    <rect x={-190} y={-166} width={380} height={22} rx={6} fill="#5A4038" />
    <rect x={-60} y={-110} width={120} height={50} rx={6} fill={RED} /><text y={-74} textAnchor="middle" fill={WHITE} style={TXT(30, 3)}>DEALER</text>
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
