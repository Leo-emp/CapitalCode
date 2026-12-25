// ============================================================
// "Who Actually Creates Money?" — the video's own sets (drawn fresh for this Short).
// Each set has its own bright palette: butter kitchen, sky-blue civic plaza, marble + copper central bank,
// mint + coral high-street bank, teal server room (the one short dark beat), sunny town.
// Sets are layered far / mid / near and dense; the caption band (y≈1600–1720) stays plain floor.
// ============================================================
import React from 'react'
import {
  SW, INK, Grad, Glow, BB, IN, rnd, BUTTER, BUTTER2, CREAM, SAND, SAND2, CORAL, CORAL2, PEACH, PINK, MINT, MINT2, TEAL, TEAL2, SKY, SKY2,
  LILAC, LILAC2, GOLD, GOLD2, GREEN, MARBLE, MARBLE2, COPPER, WOOD, WOOD2, WOODL, Plant, Tree, Flag, Plate, Banknote, Shade,
} from './kit'

// ---------------------------------------------------------------- BUILDINGS (used big in their own sets and small in overviews)
// # the government building: sand stone, columns, a big copper-blue dome, flags, steps
export const GovBuilding: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* dome */}
    <rect x={-120} y={-640} width={240} height={90} fill={SAND} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-104 + k * 32} y={-628} width={14} height={66} fill={SAND2} stroke={INK} strokeWidth={3} />)}
    <path d="M-150 -640 Q-150 -820 0 -830 Q150 -820 150 -640 Z" fill={SKY2} stroke={INK} strokeWidth={6} />
    <path d="M-90 -660 Q-90 -780 0 -800" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />
    {[-100, -50, 0, 50, 100].map((dx) => <path key={dx} d={`M${dx} -642 Q${dx * 0.9} -760 0 -828`} stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />)}
    <rect x={-16} y={-880} width={32} height={50} fill={SAND} stroke={INK} strokeWidth={4} />
    <Flag x={0} y={-880} h={110} c={CORAL} />
    {/* pediment + body */}
    <path d="M-330 -500 L0 -600 L330 -500 Z" fill={CREAM} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-532} r={30} fill={GOLD} stroke={INK} strokeWidth={4} />
    <rect x={-340} y={-500} width={680} height={40} fill={SAND} stroke={INK} strokeWidth={6} />
    <rect x={-320} y={-460} width={640} height={400} fill={CREAM} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-300 + k * 82} y={-460} width={40} height={400} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-306 + k * 82} y={-470} width={52} height={16} fill={SAND} stroke={INK} strokeWidth={3} /></g>)}
    {/* windows between columns (glow when lit) */}
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-252 + k * 82} y={-400} width={30} height={70} rx={14} fill={lit > 0 ? '#FFE08A' : SKY} stroke={INK} strokeWidth={3} />)}
    <rect x={-50} y={-200} width={100} height={140} rx={50} fill={WOOD} stroke={INK} strokeWidth={5} />
    {/* steps */}
    {[0, 1, 2].map((k) => <rect key={k} x={-360 - k * 20} y={-60 + k * 20} width={720 + k * 40} height={20} fill={k % 2 ? SAND : CREAM} stroke={INK} strokeWidth={4} />)}
    <Flag x={-420} y={0} h={260} c={CORAL} /><Flag x={300} y={0} h={260} c={TEAL} />
  </g>
)
// # the central bank: grand marble temple with a copper roof, gold sign, bronze doors, lions
export const CBBuilding: React.FC<{ x: number; y: number; s?: number; doors?: number; sign?: boolean }> = ({ x, y, s = 1, doors = 0, sign = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-380 -560 L0 -720 L380 -560 Z" fill={COPPER} stroke={INK} strokeWidth={6} />
    <path d="M-300 -575 L0 -690 L300 -575 Z" fill={MARBLE} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-618} r={34} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={-604} textAnchor="middle" fill={GOLD2} style={BB(40)}>$</text>
    <rect x={-390} y={-560} width={780} height={60} fill={MARBLE2} stroke={INK} strokeWidth={6} />
    {sign && <text y={-516} textAnchor="middle" fill={INK} style={BB(46, 6)}>CENTRAL BANK</text>}
    <rect x={-360} y={-500} width={720} height={440} fill={MARBLE} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={-330 + k * 124} y={-500} width={56} height={440} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((g) => <path key={g} d={`M${-316 + k * 124 + g * 14} -490 V-70`} stroke={MARBLE2} strokeWidth={3} />)}
      <rect x={-340 + k * 124} y={-80} width={76} height={20} fill={MARBLE2} stroke={INK} strokeWidth={3} /></g>)}
    {/* bronze doors: open by `doors` (0..1) with gold light behind */}
    <rect x={-80} y={-300} width={160} height={240} fill="#FFE9A8" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-300} width={80 * (1 - doors)} height={240} fill="#B07A3A" stroke={INK} strokeWidth={5} />
    <rect x={80 - 80 * (1 - doors)} y={-300} width={80 * (1 - doors)} height={240} fill="#B07A3A" stroke={INK} strokeWidth={5} />
    {/* steps + lions */}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-400 - k * 16} y={-60 + k * 15} width={800 + k * 32} height={15} fill={k % 2 ? MARBLE2 : MARBLE} stroke={INK} strokeWidth={3} />)}
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 330} -60) scale(${sd} 1)`}>
      <rect x={-50} y={-60} width={100} height={60} fill={MARBLE2} stroke={INK} strokeWidth={4} />
      <path d="M-40 -60 Q-44 -120 -10 -130 Q30 -150 44 -110 L44 -60 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
      <circle cx={30} cy={-118} r={22} fill={GOLD2} stroke={INK} strokeWidth={4} />
    </g>)}
  </g>
)
// # a high-street bank branch: mint facade, coral awning, big windows, ATM, BANK sign
export const BranchBuilding: React.FC<{ x: number; y: number; s?: number; name?: string; c?: string; c2?: string }> = ({ x, y, s = 1, name = 'BANK', c = MINT, c2 = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-560} width={600} height={560} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-320} y={-600} width={640} height={50} fill={CREAM} stroke={INK} strokeWidth={6} />
    <Plate x={0} y={-500} w={300} text={name} bg={GOLD} size={56} />
    {/* awning */}
    <path d="M-300 -400 H300 L330 -320 H-330 Z" fill={c2} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-300 + k * 110} -400 L${-320 + k * 110 + 30} -320 H${-320 + k * 110 + 85} L${-300 + k * 110 + 55} -400 Z`} fill="#FFFFFF" opacity={0.85} />)}
    {/* windows + door */}
    <rect x={-270} y={-300} width={190} height={220} fill={SKY} stroke={INK} strokeWidth={5} /><path d="M-175 -300 V-80" stroke={INK} strokeWidth={4} />
    <rect x={80} y={-300} width={190} height={220} fill={SKY} stroke={INK} strokeWidth={5} /><path d="M175 -300 V-80" stroke={INK} strokeWidth={4} />
    <path d="M-250 -290 L-200 -200 M110 -290 L160 -200" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
    <rect x={-60} y={-300} width={120} height={300} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><path d="M0 -300 V0" stroke={INK} strokeWidth={4} />
    {/* ATM */}
    <rect x={200} y={-60} width={0} height={0} />
    <Plant x={-240} y={0} s={0.35} /><Plant x={240} y={0} s={0.35} c={TEAL2} />
  </g>
)

