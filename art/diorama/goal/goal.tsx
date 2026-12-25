// ============================================================
// LOOP SHORT — "SAME SALARY. SAME $100K GOAL." (2026-12-06)
// Owner sent a reference loop (3 floors of archers aiming at a $100K target
// over 5 years: 90% JOB ONLY / 9% JOB + SAVINGS / 1% BUSINESS + INVEST) and
// asked to recreate it in our style with our own characters. No music, soft
// sound effects only, a takeaway line at the end.
// The picture: a three-floor cut-away, every floor shoots at its own target.
//   90% (buyer): every arrow is caught mid-air by a bill (RENT, BILLS, LOAN…)
//                → stays at $0 for 5 years.
//   9%  (hero):  saves — the arrows pile up short of the target ($75K) while
//                INFLATION keeps moving the goal ($100K → $120K).
//   1%  (investor): shoots by hand for a year, then builds bows that shoot on
//                their own (BUSINESS, INVEST, ASSETS), goes to bed, and the
//                target fills up → $100K, the target glows gold.
// Set drawn fresh with the toon 3D projection engine + art/diorama/loopkit.
// Still: npx remotion still art/index.tsx GoalLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp } from '../kit'
import { INK, type Cam } from '../pizzafilm/toon'
import { Cast, act, walking, handOf, type Key, faceOf, headTopOf } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'
import { MoneyTag, Coin, Bed } from '../loopkit/lk'

export const GL_FPS = 30
export const GL_FRAMES = 540                         // # 18 s
const sec = (s: number) => Math.round(s * GL_FPS)

// ------------------------------------------------------------ story clock
const YEAR0 = sec(1.3), YEAR_LEN = sec(2.5)
const yearAt = (k: number) => YEAR0 + (k - 1) * YEAR_LEN // # k = 1…5
const WORK_END = YEAR0 + 5 * YEAR_LEN                    // # 13.8 s
const HIT = sec(13.2)                                    // # the 1% hits $100K
const T = { card: sec(14.2), fade: sec(17.4) }
const yearOf = (f: number) => Math.max(0, Math.min(5, Math.floor((f - YEAR0) / YEAR_LEN) + 1))

// ------------------------------------------------------------ layout — EXACTLY the reference (owner 2026-12-06 21:21)
// # measured on a full-size reference frame (720×1280 scaled to 1080×1920): flat side view, no perspective
// #   ceiling 0…230 with 3 lamps (x 178 / 534 / 886) · floors 230–668 / 690–1109 / 1130–1550 · tiles below
// #   per floor: "90%" big at x 50 + white label pill · $ counter at x 595 · YEAR tag top-right of floor 1
// #   archer feet at x 170, ≈ 310 px tall · target centre (880, floor − 195), r 90 · $100K sign above it
const FY = { poor: 668, mid: 1109, rich: 1550 }                       // # floor lines (screen y)
const Y_POOR = FY.poor, Y_MID = FY.mid, Y_RICH = FY.rich
const FH = 438                                                         // # floor height (px)
const CS = 0.55                                                        // # cast scale → ≈ 310 px tall
const atP = (x: number, y: number) => ({ x, y, scale: CS })            // # a person standing at screen (x, floor y)
const FCAM: Cam = { x: 0, y: 0, z: -1000, yaw: 0, pitch: 0, f: 147000, cx: 540, cy: 0 }   // # flat camera (1 m = 147 px) for the bed
const C = {
  poor: { wall: '#8E8A96', panel: '#807C8A', base: '#726E7C', title: '#FF8A7A' },
  mid: { wall: '#4FA59B', panel: '#46958C', base: '#3A857C', title: '#9CF0E4' },
  rich: { wall: '#E2A447', panel: '#D0963C', base: '#C0852E', title: '#7CC8FF' },
}
const TGX = 880, TGH = 195, TGRAD = 90
const tgt = (fy: number) => [TGX, fy - TGH] as [number, number]
const tgR = () => TGRAD

