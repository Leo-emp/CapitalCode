// ============================================================
// INK SHORT — "Why AI Uses So Much Electricity" (owner-written script 2026-12-16; reveal lines owner-approved; no CTA).
// Job: temp/jobs/20261216-1720_why-ai-uses-so-much-electricity  ·  remake of the 2026-11-16 explainer Short in ink style.
// Owner brief: "max quality / details dense"; script built for instant attention + a curiosity gap ("which country?").
//
// Ten worlds, every one dense and revisited so the story stays in one universe:
//   KITCHEN (your evening kitchen: near-empty fridge, steaming pot, window with the city + a far blinking data center)
//   PHONE POV (chat app: you type "What should I cook for dinner?", 2.0 s timer, garlic-pasta answer; later the app grid)
//   CITY (dusk skyline: a question bubble leaves every window and streams to the glowing data center on the hill)
//   SPACE GLOBE (the "which country?" pin — the mystery that pays off on "Japan")
//   CAMPUS (the data center: long facade, roof fans, docks, substation, pylons, fence, truck; grows + cranes later)
//   HALL (server corridor in perspective: blinking racks, cable trays, cold aisle; overheats; holo panels; wall monitor)
//   ROOF (giant chiller fans blasting cold air)
//   GRID (power plant → pylons → data centers, with the big meter)
//   SUBURB (40 million homes: rows of houses lighting up in a wave)
//   JAPAN (lit map, Mt Fuji, bullet train) + the balance scale (Japan vs data centers)
// Recurring object: YOUR question = a small white speech bubble with a blue "?" (QBubble) — it travels the whole film.
// Every cue is word-timed: at('s7', 4) = 5th word of sentence s7.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, ht, Slam, Stamp, Burst, Pill, Sparkles, Mark, NoSign, popS, slamS, shake, keyed, clamp01, hash, lerp } from '../kit'
import { POSES, walkPose } from '../you'
import { Actor } from '../cast'
import { House, Tree, Calendar, FlyPage, Cloud } from '../props'
import { PhoneHand } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const AI_FRAMES = DATA.frames

const FEET = 1585
const SKIN = '#2B4470', SLEEVE = '#2AA8F2'
const GREEN = '#2E9A4E', BLUE = '#2B7BE5', BOLT = '#FFD23F', BOLT_D = '#E0A500'
const LED_G = '#5BE37D', LED_OFF = '#1E5A33', HOT = '#FF6B3D', COOL = '#9FE3FF', GLOW = '#7FE3FF'
const ease3 = (t: number) => 1 - (1 - clamp01(t)) ** 3
const easeIn = (t: number) => clamp01(t) ** 2.2
const T = (x: number, y: number, txt: string, size: number, col = INK, anchor: 'start' | 'middle' | 'end' = 'middle', font = 'Anton') =>
  <text x={x} y={y} textAnchor={anchor} fill={col} style={{ fontFamily: font, fontSize: size, fontWeight: font === 'Manrope' ? 800 : undefined }}>{txt}</text>
// # blend two hex colours
const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a), B = p(b)
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp01(t))).toString(16).padStart(2, '0')).join('')
}
// # point on a cubic bezier
const bez = (p0: number, p1: number, p2: number, p3: number, u: number) => {
  const v = 1 - u
  return v * v * v * p0 + 3 * v * v * u * p1 + 3 * v * u * u * p2 + u * u * u * p3
}

// ============================================================ markup kit (ref10 labels, rings, arrows, bubbles)
const Label: React.FC<{ x: number; y: number; text: string; k: number; tx?: number; ty?: number; r?: number; size?: number; col?: string }> = ({ x, y, text, k, tx, ty, r = -3, size = 34, col = INK }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.5 + 44
  return <g>
    {tx !== undefined && ty !== undefined && <path d={`M${x} ${y} L${lerp(x, tx, k)} ${lerp(y, ty, k)}`} stroke={INK} strokeWidth={3.5} />}
    {tx !== undefined && ty !== undefined && k >= 1 && <circle cx={tx} cy={ty} r={7} fill={INK} />}
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
      <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.56} rx={9} fill="#FFFFFF" {...ink(4)} />
      {T(0, size * 0.36, text, size, col)}
    </g>
  </g>
}
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tx?: number; children?: React.ReactNode }> = ({ x, y, k, w = 380, h = 230, tx = -0.35, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={w * tx} cy={h * 0.74} r={14} fill="#FFFFFF" {...ink(4)} />
    <circle cx={w * tx * 0.7} cy={h * 0.57} r={22} fill="#FFFFFF" {...ink(4)} />
    {[[-w * 0.3, -h * 0.05, h * 0.42], [-w * 0.05, -h * 0.25, h * 0.45], [w * 0.26, -h * 0.08, h * 0.42], [0, h * 0.14, h * 0.42]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" {...ink()} />)}
    {[[-w * 0.3, -h * 0.05, h * 0.42 - 6], [-w * 0.05, -h * 0.25, h * 0.45 - 6], [w * 0.26, -h * 0.08, h * 0.42 - 6], [0, h * 0.14, h * 0.42 - 6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" />)}
    {children}
  </g>
)
const Tag: React.FC<{ x: number; y: number; text: string; k: number; r?: number; col?: string; w?: number; size?: number }> = ({ x, y, text, k, r = -8, col = RED, w = 220, size = 50 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <path d={`M${-w / 2} -40 H${w / 2 - 10} L${w / 2 + 28} 0 L${w / 2 - 10} 40 H${-w / 2}Z`} fill={col} {...ink()} />
    <circle cx={w / 2 - 6} cy={0} r={8} fill="#FFFFFF" {...ink(3)} />
    {T(-12, size * 0.36, text, size, '#FFFFFF')}
  </g>
)
const DoubleArrow: React.FC<{ x1: number; x2: number; y: number; p: number; w?: number }> = ({ x1, x2, y, p, w = 12 }) => {
  if (p <= 0) return null
  const m = (x1 + x2) / 2, h = ((x2 - x1) / 2) * ease3(p)
  return <g stroke={RED} strokeWidth={w} strokeLinecap="round" fill="none">
    <path d={`M${m - h} ${y} H${m + h}`} />
    {p > 0.95 && <path d={`M${x1 + 60} ${y - 50} L${x1} ${y} L${x1 + 60} ${y + 50} M${x2 - 60} ${y - 50} L${x2} ${y} L${x2 - 60} ${y + 50}`} />}
  </g>
}

// ============================================================ recurring objects
// # YOUR question: a white speech bubble with a blue "?" (the object the whole film follows)
const QBubble: React.FC<{ x: number; y: number; s?: number; glow?: boolean; o?: number }> = ({ x, y, s = 1, glow = false, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow && <circle r={70} fill={GLOW} opacity={0.35} />}
    {glow && <circle r={46} fill="#FFFFFF" opacity={0.35} />}
    <path d="M-38 -26 H38 Q48 -26 48 -16 V12 Q48 22 38 22 H-4 L-22 38 L-18 22 H-38 Q-48 22 -48 12 V-16 Q-48 -26 -38 -26Z" fill="#FFFFFF" {...ink(4)} />
    {T(0, 13, '?', 36, BLUE)}
  </g>
)
// # lightning bolt icon
const Bolt: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number; o?: number }> = ({ x, y, s = 1, r = 0, glow = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={78} fill={BOLT} opacity={0.28 * glow} />}
    <path d="M12 -62 L-32 8 H-3 L-16 62 L32 -10 H3Z" fill={BOLT} {...ink(5)} />
    <path d="M7 -44 L-15 1" stroke="#FFF6C2" strokeWidth={5} strokeLinecap="round" />
    <path d="M3 -10 H32 L-16 62 L-12 40Z" fill={BOLT_D} opacity={0.45} />
  </g>
)
// # the phone in your hand (third-person shots)
const SmallPhone: React.FC<{ x: number; y: number; on?: boolean; s?: number }> = ({ x, y, on = true, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on && <circle r={96} fill="#BFF0FF" opacity={0.32} />}
    <rect x={-34} y={-60} width={68} height={120} rx={12} fill="#23262E" {...ink(4)} />
    <rect x={-27} y={-50} width={54} height={100} rx={7} fill={on ? '#E8FBFF' : '#3A4150'} />
    {on && <g><rect x={-20} y={-38} width={30} height={12} rx={6} fill={BLUE} /><rect x={-20} y={-18} width={38} height={12} rx={6} fill="#D5DCE3" /><rect x={-20} y={2} width={24} height={12} rx={6} fill="#D5DCE3" /></g>}
  </g>
)
// # the big phone (POV shots); children drawn in screen space (-150..150, -300..300)
const BigPhone: React.FC<{ x: number; y: number; s?: number; title?: string; bg?: string; children?: React.ReactNode }> = ({ x, y, s = 1, title, bg = '#FFFFFF', children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-330} width={340} height={660} rx={46} fill="#23262E" {...ink()} />
    <rect x={-150} y={-300} width={300} height={600} rx={30} fill={bg} />
    <rect x={-44} y={-296} width={88} height={22} rx={11} fill="#23262E" />
    {T(-118, -268, '7:42', 15, title ? INK : '#FFFFFF', 'start', 'Manrope')}
    <rect x={100} y={-278} width={30} height={13} rx={3} fill="none" stroke={title ? INK : '#FFFFFF'} strokeWidth={2} /><rect x={103} y={-275} width={18} height={7} fill={title ? INK : '#FFFFFF'} />
    {title && <g>
      <path d="M-122 -238 l-12 12 l12 12" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <circle cx={-82} cy={-226} r={16} fill="#1C1B17" /><circle cx={-82} cy={-226} r={7} fill="none" stroke="#FFFFFF" strokeWidth={3} />
      {T(-56, -218, title, 24, INK, 'start', 'Manrope')}
      <path d="M-150 -196 H150" stroke="#E2E0D8" strokeWidth={3} />
    </g>}
    {children}
    <path d="M100 -300 L150 -250 V-170 L40 -300Z" fill="#FFFFFF" opacity={0.16} />
  </g>
)
// # electric meter: glass dial, rolling digits, spinning disc mark
const Meter: React.FC<{ x: number; y: number; s?: number; f: number; spin?: number; value?: string; unit?: string; hot?: number }> = ({ x, y, s = 1, f, spin = 1, value = '0000', unit = 'kWh', hot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={150} width={120} height={70} rx={8} fill="#8C96A0" {...ink(4)} />
    <path d="M-30 220 V300 M30 220 V300" stroke={INK} strokeWidth={14} />
    <rect x={-150} y={-200} width={300} height={360} rx={30} fill="#B9C3CC" {...ink()} />
    <rect x={110} y={-200} width={40} height={360} {...ht(0.13)} />
    <circle cx={0} cy={-30} r={124} fill="#EAF6FA" {...ink()} />
    {hot > 0 && <circle cx={0} cy={-30} r={124} fill={HOT} opacity={0.22 * hot} />}
    {Array.from({ length: 13 }, (_, i) => <path key={i} transform={`rotate(${-120 + i * 20} 0 -30)`} d={`M0 ${-30 - 112} V${-30 - 96}`} stroke={INK} strokeWidth={4} />)}
    <rect x={-104} y={-96} width={208} height={60} rx={8} fill={INK} />
    {T(0, -50, value, 46, '#9CFF8F', 'middle', 'JetBrains Mono')}
    {T(0, 4, unit, 26, '#6B6A64', 'middle', 'Manrope')}
    <rect x={-96} y={34} width={192} height={22} rx={11} fill="#5A6472" {...ink(3)} />
    <rect x={-86 + ((f * spin * 6) % 164)} y={34} width={16} height={22} fill={RED} />
    <path d="M-70 -120 A110 110 0 0 1 40 -136" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
)
// # lattice power pylon (arm tips: (±120s, -354s) and (±90s, -274s))
const Pylon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const w = (yy: number) => 70 - 54 * (-yy / 430)
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round">
    <path d="M-70 0 L-16 -430 L0 -480 L16 -430 L70 0" />
    {[0, 1, 2, 3, 4, 5].map((i) => { const y1 = -i * 72, y2 = -(i + 1) * 72; return <path key={i} d={`M${-w(y1)} ${y1} L${w(y2)} ${y2} M${w(y1)} ${y1} L${-w(y2)} ${y2}`} strokeWidth={4} /> })}
    <path d="M-130 -380 H130 M-100 -300 H100" strokeWidth={7} />
    {[[-120, -380], [120, -380], [-90, -300], [90, -300]].map(([ax, ay], i) => <rect key={i} x={ax - 6} y={ay} width={12} height={26} fill={C.greyD} strokeWidth={3} />)}
  </g>
}
const pyTip = (x: number, y: number, s: number, side: 1 | -1, low = false): [number, number] => [x + side * (low ? 90 : 120) * s, y - (low ? 274 : 354) * s]
const Wire: React.FC<{ a: [number, number]; b: [number, number]; sag?: number; col?: string; w?: number }> = ({ a, b, sag = 40, col = INK, w = 3 }) =>
  <path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b[0]} ${b[1]}`} stroke={col} strokeWidth={w} fill="none" />
// # point along a sagging wire
const onWire = (a: [number, number], b: [number, number], sag: number, u: number): [number, number] => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag, v = 1 - u
  return [v * v * a[0] + 2 * v * u * mx + u * u * b[0], v * v * a[1] + 2 * v * u * my + u * u * b[1]]
}
// # a spinning fan seen from above at an angle
const Fan: React.FC<{ x: number; y: number; r: number; f: number; speed?: number; seed?: number }> = ({ x, y, r, f, speed = 14, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(1 0.36)`}>
    <circle r={r} fill="#4A5360" stroke={INK} strokeWidth={10} />
    <g transform={`rotate(${f * speed + seed * 40})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 0 Q${r * 0.4} ${-r * 0.3} ${r * 0.12} ${-r * 0.92} Q${-r * 0.22} ${-r * 0.6} 0 0Z`} fill="#C9CED6" stroke={INK} strokeWidth={6} />)}</g>
    <circle r={r * 0.16} fill="#868B84" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-r} ${-r + (i + 0.5) * (r * 2 / 6)} H${r}`} stroke={INK} strokeWidth={4} opacity={0.35} />)}
  </g>
)
// # tiny city person (crowd), CapitalCode navy skin, glowing phone in hand
const Mini: React.FC<{ x: number; y: number; s?: number; shirt: string; f: number; seed: number; sit?: boolean; flip?: boolean }> = ({ x, y, s = 1, shirt, f, seed, sit = false, flip = false }) => {
  const bob = Math.sin(f / 9 + seed) * 2
  return <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
    {sit ? <path d="M-14 -40 Q-14 -6 14 -6 V0 M10 -40 Q10 -14 34 -12 V0" stroke="#2A3550" strokeWidth={15} strokeLinecap="round" fill="none" />
      : <path d="M-12 0 V-42 M12 0 V-42" stroke="#2A3550" strokeWidth={15} strokeLinecap="round" />}
    <path d="M-30 -36 Q-33 -98 0 -100 Q33 -98 30 -36Z" fill={shirt} {...ink(4)} />
    <path d="M-30 -36 Q-33 -98 0 -100 Q33 -98 30 -36Z" {...ht(0.1)} />
    <circle cx={0} cy={-124} r={27} fill={SKIN} {...ink(4)} />
    <path d="M-27 -128 Q-26 -158 4 -154 Q28 -152 27 -126 Q14 -142 -27 -128Z" fill={INK} />
    <path d="M22 -84 Q44 -96 34 -122" stroke={shirt} strokeWidth={14} strokeLinecap="round" fill="none" />
    <circle cx={34} cy={-128} r={26} fill="#BFF0FF" opacity={0.4} />
    <rect x={24} y={-146} width={20} height={32} rx={4} fill="#23262E" stroke={INK} strokeWidth={2} />
    <rect x={27} y={-142} width={14} height={24} rx={2} fill="#E8FBFF" />
  </g>
}
const SHIRTS = ['#E8553A', '#F2B33D', '#5FBF6A', '#B17BD8', '#2AA8F2', '#F29A9A', '#E8BE4E', '#7FC4F2']

// ============================================================ WORLD: KITCHEN (x -600..1700; you stand at FEET)
// # window x 640..1120 / y 520..1000 shows the dusk city and, far right, the blinking data center (x≈1060, y≈930)
const Kitchen: React.FC<{ f: number; fridge?: number; night?: number; dim?: number; spot?: [number, number]; children?: React.ReactNode }> = ({ f, fridge = 0, night = 0, dim = 0, spot, children }) => {
  const blink = f % 40 < 20
  return <g>
    <defs>
      <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={night ? '#252E5C' : '#6F7FCC'} /><stop offset="0.6" stopColor={night ? '#4B4A86' : '#F2A3A0'} /><stop offset="1" stopColor={night ? '#7A5C8E' : '#FFD39A'} />
      </linearGradient>
      <clipPath id="kWin"><rect x={640} y={520} width={480} height={480} /></clipPath>
      <radialGradient id="kLamp"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.75" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></radialGradient>
      {spot && <radialGradient id="kSpot" gradientUnits="userSpaceOnUse" cx={spot[0]} cy={spot[1]} r={720}>
        <stop offset="0" stopColor="#14132E" stopOpacity="0" /><stop offset="0.38" stopColor="#14132E" stopOpacity="0" /><stop offset="1" stopColor="#14132E" stopOpacity="1" />
      </radialGradient>}
    </defs>
    {/* # back wall + stripes */}
    <rect x={-700} y={-300} width={2600} height={1900} fill="#F6E7CF" />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-700 + i * 120} y={-300} width={46} height={1200} fill="#F1DDBF" />)}
    {/* # tiles behind the counter */}
    <rect x={-700} y={830} width={2600} height={410} fill="#E4EFEF" />
    {Array.from({ length: 14 }, (_, r) => <path key={r} d={`M-700 ${830 + r * 30} H1900`} stroke="#C9D9DA" strokeWidth={2.5} />)}
    {Array.from({ length: 14 }, (_, r) => Array.from({ length: 44 }, (_, c) => <path key={`${r}-${c}`} d={`M${-700 + c * 60 + (r % 2) * 30} ${830 + r * 30} V${860 + r * 30}`} stroke="#C9D9DA" strokeWidth={2.5} />))}
    {/* # window with the dusk city */}
    <g clipPath="url(#kWin)">
      <rect x={640} y={520} width={480} height={480} fill="url(#kSky)" />
      <circle cx={760} cy={640} r={34} fill={night ? '#F3F0DC' : '#FFE07A'} opacity={0.95} />
      {Array.from({ length: 11 }, (_, i) => { const bx = 630 + i * 46, top = 760 + hash(i + 4) * 150
        return <g key={i}><rect x={bx} y={top} width={44} height={300} fill={night ? '#3A3F6E' : '#6A6DA8'} />
          {Array.from({ length: 8 }, (_, r) => [0, 1].map((c) => hash(i * 9 + r * 3 + c) > 0.45 ? <rect key={`${r}${c}`} x={bx + 7 + c * 18} y={top + 12 + r * 26} width={10} height={14} fill="#FFE27A" /> : null))}</g> })}
      {/* # the far data center on the hill (foreshadow) */}
      <path d="M960 990 Q1060 900 1180 990Z" fill={night ? '#2F3460' : '#5C5F98'} />
      <circle cx={1062} cy={936} r={58} fill={GLOW} opacity={0.35} />
      <rect x={1010} y={918} width={104} height={44} fill="#3D4A7A" stroke={INK} strokeWidth={3} />
      <rect x={1016} y={926} width={92} height={8} fill={GLOW} />
      {blink && <circle cx={1112} cy={914} r={6} fill={RED} />}
    </g>
    <rect x={640} y={520} width={480} height={480} fill="none" {...ink(10)} />
    <path d="M880 520 V1000 M640 760 H1120" stroke="#C08A55" strokeWidth={14} />
    <path d="M880 520 V1000 M640 760 H1120" stroke={INK} strokeWidth={3} opacity={0.6} />
    <rect x={618} y={996} width={524} height={28} rx={6} fill="#C08A55" {...ink(5)} />
    {/* # plant on the sill */}
    <g transform="translate(700 996)"><path d="M-32 0 L-38 -60 H38 L32 0Z" fill="#E8553A" {...ink(4)} />{[-26, 0, 26].map((lx, i) => <ellipse key={i} cx={lx} cy={-100 - (i % 2) * 18} rx={18} ry={44} fill="#5FBF6A" transform={`rotate(${lx + Math.sin(f / 30 + i) * 3} ${lx} -60)`} {...ink(4)} />)}</g>
    {/* # upper cabinets + range hood */}
    {[-280, 0, 280].map((cx) => <g key={cx}><rect x={cx - 140} y={540} width={276} height={270} rx={8} fill="#8FC3B5" {...ink()} /><rect x={cx - 116} y={566} width={228} height={218} rx={6} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} /><rect x={cx + 96} y={640} width={10} height={60} rx={5} fill={C.gold} {...ink(2)} /></g>)}
    <path d="M150 810 H520 L480 880 H190Z" fill="#C9D3DB" {...ink()} /><rect x={190} y={880} width={290} height={18} fill="#9AA5B2" {...ink(3)} />
    {/* # spice shelf on the tiles */}
    <rect x={880} y={1110} width={300} height={16} fill={C.wood} {...ink(4)} />
    {['#E8553A', '#F2B33D', '#5FBF6A', '#B17BD8', '#7A4E2D'].map((c, i) => <g key={i}><rect x={898 + i * 56} y={1052} width={40} height={58} rx={6} fill={c} {...ink(3)} /><rect x={898 + i * 56} y={1046} width={40} height={14} rx={4} fill="#3A3F4A" /></g>)}
    {/* # wall clock + pendant lamp */}
    <g transform="translate(1290 880)"><circle r={62} fill="#FFFFFF" {...ink()} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -52 V-42" stroke={INK} strokeWidth={4} />)}
      <path transform={`rotate(${f * 0.6})`} d="M0 0 V-42" stroke={INK} strokeWidth={4} strokeLinecap="round" /><path transform="rotate(222)" d="M0 0 V-28" stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
    <path d="M1420 -300 V600" stroke={INK} strokeWidth={4} />
    <circle cx={1420} cy={700} r={220} fill="url(#kLamp)" />
    <path d="M1360 600 H1480 L1520 670 H1320Z" fill="#E8553A" {...ink()} /><ellipse cx={1420} cy={672} rx={30} ry={12} fill="#FFF3B5" />
    {/* # fridge (x -320..60): open = light, three sad items */}
    <g>
      <rect x={-320} y={600} width={380} height={985} rx={22} fill="#DDE6EA" {...ink()} />
      {fridge > 0 && <g>
        <rect x={-300} y={620} width={340} height={945} rx={12} fill="#FFF6D6" {...ink(4)} />
        <circle cx={-130} cy={700} r={160} fill="#FFFFFF" opacity={0.5} />
        {[860, 1080, 1300].map((sy) => <rect key={sy} x={-300} y={sy} width={340} height={12} fill="#CFE8F2" {...ink(3)} />)}
        <ellipse cx={-210} cy={836} rx={22} ry={28} fill="#FFFFFF" {...ink(3)} />
        <g transform="translate(-70 1080)"><rect x={-20} y={-110} width={40} height={110} rx={10} fill={RED} {...ink(3)} /><rect x={-10} y={-136} width={20} height={30} rx={4} fill="#FFFFFF" {...ink(3)} /><rect x={-14} y={-76} width={28} height={30} fill="#FFFFFF" /></g>
        <g transform="translate(-170 1300)"><path d="M-40 0 A40 40 0 0 1 40 0Z" fill="#FFE07A" {...ink(3)} /><path d="M-28 0 A28 28 0 0 1 28 0" fill="none" stroke="#F2C94C" strokeWidth={4} /></g>
        {/* # cold air curling out */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 10} ${780 + i * 160} q${40 + Math.sin(f / 8 + i) * 14} -20 ${80} 10`} stroke="#CFE8F2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />)}
        {/* # the door swung open to the left */}
        <path d={`M-320 600 L${-320 - 210 * fridge} 570 L${-320 - 210 * fridge} 1615 L-320 1585Z`} fill="#CBD6DC" {...ink()} />
        {[800, 1050, 1300].map((dy) => <path key={dy} d={`M${-330} ${dy} L${-310 - 200 * fridge} ${dy - 20}`} stroke={INK} strokeWidth={4} opacity={0.6} />)}
      </g>}
      {fridge <= 0 && <g>
        <path d="M-320 900 H60" stroke={INK} strokeWidth={5} /><rect x={20} y={660} width={14} height={180} rx={7} fill="#9AA5B2" {...ink(3)} /><rect x={20} y={960} width={14} height={200} rx={7} fill="#9AA5B2" {...ink(3)} />
        <circle cx={-220} cy={700} r={16} fill={RED} {...ink(3)} /><circle cx={-120} cy={740} r={14} fill={C.gold} {...ink(3)} /><rect x={-260} y={980} width={90} height={110} fill="#FFFFFF" transform="rotate(-6 -215 1035)" {...ink(3)} /><rect x={-120} y={1000} width={110} height={70} fill="#FFF3B5" transform="rotate(5 -65 1035)" {...ink(3)} />
      </g>}
    </g>
    {/* # counter + base cabinets */}
    <rect x={60} y={1290} width={1840} height={295} fill="#7FB3A8" {...ink()} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={80 + i * 300} y={1310} width={280} height={255} rx={6} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} /><rect x={200 + i * 300} y={1330} width={50} height={10} rx={5} fill={C.gold} {...ink(2)} /></g>)}
    <rect x={40} y={1236} width={1880} height={56} rx={8} fill="#E7DCCB" {...ink()} />
    <rect x={40} y={1236} width={1880} height={14} fill="#FFFFFF" opacity={0.5} />
    {/* # stove + steaming pot */}
    <rect x={150} y={1222} width={380} height={18} rx={4} fill="#3A3F4A" {...ink(3)} />
    <g transform="translate(330 1222)">
      <rect x={-90} y={-100} width={180} height={100} rx={10} fill="#C9D3DB" {...ink()} /><rect x={50} y={-100} width={40} height={100} {...ht(0.14)} />
      <path d="M-90 -80 H-122 M90 -80 H122" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={0} cy={-104} rx={96} ry={16} fill="#B9C3CC" {...ink(4)} /><rect x={-14} y={-130} width={28} height={20} rx={6} fill={INK} />
      {[-40, 0, 40].map((sx, i) => <path key={i} d={`M${sx} -140 q${18 * Math.sin(f / 10 + i)} -40 0 -80 q${-18 * Math.sin(f / 10 + i)} -40 0 -80`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />)}
    </g>
    {/* # cutting board, carrot, knife, kettle, mug */}
    <rect x={600} y={1214} width={220} height={24} rx={8} fill={C.wood} {...ink(4)} />
    <path d="M630 1206 L760 1196 L770 1212 L640 1214Z" fill="#F28C38" {...ink(3)} /><path d="M770 1204 l20 -18 M772 1206 l26 -4" stroke="#5FBF6A" strokeWidth={6} strokeLinecap="round" />
    <path d="M840 1222 H960 L940 1212 H840Z" fill="#C9D3DB" {...ink(3)} />
    <g transform="translate(1260 1236)"><path d="M-70 0 Q-80 -110 0 -120 Q80 -110 70 0Z" fill="#E8553A" {...ink()} /><path d="M70 -60 Q110 -70 100 -20" stroke={INK} strokeWidth={10} fill="none" /><rect x={-20} y={-138} width={40} height={20} rx={8} fill={INK} /></g>
    <g transform="translate(1080 1236)"><rect x={-34} y={-70} width={68} height={70} rx={10} fill="#FFFFFF" {...ink(4)} /><path d="M34 -50 q30 0 30 24 q0 22 -30 22" stroke={INK} strokeWidth={6} fill="none" />{T(0, -24, 'AI', 22, BLUE)}</g>
    {/* # wood floor */}
    <rect x={-700} y={1585} width={2600} height={900} fill="#C9935A" {...ink()} />
    {Array.from({ length: 6 }, (_, r) => <path key={r} d={`M-700 ${1585 + r * 70} H1900`} stroke="#A9783F" strokeWidth={4} />)}
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 10 }, (_, c) => <path key={`${r}-${c}`} d={`M${-700 + c * 280 + (r % 2) * 140} ${1585 + r * 70} V${1655 + r * 70}`} stroke="#A9783F" strokeWidth={4} />))}
    {children}
    {night > 0 && <rect x={-800} y={-400} width={2800} height={3000} fill="#1B1A3A" opacity={0.3 * night} />}
    {spot && dim > 0 && <rect x={-800} y={-400} width={2800} height={3000} fill="url(#kSpot)" opacity={dim} />}
  </g>
}

