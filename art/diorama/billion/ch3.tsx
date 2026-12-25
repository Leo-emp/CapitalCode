// ---------------------------------------------------------------- chapter 3: paid again and again (s44–s58)
// New settings for this chapter (variety, r82): a cosy evening living room (the member at home), a front porch
// where the parcel arrives each month, and a glass boardroom high above the city at sunset (the $1 billion deal).
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { B, BDefs, BGrain, BIG, Box, Business, Coins, Cross, Razor, Shade, Skyline, Street, Tag, Tick, cues, fadeIn, pop, scene, win } from './kit'
import { CalPage, Crowd, Folk, FlyCoin, House, Jar, Mailbox, MoneySack, TVSet, folkLook } from './kit2'

// ------------------------------------------------------------ settings
// # a cosy evening living room: plum wallpaper with a soft pattern, a big window onto the dusk city, a lamp, a rug
const LivingRoom: React.FC<{ f?: number; window?: boolean }> = ({ f = 0, window = true }) => (
  <g>
    <defs><pattern id="bb-wall2" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#F3DCCB" /><circle cx="45" cy="45" r="6" fill="#E9C6B0" /><circle cx="0" cy="0" r="6" fill="#E9C6B0" /><circle cx="90" cy="90" r="6" fill="#E9C6B0" /></pattern></defs>
    <rect width={1920} height={905} fill="url(#bb-wall2)" />
    {window && <g transform="translate(1180 260)"><rect width={600} height={420} rx={12} fill="#FFFFFF" /><rect x={18} y={18} width={564} height={384} rx={6} fill="url(#bb-dusk)" />
      <svg x={18} y={18} width={564} height={384} viewBox="600 420 1100 485" preserveAspectRatio="xMidYMax slice"><Skyline dark /></svg>
      <rect x={290} y={18} width={20} height={384} fill="#FFFFFF" /><path d="M-30 -20 H630" stroke={B.woodD} strokeWidth={14} strokeLinecap="round" />
      <path d="M-20 -14 Q40 200 -10 440 H60 Q90 200 40 -14 Z" fill={B.roseD} /><path d="M620 -14 Q560 200 610 440 H540 Q510 200 560 -14 Z" fill={B.roseD} /></g>}
    <g transform="translate(260 905)"><rect x={-8} y={-520} width={16} height={520} fill={B.woodD} /><path d="M-90 -520 L90 -520 L60 -640 L-60 -640 Z" fill={B.mustardL} /><circle cx={0} cy={-470} r={170} fill={B.lamp} opacity={0.18 + 0.03 * Math.sin(f / 20)} /><ellipse cx={0} cy={0} rx={90} ry={14} fill="#4A2A14" opacity={0.15} /></g>
    <rect y={905} width={1920} height={175} fill="url(#bb-wood)" />
    <ellipse cx={960} cy={985} rx={640} ry={60} fill={B.sage} opacity={0.55} /><ellipse cx={960} cy={985} rx={560} ry={46} fill="none" stroke={B.sageL} strokeWidth={6} opacity={0.6} />
  </g>
)
// # a sofa for the member to relax on
const Sofa: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><Shade x={0} y={0} w={620} />
    <rect x={-300} y={-260} width={600} height={170} rx={60} fill={B.cobaltD} /><rect x={-320} y={-130} width={640} height={110} rx={40} fill={B.cobalt} />
    <rect x={-340} y={-200} width={90} height={180} rx={40} fill={B.cobaltD} /><rect x={250} y={-200} width={90} height={180} rx={40} fill={B.cobaltD} />
    <rect x={-280} y={-20} width={20} height={20} fill={B.woodD} /><rect x={260} y={-20} width={20} height={20} fill={B.woodD} /></g>
)
// # a glass boardroom high above the city at sunset: floor-to-ceiling windows, a long dark table, two chairs
const Boardroom: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={905} fill="url(#bb-sky)" />
    <circle cx={960} cy={560} r={300} fill="url(#bb-sun)" /><circle cx={960} cy={560} r={110} fill="#FFD98A" />
    <g transform="translate(0 120)"><Skyline y={785} /></g>
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 320 - 10} y={250} width={20} height={655} fill="#3B3550" />)}
    <rect y={0} width={1920} height={250} fill="#F3E4D2" /><rect y={238} width={1920} height={16} fill="#3B3550" />{[300, 960, 1620].map((x) => <g key={x}><rect x={x - 70} y={226} width={140} height={14} rx={6} fill="#FFF6E2" /></g>)}
    <rect y={905} width={1920} height={175} fill="#2E2A3E" /><rect y={905} width={1920} height={10} fill="#4A4460" />
    <g transform="translate(960 905)"><ellipse cx={0} cy={40} rx={700} ry={30} fill="#000" opacity={0.25} /><rect x={-640} y={-120} width={1280} height={40} rx={20} fill="#4A2E22" /><rect x={-640} y={-120} width={1280} height={10} rx={5} fill="#7A4C36" /><rect x={-500} y={-80} width={30} height={80} fill="#2A1A12" /><rect x={470} y={-80} width={30} height={80} fill="#2A1A12" /></g>
  </g>
)
// # a tower of coins sized by value (h in px), with its label stuck to its base
const CoinTower: React.FC<{ x: number; y: number; h: number; o?: number; w?: number }> = ({ x, y, h, o = 1, w = 120 }) => o <= 0.01 || h <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <Shade x={0} y={0} w={w * 1.6} />
    {Array.from({ length: Math.max(1, Math.round(h / 18)) }, (_, k) => <g key={k} transform={`translate(${Math.sin(k * 1.7) * 3} ${-k * 18})`}><ellipse rx={w / 2} ry={w / 7} fill={B.goldD} /><rect x={-w / 2} y={-12} width={w} height={12} fill={B.goldD} /><ellipse cy={-12} rx={w / 2} ry={w / 7} fill="url(#bb-gold)" /></g>)}
  </g>
)

