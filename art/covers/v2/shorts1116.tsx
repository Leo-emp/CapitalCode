// ============================================================
// COVERS — 9 Shorts packaged 2026-11-16 (owner: "package them and create covers for them").
// Each is SCENE or MIX style at the index-$100 quality bar, numbers from the video's own facts,
// headline palette chosen with temp/palcheck.ts (logged in palette.ts LOG).
// Every Short is drawn once on 9:16 with key art inside y 240–1680 and rendered twice:
//   <id>-fb → logo top-left (YouTube Shorts + FB/IG)   <id>-tt → logo y 270, cropped to y 240–1680 (TikTok)
// ============================================================
import React from 'react'
import { CoverCanvas, Glow } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { Hero } from '../cast'
import { actorHeight } from '../../rig/Actor'
import { getPose, type PoseId, type ExpressionId } from '../../rig/pose'
import { v2, Bg, Sign, Stamp, Bill, Coin, P, INK, type V2 } from './kit'
import { Extra, Flying, Flame } from './scene'
import { Head } from './headline'
import { Famous } from './famous'

// ------------------------------------------------------------ shared helpers
const Logo: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(30 ${y})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
// # one 9:16 scene → the two variants (FB/YouTube logo corner, TikTok logo after crop)
// # owner 2026-11-17: the YouTube Shorts shelf shows a centre 2:3 crop (y ≈ 151–1769 of 1920), which cut the corner logo off,
// # so the YouTube cover (-yt) puts the logo at y 180 — top-left INSIDE that crop, like the long-video thumbnails
const pair = (title: string, id: string, concept: string, S: React.FC): V2[] => [
  v2('shorts', title, `${id}-yt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={180} /></CoverCanvas>),
  v2('shorts', title, `${id}-fb`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={30} /></CoverCanvas>),
  v2('shorts', title, `${id}-tt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={270} /></CoverCanvas>),
]
// # a cast member sized by head height (full body, small — owner: never big close-ups)
const Person: React.FC<{ who?: string; pose: PoseId; face: ExpressionId; x: number; y: number; head: number; flip?: boolean; main?: boolean; hold?: (h: { x: number; y: number }) => React.ReactNode }> =
  ({ who = 'hero', pose, face, x, y, head, flip, main = true, hold }) => {
    const scale = head / (0.22 * actorHeight(getPose(pose), 1))
    return <Hero who={who} pose={pose} expression={face} x={x} y={y} scale={scale} flip={flip} main={main} hold={hold} />
  }
const Ground: React.FC<{ y: number; c: string; line?: string }> = ({ y, c, line }) => <g><rect x={0} y={y} width={1080} height={1920 - y} fill={c} stroke={INK} strokeWidth={8} />
  {line && [0, 1, 2, 3, 4].map((k) => <rect key={k} x={60 + k * 230} y={y + 150} width={130} height={16} rx={8} fill={line} opacity={0.55} />)}</g>

// ============================================================ 1 — Nike: shoes sold from a car trunk → $46B
const sneaker = (x: number, y: number, s: number, r = 0, c = '#FFFFFF') => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={8}>
  <path d="M-90 20 Q-92 -30 -60 -40 L-20 -44 Q10 -20 40 -18 Q84 -14 92 10 L94 24 Z" fill={c} />
  <path d="M-96 22 L98 22 Q100 40 84 42 L-86 42 Q-100 40 -96 22 Z" fill="#E8E2D4" />
  <path d="M-50 -6 Q0 14 60 -2 Q20 4 -50 -6 Z" fill="#E8642A" stroke="none" />
  <path d="M-58 -36 L-30 -40 M-50 -24 L-24 -28" strokeWidth={5} /></g>
const NIKE = pair('Nike Started in the Trunk of a Car', 'nk46', 'Sunrise over a running track: a 1960s car with its trunk open, stacked full of shoe boxes; our hero proudly holds up a sneaker; a giant glowing tick rises behind like the sun: "FROM A TRUNK. TO $46 BILLION."', () => (
  <g>
    <Bg c="tall" id="nk1" top="#FFC45A" bottom="#8A3A1A" rays={{ x: 560, y: 980, color: '#FFF4C8', o: 0.2 }} vig={0.3} />
    {/* # the giant tick rising like the sun */}
    <Glow id="nk1g" x={560} y={960} r={420} color="#FFF4C8" opacity={0.7} />
    <path d="M300 880 Q220 1000 260 1080 Q310 1160 470 1100 L980 820 L460 1010 Q330 1050 300 880 Z" fill="#FFFFFF" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {/* # stadium silhouette + running track */}
    <path d="M0 1200 L0 1130 L240 1110 L540 1100 L840 1110 L1080 1130 L1080 1200 Z" fill="#6A2A14" opacity={0.7} />
    <rect x={0} y={1200} width={1080} height={720} fill="#C8502A" stroke={INK} strokeWidth={8} />
    {[1290, 1400, 1530].map((y) => <path key={y} d={`M0 ${y} L1080 ${y - 40}`} stroke="#FFFFFF" strokeWidth={8} opacity={0.75} />)}
    {/* # the old car, trunk open, full of shoe boxes */}
    <g strokeLinejoin="round" stroke={INK}>
      <path d="M60 1480 L60 1380 Q70 1330 140 1320 L260 1310 Q330 1230 440 1230 L600 1230 Q680 1240 720 1320 L760 1330 L760 1480 Z" fill="#3A7AB8" strokeWidth={10} />
      <path d="M300 1316 Q350 1256 440 1254 L520 1254 L520 1316 Z M540 1254 L600 1254 Q660 1262 690 1316 L540 1316 Z" fill="#BFE4FF" strokeWidth={7} />
      <rect x={50} y={1420} width={720} height={24} rx={10} fill="#D8DCE4" strokeWidth={6} />
      {/* # trunk lid swung up */}
      <path d="M60 1340 L-10 1180 L120 1150 L160 1320 Z" fill="#2E66A0" strokeWidth={9} />
      {[200, 600].map((x) => <g key={x}><circle cx={x} cy={1486} r={56} fill="#22262E" strokeWidth={9} /><circle cx={x} cy={1486} r={22} fill="#C9CED6" strokeWidth={6} /></g>)}
    </g>
    {/* # shoe boxes stacked out of the trunk */}
    {[[40, 1330], [140, 1330], [90, 1270], [40, 1210], [140, 1270]].map(([x, y], k) => <g key={k}>
      <rect x={x} y={y} width={96} height={58} fill={['#E8642A', '#F08A3A', '#E8642A', '#F08A3A', '#D8541A'][k]} stroke={INK} strokeWidth={6} />
      <path d={`M${x} ${y + 16} L${x + 96} ${y + 16}`} stroke={INK} strokeWidth={4} /></g>)}
    {sneaker(150, 1180, 0.9, -12)}
    {/* # our hero, proud, holding up a sneaker */}
    <Person pose="holdUp" face="smiling" x={900} y={1560} head={100} flip hold={(h) => sneaker(h.x, h.y - 40, 1.2, 8)} />
    <Stamp x={300} y={1690} t="$1,000 START" size={70} fill="#FFFFFF" ring={INK} r={-4} />
    <Head p="white-lilac" lines={[{ t: 'FROM A TRUNK', size: 170 }, { t: 'TO $46 BILLION', size: 160 }]} x={540} y={270} />
  </g>
))

