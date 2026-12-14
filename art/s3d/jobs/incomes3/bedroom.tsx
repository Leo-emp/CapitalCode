// art/s3d/jobs/incomes3/bedroom.tsx
// -----------------------------------------------------------------------------
// s1 "What if you got paid while you slept, on holiday, even the week after you quit?"
// s2 "Here's how it works."
// Night bedroom. The hero sleeps under the duvet (the lump breathes); on the
// nightstand a small tap drips coins into the hero's jar all night.
//   "paid"    coins start dropping            "slept"  Zzz bubbles rise
//   "holiday" suitcase lid pops open (towel, sunglasses)
//   "quit"    the café apron slips off its hook and drops to the floor
//   s2        camera pushes in on the jar; a last coin plinks on "works"
// -----------------------------------------------------------------------------
import React from 'react'
import { M, std, rbox, type V3 } from '../../look'
import { mat, label, Lights } from '../../mats'
import { fall, popIn } from '../../act'
import { sway, flicker } from '../../life'
import { C, W, box, cyl, sph, Jar, Tap, SPOUT, CoinStream, landed, Shell, Tag, easeOut, smooth, Foliage } from './kit'

// # layout for a vertical frame: window over the bed, nightstand right, apron hook left, suitcase front right
const NS: V3 = [1.05, 0, -1.15]            // # nightstand
const JAR: V3 = [NS[0] - 0.1, 0.62, -1.05]
const TAP: V3 = [JAR[0], 1.25, -1.42]
const MOUTH = TAP[1] + SPOUT[1]
const T_PAID = W('s1b', 'pays'), T_SLEPT = W('s1b', 'sleep'), T_HOL = W('s1b', 'holiday'), T_QUIT = W('s1b', 'quit'), T_WORKS = W('s2', 'works')
const FLOW: [number, number] = [T_PAID, T_WORKS + 0.1]
const EVERY = 0.22

