// ============================================================
// "How to Make a Financial Plan in 7 Steps" (2026-12-21) — the ENDING (s41–s45).
// Remember → no overnight jackpot (a shooting-star salary fizzles) → a plan you follow every month (a coin tower rises one
// even brick per month) → today's choices build the future (each coin you place today adds a floor to a house across a
// TODAY → FUTURE bridge) → back at the top of the seven stairs, your house glowing, you wave. No CTA text on screen.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays } from '../story/kit'
import {
  INK, SKY, SKY_L, SUN, SUN_D, SUN_L, TOM, TOM_D, TOM_L, LEAF, LEAF_D, LEAF_L, SAND, PAPER, LILAC, NIGHT, WOODF, WOODF_D, GREY, BB,
  pop, spring, fin, push, wob, Ground, Tag, Note, Coin, Cal, Pot, Win, Room, Pendant, Table,
} from './kit'
import { P, beat, S } from './hook'

const STAIR_C = ['#F25F4C', '#FFC93C', '#43AA6B', '#4D8DE8', '#B79CED', '#FFB3A8', '#E09A14']

// # shot e1: something worth remembering: close on you, a string bow tied on your finger, a lightbulb flicks on
const Remember: React.FC<{ f: number; s41: number; rem: number; next: number }> = ({ f, s41, rem, next }) => {
  const hero = P(540, 1760, 2.3)
  const on = pop(f, rem, 6)
  return <Shot cam={push(f, s41, next, 540, 960, 1.0, 1.05)}>
    <Room id="fz1" wall={['#FFE9A6', '#FFF8E0']} pat="dot" dado="#F6D88A">
      <Win id="fz1-w" x={180} y={420} w={260} h={300} kind="gold" blind={TOM} />
      <Win id="fz1-w2" x={900} y={420} w={260} h={300} kind="gold" blind={SKY} />
    </Room>
    <Cast who="hero" pose={act(f, [[s41, 'think', 'thinking'], [rem, 'pointUp', 'smiling']])} at={hero} f={f} />
    {/* the lightbulb above */}
    <g transform={`translate(540 ${300 + wob(f, rem, 8, 20)}) scale(${0.6 + 0.4 * clamp01(spring(f, s41 + 6, 12))})`}>
      {on > 0 && <circle r={170} fill={SUN_L} opacity={0.6 * on} />}
      {on > 0 && Array.from({ length: 8 }, (_, i) => <rect key={i} x={-6} y={-200} width={12} height={46} rx={6} fill={SUN} transform={`rotate(${i * 45})`} opacity={on} />)}
      <circle r={100} fill={on > 0.5 ? SUN : PAPER} stroke={INK} strokeWidth={8} />
      <rect x={-46} y={90} width={92} height={60} rx={10} fill={GREY} stroke={INK} strokeWidth={6} />
      <path d="M-30 20 Q0 -40 30 20" stroke={on > 0.5 ? SUN_D : GREY} strokeWidth={8} fill="none" />
    </g>
    <Grade id="fz1-g" tint="#FFE0A0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot e2: not a huge salary overnight: at night a shooting star with a giant pay cheque streaks across… and fizzles out
const Overnight: React.FC<{ f: number; s42: number; salary: number; over: number; next: number }> = ({ f, s42, salary, over, next }) => {
  const t = fin(f, s42, over)
  const fizz = pop(f, over, 8)
  const hero = P(300, 1500, 1.15)
  return <Shot cam={push(f, s42, next, 540, 960, 1.0, 1.05)}>
    <defs><linearGradient id="fz2-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#151A3E" /><stop offset="1" stopColor="#3E3C80" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#fz2-s)" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 137) % 1100} r={i % 4 ? 3 : 5} fill="#FFF" opacity={0.4 + 0.4 * ((i * 7) % 5) / 4} />)}
    <circle cx={860} cy={260} r={90} fill="#FFF4C8" /><circle cx={900} cy={240} r={80} fill="#151A3E" opacity={0.9} />
    {/* a city skyline far away */}
    {Array.from({ length: 14 }, (_, i) => <rect key={`f${i}`} x={i * 80 - 20} y={900 - (i * 37 % 5) * 50} width={74} height={700} fill="#20235A" />)}
    {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={i * 124} y={1080 - (i % 3) * 80 - 60} width={110} height={400} fill="#2A2C60" stroke="#15183A" strokeWidth={3} />{Array.from({ length: 12 }, (_, w) => <rect key={w} x={i * 124 + 14 + (w % 3) * 32} y={1080 - (i % 3) * 80 - 40 + Math.floor(w / 3) * 50} width={20} height={26} fill={(i * 7 + w * 3) % 4 === 0 ? '#3A3E78' : '#FFD86A'} opacity={0.85} />)}</g>)}
    {Array.from({ length: 6 }, (_, i) => <ellipse key={`c${i}`} cx={100 + i * 190} cy={560 + (i % 2) * 120} rx={120} ry={30} fill="#4A4A90" opacity={0.5} />)}
    <rect x={0} y={1320} width={1080} height={600} fill="#2C2E62" />
    {/* the shooting star dragging the giant cheque */}
    <g transform={`translate(${lerp(1200, 520, t)} ${lerp(300, 640, t)}) rotate(-14)`} opacity={1 - fizz}>
      <path d="M0 0 L520 -120 L520 -60Z" fill={SUN_L} opacity={0.5} />
      <path d="M0 -40 L12 -12 L42 -10 L18 8 L26 38 L0 22 L-26 38 L-18 8 L-42 -10 L-12 -12Z" fill={SUN} stroke={INK} strokeWidth={4} />
      <g transform="translate(-120 90)" opacity={pop(f, salary, 6)}><rect x={-170} y={-70} width={340} height={140} rx={10} fill={LEAF_L} stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" fill={LEAF_D} style={BB(36)}>HUGE SALARY</text><text y={44} textAnchor="middle" fill={INK} style={BB(60)}>$1,000,000</text></g>
    </g>
    {/* fizzle: grey smoke puffs where it vanished */}
    {fizz > 0 && [[-60, 0], [20, -40], [80, 20], [-10, 50]].map(([dx, dy], i) => <circle key={i} cx={520 + dx} cy={640 + dy - 60 * fizz} r={40 + 30 * fizz} fill="#8A8CB8" opacity={0.6 * (1 - fizz * 0.6)} />)}
    <Cast who="hero" pose={act(f, [[s42, 'lookFar', 'smiling'], [over, 'shrug', 'neutral']])} at={hero} f={f} />
    <g transform="translate(800 1420)"><rect x={-110} y={-30} width={220} height={60} rx={10} fill={WOODF_D} stroke={INK} strokeWidth={5} /><rect x={-90} y={30} width={14} height={80} fill={WOODF_D} /><rect x={76} y={30} width={14} height={80} fill={WOODF_D} /></g>
    <Grade id="fz2-g" tint="#6070D0" tintO={0.05} vig={0.4} />
  </Shot>
}

