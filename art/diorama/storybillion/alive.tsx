// ============================================================
// STORY SHORT — "How to Build a Billion-Dollar Business in 8 Steps": the ALIVE redraws (owner 2026-12-10).
// Owner: "redraw repeated scenes … much more alive like in ref, but keep our characters and drawing style".
// Reference lesson (basketball-trailer Short): one set can stay for a stretch IF it keeps changing — something new
// moves on nearly every phrase (people arrive, objects fly / land / pile up, counters tick, lights change).
// Drawn in our house style: flat fills, ink outlines, our HD cast via Cast/act.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { act, Cast, Shot, Grade, handOf, type At } from '../story/kit'
import { SW, SH, INK, BLUE, SUN, CORAL, MINT, WOOD, GOLD, RED, GREEN, PINK, TEAL, SKY, Grad, Glow, BB, rr, Cloud, Tree, PotPlant, WallClock, Fairy, Coin } from './props'
import { Binder, BarChart } from './props2'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
const CREAM = '#FFF2DC', BRICK = '#D9774E', BRICK2 = '#C4643E', CRUST = '#D99A4E', CRUST2 = '#B8783A'

// ------------------------------------------------------------ small bakery props
// # a loaf of bread (side view)
export const Loaf: React.FC<{ x: number; y: number; s?: number; r?: number; burnt?: number }> = ({ x, y, s = 1, r = 0, burnt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 Q-64 -54 0 -58 Q64 -54 60 0 Z" fill={burnt > 0.5 ? '#5A3A2A' : CRUST} stroke={INK} strokeWidth={5} />
    {[-28, 0, 28].map((cx) => <path key={cx} d={`M${cx - 10} -40 l20 -10`} stroke={burnt > 0.5 ? '#3A2418' : CRUST2} strokeWidth={6} strokeLinecap="round" />)}
  </g>
)
// # a paper bag with a loaf poking out
export const BreadBag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform="rotate(-12)"><rect x={-18} y={-150} width={36} height={90} rx={16} fill={CRUST} stroke={INK} strokeWidth={4} /></g>
    <path d="M-50 -90 H50 L44 0 H-44 Z" fill="#E8C898" stroke={INK} strokeWidth={5} />
    <path d="M-50 -90 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l14 -14" fill="none" stroke={INK} strokeWidth={3} />
  </g>
)
// # an order ticket on the rail (the picture of what was ordered: loaf count dots)
export const Ticket: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number; o?: number; c?: string }> = ({ x, y, s = 1, r = 0, n = 2, o = 1, c = '#FFFFFF' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-34 0 H34 V96 l-8 -8 l-9 8 l-8 -8 l-9 8 l-9 -8 l-8 8 l-9 -8 l-8 8 Z" fill={c} stroke={INK} strokeWidth={4} />
    {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${-14 + (k % 2) * 28} ${24 + Math.floor(k / 2) * 30}) scale(0.24)`}><Loaf x={0} y={20} /></g>)}
  </g>
)
// # a step card: a big number + the picture of that task (dough, oven, box, till)
const STEP_ICON = [
  (c: string) => <g><ellipse cx={0} cy={10} rx={44} ry={26} fill="#F6E6C8" stroke={INK} strokeWidth={4} /><path d="M-20 4 q20 -16 40 0" stroke={c} strokeWidth={5} fill="none" /></g>,
  () => <g><rect x={-44} y={-30} width={88} height={70} rx={10} fill={BRICK} stroke={INK} strokeWidth={4} /><path d="M-30 10 Q0 -20 30 10 V30 H-30 Z" fill="#FFB24A" stroke={INK} strokeWidth={3} /></g>,
  () => <g><rect x={-40} y={-24} width={80} height={60} rx={6} fill="#E8C898" stroke={INK} strokeWidth={4} /><path d="M-40 -6 H40" stroke={INK} strokeWidth={3} /><path d="M-10 -24 V36" stroke={RED} strokeWidth={6} /></g>,
  () => <g><rect x={-40} y={-20} width={80} height={56} rx={8} fill="#3A3E4C" stroke={INK} strokeWidth={4} /><rect x={-30} y={-12} width={60} height={20} rx={3} fill="#7AE0A8" /><circle cx={24} cy={-36} r={14} fill={GOLD} stroke={INK} strokeWidth={3} /></g>,
]
export const StepCard: React.FC<{ x: number; y: number; k: number; s?: number; r?: number; o?: number; glow?: number }> = ({ x, y, k, s = 1, r = 0, o = 1, glow = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + 0.12 * glow)})`} opacity={o}>
    {glow > 0 && <circle r={96} fill="#FFF3B0" opacity={0.6 * glow} />}
    <rect x={-70} y={-80} width={140} height={160} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <circle cx={-42} cy={-52} r={22} fill={[CORAL, SUN, MINT, TEAL][k % 4]} stroke={INK} strokeWidth={4} />
    <text x={-42} y={-42} textAnchor="middle" fill={INK} style={BB(30)}>{k + 1}</text>
    <g transform="translate(6 22)">{STEP_ICON[k % 4](CRUST2)}</g>
  </g>
)
// # rising steam / smoke puffs (t = time in frames; heavy = grey smoke)
export const Puffs: React.FC<{ x: number; y: number; t: number; o?: number; smoke?: boolean; n?: number }> = ({ x, y, t, o = 1, smoke, n = 4 }) => o <= 0.01 ? null : (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const p = ((t / 40) + k / n) % 1
    return <circle key={k} cx={x + Math.sin(p * 6 + k) * 22} cy={y - p * 220} r={18 + p * (smoke ? 46 : 26)} fill={smoke ? '#6A6A72' : '#FFFFFF'} stroke={smoke ? INK : 'none'} strokeWidth={2} opacity={(1 - p) * (smoke ? 0.85 : 0.55)} /> })}</g>
)

