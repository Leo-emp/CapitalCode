// ============================================================
// HERO EXPLAINS "Why Is Bitcoin Crashing Right Now?" (job 20261207-1650): props drawn for this video.
// Owner-written script (2026-12-07). Bitcoin coin, crash chart screens, a news TV, padlocks, a quantum computer,
// an ETF vault meter, dominoes. Same warm, thick-outline family as the other Hero Explains videos.
// ============================================================
import React from 'react'
import { Glow, BB, rnd, INK, RED, GREEN, JARD, BUTTER, ORANGE, TEAL, PURPLE, PINK, NAVY, SKY, STEEL, WOOD, WOOD2 } from '../goals25/props'

export const BTC = '#F7931A', BTC2 = '#C8700A'

// # a Bitcoin coin (drawn B with the two bars); `crack` 0..1 draws a crack across it
export const BtcCoin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number; crack?: number }> = ({ x, y, s = 1, spin = 0, o = 1, crack = 0 }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(spin)))
  return <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`} opacity={o}>
    <circle r={80} fill={BTC2} stroke={INK} strokeWidth={7} />
    <circle r={66} fill={BTC} stroke={INK} strokeWidth={4} />
    <g transform="rotate(12)">
      <text y={32} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" style={BB(96)}>B</text>
      <path d="M-8 -48 v-14 M10 -48 v-14 M-8 40 v14 M10 40 v14" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
    </g>
    {/* # a jagged top-to-bottom crack (not a diagonal slash, which would read as a "banned" sign) */}
    {crack > 0 && <path d={`M6 -78 L-10 -40 L14 -16 L-8 10 L12 36 L${-4 * crack} ${78 * crack}`} stroke={INK} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
  </g>
}

// # a big monitor with a price line; `p` 0..1 draws the line; the line is a crash shape (peak then fall)
const CRASH: [number, number][] = [[0, 0.55], [0.1, 0.45], [0.2, 0.3], [0.28, 0.12], [0.34, 0.18], [0.42, 0.22], [0.5, 0.35], [0.58, 0.42], [0.66, 0.6], [0.74, 0.7], [0.82, 0.92], [0.9, 0.86], [1, 0.82]]
export const ChartScreen: React.FC<{ x: number; y: number; w?: number; h?: number; p: number; s?: number; children?: React.ReactNode }> = ({ x, y, w = 620, h = 400, p, s = 1, children }) => {
  const pts = CRASH.filter(([u]) => u <= p).map(([u, v]) => [-w / 2 + 40 + u * (w - 80), -h / 2 + 40 + v * (h - 80)])
  const last = CRASH.find(([u]) => u > p)
  if (last && pts.length) { const prev = CRASH[pts.length - 1], k = (p - prev[0]) / (last[0] - prev[0]); pts.push([-w / 2 + 40 + p * (w - 80), -h / 2 + 40 + (prev[1] + (last[1] - prev[1]) * k) * (h - 80)]) }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={20} fill="#2A2E3E" stroke={INK} strokeWidth={8} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#121A2E" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-w / 2 + 20} ${-h / 2 + 40 + i * (h - 80) / 4} H${w / 2 - 20}`} stroke="#24304A" strokeWidth={3} />)}
    {pts.length > 1 && <>
      <path d={`M${pts.map((q) => q.join(' ')).join(' L')} L${pts[pts.length - 1][0]} ${h / 2 - 20} L${pts[0][0]} ${h / 2 - 20} Z`} fill={RED} opacity={0.18} />
      <path d={`M${pts.map((q) => q.join(' ')).join(' L')}`} stroke={RED} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={14} fill={RED} stroke="#FFFFFF" strokeWidth={4} />
    </>}
    {children}
    <path d={`M-60 ${h / 2 + 20} L-80 ${h / 2 + 80} H80 L60 ${h / 2 + 20}`} fill="#3A3F4E" stroke={INK} strokeWidth={6} />
  </g>
}
// # where a point of the crash line sits inside a ChartScreen (for tags)
export const crashAt = (u: number, w = 620, h = 400) => {
  const i = CRASH.findIndex(([a]) => a >= u)
  const v = CRASH[Math.max(0, i)][1]
  return { x: -w / 2 + 40 + u * (w - 80), y: -h / 2 + 40 + v * (h - 80) }
}

