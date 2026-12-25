// ============================================================
// HERO EXPLAINS "10 Financial Goals Before 25": the new sets (rooms / streets) of this video.
// Every set is layered (far detail / mid furniture / near props) so no shot is an empty backdrop (rule r136), and the
// floor sits at FL (y 1440) so feet stay above the caption band. Sets from the payday video are reused where the goal
// happens in the same kind of place (bank, kitchen, café, study), so the show has a home; the rest are new here.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, rnd, INK, SW, WOOD, WOOD2, BUTTER, ROSE, RED, GREEN, STEEL, COIN, PURPLE, TEAL, ORANGE, PINK, NAVY, SKY, rain } from './props'
import { FL, Plant } from '../heropay/sets'

export { FL, Plant }

export const Floor: React.FC<{ y?: number; a?: string; b?: string; tiles?: boolean }> = ({ y = FL, a = WOOD, b = WOOD2, tiles }) => (
  <g>
    <rect x={0} y={y} width={SW} height={1920 - y} fill={a} />
    {tiles
      ? Array.from({ length: 8 }, (_, r) => Array.from({ length: 7 }, (_, c) => (r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 160 - (r % 2) * 80} y={y + r * 70} width={160} height={70} fill={b} opacity={0.35} /> : null))
      : <>
        {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 ${y + 30 + k * 64} H${SW}`} stroke={b} strokeWidth={4} opacity={0.6} />)}
        {Array.from({ length: 14 }, (_, k) => <path key={`v${k}`} d={`M${(k * 173 + (k % 2) * 60) % SW} ${y + (k % 8) * 64} v64`} stroke={b} strokeWidth={4} opacity={0.5} />)}
      </>}
    <rect x={0} y={y - 8} width={SW} height={14} fill="#7A4A2A" />
  </g>
)

// # string lights across the top of a room (bulbs twinkle with t)
const Lights: React.FC<{ y: number; t: number; n?: number }> = ({ y, t, n = 11 }) => (
  <g>
    <path d={`M-20 ${y} Q${SW / 2} ${y + 90} ${SW + 20} ${y}`} stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({ length: n }, (_, i) => {
      const u = (i + 0.5) / n, x = u * SW, yy = y + 90 * 4 * u * (1 - u) * 0.5 + 10
      return <g key={i}><circle cx={x} cy={yy} r={11} fill={[BUTTER, PINK, SKY, '#B8F0A0'][i % 4]} stroke={INK} strokeWidth={3} />
        <circle cx={x} cy={yy} r={26} fill={[BUTTER, PINK, SKY, '#B8F0A0'][i % 4]} opacity={0.18 + 0.12 * Math.sin(t / 7 + i)} /></g>
    })}
  </g>
)

// # a framed window; sky colours + skyline; `night` adds a moon and lit windows
export const CityWindow: React.FC<{ id: string; x: number; y: number; w: number; h: number; t: number; night?: boolean; dusk?: boolean }> = ({ id, x, y, w, h, t, night, dusk }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#9AD6F4" stroke={INK} strokeWidth={9} />
    <Grad id={`${id}-sky`} top={night ? '#1B2350' : dusk ? '#FF9A6A' : '#7CC4F0'} bottom={night ? '#3A3A7A' : dusk ? '#FFD9A0' : '#DDF2FF'} x={x + 4} y={y + 4} w={w - 8} h={h - 8} />
    {night ? <><circle cx={x + w * 0.75} cy={y + h * 0.22} r={34} fill="#FFF6D0" /><Glow id={`${id}-moon`} x={x + w * 0.75} y={y + h * 0.22} r={120} c="#FFF6D0" o={0.4} />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={x + 20 + rnd(i, 4) * (w - 40)} cy={y + 20 + rnd(i, 6) * h * 0.4} r={2.5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t / 9 + i)} />)}</>
      : <><circle cx={x + w * 0.78} cy={y + h * 0.22} r={36} fill="#FFF2A8" /><Glow id={`${id}-sun`} x={x + w * 0.78} y={y + h * 0.22} r={130} c="#FFF6C8" o={0.5} /></>}
    {/* skyline */}
    {Array.from({ length: 7 }, (_, i) => {
      const bw = w / 7, bh = h * (0.25 + rnd(i, 9) * 0.35), bx = x + i * bw
      return <g key={i}>
        <rect x={bx + 2} y={y + h - bh - 4} width={bw - 4} height={bh} fill={night ? '#2A2E5A' : dusk ? '#C87A6A' : ['#B8C8E0', '#C8D8EA', '#A8BCD8'][i % 3]} />
        {Array.from({ length: 6 }, (_, j) => <rect key={j} x={bx + 10 + (j % 2) * (bw / 2 - 6)} y={y + h - bh + 10 + Math.floor(j / 2) * 34} width={bw / 2 - 20} height={16} fill={night ? (rnd(i * 6 + j, 2) > 0.4 ? '#FFE29A' : '#3A3E6A') : '#FFFFFF'} opacity={night ? 0.9 : 0.5} />)}
      </g>
    })}
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={INK} strokeWidth={8} />
    <rect x={x - 20} y={y + h - 6} width={w + 40} height={30} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
  </g>
)

// ---------------------------------------------------------------- the hook: your bedroom at sunset
export const Bedroom: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFD9C8" mid="#FFCDB8" bottom="#F7B8A0" h={FL} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${90 + i * 180} 0 V${FL}`} stroke="#FFFFFF" strokeWidth={30} opacity={0.12} />)}
    <Lights y={70} t={t} />
    <CityWindow id={`${id}-w`} x={80} y={250} w={400} h={480} t={t} dusk />
    {/* poster wall: a map, a mountain poster, a photo strip */}
    <rect x={600} y={240} width={190} height={250} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M616 470 L670 360 L710 420 L740 380 L776 470 Z" fill={TEAL} stroke={INK} strokeWidth={4} />
    <circle cx={740} cy={300} r={22} fill={BUTTER} />
    <rect x={820} y={260} width={170} height={120} rx={6} fill="#E8F2E0" stroke={INK} strokeWidth={6} />
    <path d="M836 300 q30 -20 50 0 t60 10 M840 340 q40 10 80 -6" stroke={GREEN} strokeWidth={6} fill="none" />
    <circle cx={900} cy={318} r={8} fill={RED} />
    {[0, 1, 2].map((i) => <rect key={i} x={830 + i * 52} y={410} width={44} height={56} rx={4} fill={[SKY, PINK, BUTTER][i]} stroke={INK} strokeWidth={4} transform={`rotate(${(i - 1) * 6} ${852 + i * 52} 438)`} />)}
    {/* shelf with books + trophy */}
    <rect x={600} y={600} width={390} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {[RED, BUTTER, SKY, PURPLE, GREEN].map((c, k) => <rect key={k} x={620 + k * 30} y={500 + (k % 2) * 10} width={26} height={100 - (k % 2) * 10} rx={4} fill={c} stroke={INK} strokeWidth={4} />)}
    <Plant x={900} y={600} s={0.5} />
    {/* bed (left) */}
    <rect x={20} y={1110} width={420} height={250} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={20} y={1180} width={420} height={180} rx={16} fill={SKY} stroke={INK} strokeWidth={7} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${40 + i * 80} 1190 v160`} stroke="#FFFFFF" strokeWidth={10} opacity={0.4} />)}
    <rect x={40} y={1090} width={150} height={70} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={0} y={980} width={40} height={460} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={30} y={1360} width={30} height={80} fill={WOOD2} /><rect x={400} y={1360} width={30} height={80} fill={WOOD2} />
    <Floor a="#C88A58" b="#A8683E" />
    <ellipse cx={640} cy={FL + 70} rx={360} ry={60} fill={PINK} opacity={0.35} stroke={INK} strokeWidth={4} />
  </g>
)

// ---------------------------------------------------------------- rainy street at dusk (life gets difficult)
export const RainStreet: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-sky`} top="#5A6A9A" mid="#7A88B0" bottom="#A8B0C8" h={FL} />
    {Array.from({ length: 6 }, (_, i) => {
      const bx = -40 + i * 200, bh = 700 + rnd(i, 2) * 400
      return <g key={i}>
        <rect x={bx} y={FL - 200 - bh} width={180} height={bh} fill={['#6A6A8E', '#7A7AA0', '#5E6688'][i % 3]} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, j) => <rect key={j} x={bx + 20 + (j % 3) * 52} y={FL - 170 - bh + Math.floor(j / 3) * 110} width={36} height={60} rx={4} fill={rnd(i * 12 + j, 7) > 0.45 ? '#FFE29A' : '#4A4E70'} />)}
      </g>
    })}
    {/* dark clouds */}
    {[[200, 160, 160], [520, 120, 200], [880, 170, 170]].map(([cx, cy, r], i) => <g key={i} opacity={0.9}>
      <ellipse cx={cx + Math.sin(t / 40 + i) * 10} cy={cy} rx={r} ry={r * 0.45} fill="#4A5274" />
      <ellipse cx={cx + 60} cy={cy - 30} rx={r * 0.6} ry={r * 0.4} fill="#525C80" />
    </g>)}
    {/* street lamp */}
    <rect x={930} y={720} width={18} height={FL - 720} fill="#3A3E52" stroke={INK} strokeWidth={4} />
    <path d="M900 720 h80 l-14 -40 h-52 Z" fill="#3A3E52" stroke={INK} strokeWidth={5} />
    <Glow id={`${id}-lamp`} x={940} y={760} r={260} c="#FFE6A0" o={0.45} />
    {/* sidewalk + road */}
    <rect x={0} y={FL - 200} width={SW} height={200} fill="#8A8EA4" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${i * 170} ${FL - 200} v200`} stroke="#6E7288" strokeWidth={5} />)}
    <rect x={0} y={FL} width={SW} height={1920 - FL} fill="#3E4256" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={i * 240 + 40} y={FL + 120} width={140} height={18} rx={9} fill="#E8E2C8" opacity={0.7} />)}
    {[[180, FL + 40, 90], [700, FL + 70, 120]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={14} fill="#8AA0D0" opacity={0.5} />)}
    {rain(t, 70)}
  </g>
)

// # a small broken-down car with smoke from the bonnet (front faces right)
export const BrokenCar: React.FC<{ x: number; y: number; s?: number; t: number; smoke?: number }> = ({ x, y, s = 1, t, smoke = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={260} ry={22} fill="#00000040" />
    <path d="M-240 -40 Q-240 -90 -190 -96 L-120 -170 H100 L170 -96 Q240 -90 240 -40 V-10 H-240 Z" fill={ORANGE} stroke={INK} strokeWidth={8} />
    <path d="M-100 -150 H-10 V-100 H-150 Z M10 -150 H90 L140 -100 H10 Z" fill="#CFE6FF" stroke={INK} strokeWidth={6} />
    {[-150, 150].map((wx) => <g key={wx}><circle cx={wx} cy={-6} r={50} fill="#2A2A3A" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-6} r={20} fill={STEEL} /></g>)}
    <rect x={210} y={-70} width={30} height={22} rx={6} fill={BUTTER} stroke={INK} strokeWidth={4} />
    {/* raised bonnet */}
    <path d="M110 -96 L230 -140 L240 -100" fill={ORANGE} stroke={INK} strokeWidth={7} />
    {smoke > 0 && Array.from({ length: 5 }, (_, i) => {
      const u = ((t / 50 + i / 5) % 1)
      return <circle key={i} cx={180 + u * 40 + Math.sin(u * 6 + i) * 20} cy={-120 - u * 260} r={30 + u * 50} fill="#D8D8E0" opacity={(1 - u) * 0.8 * smoke} />
    })}
    {/* hazard triangle */}
    <g transform="translate(-330 0)"><path d="M0 -90 L50 0 H-50 Z" fill="none" stroke={RED} strokeWidth={12} strokeLinejoin="round" /></g>
  </g>
)

// ---------------------------------------------------------------- cowork office (income streams / skills)
export const Cowork: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#E4ECF2" mid="#DCE6EE" bottom="#CAD6E2" h={FL} />
    <CityWindow id={`${id}-w`} x={40} y={170} w={1000} h={560} t={t} />
    {/* hanging lamps */}
    {[220, 540, 860].map((x, i) => <g key={x}>
      <path d={`M${x} 0 V120`} stroke={INK} strokeWidth={4} />
      <path d={`M${x - 60} 170 Q${x} 90 ${x + 60} 170 Z`} fill={[TEAL, BUTTER, ORANGE][i]} stroke={INK} strokeWidth={6} />
      <Glow id={`${id}-l${i}`} x={x} y={200} r={160} c="#FFF2C0" o={0.35} />
    </g>)}
    {/* back counter with plants and a coffee machine */}
    <rect x={0} y={860} width={SW} height={40} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={0} y={900} width={SW} height={FL - 900} fill="#F2F4F8" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={20 + k * 180} y={930} width={160} height={FL - 980} rx={10} fill="#E2E8F0" stroke={INK} strokeWidth={4} />)}
    <Plant x={90} y={860} s={0.6} pot={TEAL} />
    <Plant x={1000} y={860} s={0.6} pot={ORANGE} />
    <rect x={720} y={770} width={90} height={90} rx={10} fill="#3A3E52" stroke={INK} strokeWidth={5} />
    <rect x={736} y={790} width={58} height={20} rx={4} fill={TEAL} />
    <rect x={250} y={790} width={120} height={70} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d="M260 840 L290 810 L320 830 L360 800" stroke={GREEN} strokeWidth={6} fill="none" />
    <Floor a="#BFC8D4" b="#A8B2C0" tiles />
  </g>
)

// # a long work desk top (drawn in front of the hero's legs)
export const WorkDesk: React.FC<{ x: number; y: number; w: number; col?: string }> = ({ x, y, w, col = '#F2F4F8' }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={30} rx={10} fill={col} stroke={INK} strokeWidth={7} />
    <path d={`M${x - w / 2 + 40} ${y + 30} V${FL} M${x + w / 2 - 40} ${y + 30} V${FL}`} stroke={INK} strokeWidth={14} />
  </g>
)

// ---------------------------------------------------------------- creator room (assets: channel, music, products)
export const CreatorRoom: React.FC<{ id: string; t: number; night?: boolean }> = ({ id, t, night }) => (
  <g>
    <Grad id={`${id}-wall`} top={night ? '#1E1A40' : '#5A3E9A'} mid={night ? '#2A2456' : '#6A4CAA'} bottom={night ? '#342C66' : '#7A5CB8'} h={FL} />
    {/* acoustic foam panels */}
    {Array.from({ length: 2 }, (_, r) => Array.from({ length: 3 }, (_, c) => <g key={`${r}-${c}`}>
      <rect x={560 + c * 140} y={220 + r * 140} width={124} height={124} rx={8} fill={night ? '#2E285E' : '#4A3488'} stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${570 + c * 140} ${250 + r * 140 + k * 34} h104`} stroke="#00000030" strokeWidth={8} />)}
    </g>))}
    {/* neon play sign */}
    <g transform="translate(260 340)">
      <rect x={-150} y={-100} width={300} height={200} rx={50} fill="none" stroke={RED} strokeWidth={16} />
      <path d="M-40 -50 L60 0 L-40 50 Z" fill="none" stroke={RED} strokeWidth={14} strokeLinejoin="round" />
      <Glow id={`${id}-neon`} x={0} y={0} r={260} c="#FF6A6A" o={0.25 + 0.05 * Math.sin(t / 6)} />
    </g>
    {/* shelf with vinyls, product boxes, a mic */}
    <rect x={40} y={640} width={440} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${90 + i * 60} 580)`}><circle r={52} fill="#1E1E28" stroke={INK} strokeWidth={5} /><circle r={16} fill={[ORANGE, TEAL, PINK][i]} /></g>)}
    {[0, 1].map((i) => <rect key={i} x={300 + i * 80} y={560 - i * 20} width={66} height={80 + i * 20} rx={8} fill={[PURPLE, TEAL][i]} stroke={INK} strokeWidth={5} />)}
    <rect x={560} y={560} width={420} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {/* guitar on the wall */}
    <g transform="translate(900 800) rotate(-14)">
      <path d="M0 -260 V-60" stroke={WOOD2} strokeWidth={22} />
      <ellipse cx={0} cy={0} rx={80} ry={100} fill={ORANGE} stroke={INK} strokeWidth={7} />
      <ellipse cx={0} cy={-70} rx={60} ry={60} fill={ORANGE} stroke={INK} strokeWidth={7} />
      <circle cx={0} cy={-20} r={22} fill="#3A2210" />
    </g>
    {/* ring light on a stand */}
    <g transform="translate(130 900)">
      <circle r={90} fill="none" stroke="#FFFFFF" strokeWidth={22} />
      <circle r={90} fill="none" stroke={INK} strokeWidth={4} />
      <Glow id={`${id}-ring`} x={0} y={0} r={200} c="#FFFFFF" o={night ? 0.15 : 0.3} />
      <path d="M0 90 V540 M-60 540 L0 470 L60 540" stroke="#3A3E52" strokeWidth={10} fill="none" />
    </g>
    <Floor a={night ? '#3A2E5A' : '#6A4A8A'} b={night ? '#2A2046' : '#58397A'} />
    <ellipse cx={560} cy={FL + 80} rx={420} ry={70} fill="#FF6FA8" opacity={0.25} stroke={INK} strokeWidth={4} />
  </g>
)

// ---------------------------------------------------------------- planning room (the five-year plan)
const BLUE_ = '#3A8BE8'
export const PlanRoom: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#E8F0FF" mid="#DCE6FA" bottom="#C8D6F2" h={FL} />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i % 10) * 110 + 50} cy={Math.floor(i / 10) * 40 + 40} r={4} fill="#FFFFFF" opacity={0.6} />)}
    {/* big whiteboard */}
    <rect x={70} y={230} width={940} height={600} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
    <rect x={70} y={830} width={940} height={24} rx={8} fill={STEEL} stroke={INK} strokeWidth={6} />
    {/* faint grid on the board so it reads as a real whiteboard, not a blank panel */}
    {Array.from({ length: 13 }, (_, i) => <path key={`gx${i}`} d={`M${140 + i * 70} 250 V812`} stroke="#DCE8F8" strokeWidth={3} />)}
    {Array.from({ length: 8 }, (_, i) => <path key={`gy${i}`} d={`M90 ${300 + i * 70} H990`} stroke="#DCE8F8" strokeWidth={3} />)}
    {/* bunting across the top */}
    <path d="M0 40 Q540 130 1080 40" stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({ length: 12 }, (_, i) => { const u = (i + 0.5) / 12, x = u * 1080, y = 40 + 360 * u * (1 - u) * 0.5 + 6; return <path key={`b${i}`} d={`M${x - 26} ${y} L${x + 26} ${y} L${x} ${y + 50} Z`} fill={[RED, BUTTER, SKY, GREEN, PINK, PURPLE][i % 6]} stroke={INK} strokeWidth={3} /> })}
    {/* low cabinet under the board: books, a globe, a desk lamp, a trophy */}
    <rect x={40} y={1080} width={1000} height={360} rx={14} fill="#C88A58" stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <rect key={`d${i}`} x={60 + i * 245} y={1170} width={225} height={250} rx={10} fill="#B8774A" stroke={INK} strokeWidth={5} />)}
    {[0, 1, 2, 3].map((i) => <circle key={`h${i}`} cx={172 + i * 245} cy={1200} r={9} fill={BUTTER} stroke={INK} strokeWidth={3} />)}
    <rect x={30} y={1066} width={1020} height={26} rx={8} fill="#A8683E" stroke={INK} strokeWidth={6} />
    {[RED, BUTTER, BLUE_, GREEN, PURPLE, ORANGE].map((c, k) => <rect key={`bk${k}`} x={420 + k * 30} y={970 + (k % 3) * 10} width={26} height={96 - (k % 3) * 10} rx={4} fill={c} stroke={INK} strokeWidth={4} />)}
    <g transform="translate(700 1000)"><circle r={50} fill={SKY} stroke={INK} strokeWidth={6} /><path d="M-30 -20 q20 10 10 30 q-20 10 -16 -10 M10 -40 q20 20 30 0" fill="#7ACB7A" stroke={INK} strokeWidth={3} /><path d="M0 50 V66 M-30 66 H30" stroke={INK} strokeWidth={8} /></g>
    <g transform="translate(900 1066)"><path d="M0 0 L-10 -90 L40 -140" stroke={INK} strokeWidth={8} fill="none" /><path d="M24 -150 L80 -130 L50 -96 Z" fill={BUTTER} stroke={INK} strokeWidth={5} /></g>
    <g transform="translate(300 1066)"><path d="M-30 -80 H30 V-60 Q30 -20 0 -20 Q-30 -20 -30 -60 Z" fill={BUTTER} stroke={INK} strokeWidth={5} /><rect x={-8} y={-20} width={16} height={12} fill={BUTTER} stroke={INK} strokeWidth={3} /><rect x={-24} y={-8} width={48} height={10} fill={WOOD} stroke={INK} strokeWidth={3} /></g>
    {[[110, 260, BUTTER, -4], [880, 270, PINK, 5], [120, 690, SKY, 3], [900, 700, '#C8F0B0', -5]].map(([x, y, c, r], k) => <g key={k} transform={`rotate(${r} ${x} ${y})`}>
      <rect x={x as number} y={y as number} width={86} height={86} fill={c as string} stroke={INK} strokeWidth={4} />
      <rect x={(x as number) + 12} y={(y as number) + 30} width={60} height={8} rx={4} fill="#00000025" /><rect x={(x as number) + 12} y={(y as number) + 50} width={44} height={8} rx={4} fill="#00000025" />
    </g>)}
    {/* markers on the tray */}
    {[RED, BLUE_, GREEN].map((c, i) => <rect key={i} x={760 + i * 60} y={818} width={50} height={14} rx={6} fill={c} stroke={INK} strokeWidth={3} />)}
    <Plant x={1010} y={FL} s={0.9} pot={TEAL} />
    <Clock2 x={140} y={130} t={t} />
    <Floor a="#D8C0A0" b="#BFA27E" />
  </g>
)
const Clock2: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={52} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <path d="M0 0 V-30" stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 0.5})`} />
    <path d="M0 0 V-42" stroke={RED} strokeWidth={4} strokeLinecap="round" transform={`rotate(${t * 6})`} />
  </g>
)

