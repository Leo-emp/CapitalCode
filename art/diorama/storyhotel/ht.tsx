// ============================================================
// STORY SHORT — "Why the Cheapest Hotel Can Cost You More" (2026-12-05, job 20261205-0018_why-the-cheapest-hotel-can-cost-you-more)
// "You" story (owner-approved script): you book the cheaper Vegas hotel ($129 + a small grey "plus fees" line), never use the
// pool, pay a $42/night resort fee at checkout, your friend does the maths in the taxi ($171 vs $159), the app ranking trick,
// $2B in 2015, the May 2025 rule (full price up front, fees not banned), $55 at some big resorts, the price you see first.
// Cast: our usual hero as YOU, htFriend (your best friend), htClerk (front desk), htGuestA/B (guests / the honest hotel).
// Fresh sets (props.tsx): resort skyline at sunset, your flat at dusk, the booking app, the gold lobby, the pool deck, the gym,
// the evening city, the morning lobby + bill, the taxi back seat, the hotel row, the money mountain, the rule-makers.
// Still cameras unless a move has a reason (a reveal, a push on a reaction). Nothing covers anything.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, LightPool, Grade, Rays, Crowd, type At } from '../story/kit'
import {
  SW, SH, INK, CORAL, GOLD, TURQ, MINT, CREAM, RED, GREEN, GREY, BB, IN, Grad, Glow, SunsetSky, Mountains, Palm, Tower, ResortSkyline,
  AppList, Phone, Thumb, Bubble, Flat, Sofa, CoffeeTable, Lobby, FrontDesk, PotPalm, PoolDeck, Lounger, Umbrella, Gym, WifiSign,
  Bill, PriceTag, CashStack, Note, Magnifier, Cab, NightCity, BackSeat, CalcScreen, Capitol, Gavel, type HotelCard,
} from './props'
import { Bedroom, HomeDesk, Kitchen as _K, Balcony as _B, Office, MarbleTable, CuttingMat, MarbleDesk, TowelTop, PlaneCabin, Podium, Pylon, ManagerOffice, Entrance, PoolWall, TaxiStreet, Dashboard, CalcBillboard, RedLight, MagicStage, Boardroom, WelcomeSign, Newsstand, Rooftop, Carousel } from './htsets'
import { TableBg, Careful, Handoff, Find, BigCard, Unaware, Amenities, ReadBill, Show171, SadHotel, BillSep, Worked, DoorTag } from './htshots'

const P =(x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const HERO_SKIN: [string, string] = ['#7A5A44', '#5E4434']

// # the two hotels of the story (the $129 one with "+ fees", the honest $159 one) + two more for the list
const ONE: HotelCard = { name: 'Sunset Palms', price: 129, fee: true, star: 4, pic: 'pool' }
const TWO: HotelCard = { name: 'Desert Rose', price: 159, star: 4, pic: 'tower' }
const MORE: HotelCard[] = [{ name: 'Golden Mirage', price: 189, fee: true, star: 5, pic: 'gold' }, { name: 'Palm Court', price: 205, star: 4, pic: 'palm' }]

// # a sparkle burst (on a cue), for reveals
const Burst: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 160 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
// # a big red cross drawn over something said with "not"/"never" (r68)
const Cross: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 120 }) => (
  <g opacity={t}><path d={`M${x - r} ${y - r} L${x - r + 2 * r * clamp01(t * 2)} ${y - r + 2 * r * clamp01(t * 2)}`} stroke={RED} strokeWidth={28} strokeLinecap="round" />
    <path d={`M${x + r} ${y - r} L${x + r - 2 * r * clamp01(t * 2 - 1)} ${y - r + 2 * r * clamp01(t * 2 - 1)}`} stroke={RED} strokeWidth={28} strokeLinecap="round" /></g>
)
// # a small top label (time/number), e.g. "EXAMPLE"
const Label: React.FC<{ x: number; y: number; text: string; o?: number; c?: string; bg?: string; size?: number }> = ({ x, y, text, o = 1, c = INK, bg = '#FFFFFF', size = 40 }) => (
  <g opacity={o} transform={`translate(${x} ${y})`}><rect x={-text.length * size * 0.27 - 24} y={-size * 0.85} width={text.length * size * 0.54 + 48} height={size * 1.3} rx={size * 0.65} fill={bg} stroke={INK} strokeWidth={4} />
    <text y={size * 0.2} textAnchor="middle" fill={c} style={BB(size, 2)}>{text}</text></g>
)
// # suitcase (rolling)
const Suitcase: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-170} width={120} height={160} rx={18} fill={c} stroke={INK} strokeWidth={5} /><path d="M-30 -170 V-230 H30 V-170" stroke={INK} strokeWidth={8} fill="none" />
    <path d="M-60 -120 H60 M-60 -70 H60" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} /><circle cx={-40} cy={-4} r={10} fill={INK} /><circle cx={40} cy={-4} r={10} fill={INK} /></g>
)

// ============================================================ HOOK (s1–s3)
const HtHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), cheapest = c('s1:cheapest'), screen = c('s1:screen'), most = c('s1:most'), expensive = c('s1:expensive'), careful = c('s1:careful')
  const s2 = c('s2'), know = c('s2:know'), designed = c('s2:designed'), secret = c('s2:secret'), price2 = c('s2:price')
  const s3 = c('s3'), tiny = c('s3:tiny'), line3 = c('s3:line'), scrolled = c('s3:scrolled'), past = c('s3:past')
  const if1 = c('s1:if'), you3 = c('s3:you')
  // # r133: every shot 1.5–3.5 s ("tiny" = the close-up on the tiny line, "scroll" = the wide flick past it)
  const shot = cut(f, [[0, 'flip'], [if1, 'careful'], [s2, 'clerk'], [designed, 'secret'], [s3, 'tiny'], [you3, 'scroll']])

  if (shot === 'careful') return <Careful f={f} t={{ at: if1, careful }} />

  if (shot === 'flip') {
    // # VISUAL HOOK: a giant phone over the sunset resort skyline; the $129 card rises to the top with a gold glow, then FLIPS to
    // # its real $171 on "expensive" and coins spill out of the screen; you below, phone in hand, from smug to shocked
    const rise = easeOut(span(f, 0, cheapest + 10)), flip = clamp01((f - expensive) / 10), back = flip > 0.5
    const sx = Math.abs(Math.cos(flip * Math.PI))
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.05, easeInOut(span(f, expensive, careful + 20))) }}>
      <SunsetSky id="k1" h={1300} sunX={820} sunY={980} />
      <Mountains y={1080} />
      <ResortSkyline y={1300} lit={0.45} />
      <rect x={0} y={1300} width={SW} height={620} fill="#F2CFA0" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1330 + k * k * 12} width={SW} height={4} fill="#E2B888" />)}
      <Palm x={70} y={1420} s={1.2} /><Palm x={1010} y={1440} s={1.1} lean={-6} />
      <Glow id="k1-ph" x={540} y={760} r={560} c="#FFF4C8" o={0.55} />
      <Phone x={540} y={760} s={0.98}>
        <AppList cards={[ONE, TWO, MORE[0]]} scroll={lerp(-260, 0, rise)} feeO={0.9} hi={[on(f, cheapest, 10)]} sorted={1} />
        {flip > 0 && <g transform={`translate(280 425) scale(${sx} 1) translate(-280 -115)`}>{!back
            ? <g><rect x={24} y={0} width={512} height={230} rx={28} fill="#FFFFFF" stroke={GOLD} strokeWidth={8} /><text x={510} y={160} textAnchor="end" fill={INK} style={BB(92)}>$129</text></g>
            : <g><rect x={24} y={0} width={512} height={230} rx={28} fill="#FFE2DC" stroke={RED} strokeWidth={10} /><text x={60} y={70} fill={RED} style={IN(32, 900)}>REAL PRICE</text><text x={60} y={110} fill={GREY} style={IN(24, 700)}>$129 + $42 fee</text>
              <text x={510} y={190} textAnchor="end" fill={RED} style={BB(150)}>$171</text></g>}</g>}
      </Phone>
      {back && Array.from({ length: 9 }, (_, k) => { const t = clamp01((f - expensive - 6 - k * 2) / 26)
        return <g key={k} opacity={t > 0 ? 1 : 0} transform={`translate(${540 + (k % 2 ? 1 : -1) * (300 + (80 + k * 25) * t)} ${600 + k * 30 + 700 * t * t - 160 * t})`}><circle r={26} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={11} textAnchor="middle" fill="#9A6A10" style={BB(30)}>$</text></g> })}
      <Burst x={540} y={660} t={clamp01((f - expensive) / 14)} c={RED} r={380} />
      <Cast who="hero" pose={act(f, [[0, 'phone', 'smug'], [screen, 'confident', 'smug'], [expensive + 2, 'shock', 'shocked'], [careful, 'facepalm', 'worried']])} at={P(250, 1860, 1.0)} f={f} />
      <Label x={880} y={1520} text="EXAMPLE" o={0.9} size={36} />
      <Grade id="k1-g" tint="#FFB86B" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'clerk') return <ManagerOffice f={f} t={{ at: s2, know }} />
  if (shot === 'secret') {
    // # here's the secret behind that price: on the desk a big $129 tag; its corner lifts on "secret" and a hidden $42 slip peeks out
    const lift = easeOut(span(f, secret, price2 + 6))
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.08, easeInOut(span(f, secret, s3))) }}>
      <Grad id="k4" top="#7A3A2A" bottom="#5A2A1E" />
      {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M0 ${200 + k * 120} Q540 ${170 + k * 120} 1080 ${210 + k * 120}`} stroke="#8A4A34" strokeWidth={6} fill="none" opacity={0.7} />)}
      <LightPool id="k4-l" x={540} y={1000} rx={520} ry={420} color="#FFE2A8" o={0.45} />
      <g transform="translate(160 520) rotate(-10)"><rect x={-90} y={-60} width={180} height={120} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-60 -20 H60 M-60 10 H40" stroke="#D8D0DE" strokeWidth={8} /></g>
      <g transform="translate(900 1520)"><circle r={90} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle r={66} fill="#6A3A22" /><path d="M90 -10 q40 10 0 40" stroke={INK} strokeWidth={6} fill="none" /></g>
      <g transform="translate(200 1500) rotate(20)"><rect x={-20} y={-120} width={40} height={180} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M0 -150 v30" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-160} r={12} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(870 560) rotate(12)"><rect x={-110} y={-150} width={220} height={300} rx={14} fill="#2A2E36" stroke={INK} strokeWidth={5} /><rect x={-90} y={-130} width={180} height={70} rx={6} fill="#BFE8C8" /><text x={78} y={-80} textAnchor="end" fill={INK} style={BB(50)}>171</text>
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-88 + (k % 3) * 62} y={-40 + Math.floor(k / 3) * 46} width={52} height={36} rx={6} fill={k === 11 ? CORAL : "#5A6672"} />)}</g>
      <g transform="translate(180 1160) rotate(-18)"><rect x={-80} y={-130} width={160} height={260} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M-60 ${-100 + k * 30} H${k % 2 ? 30 : 60}`} stroke="#C8C0D0" strokeWidth={6} />)}<path d="M-80 130 l20 -14 l20 14 l20 -14 l20 14 l20 -14 l20 14 l20 -14 l20 14" fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>
      <g transform="translate(860 1180) rotate(-8)"><rect x={-90} y={-56} width={180} height={112} rx={14} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={-90} y={-30} width={180} height={22} fill={INK} /><text x={-70} y={40} fill={INK} style={BB(28, 2)}>ROOM KEY</text></g>
      <g transform="translate(560 1640) rotate(6)"><circle cx={-70} r={46} fill="#BFE4F6" opacity={0.6} stroke={INK} strokeWidth={6} /><circle cx={70} r={46} fill="#BFE4F6" opacity={0.6} stroke={INK} strokeWidth={6} /><path d="M-24 0 Q0 -18 24 0 M-116 -6 L-170 -30 M116 -6 L170 -30" stroke={INK} strokeWidth={6} fill="none" /></g>
      <g transform="translate(560 1000)">
        <g transform={`translate(${lerp(0, 40, lift)} ${lerp(0, 150, lift)}) rotate(${lerp(0, 8, lift)})`}><PriceTag x={0} y={0} s={1.25} text="$42" sub="HIDDEN" c="#FFE0D8" ink={RED} o={on(f, secret, 6)} /></g>
        <g transform={`rotate(${lerp(0, -12, lift)} -190 -110)`}><PriceTag x={0} y={0} s={1.3} text="$129" c="#FFFFFF" />
          <path d="M150 -150 V150" stroke={RED} strokeWidth={8} strokeDasharray={`${300 * easeInOut(span(f, designed + 4, designed + 24))} 400`} opacity={1 - lift} /></g>
      </g>
      <Burst x={620} y={1180} t={clamp01((f - price2) / 14)} />
      <Grade id="k4-g" tint="#FFB070" tintO={0.06} vig={0.5} />
    </Shot>
  }
  // # it starts with one tiny line you scrolled right past: your thumb flicks the hotel list; a tiny grey "+ fees" line slides by
  const flick = easeInOut(span(f, scrolled - 6, past + 12))
  // # the "tiny" part is a close-up on the grey line (x≈505, y≈877 on screen), the "scroll" part is the full phone
  return <Shot cam={shot === 'tiny' ? { x: 520, y: 860, z: lerp(1.2, 1.28, easeInOut(span(f, s3, you3))) } : still()}>
    <Bedroom id="k5" />
    <Phone x={560} y={900} s={1.25} r={-3}>
      <AppList cards={[ONE, TWO, ...MORE]} scroll={lerp(0, 380, flick)} feeO={1} />
      <g opacity={on(f, line3 - 4, 8) * (1 - on(f, scrolled + 4, 8))}><ellipse cx={300} cy={512 - lerp(0, 380, flick)} rx={110} ry={42} fill="none" stroke={CORAL} strokeWidth={6} strokeDasharray="14 10" /></g>
    </Phone>
    <Thumb x={lerp(700, 660, flick)} y={lerp(1520, 1440, flick)} r={-14} s={1.3} skin={HERO_SKIN} />
    <Label x={540} y={300} text="TINY LINE" o={on(f, tiny, 8) * (1 - on(f, past, 8))} bg={CREAM} />
    <Grade id="k5-g" tint="#FFB86B" tintO={0.06} vig={0.5} />
  </Shot>
}

