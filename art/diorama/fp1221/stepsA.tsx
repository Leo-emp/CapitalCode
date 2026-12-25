// ============================================================
// "How to Make a Financial Plan in 7 Steps" (2026-12-21) — STEP 1 (net worth, s8–s14), STEP 2 (budget, s15–s19),
// STEP 3 (emergency fund, s20–s23). Shot per phrase, hard cuts, each shot its own paper-craft set.
// NO PILE-UPS: money shows as one strip cut into slices, jars in a neat row, notes marching in a line.
// Surprise beats: a ball-and-chain LOAN on your ankle; fog wipes off the map to reveal YOU ARE HERE; the $600 starts to
// float out of the window, then six notes put on hard hats and line up for their jobs; a storm over your umbrella.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam, handOf, type At } from '../story/kit'
import {
  INK, SKY, SKY_D, SKY_L, SUN, SUN_D, SUN_L, TOM, TOM_D, TOM_L, LEAF, LEAF_D, LEAF_L, SAND, SAND_D, PAPER, LILAC, LILAC_D, NIGHT, WOODF, WOODF_D, GREY, BB,
  pop, spring, fin, push, wob, arc, Ground, Tag, Note, Coin, Env, Phone, Cal, Pot, Win, Room, Pendant, Table, Wallet,
} from './kit'
import { StepCard } from './card'
import { P, beat, S } from './hook'

// ------------------------------------------------------------ small shared props
// # a paper piggy bank
export const Piggy: React.FC<{ x: number; y: number; s?: number; c?: string; label?: string }> = ({ x, y, s = 1, c = TOM_L, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ground x={0} y={4} rx={110} />
    {[-60, 50].map((lx) => <rect key={lx} x={lx - 14} y={-40} width={28} height={44} rx={8} fill={c} stroke={INK} strokeWidth={5} />)}
    <ellipse cx={0} cy={-100} rx={130} ry={90} fill={c} stroke={INK} strokeWidth={6} />
    <ellipse cx={130} cy={-100} rx={30} ry={34} fill={c} stroke={INK} strokeWidth={5} /><circle cx={124} cy={-104} r={5} fill={INK} /><circle cx={138} cy={-104} r={5} fill={INK} />
    <path d="M40 -186 l20 -40 l20 44Z" fill={c} stroke={INK} strokeWidth={5} /><circle cx={70} cy={-130} r={8} fill={INK} />
    <rect x={-40} y={-196} width={80} height={14} rx={7} fill={INK} />
    {label && <text y={-80} textAnchor="middle" fill={INK} style={BB(40)}>{label}</text>}
  </g>
)
// # a glass jar that fills with neat coin layers
export const Jar: React.FC<{ x: number; y: number; s?: number; fill?: number; label?: string; c?: string }> = ({ x, y, s = 1, fill = 0, label, c = SKY }) => {
  const rows = Math.round(clamp01(fill) * 6)
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ground x={0} y={4} rx={90} />
    <path d="M-80 -20 Q-86 -200 -64 -230 L64 -230 Q86 -200 80 -20 Q80 0 60 0 L-60 0 Q-80 0 -80 -20Z" fill="#E6F4FF" opacity={0.6} stroke={INK} strokeWidth={5} />
    {Array.from({ length: rows }, (_, r) => <g key={r}>{[-40, 0, 40].map((cx) => <g key={cx} transform={`translate(${cx + (r % 2) * 10 - 5} ${-24 - r * 30}) scale(1 0.42)`}><circle r={24} fill={SUN_D} stroke={INK} strokeWidth={5} /><circle r={18} fill={SUN} /></g>)}</g>)}
    <rect x={-70} y={-262} width={140} height={34} rx={8} fill={c} stroke={INK} strokeWidth={5} />
    {label && <g transform="translate(0 -120)"><rect x={-70} y={-26} width={140} height={46} rx={10} fill={PAPER} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={INK} style={BB(label.length > 6 ? 26 : 34)}>{label}</text></g>}
  </g>
}
// # a magnifying glass
const Lens: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -30 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-12} y={50} width={24} height={110} rx={10} fill={WOODF_D} stroke={INK} strokeWidth={5} /><circle r={60} fill={SKY_L} opacity={0.7} stroke={INK} strokeWidth={8} /><path d="M-30 -24 A40 40 0 0 1 10 -42" stroke="#FFF" strokeWidth={8} fill="none" /></g>
)

