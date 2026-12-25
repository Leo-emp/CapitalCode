// ============================================================
// POST — "Why the buffet manager smiles when you walk in" (spin-off of the
// story Short 20261119-0335, the one the owner liked: acting in real places).
// Scenes are composed for the post from that video's own art: the sunny
// yellow buffet line with its teal steam counter (LineSet), the polished
// buffet food (bfood / luxfood), its wall, wainscot, tiles and pendants;
// the usual hero as "you" and the video's owner as the manager.
// Story: you paid $20 to eat it all → cheap food first, steak last → the $2
// soda that costs them $0.12 → one cook feeds 200 an hour → twist: only 1 in
// 20 eats at a loss → takeaway: start at the far end of the line.
// ============================================================
import React from 'react'
import { getPose } from '../rig/pose'
import { act, Cast, Grade, handOf, LightPool, Plate, Steam, type At, type FoodKind } from '../diorama/story/kit'
import { LineSet, Wall, Wainscot, Tiles, Pendant, Palm, Money } from '../diorama/storybuffet/storybuffet'
import { Food } from '../diorama/storybuffet/bfood'
import { LuxSteak, LuxLobster } from '../diorama/storybuffet/luxfood'
import { makePost } from './registry'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const F = 200
const pose = (p: string, face: string) => act(F, [[0, p, face as never]])
const INK = '#2A1A10'
// # the buffet's own colours: sunny yellow, teal counter, coral
const SUN = '#FFC94D', TEALC = '#1FA38A', CORAL = '#E8735A'
// # cast stand in front of the counter, low in the frame, so the headline never covers a face
const FEET = 1830

// # a plate held in the hands of a pose (food piled on it, newest on top)
const HeldPlate: React.FC<{ p: string; at: At; items: FoodKind[]; s?: number }> = ({ p, at, items, s = 1.15 }) => {
  const h = handOf(getPose(p), at)
  return (
    <g>
      <Plate x={h.x + 10} y={h.y - 6} s={s} />
      {items.map((k, i) => <Food key={i} kind={k} x={h.x + 10 + ((i % 3) - 1) * 34 * s} y={h.y - 16 - Math.floor(i / 3) * 34 * s - (i % 2) * 8} s={0.8 * s} />)}
    </g>
  )
}

