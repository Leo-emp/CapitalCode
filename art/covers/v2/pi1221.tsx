// ============================================================
// COVER — "7 Realistic Ways to Earn Passive Income" (Short, 2026-12-21). MIX style at the index-$100 bar (owner redo:
// "too generic… use rich mix cc cover style; the text must make full sense when reading just the cover").
// One story at a glance: the 7 income sources from the video stand in an arc, numbered 1–7 — dividend stock tower, savings
// bank, rented house, e-book laptop, video screen, affiliate-link phone, self-running shop — each pouring a gold coin
// stream into one glowing MY INCOME jar, while our hero (small, full body) leans back relaxed beside it.
// Headline = the full title so the cover reads alone: "7 REALISTIC WAYS / TO EARN / PASSIVE INCOME" (white-orange).
// All key art inside y 240–1680; pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { type V2, Bg, Coin, Bill, INK } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const GOLD = '#FFC93C', GOLD_D = '#E09A14', CREAM = '#FFF6E0'
const JAR = { x: 600, top: 1300 }

// # a round number badge for each income source
const Badge: React.FC<{ x: number; y: number; n: number; c: string }> = ({ x, y, n, c }) => (
  <g transform={`translate(${x} ${y})`}><circle r={40} fill={c} stroke={INK} strokeWidth={7} /><text y={20} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={3} paintOrder="stroke" style={{ font: '400 64px "Bebas Neue"' }}>{n}</text></g>
)

// # a curved stream of coins from a source down into the jar mouth
const Stream: React.FC<{ from: [number, number]; k: number }> = ({ from, k }) => {
  const [x0, y0] = from, x1 = JAR.x + (k - 3) * 22, y1 = JAR.top - 10
  const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 50
  const pt = (t: number) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1]
  return <g>
    <path d={`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`} stroke={GOLD} strokeWidth={26} fill="none" opacity={0.28} strokeLinecap="round" />
    <path d={`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`} stroke="#FFF0B0" strokeWidth={6} fill="none" strokeDasharray="4 22" strokeLinecap="round" opacity={0.9} />
    {[0.22, 0.48, 0.74].map((t, i) => { const [x, y] = pt(t); return <Coin key={i} x={x} y={y} r={22 - i * 2} /> })}
  </g>
}

// ------------------------------------------------------------ the seven sources
const Stocks: React.FC = () => <g transform="translate(150 1180)">
  <rect x={-70} y={-300} width={140} height={300} fill="#2F64B8" stroke={INK} strokeWidth={7} />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-52 + (i % 3) * 38} y={-270 + Math.floor(i / 3) * 62} width={26} height={34} rx={3} fill="#BFD9FF" opacity={i % 4 ? 0.95 : 0.4} />)}
  <g transform="translate(0 -330)"><rect x={-84} y={-30} width={168} height={52} rx={10} fill="#FFFBF2" stroke={INK} strokeWidth={5} /><text y={12} textAnchor="middle" fill="#2F64B8" style={{ font: '400 34px "Bebas Neue"' }}>DIVIDEND</text></g>
  <path d="M-110 -40 L-60 -100 L-20 -70 L40 -150" stroke="#43AA6B" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 -40)" />
  <Badge x={-70} y={-210} n={1} c="#2F64B8" />
</g>

const Bank: React.FC = () => <g transform="translate(260 930)">
  <path d="M-120 -150 L0 -220 L120 -150Z" fill={CREAM} stroke={INK} strokeWidth={7} />
  <rect x={-120} y={-150} width={240} height={26} fill={CREAM} stroke={INK} strokeWidth={6} />
  {[-90, -30, 30, 90].map((x) => <rect key={x} x={x - 14} y={-124} width={28} height={110} fill="#FFFFFF" stroke={INK} strokeWidth={5} />)}
  <rect x={-130} y={-14} width={260} height={28} fill={CREAM} stroke={INK} strokeWidth={6} />
  <text y={-160} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>SAVINGS</text>
  <g transform="translate(0 -70)"><text textAnchor="middle" y={14} fill="#43AA6B" style={{ font: '400 50px "Bebas Neue"' }}>%</text></g>
  <Badge x={-120} y={-200} n={2} c="#43AA6B" />
</g>

const House: React.FC = () => <g transform="translate(430 790)">
  <rect x={-110} y={-150} width={220} height={150} fill="#FFE9A6" stroke={INK} strokeWidth={7} />
  <path d="M-135 -145 L0 -255 L135 -145Z" fill="#F25F4C" stroke={INK} strokeWidth={7} />
  <rect x={-24} y={-90} width={48} height={90} fill="#93603A" stroke={INK} strokeWidth={5} />
  {[-70, 70].map((x) => <rect key={x} x={x - 24} y={-120} width={48} height={44} fill="#BFD9FF" stroke={INK} strokeWidth={4} />)}
  <g transform="translate(150 -40) rotate(6)"><rect x={-4} y={0} width={8} height={70} fill="#93603A" /><rect x={-62} y={-40} width={124} height={50} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-3} textAnchor="middle" fill="#2B7A4B" style={{ font: '400 36px "Bebas Neue"' }}>RENTED</text></g>
  <Badge x={-110} y={-210} n={3} c="#F25F4C" />
