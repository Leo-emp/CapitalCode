// art/s3d/particles.tsx
// -----------------------------------------------------------------------------
// <Burst>: seeded particle bursts for money moments and impacts (spec §6b level 4):
// coins, confetti, sparkle, paper, dust. Deterministic per seed (same frame →
// same picture). The video passes the geometry + colours, so its look stays its own;
// this only moves them (gravity, spin, fade).
// -----------------------------------------------------------------------------
import React, { useMemo } from 'react'
import * as THREE from 'three'
import { rng, type V3 } from './look'

export type BurstKind = 'coins' | 'confetti' | 'sparkle' | 'paper' | 'dust'
const PHYS: Record<BurstKind, { speed: number; up: number; g: number; life: number; spin: number; drag: number }> = {
  coins: { speed: 1.4, up: 2.2, g: 9, life: 1.2, spin: 14, drag: 0 },
  confetti: { speed: 1.8, up: 2.6, g: 2.2, life: 2.2, spin: 9, drag: 0.6 },
  sparkle: { speed: 0.6, up: 0.4, g: 0, life: 0.7, spin: 3, drag: 1.5 },
  paper: { speed: 1.0, up: 1.6, g: 1.2, life: 2.4, spin: 4, drag: 0.8 },
  dust: { speed: 0.5, up: 0.25, g: -0.2, life: 1.0, spin: 1, drag: 2.0 },
}

export function Burst({ t, t0, p, kind, n = 24, seed = 1, geometry, colors, size = 1, floor = -Infinity }: {
  t: number; t0: number; p: V3; kind: BurstKind; n?: number; seed?: number
  geometry: THREE.BufferGeometry; colors: string[]; size?: number; floor?: number
}) {
  const parts = useMemo(() => {
    const r = rng(seed * 7919 + n)
    return Array.from({ length: n }, () => {
      const a = r() * Math.PI * 2, sp = PHYS[kind].speed * (0.5 + r())
      return { vx: Math.cos(a) * sp, vz: Math.sin(a) * sp * 0.6, vy: PHYS[kind].up * (0.6 + r() * 0.8), rx: r() * 6, ry: r() * 6, c: (r() * colors.length) | 0, s: 0.7 + r() * 0.6, delay: r() * 0.08 }
    })
  }, [seed, n, kind, colors.length])
  const mats = useMemo(() => colors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: kind === 'coins' ? 0.4 : 0, transparent: true, side: THREE.DoubleSide })), [colors.join(), kind]) // eslint-disable-line react-hooks/exhaustive-deps
  const ph = PHYS[kind]
  return (
    <group>
      {parts.map((q, i) => {
        const a = t - t0 - q.delay
        if (a < 0 || a > ph.life) return null
        const d = ph.drag > 0 ? (1 - Math.exp(-ph.drag * a)) / ph.drag : a // # drag-slowed travel
        const y = Math.max(floor, p[1] + q.vy * d - 0.5 * ph.g * a * a)
        const fade = Math.min(1, (ph.life - a) / 0.3)
        const m = mats[q.c]; m.opacity = fade
        return <mesh key={i} geometry={geometry} material={m} position={[p[0] + q.vx * d, y, p[2] + q.vz * d]} rotation={[q.rx + a * ph.spin, q.ry + a * ph.spin * 0.7, 0]} scale={size * q.s * (kind === 'sparkle' ? Math.sin((a / ph.life) * Math.PI) : 1)} castShadow={kind === 'coins'} />
      })}
    </group>
  )
}
