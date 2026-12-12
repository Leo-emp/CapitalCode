// art/s3d/mats.tsx
// -----------------------------------------------------------------------------
// Painted textures + the lighting rig for S3D sets.
// Textures are drawn once in canvas (seeded) and tiled at real size via boxUV.
// The ref's world reads as "game-engine GI": warm key sun with soft shadows,
// a bright warm sky/bounce fill, image-based reflections and lifted shadows.
// -----------------------------------------------------------------------------
import React, { useMemo } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { paint, tex, std, type V3 } from './look'

type G = CanvasRenderingContext2D
const speck = (g: G, r: () => number, n: number, w: number, h: number, cols: string[], s = 2, a = 0.25) => {
  for (let i = 0; i < n; i++) { g.globalAlpha = a * r(); g.fillStyle = cols[(r() * cols.length) | 0]; g.fillRect(r() * w, r() * h, s * (0.5 + r()), s * (0.5 + r())) }
  g.globalAlpha = 1
}
const blotch = (g: G, r: () => number, n: number, w: number, h: number, col: string, rad: number, a = 0.12) => {
  for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, rr = rad * (0.4 + r()); const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2) }
  g.globalAlpha = 1
}

// # texture library (all repeat; 1 tile = 1 m unless noted)
export const T = {
  wood: (c = '#9a5a34', seed = 1) => tex('wood' + c + seed, () => paint(512, 512, (g, r) => {
    g.fillStyle = c; g.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 90; i++) { const y = r() * 512; g.strokeStyle = r() > 0.5 ? 'rgba(60,25,10,0.22)' : 'rgba(255,210,160,0.12)'; g.lineWidth = 1 + r() * 4; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 70 + i) * 6 * r()); g.stroke() }
    blotch(g, r, 14, 512, 512, 'rgba(70,30,10,1)', 90, 0.08)
  }, seed, { repeat: true })),
  planks: (c = '#b07a4c', seed = 2) => tex('planks' + c + seed, () => paint(512, 512, (g, r) => {
    for (let i = 0; i < 4; i++) { g.fillStyle = `hsl(${24 + r() * 6},${38 + r() * 10}%,${44 + r() * 8}%)`; g.fillRect(0, i * 128, 512, 128) }
    g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fillRect(0, 0, 512, 512); g.globalCompositeOperation = 'source-over'
    for (let i = 0; i < 160; i++) { const y = r() * 512; g.strokeStyle = 'rgba(70,35,15,0.18)'; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + 4, 340, y - 4, 512, y + 2); g.stroke() }
    g.fillStyle = 'rgba(40,20,10,0.55)'; for (let i = 0; i <= 4; i++) g.fillRect(0, i * 128 - 2, 512, 4)
    for (let i = 0; i < 4; i++) { const x = r() * 512; g.fillRect(x, i * 128, 3, 128) }
  }, seed, { repeat: true })),
  plaster: (c = '#e8cfa8', seed = 3) => tex('plaster' + c + seed, () => paint(512, 512, (g, r) => {
    g.fillStyle = c; g.fillRect(0, 0, 512, 512)
    blotch(g, r, 40, 512, 512, 'rgba(150,100,60,1)', 120, 0.06); blotch(g, r, 30, 512, 512, 'rgba(255,250,235,1)', 110, 0.08)
    speck(g, r, 5000, 512, 512, ['#6b4a30', '#fff6e8'], 2, 0.18)
  }, seed, { repeat: true })),
  carpet: (c = '#8e5d6c', seed = 4) => tex('carpet' + c + seed, () => paint(512, 512, (g, r) => {
    g.fillStyle = c; g.fillRect(0, 0, 512, 512); speck(g, r, 26000, 512, 512, ['#000000', '#ffffff'], 2, 0.12); blotch(g, r, 20, 512, 512, 'rgba(0,0,0,1)', 100, 0.05)
  }, seed, { repeat: true })),
  tile: (c = '#e9e4da', grout = '#b8ada0', n = 4, seed = 5) => tex('tile' + c + grout + n + seed, () => paint(512, 512, (g, r) => {
    const s = 512 / n
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = c; g.fillRect(i * s, j * s, s, s); blotch(g, r, 2, s, s, 'rgba(120,100,80,1)', s, 0.05) }
    g.fillStyle = grout; for (let i = 0; i <= n; i++) { g.fillRect(i * s - 3, 0, 6, 512); g.fillRect(0, i * s - 3, 512, 6) }
    speck(g, r, 3000, 512, 512, ['#806a55', '#ffffff'], 2, 0.12)
  }, seed, { repeat: true })),
  concrete: (c = '#b9b2a6', seed = 6) => tex('conc' + c + seed, () => paint(512, 512, (g, r) => { g.fillStyle = c; g.fillRect(0, 0, 512, 512); blotch(g, r, 50, 512, 512, 'rgba(70,60,50,1)', 90, 0.07); speck(g, r, 14000, 512, 512, ['#3a342c', '#ffffff'], 2, 0.15) }, seed, { repeat: true })),
  asphalt: (c = '#6d6670', seed = 7) => tex('asph' + c + seed, () => paint(512, 512, (g, r) => { g.fillStyle = c; g.fillRect(0, 0, 512, 512); speck(g, r, 30000, 512, 512, ['#2b262c', '#b8b0b8'], 2, 0.3); blotch(g, r, 30, 512, 512, 'rgba(20,15,20,1)', 120, 0.08) }, seed, { repeat: true })),
  brick: (c = '#b4563c', seed = 8) => tex('brick' + c + seed, () => paint(512, 512, (g, r) => {
    g.fillStyle = '#d8c7b0'; g.fillRect(0, 0, 512, 512)
    const bh = 512 / 8, bw = 512 / 4
    for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const x = i * bw + (j % 2) * bw / 2; g.fillStyle = `hsl(${12 + r() * 8},${45 + r() * 15}%,${38 + r() * 12}%)`; g.fillRect(x + 4, j * bh + 4, bw - 8, bh - 8) }
    g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.globalAlpha = 0.35; g.fillRect(0, 0, 512, 512); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'
    speck(g, r, 8000, 512, 512, ['#3a1a10', '#ffe0c8'], 2, 0.2)
  }, seed, { repeat: true })),
  stucco: (c = '#f1d9b8', seed = 9) => tex('stucco' + c + seed, () => paint(512, 512, (g, r) => { g.fillStyle = c; g.fillRect(0, 0, 512, 512); speck(g, r, 22000, 512, 512, ['#8a6a48', '#ffffff'], 2, 0.16); blotch(g, r, 30, 512, 512, 'rgba(160,110,70,1)', 140, 0.06) }, seed, { repeat: true })),
  fabric: (c = '#c9c2b8', seed = 10) => tex('fab' + c + seed, () => paint(256, 256, (g, r) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 256; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke() } speck(g, r, 3000, 256, 256, ['#000', '#fff'], 1.5, 0.1) }, seed, { repeat: true })),
  grass: (seed = 11) => tex('grass' + seed, () => paint(512, 512, (g, r) => { g.fillStyle = '#7fae4a'; g.fillRect(0, 0, 512, 512); speck(g, r, 30000, 512, 512, ['#4f7f2a', '#a9d168', '#6c9a3c'], 3, 0.4); blotch(g, r, 30, 512, 512, 'rgba(60,90,20,1)', 120, 0.12) }, seed, { repeat: true })),
  sand: (seed = 12) => tex('sand' + seed, () => paint(512, 512, (g, r) => { g.fillStyle = '#e8d3a8'; g.fillRect(0, 0, 512, 512); speck(g, r, 20000, 512, 512, ['#b99868', '#fff6dc'], 2, 0.25) }, seed, { repeat: true })),
  cardboard: (seed = 13) => tex('card' + seed, () => paint(256, 256, (g, r) => { g.fillStyle = '#c79a62'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(90,60,30,0.15)'; for (let i = 0; i < 256; i += 6) { g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke() } speck(g, r, 2000, 256, 256, ['#6a4520', '#f0d2a0'], 2, 0.2) }, seed, { repeat: true })),
}

// # canvas-painted label / sign / poster texture (not repeating)
export function label(key: string, w: number, h: number, draw: (g: G) => void) {
  return tex('lbl' + key, () => paint(w, h, (g) => draw(g)))
}

// # quick material shorthands
export const mat = {
  wood: (c?: string, seed?: number) => std('wood' + (c ?? '') + (seed ?? ''), '#ffffff', { map: T.wood(c, seed), rough: 0.55 }),
  planks: (c?: string) => std('planks' + (c ?? ''), '#ffffff', { map: T.planks(c), rough: 0.6 }),
  plaster: (c?: string) => std('plaster' + (c ?? ''), '#ffffff', { map: T.plaster(c), rough: 0.95 }),
  carpet: (c?: string) => std('carpet' + (c ?? ''), '#ffffff', { map: T.carpet(c), rough: 1 }),
  tile: (c?: string, gr?: string, n?: number) => std('tile' + c + gr + n, '#ffffff', { map: T.tile(c, gr, n), rough: 0.35 }),
  concrete: (c?: string) => std('conc' + (c ?? ''), '#ffffff', { map: T.concrete(c), rough: 0.9 }),
  asphalt: () => std('asph', '#ffffff', { map: T.asphalt(), rough: 0.95 }),
  brick: (c?: string) => std('brick' + (c ?? ''), '#ffffff', { map: T.brick(c), rough: 0.9 }),
  stucco: (c?: string) => std('stucco' + (c ?? ''), '#ffffff', { map: T.stucco(c), rough: 0.95 }),
  fabric: (c?: string) => std('fab' + (c ?? ''), '#ffffff', { map: T.fabric(c), rough: 1 }),
  grass: () => std('grass', '#ffffff', { map: T.grass(), rough: 1 }),
  sand: () => std('sand', '#ffffff', { map: T.sand(), rough: 1 }),
  card: () => std('card', '#ffffff', { map: T.cardboard(), rough: 0.9 }),
  paint: (c: string, rough = 0.6) => std('paint' + rough, c, { rough }),
  metal: (c = '#c9ccd2', rough = 0.32) => std('metal' + rough, c, { metal: 0.9, rough }),
  plastic: (c: string) => std('plastic', c, { rough: 0.35 }),
  glass: (c = '#cfe6ff', o = 0.25) => std('glass' + o, c, { rough: 0.05, metal: 0.1, transparent: true, opacity: o, env: 1.5 }),
}

// -----------------------------------------------------------------------------
// Lighting rig
// -----------------------------------------------------------------------------
function Env({ intensity }: { intensity: number }) {
  const { gl, scene } = useThree()
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const rt = pm.fromScene(new RoomEnvironment(), 0.04)
    pm.dispose()
    return rt.texture
  }, [gl])
  scene.environment = env
  ;(scene as any).environmentIntensity = intensity
  return null
}
export type LightSpec = {
  sun?: { from: V3; to?: V3; color?: string; i?: number; size?: number; bias?: number }
  sky?: string; ground?: string; hemi?: number
  env?: number; fill?: { p: V3; color?: string; i?: number; d?: number }[]
  bg?: string; fog?: { color: string; near: number; far: number }
}
export function Lights({ sun, sky = '#ffe6c8', ground = '#b88a70', hemi = 0.9, env = 0.55, fill = [], bg, fog }: LightSpec) {
  const scene = useThree((s) => s.scene)
  if (bg) scene.background = new THREE.Color(bg)
  scene.fog = fog ? new THREE.Fog(fog.color, fog.near, fog.far) : null
  const target = useMemo(() => new THREE.Object3D(), [])
  if (sun) target.position.set(...(sun.to ?? [0, 0, 0]))
  const s = sun?.size ?? 8
  return (
    <>
      <Env intensity={env} />
      <hemisphereLight args={[sky, ground, hemi]} />
      {sun && (
        <>
          <primitive object={target} />
          <directionalLight
            position={sun.from} target={target} color={sun.color ?? '#ffd9a8'} intensity={sun.i ?? 3.2} castShadow
            shadow-mapSize-width={4096} shadow-mapSize-height={4096} shadow-bias={sun.bias ?? -0.0004} shadow-normalBias={0.02} shadow-radius={6}
            shadow-camera-left={-s} shadow-camera-right={s} shadow-camera-top={s} shadow-camera-bottom={-s} shadow-camera-near={0.5} shadow-camera-far={80}
          />
        </>
      )}
      {fill.map((q, i) => <pointLight key={i} position={q.p} color={q.color ?? '#ffcf9a'} intensity={q.i ?? 6} distance={q.d ?? 10} decay={1.6} />)}
    </>
  )
}
