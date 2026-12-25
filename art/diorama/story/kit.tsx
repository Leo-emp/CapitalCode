// ============================================================
// STORY KIT — shared tools for animated story Shorts (2026-11-19,
// spec docs/superpowers/specs/2026-11-19-capitalcode-story-shorts-design.md).
// Cinematic building blocks on the tall canvas (1080×1920):
//   Shot     a camera window into a bigger set (eased moves, no drift)
//   act      a character's pose track (springs between keys, optional loop)
//   Cast     one of our HD cast, acting a track, with a contact shadow
//   LightPool / Rays / Haze / Grade   motivated light + colour grade
//   Soft     an out-of-focus foreground layer (depth)
//   Pill     a small top label for a time or key number
//   Plate / Food   story props
// House rules: backgrounds never loop (things move only from a cue),
// characters mostly full-body, captions band y 1290–1490 kept clear.
// ============================================================
import React from 'react'
import { spring } from 'remotion'
import { Actor, heldPoint, STANDING_PX } from '../../rig/Actor'
import { HD_SKELETON } from '../../rig/hd/CharacterHD'
import { footDrop, getPose, mixPose, type ExpressionId, type Pose } from '../../rig/pose'
import { walkPose } from '../../motion/walk'
import { clamp01, easeInOut, easeOut, lerp, on, span } from '../kit'

export const SW = 1080, SH = 1920
export const FLOOR = 1560   // # where feet stand in most sets
export const HERO_S = 1.3   // # owner-approved hero size (buffet test v4)

// ------------------------------------------------------------ camera
export type CamKey = [at: number, x: number, y: number, zoom: number]
// # eased move from key to key (each move takes `move` frames); clamped so the set's edges never show
export const camAt = (f: number, keys: CamKey[], move = 28) => {
  let [, x, y, z] = keys[0]
  for (const [at, kx, ky, kz] of keys.slice(1)) {
    if (f < at) break
    const t = easeInOut(span(f, at, at + move))
    x = lerp(x, kx, t); y = lerp(y, ky, t); z = lerp(z, kz, t)
  }
  return { x, y, z }
}
// # the set is drawn in its own world (ww × wh); the camera shows a 1080×1920 window of it
export const Shot: React.FC<{ cam: { x: number; y: number; z: number }; ww?: number; wh?: number; children: React.ReactNode }> = ({ cam, ww = SW, wh = SH, children }) => {
  const vw = SW / cam.z, vh = SH / cam.z
  const x = Math.max(vw / 2, Math.min(ww - vw / 2, cam.x)), y = Math.max(vh / 2, Math.min(wh - vh / 2, cam.y))
  return <g transform={`translate(${SW / 2} ${SH / 2}) scale(${cam.z}) translate(${-x} ${-y})`}>{children}</g>
}
// # which shot of a piece is on screen: the last cut whose cue has passed
export const cut = <T extends string>(f: number, cuts: [number, T][]): T => {
  let cur = cuts[0][1]
  for (const [at, id] of cuts) if (f >= at) cur = id
  return cur
}

// ------------------------------------------------------------ acting
export type Key = [at: number, pose: string | Pose, face?: ExpressionId, loop?: string | Pose, period?: number]
const asPose = (p: string | Pose, face?: ExpressionId): Pose => {
  const b = typeof p === 'string' ? getPose(p) : p
  return face ? { ...b, expression: face } : b
}
// # pose at frame f: springs from key to key; a key with `loop` rocks between pose and loop pose
export const act = (f: number, keys: Key[]): Pose => {
  let cur = asPose(keys[0][1], keys[0][2])
  for (const k of keys.slice(1)) {
    if (f < k[0]) break
    cur = mixPose(cur, asPose(k[1], k[2]), spring({ frame: f - k[0], fps: 30, config: { damping: 15, stiffness: 130 } }))
  }
  const last = [...keys].reverse().find((k) => k[0] <= f)
  if (last?.[3]) {
    const phase = (f - last[0]) / (last[4] ?? 16)
    const m = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2)
    cur = mixPose(cur, mixPose(asPose(last[1], last[2]), asPose(last[3], last[2]), m), on(f, last[0], 10))
  }
  return cur
}
// # a walk from x0 to x1 between frames a and b (legs cycle while moving, settle to `end` pose after)
export const walking = (f: number, a: number, b: number, x0: number, x1: number, face: ExpressionId = 'neutral') => {
  const t = span(f, a, b)
  const x = lerp(x0, x1, easeInOut(t))
  const moving = f >= a && f < b
  return { x, pose: moving ? { ...walkPose(f - a), expression: face } : null, flip: x1 < x0 }
}

