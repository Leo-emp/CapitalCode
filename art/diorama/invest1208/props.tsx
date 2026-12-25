// ============================================================
// PROPS for "How to Invest Your First $1,000" (job 20261208-1531), Hero Explains, owner-written script.
// The recurring cast of this video is the viewer's money itself: ten little $100 bills with faces ("buddies")
// that lounge, yawn, march, build and ride into funds. They carry the jokes and the feeling (rules 2–7 of the
// Hero Explains guide: surprise, money that acts, entertaining, hero only where it fits).
// ============================================================
import React from 'react'
import { BB, INK, Glow, COIN, COIN2, STEEL, BUTTER, RED, GREEN, WOOD, WOOD2 } from '../goals25/props'
import { FL, Floor } from '../goals25/sets'

export const BILL = '#8FD49A', BILL2 = '#3E9A52', BILL3 = '#BDE8C2', GOLD = '#FFC93C', GOLD2 = '#E09A1A'

// # a $100 bill buddy: an upright banknote with a face, stubby arms and legs.
// # mood: happy | sleepy | yawn | proud | worried ; walk = phase (frames) when marching ; hat = a yellow hard hat
export const Buddy: React.FC<{ x: number; y: number; s?: number; t: number; mood?: 'happy' | 'sleepy' | 'yawn' | 'proud' | 'worried'; walk?: number; hat?: number; flip?: boolean; r?: number; o?: number; tool?: 'none' | 'brick' | 'hammer' }> =
  ({ x, y, s = 1, t, mood = 'happy', walk, hat = 0, flip, r = 0, o = 1, tool = 'none' }) => {
    const step = walk === undefined ? 0 : Math.sin(walk / 3)
    const bob = walk === undefined ? Math.sin(t / 9) * 3 : Math.abs(step) * -8
    const blink = (Math.floor(t / 7) % 23) === 0
    const eyeClosed = mood === 'sleepy' || blink
    return <g transform={`translate(${x} ${y + bob}) rotate(${r}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={60} ry={10} fill="#00000028" />
      {/* legs (feet at y 0) */}
      <path d={`M-22 -60 L${-24 + step * 14} -6`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d={`M22 -60 L${24 - step * 14} -6`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={-26 + step * 14} cy={-4} rx={16} ry={8} fill={INK} />
      <ellipse cx={26 - step * 14} cy={-4} rx={16} ry={8} fill={INK} />
      {/* the note itself, standing up */}
      <rect x={-56} y={-250} width={112} height={196} rx={10} fill={BILL} stroke={INK} strokeWidth={6} />
      <rect x={-46} y={-240} width={92} height={176} rx={8} fill="none" stroke={BILL2} strokeWidth={3} />
      <text x={-34} y={-212} textAnchor="middle" fill={BILL2} style={BB(24)}>100</text>
      <text x={34} y={-80} textAnchor="middle" fill={BILL2} style={BB(24)}>100</text>
      {/* face */}
      <ellipse cx={0} cy={-150} rx={36} ry={42} fill={BILL3} stroke={BILL2} strokeWidth={3} />
      {eyeClosed ? <g stroke={INK} strokeWidth={5} strokeLinecap="round"><path d="M-20 -160 q8 6 16 0" fill="none" /><path d="M4 -160 q8 6 16 0" fill="none" /></g>
        : <g><circle cx={-12} cy={-162} r={7} fill={INK} /><circle cx={12} cy={-162} r={7} fill={INK} /><circle cx={-10} cy={-164} r={2.4} fill="#FFFFFF" /><circle cx={14} cy={-164} r={2.4} fill="#FFFFFF" /></g>}
      {mood === 'yawn' ? <ellipse cx={0} cy={-128} rx={11} ry={15} fill="#5A1A1A" stroke={INK} strokeWidth={3} />
        : mood === 'worried' ? <path d="M-12 -128 q12 -10 24 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          : mood === 'sleepy' ? <path d="M-8 -130 h16" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            : <path d={mood === 'proud' ? 'M-16 -136 q16 18 32 0' : 'M-14 -134 q14 14 28 0'} stroke={INK} strokeWidth={5} fill={mood === 'proud' ? '#5A1A1A' : 'none'} strokeLinecap="round" />}
      <circle cx={-26} cy={-138} r={7} fill="#FF9A8A" opacity={0.5} /><circle cx={26} cy={-138} r={7} fill="#FF9A8A" opacity={0.5} />
      {/* arms */}
      <path d={`M-56 -140 Q-86 ${-110 + step * 14} -80 ${-86 + step * 10}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M56 -140 Q86 ${-110 - step * 14} 80 ${tool === 'none' ? -86 - step * 10 : -170}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      {tool === 'brick' && <g transform="translate(80 -190)"><GoldBar x={0} y={0} s={0.6} /></g>}
      {tool === 'hammer' && <g transform={`translate(80 -170) rotate(${-30 + Math.sin(t / 3) * 30})`}><rect x={-5} y={-70} width={10} height={70} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-26} y={-92} width={52} height={26} rx={5} fill={STEEL} stroke={INK} strokeWidth={4} /></g>}
      {/* hard hat drops on with `hat` 0..1 */}
      {hat > 0 && <g transform={`translate(0 ${-248 - (1 - hat) * 260})`}>
        <path d="M-50 0 Q-50 -54 0 -56 Q50 -54 50 0 Z" fill={BUTTER} stroke={INK} strokeWidth={6} />
        <rect x={-64} y={-6} width={128} height={14} rx={7} fill={BUTTER} stroke={INK} strokeWidth={5} />
        <path d="M0 -56 V-10" stroke="#E0B030" strokeWidth={8} />
      </g>}
    </g>
  }