// ============================================================ STEP 1 — WHERE YOU STAND
// # shot 1b: how much in savings? you lift your piggy bank off the shelf and a gauge reads it
const Savings: React.FC<{ f: number; s10: number; savings: number; next: number }> = ({ f, s10, savings, next }) => {
  const hero = P(300, 1440, 1.25)
  return <Shot cam={push(f, s10, next, 560, 1000, 1.08, 1.14)}>
    <Room id="fa1" wall={['#FFE0D0', '#FFF4EC']} pat="dot" dado="#F8C8B4">
      <Win id="fa1-w" x={820} y={430} w={280} h={300} kind="day" blind={SKY} />
      <rect x={480} y={760} width={500} height={20} rx={6} fill={WOODF_D} stroke={INK} strokeWidth={4} />
      {[520, 580, 640].map((bx, i) => <rect key={bx} x={bx} y={660 + i * 6} width={44} height={100 - i * 6} rx={6} fill={[LEAF, SUN, LILAC][i]} stroke={INK} strokeWidth={3} />)}
      <Pendant x={300} y={140} c={LEAF} />
    </Room>
    <Pot x={990} y={1270} s={1.2} />
    <Cast who="hero" pose={act(f, [[s10, 'reachUp', 'thinking'], [savings, 'holdUp', 'smiling']])} at={hero} f={f} />
    <g transform={`translate(${lerp(780, 600, pop(f, savings, 10))} ${lerp(760, 900, pop(f, savings, 10))})`}><Piggy x={0} y={0} s={0.9} label="SAVINGS" /></g>
    {/* a dial reading the savings */}
    <g transform="translate(820 1120)" opacity={pop(f, savings + 4, 6)}><rect x={-120} y={-90} width={240} height={150} rx={20} fill={PAPER} stroke={INK} strokeWidth={6} /><path d="M-80 30 A80 80 0 0 1 80 30" stroke={LEAF} strokeWidth={14} fill="none" /><rect x={-4} y={-50} width={8} height={80} rx={4} fill={TOM} transform={`rotate(${-70 + 100 * fin(f, savings, next)} 0 30)`} /><circle cx={0} cy={30} r={10} fill={INK} /></g>
    <Grade id="fa1-g" tint="#FFE0B0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 1c: do you have investments? a little plant labelled STOCKS on your laptop desk, a chart rising behind
const Investments: React.FC<{ f: number; s11: number; inv: number; next: number }> = ({ f, s11, inv, next }) => {
  const hero = P(760, 1440, 1.2)
  const g = fin(f, inv, next)
  return <Shot cam={push(f, s11, next, 520, 1000, 1.06, 1.12)}>
    <Room id="fa2" wall={['#D8F0E0', '#F4FFF6']} pat="leaf" dado="#BFE6CC">
      {/* wall chart rising */}
      <rect x={120} y={260} width={460} height={330} rx={14} fill={PAPER} stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={160 + i * 80} y={540 - (60 + i * 40) * g} width={50} height={(60 + i * 40) * g} fill={[SKY, LEAF, SUN, LEAF, TOM][i]} stroke={INK} strokeWidth={3} />)}
      <Win id="fa2-w" x={850} y={430} w={240} h={300} kind="day" blind={LEAF} />
    </Room>
    <Cast who="hero" pose={act(f, [[s11, 'think', 'thinking'], [inv, 'present', 'smiling']])} at={hero} f={f} flip />
    <Table x={380} y={1180} w={520} />
    {/* laptop showing a portfolio pie + a potted sapling labelled STOCKS */}
    <g transform="translate(320 1176)"><rect x={-150} y={-200} width={300} height={190} rx={12} fill={NIGHT} stroke={INK} strokeWidth={6} /><rect x={-136} y={-188} width={272} height={166} rx={6} fill={SKY_L} />
      <circle cx={-50} cy={-104} r={56} fill={SUN} stroke={INK} strokeWidth={4} /><path d="M-50 -104 L-50 -160 A56 56 0 0 1 6 -104Z" fill={LEAF} stroke={INK} strokeWidth={4} /><path d="M-50 -104 L6 -104 A56 56 0 0 1 -50 -48Z" fill={TOM} stroke={INK} strokeWidth={4} />
      {[-150, -120, -90].map((ly) => <rect key={ly} x={30} y={ly} width={80} height={14} rx={7} fill={PAPER} />)}
      <path d="M-180 0 L180 0 L200 20 L-200 20Z" fill={GREY} stroke={INK} strokeWidth={5} /></g>
    <g transform={`translate(560 1176) scale(${0.6 + 0.5 * g})`}><path d="M-40 -60 L40 -60 L30 0 L-30 0Z" fill={TOM} stroke={INK} strokeWidth={5} /><path d="M0 -60 V-170" stroke={LEAF_D} strokeWidth={8} />{[-1, 1].map((d) => <path key={d} d={`M0 -${120 + (d + 1) * 10} q${d * 50} -30 ${d * 70} 0 q${-d * 30} 20 ${-d * 70} 0Z`} fill={LEAF} stroke={INK} strokeWidth={4} />)}</g>
    <Tag x={560} y={1000} text="STOCKS" bg={LEAF_L} s={0.6} o={pop(f, inv + 4, 6)} />
    <Grade id="fa2-g" tint="#E0FFE8" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 1d: do you owe anyone money? a ball-and-chain labelled LOAN clamps onto your ankle
