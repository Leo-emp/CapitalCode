// art/s3d/jobs/incomes3/kit.tsx
// -----------------------------------------------------------------------------
// "One Job, Three Paychecks" (3D Shorts studio proof video, 2026-12-12).
// Pieces drawn for THIS video only (isolation gate: nothing here is shared):
//   W()        voice clock — the time a word is spoken (from data.json)
//   C          palette: bright, clean, neutral light (owner: "neutral and bright like ref")
//   Coin*      falling / stacked gold coins
//   Jar        the hero's money jar — the thread through every set
//   Tap        numbered income tap (1 red active, 2 blue passive, 3 green portfolio)
//   Tag        world label (ref7 dark pill, monospace) that pops in on its word
//   Shell      floor + walls of an interior set
// -----------------------------------------------------------------------------
import React from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { M, std, emit, geo, rbox, boxUV, type V3 } from '../../look'
import { label, mat } from '../../mats'
import { rng } from '../../look'
import { popIn } from '../../act'
import data from './data.json'

export const FPS = 30
export const FRAMES = data.frames
type DW = { t: string; s: number; e: number; sid: string }
const WORDS = data.words as DW[]
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '')

// # when is `word` spoken in sentence `sid` (nth time)? Throws on a typo so a wrong cue never ships silently
export function W(sid: string, word: string, nth = 1): number {
  const hits = WORDS.filter((w) => w.sid === sid && norm(w.t) === norm(word))
  const h = hits[nth - 1]
  if (!h) throw new Error(`incomes3: word "${word}" #${nth} not in ${sid}`)
  return h.s
}
export const S = (sid: string) => WORDS.find((w) => w.sid === sid)!.s          // # sentence start
export const E = (sid: string) => [...WORDS].reverse().find((w) => w.sid === sid)!.e // # sentence end
export const END = WORDS[WORDS.length - 1].e

// # palette
export const C = {
  red: '#e8463a', blue: '#2f8fe8', green: '#2fb36a', gold: '#ffc93a', navy: '#22314a',
  cream: '#f6efe2', ink: '#1d1f24', steel: '#d7dbe2', wood: '#b9774a', dark: '#2b2f36',
}
export const TAPCOL = [C.red, C.blue, C.green]