export type At = { x: number; y: number; scale: number }
const BASE = STANDING_PX / (footDrop(getPose('idle'), HD_SKELETON) + 204)
// # scene points on a posed character: face centre and head top (for camera aims, hats, bubbles)
export const faceOf = (p: Pose, a: At) => ({ x: a.x + 8 * BASE * a.scale, y: a.y + (-footDrop(p, HD_SKELETON) + p.bob - 83) * BASE * a.scale })
export const headTopOf = (p: Pose, a: At) => ({ x: a.x + 4 * BASE * a.scale, y: a.y + (-footDrop(p, HD_SKELETON) + p.bob - 204) * BASE * a.scale })
export const handOf = (p: Pose, a: At, flip = false) => heldPoint(p, a, flip)

// # one of our HD cast with a soft contact shadow under the feet
export const Cast: React.FC<{ who: string; pose: Pose; at: At; f: number; flip?: boolean; o?: number; seed?: number; shadow?: boolean }> = ({ who, pose, at, f, flip, o = 1, seed = 3, shadow = true }) => (
  <g opacity={o}>
    {shadow && <ellipse cx={at.x} cy={at.y + 6} rx={120 * at.scale} ry={22 * at.scale} fill="#000" opacity={0.22} />}
    <Actor who={who} pose={pose} x={at.x} y={at.y} scale={at.scale} frame={f} flip={flip} life={seed} />
  </g>
)

// # custom acting poses the stories need
const I = getPose('idle')
export const POSE_X = {
  // # fork / food to the mouth while standing, and back down at the plate
  biteUp: { ...I, head: 4, expression: 'neutral', r: { sh: 20, el: 149, up: 0.85, fo: 1.22, hand: 'hold' }, l: { sh: -18, el: -72, up: 0.92, fo: 0.8, hand: 'hold' } } as Pose,
  biteDown: { ...I, head: 8, expression: 'smiling', r: { sh: -6, el: 70, up: 0.9, fo: 0.62, hand: 'hold' }, l: { sh: -18, el: -72, up: 0.92, fo: 0.8, hand: 'hold' } } as Pose,
  // # both hands rubbing together at the chest (a plan)
  rubA: { ...I, head: 4, expression: 'smug', r: { sh: 6, el: 104, up: 0.86, fo: 0.7, hand: 'open' }, l: { sh: -6, el: -104, up: 0.86, fo: 0.7, hand: 'open' } } as Pose,
  rubB: { ...I, head: 4, expression: 'smug', r: { sh: -2, el: 114, up: 0.86, fo: 0.66, hand: 'open' }, l: { sh: 2, el: -114, up: 0.86, fo: 0.66, hand: 'open' } } as Pose,
  // # holding the stomach (hungry / too full)
  belly: { ...I, head: 8, expression: 'worried', r: { sh: 4, el: 88, up: 0.88, fo: 0.62, hand: 'open' }, l: { sh: -4, el: -88, up: 0.88, fo: 0.62, hand: 'open' } } as Pose,
  // # seated, eating (fork up / down)
  sitBiteUp: { ...getPose('sit'), head: 4, expression: 'neutral', r: { sh: 20, el: 149, up: 0.85, fo: 1.22, hand: 'hold' } } as Pose,
  sitBiteDown: { ...getPose('sit'), head: 10, expression: 'smiling', r: { sh: -10, el: 60, up: 0.9, fo: 0.6, hand: 'hold' } } as Pose,
  // # seated, slumped back, too full
  sitFull: { ...getPose('sit'), head: -6, lean: -4, expression: 'worried', r: { sh: 4, el: 88, up: 0.88, fo: 0.62, hand: 'open' }, l: { sh: -4, el: -88, up: 0.88, fo: 0.62, hand: 'open' } } as Pose,
  // # seated, sipping a cup
  sitSip: { ...getPose('sit'), head: 2, expression: 'neutral', r: { sh: 20, el: 140, up: 0.85, fo: 1.12, hand: 'hold' } } as Pose,
}

