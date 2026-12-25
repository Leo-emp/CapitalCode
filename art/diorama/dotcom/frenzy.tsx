// ---------------------------------------------------------------- s18–s25: the street gets excited — the bubble inflates
// A) s18–s21 a crowd gathers outside the bakery; the price tag above it jumps $2M → $5M → $10M on the spoken offers while a
//            soap bubble swells around the tag; a coin stack by the door stays the same: STILL $50,000 A YEAR;
//            then 200 YEARS TO EARN IT BACK.
// B) s22–s25 a chain of five buyers along the pavement passes the bakery deed hand to hand, each paying more (tags above:
//            $1M, $2M, $5M, $10M); everyone who sold is smiling with a coin, the last one waits with a question mark
//            for a next buyer who isn't there.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bakery, Coins, D, DDefs, DGrain, Deed, Dot, Mark, PriceTag, SoapBubble, Street, Tag, cues, fadeIn, scene } from './kit'

const K = {
  street18: 's18:street', excited18: 's18:excited', bakeries18: 's18:bakeries',
  offers19: 's19:offers', two19: 's19:two', five19: 's19:five', ten19: 's19:ten',
  still20: 's20:still', fifty20: 's20:fifty', bread20: 's20:bread',
  ten21: 's21:ten', hundred21: 's21:hundred', years21: 's21:years',
  why22: 's22:why', pay22: 's22:pay', wait22: 's22:wait',
  sell23: 's23:sell', next23: 's23:next', more23: 's23:more',
  chain24: 's24:chain', every24: 's24:every', money24: 's24:money', last24: 's24:last',
  safe25: 's25:safe', grows25: 's25:grows', winning25: 's25:winning',
}
const COL = [D.teal, D.pinkD, D.butterD, D.lilac, D.inkSoft]
const Frenzy: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s22') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const price = f >= t.ten19 - 2 ? '$10 MILLION' : f >= t.five19 - 2 ? '$5 MILLION' : f >= t.two19 - 2 ? '$2 MILLION' : '$1 MILLION'
  const r = f >= t.ten19 - 2 ? 250 : f >= t.five19 - 2 ? 200 : f >= t.two19 - 2 ? 160 : 130
  const rr = r
  const crowd = Math.round(lerp(0, 7, span(f, t.street18, t.bakeries18 + 10)))
  // # B: the deed moves buyer 0 → 1 → 2 → 3 on three spoken steps
  const steps = [t.why22, t.pay22, t.sell23]
  const pd = steps.reduce((acc, s0) => acc + easeInOut(span(f, s0, s0 + 14)), 0)
  const px = (i: number) => 340 + i * 330
  return (
    <g>
      <DDefs />
      <Street f={f} />
      {A > 0 && <g opacity={A}>
        <Bakery x={560} y={900} s={0.75} f={f} busy={1} />
        {Array.from({ length: crowd }, (_, k) => <Dot key={k} x={1150 + (k % 4) * 150 + (k > 3 ? 70 : 0)} y={k > 3 ? 1010 : 930} s={1.2} color={COL[k % 5]} mood={1} />)}
        <SoapBubble x={560} y={380} r={rr * 0.75} f={f} o={on(f, t.two19 - 4, 8)}>
          <PriceTag x={560} y={380} text={price} s={0.7} />
        </SoapBubble>
        {f < t.two19 - 4 && <PriceTag x={560} y={380} text="$1 MILLION" s={0.7} />}
        <Coins x={900} y={960} n={3} rx={50} o={on(f, t.still20 - 4, 8)} />
        <Tag x={1450} y={560} text="STILL $50,000 A YEAR" size={46} bg={D.green} o={on(f, t.still20 - 2, 8) * (1 - on(f, t.ten21 - 6, 8))} />
        <Tag x={1450} y={560} text="200 YEARS TO EARN IT BACK" size={46} bg={D.red} o={on(f, t.hundred21 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Bakery x={1640} y={560} s={0.42} f={f} />
        {[0, 1, 2, 3].map((i) => { const sold = pd > i + 0.5
          return <g key={i}>
            <Dot x={px(i)} y={1000} s={1.6} color={COL[i]} mood={sold ? 1 : i === 3 && f >= t.last24 ? -1 : 0} />
            <Tag x={px(i)} y={680} text={['$1M', '$2M', '$5M', '$10M'][i]} size={44} bg={D.red} o={i === 0 ? 1 : on(f, steps[i - 1] - 2, 8)} />
            {sold && <Coins x={px(i) + 75} y={1000} n={2} rx={30} />}
          </g> })}
        <Deed x={px(0) + pd * 330 + 50} y={860} s={0.6} r={-6} title="BAKERY" />
        <g opacity={on(f, t.next23 - 2, 8)}><path d={`M${px(4) - 40} 1000 q0 -110 40 -110 q40 0 40 110 Z`} fill="none" stroke={D.inkL} strokeWidth={5} strokeDasharray="14 10" /><circle cx={px(4)} cy={850} r={36} fill="none" stroke={D.inkL} strokeWidth={5} strokeDasharray="14 10" /><Tag x={px(4)} y={680} text="NEXT BUYER?" size={40} bg={D.inkSoft} /></g>
        <Tag x={800} y={420} text="EVERY BUYER MADE MONEY..." size={46} bg={D.green} o={on(f, t.every24 - 2, 8)} />
        <Tag x={1180} y={530} text="EXCEPT THE LAST ONE" size={46} bg={D.red} o={on(f, t.last24 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.street18, 'THE STREET GETS EXCITED', D.ink, 100], [t.why22, 'WHY PAY THAT?', D.ink, 110], [t.chain24, 'THE CHAIN OF BUYERS', D.ink, 100], [t.safe25, 'IT FEELS SAFE WHILE IT GROWS', D.ink, 96]]} />
      <Mark f={f} at={(EXTRA['dc-frenzy'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_FRENZY = makePiece('dc-frenzy', "The street gets excited: a crowd gathers outside the bakery and the price tag above it jumps $2 million → $5 million → $10 million on the spoken offers while a soap bubble swells around the tag; a coin stack by the door stays the same (still $50,000 a year; 200 years to earn it back); then a chain of five buyers passes the bakery deed hand to hand, each paying more ($1M, $2M, $5M, $10M), every seller smiling with a coin stack, the last one frowning beside a question mark: every buyer made money... except the last one", {
  mood: 'light', Component: Frenzy, beats: [...Object.values(K), ...(EXTRA['dc-frenzy'] ?? [])],
  sfx: [['s19:two', 'pop', 0.06], ['s19:five', 'pop', 0.06], ['s19:ten', 'pop', 0.06]] })
