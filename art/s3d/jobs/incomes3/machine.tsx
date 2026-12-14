// art/s3d/jobs/incomes3/machine.tsx
// -----------------------------------------------------------------------------
// s15 "One job, three paychecks."                 three taps pop onto the kitchen wall, one by one
// s16 "The job feeds the fund, the driveway pays while you sleep, and the fund keeps growing."
//        coins arc from tap 1 into tap 3's pipe; window time-lapses to night (tap 2 pours),
//        back to day as tap 3's stream thickens
// s17 "It's slow, and in a bad year the fund can drop."   tap 3's gauge dips red, its stream stutters
// s18 "The first extra paycheck is the hardest one."      hero hauls a giant 1ST coin up to the jar
// s19 "Follow for more valuable insights."                pull back wide: all three taps pouring
// All three streams fall into a copper trough that feeds one big YOU jar.
// -----------------------------------------------------------------------------
import React from 'react'
import * as THREE from 'three'
import { M, std, rbox, type V3 } from '../../look'
import { mat, label, Lights } from '../../mats'
import { arc, popIn } from '../../act'
import { react } from '../../acting'
import { HeroCard } from '../../hero2d'
import { cyclePose, getPose } from '../../../rig/pose'
import { Burst } from '../../particles'
import { steam } from '../../life'
import { C, TAPCOL, W, S, END, box, cyl, sph, Jar, Tap, SPOUT, CoinStream, landed, Shell, Tag, coinGeo, coinMat, easeOut, smooth, Foliage, lumpGeo } from './kit'

const T_ONE = W('s15', 'one'), T_THREE = W('s15', 'three')
const T_FEEDS = W('s16', 'feeds'), T_DRIVE = W('s16', 'driveway'), T_SLEEP = W('s16', 'sleep'), T_GROWING = W('s16', 'growing')
const T_SLOW = W('s17', 'slow'), T_DROP = W('s17', 'drop')
const T_FIRST = W('s18', 'first'), T_HARD = W('s18', 'hardest'), T_FOLLOW = S('s19')

const COUNTER_Y = 0.92
const WALL_Z = -1.15
const TAPS: V3[] = [[-0.62, 1.95, WALL_Z], [0, 1.95, WALL_Z], [0.62, 1.95, WALL_Z]]
const TROUGH_Y = 1.42
export const BIG_JAR: V3 = [0, COUNTER_Y, WALL_Z + SPOUT[2] + 0.02]
const HERO_HOME: V3 = [1.7, 0, 0.1]

// # when each tap pours (start, end, seconds between coins)
const POURS: [number, number, number][][] = [
  [[T_ONE + 0.3, T_FEEDS + 0.9, 0.16], [T_FIRST + 0.8, END + 1, 0.14]],                                    // # job
  [[T_THREE + 0.3, T_THREE + 0.9, 0.16], [T_DRIVE - 0.1, T_GROWING, 0.12], [T_FIRST + 0.9, END + 1, 0.15]], // # driveway
  [[T_THREE + 0.45, T_THREE + 1.0, 0.16], [T_GROWING - 0.2, T_SLOW + 0.4, 0.07], [T_SLOW + 0.4, T_DROP - 0.2, 0.3], [T_DROP + 1.4, END + 1, 0.1]], // # fund: thick, slow, stutters on the drop
]
const tapOn = (t: number, i: number) => POURS[i].some(([a, b]) => t > a - 0.25 && t < b)

