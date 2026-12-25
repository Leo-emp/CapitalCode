// ---------------------------------------------------------------- s1–s10: the hook
// A) s1–s3  VISUAL HOOK: you at a rainy bus stop; your umbrella flips inside out on "said" and you groan
//           "someone should make something for that" — a light bulb pops over your head. On "step one" the bulb
//           drops into the first of eight glowing stepping stones that climb a hill toward a far gold tower.
//           "Most people stop": two passers-by get bulbs too, shrug, and their bulbs fade.
// B) s4–s5  a cosy San Francisco apartment at night: two roommates at the table; a rent letter slides in and a red
//           $ stamp slams on "rent". On "blew up" three air beds inflate one by one on the rug; on "rented" coins fly in.
// C) s6     the painted street at dusk: on "Airbnb" the windows of every house light up, a wave across the hill
//           city; on "hundred billion" the gold tower rises behind the hill.
// D) s7–s10 back on the hill: the roommates climb the eight stones; you step onto stone one with your bulb;
//           seven stones glow on "seven"; on "eighth" the top stone turns gold; one gold bar ($2.5B profit) and
//           on "forty" the bars stack into the tall tower.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, hand, type Beat } from '../aimoney/common'
import { B, BDefs, BGrain, Airbed, Apartment, BarTower, Bulb, Coin, FlyCoin, GoldBar, PaintedStreet, RentLetter, Shade, Tag, cues, fadeIn, scene, win, FLOOR } from './kit'

const K = {
  said1: 's1:said', someone1: 's1:should', make1: 's1:make', that1: 's1:that',
  already2: 's2:already', step2: 's2:step', one2: 's2:one', billion2: 's2:billiondollar',
  most3: 's3:most', stop3: 's3:stop',
  two4: 's4:two', broke4: 's4:broke', roommates4: 's4:roommates', twenty4: 's4:twenty', seven4: 's4:seven', francisco4: 's4:francisco', pay4: 's4:pay', rent4: 's4:rent',
  blew5: 's5:blew', three5: 's5:three', beds5: 's5:beds', floor5: 's5:floor', rented5: 's5:rented',
  today6: 's6:today', airbnb6: 's6:airbnb', hundred6: 's6:hundred', billion6: 's6:billion',
  genius7: 's7:genius', millions7: 's7:millions', followed7: 's7:followed', eight7: 's7:eight',
  follow8: 's8:follow', every8: 's8:every', starting8: 's8:starting', make8: 's8:make',
  seven9: 's9:seven', company9: 's9:company', worth9: 's9:worth', build9: 's9:build', eighth9: 's9:eighth', nobody9: 's9:nobody', half9: 's9:half', forty9: 's9:forty',
  start10: 's10:start',
}