// ------------------------------------------------------------ light, depth, grade
// # a pool of light on the floor/wall under a lamp (motivated light)
export const LightPool: React.FC<{ id: string; x: number; y: number; rx: number; ry: number; color?: string; o?: number }> = ({ id, x, y, rx, ry, color = '#FFE2A8', o = 0.45 }) => (
  <g><defs><radialGradient id={`${id}-lp`}><stop offset="0%" stopColor={color} stopOpacity={o} /><stop offset="100%" stopColor={color} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id}-lp)`} /></g>
)
// # a cone of light from a lamp down to the floor
export const Cone: React.FC<{ id: string; x: number; y0: number; y1: number; w0: number; w1: number; color?: string; o?: number }> = ({ id, x, y0, y1, w0, w1, color = '#FFE2A8', o = 0.35 }) => (
  <g><defs><linearGradient id={`${id}-cn`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={o} /><stop offset="100%" stopColor={color} stopOpacity={0} /></linearGradient></defs>
    <polygon points={`${x - w0 / 2},${y0} ${x + w0 / 2},${y0} ${x + w1 / 2},${y1} ${x - w1 / 2},${y1}`} fill={`url(#${id}-cn)`} /></g>
)
// # light rays through a window (static)
export const Rays: React.FC<{ id: string; x: number; y: number; angle?: number; len?: number; n?: number; color?: string; o?: number }> = ({ id, x, y, angle = 28, len = 1400, n = 4, color = '#FFF1C8', o = 0.16 }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <defs><linearGradient id={`${id}-ry`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={o} /><stop offset="100%" stopColor={color} stopOpacity={0} /></linearGradient></defs>
    {Array.from({ length: n }, (_, k) => <polygon key={k} points={`${k * 90},0 ${k * 90 + 50},0 ${k * 90 + 160},${len} ${k * 90 + 60},${len}`} fill={`url(#${id}-ry)`} />)}
  </g>
)
// # soft out-of-focus foreground layer (depth of field)
export const Soft: React.FC<{ id: string; blur?: number; o?: number; children: React.ReactNode }> = ({ id, blur = 14, o = 1, children }) => (
  <g opacity={o}><defs><filter id={`${id}-sf`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={blur} /></filter></defs>
    <g filter={`url(#${id}-sf)`}>{children}</g></g>
)
// # the colour grade + vignette laid over the whole frame (screen space)
export const Grade: React.FC<{ id: string; tint?: string; tintO?: number; vig?: number; top?: string }> = ({ id, tint = '#FFB86B', tintO = 0.1, vig = 0.55, top }) => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id={`${id}-vg`} cx="0.5" cy="0.45" r="0.78"><stop offset="58%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={vig} /></radialGradient>
      <linearGradient id={`${id}-tn`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top ?? tint} stopOpacity={tintO} /><stop offset="70%" stopColor={tint} stopOpacity={0} /></linearGradient>
    </defs>
    <rect width={SW} height={SH} fill={`url(#${id}-tn)`} />
    <rect width={SW} height={SH} fill={`url(#${id}-vg)`} />
  </g>
)
// # steam that rises from a cue and fades (never loops)
export const Steam: React.FC<{ f: number; at: number; x: number; y: number; s?: number }> = ({ f, at, x, y, s = 1 }) => {
  const t = span(f, at, at + 70)
  if (t <= 0 || t >= 1) return null
  return <g opacity={Math.sin(t * Math.PI) * 0.55} transform={`translate(${x} ${y - t * 90 * s}) scale(${s})`}>
    {[-26, 0, 26].map((dx, k) => <path key={k} d={`M${dx} 0 q-14 -30 0 -60 q14 -30 0 -60`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8 - k * 0.15} />)}
  </g>
}

// ------------------------------------------------------------ labels
// # small rounded label near the top (time, key number) — pops in on a cue
export const Pill: React.FC<{ f: number; at: number; text: string; x?: number; y?: number; color?: string; bg?: string; size?: number; until?: number }> = ({ f, at, text, x = 500, y = 270, color = '#2A1A10', bg = '#FFFFFF', size = 54, until }) => {
  const o = on(f, at, 8) * (until === undefined ? 1 : 1 - on(f, until, 8))
  if (o <= 0.01) return null
  const w = text.length * size * 0.56 + 70, s = 0.85 + 0.15 * easeOut(span(f, at, at + 10))
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.5} rx={size * 0.75} fill="#000" opacity={0.18} transform="translate(0 8)" />
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.5} rx={size * 0.75} fill={bg} />
      <text x={0} y={size * 0.2} textAnchor="middle" fill={color} style={{ font: `800 ${size}px "Inter"`, letterSpacing: 1 }}>{text}</text>
    </g>
  )
}
// # a little price tag on a string
export const Tag: React.FC<{ f: number; at: number; x: number; y: number; text: string; color?: string; ink?: string; s?: number }> = ({ f, at, x, y, text, color = '#FFF6D6', ink = '#2A1A10', s = 1 }) => {
  const o = on(f, at, 8)
  if (o <= 0.01) return null
  const w = text.length * 30 + 60
  return (
    <g opacity={o} transform={`translate(${x} ${y - 30 * (1 - o)}) scale(${s})`}>
      <path d={`M0 -70 L0 -30`} stroke="#8A6A3A" strokeWidth={3} />
      <path d={`M${-w / 2} -30 L${w / 2 - 20} -30 L${w / 2} 0 L${w / 2 - 20} 30 L${-w / 2} 30 Z`} fill={color} stroke="#8A6A3A" strokeWidth={3} />
      <circle cx={w / 2 - 30} cy={0} r={6} fill="#8A6A3A" />
      <text x={-12} y={14} textAnchor="middle" fill={ink} style={{ font: '800 40px "Inter"' }}>{text}</text>
    </g>
  )
}

