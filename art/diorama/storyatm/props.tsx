// ============================================================
// STORY SHORT (ATM fees, 2026-12-06): this video's own sets and props.
// Palette: two worlds. NIGHT (the withdrawal): warm plum-to-rose sky, golden string lights, a teal-and-pink food truck,
// a glowing lime-screen cash machine. MORNING (the bank statement): a sunny peach kitchen, mint cabinets, a big phone.
// Navy kept to tiny accents. Every set layered far / mid / near. Invented brands only (no real bank or ATM network).
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#26182A'
export const PLUM = '#4A2A5E', ROSE = '#C85A7A', GOLD = '#FFD27A', GOLD2 = '#E0A83A', TEAL = '#2EC4B6', TEAL2 = '#1E9A8E', PINK = '#FF6B9A'
export const LIME = '#B8F06A', SCR = '#16302A', STEEL = '#B8BCC8', STEEL2 = '#8A8EA0', BANK = '#3A7BE0', BANK2 = '#2A5AB0', RED = '#E8443A', GREEN = '#3EB86A'
export const PEACH = '#FFE2C8', MINT = '#9EE8CC', CREAM = '#FFF6E8', ORANGE = '#FF8A3A', ASPH = '#4A3A50'

// ---------------------------------------------------------------- night street: sky, buildings with lit windows, string lights, pavement
export const NightStreet: React.FC<{ id: string; lights?: boolean }> = ({ id, lights = true }) => (
  <g>
    <Grad id={`${id}-sky`} top="#2E1A44" bottom="#B8507A" h={1100} />
    <circle cx={860} cy={300} r={60} fill="#FFF0D0" /><Glow id={`${id}-moon`} x={860} y={300} r={220} c="#FFE8C0" o={0.4} />
    {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={rnd(k, 1) * SW} cy={260 + rnd(k, 2) * 380} r={3 + rnd(k, 3) * 3} fill="#FFF6E0" opacity={0.7} />)}
    {/* far buildings */}
    {[[0, 640, 220, '#5A3A6E'], [200, 560, 260, '#6A3A6A'], [440, 680, 200, '#563468'], [620, 600, 240, '#6E4070'], [840, 660, 260, '#5A3A6E']].map(([x, y, w, c], k) => <g key={k}>
      <rect x={x as number} y={y as number} width={w as number} height={1100 - (y as number)} fill={c as string} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, j) => <rect key={j} x={(x as number) + 24 + (j % 3) * ((w as number) / 3.2)} y={(y as number) + 40 + Math.floor(j / 3) * 90} width={38} height={50} rx={4} fill={rnd(k * 20 + j, 5) > 0.45 ? '#FFD88A' : '#3A2448'} />)}</g>)}
    {/* pavement + kerb + road */}
    <rect x={0} y={1100} width={SW} height={320} fill="#8A7A8E" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150} 1100 L${k * 150 - 50} 1420`} stroke="#7A6A80" strokeWidth={3} />)}
    <rect x={0} y={1410} width={SW} height={24} fill="#B8A8BC" stroke={INK} strokeWidth={4} />
    <rect x={0} y={1434} width={SW} height={486} fill={ASPH} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 + 40} y={1720} width={120} height={14} rx={7} fill="#E8D8C0" opacity={0.6} />)}
    {/* string lights across the top */}
    {lights && <g><path d="M-20 520 Q270 600 540 540 Q810 480 1100 560" fill="none" stroke="#2A1A30" strokeWidth={4} />
      {Array.from({ length: 13 }, (_, k) => { const t = k / 12, x = -20 + t * 1120, y = t < 0.5 ? 520 + Math.sin(t * 2 * Math.PI) * 50 + 10 : 540 + Math.sin((t - 0.5) * 2 * Math.PI) * -40 + 10
        return <g key={k}><circle cx={x} cy={y + 14} r={12} fill={k % 3 === 0 ? PINK : GOLD} stroke={INK} strokeWidth={3} /><Glow id={`${id}-sl${k}`} x={x} y={y + 14} r={50} c={GOLD} o={0.45} /></g> })}</g>}
  </g>
)

// ---------------------------------------------------------------- the food truck (side view, serving hatch facing us)
export const FoodTruck: React.FC<{ x: number; y: number; s?: number; id: string; cash?: number }> = ({ x, y, s = 1, id, cash = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={440} ry={30} fill="#00000040" />
    <rect x={-420} y={-560} width={700} height={500} rx={30} fill={TEAL} stroke={INK} strokeWidth={7} />
    <path d="M280 -440 H360 Q400 -440 420 -400 L440 -300 V-60 H280 Z" fill={TEAL} stroke={INK} strokeWidth={7} />
    <path d="M300 -420 H350 Q380 -420 392 -392 L410 -310 H300 Z" fill="#BFE6F8" stroke={INK} strokeWidth={5} />
    <rect x={-420} y={-200} width={860} height={40} fill={PINK} stroke={INK} strokeWidth={5} />
    {/* serving hatch with a warm glow and an awning */}
    <rect x={-360} y={-470} width={560} height={240} rx={14} fill="#FFE2A0" stroke={INK} strokeWidth={6} />
    <Glow id={`${id}-h`} x={-80} y={-350} r={360} c="#FFD27A" o={0.5} />
    <path d="M-390 -480 H230 L200 -540 H-360 Z" fill={PINK} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${-390 + k * 104} -480 q52 40 104 0`} fill={k % 2 ? '#FFFFFF' : PINK} stroke={INK} strokeWidth={4} />)}
    <rect x={-380} y={-236} width={600} height={24} rx={6} fill="#C8966A" stroke={INK} strokeWidth={5} />
    {/* drawn taco sign on the roof */}
    <g transform="translate(-80 -620)"><path d="M-110 30 A110 110 0 0 1 110 30 Z" fill="#FFC84A" stroke={INK} strokeWidth={6} /><path d="M-90 26 Q-60 -40 0 -50 Q60 -40 90 26" fill="none" stroke={GREEN} strokeWidth={14} /><path d="M-70 26 Q0 -20 70 26" fill="none" stroke={RED} strokeWidth={10} /></g>
    {/* CASH ONLY board: a bill icon and a crossed card */}
    <g transform="translate(-260 -110)" opacity={cash}><rect x={-120} y={-60} width={300} height={120} rx={14} fill={CREAM} stroke={INK} strokeWidth={5} />
      <rect x={-100} y={-34} width={110} height={64} rx={8} fill="#9ED89A" stroke={INK} strokeWidth={4} /><text x={-45} y={12} textAnchor="middle" fill="#2E6A32" style={BB(44)}>$</text>
      <rect x={40} y={-34} width={110} height={64} rx={8} fill={BANK} stroke={INK} strokeWidth={4} /><path d="M40 30 L150 -34" stroke={RED} strokeWidth={10} strokeLinecap="round" /></g>
    {[-260, 200].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={58} fill="#2A2228" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-30} r={24} fill={STEEL} stroke={INK} strokeWidth={4} /></g>)}
  </g>
)