const Owe: React.FC<{ f: number; s12: number; owe: number; next: number }> = ({ f, s12, owe, next }) => {
  const hero = P(420, 1440, 1.3)
  const drop = pop(f, owe, 8)
  return <Shot cam={push(f, s12, next, 540, 1020, 1.06, 1.12)}>
    <Room id="fa3" wall={['#E8DCFF', '#F8F2FF']} pat="diamond" dado="#D0C0F4">
      <Win id="fa3-w" x={800} y={440} w={280} h={300} kind="day" blind={LILAC} />
      <g transform="translate(260 440)"><rect x={-120} y={-100} width={240} height={200} rx={10} fill={PAPER} stroke={INK} strokeWidth={6} /><text y={-40} textAnchor="middle" fill={TOM} style={BB(50)}>IOU</text>{[0, 30, 60].map((ly) => <rect key={ly} x={-80} y={ly - 10} width={160} height={12} rx={6} fill="#D8D0E8" />)}</g>
    </Room>
    <Pot x={980} y={1280} s={1.2} c={LILAC} />
    <Cast who="hero" pose={act(f, [[s12, 'idle', 'neutral'], [owe, 'shock', 'shocked']])} at={hero} f={f} />
    {/* the chain from your ankle to the heavy ball */}
    <g opacity={drop}>
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={460 + i * 50} cy={1430 + i * 4} rx={24} ry={14} fill="none" stroke={GREY} strokeWidth={8} />)}
      <g transform={`translate(780 ${lerp(1100, 1400, drop)})`}><circle r={100} fill={NIGHT} stroke={INK} strokeWidth={7} /><path d="M-60 -50 A70 70 0 0 1 -20 -80" stroke="#FFF" strokeWidth={8} fill="none" opacity={0.4} /><text y={22} textAnchor="middle" fill={TOM_L} style={BB(64)}>LOAN</text></g>
    </g>
    {/* a credit card bill with OWED stamp falls too */}
    <g transform={`translate(760 ${lerp(500, 900, pop(f, owe + 6, 12))}) rotate(-10)`} opacity={pop(f, owe + 6, 6)}><rect x={-110} y={-70} width={220} height={140} rx={16} fill={SKY} stroke={INK} strokeWidth={6} /><rect x={-110} y={-36} width={220} height={26} fill={INK} /><text x={0} y={46} textAnchor="middle" fill={TOM} style={BB(50)}>OWED</text></g>
    <Grade id="fa3-g" tint="#D0C0FF" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot 1e: net worth: a big balance scale; ASSETS on one pan, DEBTS on the other; the result card pops
