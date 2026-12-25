// ============================================================
// HERO EXPLAINS: "10 Money Habits That Keep You Broke" (2026-12-19, job 20261219-1605_10-money-habits-that-keep-you-broke).
// Owner-written script (used verbatim). This file = the HOOK (s1–s2), drawn fresh for this video.
// Running visual idea: TEN numbered iron weights chained to your ankle (one per habit). Each habit later
// "unlocks" its own weight; the hook plants weight #10 as the biggest one (the open loop paid off at habit ten).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, Wallpaper, Planks, Frame, LightPool, Rays, HERO_S, type At } from '../story/kit'
import { HallSet, HallFront, BrokeRoom, WealthRoom } from './sets'

const P = (x: number, y: number, s = HERO_S): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
// # a springy landing (overshoots a little, then settles)
const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }

// # palette for this video: warm night amber room, iron grey weights, champagne wealth light
const INK = '#22160E', IRON = '#4A4E58', IRON_D = '#2E3138', IRON_L = '#767C88', GOLD = '#F2C14E', GOLD_D = '#C8902A', CREAM = '#FFF4DC'

// ------------------------------------------------------------ props (drawn for this video)
// # a kettlebell-style iron weight with its number cast on the front; `glow` lights it gold (weight #10)
export const Weight: React.FC<{ x: number; y: number; s?: number; n: number; glow?: number; o?: number }> = ({ x, y, s = 1, n, glow = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle cx={0} cy={-60} r={120} fill={GOLD} opacity={0.35 * glow} />}
    <ellipse cx={0} cy={4} rx={70} ry={14} fill="#000" opacity={0.28} />
    {/* handle loop */}
    <path d="M-38 -96 C-38 -150 38 -150 38 -96" fill="none" stroke={IRON_D} strokeWidth={22} strokeLinecap="round" />
    <path d="M-38 -96 C-38 -150 38 -150 38 -96" fill="none" stroke={IRON_L} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
    {/* body */}
    <path d="M-62 0 C-74 -40 -66 -96 0 -104 C66 -96 74 -40 62 0 Z" fill={glow > 0.5 ? GOLD_D : IRON} stroke={INK} strokeWidth={6} />
    <path d="M-44 -20 C-52 -50 -44 -84 -10 -92" fill="none" stroke={glow > 0.5 ? '#FFE39A' : IRON_L} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    {n > 0 && <text x={4} y={-30} textAnchor="middle" fill={glow > 0.5 ? INK : CREAM} style={{ fontFamily: 'Bebas Neue', fontSize: 64 }}>{n}</text>}
  </g>
)

// # a chain drawn as a sagging catenary of links between two points
export const Chain: React.FC<{ x0: number; y0: number; x1: number; y1: number; sag?: number; o?: number; taut?: number }> = ({ x0, y0, x1, y1, sag = 40, o = 1, taut = 0 }) => {
  const n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 26))
  const links: React.ReactNode[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag * (1 - taut)
    const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI
    links.push(<ellipse key={i} cx={x} cy={y} rx={15} ry={i % 2 ? 6 : 10} transform={`rotate(${ang} ${x} ${y})`} fill="none" stroke={i % 2 ? IRON_L : IRON_D} strokeWidth={6} />)
  }
  return <g opacity={o}>{links}</g>
}

// # an iron ankle cuff (the chains end here)
export const Shackle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-16} width={68} height={32} rx={10} fill={IRON} stroke={INK} strokeWidth={5} />
    <rect x={-26} y={-10} width={52} height={8} rx={4} fill={IRON_L} opacity={0.6} />
    <circle cx={-34} cy={0} r={9} fill={IRON_D} stroke={INK} strokeWidth={3} />
  </g>
)

// # an open wallet held out (empty): tips and shakes; `open` 0..1
export const EmptyWallet: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x={-70} y={-48} width={140} height={96} rx={14} fill="#7A4A2A" stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-40} width={124} height={34} rx={8} fill="#3A2214" />
    <path d="M-70 -6 L70 -6" stroke="#A8693C" strokeWidth={5} />
    <circle cx={44} cy={18} r={8} fill={GOLD} stroke={INK} strokeWidth={3} />
  </g>
)

