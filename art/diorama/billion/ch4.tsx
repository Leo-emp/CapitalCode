// ---------------------------------------------------------------- chapter 4: the multiplier (s59–s80)
// New settings (r82 variety): a golden-hour PROFIT ORCHARD (a business = a tree; one year of profit = one basket of
// golden fruit) and a warm brass MACHINE ROOM where the multiplier turns one basket into a tower. The dusk orchard is
// used when the multiplier falls. The boardroom from chapter 3 returns for the Spanx deal.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { B, BDefs, BGrain, BIG, Business, Coins, Cross, GoldTower, Scissors, Shade, Skyline, Tag, Tick, cues, fadeIn, pop, scene, win } from './kit'
import { Basket, Crowd, Folk, Magazine, MoneySack, Multiplier, Tree, folkLook } from './kit2'

// ------------------------------------------------------------ settings
// # the profit orchard: soft sky, far hills with rows of little trees, a near grassy field
const Orchard: React.FC<{ f?: number; dark?: boolean }> = ({ f = 0, dark }) => (
  <g>
    <rect width={1920} height={905} fill={dark ? 'url(#bb-dusk)' : 'url(#bb-sky)'} />
    {!dark && <><circle cx={1600} cy={300} r={220} fill="url(#bb-sun)" /><circle cx={1600} cy={300} r={70} fill="#FFE9A8" /></>}
    {dark && Array.from({ length: 22 }, (_, k) => <circle key={k} cx={(k * 211) % 1920} cy={40 + ((k * 97) % 320)} r={2.5} fill="#FFF3D6" opacity={0.5 + 0.3 * Math.sin(f / 15 + k)} />)}
    <path d="M0 640 Q300 560 640 610 T1280 590 T1920 620 V905 H0 Z" fill={dark ? '#2C3A5C' : '#B9D39A'} />
    {Array.from({ length: 22 }, (_, k) => <g key={k} transform={`translate(${40 + k * 88} ${618 + Math.sin(k) * 10})`}><rect x={-3} y={0} width={6} height={22} fill={dark ? '#1E2540' : '#7A5A3A'} /><circle cy={-8} r={20} fill={dark ? '#24324F' : '#8DB673'} /></g>)}
    <path d="M0 720 Q480 660 960 700 T1920 690 V905 H0 Z" fill={dark ? '#26324F' : '#A3C97F'} />
    <rect y={905} width={1920} height={175} fill={dark ? '#1C2440' : '#86B062'} /><rect y={905} width={1920} height={10} fill={dark ? '#2A3658' : '#6E9A4E'} />
    {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${(k * 67) % 1920} ${960 + (k % 3) * 30} q4 -18 8 0`} stroke={dark ? '#2F3D62' : '#6E9A4E'} strokeWidth={4} fill="none" />)}
  </g>
)
// # the machine room: warm brass-and-cream walls, pipes, rivets, a checkered floor
const MachineRoom: React.FC<{ f?: number; dark?: boolean }> = ({ f = 0, dark }) => (
  <g>
    <rect width={1920} height={905} fill={dark ? '#232850' : '#F4E3C8'} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 340 + 40} y={280} width={240} height={480} rx={20} fill={dark ? '#2C3260' : '#EFD8B6'} />)}
    <path d="M0 270 H1920" stroke={B.goldD} strokeWidth={18} opacity={0.6} /><path d="M0 780 H1920" stroke={B.goldD} strokeWidth={12} opacity={0.4} />
    {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={40 + k * 80} cy={270} r={6} fill={B.goldL} opacity={0.8} />)}
    <rect y={905} width={1920} height={175} fill="url(#bb-tile)" opacity={dark ? 0.25 : 1} /><rect y={905} width={1920} height={175} fill={dark ? '#1A1D3A' : '#000'} opacity={dark ? 0.75 : 0.05} />
    <rect y={905} width={1920} height={10} fill={B.goldD} opacity={0.5} />
    {[260, 1660].map((x, k) => <g key={k}><rect x={x - 14} y={300} width={28} height={605} fill={B.goldD} opacity={0.35} /><circle cx={x} cy={500 + 20 * Math.sin(f / 30 + k)} r={18} fill={B.goldL} opacity={0.4} /></g>)}
  </g>
)
// # a row of baskets (one per year) running into the distance; n shown, grow = later baskets get bigger
const YearRow: React.FC<{ x: number; y: number; n: number; ghost?: boolean; grow?: number; gap?: number; s?: number }> = ({ x, y, n, ghost, grow = 0, gap = 110, s = 0.6 }) => (
  <g>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, k) => <Basket key={k} x={x + k * gap} y={y} s={s * (1 + grow * k * 0.08)} ghost={ghost} />)}</g>
)

// ================================================================ bb-orchard  s59–s63
const KO = {
  four59: 's59:four', never59: 's59:never', hear59: 's59:hear',
  buys60: 's60:buys', business60: 's60:business', sales60: 's60:sales', profit60: 's60:profit', years60: 's60:years', come60: 's60:come',
  find61: 's61:find', profit61: 's61:profit', left61: 's61:left', product61: 's61:product', staff61: 's61:staff', ads61: 's61:ads', else61: 's61:else',
  guess62: 's62:guess', many62: 's62:many', years62: 's62:years', coming62: 's62:coming', fast62: 's62:fast', grow62: 's62:grow',
  pay63: 's63:pay', step63: 's63:step', many63: 's63:many', front63: 's63:front', once63: 's63:once',
}
const OrchardPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KO)
  const AB = t.buys60 - 6
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  // # the sales basket: fruit is carried away for product, staff, ads; what's left is the profit
  const takeP = (k: number) => span(f, [t.product61, t.staff61, t.ads61][k], [t.product61, t.staff61, t.ads61][k] + 26)
  const rowN = lerp(0, 7, span(f, t.many62, t.coming62 + 10))
  const growP = on(f, t.grow62, 16)
  const handOver = easeInOut(span(f, t.front63, t.once63 + 10))
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <rect width={1920} height={1080} fill={B.cream} />
        <Orchard f={f} />
        <Business x={960} y={905} s={0.88} floors={4} lit={[0, 0, 0, on(f, t.four59, 8)]} mystery={1 - on(f, t.four59 + 6, 10)} f={f} />
        <Person f={f} who="hero" beats={[[0, 'pointUp', 'thinking'], [t.never59, 'scratchHead', 'thinking']]} x={420} y={1040} s={0.9} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Orchard f={f} />
        <Tree x={420} y={905} s={1.0} fruit={10} f={f} />
        {/* # this year's sales: one big basket in front of the tree; parts are carried away */}
        <g opacity={1 - on(f, t.guess62 - 4, 8)}>
          <Basket x={760} y={905} s={1.4} o={on(f, t.sales60 - 2, 8)} />
          {[0, 1, 2].map((k) => { const p = takeP(k); if (p <= 0 || p >= 1) return null
            return <g key={k} opacity={1 - span(p, 0.7, 1)}><Folk x={lerp(800, 1400, easeInOut(p))} y={960 + k * 20} s={0.8} {...folkLook(k * 5 + 1)} /><circle cx={lerp(800, 1400, easeInOut(p)) + 30} cy={960 + k * 20 - 150} r={22} fill="url(#bb-gold)" /></g> })}
          <Tag x={760} y={700} dy={-70} text={f < t.find61 ? "THIS YEAR'S SALES" : f < t.left61 ? 'SALES' : f < t.else61 + 10 ? 'MINUS COSTS' : 'PROFIT'} color={B.white} size={40} o={on(f, t.sales60, 8)} />
        </g>
        {/* # the years to come: a row of future baskets running toward the horizon */}
        <g opacity={on(f, t.profit60, 8) * (1 - on(f, t.find61 - 4, 8)) + on(f, t.guess62 - 2, 8)}>
          <YearRow x={900} y={905} n={f < t.guess62 ? 5 : rowN} ghost={f < t.guess62} grow={growP} gap={95} s={0.5} />
        </g>
        <Person f={f} who="investor" beats={[[0, 'walkA', 'thinking', 'walkB', 14], [t.sales60, 'idle', 'thinking'], [t.profit60, 'point', 'smiling'], [t.guess62, 'think', 'thinking'], [t.fast62, 'pointUp', 'thinking'], [t.pay63, 'offer', 'smiling']]} x={lerp(1900, 1700, easeOut(span(f, AB, t.sales60)))} y={1040} s={0.85} flip />
        <MoneySack x={lerp(1460, 600, handOver)} y={1000} s={0.75} o={on(f, t.pay63, 8)} />
        <Person f={f} who="owner" beats={[[0, 'idle', 'smiling'], [t.front63, 'receive', 'smiling'], [t.once63, 'celebrate', 'smiling']]} x={180} y={1040} s={0.8} o={on(f, t.step63, 8)} />
      </g>}
      <Headline f={f} lines={[[t.four59, 'STEP 4: THE MULTIPLIER', B.ink, 104], [t.buys60, 'BUYERS PAY FOR THE FUTURE', B.ink, 100], [t.find61, 'FIND THE PROFIT', B.ink, 110], [t.guess62, 'HOW MANY YEARS?', B.ink, 110], [t.pay63, 'PAY IT ALL UP FRONT', B.ink, 104]]} />
      <BGrain />
    </g>
  )
}
export const BB_ORCHARD = makePiece('bb-orchard', 'YOUR BUSINESS reveals its fourth floor (the multiplier); then a golden-hour orchard where the business is a fruit tree: a buyer walks in and looks at this year\'s big basket of sales, then at a row of future baskets; three helpers carry fruit away for the product, the staff and the ads, leaving the profit; the row of yearly baskets runs to the horizon and the later ones grow bigger; then the buyer slides a gold money sack over to the owner, paying for all those years up front', {
  mood: 'light', Component: OrchardPiece, beats: Object.values(KO), sfx: [['s59:four', 'swish', 0.07], ['s61:profit', 'pop', 0.06], ['s63:front', 'cash', 0.07]] })

// ================================================================ bb-eighteen  s64–s68
const KE = {
  example64: 's64:example', one64: 's64:one', million64: 's64:million', profit64: 's64:profit', buyer64: 's64:buyer', eighteen64: 's64:eighteen',
  paying65: 's65:paying', eighteen65: 's65:eighteen', years65: 's65:years', go65: 's65:go',
  madeup66: 's66:madeup', profit66: 's66:profit', next66: 's66:next', investors66: 's66:investors', biggest66: 's66:biggest', companies66: 's66:companies', sp66: 's66:sp', seventeen66: 's66:seventeen', seven66: 's66:seven', times66: 's66:times', year66: 's66:year',
  surprising67: 's67:surprising', price67: 's67:price', billion67: 's67:billion', need67: 's67:need', billion67b: 's67:billion#2',
  needs68: 's68:needs', fiftysix68: 's68:fiftysix', half68: 's68:half', million68: 's68:million', year68: 's68:year',
}
const EighteenPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KE)
  const AB = t.madeup66 - 6, BC = t.surprising67 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const n18 = Math.floor(lerp(0, 18, span(f, t.eighteen65, t.go65 + 6)))
  const dial = lerp(0, 17.7 / 25, easeInOut(span(f, t.seventeen66, t.times66)))
  const rise = span(f, t.fiftysix68, t.year68 + 10)
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Orchard f={f} />
        <Tree x={300} y={905} s={0.8} fruit={8} f={f} />
        <Basket x={620} y={905} s={1.1} o={on(f, t.one64 - 2, 8)} />
        <Tag x={620} y={760} dy={-80} text="$1M PROFIT A YEAR" color={B.white} size={40} o={on(f, t.million64, 8)} />
        {/* # eighteen yearly baskets in three neat rows: the years the buyer is paying for */}
        <g>{Array.from({ length: n18 }, (_, k) => <Basket key={k} x={900 + (k % 6) * 115} y={720 + Math.floor(k / 6) * 120} s={0.48} />)}</g>
        <MoneySack x={1420} y={905} s={0.9} label="$18M" o={on(f, t.eighteen64, 8) * (1 - on(f, t.eighteen65 - 4, 8))} />
        <Tag x={1190} y={560} dy={-60} text="18 YEARS OF PROFIT" color={B.ink} ink={B.goldL} size={44} o={on(f, t.years65, 8)} />
        <Person f={f} who="investor" beats={[[0, 'idle', 'thinking'], [t.buyer64, 'offer', 'smiling'], [t.paying65, 'countA', 'thinking', 'countB', 10]]} x={1780} y={1040} s={0.82} flip />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <MachineRoom f={f} />
        {/* # America's biggest companies: a skyline of towers feeding baskets into the machine; the dial lands on 17.7 */}
        <g opacity={on(f, t.biggest66 - 2, 10)}>{Array.from({ length: 11 }, (_, k) => <g key={k} transform={`translate(${120 + k * 70} 905)`}><rect x={-26} y={-120 - (k * 53) % 180} width={52} height={120 + (k * 53) % 180} fill={[B.cobalt, B.sage, B.brick, B.mustardD, B.rose][k % 5]} />{Array.from({ length: Math.floor((120 + (k * 53) % 180) / 34) }, (_, r) => <rect key={r} x={-16} y={-110 - (k * 53) % 180 + r * 34} width={32} height={14} rx={3} fill="#FFF3DC" opacity={0.7} />)}</g>)}</g>
        <Tag x={480} y={560} dy={-60} text="S&P 500" color={B.white} size={44} o={on(f, t.sp66, 8)} />
        <Basket x={lerp(700, 1000, easeInOut(span(f, t.profit66, t.next66)))} y={800} s={0.5} o={win(f, t.profit66 - 2, t.next66 + 8)} />
        <Multiplier x={1380} y={905} s={1.05} dial={dial} label={f >= t.seven66 ? '×17.7' : undefined} f={f} o={on(f, t.investors66 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <MachineRoom f={f} />
        {/* # a giant $1 billion basket is NOT needed (crossed); a $56.5 million basket goes in, the $1B tower comes out */}
        <g opacity={on(f, t.need67 - 4, 8) * (1 - on(f, t.needs68, 8))}><Basket x={460} y={905} s={2.4} /><Cross x={460} y={680} r={120} p={span(f, t.billion67b - 2, t.billion67b + 12)} /></g>
        <Multiplier x={960} y={905} s={0.9} dial={17.7 / 25} label="×17.7" f={f} />
        <g opacity={on(f, t.fiftysix68 - 4, 8)}><Basket x={lerp(380, 640, easeInOut(span(f, t.fiftysix68, t.million68)))} y={905} s={0.9} o={1 - span(f, t.million68 + 4, t.million68 + 10)} /></g>
        <Tag x={460} y={760} dy={-80} text="$56.5M PROFIT A YEAR" color={B.white} size={40} o={on(f, t.half68, 8) * (1 - on(f, t.million68 + 4, 6))} />
        <GoldTower x={1580} y={905} s={0.85} h={rise} f={f} o={on(f, t.million68 - 2, 8)} />
        <Tag x={1580} y={905 - 470 * rise} dx={0} dy={-90} text="$1 BILLION" color={B.ink} ink={B.goldL} size={46} o={on(f, t.year68, 8)} />
        <GoldTower x={1580} y={905} s={0.85} h={on(f, t.billion67, 14) * (1 - on(f, t.needs68, 8))} f={f} o={win(f, t.billion67 - 2, t.needs68 + 4)} />
      </g>}
      <Headline f={f} lines={[[t.example64, 'A SMALL EXAMPLE', B.ink, 110], [t.madeup66, 'THE REAL MULTIPLIER', B.ink, 104], [t.surprising67, 'A $1B COMPANY NEEDS…', B.ink, 100], [t.fiftysix68, '…ABOUT $56.5M A YEAR', B.ink, 104]]} />
      <BGrain />
    </g>
  )
}
export const BB_EIGHTEEN = makePiece('bb-eighteen', 'In the orchard one basket of $1M profit a year sits by the tree; the buyer offers an $18M sack and counts as eighteen yearly baskets fill three neat rows (18 years of profit); then a brass machine room: a little skyline of America\'s biggest companies stands beside the multiplier machine whose needle swings to ×17.7; then a giant $1 billion basket is crossed out, a $56.5 million basket slides into the ×17.7 machine and a $1 billion gold tower rises out of the other side', {
  mood: 'light', Component: EighteenPiece, beats: Object.values(KE), sfx: [['s65:eighteen', 'tick', 0.06], ['s66:seven', 'ding', 0.07], ['s68:fiftysix', 'riser', 0.06]] })

// ================================================================ bb-machine  s69–s72
const KM = {
  multiplier69: 's69:multiplier', turn69: 's69:turn', one69: 's69:one', price69: 's69:price', bigger69: 's69:bigger',
  growing70: 's70:growing', higher70: 's70:higher', expect70: 's70:expect', bigger70: 's70:bigger',
  club71: 's71:club', happened71: 's71:happened', years70: "s70:year's", grown71: 's71:grown', four71: 's71:four', two71: 's71:two', four71b: 's71:four#2', fifty71: 's71:fifty', bigger71: 's71:bigger',
  unilever72: 's72:unilever', five72: 's72:five', sales72: 's72:sales', betting72: 's72:betting', going72: 's72:going',
}
const MachinePiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KM)
  const AB = t.happened71 - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const inP = easeInOut(span(f, t.one69, t.price69)), outP = span(f, t.price69 - 2, t.bigger69 + 10)
  const dial = f < t.higher70 ? 17.7 / 25 : lerp(17.7 / 25, 0.92, easeInOut(span(f, t.higher70, t.higher70 + 18)))
  const g50 = easeInOut(span(f, t.two71, t.fifty71 + 6))
  const five = easeInOut(span(f, t.five72, t.sales72 + 14)), merge = easeInOut(span(f, t.betting72, t.going72 + 10))
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <MachineRoom f={f} />
        <Multiplier x={960} y={905} s={1.1} dial={dial} label={f < t.higher70 ? '×17.7' : undefined} f={f} />
        <Basket x={lerp(300, 620, inP)} y={905} s={0.9} o={1 - span(f, t.price69 - 4, t.price69 + 2)} />
        <GoldTower x={1580} y={905} s={0.8} h={outP} f={f} o={on(f, t.price69 - 2, 8)} />
        {/* # growing fast: next year's basket is drawn bigger, and the dial climbs higher */}
        <g opacity={on(f, t.growing70, 8)}>{[0, 1, 2].map((k) => <Basket key={k} x={220 + k * 150} y={905} s={(0.55 + k * 0.18) * (k === 2 ? 1 + 0.15 * on(f, t.years70, 10) : 1)} o={on(f, t.expect70 + k * 6, 8)} />)}</g>
        <Person f={f} who="investor" beats={[[0, 'present', 'smiling'], [t.higher70, 'pointUp', 'smiling'], [t.bigger70, 'thumbsUp', 'smug']]} x={1820} y={1040} s={0.78} flip />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <MachineRoom f={f} />
        {/* # Dollar Shave Club: a $4M coin stack grows 50 times into a $200M tower; then five copies of that $200M
            become the $1 billion price */}
        <g transform="translate(360 905)"><Shade x={0} y={0} w={200} />{Array.from({ length: Math.max(1, Math.round(lerp(1, 25, g50))) }, (_, k) => <g key={k} transform={`translate(0 ${-k * 18})`}><ellipse rx={60} ry={16} fill={B.goldD} /><rect x={-60} y={-12} width={120} height={12} fill={B.goldD} /><ellipse cy={-12} rx={60} ry={16} fill="url(#bb-gold)" /></g>)}</g>
        <Tag x={360} y={905 - 18 * lerp(1, 25, g50) - 10} dy={-60} text={f < t.two71 ? '$4M' : f < t.fifty71 ? '$200M' : '50× BIGGER'} color={B.white} size={42} o={on(f, t.four71, 8) * (1 - on(f, t.five72 - 4, 8))} />
        {[0, 1, 2, 3, 4].map((k) => { const x = lerp(360, 760 + k * 170, five), xm = lerp(x, 1500, merge)
          return <g key={k} opacity={on(f, t.five72 + k * 3, 6) * (1 - span(merge, 0.8, 1))} transform={`translate(${xm} 905)`}><Shade x={0} y={0} w={160} />{Array.from({ length: 12 }, (_, j) => <g key={j} transform={`translate(0 ${-j * 18})`}><ellipse rx={48} ry={13} fill={B.goldD} /><rect x={-48} y={-12} width={96} height={12} fill={B.goldD} /><ellipse cy={-12} rx={48} ry={13} fill="url(#bb-gold)" /></g>)}</g> })}
        <MoneySack x={1500} y={905} s={1.2} label="$1B" o={on(f, t.betting72, 10)} />
        <Tag x={1100} y={520} dy={-60} text="5 × A YEAR'S SALES" color={B.ink} ink={B.goldL} size={44} o={on(f, t.sales72, 8)} />
      </g>}
      <Headline f={f} lines={[[t.multiplier69, 'ONE YEAR IN, A TOWER OUT', B.ink, 100], [t.growing70, 'GROWING FAST = HIGHER', B.ink, 104], [t.club71, '4 MILLION → 200 MILLION', B.ink, 100], [t.unilever72, 'A BET ON MORE GROWTH', B.ink, 104]]} />
      <BGrain />
    </g>
  )
}
export const BB_MACHINE = makePiece('bb-machine', 'In the brass machine room one basket of yearly profit slides into the ×17.7 multiplier and a gold tower rises out of the other side; three baskets drawn bigger each year appear and the needle climbs higher (growing fast); then a $4M coin stack grows 50 times into a $200M tower, five copies of it line up and merge into one gold $1B money sack: five times a year\'s sales', {
  mood: 'light', Component: MachinePiece, beats: Object.values(KM), sfx: [['s69:price', 'riser', 0.06], ['s71:fifty', 'cash', 0.06], ['s72:betting', 'ding', 0.07]] })

// ================================================================ bb-spanx  s73–s77
const KX = {
  spanx73: 's73:spanx', twelve73: 's73:twelve', forbes73: 's73:forbes', youngest73: 's73:youngest', billionaire73: 's73:billionaire', world73: 's73:world',
  twentyone74: 's74:twentyone', blackstone74: 's74:blackstone', majority74: 's74:majority', deal74: 's74:deal', valued74: 's74:valued', one74: 's74:one', billion74: 's74:billion',
  earlier75: 's75:earlier', started75: 's75:started', five75: 's75:five', savings75: 's75:savings',
  two76: 's76:two', forty76: 's76:forty', times76: 's76:times', much76: 's76:much',
  wasn77: "s77:wasn't", scissors77: 's77:scissors', future77: 's77:future', paying77: 's77:paying', years77: 's77:years', profit77: 's77:profit', customers77: 's77:customers', back77: 's77:back',
}
const Spanx: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KX)
  const AB = t.twentyone74 - 6, BC = t.wasn77 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const rise = span(f, t.valued74, t.billion74 + 10)
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <rect width={1920} height={1080} fill={B.cream} />
        <g opacity={0.9}><rect width={1920} height={905} fill="url(#bb-sky)" /><Skyline /><rect y={905} width={1920} height={175} fill="url(#bb-street)" /></g>
        {/* # a newsstand: a big magazine cover with a gold crown dropping onto the portrait */}
        <g transform="translate(1240 905)"><Shade x={0} y={0} w={700} /><rect x={-320} y={-150} width={640} height={150} fill={B.sageD} /><path d="M-360 -620 H360 L320 -560 H-320 Z" fill={B.sage} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${-360 + k * 144} -620 h72 L${-320 + k * 128 + 64} -560 h-64 Z`} fill="#FFFFFF" opacity={0.5} />)}<rect x={-330} y={-560} width={16} height={410} fill={B.woodD} /><rect x={314} y={-560} width={16} height={410} fill={B.woodD} /></g>
        <Magazine x={1240} y={540} s={0.9} r={-2} crown={on(f, t.billionaire73, 14)} o={on(f, t.forbes73 - 2, 8)} />
        <Person f={f} who="investorF" beats={[[0, 'idle', 'smiling'], [t.forbes73, 'point', 'shocked'], [t.youngest73, 'holdChest', 'smiling'], [t.world73, 'celebrate', 'smiling']]} x={520} y={1040} s={0.92} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <rect width={1920} height={1080} fill={B.cream} />
        <rect width={1920} height={905} fill="url(#bb-sky)" /><Skyline /><rect y={905} width={1920} height={175} fill="url(#bb-street)" />
        <GoldTower x={1380} y={905} s={1.05} h={rise} f={f} o={on(f, t.valued74 - 2, 8)} />
        <Tag x={1380} y={905 - 590 * rise} dx={0} dy={-70} text="ABOUT $1.2 BILLION" color={B.ink} ink={B.goldL} size={46} o={on(f, t.billion74, 8) * (1 - on(f, t.two76 - 4, 8))} />
        <Person f={f} who="investorF" beats={[[0, 'idle', 'smiling'], [t.blackstone74, 'handshake', 'smiling'], [t.valued74, 'present', 'smiling'], [t.five75, 'point', 'thinking'], [t.much76, 'shock', 'shocked']]} x={520} y={1040} s={0.9} />
        <Person f={f} who="investor" beats={[[0, 'idle', 'smug'], [t.blackstone74, 'handshake', 'smug'], [t.valued74, 'pointUp', 'smug']]} x={860} y={1040} s={0.9} flip o={1 - on(f, t.earlier75, 10)} />
        {/* # the tiny $5,000 stack from 21 years earlier, right at the foot of the tower */}
        <Coins x={920} y={905} n={2} s={0.6} o={on(f, t.five75, 8)} />
        <Tag x={920} y={860} dx={0} dy={-90} text="$5,000" color={B.goldL} size={40} o={on(f, t.savings75, 8)} />
        <Tag x={760} y={400} dx={0} dy={0} text="ABOUT 240,000 TIMES" color={B.white} size={44} o={on(f, t.forty76, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Orchard f={f} />
        <Scissors x={520} y={560} s={1.0} r={-30} open={0.6} />
        <Cross x={520} y={560} r={120} p={span(f, t.scissors77 - 2, t.scissors77 + 12)} />
        <YearRow x={940} y={905} n={lerp(0, 8, span(f, t.paying77, t.profit77 + 10))} grow={0.6} gap={110} s={0.55} />
        <Crowd x={980} y={630} w={860} rows={2} p={span(f, t.customers77, t.back77 + 10)} s={0.9} />
        <Tick x={1400} y={430} r={46} p={span(f, t.back77, t.back77 + 12)} />
      </g>}
      <Headline f={f} lines={[[t.spanx73, 'SPANX GOT THERE TOO', B.ink, 104], [t.twentyone74, 'VALUED AT ABOUT $1.2 BILLION', B.ink, 96], [t.earlier75, 'FROM $5,000', B.ink, 110], [t.wasn77, 'PAYING FOR THE FUTURE', B.ink, 104]]} />
      <BGrain />
    </g>
  )
}
export const BB_SPANX = makePiece('bb-spanx', 'At a sage newsstand a big magazine cover appears and a gold crown drops onto its portrait (the youngest self-made female billionaire) as Sara celebrates; then she shakes hands with an investor and a $1.2 billion gold tower rises; the investor leaves and the tiny $5,000 coin stack from 21 years earlier sits at the tower\'s foot (about 240,000 times as much) as she looks up shocked; then in the orchard the scissors get a cross and a row of growing future baskets with a crowd of returning customers gets a tick', {
  mood: 'light', Component: Spanx, beats: Object.values(KX), sfx: [['s73:billionaire', 'ding', 0.07], ['s74:billion', 'riser', 0.06], ['s77:scissors', 'thud', 0.06]] })

