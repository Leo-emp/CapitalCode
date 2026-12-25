// ---------------------------------------------------------------- s26–s31: what a bubble is — and what it isn't
// A) s26–s28 a big soap bubble holds the $10 MILLION tag high above the little bakery, which still shows its
//            $50,000 A YEAR stack; on "doesn't show up" an empty dashed buyer outline appears; on "falls" the bubble
//            POPS and the tag drops back down to $1 MILLION; the last buyer beside it holds the deed, frowning: THE LOSS.
// B) s29–s30 two side-by-side panels: NOT A BUBBLE — the price line and the profit line fall together; A BUBBLE — the
//            price line races far above a flat profit line, the gap between them shaded pink and labelled THE GAP.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bakery, Coins, D, DDefs, DGrain, Deed, Dot, Mark, PriceTag, SoapBubble, Street, Tag, cues, draw, fadeIn, scene } from './kit'

const K = {
  bubble26: 's26:bubble', price26: 's26:price', rising26: 's26:rising', someone26: 's26:someone', earning26: 's26:earning',
  works27: 's27:works', next27: 's27:next', show27: 's27:show',
  falls28: 's28:falls', profits28: 's28:profits', support28: 's28:support', last28: 's28:last', loss28: 's28:loss',
  not29: 's29:not', fall29: 's29:fall', profits29: 's29:profits', bad29: 's29:bad', isnt29: "s29:isn't", bubble29: 's29:bubble#2',
  gap30: 's30:gap', racing30: 's30:racing', ahead30: 's30:ahead', underneath30: 's30:underneath',
  bakery31: 's31:bakery', steps31: 's31:steps',
}
const Pop: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s29') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const pop = span(f, t.falls28 - 4, t.falls28 + 10), drop = easeInOut(span(f, t.falls28, t.support28 + 6))
  const p1 = span(f, t.fall29 - 10, t.bad29), p2 = span(f, t.racing30 - 10, t.ahead30 + 10)
  return (
    <g>
      <DDefs />
      <Street f={f} />
      {A > 0 && <g opacity={A}>
        <Bakery x={760} y={900} s={0.7} f={f} />
        <Coins x={1020} y={960} n={3} rx={46} /><Tag x={1020} y={1040} text="$50,000 A YEAR" size={32} bg={D.green} o={on(f, t.earning26 - 4, 8)} />
        <SoapBubble x={760} y={lerp(380, 480, drop)} r={170} f={f} pop={pop}>
          <PriceTag x={760} y={lerp(380, 480, drop)} text={pop > 0.5 ? '$1 MILLION' : '$10 MILLION'} s={0.75} />
        </SoapBubble>
        {pop >= 0.98 && <PriceTag x={760} y={lerp(380, 480, drop)} text="$1 MILLION" s={0.75} />}
        <g opacity={on(f, t.next27 - 4, 8) * (1 - on(f, t.falls28 - 4, 8))}><path d="M1360 1000 q0 -110 40 -110 q40 0 40 110 Z" fill="none" stroke={D.inkL} strokeWidth={5} strokeDasharray="14 10" /><circle cx={1400} cy={850} r={36} fill="none" stroke={D.inkL} strokeWidth={5} strokeDasharray="14 10" /><Tag x={1400} y={700} text="NO NEXT BUYER" size={40} bg={D.inkSoft} /></g>
        <g opacity={on(f, t.last28 - 4, 8)}><Dot x={1400} y={1000} s={1.6} color={D.inkSoft} mood={-1} /><Deed x={1480} y={880} s={0.55} r={8} title="BAKERY" /><Tag x={1400} y={700} text="LAST BUYER: THE LOSS" size={42} bg={D.red} o={on(f, t.loss28 - 2, 8)} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        {[{ x: 500, ok: true }, { x: 1420, ok: false }].map(({ x, ok }) => <g key={x} opacity={ok ? on(f, t.not29 - 4, 10) : on(f, t.gap30 - 6, 10)}>
          <rect x={x - 380} y={320} width={760} height={520} rx={24} fill={D.paper} stroke={D.creamDD} strokeWidth={4} />
          <line x1={x - 330} y1={780} x2={x + 330} y2={780} stroke={D.inkL} strokeWidth={4} />
          {ok ? <g>
            <path d={`M${x - 320} 440 C${x - 150} 450 ${x} 560 ${x + 320} 650`} stroke={D.red} strokeWidth={10} fill="none" style={draw(p1, 800)} />
            <path d={`M${x - 320} 560 C${x - 150} 570 ${x} 650 ${x + 320} 730`} stroke={D.green} strokeWidth={10} fill="none" style={draw(p1, 800)} />
          </g> : <g>
            <path d={`M${x - 320} 700 C${x - 100} 690 ${x + 100} 640 ${x + 320} 380 L${x + 320} 700 Z`} fill={D.pinkL} opacity={0.7 * on(f, t.ahead30, 10)} />
            <path d={`M${x - 320} 700 C${x - 100} 690 ${x + 100} 640 ${x + 320} 380`} stroke={D.red} strokeWidth={10} fill="none" style={draw(p2, 800)} />
            <path d={`M${x - 320} 700 H${x + 320}`} stroke={D.green} strokeWidth={10} fill="none" style={draw(p2, 700)} />
            <Tag x={x + 170} y={620} text="THE GAP" size={44} bg={D.pinkD} o={on(f, t.ahead30 - 2, 8)} />
          </g>}
          <Tag x={x - 230} y={360} text="PRICE" size={34} bg={D.red} /><Tag x={x - 230} y={420} text="PROFIT" size={34} bg={D.green} />
          <Tag x={x} y={900} text={ok ? 'FALLING PROFITS: NOT A BUBBLE' : 'PRICE RACES AHEAD: A BUBBLE'} size={40} bg={ok ? D.inkSoft : D.red} />
        </g>)}
      </g>}
      <Headline f={f} lines={[[t.bubble26, "THAT'S A BUBBLE", D.ink, 110], [t.works27, 'UNTIL NOBODY NEW SHOWS UP', D.ink, 96], [t.not29, 'WHAT A BUBBLE IS NOT', D.ink, 100], [t.gap30, "IT'S ABOUT THE GAP", D.ink, 100]]} />
      <Mark f={f} at={(EXTRA['dc-pop'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_POP = makePiece('dc-pop', "What a bubble is: a big soap bubble holds the $10 million tag high above the little bakery, which still earns $50,000 a year; an empty dashed outline (no next buyer); the bubble pops and the tag drops back to $1 million while the last buyer holds the deed, frowning (the loss); then two panels: price and profit lines falling together (falling profits: not a bubble) and a price line racing above a flat profit line with the pink gap shaded (price races ahead: a bubble)", {
  mood: 'light', Component: Pop, beats: [...Object.values(K), ...(EXTRA['dc-pop'] ?? [])],
  sfx: [['s28:falls', 'crack', 0.08]] })
