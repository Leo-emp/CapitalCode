// ============================================================
// HERO EXPLAINS: "How to Become an Entrepreneur Step by Step for Beginners" (2026-12-19, job 20261219-1454).
// Owner-written script, 8 steps. FRESH art direction for this video (owner: "details dense, rich, polished"):
//   DAWN WORKSHOP. The story starts at night in your garage workshop (deep teal-indigo walls, warm tungsten
//   bench lamp) and every step moves you further into the morning: peach-gold dawn light, lavender hills,
//   and a winding path of EIGHT slate stepping stones with brass numbers up a green hill.
//   Running objects:
//     - THE PATH: eight numbered stones; each step lights its stone gold.
//     - THE TOWER: your future company HQ on the hilltop, dark glass with an UNLIT sign frame
//       ("YOUR BUSINESS"). It is the open question of the hook and lights up on "Congrats" at the end.
//     - THE NOTEBOOK: your green notebook where each step gets ticked.
// Ink is a deep blue-violet. Every object has a shade side, a highlight and a contact shadow.
// ============================================================
import React from 'react'
import { easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#1F1B3A'
// night workshop
export const TEAL0 = '#14283A', TEAL1 = '#1D3B52', TEAL2 = '#2B5470', TEAL3 = '#3F7392', CONC = '#5A6170', CONC2 = '#434957', CONCL = '#737B8C'
export const TUNG = '#FFC77A', TUNG2 = '#FF9F45'
// wood + paper
export const WOOD = '#B0703F', WOOD2 = '#7F4A26', WOODL = '#D49A62', CARD = '#D9A86A', CARD2 = '#B07D45', PAPER = '#FFFBF0'
// dawn
export const DAWN0 = '#3B3F8F', DAWN1 = '#8A63B8', DAWN2 = '#F28F7C', DAWN3 = '#FFC98E', DAWN4 = '#FFE8B8', SUN = '#FFF1B8'
export const LAV = '#B7A3E0', LAV2 = '#8C78C4', HILL = '#7FBF6A', HILL2 = '#4F9A4E', HILL3 = '#2F6E3A', MOSS = '#A8D67A'
export const SLATE = '#6E7891', SLATE2 = '#4C5570', SLATEL = '#98A2BA'
// accents
export const GOLD = '#FFD34A', GOLD2 = '#D9A21C', BRASS = '#E2B24F', RED = '#E8483E', GREEN = '#2FBF71', GREEN2 = '#1E8C52', BLUE = '#3D8DF0', BLUE2 = '#1E5CC0', CORAL = '#FF7A5C', PLUM = '#7E5BD6'
export const GLASS0 = '#1E2A4A', GLASS1 = '#2E3F6B', GLASS2 = '#5D78B0'

// ---------------------------------------------------------------- timing helpers
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.22 * (1 - t) }
export const tw = (f: number, a: number, d: number) => easeInOut(clamp01((f - a) / d))
export const fly = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, lift = 120) => {
  const t = easeInOut(clamp01((f - a) / d))
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t) - Math.sin(t * Math.PI) * lift, t }
}

// ---------------------------------------------------------------- small shared bits
export const Shadow: React.FC<{ x: number; y: number; rx: number; ry?: number; o?: number }> = ({ x, y, rx, ry = rx * 0.16, o = 0.25 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#0D0A1E" opacity={o} />

export const Sparkles: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; c?: string; o?: number; seed?: number }> = ({ x, y, w, h, t, n = 10, c = '#FFFFFF', o = 0.8, seed = 1 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const tw2 = 0.5 + 0.5 * Math.sin(t / 7 + k * 1.7 + seed); const sx = x + rnd(k, seed) * w, sy = y + rnd(k, seed + 3) * h, s = 6 + rnd(k, seed + 5) * 10; return <path key={k} d={`M${sx} ${sy - s} L${sx + s * 0.3} ${sy - s * 0.3} L${sx + s} ${sy} L${sx + s * 0.3} ${sy + s * 0.3} L${sx} ${sy + s} L${sx - s * 0.3} ${sy + s * 0.3} L${sx - s} ${sy} L${sx - s * 0.3} ${sy - s * 0.3}Z`} fill={c} opacity={o * tw2} /> })}</g>
)

