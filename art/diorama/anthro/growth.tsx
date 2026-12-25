// ---------------------------------------------------------------- s83–s98: the growth, the run rate, four and a half hours
// A) s83–s87  four gold towers on a paper floor drawn TO SCALE (height = revenue): 2023 $41M is a sliver, 2024 $386M
//             (×9), 2025 ≈$4.6B (×12), first nine months of 2026 ≈$33B, each rising on its spoken number.
// B) s88–s93  the run rate: a big $81B tag; a jar "EARNED IN A YEAR?" gets a cross on "isn't"; a strip of 28 day-squares
//             fills with coins on "twenty-eight days"; it is copied ×13 across the floor on "thirteen"; twelve plan cards
//             on "twelve"; all flow into one $81B bag on "eighty-one" (END OF OCTOBER).
// C) s94      a camera flash takes a snapshot of the pace dial ("TODAY'S PACE"); a growth-rate arrow bends down on "fall".
// D) s95–s97  one day page: about $222M a day; a clock face fills to four and a half hours while 2023's $41M bag fills.
// E) s98      coins pour IN through a door; the other half of a circle is still dashed ("HALF THE STORY").
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { BB, Bag, Cal, Coin, Cross, Cut, Day, Defs, G, Grain, K, Mark, Room, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  look83: 's83:look', money83: 's83:money', year83: 's83:year',
  t23: 's84:twentythree', fortyone84: 's84:fortyone', million84: 's84:million',
  t24: 's85:twentyfour', eightysix85: 's85:eightysix', nine85: 's85:nine', times85: 's85:times',
  t25: 's86:twentyfive', six86: 's86:six', billion86: 's86:billion', twelve86: 's86:twelve',
  first87: 's87:first', nine87: 's87:nine', t26: 's87:twentysix', thirtythree87: 's87:thirtythree',
  hear88: 's88:hear', eightyone88: 's88:eightyone', number88: 's88:number',
  run89: 's89:run', isnt89: "s89:isn't", earned89: 's89:earned', year89: 's89:year',
  how90: "s90:how", worked90: 's90:worked',
  customers91: 's91:customers', paid91: 's91:paid', last91: 's91:last', twentyeight91: 's91:twentyeight', multiply91: 's91:multiply', thirteen91: 's91:thirteen', periods91: 's91:periods', year91: 's91:year',
  add92: 's92:add', monthly92: 's92:monthly', plans92: 's92:plans', twelve92: 's92:twelve',
  october93: 's93:october', eightyone93: 's93:eightyone', dollars93: 's93:dollars',
  snapshot94: 's94:snapshot', pace94: 's94:pace', expects94: 's94:expects', growth94: 's94:growth', fall94: 's94:fall',
  means95: 's95:means',
  eightyone96: 's96:eightyone', year96: 's96:year', twentytwo96: 's96:twentytwo', day96: 's96:day',
  pace97: 's97:pace', brings97: 's97:brings', money97: 's97:money', fortyone97: 's97:fortyone', four97: 's97:four', hours97: 's97:hours',
  bringing98: 's98:bringing', half98: 's98:half', story98: 's98:story',
}
const EXTRA: string[] = ["s86:again","s88:now","s95:here's"]

// # a gold revenue tower (a cylinder of coins) of height h
const Tower: React.FC<{ x: number; y: number; h: number; w?: number; o?: number }> = ({ x, y, h, w = 220, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o}><rect x={x - w / 2} y={y - h} width={w} height={Math.max(2, h)} fill={K.goldD} /><rect x={x - w / 2 + 14} y={y - h} width={w * 0.4} height={Math.max(2, h)} fill={K.gold} opacity={0.7} />
    <ellipse cx={x} cy={y - h} rx={w / 2} ry={w * 0.14} fill={K.goldL} /><ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.14} fill={K.goldD} opacity={0.5} /></g>
)

