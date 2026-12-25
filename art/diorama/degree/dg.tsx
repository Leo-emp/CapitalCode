// ============================================================
// LOOP SHORT — "SAME AGE. DEGREE vs SKILLS." (2026-12-06)
// Owner sent a reference loop (2 floors, 6 years: DEGREE — student loan −$20K a
// year, graduates, rejected "NEED 3 YEARS EXPERIENCE"; SKILLS — coding, design,
// video editing… clients pay, opens a studio, CEO, HIRING; the graduate comes
// down to ask for a job) and asked to recreate it in our style with our own
// characters. No music, soft sound effects only, a takeaway line at the end.
//   DEGREE (buyer): reads, books pile up, LOAN −$20,000 a year → −$80,000;
//                   tosses his cap, then rejection letters pile up round him.
//   SKILLS (hero):  at a laptop; skill chips stack up (CODING → INVEST), clients
//                   pay (+$500 … +$15K), counter → +$220,000; YOUR STUDIO sign,
//                   CEO chair, HIRING — and the graduate walks in for a job.
// Set drawn fresh with the toon 3D projection engine + art/diorama/loopkit.
// Still: npx remotion still art/index.tsx DegreeLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp } from '../kit'
import { Box, INK, LW, type Cam } from '../pizzafilm/toon'
import { Cast, act, walking, handOf, headTopOf, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'
import { world, Room, Slab, Plate, MoneyTag, XW, ZF, SafeZone, LoopHud } from '../loopkit/lk'

export const DG_FPS = 30
export const DG_FRAMES = 540                         // # 18 s
const sec = (s: number) => Math.round(s * DG_FPS)

// ------------------------------------------------------------ story clock
const YEAR0 = sec(0.5), YEAR_LEN = sec(1.95)   // # owner 2026-12-06: year 1 starts at once (was 1.3 s, felt slow)
const yearAt = (k: number) => YEAR0 + (k - 1) * YEAR_LEN // # k = 1…6
const NY = 6
const WORK_END = YEAR0 + NY * YEAR_LEN                    // # ≈ 13 s
const T = {
  grad: yearAt(5) + 6,                                    // # cap toss
  reject0: yearAt(5) + 30,                                // # rejection letters start
  exit: [sec(11.2), sec(12.0)],                           // # graduate walks out (top floor, to the right)
  enter: [sec(12.2), sec(13.2)],                          // # …and walks in downstairs
  ask: sec(13.3),
  card: sec(14.4), fade: sec(17.4),
}
const yearOf = (f: number) => Math.max(0, Math.min(NY, Math.floor((f - YEAR0) / YEAR_LEN) + 1))

// ------------------------------------------------------------ camera + floors (metres; y down)
const CAM: Cam = { x: 0, y: -4.4, z: -14.5, yaw: 0, pitch: 0, f: 2900, cx: 540, cy: 640 }
const { scr, at, wallRect } = world(CAM, 1.75)   // # owner 2026-12-06: characters a bit bigger, "not too big" (was 1.6)
const Y_SK = 0, Y_DG = -3.0, Y_ROOF = -6.0, RH = 3.0
const C = {
  dg: { wall: '#8C3A4E', wallS: '#6E2C3C', wallD: '#7E3446', floor: '#3E1A24', title: '#FF9AAA' },
  sk: { wall: '#3A78D0', wallS: '#2C5EA8', wallD: '#346CBC', floor: '#1C3462', title: '#9CD4FF' },
}
const ZP = 0.4

// ------------------------------------------------------------ money
const debt = (f: number) => -20000 * [1, 2, 3, 4].filter((k) => f >= yearAt(k) + 20).length
// # skills: the counter at the start of each year (and the end); smooth in between
const SK_AT = [0, 1600, 15100, 37100, 65600, 118900, 220000]
const skills$ = (f: number) => {
  if (f < YEAR0) return 0
  const u = (f - YEAR0) / YEAR_LEN, k = Math.min(NY - 1, Math.floor(u)), t = Math.min(1, u - k)
  return Math.round(lerp(SK_AT[k], SK_AT[k + 1], easeInOut(t)) / 100) * 100
}
const usd = (v: number) => `${v < 0 ? '−' : v > 0 ? '+' : ''}$${Math.abs(v).toLocaleString('en-US')}`
const SKILLS = [['CODING', 1.0], ['DESIGN', 2.0], ['VIDEO EDITING', 3.0], ['BUSINESS', 3.7], ['INVEST', 4.3]] as const
const CLIENTS: [number, string][] = [[2.3, '+$500 CLIENT'], [3.2, '+$2K CLIENT'], [4.0, '+$5K CLIENT'], [4.6, '+$5K CLIENT'], [5.3, '+$8K CLIENT'], [5.8, '+$15K CLIENT']]
const skAt = (y: number) => YEAR0 + (y - 1) * YEAR_LEN       // # a fractional year → frame

// ------------------------------------------------------------ props
const Book: React.FC<{ x: number; y: number; col: string; r?: number }> = ({ x, y, col, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-46} y={-16} width={92} height={16} rx={3} fill={col} stroke={INK} strokeWidth={3} />
    <rect x={-36} y={-11} width={48} height={5} rx={2} fill="#FFFFFF" opacity={0.6} />
  </g>
)
const OpenBook: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -6 Q-30 -16 -60 -8 L-60 34 Q-30 26 0 36 Q30 26 60 34 L60 -8 Q30 -16 0 -6 Z" fill="#FFFBEE" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <line x1={0} y1={-6} x2={0} y2={36} stroke={INK} strokeWidth={3} />
    {[4, 12, 20].map((yy) => <g key={yy}><line x1={-50} y1={yy} x2={-10} y2={yy - 2} stroke="#B8AE9A" strokeWidth={3} /><line x1={10} y1={yy - 2} x2={50} y2={yy} stroke="#B8AE9A" strokeWidth={3} /></g>)}
  </g>
)
const Cap: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-34 4 L-30 22 Q0 32 30 22 L34 4 Z" fill="#1E1A26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-70 0 L0 -24 L70 0 L0 24 Z" fill="#2A2436" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M0 0 L46 10 L46 40" fill="none" stroke="#F6C445" strokeWidth={4} strokeLinecap="round" />
    <circle cx={46} cy={44} r={6} fill="#F6C445" stroke={INK} strokeWidth={2} />
  </g>
)
const Diploma: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = -20 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-56} y={-14} width={112} height={28} rx={14} fill="#FFFBEE" stroke={INK} strokeWidth={4} />
    <rect x={-8} y={-15} width={16} height={30} fill="#D93A30" stroke={INK} strokeWidth={3} />
  </g>
)
const Letter: React.FC<{ x: number; y: number; s: number; r: number; o?: number }> = ({ x, y, s, r, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-38} y={-48} width={76} height={96} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
    {[-30, -18, -6].map((yy) => <line key={yy} x1={-26} y1={yy} x2={26} y2={yy} stroke="#C8C2D0" strokeWidth={3} />)}
    <g transform="rotate(-18)"><rect x={-40} y={2} width={80} height={26} rx={4} fill="none" stroke="#D93A30" strokeWidth={4} /><text y={22} textAnchor="middle" fill="#D93A30" style={{ font: '900 24px "Inter"', letterSpacing: 1 }}>REJECTED</text></g>
  </g>
)
const Laptop: React.FC<{ x: number; y: number; s: number; f: number; glow: string }> = ({ x, y, s, f, glow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-90} rx={130} ry={50} fill={glow} opacity={0.22 + 0.06 * Math.sin(f * 0.7)} />
    <path d="M-116 0 L116 0 L106 -14 L-106 -14 Z" fill="#5E6878" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-100} y={-134} width={200} height={120} rx={12} fill="#C2CAD6" stroke={INK} strokeWidth={LW} />
    <text x={0} y={-64} textAnchor="middle" fill="#3A78D0" style={{ font: '900 30px "Inter"' }}>{'</>'}</text>
  </g>
)
const Chip: React.FC<{ x: number; y: number; t: string; k: number; col?: string }> = ({ x, y, t, k, col = '#9CD4FF' }) => {
  if (k <= 0) return null
  const w = t.length * 15 + 34
  return <g transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * k})`} opacity={k}>
    <rect x={-w / 2} y={-20} width={w} height={40} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
    <rect x={-w / 2 + 4} y={-16} width={w - 8} height={32} rx={16} fill="none" stroke={col} strokeWidth={3} />
    <text y={8} textAnchor="middle" fill="#1C3462" style={{ font: '900 24px "Inter"' }}>{t}</text>
  </g>
}

// ------------------------------------------------------------ acting
const I = getPose('idle')
const READ: Pose = { ...getPose('read'), expression: 'neutral' }
const READ_B: Pose = { ...READ, head: 10 }
const DG_KEYS: Key[] = [
  [0, READ, 'neutral', READ_B, 40],                      // # owner 2026-12-06: acting from frame 0 (no still start)
  [yearAt(3), READ, 'worried', READ_B, 40],
  [T.grad - 4, getPose('celebrate'), 'smiling'],
  [T.grad + 20, getPose('holdUp'), 'smiling'],
  [T.reject0 + 8, getPose('holdUp'), 'worried'],
  [T.reject0 + 40, getPose('despair'), 'worried'],
  [yearAt(6) + 10, getPose('holdUp'), 'worried'],
]
const SITP = getPose('sit')
const seat = (p: Pose): Pose => ({ ...p, rl: SITP.rl, ll: SITP.ll })
const TYPE = getPose('typeSit'), TYPE_B: Pose = { ...TYPE, r: { ...TYPE.r, el: 72 }, l: { ...TYPE.l, el: -54 } }
const SK_KEYS: Key[] = (() => {
  const k: Key[] = [[0, TYPE, 'thinking', TYPE_B, 7]]   // # typing from frame 0
  CLIENTS.forEach(([y]) => { const t = skAt(y); k.push([t - 3, seat(getPose('fistPump')), 'smiling']); k.push([t + 16, TYPE, 'smiling', TYPE_B, 6]) })
  k.push([T.ask - 6, seat(getPose('confident')), 'smug'])
  return k.sort((a, b) => a[0] - b[0])
})()

// ============================================================ the scene
export const DegreeScene: React.FC<{ f: number }> = ({ f }) => {
  const yr = yearOf(f)
  const fly: React.ReactNode[] = []

  // ---------- DEGREE floor: the student
  const out = walking(f, T.exit[0], T.exit[1], -1.1, 2.6, 'worried')
  const inn = walking(f, T.enter[0], T.enter[1], 2.6, 1.6, 'worried')
  const upstairs = f < T.exit[1]
  const dgPose = upstairs ? (out.pose ?? act(f, DG_KEYS)) : (inn.pose ?? { ...getPose('holdUp'), expression: 'worried' as const })
  const dgAt = upstairs ? at(out.x, Y_DG, ZP) : at(inn.x, Y_SK, ZP + 0.1)
  const hand = handOf(dgPose, dgAt)
  const head = headTopOf(dgPose, dgAt)
  const reading = upstairs && !out.pose && f < T.grad - 4

  // # books on the floor beside him: one more every ~0.45 s through the 4 study years
  const books = Math.max(0, Math.min(16, Math.floor((Math.min(f, yearAt(5)) - YEAR0) / 13)))
  const bookAt = scr([-0.25, Y_DG, ZP + 0.15])
  // # the cap: on his head, tossed at graduation (goes up, spins, lands on the book pile)
  let cap: React.ReactNode = null
  if (upstairs && f < T.grad) cap = <Cap x={head.x} y={head.y + 10 * dgAt.scale / 0.5} s={dgAt.scale / 0.5 * 0.62} r={-4} />
  else if (f < T.grad + 26) { const u = span(f, T.grad, T.grad + 26); const top = bookAt; cap = <Cap x={lerp(head.x, top[0] + 10, u)} y={lerp(head.y, top[1] - books * 16 - 20, u) - Math.sin(Math.PI * u) * 230} s={0.62} r={u * 540} /> }
  else { const top = bookAt; cap = <Cap x={top[0] + 10} y={top[1] - books * 16 - 20} s={0.62} r={8} /> }

  // # rejection letters: fly in from the right and pile up at his feet
  const LET_EVERY = 9
  const nLet = f < T.reject0 ? 0 : Math.min(18, Math.floor((f - T.reject0) / LET_EVERY) + 1)
  const letPos = (i: number) => { const b = scr([0.45 + ((i * 5) % 7) * 0.09, Y_DG, ZP + 0.2]); return [b[0], b[1] - 40 - Math.floor(i / 6) * 20, ((i * 47) % 50) - 25] }
  const letters: React.ReactNode[] = []
  for (let i = 0; i < nLet; i++) {
    const t = T.reject0 + i * LET_EVERY, u = easeOut(span(f, t, t + 10)), p = letPos(i)
    letters.push(<Letter key={i} x={lerp(1150, p[0], u)} y={lerp(p[1] - 220, p[1], u)} s={0.95} r={lerp(60, p[2], u)} />)
  }

  // ---------- SKILLS floor: the laptop worker
  const deskX = -0.55, deskZ0 = 0.15, deskZ1 = 0.6, DESK_H = 0.72
  const skAt0 = at(deskX, Y_SK - 0.3, 0.85)                 // # lifted onto the chair so the face clears the desk
  const skPose = act(f, SK_KEYS)
  const ceo = f >= yearAt(6)
  const studio = easeOut(span(f, yearAt(5) + 10, yearAt(5) + 22))
  const hiring = easeOut(span(f, yearAt(6) + 14, yearAt(6) + 24))
  const sk = skills$(f)
  const lq = scr([deskX + 0.34, Y_SK - DESK_H, 0.38])      // # laptop to the side: the face stays clear

  // ---------- header
  const titleK = f < YEAR0 ? 1 : 0
  const yearPop = yr >= 1 ? 1 + 0.15 * (1 - span(f, yearAt(yr), yearAt(yr) + 8)) : 1
  const plate = (y: number) => wallRect(-2.1, y - 2.15, -2.1, y - 2.15)
  const counter = (y: number, v: string, col: string) => { const r = wallRect(0.3, y - 2.52, 1.8, y - 1.9); return <g>
    {/* # no box (owner 2026-12-06) */}
    <text x={r.x + r.w / 2} y={r.y + r.h * 0.74} textAnchor="middle" fill={col} stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: `900 ${Math.round(r.h * 0.66)}px "Inter"` }}>{v}</text>
  </g> }

  return (
    <g>
      <rect width={1080} height={1920} fill="#221C2C" />
      <Room c={CAM} id="d" y={Y_DG} h={RH} {...C.dg} />
      <Room c={CAM} id="s" y={Y_SK} h={RH} {...C.sk} />
            {(() => { const a = plate(Y_DG); return <Plate x={a.x} y={a.y} text="DEGREE" col={C.dg.title} big fs={46} /> })()}
      {(() => { const a = plate(Y_SK); return <Plate x={a.x} y={a.y} text="SKILLS" col={C.sk.title} big fs={46} /> })()}
      {counter(Y_DG, usd(debt(f)), debt(f) < 0 ? '#FF6A7A' : '#FFFFFF')}
      {counter(Y_SK, usd(sk), sk > 0 ? '#7CFF9E' : '#FFFFFF')}

      {/* ================= DEGREE floor: chalkboard, diplomas, clock */}
      {(() => { const r = wallRect(0.35, Y_DG - 1.85, 1.75, Y_DG - 0.95); return <g>
        <rect x={r.x - 8} y={r.y - 8} width={r.w + 16} height={r.h + 16} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={4} />
        <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill="#2E5A3E" stroke={INK} strokeWidth={3} />
        {['E = mc²', '∫ f(x) dx', 'THEORY 101'].map((t, i) => <text key={i} x={r.x + 30} y={r.y + 48 + i * 46} fill="#E8F0E0" style={{ font: '700 32px "Inter"' }}>{t}</text>)}
      </g> })()}
      {f >= T.reject0 + 10 && (() => { const r = wallRect(0.35, Y_DG - 0.95, 1.75, Y_DG - 0.95); const k = easeOut(span(f, T.reject0 + 10, T.reject0 + 20)); return <g transform={`translate(${r.x + r.w / 2} ${r.y + 34}) scale(${k})`}>
        <rect x={-190} y={-24} width={380} height={48} rx={10} fill="#FFFFFF" stroke="#D93A30" strokeWidth={4} />
        <text y={10} textAnchor="middle" fill="#D93A30" style={{ font: '900 26px "Inter"' }}>NEED 3 YEARS EXPERIENCE</text>
      </g> })()}

      {/* ================= SKILLS floor: studio sign, skill chips */}
      {studio > 0 && (() => { const r = wallRect(-2.0, Y_SK - 1.95, -1.2, Y_SK - 1.35); return <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${studio})`}>
        <rect x={-r.w / 2} y={-r.h / 2} width={r.w} height={r.h} rx={12} fill="#14202E" stroke="#7CF0FF" strokeWidth={5} />
        <text y={-6} textAnchor="middle" fill="#7CF0FF" style={{ font: '900 30px "Inter"' }}>YOUR</text>
        <text y={30} textAnchor="middle" fill="#7CF0FF" style={{ font: '900 30px "Inter"' }}>STUDIO</text>
      </g> })()}
      {hiring > 0 && (() => { const r = wallRect(-2.0, Y_SK - 1.2, -1.2, Y_SK - 1.2); return <g transform={`translate(${r.x + r.w / 2} ${r.y + 26}) scale(${hiring})`}>
        <rect x={-62} y={-20} width={124} height={40} rx={10} fill="#173A24" stroke="#57D27A" strokeWidth={4} />
        <text y={9} textAnchor="middle" fill="#7CFF9E" style={{ font: '900 24px "Inter"' }}>HIRING</text>
      </g> })()}
      {SKILLS.map(([t, y], i) => { const q = wallRect(0.55 + (i % 2) * 0.5, Y_SK - 1.8 + i * 0.27, 0.6, 0); return <Chip key={t} x={q.x} y={q.y} t={t} k={easeOut(span(f, skAt(y), skAt(y) + 8))} /> })}

      {/* ================= DEGREE floor: books, student, cap, letters */}
      {Array.from({ length: books }, (_, k) => <Book key={k} x={bookAt[0] + ((k * 7) % 5 - 2) * 3} y={bookAt[1] - k * 16} col={['#5EC8FF', '#FFA23A', '#C78BFF', '#57D27A', '#FF5A4E'][k % 5]} r={((k * 3) % 5 - 2) * 2} />)}
      {letters.slice(0, Math.max(0, nLet - 1))}
      {(upstairs || f >= T.enter[0]) && <Cast who="buyer" pose={dgPose} at={dgAt} f={f} seed={2} flip={upstairs ? out.flip : !inn.pose ? true : inn.flip} />}
      {reading && <OpenBook x={hand.x - 30 * dgAt.scale / 0.5} y={hand.y - 6} s={dgAt.scale / 0.5 * 0.85} />}
      {!reading && f >= T.grad + 14 && !(upstairs && out.pose) && !(f >= T.enter[0] && inn.pose) && <Diploma x={upstairs ? hand.x : 2 * dgAt.x - hand.x} y={hand.y - 10} s={dgAt.scale / 0.5 * 0.9} r={upstairs ? -20 : 20} />}
      {cap}
      {letters.slice(Math.max(0, nLet - 1))}

      {/* ================= SKILLS floor: chair, worker, desk, laptop */}
      {(() => { const b = scr([deskX - 0.3, Y_SK - (ceo ? 1.85 : 1.4), 1.0]), c = scr([deskX + 0.3, Y_SK - 0.45, 1.0]); return <rect x={b[0]} y={b[1]} width={c[0] - b[0]} height={c[1] - b[1]} rx={ceo ? 30 : 16} fill={ceo ? '#C8302A' : '#4A3A6A'} stroke={INK} strokeWidth={LW} /> })()}
      <Cast who="hero" pose={skPose} at={skAt0} f={f} seed={1} shadow={false} />
      <Box c={CAM} b={[deskX - 0.62, Y_SK - DESK_H, deskZ0, deskX + 0.62, Y_SK - DESK_H + 0.07, deskZ1]} t={{ top: '#A8743E', front: '#8A5A2E', side: '#6E4622' }} />
      <Box c={CAM} b={[deskX - 0.58, Y_SK - DESK_H + 0.07, deskZ0 + 0.02, deskX + 0.58, Y_SK, deskZ0 + 0.06]} t={{ top: '#8A5A2E', front: '#7A4E26', side: '#6E4622' }} />
      <Laptop x={lq[0]} y={lq[1]} s={0.6} f={f} glow={ceo ? '#FFE27A' : '#7AC8FF'} />
      {ceo && (() => { const q = scr([deskX + 0.38, Y_SK - DESK_H + 0.2, deskZ0]); return <g transform={`translate(${q[0]} ${q[1]})`}>
        <rect x={-44} y={-16} width={88} height={32} rx={6} fill="#F6C445" stroke={INK} strokeWidth={3.5} />
        <text y={9} textAnchor="middle" fill={INK} style={{ font: '900 22px "Inter"' }}>CEO</text>
      </g> })()}

      {/* ================= slabs + building sides */}
      <Slab c={CAM} y={Y_DG} trim="#FF9AAA" /><Slab c={CAM} y={Y_ROOF + 0.2} />
      {(() => { const a = scr([-XW, Y_ROOF, ZF]), b = scr([XW, Y_SK + 0.03, ZF]); return <g>
        <rect x={0} y={a[1] - 10} width={a[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
        <rect x={b[0]} y={a[1] - 10} width={1080 - b[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
      </g> })()}
      {(() => { const b = scr([0, Y_SK + 0.03, ZF]); return <rect x={0} y={b[1]} width={1080} height={1920 - b[1]} fill="#1A1622" /> })()}

      {fly}
      {/* # tags */}
      {[1, 2, 3, 4].map((k) => <MoneyTag key={k} f={f} a={yearAt(k) + 20} x={dgAt.x + 250} y={scr([0, Y_DG - 0.5, ZP])[1]} text={`YEAR ${k}: LOAN −$20K`} fs={36} life={44} />)}   {/* # owner: year + loan tag each year */}
      <MoneyTag f={f} a={T.grad} x={470} y={scr([0, Y_DG - 2.3, ZP])[1] + 150} text="GRADUATED!" good fs={40} life={40} />
      {CLIENTS.map(([y, t], i) => <MoneyTag key={i} f={f} a={skAt(y)} x={scr([deskX, 0, 0.6])[0]} y={scr([0, Y_SK - 2.0, 0.6])[1]} text={t} good fs={34} life={34} />)}
      {f >= T.ask && (() => { const k = easeOut(span(f, T.ask, T.ask + 8)), h2 = headTopOf(dgPose, dgAt); return <g transform={`translate(${h2.x} ${h2.y - 50}) scale(${k})`}>
        <text textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: '900 90px "Inter"' }}>!</text>
      </g> })()}

      {/* ================= words: title card, then the YEAR pill (reference layout, owner 2026-12-06) */}
      <LoopHud l1="SAME AGE." l2="DEGREE vs SKILLS." titleK={titleK} yr={yr} ny={NY} pop={yearPop} />
    </g>
  )
}

