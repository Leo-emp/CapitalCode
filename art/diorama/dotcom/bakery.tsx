// ---------------------------------------------------------------- s12–s17: the bakery and the price-to-earnings ratio
// the cream street with a pink corner bakery on the left (MADE-UP EXAMPLE).
// s13 one coin stack pops out of the door: $50,000 PROFIT A YEAR; s14 a butter price tag swings onto the bakery: $1 MILLION;
// s15 the coin stack multiplies into 20 small stacks, one per year, counting up: 20 YEARS TO EARN IT BACK;
// s16 a tag stuck under the stacks: PRICE ÷ ONE YEAR OF PROFIT = P/E; s17 the tag becomes $20 FOR EVERY $1 A YEAR.
import React from 'react'
import { on, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bakery, Coins, D, DDefs, DGrain, Mark, PriceTag, Street, Tag, cues } from './kit'

const K = {
  bakery12: 's12:bakery',
  small13: 's13:small', bakery13: 's13:bakery', fifty13: 's13:fifty', profit13: 's13:profit', flour13: 's13:flour', rent13: 's13:rent',
  buy14: 's14:buy', whole14: 's14:whole', million14: 's14:million',
  fifty15: 's15:fifty', twenty15: 's15:twenty', years15: 's15:years', million15: 's15:million',
  number16: 's16:number', price16: 's16:price', divided16: 's16:divided', profit16: "s16:profit", name16: 's16:name', ratio16: 's16:ratio',
  twenty17: "s17:twenty", pay17: 's17:pay', dollar17: 's17:dollar', earns17: 's17:earns', year17: 's17:year',
}
const BakeryP: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const stacks = Math.round(Math.max(f >= t.profit13 - 4 ? 1 : 0, Math.min(20, 1 + 19 * span(f, t.twenty15 - 4, t.years15 + 24))))
  return (
    <g>
      <DDefs />
      <Street f={f} />
      <Bakery x={600} y={900} s={0.95} f={f} busy={on(f, t.flour13 - 4, 10)} o={on(f, t.bakery12 - 8, 10)} />
      <Tag x={600} y={990} text="MADE-UP EXAMPLE" size={36} bg={D.inkSoft} o={on(f, t.small13 - 4, 8)} />
      <PriceTag x={600} y={300} text="$1 MILLION" r={-3} o={on(f, t.million14 - 2, 8)} />
      {Array.from({ length: stacks }, (_, k) => <Coins key={k} x={1080 + (k % 10) * 80} y={k < 10 ? 640 : 860} n={3} rx={32} />)}
      <Tag x={1440} y={440} text="$50,000 PROFIT A YEAR" size={46} bg={D.green} o={on(f, t.fifty13 - 2, 8) * (1 - on(f, t.twenty15 - 6, 8))} />
      <Tag x={1440} y={440} text={`${stacks} YEAR${stacks > 1 ? 'S' : ''} TO EARN IT BACK`} size={46} bg={D.teal} o={on(f, t.twenty15 - 4, 8) * (1 - on(f, t.number16 - 6, 8))} />
      <Tag x={1440} y={440} text="PRICE ÷ 1 YEAR OF PROFIT" size={46} bg={D.ink} o={on(f, t.price16 - 4, 8) * (1 - on(f, t.twenty17 - 6, 8))} />
      <Tag x={1440} y={330} text="= P/E RATIO" size={46} bg={D.pinkD} o={on(f, t.ratio16 - 4, 8) * (1 - on(f, t.twenty17 - 6, 8))} />
      <Tag x={1440} y={440} text="$20 FOR EVERY $1 A YEAR" size={50} bg={D.red} o={on(f, t.pay17 - 4, 8)} />
      <Tag x={1440} y={330} text="1 YEAR OF PROFIT = $50,000" size={40} bg={D.green} o={on(f, t.year17 - 2, 8)} />
      <Headline f={f} lines={[[t.bakery12, 'A BAKERY DOWN YOUR STREET', D.ink, 100], [t.number16, 'THE PRICE-TO-EARNINGS RATIO', D.ink, 96]]} />
      <Mark f={f} at={(EXTRA['dc-bakery'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_BAKERY = makePiece('dc-bakery', 'The bakery: a pink corner bakery on a cream street (made-up example), steam rising from its chimney; a $50,000 profit a year tag beside one coin stack; a butter price tag $1 million swings over it; the stack multiplies into 20 small stacks counting up, one per year (20 years to earn it back); then price ÷ 1 year of profit = P/E ratio; $20 for every $1 a year', {
  mood: 'light', Component: BakeryP, beats: [...Object.values(K), ...(EXTRA['dc-bakery'] ?? [])],
  sfx: [['s14:million', 'ding', 0.07]] })
