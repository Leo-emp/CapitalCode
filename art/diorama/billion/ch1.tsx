// ---------------------------------------------------------------- chapter 1: a problem people feel (s12–s27)
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, hand, type Beat } from '../aimoney/common'
import { B, BDefs, BGrain, BIG, Business, Coins, Cross, Hose, Kitchen, Scissors, Shade, Street, Tag, Tick, cues, fadeIn, pop, scene, win } from './kit'
import { CalPage, Crowd, Folk, FlyCoin, Jar, Shop, Tumble, folkLook } from './kit2'

// # a 1990s fax machine (what Sara sold door to door)
const Fax: React.FC<{ x: number; y: number; s?: number; o?: number; f?: number }> = ({ x, y, s = 1, o = 1, f = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-110 0 L-90 -90 H90 L110 0 Z" fill="#E9E4DC" stroke="#B9B1A6" strokeWidth={3} />
    <rect x={-70} y={-130} width={140} height={50} rx={6} fill="#D7D0C5" /><rect x={-50} y={-170 - 6 * Math.sin(f / 8)} width={100} height={70} fill="#FFFFFF" stroke="#D0C8BC" />
    <rect x={30} y={-70} width={50} height={40} rx={4} fill="#3A3550" />{[0, 1, 2].map((k) => <rect key={k} x={-80 + k * 28} y={-60} width={20} height={14} rx={3} fill="#9A9488" />)}
    <path d="M-100 -40 q-40 -10 -40 -50 q0 -40 40 -40" stroke="#3A3550" strokeWidth={8} fill="none" />
  </g>
)
// # a front door with a frame, step and a little lamp (door-to-door selling)
const Door: React.FC<{ x: number; y: number; hue: string; open?: number }> = ({ x, y, hue, open = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-470} width={300} height={470} fill="#F3E1C8" /><rect x={-150} y={-470} width={300} height={470} fill="url(#bb-bricks)" opacity={0.35} />
    <rect x={-100} y={-400} width={200} height={400} fill="#5B3A22" />
    <g transform={`translate(-100 0) scale(${1 - 0.6 * easeOut(open)} 1)`}><rect x={0} y={-400} width={200} height={400} fill={hue} /><rect x={24} y={-370} width={152} height={150} rx={6} fill="#000" opacity={0.08} /><rect x={24} y={-190} width={152} height={150} rx={6} fill="#000" opacity={0.08} /><circle cx={170} cy={-200} r={10} fill={B.gold} /></g>
    <rect x={-130} y={-10} width={260} height={18} fill="#D8C2A6" />
    <circle cx={130} cy={-420} r={18} fill={B.lamp} /><circle cx={130} cy={-420} r={44} fill={B.lamp} opacity={0.2} />
  </g>
)
// # white trousers on a hanger
const Trousers: React.FC<{ x: number; y: number; s?: number; o?: number; sad?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-100 -30 L0 -90 L100 -30" stroke={B.steelD} strokeWidth={8} fill="none" strokeLinejoin="round" /><path d="M0 -90 q0 -30 22 -30" stroke={B.steelD} strokeWidth={8} fill="none" />
    <path d="M-90 -30 H90 L100 320 H20 L0 60 L-20 320 H-100 Z" fill="#FFFFFF" stroke="#DCD4C8" strokeWidth={4} />
    <path d="M-90 -30 H90 V0 H-90 Z" fill="#F1ECE4" /><path d="M0 0 V60" stroke="#DCD4C8" strokeWidth={4} />
  </g>
)
// # a dressing rail with a mirror (Sara's bedroom corner)
const Rail: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shade x={0} y={0} w={760} />
    <rect x={-360} y={-640} width={16} height={640} fill={B.woodD} /><rect x={344} y={-640} width={16} height={640} fill={B.woodD} /><rect x={-370} y={-650} width={740} height={18} rx={9} fill={B.woodL} />
  </g>
)

