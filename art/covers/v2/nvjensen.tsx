// ============================================================
// COVERS — the two Nvidia-after-Jensen videos (2026-11-17)
//   LONG  "Can Nvidia Survive Without Jensen Huang?"  — the empty keynote stage (the long's own world)
//   SHORT "Nvidia Lost Jensen Huang. What Happens Now?" — the night ship's bridge (the Short's own world)
// Rules (covers.md v2): main idea of the title, 2–4 word headline that ADDS to the title, recognisable Famous
// Jensen, palette-checked colours (long white-lime on plum, short white-gold on night teal), nothing covering anything.
// ============================================================
import React from 'react'
import { CoverCanvas } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { v2, Bg, Sign, Stamp, INK, type V2 } from './kit'
import { Head } from './headline'
import { L3, Art, H, Person } from './long1116'
import { Famous } from './famous'
import { Ship, Helm, CaptainCap, NightSea } from '../../diorama/nvship/kit'

const Logo: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(30 ${y})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
const pair3 = (title: string, id: string, concept: string, S: React.FC): V2[] => [
  v2('shorts', title, `${id}-yt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={180} /></CoverCanvas>),
  v2('shorts', title, `${id}-fb`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={30} /></CoverCanvas>),
  v2('shorts', title, `${id}-tt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={270} /></CoverCanvas>),
]
const T = (x: number, y: number, t: string, size: number, fill: string, r = 0) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill}>{t}</text>

// ============================================================ LONG — the empty stage
// # Jensen on the giant keynote screen, the screen cracked and a red arrow crashing across it; on stage a spotlit
// # empty stool with his black leather jacket draped over it; our hero shocked holding a $239 → $163 share tag.
const LONG = L3('Can Nvidia Survive Without Jensen Huang?', 'nvj', 'A keynote stage: Jensen Huang (approved drawing) on the giant screen, the screen cracked with a red arrow crashing across it; under a spotlight an empty stool with his black leather jacket draped on it; our hero shocked with a $239 → $163 tag: "EMPTY STAGE. −$2 TRILLION."', ({ c }) => (
  <g>
    <Bg c={c} id="nvj" top="#4A1A66" bottom="#12051C" vig={0.4} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#2A1408">
      {/* # stage floor */}
      <rect x={900} y={930} width={1060} height={150} fill="#5A2E1C" stroke={INK} strokeWidth={8} />
      <rect x={900} y={922} width={1060} height={18} fill="#E0B04E" stroke={INK} strokeWidth={5} />
      {/* # velvet curtains at both edges */}
      {[960, 1820].map((cx, k) => <g key={k}><path d={`M${cx - 60} 140 L${cx + 60} 140 L${cx + (k ? 40 : 80)} 930 L${cx - (k ? 80 : 40)} 930 Z`} fill="#8A1E3A" stroke={INK} strokeWidth={6} />
        {[-30, 0, 30].map((d) => <path key={d} d={`M${cx + d} 150 L${cx + d * 1.4} 920`} stroke="#5A1026" strokeWidth={6} />)}</g>)}
      {/* # the giant screen with Jensen, cracked, and a crashing red arrow */}
      <rect x={1060} y={170} width={680} height={440} rx={14} fill="#0C1A10" stroke={INK} strokeWidth={10} />
      <clipPath id="nvj-scr"><rect x={1066} y={176} width={668} height={428} rx={10} /></clipPath>
      <g clipPath="url(#nvj-scr)">
        <circle cx={1500} cy={420} r={240} fill="#76B900" opacity={0.25} />
        <Famous who="jensen" mood="worried" x={1500} y={640} s={0.56} />
      </g>
      <path d="M1700 176 L1680 280 L1720 360 L1690 460 L1730 604 M1680 280 L1650 300" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinejoin="round" />
      <path d="M1100 210 L1170 330 L1140 400 L1230 520" stroke="#FF3B30" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1262 576 L1196 520 L1262 494 Z" fill="#FF3B30" stroke="#FF3B30" strokeWidth={14} strokeLinejoin="round" />
      {/* # the spotlight on the empty stool with his jacket draped over it */}
      <path d="M1520 140 L1600 140 L1720 940 L1400 940 Z" fill="#FFF1C8" opacity={0.18} />
      <ellipse cx={1560} cy={945} rx={170} ry={26} fill="#FFF1C8" opacity={0.35} />
      <g stroke={INK} strokeLinejoin="round">
        <ellipse cx={1560} cy={760} rx={78} ry={20} fill="#3A2A20" strokeWidth={6} />
        <path d="M1500 770 L1478 940 M1620 770 L1642 940 M1530 780 L1524 940 M1590 780 L1596 940" stroke="#2A1A10" strokeWidth={10} fill="none" />
        <path d="M1496 860 L1624 860" stroke="#2A1A10" strokeWidth={8} />
        {/* # the black leather jacket draped on the seat */}
        <path d="M1484 752 Q1560 720 1636 752 L1660 860 L1618 868 L1600 790 L1520 790 L1502 868 L1460 860 Z" fill="#14161C" strokeWidth={6} />
        <path d="M1540 752 L1560 800 L1580 752" stroke="#4A4E5A" strokeWidth={5} fill="none" />
        <path d="M1500 780 Q1510 800 1500 830" stroke="#5A5E6A" strokeWidth={4} fill="none" />
      </g>
      {/* # our hero, shocked, holding the share tag */}
      <Person who="investor" pose="shock" face="shocked" x={1290} y={930} head={72} />
      <Sign x={1080} y={840} w={300} h={70} bg="#FFFFFF" t="$239 → $163" fg="#C81E1E" size={50} r={-4} />
    </Art>
    <H c={c} p="white-lime" lines={[{ t: 'EMPTY STAGE.', size: 210 }, { t: '−$2 TRILLION', size: 200 }]} x={500} y={300} />
  </g>
))

