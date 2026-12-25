// ============================================================
// "How to Make a Financial Plan in 7 Steps" (2026-12-21) — STEP 4 (expensive debt, s24–s26), STEP 5 (goals, s27–s30),
// STEP 6 (investing, s31–s34), STEP 7 (monthly review, s35–s40). Shot per phrase, hard cuts, fresh paper-craft sets.
// NO PILE-UPS: debt cards line up in a payoff order, goal piggies stand in a row, plants grow in a row.
// Surprise beats: scissors snip the card and the debt bar shrinks; a red tidal wave of cards while you sail away on a
// PLAN raft; a funnel shares money between three piggies; an orchard tree grows coin fruit.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam, type At } from '../story/kit'
import {
  INK, SKY, SKY_D, SKY_L, SUN, SUN_D, SUN_L, TOM, TOM_D, TOM_L, LEAF, LEAF_D, LEAF_L, SAND, SAND_D, PAPER, LILAC, LILAC_D, NIGHT, WOODF, WOODF_D, GREY, BB,
  pop, spring, fin, push, wob, arc, Ground, Tag, Note, Coin, Env, Phone, Cal, Pot, Win, Room, Pendant, Table,
} from './kit'
import { StepCard } from './card'
import { P, beat, S } from './hook'
import { Piggy, Jar } from './stepsA'

// # a credit card
const Card: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; o?: number; label?: string }> = ({ x, y, s = 1, rot = 0, c = TOM, o = 1, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-100} y={-60} width={200} height={130} rx={16} fill="#00000026" />
    <rect x={-100} y={-66} width={200} height={130} rx={16} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-40} width={200} height={24} fill={INK} /><rect x={-80} y={4} width={40} height={30} rx={6} fill={SUN} stroke={INK} strokeWidth={3} />
    {label && <text x={60} y={40} textAnchor="middle" fill="#FFF" style={BB(34)}>{label}</text>}
  </g>
)