// ============================================================ 2 — Ronald Wayne: 10% of Apple for $800
const rainbowApple = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <clipPath id="rbA"><path d="M0 -60 Q40 -100 90 -70 Q130 -40 120 20 Q110 90 60 110 Q30 120 0 104 Q-30 120 -60 110 Q-110 90 -120 20 Q-130 -40 -90 -70 Q-40 -100 0 -60 Z M110 -10 Q70 -20 72 30 Q80 70 120 60 Z" clipRule="evenodd" /></clipPath>
  <g clipPath="url(#rbA)">{['#61BB46', '#FDB827', '#F5821F', '#E03A3E', '#963D97', '#009DDC'].map((c, k) => <rect key={k} x={-140} y={-100 + k * 38} width={280} height={38} fill={c} />)}</g>
  <path d="M0 -64 Q10 -110 50 -126 Q40 -80 0 -64 Z" fill="#61BB46" stroke={INK} strokeWidth={5} /></g>
const WAYNE = pair('He Sold 10 Percent of Apple for 800 Dollars', 'wy800', 'A 1976 garage: a man hands over a contract stamped 10% with a rainbow apple, for a small pile of $800 cash; behind him a giant glowing apple worth "$75B+": "10% OF APPLE. FOR $800."', () => (
  <g>
    <Bg c="tall" id="wy1" top="#6A3AB0" bottom="#1A0A3A" rays={{ x: 760, y: 900, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    {/* # the giant glowing apple of what it became */}
    <Glow id="wy1g" x={760} y={930} r={460} color="#FFD45A" opacity={0.5} />
    <g opacity={0.9}>{rainbowApple(760, 930, 2.3)}</g>
    <Stamp x={780} y={1180} t="NOW $75B+" size={96} fill="#FFFFFF" ring={INK} r={-6} />
    {/* # garage floor + workbench */}
    <Ground y={1460} c="#2A1A4A" />
    <rect x={560} y={1300} width={460} height={40} fill="#8A5A3A" stroke={INK} strokeWidth={8} />
    <path d="M590 1340 L590 1470 M990 1340 L990 1470" stroke={INK} strokeWidth={14} />
    {/* # the $800 on the bench: 8 bills */}
    {Array.from({ length: 8 }, (_, k) => <Bill key={k} x={700 + (k % 4) * 70} y={1270 - Math.floor(k / 4) * 26} r={-6 + k * 3} s={0.48} />)}
    <Sign x={790} y={1400} w={200} h={70} bg="#FFFFFF" t="$800" fg="#1E5A2A" size={60} r={-3} />
    {/* # the man handing over his 10% contract */}
    <Person who="investor" pose="offer" face="smiling" x={330} y={1640} head={100} main={false}
      hold={(h) => <g transform={`rotate(-8 ${h.x} ${h.y})`}><rect x={h.x - 20} y={h.y - 150} width={190} height={240} rx={6} fill="#FFF8E6" stroke={INK} strokeWidth={8} />
        {rainbowApple(h.x + 75, h.y - 90, 0.32)}
        <text x={h.x + 75} y={h.y + 30} textAnchor="middle" style={{ font: '400 74px "Bebas Neue"' }} fill="#B3261E">10%</text>
        {[0, 1].map((k) => <path key={k} d={`M${h.x + 10} ${h.y + 52 + k * 18} L${h.x + 140} ${h.y + 52 + k * 18}`} stroke="#9A8A70" strokeWidth={5} />)}</g>} />
    <Head p="white-gold" lines={[{ t: '10% OF APPLE', size: 170 }, { t: 'FOR $800', size: 200 }]} x={540} y={270} />
  </g>
))

// ============================================================ 3 — TSMC: one factory makes almost every AI chip
const Ship: React.FC<{ x: number; y: number; c: string; name: string; fg: string; s?: number }> = ({ x, y, c, name, fg, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK}>
    <path d="M-150 0 L150 0 L120 60 L-130 60 Z" fill={c} strokeWidth={8} />
    <rect x={-100} y={-70} width={150} height={70} fill="#E8ECF2" strokeWidth={7} /><rect x={60} y={-46} width={60} height={46} fill="#E8ECF2" strokeWidth={7} />
    <text x={-25} y={-22} textAnchor="middle" style={{ font: `400 ${name.length > 5 ? 40 : 50}px "Bebas Neue"` }} fill={fg} stroke="none">{name}</text>
  </g>
)
const TSMC = pair('Almost Every AI Chip Is Made by One Company', 'ts1', 'Night sea: one giant glowing chip factory on a small island; cargo ships from NVIDIA, APPLE and AMD queue to collect chips: "ONE FACTORY. NEARLY EVERY AI CHIP."', () => (
  <g>
    <Bg c="tall" id="ts1" top="#0E6A7A" bottom="#04202A" rays={{ x: 540, y: 980, color: '#BFF4FF', o: 0.12 }} vig={0.35} />
    <Glow id="ts1g" x={540} y={1000} r={480} color="#7FE8FF" opacity={0.45} />
    {/* # sea */}
    <rect x={0} y={1180} width={1080} height={740} fill="#06374A" stroke={INK} strokeWidth={8} />
    {[1260, 1360, 1480, 1600].map((y, k) => <path key={y} d={`M${k % 2 ? 0 : 40} ${y} q40 -20 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`} fill="none" stroke="#2A8AA8" strokeWidth={6} opacity={0.6} />)}
    {/* # the island + the one factory */}
    <path d="M220 1220 Q300 1150 540 1140 Q800 1150 880 1220 Q760 1270 540 1272 Q320 1270 220 1220 Z" fill="#3A8A4A" stroke={INK} strokeWidth={8} />
    <g strokeLinejoin="round" stroke={INK}>
      <rect x={300} y={900} width={480} height={300} rx={10} fill="#E8ECF2" strokeWidth={10} />
      <path d="M300 900 L380 830 L460 900 L540 830 L620 900 L700 830 L780 900" fill="#C9D2DC" strokeWidth={8} />
      <rect x={340} y={760} width={50} height={140} fill="#9AA6B8" strokeWidth={7} /><rect x={690} y={740} width={50} height={160} fill="#9AA6B8" strokeWidth={7} />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={330 + k * 74} y={1040} width={50} height={60} fill="#FFE7A0" strokeWidth={5} />)}
      <rect x={380} y={940} width={320} height={80} rx={10} fill="#C8102E" strokeWidth={7} />
      <text x={540} y={1002} textAnchor="middle" style={{ font: '400 74px "Bebas Neue"', letterSpacing: 6 }} fill="#FFFFFF" stroke="none">TSMC</text>
    </g>
    {/* # chips flying out to the ships */}
    {[[250, 960, -16], [840, 940, 14], [180, 1110, -8], [900, 1090, 10]].map(([x, y, r], k) => <P key={k} id="ai-chip" x={x} y={y} s={120} r={r} />)}
    {/* # the queue of giants waiting for chips */}
    <Ship x={240} y={1360} c="#76B900" name="NVIDIA" fg="#0B0F08" />
    <Ship x={790} y={1400} c="#9AA0AA" name="APPLE" fg={INK} />
    <Ship x={420} y={1560} c="#111111" name="AMD" fg="#ED1C24" s={0.95} />
    <Ship x={880} y={1620} c="#0066B1" name="GOOGLE" fg="#0B1B3A" s={0.85} />
    <Head p="cream-red" lines={[{ t: 'ONE FACTORY.', size: 180 }, { t: 'NEARLY EVERY', size: 150 }, { t: 'AI CHIP.', size: 180 }]} x={540} y={270} />
  </g>
))