// # a price tag pill
export const PriceTag: React.FC<{ x: number; y: number; top: string; big: string; k: number; col?: string }> = ({ x, y, top, big, k, col = '#FFFFFF' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <rect x={-150} y={-70} width={300} height={140} rx={24} fill={col} stroke={INK} strokeWidth={7} />
    <text y={-18} textAnchor="middle" fill={INK} style={BB(38, 3)}>{top}</text>
    <text y={46} textAnchor="middle" fill={col === '#FFFFFF' ? INK : '#FFFFFF'} style={BB(66, 1)}>{big}</text>
  </g>
)

// # a TV on a stand with a news layout; `on` 0..1 powers the screen; children = the story picture
export const NewsTV: React.FC<{ x: number; y: number; s?: number; on: number; head?: string; t: number; children?: React.ReactNode; ticker?: string }> = ({ x, y, s = 1, on, head = 'BREAKING NEWS', t, children, ticker = 'AI ADVANCES · ENCRYPTION WARNING · MARKETS REACT · AI ADVANCES · ENCRYPTION WARNING' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-220} width={660} height={420} rx={22} fill="#1E2030" stroke={INK} strokeWidth={9} />
    <rect x={-306} y={-196} width={612} height={372} rx={8} fill="#0A0E1A" />
    <g opacity={on}>
      <rect x={-306} y={-196} width={612} height={372} rx={8} fill="#2A3A6A" />
      {children}
      <rect x={-306} y={96} width={612} height={50} fill={RED} />
      <text x={-290} y={134} fill="#FFFFFF" style={BB(40, 2)}>{head}</text>
      <rect x={-306} y={146} width={612} height={30} fill="#FFFFFF" />
      <g clipPath="url(#ntv-clip)"><text x={300 - ((t * 4) % 1300)} y={170} fill={INK} style={BB(26, 2)}>{ticker}</text></g>
      <clipPath id="ntv-clip"><rect x={-306} y={146} width={612} height={30} /></clipPath>
      <circle cx={260} cy={-160} r={12} fill={RED} opacity={0.5 + 0.5 * Math.sin(t / 5)} />
      <text x={230} y={-150} textAnchor="end" fill="#FFFFFF" style={BB(28, 2)}>LIVE</text>
    </g>
    <path d="M-40 200 L-70 270 H70 L40 200" fill="#3A3F4E" stroke={INK} strokeWidth={6} />
  </g>
)

// # a padlock; `open` 0..1 lifts the shackle; `crack` 0..1 shows hairline cracks; `ok` shows a green glow
export const Padlock: React.FC<{ x: number; y: number; s?: number; open?: number; crack?: number; col?: string }> = ({ x, y, s = 1, open = 0, crack = 0, col = BUTTER }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-50 ${-30 - open * 40} V${-80 - open * 40} Q-50 ${-140 - open * 40} 0 ${-140 - open * 40} Q50 ${-140 - open * 40} 50 ${-80 - open * 40} V${-30 - open * 40 + open * 30}`} fill="none" stroke={STEEL} strokeWidth={22} />
    <path d={`M-50 ${-30 - open * 40} V${-80 - open * 40} Q-50 ${-140 - open * 40} 0 ${-140 - open * 40} Q50 ${-140 - open * 40} 50 ${-80 - open * 40} V${-30 - open * 40 + open * 30}`} fill="none" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-40} width={160} height={130} rx={18} fill={col} stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={14} r={16} fill={INK} /><path d="M0 20 V52" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {crack > 0 && <path d={`M-70 -20 L-30 10 L-50 40 L-10 70`} stroke={INK} strokeWidth={5} fill="none" opacity={crack} />}
  </g>
)

// # a quantum computer: a gold "chandelier" of stacked discs and wires
export const QuantumPC: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -260 V-220" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => <g key={i}>
      <ellipse cx={0} cy={-200 + i * 90} rx={130 - i * 22} ry={22} fill={BUTTER} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-110 + i * 18 + k * (220 - i * 36) / 5} ${-196 + i * 90} q${Math.sin(t / 20 + k) * 6} 45 0 90`} stroke="#E0A820" strokeWidth={5} fill="none" />)}
    </g>)}
    <path d="M-20 70 L0 110 L20 70 Z" fill={BUTTER} stroke={INK} strokeWidth={5} />
    <Glow id="qpc-gl" x={0} y={-40} r={180} c="#BFE4FF" o={0.25} />
  </g>
)

