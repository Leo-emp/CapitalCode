// ============================================================
// STORY SHORT — "Why IKEA Makes You Build It Yourself" (2026-12-02, job 20261202-0545_why-ikea-makes-you-build-it-yourself)
// "You" story (owner picked angle 1 "your Saturday"; hook line 3 by the owner). Remake of the old explainer Short in story style.
// Cast: our usual hero as YOU (owner 2026-12-02 "we will use our usual characters"), ikGillis (1950s brown suit), ikStaff (store worker), ikWorker (factory), ikLabA/B/C
// (the 2012 researchers), ikVolA/ikVolB (test volunteers), ikFriend.
// Fresh sets: your living room floor, a manual close-up, a piggy bank, a store back room, a $0 pay envelope, a spotlit flat
// box, the self-serve warehouse aisle, a car park, a 1950s sepia street, a table stuck in a boot, the legs coming off,
// the empty air in a table, flat vs built stacks, a lorry cutaway, warehouse racking, a road with fewer lorries, a price
// tag dropping, the drive home, a delivery depot, a wall clock, a furniture factory line, a pay window, the store till,
// the store office, a university campus, a lab, an auction, coin stacks, a chalkboard, hearts, the finished bookcase.
// Still cameras (camera rule for story Shorts: smooth moves only where they fit). Motion only on cues. Nothing covers anything.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, LightPool, Grade, Cone, BigHand, POSE_X, type At } from '../story/kit'
import {
  SW, SH, INK, BIRCH, KRAFT, TEAL, MUST, CORAL, NAVY, BB, IN, Grad, WoodFloor, Room, Plant, Board, Bookcase, FlatBox, ScrewBag,
  Screw, HexKey, Manual, Clock, Tag, Coins, Car, Car50, Table50, Truck, Racks, Heart, StoreBox,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// # outdoor bits
// # a sky with distant hills, a far town line and clouds (never a plain gradient)
const Sky: React.FC<{ id: string; top?: string; bottom?: string; h?: number; sepia?: boolean }> = ({ id, top = '#8FD0F0', bottom = '#FFE8C0', h = 1300, sepia }) => (
  <g><Grad id={id} top={top} bottom={bottom} h={h} />
    <circle cx={860} cy={260} r={80} fill={sepia ? '#FFF2D8' : '#FFF4C8'} opacity={0.9} />
    {[[180, 220, 1], [520, 150, 0.8], [880, 420, 0.9], [300, 520, 0.7]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity={0.92}><ellipse rx={120} ry={46} fill="#FFFFFF" /><ellipse cx={-70} cy={14} rx={74} ry={36} fill="#FFFFFF" /><ellipse cx={74} cy={16} rx={74} ry={32} fill="#FFFFFF" /></g>)}
    <path d={`M0 ${h - 260} Q180 ${h - 420} 380 ${h - 300} T760 ${h - 330} T1080 ${h - 280} V${h} H0 Z`} fill={sepia ? '#C8AE86' : '#9CC79A'} opacity={0.85} />
    <path d={`M0 ${h - 170} Q240 ${h - 300} 520 ${h - 190} T1080 ${h - 210} V${h} H0 Z`} fill={sepia ? '#B89A70' : '#7AB27A'} />
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80 + 6} y={h - 130 - ((k * 37) % 70)} width={64} height={130 + ((k * 37) % 70)} fill={sepia ? '#A88A62' : '#8AA4B8'} opacity={0.75} />)}
    {Array.from({ length: 14 }, (_, k) => <rect key={`w${k}`} x={k * 80 + 22} y={h - 100 - ((k * 37) % 70)} width={14} height={16} fill="#FFF6DC" opacity={0.6} />)}
  </g>
)
const Cloud: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.9}><ellipse cx={0} cy={0} rx={110} ry={44} fill="#FFFFFF" /><ellipse cx={-60} cy={12} rx={70} ry={34} fill="#FFFFFF" /><ellipse cx={70} cy={14} rx={70} ry={30} fill="#FFFFFF" /></g>
)
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#5EAE68' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-14} y={-140} width={28} height={140} fill="#7A5A3A" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-200} r={100} fill={c} stroke={INK} strokeWidth={5} /><circle cx={-40} cy={-230} r={34} fill="#FFFFFF" opacity={0.14} /></g>
)
// # road v2: pavement with kerb, lamp posts, hedges and a low fence behind, lane marks, a drain
const Road: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={0} y={y - 70} width={SW} height={70} fill="#D8D2C4" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 96} y={y - 70} width={4} height={70} fill="#C4BCA8" />)}
    {Array.from({ length: 6 }, (_, k) => <g key={`h${k}`}><ellipse cx={90 + k * 190} cy={y - 76} rx={86} ry={40} fill={k % 2 ? '#5EAE68' : '#4E9A5A'} stroke={INK} strokeWidth={4} /><circle cx={70 + k * 190} cy={y - 92} r={10} fill="#FFFFFF" opacity={0.15} /></g>)}
    {[140, 760].map((lx) => <g key={lx}><rect x={lx - 7} y={y - 420} width={14} height={360} fill="#4A525E" stroke={INK} strokeWidth={3} /><path d={`M${lx} ${y - 420} q40 -10 60 10`} stroke="#4A525E" strokeWidth={10} fill="none" /><rect x={lx + 40} y={y - 418} width={44} height={20} rx={8} fill="#FFF2B8" stroke={INK} strokeWidth={3} /></g>)}
    <rect x={0} y={y} width={SW} height={SH - y} fill="#5A5E66" /><rect x={0} y={y} width={SW} height={16} fill="#C8CCD2" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 40 }, (_, k) => <circle key={`g${k}`} cx={(k * 173) % 1080} cy={y + 40 + ((k * 97) % (SH - y - 60))} r={3} fill="#6A6E76" />)}
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={k * 200 + 20} y={y + 150} width={110} height={14} rx={7} fill="#F4EEDF" />)}
    <rect x={0} y={y + 300} width={SW} height={8} fill="#F2B83A" opacity={0.8} />
  </g>
)
// # the big blue-and-yellow flat-pack store (no logo) v2: entrance canopy, glass doors, flags, trolley bay, parked cars, planters
const StoreFront: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-470} y={-440} width={940} height={440} fill="#2E66C8" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 16 }, (_, k) => <rect key={k} x={-466 + k * 59} y={-436} width={3} height={432} fill="#2858B0" />)}
    <rect x={-470} y={-350} width={940} height={64} fill={MUST} stroke={INK} strokeWidth={5} /><rect x={-470} y={-292} width={940} height={8} fill="#000" opacity={0.15} />
    <path d="M-170 -230 L170 -230 L200 -190 L-200 -190 Z" fill={MUST} stroke={INK} strokeWidth={5} />
    <rect x={-150} y={-190} width={300} height={190} fill="#BFE2F2" stroke={INK} strokeWidth={6} /><path d="M-75 -190 V0 M0 -190 V0 M75 -190 V0" stroke={INK} strokeWidth={4} /><path d="M-140 -180 L-90 -10" stroke="#FFFFFF" strokeWidth={8} opacity={0.5} />
    {[-380, -280, 280, 380].map((wx) => <g key={wx}><rect x={wx - 44} y={-230} width={88} height={120} fill="#BFE2F2" stroke={INK} strokeWidth={4} /><path d={`M${wx - 30} -220 L${wx - 6} -126`} stroke="#FFFFFF" strokeWidth={6} opacity={0.5} /></g>)}
    {[-430, 430].map((fx) => <g key={fx}><rect x={fx - 4} y={-640} width={8} height={200} fill="#8A929E" /><path d={`M${fx + 4} -636 h80 l-14 30 l14 30 h-80 Z`} fill={fx < 0 ? MUST : '#2E66C8'} stroke={INK} strokeWidth={3} /></g>)}
    <g transform="translate(-330 0)"><rect x={-70} y={-60} width={140} height={60} fill="none" stroke="#8A929E" strokeWidth={5} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-56 + k * 34} -60 v60`} stroke="#8A929E" strokeWidth={4} />)}</g>
    {[-230, 230].map((px) => <g key={px}><rect x={px - 34} y={-50} width={68} height={50} fill="#C8643A" stroke={INK} strokeWidth={4} /><circle cx={px} cy={-70} r={34} fill="#4E9A5A" stroke={INK} strokeWidth={4} /></g>)}
  </g>
)
// # inside the store: a high ceiling with beams + strip lights, hanging aisle signs, a polished floor with reflections
const StoreHall: React.FC<{ id: string; floorY?: number }> = ({ id, floorY = 1180 }) => (
  <g>
    <Grad id={id} top="#C8D2DE" bottom="#E4EAF0" h={floorY} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={0} y={k * 36} width={SW} height={8} fill="#A8B4C2" opacity={0.6 - k * 0.08} /></g>)}
    {[160, 540, 920].map((lx) => <g key={lx}><rect x={lx - 110} y={70} width={220} height={18} rx={9} fill="#FFFDF0" stroke="#A8B4C2" strokeWidth={3} /><path d={`M${lx - 110} 88 L${lx - 220} 400 L${lx + 220} 400 L${lx + 110} 88 Z`} fill="#FFFDF0" opacity={0.12} /></g>)}
    {[[300, '#F2B83A'], [800, '#3E8AD8']].map(([sx, col], k) => <g key={k}><path d={`M${sx} 88 V140`} stroke="#8A929E" strokeWidth={4} /><rect x={(sx as number) - 70} y={140} width={140} height={70} rx={8} fill={col as string} stroke={INK} strokeWidth={4} /><text x={sx as number} y={194} textAnchor="middle" fill={k ? '#FFFFFF' : INK} style={BB(54)}>{k ? 23 : 14}</text></g>)}
    <rect x={0} y={floorY} width={SW} height={SH - floorY} fill="#C8CED6" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${-200 + k * 250} ${SH} L${300 + k * 80} ${floorY}`} stroke="#B8BEC8" strokeWidth={4} />)}
    {[0, 1, 2, 3].map((k) => <rect key={`r${k}`} x={0} y={floorY + 40 + k * k * 60} width={SW} height={4} fill="#B8BEC8" />)}
    <path d={`M200 ${floorY + 10} L120 ${SH} L280 ${SH} L320 ${floorY + 10} Z`} fill="#FFFFFF" opacity={0.18} /><path d={`M760 ${floorY + 10} L700 ${SH} L860 ${SH} L880 ${floorY + 10} Z`} fill="#FFFFFF" opacity={0.18} />
  </g>
)
// # a furniture factory: tall windows, pipes + ducts, hanging lamps, a stack of boards, a safety-line floor
const FactorySet: React.FC<{ floorY?: number }> = ({ floorY = 1500 }) => (
  <g>
    <rect width={SW} height={floorY} fill="#D2D8E0" />{Array.from({ length: 9 }, (_, r) => <rect key={r} x={0} y={500 + r * 110} width={SW} height={4} fill="#C2C8D2" />)}
    {[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={k * 220 + 30} y={130} width={170} height={300} fill="#EEF4FA" stroke="#9AA4B0" strokeWidth={8} /><path d={`M${k * 220 + 115} 130 V430 M${k * 220 + 30} 280 H${k * 220 + 200}`} stroke="#9AA4B0" strokeWidth={5} /><path d={`M${k * 220 + 50} 400 L${k * 220 + 110} 150`} stroke="#FFFFFF" strokeWidth={10} opacity={0.6} /></g>)}
    <rect x={0} y={60} width={SW} height={30} fill="#8A96A4" stroke={INK} strokeWidth={3} /><rect x={0} y={470} width={SW} height={22} rx={11} fill="#B8823A" stroke={INK} strokeWidth={3} />
    {[180, 540, 900].map((lx) => <g key={lx}><path d={`M${lx} 90 V560`} stroke="#5A6270" strokeWidth={4} /><path d={`M${lx - 60} 600 Q${lx} 540 ${lx + 60} 600 Z`} fill="#5A6270" stroke={INK} strokeWidth={4} /><ellipse cx={lx} cy={604} rx={40} ry={10} fill="#FFF2B8" /><path d={`M${lx - 50} 606 L${lx - 160} 1000 L${lx + 160} 1000 L${lx + 50} 606 Z`} fill="#FFF8D8" opacity={0.12} /></g>)}
    <g transform="translate(110 1260)">{[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={-90 + (k % 2) * 6} y={-k * 26} width={180} height={24} rx={3} fill={k % 2 ? BIRCH[0] : BIRCH[1]} stroke={INK} strokeWidth={3} />)}</g>
    <g transform="translate(980 1260)"><rect x={-80} y={-260} width={160} height={260} rx={10} fill="#3E8AD8" stroke={INK} strokeWidth={5} /><rect x={-56} y={-230} width={112} height={70} rx={6} fill="#BFE2F2" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <circle key={k} cx={-40 + k * 40} cy={-120} r={12} fill={['#E0483C', MUST, '#2EB06A'][k]} stroke={INK} strokeWidth={3} />)}</g>
    <rect x={0} y={floorY} width={SW} height={SH - floorY} fill="#9AA4B0" /><rect x={0} y={floorY + 40} width={SW} height={16} fill={MUST} /><rect x={0} y={floorY + 300} width={SW} height={16} fill={MUST} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 100} ${floorY + 40} l40 16`} stroke={INK} strokeWidth={6} opacity={0.5} />)}
  </g>
)
// # the 1950s Swedish street: gabled houses with shutters + flower boxes, a shop awning, a lamp post, a bicycle, cobbles
const Street50: React.FC<{ id: string; y?: number }> = ({ id, y = 1260 }) => (
  <g>
    <Sky id={id} top="#E8D2A8" bottom="#F4E6C8" h={y} sepia />
    {[[0, 520, 300, '#C8A47A'], [300, 600, 260, '#B88E62'], [560, 480, 260, '#D0B08A'], [820, 560, 260, '#C09A6E']].map(([x0, h, w, col], k) => { const x = x0 as number, hh = h as number, ww = w as number
      return <g key={k}><rect x={x} y={y - hh} width={ww} height={hh} fill={col as string} stroke={INK} strokeWidth={6} /><path d={`M${x - 10} ${y - hh} L${x + ww / 2} ${y - hh - 120} L${x + ww + 10} ${y - hh} Z`} fill="#8A5A3A" stroke={INK} strokeWidth={6} />
        <rect x={x + ww - 70} y={y - hh - 110} width={34} height={70} fill="#7A4A2A" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((r) => [0, 1].map((cc) => { const wx = x + 36 + cc * (ww / 2 - 6), wy = y - hh + 60 + r * 130
          return <g key={`${r}-${cc}`}><rect x={wx} y={wy} width={78} height={90} fill="#F4E6C8" stroke={INK} strokeWidth={4} /><path d={`M${wx + 39} ${wy} V${wy + 90} M${wx} ${wy + 45} H${wx + 78}`} stroke={INK} strokeWidth={3} />
            <rect x={wx - 18} y={wy} width={16} height={90} fill="#5A7A6A" stroke={INK} strokeWidth={3} /><rect x={wx + 80} y={wy} width={16} height={90} fill="#5A7A6A" stroke={INK} strokeWidth={3} />
            {r === 1 && <g><rect x={wx - 4} y={wy + 88} width={86} height={16} fill="#7A4A2A" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((j) => <circle key={j} cx={wx + 8 + j * 22} cy={wy + 84} r={9} fill={j % 2 ? '#E8735A' : '#F2B83A'} />)}</g>}</g> }))}</g> })}
    <path d={`M300 ${y - 230} h260 l-20 70 h-220 Z`} fill="#8A3A3A" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${300 + k * 44} ${y - 230} l-4 70`} stroke="#F4E6C8" strokeWidth={14} opacity={0.6} />)}
    <rect x={0} y={y} width={SW} height={SH - y} fill="#A89A86" />
    {Array.from({ length: 50 }, (_, k) => { const r = Math.floor(k / 10), w = 100 + r * 12
      return <rect key={k} x={(k % 10) * (w + 4) - (r % 2) * (w / 2)} y={y + 20 + r * (60 + r * 14)} width={w} height={50 + r * 14} rx={12} fill={(k * 7) % 3 ? '#988A76' : '#8E806C'} /> })}
    <g transform={`translate(1000 ${y})`}><rect x={-8} y={-430} width={16} height={430} fill="#3A3A34" stroke={INK} strokeWidth={3} /><path d="M-36 -470 L36 -470 L26 -420 L-26 -420 Z" fill="#F4E6B8" stroke={INK} strokeWidth={4} /></g>
    <g transform={`translate(120 ${y + 10})`} stroke={INK} strokeWidth={6} fill="none"><circle cx={-50} cy={-50} r={46} /><circle cx={70} cy={-50} r={46} /><path d="M-50 -50 L0 -110 L60 -110 L70 -50 M0 -110 L20 -50 L-50 -50 M60 -110 L50 -140 M-6 -126 h30" /></g>
  </g>
)
// # a cardboard trolley (flatbed cart) with handle
const Trolley: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-60} width={340} height={22} rx={4} fill="#8A96A4" stroke={INK} strokeWidth={5} />
    <path d="M150 -60 L190 -300 M190 -300 H150" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />{[-130, 130].map((wx) => <circle key={wx} cx={wx} cy={-24} r={22} fill="#2A2A30" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(0 -60)">{children}</g></g>
)
const Piggy: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-90} rx={130} ry={96} fill="#FF9AB0" stroke={INK} strokeWidth={6} /><circle cx={120} cy={-110} r={42} fill="#FF9AB0" stroke={INK} strokeWidth={6} /><ellipse cx={150} cy={-104} rx={20} ry={16} fill="#F27A94" stroke={INK} strokeWidth={4} />
    <circle cx={110} cy={-130} r={7} fill={INK} /><path d="M-40 -186 L-10 -170 L-50 -150 Z" fill="#F27A94" stroke={INK} strokeWidth={4} /><rect x={-40} y={-190} width={70} height={10} rx={5} fill={INK} />
    {[-80, -20, 40, 90].map((lx) => <rect key={lx} x={lx - 16} y={-20} width={32} height={30} rx={6} fill="#F27A94" stroke={INK} strokeWidth={4} />)}
  </g>
)
// # factory / store back-room details
const Conveyor: React.FC<{ y: number }> = ({ y }) => (
  <g><rect x={0} y={y} width={SW} height={50} fill="#5A6270" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={45 + k * 90} cy={y + 25} r={16} fill="#8A929E" stroke={INK} strokeWidth={3} />)}
    {[120, 540, 960].map((lx) => <rect key={lx} x={lx - 14} y={y + 50} width={28} height={220} fill="#4A525E" stroke={INK} strokeWidth={4} />)}</g>
)
const Bulb: React.FC<{ x: number; y: number; o: number; s?: number }> = ({ x, y, o, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * o)})`} opacity={o}><circle r={120} fill="#FFF2A8" opacity={0.3} /><circle cy={-10} r={56} fill="#FFE46A" stroke={INK} strokeWidth={6} /><rect x={-26} y={40} width={52} height={36} rx={6} fill="#9AA4B0" stroke={INK} strokeWidth={5} />
    {[-60, -20, 20, 60].map((a) => <rect key={a} x={-4} y={-150} width={8} height={30} rx={4} fill="#FFD23A" transform={`rotate(${a})`} />)}</g>
)

const Workshop: React.FC<{ id: string; floorY?: number }> = ({ id, floorY = 1460 }) => (
  <g><Grad id={id} top="#F4EEDF" bottom="#E8DCC4" h={floorY} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 90} y={0} width={86} height={floorY} fill={k % 2 ? '#EFE4CC' : '#F4EADA'} stroke="#E2D4B8" strokeWidth={3} />)}
    <rect x={60} y={180} width={420} height={300} rx={8} fill="#C8A47A" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, k) => <circle key={`${r}-${k}`} cx={90 + k * 45} cy={210 + r * 45} r={5} fill="#8A6A44" />))}
    <HexKey x={160} y={380} s={1.2} /><path d="M300 230 v120 M280 230 h40" stroke={INK} strokeWidth={12} strokeLinecap="round" /><rect x={380} y={240} width={20} height={130} rx={6} fill={CORAL} stroke={INK} strokeWidth={4} />
    <rect x={640} y={160} width={340} height={360} rx={8} fill="#BFE2F2" stroke="#FFFFFF" strokeWidth={14} /><path d="M810 160 V520 M640 340 H980" stroke="#FFFFFF" strokeWidth={8} />
    <rect x={0} y={floorY - 40} width={SW} height={40} fill="#D8C8A8" stroke="#C0AE8A" strokeWidth={3} />
    <WoodFloor y={floorY} a="#D8C8A8" b="#C4B290" />
    <Plant x={980} y={floorY + 40} s={0.8} />
  </g>
)

// # close-up floor clutter around the build: coffee mug, phone, pencil, dowels, a box flap, the rug's fringe
const FloorClutter: React.FC<{ variant?: 0 | 1 }> = ({ variant = 0 }) => (
  <g>
    <path d="M0 1580 Q300 1520 620 1600 T1080 1560 V1920 H0 Z" fill="#E8735A" /><path d="M0 1600 Q300 1540 620 1620 T1080 1580" stroke="#F4EEDF" strokeWidth={12} strokeDasharray="30 22" fill="none" />
    {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${k * 38} ${1585 - Math.sin(k * 0.6) * 20} l-6 -22`} stroke="#F4EEDF" strokeWidth={5} opacity={0.8} />)}
    <g transform={`translate(${variant ? 930 : 120} 300) rotate(${variant ? 8 : -12})`}><path d="M-170 -110 L170 -110 L170 110 L-170 110 Z" fill={KRAFT[1]} stroke={INK} strokeWidth={6} /><rect x={-170} y={-110} width={340} height={30} fill={KRAFT[0]} /><rect x={-20} y={-110} width={40} height={220} fill="#E8C88A" opacity={0.7} /></g>
    <g transform={`translate(${variant ? 140 : 930} ${variant ? 420 : 380})`}><ellipse cx={0} cy={70} rx={78} ry={22} fill="#000" opacity={0.15} /><path d="M-60 -60 L60 -60 L52 64 L-52 64 Z" fill="#F4EEDF" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-60} rx={60} ry={16} fill="#6A4A30" stroke={INK} strokeWidth={5} /><path d="M58 -30 q50 6 40 50 q-6 26 -46 22" stroke={INK} strokeWidth={10} fill="none" /><path d="M-20 -100 q-10 -24 4 -44 M10 -96 q-10 -24 4 -44" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} /></g>
    <g transform={`translate(${variant ? 900 : 960} ${variant ? 1300 : 1360}) rotate(-18)`}><rect x={-60} y={-110} width={120} height={220} rx={18} fill="#2A2A30" stroke={INK} strokeWidth={5} /><rect x={-48} y={-94} width={96} height={180} rx={8} fill="#5A8AE0" /><rect x={-34} y={-70} width={68} height={14} rx={7} fill="#FFFFFF" opacity={0.6} /></g>
    <g transform={`translate(${variant ? 560 : 520} 1500) rotate(${variant ? -8 : 14})`}><rect x={-150} y={-9} width={260} height={18} fill={MUST} stroke={INK} strokeWidth={4} /><path d="M110 -9 L150 0 L110 9 Z" fill="#F2D8B0" stroke={INK} strokeWidth={3} /><rect x={-170} y={-9} width={24} height={18} fill="#E8735A" stroke={INK} strokeWidth={3} /></g>
    {[0, 1, 2].map((k) => <rect key={k} x={140 + k * 34} y={1420 - k * 12} width={14} height={52} rx={7} fill={BIRCH[1]} stroke={INK} strokeWidth={3} transform={`rotate(${20 + k * 25} ${147 + k * 34} ${1446 - k * 12})`} />)}
  </g>
)

