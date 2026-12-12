// art/s3d/cafe/test.tsx
// -----------------------------------------------------------------------------
// 6-second look test for the "3 kinds of income" Short (ref8 study, 2026-12-12).
// Owner: keep our 2D hero, make the SCENE 3D, with a moving camera and things
// acting like in ref8.
//
// Line acted out: "Like a shift at a café. Stop showing up, and the money stops too."
//   0.0–2.6  hero serves behind the counter; coins drop from the red ACTIVE
//            chute into the glass jar, the coin pile rises
//   2.6–4.2  hero turns and walks out; the coin stream thins and stops
//   4.2      red gate slides shut under the chute
// Camera: one continuous move — wide 3/4 from the left, glides right along the
// counter, ends pushed in on the jar and the shut gate. No cut.
// -----------------------------------------------------------------------------
import React from 'react'
import * as THREE from 'three'
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion'
import { M, std, emit, boxUV, rbox, geo, type V3 } from '../look'
import { mat, label, Lights } from '../mats'
import { Room, Window, Pendant, Plant } from '../props'
import { S3DFilm, ramp, type Shot } from '../film'
import { useFrame, useThree } from '@react-three/fiber'
import { HeroCard } from '../hero2d'
import { cyclePose, mixPose, getPose } from '../../rig/pose'

export const FPS = 30
export const CAFE_TEST_DUR = 6

