// ============================================================
// "7 Realistic Ways to Earn Passive Income" (2026-12-21) — WAY 6 (affiliate, s25–s28) and WAY 7 (business, s29–s32).
// Shot per phrase, hard cuts, every shot its own dressed set. NO PILE-UPS: bricks go up in neat courses, boxes ride a
// conveyor in a row, sticky notes move one by one to DONE.
// Surprise beats: the viewer's tap turns into a REF tag that follows the sale; the shop is busy in the top half while
// you fish in the bottom half; the task board clears itself.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam, handOf, type At } from '../story/kit'
import {
  INK, GOLD, GOLD_D, GOLD_L, MINT, MINT_D, MINT_L, TEAL, TEAL_D, TEAL_L, PEACH, PEACH_D, CORAL, CREAM, PLUM, NAVY, WOOD, WOOD_D, BB,
  pop, spring, fin, push, wob, arc, Shadow, Label, Coin, Jar, Phone, Laptop, Calendar, Plant, Picture, Window, Room,
  FloorLamp, Shelf, Rug, Clock, Mug, Desk, Sofa,
} from './props'
import { Card } from './cards'
import { beat, S } from './hook'

const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })

// # over-ear headphones (the product you recommend)
const Headphones: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-70 10 Q-70 -80 0 -80 Q70 -80 70 10" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M-70 10 Q-70 -80 0 -80 Q70 -80 70 10" fill="none" stroke={CORAL} strokeWidth={10} strokeLinecap="round" />
    {[-1, 1].map((d) => <g key={d}><rect x={d * 70 - 26} y={-10} width={52} height={74} rx={22} fill={CORAL} stroke={INK} strokeWidth={5} /><rect x={d * 70 - 14} y={2} width={28} height={50} rx={12} fill="#C84A40" /></g>)}
  </g>
)

