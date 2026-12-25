// ============================================================
// LOOP SHORT — "SAME $300 A MONTH. DIFFERENT START." (2026-12-15, YOU vs YOUR FRIEND)
// Both have $300 a month. Age 25 → 65, example at 7% a year (monthly compounding):
//   FRIEND (buyerHome, upstairs): "LATER…" — spends it, shopping bags pile up (SPENT $36,000),
//          at 35 "OK, NOW!" walks to the jar and starts → $365,991 at 65 (put in $108,000)
//   YOU    (heroHome, downstairs): a note in the jar every month from 25 → $787,444 (put in $144,000)
// The jar fills in a straight line (what you PUT IN); the cash pile beside it grows the
// way compounding does: slow, then fast. The 10-year head start = +$421,453.
// Still: npx remotion still art/index.tsx StartLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut } from '../kit'
import { INK, LW } from '../pizzafilm/toon'
import { Cast, act, walking, handOf, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'
import {
  sec, scr, at, Y_YOU, Y_FR, ZP, Building, Counter, CashPile, Couch, Phone, Win, Frame, Shelf, Rug, FloorLamp, Plant,
  Bubble, MoneyTag, Bill, LoopHud, EndCard, LoopFrame, money, type RoomCol,
} from './common'

// ------------------------------------------------------------ time: age 25 → 65
const AGE0 = sec(1.2), AGE_END = AGE0 + sec(11.0)           // # 40 years in 11 s
const FREEZE = AGE_END + 45
const ageOf = (f: number) => 25 + 40 * span(f, AGE0, AGE_END)
const fAge = (a: number) => Math.round(AGE0 + ((a - 25) / 40) * (AGE_END - AGE0))
const START = fAge(35)                                       // # the friend walks to the jar at 35
const WALK = 22
const DROP = 16                                              // # a note into the jar every 16 frames

// ------------------------------------------------------------ money: $300 a month at 7% a year
const R = 0.07 / 12
const fv = (months: number) => months <= 0 ? 0 : 300 * ((1 + R) ** months - 1) / R
const worthYou = (f: number) => fv((ageOf(f) - 25) * 12)
const worthFr = (f: number) => fv((ageOf(f) - 35) * 12)
const spentFr = (f: number) => Math.min(10, Math.max(0, ageOf(f) - 25)) * 3600

// ------------------------------------------------------------ rooms
const C: [RoomCol, RoomCol] = [
  { wall: '#C07A48', wallS: '#9E6034', wallD: '#B06E3E', floor: '#4E3018', title: '#FFD8A8' },   // # friend: warm, late
  { wall: '#3E9E7A', wallS: '#2E7E60', wallD: '#36906E', floor: '#18483A', title: '#A8FFE0' },   // # you: fresh green
]
const STAND_X = -0.4, JAR_X = 0.3, PILE_X = 1.3, COUCH_X = -1.05

// ------------------------------------------------------------ props
// # a big glass jar on the floor; fill 0…1 = how much has been PUT IN (a straight line)
const Jar: React.FC<{ y: number; fill: number }> = ({ y, fill }) => {
  const b = scr([JAR_X, y, 0.55]), t = scr([JAR_X, y - 0.85, 0.55]), w = 132, h = b[1] - t[1]
  const fh = (h - 28) * Math.min(1, Math.max(0, fill))
  return <g>
    <ellipse cx={b[0]} cy={b[1]} rx={w / 2 + 6} ry={10} fill="#00000030" />
    <rect x={b[0] - w / 2} y={t[1] + 20} width={w} height={h - 20} rx={24} fill="#DDEFF4" opacity={0.4} stroke={INK} strokeWidth={LW} />
    {fh > 2 && <g>
      <rect x={b[0] - w / 2 + 9} y={b[1] - 7 - fh} width={w - 18} height={fh} rx={12} fill="#6CC47A" stroke={INK} strokeWidth={3} />
      {Array.from({ length: Math.floor(fh / 16) }, (_, k) => <line key={k} x1={b[0] - w / 2 + 16} x2={b[0] + w / 2 - 16} y1={b[1] - 15 - k * 16} y2={b[1] - 15 - k * 16} stroke="#3E8E4A" strokeWidth={3} />)}
    </g>}
    <rect x={b[0] - w / 2 + 16} y={t[1] + 32} width={14} height={h - 60} rx={7} fill="#FFFFFF" opacity={0.45} />
    <rect x={b[0] - w / 2 + 10} y={t[1]} width={w - 20} height={24} rx={6} fill="#8A6A4A" stroke={INK} strokeWidth={4} />
    <rect x={b[0] - 58} y={t[1] + 48} width={116} height={36} rx={6} fill="#FFF8E6" stroke={INK} strokeWidth={3} />
    <text x={b[0]} y={t[1] + 74} textAnchor="middle" fill="#2A1A10" style={{ font: '900 20px "Inter"' }}>$300/MO</text>
  </g>
}
// # shopping bags piling up along the friend's back wall (the $300 spent on stuff)
const Bags: React.FC<{ n: number }> = ({ n }) => {
  const cols = ['#E8473C', '#2B8FE0', '#F6C445', '#8A5AC8', '#3EB07A', '#FF8A3D']
  const k0 = Math.floor(n), part = n - k0
  return <g>{Array.from({ length: Math.min(10, k0 + (part > 0.05 ? 1 : 0)) }, (_, k) => {
    const q = scr([0.75 + (k % 5) * 0.28, Y_FR, 1.05 - Math.floor(k / 5) * 0.2]), c = cols[k % cols.length]
    const drop = k === k0 ? (1 - easeOut(part)) * 60 : 0
    return <g key={k} transform={`translate(${q[0]} ${q[1] - drop})`} opacity={k === k0 ? easeOut(part) : 1}>
      <path d="M-16 -64 Q0 -90 16 -64" fill="none" stroke={INK} strokeWidth={4} />
      <rect x={-31} y={-64} width={62} height={64} rx={5} fill={c} stroke={INK} strokeWidth={3.5} />
      <rect x={-31} y={-64} width={62} height={10} fill="#FFFFFF" opacity={0.3} />
      <text x={0} y={-20} textAnchor="middle" fill="#FFFFFF" opacity={0.85} style={{ font: '900 26px "Inter"' }}>{['%', '$', '★'][k % 3]}</text>
    </g>
  })}</g>
}
// # "SALE" neon on the friend's wall: flashes while he shops, switches off at 35
const SaleNeon: React.FC<{ f: number }> = ({ f }) => {
  const q = scr([1.2, Y_FR - 1.5, 1.19]), lit = f < START && Math.floor(f / 10) % 3 !== 0
  return <g transform={`translate(${q[0]} ${q[1]}) rotate(-4)`}>
    <rect x={-92} y={-38} width={184} height={76} rx={14} fill="#2A1A2E" stroke={INK} strokeWidth={4} />
    <text y={18} textAnchor="middle" fill={lit ? '#FF5AA8' : '#6A4A5E'} style={{ font: '900 52px "Inter"', letterSpacing: 4 }}>SALE</text>
    {lit && <rect x={-92} y={-38} width={184} height={76} rx={14} fill="none" stroke="#FF5AA8" strokeWidth={3} opacity={0.6} />}
  </g>
}

// ------------------------------------------------------------ acting
const SITP = getPose('sit')
const seat = (p: Pose): Pose => ({ ...p, rl: SITP.rl, ll: SITP.ll })
const PHONE = { ...seat(getPose('hold')), head: 12 }, PHONE_B: Pose = { ...PHONE, head: 16 }
const drops = (from: number): Key[] => [[from, 'offer', 'smiling', 'idle', DROP]]
const YOU_KEYS: Key[] = [[0, 'idle', 'smiling'], ...drops(AGE0), [AGE_END, 'celebrate', 'smiling']]
const FR_KEYS: Key[] = [
  [0, PHONE, 'smiling', PHONE_B, 30], [fAge(32), PHONE, 'neutral', PHONE_B, 26], [START - 14, seat(getPose('fistPump')), 'smiling'],
  ...drops(START + WALK), [AGE_END, 'shock', 'shocked'], [AGE_END + 26, 'facepalm', 'worried'],
]

// ============================================================ the scene
const Scene: React.FC<{ f: number }> = ({ f }) => {
  const age = ageOf(f), a5 = Math.floor(age / 5) * 5
  const pop = f >= AGE0 ? 1 + 0.15 * (1 - span(f, fAge(a5), fAge(a5) + 8)) : 1
  const titleK = f < AGE0 ? 1 : 0
  const wY = worthYou(f), wF = worthFr(f)
  const endPop = f >= AGE_END && f < AGE_END + 12 ? 1.14 : 1

  // # a note flying from the hand into the jar, once per DROP after `from`
  const Drop = ({ y, from, hand }: { y: number; from: number; hand: { x: number; y: number } }) => {
    if (f < from || f >= AGE_END) return null
    const u = ((f - from) % DROP) / DROP
    if (u > 0.62) return null
    const top = scr([JAR_X, y - 0.9, 0.55]), v = u / 0.62
    return <Bill x={hand.x + (top[0] - hand.x) * easeOut(v)} y={hand.y + (top[1] + 26 - hand.y) * v * v - Math.sin(v * Math.PI) * 50} s={0.6} r={v * 120} />
  }

  // ---------- friend: couch → jar at 35
  const wk = walking(f, START, START + WALK, COUCH_X, STAND_X, 'smiling')
  const onCouch = f < START
  const fAt = wk.pose ? at(wk.x, Y_FR, ZP) : onCouch ? at(COUCH_X, Y_FR, 0.6) : at(STAND_X, Y_FR, ZP)
  const fPose = wk.pose ?? act(f, FR_KEYS), fHand = handOf(fPose, fAt)
  // ---------- you
  const yAt = at(STAND_X, Y_YOU, ZP), yPose = act(f, YOU_KEYS), yHand = handOf(yPose, yAt)

  return (
    <Building cols={C} names={['FRIEND · STARTS AT 35', 'YOU · START AT 25']}>
      <Counter y={Y_FR} label={onCouch ? 'SPENT ON STUFF' : 'INVESTED, NOW WORTH'} v={onCouch ? money(spentFr(f)) : money(wF)} col={onCouch ? '#FF8A9A' : '#FFE27A'}
        sub={onCouch ? 'INVESTED: $0' : `PUT IN ${money(Math.max(0, age - 35) * 3600)}`} pop={endPop} />
      <Counter y={Y_YOU} label="INVESTED, NOW WORTH" v={money(wY)} col="#7CFF9E" sub={`PUT IN ${money((age - 25) * 3600)}`} pop={endPop} />

      {/* ================= FRIEND floor: dusk window, SALE neon, couch, bags, then the jar */}
      <Win y={Y_FR} x0={-1.6} sky="dusk" />
      <Frame y={Y_FR} x0={-0.55} x1={-0.15} y0={-1.95} y1={-1.5} art="#F6C445" />
      <SaleNeon f={f} />
      <Rug x={-0.6} y={Y_FR} w={2.2} col="#B85A3A" edge="#8A3A22" />
      <Bags n={span(f, AGE0, START) * 10} />
      <Couch x={COUCH_X} y={Y_FR} part="back" col={['#6A8AC8', '#5674B0', '#46609A']} />
      {onCouch && !wk.pose && <Cast who="buyerHome" pose={fPose} at={fAt} f={f} seed={2} shadow={false} />}
      <Couch x={COUCH_X} y={Y_FR} part="front" col={['#6A8AC8', '#5674B0', '#46609A']} />
      {onCouch && <Phone x={fHand.x} y={fHand.y - 10} s={fAt.scale / 0.5} f={f + 5} />}
      {f >= START - 10 && <g opacity={easeOut(span(f, START - 10, START))}><Jar y={Y_FR} fill={Math.max(0, age - 35) / 40} /></g>}
      <CashPile x={scr([PILE_X, 0, 0.3])[0]} y={scr([PILE_X, Y_FR, 0.3])[1]} n={wF / 40000} cols={4} s={0.9} />
      {!onCouch && <Cast who="buyerHome" pose={fPose} at={fAt} f={f} seed={2} flip={wk.pose ? wk.flip : false} />}
      <Drop y={Y_FR} from={START + WALK} hand={fHand} />

      {/* ================= YOU floor: day window, plant, lamp, jar, pile */}
      <Win y={Y_YOU} x0={-1.6} sky="day" />
      <Frame y={Y_YOU} x0={-0.55} x1={-0.15} y0={-1.95} y1={-1.5} art="#8FD0F0" />
      <Shelf y={Y_YOU} x0={0.75} x1={1.85} h={-1.45} items={['books', 'cup', 'clock']} />
      <Rug x={-0.4} y={Y_YOU} w={2.4} col="#2E8E6E" edge="#1E6A52" />
      <FloorLamp x={-1.95} y={Y_YOU} />
      <Plant x={-1.3} y={Y_YOU} />
      <Jar y={Y_YOU} fill={(age - 25) / 40} />
      <CashPile x={scr([PILE_X, 0, 0.3])[0]} y={scr([PILE_X, Y_YOU, 0.3])[1]} n={wY / 40000} cols={4} s={0.9} />
      <Cast who="heroHome" pose={yPose} at={yAt} f={f} seed={1} />
      <Drop y={Y_YOU} from={AGE0} hand={yHand} />

      {/* ================= bubbles + tags */}
      {(() => { const q = scr([COUCH_X + 0.55, Y_FR - 1.62, 0.6]); return <>
        <Bubble f={f} a={fAge(26)} b={fAge(29)} x={q[0]} y={q[1]} text="LATER…" fs={38} />
        <Bubble f={f} a={fAge(30)} b={fAge(33)} x={q[0] + 30} y={q[1]} text="I'M STILL YOUNG!" fs={36} jig={2} />
        <Bubble f={f} a={START - 6} b={START + 24} x={q[0] + 60} y={q[1]} text="OK, NOW!" fs={38} jig={-2} />
      </> })()}
      {(() => { const q = scr([STAND_X - 0.6, Y_FR - 1.85, 0.6]); return <Bubble f={f} a={AGE_END + 4} b={FREEZE} x={q[0]} y={q[1]} text="WAIT… HOW?!" fs={38} jig={2} /> })()}
      {[35, 45, 55].map((a) => <MoneyTag key={a} f={f} a={fAge(a)} x={scr([PILE_X - 0.1, 0, 0])[0]} y={scr([0, Y_YOU - 1.25, 0.4])[1]} text={`AGE ${a}: ${money(fv((a - 25) * 12))}`} good fs={32} life={42} />)}
      <MoneyTag f={f} a={AGE_END + 2} x={scr([PILE_X - 0.3, 0, 0])[0]} y={scr([0, Y_YOU - 1.3, 0.4])[1]} text="+$421K MORE" good fs={40} life={70} />

      {/* ================= header: title card, then the AGE pill */}
      <LoopHud l1="SAME $300 A MONTH." l2="DIFFERENT START." titleK={titleK} yr={0} ny={0} pop={pop} sub="EXAMPLE: 7% A YEAR" pill={`AGE ${Math.min(65, Math.floor(age))}`} />
    </Building>
  )
}

export const StartLoop: React.FC = () => {
  const f = useCurrentFrame()
  return <LoopFrame f={f} freeze={FREEZE} Scene={Scene}
    card={<EndCard f={f} l1="Starting 10 years later" l2="cost $421,000." note="Example: $300 a month at 7% a year, from 25 or 35 to 65." />} />
}