// ---------------------------------------------------------------- the cash machine (front). screen: 'menu' | 'fee' | 'cash' | 'one'
export const Atm: React.FC<{ x: number; y: number; s?: number; id: string; screen?: 'menu' | 'fee' | 'cash' | 'one'; lit?: number; bill?: number; pick?: number }> = ({ x, y, s = 1, id, screen = 'menu', lit = 1, bill = 0, pick = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={250} ry={26} fill="#00000040" />
    <Glow id={`${id}-g`} x={0} y={-560} r={420} c={LIME} o={0.25 * lit} />
    <rect x={-220} y={-1000} width={440} height={1000} rx={30} fill={STEEL} stroke={INK} strokeWidth={7} />
    <rect x={-220} y={-1000} width={440} height={110} rx={30} fill={ORANGE} stroke={INK} strokeWidth={7} />
    <g transform="translate(0 -945)"><circle r={34} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fill={ORANGE} style={BB(46)}>$</text></g>
    {/* screen */}
    <rect x={-170} y={-850} width={340} height={260} rx={16} fill="#2A2A30" stroke={INK} strokeWidth={5} />
    <rect x={-150} y={-830} width={300} height={220} rx={10} fill={SCR} />
    <Glow id={`${id}-s`} x={0} y={-720} r={200} c={LIME} o={0.3 * lit} />
    {screen === 'menu' && <g><text x={0} y={-750} textAnchor="middle" fill={LIME} style={BB(56)}>CASH</text><rect x={-90} y={-720} width={180} height={70} rx={12} fill="none" stroke={LIME} strokeWidth={5} /><text x={0} y={-670} textAnchor="middle" fill={LIME} style={BB(50)}>$20</text></g>}
    {(screen === 'fee' || screen === 'one') && <g><text x={0} y={-770} textAnchor="middle" fill="#FFE29A" style={BB(46)}>FEE</text><text x={0} y={-700} textAnchor="middle" fill={LIME} style={BB(76)}>$3.22</text>
      {screen === 'fee' && <g><rect x={-130} y={-680} width={120} height={56} rx={10} fill={LIME} opacity={0.3 + 0.7 * pick} stroke={LIME} strokeWidth={4} /><text x={-70} y={-638} textAnchor="middle" fill={pick > 0.5 ? SCR : LIME} style={BB(40)}>YES</text>
        <rect x={10} y={-680} width={120} height={56} rx={10} fill="none" stroke={LIME} strokeWidth={4} /><text x={70} y={-638} textAnchor="middle" fill={LIME} style={BB(40)}>NO</text></g>}</g>}
    {screen === 'cash' && <g><text x={0} y={-730} textAnchor="middle" fill={LIME} style={BB(60)}>TAKE</text><text x={0} y={-660} textAnchor="middle" fill={LIME} style={BB(60)}>CASH</text></g>}
    {/* keypad + card slot */}
    <rect x={-170} y={-560} width={340} height={200} rx={14} fill={STEEL2} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-140 + (k % 4) * 72} y={-540 + Math.floor(k / 4) * 60} width={56} height={44} rx={8} fill="#F4F4F8" stroke={INK} strokeWidth={3} />)}
    <rect x={60} y={-330} width={110} height={20} rx={6} fill="#2A2A30" />
    {/* cash slot + the bill coming out */}
    <rect x={-150} y={-260} width={300} height={34} rx={8} fill="#2A2A30" stroke={INK} strokeWidth={4} />
    {bill > 0 && <g transform={`translate(0 ${-243 + 90 * bill})`}><rect x={-120} y={-10} width={240} height={110 * bill} fill="#9ED89A" stroke={INK} strokeWidth={4} /><text x={0} y={70 * bill} textAnchor="middle" fill="#2E6A32" style={BB(54 * Math.max(0.3, bill))}>$20</text></g>}
  </g>
)

