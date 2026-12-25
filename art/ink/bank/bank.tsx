// ============================================================
// INK SHORT — "The Bank Is Using Your Money" (owner-written script 2026-12-15, verbatim; topic from owner ref11).
// Job: temp/jobs/20261215-0258_the-bank-is-using-your-money
// Built to ref10's method (one continuous world revisited, label tags, red circles/arrows, picture bubbles, HUD chip):
//   • ONE bank: the outside (columns, steps) + the lobby (manager's desk, round vault, wall clock, two wall posters:
//     a small faded "SAVINGS 0.03%" and a big red "LOANS 7%" that the payoff circles).
//   • YOUR cash stack wears a red "YOURS" tag the whole video: into the vault → out to the stranger → back to you.
//   • HUD chip: YOU EARNED $0 → $3 vs BANK EARNED $0 → $700.
// Cast: you = hero, the bank manager = buyer look (suit), the borrower = worker look.
// Every cue is word-timed: at('s7', 4) = 5th word of sentence s7.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Stamp, Burst, Sparkles, Mark, popS, slamS, shake, keyed, clamp01, hash, lerp } from '../kit'
import { poseAt, walkPose, POSES } from '../you'
import { Actor } from '../cast'
import { Sun, Cloud, Tree, Calendar, FlyPage } from '../props'
import { Phone, PhoneHand } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const BANK_FRAMES = DATA.frames
const FEET = 1585
const SKIN = '#2B4470', SLEEVE = '#2AA8F2'
const GREEN = '#2E9A4E', MONEY = '#8FD18A', MONEY_D = '#5FA25A', MARBLE = '#EDE7DA'
const ease3 = (t: number) => 1 - (1 - clamp01(t)) ** 3
const T = (x: number, y: number, txt: string, size: number, col = INK, anchor: 'start' | 'middle' | 'end' = 'middle', font = 'Anton') =>
  <text x={x} y={y} textAnchor={anchor} fill={col} style={{ fontFamily: font, fontSize: size, fontWeight: font === 'Manrope' ? 800 : undefined }}>{txt}</text>

