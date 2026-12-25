// ============================================================
// "Is the 9-to-5 Keeping You Poor?" — set dressing for this video (fresh, rule r83). Owner 2026-12-22: "fully details
// dense, rich and polished scenes, no pile ups". Every shot gets a layered set from these: furniture, shelves of
// small things, lights, plants, street furniture, and something alive (birds, a cat, steam, swaying lamps). All motion
// is cue-relative (f - at), never on the raw frame. One of each thing, spaced out: never heaps.
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { INK, TEAL, TEAL_D, TEAL_L, AMB, AMB_D, AMB_L, COR, COR_D, COR_L, PLUM, PLUM_D, PLUM_L, MINT, MINT_D, MINT_L, CREAM, CREAM_D, STEEL, STEEL_D, WOOD, WOOD_D, NAVY, Block, Shadow } from './kit'

const sw = 4
const pal = [COR, TEAL, AMB, PLUM, MINT, COR_L, TEAL_L, PLUM_L]

// ------------------------------------------------------------ outdoors
// # a flock of birds gliding across the sky from the cue
export const Birds: React.FC<{ f: number; at: number; y: number; n?: number; dir?: 1 | -1; speed?: number }> = ({ f, at, y, n = 3, dir = 1, speed = 9 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const t = f - at; const x = dir > 0 ? -60 + t * speed + i * 70 : 1140 - t * speed - i * 70; const flap = Math.sin(t * 0.5 + i) * 10
    return <path key={i} d={`M${x - 22} ${y + i * 26 + flap} Q${x - 10} ${y + i * 26 - 12} ${x} ${y + i * 26} Q${x + 10} ${y + i * 26 - 12} ${x + 22} ${y + i * 26 + flap}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /> })}</g>
)
// # picket fence
export const Fence: React.FC<{ x: number; y: number; w: number; s?: number; c?: string }> = ({ x, y, w, s = 1, c = CREAM }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={-60} width={w} height={14} fill={c} stroke={INK} strokeWidth={sw} /><rect x={0} y={-24} width={w} height={14} fill={c} stroke={INK} strokeWidth={sw} />
    {Array.from({ length: Math.floor(w / 36) }, (_, i) => <path key={i} d={`M${i * 36 + 4} 0 V-82 l11 -14 l11 14 V0Z`} fill={c} stroke={INK} strokeWidth={sw} />)}
  </g>
)
// # a tuft of grass with little flowers
export const Flowers: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-30, -12, 6, 24, 40].map((gx, i) => <path key={i} d={`M${gx} 0 q${(i % 2 ? 8 : -8)} -30 ${(i % 2 ? 4 : -4)} -52`} stroke={MINT_D} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    {[[-26, -54], [10, -66], [38, -50]].map(([fx, fy], i) => <g key={i} transform={`translate(${fx} ${fy})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-9} rx={6} ry={9} fill={pal[(i + seed) % 5] === MINT ? CREAM : pal[(i + seed) % 5]} stroke={INK} strokeWidth={2} transform={`rotate(${r})`} />)}<circle r={5} fill={AMB} /></g>)}
  </g>
)
// # windmill turning from the cue
export const Windmill: React.FC<{ x: number; y: number; s?: number; f: number; at: number }> = ({ x, y, s = 1, f, at }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 0 L-16 -170 L16 -170 L30 0Z" fill={CREAM} stroke={INK} strokeWidth={sw} />
    <g transform={`translate(0 -170) rotate(${(f - at) * 3})`}>{[0, 90, 180, 270].map((r) => <path key={r} d="M0 0 L-12 -100 L12 -100Z" fill={COR_L} stroke={INK} strokeWidth={3} transform={`rotate(${r})`} />)}<circle r={9} fill={INK} /></g>
  </g>
)
// # mailbox on a post
export const Mailbox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-8} y={-110} width={16} height={110} fill={WOOD_D} stroke={INK} strokeWidth={sw} />
    <path d="M-50 -110 V-160 Q-50 -190 0 -190 Q50 -190 50 -160 V-110Z" fill={TEAL} stroke={INK} strokeWidth={sw} /><rect x={50} y={-180} width={8} height={40} fill={COR} stroke={INK} strokeWidth={3} /><rect x={58} y={-180} width={26} height={16} fill={COR} stroke={INK} strokeWidth={3} /></g>
)
// # butterfly fluttering along from the cue
export const Butterfly: React.FC<{ f: number; at: number; x: number; y: number; c?: string }> = ({ f, at, x, y, c = PLUM_L }) => {
  const t = f - at, bx = x + t * 3, by = y + Math.sin(t * 0.15) * 30, w = Math.abs(Math.sin(t * 0.8))
  return <g transform={`translate(${bx} ${by})`}><ellipse cx={-10} cy={0} rx={14 * w + 3} ry={12} fill={c} stroke={INK} strokeWidth={2} /><ellipse cx={10} cy={0} rx={14 * w + 3} ry={12} fill={c} stroke={INK} strokeWidth={2} /><rect x={-2} y={-10} width={4} height={20} fill={INK} /></g>
}

