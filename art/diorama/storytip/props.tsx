// ============================================================
// STORY SHORT (tip screen, 2026-12-06): this video's own sets and props.
// Palette: warm golden-hour city. Sunset coral, peach and butter skies, taxi yellow, warm cream cab interiors,
// and the glowing mint/teal tip screen as the one cool accent. Navy is used only in small amounts (owner: not much navy).
// Every set is layered (far / mid / near) and dense: terminal glass, lamp posts, planters, city windows, workshop shelves.
// No real brands: the taxis are plain yellow cabs and the two screen makers are invented (blue "A" bench, orange "B" bench).
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#2A1E1A'
export const CORAL = '#FF7A5C', PEACH = '#FFC79A', BUTTER = '#FFE29A', TAXI = '#FFC21E', TAXI2 = '#E8A800', CREAM = '#FFF4E2'
export const MINT = '#5EF0C4', SCREEN = '#123A3A', TEALD = '#0E6B66', RED = '#E8443A', GREEN = '#2EB872', SKYB = '#8EC8F0', PLUM = '#6A3A5A'
export const BLUEA = '#3A7BE0', ORANGEB = '#FF8A2A', STEEL = '#9AA6B4', ASPH = '#5A4E58'

// ---------------------------------------------------------------- sky
// # golden-hour sky: coral at the top, peach, butter at the horizon, a low sun and long flat clouds
export const Sky: React.FC<{ id: string; h?: number; sunX?: number; sunY?: number }> = ({ id, h = 1100, sunX = 820, sunY = 760 }) => (
  <g>
    <Grad id={`${id}-sky`} top="#F27A6A" mid="#FFB08A" bottom="#FFE6A8" h={h} />
    <Glow id={`${id}-sun`} x={sunX} y={sunY} r={420} c="#FFF2C0" o={0.8} />
    <circle cx={sunX} cy={sunY} r={90} fill="#FFF6D8" />
    {[[120, 260, 300], [620, 180, 380], [300, 470, 260], [760, 420, 200]].map(([x, y, w], k) => <rect key={k} x={x} y={y} width={w} height={22} rx={11} fill="#FFF0E0" opacity={0.55} />)}
  </g>
)

// ---------------------------------------------------------------- yellow cab (side view, faces right; flip to face left)
export const Taxi: React.FC<{ x: number; y: number; s?: number; flip?: boolean; door?: number; id?: string; lit?: number }> = ({ x, y, s = 1, flip, door = 0, id = 'tx', lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={330} ry={26} fill="#00000040" />
    {/* body */}
    <path d="M-320 -40 Q-322 -120 -280 -130 L-180 -140 L-110 -230 Q-96 -246 -70 -246 L120 -246 Q150 -246 170 -226 L240 -140 L300 -132 Q330 -126 330 -90 L330 -40 Q330 -20 310 -20 L-300 -20 Q-320 -20 -320 -40 Z" fill={TAXI} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-318 -70 H328" stroke={TAXI2} strokeWidth={14} />
    {/* checker stripe */}
    {Array.from({ length: 16 }, (_, k) => <rect key={k} x={-250 + k * 30} y={-118 + (k % 2) * 12} width={30} height={12} fill={INK} />)}
    {/* windows */}
    <path d="M-160 -146 L-100 -222 Q-92 -232 -76 -232 L10 -232 L10 -146 Z" fill="#9AD8F0" stroke={INK} strokeWidth={5} />
    <path d="M26 -146 L26 -232 L118 -232 Q140 -232 154 -216 L216 -146 Z" fill="#9AD8F0" stroke={INK} strokeWidth={5} />
    <path d="M-140 -160 L-110 -200" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    {/* rear door (opens by swinging out) */}
    <g transform={`translate(26 -20) scale(${1 - door * 0.7} 1) translate(-26 20)`}>
      <path d="M-170 -142 L18 -142 L18 -24 L-170 -24 Z" fill="none" stroke={INK} strokeWidth={4} />
      <rect x={-40} y={-118} width={40} height={10} rx={5} fill={INK} />
    </g>
    {/* roof light */}
    <rect x={-50} y={-282} width={110} height={38} rx={10} fill="#FFF6D8" stroke={INK} strokeWidth={5} />
    <path d="M-20 -264 H30 M5 -274 V-254" stroke={INK} strokeWidth={6} />
    <Glow id={`${id}-rl`} x={5} y={-262} r={90} c="#FFF2A0" o={0.5 * lit} />
    {/* lights + bumpers */}
    <rect x={300} y={-110} width={30} height={26} rx={8} fill="#FFF6D8" stroke={INK} strokeWidth={4} />
    <rect x={-322} y={-110} width={22} height={26} rx={6} fill={RED} stroke={INK} strokeWidth={4} />
    <rect x={-330} y={-44} width={60} height={22} rx={8} fill={STEEL} stroke={INK} strokeWidth={4} />
    <rect x={280} y={-44} width={60} height={22} rx={8} fill={STEEL} stroke={INK} strokeWidth={4} />
    {/* wheels */}
    {[-200, 200].map((wx) => <g key={wx}><circle cx={wx} cy={-16} r={62} fill="#2A2228" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-16} r={28} fill={STEEL} stroke={INK} strokeWidth={4} /><circle cx={wx} cy={-16} r={8} fill={INK} /></g>)}
  </g>
)

