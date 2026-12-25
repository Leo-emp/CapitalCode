// ============================================================
// PIZZA SHORT — CARTOON LOOK TEST (2026-11-22)
// Owner: "it looks like a animated cartoon" (ref: Tama cat station Short).
// So: toy-diorama sets built in REAL 3D perspective (a tiny projection
// engine below), thick dark outlines on everything, flat colours with one
// cel-shadow tone, a chunky big-head cast, depth blur on near/far layers.
// Owner: the sitting pose must look realistic — hips on the seat, thighs
// level, shins down, a normal-size back (not a huge hunched back).
// Drawn fresh for this video. Nothing reused from other videos.
// Render: npx remotion still art/index.tsx PizzaToon out.png --props='{"shot":"desk"}'
// ============================================================
import React from 'react'
import { SW, SH, Soft, Grade, LightPool } from '../story/kit'
import { FaceA, type EggMood } from './heads'

// ------------------------------------------------------------ outline + palette
export const INK = '#2A1E2C'          // # the outline colour used on every shape
export const LW = 5                   // # outline width in screen pixels
export const K = {
  skin: '#F2C29A', skinS: '#D99C76', hair: '#4A2E1E', hairS: '#33200F',
  hood: '#6E8A5E', hoodS: '#55704A', jeans: '#4A6390', jeansS: '#3A4F74', shoe: '#F4F0E6',
  beige: '#EDE3C8', beigeS: '#CFC2A0', beigeT: '#F8F1DC',
  wood: '#B9763F', woodS: '#94592C', woodT: '#D18D52',
  wall: '#8E5E4E', wallS: '#6E4538', floor: '#7A4A30', floorS: '#653B24',
  crt: '#8CFFC4', crtBg: '#1E6A50',
}

// ------------------------------------------------------------ tiny 3D camera
// # world: x right, y DOWN (floor at y=0, up is negative), z into the screen (metres)
export type V = [number, number, number]
export type Cam = { x: number; y: number; z: number; yaw: number; pitch: number; f: number; cx: number; cy: number }
// # project a world point to the screen; returns [sx, sy, depth]
export const pj = (c: Cam, [x, y, z]: V): V => {
  const dx = x - c.x, dy = y - c.y, dz = z - c.z
  const cyw = Math.cos(c.yaw), syw = Math.sin(c.yaw)
  const rx = dx * cyw - dz * syw, rz = dx * syw + dz * cyw
  const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch)
  const ry = dy * cp - rz * sp, rz2 = dy * sp + rz * cp
  return [c.cx + (c.f * rx) / rz2, c.cy + (c.f * ry) / rz2, rz2]
}
export const pts = (c: Cam, vs: V[]) => vs.map((v) => { const p = pj(c, v); return `${p[0].toFixed(1)},${p[1].toFixed(1)}` }).join(' ')
// # a flat polygon in the world (walls, rugs, screens, windows)
export const Poly: React.FC<{ c: Cam; v: V[]; fill: string; stroke?: string | false; o?: number }> = ({ c, v, fill, stroke = INK, o = 1 }) =>
  <polygon points={pts(c, v)} fill={fill} stroke={stroke || 'none'} strokeWidth={LW} strokeLinejoin="round" opacity={o} />
// # a straight line in the world
export const Line: React.FC<{ c: Cam; a: V; b: V; w?: number; col?: string }> = ({ c, a, b, w = LW, col = INK }) => {
  const p = pj(c, a), q = pj(c, b)
  return <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={col} strokeWidth={w} strokeLinecap="round" />
}
// # a solid box: only the faces turned toward the camera are drawn, each in its own tone (top light, front base, side shadow)
export type Tones = { top: string; front: string; side: string }
export const Box: React.FC<{ c: Cam; b: [number, number, number, number, number, number]; t: Tones }> = ({ c, b, t }) => {
  const [x0, y0, z0, x1, y1, z1] = b
  const faces: { n: V; v: V[]; col: string }[] = [
    { n: [0, -1, 0], v: [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], col: t.top },
    { n: [0, 1, 0], v: [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], col: t.side },
    { n: [0, 0, -1], v: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], col: t.front },
    { n: [0, 0, 1], v: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], col: t.front },
    { n: [-1, 0, 0], v: [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], col: t.side },
    { n: [1, 0, 0], v: [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], col: t.side },
  ]
  return <g>{faces.filter(({ n, v }) => {
    const m = v.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4, a[2] + p[2] / 4], [0, 0, 0])
    return n[0] * (m[0] - c.x) + n[1] * (m[1] - c.y) + n[2] * (m[2] - c.z) < 0
  }).map((fc, k) => <Poly key={k} c={c} v={fc.v} fill={fc.col} />)}</g>
}
// # an upright cylinder (mug, capacitor): shaded side bands, a lit top, one outline round the silhouette
export const Cyl: React.FC<{ c: Cam; x: number; z: number; r: number; y0: number; y1: number; t: Tones; n?: number }> = ({ c, x, z, r, y0, y1, t, n = 18 }) => {
  const ring = (y: number) => Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return [x + Math.cos(a) * r, y, z + Math.sin(a) * r] as V })
  const top = ring(y0), bot = ring(y1)
  const all = [...top, ...bot].map((v) => pj(c, v))
  const hull = convexHull(all.map((p) => [p[0], p[1]]))
  return (
    <g>
      {top.map((_, k) => {
        const j = (k + 1) % n, a = ((k + 0.5) / n) * Math.PI * 2
        const nx = Math.cos(a), nz = Math.sin(a)
        if (nx * (x + nx * r - c.x) + nz * (z + nz * r - c.z) > 0) return null
        const col = nx < -0.2 ? t.front : t.side
        return <polygon key={k} points={pts(c, [top[k], top[j], bot[j], bot[k]])} fill={col} stroke={col} strokeWidth={1.5} />
      })}
      <polygon points={pts(c, top)} fill={t.top} />
      <polygon points={hull.map((p) => p.join(',')).join(' ')} fill="none" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
      <polygon points={pts(c, top)} fill="none" stroke={INK} strokeWidth={LW * 0.7} />
    </g>
  )
}
const convexHull = (p: number[][]) => {
  const s = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cr = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lo: number[][] = [], up: number[][] = []
  for (const q of s) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q) }
  for (const q of [...s].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q) }
  return [...lo.slice(0, -1), ...up.slice(0, -1)]
}
// # place a flat cartoon sprite (drawn in local px, 1 local unit = 1 cm) at a world point, scaled by distance
export const At: React.FC<{ c: Cam; p: V; flip?: boolean; children: React.ReactNode }> = ({ c, p, flip, children }) => {
  const q = pj(c, p), s = c.f / q[2] / 100
  return <g transform={`translate(${q[0]} ${q[1]}) scale(${flip ? -s : s} ${s})`}>{children}</g>
}