// ---------------------------------------------------------------- a bank branch front (invented, blue)
export const BankFront: React.FC<{ x: number; y: number; s?: number; id: string }> = ({ x, y, s = 1, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-640} width={720} height={640} fill="#EAF0FA" stroke={INK} strokeWidth={7} />
    <path d="M-400 -640 L0 -820 L400 -640 Z" fill={BANK} stroke={INK} strokeWidth={7} />
    <g transform="translate(0 -700)"><circle r={44} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" fill={BANK} style={BB(56)}>$</text></g>
    {[-270, -130, 130, 270].map((cx) => <rect key={cx} x={cx - 30} y={-600} width={60} height={560} fill="#FFFFFF" stroke={INK} strokeWidth={5} />)}
    <rect x={-90} y={-300} width={180} height={300} fill={BANK2} stroke={INK} strokeWidth={6} /><Glow id={`${id}-d`} x={0} y={-150} r={160} c="#BFE0FF" o={0.4} />
    <rect x={-400} y={-30} width={800} height={30} fill="#C8D0DC" stroke={INK} strokeWidth={5} />
  </g>
)

// ---------------------------------------------------------------- a sunny morning kitchen
export const Kitchen: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-w`} top="#FFE8D2" bottom="#FFD8BC" h={1300} />
    {/* window with morning sun */}
    <rect x={560} y={260} width={420} height={420} rx={12} fill="#BFE8FF" stroke={INK} strokeWidth={7} /><path d="M770 260 V680 M560 470 H980" stroke={INK} strokeWidth={6} />
    <circle cx={880} cy={360} r={50} fill="#FFF2B0" /><Glow id={`${id}-sun`} x={760} y={480} r={420} c="#FFF2C8" o={0.5} />
    {/* cabinets + counter + mug + plant */}
    <rect x={40} y={260} width={460} height={260} rx={10} fill={MINT} stroke={INK} strokeWidth={6} /><path d="M270 260 V520" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1000} width={SW} height={40} fill="#E8C49A" stroke={INK} strokeWidth={6} /><rect x={0} y={1040} width={SW} height={300} fill={MINT} stroke={INK} strokeWidth={6} />
    {[180, 540, 900].map((cx) => <rect key={cx} x={cx - 150} y={1070} width={300} height={240} rx={10} fill="#B8F0DC" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(140 1000)"><path d="M-40 -90 h80 l-8 90 h-64 Z" fill={PINK} stroke={INK} strokeWidth={5} /><path d="M40 -70 q30 10 0 40" stroke={INK} strokeWidth={5} fill="none" /></g>
    <g transform="translate(940 1000)"><path d="M-50 0 h100 l-14 -90 h-72 Z" fill={ORANGE} stroke={INK} strokeWidth={5} />{[-40, 0, 40].map((a) => <ellipse key={a} cx={a * 0.8} cy={-140} rx={26} ry={60} transform={`rotate(${a} ${a * 0.8} -90)`} fill={GREEN} stroke={INK} strokeWidth={4} />)}</g>
    <rect x={0} y={1340} width={SW} height={580} fill="#E8D2B8" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 135} 1340 V1920`} stroke="#D8BE9E" strokeWidth={3} />)}
  </g>
)

