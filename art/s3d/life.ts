// art/s3d/life.ts
// -----------------------------------------------------------------------------
// Ambient life curves (spec §6b level 4): something in the world is always
// alive. Each video applies these to its OWN objects (plants, lamps, cars,
// people outside, steam). Pure functions of time + seed.
// -----------------------------------------------------------------------------
import type { V3 } from './look'

const TAU = Math.PI * 2

// # gentle sway (plants, hanging signs, curtains): two sines, never beyond ±amp
export const sway = (t: number, seed: number, amp = 0.04, hz = 0.35) =>
  amp * (0.7 * Math.sin(TAU * hz * t + seed) + 0.3 * Math.sin(TAU * hz * 2.3 * t + seed * 1.7))

// # light flicker / neon hum: 0.85..1
export const flicker = (t: number, seed: number) =>
  0.85 + 0.15 * (0.5 + 0.5 * Math.sin(TAU * 0.9 * t + seed) * Math.cos(TAU * 0.37 * t + seed * 2.1))

// # looping offset 0..span (clouds, conveyor, scrolling street)
export const drift = (t: number, speed: number, span: number, seed = 0) => {
  const v = (t * speed + seed * span * 0.37) % span
  return v < 0 ? v + span : v
}

// # something crossing the frame once (car, cyclist, pedestrian): null outside its window
export function passBy(t: number, t0: number, dur: number, from: V3, to: V3): V3 | null {
  if (t < t0 || t > t0 + dur) return null
  const k = (t - t0) / dur
  return [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k, from[2] + (to[2] - from[2]) * k]
}

// # rising steam puffs above a cup/pot (relative to the mouth): position, size, opacity
export function steam(t: number, seed: number, n = 6): { p: V3; s: number; o: number }[] {
  return Array.from({ length: n }, (_, i) => {
    const ph = (t * 0.6 + i / n + seed * 0.13) % 1
    return { p: [Math.sin(seed + i * 1.7 + t) * 0.03 + ph * 0.02, ph * 0.35, Math.cos(seed + i) * 0.02] as V3, s: 0.03 + ph * 0.08, o: Math.sin(ph * Math.PI) * 0.5 }
  })
}
