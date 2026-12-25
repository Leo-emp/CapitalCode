// ============================================================
// HERO EXPLAINS: "How to Get an 800 Credit Score" (2026-12-18, job 20261218-0103). Shared palette, helpers, props.
// FRESH art direction for this video (owner: "max quality, rich, details dense and polished, fresh drawings"):
//   Warm daylight interiors (honey wood, cream plaster, sage and terracotta) with ONE running hero object:
//   THE SCORE DIAL — a brass-rimmed gauge whose needle and number climb every step (640 → 700 → 745 → 780 → 812).
//   Its arc runs red → amber → green; the number glows green past 800.
// Ink lines are a warm deep brown-violet. Every object has a shade side, a highlight and a contact shadow.
// Other running characters: credit cards with small expressive eyes (the OLDEST CARD wears tiny reading glasses),
// a phone with an AUTOPAY toggle, and the CREDIT REPORT (a clipboard document).
// ============================================================
import React from 'react'
import { easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#2B1F33'
// warm day
export const CREAM = '#FFF6E6', PLASTER = '#F6E3C8', PLASTER2 = '#E9CBA6', HONEY = '#D9944E', HONEY2 = '#A8662E', HONEYL = '#EDB87A'
export const SAGE = '#9CC5A1', SAGE2 = '#5E9A6C', TERRA = '#D96F4E', TERRA2 = '#A84A31', SKY = '#A8DBFF', SKY2 = '#6BB8EE', SUN = '#FFE38A', SUN2 = '#FFC845'
// evening / night accents
export const DUSK0 = '#232043', DUSK1 = '#37306A', DUSK2 = '#51468F', LAMP = '#FFD58A', CYAN = '#8AF0FF'
// score colours
export const RED = '#E8483E', AMBER = '#F5A623', LIME = '#B8D94A', GREEN = '#2FBF71', GREEN2 = '#1E8C52', GOLD = '#FFD34A', GOLD2 = '#D9A21C'
export const BLUE0 = '#3D8DF0', BLUE1 = '#1E5CC0', PLUM = '#7E5BD6', PLUM2 = '#5A3BA8', STEEL = '#B9C2CF', STEEL2 = '#7D879A', PAPER = '#FFFDF6'

// ---------------------------------------------------------------- timing helpers
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.22 * (1 - t) }
export const tw = (f: number, a: number, d: number) => easeInOut(clamp01((f - a) / d))
export const fly = (f: number, a: number, d: number, x0: number, y0: number, x1: number, y1: number, lift = 120) => {
  const t = easeInOut(clamp01((f - a) / d))
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t) - Math.sin(t * Math.PI) * lift, t }
}
export const money = (n: number) => '$' + Math.max(0, Math.round(n)).toLocaleString('en-US')
// # count a number from a to b between frames t0 and t0+d
export const count = (f: number, t0: number, d: number, a: number, b: number) => Math.round(lerp(a, b, tw(f, t0, d)))

// ---------------------------------------------------------------- small shared bits
export const Shadow: React.FC<{ x: number; y: number; rx: number; ry?: number; o?: number }> = ({ x, y, rx, ry = rx * 0.16, o = 0.22 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#3A1E10" opacity={o} />

export const Pill: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; ink?: string; size?: number; r?: number }> = ({ x, y, text, k, bg = GOLD, ink = INK, size = 50, r = 0 }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.5 + size * 1.2
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <rect x={-w / 2 + 6} y={-size * 0.72 + 8} width={w} height={size * 1.44} rx={size * 0.72} fill={INK} opacity={0.3} />
    <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.44} rx={size * 0.72} fill={bg} stroke={INK} strokeWidth={6} />
    <text y={size * 0.36} textAnchor="middle" fill={ink} style={BB(size, 2)}>{text}</text>
  </g>
}

export const Check: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={40} fill={GREEN} stroke={INK} strokeWidth={6} />
    <path d="M-18 0 L-4 14 L20 -14" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)
