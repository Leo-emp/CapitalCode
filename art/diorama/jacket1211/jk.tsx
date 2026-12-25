// ============================================================
// STORY SHORT — "Same Jacket, Different Sacrifice" (owner script 2026-12-11, job 20261211-2039), 9:16, ~83 s.
// Two people, one $200 jacket: person one (look roomie2, a barista on $25 an hour) buys it on the spot; person two
// (look guest, a designer on $50 an hour) checks the tag and walks away. Then the twist (8 hours vs 4 hours), then
// YOU (our usual hero) and the things you buy without a second thought, ending on "pay with hours of your life".
// Direction = the owner's approved story refs (buffet 11-19, plane ticket 12-05): flat vector, warm sets, one big subject,
// still cameras with gentle pushes, every action on its spoken word, hero NOT in every shot (12-10 rule), wide opener.
// Motif: the HOURGLASS (time) — never the wall-clock/red-workday look of the 12-09 hourly-pay reel.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, LightPool, BigHand, handOf, seatAt, type At } from '../story/kit'
import {
  SW, SH, INK, CREAM, TERRA, TERRA2, SAGE, SAGE2, GOLD, GOLD2, TEAL, TEAL2, RED, GREEN, PLUM, CORAL, TAN, TAN2, LILAC,
  Grad, Glow, BB, IN, rnd, Cloud, Pendant, Plant, Picture, WoodFloor, Jacket, Tag, Hourglass, Clock, Bill, Coin, Box, Shoe, Drone, Cal, Scale,
  Street, Store, Cafe, CafeCounter, Studio, StudioDesk, NightMall, KitchenNight, KTable, Office, Train, Cubicles, Living, Closet, Storage,
} from './sets'

// ------------------------------------------------------------ timing helpers (30 fps; everything keyed to cue frames)
const P = (x: number, y: number, s = 0.95): At => ({ x, y, scale: s })
const e = (f: number, a: number, d: number) => clamp01((f - a) / Math.max(1, d))
const sm = (t: number) => t * t * (3 - 2 * t)
const es = (f: number, a: number, d: number) => sm(e(f, a, d))
const pop = (f: number, a: number, d = 10) => { const t = e(f, a, d); return 1 - (1 - t) * (1 - t) }
const spring = (f: number, a: number, d = 14) => { const t = e(f, a, d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
// # walk cycle counted from the cue the walk starts on (never from the bare frame counter)
const walkStep = (t: number) => (Math.floor(t / 8) % 2 ? 'walkA' : 'walkB')
// # a decaying wobble after a cue (scales settling, straps swinging)
const wobble = (f: number, a: number, amp: number, d = 40) => { const t = e(f, a, d); return t <= 0 || t >= 1 ? 0 : amp * (1 - t) * Math.sin((f - a) * 0.45) }

// # alive acting (owner refs): calm poses keep small gestures every ~0.7 s, timed from the cue keys
const CALM = new Set(['idle', 'present', 'talk', 'confident', 'relax', 'lookFar', 'thumbsUp'])
const GEST = ['talk', 'nodA', 'explain', 'present', 'nodB', 'confident']
type K = [number, string, string]
const act2 = (f: number, keys: K[], seed = 0, every = 21) => {
  const out: K[] = []
  keys.forEach((k, i) => {
    out.push(k)
    if (!CALM.has(k[1])) return
    const next = keys[i + 1]?.[0] ?? k[0] + 150
    let j = 0
    for (let t = k[0] + every; t < next - 10; t += every, j++) out.push([t, j % 2 ? k[1] : GEST[(i + j + seed) % GEST.length], k[2]])
  })
  return act(f, out as Parameters<typeof act>[1])
}
const ONE = 'roomie2', TWO = 'guest' // # person one (mustard sweater, cap) / person two (violet coat)

// ------------------------------------------------------------ small props for this story
const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 150 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
const Bag: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = SAGE, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30 -40 Q-30 -90 0 -90 Q30 -90 30 -40" stroke={INK} strokeWidth={6} fill="none" />
    <path d="M-70 -40 H70 L80 110 H-80 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <text y={44} textAnchor="middle" fill="#FFFFFF" style={BB(30, 3)}>T&CO</text>
  </g>
)
const Envelope: React.FC<{ x: number; y: number; s?: number; lock?: number }> = ({ x, y, s = 1, lock = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-76} width={240} height={152} rx={12} fill="#FFF6DD" stroke={INK} strokeWidth={6} />
    <path d="M-120 -76 L0 14 L120 -76" fill="none" stroke={INK} strokeWidth={6} />
    <circle cy={14} r={26} fill={RED} stroke={INK} strokeWidth={4} />
    <text x={-100} y={60} fill={INK} style={BB(30, 3)}>PAYSLIP</text>
    {lock > 0 && <g transform={`translate(90 46) scale(${lock})`}><path d="M-22 0 V-22 Q-22 -46 0 -46 Q22 -46 22 -22 V0" stroke={INK} strokeWidth={9} fill="none" /><rect x={-34} y={-6} width={68} height={56} rx={10} fill={GOLD} stroke={INK} strokeWidth={5} /></g>}
  </g>
)
const Bubble: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-90} cy={190} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={-60} cy={150} r={22} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={170} ry={130} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {children}
  </g>
)
const Heart: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path d="M0 -20 C-30 -60 -70 -10 0 40 C70 -10 30 -60 0 -20 Z" fill={RED} stroke={INK} strokeWidth={4} transform={`translate(${x} ${y}) scale(${s})`} />
)
// # a tiny purple "subscription gremlin" that munches coins
const Gremlin: React.FC<{ x: number; y: number; s?: number; chomp?: number }> = ({ x, y, s = 1, chomp = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 60 Q-90 -70 0 -80 Q90 -70 80 60 Q40 80 0 70 Q-40 80 -80 60 Z" fill={LILAC} stroke={INK} strokeWidth={6} />
    <path d="M-60 -60 L-80 -110 L-36 -76 M60 -60 L80 -110 L36 -76" fill={LILAC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={-28} cy={-24} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={28} cy={-24} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <circle cx={-24} cy={-22} r={8} fill={INK} /><circle cx={32} cy={-22} r={8} fill={INK} />
    <path d={`M-40 ${14} Q0 ${14 + 30 * chomp + 6} 40 14`} fill="#5A2A4A" stroke={INK} strokeWidth={5} />
    {[-24, -8, 8, 24].map((tx) => <path key={tx} d={`M${tx - 6} 16 l6 10 l6 -10`} fill="#FFFFFF" />)}
  </g>
)
const PocketWatch: React.FC<{ x: number; y: number; s?: number; h: number }> = ({ x, y, s = 1, h }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -70 Q30 -130 70 -110" stroke={GOLD2} strokeWidth={6} fill="none" />
    <circle cy={-70} r={12} fill={GOLD} stroke={INK} strokeWidth={4} />
    <g transform="scale(0.7)"><Clock x={0} y={0} r={70} h={h} c="#FFF8E8" /></g>
  </g>
)
const Wallet: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-50} width={160} height={100} rx={16} fill={TAN2} stroke={INK} strokeWidth={5} />
    {open > 0 && <g opacity={open}>{[0, 1, 2].map((k) => <Bill key={k} x={-10 + k * 10} y={-56 - k * 12} s={0.6} r={-8 + k * 6} />)}</g>}
    <rect x={20} y={-20} width={60} height={40} rx={10} fill={TAN} stroke={INK} strokeWidth={4} /><circle cx={44} cy={0} r={7} fill={GOLD} />
  </g>
)
// # a little round badge with a price per hour, pinned near a worker
const RateBadge: React.FC<{ x: number; y: number; k: number; t: string; c?: string }> = ({ x, y, k, t, c = GREEN }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={112} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <circle r={96} fill="none" stroke={c} strokeWidth={6} strokeDasharray="10 8" />
    <text y={20} textAnchor="middle" fill={c} style={BB(92)}>{t}</text>
    <text y={66} textAnchor="middle" fill={INK} style={BB(30, 3)}>AN HOUR</text>
  </g>
)
// # a plain sign plate under a scale
const Plate: React.FC<{ x: number; y: number; k: number; t: string; c?: string }> = ({ x, y, k, t, c = INK }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-120} y={-44} width={240} height={88} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text y={22} textAnchor="middle" fill={c} style={BB(64, 2)}>{t}</text>
  </g>
)
// # the hero's own work desk (drawn after a seated actor)
const Desk: React.FC<{ x: number; top: number; w?: number; c?: string }> = ({ x, top, w = 620, c = '#F4F6FA' }) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={30} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2 + 20} y={top + 30} width={w - 40} height={SH - top} fill="#D8DEE6" stroke={INK} strokeWidth={5} />
    <rect x={x - w / 2 + 50} y={top + 70} width={160} height={90} rx={8} fill="none" stroke="#B8C0CC" strokeWidth={5} />
  </g>
)
const Laptop: React.FC<{ x: number; y: number; s?: number; glow?: string }> = ({ x, y, s = 1, glow = '#9FD4EE' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 0 L-90 -150 H90 L110 0 Z" fill="#3A4250" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-80 -16 L-66 -136 H66 L80 -16 Z" fill={glow} />
    <rect x={-140} y={0} width={280} height={18} rx={6} fill="#A8B0BC" stroke={INK} strokeWidth={4} />
  </g>
)
const Mug: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-26} y={-60} width={52} height={60} rx={8} fill={c} stroke={INK} strokeWidth={4} /><path d="M26 -46 q22 0 22 18 q0 18 -22 18" stroke={INK} strokeWidth={4} fill="none" /></g>
)
const Sofa: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 640, c = TEAL }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-250} width={w} height={150} rx={40} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 - 40} y={-170} width={80} height={170} rx={30} fill={c} stroke={INK} strokeWidth={6} /><rect x={w / 2 - 40} y={-170} width={80} height={170} rx={30} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 30} y={-110} width={w - 60} height={80} rx={20} fill={TEAL2} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 10} y={-30} width={w - 20} height={30} fill={TEAL2} stroke={INK} strokeWidth={5} />
  </g>
)