// # a gold bar (wealth brick), seen from the front-top
export const GoldBar: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-70 0 L-50 -40 H50 L70 0 Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-50 -40 H50 L40 -30 H-40 Z" fill="#FFE27A" />
    <path d="M-40 -12 H20" stroke="#FFF2B0" strokeWidth={6} strokeLinecap="round" />
  </g>
)

// # a stack of bills seen from the front (one stair of the "step by step" staircase); n layers
export const CashStack: React.FC<{ x: number; y: number; w?: number; n: number; o?: number }> = ({ x, y, w = 150, n, o = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: n }, (_, k) => <g key={k}>
      <rect x={x - w / 2} y={y - (k + 1) * 26} width={w} height={26} rx={5} fill={k % 2 ? BILL3 : BILL} stroke={INK} strokeWidth={5} />
      <rect x={x - 14} y={y - (k + 1) * 26 + 3} width={28} height={20} fill="#F4EBD0" stroke={INK} strokeWidth={3} />
    </g>)}
  </g>
)

// # pink piggy bank wearing a party hat (the saved-up moment)
export const Piggy: React.FC<{ x: number; y: number; s?: number; t: number; hat?: number }> = ({ x, y, s = 1, t, hat = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill="#00000028" />
    {[-60, -20, 30, 70].map((lx) => <rect key={lx} x={lx - 14} y={-40} width={28} height={44} rx={8} fill="#F78FB0" stroke={INK} strokeWidth={5} />)}
    <ellipse cx={0} cy={-100} rx={120} ry={84} fill="#FFA6C4" stroke={INK} strokeWidth={6} />
    <ellipse cx={112} cy={-104} rx={30} ry={26} fill="#F78FB0" stroke={INK} strokeWidth={5} />
    <circle cx={104} cy={-104} r={5} fill={INK} /><circle cx={120} cy={-104} r={5} fill={INK} />
    <circle cx={64} cy={-130} r={8} fill={INK} />
    <path d="M30 -176 L50 -210 L70 -170 Z" fill="#F78FB0" stroke={INK} strokeWidth={5} />
    <rect x={-40} y={-184} width={70} height={12} rx={6} fill="#B0446A" />
    <path d={`M-120 -110 q-30 ${-10 + Math.sin(t / 5) * 8} -24 -40`} stroke={INK} strokeWidth={6} fill="none" />
    {hat > 0 && <g transform={`translate(40 -186) rotate(14) scale(${hat})`}>
      <path d="M-30 0 L0 -86 L30 0 Z" fill="#7A6CFF" stroke={INK} strokeWidth={5} />
      {[-18, 0, 18].map((d, i) => <circle key={d} cx={d * 0.6} cy={-20 - i * 22} r={6} fill={BUTTER} />)}
      <circle cx={0} cy={-90} r={12} fill={BUTTER} stroke={INK} strokeWidth={4} />
    </g>}
  </g>
)

// # confetti burst (k 0..1 = time since burst)
export const Confetti: React.FC<{ x: number; y: number; k: number; n?: number; spread?: number }> = ({ x, y, k, n = 28, spread = 420 }) => k <= 0 || k >= 1 ? null : (
  <g opacity={k < 0.75 ? 1 : (1 - k) / 0.25}>
    {Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + i, v = spread * (0.5 + ((i * 37) % 10) / 20)
      const px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k * 0.7 + 600 * k * k
      const col = ['#FF5A7A', '#FFD23A', '#4AC7FF', '#7AE07A', '#B07AFF'][i % 5]
      return <rect key={i} x={px - 9} y={py - 5} width={18} height={10} rx={2} fill={col} transform={`rotate(${i * 40 + k * 720} ${px} ${py})`} />
    })}
  </g>
)