// # the hill of eight stepping stones climbing toward a gold tower (scene A and D)
const Hill: React.FC<{ f: number; lit: number[]; gold?: number; tower?: number; bars?: number }> = ({ f, lit, gold = 0, tower = 0, bars = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#ab-gold-sky)" />
    <circle cx={1560} cy={360} r={120} fill="#FFF0C8" opacity={0.8} />
    <path d="M0 700 Q500 560 1000 520 T1920 430 V1080 H0 Z" fill="#E8A486" />
    <path d="M0 820 Q600 690 1200 640 T1920 560 V1080 H0 Z" fill="#9FCB8A" />
    <path d="M0 900 Q700 820 1300 780 T1920 720 V1080 H0 Z" fill="#7FB86E" />
    {/* # far tower on the hilltop: gold bars stacked */}
    {tower > 0 && <g><circle cx={1690} cy={470} r={230 * tower} fill="url(#ab-glow)" opacity={0.8} /><BarTower x={1690} y={600} n={8} w={120} grow={tower} /></g>}
    {/* # the eight stones: from bottom-left up the hill */}
    {Array.from({ length: 8 }, (_, k) => { const x = 330 + k * 165, y = 990 - k * 62, l = lit[k] ?? 0, g = k === 7 ? gold : 0; return <g key={k}>
      {l > 0 && <ellipse cx={x} cy={y - 6} rx={150} ry={60} fill="url(#ab-glow)" opacity={l} />}
      <ellipse cx={x} cy={y + 16} rx={98} ry={30} fill="#4E7A42" opacity={0.6} /><path d={`M${x - 92} ${y} V${y + 14} A92 30 0 0 0 ${x + 92} ${y + 14} V${y} Z`} fill={g > 0 ? B.goldD : "#A89C90"} />
      <ellipse cx={x} cy={y} rx={92} ry={30} fill={g > 0 ? B.gold : l > 0 ? '#FFF6E2' : '#CFC4B8'} />
      <ellipse cx={x - 14} cy={y - 6} rx={30} ry={8} fill="#FFFFFF" opacity={0.35} />
    </g> })}
    {bars > 0 && <g opacity={bars}><circle cx={1690} cy={580} r={120} fill="url(#ab-glow)" /><GoldBar x={1690} y={600} w={120} /></g>}
    {[[1840, 500]].map(([x, y], k) => <g key={k}><rect x={x - 8} y={y} width={16} height={70} fill="#4E6A3A" /><circle cx={x + Math.sin(f / 50 + k) * 2} cy={y - 40} r={70} fill="#5E9E47" /></g>)}
  </g>
)
// # rainy bus stop (scene A1)
const BusStop: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="#8E9CB8" />
    <rect width={1920} height={FLOOR} fill="url(#ab-dusk)" opacity={0.35} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={60 + k * 320} y={420 - (k % 2) * 80} width={260} height={FLOOR - 420 + (k % 2) * 80} fill={['#6E7A96', '#7A86A0', '#66728E'][k % 3]} />)}
    {[0, 1, 2, 3, 4, 5].map((k) => [0, 1, 2].map((r) => <rect key={`${k}${r}`} x={100 + k * 320 + (r % 2) * 100} y={480 - (k % 2) * 80 + r * 110} width={60} height={70} fill="#FFE3A6" opacity={0.5} />))}
    {/* # the shelter */}
    <rect x={1180} y={420} width={560} height={26} rx={8} fill="#3A3448" /><rect x={1200} y={446} width={12} height={460} fill="#3A3448" /><rect x={1710} y={446} width={12} height={460} fill="#3A3448" />
    <rect x={1220} y={470} width={480} height={300} fill="#BFD6EA" opacity={0.35} />
    <rect y={FLOOR} width={1920} height={60} fill="url(#ab-walk)" /><rect y={FLOOR + 60} width={1920} height={115} fill="url(#ab-street)" />
    {/* # rain */}
    {Array.from({ length: 70 }, (_, k) => { const x = (k * 137 + f * 9) % 1980 - 30, y = ((k * 263 + f * 28) % 900) + 240; return <path key={k} d={`M${x} ${y} l-10 34`} stroke="#E6F0FF" strokeWidth={3} opacity={0.5} /> })}
    {Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={(k * 241 + 60) % 1920} cy={FLOOR + 30 + (k % 3) * 40} rx={40 + 20 * ((f / 12 + k) % 1)} ry={8} fill="none" stroke="#E6F0FF" strokeWidth={2} opacity={0.5 * (1 - ((f / 12 + k) % 1))} />)}
  </g>
)
// # an umbrella held at the hand point; flip 0 = open, 1 = blown inside out
const Umbrella: React.FC<{ x: number; y: number; flip: number }> = ({ x, y, flip }) => {
  const d = lerp(-120, 90, easeOut(flip))
  return (
    <g transform={`translate(${x} ${y}) rotate(${lerp(0, 14, flip)})`}>
      <rect x={-4} y={-250} width={8} height={250} fill="#2E2C38" />
      <path d={`M-170 -240 Q-85 ${-240 + d} 0 ${-240 + d * 1.25} Q85 ${-240 + d} 170 -240 Q0 ${-240 + d * 0.2} -170 -240 Z`} fill={B.coral} />
      {[-110, -40, 40, 110].map((ux) => <path key={ux} d={`M0 -250 L${ux} ${-240 + d * 0.7}`} stroke={B.coralD} strokeWidth={4} />)}
    </g>
  )
}

const HookPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const A2 = t.already2 - 4, AB = t.two4 - 6, BC = t.today6 - 6, CD = t.genius7 - 6
  const Sa1 = scene(f, -20, A2), Sa2 = scene(f, A2, AB), Sb = scene(f, AB, BC), Sc = scene(f, BC, CD), Sd = fadeIn(f, CD)
  const meBeats: Beat[] = [[0, 'idle', 'neutral'], [t.said1, 'oops', 'shocked'], [t.someone1, 'facepalm', 'angry'], [t.make1, 'pointUp', 'thinking'], [t.that1, 'pointUp', 'smiling']]
  const umb = hand(f, meBeats, 860, 1000, 0.95)
  // # roommates: worried at the rent, then pumping beds, then cheering at the coins
  const r1: Beat[] = [[0, 'sit', 'worried'], [t.roommates4, 'waveA', 'neutral'], [t.twenty4, 'think', 'worried'], [t.rent4, 'despair', 'worried'], [t.blew5, 'reachDown', 'thinking', 'pull', 14], [t.rented5, 'celebrate', 'smiling']]
  const r2: Beat[] = [[0, 'sit', 'thinking'], [t.twenty4, 'scratchHead', 'worried'], [t.pay4, 'facepalm', 'worried'], [t.three5, 'countA', 'smiling'], [t.rented5, 'fistPump', 'smiling']]
  const bed = (k: number) => span(f, t.blew5 + k * 12, t.blew5 + k * 12 + 22)
  // # scene D: walking up the stones
  const climb = easeInOut(span(f, t.followed7, t.every8))
  const sx = (k: number) => 330 + k * 165, sy = (k: number) => 990 - k * 62
  const lit7 = (k: number) => on(f, t.seven9 - 10 + k * 3, 6)
  return (
    <g>
      <BDefs />
      {Sa1 > 0 && <g opacity={Sa1}>
        <BusStop f={f} />
        <Umbrella x={umb.x} y={umb.y} flip={span(f, t.said1 - 6, t.said1 + 6)} />
        <Person f={f} who="hero" beats={meBeats} x={860} y={1000} s={0.95} />
        <Bulb x={640} y={420} s={0.8} lit={on(f, t.make1, 6)} o={on(f, t.make1 - 4, 6)} />
      </g>}
      {Sa2 > 0 && <g opacity={Sa2}>
        <Hill f={f} lit={[on(f, t.one2 - 4, 8)]} />
        {/* # your bulb drops into stone one */}
        <Bulb x={sx(0)} y={lerp(420, 900, easeOut(span(f, t.step2 - 10, t.one2)))} s={0.55} lit={1} o={1 - on(f, t.one2 + 6, 8)} />
        <Person f={f} who="hero" beats={[[0, 'pointUp', 'smiling'], [t.one2, 'point', 'smiling'], [t.most3, 'shrug', 'thinking']]} x={170} y={1010} s={0.8} />
        {/* # two passers-by: bulbs appear, they shrug, bulbs fade */}
        {[[860, 'guest', t.most3], [1240, 'guest2', t.most3 + 6]].map(([x, who, a], k) => <g key={k} opacity={on(f, t.most3 - 14, 8)}>
          <Bulb x={Number(x) - 130} y={560 - k * 60} s={0.55} lit={1 - on(f, t.stop3 + 4, 12)} o={on(f, Number(a) - 6, 6) * (1 - on(f, t.stop3 + 14, 12) * 0.8)} />
          <Person f={f} who={String(who)} beats={[[0, 'idle', 'neutral'], [Number(a), 'think', 'thinking'], [t.stop3, 'shrug', 'neutral']]} x={Number(x)} y={1000 - k * 60} s={0.72} flip={k === 1} />
        </g>)}
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Apartment f={f} />
        {/* # the little table with the rent letter */}
        <g transform="translate(560 905)"><Shade x={0} y={0} w={420} /><rect x={-200} y={-250} width={400} height={26} rx={8} fill={B.woodD} /><rect x={-170} y={-224} width={16} height={224} fill={B.woodD} /><rect x={154} y={-224} width={16} height={224} fill={B.woodD} /></g>
        <RentLetter x={560} y={lerp(560, 610, easeOut(span(f, t.twenty4, t.francisco4)))} s={0.7} r={-6} o={on(f, t.twenty4 - 4, 8) * (1 - on(f, t.blew5, 10))} stamp={span(f, t.rent4 - 2, t.rent4 + 8)} />
        <Person f={f} who="roomie" beats={r1} x={lerp(330, 300, on(f, t.blew5, 10))} y={1000} s={0.85} />
        <Person f={f} who="roomie2" beats={r2} x={lerp(790, 1500, easeInOut(span(f, t.three5 - 14, t.three5 + 4)))} y={1000} s={0.85} flip />
        {[0, 1, 2].map((k) => <Airbed key={k} x={640 + k * 300} y={1035 - (k % 2) * 30} k={bed(k)} s={0.62} o={on(f, t.blew5 - 6 + k * 12, 6)} />)}
        {Array.from({ length: 6 }, (_, k) => <FlyCoin key={k} a={[1820, 300 + (k % 3) * 80]} b={[640 + (k % 3) * 300, 960]} t={span(f, t.rented5 + k * 3, t.rented5 + k * 3 + 20)} r={24} />)}
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <PaintedStreet f={f} hotel={false} lit={on(f, t.airbnb6 - 4, 14)} />
        {/* # a tide of tiny lit homes across the far hill */}
        {Array.from({ length: 40 }, (_, k) => { const x = 1130 + (k % 10) * 74, y = 470 + Math.floor(k / 10) * 46 + Math.sin(k) * 8; return <rect key={k} x={x} y={y} width={22} height={18} rx={3} fill={B.lamp} opacity={on(f, t.airbnb6 + (k % 10) * 2 + Math.floor(k / 10) * 3, 6)} /> })}
        <circle cx={1560} cy={620} r={300 * on(f, t.hundred6 - 4, 18)} fill="url(#ab-glow)" opacity={0.7} /><BarTower x={1560} y={905} n={11} w={170} grow={easeOut(span(f, t.hundred6 - 4, t.hundred6 + 22))} />
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <Hill f={f} lit={Array.from({ length: 8 }, (_, k) => Math.max(on(f, t.followed7 + k * 6, 6) * (1 - on(f, t.every8, 10)) * 0.6, k < 7 ? lit7(k) : 0, k === 0 ? on(f, t.starting8, 8) : 0))} gold={on(f, t.eighth9, 8)} tower={easeOut(span(f, t.forty9 - 6, t.forty9 + 20))} bars={on(f, t.half9 - 6, 8) * (1 - on(f, t.forty9 - 6, 6))} />
        {/* # the roommates walk up the stones; you step onto stone one with your bulb */}
        {[0, 1].map((k) => { const p = clamp(climb * 6 - k * 0.6, 0, 5.4), i = Math.floor(p), fr = p - i, x = lerp(sx(i), sx(i + 1), fr) - 30 + k * 60, y = lerp(sy(i), sy(i + 1), fr) - 8 - Math.sin(Math.PI * fr) * 24
          return <Person key={k} f={f} who={k ? 'roomie2' : 'roomie'} beats={[[0, 'walkA', 'smiling', 'walkB', 10], [t.every8, 'idle', 'smiling'], [t.eighth9, 'pointUp', 'shocked']]} x={x} y={y} s={0.5} /> })}
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.starting8, 'pointUp', 'smiling'], [t.seven9, 'point', 'thinking'], [t.company9, 'think', 'thinking'], [t.half9, 'point', 'smiling'], [t.worth9, 'pointUp', 'thinking'], [t.forty9, 'shock', 'shocked']]} x={lerp(140, sx(0), easeInOut(span(f, t.follow8, t.starting8)))} y={lerp(1010, sy(0) + 4, easeInOut(span(f, t.follow8, t.starting8)))} s={0.62} />
        <Bulb x={lerp(140, sx(0), easeInOut(span(f, t.follow8, t.starting8)))} y={lerp(1010, sy(0), easeInOut(span(f, t.follow8, t.starting8))) - 270} s={0.36} lit={1} o={on(f, t.follow8, 8) * (1 - on(f, t.seven9, 8))} />
        <Tag x={1690} y={570} dx={-250} dy={-20} text="$2.5B PROFIT" size={36} o={on(f, t.half9, 8) * (1 - on(f, t.forty9 - 4, 6))} />
      </g>}
      <Headline f={f} lines={[[t.someone1, '“SOMEONE SHOULD MAKE THAT”', B.ink, 92], [t.step2, 'THAT’S STEP ONE', B.ink, 110], [t.two4, 'THEY COULDN’T PAY THE RENT', B.white, 96], [t.blew5, '3 AIR BEDS ON THE FLOOR', B.white, 100], [t.airbnb6, 'AIRBNB', B.white, 130], [t.hundred6, 'WORTH $100+ BILLION', B.white, 116], [t.eight7, '8 STEPS', B.ink, 130], [t.eighth9, 'STEP 8: THE ONE NOBODY EXPLAINS', B.ink, 90], [t.forty9, '40× ONE YEAR OF PROFIT', B.ink, 110]]} until={t.start10 + 20} />
      <BGrain />
    </g>
  )
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
export const AB_HOOK = makePiece('ab-hook', 'Hook: you at a rainy bus stop, your umbrella blows inside out and you groan; a light bulb pops over your head (someone should make something for that); the bulb drops into the first of eight glowing stepping stones on a hill toward a far gold tower while two passers-by shrug and let their bulbs fade; a cosy San Francisco apartment at night, a rent letter gets a red $ stamp, two roommates despair, then blow up three air beds on the rug and coins fly in; the painted street lights up window by window and the gold tower rises (Airbnb, $100+ billion); back on the hill the roommates climb the eight stones, you step onto stone one, seven stones glow, the eighth turns gold, one gold bar becomes a tall tower of bars (40 times one year of profit)', {
  mood: 'light', Component: HookPiece, beats: Object.values(K),
  sfx: [['s1:said', 'whoosh', 0.08], ['s1:make', 'pop', 0.07], ['s2:one', 'tick', 0.06], ['s4:rent', 'thud', 0.07], ['s5:rented', 'cash', 0.07], ['s6:airbnb', 'swish', 0.06], ['s9:forty', 'cash', 0.07]] })
