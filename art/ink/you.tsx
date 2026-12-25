// ============================================================
// INK CAST — our own characters for the ink style (owner 2026-12-11: "light face
// you character. study that ref but dont copy. we will have our own identity").
// "You" = light skin, chestnut side-swoop hair, CapitalCode-gold hoodie with navy
// drawstrings, navy chinos, white sneakers with a red stripe. Readable faces:
// white eyes with black pupils, brows, a mouth that talks, blush, blinks.
// Rig: feet at (0,0), ~620 px tall at scale 1. Arms/legs are outlined tubes posed by
// angles (forward kinematics), so poses blend smoothly between keys.
// ============================================================
import React from 'react'
import { INK, LW, C, lerp, clamp01, hash } from './kit'

// ------------------------------------------------------------ looks
export type Look = {
  skin: string; skinD: string; hair: string; hairStyle: 'swoop' | 'curly' | 'buzz' | 'bun' | 'bald'
  top: string; topD: string; topKind: 'hoodie' | 'shirt' | 'suit' | 'tee'; pants: string; pantsD: string
  shoe: string; stripe: string; beard?: boolean; glasses?: boolean; tie?: string
  feat?: string        // # colour of brows / nose / closed mouth (light lines on dark navy skin so faces read)
}
export const LOOKS: Record<string, Look> = {
  // # the viewer ("you"): our identity, never the ref's cap + teal tee
  you: { skin: '#F6D3B3', skinD: '#E4B190', hair: '#4A2E1F', hairStyle: 'swoop', top: C.gold, topD: C.goldD, topKind: 'hoodie',
    pants: C.navy, pantsD: C.navyD, shoe: '#FFFFFF', stripe: '#E5333B' },
  // # a friend / coworker (Sam in the truck sample)
  sam: { skin: '#9C6646', skinD: '#7E4F34', hair: '#1E1A17', hairStyle: 'curly', top: '#E27D5F', topD: '#C25E43', topKind: 'shirt',
    pants: '#CDB78C', pantsD: '#AE9970', shoe: '#3B3B3B', stripe: '#FFFFFF', beard: true },
  // # salesman / boss: suit + tie
  suit: { skin: '#F0C7A4', skinD: '#D9A985', hair: '#6B6B6B', hairStyle: 'buzz', top: '#3E4A5C', topD: '#2C3646', topKind: 'suit',
    pants: '#3E4A5C', pantsD: '#2C3646', shoe: '#2A2A2A', stripe: '#2A2A2A', glasses: true, tie: '#E5333B' },
  // # OUR USUAL CAST (owner 2026-12-11 "use our usual characters"), translated from art/rig/looks.ts into the ink style
  // # hero: navy skin, glasses, sky-blue jacket, white collar, champagne tie (the CapitalCode hero)
  hero: { skin: '#2B4470', skinD: '#1C2F52', hair: '#0A1F38', hairStyle: 'buzz', top: '#2AA8F2', topD: '#0D5A96', topKind: 'suit',
    pants: '#16304F', pantsD: '#0B1A2E', shoe: '#1A2230', stripe: '#C2B9B1', glasses: true, tie: '#C2B9B1', feat: '#DCE6F7' },
  // # buyer: grey suit, red tie, bald
  buyer: { skin: '#353D54', skinD: '#222838', hair: '#0E1320', hairStyle: 'bald', top: '#9AA5B2', topD: '#6E7987', topKind: 'suit',
    pants: '#2C333E', pantsD: '#1A1F27', shoe: '#1A1F27', stripe: '#1A1F27', tie: '#F0454B', feat: '#E1E6EF' },
  // # roomie: coral-red hoodie, short dark hair
  roomie: { skin: '#3A3850', skinD: '#25233A', hair: '#1A1210', hairStyle: 'buzz', top: '#FF8A7A', topD: '#E0493A', topKind: 'hoodie',
    pants: '#323D4F', pantsD: '#1E2633', shoe: '#FFFFFF', stripe: '#E0493A', feat: '#E6E3F2' },
  // # worker: orange hi-vis tee
  worker: { skin: '#3B3746', skinD: '#25222D', hair: '#1A1410', hairStyle: 'buzz', top: '#FFB067', topD: '#E8792A', topKind: 'tee',
    pants: '#2B3648', pantsD: '#1A2230', shoe: '#3B2A1E', stripe: '#E8792A', feat: '#EDE6F0' },
  // # guest: teal jacket, bald
  guest2: { skin: '#34404A', skinD: '#222C33', hair: '#0E1320', hairStyle: 'bald', top: '#7FE3D6', topD: '#20A89A', topKind: 'shirt',
    pants: '#34444F', pantsD: '#22303A', shoe: '#22303A', stripe: '#7FE3D6', feat: '#E2EEF0' },
  // # an extra
  mia: { skin: '#E8B48E', skinD: '#CF9672', hair: '#7A3B22', hairStyle: 'bun', top: '#8FB7E8', topD: '#6C95C8', topKind: 'tee',
    pants: '#5A6B8C', pantsD: '#46556F', shoe: '#FFFFFF', stripe: '#8FB7E8' },
}

