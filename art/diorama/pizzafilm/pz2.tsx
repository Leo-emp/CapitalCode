// ============================================================
// STORY SHORT v4 — "The Man Who Paid 10000 Bitcoin for Two Pizzas"
// (2026-11-22, job 20261121-2332_the-man-who-paid-10000-bitcoin-for-two-pizzas)
// Owner-approved cartoon look: outlined toy-diorama sets in real 3D perspective
// (engine in ./toon.tsx), the owner-picked "Egg" head (./heads.tsx), realistic
// sitting. Owner direction: rich, beautifully detailed scenes; smooth camera
// moves only where relevant; every beat synced to the voiceover.
// Script (25 lines, 140 s) explains the REAL mechanism through Laszlo's story:
// forum post → delivery → value then/now → he made them → no bank, a race →
// block → SHA-256 guessing → zeros → proof of work → check in one try → chain
// → can't rewrite → graphics card trick → 50 per win → dinner → 3.125 today,
// 21M, warehouses → no regret → viewer question.
// Every scene below is drawn fresh for this video. No top labels, few SFX.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { cut } from '../story/kit'
import { LightPool, Soft, Grade, SW, SH } from '../story/kit'
import {
  INK, K, pj, Poly, Line, Box, Cyl, At, S, LASZLO, SitLegs, SitUpper, Stand, DRIVER,
  Desk, DESK_CAM, Door, DOOR_CAM, Inside, INSIDE_CAM, type Cam, type V, type Tones, type Look, type Mood,
} from './toon'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
// # smooth camera: eased glide between camera keys (each glide takes `move` frames)
const camAt3 = (f: number, keys: [number, Cam][], move = 45): Cam => {
  let cur = keys[0][1]
  for (const [at, k] of keys.slice(1)) {
    if (f < at) break
    const t = easeInOut(span(f, at, at + move))
    cur = { x: lerp(cur.x, k.x, t), y: lerp(cur.y, k.y, t), z: lerp(cur.z, k.z, t), yaw: lerp(cur.yaw, k.yaw, t), pitch: lerp(cur.pitch, k.pitch, t), f: lerp(cur.f, k.f, t), cx: lerp(cur.cx, k.cx, t), cy: lerp(cur.cy, k.cy, t) }
  }
  return cur
}
const withCam = (c: Cam, d: Partial<Cam>): Cam => ({ ...c, ...d })
// # aim a camera from where it stands at a world point (so close-ups never put geometry behind the lens)
const aim = (c: Cam, t: V, f: number): Cam => {
  const dx = t[0] - c.x, dy = t[1] - c.y, dz = t[2] - c.z
  const yaw = Math.atan2(dx, dz), rz = dx * Math.sin(yaw) + dz * Math.cos(yaw)
  return { ...c, yaw, pitch: Math.atan2(dy, rz), f, cx: 540, cy: 860 }
}
// # draw flat content onto a 3D rectangle (screen, sign, card): maps a W×H drawing to the projected TL/TR/BL corners
const OnPlane: React.FC<{ c: Cam; tl: V; tr: V; bl: V; w: number; h: number; children: React.ReactNode }> = ({ c, tl, tr, bl, w, h, children }) => {
  const a = pj(c, tl), b = pj(c, tr), d = pj(c, bl)
  const m = [(b[0] - a[0]) / w, (b[1] - a[1]) / w, (d[0] - a[0]) / h, (d[1] - a[1]) / h, a[0], a[1]]
  return <g transform={`matrix(${m.map((v) => v.toFixed(4)).join(' ')})`}>{children}</g>
}
// # a bitcoin coin (screen space): gold disc, rim, ₿ mark
const Coin: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 30, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <ellipse cx={0} cy={r * 0.18} rx={r} ry={r * 0.92} fill="#C8861E" {...S} />
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.92} fill="#F7B53A" {...S} />
    <ellipse cx={0} cy={0} rx={r * 0.72} ry={r * 0.66} fill="none" stroke="#C8861E" strokeWidth={3} />
    <text x={0} y={r * 0.36} fontSize={r * 1.0} fontWeight={900} fontFamily="Arial Black, Inter" textAnchor="middle" fill="#8A5A10">₿</text>
  </g>
)
// # a 3D stack of coins standing on a surface
const CoinStack: React.FC<{ c: Cam; x: number; z: number; y0: number; n: number; r?: number }> = ({ c, x, z, y0, n, r = 0.07 }) =>
  <g>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <Cyl key={k} c={c} x={x} z={z} r={r} y0={y0 - (k + 1) * 0.025} y1={y0 - k * 0.025} n={14} t={{ top: '#FFD266', front: '#F2A93A', side: '#C8861E' }} />)}</g>
// # a payment slip (screen space)
const Slip: React.FC<{ x: number; y: number; r?: number; s?: number; o?: number }> = ({ x, y, r = 0, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-22} y={-28} width={44} height={56} rx={4} fill="#FBF6E8" {...S} />
    <path d="M-12 -14 L12 -14 M-12 -4 L8 -4 M-12 6 L10 6" stroke="#9A9280" strokeWidth={3} />
    <circle cx={10} cy={18} r={5} fill="#F7B53A" stroke={INK} strokeWidth={2} />
  </g>
)
// # a wooden crate = the block (3D)
const Crate: React.FC<{ c: Cam; x: number; y: number; z: number; w?: number; tag?: string; red?: boolean; slips?: boolean }> = ({ c, x, y, z, w = 0.6, tag, red, slips = true }) => (
  <g>
    <Box c={c} b={[x - w / 2, y - w * 0.75, z - w / 2, x + w / 2, y, z + w / 2]} t={{ top: '#D18D52', front: '#B9763F', side: '#94592C' }} />
    {[-0.3, 0, 0.3].map((k) => <Line key={k} c={c} a={[x + k * w, y - w * 0.75, z - w / 2 - 0.005]} b={[x + k * w, y, z - w / 2 - 0.005]} w={3} col="#7A4A2C" />)}
    {slips && (() => { const q = pj(c, [x, y - w * 0.8, z]); const s = c.f / q[2] / 100 * w * 1.6; return <g>{[-1, 0, 1].map((k) => <Slip key={k} x={q[0] + k * 22 * s} y={q[1] - 6 * s} r={k * 8} s={s * 0.5} />)}</g> })()}
    {tag && (() => { const q = pj(c, [x, y - w * 0.35, z - w / 2 - 0.01]); const s = c.f / q[2] / 100 * w * 1.4
      return <g transform={`translate(${q[0]} ${q[1]}) scale(${s})`}><rect x={-34} y={-14} width={68} height={28} rx={6} fill={red ? '#E8503A' : tag} {...S} /></g> })()}
  </g>
)
// # a little beige PC (3D) — used as a "racer" and as the network's checkers
const MiniPC: React.FC<{ c: Cam; x: number; z: number; s?: number; screen?: string; tick?: number; y?: number }> = ({ c, x, z, s = 1, screen = '#1E6A50', tick = 0, y = 0 }) => (
  <g>
    <Box c={c} b={[x - 0.25 * s, y - 0.55 * s, z - 0.2 * s, x + 0.25 * s, y, z + 0.2 * s]} t={{ top: K.beigeT, front: K.beige, side: K.beigeS }} />
    <Box c={c} b={[x - 0.3 * s, y - 1.05 * s, z - 0.22 * s, x + 0.3 * s, y - 0.6 * s, z + 0.15 * s]} t={{ top: K.beigeT, front: K.beige, side: K.beigeS }} />
    <Poly c={c} v={[[x - 0.24 * s, y - 1.0 * s, z - 0.225 * s], [x + 0.24 * s, y - 1.0 * s, z - 0.225 * s], [x + 0.24 * s, y - 0.66 * s, z - 0.225 * s], [x - 0.24 * s, y - 0.66 * s, z - 0.225 * s]]} fill={screen} />
    {tick > 0 && (() => { const q = pj(c, [x, y - 0.83 * s, z - 0.23 * s]); const r = (c.f / q[2]) * 0.14 * s * tick
      return <g><circle cx={q[0]} cy={q[1]} r={r} fill="#3FC07A" {...S} /><path d={`M${q[0] - r * 0.45} ${q[1]} l${r * 0.3} ${r * 0.35} l${r * 0.6} ${-r * 0.7}`} stroke="#FFFFFF" strokeWidth={Math.max(3, r * 0.22)} fill="none" strokeLinecap="round" /></g> })()}
  </g>
)

// ============================================================ P1 — the forum post (s1–s2)
// # the CRT shows the forum page; at "posted" the offer appears, "pay ... ten thousand bitcoins" and a pizza drawing
const ForumScreen: React.FC<{ c: Cam; f: number; post: number; amt: number; pz: number; replies?: number }> = ({ c, f, post, amt, pz, replies = -1 }) => (
  <OnPlane c={c} tl={[2.845, -1.36, 6.98]} tr={[2.845, -1.36, 6.22]} bl={[2.845, -0.92, 6.98]} w={400} h={232}>
    <rect x={0} y={0} width={400} height={232} fill="#123E30" />
    <rect x={10} y={8} width={380} height={26} fill="#3FAE80" />
    <rect x={20} y={14} width={120} height={14} rx={4} fill="#123E30" opacity={0.6} />
    {post > 0 && <g opacity={post} transform={`translate(0 ${(1 - post) * 14})`}>
      <rect x={14} y={44} width={372} height={176} rx={8} fill="#1E5A44" stroke="#8CFFC4" strokeWidth={3} />
      <circle cx={46} cy={78} r={20} fill="#3FAE80" />
      <rect x={76} y={64} width={140} height={12} rx={5} fill="#8CFFC4" /><rect x={76} y={84} width={90} height={9} rx={4} fill="#8CFFC4" opacity={0.5} />
      {amt > 0 && <text x={30} y={150} fontSize={44} fontWeight={900} fontFamily="Courier New, monospace" fill="#8CFFC4" opacity={amt}>10,000 BTC</text>}
      {pz > 0 && <g transform={`translate(330 160) scale(${pz})`}>
        <path d="M0 -44 L38 30 Q0 44 -38 30 Z" fill="#F2B24A" stroke="#8CFFC4" strokeWidth={3} />
        {[[-8, 0], [10, 14], [-14, 22], [4, -16]].map(([px, py], k) => <circle key={k} cx={px} cy={py} r={6} fill="#D9473A" />)}
      </g>}
      {replies >= 0 && <g><rect x={30} y={186} width={150} height={24} rx={6} fill="#123E30" /><text x={42} y={204} fontSize={20} fontFamily="Courier New, monospace" fill="#8CFFC4">{`${replies} replies`}</text></g>}
    </g>}
    {/* # blinking caret only while he types (between the cues), never a background loop */}
    {post === 0 && <rect x={24} y={60} width={10} height={18} fill="#8CFFC4" opacity={Math.round(span(f, 0, 1))} />}
  </OnPlane>
)
const PzPost: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), programmer = c('s1:programmer'), laszlo = c('s1:laszlo'), posted = c('s1:posted'), pay = c('s1:pay'), ten = c('s1:ten'), pizzas = c('s1:pizzas')
  const s2 = c('s2'), nobody = c('s2:nobody')
  const shot = cut(f, [[s1, 'post'], [s2, 'wait']])
  if (shot === 'post') {
    // # wide on the night den, then a slow push toward the screen as he posts (camera moves only on the beat)
    const sub = cut(f, [[s1, 'wide'], [laszlo, 'face'], [pay, 'screen']])
    const cam = sub === 'wide' ? DESK_CAM : sub === 'face' ? aim(DESK_CAM, [2.0, -1.25, 6.6], 1900) : aim(DESK_CAM, [2.84, -1.14, 6.6], 2700)
    const glance = f >= laszlo && f < laszlo + 14
    const typing = f >= programmer && f < pizzas && !glance
    const tap = typing ? 3 * Math.abs(Math.sin((f - programmer) * 0.9)) : glance ? -8 : 0
    return <Desk id="p1" cam={cam} mood={f >= pay || glance ? 'smile' : 'focus'} tap={tap}
      screen={(cc) => <ForumScreen c={cc} f={f} post={on(f, posted, 12)} amt={on(f, ten, 10)} pz={on(f, pizzas, 12)} />} />
  }
  // # "For days, nobody took him up on it": the same den — morning light, then evening; 0 replies; Laszlo slumps
  const sky = f >= nobody ? 'evening' : 'morning'
  return <Desk id="p1b" cam={DESK_CAM} sky={sky} mood="worried"
    screen={(cc) => <ForumScreen c={cc} f={f} post={1} amt={1} pz={1} replies={0} />} />
}