// ============================================================ 4 — Ferrari: fewer cars than people want
const sportsCar = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK}>
  <path d="M-300 40 L-300 0 Q-280 -30 -200 -40 L-110 -46 Q-40 -110 60 -110 Q150 -108 200 -50 L280 -36 Q310 -20 310 20 L310 40 Z" fill="#E4141E" strokeWidth={10} />
  <path d="M-80 -50 Q-30 -96 50 -96 Q120 -94 160 -52 Z" fill="#1A2030" strokeWidth={7} />
  <path d="M-260 -6 L200 -20" stroke="#FF6A6A" strokeWidth={6} />
  <rect x={-30} y={-30} width={34} height={44} rx={4} fill="#FFE04A" strokeWidth={5} />
  {[-190, 200].map((wx) => <g key={wx}><circle cx={wx} cy={44} r={58} fill="#16181C" strokeWidth={9} /><circle cx={wx} cy={44} r={28} fill="#C9CED6" strokeWidth={6} /></g>)}</g>
const FERRARI = pair('Ferrari Makes Fewer Cars Than People Want', 'fr1', 'A gleaming showroom: one red Ferrari on a spotlit stand behind a velvet rope with a SOLD OUT sign; a long queue of rich buyers waving cash waits behind: "SORRY. WAIT YOUR TURN."', () => (
  <g>
    <Bg c="tall" id="fr1" top="#B0102A" bottom="#2A0208" spot={{ x: 540, o: 0.35 }} vig={0.4} />
    <Glow id="fr1g" x={540} y={1060} r={460} color="#FFD0C0" opacity={0.4} />
    {/* # showroom floor (polished) */}
    <rect x={0} y={1240} width={1080} height={680} fill="#1A0408" stroke={INK} strokeWidth={8} />
    <ellipse cx={540} cy={1240} rx={420} ry={60} fill="#3A0A10" stroke={INK} strokeWidth={8} />
    {sportsCar(540, 1160, 1.25)}
    {/* # velvet rope + posts */}
    {[180, 900].map((x) => <g key={x}><rect x={x - 12} y={1240} width={24} height={150} fill="#C9A23A" stroke={INK} strokeWidth={6} /><circle cx={x} cy={1236} r={22} fill="#E8C04A" stroke={INK} strokeWidth={6} /></g>)}
    <path d="M180 1256 Q540 1360 900 1256" fill="none" stroke="#7A0A1A" strokeWidth={18} />
    <Sign x={540} y={880} w={420} h={100} bg="#FFE04A" t="SOLD OUT" fg="#111111" size={84} r={-3} />
    {/* # the queue of buyers with cash */}
    {[['investor', 160, 'nervous', 'worried'], ['investorF', 330, 'holdUp', 'angry'], ['owner', 520, 'armsCrossed', 'angry'], ['buyer', 720, 'holdUp', 'worried'], ['max', 900, 'nervous', 'shocked']].map(([w, x, p, f], k) =>
      <Person key={k} who={String(w)} pose={p as PoseId} face={f as ExpressionId} x={Number(x)} y={1660} head={70} main={false} flip={k % 2 === 1}
        hold={p === 'holdUp' ? (h) => <Bill x={h.x} y={h.y - 30} s={0.6} r={-10} /> : undefined} />)}
    <Stamp x={540} y={1760} t="13,640 CARS A YEAR" size={64} fill="#FFFFFF" ring={INK} r={-2} />
    <Head p="white-mint" lines={[{ t: 'SORRY.', size: 200 }, { t: 'WAIT YOUR TURN.', size: 150 }]} x={540} y={270} />
  </g>
))