// ============================================================ PIECE 1 — the store (s1–s5)
const JkHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), walk = c('s1:walk'), store = c('s1:store')
  const s2 = c('s2'), jacket2 = c('s2:jacket'), without = c('s2:without'), twice = c('s2:twice')
  const s3 = c('s3'), looks = c('s3:looks'), jacket3 = c('s3:jacket'), checks = c('s3:checks'), price3 = c('s3:price'), walks = c('s3:walks')
  const s4 = c('s4'), richer = c('s4:richer'), other4 = c('s4:other')
  const s5 = c('s5'), something = c('s5:something'), know = c('s5:know')
  const shot = cut(f, [[s1, 'street'], [s2, 'rack'], [without, 'till'], [s3, 'look'], [checks, 'tag'], [walks, 'away'], [s4, 'judge'], [s5, 'secret']])

  if (shot === 'street') {
    // # WIDE opener (12-10 rule): the boutique street; one walks in from the left, one from the right, both turn to the door
    const a = es(f, s1, store - s1 + 4)
    const x1 = lerp(-120, 560, a), x2 = lerp(1200, 930, a)
    const p1 = f < store ? walkStep(f - s1) : 'idle', p2 = f < store ? walkStep(f - s1 + 4) : 'idle'
    const bell = e(f, store, 24)
    return <Shot cam={{ x: 540, y: lerp(1000, 1030, es(f, s1, 90)), z: lerp(1.0, 1.05, es(f, s1, 90)) }}>
      <Street id="jk-st1" />
      {/* # the door swings open on "store" + the bell rings */}
      <rect x={672} y={1134} width={146 * (1 - 0.7 * es(f, store, 10))} height={240} fill="#FFE9B8" opacity={0.6 * es(f, store, 10)} />
      <g transform={`translate(745 1100) rotate(${wobble(f, store, 22, 30)})`}><path d="M0 0 V24" stroke={INK} strokeWidth={4} /><path d="M-18 50 Q-18 24 0 24 Q18 24 18 50 Z" fill={GOLD} stroke={INK} strokeWidth={4} /></g>
      {bell > 0 && bell < 1 && [0, 1].map((k) => <path key={k} d={`M${800 + k * 24} ${1090 - k * 10} q${20 + k * 10} 20 0 ${40 + k * 16}`} stroke={GOLD2} strokeWidth={6} fill="none" opacity={1 - bell} />)}
      <Cast who="investor" pose={act(f, [[s1, walkStep(f - s1 + 2), 'neutral']])} at={P(lerp(1150, 990, es(f, s1, 80)), 1640, 0.62)} f={f} flip seed={4} />
      <Cast who={ONE} pose={act2(f, [[s1, p1, 'smiling'], [store, 'idle', 'smiling']], 1)} at={P(x1, 1620)} f={f} seed={5} />
      <Cast who={TWO} pose={act2(f, [[s1, p2, 'neutral'], [store, 'idle', 'smiling']], 3)} at={P(x2, 1620)} f={f} flip seed={8} />
      <Grade id="jk-g1" tint="#FFD0A0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'rack') {
    // # person one grabs the tan jacket off the rack on "jacket" — the $200 tag swings — and hugs it
    const got = es(f, jacket2, 8)
    const pose = act2(f, [[s2, 'reachUp', 'smiling'], [jacket2, 'hold', 'smiling'], [jacket2 + 18, 'celebrate', 'smiling']], 2)
    const at = P(600, 1640, 1.0), h = handOf(pose, at)
    return <Shot cam={{ x: 640, y: 1060, z: lerp(1.08, 1.14, es(f, s2, 60)) }}>
      <Store id="jk-in1" taken={got} />
      <Cast who={ONE} pose={pose} at={at} f={f} seed={5} />
      {got > 0 && <g><Jacket x={lerp(760, h.x + 40, got)} y={lerp(960, h.y + 120, got)} s={0.62} r={lerp(0, -10, got)} />
        <Tag x={lerp(800, h.x + 90, got)} y={lerp(1020, h.y + 170, got)} s={0.5} t="$200" r={wobble(f, jacket2, 26, 36) + 8} /></g>}
      <Sparkle x={h.x} y={h.y} t={e(f, jacket2 + 16, 18)} />
      <Grade id="jk-g2" tint="#FFE0B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'till') {
    // # "without thinking twice": card tap, the till flashes, the bag is in the hand before the second thought
    const pose = act2(f, [[without, 'offer', 'smiling'], [without + 14, 'receive', 'smiling'], [twice, 'thumbsUp', 'smiling']], 2)
    const at = P(560, 1660, 1.0), h = handOf(pose, at, true)
    const paid = pop(f, without + 10, 6)
    return <Shot cam={{ x: 380, y: 1080, z: 1.16 }}>
      <Store id="jk-in2" taken={1} back={<Cast who="owner" pose={act2(f, [[without, 'present', 'smiling'], [without + 14, 'offer', 'smiling']], 4)} at={P(220, 1470, 0.9)} f={f} seed={1} />} />
      <g transform="translate(325 1097)"><rect x={-61} y={-23} width={122} height={46} rx={6} fill={paid > 0 ? GREEN : '#7FE0C4'} />{paid > 0 && <text y={14} textAnchor="middle" fill="#FFFFFF" style={BB(34, 3)}>PAID</text>}</g>
      {f >= without + 14 && <Bag x={h.x} y={h.y + 60} s={0.85} c={SAGE} />}
      {f < without + 14 && <rect x={h.x - 30} y={h.y - 20} width={60} height={40} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} transform={`rotate(-12 ${h.x} ${h.y})`} />}
      <Cast who={ONE} pose={pose} at={at} f={f} flip seed={5} />
      <Sparkle x={330} y={1060} t={e(f, without + 10, 16)} c={GREEN} />
      <Grade id="jk-g3" tint="#FFE0B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'look') {
    // # person two at the SAME rack: lifts the exact same jacket and admires it
    const got = es(f, jacket3, 10)
    const pose = act2(f, [[s3, 'idle', 'neutral'], [looks, 'lookFar', 'thinking'], [jacket3, 'hold', 'smiling']], 3)
    const at = P(600, 1640, 1.0), h = handOf(pose, at)
    return <Shot cam={{ x: 660, y: 1060, z: lerp(1.08, 1.16, es(f, s3, 80)) }}>
      <Store id="jk-in3" taken={got} />
      <Cast who={TWO} pose={pose} at={at} f={f} seed={8} />
      {got > 0 && <g><Jacket x={lerp(760, h.x + 40, got)} y={lerp(960, h.y + 120, got)} s={0.62} /><Tag x={lerp(800, h.x + 90, got)} y={lerp(1020, h.y + 170, got)} s={0.5} t="$200" r={8} /></g>}
      <Sparkle x={h.x + 40} y={h.y + 40} t={e(f, jacket3, 18)} c="#FFFFFF" />
      <Grade id="jk-g4" tint="#FFE0B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'tag') {
    // # close-up insert: a hand turns the tag over on "checks"… "$200" on "price"; a drop of sweat
    const turn = 1 - es(f, checks, price3 - checks)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, es(f, checks, 40)) }}>
      <g transform="translate(540 960) scale(2.4) translate(-760 -1010)"><Store id="jk-in4" taken={1} /></g>
      <rect x={0} y={0} width={SW} height={SH} fill="#2A3A34" opacity={0.35} />
      <Jacket x={540} y={760} s={2.2} hanger />
      <path d={`M540 720 Q${600 + wobble(f, checks, 20)} 900 640 1060`} stroke={INK} strokeWidth={5} fill="none" />
      <Tag x={700} y={1120} s={1.9} t="$200" r={-6 + wobble(f, price3, 8)} flip={turn} />
      <BigHand x={830} y={1360} rot={-20} s={1.5} grip sleeve={['#C9A4FF', '#8A5CE0']} />
      {pop(f, price3 + 4, 8) > 0 && <path d="M300 1060 q-24 40 0 60 q24 -20 0 -60 Z" fill="#9FD4EE" stroke={INK} strokeWidth={4} transform={`translate(0 ${30 * e(f, price3 + 4, 20)})`} opacity={pop(f, price3 + 4, 8)} />}
      <Grade id="jk-g5" tint="#FFE0B0" tintO={0.04} vig={0.45} />
    </Shot>
  }
  if (shot === 'away') {
    // # puts it back on the rack and walks out of frame
    const back = es(f, walks - 4, 8)
    const x = lerp(600, -160, es(f, walks + 4, 36))
    return <Shot cam={{ x: 560, y: 1040, z: 1.04 }}>
      <Store id="jk-in5" taken={1 - back} />
      <Cast who={TWO} pose={act(f, [[walks - 6, 'reachUp', 'neutral'], [walks + 4, walkStep(f - walks), 'neutral']])} at={P(x, 1640, 1.0)} f={f} flip seed={8} />
      <Grade id="jk-g6" tint="#FFE0B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'judge') {
    // # outside: person one in a golden glow with two bags ("richer"), person two hands in pockets under a tiny cloud
    const glow = es(f, richer, 12), cloud = pop(f, other4, 10)
    const p1 = act2(f, [[s4, 'confident', 'smug'], [richer, 'celebrate', 'smiling']], 2)
    const at1 = P(330, 1640, 0.98), h1 = handOf(p1, at1)
    return <Shot cam={{ x: 540, y: 1020, z: lerp(1.02, 1.07, es(f, s4, 60)) }}>
      <Street id="jk-st2" />
      <LightPool id="jk-lp1" x={330} y={1300} rx={300} ry={520} color="#FFD76A" o={0.55 * glow} />
      <Cast who={ONE} pose={p1} at={at1} f={f} seed={5} />
      <Bag x={h1.x} y={h1.y + 70} s={0.75} c={SAGE} /><Bag x={at1.x - 120} y={1560} s={0.7} c={TERRA} />
      <Sparkle x={330} y={900} t={e(f, richer, 20)} r={220} />
      <Cast who={TWO} pose={act2(f, [[s4, 'pockets', 'neutral'], [other4, 'shrug', 'neutral']], 3)} at={P(800, 1640, 0.98)} f={f} flip seed={8} />
      {cloud > 0 && <g transform={`translate(800 900) scale(${0.95 * cloud})`}><Cloud x={0} y={0} s={1} c="#9AA2B4" o={1} />
        {[-60, -10, 40].map((dx, i) => <path key={i} d={`M${dx} ${60 + ((f - other4 + i * 9) % 30) * 2} l-6 20`} stroke="#9FC8F0" strokeWidth={7} strokeLinecap="round" />)}</g>}
      <Grade id="jk-g7" tint="#FFD0A0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # "but there's something you don't know": the street dims, two sealed payslips drop over them, a "?" each
  const dim = es(f, s5, 14)
  return <Shot cam={{ x: 540, y: 1000, z: lerp(1.07, 1.1, es(f, s5, 50)) }}>
    <Street id="jk-st3" dusk={0.6 * dim} />
    <rect x={0} y={0} width={SW} height={SH} fill="#1A1E3A" opacity={0.35 * dim} />
    {[330, 800].map((x, i) => <LightPool key={x} id={`jk-sp${i}`} x={x} y={1320} rx={240} ry={480} color="#FFF2C8" o={0.45 * dim} />)}
    <Cast who={ONE} pose={act(f, [[s5, 'idle', 'neutral'], [know, 'scratchHead', 'thinking']])} at={P(330, 1640, 0.98)} f={f} seed={5} />
    <Bag x={210} y={1560} s={0.7} c={TERRA} />
    <Cast who={TWO} pose={act(f, [[s5, 'idle', 'neutral'], [know, 'think', 'thinking']])} at={P(800, 1640, 0.98)} f={f} flip seed={8} />
    {[[330, 0], [800, 5]].map(([x, d]) => { const k = es(f, something + d, 14); return k > 0 && <Envelope key={x} x={x} y={lerp(300, 760, k)} s={1.05} lock={pop(f, something + d + 12, 8)} /> })}
    {[330, 800].map((x, i) => pop(f, know + i * 3, 8) > 0 && <g key={x} transform={`translate(${x + (i ? -150 : 150)} 640) scale(${spring(f, know + i * 3, 12)})`}><circle r={56} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={34} textAnchor="middle" fill={CORAL} style={BB(96)}>?</text></g>)}
    <Grade id="jk-g8" tint="#A0B0FF" tintO={0.05} vig={0.45} />
  </Shot>
}

