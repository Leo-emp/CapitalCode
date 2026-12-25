// ============================================================
// STORY SHORT — "Why the Buffet Manager Smiles When You Walk In", parts 3–9
// (s10 → cta). Same rules as storybuffet.tsx: YOU are the hero, our HD
// cast acts every line, a new lit setting every few seconds, the camera
// moves only with a story reason (dolly along the line, follow a walk,
// a reveal, a push on a reaction), bright warm palettes (one dark beat).
// Cinematic notes: off-centre framing, a soft foreground layer, a
// motivated light in every set, a colour grade per set.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { getPose } from '../../rig/pose'
import { makePiece, type PieceProps } from '../registry'
import {
  act, BigHand, camAt, Cast, Chair, Cone, Crowd, Cup, cut, Diner, DinerTable, faceOf, FLOOR, Fork, Grade, handOf, Frame, Planks, Wallpaper, HERO_S, LightPool, pileN, Pill, Plate, POSE_X, Rays, seatAt, Shot, Soft, Steam, SW, SH, Tag, walking, type At, type FoodKind,
} from '../story/kit'
// # owner 2026-12-01: polished real-looking buffet food (bfood.tsx) instead of the kit's simple shapes
import { Food, Pile } from './bfood'
import { HandsPlate, HERO, LINE_HERO, LINE_TOP, Money, Palm, Pendant, Tiles, Wainscot, Wall } from './storybuffet'
import { LuxKingCrab, LuxLobster, LuxShrimp, LuxSteak, SteakSlice } from './luxfood'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))

// ------------------------------------------------------------ shared: the manager's back office (mint, window blinds, cork board)
const DESK_TOP = 1240
const Office: React.FC<{ id: string; board?: React.ReactNode }> = ({ id, board }) => (
  <g>
    <Wall id={id} top="#6FD3B0" bottom="#D6F6E6" stripe="#FFFFFF" />
    {/* # window with blinds; sunlight rakes across the room */}
    <rect x={650} y={290} width={380} height={500} rx={10} fill="#2F6E5A" /><rect x={670} y={310} width={340} height={460} fill="#FFF3CF" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={670} y={322 + k * 50} width={340} height={22} fill="#EFC98A" opacity={0.85} />)}
    <Rays id={id} x={650} y={330} angle={-40} n={4} color="#FFF4D0" o={0.24} />
    {/* # cork board (the plan of the buffet goes here) */}
    <rect x={60} y={300} width={540} height={440} rx={14} fill="#B5763A" /><rect x={80} y={320} width={500} height={400} fill="#E4B47E" />
    {board ?? <g>{[[150, 380, -4, '#FFFFFF'], [330, 400, 3, '#FFF3B0'], [200, 560, 2, '#D6F0FF'], [400, 560, -3, '#FFFFFF']].map(([x, y, r, c], k) => <g key={k} transform={`rotate(${r} ${x} ${y})`}><rect x={x as number} y={y as number} width={150} height={120} fill={c as string} /><circle cx={(x as number) + 75} cy={(y as number) + 10} r={8} fill="#E5484D" />{[0, 1, 2].map((l) => <rect key={l} x={(x as number) + 20} y={(y as number) + 40 + l * 22} width={110 - l * 20} height={8} rx={4} fill="#9AA9B8" />)}</g>)}</g>}
    {/* # filing cabinet + plant */}
    <rect x={880} y={900} width={170} height={330} rx={8} fill="#E7EEF0" />{[0, 1, 2].map((k) => <rect key={k} x={900} y={920 + k * 104} width={130} height={86} rx={6} fill="#CBD6DA" />)}
    <g transform="translate(965 900)"><path d="M-36 0 L36 0 L28 -60 L-28 -60 Z" fill="#E07A4A" />{[-40, -10, 20, 45].map((r) => <ellipse key={r} cx={0} cy={-110} rx={16} ry={50} fill="#3FA06A" transform={`rotate(${r} 0 -60)`} />)}</g>
    <Wainscot y={1200} wood="#2F8A6A" trim="#BFF0DA" />
    <Tiles a="#F6EEDF" b="#E6D6BE" />
    <LightPool id={`${id}-p`} x={420} y={1560} rx={520} ry={130} color="#FFF0C8" o={0.45} />
  </g>
)
// # the manager's desk (drawn in front of her, hides her legs) with a lamp, a calculator and papers
const Desk: React.FC<{ id: string; x?: number; w?: number }> = ({ id, x = 420, w = 700 }) => (
  <g>
    <Cone id={`${id}-dl`} x={x + w / 2 - 110} y0={DESK_TOP - 150} y1={DESK_TOP + 10} w0={60} w1={300} color="#FFE6A8" o={0.45} />
    <rect x={x - w / 2} y={DESK_TOP} width={w} height={30} rx={8} fill="#C9884A" />
    <rect x={x - w / 2 + 14} y={DESK_TOP + 30} width={w - 28} height={SH - DESK_TOP} fill="#9A5A2E" />
    <rect x={x - w / 2 + 40} y={DESK_TOP + 60} width={w / 2 - 60} height={160} rx={8} fill="#000" opacity={0.12} />
    {/* # desk lamp */}
    <path d={`M${x + w / 2 - 150} ${DESK_TOP} L${x + w / 2 - 70} ${DESK_TOP}`} stroke="#2F3A3A" strokeWidth={14} strokeLinecap="round" />
    <path d={`M${x + w / 2 - 110} ${DESK_TOP} L${x + w / 2 - 140} ${DESK_TOP - 120} L${x + w / 2 - 100} ${DESK_TOP - 150}`} stroke="#2F3A3A" strokeWidth={10} fill="none" />
    <path d={`M${x + w / 2 - 150} ${DESK_TOP - 150} L${x + w / 2 - 70} ${DESK_TOP - 150} L${x + w / 2 - 90} ${DESK_TOP - 190} L${x + w / 2 - 130} ${DESK_TOP - 190} Z`} fill="#E5484D" />
    {/* # calculator + papers */}
    <rect x={x - 230} y={DESK_TOP - 18} width={150} height={20} rx={4} fill="#FFFFFF" transform={`rotate(-4 ${x - 160} ${DESK_TOP})`} />
    <rect x={x - 40} y={DESK_TOP - 30} width={110} height={34} rx={6} fill="#3A3F4A" /><rect x={x - 30} y={DESK_TOP - 26} width={90} height={12} rx={2} fill="#9FE3B0" />
  </g>
)
// # a kitchen pass: steel counter under a warm lamp, blurred teal tiles behind (close-ups of food + price tags)
const Pass: React.FC<{ id: string; top?: number; children?: React.ReactNode }> = ({ id, top = 1180, children }) => (
  <g>
    <Soft id={`${id}-bg`} blur={6}>
      <rect width={SW} height={SH} fill="#2FB7A6" />
      {[[120, 520], [960, 520]].map(([x, y]) => <g key={x}><rect x={x - 70} y={y} width={140} height={14} fill="#C9D3DE" />{[0, 1, 2].map((k) => <rect key={k} x={x - 60 + k * 44} y={y - 70} width={36} height={70} rx={6} fill={['#FFD25A', '#E5484D', '#FFFFFF'][k]} />)}</g>)}
      {Array.from({ length: 12 }, (_, r) => Array.from({ length: 8 }, (_, c) => <rect key={`${r}-${c}`} x={c * 140 + (r % 2) * 70} y={r * 110} width={130} height={100} rx={6} fill="#5FD3C2" opacity={0.5} />))}
      {[220, 860].map((x) => <g key={x}><rect x={x - 60} y={260} width={120} height={50} rx={10} fill="#FFE2A8" /><ellipse cx={x} cy={330} rx={160} ry={40} fill="#FFF3CF" opacity={0.6} /></g>)}
    </Soft>
    <Cone id={`${id}-c`} x={540} y0={0} y1={top + 40} w0={260} w1={1000} color="#FFE7B0" o={0.38} />
    <LightPool id={`${id}-p`} x={540} y={top + 20} rx={520} ry={70} color="#FFF4D8" o={0.6} />
    <rect x={0} y={top} width={SW} height={40} fill="#DDE6EE" /><rect x={0} y={top + 40} width={SW} height={SH - top} fill="#9AA9B8" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190 + 30} y={top + 40} width={6} height={SH - top} fill="#FFFFFF" opacity={0.25} />)}
    {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={25 + k * 50} cy={top + 60} r={5} fill="#7E8C9C" />)}
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, k) => <rect key={`${r}-${k}`} x={60 + k * 200} y={top + 120 + r * 150} width={160} height={110} rx={10} fill="#8A99A8" stroke="#B7C3CF" strokeWidth={4} />))}
    <rect x={900} y={top - 30} width={140} height={34} rx={8} fill="#FFFFFF" /><rect x={900} y={top - 30} width={140} height={10} fill="#E5484D" />
    {children}
  </g>
)

