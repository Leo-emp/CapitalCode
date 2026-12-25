// ============================================================
// SHORT — "A Billion-Dollar Company Doesn't Make a Billion" — drawing kit (bs- prefix, tall 1080×1920)
// Art direction (r82/r83, drawn fresh for this Short, nothing shared with the long video's kit):
// THE AUCTION HOUSE. A grand sale room: mint-teal panelled walls with gold mouldings, a deep red carpet, a carved
// wooden podium with a brass gavel, buyers raising numbered paddles. One year of profit = ONE GOLD BAR; the price a
// buyer pays = a TALL GLASS COLUMN that fills with liquid gold. The multiplier = a brass dial on the podium.
// A dusk-plum version of the room is used when the multiplier falls. Content inside x 60–940, y 420–1240;
// headline at y 330; captions own y 1290–1490 (kept clear).
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const S = {
  ink: '#1F2430', inkSoft: '#5E6675', mint: '#BFE6DA', mintD: '#86C9B6', mintL: '#E3F5EF', teal: '#2F8F82', tealD: '#1E6359',
  gold: '#F2C14E', goldD: '#A9791C', goldL: '#FFE6A1', red: '#B8283A', redD: '#7E1526', redL: '#E25D6E', cream: '#FFF7EA',
  wood: '#8B5A36', woodD: '#5C3920', woodL: '#B47E52', plum: '#2B1B3D', plumL: '#4A3266', coral: '#F07A5A', green: '#3E9B5A', white: '#FFFFFF',
}
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const win = (f: number, a: number, b: number, d = 7) => clamp01((f - a) / d) * (1 - easeOut(span(f, b, b + d)))
export const grow = (f: number, a: number, d = 14) => easeOut(span(f, a, a + d))
export const pop = (f: number, a: number, d = 12) => { const x = clamp01((f - a) / d); return x <= 0 ? 0 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2) }

export const SDefs: React.FC = () => (
  <defs>
    <linearGradient id="bs-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={S.mintL} /><stop offset="1" stopColor={S.mint} /></linearGradient>
    <linearGradient id="bs-wallD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C1230" /><stop offset="1" stopColor={S.plumL} /></linearGradient>
    <linearGradient id="bs-carpet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={S.red} /><stop offset="1" stopColor={S.redD} /></linearGradient>
    <linearGradient id="bs-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={S.woodL} /><stop offset="0.2" stopColor={S.wood} /><stop offset="1" stopColor={S.woodD} /></linearGradient>
    <linearGradient id="bs-bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF2C4" /><stop offset="0.35" stopColor={S.gold} /><stop offset="1" stopColor={S.goldD} /></linearGradient>
    <linearGradient id="bs-liquid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={S.goldD} /><stop offset="0.4" stopColor={S.goldL} /><stop offset="1" stopColor={S.gold} /></linearGradient>
    <radialGradient id="bs-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF3C9" stopOpacity="0.95" /><stop offset="1" stopColor="#FFF3C9" stopOpacity="0" /></radialGradient>
    <radialGradient id="bs-vig" cx="0.5" cy="0.42" r="0.8"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#10202A" stopOpacity="0.3" /></radialGradient>
    <filter id="bs-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="5" /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 0.06 0" /></filter>
  </defs>
)
export const SGrain: React.FC = () => <><rect width={W} height={H} filter="url(#bs-grain)" /><rect width={W} height={H} fill="url(#bs-vig)" /></>

