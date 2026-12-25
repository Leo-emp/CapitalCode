// ---------------------------------------------------------------- s19–s21: saved twice — and the loop.
// A) the Scandi home: the flat box in the middle; two coins pop out of it on the words — SHIPPING, BUILDING (SAVED TWICE) —
//    then a heart rises above them (AND YOU LIKE IT MORE). B) a doorway counter clicks up: 736 MILLION STORE VISITS, and a
//    stack of flat boxes grows beside it: ≈ €39 BILLION SOLD (YEAR TO AUG 2025, IKEA'S BIGGEST RETAILER). C) the loop: you
//    on the floor with the tiny hex key and the finished bookcase; a blueprint-style tag pins on you: PART OF THE BUSINESS PLAN.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Home, Vig, Headline, Label, FlatBox, Bookcase, HexKey, Coin, Heart, Glint, win, CX, FLOOR, WHITE, BLUE, BLUE2, SUN, SUN2, INK, RED, GREEN, SAGE, BOX, BOX2, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), saves = c('s19:saves'), twice = c('s19:twice'), shipping = c('s19:shipping'), building = c('s19:building'), makes = c('s19:makes'), like = c('s19:like'), bought = c('s19:bought')
  const year = c('s20:year'), august = c('s20:august'), biggest = c('s20:biggest'), counted = c('s20:counted'), n736 = c('s20:736'), visits = c('s20:visits'), sold = c('s20:sold'), n39 = c('s20:39'), goods = c('s20:goods')
  const next = c('s21:next'), floor = c('s21:floor'), hex = c('s21:hex'), remember = c('s21:remember'), bookcase = c('s21:bookcase'), part = c('s21:part'), plan = c('s21:plan')

  const A = win(f, s19 - 2, c('s20') - 4), B = win(f, c('s20') - 4, next - 4), Cc = on(f, next - 4, 8)
  const visitsN = Math.round(736 * span(f, counted - 4, n736 + 14))
  const stack = Math.min(12, Math.max(0, Math.floor((f - sold + 6) / 2)))
  const me: Beat[] = [[next - 4, 'reachDown', 'smiling'], [hex, 'type', 'thinking'], [part, 'celebrate', 'smiling']]
  const hp = hand(f, me, 260, FLOOR, 0.76)
  return (
    <g>
      <Home f={f} id="ik-end" />
      {A > 0.001 && <g opacity={A}>
        <FlatBox x={CX} y={1080} s={1.6 * pop(f, s19 - 2)} open={on(f, saves, 12)} />
        <g opacity={on(f, shipping - 4, 6)} transform={`translate(${lerp(CX, 260, on(f, shipping - 4, 14))} ${lerp(1040, 760, on(f, shipping - 4, 14))})`}><Coin x={0} y={0} s={1.5} /><Label x={0} y={110} t="SHIPPING" col={BLUE} size={40} /></g>
        <g opacity={on(f, building - 4, 6)} transform={`translate(${lerp(CX, 740, on(f, building - 4, 14))} ${lerp(1040, 760, on(f, building - 4, 14))})`}><Coin x={0} y={0} s={1.5} /><Label x={0} y={110} t="BUILDING" col={SAGE} size={40} /></g>
        <g opacity={on(f, twice, 6)}><Label x={CX} y={560} t="SAVED TWICE" col={GREEN} size={60} s={pop(f, twice)} /></g>
        <g opacity={on(f, makes - 4, 6)}><Heart x={CX} y={760} s={1.6 * pop(f, makes - 4)} /></g>
        <g opacity={on(f, like, 6)}><Label x={CX} y={900} t="AND YOU LIKE IT MORE" col={RED} size={44} s={pop(f, like)} /></g>
        <Glint f={f} at={bought} x={CX + 140} y={700} col={WHITE} />
      </g>}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(300 ${FLOOR})`}>
          <rect x={-150} y={-520} width={300} height={520} rx={10} fill="#DCE8F2" stroke={BLUE} strokeWidth={8} />
          <rect x={-110} y={-480} width={220} height={480} fill={WHITE} opacity={0.6} />
          <rect x={-160} y={-640} width={320} height={110} rx={12} fill={INK} />
          <text y={-570} textAnchor="middle" fill={SUN} style={TXT(76)}>{`${visitsN}M`}</text>
        </g>
        <g opacity={on(f, visits, 6)}><Label x={300} y={490} t="STORE VISITS" col={BLUE} size={44} /></g>
        <g transform={`translate(740 ${FLOOR})`}>{Array.from({ length: stack }, (_, k) => <FlatBox key={k} x={0} y={-40 - k * 52} s={0.6} />)}</g>
        <g opacity={on(f, n39, 6)}><Label x={740} y={500} t="≈ €39 BILLION SOLD" col={GREEN} size={46} s={pop(f, n39)} /></g>
        <g opacity={on(f, august - 2, 6)}><Label x={CX} y={414} t={f >= biggest ? "YEAR TO AUG 2025 · IKEA'S BIGGEST RETAILER" : 'YEAR TO AUG 2025'} col={INK} size={30} /></g>
        <Glint f={f} at={year} x={300} y={FLOOR - 560} col={SUN} />
        <Glint f={f} at={goods} x={740} y={FLOOR - 400} col={WHITE} />
      </g>}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="investorF" beats={me} x={260} y={FLOOR} s={0.76} />
        <HexKey x={hp.x} y={hp.y + 10} s={0.6} r={-20 + 20 * Math.sin(f / 4)} o={on(f, hex - 4, 6)} />
        <Bookcase x={640} y={FLOOR} s={0.9} k={1} books={on(f, bookcase - 4, 20)} />
        <g opacity={on(f, floor, 6) * (1 - on(f, remember, 6))}><Label x={260} y={700} t="A TINY HEX KEY" col={INK} size={42} /></g>
        <g opacity={on(f, part - 2, 6)} transform={`translate(${CX} 560) rotate(-4) scale(${pop(f, part - 2)})`}>
          <rect x={-330} y={-70} width={660} height={140} rx={12} fill={BLUE} stroke={WHITE} strokeWidth={6} />
          <text y={24} textAnchor="middle" fill={WHITE} style={TXT(62, 4)}>{f >= plan ? 'PART OF THE BUSINESS PLAN' : 'PART OF THE…'}</text>
        </g>
        <Glint f={f} at={remember} x={640} y={FLOOR - 520} col={SUN} />
      </g>}
      <Vig id="ik-end" k={0.15} />
      <Headline f={f} lines={[[s19, 'THE FLAT BOX…', INK, 116], [c('s20'), 'AND IT ADDS UP', INK, 116], [next, 'NEXT TIME…', BLUE2, 120]]} />
    </g>
  )
}

export const IK_END = makePiece('ik-end', 'The ending in the Scandi home: a big flat box opens and two gold € coins pop out of it to either side (SHIPPING, BUILDING, SAVED TWICE) with a red heart rising between them (AND YOU LIKE IT MORE); a store doorway with a counter clicking up to 736M (STORE VISITS) beside a stack of flat boxes growing (≈ €39 BILLION SOLD, YEAR TO AUG 2025 · IKEA\'S BIGGEST RETAILER); last you on the floor with the tiny hex key next to the finished bookcase filling with books as a blue tag pins on: PART OF THE BUSINESS PLAN.', {
  canvas: 'tall', mood: 'light', Component: End,
  beats: ["s19", "s19:saves", "s19:twice", "s19:shipping", "s19:building", "s19:makes", "s19:like", "s19:bought", "s20:year", "s20:august", "s20:biggest", "s20:counted", "s20:736", "s20:visits", "s20:sold", "s20:39", "s20:goods", "s21:next", "s21:floor", "s21:hex", "s21:remember", "s21:bookcase", "s21:part", "s21:plan", "s20"],
  sfx: [['s19:shipping', 'coin', 0.2], ['s19:building', 'coin', 0.2], ['s20:736', 'tick', 0.2], ['s20:39', 'cash', 0.2], ['s21:plan', 'pop', 0.25]] })
