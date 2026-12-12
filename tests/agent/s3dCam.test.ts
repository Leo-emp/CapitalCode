// # Tests for named camera moves (art/s3d/cam.ts)
import { expect, test } from 'vitest'
import { chain, craneUp, dollyIn, drift, follow, orbit } from '../../art/s3d/cam'
import type { CamKey } from '../../art/s3d/film'

const ok = (keys: CamKey[]) => {
  expect(keys.length).toBeGreaterThanOrEqual(2)
  expect(keys[0].u).toBe(0)
  expect(keys[keys.length - 1].u).toBe(1)
  for (let i = 1; i < keys.length; i++) expect(keys[i].u).toBeGreaterThan(keys[i - 1].u)
}
const L: [number, number, number] = [0, 1.3, 0]

test('every move is a valid key list', () => {
  ok(drift(L, [0, 1.6, 3]))
  ok(dollyIn(L, [0, 1.6, 4], [0, 1.4, 2]))
  ok(orbit(L, 3, 1.6, -0.4, 0.4))
  ok(craneUp(L, [0, 1.6, 3], 6))
  ok(follow([[0, 0, 0], [1, 0, 0], [2, 0, 0]], [0, 1.3, 0], 3, 1.6))
})
test('orbit keeps its radius around the look point', () => {
  for (const k of orbit(L, 3, 1.6, -0.4, 0.4)) expect(Math.hypot(k.pos[0] - L[0], k.pos[2] - L[2])).toBeCloseTo(3, 6)
})
test('craneUp ends at the requested height', () => {
  const k = craneUp(L, [0, 1.6, 3], 6)
  expect(k[k.length - 1].pos[1]).toBe(6)
})
test('chain joins moves at their share with no duplicate u', () => {
  const c = chain({ keys: dollyIn(L, [0, 1.6, 4], [0, 1.4, 2]), share: 0.4 }, { keys: orbit(L, 2, 1.4, 0, 0.5), share: 0.6 })
  ok(c)
  expect(c.some((k) => Math.abs(k.u - 0.4) < 1e-9)).toBe(true)
})
