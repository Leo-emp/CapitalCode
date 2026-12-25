// ============================================================
// SETS + PROPS — "Nvidia Lost Its Founder. 11 Days Later, He Was Back" (story Short, 2026-11-24, job 20261124-0229).
// Drawn fresh for this video (r82/r83). Owner 2026-11-24: "maximum quality, beautiful and details dense scenes" —
// every set is layered (back / middle / front), full of real props, background people and motivated light.
// Palette: Nvidia green accents on warm night blues by night, warm whites by day. Motion only on cues.
// ============================================================
import React from 'react'
import { lerp } from '../kit'
import { SW, SH, LightPool, Crowd } from '../story/kit'

export const G = ['#B9F24E', '#76B900', '#4E7A00'] as const      // # Nvidia green: light, base, dark
export const INK = '#1A1A20'
export const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

export const Sky: React.FC<{ id: string; top: string; bottom: string; h?: number; stars?: number }> = ({ id, top, bottom, h = SH, stars = 0 }) => (
  <g><defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect width={SW} height={h} fill={`url(#${id}-sky)`} />
    {Array.from({ length: stars }, (_, k) => <circle key={k} cx={rnd(k) * SW} cy={rnd(k + 50) * h * 0.55} r={1.5 + rnd(k + 9) * 2} fill="#FFFFFF" opacity={0.4 + rnd(k + 3) * 0.5} />)}</g>
)
// # a far city line with lit windows
export const City: React.FC<{ y: number; c?: [string, string]; win?: string; lit?: number; h?: number; seed?: number }> = ({ y, c = ['#2A3A5A', '#24324E'], win = '#FFD98A', lit = 0.5, h = 1, seed = 0 }) => (
  <g>{Array.from({ length: 12 }, (_, k) => {
    const bw = 80 + Math.floor(rnd(k + seed) * 60), bh = (160 + rnd(k * 3 + seed) * 300) * h, bx = k * 92 - 20
    return <g key={k}><rect x={bx} y={y - bh} width={bw} height={bh} fill={c[k % 2]} />
      {Array.from({ length: Math.floor(bh / 40) * 3 }, (_, w) => rnd(w * 7 + k * 13 + seed) < lit && <rect key={w} x={bx + 10 + (w % 3) * (bw - 20) / 3} y={y - bh + 14 + Math.floor(w / 3) * 40} width={(bw - 20) / 3 - 8} height={20} rx={2} fill={win} opacity={0.85} />)}</g>
  })}</g>
)
export const Tree: React.FC<{ x: number; y: number; s?: number; c?: [string, string] }> = ({ x, y, s = 1, c = ['#3E8A4A', '#2E6E3A'] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-140} width={24} height={140} fill="#5A3E2A" />
    <circle cx={0} cy={-210} r={100} fill={c[1]} /><circle cx={-60} cy={-170} r={70} fill={c[0]} /><circle cx={60} cy={-180} r={74} fill={c[0]} /><circle cx={10} cy={-260} r={70} fill={c[0]} />
  </g>
)
export const Lamp: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-420} width={12} height={420} fill="#3A3E48" /><path d="M-6 -420 Q-6 -460 40 -460 L60 -460" stroke="#3A3E48" strokeWidth={10} fill="none" />
    <path d="M40 -470 L90 -470 L80 -446 L50 -446 Z" fill="#2A2E38" /><ellipse cx={65} cy={-444} rx={20} ry={6} fill="#FFE6A0" opacity={on} />
    {on > 0 && <LightPool id={`lamp-${Math.round(x)}-${Math.round(y)}`} x={65} y={-300} rx={160} ry={300} color="#FFE6A0" o={0.35 * on} />}
  </g>
)
// # Nvidia's HQ: two big angular buildings with triangle-patterned glass and a green roof line; `screen` shows on the lobby wall
export const HQ: React.FC<{ id: string; night?: boolean; screen?: React.ReactNode; glow?: number }> = ({ id, night = true, screen, glow = 1 }) => {
  const glass = night ? '#2A4A6A' : '#9ACDE8', tri = night ? '#3A6A8A' : '#BFE4F4', lit = night ? '#FFE6A0' : '#FFFFFF'
  return (
    <g>
      {/* # left wing */}
      <path d="M-40 1240 L-40 620 L470 470 L470 1240 Z" fill={night ? '#1E3048' : '#D8E6EE'} />
      <path d="M0 1240 L0 650 L440 520 L440 1240 Z" fill={glass} />
      {Array.from({ length: 6 * 5 }, (_, k) => { const col = k % 6, row = Math.floor(k / 6), x = 20 + col * 72, y = 700 - col * 22 + row * 108
        return <path key={k} d={`M${x} ${y + 90} L${x + 34} ${y} L${x + 68} ${y + 90} Z`} fill={rnd(k + 3) < 0.45 ? lit : tri} opacity={rnd(k + 3) < 0.45 ? 0.75 : 0.8} /> })}
      {/* # right wing */}
      <path d="M1120 1240 L1120 640 L610 480 L610 1240 Z" fill={night ? '#1E3048' : '#D8E6EE'} />
      <path d="M1080 1240 L1080 670 L640 530 L640 1240 Z" fill={glass} />
      {Array.from({ length: 6 * 5 }, (_, k) => { const col = k % 6, row = Math.floor(k / 6), x = 660 + col * 72, y = 560 + col * 22 + row * 108
        return <path key={k} d={`M${x} ${y + 90} L${x + 34} ${y} L${x + 68} ${y + 90} Z`} fill={rnd(k + 41) < 0.45 ? lit : tri} opacity={rnd(k + 41) < 0.45 ? 0.75 : 0.8} /> })}
      {/* # the green roof lines */}
      <path d="M-40 620 L470 470" stroke={G[1]} strokeWidth={14} /><path d="M1120 640 L610 480" stroke={G[1]} strokeWidth={14} />
      {/* # the central glass lobby with the big wall screen */}
      <rect x={440} y={760} width={200} height={480} fill={night ? '#3A5A7A' : '#CDE8F4'} />
      <rect x={300} y={820} width={480} height={300} rx={10} fill="#0E1418" stroke="#2A3440" strokeWidth={8} />
      {glow > 0 && <LightPool id={`${id}-scr`} x={540} y={970} rx={360} ry={240} color={G[0]} o={0.35 * glow} />}
      <g transform="translate(540 970)">{screen}</g>
      <rect x={380} y={1140} width={320} height={100} fill={night ? '#4A6A8A' : '#E8F4FA'} /><path d="M540 1140 V1240" stroke="#2A3440" strokeWidth={6} />
      <rect x={430} y={720} width={220} height={40} rx={6} fill={night ? '#0E1418' : '#FFFFFF'} /><text x={540} y={752} textAnchor="middle" fill={G[1]} style={BB(40, 10)}>NVIDIA</text>
    </g>
  )
}
// # a news van with a satellite dish
export const Van: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean; label?: string }> = ({ x, y, s = 1, c = '#F4F4F6', flip, label = 'NEWS 7' }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-170} y={-170} width={300} height={140} rx={14} fill={c} /><path d="M130 -150 L190 -100 L190 -30 L130 -30 Z" fill={c} /><path d="M140 -140 L182 -104 L140 -104 Z" fill="#9ACDE8" />
    <rect x={-150} y={-150} width={80} height={50} rx={6} fill="#9ACDE8" /><rect x={-170} y={-80} width={360} height={20} fill="#D9473A" />
    <text x={-20} y={-108} textAnchor="middle" fill="#D9473A" style={BB(38, 4)}>{label}</text>
    <path d="M-40 -170 L-40 -230" stroke="#8A8A92" strokeWidth={8} /><ellipse cx={-40} cy={-250} rx={56} ry={24} fill="#E8E8EC" transform="rotate(-20 -40 -250)" />
    {[-100, 120].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={34} fill="#2A2A30" /><circle cx={wx} cy={-30} r={14} fill="#9A9AA2" /></g>)}
  </g>
)
// # a press camera on a tripod (with a flash on cue)
export const PressCam: React.FC<{ x: number; y: number; s?: number; flash?: number; flip?: boolean }> = ({ x, y, s = 1, flash = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M0 -160 L-50 0 M0 -160 L50 0 M0 -160 L0 0" stroke="#3A3A42" strokeWidth={6} />
    <rect x={-60} y={-230} width={120} height={80} rx={10} fill="#2A2A30" /><rect x={50} y={-210} width={50} height={40} rx={6} fill="#3A3A42" /><circle cx={100} cy={-190} r={18} fill="#6A8AA8" />
    {flash > 0.01 && <circle cx={-30} cy={-240} r={60} fill="#FFFFFF" opacity={0.85 * flash} />}
  </g>
)
// # a trading desk with 3 monitors (screens show `trend` up/down)
export const TradeDesk: React.FC<{ x: number; y: number; s?: number; trend?: number }> = ({ x, y, s = 1, trend = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-130, 0, 130].map((mx, k) => <g key={k}><rect x={mx - 58} y={-200} width={116} height={80} rx={6} fill="#14181E" stroke="#3A4250" strokeWidth={4} />
      <path d={trend < 0 ? `M${mx - 48} -186 L${mx - 20} -176 L${mx} -160 L${mx + 20} -150 L${mx + 48} -130` : `M${mx - 48} -130 L${mx - 20} -146 L${mx} -152 L${mx + 20} -170 L${mx + 48} -186`} stroke={trend < 0 ? '#FF5A4E' : G[0]} strokeWidth={5} fill="none" />
      <rect x={mx - 8} y={-120} width={16} height={30} fill="#3A4250" /></g>)}
    <rect x={-220} y={-90} width={440} height={24} rx={6} fill="#4A5260" /><rect x={-210} y={-66} width={420} height={66} fill="#3A4250" />
    <rect x={-60} y={-86} width={120} height={14} rx={4} fill="#20262E" />
  </g>
)
// # the trading floor's giant wall screen: a price line from `from` to `to` (drawn to `t`), with labels
export const WallChart: React.FC<{ x: number; y: number; w: number; h: number; t: number; pts: number[]; color: string; label?: string; big?: string; bigColor?: string }> = ({ x, y, w, h, t, pts, color, label, big, bigColor }) => {
  const n = pts.length - 1, upto = Math.max(1, Math.round(t * n))
  const P = pts.map((v, k) => [x + 40 + (k / n) * (w - 80), y + h - 40 - v * (h - 120)])
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#0E1218" stroke="#2A3440" strokeWidth={10} />
      {[0.25, 0.5, 0.75].map((g) => <path key={g} d={`M${x + 30} ${y + h * g} H${x + w - 30}`} stroke="#1E2632" strokeWidth={3} />)}
      <path d={P.slice(0, upto + 1).map((p, k) => `${k ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')} stroke={color} strokeWidth={10} fill="none" strokeLinejoin="round" />
      {label && <text x={x + 40} y={y + 60} fill="#9AA4B4" style={BB(44, 6)}>{label}</text>}
      {big && <text x={x + w - 40} y={y + 120} textAnchor="end" fill={bigColor ?? color} style={BB(110)}>{big}</text>}
    </g>
  )
}
// # a stack of green chip crates, `n` high
export const Crates: React.FC<{ x: number; y: number; n: number; w?: number; o?: number }> = ({ x, y, n, w = 180, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, k) => <g key={k} transform={`translate(${x + ((k % 2) - 0.5) * 6} ${y - 64 * (k + 1)})`}>
    <rect x={-w / 2} y={0} width={w} height={62} rx={5} fill={k % 2 ? G[2] : G[1]} stroke={INK} strokeWidth={4} />
    <rect x={-20} y={14} width={40} height={34} rx={4} fill="#20262E" stroke={G[0]} strokeWidth={3} />
    <path d={`M${-w / 2 + 14} 8 V54 M${w / 2 - 14} 8 V54`} stroke={INK} strokeWidth={3} opacity={0.35} />
  </g>)}</g>
)
// # a GPU chip (top view)
export const Chip: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r={90} fill={G[0]} opacity={0.25 * glow} />}
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-52 + k * 14} y={-66} width={6} height={14} fill="#C8A04A" /><rect x={-52 + k * 14} y={52} width={6} height={14} fill="#C8A04A" />
      <rect x={-66} y={-52 + k * 14} width={14} height={6} fill="#C8A04A" /><rect x={52} y={-52 + k * 14} width={14} height={6} fill="#C8A04A" /></g>)}
    <rect x={-54} y={-54} width={108} height={108} rx={10} fill="#20262E" stroke={G[1]} strokeWidth={5} />
    <rect x={-30} y={-30} width={60} height={60} rx={6} fill="#3A4250" /><rect x={-18} y={-18} width={36} height={36} rx={4} fill={G[1]} opacity={0.8} />
  </g>
)
// # the factory: back wall windows, pipes, a conveyor of chips, two robot arms, stacked crates, a forklift
export const Factory: React.FC<{ id: string; f: number; run: number }> = ({ id, f, run }) => (
  <g>
    <rect width={SW} height={SH} fill="#E8EEF2" />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={20 + k * 180} y={140} width={150} height={360} rx={6} fill="#FFFFFF" /><rect x={30 + k * 180} y={150} width={130} height={340} fill="#CFE8F4" />
      <path d={`M${95 + k * 180} 150 V490 M30 ${320} H1060`} stroke="#FFFFFF" strokeWidth={6} /></g>)}
    <LightPool id={`${id}-sun`} x={540} y={600} rx={640} ry={420} color="#FFFFFF" o={0.5} />
    <path d="M0 560 H1080 M0 600 H1080" stroke="#B8C4CE" strokeWidth={14} />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={60 + k * 110} y={540} width={10} height={70} fill="#9AA6B2" />)}
    <rect x={0} y={620} width={SW} height={30} fill={G[1]} opacity={0.8} />
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#C8D0D8" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220 - 100} ${SH} L${300 + k * 90} 1300`} stroke="#B8C0C8" strokeWidth={4} />)}
    <path d="M0 1320 H1080" stroke="#F2B83A" strokeWidth={10} strokeDasharray="40 30" />
    {/* # the conveyor */}
    <rect x={0} y={1060} width={SW} height={40} rx={8} fill="#4A5260" /><rect x={0} y={1100} width={SW} height={20} fill="#3A4250" />
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={40 + k * 92} cy={1110} r={12} fill="#6A7280" />)}
    {Array.from({ length: 9 }, (_, k) => <Chip key={k} x={((k * 130 + run * 260) % 1170) - 40} y={1034} s={0.42} glow={0.4} />)}
    {[0, 1, 2].map((k) => <rect key={k} x={140 + k * 360} y={1120} width={40} height={180} fill="#3A4250" />)}
    {/* # robot arms over the belt */}
    {[300, 760].map((ax, k) => { const a = -20 + 30 * Math.sin(run * 6 + k * 2)
      return <g key={ax} transform={`translate(${ax} 760)`}><rect x={-50} y={-30} width={100} height={60} rx={12} fill="#F2B83A" />
        <g transform={`rotate(${a})`}><rect x={-14} y={0} width={28} height={170} rx={12} fill="#F2B83A" /><g transform="translate(0 170) rotate(30)"><rect x={-12} y={0} width={24} height={120} rx={10} fill="#E8A23A" /><path d="M-20 120 L-10 150 M20 120 L10 150" stroke="#3A3A42" strokeWidth={8} /></g></g></g> })}
    {/* # crates and a forklift at the front */}
    <Crates x={140} y={1560} n={4} w={170} /><Crates x={330} y={1560} n={3} w={170} />
    <g transform="translate(840 1560)"><rect x={-130} y={-170} width={200} height={120} rx={14} fill="#F2B83A" /><rect x={-110} y={-260} width={110} height={100} rx={8} fill="none" stroke="#3A3A42" strokeWidth={8} />
      <rect x={70} y={-320} width={16} height={300} fill="#3A3A42" /><rect x={80} y={-60} width={110} height={12} fill="#3A3A42" />
      {[-90, 30].map((wx) => <circle key={wx} cx={wx} cy={-40} r={36} fill="#2A2A30" />)}<Crates x={140} y={-48} n={1} w={110} /></g>
    {f >= 0 && null}
  </g>
)
// # a boardroom: wood panels, a big window on the city, a long table, leather chairs, a screen with the logo
export const Boardroom: React.FC<{ id: string; night?: boolean }> = ({ id, night = false }) => (
  <g>
    <rect width={SW} height={1300} fill="#6A4430" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125 - 20} y={160} width={100} height={1080} rx={8} fill="#7A5038" />)}
    <rect x={180} y={220} width={720} height={420} rx={10} fill="#C8A070" /><rect x={196} y={236} width={688} height={388} fill={night ? '#1E2A4A' : '#9ACDE8'} />
    <City y={624} c={night ? ['#2A3A5A', '#24324E'] : ['#BFD4E4', '#AFC4D8']} win={night ? '#FFD98A' : '#FFFFFF'} lit={night ? 0.5 : 0.1} h={0.9} seed={5} />
    <rect x={196} y={606} width={688} height={18} fill="#C8A070" /><path d="M540 236 V624" stroke="#C8A070" strokeWidth={10} />
    <rect x={380} y={680} width={320} height={170} rx={8} fill="#14181E" /><text x={540} y={786} textAnchor="middle" fill={G[1]} style={BB(70, 10)}>NVIDIA</text>
    <LightPool id={`${id}-l`} x={540} y={600} rx={600} ry={500} color={night ? '#8AB8FF' : '#FFF4D8'} o={0.3} />
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#4A2E20" />
    <ellipse cx={540} cy={1640} rx={600} ry={200} fill="#5A3828" />
  </g>
)
// # the long board table seen from the front with seven leather chairs (members drawn by the caller)
export const BoardTable: React.FC<{ x: number; y: number; s?: number; empty?: number }> = ({ x, y, s = 1, empty = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-500 -40 L500 -40 L540 40 L-540 40 Z" fill="#8A5A34" /><rect x={-540} y={40} width={1080} height={34} fill="#6A4224" />
    {[-480, 480].map((lx) => <rect key={lx} x={lx - 16} y={74} width={32} height={150} fill="#5A3820" />)}
    {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={-420 + k * 140 - 26} y={-34} width={52} height={10} rx={3} fill="#FFFFFF" opacity={0.65} />
      <rect x={-420 + k * 140 + 10} y={-32} width={20} height={26} rx={4} fill="#DFF2FA" opacity={0.7} /></g>)}
    {empty >= 0 && null}
  </g>
)
// # a big leather office chair (back view-ish, facing us)
export const BigChair: React.FC<{ x: number; y: number; s?: number; c?: [string, string] }> = ({ x, y, s = 1, c = ['#2A1E1A', '#3E2C24'] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-420} width={220} height={300} rx={60} fill={c[1]} /><rect x={-96} y={-404} width={192} height={270} rx={50} fill={c[0]} />
    {[0, 1, 2].map((r) => <path key={r} d={`M-80 ${-360 + r * 70} H80`} stroke={c[1]} strokeWidth={5} />)}
    <rect x={-130} y={-150} width={260} height={70} rx={24} fill={c[1]} /><rect x={-150} y={-240} width={40} height={130} rx={14} fill={c[1]} /><rect x={110} y={-240} width={40} height={130} rx={14} fill={c[1]} />
    <rect x={-10} y={-80} width={20} height={60} fill="#5A5A62" /><path d="M-90 0 L90 0 M0 -20 L-70 0 M0 -20 L70 0" stroke="#5A5A62" strokeWidth={10} />
  </g>
)
// # a wall/desk calendar page
export const Cal: React.FC<{ x: number; y: number; s?: number; top: string; big: string; r?: number; o?: number; c?: string }> = ({ x, y, s = 1, top, big, r = 0, o = 1, c = '#D9473A' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-170} width={300} height={330} rx={14} fill="#000" opacity={0.18} transform="translate(8 10)" />
    <rect x={-150} y={-170} width={300} height={330} rx={14} fill="#FFFDF6" />
    <rect x={-150} y={-170} width={300} height={90} rx={14} fill={c} /><rect x={-150} y={-100} width={300} height={20} fill={c} />
    <text y={-108} textAnchor="middle" fill="#FFFFFF" style={BB(60, 6)}>{top}</text>
    <text y={110} textAnchor="middle" fill={INK} style={BB(big.length > 2 ? 140 : 200)}>{big}</text>
    {[-80, 80].map((d) => <rect key={d} x={d - 10} y={-196} width={20} height={50} rx={10} fill="#9AA0A8" />)}
  </g>
)
// # a smartphone held up, screen content as children (screen 300x560 centred)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-320} width={340} height={640} rx={44} fill="#1A1A20" /><rect x={-150} y={-290} width={300} height={580} rx={28} fill="#FFFFFF" />
    <rect x={-40} y={-306} width={80} height={10} rx={5} fill="#3A3A42" />
    {children}
  </g>
)
// # a sheet of paper with ruled text lines and an optional highlighted line
export const Paper: React.FC<{ x: number; y: number; s?: number; r?: number; title?: string; hi?: string; hiO?: number; lines?: number }> = ({ x, y, s = 1, r = 0, title, hi, hiO = 1, lines = 9 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-230} y={-300} width={460} height={600} rx={8} fill="#000" opacity={0.15} transform="translate(10 12)" />
    <rect x={-230} y={-300} width={460} height={600} rx={8} fill="#FFFDF8" />
    {title && <text x={-190} y={-230} fill={INK} style={BB(46, 3)}>{title}</text>}
    {Array.from({ length: lines }, (_, k) => <rect key={k} x={-190} y={-180 + k * 44} width={300 + ((k * 53) % 80)} height={12} rx={6} fill="#C8CED8" />)}
    {hi && <g opacity={hiO}><rect x={-200} y={-180 + lines * 44 - 6} width={400} height={56} rx={8} fill="#FFE07A" /><text x={-186} y={-180 + lines * 44 + 34} fill={INK} style={IN(30, 700)}>{hi}</text></g>}
  </g>
)
// # a rubber stamp mark
export const StampMark: React.FC<{ x: number; y: number; text: string; o: number; s?: number; c?: string; r?: number }> = ({ x, y, text, o, s = 1, c = '#2E9A5A', r = -8 }) => o > 0.01 ? (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(1.6, 1, Math.min(1, o)) * s})`}>
    <rect x={-text.length * 17 - 30} y={-50} width={text.length * 34 + 60} height={100} rx={12} fill="none" stroke={c} strokeWidth={10} />
    <text y={20} textAnchor="middle" fill={c} style={BB(62, 4)}>{text}</text>
  </g>
) : null
// # a podium with microphones and the logo
export const Podium: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-130 0 L130 0 L110 -330 L-110 -330 Z" fill="#2A2E38" /><rect x={-150} y={-360} width={300} height={40} rx={8} fill="#3A3E48" />
    <rect x={-70} y={-260} width={140} height={60} rx={8} fill="#14181E" /><text y={-218} textAnchor="middle" fill={G[1]} style={BB(40, 8)}>NVIDIA</text>
    {[-50, 0, 50].map((mx, k) => <g key={k}><path d={`M${mx} -360 L${mx * 1.4} -440`} stroke="#2A2A30" strokeWidth={6} /><rect x={mx * 1.4 - 12} y={-470} width={24} height={36} rx={10} fill={['#D9473A', '#2E6AB8', '#3A3A42'][k]} /></g>)}
  </g>
)
// # the trillion-dollar value tower: stacked green blocks with a price tag
export const ValueTower: React.FC<{ x: number; y: number; h: number; w?: number }> = ({ x, y, h, w = 300 }) => (
  <g>{Array.from({ length: Math.floor(h / 70) }, (_, k) => <g key={k} transform={`translate(${x} ${y - 70 * (k + 1)})`}>
    <rect x={-w / 2 + (k % 2) * 10} y={0} width={w - 20} height={66} rx={6} fill={k % 2 ? G[2] : G[1]} stroke={INK} strokeWidth={4} />
    <text x={(k % 2) * 5} y={46} textAnchor="middle" fill="#14200A" style={BB(36, 4)} opacity={0.5}>$</text></g>)}</g>
)
export const People: React.FC<{ n: number; x0: number; x1: number; y: number; s?: number; o?: number }> = ({ n, x0, x1, y, s = 1, o = 0.9 }) => (
  <Crowd n={n} x0={x0} x1={x1} y={y} s={s} colors={['#5A6A8A', '#8A5A4A', '#4A7A5A', '#7A6A9A', '#9A7A4A']} o={o} />
)
export { lerp, rnd }
