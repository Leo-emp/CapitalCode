// art/s3d/act.ts
// -----------------------------------------------------------------------------
// Motion toolkit for the 3D Shorts studio (spec §4, §6b). Pure curves only:
// every video draws its OWN objects; these functions only say where/how big
// they are at time t. Times are seconds on the voice clock.
//
//   fall      gravity drop that rests on a floor
//   popIn     appear with an overshoot + vertical squash
//   growTo    eased value change (bars, levels, stacks)
//   arc       parabolic hop from A to B (coins, items handed over)
//   slam      drop onto a surface with a damped bounce (stamps, signs)
//   countUp   integer counter for numbers on screen
//   swap      state A -> state B cross-over with a dust-puff curve
//   stackCount how many timed events have happened (coins landed, houses built)
// -----------------------------------------------------------------------------
import type { V3 } from './look'

const EPS = 1e-9
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const lerp = (a: number, b: number, k: number) => a + (b - a) * k

// # gravity drop: null before t0; y0 at t0; rests at yEnd once it gets there
export function fall(t: number, t0: number, y0: number, yEnd: number, g = 9): number | null {
  if (t < t0) return null
  const y = y0 - 0.5 * g * (t - t0) ** 2
  return y <= yEnd ? yEnd : y
}
// # when a fall() lands
export const landedAt = (t0: number, y0: number, yEnd: number, g = 9) => t0 + Math.sqrt((2 * (y0 - yEnd)) / g)

// # pop in: ease-out-back scale (overshoot ~10 %) and a small vertical squash during the pop
export function popIn(t: number, t0: number, dur = 0.25): { s: number; sy: number } {
  const k = (t - t0) / dur
  if (k < 0) return { s: 0, sy: 0 }
  if (k >= 1 - EPS) return { s: 1, sy: 1 }
  const c = 1.9
  const s = 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2
  return { s, sy: 1 - 0.12 * Math.sin(k * Math.PI) }
}

// # eased value change (cubic out)
export function growTo(t: number, t0: number, dur: number, from: number, to: number): number {
  const k = (t - t0) / dur
  if (k <= 0) return from
  if (k >= 1 - EPS) return to
  return lerp(from, to, 1 - (1 - k) ** 3)
}

// # parabolic hop from a to b, peaking h above the higher end
export function arc(t: number, t0: number, dur: number, a: V3, b: V3, h: number): V3 | null {
  if (t < t0) return null
  const k = (t - t0) / dur
  if (k >= 1 - EPS) return [b[0], b[1], b[2]]
  const lift = 4 * (h + Math.abs(b[1] - a[1]) / 2) * k * (1 - k)
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + lift, lerp(a[2], b[2], k)]
}

// # drop `drop` metres onto y = 0 over `dur`, then a damped bounce that settles 0.3 s later
export function slam(t: number, t0: number, drop = 0.6, dur = 0.18): { y: number; squash: number } {
  if (t < t0) return { y: drop, squash: 1 }
  const a = t - t0 - dur
  if (a < -EPS) { const k = (t - t0) / dur; return { y: drop * (1 - k * k), squash: 1 } }
  if (a >= 0.3 - EPS) return { y: 0, squash: 1 }
  const y = Math.abs(Math.sin((a * Math.PI) / 0.15)) * 0.08 * drop * Math.exp(-a * 12)
  const squash = 1 - 0.25 * Math.exp(-a * 14) * Math.cos(a * 40)
  return { y, squash }
}

// # integer counter (eased like growTo)
export const countUp = (t: number, t0: number, dur: number, from: number, to: number) => Math.round(growTo(t, t0, dur, from, to))

// # state swap A -> B: weights a/b (smoothstep) and a dust puff that peaks half-way
export function swap(t: number, t0: number, dur = 0.35): { a: number; b: number; puff: number } {
  const raw = (t - t0) / dur
  if (raw <= 0) return { a: 1, b: 0, puff: 0 }
  if (raw >= 1 - EPS) return { a: 0, b: 1, puff: 0 }
  const k = clamp01(raw)
  const b = k * k * (3 - 2 * k)
  return { a: 1 - b, b, puff: Math.sin(k * Math.PI) }
}

// # how many of these timed events have happened by t
export const stackCount = (t: number, times: number[]) => times.reduce((n, x) => (x <= t ? n + 1 : n), 0)
