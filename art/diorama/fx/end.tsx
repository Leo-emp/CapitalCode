// ---------------------------------------------------------------- s147–s161: the payoff — what is your money worth?
// A) s147–s150 back at the Tokyo booth: you again, $100 in, the thick red stack out (¥15,823); the stack gets a
//              "SMALL UNIT · 1949" label instead of WEAK; the thin pound stack beside it: "BIGGER UNIT".
// B) s151–s156 the four forces as four signposts on the map, each lighting with its one-line meaning; then RATES
//              glows brightest with the yen's fall 115 → 162 drawn on its plank.
// C) s157–s161 the test: two burger towers — in Japan your ¥15,823 stacks about 31 burgers at ¥500; at home your
//              $100 stacks about 16 at $6.22; you celebrate; the last frame: a price tag on a banknote, then the
//              tag lifts away to show the basket of what it buys.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Airport, Booth, Burger, FLOOR, MapWall, Note, NoteStack, PriceTag, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'
import { Signpost } from './hook'

const K = {
  back147: 's147:back', counter147: 's147:counter', tokyo147: 's147:tokyo',
  handed148: 's148:handed', hundred148: 's148:hundred', sixteen148: 's148:sixteen', yen148: 's148:yen',
  weak149: 's149:weak', history149: 's149:history', small149: 's149:small', reset149: 's149:reset',
  pounds150: 's150:pounds', london150: 's150:london', better150: 's150:better', bigger150: 's150:bigger',
  four151: 's151:four', forces151: 's151:forces',
  trade152: 's152:trade', world152: 's152:world',
  interest153: 's153:interest', earn153: 's153:earn',
  inflation154: 's154:inflation', rising154: 's154:rising',
  trust155: 's155:trust', believe155: 's155:believe', value155: 's155:value',
  last156: 's156:last', fall156: "s156:yen's", two156: 's156:two', gap156: 's156:gap', rates156: 's156:rates',
  test157: 's157:test', units157: 's157:units', buy157: 's157:buy',
  sixteen158: 's158:sixteen', july158: "s158:july's", burger158: 's158:burger', thirtyone158: 's158:thirtyone', japan158: 's158:japan',
  home159: 's159:home', six159: 's159:six', hundred159: 's159:hundred', sixteen159: 's159:sixteen',
  news160: 's160:news', twice160: 's160:twice', far160: 's160:far',
  number161: "s161:currency's", price161: 's161:price', tag161: 's161:tag', buys161: 's161:buys', real161: 's161:real', value161: 's161:value',
}

