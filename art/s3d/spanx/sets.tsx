// art/s3d/spanx/sets.tsx — every place in the Spanx Short except the bedroom
// (code-built, fresh for this video; dense props, 3 depth layers, warm light)
import React, { useMemo } from 'react'
import * as THREE from 'three'
import { M, std, emit, boxUV, rbox, geo, type V3 } from '../look'
import { mat, label, Lights } from '../mats'
import { Room, Window, Door, Desk, Chair, Shelf, Plant, Lamp, Pendant, Frame, CorkBoard, Phone, Fax, CRT, Box, Car, Palm, Tree, Facade, KnitMachine, Cash, Curtains, Clock, Scissors } from '../props'
import { Dust, Shaft, CardProp } from '../fx'
import { Person } from '../cutout'
import { WORKER_A, WORKER_B, WORKER_C, WORKER_D, MILL_MAN, DOOR_WOMAN } from './cast'

const box = (w: number, h: number, d: number) => geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d))
const cyl = (a: number, b: number, h: number, n = 20) => geo(`c${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n))

// # painted text sign (emissive letters optional)
export function signTex(key: string, text: string, o: { w?: number; h?: number; bg?: string; fg?: string; font?: string; size?: number; border?: string } = {}) {
  const w = o.w ?? 1024, h = o.h ?? 256
  return label(key, w, h, (g) => {
    if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, w, h) } else g.clearRect(0, 0, w, h)
    if (o.border) { g.strokeStyle = o.border; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20) }
    g.fillStyle = o.fg ?? '#ffffff'; g.font = `900 ${o.size ?? 150}px ${o.font ?? 'Montserrat, Arial Black, sans-serif'}`
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 6)
  })
}

// # the product: red Spanx package (our own drawn pack, brand name only)
export function SpanxBox({ p, r, s = 1 }: { p: V3; r?: V3; s?: number }) {
  const front = label('spanxpack', 384, 512, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#e8453c'); gr.addColorStop(1, '#b8262a'); g.fillStyle = gr; g.fillRect(0, 0, 384, 512)
    g.fillStyle = '#fff'; g.font = '900 92px Montserrat, Arial Black'; g.textAlign = 'center'; g.fillText('SPANX', 192, 150)
    g.fillStyle = '#f6d7c0'; g.beginPath(); g.moveTo(120, 230); g.lineTo(264, 230); g.lineTo(250, 300); g.lineTo(230, 450); g.lineTo(200, 450); g.lineTo(192, 320); g.lineTo(184, 450); g.lineTo(154, 450); g.lineTo(134, 300); g.closePath(); g.fill()
    g.strokeStyle = '#7a1a1a'; g.lineWidth = 6; g.stroke()
  })
  const side = std('spanxside', '#c9302c', { rough: 0.4 })
  const fm = std('spanxfront', '#ffffff', { map: front, rough: 0.35 })
  return (
    <group position={p} rotation={r} scale={s}>
      <mesh geometry={box(0.3, 0.4, 0.08)} material={[side, side, side, side, fm, side]} position={[0, 0.2, 0]} castShadow receiveShadow />
    </group>
  )
}

// # stylised outside view: gradient sky card + low-poly skyline blocks
function Outside({ z, w = 30, sky = ['#ffd2a0', '#9fc6e8'], city = true, seed = 1 }: { z: number; w?: number; sky?: [string, string] | string[]; city?: boolean; seed?: number }) {
  const t = label('sky' + sky.join(), 64, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, sky[1]); gr.addColorStop(1, sky[0]); g.fillStyle = gr; g.fillRect(0, 0, 64, 256) })
  let k = seed * 97 + 3
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647)
  return (
    <group position={[0, 0, z]}>
      <mesh position={[0, 6, -6]}><planeGeometry args={[w * 2, 24]} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>
      {city && Array.from({ length: 16 }, (_, i) => {
        const h = 4 + rnd() * 12, x = -w / 2 + i * (w / 15)
        return <mesh key={i} position={[x, h / 2 - 1, -3 - rnd() * 2]} geometry={box(1.6 + rnd(), h, 1.5)}><meshBasicMaterial color={new THREE.Color(sky[0]).lerp(new THREE.Color('#8a7a8a'), 0.35 + rnd() * 0.15)} toneMapped={false} /></mesh>
      })}
    </group>
  )
}

// =============================================================================
// HQ — Spanx headquarters 2021: bright modern lobby + open office
// =============================================================================
export function HQ({ f, confetti = 0, logoGlow = 0 }: { f: number; confetti?: number; logoGlow?: number }) {
  const logo = signTex('spanxlogo', 'SPANX', { fg: '#ff4a3c', size: 190 })
  // glow version of the logo: thick neon stroke around the letters (shown on the spoken word)
  const logoG = label('spanxlogoG', 1024, 256, (g) => {
    g.clearRect(0, 0, 1024, 256); g.font = '900 190px Montserrat, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.shadowColor = '#d9ff3c'; g.shadowBlur = 30; g.lineJoin = 'round'; g.strokeStyle = '#d9ff3c'; g.lineWidth = 22; g.strokeText('SPANX', 512, 134)
  })
  return (
    <group>
      <Lights sun={{ from: [-6, 6, -9], to: [0, 0, 1], color: '#ffd2a0', i: 3.6, size: 9 }} sky="#fff1de" ground="#c9a07a" hemi={0.7} env={0.55}
        fill={[{ p: [0, 2.8, 3], color: '#fff0dc', i: 5, d: 9 }]} />
      <Outside z={-8.5} sky={['#ffd9b0', '#a9cdea']} />
      {/* floor + glass wall back + side walls */}
      <M g={boxUV(16, 0.1, 14, 2, 2)} m={mat.tile('#f1ece4', '#d8cfc2', 2)} p={[0, -0.05, -1]} cast={false} />
      <M g={boxUV(16, 0.1, 14, 2, 2)} m={mat.paint('#f6f1e8', 0.9)} p={[0, 3.65, -1]} />
      {Array.from({ length: 7 }, (_, i) => <M key={i} g={box(0.08, 3.6, 0.12)} m={mat.paint('#2c2a2e', 0.4)} p={[-7.5 + i * 2.5, 1.8, -8]} />)}
      <M g={box(16, 0.1, 0.12)} m={mat.paint('#2c2a2e', 0.4)} p={[0, 3.6, -8]} />
      <mesh position={[0, 1.8, -8]}><planeGeometry args={[16, 3.6]} /><primitive object={mat.glass('#dff0ff', 0.12)} attach="material" /></mesh>
      <M g={boxUV(0.2, 3.7, 14, 1.6, 1.6)} m={mat.plaster('#efe4d4')} p={[-8, 1.85, -1]} />
      {/* wood slat feature wall with glowing logo */}
      <group position={[3.2, 0, -5.2]}>
        <M g={boxUV(5, 3.6, 0.15, 1, 1)} m={mat.wood('#a8703f', 12)} p={[0, 1.8, 0]} />
        {Array.from({ length: 24 }, (_, i) => <M key={i} g={box(0.08, 3.6, 0.08)} m={mat.wood('#8a5530', 13)} p={[-2.4 + i * 0.21, 1.8, 0.11]} />)}
        <mesh position={[0, 2.25, 0.2]}><planeGeometry args={[3.2, 0.8]} /><meshBasicMaterial map={logo} transparent toneMapped={false} color={new THREE.Color('#ffffff').multiplyScalar(1.6)} /></mesh>
        {logoGlow > 0 && <mesh position={[0, 2.25, 0.19]}><planeGeometry args={[3.2, 0.8]} /><meshBasicMaterial map={logoG} transparent opacity={logoGlow} depthWrite={false} toneMapped={false} color={new THREE.Color('#ffffff').multiplyScalar(2.2)} /></mesh>}
        {/* reception desk */}
        <M g={rbox(3, 1.05, 0.9, 0.08)} m={mat.paint('#f7f3ec', 0.35)} p={[0, 0.52, 1.6]} />
        <M g={rbox(3.1, 0.06, 1.0, 0.02)} m={mat.wood('#8a5530', 14)} p={[0, 1.08, 1.6]} />
        <SpanxBox p={[-1, 1.11, 1.6]} r={[0, 0.3, 0]} />
        <SpanxBox p={[-0.6, 1.11, 1.7]} r={[0, -0.2, 0]} />
        <Plant p={[1.2, 1.11, 1.5]} s={0.6} f={f} />
      </group>
      {/* the callback: framed golden scissors on the wall */}
      <group position={[-3.6, 1.75, -7.85]}>
        <M g={rbox(1.1, 1.3, 0.06, 0.02)} m={mat.wood('#3a2a20', 15)} />
        <M g={rbox(0.95, 1.15, 0.04, 0.01)} m={mat.paint('#f4ecdc', 0.8)} p={[0, 0, 0.02]} />
        <Scissors p={[0.05, 0.05, 0.06]} r={[0, 0, 1.2]} s={1.8} handle="#e2b04a" />
        <M g={rbox(0.5, 0.08, 0.01, 0.004)} m={mat.metal('#d6b46a', 0.3)} p={[0, -0.45, 0.05]} />
      </group>
      {/* open office on the left: desks with monitors + workers */}
      {[[-5.5, -3.5], [-3.3, -3.5], [-5.5, -1.2], [-3.3, -1.2]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <M g={rbox(1.6, 0.04, 0.8, 0.01)} m={mat.paint('#f4f0ea', 0.4)} p={[0, 0.75, 0]} />
          {[-0.75, 0.75].map((dx) => <M key={dx} g={box(0.04, 0.75, 0.7)} m={mat.metal('#3a3a3e', 0.4)} p={[dx, 0.375, 0]} />)}
          <M g={rbox(0.6, 0.36, 0.03, 0.01)} m={mat.paint('#1d1f24', 0.3)} p={[0, 1.05, -0.2]} />
          <M g={rbox(0.56, 0.32, 0.01, 0.005)} m={emit('mon' + i, ['#9fd0ff', '#ffd9a0', '#c9f0c4', '#ffb9b0'][i], 0.9)} p={[0, 1.05, -0.18]} />
          <M g={cyl(0.02, 0.02, 0.2)} m={mat.metal()} p={[0, 0.85, -0.22]} />
          <Chair p={[0, 0, 0.6]} r={[0, Math.PI, 0]} c="#e2574c" />
        </group>
      ))}
      {/* pendants + plants */}
      {[-5, -2, 1, 4].map((x) => <Pendant key={x} p={[x, 2.9, -2]} c="#2c2a2e" />)}
      <Plant p={[-7.2, 0, -6.6]} s={2.2} f={f} seed={2} />
      <Plant p={[6.8, 0, -6.6]} s={2.4} f={f} seed={3} />
      <Plant p={[-1.0, 0, -6.8]} s={1.8} f={f} seed={4} />
      {/* sofa */}
      <group position={[0.5, 0, -6.6]}>
        <M g={rbox(2.2, 0.45, 0.9, 0.12)} m={mat.fabric('#e2574c')} p={[0, 0.3, 0]} />
        <M g={rbox(2.2, 0.55, 0.25, 0.1)} m={mat.fabric('#d24a40')} p={[0, 0.7, -0.35]} />
      </group>
      {confetti > 0 && <Confetti f={f} amt={confetti} />}
      <Dust min={[-7, 0.3, -7]} max={[7, 3.3, 3]} f={f} n={200} />
    </group>
  )
}

// # falling confetti (instanced little cards)
export function Confetti({ f, amt = 1, n = 260, area = [10, 4, 8] as V3, seed = 5 }: { f: number; amt?: number; n?: number; area?: V3; seed?: number }) {
  const cols = ['#e2574c', '#f3d36b', '#9fd3c7', '#ffffff', '#5a8fd8', '#f2a0c0']
  const g = geo('conf', () => new THREE.PlaneGeometry(0.05, 0.08))
  const mats = useMemo(() => cols.map((c) => new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: 0.5, emissive: c, emissiveIntensity: 0.25 })), [])
  let k = seed
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647)
  const t = f / 30
  return (
    <group>
      {Array.from({ length: Math.round(n * amt) }, (_, i) => {
        const x = (rnd() - 0.5) * area[0], z = (rnd() - 0.5) * area[2] - 2, sp = 0.6 + rnd() * 0.6, ph = rnd() * 10
        const y = 3.4 - ((t * sp + ph * 0.37) % 1) * (area[1] + 0.2)
        return <mesh key={i} geometry={g} material={mats[i % mats.length]} position={[x + Math.sin(t * 2 + ph) * 0.15, y, z]} rotation={[t * 3 + ph, t * 2 + ph, ph]} />
      })}
    </group>
  )
}

// =============================================================================
// MILL — North Carolina hosiery mill floor (brick, high windows, knitting machines)
// =============================================================================
export function Mill({ f, run = true }: { f: number; run?: boolean }) {
  return (
    <group>
      <Lights sun={{ from: [-7, 7, -6], to: [0, 0, 0], color: '#ffd29a', i: 3.4, size: 10 }} sky="#ffe8c8" ground="#8a6a50" hemi={0.6} env={0.4}
        fill={[{ p: [0, 3, 3], color: '#ffd9a8', i: 4, d: 9 }]} />
      <M g={boxUV(18, 0.1, 16, 2, 2)} m={mat.concrete('#b4a898')} p={[0, -0.05, -2]} cast={false} />
      {/* brick walls with tall windows */}
      <M g={boxUV(18, 1.6, 0.3, 1.4, 1.4)} m={mat.brick()} p={[0, 0.8, -9]} />
      <M g={boxUV(18, 1.5, 0.3, 1.4, 1.4)} m={mat.brick()} p={[0, 4.75, -9]} />
      {Array.from({ length: 7 }, (_, i) => <M key={i} g={boxUV(0.9, 2.4, 0.3, 1.4, 1.4)} m={mat.brick()} p={[-8.55 + i * 2.85, 2.8, -9]} />)}
      {Array.from({ length: 6 }, (_, i) => <Window key={i} p={[-7.15 + i * 2.85, 1.6, -9]} w={1.9} h={2.4} blinds={0} outside="#ffe2b0" frame="#3a3a3e" />)}
      <M g={boxUV(0.3, 5.5, 16, 1.4, 1.4)} m={mat.brick()} p={[-9, 2.75, -2]} />
      {/* steel roof beams + hanging lamps */}
      {[-6, -2, 2, 6].map((x) => <M key={x} g={box(0.2, 0.3, 16)} m={mat.metal('#4a4f58', 0.5)} p={[x, 5.3, -2]} />)}
      {[-5, -1, 3].map((x) => [-6, -2].map((z) => (
        <group key={`${x}${z}`} position={[x, 4.3, z]}>
          <M g={cyl(0.006, 0.006, 1)} m={mat.paint('#222')} p={[0, 0.5, 0]} cast={false} />
          <M g={geo('ilamp', () => new THREE.ConeGeometry(0.35, 0.3, 24, 1, true))} m={std('ilampm', '#3f6e5a', { rough: 0.4, side: THREE.DoubleSide })} r={[Math.PI, 0, 0]} cast={false} />
          <mesh position={[0, -0.08, 0]} geometry={geo('ib', () => new THREE.SphereGeometry(0.1, 12, 8))} material={emit('ibulb', '#fff0c8', 2.6)} />
        </group>
      )))}
      {/* rows of knitting machines */}
      {[-6, -3.2, -0.4, 2.4, 5.2].map((x, i) => [-6.5, -3.8].map((z, j) => <KnitMachine key={`${i}${j}`} p={[x, 0, z]} f={f + i * 7 + j * 3} run={run} />))}
      {/* carts of boxes + hosiery bins */}
      {[[-4.6, -1.2], [1.0, -1.4], [4.2, -0.8]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <M g={rbox(1.2, 0.08, 0.7, 0.02)} m={mat.metal('#6a6f78', 0.5)} p={[0, 0.3, 0]} />
          {[-0.4, 0.4].map((dx) => [-0.25, 0.25].map((dz) => <M key={`${dx}${dz}`} g={cyl(0.05, 0.05, 0.06, 12)} m={std('wheel', '#222', { rough: 0.8 })} p={[dx, 0.05, dz]} r={[Math.PI / 2, 0, 0]} />))}
          <Box p={[-0.25, 0.34, 0]} w={0.5} h={0.4} d={0.5} open />
          <Box p={[0.3, 0.34, 0]} w={0.45} h={0.5} d={0.5} />
        </group>
      ))}
      {/* light shafts from the windows */}
      {[-4.3, -1.45, 1.4, 4.25].map((x) => <Shaft key={x} p={[x + 1.2, 2.2, -6.5]} r={[-0.35, 0, 0.6]} w={1.6} l={7} opacity={0.08} />)}
      <Dust min={[-8, 0.3, -8]} max={[8, 5, 3]} f={f} n={260} />
    </group>
  )
}

// =============================================================================
// MILL OFFICE — small manager office (phone calls), mill floor seen through glass
// =============================================================================
export function MillOffice({ f, lift = 0 }: { f: number; lift?: number }) {
  const cal = label('cal98', 300, 380, (g) => { g.fillStyle = '#fbf7ee'; g.fillRect(0, 0, 300, 380); g.fillStyle = '#c0392b'; g.fillRect(0, 0, 300, 80); g.fillStyle = '#fff'; g.font = '900 54px Montserrat, Arial'; g.textAlign = 'center'; g.fillText('1998', 150, 60); g.fillStyle = '#555'; for (let i = 0; i < 35; i++) g.fillRect(20 + (i % 7) * 38, 110 + Math.floor(i / 7) * 50, 26, 26) })
  return (
    <group>
      <Lights sun={{ from: [5, 6, -7], to: [0, 0, 0.5], color: '#ffcf96', i: 3.2, size: 7 }} sky="#ffe4c4" ground="#8a6a52" hemi={0.6} env={0.45}
        fill={[{ p: [-1, 2.2, 2.5], color: '#ffd9a8', i: 4, d: 7 }]} />
      <Room w={7} d={8} h={3} floor={mat.carpet('#7d6a5a')} wall={mat.plaster('#e6d2b0')} right ceiling win={{ x: 1.2, y: 0.9, w: 2.6, h: 1.6 }} />
      <Window p={[1.2, 0.9, -4]} w={2.6} h={1.6} blinds={0.35} outside="#ffe0b0" />
      <Desk p={[-0.4, 0, -1.4]} w={1.8} />
      <Phone p={[-0.9, 0.785, -1.25]} r={[0, 0.3, 0]} lift={lift} />
      <Lamp p={[-1.15, 0.785, -1.6]} />
      <CRT p={[0.15, 0.785, -1.55]} r={[0, -0.2, 0]} />
      <Chair p={[-0.4, 0, -2.3]} />
      <Shelf p={[-2.8, 0, -3.7]} w={1.3} seed={4} />
      <CorkBoard p={[-0.4, 1.85, -3.88]} w={1.2} h={0.8} pins={6} />
      <Frame p={[2.6, 1.7, -3.88]} w={0.36} h={0.46} art={cal} frame="#5a4a3a" />
      <Box p={[2.5, 0, -2.6]} w={0.6} h={0.45} d={0.5} />
      <Box p={[2.45, 0.45, -2.6]} r={[0, 0.3, 0]} w={0.5} h={0.35} d={0.4} open />
      <Plant p={[-3.0, 0, -1.2]} s={1.3} f={f} />
      <Dust min={[-3, 0.3, -3.8]} max={[3, 2.8, 1.5]} f={f} n={140} />
    </group>
  )
}

// =============================================================================
// FLORIDA — sunny street of pastel office buildings, palms, parked cars
// =============================================================================
export function Florida({ f, doorOpen = 0 }: { f: number; doorOpen?: number }) {
  return (
    <group>
      <Lights sun={{ from: [8, 10, 6], to: [0, 0, -2], color: '#fff0c8', i: 3.6, size: 14 }} sky="#bfe0ff" ground="#c8a070" hemi={0.55} env={0.5} bg="#9fd0f5" />
      <Outside z={-22} w={60} sky={['#fff0c8', '#7cc0f0']} city={false} />
      {/* road, sidewalk, curb */}
      <M g={boxUV(80, 0.1, 9, 3, 3)} m={mat.asphalt()} p={[0, -0.05, 7]} cast={false} />
      {Array.from({ length: 20 }, (_, i) => <M key={i} g={box(1.6, 0.012, 0.15)} m={mat.paint('#f6f2e4', 0.6)} p={[-38 + i * 4, 0.006, 7]} cast={false} />)}
      <M g={boxUV(80, 0.18, 4, 1.2, 1.2)} m={mat.concrete('#d9d0c2')} p={[0, 0.09, 0.6]} cast={false} />
      <M g={box(80, 0.2, 0.2)} m={mat.paint('#c9c0b2', 0.8)} p={[0, 0.1, 2.6]} />
      <M g={boxUV(80, 0.1, 30, 3, 3)} m={mat.grass()} p={[0, -0.04, -16]} cast={false} />
      {/* buildings */}
      <Facade p={[-9, 0, -4]} w={8} h={6.5} c="#f2c9a8" rows={2} cols={4} awning="#3f8f8a" />
      <Facade p={[0, 0, -4]} w={8} h={7.5} c="#f6e0b0" rows={2} cols={3} win="#6aa6c9" />
      <Facade p={[9, 0, -4]} w={8} h={6} c="#cfe3d4" rows={2} cols={4} awning="#e2574c" />
      <Facade p={[18, 0, -4]} w={8} h={7} c="#f2d0d8" rows={2} cols={4} />
      {/* office entrance door (slam shot) */}
      <Door p={[1.2, 0.18, -1.98]} open={doorOpen} color="#3f6e8a" glass />
      <M g={rbox(2.0, 0.12, 0.9, 0.03)} m={mat.paint('#ece4d6', 0.6)} p={[1.2, 0.24, -1.6]} />
      <mesh position={[1.2, 2.6, -1.93]}><planeGeometry args={[1.6, 0.3]} /><meshStandardMaterial map={signTex('suite', 'SUITE 210', { bg: '#2f4f7a', size: 120, w: 1024, h: 192 })} roughness={0.5} /></mesh>
      {/* palms + parked cars + hydrant + mailbox */}
      {[-14, -6, 4.5, 13, 22].map((x, i) => <Palm key={x} p={[x, 0.18, 1.8]} h={6 + (i % 2)} f={f} seed={i} />)}
      <Car p={[-4, 0, 4.6]} c="#3f8fc8" />
      <Car p={[7, 0, 4.6]} c="#f3d36b" r={[0, Math.PI, 0]} />
      <M g={cyl(0.12, 0.14, 0.6, 16)} m={std('hyd', '#d8413a', { rough: 0.4 })} p={[-1.5, 0.48, 2.2]} />
      <M g={rbox(0.45, 1.1, 0.45, 0.06)} m={std('mbox', '#2f4f9a', { rough: 0.45 })} p={[3.2, 0.73, 2.1]} />
      {[-12, -2.5, 16].map((x) => <Tree key={x} p={[x, 0, -9]} h={5} s={1.3} seed={x} />)}
      <Dust min={[-8, 0.3, -2]} max={[8, 3, 6]} f={f} n={100} color="#fff8e0" opacity={0.5} />
    </group>
  )
}

// =============================================================================
// HIGHWAY — two-lane road through pines to the mill (North Carolina)
// =============================================================================
function Pine({ p, s = 1 }: { p: V3; s?: number }) {
  const cone = geo('pinec', () => new THREE.ConeGeometry(1, 1.6, 9))
  return <group position={p} scale={s}>
    <M g={cyl(0.1, 0.14, 1.2, 8)} m={std('pbark', '#6a4a32', { rough: 0.9 })} p={[0, 0.6, 0]} />
    {[0, 1, 2].map((i) => <M key={i} g={cone} m={std('pine' + i, ['#3f7a44', '#4a8a4c', '#5a9a52'][i], { rough: 0.85 })} p={[0, 1.4 + i * 0.75, 0]} s={1 - i * 0.24} />)}
  </group>
}
export function Highway({ f, carX = 0, mill = true }: { f: number; carX?: number; mill?: boolean }) {
  let k = 11
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647)
  const pines = Array.from({ length: 70 }, () => { const x = (rnd() - 0.5) * 120, z = -(7 + rnd() * 28); return [x, 0, z, 0.9 + rnd() * 1.1] as number[] }) // far side only: camera rides the near side
  return (
    <group>
      <Lights sun={{ from: [-14, 12, 8], to: [0, 0, 0], color: '#ffd8a0', i: 4.2, size: 30 }} sky="#bcdcff" ground="#8aa060" hemi={0.85} env={0.45} bg="#a8d4f2" fog={{ color: '#cfe2ee', near: 40, far: 140 }} />
      <Outside z={-60} w={160} sky={['#ffe4c0', '#8cc6f0']} city={false} />
      <M g={boxUV(300, 0.1, 160, 4, 4)} m={mat.grass()} p={[0, -0.06, 0]} cast={false} />
      <M g={boxUV(300, 0.1, 7, 4, 4)} m={mat.asphalt()} p={[0, -0.01, 0]} cast={false} />
      {Array.from({ length: 50 }, (_, i) => <M key={i} g={box(2, 0.012, 0.14)} m={mat.paint('#f3d36b', 0.6)} p={[-148 + i * 6, 0.05, 0]} cast={false} />)}
      {[-3.3, 3.3].map((z) => <M key={z} g={box(300, 0.012, 0.12)} m={mat.paint('#f6f2e4', 0.6)} p={[0, 0.05, z]} cast={false} />)}
      {pines.map(([x, y, z, s], i) => <Pine key={i} p={[x, y, z]} s={s} />)}
      {/* welcome sign */}
      <group position={[8, 0, -5.5]} rotation={[0, -0.15, 0]}>
        {[-1.1, 1.1].map((x) => <M key={x} g={cyl(0.06, 0.06, 2.4)} m={mat.metal('#8a8f98')} p={[x, 1.2, 0]} />)}
        <M g={rbox(3.0, 1.3, 0.08, 0.04)} m={std('ncsign', '#ffffff', { map: signTex('ncwelcome', 'NORTH CAROLINA', { bg: '#2f5f9a', size: 92, w: 1024, h: 440, border: '#ffffff' }), rough: 0.5 })} p={[0, 2.2, 0]} />
      </group>
      {/* the mill at the end of the road */}
      {mill && <group position={[34, 0, -12]} rotation={[0, -0.5, 0]}>
        <M g={boxUV(16, 6, 8, 1.4, 1.4)} m={mat.brick()} p={[0, 3, 0]} />
        <M g={box(16.4, 0.4, 8.4)} m={mat.paint('#6a5a4a', 0.8)} p={[0, 6.2, 0]} />
        <M g={cyl(0.7, 0.9, 12, 16)} m={mat.brick('#a84a34')} p={[-6, 6, -2]} />
        {Array.from({ length: 6 }, (_, i) => <M key={i} g={rbox(1.4, 2, 0.1, 0.02)} m={std('mwin', '#ffd9a0', { rough: 0.2, emissive: '#ffcf8a', ei: 0.35 })} p={[-6 + i * 2.4, 3.2, 4.02]} />)}
        <M g={rbox(7, 1.1, 0.12, 0.04)} m={std('millsign', '#ffffff', { map: signTex('millsign', 'HOSIERY MILL', { bg: '#f4ead6', fg: '#7a2a24', size: 120, w: 1024, h: 160 }), rough: 0.5 })} p={[0, 5.2, 4.08]} />
      </group>}
      <Car p={[carX, 0, 1.7]} c="#e2574c" spin={-f * 0.4} />
    </group>
  )
}

// =============================================================================
// DINING — the mill owner's family dinner, warm evening
// =============================================================================
export function Dining({ f }: { f: number }) {
  const wall = label('wallpaper', 256, 256, (g) => { g.fillStyle = '#e9d5b0'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#d6b88a'; for (let x = 0; x < 256; x += 64) for (let y = 0; y < 256; y += 64) { g.beginPath(); g.ellipse(x + 32, y + 32, 10, 18, 0, 0, 6.3); g.fill() } })
  wall.wrapS = wall.wrapT = THREE.RepeatWrapping
  const wm = std('wallpaperm', '#ffffff', { map: wall, rough: 0.9 })
  return (
    <group>
      <Lights sun={{ from: [-5, 3.5, -7], to: [0, 0, 0], color: '#ffa860', i: 2.6, size: 7 }} sky="#ffd9b0" ground="#8a5a40" hemi={0.55} env={0.4}
        fill={[{ p: [0, 2.4, 0.5], color: '#ffc47a', i: 8, d: 6 }, { p: [1, 2, 3], color: '#ffe0c0', i: 3, d: 7 }]} />
      <Room w={8} d={8} h={3} floor={mat.planks('#9a6a44')} wall={wm} right ceiling win={{ x: -2, y: 0.9, w: 1.8, h: 1.5 }} />
      <Window p={[-2, 0.9, -4]} w={1.8} h={1.5} blinds={0.2} outside="#ff9a6a" />
      <Curtains p={[-2, 0.1, -3.95]} w={1.8} h={2.6} c="#9a3a3a" />
      {/* table + chairs + dinner */}
      <M g={rbox(2.6, 0.06, 1.2, 0.02)} m={mat.wood('#7a4426', 16)} p={[0, 0.76, -0.6]} />
      {[[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]].map(([x, z], i) => <M key={i} g={box(0.07, 0.76, 0.07)} m={mat.wood('#6a3a20', 17)} p={[x, 0.38, -0.6 + z]} />)}
      <M g={rbox(2.4, 0.01, 1.0, 0.004)} m={mat.fabric('#f4ece0')} p={[0, 0.795, -0.6]} cast={false} />
      {[-0.8, 0, 0.8].map((x) => <group key={x} position={[x, 0.8, -0.85]}>
        <M g={cyl(0.13, 0.11, 0.02, 24)} m={mat.paint('#fbfaf6', 0.25)} />
        <M g={cyl(0.07, 0.07, 0.03, 16)} m={std('food', '#d08a4a', { rough: 0.7 })} p={[0, 0.02, 0]} />
      </group>)}
      <M g={cyl(0.05, 0.04, 0.22, 16)} m={mat.glass('#c84a42', 0.8)} p={[0.4, 0.91, -0.5]} />
      {[-0.3, 0.3].map((x) => <group key={x} position={[x, 0.8, -0.45]}><M g={cyl(0.02, 0.025, 0.2, 12)} m={mat.paint('#f4ece0', 0.5)} p={[0, 0.1, 0]} /><mesh position={[0, 0.24, 0]} geometry={geo('flame', () => new THREE.SphereGeometry(0.02, 8, 8).scale(1, 2, 1))} material={emit('flame', '#ffb84a', 3)} /></group>)}
      <SpanxBox p={[0.05, 0.8, -0.35]} r={[-0.2, 0.2, 0]} s={0.8} />
      <Pendant p={[0, 2.75, -0.6]} c="#d8b46a" />
      <Shelf p={[2.6, 0, -3.6]} w={1.6} seed={7} c="#5a3420" />
      <Frame p={[0.9, 1.9, -3.88]} w={0.9} h={0.6} art={label('landsc', 300, 200, (g) => { const gr = g.createLinearGradient(0, 0, 0, 200); gr.addColorStop(0, '#9fc6e8'); gr.addColorStop(1, '#f6d8a8'); g.fillStyle = gr; g.fillRect(0, 0, 300, 200); g.fillStyle = '#5a8a4a'; g.beginPath(); g.moveTo(0, 200); g.lineTo(80, 110); g.lineTo(160, 170); g.lineTo(240, 100); g.lineTo(300, 160); g.lineTo(300, 200); g.fill() })} frame="#c9a85a" />
      <Plant p={[-3.4, 0, -2.8]} s={1.5} f={f} />
      <Dust min={[-3, 0.3, -3.6]} max={[3, 2.8, 2]} f={f} n={130} />
    </group>
  )
}

// =============================================================================
// BUYER OFFICE — Dallas buying office, elegant, wall clock (10 minutes)
// =============================================================================
export function BuyerOffice({ f, clockGlow }: { f: number; clockGlow?: React.ReactNode }) {
  return (
    <group>
      <Lights sun={{ from: [-7, 5, -6], to: [0, 0, 0.5], color: '#ffd7a0', i: 3.4, size: 8 }} sky="#fff0dc" ground="#9a7a60" hemi={0.6} env={0.5}
        fill={[{ p: [1.5, 2.4, 2.5], color: '#ffe2c0', i: 4, d: 8 }]} />
      <Outside z={-5.5} sky={['#ffdcb0', '#a6cdec']} seed={3} />
      <Room w={8} d={8} h={3.2} floor={mat.carpet('#5a4a6a')} wall={mat.plaster('#efe2cf')} right ceiling win={{ x: -1.2, y: 0.6, w: 4.2, h: 2.2 }} />
      <Window p={[-1.2, 0.6, -4]} w={4.2} h={2.2} blinds={0} outside="#ffe8c8" frame="#2c2a2e" slats={0} />
      {/* wood panelled wall on the right */}
      <M g={boxUV(0.1, 3.2, 8, 1, 1)} m={mat.wood('#7a4a2a', 18)} p={[3.88, 1.6, 0]} />
      {Array.from({ length: 10 }, (_, i) => <M key={i} g={box(0.06, 3.2, 0.05)} m={mat.wood('#5a3420', 19)} p={[3.82, 1.6, -3.6 + i * 0.8]} />)}
      <Desk p={[0.4, 0, -1.6]} w={2.0} d={0.9} top="#5a3420" />
      <M g={rbox(0.5, 0.02, 0.35, 0.005)} m={mat.paint('#f7f3ea', 0.6)} p={[0.2, 0.795, -1.5]} />
      <Phone p={[1.1, 0.785, -1.7]} c="#2c2a2e" />
      <Lamp p={[-0.4, 0.785, -1.85]} shade="#2f6a4a" />
      <Chair p={[0.4, 0, -2.6]} c="#3a2a3a" />
      <group position={[3.7, 2.2, -1.6]} rotation={[0, -Math.PI / 2, 0]}><Clock p={[0, 0, 0]} />{clockGlow}</group>
      <Shelf p={[3.55, 0, 0.8]} r={[0, -Math.PI / 2, 0]} w={1.6} seed={9} c="#5a3420" />
      {[[-3.2, -3.2], [2.9, -3.3]].map(([x, z], i) => <Plant key={i} p={[x, 0, z]} s={1.6} f={f} seed={i + 5} />)}
      {/* shopping bags on a side table */}
      <M g={rbox(0.8, 0.05, 0.5, 0.01)} m={mat.wood('#5a3420', 20)} p={[-2.6, 0.6, -1.2]} />
      <M g={box(0.05, 0.6, 0.45)} m={mat.wood('#5a3420', 20)} p={[-2.6, 0.3, -1.2]} />
      {[['#2c2a2e', -2.8], ['#c9a85a', -2.45]].map(([c, x], i) => <M key={i} g={rbox(0.3, 0.36, 0.12, 0.01)} m={std('bag' + c, c as string, { rough: 0.5 })} p={[x as number, 0.81, -1.2]} />)}
      <Dust min={[-3.5, 0.3, -3.8]} max={[3.5, 3, 2]} f={f} n={140} />
    </group>
  )
}

// =============================================================================
// LADIES' ROOM — pink tiles, sinks, mirrors with bulb lights, stalls
// =============================================================================
export function LadiesRoom({ f }: { f: number }) {
  return (
    <group>
      <Lights sky="#fff0f0" ground="#c9a0a0" hemi={0.45} env={0.45}
        sun={{ from: [4, 7, 5], to: [0, 0, -1], color: '#fff0e0', i: 1.6, size: 8 }}
        fill={[{ p: [0, 2.6, -2.5], color: '#ffe8d0', i: 3, d: 6 }, { p: [0, 2.4, 2], color: '#ffd8d8', i: 2, d: 7 }]} />
      <Room w={7} d={7} h={3} floor={mat.tile('#f2e6e0', '#d8c4bc', 4)} wall={mat.tile('#f6d4d8', '#e6b8c0', 3)} right ceiling />
      {/* vanity counter with sinks + mirrors + bulbs */}
      <M g={rbox(4.4, 0.1, 0.6, 0.02)} m={std('marble', '#f7f3ee', { rough: 0.15, env: 1.4 })} p={[-0.3, 0.9, -3.15]} />
      <M g={rbox(4.4, 0.85, 0.55, 0.02)} m={mat.paint('#e8c0c4', 0.4)} p={[-0.3, 0.43, -3.15]} />
      {[-1.7, -0.3, 1.1].map((x) => (
        <group key={x} position={[x, 0, -3.15]}>
          <M g={geo('sink', () => new THREE.CylinderGeometry(0.2, 0.16, 0.08, 24))} m={mat.paint('#ffffff', 0.15)} p={[0, 0.93, 0.02]} />
          <M g={cyl(0.015, 0.015, 0.22)} m={mat.metal('#d6b46a', 0.2)} p={[0, 1.05, -0.18]} />
          <M g={rbox(0.9, 1.0, 0.04, 0.02)} m={std('lmir', '#dfe9ec', { metal: 0.3, rough: 0.12, env: 1.2, emissive: '#c9d6da', ei: 0.35 })} p={[0, 1.75, -0.24]} />
          <M g={rbox(1.0, 1.1, 0.03, 0.02)} m={mat.metal('#d6b46a', 0.3)} p={[0, 1.75, -0.27]} />
          {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[-0.38 + i * 0.19, 2.37, -0.2]} geometry={geo('lb', () => new THREE.SphereGeometry(0.045, 12, 8))} material={emit('lbulb', '#fff2d8', 3)} />)}
        </group>
      ))}
      {/* stalls on the right */}
      {[0, 1, 2].map((i) => (
        <group key={i} position={[3.0, 0, -2.2 + i * 1.3]}>
          <M g={rbox(0.05, 2.0, 1.25, 0.01)} m={mat.paint('#c96a7a', 0.4)} p={[-0.6, 1.1, 0]} />
          <M g={rbox(0.04, 1.8, 1.0, 0.01)} m={mat.paint('#d87a8a', 0.4)} p={[-1.2, 1.05, 0]} r={[0, i === 1 ? 0.5 : 0, 0]} />
        </group>
      ))}
      <Plant p={[-3.0, 0, -2.6]} s={1.4} f={f} pot="#f2d8dc" />
      <Plant p={[-3.0, 0, 1.0]} s={1.6} f={f} seed={4} pot="#f2d8dc" />
      <Dust min={[-3, 0.3, -3]} max={[3, 2.8, 2]} f={f} n={120} />
    </group>
  )
}

// =============================================================================
// STUDIO — TV talk-show stage: big screen, spotlights, audience
// =============================================================================
export function Studio({ f, screenOn = 1 }: { f: number; screenOn?: number }) {
  const screen = label('favscreen', 1024, 576, (g) => {
    const gr = g.createRadialGradient(512, 288, 40, 512, 288, 600); gr.addColorStop(0, '#ffb34a'); gr.addColorStop(1, '#b0306a'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 576)
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,240,200,0.6)'; const x = (i * 97) % 1024, y = (i * 61) % 576; g.beginPath(); g.arc(x, y, 6 + (i % 4) * 3, 0, 6.3); g.fill() }
    g.fillStyle = '#fff'; g.font = '900 96px Montserrat, Arial Black'; g.textAlign = 'center'; g.fillText('FAVORITE', 512, 250); g.fillText('THINGS', 512, 360)
  })
  const audience = [WORKER_A, WORKER_B, WORKER_C, WORKER_D, MILL_MAN, DOOR_WOMAN]
  return (
    <group>
      <Lights sky="#c89ad8" ground="#4a2a4a" hemi={0.45} env={0.4} bg="#2a1830"
        sun={{ from: [0, 8, 6], to: [0, 0, -1], color: '#ffe8d0', i: 2.4, size: 8 }}
        fill={[{ p: [-3, 4, 1], color: '#ff9ad0', i: 10, d: 10 }, { p: [3, 4, 1], color: '#ffd08a', i: 10, d: 10 }]} />
      <M g={boxUV(24, 0.1, 20, 2, 2)} m={mat.planks('#7a4a5a')} p={[0, -0.05, 0]} cast={false} />
      {/* stage platform + back wall + screen */}
      <M g={rbox(9, 0.4, 4, 0.06)} m={mat.wood('#9a5a3a', 21)} p={[0, 0.2, -3]} />
      <M g={boxUV(14, 6, 0.3, 2, 2)} m={mat.paint('#4a2a5a', 0.8)} p={[0, 3, -5.2]} />
      <mesh position={[0, 2.8, -5.0]}><planeGeometry args={[5.4, 3.04]} /><meshBasicMaterial map={screen} toneMapped={false} color={new THREE.Color('#ffffff').multiplyScalar(1.1 * screenOn)} /></mesh>
      <M g={rbox(5.7, 3.3, 0.1, 0.04)} m={mat.paint('#1d1a20', 0.3)} p={[0, 2.8, -5.08]} />
      {Array.from({ length: 22 }, (_, i) => <mesh key={i} position={[-6.3 + i * 0.6, 5.4, -5.0]} geometry={geo('sb', () => new THREE.SphereGeometry(0.07, 10, 8))} material={emit('stbulb' + (i % 2), i % 2 ? '#ffd27a' : '#ff9ad0', 2.6)} />)}
      {/* two armchairs + side table with the product */}
      {[-1.4, 1.4].map((x) => <group key={x} position={[x, 0.4, -3]} rotation={[0, -x * 0.25, 0]}>
        <M g={rbox(1.0, 0.45, 0.9, 0.15)} m={mat.fabric('#f2e6d8')} p={[0, 0.3, 0]} />
        <M g={rbox(1.0, 0.7, 0.2, 0.1)} m={mat.fabric('#efe0d0')} p={[0, 0.75, -0.38]} />
      </group>)}
      <M g={cyl(0.35, 0.35, 0.04, 24)} m={mat.wood('#c9a85a', 22)} p={[0, 0.95, -3]} />
      <M g={cyl(0.06, 0.1, 0.55, 12)} m={mat.metal('#c9a85a', 0.3)} p={[0, 0.68, -3]} />
      <SpanxBox p={[0, 0.97, -3]} r={[0, 0.1, 0]} s={0.9} />
      {/* spotlights rigs */}
      {[-3, 0, 3].map((x) => <group key={x} position={[x, 5.8, -1]}>
        <M g={cyl(0.18, 0.25, 0.4, 16)} m={mat.paint('#1d1a20', 0.3)} r={[0.6, 0, 0]} />
        <Shaft p={[0, -2.6, -1.2]} r={[0.42, 0, 0]} w={1.6} l={5.5} color={x === 0 ? '#ffe8c8' : '#ffb0e0'} opacity={0.12} />
      </group>)}
      {/* audience rows (backs of heads in the foreground) */}
      {[2.2, 3.4].map((z, row) => Array.from({ length: 7 }, (_, i) => (
        <Person key={`${row}${i}`} id={`aud${row}${i}`} look={audience[(i + row * 3) % audience.length]} p={[-4.2 + i * 1.4 + row * 0.5, 0, z]} h={1.25}
          pose={(f + i * 9) % 60 < 30 ? { armL: [40, -120], armR: [40, -120] } : { armL: [40, -105], armR: [40, -105] }} face={{ mood: 'laugh' }} yaw={0} />
      )))}
      <Dust min={[-5, 0.5, -4.5]} max={[5, 5, 2]} f={f} n={200} color="#ffe0f0" />
    </group>
  )
}
