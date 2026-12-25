// ============================================================
// "How to Become an Entrepreneur": the step sets. Each is a full illustrated place (far / mid / near layers,
// motivated light, small living motion on t). Feet stand on FL = 1440; the floor runs on below (caption band).
// Light moves from night (step one) through morning to a bright day (step eight), like the hook's dawn.
// ============================================================
import React from 'react'
import { lerp } from '../kit'
import { Grad, Glow, BB, rnd, SW, INK, PAPER, GOLD, GOLD2, RED, GREEN, GREEN2, BLUE, BLUE2, CORAL, PLUM, TEAL0, TEAL1, TEAL2, TEAL3, TUNG, WOOD, WOOD2, WOODL, CARD, CARD2, SLATE, SLATE2, SLATEL,
  DAWN0, DAWN2, DAWN3, DAWN4, SUN, LAV, LAV2, HILL, HILL2, HILL3, MOSS, Stone, Tower, Bird, Motes, Shadow, Sparkles } from './kit'
import { FL } from './sets'

// ---------------------------------------------------------------- shared bits
const Plant: React.FC<{ x: number; y: number; s?: number; t: number; pot?: string }> = ({ x, y, s = 1, t, pot = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={70} ry={12} fill="#0D0A1E" opacity={0.22} />
    {[[-50, -210, -30], [40, -230, 24], [-6, -270, -4], [64, -170, 40], [-70, -150, -48]].map(([lx, ly, r], k) => (
      <g key={k} transform={`translate(${lx} ${ly}) rotate(${(r as number) + Math.sin(t / 30 + k) * 2})`}>
        <path d="M0 0 Q-44 -30 0 -90 Q44 -30 0 0Z" fill={k % 2 ? HILL2 : HILL3} stroke={INK} strokeWidth={4} />
        <path d="M0 -6 V-80" stroke="#2F5E3A" strokeWidth={3} />
      </g>))}
    {[[-50, -210], [40, -230], [-6, -270], [64, -170], [-70, -150]].map(([lx, ly], k) => <path key={k} d={`M0 -100 Q${(lx as number) * 0.5} ${(ly as number) * 0.6} ${lx} ${ly}`} stroke="#3F7A4A" strokeWidth={5} fill="none" />)}
    <path d="M-56 -100 H56 L44 0 H-44Z" fill={pot} stroke={INK} strokeWidth={5} />
    <rect x={-62} y={-114} width={124} height={20} rx={6} fill={pot} stroke={INK} strokeWidth={4} />
  </g>
)
const Window: React.FC<{ id: string; x: number; y: number; w: number; h: number; sky: [string, string]; children?: React.ReactNode }> = ({ id, x, y, w, h, sky, children }) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={8} fill={WOODL} stroke={INK} strokeWidth={6} />
    <defs><clipPath id={`${id}-clip`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id}-clip)`}>
      <Grad id={`${id}-sky`} top={sky[0]} bottom={sky[1]} x={x} y={y} w={w} h={h} />
      {children}
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={5} />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={WOODL} strokeWidth={10} />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={INK} strokeWidth={3} />
    <rect x={x - 24} y={y + h + 10} width={w + 48} height={20} rx={5} fill={WOOD} stroke={INK} strokeWidth={5} />
  </g>
)
const Skyline: React.FC<{ x: number; y: number; w: number; t: number; night?: boolean; n?: number }> = ({ x, y, w, t, night, n = 10 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const bw = w / n, bh = 80 + rnd(k, 21) * 180; return <g key={k}>
    <rect x={x + k * bw} y={y - bh} width={bw - 4} height={bh} fill={night ? (k % 2 ? '#2A3358' : '#323D68') : (k % 2 ? '#B8C7E8' : '#A3B5DE')} stroke={INK} strokeWidth={3} />
    {Array.from({ length: 4 }, (_, j) => <rect key={j} x={x + k * bw + 8 + (j % 2) * (bw / 2 - 6)} y={y - bh + 14 + Math.floor(j / 2) * 30} width={bw / 2 - 18} height={14} fill={night ? '#FFD98A' : '#E8F2FF'} opacity={night ? (rnd(k * 4 + j, 23) > 0.4 ? 0.9 : 0.15) : 0.8} />)}
  </g> })}</g>
)
const Floor: React.FC<{ id: string; top: string; bottom: string; boards?: boolean; line?: string }> = ({ id, top, bottom, boards = true, line = WOOD2 }) => (
  <g>
    <Grad id={`${id}-fl`} top={top} bottom={bottom} y={FL} h={1920 - FL} />
    <path d={`M0 ${FL} H${SW}`} stroke={INK} strokeWidth={6} />
    {boards && [1500, 1580, 1680, 1800].map((y, k) => <path key={k} d={`M0 ${y} H${SW}`} stroke={line} strokeWidth={3} opacity={0.45} />)}
    {boards && Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 140 + (k % 2) * 60} ${[1500, 1580, 1680, 1800][k % 4]} v${[80, 100, 120, 120][k % 4]}`} stroke={line} strokeWidth={3} opacity={0.35} />)}
  </g>
)

