// ============================================================
// "How to Get an 800 Credit Score": STEP THREE (s10–s17, evening living room + bank), STEP FOUR (s18–s19, bank),
// and the ENDING (s20–s23, back on the stair: the dial climbs month after month and the 800 door swings open).
// Step three: the OLDEST CARD (little reading glasses, "since 2014") unrolls a tape measure of years; scissors cut a
// card and the LIMIT jug shrinks; the two-card worked example acted out in jugs (5% → cut → 10%); a sleeping dusty card
// stamped CLOSED by the bank; a streaming bill wakes the oldest card up on autopay.
// Step four: an application slides under the teller glass, HARD INQUIRY stamp, the dial dips a few points for 12 months.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, cut, Cast, Shot, Grade, type At } from '../story/kit'
import { INK, GOLD, GOLD2, GREEN, RED, AMBER, TERRA, BLUE0, BLUE1, PLUM, PLUM2, STEEL, STEEL2, PAPER, CREAM, HONEY, HONEY2, BB, Glow, pop, spring, tw, fly, money, ScoreDial, CCard, Toggle, Phone, StepSign, ScoreCake, Calendar, LimitJug, Cash, Stamp, Check, Pill, Burst, Sparkles, Scissors, Confetti } from './kit'
import { FL, Atrium, STAIR, LivingEve, BankHall, Kitchen } from './sets'
import { StairTitle } from './b'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const OLD: [string, string] = [PLUM, PLUM2]

