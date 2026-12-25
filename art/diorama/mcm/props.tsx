// ============================================================
// "Who Actually Creates Money?" — the video's own props (drawn fresh).
// Piggy bank, loan form + APPROVED stamp, printing press, globe, control dials, reserve pipe,
// money tank (lend fills / repay drains), the five limits (rulebook, capital cushion, liquidity tank,
// risk ladder, demand queue sign), tax box, bond certificate, crane + bridge, pay envelope, calendar.
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import {
  INK, BB, IN, rnd, CREAM, SAND, SAND2, CORAL, CORAL2, PEACH, PINK, MINT, MINT2, TEAL, TEAL2, SKY, SKY2, LILAC, LILAC2,
  GOLD, GOLD2, GREEN, GREEN2, RED, MARBLE, MARBLE2, WOOD, WOOD2, WOODL, NOTE, NOTE2, Banknote, Coin, Digi,
} from './kit'

// # piggy bank (pink), coins slot on top
export const Piggy: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = PINK }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={80} fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={112} cy={6} rx={30} ry={26} fill="#FFB8CC" stroke={INK} strokeWidth={5} /><circle cx={106} cy={4} r={5} fill={INK} /><circle cx={120} cy={4} r={5} fill={INK} />
    <path d="M40 -66 L60 -104 L76 -60 Z" fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={58} cy={-22} r={8} fill={INK} />
    {[-60, -20, 30, 70].map((lx, k) => <rect key={k} x={lx - 14} y={58} width={28} height={36} rx={8} fill={c} stroke={INK} strokeWidth={5} />)}
    <rect x={-30} y={-84} width={60} height={12} rx={6} fill={INK} />
    <path d="M-110 -6 q-30 -10 -24 -36" stroke={INK} strokeWidth={5} fill="none" />
    <ellipse cx={-30} cy={-40} rx={30} ry={14} fill="#FFFFFF" opacity={0.35} />
  </g>
)
// # a padlock (savings stay put)
export const Lock: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = GREEN }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-28 -10 V-40 Q-28 -70 0 -70 Q28 -70 28 -40 V-10" stroke={INK} strokeWidth={10} fill="none" />
    <rect x={-44} y={-14} width={88} height={70} rx={12} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={14} r={10} fill={INK} /><rect x={-4} y={14} width={8} height={22} fill={INK} />
  </g>
)
// # the loan application form; amount line + signature + optional APPROVED stamp (t 0..1)
export const LoanForm: React.FC<{ x: number; y: number; s?: number; r?: number; amount?: string; sign?: number; stamp?: number; title?: string }> = ({ x, y, s = 1, r = 0, amount = '$100,000', sign = 0, stamp = 0, title = 'LOAN APPLICATION' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-230} width={340} height={460} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={-170} y={-230} width={340} height={70} rx={10} fill={TEAL} stroke={INK} strokeWidth={5} />
    <text y={-185} textAnchor="middle" fill="#FFFFFF" style={BB(38)}>{title}</text>
    {[-120, -70].map((ly) => <g key={ly}><rect x={-140} y={ly} width={80} height={14} rx={7} fill="#D8D2E4" /><rect x={-40} y={ly} width={180} height={14} rx={7} fill="#EDE8F4" /></g>)}
    <text x={-140} y={4} fill="#8A8496" style={IN(20, 800)}>AMOUNT</text>
    <rect x={-140} y={16} width={280} height={64} rx={10} fill="#FFF6D6" stroke={INK} strokeWidth={4} />
    <text y={66} textAnchor="middle" fill={INK} style={BB(56)}>{amount}</text>
    <path d="M-140 170 H140" stroke="#C8C2D4" strokeWidth={4} />
    <path d={`M-130 160 q20 -30 40 0 t40 0 t40 -10 t40 4`} stroke={SKY2} strokeWidth={5} fill="none" strokeDasharray={`${220 * clamp01(sign)} 400`} strokeLinecap="round" />
    {stamp > 0.01 && <g transform={`translate(30 90) rotate(-14) scale(${lerp(1.6, 1, clamp01(stamp))})`} opacity={clamp01(stamp * 1.6)}>
      <rect x={-150} y={-44} width={300} height={88} rx={12} fill="none" stroke={GREEN} strokeWidth={9} />
      <text y={22} textAnchor="middle" fill={GREEN} style={BB(66, 4)}>APPROVED</text>
    </g>}
  </g>
)
// # a rubber stamp (handle + base)
export const Stamp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-110} rx={34} ry={30} fill={CORAL} stroke={INK} strokeWidth={5} />
    <rect x={-12} y={-90} width={24} height={60} fill={WOOD} stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-34} width={120} height={34} rx={6} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={-56} y={0} width={112} height={10} fill={GREEN} stroke={INK} strokeWidth={3} />
  </g>
)
// # a banknote printing press: big drum + roller; notes come out of the right (k = how many notes out)
export const Press: React.FC<{ x: number; y: number; s?: number; out?: number; spin?: number }> = ({ x, y, s = 1, out = 0, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-300} width={420} height={300} rx={20} fill={TEAL} stroke={INK} strokeWidth={6} />
    <rect x={-240} y={-280} width={180} height={90} rx={10} fill={TEAL2} stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((k) => <circle key={k} cx={-210 + k * 60} cy={-235} r={16} fill={[GOLD, MINT, CORAL][k]} stroke={INK} strokeWidth={3} />)}
    <g transform={`translate(30 -170) rotate(${spin})`}><circle r={100} fill="#B8B2C4" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 0 L${Math.cos(k * 1.047) * 90} ${Math.sin(k * 1.047) * 90}`} stroke={INK} strokeWidth={6} />)}<circle r={22} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
    <rect x={150} y={-130} width={180} height={30} fill="#D6D0DE" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, k) => { const t = clamp01(out - k); return t > 0 ? <Banknote key={k} x={lerp(200, 300, t)} y={lerp(-120, -40 - k * 18, t)} s={0.8} r={lerp(0, -4 + (k % 2) * 6, t)} /> : null })}
    <rect x={-260} y={-10} width={420} height={20} fill={TEAL2} stroke={INK} strokeWidth={4} />
    {[-220, 120].map((lx) => <rect key={lx} x={lx} y={10} width={40} height={40} fill="#4A4458" stroke={INK} strokeWidth={4} />)}
  </g>
)
// # a globe on a stand (continents simple blobs)
export const Globe: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 160 Q0 220 150 160" stroke={GOLD2} strokeWidth={12} fill="none" />
    <rect x={-12} y={170} width={24} height={80} fill={WOOD} stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={256} rx={90} ry={22} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <circle r={180} fill={SKY} stroke={INK} strokeWidth={6} />
    <g clipPath="url(#mcm-globe-clip)">
      <defs><clipPath id="mcm-globe-clip"><circle r={176} /></clipPath></defs>
      {[[-80, -60, 70, 50], [40, -90, 60, 40], [70, 30, 80, 60], [-60, 70, 50, 70], [-150, 10, 40, 60], [150, -30, 50, 40]].map(([cx, cy, rx, ry], k) => <ellipse key={k} cx={((cx + rot + 400) % 400) - 200} cy={cy} rx={rx} ry={ry} fill={GREEN} stroke={INK} strokeWidth={4} />)}
    </g>
    <path d="M-176 0 H176 M0 -176 Q80 0 0 176 M0 -176 Q-80 0 0 176" stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.5} />
    <path d="M-120 -120 Q-60 -170 0 -176" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>
)
// # a mini central-bank pin (tiny temple) used on the globe / map
export const MiniBank: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = COPPER_ }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-40 -50 L0 -70 L40 -50 Z" fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-40} y={-50} width={80} height={50} fill={MARBLE} stroke={INK} strokeWidth={4} />
    {[-26, -8, 10, 26].map((cx) => <rect key={cx} x={cx - 4} y={-46} width={8} height={42} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}
    <rect x={-46} y={0} width={92} height={10} fill={MARBLE2} stroke={INK} strokeWidth={3} />
  </g>
)
const COPPER_ = '#5FBFA6'
// # a big dial (0..1 needle), label underneath
export const Dial: React.FC<{ x: number; y: number; s?: number; v: number; label: string; c?: string }> = ({ x, y, s = 1, v, label, c = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M-80 40 A90 90 0 1 1 80 40" stroke="#E4E0EC" strokeWidth={22} fill="none" />
    <path d="M-80 40 A90 90 0 0 1 -60 -66" stroke={GREEN} strokeWidth={22} fill="none" /><path d="M60 -66 A90 90 0 0 1 80 40" stroke={CORAL} strokeWidth={22} fill="none" />
    <g transform={`rotate(${lerp(-130, 130, clamp01(v))})`}><path d="M-8 0 L0 -84 L8 0 Z" fill={INK} /></g>
    <circle r={14} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-110} y={122} width={220} height={46} rx={10} fill={c} stroke={INK} strokeWidth={4} />
    <text y={156} textAnchor="middle" fill={INK} style={BB(34)}>{label}</text>
  </g>
)
// # a lever on a base (0 down .. 1 up)
export const Lever: React.FC<{ x: number; y: number; s?: number; v: number; c?: string }> = ({ x, y, s = 1, v, c = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-30} width={120} height={50} rx={10} fill="#8A8496" stroke={INK} strokeWidth={5} />
    <g transform={`rotate(${lerp(40, -40, clamp01(v))})`}><rect x={-8} y={-160} width={16} height={150} fill="#B8B2C4" stroke={INK} strokeWidth={4} /><circle cy={-166} r={26} fill={c} stroke={INK} strokeWidth={5} /></g>
  </g>
)
// # a glass pipe from (x0,y0) to (x1,y1) with digital tiles moving along it (t moves them)
export const Pipe: React.FC<{ x0: number; y0: number; x1: number; y1: number; t: number; n?: number; on?: number; c?: string; tile?: 'digi' | 'coin' }> = ({ x0, y0, x1, y1, t, n = 3, on = 1, c = '#4FE0D2', tile = 'digi' }) => {
  const len = Math.hypot(x1 - x0, y1 - y0)
  return <g>
    <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={INK} strokeWidth={50} strokeLinecap="round" />
    <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#DDF7FF" strokeWidth={38} strokeLinecap="round" opacity={0.9} />
    <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={c} strokeWidth={38} strokeLinecap="round" strokeDasharray={`${len * clamp01(on)} ${len}`} opacity={0.35} />
    {on > 0.3 && Array.from({ length: n }, (_, k) => { const u = (t + k / n) % 1; return tile === 'coin'
      ? <Coin key={k} x={lerp(x0, x1, u)} y={lerp(y0, y1, u)} s={0.55} />
      : <Digi key={k} x={lerp(x0, x1, u)} y={lerp(y0, y1, u)} s={0.32} /> })}
  </g>
}
// # a glass money tank with level 0..1 (green deposit liquid with $ bubbles), gauge marks
export const Tank: React.FC<{ x: number; y: number; s?: number; level: number; label?: string; c?: string }> = ({ x, y, s = 1, level, label, c = '#5FE0A8' }) => {
  const h = 420, ly = -h * clamp01(level)
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-h - 30} width={300} height={h + 30} rx={30} fill="#E8FBFF" opacity={0.7} stroke={INK} strokeWidth={6} />
    <clipPath id={`mcm-tank-${x}-${y}`}><rect x={-144} y={-h - 24} width={288} height={h + 20} rx={26} /></clipPath>
    <g clipPath={`url(#mcm-tank-${x}-${y})`}>
      <rect x={-150} y={ly - 4} width={300} height={-ly + 10} fill={c} />
      <path d={`M-150 ${ly} Q-75 ${ly - 14} 0 ${ly} T150 ${ly}`} fill={c} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, k) => { const by = -rnd(k, 3) * (-ly) ; return -ly > 30 ? <text key={k} x={-110 + rnd(k, 6) * 220} y={by - 10} fill="#FFFFFF" opacity={0.7} style={BB(30)}>$</text> : null })}
    </g>
    {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M150 ${-30 - k * 90} h24`} stroke={INK} strokeWidth={4} />)}
    <rect x={-170} y={-10} width={340} height={30} rx={8} fill="#8A8496" stroke={INK} strokeWidth={5} />
    {label && <g><rect x={-110} y={30} width={220} height={52} rx={10} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={68} textAnchor="middle" fill={INK} style={BB(38)}>{label}</text></g>}
  </g>
}
// # five LIMITS props
export const RuleBook: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={300} rx={12} fill={CORAL2} stroke={INK} strokeWidth={6} />
    <rect x={-104} y={-150} width={18} height={300} fill={CORAL} stroke={INK} strokeWidth={3} />
    <rect x={-70} y={-100} width={170} height={70} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} />
    <text x={15} y={-52} textAnchor="middle" fill={INK} style={BB(36)}>RULES</text>
    <path d="M-60 20 H90 M-60 56 H70 M-60 92 H80" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
    <path d="M100 150 V190 L114 178 L128 190 V150" fill={GOLD} stroke={INK} strokeWidth={3} />
  </g>
)
export const CapitalSafe: React.FC<{ x: number; y: number; s?: number; bars?: number }> = ({ x, y, s = 1, bars = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-260} width={300} height={260} rx={16} fill="#8A8496" stroke={INK} strokeWidth={6} />
    <rect x={-124} y={-234} width={248} height={208} rx={10} fill="#2A2438" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, k) => k < Math.round(bars * 6) ? <path key={k} d={`M${-96 + (k % 3) * 70} ${-50 - Math.floor(k / 3) * 46} l12 -36 h46 l12 36 Z`} fill={GOLD} stroke={INK} strokeWidth={4} /> : null)}
    <rect x={-80} y={-18} width={160} height={16} fill="#6A6478" />
  </g>
)
export const Ladder: React.FC<{ x: number; y: number; s?: number; wob?: number }> = ({ x, y, s = 1, wob = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${wob}) scale(${s})`}>
    <path d="M-60 0 L-40 -520 M60 0 L40 -520" stroke={WOOD} strokeWidth={18} strokeLinecap="round" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-58 + k * 2.4} ${-30 - k * 64} H${58 - k * 2.4}`} stroke={WOOD2} strokeWidth={12} strokeLinecap="round" />)}
  </g>
)
export const RiskFlag: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-4} y={-130} width={8} height={130} fill="#5A5468" />
    <path d="M4 -130 L90 -105 L4 -78 Z" fill={RED} stroke={INK} strokeWidth={4} />
    <text x={30} y={-92} fill="#FFFFFF" style={BB(26)}>!</text>
  </g>
)
// # tax box (ballot-style wooden box with slot)
export const TaxBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 -220 L170 -220 L150 0 L-150 0 Z" fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={-190} y={-250} width={380} height={40} rx={8} fill={WOODL} stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-238} width={160} height={16} rx={8} fill={INK} />
    <rect x={-100} y={-170} width={200} height={70} rx={10} fill={CREAM} stroke={INK} strokeWidth={4} />
    <text y={-120} textAnchor="middle" fill={INK} style={BB(50)}>TAXES</text>
  </g>
)
// # a government bond certificate (ribbon + seal)
export const Bond: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-170} y={-110} width={340} height={220} rx={8} fill="#FFF6DA" stroke={INK} strokeWidth={5} />
    <rect x={-154} y={-94} width={308} height={188} rx={6} fill="none" stroke={GOLD2} strokeWidth={5} strokeDasharray="14 8" />
    <text y={-40} textAnchor="middle" fill={INK} style={BB(46, 3)}>BOND</text>
    <path d="M-110 0 H110 M-90 30 H90" stroke="#D8C8A0" strokeWidth={8} strokeLinecap="round" />
    <circle cx={110} cy={70} r={30} fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M96 96 L90 130 L110 116 L130 130 L124 96" fill={CORAL2} stroke={INK} strokeWidth={3} />
  </g>
)
// # construction crane with a hanging beam
export const Crane: React.FC<{ x: number; y: number; s?: number; lift?: number }> = ({ x, y, s = 1, lift = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-20} y={-760} width={40} height={760} fill={GOLD} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M-20 ${-60 * k} L20 ${-60 * k - 60} M20 ${-60 * k} L-20 ${-60 * k - 60}`} stroke={INK} strokeWidth={3} />)}
    <rect x={-160} y={-800} width={560} height={36} fill={GOLD} stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-830} width={80} height={60} fill={CORAL} stroke={INK} strokeWidth={4} />
    <path d={`M340 -764 V${-560 + lift * -150}`} stroke={INK} strokeWidth={4} />
    <rect x={240} y={-560 - lift * 150} width={200} height={30} fill={CORAL2} stroke={INK} strokeWidth={4} />
  </g>
)
// # a bridge being built: deck grows with t
export const Bridge: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-500 120 Q0 40 500 120 V200 H-500 Z" fill="#7CC8F4" stroke={INK} strokeWidth={4} />
    {[-300, 0, 300].map((px) => <rect key={px} x={px - 30} y={-40} width={60} height={200} fill={SAND} stroke={INK} strokeWidth={5} />)}
    <rect x={-480} y={-60} width={960 * clamp01(t)} height={36} fill="#8A8496" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, k) => (k / 12) < t ? <path key={k} d={`M${-470 + k * 80} -60 L${-430 + k * 80} -130 L${-390 + k * 80} -60`} stroke={CORAL} strokeWidth={7} fill="none" /> : null)}
  </g>
)
// # salary envelope with a note sticking out
export const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <Banknote x={0} y={-40} s={0.7} r={-6} />
    <rect x={-90} y={-50} width={180} height={110} rx={8} fill="#FFF2D0" stroke={INK} strokeWidth={5} />
    <path d="M-90 -50 L0 20 L90 -50" stroke={INK} strokeWidth={4} fill="none" />
    <text y={46} textAnchor="middle" fill={CORAL2} style={BB(26)}>PAY</text>
  </g>
)
// # a wall calendar with months ticked off (ticks 0..12)
export const Calendar: React.FC<{ x: number; y: number; s?: number; ticks: number }> = ({ x, y, s = 1, ticks }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-180} width={340} height={360} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-170} y={-180} width={340} height={70} rx={14} fill={CORAL} stroke={INK} strokeWidth={6} />
    <text y={-132} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>REPAYMENTS</text>
    {Array.from({ length: 12 }, (_, k) => { const cx = -120 + (k % 4) * 80, cy = -70 + Math.floor(k / 4) * 80; return <g key={k}>
      <rect x={cx - 30} y={cy - 26} width={60} height={56} rx={8} fill="#F2EEF8" stroke={INK} strokeWidth={3} />
      {k < ticks && <path d={`M${cx - 16} ${cy} L${cx - 4} ${cy + 14} L${cx + 18} ${cy - 14}`} stroke={GREEN} strokeWidth={8} fill="none" strokeLinecap="round" />}
    </g> })}
  </g>
)
// # a small house (the thing you buy with the loan)
export const House: React.FC<{ x: number; y: number; s?: number; sold?: number }> = ({ x, y, s = 1, sold = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-260} width={400} height={260} fill={PEACH} stroke={INK} strokeWidth={6} />
    <path d="M-240 -250 L0 -440 L240 -250 Z" fill={CORAL2} stroke={INK} strokeWidth={6} />
    <rect x={120} y={-420} width={50} height={110} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={-150} y={-200} width={110} height={100} fill={SKY} stroke={INK} strokeWidth={5} /><path d="M-95 -200 V-100 M-150 -150 H-40" stroke={INK} strokeWidth={4} />
    <rect x={30} y={-170} width={100} height={170} fill={WOOD} stroke={INK} strokeWidth={5} /><circle cx={112} cy={-86} r={7} fill={GOLD} />
    <g transform="translate(-260 0)"><rect x={-6} y={-150} width={12} height={150} fill={WOOD2} stroke={INK} strokeWidth={3} />
      <g transform={`rotate(${lerp(0, -8, sold)})`}><rect x={-80} y={-210} width={160} height={70} rx={8} fill={sold > 0.5 ? GREEN : '#FFFFFF'} stroke={INK} strokeWidth={4} />
        <text y={-162} textAnchor="middle" fill={sold > 0.5 ? '#FFFFFF' : CORAL2} style={BB(40)}>{sold > 0.5 ? 'SOLD' : 'FOR SALE'}</text></g></g>
  </g>
)
// # a gate barrier (arm rotates down 0..1 closed)
export const Barrier: React.FC<{ x: number; y: number; s?: number; down: number; w?: number }> = ({ x, y, s = 1, down, w = 640 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-200} width={80} height={200} rx={10} fill={CORAL} stroke={INK} strokeWidth={5} />
    <g transform={`translate(0 -170) rotate(${lerp(-80, 0, clamp01(down))})`}>
      <rect x={0} y={-16} width={w} height={32} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.floor(w / 80) }, (_, k) => <rect key={k} x={20 + k * 80} y={-16} width={40} height={32} fill={RED} />)}
      <rect x={0} y={-16} width={w} height={32} rx={14} fill="none" stroke={INK} strokeWidth={5} />
    </g>
    <circle cx={0} cy={-170} r={22} fill={GOLD} stroke={INK} strokeWidth={4} />
  </g>
)
// # a keyboard (for the banker typing)
export const Keyboard: React.FC<{ x: number; y: number; s?: number; tap?: number }> = ({ x, y, s = 1, tap = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-30} width={300} height={60} rx={10} fill="#E4E0EC" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 24 }, (_, k) => <rect key={k} x={-138 + (k % 12) * 23} y={-22 + Math.floor(k / 12) * 22} width={18} height={16} rx={3} fill={k === tap ? GOLD : '#FFFFFF'} stroke={INK} strokeWidth={2} />)}
  </g>
)
// # a café napkin sketch (three buildings + arrows) for the ending
export const Napkin: React.FC<{ x: number; y: number; s?: number; r?: number; t?: number }> = ({ x, y, s = 1, r = 0, t = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-110} width={300} height={220} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <path d="M-150 -110 L-120 -90 M150 -110 L120 -90" stroke="#E4E0EC" strokeWidth={3} />
    <g opacity={clamp01(t * 3)}><path d="M-120 20 L-90 0 L-60 20 Z M-116 20 V60 H-64 V20" stroke={SKY2} strokeWidth={5} fill="none" /></g>
    <g opacity={clamp01(t * 3 - 1)}><path d="M-20 10 L10 -10 L40 10 Z M-16 10 V60 H36 V10" stroke={TEAL2} strokeWidth={5} fill="none" /></g>
    <g opacity={clamp01(t * 3 - 2)}><path d="M80 20 Q100 -10 120 20 M84 20 V60 H116 V20" stroke={CORAL2} strokeWidth={5} fill="none" /><path d="M-56 40 H-24 M44 40 H76" stroke={GOLD2} strokeWidth={5} strokeLinecap="round" /></g>
  </g>
)
