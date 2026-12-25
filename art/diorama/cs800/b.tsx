// ============================================================
// "How to Get an 800 Credit Score": STEP ONE (s2–s5, morning kitchen) + STEP TWO (s6–s9, golden-hour study).
// Every title shot happens on the hook's stair: you climb one step and the score dial over the door ticks up.
// Step one: the SCORE CAKE (your score cut into its real slices; payment history = the biggest, 35%), a LATE stamp on
// day 30 that you cannot rub off the credit report for seven calendar years, and the autopay toggles flipping on.
// Step two: three neighbours with 800+ badges and their nearly empty LIMIT jugs (≈7%), a $5,000 jug that only takes
// $350, and paying before the circled statement date so the report shows a low balance.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, cut, Cast, Shot, Grade, type At } from '../story/kit'
import { INK, GOLD, GREEN, RED, TERRA, BLUE0, BLUE1, PLUM, PLUM2, SAGE2, STEEL2, PAPER, BB, Glow, pop, spring, tw, fly, money, ScoreDial, CCard, Toggle, Phone, Report, StepSign, ScoreCake, Calendar, LimitJug, Cash, Stamp, Check, Pill, Burst, Sparkles, scoreColor } from './kit'
import { FL, Atrium, STAIR, Kitchen, KTable, TABLE_Y, Study, DESK_Y } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// ============================================================ shared: the STEP title on the stair
// # you hop up from step n-1 to step n; the sign swings in; the dial ticks from `from` to `to`
export const StairTitle: React.FC<{ id: string; f: number; at: number; n: number; word: string; col: string; from: number; to: number; children?: React.ReactNode }> = ({ id, f, at, n, word, col, from, to, children }) => {
  const lit = [0, 1, 2, 3].map((i) => (i < n - 1 ? 1 : i === n - 1 ? pop(f, at + 8, 6) : 0))
  const prev = n === 1 ? { x: 640, y: FL } : { x: STAIR[n - 2].x1 - 100, y: STAIR[n - 2].top }
  const dest = { x: STAIR[n - 1].x1 - 100, y: STAIR[n - 1].top }
  const hop = fly(f, at, 10, prev.x, prev.y, dest.x, dest.y, 90)
  const pose = act(f, [[at, 'jump', 'smiling'], [at + 10, 'fistPump', 'smiling'], [at + 26, 'pointUp', 'smiling']])
  const score = lerp(from, to, tw(f, at + 12, 16))
  const sc = 1.22 - (n - 1) * 0.04
  return <Shot cam={still()}>
    <Atrium id={id} t={f} lit={lit} />
    <g>
      <path d="M800 200 L860 160 L920 200" stroke={INK} strokeWidth={4} fill="none" />
      <ScoreDial x={860} y={330} s={0.55} score={score} id={`${id}-d`} t={f} glow={pop(f, at + 12, 8) * (1 - pop(f, at + 40, 20))} />
      {to > from && <Pill x={860} y={150} text={`+${to - from}`} k={pop(f, at + 26, 6)} bg={GREEN} ink="#FFFFFF" size={46} />}
    </g>
    <StepSign x={320} y={400} k={pop(f, at, 10)} n={String(n)} word={word} col={col} t={f - at} />
    {children}
    <Cast who="hero" pose={pose} at={P(hop.x, hop.y, sc)} f={f} />
    <Burst x={dest.x} y={dest.y - 10} r={110} k={(f - at - 10) / 14} c={GOLD} />
    <Grade id={`${id}-g`} tint="#FFB86B" tintO={0.05} vig={0.32} />
  </Shot>
}

// # a big hand holding a phone from the bottom of frame (close-ups)
const HandPhone: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; glow?: number }> = ({ x, y, s = 1, r = 0, children, glow }) => (
  <g>
    <Phone x={x} y={y} s={s} r={r} glow={glow}>{children}</Phone>
  </g>
)

