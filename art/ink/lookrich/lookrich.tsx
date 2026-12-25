// ============================================================
// INK SHORT — "Why Looking Rich Is Keeping You Poor" (owner-written script 2026-12-14, verbatim; family B paradox).
// Job: temp/jobs/20261214-2038_why-looking-rich-is-keeping-you-poor
// Built to ref10's method (owner ref, research/.../ref10/NOTES.md), NOT the raise video's studio-per-line approach:
//   • 3 continuous REAL worlds the camera pans through and revisits: (1) your street (apartment, boutique, travel agency,
//     phone store, your red sports car, people on the sidewalk), (2) your apartment at night, (3) "real wealth" places.
//   • small white LABEL TAGS pointing at things, red circles / red dashed boxes / red arrows, speech + picture bubbles,
//     the same street revisited later (s12 cross-outs, s14 walk past), ONE halftone wipe (at "Imagine").
//   • HUD chip top-right (ref10 "PRICE $20"): SAVINGS drains with every purchase in s2.
// Every cue is word-timed: at('s8', 7) = 8th word of sentence s8.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, NoSign, popS, slamS, shake, keyed, clamp01, hash, lerp } from '../kit'
import { poseAt, walkPose, POSES } from '../you'
import { Actor } from '../cast'
import { Sun, Cloud, Tree, Bill, Envelope, FlyPage } from '../props'
import { Phone, AppRow, PhoneHand, Confetti, MoneyRain, Bunting } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const LOOKRICH_FRAMES = DATA.frames
const FEET = 1585
const SKIN = '#2B4470', SLEEVE = '#2AA8F2'
const GREEN = '#2E9A4E', PINK = '#F27FA8', GOLD = '#F2B33D'
const ease3 = (t: number) => 1 - (1 - clamp01(t)) ** 3
const T = (x: number, y: number, txt: string, size: number, col = INK, anchor: 'start' | 'middle' | 'end' = 'middle', font = 'Anton') =>
  <text x={x} y={y} textAnchor={anchor} fill={col} style={{ fontFamily: font, fontSize: size, fontWeight: font === 'Manrope' ? 800 : undefined }}>{txt}</text>