// ---------------------------------------------------------------- building site (the foundation)
export const BuildSite: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-sky`} top="#6AB8F0" mid="#A8D8F8" bottom="#FFE8C0" h={FL} />
    <circle cx={860} cy={240} r={70} fill="#FFF2A8" /><Glow id={`${id}-sun`} x={860} y={240} r={260} c="#FFF6C8" o={0.5} />
    {[0, 1, 2].map((i) => { const cx = ((i * 380 + t * 0.8) % 1300) - 110; return <g key={i}><ellipse cx={cx} cy={180 + i * 70} rx={90} ry={28} fill="#FFFFFF" /><ellipse cx={cx + 50} cy={160 + i * 70} rx={56} ry={30} fill="#FFFFFF" /></g> })}
    {/* far city */}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 125} y={900 - rnd(i, 3) * 300} width={110} height={rnd(i, 3) * 300 + 300} fill={['#B8C8E0', '#C8D8EA', '#A8BCD8'][i % 3]} opacity={0.8} />)}
    {/* crane */}
    <g stroke={INK} strokeWidth={6}>
      <path d="M160 1200 V300 M200 1200 V300" fill="none" stroke={BUTTER} strokeWidth={14} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M160 ${320 + i * 100} L200 ${400 + i * 100}`} stroke={BUTTER} strokeWidth={8} />)}
      <path d="M100 300 H760" stroke={BUTTER} strokeWidth={18} />
      <path d="M640 300 V520" strokeWidth={4} />
      <rect x={606} y={520} width={68} height={40} fill={ORANGE} />
    </g>
    {/* ground */}
    <rect x={0} y={1200} width={SW} height={1920 - 1200} fill="#C8A070" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rnd(i, 1) * SW} cy={1220 + rnd(i, 2) * 200} r={4 + rnd(i, 3) * 6} fill="#A88050" />)}
    {/* safety fence + cones */}
    {[60, 1010].map((x) => <g key={x}><path d={`M${x - 30} ${FL} L${x} ${FL - 80} L${x + 30} ${FL} Z`} fill={ORANGE} stroke={INK} strokeWidth={5} /><rect x={x - 22} y={FL - 50} width={44} height={12} fill="#FFFFFF" /></g>)}
    <rect x={0} y={FL} width={SW} height={1920 - FL} fill="#B08858" />
  </g>
)

