// ---------------------------------------------------------------- s65–s68: two Apples (1) — A 1985 BEIGE OFFICE.
// Warm retro world: cream-beige walls with an orange-and-brown stripe, wood floor, beige boxy computers, a big wall
// clock, a door. (Sepia-warm, the past.)
// A) A tug-of-war: three board members pull a rope against a founder silhouette in a black turtleneck; he lets go
//    and walks out of the door (1985).
// B) The conveyor keeps rolling beige computers out, but over the empty desk the NEXT BIG PRODUCT? bulb dims.
// C) 1997: a money bin drains to −$1 BILLION in one year, and the wall calendar flips down to 90 DAYS LEFT.
// D) The door opens, the founder comes back (1997), the bulb blazes again, and a profit pile rises: +$309 MILLION.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { AppleFruit, GOLD, GOLDD, GREEN, INK, RED, WHITE, CREAM, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  eightyfive: 's65:eightyfive', steve: 's65:steve', left: 's65:left', power: 's65:power', struggle: 's65:struggle', board: 's65:board',
  kept: 's66:kept', selling: 's66:selling', computers: 's66:computers', lost66: 's66:lost', picking: 's66:picking', next: 's66:next', product: 's66:product',
  ninetyseven: 's67:ninetyseven', lost67: 's67:lost', billion: 's67:billion', single: 's67:single', ninety: 's67:ninety', days: 's67:days', money: 's67:money',
  rescue: 's68:rescue', brought: 's68:brought', himself: 's68:himself', back: 's68:back', profit: 's68:profit', nine: 's68:nine', million: 's68:million', year68: 's68:year', later68: 's68:later',
}
type Key = keyof typeof K

const BEIGE = '#EEDFC2', BEIGE2 = '#DCC8A2', ORANGE = '#E8823A', BROWN = '#8A5A34'

// # the 1985 office: stripe wall, wood floor, clock, door (open 0..1)
const Office85: React.FC<{ f: number; door: number }> = ({ f, door }) => (
  <g>
    <rect width={1920} height={1080} fill={BEIGE} />
    <rect x={0} y={420} width={1920} height={26} fill={ORANGE} /><rect x={0} y={446} width={1920} height={18} fill={BROWN} /><rect x={0} y={464} width={1920} height={12} fill={GOLD} />
    <path d="M0 760 L1920 760 L1920 1080 L0 1080 Z" fill="#B8865A" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 180} 760 L${k * 180 - 120} 1080`} stroke="#9A6A44" strokeWidth={4} />)}
    <rect x={0} y={756} width={1920} height={8} fill={BROWN} />
    {/* # the wall clock */}
    <g transform="translate(960 260)"><circle r={70} fill={WHITE} stroke={BROWN} strokeWidth={10} />
      <path d={`M0 0 L${Math.sin(f / 40) * 44} ${-Math.cos(f / 40) * 44}`} stroke={INK} strokeWidth={6} /><path d={`M0 0 L${Math.sin(f / 480) * 30} ${-Math.cos(f / 480) * 30}`} stroke={INK} strokeWidth={8} /><circle r={6} fill={INK} /></g>
    {/* # the door at the right */}
    <rect x={1640} y={440} width={190} height={320} fill="#FFF4D8" />
    <path d={`M1640 440 L${lerp(1830, 1700, door)} ${lerp(440, 420, door)} L${lerp(1830, 1700, door)} ${lerp(760, 780, door)} L1640 760 Z`} fill={BROWN} stroke={INK} strokeWidth={5} />
    <rect x={1630} y={430} width={210} height={14} fill="#6A4424" />
  </g>
)

// # a beige boxy 80s computer with a smiling screen
const Mac: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-150} width={120} height={150} rx={12} fill="#E8DFC8" stroke={INK} strokeWidth={4} />
    <rect x={-44} y={-134} width={88} height={70} rx={6} fill="#3A4A4A" /><path d="M-14 -108 L-14 -100 M14 -108 L14 -100 M-16 -88 Q0 -78 16 -88" stroke="#A8E0C8" strokeWidth={4} fill="none" />
    <rect x={-30} y={-40} width={44} height={8} rx={3} fill="#B8AE96" />
  </g>
)

// # a founder silhouette (black turtleneck, jeans) — no face, only a shape
const Founder: React.FC<{ x: number; y: number; s?: number; lean?: number; o?: number; arm?: number }> = ({ x, y, s = 1, lean = 0, o = 1, arm = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`} opacity={o}>
    <path d="M-30 0 L-24 -170 L24 -170 L30 0 L10 0 L4 -110 L-4 -110 L-10 0 Z" fill="#3A4A6A" />
    <path d="M-50 -160 Q-56 -290 -30 -310 L30 -310 Q56 -290 50 -160 Z" fill="#101014" />
    <path d={`M44 -290 Q${90 + 20 * arm} ${-250 - 60 * arm} ${110 + 30 * arm} ${-220 - 40 * arm}`} stroke="#101014" strokeWidth={26} strokeLinecap="round" fill="none" />
    <circle cx={0} cy={-350} r={36} fill="#101014" /><rect x={-14} y={-320} width={28} height={16} fill="#101014" />
  </g>
)

