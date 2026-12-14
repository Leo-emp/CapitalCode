// art/s3d/jobs/incomes3/driveway.tsx
// -----------------------------------------------------------------------------
// s7  "Now the trick."                                   streetlamps switch on, camera cranes up to the house
// s8  "You rent your empty driveway to a commuter for one hundred dollars a month."
//                                                        FOR RENT $100/MONTH sign pops; commuter's car drives in
// s9  "He parks, you sleep, and the money still lands."   car parks, lights off; commuter walks off;
//                                                        upstairs light goes out; tap 2 drops coins into the jar
// s9b "Rain, snow or holiday, the same hundred dollars."  rain → snow → ON HOLIDAY note; +$100 lands again
// s10 "That's passive income."                           badge 2 + PASSIVE INCOME
// Night street, lit towers behind (depth), wet asphalt sheen.
// -----------------------------------------------------------------------------
import React from 'react'
import * as THREE from 'three'
import { M, std, emit, rbox, rng, type V3 } from '../../look'
import { mat, label, Lights, S } from '../../mats'
import { popIn } from '../../act'
import { walkPath } from '../../acting'
import { flicker, sway } from '../../life'
import { HeroCard } from '../../hero2d'
import { C, W, box, cyl, sph, Jar, Tap, SPOUT, CoinStream, landed, Tag, Bulb, easeOut, smooth, uvScale, Foliage, torus } from './kit'

const T_TRICK = W('s7', 'trick'), T_RENT = W('s8', 'rent'), T_COMM = W('s8', 'commuter'), T_100 = W('s8', 'one')
const T_PARKS = W('s9', 'parks'), T_SLEEP = W('s9', 'sleep'), T_LANDS = W('s9', 'lands')
const T_RAIN = W('s9b', 'rain'), T_SNOW = W('s9b', 'snow'), T_HOL = W('s9b', 'holiday'), T_SAME = W('s9b', 'hundred')
const T_PASSIVE = W('s10', 'passive')

export const PORCH_JAR: V3 = [-0.15, 0.62, -0.25]
const TAP: V3 = [PORCH_JAR[0], 1.45, -0.5 - 0.0]
const MOUTH = TAP[1] + SPOUT[1]
const BURSTS: [number, number][] = [[T_LANDS - 0.35, T_LANDS + 0.25], [T_SAME - 0.35, T_SAME + 0.25]]
const EVERY = 0.12
const PARK: V3 = [1.35, 0, 1.45] // # car parked on the driveway (centre)

// -----------------------------------------------------------------------------
// the commuter's car: path along the street, then a turn up the driveway
// -----------------------------------------------------------------------------
const ROAD_Z = 3.0
const R = ROAD_Z - PARK[2]                 // # turn radius: from the road lane into the parking spot
const CX = PARK[0] - R                     // # where the turn starts
const CAR_PATH = (t: number): { p: V3; yaw: number } => {
  const a = T_COMM - 0.9, b = T_100 + 0.1, c = T_PARKS + 0.1
  if (t <= a) return { p: [-10, 0, ROAD_Z], yaw: 0 }
  if (t < b) { const k = easeOut(t, a, b - a) * 0.5 + smooth(t, a, b - a) * 0.5; return { p: [-10 + (CX + 10) * k, 0, ROAD_Z], yaw: 0 } }
  if (t < c) {
    // # quarter circle: heading +x turns to heading −z (rotation.y = θ), easing to a stop
    const th = smooth(t, b, c - b) * Math.PI / 2
    return { p: [CX + R * Math.sin(th), 0, (ROAD_Z - R) + R * Math.cos(th)], yaw: th }
  }
  return { p: PARK, yaw: Math.PI / 2 }
}

