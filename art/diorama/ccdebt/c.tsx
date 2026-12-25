// ============================================================
// "Pay Off Credit Card Debt Fast": STEP FOUR (s14–s17, sunny home office), THE MOST IMPORTANT PART (s18–s19,
// stage + race track: $300 a month vs minimum only) and THE WAY OUT (s20–s23, sunny living room, the chain opens).
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf, type At } from '../story/kit'
import { INK, CORAL, CORAL2, BLUE0, BLUE1, GOLD, GOLD2, STEEL, CYAN, MINT, MINT2, RED, GREEN, LILAC, SUN, CREAM, PEACH, PEACH2, SKY, BB, IN, Glow, pop, spring, tw, fly, money, Card, Chain, Cuff, Phone, HoldHand, Pill, Check, Cross, Burst, Sparkles, Coin, CoinStream, StepCard, Shadow, Confetti, EJar, PaperBill, Snail, YearPad } from './kit'
import { FL, OfficeMorning, Stage, Track, LivingSun, SideTable } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const H = 1.42

// # autopay screen drawn inside a Phone (screen coords 0..300 × 0..560)
const AutopayScreen: React.FC<{ f: number; amtK: number; onK: number; months: number; to?: 'card' | 'save' }> = ({ f, amtK, onK, months, to = 'card' }) => {
  const shown = Math.round(lerp(40, 300, amtK) / 10) * 10
  return <g>
    <rect x={0} y={0} width={300} height={70} fill={to === 'card' ? BLUE0 : MINT2} />
    <text x={20} y={46} fill="#FFFFFF" style={IN(26, 800)}>{to === 'card' ? 'Card payment' : 'Savings'}</text>
    <text x={150} y={130} textAnchor="middle" fill="#8A93A8" style={IN(18, 700)}>Fixed amount</text>
    {/* amount wheel */}
    <rect x={40} y={146} width={220} height={96} rx={18} fill="#EEF1F6" stroke={amtK >= 1 ? GREEN : '#C9D2E2'} strokeWidth={4} />
    <text x={150} y={214} textAnchor="middle" fill={INK} style={BB(76, 1)}>${shown}</text>
    {/* autopay toggle */}
    <text x={24} y={300} fill={INK} style={IN(22, 800)}>Autopay</text>
    <rect x={186} y={272} width={90} height={46} rx={23} fill={onK > 0.5 ? GREEN : '#C9D2E2'} />
    <circle cx={lerp(209, 253, onK)} cy={295} r={19} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    {/* every month: 12 dots tick */}
    <text x={24} y={370} fill={INK} style={IN(20, 800)}>Every month</text>
    {Array.from({ length: 12 }, (_, i) => <g key={i}><circle cx={36 + (i % 6) * 46} cy={410 + Math.floor(i / 6) * 50} r={18} fill={i < months ? GREEN : '#E6EAF2'} />{i < months && <path d={`M${28 + (i % 6) * 46} ${410 + Math.floor(i / 6) * 50} l6 6 l10 -10`} stroke="#FFFFFF" strokeWidth={4} fill="none" />}</g>)}
    <rect x={30} y={500} width={240} height={44} rx={22} fill={INK} /><text x={150} y={530} textAnchor="middle" fill="#FFFFFF" style={IN(18, 800)}>{onK > 0.5 ? 'Autopay is ON' : 'Turn on'}</text>
  </g>
}

