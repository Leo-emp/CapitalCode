// ============================================================
// HERO EXPLAINS "Never Broke Before Payday": every scene after the hook (s2-s18). The hook lives in hp.tsx.
// Each sentence (and each phrase inside the long ones) gets its own shot (rule: new shot per phrase), and every line
// is acted out literally (Visuals Follow Script). Running idea: BLUE lockbox = second checking (bills),
// GREEN jar = high-yield savings, YELLOW wallet = spending money.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf, type At } from '../story/kit'
import { Apartment, FloorLamp, Calendar, Coin, Bill, Wallet, BillsBox, SavingsJar, CoffeeTable, Glow, BB, RED, INK, GREEN, BLUEBOX, JARD } from './props'
import { FL, VetDesk, TitleCard, BankHall, BankFront, BankCard, HomeDesk, DeskTop, BillCard, Calculator, Phone, ShopStreet, ShopBag, SunRoom, CoinFlow, VetClinic, Dog, VetBill, NoCard, Kitchen, KitchenTable, WeekEnvelope, Cafe, Coffee, Study, NumBadge, Arrow, Plant, type BillKind } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
// # a springy pop (overshoots a little, then settles)
const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }
const H = 1.45 // # hero size in the step scenes (feet on FL, above the caption band)
// # an object flying on a little arc from (x0,y0) to (x1,y1) between frames a and a+d
const fly = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, lift = 120) => {
  const t = easeInOut(clamp01((f - a) / d))
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t) - Math.sin(t * Math.PI) * lift, t }
}
// # a label pill (2-3 words max: pictures, not text)
const Label: React.FC<{ x: number; y: number; text: string; k: number; col?: string; ink?: string; size?: number }> = ({ x, y, text, k, col = '#FFFFFF', ink = INK, size = 60 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * k})`} opacity={k}>
    <rect x={-(text.length * size * 0.24 + 36)} y={-size * 0.62} width={text.length * size * 0.48 + 72} height={size * 1.12} rx={size * 0.5} fill={col} stroke={INK} strokeWidth={7} />
    <text y={size * 0.3} textAnchor="middle" fill={ink} style={BB(size, 2)}>{text}</text>
  </g>
)
// # a green check mark (k 0..1 pops it)
const Check: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={40} fill={GREEN} stroke={INK} strokeWidth={6} />
    <path d="M-18 0 L-4 16 L20 -14" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

// ============================================================ STEP ONE: open a second checking account (s2-s3)
const PdStep1: React.FC<PieceProps> = ({ f, c }) => {
  const s2 = c('s2'), s3 = c('s3'), open = c('s3:open'), second = c('s3:second'), acct = c('s3:account')
  if (cut(f, [[s2, 'title'], [s3, 'bank']]) === 'title') return <Shot cam={still()}>
    <TitleCard id="t1" t={f} k={pop(f, s2, 8)} label="STEP ONE" bg={['#6AB4F4', '#1F5FB8']}><BillsBox id="t1b" x={0} y={170} s={1.5 * spring(f, s2 + 3)} /></TitleCard>
  </Shot>
  // # a bank branch: the teller slides a NEW blue card across the counter on "second"; you take it and hold it up
  const hero = P(300, FL - 4, H), teller = P(790, 1390, 1.2)
  const pose = act(f, [[s3, 'talk', 'smiling'], [second - 4, 'receive', 'smiling'], [acct + 8, 'holdUp', 'smiling']])
  const tpose = act(f, [[s3, 'talk', 'smiling'], [open, 'offer', 'smiling'], [second + 16, 'idle', 'smiling']])
  const hh = handOf(pose, hero), th = handOf(tpose, teller, true)
  const k = clamp01((f - second) / 14)
  const card = k < 1 ? { x: lerp(th.x - 40, hh.x + 20, easeInOut(k)), y: lerp(th.y, hh.y - 30, easeInOut(k)) - Math.sin(k * Math.PI) * 60 } : { x: hh.x + 20, y: hh.y - 30 }
  return <Shot cam={still()}>
    <BankHall id="bk" t={f} />
    <Cast who="trustee" pose={tpose} at={teller} f={f} flip shadow={false} />
    <BankFront />
    {/* the teller's screen on the counter: a new account being made */}
    <rect x={540} y={760} width={170} height={130} rx={10} fill="#2A2A3A" stroke={INK} strokeWidth={6} />
    <rect x={554} y={774} width={142} height={100} rx={4} fill="#DDF0FF" />
    <rect x={570} y={790} width={70} height={44} rx={6} fill={BLUEBOX} opacity={pop(f, open, 8)} />
    <rect x={570} y={846} width={110} height={10} rx={5} fill="#9AB0C8" />
    <rect x={610} y={890} width={30} height={14} fill="#2A2A3A" />
    <Plant x={990} y={FL} s={0.8} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <BankCard x={card.x} y={card.y} s={0.62 + 0.3 * pop(f, acct + 8, 10)} r={-8} o={pop(f, open, 6)} />
    <Glow id="bk-card" x={card.x} y={card.y} r={160} c="#BFE4FF" o={0.5 * pop(f, second + 10, 10)} />
    <Label x={600} y={400} text="SECOND CHECKING" k={pop(f, second, 8)} col={BLUEBOX} ink="#FFFFFF" size={64} />
    <Grade id="bk-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ STEP ONE: on payday, add up the bills, move that amount (s4)
const PdBills: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), payday = c('s4:payday'), add = c('s4:add'), bills = c('s4:bills'), month = c('s4:month')
  const rent = c('s4:rent'), phone = c('s4:phone'), net = c('s4:internet'), car = c('s4:car'), move = c('s4:move'), exactly = c('s4:exactly'), second = c('s4:second')
  const shot = cut(f, [[s4, 'pay'], [add, 'add'], [move, 'move']])
  if (shot === 'pay') {
    // # payday: your paycheck lands on your phone (a big phone card beside you, like the refs' proof cards)
    const hero = P(300, FL - 4, H)
    const pose = act(f, [[s4, 'idle', 'neutral'], [payday, 'point', 'smiling']])
    const k = pop(f, payday, 10), dy = (1 - k) * -60
    return <Shot cam={still()}>
      <HomeDesk id="hd" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Phone x={760} y={820} s={1.35 * (0.85 + 0.15 * pop(f, s4, 8))} r={6}>
        <rect x={0} y={0} width={200} height={380} fill="#F2FBF4" />
        <g opacity={k} transform={`translate(0 ${dy})`}>
          <rect x={10} y={30} width={180} height={110} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <rect x={22} y={44} width={40} height={40} rx={10} fill={GREEN} />
          <text x={72} y={76} fill={INK} style={BB(36)}>PAYDAY</text>
          <text x={22} y={124} fill={GREEN} style={BB(34)}>PAYCHECK IN</text>
        </g>
        {[0, 1, 2].map((i) => <Coin key={i} x={50 + i * 50} y={270 - Math.sin(clamp01((f - payday - 4 - i * 3) / 14) * Math.PI) * 70} s={0.9} spin={(f + i * 5) / 18} o={pop(f, payday + 4 + i * 3, 4)} />)}
      </Phone>
      <Glow id="hd-ph" x={760} y={820} r={300} c="#D8FFE0" o={0.35 * k} />
      <Grade id="hd-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'add') {
    // # add up the month's bills: each bill pops up from the pile on its word, the calculator totals them
    const hero = P(250, FL - 4, H)
    const pose = act(f, [[add, 'countA', 'thinking', 'countB', 18], [rent, 'point', 'neutral'], [car + 10, 'think', 'thinking']])
    const list: [BillKind, number, number][] = [['rent', rent, 470], ['phone', phone, 640], ['internet', net, 810], ['car', car, 980]]
    return <Shot cam={still()}>
      <HomeDesk id="hd2" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <DeskTop x={600} y={1090} w={980} />
      {/* the pile of envelopes on the desk (shows on "bills") */}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={430 + i * 6} y={1052 - i * 9} width={150} height={44} rx={6} fill={['#FFFFFF', '#FFF4E2', '#FFFFFF', '#F4F0FF'][i]} stroke={INK} strokeWidth={4} opacity={pop(f, bills - 6, 6)} transform={`rotate(${i % 2 ? 3 : -3} 500 1060)`} />)}
      {list.map(([kind, at, x], i) => {
        const p = fly(f, at - 2, 12, 500, 1040, x, 820, 80)
        return <BillCard key={kind} kind={kind} x={p.x} y={p.y} s={0.3 + 0.62 * p.t} r={i % 2 ? 4 : -4} o={pop(f, at - 2, 4)} />
      })}
      <Calculator x={860} y={1000} s={0.85} on={span(f, month, month + 16)} />
      <Grade id="hd2-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  // # move exactly that amount: the bill money flies from your wallet into the BLUE lockbox (your second checking account)
  const hero = P(250, FL - 4, H)
  const pose = act(f, [[move, 'present', 'smiling'], [second, 'point', 'smiling']])
  const boxX = 840, wallX = 470
  return <Shot cam={still()}>
    <HomeDesk id="hd3" t={f} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <DeskTop x={600} y={1090} w={980} />
    <Wallet x={wallX} y={1020} s={1.05} cash={1 - 0.6 * span(f, move, second)} />
    <BillsBox id="hd3b" x={boxX} y={1090} s={0.95} shut={0} fill={span(f, move + 6, second + 6)} />
    {[0, 1, 2, 3, 4].map((i) => {
      const at = move + 4 + i * 7, p = fly(f, at, 16, wallX, 950, boxX, 900, 200)
      return p.t > 0 && p.t < 1 ? <Bill key={i} x={p.x} y={p.y} s={1.1} r={-20 + p.t * 40} /> : null
    })}
    {/* the bills you added up, small above: this exact amount is what moves */}
    {(['rent', 'phone', 'internet', 'car'] as BillKind[]).map((kind, i) => <BillCard key={kind} kind={kind} x={580 + i * 125} y={560} s={0.55} r={i % 2 ? 4 : -4} o={1 - span(f, exactly + 10, exactly + 20)} />)}
    <Label x={760} y={560} text="SAME AMOUNT" k={pop(f, exactly + 14, 8)} col={BLUEBOX} ink="#FFFFFF" />
    <Glow id="hd3-bx" x={boxX} y={980} r={240} c="#BFE4FF" o={0.5 * pop(f, second, 10)} />
    <Grade id="hd3-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
  </Shot>
}

// ============================================================ bill money set aside for the month, no matter what you spend (s5)
const PdSet: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), set = c('s5:set'), whole = c('s5:whole'), no = c('s5:no'), spend = c('s5:spend')
  if (cut(f, [[s5, 'lock'], [no, 'street']]) === 'lock') {
    // # the lockbox shuts and locks; the whole month on the calendar lights up: covered
    const hero = P(250, FL - 4, H)
    const pose = act(f, [[s5, 'present', 'smiling'], [whole, 'thumbsUp', 'smiling']])
    return <Shot cam={still()}>
      <HomeDesk id="hd4" t={f} />
      <Calendar x={790} y={250} s={0.9} crossed={0} circle={31} glowDays={pop(f, whole, 14)} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <DeskTop x={600} y={1090} w={980} />
      <BillsBox id="hd4b" x={720} y={1090} s={1.25} fill={1} shut={easeOut(span(f, set, set + 12))} />
      <Glow id="hd4-g1" x={720} y={950} r={300} c="#BFE4FF" o={0.45 * pop(f, set + 10, 10)} />
      <Grade id="hd4-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  // # out shopping with bags: the bill money stays locked away (the lockbox in a thought bubble)
  const x = lerp(170, 400, easeInOut(span(f, no, spend + 24)))
  const hero = P(x, FL - 4, H)
  const pose = act(f, [[no, 'hold', 'smiling'], [spend + 24, 'confident', 'smiling']])
  const hh = handOf(pose, hero)
  const walkerPose = act(f, [[no, 'walkA', 'smiling', 'walkB', 14]])
  return <Shot cam={still()}>
    <ShopStreet id="st" t={f} />
    <Cast who="roomie" pose={walkerPose} at={P(980 - (f - no) * 1.6, FL - 40, 1.1)} f={f} flip />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <ShopBag x={hh.x + 10} y={hh.y + 20} s={1.05} c="#E8443A" r={-4} />
    <ShopBag x={hh.x - 60} y={hh.y + 34} s={0.9} c="#FFC23A" r={4} />
    {/* thought bubble: your bill money, still locked */}
    <g opacity={pop(f, no + 6, 10)}>
      <circle cx={x + 150} cy={700} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <circle cx={x + 200} cy={630} r={22} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <ellipse cx={x + 330} cy={440} rx={200} ry={170} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <Glow id="st-bg" x={x + 330} y={440} r={160} c="#BFE4FF" o={0.3 + 0.15 * Math.sin((f - no) / 6)} />
      <BillsBox id="st-b" x={x + 330} y={530} s={0.85} shut={1} />
    </g>
    <Grade id="st-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
  </Shot>
}

// ============================================================ STEP TWO: open a high-yield savings account (s6-s7)
const PdStep2: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), s7 = c('s7'), hy = c('s7:highyield'), savings = c('s7:savings'), acct = c('s7:account')
  if (cut(f, [[s6, 'title'], [s7, 'room']]) === 'title') return <Shot cam={still()}>
    <TitleCard id="t2" t={f} k={pop(f, s6, 8)} label="STEP TWO" bg={['#6ADCA8', '#1E9A5E']}><SavingsJar id="t2j" x={0} y={200} s={1.4 * spring(f, s6 + 3)} grow={pop(f, s6 + 8, 12)} coins={0.5} /></TitleCard>
  </Shot>
  // # sunny living room: you open the savings account on your phone; the GREEN jar appears beside you
  const hero = P(290, FL - 4, H)
  const pose = act(f, [[s7, 'point', 'smiling'], [acct + 4, 'thumbsUp', 'smiling']])
  const tap = f >= acct
  return <Shot cam={still()}>
    <SunRoom id="sr" t={f} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Phone x={760} y={760} s={1.4} r={5}>
      <rect x={0} y={0} width={200} height={110} fill={JARD} />
      <text x={100} y={50} textAnchor="middle" fill="#FFFFFF" style={BB(34)} opacity={pop(f, hy, 6)}>HIGH-YIELD</text>
      <text x={100} y={88} textAnchor="middle" fill="#FFFFFF" style={BB(34)} opacity={pop(f, savings, 6)}>SAVINGS</text>
      <SavingsJar id="sr-pj" x={100} y={285} s={0.6} grow={0} coins={0.3} />
      <rect x={20} y={302} width={160} height={52} rx={26} fill={tap ? GREEN : '#FFFFFF'} stroke={GREEN} strokeWidth={4} />
      <text x={100} y={338} textAnchor="middle" fill={tap ? '#FFFFFF' : GREEN} style={BB(30)}>{tap ? 'OPENED' : 'OPEN ACCOUNT'}</text>
    </Phone>
    <Check x={910} y={430} s={1.2} k={pop(f, acct + 6, 8)} />
    <Grade id="sr-g" tint="#FFF0C8" tintO={0.05} vig={0.25} />
  </Shot>
}

// ============================================================ automatic transfer every payday, even fifty dollars (s8)
const PdAuto: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), auto = c('s8:automatic'), transfer = c('s8:transfer'), moves = c('s8:moves'), every = c('s8:every'), payday = c('s8:payday')
  const even = c('s8:even'), fifty = c('s8:fifty')
  if (cut(f, [[s8, 'set'], [moves, 'flow']]) === 'set') {
    // # the phone: an AUTO TRANSFER switch flips ON, wallet -> jar
    const hero = P(250, FL - 4, H)
    const pose = act(f, [[s8, 'point', 'neutral'], [transfer, 'point', 'smiling']])
    const on = easeOut(span(f, auto + 4, auto + 12))
    return <Shot cam={still()}>
      <SunRoom id="sr2" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Phone x={720} y={780} s={1.55} r={-4}>
        <rect x={0} y={0} width={200} height={380} fill="#F4FBF7" />
        <text x={100} y={60} textAnchor="middle" fill={INK} style={BB(34)}>AUTO TRANSFER</text>
        <rect x={50} y={90} width={100} height={52} rx={26} fill={on > 0.5 ? GREEN : '#C8CCD4'} stroke={INK} strokeWidth={3} />
        <circle cx={76 + on * 48} cy={116} r={21} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        <g opacity={pop(f, transfer, 8)}>
          <rect x={12} y={180} width={176} height={110} rx={12} fill="#FFFFFF" stroke="#D0D8D4" strokeWidth={3} />
          <Wallet x={50} y={240} s={0.28} cash={0.6} />
          <path d="M84 236 H122 M110 224 L124 236 L110 248" stroke={GREEN} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <SavingsJar id="sr2-pj" x={155} y={275} s={0.3} coins={0.4} />
        </g>
      </Phone>
      <Grade id="sr2-g" tint="#FFF0C8" tintO={0.05} vig={0.25} />
    </Shot>
  }
  // # money moves from your wallet into the jar by itself, every payday; the last one is just a fifty-dollar bill
  const hero = P(250, FL - 4, H)
  const pose = act(f, [[moves, 'offer', 'smiling'], [even, 'idle', 'smiling'], [fifty + 6, 'thumbsUp', 'smiling']])
  const hh = handOf(pose, hero)
  const drop = fly(f, fifty - 4, 18, 640, 420, 800, 1190, -40)
  const coins = 0.3 + 0.4 * span(f, moves, even) + 0.2 * clamp01((f - fifty - 14) / 6)
  const flowO = f < even ? pop(f, moves, 6) : 1 - pop(f, even, 6)
  return <Shot cam={still()}>
    <SunRoom id="sr3" t={f} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Wallet x={hh.x + 40} y={hh.y - 20} s={0.9} cash={0.8} o={1 - pop(f, even, 8)} />
    <SavingsJar id="sr3-j" x={800} y={1430} s={1.15} grow={1} coins={coins} />
    {flowO > 0 && <CoinFlow x0={hh.x + 60} y0={hh.y - 80} x1={800} y1={1180} p={((f - moves) / 30) % 1} n={4} o={flowO} lift={260} />}
    {/* every payday: three paydays tick by */}
    {[0, 1, 2].map((i) => <g key={i} opacity={pop(f, every + i * 6, 6) * (1 - pop(f, even, 6))} transform={`translate(${380 + i * 210} 330)`}>
      <rect x={-85} y={-60} width={170} height={120} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <rect x={-85} y={-60} width={170} height={36} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
      <text y={40} textAnchor="middle" fill={RED} style={BB(44)}>PAYDAY</text>
      <Check x={70} y={-60} s={0.6} k={pop(f, payday + i * 6, 6)} />
    </g>)}
    {f >= fifty - 4 && drop.t < 1 && <Bill x={drop.x} y={drop.y} s={2.2} r={-10 + drop.t * 30} v="$50" />}
    <Label x={600} y={330} text="EVEN $50" k={pop(f, fifty, 8)} col={GREEN} ink="#FFFFFF" size={72} />
    <Grade id="sr3-g" tint="#FFF0C8" tintO={0.05} vig={0.25} />
  </Shot>
}

// ============================================================ surprise bill before payday: use this, not a credit card (s9)
const PdVet: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), surprise = c('s9:surprise'), bill = c('s9:bill'), use = c('s9:use'), not = c('s9:not'), credit = c('s9:credit')
  const hero = P(250, FL - 4, H), vet = P(830, 1390, 1.2)
  const pose = act(f, [[s9, 'idle', 'neutral'], [bill, 'shock', 'shocked'], [use - 4, 'offer', 'smiling'], [not, 'crossNoA', 'smug']])
  const vpose = act(f, [[s9, 'talk', 'smiling'], [surprise - 4, 'offer', 'neutral'], [bill + 16, 'idle', 'neutral']])
  const hh = handOf(pose, hero), vh = handOf(vpose, vet, true)
  // # the bill: from the vet's hand up to a big card over the wall; when paid it gets a green PAID stamp, then slides aside
  const b = fly(f, surprise, 14, vh.x, vh.y, 560, 560, 60)
  const aside = easeInOut(span(f, not - 4, not + 8))
  const paid = pop(f, use + 16, 6)
  const holdingJar = f >= use - 4 && f < not - 2
  return <Shot cam={still()}>
    <VetClinic id="vc" t={f} />
    <Cast who="parent" pose={vpose} at={vet} f={f} flip shadow={false} />
    <VetDesk />
    <Dog x={520} y={FL} s={0.85} t={f} cone />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {holdingJar && <SavingsJar id="vc-j" x={hh.x + 50} y={hh.y + 70} s={0.6 * spring(f, use - 4)} grow={1} coins={0.7 - 0.3 * span(f, use, use + 16)} />}
    <g transform={`translate(${lerp(b.x, 300, aside)} ${lerp(b.y, 300, aside)}) scale(${lerp(Math.max(0.2, 1.25 * b.t), 0.6, aside)})`} opacity={pop(f, surprise, 4)}>
      <VetBill x={0} y={0} />
      {paid > 0 && <g transform={`rotate(-14) scale(${0.6 + 0.4 * paid})`} opacity={paid}><rect x={-110} y={-44} width={220} height={88} rx={12} fill="#FFFFFFCC" stroke={GREEN} strokeWidth={10} /><text y={26} textAnchor="middle" fill={GREEN} style={BB(80, 4)}>PAID</text></g>}
    </g>
    {f >= use && f < not && <CoinFlow x0={hh.x + 20} y0={hh.y - 100} x1={560} y1={640} p={((f - use) / 20) % 1} n={3} lift={140} />}
    <NoCard x={720} y={560} s={1.1 * spring(f, not + 2)} o={pop(f, not + 2, 6)} no={span(f, credit, credit + 16)} />
    <Grade id="vc-g" tint="#FFF0D8" tintO={0.04} vig={0.25} />
  </Shot>
}

// ============================================================ STEP THREE: give yourself a weekly allowance (s10-s11)
const PdStep3: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), s11 = c('s11'), weekly = c('s11:weekly'), allowance = c('s11:allowance')
  if (cut(f, [[s10, 'title'], [s11, 'kitchen']]) === 'title') return <Shot cam={still()}>
    <TitleCard id="t3" t={f} k={pop(f, s10, 8)} label="STEP THREE" bg={['#FFD36A', '#E89A1A']}><Wallet x={0} y={60} s={2.1 * spring(f, s10 + 3)} cash={0.8} /></TitleCard>
  </Shot>
  // # kitchen table: four WEEK envelopes deal out in front of you
  const hero = P(540, FL - 4, H)
  const pose = act(f, [[s11, 'present', 'smiling'], [allowance, 'countA', 'smiling', 'countB', 16]])
  return <Shot cam={still()}>
    <Kitchen id="kt" t={f} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <KitchenTable x={540} y={1180} w={1000} />
    {[0, 1, 2, 3].map((i) => {
      const p = fly(f, weekly - 4 + i * 5, 12, 540, 1000, 200 + i * 227, 1140, 120)
      return <WeekEnvelope key={i} n={i + 1} x={p.x} y={p.y} s={0.9 + 0.1 * p.t} o={pop(f, weekly - 4 + i * 5, 4)} r={i % 2 ? 3 : -3} />
    })}
    <Grade id="kt-g" tint="#FFE2B0" tintO={0.04} vig={0.25} />
  </Shot>
}

// ============================================================ what's left is spending money; split by the weeks; spend only that (s12-s13)
const PdLeft: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), left = c('s12:left'), spending = c('s12:spending'), s13 = c('s13'), weeks = c('s13:weeks'), payday = c('s13:payday')
  const spend = c('s13:spend'), each = c('s13:each')
  const shot = cut(f, [[s12, 'left'], [s13, 'divide'], [spend, 'cafe']])
  if (shot === 'left') {
    // # bills box (locked) and savings jar are done; the cash that is left slides into your YELLOW wallet
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s12, 'present', 'smiling'], [spending, 'point', 'smiling']])
    const into = fly(f, spending - 2, 14, 760, 1110, 900, 1080, 120)
    return <Shot cam={still()}>
      <Kitchen id="kt2" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <KitchenTable x={540} y={1180} w={1000} />
      <BillsBox id="kt2b" x={170} y={1180} s={0.7} shut={1} />
      <SavingsJar id="kt2j" x={350} y={1180} s={0.7} grow={1} coins={0.7} />
      <Check x={170} y={1000} s={0.8} k={pop(f, s12, 8)} /><Check x={350} y={910} s={0.8} k={pop(f, s12 + 4, 8)} />
      {into.t < 1 && <g transform={`translate(${into.x} ${into.y})`}>{[0, 1, 2].map((i) => <Bill key={i} x={i * 8 - 10} y={-i * 14} s={1.1} r={-6 + i * 5} />)}</g>}
      <Glow id="kt2-c" x={760} y={1080} r={180} c="#FFF2B0" o={0.5 * pop(f, left, 8) * (1 - pop(f, spending + 10, 8))} />
      <Wallet x={910} y={1110} s={1.1 * spring(f, spending + 10)} o={pop(f, spending + 8, 4)} cash={0.4 + 0.6 * pop(f, spending + 10, 8)} />
      <Grade id="kt2-g" tint="#FFE2B0" tintO={0.04} vig={0.25} />
    </Shot>
  }
  if (shot === 'divide') {
    // # the wallet's cash splits into the four WEEK envelopes, up to the next payday
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s13, 'explain', 'thinking'], [weeks, 'countA', 'smiling', 'countB', 14]])
    return <Shot cam={still()}>
      <Kitchen id="kt3" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <KitchenTable x={540} y={1180} w={1000} />
      <Wallet x={540} y={1010} s={1.0} cash={1 - span(f, s13, payday)} o={1 - pop(f, payday + 6, 8)} />
      {[0, 1, 2, 3].map((i) => {
        const at = weeks - 6 + i * 6, p = fly(f, at, 12, 540, 960, 150 + i * 200, 1080, 100)
        return <g key={i}>
          <WeekEnvelope n={i + 1} x={150 + i * 200} y={1140} s={0.85} cash={pop(f, at + 12, 6)} />
          {p.t > 0 && p.t < 1 && <Bill x={p.x} y={p.y} s={0.9} r={p.t * 20} />}
        </g>
      })}
      <g opacity={pop(f, payday, 8)} transform="translate(960 1140)">
        <rect x={-75} y={-50} width={150} height={100} rx={12} fill={RED} stroke={INK} strokeWidth={6} />
        <text y={16} textAnchor="middle" fill="#FFFFFF" style={BB(42)}>PAYDAY</text>
      </g>
      <Grade id="kt3-g" tint="#FFE2B0" tintO={0.04} vig={0.25} />
    </Shot>
  }
  // # a happy week: a coffee at the café, paid from this week's envelope
  const hero = P(330, FL - 4, H)
  const pose = act(f, [[spend, 'offer', 'smiling'], [each, 'hold', 'smiling']])
  const hh = handOf(pose, hero)
  const bpose = act(f, [[spend, 'receive', 'smiling'], [each - 6, 'offer', 'smiling']])
  return <Shot cam={still()}>
    <Cafe id="cf" t={f} />
    <Cast who="roomie" pose={bpose} at={P(830, FL - 4, 1.35)} f={f} flip />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {f < each ? <WeekEnvelope n={1} x={hh.x + 30} y={hh.y - 20} s={0.8} cash={0.6} hi={1} /> : <Coffee x={hh.x + 20} y={hh.y - 30} s={1.1} t={f} />}
    {f < each && <Coffee x={680} y={940} s={1} t={f} />}
    <Grade id="cf-g" tint="#FFC88A" tintO={0.06} vig={0.3} />
  </Shot>
}

// ============================================================ the most important part: bills and savings first, then spend (s14-s16)
const PdOrder: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), important = c('s14:important'), s15 = c('s15'), bills = c('s15:bills'), savings = c('s15:savings'), first = c('s15:first')
  const then = c('s15:then'), spend = c('s15:spend'), s16 = c('s16'), way = c('s16:way')
  if (cut(f, [[s14, 'point'], [s15, 'row']]) === 'point') {
    const hero = P(540, FL - 4, 1.6)
    const pose = act(f, [[s14, 'pointUp', 'smiling'], [important, 'pointUp', 'smug']])
    return <Shot cam={still()}>
      <Study id="sd" t={f} />
      <Glow id="sd-spot" x={540} y={700} r={420} c="#FFF2C0" o={0.35 + 0.2 * pop(f, important, 8)} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="sd-g" tint="#FFD08A" tintO={0.05} vig={0.4} />
    </Shot>
  }
  // # the three containers in order (1 bills, 2 savings, 3 spending) with arrows; then spending-first gets a big red X
  const hero = P(970, FL - 4, 1.3)
  const pose = act(f, [[s15, 'present', 'smiling'], [s16, 'crossNoA', 'neutral', 'crossNoB', 12]])
  const swap = easeInOut(span(f, s16, s16 + 14))
  const slot = (n: number) => 290 + n * 250
  const bx = lerp(slot(0), slot(1), swap), jx = lerp(slot(1), slot(2), swap), wx = lerp(slot(2), slot(0), swap)
  const wrong = pop(f, way, 8)
  return <Shot cam={still()}>
    <Study id="sd2" t={f} />
    <BillsBox id="sd2b" x={bx} y={1100} s={0.8 * spring(f, bills - 2)} o={pop(f, bills - 2, 6)} shut={1} />
    <SavingsJar id="sd2j" x={jx} y={1100} s={0.8 * spring(f, savings - 2)} o={pop(f, savings - 2, 6)} grow={1} coins={0.6} />
    <Wallet x={wx} y={1040} s={1.05 * spring(f, spend - 2)} o={pop(f, spend - 2, 6)} cash={0.6} />
    {f < s16 && <>
      <NumBadge x={slot(0)} y={760} n="1" k={spring(f, bills)} col="#BFE4FF" />
      <NumBadge x={slot(1)} y={760} n="2" k={spring(f, savings)} col="#C8F2DC" />
      <NumBadge x={slot(2)} y={760} n="3" k={spring(f, spend)} col="#FFE8A8" />
      <Arrow x0={slot(0) + 60} x1={slot(1) - 70} y={760} p={span(f, first, first + 10)} />
      <Arrow x0={slot(1) + 60} x1={slot(2) - 70} y={760} p={span(f, then, then + 10)} />
    </>}
    {/* the wrong way round: spending first */}
    {wrong > 0 && <g opacity={wrong}>
      <path d="M200 760 L820 1180 M820 760 L200 1180" stroke={RED} strokeWidth={36} strokeLinecap="round" />
      <path d="M200 760 L820 1180 M820 760 L200 1180" stroke="#FF8A80" strokeWidth={12} strokeLinecap="round" />
    </g>}
    <Cast who="hero" pose={pose} at={hero} f={f} flip />
    <Grade id="sd2-g" tint="#FFD08A" tintO={0.05} vig={0.4} />
  </Shot>
}

// ============================================================ ending: the last week before payday, money still in the wallet (s17-s18)
const PdEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), stillW = c('s17:still'), money = c('s17:money'), last = c('s17:last'), payday = c('s17:payday'), s18 = c('s18')
  const hero = P(330, 1560, 1.55)
  const pose = act(f, [[s17, 'hold', 'smiling'], [s18, 'waveA', 'smiling', 'waveB', 14]])
  const hh = handOf(pose, hero)
  const holding = f < s18
  return <Shot cam={still()}>
    {/* # the hook's apartment, now in the morning; lifted 110 px like the hook so the feet clear the caption band */}
    <g transform="translate(0 -110)">
      <Apartment id="pe" t={f} morning={1} />
      <Calendar x={770} y={270} s={1.05} crossed={25} circle={30} pulse={pop(f, payday, 8) * (0.5 + 0.5 * Math.sin((f - payday) / 4))} glowDays={pop(f, last, 10)} />
      <FloorLamp id="pe-l" x={110} y={1470} on={0} />
      <CoffeeTable x={745} y={1480} w={440} />
      <BillsBox id="pe-bb" x={615} y={1274} s={0.66} shut={1} />
      <SavingsJar id="pe-sj" x={765} y={1274} s={0.66} grow={1} coins={0.8} />
      {!holding && <Wallet x={895} y={1238} s={0.62} cash={0.9} />}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {holding && <Wallet x={hh.x + 40} y={hh.y - 30} s={0.95} open={0.5 + 0.5 * pop(f, stillW - 6, 10)} cash={pop(f, money, 8)} />}
      {holding && <Glow id="pe-w" x={hh.x + 60} y={hh.y - 80} r={200} c="#FFF6C8" o={0.5 * pop(f, money, 8)} />}
    </g>
    <Grade id="pe-g" tint="#FFF0C8" tintO={0.04} vig={0.25} />
  </Shot>
}

export const STEPSPAYDAY = [
  makePiece('pd-step1', 'Hero Explains (payday) step one: STEP ONE title card with the blue lockbox; a bank branch where the teller hands you a new blue card (second checking account)',
    { canvas: 'tall', mood: 'light', Component: PdStep1, beats: [...beat('s2', ['']), ...beat('s3', ['', 'open', 'second', 'account'])],
      scenes: [S('s2', 'step one title', ['light rays', 'confetti dots', 'STEP ONE', 'blue lockbox']), S('s3', 'bank branch', ['bank', 'teller', 'counter', 'new blue card', 'screen'])], sfx: [] }),
  makePiece('pd-bills', 'Hero Explains (payday): your paycheck lands on your phone; at your desk the rent/phone/internet/car bills pop up and a calculator totals them; that amount flies from your wallet into the blue lockbox',
    { canvas: 'tall', mood: 'light', Component: PdBills, beats: [...beat('s4', ['', 'payday', 'add', 'bills', 'rent', 'phone', 'internet', 'car', 'move', 'exactly', 'second'])],
      scenes: [S('s4', 'payday', ['home desk room', 'window', 'pinboard', 'phone', 'paycheck', 'coins']), S('s4:add', 'add up the bills', ['desk', 'rent', 'phone', 'internet', 'car', 'calculator']), S('s4:move', 'move the amount', ['wallet', 'bills flying', 'blue lockbox'])], sfx: [] }),
  makePiece('pd-set', 'Hero Explains (payday): the blue lockbox shuts and locks while the whole month lights up; then you shop on a high street with bags while the lockbox stays locked in a thought bubble',
    { canvas: 'tall', mood: 'light', Component: PdSet, beats: [...beat('s5', ['', 'set', 'whole', 'no', 'spend'])],
      scenes: [S('s5', 'bill money locked', ['home desk room', 'desk', 'lockbox', 'calendar']), S('s5:no', 'no matter what you spend', ['shop street', 'bags', 'thought bubble'])], sfx: [] }),
  makePiece('pd-step2', 'Hero Explains (payday) step two: STEP TWO title card with the green jar; sunny living room, you open a high-yield savings account on your phone',
    { canvas: 'tall', mood: 'light', Component: PdStep2, beats: [...beat('s6', ['']), ...beat('s7', ['', 'highyield', 'savings', 'account'])],
      scenes: [S('s6', 'step two title', ['light rays', 'confetti dots', 'STEP TWO', 'green jar']), S('s7', 'open savings', ['living room', 'phone', 'jar'])], sfx: [] }),
  makePiece('pd-auto', 'Hero Explains (payday): an AUTO TRANSFER switch flips on; coins flow from your wallet into the jar on each payday; a fifty-dollar bill drops in',
    { canvas: 'tall', mood: 'light', Component: PdAuto, beats: [...beat('s8', ['', 'automatic', 'transfer', 'moves', 'every', 'payday', 'even', 'fifty'])],
      scenes: [S('s8', 'auto transfer', ['living room', 'sofa', 'window', 'phone', 'switch']), S('s8:moves', 'money moves', ['wallet', 'coins', 'jar', 'paydays', '$50 bill'])], sfx: [] }),
  makePiece('pd-vet', 'Hero Explains (payday): at a pet clinic the vet hands you a surprise bill; you pay it from your savings jar (PAID) and a credit card gets a red no',
    { canvas: 'tall', mood: 'light', Component: PdVet, beats: [...beat('s9', ['', 'surprise', 'bill', 'use', 'not', 'credit'])],
      scenes: [S('s9', 'surprise vet bill', ['pet clinic', 'vet', 'dog', 'bill', 'jar', 'credit card'])], sfx: [] }),
  makePiece('pd-step3', 'Hero Explains (payday) step three: STEP THREE title card with the yellow wallet; kitchen table with four WEEK envelopes',
    { canvas: 'tall', mood: 'light', Component: PdStep3, beats: [...beat('s10', ['']), ...beat('s11', ['', 'weekly', 'allowance'])],
      scenes: [S('s10', 'step three title', ['light rays', 'confetti dots', 'STEP THREE', 'yellow wallet']), S('s11', 'weekly allowance', ['kitchen', 'table', 'week envelopes'])], sfx: [] }),
  makePiece('pd-left', "Hero Explains (payday): the leftover cash goes into your yellow wallet; it splits into four WEEK envelopes up to payday; you buy a coffee from this week's envelope",
    { canvas: 'tall', mood: 'light', Component: PdLeft, beats: [...beat('s12', ['', 'left', 'spending']), ...beat('s13', ['', 'weeks', 'payday', 'spend', 'each'])],
      scenes: [S('s12', 'what is left', ['kitchen', 'lockbox', 'jar', 'wallet']), S('s13', 'divide by weeks', ['kitchen', 'table', 'wallet', 'week envelopes', 'payday tag']), S('s13:spend', 'spend that much', ['cafe', 'barista', 'coffee'])], sfx: [] }),
  makePiece('pd-order', 'Hero Explains (payday): you point up in a spotlight; the three containers line up 1-2-3 with arrows (bills, savings, spending); then spending-first gets a big red X',
    { canvas: 'tall', mood: 'light', Component: PdOrder, beats: [...beat('s14', ['', 'important']), ...beat('s15', ['', 'bills', 'savings', 'first', 'then', 'spend']), ...beat('s16', ['', 'way'])],
      scenes: [S('s14', 'most important part', ['study', 'bookshelves', 'spotlight']), S('s15', 'the order', ['shelf', 'lockbox', 'jar', 'wallet', 'arrows']), S('s16', 'not the other way', ['study', 'shelf', 'containers swapped', 'red X'])], sfx: [] }),
  makePiece('pd-end', 'Hero Explains (payday) ending: the same apartment in the morning, last week before payday, your wallet still has money; you wave',
    { canvas: 'tall', mood: 'light', Component: PdEnd, beats: [...beat('s17', ['', 'still', 'money', 'last', 'payday']), ...beat('s18', [''])],
      scenes: [S('s17', 'money in the last week', ['apartment morning', 'calendar', 'wallet with cash', 'containers']), S('s18', 'wave', ['apartment morning', 'coffee table', 'containers', 'wave'])], sfx: [] }),
]
