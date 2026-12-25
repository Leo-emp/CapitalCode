// ============================================================
// "Why Rich People Borrow Instead of Selling" (job 20261210-1925), 9:16, ~102 s. Owner script, verbatim.
// Owner 2026-12-10: "make a video for this with ref style that feels alive but with our own characters and
// our drawing style" (ref = strangeshifts basketball-party Short: a NEW SHOT every phrase, a new place every
// few beats, crowds and life in every set, money numbers that grow, big red numbers on the payoff beats).
// Our cast: JAKE = hero (blue suit), MICHAEL = investor (navy suit, champagne tie). Portfolio = a money tree
// labelled INVESTMENTS in each man's backyard (selling = cutting it down, collateral = a padlock on the trunk).
// Camera: still by default; moves only on story beats (tower rising, push-in on Jake, the growth reveal).
// Feet stand on FL (1560); the story caption bar sits below (y ~1600-1700), nothing important there.
// ============================================================
import React from 'react'
import { clamp01, lerp, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act as actRaw, Cast, cut, Shot, Grade, camAt, Passers, traffic, handOf, Crowd, BigHand } from '../story/kit'
import { P, beat, S, pop, spring } from '../goals25/kit'
import { MoneyTree, XMark, Check } from '../goals25/props'
import { BB, INK, GOLD, GREEN, CashStack } from '../invest1208/props'
import { Phone } from '../../covers/v2/kit'
import { getPose, type Pose } from '../../rig/pose'

// # owner 2026-12-10 "feels alive": every pose key gently breathes/nods (head, bob, lean) instead of freezing
const asP = (p: string | Pose, face?: any): Pose => { const b = typeof p === 'string' ? getPose(p) : p; return face ? { ...b, expression: face } : b }
const act = (f: number, keys: any[]) => actRaw(f, keys.map((k) => {
  const b = asP(k[1], k[2])
  return k[3] ? k : [k[0], k[1], k[2], { ...b, head: b.head + 5, bob: b.bob - 7, lean: b.lean + 2 }, 34]
}))

const FL = 1560, H = 1.2
const JAKE = 'hero', MIKE = 'investor'
const RED = '#E5484D', SKY = '#9FD8F7', GRASS = '#7CC86A', GRASS2 = '#5FB052'
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
const ease = (f: number, a: number, d: number) => clamp01((f - a) / d)

