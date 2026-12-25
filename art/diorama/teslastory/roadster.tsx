// ---------------------------------------------------------------- s23–s27: step one, the Roadster (2008–2010)
// A) s23–s24  a sunny road: the first red Roadster rolls up to a buyer; then a map strip: a grey car body leaves the
//             LOTUS, ENGLAND shed, flies over the ocean to the TESLA, CALIFORNIA shed, where a battery and a motor drop
//             in and the body turns red.
// B) s25–s27  the Roadster on a showroom turntable with a $101,500 price tag (after a $7,500 tax break coupon); a
//             crowd of 24 people, only a few step forward; a counter rolls to 1,063 SOLD; then money in vs out:
//             a small green IN stack, a tall red OUT stack: LOST $83M IN 2008.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Car, CoinStack, Drafting, Mark, Mini, Odometer, PriceTag, Road, Tag, TDefs, TGrain, T, cues, fadeIn, scene, FLOOR, draw } from './kit'

const K = {
  roadster23: 's23:roadster', first23: 's23:first', buyers23: 's23:buyers',
  build24: 's24:build', whole24: 's24:whole', lotus24: 's24:lotus', england24: 's24:england', battery24: 's24:battery', motor24: 's24:motor',
  america25: 's25:america', cost25: 's25:cost', hundred25: 's25:hundred', tax25: 's25:tax',
  few26: 's26:few', march26: 's26:march', sold26: 's26:sold', sixtythree26: 's26:sixtythree',
  spent27: 's27:spent', more27: 's27:more', took27: 's27:took', alone27: 's27:alone', lost27: 's27:lost', million27: 's27:million',
}
const Shed: React.FC<{ x: number; y: number; name: string; color: string }> = ({ x, y, name, color }) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={6} rx={230} ry={16} fill="#000" opacity={0.14} />
    <rect x={-200} y={-220} width={400} height={220} fill={color} /><path d="M-230 -220 L0 -330 L230 -220 Z" fill={T.ink} opacity={0.85} /><rect x={-80} y={-150} width={160} height={150} fill="#5A473E" />
    <Tag x={0} y={60} text={name} size={40} bg={T.ink} /></g>
)

