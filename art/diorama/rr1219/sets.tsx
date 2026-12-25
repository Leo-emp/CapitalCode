// ============================================================
// "Why the Rich Keep Getting Richer": the eight sets. Each is far / mid / near layered with light and shadow.
// Backgrounds stay still (owner rule r119); motion comes from the story events drawn in the pieces.
// Caption band y 1450–1650 is kept to plain floor / wall / street in every set.
// ============================================================
import React from 'react'
import { lerp } from '../kit'
import {
  SW, SH, INK, GOLD, GOLD2, GOLDL, TEAL, TEAL2, ORANGE, ORANGE2, CREAM, PAPER, HONEY, HONEY2, HONEYL, PEACH, ROSE, VIOLET, VIOLET2, NIGHT,
  RED, GREEN, SKY, SKY2, STEEL, STEEL2, LEAF, LEAF2, BRICK, BRICK2, MARBLE, MARBLE2, Grad, Glow, BB, rnd, Shadow,
} from './kit'

// # lit window grid helper for buildings
const Windows: React.FC<{ x: number; y: number; cols: number; rows: number; w?: number; h?: number; gx?: number; gy?: number; seed?: number; on?: number; lit?: string; dark?: string }> =
  ({ x, y, cols, rows, w = 22, h = 30, gx = 14, gy = 18, seed = 1, on = 0.6, lit = '#FFE08A', dark = '#3A3466' }) => (
  <g>{Array.from({ length: cols * rows }, (_, k) => { const c = k % cols, r = Math.floor(k / cols)
    return <rect key={k} x={x + c * (w + gx)} y={y + r * (h + gy)} width={w} height={h} rx={3} fill={rnd(k * 3.1 + seed) < on ? lit : dark} /> })}</g>
)
export const Skyline: React.FC<{ y: number; c?: string; win?: number; seed?: number; o?: number }> = ({ y, c = '#4A3E82', win = 0.5, seed = 1, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: 11 }, (_, k) => { const w = 70 + rnd(k + seed) * 70, h = 160 + rnd(k * 2 + seed) * 300, x = k * 100 - 20
    return <g key={k}><rect x={x} y={y - h} width={w} height={h + 400} fill={c} /><Windows x={x + 12} y={y - h + 18} cols={Math.floor((w - 12) / 26)} rows={Math.floor(h / 44)} w={14} h={20} gx={12} gy={24} seed={k + seed} on={win} lit="#FFD98A" dark={c} /></g> })}</g>
)

