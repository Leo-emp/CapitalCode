// ============================================================
// STORY SHORT (hotel resort fee) — the extra shots added on 2026-12-05 so every shot lasts 1.5–3.5 s (owner rule r133:
// "i dont want flash shots … should last at least 1.5s"). Each shot is its own component; ht.tsx cuts to them by cue.
// Same palette, props and cast as ht.tsx (props.tsx), every set dense, nothing covering a face.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { act, Cast, Shot, LightPool, Grade, type At } from '../story/kit'
import {
  SW, INK, CORAL, GOLD, TURQ, MINT, CREAM, RED, GREEN, GREY, BB, IN, Grad, Glow, SunsetSky, Mountains, Palm, Tower,
  AppList, AppCard, Phone, Thumb, Flat, Sofa, CoffeeTable, Lobby, FrontDesk, PotPalm, Lounger, Umbrella, Treadmill, WifiSign,
  Bill, PriceTag, CashStack, BackSeat, type HotelCard,
} from './props'
import { Kitchen, Balcony, BedTop } from './htsets'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const HERO_SKIN: [string, string] = ['#7A5A44', '#5E4434']
const FRIEND_SKIN: [string, string] = ['#C8906A', '#A8704C']
const ONE: HotelCard = { name: 'Sunset Palms', price: 129, fee: true, star: 4, pic: 'pool' }
const TWO: HotelCard = { name: 'Desert Rose', price: 159, star: 4, pic: 'tower' }
const MORE: HotelCard[] = [{ name: 'Golden Mirage', price: 189, fee: true, star: 5, pic: 'gold' }, { name: 'Palm Court', price: 205, star: 4, pic: 'palm' }]