// ------------------------------------------------------------ props
export type FoodKind = 'bread' | 'pasta' | 'rice' | 'potato' | 'chicken' | 'salad' | 'shrimp' | 'steak' | 'fries' | 'cake'
export const Food: React.FC<{ kind: FoodKind; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'bread' && <g><ellipse cx={0} cy={-18} rx={44} ry={26} fill="#C98A3E" /><ellipse cx={-6} cy={-24} rx={34} ry={16} fill="#E2A85A" />
      <path d="M-20 -30 Q-12 -18 -4 -30 M4 -32 Q12 -20 20 -32" stroke="#9A6224" strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
    {kind === 'pasta' && <g><ellipse cx={0} cy={-16} rx={50} ry={24} fill="#F2C14E" />
      {[-30, -14, 2, 18].map((dx) => <path key={dx} d={`M${dx - 10} -14 q6 -16 12 0 q6 16 12 0`} stroke="#D89A20" strokeWidth={4} fill="none" />)}
      <circle cx={-12} cy={-28} r={7} fill="#D9452B" /><circle cx={14} cy={-24} r={6} fill="#D9452B" /></g>}
    {kind === 'rice' && <g><path d="M-48 0 Q-44 -48 0 -50 Q44 -48 48 0 Z" fill="#FBF7EE" /><path d="M-30 -20 Q0 -38 30 -22" stroke="#DCD3BF" strokeWidth={4} fill="none" /></g>}
    {kind === 'potato' && <g>{[[-24, -10], [18, -12], [-2, -34]].map(([dx, dy], k) => <g key={k}><ellipse cx={dx} cy={dy} rx={28} ry={20} fill="#E8B04A" /><ellipse cx={dx - 6} cy={dy - 6} rx={12} ry={6} fill="#F6D27E" /></g>)}</g>}
    {kind === 'chicken' && <g><ellipse cx={-6} cy={-22} rx={38} ry={24} fill="#B5642A" /><ellipse cx={-12} cy={-28} rx={26} ry={12} fill="#D8873E" />
      <rect x={26} y={-30} width={30} height={12} rx={6} fill="#F3E6CF" /><circle cx={58} cy={-28} r={9} fill="#F3E6CF" /></g>}
    {kind === 'salad' && <g>{[[-28, -14, '#5DBB4C'], [0, -24, '#7DD35A'], [26, -12, '#4AA23E'], [-8, -8, '#9BE06E']].map(([dx, dy, c], k) =>
      <ellipse key={k} cx={dx as number} cy={dy as number} rx={24} ry={14} fill={c as string} transform={`rotate(${k * 25 - 30} ${dx} ${dy})`} />)}<circle cx={10} cy={-20} r={7} fill="#E8453C" /></g>}
    {kind === 'shrimp' && <g>{[-22, 22].map((dx) => <path key={dx} d={`M${dx - 24} -8 C${dx - 28} -40 ${dx + 22} -44 ${dx + 28} -16 C${dx + 20} -28 ${dx - 6} -28 ${dx - 12} -8 Z`} fill="#FF8A6A" />)}</g>}
    {kind === 'steak' && <g><path d="M-52 -10 C-56 -44 -10 -52 22 -44 C56 -36 58 -6 34 2 C6 10 -40 10 -52 -10 Z" fill="#8A3A22" />
      <path d="M-30 -30 C-10 -40 20 -38 36 -28" stroke="#C26A4A" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-36 -16 L30 -16" stroke="#5A2010" strokeWidth={4} opacity={0.5} /></g>}
    {kind === 'fries' && <g><path d="M-30 0 L-36 -44 L36 -44 L30 0 Z" fill="#E5484D" />{[-24, -12, 0, 12, 24].map((dx) => <rect key={dx} x={dx - 4} y={-76} width={9} height={40} rx={3} fill="#F6C84B" />)}</g>}
    {kind === 'cake' && <g><path d="M-40 0 L-40 -40 L40 -40 L40 0 Z" fill="#F7B6C8" /><rect x={-40} y={-50} width={80} height={14} rx={6} fill="#FFFFFF" /><circle cx={0} cy={-58} r={9} fill="#E5484D" /></g>}
  </g>
)
// # a white plate seen slightly from above
export const Plate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={80} ry={20} fill="#000" opacity={0.16} />
    <ellipse cx={0} cy={0} rx={78} ry={22} fill="#F7F9FC" /><ellipse cx={0} cy={-2} rx={54} ry={13} fill="#E4EAF2" />
    <path d="M-72 4 Q0 26 72 4" stroke="#C7D2E0" strokeWidth={3} fill="none" />
  </g>
)
// # a pile of food on a plate: items stack up as `n` grows (fractional n = the next item dropping in)
export const Pile: React.FC<{ x: number; y: number; items: FoodKind[]; n: number; s?: number }> = ({ x, y, items, n, s = 1 }) => (
  <g>
    <Plate x={x} y={y} s={s} />
    {items.slice(0, Math.ceil(n)).map((k, i) => {
      const drop = i + 1 > n ? (1 - (n - i)) * 220 : 0 // # the newest item falls in
      return <Food key={i} kind={k} x={x + (i % 2 ? 16 : -14) * s} y={y - 6 * s - i * 34 * s - drop} s={1.15 * s} />
    })}
  </g>
)
// # 0→1 drop progress of item i when items arrive at frames `ats`
export const pileN = (f: number, ats: number[]) => ats.reduce((n, a) => n + clamp01((f - a) / 8), 0)

