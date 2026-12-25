// ---------------------------------------------------------------- s32–s36: the leadership discount (2) — WALL STREET AT DUSK.
// A columned exchange facade under an orange-violet dusk sky, street lamps coming on, cobbled street.
// A) A giant green Nvidia price tag hangs from a crane hook; a bite-shaped gap is cut out of it — the LEADERSHIP
//    DISCOUNT — while a strategist points at the gap.
// B) Same chips, less sure: crates of chips keep rolling up a conveyor into a truck at the same pace, while a big brass
//    CONFIDENCE dial on the facade swings from green to red.
// C) Ten analysts line the steps and flip their thumbs-up signs to thumbs-down one after another; HSBC's target flag
//    slides down its pole from $375 to $170.
// D) The real question: a silhouette walks away down the street; behind him the chip, the customers and the code sit
//    on a cart and lean after him — then settle and stay, lit by the lamps.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { Chip, GOLD, GOLDD, GREEN, INK, RED, WHITE, CREAM, Presenter, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  step32: 's32:step', gap: 's32:gap', price32: 's32:price', strategist: 's32:strategist', leadership: 's32:leadership', discount: 's32:discount',
  didnt: "s33:didn't", sell: 's33:sell', fewer: 's33:fewer', chips33: 's33:chips', changed: 's33:changed', sure: 's33:sure', investors: 's33:investors', felt: 's33:felt',
  least: 's34:least', ten: 's34:ten', analysts: 's34:analysts', negative: 's34:negative', week: 's34:week', hsbc: 's34:hsbc', cut: 's34:cut', target: 's34:target', seventyfive: 's34:seventyfive', seventy: 's34:seventy',
  real: 's35:real', lost: 's35:lost', boss: 's35:boss', things: 's35:things', profit35: 's35:profit', walk: 's35:walk', him: 's35:him',
  look: "s36:let's", stays: 's36:stays', first36: 's36:first',
}
type Key = keyof typeof K

// # the dusk street: gradient sky, a columned facade with a pediment, lamps, cobbles
const Dusk: React.FC<{ f: number; lamps: number }> = ({ f, lamps }) => (
  <g>
    <defs><linearGradient id="jxd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A2A6A" /><stop offset="55%" stopColor="#C2577A" /><stop offset="100%" stopColor="#F4A25A" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#jxd-sky)" />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(i * 263) % 1920} cy={40 + ((i * 97) % 160)} r={2} fill={WHITE} opacity={0.4 + 0.3 * Math.sin(f / 20 + i)} />)}
    {/* # far towers */}
    {[[0, 300], [140, 220], [1700, 260], [1820, 330]].map(([x, h], k) => <rect key={k} x={x} y={720 - h} width={130} height={h} fill="#4A2F5A" opacity={0.8} />)}
    {/* # the facade: steps, eight columns, pediment */}
    <path d="M300 300 L960 170 L1620 300 Z" fill="#E9DCC6" stroke={INK} strokeWidth={6} />
    <path d="M420 284 L960 196 L1500 284 Z" fill="#D8C8AE" />
    <rect x={300} y={300} width={1320} height={40} fill="#E2D3BA" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => { const x = 370 + k * 168
      return <g key={k}><rect x={x - 34} y={340} width={68} height={330} fill="#EFE3CE" stroke={INK} strokeWidth={4} />
        {[-16, 0, 16].map((d) => <path key={d} d={`M${x + d} 348 L${x + d} 662`} stroke="#CDBB9C" strokeWidth={3} />)}
        <rect x={x - 44} y={340} width={88} height={16} fill="#D8C8AE" stroke={INK} strokeWidth={3} /></g> })}
    <rect x={330} y={330} width={1260} height={340} fill="#6A4A3A" opacity={0.25} />
    {[670, 694, 718].map((y, k) => <rect key={y} x={300 - k * 30} y={y} width={1320 + k * 60} height={24} fill={['#E2D3BA', '#D6C6AA', '#CAB898'][k]} stroke={INK} strokeWidth={3} />)}
    {/* # the street */}
    <rect x={0} y={742} width={1920} height={338} fill="#5A4A5A" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 22 }, (_, k) => <rect key={`${r}-${k}`} x={k * 92 + (r % 2) * 46 - 40} y={760 + r * 54} width={80} height={44} rx={10} fill="#6A5A6A" opacity={0.7} />))}
    {[140, 1780].map((x) => <g key={x}><rect x={x - 8} y={560} width={16} height={460} fill="#2A2030" /><path d={`M${x - 40} 560 L${x + 40} 560 L${x + 26} 510 L${x - 26} 510 Z`} fill="#2A2030" />
      <rect x={x - 22} y={516} width={44} height={40} fill={GOLD} opacity={0.3 + 0.7 * lamps} /><circle cx={x} cy={540} r={90} fill={GOLD} opacity={0.18 * lamps} /></g>)}
  </g>
)

