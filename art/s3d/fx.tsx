// art/s3d/fx.tsx
// -----------------------------------------------------------------------------
// S3D effects (ref6 signature devices):
//   <Glow>      neon yellow-green outline around the key object, switched on ON
//               the spoken word (ref: broom, carbon sheet, autoclave...). Built as
//               an inverted hull (back faces of a slightly bigger copy) with an
//               over-bright colour, so PostFX bloom turns it into a soft halo.
//   <GlowCard>  the same glow for flat things (cut-out props, paper, tickets):
//               a rounded-rect neon frame + soft additive halo plane.
//   <Sparkles>  little 4-point star twinkles on shiny things.
//   <Dust>      floating light motes drifting through every set.
//   <Shaft>     soft volumetric light beam (window light).
// All take `f` (frame) so everything is deterministic for Remotion.
// -----------------------------------------------------------------------------
import React, { useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { tex, paint, rng, type V3 } from './look'

export const GLOW = '#d9ff3c'

// on/off envelope: fades in over 5 frames at `on`, pulses, fades out at `off`
export function glowAmt(f: number, on: number, off = on + 45) {
  if (f < on || f > off + 8) return 0
  const a = Math.min(1, (f - on) / 5) * Math.min(1, (off + 8 - f) / 8)
  return a * (0.85 + 0.15 * Math.sin((f - on) * 0.35))
}

// # inverted hull glow around ANY children (meshes, nested prop components):
// every mesh inside is mirrored by a hull mesh whose vertices are pushed out
// along their normals (`thick` metres) and drawn back-faces-only in neon.
const hullMat = (thick: number) => new THREE.ShaderMaterial({
  uniforms: { color: { value: new THREE.Color(GLOW).multiplyScalar(2.6) }, thick: { value: thick }, amt: { value: 1 } },
  vertexShader: `uniform float thick; void main(){ vec3 p = position + normalize(normal) * thick; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`,
  fragmentShader: `uniform vec3 color; uniform float amt; void main(){ gl_FragColor = vec4(color * amt, amt); }`,
  side: THREE.BackSide, transparent: true, depthWrite: false, toneMapped: false,
})
export function Glow({ amt, thick = 0.012, children }: { amt: number; thick?: number; scale?: number; children: React.ReactNode }) {
  const src = React.useRef<THREE.Group>(null)
  const hull = React.useRef<THREE.Group>(null)
  const m = useMemo(() => hullMat(thick), [thick])
  m.uniforms.amt.value = amt
  useFrame(() => {
    const H = hull.current, S = src.current
    if (!H || !S) return
    H.visible = amt > 0.01
    if (!H.visible) return
    S.updateWorldMatrix(true, true)
    const meshes: THREE.Mesh[] = []
    S.traverse((o) => { if ((o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry?.attributes?.normal) meshes.push(o as THREE.Mesh) })
    while (H.children.length < meshes.length) { const h = new THREE.Mesh(undefined, m); h.matrixAutoUpdate = false; h.matrixWorldAutoUpdate = false; h.frustumCulled = false; H.add(h) }
    H.children.forEach((c, i) => {
      const h = c as THREE.Mesh
      if (i >= meshes.length) { h.visible = false; return }
      h.visible = true; h.geometry = meshes[i].geometry; h.material = m
      h.matrixWorld.copy(meshes[i].matrixWorld)
    })
  }, -1)
  return (
    <>
      <group ref={src}>{children}</group>
      <group ref={hull} />
    </>
  )
}

// # flat prop drawn in the cast's ink style (canvas card standing in 3D)
export function CardProp({ id, w, h, draw, p = [0, 0, 0], r = [0, 0, 0], px = 512, shadow = true, glow = 0.12 }: {
  id: string; w: number; h: number; draw: (g: CanvasRenderingContext2D, W: number, H: number) => void
  p?: V3; r?: V3; px?: number; shadow?: boolean; glow?: number
}) {
  const H = Math.round((px * h) / w)
  const t = tex('card' + id, () => paint(px, H, (g) => draw(g, px, H)))
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9, emissive: new THREE.Color('#ffffff'), emissiveMap: t, emissiveIntensity: glow }), [t, glow])
  const depth = useMemo(() => new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 }), [t])
  return (
    <mesh position={p} rotation={r} material={mat} customDepthMaterial={depth} castShadow={shadow}>
      <planeGeometry args={[w, h]} />
    </mesh>
  )
}

