// ============================================================
// COVERS — 9 long videos packaged 2026-11-16 (owner: "package them and create covers for them").
// SCENE or MIX style at the index-$100 quality bar; numbers from each video's facts.json;
// headline palettes from palette.ts (temp/palcheck.ts), logged in LOG.
// Layout rule for the automatic tall versions (igauto.tsx): headline on the LEFT, art on the RIGHT,
// so the TikTok / FB-IG adapter can stack them cleanly.
// ============================================================
import React from 'react'
import { Glow, CoverCanvas } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { Hero } from '../cast'
import { actorHeight } from '../../rig/Actor'
import { getPose, type PoseId, type ExpressionId } from '../../rig/pose'
import { v2, Bg, Canvas2, Sign, Stamp, Bill, Coin, P, Crash, INK, type V2 } from './kit'
import { Flying, Flame } from './scene'
import { Head } from './headline'
import { Famous } from './famous'

export const Person: React.FC<{ who?: string; pose: PoseId; face: ExpressionId; x: number; y: number; head: number; flip?: boolean; main?: boolean; hold?: (h: { x: number; y: number }) => React.ReactNode }> =
  ({ who = 'hero', pose, face, x, y, head, flip, main = true, hold }) => {
    const scale = head / (0.22 * actorHeight(getPose(pose), 1))
    return <Hero who={who} pose={pose} expression={face} x={x} y={y} scale={scale} flip={flip} main={main} hold={hold} />
  }

// # owner 2026-11-16: the automatic tall versions cut the art and crashed into the headline, so each long
// # cover is drawn once and laid out twice by hand: wide (headline left, art right) and tall (headline on top,
// # the art box scaled to fill the space below, feet line at y 1660, floor colour continued underneath).
export type Canvas = 'wide' | 'tall'
export type Box = [number, number, number, number] // # art region in wide coords: x0, y0, x1, feet-line y
export const Art: React.FC<{ c: Canvas; box: Box; floor: string; children: React.ReactNode }> = ({ c, box, floor, children }) => {
  if (c === 'wide') return <g>{children}</g>
  const [x0, y0, x1, y1] = box, k = Math.min(1020 / (x1 - x0), 980 / (y1 - y0))
  const tx = 540 - ((x0 + x1) / 2) * k, ty = 1660 - y1 * k
  return <g><rect x={0} y={1640} width={1080} height={280} fill={floor} /><g transform={`translate(${tx} ${ty}) scale(${k})`}>{children}</g></g>
}
// # headline: wide → left column at (x, y); tall → centred on top
export const H: React.FC<{ c: Canvas; p: string; lines: { t: string; size: number }[]; x: number; y: number }> = ({ c, p, lines, x, y }) =>
  c === 'wide' ? <Head p={p} lines={lines} x={x} y={y} /> : <Head p={p} lines={lines.map((l) => ({ ...l, size: Math.min(l.size * 0.86, 1900 / Math.max(4, l.t.length)) }))} x={540} y={250} />
const Logo: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(30 ${y})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
// # one drawing → wide YouTube cover + TikTok (-t, logo after crop) + FB/IG (-f, logo in the corner) tall covers
export const L3 = (title: string, id: string, concept: string, C: React.FC<{ c: Canvas }>): V2[] => [
  v2('long', title, id, concept, () => <Canvas2 c="wide"><C c="wide" /></Canvas2>),
  { ...v2('long', title, `${id}-t`, concept, () => <CoverCanvas canvas="tall" emblem="none"><C c="tall" /><Logo y={270} /></CoverCanvas>), canvas: 'tall' as const },
  { ...v2('long', title, `${id}-f`, concept, () => <CoverCanvas canvas="tall" emblem="none"><C c="tall" /><Logo y={30} /></CoverCanvas>), canvas: 'tall' as const },
]