// ============================================================ STEP 4 — PAY OFF EXPENSIVE DEBT
// # shot 4b: make a plan: your debts pinned on a board in payoff order, highest interest first
const DebtPlan: React.FC<{ f: number; s26: number; plan: number; next: number }> = ({ f, s26, plan, next }) => {
  const hero = P(220, 1450, 1.2)
  const debts = [['24%', TOM], ['18%', SUN_D], ['9%', SKY]] as const
  return <Shot cam={push(f, s26, next, 560, 980, 1.04, 1.08)}>
    <Room id="fd1" wall={['#FFE0D0', '#FFF4EC']} pat="diamond" dado="#F8C8B4" />
    <rect x={380} y={260} width={620} height={860} rx={20} fill={WOODF_D} stroke={INK} strokeWidth={8} />
    <rect x={404} y={284} width={572} height={812} rx={10} fill="#E8C898" />
    <text x={690} y={360} textAnchor="middle" fill={INK} style={BB(64)}>PAYOFF PLAN</text>
    {debts.map(([r, c], i) => <g key={r} opacity={pop(f, s26 + 2 + i * 3, 6)}><Card x={600} y={500 + i * 210} s={0.9} c={c} /><circle cx={600} cy={430 + i * 210} r={10} fill={TOM} stroke={INK} strokeWidth={3} /><text x={760} y={520 + i * 210} fill={INK} style={BB(70)}>{r}</text><circle cx={460} cy={500 + i * 210} r={30} fill={PAPER} stroke={INK} strokeWidth={4} /><text x={460} y={514 + i * 210} textAnchor="middle" fill={INK} style={BB(40)}>{i + 1}</text></g>)}
    <Cast who="hero" pose={act(f, [[s26, 'think', 'thinking'], [plan, 'point', 'smiling']])} at={hero} f={f} />
    <Grade id="fd1-g" tint="#FFE0B0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 4c: pay it down: scissors snip the 24% card and the DEBT bar shrinks
const Snip: React.FC<{ f: number; pay: number; down: number; next: number }> = ({ f, pay, down, next }) => {
  const hero = P(260, 1450, 1.25)
  const snip = pop(f, pay + 4, 6)
  const bar = lerp(1, 0.35, fin(f, down, next))
  return <Shot cam={push(f, pay, next, 560, 980, 1.06, 1.1)}>
    <Room id="fd2" wall={['#E8DCFF', '#F8F2FF']} pat="dot" dado="#D0C0F4">
      <Win id="fd2-w" x={820} y={420} w={260} h={300} kind="day" blind={TOM} />
    </Room>
    <Cast who="hero" pose={act(f, [[pay, 'hold', 'smiling'], [down, 'fistPump', 'smiling']])} at={hero} f={f} />
    {/* the card splits in two halves */}
    <g transform="translate(640 880)"><g transform={`translate(${-60 * snip} ${40 * snip}) rotate(${-20 * snip})`}><clipPath id="fd2-l"><rect x={-110} y={-80} width={110} height={160} /></clipPath><g clipPath="url(#fd2-l)"><Card x={0} y={0} s={1.3} c={TOM} label="24%" /></g></g>
      <g transform={`translate(${60 * snip} ${60 * snip}) rotate(${25 * snip})`}><clipPath id="fd2-r"><rect x={0} y={-80} width={140} height={160} /></clipPath><g clipPath="url(#fd2-r)"><Card x={0} y={0} s={1.3} c={TOM} label="24%" /></g></g>
      {/* scissors */}
      <g transform={`translate(0 ${lerp(-160, -10, pop(f, pay, 5))})`}><path d={`M0 0 L${-30 + 30 * snip} -160`} stroke={GREY} strokeWidth={14} strokeLinecap="round" /><path d={`M0 0 L${30 - 30 * snip} -160`} stroke={GREY} strokeWidth={14} strokeLinecap="round" /><circle cx={-30} cy={30} r={28} fill="none" stroke={TOM_D} strokeWidth={12} /><circle cx={30} cy={30} r={28} fill="none" stroke={TOM_D} strokeWidth={12} /></g>
    </g>
    {/* the debt bar */}
    <g transform="translate(160 1200)"><rect x={0} y={0} width={760} height={70} rx={35} fill={PAPER} stroke={INK} strokeWidth={6} /><rect x={8} y={8} width={744 * bar} height={54} rx={27} fill={TOM} /><text x={380} y={52} textAnchor="middle" fill={INK} style={BB(50)}>DEBT</text></g>
    <Grade id="fd2-g" tint="#D0C0FF" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 4d: so you don't get drowned: a red wave of cards rises behind as you sail away on a PLAN raft
const Wave: React.FC<{ f: number; so: number; drowned: number; next: number }> = ({ f, so, drowned, next }) => {
  const rise = fin(f, so, drowned + 10)
  const sail = fin(f, drowned, next)
  return <Shot cam={push(f, so, next, 540, 980, 1.0, 1.05)}>
    <defs><linearGradient id="fd3-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB86A" /><stop offset="1" stopColor="#FFE6C0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#fd3-s)" />
    <circle cx={880} cy={360} r={110} fill="#FFF3A0" />
    {/* the debt wave, made of red cards, curling over on the left */}
    <g transform={`translate(0 ${lerp(500, 0, rise)})`}>
      <path d="M-40 1300 Q-40 700 220 560 Q420 470 520 620 Q420 600 380 700 Q340 820 460 1300Z" fill={TOM} stroke={INK} strokeWidth={8} />
      {Array.from({ length: 8 }, (_, i) => <Card key={i} x={80 + (i % 3) * 110} y={760 + Math.floor(i / 3) * 160} s={0.5} rot={i * 17 - 30} c={[TOM_D, '#E04A3A', '#FF8070'][i % 3]} />)}
      <path d="M240 580 Q330 560 400 600" stroke={PAPER} strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
    {/* calm blue sea ahead */}
    <rect x={0} y={1200} width={1080} height={720} fill={SKY} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${500 + i * 90} ${1260 + (i % 3) * 120} q30 -12 60 0`} stroke={SKY_L} strokeWidth={6} fill="none" />)}
    {/* the raft with a PLAN sail moving right, you aboard */}
    <g transform={`translate(${lerp(560, 760, sail)} ${1250 + wob(f, so, 6, 40)})`}>
      <rect x={-170} y={-10} width={340} height={44} rx={10} fill={WOODF} stroke={INK} strokeWidth={6} />
      {[-120, -40, 40, 120].map((lx) => <line key={lx} x1={lx} y1={-6} x2={lx} y2={30} stroke={WOODF_D} strokeWidth={4} />)}
      <rect x={80} y={-400} width={12} height={400} fill={INK} />
      <path d="M92 -390 Q220 -260 92 -110Z" fill={PAPER} stroke={INK} strokeWidth={6} /><text x={130} y={-230} textAnchor="middle" fill={LEAF_D} style={BB(54)}>PLAN</text>
      <Cast who="hero" pose={act(f, [[so, 'push', 'worried'], [drowned, 'relief', 'smiling']])} at={{ x: -40, y: -10, scale: 0.95 }} f={f} shadow={false} />
    </g>
    <Grade id="fd3-g" tint="#FFC890" tintO={0.04} vig={0.3} />
  </Shot>
}

const Ic4: React.FC = () => <g transform="translate(0 -80)"><Card x={0} y={0} s={0.8} c={TOM} /><path d="M-90 60 L90 -60" stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>

const PiS4: React.FC<PieceProps> = ({ f, c }) => {
  const s24 = c('s24'), s25 = c('s25'), s26 = c('s26'), plan = c('s26:plan'), pay = c('s26:pay'), down = c('s26:down'), so = c('s26:so'), drowned = c('s26:drowned'), end = c('s27')
  const shot = cut(f, [[s24, 'card'], [s26, 'plan'], [pay, 'snip'], [so, 'wave']] as [number, string][])
  if (shot === 'card') return <StepCard f={f} n={4} num={s24} title={s25} next={s26} name="PAY OFF DEBT" sky={['#E8DCFF', '#FFF0F6']} icon={<Ic4 />} id="k4" tagBg={TOM_L} />
  if (shot === 'plan') return <DebtPlan f={f} s26={s26} plan={plan} next={pay} />
  if (shot === 'snip') return <Snip f={f} pay={pay} down={down} next={so} />
  return <Wave f={f} so={so} drowned={drowned} next={end} />
}

// ============================================================ STEP 5 — SPLIT MONEY BETWEEN GOALS
// # one labelled cabinet drawer
const Drawer: React.FC<{ y: number; c: string; l: string; open: number }> = ({ y, c, l, open }) => (
  <g transform={`translate(${-60 * open} ${y})`}>
    <rect x={-190} y={0} width={380} height={200} rx={12} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-50} y={80} width={100} height={22} rx={11} fill={INK} />
    <text y={160} textAnchor="middle" fill={INK} style={BB(48)}>{l}</text>
  </g>
)

// # shot 5b: allocate your extra money: the spare notes slide into a GOALS drawer of a big paper cabinet
const Allocate: React.FC<{ f: number; s29: number; extra: number; next: number }> = ({ f, s29, extra, next }) => {
  const hero = P(260, 1450, 1.2)
  const ins = [extra, extra + 6, extra + 12].map((a) => Math.min(a, next - 12))
  return <Shot cam={push(f, s29, next, 560, 980, 1.06, 1.1)}>
    <Room id="fe1" wall={['#CFE6FF', '#EEF6FF']} pat="leaf" dado="#B8D4F4">
      <Win id="fe1-w" x={250} y={420} w={260} h={280} kind="day" blind={SUN} />
    </Room>
    {/* the cabinet with labelled drawers; GOALS slides open */}
    <g transform="translate(720 1270)">
      <rect x={-220} y={-760} width={440} height={760} rx={16} fill="#00000026" transform="translate(0 12)" />
      <rect x={-220} y={-760} width={440} height={760} rx={16} fill={SKY_D} stroke={INK} strokeWidth={7} />
      <Drawer y={-700} c={PAPER} l="BILLS" open={0} />
      <Drawer y={-470} c={LEAF_L} l="SAFETY" open={0} />
      <Drawer y={-240} c={SUN_L} l="GOALS" open={pop(f, extra - 4, 8)} />
    </g>
    <Cast who="hero" pose={act(f, [[s29, 'idle', 'smiling'], [extra, 'offer', 'smiling']])} at={hero} f={f} />
    {ins.map((a, i) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Note key={i} {...arc({ x: 400, y: 1020 }, { x: 660, y: 1050 }, t, 140)} s={0.7} rot={t * 30} /> : null })}
    <Grade id="fe1-g" tint="#D0E4FF" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 5c: your future goals and dreams: a dream board on the wall, photos pin up one by one, stars sparkle
const Dreams: React.FC<{ f: number; future: number; dreams: number; next: number }> = ({ f, future, dreams, next }) => {
  const hero = P(820, 1450, 1.2)
  return <Shot cam={push(f, future, next, 520, 960, 1.02, 1.08)}>
    <Room id="fe2" wall={['#FFE9A6', '#FFF8E0']} pat="dot" dado="#F6D88A" />
    <rect x={80} y={260} width={640} height={820} rx={18} fill={WOODF_D} stroke={INK} strokeWidth={8} />
    <rect x={104} y={284} width={592} height={772} rx={10} fill="#E8C898" />
    {[[250, 460, 'house'], [540, 420, 'shop'], [260, 820, 'beach'], [540, 860, 'grad']].map(([px, py, k], i) => <g key={i} transform={`translate(${px} ${py}) rotate(${[-6, 5, 4, -4][i]}) scale(${clamp01(spring(f, future + i * 4, 10))})`} opacity={pop(f, future + i * 4, 5)}>
      <rect x={-120} y={-110} width={240} height={220} fill={PAPER} stroke={INK} strokeWidth={5} /><rect x={-104} y={-94} width={208} height={160} fill={SKY_L} />
      {k === 'house' && <><rect x={-50} y={-20} width={100} height={80} fill={SUN_L} stroke={INK} strokeWidth={4} /><path d="M-64 -16 L0 -70 L64 -16Z" fill={TOM} stroke={INK} strokeWidth={4} /></>}
      {k === 'shop' && <><rect x={-70} y={-30} width={140} height={90} fill={PAPER} stroke={INK} strokeWidth={4} /><rect x={-70} y={-50} width={140} height={26} fill={LEAF} stroke={INK} strokeWidth={4} /></>}
      {k === 'beach' && <><rect x={-104} y={10} width={208} height={56} fill={SAND} /><circle cx={50} cy={-40} r={24} fill={SUN} /><path d="M-60 10 Q-40 -60 -10 -60" stroke={LEAF_D} strokeWidth={8} fill="none" /></>}
      {k === 'grad' && <><path d="M-60 -10 L0 -40 L60 -10 L0 20Z" fill={INK} /><rect x={-30} y={10} width={60} height={30} fill={INK} /></>}
      <circle cx={0} cy={-100} r={10} fill={TOM} stroke={INK} strokeWidth={3} />
    </g>)}
    {[[160, 330], [660, 320], [400, 640], [650, 1000]].map(([sx, sy], i) => { const t = pop(f, dreams + i * 3, 6); return <path key={i} d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z" transform={`translate(${sx} ${sy}) scale(${t})`} fill={SUN} stroke={INK} strokeWidth={3} /> })}
    <Cast who="hero" pose={act(f, [[future, 'lookFar', 'smiling'], [dreams, 'holdChest', 'smiling']])} at={hero} f={f} flip />
    <Tag x={400} y={1160} text="GOALS & DREAMS" bg={SUN} o={pop(f, dreams, 6)} s={0.85 * clamp01(spring(f, dreams, 10))} />
    <Grade id="fe2-g" tint="#FFE8A0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 5d: a funnel shares the money between three piggies in a row: HOUSE, BUSINESS, RETIREMENT
const Funnel: React.FC<{ f: number; s30: number; ats: number[]; next: number }> = ({ f, s30, ats, next }) => {
  const pigs = [{ x: 220, l: 'HOUSE', c: TOM_L }, { x: 540, l: 'BUSINESS', c: SUN_L }, { x: 860, l: 'RETIRE', c: LEAF_L }]
  return <Shot cam={push(f, s30, next, 540, 960, 1.0, 1.05)}>
    <Room id="fe3" wall={['#D8F0E0', '#F4FFF6']} floor={['#D9A56E', '#B9844E']} fy={1330} pat="leaf" />
    {/* the big paper funnel with three spouts */}
    <path d="M300 300 L780 300 L600 620 L480 620Z" fill={SKY} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <ellipse cx={540} cy={300} rx={240} ry={44} fill={SKY_D} stroke={INK} strokeWidth={6} />
    {pigs.map((p, i) => <path key={i} d={`M540 620 Q${(540 + p.x) / 2} 760 ${p.x} 900`} stroke={SKY_D} strokeWidth={36} fill="none" />)}
    {pigs.map((p, i) => <path key={`o${i}`} d={`M540 620 Q${(540 + p.x) / 2} 760 ${p.x} 900`} stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />)}
    {/* notes into the funnel, coins out to each pig on its word */}
    {Array.from({ length: 3 }, (_, k) => { const t = clamp01((f - (s30 + k * 5)) / 10); return t > 0 && t < 1 ? <Note key={k} x={440 + k * 100} y={lerp(120, 320, t)} s={0.6} rot={k * 20} /> : null })}
    {pigs.map((p, i) => { const t = clamp01((f - ats[i]) / 12); const pos = arc({ x: 540, y: 640 }, { x: p.x, y: 1040 }, t, 60); return <g key={p.l}>
      {t > 0 && t < 1 && <Coin x={pos.x} y={pos.y} s={1} spin={t * 6} />}
      <g transform={`translate(${p.x} 1300) scale(${1 + 0.08 * Math.sin(clamp01((f - ats[i] - 10) / 10) * Math.PI)})`}><Piggy x={0} y={0} s={0.95} c={p.c} /></g>
      <Tag x={p.x} y={1180} text={p.l} bg={p.c} s={0.6} o={pop(f, ats[i], 6)} />
    </g> })}
    <Grade id="fe3-g" tint="#E0FFE8" tintO={0.04} vig={0.26} />
  </Shot>
}

const Ic5: React.FC = () => <g transform="translate(0 -40)"><Piggy x={0} y={40} s={0.55} c={SUN_L} /></g>

const PiS5: React.FC<PieceProps> = ({ f, c }) => {
  const s27 = c('s27'), s28 = c('s28'), s29 = c('s29'), extra = c('s29:extra'), future = c('s29:future'), dreams = c('s29:dreams')
  const s30 = c('s30'), ats = [c('s30:house'), c('s30:business'), c('s30:retirement')], end = c('s31')
  const shot = cut(f, [[s27, 'card'], [s29, 'alloc'], [future, 'dreams'], [s30, 'funnel']] as [number, string][])
  if (shot === 'card') return <StepCard f={f} n={5} num={s27} title={s28} next={s29} name="SPLIT YOUR GOALS" sky={['#FFD8C8', '#FFF4EC']} icon={<Ic5 />} id="k5" tagBg={SUN_L} />
  if (shot === 'alloc') return <Allocate f={f} s29={s29} extra={extra} next={future} />
  if (shot === 'dreams') return <Dreams f={f} future={future} dreams={dreams} next={s30} />
  return <Funnel f={f} s30={s30} ats={ats} next={end} />
}

// ============================================================ STEP 6 — START INVESTING
// # shot 6b: money in savings: a calm, safe little vault room; the jar sits still behind glass (safety, ready to use)
const Safe: React.FC<{ f: number; s33: number; savings: number; next: number }> = ({ f, s33, savings, next }) => {
  const hero = P(260, 1450, 1.2)
  return <Shot cam={push(f, s33, next, 560, 980, 1.06, 1.1)}>
    <Room id="ff1" wall={['#CFE6FF', '#EEF6FF']} pat="diamond" dado="#B8D4F4" />
    <g transform="translate(700 760)">
      <rect x={-260} y={-380} width={520} height={720} rx={30} fill="#00000026" transform="translate(0 12)" />
      <rect x={-260} y={-380} width={520} height={720} rx={30} fill={GREY} stroke={INK} strokeWidth={8} />
      <rect x={-210} y={-330} width={420} height={500} rx={20} fill={SKY_L} stroke={INK} strokeWidth={6} />
      <Jar x={0} y={140} s={1.2} fill={0.6} label="SAVINGS" c={SKY} />
      <circle cx={0} cy={260} r={40} fill={SUN} stroke={INK} strokeWidth={5} /><rect x={-4} y={226} width={8} height={30} fill={INK} />
    </g>
    <Cast who="hero" pose={act(f, [[s33, 'present', 'smiling'], [savings, 'relief', 'smiling']])} at={hero} f={f} />
    <Tag x={700} y={1240} text="SAFE & READY" bg={SKY_L} o={pop(f, savings, 6)} s={0.8 * clamp01(spring(f, savings, 10))} />
    <Grade id="ff1-g" tint="#D0E4FF" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 6c: money invested for long-term growth: an orchard tree grows over the years and coin fruit ripens
const Grow: React.FC<{ f: number; m2: number; growth: number; purposes: number; next: number }> = ({ f, m2, growth, purposes, next }) => {
  const g = fin(f, m2, next)
  const years = ['2026', '2031', '2036', '2046']
  const yi = Math.min(3, Math.floor(g * 4))
  const hero = P(220, 1460, 1.05)
  return <Shot cam={push(f, m2, next, 540, 960, 1.0, 1.05)}>
    <defs><linearGradient id="ff2-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FC8FF" /><stop offset="1" stopColor="#E6F4FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#ff2-s)" />
    <circle cx={900} cy={260} r={90} fill="#FFF3A0" />
    <path d="M0 1260 Q540 1160 1080 1260 V1920 H0Z" fill="#8CCB8E" />
    {/* picket fence along the field */}
    {Array.from({ length: 16 }, (_, i) => <g key={i}><rect x={i * 70 + 10} y={1170} width={36} height={110} fill={PAPER} stroke={INK} strokeWidth={4} /><path d={`M${i * 70 + 10} 1170 l18 -22 l18 22`} fill={PAPER} stroke={INK} strokeWidth={4} /></g>)}
    {/* the tree grows */}
    <g transform={`translate(620 1300) scale(${lerp(0.25, 1, g)})`}>
      <rect x={-34} y={-520} width={68} height={520} rx={20} fill={WOODF_D} stroke={INK} strokeWidth={8} />
      <path d="M0 -360 L-160 -520 M0 -420 L170 -560" stroke={WOODF_D} strokeWidth={30} strokeLinecap="round" />
      {[[-200, -620, 170], [180, -660, 180], [0, -780, 220], [-60, -560, 150], [120, -520, 140]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? LEAF : LEAF_D} stroke={INK} strokeWidth={6} />)}
      {[[-200, -620], [160, -680], [0, -800], [-80, -520], [120, -520], [-30, -680], [220, -580]].map(([cx, cy], i) => <g key={i} opacity={pop(f, growth + i * 3, 6)}><Coin x={cx} y={cy} s={1.6} /></g>)}
    </g>
    <Cal x={160} y={480} s={0.95} top="YEAR" big={years[yi]} c={LEAF_D} />
    <Cast who="hero" pose={act(f, [[m2, 'lookFar', 'smiling'], [growth, 'celebrate', 'smiling']])} at={hero} f={f} />
    <Tag x={620} y={300} text="LONG-TERM GROWTH" bg={LEAF_L} o={pop(f, growth, 6)} s={0.85 * clamp01(spring(f, growth, 10))} />
    <Tag x={620} y={1420} text="DIFFERENT JOB" bg={SUN} o={pop(f, purposes, 6)} s={0.7 * clamp01(spring(f, purposes, 10))} />
    <Grade id="ff2-g" tint="#E0FFE8" tintO={0.03} vig={0.26} />
  </Shot>
}

// # one foundation block that drops into place on its cue
const Block: React.FC<{ f: number; a: number; x: number; c: string; l: string }> = ({ f, a, x, c, l }) => {
  const d = clamp01(spring(f, a, 10))
  return <g transform={`translate(${x} ${lerp(900, 1180, d)})`} opacity={pop(f, a, 4)}>
    <rect x={-92} y={0} width={184} height={90} rx={8} fill="#00000026" transform="translate(0 8)" />
    <rect x={-92} y={0} width={184} height={90} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <text y={58} textAnchor="middle" fill={INK} style={BB(l.length > 7 ? 32 : 40)}>{l}</text>
  </g>
}

// # shot 6d: once the foundation is in place: five solid blocks (steps 1–5) lay down as a concrete foundation
const Foundation: React.FC<{ f: number; s34: number; place: number; next: number }> = ({ f, s34, place, next }) => {
  const hero = P(900, 1250, 1.05)
  return <Shot cam={push(f, s34, next, 540, 980, 1.0, 1.05)}>
    <defs><linearGradient id="ff3-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC88A" /><stop offset="1" stopColor="#FFF0D8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#ff3-s)" />
    {/* a crane + a house outline drawn above the foundation (what will be built) */}
    <g opacity={0.9}>{/* a lattice tower crane holding a roof beam */}<rect x={110} y={360} width={60} height={900} fill="none" stroke={SUN_D} strokeWidth={10} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M110 ${360 + i * 100} L170 ${460 + i * 100}`} stroke={SUN_D} strokeWidth={6} />)}<rect x={60} y={320} width={700} height={40} fill={SUN} stroke={INK} strokeWidth={5} /><rect x={90} y={260} width={90} height={60} fill={TOM} stroke={INK} strokeWidth={5} /><line x1={620} y1={360} x2={620} y2={480} stroke={INK} strokeWidth={4} /><rect x={520} y={480} width={200} height={30} rx={6} fill={WOODF} stroke={INK} strokeWidth={4} /></g>
    <path d="M260 1060 L260 780 L540 600 L820 780 L820 1060" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="20 16" fill="none" />
    <rect x={0} y={1260} width={1080} height={660} fill="#C8A47A" />
    <Block f={f} a={s34} x={150} c={TOM} l="NET WORTH" />
    <Block f={f} a={s34 + 4} x={340} c={SUN} l="BUDGET" />
    <Block f={f} a={s34 + 8} x={530} c={LEAF} l="SAFETY" />
    <Block f={f} a={s34 + 12} x={720} c={SKY} l="NO DEBT" />
    <Block f={f} a={s34 + 16} x={910} c={LILAC} l="GOALS" />
    <Cast who="hero" pose={act(f, [[s34, 'present', 'smiling'], [place, 'thumbsUp', 'smiling']])} at={hero} f={f} flip />
    <Tag x={540} y={260} text="FOUNDATION" bg={SUN} o={pop(f, place, 6)} s={clamp01(spring(f, place, 10))} />
    <Grade id="ff3-g" tint="#FFE0A0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 6e: invest regularly, matched to your goals and risk: you water a row of plants each month; a RISK dial settles
