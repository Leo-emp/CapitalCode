// ============================================================
// "How to Get an 800 Credit Score": the sets. Each is layered far / mid / near with light, shadow and small living
// motion driven by t (frames). Floor line FL = 1440 (feet stand there, above the caption band at y 1450+).
// ============================================================
import React from 'react'
import { GREEN2, Grad, Glow, BB, rnd, SW, INK, CREAM, PLASTER, PLASTER2, HONEY, HONEY2, HONEYL, SAGE, SAGE2, TERRA, TERRA2, SKY, SKY2, SUN, SUN2, GOLD, GOLD2, GREEN, STEEL, STEEL2, DUSK0, DUSK1, DUSK2, LAMP } from './kit'

export const FL = 1440

// # potted monstera (x = pot centre, y = floor)
export const Plant: React.FC<{ x: number; y: number; s?: number; t: number; pot?: string }> = ({ x, y, s = 1, t, pot = TERRA }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={16} fill="#3A1E10" opacity={0.2} />
    {[[-70, -330, -30], [60, -360, 24], [-10, -420, -4], [90, -250, 40], [-100, -230, -48]].map(([lx, ly, r], k) => (
      <g key={k} transform={`translate(${lx} ${ly}) rotate(${(r as number) + Math.sin(t / 30 + k) * 2})`}>
        <path d={`M0 0 Q${-60} ${-40} 0 ${-120} Q60 -40 0 0Z`} fill={k % 2 ? SAGE2 : '#4F8A5C'} stroke={INK} strokeWidth={4} />
        <path d="M0 -6 V-110 M0 -40 L-22 -60 M0 -70 L20 -88" stroke="#2F5E3A" strokeWidth={3} />
      </g>))}
    {[[-70, -330], [60, -360], [-10, -420], [90, -250], [-100, -230]].map(([lx, ly], k) => <path key={k} d={`M0 -150 Q${(lx as number) * 0.5} ${(ly as number) * 0.6} ${lx} ${ly}`} stroke="#3F7A4A" strokeWidth={6} fill="none" />)}
    <path d="M-80 -150 H80 L64 0 H-64Z" fill={pot} stroke={INK} strokeWidth={6} />
    <rect x={-88} y={-168} width={176} height={26} rx={8} fill={TERRA2} stroke={INK} strokeWidth={5} />
  </g>
)

