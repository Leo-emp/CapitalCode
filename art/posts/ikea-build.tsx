// ============================================================
// POST — "Why IKEA makes you build it yourself" (spin-off of the story Short
// 20261202-0545_why-ikea-makes-you-build-it-yourself). Scenes are composed for
// the post from that video's own warm birch-and-mustard props + sets
// (art/diorama/storyikea) and the usual hero as "you", with every subject in
// the lower part of the frame so the headline never covers it (the video's
// frames, frozen, put key objects under the words — tried and dropped 2026-12-04).
// Story: your Saturday on the floor → one question (why not take the legs off?)
// → flat boxes fill trucks → you do the factory job → twist: builders value it
// 63% more (2012 study) → takeaway: your Saturday has a price too.
// ============================================================
import React from 'react'
import { act, Cast, Grade, LightPool, type At } from '../diorama/story/kit'
import {
  INK, MUST, TEAL, KRAFT, Grad, Room, Plant, Board, Bookcase, FlatBox, ScrewBag, Screw, HexKey, Manual, Clock, Tag,
  Coins, Car50, Table50, Truck, Racks, Heart, StoreBox,
} from '../diorama/storyikea/props'
import { makePost } from './registry'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
// # stills: every pose fully settled (f=200, keys at 0)
const F = 200
const pose = (p: string, face: string) => act(F, [[0, p, face as never]])
const FLOOR = 1400   // # the wall meets the floor here, so the wall shows under the headline and the action sits on the floor

