// ============================================================
// LOOP SHORT — "PAYDAY TO BROKE IN 3 DAYS" (2026-12-02)
// Owner picked it from the "stir emotions, relatable" list. No voice, ~14 s,
// understood just by looking.
// The picture: your little flat in cut-away. Day 1 the salary envelope slides
// under the door → 12 notes on the table, the bank balance jumps to $2,400.
// Then everyone comes for it: the landlord walks in (RENT), then hands reach
// in from every side (BILLS, FOOD, CARD, SUBS). Balance hits $0 by DAY 3.
// Empty pockets, a moth flies out, the calendar riffles all the way to day 30
// … PAYDAY again → loop.
// Cast: hero = you · buyer (grey suit) = the landlord. Takers are big hands.
// Set drawn fresh with the toon 3D projection engine (art/diorama/pizzafilm/toon.tsx).
// Still: npx remotion still art/index.tsx PaydayLoop out.png --frame=120
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp, rnd } from '../kit'
import { pj, Poly, Line, Box, INK, LW, type Cam, type V } from '../pizzafilm/toon'
import { Cast, act, handOf, walking, POSE_X, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'

export const PD_FPS = 30
export const PD_FRAMES = 420                        // # 14 s loop
const sec = (s: number) => Math.round(s * PD_FPS)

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
  riffA: sec(9.3), riffB: sec(12.0),                // # the calendar riffles day 4 … 30
  payAgain: sec(12.3),                              // # PAYDAY again
  cap: sec(9.5), capOut: sec(13.2),
  fade: sec(13.4),
}
const HAND_IN = 9, HAND_OUT = 11                    // # frames a taker's hand takes to reach in / pull out

// ------------------------------------------------------------ camera + world (metres; x right, y down, z into screen)
const CAM: Cam = { x: 0, y: -1.8, z: -12.0, yaw: 0, pitch: 0, f: 3550, cx: 540, cy: 1040 }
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
const balance = (f: number) => 2400 * easeInOut(span(f, T.burst, T.burstE + 4)) - TAKES.reduce((b, t) => b + t.amt * easeOut(span(f, t.at, t.at + 12)), 0)
const money = (v: number) => `$${Math.max(0, Math.round(v / 10) * 10).toLocaleString('en-US')}`

// # the calendar: which day it is (1, 2, 3, riffle 4…30, back to 1)
const dayOf = (f: number) => {
  if (f < T.day2) return 1
  if (f < T.day3) return 2
  if (f < T.riffA) return 3
  if (f < T.riffB) { const u = span(f, T.riffA, T.riffB); return 4 + Math.floor(26.99 * (1 - Math.pow(1 - u, 1.6))) }
  if (f < T.payAgain) return 30
  return 1
}
// # time of day for the window (one sun/moon cycle per day, fast during the riffle)
const dayClock = (f: number) => {
  if (f < T.riffA) return f < T.day2 ? 0.25 + 0.5 * f / T.day2 : f < T.day3 ? 0.25 + 0.5 * span(f, T.day2, T.day3) : 0.25 + 0.6 * span(f, T.day3, T.riffA)
  if (f < T.riffB) { const u = span(f, T.riffA, T.riffB); return 0.85 + 26.99 * (1 - Math.pow(1 - u, 1.6)) }
  return 0.3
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
  [T.slump, { ...POSE_X.belly, expression: 'worried' }],
  [T.riffA + 30, { ...getPose('slump') }],
  [T.payAgain - 4, { ...getPose('lookFar'), expression: 'smiling' }],
  [T.fade - 6, { ...I, expression: 'neutral' }],
]
const LL_KEYS: Key[] = [
  [0, { ...I, expression: 'smug' }],
  [T.rent - 8, { ...getPose('offer'), expression: 'smug' }],
  [T.rent + 6, { ...getPose('hold'), expression: 'smug' }],
]

// ------------------------------------------------------------ a taker hand's state
const handState = (f: number, t: Take) => {
  const a = t.at - HAND_IN, b = t.at + HAND_OUT
  if (f < a || f > b) return null
  const tgt = scr(STACK)
  const len = Math.hypot(t.dir[0], t.dir[1]), d: [number, number] = [t.dir[0] / len, t.dir[1] / len]
  const far = 1000
  const u = f < t.at ? easeOut(span(f, a, t.at)) : 1 - easeInOut(span(f, t.at + 2, b))
  const x = tgt[0] + d[0] * far * (1 - u), y = tgt[1] - 40 + d[1] * far * (1 - u)
  const rot = (Math.atan2(-d[0], d[1]) * 180) / Math.PI
  return { x, y, rot, d, grip: f >= t.at, u }
}