// ------------------------------------------------------------ interiors
// # wall shelf with a row of small objects (cups / books / jars), each one different
export const Shelf: React.FC<{ x: number; y: number; w: number; kind: 'cups' | 'books' | 'jars' | 'mixed' }> = ({ x, y, w, kind }) => {
  const n = Math.floor(w / 70)
  return <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }, (_, i) => { const ix = 30 + i * (w - 40) / n, c = pal[(i * 3) % pal.length]
      const k = kind === 'mixed' ? (['books', 'cups', 'jars'] as const)[i % 3] : kind
      if (k === 'books') return <g key={i}>{[0, 1, 2].map((b) => <rect key={b} x={ix + b * 16} y={-70 + ((i + b) % 3) * 8} width={14} height={70 - ((i + b) % 3) * 8} rx={3} fill={pal[(i + b * 2) % pal.length]} stroke={INK} strokeWidth={3} />)}</g>
      if (k === 'cups') return <g key={i} transform={`translate(${ix + 22} 0)`}><path d="M-20 -46 H20 L16 0 H-16Z" fill={c} stroke={INK} strokeWidth={3} /><path d="M20 -36 q14 0 14 12 q0 12 -16 12" stroke={INK} strokeWidth={4} fill="none" /></g>
      return <g key={i} transform={`translate(${ix + 22} 0)`}><rect x={-20} y={-60} width={40} height={60} rx={8} fill={TEAL_L} fillOpacity={0.7} stroke={INK} strokeWidth={3} /><rect x={-20} y={-28} width={40} height={28} rx={6} fill={c} /><rect x={-22} y={-70} width={44} height={12} rx={4} fill={WOOD} stroke={INK} strokeWidth={3} /></g>
    })}
    <Block x={0} y={0} w={w} h={20} c={WOOD} r={6} sw={4} />
  </g>
}
// # hanging lamp swinging gently from the cue
export const HangLamp: React.FC<{ x: number; len: number; c?: string; f: number; at: number }> = ({ x, len, c = AMB, f, at }) => {
  const r = Math.sin((f - at) * 0.08) * 3
  return <g transform={`rotate(${r} ${x} 0)`}><line x1={x} y1={0} x2={x} y2={len} stroke={INK} strokeWidth={4} />
    <path d={`M${x - 56} ${len + 54} Q${x} ${len - 30} ${x + 56} ${len + 54}Z`} fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={x} cy={len + 70} rx={120} ry={40} fill={AMB_L} opacity={0.35} /></g>
}
// # bunting across the top of a room
export const Bunting: React.FC<{ y: number; c?: string[] }> = ({ y, c = [COR, AMB, TEAL, PLUM] }) => (
  <g><path d={`M0 ${y} Q540 ${y + 90} 1080 ${y}`} stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 13 }, (_, i) => { const x = 20 + i * 82, yy = y + Math.sin((x / 1080) * Math.PI) * 45; return <path key={i} d={`M${x - 24} ${yy} L${x + 24} ${yy} L${x} ${yy + 46}Z`} fill={c[i % c.length]} stroke={INK} strokeWidth={3} /> })}</g>
)
// # espresso machine with a steam puff from the cue
export const Espresso: React.FC<{ x: number; y: number; f: number; at: number }> = ({ x, y, f, at }) => {
  const t = ((f - at) % 30) / 30
  return <g transform={`translate(${x} ${y})`}>
    <Block x={-90} y={-170} w={180} h={170} c={STEEL} r={14} />
    <rect x={-70} y={-150} width={140} height={44} rx={8} fill={NAVY} stroke={INK} strokeWidth={3} /><circle cx={-40} cy={-128} r={8} fill={MINT} /><circle cx={-14} cy={-128} r={8} fill={COR} />
    <rect x={-20} y={-100} width={40} height={30} rx={4} fill={STEEL_D} stroke={INK} strokeWidth={3} /><rect x={-22} y={-44} width={44} height={40} rx={6} fill={CREAM} stroke={INK} strokeWidth={3} />
    <circle cx={60} cy={-200 - t * 60} r={14 + t * 14} fill="#FFFFFF" opacity={0.7 * (1 - t)} />
  </g>
}
// # glass pastry case with three different treats
export const PastryCase: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-120} width={300} height={120} rx={14} fill={TEAL_L} fillOpacity={0.5} stroke={INK} strokeWidth={5} />
    <path d="M-120 -40 q30 -50 60 0Z" fill={AMB} stroke={INK} strokeWidth={3} /><circle cx={10} cy={-36} r={24} fill={COR_L} stroke={INK} strokeWidth={3} /><circle cx={10} cy={-36} r={9} fill={CREAM} /><rect x={60} y={-62} width={60} height={40} rx={6} fill={PLUM_L} stroke={INK} strokeWidth={3} /><rect x={60} y={-62} width={60} height={12} fill={CREAM} />
    <path d="M-130 -110 H130" stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={6} strokeLinecap="round" />
  </g>
)
// # picture-only chalk menu board (cup + croissant + heart drawn in chalk)
export const ChalkBoard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><Block x={-130} y={-110} w={260} h={220} c={WOOD_D} r={12} /><rect x={-112} y={-92} width={224} height={184} rx={6} fill="#2F3A3A" />
    <path d="M-70 -30 H-20 L-26 20 H-64Z M-20 -18 q16 0 16 12 q0 12 -16 12" stroke="#FFFFFF" strokeWidth={4} fill="none" />
    <path d="M20 10 q30 -50 70 0 q-35 12 -70 0Z" stroke="#FFFFFF" strokeWidth={4} fill="none" />
    <path d="M-10 60 c-20 -24 10 -34 10 -14 c0 -20 30 -10 10 14 l-10 10Z" stroke={COR_L} strokeWidth={4} fill="none" /></g>
)
// # bookcase full of different books + a plant + a trophy
export const Bookcase: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={140} />
    <Block x={-130} y={-520} w={260} h={520} c={WOOD} r={10} />
    {[0, 1, 2, 3].map((r) => <g key={r} transform={`translate(-110 ${-400 + r * 120})`}>
      <rect x={0} y={-90} width={220} height={100} fill={WOOD_D} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 6 + (r % 2) }, (_, k) => <rect key={k} x={8 + k * 28} y={-80 + ((k + r) % 3) * 10} width={22} height={88 - ((k + r) % 3) * 10} rx={3} fill={pal[(k + r * 2) % pal.length]} stroke={INK} strokeWidth={3} />)}
    </g>)}
  </g>
)
// # filing cabinet
export const Cabinet: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shadow x={0} y={4} rx={90} /><Block x={-80} y={-300} w={160} h={300} c={STEEL} r={8} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={-64} y={-282 + r * 96} width={128} height={80} rx={6} fill={STEEL_D} fillOpacity={0.4} stroke={INK} strokeWidth={3} /><rect x={-20} y={-250 + r * 96} width={40} height={10} rx={4} fill={CREAM} stroke={INK} strokeWidth={2} /></g>)}</g>
)
// # desk lamp
export const DeskLamp: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = COR }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={40} ry={10} fill={c} stroke={INK} strokeWidth={sw} /><path d="M0 -6 L-30 -90 L20 -150" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M10 -170 L60 -120 L20 -96Z" fill={c} stroke={INK} strokeWidth={sw} /><path d="M40 -108 L90 -20 L-20 -40Z" fill={AMB_L} opacity={0.35} /></g>
)
// # mug with steam from the cue
export const Mug: React.FC<{ x: number; y: number; s?: number; c?: string; f: number; at: number }> = ({ x, y, s = 1, c = TEAL, f, at }) => {
  const t = ((f - at) % 36) / 36
  return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-22} y={-50} width={44} height={50} rx={8} fill={c} stroke={INK} strokeWidth={sw} /><path d="M22 -40 q16 0 16 14 q0 14 -16 14" stroke={INK} strokeWidth={5} fill="none" />
    <path d={`M${-6 + Math.sin(t * 6) * 4} ${-60 - t * 40} q8 -10 0 -20`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={1 - t} strokeLinecap="round" /></g>
}
// # stacked paper tray (neat, squared)
export const Tray: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>{[0, 1].map((r) => <g key={r}><rect x={-60} y={-24 - r * 30} width={120} height={8} fill={CREAM} stroke={INK} strokeWidth={2} /><rect x={-66} y={-16 - r * 30} width={132} height={14} rx={4} fill={TEAL_D} stroke={INK} strokeWidth={3} /></g>)}</g>
)
// # sticky notes on the wall (3, coloured, slightly rotated, with doodle lines)
export const Stickies: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>{[[0, 0, -6, AMB_L], [80, 20, 5, COR_L], [30, 90, 3, MINT_L]].map(([sx, sy, r, c], i) => <g key={i} transform={`translate(${sx} ${sy}) rotate(${r})`}><rect x={-34} y={-34} width={68} height={68} fill={String(c)} stroke={INK} strokeWidth={3} /><path d="M-22 -10 H20 M-22 6 H10" stroke={INK} strokeOpacity={0.4} strokeWidth={4} /></g>)}</g>
)
// # round rug on the floor
export const Rug: React.FC<{ x: number; y: number; rx: number; c?: string; c2?: string }> = ({ x, y, rx, c = COR_L, c2 = CREAM }) => (
  <g><ellipse cx={x} cy={y} rx={rx} ry={rx * 0.2} fill={c} stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={y} rx={rx * 0.7} ry={rx * 0.13} fill="none" stroke={c2} strokeWidth={6} strokeDasharray="18 12" /></g>
)
// # coat rack with a jacket, a scarf and a hat
export const CoatRack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shadow x={0} y={4} rx={60} /><rect x={-7} y={-470} width={14} height={470} fill={WOOD_D} stroke={INK} strokeWidth={sw} /><path d="M-50 0 L0 -40 L50 0" stroke={WOOD_D} strokeWidth={12} fill="none" />
    <path d="M-10 -440 q-40 10 -50 120 l40 10 l20 -90Z" fill={PLUM} stroke={INK} strokeWidth={sw} /><path d="M10 -430 q20 40 14 150" stroke={COR} strokeWidth={16} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-476} rx={44} ry={12} fill={NAVY} stroke={INK} strokeWidth={sw} /><path d="M-26 -480 q26 -46 52 0Z" fill={NAVY} stroke={INK} strokeWidth={sw} /></g>
)
// # wall mirror reflecting a soft gleam
export const Mirror: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><ellipse rx={90} ry={120} fill={AMB_D} stroke={INK} strokeWidth={5} /><ellipse rx={72} ry={100} fill={TEAL_L} /><path d="M-30 -60 L10 -80 M-40 -30 L20 -60" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.7} /></g>
)
// # console table with a key bowl and a small lamp
export const Console: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><Shadow x={0} y={4} rx={150} />{[-120, 104].map((lx) => <rect key={lx} x={lx} y={-200} width={16} height={200} fill={WOOD_D} stroke={INK} strokeWidth={3} />)}
    <Block x={-140} y={-220} w={280} h={28} c={WOOD} r={8} sw={4} />
    <ellipse cx={-50} cy={-226} rx={44} ry={14} fill={COR} stroke={INK} strokeWidth={3} /><circle cx={-60} cy={-238} r={8} fill="none" stroke={AMB_D} strokeWidth={4} /><rect x={-56} y={-240} width={20} height={6} fill={AMB_D} />
    <rect x={50} y={-300} width={14} height={80} fill={INK} /><path d="M10 -300 L104 -300 L84 -360 L30 -360Z" fill={AMB} stroke={INK} strokeWidth={4} /><ellipse cx={57} cy={-290} rx={80} ry={30} fill={AMB_L} opacity={0.35} /></g>
)
// # umbrella stand with two umbrellas
export const UmbrellaStand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><Shadow x={0} y={4} rx={50} /><path d="M-10 -100 q-10 -80 -40 -120" stroke={COR} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M10 -100 q10 -100 30 -140 q16 -8 18 10" stroke={TEAL} strokeWidth={14} fill="none" strokeLinecap="round" />
    <rect x={-40} y={-110} width={80} height={110} rx={10} fill={PLUM} stroke={INK} strokeWidth={sw} /></g>
)
// # sleeping cat curled up, tail swishing from the cue
export const Cat: React.FC<{ x: number; y: number; s?: number; f: number; at: number; c?: string }> = ({ x, y, s = 1, f, at, c = AMB }) => {
  const sw2 = Math.sin((f - at) * 0.12) * 14
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Shadow x={0} y={4} rx={80} />
    <path d={`M60 -20 q50 ${-10 + sw2} 40 ${-50 + sw2}`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M60 -20 q50 ${-10 + sw2} 40 ${-50 + sw2}`} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-30} rx={70} ry={34} fill={c} stroke={INK} strokeWidth={sw} /><circle cx={-50} cy={-46} r={28} fill={c} stroke={INK} strokeWidth={sw} />
    <path d="M-72 -66 l6 -24 l14 18Z M-44 -70 l10 -22 l8 22Z" fill={c} stroke={INK} strokeWidth={3} /><path d="M-62 -46 q6 4 12 0 M-46 -46 q6 4 12 0" stroke={INK} strokeWidth={3} fill="none" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-10 + i * 24} -60 q6 14 0 26`} stroke={AMB_D} strokeWidth={5} fill="none" />)}</g>
}
// # sofa
export const Sofa: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = TEAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shadow x={0} y={4} rx={200} /><Block x={-190} y={-200} w={380} h={120} c={c} r={30} /><Block x={-210} y={-110} w={420} h={90} c={c} r={24} />
    <Block x={-230} y={-160} w={60} h={140} c={c} r={24} /><Block x={170} y={-160} w={60} h={140} c={c} r={24} />
    <rect x={-120} y={-180} width={90} height={70} rx={20} fill={AMB} stroke={INK} strokeWidth={sw} transform="rotate(-10 -75 -145)" />
    {[-170, 160].map((lx) => <rect key={lx} x={lx} y={-20} width={14} height={20} fill={WOOD_D} />)}</g>
)

