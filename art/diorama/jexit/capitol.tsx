// ---------------------------------------------------------------- s57–s64: what leaves (2) — WASHINGTON + THE GIANTS.
// A grand hearing chamber: walnut panelling, a curved raised dais, marble columns, a tall window onto a white dome,
// navy carpet. (Formal and cool, unlike every other scene.)
// A) The face at the table: a round negotiating table, every seat taken but Nvidia's, which sits empty under a lamp.
//    A crate of chips on a ramp is stopped by a giant RULES book barrier, and a forecast card reads CHINA $0.
// B) Congress: lawmakers lean over the dais firing question marks; Jensen (approved caricature) sits at the witness
//    table behind a microphone, worried.
// C) The third risk: a crack runs across the floor. Two giant customers stride in and carry off two huge slices of
//    Nvidia's sales pie (together more than a third: 36%), then hammer out their OWN CHIP on an anvil, sparks flying.
// D) A golden rope ties the giants to Nvidia's chip post; it goes slack, and red rival figures peek through the
//    opening doors. The car rolls out with its empty seat and an apple rolls in — back to Apple.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, win, type Beat } from '../aimoney/common'
import { Famous } from '../../covers/v2/famous'
import { AppleFruit, Chip, GOLD, GOLDD, GREEN, INK, RED, WHITE, CREAM, TXT } from './kit'
import { SignPanel } from './props'

const K = {
  second57: 's57:second', leaves57: 's57:leaves', face: 's57:face', table: 's57:table',
  selling: 's58:selling', china: 's58:china', rules: 's58:rules', washington: 's58:washington', forecast: "s58:nvidia's", zero: 's58:zero', sales: 's58:sales',
  instead: 's59:instead', case59: "s59:nvidia's", government: 's59:government', answer: 's59:answer', lawmakers: 's59:lawmakers', questions: 's59:questions', congress: 's59:congress',
  third: 's60:third', risk: 's60:risk', bigger60: 's60:bigger',
  two61: 's61:two', customers61: 's61:customers', bought: 's61:bought', third61: 's61:third', sold61: 's61:sold',
  report: 's62:report', warns: 's62:warns', build: 's62:build', own: 's62:own', chips62: 's62:chips', replace: 's62:replace',
  strong: 's63:strong', trusted: 's63:trusted', close: 's63:close', without: 's63:without', rivals: 's63:rivals', opening: 's63:opening', keep: 's63:keep', giant63: 's63:giant',
  engine: 's64:engine', driver: 's64:driver', leaves64: 's64:leaves', apple: 's64:apple',
}
type Key = keyof typeof K

const WALNUT = '#5A3420', WALNUT2 = '#7A4A2C', NAVYC = '#1A2A4A', MARBLE = '#E8E4DA'

