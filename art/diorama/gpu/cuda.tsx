// ---------------------------------------------------------------- s33–s38: the bet nobody wanted — CUDA
// A) s33–s34  the painters again over one dot screen; then three new dot screens are painted the same way:
//             a WEATHER storm, an ATOM, a MEDICAL SCAN.
// B) s35      before CUDA: a programmer hauls a heavy picture frame with the storm inside toward a chip whose only door
//             is frame-shaped — "dress it up as a picture".
// C) s36–s37  CUDA: a lime door opens in the chip; the three problems slide straight in; a FREE tag; then a row of
//             chips (data-center chip, desktop card, a cheap gaming card) each light a CUDA badge.
// D) s38      a stack of bills grows to > $1 BILLION beside a long dashed arrow to a far-off PAYOFF flag.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Arrow, Bills, Card, Chip, Mark, Mosaic, Painter, Room, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  workers33: 's33:workers', dot33: 's33:dot', sum33: 's33:sum',
  problems34: 's34:problems', piles34: 's34:piles', weather34: 's34:weather', physics34: 's34:physics', medical34: 's34:medical', scans34: 's34:scans',
  graphics35: 's35:graphics', hard35: 's35:hard', programmers35: 's35:programmers', dress35: 's35:dress', picture35: 's35:picture',
  cuda36: 's36:cuda', free36: 's36:free', hand36: 's36:hand', maths36: 's36:maths', graphics36: 's36:graphics',
  runs37: 's37:runs', every37: 's37:every', cheap37: 's37:cheap', gaming37: 's37:gaming', card37: 's37:card',
  billion38: 's38:billion', building38: 's38:building', years38: 's38:years', pay38: 's38:pay',
}