export const Cross: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={40} fill={RED} stroke={INK} strokeWidth={6} />
    <path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
  </g>
)
// # star burst behind a payoff moment (k 0..1 grows then fades)
export const Burst: React.FC<{ x: number; y: number; r?: number; k: number; c?: string; n?: number }> = ({ x, y, r = 140, k, c = GOLD, n = 12 }) => {
  if (k <= 0 || k >= 1) return null
  return <g transform={`translate(${x} ${y})`} opacity={1 - k}>
    {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, r0 = r * (0.3 + k * 0.5), r1 = r * (0.6 + k * 0.7); return <path key={i} d={`M${Math.cos(a) * r0} ${Math.sin(a) * r0} L${Math.cos(a) * r1} ${Math.sin(a) * r1}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}
  </g>
}
export const Sparkles: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; c?: string; o?: number; seed?: number }> = ({ x, y, w, h, t, n = 10, c = '#FFFFFF', o = 0.8, seed = 1 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const tw2 = 0.5 + 0.5 * Math.sin(t / 7 + k * 1.7 + seed); const sx = x + rnd(k, seed) * w, sy = y + rnd(k, seed + 3) * h, s = 6 + rnd(k, seed + 5) * 10; return <path key={k} d={`M${sx} ${sy - s} L${sx + s * 0.3} ${sy - s * 0.3} L${sx + s} ${sy} L${sx + s * 0.3} ${sy + s * 0.3} L${sx} ${sy + s} L${sx - s * 0.3} ${sy + s * 0.3} L${sx - s} ${sy} L${sx - s * 0.3} ${sy - s * 0.3}Z`} fill={c} opacity={o * tw2} /> })}</g>
)
export const Confetti: React.FC<{ t: number; n?: number; o?: number; x0?: number; w?: number; top?: number }> = ({ t, n = 44, o = 1, x0 = 0, w = SW, top = -40 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const x = x0 + rnd(k, 2) * w + Math.sin(t / 9 + k) * 26, y = top + ((t * (5 + rnd(k, 3) * 6) + rnd(k, 4) * 1700) % 1700), c = [GOLD, GREEN, TERRA, BLUE0, PLUM, SKY][k % 6]; return <rect key={k} x={x} y={y} width={16} height={9} rx={2} fill={c} transform={`rotate(${t * 6 + k * 40} ${x} ${y})`} /> })}</g>
)

// ---------------------------------------------------------------- THE SCORE DIAL (running object)
// # score 300..850 mapped onto a 240° arc; colour by band; brass rim; needle springs to `score`
const arcPt = (r: number, a: number) => ({ x: Math.cos(a) * r, y: Math.sin(a) * r })
const A0 = (150 * Math.PI) / 180, A1 = (390 * Math.PI) / 180
const scoreAngle = (s: number) => lerp(A0, A1, clamp01((s - 300) / 550))
export const scoreColor = (s: number) => (s < 580 ? RED : s < 670 ? AMBER : s < 740 ? LIME : GREEN)
export const ScoreDial: React.FC<{ x: number; y: number; s?: number; score: number; id: string; glow?: number; label?: boolean; t?: number }> = ({ x, y, s = 1, score, id, glow = 0, label = true, t = 0 }) => {
  const R = 150
  const bands: [number, number, string][] = [[300, 580, RED], [580, 670, AMBER], [670, 740, LIME], [740, 850, GREEN]]
  const arc = (a: number, b: number, r: number) => { const p = arcPt(r, scoreAngle(a)), q = arcPt(r, scoreAngle(b)); const large = scoreAngle(b) - scoreAngle(a) > Math.PI ? 1 : 0; return `M${p.x} ${p.y} A${r} ${r} 0 ${large} 1 ${q.x} ${q.y}` }
  const na = scoreAngle(score), tip = arcPt(R - 34, na)
  const c = scoreColor(score)
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={`${id}-g`} x={0} y={0} r={300} c={c} o={0.25 + glow * 0.45} />
    <circle r={R + 34} fill="#2A2238" stroke={INK} strokeWidth={10} />
    <circle r={R + 22} fill="none" stroke={GOLD2} strokeWidth={10} />
    <circle r={R + 22} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="4 10" opacity={0.8} />
    <defs><radialGradient id={`${id}-face`} cx="0.45" cy="0.35" r="0.7"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#EFE0C4" /></radialGradient></defs>
    <circle r={R + 8} fill={`url(#${id}-face)`} />
    {bands.map(([a, b, col]) => <path key={a} d={arc(a, b, R - 12)} stroke={col} strokeWidth={22} fill="none" />)}
    {Array.from({ length: 12 }, (_, k) => { const a = lerp(A0, A1, k / 11), p = arcPt(R - 30, a), q = arcPt(R - 44, a); return <path key={k} d={`M${p.x} ${p.y} L${q.x} ${q.y}`} stroke={INK} strokeWidth={4} opacity={0.6} /> })}
    {/* needle */}
    <path d={`M${arcPt(14, na + Math.PI / 2).x} ${arcPt(14, na + Math.PI / 2).y} L${tip.x} ${tip.y} L${arcPt(14, na - Math.PI / 2).x} ${arcPt(14, na - Math.PI / 2).y}Z`} fill={INK} />
    <circle r={20} fill={GOLD} stroke={INK} strokeWidth={5} />
    <text y={92} textAnchor="middle" fill={c === LIME ? '#6E8A1E' : c} stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(92, 2)}>{Math.round(score)}</text>
    {label && <text y={128} textAnchor="middle" fill={STEEL2} style={BB(26, 5)}>CREDIT SCORE</text>}
    {score >= 800 && <Sparkles x={-R} y={-R} w={R * 2} h={R * 2} t={t} n={8} c={GOLD} />}
  </g>
}

// ---------------------------------------------------------------- credit card with eyes
export type Mood = 'calm' | 'happy' | 'scared' | 'sleepy' | 'sad' | 'none'
export const CCard: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; col?: [string, string]; mood?: Mood; label?: string; glasses?: boolean; t?: number; dust?: number }> = ({ x, y, s = 1, r = 0, o = 1, col = [BLUE0, BLUE1], mood = 'calm', label, glasses, t = 0, dust = 0 }) => {
  const blink = Math.sin(t / 41 + x * 0.01) > 0.97 ? 0.15 : 1
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-88} width={300} height={190} rx={22} fill="#000" opacity={0.22} transform="translate(8 12)" />
    <rect x={-150} y={-95} width={300} height={190} rx={22} fill={col[0]} stroke={INK} strokeWidth={7} />
    <path d="M-150 -40 Q0 -80 150 -30 V-95 H-150Z" fill="#FFFFFF" opacity={0.14} />
    <rect x={-150} y={-62} width={300} height={30} fill={col[1]} opacity={0.6} />
    <rect x={-118} y={-8} width={56} height={42} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} />
    <path d="M-118 13 H-62 M-90 -8 V34" stroke={GOLD2} strokeWidth={3} />
    {label && <text x={-118} y={78} fill="#FFFFFF" style={BB(30, 3)}>{label}</text>}
    {mood !== 'none' && <g transform="translate(60 8)">
      {[-30, 30].map((ex) => <g key={ex}>
        <ellipse cx={ex} cy={0} rx={19} ry={mood === 'sleepy' ? 4 : 23 * blink} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        {mood !== 'sleepy' && <circle cx={ex + (mood === 'scared' ? 0 : 4)} cy={mood === 'sad' ? 6 : 2} r={mood === 'scared' ? 6 : 10} fill={INK} />}
      </g>)}
      {mood === 'happy' && <path d="M-22 38 Q0 58 22 38" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {mood === 'scared' && <ellipse cx={0} cy={46} rx={11} ry={14} fill={INK} />}
      {mood === 'sad' && <path d="M-18 50 Q0 36 18 50" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {mood === 'calm' && <path d="M-14 42 H14" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
      {mood === 'sleepy' && <text x={46} y={-40} fill="#FFFFFF" style={BB(40)} opacity={0.5 + 0.5 * Math.sin(t / 10)}>z</text>}
      {glasses && <g><circle cx={-30} cy={0} r={27} fill="none" stroke={INK} strokeWidth={5} /><circle cx={30} cy={0} r={27} fill="none" stroke={INK} strokeWidth={5} /><path d="M-3 0 H3" stroke={INK} strokeWidth={5} /></g>}
    </g>}
    {dust > 0 && <g opacity={dust}>{Array.from({ length: 18 }, (_, k) => <circle key={k} cx={-140 + rnd(k, 2) * 280} cy={-85 + rnd(k, 4) * 170} r={3 + rnd(k, 5) * 4} fill="#CDBEA8" />)}<path d="M-150 -95 Q-110 -60 -150 -20 M150 -95 Q110 -70 140 -30" stroke="#E8E2D6" strokeWidth={3} fill="none" /></g>}
  </g>
}

// ---------------------------------------------------------------- phone (screen content as children, screen 300x560 centred)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode; glow?: number }> = ({ x, y, s = 1, r = 0, o = 1, children, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <Glow id={`ph-${Math.round(x)}-${Math.round(y)}`} x={0} y={0} r={420} c={CYAN} o={0.3 * glow} />}
    <rect x={-176} y={-326} width={352} height={652} rx={52} fill="#000" opacity={0.25} transform="translate(10 14)" />
    <rect x={-176} y={-326} width={352} height={652} rx={52} fill="#22202E" stroke={INK} strokeWidth={8} />
    <rect x={-156} y={-302} width={312} height={604} rx={36} fill="#F7F8FC" />
    <rect x={-50} y={-294} width={100} height={22} rx={11} fill="#22202E" />
    {children}
    <path d="M-150 -296 L-60 -296 L-150 -150Z" fill="#FFFFFF" opacity={0.35} />
  </g>
)
// # iOS-like toggle (on 0..1)
export const Toggle: React.FC<{ x: number; y: number; on: number; s?: number }> = ({ x, y, on, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-26} width={92} height={52} rx={26} fill={on > 0.5 ? GREEN : '#D6D9E2'} stroke={INK} strokeWidth={4} />
    <circle cx={lerp(-20, 20, easeInOut(on))} cy={0} r={21} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
  </g>
)

// ---------------------------------------------------------------- credit report (clipboard document)
export const Report: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-200} y={-270} width={400} height={540} rx={22} fill="#000" opacity={0.22} transform="translate(10 14)" />
    <rect x={-200} y={-270} width={400} height={540} rx={22} fill={HONEY2} stroke={INK} strokeWidth={7} />
    <rect x={-176} y={-236} width={352} height={486} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} />
    <rect x={-70} y={-292} width={140} height={56} rx={14} fill={STEEL} stroke={INK} strokeWidth={6} />
    <text x={0} y={-190} textAnchor="middle" fill={INK} style={BB(40, 3)}>CREDIT REPORT</text>
    <path d="M-150 -170 H150" stroke={INK} strokeWidth={3} />
    {children}
  </g>
)

