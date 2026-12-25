// ============================================================
// HERO EXPLAINS "10 Financial Goals to Hit Before You Turn 25" (job 20261207-1555): props drawn for this video.
// Owner-written script (2026-12-07). Same warm palette family as the payday video (heropay/props.tsx) so the format
// feels like one show, but every object here is new and drawn for one goal. Thick ink outlines, flat colour + one
// highlight, labels max 2-3 words (pictures, not text).
// ============================================================
import React from 'react'
import { Grad, Glow, BB, rnd, INK, SW, WOOD, WOOD2, CREAM, BUTTER, ROSE, RED, GREEN, STEEL, COIN, COIN2, BLUEBOX, BLUEBOX2, JAR, JARD, WALLETY, WALLETY2 } from '../heropay/props'

export { Grad, Glow, BB, rnd, INK, SW, WOOD, WOOD2, CREAM, BUTTER, ROSE, RED, GREEN, STEEL, COIN, COIN2, BLUEBOX, BLUEBOX2, JAR, JARD, WALLETY, WALLETY2 }
export const PURPLE = '#8A5AD8', TEAL = '#2EC4B6', ORANGE = '#FF8A3A', PINK = '#FF6FA8', NAVY = '#24365E', SKY = '#7CC4F0'

// # a label pill (2-3 words max)
export const Label: React.FC<{ x: number; y: number; text: string; k: number; col?: string; ink?: string; size?: number }> = ({ x, y, text, k, col = '#FFFFFF', ink = INK, size = 60 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * k})`} opacity={Math.min(1, k)}>
    <rect x={-(text.length * size * 0.24 + 36)} y={-size * 0.62} width={text.length * size * 0.48 + 72} height={size * 1.12} rx={size * 0.5} fill={col} stroke={INK} strokeWidth={7} />
    <text y={size * 0.3} textAnchor="middle" fill={ink} style={BB(size, 2)}>{text}</text>
  </g>
)
export const Check: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={40} fill={GREEN} stroke={INK} strokeWidth={6} />
    <path d="M-18 0 L-4 16 L20 -14" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)
export const XMark: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={INK} strokeWidth={40} strokeLinecap="round" />
    <path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={RED} strokeWidth={26} strokeLinecap="round" />
  </g>
)

// # the hook's clipboard: ten rows, each with a box that ticks as `ticks` (0..10) rises
export const Clipboard: React.FC<{ x: number; y: number; s?: number; r?: number; ticks?: number; o?: number }> = ({ x, y, s = 1, r = 0, ticks = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-170} y={-230} width={340} height={460} rx={22} fill={WOOD} stroke={INK} strokeWidth={8} />
    <rect x={-145} y={-200} width={290} height={410} rx={8} fill="#FFFDF6" stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-250} width={140} height={50} rx={14} fill={STEEL} stroke={INK} strokeWidth={6} />
    <text x={0} y={-162} textAnchor="middle" fill={INK} style={BB(40, 2)}>BEFORE 25</text>
    {Array.from({ length: 10 }, (_, k) => {
      const yy = -128 + k * 33, on = Math.max(0, Math.min(1, ticks - k))
      return <g key={k}>
        <rect x={-122} y={yy - 12} width={24} height={24} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        {on > 0 && <path d={`M-117 ${yy} l6 7 l12 -14`} stroke={GREEN} strokeWidth={6} fill="none" strokeLinecap="round" opacity={on} />}
        <rect x={-86} y={yy - 5} width={150 + (k * 37) % 70} height={10} rx={5} fill="#C9C2B4" />
      </g>
    })}
  </g>
)

// # a birthday cake with a "25" candle pair (flames flicker with t)
export const Cake25: React.FC<{ x: number; y: number; s?: number; t: number; o?: number }> = ({ x, y, s = 1, t, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={140} ry={16} fill="#00000030" />
    <rect x={-130} y={-40} width={260} height={46} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-110} y={-120} width={220} height={84} rx={14} fill={PINK} stroke={INK} strokeWidth={6} />
    <path d="M-110 -100 q20 26 40 0 q20 26 40 0 q20 26 40 0 q20 26 40 0 q20 26 40 0 q10 14 20 0" fill="#FFF4E2" stroke={INK} strokeWidth={5} />
    {[[-40, '2'], [40, '5']].map(([cx, n]) => <g key={n as string} transform={`translate(${cx} -150)`}>
      <text y={20} textAnchor="middle" fill={BUTTER} stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(110)}>{n}</text>
      <path d="M0 -84 v-16" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-112} rx={10 + Math.sin(t / 3) * 2} ry={18} fill={ORANGE} />
      <ellipse cx={0} cy={-108} rx={5} ry={9} fill="#FFF2A8" />
    </g>)}
  </g>
)

// # a month page (calendar sheet) with a few cost icons; `paid` 0..1 stamps it green
export const MonthPage: React.FC<{ x: number; y: number; m: string; s?: number; paid?: number; o?: number; r?: number }> = ({ x, y, m, s = 1, paid = 0, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-100} width={160} height={200} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-100} width={160} height={52} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
    <text y={-62} textAnchor="middle" fill="#FFFFFF" style={BB(40, 3)}>{m}</text>
    {/* rent (house), food (apple), bus */}
    <path d="M-50 0 l22 -20 l22 20 v22 h-44 Z" fill={BUTTER} stroke={INK} strokeWidth={4} />
    <circle cx={30} cy={2} r={18} fill={RED} stroke={INK} strokeWidth={4} /><path d="M30 -16 q6 -10 14 -8" stroke="#2E7A44" strokeWidth={4} fill="none" />
    <rect x={-40} y={40} width={80} height={36} rx={8} fill={SKY} stroke={INK} strokeWidth={4} />
    {paid > 0 && <g opacity={paid} transform={`rotate(-14) scale(${0.6 + 0.4 * paid})`}>
      <rect x={-70} y={-24} width={140} height={48} rx={10} fill="none" stroke={GREEN} strokeWidth={7} />
      <text y={14} textAnchor="middle" fill={GREEN} style={BB(38, 2)}>COVERED</text>
    </g>}
  </g>
)

// # an umbrella (open), handle at (0,0)
export const Umbrella: React.FC<{ x: number; y: number; s?: number; r?: number; col?: string }> = ({ x, y, s = 1, r = 0, col = JARD }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 V-260" stroke={INK} strokeWidth={9} />
    <path d="M0 0 q0 26 -22 26" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-200 -250 Q0 -440 200 -250 Q150 -280 100 -250 Q50 -280 0 -250 Q-50 -280 -100 -250 Q-150 -280 -200 -250 Z" fill={col} stroke={INK} strokeWidth={8} />
    <path d="M0 -380 Q-40 -320 -100 -250 M0 -380 Q40 -320 100 -250" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
  </g>
)

// # a laptop (open), screen content passed as children in screen coords (-150..150, -190..-10)
export const Laptop: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; scr?: string }> = ({ x, y, s = 1, children, scr = '#1E2A44' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-210} width={340} height={210} rx={14} fill="#3A3F4E" stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-192} width={300} height={176} rx={6} fill={scr} />
    {children}
    <path d="M-200 0 H200 L180 22 H-180 Z" fill="#C8CDD8" stroke={INK} strokeWidth={6} />
  </g>
)

// # a bar chart that grows (k 0..1); bars coloured green, a rising line on top
export const GrowthChart: React.FC<{ x: number; y: number; s?: number; k: number; w?: number; h?: number; n?: number }> = ({ x, y, s = 1, k, w = 300, h = 160, n = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => {
      const bh = h * (0.18 + 0.82 * Math.pow((i + 1) / n, 1.6)) * Math.max(0, Math.min(1, k * n - i))
      return <rect key={i} x={-w / 2 + i * (w / n) + 6} y={-bh} width={w / n - 12} height={bh} rx={5} fill={i === n - 1 ? JARD : JAR} stroke={INK} strokeWidth={4} />
    })}
    <path d={`M${-w / 2} 0 H${w / 2}`} stroke={INK} strokeWidth={5} />
  </g>
)

// # a pipe that carries coins from (x0,y0) to (x1,y1) in an L shape; coins move along it with p (0..1 loop driver)
export const Pipe: React.FC<{ x0: number; y0: number; x1: number; y1: number; col?: string; p: number; o?: number; broken?: number }> = ({ x0, y0, x1, y1, col = BLUEBOX, p, o = 1, broken = 0 }) => {
  const pts: [number, number][] = Array.from({ length: 5 }, (_, k) => {
    const u = ((p + k / 5) % 1)
    return u < 0.5 ? [x0 + (x1 - x0) * u * 2, y0] : [x1, y0 + (y1 - y0) * (u - 0.5) * 2]
  })
  return <g opacity={o}>
    <path d={`M${x0} ${y0} H${x1} V${y1}`} stroke={INK} strokeWidth={50} fill="none" strokeLinejoin="round" />
    <path d={`M${x0} ${y0} H${x1} V${y1}`} stroke={col} strokeWidth={36} fill="none" strokeLinejoin="round" />
    <path d={`M${x0} ${y0 - 8} H${x1 - 8}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.4} fill="none" />
    {broken <= 0 && pts.map(([px, py], k) => <g key={k}><circle cx={px} cy={py} r={14} fill={COIN} stroke={INK} strokeWidth={4} /></g>)}
    {broken > 0 && <g opacity={broken}><path d={`M${(x0 + x1) / 2 - 20} ${y0 - 34} l18 30 l-14 16 l20 26`} stroke={INK} strokeWidth={8} fill="none" /></g>}
  </g>
}

