// ---------------------------------------------------------------- s75–s81: how much Tesla kept, and how big it got
// A) s75–s78  the same $100 note; on "four" it splits: a tiny $4 gold end stays, the other $96 slides away into a
//             COSTS bin; labels: $3.79B PROFIT ON $94.8B OF SALES; then two coin stacks, 2024 vs 2025: about half.
// B) s79      size, to scale by area: a tiny square for 2009 sales ($112M) beside a huge square for the last twelve
//             months ($103.6B) — more than 900 times bigger.
// C) s80–s81  a giant car factory with a glowing battery growing inside it; then a price tag swings over it with a
//             question mark: BUT THE PRICE?
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { BigBattery, CoinStack, Drafting, Factory, Mark, PriceTag, Road, Tag, TDefs, TGrain, T, cues, fadeIn, scene } from './kit'

const K = {
  same75: 's75:same', hundred75: 's75:hundred', keep75: 's75:keep', profit75: 's75:profit',
  four76: 's76:four', dollars76: 's76:dollars',
  three77: 's77:three', billion77: 's77:billion', ninetyfour77: 's77:ninetyfour', ninetyfive77: 's77:ninetyfive', sales77: 's77:sales',
  half78: 's78:half', kept78: 's78:kept', year78: 's78:year', before78: 's78:before',
  twelve79: 's79:twelve', months79: 's79:months', passed79: 's79:passed', nine79: 's79:nine', times79: 's79:times', took79: 's79:took', nineB79: 's79:nine#2',
  giant80: 's80:giant', car80: 's80:car', energy80: 's80:energy', growing80: 's80:growing',
  price81: 's81:price', about81: 's81:about',
}

const Profit: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const A1 = c('s78') - 4, AB = c('s79') - 4, BC = c('s80') - 4
  const A = scene(f, -20, A1), A2 = scene(f, A1, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const cut = easeInOut(span(f, t.four76 - 2, t.four76 + 16))
  const W = 1400, X = 260
  const s25 = Math.round(lerp(0, 3794 / 7091 * 16, on(f, t.half78 - 4, 14))), s24 = 16
  const big = 640, small = big / Math.sqrt(925)
  const grow = easeInOut(span(f, t.twelve79, t.passed79 + 10))
  const bat = on(f, t.energy80 - 2, 16)
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <Drafting />
        <g opacity={on(f, t.same75 - 6, 8)}>
          <g transform={`translate(${lerp(0, 120, cut)} ${lerp(0, 380, cut)})`} opacity={1 - cut * 0.35}>
            <rect x={X} y={330} width={W * 0.96} height={200} rx={16} fill="#BFE3C4" stroke={T.greenD} strokeWidth={5} />
            <text x={X + W * 0.48} y={460} textAnchor="middle" fill={T.greenD} style={{ font: '400 110px "Bebas Neue"' }}>{cut > 0.5 ? '$96 · COSTS' : '$100 TAKEN IN'}</text>
          </g>
          <g transform={`translate(${lerp(0, 60, cut)} 0)`}><rect x={X + W * 0.96 + 6 * cut} y={330} width={W * 0.04 + 0.01} height={200} rx={8} fill={cut > 0.05 ? 'url(#tz-gold)' : '#BFE3C4'} stroke={cut > 0.05 ? T.sunD : T.greenD} strokeWidth={5} /></g>
          <Tag x={1640} y={270} text="$4 PROFIT" size={56} bg={T.sunD} o={on(f, t.four76, 8)} />
        </g>
        <Tag x={960} y={640} text="$3.79 BILLION PROFIT ON $94.8 BILLION OF SALES" size={46} bg={T.ink} o={on(f, t.three77 - 2, 8)} />
      </g>}
      {A2 > 0 && <g opacity={A2}>
        <Drafting />
        <CoinStack x={700} y={880} n={s24} rx={110} /><Tag x={700} y={960} text="2024: $7.09B" size={48} bg={T.ink} />
        <CoinStack x={1220} y={880} n={s25} rx={110} /><Tag x={1220} y={960} text="2025: $3.79B" size={48} bg={T.red} o={on(f, t.half78 - 4, 8)} />
        <Tag x={1220} y={420} text="ABOUT HALF" size={56} bg={T.red} o={on(f, t.half78, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        <rect x={360} y={880 - small} width={small} height={small} fill={T.red} opacity={on(f, t.nineB79 - 16, 8)} />
        <Tag x={380} y={960} text="2009: $112M" size={46} bg={T.ink} o={on(f, t.nineB79 - 16, 8)} />
        <rect x={1180 - big * grow / 2} y={880 - big * grow} width={big * grow} height={big * grow} rx={10} fill={T.green} opacity={0.9} />
        <Tag x={1180} y={960} text="LAST 12 MONTHS: $103.6B" size={46} bg={T.greenD} o={on(f, t.twelve79, 8)} />
        <Tag x={1180} y={880 - big / 2} text="900+ TIMES BIGGER" size={60} bg={T.ink} o={on(f, t.times79 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Road f={f} />
        <Factory x={800} y={850} s={0.95} sign="TESLA" lit={1} />
        <g opacity={bat} transform={`translate(1560 850) scale(${0.3 + 0.35 * bat}) translate(-1560 -850)`}><BigBattery x={1560} y={850} s={1} charge={0.4 + 0.5 * bat} /><Tag x={1560} y={60} text="ENERGY" size={60} bg={T.green} /></g>
        <Tag x={960} y={330} text="A CAR GIANT, AN ENERGY BUSINESS INSIDE" size={46} bg={T.blue} o={on(f, t.growing80 - 4, 8) * (1 - on(f, t.price81 - 4, 8))} />
        <g opacity={on(f, t.price81 - 2, 8)} transform={`rotate(${Math.sin(f / 12) * 6} 800 240)`}><line x1={800} y1={240} x2={800} y2={300} stroke={T.ink} strokeWidth={4} /><PriceTag x={720} y={350} text="PRICE = ?" s={1} r={0} /></g>
      </g>}
      <Headline f={f} lines={[[t.same75, 'HOW MUCH IT KEPT', T.ink, 100], [t.half78, 'PROFIT, HALVED', T.ink, 100], [t.twelve79, 'HOW BIG IT GOT', T.ink, 100], [t.giant80, 'TESLA TODAY', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-profit'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_PROFIT = makePiece('tz-profit', 'How much Tesla kept: the $100 note splits into a tiny gold $4 profit end and a $96 costs part that slides away ($3.79B profit on $94.8B of sales); coin stacks 2024 $7.09B vs 2025 $3.79B, about half; squares to scale by area, a tiny 2009 $112M square beside a huge green last-12-months $103.6B square, 900+ times bigger; a giant Tesla factory with a glowing battery growing inside; a swinging PRICE = ? tag', {
  mood: 'light', Component: Profit, beats: [...Object.values(K), ...(EXTRA['tz-profit'] ?? [])],
  sfx: [['s76:four', 'coin', 0.12], ['s78:half', 'thud', 0.08], ['s79:times', 'ding', 0.08], ['s80:energy', 'riser', 0.06], ['s81:price', 'tick', 0.08]] })