// ============================================================ STEP THREE (s10–s17)
const CsStep3: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), oldestT = c('s10:oldest'), openT = c('s10:open'), s11 = c('s11'), length = c('s11:length'), history = c('s11:history'), fifteen = c('s11:fifteen'), s12 = c('s12'), closing = c('s12:closing'), shrinks = c('s12:shrinks'),
    s13 = c('s13'), two = c('s13:two'), limits = c('s13:limits'), owe = c('s13:owe'), s14 = c('s14'), ten = c('s14:ten'), s15 = c('s15'), close = c('s15:close'), same = c('s15:same'), now = c('s15:now'),
    s16 = c('s16'), banks = c('s16:banks'), close2 = c('s16:close'), never = c('s16:never'), s17 = c('s17'), small = c('s17:small'), oldest = c('s17:oldest'), streaming = c('s17:streaming'), autopay = c('s17:autopay')
  const which = cut(f, [[s10, 'title'], [s11, 'tape'], [s12, 'cut'], [s13, 'math'], [s16, 'bank'], [s17, 'stream']])

  if (which === 'title') return <StairTitle id="t3" f={f} at={s10} n={3} word="OLDEST CARD" col={PLUM} from={700} to={745}>
    {/* the oldest card (reading glasses) hops onto the tread; on "open" its little OPEN tag swings on */}
    <CCard x={STAIR[2].x0 + 150} y={STAIR[2].top - 58} s={0.4 * spring(f, oldestT, 10)} r={-6} col={OLD} mood="happy" glasses t={f} />
    <Pill x={STAIR[2].x0 + 150} y={STAIR[2].top - 150} text="OPEN" k={spring(f, openT, 8)} bg={GREEN} ink="#FFFFFF" size={40} r={-6} />
    <Sparkles x={STAIR[2].x0 + 60} y={STAIR[2].top - 180} w={180} h={150} t={f} n={5} c={GOLD} o={pop(f, openT, 8)} />
  </StairTitle>

  if (which === 'tape') {
    // # the oldest card unrolls a tape measure of years; then its 15% slice of the score cake
    const unroll = tw(f, length, 26)
    const hero = P(880, FL, 1.2)
    const pose = act(f, [[s11, 'explain', 'smiling'], [history, 'point', 'smiling'], [fifteen, 'taDa', 'smiling']])
    return <Shot cam={still()}>
      <LivingEve id="l1" t={f} />
      <CCard x={250} y={920} s={0.85} r={-6} col={OLD} mood="happy" glasses label="SINCE 2014" t={f} />
      {/* tape measure of years from the card across the room */}
      <g>
        <rect x={360} y={1040} width={520 * unroll} height={70} fill={GOLD} stroke={INK} strokeWidth={5} />
        {Array.from({ length: 13 }, (_, k) => { const x = 380 + k * 40; return x < 360 + 520 * unroll ? <g key={k}><path d={`M${x} 1040 v${k % 2 ? 18 : 30}`} stroke={INK} strokeWidth={3} />{k % 3 === 0 && <text x={x + 4} y={1100} fill={INK} style={BB(26)}>{2014 + k}</text>}</g> : null })}
        <circle cx={360} cy={1075} r={50} fill={RED} stroke={INK} strokeWidth={6} /><circle cx={360} cy={1075} r={16} fill={STEEL} stroke={INK} strokeWidth={4} />
      </g>
      <Pill x={620} y={960} text="12 YEARS OF HISTORY" k={pop(f, history, 8)} bg={INK} ink={GOLD} size={44} />
      {f >= fifteen - 4 && <ScoreCake x={540} y={1420} s={0.55 * spring(f, fifteen - 4, 10)} lit={2} lift={tw(f, fifteen, 10)} t={f} pctK={spring(f, fifteen + 2, 10)} />}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="l1-g" tint="#9A7BFF" tintO={0.05} vig={0.38} />
    </Shot>
  }

  if (which === 'cut') {
    // # scissors cut a card; the LIMIT jug beside it shrinks
    const snip = pop(f, closing + 4, 6)
    const shrink = tw(f, shrinks, 14)
    return <Shot cam={still()}>
      <LivingEve id="l2" t={f} />
      <g>
        {snip < 1 ? <CCard x={330} y={900} s={0.9} col={[BLUE0, BLUE1]} mood={f >= closing ? 'scared' : 'calm'} t={f} /> : <g>
          <g transform={`translate(${-tw(f, closing + 10, 10) * 40} ${tw(f, closing + 10, 14) * 220}) rotate(${-tw(f, closing + 10, 14) * 30} 330 900)`}><clipPath id="l2-a"><rect x={0} y={0} width={330} height={1920} /></clipPath><g clipPath="url(#l2-a)"><CCard x={330} y={900} s={0.9} col={[BLUE0, BLUE1]} mood="scared" t={f} /></g></g>
          <g transform={`translate(${tw(f, closing + 10, 10) * 40} ${tw(f, closing + 10, 14) * 240}) rotate(${tw(f, closing + 10, 14) * 26} 330 900)`}><clipPath id="l2-b"><rect x={330} y={0} width={800} height={1920} /></clipPath><g clipPath="url(#l2-b)"><CCard x={330} y={900} s={0.9} col={[BLUE0, BLUE1]} mood="scared" t={f} /></g></g>
        </g>}
        <Scissors x={lerp(560, 360, tw(f, closing - 6, 10))} y={900} s={1.3} r={90} open={f < closing + 4 ? 0.6 + 0.3 * Math.sin((f - closing) / 2) : 0} o={1 - pop(f, closing + 16, 8)} />
      </g>
      <LimitJug x={790} y={1480} s={1} w={240} h={lerp(560, 300, shrink)} fill={0.25 * 560 / lerp(560, 300, shrink) / 2} top={shrink > 0.5 ? '$5,000' : '$10,000'} t={f} />
      <Pill x={790} y={1640} text="TOTAL LIMIT" k={pop(f, s12, 8)} bg={INK} ink={GOLD} size={40} />
      <Grade id="l2-g" tint="#9A7BFF" tintO={0.05} vig={0.38} />
    </Shot>
  }

  if (which === 'math') {
    // # two $5,000 cards → one $10,000 jug with $500 = 5% → cut one → $5,000 jug, same $500 = 10%
    const merged = tw(f, s14, 14), cutK = pop(f, close + 4, 6)
    const H = lerp(600, 300, tw(f, close + 8, 14))
    const fillAmt = f < owe + 4 ? 0 : 500
    const fill = (fillAmt / (cutK > 0 ? 5000 : 10000)) * (600 / H) * (H / 600) // # share of the jug
    const shownFill = f < s14 ? 0 : tw(f, s14 + 6, 14) * fill
    const hero = P(170, FL, 1.15)
    const pose = act(f, [[s13, 'present', 'smiling'], [owe, 'emptyPockets', 'worried'], [s14, 'explain', 'neutral'], [close, 'stop', 'shocked'], [now, 'facepalm', 'worried']])
    const pctNow = f < s14 ? 0 : cutK > 0 && f >= same ? 10 : 5
    return <Shot cam={still()}>
      <LivingEve id="l3" t={f} />
      <rect x={0} y={0} width={1080} height={1920} fill="#1B1830" opacity={0.2} />
      {/* the two cards with $5,000 tags (they slide into the jug as it forms) */}
      {[0, 1].map((i) => {
        const k = spring(f, two + i * 5, 10), gone = i === 1 ? cutK : 0
        const x = lerp(i ? 820 : 470, 700, merged), y = lerp(820, 1040, merged)
        return k > 0 && merged < 1 ? <g key={i} opacity={1 - merged}><CCard x={x} y={y} s={0.85 * k} col={i ? [BLUE0, BLUE1] : OLD} mood="calm" glasses={i === 0} t={f} /><Pill x={x} y={y + 140} text="$5,000 LIMIT" k={spring(f, limits + i * 4, 8)} bg={GOLD} size={44} /></g> : null
      })}
      {f >= owe && f < s14 + 10 && <Cash x={640} y={1260} s={1.0 * spring(f, owe, 10)} label="OWE $500" />}
      {merged > 0 && <g opacity={merged}>
        <LimitJug x={700} y={1500} s={1} w={300} h={H} fill={shownFill} top={cutK > 0 && f >= same ? '$5,000 LIMIT' : '$10,000 LIMIT'} liq={pctNow === 10 ? AMBER : GREEN} t={f} />
        <g transform={`translate(700 ${1500 - H - 220})`}><text textAnchor="middle" fill={pctNow === 10 ? AMBER : GREEN} stroke={INK} strokeWidth={10} paintOrder="stroke" style={BB(150, 4)} transform={`scale(${pctNow ? spring(f, pctNow === 10 ? same : s14 + 6, 10) : 0})`}>{pctNow}%</text></g>
        <Pill x={700} y={1600} text="OWE $500" k={pop(f, s14 + 8, 8)} bg={INK} ink={GOLD} size={40} />
      </g>}
      {f >= close - 6 && f < close + 16 && <Scissors x={lerp(1000, 880, tw(f, close - 6, 10))} y={1500 - 300} s={1.1} r={180} open={0.6 + 0.3 * Math.sin((f - close) / 2)} />}
      {f >= close + 4 && <g transform={`translate(${900 + (f - close) * 4} ${1150 + (f - close) * 10}) rotate(${(f - close) * 6})`} opacity={1 - pop(f, close + 20, 10)}><CCard x={0} y={0} s={0.4} col={[BLUE0, BLUE1]} mood="scared" t={f} /></g>}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="l3-g" tint="#9A7BFF" tintO={0.05} vig={0.38} />
    </Shot>
  }

  if (which === 'bank') {
    // # a dusty sleeping card the bank closes
    const pose = act(f, [[s16, 'hold', 'neutral'], [close2, 'nodA', 'neutral']])
    const stampY = f < close2 ? 840 : lerp(840, 980, tw(f, close2, 4)) - lerp(0, 140, tw(f, close2 + 6, 6))
    return <Shot cam={still()}>
      <BankHall id="b1" t={f} />
      <Cast who="trustee" pose={pose} at={P(540, 1280, 1.05)} f={f} shadow={false} />
      <rect x={0} y={1060} width={1080} height={36} fill="#1E8C52" stroke={INK} strokeWidth={6} />
      <rect x={0} y={1096} width={1080} height={344} fill="#E6DCC8" stroke={INK} strokeWidth={6} />
      <CCard x={420} y={990} s={0.62} r={-4} col={OLD} mood="sleepy" dust={pop(f, never, 8) * 0.9 + 0.1} t={f} />
      <Pill x={420} y={1180} text="UNUSED 14 MONTHS" k={pop(f, never + 2, 8)} bg={STEEL2} ink="#FFFFFF" size={40} />
      {/* rubber stamp coming down */}
      <g transform={`translate(640 ${stampY})`}><rect x={-30} y={-120} width={60} height={90} rx={20} fill={HONEY2} stroke={INK} strokeWidth={5} /><rect x={-60} y={-40} width={120} height={40} rx={6} fill={RED} stroke={INK} strokeWidth={5} /></g>
      <Stamp x={440} y={990} s={0.75} text="CLOSED" k={pop(f, close2 + 4, 6)} r={-12} />
      <Burst x={440} y={990} r={140} k={(f - close2 - 4) / 12} c={RED} />
      <Grade id="b1-g" tint="#FFB86B" tintO={0.05} vig={0.36} />
    </Shot>
  }

  // stream: one small bill on the oldest card, autopay on
  const tvOn = tw(f, streaming - 6, 10)
  const pose = act(f, [[s17, 'sit', 'smiling'], [streaming - 6, 'sit', 'smiling'], [autopay, 'sit', 'smug']])
  const wake = f >= oldest
  return <Shot cam={still()}>
    <LivingEve id="l4" t={f} tv={tvOn} />
    <Cast who="hero" pose={pose} at={P(220, 1330, 1.05)} f={f} shadow={false} />
    <g transform={`translate(740 ${1180 - (wake ? Math.abs(Math.sin((f - oldest) / 5)) * 20 : 0)})`}>
      <CCard x={0} y={0} s={0.75} col={OLD} mood={wake ? 'happy' : 'sleepy'} glasses t={f} />
      {wake && <Burst x={0} y={0} r={160} k={(f - oldest) / 12} c={GOLD} />}
    </g>
    {/* the small streaming bill flies from the TV onto the card */}
    {f >= small && (() => { const p = fly(f, streaming, 14, 740, 470, 740, 1040, 60); return <g transform={`translate(${p.x} ${p.y}) scale(${spring(f, small, 8)})`}><rect x={-110} y={-44} width={220} height={88} rx={14} fill={PAPER} stroke={INK} strokeWidth={5} /><text y={-6} textAnchor="middle" fill={RED} style={BB(34, 2)}>STREAM+</text><text y={32} textAnchor="middle" fill={INK} style={BB(34, 2)}>$12 / MONTH</text></g> })()}
    {f >= autopay - 4 && <g transform={`translate(880 760) scale(${spring(f, autopay - 4, 10)})`}><rect x={-150} y={-60} width={300} height={120} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-120} y={14} fill={INK} style={BB(42, 2)}>AUTOPAY</text><Toggle x={90} y={0} on={pop(f, autopay + 2, 6)} /></g>}
    <Grade id="l4-g" tint="#9A7BFF" tintO={0.05} vig={0.36} />
  </Shot>
}

