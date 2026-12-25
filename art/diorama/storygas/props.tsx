// ============================================================
// STORY SHORT (gas station, 2026-12-06): this video's own sets and props.
// Palette: a bright sunny afternoon. Pale sky blue, a cherry-red canopy with white trim, cream store walls,
// mint pumps, warm wood shelves and a glowing coffee bar inside. Navy kept to small accents only.
// Every set is layered: sky, trees and road far; canopy, pumps and store mid; cars, kerbs and people near.
// No real brands: the station is an invented "STOP & GO" style canopy with only a drawn drop icon, no name.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#26201E'
export const CHERRY = '#E8443A', CHERRY2 = '#B82E26', CREAM = '#FFF4E2', MINTP = '#7FE0C4', MINTD = '#3EA88A', SKY = '#9ED8F6', SKY2 = '#D8F0FF'
export const GOLD = '#F2C044', GOLD2 = '#C8962A', COFFEE = '#8A5A3A', WOOD = '#C8966A', WOOD2 = '#A8764A', GREEN = '#3EB86A', FUEL = '#FFB21E', STEEL = '#9AA6B4', ASPH = '#6A6470', PURPLE = '#8A6AD8', BLUE = '#3A8AE0'

// ---------------------------------------------------------------- sky + far trees
export const DaySky: React.FC<{ id: string; h?: number }> = ({ id, h = 900 }) => (
  <g>
    <Grad id={`${id}-sky`} top="#7CC8F2" bottom="#E2F4FF" h={h} />
    <circle cx={880} cy={200} r={70} fill="#FFF6C8" /><Glow id={`${id}-sun`} x={880} y={200} r={300} c="#FFF6C8" o={0.6} />
    {[[90, 220, 220], [420, 140, 300], [620, 320, 180]].map(([x, y, w], k) => <g key={k} fill="#FFFFFF" opacity={0.9}><ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={34} /><ellipse cx={x + w * 0.35} cy={y - 28} rx={w * 0.22} ry={34} /><ellipse cx={x + w * 0.65} cy={y - 20} rx={w * 0.2} ry={28} /></g>)}
    {Array.from({ length: 9 }, (_, k) => <g key={k}><circle cx={k * 130 + 20} cy={h - 120 - rnd(k, 3) * 40} r={80 + rnd(k, 4) * 30} fill={k % 2 ? '#5AB86A' : '#4AA85E'} stroke={INK} strokeWidth={4} /></g>)}
  </g>
)

// ---------------------------------------------------------------- a fuel pump (front view)
export const Pump: React.FC<{ x: number; y: number; s?: number; dollars?: string; gallons?: string; price?: string; hose?: boolean; id: string; lit?: number }> = ({ x, y, s = 1, dollars = '0.00', gallons, price, hose = true, id, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={22} fill="#00000030" />
    <rect x={-150} y={-30} width={300} height={36} rx={8} fill="#D8D2CA" stroke={INK} strokeWidth={5} />
    <rect x={-120} y={-560} width={240} height={540} rx={26} fill={MINTP} stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-560} width={240} height={70} rx={26} fill={CHERRY} stroke={INK} strokeWidth={6} />
    <path d="M0 -540 q-16 22 0 34 q16 -12 0 -34 Z" fill="#FFFFFF" />
    {/* display */}
    <rect x={-96} y={-470} width={192} height={190} rx={14} fill="#1E2A2A" stroke={INK} strokeWidth={4} />
    <text x={80} y={-404} textAnchor="end" fill="#7CFFB8" style={BB(68)}>{`$${dollars}`}</text>
    {gallons && <text x={80} y={-344} textAnchor="end" fill="#FFE29A" style={BB(46)}>{gallons}</text>}
    {price && <text x={80} y={-298} textAnchor="end" fill="#FFFFFF" style={BB(34)}>{price}</text>}
    <Glow id={`${id}-d`} x={0} y={-380} r={150} c="#7CFFB8" o={0.18 + 0.25 * lit} />
    {/* card slot + keypad */}
    <rect x={-80} y={-260} width={160} height={24} rx={6} fill="#2A2A30" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-66 + (k % 3) * 46} y={-224 + Math.floor(k / 3) * 34} width={36} height={24} rx={5} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
    {/* grade buttons */}
    {[FUEL, GREEN, BLUE].map((c, k) => <rect key={k} x={-90 + k * 64} y={-140} width={52} height={40} rx={8} fill={c} stroke={INK} strokeWidth={4} />)}
    {/* nozzle + hose */}
    {hose && <g><path d="M120 -330 Q200 -260 180 -110 Q170 -40 120 -60" fill="none" stroke="#2A2A30" strokeWidth={16} strokeLinecap="round" /><path d="M108 -360 h40 v60 l-14 14 h-26 Z" fill="#2A2A30" stroke={INK} strokeWidth={4} /></g>}
  </g>
)

