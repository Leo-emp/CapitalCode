// ============================================================
// "He Makes $40K a Year and Bought a $90K Truck" (job 20261209-0339), 9:16, ~46 s.
// Viral drama/judgment short (research/references/viral_short/NOTES.md): ONE stage, a bright car
// dealership showroom with a big window, bunting and a shiny red pickup on a turntable. Our hero plays
// "him"; every line pops its prop on the word (take-home cheque, the stretched loan scroll, the payment
// bill eating half his pay bar, the coin tower to $114,000, the value meter dropping, the 10% rule bars).
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { Check, XMark, Sparkle } from '../goals25/props'
import { P, beat, S, pop, spring } from '../goals25/kit'
import { BB, INK, GOLD, GREEN } from '../invest1208/props'

const FL = 1440, H = 1.3
const RED = '#E5484D', BLUE = '#3E6FD8', SKY = '#BFE6FF'
const ease = (f: number, a: number, d: number) => clamp01((f - a) / d)
// # finish an animation before cue b (owner 2026-12-08: animations end before the next shot)
const fin = (f: number, a: number, b: number, pad = 10) => clamp01((f - a) / Math.max(6, b - pad - a))
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US')

// ------------------------------------------------------------ stage: a dealership showroom
export const Showroom: React.FC = () => (
  <g>
    <defs><linearGradient id="tk-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4E2" /><stop offset="1" stopColor="#F6E2C6" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={FL} fill="url(#tk-wall)" />
    {/* # big showroom window with a sunny sky and a road outside */}
    <rect x={60} y={260} width={960} height={620} rx={10} fill={SKY} stroke={INK} strokeWidth={8} />
    <path d="M60 760 Q300 680 540 740 T1020 720 V880 H60 Z" fill="#9BD58A" />
    <rect x={60} y={820} width={960} height={60} fill="#8A8F99" />
    {[300, 540, 780].map((x) => <rect key={x} x={x - 4} y={260} width={8} height={620} fill={INK} />)}
    <circle cx={900} cy={360} r={50} fill="#FFE07A" />
    {/* # bunting flags across the top */}
    <path d="M0 140 Q540 230 1080 140" fill="none" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => { const x = 45 + i * 90, y = 140 + 90 * Math.sin((i + 0.5) / 12 * Math.PI) * 0.95
      return <path key={i} d={`M${x - 26} ${y - 6} L${x + 26} ${y - 6} L${x} ${y + 44} Z`} fill={[RED, GOLD, BLUE, GREEN][i % 4]} stroke={INK} strokeWidth={3} /> })}
    {/* # shiny floor */}
    <rect x={0} y={FL} width={1080} height={1920 - FL} fill="#E9E4DC" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={FL + 40 + i * 80} width={1080} height={4} fill="#D6CFC4" />)}
    <rect x={0} y={FL - 8} width={1080} height={16} fill="#C9BFAF" stroke={INK} strokeWidth={4} />
  </g>
)
// # a big red pickup truck seen from the side (age 0..1 = dusty, faded)
export const Truck: React.FC<{ x: number; y: number; s?: number; shine?: number; age?: number }> = ({ x, y, s = 1, shine = 0, age = 0 }) => {
  const body = age > 0 ? `rgb(${Math.round(lerp(214, 150, age))},${Math.round(lerp(58, 100, age))},${Math.round(lerp(58, 90, age))})` : '#D63A3A'
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sparkle x={0} y={-180} k={shine} r={260} />
    {/* # bed + cab */}
    <path d="M-420 -70 L-420 -190 L-60 -190 L-60 -70 Z" fill={body} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-60 -70 L-60 -320 Q-58 -340 -30 -340 L150 -340 Q180 -340 200 -310 L260 -200 L400 -186 Q440 -180 440 -140 L440 -70 Z" fill={body} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-30 -310 L130 -310 L200 -210 L-30 -210 Z" fill={SKY} stroke={INK} strokeWidth={6} />
    <rect x={-420} y={-90} width={860} height={36} rx={10} fill="#B8BFC9" stroke={INK} strokeWidth={6} />
    <rect x={410} y={-160} width={30} height={30} rx={6} fill="#FFE07A" stroke={INK} strokeWidth={4} />
    <path d="M-400 -150 H-80" stroke="#FFFFFF" strokeWidth={8} opacity={0.35} />
    {[-270, 280].map((wx) => <g key={wx}><circle cx={wx} cy={-40} r={82} fill="#22252D" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-40} r={38} fill="#C8D0DA" stroke={INK} strokeWidth={5} /></g>)}
    {age > 0 && <g opacity={age}>{[[-300, -150], [100, -260], [300, -120], [-150, -120]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={26 + i * 6} fill="#8A7A60" opacity={0.35} />)}</g>}
  </g>
}
const Tag: React.FC<{ x: number; y: number; t: string; k: number; col?: string; size?: number; r?: number }> = ({ x, y, t, k, col = '#FFFFFF', size = 60, r = -4 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${0.7 + 0.3 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <rect x={-(t.length * size * 0.27 + 30)} y={-size * 0.78} width={2 * (t.length * size * 0.27 + 30)} height={size * 1.56} rx={16} fill={col} stroke={INK} strokeWidth={7} />
    <text y={size * 0.36} textAnchor="middle" fill={INK} style={BB(size)}>{t}</text>
  </g>
)
// # the Texas flag on a little stand
const Texas: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k)})`}>
    <rect x={-6} y={0} width={12} height={260} fill="#6A6A6A" />
    <g transform="translate(6 0)"><rect x={0} y={0} width={240} height={160} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={0} y={80} width={240} height={80} fill={RED} stroke={INK} strokeWidth={5} />
      <rect x={0} y={0} width={80} height={160} fill={BLUE} stroke={INK} strokeWidth={5} /><path d="M40 52 L48 74 L72 74 L52 88 L60 110 L40 96 L20 110 L28 88 L8 74 L32 74 Z" fill="#FFFFFF" /></g>
  </g>
)
// # the take-home pay bar: a long green bar; the truck payment eats almost half (red); rent/food/gas squeezed
const PayBar: React.FC<{ x: number; y: number; eat: number; rent: number; food: number; gas: number }> = ({ x, y, eat, rent, food, gas }) => {
  const W = 900, red = W * 0.475 * eat
  return <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={W} height={130} rx={20} fill={GREEN} stroke={INK} strokeWidth={8} />
    <text x={W - 24} y={-24} textAnchor="end" fill={INK} style={BB(56)}>TAKE-HOME $2,800</text>
    {eat > 0 && <g><rect x={0} y={0} width={red} height={130} rx={20} fill={RED} stroke={INK} strokeWidth={8} />{eat > 0.6 && <text x={red / 2} y={88} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>TRUCK</text>}</g>}
    {[['RENT', rent, 0], ['FOOD', food, 1], ['GAS', gas, 2]].map(([t, k, i]) => (k as number) > 0 && <g key={t as string} opacity={Math.min(1, k as number)} transform={`translate(${red + 30 + (i as number) * 150} 22)`}>
      <rect x={0} y={0} width={136} height={86} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={68} y={60} textAnchor="middle" fill={INK} style={BB(46)}>{t as string}</text></g>)}
  </g>
}
// # a loan paper being stretched into a long scroll
const Scroll: React.FC<{ x: number; y: number; len: number }> = ({ x, y, len }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={-80} width={160 + 640 * len} height={160} fill="#FFFBEA" stroke={INK} strokeWidth={7} />
    {Array.from({ length: Math.floor(3 + 12 * len) }, (_, i) => <rect key={i} x={24 + i * 52} y={-44} width={36} height={10} rx={5} fill="#C9D2DC" />)}
    {Array.from({ length: Math.floor(3 + 12 * len) }, (_, i) => <rect key={i} x={24 + i * 52} y={-10} width={30} height={10} rx={5} fill="#C9D2DC" />)}
    <text x={24} y={56} fill={INK} style={BB(40)}>AUTO LOAN</text>
    <circle cx={0} cy={0} r={34} fill="#EADCB8" stroke={INK} strokeWidth={6} /><circle cx={160 + 640 * len} cy={0} r={34} fill="#EADCB8" stroke={INK} strokeWidth={6} />
  </g>
)
// # a coin tower (n coins), with a red top part for the interest
const Coins: React.FC<{ x: number; y: number; n: number; red?: number }> = ({ x, y, n, red = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: Math.floor(n) }, (_, i) => { const isRed = i >= Math.floor(n) - Math.floor(red)
      return <g key={i} transform={`translate(${(i % 2) * 6} ${-i * 34})`}><ellipse cx={0} cy={0} rx={110} ry={26} fill={isRed ? '#B8323A' : '#C99A1E'} stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-10} rx={110} ry={26} fill={isRed ? RED : GOLD} stroke={INK} strokeWidth={5} /></g> })}
  </g>
)
const Calendar: React.FC<{ x: number; y: number; t: string; k: number; s?: number }> = ({ x, y, t, k, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * Math.min(1, k)})`}>
    <rect x={-120} y={-110} width={240} height={220} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-120} y={-110} width={240} height={60} rx={16} fill={RED} />
    <text y={60} textAnchor="middle" fill={INK} style={BB(t.length > 4 ? 64 : 86)}>{t}</text>
  </g>
)

