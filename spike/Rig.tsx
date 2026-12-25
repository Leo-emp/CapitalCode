// # THROWAWAY SPIKE (2026-10-23): a jointed character drawn in code.
// # One drawing, many poses: every joint is an angle, so the agent can move
// # him between poses on the words the voice says.
import React from 'react'
import { AbsoluteFill, spring } from 'remotion'

// ------------------------------------------------------------
// POSE = joint angles in degrees (0 = limb hangs straight down)
// ------------------------------------------------------------
export type Pose = {
  lean: number; head: number
  nearSh: number; nearEl: number; nearWr: number; nearHand: HandShape
  farSh: number; farEl: number; farWr: number; farHand: HandShape
  nearHip: number; nearKnee: number; farHip: number; farKnee: number
}
export type HandShape = 'relaxed' | 'fist' | 'point' | 'chin' | 'open'

export const POSES: Record<string, Pose> = {
  idle: { lean: 0, head: 0, nearSh: 8, nearEl: -6, nearWr: 0, nearHand: 'relaxed', farSh: -6, farEl: 8, farWr: 0, farHand: 'relaxed', nearHip: -4, nearKnee: 2, farHip: 6, farKnee: 2 },
  think: { lean: -2, head: -8, nearSh: 20, nearEl: -158, nearWr: 18, nearHand: 'chin', farSh: 32, farEl: -92, farWr: 0, farHand: 'fist', nearHip: -4, nearKnee: 2, farHip: 6, farKnee: 2 },
  point: { lean: 3, head: 4, nearSh: -88, nearEl: -6, nearWr: -4, nearHand: 'point', farSh: -4, farEl: 16, farWr: 0, farHand: 'relaxed', nearHip: -8, nearKnee: 4, farHip: 10, farKnee: 2 },
  shrug: { lean: 0, head: -10, nearSh: 26, nearEl: 104, nearWr: -20, nearHand: 'open', farSh: -26, farEl: -104, farWr: 20, farHand: 'open', nearHip: -4, nearKnee: 2, farHip: 6, farKnee: 2 },
  walkA: { lean: 4, head: 2, nearSh: -24, nearEl: -20, nearWr: 0, nearHand: 'relaxed', farSh: 24, farEl: -10, farWr: 0, farHand: 'relaxed', nearHip: -26, nearKnee: 14, farHip: 22, farKnee: 4 },
  walkB: { lean: 4, head: 2, nearSh: 24, nearEl: -10, nearWr: 0, nearHand: 'relaxed', farSh: -24, farEl: -20, farWr: 0, farHand: 'relaxed', nearHip: 22, nearKnee: 4, farHip: -26, farKnee: 14 },
}

// # Blend two poses (t: 0 → a, 1 → b); hand shape switches halfway
export const mix = (a: Pose, b: Pose, t: number): Pose => {
  const o = { ...a } as Record<string, unknown>
  for (const k of Object.keys(a) as (keyof Pose)[]) {
    const va = a[k], vb = b[k]
    o[k] = typeof va === 'number' ? va + ((vb as number) - va) * t : t < 0.5 ? va : vb
  }
  return o as Pose
}

// # Pose track: [frame, poseName][] → current pose, springing between keys
export const poseAt = (frame: number, fps: number, track: [number, string][]): Pose => {
  let cur = POSES[track[0][1]]
  for (let i = 1; i < track.length; i++) {
    const [at, name] = track[i]
    if (frame < at) break
    const t = spring({ frame: frame - at, fps, config: { damping: 16, stiffness: 120 } })
    cur = mix(cur, POSES[name], t)
  }
  return cur
}

// ------------------------------------------------------------
// LOOK (colours; swap to make other characters)
// ------------------------------------------------------------
export type Look = { top1: string; top2: string; top3: string; pants1: string; pants2: string; skin1: string; skin2: string; rim: string; cap: boolean; glasses: boolean }
export const HERO: Look = {
  top1: '#5ACBFF', top2: '#1E9BE8', top3: '#0B5C9E', pants1: '#081830', pants2: '#1B3D66',
  skin1: '#0A1424', skin2: '#1C3150', rim: '#7FD6FF', cap: true, glasses: false,
}

// # Tapered capsule along +y: width w1 at the joint, w2 at length L
const limb = (L: number, w1: number, w2: number) =>
  `M${-w1 / 2} 0 L${-w2 / 2} ${L} A${w2 / 2} ${w2 / 2} 0 0 0 ${w2 / 2} ${L} L${w1 / 2} 0 A${w1 / 2} ${w1 / 2} 0 0 0 ${-w1 / 2} 0 Z`