// ============================================================ STEP FOUR (s18–s19)
const CsStep4: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), stop = c('s18:stop'), s19 = c('s19'), app = c('s19:application'), hard = c('s19:hard'), lower = c('s19:lower'), few = c('s19:few'), year = c('s19:year')
  const which = cut(f, [[s18, 'title'], [s19, 'bank'], [lower, 'dip']])

  if (which === 'title') return <StairTitle id="t4" f={f} at={s18} n={4} word="NO NEW CARDS" col={TERRA} from={745} to={780} />

  if (which === 'bank') {
    // # the application slides under the teller glass; HARD INQUIRY stamp
    const slide = fly(f, app - 4, 14, 280, 1300, 560, 1020, 40)
    const pose = act(f, [[s19, 'offer', 'smiling'], [hard, 'shock', 'shocked']])
    return <Shot cam={still()}>
      <BankHall id="b2" t={f} />
      <Cast who="trustee" pose={act(f, [[s19, 'idle', 'neutral'], [hard - 6, 'nodA', 'neutral']])} at={P(700, 1280, 1.0)} f={f} shadow={false} />
      <rect x={0} y={1060} width={1080} height={36} fill="#1E8C52" stroke={INK} strokeWidth={6} />
      <rect x={0} y={1096} width={1080} height={344} fill="#E6DCC8" stroke={INK} strokeWidth={6} />
      {/* flyer rack: NEW CARD offers */}
      <g transform="translate(940 1180)"><rect x={-90} y={-120} width={180} height={240} rx={10} fill={STEEL} stroke={INK} strokeWidth={5} /><g transform="translate(0 -60) rotate(-4)"><rect x={-70} y={-44} width={140} height={88} rx={6} fill="#FFC9D6" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={RED} style={BB(34, 1)}>NEW CARD!</text></g><g transform="translate(0 52) rotate(5)"><rect x={-70} y={-44} width={140} height={88} rx={6} fill="#FFE38A" stroke={INK} strokeWidth={4} /><circle cx={-30} cy={0} r={22} fill={TERRA} stroke={INK} strokeWidth={3} /><text x={22} y={12} textAnchor="middle" fill={INK} style={BB(34, 1)}>0%</text></g></g>
      <g transform={`translate(${slide.x} ${slide.y}) rotate(${-8 + slide.t * 8})`}>
        <rect x={-110} y={-140} width={220} height={280} rx={8} fill={PAPER} stroke={INK} strokeWidth={6} />
        <text y={-90} textAnchor="middle" fill={INK} style={BB(40, 2)}>APPLICATION</text>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-80 ${-50 + i * 34} H80`} stroke="#DDD3C4" strokeWidth={8} strokeLinecap="round" />)}
        <Stamp x={0} y={20} s={0.6} text="HARD INQUIRY" k={pop(f, hard + 4, 6)} r={-14} />
      </g>
      <Cast who="hero" pose={pose} at={P(200, FL + 20, 1.25)} f={f} />
      <Burst x={slide.x} y={slide.y} r={150} k={(f - hard - 4) / 12} c={RED} />
      <Grade id="b2-g" tint="#FFB86B" tintO={0.05} vig={0.36} />
    </Shot>
  }

  // dip: the dial drops a few points and stays down for 12 months
  const score = lerp(780, 776, tw(f, lower, 10))
  const months = Math.min(12, Math.floor(Math.max(0, f - year + 4) / 1.2))
  return <Shot cam={still()}>
    <BankHall id="b3" t={f} />
    <rect x={0} y={0} width={1080} height={1920} fill="#2B1F33" opacity={0.3} />
    <ScoreDial x={540} y={700} s={1.4} score={score} id="b3-d" t={f} glow={0.3} />
    <Pill x={760} y={460} text="-4" k={spring(f, few - 2, 8)} bg={RED} ink="#FFFFFF" size={80} />
    <g transform="translate(540 1180)">
      {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${-385 + k * 70} 0)`}><rect x={-30} y={-36} width={60} height={72} rx={8} fill={k < months ? '#FFE3DF' : PAPER} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fill={k < months ? RED : STEEL2} style={BB(30)}>{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][k]}</text></g>)}
      <Pill x={0} y={100} text="FOR 12 MONTHS" k={pop(f, year, 8)} bg={INK} ink={GOLD} size={44} />
    </g>
    <Grade id="b3-g" tint="#FFB86B" tintO={0.04} vig={0.45} />
  </Shot>
}

