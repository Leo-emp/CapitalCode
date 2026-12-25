// ============================================================
// LOOP SHORT — "1 INCOME vs 5 INCOMES" (2026-11-30)
// Owner: recreate a reference loop (Downloads/SaveInta.com_AQPNxJ…mp4,
// 14 s, no voice) with OUR cast and OUR cartoon look. Same idea only:
// a coin race between one job pipe and five income pipes, one layoff cut.
// Cast: Leo (teal, 1 big JOB pipe) vs Mia (coral, 5 smaller pipes) —
// the fable pair, redrawn here with thick outlines for the toon look.
// Set: one toy-diorama workshop built with the toon 3D projection engine
// (art/diorama/pizzafilm/toon.tsx). Everything else is drawn fresh here.
// Render a still: npx remotion still art/index.tsx IncomePipes out.png --frame=120
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { pj, pts, Poly, Line, Cyl, INK, LW, type Cam, type V, type Tones } from '../pizzafilm/toon'
import { Cast, act, type Key } from '../story/kit'

export const IP_FPS = 30
export const IP_FRAMES = 480                       // # 16 s loop
const sec = (s: number) => Math.round(s * IP_FPS)   // # seconds → frames

// ------------------------------------------------------------ palette (warm workshop, not navy)
const P = {
  wall: '#6B4258', wallS: '#583448', wallT: '#7E5068', panel: '#8A5A72',
  floor: '#C08A52', floorS: '#A47040', floorT: '#D49E62',
  wood: '#B66A34', woodS: '#8E4E22', woodT: '#D88A4C', hoop: '#4A3A3A',
  gold: '#F6C445', goldS: '#D99A1E', goldT: '#FFE38A',
  leo: '#2BA3A8', leoD: '#1C7B80', mia: '#F0644A', miaD: '#C8452E',
  skin: '#F7E6D2', coat: '#F4EFE6', coatS: '#DDD3C2', red: '#E8473C', white: '#FFFFFF',
}

// ------------------------------------------------------------ the story clock (frames)
export const T = {
  titleOut: sec(2.6),
  brag: sec(3.0), bragOut: sec(5.0),
  scissorsIn: sec(5.6), snipLeo: sec(6.6),
  what: sec(6.9), whatOut: sec(8.4),
  scissorsMove: sec(7.6), snipMia: sec(8.6),
  still4: sec(8.9), still4Out: sec(10.3),
  slump: sec(9.4),
  newPipe: sec(10.2), newFlow: sec(11.0),
  pass: 0,                                        // # filled below (when Mia passes Leo)
  dim: sec(13.4),
}

// ------------------------------------------------------------ camera + world layout (metres)
// # world: x right, y down (floor y=0), z into the screen
const CAM: Cam = { x: 0, y: -1.45, z: -4.7, yaw: 0, pitch: 0.07, f: 1680, cx: 540, cy: 1190 }
const WALL_Z = 1.35, PIPE_Z = 0.62, BAR_Z = 0.62
const MIA_BX = -1.04, LEO_BX = 1.04                 // # barrel centres
const BAR_R = 0.38, BAR_H = 0.74                    // # barrel radius + height
const MOUTH_Y = -1.34                               // # where coins leave a pipe
const CUT_Y = -1.98                                 // # where the scissors cut

// ------------------------------------------------------------ the pipes
type PipeDef = { id: string; label: string; col: string; colS: string; wx: number; bend: number; mx: number; r: number; rate: number; tagY: number }
// # Mia: five thinner pipes; JOB is the right-most one. rate = $ per second.
const MIA_PIPES: PipeDef[] = [
  { id: 'shop', label: 'SHOP', col: '#9C7BD6', colS: '#7A5AB4', wx: -1.46, bend: -2.30, mx: MIA_BX - 0.20, r: 0.055, rate: 10, tagY: -2.85 },
  { id: 'stocks', label: 'STOCKS', col: '#F2B544', colS: '#CC8E22', wx: -1.29, bend: -2.42, mx: MIA_BX - 0.10, r: 0.055, rate: 10, tagY: -3.25 },
  { id: 'rent', label: 'RENT', col: '#2BB673', colS: '#1E8C56', wx: -1.12, bend: -2.54, mx: MIA_BX + 0.00, r: 0.055, rate: 10, tagY: -2.85 },
  { id: 'gigs', label: 'GIGS', col: '#F0644A', colS: '#C8452E', wx: -0.95, bend: -2.42, mx: MIA_BX + 0.10, r: 0.055, rate: 10, tagY: -3.25 },
  { id: 'job', label: 'JOB', col: '#5B86C8', colS: '#3F66A4', wx: -0.78, bend: -2.30, mx: MIA_BX + 0.20, r: 0.07, rate: 30, tagY: -2.85 },
]
const NEW_PIPE: PipeDef = { id: 'skill', label: 'NEW SKILL', col: '#5FD0B4', colS: '#3BA88E', wx: -0.62, bend: -2.18, mx: MIA_BX + 0.20, r: 0.07, rate: 40, tagY: -2.85 }
// # Leo: one big JOB pipe straight down (a bigger salary than Mia's job)
const LEO_PIPE: PipeDef = { id: 'leojob', label: 'JOB', col: '#5B86C8', colS: '#3F66A4', wx: LEO_BX, bend: -2.3, mx: LEO_BX, r: 0.12, rate: 100, tagY: -2.85 }

