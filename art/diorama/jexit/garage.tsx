// ---------------------------------------------------------------- s52–s56: what leaves (1) — THE DRIVER, A NIGHT RACE GARAGE.
// A pit garage at night: concrete floor with painted lines, tool walls, strip lights, the open shutter onto a lit track.
// A) The green-black Nvidia race car sits with its driver's seat empty; out on the track a signpost points three
//    ways — the driver is the one who picks.
// B) A sepia memory card unfolds on the garage wall: 2006 — Jensen (approved caricature) beside a tiny CUDA sprout
//    in a pot. The sprout grows into a huge tree whose leaves are gold coins: TRILLIONS (that early choice).
// C) The next big bet: three mystery crates with ? marks appear on the bench; a shadowy figure with a ? for a head
//    reaches for one — someone else must choose.
// D) A silhouette walks out of the garage, but a rope runs from his hand to a giant $140B bag of Nvidia shares
//    strapped into the car's passenger seat: his fortune rides on whoever drives next. He looks back.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, win } from '../aimoney/common'
import { Famous } from '../../covers/v2/famous'
import { Chip, GOLD, GOLDD, GREEN, GREEND, INK, RED, WHITE, CREAM, Presenter, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  leaves: 's52:leaves', driver: 's52:driver', decides: 's52:decides', goes: 's52:goes', next52: 's52:next',
  under: 's53:under', launched: 's53:launched', cuda: 's53:cuda', six: 's53:six', long: 's53:long', ai53: 's53:ai', business: 's53:business',
  choice: 's54:choice', early: 's54:early', reason: 's54:reason', worth: 's54:worth', trillions: 's54:trillions', today: 's54:today',
  bet: 's55:bet', whatever: 's55:whatever', spotted: 's55:spotted', someone: 's55:someone', else55: 's55:else', turns: 's55:turns', now55: 's55:now',
  walking: 's56:walking', outcome: 's56:outcome', shares: 's56:shares', forty: 's56:forty', fortune: 's56:fortune', rides: 's56:rides', replaces: 's56:replaces',
}
type Key = keyof typeof K

// # the garage: tool wall, strip lights, open shutter to the track, floor lines
const Garage: React.FC<{ f: number; tools?: number }> = ({ f, tools = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#20242C" />
    <rect x={0} y={0} width={1920} height={140} fill="#16191F" />
    {[300, 960, 1620].map((x) => <g key={x}><rect x={x - 180} y={150} width={360} height={14} rx={6} fill="#EAF2FF" /><path d={`M${x - 220} 164 L${x + 220} 164 L${x + 340} 760 L${x - 340} 760 Z`} fill="#EAF2FF" opacity={0.04} /></g>)}
    {/* # the open shutter onto the night track */}
    <rect x={1240} y={230} width={600} height={480} fill="#0A0E18" stroke="#3A404C" strokeWidth={10} />
    <rect x={1240} y={540} width={600} height={170} fill="#2A2E38" />
    <path d="M1240 620 L1840 600" stroke={WHITE} strokeWidth={6} strokeDasharray="30 20" opacity={0.6} />
    {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={1270 + k * 62} cy={300 + (k % 3) * 20} r={5} fill={GOLD} opacity={0.6 + 0.4 * Math.sin(f / 10 + k)} />)}
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={1240} y={230 + k * 18} width={600} height={10} fill="#4A505C" />)}
    {/* # tool wall pegboard */}
    <g opacity={tools}><rect x={80} y={230} width={520} height={330} rx={10} fill="#2E343E" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 13 }, (_, k) => <circle key={`${r}-${k}`} cx={110 + k * 38} cy={260 + r * 38} r={4} fill="#1A1E24" />))}
    {[[160, 300, 'w'], [260, 320, 'h'], [380, 300, 'w'], [500, 330, 's']].map(([x, y, t], k) => <g key={k}>{t === 'w' ? <path d={`M${x} ${y} L${x} ${(y as number) + 140} M${(x as number) - 20} ${y} L${(x as number) + 20} ${y}`} stroke="#C9C9D0" strokeWidth={10} strokeLinecap="round" /> : t === 'h' ? <g><rect x={(x as number) - 8} y={y as number} width={16} height={130} fill="#8A5A3A" /><rect x={(x as number) - 40} y={(y as number) - 10} width={80} height={40} rx={6} fill="#6A6A74" /></g> : <circle cx={x as number} cy={(y as number) + 60} r={50} fill="none" stroke={RED} strokeWidth={14} />}</g>)}</g>
    <path d="M0 760 L1920 760 L1920 1080 L0 1080 Z" fill="#3A3E48" />
    <rect x={0} y={756} width={1920} height={8} fill="#5A606C" />
    <path d="M200 1080 L520 760 M1720 1080 L1400 760" stroke={GOLD} strokeWidth={10} opacity={0.6} />
  </g>
)