// ============================================================ P2 — the California teen + the delivery (s3)
const TEEN: Look = { top: '#F2B23A', topS: '#C88A1A', legs: '#3A5A8A', legsS: '#2A4468', hair: '#1E1612' }
const Bedroom: React.FC<{ f: number; cam: Cam; phone: number; bubble?: number; happy?: boolean }> = ({ f, cam, phone, bubble = 0, happy }) => {
  const c = cam, WZ = 9, RX = 3.0, TOP = -2.9
  const hip: V = [1.75, -0.47, 6.6]
  return (
    <g>
      <defs><linearGradient id="br-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7CC8F4" /><stop offset="100%" stopColor="#FFE6B8" /></linearGradient>
        <clipPath id="br-win"><polygon points={[[0.2, -2.4, WZ], [2.3, -2.4, WZ], [2.3, -1.1, WZ], [0.2, -1.1, WZ]].map((v) => pj(c, v as V).slice(0, 2).join(',')).join(' ')} /></clipPath></defs>
      <rect width={SW} height={SH} fill="#F4D9B0" />
      <Poly c={c} v={[[-6, 0, 3.4], [RX, 0, 3.4], [RX, 0, WZ], [-6, 0, WZ]]} fill="#C9A27A" />
      {Array.from({ length: 10 }, (_, k) => <Line key={k} c={c} a={[-6 + k * 0.9, 0, 3.4]} b={[-6 + k * 0.9, 0, WZ]} w={3} col="#B08A62" />)}
      <Poly c={c} v={[[-6, TOP, WZ], [RX, TOP, WZ], [RX, 0, WZ], [-6, 0, WZ]]} fill="#8FCFC8" />
      <Poly c={c} v={[[RX, TOP, 3.4], [RX, TOP, WZ], [RX, 0, WZ], [RX, 0, 3.4]]} fill="#6FB4AE" />
      {/* # sunny window: California hills, a palm, the sun */}
      <g clipPath="url(#br-win)">
        <rect width={SW} height={SH} fill="url(#br-sky)" />
        {(() => { const m = pj(c, [1.9, -2.15, WZ]); return <g><circle cx={m[0]} cy={m[1]} r={34} fill="#FFE07A" {...S} /><LightPool id="br-sun" x={m[0]} y={m[1]} rx={120} ry={120} color="#FFF4C0" o={0.6} /></g> })()}
        {(() => { const a = pj(c, [0.2, -1.45, WZ]), b = pj(c, [2.3, -1.1, WZ]); return <path d={`M${a[0]} ${b[1]} L${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${a[1] - 70} ${b[0]} ${a[1] + 10} L${b[0]} ${b[1]} Z`} fill="#D9A45A" {...S} /> })()}
      </g>
      <Poly c={c} v={[[0.2, -2.4, WZ], [2.3, -2.4, WZ], [2.3, -1.1, WZ], [0.2, -1.1, WZ]]} fill="none" stroke="#FFFFFF" />
      <Line c={c} a={[1.25, -2.4, WZ]} b={[1.25, -1.1, WZ]} w={8} col="#FFFFFF" />
      {/* # surfboard against the wall, a band poster, a bed with a striped blanket */}
      <Poly c={c} v={[[-1.6, -2.6, WZ - 0.1], [-1.25, -2.65, WZ - 0.1], [-1.15, -0.05, WZ - 0.2], [-1.5, 0, WZ - 0.2]]} fill="#F26A4A" />
      <Line c={c} a={[-1.4, -2.55, WZ - 0.11]} b={[-1.33, -0.1, WZ - 0.21]} w={4} col="#FFFFFF" />
      <Poly c={c} v={[[-0.6, -2.5, WZ - 0.01], [-0.05, -2.5, WZ - 0.01], [-0.05, -1.75, WZ - 0.01], [-0.6, -1.75, WZ - 0.01]]} fill="#3A3A6A" />
      <Poly c={c} v={[[-0.5, -2.35, WZ - 0.02], [-0.15, -2.35, WZ - 0.02], [-0.3, -1.95, WZ - 0.02]]} fill="#F2B23A" />
      <Box c={c} b={[-3.2, -0.5, 6.6, -1.2, 0, WZ]} t={{ top: '#5A8AD0', front: '#3A6AB0', side: '#2A4E8A' }} />
      {[7.0, 7.4, 7.8, 8.2].map((z) => <Line key={z} c={c} a={[-3.2, -0.505, z]} b={[-1.2, -0.505, z]} w={5} col="#F2F2F2" />)}
      <Box c={c} b={[-3.1, -0.68, 8.3, -1.4, -0.5, WZ - 0.05]} t={{ top: '#FFFFFF', front: '#E8E8EE', side: '#D0D0DA' }} />
      {/* # desk with a laptop showing the same forum post */}
      <Box c={c} b={[2.2, -0.79, 5.8, RX, -0.73, 7.6]} t={{ top: '#F0E0C0', front: '#D8C8A4', side: '#BFAE8A' }} />
      <Box c={c} b={[2.3, -0.73, 5.85, 2.36, 0, 5.91]} t={{ top: '#F0E0C0', front: '#D8C8A4', side: '#BFAE8A' }} />
      <Box c={c} b={[2.3, -0.73, 7.5, 2.36, 0, 7.56]} t={{ top: '#F0E0C0', front: '#D8C8A4', side: '#BFAE8A' }} />
      <Box c={c} b={[2.35, -0.81, 6.35, 2.75, -0.79, 6.95]} t={{ top: '#C8CCD4', front: '#A8ACB4', side: '#9094A0' }} />
      <Poly c={c} v={[[2.74, -1.2, 6.38], [2.74, -1.2, 6.92], [2.76, -0.82, 6.92], [2.76, -0.82, 6.38]]} fill="#3A4A6A" />
      <OnPlane c={c} tl={[2.735, -1.17, 6.41]} tr={[2.735, -1.17, 6.89]} bl={[2.75, -0.86, 6.41]} w={300} h={200}>
        <rect width={300} height={200} fill="#EEF4FA" /><rect x={10} y={10} width={280} height={24} fill="#3A78C0" />
        <rect x={16} y={48} width={268} height={140} rx={8} fill="#FFFFFF" stroke="#3A78C0" strokeWidth={3} />
        <text x={30} y={120} fontSize={36} fontWeight={900} fontFamily="Courier New, monospace" fill="#1A2A4A">10,000 BTC</text>
        <path d="M250 80 L276 130 Q250 140 224 130 Z" fill="#F2B24A" stroke="#1A2A4A" strokeWidth={3} />
      </OnPlane>
      {/* # the teen at the laptop; at "paid" he lifts the phone to order */}
      <Box c={c} b={[1.52, -0.47, 6.38, 2.0, -0.41, 6.85]} t={{ top: '#E8574A', front: '#C8352B', side: '#A82A22' }} />
      <Line c={c} a={[1.76, -0.41, 6.6]} b={[1.76, -0.08, 6.6]} w={9} col="#4A4A54" />
      <At c={c} p={hip}><SitLegs lk={TEEN} /></At>
      <At c={c} p={hip}><SitUpper lk={TEEN} mood={happy ? 'grin' : 'smile'} tap={phone * 34} /></At>
      {/* # a thought bubble with two pizzas pops above the teen on "pizzas" */}
      {bubble > 0 && (() => { const q = pj(c, [1.9, -1.75, 6.6]); const s = (c.f / q[2]) / 100 * bubble
        return <g transform={`translate(${q[0]} ${q[1]}) scale(${s})`}>
          <circle cx={-16} cy={30} r={4} fill="#FFFFFF" {...S} /><circle cx={-8} cy={18} r={6} fill="#FFFFFF" {...S} />
          <ellipse cx={20} cy={-14} rx={46} ry={30} fill="#FFFFFF" {...S} />
          {[-8, 22].map((px) => <g key={px} transform={`translate(${px + 12} -14)`}><path d="M0 -16 L14 12 Q0 18 -14 12 Z" fill="#F2B24A" {...S} /><circle cx={0} cy={4} r={3} fill="#D9473A" /></g>)}</g> })()}
      {phone > 0 && (() => { const q = pj(c, [2.05, -0.95 - phone * 0.15, 6.55]); const s = c.f / q[2] / 100
        return <g transform={`translate(${q[0]} ${q[1]}) scale(${s})`}><rect x={-5} y={-9} width={10} height={18} rx={2} fill="#2A2A30" {...S} /></g> })()}
      <Soft id="br-fg" blur={14}><path d="M780 1960 Q860 1640 1120 1600 L1120 1960 Z" fill="#3A8A5A" stroke={INK} strokeWidth={8} /></Soft>
      <Grade id="br-grade" tint="#FFE0A0" tintO={0.08} vig={0.4} />
    </g>
  )
}
const PzTeen: React.FC<PieceProps> = ({ f, c }) => {
  const s3 = c('s3'), paid = c('s3:paid'), papa = c('s3:papa'), pzw = c('s3:pizzas'), himself = c('s3:himself'), delivered = c('s3:delivered')
  const shot = cut(f, [[s3, 'teen'], [delivered, 'door']])
  if (shot === 'teen') {
    const cam: Cam = { x: 0.2, y: -1.35, z: 3.9, yaw: 0.55, pitch: 0.1, f: 1000, cx: 540, cy: 820 }
    return <Bedroom f={f} cam={cam} phone={on(f, papa, 14)} bubble={on(f, pzw, 12)} happy={f >= himself} />
  }
  // # the doorstep: the driver hands over the two boxes (camera eases in a touch on the hand-over)
  const cam = camAt3(f, [[delivered, DOOR_CAM], [delivered + 6, withCam(DOOR_CAM, { x: 1.6, z: 3.8 })]], 70)
  return <Door svg={false} cam={cam} give={easeInOut(span(f, delivered + 6, delivered + 40))} lMood={f >= delivered + 30 ? 'grin' : 'wow'} />
}

