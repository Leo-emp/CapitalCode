// ---------------------------------------------------------------- s1–s11: the hook
// A) s1–s2  a sunny kitchen counter at breakfast: you with your phone; as each is named, the toothpaste, the coffee
//           and the phone glow and get a small gold "$1B+" badge (each one is a billion-dollar company's product).
// B) s3     you, doubtful; a thought cloud shows what you assume it takes: a genius light bulb and a fat money bag.
// C) s4–s6  the golden-hour street: a small stack of coins tagged $5,000 with a pair of pink scissors that snap;
//           then a play-card video with a razor box; on "billion" a gold tower rises behind them and both are
//           joined to it by dotted paths.
// D) s7–s11 YOUR BUSINESS kiosk in the middle of the street; on "four steps" it grows four glass floors, each with
//           its step emblem; the first three light up as "the first three"; the fourth shows a big "?" (the open
//           loop); on "scissors" the first floor glows and the scissors on it snip.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { AppPhone, B, BDefs, BGrain, BIG, Box, Bulb, Business, Coins, GoldTower, Kitchen, MoneyBag, Mug, PlayCard, Razor, Scissors, Street, Tag, Thought, Toothpaste, cues, fadeIn, pop, scene, win } from './kit'

const K = {
  paid1: 's1:paid', billion1: 's1:billiondollar', notice1: 's1:notice',
  tooth2: 's2:toothpaste', coffee2: 's2:coffee', app2: 's2:app', bed2: 's2:bed',
  thinking3: 's3:thinking', geniuses3: 's3:geniuses', millions3: 's3:millions',
  began4: 's4:began', five4: 's4:five', savings4: 's4:savings', scissors4: 's4:scissors',
  another5: 's5:another', video5: 's5:video', box5: 's5:box', razors5: 's5:razors',
  both6: 's6:both', billion6: 's6:billion', more6: 's6:more',
  how7: 's7:how', five7: 's7:five', billion7: 's7:billion',
  genius8: 's8:genius', rich8: 's8:rich', okay8: 's8:okay',
  four9: 's9:four', steps9: 's9:steps', first9: 's9:first', billion9: 's9:billion',
  three10: 's10:three', selling10: 's10:selling', two10: 's10:two', sold10: 's10:sold', dollars3: 's3:dollars', behind3: 's3:behind', one4: 's4:one', fourth10: 's10:fourth', nobody10: 's10:nobody', billion10: 's10:billion',
  start11: 's11:start', scissors11: 's11:scissors',
}