// ---------------------------------------------------------------- HILL CLOSE-UP (step title cards)
// # n = step number (1..8): that stone is big in front, the next ones climb behind; day 0..1 brightens the sky
export const HillClose: React.FC<{ id: string; t: number; n: number; lit: number; day: number; tower?: number }> = ({ id, t, n, lit, day, tower = 0 }) => (
  <g>
    <Grad id={`${id}-sky`} top={day > 0.5 ? '#7EC8F5' : DAWN0} mid={day > 0.5 ? '#BFE6FF' : DAWN2} bottom={day > 0.5 ? '#FFF2D0' : DAWN4} />
    <Glow id={`${id}-sun`} x={220} y={lerp(700, 360, day)} r={380} c={SUN} o={0.7} />
    <circle cx={220} cy={lerp(700, 360, day)} r={80} fill={SUN} />
    {[[300, 300], [700, 420], [520, 220]].map(([cx, cy], k) => <g key={k} transform={`translate(${((t * 0.4 + cx) % 1200) - 120} ${cy})`} opacity={0.9}>
      <path d="M0 0 Q24 -34 70 -24 Q104 -54 150 -26 Q196 -36 220 0Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    </g>)}
    {[0, 1, 2].map((k) => <Bird key={k} x={((t * 1.4 + k * 90) % 1100)} y={520 + k * 30} s={0.9 - k * 0.15} t={t} k={k} />)}
    <path d="M0 1000 Q220 820 480 900 Q700 800 1080 880 V1300 H0Z" fill={LAV2} stroke={INK} strokeWidth={4} />
    <path d="M0 1060 Q300 940 600 990 Q840 930 1080 980 V1300 H0Z" fill="#9A87D0" stroke={INK} strokeWidth={4} />
    {/* tower far on the top of the hill */}
    <Tower x={820} y={1000} s={0.5} lit={tower} id={`${id}-tw`} t={t} />
    <path d="M0 1920 V1100 Q260 1000 540 1030 Q800 980 1080 1060 V1920Z" fill={HILL} stroke={INK} strokeWidth={5} />
    <path d="M0 1920 V1250 Q300 1160 540 1210 Q800 1260 1080 1180 V1920Z" fill={HILL2} opacity={0.5} />
    {Array.from({ length: 40 }, (_, k) => { const gx = rnd(k, 31) * 1080, gy = 1100 + rnd(k, 32) * 800; return <g key={k}>
      <path d={`M${gx} ${gy} q5 -18 10 0 q5 -16 10 0`} stroke={HILL3} strokeWidth={4} fill="none" />
      {k % 4 === 0 && <circle cx={gx + 8} cy={gy - 14} r={6} fill={[CORAL, '#FFFFFF', GOLD, PLUM][(k / 4) % 4]} />}
    </g> })}
    {/* trail */}
    <path d="M520 1920 Q480 1600 560 1440 Q660 1260 600 1150 Q560 1080 760 1010" stroke="#C9A877" strokeWidth={60} fill="none" strokeLinecap="round" opacity={0.5} />
    {/* stones behind (next steps), stone n big in front */}
    {[3, 2, 1].map((d) => n + d <= 8 ? <Stone key={d} x={[0, 600, 620, 700][d]} y={[0, 1250, 1130, 1050][d]} s={[0, 0.6, 0.42, 0.3][d]} n={n + d} lit={0} id={`${id}-nx${d}`} t={t} /> : null)}
    {n > 1 && <Stone x={430} y={1780} s={1.3} n={n - 1} lit={1} id={`${id}-pv`} t={t} />}
    <Stone x={560} y={1440} s={1.9} n={n} lit={lit} id={`${id}-st`} t={t} />
    {/* side trees */}
    <g transform={`translate(110 1260) rotate(${Math.sin(t / 30) * 1.5})`}><path d="M0 0 C-70 -60 -60 -280 0 -420 C60 -280 70 -60 0 0Z" fill={HILL3} stroke={INK} strokeWidth={6} /></g>
    <g transform={`translate(980 1220) rotate(${Math.sin(t / 34 + 1) * 1.5})`}><path d="M0 0 C-60 -50 -50 -240 0 -360 C50 -240 60 -50 0 0Z" fill={HILL2} stroke={INK} strokeWidth={6} /></g>
  </g>
)

// ---------------------------------------------------------------- HOME DESK AT NIGHT (step one)
export const HomeNight: React.FC<{ id: string; t: number; day?: number }> = ({ id, t, day = 0 }) => (
  <g>
    <Grad id={`${id}-wall`} top="#2C3E66" mid="#3A5080" bottom="#2A3A60" h={FL} />
    {/* wallpaper dots */}
    {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={(k % 10) * 112 + 40 + (Math.floor(k / 10) % 2) * 56} cy={Math.floor(k / 10) * 130 + 260} r={5} fill="#FFFFFF" opacity={0.06} />)}
    <Window id={`${id}-w`} x={600} y={300} w={380} h={460} sky={day > 0.5 ? ['#8FD0FF', '#FFE8C0'] : ['#121A3A', '#3B3F8F']}>
      <circle cx={880} cy={380} r={40} fill={day > 0.5 ? SUN : '#FFF6D0'} />
      <Skyline x={600} y={760} w={380} t={t} night={day < 0.5} n={6} />
    </Window>
    {/* curtains */}
    <path d={`M560 280 Q${600 + Math.sin(t / 30) * 6} 520 570 800 H610 Q640 520 610 280Z`} fill={PLUM} stroke={INK} strokeWidth={5} />
    <path d={`M1020 280 Q${980 + Math.sin(t / 30 + 1) * 6} 520 1010 800 H970 Q940 520 970 280Z`} fill={PLUM} stroke={INK} strokeWidth={5} />
    <rect x={540} y={266} width={500} height={16} rx={8} fill={WOOD2} stroke={INK} strokeWidth={4} />
    {/* shelf with books + trophy + plant */}
    <rect x={60} y={420} width={380} height={16} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[CORAL, BLUE, GOLD, GREEN, PLUM, '#E8ECF2', RED].map((c, k) => <rect key={k} x={74 + k * 30} y={330 + (k % 3) * 8} width={26} height={90 - (k % 3) * 8} rx={3} fill={c} stroke={INK} strokeWidth={3} />)}
    <g transform="translate(340 420)"><path d="M-22 0 H22 L18 -14 H-18Z" fill={GOLD2} stroke={INK} strokeWidth={3} /><path d="M-26 -60 H26 Q24 -20 0 -16 Q-24 -20 -26 -60Z" fill={GOLD} stroke={INK} strokeWidth={4} /></g>
    {/* framed photo + cork board with pinned notes */}
    <rect x={80} y={520} width={330} height={220} rx={6} fill="#C69A6A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={96 + rnd(k, 41) * 300} cy={536 + rnd(k, 42) * 190} r={2} fill={WOOD2} opacity={0.6} />)}
    {[[140, 590, GOLD, -6], [250, 620, '#9BE0FF', 5], [340, 580, CORAL, -3], [190, 690, MOSS, 4]].map(([nx, ny, c, r], k) => <g key={k} transform={`translate(${nx} ${ny}) rotate(${r})`}><rect x={-34} y={-30} width={68} height={60} fill={c as string} stroke={INK} strokeWidth={3} /><circle cx={0} cy={-26} r={5} fill={RED} /><path d="M-20 -6 H20 M-20 8 H14" stroke={INK} strokeWidth={3} opacity={0.5} /></g>)}
    {/* desk */}
    <Shadow x={540} y={FL + 6} rx={480} o={0.3} />
    <rect x={60} y={1150} width={960} height={36} rx={6} fill={WOODL} stroke={INK} strokeWidth={6} />
    <rect x={90} y={1186} width={30} height={FL - 1186} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={960} y={1186} width={30} height={FL - 1186} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={700} y={1186} width={240} height={150} rx={6} fill={WOOD} stroke={INK} strokeWidth={5} />
    {[0, 1].map((k) => <g key={k}><path d={`M710 ${1196 + k * 72} H930`} stroke={INK} strokeWidth={4} /><rect x={800} y={1220 + k * 72} width={40} height={10} rx={5} fill={GOLD} stroke={INK} strokeWidth={2} /></g>)}
    {/* desk lamp glow */}
    <g transform="translate(960 1150)">
      <rect x={-40} y={-14} width={80} height={14} rx={5} fill={INK} />
      <path d="M0 -14 L-40 -150 L-120 -190" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-170 -210 Q-140 -250 -96 -230 L-106 -180 Q-140 -196 -170 -210Z" fill={TEAL3} stroke={INK} strokeWidth={5} />
      <path d="M-160 -200 L-260 0 H-20 L-110 -186Z" fill={TUNG} opacity={0.18 * (1 - day)} />
      <Glow id={`${id}-lamp`} x={-130} y={-180} r={240} c={TUNG} o={0.5 * (1 - day * 0.6)} />
    </g>
    {/* mug + pens */}
    <g transform="translate(130 1150)"><rect x={-24} y={-60} width={48} height={60} rx={8} fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M24 -46 Q44 -38 24 -16" stroke={INK} strokeWidth={4} fill="none" />{[0, 1].map((k) => <path key={k} d={`M${-8 + k * 14} -70 q-8 -14 0 -26 q8 -14 0 -26`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.4 + 0.3 * Math.sin(t / 7 + k)} />)}</g>
    <g transform="translate(220 1150)"><rect x={-26} y={-56} width={52} height={56} rx={6} fill={BLUE} stroke={INK} strokeWidth={4} />{[[-12, RED], [0, GOLD], [12, GREEN]].map(([px, c], k) => <rect key={k} x={(px as number) - 4} y={-96} width={8} height={44} rx={3} fill={c as string} stroke={INK} strokeWidth={2} transform={`rotate(${(k - 1) * 10} ${px} -56)`} />)}</g>
    <Floor id={id} top="#6B4A3A" bottom="#4A3226" line="#3A261C" />
    {/* rug */}
    <ellipse cx={540} cy={1760} rx={420} ry={110} fill="#3E5C8A" stroke={INK} strokeWidth={6} />
    <ellipse cx={540} cy={1760} rx={340} ry={80} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="18 10" />
    {/* slippers */}
    <g transform="translate(860 1640)"><ellipse cx={0} cy={0} rx={50} ry={18} fill={CORAL} stroke={INK} strokeWidth={4} /><ellipse cx={70} cy={10} rx={50} ry={18} fill={CORAL} stroke={INK} strokeWidth={4} /></g>
  </g>
)