// # a moth (empty wallet joke) fluttering up and away, t 0..1
const Moth: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  if (t <= 0 || t >= 1) return null
  const flap = Math.sin(t * 60) * 0.6
  return <g transform={`translate(${x + t * 160} ${y - t * 260 + Math.sin(t * 14) * 18})`} opacity={1 - clamp01((t - 0.75) * 4)}>
    <ellipse cx={-14} cy={0} rx={18} ry={12 * (1 - Math.abs(flap) * 0.5)} fill="#D8CBB0" stroke={INK} strokeWidth={3} />
    <ellipse cx={14} cy={0} rx={18} ry={12 * (1 - Math.abs(flap) * 0.5)} fill="#D8CBB0" stroke={INK} strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={4} ry={12} fill="#6A5A40" />
  </g>
}

// # the glowing doorway at the end of the hall: WEALTH, warm light spilling out
const WealthDoor: React.FC<{ x: number; y: number; o?: number; pulse?: number }> = ({ x, y, o = 1, pulse = 0 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-120} y={-420} width={240} height={420} rx={10} fill="#3A2416" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={-400} width={200} height={400} fill={CREAM} />
    <rect x={-100} y={-400} width={200} height={400} fill={GOLD} opacity={0.35 + 0.15 * pulse} />
    {/* door leaf swung open */}
    <path d="M-100 -400 L-150 -380 L-150 20 L-100 0 Z" fill="#8A5A34" stroke={INK} strokeWidth={6} />
    <circle cx={-138} cy={-190} r={7} fill={GOLD} />
    {/* sign above the door */}
    <rect x={-110} y={-500} width={220} height={66} rx={14} fill={GOLD} stroke={INK} strokeWidth={6} />
    <text x={0} y={-452} textAnchor="middle" fill={INK} style={{ fontFamily: 'Bebas Neue', fontSize: 52 }}>WEALTH</text>
  </g>
)

