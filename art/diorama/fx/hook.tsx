// ---------------------------------------------------------------- s1–s8: the hook — $100 at the airport
// A) s1–s2  Tokyo airport: you walk up to a red exchange booth and hand a green $100 note across; a thick
//           stack of red yen notes slides back and the board lights "$100 → ¥15,823".
// B) s3     London airport at dusk: the same note goes in, a thin stack of purple pound notes comes back: £75.
// C) s4–s6  you look from a big stack to a small stack and frown; a balance scale tips — "weak" yen pan
//           down — then a big red question mark on the scale; you shrug, then smile (no degree needed).
// D) s7–s8  the road of the video on a map: a dotted route links five stops drawn as objects (a price tag,
//           a ruler, four signposts for the forces, a burger on a magnifier for the final test).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Airport, Booth, Burger, FLOOR, MapWall, Note, NoteStack, PriceTag, Scale, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  land1: 's1:land', counter1: 's1:counter', hand1: 's1:hand', dollars1: 's1:dollars', worth1: 's1:worth',
  rate2: 's2:rate', fees2: 's2:fees', back2: 's2:back', sixteen2: 's2:sixteen', yen2: 's2:yen',
  london3: 's3:london', same3: 's3:same', pounds3: 's3:pounds', seventy3: 's3:seventyfive',
  thinking4: 's4:thinking', weak4: 's4:weak', strong4: 's4:strong',
  big5: 's5:big', nothing5: 's5:nothing',
  banker6: 's6:banker', why6: 's6:why',
  step7: 's7:step', price7: 's7:price', numbers7: 's7:numbers', four7: 's7:four', forces7: 's7:forces',
  end8: 's8:end', test8: 's8:test', abroad8: 's8:abroad',
}
// # a signpost with an arrow plank
export const Signpost: React.FC<{ x: number; y: number; s?: number; o?: number; text: string; color?: string }> = ({ x, y, s = 1, o = 1, text, color = X.red }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={80} ry={10} fill="#000" opacity={0.14} />
    <rect x={-10} y={-260} width={20} height={260} fill={X.brown} />
    <path d="M-110 -250 L100 -250 L135 -215 L100 -180 L-110 -180 Z" fill={color} />
    <text x={-5} y={-200} textAnchor="middle" fill="#fff" style={{ font: `400 40px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>
  </g>
)
// # a big question mark drawn as a sign
export const Question: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = X.red }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={110} fill={color} /><text y={60} textAnchor="middle" fill="#fff" style={{ font: `400 190px ${FONT.big}` }}>?</text>
  </g>
)

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.london3 - 6, BC = t.thinking4 - 4, CD = t.step7 - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  // # A: you walk to the booth, the note slides in, the yen slide back
  const walk = easeInOut(span(f, t.land1, t.counter1 + 6))
  const give = easeInOut(span(f, t.hand1, t.dollars1 + 8))
  const back = easeInOut(span(f, t.back2, t.yen2 + 6))
  const giveL = easeInOut(span(f, t.same3, t.same3 + 18)), backL = easeInOut(span(f, t.pounds3 - 10, t.pounds3 + 8))
  const tip = easeInOut(span(f, t.weak4, t.strong4 + 6))
  const stops: [string, number, number][] = [['tag', 330, t.price7], ['ruler', 760, t.numbers7], ['posts', 1180, t.forces7], ['test', 1610, t.test8]]
  const route = on(f, t.step7, 30)
  return (
    <g>
      <XDefs />
      {/* ---------------- A) Tokyo: $100 in, ¥15,823 out ---------------- */}
      {A > 0 && <g opacity={A}>
        <Airport city="TOKYO" />
        <Booth x={1240} y={FLOOR} s={0.95} rows={[['$100', '¥15,823']]} lit={on(f, t.sixteen2, 8)} />
        <Note x={lerp(560, 1150, give)} y={lerp(640, 690, give)} s={0.55} color={X.jade} value="100" sym="$" o={on(f, t.hand1 - 4, 6) * (1 - on(f, t.dollars1 + 10, 8))} />
        <NoteStack x={lerp(1240, 700, back)} y={850} n={lerp(4, 18, back)} color={X.red} w={240} o={on(f, t.back2 - 2, 8)} />
        <Tag x={lerp(1240, 700, back)} y={640} text="¥15,823" size={56} bg={X.red} o={on(f, t.sixteen2, 8)} />
        <Person f={f} who="hero" beats={[[0, 'walkA', 'neutral', 'walkB', 10], [t.counter1 + 6, 'idle', 'smiling'], [t.hand1, 'offer', 'smiling'], [t.worth1, 'think', 'thinking'], [t.sixteen2, 'shock', 'shocked']]} x={lerp(120, 420, walk)} y={1060} s={0.82} />
      </g>}

      {/* ---------------- B) London: same $100, about £75 ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Airport city="LONDON" tone="dusk" />
        <Booth x={1240} y={FLOOR} s={0.95} color={X.plum} rows={[['$100', '£75']]} lit={on(f, t.seventy3, 8)} />
        <Note x={lerp(560, 1150, giveL)} y={lerp(640, 690, giveL)} s={0.55} color={X.jade} value="100" sym="$" o={on(f, t.same3 - 4, 6) * (1 - on(f, t.same3 + 20, 8))} />
        <NoteStack x={lerp(1240, 700, backL)} y={850} n={lerp(2, 5, backL)} color={X.plum} w={240} o={on(f, t.pounds3 - 10, 8)} />
        <Tag x={lerp(1240, 700, backL)} y={720} text="£75" size={56} bg={X.plum} o={on(f, t.seventy3, 8)} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.same3, 'offer', 'neutral'], [t.pounds3, 'scratchHead', 'thinking']]} x={420} y={1060} s={0.82} />
      </g>}

      {/* ---------------- C) big stack vs small stack: weak? strong? ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <Scale x={1150} y={FLOOR} s={1} tilt={lerp(0, -14, tip) * (1 - on(f, t.big5, 14)) + Math.sin(f / 9) * 1.2}
          left={<g transform="translate(0 0)"><NoteStack x={0} y={0} n={16} color={X.red} w={200} /><Tag x={0} y={-190} text={on(f, t.weak4, 6) > 0.5 && on(f, t.big5, 10) < 0.5 ? 'WEAK?' : 'YEN'} size={44} bg={X.red} /></g>}
          right={<g><NoteStack x={0} y={0} n={4} color={X.plum} w={200} /><Tag x={0} y={-90} text={on(f, t.strong4, 6) > 0.5 && on(f, t.big5, 10) < 0.5 ? 'STRONG?' : 'POUND'} size={44} bg={X.plum} /></g>} />
        <Question x={1150} y={330} s={0.8} o={on(f, t.nothing5 - 4, 8)} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.weak4, 'point', 'thinking'], [t.big5, 'scratchHead', 'worried'], [t.banker6, 'shrug', 'smug'], [t.why6, 'thumbsUp', 'smiling']]} x={360} y={1060} s={0.82} />
      </g>}

      {/* ---------------- D) the road of the video ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <MapWall />
        <path d="M180 760 C 400 620, 520 860, 760 740 S 1100 640, 1300 760 S 1650 820, 1780 700" stroke={X.red} strokeWidth={10} strokeDasharray="26 22" fill="none" strokeDashoffset={(1 - route) * 2400} opacity={route > 0.01 ? 1 : 0} pathLength={2400} />
        {stops.map(([kind, x, at], k) => { const o = on(f, at - 2, 8); return o > 0.01 && <g key={k} opacity={o}>
          {kind === 'tag' && <PriceTag x={x - 150} y={620} text="$1 = ¥158" s={1.15} />}
          {kind === 'ruler' && <g><rect x={x - 170} y={600} width={340} height={56} rx={8} fill={X.mustard} stroke={X.mustardD} strokeWidth={3} />{Array.from({ length: 11 }, (_, j) => <rect key={j} x={x - 160 + j * 32} y={600} width={4} height={j % 5 ? 18 : 34} fill={X.ink} />)}</g>}
          {kind === 'posts' && <g>{['TRADE', 'RATES', 'PRICES', 'TRUST'].map((w, j) => <Signpost key={w} x={x - 165 + j * 110} y={800 - (j % 2) * 60} s={0.8} text={w} color={[X.sea, X.jade, X.mustardD, X.red][j]} o={on(f, at + j * 5, 6)} />)}</g>}
          {kind === 'test' && <g><Burger x={x} y={740} s={1.25} /><circle cx={x + 40} cy={600} r={120} fill="none" stroke={X.ink} strokeWidth={14} opacity={on(f, t.abroad8 - 6, 8)} /><rect x={x + 120} y={680} width={26} height={150} rx={10} fill={X.ink} transform={`rotate(-40 ${x + 133} 690)`} opacity={on(f, t.abroad8 - 6, 8)} /></g>}
        </g> })}
      </g>}

      <Headline f={f} lines={[[t.land1, 'YOUR $100 IN TOKYO', X.ink, 104], [t.london3, 'THE SAME $100 IN LONDON', X.ink, 100], [t.thinking4, 'WEAK YEN, STRONG POUND?', X.ink, 100], [t.step7, 'STEP BY STEP', X.ink, 110]]} />
      <Mark f={f} at={(EXTRA['fx-hook'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_HOOK = makePiece('fx-hook', "Hook: you walk through Tokyo airport to a red exchange booth, hand over a green $100 note and get a thick stack of red yen back (¥15,823); in London at dusk the same note brings back a thin purple stack (£75); a balance scale with the big yen stack and small pound stack tips as you wonder weak or strong, a red question mark rises; the road of the video on a map: a price tag, a ruler, four signposts (trade, rates, prices, trust) and a burger under a magnifier", {
  mood: 'light', Component: Hook, beats: [...Object.values(K), ...(EXTRA['fx-hook'] ?? [])],
  sfx: [['s2:sixteen', 'ding', 0.1], ['s3:seventyfive', 'ding', 0.08], ['s5:nothing', 'pop', 0.08]] })
