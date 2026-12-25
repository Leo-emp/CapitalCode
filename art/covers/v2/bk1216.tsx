// ============================================================
// COVER v2: "How Banks Actually Make Money" (2026-12-16), MIX style — ink bank Short (job 20261215-0258).
// Owner brief 2026-12-16: headline "HOW BANKS ACTUALLY MAKE MONEY", rich detailed dense CC MIX style.
// ONE real place with depth: a grand bank lobby (plum walls, marble columns, chandelier, teller windows,
// rope barriers, clock, plants). Centre back: the giant round vault door swung open, stuffed with cash + gold.
// Right: the smug manager hands a fat $10,000 stack to a borrower under a "LOANS 7%" sign.
// Left foreground: YOU walking out happy holding one tiny $3 coin, "SAVINGS 0.03%" sign above you.
// Fact tag: "BANK $700 / YOU $3" (the video's punchline).
// Bg: deep plum #5E1F3C (recent covers were green / orange / blue / pink); palcheck → white-cyan (80, not recent).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

const FLOOR = 1600 // # lobby floor line (feet)

// # one banknote (rotatable)
const Bill: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-56} y={-28} width={112} height={56} rx={6} fill="#7CCB86" stroke={INK} strokeWidth={5} />
    <circle r={15} fill="#BFE8C4" stroke={INK} strokeWidth={3} />
    <text x={0} y={8} textAnchor="middle" fill="#2E7A3A" style={BB(22, 0)}>$</text>
  </g>
)
// # a banded cash brick (seen side-on)
const Brick: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 90, h = 34 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={4} fill="#7CCB86" stroke={INK} strokeWidth={4} />
    <rect x={x + w / 2 - 10} y={y} width={20} height={h} fill="#F5E6B8" stroke={INK} strokeWidth={3} />
  </g>
)
// # a gold bar (trapezoid)
const Gold: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path d={`M${x} ${y} H${x + 80} L${x + 68} ${y - 30} H${x + 12}Z`} fill="#FFD45E" stroke={INK} strokeWidth={4} />
)
// # marble column with base + capital
const Column: React.FC<{ x: number; top: number }> = ({ x, top }) => (
  <g>
    <rect x={x - 20} y={top} width={120} height={36} fill="#F4EBDD" stroke={INK} strokeWidth={6} />
    <rect x={x} y={top + 36} width={80} height={FLOOR - top - 76} fill="#EFE4D2" stroke={INK} strokeWidth={6} />
    {[18, 40, 62].map((d) => <path key={d} d={`M${x + d} ${top + 50} V${FLOOR - 54}`} stroke="#D5C6AE" strokeWidth={5} />)}
    <rect x={x - 20} y={FLOOR - 40} width={120} height={40} fill="#F4EBDD" stroke={INK} strokeWidth={6} />
  </g>
)
// # a sign card on the wall
const Sign: React.FC<{ x: number; y: number; w: number; label: string; big: string; col: string }> = ({ x, y, w, label, big, col }) => (
  <g>
    <rect x={x} y={y} width={w} height={130} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text x={x + w / 2} y={y + 44} textAnchor="middle" fill={INK} style={BB(36, 1)}>{label}</text>
    <text x={x + w / 2} y={y + 112} textAnchor="middle" fill={col} style={BB(70, 1)}>{big}</text>
  </g>
)

