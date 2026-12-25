// ---------------------------------------------------------------- s97–s101: what it costs — chips and data centers
// A) s97–s98 the night workshop: a huge wall of brass knobs (BILLIONS OF KNOBS); a token block slides across in front
//            and every knob it passes sparks (sums for every token).
// B) s99     a grid of graphics cards, fans spinning hard; a tear-off page flips WEEKS → MONTHS: training takes far more.
// C) s100–s101 inside a data-center hall: rows of server racks blinking; labels stuck to the parts as named: COMPUTERS
//            (a rack), COOLING (a ceiling fan), POWER (a thick cable); then gold coins rain down the aisle: $560 BILLION.
import React from 'react'
import { lerp, on, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Block, CalPage, Chip, Hall, Knob, Mark, NightShop, RDefs, RGrain, R, Tag, cues, fadeIn, scene } from './kit'

const K = {
  remember97: 's97:remember', knobs97: 's97:knobs', big97: 's97:big', billions97: 's97:billions',
  single98: 's98:single', token98: 's98:token', answer98: 's98:answer', sums98: 's98:sums', knobs98: 's98:knobs',
  training99: 's99:training', thousands99: 's99:thousands', chips99: 's99:chips', weeks99: 's99:weeks', months99: 's99:months',
  chips100: 's100:chips', buildings100: 's100:buildings', centers100: 's100:centers', computers100: 's100:computers', memory100: 's100:memory', cooling100: 's100:cooling', power100: 's100:power',
  where101: 's101:where', sixty101: 's101:sixty', billion101: 's101:billion', goes101: 's101:goes',
}
const Compute: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s99') - 4, BC = c('s100') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const wall = Math.round(lerp(8, 60, span(f, t.big97 - 4, t.billions97 + 10)))
  const tokX = lerp(160, 1760, span(f, t.token98 - 4, t.knobs98 + 10))
  const page = f >= t.months99 - 2
  return (
    <g>
      <RDefs dark />
      {A > 0 && <g opacity={A}>
        <NightShop f={f} />
        {Array.from({ length: wall }, (_, k) => { const col = k % 12, row = Math.floor(k / 12), x = 300 + col * 120, y = 360 + row * 100, near = Math.abs(x - tokX) < 70 && f >= t.token98
          return <g key={k}><Knob x={x} y={y} r={40} a={(k * 47) % 160 - 80} ring={near ? R.glow : undefined} />{near && <circle cx={x} cy={y} r={60} fill={R.glow} opacity={0.35} />}</g> })}
        <Tag x={960} y={900} text="BILLIONS OF KNOBS" size={54} bg={R.brassD} o={on(f, t.billions97 - 2, 8) * (1 - on(f, t.token98 - 6, 8))} />
        {f >= t.token98 - 6 && <Block x={tokX} y={940} text="HAPPY" size={56} color={R.brassL} o={on(f, t.token98 - 6, 6)} />}
        <Tag x={960} y={300} text="SUMS FOR EVERY TOKEN" size={46} bg={R.teal} o={on(f, t.sums98 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <NightShop f={f} />
        {Array.from({ length: 9 }, (_, k) => <Chip key={k} x={360 + (k % 3) * 400} y={420 + Math.floor(k / 3) * 220} s={0.62} f={f} spin={3} o={on(f, AB + 2 + k * 2, 8)} />)}
        <CalPage x={1660} y={560} top={page ? 'MONTHS' : 'WEEKS'} big="…" s={1.1} color={page ? R.tomato : R.teal} o={on(f, t.weeks99 - 2, 8)} />
        <Tag x={1640} y={830} text="TRAINING TAKES FAR MORE" size={36} bg={R.tomato} o={on(f, t.training99 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Hall f={f} />
        <g transform="translate(960 300)" opacity={on(f, t.cooling100 - 4, 8)}><circle r={90} fill="#AEB8C0" stroke="#7D8794" strokeWidth={8} /><g transform={`rotate(${(f * 24) % 360})`}>{[0, 1, 2, 3].map((k) => <path key={k} d="M0 0 q30 -30 0 -80 q-30 30 0 80" fill="#5F6873" transform={`rotate(${k * 90})`} />)}</g><circle r={14} fill="#3E4552" /></g>
        <path d="M1920 1000 C1700 990 1500 900 1260 800" stroke="#1F2433" strokeWidth={30} fill="none" opacity={on(f, t.power100 - 4, 8)} />
        <Tag x={330} y={520} text="COMPUTERS" size={50} bg={R.ink} o={on(f, t.computers100 - 2, 8)} />
        <Tag x={1240} y={300} text="COOLING" size={50} bg={R.blue} o={on(f, t.cooling100 - 2, 8)} />
        <Tag x={1640} y={900} text="POWER" size={50} bg={R.tomato} o={on(f, t.power100 - 2, 8)} />
        <Tag x={1600} y={520} text="MEMORY" size={50} bg={R.teal} o={on(f, t.memory100 - 2, 8)} />
        {f >= t.where101 - 4 && Array.from({ length: 24 }, (_, k) => { const a = t.where101 + (k % 8) * 5 + Math.floor(k / 8) * 3, p = span(f, a, a + 40); if (p <= 0) return null
          return <ellipse key={k} cx={860 + ((k * 73) % 200)} cy={lerp(200, 860 - Math.floor(k / 8) * 14, Math.min(1, p * 1.3))} rx={30} ry={10} fill={R.brass} stroke={R.brassD} strokeWidth={3} /> })}
        <Tag x={960} y={1000} text="WHERE $560 BILLION GOES" size={60} bg={R.tomato} o={on(f, t.sixty101 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.remember97, 'EVERY ANSWER TAKES WORK', '#F7F1E6', 96], [t.training99, 'TRAINING TAKES FAR MORE', '#F7F1E6', 96], [t.chips100, 'INSIDE A DATA CENTER', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-compute'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_COMPUTE = makePiece('rk-compute', 'What it costs: in the night workshop a wall of brass knobs grows (billions of knobs) and a token block slides past, every knob it passes sparking (sums for every token); then a grid of graphics cards with fans spinning hard and a tear-off page flipping weeks → months (training takes far more); then inside a data-center hall with blinking rack rows, labels stuck to the parts as named: computers, memory, cooling (a ceiling fan), power (a thick cable); gold coins rain down the aisle: where $560 billion goes', {
  mood: 'dark', Component: Compute, beats: [...Object.values(K), ...(EXTRA['rk-compute'] ?? [])],
  sfx: [['s98:sums', 'tick', 0.06], ['s101:billion', 'cash', 0.07]] })