// ============================================================ ref10 markup kit
// # white label tag with a thin pointer line to what it names (ref10 "YOUR DRIVEWAY", "BUDDY", "OWNER")
const Label: React.FC<{ x: number; y: number; text: string; k: number; tx?: number; ty?: number; r?: number; size?: number; col?: string }> = ({ x, y, text, k, tx, ty, r = -3, size = 30, col = INK }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.5 + 40
  return <g>
    {tx !== undefined && ty !== undefined && <path d={`M${x} ${y} L${lerp(x, tx, k)} ${lerp(y, ty, k)}`} stroke={INK} strokeWidth={3} strokeDasharray="2 0" />}
    {tx !== undefined && ty !== undefined && k >= 1 && <circle cx={tx} cy={ty} r={6} fill={INK} />}
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
      <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.56} rx={8} fill="#FFFFFF" {...ink(4)} />
      {T(0, size * 0.36, text, size, col)}
    </g>
  </g>
}
// # red hand-drawn circle that draws itself (ref10 circled $20 bill)
const RedRing: React.FC<{ x: number; y: number; rx: number; ry: number; p: number }> = ({ x, y, rx, ry, p }) => {
  if (p <= 0) return null
  const L = Math.PI * (rx + ry) * 1.15
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${L * clamp01(p)} ${L}`} transform={`rotate(-8 ${x} ${y})`} />
}
// # red dashed box (ref10 "dark gray" side outline)
const DashBox: React.FC<{ x: number; y: number; w: number; h: number; k: number }> = ({ x, y, w, h, k }) => k <= 0 ? null :
  <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="22 14" opacity={clamp01(k)} />
// # red curved arrow that grows (ref10 arrow to the neighbour)
const RedArrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; bend?: number }> = ({ x1, y1, x2, y2, p, bend = 80 }) => {
  if (p <= 0) return null
  const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2
  const q = clamp01(p), ex = lerp(lerp(x1, mx, q), lerp(mx, x2, q), q), ey = lerp(lerp(y1, my, q), lerp(my, y2, q), q)
  const cx = lerp(x1, mx, q), cy = lerp(y1, my, q)
  const a = Math.atan2(ey - cy, ex - cx)
  return <g>
    <path d={`M${x1} ${y1} Q${cx} ${cy} ${ex} ${ey}`} stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" />
    {q > 0.9 && <path d={`M${ex} ${ey} l${-30 * Math.cos(a - 0.5)} ${-30 * Math.sin(a - 0.5)} M${ex} ${ey} l${-30 * Math.cos(a + 0.5)} ${-30 * Math.sin(a + 0.5)}`} stroke={RED} strokeWidth={7} strokeLinecap="round" />}
  </g>
}
// # red X cross-out that strikes on a word
const RedX: React.FC<{ x: number; y: number; s: number; p: number }> = ({ x, y, s, p }) => p <= 0 ? null : <g transform={`translate(${x} ${y})`}>
  <path d={`M${-s} ${-s} L${-s + 2 * s * clamp01(p * 2)} ${-s + 2 * s * clamp01(p * 2)}`} stroke={RED} strokeWidth={s * 0.22} strokeLinecap="round" />
  {p > 0.5 && <path d={`M${s} ${-s} L${s - 2 * s * clamp01(p * 2 - 1)} ${-s + 2 * s * clamp01(p * 2 - 1)}`} stroke={RED} strokeWidth={s * 0.22} strokeLinecap="round" />}
</g>
const Bubble: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tail?: number; children?: React.ReactNode }> = ({ x, y, k, w = 300, h = 100, tail = -1, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${tail * 30} ${h / 2 - 4} L${tail * 70} ${h / 2 + 46} L${tail * 80} ${h / 2 - 4}Z`} fill="#FFFFFF" {...ink(4)} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#FFFFFF" {...ink()} />
    {children}
  </g>
)
// # cloud thought bubble with little pictures inside (ref10 "home by lunch" = house + clock + sandwich)
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tx?: number; ty?: number; children?: React.ReactNode }> = ({ x, y, k, w = 420, h = 250, tx = -0.35, ty = 0.72, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={w * tx} cy={h * ty} r={14} fill="#FFFFFF" {...ink(4)} />
    <circle cx={w * tx * 0.7} cy={h * ty * 0.78} r={22} fill="#FFFFFF" {...ink(4)} />
    {[[-w * 0.3, -h * 0.05, h * 0.42], [-w * 0.05, -h * 0.25, h * 0.45], [w * 0.26, -h * 0.08, h * 0.42], [0, h * 0.14, h * 0.42]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" {...ink()} />)}
    {[[-w * 0.3, -h * 0.05, h * 0.42 - 6], [-w * 0.05, -h * 0.25, h * 0.45 - 6], [w * 0.26, -h * 0.08, h * 0.42 - 6], [0, h * 0.14, h * 0.42 - 6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" />)}
    {children}
  </g>
)
const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 30 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={C.gold} {...ink(4)} /><circle r={r * 0.72} fill="none" stroke={C.goldD} strokeWidth={Math.max(2, r * 0.08)} />
    <text x={0} y={r * 0.32} textAnchor="middle" fill={C.goldD} style={{ fontFamily: 'Anton', fontSize: r * 0.9 }}>$</text>
  </g>
)
// # red price tag on a string (ref10 "$20" tag)
const Tag: React.FC<{ x: number; y: number; text: string; k: number; r?: number; col?: string; w?: number; size?: number }> = ({ x, y, text, k, r = -8, col = RED, w = 220, size = 52 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <path d={`M${-w / 2} -40 H${w / 2 - 10} L${w / 2 + 28} 0 L${w / 2 - 10} 40 H${-w / 2}Z`} fill={col} {...ink()} />
    <circle cx={w / 2 - 6} cy={0} r={8} fill="#FFFFFF" {...ink(3)} />
    {T(-12, size * 0.36, text, size, '#FFFFFF')}
  </g>
)

// ============================================================ objects
const SportsCar: React.FC<{ x: number; y: number; s?: number; col?: string; flip?: boolean; spin?: number; glint?: number }> = ({ x, y, s = 1, col = '#E5333B', flip, spin = 0, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={8} rx={310} ry={20} fill="#00000030" />
    <path d="M-290 -40 Q-292 -92 -232 -102 L-120 -112 Q-62 -178 40 -178 Q122 -178 192 -112 L270 -98 Q302 -92 302 -52 L302 -22 Q302 0 280 0 H-270 Q-290 0 -290 -20Z" fill={col} {...ink()} />
    <path d="M-100 -114 Q-50 -164 30 -166 Q102 -166 162 -114Z" fill="#BFE3F5" {...ink(4)} />
    <path d="M40 -166 V-114" stroke={INK} strokeWidth={4} />
    <path d="M-60 -150 L-20 -118 M70 -160 L110 -118" stroke="#FFFFFF" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
    <path d="M-262 -66 H262" stroke="#FFFFFF" strokeWidth={7} opacity={0.4} strokeLinecap="round" />
    <path d="M-120 -40 H120" stroke={INK} strokeWidth={3} opacity={0.5} />
    <rect x={262} y={-84} width={36} height={20} rx={6} fill="#FFF3B5" {...ink(3)} />
    <rect x={-292} y={-78} width={22} height={18} rx={5} fill="#FF6B5E" {...ink(3)} />
    {[-180, 182].map((wx) => <g key={wx} transform={`translate(${wx} 0) rotate(${spin})`}><circle r={54} fill="#2A2A2A" {...ink()} /><circle r={30} fill="#C9CED6" {...ink(3)} />
      {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -6 V-26" stroke={INK} strokeWidth={5} />)}</g>)}
    {glint > 0 && <g transform="translate(130 -150)" opacity={glint}><path d="M0 -40 L8 -8 L40 0 L8 8 L0 40 L-8 8 L-40 0 L-8 -8Z" fill="#FFFFFF" {...ink(2)} /></g>}
  </g>
)
// # designer shopping bag with a logo letter
const ShopBag: React.FC<{ x: number; y: number; col?: string; logo?: string; s?: number; r?: number }> = ({ x, y, col = '#1F1F24', logo = 'M', s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30 -130 Q0 -175 30 -130" fill="none" stroke={INK} strokeWidth={7} />
    <path d="M-70 -130 H70 L80 0 H-80Z" fill={col} {...ink()} />
    <path d="M-70 -130 L-80 0" stroke="#FFFFFF" strokeWidth={4} opacity={0.25} />
    <text x={0} y={-48} textAnchor="middle" fill={col === '#FFFFFF' || col === '#F3E9D2' ? INK : GOLD} style={{ fontFamily: 'Anton', fontSize: 62 }}>{logo}</text>
  </g>
)
const Handset: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number }> = ({ x, y, s = 1, r = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <rect x={-110} y={-200} width={220} height={400} rx={50} fill="#FFF3B5" opacity={0.6 * glow} />}
    <rect x={-90} y={-180} width={180} height={360} rx={32} fill="#23262E" {...ink()} />
    <rect x={-76} y={-160} width={152} height={320} rx={20} fill="#7FC4F2" />
    <path d="M30 -160 L76 -110 V-40 L-20 -160Z" fill="#FFFFFF" opacity={0.3} />
    <rect x={-24} y={-172} width={48} height={10} rx={5} fill={INK} />
  </g>
)
const Suitcase: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = '#C9935A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 -170 V-200 H30 V-170" fill="none" stroke={INK} strokeWidth={8} />
    <rect x={-80} y={-170} width={160} height={170} rx={18} fill={col} {...ink()} />
    <path d="M-80 -110 H80 M-80 -60 H80" stroke={INK} strokeWidth={4} opacity={0.5} />
    <circle cx={-50} cy={6} r={10} fill={INK} /><circle cx={50} cy={6} r={10} fill={INK} />
    <rect x={10} y={-150} width={50} height={30} rx={4} fill="#FFFFFF" transform="rotate(-10 35 -135)" {...ink(2)} />
  </g>
)
// # glass jar labelled INVEST with gold fill 0..1 and a sprout
const Jar: React.FC<{ x: number; y: number; fill: number; s?: number; label?: string; sprout?: number }> = ({ x, y, fill, s = 1, label = 'INVEST', sprout = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={14} fill="#00000022" />
    <path d="M-90 -250 H90 V-14 Q90 0 76 0 H-76 Q-90 0 -90 -14Z" fill="#E6F4FB" {...ink()} />
    {fill > 0.01 && <rect x={-82} y={-8 - 230 * clamp01(fill)} width={164} height={230 * clamp01(fill)} fill={C.gold} opacity={0.9} />}
    {fill > 0.01 && Array.from({ length: Math.round(8 * clamp01(fill)) }, (_, i) => <circle key={i} cx={-60 + (i % 4) * 40} cy={-20 - Math.floor(i / 4) * 40} r={16} fill={C.goldD} opacity={0.5} />)}
    <path d="M-70 -230 V-40" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
    <rect x={-104} y={-284} width={208} height={40} rx={10} fill="#9AA5B2" {...ink(4)} />
    <rect x={-70} y={-150} width={140} height={46} rx={8} fill="#FFFFFF" {...ink(3)} />{T(0, -116, label, 32, GREEN)}
    {sprout > 0 && <g transform={`translate(0 -284) scale(${sprout})`}><path d="M0 0 V-80" stroke={GREEN} strokeWidth={8} /><ellipse cx={-26} cy={-70} rx={28} ry={14} fill="#5FBF6A" transform="rotate(-30 -26 -70)" {...ink(3)} /><ellipse cx={26} cy={-86} rx={28} ry={14} fill="#5FBF6A" transform="rotate(30 26 -86)" {...ink(3)} /></g>}
  </g>
)
const Bench: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}>
  <rect x={-150} y={-120} width={300} height={22} rx={6} fill={C.wood} {...ink(4)} /><rect x={-150} y={-180} width={300} height={22} rx={6} fill={C.wood} {...ink(4)} />
  <rect x={-160} y={-90} width={320} height={24} rx={6} fill={C.wood} {...ink(4)} /><path d="M-130 -66 V0 M130 -66 V0 M-130 -180 V-90 M130 -180 V-90" stroke={INK} strokeWidth={10} />
</g>
const Lamp: React.FC<{ x: number; y: number; on?: boolean }> = ({ x, y, on }) => <g transform={`translate(${x} ${y})`}>
  {on && <circle cx={0} cy={-520} r={90} fill="#FFF3B5" opacity={0.35} />}
  <path d="M0 0 V-500" stroke="#3A3F4A" strokeWidth={14} /><path d="M-40 -500 H40 L24 -540 H-24Z" fill={on ? '#FFE27A' : '#3A3F4A'} {...ink(4)} />
</g>
// # people on the sidewalk with phones up, taking pictures (flash star when snapping)
const Fan: React.FC<{ x: number; y: number; f: number; look: string; seed: number; snap?: number; flip?: boolean; s?: number; face?: string }> = ({ x, y, f, look, seed, snap = -1, flip, s = 0.78, face = 'grin' }) => (
  <g>
    <Actor look={look} pose={POSES.holdUp} face={face as 'grin'} x={x} y={y} s={s} f={f} seed={seed} flip={flip}
      held={(h) => <g><Handset x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 34} s={0.26} />
        {snap >= 0 && f >= snap && f < snap + 5 && <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 60})`}><path d="M0 -60 L12 -12 L60 0 L12 12 L0 60 L-12 12 L-60 0 L-12 -12Z" fill="#FFFFFF" {...ink(2)} /></g>}</g>} />
  </g>
)

// ============================================================ WORLD 1: your street (x -700..2700). Apartment | boutique | travel | phone store
const STREET_Y = 1500 // # sidewalk top
const Street: React.FC<{ f: number; dusk?: number; children?: React.ReactNode }> = ({ f, dusk = 0, children }) => <g>
  <defs><linearGradient id="lrSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#FF9F6B' : '#8FD0F5'} /><stop offset="1" stopColor={dusk ? '#FFE2B0' : '#E4F5FB'} /></linearGradient></defs>
  <rect x={-900} y={0} width={4000} height={1600} fill="url(#lrSky)" />
  <Sun x={dusk ? 1180 : 2100} y={dusk ? 900 : 380} f={f} s={1.2} />
  <Cloud x={-200 + (f * 0.3) % 300} y={300} s={1.1} /><Cloud x={900 + (f * 0.25) % 300} y={220} s={0.9} /><Cloud x={2000} y={330} s={1} />
  {/* # far skyline */}
  {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-900 + i * 180} y={700 - (hash(i) * 260)} width={150} height={900} fill={dusk ? '#C98A7A' : '#B9D3E6'} />)}
  {/* # 1 your apartment block (x -460..240) */}
  <g>
    <rect x={-460} y={560} width={700} height={940} fill="#F3E2C7" {...ink()} />
    {Array.from({ length: 4 }, (_, r) => [0, 1, 2].map((c) => <g key={`${r}${c}`}>
      <rect x={-410 + c * 220} y={610 + r * 200} width={140} height={130} rx={6} fill={dusk && (r + c) % 2 ? '#FFE9A8' : '#CFE8F2'} {...ink(4)} />
      <rect x={-424 + c * 220} y={740 + r * 200} width={168} height={14} fill="#B9844F" {...ink(3)} />
    </g>))}
    <rect x={-170} y={1330} width={140} height={170} fill="#7A4E2D" {...ink(4)} />
    <rect x={-160} y={1300} width={120} height={26} rx={4} fill="#2E3F6E" {...ink(3)} />{T(-100, 1321, 'APTS', 20, '#FFFFFF')}
  </g>
  {/* # 2 boutique MAISON (x 280..900) */}
  <g>
    <rect x={280} y={760} width={620} height={740} fill="#1F1F24" {...ink()} />
    <rect x={300} y={800} width={580} height={90} fill="#F3E9D2" {...ink(4)} />{T(590, 866, 'MAISON LUXE', 62)}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${280 + i * 77.5} 920 h77.5 v60 q-38 26 -77.5 0Z`} fill={i % 2 ? '#FFFFFF' : '#1F1F24'} {...ink(3)} />)}
    <rect x={310} y={1000} width={400} height={440} fill="#FDF3E2" {...ink(4)} />
    {/* # mannequins with outfits */}
    {[400, 520, 630].map((mx, i) => <g key={mx}><circle cx={mx} cy={1080} r={24} fill="#EBD9C0" {...ink(3)} /><path d={`M${mx - 46} 1110 h92 l12 170 h-116Z`} fill={['#E5484D', '#2E3F6E', GOLD][i]} {...ink(3)} /><path d={`M${mx} 1280 v120`} stroke={INK} strokeWidth={6} /></g>)}
    <rect x={740} y={1180} width={120} height={320} fill="#3A3F4A" {...ink(4)} /><circle cx={840} cy={1340} r={7} fill={GOLD} />
  </g>
  {/* # 3 travel agency SUN TRAVEL (x 940..1520) */}
  <g>
    <rect x={940} y={820} width={580} height={680} fill="#FFE0A3" {...ink()} />
    <rect x={970} y={850} width={520} height={80} rx={10} fill="#3E8FE0" {...ink(4)} />{T(1230, 908, 'SUN TRAVEL', 56, '#FFFFFF')}
    <rect x={980} y={970} width={300} height={380} fill="#BFE6FF" {...ink(4)} />
    <path d="M980 1260 Q1060 1210 1130 1240 T1280 1230 V1350 H980Z" fill="#F7E2A8" /><path d="M980 1200 H1280 V1260 Q1130 1220 980 1270Z" fill="#46B7E0" />
    <g transform="translate(1210 1180)"><path d="M0 0 Q-6 -90 10 -140" stroke="#8A5A3A" strokeWidth={10} fill="none" />{[-50, 0, 50].map((a) => <ellipse key={a} cx={10} cy={-140} rx={50} ry={14} fill="#4FAE5C" transform={`rotate(${a} 10 -140)`} {...ink(3)} />)}</g>
    <g transform={`translate(${1030 + (f % 120) * 1.5} 1030) rotate(-8)`}><path d="M0 0 h60 l20 -10 h10 l-10 14 h20 l10 -8 h8 l-6 12 l6 12 h-8 l-10 -8 h-20 l10 14 h-10 l-20 -10 h-60Z" fill="#FFFFFF" {...ink(3)} /></g>
    <rect x={1080} y={1360} width={100} height={40} rx={6} fill={RED} {...ink(3)} />{T(1130, 1390, '5★', 28, '#FFFFFF')}
    <rect x={1320} y={1180} width={150} height={320} fill="#7A4E2D" {...ink(4)} />
  </g>
  {/* # 4 phone store PHONE+ (x 1560..2080) */}
  <g>
    <rect x={1560} y={880} width={520} height={620} fill="#E4E8EE" {...ink()} />
    <rect x={1590} y={910} width={460} height={80} rx={10} fill="#23262E" {...ink(4)} />{T(1820, 968, 'PHONE+', 58, '#7FF2A8')}
    <rect x={1600} y={1030} width={300} height={330} fill="#FFFFFF" {...ink(4)} />
    {[1660, 1750, 1840].map((px, i) => <g key={px}><Handset x={px} y={1190} s={0.34} glow={i === 1 ? 0.6 + 0.4 * Math.sin(f / 7) : 0} /><rect x={px - 30} y={1270} width={60} height={22} rx={4} fill={RED} />{T(px, 1288, ['$899', '$1,299', '$999'][i], 16, '#FFFFFF')}</g>)}
    <rect x={1930} y={1180} width={120} height={320} fill="#3A3F4A" {...ink(4)} />
  </g>
  {/* # 5 bank/office tower beyond (x 2120..2700) */}
  <rect x={2120} y={600} width={560} height={900} fill="#C9D6E3" {...ink()} />
  {Array.from({ length: 5 }, (_, r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={2160 + c * 170} y={650 + r * 160} width={130} height={110} fill="#9CCBE0" {...ink(3)} />))}
  {/* # sidewalk + road */}
  <rect x={-900} y={STREET_Y} width={4000} height={120} fill={C.walk} {...ink()} />
  {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-900 + i * 140} ${STREET_Y} v120`} stroke={C.walk2} strokeWidth={4} />)}
  <rect x={-900} y={STREET_Y + 120} width={4000} height={700} fill={C.road} {...ink()} />
  {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-900 + i * 220} y={STREET_Y + 300} width={120} height={16} fill={C.roadLine} />)}
  {/* # street furniture */}
  {[-560, 1540, 2600].map((lx) => <Lamp key={lx} x={lx} y={STREET_Y + 20} on={dusk > 0} />)}
  {[260, 2100].map((tx) => <g key={tx}><Tree x={tx} y={STREET_Y + 30} s={0.75} f={f} /></g>)}
  <g transform={`translate(-300 ${STREET_Y + 40})`}><rect x={-26} y={-80} width={52} height={80} rx={10} fill={RED} {...ink(4)} /><rect x={-36} y={-90} width={72} height={18} rx={6} fill={RED} {...ink(3)} /></g>
  {/* # your mailbox by the apartment door */}
  <g transform={`translate(80 ${STREET_Y + 10})`}><path d="M0 0 V-170" stroke="#3A3F4A" strokeWidth={12} /><rect x={-70} y={-280} width={140} height={110} rx={20} fill="#2E3F6E" {...ink()} /><rect x={-50} y={-230} width={100} height={12} rx={4} fill={INK} /></g>
  {children}
</g>

// ============================================================ WORLD 2: your apartment at night (x -500..2400)
const Apartment: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <rect x={-700} y={0} width={3400} height={1500} fill="#3B3566" />
  {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-700 + i * 150} y={0} width={70} height={1500} fill="#ffffff06" />)}
  {/* # big window: night city */}
  <rect x={-380} y={420} width={620} height={560} rx={8} fill="#1F2A52" {...ink()} />
  {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-360 + i * 66} y={720 - hash(i + 3) * 200} width={56} height={400} fill="#2C3A6A" />)}
  {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-350 + (i * 47) % 560} y={560 + (i * 83) % 380} width={12} height={14} fill="#FFE27A" opacity={0.4 + 0.6 * ((i + Math.floor(f / 20)) % 3 === 0 ? 1 : 0.4)} />)}
  <circle cx={160} cy={500} r={30} fill="#FFF3B5" {...ink(3)} />
  <path d="M-70 420 V980 M-380 700 H240" stroke={INK} strokeWidth={8} />
  {/* # wall calendar (x 640) */}
  <g transform="translate(640 760)"><rect x={-120} y={-160} width={240} height={300} rx={10} fill="#FFFFFF" {...ink()} /><rect x={-120} y={-160} width={240} height={60} rx={10} fill={RED} {...ink(3)} />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-100 + (i % 5) * 42} y={-80 + Math.floor(i / 5) * 46} width={34} height={38} fill="#F2F1EC" stroke={INK} strokeWidth={2} />)}</g>
  {/* # big TV on the wall (x 1150) */}
  <g transform="translate(1150 760)"><rect x={-260} y={-150} width={520} height={300} rx={10} fill="#16181D" {...ink()} /><rect x={-244} y={-136} width={488} height={272} fill="#2F4A7A" />
    <path d={`M-244 ${60 + Math.sin(f / 9) * 20} Q0 ${-40 + Math.cos(f / 11) * 30} 244 ${40}`} stroke="#7FC4F2" strokeWidth={10} fill="none" opacity={0.6} /></g>
  {/* # open closet stuffed with clothes + shoe boxes (x 1750) */}
  <g transform="translate(1800 1500)"><rect x={-300} y={-900} width={600} height={900} fill="#C9935A" {...ink()} /><rect x={-270} y={-870} width={540} height={840} fill="#5A3A28" />
    <path d="M-270 -800 H270" stroke="#C9CED6" strokeWidth={8} />
    {Array.from({ length: 11 }, (_, i) => <g key={i}><path d={`M${-250 + i * 48} -800 l-10 14`} stroke="#C9CED6" strokeWidth={4} /><rect x={-262 + i * 48} y={-786} width={40} height={300} rx={6} fill={['#E5484D', '#1F1F24', GOLD, '#F27FA8', '#2E3F6E', '#FFFFFF'][i % 6]} {...ink(2)} /></g>)}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-250 + (i % 3) * 170} y={-400 + Math.floor(i / 3) * 110} width={150} height={90} rx={6} fill={['#F3E9D2', '#1F1F24', '#E8B98F'][i % 3]} {...ink(3)} />)}
  </g>
  {/* # floor */}
  <rect x={-700} y={1500} width={3400} height={900} fill="#8E6A9E" {...ink()} />
  {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-700 + i * 230} 1500 L${-800 + i * 230} 2400`} stroke="#7C5A8C" strokeWidth={5} />)}
  {/* # floor lamp */}
  <g transform="translate(260 1500)"><path d="M0 0 V-560" stroke={INK} strokeWidth={10} /><path d="M-70 -560 H70 L40 -640 H-40Z" fill="#FFE27A" {...ink(4)} /><circle cx={0} cy={-600} r={140} fill="#FFE27A" opacity={0.12} /></g>
  {children}
</g>
// # gold designer couch (front part drawn after the actor)
const Couch: React.FC<{ x: number; y: number; front?: boolean }> = ({ x, y, front }) => <g transform={`translate(${x} ${y})`}>
  {!front && <path d="M-300 -330 Q-300 -380 -250 -380 H250 Q300 -380 300 -330 V-150 H-300Z" fill={GOLD} {...ink()} />}
  {front && <g><rect x={-320} y={-170} width={640} height={110} rx={30} fill={GOLD} {...ink()} />
    {[-1, 1].map((d) => <rect key={d} x={d < 0 ? -360 : 280} y={-280} width={80} height={230} rx={36} fill={GOLD} {...ink()} />)}
    <path d="M-290 -60 V0 M290 -60 V0" stroke={INK} strokeWidth={12} />
    <rect x={-120} y={-160} width={240} height={30} rx={8} fill="#FFFFFF" opacity={0.5} />{T(0, -138, 'DESIGNER', 22, INK)}</g>}
</g>

// ============================================================ shots
// s1 a — "That expensive lifestyle you're showing off": you step out of your red sports car outside the boutique,
//        shopping bags in hand, sunglasses; people on the sidewalk snap photos (flash), label tags point at the show
const S1a: InkShot = ({ f }) => {
  const off = at('s1', 4)
  return <Cam x={keyed(f, [[0, 700], [at('s1', 6), 760]])} y={1170} z={keyed(f, [[0, 0.92], [at('s1', 6), 1.0]])}>
    <Street f={f}>
      <SportsCar x={820} y={STREET_Y + 360} s={1.45} glint={clamp01((f - 8) / 6) * (f < 30 ? 1 : 0.4)} />
      <Fan x={1060} y={STREET_Y + 110} f={f} look="fanA" seed={31} snap={off} flip />
      <Fan x={1230} y={STREET_Y + 110} f={f} look="htGuestB" seed={32} snap={off + 6} flip />
      <Fan x={1380} y={STREET_Y + 110} f={f} look="pubA" seed={33} snap={off + 11} flip />
      <Actor look="hero" pose={f < at('s1', 2) ? walkPose(f) : POSES.hold} face="cool" x={keyed(f, [[0, 470], [at('s1', 2), 560]])} y={STREET_Y + 100} s={0.95} f={f} seed={1}
        held={(h) => <g><ShopBag x={h.l[0]} y={h.l[1] + 140} s={0.6} logo="M" /><ShopBag x={h.r[0]} y={h.r[1] + 140} s={0.6} col="#F3E9D2" logo="L" r={6} /></g>} />
    </Street>
    <Label x={420} y={1030} text="DESIGNER" k={popS(f, at('s1', 1))} tx={500} ty={1420} />
    <Label x={1000} y={1400} text="$90K CAR" k={popS(f, at('s1', 2))} tx={900} ty={1680} r={4} />
    <Bubble x={1150} y={1040} k={popS(f, off + 2)} w={220} h={90} tail={-1}>{T(0, 16, 'WOW!', 54)}</Bubble>
  </Cam>
}
// s1 b — "might be the exact reason you can't afford the life you actually want": thought bubble with the life you
//        want (beach house, hammock, clock = free time); on "can't afford" a red X strikes it; you lower the sunglasses, worried
const S1b: InkShot = ({ f }) => {
  const cant = at('s1', 12), want = at('s1', 15)
  return <Cam x={keyed(f, [[at('s1', 7), 600], [want, 560]])} y={keyed(f, [[at('s1', 7), 1180], [want, 1120]])} z={keyed(f, [[at('s1', 7), 1.04], [cant, 1.1]])}>
    <Street f={f}>
      <SportsCar x={820} y={STREET_Y + 360} s={1.45} />
      <Actor look="hero" pose={POSES.hold} face={f >= cant ? 'worried' : 'cool'} x={560} y={STREET_Y + 100} s={0.95} f={f} seed={1}
        held={(h) => <g><ShopBag x={h.l[0]} y={h.l[1] + 140} s={0.6} logo="M" /><ShopBag x={h.r[0]} y={h.r[1] + 140} s={0.6} col="#F3E9D2" logo="L" r={6} /></g>} />
    </Street>
    <Thought x={640} y={880} k={popS(f, at('s1', 9))} w={460} h={270} tx={-0.2}>
      {/* # the life you want: beach, hammock between palms, a clock with all the time */}
      <rect x={-170} y={-140} width={340} height={210} rx={16} fill="#BFE6FF" />
      <path d="M-170 10 Q-60 -30 40 0 T170 -10 V70 H-170Z" fill="#F7E2A8" />
      <circle cx={120} cy={-100} r={26} fill="#FFE27A" {...ink(3)} />
      <path d="M-120 20 Q-126 -60 -110 -100 M60 20 Q54 -60 70 -100" stroke="#8A5A3A" strokeWidth={8} fill="none" />
      <path d="M-112 -40 Q-20 10 64 -40" stroke="#E5484D" strokeWidth={10} fill="none" />
      <g transform="translate(-130 -110)"><circle r={24} fill="#FFFFFF" {...ink(3)} /><path d="M0 0 V-14 M0 0 L10 4" stroke={INK} strokeWidth={4} /></g>
    </Thought>
    <RedX x={640} y={850} s={130} p={clamp01((f - cant) / 8)} />
    <Tag x={860} y={1040} text="CAN'T AFFORD" k={popS(f, cant + 4)} w={330} size={40} r={6} />
  </Cam>
}
// s2 — "The designer clothes, the expensive car, the latest iPhone, the luxury vacations": ONE continuous pan along the
//      street, each shop gets a price tag on its word and the SAVINGS chip drains (ref10 PRICE chip)
const S2: InkShot = ({ f }) => {
  const c1 = at('s2', 2), c2 = at('s2', 5), c3 = at('s2', 8), c4 = at('s2', 11)
  const camX = keyed(f, [[at('s2'), 560], [c1, 600], [at('s2', 4), 760], [c2, 780], [at('s2', 7), 1720], [c3, 1760], [at('s2', 10), 1180], [c4, 1200]], ease3)
  const hx = keyed(f, [[at('s2'), 520], [c1, 560], [at('s2', 4), 820], [at('s2', 7), 1660], [at('s2', 10), 1260]])
  const walking = (f > c1 + 8 && f < at('s2', 4)) || (f > c2 + 6 && f < at('s2', 7)) || (f > c3 + 6 && f < at('s2', 10))
  return <Cam x={camX} y={1150} z={0.96}>
    <Street f={f}>
      <SportsCar x={820} y={STREET_Y + 360} s={1.45} glint={f >= c2 && f < c2 + 12 ? 1 : 0} />
      {f >= c4 && <Suitcase x={hx + 110} y={STREET_Y + 100} s={0.7} />}
      <Actor look="hero" pose={walking ? walkPose(f) : f >= c3 && f < c4 ? POSES.holdUp : POSES.present} face="cool" x={hx} y={STREET_Y + 100} s={0.92} f={f} seed={1}
        flip={f > at('s2', 10)}
        held={(h) => f >= c3 && f < c4 ? <Handset x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 40} s={0.3} glow={1} /> : null} />
    </Street>
    <Tag x={620} y={1060} text="$2,500" k={popS(f, c1)} r={-6} />
    <Label x={600} y={960} text="DESIGNER CLOTHES" k={popS(f, c1 - 4)} tx={500} ty={1100} />
    <Tag x={980} y={1700} text="$90,000" k={popS(f, c2)} w={260} r={6} />
    <Tag x={1800} y={1000} text="$1,299" k={popS(f, c3)} r={-6} />
    <Label x={1760} y={880} text="LATEST PHONE" k={popS(f, c3 - 4)} tx={1750} ty={1150} />
    <Tag x={1150} y={1300} text="$6,000" k={popS(f, c4)} r={-4} />
    <Label x={1130} y={940} text="LUXURY VACATION" k={popS(f, c4 - 3)} tx={1130} ty={1100} />
    <RedRing x={1130} y={1160} rx={170} ry={210} p={(f - c4) / 10} />
  </Cam>
}
// s3 — "From the outside, it looks like you've made it.": wide from across the street; you lean on the car with bags,
//      the sidewalk crowd cheers + snaps, speech bubble "HE MADE IT!", a red arrow points at you
const S3: InkShot = ({ f }) => {
  const made = at('s3', 7)
  return <Cam x={keyed(f, [[at('s3'), 760], [made, 720]])} y={keyed(f, [[at('s3'), 1220], [made, 1160]])} z={keyed(f, [[at('s3'), 0.84], [made, 0.9]])}>
    <Street f={f}>
      <SportsCar x={820} y={STREET_Y + 360} s={1.45} glint={0.5 + 0.5 * Math.sin(f / 5)} />
      <ShopBag x={380} y={STREET_Y + 100} s={0.55} logo="M" /><ShopBag x={440} y={STREET_Y + 100} s={0.5} col="#F3E9D2" logo="L" r={8} /><ShopBag x={330} y={STREET_Y + 100} s={0.48} col={PINK} logo="V" r={-8} />
      <Suitcase x={260} y={STREET_Y + 100} s={0.6} />
      <Actor look="hero" pose={f >= made ? POSES.thumbs : POSES.relax} face="smug" x={560} y={STREET_Y + 100} s={0.92} f={f} seed={1} />
      {[[1000, 'fanA', 0], [1150, 'htGuestB', 5], [1290, 'pubA', 9], [1420, 'fanB', 3]].map(([x, lk, d], i) =>
        <Fan key={i} x={x as number} y={STREET_Y + 110} f={f} look={lk as string} seed={40 + i} snap={at('s3', 2) + (d as number) * 2} flip />)}
    </Street>
    <Bubble x={1220} y={980} k={popS(f, at('s3', 4))} w={330} h={96} tail={-1}>{T(0, 18, 'HE MADE IT!', 52)}</Bubble>
    <RedArrow x1={1000} y1={900} x2={640} y2={1120} p={(f - made) / 8} bend={-60} />
    <Sparkles x={600} y={1200} f={f} at={made} spread={200} n={6} />
  </Cam>
}
// s4 — "But here's what most people don't realize.": the camera tilts down + pushes to YOUR mailbox: it's stuffed,
//      red FINAL NOTICE envelopes spill out, a car-loan letter; red dashed box; the crowd doesn't see it
const S4: InkShot = ({ f }) => {
  const t0 = at('s4'), real = at('s4', 6)
  const spill = clamp01((f - at('s4', 2)) / 20)
  return <Cam x={keyed(f, [[t0, 640], [at('s4', 2), 140]], ease3)} y={keyed(f, [[t0, 1160], [at('s4', 2), 1340]], ease3)} z={keyed(f, [[t0, 0.92], [at('s4', 2), 1.28], [real, 1.34]])}>
    <Street f={f}>
      <SportsCar x={820} y={STREET_Y + 360} s={1.45} />
      <Actor look="hero" pose={POSES.relax} face="smug" x={560} y={STREET_Y + 100} s={0.92} f={f} seed={1} />
    </Street>
    {/* # envelopes spilling out of the mailbox slot (mailbox at 80, STREET_Y-215) */}
    {Array.from({ length: 9 }, (_, i) => { const d = hash(i + 7), t = clamp01(spill * 1.4 - d * 0.4)
      return t > 0 ? <g key={i} transform={`translate(${80 + (d - 0.5) * 60 + t * (i % 2 ? 1 : -1) * (40 + d * 120)} ${STREET_Y - 235 + t * (120 + d * 170)}) rotate(${(d - 0.5) * 80 * t})`}>
        <rect x={-46} y={-30} width={92} height={60} rx={4} fill={i % 3 === 0 ? '#FFFFFF' : '#FFD9D9'} {...ink(3)} />
        <path d="M-46 -30 L0 6 L46 -30" fill="none" stroke={INK} strokeWidth={3} />
        {i % 3 !== 0 && <rect x={-40} y={10} width={60} height={14} fill={RED} />}
      </g> : null })}
    <g transform={`translate(-40 ${STREET_Y - 330}) rotate(-8) scale(${popS(f, at('s4', 3))})`}><rect x={-110} y={-36} width={220} height={72} rx={6} fill={RED} {...ink(4)} />{T(0, 16, 'FINAL NOTICE', 36, '#FFFFFF')}</g>
    <g transform={`translate(230 ${STREET_Y - 250}) rotate(7) scale(${popS(f, at('s4', 5))})`}><rect x={-100} y={-50} width={200} height={100} rx={6} fill="#FFFFFF" {...ink(4)} />{T(0, -8, 'CAR LOAN', 30)}{T(0, 30, '$1,450/MO', 28, RED)}</g>
    <DashBox x={-90} y={STREET_Y - 400} w={340} h={420} k={(f - real) / 4} />
    <Mark x={200} y={STREET_Y - 420} k={popS(f, real)} ch="!" />
  </Cam>
}
// s5 — "Looking rich and actually becoming rich often require opposite financial decisions.": TOP-DOWN on your desk
//      at night (ref10 overhead): left pile = receipts, car key, designer bag; right = INVEST jar + sprout; the two
//      arrows point in OPPOSITE directions; your hand hovers between them
const S5: InkShot = ({ f }) => {
  const a1 = at('s5', 1), a2 = at('s5', 5), opp = at('s5', 8)
  return <Cam x={540} y={1150} z={keyed(f, [[at('s5'), 1.06], [opp, 1.0]])} sx={shake(f, opp, 5).x}>
    <rect x={-600} y={0} width={2400} height={2400} fill="#6B4A3A" />
    <rect x={-60} y={520} width={1200} height={1300} rx={20} fill={C.wood} {...ink()} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-60 ${600 + i * 140} Q540 ${580 + i * 140 + (i % 2) * 24} 1140 ${600 + i * 140}`} stroke={C.woodD} strokeWidth={5} fill="none" opacity={0.6} />)}
    {/* # left: the look-rich pile */}
    <g opacity={1}>
      {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${180 + (hash(i) - 0.5) * 120} ${1000 + i * 34}) rotate(${(hash(i + 9) - 0.5) * 40})`}><rect x={-70} y={-90} width={140} height={180} fill="#FFFFFF" {...ink(3)} />{[0, 1, 2, 3].map((l) => <path key={l} d={`M-50 ${-60 + l * 30} h${60 + (l % 2) * 30}`} stroke="#B4BFCC" strokeWidth={6} />)}<path d="M-50 60 h100" stroke={RED} strokeWidth={6} /></g>)}
      <ShopBag x={240} y={1500} s={0.8} logo="M" r={-12} />
      <g transform="translate(110 1300) rotate(20)"><rect x={-40} y={-24} width={80} height={48} rx={14} fill="#23262E" {...ink(3)} /><path d="M40 0 h70 v14 h-16 v-14" stroke="#C9CED6" strokeWidth={8} fill="none" /><circle cx={-6} cy={0} r={8} fill={RED} /></g>
    </g>
    {/* # right: the becoming-rich side */}
    <Jar x={860} y={1460} fill={0.25} s={0.95} sprout={0.8 + 0.1 * Math.sin(f / 10)} />
    <g transform="translate(860 940)"><rect x={-120} y={-80} width={240} height={160} rx={10} fill="#FFFFFF" {...ink(4)} /><path d="M-90 40 L-40 10 L0 24 L50 -30 L90 -50" stroke={GREEN} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    {/* # opposite arrows */}
    <g transform={`translate(380 760) scale(${popS(f, a1)})`}><path d="M200 -40 H-120 V-90 L-240 0 L-120 90 V40 H200Z" fill={PINK} {...ink()} />{T(20, 18, 'LOOK RICH', 52, '#FFFFFF')}</g>
    <g transform={`translate(720 1660) scale(${popS(f, a2)})`}><path d="M-200 -40 H120 V-90 L240 0 L120 90 V40 H-200Z" fill={GREEN} {...ink()} />{T(-20, 18, 'BE RICH', 52, '#FFFFFF')}</g>
    <PovHandsTop x={500} y={keyed(f, [[at('s5'), 2100], [a1, 1880]], ease3)} f={f} />
    <Slam x={540} y={1240} text="OPPOSITE" k={slamS(f, opp)} size={120} />
  </Cam>
}
// # your hand reaching in from the bottom edge (top-down view)
const PovHandsTop: React.FC<{ x: number; y: number; f: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}>
  <rect x={-70} y={40} width={140} height={600} rx={50} fill={SLEEVE} {...ink()} />
  <ellipse cx={0} cy={0} rx={78} ry={96} fill={SKIN} {...ink()} />
  {[-48, -16, 16, 48].map((fx) => <rect key={fx} x={fx - 14} y={-150} width={28} height={100} rx={14} fill={SKIN} {...ink(4)} />)}
