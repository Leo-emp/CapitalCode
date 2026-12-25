// ============================================================
// "5 Signs You're Doing Well With Money" (job 20261209-0126), 9:16 Short, ~52 s.
// NEW short-reel format from the viral research (research/references/viral_short/NOTES.md + owner refs):
// ONE stage for the whole reel (a bright living room), no title cards; things pop in IN PLACE on their word,
// every line acted out literally; first frame = hero's face big + a 5-word sign; ends on a comment question.
// Animations finish before the next line (owner 2026-12-08); no pre-roll on pops.
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { Check, XMark, Sparkle, MoneyTree, Zzz } from '../goals25/props'
import { P, beat, S, pop, spring } from '../goals25/kit'
import { NumBadge } from '../heropay/sets'
import { BB, INK, GOLD, GREEN } from '../invest1208/props'

const FL = 1440            // # feet line in this room
const H = 1.45             // # hero size
const RED = '#E5484D', CREAM = '#FFF8EC', PAPER = '#FFFFFF', MINT = '#7FD8B4'
const ease = (f: number, a: number, d: number) => clamp01((f - a) / d)
// # progress that ends ~10 frames before the next line, so every animation finishes on screen
const fin = (f: number, a: number, b: number, pad = 10) => clamp01((f - a) / Math.max(6, b - pad - a))

// ------------------------------------------------------------ the one stage: a sunny living room
// # night (0..1) darkens the window and lights the lamp for "while you sleep"
export const Lounge: React.FC<{ t: number; night?: number }> = ({ t, night = 0 }) => (
  <g>
    <defs>
      <linearGradient id="sg-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9CF" /><stop offset="1" stopColor="#FFD2A8" /></linearGradient>
      <linearGradient id="sg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC8FF" /><stop offset="1" stopColor="#CFEFFF" /></linearGradient>
      <linearGradient id="sg-nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E2A5A" /><stop offset="1" stopColor="#3E4C8A" /></linearGradient>
      <radialGradient id="sg-lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFE9A8" stopOpacity={0.75} /><stop offset="1" stopColor="#FFE9A8" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={FL} fill="url(#sg-wall)" />
    {/* # soft wallpaper stripes */}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130 + 30} y={0} width={40} height={FL} fill="#FFFFFF" opacity={0.18} />)}
    {/* # window (left) with clouds by day, moon and stars by night */}
    <g transform="translate(70 230)">
      <rect x={-16} y={-16} width={392} height={472} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <rect x={0} y={0} width={360} height={440} fill="url(#sg-sky)" />
      <rect x={0} y={0} width={360} height={440} fill="url(#sg-nsky)" opacity={night} />
      <g opacity={1 - night}>
        <circle cx={270} cy={90} r={46} fill="#FFE27A" />
        <g transform={`translate(${60 + ((t * 0.4) % 80)} 150)`}><ellipse cx={0} cy={0} rx={60} ry={24} fill="#FFFFFF" /><ellipse cx={40} cy={-14} rx={40} ry={22} fill="#FFFFFF" /></g>
        <path d="M0 360 Q90 300 180 350 T360 330 V440 H0 Z" fill="#8FD18A" />
      </g>
      <g opacity={night}>
        <circle cx={250} cy={100} r={40} fill="#FFF4C8" /><circle cx={268} cy={88} r={36} fill="#2A3770" />
        {[[50, 60], [120, 140], [310, 210], [80, 250], [200, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i % 2) * 2} fill="#FFF4C8" />)}
      </g>
      <rect x={172} y={0} width={16} height={440} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={0} y={212} width={360} height={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-30} y={440} width={420} height={26} rx={8} fill="#F2E2CC" stroke={INK} strokeWidth={6} />
    </g>
    {/* # picture frames + shelf (right) */}
    <g transform="translate(640 220)">
      <rect x={0} y={0} width={150} height={120} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M14 104 L60 50 L90 80 L110 60 L136 104 Z" fill="#7FCF9A" /><circle cx={112} cy={34} r={14} fill="#FFC94D" />
      <rect x={190} y={20} width={120} height={150} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={250} cy={80} r={34} fill="#FF9DB0" /><rect x={214} y={120} width={72} height={30} rx={10} fill="#8FC8FF" />
    </g>
    <rect x={630} y={470} width={400} height={22} rx={6} fill="#C98A54" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={650 + i * 34} y={380 - (i % 2) * 14} width={28} height={90 + (i % 2) * 14} rx={4} fill={['#FF7A6A', '#6AB4F4', '#FFC94D', '#7FCF9A'][i]} stroke={INK} strokeWidth={4} />)}
    <g transform="translate(900 400)"><path d="M-40 70 L-30 0 H30 L40 70 Z" fill="#FFB86A" stroke={INK} strokeWidth={5} /><path d="M0 0 C-50 -60 -20 -90 0 -40 C10 -100 50 -70 0 0" fill="#5DBB7A" stroke={INK} strokeWidth={4} /></g>
    {/* # floor lamp (glows at night) */}
    <g transform="translate(560 0)">
      <circle cx={0} cy={760} r={260} fill="url(#sg-lamp)" opacity={night} />
      <rect x={-6} y={760} width={12} height={FL - 760} fill="#5A4A3A" />
      <ellipse cx={0} cy={FL} rx={60} ry={12} fill="#5A4A3A" />
      <path d="M-70 760 L-46 680 H46 L70 760 Z" fill={night > 0.5 ? '#FFE9A8' : '#FFF3DE'} stroke={INK} strokeWidth={6} />
    </g>
    {/* # sofa (right, low) */}
    <g transform="translate(650 1250)">
      <rect x={0} y={0} width={400} height={120} rx={36} fill="#5AA9E6" stroke={INK} strokeWidth={8} />
      <rect x={-20} y={90} width={440} height={110} rx={30} fill="#4A97D4" stroke={INK} strokeWidth={8} />
      <rect x={40} y={60} width={150} height={60} rx={20} fill="#FFC94D" stroke={INK} strokeWidth={6} />
      <rect x={20} y={196} width={20} height={0} />
    </g>
    {/* # floor + rug */}
    <rect x={0} y={FL} width={1080} height={1920 - FL} fill="#D9A06A" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={FL + i * 80} width={1080} height={4} fill="#B97E48" opacity={0.5} />)}
    <rect x={0} y={FL - 6} width={1080} height={14} fill="#C98A54" stroke={INK} strokeWidth={5} />
    <ellipse cx={420} cy={FL + 60} rx={380} ry={50} fill="#FF9DB0" opacity={0.55} stroke={INK} strokeWidth={4} />
    <rect x={0} y={0} width={1080} height={FL} fill="#0A1030" opacity={night * 0.28} />
  </g>
)

