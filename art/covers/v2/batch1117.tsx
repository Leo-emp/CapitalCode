// ============================================================
// COVERS — owner batch 2026-11-17 (Billion-Dollar Business long + Short, then the next topics).
// SCENE style at the index-$100 bar; every number from the video's own facts.json; headline palettes picked
// with temp/palcheck.ts and logged in palette.ts LOG. Long covers: one drawing laid out wide + tall twice
// (TikTok -t, FB/IG -f). Shorts: one 9:16 drawing in three logo variants (-yt, -fb, -tt).
// ============================================================
import React from 'react'
import { Glow, CoverCanvas } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { Hero } from '../cast'
import { actorHeight } from '../../rig/Actor'
import { getPose, type PoseId, type ExpressionId } from '../../rig/pose'
import { v2, Bg, Canvas2, Stamp, Coin, INK, type V2 } from './kit'
import { Head } from './headline'

const Person: React.FC<{ who?: string; pose: PoseId; face: ExpressionId; x: number; y: number; head: number; flip?: boolean; main?: boolean }> =
  ({ who = 'hero', pose, face, x, y, head, flip, main = true }) => {
    const scale = head / (0.22 * actorHeight(getPose(pose), 1))
    return <Hero who={who} pose={pose} expression={face} x={x} y={y} scale={scale} flip={flip} main={main} />
  }
type Canvas = 'wide' | 'tall'
type Box = [number, number, number, number]
const Art: React.FC<{ c: Canvas; box: Box; floor: string; children: React.ReactNode }> = ({ c, box, floor, children }) => {
  if (c === 'wide') return <g>{children}</g>
  const [x0, y0, x1, y1] = box, k = Math.min(1020 / (x1 - x0), 980 / (y1 - y0))
  const tx = 540 - ((x0 + x1) / 2) * k, ty = 1660 - y1 * k
  return <g><rect x={0} y={1640} width={1080} height={280} fill={floor} /><g transform={`translate(${tx} ${ty}) scale(${k})`}>{children}</g></g>
}
const H: React.FC<{ c: Canvas; p: string; lines: { t: string; size: number }[]; x: number; y: number }> = ({ c, p, lines, x, y }) =>
  c === 'wide' ? <Head p={p} lines={lines} x={x} y={y} /> : <Head p={p} lines={lines.map((l) => ({ ...l, size: Math.min(l.size * 0.86, 1900 / Math.max(4, l.t.length)) }))} x={540} y={250} />
const Logo: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(30 ${y})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
const L3 = (title: string, id: string, concept: string, C: React.FC<{ c: Canvas }>): V2[] => [
  v2('long', title, id, concept, () => <Canvas2 c="wide"><C c="wide" /></Canvas2>),
  { ...v2('long', title, `${id}-t`, concept, () => <CoverCanvas canvas="tall" emblem="none"><C c="tall" /><Logo y={270} /></CoverCanvas>), canvas: 'tall' as const },
  { ...v2('long', title, `${id}-f`, concept, () => <CoverCanvas canvas="tall" emblem="none"><C c="tall" /><Logo y={30} /></CoverCanvas>), canvas: 'tall' as const },
]
const pair = (title: string, id: string, concept: string, S: React.FC): V2[] => [
  v2('shorts', title, `${id}-yt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={180} /></CoverCanvas>),
  v2('shorts', title, `${id}-fb`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={30} /></CoverCanvas>),
  v2('shorts', title, `${id}-tt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={270} /></CoverCanvas>),
]

