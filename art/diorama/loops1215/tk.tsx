// ============================================================
// LOOP SHORT — "SAME $10,000. DIFFERENT CHOICE." (2026-12-15, YOU vs YOUR FRIEND)
// Both get $10,000. 10 years (examples: a typical used-car value curve; investing at 7% a year):
//   FRIEND (buyerHome, upstairs garage): buys a shiny car → it dulls, dents, rusts, smokes;
//          CAR NOW WORTH $10,000 → $3,000, and he pays repairs on top (TIRES / REPAIR tags, $2,600).
//   YOU    (heroHome, downstairs): plants it in an INDEX FUND money tree, waters it every year;
//          the 10 bundles stay on the tree and the growth falls off as new bundles → $19,672.
// Still: npx remotion still art/index.tsx TenKLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, lerp } from '../kit'
import { INK, LW } from '../pizzafilm/toon'
import { Cast, act, handOf, type Key } from '../story/kit'
import {
  sec, scr, at, W, Y_YOU, Y_FR, ZP, Building, Counter, CashPile, Bundle, Win, Rug, Plant, Shelf,
  Bubble, MoneyTag, LoopHud, EndCard, LoopFrame, money, type RoomCol,
} from './common'

// ------------------------------------------------------------ time: year 0 → 10
const Y0 = sec(1.2), YL = sec(1.1)                          // # 10 years in 11 s
const END = Y0 + 10 * YL
const FREEZE = END + 45
const yrOf = (f: number) => Math.max(0, Math.min(10, (f - Y0) / YL))
const yAt = (y: number) => Math.round(Y0 + y * YL)

// ------------------------------------------------------------ money
const CAR = [10000, 8000, 6900, 6000, 5200, 4600, 4100, 3700, 3400, 3200, 3000]   // # example value curve
const carWorth = (f: number) => { const t = yrOf(f), k = Math.min(9, Math.floor(t)); return Math.round(lerp(CAR[k], CAR[k + 1], t - k) / 10) * 10 }
const REPAIRS: [number, string, number][] = [[3.2, 'NEW TIRES −$600', 600], [6.1, 'REPAIR −$900', 900], [8.4, 'REPAIR −$1,100', 1100]]
const repaired = (f: number) => REPAIRS.reduce((s, [y, , v]) => s + (f >= yAt(y) ? v : 0), 0)
const invWorth = (f: number) => 10000 * 1.07 ** yrOf(f)

// ------------------------------------------------------------ rooms
const C: [RoomCol, RoomCol] = [
  { wall: '#6E7E96', wallS: '#56647A', wallD: '#647290', floor: '#2E3442', title: '#CFE0FF' },   // # friend: garage grey-blue
  { wall: '#4FA86A', wallS: '#3A8A52', wallD: '#469C60', floor: '#1E4A2A', title: '#C2FFB0' },   // # you: garden green
]
const FR_X = -1.55, CAR_X = 0.65, YOU_X = -1.15, TREE_X = 0.15, PILE_X = 1.5

