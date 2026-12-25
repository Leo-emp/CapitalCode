// ============================================================
// LONG VIDEO — "How to Build a Billion-Dollar Business" (v2, Airbnb story) — drawing kit (ab- prefix)
// Art direction (drawn fresh, r82/r83): OPEN DOORS. Warm story-book city at golden hour and blue dusk:
// a cosy San Francisco apartment (rose walls, wood floor, big window on a hilly skyline with a red bridge),
// a street of painted Victorian houses, a sold-out hotel tower glowing, a New York brownstone street in
// morning light, a brick-walled loft office, and a gold vault for the money chapter.
// Depth: far skyline, mid buildings, near floor; soft shadows, rim light, paper grain + vignette.
// One picture group at a time, no zooms, labels stuck to their part, nothing behind headlines (art below y 250).
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'

export const B = {
  ink: '#2A2230', inkSoft: '#6A5E6E', white: '#FFFFFF',
  dusk: '#2E3A6E', duskL: '#5A6AA8', glow: '#FFB46A', sunset: '#FF8E6E', sunsetL: '#FFC9A0', peach: '#FFE3C8',
  rose: '#F6C9C0', roseD: '#D9968C', wood: '#C98E5E', woodD: '#8E5A34', woodL: '#E2B285', rug: '#3E7C8C',
  coral: '#FF5A5F', coralD: '#C23A40', teal: '#2FA6A0', tealD: '#1D6F6B', mint: '#BFEDE0',
  gold: '#F4C24F', goldD: '#AE7F1C', goldL: '#FFE7A1', brick: '#B45A44', brickD: '#7E3A2A', stone: '#E9DCC8',
  brown: '#8A5A44', brownD: '#5E3A2A', green: '#3E9B5A', red: '#D9413A', blue: '#3D7BD9', sky: '#CFE6FA', skyL: '#F1F8FF',
  night: '#1E2448', lamp: '#FFD98A',
}
export const BIG = (size: number, ls = 1): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const FLOOR = 905
export const cues = <K extends Record<string, string>>(c: (k: string) => number, K: K) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof K]: number }
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
// # true crossfade: a scene stays fully drawn until the next one (drawn on top) has fully faded in
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b + d ? 0 : fadeIn(f, a, d))
// # the old dip (both fade together) — only where the next scene is drawn underneath
export const sceneDip = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
export const win = (f: number, a: number, b: number, d = 8) => clamp01((f - a) / d) * (1 - clamp01((f - (b - d)) / d))
export const pop = (f: number, a: number, d = 12) => { const x = clamp01((f - a) / d); return x <= 0 ? 0 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2) }

