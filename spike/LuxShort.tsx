// ============================================================
// THROWAWAY SPIKE (2026-12-10): the airline Short "Why Airlines Sell
// Seats That Don't Exist" rebuilt end to end in the Luxury Noir test
// look (Cinzel caps, champagne gold, black lacquer / marble / leather,
// our HD hero in a navy suit + gold tie). NOT approved, NOT production.
// Script verbatim (s1–s27), fresh Andrew HD voice in
// temp/jobs/20261210-0240_lux-test-airline-seats. Every line is acted
// out; every word/number appears ON its spoken word; hard cuts; no CTA.
// ============================================================
import React from 'react'
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion'
import { Actor, heldPoint } from '../art/rig/Actor'
import { cyclePose, mixPose, poseAt, type ExpressionId, type Pose, type PoseId } from '../art/rig/pose'
import { expressionAt } from '../art/motion/acting'
import { CAST, Defs, FACES, Grain, L, Pass, SeatFront, SERIF, useLuxFonts, Vignette } from './LuxTest'
import WORDS_RAW from './luxWords.json'

const W = 1080, H = 1920, FPS = 30
type Word = { w: string; s: number; e: number; sid: string }
// # the aligner sometimes stamps spoken numbers late (after the next word): any word that starts after the word
// # that follows it is re-timed, together with its run, evenly between the last good word and the next good one
const WORDS: Word[] = (() => {
  const raw = ((Array.isArray(WORDS_RAW) ? WORDS_RAW : (WORDS_RAW as { words: Word[] }).words) as Word[]).map((w) => ({ ...w }))
  const after = raw.map(() => Infinity)
  for (let i = raw.length - 2; i >= 0; i--) after[i] = Math.min(after[i + 1], raw[i + 1].s)
  const bad = raw.map((w, i) => w.s > after[i] + 0.01)
  for (let i = 0; i < raw.length; i++) {
    if (!bad[i]) continue
    let j = i
    while (j < raw.length && bad[j]) j++
    const from = i > 0 ? raw[i - 1].e : 0, to = raw[j] ? raw[j].s : from + 0.4 * (j - i), step = (to - from) / (j - i)
    for (let k = i; k < j; k++) { raw[k].s = from + (k - i) * step; raw[k].e = from + (k - i + 1) * step }
    i = j
  }
  return raw
})()
export const LuxShortFrames = Math.ceil((WORDS[WORDS.length - 1].e + 1.2) * FPS)

// ------------------------------------------------------------ cues: 's13' = first word, 's13:eighteen' = that word, '#2' = 2nd match
const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9'-]/g, '')
export const c = (key: string): number => {
  const [sid, rest] = key.split(':')
  const ws = WORDS.filter((w) => w.sid === sid)
  if (!ws.length) throw new Error(`cue: no sentence ${sid}`)
  if (!rest) return Math.round(ws[0].s * FPS)
  const [word, nth] = rest.split('#')
  const hits = ws.filter((w) => norm(w.w).startsWith(norm(word)))
  const hit = hits[(nth ? Number(nth) : 1) - 1]
  if (!hit) throw new Error(`cue: "${word}" not in ${sid} (${ws.map((w) => w.w).join(' ')})`)
  return Math.round(hit.s * FPS)
}

// ------------------------------------------------------------ motion helpers
const clamp = (x: number) => Math.max(0, Math.min(1, x))
const on = (f: number, at: number, d = 8) => clamp((f - at) / d)
const ease = (t: number) => t * t * (3 - 2 * t)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
// # a springy pop: 0 → 1.08 → 1 over ~12 frames
const pop = (f: number, at: number) => { const t = clamp((f - at) / 12); return t <= 0 ? 0 : t < 0.6 ? easeOut(t / 0.6) * 1.08 : 1.08 - 0.08 * ease((t - 0.6) / 0.4) }
const flick = (f: number) => 0.6 + 0.25 * Math.sin(f / 3) + 0.12 * Math.sin(f * 1.7)

// ------------------------------------------------------------ acting: beats → blended pose + face
type Beat = [at: number, pose: PoseId, face?: ExpressionId, loop?: PoseId, period?: number]
const posed = (f: number, beats: Beat[]): Pose => {
  const base = poseAt(f, FPS, beats.map(([at, p]) => [at, p] as [number, PoseId]))
  const cur = beats.filter((b) => b[0] <= f).pop()
  if (!cur || !cur[3]) return base
  return mixPose(base, cyclePose(f, cur[1], cur[3], cur[4] ?? 16), on(f, cur[0], 10))
}
const Person: React.FC<{ f: number; who: string; beats: Beat[]; x: number; y: number; s?: number; flip?: boolean; life?: number; o?: number }> = ({ f, who, beats, x, y, s = 1, flip, life = 3, o = 1 }) => {
  const p = posed(f, beats), ex = expressionAt(f, beats.map(([at, pose, face]) => ({ at, pose, expression: face })))
  return o > 0.001 ? <g opacity={o}><Actor who={who} pose={p} expression={ex.expression} blend={ex.from ? { from: ex.from, mix: ex.mix! } : undefined} x={x} y={y} scale={s} frame={f} flip={flip} life={life} /></g> : null
}
const hand = (f: number, beats: Beat[], x: number, y: number, s = 1, flip = false) => heldPoint(posed(f, beats), { x, y, scale: s }, flip)

// ------------------------------------------------------------ type: Cinzel caps that rise in on their word
const Cap: React.FC<{ f: number; at: number; text: string; y: number; size?: number; gold?: boolean; x?: number; weight?: number; anchor?: 'middle' | 'start' | 'end' }> = ({ f, at, text, y, size = 70, gold, x = W / 2, weight, anchor = 'middle' }) => {
  const o = on(f, at, 7)
  if (o <= 0) return null
  return (
    <text x={x} y={y + (1 - easeOut(o)) * 18} opacity={o} textAnchor={anchor} fill={gold ? 'url(#goldBar)' : L.ivory}
      style={{ font: `${weight ?? (gold ? 700 : 500)} ${size}px ${SERIF}`, letterSpacing: size * 0.15 }}>{text}</text>
  )
}
const Kicker: React.FC<{ f: number; at: number; text: string; y: number }> = ({ f, at, text, y }) => (
  <text x={W / 2} y={y} opacity={on(f, at, 7)} textAnchor="middle" fill={L.gold} style={{ font: '500 26px Inter', letterSpacing: 9 }}>{text}</text>
)
// # a gold label chip that pops on its word
const Chip: React.FC<{ f: number; at: number; text: string; x: number; y: number; size?: number }> = ({ f, at, text, x, y, size = 40 }) => {
  const s = pop(f, at)
  if (s <= 0) return null
  const w = text.length * size * 0.78 + 60
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.55} rx={size * 0.3} fill="#0C0B0A" stroke={L.gold} strokeWidth={2.5} />
      <text x={0} y={size * 0.12} textAnchor="middle" fill="url(#goldBar)" style={{ font: `700 ${size}px ${SERIF}`, letterSpacing: size * 0.12 }}>{text}</text>
    </g>
  )
}