</g>

const Laptop: React.FC = () => <g transform="translate(700 760)">
  <rect x={-130} y={-190} width={260} height={170} rx={12} fill="#232A55" stroke={INK} strokeWidth={7} />
  <rect x={-116} y={-176} width={232} height={142} rx={6} fill="#FFFBF2" />
  <g transform="translate(-50 -105)"><rect x={-34} y={-50} width={68} height={96} rx={4} fill="#B79CED" stroke={INK} strokeWidth={4} /><rect x={-22} y={-34} width={44} height={10} rx={5} fill="#FFFFFF" /><text y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 24px "Bebas Neue"' }}>E-BOOK</text></g>
  <g transform="translate(50 -105)"><rect x={-46} y={-20} width={92} height={40} rx={10} fill="#43AA6B" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 32px "Bebas Neue"' }}>SOLD</text></g>
  <path d="M-160 -20 L160 -20 L180 10 L-180 10Z" fill="#9AA3B5" stroke={INK} strokeWidth={6} />
  <Badge x={-130} y={-190} n={4} c="#B79CED" />
</g>

const Video: React.FC = () => <g transform="translate(880 930)">
  <rect x={-120} y={-200} width={240} height={160} rx={14} fill="#1C1C1C" stroke={INK} strokeWidth={7} />
  <rect x={-60} y={-160} width={120} height={84} rx={22} fill="#FF0000" stroke={INK} strokeWidth={4} />
  <path d="M-16 -140 L-16 -96 L22 -118Z" fill="#FFFFFF" />
  <rect x={-8} y={-40} width={16} height={36} fill="#444" /><rect x={-60} y={-8} width={120} height={14} rx={6} fill="#444" />
  <g transform="translate(0 -230)"><rect x={-90} y={-26} width={180} height={46} rx={23} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill="#C23E30" style={{ font: '400 30px "Bebas Neue"' }}>+$ ADS</text></g>
  <Badge x={120} y={-200} n={5} c="#FF0000" />
</g>

const LinkPhone: React.FC = () => <g transform="translate(960 1180)">
  <rect x={-70} y={-260} width={140} height={250} rx={22} fill="#232A55" stroke={INK} strokeWidth={7} />
  <rect x={-58} y={-240} width={116} height={208} rx={12} fill="#FFFBF2" />
  <g transform="translate(0 -170)"><circle r={36} fill="#BFD9FF" stroke={INK} strokeWidth={4} /><path d="M-18 6 a10 10 0 0 1 0 -14 l10 -10 a10 10 0 0 1 14 14 M18 -6 a10 10 0 0 1 0 14 l-10 10 a10 10 0 0 1 -14 -14 M-8 8 L8 -8" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
  <rect x={-44} y={-112} width={88} height={34} rx={10} fill="#E09A14" stroke={INK} strokeWidth={4} /><text y={-86} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 26px "Bebas Neue"' }}>MY LINK</text>
  <text y={-46} textAnchor="middle" fill="#2B7A4B" style={{ font: '400 32px "Bebas Neue"' }}>+10%</text>
  <Badge x={70} y={-260} n={6} c="#E09A14" />
</g>

const Shop: React.FC = () => <g transform="translate(910 1500)">
  <rect x={-130} y={-170} width={260} height={170} fill="#FFFBF2" stroke={INK} strokeWidth={7} />
  <path d="M-150 -170 L150 -170 L130 -220 L-130 -220Z" fill="#43AA6B" stroke={INK} strokeWidth={6} />
  {[-112, -56, 0, 56].map((x) => <path key={x} d={`M${x - 26} -170 q28 30 56 0`} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}
  <rect x={-110} y={-140} width={110} height={90} fill="#BFD9FF" stroke={INK} strokeWidth={4} />
  <g transform="translate(-55 -90)"><circle r={22} fill="#9AA3B5" stroke={INK} strokeWidth={4} /><circle r={8} fill={INK} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-5} y={-32} width={10} height={12} fill="#9AA3B5" stroke={INK} strokeWidth={2} transform={`rotate(${i * 45})`} />)}</g>
  <rect x={20} y={-130} width={90} height={130} fill="#93603A" stroke={INK} strokeWidth={5} />
  <g transform="translate(65 -150)"><rect x={-56} y={-20} width={112} height={36} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" fill="#2B7A4B" style={{ font: '400 26px "Bebas Neue"' }}>OPEN 24/7</text></g>
  <Badge x={130} y={-210} n={7} c="#43AA6B" />
</g>

