// art/s3d/bridge.tsx
// -----------------------------------------------------------------------------
// BLENDER BRIDGE — records the live three.js scene of every frame so Blender can rebuild and
// render it with real light (soft shadows, bounce light, reflections).
//
// How it works (only when the composition gets input prop s3dMode = "dump"):
//   1. After React has drawn the frame, <Dumper/> waits until no hero picture is still loading.
//   2. It walks the scene: every visible mesh (instances expanded, sprites turned into camera-facing
//      quads), the lights, the camera, the background.
//   3. Anything Blender has not seen yet (a geometry, a material state, a texture version) is
//      attached once; the frame itself is only ids + matrices.
//   4. It POSTs that to the bridge server (scripts/s3d-bridge-server.mjs), which writes files,
//      and only then lets Remotion move on to the next frame.
// The server holds the "already sent" memory, so this works across shots and remounts.
// -----------------------------------------------------------------------------
import { useEffect } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { getInputProps, useDelayRender } from 'remotion'

export type S3DMode = 'normal' | 'dump' | 'overlay'
export const s3dMode = (): S3DMode => ((getInputProps() as { s3dMode?: S3DMode }).s3dMode ?? 'normal')
const PORT = () => (getInputProps() as { bridgePort?: number }).bridgePort ?? 7788

// # what this tab has already sent (the server also dedupes; this just keeps posts small)
const sentGeo = new Set<string>()
const sentTex = new Map<string, number>()
const sentMat = new Map<string, string>()

const b64 = (a: ArrayBufferView) => {
  const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength)
  let s = ''
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000))
  return btoa(s)
}

function geoPayload(g: THREE.BufferGeometry) {
  const a = (n: string) => g.getAttribute(n) as THREE.BufferAttribute | undefined
  const pos = a('position'), nor = a('normal'), uv = a('uv')
  // # interleaved / non-float attributes are copied into plain float arrays
  const f32 = (x?: THREE.BufferAttribute) => {
    if (!x) return null
    const out = new Float32Array(x.count * x.itemSize)
    for (let i = 0; i < x.count; i++) for (let k = 0; k < x.itemSize; k++) out[i * x.itemSize + k] = x.getComponent(i, k)
    return b64(out)
  }
  const idx = g.getIndex()
  return {
    pos: f32(pos), nor: f32(nor), uv: f32(uv),
    idx: idx ? b64(new Uint32Array(Array.from(idx.array as ArrayLike<number>))) : null,
    groups: g.groups.map((q) => [q.start, q.count, q.materialIndex ?? 0]),
  }
}

// # one texture -> PNG data url (canvas, image or bitmap source)
function texPng(t: THREE.Texture): string | null {
  const img = t.image as (HTMLCanvasElement | HTMLImageElement | ImageBitmap | { data: ArrayLike<number>; width: number; height: number }) | undefined
  if (!img) return null
  if (img instanceof HTMLCanvasElement) return img.toDataURL('image/png')
  const w = (img as { width: number }).width, h = (img as { height: number }).height
  if (!w || !h) return null
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const g = c.getContext('2d')!
  if ('data' in img && !(img instanceof HTMLImageElement)) {
    // # DataTexture: RGBA bytes
    const d = new ImageData(new Uint8ClampedArray(Array.from(img.data)), w, h); g.putImageData(d, 0, 0)
  } else g.drawImage(img as CanvasImageSource, 0, 0)
  return c.toDataURL('image/png')
}

type Out = { geos: Record<string, unknown>; texs: Record<string, unknown>; mats: Record<string, unknown> }

function texRef(t: THREE.Texture | null | undefined, out: Out) {
  if (!t) return null
  const v = t.version
  if (sentTex.get(t.uuid) !== v) {
    const png = texPng(t)
    if (!png) return null
    out.texs[t.uuid + '_' + v] = { png }
    sentTex.set(t.uuid, v)
  }
  return {
    id: t.uuid + '_' + v, repeat: [t.repeat.x, t.repeat.y], offset: [t.offset.x, t.offset.y], rot: t.rotation,
    wrap: t.wrapS === THREE.RepeatWrapping || t.wrapS === THREE.MirroredRepeatWrapping, flipY: t.flipY,
    srgb: t.colorSpace === THREE.SRGBColorSpace,
  }
}

const col = (c?: THREE.Color) => (c ? [c.r, c.g, c.b] : null)

// # material state; returns the id of this exact state (a fade = a new state)
function matRef(m: THREE.Material, out: Out, override?: { color?: number[] }) {
  const s = m as THREE.MeshStandardMaterial & THREE.MeshBasicMaterial & THREE.SpriteMaterial
  const kind = m instanceof THREE.MeshStandardMaterial ? 'std' : m instanceof THREE.MeshBasicMaterial || m instanceof THREE.SpriteMaterial ? 'basic' : 'other'
  const desc = {
    kind, name: m.name, color: override?.color ?? col(s.color), rough: s.roughness ?? null, metal: s.metalness ?? null,
    emissive: col(s.emissive), ei: s.emissiveIntensity ?? null, opacity: m.opacity, transparent: m.transparent,
    alphaTest: m.alphaTest, side: m.side, additive: m.blending === THREE.AdditiveBlending, toneMapped: m.toneMapped,
    env: s.envMapIntensity ?? null, bumpScale: s.bumpScale ?? null,
    map: texRef(s.map, out), bump: texRef(s.bumpMap, out), roughMap: texRef(s.roughnessMap, out),
    emissiveMap: texRef(s.emissiveMap, out), normalMap: texRef(s.normalMap, out), alphaMap: texRef(s.alphaMap, out),
  }
  const key = JSON.stringify(desc)
  const id = m.uuid + (override?.color ? '_' + override.color.map((x) => x.toFixed(3)).join('_') : '')
  if (sentMat.get(id) !== key) { out.mats[id] = desc; sentMat.set(id, key) }
  return id
}