// # a comfy sofa (front view), seat top at y - 150
export const Sofa: React.FC<{ x: number; y: number; w?: number; col?: string }> = ({ x, y, w = 560, col = '#C2563A' }) => (
  <g>
    <ellipse cx={x} cy={y + 8} rx={w / 2 + 30} ry={20} fill="#00000030" />
    <rect x={x - w / 2} y={y - 300} width={w} height={170} rx={40} fill={col} stroke={INK} strokeWidth={7} />
    <rect x={x - w / 2 + 10} y={y - 160} width={w - 20} height={120} rx={24} fill={col} stroke={INK} strokeWidth={7} />
    <path d={`M${x} ${y - 160} V${y - 44}`} stroke={INK} strokeWidth={5} opacity={0.5} />
    {[-1, 1].map((d) => <rect key={d} x={x + d * (w / 2) - 46} y={y - 220} width={92} height={190} rx={30} fill={col} stroke={INK} strokeWidth={7} />)}
    {[-1, 1].map((d) => <rect key={`l${d}`} x={x + d * (w / 2 - 40) - 10} y={y - 34} width={20} height={34} rx={6} fill="#4A2614" stroke={INK} strokeWidth={4} />)}
  </g>
)

// # a wall clock; hands tick with t
export const WallClock: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={62} fill="#FFFDF6" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -50 V-42" stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
    <path d="M0 0 V-30" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(t / 30) * 6})`} />
    <path d="M0 0 V-44" stroke={RED} strokeWidth={4} strokeLinecap="round" transform={`rotate(${Math.floor(t / 15) * 6})`} />
    <circle r={6} fill={INK} />
  </g>
)

// # a cobweb in a top corner (side -1 = left, 1 = right)
export const Cobweb: React.FC<{ x: number; y: number; side?: number; s?: number }> = ({ x, y, side = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${side * s} ${s})`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.75}>
    {[0, 22, 45, 68, 90].map((a) => <path key={a} d={`M0 0 L${-Math.cos((a * Math.PI) / 180) * 170} ${Math.sin((a * Math.PI) / 180) * 170}`} />)}
    {[50, 95, 140].map((r) => <path key={r} d={`M${-r} 0 Q${-r * 0.8} ${r * 0.35} ${-r * 0.7} ${r * 0.7} Q${-r * 0.4} ${r * 0.85} 0 ${r}`} />)}
  </g>
)

// # the bank vault where money "just sits": steel walls, deposit-box wall, round open vault door, floor
export const Vault: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={FL} fill="#8A96A8" />
    {/* deposit boxes */}
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 9 }, (_, c) => <g key={`${r}-${c}`}>
      <rect x={30 + c * 116} y={90 + r * 96} width={110} height={88} rx={6} fill={(r + c) % 4 ? '#B4BECC' : '#A2ADBD'} stroke="#5A6474" strokeWidth={4} />
      <circle cx={30 + c * 116 + 88} cy={90 + r * 96 + 44} r={7} fill={GOLD} stroke="#5A6474" strokeWidth={3} />
      <rect x={30 + c * 116 + 14} y={90 + r * 96 + 36} width={40} height={14} rx={4} fill="#E4E8EE" />
    </g>))}
    <rect x={0} y={760} width={1080} height={FL - 760} fill="#6E7A8E" />
    <rect x={0} y={752} width={1080} height={18} fill="#4E5868" />
    {/* the open round vault door at the left edge */}
    <g transform="translate(70 560)">
      <circle r={300} fill="#C9D0DA" stroke={INK} strokeWidth={9} />
      <circle r={250} fill="#AEB7C4" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 4) * 200} cy={Math.sin((i * Math.PI) / 4) * 200} r={22} fill="#E4E8EE" stroke={INK} strokeWidth={5} />)}
      <circle r={70} fill="#E4E8EE" stroke={INK} strokeWidth={7} />
      {[0, 60, 120].map((a) => <rect key={a} x={-8} y={-110} width={16} height={220} rx={8} fill={STEEL} stroke={INK} strokeWidth={5} transform={`rotate(${a + t * 0.2})`} />)}
    </g>
    <Cobweb x={1080} y={0} side={1} s={1.1} />
    <Floor a="#5E6878" b="#525C6A" tiles />
    <Glow id={`${id}-l`} x={640} y={300} r={520} c="#FFF2C0" o={0.18} />
  </g>
)

