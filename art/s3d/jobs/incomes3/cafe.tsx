// art/s3d/jobs/incomes3/cafe.tsx
// -----------------------------------------------------------------------------
// s3  "You make coffee for fifteen dollars an hour."      hero works, tap 1 pours, $15/HOUR tag
// s4  "Eight hours, one hundred twenty dollars."          wall clock spins 8 h, +$120 TODAY
// s4b "Five days a week, about $2,400 a month."           calendar flips 5 pages, coin stack grows, $2,400/MONTH
// s5  "That's active income. Your time, traded for money." badge 1 + ACTIVE INCOME, coffee ↔ coin hand-off
// s6  "But the second you walk out the door, it stops."   hero walks out the door, tap slams shut, STOPPED
// Bright daytime café, neutral light (owner: like ref lighting).
// -----------------------------------------------------------------------------
import React from 'react'
import { M, std, emit, rbox, type V3 } from '../../look'
import { mat, label, Lights } from '../../mats'
import { arc, popIn, slam } from '../../act'
import { handOff, walkPath } from '../../acting'
import { steam, sway, flicker } from '../../life'
import { HeroCard } from '../../hero2d'
import { cyclePose, getPose, mixPose } from '../../../rig/pose'
import { C, W, box, cyl, sph, Jar, Tap, SPOUT, CoinStream, CoinStack, landed, Shell, Tag, coinGeo, coinMat, easeOut, smooth, Foliage, torus } from './kit'

// # word clock
const T_MAKE = W('s3', 'make'), T_15 = W('s3', 'fifteen'), T_8 = W('s4', 'eight'), T_120 = W('s4', 'twenty')
const T_5 = W('s4b', 'five'), T_2400 = W('s4b', 'two'), T_ACTIVE = W('s5', 'active'), T_TIME = W('s5', 'time'), T_TRADED = W('s5', 'traded')
const T_WALK = W('s6', 'walk'), T_DOOR = W('s6', 'door'), T_STOPS = W('s6', 'stops')

// # layout
export const CAFE_JAR: V3 = [0.62, 1.0, 0.12]
const TAP: V3 = [CAFE_JAR[0], 1.82, CAFE_JAR[2] - SPOUT[2]]
const MOUTH = TAP[1] + SPOUT[1]
const FLOW: [number, number] = [T_MAKE - 0.1, T_STOPS]
const EVERY = 0.2
const HERO: V3 = [-0.3, 0, -0.55]
const GUEST: V3 = [-0.95, 0, 0.62]
const GUEST_IN: V3 = [-2.9, 0, 0.75]
const DOOR_X = 1.75

