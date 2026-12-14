// art/s3d/jobs/incomes3/fund.tsx
// -----------------------------------------------------------------------------
// s11  "Then every payday, a slice goes into a fund that owns five hundred big companies."
//        paycheck slides in → a coin (the slice) hops into the glass FUND dome → 500 tiny company towers pop up
// s12  "When they grow, your share grows."          every tower grows; the hero's gold share grows more
// s13  "When they share their profits, a little lands in your account."
//        coins burst from the rooftops; green tap 3 under the dome pours them into the hero's jar
// s13b "Those profits buy more shares, so next year it pays a little more."
//        coins hop back up into the dome and become new gold towers; tap 3 pours a bigger stream
// s14  "That's portfolio income."                   badge 3 + PORTFOLIO INCOME
// Bright day living room, the hero beside the table.
// -----------------------------------------------------------------------------
import React from 'react'
import * as THREE from 'three'
import { M, std, rbox, rng, type V3 } from '../../look'
import { mat, label, Lights } from '../../mats'
import { arc, popIn } from '../../act'
import { react } from '../../acting'
import { sway } from '../../life'
import { Burst } from '../../particles'
import { HeroCard } from '../../hero2d'
import { cyclePose, getPose } from '../../../rig/pose'
import { C, W, box, cyl, sph, torus, Jar, Tap, SPOUT, CoinStream, landed, Shell, Tag, coinGeo, coinMat, easeOut, smooth, Foliage } from './kit'

const T_PAYDAY = W('s11', 'payday'), T_SLICE = W('s11', 'slice'), T_FUND = W('s11', 'fund'), T_500 = W('s11', 'five')
const T_GROW = W('s12', 'grow'), T_SHARE = W('s12', 'share'), T_GROWS = W('s12', 'grows')
const T_PROFITS = W('s13', 'profits'), T_LANDS = W('s13', 'lands')
const T_BUY = W('s13b', 'buy'), T_PAYS = W('s13b', 'pays'), T_PORT = W('s14', 'portfolio')

const TABLE_Y = 0.78
export const DOME: V3 = [-0.15, TABLE_Y, -0.35]
const R_DOME = 0.46, H_DOME = 0.5
export const FUND_JAR: V3 = [0.62, TABLE_Y, -0.12]
const TAP: V3 = [FUND_JAR[0], 1.3, FUND_JAR[2] - SPOUT[2]]
const MOUTH = TAP[1] + SPOUT[1]
const STREAMS: [number, number, number][] = [[T_LANDS - 0.45, T_LANDS + 0.5, 0.14], [T_PAYS - 0.4, T_PAYS + 0.9, 0.09]]
const HERO: V3 = [1.02, 0, 0.3]

// -----------------------------------------------------------------------------
// 500 company towers on a round plate (one instanced mesh); a few are the hero's (gold)
// -----------------------------------------------------------------------------
type Tower = { x: number; z: number; h: number; hue: number; gold: number; delay: number }
const TOWERS: Tower[] = (() => {
  const r = rng(500), out: Tower[] = []
  const sp = 0.034, lim = R_DOME - 0.05
  for (let i = -14; i <= 14; i++) for (let j = -14; j <= 14; j++) {
    const x = i * sp + (j % 2) * sp * 0.5, z = j * sp
    if (Math.hypot(x, z) > lim) continue
    out.push({ x, z, h: 0.03 + Math.pow(r(), 2) * 0.12, hue: r(), gold: 0, delay: Math.hypot(x, z) / lim * 0.7 + r() * 0.08 })
  }
  out.sort((a, b) => a.delay - b.delay)
  const keep = out.slice(0, 500)
  // # the hero's share: 18 towers now, 14 more bought with profits (s13b)
  const pick = rng(7)
  const idx = keep.map((_, i) => i).sort(() => pick() - 0.5)
  idx.slice(0, 40).forEach((i) => (keep[i].gold = 1))
  idx.slice(40, 70).forEach((i) => (keep[i].gold = 2))
  return keep
})()
export const TOWER_COUNT = TOWERS.length