const Apple85: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.kept - 6, BC = q.ninetyseven - 6, CD = q.rescue - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = on(f, CD - 8, 10)
  // # A: tug of war, then he lets go and walks out
  const tug = Math.sin(f / 6) * 10 * (1 - on(f, q.left, 6))
  const letGo = on(f, q.board, 6), out = span(f, q.board, q.board + 50)
  const pull: Beat[] = [[from, 'pull', 'angry'], [q.board + 2, 'oops', 'shocked']]
  const door = Math.max(win(f, q.board, q.board + 60, 10), D > 0.5 ? win(f, q.brought - 10, q.back + 30, 10) : 0)
  // # B: conveyor + dimming bulb
  const dim = on(f, q.lost66, 30)
  // # C: the bin drains, the calendar flips
  const drain = span(f, q.lost67, q.billion + 10), days = Math.round(lerp(365, 90, span(f, q.ninety - 20, q.days)))
  // # D: he returns, bulb blazes, profit pile
  const back = span(f, q.brought, q.back + 10), pile = span(f, q.profit, q.million + 10)
  return (
    <g>
      <Office85 f={f} door={door} />
      {/* # A) the power struggle */}
      {A > 0.001 && <g opacity={A}>
        {[0, 1, 2].map((k) => <Person key={k} f={f} who={['buyer', 'investor', 'buyer'][k]} beats={pull} x={300 + k * 150 + tug} y={1000} s={0.8} />)}
        <path d={`M${560 + tug} 840 L${lerp(900 + tug, 1000, letGo)} ${lerp(840, 980, letGo)}`} stroke="#C9A060" strokeWidth={12} strokeLinecap="round" />
        <Founder x={lerp(1000 + tug, 1740, out)} y={1000} s={0.95} lean={-10 * (1 - letGo)} o={1 - on(f, q.board + 46, 8)} />
        <g opacity={on(f, q.eightyfive, 8)}><Label x={760} y={300} text="1985" size={80} font="Bebas Neue" color={BROWN} /></g>
        <g opacity={on(f, q.board, 8) * (1 - out)}><Label x={420} y={1056} text="THE BOARD" size={36} font="Bebas Neue" color={BROWN} /></g>
      </g>}
      {/* # B) computers keep coming; the idea bulb dims */}
      {B > 0.001 && <g opacity={B}>
        <rect x={60} y={840} width={900} height={36} rx={18} fill="#6A6A6A" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={90 + k * 76} cy={858} r={10} fill="#4A4A4A" />)}
        {[0, 1, 2, 3].map((k) => { const t = (f / 90 + k / 4) % 1; return <Mac key={k} x={lerp(100, 920, t)} y={840} s={0.9} /> })}
        <g opacity={on(f, q.computers, 8)}><Label x={510} y={940} text="STILL SELLING COMPUTERS" size={40} font="Bebas Neue" color={BROWN} /></g>
        <g transform="translate(1400 760)">
          <rect x={-180} y={-150} width={360} height={26} rx={6} fill={BROWN} stroke={INK} strokeWidth={5} /><rect x={-160} y={-124} width={20} height={124} fill="#6A4424" /><rect x={140} y={-124} width={20} height={124} fill="#6A4424" />
          <path d="M-60 -150 L-60 -280 Q0 -300 60 -280 L60 -150 Z" fill="#5A3A24" stroke={INK} strokeWidth={5} />
          <g transform="translate(0 -440)"><path d="M0 -120 L0 -60" stroke={INK} strokeWidth={4} />
            <circle r={60} fill={GOLD} opacity={1 - 0.8 * dim} stroke={INK} strokeWidth={5} /><circle r={120} fill={GOLD} opacity={0.25 * (1 - dim)} /><rect x={-24} y={56} width={48} height={30} rx={6} fill="#8A8A8A" stroke={INK} strokeWidth={4} /></g>
          <g opacity={on(f, q.next, 8)}><Label x={-270} y={-430} text="NEXT BIG PRODUCT?" size={40} font="Bebas Neue" color={RED} /></g>
        </g>
      </g>}
      {/* # C) 1997: −$1 billion, 90 days */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform="translate(620 980)">
          <path d="M-220 0 L-240 -360 L240 -360 L220 0 Z" fill="#B8C0C8" stroke={INK} strokeWidth={6} />
          <rect x={-226} y={-340 * (1 - drain) - 10} width={452} height={340 * (1 - drain)} fill={GOLD} opacity={0.95} />
          {Array.from({ length: 5 }, (_, k) => (1 - drain) * 5 > k ? <ellipse key={k} cx={-120 + k * 60} cy={-340 * (1 - drain) - 6} rx={40} ry={12} fill={GOLDD} /> : null)}
          {drain > 0 && Array.from({ length: 4 }, (_, k) => { const t = ((f + k * 8) % 32) / 32; return drain < 1 ? <ellipse key={k} cx={0} cy={20 + t * 80} rx={18} ry={8} fill={GOLD} opacity={1 - t} /> : null })}
          <g opacity={on(f, q.billion, 8)} transform={`translate(0 -440) scale(${pop(f, q.billion)})`}><rect x={-190} y={-50} width={380} height={86} rx={14} fill={WHITE} stroke={RED} strokeWidth={6} /><text y={14} textAnchor="middle" fill={RED} style={TXT(60)}>−$1 BILLION</text></g>
        </g>
        <g opacity={on(f, q.ninetyseven, 8)}><Label x={620} y={1060} text="1997, IN ONE YEAR" size={40} font="Bebas Neue" color={BROWN} /></g>
        <g opacity={on(f, q.ninety - 20, 8)} transform="translate(1340 640)">
          <rect x={-150} y={-170} width={300} height={300} rx={14} fill={WHITE} stroke={INK} strokeWidth={6} /><rect x={-150} y={-170} width={300} height={70} rx={14} fill={RED} />
          <text y={-118} textAnchor="middle" fill={WHITE} style={TXT(46)}>DAYS OF CASH LEFT</text>
          <text y={60} textAnchor="middle" fill={days <= 90 ? RED : INK} style={TXT(150)}>{days}</text>
        </g>
      </g>}
      {/* # D) he comes back; the bulb blazes; +$309M */}
      {D > 0.001 && <g opacity={D}>
        <Founder x={lerp(1740, 1300, back)} y={1000} s={0.95} o={on(f, q.brought - 4, 8)} arm={on(f, q.profit, 10)} />
        <g transform="translate(1300 330)" opacity={on(f, q.back, 10)}><circle r={70} fill={GOLD} stroke={INK} strokeWidth={5} /><circle r={150} fill={GOLD} opacity={0.3} /><rect x={-26} y={66} width={52} height={32} rx={6} fill="#8A8A8A" stroke={INK} strokeWidth={4} /></g>
        <g transform="translate(620 1000)">
          {Array.from({ length: Math.round(14 * pile) }, (_, k) => <g key={k}><ellipse cx={(k % 3 - 1) * 90} cy={-Math.floor(k / 3) * 28} rx={80} ry={20} fill={GOLDD} stroke={INK} strokeWidth={3} /><ellipse cx={(k % 3 - 1) * 90} cy={-Math.floor(k / 3) * 28 - 6} rx={80} ry={20} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
          <g opacity={on(f, q.million, 8)} transform={`translate(0 -260) scale(${pop(f, q.million)})`}><rect x={-230} y={-50} width={460} height={86} rx={14} fill={WHITE} stroke={GREEN} strokeWidth={6} /><text y={14} textAnchor="middle" fill="#2E9E6A" style={TXT(56)}>+$309 MILLION PROFIT</text></g>
        </g>
        <AppleFruit x={960} y={600} s={0.5} rot={1 - on(f, q.profit, 30)} />
        <g opacity={on(f, q.year68, 8)} transform={`translate(1000 300) scale(${pop(f, q.later68)})`}><rect x={-80} y={-50} width={160} height={100} rx={10} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-80} y={-50} width={160} height={30} rx={10} fill={RED} /><text y={38} textAnchor="middle" fill={INK} style={TXT(50)}>1998</text></g>
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'APPLE, 1985: THE FOUNDER LEAVES', WHITE, 86], [q.kept, 'NO ONE PICKING THE NEXT HIT', WHITE, 88], [q.ninetyseven, '1997: 90 DAYS FROM BROKE', RED, 92],
        [q.rescue, 'THE FOUNDER COMES BACK', GREEN, 92]]} />
    </g>
  )
}

export const JX_APPLE85 = makePiece('jx-apple85', 'Two Apples (1), in a warm beige 1985 office with an orange-brown stripe, a wall clock, wood floor and a door: three board members pull a tug-of-war rope against a founder silhouette in a black turtleneck (1985, THE BOARD) until he lets go and walks out the door; beige boxy computers keep rolling along a conveyor (STILL SELLING COMPUTERS) while a light bulb over an empty desk dims (NEXT BIG PRODUCT?); a gold money bin drains (−$1 BILLION, 1997, IN ONE YEAR) as a DAYS OF CASH LEFT calendar counts down to 90; the founder silhouette walks back in, a bulb blazes, a pile of gold coins rises (+$309 MILLION PROFIT) and a shrivelled apple turns red again.', {
  mood: 'light', Component: Apple85, beats: Object.values(K),
  sfx: [['s65:board', 'thump', 0.2], ['s66:lost', 'whoosh', 0.14], ['s67:billion', 'thud', 0.22], ['s67:ninety', 'tick', 0.2], ['s68:back', 'chime', 0.2], ['s68:million', 'cash', 0.22]] })
