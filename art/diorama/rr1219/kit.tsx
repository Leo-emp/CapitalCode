// ============================================================
// STORY SHORT — "Why the Rich Keep Getting Richer" (owner script 2026-12-19, job 20261219-2051).
// FRESH art direction for this video: warm "you"-story world like the $120-steak Short (rich real places, deep ink
// lines, a shade side + highlight + contact shadow on every object), but its own palette:
//   dusk peach / violet skies, honey interiors, teal for Person B (assets), orange for Person A (spending),
//   GOLD for money that works. One running object: the GOLD COIN, which in this video gets tiny legs and a hard hat
//   when "money works for them" (hook + ending callback).
// Running props: the $5,000 pay envelope, stock certificate, toy house, little shop, money tree, bills, savings jar.
// ============================================================
import React from 'react'
import { easeOut, lerp, clamp01 } from '../kit'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#2A1C2E'
export const GOLD = '#FFCF3F', GOLD2 = '#D99A16', GOLDL = '#FFE88A'
export const TEAL = '#2FC2A6', TEAL2 = '#1A8E7A', ORANGE = '#FF8A3D', ORANGE2 = '#C8601E'
export const CREAM = '#FFF4E2', PAPER = '#FFFCF2', HONEY = '#E7A45C', HONEY2 = '#B5733A', HONEYL = '#F6C98C'
export const PEACH = '#FFC69A', ROSE = '#F48C8C', VIOLET = '#5B4A9A', VIOLET2 = '#3A2E6E', NIGHT = '#1E1A3E'
export const RED = '#E8483E', GREEN = '#2FBF71', GREEN2 = '#1E8C52', SKY = '#9ED8FF', SKY2 = '#5FB2EE', STEEL = '#B9C2CF', STEEL2 = '#7D879A'
export const LEAF = '#4FA45F', LEAF2 = '#2F7A44', BRICK = '#C8644A', BRICK2 = '#9A4632', MARBLE = '#EFE8F4', MARBLE2 = '#CFC4DE'

export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.22 * (1 - t) }
export const tw = (f: number, a: number, d: number) => { const t = clamp01((f - a) / Math.max(1, d)); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }
export const fade = (f: number, a: number, b: number, d = 8) => pop(f, a, d) * (1 - pop(f, b, d))
// # a point flying on an arc from (x0,y0) to (x1,y1) between frames a..a+d
export const arc = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, lift = 140) => {
  const t = tw(f, a, d)
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t) - Math.sin(t * Math.PI) * lift, t }
}