// -----------------------------------------------------------------------------
function Room({ t }: { t: number }) {
  const wall = mat.plaster('#efc864')
  const doorK = easeOut(t, T_DOOR - 0.15, 0.4) * (1 - smooth(t, T_STOPS + 0.3, 0.5))
  return (
    <group>
      <Shell w={6} d={3.2} h={4.4} floor={mat.tile('#efe6d6', '#c9b89f', 6)} wall={wall} hole={{ x: DOOR_X, y: 0, w: 0.95, h: 2.15 }} />
      {/* # street outside the glass door: sunny pavement, trees, a bright building across */}
      <group position={[DOOR_X, 0, -1.6]}>
        <M g={box(8, 0.1, 4)} m={mat.concrete('#cfc8bc')} p={[0, -0.05, -2.2]} cast={false} />
        <M g={box(9, 4, 0.2)} m={mat.brick('#c46a4a')} p={[0, 2, -4.3]} cast={false} />
        {[-1.5, 0.6, 2.4].map((x, i) => <group key={x} position={[x, 0, -2.8]}><M g={cyl(0.05, 0.07, 1.1)} m={mat.wood('#6a4a30')} p={[0, 0.55, 0]} /><group rotation={[0, 0, sway(t, i, 0.03)]}><Foliage p={[0, 1.45, 0]} r={0.58} n={7} col="#5fae52" seed={70 + i} t={t} /></group></group>)}
        {/* # door frame + swinging glass door */}
        {[-0.5, 0.5].map((x) => <M key={x} g={box(0.07, 2.2, 0.16)} m={mat.paint(C.ink, 0.4)} p={[x, 1.1, 0]} />)}
        <M g={box(1.07, 0.08, 0.16)} m={mat.paint(C.ink, 0.4)} p={[0, 2.18, 0]} />
        <group position={[-0.46, 0, 0.02]} rotation={[0, -doorK * 1.4, 0]}>
          <M g={box(0.9, 2.1, 0.04)} m={std('i3doorglass', '#cfe8ff', { transparent: true, opacity: 0.25, rough: 0.05 })} p={[0.45, 1.05, 0]} cast={false} />
          {[[0.45, 0.04, 0.92, 0.08], [0.45, 2.07, 0.92, 0.08], [0.02, 1.05, 0.05, 2.1], [0.88, 1.05, 0.05, 2.1]].map(([x, y, w, h], i) => <M key={i} g={box(w, h, 0.05)} m={mat.paint(C.ink, 0.4)} p={[x, y, 0]} />)}
          <M g={cyl(0.015, 0.015, 0.3)} m={mat.metal('#e6e9ee', 0.15)} p={[0.8, 1.05, 0.05]} />
          <mesh position={[0.45, 1.5, 0.03]}><planeGeometry args={[0.5, 0.18]} /><meshBasicMaterial map={label('i3open', 256, 96, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 96); g.fillStyle = C.red; g.font = '900 64px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OPEN', 128, 52) })} toneMapped={false} /></mesh>
        </group>
      </group>
      {/* # green wainscot + shelf of cups along the back wall */}
      <M g={box(6, 1.0, 0.04)} m={mat.wood('#2a6f68')} p={[-0.5, 0.5, -1.56]} />
      <M g={box(4.3, 0.95, 0.02)} m={mat.subway('#f4f1ea', '#cfc6b8')} p={[-0.45, 1.47, -1.535]} cast={false} />
      <M g={box(6, 0.05, 0.06)} m={mat.wood('#1f5853')} p={[-0.5, 1.0, -1.53]} />
      <M g={rbox(2.2, 0.04, 0.24, 0.01)} m={mat.wood('#7a4f30')} p={[-0.9, 2.05, -1.48]} />
      {/* # coffee-bean bags + a trailing plant on the shelf */}
      {[0, 1, 2].map((i) => <M key={'bag' + i} g={rbox(0.12, 0.2, 0.08, 0.02)} m={mat.card()} p={[0.0 + i * 0.15, 2.17, -1.48]} />)}
      <group position={[0.75, 2.12, -1.46]}><M g={cyl(0.07, 0.055, 0.12, 16)} m={mat.paint('#e9e2d4', 0.4)} /><Foliage p={[0, 0.1, 0.02]} r={0.11} n={5} col="#4f9a46" seed={77} t={t} /></group>
      {Array.from({ length: 9 }, (_, i) => <M key={i} g={cyl(0.05, 0.04, 0.1)} m={i % 3 === 1 ? std('i3cupt', '#e8463a', { rough: 0.3 }) : std('i3cupw', '#ffffff', { rough: 0.3 })} p={[-1.85 + i * 0.23, 2.12, -1.48]} />)}
      {/* # ceiling pendants */}
      {[-1.1, 0.2].map((x, i) => <group key={x} position={[x, 3.2, -0.3]}>
        <M g={cyl(0.005, 0.005, 1)} m={mat.paint(C.ink)} p={[0, 0.5, 0]} cast={false} />
        <mesh geometry={cyl(0.04, 0.2, 0.18, 32)} position={[0, -0.09, 0]}><meshStandardMaterial color="#22314a" roughness={0.5} /></mesh>
        <mesh position={[0, -0.18, 0]} geometry={sph(0.05, 16)}><primitive object={emit('i3cbulb', '#fff3d6', 3 * flicker(t, i))} attach="material" /></mesh>
        <pointLight position={[0, -0.3, 0]} color="#ffeccc" intensity={1.6} distance={3.5} decay={1.6} />
      </group>)}
    </group>
  )
}

