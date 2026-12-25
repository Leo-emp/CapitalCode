// ============================================================
// COVERS v2 TEST (2026-11-13) — trial of the new cover rules from the
// thumbnail audit vs 13 big finance channels:
//   1. ≤ 4 huge words   2. no mascot — one hero object fills the frame
//   3. show the real brand cue   4. words spark curiosity, never repeat the title
//   5. must read at 168×94 (sidebar size)
// These break the current cover gate on purpose (it demands a hero and 3–12 words),
// so they are rendered by temp/v2render.ts, not `cc cover`. Owner decides which wins.
// ============================================================
import React from 'react'
import { CoverCanvas, Sky, Glow } from './kit'
import { Words } from './words'
import { makeCover } from './registry'

const JOB = 'v2-test'
const INK = '#05070C'

// ------------------------------------------------------------ shared bits
// # a soft spotlight cone from the top (light falling on the hero object)
const Cone: React.FC<{ id: string; x: number; top: number; bottom: number; w: number; color: string; o?: number }> = ({ id, x, top, bottom, w, color, o = 0.35 }) => (
  <g>
    <defs><linearGradient id={`cone-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={o} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient></defs>
    <path d={`M${x - 60} ${top} L${x + 60} ${top} L${x + w / 2} ${bottom} L${x - w / 2} ${bottom} Z`} fill={`url(#cone-${id})`} />
  </g>
)
// # a dark vignette so the eye goes to the middle
const Vignette: React.FC<{ id: string; o?: number }> = ({ id, o = 0.75 }) => (
  <g>
    <defs><radialGradient id={`vig-${id}`} cx="0.55" cy="0.5" r="0.75"><stop offset="0.55" stopColor={INK} stopOpacity={0} /><stop offset="1" stopColor={INK} stopOpacity={o} /></radialGradient></defs>
    <rect width={1920} height={1080} fill={`url(#vig-${id})`} />
  </g>
)

// ============================================================
// 1 — COSTCO: "Costco Barely Profits From What You Buy"
// Picture: a giant glowing membership card is the hero; the full cart behind it is dim.
// Words: "NOT THE FOOD" — the title says they barely profit; the cover hints where the money is.
// ============================================================
const MemberCard: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    {/* # drop shadow */}
    <rect x={-440} y={-260} width={900} height={560} rx={44} fill={INK} opacity={0.55} transform="translate(26 34)" />
    {/* # card body */}
    <rect x={-450} y={-280} width={900} height={560} rx={44} fill="#F7F4EE" stroke={INK} strokeWidth={12} />
    {/* # brand band: red block + blue block, like the real card */}
    <path d="M-450 -236 Q-450 -280 -406 -280 L120 -280 L60 -120 L-450 -120 Z" fill="#E31837" />
    <path d="M120 -280 L406 -280 Q450 -280 450 -236 L450 -120 L60 -120 Z" fill="#005DAA" />
    <text x={-400} y={-160} style={{ font: '400 128px "Bebas Neue"', letterSpacing: 6 }} fill="#FFFFFF">COSTCO</text>
    <text x={410} y={-168} textAnchor="end" style={{ font: '400 54px "Bebas Neue"', letterSpacing: 4 }} fill="#FFFFFF">WHOLESALE</text>
    {/* # gold chip */}
    <rect x={-390} y={-60} width={150} height={112} rx={18} fill="#E8B33A" stroke={INK} strokeWidth={7} />
    <path d="M-390 -4 L-240 -4 M-315 -60 L-315 52 M-350 -60 L-350 -4 M-280 -4 L-280 52" stroke="#9A6E12" strokeWidth={6} />
    {/* # member line + barcode */}
    <text x={-390} y={150} style={{ font: '400 82px "Bebas Neue"', letterSpacing: 8 }} fill="#1B2A44">EXECUTIVE MEMBER</text>
    {Array.from({ length: 34 }, (_, k) => <rect key={k} x={-390 + k * 22} y={190} width={k % 3 ? 8 : 14} height={60} fill="#1B2A44" />)}
    {/* # shine streak */}
    <path d="M150 -280 L260 -280 L-40 280 L-150 280 Z" fill="#FFFFFF" opacity={0.18} />
  </g>
)
// # a dim, packed shopping cart (the thing that barely earns)
const Cart: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" opacity={0.9}>
    {/* # groceries piled in the basket */}
    {[[-150, -250, '#C9452E'], [-60, -290, '#E0A030'], [40, -260, '#3D8A5C'], [130, -240, '#D8C9A8'], [-100, -200, '#6A8FD0'], [80, -200, '#B5462B']].map(([gx, gy, c], k) =>
      <rect key={k} x={Number(gx) - 55} y={Number(gy) - 70} width={110} height={150} rx={14} fill={String(c)} stroke={INK} strokeWidth={8} />)}
    {/* # basket wire */}
    <path d="M-230 -200 L230 -200 L190 40 L-190 40 Z" fill="#3A4A66" stroke={INK} strokeWidth={10} opacity={0.95} />
    {[-140, -50, 40, 130].map((gx) => <path key={gx} d={`M${gx} -200 L${gx * 0.85} 40`} stroke="#8CA0C4" strokeWidth={8} />)}
    <path d="M-215 -110 L215 -110 M-200 -20 L200 -20" stroke="#8CA0C4" strokeWidth={8} />
    {/* # handle + wheels */}
    <path d="M230 -200 L300 -300 L360 -300" fill="none" stroke={INK} strokeWidth={16} />
    <path d="M-190 40 L-170 110 L170 110 L190 40" fill="none" stroke={INK} strokeWidth={12} />
    <circle cx={-140} cy={140} r={30} fill="#222A3A" stroke={INK} strokeWidth={8} />
    <circle cx={140} cy={140} r={30} fill="#222A3A" stroke={INK} strokeWidth={8} />
  </g>
)
export const V2_COSTCO = makeCover({
  id: 'v2-costco', job: JOB, canvas: 'wide',
  concept: 'The real product: a giant glowing Costco membership card fills the frame; the full grocery cart behind it is dim. "NOT THE FOOD".',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <Sky canvas="wide" top="#0D1630" bottom="#05070C" id="cs" />
      {/* # warehouse racking in the dark (depth) */}
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <g key={k} opacity={0.35}>
        <rect x={k * 290 - 40} y={120} width={16} height={900} fill="#22355E" />
        {[300, 520, 740].map((yy) => <rect key={yy} x={k * 290 - 40} y={yy} width={290} height={14} fill="#22355E" />)}
      </g>)}
      <Glow id="card" x={1250} y={560} r={760} color="#FFC94A" opacity={0.55} />
      <Cone id="card" x={1250} top={0} bottom={1080} w={1300} color="#FFE7A8" o={0.22} />
      <Cart x={330} y={860} s={1.05} />
      <MemberCard x={1260} y={600} r={-9} />
      <Vignette id="cs" o={0.6} />
      <Words lines={[{ t: 'NOT THE', size: 190 }, { t: 'FOOD', size: 300, color: '#FF4D4D' }]} x={420} y={150} rotate={-4} ring="#0D1630" />
    </CoverCanvas>
  ),
})