// ------------------------------------------------------------ poses
export type Hand = 'open' | 'fist' | 'point' | 'thumb' | 'hold'
export type Pose = {
  la: [number, number]; ra: [number, number]   // # [shoulder, elbow] degrees; 0 = straight down, + = outward / up
  lh?: Hand; rh?: Hand; lean?: number; head?: number; legL?: number; legR?: number; bob?: number
  sit?: boolean                                // # HD cast only: use the rig's seated legs (2026-12-14 armchair)
}
export const POSES: Record<string, Pose> = {
  idle: { la: [8, 4], ra: [8, 4] },
  relax: { la: [12, 18], ra: [6, 2], head: 3 },
  wave: { la: [8, 4], ra: [150, 30], rh: 'open', head: 4 },
  present: { la: [8, 4], ra: [62, 30], rh: 'open', head: 4 },          // # open palm out to the side ("look at this")
  point: { la: [8, 4], ra: [95, 4], rh: 'point', head: 5 },
  pointUp: { la: [8, 4], ra: [160, 0], rh: 'point', head: -4 },
  cheer: { la: [155, 15], ra: [155, 15], lh: 'fist', rh: 'fist', head: 0, bob: -14 },
  shrug: { la: [50, 85], ra: [50, 85], lh: 'open', rh: 'open', head: -6 },
  shock: { la: [22, 158], ra: [22, 158], lh: 'open', rh: 'open', head: 0, bob: -6 },   // # hands up by the cheeks
  thumbs: { la: [8, 4], ra: [40, 95], rh: 'thumb', head: 5 },
  hold: { la: [18, -105], ra: [18, -105], lh: 'hold', rh: 'hold' },     // # both hands in front of the chest
  holdUp: { la: [60, -85], ra: [60, -85], lh: 'hold', rh: 'hold', head: -4 },
  cash: { la: [8, 4], ra: [135, 25], rh: 'hold', head: 4 },              // # one hand up holding something
  sad: { la: [4, 2], ra: [4, 2], head: 8, lean: 2, bob: 4 },
  walkA: { la: [-20, 8], ra: [20, 14], legL: -16, legR: 16, bob: -6 },
  walkB: { la: [20, 14], ra: [-20, 8], legL: 16, legR: -16, bob: 0 },
}
const mixHand = (a?: Hand, b?: Hand, t = 0): Hand | undefined => (t < 0.5 ? a : b)
export const mixPose = (a: Pose, b: Pose, t: number): Pose => ({
  la: [lerp(a.la[0], b.la[0], t), lerp(a.la[1], b.la[1], t)], ra: [lerp(a.ra[0], b.ra[0], t), lerp(a.ra[1], b.ra[1], t)],
  lh: mixHand(a.lh, b.lh, t), rh: mixHand(a.rh, b.rh, t), lean: lerp(a.lean ?? 0, b.lean ?? 0, t), head: lerp(a.head ?? 0, b.head ?? 0, t),
  legL: lerp(a.legL ?? 0, b.legL ?? 0, t), legR: lerp(a.legR ?? 0, b.legR ?? 0, t), bob: lerp(a.bob ?? 0, b.bob ?? 0, t),
})
// # spring between keys: [frame, poseName][] (damped overshoot like ref5's snappy acting)
const springT = (n: number) => { if (n <= 0) return 0; const t = n / 30; return clamp01(1 - Math.exp(-9 * t) * Math.cos(11 * t)) }
export const poseAt = (f: number, keys: [number, string | Pose][]) => {
  const get = (p: string | Pose) => (typeof p === 'string' ? POSES[p] : p)
  let cur = get(keys[0][1])
  for (const [at, p] of keys.slice(1)) { if (f < at) break; cur = mixPose(cur, get(p), Math.min(1.08, springT(f - at))) }
  return cur
}
// # walk cycle pose for frame f (8 frames per step)
export const walkPose = (f: number): Pose => { const t = (Math.sin((f / 8) * Math.PI) + 1) / 2; return mixPose(POSES.walkA, POSES.walkB, t) }