// # wall clock: hands spin 8 hours on "Eight" (8:00 → 4:00)
function Clock({ t }: { t: number }) {
  const spin = easeOut(t, T_8, 1.1) * 8
  const hour = ((8 + spin) % 12) / 12 * Math.PI * 2
  const min = spin * Math.PI * 2
  const face = label('i3clockface', 256, 256, (g) => {
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill()
    g.fillStyle = C.ink; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.arc(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100, i % 3 ? 5 : 9, 0, 7); g.fill() }
  })
  const pulse = 1 + Math.max(0, 1 - Math.abs(t - T_TIME - 0.15) / 0.3) * 0.12
  return (
    <group position={[-1.75, 2.62, -1.5]} scale={pulse}>
      <M g={cyl(0.3, 0.3, 0.06, 48)} m={mat.paint(C.ink, 0.4)} r={[Math.PI / 2, 0, 0]} />
      <mesh position={[0, 0, 0.032]}><circleGeometry args={[0.27, 48]} /><meshStandardMaterial map={face} roughness={0.6} /></mesh>
      <group position={[0, 0, 0.04]} rotation={[0, 0, -hour]}><M g={box(0.03, 0.15, 0.01)} m={mat.paint(C.ink)} p={[0, 0.07, 0]} /></group>
      <group position={[0, 0, 0.045]} rotation={[0, 0, -min]}><M g={box(0.02, 0.22, 0.01)} m={mat.paint(C.red)} p={[0, 0.1, 0]} /></group>
    </group>
  )
}

// # wall calendar: 5 pages tear off on "Five days a week" (MON..FRI)
function Calendar({ t }: { t: number }) {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI']
  const page = (d: string) => label('i3cal' + d, 200, 220, (g) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 200, 220); g.fillStyle = C.red; g.fillRect(0, 0, 200, 60)
    g.fillStyle = '#fff'; g.font = '900 40px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d, 100, 32)
    g.fillStyle = C.ink; g.font = '900 110px Montserrat, Arial Black'; g.fillText(String(days.indexOf(d) + 12), 100, 142)
  })
  return (
    <group position={[-0.55, 2.62, -1.5]}>
      <M g={rbox(0.36, 0.42, 0.03, 0.01)} m={mat.paint('#7a4f30', 0.5)} />
      {days.map((d, i) => {
        const t0 = T_5 + i * 0.22
        const k = easeOut(t, t0, 0.35)
        if (k >= 1 && i < days.length - 1) return null
        const off = i < days.length - 1 ? k : 0
        return (
          <group key={d} position={[0, 0.17, 0.02 + (days.length - i) * 0.002]} rotation={[-off * 1.9, 0, off * 0.3]}>
            <mesh position={[0, -0.17, 0]}><planeGeometry args={[0.3, 0.33]} /><meshStandardMaterial map={page(d)} roughness={0.8} side={2} transparent opacity={1 - off * 0.6} /></mesh>
          </group>
        )
      })}
    </group>
  )
}

function Espresso({ t }: { t: number }) {
  const steel = mat.metal('#d7dbe2', 0.22)
  return (
    <group position={[-0.95, 1.0, -1.25]}>
      <M g={rbox(0.62, 0.42, 0.42, 0.03)} m={steel} p={[0, 0.21, 0]} />
      <M g={rbox(0.64, 0.06, 0.44, 0.02)} m={std('i3esptop', C.red, { rough: 0.35 })} p={[0, 0.45, 0]} />
      {[-0.15, 0.15].map((x) => <group key={x}><M g={cyl(0.045, 0.045, 0.06)} m={mat.paint(C.dark, 0.4)} p={[x, 0.27, 0.24]} r={[Math.PI / 2, 0, 0]} /><M g={box(0.03, 0.03, 0.16)} m={mat.paint(C.dark, 0.4)} p={[x, 0.27, 0.32]} /></group>)}
      <M g={box(0.5, 0.02, 0.18)} m={mat.metal('#9aa0a8', 0.4)} p={[0, 0.03, 0.27]} />
      {[0, 1, 2].map((k) => <M key={k} g={cyl(0.05, 0.04, 0.09)} m={mat.paint('#ffffff', 0.3)} p={[-0.18 + k * 0.18, 0.565, 0]} />)}
      {/* # steam from the group head while the hero works */}
      {t < T_WALK && steam(t, 2, 6).map((q, i) => <mesh key={i} position={[0.15 + q.p[0], 0.2 + q.p[1], 0.3 + q.p[2]]} geometry={sph(q.s, 10)}><meshBasicMaterial color="#ffffff" transparent opacity={q.o * 0.7} depthWrite={false} /></mesh>)}
    </group>
  )
}