// ============================================================ STEP FOUR (s14–s17)
const DdStep4: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), s15 = c('s15'), s16 = c('s16'), s17 = c('s17')
  const which = cut(f, [[s14, 'title'], [s15, 'bill'], [s16, 'auto'], [s17, 'count']])
  if (which === 'title') return <Shot cam={still()}>
    <StepCard id="t4" t={f - s14} k={pop(f, s14, 8)} word="FOUR" n="4" neon={MINT2} wall={['#12363A', '#1A4A4E']}>
      <g transform={`rotate(${Math.sin((f - s14) / 8) * 5})`}>
        <rect x={-110} y={-200} width={220} height={400} rx={36} fill="#23243A" stroke={INK} strokeWidth={10} />
        <rect x={-92} y={-178} width={184} height={356} rx={22} fill="#F6F8FC" />
        <text y={-90} textAnchor="middle" fill={INK} style={BB(44, 2)}>AUTOPAY</text>
        <text y={20} textAnchor="middle" fill={BLUE1} style={BB(96)}>$300</text>
        <circle cy={110} r={46 * spring(f, s14 + 8)} fill={GREEN} stroke={INK} strokeWidth={7} />
      </g>
    </StepCard>
    <Grade id="t4g" tint="#6BFFC8" tintO={0.03} vig={0.4} />
  </Shot>

  if (which === 'bill') {
    // # "Pay it like a bill": a corkboard of this month's bills; the coral card's bill slaps into the row next to rent
    const bill = c('s15:bill')
    const hero = P(830, FL, H)
    const pose = act(f, [[s15, 'present', 'smiling'], [bill - 6, 'holdUp', 'smug'], [bill + 6, 'thumbsUp', 'smiling']])
    const hand = handOf(pose, hero, true)
    const p = fly(f, bill - 6, 8, hand.x, hand.y - 60, 760, 560, 60)
    const bills: [string, string, string][] = [['RENT', '$1,200', BLUE0], ['PHONE', '$60', LILAC], ['POWER', '$90', GOLD2], ['WIFI', '$50', MINT2]]
    return <Shot cam={still()}>
      <OfficeMorning id="bl" t={f} />
      {/* corkboard */}
      <g>
        <rect x={60} y={260} width={900} height={620} rx={18} fill="#000" opacity={0.18} transform="translate(8 10)" />
        <rect x={60} y={260} width={900} height={620} rx={18} fill="#D9AE78" stroke={WOODFRAME} strokeWidth={22} />
        {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={90 + ((k * 97) % 860)} cy={290 + ((k * 61) % 560)} r={3} fill="#B48A58" />)}
        <text x={510} y={330} textAnchor="middle" fill={INK} style={BB(54, 6)}>THIS MONTH'S BILLS</text>
        {bills.map(([t, a, col], i) => <PaperBill key={t} x={180 + (i % 2) * 230} y={500 + Math.floor(i / 2) * 0} s={0.62} r={[-3, 4, -2, 3][i]} title={t} amt={a} col={col} />)}
        {bills.slice(2).map(([t, a, col], i) => <PaperBill key={t} x={180 + i * 230} y={740} s={0.62} r={[2, -4][i]} title={t} amt={a} col={col} />)}
        {[180, 410, 180, 410].map((px, i) => <circle key={i} cx={px} cy={i < 2 ? 418 : 658} r={11} fill={[CORAL, GOLD, MINT2, LILAC][i]} stroke={INK} strokeWidth={3} />)}
      </g>
      <Cast who="hero" pose={pose} at={hero} f={f} flip />
      {/* the card's bill: flies from your hand and slaps onto the board */}
      <g transform={`translate(${f < bill + 2 ? p.x : 760} ${f < bill + 2 ? p.y : 600})`}>
        <PaperBill x={0} y={0} s={f < bill + 2 ? 0.5 : 0.82} r={f < bill + 2 ? -20 : -4} title="CARD" amt="$300" col={CORAL} />
        {f >= bill + 2 && <circle cx={0} cy={-100} r={13} fill={RED} stroke={INK} strokeWidth={3} />}
      </g>
      <Burst x={760} y={600} r={170} k={(f - bill - 2) / 12} c="#FFFFFF" />
      <Pill x={760} y={950} text="EVERY MONTH" k={pop(f, bill + 8, 8)} bg={CORAL} ink="#FFFFFF" size={50} r={-3} />
      {/* desk in front */}
      <rect x={-20} y={1220} width={560} height={40} rx={10} fill="#E8D4B8" stroke={INK} strokeWidth={7} />
      {[20, 470].map((lx) => <rect key={lx} x={lx} y={1258} width={24} height={184} fill="#C9B090" stroke={INK} strokeWidth={5} />)}
      <g transform="translate(160 1220)"><rect x={-60} y={-70} width={120} height={70} rx={8} fill="#2A2C44" stroke={INK} strokeWidth={5} /><rect x={-50} y={-62} width={100} height={52} fill={SKY} /></g>
      <g transform="translate(380 1220)"><rect x={-40} y={-80} width={80} height={80} rx={14} fill={CORAL} stroke={INK} strokeWidth={5} />{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -90 q-8 -26 0 -50`} stroke="#FFFFFF" strokeWidth={5} opacity={0.5} fill="none" />)}</g>
      <Grade id="bl-g" tint="#FFE07A" tintO={0.05} vig={0.3} />
    </Shot>
  }

  if (which === 'auto') {
    // # "Pick a fixed amount and set up an automatic payment for it every month": your phone; the amount wheel spins
    // # to $300, the Autopay switch flips ON, the 12 month dots tick one after another
    const fixed = c('s16:fixed'), auto = c('s16:automatic'), every = c('s16:every'), month = c('s16:month')
    const amtK = clamp01((f - fixed) / 14), onK = tw(f, auto + 4, 6), months = Math.min(12, Math.max(0, Math.floor((f - every + 2) / 2)))
    return <Shot cam={still()}>
      <OfficeMorning id="au" t={f} />
      <rect x={0} y={0} width={1080} height={1920} fill="#FFF6E0" opacity={0.35} />
      <HoldHand x={600} y={1330} s={1.35} r={3} />
      <Phone id="au1" x={540} y={830} s={1.45} r={3} glow={0.2}>
        <AutopayScreen f={f} amtK={amtK} onK={onK} months={months} />
      </Phone>
      <path d="M318 1000 q-40 40 -30 120 q10 40 50 30 q20 -30 10 -150z" fill="#22356E" stroke={INK} strokeWidth={7} />
      <Burst x={720} y={1020} r={110} k={(f - auto - 6) / 12} c={GREEN} />
      <Sparkles x={200} y={200} w={680} h={1100} t={f} n={8} c={GOLD} o={pop(f, month, 8)} />
      <Grade id="au-g" tint="#FFE07A" tintO={0.04} vig={0.3} />
    </Shot>
  }

  // # "Six thousand dollars at three hundred a month is gone in under two years": a big scoreboard counts the balance
  // # down while 21 month lights fill; the coral card on the desk shrinks with it; on "gone" it pops; you cheer
  const thousand = c('s17:thousand'), three = c('s17:three'), gone = c('s17:gone'), under = c('s17:under')
  const k = clamp01((f - thousand) / Math.max(1, gone - thousand))
  const months = Math.min(21, Math.floor(k * 21 + (f >= gone ? 1 : 0)))
  const balance = f >= gone ? 0 : 6000 * (1 - k) + 0
  const hero = P(230, FL, H)
  const pose = act(f, [[s17, 'point', 'thinking'], [three, 'pointUp', 'smiling'], [gone, 'fistPump', 'smiling'], [under + 6, 'celebrate', 'smiling']])
  return <Shot cam={still()}>
    <OfficeMorning id="ct" t={f} />
    {/* scoreboard */}
    <g transform="translate(600 230)">
      <rect x={-380} y={0} width={760} height={640} rx={26} fill="#000" opacity={0.2} transform="translate(8 10)" />
      <rect x={-380} y={0} width={760} height={640} rx={26} fill="#232540" stroke={INK} strokeWidth={10} />
      <text x={0} y={80} textAnchor="middle" fill={CYAN} style={BB(54, 8)}>CARD BALANCE</text>
      <rect x={-320} y={110} width={640} height={200} rx={18} fill="#111326" stroke="#3A3E66" strokeWidth={5} />
      <text x={0} y={262} textAnchor="middle" fill={f >= gone ? GREEN : CORAL} style={BB(170, 4)}>{money(balance)}</text>
      <text x={0} y={378} textAnchor="middle" fill="#FFFFFF" style={BB(42, 4)}>$300 A MONTH</text>
      {Array.from({ length: 21 }, (_, i) => <circle key={i} cx={-300 + (i % 11) * 60} cy={440 + Math.floor(i / 11) * 64} r={22} fill={i < months ? GOLD : '#3A3E66'} stroke={INK} strokeWidth={3} />)}
      <text x={0} y={610} textAnchor="middle" fill="#FFFFFF" opacity={0.8} style={BB(40, 4)}>{months} MONTHS</text>
    </g>
    {/* desk with the shrinking coral card */}
    <rect x={460} y={1180} width={640} height={40} rx={10} fill="#E8D4B8" stroke={INK} strokeWidth={7} />
    {[500, 1040].map((lx) => <rect key={lx} x={lx} y={1218} width={24} height={224} fill="#C9B090" stroke={INK} strokeWidth={5} />)}
    {f < gone + 4 && <Card x={790} y={1180 - 120 * 0.5 * (1 - k * 0.6)} s={0.5 * (1 - k * 0.6)} mood={k > 0.5 ? 'scared' : 'grump'} t={f} />}
    <Burst x={790} y={1120} r={130} k={(f - gone - 2) / 14} c={GOLD} n={12} />
    {f >= gone && <Sparkles x={680} y={980} w={220} h={180} t={f} n={6} c={GOLD} />}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Pill x={600} y={960} text="UNDER 2 YEARS" k={pop(f, under, 8)} bg={GREEN} ink="#FFFFFF" size={66} r={-3} />
    <Confetti t={f - gone} n={30} o={pop(f, gone, 6)} />
    <Grade id="ct-g" tint="#FFE07A" tintO={0.05} vig={0.3} />
  </Shot>
}
const WOODFRAME = '#8E5A34'

// ============================================================ MOST IMPORTANT PART (s18–s19)
const DdMin: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), s19 = c('s19')
  if (f < s19) {
    // # "Here's the most important part": the curtains swing open, you step into a single spotlight, finger up
    const imp = c('s18:important')
    const open = tw(f, s18, 18)
    const hero = P(540, 1430, 1.5)
    const pose = act(f, [[s18, 'idle', 'neutral'], [imp, 'pointUp', 'smug']])
    return <Shot cam={still()}>
      <Stage id="sg" t={f} open={open} />
      <Cast who="hero" pose={pose} at={hero} f={f} o={open} />
      {/* the stage front so your feet stand on the boards */}
      <Burst x={540} y={480} r={160} k={(f - imp) / 16} c={GOLD} n={12} />
      <Grade id="sg-g" tint="#FFE3A0" tintO={0.04} vig={0.55} />
    </Shot>
  }
  // # "Paying only the minimum on that same six thousand dollars can take about twenty years, and cost nearly ten
  // # thousand dollars in interest": a race. Top lane: the $300-a-month way already crossed the finish line (trophy).
  // # Bottom lane: a snail wearing the coral card as its shell, "MINIMUM ONLY", inches along; the YEAR pad above it
  // # tears to 2046; behind it an interest pile of coins grows to $9,933.
  const min = c('s19:minimum'), six = c('s19:six'), take = c('s19:take'), twenty = c('s19:twenty'), cost = c('s19:cost'), ten = c('s19:ten'), intr = c('s19:interest')
  const crawl = clamp01((f - s19) / ((intr + 20) - s19))
  const yr = 2026 + Math.min(20, Math.max(0, (f - twenty + 2) / 1.6))
  const pileK = clamp01((f - cost) / Math.max(1, intr - cost))
  const interest = 9933 * pileK
  const snailX = lerp(150, 420, crawl)
  return <Shot cam={still()}>
    <Track id="tr" t={f} />
    {/* finish line on the right of both lanes */}
    {Array.from({ length: 14 }, (_, r) => [0, 1].map((cI) => <rect key={`${r}${cI}`} x={960 + cI * 30} y={950 + r * 36} width={30} height={36} fill={(r + cI) % 2 ? INK : '#FFFFFF'} />))}
    {/* top lane: $300 a month, done (trophy + check) */}
    <g>
      <rect x={30} y={970} width={330} height={70} rx={14} fill={BLUE0} stroke={INK} strokeWidth={5} />
      <text x={195} y={1020} textAnchor="middle" fill="#FFFFFF" style={BB(44, 2)}>$300 A MONTH</text>
      <g transform="translate(860 1120)"><path d="M-50 -110 H50 V-60 Q50 -10 0 -6 Q-50 -10 -50 -60Z" fill={GOLD} stroke={INK} strokeWidth={6} /><path d="M-50 -96 q-40 0 -34 30 q6 24 34 24 M50 -96 q40 0 34 30 q-6 24 -34 24" fill="none" stroke={INK} strokeWidth={6} /><rect x={-10} y={-8} width={20} height={30} fill={GOLD2} stroke={INK} strokeWidth={4} /><rect x={-40} y={20} width={80} height={24} rx={6} fill={GOLD2} stroke={INK} strokeWidth={5} /></g>
      <text x={860} y={1170} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={BB(40, 2)}>UNDER 2 YEARS</text>
    </g>
    {/* bottom lane: minimum only */}
    <rect x={30} y={1166} width={330} height={62} rx={14} fill={CORAL} stroke={INK} strokeWidth={5} opacity={pop(f, min, 8)} />
    <text x={195} y={1212} textAnchor="middle" fill="#FFFFFF" style={BB(42, 2)} opacity={pop(f, min, 8)}>MINIMUM ONLY</text>
    {/* interest pile behind the snail */}
    {Array.from({ length: Math.round(pileK * 22) }, (_, i) => <Coin key={i} x={snailX - 170 - (i % 6) * 26 + Math.floor(i / 6) * 13} y={1410 - Math.floor(i / 6) * 22} s={0.6} spin={0} />)}
    <g opacity={pop(f, cost, 8)} transform={`translate(330 560) scale(1.5)`}><rect x={-150} y={-46} width={300} height={92} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><text y={-6} textAnchor="middle" fill="#8A93A8" style={BB(30, 2)}>INTEREST</text><text y={36} textAnchor="middle" fill={CORAL2} style={BB(52, 1)}>{money(interest)}</text></g>
    <Snail x={snailX} y={1440} s={0.95} t={f} />
    {/* the balance on its shell */}
    <g transform={`translate(${snailX - 10} 1346)`} opacity={pop(f, six, 8)}><rect x={-80} y={-24} width={160} height={48} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fill={CORAL2} style={BB(40, 1)}>$6,000</text></g>
    {/* YEAR pad on a post above the bottom lane */}
    <rect x={655} y={760} width={14} height={500} fill={STEEL} stroke={INK} strokeWidth={4} />
    <YearPad x={662} y={560} s={0.85} year={f < twenty ? 2026 : yr} />
    <Pill x={662} y={500} text="20 YEARS" k={pop(f, c('s19:years'), 8)} bg={CORAL} ink="#FFFFFF" size={54} r={-4} />
    <Grade id="tr-g" tint="#FFB27A" tintO={0.05} vig={0.35} />
  </Shot>
}

// ============================================================ THE WAY OUT (s20–s23), sunny living room
const DdEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), keep = c('s20:keep'), s21 = c('s21'), s22 = c('s22'), s23 = c('s23')
  const which = cut(f, [[s20, 'paid'], [keep, 'send'], [s21, 'surprise'], [s22, 'free'], [s23, 'cta']])
  const paid = c('s20:paid'), but = c('s20:but'), sav = c('s20:savings'), emer = c('s20:emergencies')
  const surp = c('s21:surprise'), billW = c('s21:bill'), you = c('s21:you'), use = c('s21:use'), again = c('s21:again')
  const out = c('s22:out'), debt = c('s22:debt')
  const heroX = 380
  // # jar fill grows while you send money to it; the surprise bill takes a scoop out
  const jar = clamp01((f - but) / 70) * 0.85 - (f >= you ? clamp01((f - you) / 16) * 0.25 : 0)
  const unlocked = f >= out
  let pose
  if (which === 'paid') pose = act(f, [[s20, 'idle', 'smiling'], [paid, 'celebrate', 'smiling']])
  else if (which === 'send') pose = act(f, [[keep, 'phone', 'smiling'], [but, 'phone', 'smug']])
  else if (which === 'surprise') pose = act(f, [[s21, 'idle', 'neutral'], [surp, 'shock', 'shocked'], [you, 'offer', 'smiling'], [use, 'crossNoA', 'smug', 'crossNoB', 8]])
  else if (which === 'free') pose = act(f, [[s22, 'reachDown', 'thinking'], [out, 'jump', 'smiling'], [debt, 'celebrate', 'smiling']])
  else pose = act(f, [[s23, 'waveA', 'smiling', 'waveB', 10]])
  const jumpY = which === 'free' && f >= out ? -Math.abs(Math.sin((f - out) / 9)) * 70 * Math.max(0, 1 - (f - out) / 60) : 0
  const hero = P(heroX, FL + jumpY, H)
  const hand = handOf(pose, hero)
  const ankle = { x: heroX + 22, y: FL - 36 }
  const cardX = 640, cardY = 1236 - 120 * 0.55
  const cardAway = unlocked ? tw(f, out + 6, 20) : 0
  return <Shot cam={still()}>
    <LivingSun id="lv" t={f} />
    <SideTable x={760} w={420} />
    {/* the emergency jar on the table (appears when you start saving) */}
    <EJar id="lvj" x={880} y={1236} s={0.68 * (f < keep ? 0 : spring(f, keep, 12))} fill={Math.max(0, jar)} t={f} o={f < keep ? 0 : 1} />
    {/* the coral card on the table: $0, PAID OFF stamp; later it slides away */}
    {cardAway < 1 && <Card x={cardX - cardAway * 500} y={cardY} s={0.55} r={-cardAway * 30} mood={which === 'surprise' && f >= use ? 'sad' : f >= paid ? 'sad' : 'grump'} t={f} bal={money(f < paid ? 300 : 0)} o={1 - cardAway} />}
    {f >= paid && cardAway < 1 && <g transform={`translate(${cardX - cardAway * 500} ${cardY + 6}) rotate(-14) scale(${spring(f, paid + 2, 8)})`} opacity={1 - cardAway}><rect x={-120} y={-34} width={240} height={68} rx={10} fill="none" stroke={GREEN} strokeWidth={8} /><text y={18} textAnchor="middle" fill={GREEN} style={BB(52, 3)}>PAID OFF</text></g>}
    {/* the chain: still on your ankle until "out" */}
    {!unlocked && <Chain x0={ankle.x} y0={ankle.y} x1={cardX - 70} y1={cardY + 30} slack={0.55} />}
    {unlocked && <Chain x0={ankle.x + 40} y0={FL - 6} x1={ankle.x + 260 - cardAway * 120} y1={FL - 6} slack={0} o={1 - cardAway} />}
    {/* send: autopay coins from your phone → card (before "but") → the jar (from "but") */}
    {which === 'send' && <>
      <CoinStream x0={hand.x + 30} y0={hand.y - 40} x1={f < but ? cardX : 880} y1={f < but ? cardY - 40 : 1000} t={f} n={7} lift={220} speed={18} />
      <Pill x={540} y={330} text="$300 A MONTH" k={pop(f, keep + 8, 8)} bg={BLUE0} ink="#FFFFFF" size={56} />
      <Pill x={880} y={880} text="FOR EMERGENCIES" k={pop(f, emer, 8)} bg={MINT2} ink="#FFFFFF" size={46} r={-3} />
    </>}
    {/* surprise bill crashes in through the window; you pay it from the jar */}
    {which === 'surprise' && (() => {
      const p = fly(f, surp - 4, 12, 1200, 300, 640, 760, 120)
      const pay = fly(f, you, 14, 880, 1000, 640, 800, 160)
      return <g>
        {f >= surp - 4 && <g><PaperBill x={p.x} y={p.y} s={0.9} r={(1 - p.t) * 40 - 6} title="CAR REPAIR" amt="$600" col={RED} /><Burst x={800} y={500} r={160} k={(f - surp - 4) / 12} c="#FFFFFF" /></g>}
        {f >= you && f < you + 16 && <Coin x={pay.x} y={pay.y} s={1.1} spin={f / 6} />}
        {f >= you + 12 && <g transform={`translate(640 820) rotate(-12) scale(${spring(f, you + 12, 8)})`}><rect x={-110} y={-36} width={220} height={72} rx={10} fill="none" stroke={GREEN} strokeWidth={8} /><text y={18} textAnchor="middle" fill={GREEN} style={BB(56, 3)}>PAID</text></g>}
        <Cross x={cardX + 40} y={cardY - 150} s={0.9} k={pop(f, again, 8)} />
      </g>
    })()}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* phone in your hand while sending */}
    {which === 'send' && <g transform={`translate(${hand.x + 10} ${hand.y - 30}) rotate(-8) scale(0.3)`}><rect x={-110} y={-200} width={220} height={400} rx={34} fill="#23243A" stroke={INK} strokeWidth={12} /><rect x={-92} y={-180} width={184} height={360} rx={20} fill={f < but ? BLUE0 : MINT2} /><text y={20} textAnchor="middle" fill="#FFFFFF" style={BB(90)}>$300</text></g>}
    {/* the ankle cuff: opens on "out" and drops */}
    {!unlocked ? <Cuff x={ankle.x} y={ankle.y} s={0.9} /> : <g transform={`translate(${ankle.x + 60} ${Math.min(FL - 10, ankle.y + (f - out) * 4)}) rotate(${Math.min(90, (f - out) * 8)})`}><Cuff x={0} y={0} s={0.9} open={1} /></g>}
    {which === 'free' && <><Burst x={ankle.x} y={ankle.y} r={120} k={(f - out) / 14} c={GOLD} n={12} /><Confetti t={f - debt} n={44} o={pop(f, debt, 6)} /></>}
    {which === 'cta' && <><Confetti t={f - s23 + 60} n={30} o={0.8} /><Sparkles x={560} y={160} w={460} h={820} t={f} n={10} c="#FFFFFF" /></>}
    <Pill x={540} y={300} text="DEBT FREE" k={which === 'free' ? pop(f, debt, 8) : which === 'cta' ? 1 : 0} bg={GREEN} ink="#FFFFFF" size={80} r={-3} />
    <Grade id="lv-g" tint="#FFE07A" tintO={0.05} vig={0.25} />
  </Shot>
}

export const CCDEBT_C = [
  makePiece('dd-step4', 'Step four: neon STEP FOUR; a sunny home office corkboard of monthly bills and the card bill slaps on beside rent; phone autopay: amount wheel to $300, switch ON, 12 months tick; scoreboard counts $6,000 to $0 as 21 month lights fill, UNDER 2 YEARS',
    { canvas: 'tall', mood: 'light', Component: DdStep4,
      beats: [...beat('s14', ['']), ...beat('s15', ['', 'bill']), ...beat('s16', ['', 'fixed', 'automatic', 'every', 'month']), ...beat('s17', ['', 'thousand', 'three', 'gone', 'under'])],
      scenes: [S('s14', 'step four card', ['neon sign', 'brick wall', 'wooden ledge', 'plant', 'speaker', 'autopay phone']), S('s15', 'pay it like a bill', ['office', 'window', 'corkboard', 'bills', 'card bill', 'desk']), S('s16', 'autopay', ['phone', 'amount', 'toggle', 'months']), S('s17', 'gone in under two years', ['scoreboard', 'month lights', 'desk', 'shrinking card', 'confetti'])],
      sfx: [['s14', 'riser', 0.3], ['s15:bill', 'thump', 0.4], ['s16:automatic', 'click', 0.45], ['s17:gone', 'chime', 0.4]] }),
  makePiece('dd-min', 'Most important part: theatre curtains open on you in a spotlight; then a race at sunset: the $300-a-month lane already has a trophy, while a snail with the coral card as its shell crawls the MINIMUM ONLY lane, the YEAR pad tears to 2046 and an interest pile grows to $9,933',
    { canvas: 'tall', mood: 'light', Component: DdMin,
      beats: [...beat('s18', ['', 'important']), ...beat('s19', ['', 'minimum', 'six', 'take', 'twenty', 'years', 'cost', 'ten', 'interest'])],
      scenes: [S('s18', 'most important part', ['stage', 'curtains', 'spotlight']), S('s19', 'minimum only race', ['track', 'stands', 'sunset', 'finish line', 'trophy', 'snail', 'year pad', 'interest coins'])],
      sfx: [['s18:important', 'riser', 0.3], ['s19:twenty', 'flutter', 0.3], ['s19:interest', 'thud', 0.35]] }),
  makePiece('dd-end', 'The way out: sunny living room; the card on the table shows $0 and PAID OFF; your $300 autopay swings from the card into a green EMERGENCY jar; a CAR REPAIR bill crashes in and you pay it from the jar, not the card; the ankle cuff opens, the chain drops, DEBT FREE; you wave',
    { canvas: 'tall', mood: 'light', Component: DdEnd,
      beats: [...beat('s20', ['', 'paid', 'keep', 'but', 'savings', 'emergencies']), ...beat('s21', ['', 'surprise', 'bill', 'you', 'use', 'again']), ...beat('s22', ['', 'out', 'debt']), ...beat('s23', [''])],
      scenes: [S('s20', 'paid off', ['living room', 'sunny window', 'sofa', 'side table', 'card', 'chain']), S('s20:keep', 'send to savings', ['phone', 'coins', 'emergency jar']), S('s21', 'surprise bill', ['car repair bill', 'jar', 'card']), S('s22', 'free', ['cuff opening', 'chain', 'confetti']), S('s23', 'wave', ['living room', 'sun', 'confetti'])],
      sfx: [['s20:paid', 'thump', 0.4], ['s20:but', 'coin', 0.35], ['s21:surprise', 'crack', 0.35], ['s21:you', 'cash', 0.35], ['s22:out', 'click', 0.45], ['s22:debt', 'chime', 0.45]] }),
]