// # a hand-only close-up hand (our hero's skin + blue blazer sleeve), palm up under a plate or gripping
// # (x, y) = palm centre; rot in degrees (0 = forearm coming up from below); s = size
export const BigHand: React.FC<{ x: number; y: number; rot?: number; s?: number; grip?: boolean; sleeve?: [string, string] }> = ({ x, y, rot = 0, s = 1, grip = false, sleeve = ['#2B8FE0', '#1A62B0'] }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* # forearm in the sleeve, shaded on one side */}
    <path d="M-54 60 L-66 520 L66 520 L50 60 Z" fill={sleeve[0]} /><path d="M14 60 L22 520 L66 520 L50 60 Z" fill={sleeve[1]} />
    <rect x={-58} y={44} width={112} height={30} rx={10} fill="#EEF3FA" />
    {/* # palm, four fingers curling over, thumb */}
    <ellipse cx={0} cy={10} rx={56} ry={50} fill="#1E2F55" />
    {[-36, -12, 12, 36].map((dx, k) => <rect key={k} x={dx - 11} y={grip ? -58 : -78} width={22} height={grip ? 56 : 74} rx={11} fill={k % 2 ? '#22355E' : '#1E2F55'} />)}
    <rect x={-80} y={-20} width={22} height={62} rx={11} fill="#1E2F55" transform="rotate(-38 -69 11)" />
    <path d="M-30 -10 Q0 4 30 -10" stroke="#15213F" strokeWidth={4} fill="none" opacity={0.6} />
    <path d="M48 -20 Q60 10 48 44" stroke="#7FD0FF" strokeWidth={3} fill="none" opacity={0.5} />
  </g>
)
// # a crowd of simple background people (silhouettes) walking/standing, for depth and life
export const Crowd: React.FC<{ n: number; x0: number; x1: number; y: number; s?: number; colors?: string[]; o?: number }> = ({ n, x0, x1, y, s = 1, colors = ['#5A3A6A', '#3A5A7A', '#7A4A3A', '#4A6A4A'], o = 0.9 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => {
    const x = x0 + ((x1 - x0) * (k + 0.5)) / n, h = (0.85 + ((k * 37) % 30) / 100) * s, c = colors[k % colors.length]
    return <g key={k} transform={`translate(${x} ${y}) scale(${h})`}>
      <rect x={-34} y={-250} width={68} height={170} rx={30} fill={c} /><rect x={-28} y={-90} width={22} height={90} rx={10} fill={c} /><rect x={6} y={-90} width={22} height={90} rx={10} fill={c} />
      <circle cx={0} cy={-290} r={36} fill={c} />
    </g>
  })}</g>
)