// ============================================================ ENDING (s20–s23)
const CsEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), imp = c('s20:important'), s21 = c('s21'), time = c('s21:time'), month = c('s21:month'), little = c('s21:little'), s22 = c('s22'), watch = c('s22:watch'), climb = c('s22:climb'), after = c('s22:after'), toward = c('s22:toward'), eight = c('s22:eight'), s23 = c('s23')
  const which = cut(f, [[s20, 'spot'], [s21, 'split'], [s22, 'climb']])

  if (which === 'spot') {
    const pose = act(f, [[s20, 'pointUp', 'neutral'], [imp, 'countOne', 'smug']])
    return <Shot cam={{ x: 540, y: 1100, z: lerp(1, 1.08, tw(f, s20, 30)) }}>
      <Atrium id="e1" t={f} lit={[1, 1, 1, 1]} />
      <rect x={0} y={0} width={1080} height={1920} fill="#120E22" opacity={0.72} />
      <path d="M440 0 L620 0 L760 1460 L300 1460Z" fill="#FFF3C4" opacity={0.18} />
      <Glow id="e1-s" x={530} y={1300} r={420} c="#FFF3C4" o={0.55} />
      <ellipse cx={530} cy={FL + 6} rx={230} ry={40} fill="#FFF3C4" opacity={0.35} />
      <Cast who="hero" pose={pose} at={P(530, FL, 1.3)} f={f} />
      <Sparkles x={300} y={500} w={480} h={500} t={f} n={6} c={GOLD} o={pop(f, imp, 8)} />
      <Grade id="e1-g" tint="#FFB86B" tintO={0.04} vig={0.5} />
    </Shot>
  }

  if (which === 'split') {
    // # left: months tick by, all paid on time · right: the limit jug stays almost empty
    const m = Math.min(6, Math.floor(Math.max(0, f - time) / 6))
    const pose = act(f, [[s21, 'thumbsUp', 'smiling'], [little, 'present', 'smiling']])
    return <Shot cam={still()}>
      <Kitchen id="e2" t={f} table={false} />
      <rect x={0} y={0} width={1080} height={1920} fill="#FFF6E6" opacity={0.35} />
      <Calendar x={290} y={600} s={0.95} month={['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'][m]} head={GREEN} marks={{ 1: 'check' }} markK={{ 1: spring(f, time + m * 6, 6) }} flip={f >= time ? ((f - time) % 6) / 6 : 0} />
      <g transform="translate(290 940)">{Array.from({ length: 6 }, (_, k) => <Check key={k} x={-150 + k * 60} y={0} s={0.6} k={k < m ? 1 : 0} />)}</g>
      <LimitJug x={790} y={1060} s={0.9} fill={lerp(0.07, 0.03, tw(f, little, 14))} top="LIMIT" mark={0.07} t={f} o={pop(f, little - 6, 8)} />
      <Pill x={790} y={1140} text="USE LITTLE" k={pop(f, little + 4, 8)} bg={GREEN} ink="#FFFFFF" size={44} />
      <Pill x={290} y={1040} text="ON TIME" k={pop(f, time, 8)} bg={GREEN} ink="#FFFFFF" size={44} />
      <Cast who="hero" pose={pose} at={P(540, FL + 40, 1.05)} f={f} />
      <Grade id="e2-g" tint="#FFB86B" tintO={0.05} vig={0.32} />
    </Shot>
  }

  // climb: up the stair month by month, the dial climbs to 812, the 800 door swings open, then the follow line
  const steps = [toward - 50, toward - 30, toward - 12, toward]
  const prog = tw(f, watch, Math.max(10, eight - watch))
  const score = lerp(780, 812, tw(f, climb, Math.max(10, eight + 10 - climb)))
  const stepIdx = Math.min(2, Math.floor(prog * 3))
  const st = STAIR[stepIdx]
  const hx = lerp(250, STAIR[2].x0 + 30, prog), hy = prog <= 0 ? FL : st.top
  const open = tw(f, eight + 4, 14)
  const pose = f < eight + 4 ? act(f, [[s22, 'walkA', 'smiling', 'walkB', 10]]) : act(f, [[eight + 4, 'celebrate', 'smiling'], [s23, 'waveA', 'smiling', 'waveB', 12]])
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN']
  const mi = Math.min(5, Math.floor(Math.max(0, f - after) / 8))
  return <Shot cam={{ x: 540, y: lerp(980, 900, prog), z: lerp(1, 1.06, prog) }}>
    <Atrium id="e3" t={f} lit={[1, 1, 1, 1]} open={open} />
    <ScoreDial x={560} y={310} s={0.68 * (score >= 800 ? 1 + 0.08 * Math.sin(clamp01((f - eight) / 10) * Math.PI) : 1)} score={score} id="e3-d" t={f} glow={score >= 800 ? 0.9 : 0.3} />
    {f >= after - 6 && f < eight + 4 && <Pill x={860} y={240} text={months[mi]} k={pop(f, after - 6, 6)} bg={INK} ink={GOLD} size={50} />}
    <Cast who="hero" pose={pose} at={P(hx, hy, 1.15)} f={f} flip={false} />
    {open > 0 && <Confetti t={f - eight} o={open} />}
    <Burst x={560} y={310} r={220} k={(f - eight) / 16} c={GOLD} />
    <Grade id="e3-g" tint="#FFB86B" tintO={0.05} vig={0.28} />
  </Shot>
}

