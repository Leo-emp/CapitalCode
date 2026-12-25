// ============================================================
// SETS + PROPS — "The Two Shares That Control Anthropic" (story Short, 2026-11-23, job 20261123-2254).
// Drawn fresh for this video (owner rule r82/r83): a bright morning plaza with a giant screen, a marble vault hall,
// a 2021 lab lobby, a small first office, an interview studio, a construction site, a dusk city, a server hall, the
// exchange steps, a boardroom, a road with a fork, a night office, a round trust room, a 100-window tower, and a living
// room. Warm, bright palettes per set (owner: not much navy). All motion is driven by cues, never by the bare frame.
// ============================================================
import React from 'react'
import { lerp } from '../kit'
import { SW, SH, LightPool } from '../story/kit'

export const INK = '#2A1A10'
export const GOLD = ['#FFE08A', '#F2B83A', '#B8801A'] as const
export const SILVER = ['#F4F6FA', '#C8CED8', '#8A929E'] as const
const T = (size: number, w = 400, ls = 1) => ({ font: `${w} ${size}px "Bebas Neue"`, letterSpacing: ls })
const I = (size: number, w = 800) => ({ font: `${w} ${size}px "Inter"` })
export { T as BEBAS, I as INTER }

// ------------------------------------------------------------ the two special shares (and an ordinary one)
// # a share certificate: ornate border, a seal, the class letter big; `kind` A = ordinary (cream), F = gold, T = silver
export const Cert: React.FC<{ x: number; y: number; s?: number; r?: number; kind: 'A' | 'F' | 'T'; glow?: number; o?: number }> = ({ x, y, s = 1, r = 0, kind, glow = 0, o = 1 }) => {
  const c = kind === 'F' ? GOLD : kind === 'T' ? SILVER : (['#FFFBEF', '#F2E6C8', '#B89A6A'] as const)
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      {glow > 0 && <LightPool id={`cert-${kind}-${Math.round(x)}`} x={0} y={0} rx={300} ry={230} color={kind === 'T' ? '#E0F0FF' : '#FFE6A0'} o={0.7 * glow} />}
      <rect x={-170} y={-115} width={340} height={230} rx={12} fill="#000" opacity={0.18} transform="translate(8 10)" />
      <rect x={-170} y={-115} width={340} height={230} rx={12} fill={c[0]} stroke={c[2]} strokeWidth={6} />
      <rect x={-150} y={-95} width={300} height={190} rx={8} fill="none" stroke={c[1]} strokeWidth={5} />
      <rect x={-138} y={-83} width={276} height={166} rx={6} fill="none" stroke={c[2]} strokeWidth={2} strokeDasharray="6 6" />
      <text y={-44} textAnchor="middle" fill={INK} style={T(32, 400, 6)}>ANTHROPIC</text>
      <text x={-40} y={52} textAnchor="middle" fill={c[2]} style={T(110)}>{kind}</text>
      <text x={-40} y={78} textAnchor="middle" fill={INK} style={T(22, 400, 4)}>{kind === 'A' ? 'CLASS A' : `CLASS ${kind}`}</text>
      {/* # the seal with a ribbon */}
      <path d="M78 40 L64 100 L86 86 L100 104 L104 44 Z" fill="#C8352B" />
      <circle cx={88} cy={30} r={36} fill={kind === 'A' ? '#C8352B' : c[1]} stroke={c[2]} strokeWidth={5} />
      <circle cx={88} cy={30} r={24} fill="none" stroke={kind === 'A' ? '#FFD8C8' : c[0]} strokeWidth={3} />
    </g>
  )
}
// # a ballot card: a slip with a tick box and a little "VOTE" header
export const Ballot: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; ticked?: number }> = ({ x, y, s = 1, r = 0, o = 1, ticked = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-80} width={120} height={160} rx={8} fill="#FFFFFF" stroke="#3A6AB8" strokeWidth={5} />
    <rect x={-60} y={-80} width={120} height={36} rx={8} fill="#3A6AB8" />
    <text y={-52} textAnchor="middle" fill="#FFFFFF" style={T(28, 400, 4)}>VOTE</text>
    {[0, 1].map((k) => <g key={k}><rect x={-40} y={-24 + k * 46} width={28} height={28} rx={4} fill="none" stroke={INK} strokeWidth={4} />
      <rect x={0} y={-14 + k * 46} width={44} height={8} rx={4} fill="#B8C4D8" /></g>)}
    {ticked > 0.01 && <path d="M-36 -10 L-26 2 L-8 -22" stroke="#2E9A5A" strokeWidth={7} fill="none" strokeLinecap="round" opacity={ticked} />}
  </g>
)
// # a gold coin, flat-on (the money side of a share)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={38} fill={GOLD[2]} transform="translate(0 6)" /><circle r={38} fill={GOLD[1]} /><circle r={28} fill="none" stroke={GOLD[0]} strokeWidth={5} />
    <text y={15} textAnchor="middle" fill={GOLD[2]} style={T(42)}>$</text>
  </g>
)
// # a wall calendar page
export const CalPage: React.FC<{ x: number; y: number; s?: number; top: string; big: string; r?: number; o?: number }> = ({ x, y, s = 1, top, big, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-170} width={300} height={330} rx={14} fill="#000" opacity={0.15} transform="translate(8 10)" />
    <rect x={-150} y={-170} width={300} height={330} rx={14} fill="#FFFDF6" />
    <rect x={-150} y={-170} width={300} height={90} rx={14} fill="#D9473A" /><rect x={-150} y={-100} width={300} height={20} fill="#D9473A" />
    <text y={-108} textAnchor="middle" fill="#FFFFFF" style={T(60, 400, 6)}>{top}</text>
    <text y={110} textAnchor="middle" fill={INK} style={T(big.length > 2 ? 150 : 200)}>{big}</text>
    {[-80, 80].map((d) => <rect key={d} x={d - 10} y={-196} width={20} height={50} rx={10} fill="#9AA0A8" />)}
  </g>
)
// # a sky gradient
export const Sky: React.FC<{ id: string; top: string; bottom: string; h?: number }> = ({ id, top, bottom, h = SH }) => (
  <g><defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect width={SW} height={h} fill={`url(#${id}-sky)`} /></g>
)
// # a row of city buildings with lit windows (deterministic pattern)
export const Skyline: React.FC<{ y: number; c?: [string, string]; win?: string; lit?: number; h?: number; seed?: number; o?: number }> = ({ y, c = ['#E8A27A', '#D88A64'], win = '#FFF1C8', lit = 0.6, h = 1, seed = 0, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: 11 }, (_, k) => {
    const bw = 90 + ((k * 37 + seed * 11) % 50), bh = (220 + ((k * 73 + seed * 29) % 260)) * h, bx = k * 100 - 20
    return <g key={k}>
      <rect x={bx} y={y - bh} width={bw} height={bh} fill={c[k % 2]} />
      {Array.from({ length: Math.floor(bh / 46) * 3 }, (_, w) => {
        const col = w % 3, row = Math.floor(w / 3), on = ((w * 7 + k * 5 + seed) % 10) / 10 < lit
        return <rect key={w} x={bx + 14 + col * (bw - 28) / 3} y={y - bh + 18 + row * 46} width={(bw - 28) / 3 - 10} height={24} rx={3} fill={on ? win : '#00000022'} opacity={on ? 0.9 : 1} />
      })}
    </g>
  })}</g>
)
// # a wooden floor
export const Floor: React.FC<{ y: number; a?: string; b?: string }> = ({ y, a = '#C88A5A', b = '#B07648' }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={0} y={y + 12 + k * 46 * (1 + k * 0.12)} width={SW} height={5} fill={b} />)}</g>
)
// # a potted plant
export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" /><rect x={-56} y={-108} width={112} height={18} rx={6} fill="#D8683E" />
    {[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill={rr % 2 ? '#3FA06A' : '#2E8A56'} transform={`rotate(${rr} 0 -96)`} />)}
  </g>
)
// # a cardboard moving box held at the chest
export const BoxC: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -50 L60 -50 L60 40 L-60 40 Z" fill="#D8A86A" stroke="#A87A3E" strokeWidth={4} />
    <path d="M-60 -50 L-40 -70 L80 -70 L60 -50 Z" fill="#E8BC80" stroke="#A87A3E" strokeWidth={4} /><path d="M60 -50 L80 -70 L80 20 L60 40 Z" fill="#B88A50" />
    <path d="M-20 -50 V0" stroke="#C8A070" strokeWidth={10} /><rect x={-50} y={-6} width={30} height={22} rx={3} fill="#FFFFFF" opacity={0.7} />
  </g>
)
// # a laptop seen from the front with a chat bubble on screen (Claude talking)
export const Laptop: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-130 0 L130 0 L146 18 L-146 18 Z" fill="#B8BCC4" />
    <path d="M-120 -6 L-106 -170 L106 -170 L120 -6 Z" fill="#C8CCD4" /><path d="M-110 -16 L-98 -160 L98 -160 L110 -16 Z" fill="#FFF6EC" />
    <g opacity={lit}><rect x={-80} y={-140} width={110} height={36} rx={14} fill="#E8D8C8" /><rect x={-30} y={-92} width={120} height={36} rx={14} fill="#D97757" />
      <rect x={-80} y={-46} width={80} height={22} rx={10} fill="#E8D8C8" /></g>
  </g>
)
// # an arm chair (interview set)
export const ArmChair: React.FC<{ x: number; y: number; s?: number; c?: [string, string] }> = ({ x, y, s = 1, c = ['#C8603A', '#A8482A'] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-300} width={260} height={260} rx={50} fill={c[1]} />
    <rect x={-150} y={-120} width={300} height={110} rx={30} fill={c[0]} />
    <rect x={-170} y={-200} width={60} height={190} rx={26} fill={c[0]} /><rect x={110} y={-200} width={60} height={190} rx={26} fill={c[0]} />
    <rect x={-130} y={-10} width={20} height={40} fill="#5A3A22" /><rect x={110} y={-10} width={20} height={40} fill="#5A3A22" />
  </g>
)
// # a studio light on a stand
export const StudioLight: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M0 0 L-40 300 M0 0 L40 300 M0 0 L0 300" stroke="#3A3A42" strokeWidth={8} />
    <rect x={-6} y={-260} width={12} height={260} fill="#3A3A42" />
    <path d="M-70 -330 L70 -330 L50 -230 L-50 -230 Z" fill="#2A2A32" transform="rotate(18 0 -280)" />
    <ellipse cx={14} cy={-236} rx={46} ry={16} fill="#FFF6D8" transform="rotate(18 0 -280)" />
  </g>
)
// # a server rack with blinking-free lights (lights set by `lit`)
export const Rack: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-420} width={140} height={420} rx={8} fill="#3A4254" />
    <rect x={-60} y={-410} width={120} height={400} rx={4} fill="#252C3A" />
    {Array.from({ length: 12 }, (_, k) => <g key={k}><rect x={-52} y={-400 + k * 32} width={104} height={24} rx={3} fill="#323A4C" />
      {[0, 1, 2].map((d) => <circle key={d} cx={-38 + d * 14} cy={-388 + k * 32} r={4} fill={(k + d) % 3 === 0 ? '#6AF2A8' : '#5AC8FF'} opacity={0.4 + 0.6 * lit} />)}
      <rect x={10} y={-392 + k * 32} width={34} height={8} rx={3} fill="#4A5468" /></g>)}
  </g>
)
// # a board table seen from the front, seven chairs; `lit` per chair (0..1) glows; `who` draws a nameless member behind each chair
export const BoardTable: React.FC<{ x: number; y: number; s?: number; lit?: number[]; litColor?: string }> = ({ x, y, s = 1, lit = [], litColor = '#E0F0FF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, k) => {
      const cx = -390 + k * 130, l = lit[k] ?? 0
      return <g key={k}>
        {l > 0.01 && <LightPool id={`bt-${k}-${Math.round(x)}`} x={cx} y={-170} rx={90} ry={150} color={litColor} o={0.9 * l} />}
        <rect x={cx - 48} y={-260} width={96} height={190} rx={22} fill={l > 0.5 ? '#E8EEF6' : '#7A3A2A'} stroke={l > 0.5 ? '#9AA6B8' : '#5A2A1A'} strokeWidth={4} />
      </g>
    })}
    <path d="M-470 -80 L470 -80 L500 0 L-500 0 Z" fill="#8A5A34" /><rect x={-500} y={0} width={1000} height={30} fill="#6A4224" />
    <rect x={-440} y={30} width={30} height={120} fill="#5A3820" /><rect x={410} y={30} width={30} height={120} fill="#5A3820" />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-410 + k * 130} y={-66} width={40} height={10} rx={3} fill="#FFFFFF" opacity={0.6} />)}
  </g>
)
// # a ballot box
export const BallotBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 0 L110 0 L110 -170 L-110 -170 Z" fill="#3A6AB8" /><path d="M-110 -170 L-80 -200 L140 -200 L110 -170 Z" fill="#5A8AD8" /><path d="M110 0 L140 -30 L140 -200 L110 -170 Z" fill="#2A4E8A" />
    <rect x={-40} y={-192} width={110} height={14} rx={6} fill="#1A2A4A" />
    <text y={-62} textAnchor="middle" fill="#FFFFFF" style={T(54, 400, 6)}>VOTES</text>
  </g>
)
// # a little road sign on a post
export const Sign: React.FC<{ x: number; y: number; text: string; c?: string; dir?: 1 | -1; s?: number }> = ({ x, y, text, c = '#2E9A5A', dir = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-10} width={16} height={260} fill="#6A6A72" />
    <path d={dir === 1 ? 'M-120 -90 L120 -90 L160 -40 L120 10 L-120 10 Z' : 'M120 -90 L-120 -90 L-160 -40 L-120 10 L120 10 Z'} fill={c} stroke="#FFFFFF" strokeWidth={6} />
    <text y={-22} textAnchor="middle" fill="#FFFFFF" style={T(56, 400, 3)}>{text}</text>
  </g>
)
// # the company bus (Anthropic's 'vehicle' — the company being steered), side view; `wheel` turns the steering wheel
export const Bus: React.FC<{ x: number; y: number; s?: number; wheel?: number }> = ({ x, y, s = 1, wheel = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-300} width={660} height={260} rx={40} fill="#E8C49A" />
    <rect x={-330} y={-120} width={660} height={80} rx={10} fill="#D97757" />
    {[-250, -130, -10, 110].map((wx) => <rect key={wx} x={wx} y={-270} width={100} height={110} rx={12} fill="#BFE4F2" />)}
    <rect x={230} y={-270} width={80} height={180} rx={12} fill="#9ED0E6" />
    <text x={-60} y={-62} textAnchor="middle" fill="#FFFFFF" style={T(56, 400, 8)}>ANTHROPIC</text>
    {[-200, 200].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={56} fill="#2A2A30" /><circle cx={wx} cy={-30} r={26} fill="#9AA0A8" /></g>)}
    {/* # the steering wheel at the front window */}
    <g transform={`translate(268 -150) rotate(${wheel})`}><circle r={30} fill="none" stroke="#2A2A30" strokeWidth={8} /><path d="M-30 0 H30 M0 0 V30" stroke="#2A2A30" strokeWidth={6} /></g>
  </g>
)
// # a set of balance scales: tilt -1 (left heavy) .. 1 (right heavy)
export const Scale: React.FC<{ x: number; y: number; s?: number; tilt: number; left: React.ReactNode; right: React.ReactNode }> = ({ x, y, s = 1, tilt, left, right }) => {
  const a = tilt * 14, dy = Math.sin((a * Math.PI) / 180) * 260
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-90 0 L90 0 L60 -40 L-60 -40 Z" fill="#B8801A" /><rect x={-12} y={-520} width={24} height={480} fill="#D8A040" />
      <circle cy={-530} r={22} fill="#F2B83A" />
      <g transform={`translate(0 -520) rotate(${a})`}><rect x={-280} y={-10} width={560} height={20} rx={10} fill="#F2B83A" /></g>
      {[[-260, dy * -1 + 0, left], [260, dy, right]].map(([px, py, node], k) => <g key={k} transform={`translate(${px as number} ${-520 + (py as number)})`}>
        <path d="M0 0 L-110 200 M0 0 L110 200" stroke="#B8801A" strokeWidth={5} />
        <path d="M-140 200 Q0 260 140 200 Z" fill="#F2B83A" />
        <g transform="translate(0 196)">{node as React.ReactNode}</g>
      </g>)}
    </g>
  )
}
export { lerp }