// ------------------------------------------------------------ street
export const StreetLamp: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-9} y={-560} width={18} height={560} fill={NAVY} stroke={INK} strokeWidth={sw} /><path d="M0 -560 q0 -40 60 -40" stroke={NAVY} strokeWidth={14} fill="none" />
    <path d="M30 -600 H100 L86 -560 H44Z" fill={AMB} stroke={INK} strokeWidth={sw} />{lit > 0 && <ellipse cx={65} cy={-540} rx={70} ry={30} fill={AMB_L} opacity={0.5 * lit} />}<rect x={-20} y={-20} width={40} height={20} fill={NAVY} stroke={INK} strokeWidth={3} /></g>
)
export const BusStop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-300} width={10} height={300} fill={STEEL_D} stroke={INK} strokeWidth={3} /><rect x={110} y={-300} width={10} height={300} fill={STEEL_D} stroke={INK} strokeWidth={3} />
    <Block x={-140} y={-330} w={280} h={36} c={TEAL} r={10} sw={4} /><rect x={-110} y={-290} width={220} height={200} fill={TEAL_L} fillOpacity={0.45} stroke={INK} strokeWidth={3} />
    <rect x={-90} y={-80} width={180} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={3} /><circle cx={150} cy={-380} r={34} fill={AMB} stroke={INK} strokeWidth={sw} /><rect x={146} y={-346} width={8} height={40} fill={STEEL_D} /><path d="M136 -392 h28 v18 h-28Z" fill={NAVY} /></g>
)
export const Hydrant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shadow x={0} y={4} rx={40} /><rect x={-26} y={-90} width={52} height={90} rx={10} fill={COR} stroke={INK} strokeWidth={sw} /><path d="M-30 -90 q30 -44 60 0Z" fill={COR_D} stroke={INK} strokeWidth={sw} /><rect x={-42} y={-66} width={84} height={16} rx={6} fill={COR_D} stroke={INK} strokeWidth={3} /></g>
)
export const Planter: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = MINT }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shadow x={0} y={4} rx={70} /><rect x={-8} y={-200} width={16} height={140} fill={WOOD_D} stroke={INK} strokeWidth={3} /><circle cx={0} cy={-230} r={70} fill={c} stroke={INK} strokeWidth={sw} /><circle cx={-30} cy={-250} r={14} fill="#FFFFFF" opacity={0.3} /><Block x={-56} y={-70} w={112} h={70} c={STEEL} r={10} sw={4} /></g>
)
// # shop awning + door at street level of a building
export const Shopfront: React.FC<{ x: number; y: number; w: number; c: string }> = ({ x, y, w, c }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 -230 H${w} l-16 60 H16Z`} fill={c} stroke={INK} strokeWidth={sw} />{Array.from({ length: Math.floor(w / 46) }, (_, k) => <rect key={k} x={20 + k * 46} y={-226} width={22} height={52} fill="#FFFFFF" opacity={0.55} />)}
    <rect x={w / 2 - 40} y={-160} width={80} height={160} rx={6} fill={NAVY} stroke={INK} strokeWidth={sw} /><rect x={20} y={-150} width={w / 2 - 80} height={100} rx={6} fill={AMB_L} stroke={INK} strokeWidth={3} /><rect x={w / 2 + 60} y={-150} width={w / 2 - 80} height={100} rx={6} fill={AMB_L} stroke={INK} strokeWidth={3} />
  </g>
)
// # pigeon pecking (head bobs from the cue)
export const Pigeon: React.FC<{ x: number; y: number; f: number; at: number; flip?: boolean }> = ({ x, y, f, at, flip }) => {
  const b = Math.max(0, Math.sin((f - at) * 0.3)) * 12
  return <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}><ellipse cx={0} cy={-24} rx={30} ry={20} fill={STEEL} stroke={INK} strokeWidth={3} /><circle cx={24} cy={-40 + b} r={12} fill={STEEL_D} stroke={INK} strokeWidth={3} /><path d={`M34 ${-40 + b} l10 4 l-10 4Z`} fill={AMB} /><path d="M-4 -4 v8 M6 -4 v8" stroke={COR} strokeWidth={3} /></g>
}
