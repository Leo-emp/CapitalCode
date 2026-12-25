// ============================================================
// LOOP SHORT — "YOUR WHOLE WORKING LIFE" (2026-12-02)
// Owner picked it from the "stir emotions, relatable" list. No voice, ~14 s,
// understood just by looking.
// The picture: a two-floor cut-away office. Downstairs you type at your desk;
// a big AGE board ticks 22 → 65 and your hair goes grey, your back bends,
// the seasons spin past the window. Every coin your work makes shoots up a
// tube to the boss's floor: his pile grows and the view from his window
// upgrades — small car → sports car → mansion → yacht. Your jar gets a coin
// now and then. At 65 a tiny gift drops down the tube: a gold watch.
// "43 years. One watch." You shuffle out; a young you sits down → loop.
// Cast: hero (young → heroMid → heroOld looks) · investor = the boss.
// Set drawn fresh with the toon 3D projection engine (art/diorama/pizzafilm/toon.tsx).
// Still: npx remotion still art/index.tsx LifeLoop out.png --frame=120
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp, rnd } from '../kit'
import { pj, Poly, Line, Box, INK, LW, type Cam, type V } from '../pizzafilm/toon'
import { Cast, act, handOf, walking, POSE_X, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'

export const LIFE_FPS = 30
export const LIFE_FRAMES = 420                      // # 14 s loop
const sec = (s: number) => Math.round(s * LIFE_FPS)

// ------------------------------------------------------------ palette (grey-blue office under a gold penthouse)
const P = {
  white: '#FFFFFF', bg: '#2E2A3E',
  facade: '#6A7A9A', facadeS: '#55647F', slab: '#3A3448', slabT: '#5A5068',
  topWall: '#F4E2B0', topWallS: '#E6CC8A', topFloor: '#8A4A3A', topFloorT: '#7A3E30',
  offWall: '#C9D3DE', offWallS: '#AEBBCA', offFloor: '#6E7A8C',
  wood: '#8A5232', woodS: '#6A3A22', woodT: '#A8683E',
  grey: '#8C96A6', greyS: '#5E6878', greyT: '#C2CAD6',
  coin: '#F6C445', coinS: '#D99A1E', coinT: '#FFE58A',
  gold: '#F6C445', red: '#E8473C', green: '#57C27A',
}

// ------------------------------------------------------------ story clock (frames)
export const T = {
  workA: sec(0.3), workB: sec(9.4),                 // # 43 years of work
  watchDrop: sec(9.7), watchLand: sec(10.2),        // # a small gift comes DOWN the tube
  open: sec(10.5), hold: sec(10.75),
  laugh: sec(10.6), laughOut: sec(12.3),
  walkA: sec(11.8), walkB: sec(13.4),               // # you shuffle out
  cap: sec(10.9), capOut: sec(13.3),
  fade: sec(13.35),
}
// # age: 22 → 65 over the working years
const ageU = (f: number) => easeInOut(span(f, T.workA, T.workB) * 0.9 + 0.1 * span(f, T.workA, T.workB))
const ageOf = (f: number) => Math.round(22 + 43 * span(f, T.workA, T.workB))

// ------------------------------------------------------------ camera + world (metres; x right, y down, z into screen)
const CAM: Cam = { x: 0, y: -2.75, z: -14.0, yaw: 0, pitch: 0, f: 3200, cx: 540, cy: 900 }
const Y0 = 0, Y1 = -3.0, Y2 = -5.5
const ZF = -0.9, ZB = 1.2, XW = 2.2
const scr = (v: V) => { const q = pj(CAM, v); return [q[0], q[1]] as [number, number] }
const pxPerM = (z: number) => CAM.f / (z - CAM.z)
const CS = (pxPerM(0.25) * 1.85) / 560
const at = (x: number, y: number, z: number) => { const q = scr([x, y, z]); return { x: q[0], y: q[1], scale: CS * pxPerM(z) / pxPerM(0.25) } }

// ------------------------------------------------------------ the coins your work makes
const COIN_EVERY = 7                                // # one coin every 7 frames of work
const TO_JAR = 7                                    // # every 7th coin is yours; the rest go up
const DESK = { x0: -0.5, x1: 1.0, top: -0.7, z0: 0.2, z1: 0.58 }
const MON: V = [0.22, DESK.top - 0.36, 0.36]   // # top of the laptop lid          // # the monitor's top (coins pop out here)
const JAR: V = [0.82, DESK.top, 0.28]
const KB: V = [0.22, DESK.top, 0.36]
const SIT_LIFT = 45                                  // # px the seated anchor is raised (tuned by eye)                // # the keyboard (your hands rest here while you type)
const TUBE_X = 1.55, TUBE_Z = 1.05, MOUTH_Y = -1.75  // # the tube runs up the back wall
const SPOUT_Y = Y1 - 1.75                            // # …and spits coins onto the boss's pile
const PILE_X = 1.08, PILE_W = 0.72
const FLY = 12, RIDE = 10, FALL = 10
const coinsMade = (f: number) => f < T.workA ? 0 : Math.floor((Math.min(f, T.workB) - T.workA) / COIN_EVERY) + 1
const PILE0 = 30                                     // # the boss already has a big pile on day one
const pileH = (n: number) => Math.min(1.15, 0.42 + 0.022 * n)

// # the boss's window view upgrades as his pile grows
const PRIZES = ['car', 'sports', 'house', 'yacht'] as const
const prizeOf = (f: number) => { const a = ageOf(f); return a < 32 ? 0 : a < 44 ? 1 : a < 55 ? 2 : 3 }
const prizeSwap = (f: number) => [32, 44, 55].map((a) => T.workA + ((a - 22) / 43) * (T.workB - T.workA))

// ------------------------------------------------------------ props
const Coin: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.2, Math.abs(tilt))} ${s})`}>
    <circle r={20} fill={P.coin} stroke={INK} strokeWidth={3.5} />
    <circle r={13} fill="none" stroke={P.coinS} strokeWidth={3} />
    <text y={7} textAnchor="middle" fill={P.coinS} style={{ font: '900 19px "Inter"' }}>$</text>
  </g>
)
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
const Room: React.FC<{ y: number; h: number; wall: string; wallS: string; floor: string; id: string; boards?: string }> = ({ y, h, wall, wallS, floor, id, boards }) => {
  const top = y - h + 0.22
  return <g>
    <Poly c={CAM} v={[[-XW, top, ZB], [XW, top, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wall} />
    <Poly c={CAM} v={[[-XW, y - 0.6, ZB], [XW, y - 0.6, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wallS} stroke={false} />
    <Line c={CAM} a={[-XW, y - 0.6, ZB]} b={[XW, y - 0.6, ZB]} w={4} />
    <Poly c={CAM} v={[[-XW, top, ZF], [-XW, top, ZB], [-XW, y, ZB], [-XW, y, ZF]]} fill={wallS} />
    <Poly c={CAM} v={[[XW, top, ZF], [XW, top, ZB], [XW, y, ZB], [XW, y, ZF]]} fill={wallS} />
    <Poly c={CAM} v={[[-XW, y, ZF], [XW, y, ZF], [XW, y, ZB], [-XW, y, ZB]]} fill={floor} />
    {boards
      ? Array.from({ length: 7 }, (_, k) => <Line key={id + k} c={CAM} a={[-XW, y, ZF + k * 0.3]} b={[XW, y, ZF + k * 0.3]} w={3} col={boards} />)
      : Array.from({ length: 11 }, (_, k) => <Line key={id + k} c={CAM} a={[-XW + k * 0.44, y, ZF]} b={[-XW + k * 0.44, y, ZB]} w={2.5} col="#00000022" />)}
  </g>
}
const Slab: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <Poly c={CAM} v={[[-XW - 0.25, y - 0.22, ZF], [XW + 0.25, y - 0.22, ZF], [XW + 0.25, y + 0.02, ZF], [-XW - 0.25, y + 0.02, ZF]]} fill={P.slab} />
    <Line c={CAM} a={[-XW - 0.25, y - 0.17, ZF]} b={[XW + 0.25, y - 0.17, ZF]} w={3} col={P.slabT} />
  </g>
)
const wallRect = (x0: number, y0: number, x1: number, y1: number, z = ZB - 0.01) => { const a = scr([x0, y0, z]), b = scr([x1, y1, z]); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] } }

// # the view from the boss's window: what his pile buys him
const Prize: React.FC<{ kind: typeof PRIZES[number]; x: number; y: number; w: number; h: number; pop: number }> = ({ kind, x, y, w, h, pop }) => {
  const cx = x + w / 2, gy = y + h * 0.82, k = 1 + 0.15 * pop
  return <g>
    {/* # sky + ground (sea for the yacht) */}
    <rect x={x} y={y} width={w} height={h} fill={kind === 'yacht' ? '#8FD6F5' : '#A8DCF2'} />
    <rect x={x} y={gy} width={w} height={h - (gy - y)} fill={kind === 'yacht' ? '#2E8AC8' : '#7ABF6A'} />
    <circle cx={x + w * 0.82} cy={y + h * 0.2} r={24} fill="#FFE07A" stroke={INK} strokeWidth={3} />
    <g transform={`translate(${cx} ${gy}) scale(${k})`}>
      {kind === 'car' && <g>
        <path d="M-80 0 L-80 -32 L-50 -36 L-30 -62 L30 -62 L50 -36 L80 -30 L80 0 Z" fill="#9AA8B8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-22 -56 L22 -56 L36 -38 L-36 -38 Z" fill="#DFF3FA" stroke={INK} strokeWidth={3} />
        {[-50, 50].map((dx) => <circle key={dx} cx={dx} cy={0} r={16} fill="#2A2A30" stroke={INK} strokeWidth={3} />)}
      </g>}
      {kind === 'sports' && <g>
        <path d="M-130 0 L-130 -22 L-60 -34 L-20 -58 L50 -58 L90 -32 L130 -26 L130 0 Z" fill="#E8473C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-12 -52 L44 -52 L72 -34 L-40 -34 Z" fill="#DFF3FA" stroke={INK} strokeWidth={3} />
        <path d="M-130 -22 L-150 -34 L-120 -30" fill="#B42E26" stroke={INK} strokeWidth={3} />
        {[-82, 82].map((dx) => <g key={dx}><circle cx={dx} cy={0} r={20} fill="#2A2A30" stroke={INK} strokeWidth={3} /><circle cx={dx} cy={0} r={8} fill={P.gold} /></g>)}
      </g>}
      {kind === 'house' && <g>
        <rect x={-160} y={-120} width={320} height={120} fill="#FFF4DC" stroke={INK} strokeWidth={4} />
        <path d="M-180 -120 L0 -196 L180 -120 Z" fill="#B5553A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {[-110, -50, 50, 110].map((dx) => <rect key={dx} x={dx - 20} y={-96} width={40} height={40} fill="#8FD6F5" stroke={INK} strokeWidth={3} />)}
        <rect x={-22} y={-60} width={44} height={60} fill="#7A4A9A" stroke={INK} strokeWidth={3} />
        {[-140, 140].map((dx) => <rect key={dx} x={dx - 10} y={-120} width={20} height={120} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
      </g>}
      {kind === 'yacht' && <g>
        <path d="M-200 -40 L200 -40 L160 6 L-170 6 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-120 -40 L-100 -80 L110 -80 L140 -40 Z" fill="#EEF3FA" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-60 -80 L-44 -110 L60 -110 L76 -80 Z" fill="#EEF3FA" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {[-80, -30, 20, 70].map((dx) => <rect key={dx} x={dx} y={-70} width={34} height={18} rx={4} fill="#2E8AC8" stroke={INK} strokeWidth={2.5} />)}
        <path d="M-170 -10 L160 -10" stroke={P.gold} strokeWidth={6} />
      </g>}
    </g>
  </g>
}

// ------------------------------------------------------------ acting
const I = getPose('idle')
const TYPE_A: Pose = getPose('typeSit')
const TYPE_B: Pose = { ...TYPE_A, r: { ...TYPE_A.r, el: 72 }, l: { ...TYPE_A.l, el: -54 } }
// # you age: the head drops and the back bends a little more every year
const stoop = (p: Pose, u: number): Pose => ({ ...p, head: p.head + 10 * u, bob: p.bob + 9 * u })
const HERO_KEYS = (f: number): Key[] => {
  const face = ageOf(f) < 33 ? 'smiling' : ageOf(f) < 50 ? 'neutral' : 'worried'
  return [
    [0, TYPE_A, face, TYPE_B, 8],
    [T.workB, { ...I, expression: 'worried' }],
    [T.watchLand - 4, { ...getPose('receive'), expression: 'neutral' }],
    [T.open, { ...getPose('receive'), expression: 'neutral' }],
    [T.hold, { ...getPose('holdChest'), expression: 'worried', head: 12 }],
  ]
}
const BOSS_KEYS: Key[] = [
  [0, 'armsCrossed', 'smug'],
  [sec(1.0), POSE_X.rubA, 'smug', POSE_X.rubB, 10],
  [sec(4.0), 'armsCrossed', 'smug'],
  [sec(5.0), POSE_X.rubA, 'smiling', POSE_X.rubB, 10],
  [sec(8.0), { ...getPose('pointUp'), expression: 'smiling' }],
  [sec(9.0), 'armsCrossed', 'smug'],
  [T.watchDrop - 8, { ...getPose('offer'), expression: 'smug' }],
  [T.watchDrop + 8, 'armsCrossed', 'smug'],
  [T.laugh, { ...getPose('nodA'), expression: 'smiling', head: -10 }, 'smiling', { ...getPose('nodB'), expression: 'smiling', head: -2 }, 8],
  [T.laughOut, { ...getPose('waveA'), expression: 'smug' }, 'smug', getPose('waveB'), 10],
]

// ============================================================ the scene
export const LifeScene: React.FC<{ f: number }> = ({ f }) => {
  const age = ageOf(f), u = ageU(f)
  // ---------- you: young → middle → old (crossfade between the looks)
  const walkOut = f >= T.walkA
  const hx = walkOut ? lerp(0.22, -2.05, easeInOut(span(f, T.walkA, T.walkB)))   : 0.22
  const stand = at(hx, Y0, 0.74)
  // # seated at the desk while you work: lift the anchor so the typing hands rest on the keyboard
  const kb = scr(KB), sitY = kb[1] - 4 - handOf(TYPE_A, { x: stand.x, y: 0, scale: stand.scale }).y
  const upU = easeInOut(span(f, T.workB, T.workB + 10))
  const heroAt = { ...stand, y: lerp(stand.y - SIT_LIFT * stand.scale / CS, stand.y, upU) }; void sitY
  const wk = walkOut && f < T.walkB ? walking(f, T.walkA, T.walkB, 0.22, -2.05) : null
  const base = wk?.pose ? { ...wk.pose, r: getPose('hold').r, expression: 'worried' as const } : act(f, HERO_KEYS(f))
  const heroPose = stoop(base, u)
  const heroFlip = !!wk?.flip
  const heroHand = handOf(heroPose, heroAt, heroFlip)
  const mid = span(age, 36, 40) * (1 - span(age, 52, 56)), old = span(age, 52, 56)
  const youngO = 1 - span(age, 36, 40)
  const heroO = 1 - span(f, T.walkB - 10, T.walkB)
  // ---------- the boss upstairs
  const bossAt = at(-0.35, Y1, 0.5)
  const bossPose = act(f, BOSS_KEYS)

  // ---------- coins
  const mon = scr(MON), jar = scr(JAR)
  const mouth = scr([TUBE_X, MOUTH_Y, TUBE_Z]), spout = scr([TUBE_X - 0.2, SPOUT_Y, TUBE_Z - 0.2])
  const made = coinsMade(f)
  const flying: React.ReactNode[] = []
  let upLanded = 0, jarN = 0
  for (let i = 0; i < made; i++) {
    const born = T.workA + i * COIN_EVERY, age2 = f - born
    if (age2 < 0) break
    const mine = i % TO_JAR === TO_JAR - 1
    if (mine) {
      if (age2 < 10) { const t = age2 / 10; flying.push(<Coin key={i} x={lerp(mon[0], jar[0], t)} y={lerp(mon[1], jar[1] - 40, t) - Math.sin(Math.PI * t) * 60} s={0.9} tilt={Math.cos(age2 * 0.6)} />) }
      else jarN++
      continue
    }
    if (age2 < FLY) { const t = age2 / FLY; flying.push(<Coin key={i} x={lerp(mon[0], mouth[0], t)} y={lerp(mon[1], mouth[1], t) - Math.sin(Math.PI * t) * 110} s={0.9} tilt={Math.cos(age2 * 0.6)} />) }
    else if (age2 < FLY + RIDE) { /* # inside the tube */ }
    else if (age2 < FLY + RIDE + FALL) {
      const t = (age2 - FLY - RIDE) / FALL
      const lx = PILE_X + (rnd(i * 1.7) - 0.5) * PILE_W
      const end = scr([lx, Y1 - pileH(upLanded) * 0.9, 0.3])
      flying.push(<Coin key={i} x={lerp(spout[0], end[0], t)} y={lerp(spout[1], end[1], t * t)} s={1.0} tilt={Math.cos(age2 * 0.5)} />)
    } else upLanded++
  }
  const H = pileH(upLanded)
  // # the tube glows where coins are riding
  const riding = Array.from({ length: made }, (_, i) => i).some((i) => { const a = f - (T.workA + i * COIN_EVERY); return i % TO_JAR !== TO_JAR - 1 && a >= FLY && a < FLY + RIDE })

  // ---------- the gift: a tiny box down the tube → a gold watch
  let gift: [number, number] | null = null
  if (f >= T.watchDrop && f < T.watchLand) { const t = easeInOut(span(f, T.watchDrop, T.watchLand)); const end = scr([0.45, DESK.top, 0.3]); gift = [lerp(mouth[0], end[0], t), lerp(mouth[1], end[1] - 30, t) - Math.sin(Math.PI * t) * 80] }
  else if (f >= T.watchLand && f < T.open) { const end = scr([0.45, DESK.top, 0.3]); gift = [end[0], end[1] - 30] }
  const watch = f >= T.open ? [heroHand.x + 6, heroHand.y + 14] as [number, number] : null

  // ---------- prize in the boss's window
  const pz = prizeOf(f), swaps = prizeSwap(f)
  const pzPop = Math.max(0, ...swaps.map((a) => span(f, a, a + 5) * (1 - span(f, a + 5, a + 14))))

  // ---------- labels
  const capK = f >= T.cap && f < T.capOut + 8 ? (1 - span(f, T.capOut, T.capOut + 8)) * easeOut(span(f, T.cap, T.cap + 8)) : 0
  const street = scr([0, Y0 + 0.02, ZF])
  const ageBoard = wallRect(-2.0, Y0 - 2.6, -1.05, Y0 - 1.25)
  const win = wallRect(-0.1, Y0 - 2.6, 1.1, Y0 - 1.6)
  const bwin = wallRect(-2.0, Y1 - 2.15, -0.75, Y1 - 0.85)
  const season = ((f - T.workA) / 18) % 4                // # a season every 0.6 s

  return (
    <g>
      <rect width={1080} height={1920} fill={P.bg} />

      {/* ================= the two rooms */}
      <Room id="top" y={Y1} h={2.5} wall={P.topWall} wallS={P.topWallS} floor={P.topFloor} boards={P.topFloorT} />
      <Room id="off" y={Y0} h={3.0} wall={P.offWall} wallS={P.offWallS} floor={P.offFloor} />

      {/* ================= TOP: the boss's penthouse */}
      {(() => { const r = bwin; return <g>
        <rect x={r.x - 10} y={r.y - 10} width={r.w + 20} height={r.h + 20} rx={6} fill={P.wood} stroke={INK} strokeWidth={LW} />
        <clipPath id="life-bw"><rect x={r.x} y={r.y} width={r.w} height={r.h} /></clipPath>
        <g clipPath="url(#life-bw)"><Prize kind={PRIZES[pz]} x={r.x} y={r.y} w={r.w} h={r.h} pop={pzPop} /></g>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="none" stroke={INK} strokeWidth={LW} />
        <line x1={r.x + r.w / 2} y1={r.y} x2={r.x + r.w / 2} y2={r.y + r.h} stroke={INK} strokeWidth={4} opacity={0.5} />
      </g> })()}
      {/* # gold frame + a chandelier-free penthouse: a plant and a wall safe */}
      {(() => { const r = wallRect(0.2, Y1 - 2.0, 0.9, Y1 - 1.3); return <g><rect x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill={P.grey} stroke={INK} strokeWidth={LW} /><circle cx={r.x + r.w / 2} cy={r.y + r.h / 2} r={r.h * 0.28} fill={P.greyT} stroke={INK} strokeWidth={4} /><text x={r.x + r.w / 2} y={r.y + r.h / 2 + 12} textAnchor="middle" fill={P.greyS} style={{ font: '900 34px "Inter"' }}>$</text></g> })()}
      <Cast who="investor" pose={bossPose} at={bossAt} f={f} seed={5} />
      {/* # the boss's growing pile */}
      {(() => {
        const N = 20, edge = Array.from({ length: N + 1 }, (_, k) => { const uu = k / N * 2 - 1; return scr([PILE_X + uu * PILE_W, Y1 - H * Math.max(0, 1 - Math.pow(Math.abs(uu), 1.8)), 0.3]) })
        return <g>
          <path d={`M${edge.map((q) => `${q[0]} ${q[1]}`).join(' L')} Z`} fill={P.coinS} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          {Array.from({ length: Math.min(90, PILE0 + upLanded) }, (_, k) => { const uu = rnd(k * 2.1) * 2 - 1; const hy = H * Math.max(0, 1 - Math.pow(Math.abs(uu), 1.8)); const q = scr([PILE_X + uu * PILE_W * 0.85, Y1 - 0.04 - rnd(k * 5.3) * hy * 0.92, 0.3]); return <Coin key={k} x={q[0]} y={q[1]} s={1.15} tilt={0.5 + rnd(k) * 0.5} /> })}
        </g>
      })()}

      {/* ================= BOTTOM: your desk */}
      {/* # the AGE board */}
      {(() => { const r = ageBoard; const tick = Math.abs(Math.sin(f * 0.6)) * (f < T.workB ? 1 : 0); return <g>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={12} fill="#1E2430" stroke={INK} strokeWidth={LW} />
        <rect x={r.x + 10} y={r.y + 10} width={r.w - 20} height={r.h - 20} rx={8} fill="none" stroke={P.gold} strokeWidth={3} />
        <text x={r.x + r.w / 2} y={r.y + 62} textAnchor="middle" fill="#B8C2D0" style={{ font: '900 38px "Inter"', letterSpacing: 6 }}>AGE</text>
        <text x={r.x + r.w / 2} y={r.y + r.h - 40} textAnchor="middle" fill={age >= 65 ? '#FF8A70' : P.white} style={{ font: '900 150px "Inter"' }} transform={`translate(0 ${tick * 2})`}>{age}</text>
      </g> })()}
      {/* # the window: the seasons spin past */}
      {(() => { const r = win; const s = Math.floor(season), leaf = ['#5ABF5A', '#3E9A3E', '#E8902A', '#FFFFFF'][s] ?? '#5ABF5A'; return <g>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={s === 3 ? '#C8D8E8' : '#A8DCF2'} stroke={INK} strokeWidth={LW} />
        <clipPath id="life-w"><rect x={r.x} y={r.y} width={r.w} height={r.h} /></clipPath>
        <g clipPath="url(#life-w)">
          <rect x={r.x} y={r.y + r.h * 0.78} width={r.w} height={r.h * 0.22} fill={s === 3 ? '#FFFFFF' : '#7ABF6A'} />
          {[0.25, 0.72].map((uu, k) => { const tx = r.x + r.w * uu, ty = r.y + r.h * 0.8; return <g key={k}>
            <rect x={tx - 8} y={ty - 70} width={16} height={70} fill="#6A4A2A" stroke={INK} strokeWidth={3} />
            {s !== 3 || true ? <circle cx={tx} cy={ty - 92} r={46} fill={s === 3 ? '#F2F6FA' : leaf} stroke={INK} strokeWidth={3.5} /> : null}
          </g> })}
          {s === 3 && Array.from({ length: 14 }, (_, k) => <circle key={k} cx={r.x + rnd(k * 3.1) * r.w} cy={r.y + ((rnd(k * 1.7) * r.h + f * 3) % r.h)} r={4} fill="#FFFFFF" />)}
          {s === 2 && Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={r.x + rnd(k * 2.3) * r.w} cy={r.y + ((rnd(k * 4.7) * r.h + f * 4) % r.h)} rx={7} ry={4} fill="#E8902A" />)}
        </g>
        <line x1={r.x + r.w / 2} y1={r.y} x2={r.x + r.w / 2} y2={r.y + r.h} stroke={INK} strokeWidth={5} />
        <rect x={r.x - 10} y={r.y + r.h} width={r.w + 20} height={14} rx={4} fill={P.greyT} stroke={INK} strokeWidth={3.5} />
      </g> })()}
      {/* # the tube: from your wall up to his pile */}
      {(() => { const a = scr([TUBE_X, MOUTH_Y, TUBE_Z]), b = scr([TUBE_X, SPOUT_Y - 0.25, TUBE_Z]); const g = riding ? 0.5 + 0.5 * Math.sin(f * 1.4) : 0; return <g>
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={58} strokeLinecap="round" />
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={P.greyT} strokeWidth={46} />
        <line x1={a[0] - 10} y1={a[1]} x2={b[0] - 10} y2={b[1]} stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
        <line x1={a[0] + 8} y1={a[1]} x2={b[0] + 8} y2={b[1]} stroke={P.gold} strokeWidth={12} opacity={g * 0.7} />
        {/* # mouth (your side) and spout (his side) */}
        <rect x={a[0] - 46} y={a[1] - 16} width={92} height={40} rx={10} fill={P.grey} stroke={INK} strokeWidth={LW} />
        <path d={`M${b[0]} ${b[1] - 10} Q${b[0]} ${spout[1] - 30} ${spout[0] + 10} ${spout[1] - 10}`} stroke={INK} strokeWidth={58} fill="none" strokeLinecap="round" />
        <path d={`M${b[0]} ${b[1] - 10} Q${b[0]} ${spout[1] - 30} ${spout[0] + 10} ${spout[1] - 10}`} stroke={P.greyT} strokeWidth={46} fill="none" strokeLinecap="round" />
        <rect x={spout[0] - 34} y={spout[1] - 30} width={68} height={40} rx={10} fill={P.grey} stroke={INK} strokeWidth={LW} />
      </g> })()}

      {/* # a cubicle divider behind you, with pinned memos */}
      {(() => { const a = scr([-0.75, -1.45, 1.05]), b = scr([1.2, 0, 1.05]); return <g>
        <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={10} fill="#7E8CA6" stroke={INK} strokeWidth={LW} />
        <rect x={a[0] + 14} y={a[1] + 14} width={b[0] - a[0] - 28} height={(b[1] - a[1]) * 0.55} rx={6} fill="#93A2BC" />
        {[[0.12, '#FFE58A'], [0.27, '#FFFFFF'], [0.8, '#A8E8C0'], [0.9, '#FFFFFF']].map(([u, c], k) => <g key={k} transform={`translate(${a[0] + (b[0] - a[0]) * (u as number)} ${a[1] + 40 + (k % 2) * 30}) rotate(${(k % 2 ? 6 : -5)})`}>
          <rect x={-26} y={-22} width={52} height={44} fill={c as string} stroke={INK} strokeWidth={3} />
          {[0, 1, 2].map((j) => <line key={j} x1={-16} y1={-10 + j * 10} x2={14} y2={-10 + j * 10} stroke="#8A96A8" strokeWidth={3} />)}
          <circle cx={0} cy={-22} r={5} fill="#E8473C" stroke={INK} strokeWidth={2} />
        </g>)}
      </g> })()}
      {/* # your office chair (only while you sit) */}
      {upU < 1 && (() => { const H = 1.85 * pxPerM(0.74), cx = heroAt.x + 6, k = 1 - upU; return <g opacity={k}>
        <rect x={cx - H * 0.24} y={heroAt.y - H * 0.7} width={H * 0.48} height={H * 0.5} rx={H * 0.08} fill="#2E3446" stroke={INK} strokeWidth={LW} />
        <rect x={cx - H * 0.18} y={heroAt.y - H * 0.64} width={H * 0.36} height={H * 0.38} rx={H * 0.06} fill="#3E465C" />
      </g> })()}

      {/* # you (behind the desk's front face) */}
      {youngO > 0.01 && <Cast who="hero" pose={heroPose} at={heroAt} f={f} seed={1} flip={heroFlip} o={youngO * heroO} />}
      {mid > 0.01 && <Cast who="heroMid" pose={heroPose} at={heroAt} f={f} seed={1} flip={heroFlip} o={mid * heroO} shadow={false} />}
      {old > 0.01 && <Cast who="heroOld" pose={heroPose} at={heroAt} f={f} seed={1} flip={heroFlip} o={old * heroO} shadow={false} />}

      {/* # the desk: monitor, your little coin jar */}
      {/* # a solid office desk (its front panel hides your legs) */}
      <Box c={CAM} b={[DESK.x0, DESK.top, DESK.z0, DESK.x1, 0, DESK.z1]} t={{ top: P.woodT, front: P.wood, side: P.woodS }} />
      {(() => { const a = scr([DESK.x0 + 0.08, DESK.top + 0.14, DESK.z0]), b = scr([DESK.x0 + 0.5, -0.08, DESK.z0]); return <g>
        {[0, 1, 2].map((k) => { const h = (b[1] - a[1]) / 3; return <g key={k}><rect x={a[0]} y={a[1] + k * h} width={b[0] - a[0]} height={h - 8} rx={5} fill={P.woodT} stroke={INK} strokeWidth={3.5} /><rect x={(a[0] + b[0]) / 2 - 18} y={a[1] + k * h + h / 2 - 9} width={36} height={10} rx={4} fill={P.greyT} stroke={INK} strokeWidth={2.5} /></g> })}
      </g> })()}
      {/* # your laptop, open toward you (we see the back of its lid; your hands are on its keys) */}
      {(() => { const q = scr(KB), on = f < T.workB, W = 150, Hh = 74; return <g>
        {on && <ellipse cx={q[0]} cy={q[1] - Hh - 10} rx={W * 0.5} ry={22} fill="#9AD8FF" opacity={0.22 + 0.05 * Math.sin(f * 0.7)} />}
        <path d={`M${q[0] - W / 2 - 14} ${q[1]} L${q[0] + W / 2 + 14} ${q[1]} L${q[0] + W / 2 + 4} ${q[1] - 12} L${q[0] - W / 2 - 4} ${q[1] - 12} Z`} fill={P.greyS} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <rect x={q[0] - W / 2} y={q[1] - 12 - Hh} width={W} height={Hh} rx={10} fill={P.greyT} stroke={INK} strokeWidth={LW} />
        <rect x={q[0] - W / 2 + 8} y={q[1] - 6 - Hh} width={W - 16} height={10} rx={4} fill="#FFFFFF" opacity={0.55} />
        <circle cx={q[0]} cy={q[1] - 12 - Hh / 2} r={14} fill={P.grey} stroke={INK} strokeWidth={3} />
        <ellipse cx={q[0] + W / 2 + 50} cy={q[1] - 8} rx={18} ry={10} fill="#3A4256" stroke={INK} strokeWidth={3.5} />
      </g> })()}
      {/* # paper stack, mug, desk phone */}
      {(() => { const q = scr([-0.36, DESK.top, 0.5]); return <g>{Array.from({ length: 6 }, (_, k) => <rect key={k} x={q[0] - 46 + (k % 2) * 4} y={q[1] - 10 - k * 9} width={92} height={10} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />)}</g> })()}
      {(() => { const q = scr([-0.4, DESK.top, 0.2]); return <g><rect x={q[0] - 16} y={q[1] - 40} width={32} height={40} rx={6} fill="#E8473C" stroke={INK} strokeWidth={3.5} /><path d={`M${q[0] + 16} ${q[1] - 32} q14 4 0 18`} fill="none" stroke={INK} strokeWidth={3.5} /></g> })()}
      {(() => { const q = jar; return <g>
        {Array.from({ length: jarN }, (_, k) => <Coin key={k} x={q[0] + (rnd(k) - 0.5) * 14} y={q[1] - 16 - k * 9} s={0.7} tilt={0.35} />)}
        <path d={`M${q[0] - 34} ${q[1] - 84} L${q[0] - 34} ${q[1]} L${q[0] + 34} ${q[1]} L${q[0] + 34} ${q[1] - 84}`} fill="#DFF3FA" fillOpacity={0.35} stroke={INK} strokeWidth={4} />
        <rect x={q[0] - 40} y={q[1] - 94} width={80} height={14} rx={4} fill={P.greyT} stroke={INK} strokeWidth={3} />
      </g> })()}
      {gift && <g transform={`translate(${gift[0]} ${gift[1]})`}>
        <rect x={-28} y={-24} width={56} height={48} rx={5} fill="#E8473C" stroke={INK} strokeWidth={4} />
        <rect x={-6} y={-24} width={12} height={48} fill={P.gold} /><path d="M-14 -34 Q0 -18 0 -24 Q0 -18 14 -34" fill="none" stroke={P.gold} strokeWidth={5} />
      </g>}
      {flying}
      {watch && <g transform={`translate(${watch[0]} ${watch[1]}) scale(${1.0 + 0.15 * easeOut(span(f, T.open, T.open + 8))})`}>
        <path d="M-10 -40 L10 -40 L10 40 L-10 40 Z" fill="#6A3A22" stroke={INK} strokeWidth={3} />
        <circle r={22} fill={P.gold} stroke={INK} strokeWidth={4} /><circle r={15} fill="#FFFBEE" stroke={INK} strokeWidth={2} />
        <line x1={0} y1={0} x2={0} y2={-10} stroke={INK} strokeWidth={3} /><line x1={0} y1={0} x2={7} y2={3} stroke={INK} strokeWidth={3} />
      </g>}

      {/* ================= slabs + building frame */}
      <Slab y={Y1} /><Slab y={Y2 + 0.22} />
      {(() => { const a = scr([-XW - 0.25, Y2, ZF]), b = scr([-XW, Y0 + 0.02, ZF]), c = scr([XW, Y2, ZF]), d = scr([XW + 0.25, Y0 + 0.02, ZF]); return <g>
        <rect x={a[0] - 60} y={a[1]} width={b[0] - a[0] + 60} height={b[1] - a[1]} fill={P.facade} stroke={INK} strokeWidth={LW} />
        <rect x={c[0]} y={c[1]} width={d[0] - c[0] + 60} height={d[1] - c[1]} fill={P.facade} stroke={INK} strokeWidth={LW} />
        {Array.from({ length: 24 }, (_, k) => <g key={k}><line x1={a[0] - 60} y1={a[1] + k * 64} x2={b[0]} y2={a[1] + k * 64} stroke={P.facadeS} strokeWidth={3} /><line x1={c[0]} y1={c[1] + k * 64} x2={d[0] + 60} y2={c[1] + k * 64} stroke={P.facadeS} strokeWidth={3} /></g>)}
      </g> })()}
      <rect x={0} y={street[1]} width={1080} height={1920 - street[1]} fill="#262236" /><rect x={0} y={street[1]} width={1080} height={14} fill="#46405E" />

      {/* ================= name tags over the cast (owner 2026-12-02: "put tag for characters, the boss and You") */}
      {[{ a: bossAt, t: 'BOSS', c: '#3A4E9A', o: 1 }, { a: heroAt, t: 'YOU', c: '#2B8FE0', o: heroO }].map(({ a, t, c, o }) => {
        const w = t.length * 30 + 40, y = a.y - (t === 'YOU' ? lerp(400, 500, upU) : 500) * a.scale / CS
        return <g key={t} transform={`translate(${a.x + 8} ${y})`} opacity={o}>
          <path d="M-12 22 L0 38 L12 22 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-w / 2} y={-26} width={w} height={52} rx={14} fill={c} stroke={INK} strokeWidth={LW} />
          <text x={0} y={13} textAnchor="middle" fill={P.white} style={{ font: '900 36px "Inter"', letterSpacing: 3 }}>{t}</text>
        </g>
      })}

      {/* ================= bubbles */}
      <Bubble f={f} a={T.laugh} b={T.laughOut} x={bossAt.x + 190} y={bossAt.y - 470} text="HA HA!" jig={2} />
      <Bubble f={f} a={T.hold + 4} b={T.walkA} x={heroAt.x + 150} y={heroAt.y - 520} text="…" fs={60} />

      {/* ================= caption in the street band */}
      {capK > 0.01 && <g transform={`translate(540 ${street[1] + 120}) scale(${0.9 + 0.1 * capK})`} opacity={capK}>
        <rect x={-300} y={-62} width={600} height={124} rx={22} fill="#1C1828" stroke={P.gold} strokeWidth={4} />
        <text x={0} y={-12} textAnchor="middle" fill={P.white} style={{ font: '800 46px "Inter"' }}>43 years.</text>
        <text x={0} y={42} textAnchor="middle" fill={P.gold} opacity={span(f, T.cap + 14, T.cap + 22)} style={{ font: '800 46px "Inter"' }}>One watch.</text>
      </g>}

      {/* ================= header */}
      <rect x={0} y={0} width={1080} height={150} fill="#1C1828" />
      <rect x={0} y={146} width={1080} height={8} fill={P.gold} />
      <text x={540} y={84} textAnchor="middle" fill={P.white} style={{ font: '900 62px "Inter"', letterSpacing: 1 }}>YOUR WHOLE WORKING LIFE</text>
      <text x={540} y={126} textAnchor="middle" fill={P.gold} style={{ font: '700 30px "Inter"' }}>who got rich?</text>
      <rect width={1080} height={1920} fill="url(#life-vig)" />
    </g>
  )
}

export const LifeLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, LIFE_FRAMES - 1)        // # the last frames blend into frame 0 (a young you sits down again)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs><radialGradient id="life-vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#140C18" stopOpacity={0.45} /></radialGradient></defs>
      <LifeScene f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><LifeScene f={0} /></g>}
    </svg>
  )
}
