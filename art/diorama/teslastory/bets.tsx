// ---------------------------------------------------------------- s92–s95: the other bets, and a full circle
// A) s92  the Fremont factory hall: white humanoid robots ride down the line one by one; the first one waves:
//         BET 2 · OPTIMUS, MADE ON THE FREMONT LINES IN 2026.
// B) s93  a new battery factory near Houston rolls grid batteries out of its doors: BET 3 · BATTERIES FOR THE GRID.
// C) s94  the drafting sheet with the 2006 notepad's line 1 ("Build sports car"); a blue-pencil sports car beside it
//         fills in bright red: A NEW ROADSTER · OCTOBER 2026; a pencil arrow loops all the way round: FULL CIRCLE.
// D) s95  everything on one scale pan — robotaxi, robot, battery — and a big question coin: WORTH HOW MUCH?
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { BigBattery, Car, Coin, Drafting, Factory, FactoryHall, Mark, Notepad, Road, Robot, Tag, TDefs, TGrain, T, cues, fadeIn, scene, draw } from './kit'

const K = {
  second92: 's92:second', robot92: 's92:robot', humanshaped92: 's92:humanshaped', optimus92: 's92:optimus', making92: 's92:making', fremont92: 's92:fremont', year92: 's92:year',
  third93: 's93:third', oldest93: 's93:oldest', batteries93: 's93:batteries', grid93: 's93:grid', factory93: 's93:factory', houston93: 's93:houston', production93: 's93:production',
  twist94: 's94:twist', full94: 's94:full', circle94: 's94:circle', october94: 's94:october', unveiled94: 's94:unveiled', roadster94: 's94:roadster',
  much95: 's95:much', worth95: 's95:worth',
}

const Bets: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s93') - 4, BC = c('s94') - 4, CD = c('s95') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const line = (k: number) => lerp(-200, 1500 - k * 320, easeInOut(span(f, t.robot92 - 10 + k * 8, t.optimus92 + 10 + k * 8)))
  const out = (k: number) => lerp(1100, 1250 + k * 220, easeInOut(span(f, t.factory93 + k * 6, t.production93 + 10 + k * 6)))
  const fill = on(f, t.unveiled94, 18)
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <FactoryHall f={f} run={1} />
        {[0, 1, 2, 3].map((k) => <Robot key={k} x={line(k)} y={830} s={0.72} f={f} wave={k === 0 ? on(f, t.making92, 12) : 0} o={on(f, t.robot92 - 10 + k * 8, 6)} />)}
        <Tag x={960} y={265} text="BET 2: OPTIMUS" size={56} bg={T.ink} o={on(f, t.second92, 8)} />
        <Tag x={960} y={1000} text="MADE ON THE FREMONT LINES, 2026" size={44} bg={T.blue} o={on(f, t.fremont92 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Road f={f} />
        <Factory x={700} y={850} s={0.85} sign="NEAR HOUSTON" lit={1} />
        {[0, 1, 2].map((k) => <BigBattery key={k} x={out(k)} y={880} s={0.36} charge={0.9} o={on(f, t.factory93 + k * 6, 6)} />)}
        <Tag x={1400} y={430} text="BET 3: BATTERIES FOR THE GRID" size={48} bg={T.green} o={on(f, t.third93, 8)} />
        <Tag x={1400} y={530} text="STARTED JULY–SEPT 2026" size={42} bg={T.ink} o={on(f, t.production93 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Drafting />
        <Notepad x={560} y={560} s={0.75} lines={[['1. Build sports car', 1]]} lit={[on(f, t.full94, 12)]} />
        <Tag x={560} y={860} text="2006" size={46} bg={T.blueD} />
        <path d="M900 420 C 1050 250, 1450 250, 1580 420" stroke={T.blue} strokeWidth={10} fill="none" strokeLinecap="round" style={draw(span(f, t.full94 - 4, t.circle94 + 10), 800)} />
        <Car kind="roadster" x={1380} y={760} s={1.2} ghost={1 - fill} />
        <Tag x={1380} y={860} text="A NEW ROADSTER · OCT 2026" size={46} bg={T.red} o={on(f, t.roadster94 - 2, 8)} />
        <Tag x={1240} y={240} text="FULL CIRCLE" size={50} bg={T.sunD} o={on(f, t.circle94 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Drafting />
        <Car kind="cab" x={520} y={860} s={0.8} /><Robot x={900} y={860} s={0.5} f={f} /><BigBattery x={1300} y={860} s={0.55} charge={0.8} />
        <Coin x={960} y={lerp(460, 400, on(f, t.worth95 - 4, 14))} r={110} label="?" o={on(f, t.much95 - 4, 8)} />
      </g>}
      <Headline f={f} lines={[[t.second92, 'THE OTHER BETS', T.ink, 100], [t.twist94, 'A TWIST', T.ink, 100], [t.much95, 'WORTH HOW MUCH?', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-bets'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_BETS = makePiece('tz-bets', "The other bets: white humanoid Optimus robots ride down the Fremont factory line, the first one waves (bet 2, made on the Fremont lines in 2026); a new battery factory near Houston rolls grid batteries out of its doors (bet 3, started July–Sept 2026); the 2006 notepad's line 1 'Build sports car' beside a pencil sports car that fills bright red, a new Roadster, Oct 2026, full circle; a robotaxi, a robot and a battery under a big question coin: worth how much?", {
  mood: 'light', Component: Bets, beats: [...Object.values(K), ...(EXTRA['tz-bets'] ?? [])],
  sfx: [['s92:optimus', 'pop', 0.08], ['s93:houston', 'thump', 0.08], ['s94:roadster', 'whoosh', 0.1], ['s95:worth', 'chime', 0.08]] })