// # the sale room: panelled wall with gold mouldings, a chandelier glow, rows of chairs at the back, red carpet floor
export const SaleRoom: React.FC<{ f?: number; dark?: boolean }> = ({ f = 0, dark }) => (
  <g>
    <rect width={W} height={H} fill={dark ? S.plum : S.mintL} />
    <rect width={W} height={FLOOR} fill={dark ? 'url(#bs-wallD)' : 'url(#bs-wall)'} />
    {[0, 1, 2].map((k) => <g key={k}><rect x={70 + k * 320} y={480} width={260} height={620} rx={10} fill="none" stroke={dark ? '#5B417A' : S.goldD} strokeWidth={6} opacity={0.6} /><rect x={90 + k * 320} y={500} width={220} height={580} rx={6} fill={dark ? '#33224A' : S.mintD} opacity={0.35} /></g>)}
    <rect y={430} width={W} height={18} fill={S.goldD} opacity={0.7} /><rect y={1100} width={W} height={14} fill={S.goldD} opacity={0.6} />
    <g transform={`translate(${CX} 470)`}><circle r={150} fill={dark ? '#FFD58A' : '#FFF6D8'} opacity={0.25 + 0.05 * Math.sin(f / 20)} /><path d="M-90 0 Q0 60 90 0" stroke={S.goldD} strokeWidth={6} fill="none" />{[-80, -40, 0, 40, 80].map((x) => <circle key={x} cx={x} cy={Math.abs(x) * -0.3 + 30} r={12} fill={S.goldL} />)}</g>
    <rect y={FLOOR} width={W} height={H - FLOOR} fill="url(#bs-carpet)" />
    <rect y={FLOOR} width={W} height={10} fill={S.goldD} />
    {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${110 + k * 170} ${FLOOR - 10})`} opacity={0.5}><rect x={-46} y={-120} width={92} height={70} rx={14} fill={dark ? '#4A3266' : S.teal} /><rect x={-52} y={-56} width={104} height={20} rx={8} fill={dark ? '#3A2752' : S.tealD} /><rect x={-40} y={-36} width={10} height={36} fill={S.woodD} /><rect x={30} y={-36} width={10} height={36} fill={S.woodD} /></g>)}
  </g>
)
// # a soft floor shadow
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => <ellipse cx={x} cy={y} rx={w / 2} ry={w / 9} fill="#000" opacity={0.2 * o} />
// # a tag stuck to what it names (short string + rounded label)
export const Tag: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; bg?: string; ink?: string; dx?: number; dy?: number }> = ({ x, y, t, o = 1, size = 46, bg = S.white, ink = S.ink, dx = 0, dy = -80 }) => {
  if (o <= 0.01) return null
  const w = t.length * size * 0.5 + 44
  return (
    <g opacity={o}>
      <path d={`M${x} ${y} L${x + dx} ${y + dy + size * 0.65}`} stroke={S.inkSoft} strokeWidth={3} /><circle cx={x} cy={y} r={6} fill={S.inkSoft} />
      <g transform={`translate(${x + dx} ${y + dy})`}><rect x={-w / 2 + 4} y={-size * 0.65 + 6} width={w} height={size * 1.35} rx={size * 0.3} fill="#000" opacity={0.15} /><rect x={-w / 2} y={-size * 0.65} width={w} height={size * 1.35} rx={size * 0.3} fill={bg} /><text y={size * 0.33} textAnchor="middle" fill={ink} style={TXT(size, 2)}>{t}</text></g>
    </g>
  )
}
export const Headline: React.FC<{ f: number; lines: [number, string, string?, number?][]; until?: number; y?: number; ink?: string }> = ({ f, lines: raw, until = 9e9, y = 330, ink = S.ink }) => {
  const lines = [...raw].sort((p, q) => p[0] - q[0])
  return <g>{lines.map(([a, text, color, size], k) => {
    const b = k + 1 < lines.length ? lines[k + 1][0] : until
    const o = clamp01((f - a) / 6) * (1 - easeOut(span(f, b - 6, b)))
    if (o < 0.001) return null
    const s = size ?? 92
    return <g key={k} transform={`translate(${CX} ${y})`} opacity={o}><text y={s * 0.36} textAnchor="middle" fill={color ?? ink} style={TXT(s, 3)}>{text}</text></g>
  })}</g>
}
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 70, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><path d={`M${-r} ${-r} L${r} ${r}`} stroke={S.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2))} /><path d={`M${r} ${-r} L${-r} ${r}`} stroke={S.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2 - 1))} /></g>
)
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 50, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${easeOut(p)})`}><circle r={r} fill={S.green} /><path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} stroke="#fff" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
)