// ------------------------------------------------------------ faces
export type Face = 'smile' | 'grin' | 'shock' | 'worried' | 'sad' | 'neutral' | 'smug' | 'cool' | 'sleep'
const R = Math.PI / 180
// # mouth path for a face; `open` 0..1 = how open the talking mouth is right now
const Mouth: React.FC<{ face: Face; open: number; feat?: string }> = ({ face, open, feat = INK }) => {
  const y = -488
  if (open > 0.15 || face === 'shock' || face === 'grin') {
    const w = face === 'shock' ? 20 : face === 'grin' ? 38 : 26 + open * 6
    const h = face === 'shock' ? 30 : face === 'grin' ? 26 : 10 + open * 20
    const top = face === 'grin' ? `M${-w} ${y - 6} Q0 ${y + 2} ${w} ${y - 6}` : `M${-w} ${y - 4} Q0 ${y - 10} ${w} ${y - 4}`
    return <g>
      <path d={`${top} Q${w * 0.9} ${y + h} 0 ${y + h} Q${-w * 0.9} ${y + h} ${-w} ${y - (face === 'grin' ? 6 : 4)}Z`} fill="#5B1F22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${-w * 0.5} ${y + h * 0.72} Q0 ${y + h * 0.35} ${w * 0.5} ${y + h * 0.72} Q0 ${y + h * 0.98} ${-w * 0.5} ${y + h * 0.72}Z`} fill="#E77B7B" />
      {face === 'grin' && <path d={`M${-w * 0.8} ${y - 3} Q0 ${y + 6} ${w * 0.8} ${y - 3} L${w * 0.7} ${y + 4} Q0 ${y + 12} ${-w * 0.7} ${y + 4}Z`} fill="#FFFFFF" />}
    </g>
  }
  const d = face === 'sad' ? `M-20 ${y + 6} Q0 ${y - 10} 20 ${y + 6}`
    : face === 'worried' ? `M-22 ${y + 2} Q-11 ${y - 6} 0 ${y + 2} Q11 ${y + 10} 22 ${y + 2}`
    : face === 'neutral' || face === 'cool' ? `M-16 ${y} L16 ${y}`
    : face === 'smug' ? `M-18 ${y + 2} Q4 ${y + 10} 22 ${y - 6}`
    : face === 'sleep' ? `M-12 ${y} Q0 ${y + 8} 12 ${y}`
    : `M-24 ${y - 4} Q0 ${y + 16} 24 ${y - 4}`
  return <path d={d} fill="none" stroke={feat} strokeWidth={6} strokeLinecap="round" />
}
const Eyes: React.FC<{ face: Face; blink: boolean; look: number }> = ({ face, blink, look }) => {
  const ey = -548, small = face === 'shock'
  if (face === 'cool') return <g>
    <path d="M-72 -560 H72 L64 -536 Q52 -516 26 -518 Q8 -522 4 -544 H-4 Q-8 -522 -26 -518 Q-52 -516 -64 -536Z" fill="#1E2430" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-56 -552 L-40 -552" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
  </g>
  return <g>{[-1, 1].map((s) => {
    const cx = s * 34
    // # sleep = closed lids (same curve as a blink), held
    if (blink || face === 'grin' || face === 'sleep') return <path key={s} d={face === 'grin' ? `M${cx - 16} ${ey + 4} Q${cx} ${ey - 14} ${cx + 16} ${ey + 4}` : `M${cx - 17} ${ey} Q${cx} ${ey + 8} ${cx + 17} ${ey}`}
      fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    return <g key={s}>
      <ellipse cx={cx} cy={ey} rx={small ? 20 : 18} ry={small ? 24 : 21} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <circle cx={cx + look * 6} cy={ey + 2} r={small ? 5.5 : 8} fill={INK} />
      <circle cx={cx + look * 6 + 3} cy={ey - 2} r={2.2} fill="#FFFFFF" />
    </g>
  })}</g>
}
const Brows: React.FC<{ face: Face; feat?: string }> = ({ face, feat = INK }) => {
  const up = face === 'shock' ? -14 : 0
  return <g>{[-1, 1].map((s) => {
    const inner = face === 'worried' || face === 'sad' ? -8 : face === 'smug' && s > 0 ? -6 : 0
    const outer = face === 'worried' || face === 'sad' ? 6 : 0
    return <path key={s} d={`M${s * 18} ${-578 + up + inner} Q${s * 34} ${-586 + up} ${s * 50} ${-578 + up + outer}`} fill="none" stroke={feat === INK ? INK : '#B9C6DE'} strokeWidth={8} strokeLinecap="round" />
  })}</g>
}
const Hair: React.FC<{ look: Look }> = ({ look }) => {
  const h = look.hair
  if (look.hairStyle === 'bald') return null
  if (look.hairStyle === 'curly') return <g>
    {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.05 + i * 0.112); return <circle key={i} cx={Math.cos(a) * 80} cy={-560 + Math.sin(a) * 78} r={30} fill={h} stroke={INK} strokeWidth={4} /> })}
    <path d="M-82 -566 Q-84 -640 0 -650 Q84 -640 82 -566 Q40 -600 0 -598 Q-40 -600 -82 -566Z" fill={h} />
  </g>
  if (look.hairStyle === 'buzz') return <path d="M-86 -560 Q-90 -636 0 -644 Q90 -636 86 -560 Q70 -590 0 -594 Q-70 -590 -86 -560Z" fill={h} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
  if (look.hairStyle === 'bun') return <g>
    <circle cx={0} cy={-662} r={34} fill={h} stroke={INK} strokeWidth={LW} />
    <path d="M-90 -520 Q-100 -640 0 -646 Q100 -640 90 -520 Q84 -580 40 -596 Q0 -572 -40 -596 Q-84 -580 -90 -520Z" fill={h} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
  </g>
  // # swoop: our "you" — a side-swept chestnut quiff with one loose strand
  return <g>
    <path d="M-90 -548 Q-102 -640 -20 -660 Q60 -676 96 -620 Q104 -594 92 -556 Q84 -592 52 -600 Q10 -580 -40 -604 Q-66 -584 -90 -548Z" fill={h} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M-20 -660 Q30 -690 70 -666 Q40 -664 22 -650Z" fill={h} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-30 -626 Q10 -646 60 -630" fill="none" stroke="#7A513A" strokeWidth={5} strokeLinecap="round" />
  </g>
}