// ============================================================ 1 — AI drinking water
const WATER = L3('How AI Uses Our Drinking Water', 'aw1', 'A glowing AI data center sucks a small town\'s water tower dry through a giant straw; the tower is tagged 29%; a dry tap drips one last drop in front: "AI IS THIRSTY".', ({ c }) => (
  <g>
    <Bg c={c} id="aw1" top="#2A8AD0" bottom="#0A2A50" rays={{ x: 1400, y: 560, color: '#BFF4FF', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[940, 120, 1880, 1060]} floor="#0E3050">
    <Glow id="aw1g" x={1500} y={560} r={520} color="#7FE8FF" opacity={0.4} />
    <rect x={0} y={860} width={1920} height={220} fill="#0E3050" stroke={INK} strokeWidth={8} />
    {/* # the small town's water tower (left of the art) */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M1010 860 L1040 560 M1170 860 L1140 560 M1030 700 L1150 700" fill="none" strokeWidth={10} />
      <path d="M990 440 L1190 440 L1200 580 L980 580 Z" fill="#6AB8E8" strokeWidth={10} />
      <path d="M980 440 Q1090 380 1200 440 Z" fill="#9AD0F0" strokeWidth={9} />
      {/* # almost empty: low water line */}
      <rect x={986} y={548} width={208} height={28} fill="#2A6AC0" stroke="none" opacity={0.8} />
    </g>
    <Stamp x={1090} y={500} t="29%" size={84} fill="#FFFFFF" ring={INK} r={-6} />
    {/* # the giant straw from the tower into the data center */}
    <path d="M1120 470 Q1300 250 1480 420" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" />
    <path d="M1120 470 Q1300 250 1480 420" fill="none" stroke="#FF5A8A" strokeWidth={28} strokeLinecap="round" />
    <path d="M1120 470 Q1300 250 1480 420" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="30 40" strokeLinecap="round" />
    {/* # the data center */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={1380} y={420} width={480} height={440} rx={12} fill="#1E2840" strokeWidth={10} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={1410 + (k % 4) * 112} y={470 + Math.floor(k / 4) * 120} width={88} height={92} rx={6} fill="#0A1020" strokeWidth={5} />)}
      {Array.from({ length: 36 }, (_, k) => <circle key={k} cx={1426 + (k % 12) * 37} cy={490 + Math.floor(k / 12) * 120} r={6} fill={k % 3 ? '#3DFFB0' : '#7FE8FF'} stroke="none" />)}
      <rect x={1450} y={370} width={340} height={60} rx={10} fill="#7FE8FF" strokeWidth={7} />
      <text x={1620} y={418} textAnchor="middle" style={{ font: '400 52px "Bebas Neue"', letterSpacing: 4 }} fill="#0A1020" stroke="none">AI DATA CENTER</text>
    </g>
    {/* # steam = water turning to vapour */}
    {[1450, 1560, 1680, 1790].map((x, k) => <path key={x} d={`M${x} 360 q-30 -40 0 -80 q30 -40 0 -80`} fill="none" stroke="#FFFFFF" strokeWidth={14} opacity={0.6} strokeLinecap="round" />)}
    {/* # the town's dry tap in front, one last drop */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M960 900 L1120 900 L1120 950 L1060 950 L1060 1000 L1010 1000 L1010 950 L960 950 Z" fill="#C9D2DC" strokeWidth={8} />
      <path d="M1035 1012 q14 24 0 36 q-14 -12 0 -36 Z" fill="#7FD3FF" strokeWidth={5} />
    </g>
    <Person pose="shock" face="shocked" x={1260} y={1060} head={80} />
    </Art>
    <H c={c} p="white-orange" lines={[{ t: 'AI IS', size: 220 }, { t: 'THIRSTY', size: 250 }]} x={520} y={290} />
  </g>
))

// ============================================================ 2 — Anthropic
const star = (x: number, y: number, r: number, c: string) => <g transform={`translate(${x} ${y})`}>{Array.from({ length: 8 }, (_, k) =>
  <rect key={k} x={-r * 0.12} y={-r} width={r * 0.24} height={r * 2} rx={r * 0.12} fill={c} stroke={INK} strokeWidth={6} transform={`rotate(${k * 22.5})`} />)}</g>
const ANTH = L3('Anthropic: The Full Story of the Company Behind Claude', 'an1', 'A few researchers walk out of a door carrying boxes; beside them a coral bar chart rockets from a tiny $41M bar to a giant $81B bar crowned with a glowing coral starburst: "$41M TO $81B".', ({ c }) => (
  <g>
    <Bg c={c} id="an1" top="#4A2418" bottom="#140806" rays={{ x: 1640, y: 300, color: '#FFB38A', o: 0.16 }} vig={0.35} />
    <Art c={c} box={[940, 160, 1880, 960]} floor="#2A120A">
    <Glow id="an1g" x={1640} y={300} r={420} color="#FF9A6A" opacity={0.55} />
    <rect x={0} y={900} width={1920} height={180} fill="#2A120A" stroke={INK} strokeWidth={8} />
    {/* # the door they left through */}
    <g stroke={INK} strokeLinejoin="round"><rect x={960} y={560} width={200} height={340} rx={8} fill="#E8ECF2" strokeWidth={10} /><rect x={980} y={580} width={160} height={320} fill="#1A2030" strokeWidth={6} />
      <rect x={950} y={500} width={220} height={56} rx={8} fill="#FFFFFF" strokeWidth={7} />
      <text x={1060} y={544} textAnchor="middle" style={{ font: '400 46px "Bebas Neue"', letterSpacing: 4 }} fill={INK} stroke="none">EXIT</text></g>
    {/* # researchers carrying their boxes out */}
    {[[1190, 'zoe'], [1260, 'max'], [1330, 'investorF']].map(([x, w], k) => <Person key={k} who={String(w)} pose="carry" face="smiling" x={Number(x)} y={960} head={52} main={false} />)}
    {/* # the revenue bars: $41M → $81B */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={1440} y={870} width={70} height={30} fill="#E8805A" strokeWidth={6} />
      <rect x={1540} y={760} width={70} height={140} fill="#E8805A" strokeWidth={6} />
      <rect x={1640} y={580} width={70} height={320} fill="#E8805A" strokeWidth={6} />
      <rect x={1740} y={360} width={110} height={540} fill="#FF9A6A" strokeWidth={8} />
    </g>
    {star(1795, 290, 70, '#D97757')}
    <Stamp x={1475} y={820} t="$41M" size={52} fill="#FFFFFF" ring={INK} r={-6} />
    <Stamp x={1700} y={180} t="$81B A YEAR" size={70} fill="#FFFFFF" ring={INK} r={-4} />
    </Art>
    <H c={c} p="white-mint" lines={[{ t: '$41M', size: 220 }, { t: 'TO $81B', size: 220 }]} x={520} y={300} />
  </g>
))

// ============================================================ 3 — Nvidia full story
const NVID = L3('Nvidia: The Full Story', 'nv1', 'Jensen Huang in his leather jacket beside a green stock line that crashes -85% into a pit, then rockets off the chart; a cracked green chip glows: "COULD YOU HOLD?"', ({ c }) => (
  <g>
    <Bg c={c} id="nv1" top="#0E3A14" bottom="#020A04" grid="#76B900" vig={0.45} />
    <Art c={c} box={[940, 90, 1880, 1000]} floor="#020A04">
    <Glow id="nv1g" x={1500} y={520} r={520} color="#76B900" opacity={0.35} />
    {/* # the stock line: up, then -85% crash, then a rocket */}
    <Crash pts={[[960, 760], [1100, 600], [1220, 640], [1300, 900], [1420, 860], [1560, 620], [1700, 380], [1860, 120]]} color="#76B900" w={30} up />
    <path d="M1220 640 L1300 900" stroke="#FF3B30" strokeWidth={30} strokeLinecap="round" />
    <Stamp x={1250} y={980} t="-85%" size={110} fill="#FFFFFF" ring={INK} r={-6} />
    <Famous who="jensen" mood="smiling" x={1560} y={900} s={0.5} />
    <P id="ai-chip" x={1110} y={430} s={200} r={-12} />
    </Art>
    <H c={c} p="white-redring" lines={[{ t: 'COULD YOU', size: 200 }, { t: 'HOLD?', size: 270 }]} x={520} y={300} />
  </g>
))

// ============================================================ 4 — Tesla full story
const teslaCar = (x: number, y: number, s: number, r: number) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" stroke={INK}>
  <path d="M-300 40 L-300 0 Q-290 -40 -200 -50 L-90 -60 Q-20 -130 90 -126 Q190 -120 240 -56 L290 -40 Q312 -20 310 20 L310 40 Z" fill="#E31937" strokeWidth={10} />
  <path d="M-60 -64 Q0 -114 90 -112 Q160 -108 200 -60 Z" fill="#1A2030" strokeWidth={7} />
  <path d="M270 -6 l20 0 M270 6 l20 0" strokeWidth={6} />
  <text x={0} y={18} textAnchor="middle" style={{ font: '400 50px "Bebas Neue"', letterSpacing: 10 }} fill="#FFFFFF" stroke="none">TESLA</text>
  {[-190, 200].map((wx) => <g key={wx}><circle cx={wx} cy={44} r={56} fill="#16181C" strokeWidth={9} /><circle cx={wx} cy={44} r={26} fill="#C9CED6" strokeWidth={6} /></g>)}</g>
const TESLA = L3('Tesla: The Full Story', 'tl1', 'Night cliff edge: a red Tesla teeters over a dark drop with a 3-days calendar, Elon Musk worried beside it: "3 DAYS FROM BROKE".', ({ c }) => (
  <g>
    <Bg c={c} id="tl1" top="#3A2470" bottom="#0A0618" rays={{ x: 1500, y: 300, color: '#C9B8FF', o: 0.12 }} vig={0.4} />
    <Art c={c} box={[880, 140, 1880, 1060]} floor="#2A1A3A">
    {/* # moon */}
    <circle cx={1760} cy={170} r={70} fill="#F4F0E0" stroke={INK} strokeWidth={6} />
    {/* # the cliff */}
    <path d="M900 1080 L900 760 L1500 720 L1540 760 L1500 1080 Z" fill="#2A1A3A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M1500 720 L1540 760 L1520 820" fill="none" stroke="#5A4A7A" strokeWidth={8} />
    {teslaCar(1360, 670, 0.9, 12)}
    {/* # the calendar: 3 days left */}
    <g stroke={INK} strokeLinejoin="round"><rect x={1600} y={420} width={200} height={210} rx={14} fill="#FFFFFF" strokeWidth={9} /><rect x={1600} y={420} width={200} height={54} rx={14} fill="#E0242A" strokeWidth={9} />
      <text x={1700} y={600} textAnchor="middle" style={{ font: '400 140px "Bebas Neue"' }} fill="#1E2A44" stroke="none">3</text>
      <text x={1700} y={462} textAnchor="middle" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 4 }} fill="#FFFFFF" stroke="none">DEC 2008</text></g>
    <Famous who="musk" mood="worried" x={1100} y={720} s={0.5} cue={false} />
    </Art>
    <H c={c} p="ink-yellow" lines={[{ t: '3 DAYS', size: 230 }, { t: 'FROM BROKE', size: 190 }]} x={520} y={300} />
  </g>
))

// ============================================================ 5 — Why currencies have different values
const yen = (x: number, y: number, r: number) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-90} y={-44} width={180} height={88} rx={8} fill="#E8DCC0" stroke={INK} strokeWidth={6} />
  <circle r={26} fill="#C9B890" /><text y={14} textAnchor="middle" style={{ font: '400 40px "Bebas Neue"' }} fill="#6A5A3A">¥</text></g>
