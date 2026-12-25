// ============================================================
// LOOP SHORT — "HOW YOUR SALARY WORKS" (2026-11-30)
// Owner: recreate a reference loop (Downloads/SaveInta.com_AQP10r…mp4,
// 10 s, no voice) with OUR cast and OUR toon look. Same idea only:
// a three-floor company. YOU turn the wheel at the bottom, the coins ride
// a lift up past the MANAGER (who skims some) to the BOSS's coin mountain.
// Payday: one coin rolls back down to you… and the landlord's hand takes it.
// Cast: hero = YOU (bottom), buyer = MANAGER (middle), investor = BOSS (top).
// Set: a dollhouse cut-away office tower built with the toon 3D projection
// engine (art/diorama/pizzafilm/toon.tsx). Everything else drawn fresh here.
// Still: npx remotion still art/index.tsx SalaryLoop out.png --frame=120
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp, clamp01, rnd } from '../kit'
import { pj, pts, Poly, Line, INK, LW, type Cam, type V } from '../pizzafilm/toon'
import { Cast, act, faceOf, handOf, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'

export const SL_FPS = 30
export const SL_FRAMES = 405                        // # 13.5 s loop
const sec = (s: number) => Math.round(s * SL_FPS)

// ------------------------------------------------------------ palette (warm tower: cream penthouse, mint office, slate floor)
const P = {
  ink: INK, white: '#FFFFFF',
  facade: '#C9774E', facadeS: '#A55C3A', facadeT: '#E0916A', slab: '#5A4250', slabT: '#7A5C6C',
  topWall: '#F7E2B4', topWallS: '#E9C98C', topFloor: '#B8704A',
  midWall: '#BFE5D6', midWallS: '#9FD0BE', midFloor: '#8FA6A0',
  lowWall: '#A9B8CC', lowWallS: '#8E9EB4', lowFloor: '#6E7688',
  gold: '#F6C445', goldS: '#D99A1E', goldT: '#FFE38A',
  wood: '#8A5232', woodS: '#6A3A22', woodT: '#A8683E',
  metal: '#8C96A6', metalS: '#646E80', metalT: '#B8C2D0',
  red: '#E8473C', sky: '#FFB27A', skyT: '#FFD9A0', city: '#C98A6A',
}

// ------------------------------------------------------------ story clock (frames)
// # v2 (owner): every coin goes UP to the boss's pile (it keeps growing);
// # payday: the boss sends 4 coins down to the manager, the manager keeps 3 and drops 1 down to you
export const T = {
  stop: sec(4.0),                                   // # you stop cranking (payday)
  flick: sec(4.3),                                  // # boss pushes 4 coins into chute A (one every 4 frames)
  mCatch: sec(5.1),                                 // # first coin pops out into the manager's hands
  keep: sec(5.9),                                   // # he tosses 3 onto HIS pile
  drop: sec(6.7),                                   // # he drops the last 1 into chute B
  land: sec(7.4),                                   // # it lands in your hand
  rentIn: sec(7.8), rentGrab: sec(8.3), rentOut: sec(9.0),
  laugh: sec(8.5), laughOut: sec(10.7),
  cap: sec(8.7), capOut: sec(11.5),
  back: sec(11.0),                                  // # back to the wheel
}
const GIVE = 4                                      // # coins the boss sends down

// ------------------------------------------------------------ camera + world (metres; x right, y down, z into screen)
// # a long lens from just above the top floor: a near-flat dollhouse with a little depth in every room
const CAM: Cam = { x: 0, y: -5.0, z: -14.0, yaw: 0, pitch: 0, f: 3200, cx: 540, cy: 530 }
const FH = 2.2                                      // # floor height
const Y0 = 0, Y1 = -FH, Y2 = -2 * FH, Y3 = -3 * FH  // # floor levels: you, manager, boss, roof
const ZF = -0.9, ZB = 1.2, XW = 2.2                 // # front cut, back wall, half width
const scr = (v: V) => { const q = pj(CAM, v); return [q[0], q[1]] as [number, number] }
const pxPerM = (z: number) => CAM.f / (z - CAM.z)
const CAST_Z = 0.25
void 0; const GLS = 1.45                                     // # sunglasses size in rig units → px
const CS = (pxPerM(CAST_Z) * 1.85) / 560            // # our HD cast at ~1.85 m (v2: owner asked bigger)

// ------------------------------------------------------------ the money machine
const WHEEL: V = [1.18, -1.05, 0.35], WR = 0.52     // # the big wheel you turn
const LIFT_X = 1.82, LIFT_Z = 0.35                  // # the coin lift rising up the right side
const LIFT_Y0 = -0.55, LIFT_Y1 = Y2 - 1.55          // # bottom pulley → top pulley (over the mountain)
const CUP_GAP = 0.36
// # cranking speed (m/s of belt) — runs, stops on payday, starts again
const cranking = (f: number) => (f < T.stop ? 1 : f < T.back ? 0 : 1)
const speed = (f: number) => {
  const a = 1 - easeInOut(span(f, T.stop - 8, T.stop + 4)), b = easeInOut(span(f, T.back, T.back + 14))
  return f < T.back ? a : b
}
// # belt travel at frame f (sum of speed), cached
const BELT: number[] = []
{ let s = 0; for (let f = 0; f <= SL_FRAMES + 2; f++) { BELT[f] = s; s += (0.95 * speed(f)) / SL_FPS } }
const belt = (f: number) => BELT[Math.max(0, Math.min(SL_FRAMES + 2, Math.floor(f)))]
// # loop-safe: the belt position wraps on the cup gap so frame 0 ≈ frame 360
const MGR_HAND_Y = Y1 - 1.05                        // # height where the manager grabs
const cupHeights = (f: number) => {
  const s = belt(f) % CUP_GAP
  const out: { y: number; k: number }[] = []
  for (let k = 0; LIFT_Y0 - k * CUP_GAP + s > LIFT_Y1 - 0.01; k++) out.push({ y: LIFT_Y0 - k * CUP_GAP - s + CUP_GAP, k: Math.floor(belt(f) / CUP_GAP) - k })
  return out
}
// # which cup the manager takes at each grab (the one passing his hand)
// # v2: nobody skims the lift any more: every coin reaches the boss
const grabbed: { at: number; id: number }[] = []
void MGR_HAND_Y
// # the boss's pile: how many coins have landed on it since the loop began → its height
const TIP_S = 0.75                                  // # seconds a coin flies from the lift top onto the pile
const TOP_D = (LIFT_Y0 - LIFT_Y1) + CUP_GAP         // # belt value when cup id 0 reaches the top pulley (cup id's y = LIFT_Y0 + GAP − belt + id·GAP)
const TIP_D = TOP_D + TIP_S * 0.95                  // # … and when its coin has finished falling onto the pile
const landX = (id: number) => 0.55 + rnd(id * 1.7 + 3) * 1.0       // # where cup id's coin lands on the pile
const landedIds = (f: number) => { const a = Math.floor((0 - TIP_D) / CUP_GAP) + 1, b = Math.floor((belt(f) - TIP_D) / CUP_GAP); const o: number[] = []; for (let id = a; id <= b; id++) o.push(id); return o }
const landedBy = (f: number) => Math.floor((belt(f) - TIP_D) / CUP_GAP) - Math.floor((0 - TIP_D) / CUP_GAP)
const MW = XW - 0.05                                // # pile half width
// # grows ~3 cm per coin; dips a little when the boss scoops out the 4 he gives away
const pileH = (f: number) => 0.72 + 0.052 * landedBy(f) - 0.03 * GIVE * span(f, T.flick, T.flick + 16)
const surf = (x: number, H: number) => H * Math.max(0, 1 - Math.pow(Math.abs(x) / MW, 1.7))
// # a point a fraction t along a screen polyline
const along = (q: [number, number][], t: number): [number, number] => {
  const L: number[] = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]))
  const d = clamp01(t) * L[L.length - 1]; let i = 1; while (i < q.length - 1 && L[i] < d) i++
  const u = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(q[i - 1][0], q[i][0], u), lerp(q[i - 1][1], q[i][1], u)]
}

