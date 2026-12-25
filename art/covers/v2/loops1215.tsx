// ============================================================
// COVERS — the three 2026-12-15 YOU-vs-FRIEND loop Shorts (MIX style: one clear mini-story,
// our cast full-body reacting, the video's own objects, a curiosity headline).
//   start "Same $300 a Month, Different Start"  → "WAITING 10 YEARS / COST $421,000"   (white-pink on green)
//   tenk  "Same $10,000, Different Choice"      → "SAME $10K. / 10 YEARS LATER?"       (white-lilac on orange)
//   asset "Same Paycheck, Asset vs Liability"   → "HE BUYS STUFF. / YOU BUY THIS."     (white-gold on blue)
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person, Ground } from './shorts1117'
import { Coin } from '../../diorama/loopkit/lk'
import { Bundle } from '../../diorama/loops1215/common'

// # a neat cash pile, `rows` high, `cols` wide
const Pile: React.FC<{ x: number; y: number; cols: number; rows: number; s?: number }> = ({ x, y, cols, rows, s = 1.6 }) => <g>
  {Array.from({ length: rows }, (_, r) => Array.from({ length: cols - (r % 2 ? 1 : 0) }, (_, c) =>
    <Bundle key={r + '-' + c} x={x + (c - (cols - 1 - (r % 2)) / 2) * 74 * s} y={y - r * 26 * s} s={s} />))}
</g>
// # a glass jar with a label, filled to `fill`
const Jar: React.FC<{ x: number; y: number; h: number; fill: number; label: string }> = ({ x, y, h, fill, label }) => {
  const w = h * 0.62, fh = (h - 40) * fill
  return <g>
    <rect x={x - w / 2} y={y - h + 30} width={w} height={h - 30} rx={40} fill="#DDEFF4" opacity={0.45} stroke={INK} strokeWidth={9} />
    <rect x={x - w / 2 + 14} y={y - 12 - fh} width={w - 28} height={fh} rx={22} fill="#6CC47A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.floor(fh / 30) }, (_, k) => <line key={k} x1={x - w / 2 + 24} x2={x + w / 2 - 24} y1={y - 28 - k * 30} y2={y - 28 - k * 30} stroke="#3E8E4A" strokeWidth={5} />)}
    <rect x={x - w / 2 + 26} y={y - h + 52} width={22} height={h - 110} rx={11} fill="#FFFFFF" opacity={0.5} />
    <rect x={x - w / 2 + 16} y={y - h} width={w - 32} height={40} rx={10} fill="#8A6A4A" stroke={INK} strokeWidth={7} />
    <Sign x={x} y={y - h * 0.55} w={w * 0.8} h={70} bg="#FFF8E6" t={label} fg="#2A1A10" size={54} />
  </g>
}

// ============================================================ 1 — START
const START = pair3('Same $300 a Month, Different Start', 'loop15-start', 'Green room: two jars, AGE 25 (tall, cash pile overflowing round it, the hero cheering) vs AGE 35 (short jar, small pile, the friend shocked). Hook: "WAITING 10 YEARS / COST $421,000".', () => (
  <g>
    <Bg c="tall" id="l15s" top="#3E9E7A" bottom="#16503E" spot={{ x: 320, color: '#B8FFC8', o: 0.3 }} vig={0.35} />
    <Ground y={1560} c="#1E5A46" />
    <Glow id="l15sg" x={300} y={1200} r={360} color="#B8FFC8" opacity={0.35} />
    <Pile x={300} y={1560} cols={5} rows={5} s={1.45} />
    <Jar x={300} y={1400} h={520} fill={0.92} label="AGE 25" />
    <Pile x={790} y={1560} cols={3} rows={2} s={1.3} />
    <Jar x={790} y={1460} h={330} fill={0.5} label="AGE 35" />
    {/* # coins arcing into the big jar */}
    {[[170, 760], [300, 700], [430, 760]].map(([x, y], k) => <Coin key={k} x={x} y={y} s={2.2} tilt={k === 1 ? 1 : 0.6} />)}
    <Person who="heroHome" pose="celebrate" face="smiling" x={560} y={1560} head={78} />
    <Person who="buyerHome" pose="shock" face="shocked" x={985} y={1560} head={78} flip />
    <Head p="white-pink" lines={[{ t: 'WAITING 10 YEARS', size: 112 }, { t: 'COST $421,000', size: 136 }]} x={540} y={360} />
  </g>
))