// # when each pipe flows: [start, stop) in frames
const flowWindow = (id: string): [number, number] =>
  id === 'leojob' ? [0, T.snipLeo] : id === 'job' ? [0, T.snipMia] : id === 'skill' ? [T.newFlow, 1e9] : [0, 1e9]

// # money in a barrel at frame f = Σ rate × seconds flowing (coins land ~10 frames after leaving)
const LAND = 10
const moneyOf = (pipes: PipeDef[], f: number) => pipes.reduce((m, p) => {
  const [a, b] = flowWindow(p.id)
  const secs = Math.max(0, Math.min(f - LAND, b) - a) / IP_FPS
  return m + Math.max(0, secs) * p.rate
}, 0)
const miaMoney = (f: number) => moneyOf([...MIA_PIPES, NEW_PIPE], f)
const leoMoney = (f: number) => moneyOf([LEO_PIPE], f)
// # find the frame where Mia passes Leo (for the little spark)
for (let f = 0; f < IP_FRAMES; f++) if (f > T.snipMia && miaMoney(f) > leoMoney(f)) { T.pass = f; break }
const dollars = (m: number) => '$' + (Math.floor(m / 10) * 10).toLocaleString('en-US')

// # a pipe's route in world points (top of frame → down the wall → angled bend → down to the mouth)
const route = (p: PipeDef, drop = 0): V[] => [
  [p.wx, -8, PIPE_Z], [p.wx, p.bend + drop, PIPE_Z], [p.mx, p.bend + 0.32 + drop, PIPE_Z], [p.mx, MOUTH_Y + drop, PIPE_Z],
]
// # draw a thick outlined cartoon pipe through screen points
const PipeDraw: React.FC<{ v: V[]; r: number; col: string; colS: string; mouth?: boolean; o?: number; rot?: number; pivot?: [number, number] }> = ({ v, r, col, colS, mouth = true, o = 1, rot = 0, pivot }) => {
  const sp = v.map((w) => pj(CAM, w))
  const depth = sp[sp.length - 1][2]
  const w = (2 * r * CAM.f) / depth                 // # pipe width in px
  const d = sp.map((q, k) => `${k ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
  const end = sp[sp.length - 1]
  const tf = pivot ? `rotate(${rot} ${pivot[0]} ${pivot[1]})` : undefined
  return (
    <g opacity={o} transform={tf}>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + LW * 2} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinejoin="round" />
      {/* # cel shadow on the right side, shine on the left */}
      <path d={d} fill="none" stroke={colS} strokeWidth={w * 0.3} strokeLinejoin="round" transform={`translate(${w * 0.3} 0)`} />
      <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={w * 0.12} strokeLinejoin="round" opacity={0.45} transform={`translate(${-w * 0.24} 0)`} />
      {/* # flange rings at each joint */}
      {sp.slice(1, -1).map((q, k) => <rect key={k} x={q[0] - w * 0.72} y={q[1] - w * 0.2} width={w * 1.44} height={w * 0.4} rx={w * 0.12} fill={colS} stroke={INK} strokeWidth={LW * 0.8} />)}
      {/* # nozzle at the mouth */}
      {mouth && <g>
        <rect x={end[0] - w * 0.75} y={end[1] - w * 0.3} width={w * 1.5} height={w * 0.55} rx={w * 0.14} fill={colS} stroke={INK} strokeWidth={LW * 0.8} />
        <ellipse cx={end[0]} cy={end[1] + w * 0.25} rx={w * 0.55} ry={w * 0.16} fill="#2A1E2C" />
      </g>}
    </g>
  )
}
// # a small white label tag clipped onto a pipe
const PipeTag: React.FC<{ p: PipeDef; o?: number; dy?: number }> = ({ p, o = 1, dy = 0 }) => {
  const q = pj(CAM, [p.wx, p.tagY + dy, PIPE_Z])
  const fs = 27, w = p.label.length * fs * 0.66 + 26
  return (
    <g opacity={o} transform={`translate(${q[0]} ${q[1]})`}>
      <rect x={-w / 2} y={-19} width={w} height={38} rx={19} fill={P.white} stroke={INK} strokeWidth={4} />
      <text x={0} y={9} textAnchor="middle" fill={INK} style={{ font: `800 ${fs}px "Inter"`, letterSpacing: 0.5 }}>{p.label}</text>
    </g>
  )
}

// ------------------------------------------------------------ coins
// # deterministic pseudo-random so every render is identical
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const Coin: React.FC<{ x: number; y: number; spin: number; s?: number }> = ({ x, y, spin, s = 1 }) => {
  const rx = (4 + 13 * Math.abs(Math.cos(spin))) * s, ry = 17 * s
  return <g>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={P.gold} stroke={INK} strokeWidth={3.5} />
    {rx > 9 * s && <ellipse cx={x} cy={y} rx={rx * 0.55} ry={ry * 0.55} fill="none" stroke={P.goldS} strokeWidth={3} />}
    <path d={`M${x - rx * 0.5} ${y - ry * 0.55} Q${x - rx * 0.2} ${y - ry * 0.85} ${x + rx * 0.1} ${y - ry * 0.7}`} stroke={P.goldT} strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
}
// # every coin in the air from one pipe at frame f
const coinsFrom = (p: PipeDef, f: number, seed: number) => {
  const [a, b] = flowWindow(p.id)
  const per = (10 / p.rate) * IP_FPS              // # one coin = $10
  const out: React.ReactNode[] = []
  const k0 = Math.max(0, Math.floor((f - LAND - a) / per)), k1 = Math.floor((f - a) / per)
  for (let k = k0; k <= k1; k++) {
    const t0 = a + k * per
    if (t0 < a || t0 >= b || t0 > f) continue
    const t = (f - t0) / IP_FPS
    if (t > LAND / IP_FPS) continue
    const jx = (rnd(seed + k) - 0.5) * p.r * 1.6
    const y = MOUTH_Y + 0.05 + 0.5 * 9.8 * t * t
    if (y > -BAR_H - 0.04) continue
    const q = pj(CAM, [p.mx + jx + (rnd(seed + k + 50) - 0.5) * 0.25 * t, y, BAR_Z])
    out.push(<Coin key={`${p.id}${k}`} x={q[0]} y={q[1]} spin={f * 0.35 + k * 1.7} s={p.r > 0.1 ? 1.15 : 0.9} />)
  }
  return out
}

// ------------------------------------------------------------ the barrels
const BAR_T: Tones = { top: '#3A2418', front: P.wood, side: P.woodS }
const ring = (bx: number, y: number, r: number, front = true): V[] =>
  Array.from({ length: 25 }, (_, k) => { const a = Math.PI + (k / 24) * Math.PI * (front ? 1 : -1); return [bx + Math.cos(a) * r, y, BAR_Z + Math.sin(a) * r] as V })
const Barrel: React.FC<{ bx: number; money: number; frozen: boolean; f: number; shakeAt: number; passAt?: number }> = ({ bx, money, frozen, f, shakeAt, passAt }) => {
  const fill = clamp01(money / 1100)
  const rimL = pj(CAM, [bx - BAR_R, -BAR_H, BAR_Z]), rimR = pj(CAM, [bx + BAR_R, -BAR_H, BAR_Z])
  const rimC = pj(CAM, [bx, -BAR_H, BAR_Z])
  const heapH = 18 + fill * 70                   // # coin heap height above the rim (px)
  const plate = pj(CAM, [bx, -BAR_H * 0.5, BAR_Z - BAR_R])
  const shake = f >= shakeAt && f < shakeAt + 12 ? Math.sin((f - shakeAt) * 2.4) * 7 * (1 - (f - shakeAt) / 12) : 0
  const pop = passAt && f >= passAt ? 1 + 0.18 * Math.sin(Math.PI * span(f, passAt, passAt + 10)) : 1
  const txt = dollars(money)
  return (
    <g>
      <Cyl c={CAM} x={bx} z={BAR_Z} r={BAR_R} y0={-BAR_H} y1={0} t={BAR_T} n={28} />
      {/* # staves + hoops on the front */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((u, k) => { const a = pj(CAM, [bx + u * BAR_R, -BAR_H, BAR_Z - BAR_R * Math.sqrt(1 - u * u)]), b = pj(CAM, [bx + u * BAR_R, 0, BAR_Z - BAR_R * Math.sqrt(1 - u * u)]); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={P.woodS} strokeWidth={3} /> })}
      {[-0.14, -0.6].map((y, k) => <polyline key={k} points={pts(CAM, ring(bx, y, BAR_R * 1.01))} fill="none" stroke={P.hoop} strokeWidth={10} strokeLinecap="round" />)}
      {/* # the coin heap rising out of the top */}
      {money > 5 && <g>
        <path d={`M${rimL[0] + 6} ${rimL[1]} Q${rimC[0]} ${rimC[1] - heapH * 2} ${rimR[0] - 6} ${rimR[1]} Z`} fill={P.gold} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
        {Array.from({ length: Math.min(9, 2 + Math.floor(fill * 9)) }, (_, k) => {
          const u = (rnd(k + bx * 10) - 0.5) * 0.7, v = rnd(k * 3 + bx) * 0.8
          return <ellipse key={k} cx={rimC[0] + u * (rimR[0] - rimL[0])} cy={rimC[1] - heapH * (1 - Math.abs(u) * 1.6) * v * 0.9 - 4} rx={13} ry={6} fill={P.goldT} stroke={P.goldS} strokeWidth={2.5} />
        })}
      </g>}
      {/* # front rim drawn over the heap edge */}
      <polyline points={pts(CAM, ring(bx, -BAR_H, BAR_R))} fill="none" stroke={INK} strokeWidth={LW} strokeLinecap="round" />
      {/* # the money counter plate */}
      <g transform={`translate(${plate[0] + shake} ${plate[1]}) scale(${pop})`}>
        <rect x={-104} y={-38} width={208} height={76} rx={18} fill="#2A1E2C" stroke={INK} strokeWidth={4} />
        <rect x={-96} y={-30} width={192} height={60} rx={13} fill="#3A2C3E" />
        <text x={0} y={17} textAnchor="middle" fill={frozen ? '#FF6A5E' : '#9CF0B4'} style={{ font: `800 46px "Inter"`, letterSpacing: -0.5 }}>{txt}</text>
      </g>
    </g>
  )
}

// ------------------------------------------------------------ Leo + Mia (outlined toon versions of the fable pair)
type Arms = 'stand' | 'cheer' | 'head' | 'shrug' | 'slump' | 'reach' | 'hips' | 'point'
type Face = 'calm' | 'happy' | 'smug' | 'shock' | 'sad' | 'proud'
const HANDS: Record<Arms, [[number, number], [number, number]]> = {
  stand: [[-66, -150], [66, -150]], cheer: [[-100, -380], [100, -380]], head: [[-66, -372], [66, -372]],
  shrug: [[-112, -262], [112, -262]], slump: [[-40, -118], [40, -118]], reach: [[-66, -150], [66, -150]],
  hips: [[-74, -170], [74, -170]], point: [[-66, -150], [150, -280]],
}
const KS = { stroke: INK, strokeWidth: LW, vectorEffect: 'non-scaling-stroke' as const, strokeLinejoin: 'round' as const }
const Kid: React.FC<{ x: number; y: number; s: number; c: string; cd: string; arms: Arms; face: Face; f: number; reachTo?: [number, number]; flip?: boolean; seed?: number; sweat?: boolean }> = ({ x, y, s, c, cd, arms, face, f, reachTo, flip, seed = 0, sweat }) => {
  let [l, r] = HANDS[arms]
  // # reach: the near hand goes toward the target, but an arm never stretches past ~200 units
  if (arms === 'reach' && reachTo) {
    const sx = reachTo[0] < 0 ? -44 : 44, dx = reachTo[0] - sx, dy = reachTo[1] + 236, d = Math.hypot(dx, dy), k = Math.min(1, 200 / d)
    const hand: [number, number] = [sx + dx * k, -236 + dy * k]
    if (reachTo[0] < 0) l = hand; else r = hand
  }
  const slump = arms === 'slump'
  const bob = Math.sin((f + seed * 20) / 14) * 2.5 + (slump ? 18 : 0)
  const blink = ((f + seed * 37) % 96) < 4
  const headDy = slump ? 22 : 0
  const arm = (sx: number, [hx, hy]: [number, number]) => `M${sx} -236 Q${(sx + hx) / 2 + (sx < 0 ? -26 : 26)} ${(-236 + hy) / 2 + 10} ${hx} ${hy}`
  const eyeY = -334 + headDy
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={92} ry={18} fill="#2A1E2C" opacity={0.25} />
      {/* # legs + boots */}
      <path d="M-26 -6 L-30 -112 M26 -6 L30 -112" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M-26 -6 L-30 -112 M26 -6 L30 -112" stroke="#3E3A5A" strokeWidth={20} strokeLinecap="round" />
      <ellipse cx={-36} cy={-6} rx={28} ry={14} fill="#4A2E28" {...KS} /><ellipse cx={36} cy={-6} rx={28} ry={14} fill="#4A2E28" {...KS} />
      <g transform={`translate(0 ${bob})`}>
        {/* # puffy coat */}
        <path d="M-60 -110 Q-68 -250 -40 -262 L40 -262 Q68 -250 60 -110 Q0 -94 -60 -110 Z" fill={P.coat} {...KS} />
        <path d="M-58 -112 Q0 -98 58 -112 L57 -128 Q0 -114 -57 -128 Z" fill={P.coatS} />
        <path d="M-60 -110 Q-66 -200 -54 -240 Q-46 -170 -40 -104 Z" fill={P.coatS} />
        {[-200, -160].map((yy) => <path key={yy} d={`M-56 ${yy} Q0 ${yy + 12} 56 ${yy}`} stroke={P.coatS} strokeWidth={5} fill="none" />)}
        {/* # arms + mittens (outlined) */}
        {[[-44, l], [44, r]].map(([sx, h], k) => <g key={k}>
          <path d={arm(sx as number, h as [number, number])} stroke={INK} strokeWidth={31} fill="none" strokeLinecap="round" />
          <path d={arm(sx as number, h as [number, number])} stroke={P.coat} strokeWidth={21} fill="none" strokeLinecap="round" />
          <circle cx={(h as number[])[0]} cy={(h as number[])[1]} r={18} fill={c} {...KS} />
        </g>)}
        {/* # scarf */}
        <path d="M-48 -262 Q0 -244 48 -262 L46 -286 Q0 -270 -46 -286 Z" fill={c} {...KS} />
        <path d="M20 -270 L40 -192 L16 -188 L6 -262 Z" fill={cd} {...KS} />
        <g transform={`translate(0 ${headDy})`}>
          {/* # head + beanie with pompom */}
          <circle cx={0} cy={-336} r={62} fill={P.skin} {...KS} />
          <path d="M-64 -344 Q-62 -414 0 -416 Q62 -414 64 -344 Z" fill={c} {...KS} />
          <rect x={-66} y={-358} width={132} height={22} rx={11} fill={cd} {...KS} />
          <circle cx={0} cy={-424} r={18} fill={P.white} {...KS} />
          <circle cx={-36} cy={-312} r={10} fill="#F4A3A0" opacity={0.6} /><circle cx={36} cy={-312} r={10} fill="#F4A3A0" opacity={0.6} />
          {/* # eyes */}
          {blink || face === 'happy' || face === 'proud'
            ? <path d={`M-30 ${eyeY - 2} q10 ${face === 'happy' || face === 'proud' ? -9 : 6} 20 0 M10 ${eyeY - 2} q10 ${face === 'happy' || face === 'proud' ? -9 : 6} 20 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
            : face === 'shock'
              ? <><ellipse cx={-21} cy={eyeY} rx={11} ry={13} fill="#FFF" stroke={INK} strokeWidth={4} /><ellipse cx={21} cy={eyeY} rx={11} ry={13} fill="#FFF" stroke={INK} strokeWidth={4} /><circle cx={-21} cy={eyeY} r={4} fill={INK} /><circle cx={21} cy={eyeY} r={4} fill={INK} /></>
              : face === 'smug'
                ? <><ellipse cx={-20} cy={eyeY} rx={6} ry={7} fill={INK} /><ellipse cx={20} cy={eyeY} rx={6} ry={7} fill={INK} /><path d={`M-30 ${eyeY - 6} L-10 ${eyeY - 6} M10 ${eyeY - 6} L30 ${eyeY - 6}`} stroke={INK} strokeWidth={5} strokeLinecap="round" /></>
                : <><ellipse cx={-20} cy={eyeY + (face === 'sad' ? 4 : 0)} rx={6} ry={7} fill={INK} /><ellipse cx={20} cy={eyeY + (face === 'sad' ? 4 : 0)} rx={6} ry={7} fill={INK} /></>}
          {face === 'sad' && <path d={`M-32 ${eyeY - 12} l16 -7 M32 ${eyeY - 12} l-16 -7`} stroke={INK} strokeWidth={4} strokeLinecap="round" />}
          {/* # mouths */}
          {face === 'calm' && <path d="M-12 -306 L12 -306" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
          {(face === 'happy' || face === 'proud') && <path d="M-20 -312 Q0 -284 20 -312 Z" fill="#B23A3A" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
          {face === 'smug' && <path d="M-14 -308 Q4 -298 18 -312" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
          {face === 'shock' && <ellipse cx={0} cy={-300} rx={11} ry={14} fill="#8A2A2A" stroke={INK} strokeWidth={4} />}
          {face === 'sad' && <path d="M-16 -298 Q0 -312 16 -298" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
          {sweat && <path d="M66 -370 q-13 24 0 32 q13 -8 0 -32" fill="#9AD8FF" stroke={INK} strokeWidth={3} />}
        </g>
      </g>
    </g>
  )
}

// ------------------------------------------------------------ speech bubble
const Bubble: React.FC<{ f: number; a: number; b: number; x: number; y: number; text: string; tail: 'left' | 'right'; col?: string; ink?: string }> = ({ f, a, b, x, y, text, tail, col = P.white, ink = INK }) => {
  if (f < a || f > b + 8) return null
  const t = span(f, a, a + 9)
  const s = (t < 1 ? 0.4 + 0.75 * easeOut(t) - 0.15 * Math.sin(Math.PI * t) : 1) * (1 - span(f, b, b + 8))
  const fs = 46, w = text.length * fs * 0.62 + 60, h = 86
  const tx = tail === 'left' ? -w * 0.2 : w * 0.2
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${tx - 18} ${h / 2 - 4} L${tx + (tail === 'left' ? -30 : 30)} ${h / 2 + 34} L${tx + 18} ${h / 2 - 4} Z`} fill={col} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={col} stroke={INK} strokeWidth={LW} />
      <rect x={tx - 16} y={h / 2 - 10} width={32} height={12} fill={col} />
      <text x={0} y={16} textAnchor="middle" fill={ink} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 0.5 }}>{text}</text>
    </g>
  )
}

// ------------------------------------------------------------ the scissors (LAYOFF)
const Scissors: React.FC<{ x: number; y: number; open: number; rot?: number }> = ({ x, y, open, rot = 0 }) => {
  const a = 6 + open * 20                         // # half-angle of the blades
  const blade = (sign: number) => (
    <g transform={`rotate(${sign * a})`}>
      <path d={`M0 ${-sign * 6} L-170 ${-sign * 2} Q-182 0 -170 ${sign * 6} L0 ${sign * 14} Z`} fill="#E4EAF0" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
      <path d={`M-10 ${sign * 2} L-160 ${sign * 1}`} stroke="#FFFFFF" strokeWidth={4} />
      <path d={`M6 ${sign * 4} Q40 ${sign * 6} 58 ${sign * 26}`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={`M6 ${sign * 4} Q40 ${sign * 6} 58 ${sign * 26}`} stroke={P.red} strokeWidth={9} fill="none" strokeLinecap="round" />
      <ellipse cx={86} cy={sign * 40} rx={34} ry={26} fill="none" stroke={INK} strokeWidth={22} />
      <ellipse cx={86} cy={sign * 40} rx={34} ry={26} fill="none" stroke={P.red} strokeWidth={13} />
    </g>
  )
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}>{blade(1)}{blade(-1)}<circle r={9} fill="#9AA4B0" stroke={INK} strokeWidth={4} /></g>
}
const Burst: React.FC<{ f: number; at: number; x: number; y: number; text: string; col?: string }> = ({ f, at, x, y, text, col = P.white }) => {
  if (f < at || f > at + 26) return null
  const t = span(f, at, at + 26), s = 0.6 + 0.5 * easeOut(span(f, at, at + 7))
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`} opacity={1 - span(f, at + 18, at + 26)}>
      {Array.from({ length: 10 }, (_, k) => { const an = (k / 10) * Math.PI * 2; return <line key={k} x1={Math.cos(an) * 70} y1={Math.sin(an) * 48} x2={Math.cos(an) * (110 + 30 * t)} y2={Math.sin(an) * (78 + 20 * t)} stroke={P.gold} strokeWidth={8} strokeLinecap="round" /> })}
      <text x={0} y={18} textAnchor="middle" fill={col} stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: `900 58px "Inter"` }}>{text}</text>
    </g>
  )
}