// ============================================================ WAY 6 — AFFILIATE MARKETING
// # shot 6b: you recommend the headphones to camera; a 5-star card and the product box beside you
const Recommend: React.FC<{ f: number; s27: number; products: number; services: number; next: number }> = ({ f, s27, products, services, next }) => {
  const hero = P(380, 1440, 1.25)
  const pose = act(f, [[s27, 'holdUp', 'smiling'], [services, 'present', 'smiling']])
  const hand = handOf(pose, hero)
  return <Shot cam={push(f, s27, next, 540, 1000, 1.08, 1.13)}>
    <Room id="c6a" wall={['#FFD8B8', '#FFF0E0']} floor={['#C49470', '#A87652']} floorY={1270} wains="#F6B890">
      <Window id="c6a-w" x={540} y={460} w={360} h={360} kind="day" curtain={TEAL} />
      <Shelf x={170} y={640} w={240} /><Shelf x={910} y={640} w={240} />
      <Picture x={170} y={380} w={150} h={120} art="sun" />
    </Room>
    <Plant x={1000} y={1280} s={1.2} />
    {/* side table with the product box and a 5-star review card */}
    <g transform="translate(800 1300)">
      <rect x={-150} y={-140} width={300} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={5} /><rect x={-130} y={-120} width={20} height={120} fill={WOOD_D} /><rect x={110} y={-120} width={20} height={120} fill={WOOD_D} />
      <rect x={-120} y={-330} width={170} height={190} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} /><Headphones x={-35} y={-240} s={0.7} />
      <g transform="translate(110 -230)" opacity={pop(f, products, 8)}><rect x={-60} y={-90} width={120} height={180} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(0 ${-60 + i * 30}) scale(0.55)`} d="M0 -20 L6 -6 L20 -6 L9 3 L13 18 L0 9 L-13 18 L-9 3 L-20 -6 L-6 -6Z" fill={GOLD} stroke={INK} strokeWidth={3} />)}</g>
    </g>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the headphones held up in your hand */}
    <Headphones x={hand.x} y={hand.y - 30} s={0.9} rot={-8} />
    {pop(f, s27 + 4, 6) > 0 && [0, 1, 2].map((i) => <path key={i} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z" transform={`translate(${hand.x + [-90, 80, 30][i]} ${hand.y - [90, 70, 150][i]}) scale(${clamp01(spring(f, s27 + 4 + i * 4, 10))})`} fill={GOLD_L} stroke={INK} strokeWidth={3} />)}
    {/* the phone camera on a mini tripod filming you (foreground) */}
    <g transform="translate(140 1640)"><path d="M0 -200 L-60 0 M0 -200 L60 0" stroke={INK} strokeWidth={8} /><Phone x={0} y={-300} s={0.75} rot={8}><rect x={-62} y={-116} width={124} height={232} fill={TEAL_L} /><circle cx={40} cy={-96} r={8} fill={CORAL} /></Phone></g>
    <Grade id="c6a-g" tint="#FFD8A0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 6c: a viewer's phone close-up: she taps YOUR LINK; the shop opens with a REF tag in your name; BUY ✓
const Purchase: React.FC<{ f: number; s28: number; purchase: number; through: number; referral: number; next: number }> = ({ f, s28, purchase, through, referral, next }) => {
  const shop = f >= through
  const bought = f >= referral + 6
  const tap = clamp01((f - purchase) / 10)
  return <Shot cam={push(f, s28, next, 540, 960, 1.0, 1.05)}>
    {/* her cosy living room behind, softly coloured */}
    <rect x={0} y={0} width={1080} height={1920} fill="#C8A0D8" />
    <Window id="c6b-w" x={240} y={420} w={300} h={360} kind="dusk" curtain={GOLD_D} />
    <Picture x={820} y={380} w={200} h={150} art="abstract" />
    <FloorLamp x={1000} y={1260} s={1.1} />
    <Sofa x={540} y={1320} w={900} c={TEAL} c2={TEAL_D} />
    <rect x={0} y={0} width={1080} height={1920} fill="#2A1A3A" opacity={0.25} />
    {/* her hand holding the big phone (sleeve + fingers) */}
    <g transform="translate(540 1000)">
      <path d="M150 400 L330 900 L560 900 L380 360Z" fill={GOLD} stroke={INK} strokeWidth={6} />
      <ellipse cx={180} cy={370} rx={110} ry={80} fill="#E8B898" stroke={INK} strokeWidth={6} />
    </g>
    <Phone x={540} y={960} s={2.8} rot={-2} glow={1}>
      {!shop ? <g>
        {/* your video playing with the link under it */}
        <rect x={-62} y={-116} width={124} height={80} fill={TEAL_L} />
        <Headphones x={0} y={-70} s={0.32} />
        <rect x={-54} y={-26} width={108} height={10} rx={5} fill="#DDE4EE" />
        <rect x={-54} y={-10} width={70} height={10} rx={5} fill="#DDE4EE" />
        <rect x={-50} y={14} width={100} height={30} rx={15} fill={tap > 0 ? MINT_D : CORAL} stroke={INK} strokeWidth={2} />
        <text y={36} textAnchor="middle" fill="#FFF" style={BB(18)}>MY LINK</text>
        {tap > 0 && <circle cx={0} cy={29} r={10 + 30 * tap} fill="none" stroke={MINT_D} strokeWidth={3} opacity={1 - tap} />}
        <rect x={-54} y={60} width={108} height={40} rx={6} fill="#F0F2F6" />
      </g> : <g>
        {/* the shop's checkout, with your REF tag */}
        <rect x={-62} y={-116} width={124} height={30} fill={NAVY} /><text y={-95} textAnchor="middle" fill="#FFF" style={BB(18)}>SHOP</text>
        <rect x={-50} y={-78} width={100} height={80} rx={6} fill={CREAM} /><Headphones x={0} y={-36} s={0.34} />
        <text x={-50} y={22} fill={INK} style={BB(18)}>HEADPHONES</text>
        <g opacity={pop(f, referral, 6)} transform={`translate(30 ${40 - 10 * (1 - pop(f, referral, 6))})`}><rect x={-32} y={-12} width={64} height={22} rx={6} fill={GOLD} stroke={INK} strokeWidth={2} /><text y={5} textAnchor="middle" fill={INK} style={BB(14)}>REF: YOU</text></g>
        <rect x={-50} y={70} width={100} height={30} rx={15} fill={bought ? MINT_D : CORAL} stroke={INK} strokeWidth={2} />
        <text y={92} textAnchor="middle" fill="#FFF" style={BB(18)}>{bought ? 'BOUGHT ✓' : 'BUY'}</text>
      </g>}
    </Phone>
    {/* her thumb taps on the cue */}
    <g transform={`translate(${shop ? 620 : 600} ${shop ? 1290 - 30 * pop(f, referral + 2, 5) : 1080 - 30 * Math.sin(tap * Math.PI)})`}><ellipse rx={50} ry={70} fill="#E8B898" stroke={INK} strokeWidth={6} transform="rotate(-30)" /><ellipse cx={-6} cy={-30} rx={22} ry={26} fill="#F6D0B8" transform="rotate(-30)" /></g>
    <Grade id="c6b-g" tint="#D0A0FF" tintO={0.04} vig={0.38} />
  </Shot>
}

// # shot 6d: the shop's till dings; a commission coin flies across the street into your jar
const Commission: React.FC<{ f: number; link: number; earn: number; commission: number; next: number }> = ({ f, link, earn, commission, next }) => {
  const hero = P(830, 1450, 1.15), clerk = P(260, 1450, 1.1)
  const flights = [earn, commission].map((a) => Math.min(a, next - 12))
  const landed = flights.filter((a) => f >= a + 12).length
  return <Shot cam={push(f, link, next, 540, 980, 1.02, 1.07)}>
    {/* left half: the shop interior with shelves of headphones; right half: your home office; a wall between */}
    <rect x={0} y={0} width={540} height={1300} fill="#F4D6B8" />
    <rect x={0} y={150} width={540} height={70} fill={NAVY} stroke={INK} strokeWidth={5} /><text x={270} y={205} textAnchor="middle" fill={CREAM} style={BB(56)}>THE SHOP</text>
    {[420, 620, 820].map((sy) => <g key={sy}><rect x={40} y={sy} width={460} height={16} fill={WOOD_D} stroke={INK} strokeWidth={4} />{[90, 210, 330, 450].map((hx) => <Headphones key={hx} x={hx} y={sy - 40} s={0.5} />)}</g>)}
    <rect x={540} y={0} width={540} height={1300} fill="#BFE0D8" />
    <Window id="c6c-w" x={810} y={460} w={280} h={320} kind="day" curtain={CORAL} />
    <rect x={520} y={0} width={40} height={1300} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={0} y={1290} width={1080} height={630} fill="#B88A6A" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M0 ${1320 + i * 100} H1080`} stroke={WOOD_D} strokeWidth={4} opacity={0.5} />)}
    {/* the counter + till */}
    <g transform="translate(300 1300)"><rect x={-230} y={-260} width={420} height={260} fill={WOOD} stroke={INK} strokeWidth={6} />
      <rect x={-120} y={-380} width={180} height={120} rx={10} fill="#5A6A8A" stroke={INK} strokeWidth={5} />
      <rect x={-100} y={-366} width={140} height={44} rx={4} fill={MINT_L} /><text x={-30} y={-334} textAnchor="middle" fill={MINT_D} style={BB(34)}>SOLD</text>
      {f >= earn && <ellipse cx={-30} cy={-400} rx={80} ry={30} fill={GOLD_L} opacity={0.6 * (1 - pop(f, earn + 6, 10))} />}</g>
    <Cast who="owner" pose={act(f, [[link, 'idle', 'smiling'], [earn, 'offer', 'smiling']])} at={clerk} f={f} />
    {/* your jar on your desk */}
    <rect x={640} y={1180} width={400} height={26} rx={6} fill={WOOD} stroke={INK} strokeWidth={5} />
    <Jar x={700} y={1180} s={0.7} fill={0.3 + landed * 0.18} label="COMMISSION" />
    <Cast who="hero" pose={act(f, [[link, 'idle', 'smiling'], [earn + 10, 'fistPump', 'smiling']])} at={hero} f={f} flip />
    {flights.map((a, i) => { const t = clamp01((f - a) / 12); return t > 0 && t < 1 ? <Coin key={i} {...arc({ x: 270, y: 900 }, { x: 700, y: 980 }, t, 240)} s={1} spin={t * 6} /> : null })}
    <Grade id="c6c-g" tint="#FFE0B0" tintO={0.05} vig={0.3} />
  </Shot>
}