// # gauge above tap 3: a little line chart that climbs, then dips red on "drop" and recovers
function Gauge({ t }: { t: number }) {
  const k = popIn(t, T_THREE + 0.3, 0.3)
  const phase = t < T_DROP - 0.1 ? 0 : t < T_DROP + 1.2 ? 1 : 2
  const tx = label('i3gauge' + phase, 256, 160, (g) => {
    g.fillStyle = '#0f2140'; g.fillRect(0, 0, 256, 160)
    const pts = phase === 0 ? [130, 120, 112, 96, 88, 70, 58] : phase === 1 ? [130, 120, 112, 96, 88, 70, 122] : [130, 120, 112, 96, 88, 108, 52]
    g.strokeStyle = phase === 1 ? '#ff5a4a' : '#5ee08a'; g.lineWidth = 9; g.lineJoin = 'round'; g.beginPath()
    pts.forEach((y, i) => (i ? g.lineTo(16 + i * 37, y) : g.moveTo(16, y))); g.stroke()
    g.fillStyle = phase === 1 ? '#ff5a4a' : '#5ee08a'; g.font = '900 30px Montserrat, Arial Black'; g.fillText(phase === 1 ? 'BAD YEAR' : 'FUND', 14, 34)
  })
  const shake = phase === 1 ? Math.sin(t * 60) * 0.01 * (1 - smooth(t, T_DROP + 0.2, 0.6)) : 0
  return (
    <group position={[TAPS[2][0] + shake, 2.55, WALL_Z + 0.05]} scale={[k.s, k.sy, 1]}>
      <M g={rbox(0.5, 0.33, 0.04, 0.02)} m={mat.paint(C.navy, 0.4)} />
      <mesh position={[0, 0, 0.022]}><planeGeometry args={[0.46, 0.29]} /><meshStandardMaterial map={tx} emissive="#ffffff" emissiveMap={tx} emissiveIntensity={0.6} roughness={0.5} /></mesh>
    </group>
  )
}

function Taps({ t }: { t: number }) {
  return (
    <group>
      {/* # supply pipes from the ceiling, one per tap colour */}
      {TAPS.map((p, i) => {
        const k = popIn(t, T_ONE + (i ? T_THREE - T_ONE - 0.2 + i * 0.15 : 0), 0.35)
        const pipe = std('i3mp' + i, TAPCOL[i], { rough: 0.25, env: 1.1 })
        return (
          <group key={i} scale={[k.s, k.sy, k.s]} position={[0, (1 - k.sy) * 0.2, 0]}>
            <M g={cyl(0.05, 0.05, 2.6)} m={pipe} p={[p[0], p[1] + 1.3, p[2] - 0.06]} />
            <Tap p={p} n={(i + 1) as 1 | 2 | 3} open={tapOn(t, i) ? 1 : 0} badge={1} />
          </group>
        )
      })}
      {POURS.map((runs, i) => runs.map(([a, b, e], j) => (
        <CoinStream key={i + '-' + j} t={t} t0={a} t1={b} every={e} spread={0.012} seed={20 + i * 5 + j}
          from={[TAPS[i][0] + SPOUT[0], TAPS[i][1] + SPOUT[1], TAPS[i][2] + SPOUT[2]]} floor={TROUGH_Y + 0.06} />
      )))}
    </group>
  )
}

// # copper trough: catches all three streams and drops them into the jar
function Trough({ t, total }: { t: number; total: number }) {
  const cu = mat.metal('#c7794a', 0.3)
  const k = popIn(t, T_ONE - 0.1, 0.3)
  const z = TAPS[0][2] + SPOUT[2]
  const any = [0, 1, 2].some((i) => tapOn(t, i))
  return (
    <group scale={[k.s, k.sy, k.s]}>
      <M g={rbox(1.6, 0.04, 0.22, 0.01)} m={cu} p={[0, TROUGH_Y, z]} />
      <M g={rbox(1.6, 0.12, 0.03, 0.01)} m={cu} p={[0, TROUGH_Y + 0.05, z + 0.11]} />
      <M g={rbox(1.6, 0.12, 0.03, 0.01)} m={cu} p={[0, TROUGH_Y + 0.05, z - 0.11]} />
      <M g={cyl(0.1, 0.04, 0.14, 24)} m={cu} p={[0, TROUGH_Y - 0.08, z]} />
      {/* # wall brackets */}
      {[-0.7, 0.7].map((x) => <M key={x} g={box(0.04, 0.04, 0.3)} m={mat.metal('#555a63', 0.4)} p={[x, TROUGH_Y - 0.04, z - 0.2]} />)}
      {/* # central drop into the jar while anything pours */}
      {any && <CoinStream t={t} t0={T_ONE + 0.5} t1={END + 1} every={0.09} spread={0.01} seed={77} from={[0, TROUGH_Y - 0.16, z]} floor={BIG_JAR[1] + 0.05 + Math.min(0.3, total * 0.004)} />}
    </group>
  )
}