function Bed({ t, f }: { t: number; f: number }) {
  const sheet = mat.fabric('#f4f1ea'), duvet = mat.fabric('#4f7fd0'), frame = mat.wood('#8a5a38')
  const breathe = 1 + Math.sin(t * 2.1) * 0.025
  return (
    <group position={[-0.35, 0, -0.42]}>
      <M g={rbox(1.7, 0.32, 2.15, 0.04)} m={frame} p={[0, 0.16, 0]} />
      <M g={rbox(1.62, 0.22, 2.05, 0.06)} m={sheet} p={[0, 0.42, 0]} />
      {/* # headboard with buttons */}
      <M g={rbox(1.8, 1.05, 0.12, 0.04)} m={mat.fabric('#e2c9a6')} p={[0, 0.75, -1.06]} />
      {[-0.5, 0, 0.5].map((x) => [0.62, 0.95].map((y) => <M key={x + '' + y} g={sph(0.018, 10)} m={std('i3btn', '#b99a74')} p={[x, y, -0.995]} />))}
      {/* # two pillows, one with a head-dent */}
      <M g={rbox(0.62, 0.16, 0.38, 0.07)} m={sheet} p={[-0.38, 0.6, -0.78]} r={[0.25, 0, 0.04]} />
      <M g={rbox(0.62, 0.16, 0.38, 0.07)} m={sheet} p={[0.36, 0.6, -0.8]} r={[0.25, 0, -0.03]} />
      {/* # duvet + the sleeping hero's lump (breathes); a tuft of hair on the pillow */}
      <M g={rbox(1.66, 0.12, 1.55, 0.05)} m={duvet} p={[0, 0.56, 0.22]} />
      <group position={[-0.2, 0.58, -0.05]} scale={[1, breathe, 1]}>
        <mesh geometry={sph(0.42, 28)} material={duvet} scale={[0.75, 0.42, 1.25]} castShadow receiveShadow />
        <mesh geometry={sph(0.3, 24)} material={duvet} position={[0.05, 0, 0.6]} scale={[0.85, 0.35, 0.9]} castShadow />
      </group>
      <mesh geometry={sph(0.12, 20)} position={[-0.32, 0.72, -0.52]} scale={[1.1, 0.8, 1]}><meshStandardMaterial color="#3a2618" roughness={0.8} /></mesh>
      <M g={rbox(1.66, 0.04, 0.45, 0.02)} m={mat.fabric('#f4f1ea')} p={[0, 0.63, -0.43]} r={[0.05, 0, 0]} />
      {/* # Zzz rising from the hero after "slept" */}
      {[0, 1, 2].map((k) => {
        const a = (t - T_SLEPT - k * 0.45)
        if (a < 0) return null
        const ph = (a % 1.8) / 1.8
        const z = label('i3z', 128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#ffffff'; g.font = '900 104px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('z', 64, 64) })
        return <mesh key={k} position={[-0.25 + ph * 0.25 + Math.sin(ph * 6 + k) * 0.05, 0.95 + ph * 0.7, -0.45]} scale={0.12 + ph * 0.1}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={z} transparent opacity={Math.sin(ph * Math.PI) * 0.9} toneMapped={false} depthWrite={false} /></mesh>
      })}
      {void f}
    </group>
  )
}

function Nightstand({ t }: { t: number }) {
  const wood = mat.wood('#9a6a44')
  const lamp = flicker(t, 2)
  const clock = label('i3clock', 256, 128, (g) => { g.fillStyle = '#101418'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ff5a4e'; g.font = '700 84px JetBrains Mono, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3:00', 128, 68) })
  const n = landed(t, FLOW[0], FLOW[1], MOUTH - JAR[1], EVERY)
  return (
    <group>
      <group position={NS}>
        <M g={rbox(0.62, 0.58, 0.48, 0.02)} m={wood} p={[0, 0.29, 0]} />
        <M g={rbox(0.5, 0.18, 0.02, 0.01)} m={mat.wood('#7a4f30')} p={[0, 0.38, 0.245]} />
        <M g={sph(0.022, 12)} m={mat.metal('#d9c28a', 0.2)} p={[0, 0.38, 0.26]} />
        {/* # lamp */}
        <M g={cyl(0.07, 0.09, 0.04)} m={mat.paint('#e9e2d4', 0.4)} p={[0.19, 0.6, -0.1]} />
        <M g={cyl(0.012, 0.012, 0.32)} m={mat.metal('#c9a86a', 0.2)} p={[0.19, 0.78, -0.1]} />
        <mesh position={[0.19, 0.98, -0.1]} geometry={cyl(0.1, 0.15, 0.18, 32)}><meshStandardMaterial color="#fff2d8" emissive="#ffcf86" emissiveIntensity={0.9 * lamp} roughness={0.7} transparent opacity={0.95} /></mesh>
        <pointLight position={[0.19, 0.92, 0.05]} color="#ffcf8a" intensity={3.2 * lamp} distance={3.6} decay={1.5} />
        {/* # alarm clock 3:00 */}
        <M g={rbox(0.16, 0.09, 0.07, 0.015)} m={mat.paint(C.dark, 0.4)} p={[0.17, 0.625, 0.13]} r={[0, -0.4, 0]} />
        <mesh position={[0.17 + 0.013, 0.627, 0.13 + 0.033]} rotation={[0, -0.4, 0]}><planeGeometry args={[0.13, 0.065]} /><meshBasicMaterial map={clock} toneMapped={false} /></mesh>
      </group>
      <Jar p={JAR} coins={14 + n} s={0.75} />
      {/* # the night tap: a small copper pipe from the wall feeds the jar (foreshadows the three taps) */}
      <M g={cyl(0.03, 0.03, 0.8)} m={std('i3copper', '#c8794a', { metal: 0.8, rough: 0.3, env: 1.3 })} p={[TAP[0], TAP[1] + 0.4, TAP[2]]} />
      <Tap p={TAP} n={2} open={smooth(t, T_PAID - 0.4, 0.3)} badge={0} />
      <CoinStream t={t} t0={FLOW[0]} t1={FLOW[1]} from={[TAP[0] + SPOUT[0], MOUTH, TAP[2] + SPOUT[2]]} floor={JAR[1] + 0.03} every={EVERY} spread={0.012} seed={3} />
      <Tag t={t} t0={T_PAID + 0.05} t1={T_WORKS + 0.6} p={[JAR[0] - 0.36, JAR[1] + 0.46, JAR[2] + 0.3]} text={`+$${n * 5}`} w={0.46} />
    </group>
  )
}

// # suitcase on the floor at the foot of the bed: lid pops open on "holiday"
function Suitcase({ t }: { t: number }) {
  const shell = std('i3case', '#f08a3a', { rough: 0.35 })
  const lid = easeOut(t, T_HOL, 0.35)
  const over = t > T_HOL ? Math.exp(-(t - T_HOL - 0.35) * 8) * Math.sin((t - T_HOL) * 26) * 0.06 * (t > T_HOL + 0.35 ? 1 : 0) : 0
  const pop = popIn(t, T_HOL + 0.12, 0.3)
  return (
    <group position={[0.95, 0, 0.75]} rotation={[0, -0.3, 0]}>
      <M g={rbox(0.7, 0.16, 0.48, 0.03)} m={shell} p={[0, 0.08, 0]} />
      <M g={rbox(0.66, 0.02, 0.44, 0.01)} m={mat.fabric('#e9e2d4')} p={[0, 0.155, 0]} />
      {/* # packed: rolled towel + sunglasses (pop up as the lid opens) */}
      <group scale={[pop.s, pop.sy, pop.s]}>
        <M g={cyl(0.06, 0.06, 0.4)} m={mat.fabric('#ffd34a')} p={[-0.1, 0.22, 0.02]} r={[0, 0, Math.PI / 2]} />
        <M g={cyl(0.055, 0.055, 0.38)} m={mat.fabric('#3fb6d8')} p={[-0.1, 0.22, -0.12]} r={[0, 0, Math.PI / 2]} />
        <group position={[0.18, 0.18, 0.08]}>
          {[-0.05, 0.05].map((x) => <mesh key={x} position={[x, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={cyl(0.04, 0.04, 0.012, 24)}><meshStandardMaterial color="#141418" roughness={0.1} metalness={0.3} /></mesh>)}
          <M g={box(0.03, 0.01, 0.01)} m={mat.paint('#141418')} p={[0, 0.02, 0]} />
        </group>
      </group>
      {/* # lid hinged at the back edge */}
      <group position={[0, 0.16, -0.24]} rotation={[-lid * 1.75 - over, 0, 0]}>
        <M g={rbox(0.7, 0.12, 0.48, 0.03)} m={shell} p={[0, 0.06, 0.24]} />
        {[-0.2, 0.2].map((x) => <M key={x} g={rbox(0.03, 0.125, 0.5, 0.01)} m={mat.paint('#c8682a', 0.4)} p={[x, 0.06, 0.24]} />)}
      </group>
      <M g={rbox(0.2, 0.03, 0.03, 0.01)} m={mat.paint(C.dark, 0.4)} p={[0, 0.17, 0.25]} />
      <BeachBall t={t} />
    </group>
  )
}

// # v3 gag: a beach ball springs out of the suitcase on "holiday" and bounces away (squash on each landing)
function BeachBall({ t }: { t: number }) {
  const tt = t - T_HOL - 0.12
  if (tt < 0) return null
  const k = 2.3, hop = Math.exp(-1.6 * tt) * Math.abs(Math.sin(Math.PI * tt * k))
  const x = 0.05 - 0.95 * (1 - Math.exp(-1.4 * tt)), y = 0.13 + 0.75 * hop // # bounces left, into frame
  const squash = hop < 0.06 ? 0.82 + hop * 3 : 1
  const tex = label('i3ball', 256, 128, (g) => { const cs = ['#ffffff', '#e8463a', '#ffffff', '#2f8fe8', '#ffffff', '#ffc93a']; cs.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 256 / 6, 0, 256 / 6 + 1, 128) }) })
  return (
    <mesh position={[x, y, 0.1 + 0.25 * (1 - Math.exp(-1.4 * tt))]} rotation={[0, 0, tt * 6]} scale={[0.13 / squash ** 0.5, 0.13 * squash, 0.13 / squash ** 0.5]} geometry={sph(1, 28)} castShadow>
      <meshStandardMaterial map={tex} roughness={0.35} />
    </mesh>
  )
}

// # café apron on a wall hook (name tag): slips off and drops on "quit"
function Apron({ t }: { t: number }) {
  const cloth = mat.fabric('#2a6f68')
  const hookY = 1.65
  const y = fall(t, T_QUIT, 0, -(hookY - 0.04), 7)
  const dropped = y === null ? -(hookY - 0.04) : y
  const tip = Math.min(1, Math.max(0, (t - T_QUIT) / 0.45))
  const tag = label('i3apron', 128, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 64); g.fillStyle = C.navy; g.font = '900 34px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CAFÉ', 64, 34) })
  const sw = t < T_QUIT ? sway(t, 4, 0.03) : 0
  return (
    <group position={[-1.12, 0, 0.45]}>
      {/* # coat stand: pole, base, hook */}
      <M g={cyl(0.025, 0.025, hookY + 0.15)} m={mat.wood('#6e4128')} p={[0, (hookY + 0.15) / 2, -0.12]} />
      <M g={cyl(0.22, 0.24, 0.04)} m={mat.wood('#6e4128')} p={[0, 0.02, -0.12]} />
      <M g={cyl(0.015, 0.015, 0.1)} m={mat.metal('#c9ccd2', 0.2)} p={[0, hookY, -0.07]} r={[Math.PI / 2, 0, 0]} />
      <group position={[0, hookY + dropped, -0.08 + tip * 0.25]} rotation={[-tip * Math.PI / 2 * 0.98, 0, sw + tip * 0.3]}>
        <M g={rbox(0.42, 0.62, 0.025, 0.01)} m={cloth} p={[0, -0.36, 0]} />
        <M g={rbox(0.26, 0.14, 0.03, 0.01)} m={cloth} p={[0, -0.02, 0]} />
        <M g={rbox(0.3, 0.12, 0.03, 0.008)} m={mat.fabric('#24605a')} p={[0, -0.48, 0.008]} />
        <mesh position={[0.08, -0.16, 0.016]}><planeGeometry args={[0.1, 0.05]} /><meshStandardMaterial map={tag} roughness={0.6} /></mesh>
      </group>
    </group>
  )
}