const FX = L3('Why Currencies Have Different Values: The Deep Dive', 'fx1', 'A money-exchange counter at Tokyo airport: our hero slides one $100 bill under the glass and a mountain of yen notes spills back, next to a tiny stack of pounds: "SAME $100. ¥15,823 OR £75".', ({ c }) => (
  <g>
    <Bg c={c} id="fx1" top="#6A1E7A" bottom="#1A0624" rays={{ x: 1420, y: 420, color: '#FFC8F0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[940, 220, 1900, 1060]} floor="#5A3A8A">
    <Glow id="fx1g" x={1420} y={460} r={480} color="#FF9AD8" opacity={0.35} />
    {/* # exchange counter */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={980} y={230} width={880} height={110} rx={12} fill="#1A1030" strokeWidth={9} />
      <text x={1420} y={312} textAnchor="middle" style={{ font: '400 74px "Bebas Neue"', letterSpacing: 8 }} fill="#FFE04A" stroke="none">EXCHANGE</text>
      <rect x={980} y={340} width={880} height={380} fill="#BFE4FF" fillOpacity={0.35} strokeWidth={9} />
      <rect x={940} y={720} width={960} height={360} fill="#5A3A8A" strokeWidth={10} />
    </g>
    {/* # mountain of yen */}
    {Array.from({ length: 16 }, (_, k) => yen(1300 + (k % 6) * 70 - Math.floor(k / 6) * 20, 700 - Math.floor(k / 6) * 60 - (k % 3) * 10, -20 + k * 7))}
    <Stamp x={1430} y={520} t="¥15,823" size={86} fill="#FFFFFF" ring={INK} r={-5} />
    {/* # the tiny stack of pounds */}
    <g transform="translate(1760 690)"><rect x={-60} y={-24} width={120} height={50} rx={6} fill="#9A6AC8" stroke={INK} strokeWidth={6} /><rect x={-56} y={-40} width={120} height={50} rx={6} fill="#B88AE0" stroke={INK} strokeWidth={6} /></g>
    <Stamp x={1760} y={610} t="£75" size={64} fill="#FFFFFF" ring={INK} r={6} />
    {/* # our hero sliding in one $100 */}
    <Person pose="offer" face="shocked" x={1080} y={1060} head={82} hold={(h) => <Bill x={h.x + 20} y={h.y} s={0.7} r={-6} />} />
    </Art>
    <H c={c} p="white-lime" lines={[{ t: 'SAME $100.', size: 170 }, { t: '¥15,823', size: 190 }, { t: 'OR £75', size: 190 }]} x={500} y={230} />
  </g>
))

// ============================================================ 6 — OpenAI full story
const OPENAI = L3('OpenAI: The Full Story of the Company Behind ChatGPT', 'oa1', 'A cracked glass charity jar labelled NON-PROFIT bursts open into a giant gold vault overflowing with cash; Sam Altman stands calmly beside it: "A CHARITY? $2B A MONTH."', ({ c }) => (
  <g>
    <Bg c={c} id="oa1" top="#0E4A42" bottom="#021410" rays={{ x: 1480, y: 520, color: '#BFFFE8', o: 0.12 }} vig={0.4} />
    <Art c={c} box={[960, 330, 1900, 940]} floor="#06241E">
    <Glow id="oa1g" x={1480} y={560} r={480} color="#FFD45A" opacity={0.4} />
    <rect x={0} y={900} width={1920} height={180} fill="#06241E" stroke={INK} strokeWidth={8} />
    {/* # the charity jar, cracked */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M1000 520 L1180 520 L1190 880 Q1090 920 990 880 Z" fill="#BFE4FF" fillOpacity={0.5} strokeWidth={9} />
      <rect x={990} y={490} width={200} height={36} rx={8} fill="#9AA6B8" strokeWidth={7} />
      <path d="M1040 600 L1080 660 L1060 720 L1110 790" fill="none" strokeWidth={6} />
      <rect x={1010} y={640} width={160} height={70} rx={6} fill="#FFFFFF" strokeWidth={6} />
      <text x={1090} y={690} textAnchor="middle" style={{ font: '400 40px "Bebas Neue"' }} fill="#0E4A42" stroke="none">NON-PROFIT</text>
    </g>
    <Coin x={1060} y={840} r={26} /><Coin x={1120} y={852} r={22} />
    {/* # the vault, open, overflowing */}
    <P id="vault-door" x={1520} y={640} s={420} />
    <Flying pts={[[1400, 420, -16], [1560, 360, 10], [1700, 440, 22], [1300, 560, -24], [1760, 600, 14]]} s={0.6} />
    <Famous who="altman" mood="calm" x={1800} y={900} s={0.38} />
    </Art>
    <H c={c} p="white-coral" lines={[{ t: 'A CHARITY?', size: 200 }, { t: '$2B A MONTH', size: 170 }]} x={500} y={300} />
  </g>
))

// ============================================================ 7 — Microsoft full story
const MSFT = L3('Microsoft: The Full Story of the Company Behind Windows', 'ms1', 'A giant tower of glowing business blocks — cloud, Office, Xbox, LinkedIn — worth $4 trillion, resting on one tiny Windows block marked 5%; our hero points at it in surprise: "WINDOWS? ONLY 5%".', ({ c }) => (
  <g>
    <Bg c={c} id="ms1" top="#1050B0" bottom="#041838" rays={{ x: 1440, y: 500, color: '#BFE4FF', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[1000, 180, 1880, 1040]} floor="#06204A">
    <Glow id="ms1g" x={1440} y={520} r={500} color="#7FD4FF" opacity={0.4} />
    <rect x={0} y={940} width={1920} height={140} fill="#06204A" stroke={INK} strokeWidth={8} />
    {/* # the tower of businesses */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={1180} y={640} width={520} height={190} rx={12} fill="#0078D4" strokeWidth={9} />
      <text x={1440} y={760} textAnchor="middle" style={{ font: '400 96px "Bebas Neue"', letterSpacing: 6 }} fill="#FFFFFF" stroke="none">CLOUD</text>
      <rect x={1220} y={470} width={230} height={170} rx={12} fill="#D83B01" strokeWidth={9} />
      <text x={1335} y={580} textAnchor="middle" style={{ font: '400 70px "Bebas Neue"' }} fill="#FFFFFF" stroke="none">OFFICE</text>
      <rect x={1450} y={470} width={230} height={170} rx={12} fill="#107C10" strokeWidth={9} />
      <text x={1565} y={580} textAnchor="middle" style={{ font: '400 70px "Bebas Neue"' }} fill="#FFFFFF" stroke="none">XBOX</text>
      <rect x={1300} y={310} width={280} height={160} rx={12} fill="#0A66C2" strokeWidth={9} />
      <text x={1440} y={414} textAnchor="middle" style={{ font: '400 64px "Bebas Neue"' }} fill="#FFFFFF" stroke="none">LINKEDIN</text>
      {/* # tiny Windows block at the bottom */}
      <rect x={1390} y={830} width={100} height={110} rx={8} fill="#E8ECF2" strokeWidth={8} />
      {[['#F25022', 0, 0], ['#7FBA00', 1, 0], ['#00A4EF', 0, 1], ['#FFB900', 1, 1]].map(([c, i, j], k) => <rect key={k} x={1404 + Number(i) * 38} y={846 + Number(j) * 38} width={34} height={34} fill={String(c)} strokeWidth={3} />)}
    </g>
    <Stamp x={1440} y={230} t="$4 TRILLION" size={90} fill="#FFFFFF" ring={INK} r={-4} />
    <Stamp x={1580} y={900} t="5%" size={80} fill="#FFFFFF" ring={INK} r={8} />
    <Person pose="point" face="shocked" x={1060} y={1040} head={80} />
    </Art>
    <H c={c} p="white-gold" lines={[{ t: 'WINDOWS?', size: 220 }, { t: 'ONLY 5%', size: 240 }]} x={520} y={290} />
  </g>
))

// ============================================================ 8 — AI explained
const AIX = L3("AI: What It Is, How It Works and Where It's Heading", 'ai1', 'A giant friendly robot rolls dice to guess the next word of a sentence on a big screen, while our hero turns one of its knobs; a stamp says $1.5B A DAY: "IT\'S JUST GUESSING".', ({ c }) => (
  <g>
    <Bg c={c} id="ai1" top="#4A24A8" bottom="#100630" grid="#C9B8FF" vig={0.4} />
    <Art c={c} box={[980, 120, 1880, 1040]} floor="#1A0A40">
    <Glow id="ai1g" x={1460} y={520} r={500} color="#B89AFF" opacity={0.4} />
    <rect x={0} y={940} width={1920} height={140} fill="#1A0A40" stroke={INK} strokeWidth={8} />
    {/* # the robot body + head */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={1300} y={520} width={340} height={420} rx={40} fill="#C9D2E0" strokeWidth={10} />
      {[0, 1, 2].map((k) => <g key={k}><circle cx={1370 + k * 100} cy={640} r={34} fill="#3A2A6A" strokeWidth={7} /><path d={`M${1370 + k * 100} 640 L${1370 + k * 100 + 20} ${616}`} stroke="#FFE04A" strokeWidth={8} /></g>)}
      <rect x={1340} y={760} width={260} height={120} rx={14} fill="#1A1030" strokeWidth={7} />
      <text x={1470} y={840} textAnchor="middle" style={{ font: '400 64px "Bebas Neue"' }} fill="#3DFFB0" stroke="none">GUESS...</text>
    </g>
    <P id="robot-head" x={1470} y={420} s={300} />
    <P id="dice" x={1760} y={620} s={150} r={18} /><P id="dice" x={1200} y={700} s={120} r={-20} />
    {/* # the sentence it's guessing */}
    <g stroke={INK} strokeLinejoin="round"><rect x={1000} y={130} width={860} height={130} rx={24} fill="#FFFFFF" strokeWidth={9} />
      <text x={1430} y={220} textAnchor="middle" style={{ font: '400 66px "Bebas Neue"' }} fill="#1E2A44" stroke="none">GRANDMA LOVES ... ?</text></g>
    <Person pose="reachUp" face="thinking" x={1150} y={1040} head={78} />
    <Stamp x={1760} y={880} t="$1.5B A DAY" size={66} fill="#FFFFFF" ring={INK} r={-6} />
    </Art>
    <H c={c} p="white-orange" lines={[{ t: "IT'S JUST", size: 200 }, { t: 'GUESSING', size: 230 }]} x={500} y={300} />
  </g>
))

// ============================================================ 9 — Bubbles
const BUB = L3('How Bubbles Actually Work: The Dot-Com Crash and the AI Test', 'bu1', 'A giant shiny soap bubble holding a green AI chip floats over a city; beside it a popped bubble splashes as a CISCO sign falls; our hero creeps up holding a pin: "BUBBLE OR NOT?"', ({ c }) => (
  <g>
    <Bg c={c} id="bu1" top="#D8507E" bottom="#3A0A2A" rays={{ x: 1440, y: 460, color: '#FFE0F0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[940, 120, 1880, 1040]} floor="#2A0820">
    {/* # city skyline */}
    <path d="M940 940 L940 820 L1010 820 L1010 760 L1100 760 L1100 860 L1180 860 L1180 700 L1260 700 L1260 880 L1340 880 L1340 780 L1440 780 L1440 900 L1540 900 L1540 740 L1620 740 L1620 860 L1720 860 L1720 800 L1820 800 L1820 940 Z" fill="#5A1A40" stroke={INK} strokeWidth={8} />
    <rect x={0} y={940} width={1920} height={140} fill="#2A0820" stroke={INK} strokeWidth={8} />
    {/* # the big AI bubble */}
    <circle cx={1500} cy={440} r={300} fill="#BFE4FF" fillOpacity={0.25} stroke="#FFFFFF" strokeWidth={10} />
    <path d="M1320 300 Q1380 220 1480 200" fill="none" stroke="#FFFFFF" strokeWidth={18} strokeLinecap="round" opacity={0.85} />
    <P id="ai-chip" x={1500} y={460} s={260} />
    <Stamp x={1500} y={680} t="NVIDIA 21x" size={66} fill="#FFFFFF" ring={INK} r={-4} />
    {/* # the popped dot-com bubble + falling Cisco sign */}
    <g stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round">{[[1060, 260, 1010, 210], [1110, 250, 1130, 190], [1150, 300, 1210, 280], [1050, 320, 990, 330]].map(([a, b, c, d], k) => <path key={k} d={`M${a} ${b} L${c} ${d}`} />)}</g>
    <g transform="rotate(-24 1090 420)"><Sign x={1090} y={420} w={240} h={80} bg="#049FD9" t="CISCO 208x" fg="#FFFFFF" size={54} /></g>
    <Person pose="point" face="worried" x={1090} y={1040} head={80} hold={(h) => <path d={`M${h.x} ${h.y} L${h.x + 60} ${h.y - 70}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />} />
    </Art>
    <H c={c} p="white-mint" lines={[{ t: 'BUBBLE', size: 240 }, { t: 'OR NOT?', size: 240 }]} x={500} y={290} />
  </g>
))

export const LONG1116: V2[] = [...WATER, ...ANTH, ...NVID, ...TESLA, ...FX, ...OPENAI, ...MSFT, ...AIX, ...BUB]
export const LONG1116_JOB: Record<string, string> = {
  '20261113-0318': 'v2-aw1', '20261113-0351': 'v2-an1', '20261113-0354': 'v2-nv1', '20261113-0409': 'v2-tl1', '20261113-0429': 'v2-fx1',
  '20261113-0507': 'v2-oa1', '20261113-1614': 'v2-ms1', '20261113-1949': 'v2-ai1', '20261113-2145': 'v2-bu1',
}
