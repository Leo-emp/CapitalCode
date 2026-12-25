// ---------------------------------------------------------------- s17–s22: what happened (2) — THE EXCHANGE HALL BY DAY.
// A warm, cream-and-amber stock exchange hall: marble checker floor, tall arched windows, a big LED board on the back
// wall, a door to the street. (Daylight, the opposite of the night boardroom.)
// A) Investors rush in; on the board Thursday's line plunges (−13%) and climbs part of the way back.
// B) Nvidia's value is a tall three-part tower of gold coins behind a velvet rope set at $4 TRILLION. By Friday's close
//    it sinks below the rope (a JULY 2025 calendar card swings on the rope post: the first time since then); its top
//    third cracks off and crashes down — a fall of about a third.
// C) You hold your one-share coin; a third of it, $76, breaks away and drops through the floor grate.
// D) The puzzle: the windows show Friday morning — factories smoking, a truck of chips rolling, customers queueing,
//    each lighting on its word — and one man walks out of the door, which swings shut.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, hand, win, type Beat } from '../aimoney/common'
import { Chip, GOLD, GOLDD, GREEN, INK, RED, WHITE, CREAM, Presenter, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  investors: 's17:investors', reacted: 's17:reacted', fast: 's17:fast', thursday: 's17:thursday', morning: 's17:morning', fell17: 's17:fell', thirteen: 's17:thirteen', winning: 's17:winning', back17: 's17:back',
  friday18: "s18:friday's", close18: 's18:close', whole: 's18:whole', slipped: 's18:slipped', below: 's18:below', four: 's18:four', trillion: 's18:trillion', first18: 's18:first', july: 's18:july',
  october19: 's19:october', high19: 's19:high', fall19: 's19:fall', third: 's19:third',
  your20: 's20:your', share20: 's20:share', seventysix: 's20:seventysix', gone20: 's20:gone',
  puzzle: 's21:puzzle', friday21: 's21:friday', factories: 's21:factories', chips21: 's21:chips', customers: 's21:customers', still: 's21:still',
  why22: 's22:why', lose: 's22:lose', man22: 's22:man', walked: 's22:walked', door: 's22:door',
}
type Key = keyof typeof K

const WALL = '#F3E3C4', WALL2 = '#E2C99C', AMBER = '#E89A3A', MARBLE = '#EFE4D0', MARBLE2 = '#D8C6A8'

// # the hall: warm wall with pilasters, two tall arched windows, the LED board, the street door, a marble floor
const HallDay: React.FC<{ f: number; door: number }> = ({ f, door }) => (
  <g>
    <defs>
      <linearGradient id="jxf-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E9D3A8" /><stop offset="100%" stopColor={WALL} /></linearGradient>
      <linearGradient id="jxf-sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFF4D6" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFF4D6" stopOpacity={0} /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#jxf-wall)" />
    {[60, 470, 1450, 1860].map((x) => <g key={x}><rect x={x - 22} y={150} width={44} height={560} fill={WALL2} stroke="#C9AE7E" strokeWidth={3} /><rect x={x - 32} y={140} width={64} height={22} fill="#C9AE7E" /></g>)}
    <rect x={0} y={130} width={1920} height={18} fill="#C9AE7E" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={20 + k * 160} y={600} width={130} height={90} rx={6} fill="none" stroke="#C9AE7E" strokeWidth={3} />)}
    <rect x={0} y={588} width={1920} height={8} fill="#C9AE7E" />
    {[360, 1560].map((x) => <g key={x}><path d={`M${x} 148 L${x} 240`} stroke="#8A6A3A" strokeWidth={4} /><path d={`M${x - 50} 280 Q${x} 230 ${x + 50} 280 Z`} fill="#C98A2A" stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={282} rx={50} ry={8} fill="#FFF0C0" /><ellipse cx={x} cy={300} rx={120} ry={40} fill="#FFE9A6" opacity={0.18} /></g>)}
    {/* # marble checker floor in perspective */}
    <rect x={0} y={710} width={1920} height={370} fill={MARBLE} />
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 16 }, (_, k) => {
      const y0 = 710 + Math.pow(r / 8, 1.5) * 370, y1 = 710 + Math.pow((r + 1) / 8, 1.5) * 370
      const sx = (y: number) => lerp(0.62, 1.25, (y - 710) / 370)
      const x0 = 960 + (k - 8) * 140 * sx(y0), x1 = 960 + (k - 7) * 140 * sx(y0), x2 = 960 + (k - 7) * 140 * sx(y1), x3 = 960 + (k - 8) * 140 * sx(y1)
      return (r + k) % 2 ? <path key={`${r}-${k}`} d={`M${x0} ${y0} L${x1} ${y0} L${x2} ${y1} L${x3} ${y1} Z`} fill={MARBLE2} /> : null
    }))}
    <rect x={0} y={704} width={1920} height={8} fill="#B89A6A" />
    {/* # sunbeams from the windows */}
    <path d="M140 200 L330 200 L700 1080 L260 1080 Z" fill="url(#jxf-sun)" opacity={0.6} />
    <path d="M1590 200 L1780 200 L1700 1080 L1260 1080 Z" fill="url(#jxf-sun)" opacity={0.6} />
    {/* # the street door (opens to bright daylight); door 0..1 swings it shut at the end */}
    <rect x={1300} y={470} width={130} height={240} fill="#FFF6DC" />
    <path d={`M1300 470 L${lerp(1350, 1430, door)} ${lerp(458, 470, door)} L${lerp(1350, 1430, door)} ${lerp(722, 710, door)} L1300 710 Z`} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
    <rect x={1290} y={460} width={150} height={12} fill="#5A3420" />
  </g>
)

