// ---------------------------------------------------------------- s96–s101: what the whole company is valued at
// One market-hall drawing that transforms on the maths:
//  s96  one share ticket on a stand: 1 SHARE ≈ $397 (NOV 12, 2026).
//  s97  the ticket multiplies into a wall of tickets: × 3.95 BILLION SHARES.
//  s98  the wall melts into one giant gold tower: ≈ $1.57 TRILLION.
//  s99  beside it a small coin stack: PROFIT, LAST 12 MONTHS ≈ $3.2 BILLION.
//  s100 the tower turns into a ratio, drawn to scale: a $1 coin of profit vs a $490 column of price.
//  s101 next to it the S&P 500 average: $1 vs a short $26 column (to the same scale).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Coin, CoinStack, Mark, MarketHall, Tag, TDefs, TGrain, T, cues, fadeIn, scene } from './kit'

const K = {
  november96: 's96:november', share96: 's96:share', cost96: 's96:cost', ninetyseven96: 's96:ninetyseven',
  three97: 's97:three', billion97: 's97:billion', shares97: 's97:shares',
  multiply98: 's98:multiply', company98: 's98:company', valued98: 's98:valued', trillion98: 's98:trillion',
  profit99: 's99:profit', twelve99: 's99:twelve', months99: 's99:months', billion99: 's99:billion',
  divide100: 's100:divide', value100: 's100:value', paying100: 's100:paying', ninety100: 's100:ninety', every100: 's100:every', earns100: 's100:earns',
  average101: 's101:average', big101: 's101:big', twentysix101: 's101:twentysix',
}
const Ticket: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-70} width={240} height={140} rx={14} fill={T.paperL} stroke={T.red} strokeWidth={6} /><circle cx={-120} cy={0} r={18} fill={T.paper} /><circle cx={120} cy={0} r={18} fill={T.paper} />
    <text x={0} y={-12} textAnchor="middle" fill={T.red} style={{ font: '400 44px "Bebas Neue"', letterSpacing: 3 }}>1 TESLA SHARE</text><text x={0} y={46} textAnchor="middle" fill={T.ink} style={{ font: '400 52px "Bebas Neue"' }}>$397</text></g>
)

const Price: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s100') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const many = on(f, t.three97 - 2, 16), melt = on(f, t.multiply98 - 2, 20)
  const tower = easeInOut(span(f, t.multiply98, t.trillion98 + 6))
  const H = 560, PXd = H / 490 // # px per dollar of price per $1 profit
  const col = (v: number, at: number) => v * PXd * easeInOut(span(f, at - 4, at + 18))
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <MarketHall />
        {many < 0.99 && <Ticket x={760} y={520} s={1.3} o={on(f, t.share96 - 4, 8) * (1 - many)} />}
        {many > 0.01 && melt < 0.99 && <g opacity={many * (1 - melt)}>{Array.from({ length: 48 }, (_, k) => <Ticket key={k} x={400 + (k % 8) * 100} y={330 + Math.floor(k / 8) * 95} s={0.36} o={on(f, t.three97 - 2 + k * 0.4, 6)} />)}</g>}
        <Tag x={760} y={920} text={many > 0.5 ? '× 3.95 BILLION SHARES' : 'NOV 12, 2026'} size={48} bg={many > 0.5 ? T.ink : T.blue} o={on(f, t.november96 - 2, 8) * (1 - melt)} />
        {melt > 0.01 && <g opacity={melt}>
          <rect x={620} y={900 - 560 * tower} width={280} height={560 * tower} rx={18} fill="url(#tz-gold)" /><rect x={644} y={920 - 560 * tower} width={34} height={Math.max(0, 560 * tower - 40)} rx={14} fill="#fff" opacity={0.3} />
          <Tag x={760} y={960} text="≈ $1.57 TRILLION VALUE" size={50} bg={T.sunD} o={on(f, t.trillion98 - 2, 8)} />
        </g>}
        <g opacity={on(f, t.profit99 - 2, 8)}><CoinStack x={1340} y={880} n={Math.round(lerp(0, 4, on(f, t.twelve99, 14)))} rx={110} /><Tag x={1340} y={960} text="PROFIT, 12 MONTHS ≈ $3.2B" size={44} bg={T.green} o={on(f, t.billion99 - 2, 8)} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <MarketHall />
        <line x1={300} y1={900} x2={1620} y2={900} stroke={T.ink} strokeWidth={5} />
        {/* Tesla: $1 profit vs $490 price */}
        <Coin x={480} y={840} r={56} label="$1" o={on(f, t.every100 - 4, 8)} />
        <rect x={600} y={900 - col(490, t.ninety100)} width={180} height={col(490, t.ninety100)} rx={12} fill="url(#tz-gold)" />
        <Tag x={620} y={960} text="TESLA" size={46} bg={T.red} o={on(f, t.paying100 - 4, 8)} />
        <Tag x={690} y={900 - col(490, t.ninety100) - 50} text="$490" size={56} bg={T.sunD} o={on(f, t.ninety100, 8)} />
        {/* the S&P 500 average: $1 vs $26 */}
        <g opacity={on(f, t.average101 - 4, 8)}>
          <Coin x={1160} y={840} r={56} label="$1" />
          <rect x={1280} y={900 - col(26, t.twentysix101)} width={180} height={col(26, t.twentysix101)} rx={8} fill={T.blue} />
          <Tag x={1300} y={960} text="S&P 500 AVERAGE" size={46} bg={T.blue} />
          <Tag x={1370} y={900 - col(26, t.twentysix101) - 50} text="$26" size={56} bg={T.blueD} o={on(f, t.twentysix101, 8)} />
        </g>
        <Tag x={1330} y={420} text="PRICE PER $1 OF YEARLY PROFIT" size={42} bg={T.ink} o={on(f, t.divide100 + 4, 8)} />
      </g>}
      <Headline f={f} lines={[[t.november96, 'WHAT IS TESLA WORTH?', T.ink, 100], [t.divide100, 'PRICE vs PROFIT', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-price'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_PRICE = makePiece('tz-price', "What Tesla is valued at, in a market hall: one share ticket, $397 on Nov 12, 2026; it multiplies into a wall of tickets, × 3.95 billion shares; the wall melts into one giant gold tower, about $1.57 trillion; beside it a small coin stack, profit over the last 12 months about $3.2B; then to scale: a $1 profit coin next to a tall $490 gold column for Tesla, and a $1 coin next to a short $26 blue column for the S&P 500 average", {
  mood: 'light', Component: Price, beats: [...Object.values(K), ...(EXTRA['tz-price'] ?? [])],
  sfx: [['s96:ninetyseven', 'ding', 0.08], ['s97:billion', 'swish', 0.1], ['s98:trillion', 'riser', 0.06], ['s100:ninety', 'thump', 0.1], ['s101:twentysix', 'pop', 0.08]] })
