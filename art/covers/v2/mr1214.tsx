// ============================================================
// COVER v2: "Why Chasing Money Keeps You From Getting Rich" (2026-12-14), MIX style — ink paradox Short.
// v2 2026-12-15: owner HATED v1 (flat purple wallpaper, empty split-screen). Rebuilt to the Parking Lot bar:
//   ONE real place with depth — a busy downtown street on a bright morning. Our hero sprints big in the middle,
//   sweating, reaching for a dollar bill blowing away just out of reach (more bills flying further ahead).
//   Right beside him, in a sunny front yard, a money tree heavy with gold coins — he runs straight past it
//   without looking ("the more you need money today, the more you overlook everything that could grow").
//   Fact tag STILL $0 (the video: "every single morning he still starts again from zero").
// Bg: morning teal sky #4FC3D9 → peach (new); palcheck → white-orange (88).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

const WALK = 1560 // # sidewalk line (feet)
const Bill: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-56} y={-28} width={112} height={56} rx={6} fill="#7CCB86" stroke={INK} strokeWidth={5} />
    <circle r={15} fill="#BFE8C4" stroke={INK} strokeWidth={3} />
    <text x={0} y={8} textAnchor="middle" fill="#2E7A3A" style={BB(22, 0)}>$</text>
  </g>
)
const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 24 }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#FFD45E" stroke={INK} strokeWidth={4} /><text x={0} y={r * 0.38} textAnchor="middle" fill="#B8860B" style={BB(r * 1.1, 1)}>$</text></g>
)
// # shop / office block with lit windows + awning
const Block: React.FC<{ x: number; w: number; top: number; col: string; awn?: string; sign?: string }> = ({ x, w, top, col, awn, sign }) => (
  <g>
    <rect x={x} y={top} width={w} height={WALK - top} fill={col} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor((WALK - 260 - top) / 70) }, (_, r) => Array.from({ length: Math.floor((w - 20) / 52) }, (_, c) =>
      <rect key={`${r}-${c}`} x={x + 18 + c * 52} y={top + 28 + r * 70} width={30} height={40} fill={(r * 5 + c * 3) % 4 === 0 ? '#FFF3B5' : '#BFE6FF'} stroke={INK} strokeWidth={2.5} />))}
    {awn && <g><rect x={x + 10} y={WALK - 230} width={w - 20} height={150} fill="#BFE6FF" stroke={INK} strokeWidth={5} />
      <path d={`M${x} ${WALK - 260} H${x + w} L${x + w - 10} ${WALK - 210} H${x + 10}Z`} fill={awn} stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.floor(w / 40) }, (_, k) => <path key={k} d={`M${x + 20 + k * 40} ${WALK - 258} L${x + 16 + k * 40} ${WALK - 212}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.7} />)}</g>}
    {sign && <g><rect x={x + w / 2 - 90} y={WALK - 320} width={180} height={50} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text x={x + w / 2} y={WALK - 282} textAnchor="middle" fill={INK} style={BB(34, 1)}>{sign}</text></g>}
  </g>
)

const MR1 = pair3('Why Chasing Money Keeps You From Getting Rich', 'mr1', 'MIX v2: bright morning downtown street with depth (shops + offices, bus, cars); hero sprinting big in the middle, sweating, reaching for a dollar bill blowing away out of reach; beside him a sunny front yard with a money tree heavy with gold coins that he runs straight past; tag STILL $0. Headline "CHASING MONEY / KEEPS YOU BROKE" (owner pick 2026-12-15) white + orange on teal-to-peach sky.', () => (
  <g>
    <defs>
      <linearGradient id="mrsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4FC3D9" /><stop offset="0.55" stopColor="#9EDFE6" /><stop offset="1" stopColor="#FFE0B8" />
      </linearGradient>
      <radialGradient id="mrsun"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#mrsky)" />
    <circle cx={900} cy={780} r={300} fill="url(#mrsun)" />
    <circle cx={900} cy={780} r={70} fill="#FFF3B5" stroke={INK} strokeWidth={6} />
    {/* # far skyline (pale) */}
    {[[0, 820, 140], [130, 900, 120], [560, 860, 130], [690, 940, 110], [940, 880, 150]].map(([x, t, w], k) => <rect key={k} x={x} y={t} width={w} height={WALK - t} fill="#A9CFE0" />)}
    {/* # street blocks left (offices + café) */}
    <Block x={640} w={200} top={1040} col="#F7C978" />
    <Block x={830} w={270} top={960} col="#F29E6B" awn="#E5484D" sign="CAFE" />
    {/* # front yard LEFT (behind him: he already ran past it): fence, grass, money tree heavy with coins */}
    <rect x={-20} y={1300} width={470} height={WALK - 1300} fill="#7DCB6A" stroke={INK} strokeWidth={6} />
    <g>
      <path d="M188 1500 Q180 1360 166 1240 L216 1240 Q226 1360 238 1500Z" fill="#8A5A3B" stroke={INK} strokeWidth={6} />
      <circle cx={130} cy={1140} r={150} fill="#4FAE5A" stroke={INK} strokeWidth={7} />
      <circle cx={280} cy={1110} r={140} fill="#5FBF6A" stroke={INK} strokeWidth={7} />
      <circle cx={210} cy={1000} r={150} fill="#6CCB76" stroke={INK} strokeWidth={7} />
      {[[110, 1080], [200, 950], [290, 1060], [160, 1180], [250, 1170], [330, 1150], [80, 1170], [220, 1060]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={28} />)}
      {[[60, 1520], [380, 1520]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={22} />)}
    </g>
    {Array.from({ length: 11 }, (_, k) => <g key={k}><rect x={-10 + k * 40} y={1420} width={18} height={130} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-20} y={1450} width={470} height={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {/* # sidewalk + road with a bus and car */}
    <rect x={0} y={WALK - 10} width={1080} height={150} fill="#E8DFCF" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} ${WALK - 10} V${WALK + 140}`} stroke="#CFC4B0" strokeWidth={5} />)}
    <rect x={0} y={WALK + 140} width={1080} height={300} fill="#5A5F6B" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 200} y={WALK + 270} width={110} height={16} rx={8} fill="#FFFFFF" opacity={0.7} />)}
    {/* # motion lines behind the hero */}
    {[0, 1, 2].map((k) => <path key={k} d={`M${250 + k * 20} ${1290 + k * 70} H${380 + k * 20}`} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />)}
    {/* # hero sprinting, big, reaching for the bill ahead */}
    <Person who="hero" pose="runA" face="worried" x={560} y={WALK + 120} head={118} />
    {/* # sweat drops */}
    {[[470, 1150, 0.9], [452, 1210, 0.7]].map(([x, y, s], k) => <path key={k} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -26 Q18 0 0 14 Q-18 0 0 -26Z" fill="#BFE6FF" stroke={INK} strokeWidth={4} />)}
    {/* # bills blowing away, just out of reach, more further ahead */}
    <Bill x={810} y={1170} r={-18} s={1.25} />
    <Bill x={930} y={1030} r={22} s={1.05} />
    <Bill x={1010} y={890} r={-10} s={0.85} />
    <path d="M720 1220 Q750 1200 770 1210 M730 1150 Q760 1140 775 1150" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" />
    {/* # fact tag */}
    <g transform="rotate(-5 850 1800)">
      <rect x={680} y={1740} width={340} height={104} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={850} y={1820} textAnchor="middle" fill="#E5484D" style={BB(80, 1)}>STILL $0</text>
    </g>
    {/* # headline = the title */}
    <Head p="white-orange" lines={[{ t: 'CHASING MONEY', size: 150 }, { t: 'KEEPS YOU BROKE', size: 160 }]} x={540} y={300} />
  </g>
))

export const MR1214COVER: V2[] = [...MR1]