// ---------------------------------------------------------------- 1. DUSK CITY with the hill of mansions (hook)
export const MANSIONS = [{ x: 640, y: 760, s: 0.9 }, { x: 860, y: 660, s: 1.0 }, { x: 470, y: 880, s: 0.8 }]
export const Mansion: React.FC<{ x: number; y: number; s: number; floors: number; lit: number; id: string }> = ({ x, y, s, floors, lit, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={id} x={0} y={-120 - floors * 40} r={260} c={GOLDL} o={0.35 * lit} />
    <rect x={-120} y={-120} width={240} height={120} fill={CREAM} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(floors) }, (_, k) => <rect key={k} x={-110 + k * 6} y={-120 - (k + 1) * 80} width={220 - k * 12} height={80} fill={k % 2 ? '#FFF0D8' : CREAM} stroke={INK} strokeWidth={6} />)}
    {(() => { const fr = floors % 1, k = Math.floor(floors); return fr > 0 ? <rect x={-110 + k * 6} y={-120 - k * 80 - 80 * fr} width={220 - k * 12} height={80 * fr} fill={CREAM} stroke={INK} strokeWidth={6} /> : null })()}
    {Array.from({ length: Math.ceil(floors) + 1 }, (_, k) => [-70, 0, 70].map((wx) => <rect key={`${k}-${wx}`} x={wx - 20} y={-100 - k * 80} width={40} height={44} rx={4} fill={lit > 0.3 ? '#FFE48A' : '#7A8AC8'} stroke={INK} strokeWidth={3} opacity={k * 80 < floors * 80 + 80 ? 1 : 0} />))}
    <path d={`M-140 ${-120 - floors * 80 + 4} L0 ${-210 - floors * 80} L140 ${-120 - floors * 80 + 4}Z`} fill={VIOLET2} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-26} y={-70} width={52} height={70} rx={4} fill={GOLD2} stroke={INK} strokeWidth={5} />
  </g>
)
export const DuskCity: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-sky`} top="#4A3A8E" mid="#C86A9A" bottom={PEACH} h={1200} />
    <circle cx={260} cy={760} r={120} fill="#FFE0A0" opacity={0.9} /><Glow id={`${id}-sun`} x={260} y={760} r={420} c="#FFD08A" o={0.6} />
    {[[120, 300, 1.2], [700, 220, 1], [900, 420, 0.8]].map(([cx, cy, s], k) => <g key={k} transform={`translate(${cx} ${cy}) scale(${s})`} opacity={0.75}><ellipse cx={0} cy={0} rx={110} ry={30} fill="#F6B6C8" /><ellipse cx={40} cy={-18} rx={70} ry={28} fill="#F8C8D6" /></g>)}
    <Skyline y={1060} c="#5A4A92" win={0.35} seed={3} o={0.8} />
    {/* the hill */}
    <path d="M300 1100 Q520 620 1080 520 V1200 H300Z" fill="#6A5AA8" stroke={INK} strokeWidth={6} />
    <path d="M360 1100 Q560 700 1080 600" stroke="#8A7AC8" strokeWidth={10} fill="none" opacity={0.6} />
    {/* winding gold road up the hill */}
    <path d="M330 1100 Q520 1000 480 900 Q600 860 640 780 Q760 740 860 680" stroke={GOLD2} strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M330 1100 Q520 1000 480 900 Q600 860 640 780 Q760 740 860 680" stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="2 18" />
    {/* near street: sidewalk, kerb, road */}
    <rect x={0} y={1100} width={SW} height={120} fill="#8A80B0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1100 V1220`} stroke="#6E6496" strokeWidth={4} />)}
    <rect x={0} y={1220} width={SW} height={22} fill="#C8C0E0" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1242} width={SW} height={SH - 1242} fill="#3E3866" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 190} y={1330} width={110} height={14} rx={7} fill="#E8E0A0" opacity={0.7} />)}
    {/* street lamps */}
    {[90, 990].map((lx, i) => <g key={lx}><path d={`M${lx} 1100 V880`} stroke={INK} strokeWidth={10} /><rect x={lx - 26} y={862} width={52} height={26} rx={8} fill={INK} /><circle cx={lx} cy={894} r={14} fill="#FFE8A0" /><Glow id={`${id}-l${i}`} x={lx} y={900} r={160} c="#FFE0A0" o={0.5} /></g>)}
  </g>
)

// ---------------------------------------------------------------- 2. APARTMENT CUTAWAY: two side-by-side flats
export const FLAT_FL = 1290
export const Apartments: React.FC<{ id: string; litA: number; litB: number }> = ({ id, litA, litB }) => (
  <g>
    <Grad id={`${id}-night`} top={NIGHT} bottom="#3A3070" h={SH} />
    <Skyline y={420} c="#2E2858" win={0.4} seed={7} o={0.9} />
    {/* building shell */}
    <rect x={30} y={360} width={1020} height={1600} fill={BRICK} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M30 ${380 + k * 52} H1050`} stroke={BRICK2} strokeWidth={3} opacity={0.5} />)}
    {/* the two flats (rooms cut open) */}
    {[0, 1].map((i) => { const x0 = i ? 552 : 58, lit = i ? litB : litA, wall = i ? '#BDEBE0' : '#FFD7B0', wall2 = i ? '#9AD8C8' : '#F6BC8C'
      return <g key={i}>
        <rect x={x0} y={620} width={470} height={FLAT_FL - 620} fill={wall2} stroke={INK} strokeWidth={6} />
        <Grad id={`${id}-w${i}`} top={wall} bottom={wall2} x={x0 + 6} y={626} w={458} h={FLAT_FL - 632} />
        {/* window with night city */}
        <rect x={x0 + 250} y={690} width={180} height={220} rx={10} fill={INK} />
        <rect x={x0 + 262} y={702} width={156} height={196} rx={6} fill="#2E2A66" />
        <Windows x={x0 + 272} y={760} cols={4} rows={3} w={18} h={22} gx={18} gy={18} seed={i + 4} on={0.5} />
        <path d={`M${x0 + 340} 702 V898 M${x0 + 262} 800 H${x0 + 418}`} stroke={INK} strokeWidth={6} />
        {/* ceiling lamp */}
        <path d={`M${x0 + 140} 626 V700`} stroke={INK} strokeWidth={4} />
        <path d={`M${x0 + 100} 740 Q${x0 + 140} 690 ${x0 + 180} 740Z`} fill={i ? TEAL2 : ORANGE2} stroke={INK} strokeWidth={5} />
        <circle cx={x0 + 140} cy={744} r={12} fill="#FFE8A0" />
        <Glow id={`${id}-lamp${i}`} x={x0 + 140} y={790} r={300} c="#FFE8A0" o={0.45 * lit} />
        {/* floor */}
        <rect x={x0} y={FLAT_FL - 36} width={470} height={36} fill={HONEY} stroke={INK} strokeWidth={5} />
        {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${x0 + k * 70} ${FLAT_FL - 36} V${FLAT_FL}`} stroke={HONEY2} strokeWidth={3} />)}
        {/* dim when not lit */}
        <rect x={x0} y={620} width={470} height={FLAT_FL - 620} fill={NIGHT} opacity={0.55 * (1 - lit)} />
      </g> })}
    {/* floors above and below: plain windows (caption band stays plain brick) */}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={110 + k * 240} y={430} width={120} height={140} rx={8} fill="#2E2A66" stroke={INK} strokeWidth={5} />)}
    <rect x={30} y={FLAT_FL} width={1020} height={26} fill={BRICK2} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={110 + k * 240} y={1700} width={120} height={140} rx={8} fill="#2E2A66" stroke={INK} strokeWidth={5} />)}
    <path d="M540 360 V1960" stroke={INK} strokeWidth={8} />
  </g>
)