// ------------------------------------------------------------
// HANDS — palm + fingers + thumb, drawn pointing along +y
// ------------------------------------------------------------
const Hand: React.FC<{ shape: HandShape; fill: string; rim: string }> = ({ shape, fill, rim }) => {
  const finger = (x: number, len: number, rot: number, k: number) => (
    <path key={k} d={limb(len, 13, 11)} transform={`translate(${x} 30) rotate(${rot})`} fill={fill} />
  )
  let fingers: React.ReactNode[] = []
  let thumb = <path d={limb(30, 15, 12)} transform="translate(-18 12) rotate(38)" fill={fill} />
  if (shape === 'relaxed') fingers = [-12, -4, 4, 12].map((x, k) => finger(x, 30 - Math.abs(x) * 0.4, x * 0.8, k))
  if (shape === 'open') { fingers = [-15, -5, 5, 15].map((x, k) => finger(x * 1.3, 36 - Math.abs(x) * 0.4, x * 2.2, k)); thumb = <path d={limb(30, 15, 12)} transform="translate(-20 10) rotate(70)" fill={fill} /> }
  if (shape === 'fist') { fingers = [<rect key="f" x={-20} y={22} width={40} height={24} rx={11} fill={fill} />]; thumb = <path d={limb(22, 14, 12)} transform="translate(-16 16) rotate(-50)" fill={fill} /> }
  if (shape === 'point') fingers = [finger(-8, 44, 0, 0), <rect key="r" x={-2} y={24} width={24} height={22} rx={10} fill={fill} />]
  if (shape === 'chin') { fingers = [-12, -4, 4].map((x, k) => finger(x, 30, -20 + k * 6, k)); thumb = <path d={limb(28, 15, 12)} transform="translate(14 14) rotate(-60)" fill={fill} /> }
  return (
    <g>
      <ellipse cx={0} cy={18} rx={21} ry={22} fill={fill} />
      {fingers}
      {thumb}
      <path d="M18 8 Q24 22 18 36" stroke={rim} strokeWidth={2.5} fill="none" opacity={0.6} />
    </g>
  )
}

// ------------------------------------------------------------
// ARM: shoulder → elbow → wrist → hand (rotations nest)
// ------------------------------------------------------------
const Arm: React.FC<{ sh: number; el: number; wr: number; hand: HandShape; look: Look; dark?: boolean; id: string }> = ({ sh, el, wr, hand, look, dark, id }) => (
  <g transform={`rotate(${sh})`}>
    <defs>
      <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor={dark ? look.top2 : look.top1} /><stop offset="100%" stopColor={look.top3} />
      </linearGradient>
    </defs>
    <path d={limb(170, 74, 58)} fill={`url(#${id}-g)`} />
    <path d="M-34 20 Q-38 90 -28 160" stroke={look.rim} strokeWidth={3} fill="none" opacity={dark ? 0.25 : 0.6} />
    <g transform={`translate(0 165) rotate(${el})`}>
      <path d={limb(150, 58, 44)} fill={`url(#${id}-g)`} />
      <path d="M-27 16 Q-29 80 -20 136" stroke={look.rim} strokeWidth={3} fill="none" opacity={dark ? 0.25 : 0.6} />
      <rect x={-24} y={128} width={48} height={14} rx={6} fill="#E6F4FF" opacity={0.9} />
      <g transform={`translate(0 146) rotate(${wr})`}>
        <Hand shape={hand} fill={dark ? '#0B1729' : '#13243A'} rim={look.rim} />
      </g>
    </g>
  </g>
)

