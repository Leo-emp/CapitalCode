// ============================================================
// INK CAST ADAPTER (owner 2026-12-12: "can we use our exact usual characters")
// Draws the REAL CapitalCode HD cast (art/rig/hd/CharacterHD, the same hero,
// buyer, roomie… as every other CC video) inside ink-style scenes.
//
// It takes exactly the same props as the ink Actor (art/ink/you.tsx), so a
// scene only swaps its import; the ink pose (blended, sprung) is converted
// joint by joint into a rig pose:
//   ink arm [shoulder, elbow], + = outward/up        → rig arm sh/el, + = toward screen-left
//   so the right arm flips sign, the left arm keeps it.
// A thick ink outline (SVG dilate filter) is drawn around the whole figure so
// the smooth HD drawing sits in the outlined ink world.
// ============================================================

import React from 'react'
import { CharacterHD, getLookHD, HD_SKELETON } from '../rig/hd/CharacterHD'
import { POSES as RIG, mixPose as rigMix, handPosition, footDrop, type Pose as RigPose, type HandShape, type ExpressionId } from '../rig/pose'
import { INK, clamp01 } from './kit'
import type { ActorProps, Face, Hand } from './you'

// # ink face → rig expression (the rig has no 'sleep': we close the eyes with the blink lid instead)
const FACE: Record<Face, ExpressionId> = {
  smile: 'smiling', grin: 'smiling', shock: 'shocked', worried: 'worried', sad: 'worried',
  neutral: 'neutral', smug: 'smug', cool: 'smug', sleep: 'neutral',
}

// # ink hand → rig hand; an arm hanging down gets the relaxed 'rest' hand like in every CC video
const hand = (h: Hand | undefined, sh: number): HandShape => (h === undefined || (sh < 20 && h === 'open') ? 'rest' : h)

// # same on-screen size: ink figure ≈ 650 px tall at s = 1 (feet 0 → hair top ≈ -650)
const INK_H = 650
const HEAD_TOP = 204
const RIG_H = footDrop(RIG.idle, HD_SKELETON) + HEAD_TOP

// # One arm, ink → rig (side +1 = right arm: rig angles flip sign).
// # Arms folding INWARD (ink elbow < -40: "hold in front", "hold up a phone") cannot copy angles: the rig's longer
// # upper arm puts those hands on the hips. They blend between the rig's own approved holds instead:
// #   ink hold   [18, -105] → rig carry (-8, 74, fo .56)  hands in front of the chest
// #   ink holdUp [60,  -85] → rig phone ( 2,122, fo .66)  hands up by the face
const armOf = (a: [number, number], h: Hand | undefined, side: 1 | -1) => {
  if (a[1] < -40) {
    const t = clamp01((a[0] - 18) / 42)
    const sh = -8 + 10 * t, el = 74 + 48 * t, fo = 0.56 + 0.1 * t
    return { sh: side === 1 ? sh : -sh, el: side === 1 ? el : -el, up: 0.88 - 0.04 * t, fo, hand: 'hold' as HandShape }
  }
  return { sh: -side * a[0], el: -side * a[1], up: 1, fo: 1, hand: hand(h, a[0]) }
}

// # ink pose → rig pose (exported for tests / stills)
export const toRig = (p: ActorProps['pose'], face: Face): RigPose => {
  // # legs: ink walk keys swing ±16° → blend the rig's own walk cycle; otherwise the rig's standing legs
  const swing = (p.legL ?? 0) - (p.legR ?? 0)
  const legs = p.sit ? RIG.sit : Math.abs(swing) > 2 ? rigMix(RIG.walkB, RIG.walkA, clamp01((-swing / 32) + 0.5)) : RIG.idle
  return {
    r: armOf(p.ra, p.rh, 1),
    l: armOf(p.la, p.lh, -1),
    rl: legs.rl, ll: legs.ll,
    head: p.head ?? 0, lean: p.lean ?? 0, bob: (p.bob ?? 0) * 1.1,
    expression: FACE[face] ?? 'neutral',
  }
}

// # look ids the ink scenes use that are named differently in the HD cast
const LOOK_ID: Record<string, string> = { you: 'hero', sam: 'roomie', suit: 'buyer', mia: 'guest' }

export const Actor: React.FC<ActorProps> = ({ look, pose, face = 'smile', x, y, s = 1, flip = false, f, seed = 0, lookDir = 0, held }) => {
  const id = typeof look === 'string' ? (LOOK_ID[look] ?? look) : 'hero'
  const k = (INK_H / RIG_H) * s                       // # rig units → screen px
  const rp = toRig(pose, face)
  // # life: blink every ~3.3 s (staggered), breathing, a glance toward lookDir; sleep = eyes shut
  const blinkOn = (f + seed * 37) % 100 < 4
  const life = { blink: face === 'sleep' ? 1 : blinkOn ? 1 : 0, breath: Math.sin((f + seed * 13) / 22), headTurn: lookDir * 5 + Math.sin((f + seed * 7) / 40) * 1.5 }
  // # props held at the hands: hand points in ink character space (what `held` expects)
  const hp = (side: 'r' | 'l'): [number, number] => {
    const h = handPosition(rp, side, HD_SKELETON)
    return [h.x * (k / s), h.y * (k / s)]
  }
  const fid = `ink-ol-${seed}-${id}`
  return (
    <g>
      <defs>
        {/* # ink outline: grow the figure's silhouette by ~4 px and fill it ink-black behind the drawing */}
        <filter id={fid} x="-20%" y="-10%" width="140%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="grow" />
          <feFlood floodColor={INK} result="ink" />
          <feComposite in="ink" in2="grow" operator="in" result="outline" />
          <feMerge><feMergeNode in="outline" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* # soft ground shadow (like the ink cast) */}
      <ellipse cx={x} cy={y + 4 * s} rx={110 * s} ry={16 * s} fill={INK} opacity={0.12} />
      <g filter={`url(#${fid})`}>
        <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`}>
          <CharacterHD pose={rp} look={getLookHD(id)} frame={f} life={life} />
        </g>
      </g>
      {held && <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{held({ l: hp('l'), r: hp('r') })}</g>}
    </g>
  )
}