// # dust motes drifting in a light beam
export const Motes: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; o?: number; c?: string }> = ({ x, y, w, h, t, n = 18, o = 0.7, c = '#FFF3D0' }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const px = x + ((rnd(k, 7) * w + t * (0.4 + rnd(k, 8))) % w), py = y + ((rnd(k, 9) * h - t * (0.25 + rnd(k, 10) * 0.4) + h * 4) % h); return <circle key={k} cx={px} cy={py} r={2 + rnd(k, 11) * 3} fill={c} opacity={0.4 + 0.6 * Math.abs(Math.sin(t / 15 + k))} /> })}</g>
)

// # a flying bird (two-stroke wings)
export const Bird: React.FC<{ x: number; y: number; s?: number; t: number; k?: number }> = ({ x, y, s = 1, t, k = 0 }) => {
  const w = Math.sin(t / 3 + k) * 10
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-22 ${-w} Q-10 ${-4 - w * 0.4} 0 4 Q10 ${-4 - w * 0.4} 22 ${-w}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75} />
}

// ---------------------------------------------------------------- THE STEPPING STONE (running object)
// # n = step number; lit 0..1 turns slate → glowing gold; x,y = centre of the top face
export const Stone: React.FC<{ x: number; y: number; s?: number; n: number; lit: number; id: string; t?: number }> = ({ x, y, s = 1, n, lit, id, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit > 0 && <Glow id={`${id}-g`} x={0} y={-4} r={170} c={GOLD} o={0.55 * lit} />}
    <ellipse cx={0} cy={22} rx={112} ry={34} fill="#0D0A1E" opacity={0.25} />
    {/* side */}
    <path d="M-104 0 Q-104 30 0 36 Q104 30 104 0 V14 Q104 46 0 50 Q-104 46 -104 14Z" fill={lit > 0.5 ? GOLD2 : SLATE2} stroke={INK} strokeWidth={5} />
    {/* top */}
    <ellipse cx={0} cy={0} rx={104} ry={36} fill={lit > 0.5 ? GOLD : SLATE} stroke={INK} strokeWidth={5} />
    <ellipse cx={-20} cy={-10} rx={60} ry={14} fill="#FFFFFF" opacity={0.16 + lit * 0.2} />
    {/* moss tufts on unlit stones */}
    {lit < 0.5 && <path d="M60 -26 q6 -12 12 0 q6 -10 10 2" stroke={HILL2} strokeWidth={5} fill="none" strokeLinecap="round" />}
    {/* brass number plate */}
    <ellipse cx={0} cy={2} rx={34} ry={14} fill={lit > 0.5 ? '#FFF6C8' : BRASS} stroke={INK} strokeWidth={4} />
    <text x={0} y={12} textAnchor="middle" fill={INK} style={BB(30, 1)} transform="scale(1 0.9)">{n}</text>
    {lit > 0.9 && <Sparkles x={-90} y={-70} w={180} h={60} t={t} n={4} c={GOLD} o={0.9} seed={n} />}
  </g>
)