// ------------------------------------------------------------ objects
// # ONE GOLD BAR = one year of profit (a trapezoid ingot with a bright top face)
export const Bar: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-70 0 L-50 -50 H50 L70 0 Z" fill="url(#bs-bar)" stroke={S.goldD} strokeWidth={3} /><path d="M-50 -50 H50 L40 -60 H-40 Z" fill={S.goldL} /><path d="M-30 -36 H20" stroke="#FFF6D6" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
  </g>
)
// # a neat stack of n bars in rows of `per` (years of profit), bottom row first
export const BarStack: React.FC<{ x: number; y: number; n: number; per?: number; s?: number }> = ({ x, y, n, per = 4, s = 0.8 }) => (
  <g>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, k) => { const r = Math.floor(k / per), c = k % per, w = 150 * s
    return <Bar key={k} x={x + (c - (per - 1) / 2) * w} y={y - r * 62 * s} s={s} /> })}</g>
)
// # the PRICE COLUMN: a tall glass tube on a brass base that fills with liquid gold (fill 0..1 of its height h)
export const PriceColumn: React.FC<{ x: number; y: number; h: number; fill: number; o?: number; ghost?: number; f?: number; dark?: boolean }> = ({ x, y, h, fill, o = 1, ghost = 0, f = 0, dark }) => {
  if (o <= 0.01) return null
  const lv = h * clamp01(fill)
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <Shadow x={0} y={0} w={260} />
      <rect x={-110} y={-40} width={220} height={40} rx={10} fill={S.goldD} /><rect x={-96} y={-56} width={192} height={20} rx={6} fill={S.gold} />
      <rect x={-80} y={-56 - h} width={160} height={h} rx={30} fill={dark ? '#3B2C55' : '#FFFFFF'} opacity={dark ? 0.6 : 0.55} stroke={dark ? '#7A62A0' : '#BFD8D2'} strokeWidth={5} />
      {ghost > 0 && <rect x={-80} y={-56 - h * ghost} width={160} height={4} fill={dark ? S.goldL : S.goldD} opacity={0.8} />}
      {lv > 0 && <g><rect x={-74} y={-56 - lv} width={148} height={lv - 6} rx={24} fill="url(#bs-liquid)" /><ellipse cx={0} cy={-56 - lv + 4} rx={74} ry={10 + 3 * Math.sin(f / 6)} fill={S.goldL} /></g>}
      <path d={`M-56 ${-36 - h} V-90`} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.45} />
    </g>
  )
}
// # the auction podium with a brass multiplier dial on its front (dial 0..1 = ×0..×25) and a gavel resting on top
export const Podium: React.FC<{ x: number; y: number; s?: number; dial?: number; label?: string; gavel?: number; covered?: number; f?: number }> = ({ x, y, s = 1, dial = 0, label, gavel = 0, covered = 0, f = 0 }) => {
  const ang = lerp(-120, 120, clamp01(dial)), g = Math.sin(clamp01(gavel) * Math.PI) * -50
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shadow x={0} y={0} w={420} />
      <path d="M-170 0 L-150 -380 H150 L170 0 Z" fill="url(#bs-wood)" /><rect x={-190} y={-410} width={380} height={40} rx={10} fill={S.woodD} />
      <path d="M-120 -40 V-340 M120 -40 V-340" stroke={S.woodD} strokeWidth={6} opacity={0.4} />
      <g transform="translate(0 -200)">
        <circle r={110} fill={S.cream} stroke={S.goldD} strokeWidth={12} />
        {Array.from({ length: 11 }, (_, k) => { const a = ((lerp(-120, 120, k / 10) - 90) * Math.PI) / 180; return <line key={k} x1={Math.cos(a) * 82} y1={Math.sin(a) * 82} x2={Math.cos(a) * 98} y2={Math.sin(a) * 98} stroke={S.ink} strokeWidth={k % 5 ? 4 : 8} /> })}
        <g transform={`rotate(${ang})`}><path d="M-8 0 L0 -86 L8 0 Z" fill={S.red} /></g><circle r={14} fill={S.goldD} />
        {label && <text y={66} textAnchor="middle" fill={S.ink} style={TXT(46, 2)}>{label}</text>}
        {covered > 0 && <g opacity={covered}><path d="M-140 -130 Q0 -170 140 -130 L150 130 Q0 150 -150 130 Z" fill={S.red} /><path d="M-100 -130 Q-90 0 -110 130 M0 -150 Q10 0 0 140 M100 -130 Q90 0 110 130" stroke={S.redD} strokeWidth={6} fill="none" /></g>}
      </g>
      <g transform={`translate(110 -420) rotate(${-20 + g})`}><rect x={-10} y={-10} width={130} height={20} rx={10} fill={S.woodD} /><rect x={100} y={-34} width={70} height={68} rx={14} fill={S.gold} stroke={S.goldD} strokeWidth={4} /></g>
      <circle cx={0} cy={-200} r={0} opacity={f * 0} />
    </g>
  )
}
// # a buyer's numbered paddle (raised = up 0..1)
export const Paddle: React.FC<{ x: number; y: number; n: string; up?: number; s?: number }> = ({ x, y, n, up = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y - 120 * easeOut(up)}) scale(${s})`}><rect x={-6} y={0} width={12} height={150} fill={S.woodD} /><circle cy={-50} r={56} fill={S.white} stroke={S.ink} strokeWidth={5} /><text y={-34} textAnchor="middle" fill={S.ink} style={TXT(50)}>{n}</text></g>
)
// # a mail-order razor box (the business on sale)
export const RazorBox: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={0} w={280} />
    <path d="M-130 0 V-170 H130 V0 Z" fill="#D9A877" /><path d="M-130 -170 L-100 -200 H160 L130 -170 Z" fill="#E8BE8F" /><path d="M130 -170 L160 -200 V-30 L130 0 Z" fill="#B8875A" />
    <rect x={-130} y={-110} width={260} height={40} fill={S.teal} />
    <g transform="translate(-10 -150) rotate(-12)"><rect x={-12} y={0} width={24} height={120} rx={12} fill={S.tealD} /><rect x={-48} y={-26} width={96} height={30} rx={8} fill="#E8EEF2" stroke="#8D98A6" strokeWidth={3} /></g>
  </g>
)
// # a big money sack with its value
export const Sack: React.FC<{ x: number; y: number; s?: number; o?: number; label?: string }> = ({ x, y, s = 1, o = 1, label }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={0} w={280} />
    <path d="M-44 -250 Q0 -280 44 -250 L34 -216 H-34 Z" fill={S.goldD} />
    <path d="M-34 -216 C-180 -170 -170 0 0 0 C170 0 180 -170 34 -216 Z" fill="url(#bs-bar)" stroke={S.goldD} strokeWidth={4} />
    <rect x={-52} y={-232} width={104} height={20} rx={10} fill={S.red} />
    {label && <text y={-64} textAnchor="middle" fill={S.goldD} style={TXT(label.length > 4 ? 64 : 96)}>{label}</text>}
  </g>
)
// # a stack of coins (sales), height h px
export const CoinStack: React.FC<{ x: number; y: number; h: number; o?: number; w?: number }> = ({ x, y, h, o = 1, w = 120 }) => o <= 0.01 || h <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <Shadow x={0} y={0} w={w * 1.5} />
    {Array.from({ length: Math.max(1, Math.round(h / 16)) }, (_, k) => <g key={k} transform={`translate(${Math.sin(k * 1.9) * 3} ${-k * 16})`}><ellipse rx={w / 2} ry={w / 7} fill={S.goldD} /><rect x={-w / 2} y={-11} width={w} height={11} fill={S.goldD} /><ellipse cy={-11} rx={w / 2} ry={w / 7} fill={S.gold} /></g>)}
  </g>
)
// # the follow button with a bell (CTA)
export const FollowButton: React.FC<{ x: number; y: number; press: number; ring: number; f: number; o?: number }> = ({ x, y, press, ring, f, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-210} y={-50 + 10} width={420} height={100} rx={50} fill="#7E1526" />
    <rect x={-210} y={-50 + 10 * press} width={420} height={100} rx={50} fill={press > 0.5 ? '#8E95A3' : S.red} />
    <text y={18 + 10 * press} textAnchor="middle" fill="#fff" style={TXT(58, 4)}>{press > 0.5 ? 'FOLLOWING' : 'FOLLOW'}</text>
    <g transform={`translate(290 0) rotate(${ring * 18 * Math.sin(f / 2)})`}><path d="M-36 24 Q-36 -42 0 -42 Q36 -42 36 24 L46 36 H-46 Z" fill={S.gold} stroke={S.goldD} strokeWidth={4} /><circle cy={46} r={10} fill={S.goldD} /></g>
  </g>
)
