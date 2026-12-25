// ============================================================
// "How to Become an Entrepreneur": shared props. Running example for the whole video: the painful problem is
// TANGLED CHARGER CABLES (a grumpy cable knot with a face), and your solution is THE BOX: a teal box with a gold
// star that takes a tangled cable in and gives it back neatly coiled. Coins, the jar, the counter, tickets,
// the billboard, the globe and the gears are all drawn here so every piece looks like one family.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { Glow, BB, IN, rnd, INK, PAPER, GOLD, GOLD2, RED, GREEN, GREEN2, BLUE, BLUE2, CORAL, PLUM, TEAL2, TEAL3, SLATEL, CARD, CARD2, WOOD, WOODL, Shadow, Sparkles } from './kit'

export const BOXT = '#1FB5A8', BOXT2 = '#12877D', BOXTL = '#7FE6DA'

// ---------------------------------------------------------------- the grumpy cable knot (the problem)
// # mood: angry | sad | none; wiggle uses t; s = scale; x,y = centre
export const CableKnot: React.FC<{ x: number; y: number; s?: number; t: number; mood?: 'angry' | 'sad' | 'none'; c?: string; o?: number }> = ({ x, y, s = 1, t, mood = 'angry', c = '#2A2F3A', o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 6) * 3})`} opacity={o}>
    <Shadow x={0} y={92} rx={90} />
    {[[0, 0, 70, 0], [20, -10, 60, 40], [-18, 12, 56, -30], [6, 20, 50, 70], [-10, -18, 64, 110]].map(([cx, cy, r, a], k) => (
      <ellipse key={k} cx={cx} cy={cy} rx={r} ry={r * 0.62} transform={`rotate(${(a as number) + Math.sin(t / 9 + k) * 6} ${cx} ${cy})`} fill="none" stroke={c} strokeWidth={13} />
    ))}
    {/* two plugs sticking out */}
    <path d="M-60 40 Q-110 80 -120 120" stroke={c} strokeWidth={13} fill="none" />
    <rect x={-142} y={116} width={44} height={34} rx={6} fill="#F2F4F8" stroke={INK} strokeWidth={5} />
    <path d="M-130 150 V164 M-110 150 V164" stroke={INK} strokeWidth={5} />
    <path d="M64 -30 Q120 -60 130 -100" stroke={c} strokeWidth={13} fill="none" />
    <rect x={112} y={-136} width={36} height={40} rx={6} fill="#F2F4F8" stroke={INK} strokeWidth={5} />
    {mood !== 'none' && <g>
      <circle cx={-22} cy={-6} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={22} cy={-6} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <circle cx={-20} cy={-4} r={6} fill={INK} /><circle cx={24} cy={-4} r={6} fill={INK} />
      {mood === 'angry'
        ? <><path d="M-40 -28 L-8 -18 M40 -28 L8 -18" stroke={INK} strokeWidth={6} strokeLinecap="round" /><path d="M-16 26 Q0 14 16 26" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></>
        : <><path d="M-38 -24 L-10 -28 M38 -24 L10 -28" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M-14 28 Q0 18 14 28" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></>}
    </g>}
  </g>
)

// # a neat coil of cable (the solved state)
export const NeatCoil: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = '#2A2F3A', o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={0} cy={-k * 12} rx={60} ry={20} fill="none" stroke={c} strokeWidth={11} />)}
    <rect x={-8} y={-62} width={16} height={22} rx={3} fill={GREEN} stroke={INK} strokeWidth={3} />
    <path d="M56 -10 Q90 0 96 30" stroke={c} strokeWidth={11} fill="none" />
    <rect x={84} y={28} width={30} height={26} rx={5} fill="#F2F4F8" stroke={INK} strokeWidth={4} />
  </g>
)

// ---------------------------------------------------------------- THE BOX (your product)
// # x,y = bottom centre; glow 0..1; simple = only one big button (MVP); crack 0..1 shows a crack (complaint)
export const TheBox: React.FC<{ x: number; y: number; s?: number; t?: number; glow?: number; r?: number; crack?: number; o?: number; press?: number }> = ({ x, y, s = 1, t = 0, glow = 0, r = 0, crack = 0, o = 1, press = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <Glow id={`tb-${Math.round(x)}-${Math.round(y)}`} x={0} y={-90} r={220} c={BOXTL} o={0.6 * glow} />}
    <Shadow x={0} y={4} rx={130} />
    <path d="M-110 0 V-150 L-80 -180 H110 V-30 L80 0Z" fill={BOXT2} stroke={INK} strokeWidth={6} />
    <rect x={-110} y={-150} width={190} height={150} rx={10} fill={BOXT} stroke={INK} strokeWidth={6} />
    <path d="M-110 -150 L-80 -180 H110 L80 -150Z" fill={BOXTL} stroke={INK} strokeWidth={5} />
    <path d="M-96 -136 H60" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
    {/* gold star logo */}
    <path transform="translate(-50 -80) scale(0.9)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill={GOLD} stroke={INK} strokeWidth={4} />
    {/* one big button */}
    <circle cx={30} cy={-76 + press * 4} r={26} fill={press > 0.5 ? GREEN : CORAL} stroke={INK} strokeWidth={5} />
    <circle cx={24} cy={-84 + press * 4} r={8} fill="#FFFFFF" opacity={0.5} />
    {/* slot on top */}
    <rect x={-40} y={-170} width={110} height={12} rx={6} fill={INK} />
    {crack > 0 && <path d={`M-20 -150 L-6 ${-150 + 40 * crack} L-24 ${-150 + 70 * crack} L-4 ${-150 + 110 * crack}`} stroke={INK} strokeWidth={5} fill="none" />}
    {glow > 0.6 && <Sparkles x={-120} y={-240} w={240} h={120} t={t} n={5} c={GOLD} />}
  </g>
)

// ---------------------------------------------------------------- coins, jar, money
export const Coin: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={5} rx={30} ry={30} fill={GOLD2} stroke={INK} strokeWidth={4} />
    <circle r={30} fill={GOLD} stroke={INK} strokeWidth={4} />
    <circle r={21} fill="none" stroke={GOLD2} strokeWidth={4} />
    <text y={11} textAnchor="middle" fill={GOLD2} style={BB(32, 0)}>$</text>
  </g>
)
// # glass jar filling with coins; fill 0..1
export const Jar: React.FC<{ x: number; y: number; s?: number; fill: number; label?: string; t?: number }> = ({ x, y, s = 1, fill, label, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={120} />
    <path d="M-100 0 Q-116 -150 -90 -230 H90 Q116 -150 100 0Z" fill="#DFF3FF" opacity={0.55} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.round(fill * 22) }, (_, k) => <ellipse key={k} cx={-70 + (k % 5) * 35 + (Math.floor(k / 5) % 2) * 16} cy={-18 - Math.floor(k / 5) * 34} rx={26} ry={12} fill={GOLD} stroke={INK} strokeWidth={3} />)}
    <rect x={-96} y={-262} width={192} height={36} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} />
    <path d="M-70 -210 Q-86 -120 -72 -30" stroke="#FFFFFF" strokeWidth={10} opacity={0.4} fill="none" strokeLinecap="round" />
    {label && <g><rect x={-70} y={-150} width={140} height={46} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} /><text y={-116} textAnchor="middle" fill={INK} style={BB(34, 2)}>{label}</text></g>}
    {fill > 0.8 && <Sparkles x={-110} y={-320} w={220} h={100} t={t} n={4} c={GOLD} />}
  </g>
)
export const CashStack: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={90} />
    {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 6} ${-k * 22})`}>
      <rect x={-80} y={-22} width={160} height={22} rx={4} fill="#7FCB8A" stroke={INK} strokeWidth={4} />
      <rect x={-20} y={-22} width={40} height={22} fill="#F2E6B0" stroke={INK} strokeWidth={3} />
    </g>)}
  </g>
)
export const Piggy: React.FC<{ x: number; y: number; s?: number; t?: number; happy?: boolean }> = ({ x, y, s = 1, t = 0, happy = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={110} />
    {[-60, -20, 30, 70].map((lx) => <rect key={lx} x={lx - 12} y={-36} width={24} height={36} rx={6} fill="#F08DA8" stroke={INK} strokeWidth={4} />)}
    <ellipse cx={0} cy={-100} rx={120} ry={84} fill="#FFA8BF" stroke={INK} strokeWidth={6} />
    <ellipse cx={112} cy={-100} rx={26} ry={30} fill="#F08DA8" stroke={INK} strokeWidth={5} />
    <circle cx={106} cy={-104} r={5} fill={INK} /><circle cx={120} cy={-96} r={5} fill={INK} />
    <circle cx={60} cy={-130} r={9} fill={INK} />
    <path d="M40 -176 L60 -210 L74 -170Z" fill="#F08DA8" stroke={INK} strokeWidth={4} />
    <rect x={-40} y={-186} width={70} height={10} rx={5} fill={INK} />
    {happy && <path d="M70 -84 Q84 -74 98 -84" stroke={INK} strokeWidth={4} fill="none" />}
    <path d={`M-120 -110 q-24 ${Math.sin(t / 6) * 10} -10 -30`} stroke={INK} strokeWidth={5} fill="none" />
  </g>
)

// ---------------------------------------------------------------- devices
export const Laptop: React.FC<{ x: number; y: number; s?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, glow = 0.4, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={240} />
    <path d="M-240 0 H240 L210 -20 H-210Z" fill="#C9D1DC" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={-320} width={400} height={300} rx={16} fill="#2A2F3A" stroke={INK} strokeWidth={6} />
    <rect x={-184} y={-304} width={368} height={268} rx={8} fill="#F4F8FF" />
    <Glow id={`lp-${Math.round(x)}`} x={0} y={-170} r={300} c="#BFE3FF" o={glow} />
    <g transform="translate(0 -170)">{children}</g>
  </g>
)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; rec?: number }> = ({ x, y, s = 1, r = 0, children, rec = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-140} width={140} height={280} rx={22} fill="#22202E" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-126} width={120} height={252} rx={14} fill="#EAF4FF" />
    {children}
    {rec > 0 && <g><circle cx={36} cy={-104} r={9} fill={RED} opacity={0.5 + 0.5 * rec} /><text x={-52} y={-96} fill={RED} style={BB(24, 1)}>REC</text></g>}
  </g>
)
// # a digital counter (sign-ups etc): value shown as is
export const Counter: React.FC<{ x: number; y: number; s?: number; value: string; label: string; c?: string }> = ({ x, y, s = 1, value, label, c = GREEN }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-90} width={340} height={180} rx={20} fill="#000" opacity={0.25} transform="translate(8 10)" />
    <rect x={-170} y={-90} width={340} height={180} rx={20} fill="#22263A" stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-70} width={300} height={100} rx={10} fill="#0F1222" />
    <text y={8} textAnchor="middle" fill={c} style={BB(92, 4)}>{value}</text>
    <text y={68} textAnchor="middle" fill="#C9D1DC" style={BB(34, 4)}>{label}</text>
  </g>
)
// # analog wall clock with sweeping hand
export const Clock: React.FC<{ x: number; y: number; s?: number; t: number; speed?: number }> = ({ x, y, s = 1, t, speed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill={PAPER} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${Math.cos(k * 0.5236) * 54} ${Math.sin(k * 0.5236) * 54} L${Math.cos(k * 0.5236) * 62} ${Math.sin(k * 0.5236) * 62}`} stroke={INK} strokeWidth={4} />)}
    <path d={`M0 0 L${Math.cos(t * speed / 8) * 48} ${Math.sin(t * speed / 8) * 48}`} stroke={RED} strokeWidth={5} strokeLinecap="round" />
    <path d={`M0 0 L${Math.cos(t * speed / 96) * 32} ${Math.sin(t * speed / 96) * 32}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle r={7} fill={INK} />
  </g>
)

// ---------------------------------------------------------------- speech bubble with a drawing inside
export const Bubble: React.FC<{ x: number; y: number; w?: number; h?: number; k: number; tail?: 'left' | 'right'; children?: React.ReactNode; fill?: string }> = ({ x, y, w = 260, h = 180, k, tail = 'left', children, fill = '#FFFFFF' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx={40} fill="#000" opacity={0.18} />
    <path d={tail === 'left' ? `M${-w / 2 + 50} ${h / 2 - 4} L${-w / 2 + 20} ${h / 2 + 50} L${-w / 2 + 96} ${h / 2 - 4}Z` : `M${w / 2 - 50} ${h / 2 - 4} L${w / 2 - 20} ${h / 2 + 50} L${w / 2 - 96} ${h / 2 - 4}Z`} fill={fill} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={40} fill={fill} stroke={INK} strokeWidth={5} />
    <path d={tail === 'left' ? `M${-w / 2 + 52} ${h / 2 - 3} H${-w / 2 + 94}` : `M${w / 2 - 52} ${h / 2 - 3} H${w / 2 - 94}`} stroke={fill} strokeWidth={8} />
    {children}
  </g>
)

// ---------------------------------------------------------------- tiny town person (crowds)
export const Tiny: React.FC<{ x: number; y: number; s?: number; c: string; skin?: string; t: number; k?: number; hold?: 'knot' | 'coin' | 'none' | 'heart'; o?: number }> = ({ x, y, s = 1, c, skin = '#8A5A3C', t, k = 0, hold = 'none', o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t / 5 + k)) * -3}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={2} rx={18} ry={5} fill="#0D0A1E" opacity={0.25} />
    <rect x={-10} y={-34} width={8} height={34} rx={4} fill="#2A2F4A" /><rect x={2} y={-34} width={8} height={34} rx={4} fill="#2A2F4A" />
    <rect x={-15} y={-74} width={30} height={44} rx={12} fill={c} stroke={INK} strokeWidth={3} />
    <circle cx={0} cy={-90} r={15} fill={skin} stroke={INK} strokeWidth={3} />
    <path d="M-15 -94 Q0 -112 15 -94" fill={INK} />
    {hold === 'knot' && <g transform="translate(22 -62) scale(0.22)"><ellipse rx={60} ry={40} fill="none" stroke="#2A2F3A" strokeWidth={16} /><ellipse rx={40} ry={56} fill="none" stroke="#2A2F3A" strokeWidth={16} transform="rotate(40)" /></g>}
    {hold === 'coin' && <Coin x={22} y={-70} s={0.4} />}
    {hold === 'heart' && <path transform="translate(0 -130) scale(0.7)" d="M0 10 C-30 -14 -20 -36 0 -22 C20 -36 30 -14 0 10Z" fill={CORAL} stroke={INK} strokeWidth={3} />}
  </g>
)