// ============================================================ WORLD: CITY at dusk (x -700..1900), data center on the hill (1300, 880)
const DC_AT: [number, number] = [1300, 900]
type Bld = { x: number; w: number; top: number; base: number; col: string; row: number; i: number; s: number }
const CITY: Bld[] = []
;([[1060, 0.5, '#8A83C0', '#7E77B5'], [1280, 0.75, '#6B6AA8', '#5E6AA0'], [1640, 1, '#56578F', '#4B5A8A']] as [number, number, string, string][]).forEach(([base, s, c1, c2], row) => {
  let x = -760, i = 0
  while (x < 1960) {
    const w = (150 + hash(row * 50 + i) * 120) * s, h = (300 + hash(row * 70 + i + 3) * 440) * s
    if (!(row === 0 && x > 1020 && x < 1600)) CITY.push({ x, w, top: base - h, base, col: i % 2 ? c1 : c2, row, i, s })
    x += w + 16 * s; i++
  }
})
const STREAM = CITY.filter((b) => b.row >= 1).slice(0, 44).map((b, k) => ({ x: b.x + b.w * (0.3 + hash(k) * 0.4), y: b.top + 40 + hash(k + 9) * (b.base - b.top - 120), k }))
const City: React.FC<{ f: number; stream?: number; zap?: number; children?: React.ReactNode }> = ({ f, stream = 0, zap = 0, children }) => <g>
  <defs>
    <linearGradient id="ctSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C4A86" /><stop offset="0.5" stopColor="#9A78B8" /><stop offset="1" stopColor="#F7AE86" /></linearGradient>
    <radialGradient id="ctGlow"><stop offset="0" stopColor={GLOW} stopOpacity="0.85" /><stop offset="1" stopColor={GLOW} stopOpacity="0" /></radialGradient>
  </defs>
  <rect x={-1200} y={-200} width={3600} height={2000} fill="url(#ctSky)" />
  {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-700 + hash(i) * 2600} cy={80 + hash(i + 40) * 520} r={2 + hash(i + 80) * 3} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 10 + i)} />)}
  <Cloud x={200} y={560} s={1.1} /><Cloud x={1500} y={480} s={0.8} />
  {/* # the hill + data center (it glows brighter with every question) */}
  <path d="M900 1080 Q1300 760 1800 1080Z" fill="#5E5A92" {...ink(4)} />
  <circle cx={DC_AT[0]} cy={DC_AT[1] - 30} r={240 + zap * 80} fill="url(#ctGlow)" opacity={0.5 + 0.5 * stream} />
  <g transform={`translate(${DC_AT[0]} ${DC_AT[1]})`}>
    <rect x={-170} y={-90} width={340} height={110} fill="#3D4A7A" {...ink(4)} />
    <rect x={-160} y={-74} width={320} height={14} fill={GLOW} opacity={0.7 + 0.3 * Math.sin(f / 4)} />
    {[-120, -40, 40, 120].map((fx) => <rect key={fx} x={fx - 26} y={-118} width={52} height={28} fill="#5A6472" {...ink(3)} />)}
    {f % 40 < 20 && <g><circle cx={-166} cy={-96} r={7} fill={RED} /><circle cx={166} cy={-96} r={7} fill={RED} /></g>}
  </g>
  {/* # pylons feeding the data center */}
  {([[1640, 1100, 0.36], [1900, 1180, 0.5]] as [number, number, number][]).map(([px, py, ps], i) => <Pylon key={i} x={px} y={py} s={ps} />)}
  <Wire a={pyTip(1640, 1100, 0.36, -1)} b={[DC_AT[0] + 170, DC_AT[1] - 60]} sag={30} col={zap > 0 ? BOLT : INK} w={zap > 0 ? 6 : 3} />
  <Wire a={pyTip(1900, 1180, 0.5, -1)} b={pyTip(1640, 1100, 0.36, 1)} sag={30} col={zap > 0 ? BOLT : INK} w={zap > 0 ? 6 : 3} />
  {/* # buildings (back → front), windows lit, tiny phone glows */}
  {CITY.map((b) => <g key={`${b.row}-${b.i}`}>
    <rect x={b.x} y={b.top} width={b.w} height={b.base - b.top + 400} fill={b.col} {...ink(3 + b.row)} />
    <rect x={b.x + b.w * 0.72} y={b.top} width={b.w * 0.28} height={b.base - b.top + 400} {...ht(0.12)} />
    {Array.from({ length: Math.floor((b.base - b.top - 50) / (44 * b.s)) }, (_, r) => Array.from({ length: Math.max(1, Math.floor((b.w - 20 * b.s) / (40 * b.s))) }, (_, c) => {
      const lit = hash(b.row * 1000 + b.i * 97 + r * 13 + c) > 0.42
      return <rect key={`${r}-${c}`} x={b.x + 14 * b.s + c * 40 * b.s} y={b.top + 26 * b.s + r * 44 * b.s} width={24 * b.s} height={28 * b.s} fill={lit ? '#FFE27A' : '#3E3F70'} />
    }))}
    {b.row === 0 ? null : <rect x={b.x + b.w / 2 - 14 * b.s} y={b.top - 30 * b.s} width={28 * b.s} height={30 * b.s} fill="#5A6472" stroke={INK} strokeWidth={2} />}
  </g>)}
  {/* # the stream of questions: from every window to the data center */}
  {stream > 0 && STREAM.map((p) => {
    const u = ((f * 0.9 + p.k * 23) % 80) / 80
    const cx = lerp(p.x, DC_AT[0], 0.5), cy = Math.min(p.y, DC_AT[1]) - 260 - hash(p.k) * 200
    const x = (1 - u) * (1 - u) * p.x + 2 * (1 - u) * u * cx + u * u * DC_AT[0], y = (1 - u) * (1 - u) * p.y + 2 * (1 - u) * u * cy + u * u * (DC_AT[1] - 40)
    return <QBubble key={p.k} x={x} y={y} s={0.42 * (1 - u * 0.5)} o={stream * Math.min(1, (1 - u) * 4)} />
  })}
  {zap > 0 && [0, 1, 2, 3].map((i) => <Bolt key={i} x={DC_AT[0] - 200 + i * 130} y={DC_AT[1] - 210 - (i % 2) * 50} s={0.55 * zap} r={(i - 1.5) * 10} glow={1} />)}
  {children}
