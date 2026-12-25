// ---------------------------------------------------------------- s102–s110: force three — inflation, the water-bottle test
// A) s102–s103 a shop shelf: price tags on a loaf, milk and rice tick upward; a coin buys a shrinking basket.
// B) s104–s109 two little shops, COUNTRY A (jade) and COUNTRY B (coral), each sells the same bottle for 1 unit;
//              a swap booth between them shows "1 A = 1 B"; B's tag flips to 2; a swap of 1 A for 1 B buys only
//              half a bottle (the bottle drains to half); a cross on the old deal; the booth turns to "1 A = 2 B".
// C) s110      purchasing power parity: a balance scale with the same bottle on both pans, a price tag under each,
//              the beam settles level — "same thing, same price".
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Bottle, Bread, Coin, Cross, FLOOR, MapWall, PriceTag, Scale, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  rising102: 's102:rising', time102: 's102:time',
  rise103: 's103:rise', unit103: 's103:unit', less103: 's103:less',
  simple104: 's104:simple', moves104: 's104:moves', rate104: 's104:rate',
  bottle105: 's105:bottle', a105: 's105:a', b105: 's105:b', swaps105: 's105:swaps',
  double106: 's106:double', two106: 's106:two', same106: 's106:same',
  swapped107: 's107:swapped', half107: 's107:half', bottle107: 's107:bottle',
  nobody108: 's108:nobody', deal108: 's108:deal', time108: 's108:time', two108: 's108:two',
  doubled109: 's109:doubled', halved109: 's109:halved', step109: 's109:step',
  economists110: 's110:economists', parity110: 's110:parity', long110: 's110:long', same110: 's110:same', everywhere110: 's110:everywhere',
}
// # a little shop front
const Shop: React.FC<{ x: number; y: number; name: string; color: string; o?: number }> = ({ x, y, name, color, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={300} ry={18} fill="#000" opacity={0.14} />
    <rect x={-270} y={-420} width={540} height={420} fill={X.paperL} stroke={X.paperDD} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-290 + k * 97} -460 L${-193 + k * 97} -460 L${-193 + k * 97} -400 Q${-241 + k * 97} -370 ${-290 + k * 97} -400 Z`} fill={k % 2 ? '#fff' : color} />)}
    <rect x={-290} y={-500} width={580} height={50} rx={8} fill={color} />
    <text y={-462} textAnchor="middle" fill="#fff" style={{ font: `400 42px ${FONT.big}`, letterSpacing: 6 }}>{name}</text>
    <rect x={-250} y={-90} width={500} height={90} fill="url(#fx-wood)" />
  </g>
)

const BottleP: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.simple104 - 4, BC = t.economists110 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const up = easeInOut(span(f, t.rising102, t.time102 + 14))
  const basket = lerp(1, 0.6, easeInOut(span(f, t.less103 - 6, t.less103 + 14)))
  const bPrice = on(f, t.two106 - 2, 6) > 0.5 ? '2 B' : '1 B'
  const drain = f < t.half107 ? 1 : lerp(1, 0.5, easeInOut(span(f, t.half107 - 4, t.half107 + 10)))
  const newDeal = on(f, t.two108 - 2, 8)
  const swapBoard = newDeal > 0.5 ? '1 A = 2 B' : '1 A = 1 B'
  const level = easeInOut(span(f, t.long110, t.everywhere110 + 10))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) prices rise, each coin buys less ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall />
        <rect x={300} y={680} width={1320} height={30} rx={8} fill="url(#fx-wood)" />
        <Bread x={520} y={680} s={0.7} />
        <Bottle x={960} y={680} s={0.9} />
        <g transform="translate(1400 680)"><rect x={-90} y={-170} width={180} height={170} rx={20} fill="#fff" stroke={X.paperDD} strokeWidth={5} /><text y={-70} textAnchor="middle" fill={X.ink} style={{ font: `400 52px ${FONT.big}` }}>RICE</text></g>
        {[[520, 2, 2.6], [960, 1, 1.3], [1400, 5, 6.5]].map(([x, a, b], k) => <PriceTag key={k} x={(x as number) - 80} y={380} text={`$${lerp(a as number, b as number, up).toFixed(2)}`} o={on(f, t.rising102 - 4 + k * 3, 6)} />)}
        <g opacity={on(f, t.rise103 - 4, 8)}>
          <Coin x={720} y={900} r={60} label="$10" />
          <text x={830} y={920} fill={X.ink} style={{ font: `400 80px ${FONT.big}` }}>→</text>
          <g transform={`translate(1080 960) scale(${basket})`}><path d="M-150 -120 L150 -120 L125 0 L-125 0 Z" fill={X.brownL} stroke={X.brown} strokeWidth={6} /><path d="M-125 -120 Q0 -250 125 -120" stroke={X.brown} strokeWidth={10} fill="none" /></g>
          <Tag x={1350} y={900} text="BUYS LESS" size={48} bg={X.red} o={on(f, t.less103, 8)} />
        </g>
        <Tag x={960} y={1020} text="EXAMPLE PRICES" size={28} bg={X.inkL} o={on(f, t.rising102, 8)} />
      </g>}

      {/* ---------------- B) country A and country B, one bottle each ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        <Shop x={400} y={FLOOR} name="COUNTRY A" color={X.jade} o={on(f, t.a105 - 4, 8)} />
        <Shop x={1520} y={FLOOR} name="COUNTRY B" color={X.red} o={on(f, t.b105 - 4, 8)} />
        <Bottle x={400} y={FLOOR - 90} s={0.95} o={on(f, t.bottle105 - 2, 8) * on(f, t.a105 - 4, 8)} />
        <Bottle x={1520} y={FLOOR - 90} s={0.95} fill={drain} o={on(f, t.b105 - 4, 8)} />
        <PriceTag x={480} y={660} text="1 A" o={on(f, t.a105, 6)} />
        <PriceTag x={1600} y={660} text={bPrice} o={on(f, t.b105, 6)} color={bPrice === '2 B' ? X.redL : X.mustard} />
        <g opacity={on(f, t.swaps105 - 4, 8)} transform="translate(960 520)">
          <rect x={-220} y={-110} width={440} height={170} rx={20} fill={X.navy} />
          <text y={10} textAnchor="middle" fill="#fff" style={{ font: `400 80px ${FONT.big}`, letterSpacing: 3 }}>{swapBoard}</text>
          <Tag x={0} y={-150} text="THE SWAP" size={40} bg={X.ink} />
        </g>
        <Cross x={960} y={500} r={110} p={on(f, t.nobody108 - 2, 12) * (1 - newDeal)} />
        <Tag x={1520} y={340} text="ONLY HALF A BOTTLE" size={44} bg={X.redD} o={on(f, t.half107, 8) * (1 - newDeal)} />
        <Tag x={1520} y={340} text="PRICES ×2 → VALUE ÷2" size={44} bg={X.ink} o={on(f, t.doubled109 - 2, 8)} />
        <Person f={f} who="investorF" beats={[[0, 'idle', 'neutral'], [t.swapped107, 'offer', 'thinking'], [t.half107, 'shock', 'shocked'], [t.nobody108, 'crossNoA', 'angry', 'crossNoB', 12], [t.two108, 'nodA', 'smiling', 'nodB', 14]]} x={960} y={1060} s={0.52} o={on(f, t.swapped107 - 6, 8)} />
        <Tag x={960} y={1020} text="SIMPLE EXAMPLE" size={28} bg={X.inkL} o={on(f, t.bottle105, 8) * (1 - on(f, t.swapped107 - 6, 8))} />
      </g>}

      {/* ---------------- C) purchasing power parity ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <Scale x={960} y={FLOOR} s={1.1} tilt={lerp(-12, 0, level) + Math.sin(f / 10) * 0.8}
          left={<g><Bottle x={0} y={0} s={0.55} /><Tag x={0} y={60} text="COUNTRY A" size={32} bg={X.jadeD} /></g>}
          right={<g><Bottle x={0} y={0} s={0.55} /><Tag x={0} y={60} text="COUNTRY B" size={32} bg={X.redD} /></g>} />
        <Tag x={960} y={300} text="PURCHASING POWER PARITY" size={56} bg={X.ink} o={on(f, t.parity110 - 2, 8)} />
        <Tag x={960} y={1010} text="SAME THING, SAME PRICE" size={46} bg={X.jadeD} o={on(f, t.same110, 8)} />
      </g>}

      <Headline f={f} lines={[[t.rising102, 'PRICES RISING', X.ink, 112], [t.simple104, 'ONE BOTTLE, TWO COUNTRIES', X.ink, 100], [t.economists110, 'THE LONG-RUN PULL', X.ink, 108]]} />
      <Mark f={f} at={(EXTRA['fx-bottle'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_BOTTLE = makePiece('fx-bottle', "Force three, inflation: a wooden shelf of bread, a water bottle and rice with price tags ticking up (example prices) while a $10 coin buys a shrinking basket; two little shops, country A in jade and country B in red, each selling the same bottle for one unit with a navy swap board 1 A = 1 B between them; B's tag flips to 2, a swapped unit buys only half a bottle (it drains), the old deal is crossed and the board turns to 1 A = 2 B; purchasing power parity as a balance scale with the same bottle on both pans settling level", {
  mood: 'light', Component: BottleP, beats: [...Object.values(K), ...(EXTRA['fx-bottle'] ?? [])],
  sfx: [['s103:less', 'tick', 0.08], ['s106:two', 'pop', 0.08], ['s107:half', 'swish', 0.08], ['s108:two', 'ding', 0.08]] })