// ============================================================ BOOKING + THE STAY (s4–s9)
const HtBook: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), friend4 = c('s4:friend'), planning = c('s4:planning'), four = c('s4:four'), vegas = c('s4:vegas'), charge4 = c('s4:charge'), booking = c('s4:booking')
  const s5 = c('s5'), hotelOne = c('s5:hotel'), twentyNine = c('s5:twenty'), hotelTwo = c('s5:hotel#2'), fifty = c('s5:fifty')
  const s6 = c('s6'), small = c('s6:small'), plus = c('s6:plus'), dont = c("s6:don't"), notice = c('s6:notice')
  const s7 = c('s7'), book = c('s7:book'), text7 = c('s7:text'), got = c('s7:got'), deal = c('s7:deal')
  const s8 = c('s8'), amazing = c('s8:amazing'), pool = c('s8:pool'), gym = c('s8:gym'), wifi = c('s8:wifi')
  const s9 = c('s9'), city = c('s9:city'), never = c('s9:never'), swim = c('s9:swim'), never2 = c('s9:never#2'), gym9 = c('s9:gym')
  const youre4 = c("s4:you're"), you6 = c('s6:you'), huge = c('s8:huge'), shiny = c('s8:shiny'), free = c('s8:free'), you9 = c('s9:you')
  // # r133: every shot 1.5–3.5 s — BOOKED + text are one shot, pool/gym/wifi one moving shot, "never swim / never gym" one shot
  const shot = cut(f, [[s4, 'sofa'], [youre4, 'handoff'], [s5, 'find'], [hotelOne, 'one'], [hotelTwo, 'twoc'], [s6, 'fees'], [you6, 'unaware'], [s7, 'book'],
    [s8, 'lobby'], [huge, 'amen'], [s9, 'city'], [you9, 'never']])

  if (shot === 'handoff') return <Handoff f={f} t={{ at: youre4 }} />
  if (shot === 'find') return <Find f={f} t={{ at: s5, two: c('s5:two') }} />
  if (shot === 'one') return <BigCard f={f} t={{ at: hotelOne, price: twentyNine }} one />
  if (shot === 'twoc') return <BigCard f={f} t={{ at: hotelTwo, price: fifty }} one={false} />
  if (shot === 'unaware') return <Unaware f={f} t={{ at: you6, notice }} />
  if (shot === 'amen') return <Amenities id="b8a" f={f} t={{ at: huge, gym: shiny, wifi: free }} />
  if (shot === 'never') return <Amenities id="b12a" f={f} t={{ at: you9, gym: gym9, wifi: 0, swim, gym2: gym9 }} empty />
  void text7; void pool; void gym; void wifi; void never; void never2; void dont; void deal

  if (shot === 'sofa') {
    // # you and your best friend on the sofa at dusk, planning: a city guide, the laptop, popcorn; "four nights" fingers, the phone handed to you
    return <Shot cam={still()}>
      <Flat id="b1" sofaY={1480} />
      <Sofa x={540} y={1520} w={760} />
      <Cast who="htFriend" pose={act(f, [[s4, 'sit', 'smiling'], [planning, 'talk', 'smiling'], [four, 'countA', 'smiling'], [vegas, 'celebrate', 'smiling'], [charge4 - 6, 'offer', 'smiling']])} at={P(370, 1560, 0.95)} f={f} />
      <Cast who="hero" pose={act(f, [[s4, 'sit', 'smiling'], [friend4, 'talk', 'smiling'], [charge4, 'receive', 'smiling'], [booking, 'phone', 'smug']])} at={P(700, 1560, 0.95)} f={f} flip />
      <CoffeeTable x={540} y={1700} />
      <g opacity={on(f, vegas, 8)} transform={`translate(240 ${lerp(1100, 1060, on(f, vegas, 12))})`}><rect x={-80} y={-110} width={160} height={200} rx={8} fill={CORAL} stroke={INK} strokeWidth={5} /><text y={-40} textAnchor="middle" fill="#FFFFFF" style={BB(48, 3)}>VEGAS</text><Palm x={0} y={80} s={0.25} /><circle cx={30} cy={10} r={20} fill="#FFE07A" /></g>
      <Label x={540} y={290} text="4 NIGHTS" o={on(f, four, 8) * (1 - on(f, charge4, 10))} bg={GOLD} />
      <Grade id="b1-g" tint="#FFB070" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'fees') {
    // # under the first price, a small grey line "+ fees": a magnifier shows it to US; on "notice" your thumb swipes on and it slides away
    const swipe = easeInOut(span(f, notice - 2, notice + 16))
    return <Shot cam={{ x: 540, y: 900, z: lerp(1.0, 1.1, easeInOut(span(f, s6, plus))) }}>
      <HomeDesk id="b3" />
      <Phone x={540} y={900} s={1.3} r={-2}><AppList cards={[ONE, TWO, ...MORE]} scroll={lerp(0, 300, swipe)} feeO={0.9} /></Phone>
      <g opacity={on(f, small, 10) * (1 - swipe)}>
        <circle cx={430} cy={820} r={170} fill="#FFFFFF" />
        <text x={430} y={845} textAnchor="middle" fill="#9A93A3" style={IN(76, 600)}>+ fees</text>
        <Magnifier x={430} y={820} r={170} />
      </g>
      <Thumb x={lerp(700, 640, swipe)} y={lerp(1520, 1380, swipe)} r={-14} s={1.3} skin={HERO_SKIN} />
      <Grade id="b3-g" tint="#FFB070" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'book') {
    // # you book hotel one: tap on the $129 card, a green "BOOKED" check card pops
    const done = on(f, book + 10, 10)
    return <Shot cam={still()}>
      <TableBg id="b4" tone="warm" />
      <Phone x={540} y={900} s={1.3} r={-2}>
        <AppList cards={[ONE, TWO, ...MORE]} tap={[clamp01((f - book) / 14)]} hi={[on(f, book, 6)]} />
        <g opacity={done} transform={`translate(280 ${lerp(640, 560, done)})`}><rect x={-220} y={-150} width={440} height={300} rx={36} fill="#FFFFFF" stroke={GREEN} strokeWidth={8} />
          <circle cy={-40} r={60} fill={GREEN} /><path d="M-28 -40 L-6 -16 L32 -64" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text y={90} textAnchor="middle" fill={INK} style={BB(70, 3)}>BOOKED</text></g>
        {/* # then the chat with your friend slides up over it: "Got us a deal." (s7 "and text your friend") */}
        <g transform={`translate(0 ${lerp(1060, 560, easeOut(span(f, text7 - 2, text7 + 12)))})`}>
          <rect width={560} height={520} rx={36} fill="#F2EEF6" stroke="#D8D0DE" strokeWidth={4} />
          <circle cx={70} cy={60} r={32} fill={CORAL} stroke={INK} strokeWidth={3} /><text x={120} y={72} fill={INK} style={IN(30, 800)}>Best friend</text>
          <Bubble x={40} y={170} text="Vegas trip?!" mine={false} w={280} />
          <Bubble x={520} y={lerp(420, 300, easeOut(span(f, got - 4, got + 8)))} text="Got us a deal." o={on(f, got - 4, 6)} w={400} />
          <g opacity={on(f, deal + 4, 6)}><text x={510} y={380} textAnchor="end" fill={TURQ} style={IN(24, 800)}>✓✓ Sent</text></g>
        </g>
      </Phone>
      <Thumb x={600} y={lerp(1500, 1420, on(f, book - 4, 6) * (1 - on(f, book + 8, 8)))} r={-10} s={1.3} skin={HERO_SKIN} />
      <Burst x={540} y={700} t={clamp01((f - book - 10) / 14)} c={GREEN} r={420} />
      <Grade id="b4-g" tint="#FFB070" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'lobby') {
    // # the hotel is amazing: you and your friend roll in with suitcases under the chandelier, mouths open, then cheer
    const walk = easeOut(span(f, s8 - 6, amazing + 10))
    return <Shot cam={{ x: 540, y: lerp(1040, 960, easeInOut(span(f, s8, pool))), z: 1.04 }}>
      <Lobby id="b7" desk={false} />
      <FrontDesk x={760} y={1300} w={560} />
      <Cast who="htClerk" pose={act(f, [[s8, 'waveA', 'smiling', 'waveB', 14]])} at={P(760, 1180, 0.7)} f={f} />
      <Cast who="htFriend" pose={act(f, [[s8, 'walkA', 'smiling', 'walkB', 14], [amazing, 'celebrate', 'smiling']])} at={P(lerp(120, 330, walk), 1820, 1.0)} f={f} />
      <Suitcase x={lerp(20, 210, walk)} y={1830} c={CORAL} />
      <Cast who="hero" pose={act(f, [[s8, 'walkA', 'smiling', 'walkB', 14], [amazing, 'lookFar', 'shocked'], [amazing + 14, 'taDa', 'smiling']])} at={P(lerp(300, 560, walk), 1850, 1.05)} f={f} />
      <Suitcase x={lerp(420, 690, walk)} y={1860} c={TURQ} />
      <Grade id="b7-g" tint="#FFC870" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'city') {
    // # but you're out seeing the city all day: the evening city of lit towers and signs, you two walking and taking photos
    const walk = easeInOut(span(f, s9, never))
    return <Shot cam={still()}>
      <NightCity id="b11" />
      <Cast who="htFriend" pose={act(f, [[s9, 'walkA', 'smiling', 'walkB', 14], [city, 'phone', 'smiling']])} at={P(lerp(260, 380, walk), 1700, 0.95)} f={f} />
      <Cast who="hero" pose={act(f, [[s9, 'walkA', 'smiling', 'walkB', 14], [city, 'pointUp', 'smiling']])} at={P(lerp(560, 680, walk), 1720, 1.0)} f={f} flip />
      <Cab x={lerp(1500, 860, easeOut(span(f, s9, city + 20)))} y={1880} s={1.3} dir={-1} />
      <Label x={540} y={280} text="ALL DAY" o={on(f, city - 4, 8)} bg={GOLD} />
      <Grade id="b11-g" tint="#FF9AC0" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'nopool') {
    // # you never swim: the pool deck at noon, two folded towels untouched on an empty lounger; a red cross on "swim"
    return <Shot cam={still()}>
      <PoolDeck id="b12" deckY={1000} />
      <g transform="translate(540 1720)"><rect x={-120} y={-40} width={240} height={50} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-110} y={-80} width={220} height={44} rx={10} fill={TURQ} stroke={INK} strokeWidth={4} /><rect x={-100} y={-118} width={200} height={40} rx={10} fill={CORAL} stroke={INK} strokeWidth={4} /></g>
      <Cross x={540} y={1340} t={on(f, swim, 12)} r={150} />
      <Grade id="b12-g" tint="#FFE0A0" tintO={0.04} vig={0.34} />
    </Shot>
  }
  // # never use the gym: the empty gym, the treadmills still, your trainers clean in their box; a red cross on "gym"
  return <Shot cam={still()}>
    <Gym id="b13" />
    <g transform="translate(540 1740)"><rect x={-150} y={-90} width={300} height={100} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-130 -60 q60 -50 120 0 h-120 Z" fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M10 -60 q60 -50 120 0 h-120 Z" fill={CORAL} stroke={INK} strokeWidth={4} /></g>
    <Cross x={540} y={1180} t={on(f, gym9, 12)} r={150} />
    <Grade id="b13-g" tint="#E0FFF8" tintO={0.04} vig={0.34} />
  </Shot>
}

