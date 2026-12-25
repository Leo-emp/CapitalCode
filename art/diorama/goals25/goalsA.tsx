// ============================================================
// HERO EXPLAINS "10 Financial Goals to Hit Before You Turn 25" (job 20261207-1555), owner-written script.
// Part A: the hook (s1) and goals one to five (s2-s23). A new shot per phrase, each line acted out literally by our
// hero as "you" in a full, layered set. Hard cuts between pieces (format default).
// ============================================================
import React from 'react'
import { lerp, clamp01, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf } from '../story/kit'
import { Coin, Bill, Wallet, SavingsJar, Glow } from '../heropay/props'
import { HomeDesk, DeskTop, SunRoom, Study, Kitchen, KitchenTable, Cafe, ShopStreet, ShopBag, BankHall, BankFront, Phone, Calculator, CoinFlow } from '../heropay/sets'
import { Label, Check, XMark, Clipboard, Cake25, MonthPage, Umbrella, Laptop, GrowthChart, Pipe, MoneyTree, Chain, DebtCard, Scissors, DoorWay, Sparkle, BB, INK, RED, GREEN, JARD, BUTTER, ORANGE, TEAL, PURPLE, PINK, NAVY, SKY, COIN, WOOD, STEEL } from './props'
import { FL, Plant, Floor, Bedroom, RainStreet, BrokenCar, Cowork, WorkDesk, CityWindow } from './sets'
import { P, still, beat, S, pop, spring, H, fly, NumberCard } from './kit'

