// ============================================================
// HERO EXPLAINS: "Pay Off Credit Card Debt Fast" (2026-12-17, job 20261217-1650). Shared palette, helpers, props.
// FRESH art direction for this video (owner: "redraw everything fresh, max quality, details dense, rich, polished"):
//   NIGHT (the debt): deep indigo + teal rooms, cool moonlight, cyan phone/laptop glow, one hot coral accent = the debt card.
//   DAY (the way out): sky blue, butter sun, mint and peach; warm light floods in as the debt shrinks.
// Ink lines are a deep blue-violet (not the plum ink of other videos). Every object has a shade side, a highlight,
// and a contact shadow. Running characters:
//   THE DEBT CARD: a coral credit card with a face and its balance on a little screen; chained to your ankle in the hook.
//   THE 0% CARD: a cool blue card with sunglasses.   THE EMERGENCY JAR: a mint glass jar with a green lid (the ending).
// ============================================================
import React from 'react'
import { easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#1E1B3A'
// night
export const NAVY0 = '#14153A', NAVY1 = '#1E2154', NAVY2 = '#2B3070', TEAL = '#2E7C8C', TEAL2 = '#1F5A68', CYAN = '#8AF0FF', LILAC = '#B49CFF', MOON = '#F4F1D8'
// day
export const SKY = '#9ED9FF', SKY2 = '#62B8F0', SUN = '#FFE07A', SUN2 = '#FFC845', MINT = '#9EE8C6', MINT2 = '#3FBF8A', PEACH = '#FFC9A8', PEACH2 = '#F4A27E', CREAM = '#FFF8EC'
// accents
export const CORAL = '#FF5A4E', CORAL2 = '#C9362E', BLUE0 = '#3D8DF0', BLUE1 = '#1E5CC0', GOLD = '#FFD34A', GOLD2 = '#E0A820', GREEN = '#2EBE76', RED = '#F0453A', STEEL = '#B4BDCB', STEEL2 = '#7D879A'
export const WOOD = '#B07A52', WOOD2 = '#7E5234', WOODL = '#D3A27A'

// ---------------------------------------------------------------- timing helpers
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.2 * (1 - t) }
export const tw = (f: number, a: number, d: number) => easeInOut(clamp01((f - a) / d))
export const fly = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, lift = 120) => {
  const t = easeInOut(clamp01((f - a) / d))
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t) - Math.sin(t * Math.PI) * lift, t }
}
export const money = (n: number) => '$' + Math.max(0, Math.round(n)).toLocaleString('en-US')