// ================================================================ bb-sub  s44–s47
const KS = {
  paid44: 's44:paid', again44: 's44:again', sell44: 's44:sell', twice44: 's44:twice',
  one45: 's45:one', razor45: 's45:razor', signed45: 's45:signed', member45: 's45:member', blades45: 's45:blades', arriving45: 's45:arriving', month45: 's45:month', dollar45: 's45:dollar', little45: 's45:little', heres46: "s46:here's",
  fast46: 's46:fast', twelve46: 's46:twelve', four46: 's46:four', sales46: 's46:sales',
  sixteen47: 's47:sixteen', three47: 's47:three', members47: 's47:members', expected47: 's47:expected', two47: 's47:two', sales47: 's47:sales',
}
const SubPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KS)
  const AB = t.one45 - 6, BC = t.heres46 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  // # A: a parcel loops house → company → house; each lap a coin comes back (paid again and again)
  const lap = (f - t.paid44) / 40, lp = lap > 0 ? lap % 1 : 0
  const laps = lap > 0 ? Math.floor(lap) : 0
  // # B: a new parcel arrives at the porch every month as the calendar flips
  const mo = Math.floor(lerp(0, 4, span(f, t.blades45, t.dollar45 + 14))), moP = (span(f, t.blades45, t.dollar45 + 14) * 4) % 1
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        <House x={500} y={905} s={0.8} hue={B.sage} />
        <Business x={1450} y={905} s={0.9} floors={3} lit={[0, 0, 1]} f={f} />
        <path d="M640 520 Q960 300 1290 520" stroke={B.sageD} strokeWidth={10} strokeDasharray="6 20" strokeLinecap="round" fill="none" opacity={on(f, t.paid44, 8)} />
        <path d="M1290 640 Q960 840 640 640" stroke={B.goldD} strokeWidth={10} strokeDasharray="6 20" strokeLinecap="round" fill="none" opacity={on(f, t.paid44, 8)} />
        {lap > 0 && <g transform={`translate(${lerp(1290, 640, lp)} ${lerp(520, 520, lp) - Math.sin(lp * Math.PI) * 220}) scale(0.32)`}><Box x={0} y={0} label="BLADES" /></g>}
        {lap > 0 && <FlyCoin a={[640, 660]} b={[1290, 660]} t={lp} label="$" s={0.9} />}
        <Coins x={1700} y={905} n={Math.min(7, laps)} s={0.7} o={on(f, t.paid44 + 40, 8)} />
        <Tick x={960} y={300} r={44} p={span(f, t.twice44, t.twice44 + 12)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} />
        <House x={1100} y={905} s={1.0} hue={B.rose} />
        <Mailbox x={1580} y={905} flag={(mo + moP) > 0.2 ? 1 : 0} />
        <g opacity={on(f, t.one45 - 2, 8) * (1 - on(f, t.signed45, 8))}><Razor x={520} y={520} s={1.2} r={-15} /><Cross x={540} y={600} r={90} p={span(f, t.razor45 - 2, t.razor45 + 12)} /></g>
        {/* # the member card: a small sage card with a person icon and a loop arrow */}
        <g transform={`translate(520 560) rotate(-6) scale(${pop(f, t.member45 - 2, 12)})`} opacity={on(f, t.member45 - 2, 8)}>
          <rect x={-180} y={-110} width={360} height={220} rx={24} fill={B.sage} /><rect x={-180} y={-110} width={360} height={60} rx={24} fill={B.sageD} />
          <circle cx={-90} cy={20} r={40} fill="#FFFFFF" opacity={0.9} /><path d="M-140 100 Q-140 60 -90 60 Q-40 60 -40 100 Z" fill="#FFFFFF" opacity={0.9} />
          <path d="M40 0 a50 50 0 1 1 20 40" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M24 14 L44 44 L70 22" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" />
        </g>
        <CalPage x={1580} y={380} s={0.8} month={mo} flip={moP} o={on(f, t.arriving45 - 6, 8)} />
        {f >= t.blades45 && <g transform={`translate(${lerp(1960, 1580, easeOut(moP))} ${lerp(820, 650, easeOut(moP))}) scale(0.3)`} opacity={1 - span(moP, 0.85, 1)}><Box x={0} y={0} label="BLADES" /></g>}
        <FlyCoin a={[1100, 760]} b={[1560, 600]} t={span(f, t.little45, t.little45 + 18)} label="$1" />
        <Tag x={1580} y={640} dx={-420} dy={-330} text="FROM $1 A MONTH" color={B.goldL} size={40} o={on(f, t.dollar45, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        {/* # a picture-chart of coin towers: 2012 tiny, 2016 tall; the members crowd fills behind 2016 */}
        <Crowd x={1000} y={330} w={860} rows={9} p={span(f, t.three47, t.members47 + 20)} s={0.85} />
        <CoinTower x={520} y={905} h={4 * 2.4} o={on(f, t.twelve46, 8)} />
        <Tag x={520} y={880} dx={0} dy={-120} text="2012: $4 MILLION" color={B.white} size={40} o={on(f, t.four46, 8)} />
        <CoinTower x={1430} y={905} h={lerp(0, 200 * 2.4, easeInOut(span(f, t.expected47, t.sales47 + 10)))} o={on(f, t.expected47 - 2, 8)} w={150} />
        <Tag x={1430} y={905 - 200 * 2.4 * span(f, t.two47, t.sales47 + 10)} dx={0} dy={-60} text="2016: ABOUT $200 MILLION" color={B.ink} ink={B.goldL} size={40} o={on(f, t.sales47, 8)} />
        <Tag x={1430} y={330} dx={260} dy={-30} text="3.2 MILLION MEMBERS" color={B.white} size={36} o={on(f, t.members47, 8) * (1 - on(f, t.two47, 6))} />
      </g>}
      <Headline f={f} lines={[[t.paid44, 'PAID AGAIN AND AGAIN', B.ink, 104], [t.one45, 'A MEMBER, NOT A SALE', B.ink, 100], [t.fast46, 'HOW FAST IT ADDS UP', B.ink, 104]]} />
      <BGrain />
    </g>
  )
}
export const BB_SUB = makePiece('bb-sub', 'A parcel of blades keeps looping from YOUR BUSINESS to a sage house while a coin flies back each lap and the coin stack grows; then one razor is crossed out and a sage member card pops up, a calendar flips month by month and a new BLADES parcel arrives at the red mailbox each month (from $1 a month); then a picture-chart of coin towers: a tiny 2012 tower ($4 million) and a tall 2016 tower rising to about $200 million while a crowd of 3.2 million members fills in behind it', {
  mood: 'light', Component: SubPiece, beats: Object.values(KS), sfx: [['s44:twice', 'tick', 0.07], ['s45:member', 'pop', 0.07], ['s47:sales', 'cash', 0.07]] })