// ---------------------------------------------------------------- airport arrivals curb at golden hour
export const AirportCurb: React.FC<{ id: string; rank?: boolean }> = ({ id, rank = true }) => (
  <g>
    <Sky id={id} h={1000} sunX={900} sunY={560} />
    {/* far control tower + a plane climbing */}
    <g transform="translate(140 760)"><rect x={-24} y={-300} width={48} height={300} fill="#C88A8A" stroke={INK} strokeWidth={5} /><path d="M-80 -300 H80 L60 -380 H-60 Z" fill="#9AD8F0" stroke={INK} strokeWidth={5} /><rect x={-70} y={-400} width={140} height={24} fill="#C88A8A" stroke={INK} strokeWidth={5} /></g>
    <g transform="translate(640 330) rotate(-12)"><path d="M-110 0 Q-60 -18 90 -10 Q120 -6 120 4 Q110 14 80 14 L-110 12 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-10 0 L-60 -60 L-30 -60 L30 0 Z M-10 10 L-50 60 L-24 60 L26 12 Z M-100 0 L-120 -40 L-96 -40 L-70 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /></g>
    {/* terminal: canopy roof + glass curtain wall with warm lights inside */}
    <rect x={0} y={620} width={SW} height={480} fill="#E8D2C0" stroke={INK} strokeWidth={6} />
    <path d="M-20 600 Q540 520 1100 600 L1100 650 Q540 580 -20 650 Z" fill="#F4F0EA" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <g key={k}>
      <rect x={20 + k * 118} y={680} width={104} height={380} fill="#FFE2A8" stroke={INK} strokeWidth={5} />
      <rect x={20 + k * 118} y={680} width={104} height={190} fill="#FFF2CC" opacity={0.7} />
      <path d={`M${72 + k * 118} 680 V1060 M${20 + k * 118} 870 H${124 + k * 118}`} stroke={INK} strokeWidth={3} opacity={0.6} />
      {/* people inside, warm silhouettes */}
      {rnd(k, 3) > 0.35 && <g transform={`translate(${50 + k * 118 + rnd(k) * 40} 1050)`} opacity={0.55}><circle cx={0} cy={-150} r={20} fill={PLUM} /><rect x={-22} y={-128} width={44} height={128} rx={18} fill={PLUM} /></g>}
    </g>)}
    {/* plane sign over the doors */}
    <rect x={420} y={640} width={240} height={30} rx={8} fill={INK} /><path d="M520 655 l40 -6 l10 6 l-10 6 Z M540 649 l-12 -10 h8 l16 10 M540 661 l-12 10 h8 l16 -10" fill={BUTTER} stroke={BUTTER} strokeWidth={3} />
    {/* pavement + curb */}
    <rect x={0} y={1100} width={SW} height={180} fill="#D8C6B8" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 96} 1100 L${k * 96 - 30} 1280`} stroke="#C2AEA0" strokeWidth={3} />)}
    <rect x={0} y={1270} width={SW} height={26} fill="#F4F0EA" stroke={INK} strokeWidth={5} />
    {/* road with lane dashes */}
    <rect x={0} y={1296} width={SW} height={624} fill={ASPH} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 180 + 30} y={1600} width={100} height={14} rx={7} fill="#F4E6C8" opacity={0.85} />)}
    {/* lamp posts + planters */}
    {[60, 1020].map((lx, k) => <g key={lx}><rect x={lx - 8} y={760} width={16} height={520} fill="#6A5A62" stroke={INK} strokeWidth={4} /><path d={`M${lx} 770 Q${lx + (k ? -60 : 60)} 760 ${lx + (k ? -80 : 80)} 790`} stroke="#6A5A62" strokeWidth={14} fill="none" /><ellipse cx={lx + (k ? -86 : 86)} cy={800} rx={30} ry={14} fill="#FFF2C0" stroke={INK} strokeWidth={4} /><Glow id={`${id}-lp${k}`} x={lx + (k ? -86 : 86)} y={830} r={120} c="#FFE8A0" o={0.45} /></g>)}
    {[250, 830].map((px, k) => <g key={px}><rect x={px - 60} y={1180} width={120} height={80} rx={10} fill="#C8785A" stroke={INK} strokeWidth={5} />{[-40, 0, 40].map((dx, j) => <circle key={j} cx={px + dx} cy={1170 - (j % 2) * 20} r={36} fill={j % 2 ? '#3E9A5A' : '#56B86A'} stroke={INK} strokeWidth={4} />)}</g>)}
    {/* taxi rank sign: a little taxi drawn on a post */}
    {rank && <g transform="translate(540 1270)"><rect x={-7} y={-260} width={14} height={260} fill="#6A5A62" stroke={INK} strokeWidth={4} /><rect x={-80} y={-340} width={160} height={90} rx={14} fill={TAXI} stroke={INK} strokeWidth={6} />
      <path d="M-50 -280 L-40 -306 H40 L50 -280 Z" fill={INK} /><circle cx={-30} cy={-276} r={10} fill={INK} /><circle cx={30} cy={-276} r={10} fill={INK} /></g>}
  </g>
)

// ---------------------------------------------------------------- the back seat of a cab, looking forward
export const CabInside: React.FC<{ id: string; pass?: number }> = ({ id, pass = 0 }) => (
  <g>
    {/* windscreen view: a golden-hour street rolling by */}
    <Sky id={id} h={760} sunX={540} sunY={520} />
    {Array.from({ length: 9 }, (_, k) => { const bx = ((k * 150 - pass * 260) % 1350 + 1350) % 1350 - 135, bh = 180 + rnd(k, 5) * 220
      return <g key={k}><rect x={bx} y={760 - bh} width={120} height={bh} fill={['#C8786A', '#D89A7A', '#B86A6A'][k % 3]} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, j) => <rect key={j} x={bx + 14 + (j % 2) * 54} y={780 - bh + Math.floor(j / 2) * 60} width={38} height={36} fill="#FFE8A8" opacity={0.85} />)}</g> })}
    <rect x={0} y={700} width={SW} height={60} fill={ASPH} />
    {/* cab roof + dark frame of the windscreen */}
    <path d="M0 0 H1080 V300 Q540 220 0 300 Z" fill="#3A2E36" />
    <path d="M0 300 Q540 220 1080 300 L1080 340 Q540 262 0 340 Z" fill="#2A2228" />
    <rect x={0} y={0} width={70} height={1920} fill="#3A2E36" /><rect x={1010} y={0} width={70} height={1920} fill="#3A2E36" />
    {/* front seat backs (cream leather, stitched) */}
    {[[90, 470], [570, 950]].map(([a, b], k) => <g key={k}>
      <path d={`M${a} 1380 Q${a - 10} 900 ${a + 40} 820 Q${(a + b) / 2} 780 ${b - 40} 820 Q${b + 10} 900 ${b} 1380 Z`} fill="#E8D6BC" stroke={INK} strokeWidth={6} />
      <path d={`M${a + 50} 900 Q${(a + b) / 2} 870 ${b - 50} 900`} stroke="#C8B496" strokeWidth={6} fill="none" strokeDasharray="14 10" />
      <rect x={(a + b) / 2 - 90} y={690} width={180} height={140} rx={50} fill="#E8D6BC" stroke={INK} strokeWidth={6} />
    </g>)}
    {/* the clear partition and its frame, the screen mount in the middle */}
    <rect x={70} y={860} width={940} height={14} fill="#B8C2CC" stroke={INK} strokeWidth={4} />
    <rect x={430} y={980} width={220} height={40} rx={8} fill="#4A4048" stroke={INK} strokeWidth={4} />
    {/* rear-view mirror */}
    <rect x={460} y={330} width={160} height={52} rx={16} fill="#4A4048" stroke={INK} strokeWidth={5} /><rect x={470} y={338} width={140} height={36} rx={12} fill="#9AD8F0" />
    {/* back seat in the foreground */}
    <path d="M0 1500 Q540 1430 1080 1500 V1920 H0 Z" fill="#D8C2A2" stroke={INK} strokeWidth={6} />
    <path d="M0 1560 Q540 1490 1080 1560" stroke="#C0A884" strokeWidth={6} fill="none" strokeDasharray="16 10" />
    <Glow id={`${id}-warm`} x={540} y={600} r={700} c="#FFD8A0" o={0.25} />
  </g>
)

// ---------------------------------------------------------------- the tip screen (tablet), three big buttons + small row
// # labels: the three button texts; hi[k] 0..1 lights button k; turn: 0..1 swings the screen to face you (scaleX)
export const TipScreen: React.FC<{ x: number; y: number; s?: number; labels: string[]; hi?: number[]; turn?: number; id: string; sub?: string[]; noTip?: number; q?: number; amount?: string }> =
  ({ x, y, s = 1, labels, hi = [], turn = 1, id, sub, noTip = 0, q = 0, amount }) => {
    const sx = 0.25 + 0.75 * turn
    return <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`}>
      <Glow id={`${id}-gl`} x={0} y={0} r={460} c={MINT} o={0.35 * turn} />
      <rect x={-330} y={-230} width={660} height={460} rx={40} fill="#1E1A22" stroke={INK} strokeWidth={8} />
      <rect x={-300} y={-200} width={600} height={400} rx={22} fill={SCREEN} />
      <rect x={-300} y={-200} width={600} height={70} rx={22} fill={TEALD} />
      {/* a little tip-jar icon in the header, no words */}
      <g transform="translate(-240 -165)"><rect x={-18} y={-20} width={36} height={40} rx={8} fill="none" stroke={MINT} strokeWidth={5} /><circle cx={0} cy={4} r={7} fill={MINT} /></g>
      {amount && <text x={250} y={-150} textAnchor="end" fill="#FFFFFF" style={BB(52)}>{amount}</text>}
      {labels.map((t, k) => { const bx = -200 + k * 200, h = hi[k] ?? 0
        return <g key={k} transform={`translate(${bx} 10) scale(${1 + 0.08 * h})`}>
          <rect x={-88} y={-80} width={176} height={160} rx={24} fill={h > 0.5 ? MINT : '#2A5A5A'} stroke={h > 0.5 ? '#FFFFFF' : MINT} strokeWidth={6} />
          <text y={22} textAnchor="middle" fill={h > 0.5 ? SCREEN : '#FFFFFF'} style={BB(78)}>{t}</text>
          {sub && <text y={66} textAnchor="middle" fill={h > 0.5 ? SCREEN : MINT} style={IN(26, 800)}>{sub[k]}</text>}
        </g> })}
      {/* small row: custom (keyboard icon) and no tip (circle-slash) */}
      <g transform="translate(-110 150)"><rect x={-90} y={-26} width={180} height={52} rx={14} fill="#2A5A5A" stroke={MINT} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-40 + k * 22} y={-8} width={14} height={14} rx={3} fill={MINT} />)}</g>
      <g transform="translate(110 150)"><rect x={-90} y={-26} width={180} height={52} rx={14} fill={noTip > 0.5 ? '#FFFFFF' : '#2A5A5A'} stroke={noTip > 0.5 ? RED : MINT} strokeWidth={4} /><circle r={16} fill="none" stroke={noTip > 0.5 ? RED : MINT} strokeWidth={5} /><path d="M-11 11 L11 -11" stroke={noTip > 0.5 ? RED : MINT} strokeWidth={5} /></g>
      {q > 0 && <g opacity={q} transform="translate(0 -10)"><circle r={120} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={52} textAnchor="middle" fill={INK} style={BB(170)}>?</text></g>}
      <rect x={-300} y={-200} width={600} height={140} rx={22} fill="#FFFFFF" opacity={0.06} />
    </g>
  }

