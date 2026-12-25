// ---------------------------------------------------------------- s19–s21: the warning — and the loop.
// A) the canyon at dusk light: BRANNAN'S STORE again; a WARNING plank swings in; the coin stack beside the store blows away
//    coin by coin and the store's windows go dark (LOST MOST OF IT · DIED 1889 WITH LITTLE LEFT). B) a podium of honour for
//    the shovel seller (A GREAT SPOT) cracks under it (EVEN THE SELLER CAN LOSE IT ALL). C) the loop: a covered wagon rolls
//    in again with diggers rushing past toward the stream; a big pointing sign spins round to the store: WHO'S SELLING THE
//    SHOVELS?
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Canyon, Vig, Headline, Plank, Store, Wagon, Shovel, Coin, Glint, win, CX, FLOOR, WHITE, GOLD, GOLD2, INK, RED, GREEN, WOOD, WOOD2, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), warning = c('s19:warning'), sam = c('s19:sam'), lost = c('s19:lost'), fortune = c('s19:fortune'), died = c('s19:died'), little = c('s19:little'), left = c('s19:left')
  const selling = c('s20:selling'), great = c('s20:great'), spot = c('s20:spot'), even = c('s20:even'), seller = c('s20:seller'), lose = c('s20:lose'), all = c('s20:all')
  const next = c('s21:next'), everyone = c('s21:everyone'), rushing = c('s21:rushing'), ask = c('s21:ask'), question = c('s21:question'), miners = c('s21:miners'), n1849 = c('s21:1849'), forgot = c('s21:forgot'), whos = c("s21:who's"), shovels = c('s21:shovels')

  const A = win(f, s19 - 2, selling - 4), B = win(f, selling - 4, next - 4), Cc = on(f, next - 4, 8)
  const blow = on(f, lost - 4, 30)
  const crack = on(f, lose - 4, 10)
  const rushers: Beat[] = [[next - 4, 'runA', 'smiling', 'runB', 8]]
  const spin = on(f, whos - 6, 14)
  return (
    <g>
      <Canyon f={f} id="gr-end" />
      <rect x={-40} y={-40} width={1160} height={2000} fill="#5A2A10" opacity={0.12 * A} />
      {/* # A) Brannan lost most of his fortune */}
      {A > 0.001 && <g opacity={A}>
        <Store x={640} y={FLOOR} s={0.7} sign="BRANNAN'S STORE" />
        <rect x={640 - 0.7 * 220} y={FLOOR - 0.7 * 250} width={0.7 * 120} height={0.7 * 90} fill={INK} opacity={0.7 * on(f, died, 14)} />
        <rect x={640 + 0.7 * 100} y={FLOOR - 0.7 * 250} width={0.7 * 120} height={0.7 * 90} fill={INK} opacity={0.7 * on(f, died, 14)} />
        {Array.from({ length: 12 }, (_, k) => { const o = 1 - on(f, lost - 4 + k * 3, 10), dx = on(f, lost - 4 + k * 3, 20) * (300 + k * 20)
          return <Coin key={k} x={200 + (k % 4) * 60 - dx} y={900 - Math.floor(k / 4) * 46 - dx * 0.4} s={0.5} o={o} /> })}
        <g opacity={on(f, warning - 4, 6)} transform={`translate(260 620) rotate(${8 * Math.sin((f - warning) / 6)})`}><Plank x={0} y={0} t="WARNING" col={RED} tc={WHITE} size={60} s={pop(f, warning - 4)} /></g>
        <g opacity={on(f, fortune, 6)}><Plank x={640} y={540} t="LOST MOST OF IT" col={INK} size={48} s={pop(f, fortune)} /></g>
        <g opacity={on(f, died, 6)}><Plank x={640} y={640} t="DIED 1889, LITTLE LEFT" col={WOOD} size={40} s={pop(f, died)} /></g>
        <Glint f={f} at={sam} x={640} y={FLOOR - 340} col={GOLD} />
        <Glint f={f} at={little} x={260} y={900} col={WHITE} />
        <Glint f={f} at={left} x={400} y={860} col={GOLD} />
      </g>}
      {/* # B) a great spot — but even the seller can lose it all */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(${CX} ${FLOOR})`}>
          <rect x={-200} y={-160} width={200 - 12 * crack} height={160} fill={GOLD} stroke={GOLD2} strokeWidth={5} transform={`rotate(${-6 * crack} -200 0)`} />
          <rect x={12 * crack} y={-160} width={200} height={160} fill={GOLD} stroke={GOLD2} strokeWidth={5} transform={`rotate(${6 * crack} 200 0)`} />
          <text y={-60} textAnchor="middle" fill={INK} style={TXT(60, 4)} opacity={1 - crack}>No.1</text>
          <path d={`M0 -160 L-20 -110 L14 -70 L-10 -20 L6 0`} fill="none" stroke={INK} strokeWidth={6} opacity={crack} />
        </g>
        <Person f={f} who="owner" beats={[[selling - 4, 'celebrate', 'smiling'], [even, 'nervous', 'worried'], [lose, 'shock', 'shocked']]} x={CX} y={FLOOR - 160 + 30 * crack} s={0.6} />
        <Shovel x={CX + 140} y={FLOOR - 170} s={0.5} r={20} o={1 - crack * 0.6} />
        <g opacity={on(f, great, 6) * (1 - on(f, even, 6))}><Plank x={CX} y={560} t="A GREAT SPOT" col={GREEN} tc={WHITE} size={56} s={pop(f, great)} /></g>
        <g opacity={on(f, lose, 6)}><Plank x={CX} y={560} t="EVEN THE SELLER CAN LOSE" col={RED} tc={WHITE} size={46} s={pop(f, lose)} /></g>
        <Glint f={f} at={spot} x={CX + 200} y={FLOOR - 200} col={GOLD} />
        <Glint f={f} at={seller} x={CX - 200} y={FLOOR - 300} col={WHITE} />
        <Glint f={f} at={all} x={CX} y={FLOOR - 120} col={RED} />
      </g>}
      {/* # C) the loop: who's selling the shovels? */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Store x={790} y={FLOOR} s={0.5} sign="SHOVELS" />
        <Wagon x={lerp(-260, 160, on(f, next - 4, 30))} y={FLOOR} s={0.6} f={f} />
        {[0, 1, 2].map((k) => <Person key={k} f={f} who={['hero', 'worker', 'buyer'][k]} beats={rushers} x={lerp(-100 - k * 80, 520 + k * 40, span(f, rushing - 6 + k * 4, rushing + 40 + k * 4))} y={FLOOR} s={0.46} o={on(f, everyone - 4, 6)} />)}
        <g opacity={on(f, n1849 - 4, 6) * (1 - on(f, whos - 6, 6))}><Plank x={CX} y={560} t="THE MINERS OF 1849 FORGOT…" col={WOOD} size={44} s={pop(f, n1849 - 4)} /></g>
        <g transform={`translate(${CX} 760) rotate(${lerp(-180, 0, spin)})`} opacity={on(f, whos - 6, 6)}>
          <path d="M-280 -60 L200 -60 L280 0 L200 60 L-280 60 Z" fill={GOLD} stroke={GOLD2} strokeWidth={6} />
          <text x={-30} y={22} textAnchor="middle" fill={INK} style={TXT(56, 3)}>WHO SELLS THE SHOVELS?</text>
        </g>
        <Glint f={f} at={ask} x={CX + 260} y={600} col={GOLD} />
        <Glint f={f} at={question} x={CX - 260} y={640} col={WHITE} />
        <Glint f={f} at={miners} x={300} y={FLOOR - 200} col={GOLD} />
        <Glint f={f} at={forgot} x={CX} y={500} col={WHITE} />
        <Glint f={f} at={shovels} x={790} y={FLOOR - 300} col={GOLD} />
      </g>}
      <Vig id="gr-end" k={0.22} />
      <Headline f={f} lines={[[s19, 'A WARNING', RED, 120], [selling, 'SELLING SHOVELS', INK, 116], [next, 'NEXT GOLD RUSH?', INK, 116]]} />
    </g>
  )
}

export const GR_END = makePiece('gr-end', 'The ending in the canyon under a warmer dusk tint: BRANNAN\'S STORE with a swinging red WARNING plank as its coin stack blows away coin by coin and its windows go dark (LOST MOST OF IT, DIED 1889, LITTLE LEFT); a gold No.1 podium with the shovel seller celebrating on top (A GREAT SPOT) cracks in two and he wobbles (EVEN THE SELLER CAN LOSE); last a covered wagon rolls in again and diggers run toward the stream (THE MINERS OF 1849 FORGOT…) as a big gold arrow sign spins round to point at a SHOVELS store (WHO SELLS THE SHOVELS?).', {
  canvas: 'tall', mood: 'light', Component: End,
  beats: ["s19", "s19:warning", "s19:sam", "s19:lost", "s19:fortune", "s19:died", "s19:little", "s19:left", "s20:selling", "s20:great", "s20:spot", "s20:even", "s20:seller", "s20:lose", "s20:all", "s21:next", "s21:everyone", "s21:rushing", "s21:ask", "s21:question", "s21:miners", "s21:1849", "s21:forgot", "s21:who's", "s21:shovels"],
  sfx: [['s19:warning', 'thud', 0.2], ['s19:lost', 'whoosh', 0.2], ['s20:lose', 'crack', 0.25], ['s21:shovels', 'ding', 0.25]] })