// ---------------------------------------------------------------- stamp + ticket
export const Ticket: React.FC<{ x: number; y: number; s?: number; r?: number; fixed: number; icon?: number }> = ({ x, y, s = 1, r = 0, fixed, icon = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-60} width={160} height={120} rx={6} fill={PAPER} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-46} r={8} fill={RED} stroke={INK} strokeWidth={3} />
    {/* complaint icon: a sad face */}
    <circle cx={-34} cy={4} r={22} fill="#FFE3A0" stroke={INK} strokeWidth={3} />
    <path d="M-42 14 Q-34 6 -26 14" stroke={INK} strokeWidth={3} fill="none" /><circle cx={-41} cy={-2} r={3} fill={INK} /><circle cx={-27} cy={-2} r={3} fill={INK} />
    <path d="M0 -6 H60 M0 10 H50 M0 26 H56" stroke="#C9C3B2" strokeWidth={5} strokeLinecap="round" />
    {fixed > 0 && <g transform={`rotate(-14) scale(${lerp(1.6, 1, clamp01(fixed))})`} opacity={clamp01(fixed * 2)}>
      <rect x={-70} y={-26} width={140} height={52} rx={8} fill="none" stroke={GREEN} strokeWidth={6} />
      <text y={16} textAnchor="middle" fill={GREEN} style={BB(42, 4)}>FIXED</text>
    </g>}
  </g>
)

