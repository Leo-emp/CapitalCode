// ---------------------------------------------------------------- s82–s91: cars that drive themselves
// A) s82–s83  a city street: you tap your phone (CALL A RIDE); a white Tesla pulls up with an empty driver's seat —
//             a close-up window shows the wheel turning on its own: NO ONE IN THE DRIVER'S SEAT (JUNE 2025).
// B) s84      a blue-pencil city map; a route line keeps drawing loop after loop: NEARLY 2 MILLION MILES, UNSUPERVISED.
// C) s85      the gold two-seat Cybercab rolls in (SEPT 3 · AUSTIN); an inset shows a steering wheel and pedals that are
//             crossed out: NO WHEEL, NO PEDALS.
// D) s86–s91  side by side (made-up numbers): SELL A CAR — $30,000, one coin, ONCE; A ROBOTAXI — a ride meter ticking
//             $20 x 20 rides = $400 A DAY, a year of calendar pages = $146,000 BEFORE COSTS; then three conditions light
//             up: SAFE? ALLOWED? RIDERS?
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Car, Coin, Cross, Drafting, Mark, PriceTag, Road, Tag, TDefs, TGrain, T, cues, fadeIn, scene, draw } from './kit'

const K = {
  future82: 's82:future', drive82: 's82:drive', themselves82: 's82:themselves',
  june83: 's83:june', robotaxi83: 's83:robotaxi', call83: 's83:call', ride83: 's83:ride', picks83: 's83:picks', nobody83: 's83:nobody', seat83: 's83:seat',
  september84: 's84:september', robotaxis84: 's84:robotaxis', driven84: 's84:driven', two84: 's84:two', miles84: 's84:miles', supervising84: 's84:supervising', wheel84: 's84:wheel',
  third85: 's85:third', austin85: 's85:austin', cybercab85: 's85:cybercab', twoseat85: 's85:twoseat', steering85: 's85:steering', pedals85: 's85:pedals',
  matter86: 's86:matter', sell86: 's86:sell', once86: 's86:once',
  madeup87: 's87:madeup', thirty87: 's87:thirty', payment87: 's87:payment', once87: 's87:once',
  robotaxi88: 's88:robotaxi', twenty88: 's88:twenty', ride88: 's88:ride', rides88: 's88:rides', day88: 's88:day',
  four89: 's89:four', day89: 's89:day', charging89: 's89:charging', cleaning89: 's89:cleaning', repairs89: 's89:repairs',
  year90: 's90:year', fortysix90: 's90:fortysix', costs90: 's90:costs',
  investors91: 's91:investors', only91: 's91:only', safe91: 's91:safe', law91: 's91:law', ride91: 's91:ride',
}