// # 1 · hook: Saturday on your floor — half a bookcase, an open box, the manual, a torn bag of screws, the clock moving on
const SceneFloor: React.FC = () => (
  <g>
    <Room id="p1" floorY={FLOOR} />
    <Clock x={900} y={1110} s={0.7} h={4.5} />
    <FlatBox x={890} y={1480} s={0.62} r={-8} open={1} />
    <Bookcase x={640} y={1560} s={0.55} p={0.3} />
    <Board x={300} y={1520} w={380} h={36} r={-5} /><Board x={760} y={1660} w={300} h={32} r={7} /><Board x={150} y={1630} w={260} h={30} r={-12} />
    <Cast who="hero" pose={pose('scratchHead', 'worried')} at={P(400, 1720, 1.0)} f={F} />
    <Manual x={830} y={1660} s={0.48} r={12} step={7} mess />
    <ScrewBag x={600} y={1735} s={0.55} r={-14} torn={1} />
    {[0, 1, 2, 3, 4].map((k) => <Screw key={k} x={520 + k * 60} y={1760 - (k % 2) * 16} r={k * 60} s={1.0} />)}
    <HexKey x={250} y={1735} r={-30} s={1.1} />
    <Grade id="p1-g" tint="#FFD9A0" tintO={0.08} vig={0.4} />
  </g>
)
// # 2 · 1950s: the table won't fit the car, so the legs come off and the top lies flat beside the open boot
const House: React.FC<{ x: number; w: number; h: number; c: string; roof: string }> = ({ x, w, h, c, roof }) => (
  <g transform={`translate(${x} 1460)`}>
    <path d={`M-10 ${-h} L${w / 2} ${-h - 120} L${w + 10} ${-h} Z`} fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={0} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={6} />
    {[0, 1].map((row) => [0, 1].map((col) => <g key={`${row}${col}`} transform={`translate(${w * (0.28 + col * 0.44)} ${-h + 70 + row * 150})`}>
      <rect x={-34} y={-46} width={68} height={92} fill="#FFE9B8" stroke={INK} strokeWidth={5} /><path d="M0 -46 V46 M-34 0 H34" stroke={INK} strokeWidth={4} />
      <rect x={-42} y={46} width={84} height={14} fill="#E8735A" stroke={INK} strokeWidth={4} /></g>))}
    <rect x={w / 2 - 40} y={-120} width={80} height={120} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><circle cx={w / 2 + 22} cy={-60} r={6} fill={MUST} />
  </g>
)
const SceneLegs: React.FC = () => (
  <g>
    <Grad id="p2-s" top="#F2D9A6" bottom="#FFF1D6" h={1460} />
    {/* # a warm 1950s afternoon: low sun, soft clouds, a street lamp, so the tall TikTok sky is never empty */}
    <circle cx={820} cy={760} r={90} fill="#FFE08A" opacity={0.9} /><circle cx={820} cy={760} r={150} fill="#FFE08A" opacity={0.25} />
    {[[170, 860, 1], [520, 930, 0.8], [960, 840, 0.9]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity={0.9}>
      <ellipse cx={0} cy={0} rx={110} ry={40} fill="#FFF8EA" /><ellipse cx={-50} cy={-22} rx={60} ry={40} fill="#FFF8EA" /><ellipse cx={40} cy={-30} rx={70} ry={46} fill="#FFF8EA" /></g>)}
    <House x={-40} w={300} h={420} c="#E2BF86" roof="#A8543A" /><House x={270} w={260} h={360} c="#C9D8B8" roof="#7A5A3A" />
    <House x={540} w={280} h={440} c="#F0C8A8" roof="#A8543A" /><House x={830} w={290} h={380} c="#D8C8E0" roof="#6A4A3A" />
    <rect x={0} y={1460} width={1080} height={60} fill="#C8B89A" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1520} width={1080} height={400} fill="#9A8E7E" />
    {Array.from({ length: 24 }, (_, k) => <rect key={k} x={(k % 8) * 140 + (Math.floor(k / 8) % 2) * 70 - 20} y={1560 + Math.floor(k / 8) * 90} width={120} height={60} rx={14} fill="#8A7E6E" />)}
    <g transform="translate(520 1460)"><rect x={-10} y={-430} width={20} height={430} fill="#3A3A40" stroke={INK} strokeWidth={4} />
      <path d="M-46 -430 L46 -430 L30 -500 L-30 -500 Z" fill="#FFE9B8" stroke={INK} strokeWidth={5} /><rect x={-50} y={-436} width={100} height={12} fill="#3A3A40" /></g>
    <Car50 x={790} y={1720} s={0.85} open={1} />
    <Table50 x={360} y={1560} s={0.75} legs={0} />
    <Cast who="ikGillis" pose={pose('reachDown', 'smiling')} at={P(150, 1730, 0.9)} f={F} />
    <Grade id="p2-g" tint="#C89A5A" tintO={0.22} vig={0.5} />
  </g>
)
// # 3 · flat boxes stack tight: a lorry of built bookcases (two fit) behind a lorry packed wall-to-wall with flat boxes
const SceneTrucks: React.FC = () => (
  <g>
    <Grad id="p3-s" top="#8FD0F0" bottom="#FFE8C0" h={1440} />
    <Racks x={40} y={1440} w={1000} rows={2} cols={5} s={1} />
    <rect x={0} y={1440} width={1080} height={480} fill="#8A929E" />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={60 + k * 270} y={1600} width={150} height={14} rx={7} fill="#F4EEDF" opacity={0.8} />)}
    <Truck x={330} y={1400} s={0.5} load="built" c="#C8643A" />
    <Truck x={580} y={1730} s={0.85} load="flat" />
    <Grade id="p3-g" tint="#FFE8C0" tintO={0.05} vig={0.38} />
  </g>
)
// # 4 · the factory job is yours: hour three, you push a shelf into the half-built bookcase, the manual open on step 9
const SceneBuild: React.FC = () => (
  <g>
    <Room id="p4" floorY={FLOOR} />
    <Clock x={900} y={1110} s={0.75} h={7} />
    <Bookcase x={680} y={1590} s={0.85} p={0.62} />
    <Cast who="hero" pose={pose('push', 'worried')} at={P(360, 1730, 1.0)} f={F} />
    <Manual x={830} y={1690} s={0.45} r={-8} step={9} />
    <ScrewBag x={560} y={1740} s={0.5} r={10} torn={1} />
    {[0, 1, 2].map((k) => <Screw key={k} x={600 + k * 60} y={1770} r={k * 80} s={1.0} />)}
    <Grade id="p4-g" tint="#FFD9A0" tintO={0.08} vig={0.42} />
  </g>
)
// # 5 · the twist: the same blue box twice — the volunteer handed it built bids a short coin stack;
// #     you, who built yours, hug it, with a taller stack and a heart
const Stool: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-120} y={-24} width={240} height={24} rx={6} fill={KRAFT[1]} stroke={INK} strokeWidth={5} />
    <rect x={-100} y={0} width={18} height={130} fill={KRAFT[2]} stroke={INK} strokeWidth={4} /><rect x={82} y={0} width={18} height={130} fill={KRAFT[2]} stroke={INK} strokeWidth={4} /></g>
)
const SceneTest: React.FC = () => (
  <g>
    <Room id="p5" floorY={FLOOR} light={1.1} />
    <LightPool id="p5-l" x={760} y={1500} rx={420} ry={380} color="#FFE6B0" o={0.3} />
    <rect x={536} y={1150} width={8} height={680} fill={INK} opacity={0.25} />
    <Stool x={400} y={1620} />
    <StoreBox x={340} y={1590} s={0.5} />
    <Coins x={450} y={1580} n={3} s={0.7} />
    <Cast who="ikVolB" pose={pose('shrug', 'neutral')} at={P(190, 1730, 0.9)} f={F} />
    <Stool x={680} y={1620} />
    <Coins x={680} y={1580} n={5} s={0.7} />
    <Cast who="hero" pose={pose('hug', 'smiling')} at={P(900, 1730, 0.95)} f={F} />
    <StoreBox x={900} y={1440} s={0.6} />
    <Heart x={900} y={1080} s={0.8} />
    <Grade id="p5-g" tint="#FFE8C0" tintO={0.06} vig={0.4} />
  </g>
)
// # 6 · takeaway: the bookcase stands full of books, you stand proud — but the clock says the whole day went into it
const SceneDone: React.FC = () => (
  <g>
    <Room id="p6" floorY={FLOOR} />
    <Clock x={900} y={1110} s={0.75} h={9} />
    <Bookcase x={320} y={1640} s={1.0} p={1} books={10} />
    <Cast who="hero" pose={pose('confident', 'smiling')} at={P(680, 1730, 1.0)} f={F} />
    <Tag x={950} y={1470} s={0.75} r={8} text="+ YOUR DAY" c={MUST} />
    <Grade id="p6-g" tint="#FFD9A0" tintO={0.08} vig={0.4} />
  </g>
)

