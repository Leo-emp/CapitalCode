// ============================================================
// SHORT — "PAYDAY TO BROKE … AND HOW TO BREAK FREE" (2026-12-05)
// Extended cut of the Payday loop (pd.tsx stays as it was). Owner asked for
// more scenes: building skills, digital products, passive income, and finally
// breaking free of the paycheck-to-paycheck circle, then an end text card.
// ACT 1 (0–11 s) = the original: payday → RENT/BILLS/FOOD/CARD/SUBS → $0 by
//   DAY 3 → a red "paycheck to paycheck" ring spins round you → lightbulb.
// ACT 2 (11–25 s), same flat:
//   1 BUILD SKILLS     night after night at the laptop, skill bars fill up
//   2 DIGITAL PRODUCTS e-book / course / templates go on sale, sales pop in
//   3 PASSIVE INCOME   money flows in from 5 streams while you relax; on DAY 3
//                      rent + bills take their share and you're still green
//   4 FREE             the paycheck ring closes round you again and SHATTERS
// END (25–30 s): "Build multiple income streams. Break free from your
//   paycheck to paycheck cycle."
// Cast: hero = you · buyer (grey suit) = the landlord. Takers are big hands.
// Still: npx remotion still art/index.tsx PaydayFree out.png --frame=500
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp, rnd } from '../kit'
import { pj, Poly, Line, Box, INK, LW, type Cam, type V } from '../pizzafilm/toon'
import { Cast, act, handOf, walking, POSE_X, type Key } from '../story/kit'
import { MoneyTag } from '../loopkit/lk'
import { getPose, type Pose } from '../../rig/pose'

export const PDF_FPS = 30
export const PDF_FRAMES = 900                       // # 30 s
const sec = (s: number) => Math.round(s * PDF_FPS)

// ------------------------------------------------------------ palette (a warm, slightly worn little flat)
const P = {
  white: '#FFFFFF', bg: '#2C2438',
  wall: '#F6D9C2', wallS: '#E8BFA0', wallP: '#FFFFFF', floor: '#B9774E', floorS: '#A0623E',
  rug: '#5E8FC8', rugS: '#4A76AA',
  wood: '#8A5232', woodS: '#6A3A22', woodT: '#B07448',
  door: '#7A4A9A', doorS: '#5E3478',
  note: '#9FDB95', noteS: '#62B36C', noteD: '#2E6B3A',
  gold: '#F6C445', red: '#FF5A4E', green: '#57D27A', orange: '#FFA23A',
  env: '#F4E6C8', envS: '#D8C49C',
  frame: '#3A2418',
}

// ------------------------------------------------------------ story clock (frames)
export const T = {
  envIn: sec(0.3), envStop: sec(0.9),               // # the salary envelope slides in under the door
  pick: sec(0.9), pickUp: sec(1.25),                // # you pick it up
  burst: sec(1.3), burstE: sec(1.8),                // # it bursts open: 12 notes onto the table
  yes: sec(1.85), yesOut: sec(2.7),                 // # YES!
  knock: sec(2.75), doorOpen: sec(2.9),
  llIn: sec(2.95), llInE: sec(3.7),                 // # the landlord walks in
  rent: sec(3.85),                                  // # takes half
  llOut: sec(4.3), llOutE: sec(5.0), doorShut: sec(5.05),
  day2: sec(5.05),
  bills: sec(5.3), food: sec(5.95),                 // # hands reach in from every side
  day3: sec(6.55),
  card: sec(6.7), subs: sec(7.3),
  zero: sec(7.6),                                   // # $0
  pockets: sec(7.95), moth: sec(8.15),
  slump: sec(9.0),
  ring: sec(9.1), ringOut: sec(10.6),               // # the red paycheck-to-paycheck ring spins round you
  idea: sec(10.15),                                 // # lightbulb
  cap: sec(8.3), capOut: sec(10.3),
  dark: sec(10.75), A2: sec(11.1), darkE: sec(11.45), // # fade through dark into act 2
}
// ------------------------------------------------------------ act 2 clock
const A2 = T.A2
const T2 = {
  sk: [sec(11.5), sec(12.45), sec(13.4)], skDur: sec(1.05), // # three skill bars fill
  prod: sec(14.8), cards: [sec(15.1), sec(15.55), sec(16.0)], // # three products go on sale
  sale0: sec(16.4), saleE: sec(18.2),               // # sales roll in
  pass: sec(18.4),                                  // # passive income: 5 streams flow in
  day3: sec(19.9), rent: sec(20.6), bills: sec(21.15), // # DAY 3 again: rent + bills take, you stay green
  free: sec(22.4), crack: sec(23.0), shatter: sec(23.25), freeB: sec(23.35),
  end: sec(25.0), l1: sec(25.3), l2: sec(26.3),
}
const HAND_IN = 9, HAND_OUT = 11                    // # frames a taker's hand takes to reach in / pull out

// ------------------------------------------------------------ camera + world (metres; x right, y down, z into screen)
// # 2026-12-05 owner: step cards sat too low → flat zoomed out a bit and lifted, so the street band (cards) moves up
const CAM: Cam = { x: 0, y: -1.8, z: -12.0, yaw: 0, pitch: 0, f: 3100, cx: 540, cy: 950 }
// # screen positions laid out for the old camera (f 3550, cy 1040) → the new one
const rp = (x: number, y: number): [number, number] => [540 + (x - 540) * (3100 / 3550), 950 + (y - 1040) * (3100 / 3550)]
const RH = 3.6, ZF = -0.9, ZB = 1.2, XW = 1.8
const scr = (v: V) => { const q = pj(CAM, v); return [q[0], q[1]] as [number, number] }
const pxPerM = (z: number) => CAM.f / (z - CAM.z)
const CS = (pxPerM(0.3) * 1.85) / 560
const at = (x: number, y: number, z: number) => { const q = scr([x, y, z]); return { x: q[0], y: q[1], scale: CS * pxPerM(z) / pxPerM(0.3) } }

// ------------------------------------------------------------ the money: 12 notes × $200
const TABLE_Y = -0.86, STACK: V = [-0.05, TABLE_Y, 0.3]
type Take = { at: number; n: number; amt: number; label: string; dir: [number, number]; sleeve: [string, string] }
// # who takes what (the landlord walks in; the rest are hands from all sides)
const TAKES: Take[] = [
  { at: T.rent, n: 6, amt: 1200, label: 'RENT', dir: [-1, 0], sleeve: ['#B8C0CA', '#8C96A3'] },
  { at: T.bills, n: 1, amt: 200, label: 'BILLS', dir: [0.15, -1], sleeve: ['#FFD24A', '#E0A81E'] },
  { at: T.food, n: 2, amt: 400, label: 'FOOD', dir: [-1, -0.25], sleeve: ['#FF9A4A', '#E06E1E'] },
  { at: T.card, n: 2, amt: 400, label: 'CARD', dir: [-0.6, 0.8], sleeve: ['#E8473C', '#B42E26'] },
  { at: T.subs, n: 1, amt: 200, label: 'SUBS', dir: [-0.7, -0.72], sleeve: ['#A070E8', '#7848C0'] },
]
const notesIn = (f: number) => Math.max(0, Math.min(12, Math.floor((f - T.burst) / ((T.burstE - T.burst) / 12)) + 1)) * (f >= T.burst ? 1 : 0)
const notesOnTable = (f: number) => notesIn(f) - TAKES.reduce((n, t) => n + (f >= t.at ? t.n : 0), 0)
// # balance (eased count up / down)
const balance1 = (f: number) => 2400 * easeInOut(span(f, T.burst, T.burstE + 4)) - TAKES.reduce((b, t) => b + t.amt * easeOut(span(f, t.at, t.at + 12)), 0)
const money = (v: number) => `$${Math.max(0, Math.round(v / 10) * 10).toLocaleString('en-US')}`