// ================================================================ bb-both  s78–s80 (dusk: the multiplier falls)
const KB = {
  both78: 's78:both', buyers79: 's79:buyers', pay79: 's79:pay', stop78: 's78:stop', believing78: 's78:believing', last78: 's78:last', fall78: 's78:fall', fast78: 's78:fast', sales78: 's78:sales', changed78: 's78:changed',
  back79: 's79:back', one79: 's79:one', profit79: 's79:profit', nine79: 's79:nine', eighteen79: 's79:eighteen', drops79: 's79:drops', eighteen79b: 's79:eighteen#2', nine79b: 's79:nine#2',
  same80: 's80:same', profit80: 's80:profit', multiplier80: 's80:multiplier', changed80: 's80:changed', half80: 's80:half', gone80: 's80:gone',
}
const BothPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KB)
  const dial = f < t.stop78 ? 18 / 25 : f < t.nine79 ? lerp(18 / 25, 12 / 25, easeInOut(span(f, t.stop78, t.fall78 + 10))) : lerp(12 / 25, 9 / 25, easeInOut(span(f, t.nine79, t.eighteen79 + 6)))
  const h18 = 1, h9 = f < t.drops79 ? 1 : lerp(1, 0.5, easeInOut(span(f, t.drops79, t.nine79b + 8)))
  return (
    <g>
      <BDefs dark />
      <MachineRoom f={f} dark />
      <Multiplier x={760} y={905} s={0.95} dial={dial} label={f >= t.eighteen79 ? (f >= t.nine79b ? '×9' : '×18') : undefined} f={f} dark />
      <Basket x={260} y={905} s={0.9} o={on(f, t.one79 - 2, 8)} />
      <Tag x={260} y={760} dy={-80} text="SAME $1M PROFIT" color={B.duskD} ink={B.lamp} size={38} o={on(f, t.profit79, 8)} />
      {/* # the price tower: a faint outline keeps the old 18-year height so the drop to 9 years shows clearly */}
      <g opacity={on(f, t.eighteen79 - 4, 8)}><rect x={1350} y={905 - 520} width={240} height={520} fill="none" stroke={B.goldL} strokeWidth={4} strokeDasharray="14 12" opacity={0.6} /></g>
      <g transform={`translate(1470 905) scale(1 ${h9 * h18})`}><rect x={-120} y={-520} width={240} height={520} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={4} />{Array.from({ length: 8 }, (_, r) => <rect key={r} x={-80} y={-500 + r * 62} width={160} height={26} rx={4} fill={B.goldD} opacity={0.5} />)}</g>
      <Tag x={1470} y={905 - 520 * h9} dx={0} dy={-70} text={f < t.drops79 ? '$18M' : '$9M'} color={B.duskD} ink={B.lamp} size={48} o={on(f, t.eighteen79, 8)} />
      <Tag x={1470} y={300} dx={0} dy={0} text="HALF THE VALUE GONE" color={B.red} ink={B.white} size={44} o={on(f, t.half80, 8)} />
      <Person f={f} who="investor" beats={[[0, 'idle', 'thinking'], [t.stop78, 'armsCrossed', 'worried'], [t.fall78, 'shock', 'shocked'], [t.buyers79, 'stop', 'worried'], [t.pay79, 'emptyPockets', 'worried'], [t.same80, 'shrug', 'worried'], [t.gone80, 'despair', 'worried']]} x={1800} y={1040} s={0.8} flip />
      <Headline f={f} lines={[[t.both78, 'IT WORKS BOTH WAYS', B.lamp, 104], [t.back79, '18 YEARS → 9 YEARS', B.lamp, 104], [t.same80, 'SAME PROFIT, HALF THE PRICE', B.lamp, 98]]} />
      <BGrain />
    </g>
  )
}
export const BB_BOTH = makePiece('bb-both', 'The machine room at night: the same $1M profit basket sits by the multiplier while a worried buyer crosses his arms; the needle swings down from ×18 to ×9 and the gold price tower shrinks from $18M to $9M inside the dashed outline of its old height (half the value gone) as the buyer despairs', {
  mood: 'dark', Component: BothPiece, beats: Object.values(KB), sfx: [['s78:fall', 'thud', 0.07], ['s79:drops', 'glitch', 0.05]] })
