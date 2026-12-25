// # Fresh drawings for the Short "Why Microsoft Saved Apple in 1997" (owner rules r82/r83).
// # The world: A 1997 KEYNOTE STAGE (deep violet hall, a giant projection screen with a cool blue glow, a spotlight, rows
// # of audience heads) for the drama, and A CANDY 90s DESK WORLD (pale aqua with translucent "bondi" blue and tangerine
// # shapes) for the explaining. A giant cheque, share certificates, a vault, a pledge scroll, document icons labelled
// # WORD / EXCEL (plain words, no logos), a cash gauge. Company names as plain labels only. Tall canvas 1080×1920.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

export const AQUA0 = '#E9FAF8', AQUA1 = '#C6EEEA', BONDI = '#1BA3B5', BONDI2 = '#0E7180', TANG = '#FF8A1F', TANG2 = '#C9610A', GRAPE = '#7A4FD0', LIME = '#7CCB3A'
export const VIO0 = '#0D0821', VIO1 = '#2A1A5E', SCREEN = '#7FB8FF', INK = '#1C1838', INK2 = '#5E5A80', WHITE = '#FFFFFF', RED = '#E5484D', GREEN = '#2EAD6B', GOLD = '#F5C242', GOLD2 = '#C4921A'
export const MSBLUE = '#2F6FDE', SHADE = 'rgba(10,40,50,0.2)', SHADEN = 'rgba(0,0,0,0.45)'