// ============================================================ P3 — then $41, today hundreds of millions (s4–s5)
const Couch: React.FC<{ f: number; cam: Cam; tag: number; tower: number; mood: Mood }> = ({ f, cam, tag, tower, mood }) => {
  const c = cam, WZ = 8.6, TOP = -3.0
  const hip: V = [0.6, -0.5, 7.4]
  const h = tower * 3.4 // # the coin tower grows from the pizza box up past the ceiling
  return (
    <g>
      <rect width={SW} height={SH} fill="#5A3A30" />
      <Poly c={c} v={[[-6, 0, 3.2], [6, 0, 3.2], [6, 0, WZ], [-6, 0, WZ]]} fill={K.floor} />
      {Array.from({ length: 14 }, (_, k) => <Line key={k} c={c} a={[-6 + k * 0.9, 0, 3.2]} b={[-6 + k * 0.9, 0, WZ]} w={3} col={K.floorS} />)}
      <Poly c={c} v={[[-6, TOP, WZ], [6, TOP, WZ], [6, 0, WZ], [-6, 0, WZ]]} fill="#B0785E" />
      {/* # rug under the coffee table */}
      <Poly c={c} v={Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return [1.3 + Math.cos(a) * 1.9, -0.002, 6.6 + Math.sin(a) * 1.1] as V })} fill="#C8603A" />
      <Poly c={c} v={Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return [1.3 + Math.cos(a) * 1.5, -0.003, 6.6 + Math.sin(a) * 0.85] as V })} fill="none" stroke="#F2C878" />
      {/* # a night window with blinds half up, palm outside */}
      <Poly c={c} v={[[2.6, -2.5, WZ - 0.01], [4.4, -2.5, WZ - 0.01], [4.4, -1.1, WZ - 0.01], [2.6, -1.1, WZ - 0.01]]} fill="#2E2A5E" />
      {(() => { const m = pj(c, [3.9, -2.2, WZ - 0.02]); return <circle cx={m[0]} cy={m[1]} r={18} fill="#FFF3D0" {...S} /> })()}
      {Array.from({ length: 4 }, (_, k) => <Line key={k} c={c} a={[2.6, -2.5 + k * 0.12, WZ - 0.03]} b={[4.4, -2.5 + k * 0.12, WZ - 0.03]} w={5} col="#E8D8B8" />)}
      <Poly c={c} v={[[2.6, -2.5, WZ - 0.03], [4.4, -2.5, WZ - 0.03], [4.4, -1.1, WZ - 0.03], [2.6, -1.1, WZ - 0.03]]} fill="none" stroke="#F4E6D0" />
      {/* # bookshelf with books + a potted monstera */}
      <Box c={c} b={[-4.6, -2.4, WZ - 0.4, -3.0, 0, WZ]} t={{ top: '#7A4A2C', front: '#6A3E24', side: '#55301C' }} />
      {[-1.8, -1.2, -0.6].map((sy, j) => <g key={sy}>{Array.from({ length: 7 }, (_, k) => <Box key={k} c={c} b={[-4.5 + k * 0.2, sy - 0.4 + ((k + j) % 3) * 0.05, WZ - 0.36, -4.34 + k * 0.2, sy, WZ - 0.06]} t={{ top: ['#D9573F', '#4A7AB0', '#E8B84A', '#6A9A5A', '#9A6AB8', '#F0D08A', '#3A6A8A'][(k + j) % 7], front: ['#D9573F', '#4A7AB0', '#E8B84A', '#6A9A5A', '#9A6AB8', '#F0D08A', '#3A6A8A'][(k + j) % 7], side: '#2A1A14' }} />)}</g>)}
      <Cyl c={c} x={2.9} z={WZ - 0.6} r={0.22} y0={-0.45} y1={0} t={{ top: '#5A3A2A', front: '#C8603A', side: '#A84A2A' }} />
      {(() => { const q = pj(c, [2.9, -0.45, WZ - 0.6]); const s2 = (c.f / q[2]) / 100
        return <g transform={`translate(${q[0]} ${q[1]}) scale(${s2})`}>{[-60, -25, 10, 45, 80].map((a) => <path key={a} d={`M0 0 Q${a * 0.6} -60 ${a} -110 Q${a * 0.3} -70 0 0 Z`} fill="#3A8A4A" {...S} />)}</g> })()}
      {/* # three framed photos */}
      {[-2.2, -1.5].map((px, k) => <g key={px}><Poly c={c} v={[[px, -2.3, WZ - 0.01], [px + 0.5, -2.3, WZ - 0.01], [px + 0.5, -1.7, WZ - 0.01], [px, -1.7, WZ - 0.01]]} fill="#F4E6C8" />
        <Poly c={c} v={[[px + 0.06, -2.24, WZ - 0.02], [px + 0.44, -2.24, WZ - 0.02], [px + 0.44, -1.76, WZ - 0.02], [px + 0.06, -1.76, WZ - 0.02]]} fill={['#6AB8D8', '#E8B84A'][k]} /></g>)}
      {/* # wall: framed palm print, a floor lamp, the TV off */}
      <Poly c={c} v={[[-0.3, -2.4, WZ - 0.01], [0.6, -2.4, WZ - 0.01], [0.6, -1.7, WZ - 0.01], [-0.3, -1.7, WZ - 0.01]]} fill="#F4E6C8" />
      <Poly c={c} v={[[-0.2, -2.3, WZ - 0.02], [0.5, -2.3, WZ - 0.02], [0.5, -1.8, WZ - 0.02], [-0.2, -1.8, WZ - 0.02]]} fill="#F2906A" />
      <Line c={c} a={[0.15, -1.8, WZ - 0.03]} b={[0.2, -2.15, WZ - 0.03]} w={5} col="#3A2448" />
      <Cyl c={c} x={-1.9} z={WZ - 0.5} r={0.15} y0={-0.04} y1={0} t={{ top: '#3A3A44', front: '#2A2A32', side: '#1E1E24' }} />
      <Line c={c} a={[-1.9, -0.04, WZ - 0.5]} b={[-1.9, -1.7, WZ - 0.5]} w={6} col="#3A3A44" />
      <Cyl c={c} x={-1.9} z={WZ - 0.5} r={0.25} y0={-2.05} y1={-1.65} t={{ top: '#FFE6A0', front: '#F4D08A', side: '#D8B470' }} />
      {(() => { const q = pj(c, [-1.9, -1.8, WZ - 0.5]); return <LightPool id="cu-lamp" x={q[0]} y={q[1]} rx={380} ry={380} color="#FFD58A" o={0.45} /> })()}
      {/* # the couch: base, seat cushions, back, arms */}
      <Box c={c} b={[-0.9, -0.42, 7.3, 2.0, 0, 8.3]} t={{ top: '#3E7A8A', front: '#2E6070', side: '#244C5A' }} />
      <Box c={c} b={[-0.9, -1.05, 7.9, 2.0, -0.42, 8.3]} t={{ top: '#4A8A9A', front: '#3E7A8A', side: '#2E6070' }} />
      <Box c={c} b={[-1.15, -0.7, 7.3, -0.9, 0, 8.3]} t={{ top: '#4A8A9A', front: '#3E7A8A', side: '#2E6070' }} />
      <Box c={c} b={[2.0, -0.7, 7.3, 2.25, 0, 8.3]} t={{ top: '#4A8A9A', front: '#3E7A8A', side: '#2E6070' }} />
      {/* # Laszlo on the couch, facing the coffee table */}
      <At c={c} p={hip}><SitLegs lk={LASZLO} /></At>
      <At c={c} p={hip}><SitUpper lk={LASZLO} mood={mood} tap={-6} /></At>
      {/* # coffee table with the open pizza box */}
      <Box c={c} b={[0.9, -0.45, 6.4, 2.3, -0.4, 7.2]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />
      {[[0.95, 6.45], [2.2, 6.45], [0.95, 7.1], [2.2, 7.1]].map(([lx, lz], k) => <Box key={k} c={c} b={[lx, -0.4, lz, lx + 0.06, 0, lz + 0.06]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />)}
      <Box c={c} b={[1.1, -0.5, 6.5, 1.75, -0.45, 7.1]} t={{ top: '#F2B24A', front: '#E8DCC4', side: '#D4C3A2' }} />
      {[[1.3, 6.7], [1.55, 6.85], [1.35, 6.95], [1.6, 6.62]].map(([px, pz], k) => { const q = pj(c, [px, -0.505, pz]); const r = (c.f / q[2]) * 0.035
        return <ellipse key={k} cx={q[0]} cy={q[1]} rx={r} ry={r * 0.5} fill="#D9473A" stroke={INK} strokeWidth={2} /> })}
      <Poly c={c} v={[[1.1, -0.5, 7.1], [1.75, -0.5, 7.1], [1.75, -1.05, 7.25], [1.1, -1.05, 7.25]]} fill="#F4EAD6" />
      {/* # the $41 price tag hanging on the box at "forty-one" */}
      {tag > 0 && (() => { const q = pj(c, [1.85, -0.62, 6.5]); const s = (c.f / q[2]) / 100 * tag
        return <g transform={`translate(${q[0]} ${q[1]}) scale(${s}) rotate(-8)`}>
          <path d="M-4 -40 L-4 -20" stroke={INK} strokeWidth={2} />
          <path d="M-30 -20 L30 -20 L40 0 L30 20 L-30 20 Z" fill="#FFF2C8" {...S} />
          <text x={0} y={9} fontSize={24} fontWeight={900} fontFamily="Arial Black, Inter" textAnchor="middle" fill={INK}>$41</text></g> })()}
      {/* # the coin tower: stacks of coins rising out of the box up through the ceiling */}
      {tower > 0 && <g>
        {[[1.25, 6.7], [1.45, 6.85], [1.6, 6.65], [1.35, 6.95]].map(([tx, tz], k) => <CoinStack key={k} c={c} x={tx} z={tz} y0={-0.5} n={(h * (0.8 + k * 0.08)) / 0.025} r={0.085} />)}
        {(() => { const q = pj(c, [1.42, -0.5 - h * 0.6, 6.8]); return <LightPool id="cu-gold" x={q[0]} y={q[1]} rx={420} ry={520} color="#FFD266" o={0.4 * tower} /> })()}
      </g>}
      <Soft id="cu-fg" blur={14}><path d="M-40 1640 Q200 1600 300 1960 L-40 1960 Z" fill="#2E6070" stroke={INK} strokeWidth={8} /></Soft>
      <Grade id="cu-grade" tint="#FF9E5A" tintO={0.1} vig={0.5} />
    </g>
  )
}
const COUCH_CAM: Cam = { x: 2.6, y: -1.3, z: 3.6, yaw: -0.3, pitch: 0.1, f: 1000, cx: 540, cy: 820 }
const PzValue: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), ret = c('s4:return'), btc = c('s4:bitcoins'), time = c('s4:time'), fortyone = c('s4:fortyone')
  const s5 = c('s5'), today = c('s5:today'), hundreds = c('s5:hundreds')
  const shot = cut(f, [[s4, 'door'], [time, 'couch']])
  if (shot === 'door') {
    const dc = withCam(DOOR_CAM, { x: 1.6, z: 3.8 })
    // # the coins go the other way: ten thousand bitcoins fly from Laszlo's porch off toward California (screen right)
    const fly = span(f, btc - 4, btc + 36)
    return <g><Door svg={false} cam={dc} give={1} lMood={f >= ret ? 'smile' : 'grin'} />
      {f >= ret && Array.from({ length: 7 }, (_, k) => { const t = clamp01(fly * 1.4 - k * 0.07); if (t <= 0 || t >= 1) return null
        const a = pj(dc, [-0.7, -1.4, 7.4]); return <Coin key={k} x={lerp(a[0], SW + 80, t)} y={a[1] - Math.sin(t * Math.PI) * 260 + k * 8} r={34 - t * 10} /> })}</g>
  }
  // # on "today" the camera tilts up with the rising tower (motion follows the beat)
  const cam = f >= hundreds + 10 ? aim(COUCH_CAM, [0.75, -1.15, 7.4], 2100) : camAt3(f, [[time, COUCH_CAM], [today, withCam(COUCH_CAM, { y: -2.2, pitch: -0.18, z: 3.2 })]], 70)
  return <Couch f={f} cam={cam} tag={on(f, fortyone, 10) * (1 - span(f, today, today + 10))} tower={easeInOut(span(f, today + 4, hundreds + 40))} mood={f >= hundreds ? 'wow' : 'smile'} />
}

// ============================================================ P4 — so how did he have them? He made them (s6–s7)
const PzMade: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), man = c('s6:man'), btc6 = c('s6:bitcoins'), spare = c('s6:spare'), s7 = c('s7'), made = c('s7:made'), computer = c('s7:computer')
  // # the question: the den at night, a heap of coins on the desk; he looks at it, puzzled. Then the camera
  // # glides down to the beige PC tower under the desk, which lights up and coins hop out of it
  const base = DESK_CAM
  const cam = f >= made ? aim(base, [2.95, -0.55, 7.55], 2300) : f >= spare ? aim(base, [2.4, -1.05, 7.0], 1800) : base
  const hop = span(f, computer, computer + 60)
  return <Desk id="p4" cam={cam} mood={f >= made ? 'smile' : f >= spare ? 'worried' : f >= man ? 'wow' : 'focus'} tap={f >= man && f < made ? -10 : 0}
    extra={(cc) => <g>
      {f >= btc6 && (() => { const q = pj(cc, [2.58, -1.0, 7.35]); return <LightPool id="p4-glint" x={q[0]} y={q[1]} rx={140} ry={140} color="#FFD266" o={0.7 * on(f, btc6, 8)} /> })()}
      <CoinStack c={cc} x={2.55} z={7.25} y0={-0.79} n={10} /><CoinStack c={cc} x={2.65} z={7.4} y0={-0.79} n={7} /><CoinStack c={cc} x={2.5} z={7.45} y0={-0.79} n={5} />
      {/* # the tower's LED flashes on "computer" and coins pop out of the drive slot onto the floor */}
      {f >= computer && (() => { const q = pj(cc, [2.74, -0.8, 7.45]); return <LightPool id="p4-led" x={q[0]} y={q[1]} rx={120} ry={120} color="#7DFFB8" o={0.8} /> })()}
      {[0, 1, 2].map((k) => { const t = clamp01((hop - k * 0.25) / 0.6); if (t <= 0) return null
        const p = pj(cc, [2.7 - t * 0.6, -0.88 + Math.sin(t * Math.PI) * -0.5 + t * 0.85, 7.6 - k * 0.1]); return <Coin key={k} x={p[0]} y={p[1]} r={(cc.f / p[2]) * 0.06} /> })}
    </g>} />
}