// # a money tree that grows with k (0..1): trunk, leafy crown, coins on branches
export const MoneyTree: React.FC<{ x: number; y: number; s?: number; k: number; t: number }> = ({ x, y, s = 1, k, t }) => {
  const g = Math.max(0.05, Math.min(1, k))
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={20} fill="#00000025" />
    <path d={`M-20 0 Q-10 ${-160 * g} -14 ${-260 * g} L14 ${-260 * g} Q10 ${-160 * g} 20 0 Z`} fill={WOOD2} stroke={INK} strokeWidth={6} />
    {[[-90, -300, 90], [80, -320, 100], [0, -400, 120], [-60, -420, 80], [70, -430, 80]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx * g} cy={cy * g} r={r * g} fill={i % 2 ? '#4CC06C' : '#3FAA5E'} stroke={INK} strokeWidth={6} />
    ))}
    {g > 0.5 && [[-100, -280], [60, -300], [-20, -380], [90, -400], [-80, -420], [20, -460]].map(([cx, cy], i) => (
      <circle key={`c${i}`} cx={cx * g} cy={cy * g + Math.sin(t / 8 + i) * 3} r={18} fill={COIN} stroke={INK} strokeWidth={4} opacity={Math.min(1, (g - 0.5) * 3)} />
    ))}
  </g>
}