// ---------------------------------------------------------------- a big phone showing the bank statement (rows reveal with r1..r3)
export const Phone: React.FC<{ x: number; y: number; s?: number; r1?: number; r2?: number; r3?: number; hl?: number; id: string }> = ({ x, y, s = 1, r1 = 1, r2 = 1, r3 = 1, hl = 0, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-440} width={460} height={880} rx={56} fill="#2A2230" stroke={INK} strokeWidth={8} />
    <rect x={-200} y={-400} width={400} height={800} rx={32} fill="#FFFFFF" />
    <rect x={-200} y={-400} width={400} height={120} rx={32} fill={BANK} /><rect x={-200} y={-320} width={400} height={40} fill={BANK} />
    <g transform="translate(-140 -340)"><circle r={28} fill="#FFFFFF" /><text y={12} textAnchor="middle" fill={BANK} style={BB(36)}>$</text></g>
    {/* row 1: the food truck */}
    <g opacity={r1}><rect x={-180} y={-250} width={360} height={130} rx={18} fill="#F4F0F8" />
      <g transform="translate(-120 -185)"><path d="M-40 14 A40 40 0 0 1 40 14 Z" fill="#FFC84A" stroke={INK} strokeWidth={4} /></g>
      <text x={160} y={-168} textAnchor="end" fill={INK} style={BB(54)}>-$20.00</text></g>
    {/* row 2: the machine fee you saw */}
    <g opacity={r2}><rect x={-180} y={-100} width={360} height={130} rx={18} fill="#F4F0F8" />
      <g transform="translate(-120 -35)"><rect x={-30} y={-40} width={60} height={80} rx={8} fill={ORANGE} stroke={INK} strokeWidth={4} /></g>
      <text x={160} y={-18} textAnchor="end" fill={INK} style={BB(54)}>-$3.22</text></g>
    {/* row 3: the bank's own fee you never saw */}
    <g opacity={r3}><rect x={-180} y={50} width={360} height={130} rx={18} fill={hl > 0 ? '#FFE2E0' : '#F4F0F8'} stroke={hl > 0 ? RED : 'none'} strokeWidth={6 * hl} />
      <g transform="translate(-120 115)"><path d="M-36 30 V-6 L0 -34 L36 -6 V30 Z" fill={BANK} stroke={INK} strokeWidth={4} /></g>
      <text x={160} y={132} textAnchor="end" fill={RED} style={BB(54)}>-$1.64</text></g>
    <Glow id={`${id}-hl`} x={0} y={115} r={260} c={RED} o={0.3 * hl} />
  </g>
)