const PALETTE = ['#e8463a', '#2f8fe8', '#2fb36a', '#7a5ac8', '#e9e2d4', '#3fc1c9', '#5a6a8a', '#f08aa0'] // # no yellow: gold = the hero's share
function City({ t }: { t: number }) {
  const { im, dummy, col } = React.useMemo(() => {
    const g = new THREE.BoxGeometry(0.026, 1, 0.026); g.translate(0, 0.5, 0)
    // # v3 detail: each tower is a little office block: window grid + floor bands, tinted by its instance colour
    const win = label('i3towerwin', 64, 256, (g) => {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 256)
      for (let y = 6; y < 250; y += 12) { g.fillStyle = 'rgba(20,30,50,0.55)'; for (let x = 6; x < 60; x += 14) g.fillRect(x, y, 9, 7); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, y + 9, 64, 2) }
    })
    const m = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.05, map: win })
    const im = new THREE.InstancedMesh(g, m, TOWERS.length); im.castShadow = true; im.receiveShadow = true
    return { im, dummy: new THREE.Object3D(), col: new THREE.Color() }
  }, [])
  const growAll = 1 + 0.55 * easeOut(t, T_GROW, 0.7)
  const growShare = 1 + 0.6 * easeOut(t, T_GROWS - 0.1, 0.6)
  TOWERS.forEach((tw, i) => {
    const appearAt = tw.gold === 2 ? T_BUY + 0.5 + tw.delay * 0.6 : T_500 + tw.delay * 0.9
    const p = popIn(t, appearAt, 0.3)
    const goldNow = tw.gold === 1 ? t >= T_SHARE - 0.1 : tw.gold === 2
    const h = tw.h * growAll * (goldNow ? growShare : 1)
    dummy.position.set(tw.x, 0.03, tw.z)
    dummy.scale.set(Math.max(0.001, p.s), Math.max(0.001, h * p.sy), Math.max(0.001, p.s))
    dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix)
    if (goldNow) col.set('#ffd23a').multiplyScalar(1.45)
    else col.set(PALETTE[Math.floor(tw.hue * PALETTE.length)])
    im.setColorAt(i, col)
  })
  im.instanceMatrix.needsUpdate = true
  if (im.instanceColor) im.instanceColor.needsUpdate = true
  return <primitive object={im} />
}

// # the glass dome on its base: slot on top, FUND plate, city inside
function Dome({ t }: { t: number }) {
  const base = std('i3dbase', C.navy, { rough: 0.35, env: 1.1 })
  const plate = label('i3fund', 256, 96, (g) => { g.fillStyle = C.gold; g.beginPath(); g.roundRect(4, 4, 248, 88, 14); g.fill(); g.fillStyle = C.navy; g.font = '900 60px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FUND', 128, 52) })
  const plateK = popIn(t, T_FUND, 0.3)
  const shine = Math.max(0, 1 - Math.abs(t - T_GROWS - 0.2) / 0.4)
  return (
    <group position={DOME}>
      <M g={cyl(R_DOME + 0.04, R_DOME + 0.07, 0.07, 64)} m={base} p={[0, 0.035, 0]} />
      <mesh geometry={cyl(R_DOME, R_DOME, 0.005, 64)} position={[0, 0.072, 0]}><meshStandardMaterial color="#d8e8d0" roughness={0.8} /></mesh>
      <group position={[0, 0.07, 0]}><City t={t} /></group>
      {/* # glass: cylinder wall + domed cap */}
      <mesh geometry={cyl(R_DOME, R_DOME, H_DOME, 64)} position={[0, 0.07 + H_DOME / 2, 0]} renderOrder={3}><meshStandardMaterial color="#dff2ff" transparent opacity={0.14 + shine * 0.08} roughness={0.04} envMapIntensity={0.7} depthWrite={false} /></mesh>
      <mesh geometry={torus(R_DOME, 0.012)} position={[0, 0.07 + H_DOME, 0]} rotation={[Math.PI / 2, 0, 0]}><meshStandardMaterial color="#eef8ff" roughness={0.15} transparent opacity={0.85} /></mesh>
      {/* # coin slot on top */}
      <M g={rbox(0.16, 0.04, 0.05, 0.01)} m={base} p={[0, 0.07 + H_DOME + 0.02, 0]} />
      <mesh position={[-0.2, 0.07 + H_DOME * 0.55, R_DOME - 0.005]} rotation={[0, -0.4, 0]}><planeGeometry args={[0.03, H_DOME * 0.7]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.45} toneMapped={false} /></mesh>
      {/* # FUND plate on the base front */}
      <mesh position={[0, 0.035, R_DOME + 0.072]} scale={[plateK.s, plateK.sy, 1]}><planeGeometry args={[0.24, 0.09]} /><meshStandardMaterial map={plate} roughness={0.5} emissive="#ffffff" emissiveMap={plate} emissiveIntensity={0.2} /></mesh>
      {/* # profits: coins burst up from the rooftops (s13), then coins hop back in (s13b) */}
      {[0, 1, 2, 3, 4].map((k) => <Burst key={k} t={t} t0={T_PROFITS + k * 0.12} p={[Math.cos(k * 1.3) * 0.22, 0.25, Math.sin(k * 1.3) * 0.22]} kind="coins" n={7} seed={k + 3} geometry={coinGeo()} colors={[C.gold]} size={0.55} floor={0.1} />)}
    </group>
  )
}