</g>
// s6 — "Every time you spend money trying to look successful, you're giving up money that could be building your actual
//      wealth": SPLIT SCREEN (ref10 two jobs at once): top = phone POV shopping app, your thumb taps BUY NOW on each
//      "spend"/"look successful"; bottom = the INVEST jar on your desk: each tap a coin jumps out, the sprout wilts
const S6: InkShot = ({ f }) => {
  const taps = [at('s6', 3), at('s6', 8), at('s6', 12), at('s6', 16)]
  const nTap = taps.filter((t) => f >= t).length
  const fill = 0.85 - nTap * 0.2
  const wilt = clamp01((f - at('s6', 18)) / 16)
  return <Cam x={540} y={1150} z={1.0}>
    {/* # top half */}
    <rect x={-600} y={0} width={2400} height={1160} fill="#3B3566" />
    <rect x={-600} y={0} width={2400} height={1160} fill="url(#ht)" opacity={0.06} />
    <g transform="translate(0 -260)">
      <PhoneHand x={540} y={1100} sleeve={SLEEVE} skin={SKIN}>
        <Phone x={540} y={1100} s={0.95} title="LuxeShop">
          <rect x={-130} y={-200} width={260} height={170} rx={14} fill="#F3E9D2" />
          <g transform={`translate(0 -116) scale(${1 + 0.04 * Math.sin(f / 4)})`}><ShopBag x={0} y={60} s={0.5} logo={['M', 'L', 'V', 'G'][nTap % 4]} col={['#1F1F24', '#F3E9D2', PINK, '#2E3F6E'][nTap % 4]} /></g>
          {T(0, 20, ['Gold watch', 'Silk jacket', 'Sneakers', 'Sunglasses'][nTap % 4], 28, INK, 'middle', 'Manrope')}
          {T(0, 76, ['$1,200', '$850', '$400', '$350'][nTap % 4], 44)}
          {taps.map((t, i) => f >= t && f < t + 8 ? <g key={i} transform={`translate(0 170) scale(0.92)`}><rect x={-120} y={-40} width={240} height={80} rx={40} fill={GREEN} {...ink(4)} />{T(0, 16, 'BOUGHT ✓', 34, '#FFFFFF')}</g> : null)}
          {!taps.some((t) => f >= t && f < t + 8) && <g transform="translate(0 170)"><rect x={-120} y={-40} width={240} height={80} rx={40} fill={RED} {...ink(4)} />{T(0, 16, 'BUY NOW', 38, '#FFFFFF')}</g>}
        </Phone>
      </PhoneHand>
    </g>
    {/* # divider */}
    <rect x={-600} y={1150} width={2400} height={16} fill={INK} />
    {/* # bottom half: desk + jar */}
    <rect x={-600} y={1166} width={2400} height={1300} fill="#E8D6B0" />
    <rect x={-600} y={1600} width={2400} height={900} fill={C.wood} {...ink()} />
    <Jar x={540} y={1640} fill={Math.max(0.05, fill)} s={1.0} sprout={1 - wilt * 0.6} />
    {taps.map((t, i) => { const p = clamp01((f - t) / 18); return p > 0 && p < 1 ? <g key={i} transform={`translate(${540 + p * 420 * (i % 2 ? -1 : 1)} ${1420 - Math.sin(p * Math.PI) * 300 - p * 200})`} opacity={1 - p * 0.6}><Coin x={0} y={0} r={36} /></g> : null })}
    <Label x={250} y={1300} text="YOUR ACTUAL WEALTH" k={popS(f, at('s6', 17))} tx={470} ty={1480} />
    <Tag x={860} y={1290} text={`-$${[0, 1200, 2050, 2450, 2800][nTap].toLocaleString('en-US')}`} k={nTap > 0 ? 1 : 0} w={210} r={6} />
  </Cam>
}
// s7 — "And the irony?": your apartment at night: you on the gold DESIGNER couch, surrounded by shopping bags... eating
//      instant noodles from the cup (dry joke, like ref10 "there goes your Saturday"); slow push-in, "?"
const S7: InkShot = ({ f }) => {
  const t0 = at('s7')
  const slurp = Math.abs(Math.sin(f / 5))
  return <Cam x={keyed(f, [[t0, 620], [at('s8'), 520]])} y={1180} z={keyed(f, [[t0, 0.98], [at('s8'), 1.12]])}>
    <Apartment f={f}>
      <Couch x={520} y={1560} />
      <Actor look="hero" pose={{ ...POSES.hold, sit: true }} face="neutral" x={520} y={1500} s={0.9} f={f} seed={2}
        held={(h) => <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 20 - slurp * 10})`}>
          <path d="M-40 -60 H40 L30 30 H-30Z" fill="#FFFFFF" {...ink(4)} /><rect x={-40} y={-30} width={80} height={24} fill={RED} />{T(0, -12, 'NOODLES', 14, '#FFFFFF')}
          <path d="M-6 -60 Q-30 -120 -10 -150 M6 -60 Q30 -110 14 -150" stroke="#F2D27A" strokeWidth={6} fill="none" /></g>} />
      <Couch x={520} y={1560} front />
      {[[120, '#1F1F24', 'M'], [870, '#F3E9D2', 'L'], [960, PINK, 'V'], [60, '#2E3F6E', 'G']].map(([x, col, l], i) => <ShopBag key={i} x={x as number} y={1560} s={0.62} col={col as string} logo={l as string} r={(i - 1.5) * 6} />)}
      {[0, 1, 2].map((i) => { const t = ((f + i * 12) % 36) / 36; return <path key={i} d={`M${500 + i * 20} ${1060 - t * 90} q-10 -20 0 -40`} stroke="#E4E8EE" strokeWidth={5} fill="none" opacity={1 - t} /> })}
    </Apartment>
    <Label x={260} y={1180} text="$4,000 COUCH" k={popS(f, t0 + 2)} tx={360} ty={1340} r={-4} />
    <Label x={820} y={1000} text="$1 NOODLES" k={popS(f, at('s7', 2))} tx={560} ty={1050} r={4} />
    <Mark x={760} y={860} k={popS(f, at('s7', 2) + 4)} ch="?" />
  </Cam>
}
// s8 — "The more you spend trying to look like you've made it, the longer it might take you to actually make it": the
//      wall calendar's red-circled "MADE IT" date gets pushed back 2030 → 2034 → 2041 while new bags land at your feet
const S8: InkShot = ({ f }) => {
  const sp = at('s8', 3), longer = at('s8', 12), make = at('s8', 19)
  const year = f >= make ? 2041 : f >= longer ? 2034 : 2030
  const flip = [longer, make].some((t) => f >= t && f < t + 8)
  return <Cam x={keyed(f, [[at('s8'), 560], [longer, 640]])} y={keyed(f, [[at('s8'), 1180], [longer, 1040]])} z={keyed(f, [[at('s8'), 1.0], [longer, 1.12]])}>
    <Apartment f={f}>
      {[0, 1, 2, 3, 4].map((i) => { const t = popS(f, sp + i * 6); return t > 0 ? <ShopBag key={i} x={260 + i * 70} y={1560 - (i % 2) * 20} s={0.55 * t} col={['#1F1F24', PINK, '#F3E9D2', GOLD, '#2E3F6E'][i]} logo={['M', 'V', 'L', 'G', 'D'][i]} r={(i - 2) * 7} /> : null })}
      <Actor look="hero" pose={f >= make ? POSES.shrug : POSES.point} face={f >= longer ? 'worried' : 'neutral'} x={380} y={FEET} s={0.9} f={f} seed={2} lookDir={1} />
    </Apartment>
    {/* # the calendar's big goal sheet (on the wall at 640,760) */}
    <g transform={`translate(640 760) scale(${flip ? 1.06 : 1})`}>
      <rect x={-120} y={-160} width={240} height={300} rx={10} fill="#FFFFFF" {...ink()} /><rect x={-120} y={-160} width={240} height={60} rx={10} fill={RED} {...ink(3)} />
      {T(0, -116, 'MADE IT BY', 30, '#FFFFFF')}
      {T(0, 60, String(year), 96, f >= longer ? RED : INK)}
    </g>
    <RedRing x={640} y={790} rx={150} ry={90} p={(f - at('s8', 9)) / 10} />
    {f >= longer && <FlyPage x={640 + clamp01((f - longer) / 14) * 400} y={760 - clamp01((f - longer) / 14) * 300} r={clamp01((f - longer) / 14) * 120} s={0.8} />}
    <Tag x={900} y={1020} text={f >= make ? '+11 YEARS' : '+4 YEARS'} k={popS(f, longer + 4)} w={250} size={44} r={8} />
  </Cam>
}
// s9 — "You're funding the appearance of wealth instead of building the real thing": pan to the closet: stuffed with
//      clothes + shoe boxes (APPEARANCE: $38,000 tag) while next to it the INVEST jar is empty with a cobweb (REAL THING)
const S9: InkShot = ({ f }) => {
  const app = at('s9', 3), real = at('s9', 10)
  return <Cam x={keyed(f, [[at('s9'), 1300], [real, 1480]])} y={1140} z={keyed(f, [[at('s9'), 0.9], [real, 0.96]])}>
    <Apartment f={f}>
      <Actor look="hero" pose={POSES.present} face="neutral" x={1300} y={FEET} s={0.9} f={f} seed={2} lookDir={1} />
      <Jar x={2280} y={1500} fill={0.02} s={0.9} />
      <path d="M2210 1270 Q2250 1250 2290 1270 M2230 1250 L2250 1300 M2270 1250 L2250 1300" stroke="#FFFFFF" strokeWidth={2} opacity={0.7} />
    </Apartment>
    <Label x={1700} y={520} text="APPEARANCE" k={popS(f, app)} tx={1700} ty={640} r={-3} />
    <Tag x={2010} y={760} text="$38,000" k={popS(f, app + 4)} w={240} />
    <Label x={2280} y={1100} text="THE REAL THING" k={popS(f, real)} tx={2280} ty={1200} r={3} col={GREEN} />
    <RedRing x={2280} y={1360} rx={150} ry={200} p={(f - real - 2) / 10} />
    <g transform="translate(2280 1040)"><Mark x={0} y={-160} k={popS(f, real + 8)} ch="?" /></g>
  </Cam>
}
// ============================================================ WORLD 3: real wealth (one halftone wipe in at "Imagine")
// s10 a — "Imagine having enough money to travel whenever you want": airport window, a plane takes off; you with a
//         backpack wave; passport stamps BALI / PARIS / TOKYO thump onto the screen on "whenever you want"
const S10a: InkShot = ({ f }) => {
  const tr = at('s10', 5), wh = at('s10', 6)
  const plane = clamp01((f - tr) / 60)
  return <Cam x={540} y={1160} z={keyed(f, [[at('s10'), 0.96], [at('s10', 9), 1.02]])}>
    <rect x={-600} y={0} width={2400} height={1500} fill="#BFE6FF" />
    <Sun x={860} y={520} f={f} s={1} /><Cloud x={100} y={420} s={1} /><Cloud x={700} y={700} s={0.8} />
    <rect x={-600} y={1150} width={2400} height={350} fill="#9BB0C2" />
    <rect x={-600} y={1300} width={2400} height={30} fill="#FFFFFF" opacity={0.6} />
    <g transform={`translate(${-200 + plane * 1300} ${1180 - plane * plane * 700}) rotate(${-plane * 14}) scale(1.2)`}>
      <path d="M-200 0 Q-200 -40 -160 -40 H160 Q220 -40 240 0 Q220 30 160 30 H-160 Q-200 30 -200 0Z" fill="#FFFFFF" {...ink()} />
      <path d="M-40 -10 L-120 -120 H-80 L40 -10Z M-150 -30 L-200 -110 H-170 L-110 -30Z" fill="#3E8FE0" {...ink(4)} />
      {[-120, -80, -40, 0, 40, 80, 120].map((wx) => <circle key={wx} cx={wx} cy={-10} r={9} fill="#BFE3F5" {...ink(2)} />)}
    </g>
    {/* # terminal window frame */}
    <path d="M-600 0 H1700 V600 H-600Z" fill="none" />
    {[-60, 380, 820].map((x) => <rect key={x} x={x} y={300} width={24} height={1200} fill="#3A3F4A" />)}
    <rect x={-600} y={1500} width={2400} height={900} fill="#E9E2D4" {...ink()} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-600 + i * 260} 1500 L${-700 + i * 260} 2400`} stroke="#D6CDBB" strokeWidth={5} />)}
    <Suitcase x={360} y={1590} s={0.75} col="#3E8FE0" />
    <Actor look="hero" pose={f >= tr ? POSES.cheer : POSES.wave} face="grin" x={200} y={FEET} s={0.95} f={f} seed={3} />
    {['BALI', 'PARIS', 'TOKYO'].map((p, i) => <Stamp key={p} x={640 + (i - 1) * 180} y={900 + (i % 2) * 120} text={p} k={popS(f, wh + i * 5)} r={(i - 1) * 10} size={44} col={[RED, '#3E8FE0', GREEN][i]} />)}
  </Cam>
}
// s10 b — "leave a job you hate": a grey office; you walk out of the door with your desk box, boss gapes; EXIT sign
const S10b: InkShot = ({ f }) => {
  const t0 = at('s10', 9), hate = at('s10', 13)
  const hx = keyed(f, [[t0, 340], [at('s11') - 20, 900]])
  return <Cam x={keyed(f, [[t0, 520], [at('s10', 14), 600]])} y={1170} z={1.0}>
    <rect x={-600} y={0} width={2400} height={1500} fill="#C8CDD3" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-600 + i * 330} y={0} width={10} height={1500} fill="#B7BCC2" />)}
    <rect x={-600} y={1500} width={2400} height={900} fill="#9AA0A8" {...ink()} />
    {/* # grey cubicles + flickering light */}
    {[-200, 220].map((cx) => <g key={cx}><rect x={cx - 200} y={1200} width={400} height={300} fill="#8A929C" {...ink()} /><rect x={cx - 120} y={1080} width={200} height={130} rx={8} fill="#2F3B46" {...ink(4)} /></g>)}
    <rect x={-100} y={300} width={600} height={40} rx={10} fill={f % 9 < 2 ? '#8A929C' : '#F2F1EC'} {...ink(3)} />
    <g transform="translate(-60 600)"><rect x={-170} y={-60} width={340} height={120} rx={8} fill="#FFFFFF" {...ink(4)} />{T(0, 18, 'MONDAY AGAIN', 40, '#6E7F91')}</g>
    {/* # exit door */}
    <rect x={860} y={980} width={300} height={520} fill="#FFFFFF" opacity={0.9} {...ink()} />
    <rect x={880} y={1000} width={260} height={480} fill="#FFF3B5" />
    <g transform="translate(1010 920)"><rect x={-80} y={-34} width={160} height={68} rx={8} fill={GREEN} {...ink(4)} />{T(0, 16, 'EXIT', 44, '#FFFFFF')}</g>
    <Actor look="buyer" pose={POSES.shock} face="shock" x={120} y={FEET} s={0.9} f={f} seed={4} />
    <Actor look="hero" pose={walkPose(f)} face="grin" x={hx} y={FEET} s={0.92} f={f} seed={3}
      held={(h) => <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.max(h.l[1], h.r[1]) - 30})`}><rect x={-80} y={-60} width={160} height={100} rx={6} fill="#C9935A" {...ink(4)} /><path d="M-40 -60 V-110 M10 -60 V-90" stroke="#5FBF6A" strokeWidth={10} /><rect x={20} y={-104} width={36} height={44} fill="#FFFFFF" {...ink(2)} /></g>} />
    <Label x={260} y={1000} text="THE JOB YOU HATE" k={popS(f, hate)} tx={-80} ty={1200} r={-4} />
  </Cam>
}
// s10 c — "or living the lifestyle that you want without having to worry about the bill": your sunny beach-house deck,
//         you in a hammock; a bill flies in on "without", you tap PAY on your phone without even getting up → PAID stamp
const S10c: InkShot = ({ f }) => {
  const t0 = at('s10', 14), bill = at('s10', 21), paid = at('s10', 27)
  const bx = keyed(f, [[bill, 1300], [bill + 18, 720]], ease3), by = keyed(f, [[bill, 700], [bill + 18, 1060]], ease3)
  return <Cam x={keyed(f, [[t0, 520], [paid, 560]])} y={1160} z={keyed(f, [[t0, 1.0], [paid, 1.06]])}>
    <rect x={-600} y={0} width={2400} height={1300} fill="#9FE0F5" />
    <Sun x={900} y={420} f={f} s={1.1} /><Cloud x={160} y={360} s={0.9} />
    <rect x={-600} y={1000} width={2400} height={300} fill="#46B7E0" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-600 + i * 300 + (f * 2) % 300} 1060 q40 -16 80 0`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} />)}
    <rect x={-600} y={1200} width={2400} height={300} fill="#F7E2A8" />
    {/* # deck */}
    <rect x={-600} y={1480} width={2400} height={900} fill="#C9935A" {...ink()} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-600 ${1540 + i * 60} H1800`} stroke="#B07D48" strokeWidth={5} />)}
    {/* # palms + hammock */}
    {[110, 930].map((px, i) => <g key={px} transform={`translate(${px} 1500)`}><path d={`M0 0 Q${i ? -20 : 20} -300 ${i ? -40 : 40} -620`} stroke="#8A5A3A" strokeWidth={26} fill="none" />{[-60, -20, 20, 60, 100].map((a) => <ellipse key={a} cx={i ? -40 : 40} cy={-620} rx={150} ry={34} fill="#4FAE5C" transform={`rotate(${a + Math.sin(f / 20) * 4} ${i ? -40 : 40} -620)`} {...ink(4)} />)}</g>)}
    <path d="M140 1180 Q520 1440 900 1180" stroke="#E5484D" strokeWidth={30} fill="none" />
    <Actor look="hero" pose={POSES.relax} face="cool" x={320} y={FEET + 40} s={0.9} f={f} seed={3}
      held={(h) => f >= bill + 14 ? <Handset x={h.r[0]} y={h.r[1] - 30} s={0.24} glow={0.6} /> : null} />
    <path d="M140 1180 Q520 1440 900 1180" stroke="#E5484D" strokeWidth={14} fill="none" opacity={0.7} />
    <g transform="translate(860 1440)"><path d="M-30 0 V-90 H30 V0" fill="none" stroke={INK} strokeWidth={6} /><path d="M-40 -90 Q0 -150 40 -90Z" fill="#FFE27A" {...ink(4)} /></g>
    {f >= bill && <g transform={`translate(${bx} ${by}) rotate(${(1 - clamp01((f - bill) / 18)) * 30})`}><rect x={-110} y={-70} width={220} height={140} rx={8} fill="#FFFFFF" {...ink()} />{T(0, -20, 'BILL', 40)}{T(0, 40, '$2,400', 44, RED)}</g>}
    <Stamp x={bx} y={by} text="PAID" k={popS(f, paid)} r={-12} size={70} col={GREEN} />
  </Cam>
}
// s11 — "That's what real wealth looks like.": sunset dock over the water, you sitting with your feet dangling, sparkle;
//       REAL WEALTH slams
const S11: InkShot = ({ f }) => {
  const rw = at('s11', 2)
  return <Cam x={540} y={keyed(f, [[at('s11'), 1200], [at('s12'), 1140]])} z={keyed(f, [[at('s11'), 0.94], [at('s12'), 1.0]])}>
    <defs><linearGradient id="lrSet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9F6B" /><stop offset="1" stopColor="#FFE2B0" /></linearGradient></defs>
    <rect x={-600} y={0} width={2400} height={1300} fill="url(#lrSet)" />
    <Sun x={700} y={1060} f={f} s={1.6} />
    <rect x={-600} y={1100} width={2400} height={1300} fill="#E8775A" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={560 + Math.sin(f / 12 + i) * 30 - (i * 10)} y={1130 + i * 34} width={280 - i * 22} height={10} rx={5} fill="#FFE2B0" opacity={0.6} />)}
    <rect x={-600} y={1470} width={1300} height={90} fill="#8A5A3A" {...ink()} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-600 + i * 150} 1470 v90`} stroke="#6B4329" strokeWidth={5} />)}
    {[-400, -100, 200, 500, 670].map((px) => <rect key={px} x={px} y={1560} width={34} height={90} fill="#6B4329" {...ink(3)} />)}{[-380, -80, 220, 520, 690].map((px, i) => <path key={i} d={`M${px - 40} ${1660 + Math.sin(f / 10 + i) * 4} q40 -14 80 0`} stroke="#FFE2B0" strokeWidth={5} fill="none" opacity={0.7} />)}
    <Actor look="hero" pose={POSES.relax} face="smile" x={420} y={1500} s={0.9} f={f} seed={3} />
    {[0, 1].map((i) => <path key={i} d={`M${180 + i * 90} ${600 + Math.sin(f / 8 + i) * 10} q20 -16 40 0 q20 -16 40 0`} stroke={INK} strokeWidth={5} fill="none" />)}
    <Slam x={540} y={880} text="REAL WEALTH" k={slamS(f, rw)} size={130} />
    <Sparkles x={540} y={880} f={f} at={rw} spread={300} n={7} />
  </Cam>
}
// s12 — "Not a designer logo. Not an expensive car. Not strangers thinking you've made it.": BACK ON YOUR STREET (same
//       set as the opening): the camera pans left→right and each one gets a red X on its "Not"
const S12: InkShot = ({ f }) => {
  const n1 = at('s12'), n2 = at('s12', 4), n3 = at('s12', 8)
  return <Cam x={keyed(f, [[n1, 560], [n2 - 6, 600], [n2 + 4, 760], [n3 - 6, 800], [n3 + 4, 1180]], ease3)} y={1160} z={0.98}>
    <Street f={f}>
      <SportsCar x={820} y={STREET_Y + 360} s={1.45} />
      {[[1000, 'fanA'], [1150, 'htGuestB'], [1290, 'pubA'], [1420, 'fanB']].map(([x, lk], i) => <Fan key={i} x={x as number} y={STREET_Y + 110} f={f} look={lk as string} seed={40 + i} snap={n3 + i * 4} flip />)}
    </Street>
    <g transform={`translate(560 1080) scale(${popS(f, n1 - 2)})`}><circle r={110} fill="#1F1F24" {...ink()} />{T(0, 40, 'M', 120, GOLD)}<circle r={92} fill="none" stroke={GOLD} strokeWidth={5} /></g>
    <RedX x={560} y={1080} s={120} p={(f - n1) / 8} />
    <RedX x={820} y={1760} s={230} p={(f - n2) / 8} />
    <RedX x={1210} y={1380} s={260} p={(f - n3) / 8} />
    <Label x={560} y={900} text="NOT A LOGO" k={popS(f, n1 + 4)} />
    <Label x={820} y={1520} text="NOT A CAR" k={popS(f, n2 + 4)} r={3} />
    <Label x={1210} y={1060} text="NOT STRANGERS" k={popS(f, n3 + 4)} r={-3} />
  </Cam>
}
// s13 — "The goal isn't to look like you have money.": bedroom mirror; the reflection still poses with sunglasses + gold
//       chain; you (real) take the sunglasses off and smile; the reflection's chain falls
const S13: InkShot = ({ f }) => {
  const off = at('s13', 4)
  return <Cam x={keyed(f, [[at('s13'), 760], [at('s14'), 700]])} y={1160} z={keyed(f, [[at('s13'), 1.02], [at('s14'), 1.08]])}>
    <Apartment f={f}>
      <g transform="translate(980 1500)"><rect x={-230} y={-1000} width={460} height={1000} rx={230} fill="#C9935A" {...ink()} /><rect x={-200} y={-970} width={400} height={950} rx={200} fill="#CFE8F2" />
        <path d="M-120 -800 L-40 -880 M-150 -700 L-20 -830" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} /></g>
      {/* # the reflection (posing, cool) inside the mirror */}
      <g opacity={0.92}><Actor look="hero" pose={f < off ? POSES.thumbs : POSES.idle} face={f < off ? 'cool' : 'smile'} x={980} y={1470} s={0.72} f={f} seed={5} flip /></g>
      <g transform="translate(980 1500)"><rect x={-200} y={-970} width={400} height={950} rx={200} fill="#FFFFFF" opacity={0.08} /></g>
      <Actor look="hero" pose={f >= off ? POSES.holdUp : POSES.idle} face={f >= off ? 'smile' : 'cool'} x={560} y={FEET} s={0.95} f={f} seed={5} lookDir={1}
        held={(h) => f >= off ? <g transform={`translate(${h.r[0]} ${h.r[1] - 10})`}><path d="M-44 0 h36 v16 h-36Z M8 0 h36 v16 h-36Z M-8 6 h16" fill="#1F1F24" stroke={INK} strokeWidth={4} /></g> : null} />
    </Apartment>
    <Label x={980} y={430} text="LOOKING RICH" k={popS(f, at('s13', 3))} tx={980} ty={620} />
    <Tag x={330} y={1000} text="NOT THE GOAL" k={popS(f, off + 6)} w={300} size={40} r={-6} />
  </Cam>
}
// s14 — "It's to have so much financial freedom that you don't need to prove it.": back on the street, you in the same
//       spot, now plain and relaxed on the bench with a coffee; the strangers walk past without looking; your phone
//       on the bench shows FREEDOM: ✓ ; you smile and sip
const S14: InkShot = ({ f }) => {
  const free = at('s14', 6), prove = at('s14', 12)
  return <Cam x={keyed(f, [[at('s14'), 360], [prove, 420]])} y={keyed(f, [[at('s14'), 1200], [prove, 1170]])} z={keyed(f, [[at('s14'), 0.96], [prove, 1.04]])}>
    <Street f={f}>
      {[[0, 'fanA', 40], [1, 'htGuestB', 41], [2, 'pubA', 42]].map(([i, lk, sd]) => { const x = 1300 - ((f - at('s14') + (i as number) * 40) * 5) % 1500
        return <Actor key={i as number} look={lk as string} pose={walkPose(f + (i as number) * 7)} face="neutral" x={x} y={STREET_Y + 40} s={0.78} f={f} seed={sd as number} flip /> })}
      <Bench x={420} y={STREET_Y + 100} />
      <Actor look="hero" pose={{ ...POSES.relax, sit: true }} face="smile" x={420} y={STREET_Y + 60} s={0.9} f={f} seed={6}
        held={(h) => <g transform={`translate(${h.r[0]} ${h.r[1] - 20})`}><rect x={-22} y={-50} width={44} height={60} rx={8} fill="#FFFFFF" {...ink(3)} /><rect x={-22} y={-30} width={44} height={18} fill="#8A5A3A" /></g>} />
    </Street>
    <g transform={`translate(700 ${STREET_Y - 120}) scale(${popS(f, free)})`}>
      <rect x={-130} y={-80} width={260} height={160} rx={18} fill="#FFFFFF" {...ink()} />
      {T(-104, -28, 'FINANCIAL', 24, '#6B6A64', 'start', 'Manrope')}{T(-104, 4, 'FREEDOM', 26, '#6B6A64', 'start', 'Manrope')}
      <circle cx={70} cy={-12} r={40} fill={GREEN} {...ink(3)} /><path d="M50 -12 L64 2 L92 -28" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {T(0, 60, 'NOTHING TO PROVE', 24, GREEN)}
    </g>
    <Sparkles x={420} y={1200} f={f} at={prove} spread={160} n={5} />
  </Cam>
}
// s15 a — "Stop funding the appearance of wealth.": close-up, your hands cut the gold LUXE credit card with scissors;
//         the two halves fall
const S15a: InkShot = ({ f }) => {
  const cut = at('s15', 1)
  const fall = clamp01((f - cut - 4) / 16)
  return <Cam x={540} y={1150} z={1.0} sx={shake(f, cut, 6).x}>
    <rect x={-600} y={0} width={2400} height={2400} fill="#3B3566" />
    <rect x={-600} y={1500} width={2400} height={900} fill={C.wood} {...ink()} />
    {/* # card halves */}
    {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * (fall * 160)} ${1020 + fall * fall * 520}) rotate(${d * fall * 40})`}>
      <clipPath id={`lrHalf${d}`}><rect x={d < 0 ? -260 : 0} y={-200} width={260} height={400} /></clipPath>
      <g clipPath={`url(#lrHalf${d})`}><rect x={-240} y={-150} width={480} height={300} rx={26} fill={GOLD} {...ink()} />
        <rect x={-190} y={-80} width={80} height={60} rx={10} fill="#E8D08A" {...ink(3)} />
        {T(-190, 70, '•••• 4821', 40, INK, 'start', 'Manrope')}{T(190, -90, 'LUXE', 52, INK, 'end')}</g>
    </g>)}
    {/* # scissors closing */}
    {(() => { const close = f >= cut ? 0 : 18
      return <g transform={`translate(${f >= cut ? 300 : 180} 1020) rotate(0)`}>
        <g transform={`rotate(${-close})`}><path d="M0 -6 L320 -46 L330 -10Z" fill="#C9CED6" {...ink(4)} /><circle cx={-70} cy={-46} r={44} fill="none" stroke={RED} strokeWidth={18} /></g>
        <g transform={`rotate(${close})`}><path d="M0 6 L320 46 L330 10Z" fill="#C9CED6" {...ink(4)} /><circle cx={-70} cy={46} r={44} fill="none" stroke={RED} strokeWidth={18} /></g>
        <circle r={10} fill={INK} /></g> })()}
    <Burst x={540} y={720} w={240} text="SNIP!" k={popS(f, cut)} size={56} />
    <Label x={540} y={1460} text="STOP FUNDING THE SHOW" k={popS(f, at('s15', 3))} />
  </Cam>
}
// s15 b — "Start building the real thing.": morning in your apartment: the INVEST jar fills coin by coin on the desk,
//         the sprout grows into a little money tree, the receipts are gone; you drop a coin in, grinning
const S15b: InkShot = ({ f }) => {
  const t0 = at('s15', 6)
  const g = clamp01((f - t0) / 70)
  return <Cam x={keyed(f, [[t0, 640], [at('s16'), 600]])} y={1160} z={keyed(f, [[t0, 1.0], [at('s16'), 1.06]])}>
    <rect x={-600} y={0} width={2400} height={1500} fill="#F3E2C7" />
    <rect x={560} y={480} width={480} height={440} rx={10} fill="#BFE6FF" {...ink()} /><Sun x={900} y={620} f={f} s={0.8} /><path d="M800 480 V920 M560 700 H1040" stroke={INK} strokeWidth={8} />
    <rect x={-600} y={1500} width={2400} height={900} fill="#B48A64" {...ink()} />
    <g transform="translate(700 1500)"><rect x={-360} y={-260} width={720} height={36} rx={10} fill={C.wood} {...ink()} /><path d="M-320 -224 V0 M320 -224 V0" stroke={INK} strokeWidth={14} /></g>
    <Jar x={760} y={1240} fill={0.1 + 0.85 * g} s={0.9} sprout={1} />
    {/* # money tree growing beside the jar */}
    <g transform={`translate(440 1240) scale(${0.3 + 0.7 * g})`}><path d="M0 0 Q-8 -120 0 -240" stroke="#8A5A3A" strokeWidth={18} fill="none" />
      {[[-70, -250, 80], [70, -270, 84], [0, -340, 100]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={['#5FBF6A', '#4FAE5C', '#6ACB74'][i]} {...ink(5)} />)}
      {[[-90, -260], [60, -300], [10, -380], [90, -230], [-30, -320]].map(([cx, cy], i) => g > i * 0.18 ? <Coin key={i} x={cx} y={cy} r={20} /> : null)}</g>
    <Actor look="hero" pose={POSES.point} face="grin" x={200} y={FEET} s={0.92} f={f} seed={7} lookDir={1} />
    {Array.from({ length: 5 }, (_, i) => { const t = ((f - t0 + i * 14) % 70) / 70; return f > t0 ? <Coin key={i} x={lerp(320, 760, t)} y={lerp(1000, 1060, t) - Math.sin(t * Math.PI) * 200} r={22} /> : null })}
    <Label x={760} y={880} text="THE REAL THING" k={popS(f, at('s15', 9))} tx={760} ty={980} col={GREEN} />
  </Cam>
}
// s16 — CTA (own scene): your street at sunset, everything calm; FOLLOW button tapped → FOLLOWING ✓, coins burst
const S16: InkShot = ({ f }) => {
  const t0 = at('s16'), tap = at('s16', 2)
  const tapped = f >= tap + 6
  return <Cam x={600} y={keyed(f, [[t0, 1180], [tap + 30, 1140]])} z={keyed(f, [[t0, 0.96], [tap + 30, 1.02]])}>
    <Street f={f} dusk={1}>
      <Bench x={420} y={STREET_Y + 100} />
      <Actor look="hero" pose={poseAt(f, [[t0, 'wave'], [at('s16', 1), 'point']])} face="grin" x={300} y={STREET_Y + 100} s={0.95} f={f} seed={8} />
    </Street>
    <Bunting x1={-100} x2={1300} y={640} f={f} />
    <g transform={`translate(760 960) scale(${popS(f, t0 + 2) * (f >= tap && f < tap + 6 ? 0.92 : 1)})`}>
      <rect x={-230} y={-80} width={460} height={160} rx={80} fill={tapped ? '#FFFFFF' : RED} {...ink()} />
      {T(0, 28, tapped ? 'FOLLOWING ✓' : 'FOLLOW', tapped ? 66 : 84, tapped ? INK : '#FFFFFF')}
    </g>
    {f >= tap - 8 && f < tap + 16 && <g transform={`translate(${840 + clamp01((tap - f) / 8) * 120} ${1050 + clamp01((tap - f) / 8) * 160})`}><ellipse rx={40} ry={56} fill={SKIN} {...ink(5)} /></g>}
    <Sparkles x={760} y={960} f={f} at={tap + 6} spread={240} n={8} />
    {tapped && Array.from({ length: 8 }, (_, i) => { const t = clamp01((f - tap - 6) / 22), a = (i / 8) * Math.PI * 2
      return <g key={i} opacity={1 - t}><Coin x={760 + Math.cos(a) * 320 * t} y={960 + Math.sin(a) * 220 * t - 60 * t} r={24} /></g> })}
  </Cam>
}