// # a chain of links across the hero; `brk` 0..1 snaps it in the middle and the halves fall away
export const Chain: React.FC<{ x0: number; x1: number; y: number; brk: number }> = ({ x0, x1, y, brk }) => {
  const n = 9, mid = (x0 + x1) / 2
  return <g>
    {Array.from({ length: n }, (_, k) => {
      const lx = x0 + (x1 - x0) * (k + 0.5) / n, side = lx < mid ? -1 : 1
      const dx = side * brk * 120, dy = brk * brk * 260 * (0.6 + 0.4 * Math.abs(lx - mid) / 300)
      return <ellipse key={k} cx={lx + dx} cy={y + dy} rx={34} ry={20} fill="none" stroke={INK} strokeWidth={14} transform={`rotate(${(k % 2 ? 0 : 90) * 0.0 + side * brk * 30} ${lx + dx} ${y + dy})`} opacity={1 - brk * 0.6} />
    })}
    {Array.from({ length: n }, (_, k) => {
      const lx = x0 + (x1 - x0) * (k + 0.5) / n, side = lx < mid ? -1 : 1
      const dx = side * brk * 120, dy = brk * brk * 260 * (0.6 + 0.4 * Math.abs(lx - mid) / 300)
      return <ellipse key={`h${k}`} cx={lx + dx} cy={y + dy} rx={34} ry={20} fill="none" stroke={STEEL} strokeWidth={8} opacity={1 - brk * 0.6} />
    })}
  </g>
}

