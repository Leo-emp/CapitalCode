// ============================================================
// CASINO-CHIPS STORY SHORT — props drawn fresh for this video (2026-12-05).
// Art direction "emerald & brass night": inside = wine-red carpet with a gold diamond weave, emerald felt, polished brass,
// warm amber chandeliers, slot rows glowing candy colours; outside = deep teal-indigo night with magenta + gold neon;
// "real life" (the café) = soft daylight cream + mint. Everything outlined (toy-diorama cartoon), lit with soft glows.
// Casino, shop and cab names are fictional (no real logos). Chips are red $5 chips with white edge inserts.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'

export const SW = 1080, SH = 1920
export const INK = '#26161E'
export const GOLD = ['#FFE29A', '#F2C14E', '#B8862A'] as const      // # highlight, base, shadow brass
export const FELT = ['#2FA06E', '#1F8058', '#145C3E'] as const      // # emerald table felt
export const WINE = ['#9A2E44', '#7A2036', '#561426'] as const      // # carpet / wall wine red
export const NEON = { pink: '#FF4FA8', gold: '#FFC94A', teal: '#33E6D2', violet: '#A77BFF' }
export const CHIP = { red: '#E8423A', redD: '#B82A24', white: '#FFF6EA' }
export const CASH = ['#CFE8C0', '#A8D49A', '#6E9E62'] as const      // # bill paper light, base, ink-green
export const RED = '#F0453A', TEAL = '#14B8A6'
export const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })

export const Grad: React.FC<{ id: string; top: string; bottom: string; mid?: string; x?: number; y?: number; w?: number; h?: number }> = ({ id, top, bottom, mid, x = 0, y = 0, w = SW, h = SH }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} />{mid && <stop offset="55%" stopColor={mid} />}<stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-g)`} /></g>
)
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; c: string; o?: number }> = ({ id, x, y, r, c, o = 0.5 }) => (
  <g><defs><radialGradient id={`${id}-r`}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-r)`} /></g>
)