</g>

// ============================================================ WORLD: SPACE + GLOBE (the "which country?" pin)
const Space: React.FC<{ f: number }> = ({ f }) => <g>
  <rect x={-1500} y={-500} width={4200} height={3200} fill="#232B5E" />
  <rect x={-1500} y={-500} width={4200} height={3200} fill="url(#ht)" opacity={0.06} />
  {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={-700 + hash(i * 3) * 2500} cy={-100 + hash(i * 3 + 1) * 2400} r={1.5 + hash(i * 3 + 2) * 3.5} fill="#FFFFFF" opacity={0.45 + 0.55 * Math.abs(Math.sin(f / 14 + i))} />)}
  {Array.from({ length: 6 }, (_, i) => <path key={i} transform={`translate(${-400 + hash(i + 300) * 1900} ${200 + hash(i + 400) * 1800}) scale(${0.6 + hash(i) * 0.6})`} d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16Z" fill="#FFF3B5" />)}
</g>
const BLOBS = ['M0 0 q60 -50 130 -20 q40 40 -10 90 q-50 40 -100 10 q-40 -30 -20 -80z', 'M0 0 q50 -20 80 20 q10 60 -30 120 q-40 20 -50 -40 q-20 -50 0 -100z', 'M0 0 q90 -30 170 0 q30 30 -20 50 q-80 20 -140 0 q-30 -20 -10 -50z', 'M0 0 q40 -10 60 20 q0 40 -40 50 q-40 -10 -20 -70z']
const Globe: React.FC<{ x: number; y: number; r: number; f: number; spin?: number; pin?: number }> = ({ x, y, r, f, spin = 1, pin = 0 }) => {
  const off = (f * spin * 2.2) % (r * 4)
  return <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.25} fill={GLOW} opacity={0.18} />
    <defs><clipPath id="glClip"><circle r={r} /></clipPath></defs>
    <circle r={r} fill="#5EA8E8" {...ink(7)} />
    <g clipPath="url(#glClip)">
      {[0, 1].map((rep) => <g key={rep} transform={`translate(${-off + rep * r * 4} 0)`}>
        {BLOBS.concat(BLOBS).map((d, i) => <path key={i} transform={`translate(${-r * 2 + i * r * 0.55} ${-r * 0.6 + hash(i + 7) * r * 1.1}) scale(${r / 300 * (0.8 + hash(i) * 0.6)})`} d={d} fill="#8FD06E" stroke={INK} strokeWidth={5} />)}
      </g>)}
      {[-0.5, 0, 0.5].map((l) => <ellipse key={l} cx={0} cy={l * r} rx={r} ry={r * 0.12} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.35} />)}
      <circle cx={r * 0.45} cy={r * 0.3} r={r} {...ht(0.16)} />
    </g>
    <path d={`M${-r * 0.65} ${-r * 0.45} A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.1} ${-r * 0.85}`} stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
    {/* # the mystery pin: drops in and bobs */}
    {pin > 0 && <g transform={`translate(${r * 0.35} ${-r * 0.25 - (1 - pin) * 260 + Math.sin(f / 7) * 6})`}>
      <ellipse cx={0} cy={6} rx={26} ry={9} fill={INK} opacity={0.3} />
      <path d="M0 0 C-30 -40 -60 -70 -60 -110 A60 60 0 0 1 60 -110 C60 -70 30 -40 0 0Z" fill={RED} {...ink(5)} />
      <circle cx={0} cy={-110} r={36} fill="#FFFFFF" {...ink(4)} />
      {T(0, -94, '?', 50, RED)}
    </g>}
  </g>
}

// ============================================================ WORLD: CAMPUS — the data center (main hall x -900..1980, wall 960..1450)
const Building: React.FC<{ x: number; w: number; base: number; h: number; f: number; sign?: boolean; s?: number; seed?: number }> = ({ x, w, base, h, f, sign = false, s = 1, seed = 0 }) => {
  const top = base - h
  return <g>
    {/* # roof units with spinning fans */}
    {Array.from({ length: Math.floor((w - 60 * s) / (170 * s)) }, (_, i) => { const ux = x + 50 * s + i * 170 * s
      return <g key={i}><rect x={ux} y={top - 66 * s} width={124 * s} height={66 * s} fill="#9AA5B2" {...ink(3 + s)} /><rect x={ux + 90 * s} y={top - 66 * s} width={34 * s} height={66 * s} {...ht(0.14)} />
        <Fan x={ux + 62 * s} y={top - 66 * s} r={50 * s} f={f} seed={i + seed} /></g> })}
    <rect x={x} y={top} width={w} height={h} fill="#C8D0DA" {...ink(4 + s)} />
    <rect x={x} y={top} width={w} height={44 * s} fill="#AEB8C4" {...ink(3 + s)} />
    {Array.from({ length: Math.floor(w / (90 * s)) }, (_, i) => <path key={i} d={`M${x + (i + 1) * 90 * s} ${top + 44 * s} V${base}`} stroke="#AEB8C4" strokeWidth={3 * s} />)}
    {/* # glowing window strip */}
    <rect x={x + 20 * s} y={top + 70 * s} width={w - 40 * s} height={28 * s} fill={GLOW} opacity={0.75 + 0.25 * Math.sin(f / 5 + seed)} stroke={INK} strokeWidth={2 * s} />
    {/* # loading docks */}
    {Array.from({ length: Math.floor(w / (420 * s)) }, (_, i) => { const dx = x + 140 * s + i * 420 * s
      return <g key={i}><rect x={dx} y={base - 180 * s} width={170 * s} height={180 * s} fill="#8C96A0" {...ink(3 + s)} />
        {Array.from({ length: 6 }, (_, l) => <path key={l} d={`M${dx} ${base - 180 * s + (l + 1) * 26 * s} h${170 * s}`} stroke={INK} strokeWidth={2 * s} opacity={0.5} />)}
        <rect x={dx - 10 * s} y={base - 196 * s} width={190 * s} height={16 * s} fill="#E8BE4E" {...ink(2 + s)} /></g> })}
    <rect x={x + w * 0.86} y={top} width={w * 0.14} height={h} {...ht(0.1)} />
    {sign && <g><rect x={x + w / 2 - 230 * s} y={top + 120 * s} width={460 * s} height={96 * s} rx={10 * s} fill="#2E3F6E" {...ink(4 + s)} />
      {T(x + w / 2, top + 186 * s, 'DATA CENTER', 64 * s, '#FFFFFF')}</g>}
    {f % 40 < 20 && <g><circle cx={x + 10 * s} cy={top - 10 * s} r={9 * s} fill={RED} {...ink(2)} /><circle cx={x + w - 10 * s} cy={top - 10 * s} r={9 * s} fill={RED} {...ink(2)} /></g>}
  </g>
}
const Crane: React.FC<{ x: number; base: number; h: number; f: number; s?: number; seed?: number }> = ({ x, base, h, f, s = 1, seed = 0 }) => {
  const top = base - h, hook = 140 + Math.sin(f / 18 + seed) * 70
  return <g>
    <path d={`M${x - 24 * s} ${base} V${top} M${x + 24 * s} ${base} V${top}`} stroke="#F2B33D" strokeWidth={10 * s} />
    {Array.from({ length: Math.floor(h / (60 * s)) }, (_, i) => <path key={i} d={`M${x - 24 * s} ${base - i * 60 * s} L${x + 24 * s} ${base - (i + 1) * 60 * s}`} stroke="#F2B33D" strokeWidth={6 * s} />)}
    <path d={`M${x - 160 * s} ${top} H${x + 460 * s}`} stroke="#F2B33D" strokeWidth={18 * s} /><path d={`M${x - 160 * s} ${top} H${x + 460 * s}`} stroke={INK} strokeWidth={3} opacity={0.5} />
    <rect x={x - 200 * s} y={top - 10 * s} width={70 * s} height={50 * s} fill="#868B84" {...ink(3)} />
    <rect x={x - 30 * s} y={top - 60 * s} width={60 * s} height={50 * s} fill="#F2B33D" {...ink(3)} />
    <path d={`M${x + 340 * s} ${top} V${top + hook * s}`} stroke={INK} strokeWidth={3} />
    <rect x={x + 270 * s} y={top + hook * s} width={140 * s} height={24 * s} fill={C.slate} {...ink(3)} />
  </g>
}
const Campus: React.FC<{ f: number; rise?: number; cranes?: number; dawn?: number; children?: React.ReactNode }> = ({ f, rise = 0, cranes = 0, dawn = 0, children }) => <g>
  <defs>
    <linearGradient id="cpSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={dawn ? '#8FB8F0' : '#3C4A86'} /><stop offset="0.55" stopColor={dawn ? '#F7C1B0' : '#9A78B8'} /><stop offset="1" stopColor={dawn ? '#FFE3B0' : '#F7AE86'} />
    </linearGradient>
    <clipPath id="cpGround"><rect x={-4000} y={-1000} width={9000} height={2450} /></clipPath>
  </defs>
  <rect x={-3000} y={-600} width={7000} height={2300} fill="url(#cpSky)" />
  {!dawn && Array.from({ length: 50 }, (_, i) => <circle key={i} cx={-2000 + hash(i + 5) * 5000} cy={-300 + hash(i + 55) * 900} r={2 + hash(i + 105) * 3} fill="#FFFFFF" opacity={0.4 + 0.5 * Math.sin(f / 10 + i)} />)}
  {dawn ? <g><circle cx={1500} cy={880} r={130} fill="#FFE07A" opacity={0.6} /><circle cx={1500} cy={880} r={90} fill="#FFD447" {...ink()} /></g> : <g><circle cx={1700} cy={300} r={70} fill="#F3F0DC" {...ink(4)} /><circle cx={1730} cy={280} r={62} fill="#3C4A86" opacity={0.9} /></g>}
  <Cloud x={-600} y={520} s={1.4} /><Cloud x={2200} y={420} s={1.1} />
  <path d="M-3000 1200 Q-1800 900 -600 1150 Q400 950 1400 1140 Q2400 920 4000 1200 V1500 H-3000Z" fill={dawn ? '#E6A98E' : '#6E6494'} {...ink(4)} />
  {/* # new halls rising behind (By 2030 …) */}
  {rise > 0 && <g clipPath="url(#cpGround)">
    {([[-2300, 1200, 520, 0.8], [2050, 1100, 560, 0.85], [-1400, 800, 420, 0.6], [2700, 900, 460, 0.7]] as [number, number, number, number][]).map(([bx, bw, bh, s], i) =>
      <g key={i} transform={`translate(0 ${(1 - rise) * (bh + 200)})`}><Building x={bx} w={bw} base={1450} h={bh} f={f} s={s} seed={i + 3} /></g>)}
  </g>}
  {cranes > 0 && <g><Crane x={-1700} base={1450} h={900} f={f} s={1} seed={1} /><Crane x={2350} base={1450} h={980} f={f} s={1} seed={2} /></g>}
  {/* # substation + pylons from the left */}
  <g>
    {([[-2600, 1500, 0.9], [-2100, 1470, 0.8]] as [number, number, number][]).map(([px, py, ps], i) => <Pylon key={i} x={px} y={py} s={ps} />)}
    <Wire a={pyTip(-2600, 1500, 0.9, 1)} b={pyTip(-2100, 1470, 0.8, -1)} sag={40} />
    <Wire a={pyTip(-2100, 1470, 0.8, 1)} b={[-1500, 1240]} sag={40} />
    {[-1640, -1460, -1280].map((tx) => <g key={tx}><rect x={tx - 60} y={1330} width={120} height={120} fill="#9AA5B2" {...ink(4)} />{[-30, 0, 30].map((ix) => <g key={ix}><rect x={tx + ix - 6} y={1280} width={12} height={50} fill="#E8E2D2" {...ink(3)} /></g>)}<rect x={tx + 30} y={1330} width={30} height={120} {...ht(0.14)} /></g>)}
    <path d="M-1700 1270 H-1220 M-1700 1300 H-1220" stroke={INK} strokeWidth={4} />
  </g>
  {/* # the main hall */}
  <Building x={-900} w={2880} base={1450} h={490} f={f} sign seed={0} />
  {/* # generators + fuel tanks right */}
  {[2080, 2260].map((gx) => <g key={gx}><rect x={gx - 70} y={1350} width={140} height={100} rx={10} fill="#5FA25A" {...ink(4)} /><rect x={gx - 50} y={1370} width={100} height={20} fill="#3E7A3A" /></g>)}
  {/* # apron, fence, grass, road */}
  <rect x={-3000} y={1450} width={7000} height={110} fill="#D6D2C4" {...ink(4)} />
  {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-2400 + i * 160} y={1500} width={80} height={10} fill="#FFFFFF" opacity={0.7} />)}
  <rect x={-3000} y={1560} width={7000} height={70} fill={dawn ? '#9BD27F' : '#6FA85E'} {...ink(4)} />
  <g>
    <rect x={-3000} y={1480} width={7000} height={100} fill="url(#ht)" opacity={0.0} />
    {Array.from({ length: 56 }, (_, i) => <rect key={i} x={-2800 + i * 100} y={1460} width={8} height={120} fill="#868B84" {...ink(2)} />)}
    <path d="M-2800 1470 H2800 M-2800 1520 H2800" stroke="#868B84" strokeWidth={4} />
    {Array.from({ length: 112 }, (_, i) => <path key={i} d={`M${-2800 + i * 50} 1472 l25 46 l25 -46`} stroke="#868B84" strokeWidth={2} fill="none" />)}
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={-2800 + i * 80} cy={1456} r={12} fill="none" stroke="#868B84" strokeWidth={3} />)}
  </g>
  <rect x={-3000} y={1630} width={7000} height={500} fill="#535A5E" {...ink(4)} />
  <rect x={-3000} y={2130} width={7000} height={2600} fill="#DCD8C8" {...ink(4)} />
  {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-2900 + i * 240} 2130 V4700`} stroke="#C9C4B2" strokeWidth={6} />)}
  {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-2900 + i * 180} y={1760} width={100} height={14} fill="#F1E2A6" />)}
  {/* # a truck in the lot for scale */}
  <g transform="translate(1500 1550)">
    <rect x={-200} y={-150} width={300} height={140} rx={6} fill="#FFFFFF" {...ink(4)} />{T(-50, -66, 'CHIPS', 40, BLUE)}
    <path d="M100 -110 H170 L200 -60 V-10 H100Z" fill="#2AA8F2" {...ink(4)} /><rect x={118} y={-100} width={46} height={34} fill={C.glass} {...ink(3)} />
    {[-140, -40, 150].map((wx) => <circle key={wx} cx={wx} cy={-6} r={26} fill="#3A3F4A" {...ink(4)} />)}
  </g>
  {children}
</g>

// ============================================================ WORLD: HALL — server corridor in perspective (vanishing point 540, 880)
const VPX = 540, VPY = 880
const hxL = (t: number) => VPX - (70 + 620 * t), hxR = (t: number) => VPX + 70 + 620 * t
const hTop = (t: number) => VPY - (110 + 700 * t), hBot = (t: number) => VPY + 60 + 680 * t
const Hall: React.FC<{ f: number; heat?: number; flare?: number; children?: React.ReactNode }> = ({ f, heat = 0, flare = 0, children }) => {
  const TT = 2.4
  const face = (side: 1 | -1, t1: number, i: number) => {
    const t2 = t1 + 0.084
    const X = side < 0 ? hxL : hxR
    const pt = (t: number, v: number): [number, number] => [X(t), lerp(hTop(t), hBot(t), v)]
    const quad = `M${X(t1)} ${hTop(t1)} L${X(t2)} ${hTop(t2)} L${X(t2)} ${hBot(t2)} L${X(t1)} ${hBot(t1)}Z`
    const lines: React.ReactNode[] = [], leds: React.ReactNode[] = []
    for (let j = 0; j < 11; j++) {
      const v = 0.05 + j * 0.085
      const [ax, ay] = pt(t1, v), [bx, by] = pt(t2, v)
      lines.push(<path key={`l${j}`} d={`M${ax} ${ay} L${bx} ${by}`} stroke="#4A5562" strokeWidth={1 + 3 * t1} />)
      for (const u of [0.25, 0.45, 0.65]) {
        const [cx, cy] = [lerp(ax, bx, u), lerp(ay, by, u) + (hBot(t1) - hTop(t1)) * 0.035]
        const on = hash(i * 131 + j * 17 + u * 10 + side * 7 + Math.floor(f / 5)) > 0.42
        leds.push(<circle key={`${j}-${u}`} cx={cx} cy={cy} r={1.5 + 5 * t1} fill={on ? (heat > 0.55 ? '#FFB13D' : LED_G) : LED_OFF} />)
      }
    }
    return <g key={`${side}-${i}`}>
      <path d={quad} fill="#2F3742" {...ink(1.5 + 3.5 * t1)} />
      {lines}{leds}
      {heat > 0 && <path d={quad} fill={HOT} opacity={0.38 * heat} />}
      {flare > 0 && <path d={quad} fill={BOLT} opacity={0.25 * flare * (0.5 + 0.5 * Math.sin(f + i))} />}
    </g>
  }
  const segs = Array.from({ length: 14 }, (_, i) => i * 0.1)
  const floorSegs = Array.from({ length: 24 }, (_, i) => i * 0.1)
  return <g>
    <rect x={-1500} y={-500} width={4100} height={3200} fill={mix('#2A313B', '#5A2A1E', heat * 0.6)} />
    {/* # ceiling + floor planes */}
    <path d={`M${hxL(0)} ${hTop(0)} H${hxR(0)} L${hxR(TT)} ${hTop(TT)} H${hxL(TT)}Z`} fill={mix('#DDE5EC', '#F2C8B0', heat)} />
    <path d={`M${hxL(0)} ${hBot(0)} H${hxR(0)} L${hxR(TT)} ${hBot(TT)} H${hxL(TT)}Z`} fill={mix('#EEF2F5', '#F6D9C8', heat)} />
    {/* # floor tiles (perforated cold-aisle) */}
    {Array.from({ length: 9 }, (_, i) => { const u = i / 8; return <path key={i} d={`M${lerp(hxL(0), hxR(0), u)} ${hBot(0)} L${lerp(hxL(TT), hxR(TT), u)} ${hBot(TT)}`} stroke="#C9D3DB" strokeWidth={3} /> })}
    {floorSegs.map((t, i) => <path key={i} d={`M${hxL(t)} ${hBot(t)} H${hxR(t)}`} stroke="#C9D3DB" strokeWidth={1 + 3 * t} />)}
    <path d={`M${lerp(hxL(0), hxR(0), 0.36)} ${hBot(0)} H${lerp(hxL(0), hxR(0), 0.64)} L${lerp(hxL(TT), hxR(TT), 0.64)} ${hBot(TT)} H${lerp(hxL(TT), hxR(TT), 0.36)}Z`} fill={heat > 0.3 ? '#F6B8A0' : '#CFE8F2'} opacity={0.6} />
    {/* # back wall with the exit */}
    <rect x={hxL(0)} y={hTop(0)} width={hxR(0) - hxL(0)} height={hBot(0) - hTop(0)} fill="#C9D6E2" {...ink(2)} />
    <rect x={VPX - 30} y={VPY - 30} width={60} height={90} fill="#9AA5B2" stroke={INK} strokeWidth={2} />
    <rect x={VPX - 22} y={VPY - 48} width={44} height={14} fill={GREEN} />
    {/* # ceiling lights + yellow cable trays */}
    {[0.15, 0.35, 0.55, 0.75, 0.95, 1.15].map((t) => <g key={t}><rect x={VPX - (24 + 150 * t)} y={hTop(t) + 6} width={2 * (24 + 150 * t)} height={5 + 16 * t} rx={4} fill="#FFFFFF" {...ink(1 + 2 * t)} /><ellipse cx={VPX} cy={hTop(t) + 30 + 40 * t} rx={60 + 200 * t} ry={10 + 30 * t} fill="#FFFFFF" opacity={0.16} /></g>)}
    {[0.12, 0.88].map((u) => <path key={u} d={`M${lerp(hxL(0), hxR(0), u)} ${hTop(0) + 14} L${lerp(hxL(TT), hxR(TT), u)} ${hTop(TT) + 14 + 120 * TT}`} stroke="#F2C94C" strokeWidth={14} />)}
    {[0.12, 0.88].map((u) => <path key={u} d={`M${lerp(hxL(0), hxR(0), u)} ${hTop(0) + 14} L${lerp(hxL(TT), hxR(TT), u)} ${hTop(TT) + 14 + 120 * TT}`} stroke={INK} strokeWidth={3} opacity={0.5} />)}
    {/* # the racks, far → near */}
    {segs.map((t, i) => <g key={i}>{face(-1, t, i)}{face(1, t, i)}</g>)}
    {/* # heat shimmer */}
    {heat > 0 && Array.from({ length: 10 }, (_, i) => { const x = 160 + i * 85, ph = ((f * 2.4 + i * 37) % 260)
      return <path key={i} d={`M${x} ${1500 - ph} q18 -30 0 -60 q-18 -30 0 -60`} stroke={HOT} strokeWidth={7} fill="none" strokeLinecap="round" opacity={heat * (1 - ph / 260)} /> })}
    {children}
  </g>
}
// # a wall monitor standing in the hall (screen space children: -w/2..w/2, -h/2..h/2)
const Monitor: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M-40 ${h / 2} L-60 ${h / 2 + 200} H60 L40 ${h / 2}Z`} fill="#5A6472" {...ink()} />
    <rect x={-160} y={h / 2 + 190} width={320} height={30} rx={10} fill="#5A6472" {...ink()} />
    <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={22} fill="#23262E" {...ink()} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#F4FBFF" />
    {children}
    <path d={`M${w / 2 - 160} ${-h / 2} L${w / 2} ${-h / 2 + 160} V${-h / 2 + 60} L${w / 2 - 60} ${-h / 2}Z`} fill="#FFFFFF" opacity={0.25} />
  </g>
)
// # floating holo panel above the racks (chat / image / video)
const HoloPanel: React.FC<{ x: number; y: number; k: number; kind: 'chat' | 'image' | 'video'; f: number }> = ({ x, y, k, kind, f }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y + Math.sin(f / 12 + x) * 6}) scale(${k})`}>
    <rect x={-136} y={-96} width={272} height={192} rx={18} fill={GLOW} opacity={0.35} />
    <rect x={-120} y={-80} width={240} height={160} rx={14} fill="#F4FBFF" {...ink()} />
    {kind === 'chat' && <g><QBubble x={-30} y={-14} s={1.3} /><rect x={-20} y={30} width={110} height={26} rx={13} fill="#D5DCE3" /></g>}
    {kind === 'image' && <g><rect x={-96} y={-58} width={192} height={116} rx={8} fill="#8FD0F5" {...ink(3)} /><path d="M-96 58 L-30 -10 L10 30 L50 -20 L96 40 V58Z" fill="#5FBF6A" {...ink(3)} /><circle cx={56} cy={-30} r={16} fill="#FFD447" {...ink(3)} />
      <path d="M-74 -40 l6 -14 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6z" fill="#FFFFFF" {...ink(2)} /></g>}
    {kind === 'video' && <g><rect x={-96} y={-58} width={192} height={116} rx={8} fill="#2E3F6E" {...ink(3)} />{[-80, -40, 0, 40, 80].map((sx) => <g key={sx}><rect x={sx - 8} y={-54} width={14} height={10} fill="#FFFFFF" /><rect x={sx - 8} y={44} width={14} height={10} fill="#FFFFFF" /></g>)}
      <path d="M-18 -26 L26 0 L-18 26Z" fill="#FFFFFF" {...ink(3)} /></g>}
    {T(0, 128, kind === 'chat' ? 'QUESTION' : kind === 'image' ? 'IMAGE' : 'VIDEO', 30, INK)}
  </g>
)
// # thermometer (k = 0..1 how hot)
const Thermo: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-40} y={-320} width={80} height={460} rx={40} fill="#FFFFFF" {...ink()} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M24 ${100 - i * 50} H40`} stroke={INK} strokeWidth={4} />)}
    <rect x={-18} y={110 - (60 + 360 * k)} width={36} height={60 + 360 * k + 20} rx={18} fill={mix('#F29A9A', RED, k)} />
    <circle cx={0} cy={160} r={66} fill={mix('#F29A9A', RED, k)} {...ink()} />
    <path d="M-20 -280 V60" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
  </g>
)