// # neon frame for flat things: w x h in metres, facing +z
export function GlowCard({ w, h, amt, p = [0, 0, 0], r = [0, 0, 0], pad = 0.04 }: { w: number; h: number; amt: number; p?: V3; r?: V3; pad?: number }) {
  const ring = useMemo(() => {
    const s = new THREE.Shape(), W = w / 2 + pad, H = h / 2 + pad, rr = Math.min(W, H) * 0.25, t = 0.022
    const rect = (sh: THREE.Shape | THREE.Path, W: number, H: number, rr: number) => {
      sh.moveTo(-W + rr, -H); sh.lineTo(W - rr, -H); sh.quadraticCurveTo(W, -H, W, -H + rr); sh.lineTo(W, H - rr); sh.quadraticCurveTo(W, H, W - rr, H)
      sh.lineTo(-W + rr, H); sh.quadraticCurveTo(-W, H, -W, H - rr); sh.lineTo(-W, -H + rr); sh.quadraticCurveTo(-W, -H, -W + rr, -H)
    }
    rect(s, W + t, H + t, rr + t)
    const hole = new THREE.Path(); rect(hole, W, H, rr); s.holes.push(hole)
    return new THREE.ShapeGeometry(s, 8)
  }, [w, h, pad])
  const halo = tex('halo', () => paint(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(220,255,90,0.55)'); gr.addColorStop(0.5, 'rgba(220,255,90,0.18)'); gr.addColorStop(1, 'rgba(220,255,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256) }))
  if (amt < 0.01) return null
  return (
    <group position={p} rotation={r}>
      <mesh geometry={ring} renderOrder={5}>
        <meshBasicMaterial color={new THREE.Color(GLOW).multiplyScalar(2.8)} toneMapped={false} transparent opacity={amt} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, -0.005]} renderOrder={4}>
        <planeGeometry args={[w * 1.9 + 0.3, h * 1.9 + 0.3]} />
        <meshBasicMaterial map={halo} transparent opacity={amt * 0.8} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

// # 4-point star twinkles around a point
export function Sparkles({ p, f, n = 4, spread = 0.35, size = 0.09, seed = 1, amt = 1 }: { p: V3; f: number; n?: number; spread?: number; size?: number; seed?: number; amt?: number }) {
  const star = tex('star', () => paint(256, 256, (g) => {
    g.translate(128, 128)
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 120); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.25, 'rgba(255,250,200,0.5)'); gr.addColorStop(1, 'rgba(255,250,200,0)')
    g.fillStyle = gr
    g.beginPath(); g.moveTo(0, -125); g.quadraticCurveTo(8, -8, 125, 0); g.quadraticCurveTo(8, 8, 0, 125); g.quadraticCurveTo(-8, 8, -125, 0); g.quadraticCurveTo(-8, -8, 0, -125); g.fill()
  }))
  const r = rng(seed)
  const pts = Array.from({ length: n }, () => ({ o: [(r() - 0.5) * spread, (r() - 0.5) * spread, (r() - 0.5) * 0.1] as V3, ph: r() * 40, sp: 18 + r() * 20 }))
  if (amt < 0.01) return null
  return (
    <group position={p}>
      {pts.map((q, i) => {
        const k = Math.max(0, Math.sin(((f + q.ph) / q.sp) * Math.PI)) ** 3 * amt
        return (
          <sprite key={i} position={q.o} scale={[size * (0.5 + k), size * (0.5 + k), 1]}>
            <spriteMaterial map={star} transparent opacity={k} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
        )
      })}
    </group>
  )
}

// # floating dust motes in a box volume (min..max), drifting with time
export function Dust({ min, max, f, n = 140, seed = 3, size = 0.018, color = '#fff1d6', opacity = 0.7 }: { min: V3; max: V3; f: number; n?: number; seed?: number; size?: number; color?: string; opacity?: number }) {
  const dot = tex('dust', () => paint(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64) }))
  const { geom, base } = useMemo(() => {
    const r = rng(seed)
    const base = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) { base[i * 4] = r(); base[i * 4 + 1] = r(); base[i * 4 + 2] = r(); base[i * 4 + 3] = r() }
    const geom = new THREE.BufferGeometry(); geom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3))
    return { geom, base }
  }, [n, seed])
  const pos = geom.attributes.position as THREE.BufferAttribute
  const t = f / 30
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [base[i * 4], base[i * 4 + 1], base[i * 4 + 2], base[i * 4 + 3]]
    const u = (a + Math.sin(t * 0.3 + d * 6) * 0.02 + t * 0.006) % 1
    const v = (b + t * 0.012 * (0.4 + d)) % 1
    const w = (c + Math.cos(t * 0.25 + d * 5) * 0.02) % 1
    pos.setXYZ(i, min[0] + (max[0] - min[0]) * u, min[1] + (max[1] - min[1]) * v, min[2] + (max[2] - min[2]) * w)
  }
  pos.needsUpdate = true
  return (
    <points geometry={geom} frustumCulled={false}>
      <pointsMaterial map={dot} color={new THREE.Color(color).multiplyScalar(1.6)} size={size} sizeAttenuation transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </points>
  )
}

// # soft light beam: a long additive quad with a gradient, from p along dir
export function Shaft({ p, r = [0, 0, 0], w = 1, l = 4, color = '#ffd9a0', opacity = 0.18 }: { p: V3; r?: V3; w?: number; l?: number; color?: string; opacity?: number }) {
  const t = tex('shaft', () => paint(64, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr; g.fillRect(0, 0, 64, 256)
    const gx = g.createLinearGradient(0, 0, 64, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.3, 'rgba(0,0,0,0)'); gx.addColorStop(0.7, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)')
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, 64, 256)
  }))
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, l]} />
      <meshBasicMaterial map={t} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  )
}