export const BDefs: React.FC = () => (
  <>
    <rect width={1920} height={1080} fill={B.peach} />
    <defs>
      <linearGradient id="ab-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#27306A" /><stop offset="0.6" stopColor="#7B5E9A" /><stop offset="1" stopColor="#FF9E7A" /></linearGradient>
      <linearGradient id="ab-gold-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7C6" /><stop offset="1" stopColor="#FFB98E" /></linearGradient>
      <linearGradient id="ab-morning" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DDEFFF" /><stop offset="1" stopColor="#FFF1DE" /></linearGradient>
      <linearGradient id="ab-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F9D9CF" /><stop offset="1" stopColor={B.rose} /></linearGradient>
      <linearGradient id="ab-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={B.woodL} /><stop offset="1" stopColor={B.wood} /></linearGradient>
      <linearGradient id="ab-street" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8D8498" /><stop offset="1" stopColor="#5E566C" /></linearGradient>
      <linearGradient id="ab-walk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6D6C4" /><stop offset="1" stopColor="#C9B49E" /></linearGradient>
      <linearGradient id="ab-bed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FD8FF" /><stop offset="1" stopColor="#4F98D6" /></linearGradient>
      <linearGradient id="ab-vault" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2E48" /><stop offset="1" stopColor="#12142A" /></linearGradient>
      <linearGradient id="ab-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EEF2F7" /></linearGradient>
      <radialGradient id="ab-gold" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFF6CF" /><stop offset="0.4" stopColor={B.goldL} /><stop offset="0.8" stopColor={B.gold} /><stop offset="1" stopColor={B.goldD} /></radialGradient>
      <radialGradient id="ab-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF1C8" stopOpacity="0.95" /><stop offset="1" stopColor="#FFF1C8" stopOpacity="0" /></radialGradient>
      <radialGradient id="ab-lampglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD98A" stopOpacity="0.7" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
      <radialGradient id="ab-vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#2A1420" stopOpacity="0.22" /></radialGradient>
      <pattern id="ab-bricks" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill={B.brick} /><path d="M0 20 H80 M40 0 V20 M0 20 V40 M80 20 V40" stroke={B.brickD} strokeWidth={3} opacity={0.6} /></pattern>
      <pattern id="ab-planks" width="240" height="44" patternUnits="userSpaceOnUse"><path d="M0 44 H240 M120 0 V44" stroke={B.woodD} strokeWidth={2} opacity={0.25} /></pattern>
      <filter id="ab-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="21" /><feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.2  0 0 0 0.06 0" /></filter>
      <filter id="ab-blur"><feGaussianBlur stdDeviation="9" /></filter>
    </defs>
  </>
)
export const BGrain: React.FC = () => <><rect width={1920} height={1080} filter="url(#ab-grain)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#ab-vig)" pointerEvents="none" /></>
export const Shade: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => <ellipse cx={x} cy={y} rx={w / 2} ry={w / 10} fill="#2A1420" opacity={0.18 * o} />