// # the chamber: panelled walls, columns, tall window with a dome, carpet
const Chamber: React.FC<{ f: number; crack: number; doors: number }> = ({ f, crack, doors }) => (
  <g>
    <rect width={1920} height={1080} fill={WALNUT} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={20 + k * 160} y={200} width={130} height={420} rx={6} fill="none" stroke={WALNUT2} strokeWidth={6} />)}
    {[180, 1740].map((x) => <g key={x}><rect x={x - 50} y={140} width={100} height={640} fill={MARBLE} stroke={INK} strokeWidth={5} />{[-24, 0, 24].map((d) => <path key={d} d={`M${x + d} 150 L${x + d} 770`} stroke="#C9C2B2" strokeWidth={4} />)}<rect x={x - 66} y={130} width={132} height={24} fill="#D6CFC0" stroke={INK} strokeWidth={4} /></g>)}
    {/* # the tall window with the dome outside */}
    <defs><clipPath id="jxw-win"><path d="M820 600 L820 300 A140 140 0 0 1 1100 300 L1100 600 Z" /></clipPath></defs>
    <path d="M820 600 L820 300 A140 140 0 0 1 1100 300 L1100 600 Z" fill="#9CC8E8" />
    <g clipPath="url(#jxw-win)"><path d="M880 600 L880 480 Q960 360 1040 480 L1040 600 Z" fill={WHITE} stroke="#B8C0C8" strokeWidth={4} /><rect x={950} y={340} width={20} height={60} fill={WHITE} /><rect x={860} y={560} width={200} height={40} fill={WHITE} /></g>
    <path d="M820 600 L820 300 A140 140 0 0 1 1100 300 L1100 600 Z" fill="none" stroke={GOLDD} strokeWidth={12} />
    {/* # the doors at the sides (open 0..1 shows a red-lit gap) */}
    {[420, 1500].map((x, k) => <g key={x}><rect x={x - 80} y={400} width={160} height={380} fill={doors > 0 ? '#5A0A14' : '#3A2014'} /><rect x={x - 80 + (k ? 1 : -1) * 0} y={400} width={160 - 120 * doors} height={380} fill={WALNUT2} stroke={INK} strokeWidth={5} transform={k ? `translate(${120 * doors} 0)` : ''} /></g>)}
    <path d="M0 780 L1920 780 L1920 1080 L0 1080 Z" fill={NAVYC} />
    <rect x={0} y={776} width={1920} height={8} fill={GOLDD} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 260} 800 L${k * 260 + 130} 1080`} stroke="#22345A" strokeWidth={4} />)}
    {crack > 0 && <path d={`M960 1080 L${960 - 80 * crack} ${1000 - 60 * crack} L${960 + 40 * crack} ${940 - 60 * crack} L${960 - 120 * crack} ${880 - 60 * crack} L${960 + 60 * crack} ${800}`} stroke={RED} strokeWidth={8} fill="none" opacity={crack} />}
  </g>
)

const Capitol: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.instead - 6, BC = q.third - 6, CD = q.strong - 6
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = on(f, CD - 8, 10)
  // # A
  const seats = [0, 1, 2, 3, 4]
  const block = on(f, q.rules, 12)
  // # B: questions
  const lw: Beat[] = [[AB, 'point', 'angry'], [q.questions, 'explain', 'thinking']]
  // # C: giants carry slices, then hammer chips
  const g1x = lerp(-300, 640, on(f, q.two61, 30)), g2x = lerp(2220, 1280, on(f, q.two61, 30))
  const slice = on(f, q.bought, 20), forge = on(f, q.build, 10)
  const giantA: Beat[] = [[BC, 'walkA', 'smug', 'walkB', 12], [q.bought, 'carry', 'smug'], [q.build, 'weighA', 'smug', 'weighB', 8]]
  const giantB: Beat[] = [[BC, 'walkA', 'smug', 'walkB', 12], [q.bought, 'carry', 'smug'], [q.build, 'weighB', 'smug', 'weighA', 8]]
  // # D: rope slack, rivals peek, car out, apple in
  const slack = on(f, q.without, 16), peek = on(f, q.rivals, 12)
  const carX = lerp(700, 2400, span(f, q.driver, q.apple + 10)), appleX = lerp(-200, 960, on(f, q.apple, 24))
  return (
    <g>
      <Chamber f={f} crack={Cc > 0.5 ? on(f, q.third, 20) : 0} doors={D > 0.5 ? peek : 0} />
      {/* # A) the empty seat at the table; the rules barrier; China $0 */}
      {A > 0.001 && <g opacity={A}>
        <ellipse cx={960} cy={900} rx={420} ry={90} fill={WALNUT2} stroke={INK} strokeWidth={6} />
        <ellipse cx={960} cy={890} rx={400} ry={78} fill="#8A5A34" />
        {seats.map((k) => { const a = Math.PI * (0.15 + k * 0.175), x = 960 + Math.cos(a) * 460, y = 880 - Math.sin(a) * 70, empty = k === 2
          return <g key={k}>
            <rect x={x - 40} y={y - 120} width={80} height={110} rx={16} fill={empty ? '#2A2A32' : '#3A2A20'} stroke={INK} strokeWidth={4} />
            {!empty && <g><circle cx={x} cy={y - 140} r={24} fill="#1F2B4A" stroke={INK} strokeWidth={3} /><path d={`M${x - 34} ${y - 40} Q${x} ${y - 130} ${x + 34} ${y - 40} Z`} fill={['#3A4E9A', '#8C96A3', '#22306E', '#646E7B', '#3A4E9A'][k]} /></g>}
            {empty && <g opacity={on(f, q.face, 10)}><ellipse cx={x} cy={y - 10} rx={90} ry={22} fill={GOLD} opacity={0.3} /><rect x={x - 70} y={y + 6} width={140} height={36} rx={6} fill={GOLD} stroke={INK} strokeWidth={3} /><text x={x} y={y + 34} textAnchor="middle" fill={INK} style={TXT(30)}>NVIDIA</text></g>}
          </g> })}
        <g opacity={on(f, q.selling, 10)} transform="translate(0 0)">
          <path d="M120 780 L480 700" stroke="#6A6A74" strokeWidth={20} />
          <g transform={`translate(${lerp(140, 330, on(f, q.china, 16))} ${lerp(760, 718, on(f, q.china, 16))}) rotate(-12)`}><rect x={-50} y={-70} width={100} height={70} rx={6} fill="#C9A060" stroke={INK} strokeWidth={4} /><g transform="translate(0 -35) scale(0.22)"><Chip x={0} y={0} glow={1} /></g></g>
          <g transform={`translate(470 ${lerp(500, 660, block)})`} opacity={block}><rect x={-60} y={-110} width={120} height={160} rx={8} fill="#8E1B36" stroke={INK} strokeWidth={5} /><rect x={50} y={-104} width={14} height={148} fill={CREAM} /><text y={-20} textAnchor="middle" fill={GOLD} style={TXT(36)}>RULES</text></g>
          <g opacity={on(f, q.zero, 8)} transform={`translate(1540 640) rotate(4) scale(${pop(f, q.zero)})`}><rect x={-150} y={-90} width={300} height={180} rx={10} fill={WHITE} stroke={INK} strokeWidth={5} /><text y={-40} textAnchor="middle" fill={INK} style={TXT(34)}>NVIDIA FORECAST</text><text y={10} textAnchor="middle" fill={INK} style={TXT(34)}>CHINA DATA CENTRES</text><text y={70} textAnchor="middle" fill={RED} style={TXT(70)}>$0</text></g>
        </g>
      </g>}
      {/* # B) the hearing */}
      {B > 0.001 && <g opacity={B}>
        {[420, 690, 960, 1230, 1500].map((x, k) => <Person key={k} f={f} who={k % 2 ? 'investor' : 'buyer'} beats={lw.map(([a, p, e]) => [a + k * 4, p, e]) as Beat[]} x={x} y={760 - (k === 2 ? 30 : Math.abs(k - 2) === 1 ? 20 : 0)} s={0.5} flip={x > 960} />)}
        <path d="M200 700 Q960 560 1720 700 L1720 780 Q960 640 200 780 Z" fill={WALNUT2} stroke={INK} strokeWidth={6} />

        {[0, 1, 2, 3, 4, 5].map((k) => { const t = ((f - q.answer + k * 12) % 72) / 72
          return f > q.answer ? <text key={k} x={lerp(420 + k * 220, 960, t)} y={lerp(560, 820, t)} fill={GOLD} opacity={Math.sin(Math.PI * t)} textAnchor="middle" style={TXT(70)}>?</text> : null })}
        <defs><clipPath id="jxw-wit"><rect x={600} y={600} width={720} height={340} /></clipPath></defs>
        <g clipPath="url(#jxw-wit)"><g transform={`translate(960 ${lerp(960, 910, on(f, q.answer - 10, 16))}) scale(0.62)`}><Famous who="jensen" mood={f > q.questions ? 'worried' : 'calm'} x={0} y={0} /></g></g>
        <rect x={640} y={930} width={640} height={150} fill={WALNUT2} stroke={INK} strokeWidth={6} />
        <rect x={760} y={960} width={400} height={50} rx={8} fill={WHITE} stroke={INK} strokeWidth={4} /><text x={960} y={998} textAnchor="middle" fill={INK} style={TXT(40, 3)}>WITNESS</text>
        <path d="M800 930 L830 840" stroke="#2A2A30" strokeWidth={8} /><ellipse cx={834} cy={828} rx={16} ry={24} fill="#2A2A30" />
        <g opacity={on(f, q.congress, 8)}><Label x={960} y={540} text="CONGRESS" size={50} font="Bebas Neue" color={GOLD} /></g>
      </g>}
      {/* # C) two giants take more than a third, then forge their own chips */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform="translate(960 880)" opacity={1 - forge}>
          <ellipse cx={0} cy={30} rx={300} ry={60} fill={WHITE} stroke={INK} strokeWidth={5} />
          <path d={`M0 0 L-260 0 A260 70 0 1 0 ${260 * Math.cos(-0.6)} ${70 * Math.sin(-0.6)} Z`} fill="#C98A3A" stroke={INK} strokeWidth={5} opacity={1} />
          <text y={50} textAnchor="middle" fill={WHITE} style={TXT(40)}>NVIDIA SALES</text>
        </g>
        {[[g1x, giantA, 'buyer', -1], [g2x, giantB, 'investor', 1]].map(([x, b, w, sd], k) => <g key={k}>
          <Person f={f} who={w as string} beats={b as Beat[]} x={x as number} y={1040} s={1.25} flip={(sd as number) > 0} />
          {slice > 0 && forge < 0.5 && <g transform={`translate(${(x as number) + (sd as number) * -40} ${lerp(880, 620, slice)})`}><path d="M0 0 L-120 -30 L-100 40 Z" fill="#C98A3A" stroke={INK} strokeWidth={5} /></g>}
        </g>)}
        <g opacity={on(f, q.third61, 8) * (1 - forge)} transform={`translate(960 ${640 - 8 * pop(f, q.third61)})`}><rect x={-160} y={-56} width={320} height={96} rx={16} fill={WHITE} stroke={RED} strokeWidth={6} /><text y={10} textAnchor="middle" fill={RED} style={TXT(60)}>2 BUYERS: 36%</text></g>
        {forge > 0 && <g opacity={forge} transform="translate(960 900)">
          <path d="M-120 0 L120 0 L80 -60 L-80 -60 Z" fill="#3A3A44" stroke={INK} strokeWidth={5} /><rect x={-40} y={0} width={80} height={120} fill="#3A3A44" stroke={INK} strokeWidth={5} />
          <g transform="translate(0 -110) scale(0.55)"><Chip x={0} y={0} glow={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} /></g>
          {Array.from({ length: 6 }, (_, k) => { const t = ((f + k * 7) % 20) / 20; return <circle key={k} cx={Math.cos(k) * 120 * t} cy={-130 - 80 * t} r={5} fill={GOLD} opacity={1 - t} /> })}
          <g opacity={on(f, q.own, 8)}><Label x={0} y={170} text="THEIR OWN CHIPS" size={44} font="Bebas Neue" color={GOLD} /></g>
        </g>}
      </g>}
      {/* # D) the rope goes slack; rivals peek; the car leaves; an apple rolls in */}
      {D > 0.001 && <g opacity={D}>
        <g transform="translate(960 820)"><rect x={-10} y={-260} width={20} height={260} fill={GOLDD} /><g transform="translate(0 -300) scale(0.7)"><Chip x={0} y={0} glow={1 - 0.5 * slack} /></g></g>
        {[-1, 1].map((sd) => <g key={sd}><path d={`M960 560 Q${960 + sd * 220} ${560 + 220 * slack} ${960 + sd * 290} 720`} stroke={GOLD} strokeWidth={10} fill="none" />
          <Person f={f} who={sd < 0 ? 'buyer' : 'investor'} beats={[[CD, 'idle', 'smiling'], [q.keep, 'pull', 'smiling'], [q.giant63, 'handshake', 'smiling'], [q.without, 'idle', 'thinking']]} x={960 + sd * 320} y={1040} s={1.25} flip={sd > 0} /></g>)}
        {[420, 1500].map((x, k) => <g key={x} opacity={peek} transform={`translate(${x + (k ? 50 : -50)} 760)`}><circle cy={-300} r={36} fill={RED} stroke={INK} strokeWidth={4} /><circle cx={-12} cy={-306} r={7} fill={WHITE} /><circle cx={12} cy={-306} r={7} fill={WHITE} /><path d="M-40 0 L-34 -260 L34 -260 L40 0 Z" fill={RED} stroke={INK} strokeWidth={4} /></g>)}
        <g opacity={on(f, q.rivals, 8)}><Label x={420} y={360} text="RIVALS" size={44} font="Bebas Neue" color={RED} /><Label x={1500} y={360} text="RIVALS" size={44} font="Bebas Neue" color={RED} /></g>
        {f > q.driver && <g transform={`translate(${carX} 1010) scale(0.6)`}><path d="M-440 0 L-420 -80 Q-300 -120 -160 -120 L-80 -190 L160 -190 L240 -120 Q400 -110 440 -60 L450 0 Z" fill="#14181C" stroke={INK} strokeWidth={6} /><path d="M-420 -60 L440 -40" stroke={GREEN} strokeWidth={14} />{[-280, 300].map((wx) => <circle key={wx} cx={wx} cy={0} r={74} fill="#0A0A0C" stroke={INK} strokeWidth={6} />)}</g>}
        {f > q.apple - 4 && <g transform={`translate(${appleX} 960) rotate(${appleX / 3})`}><AppleFruit x={0} y={0} s={0.55} /></g>}
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'WHAT LEAVES #2: THE FACE', WHITE, 96], [q.zero, 'CHINA FORECAST: $0', RED, 96], [q.instead, 'NOW HE ANSWERS TO CONGRESS', WHITE, 88],
        [q.third, 'RISK #3 GETS BIGGER', RED, 96], [q.build, 'GIANTS MAKE THEIR OWN CHIPS', WHITE, 88], [q.without, 'NO LEADER, AN OPENING', RED, 92], [q.apple, 'BACK TO APPLE', GOLD, 100]]} />
    </g>
  )
}

export const JX_CAPITOL = makePiece('jx-capitol', 'What leaves (2), in a walnut-panelled Washington hearing chamber with marble columns and a tall window onto a white dome: at a round negotiating table every seat is taken but the spotlit NVIDIA seat; a crate of chips on a ramp is blocked by a red RULES book and a forecast card reads CHINA DATA CENTRES $0; lawmakers lean over a curved dais firing gold question marks at Jensen (approved caricature), worried behind the WITNESS table microphone (CONGRESS); a red crack runs across the floor, two giant customers stride in and carry off two huge slices of the NVIDIA SALES pie (2 BUYERS: 36%) and then forge THEIR OWN CHIPS on an anvil with sparks; a golden rope from Nvidia\'s chip post to the giants goes slack as red RIVALS peek through opening doors; the race car rolls out with its empty seat and an apple rolls in.', {
  mood: 'dark', Component: Capitol, beats: Object.values(K),
  sfx: [['s57:face', 'softpop', 0.15], ['s58:rules', 'thud', 0.22], ['s59:questions', 'tick', 0.15], ['s60:risk', 'crack', 0.22], ['s62:build', 'impact', 0.18], ['s63:rivals', 'whoosh', 0.15], ['s64:apple', 'pop', 0.18]] })
