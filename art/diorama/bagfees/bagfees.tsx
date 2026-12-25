// ============================================================
// SHORT — "Why Airlines Charge You for Checked Bags" (2026-11-18)
// Own world: an airport check-in at sunrise — lavender-to-peach sky
// through tall windows, a navy check-in counter, a moving luggage belt;
// the hero object is one bright yellow suitcase with a price tag.
// Visual hook (r100/r110): frame 0 = a phone booking card with a cheap
// fare; on "suitcase" the yellow suitcase drops onto the belt and a big
// red +$ tag swings onto its handle.
// Story (r118): 2008 → $15–35 → $2.5B (2009) → record $7.27B (2024) as a
// rising stack of bags → trick 1: search list compares fares only, the
// fee sits off-screen; airlines told GAO fees keep fares lower → trick
// 2: tax — the 7.5% stamp hits the ticket but bounces off the bag;
// ≈ $186M untaxed (2009) → side effects: overhead-bin fight; lost bags
// −40% → twist: Southwest "bags fly free" ($83M vs American $1.5B), then
// charges in 2025 → payoff.
// Sourced: GAO-10-785 (2010); BTS via ConsumerAffairs; CBS News.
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
const L0 = '#C9B8F0', L1 = '#FFD1B0', NAVY = '#1E2A55', YEL = '#FFC93C', RED = '#E5484D', WHITE = '#FFFFFF', GREEN = '#2FB58E', SW = '#304CB2', AA = '#9AA6B8'