// ------------------------------------------------------------ shared set pieces
const Sky: React.FC<{ id: string; top?: string; bot?: string }> = ({ id, top = '#7EC8F2', bot = '#DFF3FF' }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={-200} y={-200} width={1480} height={2400} fill={`url(#${id})`} /></g>
)
const Cloud: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-110 30 Q-120 -16 -74 -20 Q-64 -72 -8 -64 Q30 -100 76 -54 Q130 -56 122 0 Q140 28 104 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />
)
const Sun: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-5} y={-96} width={10} height={26} rx={5} fill="#FFD45A" transform={`rotate(${k * 30})`} />)}
    <circle r={56} fill="#FFE27A" stroke="#F5B53C" strokeWidth={6} /></g>
)
// # a little suburban house (front view)
const House: React.FC<{ x: number; y: number; s?: number; wall?: string; roof?: string }> = ({ x, y, s = 1, wall = '#8EC5EA', roof = '#8A5A44' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-170} y={-230} width={340} height={230} fill={wall} stroke={INK} strokeWidth={7} />
    <path d="M-200 -226 L0 -380 L200 -226 Z" fill={roof} stroke={INK} strokeWidth={7} />
    <rect x={-50} y={-130} width={84} height={130} fill="#9A5A3A" stroke={INK} strokeWidth={6} /><circle cx={20} cy={-64} r={6} fill={GOLD} />
    <rect x={64} y={-170} width={80} height={70} fill="#DFF3FF" stroke={INK} strokeWidth={6} /><path d="M104 -170 V-100 M64 -135 H144" stroke={INK} strokeWidth={4} />
    <rect x={-150} y={-170} width={80} height={70} fill="#DFF3FF" stroke={INK} strokeWidth={6} /><path d="M-110 -170 V-100 M-150 -135 H-70" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-280} r={22} fill="#DFF3FF" stroke={INK} strokeWidth={5} />
  </g>
)
const Bush: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#4FAE5C' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[[-50, -40, 52], [10, -62, 64], [64, -36, 46]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k === 1 ? c : '#45A052'} stroke={INK} strokeWidth={5} />)}</g>
)
const Fence: React.FC<{ y: number; x0?: number; x1?: number; c?: string }> = ({ y, x0 = -100, x1 = 1180, c = '#FFFFFF' }) => (
  <g>{Array.from({ length: Math.ceil((x1 - x0) / 46) }, (_, k) => <path key={k} d={`M${x0 + k * 46} ${y} v-120 l16 -20 l16 20 v120 Z`} fill={c} stroke={INK} strokeWidth={4} />)}
    <rect x={x0} y={y - 96} width={x1 - x0} height={14} fill={c} stroke={INK} strokeWidth={4} /><rect x={x0} y={y - 40} width={x1 - x0} height={14} fill={c} stroke={INK} strokeWidth={4} /></g>
)
// # party string lights across the yard (like the ref)
const Lights: React.FC<{ y: number }> = ({ y }) => (
  <g><path d={`M-40 ${y} Q540 ${y + 110} 1120 ${y}`} fill="none" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 16 }, (_, k) => { const t = (k + 0.5) / 16, x = -40 + 1160 * t, yy = y + 110 * 4 * t * (1 - t) * 0.5 * 2
      return <circle key={k} cx={x} cy={yy + 14} r={10} fill={['#FFE27A', '#FF9BB0', '#9BE3FF', '#B6F09A'][k % 4]} stroke={INK} strokeWidth={3} /> })}</g>
)
const Lawn: React.FC<{ y?: number }> = ({ y = 1300 }) => (
  <g><rect x={-200} y={y} width={1480} height={1000} fill={GRASS} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${-200 + k * 180} ${y} L${-120 + k * 180} ${y} L${-40 + k * 180 + 200} 2100 L${-160 + k * 180 + 200} 2100 Z`} fill={GRASS2} opacity={0.35} />)}</g>
)
// # the backyard set: sky, house back + fence, lawn, string lights
const Backdrop: React.FC = () => (
  <g>{/* # far hills, a row of neighbours' houses and trees behind the fence */}
    <path d="M-200 1010 Q200 860 560 980 T1280 940 V1300 H-200 Z" fill="#B6E0A0" stroke={INK} strokeWidth={4} />
    {[[300, '#F2B8A0', '#8A5A44'], [620, '#FFE08A', '#5A4A6A'], [930, '#C9B6F0', '#8A5A44']].map(([x, w, r], i) => <House key={i} x={x as number} y={1180} s={0.62} wall={w as string} roof={r as string} />)}
    {[180, 470, 780, 1060].map((x, i) => <g key={x}><rect x={x - 10} y={1060} width={20} height={120} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><circle cx={x} cy={1030} r={70 - (i % 2) * 14} fill={i % 2 ? '#5DB86A' : '#4FAE5C'} stroke={INK} strokeWidth={5} /></g>)}
    {[[160, 460], [210, 430], [700, 300]].map(([x, y], k) => <path key={k} d={`M${x - 18} ${y} q9 -12 18 0 q9 -12 18 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g>
)
// # one fixed stream of neighbours for the whole video (never resets, so nobody pops out mid-walk)
const YARD_WALKERS = Array.from({ length: 16 }, (_, b) => traffic(b * 200 + 60, 11 + b, { n: 2, y: 1235, s: 0.42 })).flat()
const Yard: React.FC<{ id: string; wall?: string; lights?: boolean; f?: number }> = ({ id, wall = '#8EC5EA', lights = true, f }) => (
  <g><Sky id={id} /><Cloud x={220} y={300} /><Cloud x={860} y={420} s={0.7} /><Cloud x={520} y={180} s={0.6} /><Cloud x={120} y={720} s={0.55} /><Sun x={900} y={230} /><Backdrop />
    {f !== undefined && <Passers f={f} list={YARD_WALKERS} />}
    <House x={-40} y={1240} s={1.15} wall={wall} /><Bush x={1000} y={1240} s={1.1} />
    <Fence y={1250} x0={180} /><Lawn y={1240} />{lights && <Lights y={560} />}</g>
)
// # a sidewalk street: houses in a row, fence line, pavement, kerb
const Street: React.FC<{ id: string }> = ({ id }) => (
  <g><Sky id={id} /><Cloud x={180} y={260} /><Cloud x={760} y={380} s={0.8} /><Cloud x={420} y={620} s={0.6} /><Cloud x={980} y={700} s={0.5} /><Sun x={940} y={220} />
    <path d="M-200 960 Q300 820 700 930 T1280 900 V1200 H-200 Z" fill="#B6E0A0" stroke={INK} strokeWidth={4} />
    {[60, 330, 750, 1030].map((x) => <g key={x}><rect x={x - 10} y={900} width={20} height={150} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><circle cx={x} cy={880} r={64} fill="#4FAE5C" stroke={INK} strokeWidth={5} /></g>)}
    <House x={120} y={1180} s={0.9} wall="#F2B8A0" /><House x={540} y={1180} s={0.9} wall="#A8D8B0" roof="#5A4A6A" /><House x={960} y={1180} s={0.9} wall="#FFE08A" />
    <Bush x={330} y={1190} s={0.7} /><Bush x={750} y={1190} s={0.7} />
    <rect x={-200} y={1180} width={1480} height={140} fill={GRASS} />
    <rect x={-200} y={1320} width={1480} height={300} fill="#E8DCC8" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-200 + k * 130} y={1320} width={4} height={300} fill="#CDBFA8" />)}
    <rect x={-200} y={1620} width={1480} height={600} fill="#8A8F99" /></g>
)
// # a big money tree with an INVESTMENTS sign; k = growth (0..1); cut = chopped to a stump
const InvTree: React.FC<{ x: number; y: number; s?: number; k?: number; f: number; cut?: number; lock?: number; label?: string; sign?: boolean; ghost?: boolean }> =
  ({ x, y, s = 1, k = 1, f, cut = 0, lock = 0, label = 'INVESTMENTS', sign = true, ghost }) => (
  <g opacity={ghost ? 0.5 : 1}>
    {cut < 1 && <g opacity={1 - cut} transform={`translate(${x} ${y}) rotate(${cut * 70}) translate(${-x} ${-y})`}><MoneyTree x={x} y={y} s={s} k={k} t={f} /></g>}
    {cut > 0 && <g><rect x={x - 26 * s} y={y - 70 * s} width={52 * s} height={70 * s} rx={8} fill="#9A6A3A" stroke={INK} strokeWidth={6} /><ellipse cx={x} cy={y - 70 * s} rx={26 * s} ry={10 * s} fill="#E8C08A" stroke={INK} strokeWidth={5} /></g>}
    {lock > 0 && <g opacity={Math.min(1, lock)}>
      <path d={`M${x - 40 * s} ${y - 120 * s} Q${x} ${y - 90 * s} ${x + 40 * s} ${y - 120 * s} M${x - 40 * s} ${y - 160 * s} Q${x} ${y - 130 * s} ${x + 40 * s} ${y - 160 * s}`} stroke="#8A919C" strokeWidth={12 * s} fill="none" strokeDasharray={`${18 * s} ${8 * s}`} />
      <g transform={`translate(${x} ${y - 100 * s}) scale(${s * (0.6 + 0.4 * Math.min(1, lock))})`}>
        <path d="M-30 -40 V-62 Q-30 -96 0 -96 Q30 -96 30 -62 V-40" fill="none" stroke="#6A707A" strokeWidth={12} />
        <rect x={-46} y={-44} width={92} height={78} rx={12} fill={GOLD} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-8} r={9} fill={INK} /></g></g>}
    {sign && <g transform={`translate(${x + 150 * s} ${y})`}><rect x={-6} y={-150} width={12} height={150} fill="#8A5A3A" stroke={INK} strokeWidth={4} />
      <rect x={-118} y={-210} width={236} height={66} rx={10} fill="#FFFBEA" stroke={INK} strokeWidth={5} /><text y={-163} textAnchor="middle" fill={INK} style={BB(label.length > 11 ? 38 : 46, 1)}>{label}</text></g>}
  </g>
)
// # the ref's big payoff numbers: red Bebas with a white outline and a dark drop shadow
const Big: React.FC<{ x: number; y: number; t: string; k: number; size?: number; col?: string; sub?: string; r?: number }> = ({ x, y, t, k, size = 150, col = RED, sub, r = -3 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${0.6 + 0.4 * Math.min(1.15, k)})`} opacity={Math.min(1, k * 1.5)}>
    <text x={8} y={10} textAnchor="middle" fill={INK} opacity={0.35} style={BB(size, 0)}>{t}</text>
    <text textAnchor="middle" fill={col} stroke="#FFFFFF" strokeWidth={size * 0.14} paintOrder="stroke" strokeLinejoin="round" style={BB(size, 0)}>{t}</text>
    {sub && <text y={size * 0.5} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={BB(size * 0.38, 1)}>{sub}</text>}
  </g>
)
// # a white label sticker
const Label: React.FC<{ x: number; y: number; t: string; k: number; size?: number; col?: string; ink?: string; r?: number }> = ({ x, y, t, k, size = 56, col = '#FFFFFF', ink = INK, r = -3 }) => {
  if (k <= 0) return null
  const w = t.length * size * 0.5 + 50
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${0.7 + 0.3 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.5} rx={14} fill={col} stroke={INK} strokeWidth={6} />
    <text y={size * 0.33} textAnchor="middle" fill={ink} style={BB(size, 1)}>{t}</text></g>
}
// # a money sack
const Sack: React.FC<{ x: number; y: number; s?: number; t?: string }> = ({ x, y, s = 1, t = '$' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-90 0 Q-120 -110 -40 -150 L-30 -170 Q0 -184 30 -170 L40 -150 Q120 -110 90 0 Z" fill="#D9B47A" stroke={INK} strokeWidth={7} />
    <path d="M-40 -150 Q0 -136 40 -150" stroke={INK} strokeWidth={6} fill="none" />
    <text y={-50} textAnchor="middle" fill="#2E6A3A" style={BB(t.length > 3 ? 54 : 96, 0)}>{t}</text>
  </g>
)
// # an iron debt ball on a chain to a walker's ankle
const DebtBall: React.FC<{ x: number; y: number; fx: number; s?: number }> = ({ x, y, fx, s = 1 }) => (
  <g><path d={`M${fx} ${y - 8} Q${(fx + x) / 2} ${y + 10} ${x} ${y - 40 * s}`} stroke="#5A606A" strokeWidth={8 * s} strokeDasharray={`${14 * s} ${6 * s}`} fill="none" />
    <circle cx={x} cy={y - 48 * s} r={52 * s} fill="#3A3F4A" stroke={INK} strokeWidth={6} /><circle cx={x - 16 * s} cy={y - 66 * s} r={12 * s} fill="#FFFFFF" opacity={0.25} />
    <text x={x} y={y - 36 * s} textAnchor="middle" fill="#FFFFFF" style={BB(34 * s, 1)}>DEBT</text></g>
)
// # a big paper bill
const BillPaper: React.FC<{ x: number; y: number; s?: number; r?: number; head: string; amt: string; paid?: number }> = ({ x, y, s = 1, r = 0, head, amt, paid = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-200} width={300} height={70} rx={14} fill={RED} /><text y={-150} textAnchor="middle" fill="#FFFFFF" style={BB(44, 1)}>{head}</text>
    {[0, 1, 2].map((i) => <rect key={i} x={-110} y={-100 + i * 44} width={i === 1 ? 160 : 220} height={16} rx={8} fill="#D8DEE6" />)}
    <text y={130} textAnchor="middle" fill={INK} style={BB(82, 0)}>{amt}</text>
    {paid > 0 && <g opacity={Math.min(1, paid)} transform={`rotate(-14) scale(${1.4 - 0.4 * Math.min(1, paid)})`}><rect x={-120} y={-50} width={240} height={100} rx={14} fill="none" stroke={GREEN} strokeWidth={10} /><text y={30} textAnchor="middle" fill={GREEN} style={BB(80, 2)}>PAID</text></g>}
  </g>
)
// # a split screen: two framed panels (top / bottom) like the ref's two-party shot
const Panel: React.FC<{ id: string; y: number; h: number; children: React.ReactNode }> = ({ id, y, h, children }) => (
  <g><defs><clipPath id={id}><rect x={40} y={y} width={1000} height={h} rx={28} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g><rect x={40} y={y} width={1000} height={h} rx={28} fill="none" stroke={INK} strokeWidth={10} /></g>
)
const Calendar: React.FC<{ x: number; y: number; t: string; s?: number; head?: string }> = ({ x, y, t, s = 1, head = 'YEAR' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-110} width={220} height={210} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-110} y={-110} width={220} height={56} rx={16} fill={RED} />
    <text y={-68} textAnchor="middle" fill="#FFFFFF" style={BB(40, 2)}>{head}</text><text y={66} textAnchor="middle" fill={INK} style={BB(110, 0)}>{t}</text>
  </g>
)

// # a burst of rays on a payoff number
const Sparkle2: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={Math.min(1, k)}>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-6} y={-300 - 40 * k} width={12} height={70} rx={6} fill="#FFE27A" transform={`rotate(${i * 36})`} />)}</g>
)
// ============================================================ the Short
// # owner 2026-12-10: "it should show a pile of cash dollars" — a pyramid of banded $ bundles that drops in bundle by bundle
const Bundle: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 150 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-46} width={w} height={46} rx={6} fill="#6FC27A" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 8} y={-40} width={w - 16} height={10} rx={3} fill="#8FD69A" />
    <ellipse cx={0} cy={-23} rx={w * 0.17} ry={15} fill="#A8E2B0" stroke={INK} strokeWidth={3} />
    <text x={0} y={-12} textAnchor="middle" fill="#2E7A3A" style={BB(26, 0)}>$</text>
    <rect x={-w * 0.36} y={-48} width={22} height={50} fill="#F4EBD0" stroke={INK} strokeWidth={3} />
  </g>
)
const CashPile: React.FC<{ x: number; y: number; n: number; levels?: number[]; w?: number; sc?: number }> = ({ x, y, n, levels = [4, 4, 3, 3, 2, 2, 1], w = 130, sc = 1.45 }) => {
  const spots: [number, number][] = []
  levels.forEach((cnt, r) => { for (let k = 0; k < cnt; k++) spots.push([(k - (cnt - 1) / 2) * (w - 4) + (r % 2 ? 18 : -10), -r * 44]) })
  const whole = Math.floor(n), part = n - whole
  return <g transform={`translate(${x} ${y}) scale(${sc})`}>{spots.slice(0, Math.min(spots.length, whole + 1)).map(([bx, by], i) => {
    const d = i < whole ? 0 : 1 - part
    return d >= 1 ? null : <g key={i} opacity={1 - d * 0.6} transform={`translate(0 ${-d * d * 260})`}><Bundle x={bx} y={by} w={w} /></g>
  })}</g>
}
const Night: React.FC<{ id: string; top?: string; bot?: string }> = ({ id, top = '#2A2F6A', bot = '#6A5AA8' }) => (
  <g><Sky id={id} top={top} bot={bot} />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(k * 137) % 1080} cy={(k * 251) % 1050} r={3 + (k % 3)} fill="#FFFFFF" opacity={0.75} />)}
    <circle cx={850} cy={260} r={80} fill="#FFF2C8" stroke="#E8D49A" strokeWidth={6} /><circle cx={880} cy={240} r={70} fill={top} opacity={0.9} />
    <path d="M-200 1050 Q200 930 560 1020 T1280 990 V1300 H-200 Z" fill="#3A4A7A" stroke={INK} strokeWidth={4} />
    {[[200, '#4A5A8A'], [560, '#52628E'], [900, '#4A5A8A']].map(([x, w], i) => <g key={i}><House x={x as number} y={1200} s={0.62} wall={w as string} roof="#2A2F4A" /><rect x={(x as number) + 30} y={1085} width={34} height={30} fill="#FFE07A" opacity={0.9} /></g>)}
    <Fence y={1250} c="#8A92B8" /><Lawn y={1240} /><rect x={-200} y={1240} width={1480} height={1000} fill="#1A2440" opacity={0.45} />
  </g>
)
const Bbd: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), rich = c('s1:rich'), build = c('s1:build')
  const s2 = c('s2'), need = c('s2:need'), s3 = c('s3'), fifteen = c('s3:fifteen'), saving = c('s3:saving')
  const s4 = c('s4'), looks = c('s4:looks'), sells = c('s4:sells'), s5 = c('s5')
  const s6 = c('s6'), grown = c('s6:grown'), so6 = c('s6:so'), tax6 = c('s6:tax'), s7 = c('s7'), future = c('s7:future')
  const s8 = c('s8'), s9 = c('s9'), forty = c('s9:forty'), s10 = c('s10'), twenty = c('s10:twenty'), eight = c('s10:eight'), gone = c('s10:gone')
  const s11 = c('s11'), s12 = c('s12'), earned = c('s12:earned'), grown12 = c('s12:grown'), two = c('s12:two'), ten = c('s12:ten')
  const s13 = c('s13'), miss = c('s13:miss'), s14 = c('s14'), opportunity = c('s14:opportunity')
  const s15 = c('s15'), s16 = c('s16'), sell16 = c('s16:sell'), s17 = c('s17'), uses = c('s17:uses'), collateral = c('s17:collateral'), loan = c('s17:loan')
  const s18 = c('s18'), gives = c('s18:gives'), s19 = c('s19'), grow19 = c('s19:grow'), while19 = c('s19:while'), cash19 = c('s19:cash')
  const s20 = c('s20'), s21 = c('s21'), buy = c('s21:buy'), borrow = c('s21:borrow'), die = c('s21:die')
  const s22 = c('s22'), heirs = c('s22:heirs'), inherited = c('s22:inherited'), basis = c('s22:basis')
  const s23 = c('s23'), michael23 = c('s23:michael'), s24 = c('s24'), s25 = c('s25'), generate = c('s25:generate'), s26 = c('s26')

  const part = cut(f, [[s1, 'debtHill'], [rich, 'richBank'], [build, 'tower'], [s2, 'meet'], [need, 'need'], [s3, 'plant'],
    [s4, 'flood'], [looks, 'look'], [sells, 'sell'], [s5, 'solved'], [s6, 'golden'], [so6, 'taxman'], [s7, 'frozen'],
    [s8, 'math'], [twenty, 'slice'], [s11, 'next'], [s12, 'ghost'], [s13, 'missed'], [s14, 'stump'],
    [s15, 'mike'], [s16, 'nosell'], [s17, 'call'], [uses, 'lock'], [loan, 'paper'], [s18, 'counter'], [s19, 'stillgrow'], [while19, 'spend'],
    [s20, 'richrow'], [s21, 'bbd'], [s22, 'heirs'], [s23, 'splitJake'], [michael23, 'splitBoth'], [s24, 'buildw'], [s25, 'more'], [s26, 'cta']])

  // ---------------------------------------------------------- s1: people drag debt uphill for years
  if (part === 'debtHill') {
    const walkers = [0, 1, 2, 3]
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Sky id="h1" top="#F4B183" bot="#FFE6C8" /><Sun x={860} y={300} /><Cloud x={200} y={240} s={0.8} /><Cloud x={560} y={420} s={0.6} />
      {Array.from({ length: 9 }, (_, k) => { const x = 380 + k * 95, hh = 220 + ((k * 73) % 260); return <g key={k}><rect x={x} y={1000 - (x - 380) * 0.3 - hh} width={80} height={hh + 200} fill={k % 2 ? '#E8A27A' : '#D98A66'} stroke={INK} strokeWidth={4} />
        {Array.from({ length: Math.floor(hh / 60) }, (_, r) => <rect key={r} x={x + 14} y={1000 - (x - 380) * 0.3 - hh + 20 + r * 60} width={52} height={24} rx={3} fill="#FFE6B0" opacity={0.7} />)}</g> })}
      {/* # the long uphill road */}
      <path d="M-200 1700 L1280 900 L1280 2200 L-200 2200 Z" fill="#B9B3A8" stroke={INK} strokeWidth={6} />
      <path d="M-200 1780 L1280 980" stroke="#FFFFFF" strokeWidth={10} strokeDasharray="60 40" />
      <path d="M-200 2000 L1280 1200 L1280 2200 L-200 2200 Z" fill="#8FC77A" />
      {walkers.map((i) => {
        const t = clamp01((f - s1) / 160), x = 120 + i * 230 + t * 40, y = 1640 - (x + 100) * 0.54 + 40
        const pose = act(f + i * 7, [[0, 'carryHeavy', 'worried'], [20, 'nervous', 'worried', 'carryHeavy', 22]])
        return <g key={i}>
          <DebtBall x={x - 150} y={y + 70} fx={x - 20} s={0.9} />
          <Cast who={['roomie', 'guest', 'roomie2', 'coder'][i]} pose={pose} at={P(x, y, 0.72)} f={f} seed={i + 2} />
        </g>
      })}
      {/* # years flipping on a roadside calendar */}
      <g transform={`scale(${1})`} opacity={pop(f, c('s1:years'), 8)}><Calendar x={180} y={620} t={String(1 + Math.min(20, Math.floor(Math.max(0, f - c('s1:years')) / 3)))} s={0.9} head="YEARS" /></g>
      <Grade id="g-h1" tint="#FF9A5A" tintO={0.05} vig={0.25} />
    </Shot>
  }
  // ---------------------------------------------------------- s1: a rich man smiling at a bank, the loan bag lands in his hands
  if (part === 'richBank') {
    const pose = act(f, [[rich, 'receive', 'smiling'], [rich + 22, 'present', 'smiling']])
    const at = P(380, FL, H), h = handOf(pose, at)
    const drop = easeOut(ease(f, rich, 16))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Sky id="h2" /><Cloud x={200} y={300} /><Cloud x={850} y={260} s={0.8} />
      {/* # grand bank front */}
      <g strokeLinejoin="round"><path d="M80 700 L540 470 L1000 700 Z" fill="#E8E1D2" stroke={INK} strokeWidth={8} /><text x={540} y={660} textAnchor="middle" fill={INK} style={BB(90, 8)}>BANK</text>
        <rect x={80} y={700} width={920} height={60} fill="#D8D0BE" stroke={INK} strokeWidth={8} />
        {[170, 350, 730, 910].map((x) => <g key={x}><rect x={x - 40} y={760} width={80} height={560} fill="#F2ECDF" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <rect key={k} x={x - 22 + k * 16} y={780} width={8} height={520} fill="#DCD3C0" />)}</g>)}
        <rect x={460} y={900} width={160} height={420} rx={10} fill="#5A3A2A" stroke={INK} strokeWidth={6} />
        <rect x={40} y={1320} width={1000} height={80} fill="#CFC6B2" stroke={INK} strokeWidth={6} /></g>
      <rect x={-200} y={1400} width={1480} height={900} fill="#E8DCC8" />
      <Passers f={f} list={traffic(rich, 3, { n: 3, y: 1440, s: 0.6 })} />
      <Cast who={MIKE} pose={pose} at={at} f={f} />
      <g transform={`translate(0 ${-500 * (1 - drop)})`}><Sack x={h.x + 40} y={h.y + 60} s={0.8} t="LOAN" /></g>
      <Grade id="g-h2" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s1: "to build even more wealth" — the loan becomes towers rising (camera tilts up with them)
  if (part === 'tower') {
    const g = 0.35 + 0.65 * easeInOut(ease(f, build, 30))
    const cam = camAt(f, [[build, 540, 1100, 1], [build + 8, 540, 860, 1]], 34)
    return <Shot cam={cam} wh={2300}>
      <Sky id="h3" top="#5FAEEA" bot="#E6F6FF" /><Cloud x={200} y={600} /><Cloud x={880} y={760} s={0.7} /><Sun x={900} y={480} />
      {Array.from({ length: 12 }, (_, k) => { const x = -40 + k * 100, hh = 260 + ((k * 97) % 300); return <rect key={k} x={x} y={1560 - hh} width={84} height={hh} fill="#A9C9E8" stroke="#7FA6CC" strokeWidth={4} /> })}
      <rect x={-200} y={1560} width={1480} height={800} fill="#E8DCC8" />
      {[[220, 0.7, '#2B5BA8'], [540, 1, '#1E3C7A'], [860, 0.8, '#2E6FC0']].map(([x, hk, col], i) => {
        const hh = 900 * (hk as number) * g
        return <g key={i}><rect x={(x as number) - 120} y={1560 - hh} width={240} height={hh} fill={col as string} stroke={INK} strokeWidth={7} />
          {Array.from({ length: Math.floor(hh / 70) }, (_, r) => [0, 1, 2].map((cc) => <rect key={`${r}-${cc}`} x={(x as number) - 96 + cc * 70} y={1560 - hh + 30 + r * 70} width={44} height={34} rx={4} fill="#FFE07A" opacity={(r + cc) % 3 ? 0.95 : 0.4} />))}
        </g>
      })}
      <Sack x={540} y={1560} s={0.9 * (1 - g * 0.5)} t="LOAN" />
      {[[300, 900], [720, 760], [540, 640], [900, 1000]].map(([x, y], k) => <g key={k} opacity={g}><text x={x} y={y - 120 * g} textAnchor="middle" fill={GREEN} stroke="#FFFFFF" strokeWidth={8} paintOrder="stroke" style={BB(80, 0)}>$</text></g>)}
      <Grade id="g-h3" tint="#FFE08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s2: Jake and Michael on the sidewalk, name tags
  if (part === 'meet' || part === 'need') {
    const pj = act(f, [[s2, 'present', 'smiling'], [need, 'think', 'thinking']])
    const pm = act(f, [[s2 + 6, 'confident', 'smiling'], [need + 4, 'think', 'thinking']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Street id="st2" />
      <Passers f={f} list={traffic(s2, 5, { n: 3, y: 1360, s: 0.55 })} />
      <Cast who={JAKE} pose={pj} at={P(300, FL, H)} f={f} />
      <Cast who={MIKE} pose={pm} at={P(780, FL, H)} f={f} flip />
      <Label x={300} y={760} t="JAKE" k={pop(f, s2, 8)} col="#DCEBFF" />
      <Label x={780} y={760} t="MICHAEL" k={pop(f, c('s2:michael'), 8)} col="#FFF2CC" r={3} />
      {part === 'need' && <g>
        {[300, 780].map((x, i) => <g key={x} transform={`translate(${x} 520) scale(${pop(f, need + i * 4, 10)})`}>
          <ellipse cx={0} cy={0} rx={190} ry={96} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={-30 + i * 60} cy={120} r={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <text y={26} textAnchor="middle" fill={GREEN} style={BB(84, 0)}>$100,000</text></g>)}
      </g>}
      <Grade id="g-st2" tint="#FFD08A" tintO={0.03} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s3: fifteen years of saving and investing: the tree grows, years count up
  if (part === 'plant') {
    const g = easeInOut(ease(f, s3, Math.max(30, saving - s3 + 30)))
    const yr = Math.max(1, Math.min(15, Math.round(1 + 14 * g)))
    const pose = act(f, [[s3, 'reachDown', 'smiling'], [fifteen, 'hold', 'smiling'], [saving, 'present', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y3" />
      <InvTree x={640} y={1400} s={0.55 + 0.75 * g} k={0.15 + 0.85 * g} f={f} sign={g > 0.6} />
      <Cast who={JAKE} pose={pose} at={P(260, FL, H)} f={f} />
      {/* # coins dropping from his hand into the soil each "year" */}
      {[0, 1, 2].map((i) => { const t = ((f - s3) / 14 + i / 3) % 1; return f > s3 && g < 0.95 ? <circle key={i} cx={420 + 60 * t} cy={1180 + 220 * t} r={18} fill={GOLD} stroke={INK} strokeWidth={4} /> : null })}
      <Calendar x={900} y={720} t={String(yr)} s={0.85} head="YEARS" />
      <Grade id="g-y3" tint="#FFE08A" tintO={0.03} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s4: an unexpected expense: the kitchen pipe bursts, a $100,000 repair bill
  if (part === 'flood') {
    const burst = ease(f, c('s4:unexpected'), 10), bill = pop(f, c('s4:expense'), 10)
    const pose = act(f, [[s4, 'idle', 'neutral'], [c('s4:unexpected'), 'shock', 'shocked'], [c('s4:comes'), 'despair', 'worried']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#FBE9CF" />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={-100 + k * 130} y={0} width={60} height={1300} fill="#F4DCB8" opacity={0.6} />)}
      {/* # kitchen: window, cabinets, counter, sink, pipe */}
      <rect x={120} y={360} width={300} height={260} fill="#BFE6FF" stroke={INK} strokeWidth={8} /><path d="M270 360 V620 M120 490 H420" stroke={INK} strokeWidth={5} />
      <rect x={560} y={320} width={440} height={240} fill="#E7A86A" stroke={INK} strokeWidth={7} /><path d="M780 320 V560" stroke={INK} strokeWidth={5} />
      <rect x={-100} y={1050} width={1280} height={60} fill="#D9D2C4" stroke={INK} strokeWidth={7} /><rect x={-100} y={1110} width={1280} height={420} fill="#E7A86A" stroke={INK} strokeWidth={7} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-60 + k * 260} y={1150} width={220} height={340} rx={10} fill="#EDB57A" stroke={INK} strokeWidth={5} />)}
      <path d="M880 700 V1050" stroke="#9AA3AE" strokeWidth={34} /><path d="M880 700 V1050" stroke={INK} strokeWidth={4} fill="none" />
      {burst > 0 && <g>{[-40, -10, 20, 50].map((dx, k) => <path key={k} d={`M880 820 Q${880 + dx * 4} ${760 - 40 * k} ${880 + dx * 8} ${900 + ((f * 9 + k * 40) % 120)}`} stroke="#5AB8F0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />)}
        <path d={`M-200 ${1560 - 60 * burst} H1280 V1700 H-200 Z`} fill="#7FC8F0" opacity={0.75} /></g>}
      <rect x={-200} y={1530} width={1480} height={500} fill="#C9A27A" />
      {burst > 0 && <rect x={-200} y={1490} width={1480} height={90 * burst} fill="#7FC8F0" opacity={0.6} />}
      <Cast who={JAKE} pose={pose} at={P(300, FL, H)} f={f} />
      {bill > 0 && <BillPaper x={700} y={1260} s={0.85 * bill} r={6} head="REPAIR BILL" amt="$100,000" />}
      <Grade id="g-fl" tint="#FFB86B" tintO={0.04} vig={0.25} />
    </Shot>
  }
  // ---------------------------------------------------------- s4: he looks at his portfolio (push in on the tree, a reason to move)
  if (part === 'look') {
    const cam = camAt(f, [[looks, 540, 960, 1], [looks + 4, 600, 1000, 1.12]], 40)
    return <Shot cam={cam}>
      <Yard f={f} id="y4" />
      <InvTree x={650} y={1420} s={1.3} k={1} f={f} />
      <Cast who={JAKE} pose={act(f, [[looks, 'lookFar', 'thinking'], [looks + 30, 'think', 'thinking']])} at={P(230, FL, H)} f={f} />
      <Grade id="g-y4" tint="#FFE08A" tintO={0.03} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s4: he sells $100,000 of it: the tree is cut, cash lands in his hands
  if (part === 'sell') {
    const chop = easeInOut(ease(f, sells, 18)), cash = pop(f, c('s4:one'), 10)
    const pose = act(f, [[sells, 'offer', 'neutral'], [c('s4:one'), 'carry', 'smiling']])
    const at = P(300, FL, H), h = handOf(pose, at)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y5" />
      <InvTree x={700} y={1420} s={1.25} k={1} f={f} cut={chop} sign={false} />
      {/* # a buyer from the market walks off with the cut tree's coins */}
      <Cast who="buyer" pose={act(f, [[sells, 'receive', 'smiling'], [sells + 20, 'carry', 'smiling'], [c('s4:worth'), 'thumbsUp', 'smiling']])} at={P(940, FL, H * 0.95)} f={f} flip />
      <Label x={740} y={560} t="SOLD" k={pop(f, sells + 10, 8)} col="#FFE1E1" ink={RED} r={-8} />
      <Cast who={JAKE} pose={pose} at={at} f={f} />
      {cash > 0 && <g transform={`translate(${h.x} ${h.y}) scale(${cash})`}><CashStack x={0} y={10} w={180} n={6} /></g>}
      <Big x={330} y={560} t="$100,000" k={pop(f, c('s4:one'), 10)} size={120} col={GREEN} />
      <Grade id="g-y5" tint="#FFE08A" tintO={0.03} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s5: problem solved: the bill gets stamped PAID, plumber fixes the pipe
  if (part === 'solved') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#FBE9CF" />
      <rect x={120} y={360} width={300} height={260} fill="#BFE6FF" stroke={INK} strokeWidth={8} /><path d="M270 360 V620 M120 490 H420" stroke={INK} strokeWidth={5} />
      <rect x={-100} y={1050} width={1280} height={60} fill="#D9D2C4" stroke={INK} strokeWidth={7} /><rect x={-100} y={1110} width={1280} height={420} fill="#E7A86A" stroke={INK} strokeWidth={7} />
      <path d="M880 700 V1050" stroke="#9AA3AE" strokeWidth={34} /><rect x={850} y={800} width={60} height={50} rx={8} fill={GOLD} stroke={INK} strokeWidth={5} />
      <rect x={-200} y={1530} width={1480} height={500} fill="#C9A27A" />
      <Cast who="worker" pose={act(f, [[s5, 'thumbsUp', 'smiling']])} at={P(880, FL, H * 0.95)} f={f} flip />
      <Cast who={JAKE} pose={act(f, [[s5, 'thumbsUp', 'smiling']])} at={P(260, FL, H)} f={f} />
      <BillPaper x={560} y={1200} s={0.8} r={-4} head="REPAIR BILL" amt="$100,000" paid={ease(f, c('s5:solved'), 8)} />
      <Grade id="g-so" tint="#FFE08A" tintO={0.03} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s6: but his investments had grown a lot (rewind: the tree glows gold)
  if (part === 'golden') {
    const glow = ease(f, grown, 14)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y6" />
      <circle cx={640} cy={1000} r={420 * glow} fill="#FFE27A" opacity={0.35} />
      <InvTree x={640} y={1420} s={1.3} k={1} f={f} />
      {[[480, 900], [800, 860], [640, 760], [560, 1040], [760, 1060]].map(([x, y], k) => <path key={k} opacity={pop(f, grown + k * 4, 8)} d={`M${x} ${y} l0 -60 l-20 20 m20 -20 l20 20`} stroke={GREEN} strokeWidth={14} strokeLinecap="round" fill="none" transform={`translate(0 ${-30 * glow})`} />)}
      <Cast who={JAKE} pose={act(f, [[s6, 'think', 'thinking'], [grown, 'pointUp', 'smiling']])} at={P(230, FL, H)} f={f} />
      <Grade id="g-y6" tint="#FFD45A" tintO={0.05} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s6: so selling means paying capital gains tax: the tax man arrives
  if (part === 'taxman') {
    const walk = easeInOut(ease(f, so6, 30))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Street id="st6" />
      <Cast who={JAKE} pose={act(f, [[so6, 'carry', 'neutral'], [tax6, 'nervous', 'worried']])} at={P(280, FL, H)} f={f} />
      <g transform={`translate(${280 + 30} ${FL - 330})`}><CashStack x={0} y={0} w={170} n={5} /></g>
      <Cast who="buyer" pose={act(f, [[so6, 'walkA', 'neutral'], [so6 + 28, 'offer', 'neutral']])} at={P(lerp(1200, 760, walk), FL, H)} f={f} flip />
      <Label x={lerp(1200, 760, walk)} y={760} t="TAX" k={pop(f, so6 + 10, 8)} col="#FFE1E1" ink={RED} />
      <Big x={540} y={480} t="CAPITAL GAINS TAX" k={pop(f, c('s6:capital'), 10)} size={96} />
      <Grade id="g-st6" tint="#FFB86B" tintO={0.04} vig={0.22} />
    </Shot>
  }
  // ---------------------------------------------------------- s7: the sold money can't grow any more: other trees keep growing, his cash stays flat
  if (part === 'frozen') {
    const g = ease(f, future, 40)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y7" lights={false} />
      <InvTree x={260} y={1420} s={0.9} k={1} f={f} cut={1} sign={false} />
      {[620, 900].map((x, i) => <InvTree key={x} x={x} y={1380} s={0.75 + 0.35 * g} k={0.6 + 0.4 * g} f={f} sign={false} />)}
      <Label x={760} y={560} t="MARKET GROWTH" k={pop(f, c('s7:market'), 8)} col="#E2F7EA" ink={GREEN} />
      <Cast who={JAKE} pose={act(f, [[s7, 'carry', 'neutral'], [c('s7:longer'), 'nervous', 'worried'], [future, 'shrug', 'worried']])} at={P(220, FL, H)} f={f} />
      <g transform={`translate(250 ${FL - 330})`}><CashStack x={0} y={0} w={170} n={5} /></g>
      <Grade id="g-y7" tint="#FFE08A" tintO={0.03} vig={0.22} />
    </Shot>
  }
  // ---------------------------------------------------------- s8-s10: the math: one big $100,000 block splits, the tax takes 20% of the profit part
  if (part === 'math' || part === 'slice') {
    const split = easeInOut(ease(f, forty, 14))
    const cutK = easeInOut(ease(f, eight, 16)), fly = easeInOut(ease(f, gone, 20))
    const LX = 230, PX = 560 + 140 * split
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#E9EEF6" />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-100 + k * 110} y={0} width={50} height={1280} fill="#DDE5F0" />)}
      <rect x={60} y={150} width={440} height={420} fill="#BFE6FF" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={80 + k * 70} y={570 - (120 + ((k * 61) % 160))} width={56} height={120 + ((k * 61) % 160)} fill="#8FB0D8" stroke={INK} strokeWidth={3} />)}
      <path d="M280 150 V570 M60 360 H500" stroke={INK} strokeWidth={6} />
      <rect x={560} y={620} width={460} height={20} fill="#B98A5A" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={580 + k * 70} y={520 - (k % 2) * 20} width={50} height={100 + (k % 2) * 20} fill={['#E5484D', '#2B5BA8', GOLD, GREEN, '#8A5CE0', '#FF8A3A'][k]} stroke={INK} strokeWidth={4} />)}
      <g transform="translate(1000 1280)"><path d="M-50 0 L-40 -110 H40 L50 0 Z" fill="#C86A3A" stroke={INK} strokeWidth={5} /><circle cx={-30} cy={-160} r={50} fill="#4FAE5C" stroke={INK} strokeWidth={5} /><circle cx={30} cy={-190} r={56} fill="#5DB86A" stroke={INK} strokeWidth={5} /></g>
      {/* # an office desk with a calculator: Jake does the sums */}
      <rect x={-100} y={1280} width={1280} height={40} fill="#B98A5A" stroke={INK} strokeWidth={7} /><rect x={-100} y={1320} width={1280} height={700} fill="#8A6040" />
      <rect x={780} y={150} width={240} height={200} rx={14} fill="#FFE1E1" stroke={INK} strokeWidth={6} /><rect x={830} y={180} width={140} height={18} rx={9} fill={INK} /><text x={900} y={300} textAnchor="middle" fill={RED} style={BB(80, 0)}>TAX</text>
      {/* # the block: base (what he paid) + profit */}
      <g transform={`translate(${split < 1 ? LX : LX} 0)`}>
        <rect x={0} y={760} width={split > 0 ? 300 : 500} height={500} rx={18} fill="#8FD49A" stroke={INK} strokeWidth={8} />
        {split > 0.3 && <text x={150} y={1050} textAnchor="middle" fill={INK} style={BB(70, 0)}>$60,000</text>}
        {split > 0.3 && <text x={150} y={1120} textAnchor="middle" fill={INK} style={BB(40, 2)}>WHAT HE PAID</text>}
      </g>
      {split <= 0 && <text x={LX + 250} y={1060} textAnchor="middle" fill={INK} style={BB(110, 0)}>$100,000</text>}
      {split > 0 && <g transform={`translate(${PX} 0)`}>
        <rect x={0} y={760} width={200} height={500} rx={18} fill={GOLD} stroke={INK} strokeWidth={8} />
        {cutK > 0 && <rect x={0} y={760} width={200} height={100} rx={18} fill={RED} stroke={INK} strokeWidth={8} transform={`translate(${fly * 140} ${-fly * 540}) scale(${1 - fly * 0.6})`} opacity={1 - fly} />}
        <text x={100} y={1060} textAnchor="middle" fill={INK} style={BB(64, 0)}>$40,000</text><text x={100} y={1120} textAnchor="middle" fill={INK} style={BB(40, 2)}>PROFIT</text>
      </g>}
       <Label x={900} y={410} t="CAPITAL GAINS" k={pop(f, c('s10:capital'), 8)} size={44} />
      <Big x={830} y={735} t="20%" k={pop(f, twenty, 8)} size={90} r={6} />
      <Big x={430} y={735} t="-$8,000" k={pop(f, eight, 10)} size={130} />
      <Cast who={JAKE} pose={act(f, [[s8, 'explain', 'neutral'], [s9, 'present', 'neutral'], [c('s9:sells'), 'pointUp', 'neutral'], [forty, 'present', 'smiling'], [twenty, 'nervous', 'worried'], [gone, 'facepalm', 'worried']])} at={P(130, FL + 40, H * 0.85)} f={f} />
      <Grade id="g-m" tint="#9AB8FF" tintO={0.03} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s11: the bigger cost is what happens next: evening, Jake alone by the stump (slow push in)
  if (part === 'next') {
    const cam = camAt(f, [[s11, 540, 980, 1], [s11 + 2, 470, 1080, 1.15]], 50)
    return <Shot cam={cam}>
      <Night id="y11" top="#3A3A7A" bot="#F4A27A" /><House x={-40} y={1240} s={1.15} wall="#6A8AB0" />
      <InvTree x={700} y={1420} s={1.2} k={1} f={f} cut={1} sign={false} />
      <Cast who={JAKE} pose={act(f, [[s11, 'think', 'worried'], [c('s11:happens'), 'lookFar', 'worried']])} at={P(420, FL, H)} f={f} />
      <Grade id="g-y11" tint="#5A4AA8" tintO={0.06} vig={0.35} />
    </Shot>
  }
  // ---------------------------------------------------------- s12: if it had stayed invested: a ghost tree grows over ten years, the counter climbs to $216,000 (pull out reveal)
  if (part === 'ghost') {
    const g = easeInOut(ease(f, grown12, Math.max(40, ten - grown12 + 20)))
    const v = 100000 * Math.pow(1.08, 10 * g)
    const yr = Math.round(10 * g)
    const cam = camAt(f, [[s12, 540, 1000, 1.1], [grown12, 540, 960, 1]], 40)
    return <Shot cam={cam}>
      <Night id="y12" />
      <InvTree x={640} y={1420} s={0.6 + 0.9 * g} k={0.3 + 0.7 * g} f={f} sign={false} ghost />
      <Label x={640} y={1500} t="IF HE HADN'T SOLD" k={pop(f, c('s12:invested'), 8)} col="#E6E0FF" size={40} r={0} />
      <InvTree x={640} y={1420} s={1} k={1} f={f} cut={1} sign={false} />
      <Big x={540} y={420} t={money(Math.round(v / 1000) * 1000)} k={pop(f, s12, 8)} size={150} col={f >= two ? GREEN : GOLD} />
      <Label x={250} y={640} t="8% A YEAR" k={pop(f, earned, 8)} col="#E2F7EA" ink={GREEN} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={420 + k * 90} cy={1000 - ((f - c('s12:return') + k * 9) % 40) * 6} r={20} fill={GOLD} stroke={INK} strokeWidth={4} opacity={f > c('s12:return') && f < two ? 0.9 : 0} />)}
      <Sparkle2 x={640} y={900} k={pop(f, c('s12:sixteen'), 10)} />
      {f >= grown12 && <Calendar x={860} y={680} t={String(Math.max(1, yr))} s={0.8} head="YEARS" />}
      <Cast who={JAKE} pose={act(f, [[s12, 'lookFar', 'thinking'], [c('s12:invested'), 'pointUp', 'thinking'], [c('s12:average'), 'think', 'thinking'], [two, 'shock', 'shocked']])} at={P(200, FL, H)} f={f} />
      <Grade id="g-y12" tint="#7A6AE0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // ---------------------------------------------------------- s13: he misses more than $115,000 of growth
  if (part === 'missed') {
    // # natural-pace re-voice 2026-12-12: the ghost tree starts drifting on 'thousand' (no still gap), finishes on 'miss'
    const fade = ease(f, c('s13:thousand'), 20) * 0.35 + ease(f, miss, 20) * 0.65
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Night id="y13" />
      <g opacity={1 - fade * 0.7} transform={`translate(${fade * 200} ${-fade * 60})`}><InvTree x={700} y={1420} s={1.5} k={1} f={f} sign={false} ghost /></g>
      <Big x={540} y={460} t="$115,000+" k={pop(f, c('s13:one'), 10)} size={160} sub="MISSED GROWTH" />
      <Cast who={JAKE} pose={act(f, [[s13, 'despair', 'worried'], [c('s13:potential'), 'emptyPockets', 'worried'], [miss, 'facepalm', 'worried']])} at={P(260, FL, H)} f={f} />
      <Grade id="g-y13" tint="#7A6AE0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // ---------------------------------------------------------- s14: opportunity cost: Jake sits on his stump
  if (part === 'stump') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y14" lights={false} />
      <InvTree x={540} y={1440} s={1.6} k={1} f={f} cut={1} sign={false} />
      <Cast who={JAKE} pose={act(f, [[s14, 'slump', 'worried'], [c('s14:selling'), 'despair', 'worried']])} at={P(330, FL, H)} f={f} />
      <Label x={540} y={620} t="OPPORTUNITY COST" k={pop(f, opportunity, 10)} col="#FFE1E1" ink={RED} size={64} />
      <Grade id="g-y14" tint="#A8B8D8" tintO={0.06} vig={0.25} />
    </Shot>
  }
  // ---------------------------------------------------------- s15: Michael in his own yard, a different approach
  if (part === 'mike') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y15" wall="#F2C6A0" />
      <InvTree x={680} y={1420} s={1.35} k={1} f={f} />
      <Cast who={MIKE} pose={act(f, [[s15, 'present', 'smiling'], [c('s15:chooses'), 'confident', 'smiling']])} at={P(250, FL, H)} f={f} />
      <Label x={250} y={720} t="MICHAEL" k={pop(f, s15, 8)} col="#FFF2CC" />
      <Grade id="g-y15" tint="#FFD08A" tintO={0.04} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s16: he doesn't sell: a buyer offers cash, Michael says no
  if (part === 'nosell') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y16" wall="#F2C6A0" />
      <InvTree x={540} y={1400} s={1.1} k={1} f={f} sign={false} />
      <Cast who="buyer" pose={act(f, [[s16, 'offer', 'smiling']])} at={P(870, FL, H * 0.95)} f={f} flip />
      <g transform={`translate(690 ${FL - 380})`}><CashStack x={0} y={0} w={150} n={4} /></g>
      <Cast who={MIKE} pose={act(f, [[s16, 'stop', 'neutral']])} at={P(220, FL, H)} f={f} />
      <Label x={830} y={700} t="SELL?" k={pop(f, s16, 8)} />
      <g transform="translate(830 700)"><XMark x={0} y={0} s={1} k={pop(f, sell16, 8)} /></g>
      <Grade id="g-y16" tint="#FFD08A" tintO={0.04} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s17: he calls his bank (split: Michael on the phone / the banker)
  if (part === 'call') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#F6EEDC" />
      <Panel id="pc1" y={150} h={700}>
        <Yard f={f} id="y17" wall="#F2C6A0" lights={false} />
        <g transform="translate(0 -560)"><Cast who={MIKE} pose={act(f, [[s17, 'phone', 'smiling']])} at={P(360, 1300, 1)} f={f} />
          {(() => { const h = handOf(act(f, [[s17, 'phone', 'smiling']]), P(360, 1300, 1)); return <rect x={h.x - 16} y={h.y - 50} width={32} height={64} rx={8} fill="#10131C" stroke={INK} strokeWidth={4} /> })()}</g>
        <g transform="translate(0 -560)"><InvTree x={760} y={1300} s={0.9} k={1} f={f} sign={false} /></g>
      </Panel>
      <Panel id="pc2" y={900} h={650}>
        <rect x={0} y={900} width={1080} height={650} fill="#E8E1D2" />
        {[200, 880].map((x) => <rect key={x} x={x - 40} y={900} width={80} height={650} fill="#F2ECDF" stroke={INK} strokeWidth={5} />)}
        <rect x={360} y={960} width={360} height={180} rx={16} fill="#C9A36A" stroke={INK} strokeWidth={6} /><text x={540} y={1080} textAnchor="middle" fill="#FFFFFF" style={BB(90, 6)}>BANK</text>
        <Cast who="buyer" pose={act(f, [[c('s17:bank'), 'phone', 'smiling']])} at={P(540, 1700, 1)} f={f} />
        <rect x={40} y={1420} width={1000} height={130} fill="#8A6040" stroke={INK} strokeWidth={6} />
      </Panel>
      {[0, 1, 2].map((i) => <path key={i} opacity={pop(f, s17 + i * 5, 6)} d={`M${520 + i * 20} ${860 - i * 6} q20 20 0 40`} stroke={GOLD} strokeWidth={8} fill="none" />)}
    </Shot>
  }
  // ---------------------------------------------------------- s17: his assets as collateral: a padlock + chain on the tree (it stays planted)
  if (part === 'lock') {
    const lk = ease(f, collateral, 12)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y17b" wall="#F2C6A0" />
      <InvTree x={600} y={1430} s={1.4} k={1} f={f} lock={lk} />
      <Cast who={MIKE} pose={act(f, [[uses, 'present', 'smiling'], [collateral, 'thumbsUp', 'smiling']])} at={P(220, FL, H)} f={f} />
      <Label x={600} y={560} t="COLLATERAL" k={pop(f, collateral, 10)} col="#FFF2CC" />
      <Grade id="g-y17b" tint="#FFD08A" tintO={0.04} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s17: a $100,000 loan: the loan paper, signed
  if (part === 'paper') {
    const sign = ease(f, loan, 20)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#E8E1D2" />
      {[150, 930].map((x) => <rect key={x} x={x - 50} y={0} width={100} height={1300} fill="#F2ECDF" stroke={INK} strokeWidth={6} />)}
      <rect x={-100} y={1240} width={1280} height={60} fill="#5A3A2A" stroke={INK} strokeWidth={7} /><rect x={-100} y={1300} width={1280} height={800} fill="#7A5038" />
      <g transform="translate(540 900) rotate(-3)">
        <rect x={-260} y={-330} width={520} height={600} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <text y={-250} textAnchor="middle" fill={INK} style={BB(70, 3)}>LOAN</text>
        <text y={-120} textAnchor="middle" fill={GREEN} style={BB(130, 0)}>$100,000</text>
        {[0, 1, 2].map((i) => <rect key={i} x={-200} y={-40 + i * 50} width={i === 2 ? 240 : 400} height={18} rx={9} fill="#D8DEE6" />)}
        <path d={`M-180 200 ${Array.from({ length: Math.floor(12 * sign) }, (_, i) => `q15 ${i % 2 ? 30 : -30} 30 0`).join(' ')}`} stroke="#1E3C7A" strokeWidth={7} fill="none" />
        <line x1={-200} y1={230} x2={200} y2={230} stroke={INK} strokeWidth={4} />
      </g>
      <BigHand x={540 - 180 + 360 * sign} y={1180} rot={-20} s={0.8} sleeve={['#1E3C7A', '#142A5A']} />
      <Grade id="g-pp" tint="#FFD08A" tintO={0.03} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s18: the bank gives him the money: banker slides a sack across the counter
  if (part === 'counter') {
    const slide = easeOut(ease(f, gives, 16))
    const pose = act(f, [[s18, 'idle', 'smiling'], [gives + 10, 'carry', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#E8E1D2" />
      <circle cx={540} cy={640} r={250} fill="#C9CED6" stroke={INK} strokeWidth={10} /><circle cx={540} cy={640} r={190} fill="#AEB5C0" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={530} y={420} width={20} height={70} fill="#8A919C" transform={`rotate(${k * 45} 540 640)`} />)}
      {[120, 960].map((x) => <rect key={x} x={x - 50} y={0} width={100} height={1300} fill="#F2ECDF" stroke={INK} strokeWidth={6} />)}
      <Cast who="buyer" pose={act(f, [[s18, 'offer', 'smiling']])} at={P(760, 1300, 1)} f={f} flip />
      <rect x={-100} y={1150} width={1280} height={60} fill="#5A3A2A" stroke={INK} strokeWidth={7} /><rect x={-100} y={1210} width={1280} height={900} fill="#7A5038" />
      <Sack x={lerp(700, 360, slide)} y={1160} s={0.75} t="$100K" />
      <Cast who={MIKE} pose={pose} at={P(260, FL + 40, H)} f={f} />
      <Grade id="g-ct" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  // ---------------------------------------------------------- s19: his investments stay and keep growing (counter climbs)
  if (part === 'stillgrow') {
    const g = easeInOut(ease(f, grow19, 50))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y19" wall="#F2C6A0" />
      <InvTree x={540} y={1430} s={1.2 + 0.35 * g} k={1} f={f} lock={1} />
      {[[380, 860], [700, 820], [540, 700]].map(([x, y], k) => <path key={k} opacity={pop(f, grow19 + k * 5, 8)} d={`M${x} ${y} l0 -60 l-20 20 m20 -20 l20 20`} stroke={GREEN} strokeWidth={14} strokeLinecap="round" fill="none" />)}
      <Label x={540} y={540} t="STILL GROWING" k={pop(f, c('s19:continuing'), 10)} col="#E2F7EA" ink={GREEN} />
      <Grade id="g-y19" tint="#FFE08A" tintO={0.04} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s19: while he uses the borrowed cash: he pays his repair bill
  if (part === 'spend') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Street id="st19" />
      <Passers f={f} list={traffic(while19, 9, { n: 3, y: 1360, s: 0.55 })} />
      <Cast who="worker" pose={act(f, [[while19, 'receive', 'smiling'], [cash19, 'thumbsUp', 'smiling']])} at={P(800, FL, H * 0.95)} f={f} flip />
      <Cast who={MIKE} pose={act(f, [[while19, 'offer', 'smiling']])} at={P(300, FL, H)} f={f} />
      <Sack x={lerp(470, 640, ease(f, cash19, 14))} y={FL - 330} s={0.55} t="$" />
      <BillPaper x={800} y={640} s={0.6} r={5} head="BILL" amt="PAID" paid={ease(f, cash19 + 6, 8)} />
      <Grade id="g-st19" tint="#FFD08A" tintO={0.03} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s20: rich people do this on purpose: a row of rich neighbours, each tree padlocked, each with a loan sack
  if (part === 'richrow') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Sky id="y20" /><Sun x={900} y={220} /><Cloud x={240} y={300} />
      <Lawn y={1100} />
      {[180, 540, 900].map((x, i) => <g key={x}>
        <InvTree x={x} y={1180} s={0.75} k={1} f={f} lock={1} sign={false} />
        <Cast who={['investor', 'investorF', 'buyer'][i]} pose={act(f + i * 9, [[s20 + i * 6, 'confident', 'smiling']])} at={P(x + 60, FL, 0.85)} f={f} seed={i + 4} />
        <Sack x={x - 90} y={FL} s={0.5} t="LOAN" />
      </g>)}
      <Label x={540} y={560} t="DEBT ON PURPOSE" k={pop(f, c('s20:strategically'), 10)} col="#FFF2CC" size={64} />
      <Grade id="g-y20" tint="#FFD08A" tintO={0.04} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s21: BUY, BORROW, DIE — three panels in turn (like the ref's calendar panels)
  if (part === 'bbd') {
    const P1 = pop(f, buy, 8), P2 = pop(f, borrow, 8), P3 = pop(f, die, 8)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#FFF6E6" />
      {Array.from({ length: 14 }, (_, k) => <rect key={k} x={-100 + k * 100} y={0} width={46} height={2200} fill="#FBEBD0" />)}
      <text x={540} y={300} textAnchor="middle" fill={INK} stroke="#FFFFFF" strokeWidth={10} paintOrder="stroke" style={BB(80, 2)}>A STRATEGY KNOWN AS</text>
      {[0, 1, 2].map((i) => { const y = [400, 820, 1240][i]; return <g key={`b${i}`}>
        <defs><clipPath id={`bp${i}`}><rect x={60} y={y} width={960} height={380} rx={30} /></clipPath></defs>
        <g clipPath={`url(#bp${i})`}><rect x={60} y={y} width={960} height={380} fill={['#BFE6FF', '#CFE0FF', '#D8CCEF'][i]} />
          <Cloud x={300} y={y + 90} s={0.5} /><Cloud x={700} y={y + 70} s={0.4} />
          <rect x={60} y={y + 290} width={960} height={90} fill={GRASS} /><Fence y={y + 300} c="#FFFFFF" /></g>
        <rect x={60} y={y} width={960} height={380} rx={30} fill="none" stroke={INK} strokeWidth={8} /></g> })}
      {[[P1, 'BUY', 400], [P2, 'BORROW', 820], [P3, 'DIE', 1240]].map(([k, t, y], i) => (k as number) > 0 && <g key={i} opacity={Math.min(1, k as number)} transform={`translate(0 ${(1 - Math.min(1, k as number)) * 60})`}>
        <text x={110} y={(y as number) + 230} fill={[GREEN, '#2B5BA8', '#6A4A9A'][i]} stroke="#FFFFFF" strokeWidth={10} paintOrder="stroke" style={BB(150, 2)}>{t as string}</text>
        {i === 0 && <InvTree x={820} y={(y as number) + 350} s={0.5} k={1} f={f} sign={false} />}
        {i === 1 && <g><Sack x={760} y={(y as number) + 330} s={0.6} t="LOAN" /><g transform={`translate(910 ${(y as number) + 330})`}><InvTree x={0} y={0} s={0.35} k={1} f={f} lock={1} sign={false} /></g></g>}
        {i === 2 && <g><path d={`M720 ${(y as number) + 340} V${(y as number) + 170} Q720 ${(y as number) + 90} 800 ${(y as number) + 90} Q880 ${(y as number) + 90} 880 ${(y as number) + 170} V${(y as number) + 340} Z`} fill="#B8BEC8" stroke={INK} strokeWidth={6} />
          <text x={800} y={(y as number) + 220} textAnchor="middle" fill={INK} style={BB(52, 2)}>R.I.P.</text><InvTree x={960} y={(y as number) + 340} s={0.32} k={1} f={f} sign={false} /></g>}
      </g>)}
    </Shot>
  }
  // ---------------------------------------------------------- s22: the heirs inherit the tree; its tag flips to a NEW TAX BASIS
  if (part === 'heirs') {
    const flip = ease(f, basis, 10)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y22" wall="#F2C6A0" />
      <InvTree x={620} y={1420} s={1.25} k={1} f={f} sign={false} />
      <g transform="translate(150 640)"><rect x={-90} y={-110} width={180} height={220} rx={10} fill="#C98A4A" stroke={INK} strokeWidth={7} /><rect x={-70} y={-90} width={140} height={180} fill="#E8DCC8" />
        <circle cx={0} cy={-20} r={36} fill="#8A6A5A" /><rect x={-46} y={20} width={92} height={60} rx={20} fill="#1E3C7A" /></g>
      {[[260, 'investorF', 'smiling'], [430, 'roomie', 'smiling'], [900, 'coder', 'smiling']].map(([x, w, e], i) => <Cast key={i} who={w as string} pose={act(f, [[heirs + i * 5, 'present', e as any], [c('s22:favorable') + i * 4, i === 1 ? 'celebrate' : 'thumbsUp', e as any]])} at={P(x as number, FL, 0.95)} f={f} seed={i + 7} flip={i === 2} />)}
      <Label x={430} y={500} t="HEIRS" k={pop(f, heirs, 8)} col="#FFF2CC" />
      <g transform="translate(760 330)">
        <g opacity={1 - flip} transform={`scale(${1 - flip * 0.3})`}><Label x={0} y={0} t="OLD TAX BASIS" k={pop(f, inherited, 8)} col="#FFFFFF" size={50} /></g>
        <g opacity={flip} transform={`scale(${0.7 + 0.3 * flip})`}><Label x={0} y={0} t="NEW TAX BASIS" k={flip} col="#E2F7EA" ink={GREEN} size={56} /></g>
      </g>
      <Grade id="g-y22" tint="#FFD08A" tintO={0.04} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s23: split screen: Jake's stump + cash (top) vs Michael's growing locked tree + loan (bottom)
  if (part === 'splitJake' || part === 'splitBoth') {
    const both = part === 'splitBoth'
    const g = ease(f, c('s23:keeps'), 40)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#F6EEDC" />
      <Panel id="sp1" y={130} h={700}>
        <g transform="translate(0 -580)"><Yard f={f} id="ys1" lights={false} />
          <InvTree x={700} y={1360} s={1} k={1} f={f} cut={1} sign={false} />
          <Cast who={JAKE} pose={act(f, [[s23, 'carry', 'neutral'], [c('s23:growth'), 'emptyPockets', 'worried'], [c('s23:cash'), 'shrug', 'worried']])} at={P(330, 1400, 1)} f={f} />
          <g transform="translate(345 1120)"><CashStack x={0} y={0} w={140} n={4} /></g></g>
        <Label x={850} y={230} t="JAKE: SOLD" k={pop(f, s23, 8)} col="#FFE1E1" ink={RED} size={46} />
      </Panel>
      <Panel id="sp2" y={880} h={700}>
        <g opacity={both ? 1 : 0.25}><g transform="translate(0 170)"><Yard f={f} id="ys2" wall="#F2C6A0" lights={false} />
          <InvTree x={700} y={1360} s={0.95 + 0.25 * g} k={1} f={f} lock={1} sign={false} />
          <Cast who={MIKE} pose={act(f, [[michael23, 'confident', 'smiling'], [c('s23:working'), 'thumbsUp', 'smiling']])} at={P(330, 1400, 1)} f={f} />
          <Sack x={470} y={1400} s={0.5} t="LOAN" /></g></g>
        {both && <Label x={830} y={980} t="MICHAEL: BORROWED" k={pop(f, michael23, 8)} col="#E2F7EA" ink={GREEN} size={44} />}
      </Panel>
    </Shot>
  }
  // ---------------------------------------------------------- s24: building wealth: Michael stacks gold bricks into a tower
  // ---------------------------------------------------------- s26: CTA scene (owner 2026-12-10 "we will need CTA scene"):
  // # Jake + Michael wave in the yard beside a giant phone; a hand taps FOLLOW, it turns to FOLLOWING, coins + hearts pop out
  if (part === 'cta') {
    const tap = c('s26:financial') - 2, k = pop(f, s26, 10), done = f >= tap + 4
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y26" />
      {[[150, 0.5], [930, 0.55]].map(([x, sc], i) => <InvTree key={i} x={x} y={1330} s={sc} k={1} f={f} lock={1} sign={false} />)}
      <g transform={`translate(540 820) scale(${0.5 + 0.3 * k})`} opacity={Math.min(1, k * 1.5)}>
        <rect x={-230} y={-420} width={460} height={840} rx={60} fill="#10131C" stroke={INK} strokeWidth={8} />
        <rect x={-205} y={-380} width={410} height={760} rx={36} fill="#FFFFFF" />
        <rect x={-205} y={-380} width={410} height={230} rx={36} fill="#5FB8EE" />
        <circle cx={0} cy={-150} r={90} fill="#1E3C7A" stroke="#FFFFFF" strokeWidth={10} />
        <text x={0} y={-118} textAnchor="middle" fill={GOLD} style={BB(100, 0)}>$</text>
        <text x={0} y={-10} textAnchor="middle" fill={INK} style={BB(52, 1)}>CAPITALCODE</text>
        {[0, 1, 2].map((r) => <rect key={r} x={-160 + r * 110} y={40} width={100} height={120} rx={12} fill={['#BFE6FF', '#DFF3E4', '#FFE9B0'][r]} stroke={INK} strokeWidth={4} />)}
        <g transform={`scale(${f >= tap && f < tap + 6 ? 0.92 : 1})`}>
          <rect x={-170} y={210} width={340} height={110} rx={55} fill={done ? '#8A92A8' : RED} stroke={INK} strokeWidth={6} />
          <text x={0} y={285} textAnchor="middle" fill="#FFFFFF" style={BB(64, 2)}>{done ? 'FOLLOWING ✓' : 'FOLLOW'}</text>
        </g>
      </g>
      {done && Array.from({ length: 8 }, (_, i) => { const t = Math.min(1, (f - tap) / 30), a = -Math.PI / 2 + (i - 3.5) * 0.35
        return <g key={i} opacity={1 - t * 0.7} transform={`translate(${540 + Math.cos(a) * 380 * t} ${1050 + Math.sin(a) * 420 * t})`}>
          {i % 2 ? <circle r={24} fill={GOLD} stroke={INK} strokeWidth={4} /> : <path d="M0 14 C-30 -8 -18 -30 0 -16 C18 -30 30 -8 0 14 Z" fill="#FF5A7A" stroke={INK} strokeWidth={4} />}</g> })}
      <g transform={`translate(0 ${(1 - easeInOut(ease(f, s26 + 4, 10))) * 500})`}><BigHand x={580} y={1150} rot={-15} s={0.6} sleeve={['#2B7BD8', '#1E5BA8']} /></g>
      <Cast who={MIKE} pose={act(f, [[s26, 'waveA', 'smiling']])} at={P(130, FL, H)} f={f} />
      <Cast who={JAKE} pose={act(f, [[s26, 'waveB', 'smiling'], [tap + 4, 'celebrate', 'smiling']])} at={P(925, FL, H)} f={f} />
      <Grade id="g-y26" tint="#FFE08A" tintO={0.03} vig={0.16} />
    </Shot>
  }
  if (part === 'buildw') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Yard f={f} id="y24" />
      <ellipse cx={690} cy={FL + 4} rx={420} ry={34} fill="#00000022" />
      <CashPile x={690} y={FL} n={Math.min(19, (f - s24) / 3 + 1)} />
      <Cast who={MIKE} pose={act(f, [[s24, 'carry', 'smiling'], [s24 + 20, 'present', 'smiling']])} at={P(190, FL, H)} f={f} />
      <Label x={690} y={760} t="BUILD WEALTH" k={pop(f, c('s24:wealth'), 8)} col="#FFF2CC" />
      <Grade id="g-y24" tint="#FFE08A" tintO={0.03} vig={0.18} />
    </Shot>
  }
  // ---------------------------------------------------------- s25: use it to make more: the tower sprouts more towers and trees, big pull-out
  const g = easeInOut(ease(f, generate, 40))
  const cam = camAt(f, [[s25, 540, 1100, 1.15], [generate, 540, 960, 1]], 50)
  return <Shot cam={cam}>
    <Yard f={f} id="y25" />
    {[[200, 0.7], [880, 0.75], [380, 0.55], [720, 0.6]].map(([x, s], i) => <InvTree key={i} x={x} y={1330} s={s * g} k={g} f={f} lock={1} sign={false} />)}
    <ellipse cx={660} cy={FL + 4} rx={460} ry={34} fill="#00000022" />
    <CashPile x={660} y={FL} n={19 + 9 * g} levels={[5, 5, 4, 4, 3, 3, 2, 1, 1]} sc={1.35} />
    <Cast who={MIKE} pose={act(f, [[s25, 'present', 'smiling'], [generate, 'celebrate', 'smiling']])} at={P(210, FL, H)} f={f} />
    <Big x={540} y={460} t="MORE WEALTH" k={pop(f, c('s25:more'), 10)} size={130} col={GREEN} />
    <Grade id="g-y25" tint="#FFD08A" tintO={0.04} vig={0.18} />
  </Shot>
}

