// ============================================================
// "Divide Any Price by Your Real Hourly Pay" (job 20261209-0426), 9:16, ~43 s.
// Viral formula short (research/references/viral_short/NOTES.md: "routine/formula" winners): ONE stage,
// a bright sneaker-and-gadget shop with a big wall clock. Our hero turns price tags into HOURS:
// the $200 sneakers = 10 hours, taxes bite his $20 coin, a little car drives the unpaid commute, his
// real pay drops to $15, the sneakers become 13 hours, a $1,000 phone eats a week and a half of workdays,
// the book that named it, then "how many hours?" (no ÷ glyph in Bebas: the division sign is drawn).
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { Check, XMark, Sparkle } from '../goals25/props'
import { P, beat, S, pop, spring } from '../goals25/kit'
import { BB, INK, GOLD, GREEN } from '../invest1208/props'

const FL = 1440, H = 1.3
const RED = '#E5484D', BLUE = '#3E6FD8', TEAL = '#2FA39A'
const ease = (f: number, a: number, d: number) => clamp01((f - a) / d)
const fin = (f: number, a: number, b: number, pad = 10) => clamp01((f - a) / Math.max(6, b - pad - a))

// ------------------------------------------------------------ stage: a bright shop
export const Shop: React.FC<{ hours?: number }> = ({ hours = 0 }) => (
  <g>
    <defs><linearGradient id="hr-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6F4F1" /><stop offset="1" stopColor="#CFE8E3" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={FL} fill="url(#hr-wall)" />
    {/* # shelves of shoe boxes on both sides */}
    {[0, 1, 2].map((r) => <g key={r}>
      {[[30, 230], [850, 1050]].map(([x0, x1]) => <g key={x0}><rect x={x0} y={520 + r * 260} width={x1 - x0} height={16} fill="#B98A5A" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((i) => <rect key={i} x={x0 + 8 + i * 64} y={520 + r * 260 - 70} width={56} height={70} rx={6} fill={[RED, BLUE, GOLD, TEAL][(i + r) % 4]} stroke={INK} strokeWidth={4} />)}</g>)}
    </g>)}
    {/* # big wall clock (hours = hand turns) */}
    <g transform="translate(540 300)">
      <circle r={130} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-4} y={-120} width={8} height={20} fill={INK} transform={`rotate(${i * 30})`} />)}
      <path d={`M0 0 L0 -70`} stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${hours * 30})`} />
      <path d={`M0 0 L0 -100`} stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${hours * 360})`} />
      <circle r={12} fill={INK} />
    </g>
    <rect x={0} y={FL} width={1080} height={1920 - FL} fill="#D9CBB4" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={FL} width={4} height={480} fill="#C4B49A" />)}
    <rect x={0} y={FL - 8} width={1080} height={16} fill="#B8A688" stroke={INK} strokeWidth={4} />
  </g>
)
const Tag: React.FC<{ x: number; y: number; t: string; k: number; col?: string; size?: number; r?: number }> = ({ x, y, t, k, col = '#FFFFFF', size = 60, r = -4 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${0.7 + 0.3 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <rect x={-(t.length * size * 0.27 + 30)} y={-size * 0.78} width={2 * (t.length * size * 0.27 + 30)} height={size * 1.56} rx={16} fill={col} stroke={INK} strokeWidth={7} />
    <text y={size * 0.36} textAnchor="middle" fill={INK} style={BB(size)}>{t}</text>
  </g>
)
// # a white pedestal with a product on it
export const Pedestal: React.FC<{ x: number; children?: React.ReactNode }> = ({ x, children }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-140} y={1150} width={280} height={FL - 1150} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-160} y={1134} width={320} height={28} rx={6} fill="#EDE6D8" stroke={INK} strokeWidth={6} />
    <g transform="translate(0 1134)">{children}</g>
  </g>
)
export const Sneaker: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-130 0 L-130 -50 Q-120 -90 -70 -96 L-20 -100 Q10 -60 60 -50 L120 -40 Q150 -30 150 0 Z" fill={RED} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-140} y={-16} width={300} height={24} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {[-60, -36, -12].map((x) => <path key={x} d={`M${x} -90 L${x + 30} -60`} stroke="#FFFFFF" strokeWidth={6} />)}
    <path d="M-110 -40 Q-40 -20 40 -40" stroke="#FFFFFF" strokeWidth={8} fill="none" />
  </g>
)
const PhoneProp: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) translate(0 -150)`}>
    <rect x={-80} y={-140} width={160} height={290} rx={26} fill="#22252D" stroke={INK} strokeWidth={7} />
    <rect x={-66} y={-118} width={132} height={240} rx={10} fill="#9FD8F0" />
    <circle cx={0} cy={-40} r={34} fill="#FFFFFF" opacity={0.5} />
  </g>
)
// # the drawn division sign (Bebas renders ÷ wrong)
export const Divide: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * Math.min(1, k)})`}>
    <circle r={80} fill={GOLD} stroke={INK} strokeWidth={7} />
    <rect x={-44} y={-8} width={88} height={16} rx={8} fill={INK} /><circle cy={-32} r={11} fill={INK} /><circle cy={32} r={11} fill={INK} />
  </g>
)
// # a big gold coin with a value; bite 0..1 takes a chunk out (taxes)
const BigCoin: React.FC<{ x: number; y: number; t: string; bite?: number; s?: number }> = ({ x, y, t, bite = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <clipPath id="hr-bite"><path d={`M-200 -200 H200 V200 H-200 Z M${150} ${-150} m-${80 * bite} 0 a${80 * bite} ${80 * bite} 0 1 0 ${160 * bite} 0 a${80 * bite} ${80 * bite} 0 1 0 -${160 * bite} 0`} clipRule="evenodd" /></clipPath>
    <g clipPath="url(#hr-bite)"><circle r={150} fill="#C99A1E" stroke={INK} strokeWidth={8} /><circle r={122} fill={GOLD} stroke={INK} strokeWidth={5} />
      <text y={36} textAnchor="middle" fill={INK} style={BB(t.length > 3 ? 92 : 110)}>{t}</text></g>
  </g>
)
// # work-week strip: 10 day boxes (two weeks); fill = days used
const Weeks: React.FC<{ x: number; y: number; fill: number }> = ({ x, y, fill }) => (
  <g transform={`translate(${x} ${y})`}>
    {['M', 'T', 'W', 'T', 'F', 'M', 'T', 'W', 'T', 'F'].map((d, i) => { const k = clamp01(fill - i)
      return <g key={i} transform={`translate(${(i % 5) * 150 + (i >= 5 ? 0 : 0)} ${i >= 5 ? 170 : 0})`}>
        <rect x={0} y={0} width={130} height={140} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        <rect x={0} y={140 - 140 * k} width={130} height={140 * k} rx={14} fill={RED} opacity={0.85} />
        <text x={65} y={92} textAnchor="middle" fill={INK} style={BB(66)}>{d}</text></g> })}
  </g>
)

// ============================================================ the reel
const Hrs: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), divide = c('s1:divide'), pay = c('s1:pay'), s2 = c('s2'), twenty = c('s2:twenty')
  const s3 = c('s3'), sneakers = c('s3:sneakers'), ten = c('s3:ten'), life = c('s3:life')
  const s4 = c('s4'), keep = c('s4:keep'), s5 = c('s5'), taxes = c('s5:taxes'), seventeen = c('s5:seventeen')
  const s6 = c('s6'), work = c('s6:work'), back = c('s6:back'), paid = c('s6:paid'), s7 = c('s7'), fifteen = c('s7:fifteen')
  const s8 = c('s8'), thirteen = c('s8:thirteen'), s9 = c('s9'), phone = c('s9:phone'), sixty = c('s9:hours'), week = c('s9:week')
  const s10 = c('s10'), book = c('s10:book'), wage = c('s10:wage'), s11 = c('s11'), afford = c('s11:afford'), hours11 = c('s11:hours')
  const s12 = c('s12'), bought = c('s12:bought'), worth = c('s12:worth'), s13 = c('s13')
  const part = cut(f, [[s1, 'hook'], [s3, 'sneak'], [s4, 'tax'], [s6, 'commute'], [s7, 'real'], [s8, 'sneak2'], [s9, 'phone'], [s10, 'book'], [s11, 'ask'], [s12, 'end']])

  if (part === 'hook') {
    // # frame 0: hero holding a price tag, a drawn ÷ pops, then "$20 / HOUR" badge on him
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop />
      <Pedestal x={800}><Sneaker s={1} /></Pedestal>
      <Tag x={800} y={930} t="$200" k={pop(f, s1, 8)} col="#FFF6D8" size={84} r={5} />
      <Divide x={800} y={700} k={spring(f, divide)} />
      <Tag x={800} y={500} t="YOUR PAY" k={pop(f, pay, 8)} col="#E2F7EA" size={60} r={-3} />
      <Tag x={260} y={760} t="$20 / HOUR" k={pop(f, twenty, 8)} col="#E2F7EA" size={58} r={-4} />
      <Cast who="hero" pose={act(f, [[s1, 'point', 'smiling'], [divide, 'explain', 'neutral'], [s2, 'present', 'smiling']])} at={P(260, FL + 70, H)} f={f} />
      <Grade id="hr-h" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'sneak') {
    // # "$200 sneakers = 10 hours": the tag flips to TEN HOURS and the wall clock spins ten hours
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop hours={lerp(0, 10, fin(f, ten, s4, 4))} />
      <Pedestal x={760}><g transform={`scale(${spring(f, sneakers) || 1})`}><Sneaker s={1.15} /></g></Pedestal>
      <Tag x={760} y={920} t={f >= ten ? '10 HOURS' : '$200'} k={1} col={f >= ten ? '#FFD3D3' : '#FFF6D8'} size={74} r={4} />
      <Sparkle x={760} y={1060} k={ease(f, sneakers, 16)} r={150} />
      <Cast who="hero" pose={act(f, [[s3, 'point', 'neutral'], [ten, 'shock', 'shocked'], [life, 'holdChest', 'worried']])} at={P(250, FL + 70, H)} f={f} />
      <Grade id="hr-s" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'tax') {
    // # his $20 coin: a tax bite takes a chunk; it rolls to $17
    const bite = fin(f, taxes, seventeen, 2)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop />
      <BigCoin x={700} y={820} t={f >= seventeen ? '$17' : '$20'} bite={bite} s={1.1} />
      <Tag x={880} y={600} t="TAXES" k={pop(f, taxes, 8)} col="#FFD3D3" size={56} r={8} />
      <Tag x={700} y={1100} t="PER HOUR" k={pop(f, keep, 8)} col="#FFFFFF" size={46} r={0} />
      <Cast who="hero" pose={act(f, [[s4, 'shrug', 'neutral'], [taxes, 'oops', 'worried'], [seventeen, 'emptyPockets', 'worried']])} at={P(230, FL + 70, H)} f={f} />
      <Grade id="hr-t" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'commute') {
    // # the commute: a little car drives to the office and back on a road strip; "1 HOUR · UNPAID"
    const go = fin(f, s6, back, 0), ret = fin(f, back, paid, 0)
    const cx = f < back ? lerp(170, 900, go) : lerp(900, 170, ret)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop hours={lerp(0, 1, fin(f, s6, s7, 6))} />
      <g transform="translate(0 500)">
        <rect x={40} y={0} width={1000} height={260} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <rect x={80} y={170} width={920} height={50} fill="#8A8F99" /><path d="M100 195 H980" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="30 24" />
        {/* # home on the left, office on the right */}
        <g transform="translate(140 170)"><rect x={-50} y={-90} width={100} height={90} fill="#FFF3DE" stroke={INK} strokeWidth={5} /><path d="M-66 -86 L0 -140 L66 -86 Z" fill="#FF8A6A" stroke={INK} strokeWidth={5} /></g>
        <g transform="translate(940 170)"><rect x={-56} y={-150} width={112} height={150} fill="#BFD3EA" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((r) => <rect key={r} x={-36} y={-130 + r * 44} width={72} height={24} fill="#FFFFFF" />)}</g>
        <g transform={`translate(${cx} 160) scale(${f < back ? 1 : -1} 1)`}><rect x={-60} y={-40} width={120} height={40} rx={12} fill={BLUE} stroke={INK} strokeWidth={5} /><path d="M-36 -40 L-20 -70 H24 L40 -40 Z" fill="#BFE6FF" stroke={INK} strokeWidth={5} />
          <circle cx={-34} cy={2} r={16} fill="#22252D" /><circle cx={34} cy={2} r={16} fill="#22252D" /></g>
      </g>
      <Tag x={540} y={1150} t="1 HOUR A DAY" k={pop(f, work, 8)} col="#FFF6D8" size={60} r={-2} />
      <Tag x={760} y={880} t="UNPAID" k={pop(f, paid, 8)} col="#FFD3D3" size={64} r={6} />
      <Cast who="hero" pose={act(f, [[s6, 'think', 'neutral'], [paid, 'facepalm', 'worried']])} at={P(180, FL + 70, H * 0.9)} f={f} />
      <Grade id="hr-c" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'real') {
    // # real pay: the coin shrinks to $15 with a REAL PAY badge
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop />
      <BigCoin x={700} y={820} t={f >= fifteen ? '$15' : '$17'} bite={1} s={f >= fifteen ? 1.1 - 0.15 * ease(f, fifteen, 10) : 1.1} />
      <Tag x={700} y={540} t="REAL PAY" k={pop(f, s7 + 6, 8)} col="#E2F7EA" size={70} r={-3} />
      <Tag x={700} y={1110} t="PER HOUR" k={1} col="#FFFFFF" size={46} r={0} />
      <Cast who="hero" pose={act(f, [[s7, 'explain', 'neutral'], [fifteen, 'despair', 'worried']])} at={P(230, FL + 70, H)} f={f} />
      <Grade id="hr-r" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'sneak2') {
    // # back at the sneakers: the tag now reads ALMOST 13 HOURS, the clock runs on
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop hours={lerp(10, 13, fin(f, thirteen - 6, s9, 4))} />
      <Pedestal x={760}><Sneaker s={1.15} /></Pedestal>
      <Tag x={760} y={920} t={f >= thirteen ? '13 HOURS' : '10 HOURS'} k={1} col="#FFD3D3" size={74} r={4} />
      <XMark x={760} y={760} s={0.9} k={f >= thirteen ? 0 : pop(f, s8 + 4, 8)} />
      <Cast who="hero" pose={act(f, [[s8, 'scratchHead', 'thinking'], [thirteen, 'shock', 'shocked']])} at={P(250, FL + 70, H)} f={f} />
      <Grade id="hr-s2" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'phone') {
    // # a $1,000 phone = 65 hours: the workdays fill up red, more than a week and a half
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop />
      <Pedestal x={830}><g transform={`scale(${spring(f, phone) || 1})`}><PhoneProp s={0.9} /></g></Pedestal>
      <Tag x={860} y={830} t={f >= sixty ? '65 HOURS' : '$1,000'} k={pop(f, s9, 8)} col={f >= sixty ? '#FFD3D3' : '#FFF6D8'} size={60} r={4} />
      {f >= week - 8 && <g opacity={pop(f, week - 8, 8)}><Weeks x={60} y={400} fill={lerp(0, 8.1, fin(f, week - 8, s10, 2))} /></g>}
      <Cast who="hero" pose={act(f, [[s9, 'point', 'neutral'], [sixty, 'shock', 'shocked'], [week, 'despair', 'worried']])} at={P(300, FL + 70, H)} f={f} />
      <Grade id="hr-p" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'book') {
    // # the book that named it: hero opens it; "REAL HOURLY WAGE" pops
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop />
      <g transform={`translate(700 760) rotate(-4) scale(${spring(f, book) || (f >= book ? 1 : 0)})`}>
        <rect x={-200} y={-260} width={400} height={520} rx={16} fill="#2F6E5A" stroke={INK} strokeWidth={8} />
        <rect x={-200} y={-260} width={40} height={520} fill="#245647" stroke={INK} strokeWidth={6} />
        <text x={20} y={-120} textAnchor="middle" fill="#FFFFFF" style={BB(70)}>YOUR</text>
        <text x={20} y={-40} textAnchor="middle" fill={GOLD} style={BB(78)}>MONEY</text>
        <text x={20} y={40} textAnchor="middle" fill="#FFFFFF" style={BB(70)}>OR YOUR</text>
        <text x={20} y={120} textAnchor="middle" fill={GOLD} style={BB(78)}>LIFE</text>
      </g>
      <Tag x={540} y={1180} t="REAL HOURLY WAGE" k={pop(f, wage - 6, 8)} col="#E2F7EA" size={64} r={-2} />
      <Cast who="hero" pose={act(f, [[s10, 'present', 'smiling'], [wage, 'pointUp', 'smiling']])} at={P(220, FL + 70, H)} f={f} />
      <Grade id="hr-b" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  if (part === 'ask') {
    // # don't ask "can I afford it?" (crossed out) — ask "how many hours?" (ticked, the clock above)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Shop hours={lerp(13, 15, fin(f, hours11, s12, 4))} />
      <Tag x={660} y={620} t="CAN I AFFORD IT?" k={pop(f, s11 + 6, 8)} col="#FFFFFF" size={60} r={-3} />
      <XMark x={980} y={600} s={0.8} k={pop(f, afford, 8)} />
      <Tag x={660} y={880} t="HOW MANY HOURS?" k={pop(f, hours11 - 6, 8)} col="#E2F7EA" size={66} r={3} />
      <Check x={990} y={860} s={0.85} k={pop(f, hours11 + 4, 8)} />
      <Pedestal x={700}><Sneaker s={0.9} /></Pedestal>
      <Cast who="hero" pose={act(f, [[s11, 'think', 'thinking'], [afford, 'crossNoA', 'neutral'], [hours11, 'pointUp', 'smiling']])} at={P(220, FL + 70, H)} f={f} />
      <Grade id="hr-a" tint="#FFE0A0" tintO={0.03} vig={0.2} />
    </Shot>
  }
  // # the question: hero with a shopping bag, thinking back; then he waves
  const pose = f >= s13 ? act(f, [[s13, Math.floor((f - s13) / 10) % 2 ? 'waveB' : 'waveA', 'smiling']]) : act(f, [[s12, 'scratchHead', 'thinking'], [worth, 'shrug', 'smiling']])
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Shop hours={15} />
    <Pedestal x={830}><Sneaker s={0.85} /></Pedestal>
    <Tag x={830} y={950} t="WORTH IT?" k={pop(f, worth - 4, 8)} col="#FFF6D8" size={60} r={4} />
    <g opacity={pop(f, bought, 8)} transform="translate(480 620)"><circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={56} textAnchor="middle" fill={INK} style={BB(170)}>?</text></g>
    <Cast who="hero" pose={pose} at={P(300, FL + 70, H)} f={f} />
    <Grade id="hr-e" tint="#FFE0A0" tintO={0.03} vig={0.2} />
  </Shot>
}