// # a credit card with a big red interest tag; `cut` 0..1 splits it in two
export const DebtCard: React.FC<{ x: number; y: number; s?: number; cut?: number; tag?: number }> = ({ x, y, s = 1, cut = 0, tag = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((side) => <g key={side} transform={`translate(${side * cut * 60} ${cut * cut * 120}) rotate(${side * cut * 18})`}>
      <clipPath id={`dc-${side}`}><rect x={side < 0 ? -140 : 0} y={-100} width={140} height={200} /></clipPath>
      <g clipPath={`url(#dc-${side})`}>
        <rect x={-130} y={-82} width={260} height={164} rx={18} fill="#2A2A3A" stroke={INK} strokeWidth={7} />
        <rect x={-100} y={-40} width={52} height={40} rx={6} fill={BUTTER} stroke={INK} strokeWidth={4} />
        <rect x={-100} y={30} width={170} height={12} rx={6} fill="#FFFFFF" opacity={0.6} />
        <rect x={-130} y={-58} width={260} height={22} fill="#000000" opacity={0.25} />
      </g>
    </g>)}
    {tag > 0 && <g opacity={tag} transform={`translate(110 -110) rotate(10) scale(${tag})`}>
      <rect x={-90} y={-40} width={180} height={80} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
      <text y={20} textAnchor="middle" fill="#FFFFFF" style={BB(60)}>24%</text>
    </g>}
  </g>
)

// # a pair of scissors (open angle a in degrees)
export const Scissors: React.FC<{ x: number; y: number; s?: number; a?: number; r?: number }> = ({ x, y, s = 1, a = 20, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * a / 2})`}>
      <path d="M0 0 L190 -10 L190 10 Z" fill={STEEL} stroke={INK} strokeWidth={5} />
      <circle cx={-50} cy={d * 34} r={30} fill="none" stroke={RED} strokeWidth={14} />
      <path d={`M0 0 L-30 ${d * 22}`} stroke={RED} strokeWidth={14} />
    </g>)}
    <circle r={8} fill={INK} />
  </g>
)

// # a doorway sign (good vs trap): icon drawn by kind
export const DoorWay: React.FC<{ x: number; y: number; kind: 'good' | 'trap'; s?: number; k?: number }> = ({ x, y, kind, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k}>
    <path d="M-150 0 V-380 Q-150 -470 0 -470 Q150 -470 150 -380 V0 Z" fill={kind === 'good' ? '#DFF6E6' : '#3A2E3E'} stroke={INK} strokeWidth={9} />
    {kind === 'good' ? <g>
      {/* a house + a graduation cap: borrowing that builds something */}
      <path d="M-90 -110 l90 -80 l90 80 v100 h-180 Z" fill={BUTTER} stroke={INK} strokeWidth={6} />
      <rect x={-24} y={-70} width={48} height={60} fill={WOOD} stroke={INK} strokeWidth={5} />
      <path d="M-70 -300 l70 -36 l70 36 l-70 36 Z" fill={NAVY} stroke={INK} strokeWidth={6} />
      <path d="M-40 -284 v30 q40 24 80 0 v-30" fill={NAVY} stroke={INK} strokeWidth={6} />
      <path d="M60 -296 v50" stroke={BUTTER} strokeWidth={6} />
      <path d="M-60 -200 L-20 -240 L10 -215 L60 -270" stroke={GREEN} strokeWidth={12} fill="none" strokeLinecap="round" />
    </g> : <g>
      {/* a cage over shopping bags: borrowing that traps you */}
      <rect x={-80} y={-150} width={60} height={70} rx={8} fill={PINK} stroke={INK} strokeWidth={5} />
      <rect x={10} y={-170} width={70} height={90} rx={8} fill={ORANGE} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-120 + i * 40} -380 V-20`} stroke={STEEL} strokeWidth={10} />)}
      <path d="M-130 -380 H130 M-130 -20 H130" stroke={STEEL} strokeWidth={14} />
      <rect x={-30} y={-240} width={60} height={50} rx={10} fill={STEEL} stroke={INK} strokeWidth={5} />
    </g>}
  </g>
)