// ---------------------------------------------------------------- taxi meter (red LED fare)
export const Meter: React.FC<{ x: number; y: number; s?: number; fare: string; o?: number }> = ({ x, y, s = 1, fare, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-190} y={-90} width={380} height={180} rx={24} fill="#2A2228" stroke={INK} strokeWidth={7} />
    <rect x={-160} y={-62} width={320} height={96} rx={12} fill="#1A0E10" />
    <text y={18} textAnchor="middle" fill="#FF5A4A" style={BB(92)}>{fare}</text>
    <Glow id={`mt-${Math.round(x)}-${Math.round(y)}`} x={0} y={-14} r={160} c="#FF5A4A" o={0.25} />
    {[-110, -40, 30, 100].map((bx, k) => <rect key={k} x={bx} y={52} width={50} height={22} rx={6} fill={k === 0 ? TAXI : STEEL} stroke={INK} strokeWidth={3} />)}
  </g>
)

// ---------------------------------------------------------------- a coin and a dollar bill
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={8} rx={46} ry={14} fill="#00000030" /><circle r={44} fill="#F2C044" stroke={INK} strokeWidth={5} /><circle r={30} fill="none" stroke="#C8962A" strokeWidth={5} /><text y={16} textAnchor="middle" fill="#9A6A1A" style={BB(44)}>$</text></g>
)
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; v?: string }> = ({ x, y, s = 1, r = 0, o = 1, v = '1' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-56} width={240} height={112} rx={10} fill="#9ED89A" stroke={INK} strokeWidth={5} /><rect x={-104} y={-42} width={208} height={84} rx={6} fill="none" stroke="#4A9A4E" strokeWidth={4} />
    <circle r={30} fill="#C8EEC4" stroke="#4A9A4E" strokeWidth={4} /><text y={14} textAnchor="middle" fill="#2E6A32" style={BB(40)}>{v}</text>
    <text x={-80} y={-14} textAnchor="middle" fill="#2E6A32" style={BB(30)}>{v}</text><text x={80} y={36} textAnchor="middle" fill="#2E6A32" style={BB(30)}>{v}</text>
  </g>
)