// # an ETF vault meter: a tall tank of money that drains with k (0..1)
export const VaultMeter: React.FC<{ x: number; y: number; s?: number; k: number; label?: string }> = ({ x, y, s = 1, k, label = 'BITCOIN ETFS' }) => {
  const lvl = 1 - 0.55 * Math.max(0, Math.min(1, k))
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-380} width={300} height={400} rx={30} fill="#E8EEF6" stroke={INK} strokeWidth={8} />
    <clipPath id="vm-clip"><rect x={-136} y={-366} width={272} height={372} rx={20} /></clipPath>
    <g clipPath="url(#vm-clip)">
      <rect x={-136} y={6 - 372 * lvl} width={272} height={372 * lvl} fill="#9BE09B" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-120 + (i % 3) * 84} y={-20 - Math.floor(i / 3) * 70} width={74} height={34} rx={6} fill="#7ACB7A" stroke={INK} strokeWidth={3} opacity={(-20 - Math.floor(i / 3) * 70) > 6 - 372 * lvl ? 1 : 0} />)}
    </g>
    {[0.25, 0.5, 0.75].map((m) => <path key={m} d={`M120 ${6 - 372 * m} h30`} stroke={INK} strokeWidth={5} />)}
    <rect x={-170} y={20} width={340} height={64} rx={16} fill={NAVY} stroke={INK} strokeWidth={6} />
    <text y={64} textAnchor="middle" fill="#FFFFFF" style={BB(38, 2)}>{label}</text>
  </g>
}

// # a domino tile (falls by angle a, pivoting on its bottom-right corner); a B mark on its face
export const Domino: React.FC<{ x: number; y: number; a: number; s?: number; mark?: boolean }> = ({ x, y, a, s = 1, mark = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a} 30 0)`}>
    <rect x={-30} y={-180} width={60} height={180} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={6} />
    <path d="M-22 -90 H22" stroke={INK} strokeWidth={4} />
    {mark ? <text x={0} y={-118} textAnchor="middle" fill={BTC} style={BB(44)}>B</text> : <circle cx={0} cy={-130} r={8} fill={INK} />}
    <circle cx={-10} cy={-50} r={7} fill={INK} /><circle cx={10} cy={-30} r={7} fill={INK} />
  </g>
)

// # a trading position card: up arrow (long bet); `closed` 0..1 stamps it CLOSED in red
export const PositionCard: React.FC<{ x: number; y: number; s?: number; closed?: number; o?: number }> = ({ x, y, s = 1, closed = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-80} width={240} height={160} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <text x={-96} y={-30} fill={INK} style={BB(34, 2)}>LONG BTC</text>
    <path d="M-60 50 L0 -10 L60 50" stroke={GREEN} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {closed > 0 && <g opacity={closed} transform={`rotate(-12) scale(${0.6 + 0.4 * closed})`}>
      <rect x={-110} y={-34} width={220} height={68} rx={12} fill="none" stroke={RED} strokeWidth={8} />
      <text y={20} textAnchor="middle" fill={RED} style={BB(50, 3)}>CLOSED</text>
    </g>}
  </g>
)

// # a newspaper with a big headline (flies in)
export const Newspaper: React.FC<{ x: number; y: number; s?: number; r?: number; head: string; o?: number }> = ({ x, y, s = 1, r = 0, head, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-220} y={-150} width={440} height={300} rx={8} fill="#F4F0E6" stroke={INK} strokeWidth={7} />
    <text x={0} y={-104} textAnchor="middle" fill={INK} style={BB(34, 4)}>THE DAILY MARKET</text>
    <path d="M-200 -90 H200" stroke={INK} strokeWidth={4} />
    <text x={0} y={-30} textAnchor="middle" fill={RED} style={BB(64, 1)}>{head}</text>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-200} y={10 + i * 30} width={i % 2 ? 240 : 300} height={12} rx={6} fill="#C9C2B4" />)}
    <rect x={120} y={10} width={80} height={110} fill={SKY} stroke={INK} strokeWidth={4} />
  </g>
)

// # a big money bag with a B mark (carried out by the investors)
export const BtcBag: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 -90 Q0 -120 60 -90 L40 -70 Q100 -30 90 30 Q80 80 0 80 Q-80 80 -90 30 Q-100 -30 -40 -70 Z" fill="#D8B47A" stroke={INK} strokeWidth={6} />
    <path d="M-40 -70 Q0 -56 40 -70" stroke={INK} strokeWidth={6} fill="none" />
    <text x={0} y={36} textAnchor="middle" fill={BTC} stroke={INK} strokeWidth={4} paintOrder="stroke" style={BB(70)}>B</text>
  </g>
)

export const ExitSign: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-50} width={240} height={100} rx={12} fill={GREEN} stroke={INK} strokeWidth={7} />
    <text x={-20} y={24} textAnchor="middle" fill="#FFFFFF" style={BB(60, 4)}>EXIT</text>
    <path d="M60 0 h40 M86 -14 l14 14 l-14 14" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
)

// # a gentle red alarm flash overlay (k 0..1 strength)
export const Alarm: React.FC<{ t: number; k: number }> = ({ t, k }) => k <= 0 ? null : <rect x={0} y={0} width={1080} height={1920} fill={RED} opacity={k * (0.06 + 0.06 * Math.sin(t / 4))} />

export { rnd, WOOD, WOOD2, ORANGE, TEAL, PURPLE, PINK, JARD }
