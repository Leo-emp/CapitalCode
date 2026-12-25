// ============================================================
// POST — "Why your hotel room costs more than it said" (fresh topic, 2026-12-04).
// Fresh art direction: a resort-sunset palette (pool turquoise, flamingo pink,
// sand cream, deep sea-teal ink), every set drawn here for this post.
// Story: you book a $99 room → check-out shows a $45 resort fee every night →
// it "covers" a pool, gym and wi-fi you can't refuse → why: the small number
// wins the price sort ($99 + $45 = $144 beats nobody; the honest $135 was
// cheaper) → twist: since May 12, 2025 the FTC says the total comes first →
// takeaway: compare the total for the whole stay.
// Sourced (temp/posts/<id>/facts.json): FTC fees rule FAQ (May 12, 2025),
// Las Vegas Review-Journal Mar 2025 (Strip fees $44 to nearly $57 a night).
// Room prices, the $45 fee and the $135 hotel are marked examples.
// ============================================================
import React from 'react'
import { getPose } from '../rig/pose'
import { act, Cast, Grade, handOf, LightPool, type At } from '../diorama/story/kit'
import { makePost } from './registry'

const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })
const F = 200
const pose = (p: string, face: string) => act(F, [[0, p, face as never]])
const FEET = 1830
// # resort sunset palette
const INK = '#14324A', POOL = '#2EC4C6', POOL_D = '#1A8FA0', PINK = '#FF5C8A', PINK_L = '#FFB3C7', SAND = '#FFE8C7', SUNG = '#FFC857', AQUA = '#5EE6E0'
const BB = '"Bebas Neue"', IN = '"Inter"'

