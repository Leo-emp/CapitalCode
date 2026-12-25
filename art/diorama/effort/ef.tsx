// ============================================================
// LOOP SHORT — "SAME TARGET. DIFFERENT EFFORT." (2026-12-06, owner's idea)
// Owner: "90% hesitating to take action (aiming the target up and down but never
// shoot), 9% trying one or two times then give up (shoots 2 times, misses, gives
// up), 1% giving 100% (lots of arrows, at last they hit the target)."
// No music, soft sound effects only, a takeaway line at the end.
//   90% (buyer):      aims up… down… draws… lowers it again. "WHAT IF I MISS?"  SHOTS 0.
//   9%  (investorF):  two shots, two misses → "I QUIT", drops the bow, on the phone.  SHOTS 2.
//   1%  (hero = you): shoots and shoots — misses all over the wall, slowly closer —
//                     then BULLSEYE, the target glows.  SHOTS 38.
// Archery parts shared with art/diorama/goal/goal.tsx; set drawn fresh.
// Still: npx remotion still art/index.tsx EffortLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp } from '../kit'
import { INK, LW, type Cam } from '../pizzafilm/toon'
import { Cast, act, headTopOf, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'
import { world, Room, Slab, Plate, MoneyTag, Bubble, Coin, XW, ZF, SafeZone, LoopHud } from '../loopkit/lk'
import { Arrow, HandBow, AIM, DRAW, handR, chinOf, flight } from '../goal/goal'

export const EF_FPS = 30
export const EF_FRAMES = 540                         // # 18 s
const sec = (s: number) => Math.round(s * EF_FPS)
const T = { start: sec(1.3), hit: sec(12.6), end: sec(13.6), card: sec(14.2), fade: sec(17.4) }

// ------------------------------------------------------------ camera + floors
const CAM: Cam = { x: 0, y: -4.6, z: -14.5, yaw: 0, pitch: 0, f: 2900, cx: 540, cy: 651 }
const { scr, at, wallRect } = world(CAM, 1.7)   // # owner 2026-12-06: characters a bit bigger, "not too big" (was 1.55)
const Y_ALL = 0, Y_TRY = -2.2, Y_WAIT = -4.4, Y_ROOF = -6.6, RH = 2.2
const C = {
  wait: { wall: '#A87AA0', wallS: '#8A5E84', wallD: '#986C92', floor: '#4A2E48', title: '#FFB8F0' },
  tryy: { wall: '#D88A4A', wallS: '#B86E34', wallD: '#C87C40', floor: '#5E3A1E', title: '#FFD0A0' },
  all: { wall: '#4CAF6A', wallS: '#3A8E54', wallD: '#44A060', floor: '#1E4A2C', title: '#B8FFC8' },
}
const ZP = 0.35, TGX = 1.6, TGH = 1.05, TGR = 0.36
const tgt = (y: number) => scr([TGX, y - TGH, ZP])
const tgR = () => scr([TGX + TGR, 0, ZP])[0] - scr([TGX, 0, ZP])[0]

// ------------------------------------------------------------ the shots
// # 9%: two misses, then quits
const TRY_SHOTS = [sec(2.6), sec(4.3)]
const QUIT = sec(5.6)
// # 1%: a shot every 8 frames; misses land all over, creeping closer; the last one is the bullseye
const ALL_SHOTS = Array.from({ length: 38 }, (_, i) => Math.round(lerp(T.start + 10, T.hit - 12, i / 37)))
const FLY = 11
// # where 1% shot i lands, relative to the target centre in metres (deterministic scatter that tightens)
const landOf = (i: number): [number, number] => {
  const n = ALL_SHOTS.length
  if (i === n - 1) return [0, 0]
  const u = i / (n - 1), d = lerp(0.95, 0.18, Math.pow(u, 0.8)) * (0.75 + 0.5 * (((i * 37) % 13) / 13))
  const ang = i * 2.399 + 0.6
  return [Math.cos(ang) * d * 0.9, Math.sin(ang) * d * 0.75]
}

// ------------------------------------------------------------ props
const Target: React.FC<{ y: number; glow: number; f: number }> = ({ y, glow, f }) => {
  const c = tgt(y), r = tgR(), base = scr([TGX, y, ZP])
  return <g>
    <path d={`M${c[0] - r * 0.7} ${base[1]} L${c[0]} ${c[1] - r * 0.4} L${c[0] + r * 0.7} ${base[1]}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <path d={`M${c[0] - r * 0.7} ${base[1]} L${c[0]} ${c[1] - r * 0.4} L${c[0] + r * 0.7} ${base[1]}`} fill="none" stroke="#8A5A32" strokeWidth={7} strokeLinecap="round" />
    {glow > 0 && <circle cx={c[0]} cy={c[1]} r={r * (1.6 + 0.12 * Math.sin(f * 0.4))} fill="#FFE07A" opacity={0.5 * glow} />}
    {[1, 0.78, 0.56, 0.34, 0.14].map((u, i) => <circle key={i} cx={c[0]} cy={c[1]} r={r * u} fill={glow > 0.5 ? (i % 2 ? '#FFF4C0' : '#F6C445') : (i % 2 ? '#FFFFFF' : '#E8473C')} stroke={INK} strokeWidth={i ? 3 : LW} />)}
  </g>
}
const Shots: React.FC<{ y: number; n: number; col: string; pop: number }> = ({ y, n, col, pop }) => {
  // # no box (owner 2026-12-06): "SHOTS 29" on one line, high on the wall between the bow and the target
  const r = wallRect(0.65, y - 1.82, 1.25, y - 1.4)
  return <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${pop})`}>
    <text x={-8} y={r.h * 0.3} textAnchor="end" fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={{ font: '900 28px "Inter"', letterSpacing: 2 }}>SHOTS</text>
    <text x={4} y={r.h * 0.3} textAnchor="start" fill={col} stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: `900 ${Math.round(r.h * 0.75)}px "Inter"` }}>{n}</text>
  </g>
}