// ------------------------------------------------------------ acting tracks for our usual cast
// # hero = 5 incomes (left, faces right) · buyer (grey suit, red tie) = 1 job (right, faces left)
const HERO_KEYS: Key[] = [[0, 'idle', 'neutral'], [T.brag, 'armsCrossed', 'smug'], [T.snipMia, 'shock', 'shocked'], [T.still4, 'shrug', 'smiling'], [T.still4Out, 'reachUp', 'neutral'], [T.newFlow + 24, 'confident', 'smiling'], [Math.max(T.pass, T.newFlow + 44), 'taDa', 'smiling']]
const WORKER_KEYS: Key[] = [[0, 'idle', 'neutral'], [T.brag, 'celebrate', 'smiling'], [T.bragOut, 'idle', 'smug'], [T.what, 'shock', 'shocked'], [T.slump, 'despair', 'worried']]

// ============================================================ the scene
const scr = (v: V) => { const q = pj(CAM, v); return [q[0], q[1]] as [number, number] }

export const IncomePipesScene: React.FC<{ f: number }> = ({ f }) => {
  // ---------- set geometry
  const floorFront = -2.8
  const planks = Array.from({ length: 14 }, (_, k) => -3.2 + k * 0.5)
  // ---------- money + states
  const mia = miaMoney(f), leo = leoMoney(f)
  const leoCut = f >= T.snipLeo, miaCut = f >= T.snipMia
  // ---------- figure placement (feet on the floor at z=0.2)
  const kidPx = (z: number) => (CAM.f / (z - CAM.z)) * 1.42 / 440   // # 1.42 m tall kid
  const miaFeet = scr([-0.38, 0, 0.15]), leoFeet = scr([0.38, 0, 0.15])
  const ks = kidPx(0.15)
  const cs = (ks * 440 * 1.12) / 560                 // # our HD cast, a touch taller than the kids were
  // ---------- Mia's acting
  const miaArms: Arms = f >= T.still4Out && f < T.newFlow + 24 ? 'reach' : f >= T.still4 && f < T.still4Out ? 'shrug' : f >= T.pass ? 'hips' : 'stand'
  const miaFace: Face = f >= T.pass ? 'proud' : f >= T.snipMia && f < T.still4 ? 'shock' : f >= T.still4 ? 'smug' : f >= T.brag ? 'smug' : 'calm'
  const skillGrip = scr([NEW_PIPE.mx + 0.02, CUT_Y + 0.04, PIPE_Z])
  const reachTo: [number, number] = [(skillGrip[0] - miaFeet[0]) / ks, (skillGrip[1] - miaFeet[1]) / ks]
  // ---------- Leo's acting
  const leoArms: Arms = f >= T.slump ? 'slump' : f >= T.what ? 'head' : f >= T.brag && f < T.bragOut ? 'cheer' : 'stand'
  const leoFace: Face = f >= T.slump ? 'sad' : f >= T.what ? 'shock' : f >= T.brag ? 'happy' : 'calm'
  // ---------- scissors path: in from the right → Leo's pipe → snip → glide to Mia's JOB pipe → snip → away
  const leoCutPt = scr([LEO_PIPE.mx, CUT_Y, PIPE_Z]), miaCutPt = scr([MIA_PIPES[4].mx, CUT_Y, PIPE_Z])
  const tip = 150                                   // # blades close ~150 px left of the pivot
  let scX = 1400, scY = 560, scO = 0, scR = 0
  if (f >= T.scissorsIn && f < T.snipLeo + 8) { const t = easeInOut(span(f, T.scissorsIn, T.snipLeo - 8)); scX = lerp(-320, leoCutPt[0] - tip, t); scY = lerp(500, leoCutPt[1], t); scO = 1; scR = 180 }
  else if (f >= T.snipLeo + 8 && f < T.snipMia + 8) { const t = easeInOut(span(f, T.scissorsMove, T.snipMia - 8)); scX = lerp(leoCutPt[0] - tip, miaCutPt[0] + tip, t); scY = lerp(leoCutPt[1], miaCutPt[1], t) - Math.sin(Math.PI * t) * 160; scO = 1; scR = lerp(180, 0, t) }
  else if (f >= T.snipMia + 8 && f < T.snipMia + 30) { const t = easeInOut(span(f, T.snipMia + 8, T.snipMia + 30)); scX = lerp(miaCutPt[0] + tip, -400, t); scY = lerp(miaCutPt[1], 300, t); scO = 1 }
  const openOf = (snip: number) => f < snip - 4 ? 0.6 + 0.4 * Math.abs(Math.sin(f / 4)) : f < snip ? 1 - span(f, snip - 4, snip) : 0.25 * span(f, snip + 4, snip + 12)
  const scOpen = f < T.snipLeo + 8 ? openOf(T.snipLeo) : openOf(T.snipMia)
  // ---------- falling pieces (cut lower part of each JOB pipe)
  const fallOf = (snip: number) => { const t = Math.max(0, (f - snip) / IP_FPS); return { dy: 0.5 * 9.8 * t * t * 0.6, rot: t * 40, o: 1 - span(f, snip + 10, snip + 22) } }
  const lowerOf = (p: PipeDef, dy: number): V[] => [[p.mx, CUT_Y + dy, PIPE_Z], [p.mx, MOUTH_Y + dy, PIPE_Z]]
  const upperOf = (p: PipeDef): V[] => [...route(p).slice(0, 3), [p.mx, CUT_Y - 0.03, PIPE_Z]]
  // ---------- new skill pipe slides down from the ceiling
  const slide = (1 - easeOut(span(f, T.newPipe, T.newFlow))) * -6
  const clunk = f >= T.newFlow && f < T.newFlow + 8 ? Math.sin((f - T.newFlow) * 1.6) * 0.02 : 0
  // ---------- labels
  const titleO = 1 - span(f, T.titleOut, T.titleOut + 10)
  const dimO = 0.68 * easeOut(span(f, T.dim, T.dim + 14))

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="ip-vig" cx="50%" cy="48%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#1A0E18" stopOpacity={0.55} /></radialGradient>
        <radialGradient id="ip-lamp" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FFE7B0" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFE7B0" stopOpacity={0} /></radialGradient>
        <linearGradient id="ip-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4E2E44" /><stop offset="100%" stopColor={P.wall} /></linearGradient>
      </defs>
      {/* ================= set: back wall, wainscot, floor */}
      <rect width={1080} height={1920} fill="url(#ip-wall)" />
      {/* # tall wall panels (toy-box detailing) */}
      {[-2.2, -0.9, 0.4, 1.7].map((x0, k) => <Poly key={k} c={CAM} v={[[x0 + 0.08, -6, WALL_Z], [x0 + 1.22, -6, WALL_Z], [x0 + 1.22, -1.05, WALL_Z], [x0 + 0.08, -1.05, WALL_Z]]} fill={P.wallT} stroke={P.wallS} o={0.55} />)}
      <Poly c={CAM} v={[[-3.5, -0.95, WALL_Z], [3.5, -0.95, WALL_Z], [3.5, 0, WALL_Z], [-3.5, 0, WALL_Z]]} fill={P.wallS} />
      <Line c={CAM} a={[-3.5, -0.95, WALL_Z]} b={[3.5, -0.95, WALL_Z]} w={6} />
      {/* # floor boards receding to the wall */}
      <Poly c={CAM} v={[[-4, 0, floorFront], [4, 0, floorFront], [4, 0, WALL_Z], [-4, 0, WALL_Z]]} fill={P.floor} />
      {planks.map((x, k) => <Line key={k} c={CAM} a={[x, 0, floorFront]} b={[x, 0, WALL_Z]} w={3} col={P.floorS} />)}
      <Line c={CAM} a={[-4, 0, WALL_Z]} b={[4, 0, WALL_Z]} w={LW} />
      {/* # warm light pools under the two hanging lamps */}
      {[0].map((x, k) => { const q = scr([x, 0, 0.4]); return <ellipse key={k} cx={q[0]} cy={q[1]} rx={520} ry={130} fill="url(#ip-lamp)" /> })}
      {/* # one pendant lamp over the two friends: cord from the ceiling, outlined shade, warm bulb */}
      {(() => { const top = scr([0, -9, 0.3]), q = scr([0, -2.42, 0.3]); const sw = Math.sin(f / 40) * 1.5; const x = q[0], y = q[1]; return <g transform={`rotate(${sw} ${top[0]} 0)`}>
        <line x1={x} y1={-20} x2={x} y2={y - 40} stroke={INK} strokeWidth={6} />
        <path d={`M${x - 22} ${y - 44} L${x + 22} ${y - 44} L${x + 90} ${y + 30} L${x - 90} ${y + 30} Z`} fill="#2E7F78" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
        <path d={`M${x - 14} ${y - 40} L${x - 70} ${y + 26}`} stroke="#5FC2B6" strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={x} cy={y + 34} rx={34} ry={14} fill="#FFF1C2" stroke={INK} strokeWidth={4} />
        <path d={`M${x - 90} ${y + 34} L${x - 380} ${y + 760} L${x + 380} ${y + 760} L${x + 90} ${y + 34} Z`} fill="#FFE7B0" opacity={0.07} />
      </g> })()}

      {/* ================= pipes (Mia's five, the new one, Leo's big one) */}
      {MIA_PIPES.map((p) => p.id === 'job' && miaCut
        ? <g key={p.id}><PipeDraw v={upperOf(p)} r={p.r} col={p.col} colS={p.colS} mouth={false} />
            {(() => { const fl = fallOf(T.snipMia); const pv = scr([p.mx, CUT_Y + fl.dy, PIPE_Z]); return <PipeDraw v={lowerOf(p, fl.dy)} r={p.r} col={p.col} colS={p.colS} o={fl.o} rot={fl.rot} pivot={pv} /> })()}</g>
        : <PipeDraw key={p.id} v={route(p)} r={p.r} col={p.col} colS={p.colS} />)}
      {f >= T.newPipe && <PipeDraw v={route(NEW_PIPE, slide + clunk)} r={NEW_PIPE.r} col={NEW_PIPE.col} colS={NEW_PIPE.colS} />}
      {leoCut
        ? <g><PipeDraw v={upperOf(LEO_PIPE)} r={LEO_PIPE.r} col={LEO_PIPE.col} colS={LEO_PIPE.colS} mouth={false} />
            {(() => { const fl = fallOf(T.snipLeo); const pv = scr([LEO_PIPE.mx, CUT_Y + fl.dy, PIPE_Z]); return <PipeDraw v={lowerOf(LEO_PIPE, fl.dy)} r={LEO_PIPE.r} col={LEO_PIPE.col} colS={LEO_PIPE.colS} o={fl.o} rot={-fl.rot} pivot={pv} /> })()}</g>
        : <PipeDraw v={route(LEO_PIPE)} r={LEO_PIPE.r} col={LEO_PIPE.col} colS={LEO_PIPE.colS} />}
      {/* # pipe tags */}
      {MIA_PIPES.map((p) => <PipeTag key={p.id} p={p} o={p.id === 'job' && miaCut ? 1 - span(f, T.snipMia + 6, T.snipMia + 16) : 1} />)}
      {f >= T.newPipe && <PipeTag p={NEW_PIPE} dy={slide + clunk} />}
      <PipeTag p={LEO_PIPE} />

      {/* ================= coins in the air */}
      {[...MIA_PIPES, NEW_PIPE].flatMap((p, k) => coinsFrom(p, f, k * 100))}
      {coinsFrom(LEO_PIPE, f, 900)}

      {/* ================= barrels + counters */}
      <Barrel bx={MIA_BX} money={mia} frozen={false} f={f} shakeAt={-99} passAt={T.pass} />
      <Barrel bx={LEO_BX} money={leo} frozen={leoCut} f={f} shakeAt={T.snipLeo} />
      {/* # what each barrel is */}
      {([[MIA_BX, '5 INCOMES', P.mia], [LEO_BX, '1 INCOME', P.leo]] as const).map(([bx, t, col], k) => { const q = scr([bx, 0.0, BAR_Z - BAR_R - 0.2]); return <text key={k} x={q[0]} y={q[1] + 58} textAnchor="middle" fill={col} stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: '900 40px "Inter"', letterSpacing: 1 }}>{t}</text> })}

      {/* ================= the cast */}
      <Cast who="hero" pose={act(f, HERO_KEYS)} at={{ x: miaFeet[0], y: miaFeet[1], scale: cs }} f={f} seed={1} />
      <Cast who="buyer" pose={act(f, WORKER_KEYS)} at={{ x: leoFeet[0], y: leoFeet[1], scale: cs }} f={f} seed={2} flip />

      {/* ================= the layoff scissors */}
      {scO > 0 && <g>
        <Scissors x={scX} y={scY} open={scOpen} rot={scR} />
        {(f < T.snipLeo || (f > T.snipLeo + 24 && f < T.snipMia)) && <text x={scX + 40} y={scY - 92} textAnchor="middle" fill="#FF5A4E" stroke={INK} strokeWidth={9} paintOrder="stroke" style={{ font: '900 50px "Inter"', letterSpacing: 1 }}>LAYOFF</text>}
      </g>}
      <Burst f={f} at={T.snipLeo} x={leoCutPt[0] - 20} y={leoCutPt[1] - 170} text="SNIP!" />
      <Burst f={f} at={T.snipMia} x={miaCutPt[0] + 60} y={miaCutPt[1] - 170} text="SNIP!" />

      {/* ================= speech bubbles */}
      <Bubble f={f} a={T.brag} b={T.bragOut} x={leoFeet[0] + 40} y={leoFeet[1] - ks * 600} text="EASY MONEY!" tail="left" />
      <Bubble f={f} a={T.what} b={T.whatOut} x={leoFeet[0] - 200} y={leoFeet[1] - ks * 470} text="WHAT?!" tail="right" />
      <Bubble f={f} a={T.still4} b={T.still4Out} x={miaFeet[0] - 10} y={miaFeet[1] - ks * 600} text="STILL 4 LEFT" tail="right" col="#FFF3C4" />

      {/* ================= title (first 2.6 s) */}
      {titleO > 0.01 && <g opacity={titleO} transform={`translate(540 300) scale(${0.9 + 0.1 * easeOut(span(f, 0, 10))})`}>
        <text x={0} y={0} textAnchor="middle" stroke={INK} strokeWidth={12} paintOrder="stroke" style={{ font: '900 74px "Inter"', letterSpacing: 1 }}>
          <tspan fill={P.leo}>1 INCOME</tspan><tspan fill={P.white} style={{ font: '800 50px "Inter"' }}>  vs  </tspan><tspan fill={P.mia}>5 INCOMES</tspan>
        </text>
      </g>}

      <rect width={1080} height={1920} fill="url(#ip-vig)" />
      {/* ================= ending: dim + the takeaway */}
      {dimO > 0.01 && <g>
        <rect width={1080} height={1920} fill="#140A12" opacity={dimO} />
        <g opacity={on(f, T.dim + 6, 12)} transform="translate(540 840)">
          <text x={0} y={0} textAnchor="middle" fill={P.white} style={{ font: '800 62px "Inter"' }}>One income is a risk.</text>
          <text x={0} y={92} textAnchor="middle" fill={P.gold} opacity={on(f, T.dim + 24, 12)} style={{ font: '800 62px "Inter"' }}>Many incomes keep you going.</text>
        </g>
      </g>}
    </svg>
  )
}

export const IncomePipes: React.FC = () => {
  const f = useCurrentFrame()
  return <IncomePipesScene f={f} />
}