// ============================================================
// 2 — NVIDIA: "Why the Stock Market Just Fell: Nvidia's $440 Billion Day"
// Picture: a huge green-lit AI chip splitting in two, a red crash line slashing down behind it.
// Words: "-$440B" + "IN ONE DAY" — the number is the shock.
// ============================================================
const NV = '#76B900' // Nvidia green cue
const ChipHalf: React.FC<{ side: -1 | 1 }> = ({ side }) => {
  // # one half of the chip: the crack runs down the middle in a zig-zag
  // # outer edge of this half, then back up along the crack
  const d = `M0 -330 L${side * 330} -330 L${side * 330} 330 L30 330 L-30 130 L40 -20 L-50 -150 Z`
  return <g>
    <path d={d} fill="#1A2230" stroke={INK} strokeWidth={12} />
    {/* # circuit traces glowing green */}
    {[-230, -120, -10, 100, 210].map((yy) => <path key={yy} d={`M${side * 300} ${yy} L${side * 170} ${yy} L${side * 140} ${yy + 30} L${side * 70} ${yy + 30}`} fill="none" stroke={NV} strokeWidth={10} opacity={0.9} />)}
    {/* # pins along the outer edge */}
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={side < 0 ? -380 : 330} y={-300 + k * 80} width={50} height={36} rx={6} fill="#D9B341" stroke={INK} strokeWidth={5} />)}
  </g>
}
export const V2_NVIDIA = makeCover({
  id: 'v2-nvidia', job: JOB, canvas: 'wide',
  concept: 'Nvidia lost $440B in one day: a giant green-lit AI chip splits in two as a red crash line slashes down behind it. "-$440B IN ONE DAY".',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <Sky canvas="wide" top="#3A0610" bottom="#070205" id="nv" />
      {/* # faint chart grid */}
      {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 0 L${k * 170} 1080`} stroke="#FF4D5E" strokeWidth={2} opacity={0.12} />)}
      {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M0 ${k * 170} L1920 ${k * 170}`} stroke="#FF4D5E" strokeWidth={2} opacity={0.12} />)}
      {/* # the crash line, big, from top left to bottom right */}
      <path d="M620 160 L860 230 L960 190 L1110 420 L1220 360 L1420 760 L1520 700 L1900 1060" fill="none" stroke={INK} strokeWidth={56} strokeLinejoin="round" />
      <path d="M620 160 L860 230 L960 190 L1110 420 L1220 360 L1420 760 L1520 700 L1900 1060" fill="none" stroke="#FF3B4E" strokeWidth={30} strokeLinejoin="round" />
      <Glow id="nvchip" x={1340} y={560} r={560} color={NV} opacity={0.45} />
      {/* # the chip, its two halves pushed apart and tilted */}
      <g transform="translate(1340 580)">
        <g transform="translate(-40 10) rotate(-7)"><ChipHalf side={-1} /></g>
        <g transform="translate(60 40) rotate(8)"><ChipHalf side={1} /></g>
        {/* # the die in the middle, glowing, cracked */}
        <rect x={-120} y={-110} width={240} height={200} rx={18} fill="#0B1408" stroke={NV} strokeWidth={10} opacity={0.95} transform="rotate(-2)" />
        <text x={0} y={22} textAnchor="middle" transform="rotate(-2)" style={{ font: '400 78px "Bebas Neue"', letterSpacing: 4 }} fill={NV}>NVIDIA</text>
        <path d="M-10 -110 L-30 -20 L20 30 L-5 90" fill="none" stroke="#FF3B4E" strokeWidth={14} />
        {/* # chips of debris flying off */}
        {[[-260, -380, 20], [300, -360, -25], [380, 380, 35], [-330, 400, -15]].map(([dx, dy, rr], k) =>
          <rect key={k} x={dx} y={dy} width={50} height={36} rx={6} fill="#1A2230" stroke={NV} strokeWidth={5} transform={`rotate(${rr} ${dx} ${dy})`} />)}
      </g>
      <Vignette id="nv" o={0.7} />
      <Words lines={[{ t: '-$440B', size: 290, color: '#FF4D5E' }, { t: 'IN ONE DAY', size: 150 }]} x={430} y={330} rotate={-3} ring="#2A0410" />
    </CoverCanvas>
  ),
})