// ---------------------------------------------------------------- small shared bits
export const Shadow: React.FC<{ x: number; y: number; rx: number; ry?: number; o?: number }> = ({ x, y, rx, ry = rx * 0.14, o = 0.28 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#000" opacity={o} />

// # a label pill (2–3 words: it only names what the picture shows)
export const Pill: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; ink?: string; size?: number; r?: number }> = ({ x, y, text, k, bg = '#FFFFFF', ink = INK, size = 56, r = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${0.75 + 0.25 * k})`} opacity={Math.min(1, k)}>
    <rect x={-(text.length * size * 0.235 + 34)} y={-size * 0.64 + 6} width={text.length * size * 0.47 + 68} height={size * 1.14} rx={size * 0.5} fill="#000" opacity={0.25} />
    <rect x={-(text.length * size * 0.235 + 34)} y={-size * 0.64} width={text.length * size * 0.47 + 68} height={size * 1.14} rx={size * 0.5} fill={bg} stroke={INK} strokeWidth={7} />
    <text y={size * 0.3} textAnchor="middle" fill={ink} style={BB(size, 2)}>{text}</text>
  </g>
)

export const Check: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={40} fill={GREEN} stroke={INK} strokeWidth={6} />
    <path d="M-18 0 L-4 16 L20 -14" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)
export const Cross: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={40} fill={RED} stroke={INK} strokeWidth={6} />
    <path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
  </g>
)

// # speed / impact lines around a point
export const Burst: React.FC<{ x: number; y: number; r?: number; k: number; c?: string; n?: number }> = ({ x, y, r = 120, k, c = '#FFFFFF', n = 10 }) => k <= 0 || k >= 1 ? null : (
  <g opacity={1 - k}>
    {Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + 0.3, r0 = r * (0.5 + k * 0.6), r1 = r * (0.8 + k * 0.9)
      return <path key={i} d={`M${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0} L${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1}`} stroke={c} strokeWidth={9} strokeLinecap="round" />
    })}
  </g>
)
// # sparkles (twinkling 4-point stars)
export const Sparkles: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; c?: string; o?: number; seed?: number }> = ({ x, y, w, h, t, n = 8, c = '#FFFFFF', o = 1, seed = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const px = x + rnd(i, seed) * w, py = y + rnd(i, seed + 3) * h, s = (0.4 + 0.6 * Math.abs(Math.sin(t / 9 + i * 1.7))) * (10 + rnd(i, seed + 5) * 12)
      return <path key={i} d={`M${px} ${py - s} Q${px} ${py} ${px + s} ${py} Q${px} ${py} ${px} ${py + s} Q${px} ${py} ${px - s} ${py} Q${px} ${py} ${px} ${py - s}Z`} fill={c} />
    })}
  </g>
)
// # confetti falling (k 0..1 from start)
export const Confetti: React.FC<{ t: number; n?: number; o?: number; x0?: number; w?: number }> = ({ t, n = 40, o = 1, x0 = 0, w = SW }) => t <= 0 ? null : (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + rnd(i, 7) * w + Math.sin(t / 12 + i) * 30, y = -60 + ((t * (4 + rnd(i, 8) * 5) + rnd(i, 9) * 900) % 1700)
      const col = [CORAL, GOLD, MINT2, BLUE0, LILAC, SUN][i % 6]
      return <rect key={i} x={x} y={y} width={18} height={10} rx={3} fill={col} transform={`rotate(${t * 6 + i * 40} ${x + 9} ${y + 5})`} />
    })}
  </g>
)

// ---------------------------------------------------------------- money
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => {
  const sx = Math.max(0.18, Math.abs(Math.cos(spin * Math.PI * 2)))
  return <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`} opacity={o}>
    <circle r={30} fill={GOLD2} stroke={INK} strokeWidth={5} />
    <circle r={26} cx={-2} cy={-2} fill={GOLD} />
    <circle r={18} fill="none" stroke={GOLD2} strokeWidth={4} />
    <text y={11} textAnchor="middle" fill={GOLD2} style={BB(32)}>$</text>
    <path d="M-16 -16 Q-6 -24 6 -22" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} fill="none" strokeLinecap="round" />
  </g>
}
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-36} width={140} height={72} rx={8} fill="#86D29A" stroke={INK} strokeWidth={5} />
    <rect x={-58} y={-26} width={116} height={52} rx={6} fill="none" stroke="#3E9A58" strokeWidth={3} />
    <circle r={17} fill="#C2EBC9" stroke="#3E9A58" strokeWidth={3} />
    <text y={10} textAnchor="middle" fill="#2E7A44" style={BB(28)}>$</text>
  </g>
)
// # a stream of coins flying along an arc from (x0,y0) to (x1,y1); p = phase (frames), continuous while `on`
export const CoinStream: React.FC<{ x0: number; y0: number; x1: number; y1: number; t: number; n?: number; o?: number; lift?: number; speed?: number }> = ({ x0, y0, x1, y1, t, n = 6, o = 1, lift = 180, speed = 22 }) => o <= 0 ? null : (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const k = ((t / speed) + i / n) % 1
      return <Coin key={i} x={lerp(x0, x1, k)} y={lerp(y0, y1, k) - Math.sin(k * Math.PI) * lift} s={0.7 + 0.2 * Math.sin(k * Math.PI)} spin={t / 10 + i * 0.3} o={k < 0.08 ? k / 0.08 : k > 0.92 ? (1 - k) / 0.08 : 1} />
    })}
  </g>
)