// ============================================================ HOOK — the floor, the manual, saving money, IKEA's job for free (s1–s4)
const IkHook: React.FC<PieceProps> = ({ f, c }) => {
  const floor1 = c('s1:floor'), s1 = c('s1'), manual = c('s1:manual'), screws = c('s1:screws'), s2 = c('s2'), saving = c('s2:saving'), s3 = c('s3'), job = c('s3:job'), free = c('s3:free'), saved = c('s3:saved'), costs = c('s3:costs'), s4 = c('s4'), secret = c('s4:secret'), box4 = c('s4:box')
  const shot = cut(f, [[s1, 'floor'], [manual, 'manual'], [s2, 'saving'], [s3, 'job'], [free, 'free'], [s4, 'secret']])
  if (shot === 'floor') {
    // # Saturday on the floor: boards everywhere, the open box, you on a cushion scratching your head, the clock ticking on
    return <Shot cam={{ x: 540, y: lerp(980, 940, easeInOut(span(f, s1, s1 + 80))), z: 1.06 }}>
      <Room id="h1" />
      <Clock x={330} y={500} s={0.8} h={lerp(2, 4.5, easeInOut(span(f, s1, manual)))} />
      <FlatBox x={860} y={1200} s={0.7} r={-8} open={1} />
      <Board x={340} y={1470} w={420} h={40} r={-6} /><Board x={720} y={1520} w={360} h={36} r={8} /><Board x={260} y={1600} w={60} h={340} r={84} /><Board x={820} y={1650} w={320} h={34} r={-3} />
      <Bookcase x={760} y={1440} s={0.55} p={0.3} />
      <Cast who="hero" pose={act(f, [[s1, 'reachDown', 'thinking'], [floor1, 'scratchHead', 'worried']])} at={P(500, 1600, 1.0)} f={f} />
      <ScrewBag x={640} y={1660} s={0.5} r={14} />
      {[0, 1, 2, 3, 4].map((k) => <Screw key={k} x={420 + k * 60} y={1700 + (k % 2) * 20} r={k * 70} s={0.9} />)}
      <Grade id="h1-g" tint="#FFD9A0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'manual') {
    // # the manual and the tiny screws: a big close-up, your hand with the hex key over a wordless page, screws spilling
    return <Shot cam={still()}>
      <WoodFloor y={0} a="#D9A86C" b="#C08E52" /><FloorClutter />
      <LightPool id="h2-l" x={540} y={820} rx={560} ry={460} color="#FFE6B0" o={0.35} />
      <Manual x={540} y={760} s={1.9} r={-4} step={7} mess={f >= manual + 20} />
      <ScrewBag x={260} y={1260} s={1.2} r={-18} torn={on(f, screws, 8)} />
      {Array.from({ length: 9 }, (_, k) => <Screw key={k} x={lerp(300, 420 + (k % 3) * 160, on(f, screws + k, 14))} y={lerp(1240, 1320 + Math.floor(k / 3) * 70, on(f, screws + k, 14))} r={k * 40} s={1.6} />)}
      <BigHand x={lerp(900, 780, on(f, manual, 14))} y={1180} rot={-20} grip />
      <HexKey x={lerp(840, 720, on(f, manual, 14))} y={1100} r={-30} s={1.6} />
      <Grade id="h2-g" tint="#FFD9A0" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'saving') {
    // # it felt like saving money: you drop a coin into your piggy bank beside the half-built bookcase, pleased
    const drop = on(f, saving, 14)
    return <Shot cam={still()}>
      <Room id="h3" />
      <Bookcase x={300} y={1520} s={0.95} p={0.6} />
      <g transform="translate(760 1500)"><rect x={-150} y={-30} width={300} height={30} rx={6} fill="#6A4A30" stroke={INK} strokeWidth={5} /><rect x={-130} y={0} width={20} height={130} fill="#6A4A30" /><rect x={110} y={0} width={20} height={130} fill="#6A4A30" /><Piggy x={0} y={-30} s={0.9} /></g>
      <g transform={`translate(${lerp(640, 735, drop)} ${lerp(1100, 1330, drop)})`} opacity={1 - on(f, saving + 14, 4)}><circle r={30} fill="#F7CC4A" stroke={INK} strokeWidth={5} /></g>
      <Cast who="hero" pose={act(f, [[s2, 'offer', 'smiling'], [saving + 14, 'confident', 'smug']])} at={P(560, 1640, 1.0)} f={f} />
      <Grade id="h3-g" tint="#FFD9A0" tintO={0.08} vig={0.42} />
    </Shot>
  }
  if (shot === 'job') {
    // # but you just did IKEA's job: the store worker leans back with a coffee while YOU do the building at his bench
    return <Shot cam={still()}>
      <StoreHall id="h4h" floorY={1000} />
      <Racks x={60} y={960} w={960} rows={5} cols={4} s={1} />
      <text x={540} y={1060} textAnchor="middle" fill="#8A96A4" style={BB(48, 8)}>STAFF ONLY</text>
      <g transform="translate(960 1000)"><rect x={-50} y={-40} width={100} height={40} fill="#B8823A" stroke={INK} strokeWidth={4} /><rect x={-40} y={-90} width={80} height={50} rx={3} fill={KRAFT[0]} stroke={INK} strokeWidth={3} /></g>
      <rect x={120} y={1300} width={520} height={30} fill="#8A6A4A" stroke={INK} strokeWidth={5} /><rect x={140} y={1330} width={24} height={300} fill="#6A4A30" /><rect x={596} y={1330} width={24} height={300} fill="#6A4A30" />
      <Bookcase x={380} y={1300} s={0.6} p={lerp(0.3, 0.7, span(f, s3, free))} />
      <Cast who="hero" pose={act(f, [[s3, 'reachDown', 'worried'], [job, 'push', 'worried']])} at={P(250, 1660, 0.95)} f={f} />
      <g transform="translate(880 1620)"><rect x={-70} y={-160} width={140} height={20} fill="#C8643A" stroke={INK} strokeWidth={4} /><rect x={-60} y={-140} width={14} height={140} fill="#7A4A2A" /><rect x={46} y={-140} width={14} height={140} fill="#7A4A2A" /></g>
      <Cast who="ikStaff" pose={act(f, [[s3, 'relax', 'smiling']])} at={P(860, 1660, 0.95)} f={f} flip />
      <Grade id="h4-g" tint="#D8E8FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'free') {
    // # for free, and saved them some costs: your pay envelope opens on $0, while the store's COSTS tag shrinks behind
    const op = on(f, free, 10), shrink = easeOut(span(f, saved, costs + 16))
    return <Shot cam={still()}>
      <Sky id="h5" top="#9AD4F2" bottom="#FFEFD0" h={1240} /><Cloud x={230} y={260} /><Cloud x={860} y={360} s={0.8} />
      <StoreFront x={540} y={1240} s={1.05} />
      <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#8A929E" />{[0, 1, 2].map((k) => <rect key={k} x={140 + k * 330} y={1300} width={14} height={140} fill="#F4EEDF" transform={`skewX(-20)`} />)}
      <g transform={`translate(780 ${lerp(560, 600, shrink)}) scale(${lerp(1.3, 0.5, shrink)})`}><Tag x={0} y={0} text="COSTS" c="#FF8A7A" /></g>
      <g transform="translate(330 1460)">
        <rect x={-200} y={-120} width={400} height={240} rx={14} fill="#FFFDF6" stroke={INK} strokeWidth={7} />
        <path d={`M-200 -120 L0 ${lerp(10, -260, op)} L200 -120`} fill="#F4EEDF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <g opacity={op} transform={`translate(0 ${lerp(0, -150, op)})`}><rect x={-150} y={-70} width={300} height={130} rx={10} fill="#BFE6C8" stroke={INK} strokeWidth={5} /><text y={36} textAnchor="middle" fill={INK} style={BB(110)}>$0</text></g>
      </g>
      <Cast who="hero" pose={act(f, [[free, 'shrug', 'shocked']])} at={P(700, 1720, 0.85)} f={f} />
      <Grade id="h5-g" tint="#FFE8C0" tintO={0.06} vig={0.38} />
    </Shot>
  }
  // # here's the secret behind the flat box: the box on a pedestal under a spotlight, its lid lifting, light pouring out
  const lift = on(f, box4 - 4, 14)
  return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.08, easeInOut(span(f, s4, s4 + 60))) }}>
    <rect width={SW} height={SH} fill="#2E3A5E" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 90} y={0} width={60} height={1320} fill="#34426A" />)}<path d="M0 0 H300 Q240 600 300 1320 H0 Z" fill="#8A2A3A" stroke={INK} strokeWidth={6} /><path d="M1080 0 H780 Q840 600 780 1320 H1080 Z" fill="#8A2A3A" stroke={INK} strokeWidth={6} />{[60, 140, 220, 860, 940, 1020].map((x) => <path key={x} d={`M${x} 0 Q${x + 20} 660 ${x} 1320`} stroke="#6A1A2A" strokeWidth={14} fill="none" />)}<rect x={0} y={1320} width={SW} height={600} fill="#24304E" /><Cone id="h6-c" x={540} y0={0} y1={1500} w0={120} w1={760} color="#FFE6A0" o={0.3} />
    <rect x={300} y={1300} width={480} height={360} fill="#F4EEDF" stroke={INK} strokeWidth={7} /><rect x={270} y={1270} width={540} height={50} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <ellipse cx={540} cy={1680} rx={500} ry={70} fill="#1E2844" />
    <g opacity={lift}>{[-50, -25, 0, 25, 50].map((a) => <rect key={a} x={-10} y={-520} width={20} height={380} fill="#FFE46A" opacity={0.6} transform={`translate(540 1050) rotate(${a})`} />)}</g>
    <FlatBox x={540} y={1020} s={1.0} r={0} open={lift} />
    {[0, 1, 2].map((k) => <circle key={k} cx={300 + k * 240} cy={lerp(900, 640, on(f, secret + k * 4, 20))} r={10} fill="#FFF2A8" opacity={on(f, secret + k * 4, 8) * (1 - on(f, secret + 30 + k * 4, 14))} />)}
    <Grade id="h6-g" tint="#FFE6A0" tintO={0.04} vig={0.55} />
  </Shot>
}

