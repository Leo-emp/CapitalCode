// ============================================================
// STORY SHORT — "Who Actually Creates Money?" (owner script 2026-12-19, job 20261219-2032_who-actually-creates-money).
// Same family as the $120-steak story Short (storysteak): flat outlined cartoon sets, our hero as "you",
// bright warm palettes per set, no top pills, small caption bar (story: true), 1–3 sfx only.
// This file: the video's own palette + small shared drawings (money, phone, sparkles, arrows).
// Every set and prop for this video is drawn fresh in mcm/.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
import { easeOut, easeInOut, clamp01, lerp, span } from '../kit'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const FL = 1560 // # feet line in most sets (caption bar sits at y≈1620–1700)
export const INK = '#22192E'
// # warm, saturated palette (owner: no heavy navy in story Shorts)
export const BUTTER = '#FFD877', BUTTER2 = '#F2B544', CREAM = '#FFF6E4', SAND = '#F2DDB4', SAND2 = '#DDBE8A'
export const CORAL = '#FF7A62', CORAL2 = '#E0563E', PEACH = '#FFB48E', PINK = '#FF9AB8'
export const MINT = '#9EE6C8', MINT2 = '#4FC79A', TEAL = '#2EB8B0', TEAL2 = '#1E8C86', SKY = '#8FD3FF', SKY2 = '#5BB4F0'
export const LILAC = '#C2A8F0', LILAC2 = '#8E72D6', GOLD = '#FFC93E', GOLD2 = '#D99A1A', GREEN = '#3EBE6A', GREEN2 = '#2A9450', RED = '#E8443A'
export const MARBLE = '#F4EFE6', MARBLE2 = '#DCD3C4', COPPER = '#5FBFA6', WOOD = '#C07A48', WOOD2 = '#96562E', WOODL = '#DDA06C'
export const NOTE = '#8ED08A', NOTE2 = '#5AA85A'

export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const tw = (f: number, a: number, d: number) => easeInOut(span(f, a, a + d))
// # spring overshoot 0→1 with a little bounce
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.22 * (1 - t) }
// # a point on a hop from (x0,y0) to (x1,y1)
export const fly = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, lift = 120) => {
  const t = easeInOut(span(f, a, a + d))
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t) - Math.sin(t * Math.PI) * lift, t }
}

