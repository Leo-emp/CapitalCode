// ============================================================
// COVER v2: "The Parking Lot Cheat Code" (2026-12-12), MIX style — ink parking Short.
// Mini-story at a glance: a golden-hour downtown lot packed with cars, office towers behind, the stadium glowing
//   (concert night), one EVENT PARKING $40 sign, and our hero cheering in the middle of it with cash flying:
//   "your tenants are cars". Fact tag $25,000/MO (the video's end number).
// Owner 2026-12-12: the last 4 covers were all blue sky → warm golden sunset bg #FFD45E. palcheck → white-lilac (88).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

// # side-view cartoon car
const Car: React.FC<{ x: number; y: number; s?: number; col: string; flip?: boolean }> = ({ x, y, s = 1, col, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={150} ry={14} fill="#00000033" />
    <path d="M-140 -20 Q-142 -70 -100 -74 L-60 -78 Q-30 -130 30 -130 Q80 -130 105 -80 L130 -74 Q150 -66 148 -20 Z" fill={col} stroke={INK} strokeWidth={6} />
    <path d="M-48 -80 Q-24 -118 20 -118 L22 -80 Z M36 -80 L34 -118 Q74 -116 92 -80 Z" fill="#BFE6FF" stroke={INK} strokeWidth={5} />
    <rect x={124} y={-64} width={20} height={14} rx={4} fill="#FFE27A" stroke={INK} strokeWidth={3} />
    {[-86, 86].map((wx) => <g key={wx}><circle cx={wx} cy={-18} r={30} fill="#2A2E38" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-18} r={12} fill="#C9CED8" /></g>)}
    <path d="M-120 -54 H120" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} />
  </g>
)
// # office tower with lit windows
const Tower: React.FC<{ x: number; w: number; top: number; col: string }> = ({ x, w, top, col }) => (
  <g>
    <rect x={x} y={top} width={w} height={1300 - top} fill={col} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor((1260 - top) / 60) }, (_, r) => Array.from({ length: Math.floor((w - 20) / 44) }, (_, c) =>
      <rect key={`${r}-${c}`} x={x + 16 + c * 44} y={top + 24 + r * 60} width={26} height={34} fill={(r * 7 + c * 3) % 5 === 0 ? '#FFF3B5' : '#F7C978'} stroke={INK} strokeWidth={2.5} />))}
  </g>
)
// # white pointer tag
const Tag: React.FC<{ x: number; y: number; w: number; t: string; fg: string; r?: number }> = ({ x, y, w, t, fg, r = 0 }) => (
  <g transform={`rotate(${r} ${x} ${y})`}>
    <rect x={x - w / 2} y={y - 46} width={w} height={92} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <text x={x} y={y + 26} textAnchor="middle" fill={fg} style={BB(72, 1)}>{t}</text>
  </g>
)
const Bill: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-56} y={-28} width={112} height={56} rx={6} fill="#7CCB86" stroke={INK} strokeWidth={5} />
    <circle r={15} fill="#BFE8C4" stroke={INK} strokeWidth={3} />
    <text x={0} y={8} textAnchor="middle" fill="#2E7A3A" style={BB(22, 0)}>$</text>
  </g>
)