// ============================================================ ref10 markup kit
const Label: React.FC<{ x: number; y: number; text: string; k: number; tx?: number; ty?: number; r?: number; size?: number; col?: string }> = ({ x, y, text, k, tx, ty, r = -3, size = 30, col = INK }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.5 + 40
  return <g>
    {tx !== undefined && ty !== undefined && <path d={`M${x} ${y} L${lerp(x, tx, k)} ${lerp(y, ty, k)}`} stroke={INK} strokeWidth={3} />}
    {tx !== undefined && ty !== undefined && k >= 1 && <circle cx={tx} cy={ty} r={6} fill={INK} />}
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
      <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.56} rx={8} fill="#FFFFFF" {...ink(4)} />
      {T(0, size * 0.36, text, size, col)}
    </g>
  </g>
}
const RedRing: React.FC<{ x: number; y: number; rx: number; ry: number; p: number }> = ({ x, y, rx, ry, p }) => {
  if (p <= 0) return null
  const L = Math.PI * (rx + ry) * 1.15
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${L * clamp01(p)} ${L}`} transform={`rotate(-8 ${x} ${y})`} />
}
const RedArrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; bend?: number }> = ({ x1, y1, x2, y2, p, bend = 80 }) => {
  if (p <= 0) return null
  const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2
  const q = clamp01(p), ex = lerp(lerp(x1, mx, q), lerp(mx, x2, q), q), ey = lerp(lerp(y1, my, q), lerp(my, y2, q), q)
  const cx = lerp(x1, mx, q), cy = lerp(y1, my, q)
  const a = Math.atan2(ey - cy, ex - cx)
  return <g>
    <path d={`M${x1} ${y1} Q${cx} ${cy} ${ex} ${ey}`} stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" />
    {q > 0.9 && <path d={`M${ex} ${ey} l${-30 * Math.cos(a - 0.5)} ${-30 * Math.sin(a - 0.5)} M${ex} ${ey} l${-30 * Math.cos(a + 0.5)} ${-30 * Math.sin(a + 0.5)}`} stroke={RED} strokeWidth={7} strokeLinecap="round" />}
  </g>
}
const Bubble: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tail?: number; children?: React.ReactNode }> = ({ x, y, k, w = 300, h = 100, tail = -1, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${tail * 30} ${h / 2 - 4} L${tail * 70} ${h / 2 + 46} L${tail * 80} ${h / 2 - 4}Z`} fill="#FFFFFF" {...ink(4)} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#FFFFFF" {...ink()} />
    {children}
  </g>
)
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tx?: number; children?: React.ReactNode }> = ({ x, y, k, w = 380, h = 230, tx = -0.35, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={w * tx} cy={h * 0.72} r={14} fill="#FFFFFF" {...ink(4)} />
    <circle cx={w * tx * 0.7} cy={h * 0.56} r={22} fill="#FFFFFF" {...ink(4)} />
    {[[-w * 0.3, -h * 0.05, h * 0.42], [-w * 0.05, -h * 0.25, h * 0.45], [w * 0.26, -h * 0.08, h * 0.42], [0, h * 0.14, h * 0.42]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" {...ink()} />)}
    {[[-w * 0.3, -h * 0.05, h * 0.42 - 6], [-w * 0.05, -h * 0.25, h * 0.45 - 6], [w * 0.26, -h * 0.08, h * 0.42 - 6], [0, h * 0.14, h * 0.42 - 6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" />)}
    {children}
  </g>
)
const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 30 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={C.gold} {...ink(4)} /><circle r={r * 0.72} fill="none" stroke={C.goldD} strokeWidth={Math.max(2, r * 0.08)} />
    <text x={0} y={r * 0.32} textAnchor="middle" fill={C.goldD} style={{ fontFamily: 'Anton', fontSize: r * 0.9 }}>$</text>
  </g>
)
const Tag: React.FC<{ x: number; y: number; text: string; k: number; r?: number; col?: string; w?: number; size?: number }> = ({ x, y, text, k, r = -8, col = RED, w = 220, size = 52 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <path d={`M${-w / 2} -40 H${w / 2 - 10} L${w / 2 + 28} 0 L${w / 2 - 10} 40 H${-w / 2}Z`} fill={col} {...ink()} />
    <circle cx={w / 2 - 6} cy={0} r={8} fill="#FFFFFF" {...ink(3)} />
    {T(-12, size * 0.36, text, size, '#FFFFFF')}
  </g>
)

// ============================================================ objects
// # YOUR cash stack: bundled bills + paper band + the red "YOURS" tag on a string (it follows the stack everywhere)
const Stack: React.FC<{ x: number; y: number; s?: number; r?: number; tag?: boolean; extra?: number }> = ({ x, y, s = 1, r = 0, tag = true, extra = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill="#00000022" />
    {Array.from({ length: 6 + extra }, (_, i) => <rect key={i} x={-110 + (i % 2) * 4} y={-18 - i * 16} width={220} height={22} rx={4} fill={i % 2 ? MONEY : '#A6DC9A'} stroke={INK} strokeWidth={3} />)}
    <rect x={-110} y={-36 - (5 + extra) * 16} width={220} height={60} rx={6} fill={MONEY} {...ink(4)} />
    <circle cx={0} cy={-6 - (5 + extra) * 16} r={20} fill="#C9E8B5" {...ink(3)} />
    <rect x={-22} y={-40 - (5 + extra) * 16} width={44} height={(6 + extra) * 16 + 40} fill="#F3E9D2" stroke={INK} strokeWidth={3} />
    {T(0, -8 - (5 + extra) * 16 + 30, '$10K', 18)}
    {tag && <g><path d={`M100 ${-20 - (5 + extra) * 16} q40 10 60 50`} stroke={INK} strokeWidth={3} fill="none" />
      <g transform={`translate(170 ${30 - (5 + extra) * 16}) rotate(14)`}><path d="M-10 -26 H70 L90 0 L70 26 H-10Z" fill={RED} {...ink(4)} /><circle cx={0} cy={0} r={6} fill="#FFFFFF" {...ink(2)} />{T(42, 12, 'YOURS', 30, '#FFFFFF')}</g></g>}
  </g>
)
const Bills3: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <g key={i} transform={`rotate(${(i - 1) * 14}) translate(${(i - 1) * 30} 0)`}><rect x={-90} y={-44} width={180} height={88} rx={6} fill={MONEY} {...ink(4)} /><circle r={24} fill="#C9E8B5" {...ink(3)} />{T(-66, -12, '1', 26)}{T(66, 36, '1', 26)}</g>)}
  </g>
)
// # vault door: closed wheel or swung open showing shelves of cash
const Vault: React.FC<{ x: number; y: number; open: number; f: number; children?: React.ReactNode }> = ({ x, y, open, f, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-300} y={-300} width={600} height={600} rx={20} fill="#9AA5B2" {...ink()} />
    <circle r={250} fill="#5A6472" {...ink()} />
    {/* # inside: shelves with stacks */}
    <g opacity={clamp01(open * 1.5)}>
      <circle r={230} fill="#2F3B46" />
      {[-120, 0, 120].map((sy) => <g key={sy}><rect x={-200} y={sy + 50} width={400} height={12} fill="#9AA5B2" />
        {[-150, -70, 10, 90].map((sx) => Math.abs(sx) < 190 - Math.abs(sy) * 0.5 ? <rect key={sx} x={sx} y={sy + 8} width={60} height={42} rx={4} fill={MONEY} stroke={INK} strokeWidth={2} /> : null)}</g>)}
      {children}
    </g>
    {/* # the door swinging (scaleX) */}
    <g transform={`translate(${-250 * open} 0) scale(${1 - open * 0.75} 1)`}>
      <circle r={240} fill="#C9CED6" {...ink()} />
      <circle r={200} fill="none" stroke="#9AA5B2" strokeWidth={12} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos(i * Math.PI / 6) * 220} cy={Math.sin(i * Math.PI / 6) * 220} r={10} fill="#868B84" />)}
      <g transform={`rotate(${f * (open > 0 && open < 1 ? 6 : 0)})`}>
        <circle r={60} fill="#868B84" {...ink(4)} />
        {[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-120 0 H120" stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
        <circle r={22} fill={INK} />
      </g>
    </g>
  </g>
)
const Handset: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-180} width={180} height={360} rx={32} fill="#23262E" {...ink()} /><rect x={-76} y={-160} width={152} height={320} rx={20} fill="#7FC4F2" />
  </g>
)

// ============================================================ WORLD: the bank — OUTSIDE (x -500..1700)
const Outside: React.FC<{ f: number; children?: React.ReactNode; dusk?: boolean }> = ({ f, children, dusk }) => <g>
  <defs><linearGradient id="bkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#FF9F6B' : '#8FD0F5'} /><stop offset="1" stopColor={dusk ? '#FFE2B0' : '#E4F5FB'} /></linearGradient></defs>
  <rect x={-800} y={0} width={3200} height={1600} fill="url(#bkSky)" />
  <Sun x={dusk ? 1200 : 1350} y={dusk ? 860 : 360} f={f} s={1.1} />
  <Cloud x={-100 + (f * 0.3) % 200} y={300} s={1} /><Cloud x={900} y={240} s={0.8} />
  {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-800 + i * 240} y={760 - hash(i + 2) * 240} width={200} height={900} fill={dusk ? '#D49884' : '#B9D3E6'} />)}
  {/* # the bank: pediment, frieze, 6 columns, steps, doors */}
  <g>
    <path d="M-60 640 L540 380 L1140 640Z" fill={MARBLE} {...ink()} />
    <circle cx={540} cy={560} r={50} fill={C.gold} {...ink(4)} />{T(540, 580, '$', 60, C.goldD)}
    <rect x={-60} y={640} width={1200} height={110} fill={MARBLE} {...ink()} />
    {T(540, 720, 'FIRST CITY BANK', 78)}
    <rect x={-30} y={750} width={1140} height={600} fill="#E2DACB" {...ink()} />
    {[30, 220, 410, 670, 860, 1050].map((cx) => <g key={cx}><rect x={cx - 40} y={750} width={80} height={600} fill={MARBLE} {...ink(4)} />{[0, 1, 2, 3].map((l) => <path key={l} d={`M${cx - 24 + l * 16} 770 V1330`} stroke="#D6CDBB" strokeWidth={4} />)}<rect x={cx - 56} y={750} width={112} height={26} fill={MARBLE} {...ink(3)} /></g>)}
    <rect x={460} y={1020} width={160} height={330} fill="#3A2518" {...ink(4)} /><path d="M540 1020 V1350" stroke={INK} strokeWidth={4} /><circle cx={525} cy={1190} r={7} fill={C.gold} /><circle cx={555} cy={1190} r={7} fill={C.gold} />
    {[0, 1, 2].map((i) => <rect key={i} x={-80 - i * 30} y={1350 + i * 50} width={1240 + i * 60} height={50} fill={i % 2 ? '#E2DACB' : MARBLE} {...ink(4)} />)}
  </g>
  <rect x={-800} y={1500} width={3200} height={130} fill={C.walk} {...ink()} />
  <rect x={-800} y={1630} width={3200} height={700} fill={C.road} {...ink()} />
  {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-800 + i * 220} y={1820} width={120} height={16} fill={C.roadLine} />)}
  <Tree x={-300} y={1530} s={0.8} f={f} /><Tree x={1400} y={1530} s={0.8} f={f} />
  {children}
</g>