// ============================================================ the reel
const Trk: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), forty = c('s1:forty'), ninety = c('s1:ninety'), truck = c('s1:truck'), s2 = c('s2')
  const s3 = c('s3'), texas = c('s3:texas'), taxes = c('s3:taxes'), home = c('s3:home')
  const s4 = c('s4'), no = c('s4:no'), dealer = c('s4:dealer'), stretched = c('s4:stretched'), seven = c('s4:seven'), percent = c('s4:percent')
  const s5 = c('s5'), payment = c('s5:payment'), thirteen = c('s5:thirteen')
  const s6 = c('s6'), half = c('s6:half'), rent = c('s6:rent'), food = c('s6:food'), gas = c('s6:gas')
  const s7 = c('s7'), one = c('s7:one'), it = c('s7:it'), s8 = c('s8'), interest = c('s8:interest')
  const s9 = c('s9'), five = c('s9:five'), less = c('s9:less'), s10 = c('s10'), rule = c('s10:rule'), ten = c('s10:ten')
  const s11 = c('s11'), three = c('s11:three'), not = c('s11:not'), s12 = c('s12'), crazy = c('s12:crazy'), people = c('s12:people'), s13 = c('s13')
  const part = cut(f, [[s1, 'hook'], [s3, 'pay'], [s4, 'loan'], [s5, 'bill'], [s7, 'total'], [s9, 'value'], [s10, 'rule'], [s12, 'ask']])

  if (part === 'hook') {
    // # frame 0: hero by the shiny truck; "$40,000 / YEAR" on him, "$90,000" on the truck, then "WOULD YOU?"
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Showroom />
      <ellipse cx={650} cy={FL - 4} rx={440} ry={40} fill="#D8D0C4" stroke={INK} strokeWidth={5} />
      <Truck x={650} y={FL - 20} s={0.88} shine={ease(f, truck, 20)} />
      <Cast who="hero" pose={act(f, [[s1, 'present', 'smiling'], [truck, 'taDa', 'smiling'], [s2, 'shrug', 'thinking']])} at={P(170, FL + 90, H)} f={f} />
      <Tag x={270} y={640} t="$40,000 / YEAR" k={pop(f, forty, 8)} col="#E2F7EA" size={52} />
      <Tag x={760} y={1000} t="$90,000" k={pop(f, ninety, 8)} col="#FFF6D8" size={78} r={5} />
      <Tag x={540} y={560} t="WOULD YOU?" k={pop(f, s2, 6)} col="#FFFFFF" size={90} r={-2} />
      <Grade id="tk-h" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (part === 'pay') {
    // # Texas flag pops, a tax bite takes a corner off his cheque, "$2,800 / MONTH" take-home
    const bite = ease(f, taxes, 12)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Showroom />
      <Truck x={760} y={FL - 20} s={0.7} />
      <Texas x={110} y={950} k={spring(f, texas)} />
      <g transform={`translate(560 640) rotate(-3) scale(${spring(f, s3) || 1})`}>
        <rect x={-300} y={-130} width={600} height={260} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <text x={-260} y={-60} fill={INK} style={BB(46)}>PAYCHECK</text>
        <rect x={-260} y={-30} width={300} height={14} rx={7} fill="#C9D2DC" /><rect x={-260} y={0} width={220} height={14} rx={7} fill="#C9D2DC" />
        {bite > 0 && <g opacity={bite}><path d="M300 -130 L300 30 Q230 10 210 -40 Q170 -60 170 -130 Z" fill="#F6E2C6" stroke={INK} strokeWidth={6} /><Tag x={300} y={-170} t="TAXES" k={bite} col="#FFD3D3" size={40} r={8} /></g>}
        <Tag x={0} y={80} t="$2,800 / MONTH" k={pop(f, home, 8)} col="#E2F7EA" size={58} r={0} />
      </g>
      <Cast who="hero" pose={act(f, [[s3, 'point', 'neutral'], [home, 'holdUp', 'smiling']])} at={P(300, FL + 90, H)} f={f} />
      <Grade id="tk-p" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (part === 'loan') {
    // # empty pockets (no down payment); the dealer pulls the loan paper into a long scroll; "7 YEARS", "7%"
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Showroom />
      <Truck x={760} y={FL - 20} s={0.7} />
      <Tag x={240} y={470} t="$0 DOWN" k={pop(f, no, 8)} col="#FFD3D3" size={60} />
      {f >= dealer && <Scroll x={120} y={640} len={fin(f, stretched, s5, 4)} />}
      <Calendar x={560} y={900} t="7 YEARS" k={pop(f, seven, 8)} />
      <Tag x={560} y={1090} t="7% APR" k={pop(f, percent, 8)} col="#FFF6D8" size={62} r={4} />
      <Cast who="hero" pose={act(f, [[s4, 'emptyPockets', 'worried'], [stretched, 'shock', 'shocked']])} at={P(170, FL + 90, H)} f={f} />
      {f >= dealer && <Cast who="fdC" pose={act(f, [[dealer, 'offer', 'smiling'], [stretched, 'pull', 'smiling']])} at={P(930, FL + 90, H)} f={f} seed={5} flip />}
      <Grade id="tk-l" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (part === 'bill') {
    // # a giant bill "$1,360 / MONTH" slams down; his pay bar fills almost half red; rent, food, gas squeeze in
    const slam = f >= thirteen ? spring(f, thirteen, 10) : 0
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Showroom />
      <g opacity={pop(f, payment, 8)} transform={`translate(540 430) rotate(-2) scale(${slam || (f >= payment ? 0.85 : 0)})`}>
        <rect x={-320} y={-170} width={640} height={340} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
        <rect x={-320} y={-170} width={640} height={80} rx={18} fill={RED} /><text y={-112} textAnchor="middle" fill="#FFFFFF" style={BB(52)}>TRUCK PAYMENT</text>
        <text y={50} textAnchor="middle" fill={INK} style={BB(130)}>{f >= thirteen ? '$1,360' : '$ . . .'}</text>
        <text y={130} textAnchor="middle" fill={INK} style={BB(52)}>EVERY MONTH</text>
      </g>
      {f >= s6 && <PayBar x={90} y={720} eat={fin(f, half - 4, rent, 2)} rent={pop(f, rent, 6)} food={pop(f, food, 6)} gas={pop(f, gas, 6)} />}
      <Cast who="hero" pose={act(f, [[s5, 'scratchHead', 'worried'], [thirteen, 'shock', 'shocked'], [s6, 'facepalm', 'worried'], [rent, 'despair', 'worried']])} at={P(540, FL + 90, H)} f={f} />
      <Grade id="tk-b" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (part === 'total') {
    // # coins stack up to $114,000 over seven years; the top part turns red: $24,000 is just interest
    const n = lerp(0, 18, fin(f, s7, s8, 6)), cnt = lerp(0, 114000, fin(f, one, it, 0))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Showroom />
      <Calendar x={180} y={560} t="7 YEARS" k={1} s={0.8} />
      <Coins x={540} y={FL - 30} n={Math.max(1, n)} red={f >= s8 ? 4 * ease(f, s8, 10) : 0} />
      <Tag x={540} y={420} t={money(cnt)} k={pop(f, one, 6)} col="#FFF6D8" size={92} r={0} />
      <Tag x={860} y={800} t="INTEREST $24,000" k={pop(f, interest - 6, 8)} col="#FFD3D3" size={44} r={6} />
      <Cast who="hero" pose={act(f, [[s7, 'think', 'worried'], [one, 'shock', 'shocked'], [s8, 'despair', 'worried']])} at={P(190, FL + 90, H)} f={f} />
      <Grade id="tk-t" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (part === 'value') {
    // # five years later: the truck fades and gets dusty; its value meter drops from $90,000 to under half
    const age = fin(f, five, less, 0), v = lerp(90000, 40000, fin(f, five, s10, 6))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Showroom />
      <Truck x={560} y={FL - 20} s={0.95} age={age} />
      <Calendar x={180} y={560} t={f >= five ? `YEAR ${Math.max(1, Math.round(lerp(1, 5, age)))}` : 'YEAR 1'} k={1} s={0.8} />
      <g transform="translate(820 560)">
        <rect x={-150} y={-170} width={300} height={340} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <text y={-110} textAnchor="middle" fill={INK} style={BB(44)}>WORTH</text>
        <rect x={-110} y={-80} width={220} height={200} rx={10} fill="#EEE" stroke={INK} strokeWidth={5} />
        <rect x={-110} y={120 - 200 * (v / 90000)} width={220} height={200 * (v / 90000)} rx={10} fill={v < 45000 ? RED : GREEN} stroke={INK} strokeWidth={5} />
        <text y={40} textAnchor="middle" fill={INK} style={BB(54)}>{money(v)}</text>
      </g>
      <Tag x={820} y={830} t="LESS THAN HALF" k={pop(f, less, 8)} col="#FFD3D3" size={46} r={4} />
      <Grade id="tk-v" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (part === 'rule') {
    // # the 10% rule: a ruler-sign "10% OF INCOME"; two bars: what fits ($330, green) vs what he pays ($1,360, red)
    const g1 = fin(f, three, not, 2), g2 = fin(f, not, s12, 4)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Showroom />
      <Tag x={540} y={470} t="THE 10% RULE" k={pop(f, rule, 8)} col="#E2F7EA" size={84} r={-2} />
      <Tag x={540} y={620} t="CAR COSTS UNDER 10% OF INCOME" k={pop(f, ten, 8)} col="#FFFFFF" size={40} r={0} />
      {f >= s11 && <g>
        <rect x={260} y={FL - 30 - 140 * g1} width={180} height={140 * g1} rx={10} fill={GREEN} stroke={INK} strokeWidth={7} />
        <Tag x={350} y={FL - 230} t="$330" k={pop(f, three, 8)} col="#E2F7EA" size={60} r={0} />
        <rect x={640} y={FL - 30 - 560 * g2} width={180} height={560 * g2} rx={10} fill={RED} stroke={INK} strokeWidth={7} />
        <Tag x={730} y={FL - 660} t="$1,360" k={pop(f, not, 8)} col="#FFD3D3" size={60} r={0} />
        <Check x={490} y={FL - 330} s={0.9} k={pop(f, three + 10, 8)} />
        <XMark x={900} y={FL - 420} s={0.9} k={pop(f, not + 8, 8)} />
      </g>}
      <Cast who="hero" pose={act(f, [[s10, 'explain', 'neutral'], [ten, 'pointUp', 'neutral'], [s11, 'point', 'thinking'], [not, 'facepalm', 'worried']])} at={P(110, FL + 90, H * 0.9)} f={f} />
      <Grade id="tk-r" tint="#FFD08A" tintO={0.04} vig={0.2} />
    </Shot>
  }
  // # the judgment: the hero beside his truck; "CRAZY?" sign vs "NORMAL NOW?" sign; then he waves
  const pose = f >= s13 ? act(f, [[s13, Math.floor((f - s13) / 10) % 2 ? 'waveB' : 'waveA', 'smiling']]) : act(f, [[s12, 'shrug', 'thinking'], [crazy, 'scratchHead', 'thinking'], [people, 'shrug', 'smiling']])
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Showroom />
    <ellipse cx={600} cy={FL - 4} rx={480} ry={40} fill="#D8D0C4" stroke={INK} strokeWidth={5} />
    <Truck x={600} y={FL - 20} s={0.95} />
    <Cast who="hero" pose={pose} at={P(170, FL + 90, H)} f={f} />
    <Tag x={300} y={560} t="CRAZY?" k={pop(f, crazy, 8)} col="#FFD3D3" size={90} r={-5} />
    <Tag x={760} y={560} t="NORMAL NOW?" k={pop(f, people, 8)} col="#E2F7EA" size={70} r={5} />
    <Grade id="tk-a" tint="#FFD08A" tintO={0.04} vig={0.2} />
  </Shot>
}

export const TRUCK1209 = [
  makePiece('trk-main', 'He makes $40K and bought a $90K truck: one bright dealership showroom with a big window, bunting and a red pickup; $40,000/YEAR and $90,000 tags, WOULD YOU?, Texas flag and a paycheck with a tax bite ($2,800/month), $0 down + a dealer stretching the loan into a long scroll (7 years, 7%), a giant $1,360 bill and his pay bar half eaten red with rent/food/gas squeezed, a coin tower counting to $114,000 with $24,000 red interest, the truck fading over five years as its value meter drops under half, the 10% rule bars $330 vs $1,360, then CRAZY? vs NORMAL NOW?',
    { canvas: 'tall', mood: 'light', Component: Trk,
      beats: [...beat('s1', ['', 'forty', 'ninety', 'truck']), ...beat('s2', ['']), ...beat('s3', ['', 'texas', 'taxes', 'home']),
        ...beat('s4', ['', 'no', 'dealer', 'stretched', 'seven', 'percent']), ...beat('s5', ['', 'payment', 'thirteen']), ...beat('s6', ['', 'half', 'rent', 'food', 'gas']),
        ...beat('s7', ['', 'one', 'it']), ...beat('s8', ['', 'interest']), ...beat('s9', ['', 'five', 'less']), ...beat('s10', ['', 'rule', 'ten']),
        ...beat('s11', ['', 'three', 'not']), ...beat('s12', ['', 'crazy', 'people']), ...beat('s13', [''])],
      scenes: [S('s1', '$40K vs $90K', ['showroom', 'red pickup', 'hero', '$40,000/YEAR tag', '$90,000 tag', 'WOULD YOU?']),
        S('s3', 'take-home', ['showroom', 'Texas flag', 'paycheck', 'tax bite', '$2,800/MONTH']),
        S('s4', 'loan', ['showroom', '$0 DOWN', 'dealer', 'loan scroll', '7 YEARS calendar', '7% APR']),
        S('s5', 'payment', ['showroom', 'giant $1,360 bill', 'pay bar', 'rent food gas', 'shocked hero']),
        S('s7', 'total', ['showroom', 'coin tower', '$114,000 counter', 'red interest coins', '7 YEARS']),
        S('s9', 'value', ['showroom', 'fading truck', 'year counter', 'value meter', 'LESS THAN HALF']),
        S('s10', '10% rule', ['showroom', 'THE 10% RULE sign', '$330 green bar', '$1,360 red bar', 'check and X']),
        S('s12', 'judgment', ['showroom', 'truck', 'hero shrugging', 'CRAZY?', 'NORMAL NOW?'])], sfx: [] }),
]