// ============================================================ STEP ONE (s2–s5)
const CsStep1: React.FC<PieceProps> = ({ f, c }) => {
  const s2 = c('s2'), s3 = c('s3'), pay = c('s3:payment'), pct = c('s3:percent'), more = c('s3:more'), s4 = c('s4'), late = c('s4:late'), stay = c('s4:stay'), seven = c('s4:seven'), years = c('s4:years'), s5 = c('s5'), auto = c('s5:autopay'), min = c('s5:minimum'), every = c('s5:every'), card = c('s5:card')
  const which = cut(f, [[s2, 'title'], [s3, 'cake'], [s4, 'cal'], [stay, 'report'], [s5, 'phone']])

  if (which === 'title') return <StairTitle id="t1" f={f} at={s2} n={1} word="NEVER LATE" col={RED} from={640} to={640} />

  if (which === 'cake') {
    const hero = P(860, FL, 1.2)
    const pose = act(f, [[s3, 'explain', 'smiling'], [pay, 'point', 'smiling'], [pct, 'taDa', 'smiling'], [more, 'pointUp', 'smug']])
    const lift = tw(f, pay, 12)
    const others = 1 - 0.35 * tw(f, more, 12)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.04, tw(f, s3, s4 - s3)) }}>
      <Kitchen id="k1" t={f} table={false} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <KTable x0={20} x1={760} />
      <g opacity={1}>
        <ScoreCake x={380} y={TABLE_Y - 170} s={0.95 * spring(f, s3, 12)} lit={0} lift={lift} t={f} pctK={spring(f, pct, 10)} />
        {/* dim the other slices when "more than anything else" */}
        {others < 1 && <ellipse cx={380} cy={TABLE_Y - 170} rx={250} ry={124} fill="#FFF6E6" opacity={(1 - others) * 0.9} transform="translate(30 20)" />}
      </g>
      <Pill x={380} y={TABLE_Y - 470} text="PAYMENT HISTORY" k={pop(f, pay + 6, 8)} bg={GOLD} size={50} />
      <Pill x={380} y={TABLE_Y + 120} text="BIGGEST SLICE" k={pop(f, more + 4, 8)} bg={INK} ink={GOLD} size={46} r={-3} />
      {/* mug + napkin on the table for life */}
      <g><rect x={640} y={TABLE_Y - 60} width={50} height={60} rx={8} fill={TERRA} stroke={INK} strokeWidth={5} /><path d="M690 1105 q22 0 0 30" stroke={INK} strokeWidth={5} fill="none" /></g>
      <Grade id="k1-g" tint="#FFB86B" tintO={0.06} vig={0.3} />
    </Shot>
  }

  if (which === 'cal') {
    const hero = P(830, FL, 1.2)
    const pose = act(f, [[s4, 'point', 'neutral'], [late, 'shock', 'shocked']])
    const shake = f >= late && f < late + 10 ? Math.sin((f - late) * 2) * 6 * (1 - (f - late) / 10) : 0
    return <Shot cam={still()}>
      <Kitchen id="k2" t={f} />
      <g transform={`translate(${shake} 0)`}>
        <Calendar x={360} y={560} s={1.15} month="MARCH" marks={{ 1: 'check', 2: 'check', 30: 'late' }} markK={{ 30: spring(f, late, 10) }} />
        <path d="M360 260 V290" stroke={INK} strokeWidth={4} /><circle cx={360} cy={258} r={8} fill={STEEL2} />
      </g>
      {/* the bill on the table: due on the 1st, paid the 30th */}
      <g transform="translate(330 1120) rotate(-4)"><rect x={-120} y={-60} width={240} height={110} rx={8} fill={PAPER} stroke={INK} strokeWidth={5} /><text x={0} y={-14} textAnchor="middle" fill={INK} style={BB(34, 2)}>CARD BILL</text><text x={0} y={30} textAnchor="middle" fill={RED} style={BB(34, 2)}>DUE THE 1ST</text></g>
      <Stamp x={360} y={860} s={0.85} text="30 DAYS LATE" k={pop(f, late + 4, 6)} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Burst x={460} y={830} r={120} k={(f - late) / 14} c={RED} />
      <Grade id="k2-g" tint="#FFB86B" tintO={0.06} vig={0.34} />
    </Shot>
  }

  if (which === 'report') {
    // # the late mark on your credit report, and the years tick by while it stays
    const yr = 2026 + Math.min(7, Math.floor(Math.max(0, f - seven + 4) / 4))
    const rub = f >= stay && f < seven ? Math.sin((f - stay) / 2) * 40 : 0
    return <Shot cam={still()}>
      <Kitchen id="k3" t={f} table={false} />
      <rect x={0} y={0} width={1080} height={1920} fill="#2B1F33" opacity={0.25} />
      <Report x={540} y={820} s={1.45} r={-2}>
        <text x={-150} y={-120} fill={STEEL2} style={BB(30, 2)}>ACCOUNT  ·  CARD ****4821</text>
        {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((m, i) => <g key={m}>
          <text x={-150 + i * 56} y={-60} fill={STEEL2} style={BB(24, 1)}>{m}</text>
          <circle cx={-136 + i * 56} cy={-20} r={20} fill={i === 2 ? RED : GREEN} stroke={INK} strokeWidth={3} />
          {i === 2 && <text x={-136 + i * 56} y={-11} textAnchor="middle" fill="#FFFFFF" style={BB(24)}>30</text>}
        </g>)}
        <rect x={-160} y={30} width={320} height={70} rx={10} fill="#FFE3DF" stroke={RED} strokeWidth={4} />
        <text x={0} y={78} textAnchor="middle" fill={RED} style={BB(40, 2)}>30 DAYS LATE</text>
        {[130, 170, 210].map((ly) => <path key={ly} d={`M-150 ${ly} H150`} stroke="#DDD3C4" strokeWidth={8} strokeLinecap="round" />)}
      </Report>
      {/* the eraser that can't rub it out */}
      {f < seven && <g transform={`translate(${560 + rub} ${930}) rotate(-20)`} opacity={pop(f, stay, 6)}><rect x={-70} y={-34} width={140} height={68} rx={12} fill="#FF9BB0" stroke={INK} strokeWidth={6} /><rect x={-70} y={-34} width={60} height={68} rx={12} fill={BLUE0} stroke={INK} strokeWidth={6} /></g>}
      {f >= stay + 6 && f < seven && <Pill x={800} y={1120} text="STILL THERE" k={pop(f, stay + 6, 6)} bg={RED} ink="#FFFFFF" size={44} r={6} />}
      {/* the years flip on a desk calendar block */}
      {f >= seven - 4 && <g transform="translate(540 300)">
        <rect x={-170} y={-80} width={340} height={150} rx={18} fill={INK} />
        <text y={42} textAnchor="middle" fill={GOLD} style={BB(120, 6)}>{yr}</text>
        <Pill x={0} y={130} text={`${yr - 2026} OF 7 YEARS`} k={pop(f, years, 6)} bg={GOLD} size={40} />
      </g>}
      <Grade id="k3-g" tint="#FFB86B" tintO={0.04} vig={0.45} />
    </Shot>
  }

  // phone: autopay on for the minimum payment, every card
  const rows = [[PLUM, PLUM2], [BLUE0, BLUE1], ['#2FBF71', '#1E8C52']] as [string, string][]
  const onAt = [min, every, card]
  return <Shot cam={still()}>
    <Kitchen id="k4" t={f} />
    <rect x={0} y={0} width={1080} height={1920} fill="#FFF6E6" opacity={0.3} />
    <HandPhone x={540} y={820} s={1.5} glow={pop(f, auto, 10)}>
      <text x={0} y={-230} textAnchor="middle" fill={INK} style={BB(52, 3)}>AUTOPAY</text>
      <rect x={-130} y={-200} width={260} height={50} rx={12} fill={f >= min ? '#E2F7EB' : '#EEF0F5'} />
      <text x={0} y={-164} textAnchor="middle" fill={f >= min ? GREEN : STEEL2} style={BB(32, 2)}>MINIMUM PAYMENT</text>
      {rows.map((col, i) => {
        const on = pop(f, onAt[i], 6)
        return <g key={i} transform={`translate(0 ${-70 + i * 120})`}>
          <rect x={-140} y={-50} width={280} height={100} rx={16} fill="#FFFFFF" stroke="#E1E4EC" strokeWidth={4} />
          <CCard x={-80} y={0} s={0.28} col={col} mood={on > 0.5 ? 'happy' : 'calm'} t={f} />
          <Toggle x={80} y={0} on={on} s={0.9} />
        </g>
      })}
      {f >= card + 8 && <Check x={0} y={250} s={1} k={spring(f, card + 8, 10)} />}
    </HandPhone>
    <Sparkles x={300} y={400} w={480} h={700} t={f} n={8} c={GOLD} o={pop(f, card + 8, 10)} />
    <Grade id="k4-g" tint="#FFB86B" tintO={0.05} vig={0.36} />
  </Shot>
}