// # the foundation slab + blocks: `k` 0..1 builds it; the lit-up top tier says it's done
export const Foundation: React.FC<{ x: number; y: number; k: number; w?: number }> = ({ x, y, k, w = 640 }) => {
  const rows = 3, cols = 6, bw = w / cols, bh = 70
  return <g>
    {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => {
      const idx = r * cols + c, on = Math.max(0, Math.min(1, k * rows * cols - idx))
      return on <= 0 ? null : <rect key={idx} x={x - w / 2 + c * bw + (r % 2) * 10} y={y - (r + 1) * bh - (1 - on) * 80} width={bw - 8} height={bh - 8} rx={6} fill={['#D8D2C8', '#C8C0B4', '#E2DCD2'][(r + c) % 3]} stroke={INK} strokeWidth={5} opacity={on} />
    }))}
  </g>
}

// # a small night room for "even when you're not actively working": sofa, moon window, a laptop glowing on a table
export const NightRoom: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#22285A" mid="#2A3066" bottom="#343A74" h={FL} />
    <CityWindow id={`${id}-w`} x={560} y={220} w={440} h={500} t={t} night />
    <rect x={120} y={300} width={200} height={150} rx={8} fill="#FFFFFF" opacity={0.15} stroke={INK} strokeWidth={5} />
    <path d="M140 430 L200 360 L240 400 L300 330" stroke={BUTTER} strokeWidth={6} fill="none" opacity={0.6} />
    {/* floor lamp (dim) */}
    <path d="M110 1440 V820" stroke={INK} strokeWidth={10} />
    <path d="M60 820 h100 l-20 -80 h-60 Z" fill={BUTTER} stroke={INK} strokeWidth={6} />
    <Glow id={`${id}-lamp`} x={110} y={860} r={220} c="#FFE29A" o={0.25} />
    {/* sofa */}
    <rect x={180} y={1080} width={640} height={120} rx={40} fill={PURPLE} stroke={INK} strokeWidth={8} />
    <rect x={160} y={1170} width={680} height={190} rx={36} fill="#9A6AE8" stroke={INK} strokeWidth={8} />
    <rect x={130} y={1120} width={90} height={260} rx={36} fill={PURPLE} stroke={INK} strokeWidth={8} />
    <rect x={780} y={1120} width={90} height={260} rx={36} fill={PURPLE} stroke={INK} strokeWidth={8} />
    <Floor a="#4A3E6A" b="#3A2E5A" />
  </g>
)
