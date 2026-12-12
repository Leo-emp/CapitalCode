// art/s3d/cam.ts
// -----------------------------------------------------------------------------
// Named camera moves for the 3D Shorts studio (spec §6b: the camera never stops).
// Each returns CamKey[] for a Shot (u = 0..1 across the shot, eased by film.tsx).
//   drift    slow sideways slide (the "always alive" default)
//   dollyIn  straight push from one point to another
//   orbit    circle around a look point at a fixed radius
//   craneUp  rise and pull back to an aerial view (ref7 0–7 s, 40–45 s)
//   follow   trail a subject along its path
//   chain    join several moves into one continuous shot
// -----------------------------------------------------------------------------
import type { V3 } from './look'
import type { CamKey } from './film'

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]

export function drift(look: V3, from: V3, side = 0.25, fov = 40): CamKey[] {
  // # camera's right vector in the ground plane
  const dx = look[0] - from[0], dz = look[2] - from[2], n = Math.hypot(dx, dz) || 1
  const right: V3 = [-dz / n * side, 0, dx / n * side]
  return [
    { u: 0, pos: from, look, fov },
    { u: 1, pos: add(from, right), look: add(look, [right[0] * 0.5, 0, right[2] * 0.5]), fov },
  ]
}

export const dollyIn = (look: V3, from: V3, to: V3, fov = 40): CamKey[] => [{ u: 0, pos: from, look, fov }, { u: 1, pos: to, look, fov }]

export function orbit(look: V3, radius: number, height: number, a0: number, a1: number, fov = 40, n = 5): CamKey[] {
  return Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), a = a0 + (a1 - a0) * u
    return { u, pos: [look[0] + Math.sin(a) * radius, height, look[2] + Math.cos(a) * radius] as V3, look, fov }
  })
}

export function craneUp(look: V3, from: V3, toHeight: number, back = 1.5, fov = 40): CamKey[] {
  const dx = from[0] - look[0], dz = from[2] - look[2], n = Math.hypot(dx, dz) || 1
  const end: V3 = [from[0] + (dx / n) * back, toHeight, from[2] + (dz / n) * back]
  const lookEnd: V3 = [look[0], look[1] - (toHeight - from[1]) * 0.3, look[2]]
  return [
    { u: 0, pos: from, look, fov },
    { u: 0.5, pos: [(from[0] + end[0]) / 2, from[1] + (toHeight - from[1]) * 0.6, (from[2] + end[2]) / 2], look: [look[0], (look[1] + lookEnd[1]) / 2, look[2]], fov },
    { u: 1, pos: end, look: lookEnd, fov },
  ]
}

export function follow(path: V3[], lookAhead: V3, dist: number, height: number, fov = 40): CamKey[] {
  if (path.length < 2) throw new Error('follow needs at least 2 path points')
  return path.map((p, i) => ({ u: i / (path.length - 1), pos: [p[0], p[1] + height, p[2] + dist] as V3, look: add(p, lookAhead), fov }))
}

// # join moves; shares should add up to 1 (they are normalised if not)
export function chain(...moves: { keys: CamKey[]; share: number }[]): CamKey[] {
  const total = moves.reduce((s, m) => s + m.share, 0) || 1
  const out: CamKey[] = []
  let c = 0
  for (const m of moves) {
    const sh = m.share / total
    for (const k of m.keys) {
      const u = c + k.u * sh
      if (out.length && u <= out[out.length - 1].u + 1e-9) continue // # the join point is already there
      out.push({ ...k, u })
    }
    c += sh
  }
  out[out.length - 1].u = 1
  return out
}
