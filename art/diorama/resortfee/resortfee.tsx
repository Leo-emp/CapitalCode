// ============================================================
// SHORT — "Why Hotels Add Surprise Resort Fees to Your Bill" (2026-11-18)
// Own world: a sunny resort — turquoise pool, warm sand, white loungers,
// palm shadows; the hero object is a long paper hotel bill that keeps
// unrolling.
// Visual hook (r100/r110): frame 0 = a phone booking card with a big
// friendly LOW price; on "checkout" a paper bill shoots out of a slot and
// a red RESORT FEE line stamps onto it.
// Story (r118): what a resort fee is (pool / Wi-Fi icons, "NOT OPTIONAL",
// every night) → Las Vegas avg ≈ $42/night (90 hotels) → 4 nights ≈ $169
// (nightly stamps) → trick 1: comparison list sorted by nightly price,
// the cheap-looking card wins, total hidden behind clicks → trick 2:
// booking-site commission (a slice to the site, smaller with the fee split
// off) → ≈ $2 billion in 2015 → twist: FTC economists (harm > benefits),
// May 2025 rule shows total, Marriott fined $225k in Pennsylvania, but
// fees not banned → payoff: sort by total.
// Sourced: FTC Bureau of Economics 2017; Hotels Magazine; FTC fees rule;
// Pennsylvania AG / Hotel Dive; Las Vegas Jaunt 2026.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const SKY0 = '#BFEAFF', SKY1 = '#FFE7C2', POOL = '#2FC6D6', SAND = '#F3D9A4', INK = '#1E3A4C', WHITE = '#FFFFFF', RED = '#E5484D', CORAL = '#FF7A59', GREEN = '#2FB58E', NAVY = '#16325C'