// ------------------------------------------------------------ small drawn things
const Coin: React.FC<{ x: number; y: number; spin?: number; s?: number }> = ({ x, y, spin = 0, s = 1 }) => {
  const rx = (4 + 12 * Math.abs(Math.cos(spin))) * s, ry = 16 * s
  return <g>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={P.gold} stroke={INK} strokeWidth={3.5} />
    {rx > 9 * s && <ellipse cx={x} cy={y} rx={rx * 0.55} ry={ry * 0.55} fill="none" stroke={P.goldS} strokeWidth={3} />}
    <path d={`M${x - rx * 0.5} ${y - ry * 0.55} Q${x - rx * 0.2} ${y - ry * 0.85} ${x + rx * 0.1} ${y - ry * 0.7}`} stroke={P.goldT} strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
}
const FlatCoin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g><ellipse cx={x} cy={y + 4 * s} rx={19 * s} ry={8 * s} fill={P.goldS} stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={y} rx={19 * s} ry={8 * s} fill={P.gold} stroke={INK} strokeWidth={3} /></g>
)
const Plate: React.FC<{ x: number; y: number; text: string; s?: number }> = ({ x, y, text, s = 1 }) => {
  const fs = 30 * s, w = text.length * fs * 0.68 + 34 * s
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-24 * s} width={w} height={48 * s} rx={8 * s} fill="#3A2418" stroke={INK} strokeWidth={4} />
    <rect x={-w / 2 + 5 * s} y={-19 * s} width={w - 10 * s} height={38 * s} rx={5 * s} fill="none" stroke={P.goldS} strokeWidth={2.5} />
    <text x={0} y={11 * s} textAnchor="middle" fill={P.gold} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 2 }}>{text}</text>
  </g>
}
const Clock: React.FC<{ x: number; y: number; r?: number; f: number }> = ({ x, y, r = 34, f }) => {
  const a = (f / SL_FRAMES) * Math.PI * 2 - Math.PI / 2
  return <g>
    <circle cx={x} cy={y} r={r} fill={P.white} stroke={INK} strokeWidth={LW} />
    <line x1={x} y1={y} x2={x} y2={y - r * 0.55} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.75} y2={y + Math.sin(a) * r * 0.75} stroke={P.red} strokeWidth={3.5} strokeLinecap="round" />
  </g>
}
const Window: React.FC<{ x0: number; x1: number; y0: number; y1: number; f: number; dusk?: boolean }> = ({ x0, x1, y0, y1, dusk }) => {
  const a = scr([x0, y0, ZB - 0.01]), b = scr([x1, y1, ZB - 0.01]), w = b[0] - a[0], h = b[1] - a[1]
  const bars = [0.18, 0.32, 0.5, 0.64, 0.8]
  return <g>
    <rect x={a[0]} y={a[1]} width={w} height={h} fill={dusk ? P.sky : '#CFEFFF'} stroke={INK} strokeWidth={LW} />
    <rect x={a[0]} y={a[1] + h * 0.55} width={w} height={h * 0.45} fill={dusk ? P.skyT : '#E8F8FF'} opacity={0.6} />
    {bars.map((u, k) => { const bh = h * (0.3 + rnd(k + x0 * 7) * 0.45); return <rect key={k} x={a[0] + w * u - w * 0.06} y={a[1] + h - bh} width={w * 0.12} height={bh} fill={dusk ? P.city : '#8FB4D0'} opacity={0.85} /> })}
    <line x1={a[0] + w / 2} y1={a[1]} x2={a[0] + w / 2} y2={b[1]} stroke={INK} strokeWidth={4} />
    <rect x={a[0]} y={a[1]} width={w} height={h} fill="none" stroke={INK} strokeWidth={LW} />
  </g>
}
const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-40, -18, 0, 20, 42].map((a, k) => <path key={k} d={`M0 -60 Q${a * 1.2} ${-120 - (k % 2) * 30} ${a * 2} ${-150 - (k % 2) * 20}`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />)}
    {[-40, -18, 0, 20, 42].map((a, k) => <path key={k} d={`M0 -60 Q${a * 1.2} ${-120 - (k % 2) * 30} ${a * 2} ${-150 - (k % 2) * 20}`} stroke={k % 2 ? '#3FA05A' : '#57BE70'} strokeWidth={9} fill="none" strokeLinecap="round" />)}
    <path d="M-34 -64 L34 -64 L26 0 L-26 0 Z" fill="#D9653A" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
  </g>
)
// # a desk as a real 3D box with a front plate
const Desk: React.FC<{ x: number; w: number; floor: number; z?: number; d?: number; h?: number; top?: string }> = ({ x, w, floor, z = -0.05, d = 0.55, h = 0.78 }) => {
  const x0 = x - w / 2, x1 = x + w / 2, y0 = floor - h, y1 = floor, z0 = z, z1 = z + d
  return <g>
    <Poly c={CAM} v={[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]} fill={P.woodT} />
    <Poly c={CAM} v={[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]} fill={P.wood} />
    <Line c={CAM} a={[x0 + 0.06, y0 + 0.12, z0]} b={[x1 - 0.06, y0 + 0.12, z0]} w={3} col={P.woodS} />
  </g>
}

