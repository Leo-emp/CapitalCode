// ============================================================
// LONG VIDEO — "How Bubbles Actually Work: The Dot-Com Crash and the AI Test" — drawing kit (dc- prefix)
// Art direction: "THE 1999 DESKTOP". A warm cream street with a little corner bakery (the running example),
// late-90s beige computers with fat CRT screens on teal desktops, orange LED price scoreboards, paper
// newspapers, and one recurring hero object: an iridescent soap bubble that inflates around a price tag
// and pops. Palette: cream (main world, r57), desktop teal, beige plastic, bakery pink + butter, bubble
// lilac/cyan sheen, LED orange; navy only for the crash and the warnings. Depth: soft floor shadows,
// two-tone faces, glass highlights, a faint dotted print texture + vignette. One picture group at a time
// (scenes dip), no zooms (r56), labels stuck to their part. Drawn fresh (r82/r83); only engine helpers shared.
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'

export const D = {
  ink: '#2A2438', inkSoft: '#6A6178', inkL: '#A79FB4',
  cream: '#FBF3E4', creamD: '#EFE2C9', creamDD: '#DCCAA8', paper: '#FFFCF5',
  teal: '#2F8F8C', tealD: '#1F6563', tealL: '#A9DCD8', tealLL: '#DDF1EF',
  beige: '#E6DCC4', beigeD: '#C4B694', beigeDD: '#9C8E6C',
  pink: '#EE8FA6', pinkD: '#C2607A', pinkL: '#F8C9D5', butter: '#F6D77A', butterD: '#D3A93E',
  lilac: '#B9A6E8', cyan: '#8FD9F0', led: '#FF8A2B', ledD: '#7A3510',
  green: '#3E9B5A', greenL: '#BFE3C8', red: '#D9443A', redD: '#9C2A22', gold: '#E5B23C', goldD: '#AD7F1C', goldL: '#F8DE8A',
  navy: '#1C2140', navyL: '#30375F', sky: '#CFE8F3', white: '#FFFFFF', wood: '#B9875C', woodD: '#7E5636',
}
export const FONT = { big: '"Bebas Neue"', body: 'Inter', mono: '"JetBrains Mono"' }
export const FLOOR = 900

export const cues = <K extends Record<string, string>>(c: (k: string) => number, K: K) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof K]: number }
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
export const draw = (p: number, len = 2000) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - clamp01(p)) })

export const DDefs: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <>
    <rect width={1920} height={1080} fill={dark ? D.navy : D.cream} />
    <defs>
      <radialGradient id="dc-bubble" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" /><stop offset="0.25" stopColor="#E9F7FF" stopOpacity="0.25" /><stop offset="0.7" stopColor={D.lilac} stopOpacity="0.18" /><stop offset="0.92" stopColor={D.cyan} stopOpacity="0.5" /><stop offset="1" stopColor={D.lilac} stopOpacity="0.85" /></radialGradient>
      <linearGradient id="dc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE1F0" /><stop offset="1" stopColor="#FBF3E4" /></linearGradient>
      <linearGradient id="dc-street" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9CFBD" /><stop offset="1" stopColor="#BFB29A" /></linearGradient>
      <linearGradient id="dc-desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C99B6E" /><stop offset="1" stopColor="#8E643F" /></linearGradient>
      <linearGradient id="dc-beige" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F1E9D4" /><stop offset="1" stopColor={D.beigeD} /></linearGradient>
      <linearGradient id="dc-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3FA7A3" /><stop offset="1" stopColor={D.tealD} /></linearGradient>
      <linearGradient id="dc-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={D.goldL} /><stop offset="1" stopColor={D.goldD} /></linearGradient>
      <linearGradient id="dc-navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#151A34" /><stop offset="1" stopColor={D.navyL} /></linearGradient>
      <linearGradient id="dc-pink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={D.pinkL} /><stop offset="1" stopColor={D.pink} /></linearGradient>
      <radialGradient id="dc-vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#2A1A2E" stopOpacity="0.2" /></radialGradient>
      <pattern id="dc-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.6" fill="#000" opacity="0.05" /></pattern>
    </defs>
  </>
)
export const DGrain: React.FC = () => <><rect width={1920} height={1080} fill="url(#dc-dots)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#dc-vig)" pointerEvents="none" /></>