export const CS800_C = [
  makePiece('cs-step3', 'Step three, keep your oldest card open: hop onto step 3 (dial 745); the oldest card in reading glasses unrolls a tape measure of years and the 15% slice lifts; scissors cut a card and the LIMIT jug shrinks; two $5,000 cards pour into one $10,000 jug where $500 is 5%, one gets cut and the same $500 is 10%; the bank stamps a dusty sleeping card CLOSED; a $12 streaming bill wakes the oldest card up on autopay',
    { canvas: 'tall', mood: 'light', Component: CsStep3,
      beats: [...beat('s10', ['', 'oldest', 'open']), ...beat('s11', ['', 'length', 'history', 'fifteen']), ...beat('s12', ['', 'closing', 'shrinks']), ...beat('s13', ['', 'two', 'limits', 'owe']), ...beat('s14', ['', 'ten']), ...beat('s15', ['', 'close', 'same', 'now']), ...beat('s16', ['', 'banks', 'close', 'never']), ...beat('s17', ['', 'small', 'oldest', 'streaming', 'autopay'])],
      scenes: [S('s10', 'step three on the stair', ['atrium', 'stair', 'step sign', 'score dial', 'green door']), S('s11', 'years of history', ['living room', 'dusk window', 'wall TV', 'floor lamp', 'sofa', 'oldest card', 'tape measure', 'score cake']), S('s12', 'cut a card, limit shrinks', ['living room', 'card', 'scissors', 'limit jug']), S('s13', 'two cards, $500 owed', ['living room', 'two cards', 'cash', 'limit jug', 'percent']), S('s16', 'bank closes an unused card', ['bank hall', 'columns', 'teller', 'counter', 'dusty card', 'stamp']), S('s17', 'streaming bill on autopay', ['living room', 'TV streaming', 'sofa', 'oldest card', 'bill', 'autopay toggle'])],
      sfx: [['s10', 'riser', 0.3], ['s11:length', 'swish', 0.35], ['s12:closing', 'crack', 0.45], ['s13:owe', 'cash', 0.35], ['s15:close', 'crack', 0.45], ['s16:close', 'thud', 0.5], ['s17:oldest', 'ding', 0.4], ['s17:autopay', 'click', 0.4]] }),
  makePiece('cs-step4', 'Step four, stop applying for new cards: hop onto step 4 (dial 780); an application slides under the teller glass past a NEW CARD flyer rack and gets a HARD INQUIRY stamp; the dial dips 4 points while 12 month tiles turn red',
    { canvas: 'tall', mood: 'light', Component: CsStep4,
      beats: [...beat('s18', ['', 'stop']), ...beat('s19', ['', 'application', 'hard', 'lower', 'few', 'year'])],
      scenes: [S('s18', 'step four on the stair', ['atrium', 'stair', 'step sign', 'score dial', 'green door']), S('s19', 'hard inquiry', ['bank hall', 'teller', 'counter', 'flyer rack', 'application', 'stamp']), S('s19:lower', 'a few points for a year', ['bank hall', 'score dial', 'month tiles'])],
      sfx: [['s18', 'riser', 0.3], ['s19:hard', 'thud', 0.5], ['s19:lower', 'glitch', 0.25]] }),
  makePiece('cs-end', 'The most important part: spotlight on you at the foot of the stair; on-time months tick by while the limit jug stays almost empty; you climb the stair month by month as the dial rises to 812 and the 800 door swings open in confetti; you wave',
    { canvas: 'tall', mood: 'light', Component: CsEnd,
      beats: [...beat('s20', ['', 'important']), ...beat('s21', ['', 'time', 'month', 'little']), ...beat('s22', ['', 'watch', 'climb', 'after', 'toward', 'eight']), ...beat('s23', [''])],
      scenes: [S('s20', 'spotlight', ['atrium', 'stair', 'spotlight', 'plants']), S('s21', 'on time, little used', ['kitchen', 'calendar', 'checks', 'limit jug']), S('s22', 'climb to 800', ['atrium', 'stair', 'score dial', 'green door', 'confetti'])],
      sfx: [['s20', 'riser', 0.3], ['s21:time', 'click', 0.35], ['s22:eight', 'chime', 0.5], ['s23', 'pop', 0.3]] }),
]