// ============================================================ 2 — TEN K
const Car: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-135 -32 L-135 -70 Q-130 -80 -110 -82 L-62 -84 L-32 -120 L45 -120 L82 -84 L125 -78 Q140 -72 140 -55 L140 -32 Z" fill="#E8473C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-135 -45 L140 -45 L140 -32 L-135 -32 Z" fill="#B8302A" />
  <path d="M-52 -86 L-27 -112 L2 -112 L2 -86 Z M10 -86 L10 -112 L40 -112 L66 -86 Z" fill="#BFE6FF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <rect x={128} y={-70} width={12} height={10} rx={3} fill="#FFF4B0" stroke={INK} strokeWidth={3} />
  {[-85, 85].map((wx) => <g key={wx}><circle cx={wx} cy={-33} r={33} fill="#2A2A34" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-33} r={15} fill="#D8DEE8" stroke={INK} strokeWidth={4} /></g>)}
  {[[-90, -130], [90, -125], [20, -145]].map(([sx, sy], i) => <path key={i} transform={`translate(${sx} ${sy})`} d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z" fill="#FFF4B0" stroke={INK} strokeWidth={2} />)}
</g>
const Tree: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-9 -45 Q-6 -100 -14 -150 L16 -150 Q8 -100 9 -45 Z" fill="#8A5A2E" stroke={INK} strokeWidth={5} />
  {[[0, -175, 52], [-40, -162, 38], [40, -162, 38], [-24, -205, 38], [26, -205, 38]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#4EB870' : '#5CC67C'} stroke={INK} strokeWidth={6} />)}
  {[[0, -175, 52], [-40, -162, 38], [40, -162, 38], [-24, -205, 38], [26, -205, 38]].map(([cx, cy, r], i) => <circle key={'h' + i} cx={cx} cy={cy} r={r - 4} fill={i % 2 ? '#4EB870' : '#5CC67C'} />)}
  {[[-40, -170], [-12, -205], [18, -208], [44, -170], [0, -160], [-26, -140], [26, -140]].map(([bx, by], i) => <Bundle key={i} x={bx} y={by + 12} s={0.5} r={(i * 23) % 30 - 15} />)}
  <path d="M-42 -50 L42 -50 L32 0 L-32 0 Z" fill="#C8703A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-46} y={-58} width={92} height={14} rx={5} fill="#D8844A" stroke={INK} strokeWidth={5} />
</g>
const TENK = pair3('Same $10,000, Different Choice', 'loop15-tenk', 'Warm orange split: left a shiny red car with a $10,000 tag and the friend proudly leaning on it; right the hero watering an INDEX FUND money tree, also tagged $10,000. Hook: "SAME $10K. / 10 YEARS LATER?".', () => (
  <g>
    <Bg c="tall" id="l15t" top="#E08A48" bottom="#8A3E14" spot={{ x: 780, color: '#FFE8A8', o: 0.3 }} vig={0.35} />
    <Ground y={1560} c="#6A2E10" />
    <line x1={540} y1={760} x2={540} y2={1560} stroke="#FFFFFF" strokeWidth={8} strokeDasharray="30 24" opacity={0.6} />
    <Person who="buyerHome" pose="thumbsUp" face="smiling" x={200} y={1500} head={72} />
    <Car x={270} y={1560} s={1.75} />
    <Sign x={270} y={1660} w={330} h={92} bg="#FFFFFF" t="$10,000" fg="#C8302A" size={82} r={-3} />
    <Glow id="l15tg" x={820} y={1160} r={300} color="#C8FFB0" opacity={0.4} />
    <Tree x={830} y={1560} s={2.1} />
    <Sign x={830} y={1660} w={330} h={92} bg="#173A24" t="$10,000" fg="#7CFF9E" size={82} r={3} />
    <Person who="heroHome" pose="offer" face="smiling" x={620} y={1560} head={72} />
    <Head p="white-lilac" lines={[{ t: 'SAME $10K.', size: 140 }, { t: '10 YEARS LATER?', size: 124 }]} x={540} y={360} />
  </g>
))

// ============================================================ 3 — ASSET vs LIABILITY
const JetSki: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-90 -20 L80 -20 Q105 -26 100 -55 L40 -66 L-78 -64 Q-96 -50 -90 -20 Z" fill="#F4F0E6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-91 -20 L80 -20 Q96 -24 100 -36 L-94 -36 Z" fill="#E8473C" />
  <path d="M-62 -66 Q-25 -86 12 -68" fill="#2A2A34" stroke={INK} strokeWidth={5} />
  <path d="M25 -66 L35 -100 M20 -100 L52 -100" stroke={INK} strokeWidth={8} strokeLinecap="round" />
</g>
const Vending: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-60} y={-300} width={120} height={300} rx={10} fill="#E8473C" stroke={INK} strokeWidth={7} />
  <rect x={-48} y={-284} width={68} height={190} rx={6} fill="#1E2A3A" stroke={INK} strokeWidth={5} />
  {Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => <rect key={r + '-' + c} x={-44 + c * 21} y={-276 + r * 46} width={16} height={30} rx={3} fill={['#F6C445', '#5AB0E8', '#6CC47A', '#FF8A3D'][(r + c) % 4]} stroke={INK} strokeWidth={2.5} />))}
  <rect x={28} y={-260} width={20} height={36} rx={4} fill="#2A2A34" stroke={INK} strokeWidth={3} />
  <rect x={-44} y={-70} width={88} height={28} rx={5} fill="#2A2A34" stroke={INK} strokeWidth={4} />
</g>
const House: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-60} y={-110} width={120} height={110} fill="#F4E2C0" stroke={INK} strokeWidth={6} />
  <path d="M-76 -108 L0 -170 L76 -108 Z" fill="#D9452B" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {[[-40, -90], [14, -90]].map(([wx, wy], i) => <rect key={i} x={wx} y={wy} width={26} height={26} fill="#FFE07A" stroke={INK} strokeWidth={3} />)}
  <rect x={-14} y={-52} width={28} height={52} fill="#8A5A2E" stroke={INK} strokeWidth={4} />