// ------------------------------------------------------------ the bow-aim pose (left arm holds the bow out to the right)
const I = getPose('idle')
// # (the r arm is on screen-right: it holds the bow out; the l hand draws the string back across the chest)
export const AIM: Pose = { ...I, head: 4, lean: 0, expression: 'neutral', r: { sh: -88, el: -4, up: 1, fo: 1, hand: 'fist' }, l: { sh: -132, el: -158, up: 0.92, fo: 0.82, hand: 'open' } }   // # just released: string hand opens by the ear
export const DRAW: Pose = { ...AIM, l: { sh: -140, el: -170, up: 0.92, fo: 0.8, hand: 'fist' } }   // # owner 2026-12-06 (reference): string pulled back to the chin
// # hands: heldPoint gives the right hand; the left hand = the mirrored right hand of the mirrored pose
export const handR = (p: Pose, a: { x: number; y: number; scale: number }) => handOf(p, a)
// # the string hand's anchor while drawing: the chin (reference: bow arm straight at the target, string to the chin)
export const chinOf = (p: Pose, a: { x: number; y: number; scale: number }) => { const fc = faceOf(p, a), ht = headTopOf(p, a); return { x: fc.x - 4 * a.scale, y: fc.y + (fc.y - ht.y) * 0.55 } }
export const handL = (p: Pose, a: { x: number; y: number; scale: number }) => { const m = handOf({ ...p, lean: -p.lean, r: { ...p.l, sh: -p.l.sh, el: -p.l.el } }, a); return { x: 2 * a.x - m.x, y: m.y } }

// ------------------------------------------------------------ shots per floor
// # 90%: a shot every 25 frames, each caught by a bill
const POOR_SHOTS = Array.from({ length: 15 }, (_, i) => YEAR0 + 8 + i * 25)
const CARDS = ['RENT', 'BILLS', 'LOAN', 'CAR', 'FOOD']
// # 9%: a shot every 20 frames, each falls short (that's the savings)
const MID_SHOTS = Array.from({ length: 18 }, (_, i) => YEAR0 + 6 + i * 20)
// # 1%: by hand until the bows are built, then the bows fire on their own
const BOWS = [{ name: 'BUSINESS', x: -0.25, at: sec(4.0) }, { name: 'INVEST', x: 0.35, at: sec(6.4) }, { name: 'ASSETS', x: 0.95, at: sec(8.6) }]
const SLEEP_WALK = [sec(9.4), sec(10.2)]                  // # walks to bed
const HAND_SHOTS = Array.from({ length: 9 }, (_, i) => YEAR0 + 10 + i * 26).filter((t) => t < SLEEP_WALK[0] - 10)
const BOW_SHOTS: [number, number][] = BOWS.flatMap((b, bi) => { const out: [number, number][] = []; for (let t = b.at + 14 + bi * 5; t < WORK_END; t += 15) out.push([t, bi]); return out }).sort((a, b) => a[0] - b[0])
const bowS = (_sc: number) => 1.1
const FLY = 12                                            // # frames an arrow is in the air

// # the 1% money: grows slowly by hand, then fast once the bows shoot (exactly $100K at HIT)
const richCurve = (t: number) => { const u = Math.max(0, Math.min(1, (t - YEAR0) / (HIT - YEAR0))); return 100000 * (Math.exp(2.7 * u) - 1) / (Math.exp(2.7) - 1) }
const richHits = [...HAND_SHOTS, ...BOW_SHOTS.map((s) => s[0])].map((t) => t + FLY).sort((a, b) => a - b)
const richValue = (f: number) => { if (f >= HIT) return 100000; let v = 0; for (const t of richHits) { if (t > f) break; v = richCurve(t) } return Math.min(99000, v) }
const k$ = (v: number) => v >= 1000 ? `$${Math.round(v / 1000)}K` : `$${Math.round(v)}`

