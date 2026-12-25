// ============================================================
// THROWAWAY SPIKE (2026-11-19): "animated story Short" test.
// 10 s, 1080×1920. Our current HD cast acting out a buffet story:
//   S1 wide    Mike walks into the buffet (camera follows the walk)
//   S2 medium  he grabs a plate from the stack
//   S3 medium  food piles onto the plate (camera tilts up with the pile)
//   S4 medium  he sits and eats (fork to mouth, chewing)
//   S5 close   the manager smiles (camera pushes in on the reaction)
// Camera moves only when the story needs one (owner rule 2026-11-19).
// Nothing here is production code — it is a look test.
// ============================================================

import React from 'react'
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion'
import { Actor, heldPoint, STANDING_PX } from '../art/rig/Actor'
import { HD_SKELETON } from '../art/rig/hd/CharacterHD'
import { footDrop, getPose, mixPose, POSES, type Pose } from '../art/rig/pose'
import { walkPose } from '../art/motion/walk'
import { loadBrandFonts } from '../art/fonts'

export const BuffetTestFrames = 300

// ------------------------------------------------------------ world + shot timing
const W = 2160, H = 1920          // # the restaurant is twice as wide as the screen, so the camera can travel
const FLOOR = 1580                // # where Mike's feet stand
const MIKE_SCALE = 1.3
const SHOT = { s2: 66, s3: 126, s4: 200, s5: 245 } // # hard cuts (frames)

// # Scene pixels per rig unit at scale 1 (same maths as Actor.tsx)
const BASE = STANDING_PX / (footDrop(getPose('idle'), HD_SKELETON) + 204)

// # Where a character's face is in scene pixels (for aiming the camera at it)
const faceAt = (p: Pose, a: { x: number; y: number; scale: number }) =>
  ({ x: a.x + 8 * BASE * a.scale, y: a.y + (-footDrop(p, HD_SKELETON) + p.bob - 83) * BASE * a.scale })

// ------------------------------------------------------------ new acting poses for this test
// # eatA: fork at the mouth (mouth closed, chewing); eatB: fork back down at the plate (big happy smile)
const eatA: Pose = { ...POSES.sit, head: 4, expression: 'neutral', r: { sh: 20, el: 149, up: 0.85, fo: 1.22, hand: 'hold' }, l: { sh: 4, el: 40, up: 0.9, fo: 0.75, hand: 'rest' } }
const eatB: Pose = { ...POSES.sit, head: 10, expression: 'smiling', r: { sh: -10, el: 60, up: 0.9, fo: 0.6, hand: 'hold' }, l: { sh: 4, el: 40, up: 0.9, fo: 0.75, hand: 'rest' } }
// # one bite = 22 frames: down at the plate → up to the mouth → back down
const eatCycle = (f: number) => mixPose(eatB, eatA, 0.5 - 0.5 * Math.cos((f / 22) * Math.PI * 2))

// # Spring a pose track (frame, pose) — like poseAt() but accepts our custom Pose objects
const track = (f: number, fps: number, keys: [number, Pose][]) => {
  let cur = keys[0][1]
  for (const [at, p] of keys.slice(1)) {
    if (f < at) break
    cur = mixPose(cur, p, spring({ frame: f - at, fps, config: { damping: 15, stiffness: 130 } }))
  }
  return cur
}

// ------------------------------------------------------------ layout fixed from the rig
const MIKE_AT_COUNTER = { x: 900, y: FLOOR, scale: MIKE_SCALE }
// # The counter top sits exactly where Mike's reaching hand lands, so he really picks the plate up
const REACH = heldPoint('offer', MIKE_AT_COUNTER)
const COUNTER_TOP = REACH.y + 18
const STACK_X = REACH.x
// # Manager stands behind the counter (her legs hidden by it)
const MANAGER = { x: 1760, y: COUNTER_TOP + 170, scale: 1.1 }
// # The dining table in the foreground-left; Mike sits behind it in S4
const SEAT = (() => {
  const a = { x: 420, y: 0, scale: MIKE_SCALE }
  // # choose his seat height so the fork-down hand rests just above the table top
  const TABLE_TOP = 1330
  const h = heldPoint(eatB, { ...a, y: 0 })
  return { ...a, y: TABLE_TOP - 6 - h.y, tableTop: TABLE_TOP }
})()