// ---------------------------------------------------------------- the STEP sign (each step's title shot)
// # a big hanging wooden sign "STEP n" with the step's word, swinging in, on its own small set
export const StepSign: React.FC<{ x: number; y: number; k: number; n: string; word: string; col: string; t: number }> = ({ x, y, k, n, word, col, t }) => {
  if (k <= 0) return null
  const sw = Math.sin(t / 9) * 3 * (1 - clamp01(t / 60)) + (1 - k) * 25
  return <g transform={`translate(${x} ${y}) rotate(${sw}) scale(${0.8 + 0.2 * k})`} opacity={k}>
    <path d="M-170 -300 L-200 -110 M170 -300 L200 -110" stroke={INK} strokeWidth={8} />
    <circle cx={-170} cy={-300} r={12} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={170} cy={-300} r={12} fill={GOLD} stroke={INK} strokeWidth={5} />
    <rect x={-300} y={-120} width={600} height={300} rx={34} fill="#000" opacity={0.25} transform="translate(12 16)" />
    <rect x={-300} y={-120} width={600} height={300} rx={34} fill={HONEY} stroke={INK} strokeWidth={10} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M-290 ${-80 + i * 56} Q0 ${-70 + i * 56} 290 ${-84 + i * 56}`} stroke={HONEY2} strokeWidth={4} opacity={0.5} />)}
    <rect x={-270} y={-92} width={540} height={244} rx={22} fill="none" stroke={HONEYL} strokeWidth={5} />
    <text y={-10} textAnchor="middle" fill={CREAM} stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(70, 10)}>STEP</text>
    <text y={120} textAnchor="middle" fill={col} stroke={INK} strokeWidth={10} paintOrder="stroke" style={BB(Math.min(130, 1050 / word.length), 4)}>{word}</text>
    <circle cx={250} cy={-90} r={58} fill={col} stroke={INK} strokeWidth={8} />
    <text x={250} y={-66} textAnchor="middle" fill="#FFFFFF" style={BB(70)}>{n}</text>
  </g>
}

// ---------------------------------------------------------------- THE SCORE CAKE (what makes up your score)
// # a round layer cake on a stand, seen from slightly above; 5 slices = myFICO weights 35/30/15/10/10.
// # `lift` pulls one slice out and up (0..1); `lit` index glows gold; slices colour-coded.
export const SLICES = [
  { pct: 35, c: GOLD, name: 'PAYMENT HISTORY' },
  { pct: 30, c: '#7FC8F8', name: 'AMOUNTS OWED' },
  { pct: 15, c: PLUM, name: 'LENGTH OF HISTORY' },
  { pct: 10, c: '#FF9BB0', name: 'NEW CREDIT' },
  { pct: 10, c: '#9EE0B0', name: 'CREDIT MIX' },
]
export const ScoreCake: React.FC<{ x: number; y: number; s?: number; lit?: number; lift?: number; t?: number; pctK?: number }> = ({ x, y, s = 1, lit = -1, lift = 0, t = 0, pctK = 0 }) => {
  const R = 260, SQ = 0.5, H = 110
  let a0 = -Math.PI / 2
  const wedges = SLICES.map((sl, i) => { const a1 = a0 + (sl.pct / 100) * Math.PI * 2; const w = { ...sl, i, a0, a1 }; a0 = a1; return w })
  const wedge = (w: typeof wedges[0], dy: number) => {
    const p = (a: number) => `${Math.cos(a) * R} ${Math.sin(a) * R * SQ + dy}`
    return `M0 ${dy} L${p(w.a0)} A${R} ${R * SQ} 0 ${w.a1 - w.a0 > Math.PI ? 1 : 0} 1 ${p(w.a1)}Z`
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* stand */}
    <ellipse cx={0} cy={H + 60} rx={R + 60} ry={(R + 60) * SQ * 0.5} fill="#3A1E10" opacity={0.2} />
    <path d={`M-60 ${H + 40} L-90 ${H + 120} H90 L60 ${H + 40}Z`} fill={STEEL} stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={H + 30} rx={R + 40} ry={(R + 40) * SQ} fill={CREAM} stroke={INK} strokeWidth={6} />
    {/* cake side (sponge + cream layers) */}
    <path d={`M${-R} 0 V${H} A${R} ${R * SQ} 0 0 0 ${R} ${H} V0`} fill="#F2C98A" stroke={INK} strokeWidth={6} />
    {[0.33, 0.66].map((k) => <path key={k} d={`M${-R} ${H * k} A${R} ${R * SQ} 0 0 0 ${R} ${H * k}`} fill="none" stroke={CREAM} strokeWidth={14} />)}
    {/* top wedges (the lifted one drawn last) */}
    {wedges.filter((w) => w.i !== lit).map((w) => <path key={w.i} d={wedge(w, 0)} fill={w.c} stroke={INK} strokeWidth={5} />)}
    {/* sprinkles */}
    {Array.from({ length: 26 }, (_, k) => { const a = rnd(k, 2) * Math.PI * 2, r = 30 + rnd(k, 3) * (R - 50); return <rect key={k} x={Math.cos(a) * r} y={Math.sin(a) * r * SQ} width={14} height={5} rx={2} fill={['#FFFFFF', TERRA, SKY2, GREEN][k % 4]} transform={`rotate(${k * 37} ${Math.cos(a) * r} ${Math.sin(a) * r * SQ})`} opacity={0.8} /> })}
    {lit >= 0 && (() => {
      const w = wedges[lit], mid = (w.a0 + w.a1) / 2
      const dx = Math.cos(mid) * 90 * lift, dy = Math.sin(mid) * 50 * lift - 120 * lift
      const p = (a: number, d: number) => `${Math.cos(a) * R} ${Math.sin(a) * R * SQ + d}`
      return <g transform={`translate(${dx} ${dy})`}>
        <Glow id="cake-lit" x={Math.cos(mid) * R * 0.5} y={Math.sin(mid) * R * SQ * 0.5} r={260} c={GOLD} o={0.5 * lift} />
        {/* slice side walls */}
        <path d={`M0 0 L${p(w.a0, 0)} L${p(w.a0, H)} L0 ${H}Z`} fill="#E8B670" stroke={INK} strokeWidth={5} />
        <path d={`M0 0 L${p(w.a1, 0)} L${p(w.a1, H)} L0 ${H}Z`} fill="#F2C98A" stroke={INK} strokeWidth={5} />
        <path d={wedge(w, 0)} fill={w.c} stroke={INK} strokeWidth={6} />
        {pctK > 0 && <g transform={`translate(${Math.cos(mid) * R * 0.55} ${Math.sin(mid) * R * SQ * 0.55 - 10}) scale(${pctK})`}><text textAnchor="middle" y={26} fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={BB(96, 2)}>{w.pct}%</text></g>}
        <Sparkles x={-R / 2} y={-140} w={R} h={140} t={t} n={6} c={GOLD} o={lift} />
      </g>
    })()}
  </g>
}

// ---------------------------------------------------------------- WALL CALENDAR (month page with day grid)
// # `marks` = { day: 'late'|'check'|'circle' }, `month`, `year` texts; `flip` 0..1 page curl
export const Calendar: React.FC<{ x: number; y: number; s?: number; month: string; year?: string | number; marks?: Record<number, 'late' | 'check' | 'circle'>; markK?: Record<number, number>; flip?: number; head?: string }> = ({ x, y, s = 1, month, year, marks = {}, markK = {}, flip = 0, head = TERRA }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-240} width={420} height={500} rx={14} fill="#3A1E10" opacity={0.2} transform="translate(10 14)" />
    <rect x={-210} y={-240} width={420} height={500} rx={14} fill={PAPER} stroke={INK} strokeWidth={7} />
    <rect x={-210} y={-240} width={420} height={110} rx={14} fill={head} stroke={INK} strokeWidth={7} />
    {[-130, 130].map((rx) => <rect key={rx} x={rx - 10} y={-262} width={20} height={50} rx={8} fill={STEEL} stroke={INK} strokeWidth={4} />)}
    <text x={0} y={-160} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" style={BB(64, 4)}>{month}{year !== undefined ? ` ${year}` : ''}</text>
    {Array.from({ length: 35 }, (_, k) => {
      const d = k - 2, col = k % 7, row = Math.floor(k / 7), cx = -180 + col * 60 + 30, cy = -100 + row * 66 + 30
      if (d < 1 || d > 31) return null
      const m = marks[d], mk = markK[d] ?? 1
      return <g key={k}>
        <text x={cx} y={cy + 10} textAnchor="middle" fill={STEEL2} style={BB(30)}>{d}</text>
        {m === 'late' && mk > 0 && <g transform={`translate(${cx} ${cy}) scale(${mk})`}><circle r={30} fill={RED} stroke={INK} strokeWidth={4} /><text y={9} textAnchor="middle" fill="#FFFFFF" style={BB(26)}>LATE</text></g>}
        {m === 'check' && mk > 0 && <g transform={`translate(${cx} ${cy}) scale(${mk})`}><circle r={26} fill={GREEN} stroke={INK} strokeWidth={4} /><path d="M-12 0 L-3 10 L13 -10" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
        {m === 'circle' && mk > 0 && <ellipse cx={cx} cy={cy} rx={34} ry={30} fill="none" stroke={BLUE0} strokeWidth={6} strokeDasharray={`${220 * mk} 300`} />}
      </g>
    })}
    {flip > 0 && flip < 0.45 && <path d={`M-210 -130 H210 V${-130 + 390 * (flip / 0.45)} Q0 ${-130 + 390 * (flip / 0.45) + 60} -210 ${-130 + 390 * (flip / 0.45)}Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} opacity={0.95} />}
  </g>
)