const Growth: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s88') - 4, BC = c('s94') - 4, CD = c('s95') - 4, DE = c('s98') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const H = 560 / 33242 // # px per $1M, so the 2026 tower is 560 px
  const yrs: [string, number, number, string][] = [['2023', 41, t.fortyone84, '$41M'], ['2024', 386, t.eightysix85, '$386M'], ['2025', 4585, t.six86, '≈$4.6B'], ['2026*', 33242, t.thirtythree87, '≈$33B']]
  const days28 = span(f, t.twentyeight91 - 4, t.multiply91 + 6)
  const copies = Math.floor(lerp(1, 13, easeInOut(span(f, t.thirteen91 - 2, t.periods91 + 16))) + 0.001)
  const plans = Math.floor(lerp(0, 12, span(f, t.plans92 - 2, t.twelve92 + 10)) + 0.001)
  const pour = easeInOut(span(f, t.october93 - 4, t.eightyone93 + 8))
  const clock = easeInOut(span(f, t.brings97, t.hours97 + 6)) * 4.5
  return (
    <g>
      <Defs />
      {/* ---------------- A) the money coming in each year, drawn to scale ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} hills={false} tint={K.paper2} />
        {yrs.map(([yr, v, at, lab], k) => { const x = 380 + k * 390; const g = easeInOut(span(f, at - 4, at + 18)); return <g key={k} opacity={on(f, k === 0 ? t.t23 - 4 : at - 6, 8)}>
          <Tower x={x} y={G} h={v * H * g} />
          <text x={x} y={G + 70} textAnchor="middle" fill={K.ink} style={BB(56)}>{yr}</text>
          <Tag x={x} y={G - v * H * g - 70} text={lab} size={50} bg={k === 3 ? K.terra : K.ink} o={on(f, at, 8)} />
        </g> })}
        <Tag x={770} y={330} text="× 9" size={64} bg={K.sageD} o={on(f, t.nine85 - 2, 8) * (1 - on(f, t.t25 - 2, 8))} />
        <Tag x={1160} y={330} text="× 12" size={64} bg={K.sageD} o={on(f, t.twelve86 - 2, 8) * (1 - on(f, t.first87 - 2, 8))} />
        <text x={1550} y={G + 120} textAnchor="middle" fill={K.ink2} opacity={on(f, t.nine87, 8)} style={BB(36, 2)}>*FIRST NINE MONTHS</text>
      </g>}

      {/* ---------------- B) what a run rate is ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#F1E6D1" window={false} />
        <g opacity={1 - on(f, t.how90 - 4, 8)}>
          <Tag x={960} y={380} text="$81B" size={150} bg={K.terra} o={on(f, t.eightyone88 - 2, 8)} />
          <g transform="translate(960 720)" opacity={on(f, t.run89 - 4, 8)}><Cut d={6}><rect x={-160} y={-140} width={320} height={260} rx={40} fill={K.skyL} /></Cut><text y={-10} textAnchor="middle" fill={K.ink} style={BB(46)}>EARNED IN</text><text y={44} textAnchor="middle" fill={K.ink} style={BB(46)}>A YEAR?</text><Cross x={0} y={0} s={1} p={on(f, t.isnt89 - 2, 12)} /></g>
        </g>
        {f >= t.how90 - 8 && <g opacity={on(f, t.how90 - 4, 8)}>
          {/* # one strip of 28 days, then 13 copies of it */}
          {Array.from({ length: copies }, (_, cp) => <g key={cp} transform={`translate(${cp === 0 ? lerp(560, 150, on(f, t.thirteen91 - 2, 12)) : 150 + (cp % 7) * 240} ${cp === 0 ? lerp(420, 380, on(f, t.thirteen91 - 2, 12)) : 380 + Math.floor(cp / 7) * 170}) scale(${cp === 0 ? lerp(1, 0.28, on(f, t.thirteen91 - 2, 12)) : 0.28})`} opacity={cp === 0 ? 1 : on(f, t.thirteen91 + cp * 2, 6)}>
            <Cut d={4}><rect x={-20} y={-20} width={7 * 110 + 40} height={4 * 110 + 40} rx={20} fill={K.paperL} /></Cut>
            {Array.from({ length: 28 }, (_, d) => <g key={d}><rect x={(d % 7) * 110} y={Math.floor(d / 7) * 110} width={96} height={96} rx={12} fill={K.paper2} />{(cp > 0 || clamp01(days28 * 28 - d) > 0.5) && <circle cx={(d % 7) * 110 + 48} cy={Math.floor(d / 7) * 110 + 48} r={32} fill={K.gold} />}</g>)}
          </g>)}
          <Tag x={560} y={280} text="THE LAST 28 DAYS" size={46} bg={K.ink} o={on(f, t.twentyeight91 - 2, 8) * (1 - on(f, t.thirteen91 - 2, 8))} />
          <Tag x={960} y={760} text="× 13" size={70} bg={K.terra} o={on(f, t.thirteen91 - 2, 8) * (1 - on(f, t.add92 - 4, 8))} />
          {Array.from({ length: plans }, (_, k) => <g key={k} transform={`translate(${250 + k * 120} ${780})`}><Cut d={3}><rect x={-44} y={-60} width={88} height={120} rx={12} fill={K.paperL} /></Cut><rect x={-44} y={-60} width={88} height={34} rx={12} fill={K.sageD} /><text y={30} textAnchor="middle" fill={K.ink} style={BB(36)}>PLAN</text></g>)}
          <Tag x={960} y={920} text="PLANS × 12" size={54} bg={K.sageD} o={on(f, t.twelve92 - 2, 8)} />
          <g opacity={on(f, t.october93 - 4, 8)}><rect x={0} y={0} width={1920} height={1080} fill={K.paper} opacity={0.7 * pour} /><Bag x={960} y={lerp(1300, 900, pour)} s={1.5} text="$81B" color={K.terra} /><Tag x={960} y={250} text="END OF OCTOBER 2026" size={50} bg={K.ink} o={pour} /></g>
        </g>}
      </g>}

      {/* ---------------- C) a snapshot of today's pace; growth expected to slow ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        <g transform="translate(620 600)"><Cut d={8}><rect x={-260} y={-180} width={520} height={340} rx={40} fill={K.ink} /></Cut><circle r={120} fill={K.navyL} stroke={K.paper2} strokeWidth={14} /><circle r={70} fill="#1A2238" /><rect x={120} y={-230} width={110} height={60} rx={12} fill={K.ink} />
          <rect x={-260} y={-180} width={520} height={340} rx={40} fill="#fff" opacity={win3(f, t.snapshot94 - 2, t.snapshot94 + 10)} /></g>
        <Tag x={620} y={860} text="TODAY'S PACE" size={50} bg={K.terra} o={on(f, t.pace94 - 2, 8)} />
        <g opacity={on(f, t.growth94 - 6, 8)}>
          <path d={`M1180 800 Q1400 360 ${lerp(1560, 1800, on(f, t.fall94, 16))} ${lerp(300, 520, on(f, t.fall94, 16))}`} stroke={K.sageD} strokeWidth={22} fill="none" strokeLinecap="round" />
          <Tag x={1500} y={880} text="GROWTH RATE: EXPECTED TO FALL" size={40} bg={K.ink} o={on(f, t.fall94 - 2, 8)} />
        </g>
      </g>}

      {/* ---------------- D) $222M a day; 2023's money in about 4½ hours ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Room wall="#F3E8D4" window={false} />
        <g opacity={1 - on(f, t.pace97 - 6, 8)}><Cal x={760} y={520} s={1.2} top="ONE DAY" big="$222M" o={on(f, t.twentytwo96 - 2, 8)} /><Tag x={760} y={830} text="$81B A YEAR ÷ 365" size={46} bg={K.ink} o={on(f, t.eightyone96 - 2, 8)} /><Bag x={1300} y={G} s={1.1} text="$222M" o={on(f, t.day96 - 2, 8)} /></g>
        {f >= t.pace97 - 10 && <g opacity={on(f, t.pace97 - 6, 8)}>
          <g transform="translate(700 540)"><Cut d={8}><circle r={260} fill={K.paperL} /></Cut>
            <path d={`M0 0 L0 -230 A230 230 0 ${clock > 6 ? 1 : 0} 1 ${Math.sin((clock / 12) * Math.PI * 2) * 230} ${-Math.cos((clock / 12) * Math.PI * 2) * 230} Z`} fill={K.goldL} />
            {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-5} y={-250} width={10} height={30} fill={K.ink} transform={`rotate(${k * 30})`} />)}
            <g transform={`rotate(${(clock / 12) * 360})`}><rect x={-8} y={-200} width={16} height={200} rx={8} fill={K.ink} /></g><circle r={20} fill={K.terra} />
          </g>
          <Tag x={700} y={880} text="ABOUT 4½ HOURS" size={56} bg={K.terra} o={on(f, t.hours97 - 2, 8)} />
          <Bag x={1340} y={G} s={lerp(0.4, 1.2, clamp01(clock / 4.5))} text="$41M" color={K.sage} />
          <Tag x={1340} y={G + 80} text="ALL OF 2023" size={44} bg={K.sageD} o={on(f, t.money97 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- E) money in is only half the story ---------------- */}
      {Es > 0 && <g opacity={Es}>
        <Day f={f} hills={false} />
        <g transform="translate(960 560)"><path d="M0 -300 A300 300 0 0 0 0 300 Z" fill={K.gold} /><path d="M0 -300 A300 300 0 0 1 0 300" fill="none" stroke={K.ink2} strokeWidth={10} strokeDasharray="30 20" opacity={on(f, t.half98 - 2, 8)} />
          <text x={-150} y={20} textAnchor="middle" fill={K.ink} style={BB(70)}>IN</text><text x={150} y={20} textAnchor="middle" fill={K.ink2} opacity={on(f, t.half98, 8)} style={BB(70)}>OUT?</text></g>
        {[0, 1, 2].map((k) => { const p = ((f - t.bringing98) / 24 + k / 3) % 1; return <Coin key={k} x={lerp(200, 760, p)} y={560} r={36} o={on(f, t.bringing98 - 4, 6) * (1 - p)} /> })}
      </g>}

      <Headline f={f} lines={[[t.look83, 'MONEY IN, EACH YEAR', K.ink, 104], [t.hear88, 'THE $81B NUMBER', K.ink, 104], [t.how90, 'HOW A RUN RATE WORKS', K.ink, 100], [t.snapshot94, 'A SNAPSHOT, NOT A PROMISE', K.ink, 96], [t.means95, 'WHAT THAT PACE MEANS', K.ink, 100], [t.half98, 'HALF THE STORY', K.ink, 110]]} until={t.october93 - 4} />
      <Headline f={f} lines={[[t.snapshot94, 'A SNAPSHOT, NOT A PROMISE', K.ink, 96], [t.means95, 'WHAT THAT PACE MEANS', K.ink, 100], [t.half98, 'HALF THE STORY', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}
const win3 = (f: number, a: number, b: number, d = 4) => on(f, a, d) * (1 - clamp01((f - (b - d)) / d))

export const AN_GROWTH = makePiece('an-growth', "The growth: four gold revenue towers drawn to scale on a paper floor (2023 $41M a sliver, 2024 $386M ×9, 2025 ≈$4.6B ×12, first nine months of 2026 ≈$33B); a big $81B tag and a jar EARNED IN A YEAR? crossed out; a calendar strip of 28 days fills with coins, shrinks and is copied ×13; twelve PLAN cards (PLANS × 12); everything pours into one $81B bag (END OF OCTOBER 2026); a camera flash snapshot (TODAY'S PACE) and a growth-rate arrow bending down (EXPECTED TO FALL); ONE DAY: $222M ($81B A YEAR ÷ 365); a clock fills to ABOUT 4½ HOURS while a $41M bag (ALL OF 2023) fills; a half-gold circle IN with a dashed OUT? half", {
  mood: 'light', Component: Growth, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s87:thirtythree', 'ding', 0.08], ['s93:eightyone', 'cash', 0.08], ['s94:snapshot', 'click', 0.12]] })
