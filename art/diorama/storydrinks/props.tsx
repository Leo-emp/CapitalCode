// ============================================================
// STORY SHORT (casino free drinks, owner script 2026-12-05) — the video's own sets + props.
// Palette: glamorous casino — deep burgundy + plum walls, gold trims, emerald felt, warm chandelier light, neon pinks;
// the research lab is the one cool scene. No real casino names: the casino is "THE GOLDEN CROWN" (invented).
// Every set is layered (far / mid / near) and dense: slot rows, chandeliers, players, signs, carpet pattern, details.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#2A1A22'
export const WINE = '#7A1E3A', PLUM = '#4A1E4A', GOLD = '#F2C044', GOLD2 = '#C8962A', FELT = '#1E8A5A', FELT2 = '#167048', NEON = '#FF5AB8', CYAN = '#5AE8FF'
export const RED = '#E8443A', BLACKP = '#2A2430', CREAM = '#FFF4E2', GREEN = '#3EBE6A', ORANGE = '#FF9A3C', LIME = '#B8F05A', TEAL = '#22C8C0'

// ---------------------------------------------------------------- small bits
// # a casino chip
export const Chip: React.FC<{ x: number; y: number; s?: number; c?: string; label?: string; o?: number }> = ({ x, y, s = 1, c = RED, label, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={8} rx={44} ry={16} fill="#00000033" />
    <ellipse cx={0} cy={0} rx={44} ry={18} fill={c} stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2; return <rect key={k} x={Math.cos(a) * 34 - 5} y={Math.sin(a) * 13 - 3} width={10} height={6} fill="#FFFFFF" /> })}
    <ellipse cx={0} cy={0} rx={24} ry={9} fill="none" stroke="#FFFFFF" strokeWidth={3} />
    {label && <text y={-24} textAnchor="middle" fill={INK} style={BB(30)}>{label}</text>}
  </g>
)
// # a stack of chips (n high)
export const ChipStack: React.FC<{ x: number; y: number; n: number; s?: number; c?: string }> = ({ x, y, n, s = 1, c = RED }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k} transform={`translate(0 ${-k * 12})`}>
    <ellipse cx={0} cy={6} rx={44} ry={18} fill={c} stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={0} rx={44} ry={18} fill={c} stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((j) => <rect key={j} x={-36 + j * 30} y={2} width={10} height={8} fill="#FFFFFF" />)}</g>)}</g>
)
// # a cocktail glass (kind: martini / highball / flute), with garnish
export const Cocktail: React.FC<{ x: number; y: number; s?: number; kind?: 'martini' | 'highball' | 'flute'; c?: string; r?: number; o?: number }> = ({ x, y, s = 1, kind = 'martini', c = NEON, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {kind === 'martini' && <g><path d="M-70 -150 L70 -150 L0 -60 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-70 -150 L70 -150 L58 -136 L-58 -136 Z" fill="#FFFFFF" opacity={0.5} />
      <path d="M0 -60 V0 M-40 0 H40" stroke={INK} strokeWidth={6} strokeLinecap="round" /><circle cx={30} cy={-150} r={14} fill={LIME} stroke={INK} strokeWidth={3} /><path d="M-30 -180 L20 -120" stroke={INK} strokeWidth={4} /><circle cx={-30} cy={-180} r={9} fill={RED} stroke={INK} strokeWidth={3} /></g>}
    {kind === 'highball' && <g><rect x={-40} y={-170} width={80} height={170} rx={8} fill={c} opacity={0.85} stroke={INK} strokeWidth={5} /><rect x={-30} y={-150} width={22} height={22} fill="#FFFFFF" opacity={0.6} /><rect x={0} y={-120} width={22} height={22} fill="#FFFFFF" opacity={0.6} />
      <path d="M14 -170 L34 -220" stroke={RED} strokeWidth={8} strokeLinecap="round" /><path d="M-40 -170 a40 20 0 0 1 30 -20" fill={LIME} stroke={INK} strokeWidth={3} /></g>}
    {kind === 'flute' && <g><path d="M-26 -190 L26 -190 L18 -70 Q0 -56 -18 -70 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M0 -62 V0 M-30 0 H30" stroke={INK} strokeWidth={6} strokeLinecap="round" />{[0, 1, 2].map((k) => <circle key={k} cx={-6 + k * 6} cy={-160 + k * 30} r={4} fill="#FFFFFF" />)}</g>}
  </g>
)
// # a drinks tray held flat
export const Tray: React.FC<{ x: number; y: number; s?: number; drinks?: number }> = ({ x, y, s = 1, drinks = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: drinks }, (_, k) => <Cocktail key={k} x={-60 + k * 60} y={-4} s={0.5} kind={(['martini', 'highball', 'flute'] as const)[k % 3]} c={[NEON, ORANGE, GOLD][k % 3]} />)}
    <ellipse cx={0} cy={0} rx={120} ry={22} fill={GOLD} stroke={INK} strokeWidth={5} />
  </g>
)
// # a slot machine
export const Slot: React.FC<{ x: number; y: number; s?: number; c?: string; lit?: number }> = ({ x, y, s = 1, c = RED, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 V-300 Q-70 -340 0 -350 Q70 -340 70 -300 V0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-54} y={-320} width={108} height={40} rx={8} fill="#1E1A2E" /><text y={-290} textAnchor="middle" fill={GOLD} style={BB(30)} opacity={lit}>777</text>
    <rect x={-54} y={-260} width={108} height={70} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {[-34, 0, 34].map((cx, k) => <g key={cx}>{k === 1 ? <circle cx={cx} cy={-225} r={12} fill={RED} /> : <path d={`M${cx - 12} -215 L${cx} -240 L${cx + 12} -215 Z`} fill={k ? GOLD : GREEN} />}</g>)}
    <rect x={-60} y={-170} width={120} height={30} rx={6} fill={GOLD2} stroke={INK} strokeWidth={4} />
    <path d="M70 -240 H90 V-310" stroke={INK} strokeWidth={6} /><circle cx={90} cy={-316} r={12} fill={RED} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-50 + k * 20} cy={-340 + Math.abs(k - 2.5) * 6} r={5} fill={k % 2 ? GOLD : '#FFFFFF'} opacity={lit} />)}
    <Glow id={`sl-${Math.round(x)}-${Math.round(y)}`} x={0} y={-230} r={110} c={c} o={0.25 * lit} />
  </g>
)
// # a crystal chandelier
export const Chandelier: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -200 V-60" stroke={GOLD2} strokeWidth={6} />
    <path d="M-150 0 Q0 60 150 0" stroke={GOLD} strokeWidth={10} fill="none" /><path d="M-100 -40 Q0 0 100 -40" stroke={GOLD} strokeWidth={8} fill="none" />
    {Array.from({ length: 9 }, (_, k) => { const t = k / 8, px = -150 + t * 300, py = Math.sin(t * Math.PI) * 30; return <g key={k}><path d={`M${px} ${py} v30`} stroke="#FFFFFF" strokeWidth={3} /><path d={`M${px} ${py + 30} l-8 16 l8 16 l8 -16 Z`} fill="#DFF4FF" stroke={INK} strokeWidth={2} /><circle cx={px} cy={py - 8} r={9} fill="#FFF6C8" /></g> })}
    <Glow id={`ch-${Math.round(x)}`} x={0} y={0} r={260} c="#FFE6A0" o={0.45} />
  </g>
)