// ------------------------------------------------------------ act 2 money
// # where the act-2 pile sits (left end of the table; the laptop takes the middle)
const STACK2: V = [-0.4, TABLE_Y, 0.3]
// # DAY 3 again — the same takers come, but now there's plenty
const TAKES2: Take[] = [
  { at: T2.rent, n: 2, amt: 1200, label: 'RENT', dir: [-1, -0.15], sleeve: ['#B8C0CA', '#8C96A3'] },
  { at: T2.bills, n: 1, amt: 200, label: 'BILLS', dir: [-0.6, -0.8], sleeve: ['#FFD24A', '#E0A81E'] },
]
// # product sales: one every 9 frames, prices cycle e-book / course / templates
const SALE_P = [49, 19, 9, 49, 19, 49, 9]
const SALES = Array.from({ length: Math.floor((T2.saleE - T2.sale0) / 9) + 1 }, (_, k) => ({ at: T2.sale0 + k * 9, amt: SALE_P[k % SALE_P.length] }))
// # balance: products climb it to a whole old salary ($2,400), passive income runs it up to ~$16k
const balance2 = (f: number) => {
  const prod = 2400 * easeInOut(span(f, T2.sale0, T2.saleE + 8))
  const pass = 14000 * Math.pow(span(f, T2.pass + 6, T2.free + 10), 1.35)
  return prod + pass - TAKES2.reduce((b, t) => b + t.amt * easeOut(span(f, t.at, t.at + 12)), 0)
}
const balance = (f: number) => (f < A2 ? balance1(f) : balance2(f))
// # the 5 income streams (screen-space sources) that pour money in during PASSIVE INCOME
const STREAMS: { label: string; col: string; src: [number, number]; tag: [number, number] }[] = [
  { label: 'SALARY', col: '#57D27A', src: rp(250, 1180), tag: rp(250, 1010) },
  { label: 'E-BOOK', col: '#FFA23A', src: rp(120, 640), tag: rp(200, 620) },
  { label: 'TEMPLATES', col: '#5EC8FF', src: rp(540, 560), tag: rp(540, 520) },
  { label: 'COURSE', col: '#C78BFF', src: rp(800, 950), tag: rp(800, 800) },
  { label: 'YOUTUBE', col: '#FF5A4E', src: rp(1000, 1250), tag: rp(880, 1300) },
]
const STREAM_A = T2.pass + 8, STREAM_B = T2.free + 6, STREAM_GAP = 11, STREAM_FLY = 16

// # the calendar: DAY 1, 2, 3 · act 2: MONTH 1 → 12 while you build · then DAY 3 again (a month later)
const dayOf = (f: number) => {
  if (f < T.day2) return 1
  if (f < T.day3) return 2
  if (f < A2) return 3
  if (f < T2.day3) return 1 + Math.floor(11.99 * span(f, A2 + 4, T2.pass))
  return 3
}
const isMonth = (f: number) => f >= A2 && f < T2.day3
// # time of day for the window: act 1 one cycle per day; act 2 nights of study, then fast days, then bright day
const dayClock = (f: number) => {
  if (f < A2) return f < T.day2 ? 0.25 + 0.5 * f / T.day2 : f < T.day3 ? 0.25 + 0.5 * span(f, T.day2, T.day3) : 0.25 + 0.6 * span(f, T.day3, A2)
  if (f < T2.prod) return 0.92 + 0.12 * span(f, A2, T2.prod)                 // # night (moon drifts)
  if (f < T2.pass) return 1.0 + 5.3 * span(f, T2.prod, T2.pass)               // # the days fly by
  return 0.42
}

// ------------------------------------------------------------ props
// # one $200 note
const Note: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-50} y={-24} width={100} height={48} rx={5} fill={P.note} stroke={INK} strokeWidth={3} />
    <rect x={-42} y={-17} width={84} height={34} rx={3} fill="none" stroke={P.noteS} strokeWidth={2} />
    <circle cx={0} cy={0} r={14} fill="#E2F6DA" stroke={P.noteD} strokeWidth={2} />
    <text x={0} y={7} textAnchor="middle" fill={P.noteD} style={{ font: '900 20px "Inter"' }}>$</text>
  </g>
)
const Stack: React.FC<{ x: number; y: number; n: number; s?: number; seed?: number }> = ({ x, y, n, s = 1, seed = 0 }) => (
  <g>{Array.from({ length: n }, (_, k) => <Note key={k} x={x + (rnd(k * 3.3 + seed) - 0.5) * 8 * s} y={y - k * 7 * s} s={s} r={(rnd(k + seed) - 0.5) * 7} />)}</g>
)
// # the salary envelope
const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number }> = ({ x, y, s = 1, r = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-58} y={-36} width={116} height={72} rx={6} fill={P.env} stroke={INK} strokeWidth={4} />
    <path d={`M-58 -36 L0 ${4 - open * 70} L58 -36`} fill={open > 0.5 ? P.envS : 'none'} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-40} y={6} width={80} height={22} rx={4} fill={P.green} stroke={INK} strokeWidth={2.5} />
    <text x={0} y={23} textAnchor="middle" fill={INK} style={{ font: '900 15px "Inter"', letterSpacing: 1 }}>SALARY</text>
  </g>
)
// # a taker's hand reaching in: fingers point along local −y, the sleeve runs off along +y
const Grab: React.FC<{ x: number; y: number; rot: number; grip: boolean; sleeve: [string, string] }> = ({ x, y, rot, grip, sleeve }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M-50 46 L-58 1100 L58 1100 L46 46 Z" fill={sleeve[0]} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M14 46 L22 1100 L58 1100 L46 46 Z" fill={sleeve[1]} />
    <rect x={-54} y={34} width={104} height={30} rx={10} fill="#EEF3FA" stroke={INK} strokeWidth={4} />
    {[-33, -11, 11, 33].map((dx, k) => <rect key={k} x={dx - 11} y={grip ? -44 : -72} width={22} height={grip ? 44 : 68} rx={11} fill={k % 2 ? '#22355E' : '#1E2F55'} stroke={INK} strokeWidth={3.5} />)}
    <ellipse cx={0} cy={6} rx={52} ry={44} fill="#1E2F55" stroke={INK} strokeWidth={4} />
    <rect x={-74} y={-16} width={22} height={58} rx={11} fill="#22355E" stroke={INK} strokeWidth={3.5} transform="rotate(-36 -63 13)" />
    <path d="M44 -14 Q54 10 44 36" stroke="#7FD0FF" strokeWidth={3} fill="none" opacity={0.6} />
  </g>
)
// # a label tag (upright, never rotated with the hand)
const Tag: React.FC<{ x: number; y: number; text: string; col: string; k?: number }> = ({ x, y, text, col, k = 1 }) => {
  const w = text.length * 30 + 44
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-w / 2} y={-30} width={w} height={60} rx={12} fill={P.white} stroke={INK} strokeWidth={LW} />
    <rect x={-w / 2 + 7} y={-23} width={w - 14} height={46} rx={8} fill={col} opacity={0.25} />
    <text x={0} y={14} textAnchor="middle" fill={INK} style={{ font: '900 38px "Inter"', letterSpacing: 2 }}>{text}</text>
  </g>
}
// # speech bubble
const Bubble: React.FC<{ f: number; a: number; b: number; x: number; y: number; text: string; jig?: number; fs?: number }> = ({ f, a, b, x, y, text, jig = 0, fs = 44 }) => {
  if (f < a || f > b + 8) return null
  const t = span(f, a, a + 8)
  const k = (t < 1 ? 0.4 + 0.75 * easeOut(t) - 0.15 * Math.sin(Math.PI * t) : 1) * (1 - span(f, b, b + 8))
  const w = text.length * fs * 0.62 + 50, h = fs + 36, j = Math.sin(f * 0.9 + jig) * 3
  return <g transform={`translate(${x} ${y + j}) scale(${k}) rotate(${-4 + jig})`}>
    <path d={`M${w * 0.2 - 16} ${h / 2 - 4} L${w * 0.2 + 30} ${h / 2 + 30} L${w * 0.2 + 14} ${h / 2 - 4} Z`} fill={P.white} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={P.white} stroke={INK} strokeWidth={LW} />
    <rect x={w * 0.2 - 14} y={h / 2 - 10} width={28} height={12} fill={P.white} />
    <text x={0} y={fs * 0.35} textAnchor="middle" fill={INK} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 1 }}>{text}</text>
  </g>
}
// # the moth that flies out of an empty pocket
const Moth: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => {
  const w = Math.abs(Math.sin(f * 0.9))
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-14} cy={0} rx={18} ry={14 * (0.3 + 0.7 * w)} fill="#D8D0C4" stroke={INK} strokeWidth={3} />
    <ellipse cx={14} cy={0} rx={18} ry={14 * (0.3 + 0.7 * w)} fill="#D8D0C4" stroke={INK} strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={5} ry={12} fill="#8A7E70" stroke={INK} strokeWidth={2.5} />
  </g>
}