// ------------------------------------------------------------ shared sets
// # THE GATE: night window onto the apron, a plane at the jet bridge, black lacquer desk, black marble floor
const GateSet: React.FC<{ f: number; lit?: number; ghost?: number; desk?: boolean; behind?: React.ReactNode }> = ({ f, lit = 1, ghost = 0, desk = true, behind }) => {
  const windows = Array.from({ length: 11 }, (_, k) => 150 + k * 66)
  return (
    <g>
      <rect width={W} height={H} fill={L.char} />
      <rect x={40} y={470} width={1000} height={620} fill="url(#night)" />
      {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={50 + k * 25} cy={1040 + (k % 3) * 6} r={k % 4 ? 2 : 3} fill={k % 5 ? L.goldL : '#9FC4FF'} opacity={(0.5 + 0.4 * ((k * 37) % 10) / 10) * (0.75 + 0.25 * Math.sin(f / 9 + k))} />)}
      <rect x={40} y={1060} width={1000} height={30} fill="#1C160E" />
      <ellipse cx={560} cy={870} rx={620} ry={20} fill="#000" opacity=".5" />
      <path d="M-40 760 H930 C1010 760 1060 800 1070 830 C1060 862 1010 880 930 880 H-40 Z" fill="#D8CFBE" />
      <path d="M-40 760 H930 C1010 760 1060 800 1070 830 L-40 830 Z" fill="#EDE6D8" />
      <path d="M-40 852 H1000 C985 866 960 880 930 880 H-40 Z" fill="#A69C88" />
      <rect x={-40} y={838} width={1000} height={6} fill={L.gold} />
      {windows.map((x, k) => k < 10
        ? <g key={k}><rect x={x} y={790} width={28} height={34} rx={12} fill="#2A2116" /><rect x={x + 3} y={793} width={22} height={28} rx={10} fill={L.goldL} opacity={0.9 * clamp(lit * 11 - k)} /></g>
        : <g key={k} opacity={ghost * flick(f)}>
            <rect x={x - 22} y={768} width={72} height={78} rx={30} fill={L.gold} opacity=".55" filter="url(#glow)" />
            <rect x={x} y={790} width={28} height={34} rx={12} fill="none" stroke={L.goldL} strokeWidth={4} strokeDasharray="6 4" />
          </g>)}
      <path d="M40 960 L240 900 L240 760 L40 820 Z" fill="#1A1814" />
      <path d="M40 960 L240 900 L240 892 L40 950 Z" fill={L.gold} opacity=".6" />
      <path d="M-40 760 L-40 600 L60 600 L120 760 Z" fill="#CFC5B2" />
      <path d="M120 470 L300 470 L80 1090 L-100 1090 Z" fill="#fff" opacity=".035" />
      <path d="M640 470 L700 470 L480 1090 L420 1090 Z" fill="#fff" opacity=".03" />
      {[40, 290, 540, 790, 1040].map((x) => <g key={x}><rect x={x - 9} y={460} width={18} height={640} fill="#0B0B0B" /><rect x={x - 9} y={460} width={2} height={640} fill={L.gold} opacity=".55" /></g>)}
      <rect x={30} y={455} width={1020} height={16} fill="#0B0B0B" /><rect x={30} y={469} width={1020} height={2} fill={L.gold} opacity=".6" />
      <rect x={30} y={1090} width={1020} height={22} fill="#0B0B0B" /><rect x={30} y={1090} width={1020} height={2} fill={L.gold} opacity=".6" />
      <rect x={0} y={420} width={W} height={4} fill={L.goldL} opacity=".7" />
      <rect x={0} y={1112} width={W} height={H - 1112} fill="url(#marble)" />
      <rect x={40} y={1112} width={1000} height={340} fill={L.goldL} opacity=".07" />
      <path d="M560 1112 L620 1112 L700 1900 L540 1900 Z" fill={L.goldL} opacity=".05" />
      {behind}
      {desk && (
        <g>
          <ellipse cx={780} cy={1330} rx={300} ry={40} fill="#000" opacity=".6" />
          <rect x={600} y={1090} width={360} height={240} rx={6} fill="url(#lacquer)" />
          <rect x={590} y={1078} width={380} height={18} rx={4} fill="url(#goldBar)" />
          <rect x={600} y={1300} width={360} height={4} fill={L.gold} opacity=".5" />
          <text x={780} y={1230} textAnchor="middle" fill={L.gold} style={{ font: `600 84px ${SERIF}`, letterSpacing: 6 }}>A9</text>
          <text x={780} y={1272} textAnchor="middle" fill={L.ivory2} style={{ font: '500 18px Inter', letterSpacing: 6 }}>BOARDING</text>
          <circle cx={900} cy={1060} r={120} fill="url(#pool)" />
          <rect x={893} y={1000} width={6} height={80} fill={L.goldD} /><path d="M870 1000 H922 L910 975 H882 Z" fill="url(#goldBar)" />
        </g>
      )}
    </g>
  )
}
// # a soft gold key light + floor shadow under a standing actor
const KeyLight: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g>
    <ellipse cx={x} cy={y - 360 * s} rx={280 * s} ry={440 * s} fill={L.gold} opacity=".10" filter="url(#soft)" />
    <ellipse cx={x} cy={y + 6} rx={140 * s} ry={20 * s} fill="#000" opacity=".7" />
  </g>
)
// # a dark studio backdrop with a gold spotlight cone
const Studio: React.FC<{ spot?: number; tone?: string }> = ({ spot = 540, tone = '#0D0C0B' }) => (
  <g>
    <rect width={W} height={H} fill={tone} />
    <path d={`M${spot - 70} 200 L${spot + 70} 200 L${spot + 420} 1450 L${spot - 420} 1450 Z`} fill={L.goldL} opacity=".05" />
    <ellipse cx={spot} cy={1380} rx={460} ry={70} fill={L.gold} opacity=".10" filter="url(#soft)" />
    <rect x={0} y={1380} width={W} height={H - 1380} fill="url(#marble)" />
    <rect x={0} y={1378} width={W} height={3} fill={L.gold} opacity=".35" />
  </g>
)
// # THE MONEY ROOM: walnut panels, night window with a plane, brass pendant lamp, lacquer desk
const MoneySet: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={W} height={H} fill="#140E0A" />
    {Array.from({ length: 6 }, (_, k) => (
      <g key={k}>
        <rect x={k * 180 + 14} y={600} width={152} height={560} rx={4} fill="#1E140D" />
        <rect x={k * 180 + 14} y={600} width={152} height={560} rx={4} fill="none" stroke={L.goldD} strokeOpacity=".35" strokeWidth={2} />
        <rect x={k * 180 + 30} y={616} width={120} height={528} rx={2} fill="#22170F" />
      </g>
    ))}
    <rect x={0} y={570} width={W} height={10} fill="url(#goldBar)" opacity=".8" />
    <rect x={660} y={640} width={300} height={380} fill="url(#night)" />
    {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={670 + ((k * 53) % 280)} cy={660 + ((k * 97) % 200)} r={1.4} fill="#fff" opacity={0.3 + 0.3 * Math.sin(f / 7 + k)} />)}
    <g transform={`translate(${(f % 300) * 0.3} ${-(f % 300) * 0.1})`}><path d="M700 900 L790 880 L860 860 L870 866 L800 892 L730 912 Z" fill="#D8CFBE" /><circle cx={870} cy={862} r={3} fill="#FF6A5A" opacity={f % 30 < 15 ? 1 : 0.2} /></g>
    <rect x={660} y={640} width={300} height={380} fill="none" stroke="#0A0705" strokeWidth={14} />
    <rect x={805} y={640} width={10} height={380} fill="#0A0705" />
    <rect x={653} y={633} width={314} height={394} fill="none" stroke={L.gold} strokeOpacity=".5" strokeWidth={2} />
    <rect x={668} y={580} width={4} height={200} fill={L.goldD} />
    <path d="M610 830 Q670 760 730 830 Z" fill="url(#goldBar)" />
    <ellipse cx={670} cy={830} rx={60} ry={8} fill={L.goldL} />
    <path d="M610 830 L470 1140 L870 1140 L730 830 Z" fill={L.goldL} opacity=".06" />
    <circle cx={680} cy={1120} r={380} fill="url(#pool)" />
  </g>
)
const MoneyDesk: React.FC = () => (
  <g>
    <rect x={40} y={1150} width={1000} height={250} rx={6} fill="url(#lacquer)" />
    <rect x={30} y={1136} width={1020} height={20} rx={5} fill="url(#goldBar)" />
    {[90, 420, 750].map((x) => <rect key={x} x={x} y={1200} width={240} height={150} rx={4} fill="none" stroke={L.gold} strokeOpacity=".35" strokeWidth={2} />)}
  </g>
)
// # a stack of gold coins (n coins, bottom at y)
const Coins: React.FC<{ x: number; y: number; n: number; r?: number }> = ({ x, y, n, r = 22 }) => (
  <g>{Array.from({ length: n }, (_, c) => (
    <g key={c}><ellipse cx={x} cy={y - c * r * 0.5} rx={r} ry={r * 0.32} fill={L.goldDD} /><ellipse cx={x} cy={y - c * r * 0.5 - r * 0.18} rx={r} ry={r * 0.32} fill="url(#goldBar)" /></g>
  ))}</g>
)
// # a luxury seat seen from the side (facing right), base at (x, y)
const SeatSide: React.FC<{ x: number; y: number; s?: number; ghost?: number; grey?: number; o?: number }> = ({ x, y, s = 1, ghost = 0, grey = 0, o = 1 }) => {
  const fill = ghost ? 'none' : grey ? '#3A3632' : 'url(#leather)'
  const stroke = ghost ? L.goldL : 'none'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M-40 0 L-30 -60 L40 -60 L50 -40 L50 0 Z" fill={fill} stroke={stroke} strokeWidth={4} strokeDasharray={ghost ? '10 7' : undefined} />
      <path d="M-62 -40 L-48 -220 C-46 -238 -20 -240 -18 -222 L-26 -60 Z" fill={fill} stroke={stroke} strokeWidth={4} strokeDasharray={ghost ? '10 7' : undefined} />
      {!ghost && <path d="M-56 -150 L-22 -150" stroke={L.gold} strokeWidth={3} opacity={grey ? 0.15 : 0.7} />}
      {!ghost && <rect x={-36} y={-6} width={80} height={10} fill="#000" opacity=".4" />}
      {!ghost && <rect x={-20} y={-70} width={60} height={14} rx={6} fill={grey ? '#4A4440' : L.leatherL} />}
    </g>
  )
}
// # THE CABIN seen from the front bulkhead
const CabinShell: React.FC = () => {
  const VX = 540, VY = 700
  return (
    <g>
      <rect width={W} height={H} fill="#0C0B0A" />
      <path d={`M0 420 Q${VX} 300 ${W} 420 L${VX + 120} ${VY - 80} L${VX - 120} ${VY - 80} Z`} fill="#16140F" />
      <path d={`M0 420 L${VX - 120} ${VY - 80} L${VX - 140} ${VY + 160} L0 1500 Z`} fill="#1C1A16" />
      <path d={`M${W} 420 L${VX + 120} ${VY - 80} L${VX + 140} ${VY + 160} L${W} 1500 Z`} fill="#1C1A16" />
      {[0.2, 0.42, 0.62].map((t, k) => [-1, 1].map((side) => {
        const x = VX + side * (140 + 400 * (1 - t)), y = VY + 20 + 200 * (1 - t), sc = 0.4 + 0.9 * (1 - t)
        return <g key={`${k}${side}`}><ellipse cx={x} cy={y} rx={14 * sc} ry={22 * sc} fill={L.goldL} opacity=".55" /><ellipse cx={x} cy={y} rx={22 * sc} ry={32 * sc} fill="none" stroke="#0A0908" strokeWidth={6 * sc} /></g>
      }))}
      {[0, W].map((x, k) => <line key={k} x1={x} y1={470} x2={VX + (x ? 120 : -120)} y2={VY - 76} stroke={L.goldL} strokeWidth={3} opacity=".6" />)}
      <path d={`M${VX - 60} ${VY - 80} L${VX + 60} ${VY - 80} L${VX + 260} 330 L${VX - 260} 330 Z`} fill={L.gold} opacity=".12" filter="url(#soft)" />
      <rect x={VX - 120} y={VY - 80} width={240} height={240} fill="#1A1712" />
      <rect x={VX - 36} y={VY - 60} width={72} height={200} fill={L.gold} opacity=".22" />
      <path d={`M${VX - 40} ${VY + 160} L${VX + 40} ${VY + 160} L${W / 2 + 230} ${H} L${W / 2 - 230} ${H} Z`} fill="#141A2C" />
      <path d={`M${VX - 6} ${VY + 160} L${VX + 6} ${VY + 160} L${W / 2 + 46} ${H} L${W / 2 - 46} ${H} Z`} fill={L.gold} opacity=".3" />
    </g>
  )
}
const ROWS: [number, number][] = [[860, 0.34], [960, 0.46], [1110, 0.64], [1360, 0.9]]
const seatX = (s: number, side: number, j: number) => 540 + side * (150 * s + 135 * s + j * 285 * s)
// # every seat in the cabin; `filled(i)` 0..1 says how far passenger i has sat down; `skip` leaves a seat to the scene
const CabinSeats: React.FC<{ f: number; filled?: (i: number) => number; skip?: number[] }> = ({ f, filled = () => 1, skip = [] }) => (
  <g>{ROWS.map(([y, s], r) => (
    <g key={r}>{[-1, 1].map((side) => [0, 1].map((j) => {
      const x = seatX(s, side, j), i = r * 4 + (side + 1) + j, k = filled(i)
      return (
        <g key={`${side}${j}`}>
          <SeatFront x={x} y={y} s={s} />
          {!skip.includes(i) && k > 0 && <g opacity={k} transform={`translate(0 ${(1 - easeOut(k)) * -60})`}><Actor who={CAST[i % CAST.length]} pose="sit" expression={FACES[i % FACES.length]} x={x} y={y} scale={s} frame={f + i * 7} life={i + 1} /></g>}
        </g>
      )
    }))}</g>
  ))}</g>
)