// ---------------------------------------------------------------- money drawings
// # a banknote (green paper, portrait oval, corner numbers)
export const Banknote: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; v?: string }> = ({ x, y, s = 1, r = 0, o = 1, v = '100' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-40} width={160} height={80} rx={8} fill={NOTE} stroke={INK} strokeWidth={4} />
    <rect x={-68} y={-29} width={136} height={58} rx={6} fill="none" stroke={NOTE2} strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={22} ry={26} fill="#C8EEC0" stroke={NOTE2} strokeWidth={3} />
    <circle cx={0} cy={-5} r={8} fill={NOTE2} /><path d="M-12 14 Q0 2 12 14" fill={NOTE2} />
    <text x={-58} y={-12} fill={INK} style={BB(18)}>{v}</text><text x={40} y={26} fill={INK} style={BB(18)}>{v}</text>
  </g>
)
// # a stack of banknotes seen from the side
export const NoteStack: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, k) => <g key={k}><rect x={-90 + (k % 2) * 4} y={-14 - k * 14} width={180} height={14} rx={3} fill={k % 2 ? NOTE : '#A6DE9E'} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-20} y={-14 - n * 7 - 10} width={40} height={20} fill={CREAM} stroke={INK} strokeWidth={3} />
  </g>
)
// # a gold coin (face-on)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; spin?: number }> = ({ x, y, s = 1, o = 1, spin = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.15, Math.abs(spin))} ${s})`} opacity={o}>
    <circle r={30} fill={GOLD} stroke={INK} strokeWidth={4} />
    <circle r={21} fill="none" stroke={GOLD2} strokeWidth={3} />
    <text y={11} textAnchor="middle" fill={GOLD2} style={BB(30)}>$</text>
  </g>
)
// # a glowing digital money tile (the "deposit" / "reserve" block): rounded teal cube with a $ and a shine
export const Digi: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string; c2?: string; label?: string }> = ({ x, y, s = 1, o = 1, c = '#4FE0D2', c2 = TEAL2, label = '$' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={70} fill={c} opacity={0.22} />
    <path d="M-44 -30 L0 -52 L44 -30 L44 26 L0 48 L-44 26 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M-44 -30 L0 -8 L44 -30 M0 -8 V48" stroke={c2} strokeWidth={4} fill="none" />
    <path d="M-44 -30 L0 -8 L0 48 L-44 26 Z" fill={c2} opacity={0.35} />
    <text x={22} y={22} textAnchor="middle" fill="#FFFFFF" style={BB(34)}>{label}</text>
    <path d="M-30 -30 L-8 -41" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
)
// # a smartphone showing a bank balance (amount string), optional NEW glow
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; amount: string; glow?: number; label?: string; c?: string }> = ({ x, y, s = 1, r = 0, amount, glow = 0, label = 'MY ACCOUNT', c = TEAL }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0.01 && <circle r={190} fill={GOLD} opacity={0.25 * glow} />}
    <rect x={-95} y={-180} width={190} height={360} rx={28} fill="#2A2438" stroke={INK} strokeWidth={5} />
    <rect x={-82} y={-160} width={164} height={316} rx={16} fill="#FFFFFF" />
    <rect x={-82} y={-160} width={164} height={74} rx={16} fill={c} />
    <rect x={-82} y={-110} width={164} height={24} fill={c} />
    <text y={-118} textAnchor="middle" fill="#FFFFFF" style={IN(17, 800)}>{label}</text>
    <text y={-40} textAnchor="middle" fill="#8A8496" style={IN(15, 700)}>BALANCE</text>
    <text y={8} textAnchor="middle" fill={INK} style={BB(amount.length > 8 ? 46 : 56)}>{amount}</text>
    {[0, 1, 2].map((k) => <g key={k}><rect x={-64} y={44 + k * 34} width={90} height={12} rx={6} fill="#E4E0EC" /><rect x={36} y={44 + k * 34} width={28} height={12} rx={6} fill={k ? '#E4E0EC' : MINT} /></g>)}
    <rect x={-30} y={162} width={60} height={6} rx={3} fill="#6A6478" />
  </g>
)
// # sparkle burst (t 0..1)
export const Burst: React.FC<{ x: number; y: number; t: number; c?: string; r?: number; n?: number }> = ({ x, y, t, c = GOLD, r = 140, n = 10 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: n }, (_, k) => {
    const a = (k / n) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" />
  })}</g>
)
// # 4-point twinkles scattered in a box (static positions, scale with t)
export const Twinkles: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; c?: string; seed?: number }> = ({ x, y, w, h, t, n = 8, c = '#FFFFFF', seed = 1 }) => (
  <g opacity={clamp01(t)}>{Array.from({ length: n }, (_, k) => {
    const px = x + rnd(k, seed) * w, py = y + rnd(k, seed + 3) * h, s = (0.5 + rnd(k, seed + 7) * 0.8) * clamp01(t * 1.4 - k * 0.04)
    return <path key={k} transform={`translate(${px} ${py}) scale(${s})`} d="M0 -18 Q3 -3 18 0 Q3 3 0 18 Q-3 3 -18 0 Q-3 -3 0 -18Z" fill={c} />
  })}</g>
)
// # a thick curved arrow (head at the end), drawn from 0..t of its length
export const FlowArrow: React.FC<{ d: string; t?: number; c?: string; w?: number; o?: number; len?: number }> = ({ d, t = 1, c = GOLD, w = 18, o = 1, len = 1200 }) => (
  <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={`${len * clamp01(t)} ${len}`} opacity={o} />
)
// # a question-mark bubble
export const QBubble: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string; ch?: string }> = ({ x, y, s = 1, o = 1, c = '#FFFFFF', ch = '?' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={62} ry={56} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-20 44 L-36 80 L4 50" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-24} y={40} width={36} height={14} fill={c} />
    <text y={24} textAnchor="middle" fill={CORAL2} style={BB(76)}>{ch}</text>
  </g>
)
// # a soft drop shadow ellipse
export const Shade: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.22 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.16} fill="#1A1024" opacity={o} />
// # a potted plant
export const Plant: React.FC<{ x: number; y: number; s?: number; c?: string; pot?: string }> = ({ x, y, s = 1, c = '#3E9A5A', pot = CORAL2 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-60, -30, 0, 30, 60].map((a, k) => <path key={k} d={`M0 -70 Q${a * 1.4} -170 ${a * 2.2} -${200 + (k % 2) * 40}`} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />)}
    <path d="M-50 -80 L50 -80 L38 0 L-38 0 Z" fill={pot} stroke={INK} strokeWidth={5} />
    <rect x={-56} y={-92} width={112} height={18} rx={6} fill={PEACH} stroke={INK} strokeWidth={5} />
  </g>
)
// # a round tree
export const Tree: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string }> = ({ x, y, s = 1, c = '#5CC46A', c2 = '#3E9A4E' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-120} width={24} height={120} fill={WOOD2} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-190} r={90} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={-40} cy={-150} r={52} fill={c2} opacity={0.6} /><circle cx={30} cy={-220} r={30} fill="#FFFFFF" opacity={0.2} />
  </g>
)
// # a flag on a pole (waving shape is static)
export const Flag: React.FC<{ x: number; y: number; h?: number; c?: string; c2?: string }> = ({ x, y, h = 220, c = CORAL, c2 = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-4} y={-h} width={8} height={h} fill="#8A8496" stroke={INK} strokeWidth={3} />
    <circle cx={0} cy={-h - 6} r={9} fill={GOLD} stroke={INK} strokeWidth={3} />
    <path d={`M4 ${-h} Q40 ${-h - 14} 76 ${-h} T140 ${-h} V${-h + 76} Q104 ${-h + 62} 76 ${-h + 76} T4 ${-h + 76} Z`} fill={c} stroke={INK} strokeWidth={4} />
    <path d={`M4 ${-h + 26} Q40 ${-h + 12} 76 ${-h + 26} T140 ${-h + 26} V${-h + 50} Q104 ${-h + 36} 76 ${-h + 50} T4 ${-h + 50} Z`} fill={c2} />
  </g>
)
// # a small text sign plate (used only on props that name a thing: BANK, LOANS…)
export const Plate: React.FC<{ x: number; y: number; w: number; text: string; bg?: string; ink?: string; size?: number; r?: number; o?: number }> = ({ x, y, w, text, bg = GOLD, ink = INK, size = 40, r = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.3} rx={10} fill={bg} stroke={INK} strokeWidth={5} />
    <text y={size * 0.34} textAnchor="middle" fill={ink} style={BB(size)}>{text}</text>
  </g>
)