// ================================================================ bb-split  s48–s50 (the evening living room)
const KP = {
  split48: 's48:split', two48: 's48:two', shared48: 's48:shared', three48: 's48:three', members48: 's48:members', sixtytwo48: 's48:sixtytwo', year48: 's48:year',
  five49: 's49:five', month49: 's49:month', each49: 's49:each',
  remember50: 's50:remember', idea50: 's50:idea', exactly50: 's50:exactly', three50: 's50:three', people50: 's50:people', ten50: 's50:ten',
}
const SplitPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KP)
  const AB = t.remember50 - 6
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  // # the big tower pours out into the member's own small stack, then that stack splits into 12 monthly coins
  const pour = easeInOut(span(f, t.shared48, t.sixtytwo48))
  const split12 = easeInOut(span(f, t.five49 - 4, t.each49 + 6))
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <LivingRoom f={f} />
        <Sofa x={1400} y={905} />
        <Person f={f} who="hero" beats={[[0, 'relax', 'smiling'], [t.sixtytwo48, 'leanBack', 'smiling'], [t.each49, 'thumbsUp', 'smiling']]} x={1400} y={1000} s={0.82} />
        <CoinTower x={520} y={905} h={lerp(480, 160, pour)} w={150} o={1 - split12 * 0} />
        <Tag x={520} y={905 - lerp(480, 160, pour)} dx={0} dy={-60} text="$200 MILLION" color={B.ink} ink={B.goldL} size={40} o={on(f, t.two48, 8) * (1 - on(f, t.members48, 8))} />
        {/* # one member's year: a small stack on the coffee table that becomes 12 coins in a row, one per month */}
        <g transform="translate(960 905)">
          <Shade x={0} y={0} w={520} /><rect x={-260} y={-90} width={520} height={30} rx={12} fill={B.woodD} /><rect x={-230} y={-60} width={20} height={60} fill={B.woodD} /><rect x={210} y={-60} width={20} height={60} fill={B.woodD} />
          {Array.from({ length: 12 }, (_, k) => { const sx = lerp(0, -220 + k * 40, split12), sy = lerp(-100 - k * 12, -110, split12)
            return <g key={k} opacity={on(f, t.members48 + k, 6)} transform={`translate(${sx} ${sy})`}><ellipse rx={20} ry={7} fill={B.goldD} /><ellipse cy={-4} rx={20} ry={7} fill="url(#bb-gold)" /></g> })}
        </g>
        <Tag x={960} y={815} dx={0} dy={-120} text="ABOUT $62 A YEAR" color={B.goldL} size={42} o={on(f, t.sixtytwo48, 8) * (1 - on(f, t.five49 - 4, 6))} />
        <Tag x={960} y={815} dx={0} dy={-120} text="ABOUT $5 A MONTH" color={B.goldL} size={42} o={on(f, t.five49 + 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} />
        {/* # side by side: your kiosk with ten customers, and the same kiosk with a crowd stretching to the horizon */}
        <g transform="translate(0 0)">
          <Business x={480} y={905} s={0.75} floors={0} f={f} />
          {Array.from({ length: 10 }, (_, k) => <Folk key={k} x={300 + (k % 5) * 90} y={1000 + Math.floor(k / 5) * 50} s={0.55} {...folkLook(k * 2 + 3)} o={on(f, t.ten50 - 30 + k, 6)} />)}
          <Tag x={480} y={700} dy={-80} text="10" color={B.white} size={48} o={on(f, t.idea50, 8)} />
        </g>
        <rect x={955} y={260} width={10} height={760} rx={5} fill={B.inkL} opacity={0.4} />
        <g>
          <Crowd x={1020} y={520} w={860} rows={12} p={span(f, t.three50, t.people50 + 20)} s={0.8} />
          <Tag x={1450} y={460} dy={-80} text="3.2 MILLION" color={B.ink} ink={B.goldL} size={48} o={on(f, t.three50, 8)} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.split48, 'SPLIT IT UP', B.ink, 110], [t.five49, 'ABOUT $5 EACH', B.ink, 110], [t.remember50, 'SAME IDEA, MORE PEOPLE', B.ink, 100]]} />
      <BGrain />
    </g>
  )
}
export const BB_SPLIT = makePiece('bb-split', 'In a cosy evening living room you relax on a blue sofa; the tall $200 million coin tower pours down while one member\'s year collects on the coffee table as a small stack (about $62 a year) that then fans out into twelve coins in a row, one per month (about $5 a month), and you give a thumbs up; then a split street: your kiosk with ten customers on the left, the same idea with a crowd of 3.2 million stretching to the horizon on the right', {
  mood: 'light', Component: SplitPiece, beats: Object.values(KP), sfx: [['s48:sixtytwo', 'cash', 0.07], ['s49:five', 'pop', 0.07]] })