</g>
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; col: string }> = ({ x1, y1, x2, y2, col }) => {
  const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI
  return <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={14} strokeLinecap="round" />
    <path transform={`translate(${x2} ${y2}) rotate(${a})`} d="M10 0 L-30 -30 L-30 30 Z" fill={col} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
}
const ASSET = pair3('Same Paycheck, Asset vs Liability', 'loop15-asset', 'Blue split: left the friend with a jet ski and a gold watch, a red arrow + coins flying OUT of his wallet; right the hero beside a vending machine and a rented house, a green arrow + coins flying IN to his cash pile. Hook: "HE BUYS STUFF. / YOU BUY THIS."', () => (
  <g>
    <Bg c="tall" id="l15a" top="#3A86C8" bottom="#14305A" spot={{ x: 800, color: '#B8FFC8', o: 0.28 }} vig={0.35} />
    <Ground y={1560} c="#16304E" />
    <line x1={540} y1={760} x2={540} y2={1560} stroke="#FFFFFF" strokeWidth={8} strokeDasharray="30 24" opacity={0.55} />
    {/* # left: liabilities, money flies out */}
    <JetSki x={300} y={1560} s={2.0} />
    <Person who="buyerHome" pose="shock" face="shocked" x={150} y={1560} head={72} />
    <Arrow x1={230} y1={1080} x2={420} y2={900} col="#FF5A6E" />
    {[[330, 860], [430, 820], [470, 940]].map(([x, y], k) => <Coin key={k} x={x} y={y} s={1.9} tilt={0.5 + k * 0.2} />)}
    <Sign x={290} y={1660} w={400} h={88} bg="#3A1620" t="−$940/MO" fg="#FF8A96" size={76} r={-3} />
    {/* # right: assets, money flies in */}
    <Vending x={980} y={1560} s={1.0} />
    <House x={820} y={1560} s={1.0} />
    <Arrow x1={980} y1={900} x2={790} y2={1080} col="#57D27A" />
    {[[880, 880], [800, 960], [960, 980]].map(([x, y], k) => <Coin key={k} x={x} y={y} s={1.9} tilt={0.6 + k * 0.15} />)}
    <Person who="heroHome" pose="thumbsUp" face="smiling" x={640} y={1560} head={72} />
    <Sign x={810} y={1660} w={400} h={88} bg="#173A24" t="+$????/MO" fg="#7CFF9E" size={76} r={3} />
    <Head p="white-gold" lines={[{ t: 'HE BUYS STUFF.', size: 132 }, { t: 'YOU BUY THIS.', size: 140 }]} x={540} y={360} />
  </g>
))

export const LOOPS1215: V2[] = [...START, ...TENK, ...ASSET]