// ============================================================ the scene
export const PaydayScene: React.FC<{ f: number }> = ({ f }) => {
  // ---------- hero (stands right of the table, facing left)
  const heroAt = at(1.08, 0, 0.3)
  const heroPose = act(f, HERO_KEYS), heroHand = handOf(heroPose, heroAt, true)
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
  const tgt = scr(STACK)
  const flyIn: React.ReactNode[] = []
  for (let k = 0; k < 12; k++) {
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
  const lastFlip = [T.day2, T.day3, T.payAgain].filter((a) => f >= a).pop() ?? -99
  const flipU = span(f, lastFlip, lastFlip + 8)
  const riff = f >= T.riffA && f < T.riffB
  const clk = dayClock(f), sun = -Math.cos(2 * Math.PI * clk) // # 1 = noon, −1 = midnight
  const light = 0.5 + 0.5 * sun

  // ---------- balance colour
  const bal = balance(f)
  const balCol = bal > 1500 ? P.green : bal > 500 ? P.orange : P.red
  const balPop = Math.max(...TAKES.map((t) => span(f, t.at, t.at + 4) * (1 - span(f, t.at + 4, t.at + 14))), 0)
  const lastTake = TAKES.filter((t) => f >= t.at && f < t.at + 26).pop()

  // ---------- caption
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
          <clipPath id="pd-win"><rect x={win.x} y={win.y} width={win.w} height={win.h} /></clipPath>
          <g clipPath="url(#pd-win)">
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

      {/* # the wall calendar (the clock of the story) */}
      {(() => {
        const page = (n: number) => <g>
          <rect x={cal.x} y={cal.y + 40} width={cal.w} height={cal.h - 40} rx={8} fill={P.white} stroke={INK} strokeWidth={LW} />
          <text x={cal.x + cal.w / 2} y={cal.y + 92} textAnchor="middle" fill="#8A7A8A" style={{ font: '900 30px "Inter"', letterSpacing: 4 }}>DAY</text>
          <text x={cal.x + cal.w / 2} y={cal.y + cal.h - (n === 1 ? 78 : 40)} textAnchor="middle" fill={n === 1 ? '#1E9A4A' : n <= 3 ? INK : '#C23A30'} style={{ font: `900 ${n >= 10 ? 120 : 136}px "Inter"` }}>{n}</text>
          {n === 1 && <g>
            <rect x={cal.x + 18} y={cal.y + cal.h - 66} width={cal.w - 36} height={46} rx={8} fill={P.green} stroke={INK} strokeWidth={3.5} />
            <text x={cal.x + cal.w / 2} y={cal.y + cal.h - 32} textAnchor="middle" fill={INK} style={{ font: '900 30px "Inter"', letterSpacing: 2 }}>PAYDAY</text>
          </g>}
        </g>
        const prev = lastFlip === T.day2 ? 1 : lastFlip === T.day3 ? 2 : 30
        return <g>
          {page(day)}
          {!riff && flipU > 0 && flipU < 1 && <g transform={`translate(0 ${cal.y + 40}) scale(1 ${1 - easeInOut(flipU)}) translate(0 ${-(cal.y + 40)})`} opacity={1 - flipU * 0.3}>{page(prev)}</g>}
          {riff && <g transform={`translate(0 ${cal.y + 40}) scale(1 ${0.5 + 0.5 * Math.abs(Math.cos(f * 1.3))}) translate(0 ${-(cal.y + 40)})`} opacity={0.6}>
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

      {/* ================= the table + the money */}
      <Box c={CAM} b={[-0.62, TABLE_Y, 0.0, 0.52, TABLE_Y + 0.08, 0.62]} t={{ top: P.woodT, front: P.wood, side: P.woodS }} />
      {[[-0.56, 0.06], [0.46, 0.06], [-0.56, 0.56], [0.46, 0.56]].map(([x, z], k) => <Box key={k} c={CAM} b={[x - 0.03, TABLE_Y + 0.08, z - 0.03, x + 0.03, 0, z + 0.03]} t={{ top: P.woodT, front: P.wood, side: P.woodS }} />)}
      {/* # a mug and a phone on the table */}
      {(() => { const q = scr([0.36, TABLE_Y, 0.42]); return <g><rect x={q[0] - 18} y={q[1] - 44} width={36} height={44} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} /><path d={`M${q[0] + 18} ${q[1] - 34} q16 4 0 20`} fill="none" stroke={INK} strokeWidth={3.5} /></g> })()}
      <Stack x={tgt[0]} y={tgt[1] - 6} n={onTable} s={1.25} />
      {flyIn}

      {/* # you */}
      <Cast who="hero" pose={heroPose} at={heroAt} f={f} seed={1} flip />
      {env && <Envelope x={env.x} y={env.y} r={env.r} open={env.open} s={f < T.pickUp - 3 ? 0.85 : 1} />}
      {f >= T.moth && f < T.moth + 50 && (() => { const u = span(f, T.moth, T.moth + 50); const p0 = { x: heroAt.x - 10, y: heroAt.y - 250 }; return <Moth x={p0.x - u * 140 + Math.sin(u * 14) * 30} y={p0.y - u * 380} f={f} s={1.1} /> })()}

      {/* ================= the takers' hands (over everything in the room) */}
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

      {/* ================= building frame + street */}
      {(() => { const a = scr([-XW, top - 0.25, ZF]), b = scr([XW, top, ZF]); return <rect x={a[0] - 30} y={a[1]} width={b[0] - a[0] + 60} height={b[1] - a[1]} fill="#5A4A6A" stroke={INK} strokeWidth={LW} /> })()}
      {(() => { const a = scr([-XW, top, ZF]), b = scr([XW, 0.02, ZF]); return <g>
        <rect x={0} y={a[1] - 20} width={a[0]} height={b[1] - a[1] + 20} fill="#5A4A6A" stroke={INK} strokeWidth={LW} />
        <rect x={b[0]} y={a[1] - 20} width={1080 - b[0]} height={b[1] - a[1] + 20} fill="#5A4A6A" stroke={INK} strokeWidth={LW} />
      </g> })()}
      <rect x={0} y={street[1]} width={1080} height={1920 - street[1]} fill="#241C2E" /><rect x={0} y={street[1]} width={1080} height={14} fill="#46395A" />

      {/* ================= bubbles */}
      <Bubble f={f} a={T.yes} b={T.yesOut} x={heroAt.x - 60} y={heroAt.y - 560} text="YES!" fs={56} />
      <Bubble f={f} a={T.zero + 4} b={T.pockets + 20} x={heroAt.x - 80} y={heroAt.y - 560} text="?!" fs={60} jig={2} />

      {/* ================= the bank balance (top) */}
      {(() => {
        const k = 1 + 0.08 * balPop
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

      {/* ================= caption in the street band */}
      {capK > 0.01 && <g transform={`translate(540 ${street[1] + 150}) scale(${0.9 + 0.1 * capK})`} opacity={capK}>
        <rect x={-320} y={-74} width={640} height={148} rx={24} fill="#1A1424" stroke={P.gold} strokeWidth={4} />
        <text x={0} y={-14} textAnchor="middle" fill={P.white} style={{ font: '800 50px "Inter"' }}>Paid on day 1.</text>
        <text x={0} y={48} textAnchor="middle" fill={P.red} opacity={span(f, T.cap + 14, T.cap + 22)} style={{ font: '800 50px "Inter"' }}>Broke by day 3.</text>
      </g>}

      {/* ================= header */}
      <rect x={0} y={0} width={1080} height={150} fill="#1A1424" />
      <rect x={0} y={146} width={1080} height={8} fill={P.gold} />
      <text x={540} y={84} textAnchor="middle" fill={P.white} style={{ font: '900 62px "Inter"', letterSpacing: 1 }}>PAYDAY TO BROKE</text>
      <text x={540} y={126} textAnchor="middle" fill={P.gold} style={{ font: '700 30px "Inter"' }}>in 3 days</text>
      <rect width={1080} height={1920} fill="url(#pd-vig)" />
    </g>
  )
}

export const PaydayLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, PD_FRAMES - 1)           // # the last frames blend into frame 0 so the loop is seamless
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs><radialGradient id="pd-vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#140C18" stopOpacity={0.45} /></radialGradient></defs>
      <PaydayScene f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><PaydayScene f={0} /></g>}
    </svg>
  )
}