// ---------------------------------------------------------------- SKY + GROUND helpers
export const DaySky: React.FC<{ id: string; top?: string; bottom?: string; h?: number }> = ({ id, top = SKY2, bottom = '#DDF3FF', h = 1300 }) => (
  <g>
    <Grad id={id} top={top} bottom={bottom} h={h} />
    <Glow id={`${id}-sun`} x={880} y={330} r={260} c="#FFF6C8" o={0.8} />
    <circle cx={880} cy={330} r={70} fill="#FFF1A8" stroke={INK} strokeWidth={4} />
    {[[180, 300, 1], [560, 220, 0.8], [760, 470, 0.7]].map(([cx, cy, s], k) => <g key={k} transform={`translate(${cx} ${cy}) scale(${s})`}>
      <path d="M-120 20 Q-110 -30 -60 -20 Q-40 -70 10 -50 Q50 -90 90 -40 Q140 -40 130 20 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    </g>)}
  </g>
)
// # stone plaza ground with tiles from y0 down
export const Plaza: React.FC<{ y0: number; c?: string; c2?: string }> = ({ y0, c = '#EFD9B4', c2 = '#D8BE92' }) => (
  <g>
    <rect x={0} y={y0} width={SW} height={1920 - y0} fill={c} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${y0 + 20 + k * k * 9} H1080`} stroke={c2} strokeWidth={3} />)}
    {Array.from({ length: 13 }, (_, k) => <path key={`v${k}`} d={`M${540 + (k - 6) * 60} ${y0} L${540 + (k - 6) * 260} 1920`} stroke={c2} strokeWidth={3} />)}
  </g>
)

// ---------------------------------------------------------------- HOME KITCHEN (butter walls, teal cabinets, morning window)
export const Kitchen: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top={BUTTER} bottom="#FFE7A6" h={1300} />
    {/* window onto morning street */}
    <rect x={560} y={330} width={420} height={420} rx={20} fill="#BFE8FF" stroke={INK} strokeWidth={8} />
    <rect x={580} y={560} width={110} height={190} fill="#F2B8A0" stroke={INK} strokeWidth={3} /><rect x={700} y={500} width={130} height={250} fill="#C8B4F0" stroke={INK} strokeWidth={3} /><rect x={840} y={590} width={120} height={160} fill="#9EE6C8" stroke={INK} strokeWidth={3} />
    {[0, 1, 2].map((r) => [0, 1].map((cc) => <rect key={`${r}${cc}`} x={718 + cc * 50} y={520 + r * 60} width={26} height={34} fill="#FFFFFF" opacity={0.85} />))}
    <circle cx={900} cy={410} r={40} fill="#FFF1A8" stroke={INK} strokeWidth={3} />
    <path d="M770 330 V750 M560 540 H980" stroke={INK} strokeWidth={8} />
    <path d="M540 320 Q600 420 560 560 L540 560 Z M1000 320 Q940 420 980 560 L1000 560 Z" fill={CORAL} stroke={INK} strokeWidth={5} />
    <rect x={530} y={300} width={480} height={26} rx={10} fill={WOOD} stroke={INK} strokeWidth={5} />
    <rect x={550} y={750} width={440} height={26} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
    <Plant x={630} y={750} s={0.3} /><Plant x={920} y={750} s={0.28} c={TEAL2} />
    {/* upper cabinets + shelf with jars */}
    <rect x={40} y={300} width={440} height={260} rx={12} fill={TEAL} stroke={INK} strokeWidth={6} />
    {[0, 1].map((k) => <g key={k}><rect x={60 + k * 210} y={320} width={190} height={220} rx={8} fill="none" stroke={INK} strokeWidth={4} /><circle cx={k ? 280 : 230} cy={430} r={9} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={40} y={640} width={440} height={18} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[[90, CORAL], [160, MINT2], [230, LILAC], [300, GOLD], [380, PINK]].map(([jx, c], k) => <g key={k}><rect x={(jx as number) - 24} y={572 - (k % 2) * 14} width={48} height={68 + (k % 2) * 14} rx={10} fill={c as string} stroke={INK} strokeWidth={4} /><rect x={(jx as number) - 26} y={566 - (k % 2) * 14} width={52} height={14} rx={4} fill={WOOD2} stroke={INK} strokeWidth={3} /></g>)}
    {/* wall clock + calendar */}
    <circle cx={270} cy={790} r={58} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M270 790 V752 M270 790 L298 806" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <rect x={380} y={730} width={110} height={130} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={380} y={730} width={110} height={34} rx={8} fill={CORAL} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={392 + (k % 3) * 32} y={776 + Math.floor(k / 3) * 26} width={22} height={16} fill={k === 4 ? GOLD : '#EDE6F4'} />)}
    {/* tiled backsplash + counter */}
    <rect x={0} y={960} width={SW} height={240} fill="#FFF3D6" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 18 }, (_, k) => <rect key={k} x={(k % 9) * 120 + (Math.floor(k / 9) % 2) * 60} y={970 + Math.floor(k / 9) * 110} width={110} height={100} rx={6} fill="none" stroke="#EAD8B0" strokeWidth={4} />)}
    <rect x={0} y={1200} width={SW} height={40} fill={WOODL} stroke={INK} strokeWidth={6} />
    <rect x={0} y={1240} width={SW} height={240} fill={TEAL} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={16 + k * 216} y={1262} width={196} height={196} rx={10} fill="none" stroke={INK} strokeWidth={4} /><rect x={94 + k * 216} y={1280} width={40} height={10} rx={5} fill={GOLD} stroke={INK} strokeWidth={2} /></g>)}
    {/* kettle + toaster + fruit bowl on the counter */}
    <g transform="translate(150 1200)"><path d="M-60 0 Q-70 -110 0 -120 Q70 -110 60 0 Z" fill={CORAL} stroke={INK} strokeWidth={5} /><path d="M60 -80 Q100 -80 96 -30" stroke={INK} strokeWidth={8} fill="none" /><rect x={-20} y={-140} width={40} height={20} rx={8} fill={INK} /></g>
    <g transform="translate(900 1200)"><rect x={-80} y={-100} width={160} height={100} rx={24} fill={LILAC} stroke={INK} strokeWidth={5} /><rect x={-50} y={-110} width={36} height={14} fill={INK} /><rect x={14} y={-110} width={36} height={14} fill={INK} /><rect x={-30} y={-128} width={60} height={30} rx={6} fill="#E8B060" stroke={INK} strokeWidth={3} /></g>
    <g transform="translate(720 1200)"><path d="M-80 0 Q-80 -50 0 -50 Q80 -50 80 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />{[[-40, -66, '#FF8A3A'], [0, -76, RED_A], [40, -66, '#9AD060'], [-16, -96, GOLD]].map(([fx, fy, c], k) => <circle key={k} cx={fx as number} cy={fy as number} r={24} fill={c as string} stroke={INK} strokeWidth={4} />)}</g>
    {/* floor */}
    <rect x={0} y={1480} width={SW} height={440} fill="#F2C88A" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1500 + k * k * 14} H1080`} stroke="#DDAE6E" strokeWidth={3} />)}
    <Glow id={`${id}-win`} x={770} y={540} r={420} c="#FFFFFF" o={0.35} />
  </g>
)
const RED_A = '#F04E3E'