const NetWorth: React.FC<{ f: number; s13: number; calculate: number; net: number; next: number }> = ({ f, s13, calculate, net, next }) => {
  const tilt = lerp(0, -12, pop(f, calculate, 14))
  const hero = P(160, 1460, 1.05)
  return <Shot cam={push(f, s13, next, 540, 960, 1.0, 1.05)}>
    <Room id="fa4" wall={['#FFF0C0', '#FFFAE8']} floor={['#E2C894', '#C8A870']} fy={1320} pat="dot" />
    {/* the scale */}
    <g transform="translate(560 1300)">
      <rect x={-120} y={-20} width={240} height={40} rx={10} fill={SUN_D} stroke={INK} strokeWidth={6} />
      <rect x={-16} y={-680} width={32} height={660} fill={SUN} stroke={INK} strokeWidth={6} />
      <g transform={`translate(0 -660) rotate(${tilt})`}>
        <rect x={-400} y={-16} width={800} height={32} rx={14} fill={SUN} stroke={INK} strokeWidth={6} />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 360} 0) rotate(${-tilt})`}>
          <path d="M0 0 L-150 300 M0 0 L150 300" stroke={INK} strokeWidth={4} />
          <path d="M-170 300 Q0 380 170 300Z" fill={d < 0 ? LEAF_L : TOM_L} stroke={INK} strokeWidth={6} />
          {d < 0 ? <g opacity={pop(f, s13 + 4, 8)}><Piggy x={-70} y={300} s={0.4} /><g transform="translate(40 300)"><path d="M-30 -40 L30 -40 L24 0 L-24 0Z" fill={TOM} stroke={INK} strokeWidth={4} /><path d="M0 -40 V-100" stroke={LEAF_D} strokeWidth={6} /><circle cx={0} cy={-110} r={22} fill={LEAF} stroke={INK} strokeWidth={4} /></g><g transform="translate(110 300)"><rect x={-34} y={-50} width={68} height={50} fill={PAPER} stroke={INK} strokeWidth={4} /><path d="M-44 -48 L0 -84 L44 -48Z" fill={TOM} stroke={INK} strokeWidth={4} /></g></g>
            : <g opacity={pop(f, s13 + 8, 8)}><g transform="translate(-40 280) rotate(-8)"><rect x={-60} y={-38} width={120} height={76} rx={10} fill={SKY} stroke={INK} strokeWidth={4} /><rect x={-60} y={-20} width={120} height={14} fill={INK} /></g><circle cx={70} cy={270} r={30} fill={NIGHT} stroke={INK} strokeWidth={4} /></g>}
          <Tag x={0} y={430} text={d < 0 ? 'ASSETS' : 'DEBTS'} bg={d < 0 ? LEAF : TOM} ink={d < 0 ? INK : '#FFF'} s={0.7} />
        </g>)}
      </g>
    </g>
    <Cast who="hero" pose={act(f, [[s13, 'present', 'thinking'], [calculate, 'countA', 'thinking'], [net, 'taDa', 'smiling']])} at={hero} f={f} />
    <Tag x={560} y={420} text="NET WORTH" bg={SUN} o={pop(f, net, 6)} s={1.1 * clamp01(spring(f, net, 12))} />
    <text x={560} y={340} textAnchor="middle" fill={INK} style={BB(64)} opacity={pop(f, net + 6, 6)}>ASSETS − DEBTS</text>
    <Grade id="fa4-g" tint="#FFE8A0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 1f: a clear picture: fog wipes off a big wall map and a pin drops: YOU ARE HERE (start of the path)
const Map: React.FC<{ f: number; s14: number; clear: number; starting: number; next: number }> = ({ f, s14, clear, starting, next }) => {
  const hero = P(870, 1440, 1.2)
  const wipe = fin(f, clear, starting + 6)
  return <Shot cam={push(f, s14, next, 520, 960, 1.02, 1.08)}>
    <Room id="fa5" wall={['#CFE6FF', '#EEF6FF']} pat="dot" />
    <defs><clipPath id="fa5-c"><rect x={80} y={260} width={760} height={900} rx={16} /></clipPath></defs>
    <rect x={80} y={270} width={760} height={900} rx={16} fill="#00000026" />
    <g clipPath="url(#fa5-c)">
      <rect x={80} y={260} width={760} height={900} fill={SAND} />
      <path d="M80 760 Q300 700 460 820 T840 780 V1160 H80Z" fill="#9AD8A8" />
      <path d="M560 260 Q600 420 520 560 Q440 700 600 840" stroke={SKY} strokeWidth={40} fill="none" />
      {[[200, 400], [320, 330], [700, 460], [260, 960], [720, 1040]].map(([tx, ty], i) => <g key={i}><path d={`M${tx} ${ty} l-26 50 h52Z`} fill={LEAF_D} stroke={INK} strokeWidth={3} /></g>)}
      {/* the dotted path from start to the goal flag */}
      <path d="M200 1080 Q300 860 460 900 T620 560 T760 340" stroke={TOM} strokeWidth={10} fill="none" strokeDasharray="22 18" />
      <g transform="translate(760 340)"><rect x={-4} y={-90} width={8} height={90} fill={INK} /><path d="M4 -90 L70 -70 L4 -50Z" fill={SUN} stroke={INK} strokeWidth={3} /></g>
      {/* fog layer that wipes away */}
      <rect x={80 + 760 * wipe} y={260} width={760} height={900} fill="#E8EEF6" opacity={0.95} />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={80 + 760 * wipe + 20} cy={300 + i * 160} rx={70} ry={50} fill="#FFFFFF" opacity={wipe < 1 ? 0.9 : 0} />)}
    </g>
    <rect x={80} y={260} width={760} height={900} rx={16} fill="none" stroke={WOODF_D} strokeWidth={18} />
    {/* the pin drops at the start */}
    <g transform={`translate(200 ${lerp(820, 1060, pop(f, starting, 8))})`} opacity={pop(f, starting, 4)}><path d="M0 0 C-40 -50 -40 -100 0 -100 C40 -100 40 -50 0 0Z" fill={TOM} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-66} r={14} fill={PAPER} /></g>
    <Tag x={300} y={1240} text="YOU ARE HERE" bg={TOM} ink="#FFF" s={0.7} o={pop(f, starting + 4, 6)} />
    <Cast who="hero" pose={act(f, [[s14, 'lookFar', 'thinking'], [clear, 'point', 'smiling']])} at={hero} f={f} flip />
    <Grade id="fa5-g" tint="#D0E4FF" tintO={0.04} vig={0.26} />
  </Shot>
}

const Ic1: React.FC = () => <Lens x={0} y={-130} s={1} rot={-25} />

const PiS1: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), s9 = c('s9'), s10 = c('s10'), savings = c('s10:savings'), s11 = c('s11'), inv = c('s11:investments')
  const s12 = c('s12'), owe = c('s12:owe'), s13 = c('s13'), calculate = c('s13:calculate'), net = c('s13:net'), s14 = c('s14'), clear = c('s14:clear'), starting = c('s14:starting'), end = c('s15')
  const shot = cut(f, [[s8, 'card'], [s10, 'sav'], [s11, 'inv'], [s12, 'owe'], [s13, 'net'], [s14, 'map']] as [number, string][])
  if (shot === 'card') return <StepCard f={f} n={1} num={s8} title={s9} next={s10} name="WHERE YOU STAND" sky={['#FFB86A', '#FFE9C0']} icon={<Ic1 />} id="k1" />
  if (shot === 'sav') return <Savings f={f} s10={s10} savings={savings} next={s11} />
  if (shot === 'inv') return <Investments f={f} s11={s11} inv={inv} next={s12} />
  if (shot === 'owe') return <Owe f={f} s12={s12} owe={owe} next={s13} />
  if (shot === 'net') return <NetWorth f={f} s13={s13} calculate={calculate} net={net} next={s14} />
  return <Map f={f} s14={s14} clear={clear} starting={starting} next={end} />
}

// ============================================================ STEP 2 — TRACK YOUR SPENDING
// # shot 2b: back to the $3,000: one long paper money-strip unrolls across the wall
const Strip: React.FC<{ f: number; s17: number; three: number; next: number }> = ({ f, s17, three, next }) => {
  const u = fin(f, s17, next)
  const hero = P(180, 1460, 1.15)
  return <Shot cam={push(f, s17, next, 560, 960, 1.0, 1.05)}>
    <Room id="fb1" wall={['#FFE9A6', '#FFF8E0']} pat="diamond" dado="#F6D88A">
      <Pendant x={540} y={130} c={SKY} />
    </Room>
    <g transform="translate(140 760)">
      <rect x={0} y={0} width={860 * u} height={220} rx={20} fill="#00000026" transform="translate(0 12)" />
      <rect x={0} y={0} width={860 * u} height={220} rx={20} fill={LEAF_L} stroke={INK} strokeWidth={7} />
      {Array.from({ length: 10 }, (_, i) => i * 86 < 860 * u - 40 ? <g key={i}><circle cx={43 + i * 86} cy={110} r={28} fill={SUN} stroke={INK} strokeWidth={4} /><text x={43 + i * 86} y={122} textAnchor="middle" fill={INK} style={BB(34)}>$</text></g> : null)}
    </g>
    <Tag x={570} y={620} text="$3,000" bg={LEAF} s={1.2 * clamp01(spring(f, three, 10))} o={pop(f, three, 6)} />
    <Cast who="hero" pose={act(f, [[s17, 'pull', 'smiling'], [three, 'present', 'smiling']])} at={hero} f={f} />
    <Pot x={990} y={1270} s={1.2} c={SKY} />
    <Grade id="fb1-g" tint="#FFE8A0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 2c: the strip is cut into RENT / FOOD / TRAVEL / OTHER slices that drop into four jars; $600 is left glowing
const Split: React.FC<{ f: number; s18: number; cuts: number[]; six: number; next: number }> = ({ f, s18, cuts, six, next }) => {
  const segs = [{ w: 300, c: TOM, l: 'RENT' }, { w: 170, c: SUN, l: 'FOOD' }, { w: 110, c: SKY, l: 'TRAVEL' }, { w: 108, c: LILAC, l: 'OTHER' }]
  let x0 = 140
  const xs = segs.map((s) => { const x = x0; x0 += s.w; return x })
  const jarX = [210, 420, 630, 840]
  const left = pop(f, six, 8)
  return <Shot cam={push(f, s18, next, 540, 960, 1.0, 1.04)}>
    <Room id="fb2" wall={['#FFE9A6', '#FFF8E0']} floor={['#D9A56E', '#B9844E']} fy={1300} pat="diamond" dado="#F6D88A" />
    {/* the remaining $600 slice */}
    <g transform="translate(828 560)"><rect x={0} y={0} width={172} height={220} rx={16} fill={LEAF_L} stroke={INK} strokeWidth={7} />{left > 0 && <rect x={-20} y={-20} width={212} height={260} rx={24} fill={SUN_L} opacity={0.5 * left} />}<text x={86} y={130} textAnchor="middle" fill={LEAF_D} style={BB(64)} opacity={left}>$600</text></g>
    {/* the four spending slices fall into their jars, one per word */}
    {segs.map((s, i) => { const t = clamp01((f - cuts[i]) / 12); const from = { x: xs[i] + s.w / 2, y: 670 }; const to = { x: jarX[i], y: 1080 }; const p = t > 0 ? arc(from, to, t, 80) : from
      return <g key={s.l}>
        <g transform={`translate(${p.x} ${p.y}) rotate(${t * 20 * (i % 2 ? 1 : -1)}) scale(${lerp(1, 0.45, t)})`}><rect x={-s.w / 2} y={-110} width={s.w} height={220} rx={16} fill={s.c} stroke={INK} strokeWidth={7} /></g>
        <Jar x={jarX[i]} y={1290} s={0.75} fill={t >= 1 ? 0.5 + i * 0.05 : 0} label={s.l} c={s.c} />
      </g> })}
    <Tag x={360} y={420} text="$2,400" bg={TOM} ink="#FFF" o={pop(f, cuts[3] + 10, 6)} s={clamp01(spring(f, cuts[3] + 10, 10))} />
    <Tag x={914} y={460} text="LEFT" bg={SUN} o={left} s={0.8 * clamp01(spring(f, six, 10))} />
    <Grade id="fb2-g" tint="#FFE8A0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 2d: the $600 starts drifting out of the window… then six notes put on hard hats and line up for their jobs
const Jobs: React.FC<{ f: number; s19: number; disappear: number; give: number; next: number }> = ({ f, s19, disappear, give, next }) => {
  const hero = P(160, 1460, 1.1)
  const drift = fin(f, s19, give)
  const jobs = ['SAVE', 'DEBT', 'HOUSE', 'TRIP', 'INVEST', 'FUN']
  return <Shot cam={push(f, s19, next, 540, 980, 1.02, 1.07)}>
    <Room id="fb3" wall={['#CFE6FF', '#EEF6FF']} pat="dot" dado="#B8D4F4">
      <Win id="fb3-w" x={820} y={420} w={300} h={320} kind="day" blind={TOM} />
    </Room>
    {/* before "give": six notes float toward the open window, fading */}
    {f < give && Array.from({ length: 6 }, (_, i) => <Note key={i} x={lerp(380 + i * 30, 820, drift)} y={lerp(1100 - i * 50, 420, drift) + wob(f, disappear, 10, 20)} s={0.7} rot={i * 10 + drift * 40} o={1 - 0.6 * pop(f, disappear, 12)} />)}
    {/* after "give": the notes snap back into a neat row, each in a hard hat with its job sign */}
    {f >= give && jobs.map((j, i) => { const a = give + i * 3; const p = clamp01(spring(f, a, 10)); const x = 270 + i * 126; return <g key={j} transform={`translate(${x} ${1300 - 40 * (1 - p)}) scale(1.3)`} opacity={pop(f, a, 4)}>
      <Note x={0} y={-60} s={0.55} rot={90} />
      <path d="M-40 -150 Q0 -200 40 -150Z" fill={SUN} stroke={INK} strokeWidth={4} /><rect x={-46} y={-154} width={92} height={10} rx={5} fill={SUN_D} stroke={INK} strokeWidth={3} />
      <circle cx={-12} cy={-90} r={5} fill={INK} /><circle cx={12} cy={-90} r={5} fill={INK} /><path d="M-10 -70 q10 8 20 0" stroke={INK} strokeWidth={4} fill="none" />
      <rect x={-4} y={0} width={8} height={60} fill={WOODF_D} transform="translate(56 -120)" />
      <g transform="translate(56 -140)"><rect x={-50} y={-22} width={100} height={40} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={INK} style={BB(28)}>{j}</text></g>
    </g> })}
    <Cast who="hero" pose={act(f, [[s19, 'reachUp', 'worried'], [give, 'point', 'smiling']])} at={hero} f={f} />
    <Tag x={600} y={880} text="EVERY DOLLAR A JOB" bg={SUN} o={pop(f, give + 20, 6)} s={0.85 * clamp01(spring(f, give + 20, 10))} />
    <Grade id="fb3-g" tint="#D0E4FF" tintO={0.04} vig={0.26} />
  </Shot>
}

const Ic2: React.FC = () => <g transform="translate(0 -120)"><rect x={-70} y={-90} width={140} height={180} rx={10} fill={PAPER} stroke={INK} strokeWidth={6} />{[-60, -30, 0, 30, 60].map((ly, i) => <rect key={ly} x={-50} y={ly - 6} width={i % 2 ? 70 : 100} height={12} rx={6} fill={[TOM, SUN, SKY, LILAC, LEAF][i]} />)}</g>

const PiS2: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), s16 = c('s16'), s17 = c('s17'), three = c('s17:three'), s18 = c('s18')
  const cuts = [c('s18:rent'), c('s18:food'), c('s18:transportation'), c('s18:everything')]
  const six = c('s18:six'), s19 = c('s19'), disappear = c('s19:disappear'), give = c('s19:give'), end = c('s20')
  const shot = cut(f, [[s15, 'card'], [s17, 'strip'], [s18, 'split'], [s19, 'jobs']] as [number, string][])
  if (shot === 'card') return <StepCard f={f} n={2} num={s15} title={s16} next={s17} name="TRACK SPENDING" sky={['#9FD0FF', '#E6F2FF']} icon={<Ic2 />} id="k2" tagBg={SUN_L} />
  if (shot === 'strip') return <Strip f={f} s17={s17} three={three} next={s18} />
  if (shot === 'split') return <Split f={f} s18={s18} cuts={cuts} six={six} next={s19} />
  return <Jobs f={f} s19={s19} disappear={disappear} give={give} next={end} />
}

// ============================================================ STEP 3 — A SAFETY NET
// # shot 3b: start putting money aside: a red BREAK-IN-EMERGENCY box on the wall, you slide notes in one at a time
const Aside: React.FC<{ f: number; s22: number; aside: number; emergencies: number; next: number }> = ({ f, s22, aside, emergencies, next }) => {
  const hero = P(300, 1440, 1.25)
  const ins = [aside, aside + 8, emergencies + 4].map((a) => Math.min(a, next - 12))
  const n = ins.filter((a) => f >= a + 10).length
  return <Shot cam={push(f, s22, next, 560, 980, 1.08, 1.14)}>
    <Room id="fc1" wall={['#FFD8C8', '#FFF0E6']} pat="dot" dado="#F6B8A0">
      {/* the glass emergency box */}
      <g transform="translate(720 640)">
        <rect x={-190} y={-230} width={380} height={460} rx={20} fill="#00000026" transform="translate(0 12)" />
        <rect x={-190} y={-230} width={380} height={460} rx={20} fill={TOM} stroke={INK} strokeWidth={8} />
        <rect x={-150} y={-160} width={300} height={300} rx={10} fill="#FFE8E4" stroke={INK} strokeWidth={6} />
        {Array.from({ length: n }, (_, i) => <Note key={i} x={0} y={100 - i * 70} s={0.95} />)}
        <path d="M-140 -150 L-60 -60" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
        <text y={-180} textAnchor="middle" fill="#FFF" style={BB(44)}>EMERGENCY</text>
        <text y={205} textAnchor="middle" fill="#FFF" style={BB(36)}>BREAK GLASS</text>
      </g>
      <Pendant x={300} y={140} c={SUN} />
    </Room>
    <Pot x={100} y={1270} s={1.1} c={SKY} />
    <Cast who="hero" pose={act(f, [[s22, 'idle', 'thinking'], [aside, 'offer', 'smiling']])} at={hero} f={f} />
    {ins.map((a, i) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Note key={i} {...arc({ x: 440, y: 1000 }, { x: 720, y: 740 - i * 70 }, t, 120)} s={0.9} rot={(1 - t) * 30} /> : null })}
    <Grade id="fc1-g" tint="#FFD8A0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 3c: three to six months: a storm (car breakdown, job loss clouds), you stay dry under an umbrella; six month-tiles light
const Storm: React.FC<{ f: number; s23: number; next: number }> = ({ f, s23, next }) => {
  const hero = P(540, 1300, 1.2)
  const tiles = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6']
  return <Shot cam={push(f, s23, next, 540, 980, 1.0, 1.05)}>
    <defs><linearGradient id="fc2-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A4478" /><stop offset="1" stopColor="#8A94C8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#fc2-s)" />
    {/* storm clouds carrying life's surprises */}
    {[[220, 260, 'CAR'], [560, 200, 'JOB'], [880, 280, 'DOCTOR']].map(([cx, cy, t], i) => <g key={i}><ellipse cx={Number(cx)} cy={Number(cy)} rx={180} ry={70} fill="#2A3058" /><ellipse cx={Number(cx) + 60} cy={Number(cy) - 40} rx={100} ry={60} fill="#2A3058" /><text x={Number(cx)} y={Number(cy) + 18} textAnchor="middle" fill={TOM_L} style={BB(52)}>{t}</text></g>)}
    {Array.from({ length: 36 }, (_, i) => { const y = ((i * 211 + (f - s23) * 34) % 1100) + 340; const x = (i * 149) % 1080; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 56} stroke="#B8C4F0" strokeWidth={4} opacity={0.55} /> })}
    <rect x={0} y={1300} width={1080} height={620} fill="#4A5288" />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={120 + i * 220} cy={1420 + (i % 2) * 60} rx={80} ry={12} fill="#7A86C0" opacity={0.6} />)}
    {/* the umbrella: rain bounces off */}
    <g transform="translate(540 760)"><path d="M-300 120 Q-300 -120 0 -120 Q300 -120 300 120 Q250 80 200 120 Q150 80 100 120 Q50 80 0 120 Q-50 80 -100 120 Q-150 80 -200 120 Q-250 80 -300 120Z" fill={TOM} stroke={INK} strokeWidth={7} />
      {[-200, 0, 200].map((x) => <path key={x} d={`M0 -120 Q${x * 0.5} 0 ${x} 120`} stroke={TOM_D} strokeWidth={4} fill="none" />)}
      <rect x={-6} y={-150} width={12} height={40} fill={INK} /><rect x={-6} y={120} width={12} height={330} fill={INK} /></g>
    <Cast who="hero" pose={act(f, [[s23, 'hold', 'smiling']])} at={hero} f={f} />
    <Grade id="fc2-g" tint="#7080D0" tintO={0.05} vig={0.4} />
  </Shot>
}

// # shot 3d: three to six months of essentials: a wall of six month-pages lights up 1–3 then 4–6, one envelope per month
const Months: React.FC<{ f: number; three: number; six: number; saved: number; next: number }> = ({ f, three, six, saved, next }) => {
  const hero = P(540, 1460, 1.15)
  const mons = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN']
  return <Shot cam={push(f, three, next, 540, 960, 1.0, 1.05)}>
    <Room id="fc3" wall={['#D8F0E0', '#F4FFF6']} pat="leaf" dado="#BFE6CC">
      <Pendant x={540} y={120} c={SUN} />
    </Room>
    {mons.map((m, i) => { const lit = pop(f, (i < 3 ? three : six) + (i % 3) * 3, 6); const x = 220 + (i % 3) * 320, y = 470 + Math.floor(i / 3) * 400
      return <g key={m}>
        <Cal x={x} y={y} s={1.15} top={m} big="" c={lit > 0.5 ? (i < 3 ? LEAF : SUN_D) : GREY} />
        <g transform={`translate(${x} ${y + 40}) scale(${clamp01(spring(f, (i < 3 ? three : six) + (i % 3) * 3, 10))})`}><Env x={0} y={0} s={0.7} c={i < 3 ? LEAF_L : SUN_L} /></g>
      </g> })}
    <Cast who="hero" pose={act(f, [[three, 'present', 'smiling'], [saved, 'thumbsUp', 'smiling']])} at={hero} f={f} />
    <Tag x={540} y={1250} text="3–6 MONTHS SAVED" bg={SUN} o={pop(f, saved, 6)} s={0.85 * clamp01(spring(f, saved, 10))} />
    <Pot x={90} y={1270} s={1.2} /><Pot x={990} y={1270} s={1.2} c={SKY} />
    <Grade id="fc3-g" tint="#E0FFE8" tintO={0.04} vig={0.26} />
  </Shot>
}

const Ic3: React.FC = () => <g transform="translate(0 -60)"><path d="M-90 0 Q-90 -90 0 -90 Q90 -90 90 0Z" fill={TOM} stroke={INK} strokeWidth={6} /><rect x={-5} y={0} width={10} height={70} fill={INK} /></g>

const PiS3: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), s21 = c('s21'), s22 = c('s22'), aside = c('s22:aside'), emergencies = c('s22:emergencies')
  const s23 = c('s23'), three = c('s23:three'), six = c('s23:six'), saved = c('s23:saved'), end = c('s24')
  const shot = cut(f, [[s20, 'card'], [s22, 'aside'], [s23, 'storm'], [three, 'months']] as [number, string][])
  if (shot === 'card') return <StepCard f={f} n={3} num={s20} title={s21} next={s22} name="SAFETY NET" sky={['#B8E8C8', '#F0FFF4']} icon={<Ic3 />} id="k3" tagBg={LEAF_L} />
  if (shot === 'aside') return <Aside f={f} s22={s22} aside={aside} emergencies={emergencies} next={s23} />
  if (shot === 'storm') return <Storm f={f} s23={s23} next={three} />
  return <Months f={f} three={three} six={six} saved={saved} next={end} />
}

export const FP_STEPS_A = [
  makePiece('fp-s1', 'Step 1 where you stand: you climb onto stair 1 and a magnifying glass pops up; you lift your SAVINGS piggy bank and a dial reads it; a laptop portfolio pie and a STOCKS sapling growing beside a rising wall chart; a LOAN ball-and-chain clamps onto your ankle and an OWED card bill drops; a big balance scale with ASSETS against DEBTS tips and NET WORTH = ASSETS − DEBTS pops; fog wipes off a wall map and a YOU ARE HERE pin drops at the start of the path',
    { canvas: 'tall', mood: 'light', Component: PiS1,
      beats: [...beat('s8', ['']), ...beat('s9', ['', 'where', 'stand']), ...beat('s10', ['', 'savings']), ...beat('s11', ['', 'investments']), ...beat('s12', ['', 'owe']), ...beat('s13', ['', 'calculate', 'net']), ...beat('s14', ['', 'clear', 'starting'])],
      scenes: [
        S('s8', 'stair one', ['staircase', 'hills', 'clouds', 'sun rays', 'magnifying glass']),
        S('s10', 'piggy shelf', ['piggy bank', 'shelf', 'dial', 'window', 'pendant lamp']),
        S('s11', 'stocks desk', ['laptop pie chart', 'sapling', 'wall chart', 'table', 'window']),
        S('s12', 'loan chain', ['ball and chain', 'owed card', 'iou note', 'window', 'plant']),
        S('s13', 'balance scale', ['balance scale', 'piggy', 'house', 'card', 'net worth tag']),
        S('s14', 'fog map', ['wall map', 'river', 'trees', 'path', 'pin', 'flag']),
      ], sfx: [] }),
  makePiece('fp-s2', 'Step 2 track spending: you climb stair 2 and a colour-coded budget sheet pops up; your $3,000 unrolls as one long paper money strip; the strip is cut into RENT, FOOD, TRAVEL and OTHER slices that drop into four labelled jars ($2,400) leaving a glowing $600 slice; the $600 notes drift toward the window, then snap back into a row wearing hard hats with job signs SAVE, DEBT, HOUSE, TRIP, INVEST, FUN',
    { canvas: 'tall', mood: 'light', Component: PiS2,
      beats: [...beat('s15', ['']), ...beat('s16', ['', 'where', 'month']), ...beat('s17', ['', 'three']), ...beat('s18', ['', 'rent', 'food', 'transportation', 'everything', 'six']), ...beat('s19', ['', 'disappear', 'give'])],
      scenes: [
        S('s15', 'stair two', ['staircase', 'hills', 'clouds', 'budget sheet']),
        S('s17', 'money strip', ['money strip', 'coins', 'pendant lamp', 'plant']),
        S('s18', 'four jars', ['strip slices', 'four jars', 'leftover slice', 'dado wall']),
        S('s19', 'notes with jobs', ['notes with hard hats', 'job signs', 'window', 'drifting notes']),
      ], sfx: [] }),
  makePiece('fp-s3', 'Step 3 safety net: you climb stair 3 and an umbrella pops up; you slide notes one by one into a red EMERGENCY BREAK GLASS box on the wall; in a storm of CAR, JOB and DOCTOR clouds you stay dry under a big umbrella; a wall of six month-pages lights up 1–3 then 4–6, one envelope per month, 3–6 MONTHS SAVED',
    { canvas: 'tall', mood: 'light', Component: PiS3,
      beats: [...beat('s20', ['']), ...beat('s21', ['', 'protection']), ...beat('s22', ['', 'aside', 'emergencies']), ...beat('s23', ['', 'three', 'six', 'saved'])],
      scenes: [
        S('s20', 'stair three', ['staircase', 'hills', 'clouds', 'umbrella icon']),
        S('s22', 'emergency box', ['emergency box', 'notes', 'pendant lamp', 'plant']),
        S('s23', 'storm umbrella', ['umbrella', 'storm clouds', 'rain', 'puddles']),
        S('s23:three', 'six month pages', ['six month calendars', 'envelopes', 'pendant lamp', 'plants']),
      ], sfx: [] }),
]