// ------------------------------------------------------------ props
const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a), B = p(b)
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join('')
}
// # the friend's car, side view facing right; `age` 0…10 dulls the paint and adds dents, rust and smoke
const Car: React.FC<{ f: number; age: number }> = ({ f, age }) => {
  const g = scr([CAR_X, Y_FR, 0.5]), m = W.pxPerM(0.5)
  const dull = Math.min(1, age / 10)
  const body = mix('#E8473C', '#8E6A62', dull), bodyD = mix('#B8302A', '#6A4E48', dull)
  const sag = age > 9 ? 6 : 0
  const wheel = (wx: number, flat = false) => <g transform={`translate(${wx * m} ${-0.33 * m})`}>
    <ellipse cx={0} cy={flat ? 6 : 0} rx={0.33 * m} ry={flat ? 0.27 * m : 0.33 * m} fill="#2A2A34" stroke={INK} strokeWidth={LW} />
    <circle r={0.15 * m} fill={mix('#D8DEE8', '#8A8478', dull)} stroke={INK} strokeWidth={4} />
  </g>
  return <g transform={`translate(${g[0]} ${g[1]})`}>
    <ellipse cx={0} cy={4} rx={1.45 * m} ry={14} fill="#00000040" />
    <g transform={`translate(0 ${sag}) rotate(${age > 9 ? 1.2 : 0})`}>
      {/* # body + cabin */}
      <path d={`M${-1.35 * m} ${-0.32 * m} L${-1.35 * m} ${-0.7 * m} Q${-1.3 * m} ${-0.8 * m} ${-1.1 * m} ${-0.82 * m} L${-0.62 * m} ${-0.84 * m} L${-0.32 * m} ${-1.2 * m} L${0.45 * m} ${-1.2 * m} L${0.82 * m} ${-0.84 * m} L${1.25 * m} ${-0.78 * m} Q${1.4 * m} ${-0.72 * m} ${1.4 * m} ${-0.55 * m} L${1.4 * m} ${-0.32 * m} Z`}
        fill={body} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
      <path d={`M${-1.35 * m} ${-0.45 * m} L${1.4 * m} ${-0.45 * m} L${1.4 * m} ${-0.32 * m} L${-1.35 * m} ${-0.32 * m} Z`} fill={bodyD} />
      {/* # windows */}
      <path d={`M${-0.52 * m} ${-0.86 * m} L${-0.27 * m} ${-1.12 * m} L${0.02 * m} ${-1.12 * m} L${0.02 * m} ${-0.86 * m} Z`} fill={mix('#BFE6FF', '#9AA4A8', dull)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${0.1 * m} ${-0.86 * m} L${0.1 * m} ${-1.12 * m} L${0.4 * m} ${-1.12 * m} L${0.66 * m} ${-0.86 * m} Z`} fill={mix('#BFE6FF', '#9AA4A8', dull)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {dull < 0.25 && <path d={`M${-0.2 * m} ${-1.08 * m} L${-0.08 * m} ${-0.92 * m}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={1 - dull * 4} />}
      {/* # lights, handle */}
      <rect x={1.28 * m} y={-0.7 * m} width={0.12 * m} height={0.1 * m} rx={4} fill={age > 8 ? '#8A8478' : '#FFF4B0'} stroke={INK} strokeWidth={3} />
      <rect x={-1.35 * m} y={-0.68 * m} width={0.1 * m} height={0.1 * m} rx={3} fill="#FF6A5A" stroke={INK} strokeWidth={3} />
      <rect x={-0.05 * m} y={-0.74 * m} width={0.14 * m} height={0.04 * m} rx={3} fill={INK} />
      {/* # dent (year 5+) and rust (year 6+) */}
      {age >= 5 && <path d={`M${0.75 * m} ${-0.66 * m} q${0.12 * m} ${0.1 * m} ${0.26 * m} 0`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
      {age >= 6 && [[-1.0, -0.5, 0.07], [-0.5, -0.4, 0.05], [1.05, -0.42, 0.06], [-1.18, -0.62, 0.04]].slice(0, Math.floor(age - 5)).map(([x, y, r], i) =>
        <circle key={i} cx={x * m} cy={y * m} r={r * m} fill="#9A5A2E" stroke="#6A3A1E" strokeWidth={2} />)}
      {wheel(-0.85)}{wheel(0.85, age > 9)}
    </g>
    {/* # new-car sparkles (year 0–1) */}
    {age < 1.2 && [[-0.9, -1.3], [0.9, -1.25], [0.2, -1.45], [-0.3, -0.5]].map(([x, y], i) => { const s = (Math.sin(f * 0.5 + i * 1.7) + 1) / 2; return <path key={i}
      transform={`translate(${x * m} ${y * m}) scale(${0.5 + s * 0.7})`} d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4 Z" fill="#FFF4B0" stroke={INK} strokeWidth={2} opacity={1 - age / 1.2} /> })}
    {/* # smoke (year 9.3+) */}
    {age > 9.3 && [0, 1, 2, 3].map((i) => { const u = ((f * 0.03 + i / 4) % 1); return <circle key={i} cx={(1.15 + u * 0.3) * m} cy={(-0.9 - u * 0.9) * m} r={(0.1 + u * 0.18) * m} fill="#8A8494" opacity={0.6 * (1 - u)} stroke={INK} strokeWidth={2} /> })}
  </g>
}
// # garage dressing: roll-up door lines + a tool pegboard + a tyre stack
const Pegboard: React.FC = () => { const a = scr([-0.55, Y_FR - 1.95, 1.19]), b = scr([0.25, Y_FR - 1.4, 1.19]); return <g>
  <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={6} fill="#C8A878" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 6 }, (_, i) => Array.from({ length: 4 }, (_, j) => <circle key={i + '-' + j} cx={a[0] + 14 + i * (b[0] - a[0] - 28) / 5} cy={a[1] + 12 + j * (b[1] - a[1] - 24) / 3} r={2.5} fill="#8A6A4A" />))}
  <path d={`M${a[0] + 30} ${a[1] + 20} l0 50 M${a[0] + 22} ${a[1] + 20} l16 0`} stroke="#5A6478" strokeWidth={7} strokeLinecap="round" />
  <path d={`M${a[0] + 70} ${a[1] + 18} l0 60`} stroke="#E8473C" strokeWidth={8} strokeLinecap="round" /><circle cx={a[0] + 70} cy={a[1] + 22} r={9} fill="none" stroke="#5A6478" strokeWidth={5} />
  <path d={`M${a[0] + 112} ${a[1] + 24} l20 46 M${a[0] + 132} ${a[1] + 24} l-20 46`} stroke="#5A6478" strokeWidth={6} strokeLinecap="round" />
</g> }
const Tyres: React.FC = () => { const q = scr([-2.0, Y_FR, 0.95]); return <g>{[0, 1, 2].map((k) => <g key={k}>
  <ellipse cx={q[0]} cy={q[1] - 16 - k * 30} rx={44} ry={16} fill="#2A2A34" stroke={INK} strokeWidth={4} />
  <ellipse cx={q[0]} cy={q[1] - 18 - k * 30} rx={20} ry={6} fill="#4A4A54" />
</g>)}</g> }

// # the INDEX FUND money tree: 10 bundles hang on it (your $10,000), the growth drops into a pile
const Tree: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const b = scr([TREE_X, Y_YOU, 0.55]), m = W.pxPerM(0.55)
  const grow = 0.82 + 0.18 * (t / 10)
  const sway = Math.sin(f * 0.06) * 1.5
  const cy = -1.32 * m * grow
  const blobs: [number, number, number][] = [[0, 0, 0.42], [-0.34, 0.1, 0.3], [0.34, 0.1, 0.3], [-0.2, -0.26, 0.3], [0.22, -0.26, 0.3], [0, 0.22, 0.3]]
  const notes: [number, number][] = [[-0.36, 0.05], [-0.12, -0.3], [0.14, -0.32], [0.38, 0.02], [-0.22, 0.24], [0.02, 0.06], [0.24, 0.24], [-0.4, -0.16], [0.42, -0.18], [0.0, -0.08]]
  return <g transform={`translate(${b[0]} ${b[1]})`}>
    <ellipse cx={0} cy={0} rx={0.5 * m} ry={12} fill="#00000035" />
    <g transform={`rotate(${sway} 0 ${-0.4 * m})`}>
      <path d={`M${-0.07 * m} ${-0.42 * m} Q${-0.04 * m} ${cy * 0.5} ${-0.12 * m} ${cy + 0.1 * m} M${0.07 * m} ${-0.42 * m} Q${0.05 * m} ${cy * 0.5} ${0.14 * m} ${cy + 0.1 * m}`} stroke={INK} strokeWidth={LW} fill="none" />
      <path d={`M${-0.07 * m} ${-0.42 * m} Q${-0.04 * m} ${cy * 0.5} ${-0.12 * m} ${cy + 0.1 * m} L${0.14 * m} ${cy + 0.1 * m} Q${0.05 * m} ${cy * 0.5} ${0.07 * m} ${-0.42 * m} Z`} fill="#8A5A2E" stroke={INK} strokeWidth={4} />
      <g transform={`translate(0 ${cy}) scale(${grow})`}>
        {blobs.map(([x, y, r], i) => <circle key={i} cx={x * m} cy={y * m} r={r * m} fill={i % 2 ? '#4EB870' : '#5CC67C'} stroke={INK} strokeWidth={LW} />)}
        {blobs.map(([x, y, r], i) => <circle key={'h' + i} cx={x * m} cy={y * m} r={r * m - 3} fill={i % 2 ? '#4EB870' : '#5CC67C'} />)}
        {notes.map(([x, y], i) => <Bundle key={i} x={x * m} y={y * m + 14} s={0.74} r={((i * 37) % 30) - 15} />)}
      </g>
    </g>
    {/* # the pot */}
    <path d={`M${-0.36 * m} ${-0.45 * m} L${0.36 * m} ${-0.45 * m} L${0.28 * m} 0 L${-0.28 * m} 0 Z`} fill="#C8703A" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <rect x={-0.4 * m} y={-0.52 * m} width={0.8 * m} height={0.12 * m} rx={6} fill="#D8844A" stroke={INK} strokeWidth={4} />
    <text x={0} y={-0.2 * m} textAnchor="middle" fill="#FFF4E0" stroke={INK} strokeWidth={4} paintOrder="stroke" style={{ font: '900 19px "Inter"' }}>INDEX FUND</text>
  </g>
}
const Can: React.FC<{ x: number; y: number; s: number; pour: boolean; f: number }> = ({ x, y, s, pour, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${pour ? 28 : 0})`}>
    <path d="M-18 -10 L22 -10 L18 26 L-14 26 Z" fill="#5AB0E8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M22 0 L52 -18" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M22 0 L52 -18" stroke="#5AB0E8" strokeWidth={4} strokeLinecap="round" />
    <path d="M-14 -10 Q2 -30 18 -10" fill="none" stroke={INK} strokeWidth={4} />
    {pour && [0, 1, 2].map((i) => { const u = (f * 0.12 + i / 3) % 1; return <circle key={i} cx={56 + u * 14} cy={-14 + u * 46} r={4} fill="#9AD8FF" stroke={INK} strokeWidth={1.5} /> })}
  </g>
)

// ------------------------------------------------------------ acting
const YOU_KEYS: Key[] = (() => {
  const k: Key[] = [[0, 'idle', 'smiling']]
  for (let y = 0; y < 10; y++) { k.push([yAt(y + 0.2), 'offer', 'smiling']); k.push([yAt(y + 0.65), 'idle', 'smiling']) }
  k.push([END, 'celebrate', 'smiling'])
  return k
})()
const FR_KEYS: Key[] = [
  [0, 'celebrate', 'smiling'], [yAt(1.0), 'present', 'smiling'], [yAt(3.2) - 2, 'shock', 'shocked'], [yAt(3.6), 'armsCrossed', 'neutral'],
  [yAt(6.1) - 2, 'shock', 'worried'], [yAt(6.6), 'scratchHead', 'worried'], [yAt(8.4) - 2, 'facepalm', 'worried'], [yAt(9.3), 'shock', 'shocked'],
  [END, 'despair', 'worried'],
]

// ============================================================ the scene
const Scene: React.FC<{ f: number }> = ({ f }) => {
  const t = yrOf(f), yr = Math.floor(t)
  const pop = f >= Y0 ? 1 + 0.15 * (1 - span(f, yAt(yr), yAt(yr) + 8)) : 1
  const titleK = f < Y0 ? 1 : 0
  const endPop = f >= END && f < END + 12 ? 1.14 : 1
  const fAt = at(FR_X, Y_FR, ZP), fPose = act(f, FR_KEYS)
  const yAtP = at(YOU_X, Y_YOU, ZP), yPose = act(f, YOU_KEYS), yHand = handOf(yPose, yAtP)
  const pouring = f >= Y0 && f < END && ((f - Y0) % YL) / YL > 0.22 && ((f - Y0) % YL) / YL < 0.62
  const inv = invWorth(f), car = carWorth(f), rep = repaired(f)

  // # notes falling from the tree into the pile, one per $1,000 of growth
  const growthN = (inv - 10000) / 1000
  const fall = (() => { const part = growthN - Math.floor(growthN); if (f >= END || growthN <= 0 || part > 0.5) return null
    const a = scr([TREE_X + 0.4, Y_YOU - 1.2, 0.55]), b = scr([PILE_X, Y_YOU - 0.4, 0.3]), u = part / 0.5
    return <Bundle x={lerp(a[0], b[0], easeOut(u))} y={lerp(a[1], b[1], u * u) - Math.sin(u * Math.PI) * 40} s={0.8} r={u * 200} /> })()

  return (
    <Building cols={C} names={['FRIEND · BUYS A CAR', 'YOU · INVEST IT']}>
      <Counter y={Y_FR} label="CAR NOW WORTH" v={money(car)} col={car > 7000 ? '#FFFFFF' : '#FF8A9A'} sub={rep ? `+ REPAIRS PAID ${money(rep)}` : 'BRAND NEW!'} subCol={rep ? '#FFB0B8' : '#FFFFFF'} pop={endPop} />
      <Counter y={Y_YOU} label="INVESTED, NOW WORTH" v={money(inv)} col="#7CFF9E" sub="GROWING ~7% A YEAR" pop={endPop} />

      {/* ================= FRIEND floor: the garage */}
      <Pegboard />
      <Tyres />
      {(() => { const a = scr([-2.2, Y_FR, 0.2]), b = scr([2.2, Y_FR, 0.2]); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#F6C445" strokeWidth={5} strokeDasharray="30 22" opacity={0.6} /> })()}
      {(() => { const q = scr([CAR_X + 0.3, Y_FR, 0.75]); return t > 6 && <ellipse cx={q[0]} cy={q[1]} rx={60 + 10 * (t - 6)} ry={10} fill="#1A1A22" opacity={0.5} /> })()}
      <Car f={f} age={t} />
      <Cast who="buyerHome" pose={fPose} at={fAt} f={f} seed={2} />

      {/* ================= YOU floor: garden room, money tree */}
      <Win y={Y_YOU} x0={-2.08} w={0.45} sky="day" />
      <Shelf y={Y_YOU} x0={1.0} x1={1.9} h={-1.45} items={['globe', 'books']} />
      <Rug x={-0.2} y={Y_YOU} w={2.6} col="#C8A060" edge="#9A7440" />
      <Plant x={-1.85} y={Y_YOU} s={0.9} />
      <Tree f={f} t={t} />
      <CashPile x={scr([PILE_X, 0, 0.3])[0]} y={scr([PILE_X, Y_YOU, 0.3])[1]} n={Math.max(0, Math.floor(growthN - 0.5) + 1 - (growthN < 0.5 ? 1 : 0))} cols={3} s={0.95} />
      {fall}
      <Cast who="heroHome" pose={yPose} at={yAtP} f={f} seed={1} />
      {pouring && <Can x={yHand.x + 10} y={yHand.y - 6} s={yAtP.scale / 0.5} pour f={f} />}

      {/* ================= bubbles + tags */}
      {(() => { const q = scr([FR_X + 0.75, Y_FR - 1.85, 0.6]); return <>
        <Bubble f={f} a={Y0} b={yAt(1.2)} x={q[0]} y={q[1]} text="NEW CAR!" fs={38} />
        <Bubble f={f} a={yAt(9.3)} b={FREEZE} x={q[0] + 20} y={q[1]} text="ONLY $3K?!" fs={38} jig={2} />
      </> })()}
      {REPAIRS.map(([y, txt], i) => <MoneyTag key={i} f={f} a={yAt(y)} x={scr([CAR_X, 0, 0])[0]} y={scr([0, Y_FR - 1.45, 0.4])[1]} text={txt} fs={34} life={40} />)}
      {[1, 3, 5, 7].map((y) => <MoneyTag key={y} f={f} a={yAt(y)} x={scr([PILE_X - 0.2, 0, 0])[0]} y={scr([0, Y_YOU - 1.25, 0.4])[1]} text={`YEAR ${y}: ${money(10000 * 1.07 ** y)}`} good fs={30} life={36} />)}
      <MoneyTag f={f} a={END + 2} x={scr([PILE_X - 0.35, 0, 0])[0]} y={scr([0, Y_YOU - 1.3, 0.4])[1]} text="ALMOST DOUBLED" good fs={38} life={70} />

      {/* ================= header */}
      <LoopHud l1="SAME $10,000." l2="DIFFERENT CHOICE." titleK={titleK} yr={0} ny={0} pop={pop} sub="10 YEARS LATER…" pill={`YEAR ${Math.min(10, yr)}`} />
    </Building>
  )
}

export const TenKLoop: React.FC = () => {
  const f = useCurrentFrame()
  return <LoopFrame f={f} freeze={FREEZE} Scene={Scene}
    card={<EndCard f={f} l1="His $10,000 car" l1b="is now worth $3,000." l2="Your $10,000 grew" l3="to $19,672." note="Example: typical car value drop; investing at 7% a year." />} />
}