// # the giant price tag on a crane hook; bite 0..1 cuts the discount gap out of its corner
const BigTag: React.FC<{ f: number; bite: number; o: number }> = ({ f, bite, o }) => {
  const sw = Math.sin(f / 22) * 3
  return (
    <g opacity={o} transform={`translate(1040 200) rotate(${sw} 0 0)`}>
      <path d="M0 -200 L0 0" stroke="#2A2030" strokeWidth={8} /><path d="M-20 0 Q0 30 20 0" stroke="#2A2030" strokeWidth={10} fill="none" />
      <g transform="translate(0 40)">
        <path d="M-260 40 L180 40 L280 200 L180 360 L-260 360 Z" fill={GREEN} stroke={INK} strokeWidth={8} />
        <circle cx={180} cy={200} r={26} fill={CREAM} stroke={INK} strokeWidth={6} />
        <text x={-40} y={240} textAnchor="middle" fill={INK} style={TXT(150, 4)}>NVDA</text>
        {/* # the bite: a jagged gap that opens on "gap" */}
        {bite > 0 && <g>
          <path d={`M-260 ${360 - 150 * bite} L${-260 + 60 * bite} ${330 - 120 * bite} L${-260 + 120 * bite} ${360 - 140 * bite} L${-260 + 180 * bite} ${340 - 100 * bite} L${-260 + 220 * bite} 360 Z`} fill="#5A4A5A" stroke={INK} strokeWidth={6} />
          <g opacity={on(bite * 30, 20, 8)} transform="translate(-230 430)"><rect x={-20} y={-40} width={420} height={62} rx={12} fill={WHITE} stroke={RED} strokeWidth={5} /><text x={190} y={2} textAnchor="middle" fill={RED} style={TXT(46, 2)}>LEADERSHIP DISCOUNT</text></g>
        </g>}
      </g>
    </g>
  )
}