// # shot e3: a plan for the money you earn, followed consistently: every month a calendar page flips and one even brick of
//   coins lays on your tower; it rises steadily
const Tower: React.FC<{ f: number; s43: number; plan: number; cons: number; next: number }> = ({ f, s43, plan, cons, next }) => {
  const mons = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT']
  const k = Math.min(mons.length, Math.max(0, Math.floor((f - plan) / 12) + 1))
  const hero = P(250, 1450, 1.2)
  return <Shot cam={push(f, s43, next, 560, 980, 1.02, 1.07)}>
    <Room id="fz3" wall={['#D8F0E0', '#F4FFF6']} pat="leaf" dado="#BFE6CC">
      <Pendant x={700} y={120} c={SUN} />
    </Room>
    {/* the PLAN clipboard in your hand */}
    <Cast who="hero" pose={act(f, [[s43, 'hold', 'smiling'], [cons, 'present', 'smiling']])} at={hero} f={f} />
    <g transform="translate(380 1010) rotate(-6)" opacity={pop(f, s43 + 4, 6)}><rect x={-80} y={-110} width={160} height={210} rx={10} fill={WOODF} stroke={INK} strokeWidth={5} /><rect x={-64} y={-90} width={128} height={176} fill={PAPER} /><rect x={-30} y={-122} width={60} height={26} rx={6} fill={GREY} stroke={INK} strokeWidth={4} /><text y={-50} textAnchor="middle" fill={LEAF_D} style={BB(38)}>PLAN</text>{[-10, 20, 50].map((ly) => <g key={ly}><path d={`M-46 ${ly} l8 8 l14 -16`} stroke={LEAF} strokeWidth={5} fill="none" /><rect x={-14} y={ly - 4} width={60} height={10} rx={5} fill="#D8E4D8" /></g>)}</g>
    {/* the calendar flipping each month */}
    <Cal x={900} y={470} s={1.0} top="MONTH" big={mons[Math.max(0, k - 1)]} prev={k > 1 ? mons[k - 2] : undefined} flip={clamp01(((f - plan) % 12) / 8)} c={LEAF_D} />
    {/* the coin-brick tower: one even course per month */}
    <g transform="translate(720 1300)">
      <Ground x={0} y={4} rx={200} />
      {Array.from({ length: k }, (_, i) => { const d = clamp01((f - (plan + i * 12)) / 8); return <g key={i} transform={`translate(0 ${-i * 70 - 70 + (1 - d) * -120})`} opacity={d}>
        <rect x={-150} y={0} width={300} height={64} rx={12} fill={i % 2 ? SUN : SUN_D} stroke={INK} strokeWidth={5} />
        {[-100, -34, 34, 100].map((cx) => <circle key={cx} cx={cx} cy={32} r={18} fill={SUN_L} stroke={INK} strokeWidth={3} />)}
      </g> })}
    </g>
    <Tag x={720} y={420} text="EVERY MONTH" bg={LEAF_L} o={pop(f, cons, 6)} s={0.85 * clamp01(spring(f, cons, 10))} />
    <Grade id="fz3-g" tint="#E0FFE8" tintO={0.03} vig={0.26} />
  </Shot>
}