// ------------------------------------------------------------ food props (drawn fresh for this video)
type Food = 'bread' | 'pasta' | 'rice' | 'chicken' | 'salad' | 'shrimp'
const FoodItem: React.FC<{ kind: Food; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'bread' && <g><ellipse cx={0} cy={-18} rx={44} ry={26} fill="#C98A3E" /><ellipse cx={-6} cy={-24} rx={34} ry={16} fill="#E2A85A" />
      <path d="M-20 -30 Q-12 -18 -4 -30 M4 -32 Q12 -20 20 -32" stroke="#9A6224" strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
    {kind === 'pasta' && <g><ellipse cx={0} cy={-16} rx={50} ry={24} fill="#F2C14E" />
      {[-30, -14, 2, 18, 32].map((dx, i) => <path key={i} d={`M${dx - 10} -14 q6 -16 12 0 q6 16 12 0`} stroke="#D89A20" strokeWidth={4} fill="none" />)}
      <circle cx={-12} cy={-28} r={7} fill="#D9452B" /><circle cx={14} cy={-24} r={6} fill="#D9452B" /></g>}
    {kind === 'rice' && <g><path d="M-48 0 Q-44 -48 0 -50 Q44 -48 48 0 Z" fill="#F6F1E6" /><path d="M-30 -20 Q0 -38 30 -22" stroke="#DCD3BF" strokeWidth={4} fill="none" /></g>}
    {kind === 'chicken' && <g><ellipse cx={-6} cy={-22} rx={38} ry={24} fill="#B5642A" /><ellipse cx={-12} cy={-28} rx={26} ry={12} fill="#D8873E" />
      <rect x={26} y={-30} width={30} height={12} rx={6} fill="#F3E6CF" /><circle cx={58} cy={-28} r={9} fill="#F3E6CF" /></g>}
    {kind === 'salad' && <g>{[[-28, -14, '#5DBB4C'], [0, -24, '#7DD35A'], [26, -12, '#4AA23E'], [-8, -8, '#9BE06E']].map(([dx, dy, c], i) =>
      <ellipse key={i} cx={dx as number} cy={dy as number} rx={24} ry={14} fill={c as string} transform={`rotate(${i * 25 - 30} ${dx} ${dy})`} />)}
      <circle cx={10} cy={-20} r={7} fill="#E8453C" /></g>}
    {kind === 'shrimp' && <g><path d="M-26 -8 C-30 -40 20 -44 26 -16 C18 -28 -8 -28 -14 -8 Z" fill="#FF8A6A" /><path d="M-4 -34 L-2 -24 M8 -34 L6 -24" stroke="#E0603E" strokeWidth={3} /></g>}
  </g>
)

// # A white plate seen from the front-ish (top ellipse + rim)
const Plate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={78} ry={20} fill="#000" opacity={0.18} />
    <ellipse cx={0} cy={0} rx={76} ry={22} fill="#F4F7FB" />
    <ellipse cx={0} cy={-2} rx={52} ry={13} fill="#E1E8F1" />
    <path d="M-70 4 Q0 26 70 4" stroke="#C7D2E0" strokeWidth={3} fill="none" />
  </g>
)

