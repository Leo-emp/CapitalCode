// ---------------------------------------------------------------- s137–s146: Hong Kong — a promised price
// A) s137–s140 a Hong Kong harbour at dusk: a little boat labelled HK$ floats in a canal between two lock gates —
//              the top gate marked 7.75, the bottom gate 7.85 (HK$ per US$1); a plaque "LINKED SINCE 1983".
// B) s141–s144 step by step: the boat drifts down to the 7.85 gate (too weak) — the authority's vault opens, US$
//              notes go out, HK$ come in, the water lifts the boat back up; then it drifts up to 7.75 (too strong) —
//              HK$ go out, US$ come in, it settles; a marker: 6 NOV 2026 · 7.84, inside the band.
// C) s145–s146 the vault full of US$ reserves holds the gates up like pillars; a handshake: trust because the
//              reserves are really there.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Arrow, Canal, FLOOR, MapWall, Note, Tag, Vault, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  places137: 's137:places', step137: 's137:step', further137: 's137:further', market137: 's137:market', fixed137: 's137:fixed',
  hong138: 's138:hong', example138: 's138:example',
  eightythree139: 's139:eightythree', linked139: 's139:linked', dollar139: 's139:dollar',
  authority140: 's140:authority', promises140: 's140:promises', seven140: 's140:seven', five140: 's140:five', eight140: 's140:eight', per140: 's140:per',
  keeps141: 's141:keeps', step141: 's141:step',
  weak142: 's142:weak', hits142: 's142:hits', sells142: 's142:sells', reserves142: 's142:reserves', buys142: 's142:buys', lifts142: 's142:lifts',
  strong143: 's143:strong', hits143: 's143:hits', opposite143: 's143:opposite', sells143: 's143:sells', buys143: 's143:buys',
  sixth144: 's144:sixth', four144: 's144:four', band144: 's144:band',
  promise145: 's145:promise', enough145: 's145:enough', back145: 's145:back',
  fixed146: 's146:fixed', trust146: 's146:trust', believe146: 's146:believe', really146: 's146:really',
}
// # the band: y of a rate in the canal (7.75 top … 7.85 bottom)
const Y = (r: number) => 380 + ((r - 7.75) / 0.1) * 420

