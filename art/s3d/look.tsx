// art/s3d/look.tsx
// -----------------------------------------------------------------------------
// CapitalCode "S3D" style engine (ref6, owner 2026-12-11: "match their quality in
// every single way"). Flat 2D cut-out cast standing inside a lit 3D world.
//
// This file holds the shared look:
//   - seeded canvas painting -> textures (same picture on every frame)
//   - cached materials: std() = soft physically based surfaces, emit() = lamps
//   - real-size UV boxes so wood/plaster/carpet grain is the right size
//   - S3DCanvas: Three.js canvas inside Remotion + camera rig + our own PostFX
//     (bloom, optional depth-of-field, warm grade, vignette, film grain)
// -----------------------------------------------------------------------------
import { Dumper } from './bridge'
import React, { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { ThreeCanvas } from '@remotion/three'
import { useFrame, useThree } from '@react-three/fiber'
import { useVideoConfig } from 'remotion'

export type V3 = [number, number, number]

// # seeded random (mulberry32) so every frame paints identical textures
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// # canvas -> texture
export function paint(
  w: number, h: number,
  draw: (g: CanvasRenderingContext2D, r: () => number) => void,
  seed = 1, opts: { repeat?: boolean; srgb?: boolean } = {},
) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const g = c.getContext('2d')!
  draw(g, rng(seed))
  const t = new THREE.CanvasTexture(c)
  if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 16
  if (opts.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}
const TC = new Map<string, THREE.Texture>()
export const tex = (k: string, make: () => THREE.Texture) => {
  if (!TC.has(k)) TC.set(k, make())
  return TC.get(k)!
}

// # materials (cached by key)
const MC = new Map<string, THREE.Material>()
export type StdOpts = {
  map?: THREE.Texture; bump?: THREE.Texture; bumpScale?: number; roughMap?: THREE.Texture
  emissive?: string; ei?: number; rough?: number; metal?: number; env?: number
  transparent?: boolean; opacity?: number; side?: THREE.Side
}
export function std(key: string, color: string, o: StdOpts = {}) {
  const k = key + '|' + color
  if (!MC.has(k)) {
    MC.set(k, new THREE.MeshStandardMaterial({
      color, map: o.map, bumpMap: o.bump, bumpScale: o.bumpScale ?? 1, roughnessMap: o.roughMap,
      emissive: o.emissive ?? '#000000', emissiveIntensity: o.ei ?? 1,
      roughness: o.rough ?? 0.75, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 1,
      transparent: o.transparent, opacity: o.opacity ?? 1, side: o.side ?? THREE.FrontSide,
    }))
  }
  return MC.get(k)!
}
// # pure light (bulbs, glow lines). k > 1 blooms in PostFX
export function emit(key: string, color: string, k = 1.6, o: { additive?: boolean; opacity?: number; side?: THREE.Side; map?: THREE.Texture } = {}) {
  const kk = key + '|' + color + '|' + k + '|' + (o.opacity ?? 1)
  if (!MC.has(kk)) {
    const m = new THREE.MeshBasicMaterial({
      color, map: o.map, toneMapped: false, transparent: !!o.additive || o.opacity !== undefined,
      opacity: o.opacity ?? 1, side: o.side ?? THREE.FrontSide, depthWrite: !o.additive,
    })
    if (o.additive) m.blending = THREE.AdditiveBlending
    m.color.multiplyScalar(k)
    MC.set(kk, m)
  }
  return MC.get(kk)!
}

// # box with real-size UVs: one texture tile = tileW x tileH metres
const GC = new Map<string, THREE.BufferGeometry>()
export function boxUV(w: number, h: number, d: number, tileW = 1, tileH = 1) {
  const k = `bu${w},${h},${d},${tileW},${tileH}`
  if (GC.has(k)) return GC.get(k)!
  const g = new THREE.BoxGeometry(w, h, d)
  const uv = g.attributes.uv as THREE.BufferAttribute
  const size: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
    const i = f * 4 + v
    uv.setXY(i, (uv.getX(i) * size[f][0]) / tileW, (uv.getY(i) * size[f][1]) / tileH)
  }
  uv.needsUpdate = true
  GC.set(k, g)
  return g
}
export const geo = (k: string, make: () => THREE.BufferGeometry) => {
  if (!GC.has(k)) GC.set(k, make())
  return GC.get(k)!
}
// # rounded box (soft bevels catch light like the ref's furniture)
export function rbox(w: number, h: number, d: number, r = 0.02) {
  return geo(`rb${w},${h},${d},${r}`, () => {
    const s = new THREE.Shape()
    const x = -w / 2, y = -h / 2
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r)
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r)
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
    const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 4 })
    g.translate(0, 0, -(d - 2 * r) / 2)
    // planar UVs in metres from the extrude are fine for wood/paint
    return g
  })
}