// ---------------------------------------------------------------- CAFÉ (warm day)
export const Cafe: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFE7C7" mid="#F6D3A8" bottom="#E8B985" h={FL} />
    {/* brick band */}
    {Array.from({ length: 48 }, (_, k) => <rect key={k} x={(k % 12) * 92 - (Math.floor(k / 12) % 2) * 46} y={1040 + Math.floor(k / 12) * 40} width={86} height={34} rx={3} fill={k % 3 ? '#D9845E' : '#C9704C'} stroke={INK} strokeWidth={2} opacity={0.9} />)}
    {/* big window with the street */}
    <Window id={`${id}-w`} x={70} y={300} w={460} h={520} sky={['#8FD0FF', '#E8F6FF']}>
      <Skyline x={70} y={820} w={460} t={t} n={6} />
      <rect x={70} y={760} width={460} height={60} fill="#C9D1DC" />
      {[0, 1].map((k) => <circle key={k} cx={((t * 3 + k * 260) % 560) + 40} cy={790} r={14} fill={[CORAL, BLUE][k]} />)}
    </Window>
    <text x={300} y={420} textAnchor="middle" fill="#FFFFFF" opacity={0.85} style={BB(70, 8)} transform="scale(1 1)">CAFE</text>
    {/* menu board */}
    <rect x={620} y={300} width={380} height={300} rx={12} fill="#2E3A33" stroke={INK} strokeWidth={8} />
    <rect x={620} y={300} width={380} height={300} rx={12} fill="none" stroke={WOODL} strokeWidth={6} />
    <text x={810} y={370} textAnchor="middle" fill="#FFFFFF" style={BB(52, 6)}>MENU</text>
    {[0, 1, 2, 3].map((k) => <g key={k}><path d={`M660 ${420 + k * 44} H880`} stroke="#FFFFFF" strokeWidth={5} opacity={0.6} strokeDasharray="10 8" /><circle cx={930} cy={418 + k * 44} r={10} fill={[GOLD, CORAL, MOSS, '#9BE0FF'][k]} /></g>)}
    {/* pendant lamps */}
    {[300, 810].map((lx, k) => <g key={lx} transform={`rotate(${Math.sin(t / 26 + k) * 2} ${lx} 0)`}>
      <path d={`M${lx} 0 V180`} stroke={INK} strokeWidth={4} />
      <path d={`M${lx - 60} 240 Q${lx} 160 ${lx + 60} 240Z`} fill={GOLD} stroke={INK} strokeWidth={5} />
      <Glow id={`${id}-pl${k}`} x={lx} y={250} r={180} c={TUNG} o={0.45} />
    </g>)}
    {/* coffee machine counter on the right */}
    <rect x={720} y={760} width={300} height={280} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} />
    <g transform="translate(870 760)"><rect x={-90} y={-170} width={180} height={170} rx={14} fill="#C9D1DC" stroke={INK} strokeWidth={5} /><rect x={-60} y={-140} width={120} height={50} rx={8} fill="#2A2F3A" /><circle cx={-30} cy={-115} r={10} fill={GREEN} /><circle cx={0} cy={-115} r={10} fill={GOLD} />{[0, 1].map((k) => <path key={k} d={`M${-10 + k * 20} -190 q-8 -14 0 -26 q8 -14 0 -26`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.5 + 0.3 * Math.sin(t / 6 + k)} />)}</g>
    <Plant x={1000} y={1040} s={0.6} t={t} pot={TEAL3} />
    <Floor id={id} top="#C98B5E" bottom="#A86A42" line="#7F4A26" />
    {/* checkered strip */}
    {Array.from({ length: 18 }, (_, k) => <rect key={k} x={k * 60} y={FL} width={60} height={24} fill={k % 2 ? '#FFFFFF' : INK} opacity={0.5} />)}
  </g>
)
// # café table with two cups (front layer); x = centre, top = table top
export const CafeTable: React.FC<{ x: number; top: number; t: number }> = ({ x, top, t }) => (
  <g>
    <Shadow x={x} y={FL + 6} rx={180} o={0.3} />
    <rect x={x - 10} y={top + 20} width={20} height={FL - top - 30} fill={INK} />
    <path d={`M${x - 80} ${FL} H${x + 80}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <ellipse cx={x} cy={top + 10} rx={200} ry={30} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <ellipse cx={x} cy={top} rx={200} ry={30} fill={PAPER} stroke={INK} strokeWidth={5} />
    {[-90, 90].map((cx, k) => <g key={cx} transform={`translate(${x + cx} ${top})`}><ellipse cx={0} cy={0} rx={40} ry={10} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><path d="M-22 -4 V-44 H22 V-4Z" fill={k ? CORAL : BLUE} stroke={INK} strokeWidth={4} /><path d={`M-4 -54 q-8 -12 0 -24 q8 -12 0 -24`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.4 + 0.3 * Math.sin(t / 7 + k)} /></g>)}
  </g>
)

// ---------------------------------------------------------------- TOWN FROM ABOVE (thousands of people)
export const Town: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-sky`} top="#7EC8F5" bottom="#FFF0D0" h={700} />
    <Glow id={`${id}-sun`} x={860} y={260} r={300} c={SUN} o={0.7} /><circle cx={860} cy={260} r={70} fill={SUN} />
    <Skyline x={0} y={700} w={1080} t={t} n={12} />
    {/* rows of houses in perspective */}
    {[0, 1, 2, 3].map((row) => { const y = 760 + row * 190, s = 0.55 + row * 0.18, n = 7 - row; return <g key={row}>
      <rect x={0} y={y + 60 * s} width={1080} height={190} fill={row % 2 ? '#B9D98A' : '#A8CF7A'} />
      {Array.from({ length: n }, (_, k) => { const hx = (k + 0.5) * (1080 / n), c = [CORAL, '#F2C14E', '#8FC1E3', '#E8A0B4', '#A8D67A', '#F29E6B'][(k + row) % 6]; return <g key={k} transform={`translate(${hx} ${y + 60 * s}) scale(${s})`}>
        <rect x={-90} y={-130} width={180} height={130} fill={c} stroke={INK} strokeWidth={5} />
        <path d="M-110 -126 L0 -210 L110 -126Z" fill={k % 2 ? '#B0503A' : '#6E5A9A'} stroke={INK} strokeWidth={5} />
        <rect x={-60} y={-100} width={44} height={40} fill="#FFF3C8" stroke={INK} strokeWidth={4} /><rect x={20} y={-100} width={44} height={40} fill="#FFF3C8" stroke={INK} strokeWidth={4} />
        <rect x={-18} y={-56} width={36} height={56} fill={WOOD2} stroke={INK} strokeWidth={4} />
      </g> })}
    </g> })}
    <rect x={0} y={1380} width={1080} height={540} fill="#C9D1DC" />
    <path d="M0 1380 H1080" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={k * 170 + 30} y={1640} width={90} height={14} rx={6} fill="#FFFFFF" opacity={0.7} />)}
    {/* trees along the street */}
    {[90, 990].map((tx, k) => <g key={tx} transform={`translate(${tx} 1400) rotate(${Math.sin(t / 30 + k) * 1.5})`}><rect x={-10} y={-120} width={20} height={120} fill={WOOD2} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-170} r={80} fill={HILL2} stroke={INK} strokeWidth={5} /><circle cx={-24} cy={-196} r={26} fill="#FFFFFF" opacity={0.15} /></g>)}
  </g>
)