// ------------------------------------------------------------ shared props
const Grad: React.FC<{ id: string; a: string; b: string; y0?: number; h?: number }> = ({ id, a, b, y0 = 0, h = 1920 }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient></defs>
    <rect x={0} y={y0} width={1080} height={h} fill={`url(#${id})`} /></g>
)
const Planks: React.FC<{ y: number; a?: string; b?: string }> = ({ y, a = '#9A6A48', b = '#7E5236' }) => (
  <g><rect x={0} y={y} width={1080} height={1920 - y} fill={a} />
    {Array.from({ length: 8 }, (_, r) => <g key={r}><rect x={0} y={y + r * 60} width={1080} height={3} fill={b} />
      {Array.from({ length: 5 }, (_, c) => <rect key={c} x={((c * 260 + r * 130) % 1300) - 60} y={y + r * 60} width={3} height={60} fill={b} />)}</g>)}</g>
)
const Palm: React.FC<{ x: number; y: number; s?: number; lean?: number }> = ({ x, y, s = 1, lean = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-14 0 C${-10 + lean} -200 ${lean * 3} -380 ${lean * 5} -520 L${lean * 5 + 18} -520 C${lean * 3 + 18} -380 ${8 + lean} -200 14 0 Z`} fill="#8A5A3A" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-14 + lean * (k / 9) * 4} y={-50 - k * 52} width={28 + 0} height={6} fill="#6A4028" opacity={0.6} />)}
    {[-150, -105, -60, -15, 30, 75, 120].map((r) => <path key={r} transform={`translate(${lean * 5 + 9} -520) rotate(${r})`} d="M0 0 C40 -30 120 -30 180 10 C120 -6 50 0 0 8 Z" fill="#2E9A5E" stroke={INK} strokeWidth={3} />)}
    <circle cx={lean * 5 + 2} cy={-512} r={12} fill="#6A4028" /><circle cx={lean * 5 + 20} cy={-508} r={12} fill="#6A4028" />
  </g>
)
const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-50, -25, 0, 25, 50].map((r) => <ellipse key={r} cx={0} cy={-110} rx={22} ry={70} fill={r % 50 === 0 ? '#3FA06A' : '#2E8A58'} stroke={INK} strokeWidth={3} transform={`rotate(${r} 0 -40)`} />)}
    <path d="M-48 -40 L48 -40 L38 40 L-38 40 Z" fill={PINK} stroke={INK} strokeWidth={4} /><rect x={-52} y={-48} width={104} height={14} rx={4} fill="#FF86A6" stroke={INK} strokeWidth={3} />
  </g>
)
// # a phone gripped in the hand point (screen glows)
const HeldPhone: React.FC<{ p: string; at: At; r?: number }> = ({ p, at, r = -8 }) => {
  const h = handOf(getPose(p as never), at)
  return (
    <g transform={`translate(${h.x + 6} ${h.y - 34}) rotate(${r})`}>
      <rect x={-34} y={-62} width={68} height={124} rx={12} fill={INK} />
      <rect x={-28} y={-52} width={56} height={100} rx={6} fill={AQUA} /><rect x={-22} y={-44} width={44} height={30} rx={4} fill="#FFFFFF" opacity={0.8} />
      <rect x={-22} y={-6} width={30} height={8} rx={3} fill={INK} opacity={0.5} /><rect x={-22} y={10} width={40} height={14} rx={4} fill={PINK} />
    </g>
  )
}
// # the booking screen, zoomed out of your phone: pool photo, stars, the price, a pink button
const Listing: React.FC<{ x: number; y: number; price: string; per?: string; line?: string; toggle?: boolean; tail?: [number, number]; s?: number }> = ({ x, y, price, per = '/ NIGHT', line, toggle, tail, s = 1 }) => (
  <g>
    {tail && <path d={`M${x - 120 * s} ${y + 160 * s} L${tail[0]} ${tail[1]} L${x - 60 * s} ${y + 210 * s} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-190} y={-280} width={380} height={560} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <defs><clipPath id={`lst-${x}-${y}`}><rect x={-166} y={-256} width={332} height={200} rx={18} /></clipPath></defs>
      <g clipPath={`url(#lst-${x}-${y})`}>
        <rect x={-166} y={-256} width={332} height={200} fill="#FFB27A" /><circle cx={70} cy={-170} r={44} fill={SUNG} />
        <rect x={-166} y={-150} width={332} height={94} fill={POOL} />{[0, 1, 2].map((k) => <path key={k} d={`M${-150 + k * 60} ${-120 + k * 18} q20 -10 40 0 t40 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.7} />)}
        <rect x={-150} y={-230} width={110} height={90} fill={SAND} stroke={INK} strokeWidth={3} />{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-140 + c * 34} y={-222 + r * 28} width={22} height={18} fill={POOL_D} />))}
        <g transform="translate(130 -60) scale(0.32)"><Palm x={0} y={0} lean={-6} /></g>
      </g>
      <text x={-166} y={-14} fill={INK} style={{ font: `800 26px ${IN}` }}>SUNNY PALMS RESORT</text>
      <text x={-166} y={20} fill={SUNG} style={{ font: `800 24px ${IN}` }}>★★★★☆</text>
      {toggle ? <g>
        <rect x={-166} y={40} width={332} height={56} rx={28} fill="#E8F6F6" />
        <text x={-146} y={77} fill={INK} style={{ font: `700 22px ${IN}` }}>SHOW TOTAL PRICE</text>
        <rect x={90} y={50} width={66} height={36} rx={18} fill={POOL} /><circle cx={138} cy={68} r={14} fill="#FFFFFF" />
      </g> : <text x={-166} y={74} fill="#7A8A96" style={{ font: `600 22px ${IN}` }}>Pool · Beach · Free cancel</text>}
      <text x={-166} y={180} fill={INK} style={{ font: `400 ${price.length > 4 ? 104 : 120}px ${BB}` }}>{price}</text>
      <text x={price.length > 4 ? 60 : 30} y={176} fill="#5A6A76" style={{ font: `700 24px ${IN}` }}>{per}</text>
      {line && <text x={-166} y={216} fill={PINK} style={{ font: `700 20px ${IN}` }}>{line}</text>}
      <rect x={-166} y={226} width={332} height={40} rx={20} fill={PINK} /><text y={254} textAnchor="middle" fill="#FFFFFF" style={{ font: `800 22px ${IN}` }}>BOOK NOW</text>
    </g>
  </g>
)

// ------------------------------------------------------------ 1 · hook: at home at night you book the $99 room
const Window: React.FC<{ x: number; y: number; w: number; h: number; id: string }> = ({ x, y, w, h, id }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E2238" /><stop offset="100%" stopColor="#3A3A6A" /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} stroke="#F4E2C8" strokeWidth={16} />
    <circle cx={x + w * 0.75} cy={y + 80} r={34} fill="#FFF3C8" /><circle cx={x + w * 0.75 + 12} cy={y + 72} r={30} fill="#1A2C46" />
    {Array.from({ length: 7 }, (_, k) => { const bw = w / 7, bh = 120 + ((k * 53) % 140); return <g key={k}>
      <rect x={x + k * bw} y={y + h - bh} width={bw - 6} height={bh} fill="#1A2A44" />
      {Array.from({ length: Math.floor(bh / 34) }, (_, r) => <rect key={r} x={x + k * bw + 10} y={y + h - bh + 12 + r * 34} width={12} height={14} fill={(r + k) % 3 ? SUNG : '#2A3A54'} opacity={0.85} />)}</g> })}
    <rect x={x + w / 2 - 6} y={y} width={12} height={h} fill="#F4E2C8" />
    <path d={`M${x - 40} ${y - 30} Q${x + 30} ${y + h / 2} ${x - 10} ${y + h + 40} L${x - 60} ${y + h + 40} L${x - 60} ${y - 30} Z`} fill={PINK} stroke={INK} strokeWidth={4} />
    <path d={`M${x + w + 40} ${y - 30} Q${x + w - 30} ${y + h / 2} ${x + w + 10} ${y + h + 40} L${x + w + 60} ${y + h + 40} L${x + w + 60} ${y - 30} Z`} fill={PINK} stroke={INK} strokeWidth={4} />
    <rect x={x - 70} y={y - 44} width={w + 140} height={16} rx={8} fill="#C98A4A" />
  </g>
)
const Sofa: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-210} width={520} height={170} rx={40} fill="#2E8A8C" stroke={INK} strokeWidth={6} />
    <rect x={-290} y={-120} width={580} height={140} rx={34} fill="#36A0A2" stroke={INK} strokeWidth={6} />
    <rect x={-310} y={-170} width={80} height={200} rx={36} fill="#2E8A8C" stroke={INK} strokeWidth={6} /><rect x={230} y={-170} width={80} height={200} rx={36} fill="#2E8A8C" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={-200} width={130} height={110} rx={26} fill={PINK_L} stroke={INK} strokeWidth={5} transform="rotate(-10 -135 -145)" />
    <rect x={90} y={-200} width={130} height={110} rx={26} fill={SUNG} stroke={INK} strokeWidth={5} transform="rotate(8 155 -145)" />
    {[-250, 250].map((dx) => <rect key={dx} x={dx - 10} y={20} width={20} height={40} fill="#5A3A24" />)}
  </g>
)
const SceneBook: React.FC = () => (
  <g>
    <Grad id="h1-w" a="#1E4A66" b="#2C6A84" />
    {Array.from({ length: 16 }, (_, k) => <rect key={k} x={k * 70} y={0} width={26} height={1500} fill="#FFFFFF" opacity={0.035} />)}
    <Window x={130} y={700} w={330} h={440} id="h1-win" />
    {/* # the beach poster: the trip you're dreaming of */}
    <g transform="translate(800 860)"><rect x={-170} y={-130} width={340} height={260} fill="#FFFFFF" stroke="#C98A4A" strokeWidth={12} />
      <rect x={-152} y={-112} width={304} height={130} fill="#FF9A6A" /><circle cx={40} cy={-40} r={40} fill={SUNG} /><rect x={-152} y={18} width={304} height={50} fill={POOL} /><rect x={-152} y={68} width={304} height={44} fill={SAND} />
      <g transform="translate(-100 100) scale(0.3)"><Palm x={0} y={0} /></g></g>
    <rect x={0} y={1500} width={1080} height={22} fill="#F4E2C8" />
    <Planks y={1522} />
    <ellipse cx={520} cy={1780} rx={480} ry={90} fill={PINK} opacity={0.55} /><ellipse cx={520} cy={1780} rx={400} ry={66} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.4} strokeDasharray="14 12" />
    <Sofa x={330} y={1640} />
    {/* # floor lamp, glow */}
    <LightPool id="h1-l" x={1000} y={1200} rx={260} ry={360} color="#FFD27A" o={0.28} />
    <rect x={994} y={1080} width={12} height={640} fill="#3A2A20" /><ellipse cx={1000} cy={1720} rx={60} ry={14} fill="#3A2A20" />
    <path d="M930 1080 L1070 1080 L1040 980 L960 980 Z" fill="#FFE2A8" stroke={INK} strokeWidth={5} />
    <Plant x={70} y={1760} s={1.1} />
    <Cast who="hero" pose={pose('phone', 'smiling')} at={P(390, FEET)} f={F} />
    <HeldPhone p="phone" at={P(390, FEET)} />
    <Listing x={790} y={1400} price="$99" tail={[460, 1360]} s={0.95} />
    <Grade id="h1-g" tint="#9ADFFF" tintO={0.05} vig={0.42} />
  </g>
)

// ------------------------------------------------------------ 2 · check-out: the front desk hands you the bill
const Receipt: React.FC<{ at: { x: number; y: number } }> = ({ at }) => (
  <g transform={`translate(${at.x + 40} ${at.y - 70}) rotate(-4)`}>
    <path d="M-140 0 L140 0 L140 420 L120 436 L100 420 L80 436 L60 420 L40 436 L20 420 L0 436 L-20 420 L-40 436 L-60 420 L-80 436 L-100 420 L-120 436 L-140 420 Z" fill="#FFFDF6" stroke={INK} strokeWidth={5} />
    <text y={46} textAnchor="middle" fill={INK} style={{ font: `400 40px ${BB}`, letterSpacing: 2 }}>SUNNY PALMS</text>
    <path d="M-116 64 H116" stroke={INK} strokeWidth={2} strokeDasharray="6 6" />
    <text x={-116} y={112} fill={INK} style={{ font: `700 21px ${IN}` }}>ROOM 3 × $99</text><text x={120} y={112} textAnchor="end" fill={INK} style={{ font: `800 24px ${IN}` }}>$297</text>
    <rect x={-126} y={136} width={252} height={52} rx={8} fill={PINK_L} />
    <text x={-116} y={172} fill={INK} style={{ font: `800 19px ${IN}` }}>FEE 3 × $45</text><text x={120} y={172} textAnchor="end" fill={PINK} style={{ font: `800 24px ${IN}` }}>$135</text>
    <path d="M-116 222 H116" stroke={INK} strokeWidth={2} strokeDasharray="6 6" />
    <text x={-116} y={276} fill={INK} style={{ font: `400 46px ${BB}` }}>TOTAL</text><text x={116} y={276} textAnchor="end" fill={INK} style={{ font: `400 52px ${BB}` }}>$432</text>
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-110 + k * 26} y={320} width={k % 3 ? 10 : 18} height={60} fill={INK} opacity={0.8} />)}
  </g>
)
const Chandelier: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={0} y1={-400} x2={0} y2={0} stroke="#C9A24A" strokeWidth={6} />
    <path d="M-150 0 Q0 70 150 0" stroke="#C9A24A" strokeWidth={10} fill="none" />
    {[-150, -75, 0, 75, 150].map((dx) => <g key={dx}><rect x={dx - 8} y={dx === 0 ? 30 : -6} width={16} height={36} fill="#FFFDF0" /><ellipse cx={dx} cy={dx === 0 ? 24 : -12} rx={12} ry={18} fill={SUNG} /></g>)}
    {[-110, -40, 40, 110].map((dx) => <path key={dx} d={`M${dx} 30 l-8 30 l8 16 l8 -16 Z`} fill="#E8F8FF" stroke="#9AC8D8" strokeWidth={2} />)}
  </g>
)
const SceneDesk: React.FC = () => (
  <g>
    <Grad id="h2-w" a="#FFE3C4" b="#FFD0A8" />
    {/* # arched windows with palms and the pool outside */}
    {[200, 540, 880].map((x) => <g key={x}>
      <path d={`M${x - 120} 1300 L${x - 120} 820 A120 120 0 0 1 ${x + 120} 820 L${x + 120} 1300 Z`} fill="#8FDCEB" stroke="#FFFFFF" strokeWidth={16} />
      <rect x={x - 112} y={1180} width={224} height={112} fill={POOL} />
      <g transform={`translate(${x - 40} 1240) scale(0.55)`}><Palm x={0} y={0} lean={x === 540 ? -6 : 6} /></g>
      <path d={`M${x} 700 L${x} 1300`} stroke="#FFFFFF" strokeWidth={8} /></g>)}
    <Chandelier x={540} y={520} />
    <rect x={0} y={1300} width={1080} height={20} fill="#C98A4A" />
    {/* # marble floor */}
    <rect x={0} y={1320} width={1080} height={600} fill="#F6EEE4" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}${c}`} x={c * 180} y={1320 + r * 100} width={180} height={100} fill="#E8D8C4" />))}
    <path d="M80 1500 q120 40 260 10 M600 1700 q160 -50 380 20" stroke="#D4C0A8" strokeWidth={3} fill="none" />
    {/* # the clerk behind the desk */}
    <Cast who="investorF" pose={pose('present', 'smiling')} at={P(840, 1760, 1.15)} f={F} />
    {/* # the front desk: wood front, marble top, bell, screen, key cards */}
    <rect x={600} y={1480} width={480} height={330} fill="#A85A32" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((k) => <rect key={k} x={624 + k * 150} y={1520} width={126} height={250} rx={10} fill="#000" opacity={0.12} />)}
    <rect x={580} y={1452} width={500} height={36} rx={6} fill="#FFF7EC" stroke={INK} strokeWidth={6} />
    <g transform="translate(700 1452)"><ellipse cx={0} cy={0} rx={40} ry={10} fill="#C9A24A" /><path d="M-30 0 A30 30 0 0 1 30 0 Z" fill={SUNG} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-34} r={6} fill={INK} /></g>
    <g transform="translate(1000 1452)"><rect x={-70} y={-120} width={140} height={96} rx={8} fill={INK} /><rect x={-60} y={-110} width={120} height={76} rx={4} fill={AQUA} /><rect x={-10} y={-24} width={20} height={24} fill={INK} /></g>
    <Plant x={70} y={1790} s={1.2} />
    <Cast who="hero" pose={pose('read', 'shocked')} at={P(330, FEET)} f={F} />
    <Receipt at={handOf(getPose('read'), P(330, FEET))} />
    <Grade id="h2-g" tint="#FFD0A8" tintO={0.05} vig={0.4} />
  </g>
)