// # simple mesh helper
export function M({ g, m, p = [0, 0, 0], r = [0, 0, 0], s, cast = true, receive = true }: {
  g: THREE.BufferGeometry; m: THREE.Material; p?: V3; r?: V3; s?: V3 | number; cast?: boolean; receive?: boolean
}) {
  const sc: V3 | undefined = typeof s === 'number' ? [s, s, s] : s
  return <mesh geometry={g} material={m} position={p} rotation={r} scale={sc} castShadow={cast} receiveShadow={receive} />
}

// # camera: position + target given per frame by the shot
export function CameraRig({ pos, look, fov }: { pos: V3; look: V3; fov: number }) {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera
  cam.position.set(...pos)
  cam.lookAt(...look)
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix() }
  return null
}

// ---------------------------------------------------------------------------
// PostFX (own pass: the postprocessing library renders black inside Remotion)
// ---------------------------------------------------------------------------
const frag = /* glsl */ `
uniform sampler2D tColor; uniform sampler2D tDepth; uniform vec2 res;
uniform float near, far, useDof, focus, range, maxBlur;
uniform float bloomStrength, bloomThreshold, bloomRadius;
uniform float vigStrength, warmth, contrast, lift, grain, seed, sat, mblur, mdir;
uniform float aoStrength, aoRadius, proj;
varying vec2 vUv;
float linearDepth(float d){ float z=d*2.0-1.0; return 2.0*near*far/(far+near-z*(far-near)); }
float coc(vec2 uv){ float dist=linearDepth(texture2D(tDepth,uv).r); return clamp((abs(dist-focus)-range)/(range*2.5),0.0,1.0); }
vec3 bright(vec2 uv){ vec3 c=texture2D(tColor,uv).rgb; float l=max(c.r,max(c.g,c.b)); return c*smoothstep(bloomThreshold,bloomThreshold+0.3,l); }
// # ambient occlusion from depth (2026-12-14, owner: "more real natural texture"): corners, contact
// # points and crevices darken softly. Radius is in metres (scaled by depth); an occluder much closer
// # than the radius (a character card in front of a far wall) is ignored, so no halos.
float ambientOcc(vec2 uv){
  float d0=linearDepth(texture2D(tDepth,uv).r);
  float rpx=min(aoRadius*proj/max(d0,0.1),70.0);
  float occ=0.0;
  for(int i=0;i<16;i++){ float fi=float(i); float a=fi*2.39996; float rr=sqrt((fi+0.5)/16.0)*rpx;
    float d=linearDepth(texture2D(tDepth,uv+vec2(cos(a),sin(a))*rr/res).r);
    float diff=d0-d; occ+=smoothstep(aoRadius*0.04,aoRadius*0.5,diff)*(1.0-smoothstep(aoRadius*1.2,aoRadius*2.5,diff)); }
  return 1.0-aoStrength*occ/16.0;
}
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453); }
void main(){
  vec3 col=texture2D(tColor,vUv).rgb;
  if(aoStrength>0.001) col*=ambientOcc(vUv);
  if(useDof>0.5){ float c=coc(vUv); if(c>0.01){ vec3 acc=col; float ws=1.0; float r=c*maxBlur;
    for(int i=1;i<40;i++){ float fi=float(i); float a=fi*2.39996; float rr=sqrt(fi/40.0)*r; vec2 o=vec2(cos(a),sin(a))*rr/res;
      float w=mix(0.1,1.0,coc(vUv+o)); acc+=texture2D(tColor,vUv+o).rgb*w; ws+=w; } col=acc/ws; } }
  // # whip-pan motion blur: horizontal smear (art/s3d/transition.ts whip)
  if(mblur>0.001){ vec3 acc=col; for(int i=1;i<14;i++){ float o=(float(i)/13.0-0.5)*mblur*0.12*mdir; acc+=texture2D(tColor,vUv+vec2(o,0.0)).rgb; } col=acc/14.0; }
  vec3 glow=vec3(0.0); float gw=0.0;
  for(int i=0;i<48;i++){ float fi=float(i); float a=fi*2.39996; float rr=sqrt((fi+0.5)/48.0);
    vec2 o=vec2(cos(a),sin(a))*rr*bloomRadius/res; float w=1.0-rr*0.7; glow+=bright(vUv+o)*w; gw+=w; }
  col+=glow/gw*bloomStrength;
  col=(col-0.5)*contrast+0.5; col=col*(1.0-lift)+lift;
  float lum=dot(col,vec3(0.299,0.587,0.114)); col=mix(vec3(lum),col,sat);
  col*=vec3(1.0+warmth,1.0+warmth*0.45,1.0-warmth*0.7);
  vec2 q=vUv-0.5; col*=1.0-vigStrength*smoothstep(0.2,0.8,dot(q,q)*2.2);
  col+= (hash(vUv*res)-0.5)*grain;
  gl_FragColor=vec4(max(col,0.0),1.0);
  #include <colorspace_fragment>
}`
const vert = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }`

export type PostFXProps = {
  focus?: number; range?: number; maxBlur?: number
  bloom?: number; bloomThreshold?: number; bloomRadius?: number
  vignette?: number; warmth?: number; contrast?: number; lift?: number; grain?: number; frame?: number; sat?: number
  motionBlur?: number; motionDir?: number // # whip pans: 0..1 strength, +1 right / −1 left
  ao?: number; aoRadius?: number // # ambient occlusion strength 0..1 and reach in metres
}
export function PostFX({ focus, range = 2, maxBlur = 7, bloom = 0.45, bloomThreshold = 1.0, bloomRadius = 40, vignette = 0.24, warmth = 0.03, contrast = 1.08, lift = 0.012, grain = 0.016, frame = 0, sat = 1.12, motionBlur = 0, motionDir = 1, ao = 0.55, aoRadius = 0.35 }: PostFXProps) {
  const { gl, size, camera } = useThree()
  const dpr = gl.getPixelRatio()
  const w = Math.round(size.width * dpr), h = Math.round(size.height * dpr)
  const target = useMemo(() => {
    const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 })
    t.depthTexture = new THREE.DepthTexture(w, h)
    t.depthTexture.type = THREE.UnsignedIntType
    return t
  }, [w, h])
  useEffect(() => () => target.dispose(), [target])
  const { quadScene, quadCam, mat } = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, depthTest: false, depthWrite: false,
      uniforms: Object.fromEntries(['tColor', 'tDepth', 'res', 'near', 'far', 'useDof', 'focus', 'range', 'maxBlur', 'bloomStrength', 'bloomThreshold', 'bloomRadius', 'vigStrength', 'warmth', 'contrast', 'lift', 'grain', 'seed', 'sat', 'mblur', 'mdir', 'aoStrength', 'aoRadius', 'proj'].map((k) => [k, { value: k === 'res' ? new THREE.Vector2() : 0 }])),
    })
    const quadScene = new THREE.Scene()
    quadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat))
    return { quadScene, quadCam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), mat }
  }, [])
  useFrame(({ scene }) => {
    const cam = camera as THREE.PerspectiveCamera
    const u = mat.uniforms
    const sc = Math.min(w, h) / 1080
    u.tColor.value = target.texture; u.tDepth.value = target.depthTexture; u.res.value.set(w, h)
    u.near.value = cam.near; u.far.value = cam.far
    u.useDof.value = focus === undefined ? 0 : 1; u.focus.value = focus ?? 5; u.range.value = range; u.maxBlur.value = maxBlur * sc
    u.bloomStrength.value = bloom; u.bloomThreshold.value = bloomThreshold; u.bloomRadius.value = bloomRadius * sc
    u.vigStrength.value = vignette; u.warmth.value = warmth; u.contrast.value = contrast; u.lift.value = lift
    u.grain.value = grain; u.seed.value = frame * 0.731; u.sat.value = sat; u.mblur.value = motionBlur; u.mdir.value = motionDir
    u.aoStrength.value = ao; u.aoRadius.value = aoRadius; u.proj.value = h / (2 * Math.tan((cam.fov * Math.PI) / 360))
    gl.setRenderTarget(target); gl.render(scene, camera); gl.setRenderTarget(null); gl.render(quadScene, quadCam)
  }, 1)
  return null
}

// # tone mapping + shadows set once on the renderer
function GLSetup({ exposure }: { exposure: number }) {
  const gl = useThree((s) => s.gl)
  gl.toneMapping = THREE.ACESFilmicToneMapping
  gl.toneMappingExposure = exposure
  gl.shadowMap.enabled = true
  gl.shadowMap.type = THREE.PCFSoftShadowMap
  return null
}

export function S3DCanvas({ pos, look, fov = 35, near = 0.05, far = 300, exposure = 0.72, post, dump, children }: {
  pos: V3; look: V3; fov?: number; near?: number; far?: number; exposure?: number; post?: PostFXProps; children: React.ReactNode
  dump?: { frame: number; shot: string; post?: Record<string, unknown> } // # Blender bridge: record this frame (no post FX)
}) {
  const { width, height } = useVideoConfig()
  return (
    <ThreeCanvas width={width} height={height} flat={false} camera={{ fov, near, far, position: pos }} gl={{ antialias: true, preserveDrawingBuffer: true }}>
      <GLSetup exposure={exposure} />
      <CameraRig pos={pos} look={look} fov={fov} />
      {children}
      {dump ? <Dumper {...dump} /> : <PostFX {...post} />}
    </ThreeCanvas>
  )
}
