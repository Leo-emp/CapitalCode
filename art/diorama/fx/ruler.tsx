// ---------------------------------------------------------------- s36–s51: units, Turkey's six zeros, what matters
// A) s36–s40 a wooden table: a yellow tape in centimetres rolls out along it (150), then a blue tape in metres
//            (1.5) — the table stays the same; then a won note joins: "$1 = ₩1,360", even smaller unit.
// B) s41–s45 Turkey 2005: a long lira note "1,000,000" — six zeros pop off one by one and fall into a jar,
//            leaving "1"; a loaf of bread keeps its price, the tag just gets shorter (1,000,000 → 1).
// C) s46–s51 what matters: a shopping basket (what it buys at home) and a line chart arrow over time (how its
//            price moves); then four signposts appear for the four forces, TRADE lighting up first.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Bread, FLOOR, MapWall, Note, PriceTag, Table, Tag, Tape, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'
import { Signpost } from './hook'

const K = {
  measuring36: 's36:measuring', table36: 's36:table', centimetres36: 's36:centimetres', metres36: 's36:metres',
  centimetres37: 's37:centimetres', fifty37: 's37:fifty', metres37: 's37:metres', half37: 's37:half',
  change38: "s38:didn't", unit38: 's38:unit',
  korea39: "s39:korea's", won39: 's39:won', sixty39: 's39:sixty',
  weak40: 's40:weak', smaller40: 's40:smaller',
  real41: 's41:real', changing41: 's41:changing',
  january42: 's42:january', turkey42: 's42:turkey', six42: 's42:six', zeros42: 's42:zeros',
  million43: 's43:million', new43: 's43:new',
  overnight44: 's44:overnight', shorter44: 's44:shorter', stronger44: 's44:stronger',
  richer45: 's45:richer', loaf45: 's45:loaf', same45: 's45:same', fewer45: 's45:fewer',
  ruler46: 's46:ruler', strong46: 's46:strong',
  matters47: 's47:matters',
  first48: 's48:first', buys48: 's48:buys', home48: 's48:home',
  second49: 's49:second', changes49: 's49:changes', time49: 's49:time',
  story50: 's50:story', move50: 's50:move',
  four51: 's51:four', forces51: 's51:forces', trade51: 's51:trade',
}
// # a shopping basket with groceries
const Basket: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={200} ry={16} fill="#000" opacity={0.14} />
    <circle cx={-60} cy={-170} r={40} fill={X.red} /><rect x={-10} y={-230} width={60} height={110} rx={10} fill={X.sea} /><ellipse cx={90} cy={-160} rx={60} ry={34} fill="#E9B56C" />
    <path d="M-180 -140 L180 -140 L150 0 L-150 0 Z" fill={X.brownL} stroke={X.brown} strokeWidth={6} />
    {[-120, -60, 0, 60, 120].map((d) => <line key={d} x1={d} y1={-136} x2={d * 0.85} y2={-4} stroke={X.brown} strokeWidth={4} />)}
    <path d="M-150 -140 Q0 -300 150 -140" stroke={X.brown} strokeWidth={10} fill="none" />
  </g>
)