// # a building site at golden hour (where the money goes "to work")
export const Site: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC4F0" /><stop offset="0.7" stopColor="#FFD9A0" /><stop offset="1" stopColor="#FFB878" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={FL} fill={`url(#${id}-sky)`} />
    <circle cx={860} cy={300} r={90} fill="#FFE27A" />
    {[[140, 220, 1], [620, 160, 0.8]].map(([cx, cy, k], i) => <g key={i} transform={`translate(${cx + ((t * 0.3 * (i + 1)) % 200)} ${cy}) scale(${k})`}><ellipse rx={90} ry={34} fill="#FFFFFF" /><ellipse cx={50} cy={-20} rx={60} ry={30} fill="#FFFFFF" /></g>)}
    {/* city skyline far away */}
    {[[40, 760, 120, 380], [170, 760, 90, 300], [880, 760, 150, 420], [770, 760, 100, 280]].map(([bx, by, bw, bh], i) => <g key={i}>
      <rect x={bx} y={by - bh} width={bw} height={bh} fill="#B9C9E0" opacity={0.85} />
      {Array.from({ length: Math.floor(bh / 60) }, (_, r) => <rect key={r} x={bx + 16} y={by - bh + 20 + r * 60} width={bw - 32} height={18} fill="#DDE8F6" opacity={0.8} />)}
    </g>)}
    {/* crane */}
    <g stroke={GOLD2} strokeWidth={10} fill="none">
      <path d="M300 1100 V180 M340 1100 V180" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M300 ${1100 - i * 66} L340 ${1100 - (i + 1) * 66}`} strokeWidth={6} />)}
      <path d="M200 190 H860" strokeWidth={14} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${220 + i * 64} 190 L${252 + i * 64} 160`} strokeWidth={5} />)}
    </g>
    <path d={`M${720} 190 V${420 + Math.sin(t / 20) * 10}`} stroke={INK} strokeWidth={4} />
    <g transform={`translate(720 ${440 + Math.sin(t / 20) * 10})`}><GoldBar x={0} y={0} s={0.8} /></g>
    {/* ground */}
    <rect x={0} y={1100} width={1080} height={FL - 1100} fill="#C8925A" />
    <rect x={0} y={1094} width={1080} height={14} fill="#A8723E" />
    {[[120, 1180], [520, 1230], [900, 1170]].map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx={60} ry={10} fill="#A8723E" opacity={0.6} />)}
    {/* traffic cones */}
    {[60, 1010].map((cx) => <g key={cx} transform={`translate(${cx} ${FL})`}><path d="M-26 0 L-8 -80 H8 L26 0 Z" fill="#FF7A2A" stroke={INK} strokeWidth={5} /><rect x={-17} y={-48} width={34} height={12} fill="#FFFFFF" /><rect x={-36} y={-8} width={72} height={12} rx={4} fill="#FF7A2A" stroke={INK} strokeWidth={4} /></g>)}
    <Floor a="#B8824A" b="#A8723E" />
  </g>
)

export { BB, INK, Glow, COIN, COIN2, STEEL, BUTTER, RED, GREEN, WOOD, WOOD2 }