// ---------------------------------------------------------------- GARAGE BY DAY (step two workshop)
export const GarageDay: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#3F6E8C" mid="#4F84A6" bottom="#3B6A88" h={FL} />
    {/* pegboard wall full of tools */}
    <rect x={60} y={300} width={600} height={420} rx={8} fill="#D3A777" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 96 }, (_, k) => <circle key={k} cx={80 + (k % 16) * 36} cy={320 + Math.floor(k / 16) * 64} r={4} fill={WOOD2} opacity={0.6} />)}
    {[[110, 'hammer'], [190, 'wrench'], [270, 'saw'], [380, 'screw'], [470, 'pliers'], [560, 'tape']].map(([tx, kind], k) => <g key={k} transform={`translate(${tx} 380) rotate(${Math.sin(t / 40 + k) * 2})`}>
      {kind === 'hammer' && <g><rect x={-6} y={0} width={12} height={120} fill={WOOD} stroke={INK} strokeWidth={3} /><rect x={-30} y={-16} width={60} height={24} rx={4} fill={SLATEL} stroke={INK} strokeWidth={3} /></g>}
      {kind === 'wrench' && <g><rect x={-7} y={0} width={14} height={120} rx={7} fill={SLATEL} stroke={INK} strokeWidth={3} /><circle r={20} fill="none" stroke={SLATEL} strokeWidth={11} /></g>}
      {kind === 'saw' && <g><path d="M-30 0 H30 L36 140 H-24Z" fill="#E1E6EE" stroke={INK} strokeWidth={3} /><rect x={-40} y={-30} width={60} height={34} rx={10} fill={RED} stroke={INK} strokeWidth={3} /></g>}
      {kind === 'screw' && <g><rect x={-8} y={0} width={16} height={60} fill={GOLD} stroke={INK} strokeWidth={3} /><rect x={-3} y={60} width={6} height={70} fill={SLATEL} stroke={INK} strokeWidth={2} /></g>}
      {kind === 'pliers' && <g><path d="M-6 0 L-24 120 M6 0 L24 120" stroke={BLUE} strokeWidth={12} strokeLinecap="round" /><path d="M-6 0 L0 -40 L6 0" stroke={SLATEL} strokeWidth={10} /></g>}
      {kind === 'tape' && <g><circle r={34} fill={GOLD} stroke={INK} strokeWidth={4} /><circle r={12} fill={INK} /></g>}
    </g>)}
    {/* the door open to a bright morning garden on the right */}
    <rect x={720} y={280} width={320} height={1160} fill={INK} />
    <Grad id={`${id}-out`} top="#8FD0FF" bottom="#FFF2D0" x={732} y={292} w={296} h={760} />
    <circle cx={900} cy={420} r={50} fill={SUN} /><Glow id={`${id}-o`} x={900} y={420} r={200} c={SUN} o={0.6} />
    <path d="M732 900 Q850 820 1028 880 V1440 H732Z" fill={HILL} stroke={INK} strokeWidth={4} />
    <path d="M732 1052 H1028" stroke={INK} strokeWidth={0} />
    <rect x={732} y={1060} width={296} height={380} fill={HILL2} opacity={0.6} />
    {[780, 980].map((bx) => <circle key={bx} cx={bx} cy={980} r={50} fill={HILL3} stroke={INK} strokeWidth={4} />)}
    <path d="M720 280 V1440 M1040 280 V1440" stroke={TEAL3} strokeWidth={24} />
    <Motes x={720} y={400} w={320} h={1000} t={t} o={0.6} />
    {/* shelf with paint cans + parts bins */}
    <rect x={60} y={820} width={600} height={16} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[BLUE, CORAL, GREEN, GOLD, PLUM].map((c, k) => <g key={k}><rect x={90 + k * 112} y={746} width={70} height={74} rx={6} fill={c} stroke={INK} strokeWidth={4} /><rect x={90 + k * 112} y={746} width={70} height={16} fill="#FFFFFF" opacity={0.3} /></g>)}
    <Floor id={id} top="#8A93A3" bottom="#5E6676" boards={false} />
    {[1520, 1640, 1780].map((y) => <path key={y} d={`M0 ${y} H${SW}`} stroke="#4C5466" strokeWidth={3} opacity={0.5} />)}
    {/* toolbox + sawdust */}
    <g transform="translate(940 1860)"><rect x={-90} y={-100} width={180} height={100} rx={10} fill={RED} stroke={INK} strokeWidth={5} /><path d="M-30 -100 V-124 H30 V-100" stroke={INK} strokeWidth={7} fill="none" /></g>
    {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={200 + rnd(k, 51) * 500} cy={1480 + rnd(k, 52) * 60} r={4} fill={WOODL} opacity={0.8} />)}
  </g>
)
// # big workbench (front layer) across the frame: x0..x1 at top y
export const BigBench: React.FC<{ x0: number; x1: number; top: number }> = ({ x0, x1, top }) => (
  <g>
    <Shadow x={(x0 + x1) / 2} y={FL + 6} rx={(x1 - x0) / 2} o={0.3} />
    <rect x={x0 + 20} y={top + 30} width={30} height={FL - top - 30} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={x1 - 50} y={top + 30} width={30} height={FL - top - 30} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={x0 + 10} y={FL - 100} width={x1 - x0 - 20} height={16} fill={WOOD} stroke={INK} strokeWidth={4} />
    <rect x={x0} y={top} width={x1 - x0} height={40} rx={5} fill={WOODL} stroke={INK} strokeWidth={6} />
    <path d={`M${x0 + 10} ${top + 10} H${x1 - 10}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.3} />
    <g transform={`translate(${x0 + 120} ${FL - 100})`}><rect x={0} y={-70} width={120} height={70} rx={4} fill={CARD} stroke={INK} strokeWidth={4} /><rect x={140} y={-50} width={90} height={50} rx={4} fill={CARD2} stroke={INK} strokeWidth={4} /></g>
  </g>
)

// ---------------------------------------------------------------- SUNNY STREET (deliveries, word of mouth)
export const Street: React.FC<{ id: string; t: number; ad?: boolean }> = ({ id, t, ad = false }) => (
  <g>
    <Grad id={`${id}-sky`} top="#7EC8F5" bottom="#E8F6FF" h={600} />
    {[[200, 200], [700, 300]].map(([cx, cy], k) => <g key={k} transform={`translate(${((t * 0.5 + cx) % 1300) - 150} ${cy})`}><path d="M0 0 Q24 -34 70 -24 Q104 -54 150 -26 Q196 -36 220 0Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>)}
    {/* shopfronts */}
    {[[0, 380, CORAL, 'BAKERY'], [370, 360, '#8FC1E3', 'BOOKS'], [720, 360, '#A8D67A', 'FLOWERS']].map(([sx, w, c, name], k) => <g key={k}>
      <rect x={sx as number} y={480} width={w as number} height={960} fill={c as string} stroke={INK} strokeWidth={6} />
      {[0, 1].map((r) => <rect key={r} x={(sx as number) + 50 + r * 150} y={540} width={110} height={130} rx={6} fill="#FFF3C8" stroke={INK} strokeWidth={5} />)}
      <rect x={(sx as number) + 20} y={720} width={(w as number) - 40} height={70} rx={8} fill={PAPER} stroke={INK} strokeWidth={5} />
      <text x={(sx as number) + (w as number) / 2} y={772} textAnchor="middle" fill={INK} style={BB(52, 6)}>{name}</text>
      {/* striped awning */}
      <path d={`M${sx} 800 H${(sx as number) + (w as number)} L${(sx as number) + (w as number) - 10} 900 H${(sx as number) + 10}Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${(sx as number) + j * ((w as number) / 6)} 800 h${(w as number) / 12} l-2 100 h${-(w as number) / 12}Z`} fill={RED} opacity={0.85} />)}
      <path d={`M${(sx as number) + 10} 900 ${Array.from({ length: 8 }, (_, j) => `q${(w as number) / 16} 26 ${(w as number) / 8 - 2.5} 0`).join(' ')}`} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <rect x={(sx as number) + 40} y={960} width={(w as number) - 80} height={380} rx={8} fill="#BFE3FF" stroke={INK} strokeWidth={5} />
      <path d={`M${(sx as number) + 60} 980 L${(sx as number) + 120} 1080`} stroke="#FFFFFF" strokeWidth={10} opacity={0.5} />
    </g>)}
    {ad && <g>
      {/* big billboard over the shops */}
      <rect x={140} y={180} width={800} height={300} rx={10} fill="#22263A" stroke={INK} strokeWidth={8} />
      <rect x={160} y={200} width={760} height={260} rx={6} fill={GOLD} />
      <text x={540} y={310} textAnchor="middle" fill={INK} style={BB(110, 6)}>BUY NOW</text>
      <text x={540} y={410} textAnchor="middle" fill={RED} style={BB(70, 4)}>50% OFF!!!</text>
      <path d="M300 480 V520 M780 480 V520" stroke={INK} strokeWidth={12} />
    </g>}
    {/* lamp post + bench + hydrant */}
    <g transform="translate(360 1440)"><rect x={-8} y={-520} width={16} height={520} fill={INK} /><path d="M0 -520 Q40 -560 80 -520" stroke={INK} strokeWidth={10} fill="none" /><rect x={60} y={-520} width={40} height={50} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
    <Floor id={id} top="#D8DEE8" bottom="#AEB6C4" boards={false} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150} ${FL} L${k * 150 - 60} 1920`} stroke="#8F97A6" strokeWidth={3} opacity={0.6} />)}
    <rect x={0} y={1700} width={1080} height={220} fill="#5E6676" />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 240 + 40} y={1800} width={120} height={14} rx={6} fill="#FFFFFF" opacity={0.8} />)}
    <path d="M0 1700 H1080" stroke={INK} strokeWidth={6} />
  </g>
)