// ============================================================ 5 — Bitcoin pizza: two pizzas for 10,000 BTC
const PIZZA = pair('Two Pizzas for 10,000 Bitcoin', 'bp1', 'A giant balance: two pizzas on one side, a towering mountain of gold bitcoins on the other, and our hero holding a pizza slice in shock: "2 PIZZAS. $1.26 BILLION."', () => (
  <g>
    <Bg c="tall" id="bp1" top="#1E2A5A" bottom="#0A0E24" rays={{ x: 700, y: 1000, color: '#FFB84A', o: 0.14 }} vig={0.35} />
    <Glow id="bp1g" x={760} y={1060} r={460} color="#F7931A" opacity={0.5} />
    <Ground y={1500} c="#141A3A" />
    {/* # the balance: post + beam tipped toward the coins */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M500 1500 L580 1500 L560 900 L520 900 Z" fill="#C9A23A" strokeWidth={8} />
      <path d="M150 920 L930 1060" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M150 920 L930 1060" stroke="#E8C04A" strokeWidth={16} strokeLinecap="round" />
      <circle cx={540} cy={990} r={30} fill="#E8C04A" strokeWidth={8} />
      {/* # pans */}
      <path d="M150 920 L80 1040 M150 920 L220 1040" strokeWidth={6} /><path d="M40 1040 L260 1040 Q240 1090 150 1094 Q60 1090 40 1040 Z" fill="#C9A23A" strokeWidth={8} />
      <path d="M930 1060 L860 1180 M930 1060 L1000 1180" strokeWidth={6} /><path d="M820 1180 L1040 1180 Q1020 1230 930 1234 Q840 1230 820 1180 Z" fill="#C9A23A" strokeWidth={8} />
    </g>
    <P id="pizza" x={110} y={990} s={130} r={-10} /><P id="pizza" x={190} y={1000} s={130} r={14} />
    {/* # mountain of bitcoins on the other pan */}
    {[5, 4, 3, 2, 1].flatMap((n, row) => Array.from({ length: n }, (_, i) => <Coin key={`${row}-${i}`} x={930 + (i - (n - 1) / 2) * 62} y={1150 - row * 56} r={33} t="₿" />))}
    {/* # our hero, slice in hand, shocked */}
    <Person pose="holdUp" face="shocked" x={300} y={1680} head={100} hold={(h) => <P id="pizza" x={h.x} y={h.y - 40} s={120} r={-20} />} />
    <Stamp x={800} y={1360} t="10,000 BTC" size={96} fill="#FFFFFF" ring={INK} r={-6} />
    <Head p="white-orange" lines={[{ t: '2 PIZZAS.', size: 200 }, { t: '$1.26 BILLION.', size: 165 }]} x={540} y={270} />
  </g>
))

// ============================================================ 6 — Blockbuster turned down Netflix for $50M
const BLOCK = pair('Blockbuster Could Have Bought Netflix for 50 Million Dollars', 'bb1', 'A blue Blockbuster-style video store with a yellow ticket sign; the smug boss at the door waves away a small red NETFLIX envelope tagged $50M: "NO THANKS."', () => (
  <g>
    <Bg c="tall" id="bb1" top="#1E4AB8" bottom="#081A4A" rays={{ x: 540, y: 960, color: '#FFE04A', o: 0.12 }} vig={0.35} />
    <Ground y={1520} c="#3A3442" line="#FFE04A" />
    {/* # the store front */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={90} y={760} width={900} height={760} fill="#0E2A7A" strokeWidth={10} />
      {/* # torn yellow ticket sign */}
      <path d="M180 800 L900 800 L880 840 L900 880 L880 920 L900 960 L180 960 L200 920 L180 880 L200 840 Z" fill="#FFD21F" strokeWidth={9} />
      <text x={540} y={914} textAnchor="middle" style={{ font: '400 108px "Bebas Neue"', letterSpacing: 4 }} fill="#0E2A7A" stroke="none">BLOCKBUSTER</text>
      {/* # window full of VHS tapes */}
      <rect x={140} y={1010} width={420} height={330} fill="#BFE4FF" strokeWidth={8} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={160 + (k % 6) * 66} y={1030 + Math.floor(k / 6) * 150} width={54} height={120} fill={['#1A1A1A', '#E0242A', '#1E4AB8', '#FFD21F'][k % 4]} strokeWidth={5} />)}
      {/* # door */}
      <rect x={640} y={1060} width={260} height={460} fill="#1A2030" strokeWidth={9} />
    </g>
    <Sign x={770} y={1010} w={330} h={70} bg="#E0242A" t="LATE FEES: $800M" fg="#FFFFFF" size={46} r={-3} />
    {/* # the boss in the doorway, waving it away */}
    <Person who="investor" pose="stop" face="smug" x={770} y={1640} head={96} main={false} flip />
    {/* # the little red Netflix envelope on the doorstep */}
    <g transform="rotate(-10 330 1600)" strokeLinejoin="round">
      <rect x={210} y={1540} width={240} height={130} rx={10} fill="#E50914" stroke={INK} strokeWidth={8} />
      <path d="M210 1550 L330 1620 L450 1550" fill="none" stroke="#8A0610" strokeWidth={6} />
      <text x={330} y={1650} textAnchor="middle" style={{ font: '400 54px "Bebas Neue"', letterSpacing: 3 }} fill="#FFFFFF">NETFLIX</text>
    </g>
    <Stamp x={330} y={1770} t="ONLY $50M" size={84} fill="#FFFFFF" ring={INK} r={-6} />
    <Head p="ink-yellow" lines={[{ t: 'NO', size: 230 }, { t: 'THANKS.', size: 230 }]} x={540} y={250} />
  </g>
))