// ============================================================ SHORT — the captain walked off
// # The night bridge: through the big window the green NVIDIA ship lists in a storm, lightning behind it; the brass
// # helm with the captain's cap left on it; Jensen behind the console looking back, worried; a −$2 TRILLION stamp.
const SHORT = pair3('Nvidia Lost Jensen Huang. What Happens Now?', 'nvs', 'A ship\'s bridge at night: through the window the green NVIDIA ship lists in a storm under lightning; the brass helm with the captain\'s cap left on it; Jensen Huang (approved drawing) behind the console looking back, worried; a red −$2 TRILLION stamp: "THE CAPTAIN QUIT."', () => (
  <g>
    <Bg c="tall" id="nvs" top="#0B2A3A" bottom="#04121C" vig={0.35} />
    {/* # wood walls */}
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 120} y={540} width={116} height={1380} fill={k % 2 ? '#3A2414' : '#33200F'} />)}
    {/* # the window onto the storm */}
    <clipPath id="nvs-win"><rect x={70} y={600} width={940} height={560} rx={18} /></clipPath>
    <g clipPath="url(#nvs-win)">
      <NightSea id="nvs-sea" f={40} hz={930} moonX={880} moonY={700} storm={1} />
      <rect x={70} y={600} width={940} height={560} fill="#EAF2FF" opacity={0.16} />
      <path d="M700 600 L650 760 L700 760 L630 930" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinejoin="round" />
      <g transform="rotate(-9 380 930)"><Ship x={360} y={950} s={0.5} f={0} bob={0} /></g>
      <rect x={70} y={985} width={940} height={180} fill="#0E3A4E" />
      <path d="M70 985 Q300 960 540 990 T1010 980" stroke="#5FB3C9" strokeWidth={6} fill="none" />
    </g>
    <rect x={70} y={600} width={940} height={560} rx={18} fill="none" stroke="#E0B04E" strokeWidth={18} />
    {/* # Jensen behind the console, looking back */}
    <Famous who="jensen" mood="worried" x={800} y={1240} s={0.6} />
    {/* # the console */}
    <path d="M40 1240 L1040 1240 L1060 1460 L20 1460 Z" fill="#3B2A1E" stroke={INK} strokeWidth={8} />
    <rect x={40} y={1222} width={1000} height={32} rx={8} fill="#E0B04E" stroke="#8A6420" strokeWidth={5} />
    <rect x={0} y={1460} width={1080} height={460} fill="#4A2E18" />
    {/* # the helm with the cap left on it */}
    <Helm x={300} y={1170} r={118} spin={12} />
    <CaptainCap x={300} y={1010} s={0.78} r={-8} />
    <Stamp x={540} y={1560} t="−$2 TRILLION" size={96} fill="#FFFFFF" ring="#C81E1E" r={-4} />
    <Head p="white-gold" lines={[{ t: 'THE CAPTAIN', size: 200 }, { t: 'QUIT.', size: 250 }]} x={540} y={270} />
  </g>
))

export const NVJENSEN_LONG: V2[] = LONG
export const NVJENSEN_SHORT: V2[] = SHORT
void T
