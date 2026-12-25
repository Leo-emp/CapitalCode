// ============================================================
// COVERS — the four 2026-12-06 loop Shorts (owner: covers must make people NEED the answer).
//   goal   "Same Salary, Same $100K Goal"   → "HE HIT $100K / WHILE ASLEEP"   (ink-yellow on purple)
//   degree "Degree vs Skills"               → "$80K DEBT OR / $220K EARNED?"   (white-mint on maroon)
//   effort "Same Target, Different Effort"  → "WHY 90% NEVER / HIT THE TARGET" (cream-red on green)
//   hours  "Same 24 Hours, Different Life"  → "WHAT YOU DO / AFTER 6 PM"       (white-orange on indigo)
// Neat-arrows rule (owner 2026-12-05): arrows identical, evenly placed, nothing messy round faces.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person, Ground } from './shorts1117'

const BB = (x: number, y: number, t: string, size: number, fill: string, r = 0) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"`, letterSpacing: 2 }} fill={fill}>{t}</text>

// # a target with rings; gold when hit
const Target: React.FC<{ x: number; y: number; r: number; gold?: boolean }> = ({ x, y, r, gold }) => <g>
  {gold && <Glow id={`tg${x}${y}`} x={x} y={y} r={r * 1.8} color="#FFE07A" opacity={0.8} />}
  <path d={`M${x - r * 0.75} ${y + r * 2.1} L${x} ${y} L${x + r * 0.75} ${y + r * 2.1}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
  <path d={`M${x - r * 0.75} ${y + r * 2.1} L${x} ${y} L${x + r * 0.75} ${y + r * 2.1}`} fill="none" stroke="#8A5A32" strokeWidth={13} strokeLinecap="round" />
  {[1, 0.78, 0.56, 0.34, 0.14].map((u, i) => <circle key={i} cx={x} cy={y} r={r * u} fill={gold ? (i % 2 ? '#FFF4C0' : '#F6C445') : (i % 2 ? '#FFFFFF' : '#E8473C')} stroke={INK} strokeWidth={i ? 6 : 10} />)}
</g>
// # one arrow pointing right, tip at (x, y)
const Arrow: React.FC<{ x: number; y: number; a?: number; s?: number }> = ({ x, y, a = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <line x1={-150} y1={0} x2={-20} y2={0} stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <line x1={-150} y1={0} x2={-20} y2={0} stroke="#E8D2A6" strokeWidth={7} strokeLinecap="round" />
    <path d="M-26 -14 L4 0 L-26 14 Z" fill="#B8BCC8" stroke={INK} strokeWidth={5} />
    <path d="M-150 0 L-166 -18 L-130 -18 L-120 0 Z M-150 0 L-166 18 L-130 18 L-120 0 Z" fill="#E8473C" stroke={INK} strokeWidth={4} />
  </g>
)
const Bow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-10 -120 Q50 0 -10 120" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
  <path d="M-10 -120 Q50 0 -10 120" fill="none" stroke="#B5703A" strokeWidth={13} strokeLinecap="round" />
  <path d="M-10 -120 L-60 0 L-10 120" fill="none" stroke="#F4F0E6" strokeWidth={4} />
</g>

// ============================================================ 1 — GOAL
const GOAL = pair3('Same Salary, Same $100K Goal', 'loop-goal', 'Purple night room: a big gold $100K target packed with arrows, three self-shooting bows (BUSINESS / INVEST / ASSETS) firing neat parallel arrows into it, while the investor sleeps in bed below. Hook: "HE HIT $100K / WHILE ASLEEP".', () => (
  <g>
    <Bg c="tall" id="lgl" top="#4A3A86" bottom="#1A1236" spot={{ x: 760, color: '#FFE07A', o: 0.3 }} vig={0.35} />
    <Ground y={1560} c="#2A1E4E" />
    <Target x={540} y={880} r={190} gold />
    {/* # arrows in the bullseye: a neat fan from below, same length, evenly spaced */}
    {[-30, -15, 0, 15, 30].map((d, k) => <Arrow key={k} x={540 + d} y={884} a={-90 + d * 0.6} s={1.0} />)}
    <Sign x={540} y={665} w={250} h={96} bg="#FFFFFF" t="$100K" fg="#C8302A" size={84} r={2} />
    {/* # three bows on stands aiming up, each with an arrow in flight */}
    {[['BUSINESS', 330], ['INVEST', 560], ['ASSETS', 790]].map(([t, x], k) => <g key={k}>
      <path d={`M${(x as number) - 46} 1420 L${x} 1300 L${(x as number) + 46} 1420`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <g transform={`rotate(-90 ${x} 1250)`}><Bow x={x as number} y={1250} s={0.62} /></g>
      <Sign x={x as number} y={1465} w={(t as string).length * 26 + 30} h={60} bg="#1C1626" t={t as string} fg="#FFE58A" size={44} />
      {k !== 1 && <Arrow x={(x as number) + (540 - (x as number)) * 0.55} y={1120} a={k === 0 ? -62 : -118} s={0.8} />}
      {k === 1 && <Arrow x={555} y={1130} a={-92} s={0.8} />}
    </g>)}
    {/* # the investor asleep in bed (face on the pillow, left) */}
    <g>
      <rect x={60} y={1580} width={960} height={110} rx={16} fill="#5A3A28" stroke={INK} strokeWidth={8} />
      <rect x={40} y={1480} width={44} height={230} rx={12} fill="#5A3A28" stroke={INK} strokeWidth={8} />
      <ellipse cx={190} cy={1560} rx={100} ry={36} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <g transform="translate(540 1566) rotate(-90)"><Person who="investor" pose="idle" face="smiling" x={0} y={0} head={84} /></g>
      <path d="M290 1556 Q640 1470 1000 1540 L1000 1610 L290 1610 Z" fill="#4A7AE0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2].map((j) => BB(90 + j * 34, 1450 - j * 56, 'Z', 50 + j * 18, '#FFFFFF'))}
    </g>
    <Head p="red-yellow" lines={[{ t: 'HE HIT $100K', size: 140 }, { t: 'WHILE ASLEEP', size: 140 }]} x={540} y={320} />
  </g>
))

// ============================================================ 2 — DEGREE
const DEGREE = pair3('Degree vs Skills', 'loop-degree', 'Two stacked rooms: top maroon DEGREE — the graduate in cap holding his diploma, buried in REJECTED letters, −$80,000; bottom blue SKILLS — the hero in a red CEO chair at a laptop, +$220,000. Hook: "$80K DEBT OR / $220K EARNED?".', () => (
  <g>
    <Bg c="tall" id="ldg" top="#8C3A4E" bottom="#4A1A28" vig={0.3} />
    {/* # bottom panel: SKILLS */}
    <rect x={0} y={1130} width={1080} height={790} fill="#3A78D0" stroke={INK} strokeWidth={10} />
    {BB(160, 1230, 'SKILLS', 90, '#FFFFFF')}
    <Sign x={800} y={1220} w={420} h={110} bg="#1C1626" t="+$220,000" fg="#7CFF9E" size={96} r={-2} />
    <rect x={410} y={1260} width={250} height={330} rx={50} fill="#C8302A" stroke={INK} strokeWidth={9} />
    <Person who="hero" pose="thumbsUp" face="smiling" x={540} y={1760} head={96} />
    <rect x={250} y={1560} width={580} height={70} rx={8} fill="#A8743E" stroke={INK} strokeWidth={9} /><rect x={280} y={1630} width={520} height={300} fill="#8A5A2E" stroke={INK} strokeWidth={9} />
    {/* # top panel: DEGREE */}
    {BB(170, 760, 'DEGREE', 80, '#FFFFFF')}
    <Sign x={800} y={760} w={400} h={110} bg="#1C1626" t="−$80,000" fg="#FF6A7A" size={96} r={2} />
    {[[700, 1050, -14], [820, 1070, 12], [930, 1040, -6], [760, 980, 20], [880, 990, -18]].map(([x, y, r], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-60} y={-78} width={120} height={156} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <g transform="rotate(-18)"><rect x={-58} y={-6} width={116} height={40} rx={6} fill="none" stroke="#D93A30" strokeWidth={6} />{BB(0, 26, 'REJECTED', 34, '#D93A30')}</g>
    </g>)}
    <Person who="buyer" pose="shock" face="shocked" x={330} y={1120} head={92} />
    {/* # cap on his head */}
    <g transform="translate(336 718) scale(1.15)"><path d="M-70 0 L0 -24 L70 0 L0 24 Z" fill="#2A2436" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M0 0 L46 10 L46 40" fill="none" stroke="#F6C445" strokeWidth={5} /></g>
    <Head p="white-mint" lines={[{ t: '$80K DEBT OR', size: 128 }, { t: '$220K EARNED?', size: 128 }]} x={540} y={320} />
  </g>
))

// ============================================================ 3 — EFFORT
const EFFORT = pair3('Same Target, Different Effort', 'loop-effort', 'Green range: the hero aims his bow at a big target; a neat grid of missed arrows round it and ONE arrow dead centre in the gold bullseye; counter SHOTS 38. Hook: "WHY 90% NEVER / HIT THE TARGET".', () => (
  <g>
    <Bg c="tall" id="lef" top="#2E9A5A" bottom="#0E3A20" spot={{ x: 780, color: '#FFE07A', o: 0.3 }} vig={0.35} />
    <Ground y={1580} c="#164A2C" />
    <Target x={790} y={1000} r={220} />
    {/* # misses: an even ring of identical arrows round the target */}
    {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 + 0.3; return <Arrow key={k} x={790 + Math.cos(a) * 300} y={1000 + Math.sin(a) * 300} s={0.62} /> })}
    <Arrow x={784} y={1000} s={1.1} />
    <Sign x={790} y={1520} w={300} h={84} bg="#1C1626" t="SHOTS: 38" fg="#7CFF9E" size={70} />
    <Person who="hero" pose="point" face="angry" x={250} y={1640} head={100} hold={(h) => <Bow x={h.x + 10} y={h.y} s={1.05} />} />
    <Head p="cream-red" lines={[{ t: 'WHY 90% NEVER', size: 128 }, { t: 'HIT THE TARGET', size: 128 }]} x={540} y={330} />
  </g>
))

// ============================================================ 4 — HOURS
const HOURS = pair3('Same 24 Hours, Different Life', 'loop-hours', 'Night, a big wall clock at 6 PM: left the owner slumped on an orange couch scrolling a phone (HOURS SCROLLED 10,950), right the hero at a desk laptop with a green tag $8,000 / MONTH. Hook: "WHAT YOU DO / AFTER 6 PM".', () => (
  <g>
    <Bg c="tall" id="lhr" top="#3A3A8A" bottom="#14143A" spot={{ x: 780, color: '#9AF0B0', o: 0.25 }} vig={0.35} />
    <Ground y={1560} c="#22224A" />
    {/* # the clock: 6 o'clock */}
    <g><circle cx={540} cy={720} r={120} fill="#FFFBEE" stroke={INK} strokeWidth={10} />
      <line x1={540} y1={720} x2={540} y2={640} stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <line x1={540} y1={720} x2={540} y2={790} stroke="#D93A30" strokeWidth={14} strokeLinecap="round" />
      {BB(540, 900, '6 PM', 80, '#FFFFFF')}</g>
    {/* # left: couch + phone */}
    <rect x={30} y={1230} width={470} height={180} rx={30} fill="#E07A3A" stroke={INK} strokeWidth={9} />
    <Person who="ownerHome" pose="hold" face="neutral" x={270} y={1560} head={86} hold={(h) => <g><ellipse cx={h.x} cy={h.y - 10} rx={60} ry={50} fill="#7AC8FF" opacity={0.4} /><rect x={h.x - 18} y={h.y - 36} width={36} height={64} rx={8} fill="#2A2A34" stroke={INK} strokeWidth={5} /></g>} />
    <rect x={30} y={1400} width={470} height={160} rx={20} fill="#C4622A" stroke={INK} strokeWidth={9} />
    <Sign x={265} y={1640} w={420} h={70} bg="#1C1626" t="10,950 HRS SCROLLED" fg="#FF8A9A" size={50} />
    {/* # right: desk + laptop */}
    <Person who="heroHome" pose="thumbsUp" face="smiling" x={800} y={1520} head={86} />
    <rect x={590} y={1360} width={440} height={60} rx={8} fill="#A8743E" stroke={INK} strokeWidth={9} />
    <rect x={620} y={1420} width={380} height={140} fill="#8A5A2E" stroke={INK} strokeWidth={9} />
    <g transform="translate(700 1360)"><path d="M-80 0 L80 0 L72 -10 L-72 -10 Z" fill="#5E6878" stroke={INK} strokeWidth={5} /><rect x={-70} y={-100} width={140} height={90} rx={10} fill="#C2CAD6" stroke={INK} strokeWidth={6} /></g>
    <Sign x={815} y={1640} w={400} h={70} bg="#173A24" t="$8,000 / MONTH" fg="#7CFF9E" size={54} />
    <Head p="white-orange" lines={[{ t: 'WHAT YOU DO', size: 132 }, { t: 'AFTER 6 PM', size: 150 }]} x={540} y={330} />
  </g>
))

export const LOOPS1206: V2[] = [...GOAL, ...DEGREE, ...EFFORT, ...HOURS]