// ================================================================ bb-plans  s51–s54
const KL = {
  month51: 's51:month', cancel51: 's51:cancel', paid51: 's51:paid', selling51: 's51:selling', new51: 's51:new',
  monthly52: 's52:monthly', companies52: 's52:companies', phone52: 's52:phone', streaming52: 's52:streaming', cloud52: 's52:cloud', storage52: 's52:storage',
  spanx53: 's53:spanx', subscription53: 's53:subscription', sales53: 's53:sales', fast53: 's53:fast',
  fourteen54: 's54:fourteen', forbes54: 's54:forbes', two54: 's54:two', fifty54: 's54:fifty', year54: 's54:year',
}
// # a little loop arrow that circles an object (a monthly plan)
const LoopRing: React.FC<{ x: number; y: number; r: number; f: number; o?: number }> = ({ x, y, r, f, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${f * 2})`} opacity={o}><circle r={r} fill="none" stroke={B.sageD} strokeWidth={10} strokeDasharray={`${r * 4.6} ${r * 1.6}`} strokeLinecap="round" /><path d={`M${r} -14 L${r + 18} 10 L${r - 20} 12 Z`} fill={B.sageD} /></g>
)
const PlansPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KL)
  const AB = t.companies52 - 6, BC = t.spanx53 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const mP = span(f, t.month51, t.new51 + 20), mo = Math.floor(mP * 5), mf = (mP * 5) % 1
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Boardroom f={f} />
        {/* # the company relaxes at its desk while, month after month, a coin rolls in on its own */}
        <Person f={f} who="buyer" beats={[[0, 'typeSit', 'smiling'], [t.paid51, 'leanBack', 'smiling'], [t.selling51, 'relax', 'smug']]} x={760} y={1000} s={0.85} />
        <CalPage x={1500} y={380} s={0.9} month={mo} flip={mf} o={on(f, t.month51 - 4, 8)} />
        <Jar x={1180} y={785} s={0.7} fill={0.1 + 0.7 * mP} />
        {f >= t.paid51 && <FlyCoin a={[1500, 520]} b={[1180, 600]} t={mf} label="$" />}
        <Cross x={420} y={520} r={60} p={span(f, t.selling51 - 2, t.selling51 + 12)} />
        <g opacity={on(f, t.selling51 - 6, 8)}><Folk x={420} y={700} s={0.9} {...folkLook(9)} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <LivingRoom f={f} window={false} />
        <LoopRing x={960} y={600} r={170} f={f} o={win(f, t.companies52, t.phone52 + 4)} />
        {/* # three everyday monthly plans, each one ringed by a turning loop as it is named */}
        <g opacity={on(f, t.phone52 - 2, 8)}>
          <g transform="translate(440 640)"><rect x={-80} y={-150} width={160} height={300} rx={26} fill={B.ink} /><rect x={-68} y={-136} width={136} height={262} rx={18} fill="#FDF3E6" /><circle cy={100} r={10} fill="#C9B9A8" /><path d="M-40 -60 h80 M-40 -20 h60" stroke={B.cobalt} strokeWidth={14} strokeLinecap="round" /></g>
          <LoopRing x={440} y={640} r={210} f={f} />
        </g>
        <g opacity={on(f, t.streaming52 - 2, 8)}>
          <TVSet x={960} y={905} s={0.9}><rect x={-150} y={-115} width={300} height={230} fill={B.cobaltD} /><circle cx={0} cy={0} r={46} fill={B.red} /><path d="M-14 -24 L24 0 L-14 24 Z" fill="#fff" /></TVSet>
          <LoopRing x={960} y={740} r={250} f={-f} />
        </g>
        <g opacity={on(f, t.cloud52 - 2, 8)}>
          <g transform={`translate(1480 600) translate(0 ${6 * Math.sin(f / 14)})`}><ellipse cx={0} cy={0} rx={150} ry={80} fill="#FFFFFF" /><circle cx={-60} cy={-40} r={70} fill="#FFFFFF" /><circle cx={50} cy={-60} r={90} fill="#FFFFFF" /><path d="M-30 20 V-40 M-56 -14 L-30 -40 L-4 -14" stroke={B.cobalt} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
          <LoopRing x={1480} y={580} r={220} f={f} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        {/* # Spanx: no subscription (the loop is crossed) but its coin tower grows fast anyway */}
        <g transform="translate(560 860)"><rect x={-130} y={-220} width={260} height={220} rx={16} fill={B.rose} /><rect x={-130} y={-220} width={260} height={56} rx={16} fill={B.roseD} /><path d="M-44 -130 C-54 -66 -50 -22 -44 0 M44 -130 C54 -66 50 -22 44 0" stroke="#FFFFFF" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.85} /><Shade x={0} y={46} w={300} /></g>
        <g opacity={on(f, t.subscription53 - 2, 8) * (1 - on(f, t.sales53, 8))}><LoopRing x={560} y={740} r={200} f={f} /><Cross x={560} y={500} r={70} p={span(f, t.subscription53, t.subscription53 + 12)} /></g>
        <CoinTower x={1300} y={905} h={lerp(40, 250 * 2.2, easeInOut(span(f, t.sales53, t.fifty54 + 6)))} w={150} o={on(f, t.sales53 - 2, 8)} />
        <Tag x={1300} y={905 - 250 * 2.2 * span(f, t.sales53, t.fifty54 + 6)} dx={330} dy={0} text="2014: OVER $250 MILLION" color={B.ink} ink={B.goldL} size={38} o={on(f, t.fifty54, 8)} />
        <Person f={f} who="investorF" beats={[[0, 'present', 'smiling'], [t.fast53, 'pointUp', 'smiling'], [t.year54, 'celebrate', 'smiling']]} x={860} y={1040} s={0.85} />
      </g>}
      <Headline f={f} lines={[[t.month51, 'PAID WITHOUT SELLING', B.ink, 104], [t.monthly52, 'MONTHLY PLANS', B.ink, 110], [t.spanx53, 'NO PLAN, STILL GROWING', B.ink, 100]]} />
      <BGrain />
    </g>
  )
}
export const BB_PLANS = makePiece('bb-plans', 'In a glass boardroom above the sunset city the company leans back at the table while a calendar flips and every month a coin flies into its jar on its own (a salesperson gets a cross: no selling needed); in the living room a phone, a TV showing a play button and a cloud each appear with a turning loop around them; then the rose Spanx box with its loop crossed out (no subscription) while a coin tower grows fast to over $250 million (2014) and Sara celebrates', {
  mood: 'light', Component: PlansPiece, beats: Object.values(KL), sfx: [['s51:paid', 'cash', 0.06], ['s52:phone', 'pop', 0.06], ['s52:streaming', 'pop', 0.06], ['s52:cloud', 'pop', 0.06], ['s54:fifty', 'cash', 0.06]] })

// ================================================================ bb-puzzle  s55–s58 (the boardroom deal)
const KZ = {
  three55: 's55:three', problem55: 's55:problem', reach55: 's55:reach', paying55: 's55:paying',
  puzzle56: 's56:puzzle', sixteen56: 's56:sixteen', club56: 's56:club', two56: 's56:two', sales56: 's56:sales',
  same57: 's57:same', unilever57: 's57:unilever', bought57: 's57:bought', one57: 's57:one', billion57: 's57:billion',
  why58: 's58:why', pay58: 's58:pay', billion58: 's58:billion', two58: 's58:two', year58: 's58:year',
}
const PuzzlePiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KZ)
  const AB = t.puzzle56 - 6
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const give = easeInOut(span(f, t.bought57, t.billion57 + 8))
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        <Business x={960} y={905} s={0.88} floors={4} lit={[on(f, t.problem55, 8), on(f, t.reach55, 8), on(f, t.paying55, 8), 0]} mystery={1} f={f} />
        <Person f={f} who="hero" beats={[[0, 'countOne', 'smiling'], [t.paying55, 'thumbsUp', 'smiling']]} x={420} y={1040} s={0.9} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Boardroom f={f} />
        <CoinTower x={420} y={905} h={lerp(40, 200 * 1.2, easeOut(span(f, t.sixteen56, t.two56 + 10)))} w={130} o={on(f, t.sixteen56 - 2, 8)} />
        <Tag x={420} y={905 - 240} dy={-60} text="SALES: ~$200M A YEAR" color={B.white} size={36} o={on(f, t.sales56, 8)} />
        <Person f={f} who="buyer" beats={[[0, 'present', 'smiling'], [t.bought57, 'handshake', 'smiling'], [t.why58, 'shrug', 'thinking']]} x={760} y={1000} s={0.85} />
        <Person f={f} who="investor" beats={[[0, 'idle', 'smug'], [t.unilever57, 'handshake', 'smug'], [t.billion57, 'present', 'smug']]} x={1160} y={1000} s={0.85} flip />
        <MoneySack x={lerp(1760, 1420, give)} y={1000} s={0.85} label="$1B" o={on(f, t.unilever57, 8)} />
      </g>}
      <Headline f={f} lines={[[t.three55, 'THREE STEPS DONE', B.ink, 104], [t.puzzle56, 'THE PUZZLE', B.ink, 110], [t.unilever57, 'SOLD FOR A REPORTED $1 BILLION', B.ink, 92], [t.why58, 'WHY PAY 5 TIMES THE SALES?', B.ink, 96]]} />
      <BGrain />
    </g>
  )
}
export const BB_PUZZLE = makePiece('bb-puzzle', 'YOUR BUSINESS with four floors: the first three light up in turn as they are recapped and the fourth keeps its question mark; then the sunset boardroom: a coin tower of about $200 million of yearly sales on one side, the founder and a buyer shake hands across the long table and a gold $1B money sack slides over to him, and a big question mark hangs above the table', {
  mood: 'light', Component: PuzzlePiece, beats: Object.values(KZ), sfx: [['s57:billion', 'cash', 0.08], ['s58:why', 'thud', 0.06]] })