// # an arched window; children = what is seen outside (clipped)
const Win: React.FC<{ x: number; id: string; children?: React.ReactNode }> = ({ x, id, children }) => (
  <g>
    <defs><clipPath id={id}><path d={`M${x - 120} 640 L${x - 120} 300 A120 120 0 0 1 ${x + 120} 300 L${x + 120} 640 Z`} /></clipPath></defs>
    <path d={`M${x - 120} 640 L${x - 120} 300 A120 120 0 0 1 ${x + 120} 300 L${x + 120} 640 Z`} fill="#BFE3F2" />
    <g clipPath={`url(#${id})`}>
      <rect x={x - 120} y={480} width={240} height={160} fill="#9CCB8A" />
      <circle cx={x + 60} cy={260} r={26} fill="#FFE9A6" />
      {children}
    </g>
    <path d={`M${x - 120} 640 L${x - 120} 300 A120 120 0 0 1 ${x + 120} 300 L${x + 120} 640 Z`} fill="none" stroke="#B08A56" strokeWidth={12} />
    <path d={`M${x} 180 L${x} 640 M${x - 120} 420 L${x + 120} 420`} stroke="#B08A56" strokeWidth={8} />
    <rect x={x - 136} y={636} width={272} height={20} rx={4} fill="#C9AE7E" stroke={INK} strokeWidth={3} />
  </g>
)