// ============================================================ props for the five steps
const LOGO_COL = ['#FF6A5A', '#4A9AF0', '#FFC23A', '#6AD07A', '#B07AFF', '#FF8AC0', '#2EC4B6', '#FF9A3A']
// # one company = one little box with a simple icon (car, phone, cup, cart, bolt, plane); no real logos
export const StockBox: React.FC<{ x: number; y: number; s?: number; i?: number; o?: number; r?: number }> = ({ x, y, s = 1, i = 0, o = 1, r = 0 }) => {
  const col = LOGO_COL[i % LOGO_COL.length], icon = i % 6
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-90} width={100} height={90} rx={10} fill={col} stroke={INK} strokeWidth={5} />
    <rect x={-50} y={-90} width={100} height={20} rx={8} fill="#FFFFFF" opacity={0.3} />
    <g transform="translate(0 -42)" fill="#FFFFFF" stroke={INK} strokeWidth={3}>
      {icon === 0 && <g><rect x={-26} y={-6} width={52} height={18} rx={6} /><path d="M-16 -6 L-8 -18 H10 L18 -6 Z" /><circle cx={-14} cy={14} r={6} /><circle cx={14} cy={14} r={6} /></g>}
      {icon === 1 && <rect x={-14} y={-24} width={28} height={48} rx={6} />}
      {icon === 2 && <g><path d="M-16 -16 H16 L12 20 H-12 Z" /><path d="M16 -8 q12 0 10 12 q-2 8 -12 6" fill="none" /></g>}
      {icon === 3 && <g><path d="M-24 -16 H-14 L-8 10 H18 L22 -8 H-12" fill="none" strokeWidth={5} /><circle cx={-4} cy={18} r={5} /><circle cx={14} cy={18} r={5} /></g>}
      {icon === 4 && <path d="M4 -24 L-14 4 H0 L-4 24 L14 -4 H0 Z" />}
      {icon === 5 && <path d="M-26 4 L26 -8 L28 -2 L4 6 L-6 22 L-12 20 L-6 8 L-24 10 Z" />}
    </g>
  </g>
}

// # an ETF / index fund basket: one basket holding many little company boxes (n boxes, k 0..1 filled)
export const Basket: React.FC<{ x: number; y: number; s?: number; n?: number; k?: number; label?: string; col?: string; o?: number }> = ({ x, y, s = 1, n = 12, k = 1, label, col = '#C88A4A', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={200} ry={20} fill="#00000030" />
    {Array.from({ length: Math.round(n * k) }, (_, i) => <StockBox key={i} x={-130 + (i % 4) * 86} y={-150 - Math.floor(i / 4) * 52 + (i % 2) * 8} s={0.62} i={i + 1} r={(i % 3 - 1) * 8} />)}
    <path d="M-190 -170 Q-190 -260 0 -270 Q190 -260 190 -170" fill="none" stroke={INK} strokeWidth={16} />
    <path d="M-190 -170 Q-190 -260 0 -270 Q190 -260 190 -170" fill="none" stroke={col} strokeWidth={8} />
    <path d="M-200 -170 H200 L170 0 H-170 Z" fill={col} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {[-120, -60, 0, 60, 120].map((d) => <path key={d} d={`M${d} -166 L${d * 0.86} -4`} stroke="#9A6430" strokeWidth={5} />)}
    {[-120, -70].map((d) => <path key={d} d={`M-190 ${d} H190`} stroke="#9A6430" strokeWidth={5} transform={`translate(0 ${d === -120 ? 0 : 20})`} />)}
    {label && <g><rect x={-130} y={-118} width={260} height={64} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-71} textAnchor="middle" fill={INK} style={BB(46)}>{label}</text></g>}
  </g>
)

// # a big glass jar with a label (a fund); children are drawn inside the glass
export const FundJar: React.FC<{ x: number; y: number; s?: number; label: string; col?: string; o?: number; tilt?: number; children?: React.ReactNode }> = ({ x, y, s = 1, label, col = '#4A9AF0', o = 1, tilt = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={170} ry={18} fill="#00000030" />
    <path d="M-130 -380 Q-160 -360 -160 -300 V-40 Q-160 0 -120 0 H120 Q160 0 160 -40 V-300 Q160 -360 130 -380 Z" fill="#DFF2FF" fillOpacity={0.55} stroke={INK} strokeWidth={7} />
    <g>{children}</g>
    <path d="M-120 -330 Q-134 -200 -120 -60" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.6} fill="none" />
    <rect x={-140} y={-420} width={280} height={52} rx={14} fill={col} stroke={INK} strokeWidth={7} />
    <rect x={-120} y={-250} width={240} height={86} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text y={-190} textAnchor="middle" fill={INK} style={BB(label.length > 8 ? 44 : 60)}>{label}</text>
  </g>
)

// # a tiny skyline (big US companies) to sit inside a jar
export const MiniSkyline: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-110, 120], [-70, 200], [-30, 150], [10, 240], [50, 170], [90, 130]].map(([bx, bh], i) => <g key={i} transform={`translate(0 ${(1 - k) * bh})`} opacity={k}>
      <rect x={bx - 18} y={-bh} width={38} height={bh} fill={LOGO_COL[i]} stroke={INK} strokeWidth={4} />
      {Array.from({ length: Math.floor(bh / 34) }, (_, r) => <rect key={r} x={bx - 10} y={-bh + 12 + r * 34} width={22} height={12} fill="#FFFFFF" opacity={0.7} />)}
    </g>)}
  </g>
)

