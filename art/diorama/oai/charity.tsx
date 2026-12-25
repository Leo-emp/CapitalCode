// ---------------------------------------------------------------- s9–s21: the charity (2015–2018)
// A) s9–s12  December 2015: a group of people gathers at a glass greenhouse; tags SAM ALTMAN and ELON MUSK on their names;
//            the OPENAI sign lights on "openai"; NONPROFIT sign on "nonprofit"; three crossed cards NO OWNERS, NO SHARES,
//            NO PAID-OUT PROFITS pop on their words.
// B) s13–s15 a globe of little people inside the greenhouse glows on "humanity"; one company tower beside it gets a cross on
//            "not just one company"; AGI is written on a big glass plaque; a figure at a desk is outrun by a glowing helper
//            on "outdo people" (MOST PAID WORK).
// C) s16–s19 a $1 BILLION PLEDGED card; on "promise" it turns into a dashed outline; 2021: a real sack $133M fills only a
//            thin part of the outline; 13¢ OF EVERY $1 on "thirteen cents".
// D) s20–s21 2018: one figure walks out of the greenhouse (MUSK LEFT THE BOARD); a huge shadow (BIGGER PROBLEM) rises on "problem".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Chair } from './hook'
import { BB, Cal, Coin, Cross, Day, Defs, G, Grain, Greenhouse, Mark, Night, O, Sack, Shade, Tag, Ticket, Tower, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  december9: 's9:december', fifteen9: 's9:fifteen',
  group10: 's10:group', tech10: 's10:tech', sam10: 's10:sam', elon10: 's10:elon', lab10: 's10:lab', openai10: 's10:openai',
  nonprofit11: 's11:nonprofit', charity11: 's11:charity',
  owners12: 's12:owners', shares12: 's12:shares', profits12: 's12:profits', anyone12: 's12:anyone',
  goal13: 's13:goal', powerful13: 's13:powerful', humanity13: 's13:humanity', not13: 's13:not', company13: 's13:company',
  name14: 's14:name', artificial14: 's14:artificial', agi14: 's14:agi',
  describes15: 's15:describes', outdo15: 's15:outdo', work15: 's15:work', paid15: 's15:paid',
  backers16: 's16:backers', pledged16: 's16:pledged', billion16: 's16:billion',
  pledge17: 's17:pledge', promise17: 's17:promise',
  tax18: 's18:tax', twentyone18: 's18:twentyone', thirtythree18: 's18:thirtythree', actually18: 's18:actually',
  thirteen19: 's19:thirteen', cents19: 's19:cents', promised19: 's19:promised',
  eighteen20: 's20:eighteen', musk20: 's20:musk', left20: 's20:left', board20: 's20:board',
  lab21: 's21:lab', bigger21: 's21:bigger', problem21: 's21:problem', donations21: 's21:donations',
}
const EXTRA: string[] = ["s14:ai"]