// # small helpers (same look as ht.tsx)
const Label: React.FC<{ x: number; y: number; text: string; o?: number; c?: string; bg?: string; size?: number }> = ({ x, y, text, o = 1, c = INK, bg = '#FFFFFF', size = 40 }) => (
  <g opacity={o} transform={`translate(${x} ${y})`}><rect x={-text.length * size * 0.27 - 24} y={-size * 0.85} width={text.length * size * 0.54 + 48} height={size * 1.3} rx={size * 0.65} fill={bg} stroke={INK} strokeWidth={4} />
    <text y={size * 0.2} textAnchor="middle" fill={c} style={BB(size, 2)}>{text}</text></g>
)
const Cross: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 120 }) => (
  <g opacity={t}><path d={`M${x - r} ${y - r} L${x - r + 2 * r * clamp01(t * 2)} ${y - r + 2 * r * clamp01(t * 2)}`} stroke={RED} strokeWidth={28} strokeLinecap="round" />
    <path d={`M${x + r} ${y - r} L${x + r - 2 * r * clamp01(t * 2 - 1)} ${y - r + 2 * r * clamp01(t * 2 - 1)}`} stroke={RED} strokeWidth={28} strokeLinecap="round" /></g>
)
const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
const Suitcase: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-170} width={120} height={160} rx={18} fill={c} stroke={INK} strokeWidth={5} /><path d="M-30 -170 V-230 H30 V-170" stroke={INK} strokeWidth={8} fill="none" />
    <path d="M-60 -120 H60 M-60 -70 H60" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} /><circle cx={-40} cy={-4} r={10} fill={INK} /><circle cx={40} cy={-4} r={10} fill={INK} /></g>
)
// # a long receipt strip hanging from (x,y) down to the floor, with a red resort-fee row
const LongReceipt: React.FC<{ x: number; y: number; len: number; o?: number }> = ({ x, y, len, o = 1 }) => (
  <g opacity={o}><path d={`M${x} ${y} L${x + 90} ${y} L${x + 110} ${y + len * 0.7} Q${x + 130} ${y + len} ${x + 220} ${y + len} L${x + 120} ${y + len} Q${x + 30} ${y + len} ${x + 20} ${y + len * 0.7} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.floor(len / 46) }, (_, k) => <path key={k} d={`M${x + 14 + k * 0.9} ${y + 30 + k * 40} h${k % 2 ? 50 : 64}`} stroke={k === 4 || k === 5 ? RED : '#C8C0D0'} strokeWidth={k === 4 || k === 5 ? 9 : 6} />)}</g>
)

// ============================================================ HOOK: "if you're not careful enough" — checkout, the bill runs to the floor
export const Careful: React.FC<{ f: number; t: { at: number; careful: number } }> = ({ f, t }) => {
  const unroll = easeOut(span(f, t.at, t.at + 30))
  return <Shot cam={{ x: 540, y: 980, z: 1.06 }}>
    <Lobby id="hs1" morning desk={false} />
    <Cast who="htClerk" pose={act(f, [[t.at, 'present', 'smug']])} at={P(720, 1290, 0.92)} f={f} flip />
    <FrontDesk x={720} y={1420} w={620} />
    <Cast who="hero" pose={act(f, [[t.at, 'read', 'worried'], [t.careful, 'facepalm', 'worried']])} at={P(300, 1880, 1.08)} f={f} />
    <LongReceipt x={400} y={1260} len={lerp(120, 600, unroll)} />
    <Suitcase x={110} y={1880} c={TURQ} />
    <Grade id="hs1-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
  </Shot>
}

// # a top-down forearm + hand: sleeve runs off to the left (-x), the hand at (0,0); grip = fingers curled over a phone edge, else an open palm
const Arm: React.FC<{ skin: [string, string]; sleeve: string; grip?: boolean }> = ({ skin, sleeve, grip }) => (
  <g>
    <rect x={-620} y={-62} width={560} height={124} rx={50} fill={sleeve} stroke={INK} strokeWidth={5} />
    <rect x={-100} y={-66} width={44} height={132} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} opacity={0.85} />
    <ellipse cx={0} cy={0} rx={78} ry={66} fill={skin[0]} stroke={INK} strokeWidth={5} />
    {/* # thumb */}
    <path d="M-10 -58 Q30 -110 70 -96 Q84 -86 64 -70 Q36 -58 22 -40" fill={skin[0]} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* # four fingers: curled short when gripping, long when open */}
    {[-36, -12, 12, 36].map((y, k) => <rect key={k} x={50} y={y - 12} width={grip ? 46 : 92 - Math.abs(k - 1.5) * 10} height={24} rx={12} fill={skin[0]} stroke={INK} strokeWidth={4} />)}
    <path d="M-30 20 Q0 34 30 20" stroke={skin[1]} strokeWidth={4} fill="none" />
  </g>
)

// ============================================================ BOOK: "you're in charge of booking" — the phone handed over the coffee table (top-down)
export const Handoff: React.FC<{ f: number; t: { at: number } }> = ({ f, t }) => {
  const pass = easeInOut(span(f, t.at + 4, t.at + 30))
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <rect width={SW} height={1920} fill="#9A6234" />
    {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M0 ${80 + k * 120} Q540 ${50 + k * 120} 1080 ${90 + k * 120}`} stroke="#8A5228" strokeWidth={6} fill="none" opacity={0.7} />)}
    <LightPool id="hs2-l" x={540} y={900} rx={600} ry={700} color="#FFE2A8" o={0.35} />
    {/* # Vegas map, guidebook, popcorn, laptop corner, two drinks */}
    <g transform="translate(250 330) rotate(-8)"><rect x={-200} y={-150} width={400} height={300} fill="#F6E8C8" stroke={INK} strokeWidth={4} />
      <path d="M-180 -40 Q-60 -80 40 -20 T180 0" stroke="#9ADCF6" strokeWidth={14} fill="none" /><path d="M-100 -150 V150 M60 -150 V150 M-200 60 H200" stroke="#E0C8A0" strokeWidth={6} />
      {[[-60, 20], [80, -60], [120, 80]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><path d="M0 0 Q-18 -24 0 -40 Q18 -24 0 0 Z" fill={RED} stroke={INK} strokeWidth={3} /><circle cy={-26} r={6} fill="#FFFFFF" /></g>)}
      <text x={-180} y={-110} fill={INK} style={BB(40, 3)}>LAS VEGAS</text></g>
    <g transform="translate(820 300) rotate(10)"><rect x={-130} y={-170} width={260} height={340} rx={10} fill={CORAL} stroke={INK} strokeWidth={5} /><text y={-80} textAnchor="middle" fill="#FFFFFF" style={BB(64, 4)}>VEGAS</text><text y={-30} textAnchor="middle" fill="#FFFFFF" style={IN(24, 700)}>CITY GUIDE</text><Palm x={0} y={150} s={0.32} /><circle cx={50} cy={40} r={30} fill="#FFE07A" /></g>
    <g transform="translate(160 1560)"><circle r={130} fill={RED} stroke={INK} strokeWidth={6} /><circle r={104} fill="#FFFFFF" />{Array.from({ length: 16 }, (_, k) => <circle key={k} cx={Math.cos(k * 1.7) * (20 + (k % 4) * 18)} cy={Math.sin(k * 1.7) * (20 + (k % 4) * 18)} r={20} fill="#FFF4D8" stroke={INK} strokeWidth={2} />)}</g>
    <g transform="translate(960 1500) rotate(-12)"><rect x={-180} y={-130} width={360} height={260} rx={14} fill="#C8CCD8" stroke={INK} strokeWidth={5} /><rect x={-160} y={-110} width={320} height={190} rx={6} fill="#2A2E36" /><rect x={-150} y={-100} width={300} height={40} fill={TURQ} /></g>
    {[[880, 900], [200, 960]].map(([x, y], k) => <g key={k}><circle cx={x} cy={y} r={60} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={x} cy={y} r={44} fill={k ? '#FF9A6A' : '#6A3A22'} /></g>)}
    {/* # friend's hand (coral sleeve) from the top-left passes the phone to your hand (blue sleeve) from the bottom-right */}
    {/* # the phone travels from your friend's hand (top-left, coral sleeve) to your open hand (bottom-right, blue sleeve) */}
    <g transform={`translate(${lerp(400, 600, pass)} ${lerp(860, 1080, pass)}) rotate(${lerp(-14, -4, pass)})`}><Phone x={0} y={0} s={0.5}><AppList cards={[ONE, TWO, ...MORE]} /></Phone></g>
    <g transform={`translate(${lerp(400, 600, pass) - 150} ${lerp(860, 1080, pass) - 40}) rotate(-34)`} opacity={1 - on(f, t.at + 24, 10)}>
      <Arm skin={FRIEND_SKIN} sleeve="#F06A4A" grip />
    </g>
    <g transform={`translate(${lerp(840, 720, pass)} ${lerp(1420, 1260, pass)}) rotate(150)`}><Arm skin={HERO_SKIN} sleeve="#2B8FE0" grip={pass > 0.85} /></g>
    <Label x={540} y={1800} text="YOU BOOK" o={on(f, t.at + 10, 8)} bg={GOLD} size={52} />
    <Grade id="hs2-g" tint="#FFB070" tintO={0.05} vig={0.45} />
  </Shot>
}