// # a globe (international); spin shifts the continents
export const Globe: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <defs><clipPath id={`gl-${Math.round(x)}-${Math.round(y)}`}><circle r={120} /></clipPath></defs>
    <circle r={120} fill="#5AB4F0" stroke={INK} strokeWidth={7} />
    <g clipPath={`url(#gl-${Math.round(x)}-${Math.round(y)})`}>
      {[0, 1].map((w) => <g key={w} transform={`translate(${((spin * 480) % 480) - 480 * w} 0)`} fill="#6AD07A" stroke={INK} strokeWidth={4}>
        <path d="M-60 -80 q40 -20 70 10 q10 30 -20 40 q-10 40 -40 30 q-30 -30 -10 -80 Z" />
        <path d="M40 10 q40 -10 50 30 q-10 50 -40 50 q-20 -40 -10 -80 Z" />
        <path d="M160 -70 q60 -10 80 30 q-20 30 -60 20 q-30 -20 -20 -50 Z" />
        <path d="M180 40 q40 0 40 40 q-30 20 -50 0 Z" />
      </g>)}
    </g>
    <ellipse cx={-40} cy={-50} rx={34} ry={20} fill="#FFFFFF" opacity={0.35} />
  </g>
)

// # a sturdy bond strongbox with an anchor (steady)
export const BondBox: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number }> = ({ x, y, s = 1, o = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={140} ry={16} fill="#00000030" />
    <rect x={-120} y={-170} width={240} height={170} rx={14} fill="#4A6A9A" stroke={INK} strokeWidth={7} />
    {[-80, 80].map((d) => <rect key={d} x={d - 12} y={-170} width={24} height={170} fill="#3A567E" stroke={INK} strokeWidth={4} />)}
    <g transform={`translate(0 -170) rotate(${-open * 40}) translate(0 170)`}><rect x={-128} y={-200} width={256} height={40} rx={10} fill="#5A7AAA" stroke={INK} strokeWidth={7} /></g>
    <g transform="translate(0 -84)" stroke={GOLD} strokeWidth={10} fill="none" strokeLinecap="round">
      <circle cy={-40} r={14} /><path d="M0 -26 V40 M-40 10 Q-40 44 0 44 Q40 44 40 10 M-20 -6 H20" />
    </g>
    <text y={-130} textAnchor="middle" fill="#FFFFFF" style={BB(36, 3)}>BOND</text>
  </g>
)

// # a money-eating fee monster (purple blob); size s, chomp with t
export const FeeMonster: React.FC<{ x: number; y: number; s?: number; t: number; o?: number }> = ({ x, y, s = 1, t, o = 1 }) => {
  const m = Math.abs(Math.sin(t / 4))
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={110} ry={14} fill="#00000030" />
    <path d="M-100 0 Q-120 -150 0 -170 Q120 -150 100 0 Q60 -16 30 0 Q0 -16 -30 0 Q-60 -16 -100 0 Z" fill="#9A5AD8" stroke={INK} strokeWidth={7} />
    <circle cx={-34} cy={-110} r={22} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={34} cy={-110} r={22} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <circle cx={-28} cy={-106} r={9} fill={INK} /><circle cx={40} cy={-106} r={9} fill={INK} />
    <path d="M-60 -140 L-14 -124 M60 -140 L14 -124" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d={`M-50 -60 Q0 ${-60 + 50 * m} 50 -60 Z`} fill="#4A1A3A" stroke={INK} strokeWidth={5} />
    {[-30, -10, 10, 30].map((d) => <path key={d} d={`M${d - 8} -60 L${d} -46 L${d + 8} -60 Z`} fill="#FFFFFF" />)}
    <rect x={-50} y={-30} width={100} height={30} rx={8} fill={BUTTER} stroke={INK} strokeWidth={4} />
    <text y={-7} textAnchor="middle" fill={INK} style={BB(24, 2)}>FEES</text>
  </g>
}

// # a dial with LOW → HIGH (risk); v 0..1
export const Dial: React.FC<{ x: number; y: number; s?: number; v: number; label?: string }> = ({ x, y, s = 1, v, label = 'RISK' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-190} width={380} height={300} rx={30} fill="#2A2E3E" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 11 }, (_, i) => { const a = -150 + i * 30; return <path key={i} d="M0 -120 V-100" stroke={i < 4 ? GREEN : i < 8 ? BUTTER : RED} strokeWidth={10} transform={`translate(0 20) rotate(${a + 60})`} /> })}
    <path d="M-120 20 A120 120 0 0 1 120 20" fill="none" stroke="#3A4060" strokeWidth={4} />
    <g transform={`translate(0 20) rotate(${-90 + v * 180})`}><path d="M-10 0 L0 -96 L10 0 Z" fill={RED} stroke={INK} strokeWidth={4} /></g>
    <circle cx={0} cy={20} r={22} fill={STEEL} stroke={INK} strokeWidth={6} />
    <text x={-120} y={86} textAnchor="middle" fill={GREEN} style={BB(30, 2)}>LOW</text>
    <text x={120} y={86} textAnchor="middle" fill={RED} style={BB(30, 2)}>HIGH</text>
    <text x={0} y={-140} textAnchor="middle" fill="#FFFFFF" style={BB(44, 3)}>{label}</text>
  </g>
)

