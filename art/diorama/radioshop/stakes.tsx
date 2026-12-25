// ---------------------------------------------------------------- s8–s11: the stakes and the road ahead
// A) s8   three data-center buildings (AMAZON, ALPHABET, META) light up; gold coin stacks rise in front of them and
//         merge into one big pile tagged $560 BILLION IN 2026 as the number is said.
// B) s9   the pile becomes one tear-off calendar page "1 DAY" with a coin stack tagged $1.5 BILLION; pages flip.
// C) s10–s11 you relax (no tech needed); a path of six stepping stones across the bench, each lighting with its
//         own little drawing as the voice names it: what AI is, learns, writes, today, costs, heading.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Block, CalPage, Cabinet, Coins, Knob, Mark, RDefs, RGrain, R, Tag, Tomato, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  year8: 's8:year', three8: 's8:three', companies8: 's8:companies', spend8: 's8:spend', sixty8: 's8:sixty', billion8: 's8:billion', building8: 's8:building',
  one9: 's9:one', billion9: 's9:billion', every9: 's9:every', day9: 's9:day',
  need10: 's10:need', computers10: 's10:computers', okay10: 's10:okay',
  step11: 's11:step', actually11: 's11:actually', learns11: 's11:learns', writes11: 's11:writes', today11: 's11:today', costs11: 's11:costs', heading11: 's11:heading',
}
// # a data-center building: concrete block, rows of lit windows, cooling fans on the roof, a name plate
export const DataCenter: React.FC<{ x: number; y: number; s?: number; o?: number; name?: string; lit?: number; f?: number }> = ({ x, y, s = 1, o = 1, name, lit = 1, f = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={24} fill="#000" opacity={0.15} />
    <rect x={-200} y={-300} width={400} height={300} rx={8} fill="#C9CED3" />
    <rect x={-200} y={-300} width={400} height={30} fill="#AEB5BD" />
    {[-130, -40, 50, 140].map((fx, k) => <g key={k}><rect x={fx - 34} y={-336} width={68} height={36} rx={6} fill="#8E97A2" /><g transform={`rotate(${(f * 20 + k * 40) % 360} ${fx} -318)`}><path d={`M${fx - 22} -318 H${fx + 22} M${fx} -340 V-296`} stroke="#5F6873" strokeWidth={6} /></g></g>)}
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={r * 10 + k} x={-176 + k * 60} y={-250 + r * 70} width={40} height={44} rx={4} fill={(k + r) % 3 === 0 ? '#5C6A7A' : lit > 0.5 ? '#9FE3C4' : '#7A8796'} opacity={0.4 + 0.6 * lit} />))}
    {name && <g><rect x={-150} y={-62} width={300} height={52} rx={10} fill={R.ink} /><text x={0} y={-24} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>{name}</text></g>}
  </g>
)

const Stakes: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s9') - 2, BC = c('s10') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const merge = easeInOut(span(f, t.sixty8 - 6, t.billion8 + 4))
  const flip = Math.floor(span(f, t.every9, t.day9 + 30) * 3)
  const stones: [string, number][] = [['is', t.actually11], ['learns', t.learns11], ['writes', t.writes11], ['today', t.today11], ['costs', t.costs11], ['heading', t.heading11]]
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        {[['AMAZON', 420], ['ALPHABET', 960], ['META', 1500]].map(([n, x], k) => <g key={k}>
          <DataCenter x={Number(x)} y={720} s={0.95} name={String(n)} f={f} o={on(f, t.three8 + k * 4 - 4, 10)} lit={on(f, t.companies8, 10)} />
          <g transform={`translate(${lerp(0, 960 - Number(x), merge)} 0)`}><Coins x={Number(x)} y={930} n={Math.round(lerp(0, 4, span(f, t.spend8 + k * 3, t.spend8 + 20 + k * 3)))} rx={70} o={1 - merge * 0.999} /></g>
        </g>)}
        <Coins x={960} y={990} n={Math.round(lerp(0, 9, merge))} rx={110} o={merge} />
        <Tag x={960} y={330} text="$560 BILLION IN 2026" size={72} bg={R.tomato} o={on(f, t.billion8 - 4, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g transform="translate(560 560)">{[2, 1, 0].map((k) => k >= flip ? <g key={k} transform={`translate(${k * 10} ${k * 10})`}><CalPage x={0} y={0} top="2026" big="1 DAY" s={1.3} color={R.teal} /></g> : null)}</g>
        <Coins x={1260} y={900} n={Math.round(lerp(0, 6, span(f, t.one9 - 4, t.billion9 + 6)))} rx={110} />
        <Tag x={1260} y={560} text="$1.5 BILLION" size={72} bg={R.tomato} o={on(f, t.billion9 - 4, 8)} />
        <Tag x={560} y={830} text="EVERY DAY" size={52} bg={R.ink} o={on(f, t.every9 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Person f={f} who="hero" beats={[[0, 'relax', 'smiling'], [t.okay10, 'thumbsUp', 'smiling'], [t.step11, 'explain', 'smiling'], [t.costs11, 'point', 'smiling']]} x={230} y={1050} s={0.8} />
        {stones.map(([k, a], i) => { const x = 560 + i * 245, y = 820 - (i % 2) * 40, lit = on(f, a - 4, 10)
          return <g key={k} opacity={0.35 + 0.65 * lit}>
            <ellipse cx={x} cy={y + 60} rx={110} ry={30} fill="#000" opacity={0.15} />
            <ellipse cx={x} cy={y + 40} rx={110} ry={34} fill={lit > 0.5 ? R.brass : R.paperD} stroke={R.woodD} strokeWidth={4} />
            <g transform={`translate(${x} ${y - 70 - 16 * lit})`}>
              {k === 'is' && <Cabinet x={0} y={110} s={0.28} knobs={[10, -30, 50, 0]} meter={0.5} />}
              {k === 'learns' && <Knob x={0} y={20} r={60} a={lerp(-60, 60, (Math.sin(f / 10) + 1) / 2)} />}
              {k === 'writes' && <Block x={0} y={20} text="ABC" size={44} />}
              {k === 'today' && <Tomato x={0} y={20} r={54} />}
              {k === 'costs' && <Coins x={0} y={80} n={4} rx={50} />}
              {k === 'heading' && <g><rect x={-8} y={-50} width={16} height={130} fill={R.woodD} /><path d="M-70 -50 H50 L80 -20 L50 10 H-70 Z" fill={R.teal} /></g>}
            </g>
          </g> })}
      </g>}
      <Headline f={f} lines={[[t.three8, 'THREE COMPANIES, ONE YEAR', R.ink, 96], [t.one9, 'EVERY SINGLE DAY', R.ink, 100], [t.need10, 'NO TECH NEEDED', R.ink, 100], [t.step11, 'STEP BY STEP', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-stakes'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_STAKES = makePiece('rk-stakes', 'The stakes: three data-center buildings (Amazon, Alphabet, Meta) light up and gold coin stacks rise in front of them, merging into one pile tagged $560 billion in 2026; then a calendar page "1 day" beside a coin stack tagged $1.5 billion, pages flipping: every day; then you relax (no tech needed) and six stepping stones across the bench light up with their own little drawings as the voice names the parts: what AI is, how it learns, writes, today, costs, where it is heading', {
  mood: 'light', Component: Stakes, beats: [...Object.values(K), ...(EXTRA['rk-stakes'] ?? [])],
  sfx: [['s8:billion', 'cash', 0.08], ['s9:billion', 'coin', 0.08]] })