// ================================================================ bb-door  s12–s15
const KD = {
  fax12: 's12:fax', door12: 's12:door', problem12: 's12:problem', trousers12: 's12:trousers',
  smooth13: 's13:smooth', cut13: 's13:cut', feet13: 's13:feet', pantyhose13: 's13:pantyhose',
  worked14: 's14:worked', guessed14: 's14:guessed', women14: 's14:women', same14: 's14:same', shops14: 's14:shops', fix14: 's14:fix',
  step15: 's15:step', problem15: 's15:problem', feel15: 's15:feel', pay15: 's15:pay',
}
const DoorPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KD)
  const AB = t.smooth13 - 6, BC = t.guessed14 - 6, CD = t.step15 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const saraA: Beat[] = [[0, 'hold', 'smiling'], [t.door12, 'hold', 'smiling'], [t.problem12, 'scratchHead', 'worried'], [t.trousers12, 'point', 'worried']]
  const hA = hand(f, saraA, 520, 1040, 0.92)
  const cutP = span(f, t.cut13 - 2, t.cut13 + 10), fall = span(f, t.feet13, t.feet13 + 24)
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Street f={f} />
        <Door x={1180} y={905} hue={B.cobalt} open={0} />
        <Person f={f} who="investorF" beats={saraA} x={520} y={1040} s={0.92} />
        {f < t.problem12 && <Fax x={hA.x} y={hA.y + 40} s={0.6} f={f} o={on(f, -10, 8)} />}
        <Fax x={820} y={905} s={0.8} f={f} o={on(f, t.problem12, 8)} />
        <Trousers x={1600} y={420} s={1.1} o={on(f, t.trousers12 - 2, 10)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Kitchen f={f} />
        <Rail x={1220} y={905} />
        <Trousers x={1010} y={330} s={1.0} />
        <Hose x={1380} y={330} s={1.0} cut={fall} />
        <Scissors x={1380 + 0} y={330 + 300 + 4} s={0.42} r={0} open={f < t.cut13 ? 0.9 : 0.9 - 0.9 * cutP} o={win(f, t.smooth13, t.feet13 + 20)} />
        <Person f={f} who="investorF" beats={[[0, 'think', 'thinking'], [t.smooth13, 'point', 'thinking'], [t.cut13, 'reachDown', 'thinking'], [t.feet13, 'celebrate', 'smiling'], [t.pantyhose13, 'taDa', 'smiling']]} x={480} y={1040} s={0.92} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        {Array.from({ length: 6 }, (_, k) => <Folk key={k} x={760 + k * 130} y={905 + (k % 2) * 30} s={1.15} {...folkLook(k * 3 + 1)} hue={[B.rose, B.mustard, B.sage, B.cobalt, B.brickL, B.roseD][k]} o={on(f, t.women14 + k * 3, 8) * (1 - on(f, t.shops14 - 4, 8))} wave={k % 2 ? 0 : 0.3} />)}
        <Shop x={1180} y={905} s={1.6} hue={B.rose} empty={1} />
        <g opacity={on(f, t.shops14, 8)}><Cross x={1180} y={720} r={70} p={span(f, t.fix14 - 6, t.fix14 + 8)} /></g>
        <Person f={f} who="investorF" beats={[[0, 'celebrate', 'smiling'], [t.guessed14, 'think', 'thinking'], [t.women14, 'present', 'thinking'], [t.shops14, 'shrug', 'worried']]} x={400} y={1040} s={0.92} />
        <g opacity={1 - on(f, t.shops14 - 4, 8)} transform={`translate(0 ${-4 * Math.sin(f / 8)})`}><Trousers x={1180} y={270} s={0.5} o={on(f, t.same14, 8)} /></g>
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Street f={f} />
        <Business x={1150} y={905} s={1.1} floors={on(f, t.step15, 16)} lit={[on(f, t.feel15, 10)]} f={f} />
        <Person f={f} who="investorF" beats={[[0, 'present', 'smiling'], [t.problem15, 'point', 'smiling'], [t.pay15, 'thumbsUp', 'smiling']]} x={520} y={1040} s={0.92} />
        <Tag x={1150} y={905 - 300} dx={260} dy={-30} text="STEP 1" color={B.ink} ink={B.goldL} size={44} o={on(f, t.step15 + 4, 8)} />
      </g>}
      <Headline f={f} lines={[[t.fax12, 'SELLING FAX MACHINES', B.ink, 96], [t.smooth13, 'SNIP', B.ink, 120], [t.guessed14, 'SAME PROBLEM, NO FIX', B.ink, 100], [t.step15, 'A PROBLEM PEOPLE FEEL', B.ink, 100]]} />
      <BGrain />
    </g>
  )
}
export const BB_DOOR = makePiece('bb-door', 'Sara at a front door holding a fax machine, then white trousers on a hanger; at a dressing rail the scissors close on the pantyhose and the foot falls away as she celebrates; six women appear sharing the same problem and an empty shop window gets a cross; then YOUR BUSINESS grows its first glass floor (step 1) as she points', {
  mood: 'light', Component: DoorPiece, beats: Object.values(KD), sfx: [['s13:cut', 'tick', 0.09], ['s14:fix', 'thud', 0.07], ['s15:step', 'swish', 0.07]] })