// ============================================================ CHECKOUT + THE TAXI MATHS (s10–s19)
const HtCheckout: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), checkout = c('s10:checkout'), clerk = c('s10:clerk'), slides = c('s10:slides'), desk = c('s10:desk')
  const s11 = c('s11'), expect = c('s11:expect'), resort = c('s11:resort'), forty = c('s11:forty'), per = c('s11:per'), night11 = c('s11:night')
  const s12 = c('s12'), four = c('s12:four'), one12 = c('s12:one'), sixty = c('s12:sixty')
  const s13 = c('s13'), never = c('s13:never'), pool13 = c('s13:pool')
  const s14 = c('s14'), every = c('s14:every'), pays = c('s14:pays')
  const s15 = c('s15'), taxi = c('s15:taxi'), friend15 = c('s15:friend'), maths = c('s15:maths')
  const s16 = c('s16'), plus = c('s16:plus'), forty16 = c('s16:forty'), thats = c("s16:that's"), seventy = c('s16:seventy'), night16 = c('s16:night')
  const s17 = c('s17'), other = c('s17:other'), fifty = c('s17:fifty'), nothing = c('s17:nothing')
  const s18 = c('s18'), deal = c('s18:deal'), twelve = c('s18:twelve'), every18 = c('s18:every')
  const s19 = c('s19'), forty19 = c('s19:forty'), gone = c('s19:gone'), picked = c('s19:picked'), cheaper = c('s19:cheaper')
  // # r133: every shot 1.5–3.5 s — the taxi leaving + the back seat are one back-seat shot; the bill and the 171 maths are split in two
  const shot = cut(f, [[s10, 'morning'], [clerk, 'slide'], [s11, 'read'], [resort + 6, 'bill'], [s12, 'four'], [s13, 'protest'], [s14, 'rack'], [s15, 'seat'], [s16, 'calc'], [thats - 12, 'show'],
    [s17, 'calc2'], [s18, 'deal'], [s19, 'gone'], [picked, 'face']])

  if (shot === 'read') return <ReadBill f={f} t={{ at: s11, expect }} />
  if (shot === 'show') return <Show171 f={f} t={{ at: thats - 12, night: night16 }} />
  void taxi

  if (shot === 'morning') return <Entrance f={f} t={{ at: s10, checkout }} />
  if (shot === 'slide') {
    // # the clerk slides your bill across the desk: close on the gold desk top, the clerk's hands, the folded bill gliding to you
    const glide = easeInOut(span(f, slides, desk + 10))
    return <Shot cam={still()}>
      <Lobby id="c2" morning desk={false} />
      <g transform="translate(860 560)"><rect x={-130} y={-20} width={260} height={270} rx={12} fill="#9A5A34" stroke={INK} strokeWidth={5} />{Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${-80 + (k % 3) * 80} ${(Math.floor(k / 3)) * 80})`}><rect x={-30} y={0} width={60} height={60} rx={6} fill="#7A4424" stroke={INK} strokeWidth={3} /><circle cx={0} cy={14} r={7} fill="none" stroke={GOLD} strokeWidth={4} /><path d="M0 20 v22" stroke={GOLD} strokeWidth={5} /></g>)}</g>
      <Cast who="htClerk" pose={act(f, [[clerk, 'present', 'smiling'], [slides, 'push', 'smiling']])} at={P(540, 1180, 1.25)} f={f} />
      <path d="M0 900 H1080 V1920 H0 Z" fill="#B8703E" />
      <path d="M0 900 H1080 L1080 1160 H0 Z" fill="#F2C060" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220} 900 L${k * 240 - 60} 1160`} stroke="#E0A840" strokeWidth={4} />)}
      {Array.from({ length: 5 }, (_, k) => <rect key={`p${k}`} x={k * 220 + 30} y={1200} width={170} height={680} rx={14} fill="#A8622E" stroke="#8A4E22" strokeWidth={5} />)}
      <rect x={0} y={1160} width={SW} height={24} fill="#F2C060" stroke={INK} strokeWidth={4} />
      <g transform={`translate(${lerp(540, 540, glide)} ${lerp(940, 1400, glide)}) scale(${lerp(0.7, 1.15, glide)})`}><rect x={-160} y={-90} width={320} height={190} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-160} y={-90} width={320} height={56} fill={GOLD} stroke={INK} strokeWidth={5} />
        <text y={-50} textAnchor="middle" fill={INK} style={BB(40, 3)}>YOUR BILL</text>{[0, 1, 2].map((k) => <rect key={k} x={-120} y={-10 + k * 34} width={k === 1 ? 160 : 220} height={14} rx={7} fill="#D8D0DE" />)}</g>
      <g transform="translate(870 980)"><ellipse cx={0} cy={0} rx={44} ry={10} fill="#C8963A" stroke={INK} strokeWidth={3} /><path d="M-36 0 Q-36 -50 0 -50 Q36 -50 36 0 Z" fill="#F2C060" stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(180 1010)"><rect x={-60} y={-20} width={120} height={40} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-40 0 h80" stroke={TURQ} strokeWidth={8} /></g>
      <Grade id="c2-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'bill') {
    // # there's a line you didn't expect: the bill fills the frame; the RESORT FEE $42 line is marked in coral; "PER NIGHT" stamp
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, resort, night11 + 20))) }}>
      <Grad id="c3" top="#F2C060" bottom="#D89A3A" />
      {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 130 - 200} 0 L${k * 130 + 300} 1920`} stroke="#E0A840" strokeWidth={6} opacity={0.6} />)}
      <LightPool id="c3-l" x={540} y={960} rx={560} ry={700} color="#FFF4D0" o={0.5} />
      <g transform="translate(160 1500) rotate(-30)"><rect x={-14} y={-150} width={28} height={260} rx={8} fill={INK} /><rect x={-14} y={-150} width={28} height={50} rx={8} fill={GOLD} /><path d="M-14 110 L0 150 L14 110 Z" fill="#C8C0D0" /></g>
      {[[860, 1560], [910, 1600], [820, 1620], [880, 1650]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={46} ry={20} fill={GOLD} stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={y - 6} rx={30} ry={11} fill="none" stroke="#C8963A" strokeWidth={3} /></g>)}
      <g transform="translate(860 300) rotate(14)"><rect x={-100} y={-62} width={200} height={124} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-100} y={-34} width={200} height={24} fill={TURQ} /><text x={-80} y={44} fill={INK} style={BB(30, 2)}>SUNSET PALMS</text></g>
      <g transform="translate(180 260)"><ellipse cx={0} cy={0} rx={70} ry={16} fill="#C8963A" stroke={INK} strokeWidth={4} /><path d="M-56 0 Q-56 -80 0 -80 Q56 -80 56 0 Z" fill="#F2C060" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-90} r={12} fill="#F2C060" stroke={INK} strokeWidth={4} /></g>
      <Bill x={540} y={440} s={1.45} r={-2} rows={[['Room × 4 nights', '$516'], ['Resort fee', '$42', true]]} reveal={[1, on(f, resort - 4, 8)]} mark={easeOut(span(f, forty, per))} />
      <g opacity={on(f, per, 6)} transform={`translate(780 1230) rotate(-12) scale(${lerp(1.6, 1, easeOut(span(f, per, per + 8)))})`}><rect x={-190} y={-60} width={380} height={120} rx={14} fill="none" stroke={RED} strokeWidth={10} /><text y={30} textAnchor="middle" fill={RED} style={BB(84, 4)}>PER NIGHT</text></g>
      <Label x={540} y={1700} text="EXAMPLE" o={0.9} size={34} />
      <Grade id="c3-g" tint="#FFE8C0" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'four') {
    // # four nights, one hundred and sixty eight dollars: four $42 tags drop one per night onto the desk, then stack into $168
    const merge = easeInOut(span(f, one12 - 4, sixty + 6))
    return <Shot cam={still()}>
      <Grad id="c4" top="#FFF2DC" bottom="#F6D8B0" h={1100} />
      {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${170 + k * 250} 460)`}><path d="M-80 120 V-20 Q-80 -110 0 -110 Q80 -110 80 -20 V120 Z" fill="#FFFFFF" stroke="#C8963A" strokeWidth={8} />
        <path d="M-70 110 V-20 Q-70 -100 0 -100 Q70 -100 70 -20 V110 Z" fill="#2E2A5A" /><circle cx={20} cy={-40} r={18} fill="#FFF6D0" />{Array.from({ length: 5 }, (_, j) => <circle key={j} cx={-40 + j * 20} cy={-70 + (j % 2) * 30} r={3} fill="#FFFFFF" />)}
        <text y={190} textAnchor="middle" fill="#9A5A34" style={BB(44, 2)}>{`NIGHT ${k + 1}`}</text></g>)}
      <rect x={0} y={1100} width={SW} height={820} fill="#B8703E" /><rect x={0} y={1100} width={SW} height={60} fill="#F2C060" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((k) => { const t = easeOut(span(f, (k === 0 ? s12 : four) + k * 7, (k === 0 ? s12 : four) + k * 7 + 12))
        return <g key={k} opacity={t * (1 - merge)} transform={`translate(${170 + k * 250} ${lerp(800, 1000, t)})`}><PriceTag x={0} y={0} s={0.62} text="$42" c="#FFE0D8" ink={RED} r={-6} /></g> })}
      <g opacity={merge} transform={`translate(540 ${lerp(1100, 1020, merge)}) scale(${lerp(0.6, 1.25, merge)})`}><PriceTag x={0} y={0} text="$168" sub="RESORT FEES" c="#FFE0D8" ink={RED} /></g>
      <Burst x={540} y={1020} t={clamp01((f - sixty) / 14)} c={RED} r={380} />
      <g transform="translate(880 1140)"><ellipse cx={0} cy={0} rx={60} ry={14} fill="#C8963A" stroke={INK} strokeWidth={4} /><path d="M-48 0 Q-48 -70 0 -70 Q48 -70 48 0 Z" fill="#F2C060" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-80} r={10} fill="#F2C060" stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(330 1150) rotate(-4)"><rect x={-110} y={-40} width={220} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-110} y={-40} width={220} height={18} fill={GOLD} /></g>
      <PotPalm x={1010} y={1160} s={1.0} /><PotPalm x={70} y={1160} s={1.0} />
      {Array.from({ length: 5 }, (_, k) => <rect key={`dp${k}`} x={k * 220 + 30} y={1200} width={170} height={680} rx={14} fill="#A8622E" stroke="#8A4E22" strokeWidth={5} />)}
      <Cast who="hero" pose={act(f, [[s12, 'countA', 'worried'], [sixty, 'shock', 'shocked']])} at={P(190, 1900, 1.0)} f={f} />
      <Grade id="c4-g" tint="#FFE8C0" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'protest') return <PoolWall f={f} t={{ at: s13, never, pool: pool13 }} />
  if (shot === 'rack') {
    // # "Sorry. Every room pays it.": the clerk shrugs; behind him every key on the rack has its own little coral fee tag
    return <Shot cam={still()}>
      <Grad id="c6" top="#FFF2DC" bottom="#F6D8B0" h={1300} />
      <g transform="translate(540 330)"><rect x={-480} y={-120} width={960} height={600} rx={16} fill="#9A5A34" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 24 }, (_, k) => { const x = -420 + (k % 8) * 120, y = -80 + Math.floor(k / 8) * 190, t = on(f, every + (k % 8) * 2 + Math.floor(k / 8) * 3, 8)
          return <g key={k} transform={`translate(${x} ${y})`}><rect x={-44} y={0} width={88} height={88} rx={8} fill="#7A4424" stroke={INK} strokeWidth={3} /><circle cx={0} cy={22} r={10} fill="none" stroke={GOLD} strokeWidth={5} /><path d="M0 32 v34" stroke={GOLD} strokeWidth={7} />
            <g opacity={t} transform={`translate(26 ${lerp(40, 70, t)}) rotate(-14)`}><path d="M-6 -16 H34 L44 0 L34 16 H-6 Z" fill={CORAL} stroke={INK} strokeWidth={3} /><text x={16} y={7} textAnchor="middle" fill="#FFFFFF" style={BB(18)}>FEE</text></g></g> })}</g>
      <Cast who="htClerk" pose={act(f, [[s14, 'shrug', 'neutral'], [every, 'present', 'neutral'], [pays, 'shrug', 'smug']])} at={P(540, 1500, 1.15)} f={f} />
      <rect x={0} y={1300} width={SW} height={620} fill="#B8703E" /><rect x={0} y={1300} width={SW} height={50} fill="#F2C060" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={k * 220 + 30} y={1380} width={170} height={500} rx={12} fill="#A8622E" stroke="#8A4E22" strokeWidth={4} />)}
      <g transform="translate(190 1300)"><rect x={-110} y={-200} width={220} height={150} rx={10} fill="#2A2E36" stroke={INK} strokeWidth={5} /><rect x={-96} y={-186} width={192} height={122} rx={4} fill="#9ADCF6" /><text x={0} y={-112} textAnchor="middle" fill={INK} style={BB(34, 2)}>RESORT FEE</text><text x={0} y={-76} textAnchor="middle" fill={RED} style={BB(34)}>ALL ROOMS</text><rect x={-14} y={-50} width={28} height={50} fill="#5A6672" /></g>
      <g transform="translate(880 1300)"><ellipse cx={0} cy={0} rx={60} ry={14} fill="#C8963A" stroke={INK} strokeWidth={4} /><path d="M-48 0 Q-48 -70 0 -70 Q48 -70 48 0 Z" fill="#F2C060" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-80} r={10} fill="#F2C060" stroke={INK} strokeWidth={4} /></g>
      <PotPalm x={1010} y={1300} s={1.1} />
      <Grade id="c6-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'seat') return <TaxiStreet f={f} t={{ at: s15 }} />
  if (shot === 'calc') return <Dashboard f={f} t={{ at: s16, night: night16 }} />
  if (shot === 'calc2') return <CalcBillboard f={f} t={{ at: s17, fifty, nothing }} />
  if (shot === 'deal') return <RedLight f={f} t={{ at: s18, twelve }} />
  if (shot === 'gone') {
    // # forty eight dollars, gone: four $12 notes fly out of the open taxi window into the bright desert air
    return <Shot cam={still()}>
      <SunsetSky id="c12" h={1920} sunX={800} sunY={420} tone="morning" />
      {[[200, 300, 1], [760, 220, 0.8], [520, 560, 0.7]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.9}><ellipse cx={0} cy={0} rx={110} ry={40} fill="#FFFFFF" /><ellipse cx={-60} cy={10} rx={70} ry={30} fill="#FFFFFF" /><ellipse cx={70} cy={12} rx={80} ry={30} fill="#FFFFFF" /></g>)}
      {[[300, 700], [360, 670], [420, 720]].map(([x, y], k) => <path key={k} d={`M${x - 20} ${y} q10 -12 20 0 q10 -12 20 0`} stroke={INK} strokeWidth={4} fill="none" />)}
      <Mountains y={1160} c1="#F2C0A8" c2="#E8A890" />
      <g transform="translate(700 1180) scale(0.4) translate(-540 -1240)"><ResortSkyline y={1240} lit={0.1} signs={false} /></g>
      <rect x={0} y={1240} width={SW} height={680} fill="#C8B8A8" /><rect x={0} y={1240} width={SW} height={30} fill="#E8D2B0" />
      <Palm x={140} y={1260} s={0.9} /><Palm x={940} y={1260} s={0.8} lean={-6} />
      <Cab x={260} y={1700} s={2.1} />
      {Array.from({ length: 4 }, (_, k) => { const t = clamp01((f - gone - k * 5) / 40)
        return <Note key={k} x={lerp(420, 700 + k * 90, t)} y={lerp(1400, 600 - k * 80, easeOut(t))} r={lerp(0, 40 + k * 30, t)} s={1.2} o={t > 0 ? 1 - Math.max(0, t - 0.8) * 5 : 0} /> })}
      <g opacity={on(f, forty19 - 2, 8)}><Label x={540} y={900} text="$12 × 4 = $48" bg={GOLD} size={60} /></g>
      <Grade id="c12-g" tint="#FFE0B0" tintO={0.04} vig={0.36} />
    </Shot>
  }
  // # and you picked this hotel because it was cheaper: back seat, you sink down, face in your hand; the $129 card still on your phone
  return <Shot cam={{ x: 540, y: 1300, z: lerp(1.0, 1.12, easeInOut(span(f, picked, cheaper + 20))) }}>
    <BackSeat id="c13" scroll={1000}>
      <Cast who="htFriend" pose={act(f, [[picked, 'armsCrossed', 'smug']])} at={P(280, 1800, 1.1)} f={f} />
      <Cast who="hero" pose={act(f, [[picked, 'phone', 'worried'], [cheaper, 'facepalm', 'worried']])} at={P(740, 1820, 1.1)} f={f} flip />
    </BackSeat>
    <g opacity={on(f, cheaper - 6, 8)} transform="translate(780 900)"><PriceTag x={0} y={0} s={0.8} text="$129" sub="'CHEAPER'" c="#FFFFFF" r={-8} /></g>
    <Grade id="c13-g" tint="#FFD0A0" tintO={0.05} vig={0.45} />
  </Shot>
}