const Charity: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s13') - 4, BC = c('s16') - 4, CD = c('s20') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const gather = easeInOut(span(f, t.group10 - 4, t.lab10 + 10))
  const cards: [string, number][] = [['NO OWNERS', t.owners12], ['NO SHARES', t.shares12], ['NO PROFITS PAID OUT', t.profits12]]
  const fill = easeInOut(span(f, t.thirtythree18 - 4, t.actually18 + 10))
  const walk = easeInOut(span(f, t.left20 - 4, t.board20 + 30))
  return (
    <g>
      <Defs />
      {/* ---------------- A) December 2015: a nonprofit lab ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <Cal x={250} y={330} s={0.8} top="DECEMBER" big="2015" o={on(f, t.december9 - 4, 8) * (1 - on(f, t.owners12 - 8, 8))} />
        <g opacity={1 - on(f, t.owners12 - 6, 8)}>
          <Greenhouse x={1000} y={G} s={1.15} sign={f >= t.nonprofit11 - 2 ? 'NONPROFIT' : 'OPENAI'} o={on(f, t.lab10 - 6, 10)} glow={on(f, t.openai10, 12) * 0.6} />
          {Array.from({ length: 5 }, (_, k) => <Mini key={k} look={['investor', 'buyer', 'max', 'zoe', 'worker'][k]} x={lerp(1900 + k * 60, 620 + k * 90 + (k > 1 ? 560 : 0), gather)} y={G + 120} scale={0.95} frame={f} seed={k + 500} />)}
          <Tag x={620} y={G - 220} text="SAM ALTMAN" size={36} bg={O.ink} o={on(f, t.sam10 - 2, 8)} />
          <Tag x={720} y={G - 300} text="ELON MUSK" size={36} bg={O.ink2} o={on(f, t.elon10 - 2, 8)} />
        </g>
        {f >= t.owners12 - 8 && <g opacity={on(f, t.owners12 - 6, 8)}>
          <Greenhouse x={960} y={G} s={0.75} sign="NONPROFIT" />
          {cards.map(([txt, a], k) => <g key={k} opacity={on(f, a - 2, 8)} transform={`translate(${[420, 960, 1500][k]} 430) scale(${pop(f, a - 2, 12)})`}><rect x={-200} y={-150} width={400} height={260} rx={30} fill="#fff" />{k === 0 && <Chair x={0} y={40} s={0.52} />}{k === 1 && <Ticket x={0} y={-40} s={0.9} />}{k === 2 && <g><Coin x={-40} y={-40} r={50} /><path d="M30 -40 L120 -40 M95 -62 L122 -40 L95 -18" stroke={O.ink} strokeWidth={10} fill="none" strokeLinecap="round" /></g>}<Cross x={0} y={-40} s={0.75} p={on(f, a + 4, 10)} /><text y={150} textAnchor="middle" fill={O.ink} style={BB(46)}>{txt}</text></g>)}
        </g>}
      </g>}

      {/* ---------------- B) the goal: AI that benefits all of humanity (AGI) ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} />
        <g opacity={1 - on(f, t.name14 - 6, 8)}>
          <Greenhouse x={760} y={G} s={1.1} sign="" glow={on(f, t.humanity13 - 4, 12)} />
          <g transform="translate(760 560)" opacity={on(f, t.powerful13 - 4, 8)}><circle r={110} fill={O.skyD} /><path d="M-60 -30 q30 -40 60 -10 q20 30 -10 50 q-40 10 -50 -40 Z" fill={O.mint} />{Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 + (k - 2.5) * 0.4; return <circle key={k} cx={Math.cos(a) * 128} cy={Math.sin(a) * 128} r={14} fill={[O.coral, O.ink, O.lilac, O.sunD, O.mintD, O.tealL][k]} /> })}</g>
          <Tower x={1500} y={G} w={240} h={520} name="ONE COMPANY" color="#C6DDE0" o={on(f, t.not13 - 4, 8)} />
          <Cross x={1500} y={560} s={1} p={on(f, t.company13 - 2, 12)} />
        </g>
        {f >= t.name14 - 8 && <g opacity={on(f, t.name14 - 6, 8)}>
          <g transform="translate(960 400)"><rect x={-330} y={-120} width={660} height={240} rx={30} fill="#fff" fillOpacity={0.7} stroke="#fff" strokeWidth={8} /><text y={30} textAnchor="middle" fill={O.ink} style={BB(150, 20)} opacity={on(f, t.agi14 - 2, 8)}>AGI</text>
            <text y={-60} textAnchor="middle" fill={O.ink2} style={BB(40, 4)} opacity={on(f, t.artificial14 - 2, 8) * (1 - on(f, t.agi14 - 2, 8))}>ARTIFICIAL GENERAL INTELLIGENCE</text></g>
          <g opacity={on(f, t.describes15 - 4, 8)}>
            <Person f={f} who="worker" beats={[[0, 'typeSit', 'neutral'], [t.outdo15, 'shock', 'shocked']]} x={620} y={1045} s={0.62} />
            <g transform={`translate(${lerp(900, 1300, on(f, t.outdo15, 20))} 760)`}><circle r={90} fill="url(#oa-glow)" /><rect x={-60} y={-60} width={120} height={120} rx={30} fill={O.mint} /><circle cx={-22} cy={-8} r={10} fill={O.ink} /><circle cx={22} cy={-8} r={10} fill={O.ink} /><path d="M-20 24 Q0 36 20 24" stroke={O.ink} strokeWidth={6} fill="none" /></g>
            <Tag x={1300} y={G + 80} text="MOST WORK PEOPLE ARE PAID FOR" size={40} bg={O.ink} o={on(f, t.work15 - 2, 8)} />
          </g>
        </g>}
      </g>}

      {/* ---------------- C) $1 billion pledged, $133 million received ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} arches={false} />
        <g transform="translate(960 520)">
          <rect x={-420} y={-260} width={840} height={520} rx={40} fill={on(f, t.promise17, 10) > 0.5 ? 'none' : O.sunL} stroke={O.sunD} strokeWidth={10} strokeDasharray={on(f, t.promise17, 10) > 0.5 ? '30 20' : '0'} opacity={on(f, t.pledged16 - 4, 8)} />
          <text y={-120} textAnchor="middle" fill={O.sunD} style={BB(90)} opacity={on(f, t.billion16 - 2, 8)}>$1 BILLION PLEDGED</text>
          <rect x={-400} y={240 - 500 * 0.133 * fill} width={800} height={500 * 0.133 * fill} rx={16} fill={O.mintD} />
          <Tag x={0} y={120} text="$133M ACTUALLY CAME IN" size={54} bg={O.mintD} o={on(f, t.thirtythree18 - 2, 8)} />
        </g>
        <Cal x={250} y={330} s={0.7} top="BY" big="2021" o={on(f, t.twentyone18 - 4, 8)} />
        <g opacity={on(f, t.thirteen19 - 4, 8)}><Coin x={1640} y={520} r={90} label="13¢" /><Tag x={1640} y={680} text="OF EVERY $1" size={44} bg={O.ink} /></g>
      </g>}

      {/* ---------------- D) 2018: Musk leaves; a bigger problem ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} />
        <Cal x={250} y={330} s={0.7} top="THE YEAR" big="2018" />
        <Greenhouse x={900} y={G} s={1} sign="OPENAI" />
        <Mini look="buyer" x={lerp(900, 1700, walk)} y={G + 120} scale={1} frame={f} seed={520} />
        <Tag x={1500} y={G - 200} text="MUSK LEFT THE BOARD" size={42} bg={O.ink2} o={on(f, t.left20 - 2, 8) * (1 - on(f, t.lab21 - 4, 8))} />
        <g opacity={on(f, t.problem21 - 6, 10)}><path d={`M1100 ${G} Q1400 ${G - 700 * on(f, t.problem21 - 6, 16)} 1800 ${G}`} fill={O.ink} opacity={0.25} /><Tag x={1450} y={420} text="A BIGGER PROBLEM" size={50} bg={O.coral} /></g>
      </g>}

      <Headline f={f} lines={[[t.december9, 'IT STARTED AS A CHARITY', O.ink, 100], [t.goal13, 'THE GOAL', O.ink, 110], [t.backers16, 'THE MONEY', O.ink, 110], [t.eighteen20, 'A FOUNDER LEAVES', O.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_CHARITY = makePiece('oa-charity', 'The charity: December 2015, a group (SAM ALTMAN, ELON MUSK tags) gathers at a glass greenhouse whose sign reads OPENAI then NONPROFIT; three cards NO OWNERS, NO SHARES, NO PROFITS PAID OUT each crossed; a globe of little people glows inside the greenhouse while a ONE COMPANY tower is crossed out; a glass plaque ARTIFICIAL GENERAL INTELLIGENCE becomes AGI; a worker at a desk is outpaced by a glowing helper (MOST WORK PEOPLE ARE PAID FOR); a $1 BILLION PLEDGED box turns dashed and only a thin strip fills ($133M ACTUALLY CAME IN, by 2021), a 13¢ coin OF EVERY $1; 2018: one figure walks away (MUSK LEFT THE BOARD) and a big shadow rises (A BIGGER PROBLEM)', {
  mood: 'light', Component: Charity, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s16:billion', 'ding', 0.08], ['s19:cents', 'coin', 0.08]] })