// ------------------------------------------------------------ the body
const SH_Y = -418, HIP_Y = -252, UA = 118, FA = 104, LEG = 236
const tube = (pts: [number, number][], w: number, col: string, key: string) => {
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')
  return <g key={key}>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + LW * 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </g>
}
// # forward kinematics for one arm: side -1 = screen left, +1 = screen right
export const armPts = (side: number, sh: number, el: number): [number, number][] => {
  const S: [number, number] = [side * 80, SH_Y + 6]
  const a1 = sh * R, a2 = (sh + el) * R
  const E: [number, number] = [S[0] + side * Math.sin(a1) * UA, S[1] + Math.cos(a1) * UA]
  const H: [number, number] = [E[0] + side * Math.sin(a2) * FA, E[1] + Math.cos(a2) * FA]
  return [S, E, H]
}
const HandShape: React.FC<{ at: [number, number]; kind: Hand; side: number; ang: number; look: Look }> = ({ at, kind, side, ang, look }) => {
  const st = { fill: look.skin, stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const }
  return <g transform={`translate(${at[0]} ${at[1]}) rotate(${-side * ang}) scale(${side} 1)`}>
    {kind === 'point' ? <g><rect x={-6} y={-6} width={56} height={17} rx={8} {...st} transform="rotate(-90)" /><circle r={19} {...st} /></g>
      : kind === 'thumb' ? <g><circle r={20} {...st} /><rect x={-8} y={-52} width={17} height={40} rx={8} {...st} /></g>
      : kind === 'fist' ? <circle r={20} {...st} />
      : <g><path d="M-18 -8 Q-24 26 -6 30 Q20 34 22 6 Q24 -14 10 -20 Q-12 -22 -18 -8Z" {...st} />
        <path d="M-18 -4 Q-34 -14 -30 -26 Q-22 -30 -12 -16" {...st} />
        {kind === 'open' && [0, 1, 2].map((i) => <path key={i} d={`M${-8 + i * 9} 28 L${-8 + i * 9} 16`} stroke={INK} strokeWidth={2.5} />)}</g>}
  </g>
}

