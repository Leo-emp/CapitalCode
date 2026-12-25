// ============================================================
// "Who Actually Creates Money?" — piece mc-lend (s11–s20).
// The till where nearly everyone pays by phone (tiny cash tray vs a giant glowing phone on a seesaw); the bank's
// server room full of glowing accounts; the high-street bank lending desk; YOU apply for a $100,000 loan, the form
// is stamped APPROVED and your balance counts up to $100,000; a brand-new deposit block appears out of nothing;
// other savers' piggy banks stay locked (it isn't their savings); you buy a house and the money moves to the
// seller's bank; month by month you repay and the deposit money fizzles away; the bank's money tank fills on
// LEND and drains on REPAID.
// ============================================================
import React from 'react'
import { lerp, easeInOut, span, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { INK, FL, Glow, BB, IN, GOLD, GOLD2, CORAL, CORAL2, TEAL, TEAL2, MINT, MINT2, SKY, SKY2, CREAM, LILAC, PINK, GREEN, RED, WOOD, WOODL,
  Banknote, Coin, Digi, Phone, Burst, Twinkles, QBubble, Plate, pop, spring, fly, Shade, Tree, FlowArrow, NoteStack } from './kit'
import { BranchHall, LoanOffice, ServerRoom, Town, Kitchen, Counter, Desk, Shop, BranchBuilding } from './sets'
import { Piggy, Lock, LoanForm, Stamp, Keyboard, Calendar, House, Tank, Lever } from './props'
import { P, beat, S } from './a'

const money = (v: number) => '$' + Math.round(v).toLocaleString('en-US')

const McLend: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), today = c('s11:today'), physical = c('s11:physical'), cash = c('s11:cash')
  const s12 = c('s12'), digital = c('s12:digital'), accounts = c('s12:accounts')
  const s13 = c('s13'), commercial = c('s13:commercial'), create = c('s13:create'), lending = c('s13:lending')
  const s14 = c('s14'), apply = c('s14:apply'), hundred = c('s14:hundred'), loan = c('s14:loan')
  const s15 = c('s15'), approves = c('s15:approves'), credits = c('s15:credits'), dollars = c('s15:dollars')
  const s16 = c('s16'), created = c('s16:created'), newW = c('s16:new'), deposit = c('s16:deposit')
  const s17 = c('s17'), doesnt = c("s17:doesn't"), transfer = c('s17:transfer'), savings = c('s17:savings')
  const s18 = c('s18'), spend = c('s18:spend'), moves = c('s18:moves'), someone = c('s18:someone')
  const s19 = c('s19'), repay = c('s19:repay'), principal = c('s19:principal'), gradually = c('s19:gradually'), destroyed = c('s19:destroyed')
  const s20 = c('s20'), lend = c('s20:lend'), reduce = c('s20:reduce'), repaid = c('s20:repaid')
  const shot = cut(f, [[s11, 'till'], [physical, 'seesaw'], [s12, 'servers'], [s13, 'desk'], [s14, 'apply'], [s15, 'stamp'], [credits, 'balance'],
    [s16, 'new'], [s17, 'savers'], [s18, 'house'], [s19, 'repay'], [s20, 'tank']])

  if (shot === 'till') {
    // # most of the money people use today: a busy corner shop; one customer after another pays by phone
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.05, easeInOut(span(f, s11, physical))) }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#DFF5E8" />
      {/* shelves of goods */}
      {[300, 520, 740].map((sy, r) => <g key={sy}><rect x={40} y={sy} width={1000} height={18} fill={WOODL} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={60 + k * 82} y={sy - 90 + ((k + r) % 3) * 10} width={60} height={90 - ((k + r) % 3) * 10} rx={8} fill={[CORAL, GOLD, SKY, MINT2, PINK, LILAC][(k + r) % 6]} stroke={INK} strokeWidth={4} />)}</g>)}
      <rect x={0} y={1420} width={1080} height={500} fill="#F2E2C4" />
      <Counter x={700} y={1180} w={700} c={TEAL} />
      <g transform="translate(820 1156)"><rect x={-90} y={-150} width={180} height={150} rx={12} fill="#3A3448" stroke={INK} strokeWidth={5} /><rect x={-74} y={-134} width={148} height={80} rx={6} fill="#BFF4EE" /><text y={-82} textAnchor="middle" fill={INK} style={BB(40)}>PAID</text></g>
      <Cast who="roomie2" pose={act(f, [[s11, 'offer', 'smiling']])} at={P(940, 1180, 0.95)} f={f} flip />
      {[['guest', 420], ['coder', 250], ['roomie', 90]].map(([w, x], k) => <g key={k}><Cast who={w as string} pose={act(f, [[s11, k === 0 ? 'offer' : 'idle', 'smiling']])} at={P(x as number, FL, 1.0)} f={f} />
        {k === 0 && <Phone x={560} y={1060} s={0.28} r={-10} amount="$12" glow={pop(f, today, 10)} />}</g>)}
      <Twinkles x={700} y={980} w={240} h={160} t={pop(f, today, 12)} c={GOLD} n={5} seed={3} />
      <Grade id="c1-g" tint="#E6FFF0" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'seesaw') {
    // # isn't physical cash: a seesaw — a tiny tray of notes and coins flies up, a giant glowing phone sinks down
    const tip = easeInOut(span(f, physical, cash + 10)), ang = lerp(0, -16, tip)
    return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFF0D6" />
      <Glow id="c2-g" x={540} y={760} r={700} c="#FFFFFF" o={0.6} />
      {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={90 + (k % 6) * 180} cy={240 + Math.floor(k / 6) * 1300} r={22} fill={[GOLD, MINT, CORAL][k % 3]} opacity={0.35} />)}
      <path d="M440 1400 L540 1180 L640 1400 Z" fill={CORAL} stroke={INK} strokeWidth={6} />
      <g transform={`translate(540 1180) rotate(${ang})`}>
        <rect x={-460} y={-20} width={920} height={36} rx={12} fill={WOOD} stroke={INK} strokeWidth={6} />
        <g transform="translate(-340 -20)"><rect x={-90} y={-30} width={180} height={30} rx={8} fill="#B8B2C4" stroke={INK} strokeWidth={4} /><Banknote x={-20} y={-50} s={0.5} r={-8} /><Coin x={50} y={-50} s={0.6} /></g>
        <g transform="translate(320 -20)"><Phone x={0} y={-200} s={1.0} amount="$3,820" glow={tip} /></g>
      </g>
      <rect x={0} y={1400} width={1080} height={520} fill="#F2D8A8" />
      <Plate x={200} y={lerp(1000, 820, tip)} w={170} text="CASH" bg={CREAM} size={40} o={pop(f, cash, 8)} />
      <Plate x={860} y={1480} w={210} text="DIGITAL" bg={TEAL} ink="#FFFFFF" size={40} o={pop(f, cash + 6, 8)} />
      <Grade id="c2-gg" tint="#FFE6A8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'servers') {
    // # it's digital money sitting in bank accounts: the bank's server room; account cards float out of the racks
    const accts: [number, number, string][] = [[230, 640, '$2,410'], [820, 560, '$15,900'], [540, 900, '$740'], [260, 1180, '$48,200'], [830, 1160, '$6,035']]
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.08, easeInOut(span(f, s12, s13))) }}>
      <ServerRoom id="c3" />
      {accts.map(([ax, ay, amt], k) => { const at = digital + k * 4, o = pop(f, at, 10); return <g key={k} opacity={o} transform={`translate(0 ${lerp(30, 0, o)})`}>
        <rect x={ax - 130} y={ay - 70} width={260} height={140} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <rect x={ax - 130} y={ay - 70} width={260} height={40} rx={16} fill={TEAL} /><rect x={ax - 130} y={ay - 46} width={260} height={16} fill={TEAL} />
        <circle cx={ax - 100} cy={ay - 50} r={10} fill="#FFFFFF" /><rect x={ax - 80} y={ay - 56} width={90} height={12} rx={6} fill="#FFFFFF" opacity={0.8} />
        <text x={ax} y={ay + 44} textAnchor="middle" fill={INK} style={BB(52)}>{amt}</text></g> })}
      <Cast who="coder" pose={act(f, [[s12, 'type', 'neutral'], [accounts, 'present', 'smiling']])} at={P(540, 1540, 0.95)} f={f} />
      <Grade id="c3-g" tint="#BFF4EE" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'desk') {
    // # commercial banks create much of this money through lending: in the branch, the loan officer hands a borrower
    // a signed loan and a fresh digital block appears
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.06, 1.0, easeInOut(span(f, s13, s14))) }}>
      <BranchHall id="c4" />
      <Cast who="tr3" pose={act(f, [[s13, 'present', 'smiling'], [lending, 'offer', 'smiling']])} at={P(700, FL, 1.15)} f={f} flip />
      <Cast who="guest" pose={act(f, [[s13, 'idle', 'smiling'], [lending, 'receive', 'smiling']])} at={P(330, FL, 1.15)} f={f} />
      <LoanForm x={510} y={lerp(1180, 1120, pop(f, lending, 10))} s={0.42} r={-6} amount="LOAN" stamp={0} title="LOAN" />
      <Digi x={520} y={lerp(980, 900, pop(f, create, 12))} s={spring(f, create, 14) * 0.9} o={pop(f, create, 8)} />
      <Burst x={520} y={900} t={span(f, create, create + 18)} c={GOLD} r={140} />
      <Grade id="c4-g" tint="#E6FFF0" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'apply') {
    // # imagine you apply for a $100,000 loan: in the loan office you sit across the desk and sign the form
    return <Shot cam={{ x: 540, y: 1000, z: 1.02 }}>
      <LoanOffice id="c5" />
      <Cast who="tr3" pose={act(f, [[s14, 'sit', 'smiling'], [loan, 'explain', 'smiling']])} at={P(800, 1420, 1.1)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s14, 'sit', 'smiling'], [apply, 'type', 'thinking']])} at={P(250, 1440, 1.1)} f={f} />
      <Desk x={540} y={1500} w={720} screen={false} />
      <LoanForm x={540} y={lerp(1380, 1060, pop(f, apply, 14))} s={lerp(0.4, 0.95, pop(f, apply, 14))} r={lerp(-12, -2, pop(f, apply, 14))} amount={hundred > 0 && f >= hundred ? '$100,000' : '$'} sign={span(f, loan, loan + 24)} />
      <Twinkles x={360} y={980} w={360} h={200} t={pop(f, hundred, 12)} c={GOLD} n={6} seed={4} />
      <Grade id="c5-g" tint="#FFE6D0" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'stamp') {
    // # when the bank approves it: the officer's stamp slams down — APPROVED
    const down = clamp01((f - (approves - 6)) / 6), lift = clamp01((f - approves - 6) / 10)
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.1, easeInOut(span(f, s15, credits))) }}>
      <LoanOffice id="c6" />
      <rect x={0} y={1100} width={1080} height={820} fill={WOOD} />
      <rect x={0} y={1100} width={1080} height={40} fill={WOODL} stroke={INK} strokeWidth={5} />
      <LoanForm x={540} y={980} s={1.25} r={-2} amount="$100,000" sign={1} stamp={pop(f, approves, 8)} />
      <Stamp x={590 + lerp(0, 160, lift)} y={lerp(700, 1030, down) - lift * 300} s={1.6} />
      <Burst x={580} y={1080} t={span(f, approves, approves + 16)} c={GREEN} r={260} n={14} />
      <Grade id="c6-g" tint="#FFE6D0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'balance') {
    // # it credits your account with $100,000: your phone balance counts up from $1,240 to $101,240 — you gasp, then grin
    const up = easeInOut(span(f, credits + 6, dollars + 6))
    return <Shot cam={{ x: 540, y: 960, z: 1.04 }}>
      <LoanOffice id="c7" />
      <Cast who="hero" pose={act(f, [[credits, 'holdUp', 'shocked'], [dollars, 'celebrate', 'smiling']])} at={P(330, FL, 1.2)} f={f} />
      <Phone x={740} y={900} s={1.25} r={4} amount={money(lerp(1240, 101240, up))} glow={up} />
      <Twinkles x={560} y={620} w={380} h={500} t={up} c={GOLD} n={10} seed={6} />
      <Burst x={740} y={900} t={span(f, dollars + 6, dollars + 24)} c={GOLD} r={260} n={14} />
      <Grade id="c7-g" tint="#FFE6D0" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'new') {
    // # it has just created a new bank deposit: the officer types one line; a brand-new deposit block blooms out of
    // nothing over the desk, wrapped in a NEW ribbon, and drops into your account folder
    const born = spring(f, created, 16), drop = easeInOut(span(f, deposit + 4, deposit + 24))
    return <Shot cam={{ x: 540, y: 960, z: 1.02 }}>
      <BranchHall id="c8" tellers={false} />
      <Desk x={600} y={1460} w={700}>
        <text y={-50} textAnchor="middle" fill={INK} style={IN(20, 800)}>NEW LOAN</text>
        <text y={6} textAnchor="middle" fill={GREEN} style={BB(56)}>+$100,000</text>
        <rect x={-110} y={30} width={220} height={14} rx={7} fill="#E4E0EC" />
      </Desk>
      <Keyboard x={600} y={1336} s={1.0} tap={f > created ? (f - created < 20 ? 7 : -1) : -1} />
      <Cast who="tr3" pose={act(f, [[s16, 'type', 'smiling'], [newW, 'present', 'smiling']])} at={P(900, FL, 1.05)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s16, 'idle', 'shocked'], [deposit, 'point', 'smiling']])} at={P(180, FL, 1.05)} f={f} />
      <g transform={`translate(${lerp(520, 330, drop)} ${lerp(760, 1060, drop)}) scale(${lerp(1, 0.6, drop)})`}>
        <Digi x={0} y={0} s={born * 1.4} o={pop(f, created, 6)} />
        <Plate x={0} y={-120} w={140} text="NEW" bg={CORAL} ink="#FFFFFF" size={40} o={pop(f, newW, 8)} r={-6} />
      </g>
      <Twinkles x={360} y={560} w={340} h={360} t={pop(f, created, 14)} c={GOLD} n={9} seed={9} />
      {/* your account folder */}
      <g transform="translate(330 1130)"><path d="M-120 -60 H-40 L-20 -80 H120 V80 H-120 Z" fill={GOLD} stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" fill={INK} style={BB(40)}>YOU</text></g>
      <Grade id="c8-g" tint="#E6FFF0" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'savers') {
    // # it doesn't simply transfer someone else's savings: the vault of other customers' piggy banks — each stays
    // locked; a dotted arrow from a saver's piggy reaches toward you and snaps back
    const reach = span(f, transfer, savings) , back = span(f, savings + 6, savings + 22)
    const arrowT = clamp01(reach - back)
    return <Shot cam={{ x: 540, y: 960, z: 1.0 }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFE8EE" />
      {/* deposit-box wall */}
      {Array.from({ length: 24 }, (_, k) => <g key={k}><rect x={60 + (k % 6) * 160} y={240 + Math.floor(k / 6) * 120} width={140} height={100} rx={8} fill="#D8D2E4" stroke={INK} strokeWidth={4} /><circle cx={130 + (k % 6) * 160} cy={290 + Math.floor(k / 6) * 120} r={12} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
      {/* shelf of savers' piggy banks with name tags and locks */}
      <rect x={40} y={1060} width={1000} height={24} fill={WOOD} stroke={INK} strokeWidth={5} />
      {[[180, PINK, 'ANA'], [540, '#9AD8F0', 'SAM'], [900, '#C2E6A0', 'LEE']].map(([px, cc, nm], k) => <g key={k}>
        <Piggy x={px as number} y={980} s={0.7} c={cc as string} />
        <Lock x={(px as number) + 60} y={950} s={0.6 * spring(f, doesnt + k * 3, 12)} />
        <Plate x={px as number} y={1130} w={110} text={nm as string} bg={CREAM} size={30} />
      </g>)}
      <FlowArrow d="M540 900 Q700 760 820 1300" t={arrowT} c={CORAL} w={14} len={700} o={0.9} />
      <rect x={0} y={1400} width={1080} height={520} fill="#F2D8DE" />
      <Cast who="hero" pose={act(f, [[s17, 'idle', 'thinking'], [savings, 'shrug', 'smiling']])} at={P(820, FL, 1.1)} f={f} flip />
      <Cast who="guest2" pose={act(f, [[s17, 'idle', 'smiling'], [savings, 'thumbsUp', 'smiling']])} at={P(260, FL, 1.05)} f={f} />
      <Grade id="c9-g" tint="#FFE6EE" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'house') {
    // # when you spend it, it moves to someone else's bank account: you buy the house; the money block hops from your
    // phone to the seller's phone (her own bank); the sign flips to SOLD
    const hop = fly(f, moves - 4, 24, 380, 1080, 760, 1080, 220)
    return <Shot cam={{ x: 540, y: 960, z: 1.0 }}>
      <Town id="c10" />
      <rect x={0} y={1000} width={1080} height={480} fill="#8FD67A" />
      <House x={540} y={1300} s={1.0} sold={pop(f, someone, 10)} />
      <Cast who="hero" pose={act(f, [[s18, 'offer', 'smiling'], [someone, 'handshake', 'smiling']])} at={P(250, FL, 1.1)} f={f} />
      <Cast who="investorF" pose={act(f, [[s18, 'idle', 'smiling'], [someone, 'receive', 'smiling']])} at={P(850, FL, 1.1)} f={f} flip />
      <Phone x={380} y={1080} s={0.42} r={-8} amount={f > moves + 16 ? '$1,240' : '$101,240'} />
      <Phone x={760} y={1080} s={0.42} r={8} amount={f > moves + 16 ? '$100,000' : '$0'} label="HER BANK" c={CORAL} glow={pop(f, moves + 16, 10)} />
      {hop.t > 0 && hop.t < 1 && <Digi x={hop.x} y={hop.y} s={0.8} />}
      <Burst x={760} y={1080} t={span(f, moves + 20, moves + 36)} c={GOLD} r={140} />
      <Grade id="c10-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'repay') {
    // # when you repay the loan principal, that deposit money is gradually destroyed: in your kitchen each month gets a
    // tick; a block flies from your phone to the bank and fizzles into sparkles; the loan form shrinks
    const ticks = Math.round(lerp(0, 12, span(f, repay, s20 - 6)))
    const fizz = [0, 1, 2, 3].map((k) => repay + 10 + k * 30)
    return <Shot cam={{ x: 540, y: 960, z: 1.0 }}>
      <Kitchen id="c11" />
      <Calendar x={290} y={760} s={0.95} ticks={ticks} />
      <LoanForm x={830} y={1000} s={lerp(0.6, 0.2, span(f, principal, s20 - 6))} r={6} amount="$100,000" sign={1} title="YOUR LOAN" />
      <Cast who="hero" pose={act(f, [[s19, 'holdUp', 'smiling'], [gradually, 'think', 'smiling'], [destroyed, 'shock', 'shocked']])} at={P(420, FL, 1.15)} f={f} />
      <Phone x={600} y={1010} s={0.32} r={-6} amount="$" />
      {fizz.map((at, k) => { const p = fly(f, at, 20, 610, 980, 830, 720, 120); return <g key={k}>
        {p.t > 0 && p.t < 1 && <Digi x={p.x} y={p.y} s={lerp(0.6, 0.2, p.t)} o={1 - p.t * 0.6} />}
        <Burst x={830} y={720} t={span(f, at + 20, at + 34)} c={GOLD} r={110} n={8} />
        <Twinkles x={760} y={650} w={140} h={140} t={1 - span(f, at + 20, at + 40)} c="#FFFFFF" n={4} seed={k + 11} /></g> })}
      <Grade id="c11-g" tint="#FFE6A8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  // # banks create money when they lend and reduce it when loans are repaid: the bank's glass money tank fills as the
  // officer pulls LEND, then drains on REPAID
  const level = lerp(0.15, 0.85, easeInOut(span(f, lend - 6, lend + 30))) - lerp(0, 0.5, easeInOut(span(f, repaid - 6, repaid + 30)))
  return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
    <BranchHall id="c12" tellers={false} />
    <Tank x={540} y={1380} s={1.15} level={level} label="MONEY" />
    <Lever x={860} y={1420} s={1.0} v={f > reduce ? 0 : pop(f, lend, 10)} c={f > reduce ? CORAL : GREEN} />
    <Plate x={860} y={1100} w={170} text={f > reduce ? 'REPAID' : 'LEND'} bg={f > reduce ? CORAL : GREEN} ink="#FFFFFF" size={40} o={pop(f, lend, 8)} />
    <Cast who="tr3" pose={act(f, [[s20, 'present', 'smiling'], [lend, 'reachDown', 'smiling'], [reduce, 'explain', 'smiling']])} at={P(200, FL, 1.1)} f={f} />
    <Twinkles x={380} y={700} w={320} h={400} t={pop(f, lend + 10, 14)} c={GOLD} n={7} seed={12} />
    <Grade id="c12-g" tint="#E6FFF0" tintO={0.04} vig={0.28} />
  </Shot>
}

export const MCM_C = [
  makePiece('mc-lend', 'Story Short (who creates money): a corner shop where everyone pays by phone; a seesaw with a tiny cash tray up and a giant phone down; the bank server room with floating account cards; the branch loan desk; you apply for a $100,000 loan; the stamp slams APPROVED; your balance counts up to $101,240; a brand-new deposit block blooms over the desk with a NEW ribbon; savers\' piggy banks stay locked; you buy a house and the money hops to the seller\'s bank, SOLD; repayment ticks while blocks fizzle away; the money tank fills on LEND and drains on REPAID',
    { canvas: 'tall', mood: 'light', Component: McLend,
      beats: [...beat('s11', ['', 'today', 'physical', 'cash']), ...beat('s12', ['', 'digital', 'accounts']), ...beat('s13', ['', 'commercial', 'create', 'lending']),
        ...beat('s14', ['', 'apply', 'hundred', 'loan']), ...beat('s15', ['', 'approves', 'credits', 'dollars']), ...beat('s16', ['', 'created', 'new', 'deposit']),
        ...beat('s17', ['', "doesn't", 'transfer', 'savings']), ...beat('s18', ['', 'spend', 'moves', 'someone']), ...beat('s19', ['', 'repay', 'principal', 'gradually', 'destroyed']),
        ...beat('s20', ['', 'lend', 'reduce', 'repaid'])],
      scenes: [S('s11', 'shop', ['shelves', 'goods', 'counter', 'till', 'cashier', 'customers', 'phone']),
        S('s11:physical', 'seesaw', ['seesaw', 'cash tray', 'giant phone', 'labels']),
        S('s12', 'servers', ['server racks', 'lights', 'account cards', 'engineer']),
        S('s13', 'branch desk', ['windows', 'sign', 'clock', 'poster', 'tellers', 'loan officer', 'borrower', 'loan', 'deposit block']),
        S('s14', 'apply', ['window blinds', 'certificate', 'binders', 'plants', 'desk', 'form', 'officer', 'you']),
        S('s15', 'stamp', ['office', 'desk', 'form', 'stamp', 'burst']),
        S('s15:credits', 'balance', ['office', 'phone', 'sparkles', 'you']),
        S('s16', 'new deposit', ['branch', 'desk', 'screen', 'keyboard', 'deposit block', 'NEW ribbon', 'folder', 'officer', 'you']),
        S('s17', 'savers', ['deposit boxes', 'shelf', 'three piggy banks', 'locks', 'name tags', 'arrow', 'you', 'saver']),
        S('s18', 'house', ['hospital', 'school', 'road', 'house', 'sign', 'two phones', 'deposit block', 'seller', 'you']),
        S('s19', 'repay', ['kitchen', 'calendar', 'loan form', 'phone', 'blocks', 'sparkles', 'you']),
        S('s20', 'tank', ['branch', 'money tank', 'lever', 'sign', 'officer'])],
      sfx: [['s15:approves', 'thump', 0.4]] }),
]