// ============================================================ ACT 1 — the box (s5–s12)
const IkBox: React.FC<PieceProps> = ({ f, c }) => {
  const box5 = c('s5:box'), s5 = c('s5'), whole = c('s5:whole'), small = c('s5:small'), slide = c('s5:slide'), s6 = c('s6'), plan = c('s6:plan')
  const worker7 = c('s7:worker'), s7 = c('s7'), gillis = c('s7:gillis'), tried = c('s7:tried'), back7 = c('s7:back'), wouldnt = c("s7:wouldn't"), s8 = c('s8'), question = c('s8:question'), why = c('s8:why'), legs = c('s8:legs')
  const s9 = c('s9'), air = c('s9:air'), take = c('s9:take'), lies = c('s9:lies'), s10 = c('s10'), tight = c('s10:tight'), far = c('s10:far'), truck = c('s10:truck'), ware = c('s10:every#2')
  const s11 = c('s11'), less = c('s11:less'), lower = c('s11:lower'), s12 = c('s12'), home = c('s12:home'), so12 = c('s12:so'), delivery = c('s12:delivery')
  const shot = cut(f, [[s5, 'store'], [whole, 'lift'], [small, 'car'], [s6, 'plan'], [s7, 'street'], [tried, 'stuck'], [s8, 'think'], [why, 'legs'],
    [s9, 'air'], [take, 'flat'], [s10, 'stack'], [far, 'truck'], [ware, 'warehouse'], [s11, 'fewer'], [lower, 'price'], [s12, 'drive'], [so12, 'van']])
  const sepia = (id: string) => <Grade id={id} tint="#C89A5A" tintO={0.22} vig={0.5} />

  if (shot === 'store') {
    // # it starts at the store: the self-serve warehouse aisle, tall racks of flat boxes, you rolling in a trolley
    const w = easeInOut(span(f, s5, whole))
    return <Shot cam={still()}>
      <StoreHall id="b1h" />
      <Racks x={-40} y={1180} w={560} rows={6} cols={3} s={1} /><Racks x={560} y={1180} w={560} rows={6} cols={3} s={1} />
      <path d="M540 1180 L540 1920" stroke={MUST} strokeWidth={14} strokeDasharray="60 40" />
      <g transform="translate(140 1250)"><rect x={-90} y={-30} width={180} height={30} fill="#B8823A" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <rect key={k} x={-80 + k * 6} y={-30 - (k + 1) * 34} width={160 - k * 12} height={32} rx={3} fill={KRAFT[k % 2]} stroke={INK} strokeWidth={3} />)}</g>
      <Cast who="ikVolB" pose={act(f, [[s5, 'carry', 'neutral']])} at={P(110, 1300, 0.45)} f={f} /><Cast who="ikFriend" pose={act(f, [[s5, 'pointUp', 'thinking']])} at={P(700, 1260, 0.4)} f={f} />
      <Trolley x={lerp(300, 520, w)} y={1560} s={0.95}><FlatBox x={-20} y={-30} s={0.32} r={-90} /></Trolley>
      <Cast who="hero" pose={act(f, [[s5, 'push', 'neutral']])} at={P(lerp(500, 720, w), 1580, 1.0)} f={f} />
      <Cast who="ikStaff" pose={act(f, [[s5, 'idle', 'smiling']])} at={P(940, 1330, 0.6)} f={f} flip />
      <Grade id="b1-g" tint="#D8E8FF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'lift') {
    // # the whole bookcase comes in one flat box: you lift one box off the rack; the bookcase picture on its side
    return <Shot cam={still()}>
      <StoreHall id="b2h" floorY={1100} />
      <Racks x={-30} y={1100} w={1140} rows={5} cols={5} s={1} />
      <Bookcase x={850} y={1660} s={0.75} p={1} books={on(f, box5 - 6, 20)} />
      <Cast who="hero" pose={act(f, [[whole, 'reachUp', 'neutral'], [whole + 20, 'carry', 'smiling']])} at={P(420, 1680, 1.05)} f={f} />
      <FlatBox x={lerp(380, 440, on(f, whole + 20, 12))} y={lerp(1000, 1430, on(f, whole + 20, 12))} s={0.42} r={-90} />
      <path d="M560 1180 Q700 1100 760 1240" stroke={INK} strokeWidth={8} fill="none" strokeDasharray="18 16" opacity={on(f, whole + 26, 10)} />
      <Grade id="b2-g" tint="#D8E8FF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'car') {
    // # small enough to slide into your car: the car park, boot open, the box sliding in
    const sl = easeInOut(span(f, slide - 6, slide + 18))
    return <Shot cam={still()}>
      <Sky id="b3" /><Cloud x={260} y={300} /><Cloud x={820} y={420} s={0.7} />
      <StoreFront x={540} y={1060} s={0.75} />
      <rect x={0} y={1060} width={SW} height={SH - 1060} fill="#8A929E" />{[0, 1, 2, 3].map((k) => <rect key={k} x={80 + k * 280} y={1120} width={12} height={160} fill="#F4EEDF" />)}
      <Car x={130} y={1250} s={0.5} c="#5A8AE0" /><Car x={900} y={1260} s={0.5} c="#9CC0A2" flip />
      <g transform="translate(700 1290) scale(0.5)"><path d="M-80 -120 L80 -120 L60 -20 L-60 -20 Z" fill="none" stroke="#8A929E" strokeWidth={8} /><circle cx={-50} cy={0} r={14} fill="#2A2A30" /><circle cx={50} cy={0} r={14} fill="#2A2A30" /></g>
      <Car x={460} y={1600} s={1.0} c={CORAL} open={on(f, small, 10)} />
      <FlatBox x={lerp(960, 730, sl)} y={lerp(1300, 1400, sl)} s={0.4} r={lerp(-10, -88, sl)} />
      <Cast who="hero" pose={act(f, [[small, 'push', 'smiling']])} at={P(lerp(1040, 930, sl), 1700, 0.9)} f={f} flip />
      <Grade id="b3-g" tint="#FFE8C0" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'plan') {
    // # that box is where the plan begins: the box on your table and, rising out of it, the old sepia photo of where it began
    const up = on(f, plan - 6, 16)
    return <Shot cam={still()}>
      <Room id="b4" />
      <g transform="translate(540 1480)"><rect x={-300} y={-30} width={600} height={34} rx={6} fill="#6A4A30" stroke={INK} strokeWidth={5} /><rect x={-270} y={4} width={22} height={200} fill="#6A4A30" /><rect x={248} y={4} width={22} height={200} fill="#6A4A30" /></g>
      <FlatBox x={540} y={1420} s={0.5} r={-90} w={300} h={520} d={30} />
      <g transform={`translate(540 ${lerp(1300, 860, up)}) rotate(${lerp(0, -4, up)}) scale(${lerp(0.2, 1, up)})`} opacity={up}>
        <rect x={-340} y={-260} width={680} height={520} fill="#FFF6E4" stroke={INK} strokeWidth={8} /><rect x={-310} y={-230} width={620} height={400} fill="#D8B88A" />
        <rect x={-310} y={70} width={620} height={100} fill="#B8966A" /><g transform="translate(-40 150) scale(0.5)"><Car50 x={0} y={0} c="#8A7A5A" /></g>
        <g transform="translate(210 110) scale(0.42)"><Table50 x={0} y={0} /></g>
        <text x={0} y={232} textAnchor="middle" fill="#7A5A3A" style={IN(34, 600)}>SWEDEN</text></g>
      <Grade id="b4-g" tint="#FFD9A0" tintO={0.08} vig={0.45} />
    </Shot>
  }
  if (shot === 'street') {
    // # the 1950s: a sepia Swedish street; Gillis Lundgren beside his rounded car with the table he must deliver
    return <Shot cam={still()}>
      <Street50 id="b5" />
      <Car50 x={360} y={1640} s={1.0} c="#7A9A8A" />
      <Table50 x={820} y={1460} s={0.75} />
      <Cast who="ikGillis" pose={act(f, [[s7, 'idle', 'neutral'], [worker7, 'waveA', 'smiling', 'waveB', 10], [gillis, 'present', 'smiling']])} at={P(840, 1720, 0.9)} f={f} flip />
      {sepia('b5-g')}
    </Shot>
  }
  if (shot === 'stuck') {
    // # it wouldn't fit in his car: the table jammed in the boot, legs sticking out, Gillis pushing, worried
    const jam = easeInOut(span(f, tried, wouldnt + 10))
    return <Shot cam={still()}>
      <Street50 id="b6" />
      <Car50 x={330} y={1660} s={1.1} c="#7A9A8A" open={1} />
      <g transform={`translate(${lerp(820, 660, jam)} ${lerp(1380, 1360, jam)}) rotate(${lerp(0, -18 + 4 * Math.min(1, on(f, wouldnt, 6)), jam)})`}><Table50 x={0} y={0} s={0.8} /></g>
      <Cast who="ikGillis" pose={act(f, [[tried, 'push', 'neutral'], [back7, 'push', 'thinking'], [wouldnt, 'push', 'worried']])} at={P(lerp(1000, 880, jam), 1720, 0.9)} f={f} flip />
      {sepia('b6-g')}
    </Shot>
  }
  if (shot === 'think') {
    // # so he asked a simple question: Gillis beside the stuck table, hand on chin, a light bulb switching on
    return <Shot cam={still()}>
      <Street50 id="b7" />
      <Table50 x={330} y={1500} s={0.9} />
      <Cast who="ikGillis" pose={act(f, [[s8, 'think', 'thinking'], [question, 'pointUp', 'smiling']])} at={P(760, 1720, 1.0)} f={f} flip />
      <Bulb x={600} y={880} o={on(f, question, 10)} s={0.8} />
      {sepia('b7-g')}
    </Shot>
  }
  if (shot === 'legs') {
    // # why not take the legs off? the legs come off one by one and lie on the cobbles beside the flat top
    return <Shot cam={still()}>
      <Street50 id="b8" />
      <Table50 x={420} y={1400} s={1.2} legs={1 - easeInOut(span(f, why + 4, legs + 10))} />
      <Cast who="ikGillis" pose={act(f, [[why, 'reachDown', 'smiling'], [legs + 8, 'taDa', 'smiling']])} at={P(860, 1720, 0.95)} f={f} flip />
      {sepia('b8-g')}
    </Shot>
  }
  if (shot === 'air') {
    // # a built table is mostly empty air: the table in a studio, the space under it filled with pale blue "air"
    const a = on(f, air - 6, 14)
    return <Shot cam={still()}>
      <Workshop id="b9" />
      <rect x={210} y={980} width={660} height={480} fill="#9AD4F2" opacity={0.45 * a} stroke="#3A8AC8" strokeWidth={6} strokeDasharray="26 18" />
      {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={260 + (k * 67) % 580} cy={1040 + (k * 113) % 380} r={10 + (k % 3) * 6} fill="#FFFFFF" opacity={0.7 * a} />)}
      <Table50 x={540} y={980} s={1.6} />
      <Grade id="b9-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'flat') {
    // # take it apart, and it lies flat: top + four legs slide down into one thin box
    const t = easeInOut(span(f, take, lies + 6))
    return <Shot cam={still()}>
      <Workshop id="b10" />
      <g transform={`translate(540 ${lerp(980, 1380, t)}) scale(${lerp(1.6, 1.2, t)})`}><Table50 x={0} y={0} legs={1 - clamp01(t * 2)} /></g>
      <g opacity={on(f, lies - 4, 8)}><FlatBox x={540} y={1430} s={1} r={-90} w={110} h={720} d={20} pic="table" /></g>
      <Grade id="b10-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'stack') {
    // # flat boxes stack tight: left, three built tables in a wobbly heap; right, a neat tall stack of flat boxes
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8EEF4" /><g opacity={0.45}><Racks x={-30} y={1500} w={1140} rows={9} cols={5} s={1} /></g><rect x={0} y={1500} width={SW} height={SH - 1500} fill="#B8C0C8" /><path d="M540 300 V1500" stroke="#C8D0DA" strokeWidth={10} strokeDasharray="30 20" />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${270 + (k - 1) * 30} ${1300 - k * 190}) rotate(${(k - 1) * 9}) scale(0.62)`}><Table50 x={0} y={0} /></g>)}
      {Array.from({ length: 12 }, (_, k) => <g key={k} opacity={on(f, tight - 12 + k * 2, 6)}><rect x={640} y={1440 - k * 72} width={340} height={64} rx={4} fill={KRAFT[k % 2]} stroke={INK} strokeWidth={4} /></g>)}
      <Grade id="b11-g" tint="#D8E8FF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'truck') {
    // # far more fit into every truck: a lorry, side cut away, packed wall to wall with flat boxes
    return <Shot cam={still()}>
      <Sky id="b12" /><Cloud x={300} y={360} /><Tree x={940} y={1180} s={0.8} /><Tree x={120} y={1200} s={0.7} c="#4E9A5A" />
      <Road y={1180} />
      <Truck x={500} y={1640} s={1.0} load="flat" fill={on(f, far, 30)} />
      <Grade id="b12-g" tint="#FFE8C0" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'warehouse') {
    // # and every warehouse: towering racks filled to the roof, a forklift lifting a pallet of boxes
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#C8D0DA" /><rect x={0} y={0} width={SW} height={90} fill="#AEB8C4" />
      <Racks x={-20} y={1500} w={1120} rows={8} cols={5} s={1} full={lerp(0.6, 1, on(f, ware, 24))} />
      <rect x={0} y={1500} width={SW} height={SH - 1500} fill="#9AA4B0" />
      <g transform="translate(720 1760)"><rect x={-160} y={-150} width={240} height={130} rx={12} fill={MUST} stroke={INK} strokeWidth={6} /><rect x={-150} y={-260} width={10} height={120} fill={INK} /><rect x={20} y={-260} width={10} height={120} fill={INK} /><rect x={-150} y={-268} width={180} height={12} fill={INK} />
        <rect x={80} y={-340 + 100 * (1 - on(f, ware, 20))} width={14} height={340} fill="#5A6270" /><rect x={94} y={-140 + 100 * (1 - on(f, ware, 20)) - 120} width={120} height={10} fill="#5A6270" />
        <rect x={100} y={-140 + 100 * (1 - on(f, ware, 20)) - 210} width={110} height={90} fill={KRAFT[1]} stroke={INK} strokeWidth={4} />
        {[-110, 40].map((wx) => <circle key={wx} cx={wx} cy={-10} r={34} fill="#2A2A30" stroke={INK} strokeWidth={5} />)}</g>
      <Grade id="b13-g" tint="#D8E8FF" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'fewer') {
    // # fewer trucks, less storage: three lorries on the road become one; the giant warehouse behind shrinks to a small one
    const go = on(f, s11 + 4, 12), sh = easeInOut(span(f, less - 4, less + 14))
    return <Shot cam={still()}>
      <Sky id="b14" /><Cloud x={800} y={260} s={0.8} />
      <g transform={`translate(540 1180) scale(${lerp(1, 0.5, sh)} ${lerp(1, 0.6, sh)})`}><rect x={-460} y={-540} width={920} height={540} fill="#C8D0DA" stroke={INK} strokeWidth={8} /><path d="M-460 -540 L0 -660 L460 -540 Z" fill="#AEB8C4" stroke={INK} strokeWidth={8} />
        {[-300, -100, 100, 300].map((dx) => <rect key={dx} x={dx - 70} y={-220} width={140} height={220} fill="#8A96A4" stroke={INK} strokeWidth={5} />)}</g>
      <Road y={1180} />
      {[0, 1, 2].map((k) => <g key={k} opacity={k === 1 ? 1 : 1 - go}><Truck x={k === 1 ? 540 : k === 0 ? -80 : 1160} y={1520 + (k === 1 ? 140 : 0)} s={0.56} load="flat" /></g>)}
      <Grade id="b14-g" tint="#FFE8C0" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'price') {
    // # lower prices: a store shelf, the yellow price tag swinging down a notch; you smile
    const d = on(f, lower, 14)
    return <Shot cam={still()}>
      <StoreHall id="b15h" floorY={1100} /><Racks x={-30} y={1100} w={1140} rows={5} cols={5} s={1} />
      <g transform="translate(900 1200)"><Trolley x={0} y={300} s={0.7}><FlatBox x={0} y={-20} s={0.3} r={-90} /></Trolley></g>
      <g transform={`translate(560 ${lerp(820, 1000, d)}) rotate(${lerp(-6, 8, d)})`}><Tag x={0} y={0} s={1.5} text="PRICE" /></g>
      <path d={`M840 ${lerp(760, 940, d)} v140 m-40 -50 l40 50 l40 -50`} stroke="#2EB06A" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={d} />
      <Cast who="hero" pose={act(f, [[lower, 'idle', 'neutral'], [lower + 10, 'thumbsUp', 'smiling']])} at={P(300, 1700, 1.0)} f={f} />
      <Grade id="b15-g" tint="#D8E8FF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'drive') {
    // # and you drove it home yourself: your car on the road, the box in the boot, your house ahead
    const t = easeInOut(span(f, s12, so12 + 4))
    return <Shot cam={still()}>
      <Sky id="b16" top="#FFC88A" bottom="#FFE8C0" /><Cloud x={260} y={300} />
      <g transform="translate(860 1180)"><rect x={-170} y={-280} width={340} height={280} fill="#F4EEDF" stroke={INK} strokeWidth={7} /><path d="M-200 -280 L0 -440 L200 -280 Z" fill={CORAL} stroke={INK} strokeWidth={7} /><rect x={-40} y={-140} width={80} height={140} fill={TEAL} stroke={INK} strokeWidth={5} /><rect x={-140} y={-220} width={70} height={70} fill="#BFE2F2" stroke={INK} strokeWidth={4} /></g>
      <Tree x={120} y={1180} s={0.9} /><Tree x={600} y={1180} s={0.6} c="#4E9A5A" />
      <Road y={1180} />
      <Car x={lerp(-120, 520, t)} y={1560} s={0.95} c={CORAL} />
      <g transform={`translate(${lerp(-120, 520, t) + 250} 1360) rotate(-90)`}><FlatBox x={0} y={0} s={0.26} /></g>
      <Grade id="b16-g" tint="#FFD9A0" tintO={0.07} vig={0.38} />
    </Shot>
  }
  // # so IKEA didn't even pay for delivery: the delivery depot, the van parked, its driver shrugging, the coins kept
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#C8D0DA" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={4} height={1380} fill="#B8C0CA" />)}
    <rect x={0} y={300} width={SW} height={40} fill="#3A6AC8" stroke={INK} strokeWidth={4} /><text x={540} y={334} textAnchor="middle" fill="#FFFFFF" style={BB(40, 10)}>DELIVERY DEPOT · BAY 3</text>
    <rect x={120} y={500} width={840} height={880} fill="#8A96A4" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={140} y={520 + k * 70} width={800} height={10} fill="#7A8694" />)}
    <rect x={0} y={1380} width={SW} height={SH - 1380} fill="#9AA4B0" /><rect x={0} y={1420} width={SW} height={12} fill={MUST} />
    {[60, 1010].map((cx) => <g key={cx} transform={`translate(${cx} 1500)`}><path d="M-34 0 L34 0 L12 -110 L-12 -110 Z" fill="#F28C1E" stroke={INK} strokeWidth={4} /><rect x={-24} y={-70} width={48} height={14} fill="#FFFFFF" /></g>)}
    <g transform="translate(980 1380)"><rect x={-90} y={-24} width={180} height={24} fill="#B8823A" stroke={INK} strokeWidth={4} />{[0, 1].map((k) => <rect key={k} x={-80} y={-24 - (k + 1) * 60} width={160} height={58} rx={3} fill={KRAFT[k]} stroke={INK} strokeWidth={3} />)}</g>
    <g transform="translate(440 1640)"><rect x={-300} y={-380} width={460} height={340} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M160 -300 L260 -300 L320 -180 L320 -40 L160 -40 Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M180 -280 L250 -280 L290 -190 L180 -190 Z" fill="#BFE2F2" stroke={INK} strokeWidth={5} />
      <text x={-70} y={-200} textAnchor="middle" fill="#3A6AC8" style={BB(64)}>DELIVERY</text>{[-200, 220].map((wx) => <circle key={wx} cx={wx} cy={-30} r={48} fill="#2A2A30" stroke={INK} strokeWidth={6} />)}</g>
    <g opacity={on(f, delivery, 10)}><Coins x={990} y={1560} n={lerp(2, 6, on(f, delivery, 20))} s={0.8} /></g>
    <Cast who="ikWorker" pose={act(f, [[so12, 'shrug', 'neutral']])} at={P(800, 1760, 0.85)} f={f} flip />
    <Grade id="b17-g" tint="#D8E8FF" tintO={0.04} vig={0.4} />
  </Shot>
}