// # paycheck envelope slides in on "payday"; on "slice" a coin hops from it into the dome slot
function Paycheck({ t }: { t: number }) {
  const k = easeOut(t, T_PAYDAY - 0.15, 0.45)
  const x = -1.6 + 0.85 * k
  const tx = label('i3pay', 320, 180, (g) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, 320, 180); g.strokeStyle = '#c9b89f'; g.lineWidth = 6; g.strokeRect(6, 6, 308, 168); g.fillStyle = C.green; g.font = '900 44px Montserrat, Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PAYCHECK', 160, 70); g.fillStyle = C.navy; g.font = '700 30px JetBrains Mono, monospace'; g.fillText('PAY TO: YOU', 160, 128) })
  const coin = arc(t, T_SLICE, 0.55, [x + 0.05, TABLE_Y + 0.05, -0.05], [DOME[0], DOME[1] + 0.07 + H_DOME + 0.05, DOME[2]], 0.35)
  const into = t > T_SLICE + 0.55 && t < T_SLICE + 0.75 ? [DOME[0], DOME[1] + 0.07 + H_DOME + 0.04 - (t - T_SLICE - 0.55) * 0.6, DOME[2]] as V3 : null
  if (t < T_PAYDAY - 0.15) return null
  return (
    <group>
      <group position={[x, TABLE_Y + 0.006, 0.05]} rotation={[-Math.PI / 2, 0, 0.15 - 0.15 * k]}>
        <mesh receiveShadow castShadow><planeGeometry args={[0.36, 0.2]} /><meshStandardMaterial map={tx} roughness={0.8} /></mesh>
      </group>
      {coin && <mesh geometry={coinGeo()} material={coinMat()} position={coin} rotation={[t * 10, 0, t * 6]} castShadow scale={1.4} />}
      {into && <mesh geometry={coinGeo()} material={coinMat()} position={into} rotation={[0, 0, Math.PI / 2]} scale={1.4} />}
    </group>
  )
}

// # tap 3 under the dome's right side → hero's jar; profits pour on "lands" and (more) on "pays"
function Tap3({ t }: { t: number }) {
  const green = std('i3gpipe', C.green, { rough: 0.25, env: 1.1 })
  const badge = popIn(t, T_PORT, 0.3)
  const open = smooth(t, T_LANDS - 0.7, 0.3)
  const n = STREAMS.reduce((s, [a, b, e]) => s + landed(t, a, b, MOUTH - FUND_JAR[1], e), 0)
  // # s13b: coins hop from the jar back up into the dome (they buy more shares)
  const hops = [0, 1, 2, 3].map((k) => arc(t, T_BUY + k * 0.13, 0.5, [FUND_JAR[0], FUND_JAR[1] + 0.3, FUND_JAR[2]], [DOME[0] + 0.1, DOME[1] + 0.07 + H_DOME + 0.05, DOME[2]], 0.4))
  return (
    <group>
      {/* # pipe: out of the dome base, along, up to the tap */}
      <M g={cyl(0.04, 0.04, 0.36)} m={green} p={[DOME[0] + R_DOME + 0.18, DOME[1] + 0.05, TAP[2] - 0.06]} r={[0, 0, Math.PI / 2]} />
      <M g={cyl(0.04, 0.04, TAP[1] - DOME[1] - 0.02)} m={green} p={[TAP[0], (TAP[1] + DOME[1]) / 2 + 0.03, TAP[2] - 0.06]} />
      <Tap p={TAP} n={3} open={open} badge={badge.s} />
      {STREAMS.map(([a, b, e], i) => <CoinStream key={i} t={t} t0={a} t1={b} from={[TAP[0] + SPOUT[0], MOUTH, TAP[2] + SPOUT[2]]} floor={FUND_JAR[1] + 0.04} every={e} spread={0.012} seed={11 + i} />)}
      <Jar p={FUND_JAR} coins={Math.max(0, 6 + n - (t > T_BUY ? Math.min(4, Math.floor((t - T_BUY) / 0.13) + 1) : 0))} s={0.8} />
      {hops.map((h, k) => h && <mesh key={k} geometry={coinGeo()} material={coinMat()} position={h} rotation={[t * 10 + k, 0, t * 6]} castShadow />)}
    </group>
  )
}