// # window with night city: lit towers + moon
function NightWindow({ t }: { t: number }) {
  const towers: [number, number, number, number][] = [[-2.4, -9, 1.8, 7], [-0.6, -11, 2.2, 10], [1.4, -8, 1.6, 6], [3.2, -12, 2.4, 12], [-4.2, -12, 2.2, 9]]
  const win = (i: number) => label('i3tw' + i, 128, 256, (g) => {
    g.fillStyle = '#26324a'; g.fillRect(0, 0, 128, 256)
    let k = i * 31 + 7; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647)
    for (let y = 8; y < 256; y += 16) for (let x = 8; x < 128; x += 18) { g.fillStyle = r() > 0.5 ? '#ffd98a' : '#1d2638'; g.fillRect(x, y, 10, 9) }
  })
  return (
    <group position={[-0.35, 0, -1.6]}>
      {towers.map(([x, z, w, h], i) => <mesh key={i} position={[x, h / 2 - 1, z]}><boxGeometry args={[w, h, w]} /><meshStandardMaterial map={win(i)} emissive="#ffffff" emissiveMap={win(i)} emissiveIntensity={0.6} roughness={0.9} /></mesh>)}
      <mesh position={[2.4, 4.2, -14]} geometry={sph(0.7, 32)}><meshBasicMaterial color="#fff6dc" toneMapped={false} /></mesh>
      <mesh position={[0, 3, -20]}><planeGeometry args={[60, 30]} /><meshBasicMaterial color="#20335a" /></mesh>
      {void t}
    </group>
  )
}