// ------------------------------------------------------------ the set
// # YOUR BAKERY (step 7 "your move"): warm cream tiles, a big brick oven with two glowing doors, an order rail with
// # tickets across the top, a conveyor running in front of the oven to the bagging end, a front door with a bell on the
// # left, a shop window onto the street (the queue outside) on the right, pendant lamps + bunting, a wall chart.
// # Everything that moves is driven from the piece (belt = how far the belt has travelled, heat = oven glow, dark = lights off).
export const Bakery: React.FC<{ id: string; f: number; belt?: number; heat?: number; dark?: number; bell?: number; closed?: number; outside?: React.ReactNode }> = ({ id, f, belt = 0, heat = 1, dark = 0, bell = 0, closed = 0, outside }) => (
  <g>
    <Grad id={id} top="#FFE6C4" bottom={CREAM} h={1340} />
    {/* # tiled lower wall */}
    {Array.from({ length: 10 * 5 }, (_, k) => <rect key={k} x={(k % 10) * 108 + (Math.floor(k / 10) % 2) * 54 - 54} y={1060 + Math.floor(k / 10) * 52} width={104} height={48} rx={6} fill={Math.floor(k / 10) % 2 ? '#BFE6DA' : '#CFEFE4'} stroke="#9ACFC0" strokeWidth={3} />)}
    <rect x={0} y={1050} width={SW} height={14} fill={WOOD} stroke={INK} strokeWidth={4} />
    {/* # front door (left) with a round window and the shop bell */}
    <rect x={30} y={560} width={220} height={760} rx={10} fill={TEAL} stroke={INK} strokeWidth={8} />
    <circle cx={140} cy={760} r={62} fill={SKY} stroke={INK} strokeWidth={6} /><Cloud x={130} y={760} s={0.22} />
    <circle cx={222} cy={960} r={12} fill={GOLD} stroke={INK} strokeWidth={4} />
    <g transform={`translate(140 520) rotate(${Math.sin(f * 0.9) * 28 * bell})`}><path d="M0 -40 V-10" stroke={INK} strokeWidth={4} /><path d="M-22 18 Q-22 -14 0 -14 Q22 -14 22 18 Z" fill={GOLD} stroke={INK} strokeWidth={4} /><circle cx={0} cy={22} r={6} fill={INK} /></g>
    {/* # door sign flips OPEN → CLOSED */}
    <g transform="translate(140 900)"><path d="M-40 -60 L0 -90 L40 -60" stroke={INK} strokeWidth={3} fill="none" />
      <g transform={`scale(1 ${Math.abs(Math.cos(closed * Math.PI))})`}><rect x={-70} y={-60} width={140} height={60} rx={10} fill={closed > 0.5 ? RED : GREEN} stroke={INK} strokeWidth={4} />
        <text x={0} y={-18} textAnchor="middle" fill="#FFFFFF" style={BB(34)}>{closed > 0.5 ? 'CLOSED' : 'OPEN'}</text></g></g>
    {/* # the brick oven */}
    <path d="M290 1060 V470 Q450 360 610 470 V1060 Z" fill={BRICK} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 22 }, (_, k) => <rect key={k} x={300 + (k % 4) * 78 + (Math.floor(k / 4) % 2) * 39} y={500 + Math.floor(k / 4) * 96} width={64} height={30} rx={4} fill={BRICK2} opacity={0.7} />)}
    <rect x={400} y={240} width={100} height={230} fill={BRICK2} stroke={INK} strokeWidth={6} />
    {[600, 840].map((oy, k) => <g key={oy}>
      <path d={`M340 ${oy + 130} V${oy + 40} Q450 ${oy - 30} 560 ${oy + 40} V${oy + 130} Z`} fill="#3A2418" stroke={INK} strokeWidth={6} />
      <path d={`M360 ${oy + 126} V${oy + 50} Q450 ${oy - 6} 540 ${oy + 50} V${oy + 126} Z`} fill="#FF9A3A" opacity={0.25 + 0.75 * heat * (0.85 + 0.15 * Math.sin(f * 0.35 + k))} />
      <Glow id={`${id}-o${k}`} x={450} y={oy + 90} r={190} c="#FFB24A" o={0.45 * heat * (1 - dark * 0.5)} />
      <rect x={330} y={oy + 130} width={240} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /></g>)}
    {/* # shop window (right) onto the street — whatever is outside is drawn by the piece */}
    <rect x={660} y={380} width={390} height={560} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <svg x={672} y={392} width={366} height={536}><rect width={366} height={536} fill={SKY} />
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={k * 80 - 10} y={150 + rr(k + 3) * 90} width={70} height={400} fill={['#A8CDEB', '#B8D8F2', '#C4DCF0'][k % 3]} stroke={INK} strokeWidth={2} />)}
      <rect y={420} width={366} height={116} fill="#E8DCC8" /><Tree x={320} y={430} s={0.5} /><Cloud x={90} y={80} s={0.35} />
      <g transform="translate(-672 -392)">{outside}</g></svg>
    <path d="M660 380 H1050 L1030 450 H680 Z" fill={CORAL} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${690 + k * 64} 380 L${698 + k * 60} 450`} stroke="#FFFFFF" strokeWidth={16} opacity={0.6} />)}
    <path d="M855 450 V940" stroke="#FFFFFF" strokeWidth={12} /><path d="M855 450 V940" stroke={INK} strokeWidth={3} />
    {/* # order rail with ticket clips (tickets drawn by the piece) */}
    <rect x={270} y={150} width={780} height={16} rx={8} fill="#C8D0DC" stroke={INK} strokeWidth={4} />
    {/* # pendant lamps + bunting */}
    {[200, 640, 960].map((gx) => <g key={gx}><path d={`M${gx} 0 V${gx === 640 ? 190 : 230}`} stroke={INK} strokeWidth={4} /><path d={`M${gx - 46} ${gx === 640 ? 240 : 280} Q${gx - 36} ${gx === 640 ? 186 : 226} ${gx} ${gx === 640 ? 186 : 226} Q${gx + 36} ${gx === 640 ? 186 : 226} ${gx + 46} ${gx === 640 ? 240 : 280} Z`} fill={SUN} stroke={INK} strokeWidth={5} />
      <Glow id={`${id}-l${gx}`} x={gx} y={gx === 640 ? 260 : 300} r={230} c="#FFF0C0" o={0.4 * (1 - dark)} /></g>)}
    <Fairy x0={0} x1={270} y={300} sag={36} n={6} />
    <WallClock x={1000} y={1000} s={0.7} />
    {/* # conveyor in front of the oven: belt top at y 1150 from x 250 to 1080, rollers turn with the belt */}
    <rect x={250} y={1150} width={830} height={40} rx={20} fill="#4A4E5C" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${250 + ((k * 64 + belt) % 830)} 1156 v28`} stroke="#7A7E8C" strokeWidth={6} />)}
    {[290, 560, 830, 1040].map((lx) => <g key={lx}><circle cx={lx} cy={1170} r={14} fill="#C8D0DC" stroke={INK} strokeWidth={3} /><path d={`M${lx} 1170 l${Math.cos(belt / 14) * 12} ${Math.sin(belt / 14) * 12}`} stroke={INK} strokeWidth={3} /><rect x={lx - 8} y={1190} width={16} height={130} fill="#8A8E9C" stroke={INK} strokeWidth={4} /></g>)}
    {/* # floor */}
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#F2D9B0" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1360 + k * 100} H${SW}`} stroke="#E2C494" strokeWidth={5} />)}
    {Array.from({ length: 24 }, (_, k) => <path key={k} d={`M${(k % 4) * 280 + (Math.floor(k / 4) % 2) * 140} ${1320 + Math.floor(k / 4) * 100} v100`} stroke="#E2C494" strokeWidth={5} />)}
    <rect x={0} y={1312} width={SW} height={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <PotPlant x={1030} y={1380} s={0.6} pot={CORAL} />
    {dark > 0 && <rect x={0} y={0} width={SW} height={SH} fill="#1A1E3A" opacity={0.68 * dark} />}
  </g>
)