// ---------------------------------------------------------------- the forecourt: canopy, pumps, store, price sign, road
export const Forecourt: React.FC<{ id: string; sign?: string; signBig?: number; door?: number; pumps?: boolean }> = ({ id, sign = '3.11', signBig = 0, door = 0, pumps = true }) => (
  <g>
    <DaySky id={id} h={900} />
    {/* store behind: cream walls, big windows with shelves inside, glowing door */}
    <rect x={430} y={600} width={640} height={420} fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={430} y={600} width={640} height={60} fill={CHERRY} stroke={INK} strokeWidth={6} />
    {[470, 640, 900].map((wx, k) => <g key={k}><rect x={wx} y={700} width={k === 1 ? 140 : 140} height={240} fill={k === 1 ? '#FFF2C8' : '#CDEBF8'} stroke={INK} strokeWidth={5} />
      {k !== 1 && [0, 1, 2].map((r) => <g key={r}><rect x={wx + 10} y={740 + r * 66} width={120} height={8} fill={WOOD} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={wx + 14 + j * 23} y={712 + r * 66} width={18} height={28} rx={3} fill={[CHERRY, GOLD, GREEN, BLUE, PURPLE][(j + r) % 5]} />)}</g>)}</g>)}
    <rect x={650} y={700} width={120} height={240} fill="#FFE8A8" stroke={INK} strokeWidth={5} /><path d={`M710 700 V940`} stroke={INK} strokeWidth={4} opacity={1 - door} />
    <Glow id={`${id}-door`} x={710} y={820} r={200} c="#FFE8A0" o={0.35 + 0.4 * door} />
    {/* coffee cup sign on the store (drawn, no words) */}
    <g transform="translate(960 640)"><circle r={34} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-14 -10 h28 l-4 26 h-20 Z" fill={COFFEE} /><path d="M14 -2 q12 2 0 14" stroke={COFFEE} strokeWidth={4} fill="none" /></g>
    {/* canopy over the pumps */}
    <rect x={260} y={560} width={30} height={560} fill="#E8E2DA" stroke={INK} strokeWidth={4} /><rect x={790} y={560} width={30} height={560} fill="#E8E2DA" stroke={INK} strokeWidth={4} />
    <path d="M200 470 H880 L900 560 H180 Z" fill={CHERRY} stroke={INK} strokeWidth={6} /><rect x={180} y={560} width={720} height={26} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {[300, 540, 780].map((lx) => <g key={lx}><rect x={lx - 50} y={586} width={100} height={14} rx={6} fill="#FFF8D8" /><Glow id={`${id}-cl${lx}`} x={lx} y={640} r={110} c="#FFF8D8" o={0.35} /></g>)}
    {/* ground behind the store (no gap to the background) */}
    <rect x={0} y={880} width={SW} height={240} fill="#CFC7BC" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130 - 20} y={1010} width={120} height={14} rx={6} fill="#7ABF6E" />)}
    {/* forecourt slab + road */}
    <rect x={0} y={1100} width={SW} height={300} fill="#D8D2CA" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150} 1100 L${k * 150 - 60} 1400`} stroke="#C4BCB2" strokeWidth={3} />)}
    {pumps && [380, 700].map((px, k) => <g key={k}><rect x={px - 110} y={1100} width={220} height={30} rx={8} fill="#E8E2DA" stroke={INK} strokeWidth={4} /><Pump x={px} y={1110} s={0.5} id={`${id}-p${k}`} hose={false} /></g>)}
    <rect x={0} y={1400} width={SW} height={520} fill={ASPH} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 + 40} y={1640} width={120} height={14} rx={7} fill="#F4E6C8" />)}
    {/* price sign on a tall pole (left) */}
    <g transform={`translate(${150 + 30 * signBig} ${900}) scale(${1 + 0.25 * signBig})`}>
      <rect x={-10} y={-120} width={20} height={480} fill="#8A8490" stroke={INK} strokeWidth={4} />
      <rect x={-120} y={-420} width={240} height={320} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <rect x={-120} y={-420} width={240} height={70} rx={18} fill={CHERRY} stroke={INK} strokeWidth={6} /><path d="M0 -405 q-14 20 0 30 q14 -10 0 -30 Z" fill="#FFFFFF" />
      {[0, 1].map((r) => <g key={r}><rect x={-100} y={-330 + r * 110} width={200} height={90} rx={10} fill="#1E2A2A" /><text x={80} y={-262 + r * 110} textAnchor="end" fill={r ? '#FFE29A' : '#7CFFB8'} style={BB(78)}>{r ? (+sign + 0.4).toFixed(2) : sign}</text><circle cx={-74} cy={-286 + r * 110} r={12} fill={r ? GREEN : FUEL} /></g>)}
    </g>
  </g>
)

// ---------------------------------------------------------------- a small hatchback (side view, faces right)
export const Car: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean; id?: string; gauge?: number }> = ({ x, y, s = 1, c = PURPLE, flip, id = 'car', gauge }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={300} ry={24} fill="#00000038" />
    <path d="M-290 -40 Q-292 -110 -250 -124 L-150 -134 L-80 -220 Q-66 -236 -40 -236 L110 -236 Q140 -236 160 -214 L230 -136 L270 -128 Q300 -120 300 -84 L300 -40 Q300 -20 280 -20 L-270 -20 Q-290 -20 -290 -40 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-130 -140 L-70 -214 Q-62 -222 -46 -222 L20 -222 L20 -140 Z M36 -140 L36 -222 L108 -222 Q128 -222 142 -206 L196 -140 Z" fill="#BFE6F8" stroke={INK} strokeWidth={5} />
    <rect x={270} y={-104} width={28} height={22} rx={6} fill="#FFF6D8" stroke={INK} strokeWidth={4} /><rect x={-292} y={-104} width={20} height={22} rx={6} fill={CHERRY} stroke={INK} strokeWidth={4} />
    {/* fuel cap door */}
    <rect x={-220} y={-110} width={36} height={30} rx={6} fill="#00000022" stroke={INK} strokeWidth={3} />
    {[-180, 180].map((wx) => <g key={wx}><circle cx={wx} cy={-16} r={58} fill="#2A2228" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-16} r={26} fill={STEEL} stroke={INK} strokeWidth={4} /></g>)}
    {gauge !== undefined && <g transform="translate(0 -310)"><rect x={-110} y={-60} width={220} height={90} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-80 10 A80 80 0 0 1 80 10" fill="none" stroke="#D8D2CA" strokeWidth={14} />
      <path d="M-80 10 A80 80 0 0 1 80 10" fill="none" stroke={GREEN} strokeWidth={14} strokeDasharray={`${251 * gauge} 400`} /><path d={`M0 10 L${-70 * Math.cos(Math.PI * gauge)} ${10 - 70 * Math.sin(Math.PI * gauge)}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M-96 -30 q-8 12 0 18 q8 -6 0 -18" fill={FUEL} /></g>}
  </g>
)