// # the Nvidia race car (side view); seat shows the empty seat; bag 0..1 straps the $140B bag in the passenger seat
const RaceCar: React.FC<{ x: number; y: number; f: number; seat: number; bag: number }> = ({ x, y, f, seat, bag }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={20} rx={460} ry={30} fill="#000" opacity={0.4} />
    <path d="M-440 0 L-420 -80 Q-300 -120 -160 -120 L-80 -190 L160 -190 L240 -120 Q400 -110 440 -60 L450 0 Z" fill="#14181C" stroke={INK} strokeWidth={6} />
    <path d="M-420 -60 L440 -40" stroke={GREEN} strokeWidth={14} />
    <path d="M-60 -180 L140 -180 L200 -124 L-110 -124 Z" fill="#3A4A5A" stroke={INK} strokeWidth={4} />
    {/* # driver's seat (empty) */}
    <g opacity={seat}><path d="M10 -124 Q0 -200 20 -236 Q50 -250 70 -226 L66 -124 Z" fill="#7A2A2A" stroke={INK} strokeWidth={5} /><rect x={24} y={-250} width={40} height={26} rx={10} fill="#7A2A2A" stroke={INK} strokeWidth={4} /><circle cx={-50} cy={-178} r={36} fill="none" stroke="#C9C9D0" strokeWidth={10} /><path d="M-50 -178 L-20 -140" stroke="#C9C9D0" strokeWidth={8} /><ellipse cx={10} cy={-120} rx={90} ry={16} fill={GOLD} opacity={0.3 + 0.1 * Math.sin(f / 8)} /></g>
    {/* # the $140B bag in the passenger seat */}
    {bag > 0 && <g opacity={bag} transform={`translate(150 ${-170 - 6 * Math.sin(f / 10)}) scale(${pop(bag * 20, 0, 12)})`}>
      <path d="M-90 40 Q-120 -60 -40 -110 L-26 -140 L26 -140 L40 -110 Q120 -60 90 40 Z" fill="#C9A060" stroke={INK} strokeWidth={6} />
      <rect x={-86} y={-60} width={172} height={64} rx={10} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-16} textAnchor="middle" fill={GREEND} style={TXT(48)}>$140B</text>
      <path d="M-100 0 L100 -20" stroke="#2A2A2A" strokeWidth={10} />
    </g>}
    {[-280, 300].map((wx) => <g key={wx} transform={`rotate(${f * 4} ${wx} 0)`}><circle cx={wx} cy={0} r={74} fill="#0A0A0C" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={0} r={34} fill="#5A606C" /><path d={`M${wx - 30} 0 L${wx + 30} 0`} stroke={GREEN} strokeWidth={6} /></g>)}
    <text x={-260} y={-82} fill={GREEN} style={TXT(44, 4)}>NVIDIA</text>
  </g>
)