const In6: React.FC = () => <g>
  <rect x={-110} y={-400} width={220} height={400} fill="#FFE0E8" />
  <Headphones x={0} y={-230} s={1} />
  {[-60, 0, 60].map((x, i) => <ellipse key={x} cx={x} cy={-80} rx={22} ry={14} fill="none" stroke={TEAL} strokeWidth={8} transform={`rotate(${i * 10 - 10} ${x} -80)`} />)}
</g>

const PiI6: React.FC<PieceProps> = ({ f, c }) => {
  const s25 = c('s25'), s26 = c('s26'), s27 = c('s27'), products = c('s27:products'), services = c('s27:services')
  const s28 = c('s28'), purchase = c('s28:purchase'), through = c('s28:unique'), referral = c('s28:referral'), link = c('s28:link'), earn = c('s28:earn'), commission = c('s28:commission'), end = c('s29')
  const shot = cut(f, [[s25, 'card'], [s27, 'rec'], [s28, 'buy'], [link, 'com']] as [number, string][])
  if (shot === 'card') return <Card f={f} n={6} num={s25} title={s26} next={s27} name="AFFILIATE MARKETING" c="#E27FB0" tint="#E8A0C0" side="R" inside={<In6 />} id="c6" nameBg={TEAL_L} />
  if (shot === 'rec') return <Recommend f={f} s27={s27} products={products} services={services} next={s28} />
  if (shot === 'buy') return <Purchase f={f} s28={s28} purchase={purchase} through={through} referral={referral} next={link} />
  return <Commission f={f} link={link} earn={earn} commission={commission} next={end} />
}

// ============================================================ WAY 7 — A BUSINESS THAT RUNS WITHOUT YOU
// # a gear (n teeth) turned by `a` degrees
const Gear: React.FC<{ x: number; y: number; r: number; a: number; c: string; n?: number }> = ({ x, y, r, a, c, n = 10 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={-r * 0.14} y={-r - r * 0.2} width={r * 0.28} height={r * 0.4} rx={4} fill={c} stroke={INK} strokeWidth={4} transform={`rotate(${(360 / n) * i})`} />)}
    <circle r={r} fill={c} stroke={INK} strokeWidth={6} />
    <circle r={r * 0.55} fill="none" stroke={INK} strokeOpacity={0.25} strokeWidth={6} />
    <circle r={r * 0.2} fill={CREAM} stroke={INK} strokeWidth={5} />
  </g>
)