// ---------------------------------------------------------------- SUNLIT ATRIUM with the four-step stair (hook)
export const STAIR = [
  { top: 1330, x0: 170, x1: 910 },
  { top: 1220, x0: 230, x1: 850 },
  { top: 1110, x0: 290, x1: 790 },
  { top: 1000, x0: 350, x1: 730 },
]
export const Atrium: React.FC<{ id: string; t: number; lit: number[]; open?: number }> = ({ id, t, lit, open = 0 }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFEFD8" mid={PLASTER} bottom={PLASTER2} h={1460} />
    {/* tall arched windows with garden light */}
    {[70, 860].map((wx, i) => <g key={wx}>
      <path d={`M${wx} 980 V420 Q${wx + 75} 300 ${wx + 150} 420 V980Z`} fill={INK} />
      <path d={`M${wx + 12} 968 V428 Q${wx + 75} 318 ${wx + 138} 428 V968Z`} fill={SKY} />
      <Grad id={`${id}-win${i}`} top="#7FC6F5" bottom="#D9F2FF" x={wx + 12} y={330} w={126} h={638} />
      <path d={`M${wx + 12} 968 V428 Q${wx + 75} 318 ${wx + 138} 428 V968`} fill="none" stroke={INK} strokeWidth={0} />
      <path d={`M${wx + 12} 860 Q${wx + 75} 820 ${wx + 138} 850 V968 H${wx + 12}Z`} fill="#6FBF7A" />
      <circle cx={wx + 50} cy={820} r={40} fill="#4FA45F" /><circle cx={wx + 110} cy={810} r={46} fill="#5DB36B" />
      <path d={`M${wx + 75} 330 V968 M${wx + 12} 640 H${wx + 138}`} stroke={INK} strokeWidth={8} />
      <path d={`M${wx + (i ? 0 : 150)} 980 L${wx + (i ? -260 : 410)} 1440 H${wx + (i ? 40 : 110)} L${wx + (i ? 150 : 0)} 980Z`} fill="#FFF3C4" opacity={0.22} />
    </g>)}
    {/* crown moulding + pendant lamps */}
    <rect x={0} y={0} width={SW} height={60} fill={PLASTER2} /><rect x={0} y={60} width={SW} height={12} fill={HONEY2} opacity={0.5} />
    {[300, 780].map((lx, i) => <g key={lx} transform={`rotate(${Math.sin(t / 40 + i) * 1.5} ${lx} 72)`}><path d={`M${lx} 72 V200`} stroke={INK} strokeWidth={4} /><path d={`M${lx - 46} 250 Q${lx} 180 ${lx + 46} 250Z`} fill={SAGE2} stroke={INK} strokeWidth={5} /><circle cx={lx} cy={254} r={14} fill={LAMP} /><Glow id={`${id}-pl${i}`} x={lx} y={260} r={160} c={LAMP} o={0.4} /></g>)}
    {/* back wall arch around the door */}
    <path d="M330 1000 V560 Q540 380 750 560 V1000Z" fill={PLASTER2} stroke={INK} strokeWidth={6} />
    <path d="M360 1000 V575 Q540 420 720 575 V1000Z" fill="#E2BE95" />
    {/* the 800 door */}
    <g>
      <rect x={430} y={640} width={220} height={360} rx={14} fill={GREEN} stroke={INK} strokeWidth={8} />
      <rect x={430} y={640} width={220 * (1 - open * 0.85)} height={360} rx={14} fill="#1E8C52" stroke={INK} strokeWidth={8} />
      {open < 0.5 && <g>
        <rect x={452} y={668} width={176} height={140} rx={8} fill="none" stroke="#156B3E" strokeWidth={6} />
        <rect x={452} y={830} width={176} height={140} rx={8} fill="none" stroke="#156B3E" strokeWidth={6} />
        <rect x={480} y={700} width={120} height={70} rx={10} fill={GOLD} stroke={INK} strokeWidth={5} />
        <text x={540} y={756} textAnchor="middle" fill={INK} style={BB(58, 2)}>800</text>
        <circle cx={622} cy={830} r={11} fill={GOLD} stroke={INK} strokeWidth={4} />
      </g>}
      {open > 0 && <Glow id={`${id}-door`} x={540} y={820} r={260} c="#FFF6C8" o={open * 0.8} />}
    </g>
    {/* the stair: four steps, risers numbered, lit one by one */}
    {[...STAIR].reverse().map((st, ri) => {
      const i = 3 - ri, h = (i === 0 ? FL : STAIR[i - 1].top) - st.top, on = lit[i] ?? 0
      return <g key={i}>
        <rect x={st.x0} y={st.top} width={st.x1 - st.x0} height={h} fill={HONEY} stroke={INK} strokeWidth={6} />
        <rect x={st.x0} y={st.top} width={st.x1 - st.x0} height={18} fill={HONEYL} stroke={INK} strokeWidth={5} />
        <rect x={st.x0} y={st.top + h - 14} width={st.x1 - st.x0} height={14} fill={HONEY2} opacity={0.55} />
        {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${st.x0 + 40 + k * (st.x1 - st.x0 - 80) / 3} ${st.top + 26} V${st.top + h - 16}`} stroke={HONEY2} strokeWidth={3} opacity={0.35} />)}
        <circle cx={(st.x0 + st.x1) / 2} cy={st.top + h / 2 + 6} r={34} fill={on > 0.5 ? GOLD : HONEY2} stroke={INK} strokeWidth={5} />
        <text x={(st.x0 + st.x1) / 2} y={st.top + h / 2 + 26} textAnchor="middle" fill={on > 0.5 ? INK : HONEYL} style={BB(56)}>{i + 1}</text>
        {on > 0 && <Glow id={`${id}-st${i}`} x={(st.x0 + st.x1) / 2} y={st.top + h / 2} r={170} c={GOLD} o={0.5 * on} />}
      </g>
    })}
    {/* banister posts */}
    {STAIR.map((st, i) => <g key={i}><rect x={st.x0 - 18} y={st.top - 150} width={16} height={150} fill={CREAM} stroke={INK} strokeWidth={4} /><rect x={st.x1 + 2} y={st.top - 150} width={16} height={150} fill={CREAM} stroke={INK} strokeWidth={4} /></g>)}
    <path d={`M${STAIR[0].x0 - 10} ${STAIR[0].top - 150} L${STAIR[3].x0 - 10} ${STAIR[3].top - 150}`} stroke={HONEY2} strokeWidth={16} strokeLinecap="round" />
    <path d={`M${STAIR[0].x1 + 10} ${STAIR[0].top - 150} L${STAIR[3].x1 + 10} ${STAIR[3].top - 150}`} stroke={HONEY2} strokeWidth={16} strokeLinecap="round" />
    {/* floor: honey herringbone + runner rug */}
    <rect x={0} y={FL} width={SW} height={520} fill={HONEYL} />
    {Array.from({ length: 22 }, (_, k) => <path key={k} d={`M${k * 52 - 40} ${FL} l40 40 l-40 40 l40 40 l-40 40 l40 40 l-40 40 l40 40`} stroke={HONEY} strokeWidth={4} fill="none" opacity={0.6} />)}
    <rect x={0} y={FL - 6} width={SW} height={12} fill={INK} opacity={0.4} />
    <Plant x={95} y={FL} s={0.75} t={t} />
    <Plant x={985} y={FL} s={0.75} t={t + 40} pot={SAGE2} />
    {/* drifting dust motes in the sun */}
    {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={180 + rnd(k, 2) * 720 + Math.sin(t / 25 + k) * 18} cy={400 + ((rnd(k, 3) * 900 + t * 0.6) % 900)} r={2 + rnd(k, 5) * 2} fill="#FFFFFF" opacity={0.5} />)}
    <Glow id={`${id}-warm`} x={540} y={700} r={900} c="#FFF2C8" o={0.18} />
  </g>
)

// ---------------------------------------------------------------- shared wall bits
// # a framed picture (x,y centre)
export const Frame: React.FC<{ x: number; y: number; w: number; h: number; c: string; c2?: string }> = ({ x, y, w, h, c, c2 = SAGE }) => (
  <g>
    <rect x={x - w / 2 + 6} y={y - h / 2 + 8} width={w} height={h} rx={6} fill="#3A1E10" opacity={0.18} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={x - w / 2 + 12} y={y - h / 2 + 12} width={w - 24} height={h - 24} fill={c} />
    <path d={`M${x - w / 2 + 12} ${y + h / 2 - 12} L${x - w / 8} ${y} L${x + w / 10} ${y + h / 6} L${x + w / 4} ${y - h / 10} L${x + w / 2 - 12} ${y + h / 2 - 12}Z`} fill={c2} />
    <circle cx={x + w / 5} cy={y - h / 4} r={Math.min(w, h) / 10} fill={SUN} />
  </g>
)
// # wall clock with live hands
export const Clock: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 56, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 6} fill="#3A1E10" opacity={0.18} transform="translate(5 7)" />
    <circle r={r} fill={CREAM} stroke={INK} strokeWidth={7} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${-r + 8} V${-r + 18}`} stroke={INK} strokeWidth={4} transform={`rotate(${k * 30})`} />)}
    <path d="M0 0 V-24" stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 0.5})`} />
    <path d="M0 0 V-40" stroke={TERRA} strokeWidth={4} strokeLinecap="round" transform={`rotate(${t * 6})`} />
    <circle r={6} fill={INK} />
  </g>
)
// # wood floor band from FL down
const WoodFloor: React.FC<{ c?: string; c2?: string }> = ({ c = HONEYL, c2 = HONEY }) => (
  <g>
    <rect x={0} y={FL} width={SW} height={520} fill={c} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${FL + 28 + k * 56} H${SW}`} stroke={c2} strokeWidth={4} opacity={0.7} />)}
    {Array.from({ length: 18 }, (_, k) => <path key={k} d={`M${(k * 173) % SW} ${FL + 28 + (k % 9) * 56} v56`} stroke={c2} strokeWidth={3} opacity={0.6} />)}
    <rect x={0} y={FL - 6} width={SW} height={12} fill={INK} opacity={0.4} />
  </g>
)