// ---------------------------------------------------------------- LIMIT JUG: a tall glass jug = your credit limit; liquid = your balance
export const LimitJug: React.FC<{ x: number; y: number; s?: number; w?: number; h?: number; fill: number; top: string; liq?: string; mark?: number; markText?: string; t?: number; o?: number }> = ({ x, y, s = 1, w = 240, h = 420, fill, top, liq = GREEN, mark, markText, t = 0, o = 1 }) => {
  const lv = h * clamp01(fill), wob = Math.sin(t / 6) * 4 * (fill > 0 ? 1 : 0)
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={w * 0.62} ry={18} fill="#3A1E10" opacity={0.2} />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={26} fill="#E8F6FF" opacity={0.55} stroke={INK} strokeWidth={7} />
    {lv > 0 && <path d={`M${-w / 2 + 6} ${-lv + wob} Q0 ${-lv - wob} ${w / 2 - 6} ${-lv + wob} V-8 Q${w / 2 - 6} -4 ${w / 2 - 24} -4 H${-w / 2 + 24} Q${-w / 2 + 6} -4 ${-w / 2 + 6} -8Z`} fill={liq} opacity={0.88} />}
    {lv > 0 && <ellipse cx={0} cy={-lv} rx={w / 2 - 8} ry={8} fill="#FFFFFF" opacity={0.35} />}
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${w / 2 - 34} ${-h * (k + 1) / 10} h22`} stroke={INK} strokeWidth={3} opacity={0.5} />)}
    <path d={`M${-w / 2 + 26} ${-h + 30} V-40`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.65} />
    <rect x={-w / 2 - 10} y={-h - 22} width={w + 20} height={36} rx={12} fill={STEEL} stroke={INK} strokeWidth={6} />
    <g transform={`translate(0 ${-h - 70})`}><rect x={-w / 2 - 6} y={-36} width={w + 12} height={66} rx={16} fill={INK} /><text y={18} textAnchor="middle" fill={GOLD} style={BB(52, 2)}>{top}</text></g>
    {mark !== undefined && <g>
      <path d={`M${-w / 2 - 30} ${-h * mark} H${w / 2 + 30}`} stroke={RED} strokeWidth={5} strokeDasharray="12 8" />
      {markText && <text x={w / 2 + 40} y={-h * mark + 16} fill={RED} stroke="#FFFFFF" strokeWidth={6} paintOrder="stroke" style={BB(48, 1)}>{markText}</text>}
    </g>}
  </g>
}

// ---------------------------------------------------------------- scissors + rubber stamp + coins
export const Scissors: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number; o?: number }> = ({ x, y, s = 1, r = 0, open = 0.4, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {[1, -1].map((d) => <g key={d} transform={`rotate(${d * open * 18})`}>
      <path d={`M0 0 L170 ${d * -8} L176 ${d * 4} L0 ${d * 14}Z`} fill={STEEL} stroke={INK} strokeWidth={5} />
      <ellipse cx={-70} cy={d * 34} rx={44} ry={28} fill="none" stroke={TERRA} strokeWidth={14} />
      <path d={`M-30 ${d * 20} L0 ${d * 6}`} stroke={TERRA} strokeWidth={14} />
    </g>)}
    <circle r={9} fill={GOLD} stroke={INK} strokeWidth={4} />
  </g>
)
export const Stamp: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; c?: string; k: number }> = ({ x, y, s = 1, r = -10, text, c = RED, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + (1 - k) * 0.6)})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-text.length * 22 - 30} y={-52} width={text.length * 44 + 60} height={104} rx={12} fill="none" stroke={c} strokeWidth={10} />
    <text y={28} textAnchor="middle" fill={c} style={BB(82, 6)}>{text}</text>
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={8} rx={40} ry={14} fill={GOLD2} stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={40} ry={14} fill={GOLD} stroke={INK} strokeWidth={4} />
    <text y={9} textAnchor="middle" fill={GOLD2} style={BB(24)}>$</text>
  </g>
)
// # money stack with a label tag (e.g. $500)
export const Cash: React.FC<{ x: number; y: number; s?: number; label?: string; r?: number }> = ({ x, y, s = 1, label, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 3} ${-i * 14})`}><rect x={-110} y={-40} width={220} height={80} rx={8} fill={i === 3 ? '#9BD69B' : '#7CC27C'} stroke={INK} strokeWidth={5} />{i === 3 && <g><ellipse cx={0} cy={0} rx={28} ry={28} fill="#5FA85F" stroke={INK} strokeWidth={3} /><text y={12} textAnchor="middle" fill={INK} style={BB(36)}>$</text></g>}</g>)}
    <rect x={-20} y={-90} width={40} height={90} fill={SUN2} stroke={INK} strokeWidth={4} />
    {label && <g transform="translate(0 90)"><rect x={-90} y={-32} width={180} height={64} rx={14} fill={INK} /><text y={20} textAnchor="middle" fill={GOLD} style={BB(56, 2)}>{label}</text></g>}
  </g>
)
