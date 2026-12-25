// ============================================================
// KIT — long video "Microsoft: The Full Story of the Company Behind Windows" (1920×1080), drawn fresh (r82/r83).
// Art direction: THE SUNNY DESK. Every scene is a little world standing on a big warm oak desk in front of a tall
// sunny window: butter-cream wall, soft light beams, honey wood with grain, objects in cobalt, tomato, sage and
// mustard with a soft wood shadow under each one and a light rim on top (depth). Two moods:
//   DESK DAY  = cream wall + window + oak desk (the story, the money, the answer)
//   AFTER HOURS = deep plum-indigo room lit by one lamp cone and screen glow (court, phones, risk)
// Microsoft products are our own drawings (a cobalt screen with one window frame; never the four-square logo or any
// real logo). Real people appear only as small generic figures with name tags (no likeness).
// Only the engine (timing, Person rig, Headline, Mini) is shared with other videos.
// ============================================================
import React from 'react'
import { clamp01, easeOut, easeInOut, lerp, on, pop, rnd, span } from '../kit'

export const G = 900 // desk-top line (the "floor")
export const K = {
  ink: '#2A2440', ink2: '#5C5470', inkL: '#A59FB5',
  cream: '#F7EEDB', creamD: '#EADCBF', wall: '#F4E7C9',
  oak: '#D29A5C', oakD: '#A86F36', oakL: '#E8BE88',
  cobalt: '#2F5BD8', cobaltD: '#1E3E9E', cobaltL: '#C9D6FA',
  tomato: '#E5553B', tomatoD: '#B23A25', tomatoL: '#F8C9BC',
  sage: '#7FB08E', sageD: '#4F8462', sageL: '#D5E8DA',
  mustard: '#E8B23A', mustardD: '#B7861C', mustardL: '#F8E3AC',
  plum: '#2B2547', plumD: '#1A1630', plumL: '#463D6E',
  beige: '#E7DCC3', beigeD: '#C9BA98', white: '#FFFFFF', red: '#E0413A', green: '#2E9E62',
}
export const BB = (size: number, ls = 1.5): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700): React.CSSProperties => ({ font: `${w} ${size}px Inter` })
export const MONO = (size: number): React.CSSProperties => ({ font: `700 ${size}px "JetBrains Mono", "Courier New", monospace` })

export const cues = <T extends Record<string, string>>(c: (k: string) => number, M: T) => Object.fromEntries(Object.entries(M).map(([k, v]) => [k, c(v)])) as { [P in keyof T]: number }
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
export const win = (f: number, a: number, b: number, d = 8) => on(f, a, d) * (1 - easeOut(span(f, b - d, b)))
export { clamp01, easeOut, easeInOut, lerp, on, pop, rnd, span }

// # depth: a soft wood shadow under each object
export const Shade: React.FC<{ x: number; y?: number; w: number; o?: number; night?: boolean }> = ({ x, y = G, w, o = 1, night }) => <ellipse cx={x} cy={y + 6} rx={w / 2} ry={w * 0.07} fill={night ? '#000' : K.oakD} opacity={(night ? 0.35 : 0.3) * o} />

// # base colour always drawn first (so a scene dip never flashes black or a light colour on a night cut)
export const Defs: React.FC<{ night?: boolean }> = ({ night }) => (
  <>
    <rect width={1920} height={1080} fill={night ? K.plum : K.wall} />
    <defs>
      <linearGradient id="mw-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBF3E2" /><stop offset="1" stopColor={K.wall} /></linearGradient>
      <linearGradient id="mw-desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={K.oakL} /><stop offset="0.18" stopColor={K.oak} /><stop offset="1" stopColor={K.oakD} /></linearGradient>
      <linearGradient id="mw-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={K.plumD} /><stop offset="1" stopColor={K.plum} /></linearGradient>
      <linearGradient id="mw-deskN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3E33" /><stop offset="1" stopColor="#2E201C" /></linearGradient>
      <linearGradient id="mw-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#DCEBFF" /><stop offset="1" stopColor="#A9C4F2" /></linearGradient>
      <linearGradient id="mw-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4D78EA" /><stop offset="1" stopColor={K.cobaltD} /></linearGradient>
      <linearGradient id="mw-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={K.mustardL} /><stop offset="1" stopColor={K.mustardD} /></linearGradient>
      <radialGradient id="mw-lamp" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#FFE7A8" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE7A8" stopOpacity="0" /></radialGradient>
      <radialGradient id="mw-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF1C2" stopOpacity="0.9" /><stop offset="1" stopColor="#FFF1C2" stopOpacity="0" /></radialGradient>
      <radialGradient id="mw-vig" cx="0.5" cy="0.45" r="0.8"><stop offset="0.65" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#3A2410" stopOpacity="0.18" /></radialGradient>
      <filter id="mw-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0.06 0" /></filter>
    </defs>
  </>
)
export const Grain: React.FC = () => <><rect width={1920} height={1080} filter="url(#mw-grain)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#mw-vig)" pointerEvents="none" /></>