// ---------------------------------------------------------------- inside the store: coffee bar, hot food, fridges, snack aisle, till
export const StoreInside: React.FC<{ id: string; coffee?: number; food?: number; drinks?: number; snacks?: number }> = ({ id, coffee = 0, food = 0, drinks = 0, snacks = 0 }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFF0DC" bottom="#FFE2C4" h={1300} />
    <rect x={0} y={0} width={SW} height={90} fill="#FFFFFF" /><rect x={0} y={90} width={SW} height={16} fill={CHERRY} />
    {[150, 540, 930].map((lx) => <g key={lx}><rect x={lx - 90} y={110} width={180} height={20} rx={8} fill="#FFF8D8" /><Glow id={`${id}-l${lx}`} x={lx} y={160} r={200} c="#FFF8D8" o={0.4} /></g>)}
    {/* fridges (right) */}
    <g><rect x={720} y={300} width={340} height={900} fill="#D8E8F0" stroke={INK} strokeWidth={6} />
      {[0, 1].map((d) => <rect key={d} x={735 + d * 160} y={320} width={150} height={860} fill="#BFE6F8" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 5 }, (_, r) => <g key={r}><rect x={735} y={430 + r * 160} width={310} height={8} fill={STEEL} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={745 + j * 37} y={360 + r * 160} width={26} height={70} rx={8} fill={[CHERRY, GREEN, GOLD, BLUE, PURPLE, '#FF8A3A'][(j + r) % 6]} stroke={INK} strokeWidth={2} />)}</g>)}
      <Glow id={`${id}-fr`} x={890} y={700} r={300} c="#DFF6FF" o={0.3 + 0.4 * drinks} /></g>
    {/* coffee bar (left back) */}
    <g><rect x={20} y={520} width={340} height={30} fill={WOOD} stroke={INK} strokeWidth={5} /><rect x={20} y={550} width={340} height={650} fill={WOOD2} stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${80 + k * 110} 520)`}><rect x={-40} y={-180} width={80} height={180} rx={12} fill={k === 1 ? CHERRY : '#3A3438'} stroke={INK} strokeWidth={4} /><rect x={-24} y={-150} width={48} height={30} rx={6} fill="#FFE29A" /><path d="M-10 -60 h20 v26 h-20 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>)}
      <Glow id={`${id}-cf`} x={190} y={420} r={240} c="#FFD89A" o={0.2 + 0.5 * coffee} />
      {/* cup stacks */}
      {[0, 1, 2].map((k) => <g key={k}>{Array.from({ length: 4 }, (_, j) => <path key={j} d={`M${60 + k * 110} ${620 + j * 20} h40 l-5 18 h-30 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}</g>)}</g>
    {/* hot food case (middle back) */}
    <g><rect x={380} y={420} width={320} height={240} rx={16} fill="#FFE8C8" stroke={INK} strokeWidth={6} /><rect x={395} y={436} width={290} height={200} rx={10} fill="#FFD8A0" opacity={0.6} />
      {[0, 1].map((r) => <g key={r}><rect x={400} y={540 + r * 80} width={280} height={8} fill={STEEL} />{Array.from({ length: 5 }, (_, j) => <ellipse key={j} cx={430 + j * 56} cy={526 + r * 80} rx={24} ry={14} fill={['#D8783A', '#E8A040', '#C8582A'][(j + r) % 3]} stroke={INK} strokeWidth={3} />)}</g>)}
      <Glow id={`${id}-hf`} x={540} y={540} r={220} c="#FFB060" o={0.15 + 0.5 * food} /></g>
    {/* floor */}
    <rect x={0} y={1200} width={SW} height={720} fill="#F2E6D6" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${1200 + k * 60} H1080`} stroke="#E2D2BE" strokeWidth={3} />)}
    {/* snack aisle (front middle) */}
    <g opacity={1}><rect x={380} y={760} width={320} height={440} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((r) => <g key={r}><rect x={380} y={850 + r * 100} width={320} height={10} fill={WOOD} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={392 + j * 51} y={786 + r * 100} width={40} height={62} rx={8} fill={[GOLD, CHERRY, PURPLE, GREEN, '#FF8A3A', BLUE][(j + r * 2) % 6]} stroke={INK} strokeWidth={3} />)}</g>)}
      <Glow id={`${id}-sn`} x={540} y={980} r={240} c="#FFF2A0" o={0.5 * snacks} /></g>
  </g>
)
// # the till counter in front (drawn after people behind it)
export const Till: React.FC<{ x: number; y: number; s?: number; open?: number; id: string }> = ({ x, y, s = 1, open = 0, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-40} width={520} height={260} fill={WOOD2} stroke={INK} strokeWidth={6} /><rect x={-280} y={-60} width={560} height={30} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-200} width={170} height={140} rx={14} fill="#3A3438" stroke={INK} strokeWidth={5} /><rect x={-44} y={-184} width={138} height={60} rx={6} fill="#7CFFB8" />
    <rect x={-80} y={lerpN(-80, -20, open)} width={210} height={50} rx={6} fill="#5A5458" stroke={INK} strokeWidth={4} />
    {open > 0.2 && Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={-50 + k * 40} cy={lerpN(-70, -10, open)} rx={16} ry={6} fill={GOLD} stroke={INK} strokeWidth={2} />)}
    <Glow id={`${id}-tg`} x={25} y={-40} r={180} c={GOLD} o={0.4 * open} />
  </g>
)
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t

// ---------------------------------------------------------------- a fuel tanker truck (side view, faces right)
export const Tanker: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={460} ry={26} fill="#00000038" />
    <rect x={-440} y={-300} width={620} height={240} rx={110} fill="#F4F0EA" stroke={INK} strokeWidth={6} />
    <rect x={-440} y={-200} width={620} height={30} fill={CHERRY} /><path d="M-130 -255 q-20 30 0 46 q20 -16 0 -46 Z" fill={CHERRY} stroke={INK} strokeWidth={3} />
    <rect x={-460} y={-70} width={880} height={30} fill="#5A5458" stroke={INK} strokeWidth={4} />
    <path d="M200 -60 V-250 Q200 -270 220 -270 H330 Q360 -270 380 -240 L430 -150 V-60 Z" fill={CHERRY} stroke={INK} strokeWidth={6} />
    <path d="M230 -250 H320 Q340 -250 352 -230 L390 -160 H230 Z" fill="#BFE6F8" stroke={INK} strokeWidth={5} />
    {[-340, -200, 120, 330].map((wx) => <g key={wx}><circle cx={wx} cy={-20} r={52} fill="#2A2228" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-20} r={22} fill={STEEL} stroke={INK} strokeWidth={4} /></g>)}
  </g>
)

// ---------------------------------------------------------------- a coin, a small coin stack, a payment card
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={40} fill={c} stroke={INK} strokeWidth={5} /><circle r={27} fill="none" stroke={GOLD2} strokeWidth={4} /><text y={14} textAnchor="middle" fill="#8A5A1A" style={BB(40)}>¢</text></g>
)
export const Stack: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k} transform={`translate(0 ${-k * 11})`}><ellipse cx={0} cy={4} rx={40} ry={14} fill={GOLD2} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={0} rx={40} ry={14} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}</g>
)
export const Card: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-95} width={300} height={190} rx={22} fill={BLUE} stroke={INK} strokeWidth={6} /><rect x={-150} y={-50} width={300} height={36} fill="#1E3A6A" />
    <rect x={-110} y={10} width={56} height={42} rx={8} fill={GOLD} stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-30 + k * 40} y={60} width={30} height={10} rx={4} fill="#FFFFFF" />)}
  </g>
)
// # a dollar bill
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-56} width={240} height={112} rx={10} fill="#9ED89A" stroke={INK} strokeWidth={5} /><rect x={-104} y={-42} width={208} height={84} rx={6} fill="none" stroke="#4A9A4E" strokeWidth={4} />
    <circle r={30} fill="#C8EEC4" stroke="#4A9A4E" strokeWidth={4} /><text y={14} textAnchor="middle" fill="#2E6A32" style={BB(40)}>$</text>
  </g>
)
// # a big drawn pie split into two parts (a = share of the first part, 0..1, grows in with t)
export const Pie: React.FC<{ x: number; y: number; r: number; a: number; t?: number; ca: string; cb: string; id: string }> = ({ x, y, r, a, t = 1, ca, cb, id }) => {
  const ang = Math.PI * 2 * a * t, ex = x + r * Math.sin(ang), ey = y - r * Math.cos(ang), large = a * t > 0.5 ? 1 : 0
  return <g>
    <ellipse cx={x} cy={y + r * 0.12 + 20} rx={r} ry={r * 0.3} fill="#00000022" />
    <circle cx={x} cy={y} r={r} fill={cb} stroke={INK} strokeWidth={7} />
    {a * t > 0.001 && <path d={`M${x} ${y} L${x} ${y - r} A${r} ${r} 0 ${large} 1 ${ex} ${ey} Z`} fill={ca} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
    <Glow id={`${id}-pg`} x={x - r * 0.3} y={y - r * 0.4} r={r * 0.8} c="#FFFFFF" o={0.25} />
  </g>
}