// ============================================================ PIECE 2 — the twist + the hidden cost (s6–s16)
const JkPay: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), dollars6 = c('s6:dollars'), hour6 = c('s6:hour')
  const s7 = c('s7'), fifty = c('s7:fifty')
  const s8 = c('s8'), costs = c('s8:costs'), eight = c('s8:eight'), work8 = c('s8:work')
  const s9 = c('s9'), four = c('s9:four')
  const s10 = c('s10'), jacket10 = c('s10:jacket'), price10 = c('s10:price'), different = c('s10:different'), sacrifice = c('s10:sacrifice')
  const s11 = c('s11'), never = c('s11:never'), think11 = c('s11:think')
  const s12 = c('s12'), spend = c('s12:spend'), dollars12 = c('s12:dollars'), not12 = c('s12:not'), dollars12b = c('s12:dollars#2')
  const s13 = c('s13'), time13 = c('s13:time'), money13 = c('s13:money')
  const s14 = c('s14'), day14 = c('s14:day'), night14 = c('s14:night')
  const s15 = c('s15'), commuting = c('s15:commuting')
  const s16 = c('s16'), job16 = c('s16:job'), enjoy = c('s16:enjoy')
  const shot = cut(f, [[s6, 'cafe'], [s7, 'studio'], [s8, 'shift8'], [s9, 'shift4'], [s10, 'scales'], [s11, 'crowd'], [s12, 'hand'], [s13, 'glass'], [s14, 'desk'], [s15, 'train'], [s16, 'cubicle']])

  if (shot === 'cafe') {
    // # person one is a barista: the "$25 AN HOUR" badge pops on "dollars", a coin drops in the tip jar on "hour"
    return <Shot cam={{ x: 540, y: lerp(980, 1000, es(f, s6, 60)), z: lerp(1.0, 1.05, es(f, s6, 70)) }}>
      <Cafe id="jk-cf1" />
      <Cast who={ONE} pose={act2(f, [[s6, 'present', 'smiling'], [dollars6, 'thumbsUp', 'smiling'], [hour6, 'hold', 'smiling']], 1)} at={P(560, 1400, 0.98)} f={f} seed={5} />
      <CafeCounter id="jk-cc1" tip={0.4 + 0.2 * pop(f, hour6 + 6, 6)} />
      {f >= hour6 && f < hour6 + 12 && <Coin x={880} y={lerp(1000, 1190, e(f, hour6, 12))} s={0.6} />}
      <RateBadge x={830} y={880} k={spring(f, dollars6, 14)} t="$25" />
      <Grade id="jk-g9" tint="#FFD0A0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'studio') {
    // # person two is a designer: "$50 AN HOUR" on "fifty"
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.05, es(f, s7, 45)) }}>
      <Studio id="jk-sd1" />
      <Cast who={TWO} pose={act2(f, [[s7, 'present', 'smiling'], [fifty, 'confident', 'smiling']], 3)} at={P(560, 1600, 0.98)} f={f} seed={8} />
      <StudioDesk id="jk-dk1" />
      <RateBadge x={830} y={820} k={spring(f, fifty, 14)} t="$50" />
      <Grade id="jk-g10" tint="#D8E8FF" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'shift8') {
    // # the jacket = EIGHT hours behind the café counter: the window goes morning → evening, eight hourglasses fill one by one
    const sky = es(f, costs, work8 - costs + 24)
    const ats = Array.from({ length: 8 }, (_, k) => lerp(costs, work8, k / 7))
    return <Shot cam={{ x: 540, y: 1000, z: 1.02 }}>
      <Cafe id="jk-cf2" sky={sky} />
      <Jacket x={930} y={560} s={0.55} /><Tag x={970} y={610} s={0.4} t="$200" r={6} />
      <Cast who={ONE} pose={act2(f, [[s8, 'present', 'neutral'], [eight, 'slump', 'worried'], [work8, 'despair', 'worried']], 1)} at={P(340, 1400, 0.98)} f={f} seed={5} />
      <CafeCounter id="jk-cc2" tip={0.6} />
      {/* # a wall shelf for the top row of hourglasses */}
      <rect x={540} y={934} width={540} height={18} fill={TAN} stroke={INK} strokeWidth={4} />
      {/* # eight hourglasses in a row on the counter, each pops and drains as its hour passes */}
      {ats.map((a, k) => pop(f, a, 8) > 0 && <Hourglass key={k} x={600 + (k % 4) * 115} y={1140 - Math.floor(k / 4) * 0 - (k < 4 ? 260 : 0)} s={0.42 * spring(f, a, 10)} k={es(f, a, 14)} />)}
      <Plate x={770} y={1470} k={spring(f, work8, 12)} t="8 HOURS" c={RED} />
      <Grade id="jk-g11" tint="#FFB080" tintO={0.04 + 0.06 * sky} vig={0.32} />
    </Shot>
  }
  if (shot === 'shift4') {
    // # the same jacket = only FOUR hours in the studio: four hourglasses, then person two stretches, done by lunch
    const ats = Array.from({ length: 4 }, (_, k) => lerp(s9 + 4, four, k / 3))
    return <Shot cam={{ x: 540, y: 1000, z: 1.02 }}>
      <Studio id="jk-sd2" sky={0.15 * es(f, s9, 40)} />
      <path d="M540 0 V340" stroke="#8A94A4" strokeWidth={4} /><Jacket x={540} y={420} s={0.5} /><Tag x={580} y={470} s={0.36} t="$200" r={6} />
      <Cast who={TWO} pose={act2(f, [[s9, 'present', 'smiling'], [four, 'relax', 'smiling']], 3)} at={P(560, 1600, 0.98)} f={f} seed={8} />
      <StudioDesk id="jk-dk2" />
      {ats.map((a, k) => pop(f, a, 8) > 0 && <Hourglass key={k} x={110 + k * 90} y={1196} s={0.42 * spring(f, a, 10)} k={es(f, a, 12)} />)}
      <Plate x={320} y={1500} k={spring(f, four, 12)} t="4 HOURS" c={GREEN} />
      <Grade id="jk-g12" tint="#D8E8FF" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'scales') {
    // # two brass scales on the boutique table: the same jacket on both ("jacket"), the same $200 tag ("price"),
    // # then the hours pour onto the other pans — eight for one, four for the other ("different sacrifice")
    const drop = (k: number, n: number) => es(f, different + k * (n === 8 ? 2 : 4), 10)
    const pile = (n: number) => <g>{Array.from({ length: n }, (_, k) => { const t = drop(k, n); return t > 0 && <Hourglass key={k} x={(k % 2 ? 34 : -34)} y={-36 - Math.floor(k / 2) * 66 - (1 - t) * 300} s={0.26} k={1} o={t} /> })}</g>
    const jk = (d: number) => { const t = es(f, jacket10 + d, 10); return t > 0 && <g opacity={t} transform={`translate(0 ${-(1 - t) * 260})`}><Jacket x={0} y={-90} s={0.34} hanger={false} />{pop(f, price10 + d, 8) > 0 && <Tag x={40} y={-60} s={0.4 * spring(f, price10 + d, 10)} t="$200" r={10} />}</g> }
    return <Shot cam={{ x: 540, y: 1000, z: 1.0 }}>
      <Store id="jk-in6" taken={1} dim={0.25} />
      <LightPool id="jk-lp2" x={540} y={1100} rx={560} ry={420} color="#FFE2A8" o={0.35} />
      {/* # the marble table */}
      <rect x={-20} y={1300} width={1120} height={40} rx={10} fill="#F4F0EA" stroke={INK} strokeWidth={6} />
      <rect x={0} y={1340} width={1080} height={580} fill="#E4DCD0" stroke={INK} strokeWidth={5} />
      <path d="M200 1400 q60 40 140 10 M600 1460 q80 -30 160 20" stroke="#CFC4B4" strokeWidth={4} fill="none" />
      <Scale x={270} y={806} s={0.95} L={140} tilt={10 * es(f, different, 40) + wobble(f, different, 6)} left={jk(0)} right={pile(8)} />
      <Scale x={810} y={806} s={0.95} L={140} tilt={5 * es(f, different + 4, 40) + wobble(f, different + 4, 4)} left={jk(4)} right={pile(4)} />
      <Plate x={290} y={1470} k={spring(f, sacrifice, 12)} t="8 HOURS" c={RED} />
      <Plate x={790} y={1470} k={spring(f, sacrifice + 4, 12)} t="4 HOURS" c={GREEN} />
      <Grade id="jk-g13" tint="#FFE0B0" tintO={0.05} vig={0.35} />
    </Shot>
  }
  if (shot === 'crowd') {
    // # the part most people never think about: a busy night shopping street, bags everywhere, eyes on phones;
    // # YOU stop in the middle and a thought lights up — an hourglass in a bubble
    const walkers: [string, number, number, number][] = [['investor', -200, 4.2, 1], ['roomie', 1250, -3.6, 2], ['coder', -420, 3.4, 3], ['guest2', 1400, -4.4, 4]]
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, es(f, s11, 70)) }}>
      <NightMall id="jk-nm" />
      {walkers.map(([who, x0, v, seed]) => { const x = x0 + (f - s11) * v
        return <g key={who}><Cast who={who} pose={act(f, [[s11, walkStep(f - s11 + seed * 3), 'neutral']])} at={P(x, 1700, 0.86)} f={f} flip={v < 0} seed={seed} />
          <Bag x={x + (v > 0 ? 70 : -70)} y={1560} s={0.55} c={[CORAL, TEAL, GOLD, TERRA][seed - 1]} /></g> })}
      <Cast who="hero" pose={act2(f, [[s11, walkStep(f - s11), 'neutral'], [never - 8, 'idle', 'neutral'], [think11, 'think', 'thinking']], 2)} at={P(lerp(300, 540, es(f, s11, never - s11)), 1640, 1.0)} f={f} seed={3} />
      {pop(f, think11, 10) > 0 && <Bubble x={720} y={760} s={0.9 * spring(f, think11, 12)}><Hourglass x={0} y={0} s={0.62} k={es(f, think11 + 6, 30)} glow={0.6} /></Bubble>}
      <Grade id="jk-g14" tint="#B0A0FF" tintO={0.04} vig={0.4} />
    </Shot>
  }
  if (shot === 'hand') {
    // # close-up at the till: your hand gives four $50 bills on "spend"… they land in the drawer on "dollars";
    // # on "not just" each bill sprouts a little clock — the money was made of hours
    const give = es(f, spend, dollars12 - spend + 6)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.05, es(f, s12, 110)) }}>
      <Grad id="jk-hd" top="#CFE2D2" bottom="#E8F0E0" />
      <Pendant id="jk-hp" x={540} y={20} len={180} c={SAGE2} cone={800} />
      <Picture x={90} y={330} w={190} h={230} art={0} /><Plant x={930} y={1000} s={0.8} pot={TERRA2} />
      {/* # the till, huge */}
      <rect x={0} y={1140} width={SW} height={780} fill={CREAM} stroke={INK} strokeWidth={6} />
      <rect x={-10} y={1110} width={1100} height={40} rx={10} fill={TAN} stroke={INK} strokeWidth={6} />
      <g transform="translate(540 1110)">
        <rect x={-300} y={-420} width={600} height={420} rx={30} fill="#3A4250" stroke={INK} strokeWidth={8} />
        <rect x={-260} y={-380} width={520} height={150} rx={14} fill="#7FE0C4" />
        <text y={-275} textAnchor="middle" fill="#1A3A34" style={BB(110)}>{f >= dollars12 ? '$200.00' : '$0.00'}</text>
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-250 + (k % 4) * 130} y={-200 + Math.floor(k / 4) * 60} width={110} height={44} rx={8} fill="#5A6270" />)}
        {/* # the cash drawer slides out */}
        <rect x={-330} y={lerp(-10, 120, es(f, dollars12 - 6, 8))} width={660} height={140} rx={14} fill="#5A6270" stroke={INK} strokeWidth={6} />
      </g>
      {/* # four bills fan from your hand to the drawer */}
      {[0, 1, 2, 3].map((k) => { const t = es(f, spend + k * 3, dollars12 - spend + 4), x = lerp(780 + k * 30, 390 + k * 100, t), y = lerp(1500 - k * 20, 1290, t)
        const clock = pop(f, not12 + k * 4, 8)
        return <g key={k}><Bill x={x} y={y} s={1.1} r={lerp(-30 + k * 12, -4 + k * 3, t)} />
          {clock > 0 && <g transform={`translate(${x} ${y - 70}) scale(${0.55 * spring(f, not12 + k * 4, 10)})`}><Clock x={0} y={0} r={60} h={2 + k * 2 + 6 * es(f, not12, 60)} /></g>}</g> })}
      {give < 0.9 && <BigHand x={lerp(880, 620, give)} y={lerp(1640, 1420, give)} rot={-30} s={1.6} grip sleeve={['#2B8FE0', '#1A62B0']} />}
      <Glow id="jk-hg" x={540} y={1300} r={420} c="#FF8A6A" o={0.4 * es(f, dollars12b, 12)} />
      <Grade id="jk-g15" tint="#FFE0B0" tintO={0.05} vig={0.35} />
    </Shot>
  }
  if (shot === 'glass') {
    // # night kitchen: a giant hourglass on the table; on "time" the sand starts, and on "money" the sand lands as coins
    const run = es(f, time13, money13 - time13 + 24)
    return <Shot cam={{ x: 540, y: lerp(1000, 980, es(f, s13, 60)), z: lerp(1.0, 1.05, es(f, s13, 80)) }}>
      <KitchenNight id="jk-kn" />
      <Cast who="hero" pose={act2(f, [[s13, 'think', 'thinking'], [money13, 'shock', 'shocked']], 2)} at={P(880, 1640, 0.95)} f={f} flip seed={3} />
      <KTable id="jk-kt" />
      <Hourglass x={480} y={1170} s={1.62} k={0.08 + 0.72 * run} glow={es(f, time13, 14)} />
      {[0, 1, 2, 3, 4].map((k) => pop(f, money13 + k * 4, 8) > 0 && <Coin key={k} x={420 + (k % 3) * 60} y={1300 - Math.floor(k / 3) * 34} s={0.7 * spring(f, money13 + k * 4, 10)} />)}
      <Sparkle x={480} y={1290} t={e(f, money13, 20)} />
      <Grade id="jk-g16" tint="#FFC890" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'desk') {
    // # hours of hard work: at the office desk while the window goes day → night, papers stack up, mugs multiply
    const sky = es(f, day14, night14 - day14 + 14)
    const seat = seatAt(540, 1330, 1.0)
    return <Shot cam={{ x: 540, y: 1000, z: 1.03 }}>
      <Office id="jk-of" sky={sky} />
      <Cast who="hero" pose={act(f, [[s14, 'typeSit', 'neutral'], [night14, 'typeSit', 'worried']])} at={seat} f={f} seed={3} />
      <Desk x={540} top={1330} />
      <Laptop x={560} y={1330} s={0.9} />
      {Array.from({ length: Math.round(2 + 8 * es(f, s14, night14 - s14 + 10)) }, (_, k) => <rect key={k} x={300 + (k % 2) * 4} y={1312 - k * 14} width={140} height={14} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
      {[0, 1, 2].map((k) => pop(f, s14 + k * 10, 8) > 0 && <Mug key={k} x={740 + k * 60} y={1330} s={0.9} c={[CORAL, '#FFFFFF', GOLD][k]} />)}
      <Grade id="jk-g17" tint="#C0C8FF" tintO={0.04 * (1 + sky)} vig={0.3 + 0.15 * sky} />
    </Shot>
  }
  if (shot === 'train') {
    // # hours of commuting: squeezed in a packed train, the city streaks past, everyone hangs on a strap
    const run = (f - s15) / 30
    const sway = wobble(f, commuting, 6, 30)
    return <Shot cam={{ x: 540, y: 1000, z: 1.02 }}>
      <Train id="jk-tr" run={run} />
      {[200, 420, 660, 880].map((x, i) => <g key={x} transform={`rotate(${sway * (i % 2 ? 1 : -1)} ${x} 138)`}><path d={`M${x} 138 V880`} stroke="#8A94A4" strokeWidth={6} /><circle cx={x} cy={902} r={22} fill="none" stroke={TEAL} strokeWidth={8} /></g>)}
      <Cast who="worker" pose={act(f, [[s15, 'reachUp', 'neutral']])} at={P(250, 1620, 0.95)} f={f} seed={2} />
      <Cast who="investor" pose={act(f, [[s15, 'phone', 'neutral']])} at={P(830, 1620, 0.95)} f={f} flip seed={4} />
      <Cast who="hero" pose={act(f, [[s15, 'reachUp', 'worried'], [commuting, 'nervous', 'worried']])} at={P(540 + sway * 3, 1640, 1.0)} f={f} seed={3} />
      <Grade id="jk-g18" tint="#C8D8FF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  // # a job you might not even enjoy: grey cubicles, the boss drops a stack of files on "job", a rain cloud on "enjoy"
  const light = (f >= job16 + 2 && f < job16 + 6) || (f >= enjoy - 4 && f < enjoy) ? 0.35 : 1
  const files = es(f, job16, 10), rain = pop(f, enjoy, 10)
  return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.05, es(f, s16, 70)) }}>
    <Cubicles id="jk-cb" light={light} />
    <Cast who="hero" pose={act(f, [[s16, 'typeSit', 'neutral'], [job16 + 6, 'typeSit', 'worried'], [enjoy, 'slump', 'worried']])} at={seatAt(460, 1330, 1.0)} f={f} seed={3} />
    <Cast who="buyer" pose={act2(f, [[s16, 'idle', 'neutral'], [job16, 'point', 'angry']], 2)} at={P(860, 1640, 0.95)} f={f} flip seed={6} />
    <Desk x={440} top={1330} w={680} c="#B8BCC4" />
    <Laptop x={520} y={1330} s={0.85} glow="#C8D0DC" />
    {/* # phone ringing */}
    <g transform={`translate(200 1330) rotate(${wobble(f, s16, 12, 50)})`}><rect x={-50} y={-40} width={100} height={40} rx={10} fill="#3A4250" stroke={INK} strokeWidth={4} /><path d="M-56 -46 Q0 -86 56 -46" stroke="#3A4250" strokeWidth={16} fill="none" strokeLinecap="round" />
      {e(f, s16, 40) < 1 && [0, 1].map((k) => <path key={k} d={`M${70 + k * 18} -70 q14 20 0 40`} stroke={RED} strokeWidth={5} fill="none" />)}</g>
    {files > 0 && Array.from({ length: 5 }, (_, k) => <rect key={k} x={640 + (k % 2) * 6} y={lerp(900, 1312 - k * 18, files)} width={150} height={18} fill={['#FFFFFF', '#FFE9A8', '#D8E8F0'][k % 3]} stroke={INK} strokeWidth={3} />)}
    {rain > 0 && <g transform={`translate(470 760) scale(${0.95 * rain})`}><Cloud x={0} y={0} s={1} c="#8A92A4" o={1} />
      {[-70, -20, 30, 80].map((dx, i) => <path key={i} d={`M${dx} ${70 + ((f - enjoy + i * 7) % 26) * 3} l-6 22`} stroke="#9FC8F0" strokeWidth={8} strokeLinecap="round" />)}</g>}
    <Grade id="jk-g19" tint="#C8D0D8" tintO={0.06} vig={0.4} />
  </Shot>
}