// ------------------------------------------------------------ backdrops
// # a cream street: sky, far rooftops, a pavement line and kerb
export const Street: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#dc-sky)" />
    {[[300, 160], [1100, 120], [1650, 190]].map(([x, y], k) => <g key={k} transform={`translate(${x + Math.sin(f / 80 + k) * 10} ${y})`} fill="#FFFFFF" opacity={0.85}><ellipse rx={100} ry={30} /><ellipse cx={-40} cy={-20} rx={56} ry={34} /><ellipse cx={34} cy={-26} rx={62} ry={40} /></g>)}
    <path d={`M0 ${FLOOR - 260} h180 v-90 h140 v60 h120 v-130 h160 v100 h200 v-60 h180 v140 h160 v-110 h200 v80 h180 v-60 h220 V${FLOOR} H0 Z`} fill="#E8DCC6" />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#dc-street)" />
    <rect y={FLOOR} width={1920} height={12} fill="#F3EADA" />
  </g>
)
// # a 1999 desk: teal wall with a dotted print, a wooden desk top
export const Desk: React.FC = () => (
  <g>
    <rect width={1920} height={FLOOR} fill={D.tealLL} />
    <rect width={1920} height={FLOOR} fill="url(#dc-dots)" />
    <rect y={FLOOR - 240} width={1920} height={10} fill={D.tealL} />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#dc-desk)" />
    <rect y={FLOOR} width={1920} height={10} fill="#D9AD7F" />
  </g>
)
// # a dark trading room: navy wall, a strip of tiny ticker lights along the top
export const Night: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#dc-navy)" />
    <rect y={0} width={1920} height={70} fill="#11152B" />
    {Array.from({ length: 40 }, (_, k) => <rect key={k} x={((k * 52 - f * 3) % 2080 + 2080) % 2080 - 80} y={28} width={30} height={14} rx={3} fill={k % 3 ? D.led : D.red} opacity={0.75} />)}
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="#2B2440" />
    <rect y={FLOOR} width={1920} height={10} fill="#3D3558" />
  </g>
)