function Car({ t }: { t: number }) {
  const { p, yaw } = CAR_PATH(t)
  const body = std('i3car', '#2fb3c8', { rough: 0.3, metal: 0.2, env: 1.2 })
  const glass = std('i3carglass', '#1c2a3a', { rough: 0.05, metal: 0.4, env: 1.5 })
  const lightsOn = t < T_PARKS + 0.35
  const moving = t > T_COMM - 0.9 && t < T_PARKS + 0.1
  const wheelSpin = (t - T_COMM) * 14 * (moving ? 1 : 0)
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {/* # body faces +x: length 3.6 along x */}
      <M g={rbox(3.6, 0.6, 1.62, 0.16)} m={body} p={[0, 0.55, 0]} />
      <M g={rbox(2.0, 0.55, 1.46, 0.18)} m={body} p={[-0.25, 1.08, 0]} />
      <M g={rbox(2.02, 0.42, 1.48, 0.12)} m={glass} p={[-0.25, 1.1, 0]} />
      {[[1.15, 0.78], [-1.15, 0.78], [1.15, -0.78], [-1.15, -0.78]].map(([x, z], i) => (
        <group key={i} position={[x, 0.34, z]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={cyl(0.34, 0.34, 0.24, 24)} rotation={[0, wheelSpin, 0]} castShadow><meshStandardMaterial color="#1a1c20" roughness={0.8} /></mesh>
          <mesh geometry={cyl(0.18, 0.18, 0.25, 16)}><meshStandardMaterial color="#c9ccd2" metalness={0.8} roughness={0.25} /></mesh>
        </group>
      ))}
      {/* # bumpers, dark lower cladding, wheel arches: breaks up the smooth body */}
      {[1.82, -1.82].map((x) => <M key={'bp' + x} g={rbox(0.12, 0.18, 1.66, 0.05)} m={mat.metal('#d7dbe2', 0.22)} p={[x, 0.32, 0]} />)}
      {[-0.83, 0.83].map((z) => <M key={'cl' + z} g={box(3.3, 0.16, 0.03)} m={mat.flat('#20262e', 0.7)} p={[0, 0.34, z * 0.985]} cast={false} />)}
      {[[1.15, 0.8], [-1.15, 0.8], [1.15, -0.8], [-1.15, -0.8]].map(([x, z], i) => <mesh key={'wa' + i} position={[x, 0.36, z * 0.99]} rotation={[0, 0, 0]} geometry={torus(0.39, 0.05, Math.PI)} castShadow><primitive object={mat.flat('#20262e', 0.7)} attach="material" /></mesh>)}
      {/* # body detail: door seams, handles, mirrors, grille, plate, sills */}
      {[0.15, -0.75].map((x) => [-0.815, 0.815].map((z) => <M key={x + '' + z} g={box(0.015, 0.52, 0.01)} m={mat.flat('#17202a', 0.6)} p={[x, 0.66, z]} cast={false} />))}
      {[0.0, -0.9].map((x) => [-0.82, 0.82].map((z) => <M key={'h' + x + z} g={rbox(0.14, 0.03, 0.03, 0.01)} m={mat.metal('#d7dbe2', 0.2)} p={[x, 0.78, z]} />))}
      {[-0.82, 0.82].map((z) => <group key={'m' + z}><M g={rbox(0.14, 0.09, 0.12, 0.03)} m={body} p={[0.62, 0.92, z * 1.08]} /><M g={box(3.0, 0.06, 0.02)} m={mat.flat('#17202a', 0.5)} p={[0, 0.3, z * 0.995]} cast={false} /></group>)}
      <M g={rbox(0.04, 0.2, 0.9, 0.02)} m={mat.flat('#1a1d22', 0.4)} p={[1.8, 0.45, 0]} />
      {Array.from({ length: 4 }, (_, i) => <M key={'g' + i} g={box(0.02, 0.02, 0.84)} m={mat.metal('#c9ccd2', 0.3)} p={[1.82, 0.38 + i * 0.045, 0]} cast={false} />)}
      <mesh position={[-1.81, 0.42, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.46, 0.12]} /><meshStandardMaterial map={label('i3plate', 256, 68, (g) => { g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, 256, 68); g.strokeStyle = '#22314a'; g.lineWidth = 4; g.strokeRect(3, 3, 250, 62); g.fillStyle = '#22314a'; g.font = '900 44px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RNT 100', 128, 37) })} roughness={0.5} /></mesh>
      {/* # headlights + tail lights */}
      {[-0.55, 0.55].map((z) => <mesh key={z} position={[1.8, 0.62, z]} geometry={sph(0.11, 16)} scale={[0.4, 1, 1.4]}><primitive object={emit('i3head' + lightsOn, lightsOn ? '#fff6d8' : '#8a8a80', lightsOn ? 3 : 0.2)} attach="material" /></mesh>)}
      {[-0.6, 0.6].map((z) => <mesh key={z} position={[-1.8, 0.66, z]} geometry={box(0.04, 0.12, 0.34)}><primitive object={emit('i3tail', '#ff3a2e', 1.6)} attach="material" /></mesh>)}
      {lightsOn && <pointLight position={[2.6, 0.7, 0]} intensity={6} distance={6} decay={1.5} color="#fff1cc" />}
    </group>
  )
}