// ============================================================ BOOK: "You find two hotels" — on the sofa, two hotel cards pop up out of your phone
export const Find: React.FC<{ f: number; t: { at: number; two: number } }> = ({ f, t }) => {
  const a = easeOut(span(f, t.at + 4, t.at + 18)), b = easeOut(span(f, t.two, t.two + 14))
  // # one hotel card drawn alone (the app list with a single card, shifted so the card sits at x,y)
  const card = (cd: HotelCard, x: number, y: number, s: number, o: number) => (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.72 * s}) translate(-256 -115)`}>
      <rect x={-8} y={-8} width={528} height={246} rx={34} fill="#FFFFFF" opacity={0.6} />
      <AppCard x={0} y={0} w={512} card={cd} feeO={0.9} />
    </g>
  )
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Kitchen id="hs3" />
    <Cast who="htFriend" pose={act(f, [[t.at, 'idle', 'smiling'], [t.two, 'point', 'smiling']])} at={P(300, 1830, 1.0)} f={f} />
    <Cast who="hero" pose={act(f, [[t.at, 'phone', 'thinking'], [t.two, 'phone', 'smiling']])} at={P(700, 1850, 1.02)} f={f} flip />
    {/* # dotted trails from the phone to the two cards */}
    <path d={`M680 1380 Q300 900 280 ${lerp(400, 260, a)}`} stroke="#FFFFFF" strokeWidth={6} strokeDasharray="6 16" fill="none" opacity={a} />
    <path d={`M700 1380 Q980 900 800 ${lerp(400, 260, b)}`} stroke="#FFFFFF" strokeWidth={6} strokeDasharray="6 16" fill="none" opacity={b} />
    {card(ONE, 280, lerp(400, 170, a), a, a)}
    {card(TWO, 800, lerp(400, 170, b), b, b)}
    <Label x={540} y={560} text="2 HOTELS" o={on(f, t.at + 6, 8)} bg={GOLD} size={50} />
    <Grade id="hs3-g" tint="#FFB070" tintO={0.06} vig={0.42} />
  </Shot>
}

// ============================================================ BOOK: hotel one / hotel two — the hotel's own page in the app, full screen
export const BigCard: React.FC<{ f: number; t: { at: number; price: number }; one: boolean }> = ({ f, t, one }) => {
  const cd = one ? ONE : TWO, pop = easeOut(span(f, t.price - 6, t.price + 8))
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.04, 1.0, easeOut(span(f, t.at, t.at + 30))) }}>
    <Grad id={`hs4${one}`} top={one ? '#FFD8B8' : '#D8F0E4'} bottom={one ? '#F2A890' : '#9ADCC4'} />
    {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={(k * 211) % 1080} cy={(k * 347) % 1920} r={40 + (k % 5) * 30} fill="#FFFFFF" opacity={0.14} />)}
    <Phone x={540} y={960} s={1.55}>
      {/* # hero photo of the hotel */}
      <g>
        <defs><clipPath id={`hs4c${one}`}><rect width={560} height={520} /></clipPath></defs>
        <g clipPath={`url(#hs4c${one})`}>
          <g transform="scale(0.52)"><SunsetSky id={`hs4s${one}`} h={1000} sunX={one ? 820 : 260} sunY={360} tone={one ? 'sunset' : 'day'} /><Mountains y={640} />
            {one
              ? <g><Tower x={180} y={860} w={720} h={520} c="#FFE2C0" c2="#F2C8A0" crown="arch" lit={0.3} sign="SUNSET PALMS" signC={CORAL} /><rect y={860} width={1080} height={160} fill="#F2D2A8" /><rect x={80} y={890} width={920} height={110} rx={20} fill={TURQ} /><Palm x={80} y={900} s={0.9} /><Palm x={1000} y={900} s={0.85} lean={-6} /></g>
              : <g><Tower x={300} y={940} w={480} h={640} c="#FFD8D0" c2="#F0B8B0" crown="curve" lit={0.4} sign="DESERT ROSE" signC={GREEN} /><rect y={940} width={1080} height={80} fill="#F2D2A8" /><Palm x={160} y={960} s={0.8} /><Palm x={920} y={960} s={0.8} lean={-6} /></g>}
          </g>
        </g>
        <rect x={20} y={60} width={64} height={64} rx={32} fill="#FFFFFF" opacity={0.9} /><path d="M60 76 L40 92 L60 108" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <rect x={476} y={60} width={64} height={64} rx={32} fill="#FFFFFF" opacity={0.9} /><path d="M508 108 C470 80 490 66 508 82 C526 66 546 80 508 108 Z" fill={CORAL} />
      </g>
      <rect y={500} width={560} height={560} rx={36} fill="#FFFFFF" />
      <text x={40} y={580} fill={INK} style={IN(46, 800)}>{cd.name}</text>
      <g>{Array.from({ length: 4 }, (_, k) => <path key={k} transform={`translate(${56 + k * 40} 624) scale(0.8)`} d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7 Z" fill={GOLD} />)}</g>
      <text x={230} y={634} fill={GREY} style={IN(24, 600)}>Las Vegas · 4 nights</text>
      {['Pool', 'Gym', 'Wifi'].map((a, k) => <g key={a} transform={`translate(${40 + k * 160} 680)`}><rect width={140} height={52} rx={26} fill="#F2EEF6" /><text x={70} y={35} textAnchor="middle" fill={INK} style={IN(24, 700)}>{a}</text></g>)}
      <g transform={`translate(520 870) scale(${lerp(0.85, 1, pop)})`}><text textAnchor="end" fill={INK} style={BB(170)}>${cd.price}</text></g>
      <text x={520} y={914} textAnchor="end" fill={GREY} style={IN(26, 600)}>per night</text>
      {one && <text x={40} y={914} fill="#C0B8C8" style={IN(22, 500)}>+ fees</text>}
      <rect x={40} y={950} width={480} height={80} rx={40} fill={TURQ} /><text x={280} y={1002} textAnchor="middle" fill="#FFFFFF" style={IN(32, 800)}>Book now</text>
    </Phone>
    <Label x={540} y={130} text={one ? 'HOTEL ONE' : 'HOTEL TWO'} bg={one ? GOLD : MINT} size={52} />
    <Label x={880} y={1840} text="EXAMPLE" o={0.9} size={34} />
    <Grade id={`hs4g${one}`} tint="#FFFFFF" tintO={0.02} vig={0.32} />
  </Shot>
}

// ============================================================ BOOK: "You don't even notice it" — you lean back on the sofa dreaming of the pool
export const Unaware: React.FC<{ f: number; t: { at: number; notice: number } }> = ({ f, t }) => {
  const dream = easeOut(span(f, t.at + 2, t.at + 18))
  return <Shot cam={{ x: 540, y: 1000, z: 1.08 }}>
    <Balcony id="hs5" />
    <Cast who="hero" pose={act(f, [[t.at, 'leanBack', 'smiling'], [t.notice, 'relax', 'smiling']])} at={P(500, 1820, 1.05)} f={f} />
    {/* # thought bubble: a pool, a drink, the sun */}
    <g opacity={dream}>{[[600, 1040, 16], [640, 980, 24], [690, 910, 32]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}
      <g transform={`translate(760 640) scale(${lerp(0.6, 1, dream)})`}><path d="M-260 60 Q-300 -60 -180 -90 Q-160 -190 -40 -170 Q40 -240 140 -170 Q270 -180 270 -60 Q330 40 230 100 Q180 180 40 150 Q-80 200 -180 140 Q-300 160 -260 60 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <rect x={-190} y={-20} width={380} height={120} rx={24} fill={TURQ} /><path d="M-170 30 q30 -14 60 0 t60 0 t60 0 t60 0 t60 0" stroke="#FFFFFF" strokeWidth={6} fill="none" />
        <circle cx={150} cy={-100} r={40} fill="#FFE07A" /><Palm x={-150} y={0} s={0.35} />
        <g transform="translate(30 -70)"><path d="M-30 -40 L30 -40 L0 10 Z" fill="#FF9AC0" stroke={INK} strokeWidth={4} /><path d="M0 10 V50 M-20 50 H20" stroke={INK} strokeWidth={5} /><path d="M20 -40 L40 -80" stroke={GOLD} strokeWidth={5} /></g></g></g>
    {/* # the phone on the table, tiny grey "+ fees" ignored */}
    <g transform="translate(200 1800) rotate(-70)"><Phone x={0} y={0} s={0.32}><AppList cards={[ONE, TWO]} /></Phone></g>
    <Label x={540} y={300} text="DIDN'T NOTICE" o={on(f, t.notice - 4, 8)} bg={CREAM} />
    <Grade id="hs5-g" tint="#FFB070" tintO={0.06} vig={0.42} />
  </Shot>
}

// ============================================================ BOOK: the resort — pool, glass gym, wifi sign (camera moves pool → gym → wifi);
// # empty=true: the same resort later, untouched towels, crosses on "swim" and "gym"
export const Amenities: React.FC<{ f: number; t: { at: number; gym: number; wifi: number; swim?: number; gym2?: number }; empty?: boolean; id: string }> = ({ f, t, empty, id }) => {
  const toGym = easeInOut(span(f, t.gym - 8, t.gym + 8)), toWifi = easeInOut(span(f, t.wifi - 8, t.wifi + 8))
  const cam = empty ? { x: 540, y: 960, z: 1 } : { x: lerp(450, 630, toGym), y: lerp(lerp(1120, 1000, toGym), 820, toWifi), z: 1.2 }
  return <Shot cam={cam}>
    <SunsetSky id={`${id}-s`} h={1000} sunX={240} sunY={330} tone="day" />
    <Mountains y={860} c1="#F2C0A8" c2="#E8A890" />
    <Tower x={150} y={980} w={560} h={640} c="#FFE2C0" c2="#F2C8A0" crown="arch" lit={0.25} win="#9ADCF6" sign="SUNSET PALMS" signC={CORAL} />
    <rect y={960} width={SW} height={960} fill="#F6E2C0" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 140 - 100} 960 L${k * 180 - 300} 1920`} stroke="#E8CCA0" strokeWidth={3} />)}
    {Array.from({ length: 6 }, (_, k) => <rect key={`r${k}`} x={0} y={980 + k * k * 22} width={SW} height={3} fill="#E8CCA0" />)}
    {/* # glass gym pavilion on the right, treadmills + dumbbells inside */}
    <g transform="translate(860 1180)">
      <rect x={-200} y={-380} width={400} height={380} rx={10} fill="#DFF6F8" stroke={INK} strokeWidth={6} />
      <g transform="translate(-200 -380)"><Treadmill x={110} y={330} s={0.45} /><Treadmill x={290} y={330} s={0.45} /><rect x={40} y={340} width={320} height={10} fill="#5A6672" /></g>
      {[-100, 0, 100].map((x) => <path key={x} d={`M${x} -380 V0`} stroke="#FFFFFF" strokeWidth={8} opacity={0.8} />)}
      <path d="M-180 -360 L-60 -20" stroke="#FFFFFF" strokeWidth={26} opacity={0.5} />
      <rect x={-230} y={-430} width={460} height={60} rx={12} fill="#2E9A8A" stroke={INK} strokeWidth={5} /><text y={-388} textAnchor="middle" fill="#FFFFFF" style={BB(40, 6)}>FITNESS</text>
    </g>
    {/* # the wifi sign on a pole by the gym */}
    <g transform="translate(600 900)"><rect x={-8} y={0} width={16} height={300} fill="#9A90A0" stroke={INK} strokeWidth={4} /></g>
    <WifiSign x={600} y={900} s={0.65} c={!empty && on(f, t.wifi, 6) > 0.5 ? TURQ : '#7FB8C0'} />
    {!empty && <Glow id={`${id}-wf`} x={600} y={820} r={200} c={TURQ} o={0.5 * on(f, t.wifi, 8)} />}
    {/* # the pool */}
    <path d="M40 1260 H660 L700 1660 H0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M70 1290 H640 L670 1630 H34 Z" fill={TURQ} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${80 + (k % 2) * 40} ${1330 + k * 50} q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />)}
    <path d="M620 1260 V1180 M660 1260 V1180 M620 1200 H660 M620 1230 H660" stroke="#9A90A0" strokeWidth={8} />
    {!empty && <g><circle cx={240} cy={1420} r={36} fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M210 1420 h60" stroke="#FFFFFF" strokeWidth={8} /></g>}
    <Umbrella x={160} y={1820} c={CORAL} /><Umbrella x={560} y={1840} c={GOLD} />
    <Lounger x={120} y={1820} c={CORAL} /><Lounger x={340} y={1840} c={TURQ} /><Lounger x={760} y={1830} c={GOLD} />
    {empty && <g transform="translate(340 1800)"><rect x={-90} y={-36} width={180} height={40} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-80} y={-70} width={160} height={36} rx={8} fill={TURQ} stroke={INK} strokeWidth={4} /><rect x={-70} y={-102} width={140} height={34} rx={8} fill={CORAL} stroke={INK} strokeWidth={4} /></g>}
    <Palm x={40} y={1100} s={1.1} /><Palm x={1050} y={1240} s={1.0} lean={-6} />
    {!empty
      ? <g><Label x={350} y={1220} text="HUGE POOL" o={on(f, t.at, 8)} bg={TURQ} c="#FFFFFF" />
        <Label x={860} y={1250} text="SHINY GYM" o={on(f, t.gym, 8)} bg={MINT} />
        <Label x={600} y={680} text="FREE WIFI" o={on(f, t.wifi, 8)} bg={GOLD} />
        <Sparkle x={760} y={980} t={clamp01((f - t.gym) / 14)} c="#FFFFFF" r={110} /></g>
      : <g><Cross x={350} y={1460} t={on(f, t.swim ?? t.at, 12)} r={170} /><Cross x={860} y={990} t={on(f, t.gym2 ?? t.gym, 12)} r={150} /></g>}
    <Grade id={`${id}-g`} tint="#FFE0A0" tintO={0.04} vig={0.32} />
  </Shot>
}

// ============================================================ CHECKOUT: "There's a line you didn't expect" — you read the bill at the desk, your friend peeks
export const ReadBill: React.FC<{ f: number; t: { at: number; expect: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 1060, z: lerp(1.05, 1.15, easeInOut(span(f, t.at, t.expect + 20))) }}>
    <Lobby id="hs6" morning desk={false} />
    <Cast who="htClerk" pose={act(f, [[t.at, 'idle', 'smiling']])} at={P(820, 1290, 0.9)} f={f} flip />
    <FrontDesk x={800} y={1420} w={560} />
    <Cast who="htFriend" pose={act(f, [[t.at, 'idle', 'neutral'], [t.expect, 'shock', 'worried']])} at={P(150, 1860, 0.98)} f={f} />
    <Suitcase x={40} y={1880} c={CORAL} s={0.9} />
    <Cast who="hero" pose={act(f, [[t.at, 'read', 'neutral'], [t.expect, 'read', 'shocked']])} at={P(440, 1880, 1.06)} f={f} />
    <g transform={`translate(560 ${1240}) rotate(-6)`}><rect x={-60} y={-90} width={120} height={180} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M-44 ${-60 + k * 30} h${k === 3 ? 70 : 88}`} stroke={k === 3 ? RED : '#C8C0D0'} strokeWidth={k === 3 ? 9 : 6} />)}</g>
    <g opacity={on(f, t.expect, 6)}><text x={560} y={1090} textAnchor="middle" fill={RED} style={BB(110)}>?!</text></g>
    <Grade id="hs6-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
  </Shot>
)