// ------------------------------------------------------------ seating
// # a seated character's spot: seat height chosen so the fork-down hand rests just above the table top
export const seatAt = (x: number, tableTop: number, scale = HERO_S): At => {
  const h = heldPoint(POSE_X.sitBiteDown, { x, y: 0, scale })
  return { x, y: tableTop - 6 - h.y, scale }
}
// # a chair back behind a seated character
export const Chair: React.FC<{ x: number; top: number; s?: number; c?: [string, string] }> = ({ x, top, s = 1, c = ['#5A2A1A', '#7A3A22'] }) => (
  <g><rect x={x - 90 * s} y={top - 330 * s} width={180 * s} height={300 * s} rx={18 * s} fill={c[0]} />
    <rect x={x - 70 * s} y={top - 310 * s} width={140 * s} height={250 * s} rx={12 * s} fill={c[1]} /></g>
)
// # a dining table with a long cloth (legs hidden), seen from the front
export const DinerTable: React.FC<{ x: number; top: number; w?: number; cloth?: string; stripe?: string; bottom?: number }> = ({ x, top, w = 520, cloth = '#D9452B', stripe = '#F4F0E6', bottom = SH }) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={34} rx={8} fill="#F1E3C8" />
    <path d={`M${x - w / 2} ${top + 34} L${x + w / 2} ${top + 34} L${x + w / 2 - 10} ${bottom} L${x - w / 2 + 10} ${bottom} Z`} fill={cloth} />
    {Array.from({ length: Math.floor(w / 80) }, (_, i) => <rect key={i} x={x - w / 2 + 20 + i * 80} y={top + 34} width={40} height={bottom - top} fill={stripe} opacity={0.85} />)}
  </g>
)
// # a fork in a hand (tilted toward the mouth)
export const Fork: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = -35 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-4} y={-70} width={8} height={70} rx={3} fill="#D8E0EA" />
    {[-8, 0, 8].map((dx) => <rect key={dx} x={dx - 2} y={-92} width={4} height={24} fill="#D8E0EA" />)}
  </g>
)
// # a soda / coffee cup
export const Cup: React.FC<{ x: number; y: number; s?: number; kind?: 'soda' | 'coffee' }> = ({ x, y, s = 1, kind = 'soda' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'soda' ? <g><path d="M-34 -110 L34 -110 L26 0 L-26 0 Z" fill="#E5484D" /><rect x={-38} y={-120} width={76} height={14} rx={6} fill="#FFFFFF" />
      <rect x={6} y={-170} width={8} height={56} rx={3} fill="#FFFFFF" transform="rotate(10 10 -140)" /><path d="M-24 -70 Q0 -50 24 -70" stroke="#FFFFFF" strokeWidth={6} fill="none" /></g>
      : <g><path d="M-36 -70 L36 -70 L30 0 L-30 0 Z" fill="#FFFFFF" /><path d="M36 -56 Q62 -40 34 -18" stroke="#FFFFFF" strokeWidth={8} fill="none" /><ellipse cx={0} cy={-70} rx={36} ry={8} fill="#6A3A1E" /></g>}
  </g>
)
// # small diner icon for idea cards (head + shoulders), lit or dimmed
export const Diner: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = '#2B8FE0', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-46 40 Q-46 -10 0 -10 Q46 -10 46 40 Z" fill={c} /><circle cx={0} cy={-40} r={26} fill={c} />
  </g>
)
// # wallpaper: a still pattern of small motifs over a wall (texture so a set never reads as flat colour)
export const Wallpaper: React.FC<{ x?: number; y?: number; w?: number; h?: number; c?: string; o?: number; step?: number; kind?: 'diamond' | 'dot' | 'leaf' }> = ({ x = 0, y = 0, w = SW, h = 1330, c = '#FFFFFF', o = 0.22, step = 90, kind = 'diamond' }) => (
  <g opacity={o}>{Array.from({ length: Math.ceil(h / step) + 1 }, (_, r) => Array.from({ length: Math.ceil(w / step) + 1 }, (_, k) => {
    const cx = x + k * step + (r % 2) * (step / 2), cy = y + r * step
    if (cx > x + w || cy > y + h) return null
    return kind === 'dot' ? <circle key={`${r}-${k}`} cx={cx} cy={cy} r={step * 0.12} fill={c} />
      : kind === 'leaf' ? <path key={`${r}-${k}`} d={`M${cx} ${cy - 18} Q${cx + 14} ${cy} ${cx} ${cy + 18} Q${cx - 14} ${cy} ${cx} ${cy - 18} Z`} fill={c} />
      : <path key={`${r}-${k}`} d={`M${cx} ${cy - 16} L${cx + 12} ${cy} L${cx} ${cy + 16} L${cx - 12} ${cy} Z`} fill={c} />
  }))}</g>
)
// # wooden floor planks
export const Planks: React.FC<{ y: number; w?: number; a?: string; b?: string }> = ({ y, w = SW, a = '#C86A3A', b = '#A8552E' }) => (
  <g><rect x={0} y={y} width={w} height={SH - y} fill={a} />
    {Array.from({ length: Math.ceil((SH - y) / 60) }, (_, r) => <g key={r}><rect x={0} y={y + r * 60} width={w} height={4} fill={b} />
      {Array.from({ length: Math.ceil(w / 260) + 1 }, (_, k) => <rect key={k} x={k * 260 + (r % 2) * 130} y={y + r * 60} width={4} height={60} fill={b} />)}</g>)}</g>
)
// # a framed picture on a wall
export const Frame: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; art?: string }> = ({ x, y, w = 160, h = 200, c = '#C98A4A', art = '#FFE0B0' }) => (
  <g><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="#FFFFFF" stroke={c} strokeWidth={10} /><rect x={x - w / 2 + 18} y={y - h / 2 + 18} width={w - 36} height={h - 36} fill={art} />
    <path d={`M${x - w / 2 + 18} ${y + h / 2 - 18} L${x - 10} ${y} L${x + 20} ${y + 20} L${x + w / 2 - 18} ${y - 10} L${x + w / 2 - 18} ${y + h / 2 - 18} Z`} fill={c} opacity={0.5} /></g>
)