const Roadster: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const A1 = c('s24') - 4, AB = c('s25') - 4, B2 = c('s27') - 4
  const A = scene(f, -20, A1), A2 = scene(f, A1, AB), Bs = scene(f, AB, B2), B3 = fadeIn(f, B2)
  const roll = easeInOut(span(f, t.roadster23 - 10, t.buyers23 + 6))
  const fly = easeInOut(span(f, t.england24, t.battery24 - 4))
  const bodyX = lerp(470, 1450, fly), bodyY = lerp(700, 700, fly) - Math.sin(fly * Math.PI) * 260
  const painted = on(f, t.motor24 + 4, 14)
  const sold = Math.round(lerp(0, 1063, easeInOut(span(f, t.sold26 - 4, t.sixtythree26 + 6))))
  const spin = Math.sin(f / 40) * 0.08
  return (
    <g>
      <TDefs />
      {/* ---------------- A) the first Roadster reaches a buyer ---------------- */}
      {A > 0 && <g opacity={A}>
        <Road f={f} move={1 - roll} />
        <Car kind="roadster" x={lerp(-300, 1060, roll)} y={930} s={1.25} spin={f / 12 * (1 - roll * 0.9)} />
        <Person f={f} who="investorF" beats={[[0, 'idle', 'neutral'], [t.buyers23 - 6, 'celebrate', 'smiling']]} x={1600} y={1060} s={0.78} o={on(f, t.first23 - 4, 8)} />
        <Tag x={1600} y={560} text="EARLY 2008" size={44} bg={T.red} o={on(f, t.buyers23, 8)} />
      </g>}
      {/* ---------------- A2) built in England, finished in California ---------------- */}
      {A2 > 0 && <g opacity={A2}>
        <Drafting />
        <path d="M120 820 Q 520 760 960 840 T 1800 820 L1800 1000 L120 1000 Z" fill={T.blueLL} opacity={0.9} />
        {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${200 + k * 200} 900 q25 -14 50 0 t50 0`} stroke={T.blue} strokeWidth={4} fill="none" opacity={0.6} />)}
        <Shed x={420} y={760} name="LOTUS, ENGLAND" color="#DDE6EE" />
        <Shed x={1500} y={760} name="TESLA, CALIFORNIA" color="#F2D9D2" />
        <path d="M480 560 Q 960 260 1440 560" stroke={T.blue} strokeWidth={6} fill="none" strokeDasharray="18 16" style={{ opacity: on(f, t.england24 - 2, 8) }} />
        <g opacity={on(f, t.lotus24 - 4, 8)}><Car kind="roadster" x={bodyX} y={bodyY - 90} s={0.8} color={painted > 0 ? undefined : '#B9C3CF'} empty />
          {painted > 0.01 && <Car kind="roadster" x={bodyX} y={bodyY - 90} s={0.8} o={painted} />}</g>
        <g opacity={on(f, t.battery24 - 2, 8) * (1 - painted)}><rect x={1370} y={lerp(380, 590, on(f, t.battery24, 12))} width={160} height={40} rx={10} fill="url(#tz-cell)" /></g>
        <g opacity={on(f, t.motor24 - 2, 8) * (1 - painted)} transform={`translate(1560 ${lerp(380, 590, on(f, t.motor24, 12))})`}><circle r={32} fill="url(#tz-steel)" /><circle r={12} fill={T.steelD} /></g>
        <Tag x={1450} y={340} text="+ BATTERY + MOTOR" size={42} bg={T.green} o={on(f, t.battery24, 8)} />
      </g>}
      {/* ---------------- B) a $100k car, only a few buyers ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        <ellipse cx={560} cy={820} rx={330} ry={60} fill={T.ink} opacity={0.85} /><ellipse cx={560} cy={806} rx={310} ry={50} fill={T.inkSoft} />
        <g transform={`translate(560 806) scale(${1 - Math.abs(spin)} 1) translate(-560 -806)`}><Car kind="roadster" x={560} y={806} s={1.5} /></g>
        <PriceTag x={430} y={500} text="$101,500" s={1} o={on(f, t.hundred25 - 2, 8)} />
        <g opacity={on(f, t.tax25 - 2, 8)} transform="translate(560 960)"><rect x={-260} y={-40} width={520} height={80} rx={10} fill="#fff" stroke={T.green} strokeWidth={4} strokeDasharray="14 10" /><text x={0} y={16} textAnchor="middle" fill={T.greenD} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 2 }}>AFTER A $7,500 TAX BREAK</text></g>
        {Array.from({ length: 24 }, (_, k) => { const x = 1100 + (k % 8) * 92, y = 620 + Math.floor(k / 8) * 130, buyer = k === 2 || k === 13 || k === 21, fwd = buyer ? on(f, t.few26 + k, 10) * 40 : 0
          return <Mini key={k} x={x} y={y + fwd} s={0.85} color={buyer && f > t.few26 ? T.red : '#9AA5B6'} o={on(f, t.few26 - 10 + k * 0.5, 6)} /> })}
        <Odometer x={1420} y={330} value={sold.toLocaleString('en-US')} s={0.9} label="SOLD BY MARCH 2010" o={on(f, t.sold26 - 4, 8)} />
      </g>}
      {/* ---------------- B3) money in vs money out ---------------- */}
      {B3 > 0 && <g opacity={B3}>
        <Drafting />
        {[['IN', 560, 140, T.green, t.took27], ['OUT', 1100, 560, T.red, t.spent27]].map(([lab, x, h, col, at]) => { const g = easeInOut(span(f, (at as number) - 2, (at as number) + 18))
          return <g key={lab as string}><CoinStack x={x as number} y={900} n={Math.round((h as number) / 26 * g)} />
            <Tag x={x as number} y={980} text={lab as string} size={52} bg={col as string} o={on(f, (at as number) - 2, 8)} /></g> })}
        <g opacity={on(f, t.lost27 - 2, 8)} transform="translate(1520 520)"><rect x={-260} y={-110} width={520} height={220} rx={22} fill={T.red} /><text x={0} y={-20} textAnchor="middle" fill="#fff" style={{ font: '400 70px "Bebas Neue"' }}>LOST $83M</text><text x={0} y={60} textAnchor="middle" fill="#fff" style={{ font: '400 52px "Bebas Neue"' }}>IN 2008 ALONE</text></g>
      </g>}

      <Headline f={f} lines={[[t.roadster23, 'STEP ONE: THE ROADSTER', T.ink, 96], [t.america25, 'OVER $100,000', T.ink, 100], [t.spent27, 'SPENDING MORE THAN IT MADE', T.ink, 90]]} />
      <Mark f={f} at={(EXTRA['tz-roadster'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_ROADSTER = makePiece('tz-roadster', 'Step one, the Roadster: the first red Roadster rolls up to a happy buyer in early 2008; a map strip where a grey car body leaves the LOTUS, ENGLAND shed, flies over the ocean to TESLA, CALIFORNIA, gets a battery and a motor and turns red; the car on a showroom turntable with a $101,500 price tag after a $7,500 tax break; a crowd of 24 where only a few step forward and a counter rolls to 1,063 sold; a small green IN coin stack vs a tall red OUT stack, LOST $83M IN 2008', {
  mood: 'light', Component: Roadster, beats: [...Object.values(K), ...(EXTRA['tz-roadster'] ?? [])],
  sfx: [['s23:buyers', 'chime', 0.08], ['s24:england', 'whoosh', 0.1], ['s24:motor', 'click', 0.1], ['s25:hundred', 'ding', 0.08], ['s26:sixtythree', 'tick', 0.08], ['s27:lost', 'thud', 0.1]] })