// ------------------------------------------------------------ acting
const I = getPose('idle')
const withAim = (p: Pose, d: number): Pose => ({ ...p, r: { ...p.r, sh: p.r.sh + d }, l: { ...p.l, sh: p.l.sh + d * 0.8 } })
const UP = (e: Pose['expression']) => ({ ...withAim(DRAW, -18), expression: e })
const DOWN = (e: Pose['expression']) => ({ ...withAim(AIM, 16), expression: e })
// # 90%: aims up, down, draws, lowers… on a slow cycle, never lets go
const WAIT_KEYS: Key[] = [
  [0, I], [T.start - 8, UP('worried'), 'worried', DOWN('worried'), 46],
  [sec(6.0), getPose('scratchHead'), 'worried'],
  [sec(6.9), DOWN('worried'), 'worried', UP('worried'), 40],
  [sec(10.4), getPose('nervous'), 'worried'],
  [sec(11.2), UP('worried'), 'worried', DOWN('worried'), 44],
  [T.end, getPose('shrug'), 'worried'],
]
const TRY_KEYS: Key[] = [
  [0, I], [T.start - 6, { ...AIM, expression: 'neutral' }],
  [TRY_SHOTS[0] - 12, { ...DRAW, expression: 'neutral' }], [TRY_SHOTS[0], { ...AIM, expression: 'neutral' }], [TRY_SHOTS[0] + 10, { ...AIM, expression: 'worried' }],
  [TRY_SHOTS[1] - 12, { ...DRAW, expression: 'worried' }], [TRY_SHOTS[1], { ...AIM, expression: 'worried' }],
  [TRY_SHOTS[1] + 14, getPose('facepalm'), 'worried'],
  [QUIT, getPose('shrug'), 'angry'],
  [QUIT + 24, getPose('phone'), 'neutral'],
]
const ALL_KEYS: Key[] = [
  [0, I], [T.start - 6, { ...DRAW, expression: 'neutral' }, 'neutral', { ...AIM, expression: 'neutral' }, 8],
  [sec(7.0), { ...DRAW, expression: 'worried' }, 'worried', { ...AIM, expression: 'worried' }, 8],
  [sec(10.5), { ...DRAW, expression: 'angry' }, 'angry', { ...AIM, expression: 'angry' }, 8],
  [T.hit + FLY - 2, getPose('celebrate'), 'smiling'],
  [T.hit + FLY + 30, getPose('fistPump'), 'smiling'],
]