// ---------------------------------------------------------------- MORNING KITCHEN (step one). Table top at y 1150.
export const TABLE_Y = 1150
export const Kitchen: React.FC<{ id: string; t: number; table?: boolean }> = ({ id, t, table = true }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFF4DE" mid="#FDE7C6" bottom="#F5D6AC" h={1460} />
    {/* subway tiles behind the counter */}
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 12 }, (_, k) => <rect key={`${r}-${k}`} x={k * 96 - (r % 2) * 48} y={700 + r * 40} width={92} height={36} rx={4} fill="#FFFFFF" stroke="#E6D3B8" strokeWidth={3} />))}
    {/* upper cabinets */}
    {[0, 1, 2].map((i) => <g key={i}><rect x={20 + i * 190} y={120} width={176} height={330} rx={10} fill={SAGE} stroke={INK} strokeWidth={6} /><rect x={40 + i * 190} y={140} width={136} height={290} rx={6} fill="none" stroke={SAGE2} strokeWidth={5} /><rect x={150 + i * 190} y={400} width={14} height={40} rx={6} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
    {/* window with morning sun */}
    <rect x={630} y={130} width={400} height={480} rx={14} fill={INK} />
    <Grad id={`${id}-sky`} top="#8FD0FF" bottom="#E3F5FF" x={642} y={142} w={376} h={456} />
    <circle cx={930} cy={250} r={52} fill={SUN} /><Glow id={`${id}-sun`} x={930} y={250} r={260} c={SUN} o={0.6} />
    {[0, 1].map((i) => <ellipse key={i} cx={680 + ((i * 190 + t * 0.6) % 340)} cy={330 + i * 70} rx={62} ry={20} fill="#FFFFFF" />)}
    <path d="M642 520 Q760 470 860 520 T1018 500 V598 H642Z" fill="#7CC487" />
    <path d="M830 142 V598 M642 370 H1018" stroke={INK} strokeWidth={10} />
    <path d="M630 130 Q700 210 640 330 L630 330Z M1030 130 Q960 210 1020 330 L1030 330Z" fill={TERRA} stroke={INK} strokeWidth={4} />
    {[700, 780, 870, 960].map((px, i) => <g key={px}><path d={`M${px - 26} 606 H${px + 26} L${px + 20} 650 H${px - 20}Z`} fill={[TERRA, CREAM, SAGE2, TERRA][i]} stroke={INK} strokeWidth={4} /><circle cx={px} cy={588} r={24} fill={['#5DAE6B', '#4F9A5E', '#6BBF77', '#4F9A5E'][i]} stroke={INK} strokeWidth={3} /></g>)}
    {/* counter run with stove + sink */}
    <rect x={0} y={980} width={SW} height={30} fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={0} y={1010} width={SW} height={430} fill={SAGE2} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={14 + i * 214} y={1030} width={196} height={390} rx={8} fill={SAGE} stroke={INK} strokeWidth={5} /><rect x={92 + i * 214} y={1050} width={40} height={12} rx={6} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
    {/* kettle steaming, toaster, mugs */}
    <path d="M110 980 Q100 900 170 890 Q240 900 230 980Z" fill={TERRA} stroke={INK} strokeWidth={6} />
    <path d="M230 930 L270 905" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2].map((k) => <path key={k} d={`M${265 + k * 8} ${880 - ((t * 1.2 + k * 25) % 80)} q12 -16 0 -32`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7 - ((t * 1.2 + k * 25) % 80) / 120} />)}
    <rect x={330} y={900} width={150} height={80} rx={20} fill={STEEL} stroke={INK} strokeWidth={6} /><rect x={360} y={888} width={40} height={14} rx={4} fill={INK} /><rect x={410} y={888} width={40} height={14} rx={4} fill={INK} />
    {[540, 600].map((mx, i) => <g key={mx}><rect x={mx} y={920} width={46} height={60} rx={8} fill={i ? GOLD : SKY2} stroke={INK} strokeWidth={5} /><path d={`M${mx + 46} 935 q20 0 0 30`} stroke={INK} strokeWidth={5} fill="none" /></g>)}
    {/* fridge with magnets at the right */}
    <rect x={880} y={640} width={200} height={800} rx={20} fill="#F4F6FA" stroke={INK} strokeWidth={7} />
    <path d="M880 900 H1080" stroke={INK} strokeWidth={5} />
    <rect x={900} y={700} width={14} height={160} rx={6} fill={STEEL2} /><rect x={900} y={940} width={14} height={180} rx={6} fill={STEEL2} />
    {[[960, 720, TERRA], [1010, 780, SKY2], [970, 980, GOLD], [1030, 1050, SAGE2]].map(([mx, my, mc], i) => <rect key={i} x={mx as number} y={my as number} width={40} height={50} rx={4} fill={mc as string} stroke={INK} strokeWidth={3} transform={`rotate(${i * 7 - 8} ${mx} ${my})`} />)}
    <WoodFloor />
    {table && <KTable />}
    <path d="M1018 142 L700 1440 H260 L642 142Z" fill="#FFF3C4" opacity={0.12} />
    <Glow id={`${id}-warm`} x={800} y={400} r={900} c="#FFF2C8" o={0.2} />
  </g>
)