// # shot 7b: the most work upfront: you haul bricks; the shop wall rises in neat courses
const Bricks: React.FC<{ f: number; s31: number; most: number; next: number }> = ({ f, s31, most, next }) => {
  const hero = P(lerp(260, 400, fin(f, s31, next)), 1460, 1.2)
  const courses = Math.round(lerp(4, 11, fin(f, s31, next)))
  return <Shot cam={push(f, s31, next, 560, 1000, 1.06, 1.12)}>
    <defs><linearGradient id="c7a-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6B06A" /><stop offset="1" stopColor="#FFE6B8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1320} fill="url(#c7a-sky)" />
    <circle cx={200} cy={240} r={100} fill="#FFF0A0" />
    <Rays id="c7a-r" x={200} y={240} angle={40} len={1400} n={4} color="#FFF0C0" o={0.2} />
    {/* a crane arm in the distance */}
    <path d="M920 1320 V260 M920 260 L560 260 M920 300 L640 260" stroke={GOLD_D} strokeWidth={18} fill="none" /><line x1={620} y1={260} x2={620} y2={500} stroke={INK} strokeWidth={4} /><rect x={590} y={500} width={60} height={40} fill={CORAL} stroke={INK} strokeWidth={4} />
    <rect x={0} y={1300} width={1080} height={620} fill="#C8A47A" />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={120 + i * 220} cy={1560 + (i % 2) * 120} rx={60} ry={10} fill="#A8845A" />)}
    {/* the shop wall rising, with scaffolding */}
    <g transform="translate(720 1300)">
      {Array.from({ length: courses }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={`${r}-${k}`} x={-300 + k * 100 + (r % 2) * 50 - (r % 2 && k === 5 ? 0 : 0)} y={-60 - r * 60} width={96} height={56} rx={4} fill={(r + k) % 3 ? '#D9825A' : '#C46E48'} stroke={INK} strokeWidth={3} />))}
      {[-320, 330].map((sx) => <rect key={sx} x={sx - 8} y={-760} width={16} height={760} fill="#8A93A6" stroke={INK} strokeWidth={3} />)}
      {[-250, -500, -740].map((sy) => <rect key={sy} x={-330} y={sy} width={670} height={14} fill="#8A93A6" stroke={INK} strokeWidth={3} />)}
      <rect x={-200} y={-780} width={400} height={80} rx={10} fill={TEAL} stroke={INK} strokeWidth={5} opacity={0.5} /><text y={-726} textAnchor="middle" fill={CREAM} style={BB(56)} opacity={0.7}>MY SHOP</text>
    </g>
    {/* the neat stack of bricks still to lay (one squared block) */}
    <g transform="translate(130 1440)">{Array.from({ length: 4 }, (_, r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-100 + k * 100} y={-60 - r * 60} width={96} height={56} rx={4} fill="#D9825A" stroke={INK} strokeWidth={3} />))}</g>
    <Cast who="hero" pose={act(f, [[s31, 'carryHeavy', 'worried'], [most, 'carryHeavy', 'worried']])} at={hero} f={f} />
    {/* bricks in your arms + sweat drops */}
    <g transform={`translate(${hero.x - 10} 1130)`}>{[0, 1, 2].map((i) => <rect key={i} x={-60} y={-i * 34} width={120} height={32} rx={4} fill="#D9825A" stroke={INK} strokeWidth={3} />)}</g>
    {[0, 1].map((i) => { const t = clamp01((f - (most + i * 10)) / 14); return t > 0 && t < 1 ? <path key={i} d="M0 -16 Q10 0 0 8 Q-10 0 0 -16Z" transform={`translate(${hero.x + 60 + i * 20} ${780 + t * 80})`} fill="#8FD8F2" stroke={INK} strokeWidth={3} opacity={1 - t} /> : null })}
    <Grade id="c7a-g" tint="#FFC880" tintO={0.06} vig={0.3} />
  </Shot>
}