// ============================================================ P5 — no bank, a race, a block (s8–s10)
const Street: React.FC<{ f: number; cam: Cam; shut: number; closed?: boolean; dark?: number }> = ({ cam, shut, closed, dark = 0 }) => {
  const c = cam
  const bld = (x0: number, x1: number, h: number, t: Tones) => <Box c={c} b={[x0, -h, 9, x1, 0, 12]} t={t} />
  return (
    <g>
      <defs><linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6AB8EE" /><stop offset="100%" stopColor="#FFE8C0" /></linearGradient></defs>
      <rect width={SW} height={SH} fill="url(#st-sky)" />
      <rect x={0} y={pj(c, [0, 0, 6])[1]} width={SW} height={SH} fill="#B8B0A4" />
      <Poly c={c} v={[[-8, 0, 3.6], [8, 0, 3.6], [8, 0, 8.2], [-8, 0, 8.2]]} fill="#5A5A66" />
      {[-6, -3, 0, 3, 6].map((x) => <Poly key={x} c={c} v={[[x - 0.6, -0.002, 5.8], [x + 0.6, -0.002, 5.8], [x + 0.6, -0.002, 6.0], [x - 0.6, -0.002, 6.0]]} fill="#F2E6C8" stroke={false} />)}
      <Box c={c} b={[-8, -0.12, 8.2, 8, 0, 9]} t={{ top: '#D8D0C4', front: '#B8B0A4', side: '#A09888' }} />
      {bld(-7, -3.3, 3.6, { top: '#E8D8C0', front: '#D4C0A0', side: '#B8A484' })}
      {bld(-3.2, 0.8, 4.2, { top: '#E8E2D4', front: '#D8D0BE', side: '#BCB4A0' })}
      {bld(0.9, 4.4, 3.4, { top: '#F0C8B0', front: '#E0A888', side: '#C48C6E' })}
      {bld(4.5, 8, 3.9, { top: '#C8D8E8', front: '#A8BCD0', side: '#8CA0B4' })}
      {/* # the bank: columns, a sign, the steel shutter rolling down */}
      {[-2.7, -1.9, -1.1, -0.3].map((x) => <Box key={x} c={c} b={[x, -3.2, 8.85, x + 0.25, -0.12, 9]} t={{ top: '#FFFFFF', front: '#F2EEE6', side: '#D8D2C6' }} />)}
      <Box c={c} b={[-3.2, -3.9, 8.8, 0.8, -3.2, 9]} t={{ top: '#FFFFFF', front: '#F2EEE6', side: '#D8D2C6' }} />
      <OnPlane c={c} tl={[-2.4, -3.75, 8.79]} tr={[0.0, -3.75, 8.79]} bl={[-2.4, -3.35, 8.79]} w={300} h={50}><text x={150} y={42} fontSize={46} fontWeight={900} fontFamily="Bebas Neue, Arial Black" textAnchor="middle" fill="#5A5A66">BANK</text></OnPlane>
      <Poly c={c} v={[[-2.45, -2.9, 8.95], [0.0, -2.9, 8.95], [0.0, -2.9 + 2.78 * shut, 8.95], [-2.45, -2.9 + 2.78 * shut, 8.95]]} fill="#8A96A0" />
      {Array.from({ length: Math.floor(shut * 12) }, (_, k) => <Line key={k} c={c} a={[-2.45, -2.85 + k * 0.23, 8.94]} b={[0.0, -2.85 + k * 0.23, 8.94]} w={3} col="#6A7680" />)}
      {/* # the print shop next door: CLOSED sign in the window */}
      <Poly c={c} v={[[1.3, -2.2, 8.99], [3.9, -2.2, 8.99], [3.9, -0.6, 8.99], [1.3, -0.6, 8.99]]} fill={dark > 0.5 ? '#1A2228' : '#FFE6A8'} />
      <OnPlane c={c} tl={[1.6, -3.1, 8.99]} tr={[3.6, -3.1, 8.99]} bl={[1.6, -2.6, 8.99]} w={300} h={70}><rect width={300} height={70} rx={10} fill="#2A6A5A" stroke={INK} strokeWidth={4} /><text x={150} y={50} fontSize={40} fontWeight={900} fontFamily="Bebas Neue, Arial Black" textAnchor="middle" fill="#FFF2C8">MONEY PRINTING</text></OnPlane>
      {closed && <OnPlane c={c} tl={[2.0, -1.7, 8.98]} tr={[3.2, -1.7, 8.98]} bl={[2.0, -1.2, 8.98]} w={200} h={80}><rect width={200} height={80} rx={8} fill="#E8503A" stroke={INK} strokeWidth={4} /><text x={100} y={56} fontSize={44} fontWeight={900} fontFamily="Bebas Neue, Arial Black" textAnchor="middle" fill="#FFFFFF">CLOSED</text></OnPlane>}
      {/* # palms + a street lamp for the Florida street */}
      {[[-7.5, 8.6], [5.0, 8.6]].map(([px, pz], k) => <At key={k} c={c} p={[px, 0, pz]}><path d="M0 0 Q-10 -240 18 -420" stroke="#6A4A2E" strokeWidth={18} fill="none" {...{ strokeLinecap: 'round' }} />
        {[-50, -10, 30, 70, 110].map((a) => <path key={a} d={`M18 -420 q${Math.cos((a * Math.PI) / 180) * 90} ${-30 + Math.abs(a - 30) * 0.8} ${Math.cos((a * Math.PI) / 180) * 170} 50`} stroke="#3A8A4A" strokeWidth={16} fill="none" strokeLinecap="round" />)}</At>)}
      <Soft id="st-fg" blur={14}><rect x={-20} y={1500} width={240} height={460} fill="#E8503A" stroke={INK} strokeWidth={8} /><circle cx={110} cy={1500} r={110} fill="#E8503A" stroke={INK} strokeWidth={8} /></Soft>
      <Grade id="st-grade" tint="#FFE0A0" tintO={0.06} vig={0.4} />
    </g>
  )
}
// # the race: little PCs on a track toward the "permanent record" shelf of past blocks with one empty slot
const RaceTrack: React.FC<{ f: number; cam: Cam; go: number; crateIn: number; slips: number; mode: 'start' | 'gather' | 'race'; prize?: number; hop?: number; flag?: number; clock?: number; cities?: number; lift?: number; shelfGlow?: number }> = ({ f, cam, go, crateIn, slips, mode, prize = 0, hop = 0, flag = 0, clock = -1, cities = 1, lift = 0, shelfGlow = 0 }) => {
  const c = cam
  return (
    <g>
      <defs><linearGradient id="rc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A3A7A" /><stop offset="100%" stopColor="#9A6AB8" /></linearGradient></defs>
      <rect width={SW} height={SH} fill="url(#rc-sky)" />
      {/* # a world-map floor: ocean, continents, glowing cities */}
      <rect x={0} y={pj(c, [0, 0, 30])[1]} width={SW} height={SH} fill="#2E6AA0" />
      {Array.from({ length: 12 }, (_, k) => 3 + k * 2).filter((z) => z > c.z + 1).map((z) => <Line key={`g${z}`} c={c} a={[-9, -0.001, z]} b={[9, -0.001, z]} w={2} col="#4A8AC0" />)}
      {Array.from({ length: 10 }, (_, k) => -9 + k * 2).map((x) => <Line key={`v${x}`} c={c} a={[x, -0.001, Math.max(3, c.z + 1)]} b={[x, -0.001, 26]} w={2} col="#4A8AC0" />)}
      {Array.from({ length: 22 }, (_, k) => [((k * 37) % 17) - 8.5, 4 + ((k * 53) % 20)]).filter(([, z]) => z > c.z + 1).map(([x, z], k) => { const q = pj(c, [x, -0.002, z]); const w = (c.f / q[2]) * 0.3
        return <path key={`w${k}`} d={`M${q[0] - w} ${q[1]} q${w / 2} ${-w / 3} ${w} 0 q${w / 2} ${w / 3} ${w} 0`} stroke="#9AD0F0" strokeWidth={3} fill="none" /> })}
      {[[[-6, 12], [-2, 11], [-1, 16], [-5, 18]], [[0.5, 10], [3, 9.5], [4, 13], [1.5, 15]], [[5, 15], [8, 14], [9, 18], [6, 19]], [[-8, 5.5], [-4, 5], [-4.5, 8], [-7.5, 8.5]], [[2.5, 4.8], [6, 4.5], [6.5, 7], [3, 7.5]]].filter((pts) => pts.every(([, z]) => z > c.z + 1)).map((pts, k) =>
        <Poly key={k} c={c} v={pts.map(([x, z]) => [x, -0.001, z] as V)} fill="#7AB86A" />)}
      {/* # the permanent record: a long shelf of past blocks (crates) with one empty slot at the end */}
      <Box c={c} b={[-4.5, -1.8, 19.5, 4.5, -1.65, 20.5]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />
      {[-4.2, -4.2 + 9].map((x, k) => <Box key={k} c={c} b={[x, -1.65, 19.6, x + 0.2, 0, 19.8]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />)}
      {Array.from({ length: 6 }, (_, k) => <Crate key={k} c={c} x={-3.6 + k * 1.15} y={-1.8} z={20} w={0.9} slips={false} tag={['#3FAE80', '#3A78C0', '#E8B84A', '#9A6AB8', '#E07A4A', '#5AC0D0'][k]} />)}
      {(() => { const q = pj(c, [3.3, -2.3, 19.5]); const r = (c.f / q[2]) * 0.5; return <rect x={q[0] - r} y={q[1] - r * 0.7} width={r * 2} height={r * 1.4} rx={10} fill="none" stroke="#FFE07A" strokeWidth={6} strokeDasharray="16 10" /> })()}
      {/* # "gather": payment slips fly in from the cities into the open crate in the middle */}
      {mode === 'gather' && <g>
        <Crate c={c} x={0} y={0} z={10} w={1.1} slips={crateIn > 0.5} />
        {[[-6, 6], [-4, 14], [2, 12], [7, 16], [5, 6], [-2, 17]].map(([sx, sz], k) => { const t = clamp01(slips * 1.4 - k * 0.12); if (t <= 0 || t >= 1) return null
          const p = pj(c, [lerp(sx, 0, t), lerp(0, -1.4, Math.sin(t * Math.PI) * 0.9) - 0.4 * t, lerp(sz, 10, t)]); return <Slip key={k} x={p[0]} y={p[1]} r={k * 20 - 40} s={(c.f / p[2]) * 0.012} /> })}
        {[[-6, 6], [-4, 14], [2, 12], [7, 16], [5, 6], [-2, 17]].map(([sx, sz], k) => { const q = pj(c, [sx, -0.01, sz]); return <g key={`c${k}`}>{[[-0.25, 0.1, 0.5], [0.05, -0.15, 0.8], [0.3, 0.12, 0.4]].map(([dx, dz, h], j) => <Box key={j} c={c} b={[sx + dx - 0.12, -h, sz + dz - 0.12, sx + dx + 0.12, 0, sz + dz + 0.12]} t={{ top: '#F4E6D0', front: '#E0C8A8', side: '#C4AA88' }} />)}<circle cx={q[0]} cy={q[1]} r={(c.f / q[2]) * 0.12} fill={cities > 0.5 ? '#FFE07A' : '#8A8A70'} {...S} />{cities > 0 && <LightPool id={`rc-city${k}`} x={q[0]} y={q[1]} rx={60} ry={34} color="#FFE07A" o={0.6 * cities} />}</g> })}
        {clock >= 0 && <g transform="translate(860 380)"><circle r={90} fill="#FFF6E6" {...S} /><circle r={6} fill={INK} />
          <path d={`M0 0 L${Math.sin(clock * Math.PI * 2) * 70} ${-Math.cos(clock * Math.PI * 2) * 70}`} stroke="#E8503A" strokeWidth={8} strokeLinecap="round" />
          <path d={`M0 -90 A90 90 0 ${clock > 0.5 ? 1 : 0} 1 ${Math.sin(clock * Math.PI * 2) * 90} ${-Math.cos(clock * Math.PI * 2) * 90}`} stroke="#3FC07A" strokeWidth={10} fill="none" /></g>}
      </g>}
      {/* # "start"/"race": PCs line up and dash toward the shelf */}
      {mode !== 'gather' && [-3.2, -1.6, 0, 1.6, 3.2].map((x, k) => {
        const speed = [0.82, 0.9, 1.0, 0.86, 0.94][k]
        const z = lerp(6, 16.5, clamp01(go * speed))
        return <g key={k}><MiniPC c={c} x={x} z={z} s={1.1} y={-hop * 0.25} screen={k === 2 ? '#3FC07A' : '#1E6A50'} />
          {go > 0.02 && (() => { const q = pj(c, [x, -0.3, z - 0.35]); const r = (c.f / q[2]) * 0.06; return <g>{[0, 1, 2].map((j) => <path key={j} d={`M${q[0] - r * 4} ${q[1] - r * (j * 2 - 2)} l${-r * 5} 0`} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.7} />)}</g> })()}
        </g>
      })}
      {mode !== 'gather' && <Line c={c} a={[-4.5, -0.003, 6.4]} b={[4.5, -0.003, 6.4]} w={10} col="#FFFFFF" />}
      {/* # the prize: a big new coin floating over the empty slot; a chequered flag on "wins" */}
      {prize > 0 && (() => { const q = pj(c, [3.3, -3.4, 19.5]); return <g><LightPool id="rc-prize" x={q[0]} y={q[1]} rx={160} ry={160} color="#FFD266" o={0.6 * prize} /><Coin x={q[0]} y={q[1]} r={(c.f / q[2]) * 0.5 * prize} /></g> })()}
      {flag > 0 && (() => { const a = pj(c, [4.6, -0.003, 16.8]), b = pj(c, [4.6, -2.4, 16.8]); const w = 90 * flag
        return <g><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={b[0] + (k % 2) * (w / 2)} y={b[1] + Math.floor(k / 2) * 26} width={w / 2} height={26} fill={(k + Math.floor(k / 2)) % 2 ? '#FFFFFF' : INK} />)}</g> })()}
      {mode === 'race' && <Crate c={c} x={0.2} y={-1.25 - lift * 0.3} z={lerp(6.6, 16.6, clamp01(go))} w={0.6} />}
      {shelfGlow > 0 && (() => { const q = pj(c, [0, -2.4, 19.6]); return <LightPool id="rc-shelf" x={q[0]} y={q[1]} rx={520} ry={160} color="#FFE07A" o={0.55 * shelfGlow} /> })()}
      <Grade id="rc-grade" tint="#9A6AB8" tintO={0.08} vig={0.45} />
    </g>
  )
}
const RACE_CAM: Cam = { x: 0, y: -2.6, z: 1.0, yaw: 0, pitch: 0.22, f: 950, cx: 540, cy: 760 }
const PzRace: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), bank = c('s8:bank'), company = c('s8:company'), printing = c('s8:printing'), newc = c('s8:new'), coinsW = c('s8:coins'), computerW = c('s8:computer'), wins = c('s8:wins'), race = c('s8:race')
  const s9 = c('s9'), minutes = c('s9:minutes'), network = c('s9:network'), payments = c('s9:payments'), block = c('s9:block')
  const s10 = c('s10'), raceB = c('s10:race'), blockR = c('s10:block'), permanent = c('s10:permanent'), record = c('s10:record')
  const shot = cut(f, [[s8, 'street'], [newc, 'start'], [s9, 'gather'], [s10, 'race']])
  if (shot === 'street') return <Street f={f} cam={{ x: -0.4, y: -1.6, z: 1.2, yaw: 0.05, pitch: -0.06, f: 900, cx: 540, cy: 900 }} shut={easeInOut(span(f, bank, bank + 40))} closed={f >= company} dark={on(f, printing, 10)} />
  if (shot === 'start') return <RaceTrack f={f} cam={RACE_CAM} go={span(f, race, race + 40) * 0.15} crateIn={0} slips={0} mode="start" prize={on(f, coinsW, 12)} hop={f >= computerW && f < computerW + 10 ? 1 : 0} flag={on(f, wins, 10)} />
  if (shot === 'gather') return <RaceTrack f={f} cam={withCam(RACE_CAM, { y: -3.4, z: 2.0, pitch: 0.3 })} go={0} crateIn={f >= block ? 1 : 0} slips={span(f, payments, block + 6)} mode="gather" clock={f >= minutes ? span(f, minutes, block) : -1} cities={on(f, network, 10)} />
  // # the race to the shelf; the camera follows the pack (motion is the story beat)
  const cam = camAt3(f, [[s10, RACE_CAM], [raceB, withCam(RACE_CAM, { z: 7.5, y: -2.3 })]], 90)
  return <RaceTrack f={f} cam={cam} go={easeInOut(span(f, raceB, record + 20))} crateIn={1} slips={1} mode="race" lift={on(f, blockR, 10)} shelfGlow={on(f, permanent, 12)} />
}

