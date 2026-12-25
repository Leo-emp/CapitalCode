// ============================================================
// "10 Money Habits That Keep You Broke" (2026-12-19) — habit 3 (lifestyle inflation), 4 (no emergency fund),
// 5 (credit cards without a plan). Every set fully dressed (owner bar 2026-12-19).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, handOf, type At } from '../story/kit'
import { NumberCard, beat, S } from './habitsA'
import { Weight, Chain } from './hook'
import { INK, GOLD, GOLD_D, RED, GREEN, BB, pop, spring, Shadow, Label, Coin, Cash, Phone, BalanceScreen, Wallet, Car, Piggy, Jar, BillPaper, CreditCard, Sparkle, arc } from './props'

const P = (x: number, y: number, s = 1.3): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })

// ------------------------------------------------------------ shared room shell: wall gradient, skirting, wood floor to 1920
export const Room: React.FC<{ id: string; wall: [string, string]; floor: [string, string]; floorY?: number; children?: React.ReactNode }> = ({ id, wall, floor, floorY = 1300, children }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient>
      <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floor[0]} /><stop offset="1" stopColor={floor[1]} /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={floorY} fill={`url(#${id}-w)`} />
    {children}
    <rect x={0} y={floorY - 24} width={1080} height={24} fill="#FFFFFF" opacity={0.5} />
    <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill={`url(#${id}-f)`} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 140 - 40} ${floorY} L${i * 140 - 200} 1920`} stroke="#000" strokeWidth={3} opacity={0.12} />)}
    {[floorY + 120, floorY + 300].map((y) => <path key={y} d={`M0 ${y} L1080 ${y}`} stroke="#000" strokeWidth={2} opacity={0.08} />)}
  </g>
)
export const Window: React.FC<{ x: number; y: number; w: number; h: number; sky: [string, string]; id: string; night?: boolean; f?: number }> = ({ x, y, w, h, sky, id, night, f = 0 }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} stroke="#FFFFFF" strokeWidth={14} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={x + 10 + i * (w - 20) / 8} y={y + h - 40 - ((i * 37) % 90)} width={(w - 20) / 8 - 4} height={40 + ((i * 37) % 90)} fill={night ? '#1A2238' : '#C8A888'} opacity={0.9} />)}
    {night && Array.from({ length: 14 }, (_, i) => <rect key={`l${i}`} x={x + 16 + (i * 43) % (w - 30)} y={y + h - 30 - (i * 19) % 70} width={5} height={6} fill="#FFD36B" opacity={0.6 + 0.4 * ((i * 7) % 3) / 2} />)}
    <path d={`M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h / 2} L${x + w} ${y + h / 2}`} stroke="#FFFFFF" strokeWidth={8} />
  </g>
)
export const Sofa: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#4A7AB0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={230} />
    <rect x={-220} y={-200} width={440} height={130} rx={40} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-240} y={-110} width={480} height={90} rx={30} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-250} y={-160} width={70} height={150} rx={30} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={180} y={-160} width={70} height={150} rx={30} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M0 -196 L0 -110" stroke={INK} strokeWidth={4} opacity={0.4} />
    <rect x={-150} y={-180} width={90} height={60} rx={18} fill="#F2C14E" stroke={INK} strokeWidth={4} transform="rotate(-8 -105 -150)" />
    {[-200, 200].map((lx) => <rect key={lx} x={lx - 10} y={-20} width={20} height={22} fill="#5A3420" />)}
  </g>
)
export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={2} rx={60} />
    <path d="M-44 0 L44 0 L54 -90 L-54 -90 Z" fill="#E8E4DC" stroke={INK} strokeWidth={5} />
    {[-50, -24, 0, 24, 50].map((a, i) => <ellipse key={a} cx={a * 1.4} cy={-170 - (i % 2) * 40} rx={34} ry={70} transform={`rotate(${a * 0.6} ${a * 1.4} ${-170})`} fill={i % 2 ? '#3D9058' : '#4FA86A'} stroke={INK} strokeWidth={4} />)}
  </g>
)

// ============================================================ HABIT 3: lifestyle inflation
// # A (s11–s12): your living room — the furniture puffs up like balloons ("inflation"); two glass gauges on the wall,
// # INCOME and SPENDING, rise together · B (s13 → "car"): the office — your boss hands you a raise, your cracked phone
// # becomes a shiny new one · C ("car" → end): outside — your old car swaps for a nicer one, then your wallet is empty again
const Gauge: React.FC<{ x: number; y: number; level: number; c: string; label: string }> = ({ x, y, level, c, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-420} width={92} height={420} rx={46} fill="#E6F2F6" opacity={0.7} stroke={INK} strokeWidth={6} />
    <rect x={-34} y={-12 - 396 * level} width={68} height={396 * level} rx={30} fill={c} />
    <rect x={-26} y={-400} width={14} height={380} rx={7} fill="#FFFFFF" opacity={0.5} />
    {[0.25, 0.5, 0.75].map((t) => <path key={t} d={`M46 ${-12 - 396 * t} l18 0`} stroke={INK} strokeWidth={4} />)}
    <Label x={0} y={60} text={label} bg={c} ink="#FFFFFF" s={0.6} />
  </g>
)
const H3: React.FC<PieceProps> = ({ f, c }) => {
  const n3 = c('s10'), s11 = c('s11'), inflation = c('s11:inflation'), s12 = c('s12'), income = c('s12:income'), increases = c('s12:increases'), spending = c('s12:spending'), too = c('s12:too')
  const s13 = c('s13'), raise = c('s13:raise'), phone = c('s13:phone'), car = c('s13:car'), suddenly = c('s13:suddenly'), broke = c('s13:broke')
  if (f < s11) return <Shot cam={still()}><NumberCard f={f} at={n3} n={3} /><Grade id="h3n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  if (f < s13) {
    const puff = pop(f, inflation, 14)
    const inc = lerp(0.25, 0.75, pop(f, income, 20)), spd = lerp(0.2, 0.75, pop(f, spending, 20))
    const hero = P(650, 1440, 1.3)
    return <Shot cam={still()}>
      <Room id="h3a" wall={['#F4E2C8', '#E8C9A0']} floor={['#C89A6A', '#A8754A']}>
        <Window x={90} y={180} w={300} h={380} sky={['#9AD0F0', '#FFE0B0']} id="h3a-sky" />
        <rect x={70} y={160} width={340} height={20} rx={8} fill="#B8802A" />
        {/* wall art + shelf with books */}
        <rect x={470} y={220} width={200} height={150} fill="#C8902A" stroke={INK} strokeWidth={4} /><rect x={482} y={232} width={176} height={126} fill="#E8805A" /><circle cx={600} cy={280} r={30} fill="#FFE27A" />
        <rect x={460} y={460} width={240} height={14} fill="#7A4A2A" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={470 + i * 34} y={460 - 60 - (i % 3) * 12} width={28} height={60 + (i % 3) * 12} fill={['#3A6A9A', '#C8443A', '#4F9A5A', '#E8B04A', '#6A4A8A', '#2E8A8A'][i]} stroke={INK} strokeWidth={2} />)}
      </Room>
      {/* the gauges on the wall, right side */}
      <Gauge x={860} y={1040} level={inc} c={GREEN} label="EARN" />
      <Gauge x={1000} y={1040} level={spd} c={RED} label="SPEND" />
      {/* furniture that inflates on "inflation": sofa, lamp, TV, all puffing up */}
      <g transform={`translate(240 1300) scale(${1 + 0.22 * puff}) translate(-240 -1300)`}><Sofa x={240} y={1300} s={0.85} /></g>
      {/* wall TV above the sofa (puffs up too) + a side table with a lamp */}
      <g transform={`translate(240 760) scale(${1 + 0.3 * puff}) translate(-240 -760)`}>
        <rect x={130} y={660} width={220} height={140} rx={14} fill="#1E2430" stroke={INK} strokeWidth={6} />
        <rect x={142} y={672} width={196} height={116} rx={8} fill="#3A6AB0" /><path d="M150 780 L210 720 L260 750 L330 690" fill="none" stroke="#8AE8FF" strokeWidth={5} />
      </g>
      <g transform={`translate(460 1300) scale(${1 + 0.35 * puff}) translate(-460 -1300)`}>
        <rect x={420} y={1180} width={80} height={120} fill="#7A4A2A" stroke={INK} strokeWidth={4} />
        <rect x={454} y={1080} width={12} height={100} fill="#B8802A" />
        <path d="M420 1080 L500 1080 L486 1020 L434 1020 Z" fill="#FFE6B0" stroke={INK} strokeWidth={4} />
        <circle cx={460} cy={1060} r={70} fill="#FFE6B0" opacity={0.2} />
      </g>
      {/* you, standing in front, watching the gauges climb */}
      <Cast who="hero" pose={act(f, [[s11, 'shock', 'shocked'], [s12, 'think', 'thinking'], [income, 'celebrate', 'smiling'], [spending, 'scratchHead', 'worried'], [too, 'facepalm', 'worried']])} at={hero} f={f} />
    </Shot>
  }
  if (f < car) {
    // # B: the office — boss hands an envelope (RAISE); then your cracked phone becomes a shiny new one
    const hero = P(380, 1440, 1.3)
    const pose = act(f, [[s13, 'idle', 'neutral'], [raise - 6, 'receive', 'smiling'], [raise + 10, 'celebrate', 'smiling'], [phone - 4, 'phone', 'smiling']])
    const hand = handOf(pose, hero)
    const env = arc([780, 960], [hand.x, hand.y], easeInOut(clamp01((f - raise + 8) / 12)), 90)
    const newPhone = pop(f, phone, 8)
    return <Shot cam={still()}>
      <Room id="h3b" wall={['#DDE8EE', '#B8CCD8']} floor={['#8A9AA8', '#6A7A88']}>
        <Window x={600} y={140} w={420} h={520} sky={['#7AB8E0', '#D8ECF8']} id="h3b-sky" />
        {/* framed certificates + a clock + filing cabinet */}
        <rect x={120} y={220} width={160} height={120} fill="#FFFDF4" stroke="#B8802A" strokeWidth={10} /><rect x={150} y={250} width={100} height={10} fill="#B8B0A0" /><circle cx={200} cy={300} r={16} fill={RED} />
        <circle cx={380} cy={280} r={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d={`M380 280 L${380 + 34 * Math.sin(1.1)} ${280 - 34 * Math.cos(1.1)} M380 280 L380 246`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <rect x={60} y={900} width={150} height={400} rx={8} fill="#7A8896" stroke={INK} strokeWidth={5} />{[960, 1090, 1220].map((y) => <g key={y}><rect x={72} y={y - 40} width={126} height={100} rx={6} fill="#8A98A6" stroke={INK} strokeWidth={3} /><rect x={115} y={y} width={40} height={10} rx={5} fill="#3A4250" /></g>)}
      </Room>
      {/* the boss's desk: monitor, mug, nameplate, plant */}
      <g transform="translate(780 1300)">
        <rect x={-230} y={-260} width={460} height={30} rx={8} fill="#5A3420" stroke={INK} strokeWidth={5} />
        <rect x={-210} y={-230} width={420} height={230} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
        <rect x={-120} y={-420} width={200} height={140} rx={10} fill="#1E2430" stroke={INK} strokeWidth={5} /><rect x={-108} y={-408} width={176} height={116} fill="#5A9AD0" /><rect x={-30} y={-280} width={40} height={22} fill="#3A3E48" />
        <path d="M130 -260 L170 -260 L166 -310 L134 -310 Z" fill="#F4EEDC" stroke={INK} strokeWidth={3} />
        <rect x={-200} y={-290} width={110} height={30} rx={4} fill={GOLD} stroke={INK} strokeWidth={3} />
      </g>
      <Cast who="owner" pose={act(f, [[s13, 'idle', 'smiling'], [raise - 10, 'offer', 'smiling'], [raise + 12, 'clapA', 'smiling', 'clapB', 8]])} at={P(800, 1150, 1.1)} f={f} />
      <rect x={550} y={1040} width={460} height={30} rx={8} fill="#5A3420" stroke={INK} strokeWidth={5} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {f >= raise - 8 && f < phone - 4 && <g transform={`translate(${env[0]} ${env[1]})`}><rect x={-70} y={-44} width={140} height={88} rx={6} fill="#F4EEDC" stroke={INK} strokeWidth={4} /><path d="M-70 -44 L0 6 L70 -44" fill="none" stroke={INK} strokeWidth={3} /><Label x={0} y={-80} text="RAISE" bg={GREEN} ink="#FFFFFF" s={0.7} /></g>}
      {f >= phone - 4 && <g>
        <Phone x={hand.x + 6} y={hand.y - 30} s={0.6} o={1 - newPhone}><path d="M-40 -80 L10 -20 L-20 30 L30 90" stroke={INK} strokeWidth={4} fill="none" /></Phone>
        <Phone x={hand.x + 6} y={hand.y - 30} s={0.6 * spring(f, phone, 10)} o={newPhone} glow={newPhone}><rect x={-62} y={-116} width={124} height={232} rx={12} fill="#6A4AD0" /><circle cx={0} cy={0} r={40} fill="#FFFFFF" opacity={0.3} /></Phone>
        {[0, 1, 2].map((i) => <Sparkle key={i} x={hand.x - 60 + i * 60} y={hand.y - 140 - (i % 2) * 30} s={0.7} o={pop(f, phone + i * 3, 6)} />)}
      </g>}
    </Shot>
  }
  // # C: outside your building — the old car becomes a shiny sports car; then you open your wallet: empty again
  const swap = pop(f, car, 10)
  const hero = P(300, 1440, 1.3)
  const pose = act(f, [[car, 'taDa', 'smiling'], [suddenly, 'emptyPockets', 'shocked'], [broke, 'despair', 'worried']])
  const hand = handOf(pose, hero)
  return <Shot cam={still()}>
    <Room id="h3c" wall={['#8AC4E8', '#FFE0B8']} floor={['#9A9AA2', '#6A6A72']} floorY={1320}>
      {/* apartment buildings across the street, trees, a fire hydrant */}
      {[[0, 260, '#C8846A'], [330, 180, '#D8A27A'], [700, 300, '#B8745A']].map(([x, top, cc], i) => <g key={i}><rect x={x as number} y={top as number} width={360} height={1320 - (top as number)} fill={cc as string} stroke={INK} strokeWidth={4} />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={(x as number) + 40 + (k % 3) * 100} y={(top as number) + 60 + Math.floor(k / 3) * 160} width={70} height={100} rx={4} fill={(k + i) % 4 ? '#BFE4FF' : '#FFE39A'} stroke={INK} strokeWidth={3} />)}</g>)}
      {[160, 900].map((tx) => <g key={tx}><rect x={tx - 14} y={1060} width={28} height={260} fill="#6A4A2A" /><circle cx={tx} cy={1000} r={110} fill="#4FA86A" stroke={INK} strokeWidth={5} /><circle cx={tx - 50} cy={960} r={60} fill="#5FB87A" /></g>)}
    </Room>
    <rect x={0} y={1320} width={1080} height={30} fill="#C8C4CC" stroke={INK} strokeWidth={4} />
    <Car x={720} y={1440} s={0.95} c="#8A8A80" o={1 - swap} f={f} />
    <Car x={720} y={1440} s={0.95 * (swap > 0 ? spring(f, car, 12) : 1)} c="#2E7AD0" sport o={swap} f={f} />
    {[0, 1, 2].map((i) => <Sparkle key={i} x={560 + i * 160} y={1180 - (i % 2) * 50} o={pop(f, car + i * 3, 6) * (1 - pop(f, suddenly, 6))} />)}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {f >= suddenly && <g><Wallet x={hand.x + 30} y={hand.y - 10} s={0.8} rot={-12} /><Label x={300} y={560} text="BROKE AGAIN" bg={RED} ink="#FFFFFF" o={pop(f, broke, 8)} s={0.9} /></g>}
  </Shot>
}

// ============================================================ HABIT 4: no emergency fund
// # A (s15): your kitchen at night — you shake your piggy bank: nothing; it cracks open, empty
// # B (s16): a MEDICAL bill drops through the door slot, then through the window your car smokes on the street with a
// # REPAIR bill; on "debt" a new iron weight DEBT thuds onto your chain; on "zero savings" the jar reads $0
const H4: React.FC<PieceProps> = ({ f, c }) => {
  const n4 = c('s14'), s15 = c('s15'), emergency = c('s15:emergency'), s16 = c('s16'), medical = c('s16:medical'), repair = c('s16:repair'), debt = c('s16:debt'), zero = c('s16:zero')
  if (f < s15) return <Shot cam={still()}><NumberCard f={f} at={n4} n={4} /><Grade id="h4n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  const hero = P(380, 1440, 1.35)
  const pose = act(f, [[s15, 'hold', 'worried'], [emergency, 'hold', 'shocked'], [s16, 'idle', 'worried'], [medical, 'read', 'shocked'], [repair, 'shock', 'shocked'], [debt, 'despair', 'worried'], [zero, 'slump', 'worried']])
  const hand = handOf(pose, hero)
  const shake = f < s16 ? Math.sin((f - s15) / 1.6) * 10 : 0
  return <Shot cam={still()}>
    <Room id="h4" wall={['#3A4A6A', '#5A6A8A']} floor={['#6A5A4A', '#4A3E32']}>
      {/* night window (owner 2026-12-20: no car pasted on the glass) */}
      <Window x={560} y={200} w={440} h={420} sky={['#1A2240', '#3A4A70']} id="h4-sky" night f={f} />
      {/* kitchen: upper cabinets, fridge with magnets, counter with kettle, wall clock */}
      <rect x={40} y={160} width={460} height={240} rx={8} fill="#E8DCC8" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={52 + i * 150} y={172} width={136} height={216} rx={6} fill="#F4EAD8" stroke={INK} strokeWidth={3} /><circle cx={170 + i * 150} cy={280} r={7} fill={GOLD_D} /></g>)}
      <rect x={40} y={760} width={980} height={30} fill="#D8D0C0" stroke={INK} strokeWidth={5} />
      <rect x={40} y={790} width={980} height={510} fill="#C8B898" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={56 + i * 160} y={810} width={146} height={470} rx={6} fill="#D8C8A8" stroke={INK} strokeWidth={3} /><rect x={110 + i * 160} y={840} width={40} height={10} rx={5} fill={GOLD_D} /></g>)}
      <g transform="translate(160 760)"><path d="M-40 0 L40 0 L34 -80 L-34 -80 Z" fill="#C8443A" stroke={INK} strokeWidth={4} /><path d="M34 -60 c24 0 24 40 0 40" fill="none" stroke={INK} strokeWidth={5} /><rect x={-20} y={-96} width={40} height={16} rx={6} fill="#3A3E48" /></g>
      <circle cx={300} cy={520} r={56} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d={`M300 520 L300 484 M300 520 L326 530`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {/* the front-door mail slot on the left (MEDICAL bill drops through it) */}
      <rect x={40} y={1180} width={160} height={30} rx={6} fill="#B8802A" stroke={INK} strokeWidth={4} />
    </Room>
    {/* the empty EMERGENCY jar on the counter */}
    <Jar x={470} y={760} s={0.7} label="EMERGENCY" fill={0} />
    {f >= zero && <Label x={470} y={570} text="$0" bg={RED} ink="#FFFFFF" s={1.0 * spring(f, zero, 10)} />}
    {/* bills */}
    {f >= medical && <BillPaper x={lerp(120, 150, pop(f, medical, 10))} y={lerp(1190, 1215, pop(f, medical, 12))} s={0.8 * pop(f, medical, 8)} rot={-8} title="MEDICAL" />}
    {f >= repair && <BillPaper x={lerp(780, 880, pop(f, repair, 12))} y={lerp(560, 665, pop(f, repair, 12))} s={0.8 * pop(f, repair, 8)} rot={8} title="REPAIR" />}
    {/* your chain + the DEBT weight that thuds down on "debt" */}
    {f >= debt && <g><Chain x0={hero.x - 30} y0={hero.y - 30} x1={170} y1={1360} sag={30} /><Weight x={170} y={lerp(900, 1440, Math.min(1, ((f - debt) / 10) ** 2))} s={1.0} n={0} /><Label x={170} y={1200} text="DEBT" bg={RED} ink="#FFFFFF" o={pop(f, debt + 10, 6)} s={0.8} /></g>}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* s15: the piggy bank in your hands, shaking, then cracked open (empty) */}
    {f < s16 && <Piggy x={hand.x + shake} y={hand.y + 60} s={0.7} crack={pop(f, emergency, 14)} />}
  </Shot>
}

// ============================================================ HABIT 5: credit cards without a plan
// # A (s18–s19): electronics store checkout — you tap your card again and again (APPROVED); "free money": cash pours
// # out of the card… then a big cross · B (s20): your desk at night — the statement BALANCE; headphones sit on a scale,
// # and on "interest" coins pile onto the other side month after month until it slams down: EXPENSIVE
const H5: React.FC<PieceProps> = ({ f, c }) => {
  const n5 = c('s17'), s18 = c('s18'), plan = c('s18:plan'), s19 = c('s19'), free = c('s19:free'), money = c('s19:money'), s20 = c('s20'), balance = c('s20:balance'), interest = c('s20:interest'), small = c('s20:small'), expensive = c('s20:expensive'), mistakes = c('s20:mistakes')
  if (f < s18) return <Shot cam={still()}><NumberCard f={f} at={n5} n={5} /><Grade id="h5n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  if (f < s20) {
    const hero = P(330, 1440, 1.35)
    const tapping = f < s19
    const pose = act(f, tapping ? [[s18, 'offer', 'smiling', 'hold', 10]] : [[s19, 'hold', 'smiling'], [money, 'crossNoA', 'neutral', 'crossNoB', 8]])
    const hand = handOf(pose, hero)
    const taps = Math.floor((f - s18) / 10)
    const pour = pop(f, free, 6) * (1 - pop(f, money + 10, 6))
    return <Shot cam={still()}>
      <Room id="h5a" wall={['#E8EEF4', '#C8D4E0']} floor={['#D8DCE4', '#B8BCC8']}>
        {/* wall of TVs, shelves of headphones/speakers, hanging sale sign (no brand names) */}
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <g key={`${r}${k}`}><rect x={60 + k * 250} y={120 + r * 190} width={220} height={150} rx={8} fill="#1E2430" stroke={INK} strokeWidth={4} /><rect x={70 + k * 250} y={130 + r * 190} width={200} height={130} fill={['#3A8AD0', '#E8805A', '#4FA86A', '#8A6AD0'][(r + k) % 4]} opacity={0.85} /><circle cx={170 + k * 250} cy={195 + r * 190} r={30 + 6 * ((r + k) % 2)} fill="#FFFFFF" opacity={0.25} /></g>))}
        <rect x={40} y={700} width={1000} height={16} fill="#8A98A6" />
        {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${100 + i * 120} 700)`}><path d="M-30 -10 C-30 -70 30 -70 30 -10" fill="none" stroke={['#C8443A', '#2B4C9A', '#1E2430', '#E8B04A'][i % 4]} strokeWidth={10} /><rect x={-38} y={-24} width={18} height={30} rx={6} fill="#1E2430" /><rect x={20} y={-24} width={18} height={30} rx={6} fill="#1E2430" /></g>)}
      </Room>
      {/* checkout counter with a card terminal and a stack of boxes you're buying */}
      <rect x={520} y={1000} width={560} height={30} fill="#3A4250" stroke={INK} strokeWidth={5} />
      <rect x={540} y={1030} width={540} height={270} fill="#4A5260" stroke={INK} strokeWidth={5} />
      <g transform="translate(640 1000)"><rect x={-40} y={-130} width={80} height={130} rx={12} fill="#1E2430" stroke={INK} strokeWidth={4} /><rect x={-30} y={-118} width={60} height={46} rx={4} fill={f >= s18 && (f - s18) % 10 < 6 ? '#4FD86A' : '#2A3A30'} /><text x={0} y={-88} textAnchor="middle" fill="#0E2A14" style={BB(18)}>{(f - s18) % 10 < 6 ? 'APPROVED' : ''}</text></g>
      {Array.from({ length: Math.min(4, 1 + taps) }, (_, i) => <g key={i} transform={`translate(${780 - (i % 2) * 14} ${1000 - i * 70})`}><rect x={-80} y={-70} width={160} height={70} fill={['#E8D8C0', '#C8955A', '#E8556A', '#3A8AC0'][i]} stroke={INK} strokeWidth={4} /></g>)}
      <Cast who="csCashier" pose={act(f, [[s18, 'idle', 'smiling'], [s18 + 10, 'thumbsUp', 'smiling']])} at={P(950, 1090, 1.0)} f={f} />
      <rect x={760} y={1000} width={320} height={30} fill="#3A4250" stroke={INK} strokeWidth={5} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <CreditCard x={hand.x + 20} y={hand.y - 10} s={0.55} rot={-14} />
      {/* "free money": cash pours out of the card… then the cross on "money" */}
      {pour > 0 && Array.from({ length: 6 }, (_, i) => { const t = ((f - free) / 30 + i / 6) % 1; return <Cash key={i} x={hand.x + 40 + i * 14} y={hand.y + t * 380} s={0.5} n={1} rot={t * 200 + i * 30} o={pour} /> })}
      {f >= money && <g opacity={pop(f, money, 6)} transform={`translate(${hand.x + 40} ${hand.y + 120})`}><path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke={RED} strokeWidth={30} strokeLinecap="round" /><path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.4} /></g>}
      {f >= plan && f < s19 && <Label x={330} y={560} text="NO PLAN" bg={RED} ink="#FFFFFF" o={pop(f, plan, 8)} s={0.9} />}
    </Shot>
  }
  // # B: your desk at night: the statement + the scale
  const hero = P(250, 1440, 1.3)
  const months = Math.floor(clamp01((f - interest) / 60) * 8)
  const tilt = lerp(-10, 14, clamp01((f - interest) / 60))
  return <Shot cam={still()}>
    <Room id="h5b" wall={['#2E3A5A', '#4A5A7A']} floor={['#5A4A3E', '#3A2E26']}>
      <Window x={90} y={180} w={300} h={360} sky={['#141C34', '#2E3A5E']} id="h5b-sky" night f={f} />
      {/* calendar flipping months on the wall (pages fly on "interest") */}
      <g transform="translate(480 340)"><rect x={-90} y={-110} width={180} height={220} fill="#F4EEDC" stroke={INK} strokeWidth={5} /><rect x={-90} y={-110} width={180} height={50} fill={RED} /><text y={-72} textAnchor="middle" fill="#FFF" style={BB(36)}>{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP'][months]}</text>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-70 + (i % 4) * 36} y={-40 + Math.floor(i / 4) * 44} width={26} height={30} fill="#D8D0C0" />)}</g>
      {/* desk lamp pool + bookshelf */}
      <rect x={660} y={250} width={380} height={14} fill="#3A2214" />{Array.from({ length: 9 }, (_, b) => <rect key={b} x={672 + b * 40} y={250 - 80 - (b % 3) * 14} width={32} height={80 + (b % 3) * 14} fill={['#3A6A9A', '#C8443A', '#4F9A5A', '#E8B04A', '#6A4A8A'][b % 5]} stroke={INK} strokeWidth={2} />)}
      <g transform="translate(980 250)"><path d="M-20 -60 L20 -60 L16 -96 L-16 -96 Z" fill="#B85A3A" />{[-14, 0, 14].map((a) => <path key={a} d={`M0 -96 q${a} -40 ${a * 1.8} -70`} fill="none" stroke="#4F9A5A" strokeWidth={5} />)}</g>
    </Room>
    {/* the desk */}
    <rect x={380} y={1040} width={700} height={30} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
    <rect x={420} y={1070} width={30} height={230} fill="#5A3420" /><rect x={1000} y={1070} width={30} height={230} fill="#5A3420" />
    <g transform="translate(480 1040)"><path d="M0 0 L20 -160 L90 -200" fill="none" stroke="#3A3E48" strokeWidth={10} /><path d="M70 -220 L140 -170 L110 -150 Z" fill="#E8B04A" stroke={INK} strokeWidth={4} /><path d="M120 -160 L60 0 L260 0 Z" fill="#FFE9A8" opacity={0.25} /></g>
    {/* the statement: BALANCE in red */}
    <g transform="translate(560 1020) rotate(-6)" opacity={pop(f, balance - 6, 8)}><rect x={-80} y={-110} width={160} height={110} fill="#FFFDF4" stroke={INK} strokeWidth={4} /><text y={-74} textAnchor="middle" fill={INK} style={BB(24)}>STATEMENT</text><text y={-30} textAnchor="middle" fill={RED} style={BB(34)}>BALANCE</text></g>
    {/* the scale: small headphones on the left pan, interest coins pile on the right; the beam tips over */}
    <g transform="translate(830 1040) scale(1.35)">
      <rect x={-12} y={-300} width={24} height={300} fill="#B8802A" stroke={INK} strokeWidth={4} />
      <path d="M-60 0 L60 0 L40 -30 L-40 -30 Z" fill="#B8802A" stroke={INK} strokeWidth={4} />
      <g transform={`translate(0 -300) rotate(${tilt})`}>
        <rect x={-170} y={-8} width={340} height={16} rx={8} fill={GOLD_D} stroke={INK} strokeWidth={4} />
        {/* left pan: headphones (small purchase) */}
        <g transform="translate(-150 0)"><path d="M0 0 L-50 110 M0 0 L50 110" stroke={INK} strokeWidth={3} /><g transform={`rotate(${-tilt})`}><path d="M-70 110 L70 110 L50 130 L-50 130 Z" fill={GOLD} stroke={INK} strokeWidth={4} transform="translate(0 0)" /><path d="M-30 100 C-30 50 30 50 30 100" fill="none" stroke="#C8443A" strokeWidth={10} /><rect x={-40} y={86} width={18} height={26} rx={6} fill="#1E2430" /><rect x={22} y={86} width={18} height={26} rx={6} fill="#1E2430" /></g></g>
        {/* right pan: interest coins piling up, one more each month */}
        <g transform="translate(150 0)"><path d="M0 0 L-50 110 M0 0 L50 110" stroke={INK} strokeWidth={3} /><g transform={`rotate(${-tilt})`}><path d="M-70 110 L70 110 L50 130 L-50 130 Z" fill={GOLD} stroke={INK} strokeWidth={4} />{Array.from({ length: months }, (_, i) => <ellipse key={i} cx={-24 + (i % 3) * 24} cy={98 - Math.floor(i / 3) * 18} rx={22} ry={8} fill={GOLD} stroke={GOLD_D} strokeWidth={3} />)}</g></g>
      </g>
    </g>
    {f >= interest && <Label x={930} y={470} text="INTEREST" bg={RED} ink="#FFFFFF" o={pop(f, interest, 8)} s={0.75} />}
    <Cast who="hero" pose={act(f, [[s20, 'read', 'worried'], [interest, 'shock', 'shocked'], [expensive, 'facepalm', 'worried']])} at={hero} f={f} />
    {f >= expensive && <Label x={560} y={580} text="EXPENSIVE" bg={RED} ink="#FFFFFF" s={1.0 * spring(f, expensive, 10)} />}
  </Shot>
}