// ============================================================ PIECE 3 — the things you buy, and the real price (s17–s28)
const JkThings: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), things17 = c('s17:things'), buy17 = c('s17:buy'), without17 = c('s17:without'), second17 = c('s17:second'), thought17 = c('s17:thought')
  const s18 = c('s18'), shoes = c('s18:shoes'), barely18 = c('s18:barely'), wear = c('s18:wear')
  const s19 = c('s19'), subscription = c('s19:subscription'), forgot = c('s19:forgot'), cancel = c('s19:cancel')
  const s20 = c('s20'), three20 = c('s20:three'), gadget = c('s20:gadget'), loses = c('s20:loses'), week = c('s20:week')
  const s21 = c('s21'), seem = c('s21:seem'), much = c('s21:much')
  const s22 = c('s22'), together = c('s22:together'), working = c('s22:working'), days22 = c('s22:days'), pay22 = c('s22:pay'), barely22 = c('s22:barely'), remember = c('s22:remember')
  const s23 = c('s23'), cost23 = c('s23:cost'), purchase = c('s23:purchase')
  const s24 = c('s24'), not24 = c('s24:not'), says = c('s24:says')
  const s25 = c('s25'), life25 = c('s25:life'), exchange = c('s25:exchange')
  const s26 = c('s26'), want = c('s26:want'), afford = c('s26:afford')
  const s27 = c('s27'), would = c('s27:would'), buy27 = c('s27:buy'), pay27 = c('s27:pay'), hours27 = c('s27:hours'), life27 = c('s27:life')
  const s28 = c('s28')
  const shot = cut(f, [[s17, 'door'], [s18, 'closet'], [s19, 'sub'], [s20, 'drone'], [s21, 'small'], [s22, 'tower'], [working, 'calendar'], [barely22, 'storage'],
    [s23, 'receipt'], [s24, 'bigtag'], [s25, 'trade'], [s26, 'window'], [s27, 'final'], [s28, 'end']])

  if (shot === 'door') {
    // # you tap BUY on your phone… and parcels slide in through the door, one per beat, without a second thought
    const ats = [things17, buy17, without17, second17, thought17]
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.04, es(f, s17, 80)) }}>
      <Living id="jk-lv1" />
      {/* # the front door, open */}
      <rect x={780} y={700} width={260} height={570} fill="#FFF4E2" stroke={INK} strokeWidth={7} />
      <path d="M780 700 L700 740 V1300 L780 1270 Z" fill={TERRA2} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={720} cy={1020} r={10} fill={GOLD} />
      {ats.map((a, k) => { const t = es(f, a, 10); return t > 0 && <Box key={k} x={lerp(1150, 860 - (k % 2) * 10, t)} y={1470 - k * 118} s={0.66 - k * 0.03} r={lerp(-12, (k % 2 ? 3 : -3), t)} /> })}
      <Cast who="hero" pose={act2(f, [[s17, 'phone', 'smiling'], [buy17, 'phone', 'smiling'], [second17, 'celebrate', 'smiling'], [thought17, 'phone', 'smiling']], 2)} at={P(380, 1640, 1.0)} f={f} seed={3} />
      {pop(f, buy17 - 4, 8) > 0 && <g transform={`translate(380 760) scale(${spring(f, buy17 - 4, 10)})`}><rect x={-120} y={-56} width={240} height={112} rx={56} fill={GREEN} stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BB(70, 4)}>BUY</text>
        {[0, 1, 2].map((k) => pop(f, buy17 + 4 + k * 10, 6) > 0 && <circle key={k} cx={150 + k * 34} cy={-40} r={12} fill={GOLD} />)}</g>}
      <Grade id="jk-g20" tint="#FFD0A0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'closet') {
    // # the $80 shoes you barely wear: the wardrobe opens on a box of spotless sneakers — a cobweb, a puff of dust
    const open = es(f, s18, 14), lid = es(f, shoes, 10)
    return <Shot cam={{ x: 540, y: lerp(1060, 1120, es(f, shoes, 40)), z: lerp(1.0, 1.12, es(f, shoes, 40)) }}>
      <Closet id="jk-cl" open={open} />
      <g transform="translate(540 1400)">
        <rect x={-260} y={-160} width={520} height={160} fill="#F2F0EC" stroke={INK} strokeWidth={6} />
        <rect x={-260} y={-160} width={520} height={30} fill={CORAL} />
        <Shoe x={-110} y={-20} s={0.95} c="#FFFFFF" /><Shoe x={130} y={-20} s={0.95} c="#FFFFFF" flip />
        <g transform={`translate(${lerp(0, 200, lid)} ${lerp(-170, -330, lid)}) rotate(${lerp(0, 18, lid)})`}><rect x={-270} y={-30} width={540} height={40} rx={8} fill={CORAL} stroke={INK} strokeWidth={6} /></g>
        <Tag x={300} y={-60} s={0.6 * spring(f, shoes, 12)} t="$80" r={12} />
      </g>
      {pop(f, barely18, 10) > 0 && <g opacity={pop(f, barely18, 10)}><path d="M290 1240 L370 1240 M300 1240 L340 1300 M330 1240 L370 1290 M290 1270 Q330 1262 365 1270" stroke="#FFFFFF" strokeWidth={4} fill="none" />
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={420 + k * 50} cy={1260 - e(f, barely18, 30) * 60 - (k % 2) * 20} r={18 + k * 3} fill="#E8E0D4" opacity={0.8 * (1 - e(f, barely18, 40))} />)}</g>}
      {pop(f, wear, 8) > 0 && <g transform={`translate(780 ${lerp(1180, 1290, es(f, wear, 14))})`}><path d="M0 -200 V0" stroke="#FFFFFF" strokeWidth={2} /><circle r={12} fill={INK} />{[-1, 1].map((d) => <path key={d} d={`M0 0 l${d * 18} -10 M0 4 l${d * 18} 8`} stroke={INK} strokeWidth={3} />)}</g>}
      <Grade id="jk-g21" tint="#FFE0B0" tintO={0.04} vig={0.4} />
    </Shot>
  }
  if (shot === 'sub') {
    // # the $15 subscription you forgot: a purple gremlin climbs out of the TV and munches a $15 coin each month;
    // # the calendar flips JAN → FEB → MAR… on "forgot" and "cancel"
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY']
    const m = Math.min(4, Math.floor(es(f, forgot, cancel - forgot + 16) * 4.99))
    const chomp = e(f, subscription, 60) > 0 ? Math.abs(Math.sin((f - subscription) * 0.35)) : 0
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.04, es(f, s19, 60)) }}>
      <Living id="jk-lv2" night={1} tv={1} />
      {/* # the TV on its console */}
      <rect x={200} y={1130} width={680} height={130} rx={12} fill={TAN2} stroke={INK} strokeWidth={6} />
      <rect x={230} y={620} width={620} height={380} rx={20} fill="#1E2430" stroke={INK} strokeWidth={8} />
      <rect x={250} y={640} width={580} height={340} rx={10} fill="#2E3A5A" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={270 + (k % 4) * 140} y={670 + Math.floor(k / 4) * 150} width={120} height={130} rx={10} fill={[CORAL, TEAL, GOLD, LILAC, SAGE, TERRA, '#6A8AB8', RED][k]} opacity={0.85} />)}
      <rect x={520} y={1000} width={40} height={130} fill="#3A4250" />
      <Cal x={180} y={420} s={0.55} top="MONTH" big={months[m]} c={PLUM} flip={f > forgot && f < cancel + 16 ? (es(f, forgot, cancel - forgot + 16) * 4.99) % 1 : 0} />
      {/* # the gremlin climbs out on "subscription" and eats a coin from the wallet each month */}
      {pop(f, subscription, 10) > 0 && <Gremlin x={lerp(540, 700, es(f, subscription, 14))} y={lerp(820, 1040, es(f, subscription, 14))} s={0.9 * spring(f, subscription, 12)} chomp={chomp} />}
      <Wallet x={380} y={1100} s={1.1} />
      {[0, 1, 2].map((k) => { const a = forgot + k * 10, t = e(f, a, 12); return t > 0 && t < 1 && <g key={k} transform={`translate(${lerp(380, 690, t)} ${lerp(1050, 1040, t) - Math.sin(t * Math.PI) * 120})`}><Coin x={0} y={0} s={0.7} /><text y={-40} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={BB(40)}>$15</text></g> })}
      <Grade id="jk-g22" tint="#9FB0FF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'drone') {
    // # the $300 gadget: DAY 1 it soars out of the box with sparkles; by DAY 7 ("week") it sits in the drawer, dusty
    const later = es(f, loses, 14), up = es(f, gadget, 16)
    const dy = later > 0 ? lerp(lerp(1300, 820, up), 1330, later) : lerp(1300, 820, up)
    const dx = later > 0 ? lerp(560, 850, later) : 560
    return <Shot cam={{ x: 540, y: 1000, z: 1.02 }}>
      <Living id="jk-lv3" />
      <Cal x={820} y={500} s={0.6} top="DAY" big={f < week - 4 ? '1' : '7'} c={CORAL} flip={f > week - 10 && f < week + 2 ? e(f, week - 10, 12) : 0} />
      {/* # the sideboard with an open drawer */}
      <rect x={680} y={1260} width={360} height={260} rx={10} fill={TAN} stroke={INK} strokeWidth={6} />
      <rect x={700} y={1290} width={320} height={90} rx={8} fill={TAN2} stroke={INK} strokeWidth={5} />
      <Box x={460} y={1580} w={280} h={140} />
      <Tag x={330} y={1500} s={0.55 * spring(f, three20, 12)} t="$300" r={-10} />
      <Drone x={dx} y={dy} s={0.8} spin={up > 0 && later < 0.5 ? 1 : 0} r={later > 0 ? lerp(0, 8, later) : 0} />
      <Sparkle x={560} y={840} t={e(f, gadget + 10, 20)} c="#9FD4EE" r={220} />
      {later > 0.6 && <g opacity={e(f, week, 12)}>{[0, 1, 2].map((k) => <circle key={k} cx={820 + k * 40} cy={1300 - k * 10} r={14} fill="#D8D0C4" />)}</g>}
      <Cast who="hero" pose={act2(f, [[s20, 'idle', 'smiling'], [gadget, 'celebrate', 'smiling'], [loses, 'idle', 'neutral'], [week, 'slump', 'neutral']], 2)} at={P(240, 1660, 0.98)} f={f} seed={3} />
      <Grade id="jk-g23" tint="#FFD0A0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'small') {
    // # individually they don't seem like much: the three on a coffee table, each with a small tag; you shrug
    return <Shot cam={{ x: 540, y: 1040, z: lerp(1.06, 1.1, es(f, s21, 60)) }}>
      <Living id="jk-lv4" />
      <Sofa x={540} y={1300} />
      <rect x={180} y={1420} width={720} height={30} rx={10} fill={TAN} stroke={INK} strokeWidth={6} />
      <rect x={220} y={1450} width={20} height={150} fill={TAN2} /><rect x={840} y={1450} width={20} height={150} fill={TAN2} />
      <Shoe x={300} y={1420} s={0.55} c="#FFFFFF" /><Tag x={300} y={1300} s={0.5 * spring(f, s21 + 4, 10)} t="$80" />
      <g transform="translate(540 1420)"><rect x={-44} y={-150} width={88} height={150} rx={14} fill="#1E2430" stroke={INK} strokeWidth={5} /><rect x={-34} y={-136} width={68} height={110} rx={6} fill={LILAC} /></g>
      <Tag x={540} y={1200} s={0.5 * spring(f, s21 + 10, 10)} t="$15" />
      <Drone x={780} y={1390} s={0.5} /><Tag x={780} y={1260} s={0.5 * spring(f, s21 + 16, 10)} t="$300" />
      <Cast who="hero" pose={act2(f, [[s21, 'idle', 'neutral'], [seem, 'shrug', 'smiling']], 2)} at={P(940, 1700, 0.9)} f={f} flip seed={3} />
      <Grade id="jk-g24" tint="#FFD0A0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'tower') {
    // # but add them together: everything you bought flies into one wobbling tower that rises over your head
    const items = Array.from({ length: 11 }, (_, k) => k)
    return <Shot cam={{ x: 540, y: lerp(1040, 900, es(f, together, 40)), z: lerp(1.0, 0.96, es(f, together, 40)) }}>
      <Living id="jk-lv5" />
      {items.map((k) => { const t = es(f, together + k * 2, 10), y = 1600 - k * 110, x = 600 + (k % 2 ? 14 : -14)
        const from = [[-200, 600], [1300, 400], [-200, 1200], [1300, 900]][k % 4]
        return t > 0 && <g key={k} transform={`translate(${lerp(from[0], x, t)} ${lerp(from[1], y, t)}) rotate(${(1 - t) * 90 + wobble(f, together + 24, 3)})`}>
          {k % 3 === 0 && <Box x={0} y={0} s={0.7} />}{k % 3 === 1 && <Shoe x={0} y={-10} s={0.6} c={[CORAL, '#FFFFFF', '#6A8AB8'][k % 3]} />}{k % 3 === 2 && <Drone x={0} y={-30} s={0.5} />}</g> })}
      <Cast who="hero" pose={act(f, [[s22, 'idle', 'neutral'], [together + 10, 'shock', 'shocked']])} at={P(250, 1660, 0.95)} f={f} seed={3} />
      <Grade id="jk-g25" tint="#FFD0A0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'calendar') {
    // # working entire days just to pay for them: a giant month calendar, whole days stamped WORK one by one
    const ats = Array.from({ length: 8 }, (_, k) => lerp(working, pay22, k / 7))
    return <Shot cam={{ x: 540, y: 980, z: 1.02 }}>
      <Grad id="jk-cw" top="#E4ECF4" bottom="#F4F6FA" h={1300} />
      <Plant x={980} y={1300} s={0.8} pot={TERRA2} />
      <g transform="translate(540 640)">
        <rect x={-440} y={-430} width={880} height={820} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <rect x={-440} y={-430} width={880} height={130} rx={24} fill={RED} stroke={INK} strokeWidth={8} />
        <text y={-340} textAnchor="middle" fill="#FFFFFF" style={BB(80, 8)}>THIS MONTH</text>
        {Array.from({ length: 28 }, (_, k) => { const x = -400 + (k % 7) * 116, y = -270 + Math.floor(k / 7) * 160, hit = ats.findIndex((_a, i) => [2, 3, 9, 10, 11, 16, 17, 24][i] === k)
          const st = hit >= 0 ? pop(f, ats[hit], 6) : 0
          return <g key={k}><rect x={x} y={y} width={104} height={146} rx={10} fill={st > 0 ? '#FFE4DE' : '#F4F6FA'} stroke="#C8D0DC" strokeWidth={3} />
            <text x={x + 12} y={y + 34} fill="#8A94A4" style={BB(30)}>{k + 1}</text>
            {st > 0 && <g transform={`translate(${x + 52} ${y + 88}) rotate(-14) scale(${spring(f, ats[hit], 8)})`}><rect x={-46} y={-24} width={92} height={48} rx={6} fill="none" stroke={RED} strokeWidth={6} /><text y={14} textAnchor="middle" fill={RED} style={BB(36, 2)}>WORK</text></g>}</g> })}
      </g>
      <rect x={0} y={1300} width={SW} height={620} fill="#B8C4D4" /><path d="M0 1300 H1080" stroke={INK} strokeWidth={6} />
      <Cast who="hero" pose={act(f, [[working, 'typeSit', 'worried']])} at={seatAt(540, 1400, 0.95)} f={f} seed={3} />
      <Desk x={540} top={1400} w={560} />
      <Laptop x={540} y={1400} s={0.8} />
      <Grade id="jk-g26" tint="#FFE0D0" tintO={0.04} vig={0.32} />
    </Shot>
  }
  if (shot === 'storage') {
    // # things you barely remember buying: a storage room of dusty boxes; you lift one and scratch your head
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.02, 1.07, es(f, barely22, 40)) }}>
      <Storage id="jk-sg" />
      <Cast who="hero" pose={act(f, [[barely22, 'hold', 'thinking'], [remember, 'scratchHead', 'thinking']])} at={P(540, 1680, 1.0)} f={f} seed={3} />
      {pop(f, remember + 4, 8) > 0 && <g transform={`translate(720 860) scale(${spring(f, remember + 4, 12)})`}><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={36} textAnchor="middle" fill={CORAL} style={BB(100)}>?</text></g>}
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={480 + k * 40} cy={1000 - e(f, barely22, 40) * 80} r={20} fill="#E8E0D0" opacity={0.7 * (1 - e(f, barely22, 40))} />)}
      <Grade id="jk-g27" tint="#FFD8A0" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'receipt') {
    // # the real cost of a purchase: the till prints a long receipt — and the last line is an hourglass
    const len = es(f, s23, cost23 - s23 + 30)
    return <Shot cam={{ x: 400, y: 1080, z: 1.16 }}>
      <Store id="jk-in7" taken={1} back={<Cast who="owner" pose={act2(f, [[s23, 'present', 'neutral'], [purchase, 'offer', 'neutral']], 4)} at={P(160, 1470, 0.9)} f={f} seed={1} />} />
      <g transform="translate(325 1080)">
        <rect x={-60} y={0} width={120} height={60 + 520 * len} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        {Array.from({ length: Math.floor(len * 9) }, (_, k) => <rect key={k} x={-44} y={20 + k * 50} width={60 + (k % 3) * 10} height={10} rx={5} fill="#C8D0DC" />)}
      </g>
      {pop(f, purchase, 10) > 0 && <g><Hourglass x={325} y={1500} s={0.8 * spring(f, purchase, 12)} k={0.5} glow={0.6} /></g>}
      <Grade id="jk-g28" tint="#FFE0B0" tintO={0.05} vig={0.35} />
    </Shot>
  }
  if (shot === 'bigtag') {
    // # not what the price tag says: the $200 tag fills the frame and gets crossed out on "not"
    const strike = es(f, not24, 10)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.04, es(f, s24, 50)) }}>
      <g transform="translate(540 960) scale(2.0) translate(-720 -980)"><Store id="jk-in8" taken={0} /></g>
      <rect x={0} y={0} width={SW} height={SH} fill="#2A3A34" opacity={0.4} />
      <path d={`M540 0 Q${560 + wobble(f, s24, 30)} 400 540 760`} stroke={INK} strokeWidth={6} fill="none" />
      <Tag x={480} y={1000} s={3.0} t="$200" r={-8 + wobble(f, says, 6)} />
      {strike > 0 && <path d={`M330 1150 L${330 + 560 * strike} ${1150 - 300 * strike}`} stroke={RED} strokeWidth={30} strokeLinecap="round" />}
      <Grade id="jk-g29" tint="#FFE0B0" tintO={0.04} vig={0.45} />
    </Shot>
  }
  if (shot === 'trade') {
    // # how much of your life you're willing to exchange: you slide a glowing hourglass across the counter, the jacket comes back
    const pose = act2(f, [[s25, 'hold', 'neutral'], [exchange, 'offer', 'neutral'], [exchange + 18, 'receive', 'thinking']], 2)
    const at = P(620, 1660, 1.0), h = handOf(pose, at, true)
    const slide = es(f, exchange, 16), jk = es(f, exchange + 14, 14)
    return <Shot cam={{ x: 420, y: 1080, z: 1.12 }}>
      <Store id="jk-in9" taken={1} back={<Cast who="owner" pose={act2(f, [[s25, 'present', 'smiling'], [exchange + 14, 'offer', 'smiling']], 4)} at={P(180, 1470, 0.9)} f={f} seed={1} />} />
      <Cast who="hero" pose={pose} at={at} f={f} flip seed={3} />
      <Hourglass x={lerp(h.x, 300, slide)} y={lerp(h.y, 1090, slide)} s={0.55} k={0.3 + 0.4 * slide} glow={es(f, life25, 12)} />
      {jk > 0 && <Jacket x={lerp(180, h.x + 10, jk)} y={lerp(1080, h.y + 110, jk)} s={0.5} />}
      <Grade id="jk-g30" tint="#FFE0B0" tintO={0.05} vig={0.35} />
    </Shot>
  }
  if (shot === 'window') {
    // # next time you see something you want: dusk on the boutique street, you stop at the window; a heart on "want";
    // # "can you afford it?" — you peek in your wallet
    const pose = act2(f, [[s26, 'lookFar', 'smiling'], [afford - 8, 'hold', 'thinking']], 2)
    const at = P(760, 1660, 1.0), h = handOf(pose, at)
    return <Shot cam={{ x: 560, y: 1080, z: lerp(1.08, 1.14, es(f, s26, 100)) }}>
      <Street id="jk-st4" dusk={1} />
      <Cast who="hero" pose={pose} at={at} f={f} flip seed={3} />
      {[0, 1, 2].map((k) => pop(f, want + k * 4, 8) > 0 && <Heart key={k} x={420 + (k - 1) * 70} y={1160 - k * 40 - e(f, want, 40) * 60} s={spring(f, want + k * 4, 10)} />)}
      {f >= afford - 8 && <Wallet x={h.x} y={h.y} s={0.8} open={es(f, afford, 10)} />}
      <Grade id="jk-g31" tint="#FF9A7A" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'final') {
    // # "would I still buy this if I had to pay for it with hours of my life?" — close on the window: on "hours"
    // # the $200 tag turns over to 8 HOURS; your pocket watch ticks on "life"
    const turn = es(f, hours27 - 6, 12)
    return <Shot cam={{ x: 500, y: 1240, z: lerp(1.6, 1.7, es(f, s27, 120)) }}>
      <Street id="jk-st5" dusk={1} />
      <path d="M420 1206 Q430 1240 430 1260" stroke={INK} strokeWidth={3} fill="none" />
      {turn < 0.5 ? <Tag x={440} y={1300} s={0.55} t="$200" r={-6} flip={turn} /> : <Tag x={440} y={1300} s={0.55} t="8" sub="HOURS" c="#FFF2C8" ink={RED} r={-6} flip={1 - turn} />}
      <Sparkle x={460} y={1300} t={e(f, hours27 + 4, 18)} r={120} />
      <Sparkle x={440} y={1290} t={e(f, buy27, 16)} r={90} c="#FFFFFF" />
      <Cast who="hero" pose={act2(f, [[s27, 'think', 'thinking'], [would, 'hold', 'thinking'], [pay27, 'holdUp', 'thinking']], 2)} at={P(640, 1700, 0.62)} f={f} flip seed={3} />
      {f >= would && <PocketWatch x={570} y={lerp(1440, 1380, es(f, pay27, 10))} s={0.5 * (1 + 0.3 * es(f, pay27, 10))} h={10 + es(f, life27, 20) * 0.25} />}
      <Grade id="jk-g32" tint="#FF9A7A" tintO={0.06} vig={0.45} />
    </Shot>
  }
  // # end: night falls on the street; you walk on without the bag, watch in hand
  const go = es(f, s28, 60)
  return <Shot cam={{ x: 540, y: 1000, z: lerp(1.08, 1.0, es(f, s28, 50)) }}>
    <Street id="jk-st6" night={1} />
    <Cast who="hero" pose={act(f, [[s28, walkStep(f - s28), 'smiling']])} at={P(lerp(560, 900, go), 1660, 0.98)} f={f} seed={3} />
    <Grade id="jk-g33" tint="#A0A8FF" tintO={0.05} vig={0.4} />
  </Shot>
}