const BK1 = pair3('How Banks Actually Make Money', 'bk1', 'MIX dense: grand plum bank lobby with marble columns, chandelier, teller windows, clock, rope barriers and plants; giant round vault door open in the back stuffed with cash bricks and gold bars; right: smug manager hands a fat cash stack to a borrower under "LOANS 7%"; left foreground: you walking out happy with one tiny $3 coin under "SAVINGS 0.03%". Tag "BANK $700 / YOU $3". Headline "HOW BANKS ACTUALLY / MAKE MONEY" white + cyan on deep plum.', () => (
  <g>
    <defs>
      <linearGradient id="bkwall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4A1630" /><stop offset="0.5" stopColor="#5E1F3C" /><stop offset="1" stopColor="#7A2C4C" />
      </linearGradient>
      <radialGradient id="bkglow"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></radialGradient>
      <radialGradient id="bkvault"><stop offset="0" stopColor="#FFF3B5" stopOpacity="0.9" /><stop offset="1" stopColor="#FFF3B5" stopOpacity="0" /></radialGradient>
    </defs>
    {/* # plum wall with damask stripes */}
    <rect x={0} y={0} width={1080} height={1920} fill="url(#bkwall)" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130 + 20} y={620} width={50} height={FLOOR - 620} fill="#6A2446" opacity={0.6} />)}
    {/* # gold crown moulding under the headline */}
    <rect x={0} y={600} width={1080} height={26} fill="#E8B84A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 27 }, (_, k) => <rect key={k} x={k * 40 + 8} y={630} width={22} height={18} fill="#E8B84A" stroke={INK} strokeWidth={3} />)}

    {/* # chandelier + warm glow */}
    <circle cx={540} cy={760} r={260} fill="url(#bkglow)" />
    <path d="M540 626 V690" stroke={INK} strokeWidth={6} />
    <path d="M440 720 Q540 790 640 720" stroke="#E8B84A" strokeWidth={12} fill="none" />
    <path d="M440 720 Q540 790 640 720" stroke={INK} strokeWidth={3} fill="none" />
    {[440, 490, 540, 590, 640].map((x, k) => <g key={k}><rect x={x - 6} y={k === 2 ? 740 : 700} width={12} height={30} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><circle cx={x} cy={k === 2 ? 732 : 692} r={9} fill="#FFD45E" /></g>)}
    {[465, 515, 565, 615].map((x) => <path key={x} d={`M${x} 760 l-8 22 l8 14 l8 -14z`} fill="#BFF5EE" stroke={INK} strokeWidth={3} />)}

    {/* # wall clock */}
    <g transform="translate(150 740)">
      <circle r={62} fill="#F4EBDD" stroke={INK} strokeWidth={6} />
      <circle r={50} fill="#FFFFFF" stroke="#E8B84A" strokeWidth={5} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-2} y={-46} width={4} height={10} fill={INK} transform={`rotate(${k * 30})`} />)}
      <path d="M0 0 L0 -32 M0 0 L22 10" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>

    {/* # the giant vault door, open, centre back */}
    <circle cx={540} cy={1130} r={300} fill="url(#bkvault)" />
    <rect x={330} y={880} width={420} height={500} rx={30} fill="#7A7F8C" stroke={INK} strokeWidth={8} />
    <circle cx={540} cy={1110} r={200} fill="#3A3D48" stroke={INK} strokeWidth={8} />
    {/* # inside the vault: shelves of cash + gold */}
    <circle cx={540} cy={1110} r={180} fill="#FFE9A8" stroke={INK} strokeWidth={5} />
    {[1010, 1090, 1170].map((sy) => <rect key={sy} x={375} y={sy} width={330} height={10} fill="#8A5A3B" stroke={INK} strokeWidth={3} />)}
    {[410, 505, 600].map((x) => <g key={x}><Brick x={x} y={976} /><Brick x={x + 8} y={942} w={74} /></g>)}
    {[400, 480, 560, 640].map((x) => <Gold key={x} x={x - 8} y={1090} />)}
    {[420, 470, 520, 570].map((x) => <Gold key={x} x={x} y={1060} />)}
    {[395, 490, 585].map((x) => <Brick key={x} x={x} y={1136} w={96} />)}
    {/* # the swung-open door (seen at an angle on the right of the opening) */}
    <path d="M738 920 L860 960 L860 1260 L738 1300Z" fill="#9AA0AE" stroke={INK} strokeWidth={8} />
    <ellipse cx={800} cy={1110} rx={42} ry={120} fill="#B9BECA" stroke={INK} strokeWidth={6} />
    {[0, 60, 120].map((a) => <path key={a} d="M800 1060 V1160" stroke={INK} strokeWidth={8} transform={`rotate(${a} 800 1110) scale(1 1)`} />)}
    <circle cx={800} cy={1110} r={16} fill="#E8B84A" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={540 + 190 * Math.cos((k * Math.PI) / 4)} cy={1110 + 190 * Math.sin((k * Math.PI) / 4)} r={10} fill="#B9BECA" stroke={INK} strokeWidth={3} />)}
    <rect x={430} y={900} width={220} height={52} rx={8} fill="#E8B84A" stroke={INK} strokeWidth={5} />
    <text x={540} y={940} textAnchor="middle" fill={INK} style={BB(42, 1)}>VAULT</text>

    {/* # columns framing the room */}
    <Column x={40} top={880} />
    <Column x={960} top={880} />

    {/* # wall signs */}
    <Sign x={150} y={880} w={240} label="SAVINGS" big="0.03%" col="#7A8090" />
    <Sign x={760} y={700} w={240} label="LOANS" big="7%" col="#E5484D" />

    {/* # teller counter (back right) with window bars */}
    <rect x={880} y={1300} width={200} height={FLOOR - 1300} fill="#8A5A3B" stroke={INK} strokeWidth={6} />
    {[900, 940, 980, 1020, 1060].map((x) => <path key={x} d={`M${x} 1180 V1300`} stroke="#E8B84A" strokeWidth={6} />)}
    <rect x={880} y={1170} width={200} height={16} fill="#E8B84A" stroke={INK} strokeWidth={4} />

    {/* # marble floor in perspective */}
    <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#E9DCC6" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 11 }, (_, k) => <path key={k} d={`M${540 + (k - 5) * 60} ${FLOOR} L${540 + (k - 5) * 260} 1920`} stroke="#CDBA9A" strokeWidth={4} />)}
    {[1660, 1740, 1840].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#CDBA9A" strokeWidth={4} />)}
    {/* # red carpet runner toward the vault */}
    <path d={`M440 ${FLOOR} H640 L760 1920 H320Z`} fill="#C8323C" stroke={INK} strokeWidth={6} />
    <path d={`M460 ${FLOOR} H620 L725 1920 H355Z`} fill="none" stroke="#E8B84A" strokeWidth={5} />

    {/* # rope barriers */}
    {[250, 830].map((x) => <g key={x}><rect x={x - 8} y={FLOOR - 90} width={16} height={90} fill="#E8B84A" stroke={INK} strokeWidth={4} /><circle cx={x} cy={FLOOR - 96} r={14} fill="#E8B84A" stroke={INK} strokeWidth={4} /></g>)}
    <path d={`M250 ${FLOOR - 90} Q300 ${FLOOR - 40} 360 ${FLOOR - 80}`} stroke="#C8323C" strokeWidth={10} fill="none" />
    <path d={`M830 ${FLOOR - 90} Q780 ${FLOOR - 40} 720 ${FLOOR - 80}`} stroke="#C8323C" strokeWidth={10} fill="none" />

    {/* # potted plants on both sides */}
    {[[110, 1600], [1010, 1600]].map(([x, y], k) => <g key={k}>
      <path d={`M${x - 46} ${y - 90} H${x + 46} L${x + 34} ${y} H${x - 34}Z`} fill="#E8B84A" stroke={INK} strokeWidth={5} />
      {[-40, -14, 14, 40].map((d) => <ellipse key={d} cx={x + d} cy={y - 140 - Math.abs(d)} rx={22} ry={56} fill="#4FAE5A" stroke={INK} strokeWidth={4} transform={`rotate(${d * 0.8} ${x + d} ${y - 140})`} />)}
    </g>)}

    {/* # RIGHT: manager desk, smug manager handing a fat stack to the borrower */}
    <rect x={640} y={1440} width={300} height={160} fill="#6A3E28" stroke={INK} strokeWidth={6} />
    <rect x={620} y={1420} width={340} height={30} fill="#8A5A3B" stroke={INK} strokeWidth={6} />
    <rect x={660} y={1380} width={70} height={40} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <Person who="investor" pose="offer" face="smug" x={860} y={FLOOR - 10} head={84} main={false} flip />
    <Person who="buyer" pose="receive" face="smiling" x={690} y={FLOOR + 90} head={92} main={false} />
    {/* # money flying from the vault toward the loan */}
    <Bill x={640} y={1270} r={-20} s={0.75} />
    <Bill x={590} y={1330} r={14} s={0.65} />

    {/* # the $10,000 stack passing between them */}
    <g transform="translate(780 1310) rotate(-6)">
      {[0, 1, 2, 3].map((k) => <Brick key={k} x={-50} y={-k * 30} w={100} h={30} />)}
      <rect x={-56} y={-150} width={112} height={40} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <text x={0} y={-120} textAnchor="middle" fill={INK} style={BB(30, 1)}>$10,000</text>
    </g>
    {/* # LEFT foreground: YOU walking out happy with one tiny $3 coin */}
    <Person who="hero" pose="holdUp" face="smiling" x={330} y={FLOOR + 230} head={120} hold={(h) => (
      <g transform={`translate(${h.x} ${h.y - 30})`}>
        <circle r={46} fill="#FFD45E" stroke={INK} strokeWidth={6} />
        <text x={0} y={18} textAnchor="middle" fill="#B8860B" style={BB(52, 1)}>$3</text>
        {[[-64, -40], [64, -36], [0, -72]].map(([dx, dy], k) => <path key={k} d={`M${dx * 0.75} ${dy * 0.75} L${dx} ${dy}`} stroke="#FFF3B5" strokeWidth={7} strokeLinecap="round" />)}
      </g>)} />

    {/* # fact tag: the punchline */}
    <g transform="rotate(-4 790 1800)">
      <rect x={600} y={1714} width={400} height={150} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={800} y={1786} textAnchor="middle" fill="#2E9A4A" style={BB(66, 1)}>BANK $700</text>
      <text x={800} y={1846} textAnchor="middle" fill="#E5484D" style={BB(56, 1)}>YOU $3</text>
    </g>

    {/* # headline */}
    <Head p="white-cyan" lines={[{ t: 'HOW BANKS ACTUALLY', size: 128 }, { t: 'MAKE MONEY', size: 190 }]} x={540} y={280} />
  </g>
))

export const BK1216COVER: V2[] = [...BK1]