// # shot 7c: good systems: you pull a lever and a wall of gears + a conveyor start turning together
const Systems: React.FC<{ f: number; s32: number; systems: number; next: number }> = ({ f, s32, systems, next }) => {
  const hero = P(220, 1450, 1.2)
  const turn = fin(f, systems, next) * 300
  return <Shot cam={push(f, s32, next, 560, 980, 1.04, 1.1)}>
    <Room id="c7b" wall={['#4A5A7A', '#7A8AAA']} floor={['#5A5A6A', '#44444E']} floorY={1290} stripes={false}>
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${160 + i * 140} H1080`} stroke="#000" strokeOpacity={0.08} strokeWidth={6} />)}
      <rect x={60} y={120} width={960} height={60} fill={GOLD_D} stroke={INK} strokeWidth={5} />
      <text x={540} y={168} textAnchor="middle" fill={INK} style={BB(52)}>BACK ROOM</text>
    </Room>
    {/* the gear wall: meshing gears turning opposite ways */}
    <Gear x={560} y={560} r={150} a={turn} c={GOLD} n={12} />
    <Gear x={790} y={410} r={100} a={-turn * 1.5} c={TEAL} n={9} />
    <Gear x={820} y={720} r={120} a={-turn * 1.25} c={CORAL} n={10} />
    <Gear x={380} y={800} r={90} a={-turn * 1.6} c={MINT_D} n={8} />
    {/* a conveyor below the gears with cups riding in a neat row */}
    <g transform="translate(560 1080)">
      <rect x={-420} y={-30} width={840} height={60} rx={30} fill="#3A3A48" stroke={INK} strokeWidth={6} />
      {[-380, 380].map((cx) => <circle key={cx} cx={cx} cy={0} r={24} fill="#8A93A6" stroke={INK} strokeWidth={4} transform={`rotate(${turn} ${cx} 0)`} />)}
      {Array.from({ length: 6 }, (_, i) => { const x = ((i * 150 + fin(f, systems, next) * 300) % 840) - 420; return <g key={i} transform={`translate(${x} -30)`}><path d="M-30 -70 L30 -70 L24 0 L-24 0Z" fill={CREAM} stroke={INK} strokeWidth={4} /><rect x={-32} y={-80} width={64} height={14} rx={4} fill={CORAL} stroke={INK} strokeWidth={3} /></g> })}
      {[-300, 0, 300].map((lx) => <rect key={lx} x={lx - 12} y={30} width={24} height={180} fill="#5A5A6A" stroke={INK} strokeWidth={4} />)}
    </g>
    {/* the lever you pull */}
    <g transform="translate(330 1290)"><rect x={-60} y={-120} width={120} height={120} rx={10} fill="#6A6A7A" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${lerp(-40, 40, pop(f, systems, 8))} 0 -100)`}><rect x={-8} y={-260} width={16} height={160} fill="#8A93A6" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-264} r={22} fill={CORAL} stroke={INK} strokeWidth={4} /></g>
      <circle cx={-30} cy={-60} r={12} fill={f >= systems ? MINT : '#5A3A3A'} stroke={INK} strokeWidth={3} /></g>
    <Cast who="hero" pose={act(f, [[s32, 'think', 'thinking'], [systems, 'pull', 'smiling']])} at={hero} f={f} />
    <Grade id="c7b-g" tint="#A0C0FF" tintO={0.04} vig={0.36} />
  </Shot>
}

// # shot 7d: you hire the right people: handshake, aprons, a HIRED badge
const Hire: React.FC<{ f: number; hire: number; people: number; next: number }> = ({ f, hire, people, next }) => {
  return <Shot cam={push(f, hire, next, 540, 1000, 1.06, 1.1)}>
    <Room id="c7c" wall={['#FFE0C0', '#FFF4E6']} floor={['#C49470', '#A87652']} floorY={1270} wains="#E8B890">
      <rect x={340} y={300} width={400} height={300} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} />
      <text x={540} y={400} textAnchor="middle" fill={CORAL} style={BB(80)}>WE'RE</text><text x={540} y={500} textAnchor="middle" fill={CORAL} style={BB(80)}>HIRING</text>
      <rect x={350} y={540} width={380} height={40} fill="none" />
      <Picture x={150} y={420} w={160} h={130} art="hills" /><Picture x={930} y={420} w={160} h={130} art="boat" />
    </Room>
    <Plant x={70} y={1290} s={1.1} /><Plant x={1010} y={1290} s={1.1} pot={TEAL} />
    <Cast who="hero" pose={act(f, [[hire, 'handshake', 'smiling']])} at={P(300, 1450, 1.15)} f={f} />
    <Cast who="worker" pose={act(f, [[hire, 'handshake', 'smiling']])} at={P(560, 1450, 1.12)} f={f} flip />
    <Cast who="roomie" pose={act(f, [[hire, 'idle', 'smiling'], [people, 'waveA', 'smiling']])} at={P(830, 1450, 1.1)} f={f} flip />
    <Label x={560} y={760} text="HIRED" bg={MINT} o={pop(f, people, 6)} s={clamp01(spring(f, people, 10))} />
    <Grade id="c7c-g" tint="#FFE0B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 7e: automate operations: a robot arm packs boxes that ride away in a neat row