// -----------------------------------------------------------------------------
// house: two storeys, garage, porch with the jar + tap 2, upstairs bedroom window
// -----------------------------------------------------------------------------
function House({ t }: { t: number }) {
  const wall = mat.siding('#efe4cf'), trim = mat.paint('#ffffff', 0.5), roof = mat.shingles('#4a4f5c')
  const upLit = 1 - smooth(t, T_SLEEP, 0.25)
  const win = (lit: number, key: string) => std('i3hwin' + key + lit.toFixed(2), '#2a3550', { emissive: '#ffcf86', ei: 1.4 * lit, rough: 0.2 })
  const badge = popIn(t, T_PASSIVE, 0.3)
  const nLanded = BURSTS.reduce((n, [a, b]) => n + landed(t, a, b, MOUTH - PORCH_JAR[1], EVERY), 0)
  const hol = popIn(t, T_HOL, 0.3)
  return (
    <group>
      {/* # body */}
      <M g={box(4.6, 2.6, 2.6)} m={wall} p={[0.15, 1.3, -1.8]} />
      <M g={box(3.0, 2.3, 2.4)} m={wall} p={[-0.65, 3.75, -1.9]} />
      {/* # roofs */}
      <M g={rbox(4.9, 0.14, 2.9, 0.03)} m={roof} p={[0.15, 2.67, -1.75]} />
      <group position={[-0.65, 4.9, -1.9]}>
        <mesh geometry={uvScale('i3roof', new THREE.CylinderGeometry(0.01, 2.05, 1.1, 4, 1), 11, 2.3)} material={roof} rotation={[0, Math.PI / 4, 0]} scale={[1.2, 1, 0.95]} position={[0, 0.55, 0]} castShadow receiveShadow />
      </group>
      {/* # detail (v3, owner: "more details"): foundation band, gutters + downspout, porch life */}
      <M g={box(4.62, 0.3, 0.06)} m={mat.concrete('#bdb6aa')} p={[0.15, 0.15, -0.48]} />
      <M g={box(4.95, 0.1, 0.12)} m={mat.metal('#e9ecef', 0.45)} p={[0.15, 2.6, -0.3]} />
      <M g={box(0.08, 2.55, 0.08)} m={mat.metal('#e9ecef', 0.45)} p={[2.5, 1.3, -0.38]} />
      <M g={box(1.1, 0.02, 0.6)} m={mat.carpet('#7a5a3a')} p={[-1.45, 0.19, 0.05]} />
      {[[-2.25, 0.25]].map(([x, z], i) => <group key={i} position={[x, 0.18, z]}>
        <M g={cyl(0.16, 0.12, 0.32, 20)} m={mat.paint(i ? '#c8662c' : '#2f6f6a', 0.5)} p={[0, 0.16, 0]} />
        <Foliage p={[0, 0.5, 0]} r={0.22} n={5} col="#4f9a46" seed={30 + i} t={t} />
      </group>)}
      {/* # window curtains (warm lit fabric) + mullions + sills */}
      {[[-0.05, 1.55, 1.0, 0.8, -0.44], [-0.65, 3.8, 1.1, 0.9, -0.65]].map(([x, y, w, h, z], i) => <group key={'c' + i}>
        {[-1, 1].map((sd) => <M key={sd} g={box(w * 0.22, h * 0.94, 0.02)} m={std('i3curt' + i, '#e9d2b0', { map: undefined, rough: 1, emissive: '#ffcf86', ei: i ? 0.5 * upLit : 0.5 })} p={[x + sd * w * 0.37, y, z - 0.01]} cast={false} />)}
        <M g={box(0.035, h, 0.04)} m={trim} p={[x, y, z + 0.02]} /><M g={box(w, 0.035, 0.04)} m={trim} p={[x, y, z + 0.02]} />
        <M g={box(w + 0.2, 0.05, 0.16)} m={trim} p={[x, y - h / 2 - 0.04, z + 0.06]} />
      </group>)}
      {/* # garage door (right) */}
      <M g={rbox(2.3, 2.0, 0.08, 0.02)} m={mat.paint('#dfe3e8', 0.5)} p={[PARK[0], 1.0, -0.46]} />
      {Array.from({ length: 5 }, (_, i) => <M key={i} g={box(2.26, 0.02, 0.02)} m={mat.paint('#b9bec6', 0.5)} p={[PARK[0], 0.3 + i * 0.38, -0.41]} />)}
      {/* # front door + porch + steps (left) */}
      <M g={rbox(0.95, 2.05, 0.08, 0.02)} m={mat.paint('#c8462c', 0.45)} p={[-1.45, 1.03, -0.46]} />
      <M g={sph(0.04, 12)} m={mat.metal('#d9c28a', 0.2)} p={[-1.15, 1.05, -0.4]} />
      <M g={rbox(2.2, 0.18, 1.0, 0.02)} m={mat.concrete('#c9c2b6')} p={[-0.9, 0.09, 0.0]} />
      <M g={rbox(0.12, 0.9, 0.12, 0.02)} m={trim} p={[0.15, 0.6, 0.4]} />
      <M g={rbox(1.0, 0.06, 0.14, 0.02)} m={trim} p={[-0.3, 0.58, 0.4]} />
      {/* # porch light */}
      <Bulb p={[-0.85, 2.2, -0.42]} r={0.07} col="#ffe2a8" k={2.6} />
      <pointLight position={[-0.85, 2.1, -0.1]} color="#ffd9a0" intensity={3} distance={5} decay={1.5} />
      {/* # ground-floor window (lit) + upstairs bedroom window (goes dark on "sleep") */}
      <M g={box(1.0, 0.8, 0.05)} m={win(1, 'g')} p={[-0.05, 1.55, -0.47]} />
      <M g={box(1.1, 0.9, 0.05)} m={win(upLit, 'u')} p={[-0.65, 3.8, -0.68]} />
      {[[-0.05, 1.55, 1.06, 0.86, -0.46], [-0.65, 3.8, 1.16, 0.96, -0.67]].map(([x, y, w, h, z], i) => <group key={i}>
        <M g={box(w, 0.06, 0.1)} m={trim} p={[x, y + h / 2, z]} /><M g={box(w, 0.06, 0.1)} m={trim} p={[x, y - h / 2, z]} />
        <M g={box(0.05, h, 0.1)} m={trim} p={[x, y, z]} />
      </group>)}
      {/* # v3 gag: snoring Zs drift out of the dark upstairs window after "sleep" */}
      {t > T_SLEEP + 0.2 && [0, 1, 2].map((i) => {
        const ph = ((t - T_SLEEP - 0.2) / 1.6 + i / 3) % 1
        const zt = label('i3zz', 128, 128, (g) => { g.fillStyle = '#ffffff'; g.font = '900 110px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Z', 64, 70) })
        return <mesh key={'z' + i} position={[-0.3 + ph * 0.5 + Math.sin(ph * 6 + i) * 0.06, 4.05 + ph * 0.9, -0.55]} scale={0.12 + ph * 0.16}>
          <planeGeometry args={[1, 1]} /><meshBasicMaterial map={zt} transparent opacity={Math.min(1, ph * 4) * (1 - ph)} depthWrite={false} toneMapped={false} />
        </mesh>
      })}
      {/* # ON HOLIDAY note on the door */}
      <group position={[-1.45, 1.45, -0.41]} scale={[hol.s, hol.sy, 1]}>
        <mesh><planeGeometry args={[0.5, 0.3]} /><meshStandardMaterial map={label('i3hol', 256, 154, (g) => { g.fillStyle = '#fff6dc'; g.fillRect(0, 0, 256, 154); g.fillStyle = C.navy; g.font = '900 40px Montserrat, Arial Black'; g.textAlign = 'center'; g.fillText('ON', 128, 62); g.fillText('HOLIDAY', 128, 112) })} roughness={0.8} /></mesh>
      </group>
      {/* # tap 2 + jar on the porch rail; coins drop on "lands" and "same hundred" */}
      <M g={cyl(0.05, 0.05, 1.6)} m={std('i3bpipe', C.blue, { rough: 0.25, env: 1.1 })} p={[TAP[0] + 0.0, TAP[1] - 0.8 + 0.0, TAP[2] - 0.06]} />
      <Tap p={TAP} n={2} open={smooth(t, T_LANDS - 0.6, 0.3)} badge={badge.s} />
      {BURSTS.map(([a, b], i) => <CoinStream key={i} t={t} t0={a} t1={b} from={[TAP[0] + SPOUT[0], MOUTH, TAP[2] + SPOUT[2]]} floor={PORCH_JAR[1] + 0.04} every={EVERY} spread={0.012} seed={7 + i} />)}
      <M g={rbox(0.6, 0.6, 0.5, 0.02)} m={mat.wood('#8a5a38')} p={[PORCH_JAR[0], 0.3, PORCH_JAR[2]]} />
      <Jar p={PORCH_JAR} coins={4 + nLanded} s={0.85} />
      {/* # tags */}
      <Tag t={t} t0={T_LANDS} t1={T_RAIN + 0.4} p={[PORCH_JAR[0] - 0.75, 1.8, 0.35]} text="+$100" col="#5ee08a" w={0.9} />
      <Tag t={t} t0={T_SAME} t1={T_PASSIVE - 0.1} p={[PORCH_JAR[0] - 0.75, 1.8, 0.35]} text="+$100 AGAIN" col="#5ee08a" w={1.15} />
      <Tag t={t} t0={T_PASSIVE} p={[TAP[0] - 0.7, TAP[1] + 0.75, 0.35]} text="PASSIVE INCOME" col="#5eb6ff" w={1.25} />
    </group>
  )
}