// ---------------------------------------------------------------- THE DEBT CARD (coral, with a face + balance screen)
export type Mood = 'grump' | 'smug' | 'scared' | 'sad' | 'happy' | 'cool' | 'ko' | 'none'
export const Card: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; bal?: string; mood?: Mood; col?: [string, string]; t?: number; tag?: string; shades?: boolean; squash?: number; shadow?: boolean }> =
  ({ x, y, s = 1, r = 0, o = 1, bal, mood = 'grump', col = [CORAL, CORAL2], t = 0, tag, shades, squash = 0, shadow = true }) => {
    const blink = Math.sin(t / 37 + x) > 0.965 ? 0.12 : 1
    const breathe = 1 + Math.sin(t / 14 + x * 0.01) * 0.012
    return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + squash * 0.2)} ${s * breathe * (1 - squash * 0.2)})`} opacity={o}>
      {shadow && <ellipse cx={0} cy={126} rx={176} ry={20} fill="#000" opacity={0.25} />}
      {/* body: darker edge (thickness), face, stripe */}
      <rect x={-180} y={-104} width={360} height={224} rx={28} fill={col[1]} stroke={INK} strokeWidth={8} />
      <rect x={-180} y={-112} width={360} height={220} rx={28} fill={col[0]} stroke={INK} strokeWidth={8} />
      <path d="M-180 -56 H180 V-22 H-180Z" fill={col[1]} opacity={0.55} />
      {/* subtle wave pattern */}
      {[0, 1, 2].map((i) => <path key={i} d={`M-170 ${40 + i * 18} Q-90 ${20 + i * 18} 0 ${40 + i * 18} T170 ${40 + i * 18}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.12} fill="none" />)}
      {/* chip */}
      <rect x={-152} y={-8} width={60} height={46} rx={9} fill={GOLD} stroke={INK} strokeWidth={4} />
      <path d="M-152 15 H-92 M-122 -8 V38 M-140 -8 V2 M-104 28 V38" stroke={GOLD2} strokeWidth={3} />
      {/* contactless mark */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${-74 + i * 10} ${-4 - i * 4} Q${-66 + i * 12} ${15} ${-74 + i * 10} ${34 + i * 4}`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />)}
      {/* gloss */}
      <path d="M-160 -94 Q-40 -116 70 -96" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.35} fill="none" />
      {tag && <text x={160} y={-70} textAnchor="end" fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" style={BB(44, 2)}>{tag}</text>}
      {/* face */}
      {mood !== 'none' && <g transform="translate(66 8)">
        {mood === 'ko'
          ? <g>{[-34, 34].map((ex) => <path key={ex} d={`M${ex - 14} -14 L${ex + 14} 14 M${ex + 14} -14 L${ex - 14} 14`} stroke={INK} strokeWidth={7} strokeLinecap="round" />)}<path d="M-24 46 Q0 30 24 46" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
          : <g>
            <ellipse cx={-34} cy={0} rx={19} ry={23 * blink} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            <ellipse cx={34} cy={0} rx={19} ry={23 * blink} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            {blink > 0.5 && <><circle cx={-30} cy={mood === 'scared' ? -5 : 4} r={8} fill={INK} /><circle cx={38} cy={mood === 'scared' ? -5 : 4} r={8} fill={INK} /><circle cx={-27} cy={0} r={3} fill="#FFFFFF" /><circle cx={41} cy={0} r={3} fill="#FFFFFF" /></>}
            {mood === 'grump' && <path d="M-60 -32 L-14 -14 M60 -32 L14 -14" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
            {mood === 'smug' && <path d="M-56 -24 Q-34 -36 -12 -24 M12 -24 Q34 -36 56 -24" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />}
            {(mood === 'sad' || mood === 'scared') && <path d="M-56 -18 L-14 -32 M56 -18 L14 -32" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
            {mood === 'grump' && <path d="M-26 52 Q0 36 26 52" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />}
            {mood === 'smug' && <path d="M-30 40 Q4 64 34 36" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />}
            {mood === 'sad' && <><path d="M-24 56 Q0 40 24 56" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-40 22 q-6 16 0 22 q6 -6 0 -22" fill={CYAN} stroke={INK} strokeWidth={3} /></>}
            {mood === 'scared' && <ellipse cx={0} cy={48} rx={15} ry={20} fill={INK} />}
            {(mood === 'happy' || mood === 'cool') && <path d="M-30 38 Q0 66 30 38" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />}
          </g>}
        {(shades || mood === 'cool') && <g><rect x={-62} y={-20} width={54} height={34} rx={10} fill={INK} /><rect x={8} y={-20} width={54} height={34} rx={10} fill={INK} /><path d="M-8 -6 H8" stroke={INK} strokeWidth={6} /><path d="M-52 -12 l14 0" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} /></g>}
      </g>}
      {bal !== undefined && <g>
        <rect x={-154} y={56} width={Math.max(150, bal.length * 25 + 34)} height={46} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <text x={-138} y={91} fill={col[1]} style={BB(40, 1)}>{bal}</text>
      </g>}
    </g>
  }

// # a chain from (x0,y0) to (x1,y1); slack 0 = tight, 1 = hanging low
export const Chain: React.FC<{ x0: number; y0: number; x1: number; y1: number; slack?: number; o?: number }> = ({ x0, y0, x1, y1, slack = 0.4, o = 1 }) => {
  const n = Math.max(6, Math.round(Math.hypot(x1 - x0, y1 - y0) / 32))
  const pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return { x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 90 * slack } })
  const ang = (i: number) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)]; return Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI }
  return <g opacity={o}>
    {pts.map((p, i) => i % 2 ? <rect key={i} x={p.x - 17} y={p.y - 5} width={34} height={10} rx={5} fill={STEEL} stroke={INK} strokeWidth={4} transform={`rotate(${ang(i)} ${p.x} ${p.y})`} /> : null)}
    {pts.map((p, i) => i % 2 ? null : <g key={`o${i}`} transform={`rotate(${ang(i)} ${p.x} ${p.y})`}><ellipse cx={p.x} cy={p.y} rx={19} ry={12} fill="none" stroke={INK} strokeWidth={11} /><ellipse cx={p.x} cy={p.y} rx={19} ry={12} fill="none" stroke={STEEL} strokeWidth={5} /><path d={`M${p.x - 10} ${p.y - 9} q8 -4 16 0`} stroke="#FFFFFF" strokeWidth={2.5} fill="none" opacity={0.8} /></g>)}
  </g>
}
export const Cuff: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-32} y={-17} width={64} height={34} rx={13} fill={STEEL} stroke={INK} strokeWidth={6} />
    <rect x={-26} y={-12} width={52} height={8} rx={4} fill="#FFFFFF" opacity={0.5} />
    <g transform={`rotate(${-open * 50} 30 -4)`}><rect x={18} y={-10} width={22} height={20} rx={5} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
  </g>
)

// # tear-off YEAR pad; year fractional = page tearing
export const YearPad: React.FC<{ x: number; y: number; s?: number; year: number; col?: string }> = ({ x, y, s = 1, year, col = CORAL }) => {
  const yr = Math.floor(year), flip = year - yr
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-34} width={12} height={34} rx={6} fill={STEEL} stroke={INK} strokeWidth={4} />
    <rect x={-146} y={10} width={300} height={250} rx={16} fill="#000" opacity={0.22} />
    {[8, 4].map((d) => <rect key={d} x={-150 + d} y={d} width={300} height={250} rx={16} fill="#E9E4F4" stroke={INK} strokeWidth={5} />)}
    <rect x={-150} y={0} width={300} height={250} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-150} y={0} width={300} height={62} rx={16} fill={col} stroke={INK} strokeWidth={7} />
    {[-90, -30, 30, 90].map((rx) => <circle key={rx} cx={rx} cy={14} r={7} fill={INK} />)}
    <text x={0} y={48} textAnchor="middle" fill="#FFFFFF" style={BB(40, 3)}>YEAR</text>
    <text x={0} y={200} textAnchor="middle" fill={INK} style={BB(132, 1)}>{flip > 0 ? yr + 1 : yr}</text>
    {flip > 0 && <g transform={`translate(${flip * 280} ${-flip * 100 + flip * flip * 420}) rotate(${flip * 75})`} opacity={flip < 0.7 ? 1 : (1 - flip) / 0.3}>
      <rect x={-150} y={62} width={300} height={188} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <text x={0} y={200} textAnchor="middle" fill={INK} style={BB(132, 1)}>{yr}</text>
    </g>}
  </g>
}

// ---------------------------------------------------------------- tools / gadgets
export const Scissors: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number; o?: number }> = ({ x, y, s = 1, r = 0, open = 0.6, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {[1, -1].map((d) => <g key={d} transform={`rotate(${d * open * 18})`}>
      <path d={`M0 0 L156 ${d * -9} L156 ${d * 7} Z`} fill={STEEL} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M10 ${d * -3} L140 ${d * -7}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />
      <ellipse cx={-58} cy={d * 27} rx={38} ry={25} fill="none" stroke={INK} strokeWidth={19} />
      <ellipse cx={-58} cy={d * 27} rx={38} ry={25} fill="none" stroke={CORAL} strokeWidth={11} />
    </g>)}
    <circle r={10} fill={GOLD} stroke={INK} strokeWidth={4} />
  </g>
)
export const Target: React.FC<{ x: number; y: number; s?: number; o?: number; hit?: number }> = ({ x, y, s = 1, o = 1, hit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={80} rx={60} ry={10} fill="#000" opacity={0.25} />
    {[72, 54, 36, 18].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#FFFFFF' : CORAL} stroke={INK} strokeWidth={5} />)}
    {hit > 0 && <g transform={`translate(${(1 - hit) * 180} ${-(1 - hit) * 70}) rotate(-20)`}>
      <path d="M0 0 L112 0" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M112 0 l26 -17 M112 0 l26 17 M98 0 l26 -17 M98 0 l26 17" stroke={BLUE0} strokeWidth={7} strokeLinecap="round" />
    </g>}
  </g>
)
// # phone body; children drawn in screen coords (screen = 0,0 .. 300×560 with origin top-left)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; glow?: number; children?: React.ReactNode; id: string }> = ({ x, y, s = 1, r = 0, o = 1, glow = 0.4, children, id }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <Glow id={`${id}-pg`} x={0} y={0} r={420} c={CYAN} o={glow} />
    <rect x={-170} y={-310} width={340} height={620} rx={50} fill="#23243A" stroke={INK} strokeWidth={9} />
    <rect x={-160} y={-300} width={320} height={600} rx={42} fill="#2F3150" />
    <g transform="translate(-150 -280)">
      <rect x={0} y={0} width={300} height={560} rx={30} fill="#F6F8FC" />
      {children}
    </g>
    <rect x={-44} y={-290} width={88} height={22} rx={11} fill="#23243A" />
    <path d="M-140 -270 L-60 -270 L-140 -170Z" fill="#FFFFFF" opacity={0.08} />
  </g>
)
// # a cartoon hand holding something from below (skin = hero's navy-blue skin)
export const HERO_SKIN = '#22356E', HERO_SKIN2 = '#182756', JACKET = '#2F7FD8', JACKET2 = '#1F5CB0'
export const HoldHand: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70 120 Q-90 260 -60 420 H110 Q120 260 90 120Z" fill={JACKET} stroke={INK} strokeWidth={8} />
    <path d="M-50 140 Q-60 260 -40 400" stroke={JACKET2} strokeWidth={14} fill="none" opacity={0.6} />
    <rect x={-74} y={96} width={176} height={48} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M-60 100 Q-110 40 -86 -30 Q-70 -60 -50 -40 Q-40 0 -36 40 L80 40 Q100 -10 120 -6 Q136 0 120 60 Q100 110 60 110 H-40Z" fill={HERO_SKIN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M90 20 Q110 0 118 8" stroke={HERO_SKIN2} strokeWidth={6} fill="none" />
  </g>
)

// # laptop (screen children in coords 0..560 × 0..340)
export const Laptop: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; id: string; glow?: number }> = ({ x, y, s = 1, children, id, glow = 0.45 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={`${id}-lg`} x={0} y={-200} r={520} c={CYAN} o={glow} />
    <rect x={-320} y={-420} width={640} height={410} rx={24} fill="#2A2C44" stroke={INK} strokeWidth={9} />
    <g transform="translate(-280 -390)"><rect x={0} y={0} width={560} height={350} rx={8} fill="#F6F8FC" />{children}</g>
    <path d="M-380 0 H380 L350 36 H-350Z" fill="#C9CEDA" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-60} y={2} width={120} height={12} rx={6} fill="#9AA2B4" />
  </g>
)

// # the EMERGENCY jar (mint glass, green lid, fills with coins/bills 0..1)
export const EJar: React.FC<{ x: number; y: number; s?: number; fill?: number; o?: number; id: string; label?: boolean; t?: number }> = ({ x, y, s = 1, fill = 0, o = 1, id, label = true, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={8} rx={150} ry={20} fill="#000" opacity={0.25} />
    <defs><clipPath id={`${id}-cl`}><path d="M-110 -300 Q-140 -280 -140 -220 V-40 Q-140 0 -100 0 H100 Q140 0 140 -40 V-220 Q140 -280 110 -300Z" /></clipPath></defs>
    <path d="M-110 -300 Q-140 -280 -140 -220 V-40 Q-140 0 -100 0 H100 Q140 0 140 -40 V-220 Q140 -280 110 -300Z" fill={MINT} fillOpacity={0.35} />
    <g clipPath={`url(#${id}-cl)`}>
      {Array.from({ length: Math.round(fill * 34) }, (_, k) => {
        const row = Math.floor(k / 6), col = k % 6
        return k % 5 === 2
          ? <rect key={k} x={-120 + col * 42} y={-34 - row * 26} width={80} height={36} rx={5} fill="#86D29A" stroke={INK} strokeWidth={3} transform={`rotate(${(rnd(k, 2) - 0.5) * 30} ${-80 + col * 42} ${-16 - row * 26})`} />
          : <ellipse key={k} cx={-110 + col * 44 + (row % 2) * 20} cy={-18 - row * 26} rx={26} ry={12} fill={GOLD} stroke={INK} strokeWidth={3} />
      })}
    </g>
    <path d="M-110 -300 Q-140 -280 -140 -220 V-40 Q-140 0 -100 0 H100 Q140 0 140 -40 V-220 Q140 -280 110 -300Z" fill="none" stroke={INK} strokeWidth={8} />
    <path d="M-110 -240 Q-122 -150 -112 -60" stroke="#FFFFFF" strokeWidth={14} opacity={0.55} fill="none" strokeLinecap="round" />
    <rect x={-122} y={-346} width={244} height={52} rx={14} fill={MINT2} stroke={INK} strokeWidth={7} />
    <path d="M-110 -330 H110" stroke="#FFFFFF" strokeWidth={4} opacity={0.4} />
    {label && <g transform="translate(0 -170)"><rect x={-112} y={-30} width={224} height={60} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fill={MINT2} style={BB(40, 2)}>EMERGENCY</text></g>}
    <Sparkles x={-120} y={-320} w={240} h={300} t={t} n={4} o={0.6 * fill} seed={4} />
  </g>
)

// # a paper bill (with a coloured header)
export const PaperBill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; title: string; amt: string; col?: string }> = ({ x, y, s = 1, r = 0, o = 1, title, amt, col = BLUE0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-104} y={-126} width={220} height={270} rx={10} fill="#000" opacity={0.2} />
    <rect x={-110} y={-135} width={220} height={270} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-110} y={-135} width={220} height={60} rx={10} fill={col} stroke={INK} strokeWidth={6} />
    <text x={0} y={-92} textAnchor="middle" fill="#FFFFFF" style={BB(40, 2)}>{title}</text>
    {[-40, -10, 20].map((ly) => <rect key={ly} x={-84} y={ly} width={ly === 20 ? 90 : 160} height={12} rx={6} fill="#D9DEEA" />)}
    <text x={0} y={108} textAnchor="middle" fill={INK} style={BB(56, 1)}>{amt}</text>
  </g>
)

