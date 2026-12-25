// ---------------------------------------------------------------- s111–s121: the burger test
// A) s111–s117 a warm diner counter: a newspaper "SINCE 1986" sets a burger on the counter; two plates — USA
//              $6.22 and JAPAN ¥500; the ¥500 coin turns into $3.08 at July's rate; the US burger stays whole
//              while the Japan one is drawn as half the price; a dial shows the "burger rate" ¥80 vs the real
//              ¥162; a stamp: YEN ≈ 50% UNDERVALUED.
// B) s118–s119 a third plate slides in: SWITZERLAND 7.30 francs = $9.04, the tallest price; a row of three
//              price columns (Japan short, USA middle, Switzerland tall): cheap vs expensive.
// C) s120–s121 the slow pull: a magnet labelled PPP gently pulls a yen boat across a calm sea while a rope labelled
//              RATE GAP holds it back; the boat barely moves — a slow pull over years, not next month.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline } from '../aimoney/common'
import { Burger, Coin, Diner, FLOOR, Gauge, Harbour, PriceTag, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  economist111: 's111:economist', tested111: 's111:tested', eightysix111: 's111:eightysix', big111: 's111:big', mac111: 's111:mac',
  july112: 's112:july', six112: 's112:six', cents112: 's112:cents', america112: 's112:america',
  japan113: 's113:japan', five113: 's113:five', yen113: 's113:yen',
  rate114: 's114:rate', three114: 's114:three', eight114: 's114:eight',
  burger115: 's115:burger', half115: 's115:half', japan115: 's115:japan',
  alone116: 's116:alone', eighty116: 's116:eighty', sixty116: 's116:sixty',
  index117: "s117:economist's", fifty117: 's117:fifty', undervalued117: 's117:undervalued',
  switzerland118: 's118:switzerland', seven118: 's118:seven', nine118: 's118:nine', four118: 's118:four',
  test119: 's119:test', franc119: 's119:franc', expensive119: 's119:expensive', cheap119: 's119:cheap',
  remember120: 's120:remember', two120: 's120:two', gaps120: 's120:gaps', years120: 's120:years',
  slow121: 's121:slow', pull121: 's121:pull', month121: 's121:month',
}
const Plate: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : <ellipse cx={x} cy={y} rx={200 * s} ry={34 * s} fill="#fff" stroke={X.paperDD} strokeWidth={5} opacity={o} />