// ---------------------------------------------------------------- gift box
export const Gift: React.FC<{ x: number; y: number; s?: number; c?: string; open?: number }> = ({ x, y, s = 1, c = PLUM, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={70} />
    <rect x={-60} y={-90} width={120} height={90} rx={6} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-12} y={-90} width={24} height={90} fill={GOLD} stroke={INK} strokeWidth={3} />
    <g transform={`translate(0 ${-open * 50}) rotate(${-open * 18})`}>
      <rect x={-70} y={-116} width={140} height={30} rx={6} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-12} y={-116} width={24} height={30} fill={GOLD} stroke={INK} strokeWidth={3} />
      <path d="M0 -116 C-40 -160 -60 -120 0 -116 C60 -120 40 -160 0 -116" fill={GOLD} stroke={INK} strokeWidth={4} />
    </g>
  </g>
)

// ---------------------------------------------------------------- gear (growth engine / system)
export const Gear: React.FC<{ x: number; y: number; r: number; a: number; c?: string; teeth?: number }> = ({ x, y, r, a, c = SLATEL, teeth = 10 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    {Array.from({ length: teeth }, (_, k) => <rect key={k} x={-r * 0.14} y={-r - r * 0.22} width={r * 0.28} height={r * 0.34} rx={4} fill={c} stroke={INK} strokeWidth={4} transform={`rotate(${(k * 360) / teeth})`} />)}
    <circle r={r} fill={c} stroke={INK} strokeWidth={5} />
    <circle r={r * 0.62} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.25} />
    <circle r={r * 0.28} fill={INK} opacity={0.75} />
  </g>
)

// ---------------------------------------------------------------- the step pill (short label)
export const StepPill: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; size?: number }> = ({ x, y, text, k, bg = GOLD, size = 64 }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.48 + size * 1.3
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-w / 2 + 8} y={-size * 0.72 + 10} width={w} height={size * 1.44} rx={size * 0.72} fill={INK} opacity={0.35} />
    <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.44} rx={size * 0.72} fill={bg} stroke={INK} strokeWidth={7} />
    <text y={size * 0.36} textAnchor="middle" fill={INK} style={BB(size, 3)}>{text}</text>
  </g>
}

export { rnd, IN }
