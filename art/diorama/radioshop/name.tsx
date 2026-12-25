// ---------------------------------------------------------------- s12–s15: where the name comes from
// A) s12–s14 a 1950s lecture room: on the chalkboard the words ARTIFICIAL INTELLIGENCE are chalked in; a typed plan
//            pinned to the board gets "1955"; a pennant DARTMOUTH COLLEGE and a SUMMER 1956 tag; then the bold idea in
//            chalk: a stick figure reading (learning) → an arrow → a chalk radio-machine copying it.
// B) s15     the workshop: three round windows, each a little drawing of a thinking job lighting on its word:
//            an eye (seeing), a speech bubble (talking), a fork in a path (deciding).
import React from 'react'
import { lerp, on, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, Classroom, Mark, RDefs, RGrain, R, Tag, Workshop, cues, draw, fadeIn, scene } from './kit'

const K = {
  name12: 's12:name',
  words13: 's13:words', artificial13: 's13:artificial', intelligence13: 's13:intelligence', plan13: 's13:plan', fiftyfive13: 's13:fiftyfive', summer13: 's13:summer', dartmouth13: 's13:dartmouth', fiftysix13: 's13:fiftysix',
  bold14: 's14:bold', every14: 's14:every', learning14: 's14:learning', described14: 's14:described', machine14: 's14:machine', copy14: 's14:copy',
  computers15: 's15:computers', human15: 's15:human', seeing15: 's15:seeing', talking15: 's15:talking', deciding15: 's15:deciding',
}
const CH = '#F4F1E6'
const Name: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s15') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const idea = on(f, t.bold14 - 4, 10)
  return (
    <g>
      <RDefs />
      {A > 0 && <g opacity={A}>
        <Classroom />
        {/* # the name chalked in, letter by letter as "artificial intelligence" is said */}
        <g opacity={1 - idea}>
          <clipPath id="rk-chalkclip"><rect x={300} y={240} width={lerp(0, 1320, span(f, t.artificial13 - 2, t.intelligence13 + 14))} height={200} /></clipPath>
          <g clipPath="url(#rk-chalkclip)"><text x={960} y={380} textAnchor="middle" fill={CH} style={{ font: '400 120px "Bebas Neue"', letterSpacing: 6 }}>ARTIFICIAL INTELLIGENCE</text></g>
          <g opacity={on(f, t.plan13 - 2, 8)} transform="translate(470 560) rotate(-4)">
            <rect x={-120} y={-110} width={240} height={250} fill="#FFFDF5" /><circle cx={0} cy={-96} r={10} fill={R.tomato} />
            {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-90} y={-60 + k * 26} width={k === 5 ? 110 : 180} height={10} rx={5} fill="#CFC6B4" />)}
            <text x={0} y={124} textAnchor="middle" fill={R.ink} opacity={on(f, t.fiftyfive13 - 2, 8)} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 3 }}>1955</text>
          </g>
          <g opacity={on(f, t.dartmouth13 - 2, 8)}><path d="M1180 470 L1560 500 L1180 560 Z" fill={R.leafD} /><line x1={1180} y1={450} x2={1180} y2={660} stroke={R.woodD} strokeWidth={10} />
            <text x={1350} y={524} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 34px "Bebas Neue"', letterSpacing: 2 }}>DARTMOUTH</text></g>
          <Tag x={1370} y={640} text="SUMMER 1956" size={48} bg={R.tomato} o={on(f, t.fiftysix13 - 2, 8)} />
        </g>
        {idea > 0 && <g opacity={idea} stroke={CH} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g style={draw(on(f, t.learning14 - 6, 16), 900)}><circle cx={560} cy={360} r={46} /><path d="M560 406 V560 M560 450 L490 510 M560 450 L630 510 M560 560 L510 660 M560 560 L610 660" /><path d="M480 500 h160 v70 h-160 Z" /></g>
          <Arrow x1={720} y1={480} x2={1080} y2={480} p={on(f, t.copy14 - 8, 12)} color={CH} w={12} />
          <g style={draw(on(f, t.machine14 - 6, 18), 1600)}><rect x={1160} y={330} width={320} height={320} rx={30} /><path d="M1200 370 h240 v100 h-240 Z" /><circle cx={1240} cy={560} r={30} /><circle cx={1320} cy={560} r={30} /><circle cx={1400} cy={560} r={30} /></g>
          <text x={960} y={300} textAnchor="middle" fill={CH} stroke="none" opacity={on(f, t.every14 - 2, 8)} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 3 }}>EVERY PART OF LEARNING</text>
          <text x={1320} y={700} textAnchor="middle" fill={CH} stroke="none" opacity={on(f, t.copy14 - 2, 8)} style={{ font: '400 50px "Bebas Neue"', letterSpacing: 3 }}>A MACHINE COPIES IT</text>
        </g>}
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Workshop />
        {([['seeing', 520, t.seeing15], ['talking', 960, t.talking15], ['deciding', 1400, t.deciding15]] as [string, number, number][]).map(([k, x, a]) => { const o = on(f, a - 4, 10)
          return <g key={k} opacity={0.25 + 0.75 * o} transform={`translate(${x} 600) scale(${0.9 + 0.1 * o})`}>
            <ellipse cx={0} cy={250} rx={170} ry={26} fill="#000" opacity={0.14} />
            <circle cx={0} cy={0} r={190} fill="url(#rk-brass)" /><circle cx={0} cy={0} r={160} fill={R.paper} />
            {k === 'seeing' && <g><path d="M-110 0 q110 -100 220 0 q-110 100 -220 0 Z" fill="#FFFFFF" stroke={R.ink} strokeWidth={8} /><circle cx={0} cy={0} r={44} fill={R.teal} /><circle cx={0} cy={0} r={20} fill={R.ink} /><circle cx={12} cy={-12} r={8} fill="#fff" /></g>}
            {k === 'talking' && <g><path d="M-110 -70 h220 a30 30 0 0 1 30 30 v90 a30 30 0 0 1 -30 30 h-120 l-50 44 v-44 h-50 a30 30 0 0 1 -30 -30 v-90 a30 30 0 0 1 30 -30 Z" fill={R.tealL} stroke={R.tealD} strokeWidth={6} />{[-60, 0, 60].map((d) => <circle key={d} cx={d} cy={6} r={14} fill={R.tealD} />)}</g>}
            {k === 'deciding' && <g><path d="M0 120 V20 L-80 -80 M0 20 L80 -80" stroke={R.woodD} strokeWidth={26} fill="none" strokeLinecap="round" /><circle cx={-80} cy={-90} r={26} fill={R.tomato} /><circle cx={80} cy={-90} r={26} fill={R.leaf} /></g>}
          </g> })}
        <Tag x={960} y={930} text="JOBS THAT NEED HUMAN THINKING" size={50} bg={R.ink} o={on(f, t.human15 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.name12, 'WHERE THE NAME COMES FROM', R.ink, 96], [t.bold14, 'THE BOLD IDEA', R.ink, 100], [t.computers15, 'WHAT AI MEANS TODAY', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-name'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_NAME = makePiece('rk-name', 'Where the name comes from: a 1950s lecture room; ARTIFICIAL INTELLIGENCE is chalked onto the board as it is said, a typed plan pinned up gets 1955, a Dartmouth pennant and a SUMMER 1956 tag; then the bold idea in chalk: a figure learning from a book, an arrow, a chalk machine copying it; then three brass-rimmed windows each light with a thinking job on its word: an eye (seeing), a speech bubble (talking), a fork in a path (deciding)', {
  mood: 'light', Component: Name, beats: [...Object.values(K), ...(EXTRA['rk-name'] ?? [])],
  sfx: [['s13:intelligence', 'chime', 0.07], ['s15:deciding', 'softpop', 0.07]] })