// # the buddies' little road-trip car (seats show at y - 120)
export const LittleCar: React.FC<{ x: number; y: number; s?: number; t: number; children?: React.ReactNode }> = ({ x, y, s = 1, t, children }) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t / 3)) * -4}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={260} ry={22} fill="#00000030" />
    <g>{children}</g>
    <path d="M-250 -40 Q-250 -120 -170 -130 L-110 -130 L-60 -40 Z" fill="#FF6A5A" stroke={INK} strokeWidth={7} />
    <rect x={-260} y={-60} width={520} height={80} rx={30} fill="#FF6A5A" stroke={INK} strokeWidth={7} />
    <path d="M150 -60 Q240 -60 250 -10" fill="none" stroke={INK} strokeWidth={6} />
    <rect x={200} y={-40} width={40} height={20} rx={8} fill={BUTTER} stroke={INK} strokeWidth={4} />
    {[-160, 160].map((wx) => <g key={wx} transform={`translate(${wx} 20) rotate(${t * 8})`}><circle r={46} fill="#2A2A3A" stroke={INK} strokeWidth={6} /><circle r={18} fill={STEEL} /><path d="M-18 0 H18 M0 -18 V18" stroke={INK} strokeWidth={4} /></g>)}
  </g>
)

// # inside the brokerage: a bright market hall with two shelves (STOCKS / ETFS) and a counter
export const MarketHall: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={FL} fill="#FFF1DA" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 140 - 40} 0 L${i * 140 + 30} 160`} stroke="#FFFFFF" strokeWidth={34} opacity={0.5} />)}
    <path d="M0 160 H1080" stroke="#E8A060" strokeWidth={20} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 90} 160 q45 50 90 0`} fill={i % 2 ? '#FF6A5A' : '#FFFFFF'} stroke={INK} strokeWidth={4} />)}
    {/* shelves */}
    {[[60, 'STOCKS'], [560, 'ETFS']].map(([sx, name], j) => <g key={j}>
      <rect x={+sx} y={300} width={460} height={560} rx={14} fill={WOOD} stroke={INK} strokeWidth={7} />
      {[0, 1, 2].map((r) => <rect key={r} x={+sx + 10} y={470 + r * 170} width={440} height={16} fill={WOOD2} stroke={INK} strokeWidth={4} />)}
      {[0, 1, 2].map((r) => j === 0
        ? Array.from({ length: 4 }, (_, k) => <StockBox key={`${r}-${k}`} x={+sx + 70 + k * 106} y={470 + r * 170} s={0.8} i={r * 4 + k} />)
        : Array.from({ length: 2 }, (_, k) => <Basket key={`${r}-${k}`} x={+sx + 120 + k * 220} y={470 + r * 170} s={0.42} n={8} />))}
      <rect x={+sx + 110} y={250} width={240} height={70} rx={16} fill={j ? '#4A9AF0' : '#FF6A5A'} stroke={INK} strokeWidth={6} />
      <text x={+sx + 230} y={302} textAnchor="middle" fill="#FFFFFF" style={BB(48, 3)}>{name}</text>
    </g>)}
    <rect x={0} y={1000} width={1080} height={FL - 1000} fill="#F2D2A8" />
    <Floor a="#E8C8A0" b="#DDBA90" tiles />
    <Glow id={`${id}-l`} x={540} y={500} r={600} c="#FFFFFF" o={0.3} />
  </g>
)