const Garage1: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.under - 6, CD = q.walking - 6
  const BC = q.bet - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = on(f, CD - 8, 10)
  // # A: the signpost on the track
  const arrows = [0, 1, 2].map((k) => on(f, q.decides + k * 4, 8))
  // # B: the memory card, the sprout → tree
  const card = on(f, q.under, 14), grow = span(f, q.choice, q.trillions + 10)
  // # C: mystery crates
  const crates = [0, 1, 2].map((k) => on(f, (k === 2 ? q.turns : q.bet + k * 4), 8)), reach = on(f, q.someone, 14)
  // # D: walking away on a rope
  const walk = span(f, q.walking, q.outcome + 20), bag = on(f, q.shares, 10), look = on(f, q.replaces, 10)
  const px = lerp(980, 1500, walk)
  return (
    <g>
      <Garage f={f} tools={1 - B} />
      <RaceCar x={720} y={900} f={f} seat={1} bag={D > 0.5 ? bag : 0} />
      {/* # A) the empty seat; three ways out on the track */}
      {A > 0.001 && <g opacity={A}>
        <g transform="translate(1540 600)"><rect x={-8} y={-160} width={16} height={260} fill="#C9C9D0" />
          {[['LEFT?', -1, -120], ['AHEAD?', 0, -60], ['RIGHT?', 1, 0]].map(([t, d, y], k) => <g key={k} opacity={arrows[k]} transform={`translate(0 ${y})`}><path d={(d as number) < 0 ? 'M0 -24 L-150 -24 L-180 0 L-150 24 L0 24 Z' : 'M0 -24 L150 -24 L180 0 L150 24 L0 24 Z'} fill={[GOLD, GREEN, RED][k]} stroke={INK} strokeWidth={4} /><text x={(d as number) < 0 ? -84 : 84} y={14} textAnchor="middle" fill={INK} style={TXT(36)}>{t as string}</text></g>)}
        </g>
        <g opacity={on(f, q.driver, 8)}><Label x={730} y={640} text="THE DRIVER’S SEAT" size={40} font="Bebas Neue" color={GOLD} /></g>
      </g>}
      {/* # B) the 2006 memory and the tree of trillions */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(340 400) scale(${lerp(0.6, 1, card)})`} opacity={card}>
          <rect x={-230} y={-200} width={460} height={380} rx={10} fill="#E8D2A6" stroke={INK} strokeWidth={6} />
          <rect x={-210} y={-180} width={420} height={300} fill="#C9A878" />
          <defs><clipPath id="jxg-photo"><rect x={-210} y={-180} width={420} height={300} /></clipPath></defs>
          <g clipPath="url(#jxg-photo)"><g transform="translate(-60 130) scale(0.5)"><Famous who="jensen" mood="smiling" x={0} y={0} /></g></g>
          <g transform="translate(110 100)"><path d="M-40 0 L-30 -60 L30 -60 L40 0 Z" fill="#A8603A" stroke={INK} strokeWidth={4} /><path d="M0 -60 Q-6 -100 0 -120" stroke={GREEND} strokeWidth={6} fill="none" /><ellipse cx={-14} cy={-110} rx={18} ry={9} fill={GREEN} stroke={INK} strokeWidth={3} /><ellipse cx={14} cy={-118} rx={18} ry={9} fill={GREEN} stroke={INK} strokeWidth={3} />
            <text x={0} y={-30} textAnchor="middle" fill={WHITE} style={TXT(28)}>CUDA</text></g>
          <text x={0} y={160} textAnchor="middle" fill={INK} style={TXT(48, 3)}>2006</text>
        </g>
        {/* # the tree grows on the garage floor at right of the car */}
        <g transform="translate(1540 900) scale(1.15)">
          <path d={`M-30 0 Q-20 ${-200 * grow} 0 ${-330 * grow} Q20 ${-200 * grow} 30 0 Z`} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 18 }, (_, k) => { const a = (k / 18) * Math.PI * 2, r = 70 + (k % 3) * 60
            return <g key={k} opacity={on(grow * 60, 20 + k * 2, 6)} transform={`translate(${Math.cos(a) * r * grow * 1.3} ${-360 * grow + Math.sin(a) * r * grow * 0.8})`}><circle r={26} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={GOLDD} style={TXT(28)}>$</text></g> })}
          <g opacity={on(f, q.trillions, 8)} transform="translate(0 50)"><rect x={-150} y={-36} width={300} height={66} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" fill={GOLDD} style={TXT(50, 3)}>TRILLIONS</text></g>
        </g>
      </g>}
      {/* # C) the next bet: mystery crates; someone else must pick */}
      {Cc > 0.001 && <g opacity={Cc}>
        <rect x={1260} y={760} width={560} height={30} rx={8} fill="#6A6A74" stroke={INK} strokeWidth={5} />
        <rect x={1290} y={790} width={20} height={200} fill="#4A4A54" /><rect x={1770} y={790} width={20} height={200} fill="#4A4A54" />
        {crates.map((o, k) => <g key={k} opacity={o} transform={`translate(${1360 + k * 180} ${760 - 4 * pop(f, q.bet + k * 4)})`}><rect x={-70} y={-130} width={140} height={130} rx={8} fill="#C9A060" stroke={INK} strokeWidth={5} /><path d="M-70 -65 L70 -65" stroke="#8A6A3A" strokeWidth={5} /><text y={-40} textAnchor="middle" fill={INK} style={TXT(80)}>?</text></g>)}
        <g opacity={on(f, q.now55, 8)} transform={`translate(${lerp(1900, 1700, reach)} 760)`}>
          <path d="M-40 260 L-36 60 L36 60 L40 260 Z" fill="#0A0A10" /><path d="M-36 70 Q-90 0 -120 -40" stroke="#0A0A10" strokeWidth={28} strokeLinecap="round" fill="none" />
          <circle cx={0} cy={20} r={44} fill="#0A0A10" /><text x={0} y={42} textAnchor="middle" fill={GOLD} style={TXT(70)}>?</text>
        </g>
        <g opacity={on(f, q.someone, 8)}><Label x={1540} y={1040} text="SOMEONE ELSE PICKS NOW" size={36} font="Bebas Neue" color={GOLD} /></g>
      </g>}
      {/* # D) he walks away, roped to his $140B */}
      {D > 0.001 && <g opacity={D}>
        <path d={`M870 ${730 - 6 * Math.sin(f / 10)} Q${(870 + px) / 2} ${820 + 40 * (1 - walk)} ${px + 70} 690`} stroke="#C9A060" strokeWidth={8} fill="none" opacity={bag} />
        <g transform={`translate(${px} 980) scale(${look > 0.5 ? -1 : 1} 1) translate(${-px} -980)`}><Presenter f={f} x={px} y={980} s={0.95} raise={0} /></g>
        <g opacity={on(f, q.fortune, 8)}><Label x={870} y={560} text="HIS NVIDIA SHARES" size={38} font="Bebas Neue" color={GREEN} /></g>
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'WHAT LEAVES: THE DRIVER', WHITE, 96], [q.under, '2006: A BET ON CUDA', GOLD, 96], [q.trillions, 'IT GREW INTO TRILLIONS', GOLD, 92],
        [q.bet, 'THE NEXT BET: SOMEONE ELSE’S', WHITE, 88], [q.walking, 'BUT HE’S STILL TIED IN', WHITE, 96], [q.forty, '$140B IN NVIDIA SHARES', GREEN, 92]]} />
    </g>
  )
}

export const JX_GARAGE = makePiece('jx-garage', 'What leaves (1), the driver, in a night race garage with strip lights, a pegboard tool wall and an open shutter onto a lit track: the green-black NVIDIA race car sits with its driver\'s seat empty and spotlit (THE DRIVER\'S SEAT) while a signpost on the track lights three ways (LEFT? AHEAD? RIGHT?); a sepia 2006 memory card unfolds with Jensen (approved caricature) beside a tiny CUDA sprout in a pot, and a tree grows on the garage floor with gold-coin leaves (TRILLIONS); three mystery crates with ? appear on a bench and a shadowy figure with a ? for a head reaches for one (SOMEONE ELSE PICKS NOW); a silhouette walks out holding a rope tied to a giant $140B bag strapped into the car\'s passenger seat (HIS NVIDIA SHARES) and looks back.', {
  mood: 'dark', Component: Garage1, beats: Object.values(K),
  sfx: [['s52:decides', 'click', 0.15], ['s53:six', 'swish', 0.18], ['s54:trillions', 'chime', 0.2], ['s55:bet', 'pop', 0.18], ['s56:forty', 'cash', 0.22], ['s56:replaces', 'thump', 0.15]] })