const HK: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.keeps141 - 4, BC = t.promise145 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  // # the boat's rate over time: 7.80 → drifts to 7.85 → lifted → drifts to 7.75 → settles at 7.84
  const r = f < t.weak142 ? 7.8 + Math.sin(f / 20) * 0.01
    : f < t.lifts142 ? lerp(7.8, 7.85, easeInOut(span(f, t.weak142, t.hits142 + 8)))
    : f < t.strong143 ? lerp(7.85, 7.8, easeInOut(span(f, t.lifts142, t.lifts142 + 20)))
    : f < t.opposite143 ? lerp(7.8, 7.75, easeInOut(span(f, t.strong143, t.hits143 + 8)))
    : f < t.sixth144 ? lerp(7.75, 7.79, easeInOut(span(f, t.opposite143, t.buys143 + 14)))
    : lerp(7.79, 7.84, easeInOut(span(f, t.sixth144, t.four144 + 6)))
  const outUS = easeInOut(span(f, t.sells142, t.buys142 + 6)), outHK = easeInOut(span(f, t.sells143, t.buys143 + 6))
  const openA = on(f, t.reserves142 - 6, 8) * (1 - on(f, t.lifts142 + 10, 8)), openB = on(f, t.sells143 - 6, 8) * (1 - on(f, t.buys143 + 14, 8))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) a boat between two gates ---------------- */}
      {(A > 0 || Bs > 0) && <g opacity={Math.max(A, Bs)}>
        <Canal />
        {/* the two gates */}
        <g opacity={on(f, t.seven140 - 2, 8)}>
          <rect x={560} y={Y(7.75) - 16} width={520} height={32} rx={8} fill={X.jadeD} /><Tag x={430} y={Y(7.75) + 12} text="7.75" size={56} bg={X.jadeD} />
        </g>
        <g opacity={on(f, t.eight140 - 2, 8)}>
          <rect x={560} y={Y(7.85) - 16} width={520} height={32} rx={8} fill={X.redD} /><Tag x={430} y={Y(7.85) + 12} text="7.85" size={56} bg={X.redD} />
        </g>
        <Tag x={820} y={Y(7.85) + 110} text="HK$ PER US$1" size={36} bg={X.ink} o={on(f, t.per140, 8)} />
        {/* the boat */}
        <g transform={`translate(820 ${Y(r)})`} opacity={on(f, t.step137 - 4, 8)}>
          <path d="M-150 -10 L150 -10 L110 50 L-110 50 Z" fill={X.red} /><rect x={-6} y={-170} width={12} height={160} fill={X.ink} /><path d="M6 -160 L110 -40 L6 -40 Z" fill="#fff" />
          <text y={38} textAnchor="middle" fill="#fff" style={{ font: `400 44px ${FONT.big}` }}>HK$</text>
        </g>
        <g opacity={on(f, t.eightythree139 - 2, 8) * (1 - Bs)} transform="translate(1500 360)"><rect x={-230} y={-60} width={460} height={110} rx={14} fill="url(#fx-gold)" stroke={X.mustardD} strokeWidth={6} /><text y={18} textAnchor="middle" fill={X.ink} style={{ font: `400 56px ${FONT.big}`, letterSpacing: 3 }}>LINKED SINCE 1983</text></g>
        {/* the authority's vault (from step two on) */}
        <g opacity={on(f, t.authority140 - 4, 8)}>
          <Vault x={1500} y={FLOOR + 70} s={0.72} open={Math.max(openA, openB)} fillN={6} />
          <Tag x={1500} y={FLOOR + 115} text="MONETARY AUTHORITY" size={34} bg={X.ink} />
        </g>
        {/* step one: too weak → US$ out, HK$ in */}
        {outUS > 0.01 && outUS < 0.999 && <g><Note x={lerp(1500, 1000, outUS)} y={lerp(640, Y(r) + 40, outUS)} s={0.3} color={X.jade} value="" sym="US$" /><Note x={lerp(980, 1480, outUS)} y={lerp(Y(r) + 80, 700, outUS)} s={0.3} color={X.red} value="" sym="HK$" /></g>}
        <Tag x={1500} y={520} text="TOO WEAK: SELLS US$, BUYS HK$" size={36} bg={X.redD} o={on(f, t.sells142, 8) * (1 - on(f, t.strong143 - 4, 8))} />
        <Arrow x1={1150} y1={Y(7.85)} x2={1150} y2={Y(7.8)} p={on(f, t.lifts142, 10) * (1 - on(f, t.strong143 - 4, 8))} color={X.jade} />
        {/* step two: too strong → HK$ out, US$ in */}
        {outHK > 0.01 && outHK < 0.999 && <g><Note x={lerp(1500, 1000, outHK)} y={lerp(640, Y(r) + 40, outHK)} s={0.3} color={X.red} value="" sym="HK$" /><Note x={lerp(980, 1480, outHK)} y={lerp(Y(r) + 80, 700, outHK)} s={0.3} color={X.jade} value="" sym="US$" /></g>}
        <Tag x={1500} y={520} text="TOO STRONG: SELLS HK$, BUYS US$" size={36} bg={X.jadeD} o={on(f, t.sells143, 8) * (1 - on(f, t.sixth144 - 4, 8))} />
        <Tag x={1500} y={520} text="6 NOV 2026: 7.84" size={46} bg={X.ink} o={on(f, t.four144 - 2, 8)} />
        <Tag x={820} y={Y(7.84) - 110} text="INSIDE THE BAND" size={36} bg={X.jadeD} o={on(f, t.band144 - 2, 8)} />
      </g>}

      {/* ---------------- C) reserves hold the promise up ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <Vault x={960} y={FLOOR} s={1} open={on(f, t.enough145 - 4, 12)} fillN={6} />
        <Tag x={960} y={FLOOR + 70} text="US$ RESERVES" size={46} bg={X.jadeD} o={on(f, t.enough145, 8)} />
        <Person f={f} who="investorF" beats={[[0, 'idle', 'neutral'], [t.trust146, 'handshake', 'smiling']]} x={420} y={1060} s={0.72} o={on(f, t.fixed146 - 6, 8)} />
        <Person f={f} who="owner" beats={[[0, 'idle', 'neutral'], [t.trust146, 'handshake', 'smiling']]} x={1500} y={1060} s={0.72} flip o={on(f, t.fixed146 - 6, 8)} />
        <Tag x={960} y={300} text="BELIEVED BECAUSE IT'S BACKED" size={48} bg={X.ink} o={on(f, t.believe146, 8)} />
      </g>}

      <Headline f={f} lines={[[t.further137, 'A PROMISED PRICE', X.ink, 110], [t.keeps141, 'HOW THE PROMISE HOLDS', X.ink, 104], [t.promise145, 'BACKED BY RESERVES', X.ink, 108]]} />
      <Mark f={f} at={(EXTRA['fx-hk'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_HK = makePiece('fx-hk', "Hong Kong's promised price: at dusk a red HK$ boat floats in a canal between two lock gates, the top gate 7.75 and the bottom gate 7.85 Hong Kong dollars per US dollar, a gold plaque LINKED SINCE 1983; the monetary authority's vault beside it; when the boat sinks to 7.85 (too weak) the vault sends out US dollar notes and takes in HK$, the boat lifts; when it rises to 7.75 (too strong) the reverse; it settles at 7.84 on 6 November 2026, inside the band; the vault full of US dollar reserves and a handshake — believed because it's backed", {
  mood: 'light', Component: HK, beats: [...Object.values(K), ...(EXTRA['fx-hk'] ?? [])],
  sfx: [['s142:sells', 'cash', 0.08], ['s142:lifts', 'swish', 0.08], ['s143:sells', 'cash', 0.08], ['s144:band', 'ding', 0.08]] })