// ------------------------------------------------------------ worlds
// # a hilly city skyline with a red suspension bridge (drawn inside windows and on streets)
export const Skyline: React.FC<{ night?: boolean; f?: number }> = ({ night, f = 0 }) => (
  <g>
    <rect width={1920} height={905} fill={night ? 'url(#ab-dusk)' : 'url(#ab-gold-sky)'} />
    {!night && <circle cx={1500} cy={330} r={90} fill="#FFF0C8" opacity={0.9} />}
    {night && Array.from({ length: 22 }, (_, k) => <circle key={k} cx={(k * 211) % 1920} cy={60 + ((k * 89) % 260)} r={2.4} fill="#FFF3D6" opacity={0.5 + 0.3 * Math.sin(f / 15 + k)} />)}
    <path d="M0 640 Q300 520 620 600 T1240 560 T1920 600 V905 H0 Z" fill={night ? '#3B3A6A' : '#E8A486'} />
    {/* # the bridge: two red towers, the cable swoop and the deck */}
    <g fill="none" stroke={night ? '#E2574C' : '#D24A3C'} strokeWidth={10}>
      <path d="M200 720 V470 M560 720 V470" /><path d="M200 470 Q380 650 560 470 M40 600 Q120 520 200 470 M560 470 Q640 520 760 600" strokeWidth={5} />
    </g>
    <rect x={0} y={700} width={800} height={14} fill={night ? '#B8443A' : '#C24A3C'} />
    {/* # far hill houses with lit windows */}
    {Array.from({ length: 14 }, (_, k) => { const x = 820 + k * 80, y = 610 - Math.sin(k * 0.7) * 30; return <g key={k}><rect x={x} y={y} width={64} height={905 - y} fill={night ? '#2E2E58' : ['#F2B49A', '#E99C86', '#F6C6A6'][k % 3]} /><path d={`M${x - 4} ${y} L${x + 32} ${y - 26} L${x + 68} ${y} Z`} fill={night ? '#26264A' : '#C9786A'} />{[0, 1].map((r) => <rect key={r} x={x + 14} y={y + 20 + r * 50} width={14} height={20} fill={night ? B.lamp : '#FFF4E0'} opacity={night ? 0.9 : 0.7} />)}{[0, 1].map((r) => <rect key={r + 2} x={x + 38} y={y + 20 + r * 50} width={14} height={20} fill={night ? B.lamp : '#FFF4E0'} opacity={(k + r) % 2 ? 0.85 : 0.3} />)}</g> })}
  </g>
)
// # the cosy apartment: rose wall, big window on the skyline (below the headline band), wood floor + rug, lamp
export const Apartment: React.FC<{ f?: number; night?: boolean; rug?: boolean; window?: boolean }> = ({ f = 0, night = true, rug = true, window = true }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#ab-wall)" />
    <rect width={1920} height={FLOOR} fill="#3A1E30" opacity={night ? 0.16 : 0} />
    {/* # the window (or a tall plant and a shelf on a plain wall) */}
    {!window && <g><g transform="translate(1840 905)"><rect x={-60} y={-120} width={120} height={120} rx={14} fill={B.coralD} /><path d="M0 -120 Q-90 -300 -40 -420 M0 -120 Q20 -320 70 -430 M0 -120 Q-10 -260 -120 -330" stroke={B.tealD} strokeWidth={14} fill="none" /><ellipse cx={-40} cy={-420} rx={40} ry={22} fill={B.teal} /><ellipse cx={70} cy={-430} rx={40} ry={22} fill={B.teal} /><ellipse cx={-120} cy={-330} rx={40} ry={22} fill={B.teal} /></g></g>}
    {window && <g><rect x={1080} y={270} width={720} height={470} rx={10} fill="#FFF6EE" />
    <svg x={1100} y={290} width={680} height={430} viewBox="300 380 1300 525" preserveAspectRatio="xMidYMax slice"><Skyline night={night} f={f} /></svg>
    <rect x={1430} y={290} width={20} height={430} fill="#FFF6EE" /><rect x={1100} y={500} width={680} height={14} fill="#FFF6EE" />
    <rect x={1060} y={740} width={760} height={22} rx={6} fill="#F2E2D6" /></g>}
    {/* # a framed picture and a floor lamp on the left wall */}
    <g transform="translate(330 330)"><rect x={-110} y={-80} width={220} height={160} rx={6} fill="#F2E2D6" /><rect x={-96} y={-66} width={192} height={132} fill="#8FC7C2" /><path d="M-96 66 L-30 0 L20 40 L60 10 L96 50 V66 Z" fill={B.tealD} /><circle cx={50} cy={-30} r={16} fill="#FFE9B0" /></g>
    <g transform="translate(140 905)"><circle cx={0} cy={-560} r={170} fill="url(#ab-lampglow)" opacity={night ? 1 : 0.4} /><rect x={-6} y={-540} width={12} height={540} fill="#5A4A5A" /><path d="M-70 -520 L-44 -610 H44 L70 -520 Z" fill="#FFE2B0" /><ellipse cx={0} cy={0} rx={50} ry={10} fill="#5A4A5A" /></g>
    <rect y={FLOOR - 26} width={1920} height={26} fill="#EBC6A8" />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#ab-floor)" /><rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#ab-planks)" />
    {rug && <ellipse cx={760} cy={990} rx={560} ry={70} fill={B.rug} opacity={0.85} />}
  </g>
)
// # a street of painted Victorian houses at dusk, with a tall hotel tower whose every window is lit
export const PaintedStreet: React.FC<{ f?: number; night?: boolean; hotel?: boolean; lit?: number }> = ({ f = 0, night = true, hotel = true, lit = 1 }) => (
  <g>
    <Skyline night={night} f={f} />
    {hotel && <Hotel x={1500} y={FLOOR} night={night} />}
    {[[120, '#7FC8C0'], [380, '#F6A5A0'], [640, '#FFD37A'], [900, '#A9B8F0']].map(([x, c], k) => <Victorian key={k} x={Number(x)} y={FLOOR} color={String(c)} lit={night ? lit : 0} />)}
    <rect y={FLOOR} width={1920} height={60} fill="url(#ab-walk)" /><rect y={FLOOR + 60} width={1920} height={115} fill="url(#ab-street)" />
    {[300, 1180].map((x) => <g key={x} transform={`translate(${x} ${FLOOR + 20})`}><rect x={-5} y={-300} width={10} height={300} fill="#3A3448" /><circle cy={-310} r={22} fill={B.lamp} /><circle cy={-310} r={90} fill="url(#ab-lampglow)" opacity={night ? 1 : 0} /></g>)}
  </g>
)
export const Victorian: React.FC<{ x: number; y: number; color: string; lit?: number; s?: number }> = ({ x, y, color, lit = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={-380} width={240} height={380} fill={color} />
    <path d="M-12 -380 L120 -470 L252 -380 Z" fill="#5A4A5E" />
    <rect x={0} y={-380} width={240} height={14} fill="#FFFFFF" opacity={0.7} />
    {[[30, -330], [140, -330], [30, -210], [140, -210]].map(([wx, wy], k) => <g key={k}><rect x={wx} y={wy} width={70} height={86} rx={4} fill="#FFFFFF" /><rect x={wx + 6} y={wy + 6} width={58} height={74} fill={lit > 0 ? B.lamp : '#BFD6EA'} opacity={lit > 0 ? 0.4 + 0.6 * lit : 1} /></g>)}
    <rect x={92} y={-110} width={56} height={110} rx={4} fill="#5A3A44" /><circle cx={136} cy={-55} r={4} fill={B.gold} />
  </g>
)
// # the sold-out hotel: a tall tower, every window lit, a red glow over its door
export const Hotel: React.FC<{ x: number; y: number; night?: boolean; s?: number; full?: number }> = ({ x, y, night = true, s = 1, full = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-600} width={340} height={600} fill={night ? '#4A4670' : '#D9C2B4'} />
    <rect x={-170} y={-600} width={60} height={600} fill="#FFFFFF" opacity={0.08} />
    {Array.from({ length: 10 }, (_, r) => Array.from({ length: 4 }, (_, c) => <rect key={`${r}${c}`} x={-140 + c * 74} y={-570 + r * 50} width={46} height={30} rx={3} fill={B.lamp} opacity={0.35 + 0.65 * full} />))}
    <rect x={-60} y={-80} width={120} height={80} fill="#2A2440" /><rect x={-90} y={-96} width={180} height={18} rx={6} fill={B.red} /><circle cy={-110} r={90} fill={B.red} opacity={0.18 * full} />
  </g>
)
// # a New York brownstone street in morning light: stoops, railings, a corner tree
export const Brownstones: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#ab-morning)" />
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={60 + k * 460} y={260} width={430} height={FLOOR - 260} fill={k % 2 ? B.brown : '#9A664E'} /><rect x={60 + k * 460} y={260} width={430} height={22} fill={B.brownD} />
      {[0, 1].map((r) => [0, 1, 2].map((c) => <g key={`${r}${c}`}><rect x={100 + k * 460 + c * 130} y={320 + r * 170} width={90} height={120} rx={4} fill="#F4E8DA" /><rect x={106 + k * 460 + c * 130} y={326 + r * 170} width={78} height={108} fill="#BFD6EA" /></g>))}
      <rect x={210 + k * 460} y={700} width={130} height={205} fill={B.brownD} /><rect x={224 + k * 460} y={716} width={102} height={150} rx={4} fill="#3A2A2A" />
      {[0, 1, 2, 3].map((st) => <rect key={st} x={190 + k * 460 - st * 12} y={866 + st * 10} width={170 + st * 24} height={10} fill="#C9B49E" />)}
    </g>)}
    <g transform={`translate(1820 ${FLOOR})`}><rect x={-10} y={-300} width={20} height={300} fill={B.woodD} /><circle cx={Math.sin(f / 40) * 3} cy={-360} r={110} fill={B.green} /><circle cx={-40} cy={-390} r={40} fill="#FFFFFF" opacity={0.12} /></g>
    <rect y={FLOOR} width={1920} height={60} fill="url(#ab-walk)" /><rect y={FLOOR + 60} width={1920} height={115} fill="url(#ab-street)" />
  </g>
)
// # a brick-walled loft office with tall factory windows and desks
export const Loft: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#ab-bricks)" />
    <rect width={1920} height={FLOOR} fill="#2A1420" opacity={0.12} />
    {[300, 960, 1620].map((x) => <g key={x}><rect x={x - 180} y={280} width={360} height={430} fill="#F6EEE4" /><rect x={x - 166} y={294} width={332} height={402} fill="url(#ab-gold-sky)" /><path d={`M${x} 294 V696 M${x - 166} 495 H${x + 166}`} stroke="#F6EEE4" strokeWidth={12} /></g>)}
    {[300, 960, 1620].map((x) => <ellipse key={x} cx={x} cy={FLOOR + 40} rx={260} ry={22} fill="#FFE7C6" opacity={0.18 + 0.04 * Math.sin(f / 30)} />)}
    <rect y={FLOOR - 20} width={1920} height={20} fill="#5A3A30" />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="#7E5A48" /><rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#ab-planks)" />
  </g>
)
// # the vault for the money chapter: deep navy room, a round vault door glowing gold at the back
export const Vault: React.FC<{ f?: number; open?: number }> = ({ f = 0, open = 1 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#ab-vault)" />
    <circle cx={960} cy={540} r={520} fill="url(#ab-glow)" opacity={0.18 + 0.04 * Math.sin(f / 25)} />
    {[260, 1660].map((x) => <g key={x}><rect x={x - 40} y={260} width={80} height={645} fill="#2E3354" /><rect x={x - 40} y={260} width={14} height={645} fill="#FFFFFF" opacity={0.06} /></g>)}
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="#1C1E36" /><rect y={FLOOR} width={1920} height={6} fill={B.gold} opacity={0.3} />
    <g transform={`translate(1660 600) scale(${0.6})`} opacity={0.9}><circle r={170} fill="#5A5E80" /><circle r={140} fill="#40445E" /><g transform={`rotate(${open * 90})`}>{[0, 60, 120].map((a) => <rect key={a} x={-120} y={-8} width={240} height={16} rx={8} fill="#8A8EAE" transform={`rotate(${a})`} />)}</g><circle r={30} fill={B.gold} /></g>
  </g>
)

// ------------------------------------------------------------ objects
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; color?: string; ink?: string; size?: number; dx?: number; dy?: number }> = ({ x, y, text, o = 1, color = B.white, ink = B.ink, size = 40, dx = 0, dy = -70 }) => {
  if (o <= 0.01) return null
  const w = text.length * size * 0.5 + 44
  return (
    <g opacity={o}>
      {(dx !== 0 || dy !== 0) && <><path d={`M${x} ${y} L${x + dx} ${y + dy + size * 0.7}`} stroke={B.inkSoft} strokeWidth={3} /><circle cx={x} cy={y} r={6} fill={B.inkSoft} /></>}
      <g transform={`translate(${x + dx} ${y + dy})`}><rect x={-w / 2 + 3} y={-size * 0.65 + 5} width={w} height={size * 1.35} rx={size * 0.3} fill="#000" opacity={0.14} /><rect x={-w / 2} y={-size * 0.65} width={w} height={size * 1.35} rx={size * 0.3} fill={color} /><text y={size * 0.33} textAnchor="middle" fill={ink} style={BIG(size, 1.5)}>{text}</text></g>
    </g>
  )
}
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 50, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${easeOut(p)})`}><circle r={r} fill={B.green} /><path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} stroke="#fff" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
)
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 60, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><path d={`M${-r} ${-r} L${r} ${r}`} stroke={B.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2))} /><path d={`M${r} ${-r} L${-r} ${r}`} stroke={B.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2 - 1))} /></g>
)
// # an inflatable air bed; k = how inflated (0 flat on the floor → 1 full), colour stripe
export const Airbed: React.FC<{ x: number; y: number; k: number; s?: number; hue?: string; o?: number }> = ({ x, y, k, s = 1, hue = 'url(#ab-bed)', o = 1 }) => {
  if (o <= 0.01) return null
  const h = lerp(8, 96, easeOut(k))
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Shade x={0} y={0} w={420} />
      <rect x={-200} y={-h} width={400} height={h} rx={Math.min(30, h / 2)} fill={hue} />
      {k > 0.3 && [-120, -40, 40, 120].map((cx) => <rect key={cx} x={cx - 3} y={-h + 8} width={6} height={h - 16} rx={3} fill="#FFFFFF" opacity={0.25} />)}
      {k > 0.5 && <rect x={-180} y={-h - 26 * k} width={110} height={30 * k} rx={14} fill="#FFFFFF" />}
      <rect x={-200} y={-h} width={400} height={Math.min(12, h / 3)} rx={6} fill="#FFFFFF" opacity={0.35} />
    </g>
  )
}
export const Suitcase: React.FC<{ x: number; y: number; s?: number; hue?: string; o?: number }> = ({ x, y, s = 1, hue = B.teal, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={130} /><path d="M-22 -128 V-150 H22 V-128" fill="none" stroke={B.ink} strokeWidth={8} />
    <rect x={-55} y={-130} width={110} height={126} rx={14} fill={hue} /><rect x={-55} y={-130} width={22} height={126} rx={10} fill="#FFFFFF" opacity={0.18} />
    {[-25, 25].map((sx) => <rect key={sx} x={sx - 4} y={-130} width={8} height={126} fill="#000" opacity={0.15} />)}
    {[-38, 38].map((wx) => <circle key={wx} cx={wx} cy={-2} r={7} fill={B.ink} />)}
  </g>
)
// # a rent letter: an envelope with a red overdue stamp ($ mark, no words)
export const RentLetter: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; stamp?: number }> = ({ x, y, s = 1, r = 0, o = 1, stamp = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#FFFBF2" /><path d="M-120 -80 L0 10 L120 -80" fill="none" stroke="#D9C8B4" strokeWidth={6} />
    {stamp > 0 && <g transform={`rotate(-14) scale(${lerp(1.6, 1, easeOut(stamp))})`} opacity={clamp01(stamp * 2)}><circle cx={40} cy={30} r={48} fill="none" stroke={B.red} strokeWidth={8} /><text x={40} y={50} textAnchor="middle" fill={B.red} style={BIG(64)}>$</text></g>}
  </g>
)
// # a laptop on a desk; its screen shows a simple web page with a photo of an air bed (no words)
export const Laptop: React.FC<{ x: number; y: number; s?: number; o?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, glow = 0, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle cy={-140} r={260} fill="url(#ab-glow)" opacity={glow} />}
    <rect x={-200} y={-270} width={400} height={260} rx={16} fill="#3A3848" /><rect x={-186} y={-256} width={372} height={232} rx={8} fill="url(#ab-screen)" />
    <svg x={-186} y={-256} width={372} height={232} viewBox="-186 -116 372 232">{children}</svg>
    <path d="M-240 0 L-200 -14 H200 L240 0 Z" fill="#5A5868" /><rect x={-240} y={0} width={480} height={10} rx={5} fill="#3A3848" />
  </g>
)
// # a booking card (used on screens): a small house picture + 3 grey lines + coral button
export const ListingCard: React.FC<{ x: number; y: number; s?: number; sharp?: number; hue?: string }> = ({ x, y, s = 1, sharp = 1, hue = '#F6A5A0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-100} width={300} height={200} rx={16} fill="#FFFFFF" />
    <g filter={sharp < 0.5 ? 'url(#ab-blur)' : undefined} opacity={lerp(0.55, 1, sharp)}><rect x={-134} y={-86} width={268} height={110} rx={10} fill={sharp < 0.5 ? '#8A8090' : '#FFE3C8'} /><Victorian x={-50} y={24} color={hue} s={0.24} lit={0} /></g>
    {[40, 62].map((ly, k) => <rect key={ly} x={-130} y={ly} width={k ? 120 : 200} height={10} rx={5} fill="#D8D2DC" />)}
    <rect x={60} y={50} width={74} height={36} rx={18} fill={B.coral} />
  </g>
)
export const Camera: React.FC<{ x: number; y: number; s?: number; r?: number; flash?: number }> = ({ x, y, s = 1, r = 0, flash = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {flash > 0 && <circle cx={40} cy={-40} r={120} fill="#FFF8E0" opacity={flash * 0.6} />}
    <rect x={-80} y={-50} width={160} height={100} rx={14} fill="#2E2C38" /><rect x={-40} y={-70} width={60} height={24} rx={6} fill="#2E2C38" />
    <circle r={36} fill="#55536A" /><circle r={24} fill="#1A2030" /><circle cx={-8} cy={-8} r={7} fill="#FFFFFF" opacity={0.5} />
    <rect x={44} y={-40} width={24} height={14} rx={3} fill="#E9EEF2" />
  </g>
)
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; label?: string }> = ({ x, y, r = 30, o = 1, label = '$' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <ellipse cy={r * 0.16} rx={r} ry={r} fill={B.goldD} /><circle r={r} fill="url(#ab-gold)" /><circle r={r * 0.74} fill="none" stroke={B.goldD} strokeWidth={r * 0.1} opacity={0.6} />
    <text y={r * 0.36} textAnchor="middle" fill={B.goldD} style={BIG(r * (label.length > 2 ? 0.6 : 1.05))}>{label}</text>
  </g>
)
// # a coin flying from a to b along a little arc; t = 0..1
export const FlyCoin: React.FC<{ a: [number, number]; b: [number, number]; t: number; r?: number; lift?: number; label?: string }> = ({ a, b, t, r = 26, lift = 120, label }) => {
  if (t <= 0 || t >= 1) return null
  const e = easeOut(t)
  return <Coin x={lerp(a[0], b[0], e)} y={lerp(a[1], b[1], e) - Math.sin(Math.PI * e) * lift} r={r} label={label} o={t < 0.9 ? 1 : (1 - t) * 10} />
}
// # a glass jar that fills with gold; k = fill 0..1
export const Jar: React.FC<{ x: number; y: number; k: number; s?: number; o?: number }> = ({ x, y, k, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={200} />
    <path d="M-80 -10 Q-80 0 -70 0 H70 Q80 0 80 -10 V-190 Q80 -210 60 -214 H-60 Q-80 -210 -80 -190 Z" fill="#EAF4FF" opacity={0.55} />
    <rect x={-74} y={-6 - 200 * clamp01(k)} width={148} height={200 * clamp01(k)} rx={8} fill="url(#ab-gold)" />
    {k > 0.05 && Array.from({ length: Math.floor(k * 8) }, (_, j) => <ellipse key={j} cx={((j * 37) % 100) - 50} cy={-14 - j * 24} rx={22} ry={7} fill={B.goldD} opacity={0.35} />)}
    <path d="M-80 -10 Q-80 0 -70 0 H70 Q80 0 80 -10 V-190 Q80 -210 60 -214 H-60 Q-80 -210 -80 -190 Z" fill="none" stroke="#B9CFE6" strokeWidth={5} />
    <rect x={-66} y={-232} width={132} height={22} rx={8} fill={B.woodD} />
    <rect x={-60} y={-190} width={16} height={150} rx={8} fill="#FFFFFF" opacity={0.4} />
  </g>
)
// # a gold bar; a stack of bars; w = bar width
export const GoldBar: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 160, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d={`M${-w / 2} 0 L${-w * 0.38} ${-w * 0.32} H${w * 0.38} L${w / 2} 0 Z`} fill={B.goldD} />
    <path d={`M${-w * 0.38} ${-w * 0.32} H${w * 0.38} L${w * 0.32} ${-w * 0.4} H${-w * 0.32} Z`} fill={B.goldL} />
    <path d={`M${-w / 2 + 6} -4 L${-w * 0.38 + 4} ${-w * 0.3} H${w * 0.38 - 4} L${w / 2 - 6} -4 Z`} fill="url(#ab-gold)" />
  </g>
)
// # a big friendly phone (no brand) for booking screens; children draw at screen centre (260×520 screen)
export const PhoneB: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, o = 1, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-290} width={300} height={580} rx={50} fill="#2E2C38" />
    <svg x={-130} y={-260} width={260} height={520} viewBox="-130 -260 260 520"><rect x={-130} y={-260} width={260} height={520} rx={34} fill="url(#ab-screen)" />{children}</svg>
    <rect x={-40} y={-262} width={80} height={20} rx={10} fill="#1A1820" />
  </g>
)
// # a speech bubble holding a small picture (never words)
export const Bubble: React.FC<{ x: number; y: number; s?: number; o?: number; tail?: 'l' | 'r'; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, tail = 'l', children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * lerp(0.7, 1, easeOut(o))})`} opacity={o}>
    <rect x={-110} y={-80} width={220} height={150} rx={40} fill="#FFFFFF" />
    <path d={tail === 'l' ? 'M-60 66 L-90 112 L-20 66 Z' : 'M60 66 L90 112 L20 66 Z'} fill="#FFFFFF" />
    {children}
  </g>
)
// # a tiny house icon (for bubbles and maps)
export const HouseIcon: React.FC<{ x?: number; y?: number; s?: number; hue?: string }> = ({ x = 0, y = 0, s = 1, hue = B.coral }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-40 0 V-40 L0 -72 L40 -40 V0 Z" fill={hue} /><rect x={-12} y={-30} width={24} height={30} fill="#FFFFFF" /></g>
)
export const Bulb: React.FC<{ x: number; y: number; s?: number; lit?: number; o?: number }> = ({ x, y, s = 1, lit = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {lit > 0 && <circle r={150} fill="url(#ab-glow)" opacity={lit} />}
    <circle r={60} fill={lit > 0.5 ? '#FFE48A' : '#F2EEE6'} /><rect x={-30} y={50} width={60} height={40} rx={8} fill="#8A8EAE" />
    <path d="M-18 10 L0 -14 L18 10" fill="none" stroke={B.goldD} strokeWidth={6} />
    {lit > 0.5 && [0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x={-4} y={-110} width={8} height={26} rx={4} fill="#FFD36B" transform={`rotate(${a})`} />)}
  </g>
)
// # a megaphone (ads)
export const Megaphone: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; blast?: number }> = ({ x, y, s = 1, r = 0, o = 1, blast = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-60 -24 L60 -80 V80 L-60 24 Z" fill={B.coral} /><rect x={-90} y={-26} width={34} height={52} rx={8} fill={B.coralD} /><ellipse cx={60} rx={16} ry={80} fill="#FFB0B0" />
    {blast > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${100 + k * 40} -50 Q${130 + k * 40} 0 ${100 + k * 40} 50`} fill="none" stroke={B.coral} strokeWidth={8} opacity={blast * (1 - k * 0.25)} strokeLinecap="round" />)}
  </g>
)
// # one month on a wall calendar: a page with a coral top bar and a number of the month as dots (no words)
export const MonthPage: React.FC<{ x: number; y: number; s?: number; n: number; o?: number; lit?: number }> = ({ x, y, s = 1, n, o = 1, lit = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {lit > 0 && <circle r={110} fill="url(#ab-glow)" opacity={lit * 0.8} />}
    <rect x={-70} y={-80} width={140} height={160} rx={12} fill="#FFFFFF" /><rect x={-70} y={-80} width={140} height={40} rx={12} fill={B.coral} /><rect x={-70} y={-52} width={140} height={12} fill={B.coral} />
    <text y={52} textAnchor="middle" fill={B.ink} style={BIG(76)}>{n}</text>
  </g>
)
// # a rising stack of gold bars as a tower; n bars, bar width w
export const BarTower: React.FC<{ x: number; y: number; n: number; w?: number; o?: number; grow?: number }> = ({ x, y, n, w = 150, o = 1, grow = 1 }) => o <= 0.01 ? null : (
  <g opacity={o}><Shade x={x} y={y} w={w * 1.6} />{Array.from({ length: Math.ceil(n * grow) }, (_, j) => <GoldBar key={j} x={x} y={y - j * w * 0.33} w={w} />)}</g>
)
export { clamp01, easeOut, lerp, span }