// # geometry shorthands (cached)
// # real-size UVs: one texture tile = 1 m on every face (a 0..1 box smeared one plank across a 6 m floor)
export const box = (w: number, h: number, d: number) => boxUV(w, h, d, 1, 1)
export const cyl = (a: number, b: number, h: number, n = 32) => geo(`i3c${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n))
export const sph = (r: number, n = 24) => geo(`i3s${r},${n}`, () => new THREE.SphereGeometry(r, n, Math.max(8, n * 0.6)))
export const torus = (r: number, t: number, arc = Math.PI * 2) => geo(`i3t${r},${t},${arc}`, () => new THREE.TorusGeometry(r, t, 14, 48, arc))

// -----------------------------------------------------------------------------
// coins
// -----------------------------------------------------------------------------
export const coinGeo = () => cyl(0.045, 0.045, 0.009, 28)
export const coinMat = () => std('i3coin', C.gold, { metal: 0.45, rough: 0.22, emissive: '#b37a00', ei: 0.35, env: 1.3 })
export const G = 9

// # a stream: one coin every `every` s from t0 to t1, falling from `top` to the level `floor(t)`
export function CoinStream({ t, t0, t1, from, floor, every = 0.16, seed = 1, spread = 0.03 }: { t: number; t0: number; t1: number; from: V3; floor: number; every?: number; seed?: number; spread?: number }) {
  const g = coinGeo(), m = coinMat()
  const out: React.ReactNode[] = []
  for (let s = t0, i = 0; s < t1; s += every, i++) {
    const a = t - s
    if (a < 0) break
    const y = from[1] - 0.5 * G * a * a
    if (y < floor) continue
    out.push(<mesh key={i} geometry={g} material={m} position={[from[0] + Math.sin(i * 1.7 + seed) * spread, y, from[2] + Math.cos(i * 2.3 + seed) * spread]} rotation={[a * 9 + i, i, a * 6]} castShadow />)
  }
  return <group>{out}</group>
}
// # how many coins of a stream have landed by t
export const landed = (t: number, t0: number, t1: number, drop: number, every = 0.16) => {
  const fall = Math.sqrt((2 * drop) / G)
  let n = 0
  for (let s = t0; s < t1; s += every) if (t >= s + fall) n++
  return n
}

// # loose pile of n coins inside a circle of radius r (layers of 9)
export function CoinPile({ n, p, r = 0.11 }: { n: number; p: V3; r?: number }) {
  const g = coinGeo(), m = coinMat()
  return (
    <group position={p}>
      {Array.from({ length: n }, (_, k) => {
        const a = k * 2.399, rr = r * Math.sqrt(((k * 7) % 13) / 13)
        return <mesh key={k} geometry={g} material={m} position={[Math.cos(a) * rr, 0.012 + Math.floor(k / 9) * 0.0105, Math.sin(a) * rr]} rotation={[0.25 * Math.sin(k * 1.9), k, 0.25 * Math.cos(k * 1.3)]} />
      })}
    </group>
  )
}
// # neat stack of n coins
export function CoinStack({ n, p }: { n: number; p: V3 }) {
  const g = coinGeo(), m = coinMat()
  return <group position={p}>{Array.from({ length: n }, (_, k) => <mesh key={k} geometry={g} material={m} position={[Math.sin(k * 3.1) * 0.004, 0.005 + k * 0.0098, Math.cos(k * 2.3) * 0.004]} rotation={[0, k * 0.7, 0]} castShadow />)}</group>
}

// -----------------------------------------------------------------------------
// the hero's jar (glass, rims, highlight, YOU label); coins inside = `coins`
// -----------------------------------------------------------------------------
export function Jar({ p, coins, s = 1, name = 'YOU' }: { p: V3; coins: number; s?: number; name?: string }) {
  const lab = label('i3jar' + name, 256, 128, (g) => { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(6, 6, 244, 116, 18); g.fill(); g.fillStyle = C.navy; g.font = '900 64px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, 128, 68) })
  return (
    <group position={p} scale={s}>
      <CoinPile n={coins} p={[0, 0.005, 0]} r={0.13} />
      <mesh geometry={cyl(0.17, 0.165, 0.4, 48)} position={[0, 0.2, 0]} renderOrder={2}><meshStandardMaterial color="#d6efff" transparent opacity={0.26} roughness={0.06} envMapIntensity={0.6} depthWrite={false} /></mesh>
      {[0.006, 0.4].map((y) => <mesh key={y} geometry={torus(0.17, 0.012)} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><meshStandardMaterial color="#eef8ff" roughness={0.15} transparent opacity={0.85} /></mesh>)}
      <mesh position={[-0.075, 0.21, 0.158]} rotation={[0, -0.4, 0]}><planeGeometry args={[0.025, 0.31]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.5} toneMapped={false} /></mesh>
      <mesh position={[0, 0.12, 0.172]}><planeGeometry args={[0.17, 0.085]} /><meshStandardMaterial map={lab} transparent roughness={0.6} /></mesh>
    </group>
  )
}

// -----------------------------------------------------------------------------
// numbered income tap: wall flange, spout, cross handle (turns open/shut), badge
// open = 0..1 (handle angle + flow); badge scale pops with `badge`
// -----------------------------------------------------------------------------
export function Tap({ p, n, open, badge = 1 }: { p: V3; n: 1 | 2 | 3; open: number; badge?: number }) {
  const col = TAPCOL[n - 1]
  const chrome = std('i3chrome', '#e6e9ee', { metal: 1, rough: 0.12, env: 1.6 })
  const paint = std('i3tap' + n, col, { rough: 0.25, env: 1.1 })
  const b = label('i3badge' + n, 256, 256, (g) => { g.fillStyle = col; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = '900 150px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 128, 140) })
  return (
    <group position={p}>
      <M g={cyl(0.09, 0.09, 0.04)} m={chrome} r={[Math.PI / 2, 0, 0]} p={[0, 0, 0.02]} />
      <M g={cyl(0.05, 0.05, 0.26)} m={paint} r={[Math.PI / 2, 0, 0]} p={[0, 0, 0.15]} />
      <mesh geometry={torus(0.09, 0.05, Math.PI / 2)} material={paint} position={[0, -0.09, 0.28]} rotation={[0, Math.PI / 2, 0]} castShadow />
      <M g={cyl(0.058, 0.05, 0.08)} m={chrome} p={[0, -0.15, 0.37]} />
      {/* # cross handle on top, turns a quarter when opened */}
      <group position={[0, 0.07, 0.15]} rotation={[0, open * Math.PI / 2, 0]}>
        <M g={cyl(0.018, 0.018, 0.08)} m={chrome} p={[0, 0.04, 0]} />
        <M g={rbox(0.2, 0.03, 0.03, 0.01)} m={paint} p={[0, 0.085, 0]} />
        <M g={rbox(0.03, 0.03, 0.2, 0.01)} m={paint} p={[0, 0.085, 0]} />
      </group>
      <mesh position={[-0.2, 0.12, 0.06]} scale={badge}><circleGeometry args={[0.075, 40]} /><meshStandardMaterial map={b} transparent roughness={0.5} emissive="#ffffff" emissiveMap={b} emissiveIntensity={0.35} /></mesh>
    </group>
  )
}
// # spout mouth position relative to the tap origin
export const SPOUT: V3 = [0, -0.2, 0.37]

// -----------------------------------------------------------------------------
// world tag: dark pill, coloured border + monospace text; faces the camera; pops in at t0
// -----------------------------------------------------------------------------
const tagTex = (text: string, col: string) => label('i3tag' + text + col, 640, 150, (g) => {
  g.clearRect(0, 0, 640, 150); g.fillStyle = 'rgba(16,20,26,0.93)'; g.beginPath(); g.roundRect(6, 12, 628, 126, 26); g.fill()
  g.lineWidth = 7; g.strokeStyle = col; g.stroke()
  g.fillStyle = col; g.font = `700 ${text.length > 13 ? 58 : 70}px JetBrains Mono, monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 320, 78)
})
export function Tag({ t, t0, t1 = 1e9, p, text, col = '#5ee08a', w = 0.5 }: { t: number; t0: number; t1?: number; p: V3; text: string; col?: string; w?: number }) {
  const cam = useThree((s) => s.camera)
  const ref = React.useRef<THREE.Mesh>(null)
  useFrame(() => { if (ref.current) ref.current.quaternion.copy(cam.quaternion) })
  if (t < t0 || t > t1) return null
  const { s, sy } = popIn(t, t0, 0.28)
  const out = t1 < 1e8 ? Math.min(1, (t1 - t) / 0.15) : 1
  return <mesh ref={ref} position={p} scale={[s * out, sy * out, 1]} renderOrder={6}><planeGeometry args={[w, w * 150 / 640]} /><meshBasicMaterial map={tagTex(text, col)} transparent toneMapped={false} depthTest={false} /></mesh>
}