// # 1 · hook: you slap down your twenty with an empty plate, ready to win; the manager just smiles
const SceneHook: React.FC = () => (
  <g>
    <LineSet id="b1" f={F} />
    <Money x={250} y={1470} s={1.6} r={-12} />
    <Cast who="hero" pose={pose('offer', 'smug')} at={P(440, FEET, 1.25)} f={F} />
    <HeldPlate p="offer" at={P(440, FEET, 1.25)} items={[]} />
    <Cast who="owner" pose={pose('armsCrossed', 'smiling')} at={P(850, FEET, 1.2)} f={F} />
    <Grade id="b1-g" tint="#FFE2A8" tintO={0.06} vig={0.38} />
  </g>
)
// # 2 · the line: bread, rice, potatoes up front — your plate is already full; the steak sign points far down the line
const SceneLine: React.FC = () => (
  <g>
    <LineSet id="b2" f={F} steamAt={0} />
    <g transform="translate(910 1440)">
      <rect x={-130} y={-40} width={260} height={80} rx={14} fill={INK} stroke="#C98A4A" strokeWidth={6} />
      <SteakSign />
    </g>
    <Cast who="hero" pose={pose('offer', 'smiling')} at={P(430, FEET, 1.25)} f={F} />
    <HeldPlate p="offer" at={P(430, FEET, 1.25)} items={['bread', 'rice', 'potato', 'pasta', 'fries', 'bread', 'potato']} />
    <Grade id="b2-g" tint="#FFE2A8" tintO={0.06} vig={0.38} />
  </g>
)
const SteakSign: React.FC = () => (
  <g><Food kind="steak" x={-60} y={6} s={0.7} />
    <path d="M10 0 H90 M66 -22 L94 0 L66 22" stroke="#FFF3DC" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>
)
// # 3 · the drink: at the soda fountain you fill a cup; the price board says $2, what the cup cost them is a tiny tag
const Fountain: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-190} y={-520} width={380} height={520} rx={20} fill="#D8DEE6" stroke={INK} strokeWidth={7} />
    <rect x={-170} y={-500} width={340} height={200} rx={12} fill={CORAL} stroke={INK} strokeWidth={5} />
    {[-110, 0, 110].map((dx, k) => <g key={dx}>
      <circle cx={dx} cy={-400} r={42} fill={['#E8483A', '#3AA0E0', '#F2B83A'][k]} stroke="#FFFFFF" strokeWidth={6} />
      <rect x={dx - 16} y={-290} width={32} height={60} rx={6} fill="#8A929E" stroke={INK} strokeWidth={4} />
      <rect x={dx - 40} y={-220} width={80} height={14} rx={4} fill="#5A616B" /></g>)}
    <rect x={-190} y={-90} width={380} height={90} fill="#A8B2BE" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-170 + k * 40} y={-80} width={20} height={70} fill="#8A929E" />)}
  </g>
)
const SceneSoda: React.FC = () => (
  <g>
    <Wall id="b3" top="#FF9A7A" bottom="#FFD3B8" paper="dot" />
    <Wainscot y={1200} wood="#B8603A" />
    <Tiles a="#FFF4DE" b="#F3D7AC" />
    <Palm x={110} y={1330} s={1.0} />
    <Fountain x={780} y={1560} />
    <Cast who="hero" pose={pose('offer', 'smiling')} at={P(430, FEET, 1.2)} f={F} />
    <SodaCup at={handOf(getPose('offer'), P(430, FEET, 1.2))} />
    <g transform="translate(780 1515)"><rect x={-120} y={-40} width={240} height={80} rx={12} fill={INK} stroke="#C98A4A" strokeWidth={6} />
      <text y={22} textAnchor="middle" fill={SUN} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 2 }}>$2 A CUP</text></g>
    <CostTag at={handOf(getPose('offer'), P(430, FEET, 1.2))} />
    <Grade id="b3-g" tint="#FFD3B8" tintO={0.06} vig={0.4} />
  </g>
)
// # a soda cup with straw, gripped in the hand (the hand point sits on the cup's side)
const SodaCup: React.FC<{ at: { x: number; y: number } }> = ({ at }) => (
  <g transform={`translate(${at.x + 18} ${at.y - 40})`}>
    <path d="M-38 -70 L38 -70 L30 60 L-30 60 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-36 -40 L36 -40 L33 0 L-33 0 Z" fill="#E8483A" />
    <rect x={-42} y={-80} width={84} height={14} rx={5} fill="#E4EAF2" stroke={INK} strokeWidth={4} />
    <path d="M8 -80 L22 -140" stroke="#3AA0E0" strokeWidth={9} strokeLinecap="round" />
  </g>
)
// # the little tag on a string under your cup: what that cup really cost the buffet
const CostTag: React.FC<{ at: { x: number; y: number } }> = ({ at }) => (
  <g transform={`translate(${at.x + 18} ${at.y + 20})`}>
    <path d="M0 0 L-10 80" stroke={INK} strokeWidth={3} />
    <g transform="translate(-10 120) rotate(-6)"><rect x={-100} y={-40} width={200} height={80} rx={10} fill="#FFF6D6" stroke={INK} strokeWidth={5} />
      <text y={-6} textAnchor="middle" fill={INK} style={{ font: '700 24px "Inter"' }}>IT COST THEM</text>
      <text y={28} textAnchor="middle" fill={CORAL} style={{ font: '400 40px "Bebas Neue"' }}>$0.12</text></g>
  </g>
)
// # 4 · the kitchen: one calm cook beside a steel line of huge trays — enough for 200 people an hour
const SceneKitchen: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#DCE4EA" />
    {Array.from({ length: 16 }, (_, r) => Array.from({ length: 10 }, (_, k) => <rect key={`${r}-${k}`} x={k * 110 + (r % 2) * 55 - 30} y={r * 86} width={104} height={80} rx={6} fill="#F2F6F9" />))}
    <rect x={0} y={1340} width={1080} height={580} fill="#B8C2CC" />
    {Array.from({ length: 6 }, (_, r) => <rect key={r} x={0} y={1380 + r * 90} width={1080} height={4} fill="#9AA6B2" />)}
    {/* # a steel hood, two shelves of stacked trays, the pass with heat lamps */}
    <path d="M60 820 L1020 820 L940 960 L140 960 Z" fill="#A8B2BE" stroke={INK} strokeWidth={6} />
    {[[200, 1120], [880, 1120]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{[0, 1, 2, 3].map((k) => <rect key={k} x={-120} y={-k * 26} width={240} height={20} rx={4} fill="#C9D3DE" stroke={INK} strokeWidth={3} />)}</g>)}
    {[300, 540, 780].map((x) => <g key={x}><rect x={x - 6} y={960} width={12} height={110} fill="#5A616B" /><path d={`M${x - 60} 1070 L${x + 60} 1070 L${x + 40} 1110 L${x - 40} 1110 Z`} fill="#E8483A" stroke={INK} strokeWidth={4} />
      <rect x={x - 70} y={1110} width={140} height={160} fill="#FF8A4A" opacity={0.18} /></g>)}
    <rect x={40} y={1290} width={1000} height={36} fill="#E4EAF2" stroke={INK} strokeWidth={6} />
    {(['chicken', 'pasta', 'rice', 'potato', 'fries', 'salad'] as FoodKind[]).map((k, i) => <g key={i} transform={`translate(${130 + i * 165} 1270)`}>
      <rect x={-74} y={-30} width={148} height={34} rx={6} fill="#A8B2BE" stroke={INK} strokeWidth={4} />
      {[-40, 0, 40].map((dx) => <Food key={dx} kind={k} x={dx} y={-30 - (dx === 0 ? 14 : 0)} s={0.75} />)}</g>)}
    <Steam f={F} at={0} x={300} y={1180} /><Steam f={F} at={6} x={620} y={1180} />
    <Cast who="rtBarista" pose={pose('present', 'smiling')} at={P(560, FEET, 1.2)} f={F} />
    <Grade id="b4-g" tint="#E8F4FF" tintO={0.05} vig={0.38} />
  </g>
)
// # 5 · trick 4, no waiters: the waiter stand is empty; you and another diner carry your own full plates from the self-serve counter
const WaiterStand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={250} rx={110} ry={20} fill="#000" opacity={0.15} />
    <path d="M-80 0 L80 0 L64 250 L-64 250 Z" fill="#8A4A24" stroke={INK} strokeWidth={5} />
    <rect x={-96} y={-22} width={192} height={26} rx={6} fill="#C27A3E" stroke={INK} strokeWidth={5} />
    {/* # the order pad and bell, untouched */}
    <rect x={-60} y={-46} width={56} height={26} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    <path d="M30 -22 a26 26 0 0 1 52 0 Z" fill="#E9B871" stroke={INK} strokeWidth={4} /><circle cx={56} cy={-52} r={6} fill="#E9B871" stroke={INK} strokeWidth={3} />
    <g transform="translate(0 110) rotate(-4)"><rect x={-78} y={-36} width={156} height={72} rx={8} fill="#FFFFFF" stroke={CORAL} strokeWidth={5} />
      <text y={-2} textAnchor="middle" fill={CORAL} style={{ font: '400 32px "Bebas Neue"', letterSpacing: 2 }}>NO WAITERS</text>
      <text y={24} textAnchor="middle" fill={INK} style={{ font: '700 17px "Inter"' }}>serve yourself →</text></g>
  </g>
)
const SceneServe: React.FC = () => (
  <g>
    <Wall id="b7" top="#FFB86B" bottom="#FFE7B8" paper="leaf" />
    <Wainscot y={1220} wood="#C27A3E" />
    <Tiles a="#FFF4DE" b="#F3D7AC" />
    {[200, 540, 880].map((x) => <Pendant key={x} id="b7" x={x} y={420} to={1560} spread={420} color="#FFD27A" />)}
    {/* # the self-serve counter behind, trays full */}
    <rect x={560} y={1200} width={520} height={30} fill="#D7E6EE" />
    <rect x={560} y={1230} width={520} height={190} fill={TEALC} stroke={INK} strokeWidth={4} />
    {(['chicken', 'pasta', 'rice', 'salad'] as FoodKind[]).map((k, i) => <g key={k}><rect x={590 + i * 120} y={1176} width={100} height={30} rx={6} fill="#B8C4CC" stroke={INK} strokeWidth={3} /><Food kind={k} x={640 + i * 120} y={1186} s={0.7} /></g>)}
    <WaiterStand x={125} y={1460} />
    <Cast who="pubB" pose={pose('carry', 'smiling')} at={P(890, FEET, 1.05)} f={F} />
    <HeldPlate p="carry" at={P(890, FEET, 1.05)} items={['chicken', 'rice', 'salad']} s={1.0} />
    <Cast who="hero" pose={pose('offer', 'smiling')} at={P(360, FEET, 1.2)} f={F} />
    <HeldPlate p="offer" at={P(360, FEET, 1.2)} items={['pasta', 'chicken', 'potato', 'salad']} />
    <Grade id="b7-g" tint="#FFE2A8" tintO={0.06} vig={0.4} />
  </g>
)

