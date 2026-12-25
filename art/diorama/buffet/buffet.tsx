// ============================================================
// SHORT — "How All-You-Can-Eat Buffets Still Make Money" (2026-11-18)
// Own world: a warm buffet hall — dark wood walls, brass rails, a long
// steel steam table glowing under amber heat lamps, steam curling up.
// Visual hook (r100/r110): frame 0 = YOU, big, holding a huge empty
// plate in front of an endless glowing buffet; plates stack up beside
// you on "eat more than you paid for" (PLATE 1, 2, 3…), then your
// STOMACH gauge slams to FULL on "not betting on your stomach".
// Story (r118): one visit, five tricks revealed one by one — cheap
// filling food, the drink, bulk buying, the tiny kitchen crew, and the
// average eater paying for the big eater.
// Sourced (The Hustle buffet analysis): potatoes $0.30 vs steak $2.25
// per serving; soda $0.12 vs ~$2; 1 cook ≈ 25 customers/h vs 200 people;
// big overeaters ≈ 1 in 20 diners; Ovation Brands ≈ 85M rolls and 47M lb
// chicken a year. Bulk = cheaper per unit (restaurant supplier).
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels only, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { arc, easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Coin, CoinStream, Flash, Headline, Person, Sky, win, type Beat } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const WOOD0 = '#3A2216', WOOD1 = '#1E110A', BRASS = '#D9A441', LAMP = '#FFB347', STEEL = '#C9D3DE', CREAM = '#FFF3DC', RED = '#E5484D', GREEN = '#59C36A', INK = '#2A1A10'