export const IKEA_BUILD = makePost({
  id: 'ikea-build',
  title: 'Why IKEA makes you build it yourself',
  job: '20261202-0545_why-ikea-makes-you-build-it-yourself',
  art: 'storyikea',
  // # the video's own warm flat world: mustard kicker, pale gold hot line, plum-brown ink, IKEA-video teal save pill
  layout: 'top', // # made before the text-in-the-middle rule (r164)
  palette: { kicker: MUST, hot: '#FFD98A', ink: INK, save: TEAL, note: '#A8D4FF' },
  slides: [
    { scene: SceneFloor, crop45: 470, kicker: 'A WHOLE SATURDAY ON THE FLOOR', head: ['FEELS LIKE SAVING.', 'IT\'S IKEA\'S JOB.'], hot: 1 },
    { scene: SceneLegs, crop45: 470, kicker: 'IT STARTED WITH ONE QUESTION', head: ['WHY NOT TAKE', 'THE LEGS OFF?'], hot: 1, note: 'A built table is mostly empty air. Apart, it lies flat.' },
    { scene: SceneTrucks, crop45: 470, kicker: 'FLAT BOXES STACK TIGHT', head: ['MORE PER TRUCK.', 'LOWER PRICES.'], hot: 1, note: 'And you drive it home, so IKEA skips delivery too.' },
    { scene: SceneBuild, crop45: 470, kicker: 'THEN THE BUILD IS YOURS', head: ['A FACTORY JOB,', 'PAID IN SATURDAYS.'], hot: 1, note: 'If IKEA paid a worker, you would pay for that time.' },
    { scene: SceneTest, crop45: 470, kicker: 'THE TWIST · A 2012 STUDY', head: ['BUILDERS BID 63%', 'MORE. SAME BOX.'], hot: 0, note: 'Ready-made: $0.48. Built yourself: $0.78.', facts: ['f_study', 'f_63', 'f_48', 'f_78'] },
    { scene: SceneDone, crop45: 470, kicker: 'NEXT TIME YOU SEE A FLAT BOX', head: ['YOUR SATURDAY', 'HAS A PRICE TOO.'], hot: 1, note: 'Add your hours before you call it cheaper.' },
  ],
  save: 'Save for your next flat-pack',
  caption: {
    ig: 'You thought the flat box was saving you money. IKEA saves on trucks, workers and delivery, and then gets you to love the bookcase more.',
    tiktok: 'IKEA saves on trucks and workers, then makes you love the build.',
    tags: ['#money', '#personalfinance', '#ikea', '#ikeaeffect', '#psychology', '#business', '#moneytips'],
    tiktokTags: ['#moneytok', '#ikea', '#ikeaeffect', '#business'],
  },
})