// ------------------------------------------------------------ the rooms (back wall, side walls, floor, ceiling)
const Room: React.FC<{ y: number; wall: string; wallS: string; floor: string; id: string }> = ({ y, wall, wallS, floor, id }) => {
  const top = y - FH + 0.22                          // # under the slab above
  return <g>
    <Poly c={CAM} v={[[-XW, top, ZB], [XW, top, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wall} />
    {/* # wainscot band */}
    <Poly c={CAM} v={[[-XW, y - 0.55, ZB], [XW, y - 0.55, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wallS} stroke={false} />
    <Line c={CAM} a={[-XW, y - 0.55, ZB]} b={[XW, y - 0.55, ZB]} w={4} />
    {/* # side walls in shade */}
    <Poly c={CAM} v={[[-XW, top, ZF], [-XW, top, ZB], [-XW, y, ZB], [-XW, y, ZF]]} fill={wallS} />
    <Poly c={CAM} v={[[XW, top, ZF], [XW, top, ZB], [XW, y, ZB], [XW, y, ZF]]} fill={wallS} />
    {/* # floor */}
    <Poly c={CAM} v={[[-XW, y, ZF], [XW, y, ZF], [XW, y, ZB], [-XW, y, ZB]]} fill={floor} />
    {[-1.6, -0.8, 0, 0.8, 1.6].map((x, k) => <Line key={id + k} c={CAM} a={[x, y, ZF]} b={[x, y, ZB]} w={2.5} col="#00000022" />)}
  </g>
}
// # the concrete slab between floors (front edge shows as a thick outlined band)
const Slab: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <Poly c={CAM} v={[[-XW - 0.25, y - 0.22, ZF], [XW + 0.25, y - 0.22, ZF], [XW + 0.25, y + 0.02, ZF], [-XW - 0.25, y + 0.02, ZF]]} fill={P.slab} />
    <Line c={CAM} a={[-XW - 0.25, y - 0.17, ZF]} b={[XW + 0.25, y - 0.17, ZF]} w={3} col={P.slabT} />
  </g>
)

// ------------------------------------------------------------ the big wheel + crank
const Wheel: React.FC<{ a: number }> = ({ a }) => {
  const c = scr(WHEEL), r = WR * pxPerM(WHEEL[2])
  const base = scr([WHEEL[0], Y0, WHEEL[2]])
  return <g>
    {/* # stand */}
    <path d={`M${c[0] - 26} ${c[1]} L${base[0] - 70} ${base[1]} L${base[0] + 70} ${base[1]} L${c[0] + 26} ${c[1]} Z`} fill={P.metalS} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <circle cx={c[0]} cy={c[1]} r={r} fill="#4A5060" stroke={INK} strokeWidth={LW} />
    <circle cx={c[0]} cy={c[1]} r={r - 16} fill="#C8D0DC" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, k) => { const t = a + (k / 8) * Math.PI * 2; return <line key={k} x1={c[0]} y1={c[1]} x2={c[0] + Math.cos(t) * (r - 16)} y2={c[1] + Math.sin(t) * (r - 16)} stroke={P.metalS} strokeWidth={9} strokeLinecap="round" /> })}
    {/* # teeth on the rim */}
    {Array.from({ length: 18 }, (_, k) => { const t = a + (k / 18) * Math.PI * 2; return <circle key={k} cx={c[0] + Math.cos(t) * (r - 4)} cy={c[1] + Math.sin(t) * (r - 4)} r={5} fill={P.metalT} /> })}
    <circle cx={c[0]} cy={c[1]} r={22} fill={P.metalT} stroke={INK} strokeWidth={4} />
  </g>
}
const crankPt = (a: number): [number, number] => { const c = scr(WHEEL), r = 0.3 * pxPerM(WHEEL[2]); return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r] }

// ------------------------------------------------------------ speech bubble + caption
const Bubble: React.FC<{ f: number; a: number; b: number; x: number; y: number; text: string; s?: number; jig?: number }> = ({ f, a, b, x, y, text, s = 1, jig = 0 }) => {
  if (f < a || f > b + 8) return null
  const t = span(f, a, a + 8)
  const k = (t < 1 ? 0.4 + 0.75 * easeOut(t) - 0.15 * Math.sin(Math.PI * t) : 1) * (1 - span(f, b, b + 8)) * s
  const fs = 44, w = text.length * fs * 0.62 + 50, h = 80
  const j = Math.sin(f * 0.9 + jig) * 3
  return <g transform={`translate(${x} ${y + j}) scale(${k}) rotate(${-4 + jig})`}>
    <path d={`M${-w * 0.25 - 16} ${h / 2 - 4} L${-w * 0.25 - 34} ${h / 2 + 30} L${-w * 0.25 + 14} ${h / 2 - 4} Z`} fill={P.white} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={P.white} stroke={INK} strokeWidth={LW} />
    <rect x={-w * 0.25 - 14} y={h / 2 - 10} width={28} height={12} fill={P.white} />
    <text x={0} y={15} textAnchor="middle" fill={INK} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 1 }}>{text}</text>
  </g>
}