// ============================================================ part 3: what the food costs (s10–s11)
const SbCosts: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), scoop = c('s10:scoop'), p30 = c('s10:30'), s11 = c('s11'), d25 = c('s11:25'), seven = c('s11:seven')
  const shot = cut(f, [[s10, 'office'], [scoop, 'potato'], [s11, 'steak'], [seven, 'balance']])
  if (shot === 'office') {
    // # "That's no accident." — the manager in her sunny back office, arms crossed, knowing smile (framed off-centre)
    const at = HERO(560, FLOOR, 1.25)
    const pose = act(f, [[s10, 'armsCrossed', 'neutral'], [s10 + 12, 'armsCrossed', 'smug']])
    return <g><Office id="sbc" /><Cast who="owner" pose={pose} at={at} f={f} seed={7} /><Desk id="sbc" x={520} />
      <Soft id="sbc-fg" blur={12}><Palm x={-20} y={1990} s={1.6} /></Soft><Grade id="sbc" tint="#FFD27A" tintO={0.1} /></g>
  }
  if (shot === 'potato' || shot === 'steak') {
    // # hands-only: a scoop of potatoes lands on a side plate — then the steak slides in beside it
    const scoopT = easeOut(span(f, scoop - 2, scoop + 12)), steakT = easeOut(span(f, s11, s11 + 14))
    return (
      <Pass id="sbc-p">
        <Plate x={330} y={1180} s={2.2} />
        <g transform={`translate(330 ${1160 - (1 - scoopT) * 380}) scale(2.4)`}><Food kind="potato" x={0} y={0} /></g>
        {shot === 'potato' && f < scoop + 14 && <g transform={`translate(${420} ${900 - scoopT * 160}) rotate(${-30 + scoopT * 20})`}><rect x={-12} y={-300} width={24} height={300} rx={10} fill="#C9D3DE" /><ellipse cx={0} cy={0} rx={70} ry={36} fill="#AEB9C6" /></g>}
        <Tag f={f} at={p30} x={330} y={760} text="30¢" s={1.5} />
        {shot === 'steak' && <g transform={`translate(${lerp(1300, 760, steakT)} 0)`}>
          <Plate x={0} y={1180} s={2.2} /><g transform="translate(0 1160) scale(2.6)"><Food kind="steak" x={0} y={0} /></g>
        </g>}
        {shot === 'steak' && <Tag f={f} at={d25} x={760} y={760} text="$2.25" s={1.5} color="#FFE1D6" />}
        <Grade id="sbc-p" tint="#FFCF80" tintO={0.12} />
      </Pass>
    )
  }
  // # 'balance': a brass balance — one steak on one side; seven scoops of potatoes drop on the other until it levels
  const n = pileN(f, Array.from({ length: 7 }, (_, k) => seven + k * 4))
  const tilt = lerp(16, 1.5, clamp01(n / 7))
  return (
    <g>
      <Wall id="sbc-b" top="#FFB45A" bottom="#FFE2A6" stripe="#FFFFFF" h={1390} paper="diamond" />
      <Frame x={150} y={420} /><Frame x={930} y={420} art="#BDE8FF" />
      <LightPool id="sbc-b" x={540} y={860} rx={520} ry={520} color="#FFFFFF" o={0.45} />
      <Planks y={1390} /><rect x={0} y={1390} width={SW} height={18} fill="#E99A5A" />
      <g transform="translate(540 760)">
        <rect x={-14} y={0} width={28} height={630} fill="#B8862E" /><path d="M-160 630 L160 630 L120 600 L-120 600 Z" fill="#9A6E22" />
        <g transform={`rotate(${-tilt})`}>
          <rect x={-420} y={-14} width={840} height={28} rx={14} fill="#D8A23E" /><circle cx={0} cy={0} r={30} fill="#F2C860" />
          {/* # left pan: the steak (heavier = costlier) */}
          <g transform={`translate(-380 0) rotate(${tilt})`}><path d="M0 0 L-120 260 M0 0 L120 260" stroke="#9A6E22" strokeWidth={6} />
            <ellipse cx={0} cy={262} rx={170} ry={34} fill="#D8A23E" /><g transform="translate(0 250) scale(2)"><Food kind="steak" x={0} y={0} /></g>
            <Tag f={f} at={seven} x={0} y={110} text="$2.25" s={1.1} color="#FFE1D6" /></g>
          {/* # right pan: potato scoops */}
          <g transform={`translate(380 0) rotate(${tilt})`}><path d="M0 0 L-120 260 M0 0 L120 260" stroke="#9A6E22" strokeWidth={6} />
            <ellipse cx={0} cy={262} rx={170} ry={34} fill="#D8A23E" />
            {Array.from({ length: Math.ceil(n) }, (_, k) => <g key={k} transform={`translate(${(k % 3 - 1) * 90} ${250 - Math.floor(k / 3) * 50 - (k + 1 > n ? (1 - (n - k)) * 300 : 0)}) scale(1.1)`}><Food kind="potato" x={0} y={0} /></g>)}
          </g>
        </g>
      </g>
      <Pill f={f} at={seven} text="7× THE COST" color="#FFFFFF" bg="#E5484D" />
      <Grade id="sbc-b" tint="#FF9A4A" tintO={0.12} vig={0.4} />
    </g>
  )
}