// # the idea: a lightbulb that pops on over your head
const Bulb: React.FC<{ x: number; y: number; k: number; f: number }> = ({ x, y, k, f }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2, r0 = 70, r1 = 98 + 8 * Math.sin(f * 0.6 + i); return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0 - 10} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1 - 10} stroke={P.gold} strokeWidth={8} strokeLinecap="round" /> })}
    <circle cx={0} cy={-10} r={52} fill="#FFE27A" stroke={INK} strokeWidth={LW} />
    <path d="M-14 4 L-6 -18 L0 -2 L6 -18 L14 4" fill="none" stroke="#E0A020" strokeWidth={5} strokeLinejoin="round" />
    <rect x={-24} y={36} width={48} height={30} rx={6} fill="#B8C0CA" stroke={INK} strokeWidth={4} />
    <line x1={-24} y1={50} x2={24} y2={50} stroke={INK} strokeWidth={3} />
  </g>
)
// # the laptop on the table, lid towards the camera (you sit behind it); glows when on
const Laptop: React.FC<{ x: number; y: number; f: number; glow: string }> = ({ x, y, f, glow }) => {
  const W = 200, Hh = 120
  return <g>
    <ellipse cx={x} cy={y - Hh - 40} rx={W * 0.62} ry={44} fill={glow} opacity={0.22 + 0.05 * Math.sin(f * 0.7)} />
    <path d={`M${x - W / 2 - 16} ${y} L${x + W / 2 + 16} ${y} L${x + W / 2 + 6} ${y - 14} L${x - W / 2 - 6} ${y - 14} Z`} fill="#5E6878" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={x - W / 2} y={y - 14 - Hh} width={W} height={Hh} rx={12} fill="#C2CAD6" stroke={INK} strokeWidth={LW} />
    <circle cx={x} cy={y - 14 - Hh / 2} r={15} fill="#8C96A6" stroke={INK} strokeWidth={3} />
  </g>
}
// # a book (spine towards camera)
const Book: React.FC<{ x: number; y: number; col: string; r?: number }> = ({ x, y, col, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-58} y={-20} width={116} height={20} rx={3} fill={col} stroke={INK} strokeWidth={3.5} />
    <rect x={-46} y={-14} width={60} height={7} rx={2} fill="#FFFFFF" opacity={0.6} />
  </g>
)
// # coffee cup (the late nights pile up)
const Cup: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><rect x={x - 15} y={y - 34} width={30} height={34} rx={4} fill="#F4F0E6" stroke={INK} strokeWidth={3} /><rect x={x - 15} y={y - 25} width={30} height={9} fill="#8A5232" /><path d={`M${x + 15} ${y - 27} q11 3 0 15`} fill="none" stroke={INK} strokeWidth={3} /></g>
)
// # the paycheck-to-paycheck ring: red arrows chasing round you, labelled PAYDAY → BILLS → BROKE
const RING_WORDS = ['PAYDAY', 'BILLS', 'BROKE']
const Ring: React.FC<{ cx: number; cy: number; rx: number; ry: number; spin: number; k: number; burst?: number; crack?: number }> = ({ cx, cy, rx, ry, spin, k, burst = 0, crack = 0 }) => {
  const N = 12
  return <g transform={`translate(${cx} ${cy}) scale(${k})`} opacity={1 - span(burst, 0.55, 1)}>
    {Array.from({ length: N }, (_, i) => {
      // # each segment = one arc piece with an arrowhead; on burst they fly outward and spin
      const a0 = spin + (i / N) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / N * 0.78
      const am = (a0 + a1) / 2, fly = easeOut(burst) * (260 + rnd(i * 4.1) * 260)
      const ox = Math.cos(am) * fly, oy = Math.sin(am) * fly + burst * burst * 300
      const jx = crack > 0 ? (rnd(i + Math.floor(crack * 40)) - 0.5) * 10 * crack : 0
      const p = (a: number, r = 1) => `${Math.cos(a) * rx * r} ${Math.sin(a) * ry * r}`
      const tip = a1 + 0.12
      return <g key={i} transform={`translate(${ox + jx} ${oy}) rotate(${burst * (rnd(i) - 0.5) * 540} ${Math.cos(am) * rx} ${Math.sin(am) * ry})`}>
        <path d={`M${p(a0, 1.07)} A${rx * 1.07} ${ry * 1.07} 0 0 1 ${p(a1, 1.07)} L${p(a1, 0.93)} A${rx * 0.93} ${ry * 0.93} 0 0 0 ${p(a0, 0.93)} Z`} fill="#FF4A4A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${p(a1, 1.16)} L${p(tip, 1)} L${p(a1, 0.84)} Z`} fill="#FF4A4A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    })}
    {burst < 0.2 && RING_WORDS.map((w, i) => {
      const a = spin + (i / 3) * Math.PI * 2 + 0.4, x = Math.cos(a) * rx * 1.0, y = Math.sin(a) * ry * 1.0, ww = w.length * 24 + 30
      return <g key={w} transform={`translate(${x} ${y})`} opacity={1 - burst * 5}>
        <rect x={-ww / 2} y={-26} width={ww} height={52} rx={12} fill="#1A1424" stroke="#FF4A4A" strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 32px "Inter"', letterSpacing: 1 }}>{w}</text>
      </g>
    })}
  </g>
}

// ------------------------------------------------------------ acting
const I = getPose('idle')
const HERO_KEYS: Key[] = [
  [0, { ...I, expression: 'neutral' }],
  [T.pick - 6, { ...getPose('reachDown'), expression: 'smiling' }],
  [T.pickUp, { ...getPose('hold'), expression: 'smiling' }],
  [T.burst, { ...getPose('offer'), expression: 'smiling' }],
  [T.yes - 4, getPose('celebrate'), 'smiling', { ...getPose('fistPump') }, 12],
  [T.yesOut, { ...I, expression: 'smiling' }],
  [T.rent - 6, { ...getPose('shock') }],
  [T.rent + 14, { ...getPose('stop'), expression: 'worried' }],
  [T.llOut + 6, { ...getPose('nervous') }],
  [T.bills, { ...getPose('shock') }],
  [T.bills + 14, { ...getPose('nervous') }],
  [T.food, { ...getPose('stop'), expression: 'worried' }],
  [T.food + 14, { ...getPose('nervous') }],
  [T.card, { ...getPose('shock') }],
  [T.subs + 4, { ...getPose('despair') }],
  [T.pockets, { ...getPose('emptyPockets'), expression: 'shocked' }],
  [T.slump, { ...getPose('slump') }],
  [T.idea - 6, { ...getPose('pointUp'), expression: 'smiling' }],
]
// # act 2: sitting at the laptop (legs from the sit pose so the lower half stays seated)
const SITP = getPose('sit')
const seat = (p: Pose): Pose => ({ ...p, rl: SITP.rl, ll: SITP.ll })
const SIT_TYPE = getPose('typeSit'), SIT_TYPE_B: Pose = { ...SIT_TYPE, r: { ...SIT_TYPE.r, el: 72 }, l: { ...SIT_TYPE.l, el: -54 } }
const HERO2: Key[] = [
  [A2, SIT_TYPE, 'thinking', SIT_TYPE_B, 7],
  [T2.sk[1], SIT_TYPE, 'neutral', SIT_TYPE_B, 6],
  [T2.sk[2] + T2.skDur, SIT_TYPE, 'smiling', SIT_TYPE_B, 6],
  [T2.sale0 - 4, seat(getPose('celebrate')), 'smiling'],
  [T2.sale0 + 18, SIT_TYPE, 'smiling', SIT_TYPE_B, 5],
  [T2.pass, seat(getPose('thumbsUp')), 'smiling'],
  [T2.rent - 6, seat(getPose('confident')), 'smug'],
  [T2.bills + 18, seat(getPose('thumbsUp')), 'smiling'],
]
// # free: up on your feet
const HERO_FREE: Key[] = [
  [T2.free, { ...getPose('confident'), expression: 'smiling' }],
  [T2.shatter - 2, getPose('jump'), 'smiling', getPose('celebrate'), 12],
  [T2.end + 10, { ...getPose('taDa'), expression: 'smiling' }],
]
const LL_KEYS: Key[] = [
  [0, { ...I, expression: 'smug' }],
  [T.rent - 8, { ...getPose('offer'), expression: 'smug' }],
  [T.rent + 6, { ...getPose('hold'), expression: 'smug' }],
]

// ------------------------------------------------------------ a taker hand's state
const handState = (f: number, t: Take, target: V = STACK) => {
  const a = t.at - HAND_IN, b = t.at + HAND_OUT
  if (f < a || f > b) return null
  const tgt = scr(target)
  const len = Math.hypot(t.dir[0], t.dir[1]), d: [number, number] = [t.dir[0] / len, t.dir[1] / len]
  const far = 1000
  const u = f < t.at ? easeOut(span(f, a, t.at)) : 1 - easeInOut(span(f, t.at + 2, b))
  const x = tgt[0] + d[0] * far * (1 - u), y = tgt[1] - 40 + d[1] * far * (1 - u)
  const rot = (Math.atan2(-d[0], d[1]) * 180) / Math.PI
  return { x, y, rot, d, grip: f >= t.at, u }
}

// ============================================================ the scene
export const PaydayFreeScene: React.FC<{ f: number }> = ({ f }) => {
  const act2 = f >= A2, isFree = f >= T2.free
  // ---------- hero: act 1 stands right of the table facing left · act 2 sits behind the laptop · free: back on his feet
  const standAt = at(1.08, 0, 0.3)
  const sitBase = at(0.06, 0, 0.92)
  const sitAt = { ...sitBase, y: sitBase.y - 120 * sitBase.scale / CS }
  const heroAt = !act2 || isFree ? standAt : sitAt
  const heroPose = !act2 ? act(f, HERO_KEYS) : isFree ? act(f, HERO_FREE) : act(f, HERO2)
  const heroFlip = !act2 || isFree
  const heroHand = handOf(heroPose, heroAt, true)
  // ---------- landlord: in through the door, to the table, back out
  const llIn = f >= T.llIn && f < T.llInE, llOutW = f >= T.llOut && f < T.llOutE
  const lx = f < T.llOut ? lerp(-1.2, -0.95, easeInOut(span(f, T.llIn, T.llInE))) : lerp(-0.95, -1.2, easeInOut(span(f, T.llOut, T.llOutE)))
  const lz = f < T.llOut ? lerp(1.05, 0.72, easeInOut(span(f, T.llIn, T.llInE))) : lerp(0.72, 1.05, easeInOut(span(f, T.llOut, T.llOutE)))
  const llAt = at(lx, 0, lz)
  const lwk = llIn ? walking(f, T.llIn, T.llInE, 0, 0.6) : llOutW ? walking(f, T.llOut, T.llOutE, 0.6, 0) : null
  const llPose = lwk?.pose ? { ...lwk.pose, ...(llOutW ? { r: getPose('hold').r } : {}), expression: 'smug' as const } : act(f, LL_KEYS)
  const llFlip = llOutW
  const llHand = handOf(llPose, llAt, llFlip)
  const llShow = f >= T.doorOpen && f < T.doorShut

  // ---------- envelope
  const door = { x: -1.2, z: ZB - 0.02 }
  let env: { x: number; y: number; r: number; open: number } | null = null
  if (f >= T.envIn && f < T.pickUp - 3) {
    const u = easeOut(span(f, T.envIn, T.envStop))
    const q = scr([lerp(door.x, 0.78, u), -0.04, lerp(door.z, 0.12, u)])
    env = { x: q[0], y: q[1], r: lerp(-10, 8, u) + Math.sin(u * 12) * 6 * (1 - u), open: 0 }
  } else if (f >= T.pickUp - 3 && f < T.burst + 3) env = { x: heroHand.x - 10, y: heroHand.y - 20, r: -6, open: span(f, T.burst - 3, T.burst + 2) }
  // ---------- notes flying from the envelope to the table
  const tgt = scr(STACK), tgt2 = scr(STACK2)
  const flyIn: React.ReactNode[] = []
  if (!act2) for (let k = 0; k < 12; k++) {
    const born = T.burst + k * ((T.burstE - T.burst) / 12)
    const age = f - born
    if (age < 0 || age >= 7) continue
    const u = age / 7
    flyIn.push(<Note key={k} x={lerp(heroHand.x - 10, tgt[0], u)} y={lerp(heroHand.y - 30, tgt[1] - k * 7, u) - Math.sin(Math.PI * u) * 120} r={u * 360 + k * 30} />)
  }
  const onTable = Math.max(0, Math.min(notesOnTable(f), 12) - flyIn.length)
  // ---------- the landlord's half
  let rentStack: [number, number] | null = null
  if (f >= T.rent && f < T.rent + 8) { const u = easeInOut(span(f, T.rent, T.rent + 8)); rentStack = [lerp(tgt[0], llHand.x, u), lerp(tgt[1] - 30, llHand.y - 10, u) - Math.sin(Math.PI * u) * 40] }
  else if (f >= T.rent + 8 && llShow) rentStack = [llHand.x, llHand.y - 10]

  // ---------- calendar + window clock
  const day = dayOf(f)
  const flips = [T.day2, T.day3, T2.day3]
  const lastFlip = flips.filter((a) => f >= a).pop() ?? -99
  const flipU = span(f, lastFlip, lastFlip + 8)
  const riff = isMonth(f) && f < T2.pass
  const clk = dayClock(f), sun = -Math.cos(2 * Math.PI * clk) // # 1 = noon, −1 = midnight
  const light = 0.5 + 0.5 * sun

  // ---------- balance colour
  const bal = balance(f)
  const balCol = bal > 1500 ? P.green : bal > 500 ? P.orange : P.red
  const allTakes = act2 ? TAKES2 : TAKES
  const balPop = Math.max(...allTakes.map((t) => span(f, t.at, t.at + 4) * (1 - span(f, t.at + 4, t.at + 14))), 0)
  const lastTake = allTakes.filter((t) => f >= t.at && f < t.at + 26).pop()

  // ---------- act-2 pile on the table (grows with the balance)
  const pile = act2 ? Math.max(0, Math.min(22, Math.round(bal / 750))) : 0

  // ---------- captions
  const capK = f >= T.cap && f < T.capOut + 8 ? (1 - span(f, T.capOut, T.capOut + 8)) * easeOut(span(f, T.cap, T.cap + 8)) : 0
  const street = scr([0, 0.02, ZF])
  const top = -RH + 0.02

  // ---------- world helpers
  const wallRect = (x0: number, y0: number, x1: number, y1: number, z = ZB - 0.01) => { const a = scr([x0, y0, z]), b = scr([x1, y1, z]); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] } }
  const win = wallRect(0.55, -2.75, 1.55, -1.35)
  const cal = wallRect(-0.62, -3.3, 0.38, -2.0)
  const dr = wallRect(-1.58, -2.3, -0.82, 0)
  const doorOpenK = easeInOut(span(f, T.doorOpen, T.doorOpen + 6)) * (1 - easeInOut(span(f, T.llOutE - 2, T.doorShut + 4)))
  const knockJ = f >= T.knock && f < T.doorOpen ? Math.sin(f * 2.4) * 4 : 0

  // ---------- which act-2 step we're on (header + street caption)
  const step = !act2 ? 0 : f < T2.prod ? 1 : f < T2.pass ? 2 : f < T2.free ? 3 : 4
  const stepStart = [0, A2, T2.prod, T2.pass, T2.free][step]
  const STEP_TXT = ['', 'BUILD SKILLS', 'DIGITAL PRODUCTS', 'PASSIVE INCOME', 'FREE']
  const STEP_COL = ['', '#5EC8FF', '#FFA23A', '#57D27A', P.gold]

  // ---------- the ring: act 1 round the slumped you · act 2 closes round you again and shatters
  const ringC = { x: standAt.x - 10, y: standAt.y - 250 * standAt.scale / CS }
  const ring1 = f >= T.ring && f < T.ringOut + 8
  const ring2 = f >= T2.free && f < T2.shatter + 26
  const ringK = ring1 ? easeOut(span(f, T.ring, T.ring + 9)) * (1 - easeInOut(span(f, T.ringOut, T.ringOut + 8))) : ring2 ? lerp(1.5, 1, easeOut(span(f, T2.free, T2.free + 12))) * easeOut(span(f, T2.free, T2.free + 6)) : 0
  const ringSpin = f * 0.11
  const ringBurst = ring2 ? span(f, T2.shatter, T2.shatter + 24) : 0
  const ringCrack = ring2 ? span(f, T2.crack, T2.shatter) : 0

  return (
    <g>
      <rect width={1080} height={1920} fill={P.bg} />

      {/* ================= the room */}
      <Poly c={CAM} v={[[-XW, top, ZB], [XW, top, ZB], [XW, 0, ZB], [-XW, 0, ZB]]} fill={P.wall} />
      {/* # wallpaper stripes */}
      {Array.from({ length: 13 }, (_, k) => { const x = -XW + 0.15 + k * 0.28; return <Poly key={k} c={CAM} v={[[x, top, ZB], [x + 0.1, top, ZB], [x + 0.1, -0.9, ZB], [x, -0.9, ZB]]} fill={P.wallP} stroke={false} o={0.28} /> })}
      <Poly c={CAM} v={[[-XW, -0.9, ZB], [XW, -0.9, ZB], [XW, 0, ZB], [-XW, 0, ZB]]} fill={P.wallS} stroke={false} />
      <Line c={CAM} a={[-XW, -0.9, ZB]} b={[XW, -0.9, ZB]} w={4} />
      <Poly c={CAM} v={[[-XW, top, ZF], [-XW, top, ZB], [-XW, 0, ZB], [-XW, 0, ZF]]} fill={P.wallS} />
      <Poly c={CAM} v={[[XW, top, ZF], [XW, top, ZB], [XW, 0, ZB], [XW, 0, ZF]]} fill={P.wallS} />
      <Poly c={CAM} v={[[-XW, 0, ZF], [XW, 0, ZF], [XW, 0, ZB], [-XW, 0, ZB]]} fill={P.floor} />
      {Array.from({ length: 8 }, (_, k) => <Line key={k} c={CAM} a={[-XW, 0, ZF + k * 0.3]} b={[XW, 0, ZF + k * 0.3]} w={2.5} col={P.floorS} />)}
      {/* # rug under the table */}
      <Poly c={CAM} v={[[-1.15, 0, -0.35], [1.05, 0, -0.35], [1.05, 0, 0.95], [-1.15, 0, 0.95]]} fill={P.rug} />
      <Poly c={CAM} v={[[-1.0, 0, -0.22], [0.9, 0, -0.22], [0.9, 0, 0.82], [-1.0, 0, 0.82]]} fill="none" stroke={P.rugS} />

      {/* # the window: one sun/moon cycle per day */}
      {(() => {
        const sky = `rgb(${Math.round(lerp(40, 150, light))},${Math.round(lerp(44, 214, light))},${Math.round(lerp(96, 245, light))})`
        const a = (clk % 1) * Math.PI * 2, bx = win.x + win.w / 2 - Math.sin(a) * win.w * 0.32, by = win.y + win.h * 0.62 + Math.cos(a) * win.h * 0.42
        return <g>
          <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={sky} stroke={INK} strokeWidth={LW} />
          <clipPath id="pdf-win"><rect x={win.x} y={win.y} width={win.w} height={win.h} /></clipPath>
          <g clipPath="url(#pdf-win)">
            <circle cx={bx} cy={by} r={26} fill={sun > 0 ? '#FFE07A' : '#EEF2FF'} stroke={INK} strokeWidth={3} />
            {[0.12, 0.34, 0.58, 0.82].map((u, k) => { const bh = win.h * (0.28 + rnd(k + 2) * 0.3); return <g key={k}>
              <rect x={win.x + win.w * u - win.w * 0.1} y={win.y + win.h - bh} width={win.w * 0.2} height={bh} fill={light > 0.5 ? '#9AA8C0' : '#2A3050'} />
              {light < 0.5 && [0, 1, 2].map((j) => <rect key={j} x={win.x + win.w * u - win.w * 0.05} y={win.y + win.h - bh + 12 + j * 26} width={10} height={12} fill="#FFD86A" opacity={rnd(k * 9 + j) > 0.4 ? 0.9 : 0} />)}
            </g> })}
          </g>
          <line x1={win.x + win.w / 2} y1={win.y} x2={win.x + win.w / 2} y2={win.y + win.h} stroke={INK} strokeWidth={5} />
          <line x1={win.x} y1={win.y + win.h / 2} x2={win.x + win.w} y2={win.y + win.h / 2} stroke={INK} strokeWidth={5} />
          <rect x={win.x - 12} y={win.y + win.h} width={win.w + 24} height={16} rx={4} fill={P.woodT} stroke={INK} strokeWidth={4} />
        </g>
      })()}

      {/* # the wall calendar (the clock of the story): DAY 1-3 · MONTH 1-12 while you build · DAY 3 again */}
      {(() => {
        const page = (n: number, month = false) => {
          const good = act2 && !month
          return <g>
            <rect x={cal.x} y={cal.y + 40} width={cal.w} height={cal.h - 40} rx={8} fill={P.white} stroke={INK} strokeWidth={LW} />
            <text x={cal.x + cal.w / 2} y={cal.y + 92} textAnchor="middle" fill="#8A7A8A" style={{ font: '900 30px "Inter"', letterSpacing: 4 }}>{month ? 'MONTH' : 'DAY'}</text>
            <text x={cal.x + cal.w / 2} y={cal.y + cal.h - (n === 1 && !month ? 78 : 40)} textAnchor="middle" fill={month ? '#2E6FD0' : good ? '#1E9A4A' : n === 1 ? '#1E9A4A' : n <= 3 ? INK : '#C23A30'} style={{ font: `900 ${n >= 10 ? 120 : 136}px "Inter"` }}>{n}</text>
            {n === 1 && !month && <g>
              <rect x={cal.x + 18} y={cal.y + cal.h - 66} width={cal.w - 36} height={46} rx={8} fill={P.green} stroke={INK} strokeWidth={3.5} />
              <text x={cal.x + cal.w / 2} y={cal.y + cal.h - 32} textAnchor="middle" fill={INK} style={{ font: '900 30px "Inter"', letterSpacing: 2 }}>PAYDAY</text>
            </g>}
          </g>
        }
        const prev = lastFlip === T.day2 ? 1 : lastFlip === T.day3 ? 2 : 12
        const prevMonth = lastFlip === T2.day3
        return <g>
          {page(day, isMonth(f))}
          {!riff && flipU > 0 && flipU < 1 && <g transform={`translate(0 ${cal.y + 40}) scale(1 ${1 - easeInOut(flipU)}) translate(0 ${-(cal.y + 40)})`} opacity={1 - flipU * 0.3}>{page(prev, prevMonth)}</g>}
          {riff && <g transform={`translate(0 ${cal.y + 40}) scale(1 ${0.5 + 0.5 * Math.abs(Math.cos(f * 0.5))}) translate(0 ${-(cal.y + 40)})`} opacity={0.5}>
            <rect x={cal.x} y={cal.y + 40} width={cal.w} height={cal.h - 40} rx={8} fill={P.white} stroke={INK} strokeWidth={3} />
          </g>}
          {/* # binder rings */}
          <rect x={cal.x - 6} y={cal.y + 18} width={cal.w + 12} height={36} rx={8} fill="#D9473A" stroke={INK} strokeWidth={4} />
          {[0.25, 0.75].map((u, k) => <circle key={k} cx={cal.x + cal.w * u} cy={cal.y + 22} r={9} fill={P.white} stroke={INK} strokeWidth={3} />)}
        </g>
      })()}

      {/* # a framed picture + a lamp to dress the flat */}
      {(() => { const r = wallRect(-1.72, -3.0, -1.0, -2.55); return <g><rect x={r.x} y={r.y} width={r.w} height={r.h} fill={P.frame} stroke={INK} strokeWidth={4} /><rect x={r.x + 12} y={r.y + 12} width={r.w - 24} height={r.h - 24} fill="#9ED0B8" /><path d={`M${r.x + 12} ${r.y + r.h - 12} L${r.x + r.w * 0.4} ${r.y + r.h * 0.45} L${r.x + r.w * 0.6} ${r.y + r.h * 0.7} L${r.x + r.w - 12} ${r.y + r.h * 0.35} L${r.x + r.w - 12} ${r.y + r.h - 12} Z`} fill="#5A9A7A" /></g> })()}
      {(() => { const q = scr([1.55, 0, 0.9]), h = scr([1.55, -1.75, 0.9]); return <g>
        <line x1={q[0]} y1={q[1]} x2={h[0]} y2={h[1]} stroke={INK} strokeWidth={7} />
        <ellipse cx={q[0]} cy={q[1]} rx={34} ry={10} fill={P.woodS} stroke={INK} strokeWidth={3.5} />
        <path d={`M${h[0] - 48} ${h[1] + 40} L${h[0] - 28} ${h[1] - 26} L${h[0] + 28} ${h[1] - 26} L${h[0] + 48} ${h[1] + 40} Z`} fill="#FFD27A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g> })()}

      {/* # the front door (shakes on the knock, swings open for the landlord) */}
      <rect x={dr.x - 10} y={dr.y - 10} width={dr.w + 20} height={dr.h + 10} fill="#3A2418" stroke={INK} strokeWidth={4} />
      <rect x={dr.x} y={dr.y} width={dr.w} height={dr.h} fill="#1A1220" />
      {llShow && <Cast who="buyer" pose={llPose} at={llAt} f={f} seed={2} flip={llFlip} />}
      {rentStack && llShow && <Stack x={rentStack[0]} y={rentStack[1]} n={6} s={0.9} seed={3} />}
      {(() => { const w = dr.w * (1 - 0.85 * doorOpenK); return <g transform={`translate(${knockJ} 0)`}>
        <rect x={dr.x} y={dr.y} width={w} height={dr.h} fill={P.door} stroke={INK} strokeWidth={LW} />
        {w > 40 && <><rect x={dr.x + w * 0.15} y={dr.y + 30} width={w * 0.7} height={dr.h * 0.35} rx={6} fill="none" stroke={P.doorS} strokeWidth={4} />
          <rect x={dr.x + w * 0.15} y={dr.y + dr.h * 0.5} width={w * 0.7} height={dr.h * 0.42} rx={6} fill="none" stroke={P.doorS} strokeWidth={4} />
          <circle cx={dr.x + w - 22} cy={dr.y + dr.h * 0.5} r={9} fill={P.gold} stroke={INK} strokeWidth={3} /></>}
      </g> })()}
      {f >= T.knock && f < T.doorOpen + 6 && (() => <g transform={`translate(${dr.x + dr.w + 60} ${dr.y + 120}) rotate(-8)`}><text textAnchor="middle" fill={INK} style={{ font: '900 42px "Inter"' }}>KNOCK</text></g>)()}
      {/* # the RENT tag over the landlord */}
      {f >= T.rent - 2 && f < T.llOutE && <Tag x={llAt.x} y={llAt.y - 560} text="RENT" col={TAKES[0].sleeve[0]} k={easeOut(span(f, T.rent - 2, T.rent + 6))} />}

      {/* ================= act 2: you sit behind the table (chair, then you, then the table hides your legs) */}
      {act2 && !isFree && (() => { const b = scr([0.06 - 0.3, -1.45, 1.12]), c = scr([0.06 + 0.3, -0.5, 1.12]); return <rect x={b[0]} y={b[1]} width={c[0] - b[0]} height={c[1] - b[1]} rx={18} fill="#4A3A6A" stroke={INK} strokeWidth={LW} /> })()}
      {act2 && !isFree && <Cast who="hero" pose={heroPose} at={heroAt} f={f} seed={1} shadow={false} />}

      {/* ================= the table + the money */}
      <Box c={CAM} b={[-0.62, TABLE_Y, 0.0, 0.52, TABLE_Y + 0.08, 0.62]} t={{ top: P.woodT, front: P.wood, side: P.woodS }} />
      {[[-0.56, 0.06], [0.46, 0.06], [-0.56, 0.56], [0.46, 0.56]].map(([x, z], k) => <Box key={k} c={CAM} b={[x - 0.03, TABLE_Y + 0.08, z - 0.03, x + 0.03, 0, z + 0.03]} t={{ top: P.woodT, front: P.wood, side: P.woodS }} />)}
      {!act2 && (() => { const q = scr([0.36, TABLE_Y, 0.42]); return <g><rect x={q[0] - 18} y={q[1] - 44} width={36} height={44} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} /><path d={`M${q[0] + 18} ${q[1] - 34} q16 4 0 20`} fill="none" stroke={INK} strokeWidth={3.5} /></g> })()}
      {!act2 && <Stack x={tgt[0]} y={tgt[1] - 6} n={onTable} s={1.25} />}
      {flyIn}

      {/* # act 2 table: laptop, books (one per skill), coffee cups (late nights), the growing pile */}
      {act2 && (() => {
        const lq = scr([0.06, TABLE_Y, 0.36])
        const books = T2.sk.filter((a) => f >= a + T2.skDur).length + (f >= A2 ? 1 : 0)
        const cups = f < T2.pass ? Math.min(5, Math.floor(span(f, A2, T2.prod + 30) * 6)) : 2
        const bq = scr([0.4, TABLE_Y, 0.2]), cq = scr([-0.42, TABLE_Y, 0.1])
        return <g>
          {!isFree && <Laptop x={lq[0]} y={lq[1]} f={f} glow={step === 1 ? '#7AC8FF' : '#9AF0B0'} />}
          {isFree && <Laptop x={lq[0]} y={lq[1]} f={f} glow="#FFE27A" />}
          {Array.from({ length: books }, (_, k) => <Book key={k} x={bq[0] + (rnd(k * 2.7) - 0.5) * 14} y={bq[1] - k * 20} col={['#5EC8FF', '#FFA23A', '#C78BFF', '#FF5A4E'][k % 4]} r={(rnd(k) - 0.5) * 6} />)}
          {f < T2.pass && Array.from({ length: cups }, (_, k) => <Cup key={k} x={cq[0] - 40 + (k % 3) * 36} y={cq[1] - Math.floor(k / 3) * 34} />)}
          {pile > 0 && <Stack x={tgt2[0]} y={tgt2[1] - 6} n={Math.min(pile, 11)} s={1.15} seed={7} />}
          {pile > 11 && <Stack x={tgt2[0] + 64} y={tgt2[1] + 4} n={pile - 11} s={1.15} seed={11} />}
        </g>
      })()}

      {/* # you (act 1 + free: standing in front, right of the table) */}
      {(!act2 || isFree) && <Cast who="hero" pose={heroPose} at={heroAt} f={f} seed={1} flip={heroFlip} />}
      {env && <Envelope x={env.x} y={env.y} r={env.r} open={env.open} s={f < T.pickUp - 3 ? 0.85 : 1} />}
      {f >= T.moth && f < T.moth + 50 && (() => { const u = span(f, T.moth, T.moth + 50); const p0 = { x: heroAt.x - 10, y: heroAt.y - 250 }; return <Moth x={p0.x - u * 140 + Math.sin(u * 14) * 30} y={p0.y - u * 380} f={f} s={1.1} /> })()}

      {/* # the paycheck ring round you */}
      {(ring1 || ring2) && ringK > 0.01 && <Ring cx={ringC.x} cy={ringC.y} rx={250} ry={300} spin={ringSpin} k={ringK} burst={ringBurst} crack={ringCrack} />}
      {/* # the lightbulb */}
      {f >= T.idea && f < A2 && <Bulb x={standAt.x - 40} y={standAt.y - 620} f={f} k={easeOut(span(f, T.idea, T.idea + 7)) * (1 + 0.06 * Math.sin(f * 0.8))} />}

      {/* ================= act 1 takers' hands (over everything in the room) */}
      {TAKES.slice(1).map((t, i) => {
        const h = handState(f, t)
        if (!h) return null
        const tag: [number, number] = [h.x + h.d[0] * 290, h.y + h.d[1] * 290]
        return <g key={i}>
          <Grab x={h.x} y={h.y} rot={h.rot} grip={h.grip} sleeve={t.sleeve} />
          {h.grip && <Stack x={h.x + h.d[0] * -10} y={h.y - 10} n={t.n} s={0.9} seed={i * 5} />}
          <Tag x={tag[0]} y={tag[1]} text={t.label} col={t.sleeve[0]} />
        </g>
      })}

      {/* ================= act 2: products — sale tags pop off the laptop */}
      {step === 2 && SALES.map((s, i) => <MoneyTag key={i} f={f} a={s.at} x={scr([0.06, TABLE_Y, 0.36])[0] + (i % 2 ? 215 : -215)} y={scr([0.06, TABLE_Y, 0.36])[1] - 170 - (i % 3) * 44} text={`+$${s.amt}`} good life={26} fs={42} />)}

      {/* ================= act 2: passive income — 5 streams pour notes onto the pile */}
      {f >= STREAM_A - 6 && f < STREAM_B + STREAM_FLY && <g>
        {STREAMS.map((s, i) => {
          const notes: React.ReactNode[] = []
          for (let born = STREAM_A + i * 2; born < STREAM_B; born += STREAM_GAP) {
            const age = f - born
            if (age < 0 || age >= STREAM_FLY) continue
            const u = age / STREAM_FLY
            notes.push(<Note key={born} x={lerp(s.src[0], tgt2[0], u)} y={lerp(s.src[1], tgt2[1] - 40, u) - Math.sin(Math.PI * u) * 140} r={u * 300 + i * 40} s={0.95} />)
          }
          const tk = easeOut(span(f, STREAM_A - 6 + i * 4, STREAM_A + 2 + i * 4)) * (1 - span(f, T2.free, T2.free + 8))
          return <g key={s.label}>
            {notes}
            {tk > 0.01 && <Tag x={s.tag[0]} y={s.tag[1]} text={s.label} col={s.col} k={tk * 0.92} />}
          </g>
        })}
      </g>}

      {/* ================= act 2: DAY 3 again — rent + bills hands take their share, you stay green */}
      {TAKES2.map((t, i) => {
        const h = handState(f, t, STACK2)
        if (!h) return null
        const tag: [number, number] = [h.x + h.d[0] * 290, h.y + h.d[1] * 290]
        return <g key={`t2${i}`}>
          <Grab x={h.x} y={h.y} rot={h.rot} grip={h.grip} sleeve={t.sleeve} />
          {h.grip && <Stack x={h.x + h.d[0] * -10} y={h.y - 10} n={t.n} s={0.9} seed={i * 5 + 1} />}
          <Tag x={tag[0]} y={tag[1]} text={t.label} col={t.sleeve[0]} />
        </g>
      })}

      {/* ================= free: notes burst out when the ring shatters */}
      {f >= T2.shatter && f < T2.shatter + 40 && Array.from({ length: 18 }, (_, k) => {
        const u = span(f, T2.shatter, T2.shatter + 40), a = (k / 18) * Math.PI * 2 + rnd(k) * 0.3, r = easeOut(u) * (300 + rnd(k * 3) * 260)
        return <g key={k} opacity={1 - span(u, 0.7, 1)}><Note x={ringC.x + Math.cos(a) * r} y={ringC.y + Math.sin(a) * r + u * u * 260} r={u * 500 + k * 20} s={0.9} /></g>
      })}

      {/* # night: the flat dims, the laptop + lamp glow */}
      {act2 && f < T2.pass && (() => { const a = scr([-XW, top, ZB]), b = scr([XW, 0.02, ZF]); return <rect x={a[0] - 200} y={a[1]} width={b[0] - a[0] + 400} height={b[1] - a[1]} fill="#0A0818" opacity={(1 - light) * 0.34} /> })()}

      {/* ================= building frame + street */}
      {(() => { const a = scr([-XW, top - 0.25, ZF]), b = scr([XW, top, ZF]); return <rect x={a[0] - 30} y={a[1]} width={b[0] - a[0] + 60} height={b[1] - a[1]} fill="#5A4A6A" stroke={INK} strokeWidth={LW} /> })()}
      {(() => { const a = scr([-XW, top, ZF]), b = scr([XW, 0.02, ZF]); return <g>
        <rect x={0} y={a[1] - 20} width={a[0]} height={b[1] - a[1] + 20} fill="#5A4A6A" stroke={INK} strokeWidth={LW} />
        <rect x={b[0]} y={a[1] - 20} width={1080 - b[0]} height={b[1] - a[1] + 20} fill="#5A4A6A" stroke={INK} strokeWidth={LW} />
      </g> })()}
      <rect x={0} y={street[1]} width={1080} height={1920 - street[1]} fill="#241C2E" /><rect x={0} y={street[1]} width={1080} height={14} fill="#46395A" />

      {/* ================= bubbles */}
      <Bubble f={f} a={T.yes} b={T.yesOut} x={standAt.x - 60} y={standAt.y - 560} text="YES!" fs={56} />
      <Bubble f={f} a={T.zero + 4} b={T.pockets + 20} x={standAt.x - 80} y={standAt.y - 560} text="?!" fs={60} jig={2} />
      <Bubble f={f} a={T2.freeB} b={T2.end - 4} x={standAt.x - 90} y={standAt.y - 600} text="FREE!" fs={64} jig={1} />

      {/* ================= the bank balance (top) */}
      {(() => {
        const k = 1 + 0.08 * balPop + (act2 && f >= T2.sale0 && f < T2.free ? 0.03 * Math.abs(Math.sin(f * 0.5)) : 0)
        return <g transform={`translate(540 290) scale(${k})`}>
          <rect x={-300} y={-120} width={600} height={240} rx={34} fill="#14101C" stroke={INK} strokeWidth={6} />
          <rect x={-284} y={-104} width={568} height={208} rx={24} fill="#1F1A2C" stroke={balCol} strokeWidth={4} />
          <text x={0} y={-50} textAnchor="middle" fill="#B8AEC8" style={{ font: '800 32px "Inter"', letterSpacing: 6 }}>BANK BALANCE</text>
          <text x={0} y={62} textAnchor="middle" fill={balCol} style={{ font: '900 116px "Inter"' }}>{money(bal)}</text>
        </g>
      })()}
      {lastTake && (() => { const u = span(f, lastTake.at, lastTake.at + 26); return <g transform={`translate(850 ${330 - u * 50})`} opacity={1 - span(u, 0.6, 1)}>
        <text textAnchor="start" fill={P.red} stroke={INK} strokeWidth={7} paintOrder="stroke" style={{ font: '900 50px "Inter"' }}>−${lastTake.amt.toLocaleString('en-US')}</text>
      </g> })()}

      {/* ================= act 1 caption in the street band */}
      {capK > 0.01 && <g transform={`translate(540 ${street[1] + 130}) scale(${0.9 + 0.1 * capK})`} opacity={capK}>
        <rect x={-320} y={-74} width={640} height={148} rx={24} fill="#1A1424" stroke={P.gold} strokeWidth={4} />
        <text x={0} y={-14} textAnchor="middle" fill={P.white} style={{ font: '800 50px "Inter"' }}>Paid on day 1.</text>
        <text x={0} y={48} textAnchor="middle" fill={P.red} opacity={span(f, T.cap + 14, T.cap + 22)} style={{ font: '800 50px "Inter"' }}>Broke by day 3.</text>
      </g>}

      {/* ================= act 2 street band: the step + the laptop's screen */}
      {act2 && step > 0 && (() => {
        const k = easeOut(span(f, stepStart, stepStart + 9))
        const y0 = street[1]
        return <g>
          {/* # step chip */}
          <g transform={`translate(540 ${y0 + 60}) scale(${0.8 + 0.2 * k})`} opacity={k}>
            {step < 4 && <circle cx={-250} cy={0} r={36} fill={STEP_COL[step]} stroke={INK} strokeWidth={4} />}
            {step < 4 && <text x={-250} y={15} textAnchor="middle" fill={INK} style={{ font: '900 42px "Inter"' }}>{step}</text>}
            <text x={step < 4 ? -196 : 0} y={18} textAnchor={step < 4 ? 'start' : 'middle'} fill={STEP_COL[step]} style={{ font: '900 54px "Inter"', letterSpacing: 2 }}>{STEP_TXT[step]}</text>
          </g>
          {/* # the laptop screen, blown up: skills filling · the store */}
          {(step === 1 || step === 2) && <g transform={`translate(540 ${y0 + 215}) scale(0.92)`} opacity={k}>
            <rect x={-440} y={-120} width={880} height={250} rx={22} fill="#EEF2F8" stroke={INK} strokeWidth={LW} />
            <rect x={-440} y={-120} width={880} height={40} rx={22} fill="#C2CAD6" stroke={INK} strokeWidth={4} />
            <rect x={-436} y={-96} width={872} height={18} fill="#C2CAD6" />
            {['#FF6B5E', '#FFC23D', '#4CD07A'].map((c, i) => <circle key={c} cx={-410 + i * 30} cy={-100} r={9} fill={c} stroke={INK} strokeWidth={2.5} />)}
            {step === 1 && ['CODING', 'DESIGN', 'MARKETING'].map((s, i) => {
              const u = easeInOut(span(f, T2.sk[i], T2.sk[i] + T2.skDur)), done = u >= 1
              const col = ['#5EC8FF', '#FFA23A', '#C78BFF'][i], y = -38 + i * 62
              return <g key={s}>
                <text x={-400} y={y + 14} fill={INK} style={{ font: '900 38px "Inter"' }}>{s}</text>
                <rect x={-120} y={y - 16} width={460} height={36} rx={18} fill="#D6DCE6" stroke={INK} strokeWidth={3.5} />
                {u > 0.02 && <rect x={-120} y={y - 16} width={460 * u} height={36} rx={18} fill={col} stroke={INK} strokeWidth={3.5} />}
                {done && <g transform={`translate(385 ${y + 2}) scale(${easeOut(span(f, T2.sk[i] + T2.skDur, T2.sk[i] + T2.skDur + 6))})`}>
                  <circle r={24} fill={P.green} stroke={INK} strokeWidth={3.5} />
                  <path d="M-11 0 L-3 9 L12 -9" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                </g>}
              </g>
            })}
            {step === 2 && [['E-BOOK', '$19', '#FFA23A'], ['COURSE', '$49', '#C78BFF'], ['TEMPLATES', '$9', '#5EC8FF']].map(([n, p, c], i) => {
              const kk = easeOut(span(f, T2.cards[i], T2.cards[i] + 8)), x = -280 + i * 280
              const sold = SALES.filter((s, j) => f >= s.at && j % 3 === i).length
              return <g key={n} transform={`translate(${x} 22) scale(${kk})`}>
                <rect x={-128} y={-82} width={256} height={176} rx={16} fill={P.white} stroke={INK} strokeWidth={4} />
                {/* # product icon: book / play button / grid */}
                <rect x={-110} y={-66} width={84} height={100} rx={8} fill={c} stroke={INK} strokeWidth={3.5} />
                {i === 0 && <><line x1={-96} y1={-40} x2={-40} y2={-40} stroke={INK} strokeWidth={4} /><line x1={-96} y1={-22} x2={-50} y2={-22} stroke={INK} strokeWidth={4} /></>}
                {i === 1 && <path d="M-80 -38 L-80 6 L-46 -16 Z" fill={P.white} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
                {i === 2 && [0, 1].map((a) => [0, 1].map((b) => <rect key={`${a}${b}`} x={-100 + a * 34} y={-56 + b * 40} width={28} height={32} rx={4} fill={P.white} stroke={INK} strokeWidth={3} />))}
                <text x={46} y={-28} textAnchor="middle" fill={INK} style={{ font: `900 ${n.length > 6 ? 22 : 28}px "Inter"` }}>{n}</text>
                <text x={46} y={22} textAnchor="middle" fill="#1E9A4A" style={{ font: '900 46px "Inter"' }}>{p}</text>
                <text x={0} y={76} textAnchor="middle" fill="#6A6A7A" style={{ font: '800 26px "Inter"' }}>{sold > 0 ? `${sold * [37, 23, 51][i]} sold` : 'NEW'}</text>
              </g>
            })}
          </g>}
          {/* # passive income: the money comes in while you rest */}
          {step === 3 && <g transform={`translate(540 ${y0 + 155})`} opacity={k}>
            <text x={0} y={0} textAnchor="middle" fill={P.white} style={{ font: '800 48px "Inter"' }}>Money comes in</text>
            <text x={0} y={64} textAnchor="middle" fill={P.white} style={{ font: '800 48px "Inter"' }}>even when you rest.</text>
          </g>}
        </g>
      })()}

      {/* ================= header */}
      <rect x={0} y={0} width={1080} height={150} fill="#1A1424" />
      <rect x={0} y={146} width={1080} height={8} fill={P.gold} />
      {!act2 ? <>
        <text x={540} y={84} textAnchor="middle" fill={P.white} style={{ font: '900 62px "Inter"', letterSpacing: 1 }}>PAYDAY TO BROKE</text>
        <text x={540} y={126} textAnchor="middle" fill={P.gold} style={{ font: '700 30px "Inter"' }}>in 3 days</text>
      </> : <>
        <text x={540} y={84} textAnchor="middle" fill={P.white} style={{ font: '900 62px "Inter"', letterSpacing: 1 }}>HOW TO BREAK FREE</text>
        <text x={540} y={126} textAnchor="middle" fill={P.gold} style={{ font: '700 30px "Inter"' }}>from paycheck to paycheck</text>
      </>}
      <rect width={1080} height={1920} fill="url(#pdf-vig)" />
    </g>
  )
}

// ============================================================ the end card (over the dimmed last frame)
const EndCard: React.FC<{ f: number }> = ({ f }) => {
  const dim = easeInOut(span(f, T2.end, T2.end + 12))
  const k1 = easeOut(span(f, T2.l1, T2.l1 + 10)), k2 = easeOut(span(f, T2.l2, T2.l2 + 10))
  const pop = (k: number) => 0.85 + 0.15 * k - 0.06 * Math.sin(Math.PI * k)
  return <g>
    <rect width={1080} height={1920} fill="#0E0A16" opacity={0.86 * dim} />
    <g transform={`translate(540 760) scale(${pop(k1)})`} opacity={k1}>
      <text x={0} y={0} textAnchor="middle" fill={P.white} style={{ font: '900 92px "Inter"' }}>Build multiple</text>
      <text x={0} y={108} textAnchor="middle" fill={P.gold} style={{ font: '900 92px "Inter"' }}>income streams.</text>
    </g>
    <rect x={390} y={940} width={300 * k2} height={8} rx={4} fill={P.gold} opacity={k2} />
    <g transform={`translate(540 1080) scale(${pop(k2)})`} opacity={k2}>
      <text x={0} y={0} textAnchor="middle" fill={P.white} style={{ font: '800 60px "Inter"' }}>Break free from your</text>
      <text x={0} y={80} textAnchor="middle" fill={P.white} style={{ font: '800 60px "Inter"' }}>paycheck to paycheck <tspan fill={P.green} fontWeight={900}>cycle.</tspan></text>
    </g>
    {/* # the standing CTA line (owner rule: every video ends with it) */}
    <text x={540} y={1440} textAnchor="middle" fill="#B8AEC8" opacity={easeOut(span(f, T2.l2 + 36, T2.l2 + 48))} style={{ font: '700 40px "Inter"' }}>Follow for more valuable insights.</text>
  </g>
}

export const PaydayFree: React.FC = () => {
  const f = useCurrentFrame()
  // # fade through dark into act 2 · soft white flashes on each step change
  const dark = f >= T.dark && f < T.darkE ? 1 - Math.abs(f - A2) / (A2 - T.dark) : 0
  const flash = [T2.prod, T2.pass, T2.free].reduce((m, a) => Math.max(m, f >= a - 3 && f < a + 8 ? 1 - Math.abs(f - a) / (f < a ? 3 : 8) : 0), 0)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs><radialGradient id="pdf-vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#140C18" stopOpacity={0.45} /></radialGradient></defs>
      <PaydayFreeScene f={f} />
      {dark > 0 && <rect width={1080} height={1920} fill="#0E0A14" opacity={easeInOut(dark)} />}
      {flash > 0 && <rect width={1080} height={1920} fill="#FFFFFF" opacity={0.35 * flash} />}
      {f >= T2.end && <EndCard f={f} />}
    </svg>
  )
}