// ------------------------------------------------------------ STEP SEVEN "your move" (s23–s24), one living set
// # s23  Your move: write down how every repeated task is done, step by step, so your team can do it without you.
// # s24  If your business only works when you're there, it stops when you stop. Systems keep it growing without you.
// # Beats (something new on every phrase):
// #  "Your move"            you alone, juggling: tickets keep popping onto the rail, the belt crawls, you rush loaf to bag
// #  "write down"           you pull out a binder, flip it open
// #  "every / repeated / task / done"   step cards 1–4 fly out of the binder and pin up on the wall, one per word
// #  "step by step"         cards glow 1 → 4 in turn
// #  "so your team"         the bell rings, two staff walk in through the door
// #  "can do it"            they read the cards and get to work: one loads the oven, one bags; the belt speeds up
// #  "without you"          you hang your apron and walk out of the door (bell swings)
// #  "If … only works when you're there"   back to you alone: you sprint oven → belt → till, tickets piling
// #  "it stops when you stop"              you sit down — belt stops, oven smokes, loaves burn, sign flips CLOSED, lights dim
// #  "Systems keep it growing"             lights back, team working at speed, queue flows in, coins jump into the till,
// #                                        the wall chart climbs; you outside the window waving, phone in hand
export const YourBakery: React.FC<{ f: number; c: (cue: string) => number }> = ({ f, c }) => {
  const s23 = c('s23'), write23 = c('s23:write'), every23 = c('s23:every'), repeated23 = c('s23:repeated'), task23 = c('s23:task'), done23 = c('s23:done'),
    step1 = c('s23:step'), by23 = c('s23:by'), step2 = c('s23:step#2'), so23 = c('s23:so'), team23 = c('s23:team'), can23 = c('s23:can'), it23 = c('s23:it'), without23 = c('s23:without')
  const s24 = c('s24'), business24 = c('s24:business'), only24 = c('s24:only'), works24 = c('s24:works'), there24 = c('s24:there'), stops24 = c('s24:stops'), stop24 = c('s24:stop'),
    systems24 = c('s24:systems'), keep24 = c('s24:keep'), growing24 = c('s24:growing'), without24 = c('s24:without')
  const phase = f < so23 ? 'write' : f < s24 ? 'team' : f < systems24 ? 'stop' : 'run'

  // # step cards: four of them, flying from the binder to the wall on each word, then glowing in turn on "step by step"
  const cardAt = [every23, repeated23, task23, done23]
  const wall = [[340, 300], [490, 300], [640, 300], [790, 300]] as const
  const glowAt = [step1, by23, step2, step2 + 6]
  const cardsUp = phase !== 'stop'

  // # belt speed: crawl alone, fast with the team, dead when you stop, fastest with systems
  const speed = phase === 'write' ? 2 : phase === 'team' ? lerp(2, 9, span(f, can23, it23 + 10)) : phase === 'stop' ? lerp(4, 0, span(f, stops24, stop24 + 8)) : 12
  const belt = f * speed
  const dark = phase === 'stop' ? easeInOut(span(f, stop24, stop24 + 14)) : phase === 'run' ? lerp(0.6, 0, easeOut(span(f, systems24, systems24 + 8))) : 0
  const smoke = phase === 'stop' ? pop(f, stops24 + 4, 14) : 0
  const closed = phase === 'stop' ? easeInOut(span(f, stop24 + 4, stop24 + 16)) : 0
  const bell = phase === 'team' ? Math.max(clamp01(1 - (f - team23) / 30) * (f >= so23 ? 1 : 0), clamp01(1 - (f - without23 - 14) / 30) * (f >= without23 + 14 ? 1 : 0)) : phase === 'run' ? clamp01(1 - (f - keep24) / 30) * (f >= keep24 ? 1 : 0) : 0

  // # loaves riding the belt (start x 250 → bag end x 1040); spacing 170
  const loaves = Array.from({ length: 6 }, (_, k) => ((belt * 1.0 + k * 170) % 1020) + 220).filter((x) => x < 1050)

  // # tickets on the rail: a few while alone, piling up in "stop", cleared when the system runs
  const nT = phase === 'write' ? Math.min(5, 2 + Math.floor((f - s23) / 8)) : phase === 'team' ? Math.max(1, 5 - Math.floor((f - can23) / 6)) : phase === 'stop' ? Math.min(9, 3 + Math.floor((f - s24) / 6)) : 2
  const tickets = Array.from({ length: 9 }, (_, k) => k < nT ? <Ticket key={k} x={300 + k * 84} y={162} s={0.95} r={(rr(k + 2) - 0.5) * 14 + (phase === 'stop' ? Math.sin(f * 0.6 + k) * 4 : 0)} n={1 + (k % 3)} o={pop(f, (phase === 'write' ? s23 : s24) + k * 8, 6)} c={phase === 'stop' && k > 3 ? '#FFE0E0' : '#FFFFFF'} /> : null)

  // # the queue outside the window: grows in "stop" (they frown), flows in during "run"
  const outside = <g>{Array.from({ length: 5 }, (_, k) => { const x = 720 + k * 70 - (phase === 'run' ? ((f - systems24) * 3 + k * 0) % 70 : 0)
    return <Cast key={k} who={['stGuestA', 'stGuestB', 'blFriendA', 'plMum', 'blFriendB'][k]} pose={act(f, [[s23, 'idle', 'neutral'], [s24, phase === 'stop' ? 'armsCrossed' : 'idle', phase === 'stop' ? 'angry' : 'smiling'], [systems24 + k * 3, 'waveA', 'smiling', 'waveB', 12]])} at={P(x, 980, 0.5)} f={f} flip seed={k + 4} o={phase === 'stop' ? pop(f, s24 + k * 6, 8) : 1} /> })}
    {phase === 'run' && <Cast who="hero" pose={act(f, [[systems24, 'phone', 'smiling'], [keep24, 'waveA', 'smiling', 'waveB', 10]])} at={P(850, 1100, 0.78)} f={f} />}</g>

  // # camera: push toward the wall cards while writing, wide for the team, slow push on you alone, wide + rise when it runs
  const cam = phase === 'write' ? { x: lerp(620, 540, easeInOut(span(f, write23, done23 + 10))), y: lerp(1240, 1000, easeInOut(span(f, write23, done23 + 10))), z: lerp(1.3, 1.12, easeInOut(span(f, write23, done23 + 10))) }
    : phase === 'team' ? { x: 540, y: lerp(1300, 1200, easeOut(span(f, so23, team23 + 14))), z: lerp(1.3, 1.18, easeOut(span(f, so23, team23 + 14))) }
    : phase === 'stop' ? { x: 560, y: lerp(1150, 1250, easeInOut(span(f, s24, stop24))), z: lerp(1.15, 1.38, easeInOut(span(f, s24, stop24))) }
    : { x: 620, y: lerp(1260, 1060, easeOut(span(f, systems24, growing24 + 10))), z: lerp(1.3, 1.12, easeOut(span(f, systems24, growing24 + 10))) }

  // # YOU: alone (write / stop) you rush around; in "team" you leave; in "run" you're outside (drawn in the window)
  const heroPose = phase === 'write'
    ? act(f, [[s23, 'carry', 'worried'], [s23 + 14, 'runA', 'worried', 'runB', 8], [write23 - 4, 'hold', 'thinking'], [every23, 'present', 'thinking'], [step1, 'point', 'smiling']])
    : phase === 'team'
      ? act(f, [[so23, 'waveA', 'smiling'], [can23, 'thumbsUp', 'smiling'], [without23 - 2, 'walkA', 'smiling', 'walkB', 10]])
      : act(f, [[s24, 'runA', 'worried', 'runB', 7], [business24, 'carry', 'worried'], [works24, 'runA', 'worried', 'runB', 7], [there24, 'reachUp', 'worried'], [stops24, 'slump', 'worried'], [stop24 + 6, 'despair', 'worried']])
  const heroX = phase === 'write' ? (f < write23 - 4 ? lerp(760, 460, easeInOut(span(f, s23 + 14, write23 - 6))) : 460)
    : phase === 'team' ? lerp(560, 140, easeInOut(span(f, without23 - 2, without23 + 18)))
    : f < stops24 ? 300 + Math.abs(Math.sin((f - s24) / 14)) * 520 : 620
  const heroAt = P(heroX, 1780, 1.2), heroHand = handOf(heroPose, heroAt, phase === 'team' && f > without23 - 2)

  return <Shot cam={cam}>
    <Bakery id={`y7-${phase}`} f={f} belt={belt} heat={phase === 'stop' ? 1 - smoke * 0.5 : 1} dark={dark} bell={bell} closed={closed} outside={outside} />
    {tickets}
    {/* # the step cards on the wall (fly from your binder in "write"; pinned + glowing in "team" / "run") */}
    {cardsUp && wall.map(([wx, wy], k) => {
      const t = phase === 'write' ? easeInOut(span(f, cardAt[k], cardAt[k] + 12)) : 1
      const fromX = heroHand.x + 60, fromY = heroHand.y - 20
      const g = phase === 'write' ? clamp01(1 - Math.abs(f - glowAt[k] - 4) / 8) : phase === 'run' ? 0.5 + 0.5 * Math.sin((f - systems24) * 0.25 - k) : 0
      return <StepCard key={k} k={k} x={lerp(fromX, wx, t)} y={lerp(fromY, wy + 140, t) - Math.sin(t * Math.PI) * 180} s={lerp(0.35, 0.95, t)} r={lerp(-30, (k % 2 ? 5 : -5), t)} o={phase === 'write' ? (f >= cardAt[k] ? 1 : 0) : 1} glow={g} />
    })}
    {/* # loaves on the belt (burnt + still in "stop") and steam / smoke from the oven */}
    {loaves.map((x, k) => <Loaf key={k} x={x} y={1150} s={0.62} burnt={phase === 'stop' && smoke > 0.5 ? 1 : 0} />)}
    <Puffs x={450} y={250} t={f} o={phase === 'stop' ? 0.3 : 0.9} />
    <Puffs x={450} y={700} t={f} smoke n={6} o={smoke} /><Puffs x={450} y={940} t={f + 13} smoke n={6} o={smoke} /><Puffs x={450} y={250} t={f + 7} smoke n={5} o={smoke} />
    {/* # it stops: a big CLOSED sign drops into the window, and the unserved tickets flutter down off the rail */}
    {phase === 'stop' && <g transform={`translate(855 ${lerp(300, 600, easeOut(span(f, stop24, stop24 + 10)))}) rotate(${Math.sin((f - stop24) * 0.3) * 6 * (1 - span(f, stop24 + 10, stop24 + 40))})`} opacity={pop(f, stop24, 4)}>
      <path d="M-90 -110 L0 -170 L90 -110" stroke={INK} strokeWidth={5} fill="none" /><rect x={-170} y={-110} width={340} height={130} rx={18} fill={RED} stroke={INK} strokeWidth={7} />
      <text x={0} y={-22} textAnchor="middle" fill="#FFFFFF" style={BB(84)}>CLOSED</text></g>}
    {phase === 'stop' && Array.from({ length: 6 }, (_, k) => { const t = span(f, stops24 + k * 4, stops24 + k * 4 + 26); return t > 0 ? <Ticket key={`fall${k}`} x={330 + k * 120 + Math.sin(t * 8 + k) * 30} y={lerp(170, 1560, easeInOut(t))} r={Math.sin(t * 6 + k) * 40} s={0.95} n={1 + (k % 3)} c="#FFE0E0" /> : null })}
    {/* # bagging end: bags pile up as the team / system works */}
    {Array.from({ length: phase === 'team' ? Math.min(4, Math.floor(clamp01(span(f, can23, without23 + 20)) * 5)) : phase === 'run' ? Math.min(6, 1 + Math.floor((f - systems24) / 8)) : 0 }, (_, k) =>
      <BreadBag key={k} x={940 + (k % 3) * 46} y={1300 - Math.floor(k / 3) * 70} s={0.55} />)}
    {/* # wall chart climbs when systems run */}
    {phase === 'run' && <BarChart x={560} y={300} s={0.62} v={easeOut(span(f, keep24, growing24 + 16))} />}
    {/* # the team (staff walk in on "so your team"; work at speed in "run") */}
    {(phase === 'team' || phase === 'run') && (() => {
      const t0 = phase === 'team' ? team23 : systems24
      const inA = phase === 'team' ? easeOut(span(f, so23, can23 + 4)) : 1, inB = phase === 'team' ? easeOut(span(f, team23, it23 + 4)) : 1
      const pA = act(f, [[t0, phase === 'team' ? 'walkA' : 'push', 'smiling', phase === 'team' ? 'walkB' : 'pull', 10], [phase === 'team' ? can23 + 4 : t0 + 1, 'read', 'thinking'], [phase === 'team' ? it23 : t0 + 2, 'push', 'smiling', 'pull', 12]])
      const pB = act(f, [[t0, phase === 'team' ? 'walkA' : 'carry', 'smiling', phase === 'team' ? 'walkB' : undefined, 10], [phase === 'team' ? it23 + 4 : t0 + 1, 'carry', 'smiling'], [phase === 'team' ? without23 : keep24, 'offer', 'smiling']])
      return <g>
        <Cast who="blStaffA" pose={pA} at={P(lerp(120, 440, inA), 1760, 1.12)} f={f} />
        <Cast who="blStaffB" pose={pB} at={P(lerp(120, 820, inB), 1780, 1.12)} f={f} flip={inB > 0.98} />
        {phase === 'run' && <Cast who="plDad" pose={act(f, [[systems24, 'walkA', 'smiling', 'walkB', 10], [keep24, 'receive', 'smiling']])} at={P(lerp(80, 660, easeOut(span(f, systems24, keep24 + 6))), 1800, 1.08)} f={f} />}
      </g>
    })()}
    {/* # YOU (inside, except in "run"), holding the binder while writing, a loaf while rushing */}
    {phase !== 'run' && <Cast who="hero" pose={heroPose} at={heroAt} f={f} flip={phase === 'team' && f > without23 - 2} />}
    {phase === 'write' && f >= write23 - 4 && <Binder x={heroHand.x + 60} y={heroHand.y - 10} s={0.34} r={-8} n={clamp01(span(f, every23, done23 + 6)) * 4} />}
    {(phase === 'write' && f < write23 - 4) || (phase === 'stop' && f < stops24) ? <Loaf x={heroHand.x} y={heroHand.y + 10} s={0.5} /> : null}
    {/* # coins hop into the till when it runs */}
    {phase === 'run' && Array.from({ length: 5 }, (_, k) => { const t = span(f, keep24 + k * 7, keep24 + k * 7 + 14); return t > 0 && t < 1 ? <Coin key={k} x={lerp(700, 980, t)} y={lerp(1600, 1300, t) - Math.sin(t * Math.PI) * 200} s={0.6} /> : null })}
    <Grade id={`y7-${phase}-g`} tint={phase === 'stop' ? '#A8B8FF' : '#FFE2B0'} tintO={0.05} vig={phase === 'stop' ? 0.45 : 0.3} />
  </Shot>
}