// ---------------------------------------------------------------- 3. NIGHT OFFICE with the PAYROLL pipe
export const DESK_Y = 1180
export const Office: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#3E3A6E" mid="#5A5290" bottom="#6E66A6" h={1300} />
    {/* tall office windows to the city */}
    <rect x={60} y={260} width={960} height={620} rx={10} fill={INK} />
    <rect x={76} y={276} width={928} height={588} rx={6} fill="#241E52" />
    <Skyline y={860} c="#3A3272" win={0.55} seed={11} />
    {[300, 540, 780].map((mx) => <rect key={mx} x={mx - 8} y={276} width={16} height={588} fill={INK} />)}
    <circle cx={880} cy={380} r={46} fill="#FFF2C8" opacity={0.9} />
    {/* wall clock */}
    <g transform="translate(160 980)"><circle r={60} fill={PAPER} stroke={INK} strokeWidth={7} /><path d={`M0 0 L${Math.sin(t / 40) * 34} ${-Math.cos(t / 40) * 34}`} stroke={INK} strokeWidth={6} strokeLinecap="round" /><path d="M0 0 L22 10" stroke={INK} strokeWidth={8} strokeLinecap="round" /><circle r={6} fill={RED} /></g>
    {/* PAYROLL box on the wall + brass pipe down to the desk */}
    <rect x={720} y={920} width={240} height={110} rx={12} fill={STEEL} stroke={INK} strokeWidth={6} />
    <text x={840} y={990} textAnchor="middle" fill={INK} style={BB(44, 3)}>PAYROLL</text>
    <path d="M760 1030 V1060 Q760 1090 730 1090 H640" stroke={GOLD2} strokeWidth={36} fill="none" />
    <path d="M760 1030 V1060 Q760 1090 730 1090 H640" stroke={GOLD} strokeWidth={22} fill="none" />
    <rect x={600} y={1070} width={48} height={50} rx={8} fill={GOLD2} stroke={INK} strokeWidth={5} />
    {/* desk */}
    <rect x={120} y={DESK_Y} width={840} height={36} rx={8} fill={HONEY} stroke={INK} strokeWidth={6} />
    <rect x={150} y={DESK_Y + 36} width={40} height={260} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={890} y={DESK_Y + 36} width={40} height={260} fill={HONEY2} stroke={INK} strokeWidth={5} />
    {/* monitor + papers */}
    <rect x={250} y={DESK_Y - 190} width={250} height={160} rx={10} fill="#22202E" stroke={INK} strokeWidth={6} />
    <rect x={264} y={DESK_Y - 176} width={222} height={132} rx={4} fill="#5AC8F0" opacity={0.85} />
    {[0, 1, 2].map((k) => <rect key={k} x={284} y={DESK_Y - 160 + k * 30} width={140 - k * 30} height={12} rx={6} fill="#FFFFFF" opacity={0.7} />)}
    <rect x={360} y={DESK_Y - 30} width={30} height={30} fill="#22202E" />
    <rect x={180} y={DESK_Y - 20} width={60} height={20} rx={4} fill={PAPER} stroke={INK} strokeWidth={3} />
    {/* floor (caption band) */}
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#4A4478" />
    <rect x={0} y={1296} width={SW} height={10} fill={INK} opacity={0.5} />
    <Glow id={`${id}-desk`} x={420} y={DESK_Y - 80} r={420} c="#9ADCFF" o={0.18} />
  </g>
)

