// ============================================================
// KIT — long video "OpenAI: The Full Story of the Company Behind ChatGPT" (1920×1080), drawn fresh (r82/r83).
// Art direction: THE GLASS GREENHOUSE. A bright morning world of thin white glass arches over a pale mint sky,
// flat objects in mint, coral, sunflower yellow and deep teal ink, each with a crisp white rim light and a long soft
// floor shadow (depth). Two moods: DAY = mint sky + glass arches + pale stone floor (the story, the money);
// BLUEPRINT NIGHT = deep teal with a fine white grid and a glowing horizon (crisis, costs, fights).
// ChatGPT is drawn as THE CHAT BOX: a rounded white screen with a mint top bar and a blinking cursor (our own
// drawing, never a logo). The charity is a small glass greenhouse with a heart sign.
// Only the engine (timing, Person rig, Headline, Mini) is shared with other videos.
// ============================================================
import React from 'react'
import { clamp01, easeOut, easeInOut, lerp, on, pop, rnd, span } from '../kit'

export const G = 900
export const O = {
  ink: '#173B45', ink2: '#4E6F78', inkL: '#9CB3B8',
  mint: '#7FD3B8', mintD: '#3E9E83', mintL: '#D8F2E8',
  sky: '#DDF1F2', skyD: '#9CCFD6', glass: '#FFFFFF',
  coral: '#F27B63', coralD: '#C2533E', coralL: '#FBD0C5',
  sun: '#F6C445', sunD: '#C99418', sunL: '#FCEBB5',
  stone: '#EDE6DA', stoneD: '#D6CCBB', teal: '#0F3D45', tealD: '#082A31', tealL: '#24606B',
  lilac: '#9E8BD6', lilacL: '#DDD5F3', red: '#E0493F', green: '#2FA36B', white: '#FFFFFF',
}
export const BB = (size: number, ls = 1.5): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700): React.CSSProperties => ({ font: `${w} ${size}px Inter` })

export const cues = <T extends Record<string, string>>(c: (k: string) => number, M: T) => Object.fromEntries(Object.entries(M).map(([k, v]) => [k, c(v)])) as { [P in keyof T]: number }
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
export const win = (f: number, a: number, b: number, d = 8) => on(f, a, d) * (1 - easeOut(span(f, b - d, b)))
export { clamp01, easeOut, easeInOut, lerp, on, pop, rnd, span }

// # depth: a long soft floor shadow + a white rim on top of each object
export const Shade: React.FC<{ x: number; y?: number; w: number; o?: number }> = ({ x, y = G, w, o = 1 }) => <ellipse cx={x} cy={y + 4} rx={w / 2} ry={w * 0.06} fill={O.teal} opacity={0.14 * o} />

export const Defs: React.FC<{ night?: boolean }> = ({ night }) => (
  <>
    <rect width={1920} height={1080} fill={night ? O.teal : O.sky} />
    <defs>
      <linearGradient id="oa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CDEDEA" /><stop offset="1" stopColor="#F4FBF8" /></linearGradient>
      <linearGradient id="oa-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={O.tealD} /><stop offset="0.75" stopColor={O.teal} /><stop offset="1" stopColor="#1E5A63" /></linearGradient>
      <linearGradient id="oa-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={O.stone} /><stop offset="1" stopColor={O.stoneD} /></linearGradient>
      <linearGradient id="oa-floorN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#164D56" /><stop offset="1" stopColor={O.tealD} /></linearGradient>
      <linearGradient id="oa-sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={O.sunL} /><stop offset="1" stopColor={O.sunD} /></linearGradient>
      <linearGradient id="oa-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EEF7F5" /></linearGradient>
      <radialGradient id="oa-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF6C8" stopOpacity="0.9" /><stop offset="1" stopColor="#FFF6C8" stopOpacity="0" /></radialGradient>
      <radialGradient id="oa-vig" cx="0.5" cy="0.45" r="0.8"><stop offset="0.65" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0B2A30" stopOpacity="0.2" /></radialGradient>
      <filter id="oa-grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="21" /><feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.2  0 0 0 0 0.22  0 0 0 0.06 0" /></filter>
    </defs>
  </>
)
export const Grain: React.FC = () => <><rect width={1920} height={1080} filter="url(#oa-grain)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#oa-vig)" pointerEvents="none" /></>