// ============================================================
// 3 — GYMS: "Gyms Make Money From People Who Never Go"
// Picture: one dusty, cobwebbed treadmill alone in a dark gym under a spotlight;
// a gym card on its console keeps spitting out cash.
// Words: "NEVER GO?" + "PERFECT." — the twist: the gym wants you to stay home.
// ============================================================
const Treadmill: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* # belt deck */}
    <path d="M-420 120 L360 120 L420 40 L-360 40 Z" fill="#2A2F3A" stroke={INK} strokeWidth={12} />
    <path d="M-420 120 L360 120 L360 170 L-420 170 Z" fill="#171B22" stroke={INK} strokeWidth={12} />
    {/* # belt stripes, end rollers, side rails, motor hood at the front */}
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${-380 + k * 64} 112 L${-330 + k * 64} 48`} stroke="#1E222B" strokeWidth={6} />)}
    <circle cx={-410} cy={145} r={26} fill="#3A404D" stroke={INK} strokeWidth={8} />
    <path d="M-420 120 L-360 40 L380 40" fill="none" stroke="#565E6E" strokeWidth={14} />
    <path d="M250 40 L470 40 L470 170 L340 170 Z" fill="#3A404D" stroke={INK} strokeWidth={12} />
    {/* # dust on the belt */}
    {Array.from({ length: 26 }, (_, k) => <circle key={k} cx={-340 + (k * 61) % 700} cy={60 + (k * 23) % 50} r={4 + (k % 3)} fill="#B8B0A0" opacity={0.55} />)}
    {/* # uprights + console */}
    <path d="M300 60 L250 -420 M380 60 L330 -420" stroke="#3A404D" strokeWidth={30} />
    <path d="M300 60 L250 -420 M380 60 L330 -420" stroke={INK} strokeWidth={6} fill="none" opacity={0.6} />
    <rect x={120} y={-520} width={340} height={150} rx={22} fill="#1F2430" stroke={INK} strokeWidth={12} />
    <rect x={150} y={-495} width={180} height={90} rx={10} fill="#0A1A12" />
    <text x={240} y={-430} textAnchor="middle" style={{ font: '400 64px "Bebas Neue"' }} fill="#3DDC84" opacity={0.8}>0:00</text>
    {/* # handrails */}
    <path d="M120 -400 L-60 -330 M460 -400 L520 -300" stroke="#3A404D" strokeWidth={22} />
    {/* # cobweb in the corner between upright and console */}
    <g stroke="#E8E4DA" strokeWidth={3} opacity={0.7} fill="none">
      <path d="M250 -370 L120 -250 M250 -370 L160 -200 M250 -370 L220 -190 M250 -370 L100 -310" />
      <path d="M200 -324 Q170 -300 140 -280 M180 -290 Q160 -260 150 -235 M210 -280 Q200 -250 195 -225" />
    </g>
  </g>
)
const GymCard: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round">
    <rect x={-170} y={-105} width={340} height={210} rx={22} fill="#E8343A" stroke={INK} strokeWidth={10} />
    <text x={0} y={10} textAnchor="middle" style={{ font: '400 96px "Bebas Neue"', letterSpacing: 6 }} fill="#FFFFFF">GYM</text>
    <text x={0} y={70} textAnchor="middle" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 4 }} fill="#FFE3E3">$49.99 / MONTH</text>
  </g>
)
// # a bill flying out
const Bill: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-95} y={-48} width={190} height={96} rx={10} fill="#5FBF6A" stroke={INK} strokeWidth={7} />
    <rect x={-80} y={-34} width={160} height={68} rx={6} fill="none" stroke="#2E7A3A" strokeWidth={4} />
    <circle cx={0} cy={0} r={24} fill="#2E7A3A" />
    <text x={0} y={12} textAnchor="middle" style={{ font: '400 36px "Bebas Neue"' }} fill="#BFF0C4">$</text>
  </g>
)
export const V2_GYMS = makeCover({
  id: 'v2-gyms', job: JOB, canvas: 'wide',
  concept: 'One dusty, cobwebbed treadmill alone in a dark gym under a spotlight; a gym card on its console keeps spitting out cash. "NEVER GO? PERFECT."',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <Sky canvas="wide" top="#14121E" bottom="#06050A" id="gy" />
      {/* # back wall mirrors + rubber floor */}
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={60 + k * 380} y={140} width={340} height={560} fill="#1C2030" opacity={0.6} />)}
      <rect x={0} y={760} width={1920} height={320} fill="#0B0A10" />
      {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 200} 760 L${k * 260 - 300} 1080`} stroke="#1A1824" strokeWidth={4} />)}
      <Cone id="gy" x={1280} top={0} bottom={1000} w={1100} color="#FFF1C8" o={0.32} />
      <Glow id="gyfloor" x={1280} y={900} r={520} color="#FFE6A0" opacity={0.25} />
      <Treadmill x={1260} y={760} s={1.15} />
      {/* # the card on the console, cash flying out to the right */}
      <GymCard x={1010} y={770} r={-6} />
      <Bill x={1000} y={560} r={-18} />
      <Bill x={860} y={470} r={14} s={0.9} />
      <Bill x={1110} y={420} r={-8} s={0.85} />
      <Vignette id="gy" o={0.65} />
      <Words lines={[{ t: 'NEVER GO?', size: 210 }, { t: 'PERFECT.', size: 250, color: '#FFC23A' }]} x={470} y={230} rotate={-4} ring="#14121E" />
    </CoverCanvas>
  ),
})