// # FOR RENT sign stuck in the lawn by the driveway: pops up on "rent", price on "one hundred"
function RentSign({ t }: { t: number }) {
  const up = popIn(t, T_RENT, 0.3)
  const price = t >= T_100
  const tx = label('i3rent' + price, 320, 200, (g) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 320, 200); g.fillStyle = C.red; g.fillRect(0, 0, 320, 70)
    g.fillStyle = '#fff'; g.font = '900 48px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FOR RENT', 160, 38)
    g.fillStyle = C.navy; g.font = '900 46px Montserrat, Arial Black'; g.fillText(price ? '$100/MONTH' : 'DRIVEWAY', 160, 136)
  })
  if (t < T_RENT) return null
  return (
    <group position={[2.95, 0, 1.25]} rotation={[0, -0.35, 0]} scale={[up.s, up.sy, up.s]}>
      <M g={box(0.05, 1.1, 0.05)} m={mat.wood('#7a4f30')} p={[0, 0.55, 0]} />
      <M g={rbox(0.84, 0.54, 0.04, 0.01)} m={mat.paint('#ffffff', 0.5)} p={[0, 1.15, 0.02]} />
      <mesh position={[0, 1.15, 0.045]}><planeGeometry args={[0.8, 0.5]} /><meshStandardMaterial map={tx} roughness={0.7} emissive="#ffffff" emissiveMap={tx} emissiveIntensity={0.25} /></mesh>
    </group>
  )
}