// ---------------------------------------------------------------- CIVIC PLAZA (government building, fountain, trees, flags)
export const CivicPlaza: React.FC<{ id: string; lit?: number }> = ({ id, lit = 0 }) => (
  <g>
    <DaySky id={id} />
    {/* far city */}
    {Array.from({ length: 12 }, (_, k) => { const bx = k * 92 - 10, bh = 160 + rnd(k, 2) * 200; return <g key={k}><rect x={bx} y={1060 - bh} width={84} height={bh} fill={k % 2 ? '#B8D8F0' : '#CBE4F6'} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 4 }, (_, w) => <rect key={w} x={bx + 14 + (w % 2) * 32} y={1060 - bh + 20 + Math.floor(w / 2) * 40} width={20} height={24} fill="#FFFFFF" opacity={0.7} />)}</g> })}
    <Tree x={110} y={1080} s={0.9} /><Tree x={980} y={1080} s={0.95} c="#6ACF78" />
    <GovBuilding x={540} y={1100} s={1.0} lit={lit} />
    <Plaza y0={1100} />
    {/* fountain */}
    <g transform="translate(540 1340)"><ellipse cx={0} cy={0} rx={200} ry={44} fill={SAND2} stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-8} rx={176} ry={34} fill={SKY} stroke={INK} strokeWidth={3} />
      <rect x={-16} y={-120} width={32} height={110} fill={SAND} stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-120} rx={60} ry={16} fill={SAND} stroke={INK} strokeWidth={4} />
      <path d="M0 -130 Q-50 -220 -110 -40 M0 -130 Q50 -220 110 -40" stroke="#BFE8FF" strokeWidth={8} fill="none" /></g>
    {/* hedges + lamp posts */}
    {[120, 960].map((hx) => <g key={hx}><rect x={hx - 90} y={1180} width={180} height={70} rx={34} fill="#4FAF5E" stroke={INK} strokeWidth={5} /><rect x={hx - 6} y={1000} width={12} height={180} fill="#5A5468" /><circle cx={hx} cy={996} r={18} fill="#FFF1A8" stroke={INK} strokeWidth={4} /></g>)}
    {/* pigeons */}
    {[[300, 1460], [340, 1480], [780, 1470]].map(([px, py], k) => <g key={k} transform={`translate(${px} ${py})`}><ellipse rx={18} ry={12} fill="#A8A4B8" stroke={INK} strokeWidth={3} /><circle cx={14} cy={-10} r={8} fill="#A8A4B8" stroke={INK} strokeWidth={3} /><path d="M22 -10 l8 2 l-8 3" fill={GOLD} /></g>)}
  </g>
)