// ============================================================ ACT 2 — the build: your Saturday for their worker (s13–s17)
const IkBuild: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), rip = c('s13:ripping'), screws13 = c('s13:screws'), s14 = c('s14'), two = c('s14:another'), job = c('s14:job'), worker = c('s14:worker')
  const s15 = c('s15'), paid = c('s15:paid'), time = c('s15:time'), price = c('s15:price'), s16 = c('s16'), sat = c('s16:saturday'), money16 = c('s16:money')
  const s17 = c('s17'), saved17 = c('s17:saved'), but = c('s17:but'), half = c('s17:half')
  const shot = cut(f, [[s13, 'rip'], [s14, 'clock'], [job, 'factory'], [s15, 'wage'], [s16, 'till'], [s17, 'office'], [but, 'half']])

  if (shot === 'rip') {
    // # back on your floor, you rip open the bag of screws: the bag bursts, screws fly across the rug
    const burst = on(f, rip + 4, 16)
    return <Shot cam={still()}>
      <Room id="d1" />
      <FlatBox x={860} y={1200} s={0.7} r={-8} open={1} /><Board x={300} y={1520} w={420} h={40} r={-6} /><Board x={780} y={1600} w={340} h={36} r={6} />
      <Cast who="hero" pose={act(f, [[s13, 'pull', 'neutral'], [rip, 'shock', 'shocked']])} at={P(500, 1620, 1.0)} f={f} />
      {Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2, d = 120 + (k % 4) * 60
        return <Screw key={k} x={560 + Math.cos(a) * d * burst} y={1160 + Math.sin(a) * d * burst * 0.8 + 260 * burst * burst} r={k * 50} s={1.1} /> })}
      <Grade id="d1-g" tint="#FFD9A0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'clock') {
    // # hour one, hour two: the wall clock jumps an hour at each word while the bookcase grows on the floor
    const h = 1 + on(f, s14, 10) + on(f, two, 10)
    return <Shot cam={still()}>
      <Room id="d3" />
      <Clock x={330} y={500} s={1.1} h={h + 0.5} />
      <Bookcase x={720} y={1520} s={0.95} p={lerp(0.35, 0.75, span(f, s14, job))} />
      <Cast who="hero" pose={act(f, [[s14, 'push', 'worried'], [two, 'reachDown', 'worried']])} at={P(400, 1660, 1.0)} f={f} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${310 + k * 30} ${1000 - k * 20} q10 26 0 40`} stroke="#7ACCF0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={on(f, two + k * 3, 6)} />)}
      <Grade id="d3-g" tint="#FFC890" tintO={0.09} vig={0.42} />
    </Shot>
  }
  if (shot === 'factory') {
    // # a job a factory worker would normally do: a furniture factory line, bookcases rolling past, a worker fitting shelves
    return <Shot cam={still()}>
      <FactorySet /><Conveyor y={1260} />
      <Cast who="ikWorker" pose={act(f, [[job, 'carry', 'neutral']])} at={P(150, 1460, 0.5)} f={f} seed={7} />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${lerp(180 + k * 360, 300 + k * 360, span(f, job, job + 60))} 1260) scale(0.55)`}><Bookcase x={0} y={0} p={k === 1 ? lerp(0.6, 1, on(f, worker, 16)) : 1} /></g>)}
      <Cast who="ikWorker" pose={act(f, [[job, 'push', 'neutral'], [worker, 'reachDown', 'smiling']])} at={P(560, 1760, 0.95)} f={f} />
      <Grade id="d4-g" tint="#D8E8FF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'wage') {
    // # if IKEA paid someone to build it: the worker is paid at the pay window, and that time lands on the price tag
    const pay = on(f, paid, 12), grow = easeOut(span(f, price - 6, price + 14))
    return <Shot cam={still()}>
      <FactorySet />
      <rect x={80} y={560} width={460} height={620} fill="#8A96A4" stroke={INK} strokeWidth={7} /><rect x={130} y={680} width={360} height={260} fill="#BFE2F2" stroke={INK} strokeWidth={6} /><rect x={110} y={940} width={400} height={30} fill="#5A6270" />
      <text x={310} y={640} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>WAGES</text>
      <g transform={`translate(${lerp(300, 420, pay)} ${lerp(930, 1050, pay)})`} opacity={pay}><rect x={-60} y={-30} width={120} height={60} rx={6} fill="#5AA86A" stroke={INK} strokeWidth={4} /><circle r={14} fill="#8ACB8A" /></g>
      <Clock x={800} y={480} s={0.7} h={lerp(9, 12, span(f, s15, time + 10))} />
      <g transform={`translate(780 ${880}) rotate(-6) scale(${lerp(0.9, 1.45, grow)})`}><Tag x={0} y={0} text={grow > 0.5 ? 'PRICE +' : 'PRICE'} /></g>
      <Cast who="ikWorker" pose={act(f, [[s15, 'idle', 'neutral'], [paid, 'receive', 'smiling']])} at={P(440, 1720, 0.95)} f={f} flip />
      <Grade id="d5-g" tint="#D8E8FF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'till') {
    // # you paid with your Saturday, not your money: at the till you hand over a calendar page marked SAT; your wallet stays shut
    const give = on(f, sat - 4, 14)
    return <Shot cam={still()}>
      <StoreHall id="d6h" floorY={1000} /><Racks x={-30} y={900} w={1140} rows={4} cols={5} s={1} />
      <g transform="translate(100 1000)"><rect x={-60} y={-180} width={120} height={180} rx={6} fill="#E8EEF4" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <rect key={k} x={-50} y={-170 + k * 56} width={100} height={46} fill={['#F2B83A', '#E8735A', '#3EAE9E'][k]} stroke={INK} strokeWidth={3} />)}</g>
      <Cast who="ikStaff" pose={act(f, [[s16, 'idle', 'smiling'], [sat + 6, 'receive', 'smiling']])} at={P(900, 1440, 0.8)} f={f} flip />
      <rect x={560} y={1250} width={520} height={420} fill="#2E66C8" stroke={INK} strokeWidth={7} /><rect x={560} y={1220} width={520} height={44} fill={MUST} stroke={INK} strokeWidth={6} /><rect x={640} y={1110} width={160} height={110} rx={10} fill="#3A3E48" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${lerp(430, 640, give)} ${lerp(1120, 1080, give)}) rotate(${lerp(-8, 4, give)})`}><rect x={-80} y={-90} width={160} height={180} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-80} y={-90} width={160} height={50} rx={8} fill={CORAL} /><text y={-50} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>SAT</text><text y={60} textAnchor="middle" fill={INK} style={BB(90)}>6</text></g>
      <g transform="translate(300 1380)" opacity={on(f, money16 - 6, 8)}><rect x={-70} y={-46} width={140} height={92} rx={14} fill="#6A4A30" stroke={INK} strokeWidth={5} /><rect x={-70} y={-46} width={140} height={30} rx={10} fill="#8A6A4A" /><path d="M-100 -80 L100 80 M100 -80 L-100 80" stroke="#E0483C" strokeWidth={14} strokeLinecap="round" opacity={0.85} /></g>
      <Cast who="hero" pose={act(f, [[s16, 'idle', 'neutral'], [sat - 4, 'offer', 'smiling']])} at={P(300, 1700, 1.0)} f={f} />
      <Grade id="d6-g" tint="#D8E8FF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'office') {
    // # so far, it looks like IKEA just saved money: the store office, coins stacking up on the desk, the staffer counting
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6CE" /><rect x={0} y={0} width={SW} height={1300} fill="#E2D2B2" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={55} height={1300} fill="#D8C6A2" />)}
      <rect x={640} y={260} width={320} height={380} rx={10} fill="#BFE2F2" stroke="#FFFFFF" strokeWidth={14} />
      <g transform="translate(200 360)"><rect x={-100} y={-120} width={200} height={240} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-100} y={-120} width={200} height={50} fill={CORAL} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-86 + (k % 4) * 46} y={-56 + Math.floor(k / 4) * 54} width={36} height={40} fill={k === 5 ? '#FFE06A' : '#F4EEDF'} />)}</g>
      <g transform="translate(110 1300)"><rect x={-90} y={-420} width={180} height={420} fill="#8A96A4" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((k) => <g key={k}><rect x={-76} y={-404 + k * 136} width={152} height={124} fill="#A8B4C2" stroke={INK} strokeWidth={3} /><rect x={-24} y={-350 + k * 136} width={48} height={12} rx={6} fill="#5A6270" /></g>)}</g>
      <Plant x={1010} y={1300} s={0.8} />
      <Racks x={680} y={600} w={240} rows={2} cols={2} s={1} />
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#A88A62" />
      <rect x={120} y={1280} width={840} height={40} fill="#6A4A30" stroke={INK} strokeWidth={6} /><rect x={150} y={1320} width={30} height={320} fill="#5A3E28" /><rect x={900} y={1320} width={30} height={320} fill="#5A3E28" />
      <g transform="translate(860 1280)"><rect x={-60} y={-60} width={120} height={8} fill="#5A6270" /><path d="M-6 -60 L20 -170 L80 -150" stroke="#5A6270" strokeWidth={8} fill="none" /><path d="M60 -170 L120 -140 L90 -110 Z" fill={MUST} stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(220 1280)"><rect x={-50} y={-60} width={100} height={60} rx={4} fill="#3A3E48" stroke={INK} strokeWidth={4} /><rect x={-60} y={-4} width={120} height={8} rx={3} fill="#5A6270" /></g>
      {[0, 1, 2, 3].map((k) => <Coins key={k} x={340 + k * 120} y={1270} n={lerp(1, 4 + k, on(f, saved17 - 10 + k * 4, 16))} s={0.8} />)}
      <Cast who="ikStaff" pose={act(f, [[s17, POSE_X.rubA], [saved17, POSE_X.rubB, 'smug', POSE_X.rubA, 14]])} at={P(760, 1600, 0.95)} f={f} flip />
      <Grade id="d7-g" tint="#FFD9A0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  // # but that's only half the plan: half a bookcase stands built; the other half is only a dotted outline
  return <Shot cam={still()}>
    <Room id="d8" light={0.6} />
    <g opacity={on(f, half - 4, 10)}><rect x={540} y={760} width={180} height={720} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="26 18" /><text x={630} y={1160} textAnchor="middle" fill="#FFFFFF" style={BB(160)}>?</text></g>
    <g><defs><clipPath id="d8-c"><rect x={0} y={0} width={540} height={SH} /></clipPath></defs><g clipPath="url(#d8-c)"><Bookcase x={540} y={1480} s={1.0} p={1} books={0.6} /></g></g>
    <Cast who="hero" pose={act(f, [[but, 'think', 'thinking']])} at={P(250, 1700, 0.95)} f={f} />
    <Grade id="d8-g" tint="#C8D8FF" tintO={0.08} vig={0.5} />
  </Shot>
}

const Lab: React.FC<{ id: string }> = ({ id }) => (
  <g><Grad id={id} top="#EAF2F6" bottom="#D8E4EC" h={1320} />
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 9 }, (_, k) => <rect key={`${r}-${k}`} x={k * 120 + (r % 2) * 60 - 60} y={640 + r * 85} width={116} height={81} fill={(r + k) % 3 ? '#E2EBF1' : '#D6E2EA'} />))}
    <rect x={0} y={1000} width={SW} height={320} fill="#9AB0C0" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={20 + k * 214} y={1030} width={194} height={270} rx={6} fill="#B4C8D6" stroke={INK} strokeWidth={4} /><rect x={100 + k * 214} y={1150} width={34} height={12} rx={6} fill="#5A6A7A" /></g>)}
    <rect x={0} y={984} width={SW} height={22} fill="#EEF2F6" stroke={INK} strokeWidth={4} />
    <rect x={660} y={700} width={380} height={14} fill="#8A6A4A" />{[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><rect x={680 + k * 60} y={720 - 50 - (k % 2) * 20} width={40} height={50 + (k % 2) * 20} rx={6} fill={['#9AD0F0', '#F2B83A', '#9AD0A0', '#E8735A', '#C8A8F0', '#9AD0F0'][k]} stroke={INK} strokeWidth={3} opacity={0.9} transform="translate(0 -20)" /></g>)}
    <g transform="translate(260 780)"><rect x={-110} y={-90} width={220} height={180} fill="#FFFDF6" stroke={INK} strokeWidth={5} /><StoreBox x={0} y={40} s={0.5} b={1} /><rect x={-80} y={-70} width={160} height={14} rx={7} fill="#C8D0DA" /></g>
    <rect x={80} y={240} width={560} height={360} rx={8} fill="#2E4A3E" stroke="#8A6A4A" strokeWidth={14} />{[0, 1, 2].map((k) => <path key={k} d={`M130 ${320 + k * 90} q80 -30 160 0 t160 0`} stroke="#E8F0E8" strokeWidth={5} fill="none" opacity={0.6} />)}
    <rect x={740} y={260} width={260} height={320} rx={8} fill="#BFE2F2" stroke="#FFFFFF" strokeWidth={14} /><path d="M870 260 V580" stroke="#FFFFFF" strokeWidth={8} />
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#B8C4CC" />{[0, 1, 2, 3].map((k) => <rect key={k} x={0} y={1360 + k * 120} width={SW} height={5} fill="#A4B0BA" />)}
  </g>
)
const Desk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 420 }) => (
  <g><rect x={x - w / 2} y={y} width={w} height={30} rx={4} fill="#F4F6F8" stroke={INK} strokeWidth={5} /><rect x={x - w / 2 + 20} y={y + 30} width={18} height={1520 - y} fill="#8A96A4" /><rect x={x + w / 2 - 38} y={y + 30} width={18} height={1520 - y} fill="#8A96A4" /></g>
)

// ============================================================ ACT 3 — the 2012 test (s18–s25)
const IkTest: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), y2012 = c('s18:twenty'), res = c('s18:researchers'), strange = c('s18:strange'), flat19 = c('s19:flat'), same19 = c('s19:same'), s19 = c('s19'), buildK = c('s19:build'), others = c('s19:others'), already = c('s19:already')
  const s20 = c('s20'), bid20 = c('s20:bid'), s21 = c('s21'), c48 = c('s21:forty'), s22 = c('s22'), c78 = c('s22:seventy'), thats = c("s22:that's"), p63 = c('s22:sixty'), same22 = c('s22:same')
  const s23 = c('s23'), effect = c('s23:effect'), when23 = c('s23:when'), hands = c('s23:hands'), value = c('s23:value'), s24 = c('s24'), couldnt = c("s24:couldn't"), love = c('s24:love'), s25 = c('s25'), finish = c('s25:finish')
  const shot = cut(f, [[s18, 'lab'], [y2012, 'campus'], [s19, 'build'], [others, 'given'], [s20, 'auction'], [s21, 'bid48'], [s22, 'bid78'], [thats, 'compare'], [s23, 'effect'], [when23, 'love'], [s24, 'catch'], [s25, 'finish']])

  if (shot === 'campus') {
    // # (owner 2026-12-03: line now ends 'back in 2012' — campus comes AFTER the lab) in 2012: a university building on a bright day, a 2012 banner on its front, students on the lawn
    return <Shot cam={still()}>
      <Sky id="t1" /><Cloud x={240} y={280} /><Cloud x={840} y={200} s={0.7} />
      <g transform="translate(540 1220)"><rect x={-420} y={-560} width={840} height={560} fill="#E8D8C0" stroke={INK} strokeWidth={8} /><path d="M-460 -560 L0 -760 L460 -560 Z" fill="#C8B49A" stroke={INK} strokeWidth={8} />
        {[-330, -190, -50, 90, 230, 370].map((cx) => <rect key={cx} x={cx - 26} y={-500} width={52} height={500} fill="#F4EEDF" stroke={INK} strokeWidth={5} />)}<rect x={-80} y={-220} width={160} height={220} fill="#6A4A30" stroke={INK} strokeWidth={6} /></g>
      <g transform={`translate(540 ${lerp(560, 640, on(f, y2012, 12))})`} opacity={on(f, y2012, 10)}><rect x={-200} y={-70} width={400} height={140} rx={10} fill={NAVY} stroke={INK} strokeWidth={6} /><text y={44} textAnchor="middle" fill="#FFFFFF" style={BB(124, 6)}>2012</text></g>
      <rect x={0} y={1220} width={SW} height={SH - 1220} fill="#7AB86A" /><path d="M440 1220 L640 1220 L860 1920 L220 1920 Z" fill="#E8DCC4" />
      <Tree x={110} y={1260} s={0.9} /><Tree x={980} y={1260} s={0.85} c="#4E9A5A" />
      {[300, 780].map((bx) => <g key={bx} transform={`translate(${bx} 1340)`}><rect x={-70} y={-40} width={140} height={14} fill="#8A6A4A" stroke={INK} strokeWidth={3} /><rect x={-70} y={-70} width={140} height={12} fill="#8A6A4A" stroke={INK} strokeWidth={3} /><rect x={-60} y={-26} width={8} height={30} fill="#3A3A34" /><rect x={52} y={-26} width={8} height={30} fill="#3A3A34" /></g>)}
      {[420, 660].map((lx) => <g key={lx}><rect x={lx - 5} y={1020} width={10} height={220} fill="#3A3A34" /><circle cx={lx} cy={1014} r={18} fill="#FFF2B8" stroke={INK} strokeWidth={3} /></g>)}
      <Cast who="ikLabB" pose={act(f, [[s18, 'phone', 'smiling']])} at={P(780, 1330, 0.4)} f={f} /><Cast who="ikFriend" pose={act(f, [[s18, 'talk', 'smiling']])} at={P(320, 1320, 0.4)} f={f} />
      <Cast who="ikVolA" pose={act(f, [[s18, 'walkA', 'smiling']])} at={P(220, 1600, 0.6)} f={f} /><Cast who="ikVolB" pose={act(f, [[s18, 'walkB', 'neutral']])} at={P(860, 1640, 0.6)} f={f} flip />
      <Grade id="t1-g" tint="#FFE8C0" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'lab') {
    // # three researchers tested something strange: three researchers in lab coats beside a table of flat storage-box kits
    return <Shot cam={still()}>
      <Lab id="t2" />
      <Desk x={540} y={1180} w={560} />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${380 + k * 160} 1170)`}><StoreBox x={0} y={0} s={0.7} b={0} /></g>)}
      <Cast who="ikLabA" pose={act(f, [[res, 'present', 'smiling']])} at={P(210, 1700, 0.95)} f={f} />
      <Cast who="ikLabB" pose={act(f, [[res + 6, 'think', 'thinking']])} at={P(540, 1720, 0.95)} f={f} />
      <Cast who="ikLabC" pose={act(f, [[res + 10, 'armsCrossed', 'smug'], [strange, 'point', 'smiling']])} at={P(870, 1700, 0.95)} f={f} flip />
      <Grade id="t2-g" tint="#E8F4FF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'build') {
    // # some people got a flat IKEA storage box to build: a volunteer at the desk putting the blue box together
    return <Shot cam={still()}>
      <Lab id="t3" />
      <Desk x={540} y={1240} w={620} />
      <StoreBox x={600} y={1230} s={1.3} b={easeInOut(span(f, buildK - 10, others - 4))} />
      <Manual x={330} y={1190} s={0.4} r={-6} step={2} />
      <Cast who="ikVolA" pose={act(f, [[s19, 'idle', 'neutral'], [flat19, 'reachDown', 'thinking'], [buildK, 'push', 'neutral']])} at={P(840, 1720, 1.0)} f={f} flip />
      <Cast who="ikLabA" pose={act(f, [[s19, 'armsCrossed', 'neutral']])} at={P(150, 1700, 0.8)} f={f} />
      <Grade id="t3-g" tint="#E8F4FF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'given') {
    // # others got the exact same box, already built: a researcher hands a second volunteer the finished box
    const hand = on(f, already - 8, 14)
    return <Shot cam={still()}>
      <Lab id="t4" />
      <Desk x={540} y={1300} w={520} />
      <g transform={`translate(${lerp(380, 640, hand)} ${lerp(1100, 1180, hand)})`}><StoreBox x={0} y={0} s={1.0} b={1} /></g>
      <Cast who="ikLabB" pose={act(f, [[others, 'idle', 'smiling'], [same19, 'offer', 'smiling']])} at={P(260, 1720, 0.95)} f={f} />
      <Cast who="ikVolB" pose={act(f, [[others, 'idle', 'neutral'], [already, 'receive', 'smiling']])} at={P(820, 1720, 0.95)} f={f} flip />
      <Grade id="t4-g" tint="#E8F4FF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'auction') {
    // # then everyone bid real money: both volunteers with bid paddles up, the two identical boxes on a plinth, real coins
    const up = on(f, bid20, 10)
    return <Shot cam={still()}>
      <Lab id="t5" />
      <rect x={340} y={1080} width={400} height={220} fill="#F4EEDF" stroke={INK} strokeWidth={6} />
      <StoreBox x={460} y={1070} s={0.8} b={1} /><StoreBox x={640} y={1070} s={0.8} b={1} />
      <Coins x={540} y={1420} n={4} s={0.8} />
      {[[180, 'ikVolA', false], [900, 'ikVolB', true]].map(([x, who, fl], k) => <g key={k}>
        <Cast who={who as string} pose={act(f, [[s20, 'idle', 'thinking'], [bid20 + k * 4, 'holdUp', 'smiling']])} at={P(x as number, 1720, 0.95)} f={f} flip={fl as boolean} />
        <g transform={`translate(${(x as number) + (fl ? -40 : 40)} ${lerp(1260, 960, on(f, bid20 + k * 4, 10))})`} opacity={up}><rect x={-6} y={0} width={12} height={150} fill="#8A6A4A" /><circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fill={INK} style={BB(64)}>{k + 1}</text></g></g>)}
      <Grade id="t5-g" tint="#FFE8C0" tintO={0.04} vig={0.4} />
    </Shot>
  }
  if (shot === 'bid48') {
    // # ready-made people bid about 48 cents: volunteer B with the built box, a short coin stack and a 48¢ card
    return <Shot cam={still()}>
      <Lab id="t6" />
      <Desk x={600} y={1240} w={520} />
      <StoreBox x={480} y={1230} s={1.0} b={1} />
      <Coins x={720} y={1220} n={lerp(0, 3, on(f, c48 - 6, 14))} s={0.9} />
      <g transform="translate(720 900)" opacity={on(f, c48, 8)}><rect x={-140} y={-80} width={280} height={160} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><text y={46} textAnchor="middle" fill={INK} style={BB(130)}>48¢</text></g>
      <Cast who="ikVolB" pose={act(f, [[s21, 'shrug', 'neutral']])} at={P(220, 1720, 1.0)} f={f} />
      <Grade id="t6-g" tint="#E8F4FF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'bid78') {
    // # the builders bid about 78 cents: volunteer A hugging the box she built, a taller coin stack and a 78¢ card
    return <Shot cam={still()}>
      <Lab id="t7" />
      <Desk x={480} y={1240} w={520} />
      <Coins x={360} y={1220} n={lerp(0, 5, on(f, c78 - 8, 14))} s={0.9} />
      <g transform="translate(360 840)" opacity={on(f, c78, 8)}><rect x={-140} y={-80} width={280} height={160} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><text y={46} textAnchor="middle" fill="#2EB06A" style={BB(130)}>78¢</text></g>
      <Cast who="ikVolA" pose={act(f, [[s22, 'hug', 'smiling']])} at={P(830, 1720, 1.0)} f={f} flip />
      <g transform="translate(790 1440)"><StoreBox x={0} y={0} s={0.7} b={1} /></g>
      <Grade id="t7-g" tint="#FFE8C0" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'compare') {
    // # about 63 percent more, for the exact same box: the two coin stacks side by side above two identical boxes
    const g = on(f, p63 - 4, 12)
    return <Shot cam={still()}>
      <Workshop id="t8" floorY={1500} />
      <rect x={120} y={1380} width={840} height={40} fill="#6A4A30" stroke={INK} strokeWidth={6} />
      <Coins x={330} y={1240} n={3} s={1.2} /><Coins x={750} y={1240} n={lerp(3, 5, g)} s={1.2} />
      <StoreBox x={330} y={1370} s={0.9} b={1} /><StoreBox x={750} y={1370} s={0.9} b={1} />
      <text x={330} y={1100} textAnchor="middle" fill={INK} style={BB(110)}>48¢</text><text x={750} y={1100 - 96 * g} textAnchor="middle" fill="#2EB06A" style={BB(110)}>78¢</text>
      <g opacity={g} transform={`translate(750 ${560 - 40 * g})`}><rect x={-190} y={-90} width={380} height={170} rx={24} fill="#2EB06A" stroke={INK} strokeWidth={7} /><text y={46} textAnchor="middle" fill="#FFFFFF" style={BB(140)}>+63%</text></g>
      <path d="M540 700 V1400" stroke="#C8B89A" strokeWidth={6} strokeDasharray="20 16" opacity={on(f, same22 - 6, 8)} />
      <Grade id="t8-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'effect') {
    // # they called it the IKEA effect: the chalkboard; a researcher chalks the name while the others watch
    const wr = span(f, s23 + 6, effect + 10)
    return <Shot cam={still()}>
      <Lab id="t9" />
      <rect x={60} y={220} width={960} height={640} rx={10} fill="#2E4A3E" stroke="#8A6A4A" strokeWidth={18} />
      <defs><clipPath id="t9-c"><rect x={80} y={220} width={920 * wr} height={640} /></clipPath></defs>
      <g clipPath="url(#t9-c)"><text x={540} y={540} textAnchor="middle" fill="#F4F6EE" style={BB(110, 4)}>THE IKEA</text><text x={540} y={700} textAnchor="middle" fill="#F2D86A" style={BB(150, 6)}>EFFECT</text></g>
      <Cast who="ikLabC" pose={act(f, [[s23, 'pointUp', 'smiling'], [effect, 'present', 'smiling']])} at={P(840, 1720, 0.95)} f={f} flip />
      <Cast who="ikLabA" pose={act(f, [[s23, 'idle', 'smiling']])} at={P(220, 1720, 0.85)} f={f} /><Cast who="ikLabB" pose={act(f, [[s23, 'nodA', 'smiling']])} at={P(470, 1740, 0.85)} f={f} />
      <Grade id="t9-g" tint="#E8F4FF" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'love') {
    // # when we build something with our own hands, we value it more: your two hands round the box, a heart glowing up
    return <Shot cam={still()}>
      <g opacity={0.55}><Room id="t10r" /></g><rect width={SW} height={SH} fill="#FFD8C8" opacity={0.35} /><LightPool id="t10-l" x={540} y={960} rx={520} ry={520} color="#FFF2D8" o={0.5} />
      <StoreBox x={540} y={1240} s={2.1} b={1} />
      <BigHand x={lerp(160, 260, on(f, hands, 12))} y={1300} rot={30} s={1.1} grip />
      <g transform={`translate(${lerp(920, 820, on(f, hands, 12))} 1300) scale(-1 1)`}><BigHand x={0} y={0} rot={30} s={1.1} grip /></g>
      <Heart x={540} y={lerp(800, 660, on(f, value - 6, 16))} s={lerp(0.4, 1.6, on(f, value - 6, 16))} o={on(f, value - 6, 10)} />
      <Grade id="t10-g" tint="#FFD8C8" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'catch') {
    // # when people couldn't finish, the extra love disappeared: a half-built box, parts missing, the heart fading to grey
    const fade = on(f, love - 4, 20)
    return <Shot cam={still()}>
      <Lab id="t11" />
      <Desk x={540} y={1240} w={620} />
      <g transform="translate(560 1230)"><StoreBox x={0} y={0} s={1.3} b={0} /></g>
      <g transform="translate(560 1140) scale(1.3)"><path d="M-80 -50 L-40 -80 L120 -80 L80 -50 Z" fill="#7AB4F0" stroke={INK} strokeWidth={5} opacity={0.9} /><rect x={-80} y={-50} width={20} height={120} fill="#3E8AD8" stroke={INK} strokeWidth={5} /></g>
      <Heart x={560} y={720} s={1.3} o={1 - fade * 0.85} c={fade > 0.5 ? '#9AA4B0' : '#FF6A7A'} />
      <Cast who="ikVolB" pose={act(f, [[s24, 'scratchHead', 'thinking'], [couldnt, 'despair', 'worried']])} at={P(870, 1720, 1.0)} f={f} flip />
      <Grade id="t11-g" tint="#C8D8FF" tintO={0.07} vig={0.48} />
    </Shot>
  }
  // # it only works if you finish: the last side clicks into place, the box is whole, the heart pops back
  const done = on(f, finish - 6, 10)
  return <Shot cam={still()}>
    <Lab id="t12" />
    <Desk x={540} y={1240} w={620} />
    <StoreBox x={560} y={1230} s={1.3} b={0.5 + 0.5 * done} />
    <Heart x={560} y={720} s={lerp(0.6, 1.5, done)} o={done} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-6} y={-200} width={12} height={46} rx={6} fill={MUST} opacity={on(f, finish, 6) * (1 - on(f, finish + 16, 10))} transform={`translate(560 1100) rotate(${k * 60})`} />)}
    <Cast who="ikVolB" pose={act(f, [[s25, 'push', 'neutral'], [finish, 'celebrate', 'smiling']])} at={P(870, 1720, 1.0)} f={f} flip />
    <Grade id="t12-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
  </Shot>
}