// # rain (streaks) then snow (flakes) around the house front; deterministic
function Weather({ t }: { t: number }) {
  const r = React.useMemo(() => { const g = rng(42); return Array.from({ length: 320 }, () => [g() * 9 - 4.5, g() * 6, g() * 2.6 - 0.6, g()]) }, [])
  const rainK = smooth(t, T_RAIN - 0.1, 0.3) * (1 - smooth(t, T_SNOW - 0.1, 0.4))
  const snowK = smooth(t, T_SNOW - 0.1, 0.4) * (1 - smooth(t, T_PASSIVE + 0.6, 0.6))
  if (rainK <= 0 && snowK <= 0) return null
  const drop = std('i3rain', '#cfe3ff', { emissive: '#9ec3ff', ei: 0.6, transparent: true, opacity: 0.55 * rainK })
  const flake = std('i3snow', '#ffffff', { emissive: '#ffffff', ei: 0.5, transparent: true, opacity: 0.95 * snowK })
  return (
    <group>
      {r.map(([x, y0, z, s], i) => {
        if (rainK > 0.01 && i % 2 === 0) { const y = 6 - ((6 - y0 + t * 9) % 6); return <mesh key={'r' + i} geometry={box(0.012, 0.28, 0.012)} material={drop} position={[x, y, z]} /> }
        if (snowK > 0.01) { const y = 6 - ((6 - y0 + t * 0.9) % 6); return <mesh key={'s' + i} geometry={sph(0.018 + s * 0.014, 6)} material={flake} position={[x + Math.sin(t * 1.3 + i) * 0.15, y, z]} /> }
        return null
      })}
    </group>
  )
}