// ------------------------------------------------------------ props drawn for this reel
const Paper: React.FC<{ x: number; y: number; w: number; h: number; r?: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, w, h, r = 0, s = 1, o = 1, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={14} fill="#000" opacity={0.12} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={PAPER} stroke={INK} strokeWidth={7} />
    {children}
  </g>
)
const Stamp: React.FC<{ x: number; y: number; t: string; k: number; col?: string; r?: number; size?: number }> = ({ x, y, t, k, col = GREEN, r = -12, size = 64 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.6 - 0.6 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <rect x={-(t.length * size * 0.3 + 26)} y={-size * 0.72} width={t.length * size * 0.6 + 52} height={size * 1.4} rx={12} fill="none" stroke={col} strokeWidth={10} />
    <text y={size * 0.36} textAnchor="middle" fill={col} style={BB(size)}>{t}</text>
  </g>
)
const Tag: React.FC<{ x: number; y: number; t: string; k: number; col?: string; ink?: string; size?: number }> = ({ x, y, t, k, col = '#FFFFFF', ink = INK, size = 54 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <rect x={-(t.length * size * 0.27 + 28)} y={-size * 0.72} width={t.length * size * 0.54 + 56} height={size * 1.34} rx={size * 0.4} fill={col} stroke={INK} strokeWidth={7} />
    <text y={size * 0.34} textAnchor="middle" fill={ink} style={BB(size)}>{t}</text>
  </g>
)
// # a stack of green notes (n bills high)
export const Cash: React.FC<{ x: number; y: number; n: number; w?: number; o?: number }> = ({ x, y, n, w = 150, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x} ${y - i * 22})`}>
    <rect x={-w / 2} y={-20} width={w} height={22} rx={4} fill={i % 2 ? '#8FD49A' : '#7CC889'} stroke={INK} strokeWidth={4} />
    <rect x={-10} y={-20} width={20} height={22} fill="#F2F7E8" stroke={INK} strokeWidth={2} /></g>)}</g>
)
export const Coin: React.FC<{ x: number; y: number; r?: number; t?: string; o?: number }> = ({ x, y, r = 30, t, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r} fill={GOLD} stroke={INK} strokeWidth={5} /><circle r={r * 0.7} fill="none" stroke="#E09A1A" strokeWidth={4} />
    {t && <text y={r * 0.34} textAnchor="middle" fill="#8A5A10" style={BB(r * 0.9)}>{t}</text>}</g>
)
// # the emergency jar on the shelf
const SafetyJar: React.FC<{ x: number; y: number; fill: number }> = ({ x, y, fill }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-150} width={140} height={150} rx={24} fill="#DFF3FF" opacity={0.9} stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-150 + 150 * (1 - fill)} width={124} height={146 * fill} rx={18} fill="#8FD49A" />
    <rect x={-78} y={-176} width={156} height={34} rx={10} fill="#C98A54" stroke={INK} strokeWidth={6} />
  </g>
)
// # a big credit card
export const Card: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-210} y={-130} width={420} height={260} rx={28} fill="#5B6CFF" stroke={INK} strokeWidth={8} />
    <rect x={-210} y={-70} width={420} height={44} fill="#2E3AA8" />
    <rect x={-170} y={0} width={70} height={52} rx={10} fill={GOLD} stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-170 + i * 86} y={80} width={66} height={14} rx={7} fill="#FFFFFF" opacity={0.8} />)}
  </g>
)
// # the interest gremlin: a little red monster with a fork and an empty plate
const Gremlin: React.FC<{ x: number; y: number; t: number; sad: number; s?: number }> = ({ x, y, t, sad, s = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t / 5) * 6 * (1 - sad)}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={110} ry={16} fill="#000" opacity={0.15} />
    <path d="M-70 0 C-90 -120 -40 -190 0 -190 C40 -190 90 -120 70 0 Z" fill={RED} stroke={INK} strokeWidth={7} />
    <path d="M-40 -180 L-60 -240 L-20 -196 M40 -180 L60 -240 L20 -196" fill={RED} stroke={INK} strokeWidth={6} />
    <circle cx={-26} cy={-120} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={26} cy={-120} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <circle cx={-26} cy={-114 + sad * 6} r={8} fill={INK} /><circle cx={26} cy={-114 + sad * 6} r={8} fill={INK} />
    <path d={sad > 0.5 ? 'M-26 -64 Q0 -84 26 -64' : 'M-30 -76 Q0 -46 30 -76'} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <g transform="translate(96 -70)"><rect x={-6} y={-90} width={12} height={130} rx={6} fill="#B8C0CC" stroke={INK} strokeWidth={4} /><path d="M-20 -90 V-130 M0 -90 V-136 M20 -90 V-130" stroke="#B8C0CC" strokeWidth={8} strokeLinecap="round" /></g>
    <g transform="translate(-30 -30)"><ellipse cx={0} cy={0} rx={80} ry={22} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-4} rx={56} ry={12} fill="#EEF2F6" /></g>
  </g>
)
// # spending buckets for "where your money went": rent / food / car / fun as drawn icons
const Bucket: React.FC<{ x: number; y: number; kind: number; fill: number; k: number }> = ({ x, y, kind, fill, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k)})`}>
    <path d="M-70 -110 H70 L56 0 H-56 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d={`M${-70 + 14 * (1 - fill)} ${-110 * fill} H${70 - 14 * (1 - fill)} L56 0 H-56 Z`} fill={GOLD} opacity={0.9} />
    <g transform="translate(0 -170)">
      {kind === 0 && <g><path d="M-40 10 L0 -30 L40 10 V40 H-40 Z" fill="#FF8A6A" stroke={INK} strokeWidth={5} /><rect x={-10} y={14} width={20} height={26} fill="#6A3A22" /></g>}
      {kind === 1 && <g><path d="M-44 -20 H44 L32 30 H-32 Z" fill="#7FCF9A" stroke={INK} strokeWidth={5} /><circle cx={-20} cy={42} r={8} fill={INK} /><circle cx={20} cy={42} r={8} fill={INK} /><circle cx={-6} cy={-30} r={12} fill="#FF7A6A" stroke={INK} strokeWidth={3} /></g>}
      {kind === 2 && <g><rect x={-50} y={-6} width={100} height={30} rx={10} fill="#6AB4F4" stroke={INK} strokeWidth={5} /><path d="M-30 -6 L-16 -30 H18 L32 -6" fill="#BFE3FF" stroke={INK} strokeWidth={5} /><circle cx={-28} cy={28} r={11} fill={INK} /><circle cx={28} cy={28} r={11} fill={INK} /></g>}
      {kind === 3 && <g><path d="M-34 -30 H34 L24 40 H-24 Z" fill="#FF6A6A" stroke={INK} strokeWidth={5} /><path d="M-34 -30 H34" stroke="#FFFFFF" strokeWidth={8} />{[-20, 0, 20].map((d) => <circle key={d} cx={d} cy={-38} r={12} fill="#FFF4C8" stroke={INK} strokeWidth={3} />)}</g>}
    </g>
  </g>
)
export const Magnifier: React.FC<{ x: number; y: number; s?: number; r?: number; glint?: number }> = ({ x, y, s = 1, r = -20, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-14} y={70} width={28} height={130} rx={12} fill="#8A5A2A" stroke={INK} strokeWidth={6} />
    <circle r={80} fill="#DFF3FF" opacity={0.6} stroke={INK} strokeWidth={10} />
    <path d="M-40 -30 Q-30 -54 -4 -60" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
    {glint > 0 && glint < 1 && <Sparkle x={50} y={-50} k={glint} r={70} />}
  </g>
)
// # paycheck envelope
const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number; label?: string }> = ({ x, y, s = 1, r = 0, open = 0, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-95} width={300} height={190} rx={14} fill="#FFF3DE" stroke={INK} strokeWidth={7} />
    <path d={`M-150 -95 L0 ${-95 + 110 * (1 - open * 2)} L150 -95`} fill="#FFE2B8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {label && <text y={66} textAnchor="middle" fill={INK} style={BB(40)}>{label}</text>}
  </g>
)
// # pot for the investing plant
const Pot: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M-90 -110 H90 L70 0 H-70 Z" fill="#FF9B5A" stroke={INK} strokeWidth={7} /><rect x={-100} y={-130} width={200} height={34} rx={10} fill="#FFB27A" stroke={INK} strokeWidth={7} /></g>
)
// # balance scale for own vs owe
const Scale: React.FC<{ x: number; y: number; tip: number; left: React.ReactNode; right: React.ReactNode }> = ({ x, y, tip, left, right }) => {
  const a = tip * 12, dy = Math.sin((a * Math.PI) / 180) * 260
  return <g transform={`translate(${x} ${y})`}>
    <path d="M-80 300 H80 L40 260 H-40 Z" fill="#C98A54" stroke={INK} strokeWidth={6} />
    <rect x={-12} y={-20} width={24} height={290} fill="#C98A54" stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${-a})`}><rect x={-280} y={-34} width={560} height={22} rx={10} fill="#E0B27A" stroke={INK} strokeWidth={6} /></g>
    <circle cx={0} cy={-24} r={20} fill={GOLD} stroke={INK} strokeWidth={5} />
    {[[-260, dy, left], [260, -dy, right]].map(([px, py, kids], i) => <g key={i} transform={`translate(${px} ${py as number})`}>
      <path d="M0 -24 L-80 120 M0 -24 L80 120" stroke={INK} strokeWidth={4} />
      <path d="M-110 120 H110 Q90 170 0 170 Q-90 170 -110 120 Z" fill="#FFE2B8" stroke={INK} strokeWidth={6} />
      <g transform="translate(0 112)">{kids as React.ReactNode}</g>
    </g>)}
  </g>
}
const UpArrow: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y + (1 - Math.min(1, k)) * 80}) scale(${s})`} opacity={Math.min(1, k)}>
    <path d="M0 -150 L110 -20 H46 V120 H-46 V-20 H-110 Z" fill={GREEN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  </g>
)
const Bubble: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k)})`}>
    <path d="M-170 -110 H170 Q200 -110 200 -80 V60 Q200 90 170 90 H-40 L-100 150 L-90 90 H-170 Q-200 90 -200 60 V-80 Q-200 -110 -170 -110 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 70} cy={-10} r={22} fill={i === 1 ? GOLD : '#C9D2DE'} stroke={INK} strokeWidth={4} />)}
  </g>
)

// ============================================================ HOOK (s1): WIDE shot of the whole room (owner 2026-12-10: no close-up opener)
// # the big sign hangs from the ceiling on two ropes (readable from frame 0); on "five" five gold coins rain into a
// # jackpot pile; on "doing well" a party popper bursts; on "doesn't feel like it" a rain cloud parks over YOU only
const SigHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), five = c('s1:five'), well = c('s1:well'), even = c('s1:even'), feel = c('s1:feel')
  const pose = act(f, [[s1, 'present', 'smiling'], [well, 'celebrate', 'smiling'], [even, 'shrug', 'worried'], [feel, 'scratchHead', 'thinking']])
  const cloud = pop(f, even, 10)
  const since = f - s1 // # the sign swings once as it lands, then settles (no endless sway)
  const sway = -6 * Math.cos(since / 5) * (1 - ease(f, s1, 45))
  const HX = 330 // # hero x
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Lounge t={f} />
    {/* # the sign on ropes, swinging gently */}
    <g transform={`translate(540 150) rotate(${sway})`}>
      <path d="M-230 -160 V40 M230 -160 V40" stroke="#8A5A2A" strokeWidth={8} />
      <g transform="translate(0 200) rotate(-2)">
        <rect x={-380} y={-150} width={760} height={300} rx={30} fill={GREEN} stroke={INK} strokeWidth={10} />
        <text x={0} y={-10} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={9} paintOrder="stroke" style={BB(160)}>5 SIGNS</text>
        <text x={0} y={110} textAnchor="middle" fill="#FFE27A" stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(92)}>YOU'RE DOING WELL</text>
      </g>
    </g>
    {/* # five coins drop one by one on "five" and stack on the coffee table */}
    <g transform={`translate(760 ${FL})`}>
      <rect x={-150} y={-120} width={300} height={26} rx={10} fill="#C98A54" stroke={INK} strokeWidth={6} />
      <rect x={-130} y={-96} width={18} height={96} fill="#A06A3A" /><rect x={112} y={-96} width={18} height={96} fill="#A06A3A" />
      {[0, 1, 2, 3, 4].map((i) => { const u = ease(f, five + i * 4, 10); return u > 0 && <Coin key={i} x={-60 + (i % 3) * 60} y={lerp(-1100, -150 - Math.floor(i / 3) * 52, u)} r={30} /> })}
    </g>
    <Cast who="hero" pose={pose} at={P(HX, FL, H)} f={f} />
    {/* # party popper on "doing well": streamers burst out of a cone in his hand-side */}
    {f >= well && f < even + 6 && Array.from({ length: 14 }, (_, i) => {
      const u = ease(f, well, 22), a = -Math.PI / 2 + (i - 6.5) * 0.17
      const col = ['#FF6FA8', '#FFC94D', '#6AB4F4', '#7FD8B4'][i % 4]
      return <rect key={i} x={HX + 150 + Math.cos(a) * 340 * u} y={760 + Math.sin(a) * 340 * u + u * u * 120} width={16} height={34} rx={4} fill={col} transform={`rotate(${i * 37 + f * 6} ${HX + 150 + Math.cos(a) * 340 * u} ${760 + Math.sin(a) * 340 * u + u * u * 120})`} opacity={1 - ease(f, even - 4, 10)} />
    })}
    <Sparkle x={HX - 150} y={820} k={ease(f, well, 24)} r={90} />
    {/* # rain cloud follows only YOU, the rest of the room stays sunny */}
    {cloud > 0 && <g transform={`translate(${HX + 20} ${540 + Math.sin((f - even) / 8) * 6}) scale(${1.3 * spring(f, even)})`} opacity={cloud}>
      <ellipse cx={0} cy={0} rx={70} ry={36} fill="#AEB8C8" stroke={INK} strokeWidth={5} /><ellipse cx={-40} cy={-18} rx={40} ry={30} fill="#AEB8C8" stroke={INK} strokeWidth={5} /><ellipse cx={34} cy={-22} rx={44} ry={32} fill="#AEB8C8" stroke={INK} strokeWidth={5} />
      {[-40, -15, 10, 35].map((d, i) => <path key={i} d={`M${d} ${44 + ((f * 3 + i * 11) % 30)} l-6 18`} stroke="#6AB4F4" strokeWidth={6} strokeLinecap="round" />)}
    </g>}
    <Grade id="sg-h" tint="#FFB86A" tintO={0.04} vig={0.25} />
  </Shot>
}

// ============================================================ THE FIVE SIGNS (s2–s19) in the same room
const SigMain: React.FC<PieceProps> = ({ f, c, to }) => {
  const s2 = c('s2'), s3 = c('s3'), surprise = c('s3:surprise'), bill = c('s3:bill'), today = c('s3:today'), borrowing = c('s3:borrowing')
  const s4 = c('s4'), one = c('s4:one'), three = c('s4:three'), couldnt = c("s4:couldn't"), cash = c('s4:cash')
  const s5 = c('s5'), s6 = c('s6'), credit = c('s6:credit'), full = c('s6:full'), month = c('s6:month')
  const s7 = c('s7'), zero = c('s7:zero'), interest = c('s7:interest'), purchases = c('s7:purchases')
  const s8 = c('s8'), s9 = c('s9'), know = c('s9:know'), money = c('s9:money'), last = c('s9:last')
  const s10 = c('s10'), fix = c('s10:fix'), look = c('s10:look'), already = c('s10:already')
  const s11 = c('s11'), s12 = c('s12'), paycheck = c('s12:paycheck'), investing = c('s12:investing'), before = c('s12:before'), see = c('s12:see')
  const s13 = c('s13'), fifty = c('s13:fifty'), counts = c('s13:counts'), growing = c('s13:growing'), sleep = c('s13:sleep')
  const s14 = c('s14'), s15 = c('s15'), worth = c('s15:worth'), year = c('s15:year')
  const s16 = c('s16'), own = c('s16:own'), minus = c('s16:minus'), owe = c('s16:owe')
  const s17 = c('s17'), up = c('s17:up'), little = c('s17:little'), moving = c('s17:moving')
  const s18 = c('s18'), many = c('s18:many'), s19 = c('s19'), comments = c('s19:comments')
  const part = cut(f, [[s2, 'one'], [s4, 'third'], [s5, 'card'], [s8, 'look'], [s11, 'pay'], [sleep, 'night'], [s14, 'worth'], [s16, 'scale'], [s17, 'up'], [s18, 'end']])
  const night = part === 'night' ? ease(f, sleep, 16) : 0
  const room = <Lounge t={f} night={night} />
  // # the big sign number, top centre, pops on "Number …"
  const num = (n: string, at: number) => <NumBadge x={540} y={210} n={n} k={pop(f, at, 8) * 1.6} />

  if (part === 'one') {
    // # a surprise $400 bill flies in; you take cash from your jar and it gets stamped PAID; a LOANS sign is crossed out
    const fly = ease(f, surprise, 16), pay = ease(f, today, 18)
    const pose = act(f, [[s2, 'present', 'smiling'], [surprise, 'shock', 'shocked'], [today, 'reachUp', 'smiling'], [borrowing, 'confident', 'smug']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      <SafetyJar x={760} y={466} fill={1 - 0.5 * pay} />
      {num('1', s2)}
      <Cast who="hero" pose={pose} at={P(250, FL, H)} f={f} />
      {fly > 0 && <Paper x={lerp(1250, 700, fly)} y={lerp(500, 880, fly)} w={340} h={400} r={lerp(30, -4, fly)} s={pop(f, bill, 8) * 0.2 + 0.85}>
        <rect x={-170} y={-200} width={340} height={70} rx={14} fill={RED} /><text y={-152} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>SURPRISE BILL</text>
        <text y={20} textAnchor="middle" fill={INK} style={BB(130)}>$400</text>
        {[0, 1, 2].map((i) => <rect key={i} x={-120} y={70 + i * 34} width={240 - i * 50} height={14} rx={7} fill="#D5DCE6" />)}
        <Stamp x={0} y={150} t="PAID" k={pop(f, borrowing - 4, 8)} />
      </Paper>}
      {/* # cash travels from the jar to the bill */}
      {pay > 0 && pay < 1 && <g transform={`translate(${lerp(760, 700, pay)} ${lerp(380, 880, pay) - Math.sin(pay * Math.PI) * 120})`}><Cash x={0} y={0} n={3} w={120} /></g>}
      <g opacity={pop(f, borrowing, 8)}><Tag x={880} y={1180} t="LOANS" k={1} col="#FFE9A8" /><XMark x={880} y={1180} s={0.9} k={pop(f, borrowing + 4, 8)} /></g>
      <Grade id="sg-1" tint="#FFB86A" tintO={0.03} vig={0.25} />
    </Shot>
  }
  if (part === 'third') {
    // # three neighbours each get the same $400 bill: two pay with cash, the third pulls out empty pockets
    const who = ['rtNurse', 'rtStudent', 'rtBarista']
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      {who.map((w, i) => {
        const k = pop(f, i === 0 ? one : three - 6 + i * 3, 8)
        const third = i === 2
        const pose = third ? act(f, [[s4, 'idle', 'neutral'], [couldnt, 'emptyPockets', 'worried']]) : act(f, [[s4, 'idle', 'neutral'], [cash, 'holdUp', 'smiling']])
        return k > 0 && <g key={w} opacity={k}>
          <Cast who={w} pose={pose} at={P(200 + i * 340, FL, 1.2)} f={f} seed={i + 2} />
          <Paper x={200 + i * 340} y={560} w={190} h={130} r={-4 + i * 4}><text y={22} textAnchor="middle" fill={INK} style={BB(70)}>$400</text></Paper>
          {!third && <g opacity={pop(f, cash, 8)}><Cash x={200 + i * 340 + 80} y={760} n={3} w={110} /><Check x={200 + i * 340} y={420} s={0.8} k={pop(f, cash + 4, 8)} /></g>}
          {third && <XMark x={200 + i * 340} y={420} s={0.9} k={pop(f, couldnt, 8)} />}
        </g>
      })}
      <Tag x={540} y={260} t="1 IN 3" k={pop(f, three, 8)} col="#FFE9A8" size={70} />
      <Grade id="sg-3" tint="#FFB86A" tintO={0.03} vig={0.25} />
    </Shot>
  }
  if (part === 'card') {
    // # your card balance counts down to $0 and gets PAID IN FULL; then the interest gremlin finds an empty plate
    const down = fin(f, full, month + 8, 0)
    const bal = Math.round(lerp(1240, 0, down))
    // # NO hero here (owner 2026-12-10): the card is the star, the interest gremlin is the comic actor.
    // # the card spins in, the balance counts to $0 with a PAID IN FULL stamp; the gremlin sneaks in with fork + bib,
    // # finds "$0" on his plate, bursts into tears and stomps off; shopping bags hop in on "purchases" with ticks
    const g = ease(f, zero - 6, 18), leave = ease(f, purchases + 22, 18)
    const sad = ease(f, interest + 8, 10)
    const spin = 1 - spring(f, credit)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      {num('2', s5)}
      <g opacity={pop(f, credit, 8)}><Card x={540} y={560} s={1.1 * spring(f, credit)} r={-6 + spin * 220} /></g>
      <g opacity={pop(f, full - 4, 8)}>
        <Paper x={540} y={900} w={460} h={250}>
          <text x={-190} y={-40} fill="#6A7488" style={BB(40)}>BALANCE</text>
          <text x={190} y={56} textAnchor="end" fill={bal === 0 ? GREEN : INK} style={BB(120)}>${bal.toLocaleString('en-US')}</text>
        </Paper>
        <Stamp x={540} y={1070} t="PAID IN FULL" k={pop(f, month, 8)} size={56} r={-6} />
      </g>
      {f >= zero - 6 && leave < 1 && <g transform={`translate(${lerp(1300, 820, g) + leave * 600} ${FL})`}>
        <Gremlin x={0} y={0} t={f} sad={sad} s={1.15} />
        <Tag x={0} y={-350} t="INTEREST" k={pop(f, interest, 8)} col="#FFD3D3" size={42} />
        <text x={-30} y={-40} textAnchor="middle" fill={RED} style={BB(64)} opacity={pop(f, zero, 8)}>$0</text>
        {/* # tears squirt sideways once he is sad */}
        {sad > 0.5 && [-1, 1].map((d) => <g key={d}>{[0, 1, 2].map((i) => { const u = ((f - interest) * 0.06 + i / 3) % 1; return <circle key={i} cx={d * (34 + u * 90)} cy={-120 + u * u * 140} r={9} fill="#6AB4F4" opacity={1 - u} /> })}</g>)}
      </g>}
      {f >= purchases && [0, 1, 2].map((i) => { const hop = Math.abs(Math.sin(((f - purchases - i * 4) / 9) * Math.PI)) * 30 * (1 - ease(f, purchases + i * 4, 40)); return <g key={i} transform={`translate(${250 + i * 140} ${1350 - hop}) scale(${spring(f, purchases + i * 4)})`}>
        <path d="M-50 -100 H50 L62 20 H-62 Z" fill={['#FF9DB0', '#7FD8B4', '#FFC94D'][i]} stroke={INK} strokeWidth={6} /><path d="M-22 -100 Q0 -146 22 -100" fill="none" stroke={INK} strokeWidth={5} />
        <Check x={0} y={-40} s={0.5} k={pop(f, purchases + i * 4 + 6, 6)} /></g> })}
      <Grade id="sg-c" tint="#FFB86A" tintO={0.03} vig={0.25} />
    </Shot>
  }
  if (part === 'look') {
    // # last month's money pours into four buckets (rent, food, car, fun) under your magnifier;
    // # your roommate covers his eyes while bills pile up at his feet
    const pose = act(f, [[s8, 'present', 'smiling'], [know, 'measure', 'thinking'], [last, 'explain', 'smiling'], [already, 'confident', 'smug']])
    const pour = fin(f, money, s10)
    const fills = [0.9, 0.55, 0.4, 0.25]
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      {num('3', s8)}
      <Cast who="hero" pose={pose} at={P(200, FL, H)} f={f} />
      {f < s10 && <g>
        <g opacity={pop(f, last, 8)}><Paper x={720} y={560} w={300} h={170} r={2}><rect x={-150} y={-85} width={300} height={56} rx={14} fill="#6AB4F4" /><text y={-44} textAnchor="middle" fill="#FFFFFF" style={BB(38)}>LAST MONTH</text>
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-130 + (i % 5) * 54} y={-12 + Math.floor(i / 5) * 44} width={40} height={32} rx={6} fill="#E6ECF4" />)}</Paper></g>
        {[0, 1, 2, 3].map((i) => <Bucket key={i} x={480 + i * 170} y={1180} kind={i} fill={fills[i] * pour} k={pop(f, money + i * 3, 8)} />)}
        {pour > 0 && pour < 1 && Array.from({ length: 6 }, (_, i) => { const u = (pour * 6 + i / 6) % 1; return <Coin key={i} x={480 + (i % 4) * 170} y={lerp(700, 1080, u)} r={20} o={1 - u} /> })}
        <Magnifier x={lerp(500, 820, ease(f, know, 30))} y={860} s={0.9} glint={ease(f, know + 10, 20)} />
      </g>}
      {f >= s10 && <g>
        <Cast who="roomie" pose={act(f, [[s10, 'facepalm', 'worried'], [look, 'despair', 'worried']])} at={P(800, FL, 1.25)} f={f} seed={5} />
        {Array.from({ length: 7 }, (_, i) => { const k = pop(f, fix + i * 5, 8); return k > 0 && <Paper key={i} x={700 + (i % 4) * 70} y={1390 - Math.floor(i / 4) * 60 - (1 - k) * 200} w={130} h={80} r={-20 + i * 9}><rect x={-65} y={-40} width={130} height={22} rx={8} fill={RED} /></Paper> })}
        <Tag x={820} y={1250} t="BILLS" k={pop(f, look, 8)} col="#FFD3D3" size={50} />
        <Magnifier x={470} y={900} s={0.9} r={-30} glint={ease(f, already, 22)} />
      </g>}
      <Grade id="sg-l" tint="#FFB86A" tintO={0.03} vig={0.25} />
    </Shot>
  }
  if (part === 'pay' || part === 'night') {
    // # your paycheck slides in, and a slice of coins peels off into the investing pot before it reaches you;
    // # a $50 coin drops in, the money plant grows, night falls and you doze on the sofa while it keeps growing
    const slide = ease(f, paycheck, 30)
    const peel = fin(f, investing, see)
    const isNight = part === 'night'
    // # the plant is planted on "investing", grows on "growing" and keeps growing all night
    const grow = isNight ? 0.75 + 0.25 * fin(f, sleep, to) : f < s13 ? 0.2 + 0.25 * fin(f, investing, s13) : 0.45 + 0.3 * fin(f, growing, sleep)
    // # day part has NO hero (owner 2026-12-10): the paycheck rides a little conveyor belt toward a mailbox marked YOU;
    // # halfway along, coins jump off it like paratroopers into the investing pot, so it arrives lighter.
    // # only at night does the hero appear, asleep on the sofa while the tree keeps growing.
    const pose = act(f, [[sleep, 'sit', 'neutral']])
    const BX = 960 // # mailbox x
    const ride = ease(f, paycheck, 40)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      {!isNight && num('4', s11)}
      {isNight && <Cast who="hero" pose={pose} at={P(820, FL - 40, 1.25)} f={f} />}
      {isNight && <Zzz x={900} y={820} t={f} />}
      {f >= investing && <MoneyTree x={420} y={FL - 120} s={1.8} k={grow} t={f} />}
      <Pot x={420} y={FL} />
      <Tag x={420} y={FL - 60} t="INVESTING" k={pop(f, investing, 8)} col="#E2F7EA" size={36} />
      {!isNight && f >= paycheck && f < s13 && <g>
        {/* # conveyor: belt with rolling wheels */}
        <rect x={40} y={900} width={860} height={36} rx={18} fill="#5A6578" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${90 + i * 110} 918) rotate(${ride * 900})`}><circle r={13} fill="#B8C0CC" stroke={INK} strokeWidth={3} /><path d="M-11 0 H11" stroke={INK} strokeWidth={3} /></g>)}
        {/* # mailbox "YOU" at the end of the belt; the flag flips up when the envelope lands */}
        <g transform={`translate(${BX} 990)`}>
          <rect x={-8} y={0} width={16} height={FL - 990} fill="#8A5A2A" />
          <path d="M-80 0 V-110 Q-80 -170 0 -170 Q80 -170 80 -110 V0 Z" fill="#6AB4F4" stroke={INK} strokeWidth={7} />
          <text y={-60} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" style={BB(50)}>YOU</text>
          <g transform={`translate(86 -120) rotate(${-90 * ease(f, see, 8)})`}><rect x={0} y={-6} width={70} height={12} fill={RED} stroke={INK} strokeWidth={3} /><rect x={50} y={-26} width={24} height={26} fill={RED} stroke={INK} strokeWidth={3} /></g>
        </g>
        <g opacity={1 - ease(f, see + 6, 8)}><Envelope x={lerp(150, BX - 60, ride)} y={800} s={0.85 * (1 - 0.25 * peel)} open={0} label="PAYCHECK" /></g>
        {/* # coins hop off mid-belt with little parachute arcs into the pot */}
        {peel > 0 && Array.from({ length: 5 }, (_, i) => { const u = clamp01(peel * 1.6 - i * 0.14); const sx = lerp(150, BX - 60, ride); return u > 0 && u < 1 && <Coin key={i} x={lerp(sx, 420, u) + (i - 2) * 18} y={lerp(800, FL - 130, u) - Math.sin(u * Math.PI) * 260} r={26} /> })}
        <Tag x={BX - 60} y={640} t="YOU SEE IT" k={pop(f, see, 8)} col="#FFFFFF" size={40} />
      </g>}
      {!isNight && f >= s13 && <g>
        {(() => { const u = ease(f, fifty, 18); return u < 1 ? <Coin x={420} y={lerp(560, 1250, u)} r={50} t="$50" /> : null })()}
        <Tag x={420} y={430} t="EVERY MONTH" k={pop(f, fifty + 4, 8)} col="#FFFFFF" size={48} />
        <Check x={640} y={900} s={1.1} k={pop(f, counts, 8)} />
      </g>}
      <Grade id="sg-p" tint="#FFB86A" tintO={0.03} vig={0.25} />
    </Shot>
  }
  if (part === 'worth') {
    // # NO hero (owner 2026-12-10). Two cash piles with faces: "A YEAR AGO" is short and shy; "NOW" shoots up
    // # with a springy boing, puts on a gold crown and grins.
    const nowH = Math.round(18 * fin(f, worth, s16))
    const boing = 1 + 0.12 * Math.sin((f - worth) / 3) * (1 - ease(f, worth, 30)) * (f >= worth ? 1 : 0)
    const yH = Math.round(7 * ease(f, year, 16))
    const face = (x: number, y: number, happy: boolean) => <g transform={`translate(${x} ${y})`}>
      <circle cx={-34} cy={0} r={12} fill={INK} /><circle cx={34} cy={0} r={12} fill={INK} />
      <path d={happy ? 'M-40 24 Q0 64 40 24' : 'M-24 38 Q0 26 24 38'} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
    const nowTop = FL - nowH * 22 * boing
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      {num('5', s14)}
      <g opacity={pop(f, year, 8)}><Cash x={330} y={FL} n={yH} w={260} />{yH > 2 && face(330, FL - yH * 22 + 40, false)}<Tag x={330} y={FL - yH * 22 - 90} t="A YEAR AGO" k={pop(f, year, 8)} size={46} /></g>
      <g opacity={pop(f, worth, 8)}>
        <g transform={`translate(760 ${FL}) scale(1 ${boing}) translate(-760 ${-FL})`}><Cash x={760} y={FL} n={nowH} w={260} /></g>
        {nowH > 3 && face(760, nowTop + 50, true)}
        {nowH > 12 && <g transform={`translate(760 ${nowTop - 40}) scale(${spring(f, worth + 40)})`}><path d="M-80 30 L-90 -50 L-40 -10 L0 -70 L40 -10 L90 -50 L80 30 Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>}
        <Tag x={760} y={nowTop - 150} t="NOW" k={pop(f, worth, 8)} col="#E2F7EA" size={56} />
        <Sparkle x={900} y={nowTop} k={ease(f, worth + 30, 20)} r={80} />
      </g>
      <Grade id="sg-w" tint="#FFB86A" tintO={0.03} vig={0.25} />
    </Shot>
  }
  if (part === 'scale') {
    // # the scale: what you own (house, car, savings) vs what you owe (one small bill); it tips your way
    // # NO hero (owner 2026-12-10): the scale alone, centred; house, car and cash drop onto OWN with a thud,
    // # one small bill floats down onto OWE, and the scale slams down on your side
    const tip = ease(f, owe + 6, 14)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      <g transform={`translate(540 ${860 - (1 - spring(f, own)) * 0}) scale(1.45) translate(-540 -860)`}><Scale x={540} y={820} tip={tip}
        left={<g opacity={pop(f, own, 8)}><path d="M-80 0 V-60 L-50 -90 L-20 -60 V0 Z" fill="#FF8A6A" stroke={INK} strokeWidth={4} /><rect x={0} y={-36} width={70} height={30} rx={8} fill="#6AB4F4" stroke={INK} strokeWidth={4} /><Cash x={40} y={0} n={2} w={70} /></g>}
        right={<g opacity={pop(f, owe, 8)}><Paper x={0} y={-30} w={90} h={60}><rect x={-45} y={-30} width={90} height={16} rx={6} fill={RED} /></Paper></g>} /></g>
      <Tag x={170} y={1330} t="OWN" k={pop(f, own, 8)} col="#E2F7EA" size={50} />
      <Tag x={910} y={1330} t="OWE" k={pop(f, owe, 8)} col="#FFD3D3" size={50} />
      <g opacity={pop(f, minus, 8)} transform="translate(540 420)"><rect x={-70} y={-18} width={140} height={36} rx={18} fill={INK} /></g>
      {tip > 0.9 && <Sparkle x={170} y={1000} k={ease(f, owe + 20, 20)} r={110} />}
      <Grade id="sg-s" tint="#FFB86A" tintO={0.03} vig={0.25} />
    </Shot>
  }
  if (part === 'up') {
    // # the number goes up: a green arrow rises, a +$ coin pops on "a little", you walk forward smiling
    const walk = fin(f, moving, s18)
    const pose = act(f, [[s17, 'explain', 'thinking'], [up, 'fistPump', 'smiling'], [moving, 'walkA', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      {room}
      <Cast who="hero" pose={walk > 0 && walk < 1 ? (Math.floor((f - moving) / 8) % 2 ? act(f, [[moving, 'walkA', 'smiling']]) : act(f, [[moving, 'walkB', 'smiling']])) : pose} at={P(lerp(200, 380, walk), FL, H)} f={f} />
      <UpArrow x={780} y={860} k={pop(f, up, 10)} s={1.3} />
      <g opacity={pop(f, little, 8)} transform={`translate(900 560) scale(${spring(f, little)})`}><Coin x={0} y={0} r={72} t="+" /></g>
      <Sparkle x={780} y={640} k={ease(f, up + 4, 22)} r={150} />
      <Grade id="sg-u" tint="#FFB86A" tintO={0.04} vig={0.25} />
    </Shot>
  }
  // # end: the five signs as five drawn icons in a row; "how many do you have?" → a comment bubble; you wave
  const icons = [
    <Cash key={0} x={0} y={30} n={3} w={100} />,
    <g key={1} transform="scale(0.28)"><Card x={0} y={0} /></g>,
    <g key={2} transform="scale(0.42)"><Magnifier x={0} y={-30} r={-20} /></g>,
    <g key={3}><path d="M-40 40 H40 L30 70 H-30 Z" fill="#FF9B5A" stroke={INK} strokeWidth={5} /><circle cx={0} cy={10} r={36} fill="#5DBB7A" stroke={INK} strokeWidth={5} /><circle cx={-10} cy={0} r={8} fill={GOLD} /><circle cx={14} cy={18} r={8} fill={GOLD} /></g>,
    <g key={4} transform="scale(0.45) translate(0 20)"><path d="M0 -150 L110 -20 H46 V120 H-46 V-20 H-110 Z" fill={GREEN} stroke={INK} strokeWidth={10} /></g>,
  ]
  const pose = act(f, [[s18, 'countA', 'smiling'], [many, 'countB', 'thinking'], [s19, 'point', 'smiling'], [comments, 'waveA', 'smiling']])
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    {room}
    {icons.map((ic, i) => { const k = pop(f, s18 + i * 5, 8); return k > 0 && <g key={i} transform={`translate(${170 + i * 185} 330) scale(${spring(f, s18 + i * 5)})`} opacity={k}>
      <circle r={82} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{ic}<g transform="translate(56 56)"><Check x={0} y={0} s={0.45} k={pop(f, many + i * 3, 6)} /></g></g> })}
    <Cast who="hero" pose={f >= comments && Math.floor((f - comments) / 10) % 2 ? act(f, [[comments, 'waveB', 'smiling']]) : pose} at={P(280, FL, H)} f={f} />
    <g transform="translate(760 820)"><Bubble x={0} y={0} k={pop(f, comments - 4, 10)} /></g>
    <Grade id="sg-e" tint="#FFB86A" tintO={0.04} vig={0.25} />
  </Shot>
}

export const SIGNS1209 = [
  makePiece('sig-hook', '5 signs hook: WIDE shot of the hero in a sunny living room under a green "5 SIGNS YOU\'RE DOING WELL" sign; sparkles on "doing well", a small rain cloud on "doesn\'t feel like it"',
    { canvas: 'tall', mood: 'light', Component: SigHook, beats: beat('s1', ['', 'five', 'well', 'even', 'feel']),
      scenes: [S('s1', 'five signs', ['living room', 'hero', '5 SIGNS sign on ropes', 'five coins', 'party popper', 'rain cloud'])], sfx: [] }),
  makePiece('sig-main', 'The five signs acted out in the same living room: $400 surprise bill paid from the jar, 1 in 3 neighbours with empty pockets, card balance to $0 and a starving interest gremlin, money poured into rent/food/car/fun buckets under a magnifier vs a roommate covering his eyes, paycheck coins peeling into a money plant that grows overnight, cash piles a year ago vs now, an own-vs-owe scale, a green up arrow, then five icons and a comment bubble',
    { canvas: 'tall', mood: 'light', Component: SigMain,
      beats: [...beat('s2', ['']), ...beat('s3', ['', 'surprise', 'bill', 'today', 'borrowing']), ...beat('s4', ['', 'one', 'three', "couldn't", 'cash']),
        ...beat('s5', ['']), ...beat('s6', ['', 'credit', 'full', 'month']), ...beat('s7', ['', 'zero', 'interest', 'purchases']),
        ...beat('s8', ['']), ...beat('s9', ['', 'know', 'money', 'last']), ...beat('s10', ['', 'fix', 'look', 'already']),
        ...beat('s11', ['']), ...beat('s12', ['', 'paycheck', 'investing', 'before', 'see']), ...beat('s13', ['', 'fifty', 'counts', 'growing', 'sleep']),
        ...beat('s14', ['']), ...beat('s15', ['', 'worth', 'year']), ...beat('s16', ['', 'own', 'minus', 'owe']), ...beat('s17', ['', 'up', 'little', 'moving']),
        ...beat('s18', ['', 'many']), ...beat('s19', ['', 'comments'])],
      scenes: [S('s2', 'surprise bill', ['living room', 'hero', '$400 bill', 'emergency jar', 'cash', 'LOANS crossed out']),
        S('s4', 'one in three', ['living room', 'three neighbours', '$400 bills', 'cash', 'empty pockets']),
        S('s5', 'card paid in full', ['living room', 'spinning credit card', 'balance to $0', 'PAID IN FULL stamp']),
        S('s7:interest', 'interest gremlin', ['living room', 'red gremlin', 'empty plate', 'shopping bags']),
        S('s8', 'where money went', ['living room', 'hero', 'magnifier', 'LAST MONTH calendar', 'four buckets', 'coins']),
        S('s10', 'not looking', ['living room', 'roommate covering eyes', 'pile of bills', 'magnifier']),
        S('s11', 'paycheck peel', ['living room', 'conveyor belt', 'paycheck envelope', 'YOU mailbox', 'coins jumping', 'money plant pot']),
        S('s13', 'fifty a month', ['living room', '$50 coin', 'money plant', 'check mark']),
        S('s13:sleep', 'grows while you sleep', ['night living room', 'hero asleep on sofa', 'Zzz', 'growing money tree', 'lamp']),
        S('s14', 'worth more', ['living room', 'small cash pile with face', 'tall cash pile with crown']),
        S('s16', 'own minus owe', ['living room', 'big balance scale', 'house car cash', 'small bill']),
        S('s17', 'number went up', ['living room', 'hero walking', 'green up arrow', 'coin', 'sparkle']),
        S('s18', 'how many', ['living room', 'five icons', 'check marks', 'hero counting', 'comment bubble'])], sfx: [] }),
]