// ================================================================ bb-odds  s16–s20 (dusk street of ten shops)
const KO = {
  matters16: 's16:matters', starting16: 's16:starting', easy16: 's16:easy', alive16: 's16:alive', hard16: 's16:hard',
  opened17: 's17:opened', businesses17: 's17:businesses', thirteen17: 's17:thirteen', five17: 's17:five', year17: 's17:year',
  five18: 's18:five', half18: 's18:half', ten18: 's18:ten', three18: 's18:three',
  researchers19: 's19:researchers', failed19: 's19:failed', third19: 's19:third', need19: 's19:need', said19: 's19:said', simply19: 's19:simply', market19: 's19:market',
  built20: 's20:built', enough20: 's20:enough', buy20: 's20:buy',
}
const HUE10 = [B.rose, B.sage, B.mustard, B.cobalt, B.brickL, B.sageD, B.roseD, B.apricotD, B.cobaltD, B.mustardD]
// # which shops close at each stage: after 1 year 2 of 10, after 5 years 5 of 10, after 10 years 7 of 10 (≈1 in 3 open)
const CLOSE1 = [3, 8], CLOSE5 = [0, 6, 9], CLOSE10 = [1, 4]
const OddsPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KO)
  const AB = t.researchers19 - 6
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const shutOf = (k: number) => CLOSE1.includes(k) ? span(f, t.year17 - 4, t.year17 + 10) : CLOSE5.includes(k) ? span(f, t.half18 - 4, t.half18 + 10) : CLOSE10.includes(k) ? span(f, t.three18 - 4, t.three18 + 10) : 0
  const startP = on(f, t.starting16, 14)
  return (
    <g>
      <BDefs dark />
      {A > 0 && <g opacity={A}>
        <Street f={f} dark />
        {Array.from({ length: 10 }, (_, k) => { const x = 140 + k * 182, rise = easeOut(span(f, t.businesses17 + k * 2, t.businesses17 + k * 2 + 12))
          return <g key={k} opacity={f < t.businesses17 ? (k === 4 ? startP : 0) : Math.max(rise, k === 4 ? startP : 0)}><Shop x={x} y={905} s={0.8} hue={HUE10[k]} dark shut={shutOf(k)} f={f} /></g> })}
        {/* # the year sign that changes: 2013 → 1 YEAR → 5 YEARS → 10 YEARS */}
        <g transform="translate(960 300)" opacity={on(f, t.thirteen17 - 2, 8)}>
          <rect x={-150} y={-60} width={300} height={110} rx={18} fill={B.duskD} stroke={B.lamp} strokeWidth={4} />
          <text y={26} textAnchor="middle" fill={B.lamp} style={BIG(74, 3)}>{f < t.year17 ? '2013' : f < t.five18 ? '1 YEAR' : f < t.ten18 ? '5 YEARS' : '10 YEARS'}</text>
        </g>
        <Tag x={960} y={360} dy={60} text={f < t.five18 ? 'ABOUT 1 IN 5 CLOSED' : f < t.ten18 ? 'ABOUT HALF STILL OPEN' : 'ABOUT 1 IN 3 OPEN'} color={B.duskD} ink={B.lamp} size={40} o={on(f, t.five17, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} dark />
        {/* # a closed-down street: three shops; the middle one was full of goods but nobody came */}
        <Shop x={420} y={905} s={1.1} hue={B.rose} dark shut={1} />
        <Shop x={1500} y={905} s={1.1} hue={B.sage} dark shut={1} />
        <g><Shop x={960} y={905} s={1.6} hue={B.mustard} dark shut={span(f, t.buy20 + 4, t.buy20 + 30)} f={f} /></g>
        <Tumble x={lerp(200, 1700, span(f, t.said19, t.buy20 + 40))} y={1000} f={f} o={on(f, t.said19, 8)} />
        <Tag x={960} y={905 - 440} dy={-60} text="NO MARKET NEED" color={B.duskD} ink={B.lamp} size={46} o={on(f, t.need19, 8) * (1 - on(f, t.built20, 8))} />
        <Tag x={960} y={905 - 440} dy={-60} text="ABOUT 1 IN 3 FAILED STARTUPS" color={B.duskD} ink={B.lamp} size={40} o={on(f, t.third19, 8) * (1 - on(f, t.need19, 6))} />
        <g opacity={win(f, t.simply19 - 2, t.built20 + 4)} transform="translate(665 905)"><Shade x={0} y={0} w={180} /><path d="M-70 -100 H70 L56 0 H-56 Z" fill="none" stroke={B.lamp} strokeWidth={8} strokeLinejoin="round" /><path d="M-50 -100 Q0 -180 50 -100" stroke={B.lamp} strokeWidth={8} fill="none" /><Cross x={0} y={-60} r={60} p={span(f, t.market19 - 2, t.market19 + 12)} /></g>
        <Person f={f} who="owner" beats={[[0, 'think', 'worried'], [t.built20, 'present', 'smiling'], [t.enough20, 'shrug', 'worried'], [t.buy20, 'slump', 'worried']]} x={1250} y={1040} s={0.82} />
      </g>}
      <Headline f={f} lines={[[t.starting16, 'STARTING IS EASY', B.lamp, 100], [t.alive16, 'STAYING OPEN IS HARD', B.lamp, 100], [t.researchers19, 'WHY THEY FAILED', B.lamp, 100], [t.built20, 'NOBODY CAME', B.lamp, 110]]} />
      <BGrain />
    </g>
  )
}
export const BB_ODDS = makePiece('bb-odds', 'A navy dusk street: one shop opens, then ten line up as 2013; their metal shutters roll down in turn as the sign changes to 1 year (2 of 10 closed), 5 years (half), 10 years (7 of 10, about 1 in 3 open); then a closed street where a shop full of goods waits, a tumbleweed rolls past (no market need), its owner shrugs and slumps and the shutter comes down', {
  mood: 'dark', Component: OddsPiece, beats: Object.values(KO), sfx: [['s17:year', 'thud', 0.06], ['s18:half', 'thud', 0.06], ['s18:three', 'thud', 0.06]] })