const box = (w: number, h: number, d: number) => geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d))
const cyl = (a: number, b: number, h: number, n = 32) => geo(`c${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n))
const tor = (r: number, t: number) => geo(`t${r},${t}`, () => new THREE.TorusGeometry(r, t, 16, 40, Math.PI / 2))

// # palette: bright, clean, like our 2D videos (sky blue, cream, warm wood, red accent)
const C = { wall: '#9fd3c7', wall2: '#2f4a6b', wood: '#b9774a', counter: '#e0a86e', red: '#e4473b', navy: '#24324a', gold: '#f4c542' }

// # timings (seconds)
const FLOW_END = 3.9   // last coin leaves the chute
const GATE = 4.2       // gate slides shut
const TURN = 2.6       // hero turns to leave
const JAR: V3 = [0.55, 1.0, 0.12] // jar base on the counter top
const MOUTH_Y = 1.72   // chute mouth height

// -----------------------------------------------------------------------------
// coins: every 5 frames a coin drops from the chute mouth, tumbles, lands on
// the pile; the stream thins after the hero leaves, then stops
// -----------------------------------------------------------------------------
const SPAWN = 5
function coinTimes() {
  const out: number[] = []
  let t = 0
  while (t < FLOW_END) { out.push(t); t += t < TURN ? SPAWN / FPS : (SPAWN / FPS) * (1 + (t - TURN) * 2.2) }
  return out
}
const COINS = coinTimes()
const G = 9.0 // # a bit under real gravity so the fall reads
const START_PILE = 0.02
const PRE = 99 // # coins already in the jar
const pileCount = (t: number) => { let n = PRE; for (const s of COINS) if (t >= s + Math.sqrt((2 * (MOUTH_Y - JAR[1])) / G)) n++; return n }
// # money earned today on the HUD / world tag: $4 per landed coin, from $60
export const earnedAt = (t: number) => 60 + 4 * (pileCount(t) - PRE)
const pileAt = (t: number) => {
  let n = 0
  for (const s of COINS) { const land = s + Math.sqrt((2 * (MOUTH_Y - JAR[1] - 0.06)) / G); if (t >= land) n++ }
  return START_PILE + Math.floor((PRE + n) / 9) * 0.0105
}

function Coins({ t }: { t: number }) {
  const gm = std('coin3', '#ffc93a', { metal: 0.45, rough: 0.22, emissive: '#b37a00', ei: 0.35, env: 1.3 })
  const cg = cyl(0.045, 0.045, 0.009, 28)
  const level = JAR[1] + pileAt(t)
  return (
    <group>
      {COINS.map((s, i) => {
        const age = t - s
        if (age < 0) return null
        const y = MOUTH_Y - 0.5 * G * age * age
        if (y < level) return null
        const wob = Math.sin(i * 1.7) * 0.03
        return <mesh key={i} geometry={cg} material={gm} position={[JAR[0] + wob, y, JAR[2] + Math.cos(i * 2.3) * 0.03]} rotation={[age * 9 + i, i, age * 6]} castShadow />
      })}
      {/* # the pile: loose coins, layer by layer (each landed coin adds one) */}
      {Array.from({ length: pileCount(t) }, (_, k) => {
        const a = k * 2.399, rr = 0.11 * Math.sqrt(((k * 7) % 13) / 13)
        return <mesh key={'p' + k} geometry={cg} material={gm} position={[JAR[0] + Math.cos(a) * rr, JAR[1] + 0.02 + Math.floor(k / 9) * 0.0105, JAR[2] + Math.sin(a) * rr]} rotation={[0.25 * Math.sin(k * 1.9), k, 0.25 * Math.cos(k * 1.3)]} />
      })}
    </group>
  )
}

// # glass jar with a rim and a label
function Jar() {
  const lab = label('jarlab', 256, 128, (g) => { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(6, 6, 244, 116, 18); g.fill(); g.fillStyle = C.navy; g.font = '900 64px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('YOU', 128, 68) })
  return (
    <group position={JAR}>
      <mesh geometry={cyl(0.17, 0.165, 0.38, 48)} position={[0, 0.19, 0]} renderOrder={2}><meshStandardMaterial color="#cfeaff" transparent opacity={0.28} roughness={0.08} metalness={0} envMapIntensity={0.5} depthWrite={false} /></mesh>
      {[0.005, 0.38].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.17, 0.012, 12, 48]} /><meshStandardMaterial color="#e9f6ff" roughness={0.15} transparent opacity={0.85} /></mesh>)}
      {/* # glass highlight streak */}
      <mesh position={[-0.07, 0.2, 0.158]} rotation={[0, -0.4, 0]}><planeGeometry args={[0.025, 0.3]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.55} toneMapped={false} /></mesh>
      <mesh position={[0, 0.12, 0.172]}><planeGeometry args={[0.17, 0.085]} /><meshStandardMaterial map={lab} transparent roughness={0.6} /></mesh>
    </group>
  )
}

// # red ACTIVE chute: from the wall, along the ceiling, bends down over the jar; gate under the mouth
function Chute({ t }: { t: number }) {
  const red = std('chute2', C.red, { rough: 0.14, env: 1.2 })
  const r = 0.07
  const gate = ramp(t, GATE, GATE + 0.22)
  const ease = 1 - Math.pow(1 - gate, 3)
  const badge = label('badge1', 256, 256, (g) => { g.fillStyle = C.red; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = '900 150px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 128, 140) })
  // # a small bump on the gate as it hits home
  const thud = gate >= 1 ? Math.exp(-(t - GATE - 0.22) * 18) * Math.sin((t - GATE - 0.22) * 60) * 0.01 : 0
  return (
    <group>
      <M g={cyl(r, r, 1.3)} m={red} p={[JAR[0], MOUTH_Y + 0.65 + 0.05, JAR[2]]} />
      <M g={cyl(r + 0.015, r + 0.015, 0.06)} m={red} p={[JAR[0], MOUTH_Y + 0.03, JAR[2]]} />
      <mesh geometry={tor(0.22, r)} material={red} position={[JAR[0], MOUTH_Y + 1.35, JAR[2] - 0.22]} rotation={[0, Math.PI / 2, 0]} castShadow />
      <M g={cyl(r, r, 1.5)} m={red} p={[JAR[0], MOUTH_Y + 1.57, JAR[2] - 0.97]} r={[Math.PI / 2, 0, 0]} />
      {/* # wall bracket */}
      <M g={box(0.24, 0.05, 0.05)} m={mat.metal('#d9dde3', 0.12)} p={[JAR[0], MOUTH_Y + 1.57, -1.38]} />
      {/* # number badge on the chute */}
      <mesh position={[JAR[0] - 0.2, MOUTH_Y + 0.75, JAR[2] + 0.02]}><circleGeometry args={[0.085, 40]} /><meshStandardMaterial map={badge} transparent roughness={0.5} emissive="#ffffff" emissiveMap={badge} emissiveIntensity={0.35} /></mesh>
      {/* # the gate: rail + sliding red plate */}
      <M g={box(0.5, 0.025, 0.04)} m={mat.metal('#d9dde3', 0.12)} p={[JAR[0] + 0.1, MOUTH_Y - 0.035, JAR[2] - 0.11]} />
      <M g={rbox(0.2, 0.03, 0.2, 0.008)} m={std('gate', '#c8362c', { rough: 0.4 })} p={[JAR[0] + 0.3 - 0.3 * ease + thud, MOUTH_Y - 0.03, JAR[2]]} />
    </group>
  )
}

// # espresso machine (code-built, our own)
function Espresso({ p }: { p: V3 }) {
  const steel = mat.metal('#d7dbe2', 0.22)
  return (
    <group position={p}>
      <M g={rbox(0.62, 0.42, 0.42, 0.03)} m={steel} p={[0, 0.21, 0]} />
      <M g={rbox(0.64, 0.06, 0.44, 0.02)} m={std('esptop', C.red, { rough: 0.35 })} p={[0, 0.45, 0]} />
      {[-0.15, 0.15].map((x) => <group key={x}><M g={cyl(0.045, 0.045, 0.06)} m={mat.paint('#2b2b2e', 0.4)} p={[x, 0.27, 0.24]} r={[Math.PI / 2, 0, 0]} /><M g={box(0.03, 0.03, 0.16)} m={mat.paint('#2b2b2e', 0.4)} p={[x, 0.27, 0.32]} /></group>)}
      <M g={box(0.5, 0.02, 0.18)} m={mat.metal('#9aa0a8', 0.4)} p={[0, 0.03, 0.27]} />
      {[0, 1, 2].map((k) => <M key={k} g={cyl(0.05, 0.04, 0.09)} m={mat.paint('#ffffff', 0.3)} p={[-0.18 + k * 0.18, 0.52 + 0.045, 0]} />)}
    </group>
  )
}

// # chalk menu board
function MenuBoard({ p }: { p: V3 }) {
  const t = label('menu', 640, 800, (g) => {
    g.fillStyle = '#2f3b36'; g.fillRect(0, 0, 640, 800)
    g.fillStyle = '#f6f1e6'; g.font = '900 92px Montserrat, Arial Black'; g.textAlign = 'center'; g.fillText('MENU', 320, 130)
    g.font = '700 46px Montserrat, Arial'; g.textAlign = 'left'
    const rows = [['Latte', '4'], ['Espresso', '3'], ['Mocha', '5'], ['Tea', '3']]
    rows.forEach(([a, b], i) => { g.fillText(a, 70, 260 + i * 120); g.textAlign = 'right'; g.fillText('$' + b, 570, 260 + i * 120); g.textAlign = 'left' })
    g.strokeStyle = '#f4c542'; g.lineWidth = 6; g.strokeRect(24, 24, 592, 752)
  })
  return (
    <group position={p}>
      <M g={rbox(0.86, 1.06, 0.04, 0.01)} m={mat.wood('#8a5530')} />
      <mesh position={[0, 0, 0.022]}><planeGeometry args={[0.8, 1.0]} /><meshStandardMaterial map={t} roughness={0.9} /></mesh>
    </group>
  )
}

// # window blinds off-camera (left): the sun passes through the slats and lays
// # soft light stripes across the back wall and counter (ref8 look)
function Blinds() {
  const m = mat.paint('#eeeae2', 0.6)
  return (
    <group position={[-3.6, 0, 0.6]}>
      {Array.from({ length: 26 }, (_, i) => <M key={i} g={box(0.05, 0.05, 3.2)} m={m} p={[0, 0.6 + i * 0.12, 0]} r={[0, 0, 0.5]} receive={false} />)}
      <M g={box(0.06, 3.6, 0.1)} m={m} p={[0, 1.8, -1.65]} receive={false} />
      <M g={box(0.06, 0.4, 3.4)} m={m} p={[0, 0.25, 0]} receive={false} />
    </group>
  )
}

// # outside the window: lit towers (emissive window grid) + sky -> far depth layers (ref7)
function towerTex(seed: number, lit: string) {
  return label('tower' + seed + lit, 256, 512, (g) => {
    g.fillStyle = '#4a5a70'; g.fillRect(0, 0, 256, 512)
    let k = seed * 31 + 7; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647)
    for (let y = 10; y < 512; y += 26) for (let x = 12; x < 256; x += 30) { g.fillStyle = r() > 0.35 ? lit : '#3d4a5c'; g.fillRect(x, y, 16, 16) }
  })
}
function Outside() {
  const towers: [number, number, number, number][] = [[-3.5, -14, 3, 11], [-0.8, -17, 3.6, 15], [2.2, -13, 2.6, 9], [5.2, -18, 4, 17], [8, -14, 3, 10], [0.8, -24, 4, 22], [-6, -20, 3.4, 14]]
  return (
    <group position={[0.7, 0, -1.6]}>
      {towers.map(([x, z, w, h], i) => (
        <mesh key={i} position={[x, h / 2 - 0.5, z]}><boxGeometry args={[w, h, w]} /><meshStandardMaterial map={towerTex(i, '#ffe2a0')} emissive="#ffffff" emissiveMap={towerTex(i, '#ffe2a0')} emissiveIntensity={0.55} roughness={0.8} /></mesh>
      ))}
      {/* # street + kerb right outside */}
      <M g={box(12, 0.1, 3)} m={mat.paint('#3a3d44', 0.9)} p={[1, -0.4, -2]} cast={false} />
      <M g={box(12, 0.18, 0.8)} m={mat.paint('#c9c4ba', 0.8)} p={[1, -0.3, -0.5]} cast={false} />
      {[-1, 1.5, 4].map((x) => <group key={x}><M g={cyl(0.03, 0.03, 2.6)} m={mat.paint('#2b2f36', 0.5)} p={[x, 0.9, -0.7]} /><mesh position={[x, 2.2, -0.7]}><sphereGeometry args={[0.09, 16, 16]} /><primitive object={emit('slamp', '#fff1c8', 2)} attach="material" /></mesh></group>)}
      {[0, 2.8].map((x) => <group key={x} position={[x, 0, -0.8]}><mesh position={[0, 0.5, 0]}><sphereGeometry args={[0.45, 7, 5]} /><meshStandardMaterial color="#3f8f4a" flatShading roughness={0.9} /></mesh><M g={cyl(0.05, 0.06, 0.5)} m={mat.paint('#6a4a30')} p={[0, 0, 0]} /></group>)}
    </group>
  )
}

// # cone pendant lamp (ref7 bank style)
function ConeLamp({ p }: { p: V3 }) {
  return (
    <group position={p}>
      <M g={cyl(0.005, 0.005, 1.2)} m={mat.paint('#1d1f24')} p={[0, 0.6, 0]} cast={false} />
      <mesh geometry={geo('cone1', () => new THREE.ConeGeometry(0.2, 0.16, 32, 1, true))} position={[0, 0, 0]}><meshStandardMaterial color="#f1e3c4" roughness={0.5} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -0.07, 0]}><sphereGeometry args={[0.05, 16, 16]} /><primitive object={emit('cbulb', '#fff3d6', 3)} attach="material" /></mesh>
      <pointLight position={[0, -0.2, 0]} color="#ffe6c0" intensity={2.4} distance={3.5} decay={1.6} />
    </group>
  )
}

// # syrup bottles, cup stacks, grinder, cake case, register: dense mid-ground detail
function BackBar() {
  const bottle = ['#c8362c', '#e8a23a', '#6b3a1e', '#3f7f4a', '#e7d2a8', '#7a2a5a']
  const cups = std('cup', '#ffffff', { rough: 0.3 })
  return (
    <group>
      {/* # back counter */}
      <M g={rbox(4.6, 0.95, 0.6, 0.02)} m={mat.wood('#6e4128')} p={[-0.2, 0.475, -1.15]} />
      <M g={rbox(4.64, 0.05, 0.64, 0.01)} m={mat.paint('#cdbb9f', 0.35)} p={[-0.2, 0.975, -1.15]} />
      <Espresso p={[-1.25, 1.0, -1.15]} />
      {/* # grinder */}
      <group position={[-0.55, 1.0, -1.15]}>
        <M g={rbox(0.18, 0.32, 0.22, 0.02)} m={mat.paint('#2b2f36', 0.4)} p={[0, 0.16, 0]} />
        <mesh position={[0, 0.42, 0]}><coneGeometry args={[0.09, 0.2, 24]} /><meshStandardMaterial color="#d8c7a0" transparent opacity={0.7} roughness={0.1} /></mesh>
      </group>
      {/* # syrup bottles */}
      {bottle.map((c, i) => <group key={i} position={[1.7 + i * 0.1, 1.0, -1.28]}><M g={cyl(0.035, 0.035, 0.22)} m={std('bt' + c, c, { rough: 0.15 })} p={[0, 0.11, 0]} /><M g={cyl(0.012, 0.012, 0.08)} m={mat.paint('#1d1f24')} p={[0, 0.26, 0]} /></group>)}
      {/* # cup stacks */}
      {[-0.95, -0.8, 1.55].map((x, j) => Array.from({ length: 4 + j }, (_, k) => <M key={x + '' + k} g={cyl(0.05, 0.04, 0.09)} m={cups} p={[x, 1.05 + k * 0.06, -1.1]} />))}
      {/* # back shelves with jars + plants */}
      {[1.85, 2.3].map((y) => <M key={y} g={rbox(2.2, 0.04, 0.26, 0.01)} m={mat.wood('#6e4128')} p={[-1.45, y, -1.38]} />)}
      {Array.from({ length: 10 }, (_, i) => <M key={'j' + i} g={cyl(0.06, 0.06, 0.16)} m={i % 2 ? std('jarb', '#7a4a26', { rough: 0.3 }) : std('jarc', '#d9c29a', { rough: 0.3 })} p={[-2.45 + i * 0.2, 1.95, -1.36]} />)}
      {Array.from({ length: 8 }, (_, i) => <M key={'m' + i} g={cyl(0.05, 0.045, 0.1)} m={i % 3 ? cups : std('cupt', '#2a6f68', { rough: 0.3 })} p={[-2.4 + i * 0.24, 2.37, -1.36]} />)}
      <Plant p={[-2.3, 2.32, -1.36]} s={0.5} leaf="#4f9a46" pot="#e9e2d4" />
      <Plant p={[-0.5, 2.32, -1.36]} s={0.45} leaf="#4f9a46" pot="#2a6f68" seed={3} />
    </group>
  )
}

function FrontCounter() {
  const slat = mat.wood('#8a5232')
  return (
    <group>
      {/* # body + vertical slat front (bevelled pieces catch light like ref7) */}
      <M g={rbox(4.4, 0.95, 0.66, 0.02)} m={mat.wood('#5e3620')} p={[0.1, 0.475, 0.1]} />
      {Array.from({ length: 30 }, (_, i) => <M key={i} g={rbox(0.13, 0.86, 0.03, 0.01)} m={slat} p={[-2.0 + i * 0.145, 0.47, 0.44]} />)}
      <M g={rbox(4.5, 0.06, 0.78, 0.02)} m={mat.paint('#cdbb9f', 0.35)} p={[0.1, 0.98, 0.12]} />
      {/* # cake case on the left */}
      <group position={[-1.45, 1.01, 0.1]}>
        <M g={rbox(0.6, 0.05, 0.42, 0.01)} m={mat.paint('#f4efe6', 0.4)} p={[0, 0.025, 0]} />
        {[-0.17, 0.0, 0.17].map((x, i) => <group key={i} position={[x, 0.05, 0]}><M g={cyl(0.07, 0.07, 0.07)} m={std('cake' + i, ['#f2c6d0', '#7a4a2c', '#f6e6b8'][i], { rough: 0.6 })} p={[0, 0.035, 0]} /><mesh position={[0, 0.09, 0]}><sphereGeometry args={[0.018, 12, 12]} /><meshStandardMaterial color="#d8342c" roughness={0.3} /></mesh></group>)}
        <mesh position={[0, 0.17, 0]} renderOrder={2}><boxGeometry args={[0.6, 0.3, 0.42]} /><meshStandardMaterial color="#e6f4ff" transparent opacity={0.16} roughness={0.05} depthWrite={false} /></mesh>
      </group>
      {/* # register */}
      <group position={[1.1, 1.01, 0.2]} rotation={[0, -0.35, 0]}>
        <M g={rbox(0.3, 0.08, 0.26, 0.015)} m={mat.paint('#2b2f36', 0.4)} p={[0, 0.04, 0]} />
        <M g={rbox(0.26, 0.18, 0.02, 0.01)} m={mat.paint('#2b2f36', 0.4)} p={[0, 0.2, -0.06]} r={[-0.25, 0, 0]} />
        <mesh position={[0, 0.2, -0.048]} rotation={[-0.25, 0, 0]}><planeGeometry args={[0.22, 0.14]} /><primitive object={emit('regscr', '#7fe0b0', 0.9)} attach="material" /></mesh>
      </group>
      {/* # cups ready to serve + napkins */}
      <M g={cyl(0.06, 0.05, 0.12)} m={std('cup', '#ffffff', { rough: 0.3 })} p={[-0.62, 1.07, 0.3]} />
      <M g={cyl(0.06, 0.05, 0.12)} m={std('cupr', C.red, { rough: 0.3 })} p={[-0.45, 1.07, 0.36]} />
      <M g={rbox(0.14, 0.1, 0.1, 0.01)} m={mat.paint('#f4efe6', 0.6)} p={[-0.95, 1.06, 0.34]} />
      <Plant p={[1.75, 1.01, 0.05]} s={0.9} leaf="#4f9a46" pot="#ece6db" seed={5} />
    </group>
  )
}

// # the café set (ref7 quality bar: 4–5 depth layers, dense props, bevels, soft shadows)
function Cafe({ t }: { t: number }) {
  const wall = mat.plaster('#2a6f68')
  return (
    <group>
      <Lights sun={{ from: [-7, 4.2, 3.5], to: [0.5, 1.2, -1], color: '#fffaf3', i: 2.4, size: 6 }} sky="#f4f8ff" ground="#d9c3a8" hemi={0.85} env={0.38}
        fill={[{ p: [0, 2.3, 2.6], color: '#fff6ea', i: 2.4, d: 8 }]} bg="#8fc6ee" fog={{ color: '#a9d2f0', near: 9, far: 45 }} />
      <Outside />
      {/* # room: floor, back wall with a big window hole on the right */}
      <Room w={9} d={3} h={3.4} floor={mat.planks('#8a5a38')} wall={wall} left={false} base="#5e3620" win={{ x: 0.75, y: 0.95, w: 1.9, h: 1.75 }} />
      {/* # window frame + mullions */}
      <group position={[0.75, 0.95, -1.5]}>
        {[[0, -0.03, 2.02, 0.08], [0, 1.78, 2.02, 0.08]].map(([x, y, w, h], i) => <M key={i} g={rbox(w, h, 0.16, 0.01)} m={mat.paint('#1d1f24', 0.4)} p={[x, y, 0]} />)}
        {[-0.98, 0, 0.98].map((x) => <M key={x} g={rbox(0.06, 1.75, 0.12, 0.01)} m={mat.paint('#1d1f24', 0.4)} p={[x, 0.875, 0]} />)}
        <M g={rbox(1.9, 0.03, 0.12, 0.01)} m={mat.paint('#1d1f24', 0.4)} p={[0, 1.2, 0]} />
      </group>
      {/* # wood wainscot */}
      <M g={box(9, 0.95, 0.04)} m={mat.wood('#5e3620')} p={[-2.2, 0.475, -1.38]} />
      <MenuBoard p={[-1.9, 2.85, -1.37]} />
      <MenuBoard p={[-0.95, 2.85, -1.37]} />
      <BackBar />
      <FrontCounter />
      {[-1.5, -0.4, 0.7].map((x) => <ConeLamp key={x} p={[x, 2.85, -0.3]} />)}
      <Blinds />
      <Jar />
      <Chute t={t} />
      <Coins t={t} />
      <WorldTag t={t} />
    </group>
  )
}

// # world label over the jar (ref7: dark rounded pill, white/green monospace) — counts up with the coins
function tagTex(text: string, col: string) {
  return label('tag' + text + col, 512, 128, (g) => {
    g.clearRect(0, 0, 512, 128); g.fillStyle = 'rgba(16,20,26,0.92)'; g.beginPath(); g.roundRect(6, 10, 500, 108, 22); g.fill()
    g.lineWidth = 6; g.strokeStyle = col; g.stroke()
    g.fillStyle = col; g.font = '700 64px JetBrains Mono, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 66)
  })
}
function WorldTag({ t }: { t: number }) {
  const cam = useThree((s) => s.camera)
  const ref = React.useRef<THREE.Mesh>(null)
  const v = earnedAt(t)
  const stopped = t >= GATE
  const tx = tagTex(stopped ? 'STOPPED' : `+$${v}`, stopped ? '#ff5a4e' : '#5ee08a')
  useFrame(() => { if (ref.current) ref.current.quaternion.copy(cam.quaternion) })
  return <mesh ref={ref} position={[JAR[0], JAR[1] + 0.52, JAR[2] + 0.05]} renderOrder={5}><planeGeometry args={[0.42, 0.105]} /><meshBasicMaterial map={tx} transparent toneMapped={false} depthTest={false} /></mesh>
}

// # the hero: serving (offer <-> hold), then turns and walks out to the right
function Hero({ f, t }: { f: number; t: number }) {
  const walking = t >= TURN
  const wt = Math.max(0, t - TURN)
  const x = -0.25 - (walking ? Math.min(wt, 3) * 0.8 * Math.min(1, wt * 2.5) : 0)
  const pose = walking
    ? mixPose(getPose('idle'), cyclePose(f, 'walkA', 'walkB', 14), Math.min(1, wt * 4))
    : cyclePose(f, 'holdChest', 'hold', 22)
  return <HeroCard id="hero" pose={{ ...pose, expression: walking ? 'neutral' : 'smiling' }} frame={f} p={[x, 0, -0.42]} h={1.78} flip={!walking} glow={0.22} />
}

const shot: Shot = {
  id: 'cafe', from: 0, to: CAFE_TEST_DUR,
  cam: [
    { u: 0, pos: [-0.35, 1.72, 3.4], look: [0.2, 1.42, -0.4], fov: 40 },
    { u: 0.52, pos: [-0.5, 1.7, 3.1], look: [0.08, 1.4, -0.4], fov: 40 },
    { u: 1, pos: [0.45, 1.5, 1.6], look: [0.55, 1.12, 0.05], fov: 40 },
  ],
  exposure: 0.62, shake: 0.6,
  post: { bloom: 0.12, bloomThreshold: 1.15, bloomRadius: 18, vignette: 0.1, grain: 0.004, warmth: 0.0, contrast: 1.12, lift: 0, sat: 1.15, focus: undefined },
  // # sharp while wide; blur the background only as the camera closes in on the jar
  postAt: (u) => ({ focus: 1.45, range: 0.25, maxBlur: 8 * Math.max(0, (u - 0.6) / 0.4) }),
  scene: ({ f, t }) => <><Cafe t={t} /><Hero f={f} t={t} /></>,
}

// -----------------------------------------------------------------------------
// 2D layer (ref7): monospace HUD panels at the top that count live, and big
// karaoke captions — spoken words white, coming words grey, key words yellow
// -----------------------------------------------------------------------------
const MONO = 'JetBrains Mono, monospace'
function Panel({ label: l, value, col }: { label: string; value: string; col: string }) {
  return (
    <div style={{ width: 300, height: 104, background: 'rgba(14,18,24,0.84)', border: '2px solid rgba(255,255,255,0.10)', borderRadius: 16, padding: '14px 20px', boxSizing: 'border-box', fontFamily: MONO }}>
      <div style={{ color: '#9aa3ad', fontSize: 22, letterSpacing: 1.5 }}>{l}</div>
      <div style={{ color: col, fontSize: 44, fontWeight: 700, marginTop: 2 }}>{value}</div>
    </div>
  )
}
function HUD() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps
  const stopped = t >= GATE
  const pulse = stopped ? interpolate(t - GATE, [0, 0.1, 0.25], [1, 1.08, 1], { extrapolateRight: 'clamp' }) : 1
  return (
    <AbsoluteFill style={{ flexDirection: 'row', justifyContent: 'center', gap: 22, paddingTop: 120 }}>
      <Panel label="INCOME" value="ACTIVE" col="#ffcf3f" />
      <Panel label="PER HOUR" value={t >= TURN + 0.6 ? '$0' : '$12'} col={t >= TURN + 0.6 ? '#ff5a4e' : '#5ee08a'} />
      <div style={{ transform: `scale(${pulse})` }}><Panel label="EARNED TODAY" value={`$${earnedAt(t)}`} col={stopped ? '#ff5a4e' : '#ff9f45'} /></div>
    </AbsoluteFill>
  )
}

type CW = { w: string; s: number; key?: boolean }
const LINES: { from: number; to: number; words: CW[] }[] = [
  { from: 0.15, to: 2.3, words: [{ w: 'Like', s: 0.15 }, { w: 'a', s: 0.4 }, { w: 'shift', s: 0.55 }, { w: 'at', s: 0.9 }, { w: 'a', s: 1.0 }, { w: 'café.', s: 1.15, key: true }] },
  { from: 2.4, to: 3.45, words: [{ w: 'Stop', s: 2.4, key: true }, { w: 'showing', s: 2.7 }, { w: 'up,', s: 3.05 }] },
  { from: 3.45, to: 5.8, words: [{ w: 'and', s: 3.45 }, { w: 'the', s: 3.6 }, { w: 'money', s: 3.75, key: true }, { w: 'stops', s: 4.15, key: true }, { w: 'too.', s: 4.5 }] },
]
function Karaoke() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps
  const L = LINES.find((l) => t >= l.from && t < l.to)
  if (!L) return null
  return (
    <AbsoluteFill style={{ alignItems: 'center' }}>
      <div style={{ position: 'absolute', top: 1500, display: 'flex', gap: 18, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 74, WebkitTextStroke: '4px rgba(10,12,16,0.95)', paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,0.45)' } as React.CSSProperties}>
        {L.words.map((w, i) => {
          const said = t >= w.s
          return <span key={i} style={{ color: !said ? 'rgba(255,255,255,0.45)' : w.key ? '#ffcf3f' : '#ffffff' }}>{w.w}</span>
        })}
      </div>
    </AbsoluteFill>
  )
}

export const CafeTest: React.FC = () => <S3DFilm shots={[shot]} overlay={<><HUD /><Karaoke /></>} />
