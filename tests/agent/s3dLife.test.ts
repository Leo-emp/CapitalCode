// # Tests for ambient life + transitions (art/s3d/life.ts, art/s3d/transition.ts)
import { expect, test } from 'vitest'
import { flicker, passBy, steam, sway } from '../../art/s3d/life'
import { flyThrough, whip } from '../../art/s3d/transition'
import type { CamKey } from '../../art/s3d/film'

test('sway stays within ±amp and differs by seed', () => {
  for (let t = 0; t < 10; t += 0.13) expect(Math.abs(sway(t, 1, 0.04))).toBeLessThanOrEqual(0.04 + 1e-9)
  expect(sway(1, 1)).not.toBe(sway(1, 2))
})
test('flicker stays in [0.85, 1]', () => {
  for (let t = 0; t < 10; t += 0.07) { const v = flicker(t, 3); expect(v).toBeGreaterThanOrEqual(0.85); expect(v).toBeLessThanOrEqual(1) }
})
test('passBy only during its window, ends at `to`', () => {
  expect(passBy(0.5, 1, 2, [0, 0, 0], [4, 0, 0])).toBeNull()
  expect(passBy(3.5, 1, 2, [0, 0, 0], [4, 0, 0])).toBeNull()
  expect(passBy(3, 1, 2, [0, 0, 0], [4, 0, 0])).toEqual([4, 0, 0])
})
test('steam returns n puffs with opacity in [0, 1]', () => {
  const s = steam(2.3, 1, 6)
  expect(s).toHaveLength(6)
  for (const q of s) { expect(q.o).toBeGreaterThanOrEqual(0); expect(q.o).toBeLessThanOrEqual(1) }
})
test('flyThrough: the camera leaves A heading the same way it enters B', () => {
  const A: CamKey[] = [{ u: 0, pos: [0, 1.6, 4], look: [0, 1.4, 0] }, { u: 1, pos: [0, 1.6, 3], look: [0, 1.4, 0] }]
  const B: CamKey[] = [{ u: 0, pos: [5, 1.6, 9], look: [5, 1.4, 5] }, { u: 1, pos: [5, 1.6, 8], look: [5, 1.4, 5] }]
  const { out, in: inn } = flyThrough(A, B)
  const dir = (k: CamKey) => { const d = [k.look[0] - k.pos[0], k.look[1] - k.pos[1], k.look[2] - k.pos[2]]; const n = Math.hypot(...d); return d.map((x) => x / n) }
  const a = dir(out[out.length - 1]), b = dir(inn[0])
  for (let i = 0; i < 3; i++) expect(a[i]).toBeCloseTo(b[i], 6)
})
test('whip blur peaks half-way', () => {
  const w = whip('r')
  expect(w(0.5)).toBeGreaterThan(w(0.3)); expect(w(0.5)).toBeGreaterThan(w(0.7)); expect(w(0)).toBe(0)
})