// ------------------------------------------------------------ the world
const Resort: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <circle cx={905} cy={470} r={46} fill="#FFE066" opacity={0.9} />
    <rect x={0} y={1060} width={W} height={240} fill={SAND} />
    <path d={`M60 1110 Q500 ${1080 + 6 * Math.sin(f / 10)} 940 1110 V1220 Q500 1250 60 1220 Z`} fill={POOL} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${140 + k * 260} ${1150 + (k % 2) * 30} q30 -10 60 0 t60 0`} stroke={WHITE} strokeWidth={4} fill="none" opacity={0.6} />)}
    {/* # a palm on the far right */}
    <g transform="translate(975 1070) scale(0.62)"><path d="M0 0 Q-20 -200 10 -360" stroke="#8A5A2B" strokeWidth={22} fill="none" />{[-60, -20, 20, 60, 100].map((a, k) => <path key={k} d={`M10 -360 q${Math.cos((a * Math.PI) / 180) * -90} ${-30 + k * 12} ${Math.cos((a * Math.PI) / 180) * -170} ${40 + k * 20}`} stroke="#2E9E5B" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>
  </g>
)
// # the paper bill; rows = [label, amount, opacity, red?]; len = unroll 0..1
const Bill: React.FC<{ x: number; y: number; s?: number; rows: [string, string, number, boolean][]; total?: string; totalO?: number; len?: number; o?: number }> = ({ x, y, s = 1, rows, total, totalO = 0, len = 1, o = 1 }) => {
  const h = 120 + rows.length * 70 + (total ? 90 : 0)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <defs><clipPath id="rfbill"><rect x={-240} y={-60} width={480} height={h * len + 20} /></clipPath></defs>
      <g clipPath="url(#rfbill)">
        <path d={`M-220 -40 H220 V${h - 60} l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 l-20 20 l-20 -20 Z`} fill={WHITE} stroke="#C9D6E0" strokeWidth={4} />
        <text y={20} textAnchor="middle" fill={INK} style={{ font: '400 52px "Bebas Neue"', letterSpacing: 6 }}>YOUR BILL</text>
        {rows.map(([a, b, ro, red], k) => <g key={k} opacity={ro}>{red && <rect x={-205} y={60 + k * 70} width={410} height={58} rx={8} fill={RED} opacity={0.14} />}<text x={-190} y={102 + k * 70} fill={red ? RED : INK} style={{ font: '400 46px "Bebas Neue"' }}>{a}</text><text x={190} y={102 + k * 70} textAnchor="end" fill={red ? RED : INK} style={{ font: '400 46px "Bebas Neue"' }}>{b}</text></g>)}
        {total && <g opacity={totalO}><path d={`M-190 ${80 + rows.length * 70} H190`} stroke={INK} strokeWidth={4} /><text x={-190} y={140 + rows.length * 70} fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>TOTAL</text><text x={190} y={140 + rows.length * 70} textAnchor="end" fill={RED} style={{ font: '400 60px "Bebas Neue"' }}>{total}</text></g>}
      </g>
    </g>
  )
}
// # a booking card on a phone-like list
const Card: React.FC<{ x: number; y: number; s?: number; name: string; price: string; sub?: string; hi?: number; o?: number; col?: string }> = ({ x, y, s = 1, name, price, sub, hi = 0, o = 1, col = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {hi > 0 && <rect x={-250} y={-80} width={500} height={160} rx={26} fill="none" stroke={GREEN} strokeWidth={8} opacity={hi} />}
    <rect x={-240} y={-70} width={480} height={140} rx={20} fill={WHITE} stroke="#C9D6E0" strokeWidth={4} />
    <rect x={-220} y={-50} width={120} height={100} rx={12} fill={col} opacity={0.85} /><path d="M-200 30 L-170 -10 L-140 20 L-120 0 L-110 30 Z" fill={WHITE} opacity={0.8} />
    <text x={-80} y={-10} fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>{name}</text>
    {sub && <text x={-80} y={36} fill="#7A8A99" style={{ font: '400 30px "Bebas Neue"' }}>{sub}</text>}
    <text x={220} y={20} textAnchor="end" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>{price}</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const RfHook: React.FC<PieceProps> = ({ f, c }) => {
  const book = c('s1:book'), cheap = c('s1:cheaplooking'), hotel = c('s1:hotel'), checkout = c('s1:checkout'), fee = c('s1:fee'), never = c('s1:never'), chose = c('s1:chose')
  const s2 = c('s2'), resort = c('s2:resort'), raising = c('s2:raising'), price = c('s2:price')
  const lower = c('s3:lower'), page = c('s3:page'), click = c('s3:click'), fee3 = c('s3:fee'), rest = c('s3:rest')
  const secret = c('s4:secret')
  const unroll = on(f, checkout, 14)
  return (
    <g>
      <TallStage id="rfh" f={f} />
      <Sky id="rfh" top={SKY0} bottom={SKY1} />
      <Resort f={f} />
      {/* # the booking card (cheap-looking) */}
      <g opacity={1 - on(f, checkout - 2, 6) * 0.0}>
        <Card x={CX + 110} y={500} s={0.95} name="SUNNY RESORT" sub="PER NIGHT" price="$99" hi={on(f, cheap, 8) * (1 - on(f, checkout, 6))} />
      </g>
      <g opacity={on(f, checkout - 2, 4)}><rect x={CX - 120} y={620} width={460} height={20} rx={10} fill={INK} /></g>
      <Bill x={CX + 110} y={680} s={0.9} len={unroll} rows={[['ROOM', '$99', 1, false], ['RESORT FEE', '+$$', on(f, fee, 4), true]]} />
      <Flash f={f} at={fee} col={RED} k={0.14} />
      <g opacity={on(f, fee, 4)} transform={`translate(${CX + 260} 820) rotate(-12) scale(${pop(f, fee)})`}><rect x={-110} y={-36} width={220} height={72} rx={8} fill="none" stroke={RED} strokeWidth={6} /><text y={20} textAnchor="middle" fill={RED} style={{ font: '400 50px "Bebas Neue"' }}>{f >= chose ? 'NOT CHOSEN' : 'SURPRISE!'}</text></g>
      <g opacity={on(f, click, 6)} transform={`translate(${CX + 110} 1000) scale(${pop(f, click)})`}><circle r={44} fill={GREEN} /><path d="M-14 -20 L18 6 L2 8 L10 26 L2 30 L-6 12 L-16 22 Z" fill={WHITE} /></g>
      <Person f={f} who="buyer" beats={[[0, 'phone', 'smiling'], [checkout, 'idle', 'neutral'], [fee, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[book, 'LOOKS CHEAP', GREEN, 150], [checkout, 'AT CHECKOUT…', INK, 130], [fee, 'A RESORT FEE', RED, 140], [s2, 'WHY NOT RAISE THE PRICE?', INK, 96], [lower, 'A LOWER FIRST NUMBER', CORAL, 104], [click, 'WINS YOUR CLICK', GREEN, 120], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="rfh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) WHAT IT IS + HOW MUCH (s5–s8)
const RfWhat: React.FC<PieceProps> = ({ f, c }) => {
  const daily = c('s5:daily'), charge = c('s5:charge'), room = c('s5:room'), extras = c('s5:extras'), pool = c('s5:pool'), wifi = c('s5:wifi')
  const optional = c('s6:optional'), night = c('s6:night'), use = c('s6:use'), not = c('s6:not')
  const vegas = c('s7:vegas'), guide = c('s7:guide'), n90 = c('s7:90'), average = c('s7:average'), n42 = c('s7:42')
  const four = c('s8:four'), stay = c('s8:stay'), n169 = c('s8:169'), bill = c('s8:bill')
  const P1 = 1 - on(f, vegas - 2, 8), P2 = on(f, vegas - 2, 8)
  return (
    <g>
      <TallStage id="rfw" f={f} />
      <Sky id="rfw" top={SKY0} bottom={SKY1} />
      <Resort f={f} />
      <g opacity={P1}>
        {/* # a room + a fee tag stuck on top */}
        <g opacity={on(f, daily, 6)} transform="translate(640 620)"><rect x={-180} y={-120} width={360} height={240} rx={16} fill={WHITE} stroke="#C9D6E0" strokeWidth={4} /><rect x={-150} y={20} width={300} height={70} rx={14} fill={CORAL} opacity={0.6} /><rect x={-150} y={-10} width={90} height={50} rx={10} fill={WHITE} stroke="#C9D6E0" strokeWidth={3} /><text y={-60} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>YOUR ROOM</text>
          <g opacity={on(f, room, 6)} transform={`translate(150 -130) rotate(10) scale(${pop(f, room)})`}><rect x={-90} y={-34} width={180} height={68} rx={10} fill={RED} /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>+ DAILY FEE</text></g></g>
        {/* # pool + wifi icons */}
        <g opacity={on(f, pool, 6)} transform={`translate(520 870) scale(${pop(f, pool)})`}><rect x={-60} y={-40} width={120} height={80} rx={20} fill={POOL} /><path d="M-40 0 q20 -14 40 0 t40 0" stroke={WHITE} strokeWidth={6} fill="none" /><text y={80} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>POOL</text></g>
        <g opacity={on(f, wifi, 6)} transform={`translate(760 870) scale(${pop(f, wifi)})`}>{[0, 1, 2].map((k) => <path key={k} d={`M${-20 - k * 22} ${-k * 18} Q0 ${-36 - k * 30} ${20 + k * 22} ${-k * 18}`} stroke={NAVY} strokeWidth={8} fill="none" strokeLinecap="round" />)}<circle cy={14} r={9} fill={NAVY} /><text y={80} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>WI-FI</text></g>
        <g opacity={on(f, optional, 6)} transform={`translate(640 1010) rotate(-6) scale(${pop(f, optional)})`}><rect x={-180} y={-40} width={360} height={80} rx={10} fill="none" stroke={RED} strokeWidth={7} /><text y={22} textAnchor="middle" fill={RED} style={{ font: '400 58px "Bebas Neue"' }}>NOT OPTIONAL</text></g>
        <Person f={f} who="investorF" beats={[[daily, 'idle', 'neutral'], [extras, 'think', 'thinking'], [optional, 'shock', 'shocked'], [not, 'shrug', 'worried']]} x={160} y={1270} s={0.8} />
      </g>
      <g opacity={P2}>
        {/* # Las Vegas sign + 90 hotels + average ≈ $42 a night; 4 nights ≈ $169 */}
        <g opacity={on(f, vegas, 6) * (1 - on(f, four, 6))} transform={`translate(300 640) scale(${pop(f, vegas)})`}><path d="M0 -150 L130 -40 L0 70 L-130 -40 Z" fill={WHITE} stroke={CORAL} strokeWidth={8} /><text y={-56} textAnchor="middle" fill={CORAL} style={{ font: '400 40px "Bebas Neue"' }}>WELCOME TO</text><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 54px "Bebas Neue"' }}>LAS VEGAS</text></g>
        <g opacity={on(f, n90, 6) * (1 - on(f, four, 6))}>{Array.from({ length: 90 }, (_, k) => <rect key={k} x={500 + (k % 10) * 40} y={480 + Math.floor(k / 10) * 40} width={30} height={30} rx={4} fill={NAVY} opacity={on(f, n90 + k * 0.2, 3)} />)}<text x={680} y={880} textAnchor="middle" fill={INK} style={{ font: '400 48px "Bebas Neue"' }}>90 HOTELS</text></g>
        <g opacity={on(f, n42, 6) * (1 - on(f, four, 6))} transform={`translate(${CX} 980) scale(${pop(f, n42)})`}><rect x={-230} y={-60} width={460} height={120} rx={20} fill={RED} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 72px "Bebas Neue"' }}>≈ $42 / NIGHT</text></g>
        {/* # 4 nights: four moon stamps each adding $42 */}
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, four + k * 4, 4)} transform={`translate(${170 + k * 190} 640)`}><circle r={70} fill={NAVY} /><circle cx={18} cy={-12} r={40} fill="#FFE066" /><circle cx={34} cy={-22} r={36} fill={NAVY} /><text y={120} textAnchor="middle" fill={RED} style={{ font: '400 50px "Bebas Neue"' }}>+$42</text></g>)}
        <g opacity={on(f, n169, 6)} transform={`translate(${CX} 940) scale(${pop(f, n169)})`}><rect x={-240} y={-60} width={480} height={120} rx={20} fill={RED} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 70px "Bebas Neue"' }}>≈ $169 EXTRA</text></g>
      </g>
      <Headline f={f} y={300} lines={[[daily, 'A DAILY CHARGE', INK, 140], [extras, '"FOR THE EXTRAS"', CORAL, 130], [optional, 'NOT OPTIONAL', RED, 140], [night, 'EVERY NIGHT', RED, 140], [vegas, 'LAS VEGAS', INK, 150], [average, 'THE AVERAGE FEE', CORAL, 130], [four, '4 NIGHTS', NAVY, 150]]} />
      <Vignette id="rfw" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE TWO TRICKS (s9–s16)
const RfTricks: React.FC<PieceProps> = ({ f, c }) => {
  const split = c('s9:split'), first = c('s9:first'), trick = c('s9:trick')
  const compare = c('s10:compare'), online = c('s10:online'), nightly = c('s10:nightly'), price10 = c('s10:price')
  const lower = c('s11:lower'), cheaper = c('s11:cheaper'), total = c('s11:total'), higher = c('s11:higher')
  const real = c('s12:real'), click = c('s12:click'), pages = c('s12:pages'), maths = c('s12:maths')
  const most = c('s13:most'), pick = c('s13:pick'), smallest = c('s13:smallest')
  const second = c('s14:second'), booking = c('s14:booking'), websites = c('s14:websites')
  const commission = c('s15:commission'), booking15 = c('s15:booking'), argued = c('s15:argued'), less = c('s15:less')
  const add = c('s16:add'), in16 = c('s16:in'), travellers = c('s16:travellers'), us = c('s16:us'), n2 = c('s16:2'), fees16 = c('s16:fees')
  const P1 = 1 - on(f, second - 2, 8), P2 = on(f, second - 2, 8) * (1 - on(f, add - 2, 8)), P3 = on(f, add - 2, 8)
  const reveal = on(f, total, 10)
  return (
    <g>
      <TallStage id="rft" f={f} />
      <Sky id="rft" top={SKY0} bottom={SKY1} />
      <Resort f={f} />
      {/* # P1: comparison list — sorted by nightly price; the "cheap" card wins, then totals appear */}
      <g opacity={P1}>
        <g opacity={on(f, compare, 6)}>
          <Card x={CX} y={560} s={0.9} name="SUNNY RESORT" sub={reveal > 0.5 ? 'TOTAL $141 / NIGHT' : 'PER NIGHT'} price="$99" hi={on(f, cheaper, 6) * (1 - on(f, total, 6))} col={CORAL} />
          <Card x={CX} y={720} s={0.9} name="PALM HOTEL" sub={reveal > 0.5 ? 'TOTAL $119 / NIGHT' : 'PER NIGHT'} price="$119" hi={on(f, total, 6)} col={POOL} />
        </g>
        <g opacity={on(f, lower, 6) * (1 - on(f, total, 6))}><Label x={CX} y={850} text="LOWER NUMBER = LOOKS CHEAPER" size={50} font="Bebas Neue" color={GREEN} /></g>
        <g opacity={on(f, higher, 6)}><Label x={CX} y={850} text="BUT ITS TOTAL IS HIGHER" size={56} font="Bebas Neue" color={RED} /></g>
        {/* # the hidden total behind several clicks */}
        <g opacity={on(f, click, 6)}>{[0, 1, 2].map((k) => <g key={k} opacity={on(f, click + k * 4, 4)} transform={`translate(${300 + k * 200} 960)`}><rect x={-70} y={-50} width={140} height={100} rx={12} fill={WHITE} stroke="#C9D6E0" strokeWidth={4} /><text y={14} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>{['PAGE 2', 'PAGE 3', '= ?'][k]}</text></g>)}</g>
        <g opacity={on(f, smallest, 6)} transform={`translate(${CX} 1100) scale(${pop(f, smallest)})`}><rect x={-230} y={-40} width={460} height={80} rx={40} fill={CORAL} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 48px "Bebas Neue"' }}>MOST JUST PICK $99</text></g>
      </g>
      {/* # P2: booking site commission — slice on the room rate, smaller when the fee is split off */}
      <g opacity={P2}>
        <g opacity={on(f, booking, 6)} transform="translate(300 700)"><rect x={-150} y={-110} width={300} height={220} rx={20} fill={NAVY} /><text y={-40} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>BOOKING SITE</text><rect x={-110} y={-10} width={220} height={40} rx={8} fill={WHITE} opacity={0.3} /><rect x={-110} y={50} width={150} height={30} rx={8} fill={WHITE} opacity={0.3} /></g>
        <g opacity={on(f, commission, 6)} transform="translate(720 700)">
          <rect x={-150} y={-160} width={300} height={260} rx={8} fill={CORAL} opacity={0.85} /><text y={-90} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>ROOM RATE</text>
          <rect x={-150} y={110} width={300} height={90} rx={8} fill={RED} opacity={on(f, argued, 6)} /><text y={166} textAnchor="middle" fill={WHITE} opacity={on(f, argued, 6)} style={{ font: '400 40px "Bebas Neue"' }}>RESORT FEE</text>
          <path d="M-150 -160 L-60 -160 L-150 -60 Z" fill={NAVY} opacity={0.8} />
          <text x={-170} y={-170} textAnchor="end" fill={NAVY} style={{ font: '400 36px "Bebas Neue"' }}>SITE'S CUT</text>
          <g opacity={on(f, less, 6)}><path d="M-150 40 H150" stroke={WHITE} strokeWidth={4} strokeDasharray="10 8" /><text y={260} textAnchor="middle" fill={NAVY} style={{ font: '400 40px "Bebas Neue"' }}>NO CUT ON THE FEE?</text></g>
        </g>
        <path d="M450 700 L560 700" stroke={NAVY} strokeWidth={8} opacity={on(f, commission, 6)} />
        <g opacity={on(f, booking15, 4) * (1 - on(f, argued, 6))} transform={`translate(${lerp(570, 450, on(f, booking15, 14))} 640)`}><circle r={30} fill="#FFE066" stroke={NAVY} strokeWidth={4} /><text y={12} textAnchor="middle" fill={NAVY} style={{ font: '400 36px "Bebas Neue"' }}>$</text></g>
        <Person f={f} who="investor" beats={[[second, 'think', 'thinking'], [argued, 'explain', 'smug']]} x={150} y={1270} s={0.8} />
      </g>
      {/* # P3: ≈ $2 billion in 2015 — stacks of cash */}
      <g opacity={P3}>
        {Array.from({ length: 10 }, (_, k) => <g key={k} opacity={on(f, travellers + k * 2, 3)} transform={`translate(${220 + (k % 5) * 140} ${760 + Math.floor(k / 5) * 120})`}>{[0, 1, 2, 3].map((j) => <rect key={j} x={-55} y={-j * 18} width={110} height={16} rx={3} fill={GREEN} stroke={WHITE} strokeWidth={2} />)}</g>)}
        <g opacity={on(f, in16, 6) * (1 - on(f, n2, 6))} transform={`translate(${CX} 600) scale(${pop(f, in16)})`}><rect x={-120} y={-80} width={240} height={160} rx={16} fill={WHITE} stroke={NAVY} strokeWidth={5} /><rect x={-120} y={-80} width={240} height={44} fill={RED} /><text y={50} textAnchor="middle" fill={NAVY} style={{ font: '400 70px "Bebas Neue"' }}>2015</text></g>
        <g opacity={on(f, n2, 6)} transform={`translate(${CX} 600) scale(${pop(f, n2)})`}><rect x={-260} y={-64} width={520} height={128} rx={20} fill={RED} /><text y={26} textAnchor="middle" fill={WHITE} style={{ font: '400 76px "Bebas Neue"' }}>≈ $2 BILLION</text></g>
        <g opacity={on(f, us, 6)}><Label x={CX} y={1060} text="US TRAVELLERS · 2015" size={50} font="Bebas Neue" color={INK} /></g>
      </g>
      <Headline f={f} y={300} lines={[[split, 'WHY SPLIT IT OFF?', INK, 130], [first, 'TRICK 1', CORAL, 150], [compare, 'COMPARING ONLINE', INK, 130], [real, 'THE REAL PRICE IS HIDDEN', RED, 96], [second, 'TRICK 2', CORAL, 150], [commission, 'THE SITE\'S COMMISSION', NAVY, 110], [add, 'ADD IT ALL UP', INK, 140]]} />
      <Vignette id="rft" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s17–s23, cta)
const RfEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s17:twist'), government = c('s17:government'), studied = c('s17:studied')
  const splitting = c('s18:splitting'), harder = c('s18:harder'), unlikely = c('s18:unlikely'), benefits = c('s18:benefits')
  const since = c('s19:since'), may = c('s19:may'), hotels19 = c('s19:hotels'), total = c('s19:total'), included = c('s19:included'), start = c('s19:start')
  const marriott = c('s20:marriott'), fined = c('s20:fined'), n225 = c('s20:225'), pennsylvania = c('s20:pennsylvania'), deadlines = c('s20:deadlines')
  const rule = c('s21:rule'), ban = c('s21:ban'), hotels21 = c('s21:hotels'), earlier = c('s21:earlier')
  const book = c('s22:book'), sort = c('s22:sort'), total22 = c('s22:total'), nightly = c('s22:nightly')
  const never = c('s23:never'), extra = c('s23:extra'), part = c('s23:part'), split23 = c('s23:split'), smaller = c('s23:smaller')
  const cta = c('cta'), next = c('cta:next'), car = c('cta:car'), rental = c('cta:rental'), insurance = c('cta:insurance'), counter = c('cta:counter'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, since - 2, 8), P2 = on(f, since - 2, 8) * (1 - on(f, book - 2, 8)), P3 = on(f, book - 2, 8)
  return (
    <g>
      <TallStage id="rfe" f={f} />
      <g opacity={A}>
        <Sky id="rfe" top={SKY0} bottom={SKY1} />
        <Resort f={f} />
        {/* # P1: the economists' scale — HARDER SHOPPING outweighs BENEFITS */}
        <g opacity={P1}>
          <g opacity={on(f, government, 6)} transform="translate(640 560)"><path d="M-160 -50 L0 -130 L160 -50 Z" fill={WHITE} stroke={NAVY} strokeWidth={5} />{[-110, -55, 0, 55, 110].map((x) => <rect key={x} x={x - 14} y={-44} width={28} height={130} fill={WHITE} stroke={NAVY} strokeWidth={3} />)}<rect x={-180} y={86} width={360} height={24} fill={NAVY} /><text y={160} textAnchor="middle" fill={NAVY} style={{ font: '400 44px "Bebas Neue"' }}>GOVERNMENT ECONOMISTS</text></g>
          <g opacity={on(f, harder, 6)} transform="translate(680 940) scale(0.9)">
            <path d="M0 140 V-10" stroke={NAVY} strokeWidth={10} />
            <g transform={`rotate(${lerp(0, -12, on(f, unlikely, 14))})`}><path d="M-230 -10 H230" stroke={NAVY} strokeWidth={10} />
              <g transform="translate(-200 -10)"><rect x={-90} y={10} width={180} height={70} rx={10} fill={RED} /><text y={56} textAnchor="middle" fill={WHITE} style={{ font: '400 36px "Bebas Neue"' }}>HARDER SHOPPING</text></g>
              <g transform="translate(200 -10)" opacity={on(f, benefits, 6)}><rect x={-70} y={10} width={140} height={50} rx={10} fill={GREEN} /><text y={45} textAnchor="middle" fill={WHITE} style={{ font: '400 34px "Bebas Neue"' }}>BENEFITS</text></g></g>
          </g>
          <Person f={f} who="investorF" beats={[[twist, 'think', 'thinking'], [harder, 'explain', 'neutral']]} x={150} y={1270} s={0.8} />
        </g>
        {/* # P2: the rule — total shown from the start; Marriott fined; fees not banned */}
        <g opacity={P2}>
          <g opacity={on(f, may, 6)} transform={`translate(300 560) scale(${pop(f, may)})`}><rect x={-170} y={-90} width={340} height={180} rx={16} fill={WHITE} stroke={NAVY} strokeWidth={6} /><text y={-20} textAnchor="middle" fill={NAVY} style={{ font: '400 46px "Bebas Neue"' }}>US RULE</text><text y={50} textAnchor="middle" fill={RED} style={{ font: '400 60px "Bebas Neue"' }}>MAY 2025</text></g>
          <g opacity={on(f, total, 6)}><Card x={640} y={780} s={0.8} name="SUNNY RESORT" sub="TOTAL · FEES INCLUDED" price="$141" col={CORAL} hi={on(f, included, 6)} /></g>
          <g opacity={on(f, n225, 6)} transform={`translate(${CX} 960) scale(${pop(f, n225)})`}><rect x={-280} y={-50} width={560} height={100} rx={20} fill={NAVY} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 50px "Bebas Neue"' }}>MARRIOTT FINED $225,000</text></g>
          <g opacity={on(f, pennsylvania, 6) * (1 - on(f, hotels21, 6))}><Label x={CX} y={1060} text="PENNSYLVANIA · MISSED DEADLINES" size={40} font="Bebas Neue" color={INK} /></g>
          <g opacity={on(f, hotels21, 6)}><Label x={CX} y={1060} text="FEES STAY — JUST SHOWN EARLIER" size={44} font="Bebas Neue" color={RED} /></g>
        <g opacity={on(f, ban, 6)} transform={`translate(${CX + 200} 600) rotate(8) scale(${pop(f, ban)})`}><rect x={-150} y={-40} width={300} height={80} rx={10} fill="none" stroke={RED} strokeWidth={7} /><text y={20} textAnchor="middle" fill={RED} style={{ font: '400 50px "Bebas Neue"' }}>NOT BANNED</text></g>
        </g>
        {/* # P3: sort by total; the split-off fee snaps back onto the price */}
        <g opacity={P3}>
          <g opacity={on(f, sort, 6)} transform={`translate(${CX + 110} 560) scale(${pop(f, sort)})`}><rect x={-230} y={-46} width={460} height={92} rx={46} fill={GREEN} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 52px "Bebas Neue"' }}>SORT BY: TOTAL PRICE</text></g>
          <g transform={`translate(${CX + 110} 800)`}>
            <rect x={-150} y={-80} width={300} height={160} rx={16} fill={CORAL} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 70px "Bebas Neue"' }}>ROOM</text>
            <g transform={`translate(${lerp(260, 0, on(f, part, 14))} ${lerp(0, 120, on(f, part, 14))})`}><rect x={-150} y={0} width={300} height={70} rx={10} fill={RED} /><text y={48} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>RESORT FEE</text></g>
          </g>
          <g opacity={on(f, part, 6)}><Label x={CX + 110} y={1050} text="= THE REAL PRICE" size={60} font="Bebas Neue" color={INK} /></g>
          <Person f={f} who="buyer" beats={[[book, 'phone', 'thinking'], [sort, 'point', 'smiling'], [never, 'explain', 'smug']]} x={150} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a car rental counter, an agent pushing an INSURANCE? form */}
        <Sky id="rfe2" top="#EAF1F8" bottom="#CFDCEA" />
        <rect x={420} y={880} width={520} height={140} rx={12} fill={NAVY} />
        <g opacity={on(f, rental, 6)} transform="translate(680 800)"><rect x={-170} y={-60} width={340} height={70} rx={10} fill={WHITE} /><text y={-12} textAnchor="middle" fill={NAVY} style={{ font: '400 46px "Bebas Neue"' }}>CAR RENTAL</text></g>
        <g opacity={on(f, insurance, 4)} transform={`translate(680 600) rotate(-6) scale(${pop(f, insurance)})`}><rect x={-160} y={-60} width={320} height={120} rx={12} fill="#FFE066" stroke={NAVY} strokeWidth={4} /><text y={16} textAnchor="middle" fill={NAVY} style={{ font: '400 52px "Bebas Neue"' }}>INSURANCE?</text></g>
        <g opacity={on(f, car, 6)} transform="translate(680 1130)"><rect x={-150} y={-50} width={300} height={70} rx={24} fill={CORAL} /><rect x={-100} y={-90} width={180} height={50} rx={16} fill={CORAL} /><circle cx={-90} cy={26} r={26} fill={INK} /><circle cx={90} cy={26} r={26} fill={INK} /></g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [insurance, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={180} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', INK, 150], [splitting, 'SPLITTING = HARDER SHOPPING', RED, 88], [since, 'NOW: SHOW THE TOTAL', GREEN, 120], [marriott, 'EVEN MARRIOTT WAS FINED', NAVY, 100], [rule, 'BUT FEES STILL EXIST', RED, 116], [book, 'NEXT TIME YOU BOOK', INK, 120], [never, 'NEVER REALLY EXTRA', RED, 120], [split23, 'SPLIT OFF TO LOOK SMALLER', CORAL, 96], [next, 'NEXT VIDEO', NAVY, 120], [insurance, 'CAR RENTAL INSURANCE', NAVY, 104]]} />
      <Vignette id="rfe" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const RESORTFEE = [
  makePiece('rf-hook', 'Short hook (r100/r110): a sunny resort with a turquoise pool and a palm; a booking card SUNNY RESORT $99 PER NIGHT glows (LOOKS CHEAP); at checkout a paper bill shoots out of a slot and a red RESORT FEE line stamps on with a flash, a red SURPRISE! / NOT CHOSEN stamp (A RESORT FEE); a green click cursor (A LOWER FIRST NUMBER WINS YOUR CLICK)', {
    canvas: 'tall', mood: 'light', Component: RfHook,
    beats: [...beat('s1', ['', 'book', 'cheaplooking', 'hotel', 'checkout', 'fee', 'never', 'chose']), ...beat('s2', ['', 'resort', 'raising', 'price']), ...beat('s3', ['', 'lower', 'page', 'click', 'fee', 'rest']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:checkout', 'swish', 0.35], ['s1:fee', 'impact', 0.45], ['s3:click', 'pop', 0.35], ['s4:secret', 'chime', 0.4]] }),
  makePiece('rf-what', 'Short: YOUR ROOM card with a red + DAILY FEE tag; POOL and WI-FI icons ("FOR THE EXTRAS") and a red NOT OPTIONAL stamp (EVERY NIGHT); a WELCOME TO LAS VEGAS sign and 90 little hotel squares (90 HOTELS), ≈ $42 / NIGHT; four moon stamps each +$42 (4 NIGHTS) and ≈ $169 EXTRA', {
    canvas: 'tall', mood: 'light', Component: RfWhat,
    beats: [...beat('s5', ['', 'daily', 'charge', 'room', 'extras', 'pool', 'wifi']), ...beat('s6', ['', 'optional', 'night', 'use', 'not']), ...beat('s7', ['', 'vegas', 'guide', '90', 'average', '42']), ...beat('s8', ['', 'four', 'stay', '169', 'bill'])],
    sfx: [['s5:room', 'pop', 0.35], ['s6:optional', 'thud', 0.4], ['s7:42', 'thud', 0.4], ['s8:four', 'tick', 0.3], ['s8:169', 'cash', 0.4]] }),
  makePiece('rf-tricks', 'Short: TRICK 1 — a comparison list: SUNNY RESORT $99 glows as the cheapest, then totals appear (TOTAL $141 vs PALM HOTEL TOTAL $119 — BUT ITS TOTAL IS HIGHER); PAGE 2, PAGE 3, = ? clicks (THE REAL PRICE IS HIDDEN), MOST JUST PICK $99; TRICK 2 — a BOOKING SITE takes its cut from the ROOM RATE while the RESORT FEE sits apart (NO CUT ON THE FEE?); stacks of cash ≈ $2 BILLION, US TRAVELLERS · 2015', {
    canvas: 'tall', mood: 'light', Component: RfTricks,
    beats: [...beat('s9', ['', 'split', 'first', 'trick']), ...beat('s10', ['', 'compare', 'online', 'nightly', 'price']), ...beat('s11', ['', 'lower', 'cheaper', 'total', 'higher']), ...beat('s12', ['', 'real', 'click', 'pages', 'maths']), ...beat('s13', ['', 'most', 'pick', 'smallest']), ...beat('s14', ['', 'second', 'booking', 'websites']), ...beat('s15', ['', 'commission', 'booking', 'argued', 'less']), ...beat('s16', ['', 'add', 'in', 'travellers', 'us', '2', 'fees'])],
    sfx: [['s9:first', 'chime', 0.35], ['s11:higher', 'thud', 0.4], ['s12:click', 'pop', 0.3], ['s14:second', 'chime', 0.35], ['s15:less', 'swish', 0.3], ['s16:2', 'cash', 0.45]] }),
  makePiece('rf-end', 'Short twist + payoff + CTA: GOVERNMENT ECONOMISTS — a scale where HARDER SHOPPING outweighs small BENEFITS; a US RULE · MAY 2025 card, the listing now shows TOTAL · FEES INCLUDED $141, MARRIOTT FINED $225,000 (PENNSYLVANIA · MISSED DEADLINES), a NOT BANNED stamp; SORT BY: TOTAL PRICE and the split-off RESORT FEE block snaps back under the ROOM block (= THE REAL PRICE); teaser — a CAR RENTAL counter with an INSURANCE? form', {
    canvas: 'tall', mood: 'light', Component: RfEnd,
    beats: [...beat('s17', ['', 'twist', 'government', 'studied']), ...beat('s18', ['', 'splitting', 'harder', 'unlikely', 'benefits']), ...beat('s19', ['', 'since', 'may', 'hotels', 'total', 'included', 'start']), ...beat('s20', ['', 'marriott', 'fined', '225', 'pennsylvania', 'deadlines']), ...beat('s21', ['', 'rule', 'ban', 'hotels', 'earlier']), ...beat('s22', ['', 'book', 'sort', 'total', 'nightly']), ...beat('s23', ['', 'never', 'extra', 'part', 'split', 'smaller']), ...beat('cta', ['', 'next', 'car', 'rental', 'insurance', 'counter', 'follow'])],
    sfx: [['s17:twist', 'chime', 0.4], ['s18:unlikely', 'thud', 0.35], ['s19:may', 'pop', 0.35], ['s20:225', 'thud', 0.45], ['s21:ban', 'pop', 0.3], ['s23:part', 'ding', 0.4], ['cta:insurance', 'pop', 0.35]] }),
]