// # skill icons (programming / AI / sales / marketing / video) in a round badge
export type SkillKind = 'code' | 'ai' | 'sales' | 'marketing' | 'video'
export const SkillIcon: React.FC<{ x: number; y: number; kind: SkillKind; s?: number; k?: number }> = ({ x, y, kind, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={90} fill={{ code: NAVY, ai: PURPLE, sales: ORANGE, marketing: PINK, video: TEAL }[kind]} stroke={INK} strokeWidth={8} />
    {kind === 'code' && <text y={22} textAnchor="middle" fill="#7CF0B0" style={BB(80)}>{'</>'}</text>}
    {kind === 'ai' && <g>
      <rect x={-40} y={-40} width={80} height={80} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <text y={16} textAnchor="middle" fill={PURPLE} style={BB(46)}>AI</text>
      {[-24, 0, 24].map((d) => <g key={d}><path d={`M${d} -40 v-16 M${d} 40 v16 M-40 ${d} h-16 M40 ${d} h16`} stroke="#FFFFFF" strokeWidth={6} /></g>)}
    </g>}
    {kind === 'sales' && <g>
      <path d="M-56 10 l30 -24 l26 16 l26 -16 l30 24 l-30 26 q-26 14 -52 0 Z" fill="#FFD9B8" stroke={INK} strokeWidth={5} />
      <path d="M-60 -8 l-14 22 M60 -8 l14 22" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </g>}
    {kind === 'marketing' && <g>
      <path d="M-50 -20 L30 -54 V54 L-50 20 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-66} y={-22} width={20} height={44} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <path d="M44 -24 q16 24 0 48 M58 -38 q28 38 0 76" stroke="#FFFFFF" strokeWidth={6} fill="none" />
    </g>}
    {kind === 'video' && <g>
      <rect x={-56} y={-40} width={112} height={80} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <path d="M-14 -20 L22 0 L-14 20 Z" fill={RED} />
      <rect x={-56} y={46} width={112} height={12} rx={6} fill="#FFFFFF" opacity={0.6} />
    </g>}
  </g>
)

// # a glowing gem (the skill as an asset)
export const Gem: React.FC<{ x: number; y: number; s?: number; t: number; o?: number }> = ({ x, y, s = 1, t, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 14) * 6})`} opacity={o}>
    <path d="M-80 -30 L-40 -80 H40 L80 -30 L0 80 Z" fill="#7CE0FF" stroke={INK} strokeWidth={7} />
    <path d="M-80 -30 H80 M-40 -80 L-20 -30 L0 80 L20 -30 L40 -80" stroke={INK} strokeWidth={4} fill="none" />
    <path d="M-52 -40 L-34 -70" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
  </g>
)

// # asset icons for goal seven
export type AssetKind = 'channel' | 'saas' | 'website' | 'product' | 'music'
export const AssetCard: React.FC<{ x: number; y: number; kind: AssetKind; s?: number; k?: number; t: number }> = ({ x, y, kind, s = 1, k = 1, t }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-120} y={-100} width={240} height={200} rx={22} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    {kind === 'channel' && <g><rect x={-70} y={-48} width={140} height={96} rx={26} fill={RED} stroke={INK} strokeWidth={6} /><path d="M-18 -26 L30 0 L-18 26 Z" fill="#FFFFFF" /></g>}
    {kind === 'saas' && <g>
      <rect x={-96} y={-70} width={192} height={140} rx={10} fill="#EEF4FF" stroke={INK} strokeWidth={5} />
      <rect x={-96} y={-70} width={40} height={140} fill={NAVY} />
      <GrowthChart x={30} y={50} s={0.42} k={1} n={5} />
      <circle cx={-76} cy={-44} r={8} fill="#FFFFFF" /><circle cx={-76} cy={-14} r={8} fill="#FFFFFF" opacity={0.6} />
    </g>}
    {kind === 'website' && <g>
      <rect x={-96} y={-70} width={192} height={140} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-96} y={-70} width={192} height={28} rx={10} fill={STEEL} />
      {[-80, -64, -48].map((cx, i) => <circle key={i} cx={cx} cy={-56} r={6} fill={[RED, BUTTER, GREEN][i]} />)}
      <rect x={-80} y={-28} width={90} height={60} rx={6} fill={SKY} /><rect x={22} y={-26} width={58} height={10} rx={5} fill="#C9C2B4" /><rect x={22} y={-6} width={44} height={10} rx={5} fill="#C9C2B4" />
      <rect x={-80} y={40} width={160} height={16} rx={8} fill={ORANGE} />
    </g>}
    {kind === 'product' && <g>
      <path d="M-70 -20 L0 -60 L70 -20 V60 L0 90 L-70 60 Z" fill={PURPLE} stroke={INK} strokeWidth={6} />
      <path d="M-70 -20 L0 20 L70 -20 M0 20 V90" stroke={INK} strokeWidth={5} fill="none" />
      <text x={0} y={-22} textAnchor="middle" fill="#FFFFFF" style={BB(30)}>PDF</text>
    </g>}
    {kind === 'music' && <g transform={`rotate(${t * 3})`}>
      <circle r={78} fill="#1E1E28" stroke={INK} strokeWidth={6} />
      {[60, 46, 34].map((r) => <circle key={r} r={r} fill="none" stroke="#3A3A4A" strokeWidth={3} />)}
      <circle r={24} fill={ORANGE} stroke={INK} strokeWidth={4} /><circle r={5} fill={INK} />
    </g>}
  </g>
)

// # a big round gauge with a needle (k 0..1 of the dial) and a number under it
export const Gauge: React.FC<{ x: number; y: number; s?: number; k: number; text: string }> = ({ x, y, s = 1, k, text }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-240} y={-250} width={480} height={330} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    {[[RED, 180, 240], [ORANGE, 240, 300], [JARD, 300, 360]].map(([c, a0, a1], i) => {
      const r = 170, p0 = [Math.cos((a0 as number) * Math.PI / 180) * r, Math.sin((a0 as number) * Math.PI / 180) * r], p1 = [Math.cos((a1 as number) * Math.PI / 180) * r, Math.sin((a1 as number) * Math.PI / 180) * r]
      return <path key={i} d={`M${p0[0]} ${p0[1]} A${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}`} stroke={c as string} strokeWidth={44} fill="none" />
    })}
    <g transform={`rotate(${-90 + 180 * Math.max(0, Math.min(1, k)) - 90})`}><path d="M0 -12 L150 0 L0 12 Z" fill={INK} /></g>
    <circle r={22} fill={INK} />
    <text y={66} textAnchor="middle" fill={INK} style={BB(66, 2)}>{text}</text>
  </g>
)

// # a flight of stairs going up-right; a flag on the first step when `flag` > 0
export const Stairs: React.FC<{ x: number; y: number; n?: number; w?: number; h?: number; flag?: number; col?: string }> = ({ x, y, n = 5, w = 130, h = 90, flag = 0, col = '#E8D6BC' }) => (
  <g>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={x + i * w} y={y - (i + 1) * h} width={(n - i) * w} height={h} fill={col} stroke={INK} strokeWidth={6} />)}
    {flag > 0 && <g transform={`translate(${x + w * 0.5} ${y - h}) scale(${flag})`}>
      <path d="M0 0 V-170" stroke={INK} strokeWidth={8} />
      <path d="M0 -170 L90 -140 L0 -110 Z" fill={GREEN} stroke={INK} strokeWidth={5} />
    </g>}
  </g>
)

// # goal icons for goal nine (plane / shop / cap / house) on a coloured envelope
export type LifeGoal = 'abroad' | 'business' | 'education' | 'home'
export const GoalEnvelope: React.FC<{ x: number; y: number; kind: LifeGoal; s?: number; k?: number; fill?: number }> = ({ x, y, kind, s = 1, k = 1, fill = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-110} y={-80} width={220} height={160} rx={14} fill={{ abroad: SKY, business: ORANGE, education: PURPLE, home: JAR }[kind]} stroke={INK} strokeWidth={7} />
    <path d="M-110 -80 L0 0 L110 -80" stroke={INK} strokeWidth={6} fill="none" />
    {fill > 0 && Array.from({ length: Math.round(fill * 4) }, (_, i) => <rect key={i} x={-80 + i * 12} y={-110 - i * 4} width={120} height={40} rx={6} fill="#9BE09B" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(0 30)">
      {kind === 'abroad' && <path d="M-50 0 L50 -10 L60 0 L50 10 Z M0 -6 L-20 -40 L-6 -40 L20 -6 M0 6 L-20 40 L-6 40 L20 6 M-46 -2 L-56 -20 L-48 -20 L-34 -2" fill="#FFFFFF" stroke={INK} strokeWidth={4} />}
      {kind === 'business' && <g><rect x={-46} y={-20} width={92} height={50} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-54 -20 L-44 -44 H44 L54 -20 Z" fill={RED} stroke={INK} strokeWidth={4} /><rect x={-14} y={2} width={28} height={28} fill={WOOD} /></g>}
      {kind === 'education' && <g><path d="M-56 -10 L0 -36 L56 -10 L0 16 Z" fill={NAVY} stroke={INK} strokeWidth={4} /><path d="M-30 2 v20 q30 18 60 0 v-20" fill={NAVY} stroke={INK} strokeWidth={4} /></g>}
      {kind === 'home' && <g><path d="M-46 0 L0 -40 L46 0 V36 H-46 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-12} y={10} width={24} height={26} fill={WOOD} /></g>}
    </g>
  </g>
)

// # a target board with an arrow that lands when k > 0.8
export const Target: React.FC<{ x: number; y: number; s?: number; k: number; icon?: string }> = ({ x, y, s = 1, k, icon }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[80, 60, 40, 20].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#FFFFFF' : RED} stroke={INK} strokeWidth={5} />)}
    {k > 0 && <g transform={`translate(${(1 - Math.min(1, k)) * 260} ${-(1 - Math.min(1, k)) * 120})`}>
      <path d="M0 0 L120 -60" stroke={WOOD2} strokeWidth={9} />
      <path d="M120 -60 l18 -26 l12 18 Z M120 -60 l28 4 l-10 18 Z" fill={BUTTER} stroke={INK} strokeWidth={3} />
      <path d="M0 0 l18 -2 l-8 -14 Z" fill={STEEL} stroke={INK} strokeWidth={3} />
    </g>}
    {icon && <text y={130} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(44, 2)}>{icon}</text>}
  </g>
)

// # a sleeping "z z z" trail (rises with t)
export const Zzz: React.FC<{ x: number; y: number; t: number; o?: number }> = ({ x, y, t, o = 1 }) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const u = ((t / 40 + i / 3) % 1)
      return <text key={i} x={x + u * 60} y={y - u * 160} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={1 - u} style={BB(40 + u * 30)}>Z</text>
    })}
  </g>
)

// # a sparkle burst (k 0..1)
export const Sparkle: React.FC<{ x: number; y: number; k: number; r?: number; c?: string }> = ({ x, y, k, r = 120, c = BUTTER }) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={1 - k}>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${-r * (0.4 + 0.6 * k)} v-30`} stroke={c} strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
  </g>
)

export const sky = (id: string, top: string, bottom: string) => <Grad id={id} top={top} bottom={bottom} />
export const rain = (t: number, n = 60) => Array.from({ length: n }, (_, i) => {
  const x = (rnd(i, 3) * SW + t * 2) % SW, y = (rnd(i, 5) * 1500 + t * 34) % 1500
  return <path key={i} d={`M${x} ${y} l-10 40`} stroke="#CFE6FF" strokeWidth={4} opacity={0.6} />
})