// ================================================================ bb-flip  s21–s23 (problem first, then the fix)
const KF = {
  other21: 's21:other', round21: 's21:round', problem21: 's21:problem', herself21: 's21:herself', built21: 's21:built', fix21: 's21:fix',
  five22: 's22:five', savings22: 's22:savings', two22: 's22:two', years22: 's22:years', product22: 's22:product',
  two23: 's23:two', launched23: 's23:launched', spanx23: 's23:spanx',
}
const FlipPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KF)
  const AB = t.five22 - 6
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  // # A: two arrows — "build first, then hope" (crossed) vs "problem first, then fix" (ticked)
  const flipP = easeInOut(span(f, t.round21, t.round21 + 18))
  const month = Math.floor(lerp(0, 23, span(f, t.two22, t.product22 + 10)))
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Kitchen f={f} />
        {/* # a small worktable: on the left the problem (the pantyhose), on the right the fix (a product box); an arrow swings to point problem → fix */}
        <g transform="translate(1120 905)"><Shade x={0} y={0} w={900} /><rect x={-440} y={-40} width={880} height={40} rx={10} fill={B.woodL} /><rect x={-420} y={0} width={24} height={0} /></g>
        <Hose x={820} y={460} s={0.9} cut={1} o={on(f, t.problem21 - 2, 10)} />
        <g opacity={on(f, t.fix21 - 2, 10)} transform={`translate(1420 865) scale(${pop(f, t.fix21 - 2, 12)})`}>
          <rect x={-120} y={-200} width={240} height={200} rx={14} fill={B.rose} /><rect x={-120} y={-200} width={240} height={50} rx={14} fill={B.roseD} />
          <path d="M-40 -120 C-50 -60 -46 -20 -40 0 M40 -120 C50 -60 46 -20 40 0" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
        </g>
        <g transform={`translate(1120 640) rotate(${lerp(180, 0, flipP)})`} opacity={on(f, t.other21 - 4, 8)}><path d="M-160 0 H130" stroke={B.sageD} strokeWidth={18} strokeLinecap="round" /><path d="M110 -40 L170 0 L110 40" stroke={B.sageD} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        <Tick x={1560} y={640} r={40} p={span(f, t.fix21 + 4, t.fix21 + 16)} />
        <Person f={f} who="investorF" beats={[[0, 'present', 'smiling'], [t.problem21, 'point', 'thinking'], [t.herself21, 'holdChest', 'smiling'], [t.built21, 'type', 'thinking'], [t.fix21, 'taDa', 'smiling']]} x={360} y={1040} s={0.92} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Kitchen f={f} />
        {/* # her $5,000 coins slide into the work; a wall calendar runs through two years; the product box comes out finished */}
        <Coins x={lerp(760, 1060, span(f, t.savings22, t.two22))} y={905} n={6} s={1.0} o={1 - span(f, t.two22, t.two22 + 10)} />
        <Tag x={760} y={760} dy={-70} text="$5,000" color={B.goldL} size={46} o={on(f, t.five22, 8) * (1 - on(f, t.savings22 + 10, 8))} />
        <CalPage x={1500} y={470} s={1.1} month={month} year={f >= t.two23 ? '2000' : undefined} flip={(span(f, t.two22, t.product22 + 10) * 23) % 1} o={on(f, t.two22 - 2, 8)} />
        <g transform={`translate(1060 905) scale(${0.4 + 0.6 * easeOut(span(f, t.two22, t.product22 + 4))})`} opacity={on(f, t.two22, 10)}>
          <Shade x={0} y={0} w={300} />
          <rect x={-120} y={-200} width={240} height={200} rx={14} fill={B.rose} /><rect x={-120} y={-200} width={240} height={50} rx={14} fill={B.roseD} />
          <path d="M-40 -120 C-50 -60 -46 -20 -40 0 M40 -120 C50 -60 46 -20 40 0" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
          {f >= t.launched23 && <circle cy={-110} r={190} fill="url(#bb-glow)" opacity={0.6 * on(f, t.launched23, 10)} />}
        </g>
        <Person f={f} who="investorF" beats={[[0, 'hold', 'smiling'], [t.savings22, 'offer', 'smiling'], [t.years22, 'type', 'thinking'], [t.product22, 'hold', 'smiling'], [t.launched23, 'celebrate', 'smiling']]} x={430} y={1040} s={0.92} />
      </g>}
      <Headline f={f} lines={[[t.other21, 'PROBLEM FIRST, THEN THE FIX', B.ink, 96], [t.two22, 'TWO YEARS OF WORK', B.ink, 100], [t.launched23, 'SPANX, 2000', B.ink, 110]]} />
      <BGrain />
    </g>
  )
}
export const BB_FLIP = makePiece('bb-flip', 'On a kitchen worktable the cut pantyhose (the problem) and a rose product box (the fix); an arrow swings round to point from problem to fix and gets a tick; then her $5,000 coin stack slides into the work while a wall calendar flips through two years and the box grows finished; on "launched" it glows and she celebrates', {
  mood: 'light', Component: FlipPiece, beats: Object.values(KF), sfx: [['s21:round', 'swish', 0.07], ['s23:launched', 'ding', 0.07]] })