// # street, kerb, lawn, driveway, lamps, trees, neighbours, towers (depth layers)
function Street({ t }: { t: number }) {
  const lampOn = smooth(t, T_TRICK - 0.05, 0.15) * flicker(t, 6)
  const towers = (i: number) => label('i3dt' + i, 128, 256, (g) => {
    g.fillStyle = '#26324a'; g.fillRect(0, 0, 128, 256)
    let k = i * 17 + 3; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647)
    for (let y = 8; y < 256; y += 16) for (let x = 8; x < 128; x += 18) { g.fillStyle = r() > 0.45 ? '#ffd98a' : '#1d2638'; g.fillRect(x, y, 10, 9) }
  })
  const A = S.asphalt('#55525c'), wet = std('i3wet3', '#c8c6d0', { map: A.map, bump: A.bump, bumpScale: 2, roughMap: A.rough, rough: 0.3, metal: 0.1, env: 1.3 })  // # wet asphalt: grain + cracks, still shiny
  return (
    <group>
      <M g={box(30, 0.1, 6)} m={wet} p={[0, -0.05, 4.2]} cast={false} />
      {Array.from({ length: 8 }, (_, i) => <M key={i} g={box(1.2, 0.01, 0.12)} m={mat.paint('#f4f1ea', 0.6)} p={[-10 + i * 3, 0.005, 4.2]} cast={false} />)}
      <M g={box(30, 0.16, 0.25)} m={mat.concrete('#c9c4ba')} p={[0, 0.08, 1.95]} />
      <M g={box(30, 0.1, 1.2)} m={mat.concrete('#b9b2a6')} p={[0, 0.05, 1.25]} cast={false} />
      <M g={box(30, 0.08, 3)} m={mat.grass()} p={[0, 0.0, -0.95]} cast={false} />
      <M g={box(2.6, 0.12, 2.4)} m={mat.concrete('#a9a296')} p={[PARK[0], 0.03, 0.65]} cast={false} />
      {/* # lamps */}
      {[-3.2, 4.4].map((x, i) => <group key={x} position={[x, 0, 1.7]}>
        <M g={cyl(0.05, 0.07, 3.4)} m={mat.paint('#2b2f36', 0.5)} p={[0, 1.7, 0]} />
        <M g={box(0.6, 0.06, 0.08)} m={mat.paint('#2b2f36', 0.5)} p={[0.28, 3.38, 0]} />
        <mesh position={[0.55, 3.3, 0]} geometry={sph(0.12, 16)}><primitive object={emit('i3lamp' + lampOn.toFixed(2), '#fff1c8', 0.2 + 2.6 * lampOn)} attach="material" /></mesh>
        <pointLight position={[0.55, 3.1, 0]} color="#ffe2b0" intensity={10 * lampOn} distance={9} decay={1.6} />
        {void i}
      </group>)}
      {/* # trees + hedge */}
      {[[-2.6, -0.3], [3.4, -0.6], [-4.6, -1.2]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
        <M g={cyl(0.08, 0.11, 1.4)} m={mat.paint('#6a4a30')} p={[0, 0.7, 0]} />
        <group rotation={[0, 0, sway(t, i, 0.03)]}><Foliage p={[0, 2.0, 0]} r={0.95} n={9} col="#3f8f4a" seed={10 + i} t={t} /></group>
      </group>)}
      {Array.from({ length: 6 }, (_, i) => <Foliage key={i} p={[-3.5 + i * 0.45, 0.32, 0.55]} r={0.3} n={4} col="#4f9a46" seed={50 + i} t={t} />)}
      {/* # flower bed under the hedge: soil + small blooms */}
      <M g={box(2.9, 0.06, 0.5)} m={mat.concrete('#5a4434')} p={[-2.4, 0.03, 0.95]} cast={false} />
      {Array.from({ length: 14 }, (_, i) => <M key={'fl' + i} g={sph(0.045, 8)} m={mat.paint(['#ff6a8a', '#ffd24a', '#ffffff', '#c07aff'][i % 4], 0.6)} p={[-3.7 + i * 0.2, 0.12 + (i % 3) * 0.03, 0.95 + ((i * 7) % 5 - 2) * 0.06]} />)}
      {/* # mailbox at the kerb, picket fence along the lot line */}
      <group position={[-3.0, 0, 1.75]}>
        <M g={box(0.08, 1.0, 0.08)} m={mat.wood('#7a5a3a')} p={[0, 0.5, 0]} />
        <M g={rbox(0.24, 0.22, 0.46, 0.08)} m={mat.paint('#2b2f36', 0.45)} p={[0, 1.1, 0]} />
        <M g={box(0.02, 0.14, 0.05)} m={mat.paint(C.red, 0.4)} p={[0.13, 1.18, -0.1]} />
      </group>
      {Array.from({ length: 18 }, (_, i) => <M key={'pk' + i} g={box(0.08, 0.8, 0.03)} m={mat.paint('#f6f2ea', 0.6)} p={[-4.6 + i * 0.16 - (i > 8 ? 0 : 0), 0.4, -0.2 - 2.0]} />)}
      {[0.25, 0.6].map((y) => <M key={'rl' + y} g={box(2.9, 0.06, 0.03)} m={mat.paint('#f6f2ea', 0.6)} p={[-3.25, y, -2.23]} />)}
      {/* # road furniture: manhole, drain grate, puddles that catch the lamps */}
      <M g={cyl(0.35, 0.35, 0.012, 32)} m={mat.metal('#5a5a60', 0.55)} p={[-1.6, 0.006, 4.6]} cast={false} />
      <M g={box(0.6, 0.012, 0.25)} m={mat.metal('#3a3a40', 0.6)} p={[0.6, 0.006, 2.2]} cast={false} />

      {/* # neighbour houses */}
      {[-6.2, 6.6].map((x, i) => <group key={x} position={[x, 0, -2.2]}>
        <M g={box(3.6, 3.0, 3.0)} m={i ? mat.siding('#cfe0f0') : mat.brick('#b4664c')} p={[0, 1.5, 0]} />
        <M g={box(3.9, 0.14, 3.3)} m={mat.shingles(i ? '#5a4a44' : '#3f4552')} p={[0, 3.07, 0]} />
        <M g={box(0.9, 0.7, 0.05)} m={std('i3nwin' + i, '#2a3550', { emissive: '#ffcf86', ei: 1.0 * (i ? 1 : 0.3), rough: 0.2 })} p={[0.6, 1.7, 1.52]} />
      </group>)}
      {/* # city behind */}
      {[[-7, -16, 3, 12], [-3, -19, 3.6, 16], [1.5, -15, 3, 11], [5.5, -20, 4, 18], [9, -16, 3, 12], [-11, -18, 3.4, 14]].map(([x, z, w, h], i) =>
        <mesh key={i} position={[x, h / 2 - 0.5, z]}><boxGeometry args={[w, h, w]} /><meshStandardMaterial map={towers(i)} emissive="#ffffff" emissiveMap={towers(i)} emissiveIntensity={0.55} roughness={0.9} /></mesh>)}
      <mesh position={[5, 11, -26]} geometry={sph(1.1, 32)}><meshBasicMaterial color="#fff6dc" toneMapped={false} /></mesh>
    </group>
  )
}

