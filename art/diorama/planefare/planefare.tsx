// ============================================================
// SHORT — "Why Plane Tickets Get More Expensive the Closer You Get to
// Your Flight" (2026-11-18)
// Own world: a bright daytime cabin — sky blue and clean white, a top-down
// seat map whose seats are colour-coded by price group: GREEN (cheapest)
// → YELLOW → ORANGE → RED (most expensive).
// Visual hook (r100/r110): frame 0 = you checking your phone in front of
// a huge seat map; on "costs more" your price flips up with a flash; on
// "split into price groups" the seats snap into colour bands and the
// green band empties first.
// Story (r118): same seats, many prices → cheapest group sells first →
// who books late (holidaymakers early, business travellers late) → the
// rules (fences) → the numbers (+59% same week, +26% 1-2 weeks, +36% at
// 7-10 months, sweet spot 3 weeks–2½ months) → check again (reopen).
// Sourced: CheapAir 2024 study; MIT OCW revenue management; AeroCorner.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const SKY0 = '#CFE8FF', SKY1 = '#8FC3F2', NAVY = '#16325C', WHITE = '#FFFFFF'
const G = ['#3CC47C', '#F2C230', '#F28C28', '#E5484D'] // # price groups: cheapest → priciest
const TAGS = ['$', '$$', '$$$', '$$$$']