// ============================================================ P6 — inside the PC: the guessing machine (s11–s15)
const MeterBox: React.FC<{ f: number; spin: number }> = ({ spin }) => {
  // # close-up: the electricity meter on the wall of Laszlo's den, its disc whirring and the digits climbing
  const digits = String(48213 + Math.round(spin * 3870)).padStart(6, '0')
  return (
    <g>
      <rect width={SW} height={SH} fill="#B0785E" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={0} y={k * 230} width={SW} height={6} fill="#9A6650" />)}
      <Soft id="mb-bg" blur={10}><rect x={700} y={200} width={300} height={500} fill="#E8D8C0" stroke={INK} strokeWidth={6} /></Soft>
      <g transform="translate(540 900)">
        <rect x={-260} y={-380} width={520} height={760} rx={40} fill="#C8CCD0" {...S} />
        <circle cx={0} cy={-40} r={210} fill="#EEF2F4" {...S} />
        <circle cx={0} cy={-40} r={210} fill="#BFE8FF" opacity={0.25} />
        <rect x={-150} y={-190} width={300} height={80} rx={10} fill="#1A2228" {...S} />
        <text x={0} y={-130} fontSize={64} fontWeight={700} fontFamily="Courier New, monospace" textAnchor="middle" fill="#F2EAD4">{digits}</text>
        <rect x={-170} y={30} width={340} height={22} rx={4} fill="#3A3A44" />
        {/* # the spinning disc seen edge-on: a dark mark slides along it as it turns */}
        <rect x={-170 + ((spin * 40) % 1) * 300} y={26} width={40} height={30} rx={4} fill="#E8503A" />
        <rect x={-120} y={240} width={240} height={60} rx={10} fill="#8A9098" {...S} />
        <path d="M-60 380 L-60 520 M0 380 L0 520 M60 380 L60 520" stroke={INK} strokeWidth={22} />
      </g>
      <Grade id="mb-grade" tint="#FF9E5A" tintO={0.1} vig={0.5} />
    </g>
  )
}
const CheckRow: React.FC<{ f: number; ticks: number; coins: number; glow?: number }> = ({ ticks, coins, glow = 0 }) => {
  // # the rest of the network: a semicircle of PCs around the winning block, each stamping a green tick
  const c: Cam = { x: 0, y: -2.2, z: 0.6, yaw: 0, pitch: 0.2, f: 950, cx: 540, cy: 760 }
  return (
    <g>
      <defs><linearGradient id="ck-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A2228" /><stop offset="100%" stopColor="#12403A" /></linearGradient></defs>
      <rect width={SW} height={SH} fill="url(#ck-bg)" />
      <rect x={0} y={pj(c, [0, 0, 30])[1]} width={SW} height={SH} fill="#1E6A4A" />
      {Array.from({ length: 15 }, (_, k) => <Line key={k} c={c} a={[-7 + k, -0.002, 2]} b={[-7 + k, -0.002, 30]} w={2.5} col="#3FD08A" />)}
      {Array.from({ length: 9 }, (_, k) => { const a = Math.PI * (0.1 + (k / 8) * 0.8); const x = Math.cos(a) * 3.6, z = 9 + Math.sin(a) * 3.2
        return <MiniPC key={k} c={c} x={x} z={z} s={0.9} tick={clamp01(ticks * 9 - k)} /> })}
      <Crate c={c} x={0} y={0} z={7} w={1.0} />
      {(() => { const q = pj(c, [0, -1.1, 7]); return <g><LightPool id="ck-gold" x={q[0]} y={q[1]} rx={300 + glow * 200} ry={200 + glow * 160} color="#FFD266" o={0.5 + glow * 0.3} />
        <g transform={`translate(${q[0]} ${q[1] - 40}) rotate(-4)`}><rect x={-150} y={-40} width={300} height={80} rx={12} fill="#FFD45A" {...S} />
          <text x={0} y={14} fontSize={36} fontWeight={700} fontFamily="Courier New, monospace" textAnchor="middle" fill="#3A2408"><tspan fill="#B4280E">0000000</tspan>a3f9</text></g></g> })()}
      {/* # brand-new coins pour out on "brand-new bitcoins" */}
      {Array.from({ length: 8 }, (_, k) => { const t = clamp01(coins * 1.6 - k * 0.08); if (t <= 0) return null
        const p = pj(c, [lerp(0, (k - 3.5) * 0.35, t), -1.6 + t * 1.55 - Math.sin(t * Math.PI) * 0.8, 6.6 - t * 0.6]); return <Coin key={k} x={p[0]} y={p[1]} r={(c.f / p[2]) * 0.12} /> })}
      <Grade id="ck-grade" tint="#3AE0A0" tintO={0.08} vig={0.55} />
    </g>
  )
}
const PzGuess: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), took = c('s11:took'), added = c('s11:added'), scrambling = c('s11:scrambling'), formula = c('s11:formula'), sha = c('s11:sha256')
  const s12 = c('s12'), code = c('s12:code'), predict = c('s12:predict'), win = c('s12:win'), find = c('s12:find'), starts = c('s12:starts'), row = c('s12:row'), zeros = c('s12:zeros')
  const s13 = c('s13'), shortcut = c('s13:shortcut'), computer13 = c('s13:computer'), changed = c('s13:changed'), millions = c('s13:millions'), electricity = c('s13:electricity')
  const s14 = c('s14'), s15 = c('s15'), winning = c('s15:winning'), checks = c('s15:checks'), single = c('s15:single'), right = c('s15:right'), brandnew = c('s15:brandnew')
  const shot = cut(f, [[s11, 'machine'], [electricity - 4, 'meter'], [s14, 'machine2'], [checks, 'check']])
  // # the counter: still until "added a number", then ticks a step per frame; on "millions" it blurs fast
  const counter = (x: number) => String(4183920 + Math.max(0, Math.round(x))).padStart(7, '0').slice(-7)
  if (shot === 'meter') return <MeterBox f={f} spin={span(f, electricity - 4, electricity + 70)} />
  if (shot === 'check') return <CheckRow f={f} ticks={span(f, single, single + 36)} glow={on(f, right, 12)} coins={span(f, brandnew, brandnew + 40)} />
  const steps = f < added ? 0 : f < millions ? (f - added) * 1 : (millions - added) + (f - millions) * 9173
  // # camera: wide on the machine, then pushes in toward the slot when the codes come out (only on those beats)
  // # cuts on the words: wide → counter → gears → nameplate → wide (codes) → target → shortcut → counter blur
  const sub = cut(f, [[s11, 'wide'], [added, 'counter'], [scrambling, 'gears'], [sha, 'plate'], [s12, 'codes'], [win, 'target'], [s13, 'shortcut'], [millions, 'blur'], [s14, 'after']])
  const close = sub === 'counter' || sub === 'gears' || sub === 'plate' || sub === 'blur'
  const cam = sub === 'counter' || sub === 'blur' ? aim(INSIDE_CAM, [0, -1.78, 6.49], 2500)
    : sub === 'gears' ? aim(INSIDE_CAM, [0.05, -1.05, 6.49], 2300)
    : sub === 'plate' ? aim(INSIDE_CAM, [0, -2.15, 6.49], 2600)
    : sub === 'wide' ? camAt3(f, [[s11, withCam(INSIDE_CAM, { z: -1.6, y: -2.2 })], [took, INSIDE_CAM]], 40)
    : sub === 'codes' ? camAt3(f, [[s12, INSIDE_CAM], [code, withCam(INSIDE_CAM, { z: 0.6, y: -1.3 })]], 40)
    : sub === 'shortcut' ? withCam(INSIDE_CAM, { x: -0.8, z: 0.2, yaw: 0.08 })
    : withCam(INSIDE_CAM, { z: -0.8 })
  const nCards = f < code ? 0 : f < predict ? 1 : f < changed ? 3 : 5
  // # the target: a sign drops in above the machine on "win" - a code that starts with a row of zeros; the zeros light on "zeros"
  const tgt = sub === 'target' ? on(f, win, 14) : 0
  const lit = f >= starts ? Math.min(7, Math.round(7 * span(f, starts, zeros))) : 0
  const magn = sub === 'target' && f >= find && f < starts + 20 ? on(f, find, 10) : 0
  return <g><Inside svg={false} cam={cam} crate={easeInOut(span(f, took, took + 24))} digits={counter(steps)} cards={close ? 0 : nCards}
    gold={f >= winning ? easeInOut(span(f, winning, winning + 20)) : 0} slot={f >= scrambling ? 1 : 0} turn={span(f, formula, formula + 50) * 180 + (f >= changed ? span(f, changed, s14) * 900 : 0)} plate={on(f, sha, 10)} lit={lit} />
    {tgt > 0 && <g transform={`translate(540 ${lerp(-160, 300, tgt)})`}>
      <path d="M-120 -300 L-120 -60 M120 -300 L120 -60" stroke="#9AA0A8" strokeWidth={6} />
      <rect x={-300} y={-70} width={600} height={120} rx={16} fill="#0E1418" stroke="#3FC07A" strokeWidth={8} />
      <text x={0} y={14} fontSize={58} fontWeight={700} fontFamily="Courier New, monospace" textAnchor="middle" fill="#5A6A66">
        <tspan fill="#7DFFB8">{'0'.repeat(lit)}</tspan><tspan fill="#5A6A66">{'0'.repeat(7 - lit)}</tspan>????</text>
      {f >= row && <rect x={-250} y={-46} width={lit * 46} height={70} rx={10} fill="none" stroke="#7DFFB8" strokeWidth={5} />}</g>}
    {sub === 'shortcut' && <g transform={`translate(240 ${560}) scale(${on(f, shortcut, 10)}) rotate(-8)`}>
      <path d="M-10 0 L-10 260" stroke="#6A4A2E" strokeWidth={14} />
      <path d="M-120 -60 L110 -60 L150 0 L110 60 L-120 60 Z" fill="#FFE07A" stroke={INK} strokeWidth={6} />
      <text x={0} y={16} fontSize={44} fontWeight={900} fontFamily="Bebas Neue, Arial Black" textAnchor="middle" fill={INK}>SHORTCUT</text>
      <path d="M-130 -80 L160 80 M-130 80 L160 -80" stroke="#E8503A" strokeWidth={16} strokeLinecap="round" /></g>}
    {f >= computer13 && f < computer13 + 10 && <LightPool id="g6-flash" x={540} y={760} rx={260} ry={90} color="#7DFFB8" o={0.7} />}
    {magn > 0 && <g transform={`translate(760 ${1040}) scale(${magn}) rotate(-20)`}><circle r={70} fill="#BFE8FF" opacity={0.35} stroke={INK} strokeWidth={8} /><path d="M50 50 L120 120" stroke={INK} strokeWidth={22} strokeLinecap="round" /></g>}</g>
}