// # snail (for the minimum-payment race), carries a little coral card shell
export const Snail: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const st = Math.sin(t / 6) * 4
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill="#000" opacity={0.25} />
    <path d={`M-120 0 Q-120 -40 -60 -40 H70 Q120 -40 130 ${-70 + st} L144 ${-108 + st}`} fill="none" stroke={INK} strokeWidth={8} />
    <path d="M-124 2 Q-126 -46 -60 -46 H90 Q120 -46 120 -10 Q120 4 100 4 H-110Z" fill="#C9E86A" stroke={INK} strokeWidth={7} />
    <path d={`M100 -40 Q118 -60 120 ${-96 + st} M112 -40 Q140 -58 150 ${-92 + st}`} stroke={INK} strokeWidth={6} fill="none" />
    <circle cx={120} cy={-98 + st} r={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={150} cy={-94 + st} r={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <circle cx={123} cy={-97 + st} r={4} fill={INK} /><circle cx={153} cy={-93 + st} r={4} fill={INK} />
    <path d="M100 -18 q10 6 18 0" stroke={INK} strokeWidth={4} fill="none" />
    {/* shell = a little coral card rolled up */}
    <g transform="translate(-10 -96)">
      <circle r={74} fill={CORAL} stroke={INK} strokeWidth={8} />
      <path d="M0 0 m-50 0 a50 50 0 1 1 50 50 a36 36 0 1 1 -36 -36 a22 22 0 1 1 22 22" fill="none" stroke={CORAL2} strokeWidth={8} />
      <path d="M-50 -40 Q-20 -70 20 -66" stroke="#FFFFFF" strokeWidth={8} opacity={0.4} fill="none" strokeLinecap="round" />
    </g>
  </g>
}

// # a neon sign title card for each step: brick wall at night, neon "STEP n" flickers on, the step's prop below
export const StepCard: React.FC<{ id: string; t: number; k: number; word: string; n: string; neon: string; wall: [string, string]; children?: React.ReactNode }> = ({ id, t, k, word, n, neon, wall, children }) => {
  const flick = k < 1 ? (Math.sin(t * 3.1) > 0 ? 1 : 0.35) * k : 1
  return <g>
    <Grad id={`${id}-w`} top={wall[0]} bottom={wall[1]} />
    {/* bricks */}
    {Array.from({ length: 34 }, (_, r) => Array.from({ length: 7 }, (_, c2) => <rect key={`${r}-${c2}`} x={c2 * 170 - (r % 2) * 85 - 20} y={r * 58} width={162} height={50} rx={6} fill="#FFFFFF" opacity={0.035 + rnd(r * 9 + c2, 3) * 0.035} />))}
    {/* a shelf/ledge below with soft floor */}
    <rect x={0} y={1330} width={SW} height={600} fill={wall[1]} />
    <rect x={0} y={1320} width={SW} height={22} fill="#000" opacity={0.3} />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M0 ${1370 + k * 60} H${SW}`} stroke="#000" strokeWidth={4} opacity={0.18} />)}
    {Array.from({ length: 14 }, (_, k) => <path key={`v${k}`} d={`M${(k * 173 + (k % 3) * 50) % SW} ${1340 + (k % 10) * 60} v60`} stroke="#000" strokeWidth={4} opacity={0.15} />)}
    <ellipse cx={540} cy={1400} rx={420} ry={60} fill={neon} opacity={0.18} />
    {/* neon glow */}
    <Glow id={`${id}-ng`} x={540} y={520} r={560} c={neon} o={0.55 * flick} />
    <g transform="translate(540 560)" opacity={0.25 + 0.75 * flick}>
      {/* sign backing */}
      <rect x={-420} y={-250} width={840} height={400} rx={40} fill="#000" opacity={0.25} />
      <rect x={-420} y={-250} width={840} height={400} rx={40} fill="none" stroke={neon} strokeWidth={10} opacity={0.9} />
      <rect x={-420} y={-250} width={840} height={400} rx={40} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.8} />
      <text x={0} y={-80} textAnchor="middle" fill="#FFFFFF" stroke={neon} strokeWidth={8} paintOrder="stroke" style={BB(120, 14)}>STEP</text>
      <text x={0} y={110} textAnchor="middle" fill="#FFFFFF" stroke={neon} strokeWidth={10} paintOrder="stroke" style={BB(210, 8)}>{word}</text>
      {/* the wires */}
      <path d="M-300 -250 V-560 M300 -250 V-560" stroke="#111" strokeWidth={5} />
    </g>
    {/* number badge */}
    <g transform={`translate(860 330) scale(${spring(t, 0) * k})`}>
      <circle r={70} fill={neon} stroke={INK} strokeWidth={8} /><text y={34} textAnchor="middle" fill={INK} style={BB(100)}>{n}</text>
    </g>
    {/* a wooden ledge with little props so the lower half is never empty */}
    <rect x={60} y={1210} width={960} height={34} rx={10} fill={WOOD} stroke={INK} strokeWidth={7} />
    <rect x={60} y={1244} width={960} height={14} fill="#000" opacity={0.25} />
    <g transform="translate(150 1210)"><path d="M-36 0 l8 -70 h56 l8 70z" fill={PEACH2} stroke={INK} strokeWidth={5} /><path d="M0 -70 q-46 -80 -12 -140 M0 -70 q36 -90 70 -100 M0 -70 q0 -70 12 -150" stroke={MINT2} strokeWidth={13} fill="none" strokeLinecap="round" /></g>
    <g transform="translate(930 1210)"><rect x={-60} y={-110} width={120} height={110} rx={12} fill="#2E2E44" stroke={INK} strokeWidth={6} /><circle cx={-24} cy={-56} r={26} fill="#4A4A66" stroke={INK} strokeWidth={4} /><circle cx={30} cy={-56} r={16} fill="#4A4A66" stroke={INK} strokeWidth={4} /><circle cx={-24} cy={-56} r={8 + Math.abs(Math.sin(t / 4)) * 6} fill={neon} opacity={0.7} /></g>
    <g transform={`translate(540 1060) scale(${k * 1.25})`}>{children}</g>
    <Sparkles x={80} y={150} w={920} h={1100} t={t} n={10} o={0.5} seed={id.length} />
  </g>
}
