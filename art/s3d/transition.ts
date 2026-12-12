// art/s3d/transition.ts
// -----------------------------------------------------------------------------
// Set-to-set transitions that keep motion going (spec §6b level 1):
//   flyThrough  camera pushes into A (a door, window, object) and comes out
//               already moving the same way in B
//   whip        fast pan: a blur-strength curve for the PostFX motion blur
//   matchCut    a shape that carries across the cut (overlay layer draws it)
// -----------------------------------------------------------------------------
import type { CamKey } from './film'
import type { V3 } from './look'

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]) || 1
const scale = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]

export function flyThrough(aKeys: CamKey[], bKeys: CamKey[], push = 0.9): { out: CamKey[]; in: CamKey[] } {
  const last = aKeys[aKeys.length - 1], first = bKeys[0]
  const dA = sub(last.look, last.pos)
  const outEnd: CamKey = { ...last, pos: [last.pos[0] + dA[0] * push, last.pos[1] + dA[1] * push, last.pos[2] + dA[2] * push] }
  // # B starts on the same heading as A ended, at B's own distance from its look point
  const dist = len(sub(first.look, first.pos))
  const dir = scale(dA, 1 / len(dA))
  const inStart: CamKey = { ...first, pos: sub(first.look, scale(dir, dist)) }
  return { out: [...aKeys.slice(0, -1), outEnd], in: [inStart, ...bKeys.slice(1)] }
}

// # whip pan: blur amount over the transition (0 → peak at u = 0.5 → 0); `dir` for the shader
export function whip(dir: 'l' | 'r'): ((u: number) => number) & { dir: 1 | -1 } {
  const f = ((u: number) => Math.sin(Math.min(1, Math.max(0, u)) * Math.PI) ** 2) as ((u: number) => number) & { dir: 1 | -1 }
  f.dir = dir === 'r' ? 1 : -1
  return f
}

export const matchCut = (shape: 'circle' | 'rect', dur = 0.3) => ({ shape, dur })
