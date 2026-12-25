// ---------------------------------------------------------------- s18–s20: a mistake? — and the loop.
// A) the pizzeria: a programmer at a table with a pizza, smiling; a speech bubble: "CALL ME STUPID…" then "…A GREAT DEAL
//    AT THE TIME". B) a chain of hands: the first hand passes an orange coin to a shop counter, and the coin lights up as it
//    is taken (SOMEBODY HAD TO SPEND IT FIRST). C) the loop: the two pizza boxes on the counter again with the 10,000 BITCOIN
//    tag — and a gold FIRST REAL PRICE ribbon.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Pizzeria, Vig, Headline, Tag, PizzaBox, BCoin, CoinPile, Glint, win, flyTo, CX, FLOOR, WHITE, BTC, BTC2, INK, TOMATO, BASIL, WOOD, WOOD2, CHEESE, CREAM0, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), mistake = c('s18:mistake'), said = c('s18:said'), stupid = c('s18:stupid'), great = c('s18:great'), time = c('s18:time')
  const point = c('s19:point'), bitcoin = c('s19:bitcoin'), worth = c('s19:worth'), anything = c('s19:anything'), somebody = c('s19:somebody'), first = c('s19:first'), spend = c('s19:spend')
  const next = c('s20:next'), order = c('s20:order'), pizzas = c('s20:pizzas'), remember = c('s20:remember'), paid = c('s20:paid'), n10k = c('s20:10000'), helped = c('s20:helped'), first20 = c('s20:first'), price = c('s20:price')

  const A = win(f, s18 - 2, c('s19') - 4), B = win(f, c('s19') - 4, next - 4), Cc = on(f, next - 4, 8)
  const man: Beat[] = [[s18 - 2, 'sit', 'smiling'], [stupid, 'shrug', 'smiling'], [great, 'thumbsUp', 'smiling']]
  const [hx, hy, ht] = flyTo(f, spend - 10, [260, 820], [720, FLOOR - 260], 18, 120)
  const lit = on(f, spend + 6, 12)
  return (
    <g>
      <Pizzeria f={f} id="pz-end" />
      {/* # A) "a great deal at the time" */}
      {A > 0.001 && <g opacity={A}>
        <rect x={420} y={FLOOR - 240} width={460} height={24} rx={8} fill={WOOD} /><rect x={460} y={FLOOR - 216} width={20} height={216} fill={WOOD2} /><rect x={820} y={FLOOR - 216} width={20} height={216} fill={WOOD2} />
        <PizzaBox x={650} y={FLOOR - 240} s={0.7} open={1} />
        <Person f={f} who="hero" beats={man} x={300} y={FLOOR} s={0.78} />
        <g opacity={on(f, said - 4, 6)} transform={`translate(560 560) scale(${pop(f, said - 4)})`}>
          <rect x={-300} y={-100} width={600} height={200} rx={50} fill={WHITE} stroke={INK} strokeWidth={5} /><path d="M-200 96 L-260 170 L-130 100 Z" fill={WHITE} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={-210} y={86} width={90} height={18} fill={WHITE} />
          <text y={-14} textAnchor="middle" fill={INK} style={TXT(60, 3)}>{f >= stupid ? 'CALL ME STUPID…' : '…'}</text>
          <text y={60} textAnchor="middle" fill={TOMATO} style={TXT(54, 3)} opacity={on(f, great, 6)}>A GREAT DEAL AT THE TIME</text>
        </g>
        <g opacity={on(f, mistake, 6) * (1 - on(f, said, 6))}><Tag x={560} y={560} t="A MISTAKE?" col={TOMATO} size={70} s={pop(f, mistake)} /></g>
        <Glint f={f} at={time} x={820} y={500} col={CHEESE} />
      </g>}
      {/* # B) somebody had to spend it first */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(720 ${FLOOR})`}>
          <rect x={-200} y={-260} width={400} height={40} rx={8} fill={WOOD} /><rect x={-180} y={-220} width={360} height={220} fill={WOOD2} />
          <rect x={-150} y={-540} width={300} height={140} rx={10} fill={CREAM0} stroke={WOOD} strokeWidth={5} /><text y={-454} textAnchor="middle" fill={BASIL} style={TXT(56, 4)}>SHOP</text>
        </g>
        <g opacity={on(f, point - 4, 6)} transform="translate(220 860)">
          <path d="M-90 40 L-90 -10 Q-90 -40 -60 -40 L40 -40 Q70 -40 70 -10 L70 40 Z" fill="#E8B98F" stroke="#A9764E" strokeWidth={5} />
        </g>
        {(ht < 1 || f < spend - 10) ? <BCoin x={f < spend - 10 ? 260 : hx} y={f < spend - 10 ? 800 : hy} s={1.1 * pop(f, bitcoin - 4)} o={on(f, bitcoin - 4, 6)} dull={1 - lit} /> : <BCoin x={720} y={FLOOR - 300} s={1.1} glow={lit} />}
        <g opacity={on(f, worth, 6) * (1 - on(f, somebody, 6))}><Tag x={CX} y={560} t="WORTH ANYTHING?" col={INK} size={56} s={pop(f, worth)} /></g>
        <g opacity={on(f, somebody, 6)}><Tag x={CX} y={560} t="SOMEBODY HAD TO SPEND IT" col={BTC} tc={INK} size={50} s={pop(f, somebody)} /></g>
        <g opacity={on(f, first, 6)}><Tag x={CX} y={660} t="FIRST" col={TOMATO} size={56} s={pop(f, first)} /></g>
        <Glint f={f} at={anything} x={260} y={700} col={WHITE} />
        <Glint f={f} at={spend + 8} x={720} y={FLOOR - 360} col={BTC} />
      </g>}
      {/* # C) the loop: two pizzas, 10,000 bitcoin, the first real price */}
      {Cc > 0.001 && <g opacity={Cc}>
        <rect x={60} y={FLOOR - 230} width={880} height={40} rx={10} fill={WOOD} /><rect x={80} y={FLOOR - 190} width={840} height={190} fill={WOOD2} opacity={0.9} />
        <PizzaBox x={260} y={FLOOR - 230} s={0.8 * pop(f, order - 4)} open={on(f, pizzas, 12)} />
        <PizzaBox x={260} y={FLOOR - 278} s={0.8 * pop(f, order)} r={-3} />
        <CoinPile x={660} y={FLOOR - 230} k={0.3 * pop(f, paid - 4)} o={on(f, paid - 4, 6)} />
        <g opacity={on(f, n10k, 6)}><Tag x={660} y={820} t="10,000 BITCOIN" col={BTC} size={52} s={pop(f, n10k)} /></g>
        <g opacity={on(f, first20 - 2, 6)} transform={`translate(${CX} 600) scale(${pop(f, first20 - 2)})`}>
          <path d="M-320 -60 L320 -60 L290 0 L320 60 L-320 60 L-290 0 Z" fill={CHEESE} stroke="#B98A12" strokeWidth={6} />
          <text y={22} textAnchor="middle" fill={INK} style={TXT(68, 4)}>{f >= price ? 'FIRST REAL PRICE' : 'FIRST…'}</text>
        </g>
        <Glint f={f} at={remember} x={260} y={FLOOR - 340} col={WHITE} />
        <Glint f={f} at={helped} x={660} y={FLOOR - 320} col={BTC} />
      </g>}
      <Vig id="pz-end" k={0.18} />
      <Headline f={f} lines={[[s18, 'SO, A MISTAKE?', INK, 116], [point, 'HE HAS A POINT', INK, 116], [next, 'NEXT TIME YOU ORDER…', INK, 100]]} />
    </g>
  )
}

export const PZ_END = makePiece('pz-end', 'The ending in the pizzeria: a programmer sits at a wood table with an open pizza and smiles, a speech bubble CALL ME STUPID… / A GREAT DEAL AT THE TIME (A MISTAKE?); then a hand passes a dull orange coin across to a SHOP counter where it lights up as it is taken (WORTH ANYTHING?, SOMEBODY HAD TO SPEND IT, FIRST); the loop returns to the counter with two pizza boxes, an orange coin heap (10,000 BITCOIN) and a gold ribbon FIRST REAL PRICE.', {
  canvas: 'tall', mood: 'light', Component: End,
  beats: ["s18", "s18:mistake", "s18:said", "s18:stupid", "s18:great", "s18:time", "s19:point", "s19:bitcoin", "s19:worth", "s19:anything", "s19:somebody", "s19:first", "s19:spend", "s20:next", "s20:order", "s20:pizzas", "s20:remember", "s20:paid", "s20:10000", "s20:helped", "s20:first", "s20:price", "s19"],
  sfx: [['s18:great', 'pop', 0.2], ['s19:spend', 'coin', 0.25], ['s20:10000', 'coin', 0.2], ['s20:price', 'ding', 0.25]] })