// ------------------------------------------------------------ the takeaway card
const EndCard: React.FC<{ f: number }> = ({ f }) => {
  if (f < T.card) return null
  const k = easeOut(span(f, T.card, T.card + 10)), l2 = easeOut(span(f, T.card + 20, T.card + 30)), cta = easeOut(span(f, T.card + 40, T.card + 50))
  return <g>
    <rect width={1080} height={1920} fill="#120E18" opacity={0.78 * k} />
    <g opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>
      <text x={540} y={760} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>Don't just collect</text>
      <text x={540} y={846} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>certificates.</text>
    </g>
    <g opacity={l2} transform={`translate(0 ${(1 - l2) * 30})`}>
      <text x={540} y={990} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>Build skills people</text>
      <text x={540} y={1076} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>will pay you for.</text>
    </g>
    <text x={540} y={1260} textAnchor="middle" fill="#CFC6DE" opacity={cta} style={{ font: '700 44px "Inter"' }}>Follow for more valuable insights.</text>
  </g>
}

export const DegreeLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, DG_FRAMES - 1)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <SafeZone><DegreeScene f={Math.min(f, T.card + 10)} /></SafeZone>   {/* # owner: keep text out of the phone UI */}
      <EndCard f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><SafeZone><DegreeScene f={0} /></SafeZone></g>}
    </svg>
  )
}