// ------------------------------------------------------------ 3 · what the fee "covers": the pool, gym and wi-fi you didn't use
const Tag: React.FC<{ x: number; y: number; t: string; r?: number }> = ({ x, y, t, r = -6 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-110 -34 L90 -34 L120 0 L90 34 L-110 34 Z" fill="#FFFDF6" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cx={92} cy={0} r={8} fill={INK} />
    <text x={-94} y={-4} fill={INK} style={{ font: `800 22px ${IN}` }}>{t}</text>
    <text x={-94} y={24} fill={PINK} style={{ font: `800 20px ${IN}` }}>IN THE FEE</text>
  </g>
)
const Lounger: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-110 0 L60 0 L110 -70" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-110 -8 L60 -8 L106 -76 L120 -66 L68 6 L-110 6 Z" fill={c} stroke={INK} strokeWidth={4} />
    {[-100, 50].map((dx) => <line key={dx} x1={dx} y1={0} x2={dx} y2={34} stroke={INK} strokeWidth={6} />)}
  </g>
)
const ScenePool: React.FC = () => (
  <g>
    <Grad id="h3-s" a="#7FD6F0" b="#FFE2C0" h={1300} />
    <circle cx={880} cy={760} r={90} fill={SUNG} opacity={0.9} />
    {/* # the hotel tower with balconies; the gym on the ground floor */}
    <rect x={120} y={640} width={520} height={720} fill={SAND} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 5 }, (_, c) => <g key={`${r}${c}`}>
      <rect x={146 + c * 98} y={668 + r * 82} width={70} height={52} fill={(r + c) % 4 ? POOL_D : SUNG} opacity={0.85} />
      <rect x={140 + c * 98} y={722 + r * 82} width={82} height={8} fill="#FFFFFF" /></g>))}
    <rect x={160} y={1230} width={260} height={130} fill="#BFE8F0" stroke={INK} strokeWidth={5} />
    <text x={290} y={1214} textAnchor="middle" fill={INK} style={{ font: `400 40px ${BB}`, letterSpacing: 4 }}>GYM</text>
    {/* # empty treadmill and dumbbells behind the glass */}
    <path d="M190 1340 L300 1340 L330 1280" stroke={INK} strokeWidth={6} fill="none" /><rect x={340} y={1310} width={50} height={14} rx={6} fill={INK} />
    <Palm x={760} y={1380} s={1.0} lean={8} /><Palm x={1010} y={1360} s={0.85} lean={-6} /><Palm x={60} y={1370} s={0.8} lean={6} />
    {/* # pool deck + pool */}
    <rect x={0} y={1350} width={1080} height={570} fill="#F2D6B0" />
    {Array.from({ length: 6 }, (_, r) => <rect key={r} x={0} y={1350 + r * 96} width={1080} height={3} fill="#D8B88E" />)}
    <path d="M0 1450 L1080 1450 L1080 1660 L0 1660 Z" fill={POOL} stroke="#FFFFFF" strokeWidth={14} />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${(k * 131) % 1000} ${1480 + (k * 47) % 160} q24 -12 48 0 t48 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />)}
    <g transform="translate(860 1450)"><path d="M0 0 V-90 M40 0 V-90 M0 -30 H40 M0 -60 H40" stroke="#C9D3DE" strokeWidth={7} /></g>
    <circle cx={260} cy={1560} r={34} fill="none" stroke={PINK} strokeWidth={16} />
    {/* # umbrella + loungers on the near deck */}
    <Lounger x={760} y={1800} c={PINK_L} /><Lounger x={960} y={1760} c={SUNG} />
    <g transform="translate(880 1700)"><line x1={0} y1={0} x2={0} y2={-260} stroke={INK} strokeWidth={8} /><path d="M-170 -230 Q0 -340 170 -230 Z" fill={PINK} stroke={INK} strokeWidth={5} /><path d="M-60 -230 Q0 -330 60 -230" stroke="#FFFFFF" strokeWidth={6} fill="none" /></g>
    {/* # the wi-fi sign */}
    <g transform="translate(120 1640)"><rect x={-6} y={-200} width={12} height={200} fill={INK} /><rect x={-70} y={-280} width={140} height={90} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      {[40, 28, 16].map((r) => <path key={r} d={`M${-r} ${-226} A${r} ${r} 0 0 1 ${r} ${-226}`} stroke={POOL_D} strokeWidth={7} fill="none" />)}<circle cx={0} cy={-222} r={6} fill={POOL_D} /><text y={-200} textAnchor="middle" fill={INK} style={{ font: `800 18px ${IN}` }}>WI-FI</text></g>
    <Tag x={330} y={1160} t="GYM" r={-4} />
    <Tag x={760} y={1270} t="POOL" r={6} />
    <Tag x={180} y={1350} t="WI-FI" r={-8} />
    <Cast who="hero" pose={pose('pockets', 'worried')} at={P(520, FEET)} f={F} />
    <Grade id="h3-g" tint="#FFE2C0" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 4 · why split it: sorted by price, the $99 room wins the search