// ---------------------------------------------------------------- 4. SUNNY STREET (wide world 2400): stock-tree park, rental house, cafe
export const ST_W = 2400, ST_G = 1320
export const SunnyStreet: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-sky`} top="#7CC8F8" mid="#BDE6FF" bottom="#FFF0D8" w={ST_W} h={1400} />
    <circle cx={1900} cy={360} r={90} fill="#FFF3B0" /><Glow id={`${id}-sun`} x={1900} y={360} r={420} c="#FFF0A0" o={0.6} />
    {[[300, 300], [1100, 220], [1600, 420], [2200, 260]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy})`}><ellipse rx={120} ry={34} fill="#FFFFFF" opacity={0.9} /><ellipse cx={50} cy={-22} rx={80} ry={32} fill="#FFFFFF" opacity={0.9} /></g>)}
    {/* far hills */}
    <path d={`M0 1000 Q400 820 800 960 Q1200 840 1600 950 Q2000 840 ${ST_W} 960 V1400 H0Z`} fill="#9FD8A8" />
    <path d={`M0 1080 Q500 960 1000 1060 Q1500 980 ${ST_W} 1060 V1400 H0Z`} fill="#7CC48A" />
    {/* park grass, path, fence */}
    <rect x={0} y={ST_G - 60} width={ST_W} height={60} fill="#6DBE7A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 48 }, (_, k) => <g key={k}><rect x={k * 50 + 10} y={ST_G - 110} width={10} height={60} fill={PAPER} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={0} y={ST_G - 96} width={ST_W} height={10} fill={PAPER} stroke={INK} strokeWidth={3} />
    {/* sidewalk + road (caption band) */}
    <rect x={0} y={ST_G} width={ST_W} height={70} fill="#E8DCC8" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 24 }, (_, k) => <path key={k} d={`M${k * 100} ${ST_G} V${ST_G + 70}`} stroke="#CDBFA8" strokeWidth={3} />)}
    <rect x={0} y={ST_G + 70} width={ST_W} height={SH - ST_G - 70} fill="#5A5A6E" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={60 + k * 200} y={ST_G + 250} width={120} height={14} rx={7} fill="#F2E6A0" opacity={0.8} />)}
    {/* bushes */}
    {[150, 760, 1580, 2300].map((bx, k) => <g key={k}><circle cx={bx} cy={ST_G - 70} r={50} fill={LEAF} stroke={INK} strokeWidth={4} /><circle cx={bx + 50} cy={ST_G - 60} r={40} fill="#5DBB6C" stroke={INK} strokeWidth={4} /></g>)}
  </g>
)
// # the rental house (big, in the street) and the cafe
export const RentalHouse: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={0} rx={330} />
    <rect x={-260} y={-420} width={520} height={420} fill="#FFE9CC" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M-260 ${-400 + k * 40} H260`} stroke="#F0D2AC" strokeWidth={4} />)}
    <path d="M-310 -410 L0 -640 L310 -410Z" fill={BRICK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-270 -420 L0 -620" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} />
    {[-160, 160].map((wx) => <g key={wx}><rect x={wx - 60} y={-350} width={120} height={110} rx={6} fill={SKY} stroke={INK} strokeWidth={5} /><path d={`M${wx} -350 V-240 M${wx - 60} -295 H${wx + 60}`} stroke={INK} strokeWidth={4} /><rect x={wx - 72} y={-236} width={144} height={22} rx={6} fill="#E87A5A" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((f) => <circle key={f} cx={wx - 40 + f * 40} cy={-240} r={14} fill={f === 1 ? '#FF8AB0' : '#FFD66A'} stroke={INK} strokeWidth={3} />)}</g>)}
    <rect x={-60} y={-190} width={120} height={190} rx={8} fill={TEAL2} stroke={INK} strokeWidth={6} />
    <circle cx={36} cy={-96} r={8} fill={GOLD} stroke={INK} strokeWidth={3} />
    <rect x={-90} y={-14} width={180} height={14} fill={STEEL} stroke={INK} strokeWidth={4} />
  </g>
)
export const Cafe: React.FC<{ x: number; y: number; lit?: number }> = ({ x, y, lit = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={0} rx={320} />
    <rect x={-280} y={-560} width={560} height={560} fill="#FFD8B8" stroke={INK} strokeWidth={7} />
    <rect x={-300} y={-600} width={600} height={70} rx={10} fill={TEAL} stroke={INK} strokeWidth={7} />
    <text y={-548} textAnchor="middle" fill="#FFFFFF" style={BB(56, 6)}>CAFE</text>
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${-290 + k * 58} -526 q29 50 58 0`} fill={k % 2 ? '#FFFFFF' : RED} stroke={INK} strokeWidth={5} />)}
    <rect x={-240} y={-420} width={300} height={260} rx={8} fill={lit > 0 ? '#FFE6A0' : SKY} stroke={INK} strokeWidth={6} />
    <path d="M-90 -420 V-160" stroke={INK} strokeWidth={5} />
    {/* counter + coffee machine inside the window */}
    <rect x={-230} y={-230} width={280} height={60} fill={HONEY2} stroke={INK} strokeWidth={4} />
    <rect x={-200} y={-300} width={70} height={70} rx={6} fill={STEEL} stroke={INK} strokeWidth={4} />
    <rect x={100} y={-300} width={140} height={300} rx={8} fill={ORANGE2} stroke={INK} strokeWidth={6} />
    <circle cx={120} cy={-150} r={8} fill={GOLD} stroke={INK} strokeWidth={3} />
    {/* chalk board */}
    <g transform="translate(-200 -40)"><path d="M-40 40 L-30 -40 H30 L40 40" stroke={INK} strokeWidth={5} fill="none" /><rect x={-36} y={-60} width={72} height={60} rx={4} fill="#2E3A34" stroke={INK} strokeWidth={4} /><path d="M-20 -40 H20 M-20 -24 H10" stroke="#FFFFFF" strokeWidth={4} /></g>
    {lit > 0 && <Glow id={`cafe-${x}`} x={-90} y={-290} r={260} c={GOLD} o={0.4 * lit} />}
  </g>
)