// ============================================================ WORLD: ROOF — chillers blasting cold air
const Roof: React.FC<{ f: number; blast: number }> = ({ f, blast }) => <g>
  <defs><linearGradient id="rfSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C4A86" /><stop offset="0.55" stopColor="#9A78B8" /><stop offset="1" stopColor="#F7AE86" /></linearGradient></defs>
  <rect x={-1200} y={-400} width={3500} height={2000} fill="url(#rfSky)" />
  {Array.from({ length: 12 }, (_, i) => { const bx = -500 + i * 190, top = 900 + hash(i + 31) * 200
    return <g key={i}><rect x={bx} y={top} width={170} height={400} fill="#6B6AA8" {...ink(3)} />{Array.from({ length: 6 }, (_, r) => [0, 1, 2].map((c) => hash(i * 11 + r * 5 + c) > 0.5 ? <rect key={`${r}${c}`} x={bx + 18 + c * 50} y={top + 20 + r * 50} width={26} height={30} fill="#FFE27A" /> : null))}</g> })}
  {/* # deck */}
  <rect x={-1200} y={1200} width={3500} height={1000} fill="#B9BDB5" {...ink()} />
  <rect x={-1200} y={1200} width={3500} height={1000} {...ht(0.08)} />
  <rect x={-1200} y={1186} width={3500} height={30} fill="#9AA0A8" {...ink(4)} />
  {/* # back row of small chillers */}
  {[-140, 220, 580, 940, 1300].map((cx, i) => <g key={cx} transform={`translate(${cx} 1300) scale(0.6)`}>
    <rect x={-150} y={-230} width={300} height={230} fill="#C9CED6" {...ink(6)} /><rect x={90} y={-230} width={60} height={230} {...ht(0.14)} />
    {Array.from({ length: 6 }, (_, l) => <path key={l} d={`M-130 ${-200 + l * 32} H130`} stroke={INK} strokeWidth={4} opacity={0.4} />)}
    <Fan x={0} y={-230} r={120} f={f} speed={18} seed={i} />
  </g>)}
  {/* # pipes: cold (blue) + warm (red) */}
  <path d="M-400 1440 H1500" stroke="#2AA8F2" strokeWidth={30} /><path d="M-400 1440 H1500" stroke={INK} strokeWidth={4} opacity={0.6} />
  <path d="M-400 1480 H1500" stroke="#E8553A" strokeWidth={30} /><path d="M-400 1480 H1500" stroke={INK} strokeWidth={4} opacity={0.6} />
  {/* # front row of big chillers */}
  {[180, 540, 900].map((cx, i) => <g key={cx} transform={`translate(${cx} 1560)`}>
    <rect x={-160} y={-260} width={320} height={260} fill="#DDE2E8" {...ink()} /><rect x={100} y={-260} width={60} height={260} {...ht(0.14)} />
    {Array.from({ length: 7 }, (_, l) => <path key={l} d={`M-140 ${-230 + l * 32} H140`} stroke={INK} strokeWidth={4} opacity={0.4} />)}
    <Fan x={0} y={-260} r={140} f={f} speed={22} seed={i + 5} />
  </g>)}
  {/* # cold air swirls + mist */}
  {blast > 0 && Array.from({ length: 12 }, (_, i) => { const cx = [180, 540, 900][i % 3] + ((i % 4) - 1.5) * 40, ph = ((f * 3 + i * 41) % 360)
    return <path key={i} d={`M${cx} ${1290 - ph} q30 -40 0 -80 q-30 -40 0 -80`} stroke={COOL} strokeWidth={11} fill="none" strokeLinecap="round" opacity={blast * (1 - ph / 360)} /> })}
  {blast > 0 && Array.from({ length: 14 }, (_, i) => { const ph = ((f * 2 + i * 29) % 300)
    return <path key={i} transform={`translate(${100 + hash(i) * 900} ${1240 - ph}) rotate(${f * 3 + i * 20}) scale(${0.6 + hash(i + 1) * 0.6})`} d="M0 -20 V20 M-17 -10 L17 10 M-17 10 L17 -10" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={blast * (1 - ph / 300)} /> })}
</g>

