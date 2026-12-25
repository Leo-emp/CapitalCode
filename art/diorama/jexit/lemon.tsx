// ---------------------------------------------------------------- s23–s31: the leadership discount — A SUNNY STREET.
// Daylight cream-and-sky world (the only bright outdoor scene of the video): soft clouds, trees, a road to the horizon.
// A) What a share is: a golden pie of ALL FUTURE PROFIT sits on a cart; you cut one tiny slice. Along the road, coin
//    piles pop up year after year to the horizon (the profit in the years ahead). Nobody knows it for sure: fog rolls
//    over the far piles. Confident → the sun breaks through and your slice's price tag grows; not → the fog returns
//    and the tag shrinks.
// B) Two lemonade stands, A and B, each with a $100 jar. A's owner waves under a row of ribbons (years of doing it
//    brilliantly); B's owner unties his apron, drops it and walks off, leaving a NEW OWNER? sign. You stand between
//    them with the same lemonade glowing on both counters, then hand A's owner a $1,000 bag and set a $700 bag on B's
//    counter. Nothing changed but confidence: the missing $300 floats up off B's bag as a dashed ghost.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, hand, win, type Beat } from '../aimoney/common'
import { GOLD, GOLDD, INK, RED, WHITE, CREAM, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  see23: 's23:see', idea: 's23:idea', share23: 's23:share', price23: 's23:price', really: 's23:really',
  step24: 's24:step', buy: 's24:buy', tiny24: 's24:tiny', slice: 's24:slice', profit24: 's24:profit', company24: 's24:company', years24: 's24:years', ahead: 's24:ahead',
  two25: 's25:two', nobody: 's25:nobody', sure: 's25:sure', more25: 's25:more', confident: 's25:confident', less25: 's25:less', dont: "s25:don't",
  example: 's26:example', picture: 's26:picture', lemonade26: 's26:lemonade', stands: 's26:stands', hundred26: 's26:hundred', profit26: 's26:profit', year26: 's26:year',
  standA: 's27:a', owner27: 's27:owner', brilliantly: 's27:brilliantly', years27: 's27:years',
  owner28: 's28:owner', quit: 's28:quit', nobody28: 's28:nobody', taking: "s28:who's",
  same29: 's29:same', lemonade29: 's29:lemonade', more29: 's29:more', surer: "s29:you're", keeps: 's29:keeps', hundred29: 's29:hundred', pay29: 's29:pay', same30: 's30:same', offer: 's30:offer', just: 's30:just', profit30: 's30:profit', might: 's30:might',
  happily: 's30:happily', thousand: 's30:thousand', standB30: 's30:b', seven: 's30:seven', case30: 's30:case',
  nothing: 's31:nothing', changed: 's31:changed', confidence: 's31:confidence', knocked: 's31:knocked', three: 's31:three', price31: 's31:price',
}
type Key = keyof typeof K

const SKY = '#BFE6F5', SKY2 = '#EAF6EF', GRASS = '#9ACB7A', GRASS2 = '#7DB862', ROAD = '#C9B89A', LEMON = '#FFD84A', PINK = '#FF8FA8'