// ============================================================ TAXI: "That's one seventy one a night" — your friend turns the phone to you
export const Show171: React.FC<{ f: number; t: { at: number; night: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 1000, z: 1 }}>
    <BackSeat id="hs7" scroll={lerp(650, 760, span(f, t.at, t.at + 60))}>
      <Cast who="htFriend" pose={act(f, [[t.at, 'present', 'smug']])} at={P(320, 1800, 1.1)} f={f} />
      <Cast who="hero" pose={act(f, [[t.at, 'nervous', 'worried'], [t.night, 'shock', 'shocked']])} at={P(770, 1820, 1.1)} f={f} flip />
    </BackSeat>
    <g transform={`translate(540 ${lerp(860, 820, easeOut(span(f, t.at, t.at + 12)))}) scale(${lerp(0.7, 1, easeOut(span(f, t.at, t.at + 12)))})`}><PriceTag x={0} y={0} s={1.3} text="$171" sub="A NIGHT" c="#FFE2DC" ink={RED} /></g>
    <Grade id="hs7-g" tint="#FFD0A0" tintO={0.05} vig={0.45} />
  </Shot>
)

// ============================================================ APP: "so it was lower down" — the honest hotel's empty entrance, its manager slumps
export const SadHotel: React.FC<{ f: number; t: { at: number; lower: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <SunsetSky id="hs8" h={1400} sunX={820} sunY={700} tone="day" />
    <Mountains y={1100} />
    <Tower x={200} y={1400} w={680} h={1000} c="#FFD8D0" c2="#F0B8B0" crown="curve" lit={0.15} win="#9ADCF6" sign="DESERT ROSE" signC={GREEN} />
    <g transform="translate(540 1400)"><rect x={-180} y={-300} width={360} height={300} fill="#F2C8A0" stroke={INK} strokeWidth={6} /><rect x={-110} y={-240} width={220} height={240} fill="#BFE4F6" stroke={INK} strokeWidth={5} /><path d="M0 -240 V0" stroke={INK} strokeWidth={4} />
      <rect x={-220} y={-340} width={440} height={56} rx={14} fill={GREEN} stroke={INK} strokeWidth={5} /><text y={-302} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>$159 · ALL IN</text></g>
    <rect y={1400} width={SW} height={520} fill="#E8D8C4" /><rect y={1400} width={SW} height={30} fill="#D8C4A8" />
    <Palm x={90} y={1440} s={1.1} /><Palm x={1000} y={1440} s={1.05} lean={-6} />
    <PotPalm x={300} y={1520} /><PotPalm x={780} y={1520} />
    {/* # empty luggage cart = no guests */}
    <g transform="translate(860 1760)"><rect x={-90} y={-10} width={180} height={20} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M-80 -10 V-220 Q0 -280 80 -220 V-10" stroke={GOLD} strokeWidth={10} fill="none" /><circle cx={-70} cy={24} r={16} fill={INK} /><circle cx={70} cy={24} r={16} fill={INK} /></g>
    <Cast who="htGuestB" pose={act(f, [[t.at, 'idle', 'neutral'], [t.lower, 'slump', 'worried']])} at={P(420, 1860, 1.0)} f={f} />
    <g opacity={on(f, t.lower - 4, 8)} transform={`translate(160 ${lerp(760, 860, easeInOut(span(f, t.lower, t.lower + 20)))})`}><path d="M0 -90 V90 M-60 30 L0 90 L60 30" stroke={RED} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    <Label x={540} y={180} text="LOWER DOWN" o={on(f, t.lower - 4, 8)} bg={CREAM} size={50} />
    <Grade id="hs8-g" tint="#FFFFFF" tintO={0.02} vig={0.34} />
  </Shot>
)

// ============================================================ APP: "and charged it as a separate fee" — the bill shows the room and the fee as two lines
export const BillSep: React.FC<{ f: number; t: { at: number; separate: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.05, easeInOut(span(f, t.at, t.separate + 20))) }}>
    <BedTop id="hs9" />
    <LightPool id="hs9-l" x={540} y={960} rx={560} ry={700} color="#FFF4D0" o={0.5} />
    <g transform="translate(880 1600) rotate(-10)"><rect x={-90} y={-56} width={180} height={112} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-90} y={-30} width={180} height={22} fill={TURQ} /><text x={-70} y={40} fill={INK} style={BB(28, 2)}>ROOM KEY</text></g>
    <Bill x={540} y={480} s={1.5} r={1} rows={[['Room', '$129'], ['Resort fee', '$42', true]]} reveal={[1, on(f, t.at, 8)]} mark={easeOut(span(f, t.separate - 6, t.separate + 6))} />
    <g opacity={on(f, t.separate, 6)} transform={`translate(760 1260) rotate(-10) scale(${lerp(1.5, 1, easeOut(span(f, t.separate, t.separate + 8)))})`}><rect x={-180} y={-56} width={360} height={112} rx={14} fill="none" stroke={RED} strokeWidth={10} /><text y={28} textAnchor="middle" fill={RED} style={BB(76, 4)}>SEPARATE</text></g>
    <Grade id="hs9-g" tint="#FFE8C0" tintO={0.04} vig={0.42} />
  </Shot>
)

