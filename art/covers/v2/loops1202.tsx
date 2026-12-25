// ============================================================
// COVERS — the 7 Loop Shorts (owner 2026-12-02: "package those videos with cc v2 cover style MIX").
// MIX style at the index-$100 bar: one clear mini-story, our small full-body cast reacting to it,
// a contrast element, and the real numbers from each video on tags/stamps.
// Each is drawn once on 9:16 (key art inside y 240–1680) and wrapped by pair3 → -yt / -fb / -tt logo spots.
// Palettes from scripts/cover-palcheck.ts, logged in palette.ts (no repeats within 4).
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Bill, Coin, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person, Ground } from './shorts1117'

const BB = (x: number, y: number, t: string, size: number, fill: string, r = 0) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"`, letterSpacing: 2 }} fill={fill}>{t}</text>
// # a heap of gold coins (a mound with coins on it)
const CoinPile: React.FC<{ x: number; y: number; w: number; h: number; n?: number }> = ({ x, y, w, h, n = 26 }) => (
  <g>
    <path d={`M${x - w / 2} ${y} Q${x - w * 0.3} ${y - h * 0.9} ${x} ${y - h} Q${x + w * 0.3} ${y - h * 0.9} ${x + w / 2} ${y} Z`} fill="#D99A1E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {Array.from({ length: n }, (_, k) => { const u = ((k * 37) % 100) / 100 * 2 - 1, hy = h * (1 - Math.pow(Math.abs(u), 1.6)) * (((k * 53) % 100) / 100); return <Coin key={k} x={x + u * w * 0.42} y={y - 18 - hy * 0.9} r={26} /> })}
  </g>
)
// # a tall tower of stacked coins
const CoinTower: React.FC<{ x: number; base: number; top: number; w?: number }> = ({ x, base, top, w = 130 }) => (
  <g>
    {Array.from({ length: Math.floor((base - top) / 22) }, (_, i) => <ellipse key={i} cx={x} cy={base - i * 22} rx={w / 2} ry={16} fill={i % 2 ? '#F2B632' : '#E0A020'} stroke={INK} strokeWidth={5} />)}
    <ellipse cx={x} cy={top} rx={w / 2} ry={16} fill="#FFE58A" stroke={INK} strokeWidth={6} />
  </g>
)
// # a big reaching hand with a sleeve + a label tag (a taker)
const Taker: React.FC<{ x: number; y: number; rot: number; sleeve: string; tag: string; tagX: number; tagY: number }> = ({ x, y, rot, sleeve, tag, tagX, tagY }) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(${rot})`} strokeLinejoin="round">
      <path d="M-46 40 L-56 900 L56 900 L44 40 Z" fill={sleeve} stroke={INK} strokeWidth={8} />
      <rect x={-52} y={28} width={100} height={30} rx={10} fill="#EEF3FA" stroke={INK} strokeWidth={6} />
      {[-30, -10, 10, 30].map((dx, k) => <rect key={k} x={dx - 10} y={-60} width={20} height={62} rx={10} fill="#1E2F55" stroke={INK} strokeWidth={5} />)}
      <ellipse cx={0} cy={6} rx={48} ry={40} fill="#1E2F55" stroke={INK} strokeWidth={6} />
      <Bill x={0} y={-50} s={0.5} r={10} />
    </g>
    <Sign x={tagX} y={tagY} w={tag.length * 34 + 60} h={74} bg="#FFFFFF" t={tag} fg="#C62828" size={52} />
  </g>
)

// ============================================================ 1 — 1 Income vs 5 Incomes
const PIPES = pair3('1 Income vs 5 Incomes', 'lp-pipes', 'Split: left, the buyer under ONE grey JOB pipe that a giant LAYOFF scissors is snipping — his jar empty; right, our hero under FIVE coloured pipes pouring coins onto a big pile, smiling. "ONE SNIP. $0."', () => (
  <g>
    <Bg c="tall" id="lpp" top="#8ED0F0" bottom="#D8F0FA" vig={0.2} />
    <Ground y={1560} c="#5E9AC8" line="#FFFFFF" />
    <rect x={536} y={600} width={8} height={960} fill={INK} opacity={0.25} />
    {/* # left: one grey pipe, scissors cutting it */}
    <rect x={190} y={760} width={70} height={320} fill="#9AA4B2" stroke={INK} strokeWidth={8} />
    <rect x={170} y={1060} width={110} height={50} rx={10} fill="#7E8896" stroke={INK} strokeWidth={8} />
    {BB(225, 900, 'JOB', 52, '#2A2F38', -90)}
    <g transform="translate(340 900) rotate(-20)" strokeLinejoin="round">
      <path d="M-160 -14 L40 -4 L40 4 L-160 14 Z" fill="#DDE4EC" stroke={INK} strokeWidth={7} />
      <path d="M-160 30 L40 6 L40 14 L-150 54 Z" fill="#C9D3DE" stroke={INK} strokeWidth={7} />
      <circle cx={70} cy={-30} r={34} fill="none" stroke="#E5484D" strokeWidth={18} /><circle cx={70} cy={40} r={34} fill="none" stroke="#E5484D" strokeWidth={18} />
    </g>
    <Sign x={230} y={700} w={300} h={80} bg="#E5484D" t="LAYOFF" size={60} r={-4} />
    <path d={`M150 1500 L150 1380 L300 1380 L300 1500 Z`} fill="#DFF3FA" fillOpacity={0.6} stroke={INK} strokeWidth={8} />
    <Person who="buyer" pose="shock" face="shocked" x={300} y={1600} head={96} />
    <Stamp x={110} y={1230} t="$0" size={120} fill="#E5484D" r={-6} />
    {/* # right: five coloured pipes pouring onto a big pile */}
    {['#E5484D', '#F2B632', '#57C27A', '#3FA0E8', '#A070E8'].map((c, k) => <g key={k}>
      <rect x={600 + k * 92} y={720 + (k % 2) * 40} width={64} height={260} fill={c} stroke={INK} strokeWidth={8} />
      <rect x={588 + k * 92} y={960 + (k % 2) * 40} width={88} height={44} rx={10} fill={c} stroke={INK} strokeWidth={8} />
      <Coin x={632 + k * 92} y={1060 + (k % 2) * 40} r={24} /><Coin x={632 + k * 92} y={1130 + (k % 2) * 30} r={22} />
    </g>)}
    <CoinPile x={800} y={1560} w={460} h={240} n={30} />
    <Person who="hero" pose="celebrate" face="smiling" x={940} y={1600} head={96} />
    <Head p="white-orange" lines={[{ t: 'ONE SNIP.', size: 165 }, { t: '$0.', size: 190 }]} x={540} y={270} />
  </g>
))

// ============================================================ 2 — How Your Salary Works
const SALARY = pair3('How Your Salary Works', 'lp-salary', 'A tower: our hero cranks a wheel at the bottom; every coin shoots up a pipe to the BOSS lounging on a giant pile at the top; the manager in the middle keeps 3; one coin drops back down to YOU. Tags BOSS / MANAGER 3 / YOU 1. "YOU GET 1."', () => (
  <g>
    <Bg c="tall" id="lps" top="#3A2A5A" bottom="#1A1230" glow={{ x: 760, y: 700, r: 420, color: '#FFC23A', o: 0.35 }} vig={0.35} />
    {/* # three floors */}
    {[[700, 1000, '#5A4A80'], [1020, 1320, '#4A3E6A'], [1340, 1640, '#3A3058']].map(([a, b, c], k) => <rect key={k} x={60} y={Number(a)} width={960} height={Number(b) - Number(a)} rx={10} fill={String(c)} stroke={INK} strokeWidth={8} />)}
    {/* # the pipe up the right side */}
    <rect x={930} y={720} width={60} height={900} fill="#9AA4B2" stroke={INK} strokeWidth={8} />
    {[1520, 1380, 1240, 1100, 960, 820].map((y, k) => <Coin key={k} x={960} y={y} r={22} />)}
    {/* # top: the boss on his pile */}
    <CoinPile x={600} y={1000} w={520} h={200} n={32} />
    <Person who="investor" pose="armsCrossed" face="smug" x={600} y={840} head={66} />
    <Sign x={260} y={790} w={200} h={70} bg="#F2B632" t="BOSS" fg={INK} size={56} />
    {/* # middle: the manager keeps 3 */}
    <Person who="buyer" pose="hold" face="smug" x={330} y={1310} head={68} hold={(h) => <g>{[0, 1, 2].map((k) => <Coin key={k} x={h.x + 20} y={h.y - 10 - k * 18} r={24} />)}</g>} />
    <Sign x={640} y={1130} w={330} h={70} bg="#FFFFFF" t="MANAGER: 3" fg="#2A1E44" size={54} />
    {/* # bottom: you crank, get 1 */}
    <g transform="translate(700 1530)"><circle r={80} fill="#C9CED6" stroke={INK} strokeWidth={8} />{[0, 1, 2, 3].map((k) => <line key={k} x1={0} y1={0} x2={Math.cos(k * Math.PI / 2 + 0.4) * 80} y2={Math.sin(k * Math.PI / 2 + 0.4) * 80} stroke={INK} strokeWidth={10} />)}<circle r={16} fill={INK} /></g>
    <Person who="hero" pose="carryHeavy" face="worried" x={420} y={1630} head={70} />
    <Coin x={540} y={1420} r={34} />
    <Sign x={240} y={1420} w={220} h={70} bg="#57C27A" t="YOU: 1" fg={INK} size={54} />
    <Head p="white-lime" lines={[{ t: 'YOU MAKE IT.', size: 140 }, { t: 'YOU GET 1.', size: 165 }]} x={540} y={265} />
  </g>
))

// ============================================================ 3 — How Inflation Works
const INFL = pair3('How Inflation Works', 'lp-infl', 'A money printer spews banknotes onto a bakery counter; the same loaf sits under a price board flipped $1 → $4; our hero holds out a $1 note and gets one slice. "SAME BREAD. $4."', () => (
  <g>
    <Bg c="tall" id="lpi" top="#1E6A6A" bottom="#0E3434" rays={{ x: 300, y: 760, color: '#9FDB95', o: 0.12 }} vig={0.35} />
    <Ground y={1560} c="#0E2E2E" />
    {/* # the money printer (left, up) */}
    <g strokeLinejoin="round">
      <rect x={70} y={760} width={420} height={260} rx={14} fill="#2F5E4C" stroke={INK} strokeWidth={9} />
      <circle cx={180} cy={750} r={60} fill="#C2CAD6" stroke={INK} strokeWidth={8} /><circle cx={380} cy={750} r={60} fill="#C2CAD6" stroke={INK} strokeWidth={8} />
      <rect x={110} y={860} width={340} height={70} rx={10} fill="#18342A" stroke={INK} strokeWidth={6} />
      {BB(280, 912, 'MONEY PRINTER', 54, '#F6C445')}
    </g>
    {[[560, 840, -20], [640, 930, 14], [530, 1050, 30], [720, 1020, -10], [610, 1120, 24], [770, 920, 40]].map(([x, y, r], k) => <Bill key={k} x={x} y={y} r={r} s={0.62} />)}
    {/* # the bakery counter + price board */}
    <rect x={520} y={1260} width={520} height={300} fill="#8A5232" stroke={INK} strokeWidth={9} />
    <rect x={520} y={1240} width={520} height={34} fill="#A8683E" stroke={INK} strokeWidth={7} />
    <path d="M640 1240 Q630 1150 780 1140 Q930 1150 920 1240 Z" fill="#D98A3E" stroke={INK} strokeWidth={8} />
    {[690, 760, 830].map((x) => <path key={x} d={`M${x} 1170 L${x + 30} 1205`} stroke="#F2B260" strokeWidth={10} strokeLinecap="round" />)}
    <g transform="rotate(-3 800 1040)"><rect x={640} y={980} width={340} height={150} rx={16} fill="#24382E" stroke={INK} strokeWidth={8} />
      {BB(730, 1080, '$1', 96, '#FFFFFF')}<line x1={680} y1={1080} x2={780} y2={1020} stroke="#E5484D" strokeWidth={12} strokeLinecap="round" />
      {BB(900, 1090, '$4', 120, '#FF8A70')}</g>
    {/* # our hero: $1 note out, one slice back */}
    <Person who="hero" pose="offer" face="shocked" x={300} y={1600} head={100} hold={(h) => <Bill x={h.x + 40} y={h.y - 20} s={0.55} />} />
    <g transform="translate(470 1350)"><path d="M-30 40 L-30 -8 Q-42 -44 0 -44 Q42 -44 30 -8 L30 40 Z" fill="#D98A3E" stroke={INK} strokeWidth={7} /><path d="M-20 34 L-20 -8 Q-28 -32 0 -32 Q28 -32 20 -8 L20 34 Z" fill="#FBE6B8" /></g>
    <Sign x={470} y={1470} w={210} h={60} bg="#FFFFFF" t="1 SLICE" fg="#C62828" size={46} />
    <Head p="cream-red" lines={[{ t: 'SAME BREAD.', size: 160 }, { t: '4× PRICE.', size: 180 }]} x={540} y={270} />
  </g>
))

// ============================================================ 4 — Payday to Broke in 3 Days
const PAYDAY = pair3('Payday to Broke in 3 Days', 'lp-payday', 'Our hero holds a fan of cash on PAYDAY while five big hands reach in from every side — RENT, BILLS, FOOD, CARD, SUBS — grabbing notes; a calendar reads DAY 3 and the bank shows $0. "$2,400 → $0".', () => (
  <g>
    <Bg c="tall" id="lpd" top="#F6C8A0" bottom="#FFE8D0" spot={{ x: 540, color: '#FFFFFF', o: 0.35 }} vig={0.25} />
    <Ground y={1580} c="#B9774E" line="#FFE0C0" />
    {/* # calendar + bank */}
    <g transform="translate(0 110) rotate(-4 250 700)"><rect x={130} y={560} width={240} height={280} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><rect x={120} y={540} width={260} height={50} rx={10} fill="#D9473A" stroke={INK} strokeWidth={7} />
      {BB(250, 640, 'DAY', 46, '#8A7A8A')}{BB(250, 800, '3', 170, '#C62828')}</g>
    <g transform="translate(-50 90) rotate(3 820 700)"><rect x={660} y={600} width={330} height={190} rx={22} fill="#14101C" stroke={INK} strokeWidth={8} />
      {BB(825, 660, 'BANK BALANCE', 40, '#B8AEC8')}{BB(825, 770, '$0', 130, '#FF5A4E')}</g>
    {/* # the hands reaching in */}
    <Taker x={300} y={1080} rot={130} sleeve="#B8C0CA" tag="RENT" tagX={160} tagY={1020} />
    <Taker x={790} y={1120} rot={-115} sleeve="#FFD24A" tag="BILLS" tagX={950} tagY={1040} />
    <Taker x={250} y={1300} rot={95} sleeve="#FF9A4A" tag="FOOD" tagX={120} tagY={1420} />
    <Taker x={830} y={1290} rot={-95} sleeve="#E8473C" tag="CARD" tagX={960} tagY={1440} />
    {/* # our hero in the middle, cash fanned out, panicking */}
    <Glow id="lpdg" x={540} y={1300} r={260} color="#FFFFFF" opacity={0.5} />
    <Person who="hero" pose="holdUp" face="shocked" x={540} y={1640} head={104} />
    {[[460, 1150, -30], [540, 1120, 0], [620, 1150, 30]].map(([x, y, r], k) => <Bill key={k} x={x} y={y} r={r} s={0.55} />)}
    <Head p="white-cyan" lines={[{ t: '$2,400', size: 170 }, { t: '→ $0', size: 190 }]} x={540} y={270} />
  </g>
))

// ============================================================ 5 — Your Whole Working Life
const LIFE = pair3('Your Whole Working Life', 'lp-life', 'Our grey-haired hero (AGE 65 board behind) holds up one tiny gold watch, worried; behind him the boss laughs on a yacht over a mountain of coins. "43 YEARS. 1 WATCH."', () => (
  <g>
    <Bg c="tall" id="lpl" top="#5A1E2A" bottom="#2A0E16" glow={{ x: 760, y: 900, r: 460, color: '#FFC23A', o: 0.35 }} vig={0.35} />
    {/* # the sea + the boss's yacht on a coin mountain */}
    <rect x={0} y={1180} width={1080} height={400} fill="#2E6AA8" stroke={INK} strokeWidth={8} />
    <CoinPile x={760} y={1210} w={620} h={260} n={40} />
    <g transform="translate(760 960)" strokeLinejoin="round">
      <path d="M-250 -50 L250 -50 L200 10 L-210 10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <path d="M-150 -50 L-125 -100 L140 -100 L175 -50 Z" fill="#EEF3FA" stroke={INK} strokeWidth={8} />
      {[-100, -40, 20, 80].map((dx) => <rect key={dx} x={dx} y={-88} width={40} height={24} rx={5} fill="#2E8AC8" stroke={INK} strokeWidth={4} />)}
      <path d="M-210 -14 L200 -14" stroke="#F6C445" strokeWidth={8} />
    </g>
    <Person who="investor" pose="celebrate" face="smiling" x={760} y={870} head={60} />
    <Sign x={950} y={760} w={170} h={64} bg="#3A4E9A" t="BOSS" size={50} />
    {/* # AGE 65 board */}
    <g transform="translate(0 80) rotate(-3 220 720)"><rect x={90} y={600} width={260} height={250} rx={16} fill="#1E2430" stroke={INK} strokeWidth={8} />
      {BB(220, 660, 'AGE', 50, '#B8C2D0')}{BB(220, 820, '65', 170, '#FF8A70')}</g>
    {/* # our old hero with the watch */}
    <Ground y={1580} c="#3A1820" />
    <Glow id="lplg" x={330} y={1320} r={240} color="#FFE7A8" opacity={0.4} />
    <Person who="heroOld" pose="holdUp" face="worried" x={330} y={1640} head={104} />
    <g transform="translate(330 1080)"><path d="M-12 -50 L12 -50 L12 50 L-12 50 Z" fill="#6A3A22" stroke={INK} strokeWidth={5} /><circle r={34} fill="#F6C445" stroke={INK} strokeWidth={6} /><circle r={23} fill="#FFFBEE" stroke={INK} strokeWidth={3} /><path d="M0 0 L0 -15 M0 0 L11 5" stroke={INK} strokeWidth={5} /></g>
    <Sign x={330} y={960} w={150} h={60} bg="#FFFFFF" t="YOU" fg="#2B8FE0" size={48} />
    <Head p="sky-white" lines={[{ t: '43 YEARS.', size: 165 }, { t: '1 WATCH.', size: 185 }]} x={540} y={270} />
  </g>
))

// ============================================================ 6 — Same Salary. Different Future.
const SAME = pair3('Same Salary Different Future', 'lp-same', 'Three people on one ground line, each got the same $3,000: POOR on a pile of boxes (iPhone, PS5) with BANK $0; MIDDLE beside a barrel SAVED $15,000 with a red inflation arrow; RICH standing on a giant coin tower, arms crossed. "SAME $3,000. 3 FUTURES."', () => (
  <g>
    <Bg c="tall" id="lpm" top="#C8A040" bottom="#F2DCA0" spot={{ x: 860, color: '#FFFFFF', o: 0.4 }} vig={0.25} />
    <Ground y={1580} c="#8A6A2A" line="#F2DCA0" />
    {/* # poor: pile of boxes, $0 */}
    {[[90, 1580], [220, 1580], [155, 1490], [90, 1400], [230, 1440]].map(([x, y], k) => <g key={k}><rect x={Number(x) - 60} y={Number(y) - 90} width={120} height={90} rx={6} fill="#E2B07A" stroke={INK} strokeWidth={6} /><rect x={Number(x) - 60} y={Number(y) - 90} width={120} height={18} fill="#C8925A" stroke={INK} strokeWidth={4} /></g>)}
    {BB(90, 1530, 'IPHONE', 34, '#4A2A10')}{BB(220, 1530, 'PS5', 40, '#4A2A10')}{BB(155, 1440, 'TV', 40, '#4A2A10')}
    <Person who="buyer" pose="shrug" face="worried" x={180} y={1330} head={74} />
    <Sign x={180} y={1010} w={210} h={74} bg="#FFFFFF" t="BANK $0" fg="#C62828" size={52} />
    {/* # middle: the barrel + inflation */}
    <g><path d="M410 1580 Q395 1480 410 1390 L560 1390 Q575 1480 560 1580 Z" fill="#5A6070" stroke={INK} strokeWidth={8} /><ellipse cx={485} cy={1390} rx={75} ry={18} fill="#3A3E4A" stroke={INK} strokeWidth={6} />
      <rect x={420} y={1440} width={130} height={70} rx={8} fill="#F4F0E6" stroke={INK} strokeWidth={5} />{BB(485, 1468, 'SAVED', 26, '#5A6070')}{BB(485, 1500, '$15,000', 34, '#2E6B3A')}</g>
    <Person who="hero" pose="think" face="worried" x={500} y={1360} head={74} />
    <path d="M620 1080 L700 1180 L740 1140 L810 1290" fill="none" stroke="#E5484D" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M770 1290 L815 1300 L815 1250" fill="none" stroke="#E5484D" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    {BB(700, 1060, 'INFLATION', 46, '#C62828')}
    {/* # rich: on the coin tower */}
    <CoinTower x={900} base={1570} top={960} w={170} />
    <Person who="investor" pose="armsCrossed" face="smug" x={900} y={970} head={70} />
    <Sign x={900} y={1640} w={220} h={70} bg="#3A4E9A" t="INVESTED" size={50} />
    <Head p="white-lilac" lines={[{ t: 'SAME $3,000.', size: 150 }, { t: '3 FUTURES.', size: 170 }]} x={540} y={265} />
  </g>
))

// ============================================================ 7 — While They Slept
const NIGHT = pair3('While They Slept', 'lp-night', 'Night bedroom: two beds asleep with tags BANK −$8,923 and $1,350; the owner also asleep, smiling, next to a giant cash tower "$2,312,800" growing out of a money bag; moon + clock at 7:00. "SAME NIGHT. $2.3M."', () => (
  <g>
    <Bg c="tall" id="lpn" top="#2A1E4A" bottom="#120C24" vig={0.35} />
    {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={60 + ((k * 137) % 960)} cy={520 + ((k * 71) % 300)} r={3 + (k % 3)} fill="#FFFFFF" opacity={0.6} />)}
    <g transform="translate(120 690) scale(0.7)"><circle r={60} fill="#FFF4C8" stroke={INK} strokeWidth={6} /><circle cx={26} cy={-18} r={54} fill="#2A1E4A" /></g>
    <g transform="translate(240 690) scale(0.6)"><circle r={66} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><line x1={0} y1={0} x2={0} y2={-46} stroke={INK} strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={34} stroke="#E8473C" strokeWidth={6} strokeLinecap="round" /><circle r={7} fill={INK} /></g>
    {BB(390, 708, '7:00 AM', 50, '#FFFFFF')}
    <Ground y={1600} c="#1E1636" />
    {/* # three beds stacked like floors: poor, middle, owner */}
    {[[960, '#E85A8A', 'BANK −$8,923', '#C62828', 'buyer'], [1210, '#E8B84A', 'BANK $1,350', '#8A6A2A', 'hero'], [1460, '#2E9A5A', 'THE OWNER', '#1E7A44', 'owner']].map(([y, sheet, tag, tc, who], k) => {
      const Y = Number(y)
      return <g key={k} strokeLinejoin="round">
        <rect x={60} y={Y - 100} width={22} height={120} rx={6} fill="#3A2440" stroke={INK} strokeWidth={6} />
        <rect x={80} y={Y - 30} width={460} height={60} rx={10} fill="#F4F0E6" stroke={INK} strokeWidth={7} />
        <ellipse cx={150} cy={Y - 40} rx={60} ry={24} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <circle cx={150} cy={Y - 70} r={36} fill={who === 'hero' ? '#1E2F55' : '#1F2B4A'} stroke={INK} strokeWidth={5} />
        <path d={`M140 ${Y - 74} q8 6 16 0 M162 ${Y - 74} q8 6 16 0`} fill="none" stroke="#FFFFFF" strokeWidth={4} />
        <path d={`M200 ${Y - 40} Q350 ${Y - 120} 540 ${Y - 60} L540 ${Y + 30} L200 ${Y + 30} Z`} fill={String(sheet)} stroke={INK} strokeWidth={7} />
        {BB(250, Y - 110, 'Z z z', 44, '#FFFFFF')}
        <Sign x={400} y={Y - 160} w={String(tag).length * 22 + 50} h={58} bg="#FFFFFF" t={String(tag)} fg={String(tc)} size={42} />
      </g>
    })}
    {/* # the owner's cash tower */}
    <Glow id="lpng" x={830} y={1200} r={300} color="#7CFF9E" opacity={0.35} />
    {Array.from({ length: 28 }, (_, i) => <rect key={i} x={760} y={1500 - i * 24} width={150} height={20} rx={4} fill={i % 2 ? '#9FDB95' : '#7CC878'} stroke={INK} strokeWidth={4} />)}
    <path d="M730 1600 Q712 1500 780 1470 L890 1470 Q958 1500 940 1600 Z" fill="#C8925A" stroke={INK} strokeWidth={8} />
    {BB(835, 1570, '$', 80, '#5A3A1A')}
    {[[790, 790, -20], [880, 760, 25], [835, 720, 5]].map(([x, y, r], k) => <Bill key={k} x={x} y={y} r={r} s={0.45} />)}
    <Stamp x={810} y={860} t="$2,312,800" size={84} fill="#7CFF9E" r={-4} />
    <Head p="yellow-white" lines={[{ t: 'SAME NIGHT.', size: 165 }, { t: '$2.3M.', size: 190 }]} x={540} y={270} />
  </g>
))

export const LOOPS1202: V2[] = [...PIPES, ...SALARY, ...INFL, ...PAYDAY, ...LIFE, ...SAME, ...NIGHT]