// ---------------------------------------------------------------- the casino floor
// # THE GOLDEN CROWN floor: plum walls with gold pilasters, neon signs, chandeliers, two rows of glowing slots,
// # a craps/card table behind, patterned red-gold carpet; no clocks, no windows (true to casinos)
export const CasinoFloor: React.FC<{ id: string; slots?: boolean }> = ({ id, slots = true }) => (
  <g>
    <Grad id={id} top="#2A0E2E" mid={PLUM} bottom={WINE} h={1300} />
    {/* # wall panels + gold pilasters */}
    {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={k * 170 - 20} y={240} width={20} height={1000} fill={GOLD2} /><rect x={k * 170 + 10} y={300} width={130} height={360} rx={10} fill="none" stroke={GOLD2} strokeWidth={4} opacity={0.6} /></g>)}
    {/* # neon signs */}
    <g transform="translate(540 320)"><rect x={-300} y={-80} width={600} height={160} rx={30} fill="#1E0A20" stroke={GOLD} strokeWidth={8} />
      <path d="M-200 -30 L-180 -60 L-160 -30 L-140 -60 L-120 -30 Z" fill={GOLD} stroke={INK} strokeWidth={3} transform="translate(-30 20)" />
      <text x={30} y={22} textAnchor="middle" fill={GOLD} style={BB(70, 6)}>GOLDEN CROWN</text></g>
    <Glow id={`${id}-sign`} x={540} y={320} r={420} c="#FFD06A" o={0.25} />
    <text x={150} y={560} textAnchor="middle" fill={NEON} style={BB(64, 4)}>SLOTS</text><Glow id={`${id}-n1`} x={150} y={540} r={160} c={NEON} o={0.35} />
    <text x={930} y={560} textAnchor="middle" fill={CYAN} style={BB(64, 4)}>POKER</text><Glow id={`${id}-n2`} x={930} y={540} r={160} c={CYAN} o={0.35} />
    {/* # chandeliers */}
    <Chandelier x={200} y={180} s={0.7} /><Chandelier x={880} y={180} s={0.7} />
    {/* # back row of slots */}
    {slots && <g>{Array.from({ length: 8 }, (_, k) => <Slot key={k} x={70 + k * 135} y={1000} s={0.62} c={[RED, '#8A3AC8', ORANGE, TEAL][k % 4]} />)}
      {Array.from({ length: 5 }, (_, k) => <g key={`p${k}`} transform={`translate(${130 + k * 210} 1010)`} opacity={0.85}><path d="M-26 0 Q-30 -70 0 -76 Q30 -70 26 0 Z" fill={['#5AA8E8', '#E8A05A', '#8AD88A', '#E87AA8', '#C8A0E8'][k]} stroke={INK} strokeWidth={3} /><circle cy={-96} r={20} fill={k % 2 ? '#A06A44' : '#E8B48E'} stroke={INK} strokeWidth={3} /></g>)}</g>}
    {/* # gold rail + carpet */}
    <rect x={0} y={1000} width={SW} height={22} fill={GOLD} stroke={INK} strokeWidth={4} />
    <rect x={0} y={1022} width={SW} height={898} fill="#8A1E2E" />
    {Array.from({ length: 80 }, (_, k) => { const x = (k % 10) * 120 + (Math.floor(k / 10) % 2) * 60, y = 1060 + Math.floor(k / 10) * 110
      return <g key={k} transform={`translate(${x} ${y})`}><path d="M0 -30 L30 0 L0 30 L-30 0 Z" fill="none" stroke={GOLD2} strokeWidth={4} opacity={0.55} /><circle r={7} fill={GOLD} opacity={0.5} /></g> })}
  </g>
)
// # the roulette table (near): emerald felt layout with a red/black number grid (drawn), the wheel at the left end, a gold rail
export const RouletteTable: React.FC<{ y?: number; spin?: number; ball?: number; hiRed?: number }> = ({ y = 1300, spin = 0, ball = 0, hiRed = 0 }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M-40 0 H1120 L1160 420 H-80 Z" fill="#5A2A1A" stroke={INK} strokeWidth={6} />
    <path d="M-20 10 H1100 L1130 380 H-50 Z" fill={FELT} stroke={INK} strokeWidth={5} />
    {/* # number grid */}
    {Array.from({ length: 36 }, (_, k) => { const col = k % 12, row = Math.floor(k / 12); const red = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36].includes(k + 1)
      return <g key={k}><rect x={330 + col * 60 + row * 6} y={50 + row * 80} width={56} height={74} fill={red ? RED : BLACKP} stroke="#FFFFFF" strokeWidth={3} opacity={red && hiRed ? 0.6 + 0.4 * hiRed : 1} />
        <text x={358 + col * 60 + row * 6} y={98 + row * 80} textAnchor="middle" fill="#FFFFFF" style={BB(30)}>{k + 1}</text></g> })}
    <rect x={330} y={300} width={360} height={60} fill={RED} stroke="#FFFFFF" strokeWidth={3} opacity={0.6 + 0.4 * hiRed} /><rect x={690} y={300} width={360} height={60} fill={BLACKP} stroke="#FFFFFF" strokeWidth={3} />
    <path d="M440 330 l20 -14 l20 14 l-20 14 Z M800 330 l20 -14 l20 14 l-20 14 Z" fill="#FFFFFF" />
    <rect x={270} y={50} width={56} height={234} fill={FELT2} stroke="#FFFFFF" strokeWidth={3} /><text x={298} y={180} textAnchor="middle" fill="#FFFFFF" style={BB(32)}>0</text>
    {/* # wheel well */}
    <g transform="translate(140 190)"><Wheel s={0.55} spin={spin} ball={ball} /></g>
    <rect x={-40} y={-16} width={1160} height={26} rx={10} fill={GOLD2} stroke={INK} strokeWidth={5} />
  </g>
)
// # the roulette wheel (top-down-ish ellipse): 38 pockets incl. 0 and 00 (green); spin rotates; ball = angle 0..1; greens = highlight the two green pockets
export const Wheel: React.FC<{ s?: number; spin?: number; ball?: number; greens?: number; land?: number }> = ({ s = 1, spin = 0, ball = 0, greens = 0, land }) => {
  const N = 38
  return <g transform={`scale(${s} ${s * 0.82})`}>
    <circle r={250} fill="#6A3A1E" stroke={INK} strokeWidth={8} /><circle r={226} fill={GOLD2} stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${spin * 360})`}>
      {Array.from({ length: N }, (_, k) => { const a0 = (k / N) * Math.PI * 2, a1 = ((k + 1) / N) * Math.PI * 2; const green = k === 0 || k === 19
        const c = green ? GREEN : k % 2 ? RED : BLACKP
        return <path key={k} d={`M${Math.cos(a0) * 120} ${Math.sin(a0) * 120} L${Math.cos(a0) * 210} ${Math.sin(a0) * 210} A210 210 0 0 1 ${Math.cos(a1) * 210} ${Math.sin(a1) * 210} L${Math.cos(a1) * 120} ${Math.sin(a1) * 120} Z`} fill={c} stroke={GOLD} strokeWidth={2} opacity={greens && !green ? 1 - 0.55 * greens : 1} /> })}
      {greens > 0 && [0, 19].map((k) => { const a = ((k + 0.5) / N) * Math.PI * 2; return <circle key={k} cx={Math.cos(a) * 165} cy={Math.sin(a) * 165} r={34} fill="none" stroke={LIME} strokeWidth={8} opacity={greens} /> })}
      <circle r={120} fill="#8A4A2A" stroke={INK} strokeWidth={4} /><circle r={60} fill={GOLD} stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M0 0 L${Math.cos((k * Math.PI) / 2) * 100} ${Math.sin((k * Math.PI) / 2) * 100}`} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />)}
    </g>
    <circle cx={Math.cos(ball * Math.PI * 2) * (land !== undefined ? 165 : 218)} cy={Math.sin(ball * Math.PI * 2) * (land !== undefined ? 165 : 218)} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
  </g>
}
// # the cashier cage / house vault: bars, a gold sign, a vault door, money piles inside; fill grows
export const Cage: React.FC<{ id: string; fill?: number }> = ({ id, fill = 0.5 }) => (
  <g>
    <Grad id={id} top="#2A0E2E" bottom={WINE} h={1300} />
    <rect x={80} y={240} width={920} height={160} rx={20} fill="#1E0A20" stroke={GOLD} strokeWidth={8} /><text x={540} y={350} textAnchor="middle" fill={GOLD} style={BB(90, 8)}>CASHIER</text>
    <rect x={80} y={440} width={920} height={700} fill="#3A1E2A" stroke={INK} strokeWidth={7} />
    {/* # vault door */}
    <g transform="translate(760 760)"><circle r={230} fill="#9AA4AC" stroke={INK} strokeWidth={8} /><circle r={190} fill="#B8C0C8" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 0 L${Math.cos(k) * 120} ${Math.sin(k) * 120}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}<circle r={40} fill={GOLD} stroke={INK} strokeWidth={5} /></g>
    {/* # money piles */}
    {Array.from({ length: Math.round(fill * 14) }, (_, k) => <rect key={k} x={140 + (k % 4) * 90} y={1080 - Math.floor(k / 4) * 50} width={80} height={44} rx={6} fill="#8ED08A" stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: Math.round(fill * 10) }, (_, k) => <ChipStack key={`c${k}`} x={160 + (k % 5) * 80} y={760 - Math.floor(k / 5) * 140} n={4 + (k % 3)} s={0.7} c={[RED, GOLD, '#2B8FE0', GREEN][k % 4]} />)}
    {/* # bars */}
    {Array.from({ length: 13 }, (_, k) => <rect key={k} x={90 + k * 72} y={440} width={12} height={700} fill={GOLD2} stroke={INK} strokeWidth={2} />)}
    <rect x={80} y={1140} width={920} height={40} fill={GOLD} stroke={INK} strokeWidth={5} />
    <rect x={0} y={1180} width={SW} height={740} fill="#8A1E2E" />
    {Array.from({ length: 60 }, (_, k) => { const x = (k % 10) * 120 + (Math.floor(k / 10) % 2) * 60, y = 1220 + Math.floor(k / 10) * 110
      return <path key={k} d={`M${x} ${y - 30} L${x + 30} ${y} L${x} ${y + 30} L${x - 30} ${y} Z`} fill="none" stroke={GOLD2} strokeWidth={4} opacity={0.55} /> })}
    <Glow id={`${id}-g`} x={540} y={800} r={600} c="#FFD06A" o={0.15} />
  </g>
)
// # an hourglass with chips as sand; t 0..1 how much has run
export const Hourglass: React.FC<{ x: number; y: number; s?: number; t?: number; r?: number }> = ({ x, y, s = 1, t = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-320} width={300} height={36} rx={10} fill={GOLD2} stroke={INK} strokeWidth={6} /><rect x={-150} y={284} width={300} height={36} rx={10} fill={GOLD2} stroke={INK} strokeWidth={6} />
    <path d="M-120 -284 Q-120 -60 -16 0 Q-120 60 -120 284 H120 Q120 60 16 0 Q120 -60 120 -284 Z" fill="#DFF4FF" opacity={0.4} stroke={INK} strokeWidth={6} />
    <path d={`M${-100 + t * 80} ${-260 + t * 240} Q0 ${-200 + t * 200} ${100 - t * 80} ${-260 + t * 240} L16 -10 L-16 -10 Z`} fill={GOLD} opacity={t < 0.98 ? 1 : 0} />
    <path d={`M-110 270 Q0 ${270 - t * 200} 110 270 Z`} fill={GOLD} />
    <path d="M0 0 V260" stroke={GOLD} strokeWidth={6} strokeDasharray="8 10" opacity={t > 0 && t < 1 ? 1 : 0} />
    {[-140, 140].map((px) => <rect key={px} x={px - 10} y={-290} width={20} height={580} fill={GOLD2} stroke={INK} strokeWidth={4} />)}
  </g>
)
// # the research lab: a mock bar counter, two booths with laptops running a gambling task, one-way window, clipboards
export const GambleLab: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#E2ECF4" bottom="#F6F8FA" h={1320} />
    <rect x={60} y={260} width={480} height={420} rx={12} fill="#3A4A6A" stroke={INK} strokeWidth={8} /><rect x={60} y={260} width={480} height={420} rx={12} fill="#FFFFFF" opacity={0.12} />
    <path d="M100 640 L300 300 M200 660 L400 320" stroke="#FFFFFF" strokeWidth={12} opacity={0.2} />
    <g transform="translate(800 470)"><rect x={-200} y={-210} width={400} height={420} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <path d="M-160 150 L-80 60 L0 90 L80 -40 L160 -120" stroke={RED} strokeWidth={10} fill="none" /><path d="M-160 150 L-80 120 L0 110 L80 80 L160 60" stroke={TEAL} strokeWidth={10} fill="none" />
      <path d="M-170 170 H180 M-170 170 V-180" stroke={INK} strokeWidth={5} /></g>
    {/* # mock bar shelf with bottles (the experiment's bar) */}
    <rect x={60} y={760} width={960} height={18} fill="#C8A070" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${100 + k * 78} 760)`}><rect x={-16} y={-90} width={32} height={90} rx={8} fill={['#6A3A2A', '#3E6A3A', '#C8A040', '#5A7AA8'][k % 4]} stroke={INK} strokeWidth={3} /><rect x={-7} y={-120} width={14} height={34} fill={['#6A3A2A', '#3E6A3A', '#C8A040', '#5A7AA8'][k % 4]} stroke={INK} strokeWidth={3} /><rect x={-14} y={-60} width={28} height={26} fill="#FFF6E0" /></g>)}
    {/* # two booths with laptops */}
    <rect x={0} y={1320} width={SW} height={600} fill="#C8D0D4" />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1320 L${k * 120 - 80} 1920`} stroke="#B0B8BC" strokeWidth={3} />)}
    {[270, 810].map((bx) => <g key={bx}><rect x={bx - 220} y={1140} width={440} height={28} rx={8} fill="#E8E4DE" stroke={INK} strokeWidth={5} /><path d={`M${bx - 190} 1168 V1330 M${bx + 190} 1168 V1330`} stroke={INK} strokeWidth={8} />
      <path d={`M${bx - 90} 1140 L${bx - 76} 1040 H${bx + 76} L${bx + 90} 1140 Z`} fill="#2A2A34" stroke={INK} strokeWidth={5} /><rect x={bx - 66} y={1052} width={132} height={78} fill={FELT} />
      <circle cx={bx - 20} cy={1090} r={22} fill={GOLD2} stroke="#FFFFFF" strokeWidth={3} /><rect x={bx + 10} y={1072} width={40} height={36} fill={RED} stroke="#FFFFFF" strokeWidth={2} /></g>)}
    <path d="M540 1000 V1320" stroke="#9AA4AC" strokeWidth={14} />
  </g>
)
// # the casino from outside at night: towering facade with a gold crown sign, marquee bulbs, palm trees, fountain, valet lane
export const CasinoOutside: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#14082E" mid="#3A1E5A" bottom="#C84A7A" h={1100} />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(k * 157) % 1080} cy={30 + ((k * 89) % 400)} r={k % 5 ? 2 : 4} fill="#FFFFFF" opacity={0.7} />)}
    {/* # side towers */}
    <rect x={-20} y={420} width={260} height={900} fill="#3A2A5A" stroke={INK} strokeWidth={6} /><rect x={840} y={380} width={260} height={940} fill="#4A2A6A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 48 }, (_, k) => <rect key={k} x={(k % 2 ? 860 : 0) + ((k >> 1) % 4) * 56 + 14} y={(k % 2 ? 420 : 460) + Math.floor(k / 8) * 120} width={34} height={60} fill="#FFE08A" opacity={(k * 5) % 3 ? 0.85 : 0.3} />)}
    {/* # main facade */}
    <rect x={180} y={300} width={720} height={1020} fill={WINE} stroke={INK} strokeWidth={8} />
    <rect x={220} y={340} width={640} height={240} rx={20} fill="#1E0A20" stroke={GOLD} strokeWidth={10} />
    <path d="M440 470 L470 400 L510 450 L540 380 L570 450 L610 400 L640 470 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
    <text x={540} y={550} textAnchor="middle" fill={GOLD} style={BB(70, 8)}>GOLDEN CROWN</text>
    <Glow id={`${id}-sign`} x={540} y={460} r={460} c="#FFD06A" o={0.35} />
    {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={230 + (k % 12) * 56} cy={k < 12 ? 330 : 590} r={9} fill="#FFF0B0" />)}
    {/* # entrance canopy + doors */}
    <path d="M220 900 H860 L900 980 H180 Z" fill={GOLD2} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={200 + k * 45} cy={990} r={8} fill="#FFF0B0" />)}
    <rect x={300} y={1000} width={480} height={320} fill="#FFD08A" stroke={INK} strokeWidth={7} /><Glow id={`${id}-door`} x={540} y={1160} r={360} c="#FFC870" o={0.45} />
    {[420, 540, 660].map((dx) => <path key={dx} d={`M${dx} 1000 V1320`} stroke={INK} strokeWidth={6} />)}
    {/* # palms */}
    {[110, 970].map((px) => <g key={px} transform={`translate(${px} 1360)`}><path d="M0 0 Q-10 -200 10 -420" stroke="#8A5A3A" strokeWidth={22} fill="none" />{[-60, -20, 20, 60, 100].map((a) => <path key={a} d={`M10 -420 Q${a * 1.6} ${-470 + Math.abs(a) * 0.3} ${a * 2.6} -380`} stroke="#2E8A5A" strokeWidth={20} fill="none" strokeLinecap="round" />)}</g>)}
    {/* # pavement + fountain */}
    <rect x={0} y={1320} width={SW} height={600} fill="#4A3A5A" />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1320 L${k * 120 - 100} 1920`} stroke="#5A4A6A" strokeWidth={4} />)}
    <g transform="translate(900 1640) scale(0.5)"><ellipse rx={300} ry={50} fill="#5AC8E8" stroke={INK} strokeWidth={6} />{[-120, -40, 40, 120].map((fx) => <path key={fx} d={`M${fx} 0 Q${fx * 0.8} -140 ${fx * 0.5} -200`} stroke="#DFF4FF" strokeWidth={8} fill="none" opacity={0.8} />)}</g>
  </g>
)
// # a research paper sheet with a tiny chart (kind up/down/flat)
export const Paper: React.FC<{ x: number; y: number; s?: number; r?: number; kind?: 'up' | 'flat' | 'q'; o?: number }> = ({ x, y, s = 1, r = 0, kind = 'up', o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-160} width={240} height={320} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((k) => <path key={k} d={`M-90 ${-120 + k * 26} H${70 - k * 20}`} stroke="#9AA4AC" strokeWidth={8} />)}
    <rect x={-90} y={-30} width={180} height={140} fill="#F2F6F8" stroke={INK} strokeWidth={3} />
    {kind === 'up' && <path d="M-80 100 L-30 60 L20 70 L80 -10" stroke={RED} strokeWidth={8} fill="none" />}
    {kind === 'flat' && <path d="M-80 50 L-30 54 L20 48 L80 52" stroke={TEAL} strokeWidth={8} fill="none" />}
    {kind === 'q' && <text y={80} textAnchor="middle" fill={INK} style={BB(110)}>?</text>}
  </g>
)