// ------------------------------------------------------------ captions: word by word, spoken word in gold, y ≈ 1560
const CHUNKS: Word[][] = (() => {
  const out: Word[][] = []
  let cur: Word[] = []
  WORDS.forEach((w, i) => {
    cur.push(w)
    const next = WORDS[i + 1]
    if (cur.length >= 4 || !next || next.sid !== w.sid || /[.,?!]$/.test(w.w)) { out.push(cur); cur = [] }
  })
  return out
})()
const Captions: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS
  const ch = CHUNKS.find((k, i) => t >= k[0].s - 0.05 && t < (CHUNKS[i + 1]?.[0].s ?? 1e9) - 0.05)
  if (!ch || t > ch[ch.length - 1].e + 0.6) return null
  return (
    <text x={W / 2} y={1575} textAnchor="middle" style={{ font: '800 60px Inter', letterSpacing: 1 }} stroke="#000" strokeWidth={10} strokeOpacity=".55" paintOrder="stroke">
      {ch.map((w, i) => <tspan key={i} fill={t >= w.s ? (t < w.e + 0.08 ? L.goldL : L.ivory) : 'rgba(239,233,220,.55)'}>{(i ? ' ' : '') + w.w.toUpperCase()}</tspan>)}
    </text>
  )
}

// ============================================================ the scenes
type Sc = React.FC<{ f: number; t0: number }>