// ------------------------------------------------------------ life: people passing through a shot
// # each passer walks ONCE across the frame (enters and leaves off-screen) — never a loop
export type Passer = { who: string; from: number; x0: number; x1: number; dur: number; y?: number; s?: number; seed?: number; bag?: string; cup?: boolean }
export const Passers: React.FC<{ f: number; list: Passer[] }> = ({ f, list }) => (
  <g>{list.map((p, i) => {
    if (f < p.from - 1 || f > p.from + p.dur + 1) return null
    const t = span(f, p.from, p.from + p.dur)
    const x = lerp(p.x0, p.x1, t), flip = p.x1 < p.x0
    const at = { x, y: p.y ?? FLOOR, scale: p.s ?? 1 }
    const base = walkPose(f - p.from + (p.seed ?? i) * 5)
    const pose = { ...base, r: p.cup ? { ...base.r, sh: 20, el: 120, up: 0.85, fo: 0.9, hand: 'hold' as const } : base.r, expression: 'neutral' as const }
    const h = heldPoint(pose, at, flip)
    return <g key={i}>
      {shadowless(at)}
      <Actor who={p.who} pose={pose} x={at.x} y={at.y} scale={at.scale} frame={f} flip={flip} life={p.seed ?? i} />
      {p.bag && <g transform={`translate(${x + (flip ? 70 : -70) * at.scale} ${at.y})`}>
        <line x1={0} y1={-150 * at.scale} x2={(flip ? -20 : 20) * at.scale} y2={-300 * at.scale} stroke="#3A3F4A" strokeWidth={8 * at.scale} />
        <rect x={-60 * at.scale} y={-160 * at.scale} width={120 * at.scale} height={150 * at.scale} rx={16 * at.scale} fill={p.bag} />
        <circle cx={-36 * at.scale} cy={-6 * at.scale} r={10 * at.scale} fill="#2F3A3A" /><circle cx={36 * at.scale} cy={-6 * at.scale} r={10 * at.scale} fill="#2F3A3A" /></g>}
      {p.cup && <g transform={`translate(${h.x} ${h.y}) scale(${0.45 * at.scale})`}><path d="M-34 -110 L34 -110 L26 0 L-26 0 Z" fill="#FFFFFF" /><rect x={-36} y={-90} width={72} height={30} fill="#2FA38A" /></g>}
    </g>
  })}</g>
)
const shadowless = (at: { x: number; y: number; scale: number }) => <ellipse cx={at.x} cy={at.y + 6} rx={110 * at.scale} ry={20 * at.scale} fill="#000" opacity={0.18} />
const WHO = ['guest', 'guest2', 'buyer', 'investorF', 'roomie', 'coder', 'roomie2', 'investor']
const BAGS = ['#E5484D', '#2FA38A', '#F2C14E', '#7A4AD8', '#2B8FE0', '#FF8E6E']
// # a stream of travellers through a shot that starts at frame `at`: some behind (small, far), some in front
export const traffic = (at: number, seed: number, o: { n?: number; y?: number; s?: number; front?: boolean } = {}): Passer[] =>
  Array.from({ length: o.n ?? 4 }, (_, k) => {
    const j = (seed * 7 + k * 13) % 97, ltr = (seed + k) % 2 === 0, dur = 150 + (j % 5) * 30
    const s = o.s ?? 0.75, y = o.y ?? 1420
    return { who: WHO[(seed + k) % WHO.length], from: at - 60 + k * 38 + (j % 20), x0: ltr ? -180 : SW + 180, x1: ltr ? SW + 180 : -180, dur, y, s, seed: seed + k, bag: k % 3 !== 2 ? BAGS[(seed + k) % BAGS.length] : undefined, cup: k % 3 === 2 }
  })