// ============================================================ STEP TWO (s6–s9)
const CsStep2: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), s7 = c('s7'), scores = c('s7:scores'), use = c('s7:use'), seven = c('s7:seven'), avg = c('s7:average'), s8 = c('s8'), lim = c('s8:limit'), three = c('s8:three'), fifty = c('s8:fifty'), s9 = c('s9'), before = c('s9:before'), stmt = c('s9:statement'), low = c('s9:low'), report = c('s9:report')
  const which = cut(f, [[s6, 'title'], [s7, 'people'], [s8, 'jug'], [s9, 'pay'], [low, 'report']])

  if (which === 'title') return <StairTitle id="t2" f={f} at={s6} n={2} word="LOW BALANCES" col={GREEN} from={640} to={700} />

  if (which === 'people') {
    // # three neighbours with 800+ score badges; each one's LIMIT jug barely has anything in it
    const ppl: { who: string; x: number; sc: number; score: number }[] = [{ who: 'roomie', x: 150, sc: 1.0, score: 805 }, { who: 'hero', x: 490, sc: 1.05, score: 812 }, { who: 'parent', x: 830, sc: 1.0, score: 826 }]
    const fill = 0.07 * tw(f, use, 14)
    return <Shot cam={still()}>
      <Study id="st1" t={f} />
      {ppl.map((p, i) => {
        const pose = act(f, [[s7, 'idle', 'smiling'], [scores + i * 3, 'thumbsUp', 'smiling'], [use, 'present', 'smiling'], [avg, 'nodA', 'smiling', 'nodB', 14]])
        const k = spring(f, scores + i * 4, 10)
        return <g key={p.who}>
          <Cast who={p.who} pose={pose} at={P(p.x, FL, p.sc)} f={f} seed={i + 2} />
          {k > 0 && <ScoreDial x={p.x} y={700} s={0.42 * k} score={p.score} id={`st1-d${i}`} t={f} label={false} />}
          <LimitJug x={p.x + 150} y={FL} s={0.5} fill={fill} top="LIMIT" mark={0.07} t={f + i * 7} o={pop(f, use - 4, 8)} />
        </g>
      })}
      <Pill x={540} y={1000} text="ONLY ~7% USED" k={pop(f, seven + 6, 8)} bg={GREEN} ink="#FFFFFF" size={56} />
      <Grade id="st1-g" tint="#FFB86B" tintO={0.06} vig={0.32} />
    </Shot>
  }

  if (which === 'jug') {
    // # a $5,000 jug on the desk takes only $350
    const pour = fly(f, three - 4, 14, 900, 600, 470, 640, 40)
    const fill = 0.07 * tw(f, three + 6, 16)
    const bal = Math.round(lerp(0, 350, tw(f, three + 6, 16)))
    const hero = P(860, FL, 1.2)
    const pose = act(f, [[s8, 'present', 'smiling'], [three - 4, 'offer', 'smiling'], [fifty, 'thumbsUp', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.04, tw(f, s8, s9 - s8)) }}>
      <Study id="st2" t={f} />
      <LimitJug x={440} y={DESK_Y} s={1.15} w={260} h={460} fill={fill} top="$5,000 LIMIT" mark={0.07} markText="7%" t={f} o={spring(f, s8, 10) > 0 ? 1 : 0} />
      <Glow id="st2-j" x={440} y={900} r={340} c={SKY_GLOW} o={0.35 * pop(f, lim, 10)} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {f >= three - 4 && f < three + 22 && <Cash x={pour.x} y={pour.y} s={0.6} r={-20 + pour.t * 40} />}
      <g transform="translate(440 1300)"><rect x={-160} y={-48} width={320} height={96} rx={20} fill={INK} /><text y={30} textAnchor="middle" fill={bal > 0 ? GREEN : STEEL2} style={BB(84, 3)}>{money(bal)}</text></g>
      <Grade id="st2-g" tint="#FFB86B" tintO={0.06} vig={0.32} />
    </Shot>
  }

  if (which === 'pay') {
    // # the statement date circled; you pay the card off BEFORE it
    const hero = P(830, FL, 1.2)
    const pose = act(f, [[s9, 'phone', 'smiling'], [before, 'phone', 'smug'], [stmt, 'pointUp', 'smiling']])
    const bal = Math.round(lerp(350, 0, tw(f, s9 + 6, 18)))
    return <Shot cam={still()}>
      <Study id="st3" t={f} />
      <Calendar x={640} y={470} s={0.85} month="APRIL" head={BLUE0} marks={{ 18: 'check', 25: 'circle' }} markK={{ 18: spring(f, before, 10), 25: tw(f, stmt - 4, 14) }} />
      <Pill x={640} y={740} text="STATEMENT DATE: 25TH" k={pop(f, stmt, 8)} bg={BLUE0} ink="#FFFFFF" size={44} />
      <g transform="translate(330 1105) rotate(-3)">
        <CCard x={0} y={0} s={0.55} col={[PLUM, PLUM2]} mood={bal === 0 ? 'happy' : 'calm'} t={f} />
        <g transform="translate(0 -120)"><rect x={-110} y={-36} width={220} height={66} rx={14} fill={INK} /><text y={18} textAnchor="middle" fill={bal === 0 ? GREEN : GOLD} style={BB(52, 2)}>{money(bal)}</text></g>
      </g>
      <Pill x={330} y={1260} text="PAID ON THE 18TH" k={pop(f, before + 4, 8)} bg={GREEN} ink="#FFFFFF" size={40} r={-3} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="st3-g" tint="#FFB86B" tintO={0.06} vig={0.34} />
    </Shot>
  }

  // report: a low balance shows up
  return <Shot cam={still()}>
    <Study id="st4" t={f} />
    <rect x={0} y={0} width={1080} height={1920} fill="#2B1F33" opacity={0.25} />
    <Report x={540} y={820} s={1.45} r={2}>
      <text x={-150} y={-120} fill={STEEL2} style={BB(30, 2)}>STATEMENT · APRIL 25</text>
      <text x={-150} y={-50} fill={INK} style={BB(40, 2)}>BALANCE REPORTED</text>
      <rect x={-160} y={-20} width={320} height={100} rx={14} fill="#E2F7EB" stroke={GREEN} strokeWidth={5} />
      <text x={0} y={56} textAnchor="middle" fill={GREEN} style={BB(80, 3)}>{f >= low ? '$0' : '$350'}</text>
      <text x={-150} y={140} fill={STEEL2} style={BB(30, 2)}>LIMIT USED</text>
      <rect x={-150} y={160} width={300} height={30} rx={15} fill="#EEE6D8" stroke={INK} strokeWidth={3} />
      <rect x={-150} y={160} width={Math.max(18, 300 * lerp(0.07, 0.01, tw(f, low, 12)))} height={30} rx={15} fill={GREEN} />
    </Report>
    <Stamp x={700} y={1140} s={0.8} text="LOW BALANCE" c={GREEN} k={pop(f, report - 2, 6)} r={-8} />
    <Sparkles x={300} y={500} w={480} h={700} t={f} n={8} c={GOLD} o={pop(f, report, 10)} />
    <Grade id="st4-g" tint="#FFB86B" tintO={0.04} vig={0.42} />
  </Shot>
}
const SKY_GLOW = '#A8DBFF'