// ------------------------------------------------------------ the landlord's hand (RENT cuff), palm open → closed
const RentHand: React.FC<{ x: number; y: number; grip: number }> = ({ x, y, grip }) => (
  <g transform={`translate(${x} ${y})`}>
    {/* # sleeve from the left edge */}
    <path d="M-900 -46 L-64 -50 L-60 50 L-900 54 Z" fill="#7A2E3A" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M-900 24 L-62 22 L-60 50 L-900 54 Z" fill="#5E202C" />
    <rect x={-150} y={-58} width={96} height={116} rx={10} fill="#F2EEE6" stroke={INK} strokeWidth={LW} />
    <text x={-300} y={18} textAnchor="middle" fill={P.white} stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: '900 52px "Inter"', letterSpacing: 2 }}>RENT</text>
    {/* # palm + fingers */}
    <path d="M-58 -40 Q10 -52 40 -30 Q60 -6 40 30 Q6 50 -58 40 Z" fill="#F2C9A0" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    {[-26, -6, 14].map((dy, k) => <rect key={k} x={20 - grip * 34} y={dy - 9} width={74 - grip * 40} height={20} rx={10} fill="#F2C9A0" stroke={INK} strokeWidth={4} />)}
    <path d={`M-20 -42 Q${10 + grip * 10} ${-74 + grip * 30} ${36 - grip * 14} ${-62 + grip * 34}`} stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d={`M-20 -42 Q${10 + grip * 10} ${-74 + grip * 30} ${36 - grip * 14} ${-62 + grip * 34}`} stroke="#F2C9A0" strokeWidth={15} fill="none" strokeLinecap="round" />
  </g>
)

// ------------------------------------------------------------ a glass coin chute along a screen polyline: funnel at the start, metal mouth at the end
const Chute: React.FC<{ path: [number, number][]; w?: number }> = ({ path, w = 30 }) => {
  const d = `M${path[0][0]} ${path[0][1] - 20} ` + path.slice(1).map((q) => `L${q[0]} ${q[1]}`).join(' ')
  const t = path[0], e = path[path.length - 1], p = path[path.length - 2]
  const ang = (Math.atan2(e[1] - p[1], e[0] - p[0]) * 180) / Math.PI
  return <g>
    <path d={d} stroke={INK} strokeWidth={w + LW * 2} fill="none" strokeLinejoin="round" />
    <path d={d} stroke="#DCEBF2" strokeWidth={w} fill="none" strokeLinejoin="round" />
    <line x1={t[0] - 7} y1={t[1] - 20} x2={path[1][0] - 7} y2={path[1][1]} stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />
    <path d={`M${t[0] - 46} ${t[1] - 56} L${t[0] + 46} ${t[1] - 56} L${t[0] + 16} ${t[1] - 16} L${t[0] - 16} ${t[1] - 16} Z`} fill="#DCEBF2" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <g transform={`translate(${e[0]} ${e[1]}) rotate(${ang})`}><rect x={-8} y={-22} width={26} height={44} rx={6} fill={P.metalS} stroke={INK} strokeWidth={4} /></g>
  </g>
}

// ------------------------------------------------------------ acting
// # crank cycle: right arm out to the handle, two halves of one turn
const I = getPose('idle')
const CRANK_A: Pose = { ...I, head: 6, lean: 2, expression: 'worried', r: { sh: -64, el: -40, up: 1, fo: 0.9, hand: 'fist' }, l: { sh: 14, el: 30, up: 0.95, fo: 0.8, hand: 'rest' } }
const CRANK_B: Pose = { ...I, head: 9, lean: 4, bob: 3, expression: 'worried', r: { sh: -100, el: -6, up: 1, fo: 0.95, hand: 'fist' }, l: { sh: 14, el: 30, up: 0.95, fo: 0.8, hand: 'rest' } }
const CATCH: Pose = { ...getPose('receive'), expression: 'smiling' }
const HOLD_UP: Pose = { ...I, head: -8, bob: -4, expression: 'smiling', r: { sh: -112, el: -24, up: 0.95, fo: 0.85, hand: 'hold' }, l: { sh: 30, el: 60, up: 0.95, fo: 0.8, hand: 'fist' } }
const EMPTY: Pose = { ...I, head: -6, bob: 0, expression: 'shocked', r: { sh: -110, el: -20, up: 0.95, fo: 0.85, hand: 'open' }, l: { sh: 30, el: 60, up: 0.95, fo: 0.8, hand: 'open' } }
const HERO_KEYS: Key[] = [
  [0, CRANK_A, 'worried', CRANK_B, 24],
  [T.stop, 'slump', 'worried'],
  [T.land - 10, CATCH],
  [T.land + 4, HOLD_UP],
  [T.rentGrab + 2, EMPTY],
  [T.rentGrab + 30, 'slump', 'worried'],
  [T.back - 6, CRANK_A, 'worried', CRANK_B, 24],
]
// # manager: arms crossed, reaches right to the lift twice, laughs
const REACH: Pose = { ...I, head: 4, lean: 3, expression: 'smug', r: { sh: -88, el: -6, up: 1.05, fo: 1, hand: 'hold' }, l: { sh: 16, el: -104, up: 0.85, fo: 0.8, hand: 'fist' } }
const POCKET: Pose = { ...getPose('pockets'), expression: 'smug' }
const LAUGH_A: Pose = { ...getPose('nodA'), expression: 'smiling', head: -10, bob: -3, r: { sh: 26, el: 112, up: 0.88, fo: 0.66, hand: 'fist' }, l: { sh: -26, el: -112, up: 0.88, fo: 0.66, hand: 'fist' } }
const LAUGH_B: Pose = { ...LAUGH_A, head: -2, bob: 3 }
const MCATCH: Pose = { ...getPose('receive'), expression: 'smiling' }
void POCKET
const MGR_KEYS: Key[] = [
  [0, 'armsCrossed', 'smug'],
  [T.mCatch - 12, MCATCH],
  [T.keep - 6, REACH], [T.keep + 12, MCATCH, 'smug'],
  [T.drop - 8, REACH], [T.drop + 12, 'armsCrossed', 'smug'],
  [T.laugh + 4, LAUGH_A, 'smiling', LAUGH_B, 8],
  [T.laughOut, 'armsCrossed', 'smug'],
]
// # boss: lounging on the mountain, hands behind head; flicks one coin; laughs
// # v2: arms crossed, not hands-behind-head (at the bigger size his hands covered his face)
const LOUNGE: Pose = { ...getPose('armsCrossed'), expression: 'smug' }
const FLICK: Pose = { ...getPose('armsCrossed'), expression: 'smug', r: { sh: -70, el: -20, up: 1, fo: 0.95, hand: 'point' } }
const BLAUGH_A: Pose = { ...LAUGH_A, head: -12, bob: -4 }
const BLAUGH_B: Pose = { ...BLAUGH_A, head: -3, bob: 2 }
const BOSS_KEYS: Key[] = [
  [0, LOUNGE],
  [T.flick - 8, FLICK], [T.flick + 22, LOUNGE],
  [T.laugh, BLAUGH_A, 'smiling', BLAUGH_B, 8],
  [T.laughOut + 6, LOUNGE],
]