const Automate: React.FC<{ f: number; and: number; automate: number; next: number }> = ({ f, and, automate, next }) => {
  const k = fin(f, automate, next)
  const cycle = clamp01(((f - automate) % 14) / 14)   // # cue-relative pick-and-place swing
  const swing = f < automate ? 0 : Math.sin(cycle * Math.PI)
  return <Shot cam={push(f, and, next, 540, 980, 1.0, 1.05)}>
    <Room id="c7d" wall={['#D8E6F0', '#F4F8FC']} floor={['#9AA2B4', '#7A8294']} floorY={1300} stripes={false}>
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={60 + i * 170} y={160} width={130} height={200} rx={8} fill="#BFE6F2" stroke={INK} strokeWidth={5} />)}
      <rect x={0} y={420} width={1080} height={20} fill={GOLD} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 90} y={420} width={45} height={20} fill={INK} />)}
    </Room>
    {/* conveyor */}
    <g transform="translate(540 1180)">
      <rect x={-560} y={-30} width={1120} height={60} rx={20} fill="#3A3A48" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-560 + ((i * 80 + k * 240) % 1120)} y1={-28} x2={-560 + ((i * 80 + k * 240) % 1120)} y2={28} stroke="#5A5A6A" strokeWidth={6} />)}
      {Array.from({ length: 5 }, (_, i) => { const x = -60 + i * 200 + k * 200; return x < 560 ? <g key={i} transform={`translate(${x} -30)`}><rect x={-60} y={-100} width={120} height={100} fill="#D8A870" stroke={INK} strokeWidth={5} /><rect x={-60} y={-100} width={120} height={24} fill="#C49058" stroke={INK} strokeWidth={4} /><path d="M-20 -60 L0 -40 L28 -72" stroke={MINT_D} strokeWidth={8} fill="none" /></g> : null })}
      {[-400, 0, 400].map((lx) => <rect key={lx} x={lx - 14} y={30} width={28} height={120} fill="#5A5A6A" stroke={INK} strokeWidth={4} />)}
    </g>
    {/* the robot arm */}
    <g transform="translate(300 1300)">
      <rect x={-110} y={-80} width={220} height={80} rx={14} fill={CORAL} stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${-20 + 40 * swing} 0 -80)`}>
        <rect x={-30} y={-460} width={60} height={390} rx={26} fill={GOLD} stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-80} r={40} fill={TEAL} stroke={INK} strokeWidth={6} />
        <g transform={`rotate(${60 - 80 * swing} 0 -440)`}>
          <rect x={-24} y={-440} width={48} height={300} rx={22} transform="rotate(-90 0 -440)" fill={GOLD} stroke={INK} strokeWidth={6} />
          <circle cx={0} cy={-440} r={34} fill={TEAL} stroke={INK} strokeWidth={6} />
          <g transform="translate(300 -440)"><rect x={-40} y={-20} width={80} height={40} rx={8} fill="#8A93A6" stroke={INK} strokeWidth={5} /><rect x={-36} y={20} width={14} height={50} fill="#8A93A6" stroke={INK} strokeWidth={4} /><rect x={22} y={20} width={14} height={50} fill="#8A93A6" stroke={INK} strokeWidth={4} /></g>
        </g>
      </g>
      <circle cx={70} cy={-40} r={12} fill={f >= automate ? MINT : '#5A3A3A'} stroke={INK} strokeWidth={3} />
    </g>
    <Label x={760} y={640} text="AUTO" bg={MINT} o={pop(f, automate, 6)} s={clamp01(spring(f, automate, 10))} />
    <Grade id="c7d-g" tint="#C0E0FF" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot 7f: split screen: top, your shop busy with staff and customers; bottom, you fishing on a calm lake
const Fishing: React.FC<{ f: number; your: number; income: number; without: number; next: number }> = ({ f, your, income, without, next }) => {
  const sales = [income, income + 8, without, without + 8].map((a) => Math.min(a, next - 8))
  const nSold = sales.filter((a) => f >= a).length
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    {/* TOP: the shop */}
    <defs><clipPath id="c7e-top"><rect x={0} y={0} width={1080} height={900} /></clipPath><clipPath id="c7e-bot"><rect x={0} y={900} width={1080} height={1020} /></clipPath></defs>
    <g clipPath="url(#c7e-top)">
      <rect x={0} y={0} width={1080} height={900} fill="#FFE6C8" />
      <rect x={0} y={60} width={1080} height={80} fill={TEAL} stroke={INK} strokeWidth={5} /><text x={540} y={122} textAnchor="middle" fill={CREAM} style={BB(64)}>YOUR SHOP</text>
      {[260, 420].map((sy) => <g key={sy}><rect x={620} y={sy} width={420} height={14} fill={WOOD_D} stroke={INK} strokeWidth={4} />{[660, 740, 820, 900, 980].map((jx, i) => <rect key={jx} x={jx - 24} y={sy - 70} width={48} height={70} rx={8} fill={[CORAL, GOLD, MINT_D, TEAL, PLUM][i]} stroke={INK} strokeWidth={3} />)}</g>)}
      <rect x={560} y={600} width={500} height={300} fill={WOOD} stroke={INK} strokeWidth={6} />
      <rect x={700} y={520} width={150} height={90} rx={8} fill="#5A6A8A" stroke={INK} strokeWidth={4} /><text x={775} y={580} textAnchor="middle" fill={MINT_L} style={BB(40)}>+{nSold}</text>
      <Cast who="worker" pose={act(f, [[your, 'offer', 'smiling']])} at={P(880, 900, 0.75)} f={f} flip shadow={false} />
      {['guest', 'guest2', 'roomie2'].map((w, i) => <Cast key={w} who={w} pose={act(f, [[your, i ? 'idle' : 'receive', 'smiling']])} at={P(520 - i * 160, 890, 0.72)} f={f} shadow={false} />)}
      <rect x={0} y={880} width={1080} height={20} fill={INK} />
    </g>
    {/* BOTTOM: you on a jetty, fishing */}
    <g clipPath="url(#c7e-bot)">
      <defs><linearGradient id="c7e-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ED8F0" /><stop offset="1" stopColor="#E8F8FF" /></linearGradient></defs>
      <rect x={0} y={900} width={1080} height={420} fill="url(#c7e-sky)" />
      <path d="M0 1260 L220 1060 L400 1200 L600 1020 L820 1220 L1080 1080 V1320 H0Z" fill="#8AB0A0" />
      <rect x={0} y={1300} width={1080} height={620} fill="#4A9AC0" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${100 + i * 160} ${1400 + (i % 3) * 120} q30 -10 60 0`} stroke="#BFE6F6" strokeWidth={5} fill="none" />)}
      <rect x={0} y={1440} width={560} height={40} fill={WOOD} stroke={INK} strokeWidth={5} />
      {[60, 260, 460].map((px) => <rect key={px} x={px} y={1480} width={24} height={300} fill={WOOD_D} stroke={INK} strokeWidth={4} />)}
      <Cast who="hero" pose={act(f, [[your, 'sit', 'smiling']])} at={P(380, 1640, 1.0)} f={f} shadow={false} />
      <path d="M440 1340 Q700 1060 840 1080" stroke={WOOD_D} strokeWidth={8} fill="none" />
      <line x1={840} y1={1080} x2={840} y2={1480 + 8 * wob(f, your, 1, 40)} stroke="#FFFFFF" strokeWidth={2} />
      <circle cx={840} cy={1480} r={10} fill={CORAL} stroke={INK} strokeWidth={3} />
      {/* your phone on the jetty pings with each sale */}
      <Phone x={140} y={1380} s={0.55} rot={-8} glow={nSold > 0 ? 1 : 0}><rect x={-62} y={-116} width={124} height={232} fill={MINT_L} /><text y={10} textAnchor="middle" fill={MINT_D} style={BB(56)}>+{nSold}</text></Phone>
    </g>
    <rect x={0} y={892} width={1080} height={16} fill={CREAM} stroke={INK} strokeWidth={4} />
    <Grade id="c7e-g" tint="#FFE0B0" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot 7g: every little task: a board where sticky notes slide from TO DO to DONE one by one, each ticked