// ============================================================ the cast (chunky cartoon, outlined)
// # drawn in centimetres in profile facing RIGHT. Big round head, sleepy eyes, simple body.
export const S = { strokeWidth: LW, stroke: INK, vectorEffect: 'non-scaling-stroke' as const, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
export type Look = { top: string; topS: string; legs: string; legsS: string; hair: string; glasses?: boolean; cap?: string; capS?: string }
export const LASZLO: Look = { top: K.hood, topS: K.hoodS, legs: K.jeans, legsS: K.jeansS, hair: K.hair, glasses: true }
export type Mood = 'focus' | 'grin' | 'smile' | 'worried' | 'wow'
// # the head, centred at (0,0), radius ~26 cm (chunky). Profile facing right.
const ToonHead: React.FC<{ lk: Look; mood?: Mood; glow?: string }> = ({ lk, mood = 'focus', glow }) => (
  <g>
    {/* # ear + head shape */}
    <circle cx={0} cy={0} r={26} fill={K.skin} {...S} />
    <path d="M-26 6 Q-26 26 -6 26 Q-20 18 -26 6 Z" fill={K.skinS} />
    {/* # nose bump on the face side */}
    <path d="M24 -2 Q33 4 25 10" fill={K.skin} {...S} />
    {/* # hair: a cap of hair over the top and back, a fringe tuft */}
    {!lk.cap && <path d="M-27 4 Q-32 -26 -6 -30 Q20 -33 26 -12 Q14 -18 8 -12 Q4 -20 -6 -16 Q-12 -6 -16 4 Q-20 -2 -27 4 Z" fill={lk.hair} {...S} />}
    {lk.cap && <g><path d="M-26 -4 Q-24 -32 2 -31 Q24 -30 25 -8 Z" fill={lk.cap} {...S} /><path d="M18 -10 Q36 -12 44 -6 Q34 -2 18 -4 Z" fill={lk.cap} {...S} /></g>}
    {/* # ear */}
    <ellipse cx={-8} cy={4} rx={5} ry={7} fill={K.skin} {...S} />
    {/* # sleepy eye: white, pupil, heavy upper lid (the cartoon look) */}
    {mood === 'grin'
      ? <path d="M8 -4 Q13 -10 18 -4" fill="none" {...S} />
      : <g><ellipse cx={13} cy={-3} rx={5.5} ry={6} fill="#FFFFFF" {...S} /><circle cx={15} cy={-2} r={2.4} fill={INK} />
          <path d="M7 -5 Q13 -11 19 -5 Z" fill={K.skinS} {...S} /></g>}
    {lk.glasses && <g><circle cx={13} cy={-3} r={8.5} fill="none" {...S} /><path d="M4 -5 L-8 -3" fill="none" {...S} />
      {glow && <path d="M9 -9 Q13 -10 16 -8" stroke={glow} strokeWidth={2} fill="none" opacity={0.9} />}</g>}
    {/* # mouth */}
    {mood === 'focus' && <path d="M12 14 L20 13" fill="none" {...S} />}
    {mood === 'smile' && <path d="M10 12 Q16 18 22 12" fill="none" {...S} />}
    {mood === 'grin' && <path d="M8 11 Q16 22 24 11 Z" fill="#FFFFFF" {...S} />}
    {/* # cheek blush */}
    <ellipse cx={8} cy={8} rx={4} ry={2.5} fill="#E8806A" opacity={0.45} />
    {/* # screen/lamp rim light on the face edge */}
    {glow && <path d="M22 -16 Q28 -6 26 6" stroke={glow} strokeWidth={2.5} fill="none" opacity={0.7} />}
  </g>
)
const Shoe: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x - 6} ${y - 7} L${x + 14} ${y - 7} Q${x + 20} ${y - 3} ${x + 18} ${y} L${x - 6} ${y} Z`} fill={K.shoe} {...S} />
// # SITTING, profile facing right. Origin = the hip joint on the seat. Realistic proportions:
// # thigh ~42 cm level forward, shin ~44 cm straight down, upright torso ~52 cm, slight forward lean.
export const SitLegs: React.FC<{ lk: Look }> = ({ lk }) => (
  <g>
    {/* # far leg (a touch behind, darker) */}
    <path d="M-4 -6 L36 -6 Q44 -6 44 2 L46 40" fill="none" stroke={lk.legsS} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    <Shoe x={46} y={46} />
    {/* # near leg: thigh level to the knee, shin down to the floor */}
    <path d="M-4 -2 L40 -2 Q48 -2 48 6 L50 42" fill="none" stroke={INK} strokeWidth={17 + 2.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-4 -2 L40 -2 Q48 -2 48 6 L50 42" fill="none" stroke={lk.legs} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    <Shoe x={50} y={48} />
  </g>
)
export const SitUpper: React.FC<{ lk: Look; mood?: Mood; glow?: string; tap?: number }> = ({ lk, mood, glow, tap = 0 }) => (
  <g>
    {/* # far arm reaching to the keyboard (behind the body) */}
    <path d="M10 -40 Q20 -18 36 -16 L52 -20" fill="none" stroke={lk.topS} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    {/* # torso: hips on the seat, back straight with a small forward lean (slim, not hunched) */}
    <path d="M-12 -2 Q-16 -30 -10 -48 Q-4 -60 8 -58 Q20 -54 20 -40 Q20 -18 16 -2 Z" fill={lk.top} {...S} />
    <path d="M-12 -2 Q-16 -30 -10 -48 Q-12 -24 -4 -2 Z" fill={lk.topS} />
    {/* # hood resting at the neck */}
    <path d="M-10 -50 Q-2 -62 10 -58 Q4 -50 -10 -50 Z" fill={lk.topS} {...S} />
    {/* # near arm: shoulder → elbow by the side → forearm forward to the keys */}
    <path d={`M6 -46 Q12 -22 32 -18 L54 ${-22 - tap}`} fill="none" stroke={INK} strokeWidth={12.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M6 -46 Q12 -22 32 -18 L54 ${-22 - tap}`} fill="none" stroke={lk.top} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={57} cy={-22 - tap} r={5} fill={K.skin} {...S} />
    {/* # neck + head (chunky: head big but body proportions real) */}
    <path d="M4 -58 L6 -66" stroke={K.skinS} strokeWidth={8} strokeLinecap="round" />
    <g transform="translate(12 -84) rotate(4) scale(0.22)"><FaceA lk={{ glasses: lk.glasses, hair: [lk.hair, '#6E4A32'] }} mood={mood as EggMood} glow={glow} ns /></g>
  </g>
)