// ============================================================ part 4: the layout trick (s12–s18)
const WW = 3240 // # the long buffet line is a wide world; the camera dollies along it
const LINE_ITEMS: [FoodKind, number][] = [['bread', 160], ['rice', 400], ['pasta', 640], ['potato', 880], ['fries', 1180], ['salad', 1480], ['chicken', 1800], ['shrimp', 2380], ['steak', 2780], ['steak', 3020]]
const LongLine: React.FC<{ id: string; f: number }> = ({ id }) => (
  <g>
    {/* # sunny cheap end → warm red luxury end: the wall changes colour along the line */}
    <defs><linearGradient id={`${id}-ll`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFD25A" /><stop offset="55%" stopColor="#FFB070" /><stop offset="100%" stopColor="#C8384A" /></linearGradient></defs>
    <rect width={WW} height={1330} fill={`url(#${id}-ll)`} />
    {Array.from({ length: Math.ceil(WW / 70) }, (_, k) => <rect key={k} x={k * 70} y={0} width={26} height={1330} fill="#000" opacity={0.04} />)}
    {/* # hanging signs: START over the carbs, a spotlit sign over the meat */}
    <g transform="translate(520 420)"><rect x={-200} y={-70} width={400} height={140} rx={20} fill="#3E3226" stroke="#C98A4A" strokeWidth={10} /><text y={26} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 84px "Bebas Neue"', letterSpacing: 6 }}>START HERE</text></g>
    <g transform="translate(2900 420)"><rect x={-240} y={-80} width={480} height={160} rx={20} fill="#5A1420" stroke="#F4C15A" strokeWidth={10} /><text y={28} textAnchor="middle" fill="#FFD36B" style={{ font: '400 92px "Bebas Neue"', letterSpacing: 6 }}>CARVING STATION</text></g>
    {Array.from({ length: 9 }, (_, k) => k === 1 || k >= 7 ? null : <Pendant key={k} id={id} x={180 + k * 360} y={360} to={LINE_TOP + 40} spread={420} color={k > 5 ? '#FFB86B' : '#FFE2A8'} />)}
    <Cone id={`${id}-sp`} x={2900} y0={520} y1={LINE_TOP} w0={200} w1={640} color="#FFE7A0" o={0.42} />
    <Wainscot y={1180} wood="#B5653A" w={WW} />
    <Tiles a="#FFF1D8" b="#F5D3A8" w={WW} />
    <rect x={0} y={LINE_TOP - 210} width={WW} height={170} fill="#E6F6FF" opacity={0.16} />
    {LINE_ITEMS.map(([k, x], i) => <g key={i}>
      <rect x={x - 110} y={LINE_TOP - 24} width={220} height={28} rx={6} fill={x > 2300 ? '#E9C27A' : '#C9D3DE'} />
      <Food kind={k} x={x - 50} y={LINE_TOP - 16} s={0.9} /><Food kind={k} x={x + 50} y={LINE_TOP - 12} s={0.9} /><Food kind={k} x={x} y={LINE_TOP - 38} />
    </g>)}
    <LightPool id={`${id}-st`} x={2900} y={LINE_TOP - 30} rx={420} ry={120} color="#FFE0A0" o={0.7} />
    <rect x={0} y={LINE_TOP} width={WW} height={34} fill="#D7E6EE" />
    <rect x={0} y={LINE_TOP + 34} width={WW} height={FLOOR - LINE_TOP - 20} fill="#1FA38A" />
    {Array.from({ length: 20 }, (_, k) => <rect key={k} x={20 + k * 160} y={LINE_TOP + 70} width={130} height={FLOOR - LINE_TOP - 120} rx={10} fill="#000" opacity={0.1} />)}
  </g>
)
// # the buffet floor plan pinned to the manager's cork board: entrance → cheap food → … → steak, with your path
const FloorPlan: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = easeInOut(span(f, at, at + 40))
  return (
    <g>
      <rect x={110} y={350} width={440} height={340} fill="#F4F8FF" transform="rotate(-2 330 520)" />
      <g transform="rotate(-2 330 520)">
        <rect x={150} y={400} width={360} height={60} rx={8} fill="#FFE7A6" stroke="#C98A4A" strokeWidth={4} />
        {['bread', 'rice', 'potato'].map((k, i) => <g key={k} transform={`translate(${190 + i * 70} 440) scale(0.5)`}><Food kind={k as FoodKind} x={0} y={0} /></g>)}
        <g transform="translate(470 440) scale(0.5)"><Food kind="steak" x={0} y={0} /></g>
        <circle cx={470} cy={430} r={34} fill="none" stroke="#E5484D" strokeWidth={6} />
        <path d="M180 650 L180 500 L480 500" stroke="#2B8FE0" strokeWidth={8} fill="none" strokeDasharray="460" strokeDashoffset={460 * (1 - t)} strokeLinecap="round" />
        <text x={180} y={680} textAnchor="middle" fill="#2A1A10" style={{ font: '800 26px "Inter"' }}>IN</text>
      </g>
      <circle cx={140} cy={360} r={10} fill="#E5484D" /><circle cx={530} cy={360} r={10} fill="#E5484D" />
    </g>
  )
}
const SbLayout: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), where = c('s12:where'), end = c('s12:end'), s13 = c('s13'), layout = c('s13:layout')
  const s14 = c('s14'), cheap = c('s14:cheap'), start = c('s14:start'), bread = c('s14:bread'), rice = c('s14:rice'), pasta = c('s14:pasta'), potatoes = c('s14:potatoes')
  const s15 = c('s15'), steak = c('s15:steak'), shrimp = c('s15:shrimp'), meat = c('s15:meat'), far = c('s15:far')
  const s16 = c('s16'), everyone = c('s16:everyone'), s17 = c('s17'), reach = c('s17:reach'), full = c('s17:full'), s18 = c('s18'), one = c('s18:one'), slice = c('s18:slice')
  const shot = cut(f, [[s12, 'dolly'], [s13, 'plan'], [s14, 'cheap'], [s15, 'far'], [s16, 'queue'], [s17, 'arrive'], [s18, 'slice']])
  const fullPile: FoodKind[] = ['bread', 'rice', 'potato', 'pasta', 'bread', 'potato', 'rice', 'fries', 'salad']

  if (shot === 'dolly') {
    // # the camera dollies down the whole line, from the bread to the steak glowing at the very end
    const x = lerp(560, 2860, easeInOut(span(f, where, end + 8)))
    const z = lerp(1, 1.18, easeInOut(span(f, end, end + 30)))
    return <g><Shot cam={{ x, y: 1000 - (z - 1) * 300, z }} ww={WW}><LongLine id="sbl" f={f} /></Shot>
      <Pill f={f} at={end} text="THE VERY END" color="#FFFFFF" bg="#C8384A" /><Grade id="sbl" tint="#FFB06A" tintO={0.12} /></g>
  }
  if (shot === 'plan') {
    // # the manager taps the floor plan on her cork board: the layout trick
    const at = HERO(760, FLOOR, 1.2)
    const pose = act(f, [[s13, 'idle', 'smug'], [s13 + 6, 'point', 'smug']])
    return <g><Office id="sbl-o" board={<FloorPlan f={f} at={layout} />} /><Cast who="owner" pose={pose} at={at} f={f} flip seed={7} />
      <Soft id="sbl-o-fg" blur={12}><rect x={-60} y={1660} width={600} height={400} rx={30} fill="#9A5A2E" /></Soft>
      <Pill f={f} at={layout} text="THE LAYOUT TRICK" color="#FFFFFF" bg="#2F8A6A" /><Grade id="sbl-o" tint="#FFD27A" tintO={0.1} /></g>
  }
  if (shot === 'cheap') {
    // # close on the first trays: each lights up as it is named (cheap, filling, right at the start)
    const lit = [bread, rice, pasta, potatoes]
    const kinds: FoodKind[] = ['bread', 'rice', 'pasta', 'potato']
    return (
      <Pass id="sbl-c" top={1120}>
        {kinds.map((k, i) => {
          const x = 150 + (i % 2) * 520 + 130, y = i < 2 ? 820 : 1180, o = on(f, lit[i], 6)
          return <g key={k}>
            <rect x={x - 230} y={y - 30} width={460} height={60} rx={10} fill="#C9D3DE" />
            <g opacity={0.55 + 0.45 * o} transform={`translate(${x} ${y - 10}) scale(${2 + 0.15 * o})`}><Food kind={k} x={-40} y={0} /><Food kind={k} x={40} y={4} /><Food kind={k} x={0} y={-22} /></g>
            <LightPool id={`sbl-c${i}`} x={x} y={y - 60} rx={260} ry={120} color="#FFF4D0" o={0.5 * o} />
          </g>
        })}
        <Pill f={f} at={cheap} text="CHEAP + FILLING" />
        <Tag f={f} at={start} x={820} y={480} text="START" s={1.3} />
        <Grade id="sbl-c" tint="#FFCF80" tintO={0.12} />
      </Pass>
    )
  }
  if (shot === 'far') {
    // # the far end: warm red velvet, gold spotlights — the steak, the shrimp, the expensive meat, each lit in turn
    // # owner 2026-12-01: real-looking dishes — steak + shrimp cocktail on the back shelf,
    // # and for "the expensive meat" a whole lobster + king crab legs on the front counter (luxfood.tsx)
    const lux: { at: number; x: number; y: number; w: number; el: (s: number) => React.ReactNode }[] = [
      { at: steak, x: 290, y: 760, w: 300, el: (s) => <LuxSteak id="lx-st" x={0} y={0} s={s} /> },
      { at: shrimp, x: 800, y: 760, w: 280, el: (s) => <LuxShrimp id="lx-sh" x={0} y={0} s={s} /> },
      { at: meat - 9, x: 325, y: 1120, w: 300, el: (s) => <LuxLobster id="lx-lb" x={0} y={0} s={s * 0.8} /> },
      { at: meat, x: 815, y: 1120, w: 280, el: (s) => <LuxKingCrab id="lx-kc" x={0} y={0} s={s * 0.92} /> },
    ]
    return (
      <g>
        <Wall id="sbl-f" top="#7A1426" bottom="#D8455A" stripe="#FFFFFF" />
        {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${k * 200 - 20} 0 Q${k * 200 + 80} 600 ${k * 200 - 20} 1330`} stroke="#5A0E1C" strokeWidth={40} fill="none" opacity={0.35} />)}
        {/* # back shelf (gold, on brass brackets) for the steak + shrimp */}
        <rect x={40} y={760} width={SW - 80} height={34} rx={6} fill="#F4C15A" /><rect x={40} y={794} width={SW - 80} height={12} fill="#B8862E" />
        {[120, 540, 960].map((bx) => <path key={bx} d={`M${bx - 20} 806 L${bx + 20} 806 L${bx} 860 Z`} fill="#C8902A" />)}
        <rect x={0} y={1120} width={SW} height={50} fill="#F4C15A" /><rect x={0} y={1170} width={SW} height={SH - 1170} fill="#8A2030" />
        {lux.map(({ at, x, y, w, el }, i) => {
          const o = on(f, at, 8), pop = 1 + 0.06 * Math.sin(Math.PI * clamp01(span(f, at, at + 10)))
          return <g key={i}>
            <Cone id={`sbl-f${i}`} x={x} y0={0} y1={y + 10} w0={70} w1={w + 120} color="#FFE7A0" o={0.45 * o} />
            <ellipse cx={x} cy={y + 4} rx={w * 0.6} ry={22} fill="#FFF0C0" opacity={0.55 * o} />
            <g opacity={0.4 + 0.6 * o} transform={`translate(${x} ${y})`}>{el(1.05 * pop)}</g>
          </g>
        })}
        {/* # carpet diamonds + gold velvet-rope posts in front of the line (stills gate 2026-11-20: frame was near-empty) */}
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, c2) => <path key={`${r}-${c2}`} d={`M${c2 * 170 + (r % 2) * 85} ${1260 + r * 90} l40 -30 l40 30 l-40 30 z`} fill="#A83040" opacity={0.7} />))}
        {[120, 420, 700, 980].map((x) => <g key={x}><rect x={x - 10} y={1240} width={20} height={200} fill="#E8B04A" /><ellipse cx={x} cy={1440} rx={46} ry={14} fill="#C8902A" /><circle cx={x} cy={1236} r={18} fill="#F4C15A" /></g>)}
        {[[120, 420], [420, 700], [700, 980]].map(([a, b]) => <path key={a} d={`M${a} 1260 Q${(a + b) / 2} 1330 ${b} 1260`} stroke="#B01E3A" strokeWidth={16} fill="none" />)}
        {[22, 1058].map((x) => <g key={x}><path d={`M${x} 0 L${x} 1100`} stroke="#F4C15A" strokeWidth={10} /><circle cx={x} cy={700} r={26} fill="#F4C15A" /><path d={`M${x - 20} 720 L${x - 30} 820 L${x + 30} 820 L${x + 20} 720 Z`} fill="#E8B04A" /></g>)}
        <Pill f={f} at={far} text="THE FAR END" color="#5A1420" bg="#FFD36B" />
        <Soft id="sbl-f-fg" blur={12}><rect x={-40} y={1720} width={1160} height={300} rx={40} fill="#5A0E1C" /></Soft>
        <Grade id="sbl-f" tint="#FF7A4A" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'queue') {
    // # tracking shot: you walk the line in order with everyone else, plates in hand
    const w = walking(f, s16, s17 + 4, 360, 1900, 'smiling')
    const people: [string, number, number][] = [['guest', 340, 11], ['hero', 0, 3], ['guest2', -320, 5], ['buyer', -640, 9]]
    const camX = w.x + 120
    return (
      <g>
        <Shot cam={{ x: camX, y: 1000, z: 1 }} ww={WW}>
          <LongLine id="sbl-q" f={f} />
          {people.map(([who, dx, seed]) => {
            const at = HERO(w.x + dx, FLOOR, who === 'hero' ? HERO_S : 1.18)
            const pose = w.pose ? { ...w.pose, r: getPose('hold').r, expression: (who === 'hero' ? 'smiling' : 'neutral') as 'smiling' } : getPose('hold')
            const hp = handOf(pose, at)
            return <g key={who}><Cast who={who} pose={pose} at={at} f={f + seed * 3} seed={seed} />
              <Pile x={hp.x} y={hp.y} items={fullPile} n={who === 'hero' ? 3 + clamp01((f - s16) / 90) * 4 : 4} s={0.8} /></g>
          })}
        </Shot>
        <Pill f={f} at={everyone} text="LIKE EVERYONE DOES" />
        <Grade id="sbl-q" tint="#FFB04A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'arrive') {
    // # you finally reach the steak — and look down at a plate that's already full
    const at = HERO(2560, FLOOR, HERO_S)
    const pose = act(f, [[s17, 'hold', 'smiling'], [full - 6, { ...getPose('hold'), head: 14 }, 'worried']])
    const hp = handOf(pose, at)
    const cam = camAt(f, [[s17, 2740, 1000, 1], [full - 4, hp.x + 120, hp.y + 260, 1.18]], 30)
    return <g><Shot cam={cam} ww={WW}><LongLine id="sbl-a" f={f} /><Cast who="hero" pose={pose} at={at} f={f} />
      <Pile x={hp.x} y={hp.y} items={fullPile} n={9} s={0.85} /></Shot>
      <Pill f={f} at={full} text="PLATE: ALREADY FULL" color="#FFFFFF" bg="#C8384A" /><Grade id="sbl-a" tint="#FF9A5A" tintO={0.12} /></g>
  }
  // # 'slice': hands-only — tongs set ONE small slice of steak on top of the mountain
  const t = easeOut(span(f, one, one + 14))
  return (
    <g>
      <HandsPlate id="sbl-s" f={f} items={fullPile} n={8} />
      <SteakSlice x={lerp(820, 560, t)} y={lerp(260, 420, t)} s={1.9} /> {/* # owner 2026-12-01: a real, visible steak slice */}
      <g transform={`translate(${lerp(900, 640, t)} ${lerp(140, 320, t)}) rotate(30)`}><rect x={-8} y={-300} width={16} height={300} rx={6} fill="#C9D3DE" /><rect x={14} y={-290} width={16} height={290} rx={6} fill="#AEB9C6" /></g>
      <Pill f={f} at={slice} text="ONE SMALL SLICE" color="#FFFFFF" bg="#C8384A" />
      <Grade id="sbl-s" tint="#FFB04A" tintO={0.12} />
    </g>
  )
}

// ============================================================ part 5: the soda (s19–s21)
const TABLE_TOP = 1330
const WindowRoom: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Wall id={id} top="#FF9E7A" bottom="#FFD9B0" stripe="#FFFFFF" />
    {/* # big window: sunny street, rays across the table */}
    <rect x={430} y={260} width={600} height={760} rx={14} fill="#7A3A22" /><rect x={450} y={280} width={560} height={720} fill="#BDE8FF" />
    <rect x={450} y={760} width={560} height={240} fill="#9FD48A" /><circle cx={880} cy={420} r={70} fill="#FFF1B0" />
    <rect x={720} y={280} width={16} height={720} fill="#7A3A22" /><rect x={450} y={630} width={560} height={14} fill="#7A3A22" />
    <Rays id={id} x={420} y={300} angle={-30} n={5} color="#FFF4D0" o={0.22} />
    <Wainscot y={1120} wood="#B5503A" trim="#FFD9A0" />
    <Tiles a="#FFF0DC" b="#F2CFA8" />
  </g>
)
const SbSoda: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), thirsty = c('s19:thirsty'), grab = c('s19:grab'), soda = c('s19:soda')
  const s20 = c('s20'), p12 = c('s20:12'), pay = c('s20:pay'), d2 = c('s20:2'), s21 = c('s21'), sixteen = c('s21:sixteen'), costW = c('s21:cost')
  const shot = cut(f, [[s19, 'sit'], [grab, 'fountain'], [s20, 'cost'], [pay, 'price'], [s21, 'cups']])
  if (shot === 'sit') {
    // # you sit down at the window table with your plate; your mouth is dry
    const seat = seatAt(430, TABLE_TOP)
    const pose = act(f, [[s19, POSE_X.sitBiteDown, 'smiling'], [thirsty, { ...getPose('sit'), head: -4 }, 'worried']])
    const hp = handOf(POSE_X.sitBiteDown, seat)
    return <g><WindowRoom id="sbs-w" /><Chair x={430} top={TABLE_TOP} /><Cast who="hero" pose={pose} at={seat} f={f} shadow={false} />
      <DinerTable x={500} top={TABLE_TOP} w={680} cloth="#2FA38A" />
      <Pile x={hp.x + 60} y={TABLE_TOP + 4} items={['bread', 'rice', 'potato', 'pasta', 'bread']} n={5} s={0.95} />
      <Soft id="sbs-w-fg" blur={12}><Palm x={1040} y={2000} s={1.6} /></Soft><Grade id="sbs-w" tint="#FFB070" tintO={0.12} /></g>
  }
  if (shot === 'fountain') {
    // # at the soda fountain: the cup fills under the nozzle
    const at = HERO(380, FLOOR, HERO_S)
    const pose = act(f, [[grab - 4, 'idle', 'smiling'], [grab + 4, 'offer', 'smiling']])
    const hp = handOf(pose, at)
    const fill = easeInOut(span(f, soda, soda + 30))
    return (
      <g>
        <Wall id="sbs-f" top="#A98CFF" bottom="#E2D8FF" stripe="#FFFFFF" />
        <rect x={560} y={500} width={480} height={hp.y - 480} rx={20} fill="#2B2F45" /><rect x={590} y={530} width={420} height={260} rx={14} fill="#E5484D" />
        <text x={800} y={690} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 110px "Bebas Neue"', letterSpacing: 6 }}>SODA</text>
        {[660, 800, 940].map((x) => <rect key={x} x={x - 20} y={810} width={40} height={60} rx={8} fill="#C9D3DE" />)}
        <rect x={0} y={hp.y + 40} width={SW} height={30} fill="#D7E6EE" /><rect x={0} y={hp.y + 70} width={SW} height={SH} fill="#6A4AD8" />
        <Tiles a="#F1ECFF" b="#DCD2FF" y={FLOOR - 60} />
        <Cast who="hero" pose={pose} at={at} f={f} />
        {f >= soda && <rect x={hp.x - 6} y={870} width={12} height={hp.y - 900} fill="#5A2010" opacity={1 - on(f, soda + 30, 6)} />}
        <g transform={`translate(${hp.x} ${hp.y + 40})`}><Cup x={0} y={0} s={0.9} /><rect x={-26} y={-100 * fill} width={52} height={100 * fill - 4} fill="#5A2010" opacity={0.5} /></g>
        <Grade id="sbs-f" tint="#C8A0FF" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'cost') {
    // # hands-free close-up behind the counter: what the cup really costs them
    return <Pass id="sbs-c"><g transform="translate(540 1180) scale(2.6)"><Cup x={0} y={0} /></g>
      <g transform="translate(220 1180)"><rect x={-110} y={-200} width={220} height={200} rx={10} fill="#C98A4A" /><text y={-90} textAnchor="middle" fill="#FFF3DC" style={{ font: '800 34px "Inter"' }}>SYRUP</text></g>
      {[[840, 1150], [900, 1170], [870, 1120]].map(([x, y], k) => <rect key={k} x={x} y={y} width={46} height={46} rx={10} fill="#E6F6FF" opacity={0.9} />)}
      <Tag f={f} at={p12} x={560} y={740} text="12¢" s={1.6} /><Grade id="sbs-c" tint="#FFCF80" tintO={0.1} /></Pass>
  }
  if (shot === 'price') {
    // # the price board says $2 — your hand drops two dollars on the counter
    const t = easeOut(span(f, d2 - 4, d2 + 10))
    return (
      <g>
        <Wall id="sbs-p" top="#FFC94D" bottom="#FFEBB0" stripe="#FFFFFF" />
        <g transform="translate(440 520)"><rect x={-380} y={-200} width={760} height={400} rx={24} fill="#3E3226" stroke="#C98A4A" strokeWidth={14} />
          <text y={-60} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 90px "Bebas Neue"', letterSpacing: 6 }}>DRINKS</text>
          <g transform="translate(-200 70)"><Cup x={0} y={60} s={0.9} /></g>
          <text x={120} y={120} textAnchor="middle" fill="#FFD36B" style={{ font: '400 180px "Bebas Neue"' }}>$2</text></g>
        <rect x={0} y={1180} width={SW} height={40} fill="#E9B871" /><rect x={0} y={1220} width={SW} height={SH} fill="#A85A32" />
        <Money x={430} y={lerp(800, 1170, t)} s={1.6} r={-8} label="1" /><Money x={650} y={lerp(700, 1160, easeOut(span(f, d2, d2 + 12)))} s={1.6} r={6} label="1" />
        <BigHand x={640} y={lerp(760, 980, t)} rot={-150} s={1.1} />
        <Grade id="sbs-p" tint="#FFB04A" tintO={0.1} />
      </g>
    )
  }
  // # 'cups': one 12¢ cup — then sixteen of them line up for the price of yours
  return (
    <g>
      <Wall id="sbs-x" top="#7AD7F0" bottom="#E4F8FF" stripe="#FFFFFF" h={SH} />
      <LightPool id="sbs-x" x={540} y={860} rx={560} ry={560} color="#FFFFFF" o={0.5} />
      <rect x={0} y={1300} width={SW} height={SH} fill="#2B8FE0" /><rect x={0} y={1300} width={SW} height={16} fill="#7FD0FF" />
      {Array.from({ length: 16 }, (_, k) => <g key={k} opacity={on(f, sixteen + k * 2, 5)}><Cup x={190 + (k % 4) * 230} y={560 + Math.floor(k / 4) * 190} s={0.85} /></g>)}
      <Money x={540} y={1180} s={2.2} label="2" />
      <Tag f={f} at={costW} x={300} y={1120} text="12¢ EACH" s={1.1} />
      <Pill f={f} at={sixteen} text="16× WHAT IT COST" color="#FFFFFF" bg="#E5484D" />
      <Grade id="sbs-x" tint="#7AD7F0" tintO={0.1} vig={0.4} />
    </g>
  )
}

export const STORYBUFFET2_A = [
  makePiece('sb-costs', 'Story Short costs: the manager smiles in her sunny mint back office ("no accident"), close-ups at the kitchen pass — a scoop of potatoes tagged 30¢, the steak slides in tagged $2.25 — then a brass balance levels only after seven potato scoops (7× THE COST)', {
    canvas: 'tall', mood: 'light', Component: SbCosts,
    beats: [...beat('s10', ['', 'scoop', '30']), ...beat('s11', ['', '25', 'seven'])],
    scenes: [
      { at: 's10', name: "manager's back office", drawn: ['window with blinds and sun rays', 'cork board', 'desk with lamp and calculator', 'filing cabinet and plant', 'manager'] },
      { at: 's10:scoop', name: 'kitchen pass', drawn: ['steel counter under a lamp', 'blurred teal tiles', 'scoop of potatoes', 'steak on a plate', 'price tags'] },
      { at: 's11:seven', name: 'the balance', drawn: ['brass balance scale', 'steak on one pan', 'potato scoops piling on the other', 'wooden floor'] },
    ],
    sfx: [['s10:scoop', 'softpop', 0.3], ['s10:30', 'ding', 0.3], ['s11:25', 'ding', 0.3], ['s11:seven', 'tick', 0.3]] }),
  makePiece('sb-layout', 'Story Short layout trick: the camera dollies down the whole buffet line from START HERE to the steak glowing at the very end, the manager taps her floor plan, the cheap trays light up one by one (bread, rice, pasta, potatoes), the luxury far end lights steak, shrimp and meat in red velvet, a tracking shot as you walk the line with everyone, you reach the steak with a full plate, and tongs add ONE SMALL SLICE', {
    canvas: 'tall', mood: 'light', Component: SbLayout,
    beats: [...beat('s12', ['', 'where', 'end']), ...beat('s13', ['', 'layout']), ...beat('s14', ['', 'cheap', 'start', 'bread', 'rice', 'pasta', 'potatoes']),
      ...beat('s15', ['', 'steak', 'shrimp', 'meat', 'far']), ...beat('s16', ['', 'everyone']), ...beat('s17', ['', 'reach', 'full']), ...beat('s18', ['', 'one', 'slice'])],
    scenes: [
      { at: 's12', name: 'the long buffet line', drawn: ['long steam counter with ten trays', 'START HERE sign', 'CARVING STATION sign', 'pendant lamps', 'wall going from yellow to red'] },
      { at: 's13', name: 'floor plan on the cork board', drawn: ['cork board with the floor plan', 'your path drawn on it', 'manager pointing', 'window blinds'] },
      { at: 's14', name: 'the first trays', drawn: ['four trays of bread, rice, pasta and potatoes', 'steel counter', 'lamp light', 'START tag'] },
      { at: 's15', name: 'the far end', drawn: ['red velvet drapes', 'gold counter', 'spotlit steak, shrimp and meat'] },
      { at: 's16', name: 'walking the line', drawn: ['four diners walking with plates', 'the long counter', 'pendant lamps', 'tiled floor'] },
      { at: 's18', name: 'your plate up close', drawn: ['your two hands', 'overflowing plate', 'tongs', 'one small steak slice'] },
    ],
    sfx: [['s12:where', 'whoosh', 0.3], ['s12:end', 'ding', 0.3], ['s13:layout', 'click', 0.3], ['s14:bread', 'softpop', 0.25], ['s14:rice', 'softpop', 0.25], ['s14:pasta', 'softpop', 0.25], ['s14:potatoes', 'softpop', 0.25],
      ['s15:steak', 'chime', 0.25], ['s15:shrimp', 'chime', 0.25], ['s15:meat', 'chime', 0.25], ['s17:full', 'thud', 0.3], ['s18:one', 'pop', 0.3]] }),
  makePiece('sb-soda', 'Story Short soda: you sit at a sunny window table and get thirsty, fill a cup at a purple soda fountain, a close-up behind the counter tags the cup 12¢, the drinks board says $2 as your hand drops two dollars, then sixteen cups line up for the price of yours (16× WHAT IT COST)', {
    canvas: 'tall', mood: 'light', Component: SbSoda,
    beats: [...beat('s19', ['', 'thirsty', 'grab', 'soda']), ...beat('s20', ['', '12', 'pay', '2']), ...beat('s21', ['', 'sixteen', 'cost'])],
    scenes: [
      { at: 's19', name: 'window table', drawn: ['big sunny window', 'table with a teal cloth', 'chair', 'plate of food', 'potted palm'] },
      { at: 's19:grab', name: 'soda fountain', drawn: ['soda machine with nozzles', 'purple wall', 'counter', 'cup filling'] },
      { at: 's20', name: 'behind the drinks counter', drawn: ['steel counter', 'cup', 'syrup box', 'ice cubes', '12¢ tag'] },
      { at: 's20:pay', name: 'drinks price board', drawn: ['chalk price board', 'two dollar bills', 'your hand', 'wooden counter'] },
      { at: 's21', name: 'sixteen cups', drawn: ['sixteen soda cups', 'two dollar bill', 'blue counter'] },
    ],
    sfx: [['s19:grab', 'click', 0.3], ['s19:soda', 'swish', 0.3], ['s20:12', 'ding', 0.3], ['s20:2', 'cash', 0.35], ['s21:sixteen', 'tick', 0.3]] }),
]