export const BBD1210 = [
  makePiece('bbd-main', 'Why rich people borrow instead of selling (owner script, Jake vs Michael): debt balls dragged uphill vs a rich man catching a LOAN sack and towers rising; Jake and Michael on a street both needing $100,000; Jake grows an INVESTMENTS money tree over 15 years; a burst kitchen pipe and a $100,000 repair bill; he cuts and sells the tree for $100,000 cash; PAID; the tree had grown gold; the TAX man walks up; other trees keep growing while his cash stays flat; the $100,000 block splits into $60,000 paid + $40,000 profit and 20% (-$8,000) flies to TAX; dusk by the stump; a ghost tree grows over ten years to $216,000; $115,000+ MISSED GROWTH; OPPORTUNITY COST; Michael in his yard says no to a buyer, phones his bank (split screen), padlocks his tree as COLLATERAL, signs a $100,000 LOAN, gets the sack at the bank counter, the locked tree keeps growing while he pays his bill; rich neighbours with locked trees and loan sacks; BUY / BORROW / DIE panels; heirs and NEW TAX BASIS; Jake vs Michael split screen; Michael stacks gold bricks; more trees grow around the tower: MORE WEALTH',
    { canvas: 'tall', mood: 'light', Component: Bbd,
      beats: [...beat('s1', ['', 'years', 'rich', 'build']), ...beat('s2', ['', 'michael', 'need']), ...beat('s3', ['', 'fifteen', 'saving']),
        ...beat('s4', ['', 'unexpected', 'expense', 'comes', 'looks', 'sells', 'one', 'worth']), ...beat('s5', ['', 'solved']),
        ...beat('s6', ['', 'grown', 'so', 'capital', 'tax']), ...beat('s7', ['', 'money', 'longer', 'future', 'market']), ...beat('s8', ['']),
        ...beat('s9', ['', 'sells', 'forty']), ...beat('s10', ['', 'capital', 'twenty', 'eight', 'gone']), ...beat('s11', ['', 'happens']),
        ...beat('s12', ['', 'invested', 'earned', 'average', 'return', 'grown', 'two', 'sixteen', 'ten']), ...beat('s13', ['', 'one', 'thousand', 'potential', 'miss']), ...beat('s14', ['', 'opportunity', 'selling']),
        ...beat('s15', ['', 'chooses']), ...beat('s16', ['', 'sell']), ...beat('s17', ['', 'bank', 'uses', 'collateral', 'loan']),
        ...beat('s18', ['', 'gives']), ...beat('s19', ['', 'continuing', 'grow', 'while', 'cash']), ...beat('s20', ['', 'strategically']),
        ...beat('s21', ['', 'buy', 'borrow', 'die']), ...beat('s22', ['', 'heirs', 'favorable', 'inherited', 'basis']),
        ...beat('s23', ['', 'growth', 'cash', 'michael', 'keeps', 'working']), ...beat('s24', ['', 'wealth']), ...beat('s25', ['', 'generate', 'more']), ...beat('s26', ['', 'financial'])],
      scenes: [S('s1', 'debt hill', ['uphill road', 'people dragging DEBT balls', 'years calendar']),
        S('s1:rich', 'bank front', ['bank columns', 'rich man', 'LOAN sack']),
        S('s1:build', 'towers rise', ['towers growing', 'LOAN sack', 'dollar signs']),
        S('s2', 'street', ['houses', 'Jake', 'Michael', '$100,000 bubbles']),
        S('s3', 'backyard', ['house', 'fence', 'string lights', 'money tree', 'years calendar']),
        S('s4', 'kitchen flood', ['kitchen', 'burst pipe', 'water', '$100,000 repair bill']),
        S('s4:looks', 'backyard tree', ['house', 'fence', 'string lights', 'INVESTMENTS tree', 'Jake']),
        S('s4:sells', 'selling', ['tree cut', 'buyer', 'SOLD', '$100,000 cash']),
        S('s5', 'kitchen fixed', ['kitchen', 'fixed pipe', 'plumber', 'Jake', 'bill PAID']),
        S('s6:so', 'tax man', ['street', 'TAX man', 'CAPITAL GAINS TAX']),
        S('s7', 'flat cash', ['stump', 'growing trees', 'cash stack']),
        S('s8', 'the math', ['desk', '$100,000 block', '$60,000 / $40,000', 'TAX box', '-$8,000']),
        S('s11', 'dusk', ['house at dusk', 'fence', 'stump', 'Jake thinking']),
        S('s12', 'ghost growth', ['ghost tree', '$216,000 counter', 'years', '8% A YEAR']),
        S('s13', 'missed', ['night lawn', 'ghost tree drifting away', 'Jake', '$115,000+ MISSED GROWTH']),
        S('s15', 'Michael yard', ['house', 'fence', 'string lights', 'Michael', 'INVESTMENTS tree']),
        S('s17', 'phone call', ['split screen', 'phone', 'BANK']),
        S('s17:uses', 'collateral', ['padlock', 'chain', 'COLLATERAL']),
        S('s17:loan', 'loan paper', ['bank columns', 'desk', '$100,000 LOAN', 'signing hand']),
        S('s18', 'bank counter', ['vault', 'banker', 'sack']),
        S('s19', 'still growing', ['house', 'fence', 'locked tree growing', 'growth arrows', 'STILL GROWING']),
        S('s19:while', 'paying', ['street', 'Michael pays', 'PAID']),
        S('s20', 'rich row', ['three rich neighbours', 'locked trees', 'loan sacks']),
        S('s21', 'buy borrow die', ['BUY', 'BORROW', 'DIE panels']),
        S('s22', 'heirs', ['portrait', 'heirs', 'NEW TAX BASIS']),
        S('s23', 'split compare', ['two yards', 'Jake stump + cash', 'Michael locked tree + loan', 'labels']),
        S('s24', 'build', ['sky + sun', 'lawn', 'gold brick tower', 'Michael']),
        S('s25', 'more wealth', ['more trees', 'cash pile', 'MORE WEALTH']),
        S('s26', 'follow', ['giant phone FOLLOW button', 'Michael waving', 'Jake waving', 'coins and hearts'])],
      // # owner 2026-12-10 "add some sound effects": one sound on each real story hit, never on every cut
      sfx: [['s1:rich', 'cash', 0.7], ['s1:build', 'riser', 0.5], ['s2:need', 'pop', 0.6], ['s3:saving', 'coin', 0.7],
        ['s4:expense', 'crack', 0.8], ['s4:sells', 'cash', 0.8], ['s5:solved', 'ding', 0.7], ['s6:tax', 'thud', 0.7],
        ['s10:eight', 'impact', 0.6], ['s10:gone', 'swish', 0.6], ['s12:invested', 'riser', 0.45], ['s12:sixteen', 'chime', 0.7],
        ['s13:miss', 'thud', 0.7], ['s14:opportunity', 'pop', 0.6], ['s16:sell', 'crack', 0.5], ['s17:bank', 'click', 0.7],
        ['s17:collateral', 'thump', 0.7], ['s17:loan', 'cash', 0.8], ['s19:cash', 'coin', 0.7], ['s21:buy', 'pop', 0.7],
        ['s21:borrow', 'pop', 0.7], ['s21:die', 'pop', 0.7], ['s22:basis', 'ding', 0.7], ['s24:wealth', 'flutter', 0.7],
        ['s25:generate', 'cash', 0.8], ['s25:more', 'chime', 0.7], ['s26', 'whoosh', 0.5], ['s26:financial', 'click', 0.8]] }),
]