const Water: React.FC<{ f: number; consider: number; regularly: number; risk: number; next: number }> = ({ f, consider, regularly, risk, next }) => {
  const xs = [380, 560, 740, 920]
  const pours = xs.map((_, i) => regularly + i * 6)
  const k = pours.filter((a) => f >= a).length
  const heroX = lerp(240, xs[Math.max(0, k - 1)] - 150, k > 0 ? 1 : 0)
  return <Shot cam={push(f, consider, next, 560, 980, 1.02, 1.07)}>
    <defs><linearGradient id="ff4-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FD0FF" /><stop offset="1" stopColor="#E6F2FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#ff4-s)" />
    <path d="M0 1200 Q540 1120 1080 1200 V1920 H0Z" fill="#8CCB8E" />
    {/* garden shed + calendar on its wall */}
    <g transform="translate(200 1200)"><rect x={-150} y={-360} width={300} height={360} fill={TOM_L} stroke={INK} strokeWidth={6} /><path d="M-170 -356 L0 -470 L170 -356Z" fill={TOM} stroke={INK} strokeWidth={6} /><rect x={-40} y={-200} width={80} height={200} fill={WOODF} stroke={INK} strokeWidth={5} /></g>
    <Cal x={200} y={1000} s={0.7} top="EVERY" big="MONTH" c={LEAF_D} />
    {/* the plant row growing a bit with every watering */}
    {xs.map((x, i) => { const g = f >= pours[i] ? lerp(0.7, 1.1, pop(f, pours[i], 14)) : 0.7; return <g key={x} transform={`translate(${x} 1300)`}>
      <path d="M-50 -80 L50 -80 L40 0 L-40 0Z" fill={[TOM, SUN, SKY, LILAC][i]} stroke={INK} strokeWidth={5} />
      <g transform={`scale(${g})`}><path d="M0 -80 V-260" stroke={LEAF_D} strokeWidth={10} />{[-1, 1].map((d) => <path key={d} d={`M0 -${170 + d * 20} q${d * 60} -40 ${d * 90} 0 q${-d * 40} 26 ${-d * 90} 0Z`} fill={LEAF} stroke={INK} strokeWidth={4} />)}<Coin x={0} y={-280} s={1} /></g>
    </g> })}
    <Cast who="hero" pose={act(f, [[consider, 'idle', 'smiling'], [regularly, 'offer', 'smiling']])} at={P(heroX, 1460, 1.05)} f={f} />
    {/* watering can in your hand pouring */}
    {k > 0 && <g transform={`translate(${heroX + 110} 1040) rotate(30)`}><rect x={-50} y={-40} width={100} height={80} rx={14} fill={SKY_D} stroke={INK} strokeWidth={5} /><path d="M50 -20 L110 -60" stroke={SKY_D} strokeWidth={14} />{[0, 1, 2].map((i) => <line key={i} x1={110 + i * 6} y1={-56} x2={130 + i * 10} y2={40} stroke={SKY_L} strokeWidth={4} />)}</g>}
    {/* the RISK dial */}
    <g transform="translate(800 460)" opacity={pop(f, risk - 8, 6)}>
      <rect x={-200} y={-150} width={400} height={240} rx={24} fill={PAPER} stroke={INK} strokeWidth={6} />
      <path d="M-150 40 A150 150 0 0 1 -50 -100" stroke={LEAF} strokeWidth={26} fill="none" /><path d="M-50 -100 A150 150 0 0 1 50 -100" stroke={SUN} strokeWidth={26} fill="none" /><path d="M50 -100 A150 150 0 0 1 150 40" stroke={TOM} strokeWidth={26} fill="none" />
      <rect x={-5} y={-120} width={10} height={150} rx={5} fill={INK} transform={`rotate(${lerp(-80, -10, fin(f, risk, next)) + wob(f, risk, 8, 20)} 0 30)`} /><circle cx={0} cy={30} r={14} fill={INK} />
      <text y={80} textAnchor="middle" fill={INK} style={BB(40)}>YOUR RISK</text>
    </g>
    <Grade id="ff4-g" tint="#E0FFE8" tintO={0.03} vig={0.26} />
  </Shot>
}