// ============================================================ P7 — the chain (s16–s18)
const ChainShelf: React.FC<{ f: number; cam: Cam; swap: number; red: number; snap: number; versus: number; lock: number; slipIn?: number; crowd?: number; chips?: number; chipGlow?: number; arrows?: number; links?: number }> = ({ cam, swap, red, snap, versus, lock, slipIn = 0, crowd = 12, chips = 1, chipGlow = 0, arrows = 0, links = 1 }) => {
  const c = cam
  const tags = ['#3FAE80', '#3A78C0', '#E8B84A', '#9A6AB8', '#E07A4A']
  return (
    <g>
      <rect width={SW} height={SH} fill="#3A2A3A" />
      <Poly c={c} v={[[-8, 0, 3], [8, 0, 3], [8, 0, 14], [-8, 0, 14]]} fill="#4A3A4A" />
      <Poly c={c} v={[[-8, -5, 14], [8, -5, 14], [8, 0, 14], [-8, 0, 14]]} fill="#5A4A5A" />
      {/* # checker floor tiles */}
      {Array.from({ length: 8 }, (_, k) => 5 + k * 1.2).map((z) => <Line key={`fz${z}`} c={c} a={[-8, -0.002, z]} b={[8, -0.002, z]} w={3} col="#3A2A3A" />)}
      {Array.from({ length: 11 }, (_, k) => -8 + k * 1.6).map((x) => <Line key={`fx${x}`} c={c} a={[x, -0.002, 5]} b={[x, -0.002, 14]} w={3} col="#3A2A3A" />)}
      {/* # wall of safe-deposit lockers behind the shelf, with hanging lamps */}
      {Array.from({ length: 30 }, (_, k) => { const x = -7.4 + (k % 10) * 1.5, y = -4.6 + Math.floor(k / 10) * 1.0
        return <g key={`lk${k}`}><Poly c={c} v={[[x, y, 13.98], [x + 1.35, y, 13.98], [x + 1.35, y + 0.85, 13.98], [x, y + 0.85, 13.98]]} fill="#6A5A6A" />
          {(() => { const q = pj(c, [x + 1.1, y + 0.42, 13.97]); return <circle cx={q[0]} cy={q[1]} r={5} fill="#C8B070" stroke={INK} strokeWidth={2} /> })()}</g> })}
      {[-3, 3].map((lx) => <g key={lx}><Line c={c} a={[lx, -5, 10]} b={[lx, -3.3, 10]} w={4} />
        <Cyl c={c} x={lx} z={10} r={0.35} y0={-3.4} y1={-3.1} t={{ top: '#2A2A34', front: '#3A3A44', side: '#2A2A34' }} />
        {(() => { const q = pj(c, [lx, -3.0, 10]); return <LightPool id={`ch-l${lx}`} x={q[0]} y={q[1] + 80} rx={260} ry={260} color="#FFD58A" o={0.45} /> })()}</g>)}
      {/* # vault-like back wall with rivets: this is the record nobody can edit */}
      {Array.from({ length: 8 }, (_, k) => <Line key={k} c={c} a={[-8 + k * 2.2, -5, 13.99]} b={[-8 + k * 2.2, 0, 13.99]} w={4} col="#3A2A3A" />)}
      <Box c={c} b={[-5, -1.1, 8.4, 5, -0.95, 9.6]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />
      {[-4.8, 4.6].map((x) => <Box key={x} c={c} b={[x, -0.95, 8.6, x + 0.2, 0, 8.8]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />)}
      {tags.map((t, k) => {
        const x = -3.6 + k * 1.8
        const isRed = k >= 1 && red > 0 && (k === 1 || snap * 5 > k - 1)
        return <g key={k}>
          <Crate c={c} x={x} y={-1.1} z={9} w={1.0} tag={t} red={isRed} />
          {/* # each crate carries the code (colour) of the block before it: a small chip on its left side */}
          {k > 0 && (() => { const q = pj(c, [x - 0.42, -1.55, 8.49]); const s = c.f / q[2] / 100
            return <g transform={`translate(${q[0]} ${q[1]}) scale(${s * (chips + chipGlow * 0.3)})`} opacity={chips}><rect x={-10} y={-8} width={20} height={16} rx={4} fill={isRed ? '#E8503A' : tags[k - 1]} {...S} />
              {arrows > 0 && <path d={`M-14 0 L${-60 * arrows} 0`} stroke="#FFE07A" strokeWidth={4} strokeLinecap="round" markerEnd="" />}</g> })()}
          {/* # chain link to the next crate; it snaps (breaks) after the swap */}
          {k < 4 && (() => { const a = pj(c, [x + 0.5, -1.55, 8.9]), b = pj(c, [x + 1.3, -1.55, 8.9]); const broken = isRed || (red > 0 && k >= 1 && snap * 5 > k - 1)
            const mid = (a[0] + b[0]) / 2
            return broken ? <g><path d={`M${a[0]} ${a[1]} L${mid - 14} ${a[1] + 10}`} stroke="#9AA0A8" strokeWidth={10} strokeLinecap="round" /><path d={`M${b[0]} ${b[1]} L${mid + 14} ${b[1] + 16}`} stroke="#9AA0A8" strokeWidth={10} strokeLinecap="round" /></g>
              : <g opacity={links}>{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={lerp(a[0], b[0], (j + 0.5) / 4)} cy={lerp(a[1], b[1], (j + 0.5) / 4)} rx={14} ry={9} fill="none" stroke="#C8CED6" strokeWidth={6} />)}</g> })()}
        </g>
      })}
      {/* # the cheater's gloved hand reaches in and swaps a slip in an old block */}
      {swap > 0 && (() => { const q = pj(c, [-1.8, -2.1 + (1 - swap) * -1.2, 8.9]); return <g transform={`translate(${q[0]} ${q[1]})`}>
        <path d="M-40 -400 L-30 -60 L30 -60 L40 -400 Z" fill="#2A2A34" {...S} />
        <path d="M-36 -70 Q-46 -10 -20 10 L24 10 Q46 -10 36 -70 Z" fill="#3A3A44" {...S} />
        <Slip x={0} y={30 + slipIn * 60} r={-10 + slipIn * 14} s={1.1} /></g> })()}
      {/* # versus: the cheater's lone PC against a wall of the world's PCs */}
      {versus > 0 && <g opacity={versus}>
        <MiniPC c={c} x={-4.2} z={5.8} s={1.0} screen="#E8503A" />
        {Array.from({ length: crowd }, (_, k) => <MiniPC key={k} c={c} x={1.2 + (k % 4) * 1.0} z={6.2 + Math.floor(k / 4) * 1.1} s={0.8} screen="#3FC07A" />)}
      </g>}
      {/* # a padlock clamps the chain at the end */}
      {lock > 0 && (() => { const q = pj(c, [0, -1.9, 8.3]); const s = (0.6 + lock * 0.4) * (c.f / q[2]) / 100
        return <g transform={`translate(${q[0]} ${q[1]}) scale(${s})`} opacity={lock}>
          <path d="M-22 -20 L-22 -42 Q-22 -66 0 -66 Q22 -66 22 -42 L22 -20" stroke="#C8CED6" strokeWidth={10} fill="none" {...{ strokeLinecap: 'round' }} />
          <rect x={-36} y={-24} width={72} height={60} rx={10} fill="#F2B53A" {...S} /><circle cx={0} cy={4} r={8} fill={INK} /></g> })()}
      <Grade id="ch-grade" tint="#E8B84A" tintO={0.06} vig={0.55} />
    </g>
  )
}
const CHAIN_CAM: Cam = { x: 0, y: -1.9, z: 4.2, yaw: 0, pitch: 0.06, f: 1000, cx: 540, cy: 900 }
const PzChain: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), carries = c('s16:carries'), codeB = c('s16:code'), before = c('s16:before'), chain = c('s16:chain'), s17 = c('s17'), change = c('s17:change'), payment = c('s17:payment'), codeC = c('s17:code'), breaks = c('s17:breaks'), link = c('s17:link'), every = c('s17:every')
  const s18 = c('s18'), fake = c('s18:fake'), redo = c('s18:redo'), guessing = c('s18:guessing'), faster = c('s18:faster'), world = c('s18:world'), rewrite = c('s18:rewrite')
  const sub = cut(f, [[s16, 'wide'], [codeB, 'chips'], [chain, 'wide2'], [change, 'hand'], [breaks, 'snap'], [s18, 'versus'], [world, 'crowd'], [rewrite, 'lock']])
  const cam = sub === 'wide' ? withCam(CHAIN_CAM, { x: -2.5, yaw: 0.12 })
    : sub === 'chips' ? aim(CHAIN_CAM, [-2.2, -1.55, 8.5], 2300)
    : sub === 'hand' ? aim(CHAIN_CAM, [-1.8, -1.9, 8.8], 1800)
    : sub === 'versus' ? withCam(CHAIN_CAM, { z: 1.6, y: -2.6, pitch: 0.18 })
    : sub === 'crowd' ? aim(withCam(CHAIN_CAM, { z: 1.6, y: -2.6 }), [2.7, -0.7, 7.3], 1700)
    : sub === 'lock' ? aim(CHAIN_CAM, [0, -1.9, 8.3], 2400)
    : CHAIN_CAM
  const crowd = f >= world ? 12 : f >= faster ? 9 : f >= guessing ? 6 : 3
  return <ChainShelf f={f} cam={cam} swap={f >= change && f < breaks + 20 ? on(f, change, 14) * (1 - span(f, breaks + 6, breaks + 20)) : 0}
    chips={on(f, carries, 10)} chipGlow={f >= codeB ? 1 : 0} arrows={on(f, before, 12) * (1 - span(f, chain, chain + 14))} links={on(f, chain, 10)} slipIn={on(f, payment, 12)} red={f >= codeC ? 1 : 0} snap={f < link ? 0.05 : f < every ? 0.3 + 0.2 * span(f, link, every) : 0.5 + 0.5 * span(f, every, every + 20)} versus={on(f, fake, 14) * (1 - span(f, rewrite - 10, rewrite))} crowd={f >= redo ? crowd : 3} lock={on(f, rewrite, 14)} />
}