// ============================================================ THE APP TRICK (s20–s28)
const HtApp: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), why = c('s20:why'), charge = c('s20:charge'), start = c('s20:start')
  const s21 = c('s21'), booking = c('s21:booking'), cheapest = c('s21:cheapest'), first = c('s21:first')
  const s22 = c('s22'), showed = c('s22:showed'), top = c('s22:top')
  const s23 = c('s23'), honest = c('s23:honest'), fifty = c('s23:fifty'), lower = c('s23:lower')
  const s24 = c('s24'), looked = c('s24:looked'), expensive = c('s24:expensive'), wasnt = c("s24:wasn't")
  const s25 = c('s25'), trick = c('s25:trick'), never = c('s25:never'), pool = c('s25:pool')
  const s26 = c('s26'), took = c('s26:took'), forty = c('s26:forty'), out = c('s26:out'), charged = c('s26:charged'), separate = c('s26:separate')
  const s27 = c('s27'), cheaper = c('s27:cheaper'), screen = c('s27:screen'), win = c('s27:win'), click = c('s27:click')
  const s28 = c('s28'), worked = c('s28:worked'), years = c('s28:years'), more = c('s28:more'), added = c('s28:added'), own = c('s28:own')
  const so23 = c('s23:so'), and26 = c('s26:and')
  // # r133: every shot 1.5–3.5 s — "lower down" gets the honest hotel's own shot, "charged it as a separate fee" the bill, "it worked" the clerk
  const shot = cut(f, [[s20, 'sign'], [s21, 'sort'], [s22, 'top'], [s23, 'low'], [so23, 'sad'], [s24, 'flip'], [s25, 'wink'], [never, 'pool'], [s26, 'cut'], [and26, 'billsep'],
    [s27, 'click'], [s28, 'worked'], [more, 'row']])
  const cards = [ONE, TWO, ...MORE]

  if (shot === 'sad') return <SadHotel f={f} t={{ at: so23, lower }} />
  if (shot === 'billsep') return <BillSep f={f} t={{ at: and26, separate }} />
  if (shot === 'worked') return <Boardroom f={f} t={{ at: s28, worked }} />

  if (shot === 'sign') {
    // # so why not just charge 171 from the start? the hotel's big street sign — a worker holds up a "$171" panel; it never goes on
    return <Shot cam={still()}>
      <SunsetSky id="a1" h={1400} sunX={820} sunY={1100} />
      <Mountains y={1180} />
      <Tower x={-40} y={1400} w={360} h={980} c="#FFE2C0" c2="#F2C8A0" crown="arch" lit={0.5} />
      <Tower x={760} y={1400} w={360} h={820} c="#FFD2B8" c2="#F0B098" crown="curve" lit={0.5} />
      <g transform="translate(540 900)"><rect x={-20} y={0} width={40} height={500} fill="#9A90A0" stroke={INK} strokeWidth={5} />
        <rect x={-300} y={-380} width={600} height={400} rx={30} fill={INK} stroke={GOLD} strokeWidth={12} />
        <text y={-290} textAnchor="middle" fill={GOLD} style={BB(64, 4)}>SUNSET PALMS</text>
        <text y={-90} textAnchor="middle" fill="#FFFFFF" style={BB(190, 2)}>$129</text>
        {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={-270 + k * 36} cy={-14} r={7} fill="#FFE07A" />)}</g>
      <g transform={`translate(${lerp(1100, 800, easeOut(span(f, why, charge + 6)))} 1300)`}><g opacity={1 - on(f, start + 10, 10)}><rect x={-150} y={-90} width={300} height={170} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={50} textAnchor="middle" fill={INK} style={BB(130)}>$171</text></g></g>
      <rect x={0} y={1400} width={SW} height={520} fill="#F2CFA0" /><Palm x={110} y={1480} s={1.2} /><Palm x={980} y={1490} s={1.1} lean={-6} />
      <Cast who="htClerk" pose={act(f, [[s20, 'holdUp', 'thinking'], [start, 'crossNoA', 'smug']])} at={P(800, 1860, 1.0)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s20, 'scratchHead', 'thinking'], [why, 'shrug', 'thinking']])} at={P(250, 1880, 1.0)} f={f} />
      <Grade id="a1-g" tint="#FFB86B" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'sort') {
    // # because booking apps show the cheapest hotels first: the app sort chip flips to "Price: low → high", the cards reshuffle
    const sorted = on(f, cheapest - 4, 10), mix = easeInOut(span(f, cheapest, first + 10))
    const order = [TWO, MORE[1], ONE, MORE[0]]
    return <Shot cam={still()}>
      <MarbleTable id="a2" />
      <Phone x={540} y={960} s={1.4}>
        <AppList cards={mix < 0.5 ? order : cards} sorted={sorted} />
      </Phone>
      <g opacity={on(f, first, 8)}><Label x={540} y={130} text="CHEAPEST FIRST" bg={GOLD} size={48} /></g>
      <Grade id="a2-g" tint="#FFFFFF" tintO={0.02} vig={0.34} />
    </Shot>
  }
  if (shot === 'top') return <Podium f={f} t={{ at: s22, top }} />
  if (shot === 'low') return <Pylon f={f} t={{ at: s23, lower: fifty }} />
  if (shot === 'flip') {
    // # it looked more expensive, but it wasn't: two signposts in the desert — $129 and $159; on "wasn't" the $129 board flips to $171
    const fl = clamp01((f - wasnt) / 10), back = fl > 0.5, sx = Math.abs(Math.cos(fl * Math.PI))
    return <Shot cam={still()}>
      <SunsetSky id="a5" h={1300} sunX={540} sunY={1050} />
      <Mountains y={1150} />
      <rect x={0} y={1300} width={SW} height={620} fill="#F2CFA0" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1330 + k * k * 12} width={SW} height={4} fill="#E2B888" />)}
      {[[290, ONE.name, back ? '$171' : '$129', back ? RED : INK, back ? '#FFE2DC' : '#FFFFFF', sx], [790, TWO.name, '$159', INK, '#FFFFFF', 1]].map(([x, name, price, ink, bg, scx], k) => (
        <g key={k} transform={`translate(${x} 1300)`}><rect x={-16} y={-640} width={32} height={700} fill="#9A6234" stroke={INK} strokeWidth={5} />
          <g transform={`translate(0 -560) scale(${scx} 1)`}><rect x={-210} y={-170} width={420} height={330} rx={26} fill={bg as string} stroke={INK} strokeWidth={8} />
            <text y={-100} textAnchor="middle" fill={GREY} style={IN(36, 800)}>{name as string}</text><text y={80} textAnchor="middle" fill={ink as string} style={BB(180)}>{price as string}</text></g></g>))}
      <g opacity={on(f, expensive, 8) * (1 - on(f, wasnt, 6))} transform="translate(790 470)"><text textAnchor="middle" fill={INK} style={BB(56, 2)}>LOOKS PRICIER</text></g>
      <g opacity={on(f, wasnt + 8, 8)} transform="translate(790 470)"><text textAnchor="middle" fill={GREEN} style={BB(64, 2)}>REALLY CHEAPER</text></g>
      <Palm x={60} y={1460} s={1.1} /><Palm x={1030} y={1480} s={1.0} lean={-6} />
      <g transform="translate(820 1560)"><rect x={-24} y={-180} width={48} height={180} rx={24} fill="#3EA86A" stroke={INK} strokeWidth={5} /><path d="M-24 -90 H-60 V-140" stroke="#3EA86A" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M24 -110 H56 V-150" stroke="#3EA86A" strokeWidth={30} fill="none" strokeLinecap="round" /></g>
      <Cast who="hero" pose={act(f, [[s24, 'think', 'thinking'], [wasnt + 4, 'shock', 'shocked']])} at={P(540, 1880, 0.95)} f={f} />
      <Burst x={290} y={740} t={clamp01((f - wasnt) / 14)} c={RED} r={300} />
      <Grade id="a5-g" tint="#FFB86B" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'wink') return <MagicStage f={f} t={{ at: s25, trick }} />
  if (shot === 'pool') {
    // # the fee was never about the pool: the sunny pool deck; a big "RESORT FEE" tag hangs from the umbrella — then a red cross
    return <Shot cam={still()}>
      <PoolDeck id="a7" deckY={1000} />
      {/* # night now: the same resort pool, empty, under the moon */}
      <rect width={SW} height={SH} fill="#1A1A4A" opacity={0.42} /><circle cx={840} cy={240} r={70} fill="#FFF4C8" /><circle cx={866} cy={226} r={60} fill="#3A3A6A" opacity={0.0} />
      {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={(k * 173) % 1080} cy={60 + ((k * 97) % 500)} r={3} fill="#FFFFFF" opacity={0.8} />)}
      <g transform="translate(540 760)"><path d="M0 -200 V-60" stroke={INK} strokeWidth={5} /><PriceTag x={0} y={0} s={0.9} text="$42" sub="RESORT FEE" c="#FFE0D8" ink={RED} r={6} /></g>
      <Cross x={540} y={760} t={on(f, pool - 2, 12)} r={200} />
      <Grade id="a7-g" tint="#FFE0A0" tintO={0.04} vig={0.34} />
    </Shot>
  }
  if (shot === 'cut') {
    // # the hotel took $42 out of the room price and charged it as a separate fee: a $171 tag on the desk; scissors snip a $42 piece off;
    // # the big tag now reads $129 and the cut piece becomes its own "RESORT FEE" tag
    const snip = on(f, out - 4, 8), apart = easeOut(span(f, charged, separate + 10)), drop = easeOut(span(f, out, out + 12))
    return <Shot cam={still()}>
      <CuttingMat id="a8" />
      <LightPool id="a8-l" x={540} y={960} rx={560} ry={520} color="#FFE2A8" o={0.45} />
      <g transform="translate(870 420) rotate(12)"><rect x={-110} y={-150} width={220} height={300} rx={14} fill="#2A2E36" stroke={INK} strokeWidth={5} /><rect x={-90} y={-130} width={180} height={70} rx={6} fill="#BFE8C8" /><text x={78} y={-80} textAnchor="end" fill={INK} style={BB(50)}>171</text>
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-88 + (k % 3) * 62} y={-40 + Math.floor(k / 3) * 46} width={52} height={36} rx={6} fill={k === 11 ? CORAL : "#5A6672"} />)}</g>
      <g transform="translate(170 1500) rotate(-18)"><rect x={-80} y={-130} width={160} height={260} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M-60 ${-100 + k * 30} H${k % 2 ? 30 : 60}`} stroke="#C8C0D0" strokeWidth={6} />)}</g>
      <g transform="translate(860 1620) rotate(-8)"><rect x={-90} y={-56} width={180} height={112} rx={14} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={-90} y={-30} width={180} height={22} fill={INK} /><text x={-70} y={40} fill={INK} style={BB(28, 2)}>ROOM KEY</text></g>
      <g transform="translate(180 420)"><circle r={90} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle r={66} fill="#6A3A22" /></g>
      <g transform="translate(470 900)">
        <g transform={`translate(${lerp(0, -60, apart)} 0)`}><PriceTag x={0} y={0} s={1.6} text={snip > 0.5 ? "$129" : "$171"} c="#FFFFFF" r={0} /></g>
        <g opacity={snip > 0.5 ? 1 : 0} transform={`translate(${lerp(230, 280, drop)} ${lerp(0, 440, drop)}) rotate(${lerp(0, 10, drop)})`}><PriceTag x={0} y={0} s={1.1} text="$42" sub={apart > 0.3 ? "RESORT FEE" : ""} c="#FFE0D8" ink={RED} /></g>
      </g>
      <g transform={`translate(${lerp(980, 640, easeOut(span(f, took, out)))} ${lerp(500, 760, easeOut(span(f, took, out)))}) rotate(${lerp(-60, -90, snip)})`}>
        <path d="M0 0 L-140 -26 M0 0 L-140 26" stroke="#D8D8E0" strokeWidth={16} strokeLinecap="round" transform={`rotate(${lerp(-12, 0, snip)})`} />
        <circle cx={40} cy={-34} r={30} fill="none" stroke={CORAL} strokeWidth={12} /><circle cx={40} cy={34} r={30} fill="none" stroke={CORAL} strokeWidth={12} /></g>
      <Burst x={620} y={900} t={clamp01((f - out) / 12)} c="#FFFFFF" r={180} />
      <g opacity={on(f, forty, 8) * (1 - on(f, charged, 8))}><Label x={540} y={300} text="$42 OUT" bg={GOLD} /></g>
      <g opacity={on(f, separate, 8)}><Label x={540} y={300} text="A SEPARATE FEE" bg={CORAL} c="#FFFFFF" /></g>
      <Grade id="a8-g" tint="#FFB070" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'click') {
    // # so the room looked cheaper on your screen and it would win your click: your phone, the $129 card shines; your finger taps it
    const tap = clamp01((f - click + 4) / 14)
    return <Shot cam={still()}>
      <Office id="a9" />
      <Phone x={540} y={900} s={1.3} r={-2}><AppList cards={cards} sorted={1} hi={[on(f, cheaper, 8)]} tap={[tap]} /></Phone>
      <Thumb x={600} y={lerp(1500, 1380, on(f, click - 8, 6) * (1 - on(f, click + 6, 8)))} r={-10} s={1.3} skin={HERO_SKIN} />
      <g opacity={on(f, win, 8)}><Label x={540} y={160} text="WINS YOUR CLICK" bg={GOLD} size={46} /></g>
      <Grade id="a9-g" tint="#FFB070" tintO={0.05} vig={0.5} />
    </Shot>
  }
  // # and it worked: more and more hotels added fees of their own — a row of resort towers; fee tags pop onto each sign one after another
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.08, 1.0, easeOut(span(f, s28, more + 20))) }}>
    <SunsetSky id="a10" h={1500} sunX={540} sunY={1200} tone="dusk" />
    <Mountains y={1250} c1="#A86A8A" c2="#8A5A7A" />
    {[[0, 160, 780, '#F2D2A8'], [190, 170, 980, '#9AD8E0'], [390, 200, 700, '#FFB8A0'], [620, 170, 1060, '#F6E2B8'], [820, 180, 860, '#C8A8E8']].map(([x, w, h, col], k) => {
      const t = on(f, more + k * 7 - 6, 8)
      return <g key={k}><Tower x={x as number} y={1500} w={w as number} h={h as number} c={col as string} crown={['arch', 'spire', 'curve', 'arch', 'flat'][k] as 'arch'} lit={0.8} />
        <g opacity={t} transform={`translate(${(x as number) + (w as number) / 2} ${1500 - (h as number) + 120}) scale(${lerp(1.4, 1, t)})`}><path d="M-60 -36 H40 L64 0 L40 36 H-60 Z" fill={CORAL} stroke={INK} strokeWidth={4} /><text x={-8} y={14} textAnchor="middle" fill="#FFFFFF" style={BB(38, 2)}>FEE</text></g></g>
    })}
    <rect x={0} y={1500} width={SW} height={420} fill="#4A3E56" />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 240 + 40} y={1720} width={130} height={16} rx={8} fill="#FFE6A8" opacity={0.8} />)}
    <Palm x={60} y={1520} s={1.1} /><Palm x={1020} y={1520} s={1.0} lean={-6} />
    <g opacity={on(f, years, 8)}><Label x={540} y={180} text="YEAR AFTER YEAR" bg={CREAM} /></g>
    <Grade id="a10-g" tint="#FF9AC0" tintO={0.04} vig={0.42} />
  </Shot>
}

// ============================================================ THE RULE + THE ENDING (s29–s36)
const HtEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s29 = c('s29'), fifteen = c('s29:fifteen'), guests = c('s29:guests'), america = c('s29:america'), billion = c('s29:billion'), fees29 = c('s29:fees')
  const s30 = c('s30'), may = c('s30:may'), changed = c('s30:changed'), rules = c('s30:rules'), hotels30 = c('s30:hotels'), full = c('s30:full'), front = c('s30:front')
  const s31 = c('s31'), solved = c('s31:solved'), not = c('s31:not'), ban = c('s31:ban'), fees31 = c('s31:fees')
  const s32 = c('s32'), still32 = c('s32:still'), big = c('s32:big'), vegas = c('s32:vegas'), fifty = c('s32:fifty'), night = c('s32:night')
  const s33 = c('s33'), cheapest = c('s33:cheapest'), expensive = c('s33:expensive')
  const s34 = c('s34'), difference = c('s34:difference'), small = c('s34:small'), notice = c('s34:notice'), plus = c('s34:plus')
  const s35 = c('s35'), see = c('s35:see'), first = c('s35:first'), always = c("s35:isn't"), pay = c('s35:pay')
  const s36 = c('s36'), insights = c('s36:insights')
  const resorts = c('s32:resorts'), can33 = c('s33:can')
  // # r133: every shot 1.5–3.5 s — "Problem solved?" starts half a second early; "still there" = the room door; the ending flip and the lens split in two
  const shot = cut(f, [[s29, 'year'], [guests, 'mountain'], [s30, 'capitol'], [hotels30, 'total'], [s31 - 15, 'solved'], [not, 'notquite'], [s32, 'door'], [resorts, 'marquee'],
    [s33, 'yes'], [can33, 'again'], [s34, 'lens0'], [notice, 'lens'], [s35, 'tags'], [s36, 'bye']])

  if (shot === 'door') return <DoorTag f={f} t={{ at: s32, still: still32 }} />

  if (shot === 'year') return <WelcomeSign f={f} t={{ at: s29, fifteen }} />
  if (shot === 'mountain') {
    // # guests in America paid about $2 billion in these fees: a queue of tiny guests climbing a mountain of cash; "$2 BILLION" flag on top
    const grow = easeOut(span(f, guests, billion + 10))
    return <Shot cam={still()}>
      <SunsetSky id="e2" h={1920} sunX={820} sunY={500} />
      <Mountains y={1300} />
      <g transform={`translate(540 1700) scale(${lerp(0.4, 1, grow)})`}>
        {Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 - r }, (_, k) => <CashStack key={`${r}-${k}`} x={(k - (6 - r) / 2) * 150} y={-r * 150} n={9} s={0.95} />))}
        <g transform="translate(0 -1070)"><path d="M0 0 V-220" stroke={INK} strokeWidth={8} /><path d="M0 -220 H260 L230 -170 L260 -120 H0 Z" fill={CORAL} stroke={INK} strokeWidth={5} /></g>
      </g>
      <g opacity={on(f, billion, 8)}><Label x={540} y={300} text="$2 BILLION · 2015" bg={GOLD} size={56} /></g>
      <Crowd n={9} x0={40} x1={1040} y={1880} s={0.7} colors={[CORAL, TURQ, GOLD, '#9A80CC', '#5AA858']} />
      <g opacity={on(f, america, 8)}><Label x={540} y={1500} text="USA" bg="#FFFFFF" size={40} /></g>
      <Grade id="e2-g" tint="#FFB86B" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'capitol') {
    // # then in May 2025, America changed the rules: the white government building, a "MAY 2025" page, the gavel comes down on "rules"
    const hit = on(f, rules - 6, 6)
    return <Shot cam={still()}>
      <SunsetSky id="e3" h={1500} sunX={260} sunY={500} tone="day" />
      <Capitol x={540} y={1300} s={1.0} />
      <rect x={0} y={1300} width={SW} height={620} fill="#9ACC7A" /><path d="M380 1300 L700 1300 L900 1920 H180 Z" fill="#E8E2EE" />
      <g opacity={on(f, may - 4, 8)} transform="translate(860 420)"><rect x={-120} y={-100} width={240} height={220} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-120} y={-100} width={240} height={70} rx={14} fill={CORAL} stroke={INK} strokeWidth={6} />
        <text y={-50} textAnchor="middle" fill="#FFFFFF" style={BB(48, 4)}>MAY</text><text y={80} textAnchor="middle" fill={INK} style={BB(100)}>2025</text></g>
      <g transform="translate(300 1700)"><rect x={-140} y={-20} width={280} height={60} rx={12} fill="#9A5A34" stroke={INK} strokeWidth={5} /></g>
      <Gavel x={300} y={1560} s={1.3} rot={lerp(-50, 10, hit)} />
      <Burst x={260} y={1640} t={clamp01((f - rules) / 12)} c={GOLD} r={200} />
      {/* # on "changed": a striped NEW RULES stamp drops in */}
      <g opacity={on(f, changed, 6)} transform={`translate(780 1700) rotate(-8) scale(${lerp(1.4, 1, easeOut(span(f, changed, changed + 8)))})`}><rect x={-190} y={-60} width={380} height={120} rx={14} fill="none" stroke={RED} strokeWidth={10} /><text y={26} textAnchor="middle" fill={RED} style={BB(76, 4)}>NEW RULES</text></g>
      <Grade id="e3-g" tint="#FFFFFF" tintO={0.02} vig={0.32} />
    </Shot>
  }
  if (shot === 'total') return <Newsstand f={f} t={{ at: hotels30, full, front }} />
  if (shot === 'solved') return <Rooftop f={f} t={{ at: s31 - 15, solved }} />
  if (shot === 'notquite') {
    // # not quite — the rule didn't ban the fees: the full price is shown, but the $42 fee tag still hangs from the hotel's price tag
    return <Shot cam={still()}>
      <MarbleDesk id="e6" />
      <g transform="translate(860 1560) rotate(-8)"><rect x={-90} y={-56} width={180} height={112} rx={14} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={-90} y={-30} width={180} height={22} fill={INK} /><text x={-70} y={40} fill={INK} style={BB(28, 2)}>ROOM KEY</text></g>
      <g transform="translate(180 520) rotate(-10)"><rect x={-110} y={-140} width={220} height={280} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text x={0} y={-80} textAnchor="middle" fill={INK} style={BB(34, 2)}>NEW RULE</text>{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M-80 ${-40 + k * 34} H${k % 2 ? 40 : 80}`} stroke="#C8C0D0" strokeWidth={6} />)}</g>
      <g transform="translate(470 820)"><PriceTag x={0} y={0} s={1.4} text="$171" sub="TOTAL SHOWN" c="#FFFFFF" /></g>
      <g transform="translate(560 1080)"><path d="M120 -100 V20" stroke={INK} strokeWidth={6} /><g transform={`rotate(${Math.sin((f - not) / 8) * 4 * (1 - on(f, ban, 20))})`}><PriceTag x={120} y={110} s={0.95} text="$42" sub="STILL THERE" c="#FFE0D8" ink={RED} r={8} /></g></g>
      <Gavel x={900} y={500} s={0.9} rot={-40} />
      <g opacity={on(f, ban, 8)}><Label x={540} y={300} text="FEES NOT BANNED" bg={CORAL} c="#FFFFFF" /></g>
      <Cast who="hero" pose={act(f, [[not, 'shock', 'worried'], [fees31, 'facepalm', 'worried']])} at={P(200, 1890, 1.08)} f={f} />
      <g transform="translate(960 1330) rotate(10) scale(0.85)"><rect x={-100} y={-140} width={200} height={280} rx={14} fill="#2A2E36" stroke={INK} strokeWidth={5} /><rect x={-82} y={-122} width={164} height={64} rx={6} fill="#BFE8C8" /><text x={70} y={-74} textAnchor="end" fill={INK} style={BB(46)}>171</text>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-80 + (k % 3) * 56} y={-36 + Math.floor(k / 3) * 42} width={46} height={32} rx={6} fill={k === 11 ? CORAL : '#5A6672'} />)}</g>
      <g transform="translate(600 1680)"><circle r={80} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle r={58} fill="#6A3A22" /></g>
      <Grade id="e6-g" tint="#FFB070" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'marquee') {
    // # they're still there — some big Las Vegas resorts now charge $55 a night: an evening resort with a lit marquee "RESORT FEE $55/NIGHT"
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.08, easeInOut(span(f, big, night + 10))) }}>
      <NightCity id="e7" />
      <g transform="translate(540 1020)"><rect x={-20} y={0} width={40} height={360} fill="#9A90A0" stroke={INK} strokeWidth={5} />
        <rect x={-340} y={-380} width={680} height={400} rx={30} fill={INK} stroke={GOLD} strokeWidth={14} />
        {Array.from({ length: 20 }, (_, k) => <circle key={k} cx={-310 + k * 32.6} cy={-352} r={8} fill={k % 2 ? '#FFE07A' : '#FFFFFF'} />)}
        {Array.from({ length: 20 }, (_, k) => <circle key={`b${k}`} cx={-310 + k * 32.6} cy={-8} r={8} fill={k % 2 ? '#FFE07A' : '#FFFFFF'} />)}
        <text y={-250} textAnchor="middle" fill={CORAL} style={BB(70, 6)}>RESORT FEE</text>
        <text y={-80} textAnchor="middle" fill="#FFFFFF" style={BB(170)} opacity={on(f, fifty - 4, 8)}>$55</text>
        <text x={210} y={-80} textAnchor="middle" fill={GOLD} style={BB(52, 2)} opacity={on(f, night - 2, 8)}>/NIGHT</text></g>
      <Cast who="htGuestA" pose={act(f, [[s32, 'walkA', 'smiling', 'walkB', 14], [fifty, 'shock', 'shocked']])} at={P(180, 1860, 0.9)} f={f} />
      <Cast who="htGuestB" pose={act(f, [[s32, 'idle', 'neutral'], [fifty, 'facepalm', 'worried']])} at={P(900, 1860, 0.9)} f={f} flip />
      <g opacity={on(f, vegas, 8)}><Label x={540} y={170} text="SOME BIG RESORTS" bg={GOLD} /></g>
      <Grade id="e7-g" tint="#FF9AC0" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'again' || shot === 'yes') {
    // # so yes, the cheapest hotel on your screen can be the most expensive one: back to the hook — the $129 card flips to $171
    const fl = clamp01((f - expensive) / 10), back = fl > 0.5, sx = Math.abs(Math.cos(fl * Math.PI))
    // # "yes" = close on the phone (the cheapest card glowing at the top), "again" = the wide scene with you two as it flips
    return <Shot cam={shot === 'yes' ? { x: 540, y: 820, z: lerp(1.22, 1.28, easeInOut(span(f, s33, can33))) } : still()}>
      <PlaneCabin id="e8" />
      <Glow id="e8-ph" x={540} y={760} r={520} c="#FFF4C8" o={0.4} />
      <Phone x={540} y={760} s={0.98}><AppList cards={[ONE, TWO, MORE[0]]} sorted={1} hi={[on(f, cheapest, 8)]} />
        {fl > 0 && <g transform={`translate(280 425) scale(${sx} 1) translate(-280 -115)`}>{!back
            ? <g><rect x={24} y={0} width={512} height={230} rx={28} fill="#FFFFFF" stroke={GOLD} strokeWidth={8} /><text x={510} y={160} textAnchor="end" fill={INK} style={BB(92)}>$129</text></g>
            : <g><rect x={24} y={0} width={512} height={230} rx={28} fill="#FFE2DC" stroke={RED} strokeWidth={10} /><text x={60} y={70} fill={RED} style={IN(32, 900)}>REAL PRICE</text><text x={60} y={110} fill={GREY} style={IN(24, 700)}>$129 + $42 fee</text>
              <text x={510} y={190} textAnchor="end" fill={RED} style={BB(150)}>$171</text></g>}</g>}
      </Phone>
      <Cast who="hero" pose={act(f, [[s33, 'phone', 'thinking'], [expensive + 2, 'nodA', 'smiling', 'nodB', 16]])} at={P(250, 1860, 1.0)} f={f} />
      <Cast who="htFriend" pose={act(f, [[s33, 'armsCrossed', 'smug']])} at={P(830, 1860, 1.0)} f={f} flip />
      <Grade id="e8-g" tint="#FFB86B" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'lens0') {
    // # "The difference was one small line": your phone, a dashed coral ring around the tiny grey "+ fees" line
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, s34, notice))) }}>
      <TowelTop id="e9a" />
      <Phone x={540} y={960} s={1.3} r={-2}>
        <AppList cards={[ONE, TWO, ...MORE]} sorted={1} hi={[on(f, s34, 8)]} />
        <ellipse cx={280} cy={512} rx={lerp(160, 110, easeOut(span(f, small - 6, small + 8)))} ry={44} fill="none" stroke={CORAL} strokeWidth={7} strokeDasharray="14 10" opacity={on(f, small - 6, 6)} />
      </Phone>
      <Thumb x={680} y={1540} r={-14} s={1.3} skin={HERO_SKIN} />
      <Label x={540} y={220} text="ONE SMALL LINE" o={on(f, small, 8)} bg={CREAM} size={48} />
      <Grade id="e9a-g" tint="#FFB070" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'lens') {
    // # "you didn't notice — plus fees": the magnifier blows the grey line up huge
    const zoomT = easeOut(span(f, notice, plus + 6))
    return <Shot cam={{ x: 540, y: 920, z: lerp(1.0, 1.12, zoomT) }}>
      <TowelTop id="e9" />
      <Phone x={540} y={960} s={1.3} r={-2}><AppList cards={[ONE, TWO, ...MORE]} sorted={1} /></Phone>
      <g transform={`translate(${lerp(420, 540, zoomT)} ${lerp(880, 900, zoomT)})`}><circle r={lerp(150, 300, zoomT)} fill="#FFFFFF" />
        <text y={lerp(26, 50, zoomT)} textAnchor="middle" fill={on(f, plus, 6) > 0.5 ? RED : GREY} style={IN(lerp(70, 130, zoomT), 800)}>+ fees</text>
        <Magnifier x={0} y={0} r={lerp(150, 300, zoomT)} /></g>
      <Grade id="e9-g" tint="#FFB070" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'tags') return <Carousel f={f} t={{ at: s35, isnt: always, pay }} />
  // # follow for more insights: you and your friend at the airport-bound cab with suitcases, waving; the resort skyline at sunset
  return <Shot cam={still()}>
    <SunsetSky id="e11" h={1300} sunX={540} sunY={1000} />
    <Mountains y={1120} /><ResortSkyline y={1300} lit={0.6} />
    <rect x={0} y={1300} width={SW} height={620} fill="#F2CFA0" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1330 + k * k * 12} width={SW} height={4} fill="#E2B888" />)}
    <Palm x={70} y={1420} s={1.2} /><Palm x={1010} y={1440} s={1.1} lean={-6} />
    <Cab x={760} y={1620} s={1.3} dir={-1} />
    <Cast who="htFriend" pose={act(f, [[s36, 'waveA', 'smiling', 'waveB', 12]])} at={P(220, 1860, 1.0)} f={f} />
    <Suitcase x={110} y={1870} c={CORAL} />
    <Cast who="hero" pose={act(f, [[s36, 'waveA', 'smiling', 'waveB', 12], [insights, 'thumbsUp', 'smiling']])} at={P(460, 1880, 1.05)} f={f} />
    <Suitcase x={580} y={1880} c={TURQ} />
    <Grade id="e11-g" tint="#FFB86B" tintO={0.06} vig={0.38} />
  </Shot>
}

