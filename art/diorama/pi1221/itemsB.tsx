// ============================================================
// "7 Realistic Ways to Earn Passive Income" (2026-12-21) — WAY 3 (rental, s14–s16), WAY 4 (digital products, s17–s20),
// WAY 5 (YouTube, s21–s24). Shot per phrase, hard cuts, every shot its own dressed set. NO PILE-UPS: products sit in a
// neat row, sale notes stack in one tidy column, ad coins drip one at a time into a jar.
// Surprise beats: FOR SALE flips to SOLD; copies of your e-book fly out to a row of phones; a dusty old video in the attic
// is still paying.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam, type At } from '../story/kit'
import {
  INK, GOLD, GOLD_D, GOLD_L, MINT, MINT_D, MINT_L, TEAL, TEAL_D, TEAL_L, PEACH, PEACH_D, CORAL, CREAM, PLUM, NAVY, WOOD, WOOD_D, BB,
  pop, spring, fin, push, wob, arc, Shadow, Label, Coin, Jar, Phone, Laptop, Calendar, Plant, Picture, Window, Room,
  FloorLamp, Shelf, Rug, Clock, Mug, Desk,
} from './props'
import { Card } from './cards'
import { beat, S } from './hook'

const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })

// ------------------------------------------------------------ shared: a suburban street (sky, trees, pavement, kerb)
const Street: React.FC<{ id: string; kind?: 'day' | 'gold' }> = ({ id, kind = 'day' }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={kind === 'gold' ? '#F6A27A' : '#7CC8F0'} /><stop offset="1" stopColor={kind === 'gold' ? '#FFE0B0' : '#DDF4FF'} /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1320} fill={`url(#${id}-sky)`} />
    {[[160, 210], [850, 160]].map(([cx, cy], i) => <g key={i} fill="#FFFFFF" opacity={0.9}><ellipse cx={cx} cy={cy} rx={110} ry={32} /><ellipse cx={cx + 44} cy={cy - 22} rx={64} ry={28} /></g>)}
    {/* far hedges + neighbouring roofs */}
    <path d="M0 1000 Q140 930 280 1000 T560 1000 T840 1000 T1120 1000 V1320 H0Z" fill="#8CC79A" />
    {[[60, 860, CORAL], [1000, 880, TEAL]].map(([hx, hy, c], i) => <g key={i}><rect x={Number(hx) - 90} y={Number(hy)} width={180} height={200} fill={i ? '#F4E0C8' : '#E8D8F0'} stroke={INK} strokeWidth={5} /><path d={`M${Number(hx) - 110} ${Number(hy)} L${hx} ${Number(hy) - 100} L${Number(hx) + 110} ${hy}Z`} fill={String(c)} stroke={INK} strokeWidth={5} /></g>)}
    {/* lawn, pavement, kerb */}
    <rect x={0} y={1240} width={1080} height={160} fill="#7FBF8E" />
    <rect x={0} y={1390} width={1080} height={110} fill="#D8D0C8" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={i * 170} y1={1390} x2={i * 170 - 30} y2={1500} stroke="#B8B0A8" strokeWidth={4} />)}
    <rect x={0} y={1500} width={1080} height={420} fill="#6A6A78" />
    <rect x={0} y={1496} width={1080} height={14} fill="#B8B0A8" stroke={INK} strokeWidth={3} />
  </g>
)