// ============================================================ APP: "And it worked" — behind the desk the clerk stacks cash, a chart on the wall goes up
export const Worked: React.FC<{ f: number; t: { at: number; worked: number } }> = ({ f, t }) => {
  const up = easeOut(span(f, t.at, t.at + 40))
  return <Shot cam={{ x: 540, y: 1000, z: 1.06 }}>
    <Lobby id="hs10" desk={false} />
    <g transform="translate(250 640)"><rect x={-150} y={-130} width={300} height={260} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-130} y={-90} fill={INK} style={BB(34, 2)}>FEES</text>
      <path d={`M-120 100 L-60 ${lerp(90, 40, up)} L0 ${lerp(90, 10, up)} L60 ${lerp(90, -30, up)} L120 ${lerp(90, -80, up)}`} stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-130 110 H130" stroke={INK} strokeWidth={4} /></g>
    <Cast who="htClerk" pose={act(f, [[t.at, 'countA', 'smug', 'countB', 10], [t.worked + 20, 'celebrate', 'smiling']])} at={P(600, 1290, 0.95)} f={f} />
    <FrontDesk x={600} y={1420} w={700} />
    {[0, 1, 2].map((k) => <CashStack key={k} x={420 + k * 120} y={1280} n={Math.round(lerp(2, 6 + k * 2, up))} s={0.75} />)}
    <Sparkle x={540} y={1100} t={clamp01((f - t.worked) / 14)} />
    <Grade id="hs10-g" tint="#FFC870" tintO={0.06} vig={0.4} />
  </Shot>
}