const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.four151 - 4, BC = t.test157 - 4, CD = t.number161 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const give = easeInOut(span(f, t.handed148, t.hundred148 + 10)), back = easeInOut(span(f, t.sixteen148 - 6, t.yen148 + 6))
  const posts: [string, string, number, string][] = [['TRADE', 'WHO WANTS ITS THINGS', t.trade152, X.sea], ['RATES', 'WHAT MONEY EARNS THERE', t.interest153, X.jade], ['PRICES', 'HOW FAST THEY RISE', t.inflation154, X.mustardD], ['TRUST', 'WILL IT HOLD ITS VALUE', t.trust155, X.red]]
  const glow = on(f, t.last156, 10)
  const jp = Math.round(lerp(0, 31, easeInOut(span(f, t.burger158 - 6, t.thirtyone158 + 6))))
  const us = Math.round(lerp(0, 16, easeInOut(span(f, t.six159 - 6, t.sixteen159 + 6))))
  const lift = easeInOut(span(f, t.buys161 - 6, t.real161 + 10))
  // # a tower of burgers drawn as stacked buns (n of them) in rows of four
  const Tower: React.FC<{ x: number; n: number; color: string }> = ({ x, n, color }) => (
    <g>{Array.from({ length: n }, (_, k) => { const col = k % 4, row = Math.floor(k / 4); return <g key={k} transform={`translate(${x - 135 + col * 90} ${FLOOR - 30 - row * 62})`}>
      <path d="M-38 0 Q-38 8 0 8 Q38 8 38 0 Z" fill="#D99A52" /><rect x={-40} y={-14} width={80} height={12} rx={5} fill="#6B3B22" /><rect x={-42} y={-20} width={84} height={6} rx={3} fill="#7DBE5A" /><path d="M-38 -22 Q-38 -56 0 -56 Q38 -56 38 -22 Z" fill="#E0A55C" />
    </g> })}<rect x={x - 190} y={FLOOR - 8} width={380} height={16} rx={8} fill={color} /></g>
  )
  return (
    <g>
      <XDefs />
      {/* ---------------- A) back at the counter ---------------- */}
      {A > 0 && <g opacity={A}>
        <Airport city="TOKYO" />
        <Booth x={1420} y={FLOOR} s={0.95} rows={[['$100', '¥15,823']]} />
        <Note x={lerp(420, 1330, give)} y={lerp(640, 690, give)} s={0.55} color={X.jade} value="100" sym="$" o={on(f, t.handed148 - 4, 6) * (1 - on(f, t.hundred148 + 12, 8))} />
        <NoteStack x={lerp(1420, 520, back)} y={850} n={18} color={X.red} w={200} o={on(f, t.sixteen148 - 6, 8)} />
        <Tag x={520} y={640} text={on(f, t.history149, 6) > 0.5 ? 'SMALL UNIT · 1949' : '¥15,823'} size={48} bg={X.red} o={on(f, t.sixteen148, 8) * (1 - on(f, t.pounds150 - 4, 8))} />
        <g opacity={on(f, t.pounds150 - 4, 8)}>
          <NoteStack x={840} y={850} n={4} color={X.plum} w={190} />
          <Tag x={850} y={760} text="£75 · BIGGER UNIT" size={40} bg={X.plum} o={on(f, t.bigger150 - 4, 8)} />
          <Tag x={520} y={640} text="¥ · SMALLER UNIT" size={44} bg={X.red} />
        </g>
        <Person f={f} who="hero" beats={[[0, 'idle', 'smiling'], [t.handed148, 'offer', 'smiling'], [t.weak149, 'crossNoA', 'smug', 'crossNoB', 12], [t.history149, 'explain', 'smiling'], [t.better150, 'shrug', 'smug']]} x={250} y={1060} s={0.82} />
      </g>}

      {/* ---------------- B) the four forces ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        {posts.map(([w, sub, at, col], j) => { const o = on(f, at - 4, 8); const bright = j === 1 ? 1 : 1 - 0.55 * glow
          return <g key={w} opacity={o * bright}>
            <Signpost x={300 + j * 440} y={FLOOR - 60} s={1.35} text={w} color={col} />
            <Tag x={300 + j * 440} y={FLOOR + 30} text={sub} size={30} bg={X.ink} />
          </g> })}
        <g opacity={glow}>
          <circle cx={740} cy={FLOOR - 360} r={190} fill={X.jadeL} opacity={0.5} />
          <Tag x={740} y={420} text="THE YEN'S FALL: ¥115 → ¥162" size={44} bg={X.jadeD} o={on(f, t.gap156 - 4, 8)} />
        </g>
      </g>}

      {/* ---------------- C) the test: what it buys ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        {/* # the opener: don't count the units (a stack, crossed), look at what they buy (a basket, ticked) */}
        <g opacity={on(f, t.test157, 8) * (1 - on(f, t.burger158 - 8, 8))}>
          <NoteStack x={600} y={FLOOR - 30} n={22} color={X.red} w={240} />
          <Tag x={600} y={FLOOR + 50} text="HOW MANY UNITS" size={40} bg={X.ink} o={on(f, t.units157 - 2, 6)} />
          <g strokeLinecap="round" stroke={X.red} strokeWidth={18} opacity={on(f, t.units157 + 4, 8)}><line x1={460} y1={560} x2={740} y2={840} /><line x1={740} y1={560} x2={460} y2={840} /></g>
          <g opacity={on(f, t.buy157 - 2, 8)} transform={`translate(1320 ${FLOOR - 30})`}><path d="M-170 -150 L170 -150 L140 0 L-140 0 Z" fill={X.brownL} stroke={X.brown} strokeWidth={6} /><path d="M-140 -150 Q0 -320 140 -150" stroke={X.brown} strokeWidth={10} fill="none" /><circle cx={-60} cy={-190} r={40} fill={X.red} /><rect x={0} y={-260} width={60} height={110} rx={10} fill={X.sea} /><Tag x={0} y={80} text="WHAT THEY BUY" size={40} bg={X.jadeD} /></g>
        </g>
        <Tower x={520} n={jp} color={X.red} />
        <Tower x={1400} n={us} color={X.navy} />
        <Tag x={520} y={FLOOR + 70} text="IN JAPAN: ¥15,823 ÷ ¥500" size={38} bg={X.red} o={on(f, t.sixteen158 - 4, 8)} />
        <Tag x={1400} y={FLOOR + 70} text="AT HOME: $100 ÷ $6.22" size={38} bg={X.navy} o={on(f, t.home159 - 4, 8)} />
        <Tag x={520} y={340} text="ABOUT 31" size={66} bg={X.red} o={on(f, t.thirtyone158, 8)} />
        <Tag x={1400} y={340} text="ABOUT 16" size={66} bg={X.navy} o={on(f, t.sixteen159, 8)} />
        <Tag x={960} y={262} text="BURGER PRICES: JULY 2026 · THE ECONOMIST" size={26} bg={X.inkL} o={on(f, t.july158, 8)} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'thinking'], [t.thirtyone158, 'point', 'shocked'], [t.news160, 'celebrate', 'smiling'], [t.twice160, 'thumbsUp', 'smiling']]} x={960} y={1060} s={0.66} o={on(f, t.units157 - 4, 8)} />
        <Tag x={960} y={600} text="ALMOST 2× AS FAR" size={52} bg={X.jadeD} o={on(f, t.twice160, 8)} />
      </g>}

      {/* ---------------- D) a price tag, and the real value under it ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <MapWall />
        <Note x={960} y={560} s={1.4} color={X.red} value="1,000" sym="¥" />
        <g transform={`translate(0 ${-lift * 260})`} opacity={1 - lift * 0.3}><PriceTag x={1080} y={420} text="JUST A NUMBER" s={1.1} o={on(f, t.price161 - 2, 8)} /></g>
        <g opacity={lift}>
          <Burger x={760} y={920} s={0.8} />
          <g transform="translate(1160 920)"><path d="M-150 -120 L150 -120 L125 0 L-125 0 Z" fill={X.brownL} stroke={X.brown} strokeWidth={6} /><circle cx={-50} cy={-150} r={36} fill={X.red} /><rect x={0} y={-210} width={56} height={100} rx={10} fill={X.sea} /></g>
          <Tag x={960} y={1010} text="WHAT IT BUYS = ITS REAL VALUE" size={44} bg={X.jadeD} o={on(f, t.real161, 8)} />
        </g>
      </g>}

      <Headline f={f} lines={[[t.back147, 'BACK AT THE COUNTER', X.ink, 108], [t.four151, 'THE FOUR FORCES', X.ink, 112], [t.test157, "DON'T COUNT. LOOK AT WHAT IT BUYS", X.ink, 88], [t.number161, 'A PRICE TAG', X.ink, 112]]} />
      <Mark f={f} at={(EXTRA['fx-end'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_END = makePiece('fx-end', "Payoff: back at the Tokyo booth you hand over $100 and the thick red stack comes back, now labelled a small unit set in 1949 beside a thin pound stack labelled a bigger unit; the four forces as signposts on the map — trade, rates, prices, trust — each with its meaning, RATES glowing for the yen's fall from ¥115 to ¥162; the test: a tower of about 31 burgers in Japan (¥15,823 ÷ ¥500) next to about 16 at home ($100 ÷ $6.22) and you cheering, almost twice as far; a yen note with a JUST A NUMBER price tag that lifts away to show a burger and a basket — what it buys is its real value", {
  mood: 'light', Component: End, beats: [...Object.values(K), ...(EXTRA['fx-end'] ?? [])],
  sfx: [['s148:yen', 'cash', 0.08], ['s156:gap', 'ding', 0.08], ['s158:thirtyone', 'pop', 0.08], ['s159:sixteen', 'pop', 0.08], ['s161:value', 'chime', 0.1]] })