// ============================================================ WORLD: the bank — LOBBY (x -600..2400)
// # posters: small faded SAVINGS 0.03% (x 150, y 660) and big red LOANS 7% (x 1380, y 640). Vault at (1950, 1150).
const Lobby: React.FC<{ f: number; vaultOpen?: number; inVault?: React.ReactNode; children?: React.ReactNode }> = ({ f, vaultOpen = 0, inVault, children }) => <g>
  <rect x={-800} y={0} width={3400} height={1500} fill={MARBLE} />
  {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={-760 + i * 300} y={0} width={70} height={1500} fill="#E2DACB" stroke="#D6CDBB" strokeWidth={4} /></g>)}
  <rect x={-800} y={330} width={3400} height={30} fill="#D6CDBB" />
  {/* # wall clock */}
  <g transform="translate(760 520)"><circle r={70} fill="#FFFFFF" {...ink()} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -58 V-48" stroke={INK} strokeWidth={4} />)}
    <path transform={`rotate(${f * 0.5})`} d="M0 0 V-46" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path transform={`rotate(${f * 0.04})`} d="M0 0 V-30" stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
  {/* # SAVINGS poster: small and pale */}
  <g transform="translate(330 700)"><rect x={-130} y={-120} width={260} height={240} rx={8} fill="#F6F3EC" {...ink(4)} />{T(0, -50, 'SAVINGS', 36, '#9AA0A8')}{T(0, 30, '0.03%', 64, '#9AA0A8')}{T(0, 80, 'interest', 24, '#B4BFCC', 'middle', 'Manrope')}</g>
  {/* # LOANS poster: big and bold */}
  <g transform="translate(1380 660)"><rect x={-200} y={-200} width={400} height={400} rx={10} fill={RED} {...ink()} />{T(0, -90, 'LOANS', 70, '#FFFFFF')}{T(0, 60, '7%', 170, '#FFFFFF')}{T(0, 140, 'apply today!', 30, '#FFD9D9', 'middle', 'Manrope')}</g>
  {/* # entrance glass door (left) */}
  <g transform="translate(-420 1500)"><rect x={-150} y={-560} width={300} height={560} fill="#CFE8F2" opacity={0.85} {...ink()} /><path d="M0 -560 V0" stroke={INK} strokeWidth={6} /><path d="M-120 -520 L-60 -380 M30 -520 L90 -380" stroke="#FFFFFF" strokeWidth={8} opacity={0.7} /></g>
  {/* # vault */}
  <Vault x={1950} y={1150} open={vaultOpen} f={f}>{inVault}</Vault>
  {/* # floor: checker marble */}
  <rect x={-800} y={1500} width={3400} height={900} fill="#D9D2C2" {...ink()} />
  {Array.from({ length: 34 }, (_, i) => Array.from({ length: 5 }, (_, r) => (i + r) % 2 ? <rect key={`${i}-${r}`} x={-800 + i * 100 - r * 20} y={1500 + r * 90} width={100} height={90} fill="#C9C1AF" /> : null))}
  {/* # rope barriers */}
  {[180, 420].map((px) => <g key={px} transform={`translate(${px} 1560)`}><rect x={-12} y={-150} width={24} height={150} fill={C.gold} {...ink(3)} /><circle cx={0} cy={-158} r={16} fill={C.gold} {...ink(3)} /></g>)}
  <path d="M190 1420 Q300 1480 410 1420" stroke="#B02A33" strokeWidth={12} fill="none" />
  {/* # plant */}
  <g transform="translate(2350 1500)"><path d="M-50 0 L-60 -120 H60 L50 0Z" fill="#C9935A" {...ink()} />{[-40, 0, 40].map((lx, i) => <ellipse key={i} cx={lx} cy={-190 - (i % 2) * 30} rx={34} ry={80} fill="#5FBF6A" transform={`rotate(${lx / 2 + Math.sin(f / 30 + i) * 3} ${lx} -120)`} {...ink(4)} />)}</g>
  {children}
</g>
// # manager's desk (front) at x 1100: nameplate, computer, pen cup (draw after the people behind it)
const Desk: React.FC<{ x: number; y?: number }> = ({ x, y = 1560 }) => <g transform={`translate(${x} ${y})`}>
  <rect x={-260} y={-230} width={520} height={40} rx={8} fill="#7A4E2D" {...ink()} />
  <rect x={-240} y={-190} width={480} height={190} fill="#8C5E33" {...ink()} />
  <rect x={-200} y={-160} width={180} height={130} rx={6} fill="#7A4E2D" {...ink(3)} /><rect x={20} y={-160} width={180} height={130} rx={6} fill="#7A4E2D" {...ink(3)} />
  <g transform="translate(-130 -300)"><rect x={-70} y={-50} width={140} height={100} rx={8} fill="#2F3B46" {...ink(4)} /><rect x={-60} y={-40} width={120} height={70} fill="#7FC4F2" /><path d="M0 50 V70 M-30 70 H30" stroke={INK} strokeWidth={8} /></g>
  <g transform="translate(120 -262)"><rect x={-90} y={-30} width={180} height={50} rx={6} fill="#F3E9D2" {...ink(4)} /><rect x={-90} y={-30} width={180} height={14} fill={C.gold} />{T(0, 12, 'MANAGER', 26)}</g>
  <g transform="translate(220 -270)"><rect x={-18} y={-30} width={36} height={40} rx={6} fill="#3E8FE0" {...ink(3)} /><path d="M-8 -30 L-14 -60 M6 -30 L10 -62" stroke={INK} strokeWidth={4} /></g>
</g>

// ============================================================ HUD (screen space): YOU EARNED vs BANK EARNED
const Hud: React.FC<{ f: number }> = ({ f }) => {
  if (f < at('s3', 6) || f >= at('s16')) return null
  const you = f >= at('s14') ? 3 : 0
  const showBank = f >= at('s9', 6)
  const bank = f >= at('s10', 10) ? 700 : 0
  const pulse = [at('s14'), at('s10', 10)].some((t) => f >= t && f < t + 8)
  return <g transform={`translate(1040 470) scale(${pulse ? 1.85 : 1.7})`}>
    <rect x={-210} y={-24} width={220} height={showBank ? 76 : 40} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    {T(-198, 4, 'YOU EARNED', 15, '#6B6A64', 'start', 'Manrope')}{T(0, 6, `$${you}`, 22, you ? GREEN : '#9AA0A8', 'end', 'Manrope')}
    {showBank && <g>{T(-198, 40, 'BANK EARNED', 15, '#6B6A64', 'start', 'Manrope')}{T(0, 42, `$${bank}`, 22, bank ? RED : '#9AA0A8', 'end', 'Manrope')}</g>}
  </g>
}