// # DAY: mint sky, thin glass arches far back, pale stone floor
export const Day: React.FC<{ f: number; arches?: boolean; tint?: string }> = ({ f, arches = true, tint }) => (
  <g>
    <rect width={1920} height={1080} fill="url(#oa-sky)" />
    {tint && <rect width={1920} height={1080} fill={tint} opacity={0.22} />}
    {arches && <g opacity={0.7}>{Array.from({ length: 6 }, (_, k) => { const x = 160 + k * 320; return <path key={k} d={`M${x - 150} ${G} L${x - 150} 420 Q${x} 180 ${x + 150} 420 L${x + 150} ${G}`} stroke="#fff" strokeWidth={6} fill="#fff" fillOpacity={0.18} /> })}
      {[0, 1, 2, 3].map((k) => <rect key={k} x={0} y={420 + k * 120} width={1920} height={3} fill="#fff" opacity={0.6} />)}</g>}
    {[[300, 120], [1400, 90]].map(([x, y], k) => { const dx = ((f * 0.3 + x) % 2100) - 100; return <g key={k} transform={`translate(${dx} ${y})`} opacity={0.85}><ellipse rx={110} ry={26} fill="#fff" /><ellipse cx={40} cy={-16} rx={60} ry={26} fill="#fff" /></g> })}
    <rect y={G} width={1920} height={180} fill="url(#oa-floor)" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={G} width={2} height={180} fill={O.stoneD} />)}
  </g>
)
// # BLUEPRINT NIGHT: deep teal, fine grid, glowing horizon
export const Night: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={1920} height={1080} fill="url(#oa-night)" />
    {Array.from({ length: 24 }, (_, k) => <rect key={k} x={k * 80} y={0} width={1} height={G} fill="#fff" opacity={0.07} />)}
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={0} y={k * 80} width={1920} height={1} fill="#fff" opacity={0.07} />)}
    <ellipse cx={960} cy={G} rx={1100} ry={60} fill={O.mint} opacity={0.12 + 0.04 * Math.sin(f / 30)} />
    <rect y={G} width={1920} height={180} fill="url(#oa-floorN)" />
  </g>
)