function Room({ t }: { t: number }) {
  const wall = mat.wallpaper('#d2e8da', '#c6dece')  // # v3: striped paper, seams + grain
  return (
    <group>
      <Shell w={6} d={3.2} h={4.4} floor={mat.planks('#c08a5a')} wall={wall} hole={{ x: -1.4, y: 0.9, w: 1.6, h: 1.7 }} />
      {/* # sunny garden outside the window */}
      <group position={[-1.4, 0, -1.7]}>
        <M g={box(10, 0.1, 6)} m={mat.grass()} p={[0, 0.3, -3]} cast={false} />
        <mesh position={[0, 5, -9]}><planeGeometry args={[30, 14]} /><meshBasicMaterial color="#8fd0ff" /></mesh>
        {[-1.6, 0.4, 2.0].map((x, i) => <group key={x} position={[x, 0.3, -2.6 - i * 0.6]}><M g={cyl(0.06, 0.08, 1.1)} m={mat.wood('#6a4a30')} p={[0, 0.55, 0]} /><group rotation={[0, 0, sway(t, i, 0.04)]}><Foliage p={[0, 1.45, 0]} r={0.62} n={7} col="#5fae52" seed={40 + i} t={t} /></group></group>)}
        {[[-0.8, 0.85, 1.7, 0.08], [-0.8, 2.6, 1.7, 0.08]].map(([x, y, w, h], i) => <M key={i} g={box(w, h, 0.14)} m={mat.paint('#ffffff', 0.4)} p={[x + 0.8, y, 0.1]} />)}
        {[-0.8, 0, 0.8].map((x) => <M key={x} g={box(0.06, 1.7, 0.12)} m={mat.paint('#ffffff', 0.4)} p={[x, 1.75, 0.1]} />)}
      </group>
      {/* # shelf with books + framed chart, floor lamp, sofa back, rug */}
      <group position={[1.0, 2.2, -1.5]}>
        <M g={rbox(1.4, 0.04, 0.24, 0.01)} m={mat.wood('#7a4f30')} />
        {['#e8463a', '#2f8fe8', '#f2c14e', '#2fb36a', '#7a5ac8', '#e9e2d4', '#ff8a3d'].map((c, i) => <M key={i} g={rbox(0.06, 0.22 + (i % 3) * 0.03, 0.16, 0.005)} m={std('i3fbook' + c, c, { rough: 0.6 })} p={[-0.6 + i * 0.07, 0.13 + (i % 3) * 0.015, 0]} />)}
        <Foliage p={[0.45, 0.11, 0]} r={0.1} n={4} col="#5fae52" seed={44} t={t} />
      </group>
      <group position={[1.1, 1.6, -1.53]}>
        <M g={rbox(0.7, 0.45, 0.03, 0.01)} m={mat.wood('#6e4128')} />
        <mesh position={[0, 0, 0.018]}><planeGeometry args={[0.62, 0.37]} /><meshStandardMaterial map={label('i3chart', 256, 150, (g) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, 256, 150); g.strokeStyle = C.green; g.lineWidth = 8; g.beginPath(); g.moveTo(16, 130); g.lineTo(70, 100); g.lineTo(110, 112); g.lineTo(160, 70); g.lineTo(200, 78); g.lineTo(240, 24); g.stroke() })} roughness={0.7} /></mesh>
      </group>
      <M g={rbox(2.6, 0.015, 1.6, 0.01)} m={mat.carpet('#e8c48a')} p={[0, 0.008, 0.2]} cast={false} />
      <group position={[-2.2, 0, 0.4]}>
        <M g={cyl(0.18, 0.2, 0.04)} m={mat.paint(C.ink)} p={[0, 0.02, 0]} />
        <M g={cyl(0.015, 0.015, 1.6)} m={mat.paint(C.ink)} p={[0, 0.8, 0]} />
        <mesh position={[0, 1.65, 0]} geometry={cyl(0.12, 0.2, 0.25, 32)}><meshStandardMaterial color="#fff2d8" emissive="#ffd9a0" emissiveIntensity={0.5} roughness={0.7} /></mesh>
      </group>
    </group>
  )
}