// # DESK DAY: cream wall, a tall window with light beams, an oak desk with grain
export const Desk: React.FC<{ f: number; window?: boolean; tint?: string }> = ({ f, window: w = true, tint }) => (
  <g>
    <rect width={1920} height={1080} fill="url(#mw-wall)" />
    {tint && <rect width={1920} height={G} fill={tint} opacity={0.18} />}
    {w && <g>
      <rect x={1380} y={120} width={420} height={640} rx={10} fill="#E6F0FA" stroke="#fff" strokeWidth={18} />
      <rect x={1380} y={430} width={420} height={14} fill="#fff" /><rect x={1584} y={120} width={14} height={640} fill="#fff" />
      <ellipse cx={1500} cy={300} rx={70} ry={22} fill="#fff" opacity={0.8} transform={`translate(${Math.sin(f / 90) * 20} 0)`} />
      <path d={`M1380 760 L1800 760 L1460 ${G} L980 ${G} Z`} fill="#FFF6DC" opacity={0.55} />
      <path d="M1380 120 L1800 120 L1300 900 L760 900 Z" fill="#FFF8E6" opacity={0.18} />
    </g>}
    <rect x={0} y={G - 6} width={1920} height={12} fill={K.oakL} />
    <rect y={G} width={1920} height={180} fill="url(#mw-desk)" />
    {[40, 90, 140].map((d, k) => <path key={k} d={`M0 ${G + d} Q480 ${G + d - 10} 960 ${G + d + 4} T1920 ${G + d - 4}`} stroke={K.oakD} strokeWidth={3} fill="none" opacity={0.35} />)}
  </g>
)
// # AFTER HOURS: plum room, a lamp cone, a dark desk
export const Night: React.FC<{ f: number; lamp?: number }> = ({ f, lamp = 960 }) => (
  <g>
    <rect width={1920} height={1080} fill="url(#mw-night)" />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={rnd(k) * 1920} cy={rnd(k + 50) * 600} r={2 + rnd(k + 9) * 2} fill="#fff" opacity={0.2 + 0.25 * (0.5 + 0.5 * Math.sin(f / 20 + k))} />)}
    <path d={`M${lamp - 40} 0 L${lamp + 40} 0 L${lamp + 620} ${G} L${lamp - 620} ${G} Z`} fill="url(#mw-lamp)" />
    <rect y={G} width={1920} height={180} fill="url(#mw-deskN)" />
    <ellipse cx={lamp} cy={G + 20} rx={640} ry={40} fill="#FFE7A8" opacity={0.12} />
  </g>
)