// # the kitchen table on its own (draw it AFTER a character to stand them behind it)
export const KTable: React.FC<{ x0?: number; x1?: number }> = ({ x0 = 20, x1 = 1060 }) => (
  <g>
    <ellipse cx={(x0 + x1) / 2} cy={FL + 30} rx={(x1 - x0) / 2} ry={34} fill="#3A1E10" opacity={0.15} />
    <rect x={x0 + 40} y={TABLE_Y + 30} width={30} height={FL - TABLE_Y - 10} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={x1 - 70} y={TABLE_Y + 30} width={30} height={FL - TABLE_Y - 10} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={x0} y={TABLE_Y} width={x1 - x0} height={40} rx={10} fill={HONEY} stroke={INK} strokeWidth={6} />
    <rect x={x0} y={TABLE_Y} width={x1 - x0} height={12} rx={6} fill={HONEYL} />
    <path d={`M${x0 + 40} ${TABLE_Y + 40} H${x1 - 40}`} stroke={HONEY2} strokeWidth={14} />
  </g>
)

// ---------------------------------------------------------------- STUDY at golden hour (step two). Desk top at y 1180.
export const DESK_Y = 1180
export const Study: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#E9EEF7" mid="#DCE4F2" bottom="#C9D4EA" h={1460} />
    {/* wainscot */}
    <rect x={0} y={1000} width={SW} height={440} fill="#B8C6E2" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={20 + k * 136} y={1030} width={110} height={380} rx={6} fill="none" stroke="#9EAED0" strokeWidth={5} />)}
    <rect x={0} y={990} width={SW} height={16} fill={CREAM} stroke={INK} strokeWidth={4} />
    {/* bookshelf left */}
    <rect x={20} y={160} width={330} height={820} rx={10} fill={HONEY2} stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3].map((r) => <g key={r}>
      <rect x={36} y={176 + r * 200} width={298} height={180} fill="#6E4422" />
      {Array.from({ length: 9 }, (_, k) => { const bh = 120 + rnd(k + r * 9, 3) * 50, bw = 24 + rnd(k + r * 9, 5) * 10; return <rect key={k} x={44 + k * 32} y={356 + r * 200 - bh} width={bw} height={bh} rx={3} fill={[TERRA, SAGE2, SKY2, GOLD, CREAM, '#7E5BD6', TERRA2][(k + r * 3) % 7]} stroke={INK} strokeWidth={3} transform={k === 8 ? `rotate(-12 ${44 + k * 32} ${356 + r * 200})` : undefined} /> })}
      <rect x={36} y={356 + r * 200} width={298} height={20} fill={HONEY} stroke={INK} strokeWidth={4} />
    </g>)}
    {/* window, golden hour */}
    <rect x={430} y={160} width={420} height={560} rx={14} fill={INK} />
    <Grad id={`${id}-sky`} top="#FFB27A" mid="#FFD49A" bottom="#FFE9C4" x={442} y={172} w={396} h={536} />
    <circle cx={640} cy={560} r={70} fill="#FFF1B8" /><Glow id={`${id}-sun`} x={640} y={560} r={330} c="#FFD27A" o={0.6} />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={446 + k * 50} y={600 - rnd(k, 2) * 160} width={46} height={110 + rnd(k, 2) * 160} fill={['#C9849E', '#B47394', '#D59AAE'][k % 3]} opacity={0.75} />)}
    <path d="M640 172 V708 M442 440 H838" stroke={INK} strokeWidth={10} />
    {/* corkboard with pinned notes */}
    <rect x={880} y={220} width={180} height={300} rx={8} fill="#C98F5A" stroke={INK} strokeWidth={6} />
    {[[900, 250, SUN], [970, 270, '#FFC9D6'], [910, 370, SKY], [980, 400, '#C8F2CF']].map(([nx, ny, nc], i) => <g key={i}><rect x={nx as number} y={ny as number} width={66} height={66} fill={nc as string} stroke={INK} strokeWidth={3} transform={`rotate(${i * 9 - 10} ${nx} ${ny})`} /><circle cx={(nx as number) + 33} cy={(ny as number) + 6} r={6} fill={TERRA} /></g>)}
    <Clock x={960} y={640} r={52} t={t} />
    {/* desk + lamp + mug + books */}
    <rect x={80} y={DESK_Y + 30} width={36} height={FL - DESK_Y - 30} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={960} y={DESK_Y + 30} width={36} height={FL - DESK_Y - 30} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={640} y={DESK_Y + 30} width={330} height={220} fill={HONEY} stroke={INK} strokeWidth={5} />
    {[0, 1].map((i) => <g key={i}><rect x={650} y={DESK_Y + 40 + i * 104} width={310} height={94} rx={6} fill={HONEYL} stroke={INK} strokeWidth={4} /><rect x={785} y={DESK_Y + 80 + i * 104} width={40} height={12} rx={6} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={40} y={DESK_Y} width={1000} height={40} rx={8} fill={HONEY} stroke={INK} strokeWidth={6} />
    <rect x={40} y={DESK_Y} width={1000} height={12} rx={6} fill={HONEYL} />
    <g><path d="M940 1180 L930 1150 H1000 L990 1180Z" fill={INK} /><path d="M965 1150 L925 1020 L985 960" stroke={INK} strokeWidth={10} fill="none" /><path d="M960 930 L1040 990 L1010 1010 L940 960Z" fill={TERRA} stroke={INK} strokeWidth={5} /><Glow id={`${id}-lamp`} x={1000} y={1060} r={230} c={LAMP} o={0.5} /></g>
    <WoodFloor c="#C99A6A" c2="#A97A4C" />
    <path d="M838 172 L1000 1440 H500 L442 708Z" fill="#FFE1A8" opacity={0.14} />
    <Glow id={`${id}-warm`} x={640} y={500} r={800} c="#FFD9A0" o={0.18} />
  </g>
)

// ---------------------------------------------------------------- EVENING LIVING ROOM (step three, oldest card)
export const LivingEve: React.FC<{ id: string; t: number; tv?: number }> = ({ id, t, tv = 0 }) => (
  <g>
    <Grad id={`${id}-wall`} top="#3E3A74" mid="#4E4888" bottom="#5E5596" h={1460} />
    {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100 + 10} y={0} width={48} height={1460} fill="#FFFFFF" opacity={0.04} />)}
    {/* window with dusk city */}
    <rect x={40} y={180} width={330} height={560} rx={12} fill={INK} />
    <Grad id={`${id}-sky`} top={DUSK0} mid={DUSK1} bottom="#B06AA0" x={52} y={192} w={306} h={536} />
    {Array.from({ length: 6 }, (_, k) => { const bh = 120 + rnd(k, 3) * 200; return <g key={k}><rect x={52 + k * 52} y={728 - bh} width={48} height={bh} fill={['#2A2558', '#342D6A', '#221E4C'][k % 3]} />{Array.from({ length: Math.floor(bh / 34) }, (_, r) => rnd(k * 7 + r, 5) > 0.45 ? <rect key={r} x={60 + k * 52} y={740 - bh + r * 34} width={12} height={14} fill={LAMP} opacity={0.6 + 0.3 * Math.sin(t / 12 + k + r)} /> : null)}</g> })}
    <circle cx={290} cy={270} r={30} fill="#FFF4D0" />
    <path d="M205 192 V728 M52 460 H358" stroke={INK} strokeWidth={9} />
    {/* wall TV */}
    <rect x={470} y={300} width={540} height={330} rx={16} fill="#15131F" stroke={INK} strokeWidth={8} />
    <rect x={488} y={318} width={504} height={294} rx={6} fill={tv > 0 ? '#1B1830' : '#0E0C16'} />
    {tv > 0 && <g opacity={tv}>
      <Grad id={`${id}-tvsky`} top="#FF8A5B" bottom="#5B3FA0" x={488} y={318} w={504} h={294} />
      <circle cx={740} cy={500} r={70} fill={SUN} opacity={0.9} />
      <path d="M488 560 Q620 500 740 560 T992 540 V612 H488Z" fill="#2A1E50" />
      <rect x={510} y={336} width={170} height={36} rx={8} fill="#E8483E" /><text x={595} y={364} textAnchor="middle" fill="#FFFFFF" style={BB(30, 2)}>STREAM+</text>
      <rect x={510} y={590} width={460} height={8} rx={4} fill="#FFFFFF" opacity={0.4} /><rect x={510} y={590} width={460 * ((t % 300) / 300)} height={8} rx={4} fill="#E8483E" />
      <Glow id={`${id}-tvg`} x={740} y={470} r={500} c="#9A7BFF" o={0.3} />
    </g>}
    {tv <= 0 && <path d="M520 330 L640 330 L560 600 L488 600Z" fill="#FFFFFF" opacity={0.06} />}
    {/* wall shelf above the TV + framed photos right */}
    <rect x={500} y={220} width={480} height={18} rx={4} fill={HONEY} stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={530 + k * 26} y={150} width={22} height={70} rx={3} fill={[TERRA, SUN2, SAGE, SKY2, CREAM][k]} stroke={INK} strokeWidth={3} />)}
    <path d="M760 218 H820 L812 180 H768Z" fill={TERRA} stroke={INK} strokeWidth={3} />{[-20, 0, 20].map((d, k) => <ellipse key={k} cx={790 + d} cy={160 - (k % 2) * 14} rx={14} ry={26} fill={SAGE2} stroke={INK} strokeWidth={3} transform={`rotate(${d * 1.5} ${790 + d} 180)`} />)}
    <rect x={880} y={140} width={70} height={80} rx={4} fill={HONEY2} stroke={INK} strokeWidth={3} /><rect x={890} y={150} width={50} height={60} fill={SKY} />
    <Frame x={1040} y={820} w={110} h={150} c="#FFB27A" c2={SAGE2} />
    <Frame x={60} y={900} w={90} h={110} c={SKY} />
    {/* console under TV */}
    <rect x={500} y={1010} width={480} height={170} rx={12} fill={HONEY2} stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <rect key={i} x={516 + i * 154} y={1026} width={140} height={138} rx={8} fill={HONEY} stroke={INK} strokeWidth={4} />)}
    {/* floor lamp */}
    <path d="M430 1440 V740" stroke={INK} strokeWidth={8} /><path d="M370 740 L490 740 L460 640 L400 640Z" fill={CREAM} stroke={INK} strokeWidth={5} /><Glow id={`${id}-fl`} x={430} y={760} r={300} c={LAMP} o={0.55} />
    {/* sofa front-left */}
    <rect x={-40} y={1100} width={440} height={170} rx={40} fill={TERRA} stroke={INK} strokeWidth={8} />
    <rect x={-40} y={1220} width={460} height={160} rx={30} fill={TERRA2} stroke={INK} strokeWidth={8} />
    <rect x={260} y={1130} width={110} height={100} rx={22} fill={SUN2} stroke={INK} strokeWidth={6} transform="rotate(8 315 1180)" />
    <WoodFloor c="#8A6A9A" c2="#6E527E" />
    <ellipse cx={680} cy={1600} rx={420} ry={80} fill="#C56A8A" stroke={INK} strokeWidth={6} />
    <ellipse cx={680} cy={1600} rx={340} ry={58} fill="none" stroke={SUN} strokeWidth={5} strokeDasharray="18 12" />
  </g>
)