// ============================================================ the scene
export const EffortScene: React.FC<{ f: number }> = ({ f }) => {
  const fly: React.ReactNode[] = []
  const waitAt = at(-0.1, Y_WAIT, ZP), tryAt = at(0.08, Y_TRY, ZP), allAt = at(-0.1, Y_ALL, ZP)   // # right of the plates (bigger cast)
  const waitPose = act(f, WAIT_KEYS), tryPose = act(f, TRY_KEYS), allPose = act(f, ALL_KEYS)
  const aiming = (p: Pose) => p.r.sh < -55 && p.r.sh > -125 && p.l.sh < -30

  // ---------- 90%: the bow stays nocked; never shoots
  const bow = (p: Pose, a: typeof waitAt, nock: boolean) => aiming(p) ? <HandBow g={handR(p, a)} d={chinOf(p, a)} s={a.scale * 1.15} nock={nock} /> : null

  // ---------- 9%: two misses (one into the wall above, one into the floor short of it)
  const tT = tgt(Y_TRY), r = tgR()
  const tryMiss = [[tT[0] - 40, tT[1] - r * 2.1], [tT[0] - r * 1.6, scr([TGX - 0.45, Y_TRY - 0.03, ZP + 0.05])[1]]]
  const tryBow = handR(tryPose, tryAt)
  let tryN = 0
  TRY_SHOTS.forEach((t, i) => {
    if (f >= t && f < t + FLY) { const p = flight([tryBow.x, tryBow.y], tryMiss[i], (f - t) / FLY, i ? 60 : 30); fly.push(<Arrow key={'t' + i} x={p.x} y={p.y} a={p.a} />) }
    if (f >= t + FLY) tryN++
  })
  const dropped = f >= QUIT

  // ---------- 1%: lots of shots
  const aT = tgt(Y_ALL), aBow = handR(allPose, allAt)
  const mPx = r / TGR
  let allN = 0
  ALL_SHOTS.forEach((t, i) => {
    const l = landOf(i), end = [aT[0] + l[0] * mPx - 18, aT[1] + l[1] * mPx]
    if (f >= t && f < t + FLY) { const p = flight([aBow.x, aBow.y], end, (f - t) / FLY, 24); fly.push(<Arrow key={'a' + i} x={p.x} y={p.y} a={p.a} />) }
    if (f >= t + FLY) allN++
  })
  const hitAt = T.hit + FLY - 1
  const glow = easeOut(span(f, hitAt, hitAt + 10))

  const plate = (y: number) => wallRect(-2.1, y - 1.6, -2.1, y - 1.6)
  const head = (p: Pose, a: typeof waitAt) => headTopOf(p, a)
  const titleK = f < sec(1.2) ? 1 : 0

  return (
    <g>
      <rect width={1080} height={1920} fill="#221C2C" />
      <Room c={CAM} id="w" y={Y_WAIT} h={RH} {...C.wait} />
      <Room c={CAM} id="t" y={Y_TRY} h={RH} {...C.tryy} />
      <Room c={CAM} id="a" y={Y_ALL} h={RH} {...C.all} />
      {(() => { const a = plate(Y_WAIT); return <Plate x={a.x} y={a.y} text="90% · HESITATE" col={C.wait.title} big fs={26} /> })()}
      {(() => { const a = plate(Y_TRY); return <Plate x={a.x} y={a.y} text="9% · TRY, THEN QUIT" col={C.tryy.title} big fs={26} /> })()}
      {(() => { const a = plate(Y_ALL); return <Plate x={a.x} y={a.y} text="1% · GIVE IT 100%" col={C.all.title} big fs={26} /> })()}

      <Target y={Y_WAIT} glow={0} f={f} />
      <Target y={Y_TRY} glow={0} f={f} />
      <Target y={Y_ALL} glow={glow} f={f} />
      {/* # the 9% misses, stuck where they landed */}
      {tryMiss.slice(0, tryN).map((q, i) => <Arrow key={'tm' + i} x={q[0]} y={q[1]} a={i ? 28 : -6} s={0.85} />)}
      {/* # every 1% arrow so far, stuck in the wall or the target */}
      {ALL_SHOTS.slice(0, allN).map((_, i) => { const l = landOf(i); return <Arrow key={'am' + i} x={aT[0] + l[0] * mPx - 18} y={aT[1] + l[1] * mPx} a={((i * 7) % 9) - 4} s={0.85} /> })}

      {/* ================= people */}
      <Cast who="buyer" pose={waitPose} at={waitAt} f={f} seed={2} />
      {bow(waitPose, waitAt, true)}
      <Cast who="investorF" pose={tryPose} at={tryAt} f={f} seed={4} />
      {!dropped && bow(tryPose, tryAt, TRY_SHOTS.some((t) => f >= t - 12 && f < t) || f < T.start + 4)}
      {dropped && (() => { const q = scr([-0.35, Y_TRY - 0.02, ZP + 0.1]); const k = easeOut(span(f, QUIT, QUIT + 8)); return <g transform={`translate(${q[0]} ${q[1] - (1 - k) * 80}) rotate(${-90 + (1 - k) * 60})`}>
        <path d="M0 -60 Q26 0 0 60" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d="M0 -60 Q26 0 0 60" fill="none" stroke="#B5703A" strokeWidth={7} strokeLinecap="round" /><path d="M0 -60 L0 60" stroke="#F4F0E6" strokeWidth={2.5} />
      </g> })()}
      <Cast who="hero" pose={allPose} at={allAt} f={f} seed={1} />
      {f < hitAt && bow(allPose, allAt, true)}

      {/* # counters on top of the people: bow tips never hide the numbers */}
      <Shots y={Y_WAIT} n={0} col="#FF8A9A" pop={1} />
      <Shots y={Y_TRY} n={tryN} col="#FFD0A0" pop={1} />
      <Shots y={Y_ALL} n={allN} col="#7CFF9E" pop={f >= hitAt ? 1 + 0.2 * (1 - span(f, hitAt, hitAt + 10)) : 1} />
      {/* ================= slabs + building sides */}
      <Slab c={CAM} y={Y_TRY} trim="#FFD0A0" /><Slab c={CAM} y={Y_WAIT} trim="#FFB8F0" /><Slab c={CAM} y={Y_ROOF + 0.2} />
      {(() => { const a = scr([-XW, Y_ROOF, ZF]), b = scr([XW, Y_ALL + 0.03, ZF]); return <g>
        <rect x={0} y={a[1] - 10} width={a[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
        <rect x={b[0]} y={a[1] - 10} width={1080 - b[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
      </g> })()}
      {(() => { const b = scr([0, Y_ALL + 0.03, ZF]); return <rect x={0} y={b[1]} width={1080} height={1920 - b[1]} fill="#1A1622" /> })()}

      {fly}
      {/* ================= thoughts */}
      {(() => { const h = head(waitPose, waitAt); return <>
        <Bubble f={f} a={sec(3.0)} b={sec(5.2)} x={h.x + 60} y={h.y - 30} text="WHAT IF I MISS?" fs={32} />
        <Bubble f={f} a={sec(7.4)} b={sec(9.6)} x={h.x + 60} y={h.y - 30} text="NOT READY YET…" fs={32} jig={2} />
        <Bubble f={f} a={sec(11.4)} b={sec(13.4)} x={h.x + 60} y={h.y - 30} text="MAYBE TOMORROW" fs={32} jig={-2} />
      </> })()}
      {(() => { const h = head(tryPose, tryAt); return <Bubble f={f} a={QUIT - 4} b={QUIT + 50} x={h.x + 170} y={h.y + 10} text="I QUIT." fs={34} /> })()}
      {f >= hitAt && f < hitAt + 40 && Array.from({ length: 14 }, (_, i) => { const u = (f - hitAt) / 40, ang = (i / 14) * Math.PI * 2; return <Coin key={i} x={aT[0] + Math.cos(ang) * u * 230} y={aT[1] + Math.sin(ang) * u * 230 + u * u * 120} s={0.9} tilt={Math.cos((f - hitAt) * 0.6 + i)} /> })}
      <MoneyTag f={f} a={hitAt} x={aT[0] - 250} y={aT[1] - 20} text="BULLSEYE!" good fs={42} life={60} />

      {/* ================= words: title card, then the YEAR pill (reference layout, owner 2026-12-06) */}
      <LoopHud l1="SAME TARGET." l2="DIFFERENT EFFORT." titleK={titleK} yr={0} ny={0} pop={1} pill="SAME TARGET · DIFFERENT EFFORT" />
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
      <text x={540} y={760} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>You can't hit a target</text>
      <text x={540} y={846} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>you never shoot at.</text>
    </g>
    <g opacity={l2} transform={`translate(0 ${(1 - l2) * 30})`}>
      <text x={540} y={990} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>Keep shooting</text>
      <text x={540} y={1076} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>until you hit it.</text>
    </g>
    <text x={540} y={1260} textAnchor="middle" fill="#CFC6DE" opacity={cta} style={{ font: '700 44px "Inter"' }}>Follow for more valuable insights.</text>
  </g>
}

export const EffortLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, EF_FRAMES - 1)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <SafeZone><EffortScene f={Math.min(f, T.card + 10)} /></SafeZone>   {/* # owner: keep text out of the phone UI */}
      <EndCard f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><SafeZone><EffortScene f={0} /></SafeZone></g>}
    </svg>
  )
}