// # the street: sky, drifting clouds, far hills and houses, trees, the pavement
const Street: React.FC<{ f: number; sun: number; road: boolean }> = ({ f, sun, road }) => (
  <g>
    <defs><linearGradient id="jxl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SKY} /><stop offset="100%" stopColor={SKY2} /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#jxl-sky)" />
    <circle cx={1640} cy={250} r={70} fill="#FFE58A" opacity={0.5 + 0.5 * sun} /><circle cx={1640} cy={250} r={140} fill="#FFE58A" opacity={0.2 * sun} />
    {[0, 1, 2, 3].map((k) => { const x = ((f * (0.4 + k * 0.1) + k * 520) % 2300) - 200
      return <g key={k} transform={`translate(${x} ${200 + k * 50})`} opacity={0.9}><ellipse cx={0} cy={0} rx={90} ry={34} fill="#FFFFFF" /><ellipse cx={-56} cy={10} rx={56} ry={26} fill="#FFFFFF" /><ellipse cx={60} cy={8} rx={60} ry={28} fill="#FFFFFF" /></g> })}
    <path d="M0 540 Q300 470 620 520 Q960 460 1300 520 Q1620 470 1920 530 L1920 1080 L0 1080 Z" fill={GRASS2} />
    <path d="M0 560 Q480 520 960 552 Q1440 520 1920 560 L1920 1080 L0 1080 Z" fill={GRASS} />
    {[[180, 520, '#F2B880'], [330, 530, '#E89A9A'], [1590, 528, '#A8C8F0'], [1750, 520, '#F2D080']].map(([x, y, col], k) => <g key={k} transform={`translate(${x} ${y})`}>
      <rect x={-50} y={-70} width={100} height={70} fill={col as string} stroke={INK} strokeWidth={4} /><path d="M-60 -70 L0 -116 L60 -70 Z" fill="#B85A4A" stroke={INK} strokeWidth={4} /><rect x={-14} y={-34} width={28} height={34} fill="#6A4A3A" /></g>)}
    {[90, 470, 1450, 1840].map((x, k) => <g key={x} transform={`translate(${x} ${640 + (k % 2) * 30}) rotate(${Math.sin(f / 30 + k) * 1.5})`}>
      <rect x={-12} y={-20} width={24} height={110} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-70} r={70} fill="#5FA850" stroke={INK} strokeWidth={4} /><circle cx={-24} cy={-90} r={26} fill="#7CC46A" /></g>)}
    {road && <g><path d="M900 556 L1020 556 L1400 1080 L520 1080 Z" fill={ROAD} stroke="#A8957A" strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5].map((k) => { const t = Math.pow(k / 6, 1.6), y = lerp(570, 1060, t); return <rect key={k} x={960 - lerp(3, 14, t)} y={y} width={lerp(6, 28, t)} height={lerp(8, 40, t)} fill={WHITE} /> })}</g>}
    {!road && <rect x={0} y={900} width={1920} height={180} fill="#D8CBB4" />}
    {!road && <rect x={0} y={896} width={1920} height={8} fill="#B8A88E" />}
  </g>
)

// # a lemonade stand: striped canopy, counter, a jar of $100, a glass of lemonade (glow), ribbons (years)
const Stand: React.FC<{ x: number; letter: string; col: string; f: number; glow: number; ribbons: number; sign?: number }> = ({ x, letter, col, f, glow, ribbons, sign = 0 }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-180} y={510} width={14} height={390} fill="#8A5A3A" stroke={INK} strokeWidth={3} /><rect x={166} y={510} width={14} height={390} fill="#8A5A3A" stroke={INK} strokeWidth={3} />
    <path d="M-200 510 L200 510 L220 570 L-220 570 Z" fill={WHITE} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => k % 2 ? null : <path key={k} d={`M${-200 + k * 50} 510 L${-150 + k * 50} 510 L${-145 + k * 55} 570 L${-220 + k * 55} 570 Z`} fill={col} />)}
    {Array.from({ length: 8 }, (_, k) => <path key={`s${k}`} d={`M${-220 + k * 55} 570 q27 26 55 0`} fill={k % 2 ? WHITE : col} stroke={INK} strokeWidth={3} />)}
    <g transform="translate(0 470)"><circle r={44} fill={col} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" fill={INK} style={TXT(60)}>{letter}</text></g>
    <rect x={-190} y={760} width={380} height={140} rx={8} fill="#F6E7C8" stroke={INK} strokeWidth={5} />
    <rect x={-190} y={750} width={380} height={22} rx={6} fill="#D9B98A" stroke={INK} strokeWidth={4} />
    <text x={0} y={884} textAnchor="middle" fill="#B88A2A" style={TXT(50, 3)}>LEMONADE</text>
    {/* # the $100 jar on the counter */}
    <g transform="translate(-140 750)"><path d="M-36 0 L-40 -90 L40 -90 L36 0 Z" fill="#DFF3FA" opacity={0.8} stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={-12 - k * 14} rx={30} ry={8} fill={GOLD} stroke={INK} strokeWidth={2} />)}
      <rect x={-34} y={-128} width={68} height={34} rx={6} fill={WHITE} stroke={INK} strokeWidth={3} /><text x={0} y={-102} textAnchor="middle" fill={INK} style={TXT(30)}>$100</text></g>
    {/* # a glass of lemonade with a slice (glow = "same lemonade") */}
    <g transform="translate(40 750)">
      {glow > 0 && <circle cy={-50} r={70} fill={LEMON} opacity={0.35 * glow} />}
      <path d="M-26 0 L-32 -90 L32 -90 L26 0 Z" fill={LEMON} stroke={INK} strokeWidth={4} /><path d="M-30 -70 L30 -70" stroke="#FFF4B0" strokeWidth={5} />
      <circle cx={26} cy={-92} r={18} fill="#FFE24A" stroke={INK} strokeWidth={3} /><path d="M0 -90 L14 -130" stroke={RED} strokeWidth={6} />
    </g>
    {/* # ribbons for years of doing it brilliantly */}
    {Array.from({ length: 5 }, (_, k) => <g key={k} opacity={on(ribbons * 40, k * 6, 6)} transform={`translate(${-150 + k * 75} ${796 + Math.sin(f / 10 + k) * 2}) scale(0.75)`}>
      <circle r={18} fill={GOLD} stroke={INK} strokeWidth={3} /><path d="M-10 14 L-16 44 L-2 34 L4 46 L10 14 Z" fill={RED} stroke={INK} strokeWidth={3} /></g>)}
    {sign > 0 && <g opacity={sign} transform={`translate(300 ${900 - 4 * Math.sin(f / 12)}) rotate(${2 * Math.sin(f / 20)})`}><path d="M-80 30 L-100 110 M80 30 L100 110" stroke="#8A5A3A" strokeWidth={10} /><rect x={-110} y={-36} width={220} height={66} rx={8} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fill={RED} style={TXT(42)}>NEW OWNER?</text></g>}
  </g>
)