function Counters({ t }: { t: number }) {
  const slat = mat.wood('#8a5232')
  return (
    <group>
      {/* # back counter + grinder + bottles */}
      <M g={rbox(4.2, 0.95, 0.6, 0.02)} m={mat.wood('#6e4128')} p={[-0.4, 0.475, -1.25]} />
      <M g={rbox(4.24, 0.05, 0.64, 0.01)} m={mat.marble('#f1ede6', '#9a948c')} p={[-0.4, 0.975, -1.25]} />
      <Espresso t={t} />
      <group position={[-0.35, 1.0, -1.25]}><M g={rbox(0.18, 0.32, 0.22, 0.02)} m={mat.paint(C.dark, 0.4)} p={[0, 0.16, 0]} /><mesh position={[0, 0.42, 0]} geometry={geo2()}><meshStandardMaterial color="#d8c7a0" transparent opacity={0.7} roughness={0.1} /></mesh></group>
      {['#c8362c', '#e8a23a', '#6b3a1e', '#3f7f4a', '#e7d2a8'].map((c, i) => <M key={c} g={cyl(0.035, 0.035, 0.22)} m={std('i3bt' + c, c, { rough: 0.15 })} p={[0.2 + i * 0.1, 1.11, -1.35]} />)}
      {/* # front counter: body + bevelled slats + top */}
      <M g={rbox(2.6, 0.95, 0.62, 0.02)} m={mat.wood('#5e3620')} p={[-0.25, 0.475, 0.1]} />
      {Array.from({ length: 18 }, (_, i) => <M key={i} g={rbox(0.13, 0.86, 0.03, 0.01)} m={slat} p={[-1.47 + i * 0.144, 0.47, 0.42]} />)}
      <M g={rbox(2.7, 0.06, 0.74, 0.02)} m={mat.marble('#f1ede6', '#9a948c')} p={[-0.25, 0.98, 0.12]} />
      {/* # counter clutter: croissant basket, sugar jar, napkins, a stack of to-go cups */}
      <group position={[-0.5, 1.01, 0.3]}>
        <M g={cyl(0.13, 0.1, 0.07, 20)} m={mat.wood('#a8743e')} p={[0, 0.035, 0]} />
        {[0, 1, 2].map((i) => <mesh key={i} geometry={torus(0.035, 0.02, Math.PI * 1.3)} position={[-0.05 + i * 0.05, 0.08, (i % 2) * 0.03 - 0.015]} rotation={[Math.PI / 2, 0, i]} scale={[1, 1, 0.8]} castShadow><primitive object={std('i3crois', '#d9933c', { rough: 0.55 })} attach="material" /></mesh>)}
      </group>
      <M g={cyl(0.045, 0.045, 0.12, 16)} m={mat.glass('#f4efe6', 0.45)} p={[0.3, 1.07, 0.32]} />
      <M g={rbox(0.12, 0.1, 0.06, 0.01)} m={mat.metal('#d7dbe2', 0.25)} p={[0.42, 1.06, 0.3]} />
      {Array.from({ length: 5 }, (_, i) => <M key={'cup' + i} g={cyl(0.05, 0.04, 0.11, 16)} m={mat.paint('#ffffff', 0.45)} p={[-1.35, 1.065 + i * 0.03, 0.28]} />)}
      {/* # register + cake dome + menu stand */}
      <group position={[-0.95, 1.01, 0.2]} rotation={[0, 0.35, 0]}>
        <M g={rbox(0.3, 0.08, 0.26, 0.015)} m={mat.paint(C.dark, 0.4)} p={[0, 0.04, 0]} />
        <M g={rbox(0.26, 0.18, 0.02, 0.01)} m={mat.paint(C.dark, 0.4)} p={[0, 0.2, -0.06]} r={[-0.25, 0, 0]} />
        <mesh position={[0, 0.2, -0.048]} rotation={[-0.25, 0, 0]}><planeGeometry args={[0.22, 0.14]} /><primitive object={emit('i3regscr', '#7fe0b0', 0.9)} attach="material" /></mesh>
      </group>
      <group position={[0.05, 1.01, 0.25]}>
        <M g={cyl(0.16, 0.16, 0.03)} m={mat.paint('#ffffff', 0.4)} p={[0, 0.015, 0]} />
        <M g={cyl(0.12, 0.12, 0.09)} m={std('i3cake', '#f2c6d0', { rough: 0.6 })} p={[0, 0.075, 0]} />
        <mesh position={[0, 0.09, 0]} geometry={sph(0.15, 24)} scale={[1, 0.9, 1]} renderOrder={2}><meshStandardMaterial color="#e6f4ff" transparent opacity={0.18} roughness={0.05} depthWrite={false} /></mesh>
      </group>
    </group>
  )
}
let G2: ReturnType<typeof cyl> | null = null
const geo2 = () => (G2 ??= cyl(0.0, 0.09, 0.2, 24))