export const Shadow: React.FC<{ x: number; y: number; rx: number; ry?: number; o?: number }> = ({ x, y, rx, ry = rx * 0.18, o = 0.22 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#2A1020" opacity={o} />

// ---------------------------------------------------------------- the GOLD COIN (side-on disc), optional legs + hard hat
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; spin?: number }> = ({ x, y, s = 1, o = 1, spin = 0 }) => {
  const w = Math.max(0.25, Math.abs(Math.cos(spin)))
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={40 * w} ry={40} fill={GOLD2} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={40 * w} ry={40} fill={GOLD} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={29 * w} ry={29} fill="none" stroke={GOLD2} strokeWidth={4} />
    {w > 0.5 && <text y={13} textAnchor="middle" fill={GOLD2} style={BB(38)}>$</text>}
    <path d={`M${-24 * w} -22 Q${-8 * w} -32 ${8 * w} -30`} stroke="#FFFFFF" strokeWidth={5} opacity={0.55} fill="none" strokeLinecap="round" />
  </g>
}
// # a working coin: legs walking (phase from t), hard hat, can carry a brick
export const Worker: React.FC<{ x: number; y: number; s?: number; t: number; brick?: boolean; o?: number; flip?: boolean }> = ({ x, y, s = 1, t, brick, o = 1, flip }) => {
  const sw = Math.sin(t / 3) * 14
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <path d={`M-12 34 L${-14 + sw} 78 M12 34 L${14 - sw} 78`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d={`M${-24 + sw} 80 h18 M${4 - sw} 80 h18`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <Coin x={0} y={0} s={1} />
    <circle cx={-10} cy={-4} r={5} fill={INK} /><circle cx={12} cy={-4} r={5} fill={INK} />
    <path d="M-10 14 Q2 22 14 14" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-36 -26 Q0 -70 36 -26Z" fill="#FFB020" stroke={INK} strokeWidth={5} /><rect x={-44} y={-30} width={88} height={10} rx={5} fill="#FFB020" stroke={INK} strokeWidth={4} />
    {brick && <g transform={`translate(0 ${-58 + Math.sin(t / 3) * 3})`}><rect x={-30} y={-34} width={60} height={30} rx={4} fill={BRICK} stroke={INK} strokeWidth={4} /><path d="M-30 -19 H30 M0 -34 V-19" stroke={BRICK2} strokeWidth={3} /></g>}
    {brick && <path d="M-30 -10 L-40 -50 M30 -10 L40 -50" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
  </g>
}

// ---------------------------------------------------------------- the $5,000 pay envelope
export const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; amt?: string; open?: number; c?: string }> = ({ x, y, s = 1, r = 0, o = 1, amt = '$5,000', open = 0, c = '#FFF6DC' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-72} width={240} height={150} rx={14} fill="#000" opacity={0.2} transform="translate(8 10)" />
    {open > 0 && <g transform={`translate(0 ${-60 * open})`}>{[-50, 0, 50].map((dx, i) => <rect key={i} x={dx - 44} y={-70} width={88} height={60} rx={6} fill={i === 1 ? '#7FD69A' : '#5DBE7E'} stroke={INK} strokeWidth={4} transform={`rotate(${dx / 6})`} />)}</g>}
    <rect x={-120} y={-72} width={240} height={150} rx={14} fill={c} stroke={INK} strokeWidth={6} />
    <path d={`M-120 -72 L0 ${open > 0 ? -150 : 10} L120 -72`} fill={open > 0 ? '#F2E2BE' : 'none'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-96} y={20} width={192} height={44} rx={10} fill={GREEN} stroke={INK} strokeWidth={4} />
    <text y={56} textAnchor="middle" fill="#FFFFFF" style={BB(44, 2)}>{amt}</text>
  </g>
)

// ---------------------------------------------------------------- assets: stock certificate, toy house, little shop
export const Certificate: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; rise?: number }> = ({ x, y, s = 1, r = 0, o = 1, rise = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-80} width={220} height={160} rx={10} fill="#000" opacity={0.2} transform="translate(8 10)" />
    <rect x={-110} y={-80} width={220} height={160} rx={10} fill={PAPER} stroke={INK} strokeWidth={6} />
    <rect x={-96} y={-66} width={192} height={132} rx={6} fill="none" stroke={GOLD2} strokeWidth={4} strokeDasharray="10 6" />
    <text y={-34} textAnchor="middle" fill={INK} style={BB(30, 3)}>STOCK</text>
    <path d={`M-70 40 L-30 ${20 - 10 * rise} L5 ${28 - 18 * rise} L40 ${-4 - 20 * rise} L70 ${-14 - 26 * rise}`} stroke={GREEN} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={70} cy={-14 - 26 * rise} r={9} fill={GREEN} stroke={INK} strokeWidth={3} />
    <circle cx={-78} cy={-50} r={14} fill={GOLD} stroke={INK} strokeWidth={4} />
  </g>
)
export const ToyHouse: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number; roof?: string; wall?: string }> = ({ x, y, s = 1, o = 1, lit = 0, roof = BRICK, wall = CREAM }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={0} rx={120} />
    <rect x={-92} y={-150} width={184} height={150} fill={wall} stroke={INK} strokeWidth={6} />
    <path d="M-120 -140 L0 -240 L120 -140Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-100 -150 L0 -232" stroke="#FFFFFF" strokeWidth={5} opacity={0.3} />
    <rect x={56} y={-226} width={26} height={50} fill={BRICK2} stroke={INK} strokeWidth={4} />
    <rect x={-22} y={-80} width={44} height={80} rx={4} fill={TEAL2} stroke={INK} strokeWidth={5} />
    {[-62, 62].map((wx) => <g key={wx}><rect x={wx - 24} y={-120} width={48} height={42} rx={4} fill={lit > 0 ? '#FFE48A' : SKY} stroke={INK} strokeWidth={4} /><path d={`M${wx} -120 V-78 M${wx - 24} -99 H${wx + 24}`} stroke={INK} strokeWidth={3} /></g>)}
    {lit > 0 && <Glow id={`th-${Math.round(x)}-${Math.round(y)}`} x={0} y={-100} r={190} c={GOLD} o={0.45 * lit} />}
  </g>
)
export const Shop: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number }> = ({ x, y, s = 1, o = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={0} rx={120} />
    <rect x={-100} y={-170} width={200} height={170} fill="#FFE2C2" stroke={INK} strokeWidth={6} />
    <rect x={-112} y={-210} width={224} height={44} rx={6} fill={TEAL} stroke={INK} strokeWidth={6} />
    <text y={-177} textAnchor="middle" fill="#FFFFFF" style={BB(32, 3)}>SHOP</text>
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-104 + k * 37} -166 q18 30 37 0`} fill={k % 2 ? '#FFFFFF' : RED} stroke={INK} strokeWidth={4} />)}
    <rect x={-80} y={-120} width={90} height={70} rx={4} fill={lit > 0 ? '#FFE48A' : SKY} stroke={INK} strokeWidth={5} />
    <rect x={28} y={-110} width={52} height={110} rx={4} fill={ORANGE2} stroke={INK} strokeWidth={5} />
    {lit > 0 && <Glow id={`sh-${Math.round(x)}-${Math.round(y)}`} x={0} y={-100} r={190} c={GOLD} o={0.45 * lit} />}
  </g>
)

// ---------------------------------------------------------------- the MONEY TREE (grow 0..1; coins hang when ripe)
export const MoneyTree: React.FC<{ x: number; y: number; s?: number; grow: number; ripe?: number; t?: number; id: string }> = ({ x, y, s = 1, grow, ripe = 0, t = 0, id }) => {
  if (grow <= 0) return null
  const g = clamp01(grow), H = 300 * g
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={0} rx={130 * g + 20} />
    <path d={`M-16 0 Q-10 ${-H * 0.5} -6 ${-H} L6 ${-H} Q10 ${-H * 0.5} 16 0Z`} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <path d={`M0 ${-H * 0.6} Q-40 ${-H * 0.75} -70 ${-H * 0.8} M0 ${-H * 0.7} Q40 ${-H * 0.85} 70 ${-H * 0.9}`} stroke={HONEY2} strokeWidth={10} fill="none" strokeLinecap="round" />
    <g transform={`translate(0 ${-H}) scale(${g})`}>
      <Glow id={`${id}-tg`} x={0} y={-30} r={220} c={GOLDL} o={0.35 * ripe} />
      {[[-90, 10, 80], [80, 0, 85], [0, -70, 100], [-50, -20, 90], [50, -40, 90]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k % 2 ? LEAF : '#5DBB6C'} stroke={INK} strokeWidth={5} />)}
      {[[-40, -100], [30, -60], [-100, -10], [100, -20]].map(([cx, cy], k) => <path key={k} d={`M${cx} ${cy} q20 -14 40 0`} stroke="#8FE09C" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {ripe > 0 && [[-70, 30], [60, 20], [0, -40], [-20, 40], [90, -40], [-90, -40]].map(([cx, cy], k) => <Coin key={k} x={cx} y={cy + Math.sin(t / 8 + k) * 3} s={0.42 * ripe} />)}
    </g>
  </g>
}

// ---------------------------------------------------------------- bills (paper with a label)
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; label: string; c?: string }> = ({ x, y, s = 1, r = 0, o = 1, label, c = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-90} width={140} height={180} rx={8} fill="#000" opacity={0.18} transform="translate(6 8)" />
    <rect x={-70} y={-90} width={140} height={180} rx={8} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-90} width={140} height={40} rx={8} fill={RED} stroke={INK} strokeWidth={5} />
    <text y={-60} textAnchor="middle" fill="#FFFFFF" style={BB(label.length > 7 ? 24 : 30, 2)}>{label}</text>
    {[0, 1, 2].map((k) => <rect key={k} x={-50} y={-30 + k * 26} width={100} height={8} rx={4} fill={STEEL} />)}
    <text x={50} y={74} textAnchor="end" fill={RED} style={BB(34)}>$</text>
  </g>
)
// # glass savings jar with a coin level 0..1
export const Jar: React.FC<{ x: number; y: number; s?: number; level: number; o?: number; label?: string; c?: string }> = ({ x, y, s = 1, level, o = 1, label, c = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={0} rx={90} />
    <path d="M-70 -200 Q-90 -100 -76 -14 Q-74 0 -60 0 H60 Q74 0 76 -14 Q90 -100 70 -200Z" fill="#E4F4FF" opacity={0.55} stroke={INK} strokeWidth={6} />
    {level > 0 && <path d={`M${-80 + 6 * (1 - level)} ${-190 * level} H${80 - 6 * (1 - level)} Q86 -100 74 -14 Q72 -4 60 -4 H-60 Q-72 -4 -74 -14 Q-86 -100 ${-80 + 6 * (1 - level)} ${-190 * level}Z`} fill={c} opacity={0.92} />}
    {level > 0 && Array.from({ length: Math.ceil(level * 8) }, (_, k) => <ellipse key={k} cx={-40 + (k % 3) * 40} cy={-14 - k * 22} rx={26} ry={9} fill={GOLD2} opacity={0.5} />)}
    <rect x={-80} y={-226} width={160} height={30} rx={10} fill={STEEL} stroke={INK} strokeWidth={5} />
    <path d="M-50 -180 V-30" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
    {label && <g><rect x={-60} y={-130} width={120} height={44} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} /><text y={-97} textAnchor="middle" fill={INK} style={BB(30, 2)}>{label}</text></g>}
  </g>
)
// # star burst for a reveal
export const Burst: React.FC<{ x: number; y: number; r?: number; k: number; c?: string; n?: number }> = ({ x, y, r = 140, k, c = GOLD, n = 12 }) => k <= 0 || k >= 1 ? null : (
  <g opacity={1 - k}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, d = lerp(r * 0.35, r, k)
    return <path key={i} d={`M${x + Math.cos(a) * d * 0.55} ${y + Math.sin(a) * d * 0.55} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
export const Sparkles: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; c?: string; o?: number; seed?: number }> = ({ x, y, w, h, t, n = 8, c = '#FFFFFF', o = 0.85, seed = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const px = x + rnd(k * 7 + seed) * w, py = y + rnd(k * 13 + seed) * h, sc = 0.5 + 0.5 * Math.sin(t / 6 + k * 1.7)
    return <path key={k} d={`M${px} ${py - 14 * sc} L${px + 4 * sc} ${py - 4 * sc} L${px + 14 * sc} ${py} L${px + 4 * sc} ${py + 4 * sc} L${px} ${py + 14 * sc} L${px - 4 * sc} ${py + 4 * sc} L${px - 14 * sc} ${py} L${px - 4 * sc} ${py - 4 * sc}Z`} fill={c} /> })}</g>
)
// # small round price/value badge with an up arrow
export const UpBadge: React.FC<{ x: number; y: number; s?: number; k: number; c?: string }> = ({ x, y, s = 1, k, c = GREEN }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={38} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M0 22 V-18 M-16 -2 L0 -20 L16 -2" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)
// # a little label tag (one or two words), used sparingly next to a drawing
export const Label: React.FC<{ x: number; y: number; text: string; k?: number; bg?: string; ink?: string; size?: number; r?: number }> = ({ x, y, text, k = 1, bg = PAPER, ink = INK, size = 40, r = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${0.7 + 0.3 * k})`} opacity={k}>
    <rect x={-text.length * size * 0.24 - 18} y={-size * 0.62} width={text.length * size * 0.48 + 36} height={size * 1.24} rx={size * 0.3} fill={bg} stroke={INK} strokeWidth={5} />
    <text y={size * 0.36} textAnchor="middle" fill={ink} style={BB(size, 2)}>{text}</text>
  </g>
)