// ============================================================ WORLD: GRID — power plant → pylons → data centers
const GRID_P: [number, number, number][] = [[-120, 1620, 1], [300, 1380, 0.62], [560, 1235, 0.42], [740, 1145, 0.29]]
const PowerGrid: React.FC<{ f: number; flow: number }> = ({ f, flow }) => {
  const wires: [[number, number], [number, number], number][] = []
  for (let i = 0; i < GRID_P.length - 1; i++) for (const side of [-1, 1] as (1 | -1)[]) for (const low of [false, true]) {
    const [ax, ay, as] = GRID_P[i], [bx, by, bs] = GRID_P[i + 1]
    wires.push([pyTip(ax, ay, as, side, low), pyTip(bx, by, bs, side, low), 30 * as])
  }
  const last = GRID_P[GRID_P.length - 1]
  wires.push([pyTip(last[0], last[1], last[2], 1), [930, 1010], 16])
  return <g>
    <defs><linearGradient id="grSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6F7FCC" /><stop offset="0.6" stopColor="#F2A3A0" /><stop offset="1" stopColor="#FFD39A" /></linearGradient></defs>
    <rect x={-1200} y={-400} width={3500} height={2000} fill="url(#grSky)" />
    <Cloud x={120} y={640} s={1} /><Cloud x={980} y={560} s={0.7} />
    <path d="M-1200 1100 Q-200 960 600 1080 Q1300 980 2300 1100 V1700 H-1200Z" fill="#A9D98A" {...ink(4)} />
    <path d="M-1200 1260 Q0 1160 1100 1240 Q1700 1200 2300 1250 V1700 H-1200Z" fill="#8FD06E" {...ink(4)} />
    {/* # power plant (far left): cooling tower + chimney + steam */}
    <g transform="translate(60 1110) scale(0.55)">
      <path d="M-200 0 Q-120 -260 -170 -480 H170 Q120 -260 200 0Z" fill="#E4DED0" {...ink(7)} />
      <path d="M60 0 Q100 -260 70 -480 H170 Q120 -260 200 0Z" {...ht(0.16)} />
      <rect x={250} y={-560} width={60} height={560} fill="#FFFFFF" {...ink(6)} />{[0, 1, 2].map((b) => <rect key={b} x={250} y={-540 + b * 120} width={60} height={40} fill={RED} />)}
      {[0, 1, 2, 3].map((i) => { const ph = ((f * 1.5 + i * 40) % 160); return <circle key={i} cx={-20 + Math.sin(i) * 40} cy={-520 - ph * 1.6} r={60 + ph * 0.6} fill="#FFFFFF" opacity={0.9 * (1 - ph / 160)} {...ink(5)} /> })}
      <rect x={-320} y={-120} width={240} height={120} fill="#C47A63" {...ink(6)} />
    </g>
    {/* # data center cluster on the horizon (glows as power flows in) */}
    <g>
      <circle cx={1020} cy={990} r={200} fill={GLOW} opacity={0.25 + 0.3 * flow} />
      {[[880, 1060, 180, 90], [1040, 1050, 220, 110], [1180, 1070, 160, 80]].map(([bx, by, bw, bh], i) => <g key={i}>
        <rect x={bx - bw / 2} y={by - bh} width={bw} height={bh} fill="#3D4A7A" {...ink(3)} /><rect x={bx - bw / 2 + 8} y={by - bh + 16} width={bw - 16} height={10} fill={GLOW} opacity={0.6 + 0.4 * flow} />
        {f % 40 < 20 && <circle cx={bx + bw / 2 - 6} cy={by - bh - 6} r={5} fill={RED} />}</g>)}
    </g>
    {GRID_P.slice().reverse().map(([px, py, ps], i) => <Pylon key={i} x={px} y={py} s={ps} />)}
    {wires.map(([a, b, sag], i) => <Wire key={i} a={a} b={b} sag={sag} col={flow > 0 ? mix(INK, BOLT_D, flow) : INK} w={3 + flow * 2} />)}
    {/* # bolts travelling along the wires */}
    {flow > 0 && wires.map(([a, b, sag], i) => { const u = ((f * 0.035 + i * 0.17) % 1); const [x, y] = onWire(a, b, sag, u)
      return <Bolt key={i} x={x} y={y} s={0.22 + 0.25 * (1 - u) * (a[1] > 1100 ? 1 : 0.6)} glow={1} o={flow} /> })}
    <rect x={-1200} y={1640} width={3500} height={700} fill="#7BC45C" {...ink(4)} />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-1100 + i * 110} 1700 q10 -24 20 0`} stroke={C.grassD} strokeWidth={5} fill="none" />)}
  </g>
}

// ============================================================ WORLD: SUBURB — rows of homes lighting up in a wave
const ROWS: [number, number, number][] = [[1010, 0.2, 120], [1050, 0.28, 165], [1120, 0.4, 230], [1240, 0.58, 330], [1450, 0.86, 470]]
const HCOL = ['#F2C9A0', '#CFE8F2', '#F6E7CF', '#B9CBA6', '#F29A9A', '#E8BE4E']
const Suburb: React.FC<{ f: number; wave: number }> = ({ f, wave }) => {
  const night = clamp01((f - wave + 30) / 40)
  return <g>
    <defs><linearGradient id="sbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#6F7FCC', '#2B3566', night)} /><stop offset="0.6" stopColor={mix('#F2A3A0', '#6A5A8E', night)} /><stop offset="1" stopColor={mix('#FFD39A', '#B07A8E', night)} /></linearGradient></defs>
    <rect x={-1200} y={-400} width={3500} height={2000} fill="url(#sbSky)" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-700 + hash(i + 900) * 2600} cy={100 + hash(i + 950) * 700} r={2 + hash(i) * 2.5} fill="#FFFFFF" opacity={night * (0.5 + 0.5 * Math.sin(f / 10 + i))} />)}
    <path d="M-1200 1030 Q-200 940 600 1010 Q1400 940 2300 1030 V1700 H-1200Z" fill="#7FA86A" {...ink(4)} />
    {ROWS.map(([y, s, sp], r) => {
      const n = Math.ceil(2700 / sp)
      return <g key={r}>
        <rect x={-1200} y={y + 4} width={3500} height={70 * s + 30} fill="#8FBF72" />
        <rect x={-1200} y={y + 14 * s + 10} width={3500} height={40 * s} fill="#6E7378" />
        {Array.from({ length: n }, (_, i) => {
          const x = -900 + i * sp + (r % 2) * sp * 0.5, lit = f >= wave + (4 - r) * 5 + Math.abs(x - 540) / 140
          const col = HCOL[(i * 7 + r * 3) % HCOL.length]
          return <g key={i}>
            <House x={x} y={y} col={col} s={s} />
            {lit && <g transform={`translate(${x} ${y}) scale(${s})`}>
              {[-160, 100].map((wx) => <rect key={wx} x={wx + 4} y={-226} width={82} height={82} fill="#FFE27A" />)}
              <rect x={-46} y={-166} width={92} height={60} fill="#FFE27A" opacity={0.7} />
              <circle cx={0} cy={-180} r={260} fill="#FFE27A" opacity={0.12} />
            </g>}
            {r === 4 && <g>
              <Tree x={x + sp * 0.5} y={y + 10} s={0.55} f={f} />
              <g transform={`translate(${x - 300 * s} ${y})`}><rect x={-4} y={-170} width={8} height={170} fill="#868B84" /><rect x={4} y={-170} width={70} height={44} fill="#FFFFFF" {...ink(2)} />{[0, 1, 2].map((st) => <rect key={st} x={4} y={-170 + st * 15} width={70} height={7} fill={RED} />)}<rect x={4} y={-170} width={30} height={24} fill="#2E3F6E" /></g>
              <g transform={`translate(${x + 210 * s} ${y + 10})`}><rect x={-6} y={-90} width={12} height={90} fill={INK} /><rect x={-30} y={-120} width={60} height={36} rx={14} fill="#2E3F6E" {...ink(3)} /></g>
            </g>}
          </g>
        })}
      </g>
    })}
    {/* # street lamps on the front road */}
    {Array.from({ length: 8 }, (_, i) => { const lx = -600 + i * 420; return <g key={i}><path d={`M${lx} 1600 V1420 q0 -30 40 -30`} stroke={INK} strokeWidth={10} fill="none" /><ellipse cx={lx + 50} cy={1394} rx={26} ry={12} fill="#FFE27A" {...ink(3)} />{night > 0.3 && <path d={`M${lx + 30} 1400 L${lx - 40} 1620 H${lx + 140} L${lx + 70} 1400Z`} fill="#FFE27A" opacity={0.18} />}</g> })}
    <rect x={-1200} y={1600} width={3500} height={700} fill="#535A5E" {...ink(4)} />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-1100 + i * 180} y={1720} width={100} height={14} fill="#F1E2A6" />)}
  </g>
}

// ============================================================ WORLD: JAPAN map (local 0..600 x 0..780) + sea
const JP = {
  hok: 'M440 60 L486 22 L540 30 L590 70 L600 104 L570 132 L528 146 L498 190 L466 168 L432 118Z',
  hon: 'M470 206 L438 262 L404 330 L364 392 L304 442 L240 482 L170 520 L104 556 L70 592 L92 622 L160 612 L228 592 L282 572 L326 560 L364 546 L410 528 L436 508 L452 456 L476 392 L494 322 L504 254 L488 210Z',
  kyu: 'M58 640 L112 630 L134 682 L112 752 L72 772 L40 722 L30 670Z',
  shi: 'M168 630 L248 618 L272 648 L222 682 L160 670Z',
}
const JP_CITIES: [number, number, number][] = [[432, 508, 26], [252, 578, 22], [322, 556, 18], [512, 110, 16], [78, 660, 16], [470, 300, 12], [190, 600, 12], [400, 400, 12], [362, 470, 10], [212, 520, 10], [110, 720, 10], [520, 180, 10]]
const JapanMap: React.FC<{ x: number; y: number; s: number; f: number; lit: number }> = ({ x, y, s, f, lit }) => (
  <g transform={`translate(${x - 300 * s} ${y - 390 * s}) scale(${s})`}>
    {Object.values(JP).map((d, i) => <path key={i} d={d} fill={mix('#F3E9D2', '#FFE9A0', lit)} stroke={INK} strokeWidth={5 / s} strokeLinejoin="round" />)}
    {Object.values(JP).map((d, i) => <path key={`h${i}`} d={d} {...ht(0.1)} />)}
    {/* # Mt Fuji */}
    <g transform="translate(392 520)"><path d="M-24 10 L0 -24 L24 10Z" fill="#8C96A0" stroke={INK} strokeWidth={3 / s} /><path d="M-8 -12 L0 -24 L8 -12 L3 -9 L0 -13 L-3 -9Z" fill="#FFFFFF" /></g>
    {/* # bullet train along Honshu */}
    {lit > 0 && (() => { const u = ((f * 0.01) % 1); const tx = lerp(430, 120, u), ty = lerp(510, 600, u)
      return <g transform={`translate(${tx} ${ty}) rotate(${-16})`}><rect x={-30} y={-6} width={60} height={12} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2.5 / s} /><path d="M-30 0 H30" stroke={BLUE} strokeWidth={2.5} /></g> })()}
    {/* # city lights pop in, one after another */}
    {JP_CITIES.map(([cx, cy, r], i) => { const k = clamp01(lit * JP_CITIES.length * 1.2 - i)
      return k > 0 ? <g key={i}><circle cx={cx} cy={cy} r={r * 2.4 * k} fill={BOLT} opacity={0.35} /><circle cx={cx} cy={cy} r={r * 0.55 * k} fill="#FFFFFF" stroke={INK} strokeWidth={2 / s} /></g> : null })}
  </g>
)
const Sea: React.FC<{ f: number }> = ({ f }) => <g>
  <rect x={-1500} y={-500} width={4100} height={3200} fill="#86C9EC" />
  <rect x={-1500} y={-500} width={4100} height={3200} fill="url(#htW)" opacity={0.25} />
  {Array.from({ length: 40 }, (_, i) => <path key={i} transform={`translate(${-500 + hash(i + 70) * 2100 + Math.sin(f / 30 + i) * 8} ${300 + hash(i + 170) * 1700})`} d="M0 0 q14 -12 28 0 q14 12 28 0" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />)}
  {/* # compass rose */}
  <g transform="translate(150 1560)"><circle r={70} fill="#F3E9D2" {...ink(4)} /><path d="M0 -60 L14 0 L0 60 L-14 0Z" fill={RED} {...ink(3)} /><path d="M-60 0 L0 -12 L60 0 L0 12Z" fill="#FFFFFF" {...ink(3)} />{T(0, -76, 'N', 30)}</g>
  {/* # a little ship */}
  <g transform={`translate(${900 + Math.sin(f / 40) * 30} 1500)`}><path d="M-60 0 H60 L40 26 H-40Z" fill={RED} {...ink(4)} /><rect x={-20} y={-40} width={40} height={40} fill="#FFFFFF" {...ink(3)} /></g>
</g>
// # three small glowing data center halls (for the balance scale)
const DCBlocks: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-60} r={150} fill={GLOW} opacity={0.3} />
    {[[-80, 0, 120, 90], [40, 0, 140, 120], [-20, -90, 110, 70]].map(([bx, by, bw, bh], i) => <g key={i}>
      <rect x={bx - bw / 2} y={by - bh} width={bw} height={bh} fill="#C8D0DA" {...ink(4)} />
      <rect x={bx - bw / 2 + 8} y={by - bh + 14} width={bw - 16} height={12} fill={GLOW} />
      <Fan x={bx} y={by - bh} r={26} f={f} seed={i} />
    </g>)}
  </g>
)
// # balance scale: beam pivots at (x, y); pans hang 300 below the beam ends and stay level
const Balance: React.FC<{ x: number; y: number; tilt: number; left: React.ReactNode; right: React.ReactNode }> = ({ x, y, tilt, left, right }) => {
  const a = (tilt * Math.PI) / 180, L = 340
  const ends: [number, number][] = [[x - L * Math.cos(a), y - L * Math.sin(a)], [x + L * Math.cos(a), y + L * Math.sin(a)]]
  return <g>
    <path d={`M${x - 26} ${y} L${x - 46} ${y + 640} H${x + 46} L${x + 26} ${y}Z`} fill={C.gold} {...ink()} />
    <path d={`M${x - 200} ${y + 700} Q${x} ${y + 600} ${x + 200} ${y + 700}Z`} fill={C.goldD} {...ink()} />
    {ends.map(([ex, ey], i) => <g key={i}>
      <path d={`M${ex} ${ey} L${ex - 110} ${ey + 300} M${ex} ${ey} L${ex + 110} ${ey + 300}`} stroke={INK} strokeWidth={4} />
      <path d={`M${ex - 150} ${ey + 300} Q${ex} ${ey + 380} ${ex + 150} ${ey + 300}Z`} fill={C.gold} {...ink()} />
      <g transform={`translate(${ex} ${ey + 300})`}>{i === 0 ? left : right}</g>
    </g>)}
    <path d={`M${ends[0][0]} ${ends[0][1]} L${ends[1][0]} ${ends[1][1]}`} stroke={C.goldD} strokeWidth={26} strokeLinecap="round" />
    <path d={`M${ends[0][0]} ${ends[0][1]} L${ends[1][0]} ${ends[1][1]}`} stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
    <circle cx={x} cy={y} r={30} fill={C.gold} {...ink()} />
  </g>
}

// ============================================================ WORLD: CUTAWAY — apartment blocks open like doll houses
const ROOMW = ['#F6E7CF', '#CFE8F2', '#F2D3E0', '#DDF1DC', '#F3E2C7', '#E3DDF5']
const Cutaway: React.FC<{ f: number; t0: number; rate?: number; cycle?: number; flood?: number }> = ({ f, t0, rate = 1, cycle = 0, flood = 0 }) => {
  const day = cycle > 0 ? 0.5 - 0.5 * Math.cos(cycle * Math.PI * 4) : 0
  return <g>
    <defs><linearGradient id="cuSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#2B3566', '#8FD0F5', day)} /><stop offset="1" stopColor={mix('#7A5C8E', '#E4F5FB', day)} /></linearGradient></defs>
    <rect x={-1500} y={-400} width={4100} height={2200} fill="url(#cuSky)" />
    {cycle > 0 && <g>
      <g transform={`rotate(${cycle * 720} 540 1500)`}><circle cx={540} cy={500} r={60} fill="#FFD447" {...ink()} /><circle cx={540} cy={2500} r={50} fill="#F3F0DC" {...ink()} /></g>
    </g>}
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-700 + hash(i + 600) * 2600} cy={100 + hash(i + 650) * 500} r={2 + hash(i) * 2.5} fill="#FFFFFF" opacity={(1 - day) * (0.5 + 0.5 * Math.sin(f / 10 + i))} />)}
    {Array.from({ length: 14 }, (_, i) => { const bx = -800 + i * 200, top = 640 + hash(i + 77) * 220
      return <g key={i}><rect x={bx} y={top} width={180} height={900} fill={mix('#4B4A86', '#9FB8D8', day)} {...ink(3)} />{Array.from({ length: 8 }, (_, r) => [0, 1, 2].map((c) => hash(i * 7 + r * 3 + c) > 0.5 ? <rect key={`${r}${c}`} x={bx + 20 + c * 52} y={top + 20 + r * 48} width={26} height={30} fill={day > 0.5 ? '#CFE8F2' : '#FFE27A'} /> : null))}</g> })}
    {[-480, 40, 560, 1080].map((b, bi) => <g key={b}>
      <rect x={b - 10} y={600} width={480} height={860} fill="#C47A63" {...ink()} />
      <rect x={b + 400} y={600} width={70} height={860} {...ht(0.14)} />
      <rect x={b - 24} y={586} width={508} height={28} fill="#A8604C" {...ink(4)} />
      {bi % 2 === 0 && <g><rect x={b + 320} y={500} width={90} height={86} rx={6} fill="#B9844F" {...ink(4)} /><path d={`M${b + 330} 586 V610 M${b + 400} 586 V610`} stroke={INK} strokeWidth={5} /></g>}
      {bi % 2 === 1 && <path d={`M${b + 80} 586 V470 M${b + 60} 500 H${b + 100}`} stroke={INK} strokeWidth={5} />}
      {Array.from({ length: 4 }, (_, r) => [0, 1].map((c) => {
        const rx = b + 10 + c * 225, ry = 630 + r * 205, id = bi * 8 + r * 2 + c
        const ph = (((f - t0) * rate * 0.028 + hash(id) * 3) % 1 + 1) % 1
        return <g key={`${r}${c}`}>
          <rect x={rx} y={ry} width={215} height={190} fill={ROOMW[id % ROOMW.length]} {...ink(4)} />
          <rect x={rx + 130} y={ry + 26} width={60} height={70} fill={day > 0.5 ? '#CFE8F2' : '#3B4478'} {...ink(3)} />
          <path d={`M${rx + 30} ${ry} V${ry + 40}`} stroke={INK} strokeWidth={3} /><path d={`M${rx + 14} ${ry + 40} H${rx + 46} L${rx + 38} ${ry + 56} H${rx + 22}Z`} fill={SHIRTS[id % SHIRTS.length]} {...ink(2)} />
          {id % 3 === 0 && <rect x={rx + 20} y={ry + 130} width={120} height={50} rx={14} fill="#7A9CC6" {...ink(3)} />}
          <Mini x={rx + 100} y={ry + 186} s={0.82} shirt={SHIRTS[(id * 3) % SHIRTS.length]} f={f} seed={id} sit={id % 3 === 0} flip={id % 2 === 1} />
          <QBubble x={rx + 100 + (id % 2 ? -28 : 28)} y={ry + 50 - ph * 120} s={0.42} o={(1 - ph) * clamp01(ph * 6)} />
        </g>
      }))}
    </g>)}
    {/* # flood: questions pouring up out of every building */}
    {flood > 0 && Array.from({ length: Math.round(70 * flood) }, (_, i) => { const ph = ((f * 0.02 + hash(i + 3)) % 1)
      return <QBubble key={i} x={-300 + hash(i * 7) * 1700 + Math.sin(f / 10 + i) * 20} y={1400 - ph * 1000} s={0.38 + hash(i + 11) * 0.3} o={Math.min(1, (1 - ph) * 3)} /> })}
    <rect x={-1500} y={1460} width={4100} height={100} fill="#DCD8C8" {...ink(4)} />
    <rect x={-1500} y={1560} width={4100} height={700} fill="#535A5E" {...ink(4)} />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-1400 + i * 200} y={1690} width={110} height={14} fill="#F1E2A6" />)}
  </g>
}
const Clock: React.FC<{ x: number; y: number; k: number; f: number; at: number }> = ({ x, y, k, f, at: a }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={120} fill="#FFFFFF" {...ink(7)} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -104 V-86" stroke={INK} strokeWidth={6} />)}
    <path transform={`rotate(${(f - a) * 36})`} d="M0 0 V-90" stroke={RED} strokeWidth={7} strokeLinecap="round" />
    <path transform={`rotate(${(f - a) * 3})`} d="M0 0 V-58" stroke={INK} strokeWidth={11} strokeLinecap="round" />
    <circle r={12} fill={INK} />
    {T(0, 64, '24/7', 34, RED)}
  </g>
)

// ============================================================ SHOTS
// s1 a — "You ask ChatGPT": your kitchen at dusk, fridge open (an egg, ketchup, half a lemon), phone up
const S1a: InkShot = ({ f }) => {
  const gpt = at('s1', 2)
  return <Cam x={keyed(f, [[0, 240], [at('s1', 3), 290]])} y={keyed(f, [[0, 1170], [at('s1', 3), 1130]])} z={keyed(f, [[0, 0.86], [at('s1', 3), 0.95]])}>
    <Kitchen f={f} fridge={1}>
      <Actor look="hero" pose={POSES.holdUp} face="neutral" x={330} y={FEET} s={0.92} f={f} seed={1} flip
        held={(h) => <SmallPhone x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 40} on={f >= gpt} />} />
    </Kitchen>
    <Thought x={-30} y={840} k={popS(f, 4)} w={300} h={190} tx={0.3}>
      <ellipse cx={-50} cy={10} rx={66} ry={22} fill="#5A6472" {...ink(4)} /><path d="M14 10 H96" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      {T(60, -10, '?', 84, RED)}
    </Thought>
    <Label x={620} y={930} text="CHATGPT" k={popS(f, gpt)} tx={300} ty={1050} />
  </Cam>
}
// s1 b + s2 — phone POV: you type "What should I cook for dinner?" word by word, send, a 0.0 → 2.0 s timer, the answer
const PovChat: InkShot = ({ f }) => {
  const toks: [string, number][] = [['What', at('s1', 3)], ['should', at('s1', 3) + 4], ['I', at('s1', 4)], ['cook', at('s1', 5)], ['for', at('s1', 6)], ['dinner?', at('s1', 7)]]
  const send = at('s2') - 5, ans = at('s2', 6)
  const shown = toks.filter(([, t]) => f >= t).map(([w]) => w)
  const sent = f >= send
  const secs = sent ? Math.min(2, ((f - send) / Math.max(1, ans - send)) * 2) : 0
  const l1 = shown.slice(0, 4).join(' '), l2 = shown.slice(4).join(' ')
  return <Cam x={540} y={keyed(f, [[at('s1', 3), 1110], [ans + 24, 1070]])} z={keyed(f, [[at('s1', 3), 1.0], [ans + 24, 1.07]])}>
    <Kitchen f={f} fridge={1} />
    <rect x={-900} y={-500} width={3000} height={3200} fill="#FFFFFF" opacity={0.45} />
    <PhoneHand x={480} y={1215} sleeve={SLEEVE} skin={SKIN}>
      <BigPhone x={540} y={1080} s={1.3} title="ChatGPT">
        {/* # timer chip */}
        {sent && <g transform={`translate(0 -160) scale(${popS(f, send)})`}><rect x={-62} y={-22} width={124} height={44} rx={22} fill={INK} /><circle cx={-36} cy={0} r={10} fill="none" stroke="#FFFFFF" strokeWidth={3} /><path d="M-36 0 V-6 M-36 0 H-31" stroke="#FFFFFF" strokeWidth={3} />{T(14, 10, `${secs.toFixed(1)} s`, 26, f >= ans ? '#9CFF8F' : '#FFFFFF')}</g>}
        {/* # your question bubble */}
        {sent && <g transform={`translate(30 -92) scale(${popS(f, send)})`}>
          <rect x={-112} y={-38} width={232} height={78} rx={20} fill={BLUE} {...ink(3)} />
          {T(-96, -8, 'What should I cook', 22, '#FFFFFF', 'start', 'Manrope')}{T(-96, 22, 'for dinner?', 22, '#FFFFFF', 'start', 'Manrope')}
        </g>}
        {/* # typing dots */}
        {sent && f < ans && <g transform="translate(-80 0)"><rect x={-50} y={-24} width={100} height={48} rx={24} fill="#EDEFF2" />{[0, 1, 2].map((i) => <circle key={i} cx={-24 + i * 24} cy={0} r={7} fill="#9AA0A8" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 4 + i))} />)}</g>}
        {/* # the answer */}
        {f >= ans && <g transform={`translate(-10 40) scale(${popS(f, ans)})`}>
          <rect x={-130} y={-74} width={250} height={190} rx={20} fill="#EDEFF2" {...ink(3)} />
          <g transform="translate(-86 -26)"><path d="M-30 0 A30 26 0 0 0 30 0Z" fill="#FFFFFF" {...ink(3)} /><path d="M-22 -2 q8 -14 14 0 q8 -14 14 0 q8 -14 14 0" stroke="#F2B33D" strokeWidth={5} fill="none" /><path d="M10 -20 L30 -38" stroke={INK} strokeWidth={4} /></g>
          {T(-46, -30, 'Garlic pasta!', 22, INK, 'start', 'Manrope')}{T(-46, -4, 'Ready in 15 min.', 17, '#6B6A64', 'start', 'Manrope')}
          {[24, 52, 80].map((ly, i) => <rect key={ly} x={-110} y={ly} width={[200, 170, 120][i]} height={14} rx={7} fill="#D5DCE3" />)}
        </g>}
        {/* # input bar: the typed words */}
        <rect x={-136} y={190} width={272} height={90} rx={24} fill="#F2F1EC" stroke="#C9C4B2" strokeWidth={3} />
        {!sent && <g>{T(-118, 228, l1, 21, INK, 'start', 'Manrope')}{T(-118, 258, l2, 21, INK, 'start', 'Manrope')}
          {f % 20 < 10 && <rect x={-118 + (l2 ? l2.length : l1.length) * 11.5} y={l2 ? 240 : 210} width={3} height={24} fill={BLUE} />}</g>}
        {sent && T(-118, 244, 'Message', 21, '#B4B0A4', 'start', 'Manrope')}
        <circle cx={104} cy={235} r={26} fill={shown.length && !sent ? BLUE : '#C9C4B2'} {...ink(3)} />
        <path d="M104 248 V222 M92 234 L104 222 L116 234" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" />
      </BigPhone>
    </PhoneHand>
    <Sparkles x={540} y={1130} f={f} at={ans} spread={260} n={6} />
  </Cam>
}
// s3 a — "But that tiny question": your sent bubble leaves the phone, shrinks, and flies out the window toward the far data center
const S3a: InkShot = ({ f }) => {
  const t0 = at('s3'), tiny = at('s3', 2), go = at('s3', 1)
  const p = ease3((f - go) / 34)
  const qx = lerp(690, 1062, p), qy = lerp(1050, 930, p) - Math.sin(p * Math.PI) * 140
  return <Cam x={keyed(f, [[t0, 720], [go + 30, 860]])} y={keyed(f, [[t0, 1070], [go + 30, 1000]])} z={keyed(f, [[t0, 1.25], [go + 30, 1.04]])}>
    <Kitchen f={f}>
      <Actor look="hero" pose={POSES.holdUp} face="smile" x={600} y={FEET} s={0.92} f={f} seed={1}
        held={(h) => <SmallPhone x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 40} />} />
    </Kitchen>
    {p < 1 && <QBubble x={qx} y={qy} s={lerp(1.1, 0.22, p)} glow />}
    {p < 1 && Array.from({ length: 6 }, (_, i) => { const pp = clamp01(p - i * 0.04); return <circle key={i} cx={lerp(690, 1062, pp)} cy={lerp(1050, 930, pp) - Math.sin(pp * Math.PI) * 140} r={8 - i} fill={GLOW} opacity={0.6 - i * 0.08} /> })}
    <Label x={900} y={780} text="TINY" k={popS(f, tiny)} tx={qx} ty={qy} col={RED} size={40} />
  </Cam>
}
// s3 b — "is part of something that could soon consume as much electricity": out over the dusk city: a question
//        leaves every window and streams to the glowing data center on the hill; on "electricity" the pylons light up
const S3b: InkShot = ({ f }) => {
  const t0 = at('s3', 5), some = at('s3', 7), el = at('s3', 14)
  return <Cam x={keyed(f, [[t0, 760], [el, 820]])} y={keyed(f, [[t0, 1120], [el, 1040]])} z={keyed(f, [[t0, 1.2], [el, 0.78]], ease3)} sx={shake(f, el, 7).x} sy={shake(f, el, 7).y}>
    <City f={f} stream={clamp01((f - t0) / 8)} zap={clamp01((f - el) / 5)} />
    <Label x={1080} y={700} text="SOMETHING BIG" k={popS(f, some)} tx={1300} ty={850} r={3} size={58} />
  </Cam>
}
// s3 c — "as an entire country": a spinning globe; a red pin with a "?" drops onto it — WHICH COUNTRY? (held until "Japan")
const S3c: InkShot = ({ f }) => {
  const t0 = at('s3', 16), pin = at('s3', 18)
  return <Cam x={540} y={1090} z={keyed(f, [[t0, 0.86], [at('s4'), 0.98]])}>
    <Space f={f} />
    <Globe x={540} y={1110} r={390} f={f} pin={popS(f, pin, 10)} />
    <Label x={540} y={1640} text="WHICH COUNTRY?" k={popS(f, pin + 6)} size={52} col={RED} r={-2} />
  </Cam>
}
// s4 — "Here's why." (halftone): the data center at night, close on its sign; your question bubble zips in over the fence
const S4: InkShot = ({ f }) => {
  const t0 = at('s4')
  const p = ease3((f - t0 + 4) / 22)
  return <Cam x={keyed(f, [[t0, 640], [at('s5'), 560]])} y={keyed(f, [[t0, 1090], [at('s5'), 1130]])} z={keyed(f, [[t0, 1.32], [at('s5'), 1.12]])}>
    <Campus f={f} />
    {p < 1 && <QBubble x={lerp(120, 540, p)} y={lerp(760, 1050, p) - Math.sin(p * Math.PI) * 90} s={lerp(0.9, 0.4, p)} glow />}
    <Sparkles x={540} y={1050} f={f} at={t0 + 18} spread={120} n={5} />
    <Label x={300} y={1300} text="YOUR QUESTION" k={popS(f, t0 + 2)} tx={lerp(120, 540, p)} ty={lerp(760, 1050, p) - Math.sin(p * Math.PI) * 90} r={-4} />
  </Cam>
}
// s5 a — "Your question is processed inside a massive data center": pull way back along the endless facade (truck,
//         substation, pylons, cranes of fans on the roof) — red double arrow MASSIVE across its whole length
const S5a: InkShot = ({ f }) => {
  const t0 = at('s5'), mas = at('s5', 6)
  return <Cam x={keyed(f, [[t0, 600], [mas + 18, 540]])} y={keyed(f, [[t0, 1130], [mas + 18, 1120]])} z={keyed(f, [[t0, 1.08], [mas, 0.88], [mas + 18, 0.4]], ease3)}>
    <Campus f={f}>
      <Actor look="worker" pose={walkPose(f)} face="smile" x={160 + (f - t0) * 2.2} y={1545} s={0.5} f={f} seed={4} />
    </Campus>
    <DoubleArrow x1={-900} x2={1980} y={780} p={(f - mas) / 12} w={26} />
    <Label x={540} y={660} text="MASSIVE" k={popS(f, mas + 6)} size={110} col={RED} r={-2} />
  </Cam>
}
// s5 b — "packed with powerful computers": inside, a corridor of blinking racks; your question slots into a server
const S5b: InkShot = ({ f }) => {
  const t0 = at('s5', 9), pc = at('s5', 11)
  const p = ease3((f - t0) / 18)
  return <Cam x={540} y={keyed(f, [[t0, 990], [at('s6'), 1040]])} z={keyed(f, [[t0, 1.18], [at('s6'), 1.0]])}>
    <Hall f={f}>
      <Actor look="worker" pose={POSES.holdUp} face="neutral" x={800} y={1600} s={0.95} f={f} seed={4} flip
        held={(h) => <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 20})`}><rect x={-60} y={-44} width={120} height={88} rx={10} fill="#23262E" {...ink(4)} /><rect x={-50} y={-34} width={100} height={68} rx={6} fill="#BFF0FF" /></g>} />
    </Hall>
    {p < 1 && <QBubble x={lerp(540, 250, p)} y={lerp(860, 1110, p)} s={lerp(0.5, 1.1, p)} glow />}
    {f >= t0 + 18 && f < t0 + 34 && <circle cx={250} cy={1110} r={60 + (f - t0 - 18) * 8} fill={GLOW} opacity={0.5 * (1 - (f - t0 - 18) / 16)} />}
    <Label x={600} y={720} text="POWERFUL COMPUTERS" k={popS(f, pc)} tx={300} ty={880} size={38} />
  </Cam>
}
// s6 — "And every question, image, and AI-generated video requires electricity.": three holo panels pop above the
//       racks; their cables run down into a big meter; on "electricity" bolts race down the cables, the meter spins
const PANELS: [number, number, 'chat' | 'image' | 'video'][] = [[250, 820, 'chat'], [540, 700, 'image'], [830, 820, 'video']]
const S6: InkShot = ({ f }) => {
  const q = at('s6', 2), im = at('s6', 3), vid = at('s6', 5), el = at('s6', 8)
  const zap = clamp01((f - el) / 4)
  const ks = [popS(f, q), popS(f, im), popS(f, vid)]
  const value = String(Math.floor(1200 + Math.max(0, f - el) * 41)).padStart(4, '0')
  return <Cam x={540} y={keyed(f, [[at('s6'), 1050], [el, 1110]])} z={keyed(f, [[at('s6'), 1.02], [el + 24, 0.94]])} sx={shake(f, el, 7).x} sy={shake(f, el, 7).y}>
    <Hall f={f} flare={zap} />
    {PANELS.map(([px, py], i) => ks[i] > 0.9 ? <g key={i}>
      <path d={`M${px} ${py + 96} C${px} ${py + 320} 540 1120 540 1250`} stroke={zap > 0 ? BOLT_D : INK} strokeWidth={zap > 0 ? 10 : 7} fill="none" />
      {zap > 0 && [0, 0.5].map((o) => { const u = ((f - el) * 0.05 + o + i * 0.2) % 1; return <Bolt key={o} x={bez(px, px, 540, 540, u)} y={bez(py + 96, py + 320, 1120, 1250, u)} s={0.4} glow={1} /> })}
    </g> : null)}
    {PANELS.map(([px, py, kind], i) => <HoloPanel key={kind} x={px} y={py} k={ks[i]} kind={kind} f={f} />)}
    <Meter x={540} y={1440} s={0.82} f={f} spin={1 + zap * 6} value={value} hot={zap} />
    <Burst x={800} y={1320} w={260} text="ZAP!" k={f < el + 36 ? popS(f, el) : 0} r={8} />
  </Cam>
}
// s7 — "But the real problem isn't one person asking one question.": back in your kitchen, just you, a spotlight,
//       one tiny bolt over your phone; labels 1 PERSON / 1 QUESTION
const S7: InkShot = ({ f }) => {
  const t0 = at('s7'), one = at('s7', 5), oq = at('s7', 8)
  return <Cam x={keyed(f, [[t0, 560], [oq, 600]])} y={1110} z={keyed(f, [[t0, 0.95], [oq + 24, 1.08]])}>
    <Kitchen f={f} spot={[640, 1150]} dim={0.62}>
      <Actor look="hero" pose={POSES.holdUp} face="neutral" x={600} y={FEET} s={0.92} f={f} seed={1}
        held={(h) => <SmallPhone x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 40} />} />
    </Kitchen>
    <Bolt x={700} y={860 + Math.sin(f / 8) * 6} s={0.42} glow={0.7} />
    <Label x={290} y={880} text="1 PERSON" k={popS(f, one)} tx={540} ty={1060} size={40} />
    <Label x={900} y={760} text="1 QUESTION" k={popS(f, oq)} tx={700} ty={980} r={4} size={40} />
  </Cam>
}
// s8 — "It's billions of requests, happening around the clock.": the city opens like a doll house — every room on a
//       phone, bubbles rising; BILLIONS slams; on "around the clock" a 24/7 clock spins and day/night race past
const S8: InkShot = ({ f }) => {
  const t0 = at('s8'), bil = at('s8', 1), clk = at('s8', 5)
  return <Cam x={540} y={keyed(f, [[t0, 1080], [clk, 1060]])} z={keyed(f, [[t0, 1.12], [clk + 10, 0.84]], ease3)}>
    <Cutaway f={f} t0={t0} rate={1.4} cycle={clamp01((f - clk) / 36)} />
    <Slam x={540} y={880} text="BILLIONS" k={slamS(f, bil)} size={150} />
    <Clock x={880} y={1260} k={popS(f, clk)} f={f} at={clk} />
  </Cam>
}
// s9 a — "And those computers need even more electricity": the racks overheat (orange glow, shimmer), a thermometer
//         climbs, the worker sweats; tag EVEN MORE
const S9a: InkShot = ({ f }) => {
  const t0 = at('s9'), more = at('s9', 4)
  const heat = clamp01((f - t0) / 45)
  return <Cam x={540} y={1060} z={keyed(f, [[t0, 1.0], [at('s9', 7), 1.12]])}>
    <Hall f={f} heat={heat}>
      <Actor look="worker" pose={POSES.shock} face="worried" x={780} y={1600} s={0.95} f={f} seed={4} flip />
    </Hall>
    {heat > 0.3 && [0, 1].map((i) => { const ph = ((f * 2 + i * 20) % 40) / 40; return <path key={i} transform={`translate(${720 + i * 40} ${1000 + ph * 60})`} d="M0 -18 Q12 0 0 10 Q-12 0 0 -18Z" fill="#BFE6FF" stroke={INK} strokeWidth={3} opacity={1 - ph} /> })}
    <Thermo x={190} y={1180} k={heat} />
    <Tag x={760} y={760} text="EVEN MORE" k={popS(f, more)} w={300} r={-6} />
    <Label x={330} y={760} text="HOT" k={popS(f, at('s9', 2))} tx={200} ty={880} col={RED} size={44} />
  </Cam>
}
// s9 b — "to keep themselves cool": up on the roof, giant chiller fans roar, cold air + frost spirals; COOLING
const S9b: InkShot = ({ f }) => {
  const t0 = at('s9', 7), cool = at('s9', 10)
  return <Cam x={540} y={keyed(f, [[t0, 1060], [cool + 20, 1110]])} z={keyed(f, [[t0, 1.22], [cool + 20, 1.0]])}>
    <Roof f={f} blast={clamp01((f - t0) / 8)} />
    <Label x={540} y={760} text="COOLING" k={popS(f, cool)} size={60} col={BLUE} r={-2} />
  </Cam>
}
// s10 — "In 2024, data centers worldwide consumed around 415 terawatt-hours of electricity." (halftone): a power plant
//        feeds pylons into a cluster of data centers; bolts travel the wires; the meter rolls to 415; 415 TWh slams
const S10: InkShot = ({ f }) => {
  const t0 = at('s10'), yr = at('s10', 1), roll = at('s10', 8), tw = at('s10', 12)
  const v = Math.round(415 * ease3((f - roll) / Math.max(1, tw - roll)))
  return <Cam x={keyed(f, [[t0, 600], [tw, 540]])} y={keyed(f, [[t0, 1090], [tw, 1070]])} z={keyed(f, [[t0, 1.02], [tw, 0.93]])}>
    <PowerGrid f={f} flow={clamp01((f - at('s10', 3)) / 10)} />
    <g transform={`translate(190 790) scale(${popS(f, yr)})`}><Calendar x={0} y={0} s={0.8} top="YEAR" big="2024" r={-6} /></g>
    <Meter x={800} y={1330} s={0.86} f={f} spin={3} value={String(v).padStart(4, '0')} unit="TWh" />
    <Slam x={500} y={1010} text="415 TWh" k={slamS(f, tw)} size={150} />
    <Pill x={500} y={1110} text="IN 2024" k={popS(f, tw + 8)} />
  </Cam>
}
// s11 — "That's enough to power about forty million American homes for a whole year.": a suburb to the horizon; the
//        lights come on in a wave; 40 MILLION slams, pill U.S. HOMES, then FOR 1 YEAR
const S11: InkShot = ({ f }) => {
  const t0 = at('s11'), pw = at('s11', 3), mil = at('s11', 5), hm = at('s11', 8), yr = at('s11', 12)
  return <Cam x={540} y={keyed(f, [[t0, 1160], [hm, 1110]])} z={keyed(f, [[t0, 1.06], [hm + 24, 0.9]])}>
    <Suburb f={f} wave={pw} />
    <Slam x={540} y={850} text="40 MILLION" k={slamS(f, mil)} size={140} />
    <Pill x={540} y={970} text="U.S. HOMES" k={popS(f, hm)} cal={false} />
    <Pill x={540} y={1070} text="FOR 1 YEAR" k={popS(f, yr)} />
  </Cam>
}
// s12 — "By 2030, that could reach 945 terawatt-hours.": back at the campus: the calendar flips 2024 → 2030, new halls
//        rise out of the ground, cranes swing in; 945 TWh slams, pill BY 2030
const S12: InkShot = ({ f }) => {
  const t0 = at('s12'), yr = at('s12', 2), rise = at('s12', 3), n = at('s12', 6), tw = at('s12', 10)
  return <Cam x={540} y={keyed(f, [[t0, 1060], [tw, 1030]])} z={keyed(f, [[t0, 0.72], [tw + 20, 0.56]])}>
    <Campus f={f} rise={ease3((f - rise) / 30)} cranes={1} />
    <g transform={`translate(-160 720) scale(${popS(f, t0 + 2)})`}><Calendar x={0} y={0} s={1.2} top="YEAR" big={f >= yr + 6 ? '2030' : '2024'} r={-5} /></g>
    {f >= yr && f < yr + 16 && <FlyPage x={-160 + (f - yr) * 34} y={720 - (f - yr) * 22} r={(f - yr) * 12} s={1.2} />}
    <Slam x={640} y={800} text="945 TWh" k={slamS(f, n)} size={230} />
    <Pill x={640} y={960} text="BY 2030" k={popS(f, tw)} />
  </Cam>
}
// s13 — "More than double, in just six years.": in front of the campus two towers of energy blocks — 2024: 4, 2030: 9 —
//        the second shoots up past a dashed ×2 line; stamp MORE THAN DOUBLE, pill 6 YEARS
const EnergyTower: React.FC<{ x: number; base: number; n: number; label: string; f: number }> = ({ x, base, n, label, f }) => <g>
  {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x} ${base - 40 - i * 70})`}>
    <rect x={-90} y={-32} width={180} height={64} rx={10} fill={BOLT} {...ink()} /><rect x={50} y={-32} width={40} height={64} {...ht(0.14)} />
    <Bolt x={0} y={0} s={0.36} />
  </g>)}
  <rect x={x - 110} y={base - 20} width={220} height={66} rx={10} fill="#FFFFFF" {...ink()} />
  {T(x, base + 32, label, 50)}
  {n > 0 && <circle cx={x} cy={base - 40 - (n - 1) * 70} r={120} fill={BOLT} opacity={0.12 + 0.06 * Math.sin(f / 6)} />}
</g>
const S13: InkShot = ({ f }) => {
  const t0 = at('s13'), dbl = at('s13', 2), six = at('s13', 5)
  const n2 = Math.min(9, Math.floor(clamp01((f - t0 + 2) / Math.max(1, dbl - t0 + 4)) * 9.99))
  return <Cam x={540} y={1110} z={keyed(f, [[t0, 1.04], [six + 10, 0.98]])}>
    <Campus f={f} rise={1} cranes={1} />
    <rect x={-900} y={-400} width={2900} height={3000} fill="#FFFFFF" opacity={0.5} />
    <path d={`M120 ${1500 - 40 - 7 * 70 - 40} H960`} stroke={RED} strokeWidth={6} strokeDasharray="22 16" />
    {T(950, 1500 - 40 - 7 * 70 - 60, '×2', 46, RED, 'end')}
    <EnergyTower x={330} base={1500} n={4} label="2024" f={f} />
    <EnergyTower x={750} base={1500} n={n2} label="2030" f={f} />
    <Stamp x={540} y={770} text="MORE THAN DOUBLE" k={slamS(f, dbl)} size={54} />
    <Pill x={330} y={1150} text="6 YEARS" k={popS(f, six)} />
  </Cam>
}
// s14 a — "That's roughly as much electricity as": the globe again, the "?" pin bobbing — the camera dives at it
const S14a: InkShot = ({ f }) => {
  const t0 = at('s14'), jp = at('s14', 6)
  return <Cam x={keyed(f, [[t0, 540], [jp, 670]], easeIn)} y={keyed(f, [[t0, 1100], [jp, 960]], easeIn)} z={keyed(f, [[t0, 0.94], [jp, 2.6]], easeIn)}>
    <Space f={f} />
    <Globe x={540} y={1110} r={390} f={f} spin={0.6} pin={1} />
    <Label x={540} y={1640} text="WHICH COUNTRY?" k={f < jp - 14 ? 1 : 0} size={52} col={RED} r={-2} />
  </Cam>
}
// s14 b — "Japan uses in a year": the pin pops open onto a lit map of Japan (Mt Fuji, bullet train, cities lighting up)
const S14b: InkShot = ({ f }) => {
  const jp = at('s14', 6), yr = at('s14', 10)
  return <Cam x={540} y={keyed(f, [[jp, 1090], [yr + 20, 1110]])} z={keyed(f, [[jp, 1.3], [jp + 14, 1.0]], ease3)}>
    <Sea f={f} />
    <JapanMap x={580} y={1130} s={1.22} f={f} lit={clamp01((f - jp) / 26)} />
    <Stamp x={300} y={780} text="JAPAN" k={slamS(f, jp + 2)} size={84} r={-8} />
    <Pill x={760} y={1560} text="A YEAR" k={popS(f, yr)} />
  </Cam>
}
// s15 — "An entire country's worth of power, just to run data centers.": a balance scale — lit Japan on one pan, the
//        data center halls on the other — it wobbles and settles dead level
const S15: InkShot = ({ f }) => {
  const t0 = at('s15'), cty = at('s15', 1), dc = at('s15', 9)
  const tilt = Math.sin((f - t0) / 4.5) * 14 * Math.max(0, 1 - (f - t0) / 54)
  return <Cam x={540} y={1110} z={keyed(f, [[t0, 0.94], [dc + 24, 1.02]])}>
    <rect x={-900} y={-400} width={2900} height={3000} fill="#F3E2C7" />
    <rect x={-900} y={-400} width={2900} height={3000} fill="url(#paperTex)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${540 + Math.cos(i * 0.52) * 200} ${900 + Math.sin(i * 0.52) * 200} L${540 + Math.cos(i * 0.52) * 1400} ${900 + Math.sin(i * 0.52) * 1400}`} stroke="#EAD5B2" strokeWidth={60} />)}
    <rect x={-900} y={1560} width={2900} height={800} fill="#C9935A" {...ink()} />
    <Balance x={540} y={860} tilt={tilt}
      left={<g><JapanMap x={0} y={-150} s={0.36} f={f} lit={1} /></g>}
      right={<DCBlocks x={0} y={-4} s={1} f={f} />} />
    <Label x={210} y={1460} text="ENTIRE COUNTRY" k={popS(f, cty)} tx={200} ty={1230} size={36} />
    <Label x={870} y={1460} text="DATA CENTERS" k={popS(f, dc)} tx={880} ty={1230} size={36} />
  </Cam>
}
// s16 — "And here's the part most people never think about." (halftone): your kitchen at night, spotlight, phone glow;
//        the camera creeps in; "?" on "never"
const S16: InkShot = ({ f }) => {
  const t0 = at('s16'), nv = at('s16', 6)
  return <Cam x={keyed(f, [[t0, 600], [nv + 24, 640]])} y={keyed(f, [[t0, 1150], [nv + 24, 1070]])} z={keyed(f, [[t0, 1.0], [nv + 24, 1.28]])}>
    <Kitchen f={f} night={1} spot={[660, 1120]} dim={0.75}>
      <Actor look="hero" pose={POSES.holdUp} face={f >= nv ? 'worried' : 'neutral'} x={600} y={FEET} s={0.92} f={f} seed={1}
        held={(h) => <SmallPhone x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 40} />} />
    </Kitchen>
    <Mark x={780} y={880} k={popS(f, nv)} ch="?" />
  </Cam>
}
// s17 a — "Each answer is actually getting more efficient.": a monitor in the hall: ENERGY PER ANSWER — the bolt beside
//          your bubble shrinks; green stamp MORE EFFICIENT
const S17a: InkShot = ({ f }) => {
  const t0 = at('s17'), eff = at('s17', 6)
  const sh = ease3((f - at('s17', 3)) / 22)
  return <Cam x={540} y={1090} z={keyed(f, [[t0, 0.96], [at('s17', 7), 1.04]])}>
    <Hall f={f} />
    <rect x={-900} y={-400} width={2900} height={3000} fill="#FFFFFF" opacity={0.3} />
    <Monitor x={540} y={1050} w={820} h={540}>
      {T(0, -200, 'ENERGY PER ANSWER', 42, INK, 'middle', 'Manrope')}
      <QBubble x={-220} y={20} s={2.2} />
      {T(-40, 40, '=', 90, '#9AA0A8')}
      <Bolt x={180} y={20} s={lerp(2.3, 0.75, sh)} glow={1} />
      {sh > 0.3 && <path d="M330 -60 V80 M300 50 L330 80 L360 50" stroke={GREEN} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </Monitor>
    <Stamp x={540} y={1480} text="MORE EFFICIENT" k={slamS(f, eff)} size={56} col={GREEN} />
  </Cam>
}
// s17 b — "Google says the power for one typical question dropped about thirty-three times in a single year.": the
//          monitor shows a study: 33 bolts (LAST YEAR) collapse into 1 (NOW); 33X LESS slams; pill IN 1 YEAR
const S17b: InkShot = ({ f }) => {
  const t0 = at('s17', 7), dr = at('s17', 15), n33 = at('s17', 17), yr = at('s17', 21)
  return <Cam x={540} y={1090} z={keyed(f, [[t0, 1.0], [yr + 10, 1.08]])}>
    <Hall f={f} />
    <rect x={-900} y={-400} width={2900} height={3000} fill="#FFFFFF" opacity={0.3} />
    <Monitor x={540} y={1050} w={820} h={540}>
      {T(-370, -206, 'GOOGLE STUDY', 30, '#6B6A64', 'start', 'Manrope')}{T(370, -206, 'ENERGY PER QUESTION', 26, '#6B6A64', 'end', 'Manrope')}
      <path d="M-390 -186 H390" stroke="#D5DCE3" strokeWidth={3} />
      {T(-200, -140, 'LAST YEAR', 34)}{T(220, -140, 'NOW', 34, GREEN)}
      <path d="M10 -150 V230" stroke="#D5DCE3" strokeWidth={4} strokeDasharray="12 10" />
      {Array.from({ length: 33 }, (_, i) => {
        const c = ease3((f - dr - i * 0.4) / 14)
        const bx = -340 + (i % 11) * 28, by = -70 + Math.floor(i / 11) * 92
        const x = lerp(bx, 220, c), y = lerp(by, 40, c)
        return <Bolt key={i} x={x} y={y} s={0.36 + (i === 0 ? 0.5 * c : 0)} o={i === 0 ? 1 : 1 - c * c} />
      })}
      {T(-200, 230, f >= dr ? '' : '33 ×', 40, '#9AA0A8')}
    </Monitor>
    <Slam x={540} y={1500} text="33X LESS" k={slamS(f, n33)} size={150} col={GREEN} colD="#1E6A34" />
    <Pill x={540} y={1610} text="IN 1 YEAR" k={popS(f, yr)} />
  </Cam>
}
// s18 a — "But cheaper answers don't mean less electricity.": the big meter in the hall keeps spinning; tag CHEAPER;
//          LESS POWER? gets the red NO sign
const S18a: InkShot = ({ f }) => {
  const t0 = at('s18'), ch = at('s18', 1), less = at('s18', 5)
  const value = String(Math.floor(4000 + (f - t0) * 53) % 10000).padStart(4, '0')
  return <Cam x={540} y={1100} z={keyed(f, [[t0, 1.0], [at('s18', 7), 1.08]])}>
    <Hall f={f} />
    <rect x={-900} y={-400} width={2900} height={3000} fill="#FFFFFF" opacity={0.35} />
    <Meter x={540} y={1180} s={1.45} f={f} spin={2 + (f - t0) * 0.06} value={value} />
    <Tag x={290} y={790} text="CHEAPER" k={popS(f, ch)} col={GREEN} w={270} r={-6} />
    <g transform={`translate(740 820) scale(${popS(f, less)})`}><rect x={-150} y={-46} width={300} height={92} rx={14} fill="#FFFFFF" {...ink()} />{T(0, 18, 'LESS POWER?', 46)}</g>
    <NoSign x={740} y={820} r={110} k={popS(f, less + 6)} />
  </Cam>
}
// s18 b — "They mean more questions.": the doll-house city again, now questions pour out of every window — MORE!
const S18b: InkShot = ({ f }) => {
  const t0 = at('s18', 7), more = at('s18', 9)
  return <Cam x={540} y={keyed(f, [[t0, 1090], [at('s19'), 1060]])} z={keyed(f, [[t0, 0.98], [at('s19'), 0.8]])}>
    <Cutaway f={f} t0={t0} rate={4} flood={clamp01((f - more + 6) / 24)} />
    <Burst x={540} y={820} w={380} text="MORE!" k={popS(f, more)} size={80} />
  </Cam>
}
// s19 — "More images. More videos. More AI inside every app you open.": phone POV home screen: an AI image gallery pops,
//        then video tiles; then every app icon gets a sparkle AI badge, one by one; a tap on "open"
const APPS = ['#E8553A', '#2AA8F2', '#5FBF6A', '#F2B33D', '#B17BD8', '#F29A9A', '#2E3F6E', '#5FC8C0', '#E8BE4E', '#7A4E2D', '#FF7A59', '#3E8FE0', '#9BD27F', '#C86A2A', '#6B6AA8', '#E5333B']
const AppGlyph: React.FC<{ i: number }> = ({ i }) => {
  const g = i % 8
  if (g === 0) return <g><rect x={-14} y={-10} width={28} height={20} rx={4} fill="#FFFFFF" /><circle r={6} fill={INK} /></g>
  if (g === 1) return <path d="M-12 -8 H12 V6 H-2 L-8 12 V6 H-12Z" fill="#FFFFFF" />
  if (g === 2) return <path d="M0 14 C-12 0 -12 -12 0 -12 C12 -12 12 0 0 14Z" fill="#FFFFFF" />
  if (g === 3) return <g><path d="M-4 8 V-12 L10 -8" stroke="#FFFFFF" strokeWidth={4} fill="none" /><circle cx={-8} cy={8} r={5} fill="#FFFFFF" /></g>
  if (g === 4) return <g><rect x={-12} y={-8} width={24} height={16} rx={2} fill="#FFFFFF" /><path d="M-12 -8 L0 2 L12 -8" stroke={INK} strokeWidth={2} fill="none" /></g>
  if (g === 5) return <path d="M-8 -10 L10 0 L-8 10Z" fill="#FFFFFF" />
  if (g === 6) return <g>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a * Math.PI / 180) * 7} cy={Math.sin(a * Math.PI / 180) * 7} r={5} fill="#FFFFFF" />)}</g>
  return <g><rect x={-12} y={-4} width={24} height={14} rx={3} fill="#FFFFFF" /><path d="M-8 -4 Q0 -14 8 -4" stroke="#FFFFFF" strokeWidth={3} fill="none" /></g>
}
const S19: InkShot = ({ f }) => {
  const t0 = at('s19'), im = at('s19', 1), vd = at('s19', 3), ai = at('s19', 5), op = at('s19', 10)
  const card = popS(f, im) * (1 - clamp01((f - ai + 4) / 6))
  return <Cam x={540} y={1100} z={keyed(f, [[t0, 1.0], [op + 10, 1.06]])}>
    <defs><linearGradient id="appBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6F7FCC" /><stop offset="1" stopColor="#F2A3A0" /></linearGradient></defs>
    <Kitchen f={f} night={1} />
    <rect x={-900} y={-400} width={2900} height={3000} fill="#FFFFFF" opacity={0.4} />
    <PhoneHand x={480} y={1215} sleeve={SLEEVE} skin={SKIN}>
      <BigPhone x={540} y={1080} s={1.3} bg="url(#appBg)">
        {APPS.map((c, i) => { const ax = -105 + (i % 4) * 70, ay = -200 + Math.floor(i / 4) * 92
          const b = popS(f, ai + i * 1.6)
          return <g key={i} transform={`translate(${ax} ${ay}) scale(${f >= op && i === 5 ? 0.9 : 1})`}>
            <rect x={-27} y={-27} width={54} height={54} rx={14} fill={c} {...ink(3)} />
            <AppGlyph i={i} />
            {b > 0 && <g transform={`translate(22 -22) scale(${b})`}><circle r={15} fill="#FFFFFF" {...ink(2.5)} />{T(0, 6, 'AI', 15, BLUE)}</g>}
          </g> })}
        <rect x={-130} y={190} width={260} height={74} rx={24} fill="#FFFFFF" opacity={0.35} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-110 + i * 62} y={200} width={50} height={50} rx={14} fill={APPS[i + 8]} {...ink(3)} />)}
        {/* # gallery card: AI images, then AI videos */}
        {card > 0 && <g transform={`translate(0 -40) scale(${card})`}>
          <rect x={-136} y={-130} width={272} height={260} rx={20} fill="#FFFFFF" {...ink()} />
          {T(-116, -96, f < vd ? 'AI images' : 'AI videos', 22, INK, 'start', 'Manrope')}
          {[0, 1, 2, 3].map((i) => { const tx = -116 + (i % 2) * 120, ty = -76 + Math.floor(i / 2) * 100
            return <g key={i}>
              <rect x={tx} y={ty} width={110} height={90} rx={10} fill={['#8FD0F5', '#F29A9A', '#B9CBA6', '#E3DDF5'][i]} {...ink(3)} />
              {f < vd ? <g>{i === 0 && <path d={`M${tx} ${ty + 90} L${tx + 40} ${ty + 40} L${tx + 70} ${ty + 70} L${tx + 110} ${ty + 30} V${ty + 90}Z`} fill="#5FBF6A" />}
                {i === 1 && <g><circle cx={tx + 55} cy={ty + 50} r={26} fill="#F2B33D" stroke={INK} strokeWidth={3} /><path d={`M${tx + 36} ${ty + 30} l6 -16 l10 12 M${tx + 74} ${ty + 30} l-6 -16 l-10 12`} fill="#F2B33D" stroke={INK} strokeWidth={3} /></g>}
                {i === 2 && <path d={`M${tx + 20} ${ty + 90} V${ty + 40} L${tx + 55} ${ty + 16} L${tx + 90} ${ty + 40} V${ty + 90}Z`} fill="#C9CED6" stroke={INK} strokeWidth={3} />}
                {i === 3 && <circle cx={tx + 55} cy={ty + 45} r={24} fill="#FFD447" stroke={INK} strokeWidth={3} />}</g>
                : <path d={`M${tx + 44} ${ty + 28} L${tx + 74} ${ty + 45} L${tx + 44} ${ty + 62}Z`} fill="#FFFFFF" stroke={INK} strokeWidth={3} />}
            </g> })}
        </g>}
        {f >= op && f < op + 16 && <circle cx={35} cy={-108} r={10 + (f - op) * 4} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={1 - (f - op) / 16} />}
      </BigPhone>
    </PhoneHand>
    <Sparkles x={540} y={1000} f={f} at={ai} spread={300} n={8} />
  </Cam>
}
// s20 — "And the AI revolution? It's only getting started.": dawn over the campus — new halls, cranes swinging steel,
//        power flowing; the camera rises and pulls back; sparkles on "started"
const S20: InkShot = ({ f }) => {
  const t0 = at('s20'), rev = at('s20', 3), st = at('s20', 7)
  return <Cam x={540} y={keyed(f, [[t0, 1150], [st + 36, 1020]])} z={keyed(f, [[t0, 0.82], [st + 36, 0.5]], ease3)}>
    <Campus f={f} rise={1} cranes={1} dawn={1} />
    {f >= rev && [0, 1, 2, 3, 4].map((i) => <Bolt key={i} x={-700 + i * 600} y={300 + (i % 2) * 120 + Math.sin(f / 8 + i) * 10} s={0.8 * popS(f, rev + i * 3)} glow={1} />)}
    <Sparkles x={540} y={700} f={f} at={st} spread={360} n={8} />
  </Cam>
}