// # menu board over the back counter
function Menu() {
  const tx = label('i3menu', 640, 420, (g) => {
    g.fillStyle = '#2f3b36'; g.fillRect(0, 0, 640, 420)
    g.fillStyle = '#f6f1e6'; g.font = '900 70px Montserrat, Arial Black'; g.textAlign = 'center'; g.fillText('COFFEE', 320, 90)
    g.font = '700 40px Montserrat, Arial'; g.textAlign = 'left'
    ;[['Latte', '4'], ['Espresso', '3'], ['Mocha', '5']].forEach(([a, b], i) => { g.fillText(a, 70, 190 + i * 80); g.textAlign = 'right'; g.fillText('$' + b, 570, 190 + i * 80); g.textAlign = 'left' })
    g.strokeStyle = C.gold; g.lineWidth = 6; g.strokeRect(20, 20, 600, 380)
  })
  return <group position={[0.75, 2.62, -1.52]}><M g={rbox(0.9, 0.6, 0.04, 0.01)} m={mat.wood('#8a5530')} /><mesh position={[0, 0, 0.022]}><planeGeometry args={[0.84, 0.55]} /><meshStandardMaterial map={tx} roughness={0.9} /></mesh></group>
}

// # tap 1 on a red post behind the jar; pours while the hero works; slams shut on "stops"
function Machine({ t }: { t: number }) {
  const red = std('i3post', C.red, { rough: 0.25, env: 1.1 })
  const shut = slam(t, T_STOPS, 0.0, 0.16)
  const open = t < T_STOPS ? smooth(t, FLOW[0] - 0.3, 0.3) : 1 - smooth(t, T_STOPS, 0.16)
  const badge = popIn(t, T_ACTIVE, 0.3)
  const n = landed(t, FLOW[0], FLOW[1], MOUTH - CAFE_JAR[1], EVERY)
  const stack = Math.round(24 * smooth(t, T_5, T_2400 + 0.4 - T_5))
  void shut
  return (
    <group>
      <M g={cyl(0.06, 0.06, TAP[1] - 0.98)} m={red} p={[TAP[0], (TAP[1] + 0.98) / 2, TAP[2] - 0.08]} />
      <M g={cyl(0.1, 0.1, 0.03)} m={red} p={[TAP[0], 1.0, TAP[2] - 0.08]} />
      <Tap p={TAP} n={1} open={open} badge={badge.s} />
      <CoinStream t={t} t0={FLOW[0]} t1={FLOW[1]} from={[TAP[0] + SPOUT[0], MOUTH, TAP[2] + SPOUT[2]]} floor={CAFE_JAR[1] + 0.05} every={EVERY} spread={0.012} seed={5} />
      <Jar p={CAFE_JAR} coins={10 + n} />
      <CoinStack n={stack} p={[CAFE_JAR[0] + 0.32, 1.01, CAFE_JAR[2] + 0.12]} />
      <CoinStack n={Math.max(0, stack - 8)} p={[CAFE_JAR[0] + 0.44, 1.01, CAFE_JAR[2] - 0.02]} />
      {/* # world tags, one beat at a time (≤ 3 text items with the captions) */}
      <Tag t={t} t0={T_15} t1={T_8 - 0.1} p={[HERO[0] + 0.35, 2.15, HERO[2] + 0.3]} text="$15 / HOUR" col="#5ee08a" w={0.9} />
      <Tag t={t} t0={T_120} t1={T_5 - 0.1} p={[HERO[0] + 0.35, 2.15, HERO[2] + 0.3]} text="+$120 TODAY" col="#5ee08a" w={0.95} />
      <Tag t={t} t0={T_2400} t1={T_ACTIVE - 0.2} p={[CAFE_JAR[0] - 0.3, 1.62, CAFE_JAR[2] + 0.45]} text="$2,400 / MONTH" col={C.gold} w={0.95} />
      <Tag t={t} t0={T_ACTIVE} t1={T_STOPS - 0.05} p={[TAP[0] - 0.55, TAP[1] + 0.05, TAP[2] + 0.45]} text="ACTIVE INCOME" col="#ff6a5e" w={0.8} />
      <Tag t={t} t0={T_STOPS} p={[TAP[0] - 0.45, TAP[1] + 0.05, TAP[2] + 0.45]} text="STOPPED" col="#ff5a4e" w={0.6} />
    </group>
  )
}