// ============================================================ ENDING — the last screw, your friend, who really won (s26–s30)
const IkEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s26 = c('s26'), tighten = c('s26:tighten'), you2 = c('s26:you#2'), up = c('s26:up'), s27 = c('s27'), friend = c('s27:friend'), nice = c('s27:nice'), smile = c('s27:smile'), built27 = c('s27:built')
  const s28 = c('s28'), truck28 = c('s28:truck'), saved2 = c('s28:saved#2'), s29 = c('s29'), love = c('s29:love'), built29 = c('s29:built'), s30 = c('s30'), free30 = c('s30:free'), proud = c('s30:proud')
  const s31 = c('s31') // # CTA line (owner 2026-12-04): "Follow for more insights."
  const shot = cut(f, [[s26, 'screw'], [you2, 'stand'], [s27, 'friend'], [s28, 'saved'], [s29, 'hug'], [s30, 'proud'], [s31, 'cta']])

  if (shot === 'screw') {
    // # you tighten the last screw: a close-up of your hand turning the hex key in the very last hole
    const turn = span(f, tighten, tighten + 30)
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill={BIRCH[1]} />{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${200 + k * 190} q540 ${40 - (k % 3) * 30} 1080 0`} stroke={BIRCH[2]} strokeWidth={5} fill="none" opacity={0.5} />)}
      <rect x={0} y={1100} width={SW} height={80} fill={BIRCH[2]} stroke={INK} strokeWidth={6} />
      {[[220, 600], [860, 760], [300, 1460]].map(([kx, ky], k) => <ellipse key={k} cx={kx} cy={ky} rx={40} ry={16} fill="none" stroke={BIRCH[2]} strokeWidth={5} />)}
      {[[200, 1000], [880, 1000]].map(([hx, hy], k) => <g key={k}><circle cx={hx} cy={hy} r={30} fill="#9AA4AE" stroke={INK} strokeWidth={5} /><path d={`M${hx - 14} ${hy - 14} L${hx + 14} ${hy + 14} M${hx + 14} ${hy - 14} L${hx - 14} ${hy + 14}`} stroke={INK} strokeWidth={5} /></g>)}
      <rect x={0} y={1180} width={SW} height={740} fill={BIRCH[0]} /><rect x={0} y={1180} width={SW} height={16} fill="#000" opacity={0.12} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={180 + k * 240} cy={1400} r={18} fill={BIRCH[2]} />)}
      <g transform="translate(760 1560) rotate(-20)"><rect x={-60} y={-14} width={120} height={28} rx={14} fill={BIRCH[1]} stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-40 + k * 26} -14 v28`} stroke={BIRCH[2]} strokeWidth={3} />)}</g>
      <Screw x={360} y={1560} r={70} s={2.2} />
      <circle cx={540} cy={1000} r={40} fill="#9AA4AE" stroke={INK} strokeWidth={6} /><path d="M520 980 L560 1020 M560 980 L520 1020" stroke={INK} strokeWidth={6} transform={`rotate(${turn * 180} 540 1000)`} />
      <g transform={`rotate(${lerp(0, 160, easeInOut(turn))} 540 1000)`}><HexKey x={540} y={1000} r={0} s={3.2} /><BigHand x={430} y={690} rot={200} s={1.3} grip /></g>
      <Grade id="e1-g" tint="#FFD9A0" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'stand') {
    // # you stand the bookcase up: it swings from lying on the floor to upright in your room
    const t = easeInOut(span(f, you2, up + 10))
    return <Shot cam={still()}>
      <Room id="e2" />
      <g transform={`rotate(${lerp(-90, 0, t)} 760 1520)`}><Bookcase x={760} y={1520} s={1.0} p={1} /></g>
      <Cast who="hero" pose={act(f, [[you2, 'push', 'neutral'], [up, 'taDa', 'smiling']])} at={P(330, 1680, 1.0)} f={f} />
      <Grade id="e2-g" tint="#FFD9A0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'friend') {
    // # your friend walks in: "nice bookcase"; you smile — I built that
    const walk = easeInOut(span(f, friend - 6, nice))
    return <Shot cam={still()}>
      <Room id="e3" />
      <rect x={30} y={560} width={250} height={760} fill="#F4EEDF" stroke={INK} strokeWidth={8} /><rect x={50} y={580} width={210} height={740} fill="#FFE6B0" />
      <Bookcase x={720} y={1520} s={1.0} p={1} books={on(f, s27, 30)} />
      <Cast who="ikFriend" pose={act(f, [[s27, 'walkA', 'neutral'], [nice - 4, 'point', 'smiling']])} at={P(lerp(150, 330, walk), 1640, 0.9)} f={f} />
      <Cast who="hero" pose={act(f, [[s27, 'idle', 'neutral'], [smile, 'confident', 'smug'], [built27, 'holdChest', 'smiling']])} at={P(960, 1680, 0.95)} f={f} flip />
      <Heart x={960} y={lerp(900, 820, on(f, built27, 12))} s={0.6} o={on(f, built27, 10)} />
      <Grade id="e3-g" tint="#FFD9A0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'saved') {
    // # IKEA saved on the truck, it saved on the worker: the packed lorry rolls by; then the factory station sits empty
    const t2 = on(f, saved2 - 4, 10)
    return <Shot cam={still()}>
      <g opacity={1 - t2}>
        <Sky id="e4" /><Cloud x={300} y={360} /><Road y={1180} />
        <Truck x={lerp(260, 600, span(f, s28, saved2))} y={1640} s={1.0} load="flat" />
        <Coins x={900} y={1000} n={lerp(1, 5, on(f, truck28, 16))} s={0.8} />
      </g>
      <g opacity={t2}>
        <FactorySet /><Conveyor y={1260} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={60 + k * 270} y={1186} width={200} height={70} rx={4} fill={KRAFT[k % 2]} stroke={INK} strokeWidth={4} />)}
        <g transform="translate(430 1560)"><rect x={-60} y={-130} width={120} height={20} fill="#5A6270" stroke={INK} strokeWidth={4} /><rect x={-50} y={-110} width={12} height={110} fill="#5A6270" /><rect x={38} y={-110} width={12} height={110} fill="#5A6270" /></g>
        <rect x={250} y={700} width={360} height={10} fill="#5A6270" /><rect x={300} y={710} width={8} height={40} fill="#5A6270" />
        <g transform="translate(304 790)"><path d="M-60 0 Q-60 -60 0 -62 Q60 -60 60 0 Z" fill={MUST} stroke={INK} strokeWidth={5} /><rect x={-80} y={-6} width={160} height={16} rx={8} fill={MUST} stroke={INK} strokeWidth={4} /></g>
        <Coins x={820} y={1480} n={lerp(4, 9, t2)} s={1.0} />
      </g>
      <Grade id="e4-g" tint="#FFE8C0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'hug') {
    // # and then it made you love the bookcase more: you hug your bookcase, hearts float up, the books fill in
    return <Shot cam={still()}>
      <Room id="e5" sky="#FFB88A" />
      <Bookcase x={640} y={1520} s={1.0} p={1} books={0.5 + 0.5 * on(f, s29, 40)} />
      <Cast who="hero" pose={act(f, [[s29, 'hug', 'smiling'], [built29, 'holdChest', 'smiling']])} at={P(500, 1640, 1.0)} f={f} />
      {[0, 1, 2].map((k) => <Heart key={k} x={420 + k * 140} y={lerp(1000, 640 - k * 60, on(f, love + k * 8, 30))} s={0.5 + k * 0.15} o={on(f, love + k * 8, 8)} />)}
      <Grade id="e5-g" tint="#FFC890" tintO={0.1} vig={0.42} />
    </Shot>
  }
  if (shot === 'cta') {
    // # follow for more insights: night now, lamp on, the finished bookcase full; you and your friend side by side, both waving to the viewer
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.04, easeInOut(span(f, s31, s31 + 50))) }}>
      <Room id="e7" sky="#4A3E6A" light={0.9} />
      <LightPool id="e7-l" x={880} y={900} rx={320} ry={300} color="#FFE6A0" o={0.45} />
      <Bookcase x={780} y={1520} s={1.0} p={1} books={1} />
      <Cast who="ikFriend" pose={act(f, [[s31, 'pockets', 'smiling'], [s31 + 10, 'waveA', 'smiling', 'waveB', 14]])} at={P(770, 1680, 1.0)} f={f} />{/* # owner 12-05: adult size beside you, not a small figure behind */}
      <Cast who="hero" pose={act(f, [[s31, 'waveA', 'smiling', 'waveB', 12]])} at={P(320, 1680, 1.0)} f={f} flip />
      <Grade id="e7-g" tint="#FFB078" tintO={0.1} vig={0.46} />
    </Shot>
  }
  // # you did the last part of IKEA's work, for free, and walked away proud: evening, you stand tall beside your finished bookcase
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.1, 1, easeInOut(span(f, s30, s30 + 90))) }}>
    <Room id="e6" sky="#F2A07A" light={0.7} />
    <LightPool id="e6-l" x={150} y={520} rx={300} ry={260} color="#FFE6A0" o={0.5} />
    <Bookcase x={760} y={1520} s={1.0} p={1} books={1} />
    <Cast who="hero" pose={act(f, [[s30, 'confident', 'smiling'], [proud, 'holdChest', 'smiling']])} at={P(390, 1660, 1.0)} f={f} />
    <g opacity={on(f, free30, 10)} transform="translate(760 1090) rotate(-6)"><rect x={-110} y={-60} width={220} height={120} rx={8} fill="#FFFDF6" stroke={INK} strokeWidth={5} /><text y={-14} textAnchor="middle" fill="#6A6A74" style={IN(26, 700)}>ASSEMBLY</text><text y={44} textAnchor="middle" fill={INK} style={BB(64)}>$0</text></g>
    <Grade id="e6-g" tint="#FFB078" tintO={0.12} vig={0.48} />
  </Shot>
}