const Ic6: React.FC = () => <g transform="translate(0 -20)"><path d="M-50 -60 L50 -60 L40 0 L-40 0Z" fill={TOM} stroke={INK} strokeWidth={5} /><path d="M0 -60 V-180" stroke={LEAF_D} strokeWidth={8} /><Coin x={0} y={-200} s={1} /><path d="M0 -120 q50 -30 70 0 q-30 20 -70 0Z" fill={LEAF} stroke={INK} strokeWidth={4} /></g>

const PiS6: React.FC<PieceProps> = ({ f, c }) => {
  const s31 = c('s31'), s32 = c('s32'), s33 = c('s33'), savings = c('s33:savings'), m2 = c('s33:money#2'), growth = c('s33:growth'), purposes = c('s33:purposes')
  const s34 = c('s34'), place = c('s34:place'), consider = c('s34:consider'), regularly = c('s34:regularly'), risk = c('s34:risk'), end = c('s35')
  const shot = cut(f, [[s31, 'card'], [s33, 'safe'], [m2, 'grow'], [s34, 'found'], [consider, 'water']] as [number, string][])
  if (shot === 'card') return <StepCard f={f} n={6} num={s31} title={s32} next={s33} name="START INVESTING" sky={['#B8E8C8', '#E6F2FF']} icon={<Ic6 />} id="k6" tagBg={LEAF_L} />
  if (shot === 'safe') return <Safe f={f} s33={s33} savings={savings} next={m2} />
  if (shot === 'grow') return <Grow f={f} m2={m2} growth={growth} purposes={purposes} next={s34} />
  if (shot === 'found') return <Foundation f={f} s34={s34} place={place} next={consider} />
  return <Water f={f} consider={consider} regularly={regularly} risk={risk} next={end} />
}