// ============================================================ HUD chip (screen space): SAVINGS drains through s2, stays at -$2,700
const hudVal = (f: number): number | null => {
  if (f < at('s1', 2) || f >= at('s10')) return null
  const steps: [number, number][] = [[at('s2', 2), 5500], [at('s2', 5), 1500], [at('s2', 8), 200], [at('s2', 11), -2700]]
  let v = 8000
  for (const [fr, x] of steps) if (f >= fr) v = x
  return v
}
const Hud: React.FC<{ f: number }> = ({ f }) => {
  const v = hudVal(f)
  if (v === null) return null
  const flip = [at('s2', 2), at('s2', 5), at('s2', 8), at('s2', 11)].some((fr) => f >= fr && f < fr + 8)
  const txt = `${v < 0 ? '-' : ''}$${Math.abs(v).toLocaleString('en-US')}`
  return <g transform={`translate(1040 480) scale(${flip ? 2.0 : 1.7})`}>
    <rect x={-200} y={-24} width={210} height={40} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    {T(-190, 4, 'SAVINGS', 16, '#6B6A64', 'start', 'Manrope')}
    {T(0, 6, txt, 22, v > 0 ? GREEN : RED, 'end', 'Manrope')}
  </g>
}
const withHud = (S: InkShot): InkShot => (p) => <g><S {...p} /><Hud f={p.f} /></g>