// ============================================================ P8 — the graphics card trick, 50 per win, dinner (s19–s21)
const OpenTower: React.FC<{ f: number; slotIn: number; fast: number; coins: number }> = ({ slotIn, fast, coins }) => {
  // # close-up beside the open beige tower: Laszlo's hand slides a green graphics card into the slot
  const c: Cam = { x: 0, y: -1.2, z: 0.4, yaw: 0.0, pitch: 0.05, f: 1000, cx: 540, cy: 860 }
  return (
    <g>
      <rect width={SW} height={SH} fill="#3A2420" />
      <LightPool id="ot-lamp" x={300} y={500} rx={700} ry={600} color="#FFB867" o={0.3} />
      <Poly c={c} v={[[-6, 0, 1.5], [6, 0, 1.5], [6, 0, 8], [-6, 0, 8]]} fill={K.woodT} />
      {/* # the tower on its side panel off: motherboard, slots, fans */}
      <Box c={c} b={[-1.2, -2.4, 4.2, 1.2, 0, 5.2]} t={{ top: K.beigeT, front: K.beige, side: K.beigeS }} />
      <Poly c={c} v={[[-1.05, -2.25, 4.19], [1.05, -2.25, 4.19], [1.05, -0.15, 4.19], [-1.05, -0.15, 4.19]]} fill="#1E5A40" />
      {[-0.9, -0.6].map((y) => <Poly key={y} c={c} v={[[-0.9, y, 4.18], [0.9, y, 4.18], [0.9, y + 0.08, 4.18], [-0.9, y + 0.08, 4.18]]} fill="#2A2A30" />)}
      {(() => { const q = pj(c, [0.45, -1.7, 4.18]); const R = (c.f / q[2]) * 0.32; return <g><circle cx={q[0]} cy={q[1]} r={R} fill="#3A3A44" {...S} />
        {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${q[0]} ${q[1]} l${Math.cos(k + fast * 30) * R * 0.85} ${Math.sin(k + fast * 30) * R * 0.85}`} stroke="#8A8A96" strokeWidth={12} strokeLinecap="round" />)}</g> })()}
      <Poly c={c} v={[[-0.9, -1.95, 4.18], [-0.2, -1.95, 4.18], [-0.2, -1.4, 4.18], [-0.9, -1.4, 4.18]]} fill="#C8CCD4" />
      {/* # the graphics card: green board, gold edge, a fan — slides from the hand into the slot */}
      {(() => { const y = lerp(-1.9, -0.9, slotIn); const x0 = -0.85, x1 = 0.85
        return <g>
          <Poly c={c} v={[[x0, y - 0.32, 4.1], [x1, y - 0.32, 4.1], [x1, y, 4.1], [x0, y, 4.1]]} fill="#2E8A4A" />
          <Poly c={c} v={[[x0 + 0.1, y - 0.03, 4.09], [x1 - 0.3, y - 0.03, 4.09], [x1 - 0.3, y, 4.09], [x0 + 0.1, y, 4.09]]} fill="#F2B53A" stroke={false} />
          {(() => { const q = pj(c, [0.3, y - 0.16, 4.08]); const R = (c.f / q[2]) * 0.12; return <circle cx={q[0]} cy={q[1]} r={R} fill="#1A1A20" {...S} /> })()}
          {slotIn < 1 && (() => { const q = pj(c, [0.95, y - 0.2, 4.0]); const s = (c.f / q[2]) / 100 * 2.2
            return <g transform={`translate(${q[0]} ${q[1]}) scale(${s})`}><path d="M0 -14 Q30 -20 46 -6 L120 -10 L120 22 L40 20 Q14 22 0 12 Z" fill={K.skin} {...S} /><path d="M120 -18 L240 -18 L240 30 L120 30 Z" fill={K.hood} {...S} /></g> })()}
        </g> })()}
      {/* # a counter of guesses glowing on the case, much faster once the card is in */}
      {(() => { const q = pj(c, [-0.55, -0.45, 4.18]); return <g><rect x={q[0] - 130} y={q[1] - 34} width={260} height={68} rx={10} fill="#0E1418" {...S} />
        <text x={q[0]} y={q[1] + 16} fontSize={44} fontWeight={700} fontFamily="Courier New, monospace" textAnchor="middle" fill="#7DFFB8">{String(Math.round(fast * 3800000)).padStart(7, '0')}</text></g> })()}
      {/* # coins pile up beside the tower: each win adds a stack */}
      {Array.from({ length: Math.round(coins * 8) }, (_, k) => <CoinStack key={k} c={c} x={1.6 + (k % 4) * 0.28} z={3.6 + Math.floor(k / 4) * 0.3} y0={0} n={8 + (k % 3) * 3} r={0.11} />)}
      <Grade id="ot-grade" tint="#FF9E5A" tintO={0.1} vig={0.55} />
    </g>
  )
}
const PzGpu: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), y2010 = c('s19:2010'), laszloG = c('s19:laszlo'), trick = c('s19:trick'), first = c('s19:first'), graphics = c('s19:graphics'), guesses = c('s19:guesses')
  const s20 = c('s20'), fifty = c('s20:fifty'), again = c('s20:again')
  const s21 = c('s21'), dinner = c('s21:dinner'), famous = c('s21:famous')
  const shot = cut(f, [[s19, 'den'], [graphics - 10, 'tower'], [fifty, 'coins'], [s21, 'door']])
  if (shot === 'den') return <Desk id="p8" cam={DESK_CAM} mood={f >= trick ? 'grin' : f >= laszloG ? 'smile' : 'focus'}
    extra={(cc) => <g>
      {/* # a 2010 wall calendar beside the window */}
      <g opacity={on(f, y2010, 10)}><Poly c={cc} v={[[2.6, -2.3, 9.39], [3.2, -2.3, 9.39], [3.2, -1.6, 9.39], [2.6, -1.6, 9.39]]} fill="#FFF6E6" />
        <Poly c={cc} v={[[2.6, -2.3, 9.38], [3.2, -2.3, 9.38], [3.2, -2.12, 9.38], [2.6, -2.12, 9.38]]} fill="#D9473A" />
        <OnPlane c={cc} tl={[2.65, -2.08, 9.37]} tr={[3.15, -2.08, 9.37]} bl={[2.65, -1.68, 9.37]} w={200} h={160}><text x={100} y={110} fontSize={84} fontWeight={900} fontFamily="Bebas Neue, Arial Black" textAnchor="middle" fill={INK}>2010</text></OnPlane></g>
      {/* # the graphics card lands on the desk on "trick", with a little sparkle on "first" */}
      {f >= trick && <g><Box c={cc} b={[2.5, -0.82 - (1 - on(f, trick, 10)) * 0.3, 7.0, 2.8, -0.79 - (1 - on(f, trick, 10)) * 0.3, 7.55]} t={{ top: '#2E8A4A', front: '#1E6A3A', side: '#165A30' }} />
        {(() => { const q = pj(cc, [2.65, -0.85, 7.28]); return <g><LightPool id="p8-gpu" x={q[0]} y={q[1]} rx={90} ry={60} color="#7DFFB8" o={0.6} />
          {f >= first && <path d={`M${q[0]} ${q[1] - 60} l8 22 l22 8 l-22 8 l-8 22 l-8 -22 l-22 -8 l22 -8 Z`} fill="#FFF6C0" {...S} transform={`scale(1)`} opacity={on(f, first, 8)} />}</g> })()}</g>}
    </g>} />
  if (shot === 'tower') return <OpenTower f={f} slotIn={easeInOut(span(f, graphics - 4, graphics + 22))} fast={f < guesses ? 0.05 + span(f, graphics, guesses) * 0.2 : 0.25 + span(f, guesses, again + 40) * 0.75}
    coins={f < fifty ? 0 : span(f, fifty, again + 30)} />
  if (shot === 'coins') {
    // # each win drops another 50-coin stack on the desk; the camera holds on the growing heap
    const nStacks = Math.min(9, 1 + Math.floor(span(f, fifty, again + 30) * 9))
    return <Desk id="p8c" cam={aim(DESK_CAM, [2.5, -1.0, 7.1], 1700)} mood={f >= again ? 'grin' : 'smile'}
      extra={(cc) => <g>{Array.from({ length: nStacks }, (_, k) => <CoinStack key={k} c={cc} x={2.45 + (k % 3) * 0.13} z={7.0 + Math.floor(k / 3) * 0.16} y0={-0.79} n={k === nStacks - 1 ? 14 * on(f, fifty + k * 9, 8) : 14} />)}</g>} />
  }
  // # dinner: the doorstep again — he trades the coins for two pizzas (camera holds; the hand-over is the action)
  return <Door svg={false} cam={withCam(DOOR_CAM, { x: 1.6, z: 3.8 })} give={easeInOut(span(f, dinner - 6, dinner + 26))} lMood={f >= famous ? 'grin' : 'smile'} />
}

// ============================================================ P9 — today: 3.125 per win, 21 million, warehouses (s22–s23)
const Halving: React.FC<{ f: number; n: number; close?: boolean }> = ({ n, close }) => {
  // # five coins on a table, each half the size of the one before (50 → 25 → 12.5 → 6.25 → 3.125), revealed one by one
  const c0: Cam = { x: 0, y: -2.3, z: 1.4, yaw: 0, pitch: 0.3, f: 880, cx: 540, cy: 900 }
  const c = close ? aim(c0, [1.0, -0.85, 5.4], 2000) : c0
  const vals = ['50', '25', '12.5', '6.25', '3.125']
  return (
    <g>
      <rect width={SW} height={SH} fill="#2A3A4A" />
      <Poly c={c} v={[[-8, 0, 3], [8, 0, 3], [8, 0, 12], [-8, 0, 12]]} fill="#3A2E28" />
      {Array.from({ length: 12 }, (_, k) => -8 + k * 1.4).map((x) => <Line key={x} c={c} a={[x, -0.002, 3]} b={[x, -0.002, 12]} w={3} col="#2A201C" />)}
      <Poly c={c} v={[[-8, -6, 12], [8, -6, 12], [8, 0, 12], [-8, 0, 12]]} fill="#5A4A3E" />
      {Array.from({ length: 14 }, (_, k) => <Poly key={k} c={c} v={[[-7 + (k % 7) * 2, -5 + Math.floor(k / 7) * 1.6, 11.99], [-5.4 + (k % 7) * 2, -5 + Math.floor(k / 7) * 1.6, 11.99], [-5.4 + (k % 7) * 2, -3.8 + Math.floor(k / 7) * 1.6, 11.99], [-7 + (k % 7) * 2, -3.8 + Math.floor(k / 7) * 1.6, 11.99]]} fill="#6A5A4C" />)}
      {[-2, 0.5, 3].map((cx) => <Box key={cx} c={c} b={[cx, -1.6, 11.6, cx + 1.4, -0.0, 12]} t={{ top: '#9A6238', front: '#7A4A2C', side: '#5A3420' }} />)}
      <Line c={c} a={[0, -6, 5.4]} b={[0, -3.0, 5.4]} w={4} />
      <Cyl c={c} x={0} z={5.4} r={0.55} y0={-3.1} y1={-2.7} t={{ top: '#2E6A50', front: '#3E7A58', side: '#2E6A50' }} />
      <LightPool id="hv-spot" x={540} y={1000} rx={700} ry={500} color="#FFE6A0" o={0.4} />
      <Box c={c} b={[-3, -0.8, 4, 3, -0.7, 7]} t={{ top: '#2E6A50', front: '#1E5A40', side: '#164A34' }} />
      {[[-2.9, 4.1], [2.8, 4.1], [-2.9, 6.8], [2.8, 6.8]].map(([lx, lz], k) => <Box key={k} c={c} b={[lx, -0.7, lz, lx + 0.12, 0, lz + 0.12]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />)}
      {vals.map((v, k) => { if (n <= k) return null
        const r = 0.5 * Math.pow(0.72, k); const x = [-1.9, -0.75, 0.25, 1.05, 1.7][k]
        const q = pj(c, [x, -0.8 - r, 5.4]); const R = (c.f / q[2]) * r
        return <g key={k}><Cyl c={c} x={x} z={5.4} r={r} y0={-0.8 - 0.06} y1={-0.8} n={22} t={{ top: '#FFD266', front: '#F2A93A', side: '#C8861E' }} />
          <Coin x={q[0]} y={q[1]} r={R} />
          <text x={q[0]} y={q[1] + R + 54} fontSize={Math.max(30, R * 0.5)} fontWeight={900} fontFamily="Arial Black, Inter" textAnchor="middle" fill="#FFF2C8" stroke={INK} strokeWidth={2}>{v}</text></g> })}
      <Grade id="hv-grade" tint="#FFE0A0" tintO={0.06} vig={0.6} />
    </g>
  )
}
const Warehouse: React.FC<{ f: number; cam: Cam; lights?: number }> = ({ f, cam, lights = 1 }) => {
  const c = cam
  return (
    <g>
      <rect width={SW} height={SH} fill="#1A2230" />
      <Poly c={c} v={[[-6, 0, 1.5], [6, 0, 1.5], [6, 0, 40], [-6, 0, 40]]} fill="#3A4454" />
      {Array.from({ length: 20 }, (_, k) => 2 + k * 2).filter((z) => z > c.z + 0.6).map((z) => <Line key={`fl${z}`} c={c} a={[-1.5, -0.002, z]} b={[1.5, -0.002, z]} w={3} col="#E8C040" />)}
      <Line c={c} a={[-1.5, -0.002, Math.max(1.5, c.z + 0.6)]} b={[-1.5, -0.002, 40]} w={5} col="#E8C040" /><Line c={c} a={[1.5, -0.002, Math.max(1.5, c.z + 0.6)]} b={[1.5, -0.002, 40]} w={5} col="#E8C040" />
      <Poly c={c} v={[[-6, -6, 1.5], [6, -6, 1.5], [6, -6, 40], [-6, -6, 40]]} fill="#222A38" />
      {Array.from({ length: 10 }, (_, k) => <Line key={k} c={c} a={[-6, -5.98, 3 + k * 4]} b={[6, -5.98, 3 + k * 4]} w={6} col="#3A4454" />)}
      {/* # ceiling strip lights */}
      {Array.from({ length: 9 }, (_, k) => { const a = pj(c, [-0.3, -5.9, 4 + k * 4]), b = pj(c, [0.3, -5.9, 4 + k * 4]); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#EAF6FF" strokeWidth={Math.max(3, 30 / (k + 1))} strokeLinecap="round" /> })}
      {/* # two long rows of mining racks, each machine with blinking-on-cue LEDs (static here: lit) */}
      {[-1, 1].map((side) => Array.from({ length: 9 }, (_, k) => { const z = 4 + k * 4; const x0 = side < 0 ? -5 : 1.6, x1 = side < 0 ? -1.6 : 5
        return <g key={`${side}${k}`}><Box c={c} b={[x0, -3.4, z, x1, 0, z + 3]} t={{ top: '#5A6474', front: '#4A5464', side: '#3A4454' }} />
          {Array.from({ length: 5 }, (_, j) => <Poly key={j} c={c} v={[[side < 0 ? x1 + 0.005 : x0 - 0.005, -3.1 + j * 0.62, z + 0.2], [side < 0 ? x1 + 0.005 : x0 - 0.005, -3.1 + j * 0.62, z + 2.8], [side < 0 ? x1 + 0.005 : x0 - 0.005, -2.75 + j * 0.62, z + 2.8], [side < 0 ? x1 + 0.005 : x0 - 0.005, -2.75 + j * 0.62, z + 0.2]]} fill={(k + j) % 3 === 0 && lights > (k % 3) / 3 ? '#3FD08A' : '#2A3444'} />)}</g> }))}
      <LightPool id="wh-glow" x={540} y={700} rx={600} ry={500} color="#7DFFC0" o={0.12} />
      <Grade id="wh-grade" tint="#5AC0FF" tintO={0.08} vig={0.55} />
    </g>
  )
}
const Vault21: React.FC<{ f: number; fill: number; lid?: number }> = ({ fill, lid = 0 }) => {
  // # a giant glass jar holding every bitcoin that will ever exist — nearly full, with a lid that never opens
  const c: Cam = { x: 0, y: -2.2, z: 1.0, yaw: 0, pitch: 0.06, f: 1000, cx: 540, cy: 900 }
  return (
    <g>
      <rect width={SW} height={SH} fill="#2A2238" />
      <LightPool id="vj-spot" x={540} y={900} rx={600} ry={700} color="#FFD266" o={0.3} />
      <Poly c={c} v={[[-6, 0, 3], [6, 0, 3], [6, 0, 14], [-6, 0, 14]]} fill="#3A3048" />
      <Poly c={c} v={[[-8, -7, 14], [8, -7, 14], [8, 0, 14], [-8, 0, 14]]} fill="#4A3E5A" />
      {[-5.5, 3.2].map((sx) => <g key={sx}>{[-4.5, -3.0, -1.5].map((sy) => <g key={sy}><Box c={c} b={[sx, sy, 12.6, sx + 2.3, sy + 0.12, 13.6]} t={{ top: K.woodT, front: K.wood, side: K.woodS }} />
        {[0.3, 1.0, 1.7].map((bx) => { const q = pj(c, [sx + bx, sy - 0.02, 12.9]); const s2 = (c.f / q[2]) / 100
          return <g key={bx} transform={`translate(${q[0]} ${q[1]}) scale(${s2})`}><path d="M-26 0 Q-30 -40 -10 -50 L10 -50 Q30 -40 26 0 Z" fill="#C8A070" {...S} /><text x={0} y={-12} fontSize={22} fontWeight={900} textAnchor="middle" fill="#6A4A20">₿</text></g> })}</g>)}</g>)}
      <Cyl c={c} x={0} z={7} r={2.0} y0={-0.1} y1={0} n={30} t={{ top: '#FFD266', front: '#C8861E', side: '#A86A10' }} />
      <Cyl c={c} x={0} z={7} r={1.6} y0={-0.25} y1={0} n={30} t={{ top: '#5A4A6A', front: '#4A3A5A', side: '#3A2A4A' }} />
      <Cyl c={c} x={0} z={7} r={1.35} y0={-0.25 - 3.6 * fill * 0.93} y1={-0.25} n={30} t={{ top: '#FFD266', front: '#F2A93A', side: '#C8861E' }} />
      {(() => { const a = pj(c, [-1.4, -4.0, 7]), b = pj(c, [1.4, -0.25, 7]); return <g>
        <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={40} fill="#BFE8FF" opacity={0.18} stroke={INK} strokeWidth={6} />
        <rect x={a[0] + 30} y={a[1] + 40} width={30} height={(b[1] - a[1]) * 0.7} rx={14} fill="#FFFFFF" opacity={0.35} /></g> })()}
      <Cyl c={c} x={0} z={7} r={1.5} y0={-4.35 - (1 - lid) * 1.2} y1={-4.0 - (1 - lid) * 1.2} n={30} t={{ top: '#8A96A0', front: '#6A7680', side: '#56606A' }} />
      <Grade id="vj-grade" tint="#FFD266" tintO={0.05} vig={0.6} />
    </g>
  )
}
const PzToday: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), today = c('s22:today'), b3125 = c('s22:3125'), half = c('s22:half'), years = c('s22:years')
  const s23 = c('s23'), million = c('s23:million'), exist = c('s23:exist'), raceW = c('s23:race'), giant = c('s23:giant'), warehouses = c('s23:warehouses')
  const shot = cut(f, [[s22, 'halving'], [s23, 'vault'], [raceW, 'warehouse']])
  if (shot === 'halving') {
    // # on "today" all five appear quickly; then each halving is shown one coin at a time across "cut in half ... four years"
    const n = f < today ? 1 : f < b3125 ? 1 : f < half ? 1 + span(f, b3125, half) * 0 + 4 * span(f, b3125, b3125 + 10) : 5
    return <Halving f={f} n={f >= years ? 5 : Math.floor(n)} close={f >= half} />
  }
  if (shot === 'vault') return <Vault21 f={f} fill={0.6 + 0.35 * span(f, s23, million + 20)} lid={on(f, exist, 12)} />
  // # the camera glides down the aisle between the racks — the size of today's race
  const cam = camAt3(f, [[raceW, { x: 0, y: -2.4, z: 0.2, yaw: 0, pitch: 0.02, f: 900, cx: 540, cy: 900 }], [raceW + 2, { x: 0, y: -2.2, z: 9, yaw: 0, pitch: 0.0, f: 900, cx: 540, cy: 900 }]], 150)
  return <Warehouse f={f} cam={cam} lights={f >= giant ? 1 : 0.67} />
}

// ============================================================ P10 — no regret; the viewer's choice (s24–s25)
const Choice: React.FC<{ f: number; split: number }> = ({ split }) => {
  // # split screen: left, two pizza boxes on a doorstep in warm light; right, a towering stack of gold coins
  const w = SW / 2
  return (
    <g>
      <rect width={w} height={SH} fill="#F2A066" /><LightPool id="ce-l" x={w / 2} y={1000} rx={500} ry={700} color="#FFE6A0" o={0.5} />
      <rect x={w} width={w} height={SH} fill="#2A2238" /><LightPool id="ce-r" x={w * 1.5} y={900} rx={500} ry={800} color="#FFD266" o={0.4} />
      <g transform={`translate(${w / 2} ${1180}) scale(${0.8 + split * 0.2})`}>
        <ellipse cx={0} cy={120} rx={220} ry={30} fill="#000" opacity={0.2} />
        {[0, 1].map((k) => <g key={k} transform={`translate(0 ${-k * 70})`}><path d="M-180 60 L180 60 L200 110 L-160 110 Z" fill="#D4C3A2" {...S} /><path d="M-180 60 L180 60 L150 20 L-150 20 Z" fill="#F4EAD6" {...S} /><path d="M-60 40 L60 40" stroke="#C8352B" strokeWidth={10} /></g>)}
        <path d="M-40 -40 q-20 -60 6 -100 M30 -40 q20 -50 -6 -90" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
      </g>
      <g transform={`translate(${w * 1.5} ${1400})`}>
        {Array.from({ length: Math.round(6 + split * 16) }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 8 - 4} ${-k * 52})`}><ellipse cx={0} cy={12} rx={150} ry={36} fill="#C8861E" {...S} /><ellipse cx={0} cy={0} rx={150} ry={36} fill="#F7B53A" {...S} /></g>)}
      </g>
      <rect x={w - 4} y={0} width={8} height={SH} fill="#FFFFFF" />
      <Grade id="ce-grade" tint="#FFE0A0" tintO={0.05} vig={0.45} />
    </g>
  )
}
const PzEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s24 = c('s24'), regret = c('s24:regret'), s25 = c('s25'), honest = c('s25:honest'), laszlo = c('s25:laszlo'), traded = c('s25:traded'), pizzas = c('s25:pizzas')
  const shot = cut(f, [[s24, 'couch'], [s25, 'choice']])
  if (shot === 'couch') return <Couch f={f} cam={withCam(COUCH_CAM, { x: 2.0, z: 4.6, yaw: -0.36 })} tag={0} tower={0} mood={f >= regret ? 'grin' : 'smile'} />
  const look = f >= traded ? -1 : 1
  const zoom = f >= traded && f < pizzas ? 1.9 : 1
  return <g transform={`translate(540 1300) scale(${zoom}) translate(-540 -1300)`}><Choice f={f} split={easeInOut(span(f, honest, pizzas + 20))} />
    {f >= laszlo && <g transform={`translate(540 1640) scale(${4.2 * on(f, laszlo, 12)})`}><g transform={look < 0 ? 'scale(-1 1)' : ''}><Stand lk={LASZLO} mood={f >= pizzas ? 'smile' : 'focus'} /></g></g>}</g>
}