// # hero (works → hands the coffee over → walks out the door) + customer
function Cast({ t, f }: { t: number; f: number }) {
  // # v3 gag: while the clock spins 8 hours the hero works in fast-forward (pose cycle ×5)
  const ffwd = t > T_8 && t < T_8 + 1.1
  const work = mixPose(cyclePose(ffwd ? f * 5 : f, 'hold', 'holdChest', 22), getPose('idle'), 0)
  const ho = handOff(t, T_TRADED, [HERO[0], 0, HERO[2]], [GUEST[0], 0, GUEST[2]], 0.7, 1.05)
  const trading = t >= T_TRADED - 0.3 && t < T_TRADED + 1.1
  const walk = walkPath(t, [
    { at: T_WALK - 0.25, p: HERO },
    { at: T_WALK + 0.75, p: [1.25, 0, HERO[2]] },
    { at: T_DOOR + 0.55, p: [DOOR_X, 0, -1.35] },
    { at: T_DOOR + 1.6, p: [DOOR_X + 0.2, 0, -3.0] },
  ], 13)
  const walking = t >= T_WALK - 0.25
  const pose = walking ? walk.pose : trading ? ho.giverPose : work
  const cup = trading ? ho.item : null
  const coin = arc(t, T_TRADED + 0.55, 0.6, [GUEST[0] + 0.2, 1.15, GUEST[2] - 0.2], [CAFE_JAR[0], CAFE_JAR[1] + 0.35, CAFE_JAR[2]], 0.45)
  const gone = walk.p[2] < -1.75
  // # the customer walks in on "active", takes the coffee, walks back out
  const guest = walkPath(t, [{ at: T_ACTIVE - 0.4, p: GUEST_IN }, { at: T_TRADED - 0.35, p: GUEST }, { at: T_TRADED + 1.15, p: GUEST }, { at: T_TRADED + 2.6, p: GUEST_IN }], 13)
  return (
    <group>
      {!gone && <HeroCard id="hero" pose={{ ...pose, expression: walking ? 'neutral' : 'smiling' }} frame={f} p={walking ? walk.p : HERO} h={1.78} flip={walking ? walk.flip : true} glow={0.45} />}
      {guest.p[0] > -2.8 && <HeroCard id="guest" who="guest" pose={trading ? ho.takerPose : guest.pose} frame={f} p={guest.p} h={1.72} flip={trading ? false : guest.flip} life={3} glow={0.45} />}
      {cup && <group position={cup}><M g={cyl(0.05, 0.04, 0.11)} m={std('i3togo', '#ffffff', { rough: 0.4 })} /><M g={cyl(0.052, 0.052, 0.02)} m={mat.paint('#7a4f30', 0.5)} p={[0, 0.06, 0]} /></group>}
      {coin && <mesh geometry={coinGeo()} material={coinMat()} position={coin} rotation={[t * 12, 0, t * 7]} castShadow />}
    </group>
  )
}

export function Cafe({ t, f }: { t: number; f: number }) {
  return (
    <group>
      <Lights sun={{ from: [4, 6, 3], to: [0, 0.8, -0.6], color: '#fffaf3', i: 2.3, size: 6 }} sky="#f4f8ff" ground="#d9c3a8" hemi={0.9} env={0.38}
        fill={[{ p: [0, 2.4, 3], color: '#fff6ea', i: 2.0, d: 8 }]} bg="#9fd0f4" />
      <Room t={t} />
      <Clock t={t} />
      <Calendar t={t} />
      <Menu />
      <Counters t={t} />
      <Machine t={t} />
      <Cast t={t} f={f} />
      {/* # plant by the door, small table front left */}
      <group position={[1.25, 0, -1.25]}><M g={cyl(0.18, 0.14, 0.4)} m={mat.paint('#e9e2d4', 0.4)} p={[0, 0.2, 0]} /><Foliage p={[0, 0.72, 0]} r={0.3} n={7} col="#4f9a46" seed={88} t={t} /></group>
      <group position={[-1.75, 0, 1.25]}><M g={cyl(0.32, 0.32, 0.04)} m={mat.wood('#b9774a')} p={[0, 0.74, 0]} /><M g={cyl(0.03, 0.03, 0.72)} m={mat.paint(C.ink)} p={[0, 0.37, 0]} /><M g={cyl(0.2, 0.22, 0.03)} m={mat.paint(C.ink)} p={[0, 0.015, 0]} /></group>
    </group>
  )
}
