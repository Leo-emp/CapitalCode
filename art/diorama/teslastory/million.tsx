// ---------------------------------------------------------------- s51–s57: step three — Model 3, Model Y, first profit
// A) s51–s52  a sunny road: the white Model 3 glides in (JULY 2017, BUILT TO BE EASY TO MAKE); its red sister Model Y
//             pulls up beside it (MARCH 2020).
// B) s53–s55  the drafting sheet: a column of car icons rises to ~500,000 DELIVERED IN 2020; beside it a profit chart
//             with a zero line: 2018 and 2019 bars dig down in red (-$976M, -$862M), 2020 springs up green (+$721M).
// C) s56      a huge board of 500 little tiles (THE S&P 500); one tile flips red: TESLA, DECEMBER 2020.
// D) s57      the delivery columns again: 2020 (~0.5M) and a much taller 2023 (1.81M).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Big, Car, Drafting, Mark, MarketHall, Road, Tag, TDefs, TGrain, T, cues, fadeIn, scene } from './kit'

const K = {
  idea51: 's51:idea', step51: 's51:step', model51: 's51:model', smaller51: 's51:smaller', july51: 's51:july', designed51: 's51:designed', easy51: 's51:easy', big51: 's51:big',
  sister52: 's52:sister', y52: 's52:y', suv52: 's52:suv', base52: 's52:base', march52: 's52:march',
  worked53: 's53:worked', delivered53: 's53:delivered', five53: 's53:five', cars53: 's53:cars',
  first54: 's54:first', profit54: 's54:profit', whole54: 's54:whole', seven54: 's54:seven', million54: 's54:million',
  each55: 's55:each', years55: 's55:years', lost55: 's55:lost', eight55: 's55:eight',
  december56: 's56:december', joined56: 's56:joined', list56: 's56:list', biggest56: 's56:biggest', retirement56: 's56:retirement',
  growing57: 's57:growing', delivered57: 's57:delivered', point57: 's57:point', million57: 's57:million',
}
// # a column chart bar made of a rounded column with a tiny car on top and its value/year labels
export const CarColumn: React.FC<{ x: number; base: number; h: number; year: string; value: string; o?: number; vo?: number; color?: string }> = ({ x, base, h, year, value, o = 1, vo = 1, color = T.blue }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <rect x={x - 70} y={base - h} width={140} height={h} rx={14} fill={color} /><rect x={x - 56} y={base - h + 12} width={22} height={Math.max(0, h - 24)} rx={10} fill="#fff" opacity={0.25} />
    {h > 20 && <Car kind="small" x={x} y={base - h - 2} s={0.3} color="url(#tz-white)" />}
    <text x={x} y={base + 56} textAnchor="middle" fill={T.ink} style={{ font: '400 48px "Bebas Neue"' }}>{year}</text>
    <text x={x} y={base - h - 70} textAnchor="middle" fill={T.ink} opacity={vo} style={{ font: '400 54px "Bebas Neue"' }}>{value}</text>
  </g>
)

