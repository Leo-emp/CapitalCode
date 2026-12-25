// ============================================================
// "Pay Off Credit Card Debt Fast": STEP TWO (s6–s9, kitchen at dusk) + STEP THREE (s10–s13, the debt fight ring).
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf, type At } from '../story/kit'
import { INK, CORAL, CORAL2, BLUE0, BLUE1, GOLD, GOLD2, STEEL, STEEL2, CYAN, MINT, MINT2, RED, GREEN, LILAC, SUN, CREAM, PEACH2, BB, IN, Glow, pop, spring, tw, fly, money, Card, Target, Phone, HoldHand, Pill, Check, Burst, Sparkles, Coin, CoinStream, StepCard, Shadow, Confetti } from './kit'
import { FL, KitchenDusk, Arena, ArenaFront } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const H = 1.42
const COUNTER = 1120 // # kitchen counter top

// # the speedometer-style credit gauge (needle 0..1 from red to green)
const Gauge: React.FC<{ x: number; y: number; s?: number; v: number; label?: string; lk?: number }> = ({ x, y, s = 1, v, label, lk = 0 }) => {
  const cols = [RED, '#FF8A3A', GOLD, '#8ED45A', GREEN]
  const a = Math.PI * (1 - v)
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {cols.map((c, i) => { const a0 = Math.PI * (1 - i / 5), a1 = Math.PI * (1 - (i + 1) / 5); return <path key={i} d={`M${Math.cos(a0) * 120} ${-Math.sin(a0) * 120} A120 120 0 0 1 ${Math.cos(a1) * 120} ${-Math.sin(a1) * 120} L${Math.cos(a1) * 70} ${-Math.sin(a1) * 70} A70 70 0 0 0 ${Math.cos(a0) * 70} ${-Math.sin(a0) * 70}Z`} fill={c} stroke={INK} strokeWidth={4} /> })}
    <path d={`M0 0 L${Math.cos(a) * 110} ${-Math.sin(a) * 110}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <circle r={16} fill={INK} />
    {label && <text y={60} textAnchor="middle" fill={GREEN} style={BB(56, 3)} opacity={lk}>{label}</text>}
  </g>
}

// # old-fashioned balance scale; tilt -1..1 (positive = right pan down)
const Scale: React.FC<{ x: number; y: number; tilt: number; left: React.ReactNode; right: React.ReactNode }> = ({ x, y, tilt, left, right }) => {
  const a = tilt * 14, dx = Math.cos(a * Math.PI / 180) * 260, dy = Math.sin(a * Math.PI / 180) * 260
  return <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={6} rx={170} />
    <path d="M-120 0 H120 L80 -40 H-80Z" fill={GOLD2} stroke={INK} strokeWidth={7} />
    <rect x={-16} y={-440} width={32} height={410} fill={GOLD} stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={-450} r={26} fill={GOLD} stroke={INK} strokeWidth={7} />
    <path d={`M${-dx} ${-450 - dy} L${dx} ${-450 + dy}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d={`M${-dx} ${-450 - dy} L${dx} ${-450 + dy}`} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
    {[[-dx, -450 - dy, left], [dx, -450 + dy, right]].map(([px, py, node], i) => <g key={i} transform={`translate(${px} ${py})`}>
      <path d="M0 0 L-100 160 M0 0 L100 160" stroke={INK} strokeWidth={5} />
      <path d="M-130 160 Q0 220 130 160Z" fill={GOLD} stroke={INK} strokeWidth={7} />
      <g transform="translate(0 160)">{node as React.ReactNode}</g>
    </g>)}
  </g>
}

// # money bag with a label
const Bag: React.FC<{ s?: number; text: string; sub?: string; col?: string }> = ({ s = 1, text, sub, col = '#C9A26A' }) => (
  <g transform={`scale(${s})`}>
    <path d="M-80 0 Q-110 -120 -40 -160 Q0 -180 40 -160 Q110 -120 80 0Z" fill={col} stroke={INK} strokeWidth={7} />
    <path d="M-36 -160 Q0 -200 36 -160" stroke={INK} strokeWidth={9} fill="none" />
    <text y={-70} textAnchor="middle" fill={INK} style={BB(44, 1)}>{text}</text>
    {sub && <text y={-28} textAnchor="middle" fill={INK} style={BB(34, 1)}>{sub}</text>}
  </g>
)

// ============================================================ STEP TWO (s6–s9)
const DdStep2: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), s7 = c('s7'), s8 = c('s8'), some = c('s8:some'), s9 = c('s9')
  const which = cut(f, [[s6, 'title'], [s7, 'move'], [s8, 'good'], [some, 'months'], [s9, 'fee']])

  if (which === 'title') return <Shot cam={still()}>
    <StepCard id="t2" t={f - s6} k={pop(f, s6, 8)} word="TWO" n="2" neon={BLUE0} wall={['#14204E', '#1E2E66']}>
      <Card x={0} y={0} s={0.85 * spring(f, s6 + 2)} r={-6} mood="cool" col={[BLUE0, BLUE1]} tag="0%" t={f} />
    </StepCard>
    <Grade id="t2g" tint="#6B7BFF" tintO={0.04} vig={0.4} />
  </Shot>

  if (which === 'move') {
    // # "Move the balance to a zero percent card": on the counter, the grumpy coral card's coins stream across into
    // # a cool blue card with sunglasses; the two balances swap; you conduct it from behind the counter
    const mv = c('s7:move'), zero = c('s7:zero'), cardW = c('s7:card')
    const k = clamp01((f - mv - 4) / 40)
    const hero = P(540, FL, H)
    const pose = act(f, [[s7, 'present', 'smiling'], [mv, 'push', 'smug'], [zero, 'pointUp', 'smiling'], [cardW + 6, 'thumbsUp', 'smiling']])
    return <Shot cam={still()}>
      <KitchenDusk id="mv" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {/* counter front covers your legs */}
      <rect x={0} y={COUNTER + 30} width={1080} height={310} fill="#E9DCC4" stroke={INK} strokeWidth={7} />
      {[20, 290, 560, 830].map((x) => <g key={x}><rect x={x} y={1190} width={230} height={230} rx={10} fill="#3E8C8A" stroke={INK} strokeWidth={6} /><rect x={x + 85} y={1210} width={60} height={12} rx={6} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
      <rect x={-10} y={COUNTER} width={1100} height={40} rx={10} fill="#F7F1E4" stroke={INK} strokeWidth={7} />
      {/* cards on the counter */}
      <Card x={200} y={COUNTER - 100} s={0.78} r={-4} mood={k > 0.6 ? 'scared' : 'grump'} t={f} bal={money(6000 * (1 - k))} tag="22%" />
      <Card x={880} y={COUNTER - 100} s={0.78 * spring(f, s7, 10)} r={4} mood="cool" col={[BLUE0, BLUE1]} t={f} bal={money(6000 * k)} tag="0%" />
      <CoinStream x0={300} y0={COUNTER - 200} x1={780} y1={COUNTER - 200} t={f - mv} n={7} lift={260} o={f >= mv && k < 1 ? 1 : 0} />
      <Pill x={860} y={COUNTER - 380} text="0% INTEREST" k={pop(f, zero, 8)} bg={BLUE0} ink="#FFFFFF" size={54} r={-3} />
      <Grade id="mv-g" tint="#FFB27A" tintO={0.05} vig={0.35} />
    </Shot>
  }

  if (which === 'good') {
    // # "If your credit is good": your phone shows a credit gauge; the needle swings from red into green, "GOOD"
    const good = c('s8:good')
    const v = f < good ? lerp(0.1, 0.55, clamp01((f - s8) / 18)) : lerp(0.55, 0.84, clamp01((f - good) / 8)) + Math.sin((f - good) / 3) * 0.01 * Math.max(0, 1 - (f - good) / 20)
    return <Shot cam={still()}>
      <KitchenDusk id="gd" t={f} />
      <rect x={0} y={0} width={1080} height={1920} fill="#1A1440" opacity={0.45} />
      <HoldHand x={600} y={1330} s={1.35} r={-4} />
      <Phone id="gd1" x={540} y={840} s={1.45} r={-3} glow={0.3}>
        <text x={24} y={56} fill={INK} style={IN(28, 800)}>Credit score</text>
        <g transform="translate(150 290)"><Gauge x={0} y={0} s={1.05} v={v} label="GOOD" lk={pop(f, good, 8)} /></g>
        {f >= good && <Sparkles x={20} y={120} w={260} h={260} t={f} n={6} c={GOLD} o={pop(f, good, 8)} />}
        <rect x={24} y={420} width={252} height={60} rx={14} fill="#EEF1F6" /><text x={150} y={460} textAnchor="middle" fill={INK} style={IN(20, 700)}>Updated today</text>
      </Phone>
      <path d="M318 1000 q-40 40 -30 120 q10 40 50 30 q20 -30 10 -150z" fill="#22356E" stroke={INK} strokeWidth={7} />
      <Grade id="gd-g" tint="#6B7BFF" tintO={0.04} vig={0.45} />
    </Shot>
  }

  if (which === 'months') {
    // # "some balance transfer cards charge no interest for up to twenty-one months": a 21-month wall planner; one
    // # "0%" stamp per month thunks down in a row; you hold the blue card up proudly
    const no = c('s8:no'), tw1 = c('s8:twentyone'), mo = c('s8:months')
    const per = Math.max(2, (mo - no) / 21)
    const hero = P(860, FL, H)
    const pose = act(f, [[some, 'present', 'smiling'], [no, 'holdUp', 'smiling'], [mo + 6, 'celebrate', 'smiling']])
    const hand = handOf(pose, hero)
    const stamped = Math.min(21, Math.max(0, Math.floor((f - no) / per) + 1))
    return <Shot cam={still()}>
      <KitchenDusk id="mo" t={f} />
      {/* wall planner pinned over the window */}
      <g transform="translate(40 150)">
        <rect x={6} y={10} width={700} height={760} rx={20} fill="#000" opacity={0.2} />
        <rect x={0} y={0} width={700} height={760} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <rect x={0} y={0} width={700} height={100} rx={20} fill={BLUE0} stroke={INK} strokeWidth={8} />
        <text x={350} y={70} textAnchor="middle" fill="#FFFFFF" style={BB(64, 4)}>{stamped >= 21 ? '21 MONTHS' : 'MONTHS'}</text>
        {Array.from({ length: 21 }, (_, i) => {
          const cx = 60 + (i % 7) * 97, cy = 170 + Math.floor(i / 7) * 200
          const on = i < stamped, kk = on ? spring(f, no + i * per, 6) : 0
          return <g key={i}>
            <rect x={cx - 42} y={cy - 40} width={84} height={160} rx={10} fill={on ? '#E8F2FF' : '#F4F6FA'} stroke="#C9D2E2" strokeWidth={3} />
            <text x={cx} y={cy} textAnchor="middle" fill="#8A93A8" style={IN(20, 800)}>{i + 1}</text>
            {kk > 0 && <g transform={`translate(${cx} ${cy + 60}) scale(${kk}) rotate(-12)`}><circle r={36} fill="none" stroke={BLUE0} strokeWidth={6} /><text y={11} textAnchor="middle" fill={BLUE0} style={BB(34)}>0%</text></g>}
          </g>
        })}
      </g>
      {/* counter + hero */}
      <Cast who="hero" pose={pose} at={hero} f={f} flip />
      <rect x={0} y={COUNTER + 30} width={1080} height={310} fill="#E9DCC4" stroke={INK} strokeWidth={7} />
      {[20, 290, 560, 830].map((x) => <g key={x}><rect x={x} y={1190} width={230} height={230} rx={10} fill="#3E8C8A" stroke={INK} strokeWidth={6} /><rect x={x + 85} y={1210} width={60} height={12} rx={6} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
      <rect x={-10} y={COUNTER} width={1100} height={40} rx={10} fill="#F7F1E4" stroke={INK} strokeWidth={7} />
      {/* the blue 0% card in your raised hand */}
      <Card x={hand.x - 20} y={hand.y - 70} s={0.34} r={-10} mood="cool" col={[BLUE0, BLUE1]} tag="0%" t={f} shadow={false} />
      {/* fruit bowl + kettle on the counter */}
      <g transform={`translate(240 ${COUNTER})`}><path d="M-90 0 Q0 80 90 0Z" fill={CREAM} stroke={INK} strokeWidth={6} /><circle cx={-40} cy={-20} r={30} fill={CORAL} stroke={INK} strokeWidth={4} /><circle cx={10} cy={-30} r={30} fill={GOLD} stroke={INK} strokeWidth={4} /><circle cx={50} cy={-14} r={26} fill={MINT2} stroke={INK} strokeWidth={4} /></g>
      <g transform={`translate(560 ${COUNTER})`}><path d="M-60 0 Q-70 -110 0 -120 Q70 -110 60 0Z" fill={STEEL} stroke={INK} strokeWidth={6} /><path d="M60 -80 q40 -10 50 20" stroke={INK} strokeWidth={8} fill="none" />{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -130 q-10 -30 0 -60`} stroke="#FFFFFF" strokeWidth={5} opacity={0.4} fill="none" />)}</g>
      <Burst x={hand.x} y={hand.y - 80} r={100} k={(f - mo) / 14} c={GOLD} />
      <Grade id="mo-g" tint="#FFB27A" tintO={0.05} vig={0.35} />
    </Shot>
  }

  // # "There's usually a fee of three to five percent, but that's far less than a year of interest": a kitchen scale.
  // # A small "fee" bag sits in the left pan; on "a year of interest" a huge bag thuds into the right pan and the
  // # scale slams down on that side.
  const fee = c('s9:fee'), three = c('s9:three'), but = c('s9:but'), far = c('s9:far'), year = c('s9:year')
  const drop = fly(f, year - 10, 12, 780, -300, 0, 0, 0)
  const tilt = f < year ? -0.15 : lerp(-0.15, 1, clamp01((f - year) / 8)) + Math.sin((f - year) / 3) * 0.06 * Math.max(0, 1 - (f - year) / 24)
  const hero = P(170, FL, H)
  const pose = act(f, [[s9, 'think', 'thinking'], [but, 'shrug', 'smug'], [year + 4, 'pointUp', 'shocked'], [year + 30, 'nodA', 'smiling', 'nodB', 10]])
  return <Shot cam={still()}>
    <KitchenDusk id="fe" t={f} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <rect x={0} y={COUNTER + 30} width={1080} height={310} fill="#E9DCC4" stroke={INK} strokeWidth={7} />
    {[20, 290, 560, 830].map((x) => <g key={x}><rect x={x} y={1190} width={230} height={230} rx={10} fill="#3E8C8A" stroke={INK} strokeWidth={6} /><rect x={x + 85} y={1210} width={60} height={12} rx={6} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-10} y={COUNTER} width={1100} height={40} rx={10} fill="#F7F1E4" stroke={INK} strokeWidth={7} />
    <Scale x={620} y={COUNTER} tilt={tilt}
      left={<g transform={`scale(${spring(f, fee, 10)})`} opacity={pop(f, fee - 4, 4)}><Bag s={0.9} text="FEE" sub={f >= three ? '3–5%' : ''} col={BLUE0} /></g>}
      right={f >= year - 10 ? <g transform={`translate(0 ${drop.y})`}><Bag s={1.25} text="1 YEAR OF" sub="INTEREST" col={CORAL} /></g> : null} />
    <Pill x={340} y={430} text="≈ $180–300" k={pop(f, three + 6, 8)} bg={BLUE0} ink="#FFFFFF" size={50} r={-4} />
    <Pill x={820} y={360} text="≈ $1,300" k={pop(f, year + 8, 8)} bg={CORAL} ink="#FFFFFF" size={60} r={4} />
    <Burst x={880} y={COUNTER - 240} r={140} k={(f - year) / 12} c={GOLD} />
    <Pill x={620} y={250} text="FAR LESS" k={pop(f, far, 8)} bg={GREEN} ink="#FFFFFF" size={58} />
    <Grade id="fe-g" tint="#FFB27A" tintO={0.05} vig={0.35} />
  </Shot>
}

// ============================================================ STEP THREE (s10–s13): the debt fight
const FIGHTERS = [
  { rate: '29%', bal: 2500, col: [CORAL, CORAL2] as [string, string], x: 420 },
  { rate: '22%', bal: 2000, col: ['#9A6AE0', '#6A40B0'] as [string, string], x: 670 },
  { rate: '18%', bal: 1500, col: ['#2EA0A8', '#1F7078'] as [string, string], x: 915 },
]
const Belt: React.FC<{ x: number; y: number; rate: string; hot?: number }> = ({ x, y, rate, hot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${1 + hot * 0.15})`}>
    <rect x={-80} y={-34} width={160} height={68} rx={18} fill={GOLD} stroke={INK} strokeWidth={6} />
    <rect x={-66} y={-22} width={132} height={44} rx={12} fill={hot ? RED : '#FFFFFF'} stroke={INK} strokeWidth={4} />
    <text y={15} textAnchor="middle" fill={hot ? '#FFFFFF' : INK} style={BB(44, 1)}>{rate}</text>
  </g>
)
const HP: React.FC<{ x: number; y: number; v: number; col: string }> = ({ x, y, v, col }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-90} y={-14} width={180} height={28} rx={14} fill="#2A2A44" stroke={INK} strokeWidth={5} />
    <rect x={-84} y={-8} width={168 * Math.max(0, v)} height={16} rx={8} fill={col} />
  </g>
)

const DdStep3: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), s11 = c('s11'), s12 = c('s12'), and = c('s12:and'), s13 = c('s13')
  const which = cut(f, [[s10, 'title'], [s11, 'fight']])
  if (which === 'title') return <Shot cam={still()}>
    <StepCard id="t3" t={f - s10} k={pop(f, s10, 8)} word="THREE" n="3" neon={GOLD} wall={['#2A1A3E', '#3A2252']}>
      <Target x={0} y={0} s={1.5 * spring(f, s10 + 2)} hit={pop(f, s10 + 10, 10)} />
    </StepCard>
    <Grade id="t3g" tint="#FFB86B" tintO={0.04} vig={0.4} />
  </Shot>

  // # one continuous ring scene for s11–s13 (cuts are framed by what is happening, the set stays: a live fight)
  const high = c('s11:highest'), first = c('s11:first')
  const more = c('s12:more'), min = c('s12:minimum'), all = c('s12:all'), extra = c('s12:extra'), hi2 = c('s12:highest'), rate = c('s12:rate')
  const gone = c('s13:gone'), mv = c('s13:move'), next = c('s13:next')
  // balances: minimums from "minimum"; extra pours into #0 from "put"/extra until "gone"; then into #1
  const pourA = clamp01((f - extra) / Math.max(1, gone - extra))
  const bal = [
    f < min ? 2500 : lerp(2500, 0, pourA),
    2000 - (f >= min + 4 ? 60 : 0) - clamp01((f - next) / 40) * 300,
    1500 - (f >= min + 8 ? 45 : 0),
  ]
  const ko = f >= gone
  const koT = f - gone
  const hero = P(120, FL, 1.3)
  const pose = act(f, [[s11, 'point', 'smug'], [high, 'point', 'angry'], [s12, 'countA', 'thinking', 'countB', 10], [min, 'offer', 'smiling'], [and, 'carryHeavy', 'angry'], [gone, 'celebrate', 'smiling'], [mv, 'point', 'smug']])
  const hand = handOf(pose, hero)
  const aim = f < next ? 0 : 1
  const targetX = lerp(FIGHTERS[0].x, FIGHTERS[1].x, tw(f, mv, 10))
  const flash = f >= gone && f < gone + 6 ? 1 - (f - gone) / 6 : 0
  return <Shot cam={still()}>
    <Arena id="ar" t={f} flash={flash} />
    {FIGHTERS.map((F, i) => {
      if (i === 0 && ko && koT > 30) return null
      const bob = Math.sin((f - s11) / 5 + i * 2) * 8, isHot = (i === 0 && f >= high && !ko) || (i === 1 && f >= mv)
      let x = F.x, y = 1140 + bob, r = Math.sin((f - s11) / 9 + i) * 3, mood: 'grump' | 'scared' | 'ko' | 'smug' | 'sad' = i === 0 && f >= high ? 'scared' : 'grump'
      if (i === 0 && ko) { x = F.x + koT * 14; y = 1140 - koT * 22 + koT * koT * 0.9; r = koT * 14; mood = 'ko' }
      if (i === 1 && f >= mv) mood = 'scared'
      const pour = (i === 0 && f >= extra && !ko) || (i === 1 && f >= next)
      const hitShake = pour ? Math.sin((f - extra) * 1.7) * 6 : 0
      return <g key={i}>
        <Belt x={x} y={y - 190} rate={F.rate} hot={isHot ? 1 : 0} />
        <HP x={x} y={y - 262} v={bal[i] / F.bal} col={F.col[0]} />
        <text x={x} y={y - 288} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" style={BB(36, 1)}>{money(bal[i])}</text>
        <Card x={x + hitShake} y={y} s={0.62} r={r} mood={mood} col={F.col} t={f + i * 20} />
        {/* boxing gloves on the card */}
        {!(i === 0 && ko) && [-1, 1].map((d) => <g key={d} transform={`translate(${x + d * 128} ${y + 10 + Math.sin((f - s11) / 4 + d + i) * 10})`}><ellipse rx={34} ry={30} fill={F.col[1]} stroke={INK} strokeWidth={5} /><rect x={-24} y={22} width={48} height={22} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>)}
        {/* minimum payment: a small coin plinks onto each card */}
        {(() => { const at = min + i * 6; const p = fly(f, at, 10, x, y - 420, x, y - 70, 0); return f >= at && f < at + 18 ? <g><Coin x={p.x} y={p.y} s={0.7} spin={f / 6} o={p.t < 1 ? 1 : 1 - (f - at - 10) / 8} />{p.t >= 1 && <text x={x} y={y - 300} textAnchor="middle" fill={GOLD} stroke={INK} strokeWidth={5} paintOrder="stroke" style={BB(44, 2)}>MIN</text>}</g> : null })()}
      </g>
    })}
    {/* KO stars + bell */}
    {ko && koT < 40 && <g><Burst x={FIGHTERS[0].x} y={1100} r={180} k={koT / 16} c={GOLD} n={14} /><Pill x={FIGHTERS[0].x} y={760} text="PAID OFF!" k={pop(f, gone, 6) * (koT < 34 ? 1 : 0)} bg={GREEN} ink="#FFFFFF" size={60} r={-6} /></g>}
    {/* crosshair on the target card */}
    {f >= high && <g transform={`translate(${targetX} 1140) rotate(${(f - high) * 2}) scale(1.15)`} opacity={ko && f < mv ? 0 : pop(f, high, 6)}><circle r={150} fill="none" stroke={RED} strokeWidth={7} strokeDasharray="30 20" /><path d="M-180 0 H-120 M120 0 H180 M0 -180 V-120 M0 120 V180" stroke={RED} strokeWidth={8} /></g>}
    {/* the extra-money hose: a stream of coins and bills from your bag to the target card */}
    <CoinStream x0={hand.x + 40} y0={hand.y - 40} x1={aim ? FIGHTERS[1].x : FIGHTERS[0].x} y1={1100} t={f} n={8} lift={200} speed={16} o={(f >= extra && !ko) || f >= next ? 1 : 0} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {f >= and && f < gone && <g transform={`translate(${hand.x + 10} ${hand.y - 10})`}><path d="M-60 40 Q-80 -60 -20 -80 Q0 -90 20 -80 Q80 -60 60 40Z" fill="#C9A26A" stroke={INK} strokeWidth={6} /><text y={0} textAnchor="middle" fill={INK} style={BB(40)}>EXTRA</text></g>}
    <Pill x={540} y={480} text="EVERY EXTRA DOLLAR" k={pop(f, extra, 8) * (f < gone ? 1 : 0)} bg={GOLD} size={54} />
    <Pill x={720} y={480} text="NEXT!" k={pop(f, next, 6)} bg={LILAC} ink="#FFFFFF" size={64} r={-4} />
    <ArenaFront t={f} />
    <Grade id="ar-g" tint="#B49CFF" tintO={0.04} vig={0.45} />
  </Shot>
}

export const CCDEBT_B = [
  makePiece('dd-step2', 'Step two: neon STEP TWO; kitchen at dusk, coins stream from the grumpy coral card into a cool blue 0% card; phone credit gauge swings to GOOD; a 21-month planner gets a 0% stamp per month; a balance scale: small FEE bag vs a huge YEAR OF INTEREST bag slamming down',
    { canvas: 'tall', mood: 'light', Component: DdStep2,
      beats: [...beat('s6', ['']), ...beat('s7', ['', 'move', 'zero', 'card']), ...beat('s8', ['', 'good', 'some', 'no', 'twentyone', 'months']), ...beat('s9', ['', 'fee', 'three', 'but', 'far', 'year'])],
      scenes: [S('s6', 'step two card', ['neon sign', 'brick wall', 'wooden ledge', 'plant', 'speaker', '0% card']), S('s7', 'move the balance', ['kitchen', 'dusk window', 'counter', 'debt card', '0% card', 'coin stream']), S('s8', 'credit is good', ['phone', 'gauge', 'hand']), S('s8:some', 'twenty-one months', ['planner', '0% stamps', 'blue card', 'kettle', 'fruit bowl']), S('s9', 'fee vs interest', ['balance scale', 'fee bag', 'interest bag'])],
      sfx: [['s6', 'riser', 0.3], ['s7:move', 'coin', 0.4], ['s8:good', 'ding', 0.35], ['s8:twentyone', 'pop', 0.35], ['s9:year', 'impact', 0.45]] }),
  makePiece('dd-step3', 'Step three: neon STEP THREE; a boxing ring where three debt cards wear rate belts (29%, 22%, 18%); you coach; a crosshair locks on 29%; minimum coins plink on each; every extra dollar streams into the 29% card until it is knocked out, then the stream swings to the next',
    { canvas: 'tall', mood: 'dark', Component: DdStep3,
      beats: [...beat('s10', ['']), ...beat('s11', ['', 'highest', 'first']), ...beat('s12', ['', 'more', 'minimum', 'all', 'and', 'extra', 'highest', 'rate']), ...beat('s13', ['', 'gone', 'move', 'next'])],
      scenes: [S('s10', 'step three card', ['neon sign', 'brick wall', 'wooden ledge', 'plant', 'speaker', 'target']), S('s11', 'debt fight', ['arena', 'crowd', 'spotlights', 'big screen', 'ring', 'three cards', 'belts', 'health bars', 'gloves', 'crosshair', 'coins'])],
      sfx: [['s10', 'riser', 0.3], ['s11:highest', 'ding', 0.35], ['s12:minimum', 'coin', 0.3], ['s12:extra', 'cash', 0.35], ['s13:gone', 'impact', 0.45], ['s13:next', 'whoosh', 0.3]] }),
]
