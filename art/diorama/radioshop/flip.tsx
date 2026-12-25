// ---------------------------------------------------------------- s26–s29: flip it around — machine learning
// the workshop: a thick rule book on the left flips over and gets a red cross ("don't write the rules");
// a walnut radio-machine on the right; a stream of tomato photos (examples) slides into its slot one after another;
// its dial window glows and a little lamp lights on "find the rules"; its brass plate reads MACHINE LEARNING;
// s29 you carry in a crate of tomatoes to teach it.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, hand, type Beat } from '../aimoney/common'
import { EXTRA } from './extra'
import { Cabinet, Cross, Mark, Photo, RDefs, RGrain, R, Tomato, Workshop, cues, type TomKind } from './kit'

const K = {
  flips26: 's26:flips', idea26: 's26:idea',
  dont27: "s27:don't", rules27: 's27:rules', show27: 's27:show', examples27: 's27:examples', find27: 's27:find', rules27b: 's27:rules#2', itself27: 's27:itself',
  called28: "s28:called", machine28: 's28:machine', learning28: 's28:learning',
  teach29: 's29:teach', tomatoes29: 's29:tomatoes',
}
const Flip: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const flip = easeInOut(span(f, t.flips26 - 4, t.flips26 + 14))
  const bookOut = on(f, t.show27 - 6, 10)
  const kinds: TomKind[] = ['red', 'yellow', 'green', 'striped', 'red', 'shade', 'yellow', 'red']
  return (
    <g>
      <RDefs />
      <Workshop />
      {/* # the rule book flips over, then is crossed out and leaves */}
      <g opacity={1 - bookOut} transform={`translate(520 640) scale(${lerp(1, -1, flip)} 1)`}>
        <ellipse cx={0} cy={250} rx={200} ry={24} fill="#000" opacity={0.15} />
        <rect x={-180} y={-220} width={360} height={460} rx={16} fill={R.tomatoD} />
        <rect x={-160} y={-200} width={330} height={420} rx={10} fill={R.tomato} />
        <rect x={-120} y={-120} width={250} height={90} rx={8} fill="#FFFDF5" />
        <text x={5} y={-60} textAnchor="middle" fill={R.ink} transform={flip > 0.5 ? 'scale(-1 1) translate(-10 0)' : undefined} style={{ font: '400 60px "Bebas Neue"', letterSpacing: 3 }}>RULES</text>
      </g>
      <Cross x={520} y={640} r={150} p={span(f, t.dont27 - 2, t.rules27 + 8) * (1 - bookOut)} />
      {/* # example photos slide into the machine one after another */}
      {kinds.map((k, i) => { const a = t.show27 + i * 9, p = easeInOut(span(f, a, a + 26))
        if (f < a || p >= 1) return null
        return <Photo key={i} x={lerp(380, 1360, p)} y={lerp(560, 540, p)} s={lerp(0.8, 0.3, p)} r={lerp(-6, 0, p)} o={1 - span(f, a + 20, a + 26)}><Tomato x={0} y={-10} r={56} kind={k} /></Photo> })}
      <Cabinet x={1360} y={900} s={1} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={lerp(0.2, 0.8, (Math.sin(f / 7) + 1) / 2 * on(f, t.find27 - 4, 10))} glow={on(f, t.examples27, 10)} name={f >= t.machine28 - 2 ? 'MACHINE LEARNING' : undefined} />
      <g opacity={on(f, t.find27 - 2, 8)}><circle cx={1660} cy={330} r={40} fill="#FFE59A" /><circle cx={1660} cy={330} r={70} fill="#FFE59A" opacity={0.3} /><rect x={1644} y={366} width={32} height={30} rx={6} fill={R.steelD} /></g>
      {/* # s29 you carry in a crate of tomatoes */}
      <g opacity={on(f, t.teach29 - 6, 10)}>
        {(() => { const B: Beat[] = [[0, 'carry', 'smiling']], hx = lerp(300, 620, easeInOut(span(f, t.teach29 - 6, t.tomatoes29 + 14))), hp = hand(f, B, hx, 1050, 0.8)
          return <g><Person f={f} who="hero" beats={B} x={hx} y={1050} s={0.8} />
            <g transform={`translate(${hp.x} ${hp.y})`}><rect x={-90} y={-40} width={180} height={80} rx={8} fill={R.woodL} stroke={R.woodD} strokeWidth={4} /><line x1={-90} y1={0} x2={90} y2={0} stroke={R.woodD} strokeWidth={3} />
              <Tomato x={-50} y={-56} r={26} /><Tomato x={0} y={-60} r={26} kind="yellow" /><Tomato x={50} y={-56} r={26} kind="green" /></g></g> })()}
      </g>
      <Headline f={f} lines={[[t.flips26, 'FLIP IT AROUND', R.ink, 100], [t.show27, 'SHOW IT EXAMPLES', R.ink, 100], [t.called28, 'MACHINE LEARNING', R.tomato, 110], [t.teach29, "LET'S TEACH IT", R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-flip'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_FLIP = makePiece('rk-flip', "Flip it around: a thick red RULES book flips over and gets a red cross; a stream of tomato photos (examples: red, yellow, green, striped, shaded) slides one after another into the slot of the walnut radio-machine, its dial glows and its needle swings, a lamp lights on 'find the rules', its brass plate reads MACHINE LEARNING; you carry in a crate of tomatoes to teach it", {
  mood: 'light', Component: Flip, beats: [...Object.values(K), ...(EXTRA['rk-flip'] ?? [])],
  sfx: [["s27:don't", 'thud', 0.07], ['s28:learning', 'chime', 0.08]] })