// ============================================================ the scene
export const SalaryScene: React.FC<{ f: number }> = ({ f }) => {
  const s = belt(f)
  const wheelA = (s / (WR * 1.0)) * 1.0           // # wheel turns with the belt
  const crankA = (f / 24) * Math.PI * 2 * 0 + wheelA
  // ---------- positions
  const heroAt = (() => { const q = scr([0.22, Y0, CAST_Z]); return { x: q[0], y: q[1], scale: CS } })()
  const mgrAt = (() => { const q = scr([-0.02, Y1, CAST_Z]); return { x: q[0], y: q[1], scale: CS } })()
  const bossAt = (() => { const q = scr([0.0, Y2, 0.1]); return { x: q[0], y: q[1], scale: CS } })()
  const heroPose = act(f, HERO_KEYS), mgrPose = act(f, MGR_KEYS), bossPose = act(f, BOSS_KEYS)
  const heroHand = handOf(heroPose, heroAt)
  // ---------- lift cups
  const lx = scr([LIFT_X, 0, LIFT_Z])[0]
  const liftTop = scr([LIFT_X, LIFT_Y1, LIFT_Z]), liftBot = scr([LIFT_X, LIFT_Y0, LIFT_Z])
  const cups = cupHeights(f)
  const isGone = (id: number) => grabbed.some((g) => f >= g.at && g.id === id)
  // ---------- the manager turns left (flip) to keep his share and to drop yours
  const mgrFlip = f >= T.keep - 6 && f < T.drop + 12
  const mgrHand = handOf(mgrPose, mgrAt, mgrFlip)
  const reachHand = handOf(REACH, mgrAt, true)                     // # where chute B's funnel sits (his reach, left)
  const bossHand = handOf(FLICK, bossAt)
  // ---------- chute A: boss (top) → manager (middle); chute B: manager → you (bottom)
  const A_X = 0.62
  const aTop = scr([A_X, Y2 - 1.2, ZB - 0.25]), aBend = scr([A_X, Y1 - 1.55, ZB - 0.25]), aOut = scr([0.4, Y1 - 1.42, ZB - 0.25])
  const A_PATH: [number, number][] = [aTop, aBend, aOut]
  const bTop: [number, number] = [reachHand.x, reachHand.y + 34]
  const bBendY = scr([0, Y0 - 1.72, ZB - 0.25])[1]
  const bBend: [number, number] = [bTop[0], bBendY], bOut: [number, number] = [bTop[0] + 78, bBendY + 22]
  const B_PATH: [number, number][] = [bTop, bBend, bOut]
  const mgrPile = scr([-1.15, Y1 - 0.76, 0.5])
  // # the 4 coins the boss gives: [x, y] or null; how many the manager holds; how many he has kept
  const give: ([number, number] | null)[] = []
  let held = 0, kept = 0
  for (let i = 0; i < GIVE; i++) {
    const t0 = T.flick + 4 * i, tArr = T.mCatch + 4 * i
    const tLeave = i === 0 ? T.drop : T.keep + 4 * (i - 1)          // # coins 1–3 go on his pile, coin 0 goes down to you
    let q: [number, number] | null = null
    if (f < t0) q = null
    else if (f < t0 + 8) { const t = easeOut(span(f, t0, t0 + 8)); q = [lerp(bossHand.x, aTop[0], t), lerp(bossHand.y, aTop[1] - 30, t) - Math.sin(Math.PI * t) * 70] }
    else if (f < tArr - 6) q = along(A_PATH, span(f, t0 + 8, tArr - 6) ** 1.3)
    else if (f < tArr) { const t = span(f, tArr - 6, tArr); q = [lerp(aOut[0], mgrHand.x, t), lerp(aOut[1] + 10, mgrHand.y - 10, t) - Math.sin(Math.PI * t) * 20] }
    else if (f < tLeave) { held++; q = null }
    else if (i > 0) {
      if (f < tLeave + 10) { const t = easeInOut(span(f, tLeave, tLeave + 10)); q = [lerp(mgrHand.x, mgrPile[0], t), lerp(mgrHand.y, mgrPile[1] - 30, t) - Math.sin(Math.PI * t) * 90] }
      else { kept++; q = null }
    }
    give.push(q)
  }
  // ---------- YOUR coin (coin 0): manager's hand → chute B → your hand → taken by RENT
  let pay: [number, number] | null = null, payInHand = false
  if (f >= T.drop && f < T.drop + 5) { const t = span(f, T.drop, T.drop + 5); pay = [lerp(mgrHand.x, bTop[0], t), lerp(mgrHand.y, bTop[1] - 20, t)] }
  else if (f >= T.drop + 5 && f < T.land - 6) pay = along(B_PATH, span(f, T.drop + 5, T.land - 6) ** 1.5)
  else if (f >= T.land - 6 && f < T.land) { const t = span(f, T.land - 6, T.land); pay = [lerp(bOut[0], heroHand.x, t), lerp(bOut[1] + 10, heroHand.y - 22, t)] }
  else if (f >= T.land && f < T.rentGrab) { pay = [heroHand.x, heroHand.y - 22]; payInHand = true }
  const H = pileH(f)
  // ---------- the rent hand
  const rentT = f < T.rentGrab ? easeOut(span(f, T.rentIn, T.rentGrab)) : 1 - easeInOut(span(f, T.rentGrab + 6, T.rentOut))
  const handTarget = [heroHand.x - 40, heroHand.y - 22]
  const rentX = lerp(-140, handTarget[0], rentT), rentY = lerp(handTarget[1] + 40, handTarget[1], rentT)
  const grip = span(f, T.rentGrab - 2, T.rentGrab + 4)
  if (f >= T.rentGrab) pay = f < T.rentOut ? [rentX + 40, rentY] : null
  // ---------- labels
  const headerY = 0
  const capK = f >= T.cap && f < T.capOut + 8 ? (1 - span(f, T.capOut, T.capOut + 8)) * easeOut(span(f, T.cap, T.cap + 8)) : 0

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="sl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A3E7A" /><stop offset="100%" stopColor="#F29A6A" /></linearGradient>
        <radialGradient id="sl-vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#1A0E18" stopOpacity={0.45} /></radialGradient>
        <radialGradient id="sl-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FFE7A0" stopOpacity={0.8} /><stop offset="100%" stopColor="#FFE7A0" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sl-sky)" />

      {/* ================= the three rooms */}
      <Room id="top" y={Y2} wall={P.topWall} wallS={P.topWallS} floor={P.topFloor} />
      <Room id="mid" y={Y1} wall={P.midWall} wallS={P.midWallS} floor={P.midFloor} />
      <Room id="low" y={Y0} wall={P.lowWall} wallS={P.lowWallS} floor={P.lowFloor} />

      {/* ---------- top floor dressing: two tall dusk windows, a chandelier */}
      <Window x0={-1.95} x1={-1.05} y0={Y2 - 1.85} y1={Y2 - 0.75} f={f} dusk />
      <Window x0={1.0} x1={1.6} y0={Y2 - 1.85} y1={Y2 - 0.75} f={f} dusk />
      {/* ---------- middle floor dressing: window, clock, plant */}
      <Window x0={-1.95} x1={-1.25} y0={Y1 - 1.75} y1={Y1 - 0.95} f={f} />
      {(() => { const q = scr([1.25, Y1 - 1.6, ZB]); return <Clock x={q[0]} y={q[1]} f={f} /> })()}
      {(() => { const q = scr([1.45, Y1, 0.75]); return <Plant x={q[0]} y={q[1]} s={0.8} /> })()}

      {/* ---------- bottom floor dressing: WORK HARD poster, clock, pipes */}
      {(() => { const a = scr([-2.0, Y0 - 1.72, ZB]), b = scr([-1.22, Y0 - 0.95, ZB]); return <g>
        <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} fill="#FFF8EA" stroke={INK} strokeWidth={LW} />
        <text x={(a[0] + b[0]) / 2} y={a[1] + 46} textAnchor="middle" fill={P.red} style={{ font: '900 30px "Inter"' }}>WORK</text>
        <text x={(a[0] + b[0]) / 2} y={a[1] + 80} textAnchor="middle" fill={P.red} style={{ font: '900 30px "Inter"' }}>HARD</text>
        <text x={(a[0] + b[0]) / 2} y={a[1] + 112} textAnchor="middle" fill="#7A6A5A" style={{ font: '700 15px "Inter"' }}>(overtime unpaid)</text>
      </g> })()}
      {(() => { const q = scr([0.74, Y0 - 1.6, ZB]); return <Clock x={q[0]} y={q[1]} f={f * 3} /> })()}
      {[Y0 - 1.95].map((y, k) => <g key={k}><Line c={CAM} a={[-XW, y, ZB - 0.02]} b={[XW, y, ZB - 0.02]} w={18} /><Line c={CAM} a={[-XW, y, ZB - 0.02]} b={[XW, y, ZB - 0.02]} w={10} col={P.metalS} /></g>)}

      {/* ================= the coin lift (rails + belt + cups) */}
      <g>
        <line x1={lx - 34} y1={liftTop[1]} x2={lx - 34} y2={liftBot[1] + 30} stroke={INK} strokeWidth={14} />
        <line x1={lx + 34} y1={liftTop[1]} x2={lx + 34} y2={liftBot[1] + 30} stroke={INK} strokeWidth={14} />
        <line x1={lx - 34} y1={liftTop[1]} x2={lx - 34} y2={liftBot[1] + 30} stroke={P.metal} strokeWidth={7} />
        <line x1={lx + 34} y1={liftTop[1]} x2={lx + 34} y2={liftBot[1] + 30} stroke={P.metal} strokeWidth={7} />
        {/* # belt chain ticks moving up */}
        {Array.from({ length: 70 }, (_, k) => { const y = liftBot[1] - ((k * 24 + s * pxPerM(LIFT_Z)) % (liftBot[1] - liftTop[1])); return <line key={k} x1={lx - 8} y1={y} x2={lx + 8} y2={y} stroke="#4A5060" strokeWidth={4} /> })}
        {cups.filter(({ y }) => y <= LIFT_Y0 + 0.02).map(({ y, k }) => { const q = scr([LIFT_X, y, LIFT_Z]); const near = y > LIFT_Y1 + 0.1; return <g key={k}>
          <path d={`M${q[0] - 30} ${q[1] - 10} L${q[0] + 30} ${q[1] - 10} L${q[0] + 24} ${q[1] + 12} L${q[0] - 24} ${q[1] + 12} Z`} fill={P.red} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {near && !isGone(k) && <FlatCoin x={q[0]} y={q[1] - 14} s={0.9} />}
        </g> })}
        {/* # pulleys */}
        {[liftTop, liftBot].map((q, k) => <g key={k}><circle cx={lx} cy={q[1]} r={30} fill={P.metalS} stroke={INK} strokeWidth={LW} /><circle cx={lx} cy={q[1]} r={9} fill={P.metalT} stroke={INK} strokeWidth={3} /></g>)}
        {/* # chain from the wheel hub to the bottom pulley */}
        {(() => { const c = scr(WHEEL); return <line x1={c[0]} y1={c[1]} x2={lx} y2={liftBot[1]} stroke="#4A5060" strokeWidth={8} strokeDasharray="10 6" strokeDashoffset={-s * 60} /> })()}
      </g>
      {/* ================= TOP: the coin mountain + the boss */}
      {(() => {
        // # v2: the pile's height comes from how many coins have landed (it keeps growing while you crank)
        const N = 36, edge = Array.from({ length: N + 1 }, (_, k) => { const x = -MW + (2 * MW * k) / N; return scr([x, Y2 - surf(x, H), 0.9]) })
        const d = `M${edge.map((q) => `${q[0]} ${q[1]}`).join(' L')} Z`
        const ids = landedIds(f), lastId = ids[ids.length - 1]
        const pulse = (() => { const n = landedBy(f); let last = -99; for (let g = f; g > f - 8 && g >= 0; g--) if (landedBy(g) < n) { last = g; break } return last > 0 ? 1 - (f - last) / 8 : 0 })()
        const px = lastId !== undefined ? landX(lastId) : 1.1
        return <g>
          <path d={d} fill={P.gold} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          {Array.from({ length: 120 }, (_, k) => {
            const u = rnd(k * 3.1), v = rnd(k * 7.7)
            const x = lerp(-MW + 0.15, MW - 0.15, u)
            const q = scr([x, Y2 - 0.05 - v * surf(x, H) * 0.9, 0.9])
            return <ellipse key={k} cx={q[0]} cy={q[1]} rx={15} ry={7} fill={k % 3 ? P.goldT : P.gold} stroke={P.goldS} strokeWidth={2.5} />
          })}
          {/* # the coins that landed this loop sit on top of the pile */}
          {landedIds(f).map((id) => { const x = landX(id); const q = scr([x, Y2 - surf(x, H), 0.9]); return <FlatCoin key={id} x={q[0]} y={q[1] - 4} s={0.8} /> })}
          {pulse > 0 && (() => { const q = scr([px, Y2 - surf(px, H), 0.9]); return <ellipse cx={q[0]} cy={q[1]} rx={60 + 40 * (1 - pulse)} ry={18 + 10 * (1 - pulse)} fill="none" stroke={P.goldT} strokeWidth={5} opacity={pulse} /> })()}
        </g>
      })()}
      {/* # coins tipping off the top of the lift in a high arc ONTO the pile (drawn over it) */}
      {(() => {
        // # each cup that has passed the top drops its coin along an arc onto the mountain
        const out: React.ReactNode[] = []
        // # the cups that have tipped within the last TIP_S seconds (fixed: v1 looked at the wrong cups, so no coin ever flew)
        const hi = Math.floor((belt(f) - TOP_D) / CUP_GAP) + 1, lo = hi - 4
        for (let id = lo; id <= hi; id++) {
          if (isGone(id)) continue
          const topAt = TOP_D + id * CUP_GAP                     // # belt value when this cup reaches the top
          const dt = (belt(f) - topAt) / 0.95                   // # seconds since it tipped
          if (dt < 0 || dt > TIP_S) continue
          const lx2 = landX(id)
          const a = scr([LIFT_X, LIFT_Y1 - 0.05, LIFT_Z]), b = scr([lx2, Y2 - surf(lx2, H), 0.9])
          const t = dt / TIP_S
          out.push(<Coin key={id} x={lerp(a[0], b[0], t)} y={lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * 150} spin={f * 0.4 + id} s={1.05} />)
        }
        return out
      })()}

      {/* ================= chute A (boss → manager), drawn over the pile so its funnel shows */}
      <Chute path={A_PATH} />
      {/* # coins sliding down chute A / tossed onto the manager's pile */}
      {give.map((q, i) => q && <Coin key={i} x={q[0]} y={q[1]} spin={f * 0.5 + i} s={0.95} />)}

      <Cast who="investor" pose={bossPose} at={bossAt} f={f} seed={5} shadow={false} />
      {/* # (sunglasses removed 2026-12-01: owner said they read as a black blob on his face) */}
      {/* # the boss's desk in front of the mountain */}
      <Desk x={0} w={1.35} floor={Y2} z={-0.45} d={0.5} h={0.7} />
      {(() => { const q = scr([0, Y2 - 0.36, -0.45]); return <Plate x={q[0]} y={q[1]} text="BOSS" /> })()}

      {/* ================= MIDDLE: the manager by the lift, his desk + skimmed coins */}
      {/* # chute B (manager → you) runs down behind his desk and through the floor */}
      <Chute path={B_PATH} />
      <Desk x={-1.2} w={1.1} floor={Y1} z={0.25} d={0.5} h={0.74} />
      {(() => { const q = scr([-1.2, Y1 - 0.38, 0.25]); return <Plate x={q[0]} y={q[1]} text="MANAGER" /> })()}
      {/* # his pile on the desk grows by the 3 coins he keeps */}
      {(() => { const n = 6 + kept; return <g>{Array.from({ length: n }, (_, k) => <FlatCoin key={k} x={mgrPile[0] + (k % 3) * 34 - 34} y={mgrPile[1] - Math.floor(k / 3) * 11} s={0.95} />)}</g> })()}
      <Cast who="buyer" pose={mgrPose} at={mgrAt} f={f} seed={2} flip={mgrFlip} />
      {/* # the coins he is holding */}
      {held > 0 && <g>{Array.from({ length: held }, (_, k) => <FlatCoin key={k} x={mgrHand.x} y={mgrHand.y - 8 - k * 10} s={0.95} />)}</g>}

      {/* ================= BOTTOM: you, the wheel, your small desk */}
      <Desk x={-1.25} w={1.1} floor={Y0} z={0.25} d={0.5} h={0.74} />
      {(() => { const q = scr([-1.25, Y0 - 0.38, 0.25]); return <Plate x={q[0]} y={q[1]} text="EMPLOYEE" /> })()}
      {(() => { const q = scr([-1.45, Y0 - 0.74, 0.45]); return <g>
        <rect x={q[0] - 50} y={q[1] - 64} width={100} height={64} rx={6} fill="#3A4256" stroke={INK} strokeWidth={4} />
        <rect x={q[0] - 42} y={q[1] - 56} width={84} height={48} rx={3} fill="#7FB0E0" />
      </g> })()}
      <Wheel a={wheelA} />
      <Cast who="hero" pose={heroPose} at={heroAt} f={f} seed={1} />
      {/* # crank handle (in front of the wheel, where your hand is) */}
      {(() => { const c = scr(WHEEL), rest = crankPt(crankA); const hold = 1 - easeInOut(span(f, T.stop - 4, T.stop + 6)) + easeInOut(span(f, T.back - 6, T.back + 4)); const p: [number, number] = [lerp(rest[0], heroHand.x, clamp01(hold)), lerp(rest[1], heroHand.y, clamp01(hold))]; return <g>
        <line x1={c[0]} y1={c[1]} x2={p[0]} y2={p[1]} stroke={INK} strokeWidth={20} strokeLinecap="round" />
        <line x1={c[0]} y1={c[1]} x2={p[0]} y2={p[1]} stroke={P.metalT} strokeWidth={11} strokeLinecap="round" />
        <circle cx={p[0]} cy={p[1]} r={15} fill={P.red} stroke={INK} strokeWidth={4} />
      </g> })()}

      {/* ================= slabs + building frame drawn over the rooms */}
      <Slab y={Y1} /><Slab y={Y2} /><Slab y={Y3 + 0.22} />
      {(() => { const a = scr([-XW - 0.25, Y3, ZF]), b = scr([-XW, Y0 + 0.02, ZF]), c = scr([XW, Y3, ZF]), d = scr([XW + 0.25, Y0 + 0.02, ZF]); return <g>
        <rect x={a[0] - 60} y={a[1]} width={b[0] - a[0] + 60} height={b[1] - a[1]} fill={P.facade} stroke={INK} strokeWidth={LW} />
        <rect x={c[0]} y={c[1]} width={d[0] - c[0] + 60} height={d[1] - c[1]} fill={P.facade} stroke={INK} strokeWidth={LW} />
        {Array.from({ length: 26 }, (_, k) => <g key={k}><line x1={a[0] - 60} y1={a[1] + k * 64} x2={b[0]} y2={a[1] + k * 64} stroke={P.facadeS} strokeWidth={3} /><line x1={c[0]} y1={c[1] + k * 64} x2={d[0] + 60} y2={c[1] + k * 64} stroke={P.facadeS} strokeWidth={3} /></g>)}
      </g> })()}
      {/* # street */}
      {(() => { const q = scr([0, Y0 + 0.02, ZF]); return <g><rect x={0} y={q[1]} width={1080} height={1920 - q[1]} fill="#3A3046" /><rect x={0} y={q[1]} width={1080} height={14} fill="#5A4A60" /></g> })()}

      {/* ================= payroll coin + rent hand */}
      {pay && <Coin x={pay[0]} y={pay[1]} spin={payInHand ? 0 : f * 0.5} s={1.15} />}
      {payInHand && f >= T.land && f < T.rentGrab && <g opacity={0.9}>{[0, 1, 2, 3].map((k) => { const a = (k / 4) * Math.PI * 2 + f * 0.15; return <path key={k} d={`M${pay![0] + Math.cos(a) * 44} ${pay![1] + Math.sin(a) * 44} l0 -14 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z`} fill={P.goldT} stroke={INK} strokeWidth={2} /> })}</g>}
      {f >= T.rentIn && f < T.rentOut + 2 && <RentHand x={rentX} y={rentY} grip={grip} />}

      {/* ================= HA HA! */}
      <Bubble f={f} a={T.laugh} b={T.laughOut} x={bossAt.x - 270} y={bossAt.y - 360} text="HA HA!" />
      <Bubble f={f} a={T.laugh + 6} b={T.laughOut} x={mgrAt.x + 260} y={mgrAt.y - 430} text="HA HA!" jig={2} />

      {/* ================= caption on your floor */}
      {capK > 0.01 && (() => { const q = scr([0, Y0 + 0.02, ZF]); return <g transform={`translate(540 ${q[1] + 74}) scale(${0.9 + 0.1 * capK})`} opacity={capK}>
        <rect x={-330} y={-58} width={660} height={116} rx={22} fill="#1E1626" stroke={P.gold} strokeWidth={4} />
        <text x={0} y={-10} textAnchor="middle" fill={P.white} style={{ font: '800 44px "Inter"' }}>Paid on the 1st.</text>
        <text x={0} y={42} textAnchor="middle" fill={P.gold} opacity={span(f, T.cap + 14, T.cap + 22)} style={{ font: '800 44px "Inter"' }}>Rent due on the 1st.</text>
      </g> })()}

      {/* ================= header */}
      <g transform={`translate(0 ${headerY})`}>
        <rect x={0} y={0} width={1080} height={150} fill="#1E1626" />
        <rect x={0} y={146} width={1080} height={8} fill={P.gold} />
        <text x={540} y={84} textAnchor="middle" fill={P.white} style={{ font: '900 62px "Inter"', letterSpacing: 1 }}>HOW YOUR SALARY WORKS</text>
        <text x={540} y={126} textAnchor="middle" fill={P.gold} style={{ font: '700 30px "Inter"' }}>you turn the wheel</text>
      </g>
      <rect width={1080} height={1920} fill="url(#sl-vig)" />
    </svg>
  )
}

export const SalaryLoop: React.FC = () => {
  const f = useCurrentFrame()
  return <SalaryScene f={f} />
}
