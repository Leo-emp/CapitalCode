// ---------------------------------------------------------------- s58–s61: the dip
// A) s58      the blueprint staircase again, all four steps lit in colour (the plan played out).
// B) s59      the delivery columns continue: 2023 1.81M, 2024 dips a little (1.79M), 2025 falls to 1.64M (red).
// C) s60–s61  a showroom stage: the big blue Model S and a Model X (a big SUV) under a spotlight; the light goes out,
//             a cross: ENDED MID-2026; then the hero holds up a gold coin with a question: WHERE DOES THE MONEY COME FROM?
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { CarColumn } from './million'
import { Car, Coin, Cross, Drafting, Mark, Solar, Sun, Tag, TDefs, TGrain, T, cues, fadeIn, scene } from './kit'

const K = {
  step58: 's58:step', plan58: 's58:plan', played58: 's58:played', next58: 's58:next',
  deliveries59: 's59:deliveries', dipped59: 's59:dipped', little59: 's59:little', fell59: 's59:fell', million59: 's59:million',
  middle60: 's60:middle', stopped60: 's60:stopped', model60: 's60:model', bigger60: 's60:bigger', altogether60: 's60:altogether',
  fewer61: 's61:fewer', sold61: 's61:sold', actually61: 's61:actually', money61: 's61:money', today61: 's61:today',
}
const STEPS = [{ x: 420, top: 820 }, { x: 800, top: 700 }, { x: 1180, top: 580 }, { x: 1560, top: 460 }]
const PER = 0.32

const Dip: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s59') - 4, BC = c('s60') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const d24 = easeInOut(span(f, t.dipped59 - 2, t.little59 + 8)), d25 = easeInOut(span(f, t.fell59 - 2, t.million59 + 6))
  const dark = on(f, t.stopped60, 12), ask = on(f, t.fewer61 - 4, 10)
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <Drafting />
        {STEPS.map((s, k) => <g key={k} opacity={on(f, t.step58 - 4 + k * 5, 8)}>
          <rect x={s.x - 190} y={s.top} width={380} height={980 - s.top} fill={T.blueLL} /><rect x={s.x - 190} y={s.top} width={380} height={980 - s.top} fill="none" stroke={T.blue} strokeWidth={5} />
          <Tag x={s.x} y={s.top + 70} text={'STEP ' + (k + 1)} size={40} bg={T.blueD} />
          {k === 0 && <Car kind="roadster" x={s.x} y={s.top - 6} s={0.82} />}{k === 1 && <Car kind="sedan" x={s.x} y={s.top - 6} s={0.7} />}
          {k === 2 && <Car kind="small" x={s.x} y={s.top - 6} s={0.74} color="url(#tz-white)" />}
          {k === 3 && <g><Sun x={s.x + 90} y={s.top - 230} r={52} f={f} /><Solar x={s.x - 40} y={s.top - 6} s={0.9} /></g>}
        </g>)}
        <Tag x={960} y={330} text="BUT THEN..." size={50} bg={T.red} o={on(f, t.next58 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        <CarColumn x={560} base={900} h={1808.6 * PER} year="2023" value="1.81M" />
        <CarColumn x={960} base={900} h={1808.6 * PER + (1789 - 1808.6) * PER * d24} year="2024" value="1.79M" vo={on(f, t.little59, 8)} o={on(f, t.deliveries59 - 2, 8)} />
        <CarColumn x={1360} base={900} h={1808.6 * PER + (1640 - 1808.6) * PER * d25} year="2025" value="1.64M" vo={on(f, t.million59 - 4, 8)} o={on(f, t.fell59 - 6, 8)} color={d25 > 0.5 ? T.red : T.blue} />
        <Tag x={1660} y={620} text="DELIVERIES" size={40} bg={T.ink} o={on(f, t.deliveries59, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <rect width={1920} height={1080} fill={T.night} opacity={0.9} />
        <path d="M760 0 L460 1000 L1460 1000 L1160 0 Z" fill="#FFF3C9" opacity={0.25 * (1 - dark)} />
        <ellipse cx={960} cy={920} rx={640} ry={70} fill={T.nightL} />
        <g opacity={1 - ask}>
          <Car kind="sedan" x={660} y={920} s={1.0} o={on(f, t.model60 - 6, 8) * (1 - dark * 0.5)} />
          <Car kind="suv" x={1260} y={920} s={1.0} color="url(#tz-white)" o={on(f, t.bigger60 - 6, 8) * (1 - dark * 0.5)} />
          <Tag x={660} y={620} text="MODEL S" size={44} bg={T.blue} o={on(f, t.model60, 8)} /><Tag x={1260} y={620} text="MODEL X" size={44} bg={T.inkSoft} o={on(f, t.bigger60, 8)} />
          <Cross x={960} y={780} r={150} p={span(f, t.altogether60 - 4, t.altogether60 + 10)} />
          <Tag x={960} y={480} text="ENDED MID-2026" size={56} bg={T.red} o={on(f, t.altogether60, 8)} />
        </g>
        <g opacity={ask}>
          <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.money61, 'holdUp', 'thinking'], [t.today61, 'scratchHead', 'thinking']]} x={760} y={1060} s={0.8} />
          <Coin x={1200} y={lerp(700, 560, on(f, t.money61, 14))} r={120} o={on(f, t.money61 - 2, 8)} />
          <Tag x={1200} y={800} text="WHERE DOES THE MONEY COME FROM?" size={44} bg={T.sunD} o={on(f, t.actually61, 8)} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.step58, 'THE PLAN PLAYED OUT', T.ink, 100], [t.deliveries59, 'THEN, A DIP', T.ink, 100], [t.middle60, 'MID-2026', '#fff', 100]]} />
      <Mark f={f} at={(EXTRA['tz-dip'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_DIP = makePiece('tz-dip', 'The dip: the blueprint staircase with all four steps in colour, then BUT THEN...; delivery columns 2023 1.81M, 2024 dips to 1.79M, 2025 falls red to 1.64M; on a dark showroom stage the Model S and Model X lose their spotlight, a red cross, ENDED MID-2026; the hero holds up a big gold coin: where does the money come from?', {
  mood: 'light', Component: Dip, beats: [...Object.values(K), ...(EXTRA['tz-dip'] ?? [])],
  sfx: [['s59:fell', 'thud', 0.1], ['s60:altogether', 'crack', 0.08], ['s61:money', 'coin', 0.1]] })