// ============================================================ END: "They're still there" — a hotel corridor; the room door still carries its $42 fee tag
export const DoorTag: React.FC<{ f: number; t: { at: number; still: number } }> = ({ f, t }) => {
  const swing = Math.sin((f - t.at) / 7) * 6 * (1 - clamp01((f - t.at) / 50))
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, t.at, t.at + 60))) }}>
    <rect width={SW} height={1920} fill="#F6DCC0" />
    {/* # corridor in perspective: side walls with doors, ceiling lights, patterned carpet */}
    <path d="M0 0 L380 620 L380 1260 L0 1920 Z" fill="#EFC8A8" /><path d="M1080 0 L700 620 L700 1260 L1080 1920 Z" fill="#EFC8A8" />
    <path d="M380 620 H700 V1260 H380 Z" fill="#E8B898" />
    <path d="M0 1920 L380 1260 H700 L1080 1920 Z" fill="#9A3A4A" />
    {Array.from({ length: 8 }, (_, k) => { const y = 1260 + k * k * 11 + k * 20; return <path key={k} d={`M${380 - (y - 1260) * 0.58} ${y} H${700 + (y - 1260) * 0.58}`} stroke={GOLD} strokeWidth={3} opacity={0.5} /> })}
    {[0, 1, 2].map((k) => <g key={k}><ellipse cx={540} cy={160 + k * 170} rx={60 - k * 14} ry={14 - k * 3} fill="#FFF4C8" /><Glow id={`hs11-c${k}`} x={540} y={170 + k * 170} r={200 - k * 50} c="#FFF2C0" o={0.35} /></g>)}
    {[[110, 0.95], [250, 0.55]].map(([x, s], k) => <g key={k}><path d={`M${x} ${620 - (x as number) * 0.55} L${(x as number) + 90 * (s as number)} ${620 - (x as number) * 0.55 + 140 * (s as number)} V${1260 + 120 * (s as number)} L${x} ${1260 + 400 * (s as number) - (x as number) * 0.3} Z`} fill="#B07A4A" stroke={INK} strokeWidth={3} /></g>)}
    {[[970, 0.95], [830, 0.55]].map(([x, s], k) => <g key={`r${k}`}><path d={`M${x} ${620 - (1080 - (x as number)) * 0.55} L${(x as number) - 90 * (s as number)} ${620 - (1080 - (x as number)) * 0.55 + 140 * (s as number)} V${1260 + 120 * (s as number)} L${x} ${1260 + 400 * (s as number) - (1080 - (x as number)) * 0.3} Z`} fill="#B07A4A" stroke={INK} strokeWidth={3} /></g>)}
    {/* # the end door, close: room number + handle + the swinging $42 tag */}
    <g transform="translate(540 940)">
      <rect x={-150} y={-320} width={300} height={640} rx={8} fill="#9A5A34" stroke={INK} strokeWidth={6} />
      <rect x={-120} y={-290} width={240} height={250} rx={6} fill="#A8662E" stroke="#8A4E22" strokeWidth={4} /><rect x={-120} y={0} width={240} height={290} rx={6} fill="#A8662E" stroke="#8A4E22" strokeWidth={4} />
      <rect x={-60} y={-250} width={120} height={60} rx={8} fill={GOLD} stroke={INK} strokeWidth={3} /><text y={-208} textAnchor="middle" fill={INK} style={BB(40, 2)}>1207</text>
      <circle cx={100} cy={0} r={18} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={90} y={-6} width={40} height={14} rx={6} fill={GOLD} stroke={INK} strokeWidth={3} />
      <g transform={`translate(110 10) rotate(${swing})`}><path d="M0 0 V70" stroke={INK} strokeWidth={4} /><g transform="translate(20 140) scale(0.6)"><PriceTag x={0} y={0} text="$42" sub="RESORT FEE" c="#FFE0D8" ink={RED} r={-6} /></g></g>
    </g>
    <Label x={540} y={200} text="STILL THERE" o={on(f, t.still, 8)} bg={CORAL} c="#FFFFFF" size={52} />
    <Grade id="hs11-g" tint="#FFC890" tintO={0.05} vig={0.45} />
  </Shot>
}