// # time-lapse window: day → night (moon, tap 2 pays) → day again by "growing"
function Window({ t }: { t: number }) {
  const night = smooth(t, T_DRIVE - 0.3, 0.5) * (1 - smooth(t, T_GROWING - 0.4, 0.5))
  const sky = new THREE.Color('#8fd0ff').lerp(new THREE.Color('#1d2d52'), night)
  return (
    <group position={[-1.55, 2.0, -1.55]}>
      <mesh position={[0, 0, -0.4]}><planeGeometry args={[2.2, 2.2]} /><meshBasicMaterial color={sky} /></mesh>
      <mesh position={[0.25 - night * 0.2, 0.25 + night * 0.15, -0.38]} geometry={sph(0.12, 24)}><meshBasicMaterial color={night > 0.5 ? '#fff6dc' : '#ffe07a'} toneMapped={false} /></mesh>
      {[[-0.4, -0.55, 0.3, 0.9], [0.35, -0.6, 0.4, 0.8]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, -0.36]}><boxGeometry args={[w, h, 0.02]} /><meshBasicMaterial color={new THREE.Color('#6a8ab0').lerp(new THREE.Color('#ffd98a'), night * 0.6)} /></mesh>)}
      {[[0, 0.62, 1.3, 0.06], [0, -0.62, 1.3, 0.06], [-0.62, 0, 0.06, 1.3], [0.62, 0, 0.06, 1.3], [0, 0, 0.04, 1.3]].map(([x, y, w, h], i) => <M key={i} g={box(w, h, 0.1)} m={mat.paint('#ffffff', 0.4)} p={[x, y, 0.05]} />)}
    </group>
  )
}

