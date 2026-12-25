// ============================================================
// LOOP SHORT — "SAME 24 HOURS. DIFFERENT LIFE." (2026-12-06, new idea in the
// style of the owner's 90% / 9% / 1% reference loops)
// No music, soft sound effects only, a takeaway line at the end.
// Every night after work (6 PM → 12 AM, the clock spins once a year, 5 years):
//   90% (owner look): couch + phone + TV → HOURS SCROLLED 0 → 10,950.
//   9%  (buyer):      starts an online course… "TOO HARD", back to the couch;
//                     year 3 "NEW YEAR, NEW ME!"… quits again → PROGRESS stuck at 8%.
//   1%  (hero = you): builds a side business at the desk every night: 1ST SALE +$29
//                     → $300 → $1,200 → $3,500 → $8,000 A MONTH.
// Set drawn fresh with the toon 3D projection engine + art/diorama/loopkit.
// Still: npx remotion still art/index.tsx HoursLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp } from '../kit'
import { Box, INK, LW, type Cam } from '../pizzafilm/toon'
import { Cast, act, walking, handOf, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'
import { world, Room, Slab, Plate, MoneyTag, Bubble, XW, ZF, SafeZone, LoopHud } from '../loopkit/lk'

export const HR_FPS = 30
export const HR_FRAMES = 540                         // # 18 s
const sec = (s: number) => Math.round(s * HR_FPS)

const YEAR0 = sec(1.3), YEAR_LEN = sec(2.4)
const yearAt = (k: number) => YEAR0 + (k - 1) * YEAR_LEN
const WORK_END = YEAR0 + 5 * YEAR_LEN                      // # 13.3 s
const T = { card: sec(14.2), fade: sec(17.4) }
const yearOf = (f: number) => Math.max(0, Math.min(5, Math.floor((f - YEAR0) / YEAR_LEN) + 1))
// # 9%: the two tries
const TRY1 = [YEAR0, YEAR0 + sec(1.3)]                       // # course, then "TOO HARD"
const TRY2 = [yearAt(3), yearAt(3) + sec(1.2)]               // # "NEW YEAR, NEW ME!", then quits again
const WALK = 22                                              // # frames to walk desk ↔ couch

// ------------------------------------------------------------ camera + floors
const CAM: Cam = { x: 0, y: -4.6, z: -14.5, yaw: 0, pitch: 0, f: 2900, cx: 540, cy: 651 }
const { scr, at, wallRect } = world(CAM, 1.7)   // # owner 2026-12-06: characters a bit bigger, "not too big" (was 1.55)
const Y_ONE = 0, Y_NINE = -2.2, Y_NINETY = -4.4, Y_ROOF = -6.6, RH = 2.2
const C = {
  scroll: { wall: '#5A5A9E', wallS: '#46468A', wallD: '#505094', floor: '#26264A', title: '#C8C8FF' },
  quit: { wall: '#B8686E', wallS: '#984E56', wallD: '#A85C62', floor: '#4E2A2E', title: '#FFC0C4' },
  build: { wall: '#3E9E8E', wallS: '#2E7E70', wallD: '#368E80', floor: '#1A4A42', title: '#A8FFF0' },
}
const COUCH_X = -0.95, DESK_X = 0.55

// ------------------------------------------------------------ counters
const scrolled = (f: number) => Math.round(10950 * Math.max(0, Math.min(1, (f - YEAR0) / (WORK_END - YEAR0))) / 10) * 10
const progress = (f: number) => f < TRY1[0] ? 0 : f < TRY1[1] ? Math.round(5 * span(f, TRY1[0], TRY1[1])) : f < TRY2[0] ? 5 : f < TRY2[1] ? 5 + Math.round(3 * span(f, TRY2[0], TRY2[1])) : 8
const SALES: [number, string, number][] = [[1.7, '1ST SALE +$29', 29], [2.3, '$300 A MONTH', 300], [3.2, '$1,200 A MONTH', 1200], [4.2, '$3,500 A MONTH', 3500], [5.0, '$8,000 A MONTH', 8000]]
const saleAt = (y: number) => YEAR0 + (y - 1) * YEAR_LEN
const monthly = (f: number) => { let v = 0; for (const [y, , m] of SALES) if (f >= saleAt(y)) v = m; return v }

// ------------------------------------------------------------ props
const Couch: React.FC<{ y: number; part: 'back' | 'front' }> = ({ y, part }) => {
  const t = { top: '#E07A3A', front: '#C4622A', side: '#A8521F' }
  if (part === 'back') return <Box c={CAM} b={[COUCH_X - 0.75, y - 0.95, 0.75, COUCH_X + 0.75, y, 0.95]} t={t} />
  return <g>
    <Box c={CAM} b={[COUCH_X - 0.72, y - 0.42, 0.25, COUCH_X + 0.72, y, 0.75]} t={t} />
    <Box c={CAM} b={[COUCH_X - 0.88, y - 0.62, 0.25, COUCH_X - 0.72, y, 0.95]} t={t} />
    <Box c={CAM} b={[COUCH_X + 0.72, y - 0.62, 0.25, COUCH_X + 0.88, y, 0.95]} t={t} />
  </g>
}
const Desk: React.FC<{ y: number }> = ({ y }) => <g>
  <Box c={CAM} b={[DESK_X - 0.55, y - 0.72, 0.15, DESK_X + 0.55, y - 0.65, 0.55]} t={{ top: '#A8743E', front: '#8A5A2E', side: '#6E4622' }} />
  <Box c={CAM} b={[DESK_X - 0.52, y - 0.65, 0.17, DESK_X + 0.52, y, 0.21]} t={{ top: '#8A5A2E', front: '#7A4E26', side: '#6E4622' }} />
</g>
const Chair: React.FC<{ y: number }> = ({ y }) => { const b = scr([DESK_X - 0.28, y - 1.4, 1.0]), c = scr([DESK_X + 0.28, y - 0.45, 1.0]); return <rect x={b[0]} y={b[1]} width={c[0] - b[0]} height={c[1] - b[1]} rx={16} fill="#3A3448" stroke={INK} strokeWidth={LW} /> }
const Laptop: React.FC<{ x: number; y: number; s: number; f: number; glow: string; label: string }> = ({ x, y, s, f, glow, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-90} rx={130} ry={50} fill={glow} opacity={0.24 + 0.06 * Math.sin(f * 0.7)} />
    <path d="M-116 0 L116 0 L106 -14 L-106 -14 Z" fill="#5E6878" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-100} y={-134} width={200} height={120} rx={12} fill="#C2CAD6" stroke={INK} strokeWidth={LW} />
    <text x={0} y={-62} textAnchor="middle" fill="#2E7E70" style={{ font: '900 26px "Inter"' }}>{label}</text>
  </g>
)
const Phone: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-10} rx={46} ry={40} fill={['#7AC8FF', '#FF7AD0', '#FFE07A'][Math.floor(f / 14) % 3]} opacity={0.35} />
    <rect x={-14} y={-26} width={28} height={50} rx={6} fill="#2A2A34" stroke={INK} strokeWidth={3} />
  </g>
)
// # the TV on the wall (90% floor), flickering
const TV: React.FC<{ y: number; f: number }> = ({ y, f }) => { const r = wallRect(0.6, y - 1.15, 1.4, y - 0.65); return <g>
  <rect x={r.x - 8} y={r.y - 8} width={r.w + 16} height={r.h + 16} rx={10} fill="#1E1E28" stroke={INK} strokeWidth={4} />
  <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill={['#5AA8E8', '#E86AA8', '#6AE8A8', '#E8C85A'][Math.floor(f / 18) % 4]} opacity={0.85} />
  <path d={`M${r.x + r.w / 2 - 14} ${r.y + r.h / 2 - 18} L${r.x + r.w / 2 + 18} ${r.y + r.h / 2} L${r.x + r.w / 2 - 14} ${r.y + r.h / 2 + 18} Z`} fill="#FFFFFF" opacity={0.85} />
</g> }
// # a window with the night sky, and a wall clock whose hands spin 6 PM → 12 AM once a year
const NightWin: React.FC<{ y: number; x0: number }> = ({ y, x0 }) => { const r = wallRect(x0, y - 1.45, x0 + 0.55, y - 1.0); return <g>
  <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="#1A2244" stroke={INK} strokeWidth={4} />
  <circle cx={r.x + r.w * 0.7} cy={r.y + r.h * 0.35} r={12} fill="#FFF4C0" />
  {[[0.2, 0.3], [0.4, 0.7], [0.15, 0.75], [0.55, 0.2]].map(([u, v], i) => <circle key={i} cx={r.x + r.w * u} cy={r.y + r.h * v} r={2.5} fill="#FFFFFF" />)}
  <line x1={r.x + r.w / 2} y1={r.y} x2={r.x + r.w / 2} y2={r.y + r.h} stroke={INK} strokeWidth={3} />
</g> }
const Clock: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const q = wallRect(-0.2, y - 1.25, -0.2, y - 1.25), R = 30
  const u = f < YEAR0 ? 0 : ((f - YEAR0) % YEAR_LEN) / YEAR_LEN           // # 0 → 1 = 6 PM → 12 AM
  const hrs = 6 + 6 * u, ha = (hrs / 12) * Math.PI * 2 - Math.PI / 2, ma = (hrs % 1) * Math.PI * 2 - Math.PI / 2
  return <g>
    <circle cx={q.x} cy={q.y} r={R} fill="#FFFBEE" stroke={INK} strokeWidth={4} />
    <line x1={q.x} y1={q.y} x2={q.x + Math.cos(ha) * R * 0.5} y2={q.y + Math.sin(ha) * R * 0.5} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <line x1={q.x} y1={q.y} x2={q.x + Math.cos(ma) * R * 0.78} y2={q.y + Math.sin(ma) * R * 0.78} stroke="#D93A30" strokeWidth={3} strokeLinecap="round" />
  </g>
}
const Counter: React.FC<{ y: number; label: string; v: string; col: string; pop?: number }> = ({ y, label, v, col, pop = 1 }) => {
  const r = wallRect(0.8, y - 1.78, 2.0, y - 1.14)
  return <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${pop})`}>
    {/* # no box (owner 2026-12-06): outlined numbers on the wall, like the reference */}
    <text x={0} y={-r.h / 2 + 24} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={{ font: '900 22px "Inter"', letterSpacing: 1 }}>{label}</text>
    <text x={0} y={r.h * 0.36} textAnchor="middle" fill={col} stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: `900 ${Math.round(r.h * 0.52)}px "Inter"` }}>{v}</text>
  </g>
}
const Cup: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><rect x={x - 13} y={y - 30} width={26} height={30} rx={4} fill="#F4F0E6" stroke={INK} strokeWidth={3} /><rect x={x - 13} y={y - 22} width={26} height={8} fill="#8A5232" /></g>
)

// ------------------------------------------------------------ acting
const I = getPose('idle')
const SITP = getPose('sit')
const seat = (p: Pose): Pose => ({ ...p, rl: SITP.rl, ll: SITP.ll })
// # phone held low at the chest, head down (never in front of the face)
const PHONE = { ...seat(getPose('hold')), head: 12 }, PHONE_B: Pose = { ...PHONE, head: 16 }
const TYPE = getPose('typeSit'), TYPE_B: Pose = { ...TYPE, r: { ...TYPE.r, el: 72 }, l: { ...TYPE.l, el: -54 } }
const SCROLL_KEYS: Key[] = [
  [0, PHONE, 'neutral'], [YEAR0, PHONE, 'smiling', PHONE_B, 30],
  [yearAt(3), PHONE, 'neutral', PHONE_B, 34], [yearAt(5), PHONE, 'worried', PHONE_B, 40],
  [WORK_END, seat(getPose('shrug')), 'worried'],
]
const BUILD_KEYS: Key[] = (() => {
  const k: Key[] = [[0, TYPE, 'thinking'], [YEAR0, TYPE, 'thinking', TYPE_B, 7]]
  SALES.forEach(([y]) => { const t = saleAt(y); k.push([t - 3, seat(getPose('fistPump')), 'smiling']); k.push([t + 18, TYPE, 'smiling', TYPE_B, 6]) })
  k.push([WORK_END, seat(getPose('celebrate')), 'smiling'])
  return k.sort((a, b) => a[0] - b[0])
})()

// ============================================================ the scene
export const HoursScene: React.FC<{ f: number }> = ({ f }) => {
  const yr = yearOf(f)
  // ---------- 90%: on the couch
  const scAt = at(COUCH_X, Y_NINETY, 0.6), scPose = act(f, SCROLL_KEYS), scHand = handOf(scPose, scAt)
  // ---------- 9%: desk → couch, desk → couch
  const atDesk = (f >= TRY1[0] - 6 && f < TRY1[1]) || (f >= TRY2[0] + WALK && f < TRY2[1])
  const w1 = walking(f, TRY1[1], TRY1[1] + WALK, DESK_X, COUCH_X, 'worried')
  const w2 = walking(f, TRY2[0], TRY2[0] + WALK, COUCH_X, DESK_X, 'smiling')
  const w3 = walking(f, TRY2[1], TRY2[1] + WALK, DESK_X, COUCH_X, 'worried')
  const walkNow = [w1, w2, w3].find((w) => w.pose)
  const qX = walkNow ? walkNow.x : atDesk ? DESK_X : COUCH_X
  const qZ = walkNow ? 0.3 : atDesk ? 0.85 : 0.6
  const quitAt = at(qX - (atDesk && !walkNow ? 0.18 : 0), Y_NINE - (atDesk && !walkNow ? 0.3 : 0), qZ)
  const onCouch = !walkNow && !atDesk
  const quitPose: Pose = walkNow?.pose ?? (atDesk ? (f < TRY1[1] - 10 || (f >= TRY2[0] && f < TRY2[1] - 10) ? act(f, [[0, TYPE, 'thinking', TYPE_B, 7]]) : { ...seat(getPose('facepalm')), expression: 'worried' }) : { ...act(f, [[0, PHONE, 'neutral', PHONE_B, 30]]) })
  const quitHand = handOf(quitPose, quitAt)
  // ---------- 1%: at the desk
  const bdAt = at(DESK_X - 0.18, Y_ONE - 0.3, 0.85), bdPose = act(f, BUILD_KEYS) // # on the chair: face clears the desk
  const cups = Math.min(7, Math.max(0, Math.floor((f - YEAR0) / 26)))
  const m = monthly(f)

  const titleK = f < sec(1.2) ? 1 : 0
  const yearPop = yr >= 1 ? 1 + 0.15 * (1 - span(f, yearAt(yr), yearAt(yr) + 8)) : 1
  const plate = (y: number) => wallRect(-2.1, y - 1.6, -2.1, y - 1.6)
  const lq = (y: number) => scr([DESK_X + 0.3, y - 0.72, 0.3]) // # laptop to the side, face clear

  return (
    <g>
      <rect width={1080} height={1920} fill="#221C2C" />
      <Room c={CAM} id="s" y={Y_NINETY} h={RH} {...C.scroll} />
      <Room c={CAM} id="q" y={Y_NINE} h={RH} {...C.quit} />
      <Room c={CAM} id="b" y={Y_ONE} h={RH} {...C.build} />
      {(() => { const a = plate(Y_NINETY); return <Plate x={a.x} y={a.y} text="90% · SCROLL" col={C.scroll.title} big fs={30} /> })()}
      {(() => { const a = plate(Y_NINE); return <Plate x={a.x} y={a.y} text="9% · START, THEN STOP" col={C.quit.title} big fs={30} /> })()}
      {(() => { const a = plate(Y_ONE); return <Plate x={a.x} y={a.y} text="1% · BUILD" col={C.build.title} big fs={30} /> })()}
      <Counter y={Y_NINETY} label="HOURS SCROLLED" v={scrolled(f).toLocaleString('en-US')} col="#FF8A9A" />
      <Counter y={Y_NINE} label="COURSE DONE" v={`${progress(f)}%`} col="#FFFFFF" />
      <Counter y={Y_ONE} label="SIDE INCOME / MO" v={`$${m.toLocaleString('en-US')}`} col="#7CFF9E" pop={SALES.some(([y]) => f >= saleAt(y) && f < saleAt(y) + 8) ? 1.12 : 1} />
      {[Y_NINETY, Y_NINE, Y_ONE].map((y, i) => <g key={i}><NightWin y={y} x0={-1.05} /><Clock y={y} f={f} /></g>)}
      <TV y={Y_NINETY} f={f} />

      {/* ================= 90% floor */}
      <Couch y={Y_NINETY} part="back" />
      <Cast who="ownerHome" pose={scPose} at={scAt} f={f} seed={3} shadow={false} />
      <Couch y={Y_NINETY} part="front" />
      <Phone x={scHand.x} y={scHand.y - 10} s={scAt.scale / 0.5} f={f} />
      {(() => { const q = scr([COUCH_X + 0.55, Y_NINETY - 0.42, 0.45]); return <g><ellipse cx={q[0]} cy={q[1] - 6} rx={34} ry={12} fill="#F6C445" stroke={INK} strokeWidth={3} />{[-14, 0, 14].map((d) => <circle key={d} cx={q[0] + d} cy={q[1] - 14} r={8} fill="#F6A445" stroke={INK} strokeWidth={2} />)}</g> })()}

      {/* ================= 9% floor */}
      <Couch y={Y_NINE} part="back" />
      <Chair y={Y_NINE} />
      {(onCouch || atDesk) && <Cast who="buyerHome" pose={quitPose} at={quitAt} f={f} seed={2} shadow={false} />}
      <Couch y={Y_NINE} part="front" />
      <Desk y={Y_NINE} />
      <Laptop x={lq(Y_NINE)[0]} y={lq(Y_NINE)[1]} s={0.72} f={f} glow={atDesk ? '#7AC8FF' : '#000000'} label={atDesk ? 'LESSON 1' : ''} />
      {onCouch && f >= TRY1[1] && <Phone x={quitHand.x} y={quitHand.y - 10} s={quitAt.scale / 0.5} f={f + 7} />}
      {walkNow && <Cast who="buyerHome" pose={quitPose} at={quitAt} f={f} seed={2} flip={walkNow.flip} />}

      {/* ================= 1% floor */}
      <Chair y={Y_ONE} />
      <Cast who="heroHome" pose={bdPose} at={bdAt} f={f} seed={1} shadow={false} />
      <Desk y={Y_ONE} />
      <Laptop x={lq(Y_ONE)[0]} y={lq(Y_ONE)[1]} s={0.72} f={f} glow={m >= 8000 ? '#FFE27A' : '#9AF0B0'} label="MY SHOP" />
      {/* # owner 2026-12-06: coffee cups removed (they read as boxes) */}
      {/* # owner 2026-12-06: the money he earns piles up beside the desk (was shipping boxes) */}
      {Array.from({ length: Math.min(12, Math.floor(m / 700) + (m > 0 ? 1 : 0)) }, (_, k) => { const q = scr([-0.5 - (k % 3) * 0.3, Y_ONE, 0.5]); return <g key={k} transform={`translate(${q[0]} ${q[1] - Math.floor(k / 3) * 26})`}>
        <rect x={-36} y={-26} width={72} height={26} rx={3} fill="#5FBF6A" stroke={INK} strokeWidth={3.5} />                 {/* # a bundle of notes */}
        <rect x={-36} y={-26} width={72} height={6} fill="#86DA8E" />
        <rect x={-8} y={-26} width={16} height={26} fill="#F2E6B0" stroke={INK} strokeWidth={2.5} />                          {/* # paper band */}
        <text x={-22} y={-7} textAnchor="middle" fill="#1E5A2A" style={{ font: '900 19px "Inter"' }}>$</text>
        <text x={22} y={-7} textAnchor="middle" fill="#1E5A2A" style={{ font: '900 19px "Inter"' }}>$</text>
      </g> })}

      {/* ================= slabs + building sides */}
      <Slab c={CAM} y={Y_NINE} trim="#FFC0C4" /><Slab c={CAM} y={Y_NINETY} trim="#C8C8FF" /><Slab c={CAM} y={Y_ROOF + 0.2} />
      {(() => { const a = scr([-XW, Y_ROOF, ZF]), b = scr([XW, Y_ONE + 0.03, ZF]); return <g>
        <rect x={0} y={a[1] - 10} width={a[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
        <rect x={b[0]} y={a[1] - 10} width={1080 - b[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
      </g> })()}
      {(() => { const b = scr([0, Y_ONE + 0.03, ZF]); return <rect x={0} y={b[1]} width={1080} height={1920 - b[1]} fill="#1A1622" /> })()}

      {/* ================= bubbles + tags */}
      {(() => { const q = scr([DESK_X, Y_NINE - 1.5, 0.6]); return <>
        <Bubble f={f} a={TRY1[1] - 14} b={TRY1[1] + 12} x={q[0] - 20} y={q[1] - 10} text="TOO HARD…" fs={34} />
        <Bubble f={f} a={TRY2[0] - 4} b={TRY2[0] + 26} x={q[0] - 120} y={q[1] - 10} text="NEW YEAR, NEW ME!" fs={34} jig={2} />
        <Bubble f={f} a={TRY2[1] - 12} b={TRY2[1] + 14} x={q[0] - 20} y={q[1] - 10} text="TOMORROW…" fs={34} jig={-2} />
      </> })()}
      {SALES.map(([y, t], i) => <MoneyTag key={i} f={f} a={saleAt(y)} x={scr([-0.2, 0, 0])[0]} y={scr([0, Y_ONE - 1.25, 0.4])[1]} text={t} good fs={34} life={40} />)}

      {/* ================= words: title card, then the YEAR pill (reference layout, owner 2026-12-06) */}
      <LoopHud l1="SAME 24 HOURS." l2="DIFFERENT LIFE." titleK={titleK} yr={yr} ny={5} pop={yearPop} sub="EVERY NIGHT AFTER WORK" />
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
      <text x={540} y={760} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>Your 9 to 5 pays the bills.</text>
    </g>
    <g opacity={l2} transform={`translate(0 ${(1 - l2) * 30})`}>
      <text x={540} y={900} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>Your 6 to 12</text>
      <text x={540} y={986} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>builds your future.</text>
    </g>
    <text x={540} y={1180} textAnchor="middle" fill="#CFC6DE" opacity={cta} style={{ font: '700 44px "Inter"' }}>Follow for more valuable insights.</text>
  </g>
}

export const HoursLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, HR_FRAMES - 1)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <SafeZone><HoursScene f={Math.min(f, WORK_END + 20)} /></SafeZone>   {/* # owner: keep text out of the phone UI */}
      <EndCard f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><SafeZone><HoursScene f={0} /></SafeZone></g>}
    </svg>
  )
}
void lerp