export const HOURS1209 = [
  makePiece('hrs-main', 'Divide any price by your real hourly pay: one bright shoe-and-gadget shop with a big wall clock; $200 sneakers on a pedestal, a drawn divide sign, $20/HOUR badge, the tag flips to 10 HOURS as the clock spins, a tax bite takes a chunk of his $20 coin ($17), a little car drives the unpaid commute (1 HOUR A DAY, UNPAID), REAL PAY $15, sneakers now 13 HOURS, a $1,000 phone = 65 HOURS filling red workdays, the green book Your Money or Your Life + REAL HOURLY WAGE, CAN I AFFORD IT? crossed vs HOW MANY HOURS? ticked, then WORTH IT?',
    { canvas: 'tall', mood: 'light', Component: Hrs,
      beats: [...beat('s1', ['', 'divide', 'pay']), ...beat('s2', ['', 'twenty']), ...beat('s3', ['', 'sneakers', 'ten', 'life']), ...beat('s4', ['', 'keep']),
        ...beat('s5', ['', 'taxes', 'seventeen']), ...beat('s6', ['', 'work', 'back', 'paid']), ...beat('s7', ['', 'real', 'fifteen']), ...beat('s8', ['', 'thirteen']),
        ...beat('s9', ['', 'phone', 'about', 'hours', 'week']), ...beat('s10', ['', 'book', 'life', 'real', 'wage']), ...beat('s11', ['', 'afford', 'hours']), ...beat('s12', ['', 'bought', 'worth']), ...beat('s13', [''])],
      scenes: [S('s1', 'divide the price', ['shop', 'wall clock', 'sneakers on pedestal', '$200 tag', 'divide sign', '$20/HOUR']),
        S('s3', '10 hours', ['shop', 'clock spinning', 'sneakers', '10 HOURS tag', 'shocked hero']),
        S('s4', 'taxes', ['shop', '$20 coin', 'tax bite', '$17', 'PER HOUR']),
        S('s6', 'commute', ['shop', 'road strip', 'home', 'office', 'car driving', 'UNPAID']),
        S('s7', 'real pay', ['shop', '$15 coin', 'REAL PAY']),
        S('s8', '13 hours', ['shop', 'sneakers', '13 HOURS tag']),
        S('s9', 'phone', ['shop', 'phone on pedestal', '65 HOURS', 'workday boxes filling red']),
        S('s10', 'the book', ['shop', 'Your Money or Your Life book', 'REAL HOURLY WAGE']),
        S('s11', 'ask hours', ['shop', 'CAN I AFFORD IT? crossed', 'HOW MANY HOURS? ticked']),
        S('s12', 'worth it', ['shop', 'sneakers', 'WORTH IT?', 'question mark', 'hero'])], sfx: [] }),
]
