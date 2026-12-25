// ---------------------------------------------------------------- s41–s42: the recipe and the neural network
// A) s41 a 1986 science journal lies open on the bench; three name tags slide out from it as each author is said
//        (RUMELHART, HINTON, WILLIAMS); a stack of knob-panels on the right shows "many layers".
// B) s42 the knobs re-arrange into three layers of brass nodes joined by thin wires, signals pulsing along them left
//        to right; a drawn brain cell beside it (loosely inspired), then the plate NEURAL NETWORK.
import React from 'react'
import { lerp, on, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Knob, Mark, RDefs, RGrain, R, Tag, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  recipe41: 's41:recipe', layers41: 's41:layers', famous41: 's41:famous', eightysix41: 's41:eightysix', paper41: 's41:paper', rumelhart41: 's41:rumelhart', hinton41: 's41:hinton', williams41: 's41:williams',
  sit42: 's42:sit', layers42: 's42:layers', connected42: 's42:connected', brain42: 's42:brain', cells42: 's42:cells', signals42: 's42:signals', neural42: 's42:neural', network42: 's42:network',
}
const COLS = [[0, 1, 2], [0, 1, 2, 3], [0, 1, 2]]
const node = (i: number, j: number) => ({ x: 760 + i * 300, y: 600 + (j - (COLS[i].length - 1) / 2) * 150 })
const Layers: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s42') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const names: [string, number][] = [['RUMELHART', t.rumelhart41], ['HINTON', t.hinton41], ['WILLIAMS', t.williams41]]
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <g opacity={on(f, t.paper41 - 6, 10)} transform="translate(640 620)">
          <ellipse cx={0} cy={270} rx={330} ry={26} fill="#000" opacity={0.15} />
          <path d="M-320 -230 L0 -200 L320 -230 V240 L0 270 L-320 240 Z" fill="#FFFDF5" stroke="#D8CDB5" strokeWidth={4} /><line x1={0} y1={-200} x2={0} y2={270} stroke="#D8CDB5" strokeWidth={4} />
          <text x={-160} y={-120} textAnchor="middle" fill={R.ink} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 3 }}>1986</text>
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-280} y={-80 + k * 36} width={k % 2 ? 200 : 240} height={12} rx={6} fill="#CFC6B4" />)}
          {[0, 1, 2].map((i) => <g key={i}>{[0, 1].map((j) => <circle key={j} cx={60 + i * 90} cy={-60 + j * 100} r={18} fill={R.brass} />)}</g>)}
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={40} y={120 + k * 30} width={220} height={10} rx={5} fill="#CFC6B4" />)}
        </g>
        {names.map(([n, a], k) => <Tag key={n} x={1360} y={420 + k * 130} text={n} size={56} bg={[R.teal, R.tomato, R.brassD][k]} o={on(f, a - 2, 8)} />)}
        <g opacity={on(f, t.layers41 - 4, 10) * (1 - on(f, t.paper41 - 6, 8))}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${1360 + k * 40} ${700 - k * 90})`}><rect x={-220} y={-60} width={440} height={120} rx={16} fill="url(#rk-woodH)" stroke={R.woodDD} strokeWidth={4} />{[0, 1, 2, 3].map((j) => <Knob key={j} x={-150 + j * 100} y={0} r={30} a={j * 40 - 50} />)}</g>)}</g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        {COLS.map((col, i) => col.map((j) => { const a = node(i, j)
          return (COLS[i + 1] ?? []).map((q) => { const b = node(i + 1, q), pulse = ((f - t.signals42) / 30 + i * 0.5 + j * 0.13) % 1
            return <g key={`${i}${j}${q}`} opacity={on(f, t.connected42 - 4, 10)}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={R.woodD} strokeWidth={4} opacity={0.6} />
              {f >= t.signals42 && <circle cx={lerp(a.x, b.x, pulse)} cy={lerp(a.y, b.y, pulse)} r={10} fill={R.glow} />}</g> }) }))}
        {COLS.map((col, i) => col.map((j) => { const p = node(i, j); return <Knob key={`${i}-${j}`} x={p.x} y={p.y} r={44} a={(i * 3 + j) * 37 % 120 - 60} o={on(f, t.layers42 - 4 + i * 3, 8)} /> }))}
        {/* # a brain cell (neuron): body, branching dendrites, a long axon */}
        <g opacity={on(f, t.brain42 - 4, 10)} transform="translate(300 560)">
          <path d="M0 0 L-90 -90 M-50 -50 L-60 -120 M0 0 L-110 30 M-70 18 L-120 -20 M0 0 L-40 110 M0 0 L120 60 L210 150" stroke="#C9707F" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={0} cy={0} r={46} fill="#F4A9B4" stroke="#C9707F" strokeWidth={6} /><circle cx={0} cy={0} r={16} fill="#C9707F" />
          <Tag x={0} y={250} text="BRAIN CELL" size={40} bg="#C9707F" o={on(f, t.cells42 - 2, 8)} />
        </g>
        <Tag x={1060} y={960} text="NEURAL NETWORK" size={64} bg={R.ink} o={on(f, t.neural42 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.recipe41, 'THE RECIPE, 1986', R.ink, 100], [t.sit42, 'LAYERS OF CONNECTED KNOBS', R.ink, 96]]} />
      <Mark f={f} at={(EXTRA['rk-layers'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_LAYERS = makePiece('rk-layers', 'The recipe: a 1986 science journal open on the bench with a little diagram of layered dots; three name tags (Rumelhart, Hinton, Williams) appear as each is said; a stack of three knob panels shows many layers; then the knobs re-arrange into three layers of brass nodes joined by wires with glowing signals pulsing left to right, a drawn pink brain cell beside it (loosely inspired), and the plate NEURAL NETWORK', {
  mood: 'light', Component: Layers, beats: [...Object.values(K), ...(EXTRA['rk-layers'] ?? [])],
  sfx: [['s42:network', 'chime', 0.07]] })