// ------------------------------------------------------------ the restaurant (static set)
const Restaurant: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A1522" /><stop offset="55%" stopColor="#6E2A2C" /><stop offset="100%" stopColor="#8E3E2C" /></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4A2A1E" /><stop offset="100%" stopColor="#24140F" /></linearGradient>
      <linearGradient id="counter" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B8743A" /><stop offset="100%" stopColor="#6E3E1C" /></linearGradient>
      <radialGradient id="lamp" cx="0.5" cy="0" r="1"><stop offset="0%" stopColor="#FFD58A" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFD58A" stopOpacity={0} /></radialGradient>
      <radialGradient id="neonGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor="#FF6B8A" stopOpacity={0.45} /><stop offset="100%" stopColor="#FF6B8A" stopOpacity={0} /></radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#CFEFFF" stopOpacity={0.28} /><stop offset="100%" stopColor="#CFEFFF" stopOpacity={0.06} /></linearGradient>
    </defs>
    <rect x={0} y={0} width={W} height={1320} fill="url(#wall)" />
    {/* # wallpaper stripes for texture */}
    {Array.from({ length: 36 }, (_, i) => <rect key={i} x={i * 60} y={0} width={22} height={1100} fill="#000" opacity={0.06} />)}
    {/* # wood wainscot */}
    <rect x={0} y={1100} width={W} height={220} fill="#4E2416" />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 120 + 14} y={1120} width={92} height={180} rx={6} fill="#5E2E1C" stroke="#3A1A10" strokeWidth={4} />)}
    <rect x={0} y={1092} width={W} height={14} fill="#C98A4A" />
    {/* # floor tiles */}
    <rect x={0} y={1320} width={W} height={H - 1320} fill="url(#floor)" />
    {Array.from({ length: 10 }, (_, r) => Array.from({ length: 20 }, (_, c) => (r + c) % 2 === 0 &&
      <rect key={`${r}-${c}`} x={c * 120 - (r % 2) * 20} y={1320 + r * 64} width={120} height={64} fill="#F3D9A8" opacity={0.08} />))}
    {/* # entrance door on the left, daylight pouring in */}
    <rect x={40} y={420} width={300} height={900} fill="#2A0F18" />
    <rect x={64} y={444} width={252} height={856} fill="#FFE7B8" opacity={0.85} />
    <polygon points="64,1300 316,1300 520,1720 -120,1720" fill="#FFE7B8" opacity={0.12} />
    <rect x={186} y={444} width={8} height={856} fill="#2A0F18" />
    {/* # neon sign: the deal that pulls Mike in */}
    <ellipse cx={1520} cy={330} rx={520} ry={190} fill="url(#neonGlow)" />
    <rect x={1080} y={200} width={880} height={260} rx={30} fill="#1A0A12" stroke="#FF6B8A" strokeWidth={8} />
    <text x={1520} y={300} textAnchor="middle" fontFamily="Bebas Neue" fontSize={92} fill="#FFE2EA" stroke="#FF6B8A" strokeWidth={2}>ALL YOU CAN EAT</text>
    <text x={1520} y={428} textAnchor="middle" fontFamily="Bebas Neue" fontSize={130} fill="#FFD36B" stroke="#FF9F2E" strokeWidth={3}>$15</text>
    {/* # pendant lamps over the counter */}
    {[1180, 1560, 1940].map((x) => <g key={x}>
      <line x1={x} y1={0} x2={x} y2={560} stroke="#1A0A0A" strokeWidth={5} />
      <path d={`M${x - 60} 610 L${x - 34} 560 L${x + 34} 560 L${x + 60} 610 Z`} fill="#2A1410" />
      <ellipse cx={x} cy={612} rx={60} ry={10} fill="#FFE0A0" />
      <polygon points={`${x - 60},612 ${x + 60},612 ${x + 260},${COUNTER_TOP + 40} ${x - 260},${COUNTER_TOP + 40}`} fill="url(#lamp)" />
    </g>)}
  </g>
)

// # The buffet counter: drawn after the manager (it hides her legs), before Mike
const Counter: React.FC<{ stack: number }> = ({ stack }) => (
  <g>
    {/* # sneeze-guard glass */}
    <path d={`M1060 ${COUNTER_TOP - 210} L2160 ${COUNTER_TOP - 210} L2160 ${COUNTER_TOP - 40} L1060 ${COUNTER_TOP - 40} Z`} fill="url(#glass)" />
    <rect x={1060} y={COUNTER_TOP - 216} width={1100} height={8} fill="#E6F6FF" opacity={0.5} />
    {/* # trays of food: cheap filling food first, the pricey shrimp last and small */}
    {([['bread', 1230], ['pasta', 1420], ['rice', 1610], ['chicken', 1800], ['shrimp', 2010]] as [Food, number][]).map(([k, x]) => <g key={k}>
      <rect x={x - 82} y={COUNTER_TOP - 22} width={164} height={26} rx={6} fill="#C9D3DE" />
      {k === 'shrimp'
        ? <FoodItem kind="shrimp" x={x} y={COUNTER_TOP - 18} s={0.8} />
        : <g><FoodItem kind={k} x={x - 34} y={COUNTER_TOP - 14} s={0.9} /><FoodItem kind={k} x={x + 30} y={COUNTER_TOP - 10} s={0.9} /><FoodItem kind={k} x={x} y={COUNTER_TOP - 34} s={1} /></g>}
    </g>)}
    {/* # counter body */}
    <rect x={720} y={COUNTER_TOP} width={1440} height={36} fill="#E2A860" />
    <rect x={720} y={COUNTER_TOP + 36} width={1440} height={360} fill="url(#counter)" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={750 + i * 160} y={COUNTER_TOP + 70} width={130} height={290} rx={8} fill="#000" opacity={0.12} />)}
    {/* # stack of clean plates */}
    {Array.from({ length: stack }, (_, i) => <Plate key={i} x={STACK_X} y={COUNTER_TOP - 6 - i * 9} s={0.62} />)}
  </g>
)

