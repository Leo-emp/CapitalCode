// ---------------------------------------------------------------- s16–s20: the old way, rules written by hand
// grandma's garden: a sorting table with a tray and two baskets (RIPE / NOT YET); you write the rule card by hand.
// s17 a red and a green tomato; s18 rule IF RED → RIPE: the red one rolls into RIPE (tick);
// s19 a yellow ripe one, a striped ripe one and a shaded red one each roll into NOT YET (wrong, red cross);
// s20 the rule card unrolls into a long scroll (more and more rules) and a tomato still lands wrong: you facepalm.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Cross, Garden, Mark, RDefs, RGrain, R, Tick, Tomato, cues, type TomKind } from './kit'

const K = {
  decades16: 's16:decades', rules16: 's16:rules', hand16: 's16:hand',
  computer17: 's17:computer', ripe17: 's17:ripe', unripe17: 's17:unripe',
  rule18: 's18:rule', red18: 's18:red', ripe18: "s18:ripe",
  yellow19: 's19:yellow', striped19: 's19:striped', shade19: 's19:shade', brown19: 's19:brown',
  add20: 's20:add', another20: 's20:another', hundred20: 's20:hundred', fooled20: 's20:fooled',
}
// # one basket with a label board
const Basket: React.FC<{ x: number; label: string; color: string }> = ({ x, label, color }) => (
  <g>
    <ellipse cx={x} cy={1000} rx={170} ry={22} fill="#000" opacity={0.15} />
    <path d={`M${x - 160} 860 L${x - 130} 990 H${x + 130} L${x + 160} 860 Z`} fill={R.woodL} stroke={R.woodD} strokeWidth={5} />
    {[0, 1, 2].map((k) => <line key={k} x1={x - 150 + k * 6} y1={890 + k * 34} x2={x + 150 - k * 6} y2={890 + k * 34} stroke={R.woodD} strokeWidth={4} />)}
    <rect x={x - 110} y={1000} width={220} height={56} rx={10} fill={color} /><text x={x} y={1040} textAnchor="middle" fill="#fff" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>{label}</text>
  </g>
)
const Rules: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const RIPE = 1080, NOT = 1560, TRAY = { x: 700, y: 730 }
  // # each tomato: kind, when it lands on the tray, which basket the rule sends it to, right or wrong
  const toms: [TomKind, number, number, boolean][] = [['red', t.red18 - 6, RIPE, true], ['yellow', t.yellow19 - 6, NOT, false], ['striped', t.striped19 - 6, NOT, false], ['shade', t.shade19 - 6, NOT, false], ['yellow', t.fooled20 - 18, NOT, false]]
  const scroll = easeInOut(span(f, t.add20 - 4, t.hundred20 + 10))
  const count = f < t.add20 ? 1 : Math.round(lerp(2, 100, span(f, t.add20, t.hundred20 + 6)))
  return (
    <g>
      <RDefs />
      <Garden f={f} />
      <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.rules16, 'signA', 'thinking', 'signB', 14], [t.computer17, 'point', 'thinking'], [t.red18, 'thumbsUp', 'smiling'], [t.yellow19, 'shock', 'shocked'], [t.add20, 'signA', 'worried', 'signB', 12], [t.fooled20, 'facepalm', 'worried']]} x={200} y={1060} s={0.78} />
      {/* # the rule card on a clipboard; unrolls into a long scroll from "add" */}
      <g transform="translate(540 330)" opacity={on(f, t.rules16 - 4, 10)}>
        <rect x={-150} y={-60} width={300} height={170 + scroll * 260} rx={10} fill="#FFFDF5" stroke="#D8CDB5" strokeWidth={3} />
        <rect x={-50} y={-76} width={100} height={30} rx={8} fill={R.steelD} />
        <text x={0} y={10} textAnchor="middle" fill={R.ink} opacity={on(f, t.rule18 - 2, 8)} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 2 }}>IF RED → RIPE</text>
        {Array.from({ length: Math.min(9, count - 1) }, (_, k) => <rect key={k} x={-120} y={50 + k * 40} width={240 - (k % 3) * 40} height={14} rx={7} fill="#CFC6B4" />)}
        {count > 1 && <text x={0} y={140 + scroll * 260} textAnchor="middle" fill={R.tomatoD} style={{ font: '400 44px "Bebas Neue"', letterSpacing: 2 }}>{`RULE NO. ${count}`}</text>}
      </g>
      {/* # sorting table + tray */}
      <rect x={520} y={780} width={380} height={24} rx={8} fill={R.woodD} /><rect x={540} y={804} width={20} height={100} fill={R.woodD} /><rect x={860} y={804} width={20} height={100} fill={R.woodD} />
      <rect x={560} y={760} width={300} height={24} rx={10} fill={R.woodL} />
      <Basket x={RIPE} label="RIPE" color={R.green} /><Basket x={NOT} label="NOT YET" color={R.inkSoft} />
      {/* # s17: a ripe and an unripe tomato side by side on the tray */}
      {f < t.red18 - 8 && <g opacity={on(f, t.ripe17 - 4, 8)}><Tomato x={640} y={700} r={52} kind="red" /><Tomato x={780} y={700} r={52} kind="green" o={on(f, t.unripe17 - 4, 8)} /></g>}
      {toms.map(([kind, a, to, ok], k) => { const nx = toms[k + 1]?.[1] ?? 9e9
        if (f < a || f > nx + 4) return null
        const roll = easeInOut(span(f, a + 10, a + 30)), x = lerp(TRAY.x, to, roll), y = lerp(TRAY.y - 30, 900, roll) - Math.sin(roll * Math.PI) * 120
        return <g key={k}><Tomato x={x} y={y} r={52} kind={kind} />
          {ok ? <Tick x={to} y={800} r={46} p={span(f, a + 30, a + 40)} /> : <Cross x={to} y={800} r={50} p={span(f, a + 30, a + 40)} />}</g> })}
      <Headline f={f} lines={[[t.decades16, 'THE OLD WAY: WRITE THE RULES', R.ink, 96], [t.yellow19, 'THE RULE GETS FOOLED', R.ink, 100], [t.add20, 'MORE RULES… STILL WRONG', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-rules'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_RULES = makePiece('rk-rules', "The old way in grandma's garden: you write a rule card by hand (IF RED → RIPE) beside a sorting table with two baskets, RIPE and NOT YET; a red tomato rolls into RIPE with a tick, then a yellow ripe one, a striped ripe one and a shaded red one each roll into NOT YET with a red cross; the rule card unrolls into a long scroll counting up to rule no. 100 and a tomato still lands wrong: you facepalm", {
  mood: 'light', Component: Rules, beats: [...Object.values(K), ...(EXTRA['rk-rules'] ?? [])],
  sfx: [['s18:red', 'ding', 0.07], ['s19:yellow', 'thud', 0.07], ['s20:fooled', 'thud', 0.07]] })