export const STORYIKEA = [
  makePiece('ik-hook', 'Story Short (IKEA): you on your living-room floor among boards and screws; the wordless manual + tiny screws close up; a coin into your piggy bank by the half-built bookcase; the store worker relaxing while YOU build at his bench; your pay envelope opening on $0 as the store COSTS tag shrinks; the flat box on a spotlit pedestal, lid lifting',
    { canvas: 'tall', mood: 'light', Component: IkHook,
      beats: [...beat('s1', ['', 'floor', 'manual', 'screws']), ...beat('s2', ['', 'saving']), ...beat('s3', ['', 'job', 'free', 'saved', 'costs']), ...beat('s4', ['', 'secret', 'box'])],
      scenes: [S('s1', 'living room floor', ['boards', 'open flat box', 'you on a cushion', 'wall clock', 'screws']), S('s1:manual', 'manual close-up', ['wordless manual', 'hex key in hand', 'screw bag', 'spilled screws']),
        S('s2', 'piggy bank', ['half-built bookcase', 'piggy bank on a side table', 'coin', 'you']), S('s3', 'store back room', ['racks of boxes', 'workbench', 'you building', 'staffer with feet up']),
        S('s3:free', 'pay envelope', ['store front', '$0 in your envelope', 'COSTS tag shrinking', 'you shrugging']), S('s4', 'spotlit box', ['pedestal', 'spotlight', 'flat box opening', 'light rays'])],
      sfx: [] }),
  makePiece('ik-box', 'Story Short (IKEA): the self-serve warehouse aisle and your trolley; lifting the flat box with the bookcase on it; sliding it into your car boot; a sepia photo of 1950s Sweden rising out of the box; Gillis Lundgren on a 1950s street with his car and the table; the table stuck in the boot; his light-bulb moment; the legs coming off; the empty air inside a table; the parts packed into one thin box; built tables heaped vs flat boxes stacked; a lorry packed with flat boxes; full warehouse racking + forklift; three lorries becoming one, the warehouse shrinking; the price tag dropping; your drive home; the delivery van parked',
    { canvas: 'tall', mood: 'light', Component: IkBox,
      beats: [...beat('s5', ['', 'whole', 'box', 'small', 'slide']), ...beat('s6', ['', 'plan']), ...beat('s7', ['', 'worker', 'gillis', 'tried', 'back', "wouldn't"]), ...beat('s8', ['', 'question', 'why', 'legs']), ...beat('s9', ['', 'air', 'take', 'lies']),
        ...beat('s10', ['', 'tight', 'far', 'truck', 'every#2']), ...beat('s11', ['', 'less', 'lower']), ...beat('s12', ['', 'home', 'so', 'delivery'])],
      scenes: [S('s5', 'warehouse aisle', ['racks of flat boxes', 'aisle number', 'trolley', 'you', 'staffer']), S('s5:whole', 'lifting the box', ['racks', 'flat box', 'built bookcase', 'you']), S('s5:small', 'car park', ['store front', 'car with open boot', 'flat box', 'you', 'clouds']),
        S('s6', 'old photo', ['your table', 'flat box', 'sepia photo of 1950s Sweden', 'lamp']), S('s7', '1950s street', ['sepia houses', 'cobbles', '1950s car', 'table', 'Gillis']), S('s7:tried', 'stuck table', ['car with open boot', 'table jammed in', 'Gillis pushing', 'houses']),
        S('s8', 'light bulb', ['table', 'Gillis thinking', 'light bulb', 'street']), S('s8:why', 'legs off', ['table top', 'legs on the cobbles', 'Gillis']), S('s9', 'empty air', ['table', 'air volume under it', 'studio floor']),
        S('s9:take', 'flat pack', ['table parts', 'thin box', 'studio floor']), S('s10', 'two stacks', ['built tables heaped', 'flat boxes stacked', 'divider']), S('s10:far', 'lorry cutaway', ['road', 'lorry full of flat boxes', 'trees', 'clouds']),
        S('s10:every#2', 'warehouse', ['racking to the roof', 'boxes', 'forklift']), S('s11', 'fewer lorries', ['road', 'lorries', 'warehouse shrinking']), S('s11:lower', 'price tag', ['racks', 'PRICE tag dropping', 'arrow down', 'you']),
        S('s12', 'drive home', ['road', 'your car', 'box in the boot', 'your house', 'trees']), S('s12:so', 'delivery depot', ['depot shutter', 'DELIVERY van', 'driver shrugging', 'coins'])],
      sfx: [['s8:question', 'ding', 0.25]] }),
  makePiece('ik-build', 'Story Short (IKEA): the screw bag bursting on your floor; manual step 1 with the first boards; the wall clock jumping hour one, hour two while the bookcase grows; a furniture factory line with a worker fitting shelves; the worker paid at the WAGES window while the PRICE tag grows; you paying at the till with a SAT calendar page, wallet crossed out; the staffer counting coin stacks in the store office; half a bookcase built, half a dotted outline',
    { canvas: 'tall', mood: 'light', Component: IkBuild,
      beats: [...beat('s13', ['', 'ripping', 'screws']), ...beat('s14', ['', 'another', 'job', 'worker']), ...beat('s15', ['', 'paid', 'time', 'price']), ...beat('s16', ['', 'saturday', 'money']), ...beat('s17', ['', 'saved', 'but', 'half'])],
      scenes: [S('s13', 'screws burst', ['living room', 'you on a cushion', 'screws flying', 'boards']),
        S('s14', 'hours go by', ['wall clock', 'growing bookcase', 'you building', 'window']), S('s14:job', 'factory line', ['conveyor', 'bookcases', 'factory worker', 'windows']),
        S('s15', 'pay window', ['WAGES window', 'cash', 'clock', 'PRICE tag', 'worker']), S('s16', 'store till', ['till', 'staffer', 'SAT calendar page', 'wallet crossed out', 'you']),
        S('s17', 'store office', ['desk', 'coin stacks', 'staffer rubbing hands', 'window']), S('s17:but', 'half a plan', ['half bookcase', 'dotted outline', 'question mark', 'you'])],
      sfx: [] }),
  makePiece('ik-test', 'Story Short (IKEA): a university building with a 2012 banner; three researchers by a table of flat storage-box kits; a volunteer building the blue box; a second volunteer handed the same box built; both bidding with paddles; 48¢ and a small coin stack; 78¢ and a taller stack; the two stacks over two identical boxes, +63%; THE IKEA EFFECT chalked on the board; two hands round the box and a heart; the half-built box and the heart turning grey; the last side clicking in and the heart back',
    { canvas: 'tall', mood: 'light', Component: IkTest,
      beats: [...beat('s18', ['', 'researchers', 'strange', 'twenty']), ...beat('s19', ['', 'flat', 'build', 'others', 'same', 'already']), ...beat('s20', ['', 'bid']), ...beat('s21', ['', 'forty']), ...beat('s22', ['', 'seventy', "that's", 'sixty', 'same']),
        ...beat('s23', ['', 'effect', 'when', 'hands', 'value']), ...beat('s24', ['', "couldn't", 'love']), ...beat('s25', ['', 'finish'])],
      scenes: [S('s18', 'lab', ['chalkboard', 'window', 'table of box kits', 'three researchers']), S('s18:twenty', 'campus', ['university building', '2012 banner', 'lawn', 'trees', 'students']),
        S('s19', 'building the box', ['lab desk', 'blue storage box', 'manual', 'volunteer', 'researcher']), S('s19:others', 'handed built', ['desk', 'built box', 'researcher', 'second volunteer']),
        S('s20', 'auction', ['plinth', 'two boxes', 'coins', 'bid paddles', 'volunteers']), S('s21', '48 cents', ['desk', 'built box', 'short coin stack', '48¢ card', 'volunteer']),
        S('s22', '78 cents', ['desk', 'tall coin stack', '78¢ card', 'volunteer hugging the box']), S("s22:that's", 'two stacks', ['two coin stacks', 'two identical boxes', '+63% badge', 'shelf']),
        S('s23', 'chalkboard', ['chalkboard', 'THE IKEA EFFECT', 'three researchers']), S('s23:when', 'heart', ['blue box', 'your two hands', 'glowing heart']),
        S('s24', 'unfinished', ['half-built box', 'heart turning grey', 'volunteer', 'lab']), S('s25', 'finished', ['whole box', 'heart back', 'sparkle', 'volunteer cheering'])],
      sfx: [['s25:finish', 'click', 0.25]] }),
  makePiece('ik-end', 'Story Short (IKEA): the hex key turning the very last screw; you swinging the bookcase upright; your friend walking in and pointing, you proud; the packed lorry then the empty factory station as coins pile up; you hugging your bookcase with hearts; evening, you on the sofa beside the full bookcase, ASSEMBLY $0',
    { canvas: 'tall', mood: 'light', Component: IkEnd,
      beats: [...beat('s26', ['', 'tighten', 'you#2', 'up']), ...beat('s27', ['', 'friend', 'nice', 'smile', 'built']), ...beat('s28', ['', 'truck', 'saved#2']), ...beat('s29', ['', 'love', 'built']), ...beat('s30', ['', 'free', 'proud']), ...beat('s31', ['', 'insights'])],
      scenes: [S('s26', 'last screw', ['birch panel', 'last screw', 'hex key', 'your hand']), S('s26:you#2', 'standing it up', ['living room', 'bookcase swinging up', 'you']),
        S('s27', 'your friend', ['open door', 'friend pointing', 'full bookcase', 'you proud']), S('s28', 'what IKEA saved', ['road', 'packed lorry', 'empty factory station', 'coins']),
        S('s29', 'hug', ['living room', 'bookcase', 'you hugging it', 'hearts']), S('s30', 'evening', ['sofa', 'full bookcase', 'lamp glow', 'ASSEMBLY $0 note', 'you']), S('s31', 'follow for more', ['night window', 'full bookcase', 'lamp glow', 'friend relaxing', 'you waving'])],
      sfx: [['s26:tighten', 'click', 0.2]] }),
]