// ------------------------------------------------------------ the world
// # a top-down cabin seat map: rows×cols seats; groups[r] = price group of row r; sold(r,c) → filled with a passenger dot
const SeatMap: React.FC<{ x: number; y: number; s?: number; rows?: number; colour?: number; sold?: (r: number, c: number) => number; o?: number; dimGroup?: number }> = ({ x, y, s = 1, rows = 10, colour = 0, sold = () => 0, o = 1, dimGroup = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d={`M-200 ${-rows * 34 - 90} Q0 ${-rows * 34 - 260} 200 ${-rows * 34 - 90} V${rows * 34 + 40} H-200 Z`} fill={WHITE} stroke="#B9CBE2" strokeWidth={6} />
    {Array.from({ length: rows }, (_, r) => {
      const grp = Math.min(3, Math.floor((r / rows) * 4))
      return <g key={r}>{[-150, -100, -50, 50, 100, 150].map((cx, c) => {
        const fill = lerp(0, 1, colour)
        const col = fill > 0.5 ? G[grp] : '#C9D6E8'
        const sd = sold(r, c)
        return <g key={c} opacity={dimGroup === grp ? 0.35 : 1}>
          <rect x={cx - 20} y={-rows * 34 + r * 68 - 20} width={40} height={44} rx={8} fill={col} />
          {sd > 0 && <circle cx={cx} cy={-rows * 34 + r * 68 + 2} r={13 * sd} fill={NAVY} />}
        </g>
      })}</g>
    })}
  </g>
)
const PhoneP: React.FC<{ x: number; y: number; s?: number; price: string; col?: string; o?: number }> = ({ x, y, s = 1, price, col = NAVY, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-100} y={-180} width={200} height={360} rx={30} fill="#111" stroke="#3A3A4A" strokeWidth={5} />
    <rect x={-86} y={-162} width={172} height={324} rx={18} fill="#F5F9FF" />
    <path d="M-50 -100 L50 -100 M0 -130 L0 -70" stroke={NAVY} strokeWidth={0} />
    <g transform="translate(0 -90) scale(0.5)"><path d="M-120 0 Q-120 -30 -80 -30 H80 Q130 -30 136 0 Q130 24 80 24 H-80 Q-120 24 -120 0 Z" fill="#DDE7F2" stroke={NAVY} strokeWidth={6} /><path d="M-30 0 L20 -90 L50 -90 L20 0 Z" fill="#DDE7F2" stroke={NAVY} strokeWidth={6} /></g>
    <text y={20} textAnchor="middle" fill="#55606E" style={{ font: '400 30px "Bebas Neue"', letterSpacing: 2 }}>SAME SEAT</text>
    <text y={110} textAnchor="middle" fill={col} style={{ font: '400 90px "Bebas Neue"' }}>{price}</text>
  </g>
)
const Cal: React.FC<{ x: number; y: number; s?: number; t: string; o?: number; col?: string }> = ({ x, y, s = 1, t, o = 1, col = G[3] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-80} width={160} height={160} rx={14} fill={WHITE} stroke={NAVY} strokeWidth={5} /><rect x={-80} y={-80} width={160} height={40} fill={col} />
    <text y={44} textAnchor="middle" fill={NAVY} style={{ font: '400 62px "Bebas Neue"' }}>{t}</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const PlHook: React.FC<PieceProps> = ({ f, c }) => {
  const flight = c('s1:flight'), back = c('s1:back'), days = c('s1:days'), costs = c('s1:costs'), more = c('s1:more')
  const s2 = c('s2'), pricier = c('s2:pricier'), closer = c('s2:closer')
  const split = c('s3:split'), groups = c('s3:groups'), cheap = c('s3:cheap'), first = c('s3:first')
  const secret = c('s4:secret')
  const colour = on(f, split, 10)
  const gone = on(f, cheap, 16)
  return (
    <g>
      <TallStage id="plh" f={f} />
      <Sky id="plh" top={SKY0} bottom={SKY1} />
      {Array.from({ length: 4 }, (_, k) => <ellipse key={k} cx={(k * 330 + f * 1.2) % 1300 - 100} cy={300 + k * 140} rx={120} ry={30} fill={WHITE} opacity={0.6} />)}
      <SeatMap x={660} y={760} s={0.95} colour={colour} sold={(r) => (Math.floor((r / 10) * 4) === 0 ? gone : 0)} />
      {/* # the colour key appears with the groups */}
      <g opacity={on(f, groups, 6)}>{G.map((col, k) => <g key={k} transform={`translate(${880} ${560 + k * 110})`}><rect x={-34} y={-30} width={68} height={60} rx={12} fill={col} /><text y={14} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>{TAGS[k]}</text></g>)}</g>
      <Person f={f} who="buyer" beats={[[0, 'phone', 'neutral'], [back, 'phone', 'thinking'], [costs, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={180} y={1270} s={0.85} />
      <PhoneP x={340} y={760} s={0.85} price={f >= costs ? '$$$' : '$'} col={f >= costs ? G[3] : NAVY} o={1 - on(f, split - 2, 8)} />
      <g opacity={on(f, days - 2, 6) * (1 - on(f, split - 2, 8))}><Cal x={340} y={480} s={0.7} t={f >= days + 6 ? '+3 DAYS' : 'MON'} /></g>
      <Flash f={f} at={costs} col={G[3]} k={0.18} />
      <g opacity={on(f, secret, 6)} transform={`translate(330 ${lerp(640, 600, on(f, secret, 12))}) rotate(-20) scale(${pop(f, secret)})`}><Prop id="magnifier" x={0} y={0} size={180} f={f} /></g>
      <Headline f={f} y={300} lines={[[flight, 'SAME FLIGHT', NAVY, 130], [costs, 'COSTS MORE', G[3], 140], [s2, 'WHY?', NAVY, 160], [split, 'PRICE GROUPS', NAVY, 140], [cheap, 'CHEAP ONES GO FIRST', G[0], 110], [secret, 'THE SECRET', NAVY, 140]]} />
      <Vignette id="plh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE GROUPS (s5–s9b)
const PlGroups: React.FC<PieceProps> = ({ f, c }) => {
  const economy = c('s5:economy'), look = c('s5:look'), legroom = c('s5:legroom')
  const price = c('s6:price'), splits = c('s6:splits'), dozen = c('s6:dozen'), groups = c('s6:groups'), own = c('s6:own')
  const cheapest = c('s7:cheapest'), first = c('s7:first')
  const sold = c('s8:sold'), gone = c('s8:gone'), next = c('s8:next'), expensive = c('s8:expensive'), opens = c('s8:opens')
  const longer = c('s9:longer'), wait = c('s9:wait'), soldout = c('s9:out')
  const saw = c('s9b:saw'), gone2 = c('s9b:gone'), back = c('s9b:back')
  const colour = on(f, splits, 10)
  const g0 = on(f, sold - 6, 14), g1 = on(f, wait, 14)
  return (
    <g>
      <TallStage id="plg" f={f} />
      <Sky id="plg" top={SKY0} bottom={SKY1} />
      <SeatMap x={380} y={780} s={0.95} colour={colour} sold={(r) => { const grp = Math.floor((r / 10) * 4); return grp === 0 ? g0 : grp === 1 ? g1 : 0 }} />
      {/* # the price list: each group's tag; the open group glows, sold-out groups are struck through */}
      <g opacity={on(f, dozen, 6)}>{G.map((col, k) => {
        const soldOut = k === 0 ? g0 > 0.9 : k === 1 ? g1 > 0.9 : false
        const open = k === 0 ? on(f, cheapest, 6) * (1 - g0) : k === 1 ? on(f, opens, 6) * (1 - g1) : k === 2 ? on(f, soldout, 6) : 0
        return <g key={k} transform={`translate(800 ${560 + k * 140})`}>
          {open > 0 && <rect x={-110} y={-56} width={220} height={112} rx={20} fill={col} opacity={0.3 * open} />}
          <rect x={-90} y={-44} width={180} height={88} rx={16} fill={col} />
          <text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>{TAGS[k]}</text>
          {soldOut && <path d="M-100 0 H100" stroke={NAVY} strokeWidth={10} />}
        </g>
      })}</g>
      <g opacity={on(f, legroom, 6) * (1 - on(f, splits, 6))}><Label x={800} y={760} text="SAME SEATS" size={70} font="Bebas Neue" color={NAVY} /></g>
      <g opacity={on(f, saw, 6)}><Label x={800} y={1180} text={f >= gone2 ? 'THAT PRICE: GONE' : 'THE PRICE YOU SAW…'} size={50} font="Bebas Neue" color={G[3]} /></g>
      <Headline f={f} y={300} lines={[[economy, 'ALL THE SAME SEATS', NAVY, 116], [price, 'NOT THE SAME PRICE', G[3], 110], [cheapest, 'CHEAPEST FIRST', G[0], 130], [sold, 'SOLD OUT → NEXT GROUP', G[2], 100], [longer, 'WAIT = PAY MORE', G[3], 120]]} />
      <Vignette id="plg" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) WHO BOOKS LATE (s10–s13b)
const PlWho: React.FC<PieceProps> = ({ f, c }) => {
  const anyone = c('s10:anyone'), higher = c('s10:higher'), books = c('s10:books'), late = c('s10:late')
  const weeks = c('s11:weeks'), holiday = c('s11:holiday'), early = c('s11:early'), shop = c('s11:shop')
  const last = c('s12:last'), business = c('s12:business'), must = c('s12:must'), day = c('s12:day'), company = c('s12:company')
  const stop = c('s13:stop'), cheap13 = c('s13:cheap'), rules = c('s13:rules'), early13 = c('s13:early'), refunds = c('s13:refunds'), changes = c('s13:changes')
  const family = c('s13b:family'), holiday13 = c('s13b:holiday'), problem = c('s13b:problem'), change = c('s13b:change')
  return (
    <g>
      <TallStage id="plw" f={f} />
      <Sky id="plw" top={SKY0} bottom={SKY1} />
      <path d="M540 420 V1240" stroke={NAVY} strokeWidth={4} strokeDasharray="14 12" opacity={0.3} />
      <g opacity={on(f, books, 6) * (1 - on(f, weeks - 2, 6))} transform={`translate(${CX + 40} 800) scale(${pop(f, books)})`}><Prop id="question" x={0} y={0} size={220} f={f} /></g>
      {/* # LEFT: the holidaymaker, booking weeks ahead with a beach suitcase */}
      <g opacity={on(f, weeks - 2, 6)}>
        <Cal x={280} y={520} s={0.75} t="8 WKS" col={G[0]} />
        <g transform="translate(420 1180)"><rect x={-70} y={-120} width={140} height={120} rx={16} fill={G[0]} stroke={NAVY} strokeWidth={4} /><path d="M-30 -120 V-150 H30 V-120" stroke={NAVY} strokeWidth={8} fill="none" /><circle cx={0} cy={-60} r={22} fill="#F2C230" /></g>
        <g opacity={on(f, shop, 6)}><Label x={280} y={680} text="SHOPS AROUND" size={44} font="Bebas Neue" color={NAVY} /></g>
        <Person f={f} who="investorF" beats={[[weeks, 'phone', 'smiling'], [shop, 'thumbsUp', 'smiling']]} x={200} y={1270} s={0.78} />
      </g>
      {/* # RIGHT: the business traveller, booking the day before with a briefcase */}
      <g opacity={on(f, last - 2, 6)}>
        <Cal x={790} y={520} s={0.75} t="1 DAY" col={G[3]} />
        <g opacity={on(f, company, 6)} transform={`translate(780 700) scale(${pop(f, company)})`}><Prop id="briefcase" x={0} y={0} size={140} f={f} /><text y={100} textAnchor="middle" fill={NAVY} style={{ font: '400 40px "Bebas Neue"' }}>COMPANY PAYS</text></g>
        <Person f={f} who="investor" beats={[[last, 'phone', 'worried'], [must, 'pointDown', 'worried'], [company, 'shrug', 'smug']]} x={850} y={1270} s={0.78} flip />
      </g>
      {/* # the rules: a fence between the cheap seats and the late booker */}
      <g opacity={on(f, rules, 6)} transform={`translate(${CX + 40} 860) scale(${pop(f, rules)})`}>
        <rect x={-150} y={-120} width={300} height={240} rx={16} fill={WHITE} stroke={NAVY} strokeWidth={5} />
        {[['BUY EARLY', early13], ['NO REFUNDS', refunds], ['NO CHANGES', changes]].map(([t, at], k) => <g key={k} opacity={on(f, at as number, 4)}><text x={0} y={-50 + k * 70} textAnchor="middle" fill={G[3]} style={{ font: '400 50px "Bebas Neue"' }}>{t as string}</text></g>)}
      </g>
      <g opacity={on(f, cheap13, 6) * (1 - on(f, rules, 6))} transform={`translate(${CX + 40} 860) scale(${pop(f, cheap13)})`}><rect x={-90} y={-44} width={180} height={88} rx={16} fill={G[0]} /><text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>CHEAP $</text></g>
      <g opacity={on(f, problem, 6)}><path d="M640 470 L720 550 M720 470 L640 550" stroke={G[3]} strokeWidth={14} strokeLinecap="round" /></g>
      <g opacity={on(f, holiday13, 6)} transform={`translate(120 470) scale(${pop(f, holiday13) * 0.8})`}><circle r={40} fill="#F2C230" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${Math.cos(k * Math.PI / 4) * 54} ${Math.sin(k * Math.PI / 4) * 54} L${Math.cos(k * Math.PI / 4) * 70} ${Math.sin(k * Math.PI / 4) * 70}`} stroke="#F2C230" strokeWidth={8} strokeLinecap="round" />)}</g>
      <g opacity={on(f, family, 6)}><path d="M300 980 l30 30 l60 -60" stroke={G[0]} strokeWidth={14} fill="none" strokeLinecap="round" /></g>
      <Headline f={f} y={300} lines={[[anyone, 'WHO PAYS MORE?', NAVY, 130], [weeks, 'HOLIDAY: BOOKS EARLY', G[0], 104], [business, 'BUSINESS: BOOKS LATE', G[3], 104], [rules, 'THE RULES', NAVY, 140], [family, 'FINE FOR A FAMILY', G[0], 110], [problem, 'BAD FOR CHANGING PLANS', G[3], 96]]} />
      <Vignette id="plw" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) THE NUMBERS — a U-shaped curve (s14–s19)
const PlCurve: React.FC<PieceProps> = ({ f, c }) => {
  const shows = c('s14:shows'), prices = c('s14:prices')
  const study = c('s15:study'), us15 = c('s15:us'), booking15 = c('s15:booking'), week = c('s15:week'), n59 = c('s15:59'), three = c('s15:three'), months = c('s15:months')
  const weeks16 = c('s16:weeks'), still16 = c('s16:still'), n26 = c('s16:26')
  const twist = c('s17:twist'), early = c('s17:early')
  const seven = c('s18:seven'), n36 = c('s18:36')
  const sweet = c('s19:sweet'), middle = c('s19:middle'), three19 = c('s19:three'), months19 = c('s19:months'), flight = c('s19:flight')
  // # x: far left = 10 months before, far right = the flight; y: price (up = more)
  const X0 = 140, X1 = 900, Y0 = 1120
  const px = (t: number) => lerp(X0, X1, t)
  const curve = (t: number) => { if (t < 0.6) return Y0 - lerp(260, 0, easeOut(t / 0.6)) ; return Y0 - lerp(0, 420, Math.pow((t - 0.6) / 0.4, 2)) }
  const draw = on(f, study, 30)
  const pts = Array.from({ length: 41 }, (_, k) => k / 40).filter((t) => t <= draw).map((t) => `${px(t)},${curve(t)}`).join(' ')
  return (
    <g>
      <TallStage id="plc" f={f} />
      <Sky id="plc" top={SKY0} bottom={SKY1} />
      <path d={`M${X0} ${Y0 + 40} H${X1}`} stroke={NAVY} strokeWidth={5} /><path d={`M${X0} ${Y0 + 40} V560`} stroke={NAVY} strokeWidth={5} />
      <text x={X0} y={Y0 + 90} fill={NAVY} style={{ font: '400 38px "Bebas Neue"' }}>10 MONTHS BEFORE</text><text x={X1} y={Y0 + 90} textAnchor="end" fill={NAVY} style={{ font: '400 38px "Bebas Neue"' }}>FLIGHT DAY</text>
      <g opacity={on(f, us15, 6) * (1 - on(f, n59, 6))} transform={`translate(780 620) scale(${pop(f, us15)})`}><Prop id="map-pin" x={0} y={0} size={110} f={f} /><text y={90} textAnchor="middle" fill={NAVY} style={{ font: '400 44px "Bebas Neue"' }}>US FLIGHTS</text></g>
      <g opacity={on(f, booking15, 6) * (1 - on(f, n59, 6))}><Cal x={px(0.985)} y={760} s={0.6} t="WEEK" /></g>
      <g opacity={on(f, three, 6)}><rect x={px(0.62)} y={600} width={px(0.93) - px(0.62)} height={Y0 + 40 - 600} fill={G[0]} opacity={0.18 + 0.12 * on(f, sweet, 6)} /></g>
      <polyline points={pts} fill="none" stroke={NAVY} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={on(f, study, 6)} />
      {/* # on "one to two weeks … still": a pulsing highlight walks onto that part of the curve */}
      <circle cx={px(0.955)} cy={curve(0.955)} r={lerp(20, 44, on(f, still16, 8))} fill={G[2]} opacity={0.35 * on(f, weeks16, 6) * (1 - on(f, n26, 6))} />
      {/* # markers on the curve */}
      {[[n59, 0.985, '+59%', 'SAME WEEK', G[3]], [n26, 0.955, '+26%', '1–2 WEEKS', G[2]], [n36, 0.03, '+36%', '7–10 MONTHS', G[2]]].map(([at, t, big, small, col], k) => (
        <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${px(t as number)} ${curve(t as number)})`}>
          <circle r={16} fill={col as string} />
          <g transform={`translate(${(t as number) > 0.5 ? -130 : 120} ${k === 1 ? 90 : -70}) scale(${pop(f, at as number)})`}><rect x={-100} y={-50} width={200} height={100} rx={16} fill={col as string} /><text y={6} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>{big as string}</text><text y={40} textAnchor="middle" fill={WHITE} style={{ font: '400 28px "Bebas Neue"' }}>{small as string}</text></g>
        </g>
      ))}
      <g opacity={on(f, sweet, 6)}><Label x={420} y={960} text="SWEET SPOT →" size={60} font="Bebas Neue" color={G[0]} /></g><g opacity={on(f, three19, 6)}><Label x={420} y={1010} text={f >= months19 ? '3 WKS – 2½ MONTHS' : '3 WKS –'} size={40} font="Bebas Neue" color={NAVY} /></g>
      <Headline f={f} y={300} lines={[[shows, 'THE PRICES SHOW IT', NAVY, 116], [n59, 'SAME WEEK: +59%', G[3], 116], [n26, '1–2 WEEKS: +26%', G[2], 116], [twist, 'THE TWIST', NAVY, 150], [n36, 'TOO EARLY: +36%', G[2], 116], [sweet, 'THE SWEET SPOT', G[0], 130]]} />
      <Vignette id="plc" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) CHECK AGAIN, PAYOFF, CTA (s20–s21, cta)
const PlEnd: React.FC<PieceProps> = ({ f, c }) => {
  const jumps = c('s20:jumps'), checking = c('s20:checking'), selling = c('s20:selling'), cheaper = c('s20:cheaper'), again = c('s20:again')
  const seat = c('s21:seat'), better = c('s21:better'), later = c('s21:later'), group = c('s21:group')
  const cta = c('cta'), next = c('cta:next'), concert = c('cta:concert'), tickets = c('cta:tickets'), extra = c('cta:extra'), fees = c('cta:fees'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const reopen = on(f, cheaper, 10)
  return (
    <g>
      <TallStage id="ple" f={f} />
      <g opacity={A}>
        <Sky id="ple" top={SKY0} bottom={SKY1} />
        <SeatMap x={640} y={780} s={0.9} colour={1} sold={(r) => (Math.floor((r / 10) * 4) <= 1 ? (r === 0 && reopen > 0 ? 1 - reopen : 1) : 0)} />
        {/* # one green seat lights up again when the airline reopens a cheaper group */}
        <g opacity={reopen}><circle cx={640 - 150 * 0.9} cy={780 - 10 * 34 * 0.9} r={50} fill={G[0]} opacity={0.4} /></g>
        <PhoneP x={300} y={760} s={0.8} price={f >= cheaper ? '$' : f >= jumps ? '$$$' : '$$'} col={f >= cheaper ? G[0] : G[3]} />
        <g opacity={on(f, checking, 6)}><Label x={300} y={580} text="CHECK AGAIN" size={52} font="Bebas Neue" color={NAVY} /></g>
        <Person f={f} who="buyer" beats={[[jumps, 'shock', 'shocked'], [checking, 'phone', 'thinking'], [cheaper, 'celebrate', 'smiling'], [seat, 'explain', 'smug']]} x={160} y={1270} s={0.82} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a concert stage; the ticket's price tag gets fee after fee stacked on top */}
        <Sky id="ple2" top="#2A0F45" bottom="#0E0518" />
        {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${200 + k * 160} 300 L${120 + k * 170} 900 L${300 + k * 150} 900 Z`} fill={['#FF4F7B', '#3FD0C9', '#F2C230', '#7B61FF', '#FF4F7B'][k]} opacity={0.12 + 0.06 * Math.sin(f / 5 + k)} />)}
        <rect x={80} y={880} width={920} height={60} fill="#3A1F5C" />
        <g opacity={on(f, tickets, 6)} transform="translate(640 1060)">
          <rect x={-180} y={-80} width={360} height={160} rx={18} fill={WHITE} stroke="#7B61FF" strokeWidth={6} /><text y={14} textAnchor="middle" fill="#2A0F45" style={{ font: '400 60px "Bebas Neue"', letterSpacing: 4 }}>CONCERT</text>
        </g>
        {['+ FEE', '+ FEE', '+ FEE'].map((t, k) => <g key={k} opacity={on(f, fees - 6 + k * 4, 4)} transform={`translate(${640 + (k - 1) * 120} ${960 - k * 70}) rotate(${(k - 1) * 8}) scale(${pop(f, fees - 6 + k * 4)})`}><rect x={-70} y={-30} width={140} height={60} rx={10} fill="#FF4F7B" /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>{t}</text></g>)}
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [fees, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={190} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[jumps, 'PRICE JUMPED?', G[3], 130], [cheaper, 'CHEAPER SEATS CAN COME BACK', G[0], 86], [seat, 'SAME SEAT', NAVY, 140], [later, 'A LATER, PRICIER GROUP', G[3], 104], [next, 'NEXT VIDEO', '#FFFFFF', 120], [concert, 'CONCERT TICKET FEES', '#FF4F7B', 110]]} />
      <Vignette id="ple" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const PLANEFARE = [
  makePiece('pf-hook', 'Short hook (r100/r110): a bright sky-blue scene; you check your phone (SAME SEAT, $) in front of a huge top-down cabin seat map; a calendar flips +3 DAYS and your price jumps to a red $$$ with a flash (COSTS MORE); the seats snap into green/yellow/orange/red price groups with $–$$$$ tags and the green rows fill up first (CHEAP ONES GO FIRST); a magnifier (THE SECRET)', {
    canvas: 'tall', mood: 'light', Component: PlHook,
    beats: [...beat('s1', ['', 'flight', 'back', 'days', 'costs', 'more']), ...beat('s2', ['', 'pricier', 'closer']), ...beat('s3', ['', 'split', 'groups', 'cheap', 'first']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:costs', 'impact', 0.5], ['s3:split', 'swish', 0.4], ['s3:cheap', 'pop', 0.35], ['s4:secret', 'chime', 0.4]] }),
  makePiece('pf-groups', 'Short: the seat map of identical grey seats (SAME SEATS) turns into colour groups with a $, $$, $$$, $$$$ price list; the green group glows open, fills with passengers and is struck out, then the yellow group opens and fills (SOLD OUT → NEXT GROUP, WAIT = PAY MORE); THE PRICE YOU SAW… GONE', {
    canvas: 'tall', mood: 'light', Component: PlGroups,
    beats: [...beat('s5', ['', 'economy', 'look', 'legroom']), ...beat('s6', ['', 'price', 'splits', 'dozen', 'groups', 'own']), ...beat('s7', ['', 'cheapest', 'first']), ...beat('s8', ['', 'sold', 'gone', 'next', 'expensive', 'opens']), ...beat('s9', ['', 'longer', 'wait', 'out']), ...beat('s9b', ['', 'saw', 'gone', 'back'])],
    sfx: [['s6:splits', 'swish', 0.35], ['s7:cheapest', 'ding', 0.35], ['s8:gone', 'thud', 0.4], ['s8:opens', 'pop', 0.35], ['s9b:gone', 'thud', 0.35]] }),
  makePiece('pf-who', 'Short: split screen — a holidaymaker with an 8 WKS calendar and a green suitcase (SHOPS AROUND, HOLIDAY: BOOKS EARLY) vs a business traveller with a 1 DAY calendar and a briefcase (COMPANY PAYS, BUSINESS: BOOKS LATE); a rules board BUY EARLY · NO REFUNDS · NO CHANGES; a green tick for the family, a red cross for changing plans', {
    canvas: 'tall', mood: 'light', Component: PlWho,
    beats: [...beat('s10', ['', 'anyone', 'higher', 'books', 'late']), ...beat('s11', ['', 'weeks', 'holiday', 'early', 'shop']), ...beat('s12', ['', 'last', 'business', 'must', 'day', 'company']), ...beat('s13', ['', 'stop', 'cheap', 'rules', 'early', 'refunds', 'changes']), ...beat('s13b', ['', 'family', 'holiday', 'problem', 'change'])],
    sfx: [['s11:holiday', 'pop', 0.35], ['s12:business', 'pop', 0.35], ['s13:rules', 'thud', 0.4], ['s13b:problem', 'thud', 0.35]] }),
  makePiece('pf-curve', 'Short: a U-shaped price curve from 10 MONTHS BEFORE to FLIGHT DAY; markers pop: SAME WEEK +59%, 1–2 WEEKS +26%, then 7–10 MONTHS +36% (THE TWIST); a green band marks the SWEET SPOT 3 WKS – 2½ MONTHS', {
    canvas: 'tall', mood: 'light', Component: PlCurve,
    beats: [...beat('s14', ['', 'shows', 'prices']), ...beat('s15', ['', 'study', 'us', 'booking', 'week', '59', 'three', 'months']), ...beat('s16', ['', 'weeks', 'still', '26']), ...beat('s17', ['', 'twist', 'early']), ...beat('s18', ['', 'seven', '36']), ...beat('s19', ['', 'sweet', 'middle', 'three', 'months', 'flight'])],
    sfx: [['s15:59', 'thud', 0.45], ['s16:26', 'pop', 0.35], ['s17:twist', 'chime', 0.35], ['s18:36', 'thud', 0.4], ['s19:sweet', 'ding', 0.4]] }),
  makePiece('pf-end', 'Short payoff + CTA: your phone price jumps, you CHECK AGAIN, a green seat lights up again and the price drops to $ (CHEAPER SEATS CAN COME BACK); SAME SEAT, A LATER, PRICIER GROUP; teaser — a neon concert stage, a CONCERT ticket with + FEE tags stacking on it (CONCERT TICKET FEES)', {
    canvas: 'tall', mood: 'light', Component: PlEnd,
    beats: [...beat('s20', ['', 'jumps', 'checking', 'selling', 'cheaper', 'again']), ...beat('s21', ['', 'seat', 'better', 'later', 'group']), ...beat('cta', ['', 'next', 'concert', 'tickets', 'extra', 'fees', 'follow'])],
    sfx: [['s20:jumps', 'thud', 0.35], ['s20:cheaper', 'ding', 0.4], ['s21:later', 'swish', 0.3], ['cta:fees', 'cash', 0.4]] }),
]