export const JACKET1211 = [
  makePiece('jk-hook', 'Same jacket hook: a wide boutique street (THREAD & CO., brick, awning, shop window of jackets, bell door, lamp post, bike); two people walk in; inside the sage boutique one grabs the tan $200 jacket and pays at the till without thinking (card, PAID, bag); the other lifts the same jacket, a hand turns the $200 tag, sweat drop, puts it back and walks out; outside one glows with bags, the other under a small rain cloud; the street dims and two locked PAYSLIP envelopes drop with "?"',
    { canvas: 'tall', mood: 'light', Component: JkHook,
      beats: [...beat('s1', ['', 'walk', 'store']), ...beat('s2', ['', 'jacket', 'without', 'twice']), ...beat('s3', ['', 'looks', 'jacket', 'checks', 'price', 'walks']),
        ...beat('s4', ['', 'richer', 'other']), ...beat('s5', ['', 'something', 'know'])],
      scenes: [S('s1', 'boutique street', ['brick boutique', 'shop window jackets', 'awning', 'bell door', 'lamp post', 'bicycle', 'planters', 'two shoppers']),
        S('s2', 'inside the boutique', ['jacket rack', 'sweater shelves', 'mirror', 'pendant lamps', 'till counter', 'cashier', '$200 tag', 'shopping bag']),
        S('s3:checks', 'tag close-up', ['tan jacket', '$200 tag', 'hand', 'sweat drop']),
        S('s4', 'outside judging', ['boutique street', 'golden glow', 'shopping bags', 'rain cloud', 'two shoppers']),
        S('s5', 'the secret', ['dim street', 'PAYSLIP envelopes', 'padlocks', 'question marks'])],
      sfx: [['s1:store', 'ding', 0.45], ['s2:twice', 'cash', 0.5]] }),
  makePiece('jk-pay', 'The twist: a café barista with a $25 AN HOUR badge and tip jar; a designer in a glass studio with $50 AN HOUR; café time-lapse morning to evening as eight hourglasses fill (8 HOURS); studio with only four hourglasses (4 HOURS); two brass scales with the same jacket and $200 tag, eight vs four hourglasses; a neon night shopping street crowd with bags, you stop and think of an hourglass; close-up till, four $50 bills sprout clocks; a giant hourglass on a night kitchen table pouring coins; office desk day to night with paper stacks; a packed commuter train; grey cubicles with an angry boss, files and a rain cloud',
    { canvas: 'tall', mood: 'light', Component: JkPay,
      beats: [...beat('s6', ['', 'dollars', 'hour']), ...beat('s7', ['', 'fifty']), ...beat('s8', ['', 'costs', 'eight', 'work']), ...beat('s9', ['', 'four']),
        ...beat('s10', ['', 'jacket', 'price', 'different', 'sacrifice']), ...beat('s11', ['', 'never', 'think']), ...beat('s12', ['', 'spend', 'dollars', 'not', 'dollars#2']),
        ...beat('s13', ['', 'time', 'money']), ...beat('s14', ['', 'day', 'night']), ...beat('s15', ['', 'commuting']), ...beat('s16', ['', 'job', 'enjoy'])],
      scenes: [S('s6', 'café', ['espresso machine', 'chalk menu', 'pastry case', 'tip jar', 'window', 'barista', '$25 badge']),
        S('s7', 'design studio', ['glass wall skyline', 'drafting desk', 'blueprint', 'monitor', 'model building', '$50 badge']),
        S('s8', 'café hours', ['window sky changes', 'eight hourglasses', 'jacket on hook', 'tired barista']),
        S('s9', 'studio hours', ['four hourglasses', 'jacket', 'relaxed designer', 'desk']),
        S('s10', 'the scales', ['two brass scales', 'jackets', '$200 tags', 'hourglasses', 'marble table', 'boutique']),
        S('s11', 'night shopping street', ['neon shop fronts', 'SALE signs', 'string lights', 'crowd with bags', 'thought bubble hourglass']),
        S('s12', 'at the till', ['big till', 'cash drawer', '$50 bills', 'hand', 'little clocks']),
        S('s13', 'night kitchen', ['giant hourglass', 'coins', 'kitchen table', 'window moon', 'pendant lamp']),
        S('s14', 'office', ['window day to night', 'desk', 'laptop', 'paper stack', 'mugs']),
        S('s15', 'commuter train', ['train windows', 'hand straps', 'seats', 'commuters']),
        S('s16', 'cubicles', ['grey cubicles', 'ringing phone', 'boss', 'files', 'rain cloud'])],
      sfx: [['s8:eight', 'tick', 0.45], ['s10:different', 'thud', 0.5]] }),
  makePiece('jk-things', 'The things you buy: parcels sliding through the door as you tap BUY; a wardrobe opening on $80 sneakers with a cobweb and dust; a purple gremlin from the TV munching $15 coins as the calendar flips months; a $300 drone soaring on DAY 1 and dusty in a drawer by DAY 7; three small items with tags on a coffee table; everything flying into one tall tower; a month calendar stamped WORK day after day; a dusty storage room; a long receipt ending in an hourglass; a giant $200 tag crossed out; trading a glowing hourglass for the jacket at the till; the boutique window at dusk with hearts and a wallet; the tag turning to 8 HOURS with a pocket watch; walking on at night',
    { canvas: 'tall', mood: 'light', Component: JkThings,
      beats: [...beat('s17', ['', 'things', 'buy', 'without', 'second', 'thought']), ...beat('s18', ['', 'shoes', 'barely', 'wear']), ...beat('s19', ['', 'subscription', 'forgot', 'cancel']),
        ...beat('s20', ['', 'three', 'gadget', 'loses', 'week']), ...beat('s21', ['', 'seem', 'much']), ...beat('s22', ['', 'together', 'working', 'days', 'pay', 'barely', 'remember']),
        ...beat('s23', ['', 'cost', 'purchase']), ...beat('s24', ['', 'not', 'says']), ...beat('s25', ['', 'life', 'exchange']), ...beat('s26', ['', 'want', 'afford']),
        ...beat('s27', ['', 'would', 'buy', 'pay', 'hours', 'life']), ...beat('s28', [''])],
      scenes: [S('s17', 'living room door', ['open door', 'parcels', 'BUY button', 'phone', 'living room']),
        S('s18', 'wardrobe', ['shirts on rail', 'shoe box', 'sneakers', '$80 tag', 'cobweb', 'dust']),
        S('s19', 'TV night', ['TV with app tiles', 'gremlin', 'wallet', '$15 coins', 'month calendar']),
        S('s20', 'gadget', ['drone', 'box', '$300 tag', 'DAY calendar', 'drawer']),
        S('s21', 'coffee table', ['sofa', 'coffee table', 'sneaker', 'phone', 'drone', 'tags']),
        S('s22', 'the pile', ['tower of boxes', 'shoes', 'drones', 'living room']),
        S('s22:working', 'work calendar', ['month calendar', 'WORK stamps', 'desk', 'laptop']),
        S('s22:barely', 'storage room', ['dusty boxes', 'shelves', 'bare bulb', 'question mark']),
        S('s23', 'receipt', ['till', 'long receipt', 'hourglass', 'cashier']),
        S('s24', 'the price tag', ['giant $200 tag', 'red strike', 'jacket']),
        S('s25', 'the trade', ['till counter', 'glowing hourglass', 'jacket', 'cashier']),
        S('s26', 'shop window at dusk', ['boutique window', 'hearts', 'wallet', 'lamp post']),
        S('s27', 'the question', ['window jacket', '8 HOURS tag', 'pocket watch']),
        S('s28', 'night street', ['boutique at night', 'lamp glow', 'walking home'])],
      sfx: [['s27:hours', 'ding', 0.5]] }),
]