const Discount: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.didnt - 6, BC = q.least - 6, CD = q.real - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = on(f, CD - 8, 10)
  const strat: Beat[] = [[from, 'think', 'thinking'], [q.gap, 'point', 'smiling'], [q.leadership, 'explain', 'smiling']]
  const bite = on(f, q.gap, 18)
  // # B: conveyor + dial
  const dial = lerp(-60, 60, on(f, q.sure, 30))
  // # C: analysts + target flag
  const flips = Array.from({ length: 10 }, (_, k) => on(f, q.ten + k * 5, 6))
  const flagY = lerp(300, 640, on(f, q.seventy, 24))
  // # D: the walk-away and the cart
  const walk = span(f, q.lost, q.him + 20), lean = Math.sin(Math.PI * span(f, q.walk, q.him + 24)) * 10
  return (
    <g>
      <Dusk f={f} lamps={on(f, from, 60)} />
      {/* # A) the bitten tag */}
      {A > 0.001 && <g opacity={A}>
        <BigTag f={f} bite={bite} o={on(f, from - 6, 10)} />
        <Person f={f} who="buyer" beats={strat} x={420} y={1010} s={0.86} />
        <g opacity={on(f, q.strategist, 8)}><Label x={420} y={1060} text="WALL STREET STRATEGIST" size={30} font="Bebas Neue" color={CREAM} /></g>
      </g>}
      {/* # B) same chips, less sure */}
      {B > 0.001 && <g opacity={B}>
        <path d="M200 960 L820 760" stroke="#2A2030" strokeWidth={26} strokeLinecap="round" /><path d="M200 960 L820 760" stroke="#8A8A9A" strokeWidth={14} strokeDasharray="20 14" strokeDashoffset={-f * 3} />
        {[0, 1, 2, 3].map((k) => { const t = ((f / 60 + k / 4) % 1)
          return <g key={k} transform={`translate(${lerp(200, 820, t)} ${lerp(930, 730, t)})`}><rect x={-44} y={-60} width={88} height={60} rx={6} fill="#C9A060" stroke={INK} strokeWidth={4} /><g transform="translate(0 -30) scale(0.2)"><Chip x={0} y={0} glow={1} /></g></g> })}
        <g transform="translate(920 760)"><rect x={-60} y={-130} width={220} height={130} rx={10} fill={WHITE} stroke={INK} strokeWidth={5} /><rect x={160} y={-90} width={90} height={90} rx={10} fill="#3A6EA8" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={10} r={26} fill={INK} /><circle cx={200} cy={10} r={26} fill={INK} /><text x={50} y={-50} textAnchor="middle" fill={INK} style={TXT(40)}>SAME CHIPS</text></g>
        {/* # the confidence dial */}
        <g transform="translate(1450 520)">
          <circle r={190} fill="#3A2A3A" stroke={GOLDD} strokeWidth={12} />
          <path d="M-150 0 A150 150 0 0 1 -50 -141" stroke={GREEN} strokeWidth={30} fill="none" /><path d="M-50 -141 A150 150 0 0 1 50 -141" stroke={GOLD} strokeWidth={30} fill="none" /><path d="M50 -141 A150 150 0 0 1 150 0" stroke={RED} strokeWidth={30} fill="none" />
          <g transform={`rotate(${dial + Math.sin(f / 4) * on(f, q.sure, 10) * (1 - on(f, q.felt, 20)) * 4})`}><path d="M-10 0 L0 -140 L10 0 Z" fill={WHITE} stroke={INK} strokeWidth={4} /></g>
          <circle r={22} fill={GOLD} stroke={INK} strokeWidth={5} />
          <Label x={0} y={90} text="HOW SURE INVESTORS FEEL" size={34} font="Bebas Neue" color={CREAM} />
        </g>
      </g>}
      {/* # C) ten analysts flip their signs; HSBC's flag slides down */}
      {Cc > 0.001 && <g opacity={Cc}>
        {flips.map((fl, k) => { const x = 220 + k * 118, y = 760 + (k % 2) * 30
          return <g key={k}>
            <Person f={f} who={k % 2 ? 'investor' : 'buyer'} beats={[[BC, 'holdUp', fl > 0.5 ? 'worried' : 'neutral']]} x={x} y={y + 200} s={0.42} />
            <g transform={`translate(${x + 10} ${y - 70}) scale(${Math.abs(lerp(1, -1, fl)) < 0.2 ? 0.2 : Math.abs(lerp(1, -1, fl))} 1)`}><rect x={-40} y={-40} width={80} height={80} rx={12} fill={fl > 0.5 ? RED : GREEN} stroke={INK} strokeWidth={4} />
              <path d={fl > 0.5 ? 'M0 26 L-24 -2 L-10 -2 L-10 -26 L10 -26 L10 -2 L24 -2 Z' : 'M0 -26 L-24 2 L-10 2 L-10 26 L10 26 L10 2 L24 2 Z'} fill={WHITE} stroke={INK} strokeWidth={3} /></g>
          </g> })}
        <g opacity={on(f, q.hsbc, 8)}>
          <rect x={1660} y={260} width={14} height={720} fill="#2A2030" /><circle cx={1667} cy={254} r={14} fill={GOLD} />
          {[[300, '$375'], [640, '$170']].map(([y, t], k) => <g key={k}><path d={`M1640 ${y} L1694 ${y}`} stroke={WHITE} strokeWidth={4} /><rect x={1520} y={(y as number) - 26} width={116} height={52} rx={8} fill={INK} opacity={0.8} /><text x={1626} y={(y as number) + 16} textAnchor="end" fill={k ? RED : WHITE} style={TXT(48)}>{t as string}</text></g>)}
          <g transform={`translate(1674 ${flagY})`}><path d={`M0 -40 L${150 + Math.sin(f / 6) * 8} -30 L${140 + Math.sin(f / 6 + 1) * 8} 30 L0 40 Z`} fill="#D8212A" stroke={INK} strokeWidth={4} /><text x={64} y={12} textAnchor="middle" fill={WHITE} style={TXT(36)}>HSBC</text></g>
          <path d={`M1720 330 L1720 ${flagY - 50}`} stroke={RED} strokeWidth={6} strokeDasharray="10 8" opacity={on(f, q.cut, 8)} />
        </g>
      </g>}
      {/* # D) he walks away; the profit-makers stay */}
      {D > 0.001 && <g opacity={D}>
        <Presenter f={f} x={lerp(1100, 1820, walk)} y={980} s={0.95} raise={0} o={1 - span(f, q.him + 6, q.him + 24)} />
        {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1100 + k * 110} cy={1000} rx={20} ry={8} fill="#2A2030" opacity={walk * k / 6 < walk ? 0.5 * on(f, q.lost + k * 6, 6) : 0} />)}
        <g transform={`translate(640 1000) rotate(${lean} 0 0)`}>
          <rect x={-300} y={-60} width={600} height={40} rx={10} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><circle cx={-220} cy={-8} r={34} fill="#3A2A2A" stroke={INK} strokeWidth={5} /><circle cx={220} cy={-8} r={34} fill="#3A2A2A" stroke={INK} strokeWidth={5} />
          <g transform="translate(-180 -170)"><Chip x={0} y={0} s={0.7} glow={0.5 + 0.5 * on(f, q.stays, 10)} /></g>
          <g transform="translate(10 -60)">{[-50, 0, 50].map((x, k) => <g key={k}><circle cx={x} cy={-130} r={24} fill={['#3A4E9A', '#8E1B36', '#2E7D5A'][k]} stroke={INK} strokeWidth={4} /><path d={`M${x - 30} 0 L${x - 26} -100 L${x + 26} -100 L${x + 30} 0 Z`} fill={['#3A4E9A', '#8E1B36', '#2E7D5A'][k]} stroke={INK} strokeWidth={4} /></g>)}</g>
          <g transform="translate(200 -150)"><rect x={-70} y={-80} width={140} height={160} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} />{[-46, -20, 6, 32].map((y) => <rect key={y} x={-50} y={y} width={100} height={10} rx={4} fill={GREEN} />)}<rect x={-70} y={-96} width={140} height={22} rx={10} fill="#C9A060" stroke={INK} strokeWidth={4} /></g>
        </g>
        <g opacity={on(f, q.things, 8)}>{[['CHIPS', 460], ['CUSTOMERS', 650], ['CODE', 840]].map(([t, x], k) => <Label key={k} x={x as number} y={1062} text={t as string} size={34} font="Bebas Neue" color={CREAM} />)}</g>
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'STEP 3: THE GAP', WHITE, 96], [q.leadership, 'A LEADERSHIP DISCOUNT', GOLD, 92], [q.didnt, 'SAME CHIPS, LESS SURE', WHITE, 92],
        [q.ten, '10+ ANALYSTS TURN NEGATIVE', RED, 88], [q.hsbc, 'HSBC: $375 → $170', RED, 96], [q.real, 'WHAT WALKS OUT WITH HIM?', WHITE, 88], [q.stays, 'WHAT STAYS', GREEN, 100]]} />
    </g>
  )
}

export const JX_DISCOUNT = makePiece('jx-discount', 'The leadership discount (2), on a Wall Street of columned facades under an orange-violet dusk sky with lamps coming on: a giant green NVDA price tag swings on a crane hook and a jagged gap is bitten out of its corner labelled LEADERSHIP DISCOUNT while a Wall Street strategist points; crates of chips keep rolling up a conveyor into a SAME CHIPS truck as a brass dial (how sure investors feel) swings from green to red; ten analysts flip their signs from thumbs-up to thumbs-down one after another and HSBC\'s red flag slides down its pole from $375 to $170; a silhouette walks away down the street leaving footprints while a cart with the chip, three customers and a code sheet leans after him, then settles and stays.', {
  mood: 'dark', Component: Discount, beats: Object.values(K),
  sfx: [['s32:gap', 'crack', 0.22], ['s33:sure', 'tick', 0.18], ['s34:ten', 'flutter', 0.18], ['s34:seventy', 'thud', 0.22], ['s35:walk', 'whoosh', 0.15], ['s36:stays', 'ding', 0.18]] })