// # the commuter gets out after "parks" and walks off down the street (to the train)
function Commuter({ t, f }: { t: number; f: number }) {
  const out = T_PARKS + 0.35
  if (t < out) return null
  const w = walkPath(t, [{ at: out, p: [PARK[0] - 1.0, 0, 1.6] }, { at: out + 0.6, p: [PARK[0] - 1.3, 0, 2.2] }, { at: out + 4.2, p: [-5.5, 0, 2.2] }], 13)
  if (w.p[0] < -5.3) return null
  return <HeroCard id="commuter" who="coder" pose={w.pose} frame={f} p={w.p} h={1.74} flip={w.flip} life={5} glow={0.45} />
}

export function Driveway({ t, f }: { t: number; f: number }) {
  return (
    <group>
      {/* # moonlit night: cool key from the front-left, bright enough to read; warm practicals */}
      <Lights sun={{ from: [-5, 8, 7], to: [0, 1, -1], color: '#dfe8ff', i: 1.5, size: 9 }} sky="#bcd0ff" ground="#5a5050" hemi={0.6} env={0.26}
        fill={[{ p: [0, 3, 6], color: '#e6ecff', i: 1.2, d: 12 }]} bg="#1d2d52" fog={{ color: '#26365c', near: 14, far: 40 }} />
      <Street t={t} />
      <House t={t} />
      <RentSign t={t} />
      <Car t={t} />
      <Commuter t={t} f={f} />
      <Weather t={t} />
    </group>
  )
}