export const STORYHOTEL = [
  makePiece('ht-hook', 'Story Short (hotel resort fee): a giant phone over the sunset resort skyline — the $129 card rises to the top then flips to its real $171, coins spill; the gold lobby clerk who knows; the pricing blueprint of a tag split $129 + $42; a $129 tag lifting to reveal a hidden $42; your thumb scrolling past the tiny grey "+ fees" line',
    { canvas: 'tall', mood: 'light', Component: HtHook,
      beats: [...beat('s1', ['', 'cheapest', 'screen', 'expensive', 'careful']), ...beat('s2', ['', 'know', 'designed', 'secret', 'price']), ...beat('s3', ['', 'tiny', 'line', 'scrolled', 'past'])],
      scenes: [S('s1', 'the price flip', ['resort skyline at sunset', 'giant phone app', '$129 card flipping to $171', 'coins', 'you']), S('s2', 'the clerk knows', ['gold lobby', 'chandelier', 'front desk', 'clerk', 'guest with suitcase']),
        S('s2:designed', 'pricing blueprint', ['drafting table', 'blueprint of a split tag', 'pricing board', 'window', 'clerk']), S('s2:secret', 'hidden $42', ['wooden desk', '$129 tag', 'hidden $42 slip', 'coffee', 'pen']),
        S('s3', 'scrolled past', ['your flat', 'phone list', 'thumb', 'tiny + fees line'])],
      sfx: [] }),
  makePiece('ht-book', 'Story Short (hotel resort fee): you and your best friend on the sofa planning Vegas; the two hotel cards $129 and $159; the magnified "+ fees" line you swipe past; BOOKED; "Got us a deal." text; both cheering; arriving in the gold lobby; the huge pool, shiny gym, free wifi room; out in the evening city; the untouched pool towels and the empty gym crossed out',
    { canvas: 'tall', mood: 'light', Component: HtBook,
      beats: [...beat('s4', ['', 'friend', 'planning', 'four', 'vegas', 'charge', 'booking']), ...beat('s5', ['', 'hotel', 'twenty', 'hotel#2', 'fifty']), ...beat('s6', ['', 'small', 'plus', 'notice']),
        ...beat('s7', ['', 'book', 'text', 'got', 'deal']), ...beat('s8', ['', 'amazing', 'pool', 'gym', 'wifi']), ...beat('s9', ['', 'city', 'never', 'swim', 'never#2', 'gym'])],
      scenes: [S('s4', 'planning on the sofa', ['flat at dusk', 'window skyline', 'sofa', 'coffee table with laptop', 'friend', 'you']), S('s5', 'two hotels', ['phone app', 'hotel one card', 'hotel two card', 'thumb']),
        S('s6', 'the grey line', ['phone app', 'magnifier', '+ fees line', 'thumb']), S('s7', 'booked', ['phone', 'booked card', 'thumb']), S('s7:text', 'text', ['chat screen', 'bubbles', 'thumb']),
        S('s7:got', 'cheering', ['sofa', 'friend thumbs up', 'you', 'coffee table']), S('s8', 'arrival', ['gold lobby', 'chandelier', 'clerk', 'suitcases', 'you two']), S('s8:pool', 'pool', ['turquoise pool', 'loungers', 'umbrellas', 'palms', 'resort']),
        S('s8:gym', 'gym', ['treadmills', 'dumbbell rack', 'mirror wall']), S('s8:wifi', 'room', ['bed', 'window skyline', 'desk', 'wifi sign']), S('s9', 'out in the city', ['evening city', 'neon signs', 'taxi', 'you two']),
        S('s9:never', 'no swim', ['pool deck', 'folded towels', 'cross']), S('s9:never#2', 'no gym', ['empty gym', 'trainers box', 'cross'])],
      sfx: [] }),
  makePiece('ht-checkout', 'Story Short (hotel resort fee): last morning in the lobby with suitcases; the clerk slides the bill across the gold desk; the bill with the RESORT FEE $42 line marked + PER NIGHT stamp; four $42 tags, one per night, merging into $168; you protesting "we never used the pool"; every key on the rack with a fee tag; the cab leaving the hotel; your friend doing the maths in the back seat; 129 + 42 = 171 and 159 + 0 = 159 calculators; $171 vs $159 towers +$12; $48 in notes flying out of the cab; you facepalming',
    { canvas: 'tall', mood: 'light', Component: HtCheckout,
      beats: [...beat('s10', ['', 'checkout', 'clerk', 'slides', 'desk']), ...beat('s11', ['', 'expect', 'resort', 'forty', 'per']), ...beat('s12', ['', 'four', 'one', 'sixty']), ...beat('s13', ['', 'never', 'pool']),
        ...beat('s14', ['', 'every', 'pays']), ...beat('s15', ['', 'taxi', 'friend', 'maths']), ...beat('s16', ['', 'plus', 'seventy', 'night']), ...beat('s17', ['', 'other', 'fifty', 'nothing']),
        ...beat('s18', ['', 'deal', 'twelve', 'every']), ...beat('s19', ['', 'forty', 'gone', 'picked', 'cheaper'])],
      scenes: [S('s10', 'checkout morning', ['morning lobby', 'front desk', 'clerk', 'suitcases', 'you two']), S('s10:clerk', 'bill slides', ['gold desk top', 'clerk', 'bill', 'bell']),
        S('s11', 'the bill', ['bill', 'resort fee line', 'per night stamp', 'gold desk']), S('s12', 'four nights', ['four night windows', 'four $42 tags', '$168 tag', 'desk', 'you']),
        S('s13', 'protest', ['morning lobby', 'pool poster', 'cross', 'clerk', 'friend', 'you']), S('s14', 'every room', ['key rack', 'fee tags', 'clerk', 'desk']),
        S('s15', 'taxi leaves', ['hotel entrance', 'palms', 'taxi', 'morning sky']), S('s15:friend', 'back seat', ['taxi window city', 'back seat', 'friend', 'you']),
        S('s16', '129 + 42', ['phone calculator', 'back seat', 'thumb']), S('s17', '159 + 0', ['phone calculator', 'back seat', 'thumb']), S('s18', '+$12', ['back seat', 'two price towers', '+$12 chip', 'friend', 'you']),
        S('s19', '$48 gone', ['desert road', 'taxi', 'flying notes', 'palms']), S('s19:picked', 'facepalm', ['back seat', 'friend', 'you', '$129 tag'])],
      sfx: [] }),
  makePiece('ht-app', 'Story Short (hotel resort fee): the hotel sign showing $129 while the $171 panel never goes up; the app sorting cheapest first; your $129 hotel crowned #1; the honest $159 hotel lower down with its sad owner; two desert signposts — $129 flips to $171; the clerk\'s wink; the RESORT FEE tag at the pool crossed out; scissors cutting $42 off a $171 tag into a separate fee; the $129 card winning your click; fee tags popping onto every resort tower',
    { canvas: 'tall', mood: 'light', Component: HtApp,
      beats: [...beat('s20', ['', 'why', 'charge', 'start']), ...beat('s21', ['', 'booking', 'cheapest', 'first']), ...beat('s22', ['', 'showed', 'top']), ...beat('s23', ['', 'honest', 'fifty', 'lower']),
        ...beat('s24', ['', 'expensive', "wasn't"]), ...beat('s25', ['', 'trick', 'never', 'pool']), ...beat('s26', ['', 'took', 'forty', 'out', 'charged', 'separate']), ...beat('s27', ['', 'cheaper', 'win', 'click']),
        ...beat('s28', ['', 'worked', 'years', 'more', 'added'])],
      scenes: [S('s20', 'hotel sign', ['resort towers', 'big sign $129', '$171 panel', 'clerk', 'you']), S('s21', 'sorting', ['phone app', 'sort chip', 'reshuffling cards']),
        S('s22', 'top spot', ['phone app', 'gold card', 'crown']), S('s23', 'honest hotel lower', ['phone app', 'arrow down', 'Desert Rose hotel', 'owner']),
        S('s24', 'signposts', ['desert', 'two signposts', '$171 flip', 'you']), S('s25', 'the wink', ['gold lobby', 'clerk', 'desk', 'sparkle']), S('s25:never', 'not the pool', ['pool deck', 'resort fee tag', 'cross']),
        S('s26', 'the cut', ['wooden desk', '$171 tag', 'scissors', '$42 fee tag']), S('s27', 'win your click', ['phone app', 'tap', 'thumb']), S('s28', 'every hotel', ['resort towers', 'fee tags', 'road', 'palms'])],
      sfx: [] }),
  makePiece('ht-end', 'Story Short (hotel resort fee): the lobby calendar flipping to 2015; a mountain of cash with a $2 BILLION flag and a crowd of guests; the government building, MAY 2025 and the gavel; the app now showing $171 TOTAL; you cheering; the $42 tag still hanging (fees not banned); a resort marquee RESORT FEE $55/NIGHT; the hook card flipping again; the magnifier on "+ fees"; $129 YOU SEE sliding off $171 YOU PAY; you and your friend waving by the cab (CTA)',
    { canvas: 'tall', mood: 'light', Component: HtEnd,
      beats: [...beat('s29', ['', 'fifteen', 'guests', 'america', 'billion']), ...beat('s30', ['', 'may', 'changed', 'rules', 'hotels', 'full', 'front']), ...beat('s31', ['', 'solved', 'not', 'ban']),
        ...beat('s32', ['', 'big', 'vegas', 'fifty', 'night']), ...beat('s33', ['', 'cheapest', 'expensive']), ...beat('s34', ['', 'small', 'plus']), ...beat('s35', ['', "isn't", 'pay']), ...beat('s36', ['', 'insights'])],
      scenes: [S('s29', '2015', ['lobby', 'wall calendar', 'chandelier']), S('s29:guests', '$2 billion', ['cash mountain', 'flag', 'crowd', 'desert sky']),
        S('s30', 'the rule', ['government building', 'May 2025 page', 'gavel', 'lawn']), S('s30:hotels', 'total shown', ['phone app', 'total chip', '$171 card']),
        S('s31', 'relief', ['lobby', 'you cheering', 'sparkle']), S('s31:not', 'still there', ['desk', '$171 tag', '$42 tag', 'gavel', 'you']),
        S('s32', '$55 marquee', ['evening city', 'marquee', 'guests']), S('s33', 'flip again', ['resort skyline', 'phone', '$171 flip', 'you', 'friend']),
        S('s34', 'the line', ['phone', 'magnifier', '+ fees']), S('s35', 'see vs pay', ['morning lobby', '$129 tag', '$171 tag', 'you', 'friend']), S('s36', 'goodbye', ['resort skyline', 'cab', 'suitcases', 'you two waving'])],
      sfx: [] }),
]