// ------------------------------------------------------------ the world
// # the buffet hall: wood panels, a long glowing steam table with trays, heat lamps and steam
const Hall: React.FC<{ f: number; id: string; table?: boolean }> = ({ f, id, table = true }) => (
  <g>
    <Sky id={id} top={WOOD0} bottom={WOOD1} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125} y={200} width={8} height={700} fill="#4A2E1E" />)}
    <rect x={0} y={890} width={W} height={430} fill="#2A180E" />
    {table && <g>
      {/* # heat lamps */}
      {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${140 + k * 190} 560)`}>
        <path d="M0 -360 V-40" stroke={BRASS} strokeWidth={6} /><path d="M-50 -40 L50 -40 L30 0 L-30 0 Z" fill={BRASS} />
        <path d="M-30 0 L30 0 L90 200 L-90 200 Z" fill={LAMP} opacity={0.12 + 0.04 * Math.sin(f / 7 + k)} />
      </g>)}
      {/* # the steel steam table with trays of food */}
      <rect x={40} y={760} width={920} height={140} rx={14} fill={STEEL} /><rect x={40} y={760} width={920} height={20} fill="#FFFFFF" opacity={0.4} />
      {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${140 + k * 190} 770)`}>
        <rect x={-80} y={-30} width={160} height={40} rx={8} fill="#8A97A8" />
        <ellipse cx={0} cy={-30} rx={74} ry={18} fill={['#F2D19B', '#FFFFFF', '#E9C46A', '#C8553D', '#7BC86C'][k]} />
        {[0, 1, 2].map((j) => <path key={j} d={`M${-30 + j * 30} -50 Q${-40 + j * 30 + 10 * Math.sin(f / 8 + j + k)} -90 ${-30 + j * 30} -130`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.25} />)}
      </g>)}
    </g>}
  </g>
)
// # a plate (fill: list of foods piled on it)
const Plate: React.FC<{ x: number; y: number; s?: number; foods?: string[]; o?: number }> = ({ x, y, s = 1, foods = [], o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={150} ry={36} fill="#000" opacity={0.25} />
    <ellipse cx={0} cy={0} rx={150} ry={36} fill="#FFFFFF" /><ellipse cx={0} cy={-2} rx={110} ry={24} fill="#EEF1F5" />
    {foods.map((k, i) => <Food key={i} kind={k} x={-70 + i * 60} y={-10 - (i % 2) * 18} />)}
  </g>
)
const Food: React.FC<{ kind: string; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'bread' && <g><ellipse cx={0} cy={-20} rx={46} ry={30} fill="#D9A15A" /><path d="M-24 -34 Q0 -46 24 -34" stroke="#A86D2A" strokeWidth={5} fill="none" /></g>}
    {kind === 'rice' && <g><ellipse cx={0} cy={-18} rx={48} ry={28} fill="#FFFFFF" stroke="#E2E6EC" strokeWidth={3} />{[-16, 0, 16].map((d) => <ellipse key={d} cx={d} cy={-26} rx={6} ry={3} fill="#E2E6EC" />)}</g>}
    {kind === 'potato' && <g>{[-20, 4, 26].map((d, k) => <ellipse key={k} cx={d} cy={-18 - (k % 2) * 12} rx={22} ry={18} fill="#E9C46A" stroke="#C99A3A" strokeWidth={3} />)}</g>}
    {kind === 'steak' && <g><path d="M-44 -10 Q-50 -50 0 -50 Q50 -50 44 -10 Q20 6 -44 -10 Z" fill="#8E3B2E" /><path d="M-26 -30 L26 -30" stroke="#5E2018" strokeWidth={5} /></g>}
  </g>
)
// # a gauge (0 → 1) — used as YOUR STOMACH meter
const Gauge: React.FC<{ x: number; y: number; s?: number; v: number; label: string; o?: number }> = ({ x, y, s = 1, v, label, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke="#5A3E2B" strokeWidth={28} strokeLinecap="round" />
    <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke={v > 0.8 ? RED : GREEN} strokeWidth={28} strokeLinecap="round" strokeDasharray={`${377 * v} 377`} />
    <path d={`M0 0 L${-100 * Math.cos(Math.PI * v)} ${-100 * Math.sin(Math.PI * v)}`} stroke={CREAM} strokeWidth={10} strokeLinecap="round" />
    <circle r={16} fill={CREAM} />
    <text y={60} textAnchor="middle" fill={CREAM} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 2 }}>{label}</text>
  </g>
)
// # a stack of coins (n coins) — for cost comparisons
const Stack: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k}><ellipse cx={0} cy={-k * 14} rx={46} ry={14} fill={P.goldD} /><ellipse cx={0} cy={-k * 14 - 4} rx={46} ry={14} fill={P.gold} /></g>)}
  </g>
)
// # a big trick badge: "TRICK #1" etc.
const TrickBadge: React.FC<{ f: number; at: number; n: number; x?: number; y?: number }> = ({ f, at, n, x = 820, y = 470 }) => (
  <g opacity={on(f, at, 6)} transform={`translate(${x} ${y}) rotate(6) scale(${pop(f, at)})`}>
    <circle r={78} fill={BRASS} stroke={CREAM} strokeWidth={6} />
    <text y={-10} textAnchor="middle" fill={INK} style={{ font: '400 38px "Bebas Neue"', letterSpacing: 2 }}>TRICK</text>
    <text y={40} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>#{n}</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const BfHook: React.FC<PieceProps> = ({ f, c }) => {
  const ayce = c('s1:allyoucaneat'), buffet = c('s1:buffet'), planning = c('s1:planning'), more = c('s1:more'), paid = c('s1:paid')
  const s2 = c('s2'), money = c('s2:money')
  const s3 = c('s3'), betting = c('s3:betting'), stomach = c('s3:stomach')
  const s4 = c('s4'), secret = c('s4:secret')
  // # frame 0: you, big, with a huge empty plate; plates stack beside you on "more"…"paid"
  const plates = Math.min(5, Math.floor(span(f, more - 6, paid + 14) * 6))
  const youBeats: Beat[] = [[0, 'hold', 'smiling'], [planning, 'holdUp', 'smiling'], [s2, 'think', 'thinking'], [stomach, 'shock', 'shocked'], [secret, 'lookFar', 'thinking']]
  return (
    <g>
      <TallStage id="bfh" f={f} />
      <Hall f={f} id="bfh" />
      {/* # your $20 ticket */}
      <g opacity={on(f, buffet, 6)} transform={`translate(780 1000) rotate(-8) scale(${pop(f, buffet)})`}>
        <rect x={-110} y={-60} width={220} height={120} rx={12} fill={CREAM} stroke={BRASS} strokeWidth={6} />
        <text y={-8} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"', letterSpacing: 2 }}>ALL YOU CAN EAT</text>
        <text y={44} textAnchor="middle" fill={RED} style={{ font: '400 60px "Bebas Neue"' }}>$20</text>
      </g>
      {/* # the stack of empty plates you plan to fill */}
      {Array.from({ length: plates }, (_, k) => <g key={k} transform={`translate(780 ${1230 - k * 26})`}><ellipse rx={110} ry={26} fill="#FFFFFF" stroke="#DDE3EA" strokeWidth={3} /></g>)}
      {plates > 0 && <g opacity={on(f, more, 6) * (1 - on(f, s2, 6))}><Label x={780} y={1100 - plates * 26} text={`PLATE ${plates}`} size={52} font="Bebas Neue" color={LAMP} /></g>}
      <Person f={f} who="buyer" beats={youBeats} x={320} y={1270} s={0.85} />
      {/* # the huge empty plate in front of you */}
      <Plate x={320} y={1150} s={0.9} />
      {/* # s3: your stomach gauge slams to FULL */}
      <g opacity={on(f, s3, 6)}><Gauge x={780} y={620} s={1.1 * pop(f, s3)} v={lerp(0.15, 1, easeOut(span(f, betting, stomach + 6)))} label={f >= stomach ? 'STOMACH: FULL' : 'YOUR STOMACH'} /></g>
      {/* # s4: a tray lid lifts — gold glows from under it */}
      <g opacity={on(f, secret, 6)} transform="translate(520 740)">
        <ellipse cx={0} cy={-40} rx={lerp(30, 160, on(f, secret, 12))} ry={lerp(20, 90, on(f, secret, 12))} fill={P.gold} opacity={0.35} />
        <g transform={`translate(0 ${-lerp(0, 120, easeOut(span(f, secret, secret + 12)))}) rotate(${-lerp(0, 20, on(f, secret, 12))})`}><path d="M-110 0 Q0 -110 110 0 Z" fill={STEEL} /><circle cy={-70} r={14} fill={STEEL} /></g>
      </g>
      <Flash f={f} at={stomach} col={LAMP} k={0.15} />
      <Headline f={f} y={300} lines={[[ayce, 'ALL YOU CAN EAT', LAMP, 120], [more, 'MORE THAN YOU PAID', CREAM, 104], [money, 'HOW DOES IT MAKE MONEY?', LAMP, 88], [stomach, 'NOT YOUR STOMACH', CREAM, 110], [secret, 'THE SECRET', LAMP, 140]]} />
      <Vignette id="bfh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) TRICK #1 — cheap food that fills you up (s5–s11)
const BfPlate: React.FC<PieceProps> = ({ f, c }) => {
  const plate = c('s5:plate'), bread = c('s6:bread'), rice = c('s6:rice'), potatoes = c('s6:potatoes')
  const warm = c('s7:warm'), good = c('s7:good'), fill = c('s7:fill'), fast = c('s7:fast')
  const s8 = c('s8'), trick = c('s8:trick')
  const s9 = c('s9'), potatoes9 = c('s9:potatoes'), n30 = c('s9:30')
  const s10 = c('s10'), steak = c('s10:steak'), n25 = c('s10:25'), n7 = c('s10:more'), much = c('s10:much') /* the 7× badge pops on "more than 7 times" */
  const s11 = c('s11'), scoop = c('s11:scoop'), fills = c('s11:fills'), nothing = c('s11:nothing')
  const A = win(f, -6, s9), B = on(f, s9, 6)
  const foods = [f >= bread ? 'bread' : '', f >= rice ? 'rice' : '', f >= potatoes ? 'potato' : ''].filter(Boolean)
  return (
    <g>
      <TallStage id="bfp" f={f} />
      <Hall f={f} id="bfp" />
      <g opacity={A}>
        {/* # your first plate fills: bread, rice, potatoes; the stomach gauge fills fast */}
        <Person f={f} who="buyer" beats={[[0, 'hold', 'smiling'], [warm, 'thumbsUp', 'smiling'], [fast, 'holdChest', 'smiling']]} x={250} y={1270} s={0.85} />
        <Plate x={560} y={1150} s={1.15 * pop(f, plate)} foods={foods} />
        {[['BREAD', bread], ['RICE', rice], ['POTATOES', potatoes]].map(([t, at], k) => <g key={t as string} opacity={on(f, at as number, 6) * (1 - on(f, warm, 8))}><Label x={420 + k * 150} y={1010} text={t as string} size={42} font="Bebas Neue" color={CREAM} /></g>)}
        <g opacity={on(f, fill - 6, 6)}><Gauge x={720} y={560} s={pop(f, fill - 6)} v={lerp(0.1, 0.9, easeOut(span(f, fill, fast + 8)))} label="FULL FAST" /></g>
        <TrickBadge f={f} at={trick} n={1} x={300} y={560} />
      </g>
      <g opacity={B}>
        {/* # cost per serving: potatoes 30¢ (1 small stack) vs steak $2.25 (7.5× taller) */}
        <g transform="translate(300 1150)">
          <Food kind="potato" x={0} y={-10} s={2.2 * pop(f, potatoes9)} />
          <g opacity={on(f, n30, 6)}><Stack x={0} y={-90} n={2} /><Label x={0} y={70} text="30¢" size={80} font="Bebas Neue" color={CREAM} /></g>
        </g>
        <g transform="translate(700 1150)" opacity={on(f, steak, 6)}>
          <Food kind="steak" x={0} y={-10} s={2.2 * pop(f, steak)} />
          <Stack x={0} y={-90} n={lerp(0, 15, on(f, n25, 18))} />
          <g opacity={on(f, n25, 6)}><Label x={0} y={70} text="$2.25" size={80} font="Bebas Neue" color={CREAM} /></g>
        </g>
        <g opacity={on(f, n7, 6)} transform={`translate(700 ${lerp(560, 520, on(f, much, 10))}) scale(${pop(f, n7)})`}><rect x={-110} y={-56} width={220} height={104} rx={16} fill={RED} /><text y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 90px "Bebas Neue"' }}>7×</text></g>
        {/* # s11: a scoop of potatoes flies onto a plate — "almost nothing" */}
        <g opacity={on(f, scoop, 6)}>{(() => { const t = easeInOut(span(f, scoop, scoop + 16)); const p = arc({ x: 300, y: 1060 }, { x: 300, y: 620 }, t, 120); return <g transform={`translate(${p.x} ${p.y})`}><Food kind="potato" x={0} y={0} s={1.4} /></g> })()}</g>
        <g opacity={on(f, fills, 6)} transform={`translate(420 640) scale(${pop(f, fills)})`}><circle r={44} fill={GREEN} /><path d="M-20 0 L-4 16 L22 -16" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        <g opacity={on(f, nothing, 6)}><Label x={300} y={540} text="ALMOST $0" size={70} font="Bebas Neue" color={GREEN} /></g>
      </g>
      <Headline f={f} y={300} lines={[[plate, 'YOUR FIRST PLATE', CREAM, 116], [fill, 'IT FILLS YOU UP', LAMP, 116], [s8, 'TRICK #1: CHEAP FILLERS', LAMP, 96], [potatoes9, 'POTATOES: 30¢', CREAM, 116], [steak, 'STEAK: $2.25', RED, 116], [n7, '7× MORE', RED, 130], [scoop, 'FILLS YOU FOR ALMOST NOTHING', LAMP, 84]]} />
      <Vignette id="bfp" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) TRICK #2 — the drink (s12–s14)
const BfDrink: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), drink = c('s12:drink'), second = c('s12:second')
  const soda = c('s13:soda'), costs = c('s13:costs'), n12 = c('s13:12'), pay = c('s13:pay'), n2 = c('s13:2')
  const n16 = c('s14:16'), times = c('s14:times'), costs14 = c('s14:costs')
  const pour = on(f, drink - 4, 30)
  return (
    <g>
      <TallStage id="bfd" f={f} />
      <Hall f={f} id="bfd" table={false} />
      {/* # the soda machine pouring your cup */}
      <g transform="translate(560 1180)">
        <rect x={-150} y={-560} width={300} height={560} rx={20} fill="#3E7BD6" stroke="#2A5AA6" strokeWidth={8} />
        <rect x={-120} y={-520} width={240} height={140} rx={12} fill="#9FD3FF" /><text y={-430} textAnchor="middle" fill="#14335E" style={{ font: '400 64px "Bebas Neue"' }}>SODA</text>
        <rect x={-30} y={-300} width={60} height={40} rx={8} fill="#1F3E6E" />
        <path d={`M0 -260 V${lerp(-260, -120, pour)}`} stroke="#8B4A1E" strokeWidth={14} opacity={pour > 0 && pour < 1 ? 1 : 0} />
        {/* # the cup */}
        <g transform="translate(0 -40)"><path d="M-60 -110 L60 -110 L48 0 L-48 0 Z" fill="#FFFFFF" stroke="#DDE3EA" strokeWidth={4} /><clipPath id="bfd-cup"><path d="M-60 -110 L60 -110 L48 0 L-48 0 Z" /></clipPath><rect x={-60} y={-110 * pour} width={120} height={110 * pour} fill="#8B4A1E" clipPath="url(#bfd-cup)" /></g>
      </g>
      <Person f={f} who="buyer" beats={[[s12, 'walkA', 'smiling', 'walkB', 12], [drink, 'reachUp', 'smiling'], [n2, 'shock', 'shocked']]} x={200} y={1270} s={0.82} />
      <TrickBadge f={f} at={second} n={2} x={850} y={480} />
      {/* # 12¢ cost (1 coin) vs ~$2 price (a 16× stack) */}
      <g opacity={on(f, n12, 6)} transform={`translate(850 760) scale(${pop(f, n12)})`}><Coin x={0} y={0} s={1.1} /><text y={90} textAnchor="middle" fill={CREAM} style={{ font: '400 64px "Bebas Neue"' }}>12¢ COST</text></g>
      <g opacity={on(f, pay, 6)}><Stack x={850} y={1230} n={lerp(1, 17, on(f, n16 - 6, 20))} s={0.9} /><g opacity={on(f, n2, 6)}><Label x={850} y={1290} text="YOU PAY ~$2" size={56} font="Bebas Neue" color={LAMP} /></g></g>
      <g opacity={on(f, n16, 6)} transform={`translate(560 ${lerp(500, 470, on(f, times, 10))}) scale(${pop(f, n16)})`}><rect x={-130} y={-60} width={260} height={110} rx={16} fill={RED} /><text y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 96px "Bebas Neue"' }}>16×</text></g>
      <Headline f={f} y={300} lines={[[s12, 'THEN A DRINK', CREAM, 120], [second, 'TRICK #2: SODA', LAMP, 116], [n12, 'COSTS 12¢', CREAM, 120], [n2, 'YOU PAY ~$2', LAMP, 120], [costs14, '16× THE COST', RED, 120]]} />
      <Vignette id="bfd" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TRICK #3 — bulk buying (s15–s18)
const BfBulk: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), behind = c('s15:behind'), food = c('s15:food')
  const biggest = c('s16:biggest'), america = c('s16:america'), n85 = c('s16:85'), rolls = c('s16:rolls'), year = c('s16:year')
  const n47 = c('s17:47'), chicken = c('s17:chicken')
  const buys = c('s18:buys'), less = c('s18:less'), roll = c('s18:roll'), pound = c('s18:pound'), third = c('s18:third')
  const rollsN = Math.round(lerp(0, 40, on(f, n85 - 4, 30)))
  const price = lerp(1, 0.45, on(f, less, 16))
  return (
    <g>
      <TallStage id="bfb" f={f} />
      {/* # the warehouse behind the buffet: concrete floor, a loading door, a delivery truck */}
      <Sky id="bfb" top="#3B4250" bottom="#1C2028" />
      <rect x={0} y={900} width={W} height={420} fill="#2A2F38" />
      <g opacity={on(f, behind - 4, 6)}><rect x={60} y={420} width={420} height={480} fill="#4A5262" stroke="#6A7385" strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M60 ${440 + k * 58} H480`} stroke="#6A7385" strokeWidth={4} />)}</g>
      {/* # the mountain of dinner rolls (85 million a year) */}
      <g transform="translate(250 1180)">{Array.from({ length: rollsN }, (_, k) => { const row = Math.floor(Math.sqrt(k * 2)); return <ellipse key={k} cx={-180 + ((k * 53) % 320)} cy={-((k * 7) % 200) - row * 8} rx={34} ry={22} fill="#D9A15A" stroke="#A86D2A" strokeWidth={3} /> })}</g>
      <g opacity={on(f, n85, 6)} transform={`translate(270 ${lerp(860, 820, on(f, rolls, 10))}) scale(${pop(f, n85)})`}><rect x={-200} y={-60} width={400} height={110} rx={16} fill={CREAM} /><text y={30} textAnchor="middle" fill={INK} style={{ font: '400 70px "Bebas Neue"' }}>85 MILLION ROLLS</text></g>
      {/* # crates of chicken (47 million lb) */}
      <g opacity={on(f, n47 - 4, 6)} transform="translate(790 1180)">
        {Array.from({ length: Math.round(lerp(0, 9, on(f, n47 - 4, 16))) }, (_, k) => <g key={k} transform={`translate(${-110 + (k % 3) * 110} ${-80 - Math.floor(k / 3) * 100})`}><rect x={-50} y={-45} width={100} height={90} rx={6} fill="#A97B50" stroke="#5E3A20" strokeWidth={4} /><text y={12} textAnchor="middle" fill={CREAM} style={{ font: '400 30px "Bebas Neue"' }}>CHICKEN</text></g>)}
      </g>
      <g opacity={on(f, n47, 6)} transform={`translate(760 ${lerp(860, 820, on(f, chicken, 10))}) scale(${pop(f, n47)})`}><rect x={-200} y={-60} width={400} height={110} rx={16} fill={CREAM} /><text y={30} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>47 MILLION LB</text></g>
      {/* # s18: the price-per-unit tag shrinks as they buy more */}
      <g opacity={on(f, buys, 6)} transform={`translate(${CX} 480) scale(${pop(f, buys)})`}>
        <path d="M-160 0 L-120 -70 H160 V70 H-120 Z" fill={CREAM} stroke={BRASS} strokeWidth={5} />
        <text x={20} y={-8} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>PRICE PER POUND</text>
        <rect x={-90} y={14} width={240 * price} height={30} rx={8} fill={GREEN} />
      </g>
      <g opacity={on(f, pound, 6)}><Label x={CX} y={600} text="BUY MORE, PAY LESS EACH" size={56} font="Bebas Neue" color={GREEN} /></g>
      <TrickBadge f={f} at={third} n={3} x={850} y={470} />
      <Person f={f} who="owner" beats={[[s15, 'idle', 'smiling'], [biggest, 'present', 'smiling'], [less, 'thumbsUp', 'smug']]} x={545} y={1270} s={0.75} />
      <Headline f={f} y={300} lines={[[behind, 'BEHIND THE BUFFET', CREAM, 116], [biggest, 'ONE BIG BUFFET COMPANY', CREAM, 96], [n85, 'EVERY YEAR', LAMP, 120], [buys, 'TRICK #3: BUY IN BULK', LAMP, 104]]} />
      <Vignette id="bfb" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) TRICK #4 — the kitchen (s19–s23)
const BfKitchen: React.FC<PieceProps> = ({ f, c }) => {
  const fourth = c('s19:fourth'), kitchen = c('s19:kitchen')
  const normal = c('s20:normal'), restaurant = c('s20:restaurant'), cook = c('s20:cook'), n25 = c('s20:25'), hour = c('s20:hour')
  const s21 = c('s21'), cook21 = c('s21:cook'), enough = c('s21:enough'), n200 = c('s21:200'), people = c('s21:people')
  const waiters = c('s22:waiters'), order = c('s22:order'), serve = c('s22:serve'), yourself = c('s22:yourself')
  const fewer = c('s23:fewer'), workers = c('s23:workers'), lower = c('s23:lower'), costs = c('s23:costs')
  const A = win(f, -6, waiters), B = on(f, waiters, 6)
  // # dots sit ABOVE the cooks' heads (y 430–700) so nothing overlaps; 25 = 5×5, 200 = 16 cols × 13 rows
  const dots = (n: number, x0: number, at: number) => Array.from({ length: n }, (_, k) => { const big = n > 30, cols = big ? 16 : 5, gap = big ? 24 : 50; const t = on(f, at + k * (big ? 0.12 : 0.8), 3); return t > 0 ? <circle key={k} cx={x0 + (k % cols) * gap} cy={440 + Math.floor(k / cols) * (big ? 21 : 50)} r={big ? 8 : 18} fill={big ? LAMP : CREAM} opacity={t} /> : null })
  return (
    <g>
      <TallStage id="bfk" f={f} />
      <Sky id="bfk" top="#3A3F48" bottom="#1B1E24" />
      <rect x={0} y={1000} width={W} height={320} fill="#2A2E36" />
      <TrickBadge f={f} at={fourth} n={4} x={500} y={900} />
      <g opacity={A}>
        {/* # left: a normal restaurant cook and 25 customers; right: a buffet cook and 200 people */}
        <path d="M500 480 V1240" stroke={STEEL} strokeWidth={4} strokeDasharray="12 12" opacity={0.4} />
        <g opacity={on(f, normal, 6)}><Label x={250} y={400} text={f >= n25 ? 'RESTAURANT: 25 / HOUR' : 'RESTAURANT'} size={44} font="Bebas Neue" color={CREAM} /></g>
        {dots(25, 150, n25 - 6)}
        <g opacity={on(f, s21, 6)}><Label x={740} y={400} text={f >= n200 ? 'BUFFET: 200 PEOPLE' : 'BUFFET'} size={44} font="Bebas Neue" color={LAMP} /></g>
        {dots(200, 560, n200 - 14)}
        <Person f={f} who="owner" beats={[[cook, 'countA', 'worried', 'countB', 10]]} x={250} y={1270} s={0.78} o={on(f, cook - 4, 6)} />
        <Person f={f} who="investor" beats={[[cook21, 'confident', 'smiling'], [people, 'thumbsUp', 'smug']]} x={750} y={1270} s={0.78} o={on(f, cook21 - 4, 6)} />
      </g>
      <g opacity={B}>
        {/* # no waiters: a waiter crossed out; you holding the tongs */}
        <g transform="translate(280 1270)"><Person f={f} who="investorF" beats={[[waiters, 'offer', 'neutral']]} x={0} y={0} s={0.78} /></g>
        <g opacity={on(f, order, 4)}><path d="M150 640 L410 1220 M410 640 L150 1220" stroke={RED} strokeWidth={18} strokeLinecap="round" /></g>
        <Person f={f} who="buyer" beats={[[serve, 'reachDown', 'smiling'], [yourself, 'thumbsUp', 'smiling']]} x={720} y={1270} s={0.82} o={on(f, serve - 4, 6)} />
        {/* # costs bar dropping */}
        <g opacity={on(f, fewer, 6)} transform="translate(720 600)"><rect x={-130} y={-20} width={260} height={40} rx={10} fill="#4A4F5A" /><rect x={-130} y={-20} width={lerp(260, 80, on(f, lower, 16))} height={40} rx={10} fill={GREEN} /><text y={80} textAnchor="middle" fill={CREAM} style={{ font: '400 52px "Bebas Neue"' }}>STAFF COSTS</text></g>
      </g>
      <Headline f={f} y={300} lines={[[fourth, 'TRICK #4: THE KITCHEN', LAMP, 104], [n200, '1 COOK, 200 PEOPLE', LAMP, 110], [waiters, 'NO WAITERS', CREAM, 130], [yourself, 'YOU SERVE YOURSELF', CREAM, 110], [lower, 'MUCH LOWER COSTS', GREEN, 116]]} />
      <Vignette id="bfk" w={W} h={H} />
    </g>
  )
}

// ============================================================ 6) TRICK #5 — the other people in the room (s24–s27)
const BfRoom: React.FC<PieceProps> = ({ f, c }) => {
  const last = c('s24:last'), people = c('s24:people'), room = c('s24:room')
  const owners = c('s25:owners'), n1 = c('s25:1'), n20 = c('s25:20'), diners = c('s25:diners'), loses = c('s25:loses'), them = c('s25:them')
  const everyone = c('s26:everyone'), paid = c('s26:paid'), less = c('s26:less')
  const little = c('s27:little'), pay = c('s27:pay'), lot = c('s27:lot')
  // # 20 diners at tables; one big eater (index 7) with a towering plate stack glows red; coins flow from the 19 to the 1
  const big = 7
  return (
    <g>
      <TallStage id="bfr" f={f} />
      <Hall f={f} id="bfr" table={false} />
      <TrickBadge f={f} at={last} n={5} x={850} y={430} />
      {Array.from({ length: 20 }, (_, k) => {
        const x = 130 + (k % 5) * 185, y = 640 + Math.floor(k / 5) * 150
        const show = on(f, room - 10 + k * 0.8, 4)
        const isBig = k === big, glow = isBig ? on(f, n1, 6) : 0
        return <g key={k} opacity={show}>
          {isBig && <circle cx={x} cy={y - 30} r={70} fill={RED} opacity={0.35 * glow} />}
          <circle cx={x} cy={y - 50} r={24} fill={['#FF8FAB', '#7BC86C', '#5DA9E9', '#F7B32B', '#C8553D'][k % 5]} />
          <rect x={x - 26} y={y - 26} width={52} height={50} rx={12} fill={['#5DA9E9', '#F7B32B', '#C8553D', '#FF8FAB', '#7BC86C'][k % 5]} />
          <ellipse cx={x} cy={y + 34} rx={42} ry={10} fill="#FFFFFF" />
          {isBig && Array.from({ length: Math.round(lerp(1, 8, on(f, diners, 16))) }, (_, j) => <ellipse key={j} cx={x} cy={y + 34 - j * 12} rx={42} ry={10} fill="#FFFFFF" stroke="#DDE3EA" strokeWidth={2} />)}
        </g>
      })}
      <g opacity={on(f, n20, 6)} transform={`translate(${CX} 540) scale(${pop(f, n20)})`}><rect x={-160} y={-56} width={320} height={100} rx={16} fill={RED} /><text y={28} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 84px "Bebas Neue"' }}>1 IN 20</text></g>
      <g opacity={on(f, loses, 6)}><Label x={130 + (big % 5) * 185} y={560 + Math.floor(big / 5) * 150} text="LOSES MONEY" size={40} font="Bebas Neue" color={RED} /></g>
      {/* # s27: coins flow from the little eaters to the big eater */}
      {f >= pay && Array.from({ length: 19 }, (_, j) => { const k = j >= big ? j + 1 : j; const at = pay + j * 1.2, t = easeInOut(span(f, at, at + 18)); if (t <= 0 || t >= 1) return null; const a = { x: 130 + (k % 5) * 185, y: 600 + Math.floor(k / 5) * 150 }, b = { x: 130 + (big % 5) * 185, y: 600 + Math.floor(big / 5) * 150 }; const p = arc(a, b, t, 80); return <Coin key={j} x={p.x} y={p.y} s={0.45} spin={t * 8} /> })}
      <Headline f={f} y={300} lines={[[last, 'TRICK #5: THE OTHER DINERS', LAMP, 92], [n20, '1 IN 20 EATS A LOT', RED, 110], [everyone, 'EVERYONE ELSE EATS LESS', CREAM, 96], [pay, 'THEY PAY FOR THE BIG EATER', LAMP, 88]]} />
      <Vignette id="bfr" w={W} h={H} />
    </g>
  )
}

// ============================================================ 7) PAYOFF + CTA (s28, s29, cta)
const BfEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s28 = c('s28'), money = c('s28:money'), cheap = c('s28:cheap'), drinks = c('s28:drinks'), huge = c('s28:huge'), kitchen = c('s28:kitchen'), few = c('s28:few')
  const s29 = c('s29'), less = c('s29:less'), everyone = c('s29:everyone'), elsew = c('s29:else')
  const cta = c('cta'), next = c('cta:next'), free = c('cta:free'), trials = c('cta:trials'), card = c('cta:card'), follow = c('cta:follow')
  const A = win(f, s28 - 6, cta), B = on(f, cta, 8)
  const icons: [number, string][] = [[cheap, 'FILLERS'], [drinks, 'SODA'], [huge, 'BULK'], [kitchen, 'KITCHEN'], [few, 'DINERS']]
  return (
    <g>
      <TallStage id="bfe" f={f} />
      <g opacity={A}>
        <Hall f={f} id="bfe" />
        {/* # the five tricks line up as brass badges */}
        {icons.map(([at, t], k) => <g key={t} opacity={on(f, at, 6)} transform={`translate(${130 + k * 185} 560) scale(${pop(f, at)})`}><circle r={78} fill={BRASS} stroke={CREAM} strokeWidth={5} /><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 32px "Bebas Neue"' }}>#{k + 1}</text><text y={32} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>{t}</text></g>)}
        {/* # you, blending into the crowd of normal eaters */}
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, everyone - 4 + k * 3, 6)}><circle cx={560 + k * 110} cy={1110} r={26} fill={['#7BC86C', '#5DA9E9', '#F7B32B', '#FF8FAB'][k]} /><rect x={530 + k * 110} y={1140} width={60} height={70} rx={14} fill={['#5DA9E9', '#F7B32B', '#FF8FAB', '#7BC86C'][k]} /></g>)}
        <Person f={f} who="buyer" beats={[[s28, 'explain', 'smiling'], [s29, 'shrug', 'smug'], [elsew, 'thumbsUp', 'smiling']]} x={300} y={1270} s={0.85} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a glowing magenta FREE gift box with your card sliding in */}
        <Sky id="bfe2" top="#26102E" bottom="#0D0612" />
        <g transform={`translate(640 1150) scale(${pop(f, free)})`} opacity={on(f, free, 6)}>
          <rect x={-200} y={-260} width={400} height={260} fill="#E2477A" /><rect x={-26} y={-260} width={52} height={260} fill="#F5C451" />
          <rect x={-215} y={-320} width={430} height={60} fill="#C93A68" /><text y={-110} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 96px "Bebas Neue"', letterSpacing: 8 }}>FREE</text>
        </g>
        <g opacity={on(f, card, 6)} transform={`translate(${lerp(980, 700, easeOut(span(f, card, card + 14)))} 720) rotate(-8)`}><rect x={-130} y={-80} width={260} height={160} rx={18} fill="#3A7BEA" /><rect x={-130} y={-50} width={260} height={30} fill="#1E3F80" /><rect x={-100} y={4} width={50} height={36} rx={6} fill="#F5C451" /></g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [card, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={200} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[money, 'HOW IT STILL MAKES MONEY', LAMP, 92], [s29, '', CREAM], [everyone, 'EAT LIKE EVERYONE ELSE', CREAM, 100], [next, 'NEXT VIDEO', '#FFFFFF', 120], [trials, 'FREE TRIALS + YOUR CARD', '#F5C451', 96]]} />
      <Vignette id="bfe" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const BUFFET = [
  makePiece('bf-hook', 'Short hook (r100/r110): a warm wood-and-brass buffet hall, a long steam table glowing under amber heat lamps; you, big, hold a huge empty plate beside an ALL YOU CAN EAT $20 ticket while empty plates stack up (PLATE 1…5, MORE THAN YOU PAID); your STOMACH gauge slams to FULL (NOT YOUR STOMACH); a tray lid lifts with gold glowing under it (THE SECRET)', {
    canvas: 'tall', mood: 'dark', Component: BfHook,
    beats: [...beat('s1', ['', 'allyoucaneat', 'buffet', 'planning', 'more', 'paid']), ...beat('s2', ['', 'money']), ...beat('s3', ['', 'betting', 'stomach']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:buffet', 'pop', 0.35], ['s1:more', 'click', 0.35], ['s3:stomach', 'thud', 0.5], ['s4:secret', 'chime', 0.4]] }),
  makePiece('bf-plate', 'Short trick #1: your first plate fills with bread, rice and potatoes and a FULL FAST gauge rises; then potatoes 30¢ (a tiny coin stack) vs steak $2.25 (a 7× tower) and a scoop of potatoes flies over — ALMOST $0', {
    canvas: 'tall', mood: 'dark', Component: BfPlate,
    beats: [...beat('s5', ['', 'plate']), ...beat('s6', ['', 'bread', 'rice', 'potatoes']), ...beat('s7', ['', 'warm', 'good', 'fill', 'fast']), ...beat('s8', ['', 'trick']), ...beat('s9', ['', 'potatoes', '30']), ...beat('s10', ['', 'steak', '25', 'more', 'much']), ...beat('s11', ['', 'scoop', 'fills', 'nothing'])],
    sfx: [['s6:bread', 'softpop', 0.35], ['s6:rice', 'softpop', 0.35], ['s6:potatoes', 'softpop', 0.35], ['s8:trick', 'chime', 0.4], ['s9:30', 'coin', 0.4], ['s10:more', 'thud', 0.4]] }),
  makePiece('bf-drink', 'Short trick #2: a blue SODA machine pours your cup; a single 12¢ coin (COST) vs a stack growing 16× (YOU PAY ~$2)', {
    canvas: 'tall', mood: 'dark', Component: BfDrink,
    beats: [...beat('s12', ['', 'drink', 'second']), ...beat('s13', ['', 'soda', 'costs', '12', 'pay', '2']), ...beat('s14', ['', '16', 'times', 'costs'])],
    sfx: [['s12:drink', 'swish', 0.35], ['s12:second', 'chime', 0.4], ['s13:12', 'coin', 0.4], ['s14:16', 'thud', 0.4]] }),
  makePiece('bf-bulk', 'Short trick #3: the warehouse behind the buffet — a mountain of dinner rolls (85 MILLION ROLLS) and stacked chicken crates (47 MILLION LB); a PRICE PER POUND bar shrinks (BUY MORE, PAY LESS EACH)', {
    canvas: 'tall', mood: 'dark', Component: BfBulk,
    beats: [...beat('s15', ['', 'behind', 'food']), ...beat('s16', ['', 'biggest', 'america', '85', 'rolls', 'year']), ...beat('s17', ['', '47', 'chicken']), ...beat('s18', ['', 'buys', 'less', 'roll', 'pound', 'third'])],
    sfx: [['s16:85', 'flutter', 0.4], ['s17:47', 'thud', 0.4], ['s18:less', 'ding', 0.4], ['s18:third', 'chime', 0.4]] }),
  makePiece('bf-kitchen', 'Short trick #4: split kitchen — a normal restaurant cook with 25 customers an hour vs a buffet cook with a 200-dot crowd (1 COOK, 200 PEOPLE); a waiter crossed out, you holding the tongs (YOU SERVE YOURSELF); a STAFF COSTS bar drops', {
    canvas: 'tall', mood: 'dark', Component: BfKitchen,
    beats: [...beat('s19', ['', 'fourth', 'kitchen']), ...beat('s20', ['', 'normal', 'restaurant', 'cook', '25', 'hour']), ...beat('s21', ['', 'cook', 'enough', '200', 'people']), ...beat('s22', ['', 'waiters', 'order', 'serve', 'yourself']), ...beat('s23', ['', 'fewer', 'workers', 'lower', 'costs'])],
    sfx: [['s19:fourth', 'chime', 0.4], ['s20:25', 'tick', 0.35], ['s21:200', 'flutter', 0.4], ['s22:order', 'thud', 0.4], ['s23:lower', 'ding', 0.4]] }),
  makePiece('bf-room', 'Short trick #5: a dining room of 20 diners; one big eater glows red with a towering stack of plates (1 IN 20, LOSES MONEY); coins flow from the other 19 to the big eater (THEY PAY FOR THE BIG EATER)', {
    canvas: 'tall', mood: 'dark', Component: BfRoom,
    beats: [...beat('s24', ['', 'last', 'people', 'room']), ...beat('s25', ['', 'owners', '1', '20', 'diners', 'loses', 'them']), ...beat('s26', ['', 'everyone', 'paid', 'less']), ...beat('s27', ['', 'little', 'pay', 'lot'])],
    sfx: [['s24:last', 'chime', 0.4], ['s25:20', 'thud', 0.4], ['s27:pay', 'coin', 0.4]] }),
  makePiece('bf-end', 'Short payoff + CTA: the five tricks line up as brass badges (FILLERS, SODA, BULK, KITCHEN, DINERS) while you blend into a crowd of normal eaters (EAT LIKE EVERYONE ELSE); teaser — a glowing magenta FREE gift box as your card slides in (FREE TRIALS + YOUR CARD)', {
    canvas: 'tall', mood: 'dark', Component: BfEnd,
    beats: [...beat('s28', ['', 'money', 'cheap', 'drinks', 'huge', 'kitchen', 'few']), ...beat('s29', ['', 'less', 'everyone', 'else']), ...beat('cta', ['', 'next', 'free', 'trials', 'card', 'follow'])],
    sfx: [['s28:cheap', 'pop', 0.3], ['s28:drinks', 'pop', 0.3], ['s28:huge', 'pop', 0.3], ['s28:kitchen', 'pop', 0.3], ['s28:few', 'pop', 0.3], ['cta:free', 'chime', 0.4]] }),
]