// ---------------------------------------------------------------- coins, coin stack, a dollar bill, a taco, a jar
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={40} fill={GOLD} stroke={INK} strokeWidth={5} /><circle r={27} fill="none" stroke={GOLD2} strokeWidth={4} /><text y={14} textAnchor="middle" fill="#8A5A1A" style={BB(40)}>$</text></g>
)
export const Stack: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k} transform={`translate(0 ${-k * 11})`}><ellipse cx={0} cy={4} rx={40} ry={14} fill={GOLD2} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={0} rx={40} ry={14} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}</g>
)
// # a $20 bill; cut = share (0..1) sliced away from its right end, drawn as a gap
export const Twenty: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; cut?: number }> = ({ x, y, s = 1, r = 0, o = 1, cut = 0 }) => {
  const w = 480 * (1 - cut)
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-240} y={-110} width={w} height={220} rx={14} fill="#9ED89A" stroke={INK} strokeWidth={7} />
    <rect x={-220} y={-90} width={Math.max(0, w - 40)} height={180} rx={8} fill="none" stroke="#4A9A4E" strokeWidth={5} />
    <text x={-240 + w / 2} y={36} textAnchor="middle" fill="#2E6A32" style={BB(110)}>$20</text>
    {cut > 0 && <g><rect x={-240 + w + 30} y={-110} width={480 * cut} height={220} rx={14} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="18 14" /></g>}
  </g>
}
export const Taco: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-70 20 A70 70 0 0 1 70 20 Z" fill="#FFC84A" stroke={INK} strokeWidth={5} /><path d="M-56 16 Q-30 -30 0 -36 Q30 -30 56 16" fill="none" stroke={GREEN} strokeWidth={10} /><path d="M-40 16 Q0 -14 40 16" fill="none" stroke={RED} strokeWidth={8} /></g>
)
export const Jar: React.FC<{ x: number; y: number; s?: number; fill: number; id: string }> = ({ x, y, s = 1, fill, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={`${id}-c`}><rect x={-170} y={-440} width={340} height={440} rx={50} /></clipPath></defs>
    <ellipse cx={0} cy={10} rx={200} ry={26} fill="#00000025" />
    <g clipPath={`url(#${id}-c)`}>{Array.from({ length: Math.round(28 * fill) }, (_, k) => <circle key={k} cx={-130 + (k % 5) * 65 + (Math.floor(k / 5) % 2) * 30} cy={-30 - Math.floor(k / 5) * 64} r={34} fill={GOLD} stroke={INK} strokeWidth={4} />)}</g>
    <rect x={-170} y={-440} width={340} height={440} rx={50} fill="#DFF4FF" opacity={0.25} stroke={INK} strokeWidth={7} />
    <rect x={-130} y={-490} width={260} height={56} rx={14} fill={ORANGE} stroke={INK} strokeWidth={6} />
  </g>
)