// # a cosy detached house (front), base at y, centre x
const House: React.FC<{ x: number; y: number; s?: number; body?: string; roof?: string; door?: string }> = ({ x, y, s = 1, body = '#FFE6C4', roof = CORAL, door = TEAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} rx={330} />
    <rect x={-300} y={-420} width={600} height={420} fill={body} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-300 ${-380 + i * 50} H300`} stroke="#000" strokeOpacity={0.05} strokeWidth={4} />)}
    <path d="M-340 -410 L0 -650 L340 -410Z" fill={roof} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={150} y={-640} width={60} height={130} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-520} r={46} fill="#BFE6F2" stroke={INK} strokeWidth={5} />
    {[-190, 190].map((wx) => <g key={wx}><rect x={wx - 80} y={-330} width={160} height={150} rx={6} fill="#FFE9A8" stroke={INK} strokeWidth={5} /><path d={`M${wx} -330 V-180 M${wx - 80} -255 H${wx + 80}`} stroke={INK} strokeWidth={4} /><rect x={wx - 96} y={-180} width={192} height={20} rx={4} fill={CREAM} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-60} y={-250} width={120} height={250} rx={6} fill={door} stroke={INK} strokeWidth={6} />
    <circle cx={36} cy={-120} r={8} fill={GOLD} stroke={INK} strokeWidth={3} />
    <rect x={-90} y={-14} width={180} height={18} fill={CREAM} stroke={INK} strokeWidth={4} />
    {/* hedges each side */}
    {[-250, 250].map((bx) => <ellipse key={bx} cx={bx} cy={-30} rx={70} ry={44} fill={MINT_D} stroke={INK} strokeWidth={4} />)}
  </g>
)

// # a swinging post sign whose board flips from `a` to `b` on `flip` 0..1
const PostSign: React.FC<{ x: number; y: number; a: string; b: string; flip: number; ca?: string; cb?: string }> = ({ x, y, a, b, flip, ca = CORAL, cb = MINT }) => {
  const sx = Math.abs(Math.cos(flip * Math.PI)), side = flip < 0.5
  return <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={4} rx={50} />
    <rect x={-8} y={-330} width={16} height={330} fill={CREAM} stroke={INK} strokeWidth={4} />
    <rect x={-8} y={-330} width={170} height={16} fill={CREAM} stroke={INK} strokeWidth={4} />
    <g transform={`translate(90 -240) scale(${Math.max(0.05, sx)} 1)`}>
      <line x1={-50} y1={-74} x2={-50} y2={-50} stroke={INK} strokeWidth={4} /><line x1={50} y1={-74} x2={50} y2={-50} stroke={INK} strokeWidth={4} />
      <rect x={-110} y={-50} width={220} height={110} rx={10} fill={side ? ca : cb} stroke={INK} strokeWidth={6} />
      <text y={26} textAnchor="middle" fill={side ? '#FFF' : INK} style={BB(side ? 50 : 66)}>{side ? a : b}</text>
    </g>
  </g>
}

// # a cardboard moving box
const Box: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-90} width={120} height={90} fill="#D8A870" stroke={INK} strokeWidth={5} /><rect x={-60} y={-90} width={120} height={22} fill="#C49058" stroke={INK} strokeWidth={4} /><rect x={-10} y={-90} width={20} height={90} fill="#E8C898" opacity={0.7} /></g>
)

// ============================================================ WAY 3 — RENTAL PROPERTIES
// # shot 3b: you buy a house: the agent hands you the keys and FOR SALE flips to SOLD
const Buy: React.FC<{ f: number; s16: number; buy: number; property: number; next: number }> = ({ f, s16, buy, property, next }) => {
  const hero = P(450, 1460, 1.15), agent = P(830, 1460, 1.1)
  const keysT = clamp01((f - buy - 2) / 10)
  return <Shot cam={push(f, s16, next, 540, 1000, 1.04, 1.1)}>
    <Street id="b3a" />
    <House x={540} y={1250} s={0.92} />
    <PostSign x={120} y={1300} a="FOR SALE" b="SOLD" flip={pop(f, property, 10)} />
    <Cast who="hero" pose={act(f, [[s16, 'idle', 'smiling'], [buy, 'receive', 'smiling'], [property, 'celebrate', 'smiling']])} at={hero} f={f} />
    <Cast who="owner" pose={act(f, [[s16, 'present', 'smiling'], [buy, 'offer', 'smiling']])} at={agent} f={f} flip />
    {/* the keys travel from the agent's hand to yours */}
    {keysT > 0 && <g transform={`translate(${lerp(720, 570, easeInOut(keysT))} ${lerp(1150, 1150, keysT) - Math.sin(keysT * Math.PI) * 60}) rotate(${keysT * 40})`}><circle r={18} fill="none" stroke={GOLD_D} strokeWidth={7} /><rect x={12} y={-6} width={56} height={12} rx={4} fill={GOLD} stroke={INK} strokeWidth={3} /><rect x={50} y={4} width={8} height={14} fill={GOLD} stroke={INK} strokeWidth={2} /></g>}
    <Grade id="b3a-g" tint="#FFE0A8" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 3c: you rent it out: a moving van, tenants carry boxes in, FOR RENT flips to RENTED
const Tenants: React.FC<{ f: number; rent: number; next: number }> = ({ f, rent, next }) => {
  const t1 = P(lerp(820, 700, fin(f, rent, next)), 1460, 1.05), t2 = P(lerp(980, 880, fin(f, rent, next)), 1470, 1.0)
  return <Shot cam={push(f, rent, next, 560, 1000, 1.08, 1.12)}>
    <Street id="b3b" />
    <House x={480} y={1250} s={0.85} body="#E8F0FF" roof={TEAL_D} door={CORAL} />
    <PostSign x={110} y={1300} a="FOR RENT" b="RENTED" flip={pop(f, rent + 12, 8)} ca={TEAL} />
    {/* moving van at the kerb */}
    <g transform="translate(860 1560)"><rect x={-200} y={-330} width={300} height={280} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} /><text x={-50} y={-180} textAnchor="middle" fill={TEAL} style={BB(54)}>MOVE</text><path d="M100 -250 L190 -250 L240 -160 L240 -50 L100 -50Z" fill={TEAL} stroke={INK} strokeWidth={6} /><rect x={130} y={-230} width={60} height={60} rx={6} fill="#BFE6F2" stroke={INK} strokeWidth={4} />{[-120, 170].map((wx) => <g key={wx}><circle cx={wx} cy={-40} r={44} fill="#2A2A36" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-40} r={16} fill="#B8B8C8" /></g>)}</g>
    <Cast who="guest" pose={act(f, [[rent, 'carry', 'smiling']])} at={t1} f={f} flip />
    <Box x={t1.x - 60} y={1110} s={0.9} />
    <Cast who="guest2" pose={act(f, [[rent, 'carry', 'smiling']])} at={t2} f={f} flip />
    <Box x={t2.x - 56} y={1130} s={0.85} />
    <Grade id="b3b-g" tint="#FFE0A8" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 3d: the tenant hands you the rent at the door; the envelope files into your neat RENT folder
const Collect: React.FC<{ f: number; and: number; collect: number; next: number }> = ({ f, and, collect, next }) => {
  const hero = P(300, 1450, 1.25), ten = P(780, 1450, 1.2)
  const t = clamp01((f - collect) / 9)
  return <Shot cam={push(f, and, next, 540, 1000, 1.1, 1.14)}>
    <Room id="b3c" wall={['#E8F0FF', '#FFFFFF']} floor={['#C4A47A', '#A8885E']} floorY={1270} wains="#C8D8F0">
      <rect x={430} y={420} width={240} height={850} rx={8} fill={CORAL} stroke={INK} strokeWidth={6} />
      <rect x={460} y={460} width={180} height={300} rx={6} fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={5} />
      <Calendar x={180} y={500} s={0.95} page="1ST" head="RENT DAY" headC={MINT_D} />
      <Picture x={880} y={480} w={170} h={140} art="hills" />
    </Room>
    <Plant x={960} y={1290} s={1.2} />
    <Cast who="hero" pose={act(f, [[and, 'idle', 'smiling'], [collect, 'receive', 'smiling']])} at={hero} f={f} />
    <Cast who="guest" pose={act(f, [[and, 'offer', 'smiling']])} at={ten} f={f} flip />
    <g transform={`translate(${lerp(640, 430, easeInOut(t))} ${1110 - Math.sin(t * Math.PI) * 50})`}>
      <rect x={-70} y={-44} width={140} height={88} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M-70 -44 L0 8 L70 -44" fill="none" stroke={INK} strokeWidth={5} />
      <text y={34} textAnchor="middle" fill={MINT_D} style={BB(30)}>RENT</text>
    </g>
    <Grade id="b3c-g" tint="#FFE8C0" tintO={0.05} vig={0.3} />
  </Shot>
}

const In3: React.FC = () => <g>
  <rect x={-110} y={-400} width={220} height={400} fill="#BFE6F6" />
  <rect x={-110} y={-90} width={220} height={90} fill="#7FBF8E" />
  <rect x={-70} y={-220} width={140} height={130} fill="#FFE6C4" stroke={INK} strokeWidth={4} />
  <path d="M-90 -216 L0 -300 L90 -216Z" fill={CORAL} stroke={INK} strokeWidth={4} />
  <rect x={-20} y={-160} width={40} height={70} fill={TEAL} stroke={INK} strokeWidth={3} />
  <Coin x={70} y={-330} s={0.9} />
</g>

const PiI3: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), s15 = c('s15'), s16 = c('s16'), buy = c('s16:buy'), property = c('s16:property'), rent = c('s16:rent'), and = c('s16:and'), collect = c('s16:collect'), end = c('s17')
  const shot = cut(f, [[s14, 'card'], [s16, 'buy'], [rent, 'tenants'], [and, 'collect']] as [number, string][])
  if (shot === 'card') return <Card f={f} n={3} num={s14} title={s15} next={s16} name="RENTAL PROPERTIES" c={GOLD_D} tint="#E8B87A" side="L" inside={<In3 />} id="c3" />
  if (shot === 'buy') return <Buy f={f} s16={s16} buy={buy} property={property} next={rent} />
  if (shot === 'tenants') return <Tenants f={f} rent={rent} next={and} />
  return <Collect f={f} and={and} collect={collect} next={end} />
}

// ============================================================ WAY 4 — DIGITAL PRODUCTS
// # a night home-office set (shared by "create" and "upfront")
const NightDesk: React.FC<{ id: string; clockH: number }> = ({ id, clockH }) => (
  <Room id={id} wall={['#3A3A6A', '#6A6AA0']} floor={['#6A5048', '#4E3A34']} floorY={1250} wains="#34345E">
    <Window id={`${id}-w`} x={800} y={460} w={300} h={340} kind="night" curtain={PLUM} />
    <Shelf x={250} y={600} w={300} />
    <Picture x={250} y={380} w={170} h={120} art="sun" />
    <Clock x={540} y={230} s={0.75} h={clockH} m={0} />
  </Room>
)

// # shot 4b: you create something once: a glowing e-book takes shape on your laptop at night
const Create: React.FC<{ f: number; s19: number; once: number; next: number }> = ({ f, s19, once, next }) => {
  const hero = P(300, 1420, 1.25)
  const b = fin(f, s19, next)
  return <Shot cam={push(f, s19, next, 580, 1000, 1.12, 1.18)}>
    <NightDesk id="b4a" clockH={9} />
    <FloorLamp x={80} y={1260} s={1.1} />
    <rect x={220} y={1060} width={170} height={200} rx={28} fill={TEAL_D} stroke={INK} strokeWidth={6} />
    <Cast who="hero" pose={act(f, [[s19, 'typeSit', 'thinking'], [once, 'typeSit', 'smiling']])} at={hero} f={f} />
    <Desk x={620} y={1180} w={560} c={WOOD} />
    <Laptop x={600} y={1176} s={0.95} glow={1}>
      {/* the e-book cover builds up line by line */}
      <rect x={-60} y={-80} width={120} height={160} rx={6} fill={CORAL} stroke={INK} strokeWidth={3} opacity={clamp01(b * 3)} />
      <rect x={-44} y={-60} width={88} height={16} rx={4} fill={CREAM} opacity={clamp01(b * 3 - 1)} />
      <circle cx={0} cy={6} r={26} fill={GOLD} stroke={INK} strokeWidth={3} opacity={clamp01(b * 3 - 1.5)} />
      <rect x={-34} y={46} width={68} height={10} rx={5} fill={CREAM} opacity={clamp01(b * 3 - 2)} />
    </Laptop>
    <Mug x={830} y={1172} s={0.75} c={GOLD} /><Steam f={f} at={s19} x={830} y={1110} s={0.6} />
    <Plant x={1000} y={1260} s={1.1} pot={TEAL} />
    <ellipse cx={600} cy={1050} rx={260} ry={160} fill="#BFE6FF" opacity={0.12} />
    <Grade id="b4a-g" tint="#8A8AFF" tintO={0.05} vig={0.38} />
  </Shot>
}

// # the four product icons
const EBook: React.FC = () => <g><rect x={-70} y={-180} width={140} height={180} rx={8} fill={CORAL} stroke={INK} strokeWidth={5} /><rect x={-70} y={-180} width={18} height={180} fill="#C84A40" /><rect x={-40} y={-150} width={90} height={18} rx={4} fill={CREAM} /><circle cx={6} cy={-80} r={30} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
const Template: React.FC = () => <g><rect x={-80} y={-180} width={160} height={180} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-66} y={-166} width={132} height={30} rx={4} fill={TEAL} />{[0, 1, 2].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-66 + k * 70} y={-126 + r * 40} width={60} height={30} rx={4} fill={k ? MINT_L : '#E0E6EE'} />))}</g>
const Planner: React.FC = () => <g><rect x={-76} y={-180} width={152} height={180} rx={10} fill={GOLD} stroke={INK} strokeWidth={5} />{[-50, -20, 10, 40].map((rx) => <circle key={rx} cx={rx} cy={-180} r={8} fill={INK} />)}<rect x={-60} y={-150} width={120} height={130} rx={6} fill={CREAM} stroke={INK} strokeWidth={3} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-52 + (i % 4) * 28} y={-140 + Math.floor(i / 4) * 38} width={20} height={26} rx={3} fill={i === 5 ? CORAL : '#E6DCC8'} />)}</g>
const Course: React.FC = () => <g><rect x={-90} y={-160} width={180} height={130} rx={10} fill="#22283A" stroke={INK} strokeWidth={5} /><rect x={-76} y={-146} width={152} height={102} rx={4} fill={TEAL_L} /><path d="M-14 -118 L22 -96 L-14 -74Z" fill={CORAL} stroke={INK} strokeWidth={3} /><rect x={-14} y={-30} width={28} height={30} fill="#22283A" /><g transform="translate(60 -170) rotate(14)"><path d="M-44 0 L0 -20 L44 0 L0 20Z" fill={INK} /><rect x={-20} y={4} width={40} height={18} fill={INK} /><line x1={40} y1={2} x2={40} y2={34} stroke={GOLD} strokeWidth={4} /></g></g>

// # shot 4c: a glowing digital shop shelf; each product pops onto its pedestal on its word
const Products: React.FC<{ f: number; like: number; ats: number[]; next: number }> = ({ f, like, ats, next }) => {
  const items = [EBook, Template, Planner, Course]
  const names = ['E-BOOK', 'TEMPLATE', 'PLANNER', 'COURSE']
  const xs = [175, 425, 665, 905]
  return <Shot cam={push(f, like, next, 540, 980, 1.0, 1.05)}>
    <defs><linearGradient id="b4b-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2F5A" /><stop offset="1" stopColor="#5A4A8A" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#b4b-bg)" />
    {/* wallpaper of tiny icons behind the screen + a desk with keyboard in front */}
    {Array.from({ length: 22 }, (_, r) => Array.from({ length: 10 }, (_, k) => <circle key={`${r}-${k}`} cx={k * 110 + (r % 2) * 55} cy={r * 90 + 20} r={8} fill="#FFFFFF" opacity={0.12} />))}
    <rect x={0} y={1300} width={1080} height={620} fill={WOOD} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M0 ${1340 + i * 120} Q540 ${1320 + i * 120} 1080 ${1350 + i * 120}`} stroke={WOOD_D} strokeWidth={4} opacity={0.5} fill="none" />)}
    <rect x={0} y={1290} width={1080} height={20} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    <g transform="translate(470 1440)"><rect x={-330} y={-60} width={660} height={120} rx={16} fill="#D8DEEA" stroke={INK} strokeWidth={5} />{Array.from({ length: 3 }, (_, r) => Array.from({ length: 13 }, (_, k) => <rect key={`${r}${k}`} x={-312 + k * 49} y={-46 + r * 32} width={42} height={26} rx={5} fill="#FFFFFF" stroke={INK} strokeWidth={2} />))}</g>
    <Mug x={930} y={1470} s={1.0} c={CORAL} />
    <Plant x={110} y={1290} s={1.0} pot={TEAL} />    {/* a giant browser window as the shop wall */}
    <rect x={60} y={240} width={960} height={1000} rx={30} fill="#F4F6FB" stroke={INK} strokeWidth={8} />
    <rect x={60} y={240} width={960} height={80} rx={30} fill="#D8DEEA" stroke={INK} strokeWidth={8} />
    {[110, 150, 190].map((cx, i) => <circle key={cx} cx={cx} cy={280} r={13} fill={[CORAL, GOLD, MINT_D][i]} stroke={INK} strokeWidth={3} />)}
    <rect x={240} y={262} width={560} height={36} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M100 ${520 + i * 80} H980`} stroke="#E0E6F0" strokeWidth={3} />)}
    {Array.from({ length: 4 }, (_, i) => <g key={i}><rect x={120 + i * 220} y={1160} width={190} height={60} rx={10} fill={[MINT_L, '#FFE0D8', '#FFF0C0', '#D8E8FF'][i]} stroke={INK} strokeWidth={3} /><circle cx={150 + i * 220} cy={1190} r={16} fill={[MINT_D, CORAL, GOLD_D, TEAL][i]} /><rect x={176 + i * 220} y={1180} width={110} height={10} rx={5} fill="#FFFFFF" /></g>)}
    {[[160, 600], [900, 640], [300, 760], [780, 560]].map(([sx, sy], i) => <path key={i} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z" transform={`translate(${sx} ${sy})`} fill={GOLD} opacity={0.6} />)}
    <rect x={100} y={360} width={880} height={130} rx={20} fill={TEAL} stroke={INK} strokeWidth={5} />
    <text x={540} y={448} textAnchor="middle" fill={CREAM} style={BB(80)}>MY SHOP</text>
    {/* shelf with four pedestals */}
    <rect x={100} y={960} width={880} height={30} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} />
    {/* star ratings strip under the shelf */}
    {[175, 425, 665, 905].map((x, i) => <g key={i} opacity={pop(f, ats[i] + 10, 6)}>{[-40, -20, 0, 20, 40].map((dx) => <path key={dx} transform={`translate(${x + dx} 1190) scale(0.5)`} d="M0 -20 L6 -6 L20 -6 L9 3 L13 18 L0 9 L-13 18 L-9 3 L-20 -6 L-6 -6Z" fill={GOLD} stroke={INK} strokeWidth={3} />)}</g>)}
    {xs.map((x, i) => {
      const p = clamp01(spring(f, ats[i], 12))
      const Item = items[i]
      return <g key={i}>
        <ellipse cx={x} cy={958} rx={100} ry={18} fill={GOLD_L} opacity={0.6 * pop(f, ats[i], 6)} />
        <g transform={`translate(${x} ${956 - 40 * (1 - p)}) scale(${1.15 * p})`} opacity={pop(f, ats[i], 6)}><Item /></g>
        <g opacity={pop(f, ats[i] + 4, 6)}><rect x={x - 100} y={1010} width={200} height={56} rx={12} fill={GOLD} stroke={INK} strokeWidth={4} /><text x={x} y={1052} textAnchor="middle" fill={INK} style={BB(40)}>{names[i]}</text></g>
        <g opacity={pop(f, ats[i] + 8, 6)}><rect x={x - 60} y={1086} width={120} height={50} rx={25} fill={MINT_D} stroke={INK} strokeWidth={4} /><text x={x} y={1122} textAnchor="middle" fill="#FFF" style={BB(34)}>BUY</text></g>
      </g>
    })}
    {/* a mouse cursor hovering in */}
    <path d={`M${lerp(980, 720, fin(f, like, next))} ${lerp(1400, 1110, fin(f, like, next))} l0 60 l16 -14 l14 30 l12 -6 l-14 -30 l22 0Z`} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <Grade id="b4b-g" tint="#B0A0FF" tintO={0.04} vig={0.36} />
  </Shot>
}

// # shot 4d: the one master e-book sends copies to a row of buyers' phones, each ticking SOLD
const Sell: React.FC<{ f: number; and: number; sell: number; next: number }> = ({ f, and, sell, next }) => {
  const xs = [150, 345, 540, 735, 930]
  const sends = xs.map((_, i) => sell + i * 5)
  return <Shot cam={push(f, and, next, 540, 960, 1.0, 1.05)}>
    <defs><radialGradient id="b4c-bg" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stopColor="#FFE6B0" /><stop offset="1" stopColor="#F29A73" /></radialGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#b4c-bg)" />
    <Rays id="b4c-r" x={540} y={520} angle={0} len={1100} n={6} color="#FFF6D8" o={0.2} />
    {/* a big dotted globe behind = buyers everywhere */}
    <circle cx={540} cy={640} r={430} fill="#FFFFFF" opacity={0.18} stroke={INK} strokeOpacity={0.25} strokeWidth={5} />
    {Array.from({ length: 15 }, (_, r) => Array.from({ length: 15 }, (_, k) => { const x = 540 - 400 + k * 57, y = 640 - 400 + r * 57; const d = Math.hypot(x - 540, y - 640); const land = ((r * 7 + k * 3) % 5 < 2) || (r > 4 && r < 9 && k > 2 && k < 6) || (r > 6 && k > 9 && k < 12); return d < 400 && land ? <circle key={`${r}-${k}`} cx={x} cy={y} r={9} fill={TEAL} opacity={0.35} /> : null }))}
    {[[200, 380], [880, 420], [170, 900], [910, 930], [760, 230], [320, 210]].map(([px, py], i) => <g key={i} transform={`translate(${px} ${py})`} opacity={pop(f, and + i * 3, 6)}><path d="M0 30 C-40 0 -30 -30 0 -14 C30 -30 40 0 0 30Z" fill={CORAL} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={0} y={1420} width={1080} height={500} fill="#E88A64" opacity={0.6} />
    {/* the master copy on a glowing pedestal */}
    <g transform="translate(540 760)">
      <ellipse cx={0} cy={0} rx={200} ry={44} fill={GOLD_L} opacity={0.6} />
      <path d="M-150 0 L150 0 L120 120 L-120 120Z" fill={TEAL} stroke={INK} strokeWidth={6} />
      <g transform={`translate(0 0) scale(${1.3 + 0.06 * Math.sin(clamp01((f - and) / 20) * Math.PI)})`}><EBook /></g>
    </g>
    {/* five phones in a neat row, each receiving a copy then showing SOLD */}
    {xs.map((x, i) => {
      const t = clamp01((f - sends[i]) / 10)
      const got = f >= sends[i] + 10
      return <g key={i}>
        {t > 0 && t < 1 && <g transform={`translate(${lerp(540, x, t)} ${lerp(700, 1150, t) - Math.sin(t * Math.PI) * 120}) scale(0.35)`}><EBook /></g>}
        <Phone x={x} y={1260} s={0.95} glow={got ? 1 : 0}>
          {got ? <><rect x={-62} y={-116} width={124} height={232} fill={MINT_L} /><circle cy={-20} r={40} fill={MINT_D} stroke={INK} strokeWidth={4} /><path d="M-18 -20 L-4 -4 L22 -34" stroke="#FFF" strokeWidth={8} fill="none" strokeLinecap="round" /><text y={60} textAnchor="middle" fill={MINT_D} style={BB(40)}>SOLD</text></>
            : <><rect x={-50} y={-90} width={100} height={14} rx={7} fill="#DDE4EE" /><rect x={-50} y={-60} width={70} height={14} rx={7} fill="#DDE4EE" /></>}
        </Phone>
      </g>
    })}
    <Grade id="b4c-g" tint="#FFC890" tintO={0.04} vig={0.32} />
  </Shot>
}

// # shot 4e: the work is upfront: 2 a.m., three empty mugs lined up, you stretching at the desk
const Upfront: React.FC<{ f: number; s20: number; upfront: number; next: number }> = ({ f, s20, upfront, next }) => {
  const hero = P(320, 1420, 1.25)
  return <Shot cam={push(f, s20, next, 560, 1000, 1.14, 1.2)}>
    <NightDesk id="b4d" clockH={2} />
    <rect x={240} y={1060} width={170} height={200} rx={28} fill={TEAL_D} stroke={INK} strokeWidth={6} />
    <Cast who="hero" pose={act(f, [[s20, 'typeSit', 'thinking'], [upfront, 'typeSit', 'worried']])} at={hero} f={f} />
    <Desk x={640} y={1180} w={560} c={WOOD} />
    <Laptop x={640} y={1176} s={0.9} glow={0.8}>
      {[-60, -30, 0, 30, 60].map((y, i) => <rect key={i} x={-120} y={y - 8} width={i % 2 ? 170 : 230} height={14} rx={7} fill="#C8D8E4" />)}
    </Laptop>
    {/* three empty mugs in a neat row = a long night */}
    {[820, 880, 940].map((mx, i) => <Mug key={mx} x={mx} y={1172} s={0.55} c={[CORAL, GOLD, TEAL][i]} />)}
    {/* stack of sketches, neatly squared */}
    <g transform="translate(430 1170)">{[0, 1, 2].map((i) => <rect key={i} x={-60} y={-12 - i * 8} width={120} height={14} rx={2} fill={i % 2 ? CREAM : '#FFFFFF'} stroke={INK} strokeWidth={3} />)}</g>
    <FloorLamp x={80} y={1260} s={1.1} />
    <Grade id="b4d-g" tint="#7A7AFF" tintO={0.06} vig={0.42} />
  </Shot>
}

// # shot 4f: months later you sit in a hanging egg chair on the beach; sale notes keep landing in one neat column
const Beach: React.FC<{ f: number; but: number; ats: number[]; next: number }> = ({ f, but, ats, next }) => {
  const hero = P(540, 1290, 1.0)
  return <Shot cam={push(f, but, next, 540, 980, 1.02, 1.07)}>
    <defs><linearGradient id="b4e-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5EC4F0" /><stop offset="1" stopColor="#D8F6FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1100} fill="url(#b4e-sky)" />
    <circle cx={880} cy={220} r={90} fill="#FFF2A0" />
    {[[200, 260], [620, 180]].map(([cx, cy], i) => <g key={i} fill="#FFFFFF" opacity={0.9}><ellipse cx={cx} cy={cy} rx={100} ry={30} /><ellipse cx={cx + 40} cy={cy - 20} rx={60} ry={26} /></g>)}
    <rect x={0} y={980} width={1080} height={180} fill="#2EA8C8" />
    {[1010, 1050, 1090].map((wy, i) => <path key={wy} d={`M${80 + i * 60} ${wy} q40 -14 80 0 M${560 + i * 40} ${wy + 10} q40 -14 80 0`} stroke="#BFF0FF" strokeWidth={6} fill="none" />)}
    <path d="M0 1150 Q540 1100 1080 1150 V1920 H0Z" fill="#F6DDA8" />
    {[[200, 1500], [780, 1700], [420, 1800]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={sy} rx={30} ry={8} fill="#E0C080" />)}
    {/* a palm on the right with a long branch; a rattan egg chair hangs from it; you sit inside */}
    <path d="M930 1460 Q960 900 900 470" stroke={WOOD_D} strokeWidth={40} fill="none" strokeLinecap="round" />
    {[-70, -30, 10, 50, 90, 130].map((r, k) => <path key={k} d="M900 470 q100 -20 200 70" stroke={MINT_D} strokeWidth={30} fill="none" strokeLinecap="round" transform={`rotate(${r * 1.8} 900 470)`} />)}
    <path d="M900 560 Q700 520 520 560" stroke={WOOD_D} strokeWidth={22} fill="none" strokeLinecap="round" />
    <line x1={540} y1={560} x2={540} y2={760} stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${wob(f, but, 2.5, 50)} 540 560)`}>
      {/* back shell of the egg chair */}
      <ellipse cx={540} cy={1010} rx={220} ry={270} fill="#E8C88A" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={540} cy={1010} rx={220 - i * 28} ry={270 - i * 30} fill="none" stroke="#C8A060" strokeWidth={4} />)}
      <ellipse cx={540} cy={1000} rx={170} ry={210} fill="#F4D8A0" stroke={INK} strokeWidth={5} />
      <ellipse cx={540} cy={1060} rx={150} ry={80} fill={CORAL} stroke={INK} strokeWidth={5} />
      <circle cx={540} cy={750} r={22} fill={GOLD_D} stroke={INK} strokeWidth={5} />
      <Cast who="hero" pose={act(f, [[but, 'sit', 'smiling'], [ats[1], 'sit', 'smug']])} at={hero} f={f} shadow={false} />
      {/* front rim of the seat over your hips */}
      <path d="M330 1090 Q540 1200 750 1090" stroke="#C8A060" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M330 1090 Q540 1200 750 1090" stroke={INK} strokeWidth={4} fill="none" />
    </g>
    <ellipse cx={540} cy={1420} rx={200} ry={30} fill="#000" opacity={0.15} />
    {/* beach towel + bag on the sand */}
    <path d="M90 1700 L420 1600 L520 1760 L180 1880Z" fill={TEAL} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 26} ${1712 + i * 50} L${450 + i * 26} ${1612 + i * 50}`} stroke={CREAM} strokeWidth={10} />)}
    {/* coconut drink in the sand */}
    <g transform="translate(740 1520)"><circle r={50} fill={WOOD} stroke={INK} strokeWidth={5} /><path d="M-10 -40 L20 -110" stroke={CORAL} strokeWidth={8} /><path d="M10 -50 l40 -30 l10 20Z" fill={MINT} stroke={INK} strokeWidth={3} /></g>
    {/* the sale notes: one tidy column of notification cards landing from the top */}
    {ats.map((a, i) => { const p = clamp01(spring(f, a, 10)); return <g key={i} transform={`translate(${290} ${300 + i * 120 - 30 * (1 - p)}) scale(1.05)`} opacity={pop(f, a, 6)}>
      <rect x={-190} y={-44} width={380} height={88} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-174} y={-30} width={60} height={60} rx={14} fill={CORAL} /><rect x={-160} y={-18} width={32} height={40} rx={4} fill={CREAM} />
      <path d="M-90 -20 h20 l14 40 h60 l12 -30 h-80" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" /><circle cx={-50} cy={30} r={7} fill={INK} /><circle cx={-6} cy={30} r={7} fill={INK} /><Coin x={70} y={0} s={1.1} /><path d="M120 -10 l12 0 M126 -16 l0 12" stroke={MINT_D} strokeWidth={6} />
    </g> })}
    <Grade id="b4e-g" tint="#FFE0A0" tintO={0.04} vig={0.28} />
  </Shot>
}

const In4: React.FC = () => <g>
  <rect x={-110} y={-400} width={220} height={400} fill="#3A3A6A" />
  <g transform="translate(0 -110) scale(0.9)"><EBook /></g>
  {[-80, 80].map((x) => <circle key={x} cx={x} cy={-330} r={6} fill="#FFF" />)}
</g>

const PiI4: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), s18 = c('s18'), s19 = c('s19'), once = c('s19:once'), like = c('s19:like')
  const ats = [c('s19:ebook'), c('s19:template'), c('s19:planner'), c('s19:course')]
  const and = c('s19:and'), sell = c('s19:sell'), s20 = c('s20'), upfront = c('s20:upfront'), but = c('s20:but')
  const notes = [c('s20:sales'), c('s20:long'), c('s20:after'), c('s20:created')]
  const end = c('s21')
  const shot = cut(f, [[s17, 'card'], [s19, 'create'], [like, 'products'], [and, 'sell'], [s20, 'upfront'], [but, 'beach']] as [number, string][])
  if (shot === 'card') return <Card f={f} n={4} num={s17} title={s18} next={s19} name="DIGITAL PRODUCTS" c="#7A6AC8" tint="#B8A0E0" side="R" inside={<In4 />} id="c4" />
  if (shot === 'create') return <Create f={f} s19={s19} once={once} next={like} />
  if (shot === 'products') return <Products f={f} like={like} ats={ats} next={and} />
  if (shot === 'sell') return <Sell f={f} and={and} sell={sell} next={s20} />
  if (shot === 'upfront') return <Upfront f={f} s20={s20} upfront={upfront} next={but} />
  return <Beach f={f} but={but} ats={notes} next={end} />
}

// ============================================================ WAY 5 — YOUTUBE CONTENT
// # shot 5b: your home studio: camera on a tripod, ring light, mic, RED rec dot
const Studio: React.FC<{ f: number; s23: number; videos: number; next: number }> = ({ f, s23, videos, next }) => {
  const hero = P(700, 1420, 1.2)
  const rec = pop(f, videos, 6)
  return <Shot cam={push(f, s23, next, 560, 1000, 1.08, 1.14)}>
    <Room id="b5a" wall={['#2E9C9A', '#8FD8D2']} floor={['#8A6A5A', '#6A4E42']} floorY={1260} stripes={false}>
      {/* acoustic panels + neon play sign + shelves */}
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, k) => <rect key={`${r}${k}`} x={560 + k * 150} y={260 + r * 150} width={130} height={130} rx={10} fill={(r + k) % 2 ? TEAL_D : '#25807E'} stroke={INK} strokeWidth={4} />))}
      <g transform="translate(240 380)"><rect x={-130} y={-90} width={260} height={180} rx={44} fill="none" stroke={CORAL} strokeWidth={14} /><path d="M-30 -46 L50 0 L-30 46Z" fill={CORAL} /><rect x={-150} y={-110} width={300} height={220} rx={60} fill={CORAL} opacity={0.15} /></g>
      <Shelf x={240} y={720} w={300} />
    </Room>
    <Rug x={620} y={1460} rx={400} c={PLUM} c2={GOLD} />
    {/* stool + you talking to camera */}
    <Cast who="hero" pose={act(f, [[s23, 'waveA', 'smiling'], [videos, 'talk', 'smiling']])} at={hero} f={f} flip />
    {/* ring light */}
    <g transform="translate(940 820)"><circle r={110} fill="none" stroke="#FFFFFF" strokeWidth={26} /><circle r={110} fill="none" stroke={INK} strokeWidth={4} /><circle r={150} fill="#FFFFFF" opacity={0.12} /><line x1={0} y1={110} x2={0} y2={600} stroke={INK} strokeWidth={8} /></g>
    {/* camera on tripod facing you */}
    <g transform="translate(300 1440)"><path d="M0 -420 L-110 0 M0 -420 L110 0 M0 -420 L0 0" stroke={INK} strokeWidth={10} />
      <rect x={-110} y={-560} width={180} height={130} rx={16} fill="#2A3044" stroke={INK} strokeWidth={6} /><rect x={70} y={-530} width={70} height={70} rx={10} fill="#3A4256" stroke={INK} strokeWidth={5} /><circle cx={140} cy={-495} r={28} fill="#5A6A8A" stroke={INK} strokeWidth={4} />
      <circle cx={-80} cy={-534} r={12} fill={CORAL} opacity={0.3 + 0.7 * rec} />{rec > 0 && <text x={-58} y={-524} fill={CORAL} style={BB(30)}>REC</text>}</g>
    {/* mic on a boom arm */}
    <path d="M1040 300 L860 520" stroke={INK} strokeWidth={10} /><rect x={820} y={510} width={50} height={90} rx={24} fill="#3A3A48" stroke={INK} strokeWidth={5} transform="rotate(-30 845 555)" />
    <Grade id="b5a-g" tint="#A0FFE0" tintO={0.04} vig={0.34} />
  </Shot>
}

// # shot 5c: an apartment block at night: window after window lights up with someone watching your video; MONTHS → YEARS later
const Viewers: React.FC<{ f: number; that: number; months: number; years: number; next: number }> = ({ f, that, months, years, next }) => {
  const wins = Array.from({ length: 12 }, (_, i) => ({ c: i % 3, r: Math.floor(i / 3) }))
  const order = [4, 1, 9, 6, 0, 11, 3, 7, 10, 2, 8, 5]
  const who = ['hero', 'guest', 'guest2', 'roomie', 'roomie2', 'coder', 'buyer', 'worker']
  return <Shot cam={push(f, that, next, 540, 900, 1.0, 1.05)}>
    <defs><linearGradient id="b5b-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#161C3C" /><stop offset="1" stopColor="#3A3A70" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#b5b-sky)" />
    <circle cx={900} cy={160} r={60} fill="#FFF3C8" />
    {[[80, 120], [260, 240], [460, 90], [700, 220], [1000, 330]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3} fill="#FFF" />)}
    {/* the building */}
    <rect x={90} y={250} width={900} height={1250} fill="#C8846A" stroke={INK} strokeWidth={7} />
    <rect x={70} y={230} width={940} height={40} fill="#A86A52" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M90 ${290 + i * 48} H990`} stroke="#000" strokeOpacity={0.05} strokeWidth={4} />)}
    {wins.map(({ c, r }, i) => {
      const k = order.indexOf(i), lit = pop(f, that + k * 4, 6)
      const x = 240 + c * 300, y = 400 + r * 270
      return <g key={i}>
        <rect x={x - 110} y={y - 90} width={220} height={190} rx={6} fill={lit > 0.5 ? '#3A4A80' : '#2A2E50'} stroke={INK} strokeWidth={5} />
        {lit > 0 && <g opacity={lit}>
          <rect x={x - 104} y={y - 84} width={208} height={178} fill="#8FD8F2" opacity={0.25} />
          {/* the viewer, from the chest up, facing the glowing screen */}
          <Cast who={who[i % who.length]} pose={act(f, [[that, 'idle', 'smiling']])} at={{ x: x - 40, y: y + 230, scale: 0.5 }} f={f} shadow={false} />
          <rect x={x + 10} y={y - 40} width={86} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <rect x={x + 16} y={y - 34} width={74} height={48} fill={CORAL} /><path d={`M${x + 46} ${y - 22} L${x + 64} ${y - 10} L${x + 46} ${y + 2}Z`} fill="#FFF" />
        </g>}
        <rect x={x - 110} y={y + 100} width={220} height={14} fill={CREAM} stroke={INK} strokeWidth={3} />
        {/* mask the viewer below the sill */}
        <rect x={x - 116} y={y + 114} width={232} height={150} fill="#C8846A" />
      </g>
    })}
    <rect x={0} y={1500} width={1080} height={420} fill="#2A2A3A" />
    <Label x={540} y={140} text={f >= years ? 'YEARS LATER' : 'MONTHS LATER'} bg={GOLD} o={pop(f, months, 6)} s={0.95 * clamp01(spring(f, f >= years ? years : months, 10))} />
    <Grade id="b5b-g" tint="#7A8AFF" tintO={0.05} vig={0.4} />
  </Shot>
}