// ============================================================ SHOT 1 — the night desk (3D room)
export type Sky = 'night' | 'morning' | 'evening'
const SKIES: Record<Sky, [string, string]> = { night: ['#23285E', '#6A4A86'], morning: ['#8FD0F2', '#FFE2B0'], evening: ['#4A3A7A', '#F2906A'] }
export const DESK_CAM: Cam = { x: 0.0, y: -1.4, z: 3.6, yaw: 0.62, pitch: 0.12, f: 1000, cx: 540, cy: 800 }
// # the den: reused for several story moments (time of day, Laszlo's face, what the screen shows, extra props, camera)
export type DeskProps = { cam?: Cam; sky?: Sky; mood?: Mood; screen?: (c: Cam) => React.ReactNode; extra?: (c: Cam) => React.ReactNode; tap?: number; id?: string; noLaszlo?: boolean }
export const Desk: React.FC<DeskProps> = ({ cam, sky = 'night', mood = 'focus', screen, extra, tap = 0, id = 't', noLaszlo }) => {
  const c: Cam = cam ?? DESK_CAM
  const WALL_Z = 9.4, RIGHT_X = 3.3, TOP = -3.0
  const deskT: Tones = { top: K.woodT, front: K.wood, side: K.woodS }
  const beigeT: Tones = { top: K.beigeT, front: K.beige, side: K.beigeS }
  const hip: V = [1.95, -0.47, 6.55]
  // # rug as a ring of floor points
  const rug = Array.from({ length: 28 }, (_, k) => { const a = (k / 28) * Math.PI * 2; return [1.3 + Math.cos(a) * 1.5, -0.001, 6.6 + Math.sin(a) * 1.0] as V })
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SKIES[sky][0]} /><stop offset="100%" stopColor={SKIES[sky][1]} /></linearGradient>
        <clipPath id={`${id}-win`}><polygon points={pts(c, [[0.1, -2.55, WALL_Z], [2.3, -2.55, WALL_Z], [2.3, -1.15, WALL_Z], [0.1, -1.15, WALL_Z]])} /></clipPath>
      </defs>
      {/* ---------- room shell: ceiling tone, floor, back wall, right wall */}
      <rect width={SW} height={SH} fill="#5A3A30" />
      <Poly c={c} v={[[-6, 0, 3.4], [RIGHT_X, 0, 3.4], [RIGHT_X, 0, WALL_Z], [-6, 0, WALL_Z]]} fill={K.floor} />
      {Array.from({ length: 12 }, (_, k) => <Line key={k} c={c} a={[-6 + k * 0.8, 0, 3.4]} b={[-6 + k * 0.8, 0, WALL_Z]} w={3} col={K.floorS} />)}
      <Poly c={c} v={rug} fill="#B0463A" />
      <Poly c={c} v={rug.map(([x, y, z]) => [1.3 + (x - 1.3) * 0.8, y, 6.6 + (z - 6.6) * 0.8] as V)} fill="none" stroke="#E8B25A" />
      <Poly c={c} v={[[-6, TOP, WALL_Z], [RIGHT_X, TOP, WALL_Z], [RIGHT_X, 0, WALL_Z], [-6, 0, WALL_Z]]} fill={K.wall} />
      <Poly c={c} v={[[RIGHT_X, TOP, 3.4], [RIGHT_X, TOP, WALL_Z], [RIGHT_X, 0, WALL_Z], [RIGHT_X, 0, 3.4]]} fill={K.wallS} />
      {/* # skirting boards */}
      <Line c={c} a={[-6, -0.08, WALL_Z - 0.01]} b={[RIGHT_X, -0.08, WALL_Z - 0.01]} w={4} />
      <Line c={c} a={[RIGHT_X - 0.01, -0.08, 3.4]} b={[RIGHT_X - 0.01, -0.08, WALL_Z]} w={4} />
      {/* # ceiling fan (Florida): rod, motor, four blades */}
      <Line c={c} a={[1.3, TOP, 6.9]} b={[1.3, -2.7, 6.9]} w={7} col="#3A2A22" />
      {[0, 1, 2, 3].map((k) => { const a = (k / 4) * Math.PI * 2 + 0.4, ca = Math.cos(a), sa = Math.sin(a), pa = -sa, pb = ca
        return <Poly key={k} c={c} v={[[1.3 + ca * 0.12 + pa * 0.07, -2.68, 6.9 + sa * 0.12 + pb * 0.07], [1.3 + ca * 0.75 + pa * 0.1, -2.66, 6.9 + sa * 0.75 + pb * 0.1], [1.3 + ca * 0.75 - pa * 0.1, -2.66, 6.9 + sa * 0.75 - pb * 0.1], [1.3 + ca * 0.12 - pa * 0.07, -2.68, 6.9 + sa * 0.12 - pb * 0.07]]} fill={K.woodS} /> })}
      <Cyl c={c} x={1.3} z={6.9} r={0.12} y0={-2.75} y1={-2.62} t={{ top: '#C9B998', front: '#E8DCC0', side: '#B0A080' }} />
      {/* ---------- window on the back wall: night Florida street */}
      <g clipPath={`url(#${id}-win)`}>
        <rect width={SW} height={SH} fill={`url(#${id}-sky)`} />
        {(() => { const m = pj(c, [1.8, sky === 'night' ? -2.25 : sky === 'morning' ? -2.35 : -1.35, WALL_Z]); return <g><circle cx={m[0]} cy={m[1]} r={sky === 'night' ? 26 : 34} fill={sky === 'night' ? '#FFF3D0' : '#FFE07A'} {...S} /><LightPool id={`${id}-moon`} x={m[0]} y={m[1]} rx={90} ry={90} color="#FFF3D0" o={0.35} /></g> })()}
        {(() => { const b = pj(c, [0.1, -1.5, WALL_Z]), e = pj(c, [2.3, -1.15, WALL_Z]); return <path d={`M${b[0]} ${e[1]} L${b[0]} ${b[1]} L${b[0] + 60} ${b[1] - 30} L${b[0] + 130} ${b[1] - 10} L${b[0] + 200} ${b[1] - 40} L${e[0]} ${b[1] - 20} L${e[0]} ${e[1]} Z`} fill="#2A2048" {...S} /> })()}
        {(() => { const p = pj(c, [0.9, -1.15, WALL_Z]), t = pj(c, [1.0, -2.2, WALL_Z]); return <g><path d={`M${p[0]} ${p[1]} Q${p[0] + 6} ${(p[1] + t[1]) / 2} ${t[0]} ${t[1]}`} stroke="#1A1430" strokeWidth={12} fill="none" />
          {[-60, -20, 20, 60, 100].map((a) => <path key={a} d={`M${t[0]} ${t[1]} q${Math.cos((a * Math.PI) / 180) * 60} ${-20 + Math.abs(a) * 0.4} ${Math.cos((a * Math.PI) / 180) * 110} ${30}`} stroke="#1A1430" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g> })()}
        {(() => { const l = pj(c, [0.5, -1.4, WALL_Z]); return <rect x={l[0]} y={l[1]} width={20} height={22} fill="#FFC86A" {...S} /> })()}
      </g>
      <Poly c={c} v={[[0.1, -2.55, WALL_Z], [2.3, -2.55, WALL_Z], [2.3, -1.15, WALL_Z], [0.1, -1.15, WALL_Z]]} fill="none" stroke="#F0E4CC" o={1} />
      <Line c={c} a={[1.2, -2.55, WALL_Z]} b={[1.2, -1.15, WALL_Z]} w={9} col="#F0E4CC" />
      <Line c={c} a={[0.1, -1.85, WALL_Z]} b={[2.3, -1.85, WALL_Z]} w={9} col="#F0E4CC" />
      <Box c={c} b={[0.0, -1.15, WALL_Z - 0.14, 2.4, -1.09, WALL_Z]} t={{ top: '#F6ECD8', front: '#E2D2B4', side: '#C9B898' }} />
      {/* # curtain */}
      <Poly c={c} v={[[-0.35, -2.7, WALL_Z - 0.05], [0.25, -2.7, WALL_Z - 0.05], [0.3, -0.9, WALL_Z - 0.05], [-0.4, -0.9, WALL_Z - 0.05]]} fill="#C2493A" />
      <Line c={c} a={[-0.1, -2.7, WALL_Z - 0.06]} b={[-0.12, -0.92, WALL_Z - 0.06]} w={3} />
      {/* ---------- bookshelf against the back wall, left */}
      <Box c={c} b={[-2.6, -2.3, WALL_Z - 0.4, -1.0, 0, WALL_Z]} t={{ top: '#7A4A2C', front: '#6A3E24', side: '#55301C' }} />
      {[-1.7, -1.1, -0.5].map((sy) => <Box key={sy} c={c} b={[-2.55, sy, WALL_Z - 0.42, -1.05, sy + 0.05, WALL_Z - 0.38]} t={deskT} />)}
      {[[-2.5, -1.7, 0.1, '#D9573F'], [-2.38, -1.7, 0.09, '#4A7AB0'], [-2.27, -1.7, 0.12, '#E8B84A'], [-2.13, -1.7, 0.08, '#6A9A5A'], [-2.0, -1.7, 0.1, '#9A6AB8'],
        [-2.5, -1.1, 0.12, '#3A6A8A'], [-2.36, -1.1, 0.1, '#E07A4A'], [-2.24, -1.1, 0.09, '#F0D08A'], [-1.6, -1.1, 0.4, '#C9B998'],
        [-2.5, -0.5, 0.4, '#BFAE8C'], [-2.06, -0.5, 0.1, '#D9573F'], [-1.94, -0.5, 0.12, '#4A6AA0']].map(([bx, by, bw, bc], k) =>
        <Box key={k} c={c} b={[bx as number, (by as number) - 0.38 + (k % 3) * 0.04, WALL_Z - 0.36, (bx as number) + (bw as number), by as number, WALL_Z - 0.06]} t={{ top: bc as string, front: bc as string, side: bc as string }} />)}
      {/* # rocket poster on the wall */}
      <Poly c={c} v={[[-0.85, -2.5, WALL_Z - 0.01], [-0.4, -2.5, WALL_Z - 0.01], [-0.4, -1.85, WALL_Z - 0.01], [-0.85, -1.85, WALL_Z - 0.01]]} fill="#F0E2C2" />
      <Poly c={c} v={[[-0.8, -2.45, WALL_Z - 0.02], [-0.45, -2.45, WALL_Z - 0.02], [-0.45, -2.0, WALL_Z - 0.02], [-0.8, -2.0, WALL_Z - 0.02]]} fill="#2A3A6E" />
      <Poly c={c} v={[[-0.625, -2.38, WALL_Z - 0.03], [-0.6, -2.12, WALL_Z - 0.03], [-0.65, -2.12, WALL_Z - 0.03]]} fill="#F4F4F4" />
      {/* ---------- the desk along the right wall: legs, pedestal, PC tower under it */}
      <Box c={c} b={[2.5, -0.73, 5.5, 2.56, 0, 5.56]} t={deskT} />
      <Box c={c} b={[2.6, -0.73, 8.0, RIGHT_X, 0, 8.6]} t={deskT} />
      <Box c={c} b={[2.75, -0.95, 7.3, 3.2, 0, 7.85]} t={beigeT} />
      {(() => { const l = pj(c, [2.74, -0.8, 7.45]); return <g><circle cx={l[0]} cy={l[1]} r={5} fill="#7DFFB8" /></g> })()}
      <Poly c={c} v={[[2.74, -0.9, 7.55], [2.74, -0.9, 7.8], [2.74, -0.84, 7.8], [2.74, -0.84, 7.55]]} fill={K.beigeS} />
      {/* ---------- floor props: boxes of PC parts, a waste bin of crumpled paper */}
      <Box c={c} b={[-0.9, -0.42, 4.7, -0.25, 0, 5.25]} t={{ top: '#D9A464', front: '#C08848', side: '#A06E34' }} />
      <Poly c={c} v={[[-0.9, -0.42, 4.7], [-0.25, -0.42, 4.7], [-0.15, -0.62, 4.55], [-0.95, -0.62, 4.55]]} fill="#D9A464" />
      <Box c={c} b={[-0.75, -0.66, 4.82, -0.38, -0.42, 5.1]} t={{ top: '#E8E2D0', front: '#BFB8A4', side: '#A8A08A' }} />
      <Box c={c} b={[0.1, -0.3, 4.9, 0.55, 0, 5.3]} t={{ top: '#C9935A', front: '#B07C44', side: '#946234' }} />
      <Cyl c={c} x={0.55} z={7.9} r={0.17} y0={-0.4} y1={0} t={{ top: '#2A2A32', front: '#5A5A66', side: '#444450' }} />
      {[[0.5, 7.85], [0.62, 7.95], [0.55, 8.0]].map(([px, pz], k) => { const q = pj(c, [px, -0.44 - k * 0.04, pz]); return <circle key={k} cx={q[0]} cy={q[1]} r={22} fill="#F4EFE2" {...S} /> })}
      {/* ---------- the chair + LASZLO's legs (they go under the desk top) */}
      <Box c={c} b={[1.72, -0.47, 6.33, 2.2, -0.41, 6.8]} t={{ top: '#3E3E48', front: '#2E2E36', side: '#24242A' }} />
      <Line c={c} a={[1.96, -0.41, 6.56]} b={[1.96, -0.1, 6.56]} w={9} col="#4A4A54" />
      {[0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * Math.PI * 2; return <Line key={k} c={c} a={[1.96, -0.08, 6.56]} b={[1.96 + Math.cos(a) * 0.32, -0.05, 6.56 + Math.sin(a) * 0.32]} w={8} col="#3A3A42" /> })}
      <Box c={c} b={[1.6, -1.05, 6.36, 1.68, -0.5, 6.78]} t={{ top: '#3E3E48', front: '#2E2E36', side: '#26262E' }} />
      {!noLaszlo && <At c={c} p={hip}><SitLegs lk={LASZLO} /></At>}
      {/* ---------- desk top + keyboard + monitor + lamp + mug */}
      <Box c={c} b={[2.4, -0.79, 5.45, RIGHT_X, -0.73, 8.65]} t={deskT} />
      <Box c={c} b={[2.52, -0.82, 6.2, 2.74, -0.79, 6.95]} t={beigeT} />
      {Array.from({ length: 6 }, (_, k) => <Line key={k} c={c} a={[2.55 + k * 0.03, -0.822, 6.25]} b={[2.55 + k * 0.03, -0.822, 6.9]} w={2} col={K.beigeS} />)}
      <Box c={c} b={[2.85, -1.42, 6.15, 3.25, -0.82, 7.05]} t={beigeT} />
      <Box c={c} b={[2.92, -0.88, 6.45, 3.15, -0.79, 6.75]} t={beigeT} />
      {/* # the CRT screen face, glowing, with the forum page on it */}
      <Poly c={c} v={[[2.845, -1.36, 6.22], [2.845, -1.36, 6.98], [2.845, -0.92, 6.98], [2.845, -0.92, 6.22]]} fill={K.crtBg} />
      {screen ? screen(c) : <g><Poly c={c} v={[[2.84, -1.32, 6.26], [2.84, -1.32, 6.94], [2.84, -1.26, 6.94], [2.84, -1.26, 6.26]]} fill="#3FAE80" stroke={false} />
      {[-1.19, -1.13, -1.07, -1.01].map((ly, k) => <Line key={ly} c={c} a={[2.838, ly, 6.3]} b={[2.838, ly, 6.3 + [0.55, 0.45, 0.6, 0.3][k]]} w={5} col={K.crt} />)}</g>}
      {(() => { const g = pj(c, [2.84, -1.14, 6.6]); return <LightPool id={`${id}-crt`} x={g[0]} y={g[1]} rx={260} ry={220} color="#8CFFC4" o={0.3} /> })()}
      {/* # lamp: weighted base, bent arm, cone shade pointing down at the keyboard */}
      <Cyl c={c} x={3.08} z={5.65} r={0.11} y0={-0.83} y1={-0.79} t={{ top: '#4A4A54', front: '#3A3A44', side: '#2A2A32' }} />
      <Line c={c} a={[3.08, -0.83, 5.65]} b={[3.02, -1.55, 5.8]} w={8} col="#3A3A44" />
      <Line c={c} a={[3.02, -1.55, 5.8]} b={[2.78, -1.6, 6.05]} w={8} col="#3A3A44" />
      <Poly c={c} v={[[2.62, -1.66, 6.0], [2.86, -1.66, 6.12], [2.82, -1.45, 6.3], [2.58, -1.46, 6.2]]} fill="#3E7A58" />
      {(() => { const b = pj(c, [2.7, -1.45, 6.25]), d = pj(c, [2.62, -0.8, 6.55]); return <g>
        <polygon points={`${b[0] - 20},${b[1]} ${b[0] + 20},${b[1]} ${d[0] + 120},${d[1]} ${d[0] - 120},${d[1]}`} fill="#FFDA8A" opacity={0.22} />
        <circle cx={b[0]} cy={b[1]} r={14} fill="#FFF0C0" /><LightPool id={`${id}-bulb`} x={b[0]} y={b[1]} rx={130} ry={130} color="#FFE0A0" o={0.55} /></g> })()}
      <Cyl c={c} x={2.65} z={7.6} r={0.06} y0={-0.92} y1={-0.79} t={{ top: '#7A2A20', front: '#D9473A', side: '#A8352A' }} />
      {/* ---------- LASZLO's upper body (in front of the desk edge), lit by the screen */}
      {extra?.(c)}
      {!noLaszlo && <At c={c} p={hip}><SitUpper lk={LASZLO} mood={mood} glow="#9CFFD0" tap={tap} /></At>}
      {/* # warm lamp + cool screen spill over the room */}
      <LightPool id={`${id}-lamp`} x={pj(c, [2.7, -1.2, 7.6])[0]} y={pj(c, [2.7, -1.2, 7.6])[1]} rx={520} ry={420} color="#FFC877" o={0.28} />
      {/* ---------- foreground, out of focus: a cardboard box of parts + cables */}
      <Soft id={`${id}-fg`} blur={14}>
        <path d="M-40 1700 L300 1640 L360 1920 L-40 1920 Z" fill="#C9935A" stroke={INK} strokeWidth={8} />
        <path d="M300 1640 L420 1700 L460 1920 L360 1920 Z" fill="#A8743E" stroke={INK} strokeWidth={8} />
        <path d="M620 1960 Q760 1760 1120 1800" stroke="#1A1A20" strokeWidth={36} fill="none" />
      </Soft>
      <Grade id={`${id}-grade`} tint={sky === 'morning' ? '#FFE0A0' : '#FF9E5A'} tintO={sky === 'morning' ? 0.06 : 0.12} vig={0.5} />
    </g>
  )
}