// # a bold gold skyscraper drawn in the cover style (thick ink outline); w × h, base at (x, y)
const GoldTower: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g stroke={INK} strokeLinejoin="round">
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill="#F5C451" strokeWidth={10} />
    <rect x={x - w / 2} y={y - h} width={w * 0.28} height={h} fill="#FFE7A0" stroke="none" opacity={0.7} />
    <rect x={x - w * 0.33} y={y - h - h * 0.1} width={w * 0.66} height={h * 0.1} fill="#F5C451" strokeWidth={9} />
    <path d={`M${x} ${y - h * 1.26} L${x - w * 0.14} ${y - h * 1.1} H${x + w * 0.14} Z`} fill="#B08420" strokeWidth={8} />
    {Array.from({ length: Math.floor(h / 70) }, (_, r) => [-1, 0, 1].map((cx) => <rect key={`${r}${cx}`} x={x + cx * w * 0.27 - w * 0.09} y={y - h + 30 + r * 70} width={w * 0.18} height={34} rx={4} fill={(r + cx) % 4 === 0 ? '#FFF6CF' : '#B08420'} strokeWidth={4} />))}
  </g>
)
// # pink tailor's scissors, open
const Scissors: React.FC<{ x: number; y: number; s: number; r: number }> = ({ x, y, s, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeLinejoin="round">
    {[1, -1].map((sg) => <g key={sg} transform={`rotate(${sg * 20})`}><path d={`M0 0 L240 ${sg * -10} Q262 ${sg * -4} 240 ${sg * 8} L0 ${sg * 16} Z`} fill="#E9EEF2" strokeWidth={7} />
      <ellipse cx={-110} cy={sg * 56} rx={54} ry={40} fill="none" stroke={INK} strokeWidth={30} /><ellipse cx={-110} cy={sg * 56} rx={54} ry={40} fill="none" stroke="#F2789A" strokeWidth={18} /></g>)}
    <circle r={16} fill="#808A97" strokeWidth={6} />
  </g>
)
const CoinStack: React.FC<{ x: number; y: number; n: number; w: number }> = ({ x, y, n, w }) => (
  <g stroke={INK}>{Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${x} ${y - k * w * 0.18})`}><ellipse rx={w / 2} ry={w * 0.16} fill="#B8801A" strokeWidth={6} /><ellipse cy={-w * 0.07} rx={w / 2} ry={w * 0.16} fill="#F2B632" strokeWidth={6} /></g>)}</g>
)

// # three blue air beds in a row on a wood floor (cover style, thick ink outline)
const AirBeds: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeLinejoin="round">
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * 250} ${k % 2 ? -18 : 0})`}><rect x={-110} y={-70} width={220} height={70} rx={30} fill="#6FB8F0" strokeWidth={9} /><rect x={-96} y={-96} width={70} height={34} rx={14} fill="#FFFFFF" strokeWidth={7} /><path d="M-50 -60 V-10 M0 -60 V-10 M50 -60 V-10" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} /></g>)}
  </g>
)
// # a USB stick (cover style)
const UsbStick: React.FC<{ x: number; y: number; s: number; r: number }> = ({ x, y, s, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeLinejoin="round">
    <rect x={-120} y={-44} width={190} height={88} rx={22} fill="#2F7CF6" strokeWidth={10} /><rect x={70} y={-30} width={74} height={60} rx={6} fill="#D9E0EC" strokeWidth={8} />
    <rect x={92} y={-14} width={12} height={12} fill={INK} stroke="none" /><rect x={114} y={-14} width={12} height={12} fill={INK} stroke="none" />
  </g>
)

// ============================================================ 1 — How to Build a Billion-Dollar Business (long, v2 Airbnb)
const AB = L3('How to Build a Billion-Dollar Business (8 Steps)', 'abn1', 'Warm sunset: three blue air beds on a wood floor at the foot of a towering gold skyscraper tagged $100B; you look up shocked: "3 AIR BEDS / → $100 BILLION"', ({ c }) => (
  <g>
    <Bg c={c} id="abn1" top="#FFC9A0" bottom="#FF9E7A" rays={{ x: 1500, y: 300, color: '#FFFFFF', o: 0.18 }} vig={0.3} />
    <Art c={c} box={[860, 80, 1880, 1000]} floor="#C98E5E">
      <Glow id="abn1g" x={1560} y={400} r={460} color="#FFE7A0" opacity={0.6} />
      <rect x={0} y={940} width={1920} height={140} fill="#C98E5E" stroke={INK} strokeWidth={8} />
      <GoldTower x={1600} y={940} w={290} h={620} />
      <Stamp x={1600} y={170} t="$100B" size={110} fill="#FFFFFF" ring={INK} r={-4} />
      <AirBeds x={840} y={930} s={0.75} />
      <Person pose="shock" face="shocked" x={1385} y={1000} head={80} />
    </Art>
    <H c={c} p="yellow-white" lines={[{ t: '3 AIR BEDS', size: 220 }, { t: '→ $100B', size: 240 }]} x={480} y={300} />
  </g>
))

// ============================================================ 2 — How to Build a Billion-Dollar Business in 8 Steps (Short, Dropbox)
const DS = pair('How to Build a Billion-Dollar Business in 8 Steps', 'dbx1', 'Night navy: one blue USB stick on a desk glows under a towering gold skyscraper tagged $7B; you stare shocked: "1 USB STICK / → $7 BILLION"', () => (
  <g>
    <Bg c="tall" id="dbx1" top="#3A4E9A" bottom="#1A2756" rays={{ x: 700, y: 760, color: '#FFFFFF', o: 0.14 }} vig={0.3} />
    <Glow id="dbx1g" x={760} y={900} r={520} color="#FFE7A0" opacity={0.45} />
    <rect x={0} y={1460} width={1080} height={460} fill="#8A6240" stroke={INK} strokeWidth={8} />
    <GoldTower x={800} y={1460} w={280} h={700} />
        <UsbStick x={220} y={1420} s={0.85} r={-12} />
    <Person pose="shock" face="shocked" x={520} y={1760} head={92} flip />
    <Head p="white-coral" lines={[{ t: '1 USB STICK', size: 150 }, { t: '→ $7 BILLION', size: 140 }]} x={540} y={270} />
  </g>
))

export const BATCH1117: V2[] = [...AB, ...DS]
export const BATCH1117_JOB: Record<string, string> = { '20261117-1516': 'v2-abn1', '20261117-1517': 'v2-dbx1-fb' }