const SHOTS: [number, InkShot][] = ([
  [0, S1a], [at('s1', 7), S1b], [at('s2'), S2], [at('s3'), S3], [at('s4'), S4], [at('s5'), S5], [at('s6'), S6],
  [at('s7'), S7], [at('s8'), S8], [at('s9'), S9], [at('s10'), S10a], [at('s10', 9), S10b], [at('s10', 14), S10c],
  [at('s11'), S11], [at('s12'), S12], [at('s13'), S13], [at('s14'), S14], [at('s15'), S15a], [at('s15', 6), S15b], [at('s16'), S16],
] as [number, InkShot][]).map(([fr, S]) => [fr, withHud(S)])

type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [8, 'ding', 0.25], [at('s1', 1), 'pop', 0.3], [at('s1', 2), 'pop', 0.3],
  ...[0, 6, 11].map((d): Sfx => [at('s1', 4) + d, 'click', 0.35]), [at('s1', 4) + 2, 'softpop', 0.3],
  [at('s1', 9), 'softpop', 0.35], [at('s1', 12), 'crack', 0.4], [at('s1', 12) + 4, 'thud', 0.35],
  [at('s2'), 'swish', 0.3], ...[2, 5, 8, 11].map((k): Sfx => [at('s2', k), 'cash', 0.35]), ...[2, 5, 8, 11].map((k): Sfx => [at('s2', k) + 3, 'tick', 0.25]),
  [at('s2', 4), 'whoosh', 0.25], [at('s2', 7), 'whoosh', 0.25], [at('s2', 10), 'whoosh', 0.25],
  [at('s3'), 'swish', 0.3], ...[0, 2, 4, 6].map((d): Sfx => [at('s3', 2) + d * 2, 'click', 0.3]), [at('s3', 4), 'pop', 0.35], [at('s3', 7), 'chime', 0.4],
  [at('s4'), 'whoosh', 0.35], [at('s4', 2), 'flutter', 0.35], [at('s4', 3), 'thump', 0.35], [at('s4', 5), 'thump', 0.35], [at('s4', 6), 'impact', 0.4],
  [at('s5'), 'swish', 0.3], [at('s5', 1), 'pop', 0.35], [at('s5', 5), 'pop', 0.35], [at('s5', 8), 'impact', 0.5],
  [at('s6'), 'swish', 0.3], ...[3, 8, 12, 16].map((k): Sfx => [at('s6', k), 'click', 0.4]), ...[3, 8, 12, 16].map((k): Sfx => [at('s6', k) + 4, 'coin', 0.3]), [at('s6', 18), 'softpop', 0.3],
  [at('s7'), 'whoosh', 0.3], [at('s7') + 2, 'pop', 0.3], [at('s7', 2), 'pop', 0.35],
  [at('s8'), 'swish', 0.3], ...[0, 1, 2, 3, 4].map((i): Sfx => [at('s8', 3) + i * 6, 'thump', 0.25]), [at('s8', 12), 'flutter', 0.4], [at('s8', 12) + 4, 'thud', 0.35], [at('s8', 19), 'flutter', 0.4],
  [at('s9'), 'whoosh', 0.3], [at('s9', 3), 'pop', 0.35], [at('s9', 3) + 4, 'cash', 0.3], [at('s9', 10), 'pop', 0.35],
  [at('s10') - 2, 'riser', 0.35], [at('s10', 5), 'whoosh', 0.4], ...[0, 1, 2].map((i): Sfx => [at('s10', 6) + i * 5, 'thump', 0.35]),
  [at('s10', 9), 'swish', 0.3], [at('s10', 13), 'pop', 0.35],
  [at('s10', 14), 'swish', 0.3], [at('s10', 21), 'flutter', 0.35], [at('s10', 27), 'thud', 0.45], [at('s10', 27) + 2, 'ding', 0.4],
  [at('s11'), 'whoosh', 0.3], [at('s11', 2), 'impact', 0.45], [at('s11', 2) + 3, 'chime', 0.4],
  [at('s12'), 'swish', 0.3], ...[0, 4, 8].map((k): Sfx => [at('s12', k), 'crack', 0.4]),
  [at('s13'), 'whoosh', 0.3], [at('s13', 3), 'pop', 0.3], [at('s13', 4), 'swish', 0.35],
  [at('s14'), 'swish', 0.3], [at('s14', 6), 'ding', 0.4], [at('s14', 12), 'softpop', 0.3],
  [at('s15'), 'whoosh', 0.3], [at('s15', 1), 'crack', 0.5], [at('s15', 1) + 8, 'thud', 0.3],
  [at('s15', 6), 'swish', 0.3], ...Array.from({ length: 5 }, (_, i): Sfx => [at('s15', 6) + 10 + i * 14, 'coin', 0.25]),
  [at('s16'), 'whoosh', 0.35], [at('s16') + 2, 'pop', 0.45], [at('s16', 2), 'click', 0.5], [at('s16', 2) + 6, 'ding', 0.5], [at('s16', 2) + 8, 'cash', 0.4],
]

export const InkLookRich = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at('s10')],
})
void Pill; void SpeedLines; void NoSign; void Bill; void Envelope; void AppRow; void Confetti; void MoneyRain; void C