function Table() {
  const top = mat.wood('#c9935e')
  return (
    <group>
      <M g={rbox(1.9, 0.05, 1.05, 0.015)} m={top} p={[0.05, TABLE_Y - 0.025, -0.25]} />
      {[[-0.82, -0.68], [0.92, -0.68], [-0.82, 0.18], [0.92, 0.18]].map(([x, z], i) => <M key={i} g={rbox(0.06, TABLE_Y - 0.05, 0.06, 0.01)} m={mat.wood('#8a5a38')} p={[x, (TABLE_Y - 0.05) / 2, z]} />)}
      {/* # mug + plant on the table */}
      <M g={cyl(0.05, 0.045, 0.1)} m={std('i3mug', C.red, { rough: 0.35 })} p={[-0.7, TABLE_Y + 0.05, 0.05]} />
      <group position={[-0.75, TABLE_Y, -0.55]}><M g={cyl(0.08, 0.06, 0.12)} m={mat.paint('#e9e2d4', 0.4)} p={[0, 0.06, 0]} /><Foliage p={[0, 0.2, 0]} r={0.11} n={5} col="#4f9a46" seed={45} /></group>
    </group>
  )
}

function Hero({ t, f }: { t: number; f: number }) {
  // # watches the dome; joy on "grow", nod on "lands", points at the jar on "pays"
  let pose = cyclePose(f, 'idle', 'relax', 70)
  let squash = 1, hop = 0
  for (const [t0, kind] of [[T_GROW, 'joy'], [T_LANDS, 'nod'], [T_PAYS, 'joy']] as const) {
    const r = react(t, t0, kind)
    if (t >= t0 && t < t0 + 0.8) { pose = r.pose; squash = r.squash; hop = r.hop }
  }
  if (t >= T_SLICE - 0.2 && t < T_SLICE + 0.5) pose = getPose('point')
  return <HeroCard id="hero" pose={{ ...pose, expression: t > T_GROW ? 'smiling' : pose.expression }} frame={f} p={HERO} h={1.78} flip glow={0.45} squash={squash} hop={hop} />
}

export function Fund({ t, f }: { t: number; f: number }) {
  return (
    <group>
      <Lights sun={{ from: [-5, 6, 3], to: [0, 0.8, -0.4], color: '#fffaf3', i: 2.3, size: 6 }} sky="#f4f8ff" ground="#d9c3a8" hemi={0.9} env={0.4}
        fill={[{ p: [0.5, 2.4, 3], color: '#fff6ea', i: 1.8, d: 8 }]} bg="#8fd0ff" />
      <Room t={t} />
      <Table />
      <Dome t={t} />
      <Paycheck t={t} />
      <Tap3 t={t} />
      <Hero t={t} f={f} />
      <Burst t={t} t0={T_500 + 0.1} p={[DOME[0], DOME[1] + 0.55, DOME[2]]} kind="sparkle" n={26} seed={12} geometry={sph(0.018, 6)} colors={['#fff3b0', '#ffffff', '#9fe8ff']} size={1} />
      <Tag t={t} t0={T_500} t1={T_GROW - 0.1} p={[DOME[0], DOME[1] + 0.85, DOME[2] + 0.2]} text="500 COMPANIES" col={C.gold} w={0.85} />
      <Tag t={t} t0={T_GROWS - 0.1} t1={T_PROFITS - 0.1} p={[DOME[0], DOME[1] + 0.85, DOME[2] + 0.2]} text="YOUR SHARE +" col={C.gold} w={0.75} />
      <Tag t={t} t0={T_LANDS} t1={T_BUY - 0.1} p={[FUND_JAR[0] - 0.35, FUND_JAR[1] + 0.55, FUND_JAR[2] + 0.35]} text="+ PROFITS" col="#5ee08a" w={0.6} />
      <Tag t={t} t0={T_BUY + 0.1} t1={T_PORT - 0.1} p={[DOME[0], DOME[1] + 0.85, DOME[2] + 0.2]} text="MORE SHARES" col={C.gold} w={0.75} />
      <Tag t={t} t0={T_PORT} p={[DOME[0] + 0.25, DOME[1] + 0.95, DOME[2] + 0.3]} text="PORTFOLIO INCOME" col="#5ee08a" w={1.0} />
    </group>
  )
}