export type ActorProps = {
  look: Look | keyof typeof LOOKS; pose: Pose; face?: Face; x: number; y: number; s?: number; flip?: boolean
  f: number; talk?: number; seed?: number; lookDir?: number; held?: (h: { l: [number, number]; r: [number, number] }) => React.ReactNode
}
// # one character: legs → body → far arm → head → near arm; `held` draws a prop at the hands (in character space)
export const Actor: React.FC<ActorProps> = ({ look: lk, pose, face = 'smile', x, y, s = 1, flip = false, f, talk = 0, seed = 0, lookDir = 0, held }) => {
  const look = typeof lk === 'string' ? LOOKS[lk] : lk
  // # blink 4 frames every ~3.3 s, staggered per character
  const blink = (f + seed * 37) % 100 < 4
  // # talking mouth: opens and closes ~6 times a second, never perfectly regular
  const open = talk > 0 ? clamp01(talk * (0.5 + 0.5 * Math.sin(f * 1.9 + seed) * Math.sin(f * 0.7 + seed * 2))) : 0
  // # idle breathing so nobody is ever frozen
  const breathe = Math.sin((f + seed * 13) / 22) * 3
  const bob = (pose.bob ?? 0) + breathe
  const [lS, lE, lH] = armPts(-1, pose.la[0], pose.la[1]), [rS, rE, rH] = armPts(1, pose.ra[0], pose.ra[1])
  const legs: [number, number][][] = [-1, 1].map((sd) => {
    const a = (sd < 0 ? pose.legL ?? 0 : pose.legR ?? 0) * R, hip: [number, number] = [sd * 40, HIP_Y]
    return [hip, [hip[0] + Math.sin(a) * LEG, hip[1] + Math.cos(a) * LEG]]
  })
  const topW = look.topKind === 'suit' ? 1 : 1
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* # soft ground shadow */}
      <ellipse cx={0} cy={4} rx={110} ry={16} fill={INK} opacity={0.12} />
      {/* # legs + shoes */}
      {legs.map((L, i) => <g key={i}>
        {tube([L[0], [L[1][0], L[1][1] - 26]], 50, look.pants, `leg${i}`)}
        {/* # front-view sneaker: toe points slightly outward, sole + stripe */}
        <g transform={`translate(${L[1][0] + (i ? 8 : -8)} ${L[1][1] - 4}) scale(${i ? 1 : -1} 1)`}>
          <path d="M-30 -24 Q-34 4 -20 8 H34 Q46 6 42 -6 Q36 -22 10 -26 Q-14 -32 -30 -24Z" fill={look.shoe} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M-24 0 H40" stroke={INK} strokeWidth={3} />
          <path d="M-14 -14 Q6 -8 26 -14" stroke={look.stripe} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </g>)}
      <g transform={`translate(0 ${bob}) rotate(${pose.lean ?? 0} 0 ${HIP_Y})`}>
        {/* # torso */}
        <TopShape look={look} />
        {/* # far arm (screen left) behind the head line, near arm after */}
        {tube([lS, lE, lH], 40 * topW, look.top, 'la')}
        <path d={`M${lE[0]} ${lE[1]} L${lH[0]} ${lH[1]}`} stroke={INK} strokeWidth={40} opacity={0.0} />
        <HandShape at={lH} kind={pose.lh ?? 'open'} side={-1} ang={pose.la[0] + pose.la[1]} look={look} />
        {/* # neck + head */}
        <g transform={`rotate(${pose.head ?? 0} 0 -440)`}>
          <rect x={-22} y={-458} width={44} height={40} fill={look.skinD} stroke={INK} strokeWidth={4} />
          {/* # ears */}
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 86} cy={-536} rx={16} ry={22} fill={look.skin} stroke={INK} strokeWidth={4} />)}
          <rect x={-86} y={-632} width={172} height={182} rx={78} fill={look.skin} stroke={INK} strokeWidth={LW} />
          {/* # halftone on the shaded jaw side + blush */}
          <clipPath id={`hd-${seed}`}><rect x={-86} y={-632} width={172} height={182} rx={78} /></clipPath>
          <g clipPath={`url(#hd-${seed})`}><rect x={30} y={-640} width={70} height={200} fill="url(#ht)" opacity={0.14} /></g>
          {[-1, 1].map((sd) => <circle key={sd} cx={sd * 52} cy={-504} r={15} fill={C.blush} opacity={look.feat ? 0.3 : 0.55} />)}
          <Hair look={look} />
          {look.beard && <path d="M-80 -530 Q-80 -450 0 -446 Q80 -450 80 -530 Q60 -490 0 -492 Q-60 -490 -80 -530Z" fill={look.hair} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
          <Brows face={face} feat={look.feat} />
          <Eyes face={face} blink={blink} look={lookDir} />
          {look.glasses && face !== 'cool' && <g fill="none" stroke={look.feat ? '#E8DCC8' : INK} strokeWidth={5}><circle cx={-34} cy={-548} r={26} /><circle cx={34} cy={-548} r={26} /><path d="M-8 -550 H8" /></g>}
          <path d="M-4 -528 Q6 -518 -2 -510" fill="none" stroke={look.feat ?? INK} strokeWidth={4} strokeLinecap="round" />
          <Mouth face={face} open={open} feat={look.feat} />
        </g>
        {tube([rS, rE, rH], 40 * topW, look.top, 'ra')}
        {held?.({ l: lH, r: rH })}
        <HandShape at={rH} kind={pose.rh ?? 'open'} side={1} ang={pose.ra[0] + pose.ra[1]} look={look} />
      </g>
    </g>
  )
}
// # the clothes on the torso
const TopShape: React.FC<{ look: Look }> = ({ look }) => {
  const body = 'M-84 -424 Q-96 -420 -98 -380 L-100 -262 Q-100 -244 -80 -244 H80 Q100 -244 100 -262 L98 -380 Q96 -420 84 -424 Q40 -440 0 -440 Q-40 -440 -84 -424Z'
  return <g>
    <path d={body} fill={look.top} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <clipPath id="torsoClip"><path d={body} /></clipPath>
    <g clipPath="url(#torsoClip)"><rect x={40} y={-450} width={70} height={220} fill="url(#ht)" opacity={0.2} /></g>
    {look.topKind === 'hoodie' && <g>
      {/* # hood around the neck, pocket, drawstrings, ribbed hem */}
      <path d="M-60 -432 Q0 -396 60 -432 Q40 -452 0 -452 Q-40 -452 -60 -432Z" fill={look.topD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-14 -414 L-18 -366 M14 -414 L18 -366" stroke={C.navy} strokeWidth={6} strokeLinecap="round" />
      <circle cx={-18} cy={-362} r={6} fill={C.navy} /><circle cx={18} cy={-362} r={6} fill={C.navy} />
      <path d="M-58 -318 H58 L70 -268 H-70Z" fill={look.topD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-100 -258 H100" stroke={INK} strokeWidth={3} opacity={0.5} />
    </g>}
    {look.topKind === 'shirt' && <g>
      <path d="M-34 -436 L0 -404 L34 -436 L22 -446 L0 -428 L-22 -446Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M0 -404 V-250" stroke={INK} strokeWidth={3} />
      {[-380, -340, -300].map((yy) => <circle key={yy} cx={8} cy={yy} r={4} fill={INK} />)}
      {/* # check pattern lines */}
      {[-60, -30, 30, 60].map((xx) => <path key={xx} d={`M${xx} -430 V-246`} stroke={look.topD} strokeWidth={6} opacity={0.6} />)}
      {[-390, -340, -290].map((yy) => <path key={yy} d={`M-98 ${yy} H98`} stroke={look.topD} strokeWidth={6} opacity={0.5} />)}
    </g>}
    {look.topKind === 'suit' && <g>
      <path d="M-30 -438 L0 -330 L30 -438Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-8 -424 L8 -424 L12 -350 L0 -334 L-12 -350Z" fill={look.tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-30 -438 L-6 -320 L-40 -360 Z M30 -438 L6 -320 L40 -360Z" fill={look.topD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>}
    {look.topKind === 'tee' && <path d="M-36 -436 Q0 -404 36 -436" fill="none" stroke={INK} strokeWidth={4} />}
  </g>
}
// # a talking amount for frame f from word timings: 1 while the character's lines are being spoken
export const talkFrom = (f: number, spans: [number, number][]) => (spans.some(([a, b]) => f >= a && f < b) ? 1 : 0)
export const seeded = hash