// # the broker high street: four storefronts with plain-text name signs; `lit` 0..4 = how many signs are on
export const BrokerStreet: React.FC<{ id: string; t: number; names: string[]; lit: number[] }> = ({ id, t, names, lit }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8AD0FF" /><stop offset="1" stopColor="#DFF2FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={FL} fill={`url(#${id}-sky)`} />
    {[[160, 140], [700, 110]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx + ((t * 0.4) % 300)} ${cy})`}><ellipse rx={80} ry={30} fill="#FFFFFF" /><ellipse cx={46} cy={-18} rx={54} ry={26} fill="#FFFFFF" /></g>)}
    {names.map((nm, i) => {
      const x0 = 20 + (i % 2) * 530, y0 = i < 2 ? 260 : 820, col = ['#2EAA6A', '#3A7AD0', '#B0303A', '#2E9AD8'][i], k = lit[i] ?? 0
      return <g key={i}>
        <rect x={x0} y={y0} width={510} height={520} fill={i % 2 ? '#F4E6D0' : '#EADBC4'} stroke={INK} strokeWidth={7} />
        <rect x={x0 + 30} y={y0 + 140} width={260} height={300} rx={10} fill="#BFE4F6" stroke={INK} strokeWidth={6} />
        <path d={`M${x0 + 160} ${y0 + 140} V${y0 + 440} M${x0 + 30} ${y0 + 290} H${x0 + 290}`} stroke={INK} strokeWidth={4} />
        <rect x={x0 + 320} y={y0 + 200} width={160} height={320} rx={8} fill={col} stroke={INK} strokeWidth={6} />
        <circle cx={x0 + 350} cy={y0 + 370} r={9} fill={GOLD} />
        <path d={`M${x0 + 10} ${y0 + 130} H${x0 + 500} L${x0 + 480} ${y0 + 100} H${x0 + 30} Z`} fill={col} stroke={INK} strokeWidth={5} />
        <rect x={x0 + 20} y={y0 + 16} width={470} height={84} rx={14} fill={k > 0 ? '#FFFFFF' : '#D8D2C8'} stroke={INK} strokeWidth={6} />
        <text x={x0 + 255} y={y0 + 76} textAnchor="middle" fill={k > 0 ? col : '#9A948A'} style={BB(nm.length > 10 ? 44 : 56, 2)}>{nm}</text>
        {k > 0 && <Glow id={`${id}-s${i}`} x={x0 + 255} y={y0 + 58} r={260} c="#FFF6C0" o={0.35 * k} />}
      </g>
    })}
    <Floor a="#C8C0B4" b="#B8B0A4" tiles />
  </g>
)

// # a long country road at sunrise toward a golden city (the journey payoff)
export const RoadTrip: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9AB0" /><stop offset="0.5" stopColor="#FFC88A" /><stop offset="1" stopColor="#FFE6A8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#${id}-sky)`} />
    <circle cx={540} cy={760} r={170} fill="#FFF2B0" />
    <Glow id={`${id}-sun`} x={540} y={760} r={520} c="#FFF6C8" o={0.5} />
    {[[180, 760, 70, 160], [260, 760, 60, 230], [350, 760, 80, 190], [700, 760, 70, 250], [790, 760, 90, 180], [880, 760, 60, 210]].map(([bx, by, bw, bh], i) => <rect key={i} x={bx} y={by - bh} width={bw} height={bh} fill={GOLD} stroke={GOLD2} strokeWidth={4} opacity={0.85} />)}
    <path d="M0 800 Q270 740 540 790 T1080 780 V1920 H0 Z" fill="#8ACF6A" />
    <path d="M0 980 Q300 900 600 960 T1080 940 V1920 H0 Z" fill="#6ABF5A" />
    <path d="M500 790 L580 790 Q760 1200 1040 1920 L60 1920 Q380 1200 500 790 Z" fill="#7A7A8A" />
    {Array.from({ length: 8 }, (_, i) => { const u = ((i / 8 + t / 120) % 1), yy = 800 + u * u * 1120, w = 6 + u * 30; return <rect key={i} x={540 - w / 2} y={yy} width={w} height={20 + u * 70} fill="#FFFFFF" opacity={0.9} /> })}
    {[[120, 1100, 1], [960, 1060, 0.9], [60, 1500, 1.3]].map(([tx, ty, ts], i) => <g key={i} transform={`translate(${tx} ${ty}) scale(${ts})`}><rect x={-10} y={-20} width={20} height={80} fill="#7A4A2A" /><circle cy={-60} r={70} fill="#3FAA5E" stroke={INK} strokeWidth={5} /></g>)}
  </g>
)