// ---------------------------------------------------------------- THE TOWER (running object, your future HQ)
// # x = centre, y = base on the hilltop; lit 0..1 lights windows + sign (end only); s = scale
export const Tower: React.FC<{ x: number; y: number; s?: number; lit: number; id: string; t: number }> = ({ x, y, s = 1, lit, id, t }) => {
  const W = 170, H = 560
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit > 0 && <Glow id={`${id}-halo`} x={0} y={-H * 0.6} r={420} c={GOLD} o={0.55 * lit} />}
    <ellipse cx={0} cy={6} rx={W * 0.8} ry={18} fill="#0D0A1E" opacity={0.25} />
    {/* stepped plinth */}
    <rect x={-W / 2 - 26} y={-40} width={W + 52} height={40} rx={6} fill={SLATEL} stroke={INK} strokeWidth={5} />
    {/* glass body with a lit and a shade face */}
    <path d={`M${-W / 2} -40 V${-H} L0 ${-H - 50} L${W / 2} ${-H} V-40Z`} fill={GLASS0} stroke={INK} strokeWidth={6} />
    <path d={`M0 -40 V${-H - 50} L${W / 2} ${-H} V-40Z`} fill={GLASS1} />
    {/* window grid */}
    {Array.from({ length: 11 }, (_, r) => [0, 1, 2, 3].map((cIdx) => {
      const wx = -W / 2 + 14 + cIdx * 38, wy = -H + 30 + r * 44
      const on = lit > 0 ? clamp01(lit * 2.2 - rnd(r * 4 + cIdx, 3) * 1.2) : 0
      return <rect key={`${r}-${cIdx}`} x={wx} y={wy} width={28} height={30} rx={3} fill={on > 0.5 ? '#FFE7A0' : GLASS2} opacity={on > 0.5 ? 1 : 0.35 + 0.15 * Math.sin(t / 40 + r + cIdx)} />
    }))}
    {/* sky reflection streak */}
    <path d={`M${-W / 2 + 10} ${-H + 40} L${-W / 2 + 60} ${-H + 10} V-120 L${-W / 2 + 10} -80Z`} fill="#FFFFFF" opacity={0.08} />
    {/* entrance */}
    <rect x={-30} y={-110} width={60} height={70} rx={4} fill={lit > 0.3 ? '#FFE7A0' : '#0F1630'} stroke={INK} strokeWidth={4} />
    {/* antenna + blinking light */}
    <path d={`M0 ${-H - 50} V${-H - 130}`} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-H - 134} r={9} fill={RED} opacity={0.4 + 0.6 * (Math.sin(t / 6) > 0 ? 1 : 0)} />
    {/* SIGN frame on top of the plinth front: unlit letters = outlines only */}
    <g transform={`translate(0 ${-H - 210})`}>
      <path d="M-70 60 V120 M70 60 V120" stroke={INK} strokeWidth={6} />
      <rect x={-150} y={-10} width={300} height={74} rx={10} fill={lit > 0.5 ? '#2A1E4A' : '#232A44'} stroke={INK} strokeWidth={6} />
      <text x={0} y={46} textAnchor="middle" fill={lit > 0.5 ? GOLD : 'none'} stroke={lit > 0.5 ? INK : '#6C7696'} strokeWidth={lit > 0.5 ? 2 : 2.5} paintOrder="stroke" style={BB(52, 3)}>YOUR BUSINESS</text>
      {lit > 0.5 && <Glow id={`${id}-sign`} x={0} y={26} r={220} c={GOLD} o={0.5 * lit} />}
      {/* bulbs around the frame */}
      {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-138 + k * 25} cy={-10} r={5} fill={lit > 0.5 && (Math.floor(t / 5) + k) % 2 ? GOLD : '#59607A'} stroke={INK} strokeWidth={2} />)}
    </g>
  </g>
}

// ---------------------------------------------------------------- THE NOTEBOOK (running object)
// # green notebook, open; ticks = how many of 8 boxes are ticked; s = scale; x,y = centre
export const Notebook: React.FC<{ x: number; y: number; s?: number; r?: number; ticks?: number; o?: number }> = ({ x, y, s = 1, r = 0, ticks = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-100} width={300} height={200} rx={10} fill="#000" opacity={0.2} transform="translate(8 10)" />
    <rect x={-150} y={-100} width={300} height={200} rx={10} fill={GREEN2} stroke={INK} strokeWidth={6} />
    <rect x={-140} y={-92} width={136} height={184} rx={4} fill={PAPER} />
    <rect x={4} y={-92} width={136} height={184} rx={4} fill={PAPER} />
    <path d="M0 -96 V96" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => { const col = k < 4 ? -126 : 18, row = -70 + (k % 4) * 42; const done = ticks > k; return <g key={k}>
      <rect x={col} y={row - 14} width={26} height={26} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      {done && <path d={`M${col + 4} ${row} L${col + 11} ${row + 8} L${col + 26} ${row - 14}`} stroke={GREEN} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      <path d={`M${col + 36} ${row - 2} H${col + 110}`} stroke="#C9C3B2" strokeWidth={5} strokeLinecap="round" />
    </g> })}
  </g>
)