// ---------------------------------------------------------------- CENTRAL BANK STREET (exterior: grand avenue, lamp posts, guard booth)
export const CBStreet: React.FC<{ id: string; doors?: number }> = ({ id, doors = 0 }) => (
  <g>
    <DaySky id={id} top="#7CC8F4" bottom="#E8F7FF" />
    {/* side towers */}
    {[[0, 140, '#F2D2B8'], [940, 140, '#D9CCF2']].map(([bx, w, c], k) => <g key={k}><rect x={bx as number} y={420} width={w as number} height={700} fill={c as string} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 10 }, (_, r) => <rect key={r} x={(bx as number) + 30} y={460 + r * 64} width={80} height={36} fill="#FFFFFF" opacity={0.8} stroke={INK} strokeWidth={2} />)}</g>)}
    <CBBuilding x={540} y={1120} s={1.0} doors={doors} />
    <Plaza y0={1120} c="#E9E2D6" c2="#D2C8B6" />
    {/* lamp posts + banners */}
    {[90, 990].map((lx) => <g key={lx}><rect x={lx - 8} y={860} width={16} height={420} fill="#4A4458" stroke={INK} strokeWidth={3} /><path d={`M${lx - 40} 860 H${lx + 40}`} stroke="#4A4458" strokeWidth={8} /><circle cx={lx - 40} cy={876} r={18} fill="#FFF1A8" stroke={INK} strokeWidth={3} /><circle cx={lx + 40} cy={876} r={18} fill="#FFF1A8" stroke={INK} strokeWidth={3} />
      <rect x={lx + 8} y={920} width={60} height={140} fill={TEAL} stroke={INK} strokeWidth={4} /><circle cx={lx + 38} cy={970} r={16} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
    {/* guard booth */}
    <g transform="translate(880 1330)"><rect x={-60} y={-200} width={120} height={200} fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M-76 -200 L0 -250 L76 -200 Z" fill={COPPER} stroke={INK} strokeWidth={5} /><rect x={-40} y={-170} width={80} height={70} fill={SKY} stroke={INK} strokeWidth={4} /></g>
    {/* planters */}
    <Plant x={240} y={1330} s={0.55} /><Plant x={700} y={1330} s={0.5} c={TEAL2} />
  </g>
)

// ---------------------------------------------------------------- CENTRAL BANK HALL (interior: marble, chandeliers, gold seal, vault door)
export const CBHall: React.FC<{ id: string; vault?: number }> = ({ id, vault = 0 }) => (
  <g>
    <Grad id={id} top="#F7F1E4" bottom="#E6DCCA" h={1400} />
    {/* coffered ceiling */}
    <rect x={0} y={0} width={SW} height={260} fill={MARBLE2} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={20 + (k % 6) * 178} y={20 + Math.floor(k / 6) * 116} width={150} height={96} rx={6} fill={MARBLE} stroke={INK} strokeWidth={3} />)}
    {/* chandeliers */}
    {[270, 810].map((cx) => <g key={cx}><path d={`M${cx} 260 V320`} stroke={INK} strokeWidth={4} /><path d={`M${cx - 80} 330 Q${cx} 400 ${cx + 80} 330`} stroke={GOLD2} strokeWidth={8} fill="none" />
      {[-80, -40, 0, 40, 80].map((dx) => <g key={dx}><rect x={cx + dx - 6} y={316 + Math.abs(dx) * 0.2} width={12} height={26} fill={CREAM} /><ellipse cx={cx + dx} cy={308 + Math.abs(dx) * 0.2} rx={7} ry={11} fill="#FFE08A" /></g>)}
      <Glow id={`${id}-c${cx}`} x={cx} y={330} r={240} c="#FFE6A0" o={0.4} /></g>)}
    {/* columns */}
    {[60, 300, 780, 1020].map((cx) => <g key={cx}><rect x={cx - 46} y={260} width={92} height={1040} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      {[-24, 0, 24].map((g) => <path key={g} d={`M${cx + g} 290 V1280`} stroke={MARBLE2} strokeWidth={4} />)}
      <rect x={cx - 60} y={260} width={120} height={34} fill={MARBLE2} stroke={INK} strokeWidth={4} /><rect x={cx - 60} y={1270} width={120} height={34} fill={MARBLE2} stroke={INK} strokeWidth={4} /></g>)}
    {/* the round vault door in the back wall */}
    <g transform="translate(540 760)">
      <circle r={250} fill="#B8B2C4" stroke={INK} strokeWidth={8} />
      <circle r={210} fill={vault > 0 ? '#FFE9A8' : '#D6D0DE'} stroke={INK} strokeWidth={6} />
      {vault > 0 && <g opacity={vault}>{[[-90, 60], [-30, 90], [40, 70], [100, 40], [-60, 0], [20, 10]].map(([bx, by], k) => <g key={k}><path d={`M${bx - 40} ${by} L${bx - 28} ${by - 30} H${bx + 28} L${bx + 40} ${by} Z`} fill={GOLD} stroke={INK} strokeWidth={4} /></g>)}</g>}
      <g transform={`translate(${vault * 260} 0) scale(${1 - vault * 0.7} 1)`}>
        <circle r={200} fill="#C8C2D4" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return <circle key={k} cx={Math.cos(a) * 160} cy={Math.sin(a) * 160} r={16} fill="#9A94A8" stroke={INK} strokeWidth={3} /> })}
        <circle r={70} fill={GOLD} stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((k) => <path key={k} d={`M0 0 L${Math.cos(k * 2.1) * 120} ${Math.sin(k * 2.1) * 120}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
        <circle r={22} fill={INK} />
      </g>
    </g>
    {/* gold seal above + rope barriers */}
    <circle cx={540} cy={420} r={58} fill={GOLD} stroke={INK} strokeWidth={5} /><text x={540} y={438} textAnchor="middle" fill={GOLD2} style={BB(56)}>$</text>
    <rect x={0} y={1290} width={SW} height={30} fill={MARBLE2} stroke={INK} strokeWidth={5} />
    {/* checkerboard marble floor */}
    <rect x={0} y={1320} width={SW} height={600} fill={MARBLE} />
    {Array.from({ length: 40 }, (_, k) => { const r = Math.floor(k / 8), cc = k % 8; return (r + cc) % 2 ? <rect key={k} x={cc * 135} y={1320 + r * (40 + r * 14)} width={135} height={40 + r * 14} fill="#D8CEBC" /> : null })}
    {[150, 930].map((px) => <g key={px}><rect x={px - 8} y={1340} width={16} height={110} fill={GOLD2} stroke={INK} strokeWidth={3} /><circle cx={px} cy={1336} r={14} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
    <path d="M158 1370 Q540 1440 922 1370" stroke={CORAL2} strokeWidth={14} fill="none" />
  </g>
)

// ---------------------------------------------------------------- BANK BRANCH INTERIOR (mint + coral: tellers, queue posts, loan desk area)
export const BranchHall: React.FC<{ id: string; tellers?: boolean }> = ({ id, tellers = true }) => (
  <g>
    <Grad id={id} top="#BFF0DC" bottom="#E2FAF0" h={1400} />
    {/* big windows onto the street */}
    {[180, 900].map((wx) => <g key={wx}><rect x={wx - 150} y={300} width={300} height={460} rx={14} fill="#CDEEFF" stroke={INK} strokeWidth={7} />
      <rect x={wx - 130} y={560} width={110} height={200} fill="#FFC8A8" stroke={INK} strokeWidth={3} /><rect x={wx} y={500} width={120} height={260} fill="#D8C8F6" stroke={INK} strokeWidth={3} />
      <Tree x={wx + 70} y={760} s={0.5} /><path d={`M${wx} 300 V760 M${wx - 150} 530 H${wx + 150}`} stroke={INK} strokeWidth={6} /></g>)}
    {/* wall sign + clock + poster */}
    <Plate x={540} y={300} w={360} text="HIGH STREET BANK" bg={CORAL} ink="#FFFFFF" size={46} />
    <circle cx={540} cy={430} r={50} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M540 430 V398 M540 430 L566 440" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <rect x={400} y={520} width={280} height={190} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d="M430 670 L500 610 L560 640 L650 560" stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <text x={540} y={560} textAnchor="middle" fill={INK} style={IN(22, 800)}>HOME LOANS</text>
    {/* teller counter with glass */}
    {tellers && <g>
      <rect x={0} y={860} width={SW} height={60} fill="#FFFFFF" opacity={0.5} stroke={INK} strokeWidth={4} />
      {[180, 540, 900].map((tx) => <g key={tx}><rect x={tx - 150} y={860} width={300} height={200} fill="#E8FBFF" opacity={0.45} stroke={INK} strokeWidth={4} /><circle cx={tx} cy={960} r={22} fill="none" stroke={INK} strokeWidth={3} /></g>)}
      <rect x={0} y={1060} width={SW} height={60} fill={CORAL} stroke={INK} strokeWidth={6} />
      <rect x={0} y={1120} width={SW} height={200} fill={WOOD} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={20 + k * 180} y={1140} width={160} height={160} rx={8} fill="none" stroke={WOOD2} strokeWidth={5} />)}
    </g>}
    {/* floor */}
    <rect x={0} y={1320} width={SW} height={600} fill="#F6EEDC" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M0 ${1340 + k * k * 12} H1080`} stroke="#E4D6B8" strokeWidth={3} />)}
    {/* queue posts */}
    {[120, 360, 720, 960].map((px) => <g key={px}><rect x={px - 7} y={1380} width={14} height={110} fill="#B8B2C4" stroke={INK} strokeWidth={3} /><circle cx={px} cy={1376} r={13} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
    <path d="M127 1400 Q240 1440 353 1400 M727 1400 Q840 1440 953 1400" stroke={TEAL} strokeWidth={10} fill="none" />
  </g>
)

// ---------------------------------------------------------------- LOAN OFFICE (peach office: desk, computer, plants, framed certificate)
export const LoanOffice: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#FFD9C2" bottom="#FFF0E4" h={1400} />
    <rect x={0} y={1000} width={SW} height={20} fill={CREAM} stroke={INK} strokeWidth={4} />
    <rect x={0} y={1020} width={SW} height={300} fill="#F6B89A" stroke={INK} strokeWidth={5} />
    {/* window with blinds */}
    <rect x={620} y={300} width={380} height={460} rx={12} fill="#CDEEFF" stroke={INK} strokeWidth={7} />
    <rect x={640} y={520} width={120} height={240} fill="#FFC8A8" /><rect x={770} y={460} width={110} height={300} fill="#D8C8F6" /><rect x={890} y={560} width={100} height={200} fill="#BFEFD8" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={620} y={310 + k * 34} width={380} height={18} fill="#FFFFFF" opacity={0.85} stroke={INK} strokeWidth={2} />)}
    {/* certificate + shelf with binders */}
    <rect x={120} y={340} width={240} height={170} fill={GOLD} stroke={INK} strokeWidth={5} /><rect x={140} y={360} width={200} height={130} fill={CREAM} stroke={INK} strokeWidth={3} />
    <path d="M170 400 H310 M170 430 H290 M170 460 H250" stroke="#C8B8A0" strokeWidth={8} strokeLinecap="round" /><circle cx={300} cy={470} r={18} fill={CORAL} stroke={INK} strokeWidth={3} />
    <rect x={80} y={640} width={360} height={18} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[CORAL, TEAL, GOLD, LILAC2, MINT2, CORAL2, SKY2].map((c, k) => <rect key={k} x={96 + k * 48} y={556 - (k % 3) * 8} width={40} height={84 + (k % 3) * 8} rx={4} fill={c} stroke={INK} strokeWidth={4} />)}
    <Plant x={960} y={1320} s={0.75} /><Plant x={110} y={1320} s={0.6} c={MINT2} />
    {/* carpet floor */}
    <rect x={0} y={1320} width={SW} height={600} fill="#E8A886" />
    <rect x={120} y={1380} width={840} height={220} rx={30} fill="#F2C2A6" stroke="#D08A6A" strokeWidth={6} />
  </g>
)