// ------------------------------------------------------------ small parts
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; size?: number; bg?: string; ink?: string }> = ({ x, y, text, o = 1, size = 44, bg = D.ink, ink = '#fff' }) => {
  if (o <= 0.01) return null
  const w = text.length * size * 0.5 + size * 1.1
  return <g opacity={o}><rect x={x - w / 2 + 4} y={y - size * 0.82 + 6} width={w} height={size * 1.28} rx={size * 0.3} fill="#000" opacity={0.12} /><rect x={x - w / 2} y={y - size * 0.82} width={w} height={size * 1.28} rx={size * 0.3} fill={bg} /><text x={x} y={y + size * 0.22} textAnchor="middle" fill={ink} style={{ font: `400 ${size}px ${FONT.big}`, letterSpacing: 2 }}>{text}</text></g>
}
export const Big: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; o?: number }> = ({ x, y, text, size = 90, color = D.ink, o = 1 }) => o <= 0.01 ? null : (
  <text x={x} y={y} textAnchor="middle" fill={color} opacity={o} style={{ font: `400 ${size}px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>
)
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 100, p }) => {
  if (p <= 0.01) return null
  const a = clamp01(p * 2), b = clamp01(p * 2 - 1)
  return <g strokeLinecap="round" stroke={D.red} strokeWidth={r * 0.2}><line x1={x - r} y1={y - r} x2={lerp(x - r, x + r, a)} y2={lerp(y - r, y + r, a)} />{b > 0 && <line x1={x + r} y1={y - r} x2={lerp(x + r, x - r, b)} y2={lerp(y - r, y + r, b)} />}</g>
}
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 50, p }) => p <= 0.01 ? null : (
  <g opacity={clamp01(p * 2)}><circle cx={x} cy={y} r={r} fill={D.green} /><path d={`M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.35} L${x + r * 0.5} ${y - r * 0.35}`} stroke="#fff" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - clamp01(p))} /></g>
)
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number }> = ({ x1, y1, x2, y2, p = 1, color = D.ink, w = 12 }) => {
  if (p <= 0.01) return null
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.4
  return <g><line x1={x1} y1={y1} x2={x - Math.cos(a) * h * 0.6} y2={y - Math.sin(a) * h * 0.6} stroke={color} strokeWidth={w} strokeLinecap="round" />
    <path d={`M${x} ${y} L${x - Math.cos(a - 0.5) * h} ${y - Math.sin(a - 0.5) * h} L${x - Math.cos(a + 0.5) * h} ${y - Math.sin(a + 0.5) * h} Z`} fill={color} /></g>
}
export const Shadow: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.16 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.12} fill="#000" opacity={o} />
export const Mark: React.FC<{ f: number; at: number[]; y?: number; w?: number }> = ({ f, at, y = 214, w = 420 }) => {
  const a = at.filter((t) => f >= t && f < t + 26).pop()
  if (a === undefined) return null
  const p = clamp01((f - a) / 10), o = 1 - clamp01((f - a - 14) / 12), x0 = 960 - w / 2
  return <g opacity={o}><path d={`M${x0} ${y} q${w * 0.25} -8 ${w * 0.5} 0 t${w * 0.5} 0`} stroke={D.pink} strokeWidth={8} fill="none" strokeLinecap="round" style={draw(p, w * 1.1)} /></g>
}

// ------------------------------------------------------------ the soap bubble (the video's hero object)
// # an iridescent bubble of radius r; `pop` 0..1 bursts it into droplets and a ring
export const SoapBubble: React.FC<{ x: number; y: number; r: number; o?: number; pop?: number; f?: number; children?: React.ReactNode }> = ({ x, y, r, o = 1, pop = 0, f = 0, children }) => {
  if (o <= 0.01) return null
  const wob = 1 + Math.sin(f / 9) * 0.015
  if (pop > 0.02) return <g opacity={o * (1 - pop)}>{children}{Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2, d = r * (0.9 + pop * 0.9); return <circle key={k} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={6 + (k % 3) * 3} fill={k % 2 ? D.cyan : D.lilac} /> })}<circle cx={x} cy={y} r={r * (1 + pop * 0.4)} fill="none" stroke="#FFFFFF" strokeWidth={6 * (1 - pop)} /></g>
  return <g opacity={o}>
    {children}
    <ellipse cx={x} cy={y} rx={r * wob} ry={r / wob} fill="url(#dc-bubble)" />
    <ellipse cx={x} cy={y} rx={r * wob} ry={r / wob} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />
    <ellipse cx={x - r * 0.38} cy={y - r * 0.42} rx={r * 0.2} ry={r * 0.1} fill="#FFFFFF" opacity={0.8} transform={`rotate(-35 ${x - r * 0.38} ${y - r * 0.42})`} />
    <circle cx={x + r * 0.45} cy={y + r * 0.45} r={r * 0.05} fill="#FFFFFF" opacity={0.6} />
  </g>
}

// ------------------------------------------------------------ the bakery (the worked example)
export const Bakery: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string; f?: number; busy?: number }> = ({ x, y, s = 1, o = 1, sign = 'BAKERY', f = 0, busy = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} rx={330} />
    <rect x={-300} y={-460} width={600} height={460} fill={D.pinkL} />
    <rect x={-300} y={-460} width={600} height={40} fill={D.pinkD} />
    {/* # striped awning */}
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-320 + k * 80} -350 h80 v60 q-40 26 -80 0 Z`} fill={k % 2 ? '#FFFFFF' : D.pink} />)}
    <rect x={-320} y={-360} width={640} height={14} fill={D.pinkD} />
    <rect x={-210} y={-440} width={420} height={70} rx={12} fill={D.butter} stroke={D.butterD} strokeWidth={4} />
    <text x={0} y={-391} textAnchor="middle" fill={D.ink} style={{ font: `400 54px ${FONT.big}`, letterSpacing: 5 }}>{sign}</text>
    {/* # window with loaves + door */}
    <rect x={-260} y={-270} width={300} height={190} rx={8} fill="#FFF6E5" stroke={D.woodD} strokeWidth={8} />
    {[[-200, -110], [-130, -110], [-60, -110], [-170, -170], [-95, -170]].map(([lx, ly], k) => <g key={k}><ellipse cx={lx} cy={ly} rx={34} ry={20} fill="#D99A55" /><path d={`M${lx - 18} ${ly - 8} l8 14 M${lx - 2} ${ly - 12} l8 14 M${lx + 14} ${ly - 8} l8 14`} stroke="#B8763A" strokeWidth={4} /></g>)}
    <rect x={90} y={-280} width={160} height={280} rx={10} fill={D.teal} stroke={D.tealD} strokeWidth={6} /><circle cx={220} cy={-140} r={9} fill={D.gold} />
    {busy > 0 && <path d={`M-120 -300 q20 -${30 + Math.sin(f / 6) * 10} 0 -60 q-20 -30 0 -60`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.6 * busy} strokeLinecap="round" />}
  </g>
)
// # a price tag on a string (big readable number)
export const PriceTag: React.FC<{ x: number; y: number; text: string; o?: number; s?: number; r?: number; color?: string; ink?: string }> = ({ x, y, text, o = 1, s = 1, r = 0, color = D.butter, ink = D.ink }) => {
  if (o <= 0.01) return null
  const w = Math.max(220, text.length * 46 + 90)
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M${-w / 2} -60 H${w / 2 - 40} L${w / 2} 0 L${w / 2 - 40} 60 H${-w / 2} Z`} fill="#000" opacity={0.12} transform="translate(6 8)" />
    <path d={`M${-w / 2} -60 H${w / 2 - 40} L${w / 2} 0 L${w / 2 - 40} 60 H${-w / 2} Z`} fill={color} stroke={D.butterD} strokeWidth={4} />
    <circle cx={w / 2 - 44} cy={0} r={10} fill={D.cream} stroke={D.butterD} strokeWidth={3} />
    <text x={-20} y={28} textAnchor="middle" fill={ink} style={{ font: `400 84px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>
  </g>
}
// # a stack of gold coins; `n` coins, bottom at y
export const Coins: React.FC<{ x: number; y: number; n: number; rx?: number; o?: number }> = ({ x, y, n, rx = 70, o = 1 }) => o <= 0.01 || n <= 0 ? null : (
  <g opacity={o}><ellipse cx={x} cy={y + 8} rx={rx * 1.1} ry={rx * 0.22} fill="#000" opacity={0.15} />
    {Array.from({ length: Math.round(n) }, (_, k) => <g key={k}><rect x={x - rx} y={y - k * 22 - 18} width={rx * 2} height={18} fill={D.goldD} /><ellipse cx={x} cy={y - k * 22} rx={rx} ry={rx * 0.24} fill={D.goldD} /><ellipse cx={x} cy={y - k * 22 - 18} rx={rx} ry={rx * 0.24} fill={k % 2 ? D.gold : '#F0C455'} /></g>)}
  </g>
)
// # an orange LED scoreboard with a number
export const Board: React.FC<{ x: number; y: number; w?: number; text: string; label?: string; o?: number; color?: string; labelColor?: string }> = ({ x, y, w = 720, text, label, o = 1, color = D.led, labelColor = D.ink }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <rect x={x - w / 2 - 14} y={y - 100} width={w + 28} height={200} rx={20} fill="#3A3346" />
    <rect x={x - w / 2} y={y - 86} width={w} height={172} rx={12} fill="#120F1A" />
    <text x={x} y={y + 40} textAnchor="middle" fill={color} style={{ font: `700 112px ${FONT.mono}` }}>{text}</text>
    {label && <text x={x} y={y + 150} textAnchor="middle" fill={labelColor} style={{ font: `400 40px ${FONT.big}`, letterSpacing: 3 }}>{label}</text>}
  </g>
)
// # a beige 1999 computer: CRT monitor (children drawn in screen space 0..440 x 0..320) on a desk
export const CRT: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={8} rx={300} />
    <rect x={-180} y={-60} width={360} height={60} rx={10} fill="url(#dc-beige)" stroke={D.beigeDD} strokeWidth={3} />
    <rect x={-60} y={-110} width={120} height={60} fill={D.beigeD} />
    <rect x={-290} y={-520} width={580} height={420} rx={40} fill="url(#dc-beige)" stroke={D.beigeDD} strokeWidth={4} />
    <rect x={-240} y={-480} width={480} height={340} rx={24} fill="#1A2B2B" />
    <g transform="translate(-220 -470)"><rect width={440} height={320} rx={14} fill="url(#dc-screen)" />{children}</g>
    <rect x={150} y={-130} width={60} height={12} rx={6} fill={D.beigeDD} /><circle cx={240} cy={-124} r={8} fill={D.green} />
  </g>
)
// # Cisco's kind of product: a network box (router) with ports and blinking lights
export const Router: React.FC<{ x: number; y: number; s?: number; o?: number; f?: number }> = ({ x, y, s = 1, o = 1, f = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={260} />
    <path d="M-240 -150 L-200 -190 H260 L240 -150 Z" fill="#7F8BA0" />
    <rect x={-240} y={-150} width={480} height={150} rx={10} fill="#5A6680" />
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-210 + k * 52} y={-100} width={38} height={30} rx={4} fill="#20263A" /><circle cx={-191 + k * 52} cy={-40} r={7} fill={Math.sin(f / 4 + k * 1.3) > 0 ? '#6BF0A6' : '#2E6E58'} /></g>)}
    <path d="M200 -150 v-60 M160 -150 v-40" stroke="#5A6680" strokeWidth={8} />
  </g>
)
// # a tear-off calendar page
export const CalPage: React.FC<{ x: number; y: number; top: string; big: string; o?: number; s?: number; color?: string }> = ({ x, y, top, big, o = 1, s = 1, color = D.teal }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#000" opacity={0.14} transform="translate(8 10)" />
    <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#FFFFFF" />
    <rect x={-130} y={-150} width={260} height={80} rx={14} fill={color} /><rect x={-130} y={-90} width={260} height={20} fill={color} />
    <text x={0} y={-96} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 46px ${FONT.big}`, letterSpacing: 3 }}>{top}</text>
    <text x={0} y={92} textAnchor="middle" fill={D.ink} style={{ font: `400 ${big.length > 3 ? 110 : 150}px ${FONT.big}` }}>{big}</text>
  </g>
)
// # a small person-dot (crowds, buyers in a chain); mood: 1 happy, -1 sad
export const Dot: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string; mood?: number }> = ({ x, y, s = 1, o = 1, color = D.teal, mood = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 0 q0 -70 30 -70 q30 0 30 70 Z" fill={color} />
    <circle cx={0} cy={-92} r={24} fill="#F1C7A3" />
    <circle cx={-8} cy={-96} r={3.5} fill={D.ink} /><circle cx={8} cy={-96} r={3.5} fill={D.ink} />
    {mood !== 0 && <path d={mood > 0 ? 'M-9 -84 q9 8 18 0' : 'M-9 -80 q9 -8 18 0'} stroke={D.ink} strokeWidth={3} fill="none" strokeLinecap="round" />}
  </g>
)
// # a deed / share certificate with a seal
export const Deed: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; title?: string }> = ({ x, y, s = 1, o = 1, r = 0, title = 'DEED' }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-110} y={-75} width={220} height={150} rx={8} fill="#FFFCF0" stroke={D.goldD} strokeWidth={5} />
    <text x={0} y={-30} textAnchor="middle" fill={D.ink} style={{ font: `400 34px ${FONT.big}`, letterSpacing: 3 }}>{title}</text>
    {[0, 1].map((k) => <rect key={k} x={-80} y={-8 + k * 24} width={k ? 100 : 160} height={8} rx={4} fill="#D6CCB4" />)}
    <circle cx={70} cy={44} r={22} fill={D.red} /><path d="M58 60 l-8 24 l20 -10 l20 10 l-8 -24" fill={D.red} />
  </g>
)
// # a folded newspaper with a headline bar
export const Paper: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; head: string; color?: string }> = ({ x, y, s = 1, o = 1, r = 0, head, color = D.ink }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-120} width={340} height={240} fill="#000" opacity={0.12} transform="translate(8 10)" />
    <rect x={-170} y={-120} width={340} height={240} fill="#FAF7EE" stroke="#D9D2C2" strokeWidth={3} />
    <text x={0} y={-60} textAnchor="middle" fill={color} style={{ font: `400 50px ${FONT.big}`, letterSpacing: 2 }}>{head}</text>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-140} y={-20 + k * 30} width={k % 2 ? 130 : 280} height={10} rx={5} fill="#D6D0C2" />)}
    <rect x={10} y={10} width={130} height={80} fill="#D6D0C2" opacity={0.7} />
  </g>
)
// # an AI chip (generic accelerator): dark square with gold pins and a glowing core
export const AIChip: React.FC<{ x: number; y: number; s?: number; o?: number; f?: number }> = ({ x, y, s = 1, o = 1, f = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={150} rx={170} />
    {Array.from({ length: 9 }, (_, k) => <g key={k}><rect x={-120 + k * 30} y={-150} width={12} height={30} fill={D.gold} /><rect x={-120 + k * 30} y={120} width={12} height={30} fill={D.gold} /><rect x={-150} y={-120 + k * 30} width={30} height={12} fill={D.gold} /><rect x={120} y={-120 + k * 30} width={30} height={12} fill={D.gold} /></g>)}
    <rect x={-125} y={-125} width={250} height={250} rx={18} fill="#2E3244" />
    <rect x={-80} y={-80} width={160} height={160} rx={10} fill="#41475E" />
    <rect x={-50} y={-50} width={100} height={100} rx={8} fill={D.green} opacity={0.6 + 0.4 * Math.sin(f / 7)} />
    <text x={0} y={16} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 48px ${FONT.big}`, letterSpacing: 3 }}>AI</text>
  </g>
)
// # a data-center block with lit windows and roof fans
export const DataCenter: React.FC<{ x: number; y: number; s?: number; o?: number; name?: string; f?: number }> = ({ x, y, s = 1, o = 1, name, f = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} rx={230} />
    <rect x={-200} y={-280} width={400} height={280} rx={8} fill="#D3D6DE" />
    {[-120, 0, 120].map((fx, k) => <g key={k}><rect x={fx - 34} y={-316} width={68} height={36} rx={6} fill="#9AA1B0" /><g transform={`rotate(${(f * 18 + k * 40) % 360} ${fx} -298)`}><path d={`M${fx - 22} -298 H${fx + 22} M${fx} -320 V-276`} stroke="#5F6676" strokeWidth={6} /></g></g>)}
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={r * 10 + k} x={-176 + k * 60} y={-240 + r * 64} width={40} height={40} rx={4} fill={(k + r) % 3 === 0 ? '#6B7487' : '#A9EBD0'} />))}
    {name && <g><rect x={-150} y={-60} width={300} height={50} rx={10} fill={D.ink} /><text x={0} y={-24} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 38px ${FONT.big}`, letterSpacing: 3 }}>{name}</text></g>}
  </g>
)