export const HABITS_B = [
  makePiece('hb-h3', 'Habit 3 (lifestyle inflation): NUMBER 3; living room furniture puffs up on "inflation", INCOME and SPENDING gauges rise together; office: boss hands you a RAISE envelope, your cracked phone becomes a shiny one; street: grey car turns into a blue sports car, then your wallet is empty: BROKE AGAIN',
    { canvas: 'tall', mood: 'light', Component: H3,
      beats: [...beat('s10', ['']), ...beat('s11', ['', 'inflation']), ...beat('s12', ['', 'income', 'spending', 'too']), ...beat('s13', ['', 'raise', 'phone', 'car', 'suddenly', 'broke'])],
      scenes: [S('s10', 'number three', ['hallway', 'chain', 'weight three']), S('s11', 'living room', ['window', 'wall art', 'bookshelf', 'sofa', 'TV', 'plant', 'income gauge', 'spending gauge']), S('s13', 'office', ['window', 'certificate', 'clock', 'filing cabinet', 'desk', 'monitor', 'boss', 'raise envelope', 'phones']), S('s13:car', 'street', ['apartment buildings', 'trees', 'kerb', 'old car', 'sports car', 'wallet'])],
      sfx: [] }),
  makePiece('hb-h4', 'Habit 4 (no emergency fund): NUMBER 4; night kitchen — you shake your piggy bank, it cracks open empty beside an empty EMERGENCY jar; a MEDICAL bill drops through the slot, your car smokes outside the window + REPAIR bill; a DEBT weight thuds onto your chain; the jar reads $0',
    { canvas: 'tall', mood: 'dark', Component: H4,
      beats: [...beat('s14', ['']), ...beat('s15', ['', 'emergency']), ...beat('s16', ['', 'medical', 'repair', 'debt', 'zero'])],
      scenes: [S('s14', 'number four', ['hallway', 'chain', 'weight four']), S('s15', 'night kitchen', ['night window', 'street car', 'cabinets', 'counter', 'kettle', 'clock', 'mail slot', 'emergency jar', 'piggy bank', 'bills', 'debt weight'])],
      sfx: [] }),
  makePiece('hb-h5', 'Habit 5 (credit cards without a plan): NUMBER 5; electronics store — you tap your card again and again (APPROVED), boxes pile up, NO PLAN; cash pours from the card then a big red cross; night desk — STATEMENT BALANCE, headphones on a scale while INTEREST coins pile up month by month until it tips: EXPENSIVE',
    { canvas: 'tall', mood: 'light', Component: H5,
      beats: [...beat('s17', ['']), ...beat('s18', ['', 'plan']), ...beat('s19', ['', 'free', 'money']), ...beat('s20', ['', 'balance', 'interest', 'small', 'expensive', 'mistakes'])],
      scenes: [S('s17', 'number five', ['hallway', 'chain', 'weight five']), S('s18', 'electronics store', ['TV wall', 'headphone shelf', 'checkout counter', 'card terminal', 'boxes', 'cashier', 'credit card', 'cash']), S('s20', 'night desk', ['night window', 'calendar', 'bookshelf', 'desk', 'lamp', 'statement', 'scale', 'headphones', 'coins'])],
      sfx: [] }),
]