function Kitchen({ t }: { t: number }) {
  const tile = label('i3tile', 256, 256, (g) => { g.fillStyle = '#f4efe6'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#d9d0c0'; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke() } })
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(6, 3)
  return (
    <group>
      <Shell w={5.2} d={3.2} h={4.2} floor={mat.planks('#b98352')} wall={mat.plaster('#f6dcc4')} hole={{ x: -1.55, y: 2.0, w: 1.3, h: 1.3 }} />
      <Window t={t} />
      {/* # backsplash tiles behind the taps */}
      <M g={box(3.6, 1.3, 0.02)} m={mat.subway('#f4efe6', '#d2c8b8')} p={[0.2, COUNTER_Y + 0.65, -1.585]} cast={false} />
      {void tile}
      {/* # counter + cabinets */}
      <M g={rbox(3.6, 0.06, 0.75, 0.015)} m={mat.wood('#c08a52', 4)} p={[0.2, COUNTER_Y - 0.03, -1.2]} />
      <M g={rbox(3.5, COUNTER_Y - 0.06, 0.7, 0.01)} m={mat.paint('#3f8f7a', 0.5)} p={[0.2, (COUNTER_Y - 0.06) / 2, -1.2]} />
      {/* # cabinet doors: raised panels, shadow gaps, brass knobs, a drawer row; toe kick */}
      {[-1.2, -0.4, 0.4, 1.2].map((x) => <group key={x} position={[x + 0.2, 0, -0.845]}>
        <M g={rbox(0.76, COUNTER_Y - 0.32, 0.025, 0.008)} m={mat.paint('#46998a', 0.45)} p={[0, (COUNTER_Y - 0.32) / 2 + 0.1, 0]} />
        <M g={rbox(0.6, COUNTER_Y - 0.48, 0.02, 0.008)} m={mat.paint('#3f8f7a', 0.5)} p={[0, (COUNTER_Y - 0.32) / 2 + 0.1, 0.015]} />
        <M g={rbox(0.76, 0.14, 0.025, 0.008)} m={mat.paint('#46998a', 0.45)} p={[0, COUNTER_Y - 0.15, 0]} />
        <M g={rbox(0.16, 0.025, 0.03, 0.01)} m={mat.metal('#d9c28a', 0.2)} p={[0, COUNTER_Y - 0.15, 0.03]} />
        <M g={sph(0.022, 10)} m={mat.metal('#d9c28a', 0.2)} p={[0.28, COUNTER_Y - 0.42, 0.03]} />
      </group>)}
      <M g={box(3.5, 0.1, 0.02)} m={mat.flat('#1d2a28', 0.8)} p={[0.2, 0.05, -0.86]} cast={false} />
      {/* # utensil rail + cutting board + a herb pot: counter life */}
      <M g={cyl(0.008, 0.008, 0.9, 10)} m={mat.metal('#c9ccd2', 0.25)} p={[-1.05, 1.9, -1.55]} r={[0, 0, Math.PI / 2]} />
      {[0, 1, 2, 3].map((i) => <M key={'ut' + i} g={box(0.03, 0.26 - (i % 2) * 0.05, 0.01)} m={i % 2 ? mat.wood('#a8743e') : mat.metal('#d7dbe2', 0.2)} p={[-1.38 + i * 0.22, 1.76, -1.54]} />)}
      <M g={rbox(0.42, 0.3, 0.025, 0.04)} m={mat.wood('#b8803e', 5)} p={[-1.55, COUNTER_Y + 0.16, -1.53]} r={[-0.12, 0, 0]} />
      <group position={[0.75, COUNTER_Y, -1.42]}><M g={cyl(0.07, 0.055, 0.12, 16)} m={mat.paint('#c8662c', 0.5)} p={[0, 0.06, 0]} /><Foliage p={[0, 0.17, 0]} r={0.1} n={5} col="#5fae52" seed={91} t={t} /></group>
      {/* # kettle, fruit bowl, plant, toaster */}
      <M g={cyl(0.1, 0.12, 0.2, 24)} m={std('i3kettle', '#e8463a', { rough: 0.3, env: 1.2 })} p={[-1.3, COUNTER_Y + 0.1, -1.25]} />
      <group position={[1.15, COUNTER_Y, -1.25]}>
        <M g={cyl(0.18, 0.1, 0.08, 24)} m={mat.paint('#e9e2d4', 0.4)} p={[0, 0.04, 0]} />
        {['#ff8a3d', '#f2c14e', '#e8463a', '#5fae52'].map((c, i) => <M key={i} g={sph(0.06, 14)} m={std('i3fr' + c, c, { rough: 0.5 })} p={[Math.cos(i * 1.6) * 0.07, 0.11, Math.sin(i * 1.6) * 0.07]} />)}
      </group>
      <M g={rbox(0.26, 0.16, 0.16, 0.03)} m={mat.metal('#c9ccd2', 0.25)} p={[-0.95, COUNTER_Y + 0.08, -1.3]} />
      {/* # upper shelf with jars */}
      <M g={rbox(1.2, 0.04, 0.22, 0.01)} m={mat.wood('#8a5a38')} p={[1.6, 2.4, -1.48]} />
      {['#f2c14e', '#e9e2d4', '#ff8a3d'].map((c, i) => <M key={i} g={cyl(0.06, 0.06, 0.18, 18)} m={std('i3sj' + c, c, { rough: 0.4 })} p={[1.25 + i * 0.3, 2.51, -1.48]} />)}
      {/* # pendant lamps */}
      {[-0.6, 0.6].map((x) => <group key={x} position={[x, 3.4, -0.6]}>
        <M g={cyl(0.008, 0.008, 0.8)} m={mat.paint(C.ink)} p={[0, 0.4, 0]} />
        <mesh geometry={cyl(0.06, 0.18, 0.16, 24)}><meshStandardMaterial color="#2b2f36" roughness={0.5} /></mesh>
        <mesh position={[0, -0.08, 0]} geometry={sph(0.05, 12)}><meshBasicMaterial color="#fff1c8" toneMapped={false} /></mesh>
      </group>)}
      <M g={rbox(2.2, 0.015, 1.3, 0.01)} m={mat.carpet('#d6a46a')} p={[0.4, 0.008, 0.35]} cast={false} />
    </group>
  )
}

// # the hero: watches, worried on "drop", then hauls a giant 1ST coin up to the jar on "hardest"
function Hero({ t, f }: { t: number; f: number }) {
  const haul0 = T_FIRST - 0.1, haul1 = T_HARD + 0.6
  const k = smooth(t, haul0, haul1 - haul0)
  const carrying = t > haul0 && t < haul1 + 0.1
  const p: V3 = [HERO_HOME[0] - 0.75 * k, 0, HERO_HOME[2] - 0.3 * k]
  let pose = cyclePose(f, 'idle', 'talk', 60)
  let squash = 1, hop = 0
  if (t >= T_DROP - 0.1 && t < T_DROP + 0.8) ({ pose, squash, hop } = react(t, T_DROP - 0.1, 'worry'))
  if (carrying) { pose = cyclePose(f, 'carryHeavy', 'carryHeavy', 20); squash = 1 - 0.05 * Math.abs(Math.sin(t * 9)); hop = 0 }
  if (t >= haul1 + 0.1 && t < haul1 + 0.9) ({ pose, squash, hop } = react(t, haul1 + 0.1, 'joy'))
  if (t >= T_FOLLOW) pose = getPose('present') // # "which would you start first?" — offers the three taps
  // # the giant coin: carried, then lifted and dropped into the jar
  const coinIn = arc(t, haul1, 0.45, [p[0] - 0.15, 1.05, p[2] + 0.1], [BIG_JAR[0], BIG_JAR[1] + 0.55, BIG_JAR[2]], 0.3)
  const tx = label('i3first', 128, 128, (g) => { g.fillStyle = C.gold; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#8a5a00'; g.font = '900 44px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1ST', 64, 68) })
  const coinP: V3 | null = carrying && t < haul1 ? [p[0] - 0.15, 1.0 + Math.sin(t * 9) * 0.02, p[2] + 0.12] : coinIn
  return (
    <group>
      <HeroCard id="hero" pose={{ ...pose, expression: t > haul1 + 0.1 ? 'smiling' : pose.expression }} frame={f} p={p} h={1.78} flip glow={0.45} squash={squash} hop={hop} />
      {coinP && t > haul0 && (
        <group position={coinP} rotation={[0, 0, t > haul1 ? t * 8 : 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} geometry={cyl(0.2, 0.2, 0.05, 40)} material={coinMat()} castShadow />
          <mesh position={[0, 0, 0.027]}><circleGeometry args={[0.19, 40]} /><meshStandardMaterial map={tx} metalness={0.4} roughness={0.3} emissive="#b37a00" emissiveIntensity={0.3} /></mesh>
        </group>
      )}
      <Burst t={t} t0={haul1 + 0.45} p={[BIG_JAR[0], BIG_JAR[1] + 0.5, BIG_JAR[2]]} kind="sparkle" n={22} seed={9} geometry={sph(0.02, 6)} colors={['#fff3b0', C.gold, '#ffffff']} size={1} />
    </group>
  )
}

// # v3 gag: a little grey rain cloud parks over the fund tap for the bad year ("drop"), then blows away
function BadYearCloud({ t }: { t: number }) {
  const t0 = T_DROP - 0.05, t1 = T_FIRST - 0.3
  if (t < t0 || t > t1 + 0.5) return null
  const k = popIn(t, t0, 0.35), out = smooth(t, t1, 0.5)
  const p: V3 = [TAPS[2][0] + 0.05 + out * 1.6, 2.3 + Math.sin(t * 2) * 0.02, WALL_Z + 0.5]
  const grey = std('i3cloud', '#8a93a3', { rough: 1 })
  const drop = std('i3drizzle', '#9ec3ff', { emissive: '#9ec3ff', ei: 0.4, transparent: true, opacity: 0.7 })
  return (
    <group position={p} scale={[0.5 * k.s * (1 - out * 0.6), 0.5 * k.sy * (1 - out * 0.6), 0.5 * k.s]}>
      {[[0, 0, 0, 0.16], [-0.15, -0.03, 0, 0.12], [0.15, -0.02, 0.02, 0.13], [0.05, 0.08, -0.02, 0.12]].map(([x, y, z, r], i) => <M key={i} g={lumpGeoC(i)} m={grey} p={[x, y, z]} s={r} />)}
      {Array.from({ length: 9 }, (_, i) => { const y = -0.16 - ((t * 2.2 + i * 0.37) % 0.6); return <M key={'d' + i} g={box(0.012, 0.12, 0.012)} m={drop} p={[-0.2 + i * 0.05, y, 0.02]} cast={false} /> })}
    </group>
  )
}
const lumpGeoC = (i: number) => lumpGeo(i + 3)

export function Machine({ t, f, hook = false }: { t: number; f: number; hook?: boolean }) {
  // # coins that reached the jar: everything through the trough
  const total = POURS.flat().reduce((n, [a, b, e]) => n + landed(t, a, b, TAPS[0][1] + SPOUT[1] - TROUGH_Y, e), 0)
  return (
    <group>
      <Lights sun={{ from: [-4, 6, 4], to: [0, 1, -1], color: '#fffaf3', i: 2.2, size: 6 }} sky="#f4f8ff" ground="#d9c3a8" hemi={0.9} env={0.4}
        fill={[{ p: [0.5, 2.4, 3], color: '#fff6ea', i: 1.8, d: 8 }]} bg="#8fd0ff" />
      <Kitchen t={t} />
      <Taps t={t} />
      <Trough t={t} total={total} />
      <Gauge t={t} />
      <Jar p={BIG_JAR} coins={10 + total + (t > T_HARD + 1.1 ? 6 : 0)} s={1.7} />
      <Hero t={t} f={f} />
      {/* # v3 gag: confetti when the three paychecks line up ("three") */}
      <Burst t={t} t0={T_THREE + 0.05} p={[0, 2.35, WALL_Z + 0.6]} kind="confetti" n={44} seed={15} geometry={box(0.03, 0.018, 0.002)} colors={[C.red, C.blue, C.green, C.gold, '#ffffff']} size={1} />
      <BadYearCloud t={t} />
      {/* # kettle steam: the kitchen is lived in */}
      {steam(t, 4, 5).map((q, i) => <mesh key={'st' + i} position={[-1.3 + q.p[0], COUNTER_Y + 0.25 + q.p[1], -1.25 + q.p[2]]} geometry={sph(q.s, 10)}><meshBasicMaterial color="#ffffff" transparent opacity={q.o * 0.55} depthWrite={false} /></mesh>)}
      {['JOB', 'DRIVEWAY', 'FUND'].map((s, i) => (
        <Tag key={s} t={t} t0={i ? T_THREE - 0.2 + i * 0.15 : T_ONE} t1={T_SLOW - 0.2} p={[TAPS[i][0], TAPS[i][1] + 0.42, TAPS[i][2] + 0.3]} text={s} col={TAPCOL[i] === C.red ? '#ff7a6a' : TAPCOL[i] === C.blue ? '#5eb6ff' : '#5ee08a'} w={0.62} />
      ))}
      <Tag t={t} t0={T_FEEDS} t1={T_DRIVE - 0.1} p={[0.3, 2.65, WALL_Z + 0.4]} text="JOB → FUND" col="#ff7a6a" w={0.75} />
      {!hook && <Tag t={t} t0={T_FOLLOW + 0.1} p={[-0.35, 1.3, 0.3]} text="WHICH FIRST?" col={C.gold} w={0.9} />}
      <Tag t={t} t0={T_FIRST + 0.1} t1={T_FOLLOW - 0.1} p={[0.6, 1.9, 0.1]} text="1ST = HARDEST" col={C.gold} w={0.9} />
      {/* # s16 "feeds": coins arc from tap 1's stream into the fund pipe */}
      {[0, 1, 2, 3].map((k) => {
        const c = arc(t, T_FEEDS + k * 0.14, 0.55, [TAPS[0][0], TAPS[0][1] - 0.35, TAPS[0][2] + 0.37], [TAPS[2][0], TAPS[2][1] + 0.55, TAPS[2][2] + 0.0], 0.45)
        return c && <mesh key={k} geometry={coinGeo()} material={coinMat()} position={c} rotation={[t * 10 + k, 0, t * 6]} castShadow />
      })}
    </group>
  )
}