const Row: React.FC<{ y: number; name: string; price: string; sub: string; best?: boolean; dim?: boolean }> = ({ y, name, price, sub, best, dim }) => (
  <g transform={`translate(0 ${y})`} opacity={dim ? 0.92 : 1}>
    <rect x={-300} y={-70} width={600} height={140} rx={16} fill="#FFFFFF" stroke={best ? PINK : '#C9D3DE'} strokeWidth={best ? 8 : 4} />
    <rect x={-282} y={-52} width={120} height={104} rx={10} fill={best ? '#FFB27A' : '#9AD8E8'} /><rect x={-282} y={2} width={120} height={50} fill={POOL} />
    <text x={-144} y={-16} fill={INK} style={{ font: `800 26px ${IN}` }}>{name}</text>
    <text x={-144} y={22} fill="#7A8A96" style={{ font: `700 20px ${IN}` }}>{sub}</text>
    <text x={280} y={24} textAnchor="end" fill={INK} style={{ font: `400 72px ${BB}` }}>{price}</text>
    {best && <g transform="translate(-200 -78)"><rect x={-70} y={-22} width={140} height={44} rx={22} fill={PINK} /><text y={9} textAnchor="middle" fill="#FFFFFF" style={{ font: `800 20px ${IN}` }}>LOWEST</text></g>}
  </g>
)
const SceneSearch: React.FC = () => (
  <g>
    <Grad id="h4-w" a="#BFE8EE" b="#E6F6F4" />
    {/* # home office: shelves with books + a framed map, window with blinds */}
    <rect x={40} y={700} width={300} height={420} fill="#FFFFFF" stroke="#C98A4A" strokeWidth={12} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={52} y={712 + k * 44} width={276} height={30} fill="#D8EEF2" />)}
    {[0, 1].map((r) => <g key={r}><rect x={760} y={780 + r * 170} width={300} height={14} fill="#A85A32" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={772 + k * 34} y={780 + r * 170 - 90 - (k % 3) * 14} width={26} height={90 + (k % 3) * 14} fill={[PINK, POOL_D, SUNG, INK][(k + r) % 4]} stroke={INK} strokeWidth={2} />)}</g>)}
    {/* # the desk + the big screen */}
    <rect x={0} y={1600} width={1080} height={320} fill="#9A6A48" />
    <rect x={180} y={1560} width={900} height={40} rx={8} fill="#C98A5A" stroke={INK} strokeWidth={6} />
    <rect x={260} y={1600} width={24} height={260} fill="#7E5236" /><rect x={1000} y={1600} width={24} height={260} fill="#7E5236" />
    <rect x={590} y={1500} width={40} height={60} fill="#5A616B" /><ellipse cx={610} cy={1560} rx={90} ry={12} fill="#5A616B" />
    <rect x={250} y={1110} width={720} height={400} rx={24} fill={INK} />
    <rect x={272} y={1132} width={676} height={356} rx={12} fill="#F2F7F8" />
    <text x={930} y={1178} textAnchor="end" fill="#5A6A76" style={{ font: `800 22px ${IN}` }}>SORT: PRICE (LOW TO HIGH) ▾</text>
    <g transform="translate(610 1268) scale(1.04)"><Row y={0} name="SUNNY PALMS" price="$99" sub="+ resort fee at check-out" best /></g>
    <g transform="translate(610 1418) scale(1.04)"><Row y={0} name="BLUE BAY HOTEL" price="$135" sub="all fees included" dim /></g>
    <g transform="translate(250 1560)"><rect x={-40} y={-90} width={80} height={90} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M40 -70 q30 0 30 24 t-30 24" stroke={INK} strokeWidth={5} fill="none" /></g>
    <Plant x={960} y={1540} s={0.8} />
    <Cast who="hero" pose={pose('point', 'thinking')} at={P(70, 1760, 1.15)} f={F} />
    <Grade id="h4-g" tint="#E6F6F4" tintO={0.04} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 5 · the twist: the rule changed — you read it in the paper outside the FTC building