// ============================================================ HOOK (s1): ten goals before twenty-five
const GHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), ten = c('s1:ten'), goals = c('s1:goals'), turn = c('s1:turn'), tf = c('s1:twentyfive')
  // # you stand left of centre and present the BEFORE 25 checklist floating beside you (it never covers your face)
  const hero = P(360, FL - 4, H)
  const pose = act(f, [[s1, 'present', 'smiling'], [goals, 'point', 'smug'], [tf, 'present', 'smiling']])
  const cbx = 720, cby = 820 + Math.sin((f - s1) / 18) * 6
  return <Shot cam={still()}>
    <Bedroom id="gh" t={f} />
    {/* side table with the birthday cake: the "25" lights up on "twenty-five" */}
    <rect x={850} y={1230} width={210} height={26} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
    <path d="M870 1256 V1440 M1040 1256 V1440" stroke={INK} strokeWidth={10} />
    <Cake25 x={955} y={1228} s={0.62 * (0.85 + 0.15 * spring(f, turn))} t={f} o={0.4 + 0.6 * pop(f, turn, 8)} />
    <Glow id="gh-cake" x={955} y={1120} r={200} c="#FFE29A" o={0.45 * pop(f, tf, 10)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Clipboard x={cbx} y={cby} s={1.05 * spring(f, s1, 10)} r={4} ticks={clamp01((f - ten) / 40) * 10} />
    <Sparkle x={cbx} y={cby - 120} k={clamp01((f - goals) / 16)} r={200} />
    <Grade id="gh-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ GOAL 1: six-month emergency fund (s2-s5)
const G1: React.FC<PieceProps> = ({ f, c }) => {
  const s2 = c('s2'), s3 = c('s3'), six = c('s3:sixmonth'), fund = c('s3:fund'), s4 = c('s4'), cover = c('s4:cover'), essential = c('s4:essential'), living = c('s4:living'), exp = c('s4:expenses')
  const s5 = c('s5'), net = c('s5:net'), panic = c('s5:panic'), life = c('s5:life'), diff = c('s5:difficult')
  const shot = cut(f, [[s2, 'title'], [s3, 'build'], [s4, 'cover'], [s5, 'net']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={1} f={f} at={s2}><SavingsJar id="g1t" x={0} y={170} s={1.4} grow={0.6} coins={0.8} /></NumberCard></Shot>
  if (shot === 'build') {
    // # at your desk you feed coins into a big jar; on "six-month" six month sheets fan out above it
    const hero = P(300, FL - 4, H)
    const pose = act(f, [[s3, 'hold', 'smiling'], [six, 'point', 'smiling'], [fund, 'thumbsUp', 'smiling']])
    const hand = handOf(pose, hero)
    const drops = [0, 1, 2, 3].map((k) => fly(f, s3 + k * 12, 12, hand.x + 30, hand.y - 20, 720, 960, 80))
    return <Shot cam={still()}>
      <HomeDesk id="g1b" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <DeskTop x={700} y={1050} w={560} />
      <SavingsJar id="g1bj" x={720} y={1046} s={1.15} grow={pop(f, fund, 16)} coins={0.3 + 0.6 * clamp01((f - s3) / 60)} />
      {drops.map((d, k) => d.t > 0 && d.t < 1 ? <Coin key={k} x={d.x} y={d.y} s={0.9} spin={f / 6} /> : null)}
      {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((m, k) => <MonthPage key={m} x={720 + (k - 2.5) * 70} y={690 - Math.abs(k - 2.5) * 16} m={m} s={0.62 * spring(f, six + k * 3)} r={(k - 2.5) * 8} o={pop(f, six + k * 3, 6)} />)}
      <Label x={720} y={1240} text="EMERGENCY FUND" k={pop(f, fund, 8)} col={JARD} ink="#FFFFFF" size={54} />
      <Grade id="g1b-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'cover') {
    // # six months of essentials line up on the wall; the jar's money covers them one by one
    const hero = P(250, FL - 4, H)
    const pose = act(f, [[s4, 'present', 'smiling'], [cover, 'point', 'smiling'], [exp + 6, 'thumbsUp', 'smiling']])
    return <Shot cam={still()}>
      <SunRoom id="g1c" t={f} />
      {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((m, k) => <MonthPage key={m} x={330 + (k % 3) * 210} y={420 + Math.floor(k / 3) * 260} m={m} s={0.95 * spring(f, s4 + k * 3)} o={pop(f, s4 + k * 3, 6)} paid={pop(f, essential + k * ((exp - essential + 10) / 6), 8)} />)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <SavingsJar id="g1cj" x={820} y={1430} s={1.05} grow={0.7} coins={lerp(0.9, 0.35, clamp01((f - essential) / (exp - essential + 20)))} />
      {[0, 1, 2, 3, 4, 5].map((k) => { const a = essential + k * ((exp - essential + 10) / 6) - 10, d = fly(f, a, 10, 820, 1300, 330 + (k % 3) * 210, 420 + Math.floor(k / 3) * 260, 100); return d.t > 0 && d.t < 1 ? <Bill key={k} x={d.x} y={d.y} s={0.6} r={d.t * 40} /> : null })}
      <Label x={640} y={1100} text="6 MONTHS" k={pop(f, living, 8)} col={BUTTER} size={60} />
      <Grade id="g1c-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  // # life gets difficult: rain, a broken-down car, but you're calm under the umbrella with your full jar
  const hero = P(560, FL - 4, H)
  const pose = act(f, [[s5, 'hold', 'smiling'], [panic, 'relax', 'smiling'], [diff, 'thumbsUp', 'smiling']])
  const hand = handOf(pose, hero)
  const flash = clamp01(1 - Math.abs(f - diff - 4) / 6)
  return <Shot cam={still()}>
    <RainStreet id="g1n" t={f} />
    <BrokenCar x={280} y={FL - 10} s={0.95} t={f} smoke={pop(f, life, 10)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Umbrella x={hand.x + 10} y={hand.y + 10} s={1.1} r={-6} />
    <SavingsJar id="g1nj" x={800} y={FL - 6} s={0.95} grow={0.8} coins={0.9} />
    <Label x={800} y={1180} text="SAFETY NET" k={pop(f, net, 8)} col={JARD} ink="#FFFFFF" size={52} />
    <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={flash * 0.5} />
    <Grade id="g1n-g" tint="#6A7AB0" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ GOAL 2: master your personal finances (s6-s9)
const G2: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), s7 = c('s7'), master = c('s7:master'), fin = c('s7:finances'), s8 = c('s8'), earn = c('s8:earn'), spend = c('s8:spend'), save = c('s8:save'), month = c('s8:month')
  const s9 = c('s9'), track = c('s9:track'), budget = c('s9:budget'), stop = c('s9:stop'), wasting = c('s9:wasting'), things = c('s9:things'), improve = c('s9:improve')
  const shot = cut(f, [[s6, 'title'], [s7, 'master'], [s8, 'know'], [s9, 'track'], [stop, 'stop']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={2} f={f} at={s6}><Calculator x={0} y={100} s={2.2} on={pop(f, s6 + 8, 10)} /></NumberCard></Shot>
  if (shot === 'master') {
    // # the study: you at the desk, the laptop shows your own budget dashboard building up
    const hero = P(330, FL - 4, H)
    const pose = act(f, [[s7, 'type', 'thinking'], [master, 'type', 'smiling'], [fin, 'confident', 'smug']])
    const k = clamp01((f - s7) / 40)
    return <Shot cam={still()}>
      <Study id="g2m" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <rect x={430} y={1080} width={560} height={30} rx={10} fill="#C88A58" stroke={INK} strokeWidth={7} />
      <path d="M470 1110 V1440 M950 1110 V1440" stroke={INK} strokeWidth={14} />
      <Laptop x={700} y={1080} s={1.1}>
        <circle cx={-80} cy={-100} r={56} fill={JARD} />
        <path d={`M-80 -100 L-80 -156 A56 56 0 ${k > 0.5 ? 1 : 0} 1 ${-80 + 56 * Math.sin(k * Math.PI * 2)} ${-100 - 56 * Math.cos(k * Math.PI * 2)} Z`} fill={ORANGE} />
        <path d="M-80 -100 L-80 -156 A56 56 0 0 1 -32 -128 Z" fill={SKY} opacity={k} />
        <GrowthChart x={70} y={-40} s={0.42} k={k} n={5} />
      </Laptop>
      <Plant x={950} y={1080} s={0.45} />
      <Label x={700} y={700} text="MY MONEY" k={pop(f, fin, 8)} col={BUTTER} size={64} />
      <Grade id="g2m-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'know') {
    // # earn / spend / save: three cards pop on each word above you, with this month's numbers
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s8, 'explain', 'smiling'], [earn, 'countOne', 'smiling'], [spend, 'countA', 'smiling'], [save, 'countB', 'smiling'], [month, 'present', 'smiling']])
    const card = (x: number, at: number, label: string, col: string, icon: React.ReactNode) => <g transform={`translate(${x} 640) scale(${spring(f, at)})`} opacity={pop(f, at, 6)}>
      <rect x={-150} y={-190} width={300} height={360} rx={28} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <rect x={-150} y={-190} width={300} height={80} rx={28} fill={col} stroke={INK} strokeWidth={8} />
      <text y={-132} textAnchor="middle" fill="#FFFFFF" style={BB(58, 3)}>{label}</text>
      {icon}
    </g>
    return <Shot cam={still()}>
      <Kitchen id="g2k" t={f} />
      {card(210, earn, 'EARN', GREEN, <g><Coin x={-40} y={20} s={1.4} spin={f / 20} /><Coin x={40} y={-10} s={1.4} spin={f / 20 + 1} /><path d="M0 120 V60 M-24 84 L0 60 L24 84" stroke={GREEN} strokeWidth={12} fill="none" /></g>)}
      {card(540, spend, 'SPEND', RED, <g><ShopBag x={0} y={90} s={1.2} c={ORANGE} /></g>)}
      {card(870, save, 'SAVE', NAVY, <g><SavingsJar id="g2kj" x={0} y={130} s={0.7} grow={0.5} coins={0.7} /></g>)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Label x={540} y={1000} text="EVERY MONTH" k={pop(f, month, 8)} col={BUTTER} size={56} />
      <Grade id="g2k-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'track') {
    // # your phone logs every expense; on "budget" the list turns into a budget split
    const hero = P(300, FL - 4, H)
    const pose = act(f, [[s9, 'phone', 'thinking'], [budget, 'phone', 'smiling']])
    const b = pop(f, budget, 14)
    return <Shot cam={still()}>
      <Cafe id="g2t" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Phone x={720} y={820} s={1.75} r={4}><g transform="translate(100 190)">
        {[0, 1, 2, 3, 4].map((k) => <g key={k} opacity={pop(f, track + k * 5, 6) * (1 - b)}>
          <rect x={-88} y={-160 + k * 64} width={176} height={52} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <circle cx={-62} cy={-134 + k * 64} r={14} fill={[RED, ORANGE, SKY, PURPLE, GREEN][k]} />
          <rect x={-38} y={-142 + k * 64} width={80} height={12} rx={6} fill="#C9C2B4" /><rect x={52} y={-142 + k * 64} width={26} height={12} rx={6} fill={RED} />
        </g>)}
        <g opacity={b} transform={`translate(0 -20) scale(${0.6 + 0.4 * b})`}>
          <circle r={50} fill={GREEN} stroke={INK} strokeWidth={3} />
          <path d="M0 0 L0 -50 A50 50 0 0 1 47 17 Z" fill={ORANGE} stroke={INK} strokeWidth={3} />
          <path d="M0 0 L47 17 A50 50 0 0 1 -10 49 Z" fill={SKY} stroke={INK} strokeWidth={3} />
          <rect x={-50} y={70} width={100} height={14} rx={7} fill={GREEN} />
        </g>
      </g></Phone>
      <Label x={720} y={1240} text="BUDGET" k={b} col={GREEN} ink="#FFFFFF" size={60} />
      <Grade id="g2t-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # stop wasting: a pile of things you never use (unused gym card, gadgets, clothes with tags) gets crossed out
  const hero = P(260, FL - 4, H)
  const pose = act(f, [[stop, 'stop', 'smug'], [things, 'crossNoA', 'smug'], [improve, 'armsCrossed', 'smiling']])
  return <Shot cam={still()}>
    <ShopStreet id="g2s" t={f} />
    {/* the pile on the pavement */}
    <g transform={`translate(760 ${FL - 4}) scale(1.35)`}>
      <rect x={-200} y={-150} width={170} height={150} rx={10} fill="#C8A070" stroke={INK} strokeWidth={6} />
      <path d="M-200 -110 H-30" stroke={INK} strokeWidth={4} />
      <rect x={-10} y={-120} width={200} height={120} rx={10} fill="#E8E2D2" stroke={INK} strokeWidth={6} />
      <text x={90} y={-46} textAnchor="middle" fill={INK} style={BB(34, 2)}>NEW</text>
      <rect x={-140} y={-260} width={220} height={110} rx={12} fill={PINK} stroke={INK} strokeWidth={6} />
      <rect x={30} y={-210} width={70} height={30} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <rect x={-90} y={-330} width={160} height={70} rx={10} fill={TEAL} stroke={INK} strokeWidth={6} />
      <text x={-10} y={-284} textAnchor="middle" fill="#FFFFFF" style={BB(30, 2)}>GYM</text>
    </g>
    <XMark x={760} y={FL - 230} s={2.2} k={pop(f, wasting, 8)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="g2s-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ GOAL 3: two income streams (s10-s14)
const G3: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), s11 = c('s11'), two = c('s11:two'), streams = c('s11:streams'), s12 = c('s12'), depend = c('s12:depend'), one = c('s12:one'), source = c('s12:source')
  const s13 = c('s13'), free = c('s13:freelancing'), online = c('s13:online'), digital = c('s13:digital'), monet = c('s13:monetize'), skill = c('s13:skill')
  const s14 = c('s14'), ways = c('s14:ways'), opp = c('s14:opportunities')
  const shot = cut(f, [[s10, 'title'], [s11, 'two'], [s12, 'one'], [s13, 'ways'], [s14, 'more']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={3} f={f} at={s10}>
    <Pipe x0={-260} y0={-60} x1={-40} y1={120} col={BUTTER} p={(f - s10) / 40} />
    <Pipe x0={260} y0={-20} x1={40} y1={120} col={TEAL} p={(f - s10) / 40} />
    <Wallet x={0} y={190} s={1.1} cash={0.8} />
  </NumberCard></Shot>
  if (shot === 'two' || shot === 'one') {
    // # the cowork desk: two pipes feed your wallet with coins; "just one source": a single pipe cracks and dries up
    const solo = shot === 'one'
    const hero = P(280, FL - 4, H)
    const pose = solo ? act(f, [[s12, 'nervous', 'worried'], [source, 'shrug', 'worried']]) : act(f, [[s11, 'present', 'smiling'], [two, 'countB', 'smiling'], [streams, 'thumbsUp', 'smiling']])
    const second = solo ? 0 : pop(f, two, 10)
    return <Shot cam={still()}>
      <Cowork id="g3a" t={f} />
      <Pipe x0={1100} y0={560} x1={700} y1={960} col={BUTTER} p={(f - s11) / 36} broken={solo ? pop(f, one, 8) : 0} />
      {second > 0 && <Pipe x0={1100} y0={760} x1={820} y1={980} col={TEAL} p={(f - s11) / 30 + 0.3} o={second} />}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <WorkDesk x={720} y={1090} w={560} />
      <Wallet x={760} y={1070} s={1.2} open={1} cash={solo ? lerp(0.8, 0.1, pop(f, source, 20)) : 0.4 + 0.5 * clamp01((f - s11) / 60)} />
      {!solo && <><Label x={700} y={440} text="JOB" k={pop(f, s11 + 6, 8)} col={BUTTER} size={52} /><Label x={940} y={680} text="SIDE INCOME" k={second} col={TEAL} ink="#FFFFFF" size={46} /></>}
      {solo && <Label x={700} y={440} text="ONE SOURCE" k={pop(f, depend, 8)} col={RED} ink="#FFFFFF" size={52} />}
      <Grade id="g3a-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'ways') {
    // # at a café table with your laptop, four ways to earn pop up around you, one per phrase
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s13, 'type', 'smiling'], [free, 'countOne', 'smiling'], [online, 'countA', 'smiling'], [digital, 'countB', 'smiling'], [monet, 'present', 'smiling'], [skill, 'taDa', 'smiling']])
    const bubble = (x: number, y: number, at: number, label: string, col: string, icon: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${spring(f, at)})`} opacity={pop(f, at, 6)}>
      <rect x={-170} y={-130} width={340} height={260} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      {icon}
      <rect x={-150} y={70} width={300} height={46} rx={20} fill={col} stroke={INK} strokeWidth={5} />
      <text y={104} textAnchor="middle" fill="#FFFFFF" style={BB(34, 2)}>{label}</text>
    </g>
    return <Shot cam={still()}>
      <Cafe id="g3w" t={f} />
      {bubble(230, 420, free, 'FREELANCING', ORANGE, <g><rect x={-70} y={-90} width={140} height={90} rx={8} fill="#3A3F4E" stroke={INK} strokeWidth={5} /><rect x={-58} y={-80} width={116} height={70} fill={SKY} /><path d="M-20 -50 h40 M-30 -30 h60" stroke="#FFFFFF" strokeWidth={6} /></g>)}
      {bubble(850, 420, online, 'ONLINE STORE', TEAL, <g><path d="M-80 -40 L-64 -90 H64 L80 -40 Z" fill={RED} stroke={INK} strokeWidth={5} /><rect x={-70} y={-40} width={140} height={90} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-20} y={0} width={40} height={50} fill={WOOD} stroke={INK} strokeWidth={4} /></g>)}
      {bubble(230, 760, digital, 'DIGITAL PRODUCT', PURPLE, <g><path d="M-60 -60 L0 -94 L60 -60 V20 L0 50 L-60 20 Z" fill={PURPLE} stroke={INK} strokeWidth={5} /><path d="M-60 -60 L0 -26 L60 -60 M0 -26 V50" stroke={INK} strokeWidth={4} fill="none" /></g>)}
      {bubble(850, 760, monet, 'YOUR SKILL', GREEN, <g><circle cx={0} cy={-40} r={50} fill={BUTTER} stroke={INK} strokeWidth={5} /><text y={-22} textAnchor="middle" fill={INK} style={BB(60)}>$</text></g>)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <WorkDesk x={540} y={1150} w={460} col="#C88A58" />
      <Laptop x={540} y={1150} s={0.8}><path d="M-100 -100 h200 M-100 -70 h140 M-100 -40 h170" stroke={SKY} strokeWidth={10} /></Laptop>
      <Grade id="g3w-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # more ways to earn = more doors: five pipes feed a big jar and you celebrate
  const hero = P(300, FL - 4, H)
  const pose = act(f, [[s14, 'present', 'smiling'], [ways, 'countB', 'smiling'], [opp, 'celebrate', 'smiling']])
  const n = 2 + Math.round(3 * clamp01((f - ways) / 30))
  const cols = [BUTTER, TEAL, ORANGE, PINK, PURPLE]
  return <Shot cam={still()}>
    <Cowork id="g3m" t={f} />
    {Array.from({ length: n }, (_, k) => <Pipe key={k} x0={1100} y0={300 + k * 110} x1={620 + k * 70} y1={1000} col={cols[k]} p={(f - s14) / (26 + k * 4) + k * 0.2} />)}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <WorkDesk x={760} y={1090} w={520} />
    <SavingsJar id="g3mj" x={780} y={1086} s={1.3} grow={pop(f, opp, 14)} coins={0.4 + 0.5 * clamp01((f - s14) / 80)} />
    <Sparkle x={780} y={880} k={clamp01((f - opp) / 16)} r={220} />
    <Grade id="g3m-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ GOAL 4: invest at least ten percent (s15-s19)
const G4: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), s16 = c('s16'), investing = c('s16:investing'), ten = c('s16:ten'), income = c('s16:income')
  const s17 = c('s17'), stocks = c('s17:stocks'), etfs = c('s17:etfs'), index = c('s17:index'), compound = c('s17:compound')
  const s18 = c('s18'), thousands = c('s18:thousands'), start = c('s18:start')
  const s19 = c('s19'), small = c('s19:small'), grow = c('s19:grow'), time = c('s19:time')
  const shot = cut(f, [[s15, 'title'], [s16, 'ten'], [s17, 'learn'], [s18, 'small'], [s19, 'grow']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={4} f={f} at={s15}><GrowthChart x={0} y={200} s={1.6} k={clamp01((f - s15) / 30)} /></NumberCard></Shot>
  if (shot === 'ten') {
    // # your income as ten coins on the counter: on "ten percent" one coin lights up and flies into your investing app
    const hero = P(260, FL - 4, H)
    const pose = act(f, [[s16, 'present', 'smiling'], [ten, 'point', 'smiling'], [income, 'thumbsUp', 'smiling']])
    const d = fly(f, ten + 8, 18, 450 + 9 * 60, 1010, 760, 600, 140)
    return <Shot cam={still()}>
      <SunRoom id="g4t" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <rect x={400} y={1050} width={640} height={30} rx={10} fill="#C88A58" stroke={INK} strokeWidth={7} />
      <path d="M440 1080 V1440 M1000 1080 V1440" stroke={INK} strokeWidth={14} />
      {Array.from({ length: 10 }, (_, k) => k === 9 && d.t > 0 ? null : <Coin key={k} x={450 + k * 60} y={1010} s={0.95} spin={0} o={pop(f, s16 + k * 2, 5)} />)}
      {d.t > 0 && <Coin x={d.x} y={d.y} s={1.1} spin={f / 5} />}
      <Glow id="g4t-c" x={450 + 9 * 60} y={1010} r={90} c="#FFF2A0" o={0.6 * pop(f, ten, 6) * (1 - d.t)} />
      <Phone x={780} y={560} s={1.6}><g transform="translate(100 190)">
        <rect x={-100} y={-190} width={200} height={70} fill={JARD} />
        <text x={0} y={-142} textAnchor="middle" fill="#FFFFFF" style={BB(34)}>INVEST</text>
        <GrowthChart x={0} y={70} s={0.55} k={clamp01((f - investing) / 30)} n={5} />
        <rect x={-70} y={110} width={140} height={44} rx={20} fill={GREEN} /><text x={0} y={142} textAnchor="middle" fill="#FFFFFF" style={BB(30)}>BUY</text>
      </g></Phone>
      <Label x={560} y={1200} text="10% OF INCOME" k={pop(f, income, 8)} col={BUTTER} size={56} />
      <Grade id="g4t-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'learn') {
    // # the study: you read; four books on the shelf light up as each one is named
    const hero = P(230, FL - 4, H)
    const pose = act(f, [[s17, 'read', 'thinking'], [compound, 'read', 'smiling']])
    const book = (x: number, at: number, label: string, col: string) => <g transform={`translate(${x} 1090) scale(${1.15 * spring(f, at)})`} opacity={0.35 + 0.65 * pop(f, at, 6)}>
      <rect x={-70} y={-220} width={140} height={220} rx={10} fill={col} stroke={INK} strokeWidth={7} />
      <rect x={-70} y={-200} width={140} height={20} fill="#FFFFFF" opacity={0.4} />
      <text x={0} y={-90} textAnchor="middle" fill="#FFFFFF" style={BB(label.length > 6 ? 30 : 40, 1)}>{label}</text>
    </g>
    return <Shot cam={still()}>
      <Study id="g4l" t={f} />
      {book(470, stocks, 'STOCKS', RED)}
      {book(640, etfs, 'ETFS', ORANGE)}
      {book(810, index, 'INDEX FUNDS', TEAL)}
      {book(980, compound, 'COMPOUND', PURPLE)}
      <rect x={380} y={1090} width={700} height={26} rx={8} fill="#C88A58" stroke={INK} strokeWidth={6} />
      <Glow id="g4l-gl" x={720} y={950} r={420} c="#FFE8B0" o={0.2 * pop(f, compound, 10)} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="g4l-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'small') {
    // # you don't need a mountain of cash: the big stack gets a red X; three coins in your hand are enough to start
    const hero = P(330, FL - 4, H)
    const pose = act(f, [[s18, 'shrug', 'smiling'], [thousands, 'crossNoA', 'smiling'], [start, 'holdUp', 'smiling']])
    const hand = handOf(pose, hero)
    return <Shot cam={still()}>
      <BankHall id="g4s" t={f} />
      <BankFront />
      {/* the big cash stack on the counter */}
      <g transform="translate(780 900)">{Array.from({ length: 9 }, (_, k) => <rect key={k} x={-130} y={-30 - k * 26} width={260} height={30} rx={6} fill="#9BE09B" stroke={INK} strokeWidth={5} />)}
        <circle cx={0} cy={-150} r={36} fill="#7ACB7A" stroke={INK} strokeWidth={4} /></g>
      <XMark x={780} y={760} s={1.6} k={pop(f, thousands + 6, 8)} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {f > start && [0, 1, 2].map((k) => <Coin key={k} x={hand.x + 10 + k * 26} y={hand.y - 60 - k * 8} s={0.9} spin={f / 10 + k} o={pop(f, start + k * 3, 6)} />)}
      <Label x={330} y={560} text="START SMALL" k={pop(f, start, 8)} col={JARD} ink="#FFFFFF" size={56} />
      <Grade id="g4s-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  // # small, steady investments grow: you water a money tree that grows tall as the years go by
  const hero = P(260, FL - 4, H)
  const pose = act(f, [[s19, 'hold', 'smiling'], [grow, 'pointUp', 'smiling'], [time, 'celebrate', 'smiling']])
  const k = clamp01((f - small) / (time - small + 20))
  return <Shot cam={still()}>
    <SunRoom id="g4g" t={f} />
    <MoneyTree x={700} y={FL - 4} s={1.4} k={0.12 + 0.88 * k} t={f} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* one year tag that counts up as the tree grows */}
    <Label x={900} y={520} text={k < 0.34 ? 'YEAR 1' : k < 0.67 ? 'YEAR 10' : 'YEAR 20'} k={pop(f, small, 8)} col={k < 0.34 ? SKY : k < 0.67 ? TEAL : JARD} ink="#FFFFFF" size={48} />
    <Grade id="g4g-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
  </Shot>
}

// ============================================================ GOAL 5: become debt-free (s20-s23)
const G5: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), s21 = c('s21'), debtfree = c('s21:debtfree'), s22 = c('s22'), avoid = c('s22:avoid'), esp = c('s22:especially'), high = c('s22:highinterest'), credit = c('s22:credit')
  const s23 = c('s23'), helps = c('s23:helps'), wealth = c('s23:wealth'), keeps = c('s23:keeps'), trapped = c('s23:trapped')
  const shot = cut(f, [[s20, 'title'], [s21, 'free'], [esp, 'card'], [s23, 'doors']])
  if (shot === 'title') return <Shot cam={still()}><NumberCard n={5} f={f} at={s20}><Chain x0={-300} x1={300} y={60} brk={clamp01((f - s20 - 14) / 14)} /></NumberCard></Shot>
  if (shot === 'free') {
    // # the debt chain across you snaps on "debt-free" and you jump for joy (s21 is under half a second, so this shot runs on through "avoid unnecessary debt")
    const hero = P(320, FL - 4, H)
    const brk = clamp01((f - debtfree - 4) / 14)
    const pose = act(f, [[s21, 'despair', 'worried'], [debtfree + 4, 'celebrate', 'smiling']])
    return <Shot cam={still()}>
      <BankHall id="g5f" t={f} />
      <BankFront />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Chain x0={60} x1={600} y={1060} brk={brk} />
      <Sparkle x={320} y={1000} k={clamp01((f - debtfree - 6) / 16)} r={260} />
      <Label x={770} y={620} text="DEBT-FREE" k={pop(f, debtfree + 4, 8)} col={JARD} ink="#FFFFFF" size={72} />
      <Label x={770} y={760} text="NO EXTRA DEBT" k={pop(f, avoid + 4, 8)} col={RED} ink="#FFFFFF" size={44} />
      <Grade id="g5f-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'card') {
    // # at the shop till you say no to a high-interest card: scissors cut it in two on "credit card"
    const hero = P(280, FL - 4, H)
    const pose = act(f, [[s22, 'stop', 'smug'], [credit, 'crossNoA', 'smug']])
    const cutK = clamp01((f - credit - 4) / 12)
    return <Shot cam={still()}>
      <ShopStreet id="g5c" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <DebtCard x={720} y={760} s={1.6} cut={cutK} tag={pop(f, high, 8)} />
      {cutK < 1 && <Scissors x={720 + 260 - 200 * clamp01((f - credit) / 10)} y={760} s={1.1} a={30 - 30 * clamp01((f - credit) / 10)} r={180} />}
      <Label x={720} y={1120} text="NO BAD DEBT" k={pop(f, esp, 8)} col={RED} ink="#FFFFFF" size={54} />
      <Grade id="g5c-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # two doorways: borrowing that builds (a home, a degree, a rising line) vs borrowing that traps (a cage over shopping)
  const hero = P(540, FL - 4, H)
  const pose = act(f, [[s23, 'think', 'thinking'], [helps, 'point', 'smiling'], [keeps, 'crossNoA', 'worried'], [trapped + 10, 'confident', 'smiling']])
  return <Shot cam={still()}>
    <Grad2 />
    <DoorWay x={240} y={FL} kind="good" s={1.25} k={1} />
    <DoorWay x={840} y={FL} kind="trap" s={1.25} k={1} />
    <Glow id="g5d-good" x={240} y={1100} r={260} c="#C8FFD8" o={0.4 * pop(f, wealth, 10)} />
    <Check x={240} y={760} s={1.4} k={pop(f, wealth, 8)} />
    <XMark x={840} y={1100} s={1.4} k={pop(f, trapped, 8)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Label x={240} y={720 - 110} text="BUILDS WEALTH" k={pop(f, wealth, 8)} col={GREEN} ink="#FFFFFF" size={40} />
    <Label x={840} y={720 - 110} text="TRAPS YOU" k={pop(f, trapped, 8)} col={RED} ink="#FFFFFF" size={40} />
    <Grade id="g5d-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}
// # a warm hallway with wainscot panels and lamps (the two-doors shot)
const Grad2: React.FC = () => <g>
  <rect x={0} y={0} width={1080} height={FL} fill="#F2D8B8" />
  {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 180 + 10} y={0} width={160} height={FL} fill="#FFFFFF" opacity={0.08} />)}
  <rect x={0} y={1000} width={1080} height={440} fill="#C88A58" />
  {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 180 + 20} y={1030} width={140} height={380} rx={10} fill="#B8774A" stroke={INK} strokeWidth={4} />)}
  <rect x={0} y={990} width={1080} height={20} fill="#8E5634" />
  {[540].map((x) => <g key={x}><path d={`M${x} 0 V180`} stroke={INK} strokeWidth={4} /><circle cx={x} cy={210} r={36} fill={BUTTER} stroke={INK} strokeWidth={5} /><Glow id="g5d-lamp" x={x} y={220} r={260} c="#FFF2C0" o={0.4} /></g>)}
  <Floor a="#8E5634" b="#6A3A22" />
</g>

export const GOALS25A = [
  makePiece('g25-hook', 'Hero Explains (10 goals before 25) hook: your sunset bedroom; you hold up a BEFORE 25 checklist whose ten boxes tick; a birthday cake with a 25 lights up on the side table',
    { canvas: 'tall', mood: 'light', Component: GHook, beats: beat('s1', ['', 'ten', 'goals', 'turn', 'twentyfive']),
      scenes: [S('s1', 'bedroom checklist', ['bedroom', 'dusk window', 'string lights', 'posters', 'bed', 'checklist', 'birthday cake'])], sfx: [] }),
  makePiece('g25-g1', 'Goal 1: NUMBER 1 card with the jar; at your desk you feed coins into an emergency-fund jar as six month sheets fan out; six months of essentials get COVERED; on a rainy street with a broken-down car you stay calm under an umbrella with your full jar',
    { canvas: 'tall', mood: 'light', Component: G1, beats: [...beat('s2', ['']), ...beat('s3', ['', 'sixmonth', 'fund']), ...beat('s4', ['', 'cover', 'essential', 'living', 'expenses']), ...beat('s5', ['', 'net', 'panic', 'life', 'difficult'])],
      scenes: [S('s2', 'number one', ['light rays', 'NUMBER 1', 'jar']), S('s3', 'build the fund', ['home desk', 'window', 'pinboard', 'jar', 'coins', 'month sheets']), S('s4', 'six months covered', ['sun room', 'month sheets', 'jar', 'bills']), S('s5', 'safety net', ['rainy street', 'broken car', 'umbrella', 'jar', 'street lamp'])], sfx: [] }),
  makePiece('g25-g2', 'Goal 2: NUMBER 2 card with a calculator; in the study your laptop builds a budget dashboard; EARN / SPEND / SAVE cards pop in the kitchen; at a café your phone logs expenses and turns into a budget; on the high street a pile of unused stuff gets a red X',
    { canvas: 'tall', mood: 'light', Component: G2, beats: [...beat('s6', ['']), ...beat('s7', ['', 'master', 'finances']), ...beat('s8', ['', 'earn', 'spend', 'save', 'month']), ...beat('s9', ['', 'track', 'budget', 'stop', 'wasting', 'things', 'improve'])],
      scenes: [S('s6', 'number two', ['light rays', 'NUMBER 2', 'calculator']), S('s7', 'master your money', ['study', 'bookshelves', 'desk', 'laptop dashboard']), S('s8', 'earn spend save', ['kitchen', 'earn card', 'spend card', 'save card']), S('s9', 'track and budget', ['cafe', 'phone', 'expense list', 'budget chart']), S('s9:stop', 'stop wasting', ['shop street', 'boxes', 'gym card', 'red X'])], sfx: [] }),
  makePiece('g25-g3', 'Goal 3: NUMBER 3 card with two pipes filling a wallet; at a cowork desk a job pipe and a side-income pipe fill your wallet; with one source the pipe cracks and it empties; at a café four ways to earn pop up; many pipes fill a big jar',
    { canvas: 'tall', mood: 'light', Component: G3, beats: [...beat('s10', ['']), ...beat('s11', ['', 'two', 'streams']), ...beat('s12', ['', 'depend', 'one', 'source']), ...beat('s13', ['', 'freelancing', 'online', 'digital', 'monetize', 'skill']), ...beat('s14', ['', 'ways', 'opportunities'])],
      scenes: [S('s10', 'number three', ['light rays', 'NUMBER 3', 'pipes', 'wallet']), S('s11', 'two streams', ['cowork', 'city window', 'lamps', 'pipes', 'desk', 'wallet']), S('s12', 'one source', ['cowork', 'cracked pipe', 'wallet']), S('s13', 'ways to earn', ['cafe', 'laptop', 'freelancing', 'online store', 'digital product', 'skill']), S('s14', 'more ways', ['cowork', 'many pipes', 'big jar'])], sfx: [] }),
  makePiece('g25-g4', 'Goal 4: NUMBER 4 card with a rising chart; ten coins on a table, one in ten flies into an investing app; in the study four books light up (stocks, ETFs, index funds, compound); at the bank a cash mountain gets an X and three coins are enough; you water a money tree that grows over the years',
    { canvas: 'tall', mood: 'light', Component: G4, beats: [...beat('s15', ['']), ...beat('s16', ['', 'investing', 'ten', 'income']), ...beat('s17', ['', 'stocks', 'etfs', 'index', 'compound']), ...beat('s18', ['', 'thousands', 'start']), ...beat('s19', ['', 'small', 'grow', 'time'])],
      scenes: [S('s15', 'number four', ['light rays', 'NUMBER 4', 'chart']), S('s16', 'ten percent', ['sun room', 'table', 'ten coins', 'phone app']), S('s17', 'learn the basics', ['study', 'bookshelves', 'four books']), S('s18', 'start small', ['bank', 'cash stack', 'red X', 'coins']), S('s19', 'grow over time', ['sun room', 'money tree', 'years'])], sfx: [] }),
  makePiece('g25-g5', 'Goal 5: NUMBER 5 card with a chain snapping; at the bank the chain across you snaps (DEBT-FREE); at the shop scissors cut a high-interest card; in a hallway a doorway that builds wealth gets a tick and a doorway that traps you gets an X',
    { canvas: 'tall', mood: 'light', Component: G5, beats: [...beat('s20', ['']), ...beat('s21', ['', 'debtfree']), ...beat('s22', ['', 'avoid', 'especially', 'highinterest', 'credit']), ...beat('s23', ['', 'helps', 'wealth', 'keeps', 'trapped'])],
      scenes: [S('s20', 'number five', ['light rays', 'NUMBER 5', 'chain']), S('s21', 'chain snaps', ['bank', 'counter', 'chain', 'sparkle']), S('s22:especially', 'cut the card', ['shop street', 'credit card', 'interest tag', 'scissors']), S('s23', 'two kinds of borrowing', ['hallway', 'good doorway', 'trap doorway', 'lamp'])], sfx: [] }),
]