const Taxi: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s84') - 4, BC = c('s85') - 4, CD = c('s86') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const arrive = easeInOut(span(f, t.picks83 - 16, t.picks83 + 8))
  const cab = easeInOut(span(f, t.cybercab85 - 14, t.cybercab85 + 8))
  const route = span(f, t.driven84 - 6, t.wheel84 + 10)
  const rides = Math.min(20, Math.floor(lerp(0, 20, span(f, t.rides88 - 4, t.day88 + 6)) + 0.001))
  const pages = Math.floor(lerp(0, 12, span(f, t.year90 - 4, t.fortysix90)))
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <Road f={f} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.call83 - 4, 'phone', 'smiling'], [t.picks83, 'waveA', 'smiling', 'waveB', 10], [t.nobody83, 'shock', 'shocked']]} x={300} y={1060} s={0.8} />
        <Tag x={300} y={470} text="CALL A RIDE" size={42} bg={T.blue} o={on(f, t.call83 - 2, 8) * (1 - on(f, t.nobody83, 8))} />
        <Car kind="suv" x={lerp(2300, 1000, arrive)} y={930} s={1.15} spin={-f / 12 * (1 - arrive)} color="url(#tz-white)" empty o={on(f, t.ride83 - 4, 6)} />
        <g opacity={on(f, t.nobody83 - 2, 8)} transform="translate(1520 470)">
          <circle r={190} fill="#fff" stroke={T.ink} strokeWidth={8} /><rect x={-150} y={20} width={300} height={140} rx={30} fill={T.inkSoft} />
          <path d="M-90 40 Q-90 -110 0 -110 Q90 -110 90 40 Z" fill={T.steelL} stroke={T.steelD} strokeWidth={4} />
          <g transform={`translate(-20 0) rotate(${Math.sin(f / 14) * 30})`}><circle r={70} fill="none" stroke={T.ink} strokeWidth={16} /><rect x={-70} y={-8} width={140} height={16} fill={T.ink} /></g>
        </g>
        <Tag x={1520} y={720} text="NO ONE IN THE DRIVER'S SEAT" size={42} bg={T.red} o={on(f, t.seat83 - 4, 8)} />
        <Tag x={1000} y={560} text="ROBOTAXI · JUNE 2025" size={46} bg={T.ink} o={on(f, t.robotaxi83 - 2, 8) * (1 - on(f, t.nobody83 - 4, 6))} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        {Array.from({ length: 7 }, (_, k) => <rect key={k} x={260 + k * 200} y={260} width={150} height={640} fill={T.blueLL} opacity={0.6} />)}
        {Array.from({ length: 4 }, (_, k) => <rect key={k} x={230} y={300 + k * 170} width={1460} height={22} fill={T.paperD} />)}
        <path d="M300 900 L300 330 L700 330 L700 840 L1100 840 L1100 330 L1500 330 L1500 840 L1660 840 L1660 500 L500 500 L500 670 L1300 670 L1300 330" stroke={T.red} strokeWidth={12} fill="none" strokeLinejoin="round" style={draw(route, 7600)} />
        <Car kind="suv" x={300} y={900} s={0.3} color="url(#tz-white)" o={1 - route} />
        <Tag x={960} y={980} text="NEARLY 2 MILLION MILES, NO ONE SUPERVISING" size={46} bg={T.ink} o={on(f, t.miles84 - 2, 8)} />
        <Tag x={1500} y={240} text="BY SEPTEMBER 2026" size={40} bg={T.blue} o={on(f, t.september84, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Road f={f} />
        <Car kind="cab" x={lerp(2300, 760, cab)} y={930} s={1.5} spin={-f / 12 * (1 - cab)} o={on(f, t.cybercab85 - 16, 6)} />
        <Tag x={760} y={530} text="CYBERCAB · SEPT 3 · AUSTIN" size={48} bg={T.sunD} o={on(f, t.cybercab85, 8)} />
        <Tag x={760} y={630} text="2 SEATS" size={42} bg={T.ink} o={on(f, t.twoseat85, 8)} />
        <g opacity={on(f, t.steering85 - 4, 8)} transform="translate(1520 560)">
          <rect x={-240} y={-200} width={480} height={400} rx={30} fill="#fff" stroke={T.ink} strokeWidth={6} />
          <g transform="translate(-80 -30)"><circle r={70} fill="none" stroke={T.ink} strokeWidth={14} /><rect x={-70} y={-7} width={140} height={14} fill={T.ink} /></g>
          <g transform="translate(110 60)"><rect x={-60} y={-40} width={40} height={90} rx={8} fill={T.inkSoft} /><rect x={10} y={-20} width={50} height={70} rx={8} fill={T.inkSoft} /></g>
          <Cross x={-80} y={-30} r={80} p={span(f, t.steering85, t.steering85 + 10)} /><Cross x={110} y={70} r={70} p={span(f, t.pedals85, t.pedals85 + 10)} />
          <Tag x={0} y={250} text="NO WHEEL, NO PEDALS" size={42} bg={T.red} o={on(f, t.pedals85, 8)} />
        </g>
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Drafting />
        <line x1={960} y1={250} x2={960} y2={960} stroke={T.blue} strokeWidth={4} strokeDasharray="14 12" opacity={1 - on(f, t.only91 - 8, 8)} />
        <Tag x={960} y={1000} text="MADE-UP NUMBERS" size={36} bg={T.inkSoft} o={on(f, t.madeup87, 8)} />
        {/* left: sell once */}
        <g opacity={on(f, t.sell86 - 4, 8) * (1 - on(f, t.only91 - 8, 8))}>
          <Tag x={500} y={280} text="SELL A CAR" size={50} bg={T.red} />
          <Car kind="small" x={480} y={680} s={1.0} color="url(#tz-red)" />
          <PriceTag x={330} y={420} text="$30,000" s={0.9} o={on(f, t.thirty87 - 2, 8)} />
          <Coin x={480} y={820} r={60} o={on(f, t.payment87, 8)} />
          <Tag x={480} y={920} text="PAID ONCE" size={44} bg={T.ink} o={on(f, t.once87 - 2, 8)} />
        </g>
        {/* right: a robotaxi earns every ride */}
        <g opacity={on(f, t.robotaxi88 - 4, 8) * (1 - on(f, t.only91 - 8, 8))}>
          <Tag x={1420} y={280} text="A ROBOTAXI" size={50} bg={T.sunD} />
          <Car kind="cab" x={1260} y={680} s={0.95} />
          <g transform="translate(1600 520)"><rect x={-130} y={-80} width={260} height={160} rx={18} fill={T.ink} /><text x={0} y={-24} textAnchor="middle" fill={T.paperL} style={{ font: '400 40px "Bebas Neue"' }}>$20 A RIDE</text>
            <text x={0} y={46} textAnchor="middle" fill={T.sun} style={{ font: '400 60px "Bebas Neue"' }}>{rides} RIDES</text></g>
          <Tag x={1420} y={820} text={f >= t.fortysix90 - 10 ? `$146,000 A YEAR*` : '$400 A DAY*'} size={52} bg={T.green} o={on(f, t.four89 - 2, 8)} />
          <Tag x={1420} y={920} text="*BEFORE CHARGING, CLEANING, REPAIRS" size={32} bg={T.inkSoft} o={on(f, t.charging89 - 2, 8)} />
          {pages > 0 && pages < 12 && <g transform="translate(1660 700)"><rect x={-50} y={-50} width={100} height={100} rx={10} fill={T.paperL} stroke={T.red} strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fill={T.ink} style={{ font: '400 56px "Bebas Neue"' }}>{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][pages]}</text></g>}
        </g>
        {/* the conditions */}
        <g opacity={on(f, t.only91 - 2, 8)}>
          <rect x={400} y={380} width={1120} height={240} rx={24} fill={T.paperL} stroke={T.ink} strokeWidth={5} />
          {[['SAFE?', t.safe91, 560], ['ALLOWED?', t.law91, 960], ['RIDERS?', t.ride91, 1360]].map(([txt, at, x]) => <Tag key={txt as string} x={x as number} y={520} text={txt as string} size={58} bg={T.blueD} o={on(f, (at as number) - 2, 8)} />)}
        </g>
      </g>}
      <Headline f={f} lines={[[t.future82, 'CARS THAT DRIVE THEMSELVES', T.ink, 96], [t.matter86, 'ONCE VS EVERY RIDE', T.ink, 100], [t.only91, 'ONLY IF...', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-taxi'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_TAXI = makePiece('tz-taxi', "Cars that drive themselves: you tap your phone and a white Tesla pulls up with an empty driver's seat, a close-up shows the wheel turning on its own (robotaxi, June 2025); a route line loops across a pencil city map, nearly 2 million miles with no one supervising; the gold two-seat Cybercab rolls in (Sept 3, Austin) and an inset crosses out a steering wheel and pedals; then side by side with made-up numbers: sell a car for $30,000 and it is paid once, vs a robotaxi meter ticking $20 a ride to 20 rides = $400 a day and $146,000 a year before costs; three conditions: SAFE? ALLOWED? RIDERS?", {
  mood: 'light', Component: Taxi, beats: [...Object.values(K), ...(EXTRA['tz-taxi'] ?? [])],
  sfx: [['s83:call', 'click', 0.08], ['s83:picks', 'whoosh', 0.1], ['s85:cybercab', 'whoosh', 0.1], ['s85:pedals', 'pop', 0.08], ['s87:payment', 'coin', 0.1], ['s89:four', 'cash', 0.1], ['s90:fortysix', 'ding', 0.08]] })