// # Dining table + chair in the foreground-left (Mike sits here in S4)
const Chair: React.FC = () => (
  <g><rect x={SEAT.x - 90} y={SEAT.tableTop - 330} width={180} height={300} rx={18} fill="#5A2A1A" stroke="#3A180E" strokeWidth={6} />
    <rect x={SEAT.x - 70} y={SEAT.tableTop - 310} width={140} height={250} rx={12} fill="#7A3A22" /></g>
)
const Table: React.FC = () => (
  <g>
    <rect x={SEAT.x - 260} y={SEAT.tableTop} width={520} height={34} rx={8} fill="#F1E3C8" />
    <path d={`M${SEAT.x - 260} ${SEAT.tableTop + 34} L${SEAT.x + 260} ${SEAT.tableTop + 34} L${SEAT.x + 250} ${H} L${SEAT.x - 250} ${H} Z`} fill="#D9452B" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={SEAT.x - 240 + i * 80} y={SEAT.tableTop + 34} width={40} height={H - SEAT.tableTop} fill="#F4F0E6" opacity={0.9} />)}
    {/* # legs hidden by the long tablecloth */}
  </g>
)

// ------------------------------------------------------------ camera (screen = 1080×1920 window into the world)
type Cam = { x: number; y: number; z: number }
const view = (c: Cam) => {
  const vw = 1080 / c.z, vh = 1920 / c.z
  const x = Math.max(vw / 2, Math.min(W - vw / 2, c.x)), y = Math.max(vh / 2, Math.min(H - vh / 2, c.y))
  return `translate(540 960) scale(${c.z}) translate(${-x} ${-y})`
}
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

// ------------------------------------------------------------ captions (1–2 words, key word gold)
const WORDS: [number, string, boolean?][] = [
  [4, 'MIKE'], [18, 'WALKED INTO'], [38, 'A BUFFET', true],
  [70, 'WITH ONE'], [94, 'PLAN', true],
  [130, 'EAT'], [146, '$50', true], [166, 'OF FOOD'],
  [204, 'FOR'], [220, 'JUST $15', true],
  [250, 'THE MANAGER'], [272, 'SMILED', true],
]
const Caption: React.FC<{ f: number; fps: number }> = ({ f, fps }) => {
  const i = WORDS.findLastIndex(([at]) => at <= f)
  if (i < 0) return null
  const [at, text, key] = WORDS[i]
  const pop = spring({ frame: f - at, fps, config: { damping: 12, stiffness: 220 } })
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', transform: `scale(${0.8 + 0.2 * pop})` }}>
      <span style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 104, letterSpacing: 1, color: key ? '#FFC94A' : '#FFFFFF',
        WebkitTextStroke: '14px #120A10', paintOrder: 'stroke fill', textShadow: '0 8px 24px rgba(0,0,0,0.55)' }}>{text}</span>
    </div>
  )
}

