// # Tests for the S3D motion toolkit (art/s3d/act.ts): pure curves every video uses to move its own objects
import { expect, test } from 'vitest'
import { arc, countUp, fall, growTo, landedAt, popIn, slam, stackCount, swap } from '../../art/s3d/act'

test('fall: null before start, y0 at start, rests at yEnd after landing', () => {
  expect(fall(0.99, 1, 2, 1)).toBeNull()
  expect(fall(1, 1, 2, 1)).toBeCloseTo(2, 6)
  expect(fall(landedAt(1, 2, 1) + 0.5, 1, 2, 1)).toBe(1)
  expect(landedAt(0, 2, 1, 9)).toBeCloseTo(Math.sqrt(2 / 9), 6)
})
test('popIn: hidden before, overshoots, settles to 1', () => {
  expect(popIn(0.9, 1)).toEqual({ s: 0, sy: 0 })
  expect(popIn(1.25, 1)).toEqual({ s: 1, sy: 1 })
  const peak = Math.max(...Array.from({ length: 25 }, (_, i) => popIn(1 + i / 100, 1).s))
  expect(peak).toBeGreaterThan(1.02)
})
test('growTo reaches its target exactly', () => {
  expect(growTo(0, 1, 1, 10, 50)).toBe(10)
  expect(growTo(2, 1, 1, 10, 50)).toBe(50)
  expect(growTo(1.5, 1, 1, 10, 50)).toBeGreaterThan(30) // cubic out: past halfway at half time
})
test('arc hops above both ends and lands on b', () => {
  expect(arc(0.5, 1, 1, [0, 0, 0], [1, 0.5, 0], 0.3)).toBeNull()
  expect(arc(1.5, 1, 1, [0, 0, 0], [1, 0.5, 0], 0.3)![1]).toBeGreaterThan(0.5)
  expect(arc(3, 1, 1, [0, 0, 0], [1, 0.5, 0], 0.3)).toEqual([1, 0.5, 0])
})
test('slam drops, bounces and settles', () => {
  expect(slam(0.99, 1).y).toBeCloseTo(0.6, 6)
  const end = slam(1 + 0.18 + 0.3, 1)
  expect(end.y).toBeCloseTo(0, 3); expect(end.squash).toBeCloseTo(1, 3)
  const hit = slam(1.18, 1)
  expect(hit.squash).toBeLessThan(1)
})
test('countUp is an integer and exact at the end', () => {
  expect(countUp(5, 1, 1, 60, 140)).toBe(140)
  expect(Number.isInteger(countUp(1.3, 1, 1, 60, 140))).toBe(true)
  expect(countUp(0, 1, 1, 60, 140)).toBe(60)
})
test('swap: B fully on at the end, puff peaks mid-way', () => {
  expect(swap(1.35, 1).b).toBe(1)
  expect(swap(0.9, 1).a).toBe(1)
  const samples = Array.from({ length: 21 }, (_, i) => swap(1 + (i / 20) * 0.35, 1).puff)
  expect(samples.indexOf(Math.max(...samples))).toBe(10)
})
test('stackCount counts times reached', () => {
  expect(stackCount(1, [0, 0.5, 1, 2])).toBe(3)
})