// # shot 5d: you qualify: the checklist ticks and the MONETISED gate swings open
const Qualify: React.FC<{ f: number; s24: number; qualify: number; mon: number; next: number }> = ({ f, s24, qualify, mon, next }) => {
  const hero = P(540, 1460, 1.15)
  const open = pop(f, mon, 14)
  const ticks = [qualify, qualify + 8]
  return <Shot cam={push(f, s24, next, 540, 980, 1.02, 1.08)}>
    <defs><linearGradient id="b5c-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6A27A" /><stop offset="1" stopColor="#FFE8C0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#b5c-sky)" />
    <path d="M0 1100 Q270 1020 540 1100 T1080 1100 V1920 H0Z" fill="#8CC79A" />
    <path d="M380 1920 L480 1100 L600 1100 L700 1920Z" fill="#E8D6B0" stroke={INK} strokeWidth={4} />
    {/* golden glow behind the gate */}
    <ellipse cx={540} cy={860} rx={360} ry={360} fill={GOLD_L} opacity={0.3 + 0.4 * open} />
    {/* the gate: two pillars, arch with a play-button crest, two swinging leaves */}
    {[220, 860].map((px) => <g key={px}><rect x={px - 50} y={620} width={100} height={700} fill={CREAM} stroke={INK} strokeWidth={6} /><rect x={px - 64} y={600} width={128} height={40} rx={8} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={px} cy={580} r={30} fill={GOLD} stroke={INK} strokeWidth={5} /></g>)}
    <path d="M270 660 Q540 420 810 660" stroke={GOLD_D} strokeWidth={26} fill="none" />
    <g transform="translate(540 500)"><rect x={-90} y={-60} width={180} height={120} rx={36} fill={CORAL} stroke={INK} strokeWidth={6} /><path d="M-24 -32 L36 0 L-24 32Z" fill="#FFF" /></g>
    {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 270} 0) scale(${d * (1 - 0.8 * open)} 1)`}>
      <rect x={-270} y={700} width={270} height={600} fill="none" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-260 + i * 38} y={720} width={12} height={580} fill={GOLD_D} stroke={INK} strokeWidth={2} />)}
      <rect x={-270} y={760} width={270} height={16} fill={GOLD} stroke={INK} strokeWidth={3} /><rect x={-270} y={1200} width={270} height={16} fill={GOLD} stroke={INK} strokeWidth={3} />
    </g>)}
    {/* the checklist board on a stand */}
    <g transform="translate(860 1300)"><rect x={-10} y={-200} width={20} height={200} fill={WOOD_D} />
      <rect x={-190} y={-470} width={380} height={290} rx={16} fill={CREAM} stroke={INK} strokeWidth={6} />
      {['1,000 SUBS', '4,000 HOURS'].map((t, i) => <g key={t} transform={`translate(0 ${-390 + i * 110})`}>
        <rect x={-160} y={-36} width={70} height={70} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        {f >= ticks[i] && <path d="M-148 0 L-128 22 L-96 -24" stroke={MINT_D} strokeWidth={12} fill="none" strokeLinecap="round" opacity={pop(f, ticks[i], 4)} />}
        <text x={-70} y={18} fill={INK} style={BB(48)}>{t}</text>
      </g>)}
    </g>
    <Cast who="hero" pose={act(f, [[s24, 'idle', 'thinking'], [qualify, 'lookFar', 'smiling'], [mon, 'celebrate', 'smiling']])} at={hero} f={f} />
    <Label x={540} y={290} text="MONETISED" bg={MINT} o={pop(f, mon + 4, 6)} s={clamp01(spring(f, mon + 4, 12))} />
    <Grade id="b5c-g" tint="#FFD8A0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 5e: a dusty attic: an old TV still plays your 2-year-old video and ad coins drip out of it into a jar
const OldVideo: React.FC<{ f: number; older: number; ats: number[]; next: number }> = ({ f, older, ats, next }) => {
  const drops = ats.flatMap((a) => [a, a + 6]).filter((a) => a < next - 10)
  const landed = drops.filter((a) => f >= a + 10).length
  return <Shot cam={push(f, older, next, 540, 1000, 1.04, 1.1)}>
    {/* attic: slanted beams, round window, dust motes */}
    <rect x={0} y={0} width={1080} height={1920} fill="#8A6A58" />
    <path d="M0 0 L540 0 L0 700Z M1080 0 L540 0 L1080 700Z" fill="#6A4E40" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + i * 110} 0 L0 ${200 + i * 190} M${960 - i * 110} 0 L1080 ${200 + i * 190}`} stroke={WOOD_D} strokeWidth={22} />)}
    <g transform="translate(540 300)"><circle r={130} fill="#FFE6A8" stroke={WOOD_D} strokeWidth={20} /><path d="M0 -130 V130 M-130 0 H130" stroke={WOOD_D} strokeWidth={12} /></g>
    <Rays id="b5d-r" x={540} y={300} angle={18} len={1300} n={4} color="#FFE8B0" o={0.2} />
    <rect x={0} y={1280} width={1080} height={640} fill="#6A5040" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${1300 + i * 90} H1080`} stroke="#4E3A30" strokeWidth={5} />)}
    {/* old trunks + a lamp shade = the forgotten stuff */}
    <g transform="translate(160 1360)"><rect x={-120} y={-160} width={240} height={160} rx={10} fill={WOOD} stroke={INK} strokeWidth={5} /><path d="M-120 -160 Q0 -220 120 -160" fill={WOOD_D} stroke={INK} strokeWidth={5} /><rect x={-10} y={-120} width={20} height={34} fill={GOLD} stroke={INK} strokeWidth={3} /></g>
    {/* the old TV on a crate, cobweb in the corner */}
    <g transform="translate(560 1290)">
      <rect x={-150} y={-120} width={300} height={120} fill={WOOD_D} stroke={INK} strokeWidth={5} />
      <rect x={-230} y={-440} width={400} height={320} rx={30} fill={WOOD} stroke={INK} strokeWidth={7} />
      <rect x={-200} y={-410} width={300} height={260} rx={24} fill="#8FD8F2" stroke={INK} strokeWidth={5} />
      <rect x={-180} y={-390} width={260} height={190} rx={10} fill={CORAL} />
      <path d="M-80 -330 L-10 -290 L-80 -250Z" fill="#FFF" />
      <rect x={-180} y={-196} width={260} height={10} fill="#FFFFFF" opacity={0.5} /><rect x={-180} y={-196} width={190} height={10} fill={CORAL} />
      {[-370, -300].map((ky) => <circle key={ky} cx={130} cy={ky} r={18} fill={GOLD} stroke={INK} strokeWidth={4} />)}
      <path d="M-230 -440 L-130 -440 M-230 -440 L-230 -340 M-230 -440 L-150 -360 M-200 -440 Q-210 -400 -230 -390 M-170 -440 Q-190 -380 -230 -360" stroke="#FFFFFF" strokeWidth={2.5} opacity={0.7} fill="none" />
      <Label x={-50} y={-490} text="2 YEARS AGO" bg={CREAM} s={0.75} />
    </g>
    {/* ad coins drip out of the screen one by one into the jar */}
    {drops.map((a, i) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Coin key={i} {...arc({ x: 600, y: 1000 }, { x: 870, y: 1240 }, t, 100)} s={0.8} spin={t * 6} /> : null })}
    <Jar x={870} y={1380} s={0.85} fill={0.2 + landed * 0.1} label="ADS" />
    <Grade id="b5d-g" tint="#FFC080" tintO={0.06} vig={0.42} />
  </Shot>
}

const In5: React.FC = () => <g>
  <rect x={-110} y={-400} width={220} height={400} fill={TEAL_L} />
  <rect x={-80} y={-260} width={160} height={110} rx={30} fill={CORAL} stroke={INK} strokeWidth={5} />
  <path d="M-20 -232 L30 -205 L-20 -178Z" fill="#FFF" />
  <Coin x={60} y={-80} s={0.9} />
</g>

const PiI5: React.FC<PieceProps> = ({ f, c }) => {
  const s21 = c('s21'), s22 = c('s22'), s23 = c('s23'), videos = c('s23:videos'), that = c('s23:that'), months = c('s23:months'), years = c('s23:years')
  const s24 = c('s24'), qualify = c('s24:qualify'), mon = c('s24:monetisation'), older = c('s24:older')
  const ats = [c('s24:keep'), c('s24:generating'), c('s24:advertising'), c('s24:revenue')]
  const end = c('s25')
  const shot = cut(f, [[s21, 'card'], [s23, 'studio'], [that, 'viewers'], [s24, 'qualify'], [older, 'old']] as [number, string][])
  if (shot === 'card') return <Card f={f} n={5} num={s21} title={s22} next={s23} name="YOUTUBE CONTENT" c={MINT_D} tint="#90C890" side="L" inside={<In5 />} id="c5" nameBg={CORAL} />
  if (shot === 'studio') return <Studio f={f} s23={s23} videos={videos} next={that} />
  if (shot === 'viewers') return <Viewers f={f} that={that} months={months} years={years} next={s24} />
  if (shot === 'qualify') return <Qualify f={f} s24={s24} qualify={qualify} mon={mon} next={older} />
  return <OldVideo f={f} older={older} ats={ats} next={end} />
}

export const PI_ITEMS_B = [
  makePiece('pi-i3', 'Way 3 rental properties: door 3 opens on a little house; on a suburban street the agent hands you keys and FOR SALE flips to SOLD; a moving van, tenants carry boxes in and FOR RENT flips to RENTED; at the door on rent day the tenant hands you a RENT envelope',
    { canvas: 'tall', mood: 'light', Component: PiI3,
      beats: [...beat('s14', ['']), ...beat('s15', ['']), ...beat('s16', ['', 'buy', 'property', 'rent', 'and', 'collect'])],
      scenes: [
        S('s14', 'door three', ['numbered door', 'atrium wall', 'neighbour doors', 'house inside']),
        S('s16', 'street buy house', ['house', 'sold sign', 'agent', 'keys', 'street', 'hedges']),
        S('s16:rent', 'tenants move in', ['moving van', 'tenants', 'boxes', 'rented sign', 'house']),
        S('s16:and', 'rent day door', ['front door', 'rent envelope', 'tenant', 'calendar', 'plant']),
      ], sfx: [] }),
  makePiece('pi-i4', 'Way 4 digital products: door 4 opens on an e-book; at night you build an e-book on your laptop; a glowing online shop shelf where an e-book, template, planner and course pop onto pedestals on their words; the master e-book flies copies to a row of five phones that each tick SOLD; at 2 a.m. three empty mugs as you slump; months later you sit in a hanging egg chair on the beach while NEW SALE notes land in one tidy column',
    { canvas: 'tall', mood: 'light', Component: PiI4,
      beats: [...beat('s17', ['']), ...beat('s18', ['']), ...beat('s19', ['', 'once', 'like', 'ebook', 'template', 'planner', 'course', 'and', 'sell']), ...beat('s20', ['', 'upfront', 'but', 'sales', 'long', 'after', 'created'])],
      scenes: [
        S('s17', 'door four', ['numbered door', 'atrium wall', 'neighbour doors', 'e-book inside']),
        S('s19', 'night desk create', ['desk', 'laptop e-book', 'night window', 'bookshelf', 'mug', 'floor lamp']),
        S('s19:like', 'online shop shelf', ['browser shop', 'e-book', 'template', 'planner', 'course', 'buy buttons']),
        S('s19:and', 'copies to phones', ['master e-book', 'pedestal', 'five phones', 'sold ticks', 'rays']),
        S('s20', 'two am desk', ['desk', 'three mugs', 'laptop', 'clock', 'sketches']),
        S('s20:but', 'beach egg chair', ['hanging egg chair', 'palms', 'sea', 'sale notifications', 'coconut drink']),
      ], sfx: [] }),
  makePiece('pi-i5', 'Way 5 YouTube: door 5 opens on a play button; your home studio with camera, ring light and mic, REC on; an apartment block at night where window after window lights up with someone watching your video, MONTHS then YEARS later; a golden gate with a 1,000 SUBS / 4,000 HOURS checklist ticks and swings open, MONETISED; in a dusty attic an old TV plays your 2-year-old video and ad coins drip one by one into an ADS jar',
    { canvas: 'tall', mood: 'light', Component: PiI5,
      beats: [...beat('s21', ['']), ...beat('s22', ['']), ...beat('s23', ['', 'videos', 'that', 'months', 'years']), ...beat('s24', ['', 'qualify', 'monetisation', 'older', 'keep', 'generating', 'advertising', 'revenue'])],
      scenes: [
        S('s21', 'door five', ['numbered door', 'atrium wall', 'neighbour doors', 'play button inside']),
        S('s23', 'home studio', ['camera tripod', 'ring light', 'mic', 'acoustic panels', 'neon play sign']),
        S('s23:that', 'apartment viewers', ['apartment block', 'lit windows', 'viewers', 'screens', 'moon']),
        S('s24', 'monetised gate', ['golden gate', 'checklist board', 'path', 'play crest']),
        S('s24:older', 'attic old tv', ['old tv', 'ads jar', 'trunk', 'round window', 'beams']),
      ], sfx: [] }),
]
