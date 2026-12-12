// # Tests for cast acting (art/s3d/acting.ts): walks, entrances, reactions, gestures, hand-offs
import { expect, test } from 'vitest'
import { gestureOn, handOff, lookAt, react, walkPath } from '../../art/s3d/acting'
import { getPose } from '../../art/rig/pose'

const path = [{ at: 1, p: [0, 0, 0] as [number, number, number] }, { at: 3, p: [-2, 0, 0] as [number, number, number] }]

test('walkPath: waits at the start, moves monotonically, faces the way it walks, idles when still', () => {
  expect(walkPath(0.5, path).p).toEqual([0, 0, 0])
  let last = 1
  for (let t = 1; t <= 3; t += 0.1) { const x = walkPath(t, path).p[0]; expect(x).toBeLessThanOrEqual(last + 1e-9); last = x }
  expect(walkPath(2, path).flip).toBe(true)
  expect(walkPath(2, path).pose).not.toEqual(walkPath(2 + 7 / 30, path).pose)
  expect(walkPath(4, path).pose).toEqual(getPose('idle'))
  expect(walkPath(4, path).p).toEqual([-2, 0, 0])
})
test('react: anticipation squash first, back to idle after 0.8 s', () => {
  expect(react(1.05, 1, 'joy').squash).toBeLessThan(1)
  expect(react(1.85, 1, 'joy').pose).toEqual(getPose('idle'))
  expect(react(1.4, 1, 'surprise').pose.expression).toBe('shocked')
})
test('gestureOn: a gesture shortly after a stressed word, base pose otherwise', () => {
  const base = getPose('idle')
  expect(gestureOn(2.1, [2], base)).not.toEqual(base)
  expect(gestureOn(3, [2], base)).toEqual(base)
})
test('handOff: the item starts in the giver’s hand and ends in the taker’s', () => {
  const g: [number, number, number] = [0, 0, 0], k: [number, number, number] = [1, 0, 0]
  const a = handOff(1, 1, g, k), b = handOff(1 + 0.7, 1, g, k)
  expect(a.item).toEqual(handOff(0.5, 1, g, k).item)
  expect(b.item[0]).toBeGreaterThan(0.5)
  expect(b.item).toEqual(handOff(5, 1, g, k).item)
})
test('lookAt faces the target', () => {
  expect(lookAt([0, 0, 0], [-1, 0, 0]).flip).toBe(true)
  expect(lookAt([0, 0, 0], [1, 0, 0]).flip).toBe(false)
})