// ---------------------------------------------------------------- 5. GOLDEN-HOUR ORCHARD on a terraced hill
export const ORCH_G = 1380
export const Orchard: React.FC<{ id: string; sun: number }> = ({ id, sun }) => (
  <g>
    <Grad id={`${id}-sky`} top={lerp(0, 1, sun) > 0.5 ? '#7AB8F0' : '#F4A07A'} mid="#FFD39A" bottom="#FFF0C8" h={1300} />
    <circle cx={lerp(200, 860, sun)} cy={lerp(900, 360, sun)} r={100} fill="#FFF0B0" /><Glow id={`${id}-sun`} x={lerp(200, 860, sun)} y={lerp(900, 360, sun)} r={460} c="#FFE29A" o={0.6} />
    {/* terraces rising to the right */}
    {[0, 1, 2, 3].map((k) => <g key={k}>
      <path d={`M${k * 200 - 40} ${ORCH_G - k * 170} H${SW + 40} V${ORCH_G - k * 170 + 60} H${k * 200 - 40}Z`} fill={['#8CCB78', '#7DBE6A', '#6EB25E', '#62A654'][k]} stroke={INK} strokeWidth={5} />
      <path d={`M${k * 200 - 40} ${ORCH_G - k * 170 + 60} H${SW + 40} V${ORCH_G - k * 170 + 120} H${k * 200 - 40}Z`} fill={HONEY2} stroke={INK} strokeWidth={5} opacity={0.9} />
    </g>)}
    {/* stone steps up the terraces */}
    {[0, 1, 2].map((k) => <rect key={k} x={180 + k * 200} y={ORCH_G - (k + 1) * 170 + 60} width={60} height={110} fill={STEEL} stroke={INK} strokeWidth={4} />)}
    {/* soil rows + ground (caption band) */}
    <rect x={0} y={ORCH_G + 60} width={SW} height={SH - ORCH_G - 60} fill="#8A5A3A" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M0 ${ORCH_G + 120 + k * 60} Q540 ${ORCH_G + 100 + k * 60} ${SW} ${ORCH_G + 120 + k * 60}`} stroke="#6E4428" strokeWidth={6} fill="none" />)}
    <rect x={0} y={ORCH_G} width={SW} height={60} fill="#9CD67E" stroke={INK} strokeWidth={5} />
    {/* barn far left top */}
    <g transform="translate(980 820)"><rect x={-60} y={-90} width={120} height={90} fill={RED} stroke={INK} strokeWidth={5} /><path d="M-74 -86 L0 -150 L74 -86Z" fill={BRICK2} stroke={INK} strokeWidth={5} /></g>
  </g>
)

// ---------------------------------------------------------------- 6. MARBLE PRIVATE-BANK HALL
export const BANK_FL = 1360
export const BankHall: React.FC<{ id: string; doorOpen: number }> = ({ id, doorOpen }) => (
  <g>
    <Grad id={`${id}-wall`} top="#3A2E5E" mid="#5E4E8A" bottom="#8A78B4" h={BANK_FL} />
    {/* coffered ceiling + chandelier */}
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={20 + k * 180} y={90} width={150} height={90} rx={6} fill="#4A3C74" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(540 260)"><path d="M0 -80 V0" stroke={GOLD2} strokeWidth={6} /><path d="M-110 30 Q0 90 110 30" stroke={GOLD2} strokeWidth={8} fill="none" />{[-110, -55, 0, 55, 110].map((cx, k) => <g key={k}><path d={`M${cx} ${30 + (k === 2 ? 30 : Math.abs(cx) < 60 ? 22 : 0)} v24`} stroke={GOLD2} strokeWidth={5} /><circle cx={cx} cy={58 + (k === 2 ? 30 : Math.abs(cx) < 60 ? 22 : 0)} r={12} fill="#FFF0B0" /></g>)}<Glow id={`${id}-ch`} x={0} y={60} r={360} c="#FFE8A0" o={0.45} /></g>
    {/* columns */}
    {[90, 990].map((cx) => <g key={cx}><rect x={cx - 50} y={300} width={100} height={BANK_FL - 300} fill={MARBLE} stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <path key={k} d={`M${cx - 30 + k * 30} 320 V${BANK_FL - 20}`} stroke={MARBLE2} strokeWidth={5} />)}<rect x={cx - 66} y={280} width={132} height={40} rx={6} fill={MARBLE2} stroke={INK} strokeWidth={5} /><rect x={cx - 66} y={BANK_FL - 40} width={132} height={40} rx={6} fill={MARBLE2} stroke={INK} strokeWidth={5} /></g>)}
    {/* the PRIVATE door (center back) */}
    <path d="M380 1000 V560 Q540 440 700 560 V1000Z" fill="#2A2048" stroke={INK} strokeWidth={7} />
    <Glow id={`${id}-door`} x={540} y={760} r={300} c="#FFE29A" o={0.7 * doorOpen} />
    <path d={`M400 1000 V570 Q${lerp(540, 420, doorOpen)} ${lerp(470, 520, doorOpen)} ${lerp(680, 420, doorOpen)} ${lerp(570, 600, doorOpen)} V1000Z`} fill="#6A3A2A" stroke={INK} strokeWidth={6} />
    {doorOpen < 0.5 && <circle cx={650} cy={800} r={12} fill={GOLD} stroke={INK} strokeWidth={4} />}
    <rect x={430} y={500} width={220} height={52} rx={10} fill={GOLD} stroke={INK} strokeWidth={5} />
    <text x={540} y={538} textAnchor="middle" fill={INK} style={BB(40, 4)}>PRIVATE</text>
    {/* marble floor with checker (caption band = plain marble) */}
    <rect x={0} y={BANK_FL} width={SW} height={SH - BANK_FL} fill={MARBLE} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${540 + (k - 6) * 90} ${BANK_FL} L${540 + (k - 6) * 260} ${SH}`} stroke={MARBLE2} strokeWidth={3} />)}
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${BANK_FL + 30 + k * k * 40} H${SW}`} stroke={MARBLE2} strokeWidth={3} />)}
    <rect x={0} y={BANK_FL - 8} width={SW} height={14} fill={INK} opacity={0.4} />
    {/* red carpet to the door */}
    <path d={`M470 1000 H610 L700 ${BANK_FL} H380Z`} fill={RED} stroke={INK} strokeWidth={5} opacity={0.95} />
    <path d={`M380 ${BANK_FL} L330 ${SH} H750 L700 ${BANK_FL}Z`} fill={RED} opacity={0.85} />
  </g>
)

// ---------------------------------------------------------------- 7. TWO HOMES side by side (gap) — kitchen cutaways at night
export const HOME_FL = 1300
export const TwoHomes: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-sky`} top={NIGHT} bottom={VIOLET} h={SH} />
    <Skyline y={600} c="#2E2858" win={0.3} seed={21} o={0.8} />
    {[0, 1].map((i) => { const x0 = i ? 560 : 40, wall = i ? '#D8E8FF' : '#FFE0C0', wall2 = i ? '#B6CCF0' : '#F4C49A'
      return <g key={i}>
        <rect x={x0} y={560} width={480} height={HOME_FL - 560} fill={wall2} stroke={INK} strokeWidth={7} />
        <Grad id={`${id}-k${i}`} top={wall} bottom={wall2} x={x0 + 7} y={567} w={466} h={HOME_FL - 574} />
        {/* cabinets + window */}
        <rect x={x0 + 30} y={600} width={200} height={110} rx={6} fill={i ? '#8AA8D8' : HONEY} stroke={INK} strokeWidth={5} />
        <path d={`M${x0 + 130} 600 V710`} stroke={INK} strokeWidth={4} />
        <rect x={x0 + 280} y={610} width={160} height={150} rx={8} fill="#2E2A66" stroke={INK} strokeWidth={6} />
        <circle cx={x0 + 400} cy={650} r={18} fill="#FFF2C8" />
        <path d={`M${x0 + 220} 560 V780`} stroke={INK} strokeWidth={3} />
        <path d={`M${x0 + 180} 820 Q${x0 + 220} 780 ${x0 + 260} 820Z`} fill={GOLD2} stroke={INK} strokeWidth={4} />
        <Glow id={`${id}-kl${i}`} x={x0 + 220} y={860} r={300} c="#FFE8A0" o={0.4} />
        {/* kitchen table */}
        <rect x={x0 + 60} y={1100} width={360} height={26} rx={6} fill={HONEY2} stroke={INK} strokeWidth={5} />
        <rect x={x0 + 90} y={1126} width={20} height={HOME_FL - 1126} fill={HONEY2} stroke={INK} strokeWidth={4} />
        <rect x={x0 + 370} y={1126} width={20} height={HOME_FL - 1126} fill={HONEY2} stroke={INK} strokeWidth={4} />
        <rect x={x0} y={HOME_FL - 20} width={480} height={20} fill={HONEY} stroke={INK} strokeWidth={5} />
      </g> })}
    {/* street below (caption band) */}
    <rect x={0} y={HOME_FL} width={SW} height={SH - HOME_FL} fill="#3A3460" />
    <rect x={0} y={HOME_FL} width={SW} height={40} fill="#5A5288" stroke={INK} strokeWidth={5} />
  </g>
)
// # exterior view of two homes for the "generations" cut: left stays small, right stacks floors
export const GenStreet: React.FC<{ id: string; floorsR: number; floorsL: number }> = ({ id, floorsR, floorsL }) => (
  <g>
    <Grad id={`${id}-sky`} top="#2A2458" mid="#5A4A92" bottom="#C878A0" h={1400} />
    {/* stars + moon + soft clouds (still) */}
    {Array.from({ length: 34 }, (_, k) => <circle key={k} cx={rnd(k * 5 + 2) * SW} cy={rnd(k * 9 + 1) * 640 + 60} r={1.5 + rnd(k * 13) * 2.5} fill="#FFFFFF" opacity={0.55} />)}
    <circle cx={840} cy={300} r={64} fill="#FFF4D0" /><Glow id={`${id}-moon`} x={840} y={300} r={280} c="#FFF0C0" o={0.4} />
    {[[200, 420], [620, 560]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy})`} opacity={0.5}><ellipse rx={130} ry={30} fill="#8A78C0" /><ellipse cx={50} cy={-20} rx={80} ry={28} fill="#9A88D0" /></g>)}
    <Skyline y={1150} c="#3A3272" win={0.45} seed={31} o={0.85} />
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#4A4478" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 190} y={1420} width={110} height={14} rx={7} fill="#E8E0A0" opacity={0.6} />)}
    {/* trees, lamps and picket fences between the homes */}
    {[60, 535, 1030].map((tx, k) => <g key={tx}><rect x={tx - 10} y={1170} width={20} height={124} fill={HONEY2} stroke={INK} strokeWidth={4} /><circle cx={tx} cy={1140} r={56} fill={k === 1 ? '#3E8A56' : '#4FA45F'} stroke={INK} strokeWidth={5} /><circle cx={tx + 30} cy={1110} r={36} fill="#5DBB6C" stroke={INK} strokeWidth={4} /></g>)}
    {[440, 640].map((lx, i) => <g key={lx}><path d={`M${lx} 1292 V1010`} stroke={INK} strokeWidth={9} /><rect x={lx - 22} y={994} width={44} height={22} rx={7} fill={INK} /><circle cx={lx} cy={1022} r={12} fill="#FFE8A0" /><Glow id={`${id}-l${i}`} x={lx} y={1030} r={140} c="#FFE0A0" o={0.5} /></g>)}
    {[[90, 470], [600, 990]].map(([a, b], k) => <g key={k}>{Array.from({ length: Math.floor((b - a) / 34) }, (_, j) => <rect key={j} x={a + j * 34} y={1240} width={12} height={52} fill={PAPER} stroke={INK} strokeWidth={3} />)}<rect x={a} y={1254} width={b - a} height={9} fill={PAPER} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={0} y={1290} width={SW} height={24} fill="#8A80B0" stroke={INK} strokeWidth={5} />
    {[{ x: 280, f: floorsL, c: '#FFD8B0', r: ORANGE2 }, { x: 790, f: floorsR, c: '#D8E8FF', r: TEAL2 }].map((h, i) => {
      const full = Math.floor(h.f), fr = h.f - full, topY = 1290 - 160 - (h.f - 1) * 150
      return <g key={i}>
        <Shadow x={h.x} y={1294} rx={200} />
        {Array.from({ length: full }, (_, k) => <g key={k}><rect x={h.x - 150} y={1290 - 160 - k * 150} width={300} height={k === 0 ? 160 : 150} fill={h.c} stroke={INK} strokeWidth={6} />{[-80, 0, 80].map((wx) => <rect key={wx} x={h.x + wx - 26} y={1290 - 130 - k * 150} width={52} height={60} rx={4} fill="#FFE48A" stroke={INK} strokeWidth={4} />)}</g>)}
        {fr > 0 && <rect x={h.x - 150} y={1290 - 160 - full * 150 + 150 * (1 - fr)} width={300} height={150 * fr} fill={h.c} stroke={INK} strokeWidth={6} />}
        <path d={`M${h.x - 180} ${topY + 4} L${h.x} ${topY - 110} L${h.x + 180} ${topY + 4}Z`} fill={h.r} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <rect x={h.x - 30} y={1290 - 90} width={60} height={90} rx={4} fill={HONEY2} stroke={INK} strokeWidth={5} />
      </g> })}
  </g>
)

// ---------------------------------------------------------------- 8. ROOFTOP AT NIGHT over the city (ending)
export const ROOF_FL = 1330
export const Rooftop: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-sky`} top="#141032" mid="#2E2668" bottom="#6A4A92" h={1400} />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={rnd(k * 3) * SW} cy={rnd(k * 7) * 700 + 60} r={1.5 + rnd(k * 11) * 2.5} fill="#FFFFFF" opacity={0.4 + 0.5 * Math.abs(Math.sin(t / 20 + k))} />)}
    <circle cx={860} cy={260} r={70} fill="#FFF4D0" /><Glow id={`${id}-moon`} x={860} y={260} r={300} c="#FFF0C0" o={0.4} />
    <Skyline y={1080} c="#3A3070" win={0.6} seed={41} />
    <Skyline y={1180} c="#2A2456" win={0.5} seed={43} />
    {/* rooftop parapet, water tower, string lights */}
    <g transform="translate(140 1080)"><rect x={-60} y={-180} width={120} height={140} rx={10} fill={BRICK2} stroke={INK} strokeWidth={5} /><path d="M-70 -180 L0 -230 L70 -180Z" fill={BRICK} stroke={INK} strokeWidth={5} /><path d="M-50 -40 L-60 120 M50 -40 L60 120 M-55 40 H55" stroke={INK} strokeWidth={6} /></g>
    <path d={`M0 760 Q540 880 ${SW} 760`} stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 12 }, (_, k) => { const x = k * 95 + 20, y = 760 + Math.sin((x / SW) * Math.PI) * 120 * 0.85
      return <g key={k}><circle cx={x} cy={y + 12} r={10} fill={['#FFD66A', '#FF8AB0', '#8AE0FF'][k % 3]} /><Glow id={`${id}-b${k}`} x={x} y={y + 12} r={40} c="#FFE8A0" o={0.5} /></g> })}
    <rect x={0} y={ROOF_FL - 70} width={SW} height={70} fill={BRICK} stroke={INK} strokeWidth={6} />
    <rect x={0} y={ROOF_FL - 84} width={SW} height={18} fill={BRICK2} stroke={INK} strokeWidth={5} />
    <rect x={0} y={ROOF_FL} width={SW} height={SH - ROOF_FL} fill="#3E3860" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} ${ROOF_FL} V${SH}`} stroke="#4E4874" strokeWidth={4} />)}
  </g>
)