export const CS800_B = [
  makePiece('cs-step1', 'Step one, never pay late: you hop onto step 1 under a swinging STEP sign; the SCORE CAKE on the kitchen table lifts out its biggest slice, payment history 35%; a LATE stamp hits day 30 on the calendar; you cannot rub the late mark off the credit report while the years flip to 7; autopay toggles flip on for the minimum on every card',
    { canvas: 'tall', mood: 'light', Component: CsStep1,
      beats: [...beat('s2', ['', 'never']), ...beat('s3', ['', 'payment', 'percent', 'more']), ...beat('s4', ['', 'thirty', 'late', 'stay', 'credit', 'seven', 'years']), ...beat('s5', ['', 'autopay', 'minimum', 'every', 'card'])],
      scenes: [S('s2', 'step one on the stair', ['atrium', 'stair', 'step sign', 'score dial', 'green door', 'plants']), S('s3', 'the score cake', ['kitchen', 'window', 'cabinets', 'kettle', 'fridge', 'table', 'score cake', 'mug']), S('s4', 'late stamp on day 30', ['kitchen', 'wall calendar', 'late stamp', 'card bill', 'table']), S('s4:stay', 'the late mark stays', ['credit report', 'eraser', 'year block', 'kitchen']), S('s5', 'autopay on', ['hand', 'phone', 'autopay toggles', 'three cards', 'kitchen'])],
      sfx: [['s2', 'riser', 0.3], ['s3:payment', 'swish', 0.35], ['s4:late', 'thud', 0.5], ['s4:seven', 'click', 0.3], ['s5:minimum', 'click', 0.4], ['s5:every', 'click', 0.4], ['s5:card', 'click', 0.4]] }),
  makePiece('cs-step2', 'Step two, keep balances low: you hop onto step 2 and the dial ticks to 700; three neighbours with 800+ badges and LIMIT jugs only 7% full; a $5,000 jug takes only $350; you pay the card to $0 before the circled statement date; the report shows a low balance',
    { canvas: 'tall', mood: 'light', Component: CsStep2,
      beats: [...beat('s6', ['', 'keep']), ...beat('s7', ['', 'scores', 'use', 'seven', 'average']), ...beat('s8', ['', 'limit', 'three', 'fifty']), ...beat('s9', ['', 'before', 'statement', 'low', 'report'])],
      scenes: [S('s6', 'step two on the stair', ['atrium', 'stair', 'step sign', 'score dial', 'green door']), S('s7', 'the 800 neighbours', ['study', 'bookshelf', 'window', 'corkboard', 'clock', 'three people', 'score badges', 'limit jugs']), S('s8', '$350 in a $5,000 jug', ['study', 'desk', 'limit jug', 'cash', 'balance counter']), S('s9', 'pay before the statement date', ['study', 'calendar', 'card', 'balance', 'desk lamp']), S('s9:low', 'low balance reported', ['credit report', 'limit bar', 'stamp'])],
      sfx: [['s6', 'riser', 0.3], ['s7:scores', 'pop', 0.4], ['s8:three', 'swish', 0.35], ['s9:before', 'click', 0.4], ['s9:report', 'thud', 0.4]] }),
]