// ============================================================ STEP 7 — REVIEW EVERY MONTH
// # shot 7b: spending too much? your phone's spending bars, the tallest one flashes red
const Spend: React.FC<{ f: number; s37: number; much: number; next: number }> = ({ f, s37, much, next }) => {
  const bars = [60, 90, 70, 150]
  return <Shot cam={push(f, s37, next, 540, 960, 1.0, 1.05)}>
    <Room id="fg1" wall={['#FFE0D0', '#FFF4EC']} pat="dot" dado="#F8C8B4"><Win id="fg1-w" x={820} y={420} w={260} h={300} kind="gold" blind={TOM} /></Room>
    <Phone x={540} y={1020} s={2.6} rot={-3} glow={1}>
      <rect x={-62} y={-116} width={124} height={36} fill={TOM} /><text y={-90} textAnchor="middle" fill="#FFF" style={BB(22)}>SPENDING</text>
      {bars.map((h, i) => { const hh = h * pop(f, s37 + i * 3, 8) * 0.6; return <rect key={i} x={-48 + i * 26} y={80 - hh} width={18} height={hh} rx={3} fill={i === 3 && f >= much ? TOM : SKY} /> })}
      {f >= much && <path d="M38 -10 l-10 18 h20Z" fill={SUN} stroke={INK} strokeWidth={2} opacity={pop(f, much, 4)} />}
      <line x1={-52} y1={80} x2={56} y2={80} stroke={INK} strokeWidth={2} />
    </Phone>
    <Grade id="fg1-g" tint="#FFE0B0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 7c: savings growing? a jar on the windowsill fills, a green arrow climbs
const Growing: React.FC<{ f: number; s38: number; growing: number; next: number }> = ({ f, s38, growing, next }) => {
  const hero = P(300, 1450, 1.2)
  return <Shot cam={push(f, s38, next, 560, 980, 1.06, 1.1)}>
    <Room id="fg2" wall={['#D8F0E0', '#F4FFF6']} pat="leaf" dado="#BFE6CC"><Win id="fg2-w" x={720} y={520} w={420} h={420} kind="day" blind={LEAF} /></Room>
    <Jar x={720} y={1000} s={1.1} fill={lerp(0.3, 0.9, fin(f, growing, next))} label="SAVINGS" c={LEAF} />
    <path d={`M560 1100 L${lerp(560, 900, fin(f, growing, next))} ${lerp(1100, 700, fin(f, growing, next))}`} stroke={LEAF_D} strokeWidth={18} strokeLinecap="round" />
    <Cast who="hero" pose={act(f, [[s38, 'lookFar', 'thinking'], [growing, 'fistPump', 'smiling']])} at={hero} f={f} />
    <Pot x={980} y={1270} s={1.2} c={SKY} />
    <Grade id="fg2-g" tint="#E0FFE8" tintO={0.03} vig={0.26} />
  </Shot>
}

// # shot 7d: closer to your goals? your pin hops along the map path toward the goal flag
const Closer: React.FC<{ f: number; s39: number; goals: number; next: number }> = ({ f, s39, goals, next }) => {
  const t = fin(f, s39, next)
  const pts = [[220, 1300], [380, 1100], [560, 1140], [700, 900], [840, 700]]
  const seg = Math.min(3, Math.floor(t * 4)), u = t * 4 - seg
  const px = lerp(pts[seg][0], pts[seg + 1][0], u), py = lerp(pts[seg][1], pts[seg + 1][1], u) - Math.sin(u * Math.PI) * 40
  return <Shot cam={push(f, s39, next, 540, 980, 1.0, 1.05)}>
    <rect x={0} y={0} width={1080} height={1920} fill={SAND} />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M0 ${i * 100} H1080`} stroke={SAND_D} strokeWidth={2} opacity={0.5} />)}
    <path d="M0 1500 Q300 1380 560 1460 T1080 1420 V1920 H0Z" fill="#9AD8A8" />
    <path d="M600 200 Q700 400 620 560 Q540 700 760 820" stroke={SKY} strokeWidth={50} fill="none" />
    {[[180, 500], [300, 380], [880, 1100], [120, 900], [960, 400], [420, 640], [240, 1150], [980, 980], [80, 300], [470, 300], [900, 1250], [340, 860]].map(([tx, ty], i) => <path key={i} d={`M${tx} ${ty} l-34 64 h68Z`} fill={LEAF_D} stroke={INK} strokeWidth={4} />)}
    {/* paper mountains, a lake, little farm houses and fields across the map */}
    <path d="M0 220 L120 80 L220 200 L330 60 L460 220Z" fill="#C8B6E8" stroke={INK} strokeWidth={5} /><path d="M100 100 L120 80 L140 100Z M310 80 L330 60 L350 80Z" fill="#FFF" />
    <ellipse cx={260} cy={720} rx={130} ry={70} fill={SKY_L} stroke={SKY} strokeWidth={6} />
    {[[960, 560, 'fieldA'], [120, 1050, 'fieldB'], [860, 1300, 'fieldC']].map(([fx, fy], i) => <g key={i}><rect x={Number(fx) - 90} y={Number(fy) - 60} width={180} height={120} rx={8} fill={i % 2 ? '#F6D88A' : '#B8E0A0'} stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((r) => <line key={r} x1={Number(fx) - 80} y1={Number(fy) - 40 + r * 28} x2={Number(fx) + 80} y2={Number(fy) - 40 + r * 28} stroke="#00000022" strokeWidth={4} />)}</g>)}
    {[[520, 1260], [660, 1180], [300, 1360], [760, 520]].map(([hx, hy], i) => <g key={i} transform={`translate(${hx} ${hy})`}><rect x={-30} y={-30} width={60} height={40} fill={PAPER} stroke={INK} strokeWidth={4} /><path d="M-38 -28 L0 -58 L38 -28Z" fill={[TOM, SKY, LILAC, SUN_D][i]} stroke={INK} strokeWidth={4} /></g>)}
    <g transform="translate(980 180)"><circle r={60} fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M0 -50 L12 0 L0 50 L-12 0Z" fill={TOM} stroke={INK} strokeWidth={3} /><text y={-66} textAnchor="middle" fill={INK} style={BB(30)}>N</text></g>
    <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} stroke={TOM} strokeWidth={12} fill="none" strokeDasharray="26 20" />
    <g transform="translate(840 700)"><rect x={-5} y={-130} width={10} height={130} fill={INK} /><path d="M5 -130 L100 -100 L5 -70Z" fill={SUN} stroke={INK} strokeWidth={4} /><Tag x={20} y={-190} text="GOAL" bg={SUN} s={0.7} /></g>
    <g transform={`translate(${px} ${py})`}><path d="M0 0 C-44 -56 -44 -110 0 -110 C44 -110 44 -56 0 0Z" fill={TOM} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-72} r={16} fill={PAPER} /></g>
    <Tag x={340} y={300} text="CLOSER?" bg={PAPER} o={pop(f, goals, 6)} s={0.9 * clamp01(spring(f, goals, 10))} />
    <Grade id="fg3-g" tint="#FFE8A0" tintO={0.03} vig={0.3} />
  </Shot>
}

// # shot 7e: adjust when you need to: you turn the knobs on a big paper control panel; the needles settle in the green
const Adjust: React.FC<{ f: number; s40: number; next: number }> = ({ f, s40, next }) => {
  const hero = P(250, 1450, 1.2)
  const t = fin(f, s40, next)
  return <Shot cam={push(f, s40, next, 560, 980, 1.06, 1.1)}>
    <Room id="fg4" wall={['#CFE6FF', '#EEF6FF']} pat="dot" dado="#B8D4F4" />
    <g transform="translate(680 820)">
      <rect x={-300} y={-380} width={600} height={620} rx={30} fill="#00000026" transform="translate(0 12)" />
      <rect x={-300} y={-380} width={600} height={620} rx={30} fill={SKY_D} stroke={INK} strokeWidth={8} />
      {['SPEND', 'SAVE', 'INVEST'].map((l, i) => <g key={l} transform={`translate(${-180 + i * 180} -170)`}>
        <circle r={70} fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M-50 20 A55 55 0 0 1 50 20" stroke={LEAF} strokeWidth={12} fill="none" />
        <rect x={-4} y={-56} width={8} height={60} rx={4} fill={TOM} transform={`rotate(${lerp([60, -60, -40][i], 0, t)})`} /><circle r={8} fill={INK} />
        <text y={110} textAnchor="middle" fill={PAPER} style={BB(38)}>{l}</text>
        <g transform={`translate(0 190) rotate(${lerp(0, [-90, 90, 60][i], t)})`}><circle r={40} fill={SUN} stroke={INK} strokeWidth={5} /><rect x={-6} y={-40} width={12} height={30} fill={INK} /></g>
      </g>)}
    </g>
    <Cast who="hero" pose={act(f, [[s40, 'push', 'thinking'], [s40 + 12, 'thumbsUp', 'smiling']])} at={hero} f={f} />
    <Grade id="fg4-g" tint="#D0E4FF" tintO={0.04} vig={0.28} />
  </Shot>
}

const Ic7: React.FC = () => <g transform="translate(0 -40)"><Cal x={0} y={-40} s={0.75} top="EVERY" big="✓" c={LEAF_D} /></g>

const PiS7: React.FC<PieceProps> = ({ f, c }) => {
  const s35 = c('s35'), s36 = c('s36'), s37 = c('s37'), much = c('s37:much'), s38 = c('s38'), growing = c('s38:growing'), s39 = c('s39'), goals = c('s39:goals'), s40 = c('s40'), end = c('s41')
  const shot = cut(f, [[s35, 'card'], [s37, 'spend'], [s38, 'grow'], [s39, 'closer'], [s40, 'adjust']] as [number, string][])
  if (shot === 'card') return <StepCard f={f} n={7} num={s35} title={s36} next={s37} name="MONTHLY REVIEW" sky={['#FFB86A', '#FFE9C0']} icon={<Ic7 />} id="k7" tagBg={SUN_L} />
  if (shot === 'spend') return <Spend f={f} s37={s37} much={much} next={s38} />
  if (shot === 'grow') return <Growing f={f} s38={s38} growing={growing} next={s39} />
  if (shot === 'closer') return <Closer f={f} s39={s39} goals={goals} next={s40} />
  return <Adjust f={f} s40={s40} next={end} />
}

export const FP_STEPS_B = [
  makePiece('fp-s4', 'Step 4 pay off expensive debt: you climb stair 4 and a crossed-out card pops up; a PAYOFF PLAN board with your cards in order 24%, 18%, 9%; scissors snip the 24% card in two and the DEBT bar shrinks; a red tidal wave of cards curls up behind as you sail away on a raft with a PLAN sail',
    { canvas: 'tall', mood: 'light', Component: PiS4,
      beats: [...beat('s24', ['']), ...beat('s25', ['', 'expensive']), ...beat('s26', ['', 'plan', 'pay', 'down', 'so', 'drowned'])],
      scenes: [
        S('s24', 'stair four', ['staircase', 'hills', 'clouds', 'card icon']),
        S('s26', 'payoff plan board', ['cork board', 'credit cards', 'interest rates', 'order numbers']),
        S('s26:pay', 'scissors snip', ['scissors', 'split card', 'debt bar', 'window']),
        S('s26:so', 'debt wave raft', ['red card wave', 'raft', 'plan sail', 'sea', 'sun']),
      ], sfx: [] }),
  makePiece('fp-s5', 'Step 5 split your goals: you climb stair 5 and a piggy pops up; spare notes slide into the GOALS drawer of a paper cabinet; a dream board pins up a house, a shop, a beach and a graduation cap while stars sparkle; a big funnel shares coins into three piggies in a row, HOUSE, BUSINESS, RETIRE',
    { canvas: 'tall', mood: 'light', Component: PiS5,
      beats: [...beat('s27', ['']), ...beat('s28', ['', 'between', 'goals']), ...beat('s29', ['', 'extra', 'future', 'dreams']), ...beat('s30', ['', 'house', 'business', 'retirement'])],
      scenes: [
        S('s27', 'stair five', ['staircase', 'hills', 'clouds', 'piggy icon']),
        S('s29', 'goals drawer', ['cabinet', 'drawers', 'notes', 'window']),
        S('s29:future', 'dream board', ['cork board', 'dream photos', 'stars', 'pins']),
        S('s30', 'funnel piggies', ['funnel', 'three piggies', 'coins', 'spouts']),
      ], sfx: [] }),
  makePiece('fp-s6', 'Step 6 start investing: you climb stair 6 and a coin sapling pops up; a calm vault holds your SAVINGS jar, SAFE & READY; an orchard tree grows over the years 2026 to 2046 and coin fruit ripens, LONG-TERM GROWTH; five blocks NET WORTH, BUDGET, SAFETY, NO DEBT, GOALS drop into a FOUNDATION; you water a row of coin plants every month while a YOUR RISK dial settles',
    { canvas: 'tall', mood: 'light', Component: PiS6,
      beats: [...beat('s31', ['', 'six']), ...beat('s32', ['', 'investing']), ...beat('s33', ['', 'savings', 'money#2', 'growth', 'purposes']), ...beat('s34', ['', 'place', 'consider', 'regularly', 'match', 'risk'])],
      scenes: [
        S('s31', 'stair six', ['staircase', 'hills', 'clouds', 'sapling icon']),
        S('s33', 'savings vault', ['vault', 'savings jar', 'dial', 'wallpaper']),
        S('s33:money#2', 'coin tree', ['tree', 'coin fruit', 'fence', 'year calendar', 'sun']),
        S('s34', 'foundation blocks', ['foundation blocks', 'crane', 'house outline', 'ground']),
        S('s34:consider', 'watering plants', ['plant row', 'watering can', 'shed', 'risk dial', 'calendar']),
      ], sfx: [] }),
  makePiece('fp-s7', 'Step 7 monthly review: you climb stair 7 and a checked calendar pops up; your phone spending bars, the tallest flashes red; a savings jar on the windowsill fills and a green arrow climbs; your pin hops along a map path toward the GOAL flag; you turn the knobs on a paper control panel until SPEND, SAVE, INVEST needles settle',
    { canvas: 'tall', mood: 'light', Component: PiS7,
      beats: [...beat('s35', ['']), ...beat('s36', ['', 'every']), ...beat('s37', ['', 'much']), ...beat('s38', ['', 'growing']), ...beat('s39', ['', 'goals']), ...beat('s40', [''])],
      scenes: [
        S('s35', 'stair seven', ['staircase', 'hills', 'clouds', 'calendar icon']),
        S('s37', 'spending phone', ['phone', 'bar chart', 'warning', 'window']),
        S('s38', 'growing jar', ['jar', 'arrow', 'window', 'plant']),
        S('s39', 'map pin goal', ['map', 'path', 'pin', 'goal flag', 'trees', 'river']),
        S('s40', 'control panel', ['control panel', 'dials', 'knobs', 'wallpaper']),
      ], sfx: [] }),
]