export const PIZZA2 = [
  makePiece('pz2-post', 'Pizza v4 cartoon: night den in 3D, Laszlo types the forum offer (10,000 BTC + pizza drawing on the CRT, camera pushes in); then the same den in morning then evening light, 0 replies, Laszlo worried', {
    canvas: 'tall', mood: 'dark', Component: PzPost,
    beats: [...beat('s1', ['', 'programmer', 'laszlo', 'posted', 'pay', 'ten', 'pizzas']), ...beat('s2', ['', 'nobody'])],
    scenes: [
      { at: 's1', name: "Laszlo's night den", drawn: ['ceiling fan', 'night window with palm and moon', 'bookshelf', 'desk', 'CRT with forum post', 'lamp', 'Laszlo'] },
      { at: 's2', name: 'the den, morning to evening', drawn: ['sunlit window', 'forum post with 0 replies', 'desk lamp', 'worried Laszlo'] },
    ], sfx: [] }),
  makePiece('pz2-teen', 'Pizza v4 cartoon: a sunny California bedroom (surfboard, poster, bed, laptop with the offer), the teen grins and lifts his phone; then the Florida doorstep at sunset, the driver hands two steaming boxes to Laszlo', {
    canvas: 'tall', mood: 'light', Component: PzTeen,
    beats: beat('s3', ['', 'paid', 'papa', 'pizzas', 'himself', 'delivered']),
    scenes: [
      { at: 's3', name: 'California bedroom', drawn: ['sunny window with hills', 'surfboard', 'poster', 'striped bed', 'laptop with the offer', 'teen with phone'] },
      { at: 's3:delivered', name: 'Florida doorstep at sunset', drawn: ['stucco house', 'terracotta porch roof', 'open door with warm hall', 'porch light', 'driver', 'two pizza boxes', 'Laszlo'] },
    ], sfx: [] }),
  makePiece('pz2-value', 'Pizza v4 cartoon: the hand-over holds, then Laszlo eats on the couch, a $41 tag on the box; on "today" coin stacks rise out of the box through the ceiling and the camera tilts up with them', {
    canvas: 'tall', mood: 'dark', Component: PzValue,
    beats: [...beat('s4', ['', 'return', 'bitcoins', 'time', 'fortyone']), ...beat('s5', ['', 'today', 'hundreds'])],
    scenes: [{ at: 's4:time', name: 'living room couch', drawn: ['teal couch', 'coffee table', 'open pizza box', 'floor lamp', 'palm print', '$41 tag', 'coin tower'] }], sfx: [] }),
  makePiece('pz2-made', 'Pizza v4 cartoon: the den, a heap of coins on the desk, Laszlo puzzled; the camera glides down to the beige tower whose LED lights and coins hop out of it', {
    canvas: 'tall', mood: 'dark', Component: PzMade,
    beats: [...beat('s6', ['', 'man', 'bitcoins', 'spare']), ...beat('s7', ['', 'made', 'computer'])],
    scenes: [{ at: 's6', name: 'den with coin heap', drawn: ['coin stacks on desk', 'CRT', 'tower PC', 'night window', 'Laszlo'] }], sfx: [] }),
  makePiece('pz2-race', 'Pizza v4 cartoon: a sunny Florida street, the BANK shutter rolls down and the MONEY PRINTING shop is CLOSED; then little PCs on a world-map floor: payment slips fly from cities into a crate (the block), then the PCs race the block to a shelf of past blocks', {
    canvas: 'tall', mood: 'light', Component: PzRace,
    beats: [...beat('s8', ['', 'bank', 'company', 'printing', 'new', 'coins', 'computer', 'wins', 'race']), ...beat('s9', ['', 'minutes', 'network', 'payments', 'block']), ...beat('s10', ['', 'race', 'block', 'permanent', 'record'])],
    scenes: [
      { at: 's8', name: 'Florida main street', drawn: ['bank with columns', 'rolling steel shutter', 'MONEY PRINTING shop', 'CLOSED sign', 'palms', 'crosswalk'] },
      { at: 's8:new', name: 'world-map race track', drawn: ['world map floor', 'start line', 'five little PCs', 'shelf of past blocks'] },
      { at: 's9', name: 'cities to the block', drawn: ['glowing cities', 'flying payment slips', 'wooden crate block'] },
      { at: 's10', name: 'the race to the record', drawn: ['racing PCs', 'speed lines', 'crate', 'shelf with empty slot'] },
    ], sfx: [] }),
  makePiece('pz2-guess', 'Pizza v4 cartoon: inside the PC, the crate drops into the guessing machine, the counter starts turning, gears, code cards fly out, then the counter blurs; the electricity meter on the den wall whirrs; back inside, a gold card with zeros; the network of PCs each stamps a green tick and new coins pour out', {
    canvas: 'tall', mood: 'dark', Component: PzGuess,
    beats: [...beat('s11', ['', 'took', 'added', 'scrambling', 'formula', 'sha256']), ...beat('s12', ['', 'code', 'predict', 'win', 'find', 'starts', 'row', 'zeros']), ...beat('s13', ['', 'shortcut', 'computer', 'changed', 'millions', 'electricity']), 's14', ...beat('s15', ['', 'winning', 'checks', 'single', 'right', 'brandnew'])],
    scenes: [
      { at: 's11', name: 'inside the PC', drawn: ['circuit board floor', 'giant case fan', 'capacitors', 'guessing machine', 'crate of payments', 'number counter', 'code cards'] },
      { at: 's13:electricity', name: 'electricity meter', drawn: ['wall meter', 'climbing digits', 'spinning disc mark', 'cables'] },
      { at: 's14', name: 'the machine again', drawn: ['machine', 'gold winning card', 'crumpled guesses'] },
      { at: 's15:checks', name: 'the network checks', drawn: ['ring of PCs', 'green ticks', 'gold card', 'new coins'] },
    ], sfx: [['s15:winning', 'ding', 0.45]] }),
  makePiece('pz2-chain', 'Pizza v4 cartoon: a vault shelf of crates linked by chains, each with the colour chip of the block before; a gloved hand swaps a slip in an old crate, it turns red and every chain after it snaps; the cheater\'s lone PC faces a wall of the world\'s PCs; a padlock closes', {
    canvas: 'tall', mood: 'dark', Component: PzChain,
    beats: [...beat('s16', ['', 'carries', 'code', 'before', 'chain']), ...beat('s17', ['', 'change', 'payment', 'code', 'breaks', 'link', 'every']), ...beat('s18', ['', 'fake', 'redo', 'guessing', 'faster', 'world', 'rewrite'])],
    scenes: [{ at: 's16', name: 'the record vault', drawn: ['riveted vault wall', 'wooden shelf', 'five chained crates', 'colour code chips', 'gloved hand', 'padlock'] }],
    sfx: [['s17:breaks', 'crack', 0.4]] }),
  makePiece('pz2-gpu', 'Pizza v4 cartoon: Laszlo smiles at his desk; close-up as his hand slides a green graphics card into the open tower, the fan whirs and the guess counter races, stacks of coins grow beside it; then the doorstep hand-over: coins for dinner', {
    canvas: 'tall', mood: 'dark', Component: PzGpu,
    beats: [...beat('s19', ['', '2010', 'laszlo', 'trick', 'first', 'graphics', 'guesses']), ...beat('s20', ['', 'fifty', 'again']), ...beat('s21', ['', 'dinner', 'famous'])],
    scenes: [
      { at: 's19', name: 'den, smiling Laszlo', drawn: ['desk', 'CRT', 'lamp', 'Laszlo'] },
      { at: 's19:graphics', name: 'open tower close-up', drawn: ['motherboard', 'graphics card', 'hand', 'case fan', 'guess counter', 'coin stacks'] },
      { at: 's21', name: 'doorstep again', drawn: ['house', 'driver', 'pizza boxes', 'Laszlo'] },
    ], sfx: [] }),
  makePiece('pz2-today', 'Pizza v4 cartoon: five coins on a green table each half the last (50 to 3.125); a giant glass jar of all bitcoins, nearly full, lid shut; then the camera glides down the aisle of a vast warehouse of mining racks', {
    canvas: 'tall', mood: 'dark', Component: PzToday,
    beats: [...beat('s22', ['', 'today', '3125', 'half', 'years']), ...beat('s23', ['', 'million', 'exist', 'race', 'giant', 'warehouses'])],
    scenes: [
      { at: 's22', name: 'halving table', drawn: ['green table', 'five shrinking coins', 'value labels', 'spotlight'] },
      { at: 's23', name: 'the 21 million jar', drawn: ['glass jar', 'coin fill', 'metal lid', 'pedestal'] },
      { at: 's23:race', name: 'mining warehouse', drawn: ['racks of machines', 'ceiling lights', 'long aisle', 'green LEDs'] },
    ], sfx: [] }),
  makePiece('pz2-end', 'Pizza v4 cartoon: Laszlo on the couch grins, no regrets; then a split screen: two pizza boxes in warm light vs a towering stack of gold coins', {
    canvas: 'tall', mood: 'light', Component: PzEnd,
    beats: [...beat('s24', ['', 'regret']), ...beat('s25', ['', 'honest', 'laszlo', 'traded', 'pizzas'])],
    scenes: [
      { at: 's24', name: 'couch, no regret', drawn: ['couch', 'pizza box', 'floor lamp', 'Laszlo grinning'] },
      { at: 's25', name: 'the choice', drawn: ['two pizza boxes', 'steam', 'coin tower', 'split frame'] },
    ], sfx: [] }),
]