const Ruler: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.real41 - 6, BC = t.ruler46 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const cm = easeInOut(span(f, t.centimetres37 - 4, t.fifty37 + 6)), m = easeInOut(span(f, t.metres37 - 4, t.half37 + 6))
  const zerosOff = Math.floor(lerp(0, 6, span(f, t.six42, t.million43 + 4)) + 0.001)
  const label = (10 ** (6 - zerosOff)).toLocaleString('en-US')
  const shortTag = on(f, t.shorter44, 8)
  const AB2 = t.matters47 - 4 // the basket + chart start; signposts from s51
  const posts = on(f, t.four51 - 4, 8)
  return (
    <g>
      <XDefs />
      {/* ---------------- A) the same table in centimetres and metres ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall />
        <Table x={760} y={FLOOR} s={1} o={on(f, t.table36 - 4, 8)} />
        <Tape x={360} y={FLOOR - 360} w={800} p={cm} ticks={30} label="150 CM" />
        <Tape x={360} y={FLOOR - 520} w={800} p={m} ticks={3} label="1.5 M" color={X.seaL} />
        <Tag x={760} y={FLOOR + 80} text="SAME TABLE" size={46} bg={X.jadeD} o={on(f, t.change38, 8)} />
        <g opacity={on(f, t.korea39 - 4, 8)}>
          <Note x={1560} y={540} s={0.7} color={X.sea} value="1,360" sym="₩" />
          <Tag x={1560} y={700} text="$1 = ₩1,360" size={50} bg={X.seaD} o={on(f, t.sixty39, 8)} />
          <Tag x={1560} y={790} text="EVEN SMALLER UNIT" size={40} bg={X.ink} o={on(f, t.smaller40, 8)} />
        </g>
      </g>}

      {/* ---------------- B) Turkey 2005: six zeros off ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        <Tag x={960} y={300} text="1 JANUARY 2005 · TURKEY" size={50} bg={X.red} o={on(f, t.january42 - 2, 8)} />
        <Note x={760} y={520} s={1.2} w={lerp(760, 380, zerosOff / 6)} color={X.red} value={label} sym="₺" o={on(f, t.real41 - 2, 8)} />
        {Array.from({ length: 6 }, (_, k) => { const at = span(f, t.six42 + (k / 6) * (t.million43 + 4 - t.six42), t.six42 + ((k + 1) / 6) * (t.million43 + 4 - t.six42) + 10)
          return at > 0.01 && at < 0.999 ? <text key={k} x={lerp(1060 - k * 50, 1480, at)} y={lerp(560, 840, at * at)} textAnchor="middle" fill={X.redD} opacity={1 - at * 0.4} style={{ font: `400 80px ${FONT.big}` }}>0</text> : null })}
        <g opacity={on(f, t.six42 - 4, 8)}><path d="M1400 760 L1560 760 L1540 900 L1420 900 Z" fill="#E6F2F7" stroke={X.seaD} strokeWidth={5} /><Tag x={1480} y={950} text="6 ZEROS" size={36} bg={X.seaD} /></g>
        <Tag x={760} y={700} text="1,000,000 OLD = 1 NEW" size={46} bg={X.ink} o={on(f, t.new43, 8)} />
        <g opacity={on(f, t.richer45 - 4, 8)}>
          <Bread x={300} y={FLOOR + 20} s={0.9} />
          <PriceTag x={220} y={FLOOR - 250} text={shortTag > 0.5 || on(f, t.fewer45, 6) > 0.5 ? '₺1' : '₺1,000,000'} />
        </g>
        <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.overnight44, 'point', 'smiling'], [t.richer45, 'shrug', 'neutral'], [t.same45, 'present', 'smiling']]} x={1180} y={1060} s={0.6} o={on(f, t.overnight44 - 6, 8)} />
      </g>}

      {/* ---------------- C) what matters: buys at home + moves over time, then four forces ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <g opacity={on(f, t.ruler46 - 4, 8) * (1 - on(f, AB2, 8))}>
          <Tape x={460} y={560} w={1000} p={1} ticks={20} label="UNIT, NOT STRENGTH" />
        </g>
        <g opacity={on(f, AB2, 8) * (1 - posts)}>
          <Basket x={560} y={FLOOR} o={on(f, AB2, 8)} />
          <Tag x={560} y={FLOOR + 70} text="WHAT IT BUYS AT HOME" size={40} bg={X.jadeD} o={on(f, t.home48 - 2, 8)} />
          <g opacity={on(f, t.second49 - 2, 8)}>
            <rect x={1080} y={420} width={620} height={420} rx={18} fill={X.paperL} stroke={X.paperDD} strokeWidth={5} />
            <path d={`M1120 760 ${Array.from({ length: 9 }, (_, k) => `L${1140 + k * 64} ${700 - Math.sin(k * 1.3) * 90 - k * 12}`).join(' ')}`} stroke={X.red} strokeWidth={10} fill="none" strokeLinejoin="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - span(f, t.changes49, t.time49 + 12))} />
            <Tag x={1390} y={FLOOR + 70} text="HOW ITS PRICE MOVES" size={40} bg={X.red} />
          </g>
        </g>
        {posts > 0.01 && <g opacity={posts}>{['TRADE', 'RATES', 'PRICES', 'TRUST'].map((w, j) => <Signpost key={w} x={420 + j * 360} y={FLOOR} s={1.2} text={w} color={[X.sea, X.jade, X.mustardD, X.red][j]} o={(j === 0 ? 1 : 0.45) * on(f, t.four51 + j * 4, 6) + (j === 0 ? 0 : 0) } />)}
          <Tag x={420} y={FLOOR + 70} text="FORCE ONE" size={42} bg={X.seaD} o={on(f, t.trade51, 8)} /></g>}
      </g>}

      <Headline f={f} lines={[[t.measuring36, 'SAME THING, OTHER UNIT', X.ink, 104], [t.real41, 'SIX ZEROS GONE', X.ink, 110], [t.ruler46, 'WHAT MATTERS', X.ink, 112], [t.four51, 'FOUR FORCES', X.ink, 112]]} />
      <Mark f={f} at={(EXTRA['fx-ruler'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_RULER = makePiece('fx-ruler', "Units: a wooden table measured by a yellow tape in centimetres (150 cm) and a blue tape in metres (1.5 m), same table; a won note $1 = ₩1,360, an even smaller unit; Turkey 1 January 2005: a long ₺1,000,000 note loses six zeros one by one into a glass jar and shrinks to ₺1; a loaf of bread keeps its price as its tag shrinks; what matters: a shopping basket (what it buys at home) and a line chart (how its price moves); four signposts for the forces with TRADE lit first", {
  mood: 'light', Component: Ruler, beats: [...Object.values(K), ...(EXTRA['fx-ruler'] ?? [])],
  sfx: [['s37:fifty', 'tick', 0.08], ['s37:half', 'tick', 0.08], ['s42:six', 'pop', 0.08], ['s43:new', 'ding', 0.08], ['s51:trade', 'chime', 0.08]] })