export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
export const Candy: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs><linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F6FFFE" /><stop offset="100%" stopColor={AQUA0} /></linearGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    {/* # soft translucent 90s blobs drifting */}
    {[[160, 420, 150, BONDI], [900, 560, 180, TANG], [820, 1050, 130, GRAPE], [140, 980, 120, LIME]].map(([x, y, r, col], i) => <circle key={i} cx={(x as number) + 20 * Math.sin(f / 60 + i)} cy={(y as number) + 14 * Math.cos(f / 70 + i)} r={r as number} fill={col as string} opacity={0.12} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill={AQUA1} />
    <rect x={-40} y={FLOOR} width={W + 80} height={6} fill={BONDI} opacity={0.6} />
  </g>
)
export const Stage: React.FC<{ f: number; id: string; screen?: number }> = ({ f, id, screen = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={VIO1} /><stop offset="100%" stopColor={VIO0} /></linearGradient>
      <radialGradient id={`${id}-g`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={SCREEN} stopOpacity={0.45} /><stop offset="100%" stopColor={SCREEN} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-b)`} />
    <ellipse cx={CX} cy={640} rx={620} ry={420} fill={`url(#${id}-g)`} opacity={screen * (0.8 + 0.1 * Math.sin(f / 15))} />
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#07040F" />
    <rect x={-40} y={FLOOR} width={W + 80} height={5} fill={SCREEN} opacity={0.35} />
  </g>
)
// # rows of audience heads (bottom), each can bob
export const Crowd: React.FC<{ f: number; o?: number; bob?: number }> = ({ f, o = 1, bob = 0 }) => (
  <g opacity={o}>
    {Array.from({ length: 22 }, (_, i) => { const x = 40 + (i % 11) * 92 + (Math.floor(i / 11) % 2) * 46, y = FLOOR + 30 - Math.floor(i / 11) * 60 - bob * Math.abs(Math.sin(f / 4 + i)) * 12
      return <g key={i}><circle cx={x} cy={y - 40} r={26} fill="#1A1238" /><path d={`M${x - 40} ${y + 20} Q${x - 40} ${y - 14} ${x} ${y - 14} Q${x + 40} ${y - 14} ${x + 40} ${y + 20} Z`} fill="#1A1238" /></g> })}
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#05020E" stopOpacity={k} /></radialGradient></defs>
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
export const Chip: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number }> = ({ x, y, t, o = 1, size = 46, col = BONDI, tc = WHITE, s = 1 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={h / 2} fill={SHADEN} opacity={0.4} />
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
// # a giant cheque (centre, 600×260 at s=1)
export const Cheque: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; amount?: string; from?: string; to?: string }> = ({ x, y, s = 1, o = 1, r = 0, amount = '$150,000,000', from = 'MICROSOFT', to = 'APPLE' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-300} y={-130} width={600} height={260} rx={14} fill={SHADEN} transform="translate(10 12)" />
    <rect x={-300} y={-130} width={600} height={260} rx={14} fill="#FFFDF3" stroke={MSBLUE} strokeWidth={6} />
    <rect x={-300} y={-130} width={600} height={44} rx={14} fill={MSBLUE} /><text x={-280} y={-98} fill={WHITE} style={TXT(30, 4)}>{from}</text>
    <text x={-270} y={-30} fill={INK2} style={TXT(28, 3)}>PAY TO: {to}</text>
    <rect x={-200} y={0} width={400} height={64} rx={8} fill={WHITE} stroke={INK2} strokeWidth={3} />
    <text y={46} textAnchor="middle" fill={INK} style={TXT(58, 2)}>{amount}</text>
    <path d="M120 100 Q160 80 190 100 T260 96" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </g>
)
// # a share certificate (centre)
export const Share: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; stamp?: string; stampO?: number }> = ({ x, y, s = 1, o = 1, r = 0, stamp, stampO = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-220} y={-150} width={440} height={300} rx={10} fill={SHADEN} transform="translate(8 10)" />
    <rect x={-220} y={-150} width={440} height={300} rx={10} fill="#FFF8E4" stroke={GOLD2} strokeWidth={8} />
    <rect x={-196} y={-126} width={392} height={252} rx={6} fill="none" stroke={GOLD} strokeWidth={3} />
    <text y={-70} textAnchor="middle" fill={GOLD2} style={TXT(50, 6)}>SHARES</text>
    <text y={-24} textAnchor="middle" fill={INK2} style={TXT(32, 4)}>APPLE</text>
    {[0, 1].map((k) => <rect key={k} x={-140} y={20 + k * 30} width={280} height={12} rx={6} fill={INK2} opacity={0.3} />)}
    <circle cx={150} cy={90} r={34} fill={GOLD} stroke={GOLD2} strokeWidth={4} />
    {stamp && stampO > 0 && <g opacity={stampO} transform={`rotate(-12) scale(${0.85 + 0.15 * stampO})`}><rect x={-180} y={-46} width={360} height={92} rx={10} fill="none" stroke={RED} strokeWidth={9} /><text y={22} textAnchor="middle" fill={RED} style={TXT(62, 4)}>{stamp}</text></g>}
  </g>
)
// # a document icon with a label (centre)
export const Doc: React.FC<{ x: number; y: number; s?: number; o?: number; t: string; col: string }> = ({ x, y, s = 1, o = 1, t, col }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-80 -110 L40 -110 L80 -70 L80 110 L-80 110 Z" fill={WHITE} stroke={col} strokeWidth={6} />
    <path d="M40 -110 L40 -70 L80 -70" fill="none" stroke={col} strokeWidth={6} />
    <rect x={-80} y={20} width={160} height={50} fill={col} /><text y={58} textAnchor="middle" fill={WHITE} style={TXT(40, 3)}>{t}</text>
    {[0, 1, 2].map((k) => <rect key={k} x={-56} y={-80 + k * 28} width={k === 2 ? 70 : 110} height={10} rx={5} fill={col} opacity={0.4} />)}
  </g>
)
// # a candy-coloured 90s desktop computer (bottom centre) with a coloured translucent shell
export const Mac90: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, col = BONDI, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={240} ry={18} fill={SHADE} />
    <path d="M-220 -60 Q-240 -440 0 -460 Q240 -440 220 -60 Z" fill={col} opacity={0.85} />
    <path d="M-200 -80 Q-210 -420 0 -436 Q210 -420 200 -80 Z" fill={WHITE} opacity={0.25} />
    <rect x={-160} y={-400} width={320} height={250} rx={16} fill="#10162A" />
    <g transform="translate(0 -275)">{children}</g>
    <path d="M-120 -60 L120 -60 L90 0 L-90 0 Z" fill={col} />
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string }> = ({ x, y, s = 1, o = 1, t = '$' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={6} r={40} fill={GOLD2} /><circle r={40} fill={GOLD} /><circle r={29} fill="none" stroke={GOLD2} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={GOLD2} style={TXT(42)}>{t}</text>
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