// ============================================================ standing cast (centimetres, profile facing right, feet at 0)
// # real-ish body proportions (legs ~82, torso ~56) under the owner-picked Egg head
export type StandLook = Look & { shirtBand?: string; bag?: boolean; beard?: boolean; skin?: [string, string]; hair2?: string }
export const Stand: React.FC<{ lk: StandLook; mood?: EggMood; arms?: 'reach' | 'carry' | 'rest' }> = ({ lk, mood = 'smile', arms = 'rest' }) => {
  const arm = arms === 'reach' ? 'M6 -128 Q20 -100 40 -98 L60 -104' : arms === 'carry' ? 'M6 -128 Q4 -100 26 -92 L52 -96' : 'M6 -128 Q10 -100 8 -72'
  const farArm = arms === 'rest' ? 'M-4 -128 Q-8 -100 -6 -74' : arms === 'reach' ? 'M0 -126 Q16 -96 36 -92 L56 -96' : 'M0 -126 Q-2 -96 22 -86 L48 -90'
  const hand = arms === 'reach' ? [63, -104] : arms === 'carry' ? [55, -96] : [8, -68]
  return (
    <g>
      {/* # far arm + far leg first (behind the body) */}
      <path d={farArm} fill="none" stroke={lk.topS} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-4 -80 L-8 -6" stroke={lk.legsS} strokeWidth={16} strokeLinecap="round" />
      <path d="M-18 0 L4 0 Q10 -4 8 -9 L-16 -9 Z" fill={K.shoe} {...S} />
      {/* # near leg */}
      <path d="M6 -80 L10 -6" stroke={INK} strokeWidth={19} strokeLinecap="round" /><path d="M6 -80 L10 -6" stroke={lk.legs} strokeWidth={15.5} strokeLinecap="round" />
      <path d="M-4 0 L22 0 Q28 -4 26 -9 L-4 -9 Z" fill={lk.cap ? '#2A2A30' : K.shoe} {...S} />
      {/* # torso (slim, upright) */}
      <path d="M-14 -78 Q-18 -112 -10 -130 Q0 -140 14 -136 Q24 -130 22 -110 Q20 -90 18 -78 Z" fill={lk.top} {...S} />
      <path d="M-14 -78 Q-18 -112 -10 -130 Q-10 -100 -4 -78 Z" fill={lk.topS} />
      {lk.shirtBand && <path d="M-12 -126 Q2 -118 18 -128" stroke={lk.shirtBand} strokeWidth={4} fill="none" />}
      {lk.bag && <g><rect x={-30} y={-122} width={24} height={30} rx={3} fill="#24242C" {...S} /><path d="M-18 -122 L10 -136" stroke="#24242C" strokeWidth={3} /></g>}
      {/* # near arm + hand */}
      <path d={arm} fill="none" stroke={INK} strokeWidth={13.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={arm} fill="none" stroke={lk.top} strokeWidth={10.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand[0]} cy={hand[1]} r={5.5} fill={lk.skin?.[0] ?? K.skin} {...S} />
      {/* # neck + Egg head */}
      <path d="M4 -136 L6 -144" stroke={lk.skin?.[1] ?? K.skinS} strokeWidth={9} strokeLinecap="round" />
      <g transform="translate(8 -164) scale(0.22)">
        <FaceA lk={{ glasses: lk.glasses, hair: [lk.hair, lk.hair2 ?? '#6E4A32'], cap: lk.cap ? [lk.cap, lk.capS ?? lk.cap] : undefined, beard: lk.beard, skin: lk.skin }} mood={mood} ns />
      </g>
    </g>
  )
}
type LookCap = { capS?: string }
export const DRIVER: StandLook & LookCap = { top: '#D9473A', topS: '#A8352A', legs: '#2E2E38', legsS: '#22222A', hair: '#1E1612', hair2: '#3A2A20', cap: '#D9473A', capS: '#A8352A', shirtBand: '#F4E6D0', bag: true, beard: true, skin: ['#C98E64', '#A8704A'] }

// ============================================================ SHOT 2 — the front porch at dusk (3D street)
export const DOOR_CAM: Cam = { x: 2.3, y: -1.15, z: 3.0, yaw: -0.34, pitch: -0.02, f: 1000, cx: 540, cy: 900 }
export type DoorProps = { cam?: Cam; give?: number; lMood?: EggMood; svg?: boolean }
// # give: 0 = the driver still holds the boxes, 1 = Laszlo has them
export const Door: React.FC<DoorProps> = ({ cam, give = 0.5, lMood = 'grin', svg = true }) => {
  const c: Cam = cam ?? DOOR_CAM
  const F = 8 // # house front wall plane z
  const stucco: Tones = { top: '#F2C8A4', front: '#E8B48E', side: '#C8906E' }
  const terr: Tones = { top: '#C8553E', front: '#A8432F', side: '#8A3526' }
  const pf: Tones = { top: '#D9B48E', front: '#B8906A', side: '#9C7654' }
  const Wrap = ({ children }: { children: React.ReactNode }) => svg ? <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>{children}</svg> : <g>{children}</g>
  return (
    <Wrap>
      <defs>
        <linearGradient id="o2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2E2862" /><stop offset="45%" stopColor="#9A4E86" /><stop offset="75%" stopColor="#F28C64" /><stop offset="100%" stopColor="#FFC67E" /></linearGradient>
        <linearGradient id="o2-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE2AE" /><stop offset="100%" stopColor="#F0A060" /></linearGradient>
      </defs>
      <rect width={SW} height={SH} fill="url(#o2-sky)" />
      {/* ---------- far: neighbour roofline, palms against the sunset, a power line */}
      <Poly c={c} v={[[-14, -2.2, 26], [-6, -3.4, 26], [2, -2.4, 26], [8, -3.0, 26], [16, -2.2, 26], [16, 0, 26], [-14, 0, 26]]} fill="#5A3A6A" />
      {[[6.5, 18], [9.5, 15]].map(([px, pz], k) => (
        <At key={k} c={c} p={[px, 0, pz]}>
          <path d="M0 0 Q-20 -300 30 -720" stroke="#3A2448" strokeWidth={26} fill="none" />
          {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M30 -720 q${Math.cos((a * Math.PI) / 180) * 160} ${-60 + Math.abs(a - 30) * 1.4} ${Math.cos((a * Math.PI) / 180) * 300} ${90}`} stroke="#3A2448" strokeWidth={22} fill="none" strokeLinecap="round" />)}
        </At>))}
      <Line c={c} a={[-10, -5.2, 20]} b={[14, -4.8, 12]} w={3} col="#2A1A36" />
      {/* ---------- lawn + street + kerb */}
      <Poly c={c} v={[[-5, 0, 5.0], [16, 0, 5.0], [16, 0, 26], [-5, 0, 26]]} fill="#5E8A4A" />
      <rect x={0} y={pj(c, [0, 0, 5.0])[1]} width={SW} height={SH} fill="#5E8A4A" />
      <Poly c={c} v={[[3.0, 0, 5.2], [9, 0, 5.2], [9, 0, 26], [3.0, 0, 26]]} fill="#4A4A58" />
      <Line c={c} a={[3.0, -0.01, 5.2]} b={[3.0, -0.01, 26]} w={6} col="#C8C0B0" />
      {/* # the delivery car at the kerb: body, cabin, wheels, plain red roof topper (no brand), headlights */}
      <Box c={c} b={[4.0, -1.0, 9.0, 5.7, -0.35, 13.2]} t={{ top: '#5A6488', front: '#4A5478', side: '#3A4262' }} />
      <Box c={c} b={[4.15, -1.55, 10.0, 5.55, -1.0, 12.2]} t={{ top: '#5A6488', front: '#8FB0D8', side: '#7A9AC4' }} />
      <Box c={c} b={[4.6, -1.8, 10.7, 5.1, -1.55, 11.5]} t={{ top: '#E8574A', front: '#C8352B', side: '#A82A22' }} />
      {[[4.0, 9.8], [4.0, 12.4]].map(([wx, wz], k) => { const q = pj(c, [wx, -0.32, wz]); const r = (c.f / q[2]) * 0.32; return <circle key={k} cx={q[0]} cy={q[1]} r={r} fill="#1A1A22" {...S} /> })}
      {(() => { const q = pj(c, [4.3, -0.75, 9.0]); return <g><circle cx={q[0]} cy={q[1]} r={9} fill="#FFF6D0" {...S} /><LightPool id="o2-hl" x={q[0] - 40} y={q[1] + 30} rx={170} ry={60} color="#FFF6D0" o={0.5} /></g> })()}
      {/* ---------- the house: wall, lit window, open door with warm hall, porch roof on posts */}
      <Poly c={c} v={[[-7, -3.4, F], [1.8, -3.4, F], [1.8, 0, F], [-7, 0, F]]} fill={stucco.front} />
      <Poly c={c} v={[[1.8, -3.4, F], [1.8, -3.4, F + 6], [1.8, 0, F + 6], [1.8, 0, F]]} fill={stucco.side} />
      {/* # window with warm blinds */}
      <Poly c={c} v={[[-3.6, -2.3, F - 0.01], [-2.2, -2.3, F - 0.01], [-2.2, -1.0, F - 0.01], [-3.6, -1.0, F - 0.01]]} fill="#FFD48E" />
      {Array.from({ length: 6 }, (_, k) => <Line key={k} c={c} a={[-3.6, -2.15 + k * 0.2, F - 0.02]} b={[-2.2, -2.15 + k * 0.2, F - 0.02]} w={3} col="#E0A060" />)}
      <Poly c={c} v={[[-3.6, -2.3, F - 0.02], [-2.2, -2.3, F - 0.02], [-2.2, -1.0, F - 0.02], [-3.6, -1.0, F - 0.02]]} fill="none" stroke="#F6EAD6" />
      {/* # doorway: warm hall beyond, a lamp and a picture on the far wall */}
      <Poly c={c} v={[[-1.4, -2.3, F - 0.01], [-0.4, -2.3, F - 0.01], [-0.4, -0.25, F - 0.01], [-1.4, -0.25, F - 0.01]]} fill="url(#o2-in)" />
      <Poly c={c} v={[[-1.2, -1.85, F + 1.5], [-0.75, -1.85, F + 1.5], [-0.75, -1.45, F + 1.5], [-1.2, -1.45, F + 1.5]]} fill="#6A8AB0" />
      {(() => { const q = pj(c, [-0.6, -1.5, F + 1.4]); return <LightPool id="o2-hall" x={q[0]} y={q[1]} rx={150} ry={150} color="#FFF4D0" o={0.7} /> })()}
      {/* # the door swung open into the hall */}
      <Poly c={c} v={[[-1.4, -2.3, F], [-1.32, -2.3, F + 0.85], [-1.32, -0.25, F + 0.85], [-1.4, -0.25, F]]} fill="#8A3E30" />
      <Poly c={c} v={[[-1.42, -2.34, F - 0.02], [-0.38, -2.34, F - 0.02], [-0.38, -0.25, F - 0.02], [-1.42, -0.25, F - 0.02]]} fill="none" stroke="#F6EAD6" />
      {/* # porch light by the door */}
      <Box c={c} b={[-0.22, -1.75, F - 0.12, -0.08, -1.5, F]} t={{ top: '#3A2A22', front: '#FFF1C0', side: '#E8D090' }} />
      {(() => { const q = pj(c, [-0.15, -1.62, F - 0.1]); return <g><LightPool id="o2-porch" x={q[0]} y={q[1]} rx={380} ry={380} color="#FFD58A" o={0.5} />
        {[[30, -40], [-26, -60], [52, 10]].map(([dx, dy], k) => <circle key={k} cx={q[0] + dx} cy={q[1] + dy} r={3} fill={INK} />)}</g> })()}
      {/* # porch slab + two steps + posts + roof with terracotta edge */}
      <Box c={c} b={[-4, -0.25, 5.6, 1.8, 0, F]} t={pf} />
      <Box c={c} b={[-1.6, -0.13, 5.15, 0.4, 0, 5.6]} t={pf} />
      <Box c={c} b={[1.45, -2.75, 5.75, 1.65, -0.25, 5.95]} t={{ top: '#F6EAD6', front: '#EADCC4', side: '#C8B898' }} />
      <Box c={c} b={[-4, -3.0, 5.5, 1.85, -2.75, F]} t={terr} />
      {/* ---------- the hand-over: Laszlo in the doorway, the driver on the porch, two pizza boxes between them */}
      <At c={c} p={[-0.95, -0.25, 7.55]}><Stand lk={LASZLO} mood={lMood} arms={give > 0.2 ? 'reach' : 'rest'} /></At>
      <At c={c} p={[0.45, -0.25, 7.15]} flip><Stand lk={DRIVER} mood="smile" arms="carry" /></At>
      <g transform={`translate(${-(give - 0.5) * 60} 0)`}><Box c={c} b={[-0.42, -1.33, 7.1, 0.05, -1.26, 7.62]} t={{ top: '#F4EAD6', front: '#D8C8A6', side: '#C4B290' }} />
      <Box c={c} b={[-0.42, -1.4, 7.1, 0.05, -1.33, 7.62]} t={{ top: '#F4EAD6', front: '#D8C8A6', side: '#C4B290' }} />
      <Line c={c} a={[-0.35, -1.405, 7.36]} b={[-0.02, -1.405, 7.36]} w={5} col="#C8352B" />
      {(() => { const q = pj(c, [-0.2, -1.45, 7.36]); return <path d={`M${q[0] - 10} ${q[1]} q-14 -40 4 -70 q16 -26 2 -56 M${q[0] + 18} ${q[1]} q12 -36 -4 -64`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" /> })()}</g>
      {/* ---------- foreground, out of focus: hibiscus bush + mailbox */}
      <Soft id="o2-fg" blur={14}>
        <path d="M-60 1960 Q-40 1580 160 1560 Q320 1560 360 1780 Q370 1900 320 1960 Z" fill="#2E5434" stroke={INK} strokeWidth={8} />
        {[[60, 1660], [190, 1620], [270, 1740], [110, 1790]].map(([fx, fy], k) => <circle key={k} cx={fx} cy={fy} r={36} fill="#EC4A64" stroke={INK} strokeWidth={6} />)}
        <rect x={900} y={1480} width={40} height={460} fill="#6A4A2E" stroke={INK} strokeWidth={8} />
        <path d="M840 1380 L1000 1380 L1000 1490 L840 1490 Z" fill="#3A5AA0" stroke={INK} strokeWidth={8} />
      </Soft>
      <Grade id="o2-grade" tint="#FF7A5A" tintO={0.1} vig={0.5} top="#5A3A8A" />
    </Wrap>
  )
}

// ============================================================ SHOT 3 — inside the PC: the guessing machine (3D circuit world)
export const INSIDE_CAM: Cam = { x: 0, y: -1.6, z: -0.5, yaw: 0, pitch: 0.06, f: 950, cx: 540, cy: 820 }
// # crate: 0..1 the block drops into the hopper; digits: the number on the counter; cards: how many wrong codes are out; gold: 0..1 the winning card; svg wraps for a still
export type InsideProps = { cam?: Cam; crate?: number; digits?: string; cards?: number; gold?: number; slot?: number; svg?: boolean; zeros?: number; turn?: number; plate?: number; lit?: number }
export const Inside: React.FC<InsideProps> = ({ cam, crate = 1, digits = '4183920', cards = 5, gold = 1, slot = 1, svg = true, zeros = 1, turn = 0, plate = 1 }) => {
  const c: Cam = cam ?? INSIDE_CAM
  const capT: Tones = { top: '#A8C0F4', front: '#4A6AC0', side: '#2A3E80' }
  const steel: Tones = { top: '#C8D6DE', front: '#9AAEB8', side: '#6E828C' }
  const brass: Tones = { top: '#F4C870', front: '#D9A04A', side: '#A87432' }
  const codes = ['8f3a91c7e2b4', 'c41d0e9a77f2', '5b2e8810d4ac', 'e09f3c6b1a58', '1a7cc4f09e3d']
  const Card: React.FC<{ x: number; y: number; r: number; s?: number; txt: string; gold?: boolean }> = ({ x, y, r, s = 1, txt, gold }) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {gold && <LightPool id="i2-gold" x={0} y={0} rx={330} ry={200} color="#FFE6A0" o={0.6} />}
      <rect x={-130} y={-40} width={260} height={80} rx={12} fill={gold ? '#FFD45A' : '#F4EEDC'} {...S} />
      <text x={0} y={12} fontSize={32} fontFamily="Courier New, monospace" fontWeight={700} textAnchor="middle" fill={gold ? '#3A2408' : '#6A5A4A'}>
        {gold ? <><tspan fill="#B4280E">0000000</tspan>a3f9</> : txt}</text>
    </g>
  )
  const Wrap = ({ children }: { children: React.ReactNode }) => svg ? <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>{children}</svg> : <g>{children}</g>
  const dropY = (1 - crate) * -2.2
  return (
    <Wrap>
      <defs><linearGradient id="i2-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A2228" /><stop offset="100%" stopColor="#12403A" /></linearGradient></defs>
      <rect width={SW} height={SH} fill="url(#i2-bg)" />
      {/* ---------- the circuit-board floor with glowing traces running to the machine */}
      <rect x={0} y={pj(c, [0, 0, 30])[1]} width={SW} height={SH} fill="#1E6A4A" />
      {Array.from({ length: 19 }, (_, k) => <Line key={`a${k}`} c={c} a={[-9 + k, -0.002, 0.6]} b={[-9 + k, -0.002, 30]} w={2.5} col="#3FD08A" />)}
      {Array.from({ length: 16 }, (_, k) => <Line key={`b${k}`} c={c} a={[-9, -0.002, 0.8 + k * 1.8]} b={[9, -0.002, 0.8 + k * 1.8]} w={2.5} col="#3FD08A" />)}
      {/* # the PC case lid overhead with a giant cooling fan, glowing */}
      <Poly c={c} v={[[-9, -6.5, 1.5], [9, -6.5, 1.5], [9, -6.5, 22], [-9, -6.5, 22]]} fill="#16303A" />
      {(() => { const q = pj(c, [0, -6.4, 11]); const R = (c.f / q[2]) * 3.2
        return <g transform={`translate(${q[0]} ${q[1]}) scale(1 0.45)`}>
          <circle r={R * 1.08} fill="#22404A" {...S} /><LightPool id="i2-fan" x={0} y={0} rx={R} ry={R} color="#5AE0C0" o={0.35} />
          {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M0 0 Q${R * 0.5} ${-R * 0.25} ${R * 0.95} ${-R * 0.05} Q${R * 0.6} ${R * 0.2} 0 0 Z`} fill="#2E5A64" {...S} transform={`rotate(${k * (360 / 7)})`} />)}
          <circle r={R * 0.2} fill="#3A7080" {...S} /></g> })()}
      {/* # cables hanging from the lid down to the board */}
      {[[-3.6, 9], [3.8, 10]].map(([hx, hz], k) => <Line key={k} c={c} a={[hx, -6.4, hz]} b={[hx + (k ? -0.6 : 0.6), -2.6, hz - 1]} w={14} col="#C83A2E" />)}
      {[[-3, 3], [2.5, 4.2]].map(([px, pz], k) => { const q = pj(c, [px, -0.02, pz]); return <g key={k}><circle cx={q[0]} cy={q[1]} r={14} fill="#C8FFE6" {...S} /><LightPool id={`i2-p${k}`} x={q[0]} y={q[1]} rx={70} ry={40} color="#7DFFC0" o={0.7} /></g> })}
      {/* ---------- far: RAM sticks like a skyline */}
      {[-6, -4.6, 4.2, 5.6].map((rx, k) => <Box key={k} c={c} b={[rx, -3.2 + (k % 2) * 0.5, 16, rx + 0.5, 0, 16.3]} t={{ top: '#2A8A5A', front: '#1A6A44', side: '#145236' }} />)}
      {/* ---------- capacitors standing on the board */}
      <Cyl c={c} x={-2.6} z={8.5} r={0.55} y0={-2.2} y1={0} t={capT} />
      <Cyl c={c} x={3.0} z={9.5} r={0.6} y0={-2.5} y1={0} t={capT} />
      <Cyl c={c} x={-1.6} z={5.8} r={0.32} y0={-1.1} y1={0} t={capT} />
      {/* ---------- THE GUESSING MACHINE: steel body, brass hopper, the block crate of payment slips on top */}
      <Box c={c} b={[-1.2, -2.3, 6.5, 1.2, 0, 8.0]} t={steel} />
      <Poly c={c} v={[[-0.9, -2.3, 6.7], [0.9, -2.3, 6.7], [0.6, -2.9, 6.9], [-0.6, -2.9, 6.9]]} fill={brass.front} />
      <Box c={c} b={[-0.6, -3.5 + dropY, 6.9, 0.6, -2.9 + dropY, 7.7]} t={{ top: '#D18D52', front: '#B9763F', side: '#94592C' }} />
      {[-0.3, 0.05, 0.4].map((sx, k) => <Line key={k} c={c} a={[sx, -3.5 + dropY, 6.89]} b={[sx, -2.9 + dropY, 6.89]} w={3} col="#7A4A2C" />)}
      {[[-0.4, 7.1, -8], [-0.05, 7.2, 6], [0.3, 7.0, -3]].map(([sx, sz, r], k) => { const q = pj(c, [sx, -3.62 + dropY, sz]); const sc = c.f / q[2] / 100
        return <g key={k} transform={`translate(${q[0]} ${q[1]}) rotate(${r}) scale(${sc})`}><rect x={-12} y={-16} width={24} height={30} fill="#F6F0DE" {...S} /><path d="M-7 -8 L7 -8 M-7 -2 L5 -2 M-7 4 L6 4" stroke="#9A9280" strokeWidth={2} /></g> })}
      {/* # the number counter: odometer drums on the front face (the number it keeps changing) */}
      {(() => { const a = pj(c, [-0.85, -2.0, 6.49]), b = pj(c, [0.85, -1.55, 6.49]); const w = b[0] - a[0], h = b[1] - a[1]
        return <g><rect x={a[0]} y={a[1]} width={w} height={h} rx={10} fill="#1A2228" {...S} />
          {digits.split('').map((d, k) => <g key={k}><rect x={a[0] + 10 + k * ((w - 20) / 7)} y={a[1] + 8} width={(w - 20) / 7 - 6} height={h - 16} rx={4} fill="#F2EAD4" {...S} />
            <text x={a[0] + 10 + k * ((w - 20) / 7) + ((w - 20) / 7 - 6) / 2} y={a[1] + h / 2 + 15} fontSize={42} fontWeight={700} fontFamily="Courier New, monospace" textAnchor="middle" fill="#1A1A1A">{d}</text></g>)}</g> })()}
      {/* # gears on the front, output slot glowing */}
      {[[-0.6, -1.05, 0.26, 10], [0.15, -1.15, 0.18, 8], [0.7, -0.95, 0.24, 10]].map(([gx, gy, gr, n], k) => { const q = pj(c, [gx, gy, 6.49]); const R = (c.f / q[2]) * gr
        return <g key={k} transform={`translate(${q[0]} ${q[1]}) rotate(${k * 14 + turn * (k % 2 ? -1 : 1)})`}>
          {Array.from({ length: n }, (_, j) => <rect key={j} x={-R * 0.16} y={-R - 12} width={R * 0.32} height={24} fill={brass.front} {...S} transform={`rotate(${(360 / n) * j})`} />)}
          <circle r={R} fill={brass.front} {...S} /><circle r={R * 0.4} fill={brass.side} {...S} /></g> })}
      <Poly c={c} v={[[-0.7, -0.5, 6.49], [0.7, -0.5, 6.49], [0.7, -0.35, 6.49], [-0.7, -0.35, 6.49]]} fill={slot > 0.5 ? '#FFB43A' : '#5A3A1A'} />
      {/* # the machine's brass nameplate: SHA-256 (lights on its name) */}
      {(() => { const a = pj(c, [-0.55, -2.25, 6.49]), b = pj(c, [0.55, -2.05, 6.49]); return <g><rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={8} fill={plate > 0.5 ? '#F4C870' : '#A87432'} {...S} />
        <text x={(a[0] + b[0]) / 2} y={b[1] - 8} fontSize={(b[1] - a[1]) * 0.7} fontWeight={900} fontFamily="Courier New, monospace" textAnchor="middle" fill="#3A2408">SHA-256</text>
        {plate > 0 && <LightPool id="i2-plate" x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2} rx={180} ry={60} color="#FFE6A0" o={0.5 * plate} />}</g> })()}
      {(() => { const q = pj(c, [0, -0.42, 6.48]); return <LightPool id="i2-slot" x={q[0]} y={q[1]} rx={260} ry={80} color="#FFB43A" o={0.6} /> })()}
      {/* # thick power cable with a spark */}
      {(() => { const a = pj(c, [-4.5, 0, 6.5]), b = pj(c, [-1.2, -0.6, 7.0]); return <g><path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${a[1] - 10} ${b[0]} ${b[1]}`} stroke={INK} strokeWidth={30} fill="none" /><path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${a[1] - 10} ${b[0]} ${b[1]}`} stroke="#3A3A44" strokeWidth={22} fill="none" />
        <path d={`M${b[0] - 10} ${b[1] - 20} l-18 -26 l22 -2 l-16 -30`} stroke="#C8FFF0" strokeWidth={6} fill="none" strokeLinejoin="round" /></g> })()}
      {/* ---------- code cards flying out of the slot (wrong guesses), crumpled ones on the board */}
      {codes.slice(0, cards).map((t, k) => { const u = (k + 1) / (codes.length + 1); const side = k % 2 ? 1 : -1
        return <Card key={k} x={540 + side * (180 + u * 200)} y={1000 - Math.sin(u * Math.PI) * 360 + u * 160} r={side * (12 + k * 5)} s={0.85} txt={t} /> })}
      {[[-2.2, 4.2], [-1.7, 3.6], [-2.6, 3.4], [2.0, 3.8], [2.6, 4.4], [1.4, 3.3]].map(([px, pz], k) => { const q = pj(c, [px, -0.05, pz]); const R = (c.f / q[2]) * 0.16
        return <path key={k} d={`M${q[0] - R} ${q[1]} Q${q[0] - R * 0.6} ${q[1] - R} ${q[0]} ${q[1] - R * 0.9} Q${q[0] + R} ${q[1] - R * 0.7} ${q[0] + R * 0.9} ${q[1]} Q${q[0] + R * 0.4} ${q[1] + R * 0.6} ${q[0] - R * 0.3} ${q[1] + R * 0.5} Z`} fill="#F4EEDC" {...S} /> })}
      {/* ---------- THE WINNER: a golden card whose code starts with a row of zeros, flying at the camera */}
      {gold > 0 && <g opacity={Math.min(1, gold * 2)} transform={`translate(${560} ${1180 + (1 - gold) * -260}) scale(${0.5 + gold * 0.5}) translate(-560 -1180)`}><Card x={560} y={1180} r={-5} s={1.55} txt="" gold /></g>}
      {/* ---------- foreground, out of focus: a heatsink's fins */}
      <Soft id="i2-fg" blur={14}>
        {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-30 + k * 40} y={1350 - k * 14} width={22} height={700} fill="#8A9CA6" stroke={INK} strokeWidth={6} />)}
      </Soft>
      <Grade id="i2-grade" tint="#3AE0A0" tintO={0.08} vig={0.55} />
    </Wrap>
  )
}

export const PizzaToon: React.FC<{ shot: string }> = ({ shot }) =>
  shot === 'door' ? <Door /> : shot === 'inside' ? <Inside /> : <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}><Desk /></svg>