const BurgerP: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.switzerland118 - 6, BC = t.remember120 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const toUsd = on(f, t.three114 - 2, 8)
  const dial = easeInOut(span(f, t.eighty116 - 4, t.eighty116 + 10))
  const cols = easeInOut(span(f, t.test119 - 4, t.franc119 + 8))
  const drift = lerp(0, 40, span(f, t.slow121, t.month121 + 20))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) a burger in America and in Japan ---------------- */}
      {A > 0 && <g opacity={A}>
        <Diner />
        <g opacity={on(f, t.economist111 - 4, 8) * (1 - on(f, t.july112 - 2, 8))} transform="translate(960 560) rotate(-4)">
          <rect x={-300} y={-200} width={600} height={400} rx={8} fill={X.paperL} stroke={X.paperDD} strokeWidth={5} />
          <rect x={-260} y={-160} width={520} height={60} fill={X.ink} /><text y={-116} textAnchor="middle" fill="#fff" style={{ font: `400 46px ${FONT.big}`, letterSpacing: 6 }}>THE BURGER TEST</text>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-260} y={-70 + k * 40} width={k === 3 ? 300 : 520} height={18} rx={9} fill={X.paperD} />)}
          <Tag x={150} y={150} text="SINCE 1986" size={44} bg={X.red} o={on(f, t.eightysix111 - 2, 8)} />
        </g>
        <g opacity={on(f, t.july112 - 4, 8)}>
          <Plate x={560} y={FLOOR - 130} />
          <Burger x={560} y={FLOOR - 140} s={1.1} />
          <Tag x={560} y={380} text="USA" size={50} bg={X.navy} />
          <PriceTag x={470} y={490} text="$6.22" o={on(f, t.six112, 8)} />
        </g>
        <g opacity={on(f, t.japan113 - 4, 8)}>
          <Plate x={1360} y={FLOOR - 130} />
          <Burger x={1360} y={FLOOR - 140} s={1.1} />
          <Tag x={1360} y={380} text="JAPAN" size={50} bg={X.red} />
          <PriceTag x={1270} y={490} text={toUsd > 0.5 ? '≈ $3.08' : '¥500'} o={on(f, t.five113, 8)} color={toUsd > 0.5 ? X.jadeL : X.mustard} />
        </g>
        <Tag x={1360} y={FLOOR + 80} text="ABOUT HALF THE PRICE" size={44} bg={X.jadeD} o={on(f, t.half115 - 2, 8) * (1 - on(f, t.alone116 - 2, 8))} />
        <g opacity={on(f, t.alone116 - 2, 8)}>
          <Gauge x={960} y={FLOOR + 20} s={0.6} v={lerp(0.85, 0.2, dial)} left="" right="" />
          <Tag x={960} y={FLOOR + 110} text={dial > 0.5 ? 'BURGER RATE ¥80 · REAL ¥162' : 'REAL ¥162'} size={40} bg={X.ink} />
        </g>
        <g opacity={on(f, t.fifty117 - 2, 8)} transform="translate(960 300) rotate(-6)"><rect x={-330} y={-56} width={660} height={100} rx={14} fill="none" stroke={X.red} strokeWidth={10} /><text y={20} textAnchor="middle" fill={X.red} style={{ font: `400 66px ${FONT.big}`, letterSpacing: 4 }}>YEN ≈ 50% UNDERVALUED</text></g>
      </g>}

      {/* ---------------- B) Switzerland: the other end ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Diner />
        {[['JAPAN', 3.08, X.red, '$3.08'], ['USA', 6.22, X.navy, '$6.22'], ['SWITZERLAND', 9.04, X.plum, '$9.04']].map(([name, v, col, lab], k) => { const o = k === 2 ? on(f, t.switzerland118 - 2, 8) : on(f, t.switzerland118 - 6, 8); const h = (v as number) * 36 * (k === 2 ? lerp(0.2, 1, easeInOut(span(f, t.nine118 - 6, t.four118 + 6))) : 1)
          return <g key={k} opacity={o}>
            <rect x={460 + k * 500 - 110} y={FLOOR - 120 - h} width={220} height={h} rx={14} fill={col as string} />
            <Burger x={460 + k * 500} y={FLOOR - 126 - h} s={0.7} />
            <Tag x={460 + k * 500} y={FLOOR - 50} text={name as string} size={40} bg={col as string} />
            <Tag x={460 + k * 500} y={FLOOR - 120 - h - 190} text={lab as string} size={52} bg={X.ink} />
          </g> })}
        <Tag x={1460} y={FLOOR + 60} text="7.30 FRANCS" size={40} bg={X.plum} o={on(f, t.seven118, 8)} />
        <Tag x={460} y={FLOOR + 60} text="LOOKS CHEAP" size={40} bg={X.redD} o={on(f, t.cheap119, 8) * cols} />
        <Tag x={1460} y={FLOOR + 140} text="LOOKS EXPENSIVE" size={40} bg={X.plum} o={on(f, t.expensive119, 8)} />
      </g>}

      {/* ---------------- C) a slow pull, not a rule for next month ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Harbour />
        <g transform={`translate(${760 + drift} 700)`}>
          <path d="M-150 0 L150 0 L110 70 L-110 70 Z" fill={X.red} /><rect x={-6} y={-200} width={12} height={200} fill={X.ink} /><path d="M6 -190 L120 -60 L6 -60 Z" fill="#fff" /><text x={0} y={52} textAnchor="middle" fill="#fff" style={{ font: `400 50px ${FONT.big}` }}>¥</text>
        </g>
        <g opacity={on(f, t.remember120, 8)}>
          <path d={`M${1500} 640 Q1300 600 ${910 + drift} 690`} stroke={X.jadeD} strokeWidth={6} fill="none" strokeDasharray="16 12" />
          <g transform="translate(1560 640)"><path d="M-60 -90 L-60 30 Q-60 90 0 90 Q60 90 60 30 L60 -90 L30 -90 L30 30 Q30 60 0 60 Q-30 60 -30 30 L-30 -90 Z" fill={X.red} /><rect x={-60} y={-110} width={30} height={30} fill="#ccc" /><rect x={30} y={-110} width={30} height={30} fill="#ccc" /></g>
          <Tag x={1560} y={800} text="PULL: PRICES" size={40} bg={X.jadeD} />
        </g>
        <g opacity={on(f, t.gaps120 - 4, 8)}>
          <path d={`M${610 + drift} 700 Q400 760 180 740`} stroke={X.brownL} strokeWidth={14} fill="none" />
          <rect x={120} y={700} width={90} height={120} rx={10} fill={X.inkSoft} />
          <Tag x={300} y={600} text="HOLD: RATE GAP" size={40} bg={X.navy} />
        </g>
        <Tag x={960} y={300} text="OVER YEARS, NOT NEXT MONTH" size={50} bg={X.ink} o={on(f, t.slow121, 8)} />
      </g>}

      <Headline f={f} lines={[[t.economist111, 'THE BURGER TEST', X.ink, 112], [t.switzerland118, 'THE OPPOSITE END', X.ink, 110], [t.remember120, 'A SLOW PULL', X.ink, 112]]} />
      <Mark f={f} at={(EXTRA['fx-burger'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_BURGER = makePiece('fx-burger', "The burger test at a warm diner counter: a newspaper page THE BURGER TEST, since 1986; two plates with the same burger — USA $6.22 and Japan ¥500, the Japan tag turning into about $3.08 at July's rate, about half the price; a dial swings from the real ¥162 to the burger rate ¥80 and a red stamp reads YEN ≈ 50% UNDERVALUED; three price columns with burgers on top — Japan $3.08, USA $6.22, Switzerland $9.04 (7.30 francs) rising last, looks cheap vs looks expensive; a yen boat on a calm sea pulled slowly by a PRICES magnet and held by a RATE GAP rope — over years, not next month", {
  mood: 'light', Component: BurgerP, beats: [...Object.values(K), ...(EXTRA['fx-burger'] ?? [])],
  sfx: [['s112:cents', 'ding', 0.08], ['s114:eight', 'coin', 0.08], ['s117:undervalued', 'thud', 0.1], ['s118:four', 'riser', 0.08]] })