// ------------------------------------------------------------ the scene
const Scene: React.FC = () => (
  <g>
    {/* # warm dusk sky, gold glow behind the jar */}
    <Bg c="tall" id="pi2" top="#2A2A6E" bottom="#8C5AA8" rays={{ x: JAR.x, y: 1320, color: '#FFD45A', o: 0.16 }} vig={0.3} />
    {Array.from({ length: 26 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={40 + ((k * 83) % 560)} r={k % 4 ? 2 : 3.5} fill="#FFF4D8" opacity={0.7} />)}
    <Glow id="pi2g" x={JAR.x} y={1400} r={520} color="#FFC23A" opacity={0.45} />
    {/* # rolling hills the sources stand on */}
    <path d="M0 1190 Q300 1100 560 1170 T1080 1150 V1920 H0Z" fill="#5A4A8E" stroke={INK} strokeWidth={6} />
    <path d="M0 1500 Q300 1420 600 1480 T1080 1470 V1920 H0Z" fill="#3E7A5A" stroke={INK} strokeWidth={8} />
    <path d="M0 1640 Q540 1580 1080 1650 V1920 H0Z" fill="#2E5E46" />
    {/* # coin streams first, so the sources sit on top of their stream starts */}
    <Stream from={[180, 1110]} k={0} /><Stream from={[160, 920]} k={1} /><Stream from={[405, 920]} k={2} />
    <Stream from={[675, 920]} k={3} /><Stream from={[930, 920]} k={4} /><Stream from={[920, 1150]} k={5} /><Stream from={[800, 1400]} k={6} />
    {/* # top row: 2 bank, 3 house, 4 laptop, 5 video; side: 1 stocks, 6 phone; bottom right: 7 shop */}
    <g transform="translate(150 900) scale(0.85) translate(-260 -944)"><Bank /></g>
    <g transform="translate(405 900) scale(0.85) translate(-430 -790)"><House /></g>
    <g transform="translate(675 900) scale(0.78) translate(-700 -770)"><Laptop /></g>
    <g transform="translate(930 900) scale(0.85) translate(-880 -930)"><Video /></g>
    <g transform="translate(110 1290) scale(0.85) translate(-150 -1180)"><Stocks /></g>
    <g transform="translate(985 1270) scale(0.85) translate(-960 -1180)"><LinkPhone /></g>
    <Shop />
    {/* # the big glowing MY INCOME jar, filling up */}
    <g transform={`translate(${JAR.x} 1640)`}>
      <ellipse cx={0} cy={10} rx={190} ry={30} fill="#000" opacity={0.3} />
      <path d="M-160 -20 Q-172 -270 -128 -320 L128 -320 Q172 -270 160 -20 Q160 10 124 10 L-124 10 Q-160 10 -160 -20Z" fill="#E6F4FF" opacity={0.55} stroke={INK} strokeWidth={8} />
      {Array.from({ length: 6 }, (_, r) => <g key={r}>{[-100, -34, 34, 100].map((cx) => <g key={cx} transform={`translate(${cx + (r % 2) * 14 - 7} ${-30 - r * 40}) scale(1 0.42)`}><circle r={36} fill={GOLD_D} stroke={INK} strokeWidth={6} /><circle r={27} fill={GOLD} /></g>)}</g>)}
      <rect x={-140} y={-360} width={280} height={46} rx={10} fill="#43AA6B" stroke={INK} strokeWidth={7} />
      <g transform="translate(0 -150)"><rect x={-120} y={-36} width={240} height={66} rx={14} fill="#FFFBF2" stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>MY INCOME</text></g>
      <path d="M-120 -290 Q-130 -150 -110 -40" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
    {/* # our hero, full body, leaning back relaxed beside the jar; a deck chair under him */}
    {/* # grass tufts, flowers and spilled coins fill the foreground */}
    {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M${30 + k * 68} ${1760 + (k % 3) * 40} l10 -40 l10 40 l10 -30 l8 30`} fill="#4FA070" stroke={INK} strokeWidth={3} />)}
    {[[120, 1720, '#FFB3A8'], [470, 1800, '#FFE9A6'], [760, 1740, '#B79CED'], [990, 1820, '#FFB3A8']].map(([x, y, c], k) => <g key={`fl${k}`} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a * Math.PI / 180) * 14} cy={Math.sin(a * Math.PI / 180) * 14} r={11} fill={String(c)} stroke={INK} strokeWidth={2} />)}<circle r={8} fill={GOLD} /></g>)}
    {[[400, 1690], [790, 1700], [840, 1660], [360, 1730]].map(([x, y], k) => <Coin key={`sc${k}`} x={x} y={y} r={26} />)}
    <Person pose="leanBack" face="smiling" x={250} y={1660} head={70} />
    <Bill x={420} y={1560} s={0.5} r={-20} />
    {/* # headline = the full title, so the cover reads alone */}
    <Head p="white-orange" lines={[{ t: '7 REALISTIC WAYS', size: 110 }, { t: 'TO EARN', size: 92 }, { t: 'PASSIVE INCOME', size: 124 }]} x={540} y={270} />
  </g>
)

const PI = pair3('7 Realistic Ways to Earn Passive Income', 'pi1', 'The 7 income sources from the video (dividend tower, savings bank, rented house, e-book laptop, video screen, link phone, 24/7 shop) stand in a numbered arc pouring gold coin streams into one glowing MY INCOME jar while our hero leans back relaxed. "7 REALISTIC WAYS / TO EARN / PASSIVE INCOME"', () => <Scene />)

export const PI1221COVER: V2[] = [...PI]