// ============================================================ a busy top-down table behind the app shots (map, guidebook, drinks, snacks, laptop, sunglasses, plant)
// # tone 'warm' (your flat at night) or 'day' (bright café table) so the app shots don't all look the same
export const TableBg: React.FC<{ id: string; tone?: 'warm' | 'day' }> = ({ id, tone = 'warm' }) => {
  const wood = tone === 'warm' ? ['#9A6234', '#8A5228'] : ['#E8C89A', '#D8B482']
  return <g>
    <rect width={SW} height={1920} fill={wood[0]} />
    {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M0 ${80 + k * 120} Q540 ${50 + k * 120} 1080 ${90 + k * 120}`} stroke={wood[1]} strokeWidth={6} fill="none" opacity={0.7} />)}
    <LightPool id={`${id}-l`} x={540} y={900} rx={620} ry={760} color="#FFF0C8" o={tone === 'warm' ? 0.35 : 0.25} />
    {/* # top-left: Vegas map with pins */}
    <g transform="translate(130 200) rotate(-10)"><rect x={-180} y={-130} width={360} height={260} fill="#F6E8C8" stroke={INK} strokeWidth={4} />
      <path d="M-160 -30 Q-60 -70 40 -10 T160 10" stroke="#9ADCF6" strokeWidth={12} fill="none" /><path d="M-80 -130 V130 M60 -130 V130 M-180 50 H180" stroke="#E0C8A0" strokeWidth={5} />
      {[[-50, 20], [70, -50]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><path d="M0 0 Q-16 -22 0 -36 Q16 -22 0 0 Z" fill={RED} stroke={INK} strokeWidth={3} /></g>)}</g>
    {/* # top-right: guidebook + sunglasses */}
    <g transform="translate(960 230) rotate(12)"><rect x={-110} y={-150} width={220} height={300} rx={10} fill={CORAL} stroke={INK} strokeWidth={5} /><text y={-70} textAnchor="middle" fill="#FFFFFF" style={BB(54, 4)}>VEGAS</text><Palm x={0} y={130} s={0.28} /></g>
    <g transform="translate(900 520) rotate(-14)"><circle cx={-50} r={40} fill="#2A2E36" stroke={INK} strokeWidth={5} /><circle cx={50} r={40} fill="#2A2E36" stroke={INK} strokeWidth={5} /><path d="M-12 -6 Q0 -16 12 -6 M-90 -10 L-150 -40 M90 -10 L150 -40" stroke={INK} strokeWidth={6} fill="none" /><path d="M-70 -20 L-40 -30" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} /></g>
    {/* # left edge: iced drink with straw; right edge: coffee */}
    <g transform="translate(70 1050)"><circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle r={54} fill={tone === 'warm' ? '#FF9A6A' : '#FFD25A'} /><rect x={-14} y={-14} width={28} height={28} fill="#FFFFFF" opacity={0.7} transform="rotate(20)" /><path d="M10 -10 L60 -90" stroke={RED} strokeWidth={8} /></g>
    <g transform="translate(1010 1100)"><circle r={64} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle r={48} fill="#6A3A22" /><path d="M64 -6 q30 10 0 34" stroke={INK} strokeWidth={6} fill="none" /></g>
    {/* # bottom: popcorn bowl, laptop corner, notebook + pen, little plant */}
    <g transform="translate(150 1760)"><circle r={130} fill={RED} stroke={INK} strokeWidth={6} /><circle r={104} fill="#FFFFFF" />{Array.from({ length: 14 }, (_, k) => <circle key={k} cx={Math.cos(k * 1.7) * (20 + (k % 4) * 18)} cy={Math.sin(k * 1.7) * (20 + (k % 4) * 18)} r={20} fill="#FFF4D8" stroke={INK} strokeWidth={2} />)}</g>
    <g transform="translate(990 1760) rotate(-12)"><rect x={-180} y={-130} width={360} height={260} rx={14} fill="#C8CCD8" stroke={INK} strokeWidth={5} /><rect x={-160} y={-110} width={320} height={190} rx={6} fill="#2A2E36" /><rect x={-150} y={-100} width={300} height={40} fill={TURQ} /></g>
    <g transform="translate(60 1420) rotate(8)"><rect x={-90} y={-120} width={180} height={240} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M-70 ${-80 + k * 32} H70`} stroke="#9ADCF6" strokeWidth={3} />)}<path d="M-50 -60 H40 M-50 -28 H20" stroke={INK} strokeWidth={5} /></g>
    <g transform="translate(1030 1420) rotate(-30)"><rect x={-10} y={-120} width={20} height={220} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M-10 100 L0 130 L10 100 Z" fill={INK} /></g>
  </g>
}