// ---------------------------------------------------------------- hotel front at golden hour
export const HotelFront: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Sky id={id} h={900} sunX={180} sunY={620} />
    <rect x={120} y={260} width={840} height={1040} fill="#F2D8C2" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 24 }, (_, k) => <g key={k}><rect x={170 + (k % 6) * 132} y={320 + Math.floor(k / 6) * 160} width={92} height={110} rx={8} fill={rnd(k, 9) > 0.45 ? '#FFE2A0' : '#C8A0A0'} stroke={INK} strokeWidth={4} /><rect x={160 + (k % 6) * 132} y={430 + Math.floor(k / 6) * 160} width={112} height={12} fill="#E0C2AA" stroke={INK} strokeWidth={3} /></g>)}
    {/* awning, glass doors, golden lamps, planters */}
    <path d="M300 980 H780 L840 1060 H240 Z" fill={CORAL} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${240 + k * 75} 1060 q37 30 75 0`} fill={k % 2 ? CREAM : CORAL} stroke={INK} strokeWidth={4} />)}
    <rect x={380} y={1080} width={320} height={220} fill="#FFE8B8" stroke={INK} strokeWidth={6} /><path d="M540 1080 V1300" stroke={INK} strokeWidth={5} />
    <Glow id={`${id}-door`} x={540} y={1180} r={260} c="#FFE2A0" o={0.5} />
    {[330, 750].map((lx, k) => <g key={k}><rect x={lx - 6} y={1100} width={12} height={200} fill="#C8962A" /><circle cx={lx} cy={1092} r={22} fill="#FFF2C0" stroke={INK} strokeWidth={4} /></g>)}
    <rect x={0} y={1300} width={SW} height={120} fill="#E0CCBC" /><rect x={0} y={1410} width={SW} height={24} fill="#F4F0EA" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1434} width={SW} height={486} fill={ASPH} />
    {[180, 900].map((px) => <g key={px}><rect x={px - 50} y={1230} width={100} height={70} rx={10} fill="#C8785A" stroke={INK} strokeWidth={5} /><circle cx={px} cy={1210} r={46} fill="#56B86A" stroke={INK} strokeWidth={4} /></g>)}
  </g>
)

// ---------------------------------------------------------------- city from above at golden hour: a street grid full of cabs
export const CityGrid: React.FC<{ id: string; n: number }> = ({ id, n }) => {
  const cabs = Array.from({ length: 60 }, (_, k) => ({ k, h: rnd(k, 2) > 0.5, x: rnd(k, 4), y: rnd(k, 6) }))
  return <g>
    <rect x={0} y={0} width={SW} height={SH} fill="#E8C2A8" />
    {/* blocks with rooftops */}
    {Array.from({ length: 4 }, (_, i) => Array.from({ length: 6 }, (_, j) => <g key={`${i}-${j}`}>
      <rect x={40 + i * 260} y={40 + j * 310} width={220} height={260} rx={10} fill={['#D89A86', '#C8887A', '#E0AA90'][(i + j) % 3]} stroke={INK} strokeWidth={5} />
      <rect x={70 + i * 260} y={70 + j * 310} width={80} height={60} fill="#B8786A" stroke={INK} strokeWidth={3} /><circle cx={200 + i * 260} cy={220 + j * 310} r={22} fill="#56B86A" stroke={INK} strokeWidth={3} />
    </g>))}
    {/* streets */}
    {Array.from({ length: 5 }, (_, i) => <rect key={`v${i}`} x={i * 260 - 0} y={0} width={40} height={SH} fill={ASPH} />)}
    {Array.from({ length: 7 }, (_, j) => <rect key={`h${j}`} x={0} y={j * 310} width={SW} height={40} fill={ASPH} />)}
    {/* cabs (little yellow rectangles), n of them visible */}
    {cabs.slice(0, Math.round(n)).map(({ k, h, x, y }) => h
      ? <g key={k} transform={`translate(${40 + x * 1000} ${Math.floor(y * 7) * 310 + 20})`}><rect x={-22} y={-11} width={44} height={22} rx={6} fill={TAXI} stroke={INK} strokeWidth={3} /><rect x={-6} y={-6} width={12} height={12} fill="#FFF6D8" /></g>
      : <g key={k} transform={`translate(${Math.floor(x * 5) * 260 + 20} ${40 + y * 1840})`}><rect x={-11} y={-22} width={22} height={44} rx={6} fill={TAXI} stroke={INK} strokeWidth={3} /><rect x={-6} y={-6} width={12} height={12} fill="#FFF6D8" /></g>)}
    <Glow id={`${id}-sun`} x={900} y={200} r={700} c="#FFE8B0" o={0.35} />
  </g>
}

// ---------------------------------------------------------------- the screen makers' workshop (two invented companies)
export const Workshop: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFE8D2" bottom="#F6D2BA" h={1300} />
    {/* tall windows with golden light */}
    {[120, 420, 720].map((wx, k) => <g key={k}><rect x={wx} y={140} width={240} height={420} rx={12} fill="#FFF2CC" stroke={INK} strokeWidth={6} /><path d={`M${wx + 120} 140 V560 M${wx} 350 H${wx + 240}`} stroke={INK} strokeWidth={4} /></g>)}
    <Glow id={`${id}-win`} x={540} y={360} r={620} c="#FFF2C0" o={0.4} />
    {/* shelves with boxed screens */}
    {[0, 1].map((r) => <g key={r}><rect x={60} y={640 + r * 150} width={960} height={16} fill="#C8966A" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={90 + k * 118} y={560 + r * 150} width={92} height={80} rx={6} fill={k % 2 ? '#F0C8A0' : '#E8B890'} stroke={INK} strokeWidth={4} /><rect x={110 + k * 118} y={578 + r * 150} width={52} height={36} rx={4} fill={SCREEN} /></g>)}</g>)}
    {/* floor */}
    <rect x={0} y={1300} width={SW} height={620} fill="#E8CCB2" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1300 L${k * 120 - 180} 1920`} stroke="#D8B898" strokeWidth={4} />)}
    <rect x={0} y={1290} width={SW} height={16} fill="#C8A080" />
  </g>
)
// # a work bench with a company colour and a screen being built on it (labels on the screen)
export const Bench: React.FC<{ x: number; y: number; s?: number; c: string; labels: string[]; id: string; mark: string; hi?: number[] }> = ({ x, y, s = 1, c, labels, id, mark, hi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-30} width={500} height={40} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-230} y={10} width={30} height={220} fill="#6A5A62" stroke={INK} strokeWidth={4} /><rect x={200} y={10} width={30} height={220} fill="#6A5A62" stroke={INK} strokeWidth={4} />
    <rect x={-250} y={130} width={500} height={20} fill="#8A7A82" stroke={INK} strokeWidth={4} />
    {/* company badge on the front: a big letter in a circle */}
    <circle cx={0} cy={70} r={48} fill={c} stroke={INK} strokeWidth={6} /><text y={92} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>{mark}</text>
    <g transform="translate(0 -200) scale(0.62)"><TipScreen x={0} y={0} labels={labels} id={`${id}-ts`} hi={hi} /></g>
    {/* tools */}
    <rect x={-210} y={-52} width={70} height={22} rx={6} fill={STEEL} stroke={INK} strokeWidth={3} /><circle cx={190} cy={-44} r={14} fill={c} stroke={INK} strokeWidth={3} />
  </g>
)

// ---------------------------------------------------------------- a glass tip jar filling with coins
export const TipJar: React.FC<{ x: number; y: number; s?: number; fill: number; id: string }> = ({ x, y, s = 1, fill, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={170} ry={30} fill="#00000030" />
    <path d="M-140 -360 H140 L150 -20 Q150 10 120 10 H-120 Q-150 10 -150 -20 Z" fill="#DFF4F0" opacity={0.55} stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id}-cl)`}><defs><clipPath id={`${id}-cl`}><path d="M-140 -360 H140 L150 -20 Q150 10 120 10 H-120 Q-150 10 -150 -20 Z" /></clipPath></defs>
      {Array.from({ length: 40 }, (_, k) => { const row = Math.floor(k / 5), cx = -110 + (k % 5) * 55 + (row % 2) * 20, cy = -10 - row * 40
        return cy > -10 - fill * 340 ? <g key={k}><ellipse cx={cx} cy={cy} rx={30} ry={12} fill="#F2C044" stroke={INK} strokeWidth={3} /></g> : null })}
    </g>
    <rect x={-160} y={-390} width={320} height={40} rx={12} fill={STEEL} stroke={INK} strokeWidth={6} />
    <path d="M-110 -320 V-60" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
  </g>
)