// ------------------------------------------------------------ the film
export const BuffetTest: React.FC = () => {
  loadBrandFonts()
  const f = useCurrentFrame()
  const { fps } = useVideoConfig()

  // # Manager behind the counter: idle in every shot (continuity), turns smug in S5
  const mgrPose = f < SHOT.s5 + 14 ? getPose('idle') : track(f, fps, [[0, getPose('idle')], [SHOT.s5 + 14, { ...POSES.armsCrossed, expression: 'smug' }]])

  // # ---- Mike, shot by shot
  let mike: { pose: Pose; at: { x: number; y: number; scale: number } }
  let plateIn: 'none' | 'hand' = 'none'
  let pile = 0           // # food items on his plate
  let cam: Cam
  let seated = false

  if (f < SHOT.s2) {
    // S1 — walks in from the door; the camera follows the walk
    const t = f / SHOT.s2
    const x = lerp(140, MIKE_AT_COUNTER.x, Easing.out(Easing.quad)(t))
    const pose = t < 0.92 ? { ...walkPose(f), expression: 'smiling' as const } : getPose('idle')
    mike = { pose, at: { x, y: FLOOR, scale: MIKE_SCALE } }
    cam = { x: x + 120, y: 960, z: 1 }
  } else if (f < SHOT.s3) {
    // S2 — reaches out, lifts a plate off the stack (cut to a medium shot)
    const g = f - SHOT.s2
    const pose = track(g, fps, [[0, { ...getPose('idle'), expression: 'smug' }], [8, { ...getPose('offer'), expression: 'smug' }], [30, { ...getPose('hold'), expression: 'smiling' }]])
    mike = { pose, at: MIKE_AT_COUNTER }
    plateIn = g >= 26 ? 'hand' : 'none'
    cam = { x: 1080, y: 1000, z: 1.15 }
  } else if (f < SHOT.s4) {
    // S3 — food piles up on the plate; the camera tilts up as the pile grows
    const g = f - SHOT.s3
    mike = { pose: { ...getPose('hold'), expression: g > 40 ? 'shocked' : 'smiling' }, at: MIKE_AT_COUNTER }
    plateIn = 'hand'
    pile = Math.min(6, Math.floor(g / 9))
    const hp = heldPoint('hold', MIKE_AT_COUNTER)
    cam = { x: hp.x - 40, y: lerp(hp.y + 120, hp.y - 40, ease(g, 10, 70)), z: 1.25 }
  } else if (f < SHOT.s5) {
    // S4 — seated at the table, eating (cut)
    const g = f - SHOT.s4
    mike = { pose: eatCycle(g), at: SEAT }
    seated = true
    pile = Math.max(1, 3 - Math.floor(g / 22))
    cam = { x: SEAT.x + 120, y: SEAT.tableTop - 60, z: 1.15 }
  } else {
    // S5 — the manager; push in on her smile (the reaction is the point of the shot)
    const g = f - SHOT.s5
    mike = { pose: eatCycle(g + 40), at: SEAT }
    seated = true
    pile = 1
    const face = faceAt(mgrPose, MANAGER)
    const t = ease(g, 6, 50)
    cam = { x: face.x - 60, y: lerp(face.y + 330, face.y + 280, t), z: lerp(1.0, 1.25, t) }
  }

  // # food on his plate: a comically tall pile in S3, shrinking while he eats
  const FOOD: Food[] = ['pasta', 'bread', 'rice', 'chicken', 'bread', 'pasta']
  const plateAt = seated ? { x: heldPoint(eatB, SEAT).x + 150, y: SEAT.tableTop + 2 } : heldPoint(mike.pose, mike.at)
  const PlateWithFood = (
    <g>
      <Plate x={plateAt.x} y={plateAt.y} s={1.05} />
      {FOOD.slice(0, pile).map((k, i) => {
        // # each new item drops in from above and bounces
        const born = SHOT.s3 + i * 9
        const drop = !seated && f - born < 10 ? interpolate(spring({ frame: f - born, fps, config: { damping: 9, stiffness: 180 } }), [0, 1], [-260, 0]) : 0
        return <FoodItem key={i} kind={k} x={plateAt.x + (i % 2 ? 14 : -12)} y={plateAt.y - 8 - i * 38 + drop} s={1.25} />
      })}
    </g>
  )

  // # the fork in his hand while eating (a bite of pasta on it on the way up)
  const forkHand = seated ? heldPoint(mike.pose, mike.at) : null

  return (
    <AbsoluteFill style={{ backgroundColor: '#1A0A10' }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={view(cam)}>
          <Restaurant />
          <Actor who="owner" pose={mgrPose} x={MANAGER.x} y={MANAGER.y} scale={MANAGER.scale} frame={f} life={7} />
          <Counter stack={plateIn === 'hand' || f >= SHOT.s3 ? 5 : 6} />
          {seated && <Chair />}
          <Actor who="hero" pose={mike.pose} x={mike.at.x} y={mike.at.y} scale={mike.at.scale} frame={f} life={3} />
          {seated && <Table />}
          {(plateIn === 'hand' || seated) && PlateWithFood}
          {forkHand && <g transform={`translate(${forkHand.x} ${forkHand.y}) rotate(-35)`}>
            <rect x={-4} y={-70} width={8} height={70} rx={3} fill="#D8E0EA" />
            {[-8, 0, 8].map((dx) => <rect key={dx} x={dx - 2} y={-92} width={4} height={24} fill="#D8E0EA" />)}
            {mike.pose.r.el > 100 && <ellipse cx={0} cy={-90} rx={14} ry={9} fill="#F2C14E" />}
          </g>}
          {/* # S2 plate still on the stack before the grab is drawn by Counter; this is the plate in flight */}
        </g>
        {/* # cinematic grade: warm light from the top, dark vignette */}
        <defs>
          <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.62} /></radialGradient>
          <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFB86B" stopOpacity={0.12} /><stop offset="60%" stopColor="#FFB86B" stopOpacity={0} /></linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#warm)" />
        <rect width={1080} height={1920} fill="url(#vig)" />
      </svg>
      <Caption f={f} fps={fps} />
    </AbsoluteFill>
  )
}
