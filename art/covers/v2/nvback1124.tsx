// ============================================================
// COVER — "NVIDIA Almost Lost Jensen Huang. Could It Survive Without Him?" (2026-11-24)
// Made for the 3D-world video built in style3d-spike (out/NVIDIA_Almost_Lost_Jensen_FINAL.mp4).
// Real story: Jensen Huang resigned on Nov 12 2026 and the board reinstated him on Nov 23 (NVIDIA 8-Ks).
// MIX style (covers.md v2): one clear mini-story at a glance -
//   the glass HQ with its triangle facade and green sign; Jensen (approved drawing, smiling) striding
//   back toward the open doors; a desk calendar beside him whose 11 torn-off NOV pages (12 -> 22) fly
//   away behind him; our hero in the crowd cheering. Headline adds to the title: "GONE 11 DAYS."
// Palette white-gold on a soft sky (cover-palcheck: 88, not recent). Light background = not a crash video.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { L3, Art, H, Person } from './long1116'
import { Famous } from './famous'

// # a torn-off calendar page (NOV + day number), tilted
const Page: React.FC<{ x: number; y: number; d: number; r: number; s?: number }> = ({ x, y, d, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeLinejoin="round">
    <rect x={-58} y={-70} width={116} height={140} rx={8} fill="#FBF8EE" strokeWidth={6} />
    <rect x={-58} y={-70} width={116} height={36} rx={8} fill="#D8262E" strokeWidth={6} />
    <text x={0} y={-43} textAnchor="middle" style={{ font: '400 30px "Bebas Neue"' }} fill="#FFFFFF" stroke="none">NOV</text>
    <text x={0} y={46} textAnchor="middle" style={{ font: '400 82px "Bebas Neue"' }} fill="#1C1D22" stroke="none">{d}</text>
  </g>
)

const BACK = L3('NVIDIA Almost Lost Jensen Huang. Could It Survive Without Him?', 'nvb', 'The glass NVIDIA HQ (triangle facade, green sign); Jensen Huang (approved drawing, big grin) striding back to its open doors; a desk calendar beside him with eleven torn NOV pages (12-22) flying off behind him; our hero cheering in the crowd: "GONE 11 DAYS."', ({ c }) => (
  <g>
    <Bg c={c} id="nvb" top="#8CC8EC" bottom="#DCEFF8" vig={0.18} />
    <Art c={c} box={[900, 110, 1890, 1010]} floor="#C9C2B4">
      {/* # the HQ: glass box with a triangle facade and the green sign */}
      <g stroke={INK} strokeLinejoin="round">
        <rect x={930} y={250} width={950} height={520} fill="#9CC4DE" strokeWidth={10} />
        {Array.from({ length: 4 }, (_, row) => Array.from({ length: 12 }, (_, k) => {
          const x = 930 + k * 80 + (row % 2) * 40, y = 280 + row * 120
          return <path key={row + '-' + k} d={`M${x} ${y + 110} L${x + 40} ${y} L${x + 80} ${y + 110} Z`} fill={(row + k) % 3 ? '#FFE7B8' : '#CFE6F5'} strokeWidth={5} />
        }))}
        <path d="M920 250 L1000 170 L1080 250 L1160 170 L1240 250 L1320 170 L1400 250 L1480 170 L1560 250 L1640 170 L1720 250 L1800 170 L1890 250 Z" fill="#3A3E46" strokeWidth={9} />
        <rect x={1150} y={190} width={110} height={70} rx={10} fill="#76B900" strokeWidth={7} />
        <text x={1440} y={244} textAnchor="middle" style={{ font: '400 74px "Bebas Neue"' }} fill="#76B900" stroke={INK} strokeWidth={3}>NVIDIA</text>
        {/* # the entrance: doors swung open, warm light inside */}
        <rect x={1300} y={560} width={300} height={210} fill="#FFE2A8" strokeWidth={8} />
        <path d="M1300 560 L1250 590 L1250 790 L1300 770 Z M1600 560 L1650 590 L1650 790 L1600 770 Z" fill="#BFE0F2" strokeWidth={7} />
      </g>
      {/* # plaza */}
      <rect x={880} y={770} width={1040} height={300} fill="#D8D0C2" stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${900 + k * 260} 770 L${860 + k * 300} 1070`} stroke="#B8AE9E" strokeWidth={5} />)}
      {/* # the calendar on its stand, and the torn pages flying off behind Jensen */}
      <g stroke={INK} strokeLinejoin="round">
        <path d="M1020 960 L1180 960 L1160 820 L1040 820 Z" fill="#2A2C32" strokeWidth={7} />
        <rect x={1030} y={680} width={140} height={150} rx={8} fill="#FBF8EE" strokeWidth={7} />
        <rect x={1030} y={680} width={140} height={40} rx={8} fill="#D8262E" strokeWidth={7} />
        <text x={1100} y={712} textAnchor="middle" style={{ font: '400 34px "Bebas Neue"' }} fill="#FFFFFF" stroke="none">NOV</text>
        <text x={1100} y={808} textAnchor="middle" style={{ font: '400 92px "Bebas Neue"' }} fill="#1C1D22" stroke="none">23</text>
      </g>
      {[12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].map((d, i) => <Page key={d} d={d} x={1000 + Math.cos(i * 0.62) * (60 + i * 18) - i * 10} y={600 - i * 34 + Math.sin(i * 1.3) * 30} r={-30 + i * 11} s={0.62 + i * 0.03} />)}
      {/* # Jensen striding back to the doors */}
      <Famous who="jensen" mood="smiling" x={1470} y={700} s={0.62} />
      {/* # our hero cheering in front */}
      <Person who="worker" pose="cheer" face="happy" x={1790} y={1000} head={70} />
    </Art>
    <H c={c} p="white-gold" lines={[{ t: 'GONE', size: 250 }, { t: '11 DAYS.', size: 230 }]} x={470} y={320} />
  </g>
))

export const NVBACK1124: V2[] = BACK