// # one stack of gold coins (stairs on the "build wealth" side)
const CoinStack: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(0 ${-i * 22})`}>
        <rect x={-60} y={-22} width={120} height={22} fill={GOLD_D} stroke={INK} strokeWidth={4} />
        <ellipse cx={0} cy={-22} rx={60} ry={12} fill={GOLD} stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
)

// # a small sprouting money tree (grows with g 0..1)
const MoneyTree: React.FC<{ x: number; y: number; g: number }> = ({ x, y, g }) => (
  <g transform={`translate(${x} ${y}) scale(${0.2 + 0.8 * g})`}>
    <path d="M-6 0 C-4 -60 -10 -120 0 -170 L10 -170 C8 -120 14 -60 12 0 Z" fill="#7A4A2A" stroke={INK} strokeWidth={5} />
    {[[-60, -190], [50, -200], [-10, -250], [-80, -250], [60, -260]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={58} fill={i % 2 ? '#4FA86A' : '#3D9058'} stroke={INK} strokeWidth={5} />
    ))}
    {[[-40, -210], [30, -240], [-70, -260], [70, -220]].map(([cx, cy], i) => (
      <g key={i}><circle cx={cx} cy={cy} r={16} fill={GOLD} stroke={INK} strokeWidth={3} /><text x={cx} y={cy + 7} textAnchor="middle" fill={INK} style={{ fontFamily: 'Bebas Neue', fontSize: 22 }}>$</text></g>
    ))}
  </g>
)

// # a short attached label (allowed: 1–3 words next to what it names)
const Label: React.FC<{ x: number; y: number; text: string; bg: string; ink?: string; o?: number; s?: number }> = ({ x, y, text, bg, ink = INK, o = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-text.length * 15 - 24} y={-40} width={text.length * 30 + 48} height={72} rx={18} fill={bg} stroke={INK} strokeWidth={6} />
    <text y={18} textAnchor="middle" fill={ink} style={{ fontFamily: 'Bebas Neue', fontSize: 56 }}>{text}</text>
  </g>
)

// ------------------------------------------------------------ the hall set (scene A)
const Hall: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* back wall: deep amber night, diamond wallpaper, two framed pictures, a wall lamp */}
    <rect x={0} y={0} width={1080} height={1440} fill="#5A3424" />
    <Wallpaper h={1150} c="#FFD9A8" o={0.1} kind="diamond" />
    <rect x={0} y={1100} width={1080} height={50} fill="#3A2016" />
    <rect x={0} y={1150} width={1080} height={290} fill="#4A2A1C" />
    <Frame x={170} y={420} w={170} h={210} c="#B87A3A" art="#E8B06A" />
    <Frame x={400} y={380} w={130} h={160} c="#B87A3A" art="#9AC4B8" />
    <g>
      <rect x={300} y={700} width={26} height={60} rx={6} fill="#C8902A" stroke={INK} strokeWidth={4} />
      <path d="M270 700 L356 700 L340 640 L286 640 Z" fill="#FFE2A8" stroke={INK} strokeWidth={4} />
      <circle cx={313} cy={680} r={70 + Math.sin(7 / 9) * 3} fill="#FFE2A8" opacity={0.18} />
    </g>
    {/* floor planks + a runner rug toward the door */}
    <Planks y={1300} a="#8A4E2C" b="#74401F" />
    <path d="M330 1440 L560 1300 L1000 1300 L1080 1440 Z" fill="#9A2E2A" opacity={0.85} />
    <path d="M360 1430 L572 1310 L990 1310" fill="none" stroke="#E8B06A" strokeWidth={5} opacity={0.6} />
  </g>
)

// ------------------------------------------------------------ the split set (scene B): stay broke | build wealth
const Split: React.FC<{ f: number; k: number; climb: number; tree: number; left: number; right: number; stairs: number }> = ({ f, k, climb, tree, left, right, stairs }) => {
  // # the divider slides in from the right edge to the middle (k 0..1)
  const mid = lerp(1080, 540, easeInOut(k))
  // # you climb three coin stacks: floor → top of stack 1 → 2 → 3 (feet land exactly on each stack top)
  const path = [[650, 1400], [690, 1350], [780, 1284], [870, 1218]]
  const seg = Math.min(2, Math.floor(climb * 3)), u = easeInOut(climb * 3 - seg)
  const hx = lerp(path[seg][0], path[seg + 1][0], climb >= 1 ? 1 : u), hy = lerp(path[seg][1], path[seg + 1][1], climb >= 1 ? 1 : u) - Math.sin(u * Math.PI) * 26
  const steps = [0, 1, 2].map((i) => ({ x: 690 + i * 90, y: 1400, n: 3 + i * 4 }))
  return <g>
    {/* LEFT: the damp rundown room (sets.tsx) */}
    <g>
      <BrokeRoom f={f} w={mid} />
      <Label x={250} y={140} text="STAY BROKE" bg="#7FA0C8" o={left} s={0.9} />
    </g>
    {/* RIGHT: warm sunrise room, rays, coin-stack stairs up to a money tree */}
    <g clipPath="url(#hb-right)">
      <defs><clipPath id="hb-right"><rect x={mid} y={0} width={1080 - mid + 1} height={1920} /></clipPath></defs>
      <WealthRoom f={f} />
      {steps.map((s2, i) => <CoinStack key={i} x={s2.x} y={s2.y} n={s2.n} s={0.75} o={pop(f, stairs + i * 5, 8)} />)}
      <MoneyTree x={1000} y={1300} g={0.3 + 0.25 * tree} />
      <Label x={800} y={140} text="BUILD WEALTH" bg={GOLD} o={pop(f, right, 10)} s={0.9} />
    </g>
    {/* divider */}
    <rect x={mid - 7} y={0} width={14} height={1440} fill={INK} />
    {/* the climbing you, on the right */}
    <g opacity={pop(f, right, 8)}>
      <Cast who="hero" pose={act(f, [[right, 'walkA', 'smiling', 'walkB', 10]])} at={P(hx, hy, 1.15)} f={f} />
    </g>
  </g>
}

// ============================================================ HOOK piece (s1 + s2)
const HbHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), stuck = c('s1:stuck'), broke = c('s1:broke')
  const last = c('s2:last'), num = c('s2:number'), biggest = c('s2:biggest'), between = c('s2:between')
  const stay = c('s2:stay'), broke2 = c('s2:broke'), build = c('s2:build'), wealth = c('s2:wealth')
  const split = f >= between
  // # scene A: you lunge toward the WEALTH door but ten iron weights chained to your ankle hold you back
  const heroA = P(520, 1400, 1.5)
  const strain = Math.sin((f - s1) / 3) * 10 * (f < broke ? 1 : 0.4)
  const poseA = act(f, [[s1, 'pull', 'worried'], [stuck, 'pull', 'angry'], [broke, 'emptyPockets', 'shocked'], [last, 'pointDown', 'thinking'], [biggest, 'despair', 'shocked']])
  const ankle = { x: heroA.x - 30 + strain * 0.5, y: heroA.y - 30 }
  // # ten weights in a heap on the left; they slam down one after another from frame 0 (ten in ~1.4 s), #10 last + biggest
  // # nine weights in a heap at the back-left; #10 (the biggest) sits apart in front, nothing covers it
  const heap = [[60, 1250], [150, 1250], [240, 1260], [105, 1150], [195, 1155], [150, 1055], [60, 1350], [250, 1360], [330, 1270]]
  const drop = (i: number) => s1 + i * 4
  const big10 = spring(f, num - 2, 16) * (1 + 0.3 * pop(f, biggest - 4, 10))
  return <Shot cam={still()}>
    {!split && <g>
      <HallSet f={f} pulse={0.5 + 0.5 * Math.sin(7 / 6)} />
      {/* chains from each weight to your ankle, pulled taut while you strain */}
      {heap.map(([x, y], i) => <Chain key={`c${i}`} x0={x + 30} y0={y - 120} x1={ankle.x} y1={ankle.y} sag={30 + i * 4} taut={f < broke ? 0.6 : 0.2} o={pop(f, drop(i), 4)} />)}
      <Chain x0={190} y0={1330} x1={ankle.x} y1={ankle.y} sag={20} taut={0.5} o={pop(f, num - 2, 6)} />
      {heap.map(([x, y], i) => {
        const t = clamp01((f - drop(i)) / 6)
        return <Weight key={`w${i}`} n={i + 1} x={x} y={lerp(y - 500, y, t * t)} s={0.82} o={t > 0 ? 1 : 0} />
      })}
      {/* weight #10: the biggest, lands on "number", swells + glows gold on "biggest" */}
      <Weight n={10} x={190} y={1440} s={1.15 * big10} glow={pop(f, biggest - 4, 10)} o={pop(f, num - 2, 4)} />
      <Cast who="hero" pose={poseA} at={{ ...heroA, x: heroA.x + strain }} f={f} />
      <Shackle x={ankle.x} y={ankle.y} s={0.9} />
      <HallFront f={f} />
      {/* on "broke": you pull out your wallet, it's empty, a moth flies out */}
      {f >= broke && f < last && <EmptyWallet x={heroA.x + 150} y={1020} s={1.1} tilt={-14 + Math.sin(7 / 2) * 4} />}
      <Moth x={heroA.x + 150} y={990} t={clamp01((f - broke - 2) / 40)} />
    </g>}
    {split && <g>
      <Split f={f} k={pop(f, between, 12)} climb={easeInOut(clamp01((f - build) / 30))} tree={pop(f, wealth, 18)} left={pop(f, stay, 8)} right={build} stairs={between + 6} />
      {/* LEFT: you, still chained, slumped beside your heap of weights */}
      <Chain x0={130} y0={1330} x1={300} y1={1372} sag={20} />
      <Shackle x={300} y={1372} s={0.8} />
      {[[70, 1420], [180, 1430], [110, 1330]].map(([x, y], i) => <Weight key={i} n={[3, 7, 10][i]} x={x} y={y} s={0.75} glow={i === 2 ? 0.3 : 0} />)}
      <Cast who="hero" pose={act(f, [[between, 'slump', 'worried'], [broke2, 'despair', 'worried']])} at={P(360, 1400, 1.15)} f={f} />
    </g>}
    <Grade id="hb-g" tint={split ? '#FFD38A' : '#FF9A5A'} tintO={0.05} vig={0.3} />
  </Shot>
}

export const HABITS1219 = [
  makePiece('hb-hook', "Hero Explains (10 habits): night hallway, you strain toward a glowing WEALTH doorway but ten numbered iron weights slam down chained to your ankle; on 'broke' your wallet is empty and a moth flies out; on 'last number' weight #10 lands, the biggest, and glows gold; on 'between' the frame splits: STAY BROKE (cold rainy room, you slumped and chained) vs BUILD WEALTH (sunrise, you climb coin-stack stairs to a money tree)",
    { canvas: 'tall', mood: 'light', Component: HbHook,
      beats: [...beat('s1', ['', 'stuck', 'broke']), ...beat('s2', ['last', 'number', 'biggest', 'between', 'stay', 'broke', 'build', 'wealth'])],
      scenes: [
        S('s1', 'chained in the hallway', ['hallway', 'wallpaper', 'framed pictures', 'wall lamp', 'rug', 'wealth doorway', 'ten iron weights', 'chains', 'empty wallet', 'moth']),
        S('s2:between', 'stay broke vs build wealth', ['rainy window room', 'bare bulb', 'sunrise room', 'sun rays', 'coin-stack stairs', 'money tree', 'weights', 'chain']),
      ],
      sfx: [] }),
]
