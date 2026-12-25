// ---------------------------------------------------------------- s104–s114: test two — where the profits come from
// A) s104–s107 a card 2 WHERE DO THE PROFITS COME FROM?; then the AI chip on the left with arrows of coins flowing in from
//              three data-center buildings (AMAZON, ALPHABET, META) on the right: ≈ $560 BILLION PLANNED FOR 2026.
// B) s108–s111 the warning: on the left the Cisco network box in 2000 with coins flowing in from cable-laying customers;
//              then the coin arrows thin out (IF CUSTOMERS SLOW DOWN), the profit stack shrinks, and the price-per-$1
//              column beside it grows taller (FAIR TODAY → EXPENSIVE TOMORROW).
// C) s112–s114 a balance: on one pan the giant spending, on the other a question-mark coin (WILL IT PAY BACK?); the
//              balance wobbles, never settling: NOBODY KNOWS YET.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { AIChip, Coins, D, DDefs, DGrain, DataCenter, Desk, Mark, Router, Street, Tag, cues, fadeIn, scene } from './kit'

const K = {
  half104: 's104:half', test104: 's104:test',
  two105: 's105:two', profits105: 's105:profits', last105: 's105:last',
  customers106: 's106:customers', chips106: 's106:chips', giant106: 's106:giant', centers106: 's106:centers',
  three107: 's107:three', amazon107: 's107:amazon', alphabet107: 's107:alphabet', meta107: 's107:meta', sixty107: 's107:sixty', billion107: 's107:billion', year107: 's107:year',
  warning108: 's108:warning',
  thousand109: 's109:thousand', customers109: 's109:customers', build109: 's109:build', cables109: 's109:cables', internet109: 's109:internet',
  slow110: 's110:slow', shrink110: 's110:shrink', fast110: 's110:fast',
  fair111: 's111:fair', expensive111: 's111:expensive',
  real112: 's112:real', high112: 's112:high',
  spending113: 's113:spending', money113: 's113:money', spending113b: 's113:spending#2',
  nobody114: 's114:nobody', experts114: 's114:experts', us114: 's114:us',
}
const Flow: React.FC<{ x1: number; y1: number; x2: number; y2: number; f: number; n: number; o?: number }> = ({ x1, y1, x2, y2, f, n, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const q = ((f / 40 + k / n) % 1); return <ellipse key={k} cx={lerp(x1, x2, q)} cy={lerp(y1, y2, q) - Math.sin(q * Math.PI) * 60} rx={22} ry={8} fill={D.gold} stroke={D.goldD} strokeWidth={2} /> })}</g>
)
const Test2: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s108') - 4, BC = c('s112') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const card = on(f, t.two105 - 4, 8) * (1 - on(f, t.customers106 - 6, 8))
  const slow = easeInOut(span(f, t.slow110 - 4, t.fast110 + 10)), pe = easeInOut(span(f, t.fair111 - 4, t.expensive111 + 12))
  const tilt = Math.sin(f / 14) * 8
  return (
    <g>
      <DDefs />
      {A > 0 && <g opacity={A}>
        <Desk />
        <g opacity={card} transform="translate(960 560)"><rect x={-420} y={-170} width={840} height={340} rx={30} fill={D.paper} stroke={D.butterD} strokeWidth={6} /><circle cx={-420} cy={-170} r={70} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={5} /><text x={-420} y={-144} textAnchor="middle" fill={D.ink} style={{ font: '400 80px "Bebas Neue"' }}>2</text>
          <text x={0} y={-20} textAnchor="middle" fill={D.ink} style={{ font: '400 74px "Bebas Neue"', letterSpacing: 2 }}>WHERE DO THE PROFITS</text><text x={0} y={70} textAnchor="middle" fill={D.red} style={{ font: '400 74px "Bebas Neue"', letterSpacing: 2 }}>COME FROM?</text></g>
        <g opacity={on(f, t.customers106 - 4, 8)}>
          <AIChip x={380} y={600} s={1.0} f={f} />
          {[['AMAZON', 420, t.amazon107], ['ALPHABET', 640, t.alphabet107], ['META', 860, t.meta107]].map(([n, y, a]) => <g key={String(n)}>
            <DataCenter x={1520} y={Number(y) + 60} s={0.5} name={String(n)} f={f} o={on(f, (f >= t.three107 - 4 ? Number(a) : t.centers106) - 4, 8)} />
            <Flow x1={1400} y1={Number(y) - 20} x2={520} y2={600} f={f + Number(y)} n={4} o={on(f, t.centers106, 10)} /></g>)}
          <Tag x={960} y={320} text="≈ $560 BILLION PLANNED FOR 2026" size={48} bg={D.red} o={on(f, t.billion107 - 2, 8)} />
          <Tag x={380} y={860} text="NVIDIA'S CUSTOMERS PAY" size={36} bg={D.ink} o={on(f, t.customers106 - 2, 8)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Street f={f} />
        <Router x={460} y={720} s={0.7} f={f} />
        <Tag x={460} y={420} text="CISCO, 2000" size={46} bg={D.ink} />
        <g transform="translate(460 900)" opacity={on(f, t.cables109 - 4, 8)}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${-160 + k * 160} 0)`}><ellipse cx={0} cy={-10} rx={56} ry={20} fill="#3A3346" /><ellipse cx={0} cy={-24} rx={56} ry={20} fill="#5A5068" /><ellipse cx={0} cy={-24} rx={20} ry={8} fill="#2A2438" /></g>)}</g>
        <Flow x1={1100} y1={700} x2={620} y2={640} f={f} n={Math.max(1, Math.round(lerp(6, 1, slow)))} o={on(f, t.customers109 - 4, 8)} />
        <Tag x={1100} y={560} text="CUSTOMERS BUILDING THE INTERNET" size={36} bg={D.teal} o={on(f, t.customers109 - 2, 8) * (1 - on(f, t.slow110 - 6, 8))} />
        <Tag x={1100} y={560} text="IF CUSTOMERS SLOW DOWN..." size={40} bg={D.red} o={on(f, t.slow110 - 2, 8)} />
        <g opacity={on(f, t.shrink110 - 4, 8)}>
          <Coins x={1340} y={900} n={Math.round(lerp(6, 2, slow))} rx={60} /><Tag x={1340} y={990} text="PROFIT" size={36} bg={D.green} />
          <rect x={1560} y={900 - lerp(160, 460, pe)} width={150} height={lerp(160, 460, pe)} rx={10} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} />
          <Tag x={1635} y={990} text="PRICE PER $1" size={36} bg={D.red} />
          <Tag x={1635} y={900 - lerp(160, 460, pe) - 50} text={pe > 0.5 ? 'EXPENSIVE' : 'FAIR'} size={40} bg={pe > 0.5 ? D.red : D.green} o={on(f, t.fair111 - 2, 8)} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Desk />
        <g transform={`rotate(${tilt} 960 420)`}>
          <line x1={500} y1={420} x2={1420} y2={420} stroke={D.woodD} strokeWidth={16} strokeLinecap="round" />
          <g transform={`rotate(${-tilt} 560 420)`}><line x1={560} y1={420} x2={560} y2={560} stroke={D.woodD} strokeWidth={4} /><path d="M440 560 h240 l-30 40 h-180 Z" fill={D.beigeD} />
            <Coins x={560} y={560} n={5} rx={70} /><Tag x={560} y={680} text="THE SPENDING" size={38} bg={D.red} o={on(f, t.spending113 - 2, 8)} /></g>
          <g transform={`rotate(${-tilt} 1360 420)`}><line x1={1360} y1={420} x2={1360} y2={560} stroke={D.woodD} strokeWidth={4} /><path d="M1240 560 h240 l-30 40 h-180 Z" fill={D.beigeD} />
            <circle cx={1360} cy={500} r={56} fill={D.gold} stroke={D.goldD} strokeWidth={5} /><text x={1360} y={526} textAnchor="middle" fill={D.ink} style={{ font: '400 74px "Bebas Neue"' }}>?</text>
            <Tag x={1360} y={680} text="ENOUGH MONEY BACK?" size={38} bg={D.teal} o={on(f, t.money113 - 2, 8)} /></g>
        </g>
        <path d="M960 420 L900 900 H1020 Z" fill={D.woodD} />
        <Tag x={960} y={980} text="NOBODY KNOWS YET" size={56} bg={D.ink} o={on(f, t.nobody114 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.half104, 'ONLY HALF THE TEST', D.ink, 100], [t.two105, 'QUESTION TWO', D.ink, 110], [t.warning108, "CISCO'S WARNING", D.ink, 110], [t.real112, 'THE REAL QUESTION', D.ink, 110]]} />
      <Mark f={f} at={(EXTRA['dc-test2'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_TEST2 = makePiece('dc-test2', "Question two: a card 2 WHERE DO THE PROFITS COME FROM?; the AI chip on the left with arcs of coins flowing in from three data-center buildings (Amazon, Alphabet, Meta: ≈ $560 billion planned for 2026; Nvidia's customers pay); then Cisco's warning on the street: the network box in 2000 with coins flowing in from customers laying cable drums (customers building the internet); the coin stream thins (if customers slow down...), the profit stack shrinks and the price-per-$1 column grows from fair to expensive; then a balance with the spending on one pan and a question-mark coin on the other (enough money back?) that keeps wobbling: nobody knows yet", {
  mood: 'light', Component: Test2, beats: [...Object.values(K), ...(EXTRA['dc-test2'] ?? [])],
  sfx: [['s107:billion', 'cash', 0.06], ['s111:expensive', 'thud', 0.06]] })