// ---------------------------------------------------------------- BANK HALL (banks close cards; hard inquiry)
export const BankHall: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#F3EEE4" mid="#E7DFD0" bottom="#D6CBB7" h={1460} />
    {/* columns */}
    {[60, 1020].map((cx) => <g key={cx}><rect x={cx - 50} y={150} width={100} height={1290} fill={CREAM} stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <path key={k} d={`M${cx - 30 + k * 30} 190 V1400`} stroke="#D9CDB6" strokeWidth={6} />)}<rect x={cx - 66} y={130} width={132} height={40} fill={PLASTER2} stroke={INK} strokeWidth={5} /></g>)}
    {/* sign */}
    <rect x={260} y={170} width={560} height={110} rx={10} fill={GREEN} stroke={INK} strokeWidth={7} />
    <text x={540} y={252} textAnchor="middle" fill={GOLD} stroke={INK} strokeWidth={4} paintOrder="stroke" style={BB(84, 12)}>BANK</text>
    <Clock x={900} y={225} r={50} t={t} />
    {/* back windows (teller) */}
    {[0, 1, 2].map((i) => <g key={i}><rect x={150 + i * 270} y={380} width={240} height={420} rx={10} fill={INK} /><Grad id={`${id}-w${i}`} top="#CFE8F5" bottom="#F2F9FD" x={162 + i * 270} y={392} w={216} h={396} /><path d={`M${270 + i * 270} 392 V788`} stroke={INK} strokeWidth={6} /><circle cx={270 + i * 270} cy={460} r={26} fill={GOLD} stroke={INK} strokeWidth={4} /><text x={270 + i * 270} y={472} textAnchor="middle" fill={INK} style={BB(34)}>{i + 1}</text></g>)}
    {/* teller counter (top y 1060) */}
    <rect x={0} y={1060} width={SW} height={36} fill={GREEN2} stroke={INK} strokeWidth={6} />
    <rect x={0} y={1096} width={SW} height={344} fill="#E6DCC8" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={20 + k * 180} y={1120} width={160} height={300} rx={8} fill="none" stroke="#CDBFA4" strokeWidth={6} />)}
    {/* glass partition above counter */}
    <rect x={0} y={820} width={SW} height={240} fill="#DFF3FF" opacity={0.35} />
    <path d="M0 820 H1080" stroke={INK} strokeWidth={5} />
    {[270, 540, 810].map((gx) => <path key={gx} d={`M${gx} 820 V1060`} stroke={INK} strokeWidth={5} />)}
    <path d="M120 840 L200 1040 M640 840 L720 1040" stroke="#FFFFFF" strokeWidth={8} opacity={0.5} />
    {/* marble floor */}
    <rect x={0} y={FL} width={SW} height={520} fill="#EDE6DA" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, k) => (r + k) % 2 ? <rect key={`${r}-${k}`} x={k * 180} y={FL + r * 90} width={180} height={90} fill="#D9CFBE" /> : null))}
    <rect x={0} y={FL - 6} width={SW} height={12} fill={INK} opacity={0.4} />
    <Glow id={`${id}-warm`} x={540} y={500} r={800} c="#FFF2C8" o={0.2} />
  </g>
)