const Million: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s53') - 4, BC = c('s56') - 4, CD = c('s57') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const r3 = easeInOut(span(f, t.model51 - 10, t.july51 + 6)), ry = easeInOut(span(f, t.y52 - 10, t.march52 + 6))
  const PER = 0.16 // # px per thousand cars
  const col20 = easeInOut(span(f, t.delivered53 - 2, t.cars53 + 6)) * 499.6 * PER * 2
  const ZERO = 640, PX = 0.16 // # px per $1M
  const bar = (v: number, at: number) => v * PX * easeInOut(span(f, at, at + 16))
  const flip = on(f, t.joined56 - 2, 10)
  const grow23 = easeInOut(span(f, t.delivered57 - 2, t.million57 + 6))
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <Road f={f} move={0} />
        <Car kind="small" x={lerp(-300, 700, r3)} y={930} s={1.15} spin={f / 12 * (1 - r3 * 0.9)} color="url(#tz-white)" />
        <Tag x={700} y={600} text="MODEL 3 · JULY 2017" size={50} bg={T.ink} o={on(f, t.july51 - 4, 8)} />
        <Tag x={700} y={500} text="EASY TO BUILD IN BIG NUMBERS" size={42} bg={T.blue} o={on(f, t.easy51 - 2, 8) * (1 - on(f, t.sister52, 8))} />
        <Car kind="suv" x={lerp(-300, 1360, ry)} y={930} s={1.1} spin={f / 12 * (1 - ry * 0.9)} o={on(f, t.sister52 - 10, 6)} />
        <Tag x={1360} y={500} text="MODEL Y · MARCH 2020" size={50} bg={T.red} o={on(f, t.march52 - 4, 8)} />
        <Tag x={1360} y={600} text="SMALL SUV, SAME BASE" size={42} bg={T.inkSoft} o={on(f, t.base52 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        <CarColumn x={400} base={900} h={col20} year="2020" value="~500,000 CARS" vo={on(f, t.five53, 8)} o={on(f, t.worked53 - 4, 8)} />
        {/* profit chart */}
        <g opacity={on(f, t.first54 - 4, 8)}>
          <line x1={800} y1={ZERO} x2={1760} y2={ZERO} stroke={T.ink} strokeWidth={5} /><text x={790} y={ZERO + 14} textAnchor="end" fill={T.ink} style={{ font: '400 40px "Bebas Neue"' }}>$0</text>
          {[[1000, -976, '2018', t.each55], [1280, -862, '2019', t.years55], [1560, 721, '2020', t.seven54]].map(([x, v, yr, at]) => { const h = bar(Math.abs(v as number), at as number), up = (v as number) > 0
            return <g key={yr as string}><rect x={(x as number) - 80} y={up ? ZERO - h : ZERO} width={160} height={h} rx={12} fill={up ? T.green : T.red} />
              <text x={x as number} y={up ? ZERO + 56 : ZERO - 20} textAnchor="middle" fill={T.ink} style={{ font: '400 46px "Bebas Neue"' }}>{yr as string}</text>
              <text x={x as number} y={up ? ZERO - h - 20 : ZERO + h + 56} textAnchor="middle" fill={up ? T.greenD : T.redD} opacity={on(f, (at as number) + 8, 8)} style={{ font: '400 52px "Bebas Neue"' }}>{up ? '+$721M' : (v === -976 ? '-$976M' : '-$862M')}</text></g> })}
          <Tag x={1560} y={360} text="FIRST FULL-YEAR PROFIT" size={42} bg={T.green} o={on(f, t.profit54, 8)} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <MarketHall />
        <rect x={280} y={260} width={1200} height={600} rx={20} fill={T.ink} />
        {Array.from({ length: 500 }, (_, k) => { const x = 312 + (k % 25) * 46.5, y = 290 + Math.floor(k / 25) * 27.5, me = k === 262
          return <rect key={k} x={x} y={y} width={38} height={20} rx={4} fill={me ? (flip > 0.5 ? T.red : '#3A4C6E') : '#3A4C6E'} opacity={on(f, t.list56 - 6 + (k % 25) * 0.3, 6)} /> })}
        {flip > 0.01 && <g opacity={flip}><circle cx={312 + 12 * 46.5 + 19} cy={290 + 10 * 27.5 + 10} r={40} fill="none" stroke={T.sun} strokeWidth={8} /><Tag x={312 + 12 * 46.5 + 19} y={228} text="TESLA" size={40} bg={T.red} /></g>}
        <Tag x={880} y={940} text="TESLA JOINS THE S&P 500 · DEC 2020" size={50} bg={T.red} o={on(f, t.joined56, 8)} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.retirement56, 'point', 'smiling']]} x={1720} y={1060} s={0.6} o={on(f, t.biggest56, 8)} />
        <Tag x={1690} y={600} text="IN RETIREMENT FUNDS" size={32} bg={T.blue} o={on(f, t.retirement56, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Drafting />
        <CarColumn x={600} base={900} h={499.6 * PER * 2} year="2020" value="0.5M" />
        <CarColumn x={1050} base={900} h={1808.6 * PER * 2 * grow23} year="2023" value="1.81M CARS" vo={on(f, t.point57, 8)} />
        <Big x={1500} y={520} text="KEPT GROWING" size={80} color={T.blueD} o={on(f, t.growing57, 8)} />
      </g>}
      <Headline f={f} lines={[[t.idea51, 'STEP THREE', T.ink, 100], [t.worked53, 'IT WORKED', T.ink, 100], [t.december56, 'DECEMBER 2020', T.ink, 100], [t.growing57, 'CARS DELIVERED', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-million'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_MILLION = makePiece('tz-million', 'Step three: the white Model 3 glides onto a sunny road (July 2017, easy to build in big numbers), the red Model Y pulls up beside it (March 2020); a column of cars rises to ~500,000 delivered in 2020 beside a profit chart where 2018 and 2019 bars dig down red (-$976M, -$862M) and 2020 springs up green (+$721M, first full-year profit); a board of 500 tiles where one flips red: Tesla joins the S&P 500, Dec 2020; delivery columns 2020 0.5M vs 2023 1.81M', {
  mood: 'light', Component: Million, beats: [...Object.values(K), ...(EXTRA['tz-million'] ?? [])],
  sfx: [['s51:model', 'whoosh', 0.1], ['s52:y', 'whoosh', 0.08], ['s54:seven', 'chime', 0.1], ['s56:joined', 'pop', 0.1], ['s57:million', 'ding', 0.08]] })