const Paper: React.FC<{ at: { x: number; y: number } }> = ({ at }) => (
  <g transform={`translate(${at.x + 30} ${at.y - 40}) rotate(-5)`}>
    <rect x={-170} y={-150} width={340} height={300} fill="#FBF6EA" stroke={INK} strokeWidth={5} />
    <text y={-108} textAnchor="middle" fill={INK} style={{ font: `400 34px ${BB}`, letterSpacing: 3 }}>THE DAILY NEWS</text>
    <path d="M-150 -92 H150" stroke={INK} strokeWidth={3} />
    <text y={-46} textAnchor="middle" fill={INK} style={{ font: `400 46px ${BB}` }}>HOTEL FEES MUST</text>
    <text y={2} textAnchor="middle" fill={PINK} style={{ font: `400 46px ${BB}` }}>BE IN THE PRICE</text>
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-150} y={28 + k * 22} width={k === 4 ? 180 : 300} height={8} fill={INK} opacity={0.3} />)}
  </g>
)
const SceneRule: React.FC = () => (
  <g>
    <Grad id="h5-s" a="#8FD4F0" b="#FFE8D0" h={1400} />
    {[[180, 760, 1], [560, 700, 0.8], [900, 780, 0.9]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.9}><ellipse cx={0} cy={0} rx={110} ry={40} fill="#FFFFFF" /><ellipse cx={40} cy={-26} rx={70} ry={40} fill="#FFFFFF" /></g>)}
    {/* # the federal building: pediment, columns, steps, flags */}
    <path d="M140 1070 L540 940 L940 1070 Z" fill="#F2EDE4" stroke={INK} strokeWidth={6} />
    <rect x={160} y={1070} width={760} height={52} fill="#E4DCD0" stroke={INK} strokeWidth={5} />
    <text x={540} y={1109} textAnchor="middle" fill={INK} style={{ font: `400 38px ${BB}`, letterSpacing: 6 }}>FEDERAL TRADE COMMISSION</text>
    {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={196 + k * 108} y={1122} width={52} height={238} fill="#F7F3EC" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((l) => <line key={l} x1={208 + k * 108 + l * 14} y1={1132} x2={208 + k * 108 + l * 14} y2={1350} stroke="#D8D0C2" strokeWidth={3} />)}</g>)}
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={120 - k * 30} y={1360 + k * 34} width={840 + k * 60} height={34} fill={k % 2 ? '#E4DCD0' : '#EFE8DC'} stroke={INK} strokeWidth={3} />)}
    {[90, 990].map((x) => <g key={x}><rect x={x - 5} y={860} width={10} height={500} fill="#5A616B" />
      <path d={`M${x + 5} 870 h120 v74 h-120 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((r) => <rect key={r} x={x + 5} y={870 + r * 19} width={120} height={9} fill="#E8483A" />)}<rect x={x + 5} y={870} width={50} height={38} fill="#2A4A8A" /></g>)}
    {/* # the plaza + trees + a pigeon */}
    <rect x={0} y={1530} width={1080} height={390} fill="#D8D2C6" />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}${c}`} x={c * 130 - (r % 2) * 65} y={1540 + r * 80} width={124} height={74} fill="#E4DED2" />))}
    {[60, 1020].map((x) => <g key={x}><rect x={x - 12} y={1500} width={24} height={200} fill="#6A4028" /><circle cx={x} cy={1440} r={110} fill="#3FA06A" stroke={INK} strokeWidth={4} /><circle cx={x - 50} cy={1480} r={70} fill="#2E8A58" /></g>)}
    <g transform="translate(860 1790)"><ellipse cx={0} cy={0} rx={34} ry={22} fill="#8A929E" /><circle cx={30} cy={-18} r={14} fill="#8A929E" /><path d="M42 -18 l12 4 l-12 4" fill={SUNG} /></g>
    <Cast who="hero" pose={pose('read', 'smiling')} at={P(470, FEET)} f={F} />
    <Paper at={handOf(getPose('read'), P(470, FEET))} />
    <Grade id="h5-g" tint="#FFE8D0" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 6 · takeaway: packing for the trip, you check the total for all 3 nights