const Tasks: React.FC<{ f: number; inC: number; next: number }> = ({ f, inC, next }) => {
  const notes = ['ORDERS', 'EMAILS', 'STOCK', 'CLEAN', 'PAYROLL']
  const moves = notes.map((_, i) => inC + 4 + i * 8).map((a) => Math.min(a, next - 12))
  return <Shot cam={push(f, inC, next, 540, 940, 1.0, 1.05)}>
    <Room id="c7f" wall={['#E0E8D8', '#F6FAF0']} floor={['#C49470', '#A87652']} floorY={1320} stripes={false}>
      <Clock x={940} y={200} s={0.7} h={4} m={30} />
    </Room>
    {/* cork board with two columns */}
    <rect x={70} y={300} width={940} height={980} rx={16} fill={WOOD_D} stroke={INK} strokeWidth={8} />
    <rect x={95} y={325} width={890} height={930} rx={8} fill="#D8B48A" />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={110 + ((i * 137) % 860)} cy={340 + ((i * 89) % 900)} r={3} fill="#B89060" />)}
    <line x1={540} y1={340} x2={540} y2={1240} stroke={WOOD_D} strokeWidth={8} />
    <text x={318} y={400} textAnchor="middle" fill={INK} style={BB(64)}>TO DO</text>
    <text x={762} y={400} textAnchor="middle" fill={MINT_D} style={BB(64)}>DONE</text>
    {notes.map((n, i) => {
      const t = clamp01((f - moves[i]) / 8), done = t >= 1
      const x = lerp(318, 762, easeInOut(t)), y = 500 + i * 150 - Math.sin(t * Math.PI) * 30
      return <g key={n} transform={`translate(${x} ${y}) rotate(${done ? 2 : -3})`}>
        <rect x={-170} y={-55} width={340} height={110} fill={done ? MINT_L : [GOLD_L, '#FFC8D8', '#C8E8FF', GOLD_L, '#FFC8D8'][i]} stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-46} r={10} fill={CORAL} stroke={INK} strokeWidth={3} />
        <text x={-120} y={18} fill={INK} style={BB(52)}>{n}</text>
        {done && <path d="M100 0 L124 24 L160 -24" stroke={MINT_D} strokeWidth={12} fill="none" strokeLinecap="round" />}
      </g>
    })}
    <Mug x={180} y={1400} s={1.1} c={CORAL} />
    <Plant x={960} y={1400} s={1.2} />
    <Grade id="c7f-g" tint="#FFE8C0" tintO={0.04} vig={0.3} />
  </Shot>
}