const Cuda: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s35') - 4, BC = c('s36') - 4, CD = c('s38') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = scene(f, BC, CD), D = fadeIn(f, CD)
  const three = on(f, t.problems34 - 4, 12)
  const haul = easeInOut(span(f, t.programmers35 - 4, t.picture35 + 10))
  const door = on(f, t.cuda36 - 2, 12)
  const slide = (k: number) => easeInOut(span(f, t.hand36 + k * 6, t.maths36 + 14 + k * 6))
  const rowOn = on(f, t.runs37 - 6, 10)
  const badge = [t.every37, t.cheap37, t.card37]
  const bills = lerp(3, 22, span(f, t.billion38 - 4, t.building38 + 10))
  const pics: ['storm' | 'atom' | 'scan', string, number][] = [['storm', 'WEATHER', t.weather34], ['atom', 'PHYSICS', t.physics34], ['scan', 'MEDICAL SCANS', t.medical34]]
  return (
    <g>
      <XDefs />
      {/* ---------------- A) other problems are piles of small sums ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room />
        <g opacity={1 - three}>
          <Mosaic x={560} y={300} w={800} h={440} cols={24} rows={13} paint={span(f, c('s33') + 10, t.sum33 + 10)} pic="sun" />
          {Array.from({ length: 24 }, (_, k) => <Painter key={k} x={560 + ((k % 8) + 0.5) * 100} y={300 + (Math.floor(k / 8) + 0.9) * 146} s={0.8} f={f} seed={k} color={[X.lime, X.butter, X.coral, X.sky][k % 4]} />)}
          <Tag x={960} y={850} text="ONE DOT = ONE SMALL SUM" size={44} bg={X.ink} o={on(f, t.sum33 - 2, 8)} />
        </g>
        {three > 0.01 && pics.map(([pic, name, at], k) => { const x = 210 + k * 540, o = on(f, at - 4, 8) * three
          return <g key={k} opacity={o}>
            <Mosaic x={x} y={360} w={420} h={320} cols={14} rows={11} paint={span(f, at - 2, at + 22)} pic={pic} />
            {Array.from({ length: 6 }, (_, j) => <Painter key={j} x={x + 50 + (j % 3) * 160} y={360 + 130 + Math.floor(j / 3) * 150} s={0.6} f={f} seed={j + k * 6} color={[X.lime, X.butter, X.coral][j % 3]} o={1 - span(f, at + 20, at + 34)} />)}
            <Tag x={x + 210} y={790} text={name} size={44} bg={[X.skyD, X.coralD, X.tealD][k]} />
          </g> })}
      </g>}

      {/* ---------------- B) before CUDA: dress it up as a picture ---------------- */}
      {B > 0 && <g opacity={B}>
        <Room />
        <Chip x={1520} y={560} s={1.1} lit={0.4} />
        <rect x={1440} y={490} width={160} height={130} rx={6} fill="#11151B" stroke={X.butterD} strokeWidth={8} />
        <Tag x={1520} y={830} text="GRAPHICS ONLY" size={40} bg={X.ink} o={on(f, t.graphics35, 8)} />
        <g transform={`translate(${lerp(-80, 360, haul)} 0)`}>
          <Person f={f} who="worker" beats={[[0, 'carryHeavy', 'worried'], [t.hard35, 'carryHeavy', 'worried'], [t.picture35 + 8, 'scratchHead', 'thinking']]} x={420} y={1060} s={0.8} />
          <g transform="translate(640 560) rotate(-6)">
            <rect x={-150} y={-120} width={300} height={240} rx={8} fill="#C29E6E" stroke="#8A6A3A" strokeWidth={8} />
            <Mosaic x={-120} y={-90} w={240} h={180} cols={12} rows={9} paint={1} pic="storm" frame={false} />
          </g>
        </g>
        <Tag x={760} y={300} text="DRESS IT UP AS A PICTURE" size={48} bg={X.coral} o={on(f, t.dress35, 8)} />
      </g>}

      {/* ---------------- C) CUDA opens the door ---------------- */}
      {C > 0 && <g opacity={C}>
        <Room />
        {(() => { const row = rowOn; return <>
          <g opacity={1 - row}>
            <Chip x={1300} y={560} s={1.5} lit={0.5 + 0.5 * door} />
            <g transform={`translate(1300 560) scale(${0.2 + 0.8 * door} 1)`}><rect x={-90} y={-90} width={180} height={180} rx={12} fill={X.limeD} /><rect x={-70} y={-70} width={140} height={140} rx={8} fill={X.glow} opacity={0.6} /></g>
            <Tag x={1300} y={310} text="CUDA" size={70} bg={X.limeD} o={on(f, t.cuda36, 8)} />
            <Tag x={1300} y={880} text="FREE SOFTWARE" size={48} bg={X.ink} o={on(f, t.free36, 8)} />
            {pics.map(([pic], k) => { const p = slide(k); return p < 0.98 && <g key={k} opacity={on(f, t.hand36 - 4 + k * 4, 8) * (1 - span(f, t.maths36 + 10 + k * 6, t.maths36 + 16 + k * 6))}>
              <Mosaic x={lerp(160, 1220, p)} y={300 + k * 200} w={lerp(220, 100, p)} h={lerp(160, 80, p)} cols={10} rows={7} paint={1} pic={pic} /></g> })}
            <Tag x={420} y={960} text="ANY KIND OF MATHS" size={44} bg={X.limeD} o={on(f, t.maths36, 8)} />
          </g>
          <g opacity={row}>
            <Chip x={400} y={560} s={0.95} lit={1} />
            <Card x={1000} y={560} s={0.85} spin={f / 30} lit={1} />
            <Card x={1560} y={600} s={0.6} spin={f / 30} lit={1} />
            {[[400, 340], [1000, 400], [1560, 460]].map(([x, y], k) => <Tag key={k} x={x} y={y} text="CUDA ✓" size={42} bg={X.limeD} o={on(f, badge[k], 8)} />)}
            <Tag x={1560} y={780} text="EVEN A CHEAP GAMING CARD" size={36} bg={X.ink} o={on(f, t.gaming37, 8)} />
          </g>
        </> })()}
      </g>}

      {/* ---------------- D) a billion dollars, years before the payoff ---------------- */}
      {D > 0 && <g opacity={D}>
        <Room />
        <Bills x={420} y={G} n={bills} s={1.25} />
        <Tag x={420} y={420} text="> $1 BILLION" size={60} bg={X.limeD} o={on(f, t.billion38, 8)} />
        <Arrow x1={640} y1={760} x2={1560} y2={760} p={span(f, t.years38 - 4, t.pay38 + 6)} color={X.inkL} w={12} dash />
        <g opacity={on(f, t.pay38 - 2, 8)}><rect x={1620} y={520} width={12} height={380} fill="#7A5A3A" /><path d="M1632 530 L1800 580 L1632 630 Z" fill={X.lime} /><Tag x={1700} y={700} text="PAYOFF" size={40} bg={X.ink} /></g>
        <Tag x={1100} y={680} text="YEARS LATER" size={40} bg={X.inkL} o={on(f, t.years38, 8)} />
      </g>}

      <Headline f={f} lines={[[c('s33'), 'THOUSANDS OF LITTLE WORKERS', X.ink, 100], [t.problems34, 'THE SAME KIND OF MATHS', X.ink, 104], [c('s35'), 'EARLY 2000s: HARD', X.ink, 110], [t.cuda36, '2006: CUDA', X.ink, 120], [c('s38'), 'A LONG BET', X.ink, 120]]} />
      <Mark f={f} at={(EXTRA['gx-cuda'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_CUDA = makePiece('gx-cuda', 'The bet nobody wanted: tiny painters fill a dot screen, one dot = one small sum; three new dot screens are painted the same way: WEATHER storm, PHYSICS atom, MEDICAL SCANS; before CUDA a programmer hauls a heavy picture frame with the storm inside toward a GRAPHICS ONLY chip — dress it up as a picture; CUDA: a lime door opens in the chip, FREE SOFTWARE, the three problems slide straight in, any kind of maths; a data-center chip, a desktop card and a cheap gaming card each light a CUDA badge; a stack of bills grows to > $1 BILLION beside a long dashed arrow to a far PAYOFF flag, years later', {
  mood: 'light', Component: Cuda, beats: [...Object.values(K), ...(EXTRA['gx-cuda'] ?? [])],
  sfx: [['s36:cuda', 'chime', 0.06]] })