// # 6 · trick 5, buying in bulk: the storeroom — steel shelves stacked to the top with cases and sacks, the owner pleased beside them
const Crate: React.FC<{ x: number; y: number; w?: number; h?: number; label: string; kind: FoodKind; c?: string }> = ({ x, y, w = 150, h = 110, label, kind, c = '#D9A66A' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={c} stroke={INK} strokeWidth={4} />
    <path d={`M${-w / 2} ${-h + 22} H${w / 2}`} stroke="#A8743E" strokeWidth={4} />
    <rect x={-w / 2 + 14} y={-h + 34} width={w - 28} height={34} rx={4} fill="#FFF7E8" stroke="#A8743E" strokeWidth={2} />
    <text y={-h + 59} textAnchor="middle" fill={INK} style={{ font: '400 26px "Bebas Neue"', letterSpacing: 2 }}>{label}</text>
    <Food kind={kind} x={0} y={-4} s={0.38} />
  </g>
)
const Sack: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-70 0 Q-84 -80 -54 -140 L-40 -160 Q0 -150 40 -160 L54 -140 Q84 -80 70 0 Z" fill="#E8D6B0" stroke={INK} strokeWidth={4} />
    <path d="M-40 -160 Q0 -176 40 -160" stroke="#A8743E" strokeWidth={6} fill="none" />
    <text y={-62} textAnchor="middle" fill="#8A4A24" style={{ font: '400 34px "Bebas Neue"', letterSpacing: 2 }}>{label}</text>
  </g>
)
const Shelf: React.FC<{ x: number; w: number; rows: number[] }> = ({ x, w, rows }) => (
  <g>
    {[x, x + w].map((px) => <rect key={px} x={px - 8} y={rows[0] - 260} width={16} height={rows[rows.length - 1] - rows[0] + 300} fill="#8A96A0" stroke={INK} strokeWidth={3} />)}
    {rows.map((y) => <rect key={y} x={x} y={y} width={w} height={18} fill="#B8C4CC" stroke={INK} strokeWidth={3} />)}
  </g>
)
const SceneBulk: React.FC = () => (
  <g>
    <Wall id="b8" top="#F2C46A" bottom="#F8E2B0" />
    {/* # back room: plain block wall, a caged work light */}
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${880 + k * 70} H1080`} stroke="#000" strokeWidth={2} opacity={0.06} />)}
    <rect x={0} y={1700} width={1080} height={220} fill="#C9B79A" />
    <Pendant id="b8" x={540} y={420} to={1640} spread={520} color="#FFE6B0" />
    {/* # left shelf: cases of chicken and rolls, stacked to the top */}
    <Shelf x={40} w={500} rows={[1160, 1420, 1680]} />
    {/* # every shelf stacked two cases high */}
    {([[1160, 'CHICKEN', 'chicken', '#D9A66A'], [1420, 'ROLLS', 'bread', '#E2B57A'], [1680, 'FRIES', 'fries', '#E8C27A']] as const).map(([y, label, kind, c], row) =>
      [0, 1, 2].map((k) => [0, 1].map((h) => <Crate key={`${row}${k}${h}`} x={125 + k * 165} y={y - h * 112} label={label} kind={kind} c={c} />)))}
    {/* # right: sacks on a pallet, one more crate tower */}
    <rect x={640} y={1690} width={400} height={30} fill="#A8743E" stroke={INK} strokeWidth={4} />
    {[[720, 1690], [860, 1690], [790, 1560]].map(([x, y], k) => <Sack key={k} x={x} y={y} label={k === 2 ? 'FLOUR' : 'RICE'} />)}
    {[0, 1, 2, 3].map((k) => <Crate key={`r${k}`} x={980} y={1690 - k * 112} w={130} label="PASTA" kind="pasta" c="#E2B57A" />)}
    <Cast who="owner" pose={pose('present', 'smiling')} at={P(600, FEET + 10, 1.15)} f={F} />
    <Grade id="b8-g" tint="#FFE2A8" tintO={0.06} vig={0.42} />
  </g>
)

// # 7 · the twist: the dining room — she had one small plate and left, he mostly drank coffee; your three plates are the rare one
const Table: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 300 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-24} width={w} height={24} rx={6} fill="#C27A3E" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 20} y={0} width={18} height={150} fill="#8A4A24" stroke={INK} strokeWidth={4} /><rect x={w / 2 - 38} y={0} width={18} height={150} fill="#8A4A24" stroke={INK} strokeWidth={4} />
  </g>
)
const SceneRoom: React.FC = () => (
  <g>
    <Wall id="b5" top="#FFB86B" bottom="#FFE0B0" paper="diamond" />
    <Wainscot y={1220} wood="#A85A32" />
    <Tiles a="#FFF4DE" b="#F3D7AC" />
    {[180, 540, 900].map((x) => <Pendant key={x} id="b5" x={x} y={420} to={1600} spread={420} color="#FFD27A" />)}
    {/* # left: one small plate, already leaving */}
    <Table x={210} y={1560} w={260} />
    <Plate x={170} y={1530} s={0.8} /><Food kind="salad" x={170} y={1520} s={0.6} />
    <Cast who="investorF" pose={pose('waveA', 'smiling')} at={P(120, FEET, 1.0)} f={F} />
    {/* # right: just coffee */}
    <Table x={910} y={1560} w={180} />
    <g transform="translate(900 1520)"><rect x={-26} y={-44} width={52} height={50} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M26 -30 q24 0 24 18 t-24 18" stroke={INK} strokeWidth={5} fill="none" /><rect x={-20} y={-38} width={40} height={10} fill="#6A3A1A" /></g>
    <Cast who="buyer" pose={pose('idle', 'smiling')} at={P(1000, FEET, 1.0)} f={F} />
    {/* # centre: you, stuffed, three empty plates stacked */}
    <Table x={660} y={1640} w={220} />
    {[0, 1, 2].map((k) => <Plate key={k} x={660} y={1614 - k * 12} s={0.9} />)}
    <Cast who="hero" pose={pose('hug', 'worried')} at={P(470, FEET, 1.15)} f={F} />
    <Grade id="b5-g" tint="#FFE2A8" tintO={0.06} vig={0.4} />
  </g>
)
// # 8 · takeaway: you start at the far end — the steak and lobster station, your plate gets the good stuff first
const SceneEnd: React.FC = () => (
  <g>
    <Wall id="b6" top="#FFC94D" bottom="#FFE7A6" />
    {[200, 540, 880].map((x) => <Pendant key={x} id="b6" x={x} y={360} to={1220} spread={420} color="#FFD27A" />)}
    <Wainscot y={1180} wood="#C27A3E" />
    <Tiles a="#FFF4DE" b="#F3D7AC" />
    <rect x={0} y={1270} width={1080} height={34} fill="#D7E6EE" />
    <rect x={0} y={1304} width={1080} height={300} fill={TEALC} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={20 + k * 160} y={1330} width={130} height={240} rx={10} fill="#000" opacity={0.1} />)}
    <LuxSteak id="b6-st" x={230} y={1240} s={0.85} />
    <LuxLobster id="b6-lb" x={850} y={1235} s={0.55} />
    <LightPool id="b6-l" x={540} y={1300} rx={520} ry={300} color="#FFE6B0" o={0.25} />
    <Cast who="hero" pose={pose('offer', 'smiling')} at={P(470, FEET, 1.25)} f={F} />
    <HeldPlate p="offer" at={P(470, FEET, 1.25)} items={['steak']} />
    {/* # a small lobster beside the steak on your plate */}
    <LuxLobster id="b6-pl" x={handOf(getPose('offer'), P(470, FEET, 1.25)).x + 50} y={handOf(getPose('offer'), P(470, FEET, 1.25)).y - 22} s={0.13} />
    <Grade id="b6-g" tint="#FFE2A8" tintO={0.06} vig={0.38} />
  </g>
)

export const BUFFET_SMILE = makePost({
  id: 'buffet-smile',
  title: 'Why the buffet manager smiles when you walk in',
  job: '20261119-0335_why-the-buffet-manager-smiles-when-you-walk-in',
  art: 'storybuffet',
  // # the video's sunny buffet: sun-yellow kicker, warm gold hot line, dark brown ink, the counter's teal save pill
  layout: 'top', // # made before the text-in-the-middle rule (r164)
  palette: { kicker: SUN, hot: '#FFD27A', ink: INK, save: TEALC, note: '#8FE8D0' },
  slides: [
    { scene: SceneHook, crop45: 570, kicker: 'ALL-YOU-CAN-EAT BUFFET: $20', head: ['EAT ALL YOU WANT.', 'THEY STILL PROFIT.'], hot: 1,
      // # owner 2026-12-05: slide 1 must say what the post is about (a buffet) and promise more, so people swipe
      note: 'Here are the 5 tricks that make it work.', pill: 'See the 5 tricks →', examples: ['$20', '5'] },
    { scene: SceneLine, crop45: 570, kicker: 'TRICK 1: THE LAYOUT TRICK', head: ['CHEAP FOOD FIRST.', 'STEAK AT THE END.'], hot: 1, note: 'Potatoes cost them $0.30 a scoop. Steak: $2.25.', facts: ['f_potato', 'f_steak'], examples: ['1'] },
    { scene: SceneSoda, crop45: 570, kicker: 'TRICK 2: THE DRINK', head: ['YOU PAY $2.', 'IT COST $0.12.'], hot: 1, note: 'More than 16 times what it cost them.', facts: ['f_sodaprice', 'f_soda'], examples: ['2', '16'] },
    { scene: SceneKitchen, crop45: 570, kicker: 'TRICK 3: THE KITCHEN', head: ['1 COOK MAKES FOOD', 'FOR 200 AN HOUR.'], hot: 1, note: 'A normal restaurant cook serves about 25.', facts: ['f_cook200', 'f_cook25'], examples: ['1', '3'] },
    { scene: SceneServe, crop45: 570, kicker: 'TRICK 4: NO WAITERS', head: ['NO WAITERS.', 'SERVE YOURSELF.'], hot: 1, note: 'You fill and carry your own plates.', examples: ['4'] },
    { scene: SceneBulk, crop45: 570, kicker: 'TRICK 5: THEY BUY IN BULK', head: ['BIGGER ORDERS.', 'CHEAPER FOOD.'], hot: 1, facts: ['f_bulk'], examples: ['5'] },
    { scene: SceneRoom, crop45: 570, kicker: 'THE TWIST: ONLY 1 IN 20 EAT SO MUCH', head: ['THE BUFFET LOSES', 'MONEY ON THEM.'], hot: 1, note: 'The other 19 already pay for their plates.', facts: ['f_1in20'], examples: ['1', '19'] },
    { scene: SceneEnd, crop45: 570, kicker: 'NEXT TIME YOU PAY $20', head: ['FIND THE STEAK', 'AND LOBSTER FIRST.'], hot: 1, note: "That's how you get your money's worth.", examples: ['$20'] },
  ],
  save: 'Save for your next buffet',
  caption: {
    ig: 'You walked in planning to eat so much the buffet loses money on you. The line, the drinks and the kitchen were built for exactly that plan.',
    tiktok: 'Your all-you-can-eat plan was the buffet\'s plan all along.',
    tags: ['#money', '#personalfinance', '#buffet', '#allyoucaneat', '#business', '#moneytips', '#foodie'],
    tiktokTags: ['#moneytok', '#buffet', '#allyoucaneat', '#business'],
  },
})