// # a money bag with its amount on a tag; ghost = dashed outline only
const Bag: React.FC<{ x: number; y: number; t: string; s?: number; ghost?: boolean; o?: number }> = ({ x, y, t, s = 1, ghost, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-60 0 Q-80 -70 -30 -100 L-20 -120 L20 -120 L30 -100 Q80 -70 60 0 Z" fill={ghost ? 'none' : '#C9A060'} stroke={ghost ? RED : INK} strokeWidth={5} strokeDasharray={ghost ? '12 8' : undefined} />
    {!ghost && <path d="M-24 -116 Q0 -100 24 -116" stroke={INK} strokeWidth={5} fill="none" />}
    <rect x={-58} y={-74} width={116} height={46} rx={8} fill={ghost ? 'none' : WHITE} stroke={ghost ? RED : INK} strokeWidth={4} strokeDasharray={ghost ? '8 6' : undefined} />
    <text x={0} y={-40} textAnchor="middle" fill={ghost ? RED : INK} style={TXT(38)}>{t}</text>
  </g>
)

const Lemon: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.example - 6
  const A = win(f, from - 10, AB), B = on(f, AB - 8, 12)
  // # A: the pie, the slice, the years, the fog
  const cut = on(f, q.slice, 10)
  const fog = Math.max(on(f, q.nobody, 20) * (1 - on(f, q.confident, 14)), on(f, q.less25, 14))
  const sun = 1 - fog
  const tag = lerp(1, 1.5, on(f, q.confident, 12)) * lerp(1, 0.6, on(f, q.less25, 12))
  const me: Beat[] = [[from, 'idle', 'smiling'], [q.buy, 'reachDown', 'smiling'], [q.slice, 'holdUp', 'smiling'], [q.nobody, 'think', 'thinking'], [q.confident, 'holdUp', 'smiling'], [q.less25, 'shrug', 'worried']]
  const mx = 360, my = 1010, ms = 0.86
  const mh = hand(f, me, mx, my, ms)
  const piles = [0, 1, 2, 3, 4, 5].map((k) => { const t = 1 - k / 6, y = lerp(590, 980, Math.pow(t, 1.4)), x = 960 + (k % 2 ? 1 : -1) * lerp(50, 300, Math.pow(t, 1.4)); return { x, y, s: lerp(0.25, 1, Math.pow(t, 1.4)), at: q.years24 + k * 3 } })
  // # B: the stands
  const ownerA: Beat[] = [[AB, 'idle', 'smiling'], [q.owner27, 'waveA', 'smiling', 'waveB', 10], [q.years27 + 10, 'confident', 'smiling'], [q.thousand, 'celebrate', 'smiling']]
  const quit = span(f, q.quit, q.taking + 10)
  const ownerB: Beat[] = [[AB, 'idle', 'neutral'], [q.owner28, 'emptyPockets', 'neutral'], [q.quit + 6, 'walkA', 'neutral', 'walkB', 10]]
  const bx = lerp(1450, 2100, quit)
  const you: Beat[] = [[AB, 'idle', 'smiling'], [q.same29, 'shrug', 'thinking'], [q.hundred29, 'weighA', 'thinking', 'weighB', 10], [q.pay29, 'point', 'smiling'], [q.happily, 'offer', 'smiling'], [q.same30, 'walkA', 'thinking', 'walkB', 10], [q.profit30, 'present', 'thinking'], [q.might, 'think', 'thinking'], [q.offer, 'offer', 'thinking'], [q.just, 'shrug', 'worried'], [q.nothing, 'idle', 'thinking'], [q.knocked, 'shock', 'shocked']]
  const yx = lerp(960, lerp(760, 1180, on(f, q.same30, 30)), on(f, q.happily - 10, 16))
  const bagA = on(f, q.thousand, 8), bagB = on(f, q.seven, 8), ghost = on(f, q.three, 12)
  return (
    <g>
      <Street f={f} sun={A > 0.5 ? sun : 1} road={A > 0.5} />
      {/* # A) the pie and the road of years */}
      {A > 0.001 && <g opacity={A}>
        {piles.map((p, k) => <g key={k} opacity={on(f, p.at, 8) * (1 - 0.85 * fog * (k / 5))} transform={`translate(${p.x} ${p.y}) scale(${p.s * pop(f, p.at)})`}>
          {[0, 1, 2, 3].map((i) => <g key={i}><ellipse cx={0} cy={-i * 18} rx={70} ry={18} fill={GOLDD} stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-i * 18 - 6} rx={70} ry={18} fill={GOLD} stroke={INK} strokeWidth={4} /></g>)}
          <text x={0} y={-100} textAnchor="middle" fill={INK} style={TXT(44)}>{`${2027 + k}`}</text>
        </g>)}
        {/* # fog bank over the far road */}
        <g opacity={fog}>{Array.from({ length: 9 }, (_, k) => <ellipse key={k} cx={760 + k * 50 + Math.sin(f / 30 + k) * 20} cy={600 + (k % 3) * 30} rx={180} ry={60} fill="#F4F4F0" opacity={0.75} />)}</g>
        {/* # the golden pie on its cart */}
        <g transform="translate(600 880)">
          <rect x={-170} y={0} width={340} height={30} rx={8} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><circle cx={-120} cy={50} r={26} fill="#5A3A2A" stroke={INK} strokeWidth={4} /><circle cx={120} cy={50} r={26} fill="#5A3A2A" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-20} rx={160} ry={50} fill="#C98A3A" stroke={INK} strokeWidth={5} />
          <path d={`M0 -40 L${160 * Math.cos(-0.3)} ${-40 + 50 * Math.sin(-0.3)} A160 50 0 1 0 ${160 * Math.cos(0.1)} ${-40 + 50 * Math.sin(0.1)} Z`} fill={GOLD} stroke={INK} strokeWidth={5} />
          {[[-80, -46], [-20, -60], [50, -50], [-40, -30], [30, -28]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={10} fill={GOLDD} />)}
          <g transform="translate(0 -110)"><rect x={-160} y={-28} width={320} height={50} rx={10} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={INK} style={TXT(36)}>ALL FUTURE PROFIT</text></g>
        </g>
        <Person f={f} who="investorF" beats={me} x={mx} y={my} s={ms} />
        {/* # your tiny slice, with a price tag that grows with confidence */}
        <g opacity={cut} transform={`translate(${lerp(740, mh.x, cut)} ${lerp(850, mh.y, cut)})`}>
          <path d="M0 0 L60 -16 L56 14 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
          <g opacity={on(f, q.more25, 8)} transform={`translate(70 -40) scale(${tag})`}><path d="M0 -26 L60 -26 L74 0 L60 26 L0 26 Z" fill="#2E9E6A" stroke={INK} strokeWidth={4} /><text x={32} y={12} textAnchor="middle" fill={WHITE} style={TXT(36)}>$</text></g>
        </g>
      </g>}
      {/* # B) the two stands */}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="owner" beats={ownerA} x={436} y={884} s={0.62} />
        {quit < 0.15 && <Person f={f} who="investor" beats={ownerB} x={1396} y={884} s={0.62} />}
        <Stand x={480} letter="A" col={LEMON} f={f} glow={win(f, q.same29, q.happily, 8)} ribbons={span(f, q.brilliantly, q.years27 + 30)} />
        <Stand x={1440} letter="B" col={PINK} f={f} glow={win(f, q.lemonade29, q.happily, 8)} ribbons={0} sign={on(f, q.nobody28, 10)} />
        {quit > 0 && <g transform={`translate(1480 ${lerp(930, 1010, on(f, q.quit, 10))}) rotate(${lerp(0, 70, on(f, q.quit, 10))})`}><path d="M-30 -40 L30 -40 L40 30 L-40 30 Z" fill={WHITE} stroke={INK} strokeWidth={4} /><path d="M-30 -40 Q-50 -60 -40 -80 M30 -40 Q50 -60 40 -80" stroke={WHITE} strokeWidth={6} fill="none" /></g>}
        {quit >= 0.15 && quit < 1 && <Person f={f} who="investor" beats={ownerB} x={lerp(1500, 2100, (quit - 0.15) / 0.85)} y={1010} s={0.66} flip />}
        <Person f={f} who="investorF" beats={you} x={yx} y={1040} s={0.8} />
        {/* # the bags: $1,000 into A's owner's hands, $700 on B's counter; the $300 ghost floats up */}
        <Bag x={lerp(yx + 60, 600, on(f, q.thousand + 6, 16))} y={lerp(900, 752, on(f, q.thousand + 6, 16))} t="$1,000" s={0.72 * pop(f, q.thousand)} o={bagA} />
        <Bag x={lerp(yx - 60, 1560, on(f, q.seven + 6, 16))} y={lerp(900, 752, on(f, q.seven + 6, 16))} t="$700" s={0.62 * pop(f, q.seven)} o={bagB} />
        <Bag x={lerp(1560, 1760, ghost)} y={lerp(752, 640, ghost)} t="−$300" s={0.8} ghost o={ghost} />
      </g>}
      <SignPanel o={on(f, q.see23 - 6, 8)} />
      <Headline f={f} y={124} lines={[[q.see23, 'WHAT IS A SHARE PRICE?', WHITE, 92], [q.slice, 'A SLICE OF FUTURE PROFIT', GOLD, 92], [q.nobody, 'NOBODY KNOWS FOR SURE', WHITE, 92],
        [q.example, 'TWO LEMONADE STANDS', WHITE, 96], [q.quit, 'B’S OWNER QUIT', RED, 96], [q.happily, '$1,000 VS $700', GOLD, 100], [q.three, 'CONFIDENCE = $300', RED, 96]]} />
    </g>
  )
}

export const JX_LEMON = makePiece('jx-lemon', 'The leadership discount, on a sunny street with drifting clouds, hills, houses and trees: a golden ALL FUTURE PROFIT pie on a cart, you cut one tiny slice while coin piles labelled 2027–2032 pop up along a road to the horizon; fog rolls over the far years (nobody knows for sure), the sun breaks through and your slice\'s green price tag grows, then the fog returns and it shrinks; two striped lemonade stands A and B each with a $100 jar and a glass of lemonade, A\'s owner waves under a row of gold ribbons, B\'s owner drops his apron and walks off leaving a NEW OWNER? sign, the same lemonade glows on both, you hand a $1,000 bag to A\'s owner and set a $700 bag on B\'s counter, and a dashed −$300 ghost bag floats up off B.', {
  mood: 'light', Component: Lemon, beats: Object.values(K),
  sfx: [['s24:slice', 'swish', 0.18], ['s25:nobody', 'whoosh', 0.14], ['s28:quit', 'thump', 0.18], ['s30:thousand', 'cash', 0.22], ['s30:seven', 'coin', 0.2], ['s31:three', 'flutter', 0.2]] })