// ------------------------------------------------------------
// LEG: hip → knee → foot
// ------------------------------------------------------------
const Leg: React.FC<{ hip: number; knee: number; look: Look; dark?: boolean; id: string }> = ({ hip, knee, look, dark, id }) => (
  <g transform={`rotate(${hip})`}>
    <defs>
      <linearGradient id={`${id}-p`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor={dark ? look.pants1 : look.pants2} /><stop offset="100%" stopColor={look.pants1} />
      </linearGradient>
    </defs>
    <path d={limb(250, 96, 74)} fill={`url(#${id}-p)`} />
    <g transform={`translate(0 245) rotate(${knee})`}>
      <path d={limb(250, 74, 58)} fill={`url(#${id}-p)`} />
      <path d="M-34 250 Q-34 232 -10 230 L40 232 Q78 236 80 256 L80 266 L-34 266 Z" fill="#05080F" transform="translate(0 4)" />
    </g>
  </g>
)

// ------------------------------------------------------------
// THE CHARACTER (3/4 view facing right). Origin = hips, height ≈ 1000
// ------------------------------------------------------------
export const Character: React.FC<{ pose: Pose; look?: Look; id?: string }> = ({ pose: p, look = HERO, id = 'c' }) => (
  <g filter="url(#grain)">
    <defs>
      <linearGradient id={`${id}-torso`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor={look.top1} /><stop offset="50%" stopColor={look.top2} /><stop offset="100%" stopColor={look.top3} />
      </linearGradient>
      <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor={look.skin1} /><stop offset="100%" stopColor={look.skin2} />
      </linearGradient>
    </defs>
    {/* # Far leg + far arm behind the body */}
    <g transform="translate(34 -6)"><Leg hip={p.farHip} knee={p.farKnee} look={look} dark id={`${id}-fl`} /></g>
    <g transform={`rotate(${p.lean})`}>
      <g transform="translate(70 -372)"><Arm sh={p.farSh} el={p.farEl} wr={p.farWr} hand={p.farHand} look={look} dark id={`${id}-fa`} /></g>
    </g>
    <g transform="translate(-30 -2)"><Leg hip={p.nearHip} knee={p.nearKnee} look={look} id={`${id}-nl`} /></g>
    {/* # Torso: sweater with collar, belt line, folds */}
    <g transform={`rotate(${p.lean})`}>
      <path d="M-104 -372 C-60 -402 50 -406 96 -380 C112 -300 108 -120 92 -10 C40 12 -50 14 -96 -6 C-116 -120 -122 -300 -104 -372 Z" fill={`url(#${id}-torso)`} />
      <path d="M92 -360 C104 -280 100 -120 88 -14 L60 -6 C72 -120 76 -280 66 -366 Z" fill={look.top3} opacity={0.55} />
      <path d="M-96 -350 C-106 -250 -104 -120 -92 -20" stroke={look.rim} strokeWidth={4} fill="none" opacity={0.6} />
      <path d="M-30 -394 L4 -330 L38 -394 L26 -398 L4 -356 L-18 -398 Z" fill="#E6F4FF" />
      <path d="M-60 -220 Q-20 -200 30 -226" stroke={look.top3} strokeWidth={3} fill="none" opacity={0.5} />
      <rect x={-98} y={-24} width={192} height={22} rx={6} fill={look.top3} opacity={0.7} />
      {/* # Neck + head */}
      <path d="M-22 -440 L26 -440 L30 -384 L-26 -384 Z" fill={look.skin1} />
      <g transform={`translate(4 -470) rotate(${p.head})`}>
        <path d="M-58 -10 C-60 -80 -10 -112 40 -104 C84 -96 104 -60 100 -10 L114 18 L100 26 C102 50 90 74 64 80 L40 82 C30 100 10 112 -16 108 C-46 100 -58 60 -58 20 Z" fill={`url(#${id}-skin)`} />
        <path d="M-54 -20 C-56 30 -46 80 -14 106" stroke={look.rim} strokeWidth={4} fill="none" opacity={0.85} />
        <ellipse cx={-26} cy={14} rx={13} ry={21} fill={look.skin1} />
        <path d="M54 -4 L78 -8" stroke="#BFE6FF" strokeWidth={4.5} strokeLinecap="round" />
        <path d="M70 46 L88 44" stroke="#2A4A70" strokeWidth={3} strokeLinecap="round" />
        {look.glasses && <circle cx={66} cy={-6} r={18} fill="rgba(160,215,255,0.1)" stroke="#9FD8FF" strokeWidth={3.5} />}
        {look.cap ? (
          <g>
            <path d="M-64 -24 C-60 -96 22 -124 82 -92 C102 -82 110 -58 104 -36 L156 -28 C158 -16 126 -10 94 -16 L-62 -10 Z" fill={`url(#${id}-torso)`} />
            <path d="M-30 -76 C0 -100 50 -102 80 -84" stroke="#9BE6FF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
        ) : (
          <path d="M-62 -6 C-66 -86 0 -118 50 -106 C90 -96 102 -70 96 -40 C70 -64 20 -70 -20 -54 C-40 -44 -54 -26 -62 -6 Z" fill="#0A2440" />
        )}
      </g>
      {/* # Near arm in front of everything */}
      <g transform="translate(-58 -372)"><Arm sh={p.nearSh} el={p.nearEl} wr={p.nearWr} hand={p.nearHand} look={look} id={`${id}-na`} /></g>
    </g>
  </g>
)

export const GrainDefs: React.FC = () => (
  <defs>
    <filter id="grain" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.7 0.55" result="dots" />
      <feComposite in="dots" in2="SourceGraphic" operator="in" result="d" />
      <feBlend in="SourceGraphic" in2="d" mode="multiply" />
    </filter>
  </defs>
)

// # Pose sheet: every pose side by side, to judge the drawing
export const RigSheet: React.FC = () => {
  const names = ['idle', 'think', 'point', 'shrug', 'walkA']
  return (
    <AbsoluteFill style={{ background: '#05070C' }}>
      <svg viewBox="0 0 3200 1300" width={1920} height={780}>
        <GrainDefs />
        {names.map((n, i) => (
          <g key={n} transform={`translate(${330 + i * 640} 760) scale(0.62)`}>
            <Character pose={POSES[n]} id={`s${i}`} />
            <text x={0} y={720} textAnchor="middle" fill="#7C8A9A" style={{ fontFamily: 'Inter', fontSize: 60 }}>{n}</text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  )
}