// ------------------------------------------------------------ casino interior
// # back wall: wine panels with gold mouldings, brass sconces with warm glow, a dark ceiling band
export const CasinoWall: React.FC<{ id: string; h?: number; tone?: number }> = ({ id, h = 1180, tone = 1 }) => (
  <g>
    <Grad id={id} top="#2A1220" mid={WINE[2]} bottom={WINE[1]} h={h} />
    <rect x={0} y={0} width={SW} height={150} fill="#1E0C16" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={150} width={4} height={h - 150} fill="#3A1424" opacity={0.6} />)}
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={30 + k * 265} y={260} width={225} height={h - 420} rx={14} fill="none" stroke={GOLD[2]} strokeWidth={6} opacity={0.75} />
      <rect x={46 + k * 265} y={276} width={193} height={h - 452} rx={10} fill="#000000" opacity={0.08} /></g>)}
    <rect x={0} y={150} width={SW} height={16} fill={GOLD[1]} stroke={INK} strokeWidth={3} />
    <rect x={0} y={h - 26} width={SW} height={26} fill={GOLD[2]} stroke={INK} strokeWidth={3} />
    {[142, 407, 672, 937].map((x, k) => <g key={k}><Glow id={`${id}-sc${k}`} x={x} y={420} r={150} c="#FFC870" o={0.5 * tone} />
      <path d={`M${x - 26} 440 h52 l-10 40 h-32 Z`} fill={GOLD[1]} stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={428} rx={22} ry={30} fill="#FFF2C8" stroke={INK} strokeWidth={3} /></g>)}
  </g>
)
// # chandelier: brass ring + crystal drops + warm glow
export const Chandelier: React.FC<{ id: string; x: number; y: number; s?: number }> = ({ id, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={`${id}-cg`} x={0} y={60} r={260} c="#FFD27A" o={0.45} />
    <path d="M0 -200 V-10" stroke={GOLD[2]} strokeWidth={6} />
    <ellipse cx={0} cy={0} rx={150} ry={34} fill={GOLD[1]} stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-6} rx={120} ry={20} fill={GOLD[0]} opacity={0.6} />
    {Array.from({ length: 9 }, (_, k) => { const a = -140 + k * 35; return <g key={k}><path d={`M${a} 24 v${40 + (k % 3) * 22}`} stroke="#FFF6E0" strokeWidth={3} />
      <path d={`M${a} ${70 + (k % 3) * 22} l-9 16 l9 18 l9 -18 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={2} opacity={0.95} /></g> })}
    {[-110, -40, 40, 110].map((a, k) => <g key={k}><rect x={a - 8} y={-46} width={16} height={34} fill="#FFF6E0" stroke={INK} strokeWidth={2} /><ellipse cx={a} cy={-56} rx={9} ry={13} fill="#FFE07A" /></g>)}
  </g>
)
// # carpet floor from a wall line down to the bottom, with a gold diamond weave that shrinks toward the wall (depth)
export const Carpet: React.FC<{ y: number; h?: number }> = ({ y, h = SH - y }) => {
  const rows = 9
  return <g>
    <rect x={0} y={y} width={SW} height={h} fill={WINE[1]} />
    {Array.from({ length: rows }, (_, r) => { const t = r / rows, yy = y + h * t * t, rh = h * ((r + 1) * (r + 1) - r * r) / (rows * rows), n = 6 + (rows - r), w = SW / n
      return <g key={r}>{Array.from({ length: n + 1 }, (_, k) => <path key={k} d={`M${k * w - w / 2 + (r % 2) * w / 2} ${yy + rh / 2} l${w / 2} ${-rh / 2} l${w / 2} ${rh / 2} l${-w / 2} ${rh / 2} Z`}
        fill="none" stroke={GOLD[2]} strokeWidth={1.5 + t * 3} opacity={0.55} />)}
        {Array.from({ length: n + 1 }, (_, k) => <circle key={`d${k}`} cx={k * w + (r % 2) * w / 2} cy={yy + rh / 2} r={2 + t * 6} fill={GOLD[1]} opacity={0.7} />)}</g> })}
    <rect x={0} y={y} width={SW} height={30} fill="#000000" opacity={0.22} />
  </g>
}
// # one slot machine (front): cabinet, glowing reels with a cherry / 7 / bell, a lit topper, a lever
export const Slot: React.FC<{ x: number; y: number; s?: number; c?: string; seed?: number }> = ({ x, y, s = 1, c = NEON.violet, seed = 0 }) => {
  const sym = (k: number, cx: number, cy: number) => { const t = (k + seed) % 3
    return t === 0 ? <g key={k}><circle cx={cx - 8} cy={cy + 6} r={11} fill={RED} stroke={INK} strokeWidth={2} /><circle cx={cx + 9} cy={cy + 8} r={11} fill={RED} stroke={INK} strokeWidth={2} /><path d={`M${cx - 8} ${cy - 4} Q${cx} ${cy - 22} ${cx + 12} ${cy - 18} M${cx + 9} ${cy - 2} L${cx + 6} ${cy - 18}`} stroke="#2E8A3A" strokeWidth={3} fill="none" /></g>
      : t === 1 ? <text key={k} x={cx} y={cy + 16} textAnchor="middle" fill={RED} stroke={INK} strokeWidth={1.5} style={BB(46)}>7</text>
      : <g key={k}><path d={`M${cx - 14} ${cy + 12} Q${cx - 14} ${cy - 16} ${cx} ${cy - 16} Q${cx + 14} ${cy - 16} ${cx + 14} ${cy + 12} Z`} fill={GOLD[1]} stroke={INK} strokeWidth={2} /><circle cx={cx} cy={cy + 15} r={4} fill={GOLD[2]} /></g> }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-330} width={160} height={330} rx={16} fill="#2A2234" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-330} width={160} height={70} rx={16} fill={c} stroke={INK} strokeWidth={4} /><rect x={-60} y={-318} width={120} height={14} rx={7} fill="#FFFFFF" opacity={0.35} />
    <rect x={-62} y={-240} width={124} height={86} rx={8} fill="#FFF8EA" stroke={INK} strokeWidth={4} />
    {[-40, 0, 40].map((cx, k) => sym(k, cx, -198))}
    <path d="M-62 -196 h124" stroke={RED} strokeWidth={2} opacity={0.5} />
    <rect x={-56} y={-130} width={112} height={40} rx={6} fill="#141018" /><circle cx={-30} cy={-110} r={10} fill={NEON.gold} /><circle cx={0} cy={-110} r={10} fill={NEON.teal} /><circle cx={30} cy={-110} r={10} fill={NEON.pink} />
    <rect x={-70} y={-70} width={140} height={60} rx={8} fill="#3A3046" stroke={INK} strokeWidth={3} />
    <path d="M80 -220 h22 v-50" stroke="#C8C8D8" strokeWidth={7} fill="none" /><circle cx={102} cy={-276} r={14} fill={RED} stroke={INK} strokeWidth={3} />
  </g>
}
export const SlotRow: React.FC<{ y: number; s?: number; x0?: number; n?: number; gap?: number }> = ({ y, s = 0.8, x0 = 90, n = 6, gap = 180 }) => (
  <g>{Array.from({ length: n }, (_, k) => <Slot key={k} x={x0 + k * gap} y={y} s={s} c={[NEON.violet, NEON.pink, NEON.teal, NEON.gold][k % 4]} seed={k} />)}</g>
)
// # tiny far-away tables and gamblers for depth (silhouettes in warm light)
export const FarFloor: React.FC<{ y: number; n?: number; s?: number }> = ({ y, n = 5, s = 1 }) => (
  <g opacity={0.85}>{Array.from({ length: n }, (_, k) => { const x = 110 + k * (860 / Math.max(1, n - 1))
    return <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={90} ry={22} fill={FELT[2]} stroke={INK} strokeWidth={3} /><rect x={-8} y={0} width={16} height={46} fill="#2A1A20" />
      {[-60, 0, 60].map((dx, j) => <g key={j}><circle cx={dx} cy={-52} r={13} fill={['#3A2A4A', '#4A3A2A', '#2A3A4A'][(k + j) % 3]} /><path d={`M${dx - 18} -20 Q${dx} -44 ${dx + 18} -20 Z`} fill={['#5A3A6A', '#7A4A3A', '#3A5A7A'][(k + j) % 3]} /></g>)}
    </g> })}</g>
)

// ------------------------------------------------------------ chips + cash
// # one chip seen from above (flat): red disc, white edge inserts, inner ring, value
export const Chip: React.FC<{ x: number; y: number; r?: number; v?: string; rot?: number; c?: string; o?: number; tilt?: number }> = ({ x, y, r = 60, v = '5', rot = 0, c = CHIP.red, o = 1, tilt = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(1 ${tilt}) rotate(${rot})`} opacity={o}>
    <circle r={r} fill={c} stroke={INK} strokeWidth={Math.max(2, r * 0.07)} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-r * 0.14} y={-r * 0.98} width={r * 0.28} height={r * 0.26} rx={r * 0.04} fill={CHIP.white} transform={`rotate(${k * 60})`} />)}
    <circle r={r * 0.62} fill="none" stroke={CHIP.white} strokeWidth={r * 0.06} strokeDasharray={`${r * 0.18} ${r * 0.12}`} />
    <circle r={r * 0.5} fill={CHIP.white} stroke={INK} strokeWidth={Math.max(1.5, r * 0.035)} />
    <text y={r * 0.2} textAnchor="middle" fill={c} style={BB(r * 0.62)}>{v === '' ? '' : `$${v}`}</text>
    <ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.3} ry={r * 0.12} fill="#FFFFFF" opacity={0.25} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.45})`} />
  </g>
)
// # a stack of n chips seen from the side (3/4): each chip a short cylinder with white edge stripes
export const ChipStack: React.FC<{ x: number; y: number; n: number; w?: number; c?: string; o?: number }> = ({ x, y, n, w = 110, c = CHIP.red, o = 1 }) => {
  const th = w * 0.17, ry = w * 0.16
  return <g transform={`translate(${x} ${y})`} opacity={o}>
    {Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => { const yy = -k * th
      return <g key={k}>
        <path d={`M${-w / 2} ${yy} v${-th} a${w / 2} ${ry} 0 0 0 ${w} 0 v${th} a${w / 2} ${ry} 0 0 1 ${-w} 0 Z`} fill={k % 2 ? CHIP.redD : c} stroke={INK} strokeWidth={2.5} />
        {[-0.34, 0, 0.34].map((p, j) => <rect key={j} x={p * w - w * 0.05} y={yy - th + 2 + ry * 0.55 * (1 - Math.abs(p) * 1.6)} width={w * 0.1} height={th - 4} fill={CHIP.white} />)}
      </g> })}
    {n >= 1 && <g transform={`translate(0 ${-Math.round(n) * th})`}><ellipse rx={w / 2} ry={ry} fill={c} stroke={INK} strokeWidth={2.5} /><ellipse rx={w * 0.3} ry={ry * 0.6} fill={CHIP.white} stroke={INK} strokeWidth={1.5} />
      <ellipse rx={w * 0.4} ry={ry * 0.8} fill="none" stroke={CHIP.white} strokeWidth={2.5} strokeDasharray="7 6" /></g>}
  </g>
}
// # a bank note seen flat: green paper, border, portrait oval, big value in the corners
export const Bill: React.FC<{ x: number; y: number; v: string; s?: number; rot?: number; o?: number; w?: number }> = ({ x, y, v, s = 1, rot = 0, o = 1, w = 300 }) => {
  const h = w * 0.43
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={CASH[1]} stroke={INK} strokeWidth={4} />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={5} fill={CASH[0]} stroke={CASH[2]} strokeWidth={2.5} />
    <ellipse cx={0} cy={0} rx={h * 0.32} ry={h * 0.36} fill={CASH[1]} stroke={CASH[2]} strokeWidth={3} />
    <circle cx={0} cy={-h * 0.08} r={h * 0.11} fill={CASH[2]} opacity={0.7} /><path d={`M${-h * 0.2} ${h * 0.24} Q0 ${h * 0.02} ${h * 0.2} ${h * 0.24}`} fill={CASH[2]} opacity={0.7} />
    <text x={-w / 2 + 26} y={-h / 2 + 50} fill={CASH[2]} style={BB(h * 0.36)}>{v}</text>
    <text x={w / 2 - 26} y={h / 2 - 20} textAnchor="end" fill={CASH[2]} style={BB(h * 0.36)}>{v}</text>
    {[-1, 1].map((d) => <path key={d} d={`M${d * w * 0.22} ${-h * 0.2} q${d * 20} ${h * 0.2} 0 ${h * 0.4}`} stroke={CASH[2]} strokeWidth={2} fill="none" opacity={0.6} />)}
  </g>
}
// # an open brown wallet seen from the front; slot = bills sticking up (values)
export const Wallet: React.FC<{ x: number; y: number; s?: number; bills?: string[]; o?: number }> = ({ x, y, s = 1, bills = [], o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {bills.map((v, k) => <g key={k} transform={`translate(${-70 + k * 70} ${-80 - k * 6}) rotate(${-8 + k * 8})`}><Bill x={0} y={0} v={v} w={250} /></g>)}
    <path d="M-220 -40 H220 V120 Q220 150 190 150 H-190 Q-220 150 -220 120 Z" fill="#8A4E2A" stroke={INK} strokeWidth={6} />
    <path d="M-220 -40 H220 V20 H-220 Z" fill="#A8622E" stroke={INK} strokeWidth={5} />
    <path d="M-200 0 H200" stroke="#E8C08A" strokeWidth={3} strokeDasharray="10 8" />
    <rect x={120} y={40} width={80} height={60} rx={10} fill="#6A3A1E" stroke={INK} strokeWidth={4} /><circle cx={160} cy={70} r={10} fill={GOLD[1]} stroke={INK} strokeWidth={2} />
  </g>
)

// ------------------------------------------------------------ the cashier cage
// # the cage window: brass bars over a glowing window, marble counter, a sliding tray; drawer = open amount 0..1
export const Cage: React.FC<{ x?: number; y: number; drawer?: number; bars?: boolean; inside?: React.ReactNode }> = ({ x = 540, y, drawer = 0, bars = true, inside }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-500} y={-760} width={1000} height={760} fill="#3A1A26" stroke={INK} strokeWidth={6} />
    <rect x={-470} y={-730} width={940} height={90} rx={10} fill="#1E0C16" stroke={GOLD[2]} strokeWidth={4} />
    <text x={0} y={-665} textAnchor="middle" fill={GOLD[0]} style={BB(66, 14)}>CASHIER</text>
    <rect x={-420} y={-610} width={840} height={560} rx={12} fill="#FFE6B0" stroke={INK} strokeWidth={6} />
    <Glow id="cage-w" x={0} y={-330} r={420} c="#FFF4D6" o={0.6} />
    {/* # shelves of chip racks behind the glass */}
    {[-470, -330].map((sy, r) => <g key={r}><rect x={-400} y={sy} width={800} height={16} fill="#B8864A" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 10 }, (_, k) => <ChipStack key={k} x={-350 + k * 78} y={sy} n={3 + ((k + r) % 4)} w={54} c={[CHIP.red, '#2E7AD8', '#2FA06E', '#3A3440'][(k + r) % 4]} />)}</g>)}
    {/* # the cashier stands behind the bars (local coords: x 0 = window centre, y 0 = counter top) */}
    {inside}
    {bars && Array.from({ length: 13 }, (_, k) => <g key={k}><rect x={-410 + k * 68} y={-610} width={12} height={560} fill={GOLD[1]} stroke={INK} strokeWidth={2.5} /><circle cx={-404 + k * 68} cy={-610} r={11} fill={GOLD[0]} stroke={INK} strokeWidth={2.5} /></g>)}
    {bars && <rect x={-420} y={-330} width={840} height={14} fill={GOLD[1]} stroke={INK} strokeWidth={2.5} />}
    {/* # the counter opening, tray and marble counter */}
    <rect x={-170} y={-120} width={340} height={70} rx={8} fill="#2A1218" stroke={INK} strokeWidth={4} />
    <rect x={-500} y={-50} width={1000} height={70} fill="#EEE6DA" stroke={INK} strokeWidth={6} />
    {[[-380, -30], [-120, -20], [200, -34], [380, -24]].map(([mx, my], k) => <path key={k} d={`M${mx} ${my} q30 10 60 -2 t60 6`} stroke="#C8BCA8" strokeWidth={3} fill="none" />)}
    <rect x={-500} y={20} width={1000} height={260} fill="#5A2232" stroke={INK} strokeWidth={6} />
    {/* # the cash drawer slides out of the counter front */}
    <g transform={`translate(0 ${lerp(0, 120, clamp01(drawer))})`}>
      <rect x={-220} y={60} width={440} height={110} rx={8} fill="#7A3446" stroke={INK} strokeWidth={5} /><rect x={-40} y={100} width={80} height={16} rx={8} fill={GOLD[1]} stroke={INK} strokeWidth={3} />
    </g>
  </g>
)

// ------------------------------------------------------------ blackjack table
// # front-on view of a blackjack table: felt half-moon, gold rim, betting circles, chip rack + card shoe on the dealer side
export const BJTable: React.FC<{ y: number; x?: number; s?: number; spots?: number[] }> = ({ y, x = 540, s = 1, spots = [-300, 0, 300] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-560 0 Q0 -150 560 0 L520 420 H-520 Z" fill="#3A1A20" />
    <path d="M-560 0 Q0 -120 560 0 L560 60 Q0 -60 -560 60 Z" fill={GOLD[1]} stroke={INK} strokeWidth={4} />
    <path d="M-560 60 Q0 -60 560 60 L540 400 H-540 Z" fill={FELT[1]} stroke={INK} strokeWidth={5} />
    <path d="M-500 120 Q0 10 500 120" stroke={GOLD[0]} strokeWidth={3} fill="none" opacity={0.7} />
    <text x={0} y={150} textAnchor="middle" fill={GOLD[0]} opacity={0.55} style={BB(40, 8)}>BLACKJACK PAYS 3 TO 2</text>
    {spots.map((sx, k) => <ellipse key={k} cx={sx} cy={300} rx={88} ry={38} fill="none" stroke="#E8F6EA" strokeWidth={4} opacity={0.7} />)}
    <path d="M-540 400 H540 L560 440 H-560 Z" fill="#5A2A1E" stroke={INK} strokeWidth={4} />
    <rect x={-560} y={436} width={1120} height={40} fill="#3E1C14" stroke={INK} strokeWidth={4} />
  </g>
)
// # the dealer's chip tray (top of the table edge): rows of coloured stacks
export const ChipTray: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-40} width={460} height={60} rx={10} fill="#2A1A14" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, k) => <ChipStack key={k} x={-195 + k * 56} y={10} n={4 + (k % 3)} w={46} c={[CHIP.red, CHIP.red, '#2FA06E', '#2E7AD8', '#3A3440', CHIP.red, '#2FA06E', '#E8A23A'][k]} />)}
  </g>
)
// # a playing card (face = 'A♠' style text, or back)
export const Card: React.FC<{ x: number; y: number; face?: string; red?: boolean; rot?: number; s?: number; o?: number }> = ({ x, y, face, red, rot = 0, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-70} width={100} height={140} rx={10} fill={face ? '#FFFFFF' : '#B8324A'} stroke={INK} strokeWidth={4} />
    {face ? <g><text x={-36} y={-36} fill={red ? RED : INK} style={BB(38)}>{face}</text><text x={0} y={22} textAnchor="middle" fill={red ? RED : INK} style={BB(70)}>{red ? '♥' : '♠'}</text></g>
      : <g><rect x={-38} y={-58} width={76} height={116} rx={6} fill="none" stroke="#FFD8A0" strokeWidth={3} /><path d="M-30 -50 L30 50 M30 -50 L-30 50" stroke="#FFD8A0" strokeWidth={2} opacity={0.6} /></g>}
  </g>
)

// ------------------------------------------------------------ outside / night
// # night sky over the city: indigo-teal gradient, stars, far tower silhouettes with lit windows
export const NightCity: React.FC<{ id: string; h?: number }> = ({ id, h = 1000 }) => (
  <g><Grad id={id} top="#141634" mid="#22305A" bottom="#3E3A6E" h={h} />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(k * 211) % 1080} cy={(k * 97) % (h * 0.5)} r={1.5 + (k % 3)} fill="#FFFFFF" opacity={0.6} />)}
    {Array.from({ length: 14 }, (_, k) => { const bh = 220 + ((k * 71) % 300), bx = k * 80 - 20
      return <g key={k}><rect x={bx} y={h - bh} width={72} height={bh} fill={k % 2 ? '#22264A' : '#2A2E56'} />
        {Array.from({ length: Math.floor(bh / 50) }, (_, r) => [0, 1].map((cI) => ((k + r + cI) % 3 ? <rect key={`${r}${cI}`} x={bx + 12 + cI * 28} y={h - bh + 18 + r * 50} width={16} height={22} fill={(k + r) % 4 ? '#FFD88A' : '#9AE8FF'} opacity={0.6} /> : null)))}</g> })}
  </g>
)
// # the casino front: big marquee with chaser bulbs, the "LUCKY STAR" neon sign, gold doors, red carpet, palms, fountain
export const Facade: React.FC<{ id: string; f?: number; doors?: number }> = ({ id, f = 0, doors = 0 }) => (
  <g>
    <rect x={40} y={560} width={1000} height={900} fill="#3A2A52" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, k) => <rect key={`${r}${k}`} x={80 + k * 106} y={600 + r * 70} width={70} height={44} rx={4} fill={(r + k) % 3 ? '#FFD88A' : '#7A5A9A'} opacity={0.75} />))}
    <Glow id={`${id}-sg`} x={540} y={760} r={460} c={NEON.pink} o={0.35} />
    {/* # star sign */}
    <g transform="translate(540 700)">
      <path d="M0 -150 L42 -48 L150 -46 L64 20 L96 128 L0 64 L-96 128 L-64 20 L-150 -46 L-42 -48 Z" fill="#2A1A3A" stroke={NEON.gold} strokeWidth={12} strokeLinejoin="round" />
      <path d="M0 -150 L42 -48 L150 -46 L64 20 L96 128 L0 64 L-96 128 L-64 20 L-150 -46 L-42 -48 Z" fill="none" stroke="#FFF4C8" strokeWidth={4} strokeLinejoin="round" />
    </g>
    <rect x={150} y={870} width={780} height={150} rx={20} fill="#1E1028" stroke={INK} strokeWidth={6} />
    <text x={540} y={978} textAnchor="middle" fill={NEON.pink} stroke="#FFD6EC" strokeWidth={2} style={BB(118, 16)}>LUCKY STAR</text>
    {/* # marquee canopy with chasing bulbs */}
    <path d="M60 1080 H1020 L980 1170 H100 Z" fill={WINE[1]} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={84 + k * 39.5} cy={1094} r={10} fill={(k + Math.floor(f / 5)) % 3 ? '#FFF2B0' : '#FFB040'} stroke={INK} strokeWidth={2} />)}
    {Array.from({ length: 22 }, (_, k) => <circle key={`b${k}`} cx={120 + k * 40} cy={1156} r={8} fill={(k + Math.floor(f / 5) + 1) % 3 ? '#FFF2B0' : '#FFB040'} stroke={INK} strokeWidth={2} />)}
    {/* # gold revolving doors with warm light */}
    <rect x={300} y={1170} width={480} height={290} fill="#FFD27A" stroke={INK} strokeWidth={6} />
    <Glow id={`${id}-dg`} x={540} y={1320} r={300} c="#FFE2A0" o={0.55} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={300 + k * 120 + (k < 2 ? -1 : 1) * doors * 40} y={1170} width={120} height={290} fill="#FFF0C8" opacity={0.25} stroke={GOLD[2]} strokeWidth={6} />)}
    {/* # columns */}
    {[230, 850].map((cx) => <g key={cx}><rect x={cx - 28} y={1170} width={56} height={290} fill={GOLD[1]} stroke={INK} strokeWidth={4} /><rect x={cx - 18} y={1170} width={12} height={290} fill={GOLD[0]} opacity={0.6} /></g>)}
  </g>
)
// # a palm tree (still) for the casino forecourt
export const Palm: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M-12 0 Q-30 -260 10 -520 L30 -520 Q4 -260 12 0 Z" fill="#7A5A3A" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d="M20 -520 l-4 -10" stroke="#5A3E22" strokeWidth={3} transform={`translate(0 ${k * 52})`} />)}
    {[-150, -100, -40, 20, 80, 140].map((a, k) => <path key={k} d={`M20 -520 Q${20 + Math.cos(a * Math.PI / 180) * 120} ${-520 + Math.sin(a * Math.PI / 180) * 120 - 50} ${20 + Math.cos(a * Math.PI / 180) * 230} ${-520 + Math.sin(a * Math.PI / 180) * 230 + 60}`}
      stroke="#2E8A5A" strokeWidth={30} fill="none" strokeLinecap="round" />)}
  </g>
)
// # a kerbside pavement + dark road (still reflections)
export const Kerb: React.FC<{ y: number; road?: number; glow?: string }> = ({ y, road = 160, glow = NEON.pink }) => (
  <g>
    <rect x={0} y={y} width={SW} height={road} fill="#4A4660" /><rect x={0} y={y + road - 16} width={SW} height={16} fill="#7A7690" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 124} y={y} width={3} height={road - 16} fill="#3A364E" />)}
    <rect x={0} y={y + road} width={SW} height={SH - y - road} fill="#2A2638" />
    {[[240, glow], [560, NEON.gold], [860, NEON.teal]].map(([x, c], k) => <rect key={k} x={(x as number) - 8} y={y + road + 20} width={16} height={SH - y - road} fill={c as string} opacity={0.16} />)}
    {[0, 1, 2, 3, 4].map((k) => <rect key={`l${k}`} x={k * 240 + 40} y={y + road + (SH - y - road) * 0.5} width={130} height={14} rx={7} fill="#E8E2F0" opacity={0.6} />)}
  </g>
)
// # the 24-hour corner shop across the street: lit window of goods, striped awning, door, "24H" sign
export const CornerShop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-640} width={720} height={640} fill="#3E6A6A" stroke={INK} strokeWidth={6} />
    <rect x={-320} y={-610} width={640} height={110} rx={12} fill="#14262A" stroke={INK} strokeWidth={4} />
    <text x={0} y={-532} textAnchor="middle" fill={NEON.teal} style={BB(78, 10)}>24H MARKET</text>
    <path d="M-370 -480 H370 L340 -400 H-340 Z" fill="#F4EBDD" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => k % 2 ? null : <path key={k} d={`M${-370 + k * 92.5} -480 h92.5 l-4 80 h-92 Z`} fill={RED} />)}
    <rect x={-330} y={-390} width={420} height={330} fill="#FFF0C8" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={-320} y={-300 + r * 100} width={400} height={10} fill="#B8864A" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-310 + k * 48} y={-350 + r * 100} width={34} height={50} rx={5} fill={['#E8735A', '#5AB0E8', '#F2C24A', '#7ED39A', '#C89AE8'][(k + r) % 5]} stroke={INK} strokeWidth={2.5} />)}</g>)}
    <rect x={130} y={-390} width={190} height={390} fill="#2A3A3E" stroke={INK} strokeWidth={5} /><rect x={145} y={-375} width={160} height={250} fill="#FFF0C8" opacity={0.85} /><circle cx={290} cy={-180} r={9} fill={GOLD[1]} />
  </g>
)

// ------------------------------------------------------------ real life (daytime café)
// # a sunny café counter: mint wall, menu boards with drawn items, pastry case, register on the counter
export const Cafe: React.FC<{ id: string; counterY?: number }> = ({ id, counterY = 1260 }) => (
  <g>
    <Grad id={id} top="#E8F6EE" bottom="#CDEBDD" h={counterY} />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 112} y={0} width={56} height={counterY} fill="#FFFFFF" opacity={0.16} />)}
    <rect x={90} y={200} width={900} height={300} rx={18} fill="#2E3A36" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${240 + k * 300} 330)`}>
      {k === 0 && <g><path d="M-50 -30 h100 l-12 90 h-76 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M50 -10 q34 0 30 30 q-4 24 -34 20" stroke="#FFFFFF" strokeWidth={8} fill="none" /><path d="M-20 -50 q10 -16 0 -30 M10 -50 q10 -16 0 -30" stroke="#FFFFFF" strokeWidth={4} fill="none" /></g>}
      {k === 1 && <g><path d="M-70 40 Q-60 -40 0 -46 Q60 -40 70 40 Z" fill="#E8B060" stroke={INK} strokeWidth={4} /><path d="M-40 0 q40 -24 80 0" stroke="#B8803A" strokeWidth={5} fill="none" /></g>}
      {k === 2 && <g><rect x={-46} y={-40} width={92} height={96} rx={10} fill="#F2E0C8" stroke={INK} strokeWidth={4} /><rect x={-46} y={-40} width={92} height={30} rx={10} fill="#E8735A" stroke={INK} strokeWidth={4} /></g>}
      <rect x={-60} y={84} width={120} height={14} rx={7} fill="#FFFFFF" opacity={0.5} /></g>)}
    {[[160, 640], [920, 640]].map(([px, py], k) => <g key={k}><rect x={px - 50} y={py} width={100} height={110} fill="#E8A87A" stroke={INK} strokeWidth={4} /><circle cx={px} cy={py - 40} r={70} fill="#5AB07A" stroke={INK} strokeWidth={4} /><circle cx={px - 30} cy={py - 66} r={18} fill="#FFFFFF" opacity={0.2} /></g>)}
    <rect x={0} y={counterY} width={SW} height={50} fill="#C8925A" stroke={INK} strokeWidth={6} />
    <rect x={0} y={counterY + 50} width={SW} height={SH - counterY - 50} fill="#E8D8C0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 160} y={counterY + 50} width={4} height={SH} fill="#D4C0A4" />)}
    {/* # pastry case on the counter */}
    <g transform={`translate(260 ${counterY})`}><rect x={-170} y={-150} width={340} height={150} rx={10} fill="#EAF8FF" stroke={INK} strokeWidth={5} opacity={0.9} />
      {[-110, -40, 30, 100].map((dx, k) => <ellipse key={k} cx={dx} cy={-40} rx={30} ry={20} fill={['#E8B060', '#C8703A', '#F2D07A', '#E8735A'][k]} stroke={INK} strokeWidth={3} />)}</g>
    {/* # register */}
    <g transform={`translate(800 ${counterY})`}><rect x={-110} y={-120} width={220} height={120} rx={12} fill="#3A4A56" stroke={INK} strokeWidth={5} /><rect x={-80} y={-200} width={160} height={90} rx={10} fill="#2A3640" stroke={INK} strokeWidth={5} />
      <rect x={-64} y={-186} width={128} height={60} rx={6} fill="#9AF0D0" /><text x={0} y={-140} textAnchor="middle" fill="#145C3E" style={BB(46)}>$12.00</text>
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-80 + (k % 3) * 56} y={-96 + Math.floor(k / 3) * 40} width={44} height={28} rx={6} fill="#E8F0F4" stroke={INK} strokeWidth={2} />)}</g>
  </g>
)
// # the pain meter: a semicircle gauge green→yellow→red with a needle (v 0..1)
export const Gauge: React.FC<{ x: number; y: number; s?: number; v: number; label?: string }> = ({ x, y, s = 1, v, label }) => {
  const a = Math.PI * (1 - clamp01(v)), seg = (a0: number, a1: number, c: string, k: number) => {
    const r0 = 150, r1 = 210, p = (r: number, t: number) => `${Math.cos(t) * r} ${-Math.sin(t) * r}`
    return <path key={k} d={`M${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`} fill={c} stroke={INK} strokeWidth={4} />
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-250 0 A250 250 0 0 1 250 0 Z" fill="#FFF8EC" stroke={INK} strokeWidth={6} />
    {seg(Math.PI, Math.PI * 0.66, '#5AC87A', 0)}{seg(Math.PI * 0.66, Math.PI * 0.33, '#F2C24A', 1)}{seg(Math.PI * 0.33, 0, RED, 2)}
    <path d={`M0 0 L${Math.cos(a) * 190} ${-Math.sin(a) * 190}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <circle r={26} fill={INK} /><circle r={10} fill={GOLD[1]} />
    {label && <text y={70} textAnchor="middle" fill={INK} style={BB(56, 4)}>{label}</text>}
  </g>
}
// # a board-game board with a path of coloured squares (for "game pieces")
export const GameBoard: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-440 -40 L440 -40 L520 300 L-520 300 Z" fill="#F4E6C8" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => { const t = k / 8, xx = lerp(-380, 380, t)
      return <path key={k} d={`M${xx - 40} 20 h80 l8 60 h-96 Z`} fill={['#E8735A', '#5AB0E8', '#F2C24A', '#7ED39A'][k % 4]} stroke={INK} strokeWidth={3} /> })}
    {Array.from({ length: 9 }, (_, k) => { const t = k / 8, xx = lerp(-440, 440, t)
      return <path key={`b${k}`} d={`M${xx - 46} 170 h92 l10 70 h-112 Z`} fill={['#7ED39A', '#F2C24A', '#5AB0E8', '#E8735A'][k % 4]} stroke={INK} strokeWidth={3} /> })}
    <g transform="translate(330 120)"><rect x={-40} y={-40} width={80} height={80} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform="rotate(14)" />
      {[[-16, -16], [16, 16], [0, 0]].map(([dx, dy], k) => <circle key={k} cx={dx} cy={dy} r={8} fill={INK} transform="rotate(14)" />)}</g>
  </g>
)
// # a board-game pawn (tall)
export const Pawn: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = CHIP.red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={56} ry={18} fill="#000000" opacity={0.2} />
    <path d="M-50 0 Q-50 -30 -24 -40 Q-36 -110 0 -120 Q36 -110 24 -40 Q50 -30 50 0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-150} r={40} fill={c} stroke={INK} strokeWidth={5} /><circle cx={-12} cy={-162} r={12} fill="#FFFFFF" opacity={0.35} />
  </g>
)
// # a cross for "not …" moments (rule r68): two thick red bars with an ink outline
export const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[45, -45].map((r) => <rect key={r} x={-120} y={-20} width={240} height={40} rx={20} fill={RED} stroke={INK} strokeWidth={5} transform={`rotate(${r})`} />)}
  </g>
)

// ------------------------------------------------------------ lab / data / surveillance
// # a research lab backdrop: pale lilac wall, clipboard board, shelves of binders, two side-by-side test tables
export const Lab: React.FC<{ id: string; floor?: number }> = ({ id, floor = 1300 }) => (
  <g>
    <Grad id={id} top="#EEE8FA" bottom="#DCD2F2" h={floor} />
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#B8B0CC" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={floor + 20 + k * k * 9} width={SW} height={3} fill="#A098B8" />)}
    <rect x={120} y={190} width={840} height={30} fill="#9A8AC0" />
    {[0, 1].map((r) => <g key={r}><rect x={140} y={300 + r * 150} width={800} height={14} fill="#8A7AB0" />
      {Array.from({ length: 16 }, (_, k) => <rect key={k} x={150 + k * 49} y={210 + r * 150} width={40} height={90} rx={4} fill={['#E8735A', '#5AB0E8', '#F2C24A', '#7ED39A', '#C89AE8'][(k + r) % 5]} stroke={INK} strokeWidth={2.5} />)}</g>)}
    {/* # ceiling lights */}
    {[200, 540, 880].map((lx, k) => <g key={`cl${k}`}><rect x={lx - 90} y={120} width={180} height={22} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><path d={`M${lx - 90} 142 L${lx - 200} 520 H${lx + 200} L${lx + 90} 142 Z`} fill="#FFFFFF" opacity={0.12} /></g>)}
    {/* # whiteboard with a hand-drawn gauge sketch and a bill-and-chip doodle */}
    <rect x={80} y={560} width={360} height={260} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d="M140 760 A100 100 0 0 1 340 760" fill="none" stroke={RED} strokeWidth={8} /><path d="M240 760 L300 690" stroke={INK} strokeWidth={6} />
    <circle cx={380} cy={620} r={26} fill="none" stroke={TEAL} strokeWidth={6} /><rect x={110} y={600} width={70} height={34} rx={4} fill="none" stroke="#2E7A3A" strokeWidth={5} />
    {/* # the one-way mirror on the right, an observer's silhouette behind it */}
    <rect x={640} y={540} width={360} height={300} rx={6} fill="#3A4A6A" stroke={INK} strokeWidth={6} />
    <rect x={656} y={556} width={328} height={268} fill="#5A6A8A" /><path d="M680 560 l120 260 M780 560 l120 260" stroke="#FFFFFF" strokeWidth={14} opacity={0.12} />
    <circle cx={900} cy={700} r={36} fill="#2A3450" /><path d="M850 824 Q900 740 950 824 Z" fill="#2A3450" />
    {/* # desks with laptops along the back */}
    {[160, 920].map((dx, k) => <g key={`dk${k}`} transform={`translate(${dx} ${floor - 10})`}><rect x={-140} y={-110} width={280} height={24} rx={6} fill="#C8B8E8" stroke={INK} strokeWidth={4} />
      <rect x={-130} y={-86} width={16} height={96} fill="#8A7AB0" /><rect x={114} y={-86} width={16} height={96} fill="#8A7AB0" />
      <path d="M-60 -110 L-50 -200 H60 L70 -110 Z" fill="#3A3A4A" stroke={INK} strokeWidth={4} /><rect x={-44} y={-192} width={98} height={72} fill="#9AE8D0" />
      <rect x={70} y={-150} width={40} height={40} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>)}
  </g>
)
// # a monitor on a stand with a picture chart of bet sizes (bars of chip stacks); hi = highlighted bar index
export const BetMonitor: React.FC<{ x: number; y: number; s?: number; grow?: number; hi?: number; face?: boolean }> = ({ x, y, s = 1, grow = 1, hi = -1, face = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-420} width={600} height={400} rx={18} fill="#1E2230" stroke={INK} strokeWidth={6} />
    <rect x={-276} y={-396} width={552} height={352} rx={8} fill="#0E1A22" />
    <path d="M-250 -80 H250" stroke="#2E5A5A" strokeWidth={3} />
    {[3, 5, 2, 6, 4].map((n, k) => <g key={k} opacity={hi < 0 || hi === k ? 1 : 0.45}><ChipStack x={-200 + k * 100} y={-84} n={Math.round(n * clamp01(grow * 1.4 - k * 0.1))} w={64} />
      {hi === k && <rect x={-240 + k * 100} y={-370} width={80} height={300} rx={10} fill="none" stroke={NEON.teal} strokeWidth={5} />}</g>)}
    {face && <g transform="translate(-220 -330)"><circle r={34} fill="#1E2F55" stroke={NEON.teal} strokeWidth={4} /><path d="M-26 -10 Q0 -50 30 -14" stroke="#3E6FD0" strokeWidth={14} fill="none" /><rect x={-22} y={-6} width={18} height={12} rx={4} fill="none" stroke="#7FD0FF" strokeWidth={3} /><rect x={4} y={-6} width={18} height={12} rx={4} fill="none" stroke="#7FD0FF" strokeWidth={3} /></g>}
    <rect x={-30} y={-20} width={60} height={70} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><rect x={-120} y={44} width={240} height={24} rx={10} fill="#2A2E3A" stroke={INK} strokeWidth={4} />
  </g>
)
// # tiny radio pulse rings (the chip's tag talking to the table antenna), p 0..1 phase
export const Pulse: React.FC<{ x: number; y: number; p: number; c?: string; s?: number }> = ({ x, y, p, c = NEON.teal, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 0.33, 0.66].map((d, k) => { const t = (p + d) % 1
    return <circle key={k} r={20 + t * 90} fill="none" stroke={c} strokeWidth={6 * (1 - t)} opacity={1 - t} /> })}</g>
)
// # Las Vegas at night (generic): a long boulevard of glowing resort towers, a bronze curved tower in the middle, palms, light trails
export const VegasNight: React.FC<{ id: string; h?: number }> = ({ id, h = 1500 }) => (
  <g>
    <Grad id={id} top="#0E1030" mid="#2A1E50" bottom="#6A2E6A" h={h} />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 173) % 1080} cy={(k * 61) % 500} r={1.5 + (k % 3)} fill="#FFFFFF" opacity={0.55} />)}
    <Glow id={`${id}-hz`} x={540} y={h - 200} r={700} c={NEON.pink} o={0.25} />
    {/* # searchlights + a far row of resort towers across the whole width */}
    {[[200, -20], [880, 20]].map(([bx, a], k) => <path key={`sl${k}`} d={`M${bx} ${h - 300} L${bx + a * 12 - 90} 0 L${bx + a * 12 + 90} 0 Z`} fill="#FFFFFF" opacity={0.07} />)}
    {Array.from({ length: 12 }, (_, k) => { const th = 300 + ((k * 89) % 420), x = k * 92 + 10
      return <g key={`far${k}`}><rect x={x} y={h - th} width={80} height={th} fill={k % 2 ? '#2A2650' : '#322A5A'} />
        {Array.from({ length: Math.floor(th / 36) }, (_, r) => <rect key={r} x={x + 8} y={h - th + 14 + r * 36} width={64} height={10} fill={[NEON.gold, NEON.pink, NEON.teal, NEON.violet][(k + r) % 4]} opacity={0.3} />)}</g> })}
    {/* # side towers */}
    {[[60, 520, '#3A3A6A', NEON.teal], [200, 660, '#4A3A6A', NEON.gold], [860, 600, '#3A4A6A', NEON.pink], [990, 480, '#4A3A5A', NEON.violet]].map(([x, th, c, n], k) => (
      <g key={k}><rect x={(x as number) - 70} y={h - (th as number)} width={140} height={th as number} fill={c as string} stroke={INK} strokeWidth={4} />
        {Array.from({ length: Math.floor((th as number) / 44) }, (_, r) => <rect key={r} x={(x as number) - 56} y={h - (th as number) + 20 + r * 44} width={112} height={14} fill={n as string} opacity={0.35 + (r % 3) * 0.15} />)}
        <rect x={(x as number) - 70} y={h - (th as number) - 18} width={140} height={18} fill={n as string} opacity={0.9} /></g>))}
    {/* # the bronze curved tower (generic, no logo) */}
    <path d={`M420 ${h} L420 ${h - 900} Q540 ${h - 980} 660 ${h - 900} L660 ${h} Z`} fill="#B8783A" stroke={INK} strokeWidth={6} />
    <path d={`M470 ${h} L470 ${h - 900} Q540 ${h - 950} 610 ${h - 900} L610 ${h} Z`} fill="#D89A52" opacity={0.6} />
    {Array.from({ length: 22 }, (_, r) => <path key={r} d={`M424 ${h - 860 + r * 40} Q540 ${h - 880 + r * 40} 656 ${h - 860 + r * 40}`} stroke="#7A4A20" strokeWidth={3} fill="none" />)}
    {/* # boulevard with light trails */}
    <rect x={0} y={h - 40} width={SW} height={60} fill="#2A2238" />
    <path d={`M0 ${h - 20} Q540 ${h - 50} 1080 ${h - 20}`} stroke="#FFE2A0" strokeWidth={6} fill="none" opacity={0.8} /><path d={`M0 ${h - 4} Q540 ${h - 30} 1080 ${h - 4}`} stroke={RED} strokeWidth={6} fill="none" opacity={0.7} />
    {[120, 330, 760, 960].map((px, k) => <Palm key={k} x={px} y={h - 20} s={0.5} flip={k % 2 === 1} />)}
  </g>
)

// ------------------------------------------------------------ taxi
// # a city cab (front-3/4-ish side view facing left by default): cream + orange body, roof light, wheels. Real scale ≈ 2× a person.
export const Cab: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; lights?: boolean }> = ({ x, y, s = 1, dir = 1, lights = true }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <ellipse cx={0} cy={6} rx={300} ry={26} fill="#000000" opacity={0.3} />
    <path d="M-300 -40 Q-300 -120 -240 -130 L-170 -134 L-110 -230 Q-96 -250 -70 -250 H120 Q150 -250 166 -226 L230 -134 L280 -128 Q310 -120 310 -60 V-30 Q310 -10 290 -10 H-290 Q-300 -10 -300 -40 Z" fill="#FFB547" stroke={INK} strokeWidth={6} />
    <path d="M-300 -76 H310" stroke="#F2F0E6" strokeWidth={24} /><path d="M-300 -76 H310" stroke={INK} strokeWidth={2} opacity={0.3} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-280 + k * 48} y={-88} width={24} height={24} fill={k % 2 ? INK : '#F2F0E6'} opacity={0.8} />)}
    <path d="M-100 -222 L-150 -138 H-10 V-222 Z" fill="#BFE6FF" stroke={INK} strokeWidth={5} /><path d="M10 -222 V-138 H200 L150 -222 Z" fill="#BFE6FF" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-282} width={120} height={36} rx={8} fill="#FFF2B0" stroke={INK} strokeWidth={4} /><text x={0} y={-254} textAnchor="middle" fill={INK} style={BB(30, 4)}>TAXI</text>
    {lights && <g><ellipse cx={-296} cy={-90} rx={12} ry={20} fill="#FFF6C8" /><path d="M-306 -90 L-520 -150 L-520 -30 Z" fill="#FFF6C8" opacity={0.16} /></g>}
    <rect x={296} y={-100} width={14} height={30} rx={4} fill={RED} />
    {[-190, 190].map((wx) => <g key={wx}><circle cx={wx} cy={-14} r={58} fill="#2A2A30" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-14} r={26} fill="#C8C8D0" stroke={INK} strokeWidth={4} /></g>)}
  </g>
)
// # the taxi meter close-up: black box, red LED digits, FARE label, small extras row
export const Meter: React.FC<{ x: number; y: number; s?: number; fare: number }> = ({ x, y, s = 1, fare }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-150} width={600} height={300} rx={26} fill="#22222A" stroke={INK} strokeWidth={8} />
    <rect x={-260} y={-110} width={520} height={160} rx={12} fill="#120A0A" stroke="#3A3A44" strokeWidth={4} />
    <Glow id="mtr" x={0} y={-30} r={260} c={RED} o={0.25} />
    <text x={230} y={20} textAnchor="end" fill="#FF4A3A" style={BB(150, 8)}>{`$${fare.toFixed(2)}`}</text>
    <text x={-240} y={-70} fill="#FF9A8A" style={BB(36, 6)}>FARE</text>
    {[-160, -40, 80, 200].map((bx, k) => <rect key={k} x={bx - 44} y={80} width={88} height={40} rx={10} fill={['#E8423A', '#3A3A44', '#3A3A44', '#2FA06E'][k]} stroke={INK} strokeWidth={3} />)}
  </g>
)
// # a balance scale: beam tilts by `tilt` (-1 left down .. 1 right down); pans hang level
export const Scale: React.FC<{ x: number; y: number; s?: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, s = 1, tilt, left, right }) => {
  const a = tilt * 16 * Math.PI / 180, L = 330, lx = -Math.cos(a) * L, ly = -Math.sin(a) * L, rx = Math.cos(a) * L, ry = Math.sin(a) * L
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 520 L40 520 L18 0 H-18 Z" fill={GOLD[1]} stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={530} rx={160} ry={30} fill={GOLD[2]} stroke={INK} strokeWidth={5} />
    <path d={`M${lx} ${ly} L${rx} ${ry}`} stroke={GOLD[1]} strokeWidth={22} strokeLinecap="round" /><path d={`M${lx} ${ly} L${rx} ${ry}`} stroke={INK} strokeWidth={3} opacity={0.4} />
    <circle r={30} fill={GOLD[0]} stroke={INK} strokeWidth={5} />
    {[[lx, ly, left], [rx, ry, right]].map(([px, py, kid], k) => <g key={k} transform={`translate(${px} ${py})`}>
      <path d="M0 0 L-130 220 M0 0 L130 220" stroke={GOLD[2]} strokeWidth={5} />
      <path d="M-170 220 H170 Q150 290 0 290 Q-150 290 -170 220 Z" fill={GOLD[1]} stroke={INK} strokeWidth={5} />
      <g transform="translate(0 220)">{kid as React.ReactNode}</g></g>)}
  </g>
}