// # the LED board: Thursday's plunge and partial climb back (draw 0..1, back 0..1)
const Board: React.FC<{ f: number; draw: number; back: number; o: number }> = ({ f, draw, back, o }) => {
  const pts = [[620, 270], [700, 280], [760, 470], [860, 440], [960, 400], [1060, 405], [1120, 380]]
  const n = Math.max(1, Math.round(lerp(1, 4, draw) + 3 * back))
  const d = pts.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')
  return (
    <g opacity={o}>
      <rect x={540} y={180} width={700} height={330} rx={14} fill="#0C1016" stroke="#5A4A30" strokeWidth={8} />
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M560 ${220 + k * 34} L1220 ${220 + k * 34}`} stroke="#FFFFFF" strokeOpacity={0.05} strokeWidth={2} />)}
      <text x={570} y={232} fill={WHITE} style={TXT(40, 2)}>NVDA · THURSDAY</text>
      <path d={d} fill="none" stroke={back > 0.3 ? GOLD : RED} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      {draw > 0.7 && <g opacity={on(f, 0, 1)}><path d="M760 300 L760 440" stroke={RED} strokeWidth={10} /><path d="M736 420 L760 460 L784 420 Z" fill={RED} /><text x={790} y={360} fill={RED} style={TXT(58, 2)}>−13%</text></g>}
      {back > 0.5 && <text x={980} y={360} fill={GOLD} style={TXT(44, 2)}>PART OF IT BACK</text>}
      <rect x={540} y={180} width={700} height={330} rx={14} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={3} />
    </g>
  )
}

// # one segment of the coin tower: a stack of gold coins (cracked 0..1 shows a fracture line)
const Coins: React.FC<{ x: number; y: number; n: number; w?: number; crack?: number }> = ({ x, y, n, w = 130, crack = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, k) => { const yy = y - k * 17
      return <g key={k}><ellipse cx={x} cy={yy} rx={w} ry={22} fill={GOLDD} stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={yy - 6} rx={w} ry={22} fill={GOLD} stroke={INK} strokeWidth={4} />
        <ellipse cx={x - w * 0.35} cy={yy - 10} rx={w * 0.25} ry={5} fill="#FFF2C0" opacity={0.6} /></g> })}
    {crack > 0 && <path d={`M${x - w} ${y + 8} L${x - 40} ${y - 4} L${x + 10} ${y + 10} L${x + w} ${y - 2}`} stroke={RED} strokeWidth={6} fill="none" opacity={crack} />}
  </g>
)

// # your one-share coin; cut 0..1 makes a third-wedge ($76) break away and fall
const ShareCoin: React.FC<{ x: number; y: number; cut: number; drop: number }> = ({ x, y, cut, drop }) => {
  const R = 120, a0 = -Math.PI / 2, a1 = a0 + (2 * Math.PI) / 3
  const wedge = `M0 0 L${R * Math.cos(a0)} ${R * Math.sin(a0)} A${R} ${R} 0 0 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)} Z`
  const rest = `M0 0 L${R * Math.cos(a1)} ${R * Math.sin(a1)} A${R} ${R} 0 1 1 ${R * Math.cos(a0)} ${R * Math.sin(a0)} Z`
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={rest} fill={GOLD} stroke={INK} strokeWidth={6} />
      <circle r={R - 22} fill="none" stroke={GOLDD} strokeWidth={4} />
      <text x={-38} y={60} textAnchor="middle" fill={INK} style={TXT(44)}>1 SHARE</text>
      <g transform={`translate(${36 * cut + 60 * drop} ${-10 * cut + 420 * drop * drop}) rotate(${40 * drop})`} opacity={1 - 0.6 * drop}>
        <path d={wedge} fill={RED} stroke={INK} strokeWidth={6} />
        <text x={58} y={-30} textAnchor="middle" fill={WHITE} style={TXT(46)}>$76</text>
      </g>
    </g>
  )
}

const Floor: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.friday18 - 6, CD = q.puzzle - 6
  const A = win(f, from - 10, AB), BC = on(f, AB - 8, 10)
  // # A: investors rush in
  const t1: Beat[] = [[from, 'runA', 'worried', 'runB', 8], [q.thursday, 'shock', 'shocked'], [q.winning, 'relief', 'worried']]
  const t2: Beat[] = [[from, 'runA', 'shocked', 'runB', 8], [q.fell17, 'despair', 'shocked'], [q.back17, 'think', 'thinking']]
  const run = on(f, from, 40)
  // # B: the tower
  // # the top third slips off on "slipped below" (the tower ends under the $4T rope) and lies broken on the floor
  const crack = on(f, q.slipped - 6, 6), fall = span(f, q.slipped, q.below + 14)
  const towerY = 990
  // # C: your coin
  const you: Beat[] = [[q.your20 - 6, 'present', 'smiling'], [q.seventysix, 'present', 'shocked'], [q.gone20, 'despair', 'worried'],
    [q.puzzle, 'think', 'thinking'], [q.still, 'shrug', 'thinking'], [q.walked, 'point', 'shocked']]
  const youO = on(f, q.your20 - 8, 10)
  const cut = on(f, q.seventysix, 8), drop = span(f, q.seventysix + 4, q.gone20 + 14)
  // # D: the windows, the man at the door
  const fac = on(f, q.factories, 10), chips = on(f, q.chips21, 10), cust = on(f, q.customers, 10)
  const walk = span(f, q.man22, q.door + 4), doorShut = on(f, q.door + 6, 10)
  return (
    <g>
      <HallDay f={f} door={doorShut} />
      <Win x={230} id="jxf-w1">
        {/* # factories with smoke, and a truck carrying a chip */}
        <g opacity={fac}>{[[150, 470], [260, 450]].map(([x, y], k) => <g key={k}><rect x={x - 50} y={y} width={100} height={90} fill="#8A7A6A" stroke={INK} strokeWidth={4} /><rect x={x + 18} y={y - 60} width={22} height={60} fill="#6A5A4A" stroke={INK} strokeWidth={3} />
          {[0, 1, 2].map((s) => { const t = ((f + s * 20 + k * 9) % 60) / 60; return <circle key={s} cx={x + 29 + t * 30} cy={y - 70 - t * 90} r={10 + t * 16} fill="#FFFFFF" opacity={0.7 * (1 - t)} /> })}</g>)}</g>
        <g opacity={chips} transform={`translate(${lerp(80, 220, ((f - q.chips21) % 120) / 120)} 600)`}>
          <rect x={-60} y={-50} width={80} height={50} rx={6} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={20} y={-34} width={36} height={34} rx={6} fill="#3A6EA8" stroke={INK} strokeWidth={4} />
          <circle cx={-36} cy={4} r={11} fill={INK} /><circle cx={34} cy={4} r={11} fill={INK} /><g transform="translate(-20 -26) scale(0.18)"><Chip x={0} y={0} glow={1} /></g>
        </g>
      </Win>
      <Win x={1690} id="jxf-w2">
        {/* # customers queueing outside */}
        <g opacity={cust}>{[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${1610 + k * 44} ${606 + Math.sin(f / 8 + k) * 2})`}><circle cy={-64} r={14} fill={['#3A4E9A', '#8E1B36', '#2E7D5A', '#A86A2A', '#5A3A8A'][k]} /><path d="M-16 0 L-14 -48 L14 -48 L16 0 Z" fill={['#3A4E9A', '#8E1B36', '#2E7D5A', '#A86A2A', '#5A3A8A'][k]} stroke={INK} strokeWidth={3} /></g>)}</g>
      </Win>
      <Board f={f} draw={span(f, q.morning, q.thirteen + 8)} back={span(f, q.winning, q.back17 + 10)} o={1 - 0.6 * on(f, CD, 12)} />
      {/* # A) investors rushing in */}
      {A > 0.001 && <g opacity={A}>
        <Person f={f} who="buyer" beats={t1} x={lerp(-120, 520, run)} y={1010} s={0.86} />
        <Person f={f} who="investor" beats={t2} x={lerp(2040, 1460, run)} y={1010} s={0.86} flip />
      </g>}
      {/* # B–D) the coin tower behind the $4 trillion rope */}
      {BC > 0.001 && <g opacity={BC}>
        <g transform={`translate(0 ${lerp(0, 0, 1)})`}>
          {/* # top third: slides off the tower and lands broken on the floor to the right */}
          {fall < 1 ? <g transform={`translate(${300 * fall} ${-60 * Math.sin(fall * Math.PI) + 300 * fall * fall}) rotate(${30 * fall} 1000 ${towerY - 200})`}>
            <Coins x={1000} y={towerY - 200} n={5} crack={crack} />
          </g> : <g>{[[1250, 1000, -12], [1340, 1010, 8], [1300, 970, 20], [1400, 990, -4]].map(([x, y, r], k) => <g key={k} transform={`rotate(${r} ${x} ${y})`}><Coins x={x} y={y} n={2 + (k % 2)} w={70} /></g>)}</g>}
          <Coins x={1000} y={towerY - 100} n={5} />
          <Coins x={1000} y={towerY} n={5} />
        </g>
        {/* # the velvet rope at $4 trillion, on two brass posts (rope in front of the tower) */}
        {[780, 1220].map((x) => <g key={x}><rect x={x - 9} y={720} width={18} height={290} rx={6} fill="#C9A13A" stroke={INK} strokeWidth={4} /><circle cx={x} cy={716} r={18} fill="#E8C25A" stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={1012} rx={40} ry={10} fill="#8A6A2A" /></g>)}
        <path d="M780 730 Q1000 768 1220 730" stroke="#9A1B36" strokeWidth={16} fill="none" strokeLinecap="round" />
        <g transform="translate(1220 790)"><rect x={20} y={-30} width={200} height={60} rx={10} fill={WHITE} stroke={INK} strokeWidth={4} /><text x={120} y={14} textAnchor="middle" fill={INK} style={TXT(40, 1)}>$4 TRILLION</text></g>
        <g opacity={on(f, q.july, 8)} transform={`translate(660 860) rotate(${6 * Math.sin((f - q.july) / 8) * (1 - on(f, q.july + 30, 30))})`}>
          <path d="M0 -84 L0 -60" stroke={INK} strokeWidth={3} />
          <rect x={-90} y={-60} width={180} height={120} rx={10} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-90} y={-60} width={180} height={36} rx={10} fill={RED} />
          <text x={0} y={-32} textAnchor="middle" fill={WHITE} style={TXT(30)}>FIRST TIME SINCE</text><text x={0} y={34} textAnchor="middle" fill={INK} style={TXT(48)}>JULY 2025</text>
        </g>
        <g opacity={on(f, q.third, 8)} transform={`translate(1600 ${930 - 10 * pop(f, q.third)})`}><rect x={-80} y={-56} width={160} height={76} rx={12} fill={WHITE} stroke={RED} strokeWidth={5} /><text x={0} y={2} textAnchor="middle" fill={RED} style={TXT(64)}>−1/3</text></g>
      </g>}
      {/* # C–D) you and your coin; the grate in the floor */}
      {youO > 0.001 && <g opacity={youO}>
        <ellipse cx={430} cy={1040} rx={90} ry={18} fill="#4A4038" stroke={INK} strokeWidth={4} />
        {[-60, -30, 0, 30, 60].map((x) => <path key={x} d={`M${430 + x} 1026 L${430 + x} 1054`} stroke="#2A2420" strokeWidth={5} />)}
        <Person f={f} who="investorF" beats={you} x={200} y={1010} s={0.86} />
        <ShareCoin x={420} y={760} cut={cut} drop={drop} />
      </g>}
      {/* # D) one man walks out of the door */}
      {walk > 0 && walk < 1 && <Presenter f={f} x={lerp(1160, 1365, walk)} y={712} s={0.6} raise={0} o={1 - span(f, q.door - 2, q.door + 4)} />}
      <SignPanel o={on(f, q.investors - 6, 8)} />
      <Headline f={f} y={124} lines={[[q.investors, 'INVESTORS REACTED FAST', WHITE, 92], [q.friday18, 'BELOW $4 TRILLION', WHITE, 96], [q.fall19, 'DOWN ABOUT A THIRD', RED, 96],
        [q.your20, 'YOUR SHARE: −$76', RED, 96], [q.puzzle, 'BUT EVERYTHING’S STILL THERE', WHITE, 88], [q.why22, 'SO WHY THE FALL?', GOLD, 96]]} />
    </g>
  )
}

export const JX_FLOOR = makePiece('jx-floor', 'What happened (2), in a warm daylight stock-exchange hall with arched windows, a marble checker floor, an LED board and a street door: two investors rush in as the board line plunges −13% on Thursday then climbs part of the way back; Nvidia\'s value is a three-part tower of gold coins behind a velvet rope marked $4 TRILLION that sinks below the rope (a FIRST TIME SINCE JULY 2025 card swings on the post) and its top third cracks off and crashes (−⅓); you hold a 1 SHARE coin whose red $76 wedge breaks away into the floor grate; the windows show Friday morning — factories smoking, a truck carrying a chip, customers queueing — and one silhouette walks out of the door as it swings shut.', {
  mood: 'light', Component: Floor, beats: Object.values(K),
  sfx: [['s17:fell', 'whoosh', 0.18], ['s18:slipped', 'thud', 0.22], ['s19:third', 'crack', 0.26], ['s20:seventysix', 'coin', 0.22], ['s21:factories', 'softpop', 0.15], ['s22:door', 'thump', 0.22]] })