const PK1 = pair3('The Parking Lot Cheat Code', 'pk1', 'MIX: golden-hour downtown parking lot packed with colourful cars, office towers behind, stadium glowing with light beams (concert night), EVENT PARKING $40 sign by the pay machine, our hero cheering in the middle with cash flying, tag $25,000/MO. Headline "PARKING LOT / CHEAT CODE" white + lilac on warm gold.', () => (
  <g>
    <defs>
      <linearGradient id="pksky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFB04A" /><stop offset="0.5" stopColor="#FFD45E" /><stop offset="1" stopColor="#FFEDB0" />
      </linearGradient>
      <radialGradient id="pkglow"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#pksky)" />
    <circle cx={540} cy={1000} r={260} fill="url(#pkglow)" />
    {/* # skyline: office towers left, stadium right with light beams */}
    <Tower x={-20} w={200} top={620} col="#E0A070" />
    <Tower x={170} w={170} top={760} col="#C98A62" />
    <Tower x={330} w={150} top={860} col="#E8B488" />
    {[[760, -30], [1000, 25]].map(([bx, a], k) => <path key={k} d={`M${bx} 980 L${bx + a * 6 - 70} 520 H${bx + a * 6 + 70} Z`} fill="#FFFFFF" opacity={0.45} />)}
    <g>
      <path d="M560 1300 V1060 Q820 950 1100 1060 V1300 Z" fill="#8E7CC3" stroke={INK} strokeWidth={6} />
      <path d="M560 1110 Q820 1000 1100 1110" fill="none" stroke="#FFF3B5" strokeWidth={10} />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={590 + k * 56} y={1150} width={30} height={60} rx={6} fill="#6A59A0" stroke={INK} strokeWidth={3} />)}
      {[760, 1000].map((px) => <g key={px}><rect x={px - 6} y={980} width={12} height={110} fill="#5A5A6A" stroke={INK} strokeWidth={3} /><rect x={px - 40} y={960} width={80} height={30} rx={6} fill="#FFF8D6" stroke={INK} strokeWidth={4} /></g>)}
    </g>
    {/* # the lot: asphalt + painted bays */}
    <rect x={0} y={1290} width={1080} height={700} fill="#5A5F6B" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150 - 10} 1300 L${k * 150 - 60} 1440`} stroke="#FFFFFF" strokeWidth={8} />)}
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 180 - 40} 1540 L${k * 180 - 110} 1740`} stroke="#FFFFFF" strokeWidth={9} />)}
    {/* # back row of cars */}
    {['#E5484D', '#3E8FE0', '#F2C94C', '#3EB489', '#F28A3C', '#B07CE8', '#E5484D'].map((c, k) => <Car key={k} x={40 + k * 150} y={1430} s={0.6} col={c} flip={k % 2 === 1} />)}
    {/* # front row */}
    <Car x={110} y={1720} s={0.95} col="#3EB489" />
    <Car x={970} y={1720} s={0.95} col="#3E8FE0" flip />
    {/* # pay machine + event sign */}
    <g transform="translate(250 1560)">
      <rect x={-34} y={-150} width={68} height={150} rx={10} fill="#E8ECF2" stroke={INK} strokeWidth={6} />
      <rect x={-22} y={-130} width={44} height={30} rx={4} fill="#BFF5EE" stroke={INK} strokeWidth={3} />
      <rect x={-6} y={-460} width={12} height={300} fill="#5A5A6A" stroke={INK} strokeWidth={3} />
      <g transform="rotate(-4 0 -470)">
        <rect x={-150} y={-580} width={300} height={170} rx={16} fill="#E5484D" stroke={INK} strokeWidth={7} />
        <text x={0} y={-522} textAnchor="middle" fill="#FFFFFF" style={BB(44, 1)}>EVENT PARKING</text>
        <text x={0} y={-440} textAnchor="middle" fill="#FFE27A" style={BB(84, 1)}>$40</text>
      </g>
    </g>
    {/* # hero cheering in the middle, cash flying */}
    <Person pose="celebrate" face="smiling" x={600} y={1800} head={112} />
    {[[430, 1080, -20], [800, 1110, 18], [560, 980, 8], [900, 1250, -12], [400, 1270, 24]].map(([x, y, r], k) => <Bill key={k} x={x} y={y} r={r} />)}
    <Tag x={885} y={1500} w={360} t="$25,000/MO" fg="#2E9A4E" r={4} />
    {/* # headline = the title */}
    <Head p="white-lilac" lines={[{ t: 'PARKING LOT', size: 170 }, { t: 'CHEAT CODE', size: 190 }]} x={540} y={300} />
  </g>
))

export const PK1212COVER: V2[] = [...PK1]