// # shot e4: your future is shaped by today's decisions: on a TODAY → FUTURE bridge you drop coins in a slot; across the
//   river, your future house grows a floor with each one
const Bridge: React.FC<{ f: number; s44: number; fut: number; dec: number; today: number; next: number }> = ({ f, s44, fut, dec, today, next }) => {
  const drops = [s44 + 6, fut + 6, dec, today].map((a) => Math.min(a, next - 10))
  const k = drops.filter((a) => f >= a + 8).length
  const hero = P(220, 1300, 1.05)
  return <Shot cam={push(f, s44, next, 540, 960, 1.0, 1.05)}>
    <defs><linearGradient id="fz4-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB86A" /><stop offset="1" stopColor="#FFE9C0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#fz4-s)" />
    <circle cx={860} cy={330} r={120} fill="#FFF3A0" />
    <Rays id="fz4-r" x={860} y={330} angle={-40} len={1500} n={5} color="#FFF8D0" o={0.2} />
    {[[160, 260, 110], [520, 180, 80], [380, 560, 70], [700, 760, 90]].map(([cx, cy, w], i) => <g key={`cl${i}`} fill="#FFFFFF" opacity={0.85}><ellipse cx={cx} cy={cy} rx={w} ry={w * 0.3} /><ellipse cx={Number(cx) + w * 0.4} cy={Number(cy) - w * 0.2} rx={w * 0.6} ry={w * 0.28} /></g>)}
    <path d="M0 1100 Q200 940 420 1060 T820 1000 T1080 1060 V1400 H0Z" fill="#B8DCA0" />
    <path d="M0 1200 Q300 1100 600 1180 T1080 1150 V1400 H0Z" fill="#9AD090" />
    {Array.from({ length: 11 }, (_, i) => <g key={`tr${i}`} transform={`translate(${30 + i * 100} ${1190 + (i % 3) * 20})`}><rect x={-5} y={-16} width={10} height={30} fill={WOODF_D} /><circle cy={-40} r={30} fill={i % 2 ? LEAF : LEAF_D} stroke="#00000022" strokeWidth={3} /></g>)}
    {Array.from({ length: 7 }, (_, i) => <path key={`bd${i}`} d={`M${120 + i * 110} ${520 + (i % 3) * 70} q9 -12 18 0 q9 -12 18 0`} stroke="#7A5A60" strokeWidth={4} fill="none" />)}
    <path d="M0 1320 Q540 1250 1080 1320 V1920 H0Z" fill="#8CCB8E" />
    <path d="M380 1920 Q470 1500 540 1330 Q610 1500 700 1920Z" fill={SKY} />
    {/* the wooden bridge */}
    <path d="M200 1320 Q540 1180 880 1320" stroke={WOODF_D} strokeWidth={30} fill="none" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={240 + i * 80} y={1230 + Math.abs(i - 3.5) * 14} width={14} height={60} fill={WOODF_D} />)}
    <Tag x={200} y={1100} text="TODAY" bg={SUN} s={0.8} />
    <Tag x={880} y={600} text="FUTURE" bg={LEAF_L} s={0.8} o={pop(f, fut, 6)} />
    {/* the slot box by you */}
    <g transform="translate(400 1300)"><rect x={-60} y={-130} width={120} height={130} rx={12} fill={TOM} stroke={INK} strokeWidth={6} /><rect x={-30} y={-110} width={60} height={12} rx={6} fill={INK} /></g>
    {drops.map((a, i) => { const t = clamp01((f - a) / 8); return t > 0 && t < 1 ? <Coin key={i} x={400} y={lerp(1000, 1190, t)} s={1.1} spin={t * 4} /> : null })}
    {/* the future house, floor by floor */}
    <g transform="translate(880 1320)">
      <Ground x={0} y={4} rx={180} />
      {Array.from({ length: k }, (_, i) => { const d = clamp01(spring(f, drops[i] + 8, 10)); return <g key={i} transform={`translate(0 ${-i * 130}) scale(1 ${d})`}>
        <rect x={-150} y={-130} width={300} height={130} fill={[PAPER, SUN_L, LEAF_L, TOM_L][i]} stroke={INK} strokeWidth={6} />
        {[-80, 0, 80].map((wx) => <rect key={wx} x={wx - 26} y={-100} width={52} height={60} fill={SKY_L} stroke={INK} strokeWidth={4} />)}
      </g> })}
      {k >= 4 && <path d={`M-180 ${-k * 130} L0 ${-k * 130 - 140} L180 ${-k * 130}Z`} fill={TOM} stroke={INK} strokeWidth={6} opacity={pop(f, drops[3] + 14, 6)} />}
    </g>
    <Cast who="hero" pose={act(f, [[s44, 'offer', 'smiling'], [today, 'pointUp', 'smiling']])} at={hero} f={f} />
    <Grade id="fz4-g" tint="#FFD8A0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot e5: back at the top of the seven stairs: all steps glow, your house shines, you wave (no CTA text on screen)