// ------------------------------------------------------------ objects (all our own drawings)
// # a pill tag
export const Tag: React.FC<{ x: number; y: number; text: string; size?: number; bg?: string; color?: string; o?: number; r?: number }> = ({ x, y, text, size = 46, bg = K.ink, color = K.white, o = 1, r = 0 }) => {
  if (o <= 0.01) return null
  const w = Math.max(80, text.length * size * 0.5 + 48)
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${0.92 + 0.08 * o})`}><rect x={-w / 2} y={-size * 0.7} width={w} height={size * 1.32} rx={size * 0.2} fill={bg} /><rect x={-w / 2 + 6} y={-size * 0.7 + 4} width={w - 12} height={size * 0.28} rx={size * 0.1} fill="#fff" opacity={0.18} /><text y={size * 0.33} textAnchor="middle" fill={color} style={BB(size)}>{text}</text></g>
}
// # a hand-drawn red cross over a drawing (r68: cross the drawing, never words)
export const Cross: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-80 -80 L${-80 + 160 * clamp01(p * 2)} ${-80 + 160 * clamp01(p * 2)}`} stroke={K.red} strokeWidth={24} strokeLinecap="round" /><path d={`M80 -80 L${80 - 160 * clamp01(p * 2 - 1)} ${-80 + 160 * clamp01(p * 2 - 1)}`} stroke={K.red} strokeWidth={24} strokeLinecap="round" /></g>
)
export const Check: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (0.8 + 0.2 * p)})`} opacity={Math.min(1, p * 2)}><circle r={64} fill={K.green} /><path d="M-30 0 L-8 24 L34 -24" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
)
// # a gold coin with an embossed label
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; spin?: number; label?: string }> = ({ x, y, r = 40, o = 1, spin = 0, label = '$' }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${Math.max(0.2, Math.abs(Math.cos(spin)))} 1)`}>
    <circle r={r} cy={r * 0.14} fill={K.mustardD} /><circle r={r} fill="url(#mw-gold)" /><circle r={r * 0.74} fill="none" stroke="#fff" strokeWidth={r * 0.07} opacity={0.6} />
    <text y={r * 0.3} textAnchor="middle" fill={K.mustardD} style={BB(r * (label.length > 3 ? 0.55 : 0.85))}>{label}</text>
  </g>
)
// # a stack of green-grey banknotes (money pile) with a label band
export const Cash: React.FC<{ x: number; y: number; s?: number; o?: number; n?: number; label?: string; color?: string }> = ({ x, y, s = 1, o = 1, n = 6, label, color = K.sage }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={300} />
    {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 6 - 3} ${-k * 22})`}><rect x={-130} y={-22} width={260} height={22} rx={4} fill={k % 2 ? K.sageD : color} /><rect x={-130} y={-22} width={260} height={5} fill="#fff" opacity={0.25} /></g>)}
    <rect x={-40} y={-n * 22 - 2} width={80} height={n * 22 + 2} fill={K.mustard} opacity={0.9} />
    {label && <Tag x={0} y={-n * 22 - 60} text={label} size={48} bg={K.ink} />}
  </g>
)
// # a money bag
export const Bag: React.FC<{ x: number; y: number; s?: number; o?: number; text?: string; color?: string; night?: boolean }> = ({ x, y, s = 1, o = 1, text = '', color = K.sageD, night }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={300} night={night} />
    <path d="M-50 -220 Q0 -250 50 -220 L30 -180 Q160 -120 150 -30 Q140 0 0 0 Q-140 0 -150 -30 Q-160 -120 -30 -180 Z" fill={color} />
    <path d="M-60 -185 Q0 -165 60 -185" stroke={K.mustard} strokeWidth={12} fill="none" /><path d="M-110 -110 Q-120 -60 -100 -30" stroke="#fff" strokeWidth={10} fill="none" opacity={0.3} />
    <text y={-58} textAnchor="middle" fill="#fff" style={BB(text.length > 6 ? 50 : text.length > 4 ? 60 : 74)}>{text}</text></g>
)
// # a tear-off desk calendar
export const Cal: React.FC<{ x: number; y: number; s?: number; o?: number; top: string; big: string; color?: string }> = ({ x, y, s = 1, o = 1, top, big, color = K.tomato }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-140} y={-140} width={280} height={290} rx={22} fill={K.ink} /><rect x={-128} y={-128} width={256} height={266} rx={16} fill="#fff" />
    <rect x={-128} y={-128} width={256} height={74} rx={16} fill={color} /><rect x={-128} y={-70} width={256} height={16} fill={color} />
    {[-70, 70].map((d) => <rect key={d} x={d - 8} y={-156} width={16} height={44} rx={8} fill={K.inkL} />)}
    <text y={-76} textAnchor="middle" fill="#fff" style={BB(top.length > 9 ? 36 : 46, 3)}>{top}</text><text y={84} textAnchor="middle" fill={K.ink} style={BB(big.length > 4 ? 96 : 128)}>{big}</text></g>
)
// # the 1975 kit computer: a blue metal box with a row of toggle switches and red lights
export const KitBox: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; alive?: number }> = ({ x, y, s = 1, o = 1, f, alive = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={620} />
    <rect x={-300} y={-260} width={600} height={260} rx={14} fill="#3D5A8C" /><rect x={-300} y={-260} width={600} height={60} rx={14} fill="#7C94BF" /><rect x={-300} y={-214} width={600} height={14} fill="#33507F" />
    <rect x={-270} y={-180} width={540} height={150} rx={8} fill="#22324F" />
    {Array.from({ length: 16 }, (_, k) => { const lit = alive > 0 ? 0.5 + 0.5 * Math.sin(f / 4 + k * 1.7) : 0.15
      return <g key={k}><circle cx={-240 + k * 32} cy={-150} r={9} fill={K.red} opacity={0.25 + 0.75 * lit * Math.max(alive, 0.2)} /><rect x={-246 + k * 32} y={-110} width={12} height={46} rx={4} fill="#DDE3EE" /><rect x={-248 + k * 32} y={(k + Math.floor(f / 40) * alive) % 3 === 0 ? -110 : -84} width={16} height={20} rx={4} fill="#fff" /></g> })}
    <rect x={-300} y={-24} width={600} height={24} fill="#2E4672" />
  </g>
)
// # a beige 1980s personal computer with a monitor; screen = 'dos' (C:\>), 'win' (boxes + pointer), 'off'
export const PC: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; screen?: 'dos' | 'win' | 'off' | 'glow'; label?: string; tint?: string }> = ({ x, y, s = 1, o = 1, f, screen = 'dos', label, tint = K.beige }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={460} />
    <rect x={-220} y={-110} width={440} height={110} rx={12} fill={tint} /><rect x={-220} y={-110} width={440} height={20} rx={10} fill="#fff" opacity={0.35} />
    <rect x={40} y={-78} width={130} height={16} rx={4} fill={K.beigeD} /><rect x={40} y={-48} width={130} height={16} rx={4} fill={K.beigeD} /><circle cx={-170} cy={-55} r={10} fill={K.sage} />
    <rect x={-180} y={-430} width={360} height={310} rx={22} fill={tint} /><rect x={-150} y={-400} width={300} height={230} rx={14} fill={screen === 'win' ? K.cobaltL : '#1C2233'} />
    {screen === 'dos' && <g><text x={-130} y={-360} fill="#9FF0B0" style={MONO(30)}>C:\&gt;</text>{Math.floor(f / 15) % 2 === 0 && <rect x={-50} y={-382} width={18} height={26} fill="#9FF0B0" />}</g>}
    {screen === 'glow' && <rect x={-150} y={-400} width={300} height={230} rx={14} fill="url(#mw-screen)" />}
    {screen === 'win' && <g><rect x={-136} y={-386} width={160} height={110} rx={6} fill="#fff" stroke={K.cobaltD} strokeWidth={4} /><rect x={-136} y={-386} width={160} height={20} fill={K.cobalt} /><rect x={-10} y={-330} width={136} height={130} rx={6} fill="#fff" stroke={K.cobaltD} strokeWidth={4} /><rect x={-10} y={-330} width={136} height={20} fill={K.tomato} />
      <path d={`M${40 + 30 * Math.sin(f / 25)} ${-280 + 20 * Math.cos(f / 30)} l0 34 l9 -9 l8 16 l7 -3 l-8 -16 l13 0 Z`} fill="#fff" stroke={K.ink} strokeWidth={3} /></g>}
    {label && <Tag x={0} y={-470} text={label} size={40} bg={K.ink} />}
  </g>
)
// # a modern laptop; its screen shows our own "window" drawing (cobalt sky + one window frame)
export const Laptop: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; screen?: React.ReactNode }> = ({ x, y, s = 1, o = 1, screen }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={620} />
    <path d="M-300 0 L300 0 L270 -30 L-270 -30 Z" fill="#C9CED8" /><rect x={-60} y={-12} width={120} height={8} rx={4} fill="#A8AEBB" />
    <rect x={-250} y={-360} width={500} height={330} rx={18} fill="#3A3F4D" /><rect x={-232} y={-342} width={464} height={294} rx={10} fill="url(#mw-screen)" />
    {screen ?? <WinGlyph x={0} y={-195} s={0.9} />}
  </g>
)
// # our own drawing for "Windows": a window frame with four panes of sky (single colour, never the logo)
export const WinGlyph: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-110} y={-90} width={220} height={180} rx={10} fill="#fff" opacity={0.95} /><rect x={-96} y={-76} width={192} height={152} rx={6} fill="#BFD7FF" />
    <ellipse cx={-30} cy={-30} rx={40} ry={14} fill="#fff" /><rect x={-4} y={-76} width={8} height={152} fill="#fff" /><rect x={-96} y={-4} width={192} height={8} fill="#fff" /><rect x={-120} y={86} width={240} height={14} rx={6} fill="#fff" /></g>
)
// # a document card: 'word' (lines of text) or 'sheet' (grid of cells) or 'mail' (envelope) or 'call' (video tiles)
export const Doc: React.FC<{ x: number; y: number; s?: number; o?: number; kind: 'word' | 'sheet' | 'mail' | 'call' | 'code' | 'profile'; r?: number; f?: number }> = ({ x, y, s = 1, o = 1, kind, r = 0, f = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={300} rx={18} fill="#000" opacity={0.12} transform="translate(8 10)" />
    <rect x={-120} y={-150} width={240} height={300} rx={18} fill="#fff" />
    {kind === 'word' && <g><rect x={-120} y={-150} width={240} height={50} rx={18} fill={K.cobalt} /><rect x={-120} y={-118} width={240} height={18} fill={K.cobalt} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-90} y={-70 + k * 34} width={k % 3 === 2 ? 110 : 180} height={14} rx={7} fill={K.inkL} />)}</g>}
    {kind === 'sheet' && <g><rect x={-120} y={-150} width={240} height={50} rx={18} fill={K.sageD} /><rect x={-120} y={-118} width={240} height={18} fill={K.sageD} />{Array.from({ length: 5 }, (_, r2) => Array.from({ length: 3 }, (_, c2) => <rect key={r2 + '-' + c2} x={-96 + c2 * 66} y={-80 + r2 * 44} width={58} height={36} rx={4} fill={(r2 + c2) % 2 ? K.sageL : '#EEF5F0'} />))}<path d="M-80 100 L-30 60 L20 80 L80 20" stroke={K.sageD} strokeWidth={8} fill="none" /></g>}
    {kind === 'mail' && <g><rect x={-90} y={-60} width={180} height={120} rx={10} fill={K.cobaltL} /><path d="M-90 -60 L0 10 L90 -60" stroke={K.cobalt} strokeWidth={8} fill="none" /></g>}
    {kind === 'call' && <g>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${(k % 2) * 104 - 52} ${Math.floor(k / 2) * 110 - 55})`}><rect x={-46} y={-48} width={92} height={96} rx={10} fill={[K.tomatoL, K.sageL, K.mustardL, K.cobaltL][k]} /><circle cy={-10} r={18} fill={[K.tomato, K.sageD, K.mustardD, K.cobalt][k]} /><path d="M-28 40 Q0 0 28 40" fill={[K.tomato, K.sageD, K.mustardD, K.cobalt][k]} /></g>)}</g>}
    {kind === 'code' && <g><rect x={-120} y={-150} width={240} height={300} rx={18} fill="#23263A" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={-90 + (k % 3) * 20} y={-110 + k * 34} width={[120, 90, 140, 70, 110, 60, 100][k]} height={14} rx={7} fill={[K.mustard, K.sage, K.tomatoL, K.cobaltL][k % 4]} />)}</g>}
    {kind === 'profile' && <g><rect x={-120} y={-150} width={240} height={90} rx={18} fill={K.cobaltD} /><circle cy={-60} r={44} fill={K.mustardL} stroke="#fff" strokeWidth={8} /><rect x={-80} y={10} width={160} height={18} rx={9} fill={K.ink} /><rect x={-60} y={46} width={120} height={14} rx={7} fill={K.inkL} /><rect x={-70} y={90} width={140} height={36} rx={18} fill={K.cobalt} /></g>}
  </g>
)
// # a building on the desk (cardboard-model look) with a name plate
export const Block: React.FC<{ x: number; y: number; w?: number; h?: number; o?: number; name?: string; color?: string; roof?: string; lit?: number; night?: boolean }> = ({ x, y, w = 300, h = 400, o = 1, name, color = K.beige, roof, lit = 0.4, night }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}><Shade x={0} y={0} w={w * 1.25} night={night} />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={color} /><rect x={w / 2 - w * 0.18} y={-h} width={w * 0.18} height={h} fill="#000" opacity={0.12} />
    <rect x={-w / 2 - 10} y={-h - 18} width={w + 20} height={22} rx={6} fill={roof ?? K.ink2} />
    {Array.from({ length: Math.max(1, Math.floor((h - 80) / 80)) }, (_, r) => Array.from({ length: Math.max(1, Math.floor(w / 90)) }, (_, c2) => { const n = Math.max(1, Math.floor(w / 90)); return <rect key={r + '-' + c2} x={-w / 2 + (w / n) * c2 + w / n / 2 - 22} y={-h + 40 + r * 80} width={44} height={44} rx={6} fill={night ? '#FFE7A8' : '#fff'} opacity={0.35 + lit * 0.6 * rnd(r * 7 + c2 + x)} /> }))}
    {name && <Tag x={0} y={-h - 70} text={name} size={40} bg={K.ink} />}
  </g>
)
// # a data-center hall: a long low building with rows of humming server racks seen through a glass front
export const Hall: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; racks?: number; lit?: number; night?: boolean; build?: number }> = ({ x, y, s = 1, o = 1, f, racks = 6, lit = 1, night, build = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={760} night={night} />
    <rect x={-360} y={-300 * build} width={720} height={300 * build} rx={10} fill={night ? '#3B3560' : '#DCD3C2'} />
    {build >= 0.99 && <g><rect x={-330} y={-260} width={660} height={230} rx={8} fill={night ? '#1C1833' : '#2A2E40'} />
      {Array.from({ length: racks }, (_, k) => <g key={k} transform={`translate(${-300 + k * (600 / Math.max(1, racks - 1))} -40)`}><rect x={-34} y={-200} width={68} height={200} rx={6} fill="#47507A" />
        {Array.from({ length: 6 }, (_, j) => <circle key={j} cx={-14 + (j % 2) * 28} cy={-180 + Math.floor(j / 2) * 60} r={7} fill={j % 2 ? K.sage : K.mustard} opacity={lit * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(f / 5 + k * 2 + j)))} />)}</g>)}
      <rect x={-360} y={-320} width={720} height={26} rx={8} fill={K.ink2} />
      {[-240, 0, 240].map((d) => <g key={d} transform={`translate(${d} -332)`}><rect x={-30} y={-40} width={60} height={40} rx={6} fill="#B9B0A0" /><circle cy={-20} r={14} fill="none" stroke="#8E8676" strokeWidth={4} transform={`rotate(${f * 6})`} /></g>)}</g>}
  </g>
)
// # a crane for building scenes
export const Crane: React.FC<{ x: number; y: number; s?: number; o?: number; f: number }> = ({ x, y, s = 1, o = 1, f }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-14} y={-620} width={28} height={620} fill={K.mustard} />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M-14 ${-k * 50} L14 ${-k * 50 - 50}`} stroke={K.mustardD} strokeWidth={5} />)}
    <rect x={-80} y={-640} width={420} height={24} fill={K.mustard} /><rect x={-120} y={-640} width={60} height={50} fill={K.ink2} />
    <line x1={260 + 40 * Math.sin(f / 40)} y1={-616} x2={260 + 40 * Math.sin(f / 40)} y2={-420} stroke={K.ink} strokeWidth={4} /><rect x={230 + 40 * Math.sin(f / 40)} y={-420} width={60} height={40} rx={6} fill={K.cobalt} /></g>
)
// # a court building (columns), for the antitrust story
export const Court: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string; night?: boolean }> = ({ x, y, s = 1, o = 1, sign = 'COURT', night }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={640} night={night} />
    <rect x={-300} y={-50} width={600} height={50} fill="#C8BFAE" /><rect x={-260} y={-330} width={520} height={280} fill="#EFE8DA" /><path d="M-290 -330 L0 -450 L290 -330 Z" fill="#E2D9C7" stroke="#C8BFAE" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-230 + k * 88} y={-310} width={34} height={250} rx={6} fill="#D8CFBD" />)}
    <text y={-348} textAnchor="middle" fill={K.ink2} style={BB(38, 6)}>{sign}</text></g>
)
// # a judge's gavel that swings down on p (0→1)
export const Gavel: React.FC<{ x: number; y: number; s?: number; o?: number; p: number }> = ({ x, y, s = 1, o = 1, p }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-90} y={-20} width={180} height={30} rx={8} fill={K.oakD} />
    <g transform={`rotate(${lerp(-50, 0, easeOut(p))} 120 -10)`}><rect x={-40} y={-120} width={200} height={20} rx={10} fill={K.oak} /><rect x={-70} y={-160} width={70} height={100} rx={14} fill={K.oakD} /></g></g>
)
// # a smartphone; screen tint + an optional label tag
export const Phone: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string; label?: string; crack?: number; r?: number }> = ({ x, y, s = 1, o = 1, color = K.cobalt, label, crack = 0, r = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-180} width={180} height={360} rx={30} fill="#2B2B35" /><rect x={-78} y={-160} width={156} height={310} rx={18} fill={color} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-60 + (k % 3) * 44} y={-130 + Math.floor(k / 3) * 50} width={32} height={32} rx={9} fill="#fff" opacity={0.75} />)}
    <rect x={-20} y={160} width={40} height={6} rx={3} fill="#666" />
    {crack > 0 && <path d={`M-60 -100 L-10 -40 L-40 10 L20 60 L0 120`} stroke="#fff" strokeWidth={6} fill="none" opacity={crack} strokeDasharray={400} strokeDashoffset={400 * (1 - crack)} />}
    {label && <Tag x={0} y={230} text={label} size={36} bg={K.ink} />}
  </g>
)
// # a long horizontal bar (for comparisons), label inside
export const Bar: React.FC<{ x: number; y: number; w: number; h?: number; color: string; label?: string; o?: number; ls?: number }> = ({ x, y, w, h = 110, color, label, o = 1, ls = 46 }) => o <= 0.01 || w < 1 ? null : (
  <g opacity={o}><rect x={x} y={y} width={w} height={h} rx={14} fill={color} /><rect x={x + 8} y={y + 8} width={Math.max(0, w - 16)} height={h * 0.22} rx={8} fill="#fff" opacity={0.2} />{label && w > 140 && <text x={x + w / 2} y={y + h / 2 + ls * 0.34} textAnchor="middle" fill="#fff" style={BB(ls)}>{label}</text>}</g>
)
// # the small word-synced flourish under the headline (fills short gaps between drawing beats)
export const Mark: React.FC<{ f: number; at: number[]; y?: number; w?: number; color?: string }> = ({ f, at, y = 214, w = 360, color = K.tomato }) => {
  const a = at.filter((t) => f >= t && f < t + 26).pop()
  if (a === undefined) return null
  const p = clamp01((f - a) / 10), o = 1 - clamp01((f - a - 14) / 12), x0 = 960 - w / 2
  return <g opacity={o}><rect x={x0} y={y - 3} width={w * p} height={6} rx={3} fill={color} /><circle cx={x0 + w * p} cy={y} r={8} fill={color} /></g>
}
// # a curved arrow from (x1,y1) to (x2,y2) drawn on p
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; color?: string; bend?: number; w?: number }> = ({ x1, y1, x2, y2, p, color = K.ink, bend = -80, w = 10 }) => {
  if (p <= 0.01) return null
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend, L = 2000
  const ang = Math.atan2(y2 - (my + (y2 - my) * 0.5), x2 - (mx + (x2 - mx) * 0.5)) * 180 / Math.PI
  return <g><path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
    {p > 0.95 && <path d="M-26 -16 L0 0 L-26 16" transform={`translate(${x2} ${y2}) rotate(${ang})`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />}</g>
}
// # a cloud shape (for Azure), cobalt with a light rim
export const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string; label?: string }> = ({ x, y, s = 1, o = 1, color = K.cobalt, label }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-180 60 Q-250 60 -250 0 Q-250 -70 -170 -70 Q-150 -150 -60 -140 Q0 -200 80 -150 Q170 -170 190 -80 Q260 -70 250 0 Q250 60 180 60 Z" fill={color} />
    <path d="M-170 -70 Q-150 -150 -60 -140 Q0 -200 80 -150" stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} />
    {label && <text y={22} textAnchor="middle" fill="#fff" style={BB(70, 6)}>{label}</text>}
  </g>
)