const Suitcase: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-200 -40 L200 -40 L180 -230 L-180 -230 Z" fill="#FF86A6" stroke={INK} strokeWidth={6} />
    <rect x={-210} y={-40} width={420} height={150} rx={20} fill={PINK} stroke={INK} strokeWidth={6} />
    <rect x={-180} y={-60} width={140} height={40} rx={10} fill={SUNG} stroke={INK} strokeWidth={4} /><rect x={-30} y={-70} width={120} height={50} rx={10} fill={POOL} stroke={INK} strokeWidth={4} />
    <path d="M110 -60 q40 -40 80 0" stroke={INK} strokeWidth={6} fill="#FFFFFF" />
    <g transform="translate(150 -70)"><ellipse cx={-26} cy={0} rx={22} ry={16} fill={INK} /><ellipse cx={26} cy={0} rx={22} ry={16} fill={INK} /><path d="M-4 0 h8" stroke={INK} strokeWidth={4} /></g>
  </g>
)
const ScenePack: React.FC = () => (
  <g>
    <Grad id="h6-w" a="#FFD6C2" b="#FFE8D8" />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 10 }, (_, c) => (r + c) % 2 === 0 && <circle key={`${r}${c}`} cx={c * 110 + 40} cy={r * 120 + 60} r={6} fill="#FFFFFF" opacity={0.5} />))}
    {/* # a wall calendar with the trip circled, a hat on a hook, a framed palm */}
    <g transform="translate(180 860)"><rect x={-120} y={-150} width={240} height={290} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-120} y={-150} width={240} height={56} rx={10} fill={PINK} />
      <text y={-110} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 36px ${BB}` }}>TRIP</text>
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => <rect key={`${r}${c}`} x={-104 + c * 42} y={-80 + r * 52} width={34} height={42} fill="#F2F2F2" />))}
      <rect x={-22} y={-28} width={118} height={42} rx={21} fill="none" stroke={PINK} strokeWidth={6} /></g>
    <g transform="translate(900 820)"><circle cx={0} cy={-60} r={8} fill={INK} /><ellipse cx={0} cy={20} rx={120} ry={34} fill={SUNG} stroke={INK} strokeWidth={5} /><path d="M-60 20 Q0 -100 60 20 Z" fill={SUNG} stroke={INK} strokeWidth={5} /><rect x={-58} y={4} width={116} height={14} fill={PINK} /></g>
    {/* # the bed with the open suitcase */}
    <rect x={0} y={1460} width={1080} height={460} fill="#B98A6A" />
    {Array.from({ length: 7 }, (_, r) => <rect key={r} x={0} y={1460 + r * 66} width={1080} height={3} fill="#9A6A4E" />)}
    <rect x={560} y={1180} width={520} height={120} rx={20} fill="#C98A5A" stroke={INK} strokeWidth={6} />
    <rect x={540} y={1300} width={560} height={260} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={540} y={1300} width={560} height={90} fill={AQUA} opacity={0.7} />
    <rect x={560} y={1560} width={24} height={110} fill="#7E5236" /><rect x={1040} y={1560} width={24} height={110} fill="#7E5236" />
    <Suitcase x={830} y={1420} />
    <Plant x={460} y={1720} s={0.9} />
    <Cast who="hero" pose={pose('phone', 'smiling')} at={P(240, FEET)} f={F} />
    <HeldPhone p="phone" at={P(240, FEET)} />
    <Listing x={760} y={1320} price="$432" per="TOTAL" line="3 NIGHTS · FEES INCLUDED" toggle tail={[310, 1330]} s={0.82} />
    <Grade id="h6-g" tint="#FFD6C2" tintO={0.05} vig={0.4} />
  </g>
)

export const HOTEL_FEE = makePost({
  id: 'why-your-hotel-room-costs-more-than-it-said',
  title: 'Why your hotel room costs more than it said',
  job: null,
  art: 'why-your-hotel-room-costs-more-than-it-said',
  // # resort sunset: aqua kicker, flamingo-pink hot line, sea-teal ink, pink save pill
  layout: 'top', // # made before the text-in-the-middle rule (r164)
  palette: { kicker: AQUA, hot: PINK_L, ink: INK, save: PINK, note: '#FFCFA0' },
  slides: [
    { scene: SceneBook, crop45: 570, kicker: 'THE HOTEL SAID $99 A NIGHT', head: ['YOU BOOK IT FAST.', 'THE BILL IS BIGGER.'], hot: 1, examples: ['$99'] },
    { scene: SceneDesk, crop45: 570, kicker: 'CHECK-OUT, 3 NIGHTS LATER', head: ['A $45 RESORT FEE.', 'EVERY SINGLE NIGHT.'], hot: 1, note: 'Vegas Strip fees: $44 to nearly $57 a night.', facts: ['f_lv_low', 'f_lv_high'], examples: ['3', '$45'] },
    { scene: ScenePool, crop45: 570, kicker: 'WHAT THE FEE "COVERS"', head: ['POOL, GYM, WI-FI.', 'USED OR NOT.'], hot: 1, note: "You can't say no, so it's part of the price." },
    { scene: SceneSearch, crop45: 570, kicker: 'SO WHY SPLIT THE PRICE?', head: ['THE SMALL NUMBER', 'WINS THE SEARCH.'], hot: 1, note: '$99 + $45 fee = $144. The $135 hotel was cheaper.', examples: ['$99', '$45', '$144', '$135'] },
    { scene: SceneRule, crop45: 570, kicker: 'THE TWIST · MAY 12, 2025', head: ['THE FTC SAID:', 'SHOW THE TOTAL.'], hot: 1, note: 'Required fees must now be in the first price.', facts: ['f_ftc_day', 'f_ftc_year'] },
    { scene: ScenePack, crop45: 570, kicker: 'NEXT TIME YOU BOOK A ROOM', head: ['COMPARE THE TOTAL', 'FOR ALL NIGHTS.'], hot: 1, note: 'Rate × nights + every fee. Then pick.' },
  ],
  save: 'Save for your next trip',
  caption: {
    ig: 'That $99 room was never $99. Hotels split the price so the small number wins the search, and in 2025 the FTC finally told them to show the total.',
    tiktok: 'The $99 hotel room was never $99.',
    tags: ['#money', '#personalfinance', '#travel', '#traveltips', '#hotels', '#resortfees', '#junkfees', '#moneytips'],
    tiktokTags: ['#moneytok', '#traveltips', '#hotels', '#junkfees'],
  },
})