// # a small gold "$1B+" badge that sits on the corner of an object
const Badge: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <circle r={50} fill={B.goldD} transform="translate(3 5)" opacity={0.35} />
    <circle r={50} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={B.ink} style={BIG(40)}>$1B+</text>
  </g>
)

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.thinking3 - 6, BC = t.one4 - 4, CD = t.how7 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  // # D: the floors grow one after another across "four steps", then stay
  const floors = f < t.four9 ? 0 : lerp(0, 4, easeInOut(span(f, t.four9, t.first9 + 6)))
  const lit = [Math.max(on(f, t.three10, 8) * (1 - on(f, t.fourth10, 8)), on(f, t.scissors11, 8)), on(f, t.three10 + 4, 8) * (1 - on(f, t.fourth10, 8)), on(f, t.three10 + 8, 8) * (1 - on(f, t.fourth10, 8)), on(f, t.fourth10, 8) * (1 - on(f, t.start11, 8))]
  // # C: the scissors snap on "scissors"; the gold tower rises on "billion"
  const snip = Math.abs(Math.sin(span(f, t.scissors4, t.scissors4 + 24) * Math.PI * 2))
  const rise = span(f, t.billion6 - 4, t.billion6 + 22)
  return (
    <g>
      <BDefs />
      {A > 0 && <g opacity={A}>
        <Kitchen f={f} />
        {[[820, t.tooth2], [1150, t.coffee2], [1500, t.app2]].map(([tx, lit], k) => { const up = span(f, t.billion1 - 3 + k * 3, t.billion1 + 15 + k * 3), sh = up > 0 && up < 1 ? Math.sin(f * 2.3) * 4 * (1 - up) : 0
          return <g key={k} transform={`translate(${sh} 0)`}><GoldTower x={tx} y={865} s={0.78} h={up} f={f} o={up > 0 ? 1 : 0} />{f >= lit && <circle cx={tx} cy={600} r={230} fill="url(#bb-glow)" opacity={0.55 * on(f, lit, 8)} />}</g> })}
        <Person f={f} who="hero" beats={[[0, 'phone', 'smiling'], [t.paid1, 'phone', 'smiling'], [t.notice1, 'shrug', 'thinking'], [t.tooth2, 'point', 'smiling'], [t.app2, 'present', 'shocked']]} x={330} y={1040} s={0.92} />
        <Toothpaste x={820} y={900} s={1.1} lit={win(f, t.tooth2 - 2, t.coffee2 + 4)} />
        <Mug x={1150} y={900} s={1.05} f={f} lit={win(f, t.coffee2 - 2, t.app2 + 4)} />
        <AppPhone x={1500} y={900} s={1.05} f={f} lit={win(f, t.app2 - 2, AB)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Kitchen f={f} />
        <Person f={f} who="hero" beats={[[0, 'scratchHead', 'thinking'], [t.geniuses3, 'think', 'thinking'], [t.millions3, 'armsCrossed', 'worried']]} x={520} y={1040} s={0.95} />
        <Thought x={1180} y={470} hx={640} hy={430} w={720} h={420} o={on(f, AB + 4, 10)}>
          <Bulb x={-150} y={110} s={1.1} o={on(f, t.geniuses3 - 2, 10)} />
          <MoneyBag x={160} y={140} s={1.05 + 0.08 * Math.sin(span(f, t.dollars3, t.dollars3 + 12) * Math.PI)} o={on(f, t.millions3 - 2, 10)} />
          {[0, 1, 2].map((k) => { const p = span(f, t.behind3 + k * 3, t.behind3 + k * 3 + 16); return p > 0 && p < 1 ? <g key={k} transform={`translate(${160 + (k - 1) * 90 * p} ${40 - Math.sin(p * Math.PI) * 110 + 60 * p})`}><circle r={22} fill="url(#bb-gold)" stroke={B.goldD} strokeWidth={3} /></g> : null })}
        </Thought>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Street f={f} />
        <GoldTower x={960} y={905} s={1.0} h={rise} f={f} o={on(f, t.billion6 - 4, 8)} />
        {rise > 0 && <g opacity={span(rise, 0.4, 1)}>
          <path d="M500 900 Q640 700 810 640" stroke={B.goldD} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" fill="none" />
          <path d="M1300 560 Q1200 560 1110 640" stroke={B.goldD} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" fill="none" />
        </g>}
        <g transform={`translate(${lerp(0, -40, on(f, t.billion6, 14))} 0)`}>
          <Coins x={420} y={905} n={Math.round(lerp(1, 6, on(f, t.five4 - 2, 14)))} s={1.15} o={on(f, BC + 2, 8)} />
          <Tag x={420} y={790} dx={-60} dy={-90} text="$5,000" color={B.goldL} o={on(f, t.five4, 8)} size={46} />
          <Scissors x={640} y={560} s={0.6} r={-35} open={0.15 + 0.85 * (f < t.scissors4 ? 0.6 : snip)} o={on(f, t.scissors4 - 2, 8)} />
        </g>
        <g transform={`translate(${lerp(0, 40, on(f, t.billion6, 14))} 0)`}>
          <PlayCard x={1460} y={560} s={0.95} o={on(f, t.video5 - 2, 8)} p={span(f, t.video5, t.razors5 + 20)} />
          <Box x={1460} y={905} s={1.05} open={0.45 * on(f, t.box5, 12)} label="RAZORS" o={on(f, t.box5 - 2, 8)} />
          <Razor x={1640} y={700} s={0.62} r={14 - 14 * on(f, t.razors5, 12)} o={on(f, t.razors5 - 2, 8) * on(f, t.box5 + 6, 1)} />
        </g>
        <Tag x={960} y={905 - 560 * rise + 20} dy={-110} text="$1B +" color={B.ink} ink={B.goldL} size={52} o={on(f, t.billion6 + 6, 10)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Street f={f} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.genius8, 'crossNoA', 'smiling', 'crossNoB', 10], [t.okay8, 'thumbsUp', 'smiling'], [t.four9, 'present', 'smiling'], [t.three10, 'countOne', 'smiling'], [t.fourth10, 'pointUp', 'shocked'], [t.start11, 'point', 'smiling']]} x={430} y={1040} s={0.9} />
        <Business x={1180} y={905} s={0.88} floors={floors} lit={lit} mystery={on(f, t.fourth10, 10)} f={f} />
        <Coins x={1560} y={905} n={3} s={0.9} o={win(f, CD, t.genius8)} />
        <Coins x={1560} y={905} n={Math.round(lerp(1, 6, on(f, t.two10, 12)))} s={0.8} o={win(f, t.selling10 - 2, t.start11)} />
        <MoneyBag x={1700} y={905} s={0.7} o={win(f, t.sold10 - 2, t.start11)} />
        <GoldTower x={1600} y={905} s={0.62} h={on(f, t.billion7, 16) * (1 - on(f, t.genius8, 10))} f={f} o={win(f, t.billion7 - 4, t.genius8 + 4)} />
      </g>}
      <Headline f={f} lines={[[t.paid1, 'A BILLION-DOLLAR MORNING', B.ink, 104], [t.thinking3, 'GENIUSES WITH MILLIONS?', B.ink, 104]]} until={BC + 6} />
      <Headline f={f} lines={[[t.five4, '$5,000 AND A PAIR OF SCISSORS', B.ink, 96], [t.video5, 'ONE VIDEO, ONE BOX OF RAZORS', B.ink, 96], [t.billion6, 'BOTH WORTH $1 BILLION +', B.ink, 100], [t.how7, 'HOW?', B.ink, 120], [t.four9, 'FOUR STEPS', B.ink, 110], [t.fourth10, 'THE FOURTH ONE', B.ink, 110], [t.start11, 'STEP ONE', B.ink, 110]]} />
      <BGrain />
    </g>
  )
}

export const BB_HOOK = makePiece('bb-hook', 'Hook: a sunny breakfast counter where the toothpaste, coffee and phone each glow and get a gold $1B+ badge as named; you doubt it in front of a thought cloud with a genius bulb and a money bag; on a golden-hour street a $5,000 coin stack with snapping scissors and a razor-box video both connect to a gold tower that rises on "billion"; then YOUR BUSINESS kiosk grows four glass floors on "four steps", three light up, the fourth shows a big question mark, and the scissors floor snips', {
  mood: 'light', Component: Hook, beats: Object.values(K),
  sfx: [['s2:toothpaste', 'pop', 0.06], ['s2:coffee', 'pop', 0.06], ['s2:app', 'pop', 0.06], ['s4:scissors', 'tick', 0.08], ['s6:billion', 'swish', 0.08], ['s9:four', 'swish', 0.07]] })