// ============================================================ shots
// s1 a — "You walk into your bank": outside FIRST CITY BANK, you climb the steps with your cash stack under your arm
const S1a: InkShot = ({ f }) => {
  const hx = keyed(f, [[0, 120], [at('s1', 5), 470]]), hy = keyed(f, [[0, 1640], [at('s1', 3), 1640], [at('s1', 5), 1400]])
  return <Cam x={keyed(f, [[0, 480], [at('s1', 5), 540]])} y={keyed(f, [[0, 1200], [at('s1', 5), 1120]])} z={keyed(f, [[0, 0.82], [at('s1', 5), 0.9]])}>
    <Outside f={f}>
      <Actor look="fanA" pose={walkPose(f + 9)} face="neutral" x={1300 - (f * 3) % 600} y={1640} s={0.82} f={f} seed={21} flip />
      <Actor look="hero" pose={walkPose(f)} face="smile" x={hx} y={hy} s={0.9} f={f} seed={1}
        held={(h) => <Stack x={h.r[0] + 10} y={h.r[1] + 30} s={0.38} tag={false} />} />
    </Outside>
    <Label x={540} y={880} text="YOUR BANK" k={popS(f, at('s1', 3))} tx={540} ty={760} />
  </Cam>
}
// s1 b — "and deposit ten thousand dollars": inside at the manager's desk, you set the stack down; it gets its tag
const S1b: InkShot = ({ f }) => {
  const dep = at('s1', 6), ten = at('s1', 7)
  return <Cam x={keyed(f, [[dep, 980], [at('s2'), 1020]])} y={1180} z={keyed(f, [[dep, 1.0], [at('s2'), 1.06]])}>
    <Lobby f={f}>
      <Actor look="buyer" pose={POSES.present} face="smile" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="hero" pose={f < ten ? POSES.hold : POSES.present} face="smile" x={780} y={FEET + 20} s={0.95} f={f} seed={1} lookDir={1} />
      {f >= ten ? <Stack x={1040} y={1330} s={0.6} /> : <Stack x={keyed(f, [[dep, 860], [ten, 1040]])} y={keyed(f, [[dep, 1180], [ten, 1330]])} s={0.6} tag={false} />}
    </Lobby>
    <Tag x={760} y={960} text="$10,000" k={popS(f, ten)} w={240} r={-6} />
  </Cam>
}
// s2 — "Don't worry, it's perfectly safe with us, says the bank manager.": the manager pats your stack, carries it
//      to the big round vault, it swings open, your stack goes onto a shelf; label BANK MANAGER on "manager"
const S2: InkShot = ({ f }) => {
  const safe = at('s2', 3), mgr = at('s2', 10)
  const open = clamp01((f - at('s2', 4)) / 14)
  const carry = clamp01((f - at('s2', 2)) / 40)
  const mx = lerp(1180, 1700, ease3(carry))
  return <Cam x={keyed(f, [[at('s2'), 1100], [at('s2', 5), 1560]], ease3)} y={1160} z={keyed(f, [[at('s2'), 1.0], [at('s2', 5), 0.92]])}>
    <Lobby f={f} vaultOpen={open} inVault={carry >= 1 ? <Stack x={0} y={40} s={0.5} /> : null}>
      <Desk x={1100} />
      <Actor look="buyer" pose={carry > 0 && carry < 1 ? walkPose(f) : POSES.hold} face="smile" x={mx} y={FEET} s={0.9} f={f} seed={2}
        held={(h) => carry < 1 ? <Stack x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) + 10} s={0.45} /> : null} />
    </Lobby>
    <Bubble x={1500} y={900} k={popS(f, safe)} w={220} h={150} tail={-1}>
      {/* # picture bubble: a padlock with a check */}
      <rect x={-50} y={-20} width={100} height={80} rx={12} fill={C.gold} {...ink(4)} /><path d="M-30 -20 V-46 Q0 -86 30 -46 V-20" stroke={INK} strokeWidth={10} fill="none" />
      <path d="M-18 20 L-4 34 L22 4" stroke={GREEN} strokeWidth={9} fill="none" strokeLinecap="round" />
    </Bubble>
    <Label x={1700} y={1820} text="BANK MANAGER" k={popS(f, mgr)} tx={mx} ty={1600} r={3} />
  </Cam>
}
// s3 — "You'll earn zero point zero three percent interest.": back at the desk the manager slides over a tiny slip;
//      you lean in with a magnifying glass to read "0.03%"; the pale SAVINGS poster behind gets circled
const S3: InkShot = ({ f }) => {
  const pct = at('s3', 2)
  return <Cam x={keyed(f, [[at('s3'), 800], [at('s3', 6), 760]])} y={keyed(f, [[at('s3'), 1160], [at('s3', 6), 1120]])} z={keyed(f, [[at('s3'), 0.9], [at('s3', 6), 0.95]])}>
    <Lobby f={f}>
      <Actor look="buyer" pose={POSES.present} face="smile" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="hero" pose={POSES.holdUp} face="neutral" x={760} y={FEET + 20} s={0.95} f={f} seed={1} lookDir={1}
        held={(h) => <g transform={`translate(${h.r[0]} ${h.r[1] - 20})`}><circle r={46} fill="#CFE8F2" opacity={0.7} stroke={INK} strokeWidth={8} /><path d="M30 30 L80 80" stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>} />
    </Lobby>
    <g transform={`translate(900 1300) rotate(-6) scale(${popS(f, at('s3', 1))})`}><rect x={-70} y={-40} width={140} height={80} rx={4} fill="#FFFFFF" {...ink(3)} />{T(0, -8, 'INTEREST', 16, '#6B6A64', 'middle', 'Manrope')}{T(0, 26, '0.03%', 30)}</g>
    <RedRing x={330} y={720} rx={170} ry={150} p={(f - pct - 4) / 10} />
    <Label x={600} y={930} text="TINY" k={popS(f, at('s3', 6))} tx={430} ty={780} r={-6} col={RED} />
  </Cam>
}
// s4 — "Sweet, you say, and you walk out happy.": out the door and down the steps, thumbs up, little hop + sparkles
const S4: InkShot = ({ f }) => {
  const sw = at('s4'), out = at('s4', 5)
  const hx = keyed(f, [[out, 470], [at('s5'), 120]]), hy = keyed(f, [[out, 1400], [out + 18, 1640]])
  return <Cam x={keyed(f, [[sw, 520], [at('s5'), 420]])} y={1180} z={0.9}>
    <Outside f={f}>
      <Actor look="hero" pose={f < out ? POSES.thumbs : walkPose(f)} face="grin" x={hx} y={hy - (f >= out ? Math.abs(Math.sin(f / 4)) * 14 : 0)} s={0.9} f={f} seed={1} flip />
    </Outside>
    <Bubble x={760} y={880} k={popS(f, sw)} w={240} h={96} tail={-1}>{T(0, 18, 'SWEET!', 56)}</Bubble>
    <Sparkles x={hx} y={hy - 300} f={f} at={sw} spread={120} n={5} />
  </Cam>
}
// s5 — "Five minutes later, someone else walks in.": lobby, the wall clock spins 5 minutes; the glass door swings and a
//      worried borrower walks in clutching a folder
const S5: InkShot = ({ f }) => {
  const t0 = at('s5'), walks = at('s5', 5)
  const bx = keyed(f, [[walks - 10, -420], [at('s6'), 120]])
  return <Cam x={keyed(f, [[t0, 760], [walks, 300]], ease3)} y={keyed(f, [[t0, 900], [walks, 1180]], ease3)} z={keyed(f, [[t0, 1.3], [walks, 0.96]], ease3)}>
    <Lobby f={f}>
      <g transform="translate(760 520)"><path transform={`rotate(${(f - t0) * 18})`} d="M0 0 V-46" stroke={RED} strokeWidth={6} strokeLinecap="round" /></g>
      <Desk x={1100} />
      {f >= walks - 10 && <Actor look="worker" pose={walkPose(f)} face="worried" x={bx} y={FEET} s={0.9} f={f} seed={3}
        held={(h) => <rect x={h.r[0] - 30} y={h.r[1] - 10} width={70} height={90} rx={4} fill="#F2C94C" stroke={INK} strokeWidth={3} />} />}
    </Lobby>
    <g transform={`translate(700 680) scale(${popS(f, t0 + 2)})`}><rect x={-140} y={-34} width={280} height={68} rx={34} fill={INK} />{T(0, 18, '+5 MINUTES', 40, '#FFFFFF')}</g>
    <Label x={-100} y={1060} text="SOMEONE ELSE" k={popS(f, at('s5', 3))} tx={bx} ty={1200} r={-3} />
  </Cam>
}
// s6 — "He needs a ten thousand dollar loan.": at the manager's desk; his thought bubble shows a graduation cap + a bill
//      pile; LOAN APPLICATION form with "$10,000"
const S6: InkShot = ({ f }) => {
  const loan = at('s6', 6)
  return <Cam x={1000} y={1150} z={keyed(f, [[at('s6'), 1.0], [loan, 1.06]])}>
    <Lobby f={f}>
      <Actor look="buyer" pose={POSES.idle} face="neutral" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="worker" pose={POSES.present} face="worried" x={780} y={FEET + 20} s={0.95} f={f} seed={3} lookDir={1} />
    </Lobby>
    <Thought x={640} y={820} k={popS(f, at('s6', 1))} w={360} h={220} tx={0.1}>
      <path d="M-120 -30 L-60 -60 L0 -30 L-60 0Z" fill={INK} /><path d="M-90 -18 V14 Q-60 30 -30 14 V-18" fill={INK} /><path d="M0 -30 V10" stroke={C.gold} strokeWidth={5} />
      {[0, 1, 2].map((i) => <rect key={i} x={30 + i * 14} y={-50 + i * 20} width={90} height={50} rx={4} fill="#FFD9D9" stroke={INK} strokeWidth={3} />)}
    </Thought>
    <g transform={`translate(1000 1300) rotate(4) scale(${popS(f, at('s6', 3))})`}><rect x={-120} y={-80} width={240} height={160} rx={6} fill="#FFFFFF" {...ink(4)} />{T(0, -40, 'LOAN APPLICATION', 20)}{[0, 1].map((l) => <path key={l} d={`M-90 ${-10 + l * 26} h180`} stroke="#B4BFCC" strokeWidth={5} />)}{T(0, 64, '$10,000', 40, RED)}</g>
  </Cam>
}
// s7 — "The bank manager says, what a coincidence. The bank just happens to have ten thousand dollars.": the manager
//      grins, walks to the vault, it swings open... and he takes out YOUR stack (the red YOURS tag swinging)
const S7: InkShot = ({ f }) => {
  const coin = at('s7', 6), has = at('s7', 10)
  const open = clamp01((f - at('s7', 8)) / 12)
  const walk = clamp01((f - at('s7', 7)) / 22)
  const mx = lerp(1180, 1720, ease3(walk))
  const taken = f >= at('s7', 13)
  return <Cam x={keyed(f, [[at('s7'), 1100], [at('s7', 8), 1620]], ease3)} y={1160} z={keyed(f, [[at('s7'), 1.02], [at('s7', 8), 0.94], [at('s7', 15), 1.02]])}>
    <Lobby f={f} vaultOpen={open} inVault={!taken ? <Stack x={0} y={40} s={0.5} /> : null}>
      <Desk x={1100} />
      <Actor look="worker" pose={POSES.idle} face="worried" x={780} y={FEET + 20} s={0.95} f={f} seed={3} lookDir={1} />
      <Actor look="buyer" pose={walk > 0 && walk < 1 ? walkPose(f) : taken ? POSES.holdUp : POSES.present} face="grin" x={mx} y={FEET} s={0.9} f={f} seed={2}
        held={(h) => taken ? <Stack x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 10} s={0.45} r={Math.sin(f / 4) * 4} /> : null} />
    </Lobby>
    <Bubble x={1560} y={860} k={popS(f, at('s7', 4))} w={420} h={100} tail={1}>{T(0, 18, 'WHAT A COINCIDENCE!', 42)}</Bubble>
    <Sparkles x={1950} y={1150} f={f} at={has} spread={220} n={6} />
    <Mark x={780} y={1000} k={popS(f, coin)} ch="?" />
  </Cam>
}
// s8 — "Yours.": hard push-in on the stack in his hands: the red YOURS tag circled, everything else darkens, slam
const S8: InkShot = ({ f }) => {
  const t0 = at('s8')
  return <Cam x={1820} y={1220} z={keyed(f, [[t0, 1.1], [t0 + 6, 1.7]], ease3)} sx={shake(f, t0, 6).x}>
    <Lobby f={f} vaultOpen={1}>
      <Actor look="buyer" pose={POSES.holdUp} face="grin" x={1720} y={FEET} s={0.9} f={f} seed={2}
        held={(h) => <Stack x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 10} s={0.45} />} />
    </Lobby>
    <rect x={-800} y={0} width={3400} height={2400} fill={INK} opacity={0.35 * clamp01((f - t0) / 6)} />
    <RedRing x={1780} y={1140} rx={140} ry={90} p={(f - t0 - 2) / 8} />
    <Slam x={1800} y={1420} text="YOURS" k={slamS(f, t0 + 2)} size={110} />
  </Cam>
}
// s9 — "They lend it to him at seven percent.": the manager hands YOUR stack across the desk to the borrower; he signs;
//      the big red LOANS 7% poster on the wall gets circled + an arrow to the deal
const S9: InkShot = ({ f }) => {
  const lend = at('s9', 1), pct = at('s9', 6)
  const pass = clamp01((f - lend) / 14)
  return <Cam x={keyed(f, [[at('s9'), 1000], [pct, 1180]])} y={keyed(f, [[at('s9'), 1160], [pct, 1060]])} z={keyed(f, [[at('s9'), 1.0], [pct, 0.94]])}>
    <Lobby f={f}>
      <Actor look="buyer" pose={POSES.present} face="grin" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="worker" pose={pass >= 1 ? POSES.hold : POSES.present} face={pass >= 1 ? 'smile' : 'worried'} x={780} y={FEET + 20} s={0.95} f={f} seed={3} lookDir={1} />
      <Stack x={lerp(1120, 860, ease3(pass))} y={lerp(1330, 1300, pass) - Math.sin(pass * Math.PI) * 80} s={0.55} />
    </Lobby>
    <RedRing x={1380} y={660} rx={240} ry={230} p={(f - pct) / 10} />
    <RedArrow x1={1260} y1={880} x2={960} y2={1220} p={(f - pct - 6) / 8} bend={-40} />
  </Cam>
}
// s10 — "A year later, he pays back the ten thousand, plus seven hundred dollars in interest.": (halftone wipe) the
//       wall calendar flips a year; the borrower comes back with YOUR stack + a $700 pile; the manager catches it
const S10: InkShot = ({ f }) => {
  const yr = at('s10', 1), back = at('s10', 4), plus = at('s10', 10)
  return <Cam x={keyed(f, [[at('s10'), 760], [back, 1000]])} y={keyed(f, [[at('s10'), 900], [back, 1150]], ease3)} z={keyed(f, [[at('s10'), 1.3], [back, 1.0]], ease3)}>
    <Lobby f={f}>
      <Calendar x={760} y={700} s={1.1} top="NEXT YEAR" big={f >= yr + 10 ? 'DEC' : 'JAN'} />
      {f >= yr && f < yr + 14 && <FlyPage x={760 + (f - yr) * 30} y={700 - (f - yr) * 20} r={(f - yr) * 10} s={1.1} />}
      <Actor look="buyer" pose={f >= plus ? POSES.cash : POSES.present} face="grin" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="worker" pose={POSES.present} face="neutral" x={780} y={FEET + 20} s={0.95} f={f} seed={3} lookDir={1} />
      {f >= back && <Stack x={1000} y={1330} s={0.55} />}
      {f >= plus && Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${1190 + (i % 4) * 40} ${1330 - Math.floor(i / 4) * 30 - (1 - popS(f, plus + i * 2)) * 120})`}><rect x={-40} y={-14} width={80} height={28} rx={3} fill={MONEY} stroke={INK} strokeWidth={3} /></g>)}
    </Lobby>
    <Tag x={1300} y={1150} text="+$700" k={popS(f, plus)} w={200} r={6} />
    <Label x={900} y={1100} text="YOUR $10,000" k={popS(f, back + 4)} tx={1000} ty={1250} r={-4} />
  </Cam>
}
// s11 — "Then you come back for your money.": the glass door swings, you walk back in, waving, cheerful
const S11: InkShot = ({ f }) => {
  const hx = keyed(f, [[at('s11'), -420], [at('s12'), 600]])
  return <Cam x={keyed(f, [[at('s11'), 200], [at('s12'), 760]])} y={1170} z={0.96}>
    <Lobby f={f}>
      <Actor look="buyer" pose={POSES.idle} face="smile" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="hero" pose={f > at('s11', 4) ? POSES.wave : walkPose(f)} face="grin" x={hx} y={FEET} s={0.95} f={f} seed={1} />
    </Lobby>
    <Label x={hx} y={1000} text="YOU" k={popS(f, at('s11', 1))} tx={hx} ty={1130} />
  </Cam>
}
// s12 — "Of course. Perfectly safe, just like you left it.": the manager places YOUR stack back on the desk, smiling,
//       patting it; the YOURS tag still on; a "just like you left it" ✓
const S12: InkShot = ({ f }) => {
  const safe = at('s12', 2)
  return <Cam x={980} y={1160} z={keyed(f, [[at('s12'), 1.0], [at('s13'), 1.08]])}>
    <Lobby f={f}>
      <Actor look="buyer" pose={POSES.present} face="grin" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="hero" pose={POSES.idle} face="smile" x={780} y={FEET + 20} s={0.95} f={f} seed={1} lookDir={1} />
      <Stack x={1040} y={1330 - (1 - popS(f, at('s12'))) * 60} s={0.6} />
    </Lobby>
    <Bubble x={1300} y={980} k={popS(f, safe)} w={200} h={130} tail={-1}><circle r={44} fill={GREEN} {...ink(4)} /><path d="M-20 0 L-6 16 L24 -18" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Bubble>
  </Cam>
}
// s13 — "Oh, and here's your interest.": the manager pats his pockets, pulls something tiny out, holds it out to you
const S13: InkShot = ({ f }) => {
  return <Cam x={keyed(f, [[at('s13'), 980], [at('s14'), 1000]])} y={keyed(f, [[at('s13'), 1160], [at('s14'), 1100]])} z={keyed(f, [[at('s13'), 1.06], [at('s14'), 1.2]])}>
    <Lobby f={f}>
      <Actor look="buyer" pose={f >= at('s13', 2) ? POSES.present : POSES.shrug} face="grin" x={1180} y={1500} s={0.88} f={f} seed={2} flip />
      <Desk x={1100} />
      <Actor look="hero" pose={POSES.idle} face="smile" x={780} y={FEET + 20} s={0.95} f={f} seed={1} lookDir={1} />
      <Stack x={1040} y={1330} s={0.6} />
    </Lobby>
    <Label x={1260} y={920} text="YOUR INTEREST" k={popS(f, at('s13', 4))} tx={1120} ty={1100} r={4} />
  </Cam>
}
// s14 — "Three dollars.": close-up of your open palm: three crumpled one-dollar bills; a fly buzzes; $3 slam
const S14: InkShot = ({ f }) => {
  const t0 = at('s14')
  return <Cam x={540} y={1150} z={1.0} sx={shake(f, t0, 4).x}>
    <Lobby f={f} />
    <rect x={-800} y={0} width={3400} height={2400} fill="#FFFFFF" opacity={0.25} />
    {/* # palm from the bottom */}
    <g transform="translate(540 1500)">
      <rect x={-120} y={120} width={240} height={700} rx={70} fill={SLEEVE} {...ink()} />
      <ellipse cx={0} cy={40} rx={200} ry={150} fill={SKIN} {...ink()} />
      {[-150, -70, 10, 90].map((fx, i) => <rect key={fx} x={fx} y={-170 + (i === 0 ? 60 : 0)} width={60} height={170} rx={30} fill={SKIN} {...ink(4)} />)}
    </g>
    <g transform={`translate(540 ${1460 - (1 - popS(f, t0)) * 120})`}><Bills3 x={0} y={0} s={0.9} /></g>
    {/* # fly */}
    <g transform={`translate(${540 + Math.sin(f / 3) * 160} ${1150 + Math.cos(f / 4) * 80})`}><ellipse rx={12} ry={9} fill={INK} /><ellipse cx={-6} cy={-12} rx={9} ry={6} fill="#CFE8F2" opacity={0.8} /><ellipse cx={6} cy={-12} rx={9} ry={6} fill="#CFE8F2" opacity={0.8} /></g>
    <Slam x={540} y={950} text="$3" k={slamS(f, t0 + 2)} size={220} />
  </Cam>
}
// s15 — "The bank made seven hundred dollars with your money. You made three.": SPLIT SCREEN: top = the manager sitting
//       on a growing pile of cash (+$700), bottom = you holding three bills (+$3); the two posters labelled
const S15: InkShot = ({ f }) => {
  const made = at('s15', 3), three = at('s15', 11)
  return <Cam x={540} y={1150} z={1.0}>
    {/* # top half: bank */}
    <rect x={-600} y={0} width={2400} height={1150} fill={MARBLE} />
    <g transform="translate(220 840) scale(0.7)"><rect x={-200} y={-200} width={400} height={400} rx={10} fill={RED} {...ink()} />{T(0, -90, 'LOANS', 70, '#FFFFFF')}{T(0, 60, '7%', 170, '#FFFFFF')}</g>
    {Array.from({ length: 14 }, (_, i) => { const k = popS(f, made + i * 2); return k > 0 ? <rect key={i} x={560 + (i % 5) * 80 - Math.floor(i / 5) * 40} y={1100 - Math.floor(i / 5) * 40} width={110} height={40} rx={4} fill={MONEY} stroke={INK} strokeWidth={3} transform={`rotate(${(hash(i) - 0.5) * 10} ${600 + (i % 5) * 80} 1100)`} /> : null })}
    <Actor look="buyer" pose={POSES.cheer} face="grin" x={780} y={1110} s={0.62} f={f} seed={2} />
    <Tag x={440} y={1000} text="+$700" k={popS(f, made + 4)} w={220} />
    <rect x={-600} y={1150} width={2400} height={16} fill={INK} />
    {/* # bottom half: you */}
    <rect x={-600} y={1166} width={2400} height={1300} fill="#F3E2C7" />
    <g transform="translate(200 1600)"><rect x={-130} y={-120} width={260} height={240} rx={8} fill="#F6F3EC" {...ink(4)} />{T(0, -50, 'SAVINGS', 36, '#9AA0A8')}{T(0, 30, '0.03%', 64, '#9AA0A8')}</g>
    <Actor look="hero" pose={POSES.holdUp} face="sad" x={700} y={2040} s={0.62} f={f} seed={1}
      held={(h) => <Bills3 x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 20} s={0.35} />} />
    <Tag x={900} y={1350} text="+$3" k={popS(f, three)} w={140} col={GREEN} />
  </Cam>
}
// s16 — "That's how banks get rich. They don't grow with their own money. They grow with yours.": pull back outside:
//       a line of customers carries cash stacks IN the left door (YOUR SAVINGS), loans go OUT the right side (7%);
//       the bank grows a new floor on "grow"; a red arrow from the customers' stacks into the vault
const S16: InkShot = ({ f }) => {
  const rich = at('s16', 4), own = at('s16', 10), yours = at('s16', 15)
  const grow = ease3((f - at('s16', 13)) / 20)
  return <Cam x={540} y={keyed(f, [[at('s16'), 1160], [yours, 1060]])} z={keyed(f, [[at('s16'), 0.86], [yours, 0.8]])}>
    <Outside f={f}>
      {/* # extra floor rising on top */}
      {grow > 0 && <g transform={`translate(0 ${(1 - grow) * 200})`}><rect x={-20} y={180} width={1120} height={200} fill={MARBLE} {...ink()} />{[60, 260, 460, 660, 860].map((wx) => <rect key={wx} x={wx} y={220} width={140} height={110} fill="#CFE8F2" {...ink(3)} />)}</g>}
      {/* # customers walking IN with stacks (left) */}
      {Array.from({ length: 4 }, (_, i) => { const x = -500 + ((f * 4 + i * 260) % 900)
        return <Actor key={i} look={['fanA', 'htGuestB', 'pubA', 'fanB'][i]} pose={walkPose(f + i * 5)} face="smile" x={x} y={1640} s={0.72} f={f} seed={50 + i}
          held={(h) => <Stack x={h.r[0] + 10} y={h.r[1] + 30} s={0.28} tag={false} />} /> })}
      {/* # loan cash going OUT (right): bills flying off */}
      {Array.from({ length: 6 }, (_, i) => { const t = ((f + i * 10) % 60) / 60; return <rect key={i} x={680 + t * 700} y={1200 - Math.sin(t * Math.PI) * 300} width={80} height={36} rx={4} fill={MONEY} stroke={INK} strokeWidth={3} transform={`rotate(${t * 180} ${720 + t * 700} 1218)`} /> })}
    </Outside>
    <Label x={180} y={1380} text="YOUR SAVINGS: 0.03%" k={popS(f, at('s16', 2))} r={-3} size={44} />
    <Label x={920} y={1000} text="LOANS: 7%" k={popS(f, rich)} r={4} col={RED} size={52} />
    <RedArrow x1={-300} y1={1480} x2={480} y2={1180} p={(f - yours) / 8} bend={-120} />
    <NoMoney f={f} at={own} />
  </Cam>
}
// # "their own money" beat: an empty wallet labelled BANK'S OWN with a red X
const NoMoney: React.FC<{ f: number; at: number }> = ({ f, at: a }) => {
  const k = popS(f, a)
  if (k <= 0 || f > a + 40) return null
  return <g transform={`translate(540 900) scale(${k})`}><rect x={-110} y={-70} width={220} height={140} rx={16} fill="#7A4E2D" {...ink()} /><rect x={-110} y={-70} width={220} height={40} rx={10} fill="#5A3A28" />{T(0, 40, "BANK'S OWN", 28, '#FFFFFF')}
    <path d="M-120 -100 L120 100 M120 -100 L-120 100" stroke={RED} strokeWidth={14} strokeLinecap="round" /></g>
}
// s17 a — "So keep enough in the bank for emergencies,": at home: you drop part of your stack into a jar EMERGENCY FUND
// s17 b — "and move the rest to a high-yield account or an investment that actually works for you": phone POV: Move
//          money → HIGH-YIELD SAVINGS / INVESTMENTS, toggle, a line chart climbs and coins multiply on "works for you"
const S17a: InkShot = ({ f }) => {
  const keep = at('s17', 1), em = at('s17', 7)
  const fill = clamp01((f - keep) / 30)
  return <Cam x={600} y={1160} z={keyed(f, [[at('s17'), 0.98], [em, 1.04]])}>
    <rect x={-600} y={0} width={2400} height={1500} fill="#F3E2C7" />
    <rect x={600} y={480} width={480} height={440} rx={10} fill="#BFE6FF" {...ink()} /><Sun x={900} y={620} f={f} s={0.8} /><path d="M840 480 V920 M600 700 H1080" stroke={INK} strokeWidth={8} />
    <rect x={-600} y={1500} width={2400} height={900} fill="#B48A64" {...ink()} />
    <g transform="translate(760 1500)"><rect x={-360} y={-260} width={720} height={36} rx={10} fill={C.wood} {...ink()} /><path d="M-320 -224 V0 M320 -224 V0" stroke={INK} strokeWidth={14} /></g>
    {/* # emergency jar */}
    <g transform="translate(900 1240)"><path d="M-90 -250 H90 V-14 Q90 0 76 0 H-76 Q-90 0 -90 -14Z" fill="#E6F4FB" {...ink()} />
      {fill > 0 && <rect x={-82} y={-8 - 200 * fill} width={164} height={200 * fill} fill={MONEY} opacity={0.9} />}
      <rect x={-104} y={-284} width={208} height={40} rx={10} fill="#9AA5B2" {...ink(4)} /><rect x={-80} y={-170} width={160} height={50} rx={8} fill="#FFFFFF" {...ink(3)} />{T(0, -134, 'EMERGENCY', 28, RED)}</g>
    <Stack x={560} y={1240} s={0.55} tag={false} extra={-2} />
    <Actor look="hero" pose={POSES.point} face="smile" x={240} y={FEET} s={0.92} f={f} seed={1} lookDir={1} />
    <Label x={600} y={1000} text="KEEP ENOUGH" k={popS(f, at('s17', 2))} tx={820} ty={1080} col={GREEN} />
  </Cam>
}
const S17b: InkShot = ({ f }) => {
  const move = at('s17', 9), hy = at('s17', 14), inv = at('s17', 18), works = at('s17', 21)
  const on = clamp01((f - move - 4) / 6)
  const chart = clamp01((f - works) / 30)
  return <Cam x={540} y={1100} z={keyed(f, [[move, 1.0], [works, 1.08]])}>
    <rect x={-600} y={0} width={2400} height={2400} fill="#DDF1DC" />
    <rect x={-600} y={0} width={2400} height={2400} fill="url(#ht)" opacity={0.05} />
    <PhoneHand x={540} y={1100} sleeve={SLEEVE} skin={SKIN}>
      <Phone x={540} y={1100} s={1.25} title="Move money">
        {T(-120, -190, 'Move the rest to:', 26, INK, 'start', 'Manrope')}
        <g transform={`translate(0 -110) scale(${popS(f, hy)})`}><rect x={-130} y={-40} width={260} height={80} rx={14} fill="#FFFFFF" stroke={f >= hy ? GREEN : '#B4BFCC'} strokeWidth={5} />{T(-110, -6, 'High-yield savings', 22, INK, 'start', 'Manrope')}{T(-110, 24, 'earns for you', 18, GREEN, 'start', 'Manrope')}</g>
        <g transform={`translate(0 -14) scale(${popS(f, inv)})`}><rect x={-130} y={-40} width={260} height={80} rx={14} fill="#FFFFFF" stroke={f >= inv ? GREEN : '#B4BFCC'} strokeWidth={5} />{T(-110, -6, 'Investments', 22, INK, 'start', 'Manrope')}{T(-110, 24, 'grows over time', 18, GREEN, 'start', 'Manrope')}</g>
        {/* # chart climbs on "works for you" */}
        <g transform="translate(0 110)"><rect x={-130} y={-60} width={260} height={120} rx={12} fill="#F2F1EC" />
          <path d={`M-110 40 ${Array.from({ length: 12 }, (_, i) => `L${-110 + i * 20} ${40 - Math.pow(i / 11, 1.6) * 90 * chart - Math.sin(i) * 4}`).join(' ')}`} stroke={GREEN} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        <g transform="translate(0 220)"><rect x={-120} y={-36} width={240} height={72} rx={36} fill={on > 0.5 ? GREEN : RED} {...ink(4)} />{T(0, 14, on > 0.5 ? 'MOVED ✓' : 'MOVE', 34, '#FFFFFF')}</g>
      </Phone>
    </PhoneHand>
    {f >= works && Array.from({ length: 6 }, (_, i) => { const t = clamp01((f - works - i * 4) / 18); return t > 0 ? <Coin key={i} x={540 + Math.cos(i * 1.05) * 380 * t} y={1100 + Math.sin(i * 1.05) * 300 * t - 120 * t} r={30} /> : null })}
    <Sparkles x={540} y={1220} f={f} at={works} spread={240} n={6} />
  </Cam>
}
// s18 — CTA (own scene): outside the bank at sunset; FOLLOW button tapped → FOLLOWING ✓, coins burst
const S18: InkShot = ({ f }) => {
  const t0 = at('s18'), tap = at('s18', 2)
  const tapped = f >= tap + 6
  return <Cam x={540} y={keyed(f, [[t0, 1180], [tap + 30, 1140]])} z={keyed(f, [[t0, 0.86], [tap + 30, 0.9]])}>
    <Outside f={f} dusk>
      <Actor look="hero" pose={poseAt(f, [[t0, 'wave'], [at('s18', 1), 'point']])} face="grin" x={200} y={1640} s={0.95} f={f} seed={1} />
    </Outside>
    <g transform={`translate(640 1150) scale(${popS(f, t0 + 2) * (f >= tap && f < tap + 6 ? 0.92 : 1)})`}>
      <rect x={-230} y={-80} width={460} height={160} rx={80} fill={tapped ? '#FFFFFF' : RED} {...ink()} />
      {T(0, 28, tapped ? 'FOLLOWING ✓' : 'FOLLOW', tapped ? 66 : 84, tapped ? INK : '#FFFFFF')}
    </g>
    {f >= tap - 8 && f < tap + 16 && <g transform={`translate(${720 + clamp01((tap - f) / 8) * 120} ${1240 + clamp01((tap - f) / 8) * 160})`}><ellipse rx={40} ry={56} fill={SKIN} {...ink(5)} /></g>}
    <Sparkles x={640} y={1150} f={f} at={tap + 6} spread={240} n={8} />
    {tapped && Array.from({ length: 8 }, (_, i) => { const t = clamp01((f - tap - 6) / 22), a = (i / 8) * Math.PI * 2
      return <g key={i} opacity={1 - t}><Coin x={640 + Math.cos(a) * 320 * t} y={1150 + Math.sin(a) * 220 * t - 60 * t} r={24} /></g> })}
  </Cam>
}

const withHud = (S: InkShot): InkShot => (p) => <g><S {...p} /><Hud f={p.f} /></g>
const SHOTS: [number, InkShot][] = ([
  [0, S1a], [at('s1', 6), S1b], [at('s2'), S2], [at('s3'), S3], [at('s4'), S4], [at('s5'), S5], [at('s6'), S6], [at('s7'), S7],
  [at('s8'), S8], [at('s9'), S9], [at('s10'), S10], [at('s11'), S11], [at('s12'), S12], [at('s13'), S13], [at('s14'), S14],
  [at('s15'), S15], [at('s16'), S16], [at('s17'), S17a], [at('s17', 8), S17b], [at('s18'), S18],
] as [number, InkShot][]).map(([fr, S]) => [fr, withHud(S)])

type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [at('s1', 3), 'pop', 0.3], [at('s1', 6), 'swish', 0.3], [at('s1', 7), 'thump', 0.35], [at('s1', 7) + 2, 'cash', 0.35],
  [at('s2'), 'swish', 0.3], [at('s2', 3), 'softpop', 0.35], [at('s2', 4), 'click', 0.4], [at('s2', 4) + 6, 'thud', 0.3], [at('s2', 10), 'pop', 0.3],
  [at('s3'), 'swish', 0.3], [at('s3', 1), 'softpop', 0.3], [at('s3', 2), 'tick', 0.3], [at('s3', 6), 'pop', 0.3],
  [at('s4'), 'pop', 0.35], [at('s4'), 'chime', 0.3], [at('s4', 5), 'whoosh', 0.3],
  [at('s5'), 'swish', 0.3], ...Array.from({ length: 5 }, (_, i): Sfx => [at('s5') + i * 4, 'tick', 0.25]), [at('s5', 5), 'whoosh', 0.3], [at('s5', 3), 'pop', 0.3],
  [at('s6'), 'swish', 0.3], [at('s6', 1), 'softpop', 0.3], [at('s6', 3), 'pop', 0.3],
  [at('s7'), 'swish', 0.3], [at('s7', 4), 'pop', 0.35], [at('s7', 8), 'click', 0.4], [at('s7', 10), 'chime', 0.35],
  [at('s8'), 'impact', 0.5], [at('s8') + 2, 'thud', 0.4],
  [at('s9'), 'swish', 0.3], [at('s9', 1), 'whoosh', 0.3], [at('s9', 6), 'pop', 0.35],
  [at('s10') - 2, 'riser', 0.3], [at('s10', 1), 'flutter', 0.4], [at('s10', 4), 'thump', 0.35], ...Array.from({ length: 7 }, (_, i): Sfx => [at('s10', 10) + i * 2, 'coin', 0.2]), [at('s10', 10), 'cash', 0.4],
  [at('s11'), 'whoosh', 0.3], [at('s11', 1), 'pop', 0.3],
  [at('s12'), 'thump', 0.35], [at('s12', 2), 'ding', 0.35],
  [at('s13'), 'swish', 0.3], [at('s13', 4), 'pop', 0.3],
  [at('s14'), 'impact', 0.45], [at('s14') + 4, 'softpop', 0.3],
  [at('s15'), 'swish', 0.3], ...Array.from({ length: 7 }, (_, i): Sfx => [at('s15', 3) + i * 4, 'coin', 0.2]), [at('s15', 3) + 4, 'cash', 0.4], [at('s15', 11), 'softpop', 0.35],
  [at('s16'), 'whoosh', 0.35], [at('s16', 4), 'pop', 0.3], [at('s16', 10), 'crack', 0.35], [at('s16', 13), 'riser', 0.3], [at('s16', 15), 'impact', 0.4],
  [at('s17'), 'swish', 0.3], [at('s17', 1), 'coin', 0.3], [at('s17', 2), 'pop', 0.3],
  [at('s17', 8), 'swish', 0.3], [at('s17', 9), 'click', 0.45], [at('s17', 14), 'pop', 0.3], [at('s17', 18), 'pop', 0.3], [at('s17', 21), 'chime', 0.4],
  [at('s18'), 'whoosh', 0.35], [at('s18') + 2, 'pop', 0.45], [at('s18', 2), 'click', 0.5], [at('s18', 2) + 6, 'ding', 0.5], [at('s18', 2) + 8, 'cash', 0.4],
]

export const InkBank = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at('s10')],
})
void Stamp; void Burst; void Handset