// ================================================================ bb-you  s24–s27 (your five-dollar idea)
const KY = {
  imagine24: 's24:imagine', idea24: 's24:idea', annoying24: 's24:annoying', charge24: 's24:charge', five24: 's24:five', month24: 's24:month',
  first25: 's25:first', ten25: 's25:ten', sign25: 's25:sign', fifty25: 's25:fifty',
  real26: 's26:real', business26: 's26:business', yet26: 's26:yet',
  ten27: 's27:ten', millions27: 's27:millions',
}
const YouPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KY)
  // # ten customers walk up one by one across "ten people sign up"; each drops a $5 coin that flies into the jar
  const arrive = (k: number) => span(f, t.ten25 + k * 4, t.ten25 + k * 4 + 14)
  const coinT = (k: number) => span(f, t.sign25 + k * 3, t.sign25 + k * 3 + 16)
  const crowdP = span(f, t.millions27 - 4, t.millions27 + 30)
  return (
    <g>
      <BDefs />
      <Street f={f} />
      <g opacity={crowdP > 0 ? 1 : 0}><Crowd x={40} y={560} w={1840} rows={9} p={crowdP} s={1.05} /></g>
      <g opacity={1 - crowdP}>
        <Business x={960} y={905} s={1.0} floors={0} f={f} />
        <Tag x={960} y={905 - 140} dx={0} dy={-210} text="$5 A MONTH" color={B.goldL} size={44} o={on(f, t.five24, 8)} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.idea24, 'pointUp', 'smiling'], [t.charge24, 'present', 'smiling'], [t.ten25, 'waveA', 'smiling', 'waveB', 14], [t.real26, 'thumbsUp', 'smiling'], [t.yet26, 'shrug', 'thinking'], [t.ten27, 'scratchHead', 'thinking'], [t.millions27, 'shock', 'shocked']]} x={300} y={1040} s={0.9} />
        {Array.from({ length: 10 }, (_, k) => { const a = arrive(k), L = folkLook(k * 2 + 3)
          return <Folk key={k} x={lerp(1960, 1180 + (k % 5) * 95, easeOut(a))} y={905 + Math.floor(k / 5) * 70} s={0.75} {...L} o={a > 0 ? 1 : 0} wave={k === 9 ? 0.5 : 0} /> })}
        {Array.from({ length: 10 }, (_, k) => <FlyCoin key={k} a={[1180 + (k % 5) * 95, 780 + Math.floor(k / 5) * 70]} b={[680, 760]} t={coinT(k)} label="$5" s={0.8} />)}
        <Jar x={680} y={905} s={0.75} fill={span(f, t.sign25, t.fifty25 + 10) * 0.5} o={on(f, t.sign25 - 4, 8)} />
        <Tag x={680} y={905 - 200} dx={0} dy={-120} text="$50 A MONTH" color={B.goldL} size={42} o={on(f, t.fifty25, 8) * (1 - on(f, t.ten27, 8))} />
      </g>
      <Headline f={f} lines={[[t.imagine24, 'YOUR IDEA', B.ink, 110], [t.ten25, 'TEN CUSTOMERS', B.ink, 110], [t.real26, 'NOT A BUSINESS YET', B.ink, 100], [t.millions27, 'TEN → MILLIONS?', B.ink, 110]]} />
      <BGrain />
    </g>
  )
}
export const BB_YOU = makePiece('bb-you', 'You at YOUR BUSINESS kiosk with a $5 A MONTH tag; ten customers walk up one by one and each $5 coin flies into a glass jar that half fills ($50 a month); you give a thumbs up then shrug; on "millions" a huge crowd fills the whole street behind you and you look shocked', {
  mood: 'light', Component: YouPiece, beats: Object.values(KY), sfx: [['s25:sign', 'cash', 0.06], ['s27:millions', 'riser', 0.06]] })