// ---------------------------------------------------------------- SERVER ROOM (the one dark beat: teal racks with glowing account tiles)
export const ServerRoom: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#123A48" bottom="#1E5A66" h={1920} />
    {Array.from({ length: 5 }, (_, k) => { const rx = 40 + k * 210; return <g key={k}>
      <rect x={rx} y={360} width={180} height={1040} rx={10} fill="#1A4A58" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 14 }, (_, r) => <g key={r}><rect x={rx + 16} y={384 + r * 72} width={148} height={56} rx={6} fill="#23606E" stroke={INK} strokeWidth={3} />
        <circle cx={rx + 34} cy={412 + r * 72} r={7} fill={(r + k) % 3 ? '#4FE0D2' : GOLD} /><circle cx={rx + 56} cy={412 + r * 72} r={7} fill={(r * k) % 4 ? '#4FE0D2' : MINT} />
        <rect x={rx + 78} y={404 + r * 72} width={72} height={16} rx={4} fill="#4FE0D2" opacity={0.35} /></g>)}
    </g> })}
    <rect x={0} y={1400} width={SW} height={520} fill="#0E2E38" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 ${1420 + k * k * 9} H1080`} stroke="#1E4E5A" strokeWidth={3} />)}
    <Glow id={`${id}-g`} x={540} y={900} r={700} c="#4FE0D2" o={0.18} />
  </g>
)

// ---------------------------------------------------------------- TOWN STREET (sunny shops, a building site, hospital, school, road)
export const Town: React.FC<{ id: string; site?: number }> = ({ id, site = 1 }) => (
  <g>
    <DaySky id={id} top="#86CDF6" bottom="#EAF8FF" h={1200} />
    {/* back row: hospital + school */}
    <g transform="translate(250 1000)"><rect x={-200} y={-420} width={400} height={420} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-40} y={-470} width={80} height={60} fill={RED_A} stroke={INK} strokeWidth={4} /><path d="M0 -460 V-420 M-20 -440 H20" stroke="#FFFFFF" strokeWidth={10} />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-170 + (k % 3) * 120} y={-380 + Math.floor(k / 3) * 110} width={80} height={70} fill={SKY} stroke={INK} strokeWidth={3} />)}
      <Plate x={0} y={-40} w={220} text="HOSPITAL" bg={SKY2} ink="#FFFFFF" size={34} /></g>
    <g transform="translate(800 1000)"><rect x={-220} y={-330} width={440} height={330} fill={BUTTER} stroke={INK} strokeWidth={6} /><path d="M-240 -330 L0 -430 L240 -330 Z" fill={CORAL} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-370} r={28} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M0 -370 V-388 M0 -370 L12 -364" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-190 + (k % 3) * 140} y={-290 + Math.floor(k / 3) * 120} width={90} height={80} fill={SKY} stroke={INK} strokeWidth={3} />)}
      <Plate x={0} y={-40} w={200} text="SCHOOL" bg={GREEN} ink="#FFFFFF" size={34} /></g>
    {/* pavement + road */}
    <rect x={0} y={1000} width={SW} height={180} fill="#E9DCC6" stroke={INK} strokeWidth={4} />
    <rect x={0} y={1180} width={SW} height={300} fill="#8C8A9A" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 190} y={1320} width={110} height={16} fill="#FFFFFF" />)}
    <rect x={0} y={1480} width={SW} height={440} fill="#E9DCC6" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1480 V1920`} stroke="#D4C2A4" strokeWidth={3} />)}
    {/* street trees + lamps */}
    {[90, 540, 990].map((tx) => <Tree key={tx} x={tx} y={1100} s={0.55} />)}
  </g>
)
// # a little shop front (for the town spending beats)
export const Shop: React.FC<{ x: number; y: number; s?: number; name: string; c?: string; c2?: string }> = ({ x, y, s = 1, name, c = PINK, c2 = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-380} width={340} height={380} fill={c} stroke={INK} strokeWidth={6} />
    <Plate x={0} y={-320} w={240} text={name} bg={CREAM} size={40} />
    <path d="M-170 -250 H170 L190 -190 H-190 Z" fill={c2} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${-170 + k * 90} -250 L${-185 + k * 90 + 20} -190 H${-185 + k * 90 + 65} L${-170 + k * 90 + 45} -250 Z`} fill={c} opacity={0.8} />)}
    <rect x={-150} y={-170} width={160} height={140} fill={SKY} stroke={INK} strokeWidth={4} />
    <rect x={40} y={-170} width={100} height={170} fill={WOODL} stroke={INK} strokeWidth={4} />
    <Shade x={0} y={2} rx={190} o={0.15} />
  </g>
)
// # a pay-tablet / till counter (for café / shop payments)
export const Counter: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 520, c = WOOD }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-24} width={w} height={34} rx={6} fill={WOODL} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 14} y={10} width={w - 28} height={260} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 130) }, (_, k) => <rect key={k} x={-w / 2 + 34 + k * 130} y={36} width={110} height={210} rx={8} fill="none" stroke={WOOD2} strokeWidth={5} />)}
  </g>
)
// # a desk with a computer screen (screen content passed as children, centred at 0,0 of the screen)
export const Desk: React.FC<{ x: number; y: number; w?: number; screen?: boolean; children?: React.ReactNode }> = ({ x, y, w = 560, screen = true, children }) => (
  <g transform={`translate(${x} ${y})`}>
    {screen && <g><rect x={-12} y={-190} width={24} height={70} fill="#6A6478" stroke={INK} strokeWidth={3} /><rect x={-60} y={-126} width={120} height={14} rx={6} fill="#6A6478" stroke={INK} strokeWidth={3} />
      <rect x={-150} y={-390} width={300} height={210} rx={14} fill="#2A2438" stroke={INK} strokeWidth={5} /><rect x={-136} y={-376} width={272} height={182} rx={8} fill="#FFFFFF" />
      <g transform="translate(0 -285)">{children}</g></g>}
    <rect x={-w / 2} y={-110} width={w} height={30} rx={6} fill={WOODL} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 20} y={-80} width={w - 40} height={250} fill={WOOD} stroke={INK} strokeWidth={5} />
    <rect x={w / 2 - 180} y={-56} width={140} height={50} rx={6} fill={WOODL} stroke={INK} strokeWidth={4} /><circle cx={w / 2 - 110} cy={-31} r={7} fill={GOLD} stroke={INK} strokeWidth={2} />
  </g>
)
// # a little banknote rain helper for celebratory moments
export const NoteRain: React.FC<{ t: number; n?: number; x0?: number; w?: number; y0?: number; h?: number }> = ({ t, n = 10, x0 = 80, w = 920, y0 = 200, h = 1100 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const tt = (t + rnd(k, 9)) % 1; return <Banknote key={k} x={x0 + rnd(k, 4) * w} y={y0 + tt * h} s={0.6} r={-30 + rnd(k, 5) * 60 + tt * 90} o={t > 0 ? Math.min(1, (1 - tt) * 3) : 0} /> })}</g>
)