// ============================================================ 7 — Microsoft saved Apple in 1997
const MSAPPLE = pair('Why Microsoft Saved Apple in 1997', 'ma1', 'A 1997 keynote: a giant screen shows the Windows logo; a huge hand reaches out of it holding a $150M money bag down to a sinking Apple in a life ring, while the crowd boos: "$150M FROM HIS ENEMY."', () => (
  <g>
    <Bg c="tall" id="ma1" top="#2E3450" bottom="#0A0C18" spot={{ x: 540, o: 0.3 }} vig={0.4} />
    {/* # the giant keynote screen */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={120} y={700} width={840} height={460} rx={14} fill="#0E1A3A" strokeWidth={12} />
      {[['#F25022', 0, 0], ['#7FBA00', 1, 0], ['#00A4EF', 0, 1], ['#FFB900', 1, 1]].map(([c, i, j], k) =>
        <rect key={k} x={430 + Number(i) * 116} y={760 + Number(j) * 116} width={104} height={104} fill={String(c)} strokeWidth={6} />)}
    </g>
    <Glow id="ma1g" x={540} y={930} r={420} color="#7FD4FF" opacity={0.35} />
    {/* # the hand reaching out of the screen with the money bag */}
    <g strokeLinejoin="round" stroke={INK}>
      <path d="M700 1080 Q760 1160 720 1250 L640 1250 Q660 1180 620 1110 Z" fill="#F0C8A8" strokeWidth={9} />
      <path d="M600 1090 L720 1070 L730 1130 L612 1150 Z" fill="#1E2A44" strokeWidth={8} />
    </g>
    <P id="money-bag" x={680} y={1310} s={190} />
    <Stamp x={680} y={1330} t="$150M" size={64} fill="#FFFFFF" ring={INK} />
    {/* # Apple sinking in the water, in a life ring */}
    <rect x={0} y={1420} width={1080} height={200} fill="#0E3A6A" stroke={INK} strokeWidth={8} />
    {[1470, 1560].map((y, k) => <path key={y} d={`M${k % 2 ? 0 : 40} ${y} q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`} fill="none" stroke="#3A7AC8" strokeWidth={6} opacity={0.7} />)}
    <g strokeLinejoin="round" stroke={INK}>
      <path d="M360 1330 Q400 1290 450 1310 Q490 1330 480 1390 Q470 1450 420 1470 Q395 1480 370 1468 Q345 1480 320 1470 Q270 1450 260 1390 Q250 1330 290 1310 Q330 1290 360 1330 Z" fill="#E0242A" strokeWidth={9} />
      <path d="M470 1360 Q440 1356 444 1390 Q450 1410 476 1404 Z" fill="#0E3A6A" strokeWidth={6} />
      <path d="M360 1328 Q368 1290 400 1278 Q392 1312 360 1328 Z" fill="#61BB46" strokeWidth={5} />
      <ellipse cx={370} cy={1440} rx={170} ry={46} fill="none" stroke="#FFFFFF" strokeWidth={36} />
      <ellipse cx={370} cy={1440} rx={170} ry={46} fill="none" stroke="#E0242A" strokeWidth={36} strokeDasharray="60 60" />
    </g>
    {/* # the booing crowd, on the hall floor in front of the water */}
    <rect x={0} y={1600} width={1080} height={320} fill="#1A1E30" stroke={INK} strokeWidth={8} />
    {[[110, 'angry'], [240, 'angry'], [880, 'angry'], [1000, 'shocked']].map(([x, f], k) =>
      <Person key={k} who={['buyer', 'max', 'zoe', 'worker'][k]} pose={k === 3 ? 'shock' : 'angry'} face={f as ExpressionId} x={Number(x)} y={1790} head={64} main={false} flip={k > 1} />)}
    <Head p="white-lime" lines={[{ t: '$150M FROM', size: 180 }, { t: 'HIS ENEMY', size: 200 }]} x={540} y={270} />
  </g>
))

// ============================================================ 8 — Gold rush: shovel sellers got rich
const shovel = (x: number, y: number, s: number, r: number) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeLinejoin="round">
  <rect x={-8} y={-160} width={16} height={170} fill="#8A5A3A" strokeWidth={5} /><rect x={-26} y={-180} width={52} height={20} rx={8} fill="#8A5A3A" strokeWidth={5} />
  <path d="M-40 10 L40 10 L34 80 Q0 110 -34 80 Z" fill="#B8C2D2" strokeWidth={6} /></g>
const GOLD = pair('The Gold Rush Made Shovel Sellers Rich', 'gr1', 'A dusty 1849 river canyon: tired miners dig and pan for nothing, while a smug merchant sits on money bags behind a stall stacked with shovels: "DIGGERS LOST. SELLERS WON."', () => (
  <g>
    <Bg c="tall" id="gr1" top="#F0A04A" bottom="#6A2A10" rays={{ x: 760, y: 900, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    {/* # canyon walls + river */}
    <path d="M0 820 L180 760 L260 900 L0 980 Z M1080 760 L880 720 L800 880 L1080 960 Z" fill="#A84A1A" stroke={INK} strokeWidth={8} />
    <rect x={0} y={1180} width={1080} height={740} fill="#C88A4A" stroke={INK} strokeWidth={8} />
    <path d="M0 1260 Q300 1220 540 1270 Q780 1320 1080 1270 L1080 1340 Q780 1390 540 1340 Q300 1290 0 1330 Z" fill="#4A9AC8" stroke={INK} strokeWidth={6} />
    {/* # the merchant, standing behind his counter */}
    <Person who="owner" pose="armsCrossed" face="smug" x={800} y={1160} head={72} main={false} />
    {/* # the merchant's stall, shovels stacked, money bags */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M560 900 L1040 900 L1000 840 L600 840 Z" fill="#E0242A" strokeWidth={8} />
      {[600, 680, 760, 840, 920, 1000].map((x, k) => <path key={x} d={`M${x} 900 L${x + 40} 900 L${x + 40} 950 Q${x + 20} 970 ${x} 950 Z`} fill={k % 2 ? '#FFFFFF' : '#E0242A'} strokeWidth={5} />)}
      <rect x={590} y={900} width={20} height={300} fill="#6A4A2A" strokeWidth={5} /><rect x={990} y={900} width={20} height={300} fill="#6A4A2A" strokeWidth={5} />
      <rect x={570} y={1100} width={460} height={60} fill="#8A5A3A" strokeWidth={8} />
    </g>
    {[640, 690, 740, 960, 1010].map((x, k) => shovel(x, 1090, 0.8, -6 + k * 3))}
    <Sign x={800} y={800} w={330} h={70} bg="#FFF4DC" t="SHOVELS $$$" fg="#6A2A10" size={54} r={-2} />
    <P id="money-bag" x={760} y={1080} s={150} /><P id="money-bag" x={860} y={1090} s={130} />
    {/* # the miners: digging, panning, despair */}
    <Person who="worker" pose="despair" face="worried" x={150} y={1540} head={78} main={false} />
    <Person who="max" pose="reachDown" face="worried" x={360} y={1600} head={78} main={false} hold={(h) => <ellipse cx={h.x} cy={h.y + 10} rx={60} ry={18} fill="#9AA6B8" stroke={INK} strokeWidth={6} />} />
    <Person who="buyer" pose="slump" face="worried" x={600} y={1660} head={78} main={false} flip />
    {shovel(820, 1600, 1, 30)}
    <Person pose="shock" face="shocked" x={930} y={1680} head={86} flip />
    <Head p="white-cyan" lines={[{ t: 'DIGGERS LOST.', size: 170 }, { t: 'SELLERS WON.', size: 180 }]} x={540} y={270} />
  </g>
))

// ============================================================ 9 — IKEA: you build it for free (+63% value)
const IKEA = pair('Why IKEA Makes You Build It Yourself', 'ik1', 'Our hero sits on the floor surrounded by flat-pack boards, screws and an Allen key, proudly finishing a bookcase next to a blue-and-yellow flat box; a heart stamp says +63%: "YOU BUILT IT. FOR FREE."', () => (
  <g>
    <Bg c="tall" id="ik1" top="#1A70C8" bottom="#06244A" rays={{ x: 540, y: 1000, color: '#FFDA1A', o: 0.14 }} vig={0.35} />
    <Glow id="ik1g" x={600} y={1050} r={440} color="#FFDA1A" opacity={0.35} />
    {/* # living-room floor */}
    <rect x={0} y={1360} width={1080} height={560} fill="#D8B07A" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${k * 200 - 100} 1920 L${k * 200 + 40} 1360`} stroke="#B88A54" strokeWidth={6} />)}
    {/* # the flat box, blue with yellow band */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M90 1120 L460 1060 L520 1100 L150 1170 Z" fill="#2A6AC0" strokeWidth={8} />
      <path d="M90 1120 L150 1170 L150 1400 L90 1350 Z" fill="#1A4A90" strokeWidth={8} /><path d="M150 1170 L520 1100 L520 1330 L150 1400 Z" fill="#0058A3" strokeWidth={8} />
      <path d="M150 1250 L520 1180 L520 1240 L150 1310 Z" fill="#FFDA1A" strokeWidth={6} />
    </g>
    {/* # the half-built bookcase */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={640} y={860} width={320} height={520} fill="#F2E2C4" strokeWidth={10} />
      {[990, 1120, 1250].map((y) => <rect key={y} x={650} y={y} width={300} height={22} fill="#E0C898" strokeWidth={6} />)}
      <rect x={652} y={880} width={296} height={110} fill="#C8A878" strokeWidth={0} opacity={0.5} />
    </g>
    {/* # loose boards, screws, the Allen key */}
    <rect x={260} y={1480} width={330} height={40} fill="#F2E2C4" stroke={INK} strokeWidth={7} transform="rotate(-8 420 1500)" />
    <rect x={560} y={1560} width={280} height={36} fill="#F2E2C4" stroke={INK} strokeWidth={7} transform="rotate(10 700 1578)" />
    {[[320, 1600], [380, 1640], [460, 1610], [900, 1520], [960, 1580]].map(([x, y], k) => <g key={k} transform={`rotate(${k * 40} ${x} ${y})`}><rect x={x - 6} y={y - 22} width={12} height={36} fill="#9AA6B8" stroke={INK} strokeWidth={4} /><rect x={x - 12} y={y - 28} width={24} height={10} rx={3} fill="#9AA6B8" stroke={INK} strokeWidth={4} /></g>)}
    <path d="M780 1660 L900 1660 L900 1600" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M780 1660 L900 1660 L900 1600" fill="none" stroke="#C9CED6" strokeWidth={10} strokeLinecap="round" />
    {/* # our hero, proud, sweating */}
    <Person pose="celebrate" face="smiling" x={420} y={1460} head={96} />
    {/* # +63% value heart */}
    <g transform="translate(830 760)"><path d="M0 40 C-90 -20 -70 -110 0 -70 C70 -110 90 -20 0 40 Z" fill="#E0242A" stroke={INK} strokeWidth={8} transform="scale(1.4)" /></g>
    <Stamp x={830} y={740} t="+63%" size={78} fill="#FFFFFF" ring={INK} r={-6} />
    <Head p="white-gold" lines={[{ t: 'YOU BUILT IT.', size: 180 }, { t: 'FOR FREE.', size: 210 }]} x={540} y={270} />
  </g>
))

// ============================================================ 10 — Google pays Apple ~$20B a year to be the default search
const GOOGAPPLE = pair('Google Pays Apple 20 Billion Dollars a Year', 'ga20', 'A giant silver iPhone works like a vending machine: a Google-coloured hand feeds a huge $20B money bag into its slot, and its screen shows just one search bar; our hero holds his own phone, shocked: "$20 BILLION. FOR ONE SEARCH BAR."', () => (
  <g>
    <Bg c="tall" id="ga1" top="#22306A" bottom="#080C22" rays={{ x: 560, y: 1000, color: '#FFFFFF', o: 0.12 }} vig={0.35} />
    {/* # Google's four colours glowing behind the phone */}
    <Glow id="ga1a" x={360} y={900} r={300} color="#4285F4" opacity={0.45} /><Glow id="ga1b" x={760} y={900} r={300} color="#EA4335" opacity={0.35} />
    <Glow id="ga1c" x={420} y={1240} r={260} color="#FBBC05" opacity={0.3} /><Glow id="ga1d" x={760} y={1240} r={260} color="#34A853" opacity={0.3} />
    <Ground y={1560} c="#121834" />
    {/* # the giant iPhone */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={330} y={700} width={420} height={840} rx={70} fill="#C9CED6" strokeWidth={12} />
      <rect x={356} y={728} width={368} height={784} rx={52} fill="#F4F6FA" strokeWidth={6} />
      <rect x={480} y={744} width={120} height={30} rx={15} fill="#111111" strokeWidth={0} />
      {/* # the one search bar it's all about */}
      <text x={540} y={960} textAnchor="middle" style={{ font: '400 120px "Bebas Neue"', letterSpacing: 2 }} stroke="none">
        <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">O</tspan><tspan fill="#FBBC05">O</tspan><tspan fill="#4285F4">G</tspan><tspan fill="#34A853">L</tspan><tspan fill="#EA4335">E</tspan></text>
      <rect x={380} y={1000} width={320} height={80} rx={40} fill="#FFFFFF" strokeWidth={7} />
      <circle cx={420} cy={1040} r={16} fill="none" strokeWidth={6} /><path d="M432 1052 L446 1066" strokeWidth={6} />
      {/* # coin slot on the side */}
      <rect x={740} y={1080} width={30} height={160} rx={8} fill="#2A2F3A" strokeWidth={6} />
    </g>
    {/* # the Google-coloured sleeve + hand feeding in the money */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M1100 1040 L900 1100 L900 1220 L1100 1180 Z" fill="#4285F4" strokeWidth={9} />
      <path d="M1040 1058 L1040 1192 M980 1076 L980 1206" stroke="#EA4335" strokeWidth={18} />
      <path d="M900 1100 Q840 1110 820 1150 Q830 1200 900 1220 Z" fill="#F0C8A8" strokeWidth={8} />
    </g>
    <P id="money-bag" x={860} y={960} s={380} r={-14} />
    <Stamp x={860} y={1000} t="$20B" size={100} fill="#FFFFFF" ring={INK} r={-10} />
    {/* # our hero with his own phone, shocked */}
    <Person pose="phone" face="shocked" x={190} y={1700} head={92} />
    <Head p="red-yellow" lines={[{ t: '$20 BILLION.', size: 190 }, { t: 'FOR ONE SEARCH BAR.', size: 120 }]} x={540} y={270} />
  </g>
))

// ============================================================ 11 — AI electricity: data centres heading past Japan's whole use
const AIPOWER = pair('Why AI Uses So Much Electricity', 'ap1', 'Night city: a glowing AI data center plugs a giant cable into a power plant; lightning crackles, a glowing Japan-shaped island beside it is tagged 945 TWh; our hero holds a phone with one tiny chat bubble: "MORE POWER THAN JAPAN?"', () => (
  <g>
    <Bg c="tall" id="ap1" top="#3A1A70" bottom="#0A0420" rays={{ x: 540, y: 1000, color: '#E8FF7A', o: 0.12 }} vig={0.4} />
    <Glow id="ap1g" x={540} y={1000} r={460} color="#C2FF3D" opacity={0.3} />
    <Ground y={1520} c="#140A30" />
    {/* # the power plant (left) */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M60 1520 L100 1080 L220 1080 L260 1520 Z" fill="#9AA6B8" strokeWidth={9} />
      <path d="M90 1180 Q160 1160 230 1180" fill="none" strokeWidth={6} />
      <rect x={270} y={1280} width={200} height={240} fill="#6E7A8E" strokeWidth={9} />
      {[1320, 1400].map((y) => <rect key={y} x={300} y={y} width={140} height={40} fill="#FFE04A" strokeWidth={5} />)}
    </g>
    {[100, 170, 230].map((x, k) => <path key={x} d={`M${x} 1060 q-30 -50 0 -100 q30 -50 0 -100`} fill="none" stroke="#C9B8FF" strokeWidth={22} opacity={0.5} strokeLinecap="round" />)}
    {/* # the AI data center (right), plugged in */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={600} y={1040} width={420} height={480} rx={12} fill="#1E2840" strokeWidth={10} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={630 + (k % 4) * 96} y={1090 + Math.floor(k / 4) * 130} width={74} height={100} rx={6} fill="#0A1020" strokeWidth={5} />)}
      {Array.from({ length: 36 }, (_, k) => <circle key={k} cx={645 + (k % 12) * 31} cy={1110 + Math.floor(k / 12) * 130} r={6} fill={k % 3 ? '#C2FF3D' : '#7FE8FF'} stroke="none" />)}
      <rect x={630} y={990} width={360} height={60} rx={10} fill="#C2FF3D" strokeWidth={7} />
      <text x={810} y={1036} textAnchor="middle" style={{ font: '400 52px "Bebas Neue"', letterSpacing: 4 }} fill="#0A1020" stroke="none">AI DATA CENTER</text>
    </g>
    {/* # the giant cable + plug between them, sparking */}
    <path d="M470 1360 Q540 1240 600 1300" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
    <path d="M470 1360 Q540 1240 600 1300" fill="none" stroke="#2A2F3A" strokeWidth={26} strokeLinecap="round" />
    <P id="lightning" x={540} y={1190} s={150} r={-10} />
    {/* # Japan = its flag (instantly readable), glowing, with the 2030 number */}
    <Glow id="ap1j" x={800} y={830} r={240} color="#FFFFFF" opacity={0.35} />
    <g transform="rotate(-6 800 820)" strokeLinejoin="round"><rect x={660} y={730} width={280} height={180} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
      <circle cx={800} cy={820} r={54} fill="#BC002D" /></g>
    <Stamp x={800} y={950} t="2030: 945 TWh" size={58} fill="#FFFFFF" ring={INK} r={-6} />
    {/* # our hero: one tiny question on his phone */}
    <Person pose="phone" face="shocked" x={300} y={1720} head={90} />
    <Head p="white-lime" lines={[{ t: 'MORE POWER', size: 200 }, { t: 'THAN JAPAN?', size: 200 }]} x={540} y={270} />
  </g>
))

// ============================================================ 12 — Why billionaires take a $1 salary (owner 2026-11-17)
// # Mark Zuckerberg (approved Famous drawing) holds up a tiny $1 paycheck in front of a towering stack of
// # Meta share certificates — 342.5 million shares; a $1 rise per share = $342M (facts.json c_shares / c_per1)
const Cert: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    <rect x={-190} y={-46} width={380} height={92} rx={8} fill="#F4ECD4" stroke={INK} strokeWidth={7} />
    <rect x={-176} y={-34} width={352} height={68} rx={5} fill="none" stroke="#B8945A" strokeWidth={4} />
    <path d="M-100 0 C-120 -26 -150 -26 -150 0 C-150 26 -120 26 -100 0 C-80 -26 -50 -26 -50 0 C-50 26 -80 26 -100 0 Z" fill="none" stroke="#0866FF" strokeWidth={9} />
    <text x={60} y={14} textAnchor="middle" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }} fill="#5A4420">META SHARES</text>
  </g>
)
const SALARY1 = pair('Why Billionaires Take a $1 Salary', 'sal1', 'Mark Zuckerberg in his grey T-shirt holds up a tiny $1 paycheck, in front of a towering, glowing stack of Meta share certificates tagged 342M SHARES: "$1 SALARY. BILLIONS IN SHARES."', () => (
  <g>
    <Bg c="tall" id="sl1" top="#14583E" bottom="#03180F" rays={{ x: 720, y: 900, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Glow id="sl1g" x={760} y={1000} r={480} color="#FFD45A" opacity={0.45} />
    <Ground y={1560} c="#062A1C" />
    {/* # the tower of share certificates, slightly messy, rising out of frame-top area */}
    {Array.from({ length: 13 }, (_, k) => <Cert key={k} x={770 + ((k * 37) % 50) - 25} y={1520 - k * 64} r={((k * 53) % 9) - 4} />)}
    <Stamp x={770} y={680} t="342M SHARES" size={84} fill="#FFFFFF" ring={INK} r={-5} />
    {/* # Zuckerberg (approved drawing), blank stare */}
    <Famous who="zuck" x={300} y={1450} s={0.6} />
    {/* # his arm raising the tiny $1 paycheck */}
    <g strokeLinejoin="round" stroke={INK}>
      <path d="M470 1660 Q520 1480 500 1330 L430 1320 Q450 1480 400 1660 Z" fill="#8C929B" strokeWidth={9} />
      <path d="M430 1320 Q420 1270 450 1250 L510 1250 Q530 1280 500 1330 Z" fill="#F7D6BE" strokeWidth={8} />
    </g>
    <g transform="rotate(-10 470 1190)"><rect x={380} y={1140} width={180} height={96} rx={8} fill="#7CCB7A" stroke={INK} strokeWidth={7} />
      <text x={470} y={1214} textAnchor="middle" style={{ font: '400 80px "Bebas Neue"' }} fill="#1E5A2A">$1</text></g>
    {/* # a dark wooden desk in front hides where his body ends */}
    <rect x={-20} y={1600} width={1120} height={340} fill="#3A2414" stroke={INK} strokeWidth={10} />
    <rect x={-20} y={1600} width={1120} height={36} fill="#5A3A20" stroke={INK} strokeWidth={8} />
    <Head p="cream-red" lines={[{ t: '$1 SALARY.', size: 210 }, { t: 'BILLIONS IN SHARES.', size: 120 }]} x={540} y={270} />
  </g>
))

// ============================================================ 13 — Why prices end in .99 (owner 2026-11-17, redo: "the video is about why prices end in .99")
// # The video's core idea (left-digit bias): $4.99 is only 1¢ less than $5.00, but your brain reads the left digit first,
// # so it feels like "$4". Supermarket shelf full of .99 tags; two giant shelf tags in front — "$4.99" with a huge 4 and a
// # tiny faded .99, next to a plain "$5.00"; our hero thinks "$4!"; a small stamp says they're only 1¢ apart.
const ShelfTag: React.FC<{ x: number; y: number; r: number; w: number; children: React.ReactNode }> = ({ x, y, r, w, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    <rect x={-w / 2} y={-150} width={w} height={300} rx={22} fill="#FFE04A" stroke={INK} strokeWidth={10} />
    <rect x={-w / 2} y={-150} width={w} height={56} rx={22} fill="#E0242A" stroke={INK} strokeWidth={10} />
    <text x={0} y={-108} textAnchor="middle" style={{ font: '400 42px "Bebas Neue"', letterSpacing: 6 }} fill="#FFFFFF">PRICE</text>
    {children}
  </g>
)
const NINETY9 = pair("Why Prices End in .99 (It's Not About the Cent)", 'p99', 'A supermarket shelf full of .99 tags; in front, two giant yellow shelf tags — "$4.99" with a huge 4 and a tiny faded .99, beside a plain "$5.00"; a stamp says ONLY 1¢ APART; our hero thinks "$4!": "ONE CENT FOOLS YOUR BRAIN."', () => (
  <g>
    <Bg c="tall" id="p99" top="#1A7A84" bottom="#04262A" rays={{ x: 540, y: 1100, color: '#FFF4C8', o: 0.14 }} vig={0.35} />
    <Glow id="p99g" x={540} y={1180} r={480} color="#FFE7A0" opacity={0.4} />
    {/* # the shelves behind, every item tagged .99 */}
    {[790, 975].map((y, row) => <g key={y}>
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 + k * 165} y={y - 120 + ((k + row) % 3) * 16} width={130} height={120 - ((k + row) % 3) * 16} rx={8}
        fill={['#E8642A', '#3A8AD8', '#61BB46', '#C8407A', '#F2B632', '#8A5AC8'][(k + row * 2) % 6]} stroke={INK} strokeWidth={6} opacity={0.85} />)}
      <rect x={30} y={y} width={1020} height={26} fill="#C9D2DC" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={78 + k * 165} y={y + 28} width={94} height={44} rx={6} fill="#FFE04A" stroke={INK} strokeWidth={4} />
        <text x={125 + k * 165} y={y + 64} textAnchor="middle" style={{ font: '400 38px "Bebas Neue"' }} fill="#1A1A1A">{['1', '2', '3', '7', '9', '4'][(k + row) % 6]}.99</text></g>)}
    </g>)}
    <Ground y={1560} c="#06343A" />
    {/* # the two giant tags */}
    <ShelfTag x={300} y={1230} r={-6} w={420}>
      <text x={-30} y={110} textAnchor="middle" style={{ font: '400 250px "Bebas Neue"' }} fill="#111111">$4</text>
      <text x={130} y={20} textAnchor="middle" style={{ font: '400 90px "Bebas Neue"' }} fill="#111111" opacity={0.35}>.99</text>
    </ShelfTag>
    <ShelfTag x={800} y={1270} r={5} w={380}>
      <text x={0} y={90} textAnchor="middle" style={{ font: '400 190px "Bebas Neue"' }} fill="#111111">$5.00</text>
    </ShelfTag>
    <Stamp x={560} y={1100} t="ONLY 1¢ APART" size={64} fill="#FFFFFF" ring={INK} r={-4} />
    {/* # our hero, and what his brain sees */}
    <Person pose="think" face="thinking" x={560} y={1730} head={82} />
    <g strokeLinejoin="round" stroke={INK}>
      <circle cx={470} cy={1470} r={12} fill="#FFFFFF" strokeWidth={5} /><circle cx={440} cy={1440} r={18} fill="#FFFFFF" strokeWidth={5} />
      <ellipse cx={330} cy={1500} rx={110} ry={70} fill="#FFFFFF" strokeWidth={7} />
      <text x={330} y={1532} textAnchor="middle" style={{ font: '400 96px "Bebas Neue"' }} fill="#E0242A" stroke="none">$4!</text>
    </g>
    <Head p="white-gold" lines={[{ t: 'ONE CENT', size: 220 }, { t: 'FOOLS YOUR BRAIN', size: 140 }]} x={540} y={270} />
  </g>
))

export const SHORTS1116: V2[] = [...NIKE, ...WAYNE, ...TSMC, ...FERRARI, ...PIZZA, ...BLOCK, ...MSAPPLE, ...GOLD, ...IKEA, ...GOOGAPPLE, ...AIPOWER, ...SALARY1, ...NINETY9]
// # cover id (-fb version) for each job's metadata.json
export const SHORTS1116_JOB: Record<string, string> = {
  '20261112-1854': 'v2-nk46-fb', '20261113-2238': 'v2-wy800-fb', '20261113-2322': 'v2-ts1-fb', '20261113-2347': 'v2-fr1-fb', '20261114-0159': 'v2-bp1-fb',
  '20261114-0225': 'v2-bb1-fb', '20261114-0250': 'v2-ma1-fb', '20261114-0312': 'v2-gr1-fb', '20261114-0337': 'v2-ik1-fb',
}