const Top: React.FC<{ f: number; s45: number; more: number; next: number }> = ({ f, s45, more, next }) => {
  const steps = Array.from({ length: 7 }, (_, i) => ({ x: 90 + i * 112, y: 1520 - i * 110 }))
  const hero = P(840, 860, 0.95)
  return <Shot cam={push(f, s45, next, 540, 960, 1.04, 1.0)}>
    <defs><linearGradient id="fz5-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB86A" /><stop offset="1" stopColor="#FFE9C0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#fz5-s)" />
    <circle cx={540} cy={420} r={160} fill="#FFF3A0" />
    <Rays id="fz5-r" x={540} y={420} angle={0} len={1600} n={7} color="#FFF8D0" o={0.22} />
    {[[180, 260, 110], [880, 200, 90], [300, 640, 70]].map(([cx, cy, w], i) => <g key={i} fill="#FFFFFF" opacity={0.85}><ellipse cx={cx} cy={cy} rx={w} ry={w * 0.3} /><ellipse cx={Number(cx) + w * 0.4} cy={Number(cy) - w * 0.2} rx={w * 0.6} ry={w * 0.28} /></g>)}
    <path d="M0 1560 Q540 1480 1080 1580 V1920 H0Z" fill="#8CCB8E" />
    {steps.map((s, i) => <g key={i}>
      <rect x={s.x - 60} y={s.y} width={120} height={1920 - s.y} fill={STAIR_C[i]} stroke={INK} strokeWidth={6} />
      <rect x={s.x - 60} y={s.y} width={120} height={20} fill="#FFFFFF" opacity={0.55} />
      <circle cx={s.x} cy={s.y + 60} r={30} fill={PAPER} stroke={INK} strokeWidth={4} /><text x={s.x} y={s.y + 76} textAnchor="middle" fill={INK} style={BB(44)}>{i + 1}</text>
    </g>)}
    {/* the house at the top, windows lit */}
    <g transform="translate(930 860) scale(0.8)"><Ground x={0} y={4} rx={160} />
      <rect x={-130} y={-200} width={260} height={200} fill={PAPER} stroke={INK} strokeWidth={6} /><path d="M-160 -196 L0 -330 L160 -196Z" fill={LEAF} stroke={INK} strokeWidth={6} />
      <rect x={-30} y={-110} width={60} height={110} fill={SKY} stroke={INK} strokeWidth={5} />{[-90, 90].map((wx) => <rect key={wx} x={wx - 26} y={-160} width={52} height={52} fill={SUN} stroke={INK} strokeWidth={4} />)}</g>
    <Cast who="hero" pose={act(f, [[s45, 'waveA', 'smiling'], [s45 + 10, 'waveB', 'smiling'], [more, 'waveA', 'smiling'], [more + 10, 'celebrate', 'smiling']])} at={{ ...hero, x: 762 }} f={f} />
    {Array.from({ length: 14 }, (_, i) => { const t = clamp01((f - more - i * 2) / 30); return t > 0 && t < 1 ? <rect key={i} x={140 + (i * 67) % 800} y={200 + t * 900} width={16} height={26} fill={[TOM, SUN, LEAF, SKY, LILAC][i % 5]} transform={`rotate(${t * 360 + i * 30} ${148 + (i * 67) % 800} ${213 + t * 900})`} /> : null })}
    <Grade id="fz5-g" tint="#FFD8A0" tintO={0.04} vig={0.24} />
  </Shot>
}

const PiEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s41 = c('s41'), rem = c('s41:remembering'), s42 = c('s42'), salary = c('s42:salary'), over = c('s42:overnight')
  const s43 = c('s43'), plan = c('s43:plan'), cons = c('s43:consistently'), s44 = c('s44'), fut = c('s44:future'), dec = c('s44:decisions'), today = c('s44:today')
  const s45 = c('s45'), more = c('s45:more'), end = s45 + 70
  const shot = cut(f, [[s41, 'rem'], [s42, 'night'], [s43, 'tower'], [s44, 'bridge'], [s45, 'top']] as [number, string][])
  if (shot === 'rem') return <Remember f={f} s41={s41} rem={rem} next={s42} />
  if (shot === 'night') return <Overnight f={f} s42={s42} salary={salary} over={over} next={s43} />
  if (shot === 'tower') return <Tower f={f} s43={s43} plan={plan} cons={cons} next={s44} />
  if (shot === 'bridge') return <Bridge f={f} s44={s44} fut={fut} dec={dec} today={today} next={s45} />
  return <Top f={f} s45={s45} more={more} next={end} />
}

export const FP_END = [
  makePiece('fp-end', 'Ending: close on you as a lightbulb flicks on (worth remembering); at night a shooting star drags a HUGE SALARY $1,000,000 cheque across the sky and fizzles out over the city; holding your PLAN clipboard, a coin-brick tower rises one even course each month as the calendar flips (EVERY MONTH); on a TODAY → FUTURE bridge each coin you drop builds another floor of your future house; back at the top of the seven glowing stairs by your house you wave and confetti falls',
    { canvas: 'tall', mood: 'light', Component: PiEnd,
      beats: [...beat('s41', ['', 'remembering']), ...beat('s42', ['', 'security', 'salary', 'overnight']), ...beat('s43', ['', 'plan', 'earn', 'consistently', 'following']), ...beat('s44', ['', 'future', 'shaped', 'decisions', 'today']), ...beat('s45', ['', 'more', 'insights'])],
      scenes: [
        S('s41', 'lightbulb close', ['lightbulb', 'windows', 'wallpaper', 'dado']),
        S('s42', 'shooting star cheque', ['shooting star', 'cheque', 'stars', 'moon', 'skyline', 'bench']),
        S('s43', 'coin tower months', ['coin brick tower', 'calendar', 'plan clipboard', 'pendant lamp']),
        S('s44', 'today future bridge', ['bridge', 'river', 'coin slot box', 'future house', 'sun rays']),
        S('s45', 'top of stairs', ['seven stairs', 'house', 'sun rays', 'clouds', 'confetti']),
      ], sfx: [] }),
]