function geoRef(g: THREE.BufferGeometry, out: Out) {
  if (!sentGeo.has(g.uuid)) { out.geos[g.uuid] = geoPayload(g); sentGeo.add(g.uuid) }
  return g.uuid
}

const QUAD = new THREE.PlaneGeometry(1, 1)

function snapshot(scene: THREE.Scene, camera: THREE.PerspectiveCamera, gl: THREE.WebGLRenderer) {
  scene.updateMatrixWorld(true); camera.updateMatrixWorld(true)
  const out: Out = { geos: {}, texs: {}, mats: {} }
  const objs: unknown[] = [], lights: unknown[] = []
  const m4 = new THREE.Matrix4(), tmp = new THREE.Matrix4(), c = new THREE.Color()
  const camQ = new THREE.Quaternion(); camera.getWorldQuaternion(camQ)
  scene.traverseVisible((o) => {
    if ((o as THREE.InstancedMesh).isInstancedMesh) {
      const im = o as THREE.InstancedMesh
      const g = geoRef(im.geometry, out)
      for (let i = 0; i < im.count; i++) {
        im.getMatrixAt(i, tmp); m4.multiplyMatrices(im.matrixWorld, tmp)
        let mat: string
        if (im.instanceColor) { im.getColorAt(i, c); mat = matRef(im.material as THREE.Material, out, { color: [c.r, c.g, c.b].map((x, k) => x * ((im.material as THREE.MeshStandardMaterial).color?.toArray()[k] ?? 1)) }) }
        else mat = matRef(im.material as THREE.Material, out)
        objs.push({ id: im.uuid + '#' + i, g, m: [mat], M: Array.from(m4.elements), sh: im.castShadow })
      }
    } else if ((o as THREE.Mesh).isMesh) {
      const me = o as THREE.Mesh
      const ms = (Array.isArray(me.material) ? me.material : [me.material]) as THREE.Material[]
      if (ms.some((x) => (x as THREE.ShaderMaterial).isShaderMaterial)) return // # glow hulls / post quads: Blender does its own
      objs.push({ id: me.uuid, g: geoRef(me.geometry, out), m: ms.map((x) => matRef(x, out)), M: Array.from(me.matrixWorld.elements), sh: me.castShadow })
    } else if ((o as THREE.Sprite).isSprite) {
      // # sprite -> quad facing the camera
      const sp = o as THREE.Sprite
      const p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3()
      sp.matrixWorld.decompose(p, q, sc)
      m4.compose(p, camQ, sc)
      objs.push({ id: sp.uuid, g: geoRef(QUAD, out), m: [matRef(sp.material, out)], M: Array.from(m4.elements), sh: false })
    } else if ((o as THREE.Light).isLight) {
      const L = o as THREE.Light & { target?: THREE.Object3D; distance?: number; decay?: number; groundColor?: THREE.Color; angle?: number; penumbra?: number }
      const wp = new THREE.Vector3(); L.getWorldPosition(wp)
      const tp = new THREE.Vector3(); L.target?.getWorldPosition(tp)
      lights.push({ id: L.uuid, type: L.type, pos: wp.toArray(), target: L.target ? tp.toArray() : null, color: col(L.color), i: L.intensity,
        d: L.distance ?? null, decay: L.decay ?? null, ground: col(L.groundColor), angle: L.angle ?? null, penumbra: L.penumbra ?? null, shadow: L.castShadow })
    }
  })
  const bg = scene.background instanceof THREE.Color ? col(scene.background) : null
  return {
    ...out, objs, lights, bg,
    env: (scene as unknown as { environmentIntensity?: number }).environmentIntensity ?? 1,
    fog: scene.fog instanceof THREE.Fog ? { color: col(scene.fog.color), near: scene.fog.near, far: scene.fog.far } : null,
    cam: { M: Array.from(camera.matrixWorld.elements), fov: camera.fov, aspect: camera.aspect, near: camera.near, far: camera.far },
    exposure: gl.toneMappingExposure,
  }
}

// # mounted inside the canvas of every shot when s3dMode === 'dump'
export function Dumper({ frame, shot, post }: { frame: number; shot: string; post?: Record<string, unknown> }) {
  const { scene, camera, gl } = useThree()
  const { delayRender, continueRender } = useDelayRender()
  useEffect(() => {
    const h = delayRender(`bridge frame ${frame}`, { timeoutInMilliseconds: 120000 })
    let alive = true
    const go = async () => {
      // # wait for hero pictures (they load async) — then one more paint so textures are current
      for (let k = 0; k < 400 && ((window as unknown as { __s3dPending?: number }).__s3dPending ?? 0) > 0; k++) await new Promise((r) => setTimeout(r, 10))
      await new Promise((r) => requestAnimationFrame(() => r(null)))
      if (!alive) return
      const snap = snapshot(scene, camera as THREE.PerspectiveCamera, gl)
      const body = JSON.stringify({ frame, shot, post: post ?? null, ...snap })
      for (let tries = 0; tries < 5; tries++) {
        try { const r = await fetch(`http://127.0.0.1:${PORT()}/frame`, { method: 'POST', body }); if (r.ok) break } catch { await new Promise((r) => setTimeout(r, 500)) }
      }
      if (alive) { alive = false; continueRender(h) }
    }
    go()
    return () => { if (alive) { alive = false; continueRender(h) } }
  }, [frame]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}