// # s1 — wide gate: the plane's windows light up on "seats"; the 189th window is a flickering ghost on "exist"
const S1: Sc = ({ f }) => {
  const sell = c('s1:sell'), seats = c('s1:seats'), exist = c("s1:don't"), purpose = c('s1:purpose')
  const beats: Beat[] = [[0, 'idle', 'neutral'], [sell, 'present', 'thinking'], [purpose, 'present', 'smug']]
  const hp = hand(f, beats, 330, 1360, 1.12)
  return (
    <g>
      <GateSet f={f} lit={on(f, seats, 16)} ghost={on(f, exist, 6)} />
      <KeyLight x={330} y={1360} s={1.12} />
      <Person f={f} who="heroLux" beats={beats} x={330} y={1360} s={1.12} />
      {f >= sell && <g opacity={on(f, sell, 5)}><Pass x={hp.x + 70} y={hp.y - 40} s={0.92 * pop(f, sell)} r={-8} /></g>}
      <Kicker f={f} at={0} text="AIRLINES SELL" y={160} />
      <Cap f={f} at={seats} text="SEATS THAT" y={250} />
      <Cap f={f} at={exist} text="DON'T EXIST." y={345} gold />
      <Chip f={f} at={purpose} text="ON PURPOSE" x={780} y={1000} size={34} />
    </g>
  )
}
// # s2 — the hero holds up a ticket for a seat that isn't there
const S2: Sc = ({ f }) => {
  const ticket = c('s2:ticket'), seat = c('s2:seat'), isnt = c("s2:isn't"), there = c('s2:there')
  const beats: Beat[] = [[0, 'scratchHead', 'thinking'], [ticket, 'holdUp', 'thinking'], [there, 'shrug', 'shocked']]
  const hp = hand(f, beats, 320, 1400, 1.35)
  return (
    <g>
      <Studio spot={420} />
      <KeyLight x={320} y={1400} s={1.35} />
      <Person f={f} who="heroLux" beats={beats} x={320} y={1400} s={1.35} />
      {f >= ticket && f < there && <Pass x={hp.x + 40} y={hp.y - 70} s={pop(f, ticket)} r={-10} />}
      {f >= there && <Pass x={560} y={1340} s={0.8} r={14} />}
      <g opacity={on(f, seat, 6) * (f >= isnt ? flick(f) : 1)}><SeatSide x={790} y={1375} s={1.55 * pop(f, seat)} ghost={1} /></g>
      <Cap f={f} at={0} text="WHY SELL" y={300} />
      <Cap f={f} at={isnt} text="A SEAT THAT" y={400} size={58} />
      <Cap f={f} at={there} text="ISN'T THERE?" y={480} size={58} gold />
    </g>
  )
}
// # s3 — a side cutaway of the cabin: six seats, tickets drop in one by one… a seventh has nowhere to go
const S3: Sc = ({ f }) => {
  const busy = c('s3:busy'), sell = c('s3:sell'), more = c('s3:more'), seats = c('s3:seats')
  const xs = [130, 270, 410, 550, 690, 830]
  return (
    <g>
      <rect width={W} height={H} fill="#100F0D" />
      <path d="M0 560 Q540 470 1080 560 L1080 1330 L0 1330 Z" fill="#1E1C18" />
      <path d="M0 560 Q540 470 1080 560" stroke={L.gold} strokeWidth={3} fill="none" opacity=".6" />
      {xs.map((x, k) => <g key={k}><ellipse cx={x + 10} cy={820} rx={30} ry={44} fill="#0A0908" /><ellipse cx={x + 10} cy={820} rx={22} ry={34} fill="url(#night)" /><ellipse cx={x + 4} cy={810} rx={6} ry={12} fill="#fff" opacity=".12" /></g>)}
      <rect x={0} y={1330} width={W} height={20} fill="url(#goldBar)" opacity=".7" />
      <rect x={0} y={1350} width={W} height={H - 1350} fill="#141A2C" />
      {xs.map((x, k) => <SeatSide key={k} x={x} y={1330} s={0.95} />)}
      {xs.map((x, k) => {
        const at = sell + k * 4, land = ease(clamp((f - more - k * 2) / 12))
        return f >= at ? <Pass key={k} x={x} y={lerp(640, 1150, land)} s={0.42 * pop(f, at)} r={lerp(-10, 0, land)} /> : null
      })}
      {f >= more + 6 && <g><Pass x={900} y={640 + Math.sin(f / 4) * 8} s={0.48 * pop(f, more + 6)} r={-8} /><circle cx={900} cy={640} r={120} fill={L.gold} opacity={0.18 * on(f, seats, 6)} filter="url(#soft)" /></g>}
      <Cap f={f} at={busy} text="A BUSY FLIGHT" y={300} />
      <Cap f={f} at={more} text="MORE TICKETS" y={400} size={58} gold />
      <Cap f={f} at={seats} text="THAN SEATS" y={475} size={58} />
    </g>
  )
}
// # s4 — a red wax "SCAM?" seal slams on the ticket… then a gold "LEGAL" seal replaces it
const Seal: React.FC<{ f: number; at: number; until?: number; text: string; color: string; ring: string; x: number; y: number }> = ({ f, at, until = 1e9, text, color, ring, x, y }) => {
  const s = pop(f, at) * (1 + 0.4 * (1 - on(f, at, 5)))
  const o = on(f, at, 4) * (1 - on(f, until, 6))
  if (o <= 0) return null
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-12)`} opacity={o}>
      <path d="M0 -150 C60 -160 110 -120 140 -70 C170 -20 160 60 120 110 C80 160 -10 170 -70 140 C-130 110 -165 40 -150 -30 C-140 -100 -70 -145 0 -150 Z" fill={color} />
      <circle r={112} fill="none" stroke={ring} strokeWidth={6} />
      <text y={22} textAnchor="middle" fill={ring} style={{ font: `700 62px ${SERIF}`, letterSpacing: 6 }}>{text}</text>
    </g>
  )
}
const S4: Sc = ({ f }) => {
  const scam = c('s4:scam'), legal = c('s4:legal'), reason = c('s4:reason')
  const beats: Beat[] = [[0, 'hold', 'thinking'], [scam, 'shock', 'shocked'], [legal, 'idle', 'smiling'], [reason, 'explain', 'smiling']]
  return (
    <g>
      <Studio spot={600} />
      <rect x={380} y={1240} width={620} height={140} rx={8} fill="url(#lacquer)" /><rect x={372} y={1228} width={636} height={16} rx={4} fill="url(#goldBar)" />
      <Pass x={700} y={900} s={1.9} r={-4} />
      <Seal f={f} at={scam} until={legal - 2} text="SCAM?" color="#7A1E1E" ring="#E8B0A0" x={720} y={900} />
      <Seal f={f} at={legal} text="LEGAL" color="#8A6E3A" ring={L.goldL} x={720} y={900} />
      <KeyLight x={210} y={1400} s={1.0} />
      <Person f={f} who="heroLux" beats={beats} x={210} y={1400} s={1.0} />
      <Cap f={f} at={scam} text="A SCAM?" y={320} />
      <Cap f={f} at={reason} text="THE REASON" y={440} size={56} gold />
      <Cap f={f} at={c('s4:simple')} text="IS SIMPLE" y={515} size={56} gold />
    </g>
  )
}
// # s5 — a gate lounge of leather chairs; one stays empty under a spotlight
const S5: Sc = ({ f }) => {
  const never = c('s5:never')
  const xs = [150, 345, 540, 735, 930]
  return (
    <g>
      <GateSet f={f} desk={false} />
      <rect width={W} height={H} fill="#000" opacity=".35" />
      {xs.map((x, k) => (
        <g key={k}>
          <SeatFront x={x} y={1330} s={0.72} />
          {k !== 2 && <Actor who={CAST[(k * 3 + 1) % CAST.length]} pose="sit" expression={k === 3 ? 'smiling' : 'neutral'} x={x} y={1330} scale={0.72} frame={f + k * 9} life={k + 2} />}
        </g>
      ))}
      <path d="M500 420 L580 420 L700 1340 L380 1340 Z" fill={L.goldL} opacity={0.14 * on(f, never, 8)} />
      <ellipse cx={540} cy={1335} rx={170} ry={26} fill={L.goldL} opacity={0.25 * on(f, never, 8)} filter="url(#glow)" />
      <Cap f={f} at={0} text="SOME PEOPLE" y={250} />
      <Cap f={f} at={never} text="NEVER SHOW UP" y={345} gold />
    </g>
  )
}
// # s6 — four gold-framed panels: the missed connection, the cold, the oversleep, the change of plans
const Panel: React.FC<{ f: number; at: number; x: number; y: number; label: string; children: React.ReactNode }> = ({ f, at, x, y, label, children }) => {
  const s = pop(f, at)
  if (s <= 0) return null
  return (
    <g transform={`translate(${x + 230} ${y + 270}) scale(${s}) translate(${-230} ${-270})`}>
      <rect x={0} y={0} width={460} height={540} rx={14} fill="#15130F" stroke={L.gold} strokeWidth={3} />
      <clipPath id={`pc${label}`}><rect x={4} y={4} width={452} height={532} rx={12} /></clipPath>
      <g clipPath={`url(#pc${label})`}>{children}</g>
      <text x={230} y={505} textAnchor="middle" fill="url(#goldBar)" style={{ font: `700 30px ${SERIF}`, letterSpacing: 5 }}>{label}</text>
    </g>
  )
}
const S6: Sc = ({ f }) => {
  const a = c('s6:connection'), b = c('s6:sick'), d = c('s6:oversleep'), e = c('s6:change')
  return (
    <g>
      <rect width={W} height={H} fill="#0C0B0A" />
      <Panel f={f} at={a} x={60} y={250} label="MISSED IT">
        <rect width={460} height={540} fill="url(#night)" />
        <g transform={`translate(${(f - a) * 2.2} ${-(f - a) * 1.1})`}><path d="M250 210 L370 180 L430 160 L440 168 L380 196 L270 226 Z" fill="#D8CFBE" /></g>
        <rect y={380} width={460} height={160} fill="#1A1712" />
        <Person f={f} who="heroLux" beats={[[a, 'runA', 'worried', 'runB', 10]]} x={150} y={440} s={0.62} />
      </Panel>
      <Panel f={f} at={b} x={560} y={250} label="SICK">
        <rect width={460} height={540} fill="#1A1610" />
        <Person f={f} who="heroLux" beats={[[b, 'holdChest', 'worried']]} x={230} y={460} s={0.66} />
        <g transform="translate(262 128) rotate(24)"><rect x={0} y={-5} width={70} height={10} rx={5} fill="#EEE" /><circle cx={0} cy={0} r={8} fill="#D64545" /></g>
        {[0, 1, 2].map((k) => <circle key={k} cx={330 + k * 22} cy={110 - ((f - b + k * 10) % 30)} r={6} fill="#9FC4FF" opacity={0.5} />)}
      </Panel>
      <Panel f={f} at={d} x={60} y={830} label="OVERSLEPT">
        <rect width={460} height={540} fill="#101320" />
        <rect x={40} y={300} width={380} height={110} rx={16} fill="#3A2A1E" />
        <rect x={60} y={250} width={110} height={60} rx={24} fill="#EFE9DC" />
        <g transform="translate(115 268) rotate(-90)"><g transform="scale(.42)"><Actor who="heroLux" pose="relax" expression="neutral" x={0} y={0} scale={1} frame={f} /></g></g>
        <rect x={150} y={250} width={270} height={90} rx={18} fill="#22325E" /><rect x={150} y={250} width={270} height={14} rx={7} fill={L.gold} opacity=".7" />
        {[0, 1, 2].map((k) => <text key={k} x={190 + k * 34} y={200 - k * 34 - ((f - d) % 40) * 0.5} fill={L.goldL} opacity={on(f, d + k * 6, 6)} style={{ font: `700 ${30 + k * 10}px ${SERIF}` }}>Z</text>)}
        <g transform="translate(370 150)"><circle r={42} fill="#1A1712" stroke={L.gold} strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-28} stroke={L.goldL} strokeWidth={4} /><line x1={0} y1={0} x2={22} y2={8} stroke={L.goldL} strokeWidth={4} /></g>
      </Panel>
      <Panel f={f} at={e} x={560} y={830} label="NEW PLANS">
        <rect width={460} height={540} fill="#17130E" />
        <rect x={110} y={90} width={240} height={250} rx={12} fill="#EFE9DC" /><rect x={110} y={90} width={240} height={60} rx={12} fill="#7A1E1E" />
        <text x={230} y={135} textAnchor="middle" fill="#EFE9DC" style={{ font: `700 30px ${SERIF}`, letterSpacing: 4 }}>FRIDAY</text>
        <text x={230} y={265} textAnchor="middle" fill="#2A1F0C" style={{ font: `700 110px ${SERIF}` }}>14</text>
        <g opacity={on(f, e + 6, 5)} stroke={L.gold} strokeWidth={14} strokeLinecap="round"><line x1={140} y1={170} x2={320} y2={320} /><line x1={320} y1={170} x2={140} y2={320} /></g>
        <g transform={`translate(150 410) rotate(${-8 - on(f, e + 8, 8) * 12})`}><g transform="scale(.6)"><Pass x={0} y={0} /></g></g>
        <g transform={`translate(${300 + on(f, e + 8, 8) * 30} 410) rotate(${10 + on(f, e + 8, 8) * 14})`}><g transform="scale(.6)"><Pass x={0} y={0} seat="—" /></g></g>
      </Panel>
    </g>
  )
}
// # s7 — the heavy cabin door slides shut; the empty seat beside it greys out: never sold again
const S7: Sc = ({ f }) => {
  const doors = c('s7:doors'), close = c('s7:close'), empty = c('s7:empty'), never = c('s7:never')
  const shut = ease(clamp((f - close) / 18))
  return (
    <g>
      <rect width={W} height={H} fill="#100F0D" />
      <rect x={0} y={1330} width={W} height={H - 1330} fill="#141A2C" /><rect x={0} y={1326} width={W} height={6} fill={L.gold} opacity=".5" />
      {/* # the door frame and the night outside */}
      <rect x={90} y={520} width={400} height={810} rx={60} fill="url(#night)" />
      {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={110 + k * 27} cy={1190 + (k % 3) * 5} r={2.5} fill={L.goldL} opacity=".7" />)}
      <rect x={90 + 400 * (1 - shut)} y={520} width={400 * shut + 2} height={810} rx={shut > 0.95 ? 60 : 20} fill="#2A2824" />
      {shut > 0.02 && <g opacity={shut}><rect x={90 + 400 * (1 - shut) + 40} y={600} width={Math.max(0, 400 * shut - 80)} height={650} rx={40} fill="none" stroke={L.gold} strokeWidth={4} opacity=".6" /><ellipse cx={90 + 400 * (1 - shut) + 200 * shut} cy={760} rx={48 * shut} ry={64} fill="#0A0908" /></g>}
      <rect x={80} y={510} width={420} height={830} rx={66} fill="none" stroke="url(#goldBar)" strokeWidth={14} />
      {/* # the empty seat, lit, then greying */}
      <circle cx={790} cy={1150} r={240} fill={L.gold} opacity={0.15 * on(f, empty, 8) * (1 - on(f, never, 10))} filter="url(#soft)" />
      <SeatSide x={760} y={1330} s={1.5} grey={on(f, never, 12)} o={on(f, empty, 6)} />
      <Cap f={f} at={doors} text="THE DOORS CLOSE" y={300} size={62} />
      <Cap f={f} at={never} text="NEVER SOLD AGAIN" y={400} size={58} gold />
    </g>
  )
}
// # s8 — fresh bread on a marble counter goes stale the moment the plane takes off outside
const S8: Sc = ({ f }) => {
  const bread = c('s8:bread'), stale = c('s8:stale'), takes = c('s8:takes')
  const st = on(f, stale, 24), lift = ease(clamp((f - takes) / 40))
  const crust = `rgb(${Math.round(lerp(200, 128, st))},${Math.round(lerp(140, 130, st))},${Math.round(lerp(60, 96, st))})`
  return (
    <g>
      <rect width={W} height={H} fill="#100E0B" />
      <rect x={140} y={480} width={800} height={520} fill="url(#night)" />
      <rect x={140} y={900} width={800} height={100} fill="#1C160E" />
      {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={160 + k * 33} cy={960} r={2.5} fill={L.goldL} opacity=".7" />)}
      <g transform={`translate(${lerp(0, 380, lift)} ${lerp(0, -300, lift)}) rotate(${-14 * lift} 430 900)`}><path d="M300 900 L460 880 L560 860 L575 870 L470 900 L320 922 Z" fill="#D8CFBE" /><path d="M420 888 L470 840 L490 842 L465 892 Z" fill="#CFC5B2" /></g>
      <rect x={130} y={470} width={820} height={540} fill="none" stroke="url(#goldBar)" strokeWidth={10} />
      <rect x={0} y={1080} width={W} height={H - 1080} fill="url(#marble)" />
      <path d="M0 1180 Q300 1140 600 1200 T1080 1160" stroke="#3A3630" strokeWidth={2} fill="none" />
      <rect x={220} y={1170} width={640} height={50} rx={10} fill="#5A3826" /><rect x={220} y={1170} width={640} height={8} rx={4} fill={L.leatherL} />
      <g opacity={on(f, bread, 6)} transform={`translate(540 1110) scale(${pop(f, bread)})`}>
        <ellipse cx={0} cy={0} rx={260} ry={90} fill={crust} />
        <ellipse cx={0} cy={-20} rx={240} ry={66} fill={crust} opacity=".85" />
        {[-150, -60, 30, 120].map((x) => <path key={x} d={`M${x} -60 Q${x + 30} -20 ${x + 50} 30`} stroke="#3A2410" strokeOpacity={lerp(0.5, 0.2, st)} strokeWidth={10} fill="none" strokeLinecap="round" />)}
        {st > 0 && [[-120, -30], [40, -50], [140, 10], [-30, 20]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={18 + k * 4} fill="#6E8A5A" opacity={0.8 * st} />)}
      </g>
      {st > 0.3 && [0, 1, 2].map((k) => <path key={k} d={`M${430 + k * 110} ${960 - ((f + k * 12) % 36)} q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#8FA67A" strokeWidth={6} fill="none" opacity={0.7 * st} />)}
      <Cap f={f} at={bread} text="LIKE BREAD" y={300} />
      <Cap f={f} at={stale} text="GONE STALE" y={400} gold />
    </g>
  )
}
// # s9 / s11 / s12 — the plane from above: 180 seats in gold; 9 go dark; 9 gold tickets fly into them
const MAP_X = 540, MAP_TOP = 470
const seatCell = (i: number) => { const r = Math.floor(i / 6), col = i % 6; return { x: MAP_X - 125 + col * 44 + (col >= 3 ? 30 : 0) - 15, y: MAP_TOP + 120 + r * 29 } }
const EMPTY = [14, 37, 52, 71, 88, 103, 126, 149, 167]
const SeatMap: React.FC<{ f: number; fill: number; dark: number; tickets: number; o?: number }> = ({ f, fill, dark, tickets, o = 1 }) => (
  <g opacity={o}>
    <path d={`M${MAP_X} ${MAP_TOP} C${MAP_X + 120} ${MAP_TOP + 30} ${MAP_X + 170} ${MAP_TOP + 120} ${MAP_X + 170} ${MAP_TOP + 200} L${MAP_X + 170} ${MAP_TOP + 1010} L${MAP_X} ${MAP_TOP + 1070} L${MAP_X - 170} ${MAP_TOP + 1010} L${MAP_X - 170} ${MAP_TOP + 200} C${MAP_X - 170} ${MAP_TOP + 120} ${MAP_X - 120} ${MAP_TOP + 30} ${MAP_X} ${MAP_TOP} Z`} fill="#121110" stroke="url(#goldBar)" strokeWidth={5} />
    <path d={`M${MAP_X - 170} ${MAP_TOP + 460} L${MAP_X - 470} ${MAP_TOP + 640} L${MAP_X - 470} ${MAP_TOP + 690} L${MAP_X - 170} ${MAP_TOP + 600} Z M${MAP_X + 170} ${MAP_TOP + 460} L${MAP_X + 470} ${MAP_TOP + 640} L${MAP_X + 470} ${MAP_TOP + 690} L${MAP_X + 170} ${MAP_TOP + 600} Z`} fill="#121110" stroke="url(#goldBar)" strokeWidth={4} />
    {Array.from({ length: 180 }, (_, i) => {
      const p = seatCell(i), shown = clamp(fill * 180 - i), e = EMPTY.indexOf(i)
      const isDark = e >= 0 && dark > 0, filledBack = e >= 0 && clamp(tickets * 9 - e) >= 1
      if (shown <= 0) return null
      return <rect key={i} x={p.x} y={p.y} width={34} height={22} rx={5} opacity={shown}
        fill={isDark && !filledBack ? 'none' : L.gold} stroke={isDark && !filledBack ? L.goldL : 'none'} strokeWidth={2} strokeDasharray={isDark && !filledBack ? '5 4' : undefined} fillOpacity={isDark && !filledBack ? 0 : 0.85} />
    })}
    {EMPTY.map((i, k) => {
      const t = clamp(tickets * 9 - k)
      if (t <= 0 || t >= 1) return null
      const p = seatCell(i)
      return <g key={k} transform={`translate(${lerp(980, p.x + 17, ease(t))} ${lerp(300, p.y + 11, ease(t))}) scale(${lerp(0.5, 0.18, t)})`}><Pass x={0} y={0} /></g>
    })}
    {f < 0 && null}
  </g>
)
const S9: Sc = ({ f }) => {
  const plane = c('s9:plane'), hundred = c('s9:hundred'), seats = c('s9:seats')
  return (
    <g>
      <rect width={W} height={H} fill="#0C0B0A" />
      <SeatMap f={f} fill={ease(clamp((f - plane) / 40))} dark={0} tickets={0} o={on(f, 0, 6)} />
      <Cap f={f} at={hundred} text="180" y={330} size={150} gold />
      <Cap f={f} at={seats} text="SEATS" y={430} size={60} />
    </g>
  )
}
// # s10 — a hundred passengers in gold; five of them fade to dashed outlines
const Icon: React.FC<{ x: number; y: number; gone?: number }> = ({ x, y, gone = 0 }) => (
  <g transform={`translate(${x} ${y})`} opacity={1 - 0.55 * gone}>
    <circle cy={-30} r={14} fill={gone ? 'none' : 'url(#goldBar)'} stroke={L.goldL} strokeWidth={gone ? 2.5 : 0} strokeDasharray={gone ? '4 3' : undefined} />
    <path d="M-20 12 C-20 -10 20 -10 20 12 Z" fill={gone ? 'none' : 'url(#goldBar)'} stroke={L.goldL} strokeWidth={gone ? 2.5 : 0} strokeDasharray={gone ? '4 3' : undefined} />
  </g>
)
const S10: Sc = ({ f }) => {
  const route = c('s10:route'), five = c('s10:five'), hundred = c('s10:hundred'), turn = c('s10:turn')
  const gone = [12, 37, 58, 74, 91]
  return (
    <g>
      <rect width={W} height={H} fill="#0C0B0A" />
      <Kicker f={f} at={route} text="ON THIS ROUTE" y={250} />
      {Array.from({ length: 100 }, (_, i) => {
        const x = 150 + (i % 10) * 86, y = 560 + Math.floor(i / 10) * 86, k = gone.indexOf(i)
        return <g key={i} opacity={on(f, hundred - 20 + i * 0.25, 5)}><Icon x={x} y={y} gone={k >= 0 ? on(f, five + k * 4, 8) : 0} /></g>
      })}
      <Cap f={f} at={five} text="5 IN 100" y={400} size={92} gold />
      <Chip f={f} at={turn} text="NO-SHOWS" x={540} y={1440} size={40} />
    </g>
  )
}
const S11: Sc = ({ f }) => {
  const nine = c('s11:nine'), empty = c('s11:empty')
  return (
    <g>
      <rect width={W} height={H} fill="#0C0B0A" />
      <SeatMap f={f} fill={1} dark={on(f, nine, 4)} tickets={0} />
      <Cap f={f} at={nine} text="9 SEATS" y={330} size={110} gold />
      <Cap f={f} at={empty} text="FLYING EMPTY" y={430} size={56} />
    </g>
  )
}
const S12: Sc = ({ f }) => {
  const sells = c('s12:sells'), e89 = c('s12:eighty-nine'), tickets = c('s12:tickets')
  return (
    <g>
      <rect width={W} height={H} fill="#0C0B0A" />
      <SeatMap f={f} fill={1} dark={1} tickets={clamp((f - sells) / 40)} />
      <Cap f={f} at={sells} text="SO THEY SELL" y={250} size={50} />
      <Cap f={f} at={e89} text="189" y={400} size={150} gold />
      <Chip f={f} at={tickets} text="TICKETS" x={540} y={1450} size={40} />
    </g>
  )
}
// # s13 — the money room: a $200 ticket, nine gold stacks drop onto the desk, $1,800 counts up
const S13: Sc = ({ f }) => {
  const two = c('s13:two'), nine = c('s13:nine'), eighteen = c('s13:eighteen'), flight = c('s13:flight')
  const beats: Beat[] = [[0, 'idle', 'neutral'], [two, 'present', 'smiling'], [eighteen, 'present', 'smug']]
  const hp = hand(f, beats, 250, 1395, 1.08)
  const total = Math.round(1800 * ease(clamp((f - eighteen) / 24)) / 10) * 10
  return (
    <g>
      <MoneySet f={f} />
      <ellipse cx={250} cy={1000} rx={260} ry={420} fill={L.gold} opacity=".08" filter="url(#soft)" />
      <Person f={f} who="heroLux" beats={beats} x={250} y={1395} s={1.08} />
      {f >= two && <Pass x={hp.x + 70} y={hp.y - 40} s={0.8 * pop(f, two)} r={-8} label="$200" />}
      <MoneyDesk />
      {Array.from({ length: 9 }, (_, k) => {
        const at = nine + k * 3, x = 452 + k * 61, drop = easeOut(clamp((f - at) / 8))
        return f >= at ? <g key={k} transform={`translate(0 ${(1 - drop) * -220})`} opacity={drop}><rect x={x - 26} y={1124} width={52} height={14} rx={3} fill="url(#goldSheen)" /><Coins x={x} y={1118} n={5} /></g> : null
      })}
      <text x={696} y={1186} textAnchor="middle" opacity={on(f, nine, 8)} fill={L.goldL} style={{ font: '500 24px Inter', letterSpacing: 6 }}>9 EXTRA TICKETS × $200</text>
      {f >= eighteen && <g><text x={W / 2} y={420} textAnchor="middle" fill={L.gold} opacity=".35" filter="url(#glow)" style={{ font: `600 168px ${SERIF}`, letterSpacing: 6 }}>{`$${total.toLocaleString('en-US')}`}</text>
        <text x={W / 2} y={420} textAnchor="middle" fill="url(#goldBar)" style={{ font: `600 168px ${SERIF}`, letterSpacing: 6 }}>{`$${total.toLocaleString('en-US')}`}</text></g>}
      <Cap f={f} at={flight} text="ON JUST ONE FLIGHT" y={500} size={40} />
    </g>
  )
}
// # s14 — the hero at a black glass terminal: the forecast is built from route, day and season
const S14: Sc = ({ f }) => {
  const route = c('s14:route'), day = c('s14:day'), season = c('s14:season'), noshows = c('s14:no-shows')
  const beats: Beat[] = [[0, 'type', 'thinking', 'typeSit', 8], [season, 'pointUp', 'smiling']]
  const pts = Array.from({ length: 12 }, (_, k) => [190 + k * 62, 700 - 80 * Math.sin(k / 2) - k * 6] as const)
  const drawn = clamp((f - noshows) / 30)
  return (
    <g>
      <Studio spot={540} />
      <rect x={120} y={500} width={840} height={400} rx={22} fill="#060606" stroke="url(#goldBar)" strokeWidth={6} />
      <rect x={140} y={520} width={800} height={360} rx={14} fill="#0E1018" />
      <polyline points={pts.slice(0, Math.max(1, Math.round(drawn * 12))).map((p) => p.join(',')).join(' ')} fill="none" stroke={L.goldL} strokeWidth={5} />
      {[0, 1, 2].map((k) => <line key={k} x1={160} x2={920} y1={580 + k * 100} y2={580 + k * 100} stroke={L.gold} strokeOpacity=".12" />)}
      <g opacity={on(f, route, 6)} transform={`translate(260 800) scale(${pop(f, route)})`}><circle cx={-50} cy={0} r={10} fill={L.goldL} /><circle cx={50} cy={0} r={10} fill={L.goldL} /><path d="M-50 0 Q0 -70 50 0" stroke={L.goldL} strokeWidth={4} fill="none" strokeDasharray="8 6" /><text y={50} textAnchor="middle" fill={L.ivory} style={{ font: `600 24px ${SERIF}`, letterSpacing: 4 }}>ROUTE</text></g>
      <g opacity={on(f, day, 6)} transform={`translate(540 790) scale(${pop(f, day)})`}><rect x={-44} y={-50} width={88} height={84} rx={8} fill="#EFE9DC" /><rect x={-44} y={-50} width={88} height={22} rx={8} fill="#7A1E1E" /><text y={20} textAnchor="middle" fill="#2A1F0C" style={{ font: `700 34px ${SERIF}` }}>FRI</text><text y={70} textAnchor="middle" fill={L.ivory} style={{ font: `600 24px ${SERIF}`, letterSpacing: 4 }}>DAY</text></g>
      <g opacity={on(f, season, 6)} transform={`translate(820 790) scale(${pop(f, season)})`}><circle r={30} fill={L.goldL} />{Array.from({ length: 8 }, (_, k) => <line key={k} x1={0} y1={-40} x2={0} y2={-52} stroke={L.goldL} strokeWidth={5} transform={`rotate(${k * 45})`} />)}<text y={80} textAnchor="middle" fill={L.ivory} style={{ font: `600 24px ${SERIF}`, letterSpacing: 4 }}>SEASON</text></g>
      
      <KeyLight x={540} y={1420} s={0.95} />
      <Person f={f} who="heroLux" beats={beats} x={540} y={1420} s={0.95} />
      <Cap f={f} at={0} text="COMPUTERS PREDICT" y={300} size={56} />
      <Cap f={f} at={noshows} text="THE NO-SHOWS" y={400} size={64} gold />
    </g>
  )
}
// # s15 — a full cabin; the hero sits among them with a glass of champagne: nobody notices
const S15: Sc = ({ f }) => {
  const right = c('s15:right'), full = c('s15:full'), nobody = c('s15:nobody')
  const shake = f >= c('s15:leaves') ? Math.sin(f * 1.3) * 2 * (1 - on(f, c('s15:leaves') + 12, 12)) : 0
  return (
    <g transform={`translate(0 ${shake})`}>
      <CabinShell />
      <CabinSeats f={f} skip={[13]} />
      <Actor who="heroLux" pose="hold" expression="smiling" x={seatX(0.9, 1, 0)} y={1360} scale={0.9} frame={f} life={5} />
      <g transform={`translate(${heldPoint('hold', { x: seatX(0.9, 1, 0), y: 1360, scale: 0.9 }).x + 6} ${heldPoint('hold', { x: seatX(0.9, 1, 0), y: 1360, scale: 0.9 }).y - 40})`}>
        <path d="M-14 -60 L14 -60 L8 -10 L-8 -10 Z" fill={L.goldL} opacity=".85" /><rect x={-2} y={-10} width={4} height={34} fill="#EEE" /><rect x={-14} y={22} width={28} height={4} fill="#EEE" />
        {[0, 1, 2].map((k) => <circle key={k} cx={-4 + k * 4} cy={-20 - ((f + k * 9) % 30)} r={2} fill="#FFF" opacity=".8" />)}
      </g>
      <Chip f={f} at={right} text="GUESS RIGHT" x={540} y={520} size={34} />
      <Cap f={f} at={full} text="A FULL FLIGHT" y={250} size={62} />
      <Cap f={f} at={nobody} text="NOBODY NOTICES" y={345} size={62} gold />
    </g>
  )
}
// # s16 — everyone shows up: the last empty seats fill one by one; the hero is left standing in the aisle
const S16: Sc = ({ f }) => {
  const everyone = c('s16:everyone'), shows = c('s16:shows')
  const late = [2, 5, 9, 12, 14]
  const beats: Beat[] = [[0, 'hold', 'smiling'], [shows, 'shock', 'shocked']]
  return (
    <g>
      <CabinShell />
      <CabinSeats f={f} filled={(i) => (late.includes(i) ? on(f, everyone + late.indexOf(i) * 5, 8) : 1)} />
      <KeyLight x={540} y={1470} s={1.1} />
      <Person f={f} who="heroLux" beats={beats} x={540} y={1470} s={1.1} />
      <Cap f={f} at={everyone} text="EVERYONE" y={250} size={72} />
      <Cap f={f} at={shows} text="SHOWS UP." y={345} size={72} gold />
    </g>
  )
}
// # s17 — the gate agent holds up a voucher: volunteers for a later flight, vouchers or cash
const S17: Sc = ({ f }) => {
  const ask = c('s17:ask'), later = c('s17:later'), vouchers = c('s17:vouchers'), cash = c('s17:cash')
  const beats: Beat[] = [[0, 'talk', 'smiling'], [ask, 'holdUp', 'smiling'], [vouchers, 'present', 'smiling']]
  const hp = hand(f, beats, 700, 1360, 1.05, true)
  return (
    <g>
      <GateSet f={f} desk={false} />
      <g opacity={on(f, later, 6)} transform={`translate(270 560) scale(${pop(f, later)})`}>
        <rect x={-180} y={-60} width={360} height={150} rx={10} fill="#060606" stroke={L.gold} strokeWidth={3} />
        <text x={0} y={-12} textAnchor="middle" fill={L.ivory2} style={{ font: '500 20px Inter', letterSpacing: 5 }}>NEXT FLIGHT</text>
        <text x={0} y={56} textAnchor="middle" fill={L.goldL} style={{ font: `700 58px ${SERIF}`, letterSpacing: 6 }}>21:40</text>
      </g>
      <KeyLight x={700} y={1360} s={1.05} />
      <Person f={f} who="tr2" beats={beats} x={700} y={1360} s={1.05} flip />
      {f >= ask && f < vouchers && <g transform={`translate(${hp.x - 40} ${hp.y - 60}) scale(${pop(f, ask)}) rotate(8)`}><rect x={-90} y={-56} width={180} height={112} rx={8} fill="url(#goldSheen)" /><path d="M-90 -56 L0 10 L90 -56" stroke={L.goldDD} strokeWidth={3} fill="none" /></g>}
      {f >= vouchers && <g transform={`translate(${hp.x - 60} ${hp.y - 40}) scale(${pop(f, vouchers) * 0.9}) rotate(6)`}><Pass x={0} y={0} label="VOUCHER" /></g>}
      {f >= cash && <g transform={`translate(330 1300) scale(${pop(f, cash)})`}>{[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={-110} y={-k * 22} width={220} height={20} rx={3} fill="#3E6B4A" /><rect x={-110} y={-k * 22} width={220} height={5} fill="#6FA07A" /><rect x={-24} y={-k * 22} width={48} height={20} fill={L.gold} opacity=".7" /></g>)}</g>}
      <Cap f={f} at={c('s17:volunteers')} text="VOLUNTEERS?" y={300} size={72} gold />
      <Chip f={f} at={cash} text="OR CASH" x={330} y={1180} size={34} />
    </g>
  )
}
// # s18 — nobody agrees (arms crossed); a velvet rope closes in front of the hero: bumped
const S18: Sc = ({ f }) => {
  const nobody = c('s18:nobody'), bumped = c('s18:bumped'), will = c('s18:will')
  const close = ease(clamp((f - bumped) / 14))
  return (
    <g>
      <GateSet f={f} desk={false} />
      {[180, 400, 620].map((x, k) => (
        <Person key={k} f={f} who={CAST[k * 5 % CAST.length]} beats={[[0, 'idle', 'neutral'], [nobody + k * 3, 'armsCrossed', 'angry']]} x={x} y={1120} s={0.62} life={k + 4} />
      ))}
      <KeyLight x={820} y={1420} s={1.05} />
      <Person f={f} who="heroLux" beats={[[0, 'idle', 'neutral'], [bumped, 'shock', 'worried'], [will, 'despair', 'worried']]} x={820} y={1420} s={1.05} />
      {/* # brass stanchions and a red velvet rope swinging shut */}
      {[560, 1060].map((x) => <g key={x}><rect x={x - 8} y={1200} width={16} height={230} fill="url(#goldBar)" /><circle cx={x} cy={1196} r={16} fill={L.goldL} /><ellipse cx={x} cy={1432} rx={44} ry={12} fill={L.goldD} /></g>)}
      <path d={`M560 1220 Q${lerp(560, 810, close)} ${lerp(1240, 1320, close)} ${lerp(560, 1060, close)} 1220`} stroke="#8A1E2A" strokeWidth={18} fill="none" strokeLinecap="round" opacity={on(f, bumped, 3)} />
      <Seal f={f} at={bumped + 8} text="BUMPED" color="#7A1E1E" ring="#E8B0A0" x={760} y={620} />
      <Cap f={f} at={nobody} text="NOBODY AGREES" y={300} size={66} />
      <Cap f={f} at={will} text="AGAINST THEIR WILL" y={400} size={50} gold />
    </g>
  )
}
// # s19 — owed four times the fare: four gold tickets fan out in his hand, up to $2,150
const S19: Sc = ({ f }) => {
  const us = c('s19:us'), hours = c('s19:hours'), four = c('s19:four'), two = c('s19:two#2'), fifty = c('s19:fifty')
  const beats: Beat[] = [[0, 'idle', 'worried'], [hours, 'think', 'worried'], [four, 'holdUp', 'shocked'], [two, 'present', 'smiling']]
  const hp = hand(f, beats, 300, 1400, 1.15)
  return (
    <g>
      <MoneySet f={f} />
      <rect width={W} height={H} fill="#000" opacity=".3" />
      <rect x={0} y={1390} width={W} height={H - 1390} fill="url(#marble)" />
      <Chip f={f} at={us} text="INSIDE THE US" x={540} y={560} size={30} />
      <g opacity={on(f, hours, 6)} transform={`translate(800 760) scale(${pop(f, hours)})`}><circle r={90} fill="#0C0B0A" stroke="url(#goldBar)" strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-60} stroke={L.goldL} strokeWidth={6} transform={`rotate(${(f - hours) * 6})`} /><line x1={0} y1={0} x2={40} y2={0} stroke={L.goldL} strokeWidth={6} /><text y={140} textAnchor="middle" fill={L.ivory} style={{ font: `600 30px ${SERIF}`, letterSpacing: 4 }}>2+ HOURS LATE</text></g>
      <KeyLight x={300} y={1400} s={1.15} />
      <Person f={f} who="heroLux" beats={beats} x={300} y={1400} s={1.15} />
      {f >= four && [0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, four + k * 3, 4)}><Pass x={hp.x + 40 + k * 26} y={hp.y - 60 - k * 8} s={0.62 * pop(f, four + k * 3)} r={-24 + k * 14} label="FARE" /></g>)}
      <Cap f={f} at={four} text="4 × YOUR FARE" y={300} size={70} gold />
      <Cap f={f} at={two} text="UP TO" y={1080} x={790} size={40} />
      <Cap f={f} at={fifty} text="$2,150" y={1170} x={790} size={92} gold />
    </g>
  )
}
// # s20–s21 — 2017: a newspaper on marble; four crew seats; the $800 offer refused; dragged off
const Paper: React.FC<{ l1: string; l2: string; swap?: number; s1?: string; s2?: string }> = ({ l1, l2, swap = 0, s1 = '', s2 = '' }) => (
  <g transform="translate(540 760) rotate(-3)">
    <rect x={-400} y={-330} width={800} height={660} fill="#EFE9DC" />
    <text x={0} y={-262} textAnchor="middle" fill="#1A1712" style={{ font: `700 50px ${SERIF}`, letterSpacing: 8 }}>THE DAILY POST</text>
    <rect x={-360} y={-236} width={720} height={4} fill="#1A1712" />
    <g opacity={1 - swap}><text x={0} y={-150} textAnchor="middle" fill="#7A1E1E" style={{ font: `700 58px ${SERIF}` }}>{l1}</text><text x={0} y={-80} textAnchor="middle" fill="#7A1E1E" style={{ font: `700 58px ${SERIF}` }}>{l2}</text></g>
    <g opacity={swap}><text x={0} y={-150} textAnchor="middle" fill="#7A1E1E" style={{ font: `700 58px ${SERIF}` }}>{s1}</text><text x={0} y={-80} textAnchor="middle" fill="#7A1E1E" style={{ font: `700 58px ${SERIF}` }}>{s2}</text></g>
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-360} y={-20 + k * 34} width={k % 3 === 2 ? 480 : 720} height={12} rx={4} fill="#B8B0A0" />)}
  </g>
)
const S20: Sc = ({ f }) => {
  const united = c('s20:united'), four = c('s20:four'), crew = c('s20:crew')
  return (
    <g>
      <rect width={W} height={H} fill="url(#marble)" />
      <g opacity={on(f, united, 6)}><Paper l1="UNITED NEEDS" l2="FOUR SEATS" /></g>
      {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, crew + k * 3, 5)}><Actor who={['investor', 'nwC', 'investorF', 'fdG'][k]} pose="idle" expression="neutral" x={300 + k * 160} y={1450} scale={0.6} frame={f} life={k + 1} /></g>)}
      <Chip f={f} at={crew} text="FOR ITS OWN CREW" x={540} y={1060} size={28} />
      <Cap f={f} at={0} text="2017" y={330} size={120} gold />
      <Chip f={f} at={four} text="4" x={880} y={560} size={60} />
    </g>
  )
}
const S21: Sc = ({ f }) => {
  const offer = c('s21:offer'), eight = c('s21:eight'), vouchers = c('s21:vouchers'), dragged = c('s21:dragged')
  return (
    <g>
      <rect width={W} height={H} fill="url(#marble)" />
      <Paper l1="UNITED NEEDS" l2="FOUR SEATS" s1="PASSENGER" s2="DRAGGED OFF" swap={on(f, dragged, 8)} />
      {f >= offer && f < dragged && <g transform={`translate(760 1180) rotate(8) scale(${pop(f, offer)})`}><Pass x={0} y={0} label={f >= eight ? '$800' : 'VOUCHER'} /></g>}
      <Seal f={f} at={vouchers + 6} until={dragged - 2} text="NO" color="#7A1E1E" ring="#E8B0A0" x={760} y={1180} />
      <Cap f={f} at={0} text="NOBODY TOOK IT" y={330} size={62} />
    </g>
  )
}
// # s22 — weeks later: a black briefcase opens on $10,000
const S22: Sc = ({ f }) => {
  const weeks = c('s22:weeks'), ten = c('s22:ten')
  const open = ease(clamp((f - ten + 6) / 14))
  return (
    <g>
      <Studio spot={540} />
      <g transform="translate(540 1180)">
        <rect x={-300} y={-40} width={600} height={240} rx={22} fill="#141312" stroke="url(#goldBar)" strokeWidth={6} />
        <g transform={`translate(0 -40) scale(1 ${lerp(1, -0.45, open)})`}><rect x={-300} y={-200} width={600} height={200} rx={22} fill="#1E1C1A" stroke="url(#goldBar)" strokeWidth={6} /></g>
        <rect x={-60} y={-70} width={120} height={50} rx={10} fill="none" stroke="url(#goldBar)" strokeWidth={10} />
        {open > 0.3 && Array.from({ length: 10 }, (_, k) => <g key={k} opacity={open}><rect x={-270 + (k % 5) * 108} y={-30 - Math.floor(k / 5) * 30 - open * 30} width={96} height={46} rx={3} fill="#3E6B4A" /><rect x={-270 + (k % 5) * 108 + 36} y={-30 - Math.floor(k / 5) * 30 - open * 30} width={24} height={46} fill={L.gold} opacity=".7" /></g>)}
        <circle r={260} cy={-60} fill={L.gold} opacity={0.18 * open} filter="url(#soft)" />
      </g>
      <Kicker f={f} at={weeks} text="WEEKS LATER" y={250} />
      <Cap f={f} at={c('s22:volunteers')} text="FOR VOLUNTEERS" y={340} size={50} />
      <Cap f={f} at={ten} text="$10,000" y={500} size={140} gold />
    </g>
  )
}
// # s23 — still, it's rare: we pull far back over the gold-lit airport at night
const S23: Sc = ({ f, t0 }) => {
  const rare = c('s23:rare')
  const z = lerp(1.25, 1, ease(clamp((f - t0) / 90)))
  return (
    <g>
      <rect width={W} height={H} fill="#06070C" />
      <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
        {Array.from({ length: 7 }, (_, k) => <rect key={k} x={0} y={700 + k * 110} width={W} height={4} fill={L.goldL} opacity={0.12 + 0.05 * k} />)}
        <rect x={120} y={860} width={840} height={120} rx={20} fill="#14130F" stroke={L.gold} strokeWidth={3} />
        {Array.from({ length: 30 }, (_, k) => <rect key={k} x={140 + k * 27} y={890} width={14} height={60} fill={L.goldL} opacity={0.4 + 0.4 * ((k * 7) % 5) / 5} />)}
        {[200, 380, 560, 740, 920].map((x, k) => <g key={k} transform={`translate(${x} ${1080}) rotate(90) scale(.5)`}><path d="M-150 0 L120 -16 L150 0 L120 16 Z M0 -10 L-40 -110 L-20 -110 L40 -10 Z M0 10 L-40 110 L-20 110 L40 10 Z" fill="#D8CFBE" /></g>)}
        {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={(k * 97) % W} cy={1250 + ((k * 53) % 200)} r={2} fill={k % 4 ? L.goldL : '#9FC4FF'} opacity=".6" />)}
      </g>
      <Cap f={f} at={c('s23:bumped')} text="BEING BUMPED" y={300} size={60} />
      <Cap f={f} at={rare} text="IS RARE" y={400} size={80} gold />
    </g>
  )
}
// # s24 — one passenger in forty thousand: a field of gold dots, one turns red
const S24: Sc = ({ f }) => {
  const one = c('s24:one'), forty = c('s24:forty')
  return (
    <g>
      <rect width={W} height={H} fill="#0A0908" />
      {Array.from({ length: 1400 }, (_, i) => {
        const x = 90 + (i % 35) * 26, y = 520 + Math.floor(i / 35) * 22
        return <circle key={i} cx={x} cy={y} r={5} fill={L.gold} opacity={0.35 + 0.15 * ((i * 13) % 7) / 7} />
      })}
      {f >= one && <g><circle cx={90 + 17 * 26} cy={520 + 21 * 22} r={9 * pop(f, one)} fill="#E0464B" /><circle cx={90 + 17 * 26} cy={520 + 21 * 22} r={40} fill="#E0464B" opacity={0.3 * flick(f)} filter="url(#glow)" /></g>}
      <Kicker f={f} at={0} text="END OF 2024" y={250} />
      <Cap f={f} at={one} text="1 IN" y={360} size={70} />
      <Cap f={f} at={forty} text="40,000" y={470} size={110} gold />
    </g>
  )
}
// # s25 — a gold balance: the pile of extra tickets outweighs the payouts
const S25: Sc = ({ f }) => {
  const thousands = c('s25:thousands'), extra = c('s25:extra'), earn = c('s25:earn'), payouts = c('s25:payouts')
  const tilt = 14 * ease(clamp((f - earn) / 20))
  const ax = 540, ay = 760
  const lx = ax - 300 * Math.cos(tilt * Math.PI / 180), ly = ay + 300 * Math.sin(tilt * Math.PI / 180)
  const rx = ax + 300 * Math.cos(tilt * Math.PI / 180), ry = ay - 300 * Math.sin(tilt * Math.PI / 180)
  return (
    <g>
      <Studio spot={540} />
      <rect x={530} y={760} width={20} height={600} fill="url(#goldBar)" /><path d="M420 1380 L660 1380 L620 1340 L460 1340 Z" fill="url(#goldBar)" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="url(#goldBar)" strokeWidth={14} strokeLinecap="round" />
      <circle cx={ax} cy={ay} r={18} fill={L.goldL} />
      {[[lx, ly, extra, 'EXTRA TICKETS'], [rx, ry, payouts, 'PAYOUTS']].map(([x, y, at, lab], k) => (
        <g key={k}>
          <line x1={+x} y1={+y} x2={+x - 90} y2={+y + 200} stroke={L.goldD} strokeWidth={3} /><line x1={+x} y1={+y} x2={+x + 90} y2={+y + 200} stroke={L.goldD} strokeWidth={3} />
          <path d={`M${+x - 120} ${+y + 200} Q${+x} ${+y + 260} ${+x + 120} ${+y + 200} Z`} fill="url(#goldBar)" />
          {k === 0 && f >= +at && Array.from({ length: 6 }, (_, j) => <g key={j} opacity={on(f, +at + j * 2, 4)}><Pass x={+x - 60 + (j % 3) * 60} y={+y + 180 - Math.floor(j / 3) * 34} s={0.3} r={-10 + j * 6} /></g>)}
          {k === 1 && f >= +at && <Coins x={+x} y={+y + 190} n={2} />}
          <Cap f={f} at={+at} text={String(lab)} y={+y + 320} x={+x} size={30} />
        </g>
      ))}
      <Cap f={f} at={thousands} text="OVER THOUSANDS" y={260} size={56} />
      <Cap f={f} at={earn} text="EARN MORE" y={360} size={80} gold />
    </g>
  )
}
// # s26 — back at the gate: the agent asks for volunteers… the hero smiles and raises his hand
const S26: Sc = ({ f }) => {
  const asks = c('s26:asks'), know = c('s26:know')
  return (
    <g>
      <GateSet f={f} lit={1} behind={<Person f={f} who="tr2" beats={[[0, 'talk', 'smiling'], [asks, 'present', 'smiling']]} x={780} y={1300} s={0.95} flip />} />
      <KeyLight x={330} y={1380} s={1.12} />
      <Person f={f} who="heroLux" beats={[[0, 'idle', 'neutral'], [c('s26:volunteers'), 'pointUp', 'smiling'], [know, 'thumbsUp', 'smug']]} x={330} y={1380} s={1.12} />
      <Cap f={f} at={c('s26:volunteers')} text="VOLUNTEERS?" y={260} size={60} />
      <Cap f={f} at={know} text="NOW YOU KNOW WHY" y={360} size={56} gold />
    </g>
  )
}
// # s27 — loop to the hook: the hero sits in seat 189, a flickering ghost seat that turns solid
const S27: Sc = ({ f }) => {
  const sold = c('s27:sold'), exist = c("s27:doesn't")
  const solid = on(f, exist + 6, 10)
  const x = seatX(0.9, 1, 0)
  return (
    <g>
      <CabinShell />
      <CabinSeats f={f} skip={[13]} />
      <g opacity={1 - solid}><g opacity={flick(f)}><rect x={x - 112} y={1360 - 400} width={225} height={290} rx={36} fill="none" stroke={L.goldL} strokeWidth={5} strokeDasharray="14 9" /></g></g>
      <g opacity={solid}><SeatFront x={x} y={1360} s={0.9} /></g>
      <Actor who="heroLux" pose="sit" expression={f >= exist ? 'smug' : 'shocked'} x={x} y={1360} scale={0.9} frame={f} life={5} />
      <Chip f={f} at={sold} text="SEAT 189" x={x} y={1440} size={32} />
      <Cap f={f} at={sold} text="SOLD A SEAT" y={250} size={66} />
      <Cap f={f} at={exist} text="THAT DOESN'T EXIST" y={345} size={54} gold />
    </g>
  )
}

// ------------------------------------------------------------ the running order: each scene from its sentence until the next scene
const ORDER: [string, Sc][] = [
  ['s1', S1], ['s2', S2], ['s3', S3], ['s4', S4], ['s5', S5], ['s6', S6], ['s7', S7], ['s8', S8], ['s9', S9], ['s10', S10],
  ['s11', S11], ['s12', S12], ['s13', S13], ['s14', S14], ['s15', S15], ['s16', S16], ['s17', S17], ['s18', S18], ['s19', S19],
  ['s20', S20], ['s21', S21], ['s22', S22], ['s23', S23], ['s24', S24], ['s25', S25], ['s26', S26], ['s27', S27],
]
const STARTS = ORDER.map(([sid], i) => (i === 0 ? 0 : c(sid) - 3))

export const LuxShort: React.FC = () => {
  useLuxFonts()
  const f = useCurrentFrame()
  let i = STARTS.findIndex((s, k) => f >= s && f < (STARTS[k + 1] ?? 1e9))
  if (i < 0) i = ORDER.length - 1
  const Scene = ORDER[i][1], t0 = STARTS[i]
  // # each scene: a 5-frame fade up from black at its hard cut, and a slow push-in
  const push = 1 + 0.035 * ease(clamp((f - t0) / 150))
  return (
    <AbsoluteFill style={{ background: L.black }}>
      <Audio src={staticFile('luxtest/voice.wav')} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs />
        <g transform={`translate(540 900) scale(${push}) translate(-540 -900)`}><Scene f={f} t0={t0} /></g>
        <Vignette />
        <Captions f={f} />
        <rect width={W} height={H} fill="#000" opacity={1 - on(f, t0, 5)} />
        <Grain />
      </svg>
    </AbsoluteFill>
  )
}