// -----------------------------------------------------------------------------
// interior shell: floor, back wall, side wall (left), skirting
// -----------------------------------------------------------------------------
// # hole = window opening in the back wall {x centre, y bottom, w, h}
export function Shell({ w, d, h, floor, wall, side = true, skirt = '#ffffff', z = 0, hole }: { w: number; d: number; h: number; floor: THREE.Material; wall: THREE.Material; side?: boolean; skirt?: string; z?: number; hole?: { x: number; y: number; w: number; h: number } }) {
  const sk = std('i3skirt' + skirt, skirt, { rough: 0.5 })
  const zb = -d / 2
  const back = hole ? (() => {
    const l = hole.x - hole.w / 2 + w / 2, r = w / 2 - (hole.x + hole.w / 2), top = h - hole.y - hole.h
    return <>
      <M g={box(l, h, 0.1)} m={wall} p={[-w / 2 + l / 2, h / 2, zb]} cast={false} />
      <M g={box(r, h, 0.1)} m={wall} p={[w / 2 - r / 2, h / 2, zb]} cast={false} />
      <M g={box(hole.w, hole.y, 0.1)} m={wall} p={[hole.x, hole.y / 2, zb]} cast={false} />
      <M g={box(hole.w, top, 0.1)} m={wall} p={[hole.x, h - top / 2, zb]} cast={false} />
    </>
  })() : <M g={box(w, h, 0.1)} m={wall} p={[0, h / 2, zb]} cast={false} />
  return (
    <group position={[0, 0, z]}>
      <M g={box(w, 0.1, d)} m={floor} p={[0, -0.05, 0]} cast={false} />
      {back}
      <M g={box(w, 0.12, 0.03)} m={sk} p={[0, 0.06, -d / 2 + 0.065]} />
      {side && <><M g={box(0.1, h, d)} m={wall} p={[-w / 2, h / 2, 0]} cast={false} /><M g={box(0.03, 0.12, d)} m={sk} p={[-w / 2 + 0.065, 0.06, 0]} /></>}
    </group>
  )
}