const In7: React.FC = () => <g>
  <rect x={-110} y={-400} width={220} height={400} fill="#FFE6C8" />
  <Gear x={-30} y={-240} r={60} a={10} c={GOLD} n={9} />
  <Gear x={60} y={-150} r={40} a={-10} c={TEAL} n={7} />
  <rect x={-90} y={-70} width={180} height={50} fill={CORAL} stroke={INK} strokeWidth={4} />
</g>

const PiI7: React.FC<PieceProps> = ({ f, c }) => {
  const s29 = c('s29'), s30 = c('s30'), s31 = c('s31'), most = c('s31:most')
  const s32 = c('s32'), systems = c('s32:systems'), hire = c('s32:hire'), people = c('s32:people'), and = c('s32:and'), automate = c('s32:automate')
  const your = c('s32:your'), income = c('s32:income'), without = c('s32:without'), inC = c('s32:in'), end = c('s33')
  const shot = cut(f, [[s29, 'card'], [s31, 'bricks'], [s32, 'systems'], [hire, 'hire'], [and, 'auto'], [your, 'fish'], [inC, 'tasks']] as [number, string][])
  if (shot === 'card') return <Card f={f} n={7} num={s29} title={s30} next={s31} name="A BUSINESS" c={NAVY} tint="#8A9AC8" side="L" inside={<In7 />} id="c7" />
  if (shot === 'bricks') return <Bricks f={f} s31={s31} most={most} next={s32} />
  if (shot === 'systems') return <Systems f={f} s32={s32} systems={systems} next={hire} />
  if (shot === 'hire') return <Hire f={f} hire={hire} people={people} next={and} />
  if (shot === 'auto') return <Automate f={f} and={and} automate={automate} next={your} />
  if (shot === 'fish') return <Fishing f={f} your={your} income={income} without={without} next={inC} />
  return <Tasks f={f} inC={inC} next={end} />
}

export const PI_ITEMS_C = [
  makePiece('pi-i6', 'Way 6 affiliate marketing: door 6 opens on headphones and a link chain; you hold up headphones to your phone camera beside a 5-star card; a viewer taps MY LINK on your video and the shop checkout shows a REF: YOU tag, BOUGHT; the shop till dings SOLD and commission coins fly across into your COMMISSION jar',
    { canvas: 'tall', mood: 'light', Component: PiI6,
      beats: [...beat('s25', ['']), ...beat('s26', ['']), ...beat('s27', ['', 'products', 'services']), ...beat('s28', ['', 'purchase', 'unique', 'referral', 'link', 'earn', 'commission'])],
      scenes: [
        S('s25', 'door six', ['numbered door', 'atrium wall', 'neighbour doors', 'headphones inside']),
        S('s27', 'recommend headphones', ['headphones', 'review card', 'product box', 'phone tripod', 'window', 'shelves']),
        S('s28', 'viewer phone tap', ['phone', 'my link button', 'checkout', 'ref tag', 'hand', 'sofa']),
        S('s28:link', 'shop till commission', ['shop shelves', 'till', 'commission jar', 'coins', 'clerk']),
      ], sfx: [] }),
  makePiece('pi-i7', 'Way 7 a business that runs without you: door 7 opens on gears; you haul bricks as your shop wall rises in neat courses; you pull a lever and a wall of gears and a conveyor start turning; handshake with new staff, HIRED; a robot arm packs boxes that ride away in a row; split screen, your shop busy on top while you fish on a lake below and your phone counts sales; a task board clears itself from TO DO to DONE',
    { canvas: 'tall', mood: 'light', Component: PiI7,
      beats: [...beat('s29', ['']), ...beat('s30', ['']), ...beat('s31', ['', 'most']), ...beat('s32', ['', 'systems', 'hire', 'people', 'and', 'automate', 'your', 'income', 'without', 'in'])],
      scenes: [
        S('s29', 'door seven', ['numbered door', 'atrium wall', 'neighbour doors', 'gears inside']),
        S('s31', 'building site', ['brick wall', 'scaffolding', 'crane', 'brick stack', 'sun rays']),
        S('s32', 'gear back room', ['gears', 'conveyor', 'lever', 'cups']),
        S('s32:hire', 'hiring handshake', ['hiring sign', 'staff', 'pictures', 'plants']),
        S('s32:and', 'robot arm', ['robot arm', 'conveyor', 'boxes', 'factory windows']),
        S('s32:your', 'shop and lake split', ['shop counter', 'customers', 'staff', 'lake jetty', 'fishing rod', 'phone']),
        S('s32:in', 'task board', ['cork board', 'sticky notes', 'clock', 'mug', 'plant']),
      ], sfx: [] }),
]