export function Bedroom({ t, f }: { t: number; f: number }) {
  const wall = mat.wallpaper('#94b8de', '#88acd4')  // # v3: striped paper, seams + grain
  return (
    <group>
      {/* # moonlight from the window (cool, soft) + warm lamp; bright enough to read every prop */}
      <Lights sun={{ from: [-3.5, 5, 3.5], to: [0, 0.5, -0.8], color: '#dfe8ff', i: 1.6, size: 5 }} sky="#c8d8ff" ground="#8a7a6a" hemi={0.75} env={0.32}
        fill={[{ p: [0.4, 2.2, 2.4], color: '#eef2ff', i: 1.6, d: 7 }]} bg="#20335a" />
      <NightWindow t={t} />
      <Shell w={6} d={3} h={4.4} floor={mat.planks('#9a6a44')} wall={wall} hole={{ x: -0.35, y: 1.25, w: 1.5, h: 1.25 }} />
      {/* # window frame in the back wall (left): the wall has a hole drawn by four wall pieces */}
      <group position={[-0.35, 0, -1.5]}>
        <M g={box(1.5, 0.08, 0.14)} m={mat.paint('#f4f1ea', 0.4)} p={[0, 1.25, 0]} />
        <M g={box(1.5, 0.08, 0.14)} m={mat.paint('#f4f1ea', 0.4)} p={[0, 2.5, 0]} />
        {[-0.75, 0, 0.75].map((x) => <M key={x} g={box(0.06, 1.25, 0.12)} m={mat.paint('#f4f1ea', 0.4)} p={[x, 1.875, 0]} />)}
        <mesh position={[0, 1.875, 0.01]} renderOrder={1}><planeGeometry args={[1.45, 1.2]} /><meshStandardMaterial color="#9ec3ff" transparent opacity={0.08} roughness={0.05} depthWrite={false} /></mesh>
        {/* # curtains */}
        {[-0.98, 0.98].map((x, i) => <M key={x} g={rbox(0.3, 1.9, 0.06, 0.02)} m={mat.fabric('#e86a5a')} p={[x, 1.75, 0.12]} r={[0, 0, sway(t, i + 1, 0.012)]} />)}
      </group>
      <Bed t={t} f={f} />
      <Nightstand t={t} />
      <Suitcase t={t} />
      <Apron t={t} />
      {/* # rug, picture frame, plant: depth layers */}
      <M g={rbox(2.4, 0.015, 1.4, 0.01)} m={mat.carpet('#e8c48a')} p={[0, 0.008, 1.25]} cast={false} />
      <group position={[1.1, 1.95, -1.44]}>
        <M g={rbox(0.62, 0.46, 0.03, 0.01)} m={mat.wood('#6e4128')} />
        <mesh position={[0, 0, 0.018]}><planeGeometry args={[0.54, 0.38]} /><meshStandardMaterial map={label('i3beach', 256, 180, (g) => { g.fillStyle = '#7fd0f0'; g.fillRect(0, 0, 256, 110); g.fillStyle = '#f0d9a0'; g.fillRect(0, 110, 256, 70); g.fillStyle = '#ffe36a'; g.beginPath(); g.arc(196, 44, 22, 0, 7); g.fill() })} roughness={0.7} /></mesh>
      </group>
      <group position={[-1.6, 0, 0.2]}>
        <M g={cyl(0.16, 0.12, 0.34)} m={mat.paint('#e9e2d4', 0.4)} p={[0, 0.17, 0]} />
        <Foliage p={[0, 0.62, 0]} r={0.27} n={7} col="#4f9a46" seed={21} t={t} />
      </group>
      {/* # wall shelf with books (left), wardrobe (right edge), slippers, ceiling lamp: depth + detail */}
      <group position={[-1.5, 2.25, -1.38]}>
        <M g={rbox(0.8, 0.04, 0.22, 0.01)} m={mat.wood('#7a4f30')} />
        {['#e8463a', '#2f8fe8', '#f2c14e', '#2fb36a', '#7a5ac8', '#e9e2d4'].map((c, i) => <M key={i} g={rbox(0.05, 0.2 + (i % 3) * 0.03, 0.15, 0.005)} m={std('i3book' + c, c, { rough: 0.6 })} p={[-0.3 + i * 0.06, 0.12 + (i % 3) * 0.015, 0]} r={[0, 0, i === 5 ? 0.3 : 0]} />)}
        <Foliage p={[0.25, 0.1, 0]} r={0.08} n={4} col="#5fae52" seed={22} t={t} />
      </group>
      <group position={[2.1, 0, -1.1]}>
        <M g={rbox(0.9, 2.2, 0.6, 0.02)} m={mat.wood('#c9935e')} p={[0, 1.1, 0]} />
        <M g={box(0.01, 2.0, 0.01)} m={mat.paint('#7a4f30')} p={[0, 1.1, 0.305]} />
        {[-0.08, 0.08].map((x) => <M key={x} g={cyl(0.012, 0.012, 0.16)} m={mat.metal('#d9c28a', 0.2)} p={[x, 1.15, 0.32]} />)}
      </group>
      {[-0.15, 0.05].map((x, i) => <M key={x} g={rbox(0.11, 0.05, 0.26, 0.03)} m={mat.fabric('#f2c14e')} p={[x - 0.3, 0.025, 0.95]} r={[0, 0.2 - i * 0.4, 0]} />)}
      <group position={[-0.3, 3, 0.3]}>
        <M g={cyl(0.005, 0.005, 0.3)} m={mat.paint(C.ink)} p={[0, -0.15, 0]} cast={false} />
        <mesh position={[0, -0.35, 0]} geometry={sph(0.16, 24)} scale={[1, 0.55, 1]}><meshStandardMaterial color="#f6efe2" roughness={0.6} /></mesh>
      </group>
    </group>
  )
}
export const BEDROOM_JAR = JAR