// ------------------------------------------------------------ props
export const Arrow: React.FC<{ x: number; y: number; a: number; s?: number; o?: number }> = ({ x, y, a, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <line x1={-70} y1={0} x2={6} y2={0} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <line x1={-70} y1={0} x2={6} y2={0} stroke="#E8D2A6" strokeWidth={3.5} strokeLinecap="round" />
    <path d="M4 -8 L20 0 L4 8 Z" fill="#B8BCC8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-72 0 L-80 -10 L-62 -10 L-56 0 Z M-72 0 L-80 10 L-62 10 L-56 0 Z" fill="#E8473C" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
  </g>
)
// # a hand bow: grip at the front hand, string pulled to the back hand
export const HandBow: React.FC<{ g: { x: number; y: number }; d: { x: number; y: number }; s: number; nock: boolean }> = ({ g, d, s, nock }) => {
  const h = 135 * s, bend = 40 * s
  const top = { x: g.x - bend * 0.6, y: g.y - h }, bot = { x: g.x - bend * 0.6, y: g.y + h }
  const sp = nock ? { x: Math.min(d.x, g.x - 20), y: d.y } : { x: top.x - 4, y: g.y }  // # drawn: to the chin · released: straight
  const aa = Math.atan2(g.y - sp.y, g.x - sp.x) * 180 / Math.PI
  return <g>
    <path d={`M${top.x} ${top.y} Q${g.x + bend} ${g.y} ${bot.x} ${bot.y}`} fill="none" stroke={INK} strokeWidth={13 * s + 4} strokeLinecap="round" />
    <path d={`M${top.x} ${top.y} Q${g.x + bend} ${g.y} ${bot.x} ${bot.y}`} fill="none" stroke="#B5703A" strokeWidth={9 * s + 2} strokeLinecap="round" />
    <path d={`M${top.x} ${top.y} L${sp.x} ${sp.y} L${bot.x} ${bot.y}`} fill="none" stroke="#F4F0E6" strokeWidth={3} />
    {nock && (() => { const L = Math.hypot(g.x + 34 * s - sp.x, g.y - sp.y), k = s * 1.05; return <g transform={`translate(${sp.x} ${sp.y}) rotate(${aa})`}>  {/* # nocked arrow: normal-size head + fletch, shaft from the string past the bow */}
      <line x1={0} y1={0} x2={L} y2={0} stroke={INK} strokeWidth={7 * k} strokeLinecap="round" />
      <line x1={0} y1={0} x2={L} y2={0} stroke="#E8D2A6" strokeWidth={3.5 * k} strokeLinecap="round" />
      <path d={`M${L - 2 * k} ${-8 * k} L${L + 14 * k} 0 L${L - 2 * k} ${8 * k} Z`} fill="#B8BCC8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${2 * k} 0 L${-6 * k} ${-10 * k} L${12 * k} ${-10 * k} L${18 * k} 0 Z M${2 * k} 0 L${-6 * k} ${10 * k} L${12 * k} ${10 * k} L${18 * k} 0 Z`} fill="#E8473C" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    </g> })()}
  </g>
}
// # a bow that shoots by itself: a stand, the bow, a label chip
const AutoBow: React.FC<{ x: number; y: number; s: number; name: string; born: number; f: number; fired: number }> = ({ x, y, s, name, born, f, fired }) => {
  if (f < born) return null
  const k = easeOut(span(f, born, born + 10)), pull = fired >= 0 ? 1 - span(f, fired, fired + 6) : 1
  const gy = y - 120 * s, h = 70 * s, sxp = x - 30 * s * pull - 6
  return <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
    <path d={`M${x - 34 * s} ${y} L${x} ${gy + 20} L${x + 34 * s} ${y}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d={`M${x - 34 * s} ${y} L${x} ${gy + 20} L${x + 34 * s} ${y}`} fill="none" stroke="#7A5A3A" strokeWidth={4.5} strokeLinecap="round" />
    <path d={`M${x - 8} ${gy - h} Q${x + 30 * s} ${gy} ${x - 8} ${gy + h}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <path d={`M${x - 8} ${gy - h} Q${x + 30 * s} ${gy} ${x - 8} ${gy + h}`} fill="none" stroke="#B5703A" strokeWidth={7} strokeLinecap="round" />
    <path d={`M${x - 8} ${gy - h} L${sxp} ${gy} L${x - 8} ${gy + h}`} fill="none" stroke="#F4F0E6" strokeWidth={2.5} />
    {pull > 0.6 && <Arrow x={x + 18} y={gy} a={0} s={0.8} />}
    <g transform={`translate(${x} ${y + 34})`}>
      <rect x={-name.length * 6.9 - 10} y={-16} width={name.length * 13.8 + 20} height={32} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
      <text y={8} textAnchor="middle" fill="#1C1626" style={{ font: '900 20px "Inter"' }}>{name}</text>
    </g>
  </g>
}
// # the target on an easel, with the goal sign above it (reference: white pill, gold rim, dark text)
const Target: React.FC<{ y: number; goal: string; goalPop: number; glow: number; f: number }> = ({ y, goal, goalPop, glow, f }) => {
  const c = tgt(y), r = tgR()
  return <g>
    {[-1, 1].map((d) => <g key={d}>
      <line x1={c[0] + d * 8} y1={c[1]} x2={c[0] + d * r * 0.62} y2={y - 4} stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <line x1={c[0] + d * 8} y1={c[1]} x2={c[0] + d * r * 0.62} y2={y - 4} stroke="#8A5A32" strokeWidth={10} strokeLinecap="round" />
    </g>)}
    {glow > 0 && <circle cx={c[0]} cy={c[1]} r={r * (1.5 + 0.12 * Math.sin(f * 0.4))} fill="#FFE07A" opacity={0.45 * glow} />}
    {[1, 0.8, 0.6, 0.4, 0.2].map((u, i) => <circle key={i} cx={c[0]} cy={c[1]} r={r * u} fill={glow > 0.5 ? (i % 2 ? '#FFF4C0' : '#F6C445') : (i === 4 ? '#F6C445' : i % 2 ? '#FFFFFF' : '#E8473C')} stroke={INK} strokeWidth={i ? 3 : 6} />)}
    <g transform={`translate(${c[0]} ${c[1] - 125}) scale(${goalPop})`}>
      <rect x={-66} y={-26} width={132} height={52} rx={26} fill="#FFFFFF" stroke="#F6C445" strokeWidth={6} />
      <rect x={-66} y={-26} width={132} height={52} rx={26} fill="none" stroke={INK} strokeWidth={2} />
      <text y={12} textAnchor="middle" fill="#1C1626" style={{ font: '900 32px "Inter"' }}>{goal}</text>
    </g>
  </g>
}
// # a bill card that swings into the arrow's path
const BillCard: React.FC<{ x: number; y: number; t: string; s: number; r: number; o: number }> = ({ x, y, t, s, r, o }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-58} y={-30} width={116} height={60} rx={8} fill="#D93A30" stroke={INK} strokeWidth={4} />
    <rect x={-50} y={-22} width={100} height={44} rx={5} fill="none" stroke="#FF9A8A" strokeWidth={2} strokeDasharray="6 4" />
    <text y={11} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 30px "Inter"', letterSpacing: 1 }}>{t}</text>
  </g>
)
// # the money counter (reference: big outlined number at x 595, on the label's line, no box)
const Counter: React.FC<{ y: number; v: string; col: string; pop: number }> = ({ y, v, col, pop }) => (
  <g transform={`translate(595 ${y - FH + 74}) scale(${pop})`}>
    <text x={0} y={0} fill={col} stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 66px "Inter"' }}>{v}</text>
  </g>
)
// # the floor label (reference: big "90%" at x 50, then a white rounded label pill with dark words, clear gap)
const FloorLabel: React.FC<{ y: number; pc: string; t: string; col: string }> = ({ y, pc, t, col }) => {
  const B = 70, fs = 28, top = y - FH
  const wB = [...pc].reduce((w, ch) => w + (ch === '%' ? 0.95 : 0.68), 0) * B
  const px = 50 + wB + 26, pw = t.length * fs * 0.64 + 34
  return <g>
    <text x={50} y={top + 74} fill={col} stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: `900 ${B}px "Inter"` }}>{pc}</text>
    <rect x={px} y={top + 26} width={pw} height={50} rx={25} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <text x={px + pw / 2} y={top + 61} textAnchor="middle" fill="#1C1626" style={{ font: `900 ${fs}px "Inter"` }}>{t}</text>
  </g>
}
// # one floor's wall: flat panels + skirting, like the reference
const FloorWall: React.FC<{ y: number; c: typeof C.poor }> = ({ y, c }) => <g>
  <rect x={0} y={y - FH} width={1080} height={FH} fill={c.wall} />
  {Array.from({ length: 10 }, (_, k) => <line key={k} x1={54 + k * 108} y1={y - FH} x2={54 + k * 108} y2={y - 40} stroke={c.panel} strokeWidth={4} />)}
  <rect x={0} y={y - 40} width={1080} height={40} fill={c.base} />
  <line x1={0} y1={y - 40} x2={1080} y2={y - 40} stroke={INK} strokeWidth={4} />
  <rect x={0} y={y} width={1080} height={22} fill="#2E2838" />                    {/* # the shelf between floors */}
  <line x1={0} y1={y + 3} x2={1080} y2={y + 3} stroke="#6A6078" strokeWidth={4} />
</g>
// # an arrow's flight from (a) to (b) with a little arc; returns the point + angle
export const flight = (a: number[], b: number[], u: number, arc: number) => {
  const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * arc
  const dx = b[0] - a[0], dy = (b[1] - a[1]) - Math.cos(Math.PI * u) * Math.PI * arc
  return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI }
}
// # where stuck arrow i sits in the target (stable spread around the centre)
const stuck = (i: number, r: number, tight: number) => { const ang = i * 2.399, d = r * tight * Math.sqrt(((i * 37) % 11) / 11); return [Math.cos(ang) * d, Math.sin(ang) * d] }

// ------------------------------------------------------------ acting
const shotKeys = (shots: number[], face: (t: number) => Pose['expression']): Key[] => {
  const keys: Key[] = [[0, { ...DRAW, expression: face(0) }]]   // # reference: bow drawn from the first frame
  for (const t of shots) { keys.push([t - 10, { ...DRAW, expression: face(t) }]); keys.push([t, { ...AIM, expression: face(t) }]) }
  return keys
}
const POOR_KEYS: Key[] = [...shotKeys(POOR_SHOTS, (t) => t > yearAt(3) ? 'worried' : 'neutral'), [WORK_END, getPose('shrug'), 'worried']]
const MID_KEYS: Key[] = [...shotKeys(MID_SHOTS, (t) => t > yearAt(4) ? 'worried' : 'neutral'), [WORK_END, getPose('scratchHead'), 'worried']]
const RICH_KEYS: Key[] = (() => {
  const k = shotKeys(HAND_SHOTS, () => 'neutral')
  BOWS.forEach((b) => { k.push([b.at - 8, getPose('present'), 'smiling']); k.push([b.at + 18, getPose('thumbsUp'), 'smug']) })
  k.sort((a, b) => a[0] - b[0])
  return k
})()
const SLEEPP = { ...I, expression: 'smiling' as const }

// ============================================================ the scene
export const GoalScene: React.FC<{ f: number }> = ({ f }) => {
  const yr = yearOf(f)
  const fly: React.ReactNode[] = []

  // ---------- people
  const poorAt = atP(170, Y_POOR), midAt = atP(170, Y_MID)             // # reference: archers at x 170
  const poorPose = act(f, POOR_KEYS), midPose = act(f, MID_KEYS)
  const walk = walking(f, SLEEP_WALK[0], SLEEP_WALK[1], 250, 205, 'smiling')
  const richAt = atP(walk.x, Y_RICH)
  const richPose = walk.pose ?? act(f, RICH_KEYS)
  const asleep = f >= SLEEP_WALK[1] + 4
  const bedK = easeInOut(span(f, SLEEP_WALK[1], SLEEP_WALK[1] + 8))

  // ---------- bows in hand (only while aiming)
  const aiming = (p: Pose) => p.r.sh < -60 && p.r.sh > -120 && p.l.sh < -30 && f < WORK_END
  const bowOf = (p: Pose, a: typeof poorAt, shots: number[]) => {
    if (!aiming(p)) return null
    const nextShot = shots.find((t) => t > f - 2)
    const nock = nextShot !== undefined && f >= nextShot - 12 && f < nextShot
    return <HandBow g={handR(p, a)} d={chinOf(p, a)} s={a.scale * 1.15} nock={nock || f < YEAR0 + 4} />
  }

  // ---------- 90%: every arrow caught by a bill
  const poorBow = handR(poorPose, poorAt), pT = tgt(Y_POOR)
  POOR_SHOTS.forEach((t, i) => {
    const catchX = lerp(poorBow.x, pT[0], 0.5), catchY = lerp(poorBow.y, pT[1], 0.5) - 26
    const card = CARDS[i % CARDS.length]
    // # the card swings down into the path, the arrow sticks in it, both drop away
    if (f >= t - 4 && f < t + 34) {
      const inU = easeOut(span(f, t - 4, t + 4)), drop = easeInOut(span(f, t + 16, t + 34))
      fly.push(<g key={'pc' + i}>
        <BillCard x={catchX} y={catchY - (1 - inU) * 150 + drop * 140} t={card} s={0.95 * poorAt.scale / 0.5} r={(1 - inU) * -25 + drop * 30} o={1 - drop} />
        {f >= t + 7 && <Arrow x={catchX - 40 + drop * 0} y={catchY + drop * 140} a={drop * 30} s={0.9} o={1 - drop} />}
      </g>)
    }
    if (f >= t && f < t + 7) { const p = flight([poorBow.x, poorBow.y], [catchX - 40, catchY], (f - t) / 7, 10); fly.push(<Arrow key={'pa' + i} x={p.x} y={p.y} a={p.a} />) }
  })

  // ---------- 9%: arrows fall short, pile up on the floor before the target
  const midBow = handR(midPose, midAt)
  const midLand = (i: number) => [480 + ((i * 7) % 5) * 36, Y_MID - 10] as [number, number]   // # reference: the pile at x 480…660
  let midPile = 0
  MID_SHOTS.forEach((t, i) => {
    if (f >= t && f < t + FLY + 2) { const end = midLand(i), p = flight([midBow.x, midBow.y], end, (f - t) / (FLY + 2), 120); fly.push(<Arrow key={'ma' + i} x={p.x} y={p.y} a={p.a} />) }
    if (f >= t + FLY + 2) midPile = i + 1
  })
  const saved = midPile * 5000 * (5 * 15 / (MID_SHOTS.length * 5))      // # 18 shots → $75K

  // ---------- 1%: hand shots + bow shots into the target
  const rT = tgt(Y_RICH), r = tgR()
  const richBow = handR(richPose, richAt)
  const bowPos = (bi: number) => [[455, 585, 715][bi], Y_RICH - 36] as [number, number]   // # reference: stands at x 470 / 580 / 700, labels on the floor line
  let stuckN = 0
  const lastFired = BOWS.map(() => -1)
  HAND_SHOTS.forEach((t, i) => {
    if (f >= t && f < t + FLY) { const p = flight([richBow.x, richBow.y], [rT[0] + stuck(i, r, 0.5)[0] - 20, rT[1] + stuck(i, r, 0.5)[1]], (f - t) / FLY, 20); fly.push(<Arrow key={'ra' + i} x={p.x} y={p.y} a={p.a} />) }
    if (f >= t + FLY) stuckN++
  })
  BOW_SHOTS.forEach(([t, bi], i) => {
    if (f >= t) lastFired[bi] = t
    const b = bowPos(bi), from = [b[0] + 18, b[1] - 120 * bowS(richAt.scale)]
    const n = HAND_SHOTS.length + i
    if (f >= t && f < t + FLY) { const p = flight(from, [rT[0] + stuck(n, r, 0.45)[0] - 20, rT[1] + stuck(n, r, 0.45)[1]], (f - t) / FLY, 14); fly.push(<Arrow key={'rb' + i} x={p.x} y={p.y} a={p.a} />) }
    if (f >= t + FLY) stuckN++
  })
  const richV = richValue(f)
  const glow = easeOut(span(f, HIT, HIT + 10))

  // ---------- header
  const titleK = f < sec(1.2) ? 1 : 0
  const yearPop = yr >= 1 ? 1 + 0.15 * (1 - span(f, yearAt(yr), yearAt(yr) + 8)) : 1

  return (
    <g>
      {/* ================= the set, flat like the reference */}
      <rect width={1080} height={1920} fill="#3A3E4A" />
      <rect x={0} y={0} width={1080} height={230} fill="#4A4E5C" />                    {/* # ceiling wall */}
      {Array.from({ length: 10 }, (_, k) => <line key={'cw' + k} x1={54 + k * 108} y1={0} x2={54 + k * 108} y2={230} stroke="#42465A" strokeWidth={4} />)}
      {[178, 534, 886].map((x) => <g key={'lamp' + x}>
        <line x1={x} y1={0} x2={x} y2={50} stroke={INK} strokeWidth={5} />
        <path d={`M${x - 22} 50 L${x + 22} 50 L${x + 48} 90 L${x - 48} 90 Z`} fill="#3A3E52" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={x} cy={93} r={13} fill="#FFE8A8" stroke={INK} strokeWidth={3} />
      </g>)}
      <FloorWall y={Y_POOR} c={C.poor} /><FloorWall y={Y_MID} c={C.mid} /><FloorWall y={Y_RICH} c={C.rich} />
      {/* # floor tiles under the building */}
      <rect x={0} y={Y_RICH + 22} width={1080} height={1920 - Y_RICH - 22} fill="#4A4E5C" />
      {Array.from({ length: 6 }, (_, k) => <line key={'th' + k} x1={0} y1={Y_RICH + 60 + k * k * 9 + k * 40} x2={1080} y2={Y_RICH + 60 + k * k * 9 + k * 40} stroke="#3A3E4A" strokeWidth={4} />)}
      {Array.from({ length: 13 }, (_, k) => <line key={'tv' + k} x1={540 + (k - 6) * 90} y1={Y_RICH + 22} x2={540 + (k - 6) * 190} y2={1920} stroke="#3A3E4A" strokeWidth={4} />)}
      <FloorLabel y={Y_POOR} pc="90%" t="JOB ONLY" col={C.poor.title} />
      <FloorLabel y={Y_MID} pc="9%" t="JOB + SAVINGS" col={C.mid.title} />
      <FloorLabel y={Y_RICH} pc="1%" t="BUSINESS + INVEST" col={C.rich.title} />

      {/* ================= targets */}
      <Target y={Y_POOR} goal="$100K" goalPop={1} glow={0} f={f} />
      <Target y={Y_MID} goal="$100K" goalPop={1} glow={0} f={f} />  {/* # owner 2026-12-06: the goal stays $100K, as in the reference */}
      <Target y={Y_RICH} goal="$100K" goalPop={1} glow={glow} f={f} />
      {/* # arrows stuck in the 1% target */}
      {Array.from({ length: Math.min(stuckN, 26) }, (_, i) => { const j = stuckN - 1 - i, q = stuck(j, r, j < HAND_SHOTS.length ? 0.5 : 0.45); return <Arrow key={'st' + j} x={rT[0] + q[0] - 14} y={rT[1] + q[1]} a={(j % 5 - 2) * 3} s={0.85} /> })}
      {/* # the 9% pile of short arrows */}
      {Array.from({ length: midPile }, (_, i) => { const q = midLand(i); return <Arrow key={'mp' + i} x={q[0]} y={q[1] - 4 - Math.floor(i / 5) * 5} a={8 + (i % 3) * 6} s={0.85} /> })}

      {/* ================= 1% floor: bed + bows */}
      {(() => { const FC = { ...FCAM, cy: Y_RICH }, bx = (202 - 540) / 147; return asleep   // # reference: bed at x 35…370
        ? <Bed c={FC} x={bx} y={0} z={0} w={2.28} sheet="#4A7AE0" frame="#5A3A28" who="investor" pose={SLEEPP} f={f} scale={CS} seed={5} />
        : <Bed c={FC} x={bx} y={0} z={0} w={2.28} sheet="#4A7AE0" frame="#5A3A28" f={f} scale={CS} /> })()}
      {asleep && [0, 1, 2].map((j) => { const u = ((f / 30 + j * 0.45) % 1.35) / 1.35; return <text key={'z' + j} x={110 + u * 40 + j * 12} y={Y_RICH - 230 - u * 90} fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={1 - u} style={{ font: `900 ${30 + j * 9}px "Inter"` }}>z</text> })}
      {BOWS.map((b, bi) => { const q = bowPos(bi); return <AutoBow key={bi} x={q[0]} y={q[1]} s={bowS(richAt.scale)} name={b.name} born={b.at} f={f} fired={lastFired[bi]} /> })}

      {/* ================= people */}
      <Cast who="buyer" pose={poorPose} at={poorAt} f={f} seed={2} />
      {bowOf(poorPose, poorAt, POOR_SHOTS)}
      <Cast who="hero" pose={midPose} at={midAt} f={f} seed={1} />
      {bowOf(midPose, midAt, MID_SHOTS)}
      {!asleep && <g opacity={1 - bedK}><Cast who="investor" pose={richPose} at={richAt} f={f} seed={5} flip={walk.pose !== null && walk.flip}   /* # owner 2026-12-06: was mirrored all along → "shooting backwards" */ />{!walk.pose && bowOf(richPose, richAt, HAND_SHOTS)}</g>}

      {/* ================= counters (on top of the people: bow tips never hide the numbers) */}
      <Counter y={Y_POOR} v="$0" col="#FF6A5A" pop={1} />
      <Counter y={Y_MID} v={k$(saved)} col="#FFFFFF" pop={1} />
      <Counter y={Y_RICH} v={k$(richV)} col="#7CFF9E" pop={f >= HIT ? 1 + 0.2 * (1 - span(f, HIT, HIT + 10)) : 1} />

      {fly}
      {/* # tags: inflation moves the 9% goal; the gold burst at $100K */}
      {[2, 3, 4, 5].map((k) => { const q = midLand(0); return <MoneyTag key={k} f={f} a={yearAt(k)} x={q[0]} y={q[1] - 60} text="INFLATION +5%" fs={32} life={40} /> })}
      {f >= HIT && f < HIT + 40 && Array.from({ length: 14 }, (_, i) => { const u = (f - HIT) / 40, ang = (i / 14) * Math.PI * 2; return <Coin key={i} x={rT[0] + Math.cos(ang) * u * 220} y={rT[1] + Math.sin(ang) * u * 220 + u * u * 120} s={0.9} tilt={Math.cos((f - HIT) * 0.6 + i)} /> })}
      <MoneyTag f={f} a={HIT} x={rT[0] - 250} y={rT[1] - 20} text="GOAL HIT!" good fs={40} life={60} />

      {/* ================= words (reference): YEAR tag top-right of the top floor; the title over the top floor at the start (outlined, no box) */}
      {yr >= 1 && titleK === 0 && <g transform={`translate(935 ${Y_POOR - FH + 34}) scale(${yearPop})`}>
        <rect x={-74} y={-24} width={148} height={48} rx={24} fill="#F6C445" stroke={INK} strokeWidth={4} />
        <text y={12} textAnchor="middle" fill="#1C1626" style={{ font: '900 32px "Inter"', letterSpacing: 1 }}>YEAR {yr}</text>
      </g>}
      {titleK > 0 && <g>
        <text x={562} y={392} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={11} paintOrder="stroke" style={{ font: '900 46px "Inter"' }}>SAME SALARY.</text>
        <text x={562} y={450} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={11} paintOrder="stroke" style={{ font: '900 46px "Inter"' }}>SAME $100K GOAL.</text>
      </g>}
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
      <text x={540} y={760} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>A salary alone</text>
      <text x={540} y={846} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>won't hit the goal.</text>
    </g>
    <g opacity={l2} transform={`translate(0 ${(1 - l2) * 30})`}>
      <text x={540} y={990} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>Build income that</text>
      <text x={540} y={1076} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>works while you sleep.</text>
    </g>
    <text x={540} y={1260} textAnchor="middle" fill="#CFC6DE" opacity={cta} style={{ font: '700 44px "Inter"' }}>Follow for more valuable insights.</text>
  </g>
}

export const GoalLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, GL_FRAMES - 1)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <GoalScene f={Math.min(f, WORK_END + 20)} />   {/* # exact reference layout: no extra shift */}
      <EndCard f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><GoalScene f={0} /></g>}
    </svg>
  )
}