// ---------------------------------------------------------------- MARKET STALL (your first shop)
export const Stall: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-sky`} top="#8FD0FF" bottom="#FFF4DA" h={FL} />
    <Glow id={`${id}-sun`} x={900} y={240} r={300} c={SUN} o={0.6} />
    {/* neighbouring stalls in the back */}
    {[[-60, '#E8A0B4'], [880, '#8FC1E3']].map(([sx, c], k) => <g key={k} opacity={0.95}>
      <rect x={sx as number} y={700} width={260} height={500} fill={PAPER} stroke={INK} strokeWidth={5} />
      <path d={`M${(sx as number) - 20} 700 L${(sx as number) + 130} 600 L${(sx as number) + 280} 700Z`} fill={c as string} stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((j) => <circle key={j} cx={(sx as number) + 60 + j * 70} cy={1000} r={26} fill={[CORAL, GOLD, MOSS][j]} stroke={INK} strokeWidth={4} />)}
    </g>)}
    {/* bunting */}
    <path d="M0 330 Q540 430 1080 330" stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({ length: 12 }, (_, k) => { const bx = 45 + k * 90, by = 330 + Math.sin((k + 0.5) / 12 * Math.PI) * 96; return <path key={k} d={`M${bx - 30} ${by} L${bx + 30} ${by + 4} L${bx} ${by + 60 + Math.sin(t / 8 + k) * 4}Z`} fill={[RED, GOLD, BLUE, GREEN][k % 4]} stroke={INK} strokeWidth={3} /> })}
    {/* YOUR stall: teal striped roof, shelves of boxes */}
    <rect x={200} y={620} width={20} height={820} fill={WOOD2} stroke={INK} strokeWidth={4} />
    <rect x={860} y={620} width={20} height={820} fill={WOOD2} stroke={INK} strokeWidth={4} />
    <path d="M160 640 L540 500 L920 640Z" fill={'#1FB5A8'} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${160 + k * 95} 640 L${540} 500 L${207 + k * 95} 640Z`} fill="#FFFFFF" opacity={k % 2 ? 0.35 : 0} />)}
    <path d={`M160 640 ${Array.from({ length: 8 }, () => 'q24 30 47.5 0').join(' ')}`} fill="#1FB5A8" stroke={INK} strokeWidth={4} />
    <rect x={390} y={530} width={300} height={64} rx={10} fill={PAPER} stroke={INK} strokeWidth={5} />
    <path transform="translate(430 562) scale(0.6)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill={GOLD} stroke={INK} strokeWidth={5} />
    <text x={560} y={580} textAnchor="middle" fill={INK} style={BB(46, 4)}>THE BOX</text>
    {[760, 900].map((sy) => <rect key={sy} x={240} y={sy} width={600} height={14} fill={WOOD} stroke={INK} strokeWidth={4} />)}
    {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${300 + k * 120} 760) scale(0.4)`}><rect x={-100} y={-150} width={200} height={150} rx={10} fill="#1FB5A8" stroke={INK} strokeWidth={8} /><path transform="translate(-30 -80)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill={GOLD} stroke={INK} strokeWidth={5} /></g>)}
    {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${330 + k * 140} 900) scale(0.4)`}><rect x={-100} y={-150} width={200} height={150} rx={10} fill="#12877D" stroke={INK} strokeWidth={8} /></g>)}
    {/* counter */}
    <rect x={180} y={1150} width={720} height={290} rx={8} fill={WOODL} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${200 + k * 120} 1170 V1420`} stroke={WOOD} strokeWidth={6} />)}
    <rect x={160} y={1130} width={760} height={34} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {/* bell + cash tin */}
    <g transform="translate(260 1130)"><path d="M-30 0 Q-30 -46 0 -50 Q30 -46 30 0Z" fill={GOLD} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-56} r={7} fill={GOLD2} stroke={INK} strokeWidth={3} /></g>
    <g transform="translate(820 1130)"><rect x={-50} y={-50} width={100} height={50} rx={6} fill={SLATEL} stroke={INK} strokeWidth={4} /><rect x={-20} y={-40} width={40} height={10} rx={4} fill={INK} /></g>
    <Floor id={id} top="#E4CFA8" bottom="#C9AE80" boards={false} />
    {Array.from({ length: 20 }, (_, k) => <ellipse key={k} cx={rnd(k, 61) * 1080} cy={1480 + rnd(k, 62) * 420} rx={20} ry={6} fill="#B99A6A" opacity={0.6} />)}
  </g>
)

// ---------------------------------------------------------------- TEAM WORKSHOP (system, scale)
// # running 0..1 = conveyor + lights running; size 0..1 = room grown bigger (more stations)
export const TeamFloor: React.FC<{ id: string; t: number; running: number; dim?: number }> = ({ id, t, running, dim = 0 }) => (
  <g>
    <Grad id={`${id}-wall`} top="#E8F0F8" mid="#D3E0EE" bottom="#BCCDE0" h={FL} />
    {/* tall factory windows */}
    {[80, 400, 720].map((wx, k) => <g key={wx}>
      <rect x={wx} y={220} width={280} height={420} rx={6} fill={INK} />
      <Grad id={`${id}-w${k}`} top="#8FD0FF" bottom="#FFF2D0" x={wx + 10} y={230} w={260} h={400} />
      {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${wx + 10 + (j % 3) * 87} 230 V630 M${wx + 10} ${230 + Math.floor(j / 3) * 200 + 133} H${wx + 270}`} stroke={INK} strokeWidth={4} opacity={0.7} />)}
    </g>)}
    {/* ceiling lamps */}
    {[200, 540, 880].map((lx, k) => <g key={lx}><path d={`M${lx} 0 V120`} stroke={INK} strokeWidth={4} /><path d={`M${lx - 70} 170 Q${lx} 90 ${lx + 70} 170Z`} fill={SLATE} stroke={INK} strokeWidth={5} /><Glow id={`${id}-cl${k}`} x={lx} y={180} r={200} c="#FFF4D0" o={0.45 * (1 - dim)} /></g>)}
    {/* wall chart that grows */}
    <rect x={760} y={700} width={260} height={200} rx={8} fill={PAPER} stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={790 + k * 44} y={880 - (30 + k * 26) * (0.4 + 0.6 * running)} width={30} height={(30 + k * 26) * (0.4 + 0.6 * running)} fill={k === 4 ? GREEN : BLUE} stroke={INK} strokeWidth={3} />)}
    {/* shelves of finished boxes */}
    <rect x={60} y={760} width={420} height={14} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${120 + k * 100} 760) scale(0.34)`}><rect x={-100} y={-150} width={200} height={150} rx={10} fill="#1FB5A8" stroke={INK} strokeWidth={8} /><path transform="translate(-30 -80)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill={GOLD} stroke={INK} strokeWidth={5} /></g>)}
    {/* conveyor belt across the room */}
    <rect x={0} y={1180} width={1080} height={60} rx={10} fill="#3A3F4C" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 22 }, (_, k) => <rect key={k} x={((k * 54 + t * 3 * running) % 1134) - 54} y={1186} width={28} height={48} rx={4} fill="#4C5466" />)}
    {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={50 + k * 110} cy={1260} r={18} fill={SLATEL} stroke={INK} strokeWidth={4} />)}
    {[80, 1000].map((lx) => <rect key={lx} x={lx - 14} y={1240} width={28} height={FL - 1240} fill={SLATE2} stroke={INK} strokeWidth={4} />)}
    <Floor id={id} top="#B9C2CF" bottom="#8F99AA" boards={false} />
    {/* yellow safety lines */}
    <path d={`M0 1520 H1080`} stroke={GOLD} strokeWidth={10} strokeDasharray="40 24" />
    <rect x={0} y={0} width={1080} height={1920} fill="#0D0A1E" opacity={dim * 0.45} />
  </g>
)
// # a box riding the belt (front layer helper): p = progress along the belt 0..1
export const beltX = (p: number) => -120 + p * 1320

// ---------------------------------------------------------------- MAP WALL (new markets)
export const MapRoom: React.FC<{ id: string; t: number; pins: number[] }> = ({ id, t, pins }) => (
  <g>
    <Grad id={`${id}-wall`} top="#2E4A6E" mid="#3B5D86" bottom="#2E4A6E" h={FL} />
    <rect x={60} y={260} width={960} height={720} rx={14} fill="#F2E6C8" stroke={INK} strokeWidth={8} />
    <rect x={80} y={280} width={920} height={680} rx={8} fill="#9DD3F0" />
    {/* continents (simple rounded blobs) */}
    {[['M150 360 Q260 320 330 380 Q360 470 300 520 Q240 600 200 540 Q140 460 150 360Z'], ['M330 600 Q380 590 400 660 Q400 800 350 860 Q310 760 330 600Z'], ['M480 340 Q600 300 660 360 Q640 420 560 430 Q500 420 480 340Z'], ['M500 460 Q600 450 620 540 Q600 680 540 720 Q480 620 500 460Z'], ['M680 330 Q860 300 940 400 Q900 520 780 520 Q700 470 680 330Z'], ['M820 640 Q900 620 940 680 Q910 740 840 730 Q800 690 820 640Z']].map(([d], k) => <path key={k} d={d} fill={[HILL, MOSS, HILL2, '#E3C27A', HILL, '#E3C27A'][k]} stroke={INK} strokeWidth={4} />)}
    {/* dashed routes */}
    <path d="M250 450 Q420 360 570 390 Q700 360 820 430 M570 390 Q560 520 560 600 M250 450 Q300 560 360 700 M820 430 Q860 560 870 680" stroke={RED} strokeWidth={5} fill="none" strokeDasharray="14 10" strokeDashoffset={-t * 2} opacity={0.8} />
    {/* pins (your shops) */}
    {[[250, 450], [570, 390], [820, 430], [560, 600], [360, 700], [870, 680]].map(([px, py], k) => { const k2 = pins[k] ?? 0; return k2 > 0 ? <g key={k} transform={`translate(${px} ${py - (1 - Math.min(1, k2)) * 40}) scale(${Math.min(1.15, k2)})`}>
      <ellipse cx={0} cy={4} rx={16} ry={5} fill="#0D0A1E" opacity={0.3} />
      <path d="M0 0 C-30 -40 -30 -76 0 -76 C30 -76 30 -40 0 0Z" fill={'#1FB5A8'} stroke={INK} strokeWidth={4} />
      <path transform="translate(0 -50) scale(0.42)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill={GOLD} stroke={INK} strokeWidth={5} />
    </g> : null })}
    {/* desk lamp + globe + plants in front */}
    <Floor id={id} top="#6B4A3A" bottom="#4A3226" line="#3A261C" />
    <rect x={40} y={1180} width={1000} height={36} rx={6} fill={WOODL} stroke={INK} strokeWidth={6} />
    <rect x={80} y={1216} width={30} height={FL - 1216} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={970} y={1216} width={30} height={FL - 1216} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <g transform={`translate(900 1180)`}>
      <rect x={-50} y={-16} width={100} height={16} rx={5} fill={WOOD2} stroke={INK} strokeWidth={4} />
      <path d="M0 -16 V-50" stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-130} r={80} fill="#9DD3F0" stroke={INK} strokeWidth={6} />
      <path d={`M${-60 + ((t * 1.5) % 40)} -170 q30 -10 50 10 q10 30 -20 40Z M${-10 + ((t * 1.5) % 40)} -110 q30 0 40 30 q-20 20 -40 0Z`} fill={HILL} stroke={INK} strokeWidth={3} />
      <path d="M-86 -130 A86 86 0 0 1 86 -130" stroke={GOLD2} strokeWidth={8} fill="none" />
    </g>
    <Plant x={170} y={1180} s={0.55} t={t} pot={GOLD2} />
  </g>
)