const SHOTS: [number, InkShot][] = [
  [0, S1a], [at('s1', 3), PovChat], [at('s3'), S3a], [at('s3', 5), S3b], [at('s3', 16), S3c], [at('s4'), S4],
  [at('s5'), S5a], [at('s5', 9), S5b], [at('s6'), S6], [at('s7'), S7], [at('s8'), S8], [at('s9'), S9a], [at('s9', 7), S9b],
  [at('s10'), S10], [at('s11'), S11], [at('s12'), S12], [at('s13'), S13], [at('s14'), S14a], [at('s14', 6), S14b],
  [at('s15'), S15], [at('s16'), S16], [at('s17'), S17a], [at('s17', 7), S17b], [at('s18'), S18a], [at('s18', 7), S18b],
  [at('s19'), S19], [at('s20'), S20],
]

type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [4, 'softpop', 0.3], [at('s1', 2), 'pop', 0.3],
  ...[3, 4, 5, 6, 7].map((k): Sfx => [at('s1', k), 'tick', 0.22]), [at('s2') - 5, 'swish', 0.35], [at('s2') - 5, 'click', 0.35],
  ...Array.from({ length: 4 }, (_, i): Sfx => [at('s2') + i * 8, 'tick', 0.18]), [at('s2', 6), 'ding', 0.4], [at('s2', 6) + 2, 'chime', 0.25],
  [at('s3'), 'whoosh', 0.35], [at('s3', 2), 'pop', 0.3], [at('s3', 5), 'swish', 0.35], [at('s3', 7), 'pop', 0.3], [at('s3', 14), 'impact', 0.45], [at('s3', 14) + 2, 'crack', 0.3],
  [at('s3', 16), 'whoosh', 0.35], [at('s3', 18), 'thud', 0.4], [at('s3', 18) + 6, 'pop', 0.3],
  [at('s4') - 4, 'riser', 0.3], [at('s4'), 'swish', 0.35], [at('s4') + 18, 'chime', 0.3],
  [at('s5'), 'whoosh', 0.3], [at('s5', 6), 'impact', 0.4], [at('s5', 6) + 6, 'pop', 0.35], [at('s5', 9), 'swish', 0.35], [at('s5', 9) + 18, 'click', 0.4], [at('s5', 11), 'pop', 0.3],
  [at('s6'), 'swish', 0.3], [at('s6', 2), 'softpop', 0.35], [at('s6', 3), 'softpop', 0.35], [at('s6', 5), 'softpop', 0.35], [at('s6', 8), 'impact', 0.45], [at('s6', 8) + 1, 'glitch', 0.3],
  [at('s7'), 'whoosh', 0.3], [at('s7', 5), 'pop', 0.3], [at('s7', 8), 'pop', 0.3],
  [at('s8'), 'swish', 0.35], [at('s8', 1), 'impact', 0.45], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s8', 5) + i * 5, 'tick', 0.22]), [at('s8', 5), 'pop', 0.3],
  [at('s9'), 'riser', 0.3], [at('s9', 2), 'pop', 0.3], [at('s9', 4), 'pop', 0.35], [at('s9', 7), 'whoosh', 0.4], [at('s9', 10), 'chime', 0.3],
  [at('s10') - 4, 'riser', 0.3], [at('s10', 1), 'softpop', 0.35], ...Array.from({ length: 8 }, (_, i): Sfx => [at('s10', 8) + i * 5, 'tick', 0.2]), [at('s10', 12), 'impact', 0.5], [at('s10', 12) + 8, 'pop', 0.3],
  [at('s11'), 'swish', 0.3], [at('s11', 3), 'click', 0.35], [at('s11', 5), 'impact', 0.45], [at('s11', 8), 'pop', 0.3], [at('s11', 12), 'pop', 0.3],
  [at('s12'), 'whoosh', 0.3], [at('s12', 2), 'flutter', 0.4], [at('s12', 3), 'thump', 0.35], [at('s12', 6), 'impact', 0.5], [at('s12', 10), 'pop', 0.3],
  [at('s13'), 'swish', 0.3], ...Array.from({ length: 5 }, (_, i): Sfx => [at('s13') + i * 4, 'thump', 0.25]), [at('s13', 2), 'thud', 0.45], [at('s13', 5), 'pop', 0.3],
  [at('s14'), 'whoosh', 0.3], [at('s14', 5), 'riser', 0.3], [at('s14', 6), 'impact', 0.5], [at('s14', 6) + 2, 'thud', 0.35], [at('s14', 10), 'pop', 0.3],
  [at('s15'), 'swish', 0.3], [at('s15', 1), 'pop', 0.3], [at('s15') + 10, 'thump', 0.25], [at('s15', 9), 'pop', 0.3], [at('s15', 9) + 6, 'ding', 0.35],
  [at('s16') - 4, 'whoosh', 0.3], [at('s16', 6), 'pop', 0.35],
  [at('s17'), 'swish', 0.3], [at('s17', 3), 'softpop', 0.3], [at('s17', 6), 'thud', 0.4], [at('s17', 6) + 2, 'chime', 0.3],
  [at('s17', 7), 'swish', 0.3], [at('s17', 15), 'whoosh', 0.35], [at('s17', 17), 'impact', 0.5], [at('s17', 21), 'pop', 0.3],
  [at('s18'), 'swish', 0.3], [at('s18', 1), 'pop', 0.3], [at('s18', 5), 'pop', 0.3], [at('s18', 5) + 6, 'thud', 0.4],
  [at('s18', 7), 'whoosh', 0.4], ...Array.from({ length: 8 }, (_, i): Sfx => [at('s18', 9) + i * 3, 'softpop', 0.18]), [at('s18', 9), 'impact', 0.4],
  [at('s19'), 'swish', 0.3], [at('s19', 1), 'pop', 0.35], [at('s19', 3), 'pop', 0.35], ...Array.from({ length: 8 }, (_, i): Sfx => [at('s19', 5) + i * 3, 'softpop', 0.2]), [at('s19', 10), 'click', 0.4],
  [at('s20'), 'riser', 0.35], [at('s20', 3), 'impact', 0.45], [at('s20', 7), 'chime', 0.4], [at('s20', 7) + 4, 'cash', 0.0],
]

export const InkAI = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX.filter(([, , v]) => v > 0), halftone: [at('s4'), at('s10'), at('s16')],
})
void lerp