// # small glowing bulb mesh
export const Bulb = ({ p, r = 0.05, col = '#fff1c8', k = 2.2 }: { p: V3; r?: number; col?: string; k?: number }) => (
  <mesh position={p} geometry={sph(r, 16)}><primitive object={emit('i3bulb' + col + k, col, k)} attach="material" /></mesh>
)

// # seconds since t0, clamped 0..1 over dur, eased (cubic out)
export const easeOut = (t: number, t0: number, dur: number) => { const k = Math.min(1, Math.max(0, (t - t0) / dur)); return 1 - Math.pow(1 - k, 3) }
export const smooth = (t: number, t0: number, dur: number) => { const k = Math.min(1, Math.max(0, (t - t0) / dur)); return k * k * (3 - 2 * k) }

// # scale a geometry's UVs so a tiled surface sits at real size on non-box shapes (roofs, cones)
const UVC = new Map<string, THREE.BufferGeometry>()
export function uvScale(key: string, g: THREE.BufferGeometry, su: number, sv: number) {
  if (UVC.has(key)) return UVC.get(key)!
  const uv = g.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv)
  uv.needsUpdate = true
  UVC.set(key, g)
  return g
}

// # an irregular leafy lump (not a perfect ball): icosphere pushed in and out by smooth seeded waves
export const lumpGeo = (seed: number) => geo(`i3lump${seed % 6}`, () => {
  const g = new THREE.IcosahedronGeometry(1, 4), p = g.attributes.position as THREE.BufferAttribute, s = (seed % 6) * 1.7
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    const k = 1 + 0.13 * Math.sin(3.1 * x + s) * Math.cos(2.7 * y + 2 * s) + 0.09 * Math.sin(5.3 * z + 3 * s) + 0.05 * Math.sin(9 * x + 7 * y + s)
    p.setXYZ(i, x * k, y * k * 0.92, z * k)
  }
  g.computeVertexNormals()
  return g
})
// # leafy foliage: a seeded cluster of leaf-textured lumps (v3: replaces single flat-shaded balls)
export function Foliage({ p, r, n = 6, col = '#4f8f3e', seed = 1, t = 0 }: { p: V3; r: number; n?: number; col?: string; seed?: number; t?: number }) {
  const lumps = React.useMemo(() => {
    const g = rng(seed)
    return Array.from({ length: n }, (_, i) => {
      const a = g() * Math.PI * 2, up = (g() - 0.3) * 0.7, d = i === 0 ? 0 : r * (0.45 + g() * 0.35)
      return { o: [Math.cos(a) * d, up * r, Math.sin(a) * d] as V3, s: r * (i === 0 ? 0.8 : 0.5 + g() * 0.35), rot: g() * 6, shade: g() }
    })
  }, [n, r, seed])
  const m1 = mat.leaves(col), m2 = mat.leaves(col === '#4f8f3e' ? '#5f9f48' : col)
  return (
    <group position={p}>
      {lumps.map((l, i) => <mesh key={i} geometry={lumpGeo(seed * 7 + i)} material={l.shade > 0.5 ? m1 : m2} position={l.o} scale={[l.s, l.s * 0.9, l.s]} rotation={[0, l.rot + Math.sin(t * 0.8 + i) * 0.03, 0]} castShadow receiveShadow />)}
    </group>
  )
}