// ------------------------------------------------------------ the world
const Terminal: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={80 + k * 215} y={420} width={195} height={330} fill={WHITE} opacity={0.18} />)}
    <g transform={`translate(${(f * 1.6) % 1300 - 200} ${600 - ((f * 0.4) % 160)})`} opacity={0.75}><path d="M-90 0 Q-90 -16 -60 -16 H70 Q100 -16 104 0 Q100 14 70 14 H-60 Q-90 14 -90 0 Z" fill={WHITE} /><path d="M-10 0 L30 -50 L46 -50 L26 0 Z" fill={WHITE} /></g>
    <rect x={0} y={1180} width={W} height={120} fill="#7E6E9E" />
  </g>
)
const Belt: React.FC<{ f: number; y?: number; o?: number }> = ({ f, y = 1060, o = 1 }) => (
  <g opacity={o}><rect x={260} y={y} width={700} height={56} rx={12} fill="#3A3F52" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={270 + ((k * 60 + f * 2) % 680)} y={y + 10} width={36} height={36} rx={6} fill="#4C5268" />)}</g>
)
const Case: React.FC<{ x: number; y: number; s?: number; col?: string; tag?: string; tagO?: number; tagCol?: string; o?: number; rot?: number }> = ({ x, y, s = 1, col = YEL, tag, tagO = 0, tagCol = RED, o = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-150} width={180} height={150} rx={20} fill={col} stroke={NAVY} strokeWidth={5} />
    <path d="M-30 -150 V-185 H30 V-150" stroke={NAVY} strokeWidth={10} fill="none" />
    {[-50, 0, 50].map((xx) => <path key={xx} d={`M${xx} -140 V-10`} stroke={NAVY} strokeWidth={3} opacity={0.3} />)}
    <circle cx={-60} cy={6} r={10} fill={NAVY} /><circle cx={60} cy={6} r={10} fill={NAVY} />
    {tag && <g opacity={tagO} transform="translate(30 -185) rotate(18)"><path d="M0 0 L20 40" stroke={NAVY} strokeWidth={4} /><g transform="translate(20 40)"><path d="M-60 0 H50 L80 30 L50 60 H-60 Z" fill={tagCol} stroke={NAVY} strokeWidth={4} /><text x={0} y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>{tag}</text></g></g>}
  </g>
)
const Fare: React.FC<{ x: number; y: number; s?: number; name: string; price: string; sub?: string; hi?: number; o?: number }> = ({ x, y, s = 1, name, price, sub, hi = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {hi > 0 && <rect x={-250} y={-74} width={500} height={148} rx={26} fill="none" stroke={GREEN} strokeWidth={8} opacity={hi} />}
    <rect x={-240} y={-64} width={480} height={128} rx={20} fill={WHITE} stroke="#D6CCEB" strokeWidth={4} />
    <path d="M-200 0 Q-200 -12 -180 -12 H-120 Q-100 -12 -98 0 Q-100 10 -120 10 H-180 Q-200 10 -200 0 Z" fill={NAVY} /><path d="M-160 0 L-140 -30 L-130 -30 L-140 0 Z" fill={NAVY} />
    <text x={-70} y={-6} fill={NAVY} style={{ font: '400 44px "Bebas Neue"' }}>{name}</text>
    {sub && <text x={-70} y={36} fill="#7A6E99" style={{ font: '400 30px "Bebas Neue"' }}>{sub}</text>}
    <text x={220} y={20} textAnchor="end" fill={NAVY} style={{ font: '400 64px "Bebas Neue"' }}>{price}</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const BgHook: React.FC<PieceProps> = ({ f, c }) => {
  const cheap = c('s1:cheap'), flight = c('s1:flight'), book = c('s1:book'), pay = c('s1:pay'), extra = c('s1:extra'), suitcase = c('s1:suitcase')
  const s2 = c('s2'), charge = c('s2:charge'), bags = c('s2:bags')
  const cheaper = c('s3:cheaper'), sells = c('s3:sells'), seats = c('s3:seats'), fee = c('s3:fee'), back = c('s3:back')
  const secret = c('s4:secret')
  const drop = on(f, suitcase - 2, 8)
  return (
    <g>
      <TallStage id="bgh" f={f} />
      <Sky id="bgh" top={L0} bottom={L1} />
      <Terminal f={f} />
      <Fare x={CX + 120} y={520} s={0.95} name="CHEAP FLIGHT" sub="1 SEAT" price="$59" hi={on(f, flight, 6) * (1 - on(f, extra, 6))} />
      <g opacity={on(f, book, 4)} transform={`translate(${CX + 300} 600) scale(${pop(f, book)})`}><rect x={-70} y={-30} width={140} height={60} rx={30} fill={GREEN} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>BOOK</text></g>
      <Belt f={f} />
      <Case x={CX + 200} y={lerp(700, 1060, drop)} s={1} tag="+$" tagO={on(f, suitcase, 6)} o={on(f, extra - 2, 4)} />
      <Flash f={f} at={suitcase} col={RED} k={0.14} />
      {/* # the fee brings the money back: a coin arcs from the bag back up to the ticket */}
      <g opacity={on(f, back, 4) * (1 - on(f, back + 26, 6))}>{[0, 1, 2].map((k) => { const t = Math.min(1, Math.max(0, (f - back - k * 4) / 18)); return <circle key={k} cx={lerp(CX + 200, CX + 280, t)} cy={lerp(900, 560, t) - 120 * Math.sin(Math.PI * t)} r={20} fill={YEL} stroke={NAVY} strokeWidth={3} /> })}</g>
      <Person f={f} who="buyer" beats={[[0, 'phone', 'smiling'], [book, 'phone', 'smiling'], [suitcase, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[cheap, 'A CHEAP FLIGHT', GREEN, 140], [pay, 'PAY EXTRA…', RED, 150], [suitcase, '…FOR A SUITCASE', RED, 130], [s2, 'WHY CHARGE FOR BAGS?', NAVY, 106], [cheaper, 'CHEAPER TICKET = MORE SEATS', GREEN, 86], [fee, 'THE FEE BRINGS IT BACK', RED, 100], [secret, 'THE SECRET', NAVY, 140]]} />
      <Vignette id="bgh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) HOW IT GREW (s5–s8)
const BgGrow: React.FC<PieceProps> = ({ f, c }) => {
  const back = c('s5:back'), most = c('s5:most'), started = c('s5:started'), bags5 = c('s5:bags')
  const by = c('s6:by'), first = c('s6:first'), n15 = c('s6:15'), n35 = c('s6:35')
  const added = c('s7:added'), fast = c('s7:fast'), in7 = c('s7:in'), made = c('s7:made'), n25 = c('s7:25'), fees7 = c('s7:fees')
  const by8 = c('s8:by'), record = c('s8:record'), n727 = c('s8:727')
  // # a timeline 2008 → 2024 with a stack of bags growing
  const stack = f < n25 ? 0 : f < n727 ? 3 : 9
  return (
    <g>
      <TallStage id="bgg" f={f} />
      <Sky id="bgg" top={L0} bottom={L1} />
      <Terminal f={f} />
      <path d="M120 1120 H900" stroke={NAVY} strokeWidth={6} />
      {[[back, 160, '2008'], [by, 380, '2010'], [made, 560, '2009'], [by8, 820, '2024']].filter((_, k) => k !== 2).map(([at, x, t], k) => <g key={k} opacity={on(f, at as number, 6)}><circle cx={x as number} cy={1120} r={14} fill={NAVY} /><text x={x as number} y={1180} textAnchor="middle" fill={NAVY} style={{ font: '400 44px "Bebas Neue"' }}>{t as string}</text></g>)}
      {/* # 2008: the first fee tag */}
      <g opacity={on(f, started, 6) * (1 - on(f, by, 6))}><Case x={440} y={980} s={0.9} tag="FEE" tagO={on(f, bags5, 6)} /></g>
      {/* # 2010: a price range card */}
      <g opacity={on(f, first, 6) * (1 - on(f, added, 6))} transform={`translate(${CX + 80} 700) scale(${pop(f, first)})`}><rect x={-220} y={-80} width={440} height={160} rx={20} fill={WHITE} stroke={NAVY} strokeWidth={4} /><text y={-18} textAnchor="middle" fill={NAVY} style={{ font: '400 44px "Bebas Neue"' }}>FIRST BAG</text><text y={50} textAnchor="middle" fill={RED} style={{ font: '400 70px "Bebas Neue"' }}>{f >= n35 ? '$15 – $35' : f >= n15 ? '$15 –' : ''}</text></g>
      <g opacity={on(f, in7, 6) * (1 - on(f, n25, 6))} transform={`translate(360 720) scale(${pop(f, in7)})`}><rect x={-110} y={-80} width={220} height={160} rx={16} fill={WHITE} stroke={NAVY} strokeWidth={5} /><rect x={-110} y={-80} width={220} height={44} fill={RED} /><text y={50} textAnchor="middle" fill={NAVY} style={{ font: '400 70px "Bebas Neue"' }}>2009</text></g>
      {/* # money stack: $2.5B → $7.27B */}
      <g opacity={on(f, n25, 6)}>{Array.from({ length: stack }, (_, k) => <Case key={k} x={620 + (k % 3) * 110} y={1100 - Math.floor(k / 3) * 150} s={0.55} col={[YEL, '#FF9F43', '#7BD3EA'][k % 3]} />)}</g>
      <g opacity={on(f, n25, 6) * (1 - on(f, n727, 6))} transform={`translate(360 720) scale(${pop(f, n25)})`}><rect x={-200} y={-60} width={400} height={120} rx={20} fill={NAVY} /><text y={-6} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>2009</text><text y={44} textAnchor="middle" fill={YEL} style={{ font: '400 60px "Bebas Neue"' }}>≈ $2.5 BILLION</text></g>
      <g opacity={on(f, n727, 6)} transform={`translate(360 720) scale(${pop(f, n727)})`}><rect x={-220} y={-70} width={440} height={140} rx={20} fill={RED} /><text y={-10} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>2024 · RECORD</text><text y={50} textAnchor="middle" fill={WHITE} style={{ font: '400 70px "Bebas Neue"' }}>$7.27 BILLION</text></g>
      <Person f={f} who="investorF" beats={[[back, 'explain', 'neutral'], [fast, 'shock', 'shocked'], [record, 'shock', 'shocked']]} x={150} y={1270} s={0.8} o={1 - on(f, n25 - 2, 6)} />
      <Headline f={f} y={300} lines={[[back, 'IT STARTED IN 2008', NAVY, 120], [by, 'BY 2010', NAVY, 150], [added, 'IT ADDED UP FAST', RED, 130], [by8, 'AND KEPT GROWING', RED, 130]]} />
      <Vignette id="bgg" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE TWO TRICKS + SIDE EFFECTS (s9–s18b)
const BgTricks: React.FC<PieceProps> = ({ f, c }) => {
  const put = c('s9:put'), first = c('s9:first')
  const search = c('s10:search'), compare = c('s10:compare'), lower = c('s10:lower'), wins = c('s10:wins')
  const told = c('s11:told'), investigators = c('s11:investigators'), keep = c('s11:keep'), lower11 = c('s11:lower'), hurt = c('s11:hurt'), raising = c('s11:raising')
  const systems = c('s12:systems'), show = c('s12:show'), hard = c('s12:hard'), total = c('s12:total')
  const second = c('s13:second'), tax = c('s13:tax')
  const ticket = c('s14:ticket'), n75 = c('s14:75'), federal = c('s14:federal')
  const office = c('s15:office'), decided = c('s15:decided'), person = c('s15:person'), apply = c('s15:apply')
  const worked = c('s16:worked'), taxed = c('s16:taxed'), n186 = c('s16:186'), paid = c('s16:paid')
  const pack = c('s17:pack'), fewer = c('s17:fewer'), board = c('s17:board')
  const fights = c('s18:fights'), bins = c('s18:bins')
  const upside = c('s18b:upside'), hold = c('s18b:hold'), lost = c('s18b:lost'), n40 = c('s18b:40'), from18 = c('s18b:2007'), to18 = c('s18b:2009')
  const P1 = 1 - on(f, second - 2, 8), P2 = on(f, second - 2, 8) * (1 - on(f, pack - 2, 8)), P3 = on(f, pack - 2, 8)
  const bounce = on(f, apply, 14)
  return (
    <g>
      <TallStage id="bgt" f={f} />
      <Sky id="bgt" top={L0} bottom={L1} />
      <Terminal f={f} />
      {/* # P1: the search list compares fares; the bag fee sits off to the side */}
      <g opacity={P1}>
        <g opacity={on(f, search, 6)}>
          <Fare x={CX} y={540} s={0.9} name="AIRLINE A" sub={f >= total ? '+ BAG $35 = $94' : 'FARE'} price="$59" hi={on(f, wins, 6) * (1 - on(f, total, 6))} />
          <Fare x={CX} y={700} s={0.9} name="AIRLINE B" sub={f >= total ? 'BAG INCLUDED = $79' : 'FARE'} price="$79" hi={on(f, total, 6)} />
        </g>
        <g opacity={on(f, lower11, 6) * (1 - on(f, systems, 6))} transform={`translate(${CX + 300} 540) scale(${pop(f, lower11)})`}><path d="M0 -40 V30 M-26 6 L0 34 L26 6" stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" /></g>
        <g opacity={on(f, keep, 6) * (1 - on(f, systems, 6))} transform={`translate(${CX + 90} 900) scale(${pop(f, keep)})`}><rect x={-260} y={-60} width={520} height={120} rx={50} fill={WHITE} stroke={NAVY} strokeWidth={4} /><text y={-6} textAnchor="middle" fill={NAVY} style={{ font: '400 40px "Bebas Neue"' }}>"FEES KEEP FARES LOWER</text><text y={40} textAnchor="middle" fill={NAVY} style={{ font: '400 40px "Bebas Neue"' }}>AND HURT SALES LESS"</text></g>
        <g opacity={on(f, show, 6)}><Label x={CX + 90} y={900} text={f >= hard ? 'HARD TO COMPARE THE REAL TOTAL' : 'FEES NOT SHOWN'} size={48} font="Bebas Neue" color={RED} /></g>
        <Person f={f} who="buyer" beats={[[put, 'think', 'thinking'], [search, 'phone', 'thinking'], [wins, 'point', 'smiling'], [total, 'shock', 'shocked']]} x={150} y={1270} s={0.8} />
      </g>
      {/* # P2: the tax stamp hits the ticket but bounces off the bag */}
      <g opacity={P2}>
        <g opacity={on(f, ticket, 6)} transform="translate(300 760)"><rect x={-150} y={-80} width={300} height={160} rx={16} fill={WHITE} stroke={NAVY} strokeWidth={5} /><text y={-20} textAnchor="middle" fill={NAVY} style={{ font: '400 46px "Bebas Neue"' }}>TICKET</text><g opacity={on(f, n75, 6)} transform={`rotate(-10) scale(${pop(f, n75)})`}><rect x={-110} y={10} width={220} height={60} rx={8} fill="none" stroke={RED} strokeWidth={6} /><text y={56} textAnchor="middle" fill={RED} style={{ font: '400 46px "Bebas Neue"' }}>7.5% TAX</text></g></g>
        <g opacity={on(f, office, 6)}><Case x={700} y={880} s={0.9} />
          <g opacity={on(f, person, 6)} transform={`translate(${lerp(700, 860, bounce)} ${lerp(640, 480, bounce)}) rotate(${lerp(0, 40, bounce)})`}><rect x={-80} y={-26} width={160} height={52} rx={8} fill="none" stroke={RED} strokeWidth={5} /><text y={16} textAnchor="middle" fill={RED} style={{ font: '400 38px "Bebas Neue"' }}>TAX</text></g>
          <g opacity={on(f, apply, 6)}><Label x={700} y={960} text="NOT TAXED" size={56} font="Bebas Neue" color={GREEN} /></g></g>
        <g opacity={on(f, n186, 6)} transform={`translate(${CX} 1100) scale(${pop(f, n186)})`}><rect x={-280} y={-50} width={560} height={100} rx={20} fill={NAVY} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 48px "Bebas Neue"' }}>≈ $186 MILLION UNTAXED · 2009</text></g>
      </g>
      {/* # P3: overhead bin fight; lost bags −40% */}
      <g opacity={P3}>
        <g transform="translate(500 620)"><rect x={-380} y={-90} width={760} height={180} rx={20} fill="#E7E2F3" stroke={NAVY} strokeWidth={5} />{[-1, 0, 1].map((k) => <path key={k} d={`M${k * 253} -90 V90`} stroke={NAVY} strokeWidth={3} opacity={0.4} />)}
          {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={on(f, board + k * 2, 3)}><Case x={-320 + k * 105} y={70} s={0.42} col={[YEL, '#FF9F43', '#7BD3EA', RED][k % 4]} /></g>)}</g>
        <g opacity={on(f, fights, 6)}><Label x={CX} y={780} text="FIGHTING FOR BIN SPACE" size={56} font="Bebas Neue" color={RED} /></g>
        <g opacity={on(f, hold, 6) * (1 - on(f, n40, 6))} transform={`translate(${CX + 160} 980) scale(${pop(f, hold)})`}><rect x={-200} y={-70} width={400} height={140} rx={30} fill={NAVY} />{[0, 1].map((k) => <rect key={k} x={-150 + k * 160} y={-40} width={130} height={80} rx={10} fill={YEL} opacity={0.6} />)}<text y={110} textAnchor="middle" fill={NAVY} style={{ font: '400 40px "Bebas Neue"' }}>FEWER BAGS IN THE HOLD</text></g>
        <g opacity={on(f, n40, 6)} transform={`translate(${CX + 160} 980) scale(${pop(f, n40)})`}><rect x={-200} y={-60} width={400} height={120} rx={20} fill={GREEN} /><text y={-8} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>LOST / DAMAGED BAGS</text><text y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>{f >= to18 ? '−40% · 2007 → 2009' : f >= from18 ? '−40% · 2007 →' : '−40%'}</text></g>
        <Person f={f} who="investorF" beats={[[pack, 'think', 'thinking'], [fights, 'push', 'worried'], [upside, 'thumbsUp', 'smiling']]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[put, 'WHY NOT IN THE TICKET?', NAVY, 104], [first, 'TRICK 1', GREEN, 150], [search, 'YOU COMPARE FARES', NAVY, 120], [told, 'WHAT AIRLINES SAID', NAVY, 120], [second, 'TRICK 2: TAX', RED, 140], [office, 'BAGS AREN\'T "FLYING"', NAVY, 116], [pack, 'IT CHANGED HOW WE PACK', NAVY, 104], [upside, 'ONE UPSIDE', GREEN, 150]]} />
      <Vignette id="bgt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s19–s23, cta)
const BgEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s19:twist'), held = c('s19:held'), southwest = c('s19:southwest'), two = c('s19:two'), free = c('s19:free')
  const s20 = c('s20'), n83 = c('s20:83'), american = c('s20:american'), n15 = c('s20:15'), billion = c('s20:billion')
  const then = c('s21:then'), southwest21 = c('s21:southwest'), charging = c('s21:charging'), too = c('s21:too')
  const book = c('s22:book'), add = c('s22:add'), compare = c('s22:compare')
  const never = c('s23:never'), about23 = c('s23:about'), ticket = c('s23:ticket'), cheaper = c('s23:cheaper')
  const cta = c('cta'), next = c('cta:next'), streaming = c('cta:streaming'), raising = c('cta:raising'), prices = c('cta:prices'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, book - 2, 8), P2 = on(f, book - 2, 8)
  const bar = (at: number, h: number) => h * on(f, at, 16)
  return (
    <g>
      <TallStage id="bge" f={f} />
      <g opacity={A}>
        <Sky id="bge" top={L0} bottom={L1} />
        <Terminal f={f} />
        <g opacity={P1}>
          {/* # Southwest: two bags with FREE tags, then a bar chart vs American, then a fee tag */}
          <g opacity={on(f, two, 6) * (1 - on(f, s20, 6))}><Case x={420} y={980} s={0.9} col={SW} tag="FREE" tagO={on(f, free, 6)} tagCol={GREEN} /><Case x={640} y={980} s={0.9} col={SW} tag="FREE" tagO={on(f, free, 6)} tagCol={GREEN} /></g>
          <g opacity={on(f, southwest, 6) * (1 - on(f, s20, 6))}><Label x={530} y={620} text={'"BAGS FLY FREE"'} size={70} font="Bebas Neue" color={SW} /></g>
          <g opacity={on(f, s20, 6) * (1 - on(f, then, 6))}>
            <path d="M260 1120 H880" stroke={NAVY} strokeWidth={5} />
            <rect x={330} y={1120 - bar(n83, 26)} width={160} height={bar(n83, 26)} rx={8} fill={SW} /><text x={410} y={1170} textAnchor="middle" fill={NAVY} style={{ font: '400 40px "Bebas Neue"' }}>SOUTHWEST</text>
            <g opacity={on(f, n83, 6)}><text x={410} y={1120 - 50} textAnchor="middle" fill={SW} style={{ font: '400 54px "Bebas Neue"' }}>$83M</text></g>
            <g opacity={on(f, american, 6)}><rect x={620} y={1120 - bar(american, 470)} width={160} height={bar(american, 470)} rx={8} fill={AA} /><text x={700} y={1170} textAnchor="middle" fill={NAVY} style={{ font: '400 40px "Bebas Neue"' }}>AMERICAN</text></g>
            <g opacity={on(f, billion, 6)}><text x={700} y={1120 - 500} textAnchor="middle" fill={NAVY} style={{ font: '400 60px "Bebas Neue"' }}>$1.5B</text></g>
            <text x={570} y={560} textAnchor="middle" fill={NAVY} style={{ font: '400 44px "Bebas Neue"' }}>BAG FEES · 2024</text>
          </g>
          <g opacity={on(f, then, 6)}><Case x={560} y={980} s={1} col={SW} tag="+$" tagO={on(f, charging, 6)} /><g opacity={on(f, southwest21, 6)}><Label x={560} y={620} text="2025: SOUTHWEST CHARGES TOO" size={56} font="Bebas Neue" color={RED} /></g></g>
          <Person f={f} who="buyer" beats={[[twist, 'think', 'thinking'], [free, 'celebrate', 'smiling'], [then, 'shock', 'shocked']]} x={150} y={1270} s={0.8} />
        </g>
        {/* # P2: add the bag before you compare; payoff */}
        <g opacity={P2}>
          <Fare x={CX + 80} y={560} s={0.9} name="AIRLINE A" sub={f >= add ? 'FARE + BAG' : 'FARE'} price={f >= add ? '$94' : '$59'} hi={on(f, compare, 6)} />
          <g opacity={on(f, add, 6)} transform={`translate(${lerp(CX + 340, CX + 200, on(f, add, 12))} 820)`}><Case x={0} y={0} s={0.6} tag="+$35" tagO={1} /></g>
          <g opacity={on(f, about23, 6) * (1 - on(f, ticket, 6))}><Label x={CX + 80} y={900} text="NOT ABOUT THE BAG" size={56} font="Bebas Neue" color={NAVY} /></g>
          <g opacity={on(f, ticket, 6)}><Label x={CX + 80} y={900} text="THE TICKET ONLY LOOKED CHEAPER" size={50} font="Bebas Neue" color={RED} /></g>
          <Person f={f} who="investorF" beats={[[book, 'phone', 'thinking'], [compare, 'point', 'smiling'], [never, 'explain', 'smug']]} x={150} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a TV with a streaming price that keeps ticking up */}
        <Sky id="bge2" top="#1A1033" bottom="#07040F" />
        <g transform={`translate(${CX + 120} 760)`} opacity={on(f, streaming, 6)}>
          <rect x={-260} y={-170} width={520} height={320} rx={20} fill="#111" stroke="#444" strokeWidth={8} /><rect x={-240} y={-150} width={480} height={280} rx={10} fill="#7B61FF" opacity={0.85} />
          <path d="M-30 -40 L40 0 L-30 40 Z" fill={WHITE} /><rect x={-40} y={150} width={80} height={60} fill="#333" />
          <g opacity={on(f, raising, 4)}><text y={110} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>{['$9.99', '$12.99', '$15.49', '$17.99'][Math.min(3, Math.floor(Math.max(0, f - raising) / 8))]}</text></g>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [raising, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', NAVY, 150], [held, 'ONE AIRLINE HELD OUT', SW, 116], [s20, '$83M VS $1.5B', NAVY, 140], [then, 'THEN IT GAVE IN', RED, 140], [book, 'NEXT TIME YOU BOOK', NAVY, 120], [add, 'ADD THE BAG FIRST', GREEN, 130], [never, 'NEVER ABOUT YOUR BAG', RED, 116], [next, 'NEXT VIDEO', WHITE, 120], [streaming, 'STREAMING PRICE RISES', '#7B61FF', 104]]} />
      <Vignette id="bge" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const BAGFEES = [
  makePiece('bg-hook', 'Short hook (r100/r110): an airport check-in at sunrise with lavender-peach windows and a plane gliding past; a CHEAP FLIGHT $59 fare card glows and you tap BOOK; then a bright yellow suitcase drops onto the luggage belt and a red +$ tag swings onto its handle with a flash (PAY EXTRA… FOR A SUITCASE); coins arc from the bag back up to the ticket (THE FEE BRINGS IT BACK)', {
    canvas: 'tall', mood: 'light', Component: BgHook,
    beats: [...beat('s1', ['', 'cheap', 'flight', 'book', 'pay', 'extra', 'suitcase']), ...beat('s2', ['', 'charge', 'bags']), ...beat('s3', ['', 'cheaper', 'sells', 'seats', 'fee', 'back']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:book', 'pop', 0.3], ['s1:suitcase', 'impact', 0.45], ['s3:back', 'cash', 0.35], ['s4:secret', 'chime', 0.4]] }),
  makePiece('bg-grow', 'Short: a timeline 2008 → 2010 → 2024; in 2008 the first FEE tag lands on a suitcase; a FIRST BAG $15 – $35 card; then a pile of colourful suitcases grows from ≈ $2.5 BILLION (2009) to a red 2024 · RECORD $7.27 BILLION (IT ADDED UP FAST)', {
    canvas: 'tall', mood: 'light', Component: BgGrow,
    beats: [...beat('s5', ['', 'back', 'most', 'started', 'bags']), ...beat('s6', ['', 'by', 'first', '15', '35']), ...beat('s7', ['', 'added', 'fast', 'in', 'made', '25', 'fees']), ...beat('s8', ['', 'by', 'record', '727'])],
    sfx: [['s5:bags', 'pop', 0.3], ['s6:35', 'ding', 0.3], ['s7:25', 'cash', 0.4], ['s8:727', 'thud', 0.45]] }),
  makePiece('bg-tricks', 'Short: TRICK 1 — a search list where AIRLINE A $59 glows over AIRLINE B $79 until totals appear (+ BAG $35 = $94 vs BAG INCLUDED = $79); a bubble "FEES KEEP FARES LOWER AND HURT SALES LESS", FEES NOT SHOWN → HARD TO COMPARE THE REAL TOTAL; TRICK 2 — a red 7.5% TAX stamp hits the TICKET but a TAX stamp bounces off the suitcase (NOT TAXED), ≈ $186 MILLION UNTAXED · 2009; an overhead bin filling with bags (FIGHTING FOR BIN SPACE) and a green LOST / DAMAGED BAGS −40% (2007–09)', {
    canvas: 'tall', mood: 'light', Component: BgTricks,
    beats: [...beat('s9', ['', 'put', 'first']), ...beat('s10', ['', 'search', 'compare', 'lower', 'wins']), ...beat('s11', ['', 'told', 'investigators', 'keep', 'lower', 'hurt', 'raising']), ...beat('s12', ['', 'systems', 'show', 'hard', 'total']), ...beat('s13', ['', 'second', 'tax']), ...beat('s14', ['', 'ticket', '75', 'federal']), ...beat('s15', ['', 'office', 'decided', 'person', 'apply']), ...beat('s16', ['', 'worked', 'taxed', '186', 'paid']), ...beat('s17', ['', 'pack', 'fewer', 'board']), ...beat('s18', ['', 'fights', 'bins']), ...beat('s18b', ['', 'upside', 'hold', 'lost', '40', '2007', '2009'])],
    sfx: [['s9:first', 'chime', 0.35], ['s12:total', 'thud', 0.4], ['s13:second', 'chime', 0.35], ['s14:75', 'thud', 0.4], ['s15:apply', 'swish', 0.35], ['s16:186', 'cash', 0.4], ['s18:fights', 'pop', 0.3], ['s18b:40', 'ding', 0.35]] }),
  makePiece('bg-end', 'Short twist + payoff + CTA: two blue Southwest suitcases with green FREE tags ("BAGS FLY FREE"), bars BAG FEES · 2024: SOUTHWEST $83M vs AMERICAN $1.5B; then the blue suitcase gets a red +$ tag (2025: SOUTHWEST CHARGES TOO); the fare card AIRLINE A $59 becomes FARE + BAG $94 as a +$35 suitcase slides in (ADD THE BAG FIRST, THE TICKET ONLY LOOKED CHEAPER); teaser — a red streaming TV whose price ticks up $9.99 → $17.99', {
    canvas: 'tall', mood: 'light', Component: BgEnd,
    beats: [...beat('s19', ['', 'twist', 'held', 'southwest', 'two', 'free']), ...beat('s20', ['', '83', 'american', '15', 'billion']), ...beat('s21', ['', 'then', 'southwest', 'charging', 'too']), ...beat('s22', ['', 'book', 'add', 'compare']), ...beat('s23', ['', 'never', 'about', 'ticket', 'cheaper']), ...beat('cta', ['', 'next', 'streaming', 'raising', 'prices', 'follow'])],
    sfx: [['s19:twist', 'chime', 0.4], ['s19:free', 'ding', 0.35], ['s20:83', 'pop', 0.3], ['s20:billion', 'thud', 0.4], ['s21:charging', 'thud', 0.4], ['s22:add', 'pop', 0.35], ['cta:raising', 'tick', 0.3]] }),
]