// ------------------------------------------------------------ THE CHAT BOX (ChatGPT, our own drawing)
export const ChatBox: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; lines?: string[]; typed?: number; dark?: boolean }> = ({ x, y, s = 1, o = 1, f, lines = [], typed = 1, dark }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shade x={0} y={250} w={460} />
    <rect x={-230} y={-200} width={460} height={420} rx={36} fill={dark ? O.tealL : O.ink} />
    <rect x={-214} y={-184} width={428} height={388} rx={26} fill="url(#oa-screen)" />
    <rect x={-214} y={-184} width={428} height={58} rx={26} fill={O.mint} /><rect x={-214} y={-150} width={428} height={24} fill={O.mint} />
    {[0, 1, 2].map((k) => <circle key={k} cx={-180 + k * 28} cy={-155} r={9} fill="#fff" opacity={0.8} />)}
    {lines.map((l, k) => { const p = clamp01(typed * lines.length - k); const n = Math.floor(l.length * p)
      return p > 0 && <g key={k}><rect x={k % 2 ? -190 : -40} y={-100 + k * 78} width={230} height={58} rx={20} fill={k % 2 ? O.mintL : O.coralL} /><text x={k % 2 ? -75 : 75} y={-62 + k * 78} textAnchor="middle" fill={O.ink} style={IN(24, 600)}>{l.slice(0, n)}</text></g> })}
    <rect x={-190} y={150} width={380} height={36} rx={18} fill="#fff" stroke={O.skyD} strokeWidth={3} />
    {Math.floor(f / 15) % 2 === 0 && <rect x={-170} y={158} width={4} height={20} fill={O.ink} />}
  </g>
)
// # the charity: a small glass greenhouse with a heart sign
export const Greenhouse: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string; glow?: number }> = ({ x, y, s = 1, o = 1, sign = 'NONPROFIT', glow = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shade x={0} y={0} w={520} />
    {glow > 0 && <circle cy={-200} r={320} fill="url(#oa-glow)" opacity={glow} />}
    <path d="M-230 0 L-230 -220 L0 -380 L230 -220 L230 0 Z" fill="#fff" fillOpacity={0.55} stroke="#fff" strokeWidth={10} />
    <path d="M-230 -220 L0 -380 L230 -220" stroke={O.mintD} strokeWidth={8} fill="none" />
    {[-115, 0, 115].map((d) => <rect key={d} x={d - 3} y={-300 + Math.abs(d) * 0.7} width={6} height={300 - Math.abs(d) * 0.7} fill={O.mintD} opacity={0.6} />)}
    <rect x={-230} y={-120} width={460} height={5} fill={O.mintD} opacity={0.6} />
    {[-150, -60, 60, 150].map((d, k) => <g key={d} transform={`translate(${d} -10)`}><rect x={-26} y={-30} width={52} height={30} fill={O.coralD} /><path d={`M0 -30 Q${-40 + k * 8} -90 0 -120 Q${30} -80 0 -30`} fill={O.mintD} /></g>)}
    <g transform="translate(0 -250)"><path d="M0 26 C-50 -6 -40 -50 0 -26 C40 -50 50 -6 0 26 Z" fill={O.coral} /></g>
    {sign && <g transform="translate(0 50)"><rect x={-Math.max(120, sign.length * 14 + 30)} y={-26} width={Math.max(240, sign.length * 28 + 60)} height={52} rx={26} fill={O.ink} /><text y={12} textAnchor="middle" fill="#fff" style={BB(38, 4)}>{sign}</text></g>}
  </g>
)
// # a pill tag
export const Tag: React.FC<{ x: number; y: number; text: string; size?: number; bg?: string; color?: string; o?: number; r?: number }> = ({ x, y, text, size = 46, bg = O.ink, color = O.white, o = 1, r = 0 }) => {
  if (o <= 0.01) return null
  const w = Math.max(80, text.length * size * 0.5 + 48)
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${0.92 + 0.08 * o})`}><rect x={-w / 2} y={-size * 0.7} width={w} height={size * 1.32} rx={size * 0.66} fill={bg} /><rect x={-w / 2 + 6} y={-size * 0.7 + 4} width={w - 12} height={size * 0.3} rx={size * 0.15} fill="#fff" opacity={0.18} /><text y={size * 0.33} textAnchor="middle" fill={color} style={BB(size)}>{text}</text></g>
}
export const Cross: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-80 -80 L${-80 + 160 * clamp01(p * 2)} ${-80 + 160 * clamp01(p * 2)}`} stroke={O.red} strokeWidth={24} strokeLinecap="round" /><path d={`M80 -80 L${80 - 160 * clamp01(p * 2 - 1)} ${-80 + 160 * clamp01(p * 2 - 1)}`} stroke={O.red} strokeWidth={24} strokeLinecap="round" /></g>
)
export const Check: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (0.8 + 0.2 * p)})`} opacity={Math.min(1, p * 2)}><circle r={64} fill={O.green} /><path d="M-30 0 L-8 24 L34 -24" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
)
// # a flat mint coin with a star
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; spin?: number; label?: string }> = ({ x, y, r = 40, o = 1, spin = 0, label }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${Math.max(0.2, Math.abs(Math.cos(spin)))} 1)`}>
    <circle r={r} cy={r * 0.12} fill={O.sunD} /><circle r={r} fill="url(#oa-sun)" /><circle r={r * 0.74} fill="none" stroke="#fff" strokeWidth={r * 0.07} opacity={0.7} />
    {label ? <text y={r * 0.3} textAnchor="middle" fill={O.ink} style={BB(r * 0.8)}>{label}</text> : <path d={`M0 ${-r * 0.42} L${r * 0.12} ${-r * 0.12} L${r * 0.42} ${-r * 0.1} L${r * 0.18} ${r * 0.1} L${r * 0.26} ${r * 0.42} L0 ${r * 0.24} L${-r * 0.26} ${r * 0.42} L${-r * 0.18} ${r * 0.1} L${-r * 0.42} ${-r * 0.1} L${-r * 0.12} ${-r * 0.12} Z`} fill="#fff" />}
  </g>
)
// # a money sack (coral) with a label
export const Sack: React.FC<{ x: number; y: number; s?: number; o?: number; text?: string; color?: string }> = ({ x, y, s = 1, o = 1, text = '', color = O.mintD }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={300} />
    <path d="M-50 -220 Q0 -250 50 -220 L30 -180 Q160 -120 150 -30 Q140 0 0 0 Q-140 0 -150 -30 Q-160 -120 -30 -180 Z" fill={color} />
    <path d="M-60 -185 Q0 -165 60 -185" stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} /><path d="M-110 -110 Q-120 -60 -100 -30" stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} />
    <text y={-58} textAnchor="middle" fill="#fff" style={BB(text.length > 5 ? 56 : 74)}>{text}</text></g>
)
// # a glass tower (company building) with a name band
export const Tower: React.FC<{ x: number; y: number; w?: number; h?: number; o?: number; name?: string; color?: string; lit?: number }> = ({ x, y, w = 300, h = 560, o = 1, name, color = O.skyD, lit = 0.5 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}><Shade x={0} y={0} w={w * 1.3} />
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} /><rect x={-w / 2} y={-h} width={w * 0.3} height={h} fill="#fff" opacity={0.25} />
    {Array.from({ length: Math.floor(h / 70) - 1 }, (_, r) => <rect key={r} x={-w / 2 + 20} y={-h + 40 + r * 70} width={w - 40} height={36} rx={6} fill="#fff" opacity={0.25 + lit * 0.5 * rnd(r + x)} />)}
    {name && <g transform={`translate(0 ${-h - 40})`}><rect x={-Math.max(110, name.length * 15 + 30)} y={-28} width={Math.max(220, name.length * 30 + 60)} height={56} rx={28} fill={O.ink} /><text y={12} textAnchor="middle" fill="#fff" style={BB(40, 3)}>{name}</text></g>}
  </g>
)
// # a share ticket
export const Ticket: React.FC<{ x: number; y: number; s?: number; o?: number; text?: string; color?: string; r?: number }> = ({ x, y, s = 1, o = 1, text = 'SHARE', color = O.coral, r = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-120 -60 L120 -60 L120 -20 Q100 0 120 20 L120 60 L-120 60 L-120 20 Q-100 0 -120 -20 Z" fill={color} /><rect x={-96} y={-40} width={192} height={80} rx={8} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="10 6" /><text y={14} textAnchor="middle" fill="#fff" style={BB(44)}>{text}</text></g>
)
// # a tear-off calendar block
export const Cal: React.FC<{ x: number; y: number; s?: number; o?: number; top: string; big: string; color?: string }> = ({ x, y, s = 1, o = 1, top, big, color = O.coral }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-140} y={-140} width={280} height={290} rx={22} fill={O.ink} /><rect x={-128} y={-128} width={256} height={266} rx={16} fill="#fff" />
    <rect x={-128} y={-128} width={256} height={74} rx={16} fill={color} /><rect x={-128} y={-70} width={256} height={16} fill={color} />
    <text y={-76} textAnchor="middle" fill="#fff" style={BB(top.length > 9 ? 38 : 48, 3)}>{top}</text><text y={84} textAnchor="middle" fill={O.ink} style={BB(big.length > 4 ? 96 : 128)}>{big}</text></g>
)
// # a server rack (blue tower with green lights)
export const Rack: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; seed?: number }> = ({ x, y, s = 1, o = 1, f, seed = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={260} />
    <rect x={-100} y={-500} width={200} height={500} rx={14} fill={O.tealL} /><rect x={-100} y={-500} width={40} height={500} rx={14} fill="#fff" opacity={0.15} />
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-84} y={-482 + k * 58} width={168} height={44} rx={8} fill={O.teal} />{Array.from({ length: 5 }, (_, j) => <circle key={j} cx={-64 + j * 20} cy={-460 + k * 58} r={5} fill={j % 2 ? O.mint : O.sun} opacity={0.4 + 0.6 * (0.5 + 0.5 * Math.sin(f / 5 + k * 2 + j * 1.3 + seed))} />)}</g>)}
  </g>
)
// # a court building (columns)
export const Court: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string }> = ({ x, y, s = 1, o = 1, sign = 'COURT' }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={640} />
    <rect x={-300} y={-50} width={600} height={50} fill={O.stoneD} /><rect x={-260} y={-330} width={520} height={280} fill="#fff" /><path d="M-290 -330 L0 -450 L290 -330 Z" fill={O.stone} stroke={O.stoneD} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-230 + k * 88} y={-310} width={34} height={250} rx={6} fill={O.stone} />)}
    <text y={-348} textAnchor="middle" fill={O.ink2} style={BB(38, 6)}>{sign}</text></g>
)
// # a long horizontal bar (for split/compare), label inside
export const Bar: React.FC<{ x: number; y: number; w: number; h?: number; color: string; label?: string; o?: number; ls?: number }> = ({ x, y, w, h = 110, color, label, o = 1, ls = 46 }) => o <= 0.01 || w < 1 ? null : (
  <g opacity={o}><rect x={x} y={y} width={w} height={h} rx={h / 2} fill={color} /><rect x={x + 8} y={y + 8} width={Math.max(0, w - 16)} height={h * 0.25} rx={h * 0.12} fill="#fff" opacity={0.2} />{label && w > 140 && <text x={x + w / 2} y={y + h / 2 + ls * 0.34} textAnchor="middle" fill="#fff" style={BB(ls)}>{label}</text>}</g>
)
// # the small word-synced flourish under the headline
export const Mark: React.FC<{ f: number; at: number[]; y?: number; w?: number; color?: string }> = ({ f, at, y = 214, w = 360, color = O.coral }) => {
  const a = at.filter((t) => f >= t && f < t + 26).pop()
  if (a === undefined) return null
  const p = clamp01((f - a) / 10), o = 1 - clamp01((f - a - 14) / 12), x0 = 960 - w / 2
  return <g opacity={o}><rect x={x0} y={y - 3} width={w * p} height={6} rx={3} fill={color} /><circle cx={x0 + w * p} cy={y} r={8} fill={color} /></g>
}
