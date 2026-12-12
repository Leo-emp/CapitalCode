// art/s3d/props.tsx
// -----------------------------------------------------------------------------
// Code-built 3D props for S3D sets (fresh CC art, no kits). Units = metres,
// every prop sits on y = 0 at its position unless noted. Bevelled boxes (rbox)
// catch soft highlights like the ref's furniture.
// -----------------------------------------------------------------------------
import React from 'react'
import * as THREE from 'three'
import { M, boxUV, rbox, geo, std, emit, type V3 } from './look'
import { mat, label } from './mats'

type P = { p?: V3; r?: V3; s?: number }
const G = ({ p = [0, 0, 0], r = [0, 0, 0], s = 1, children }: P & { children: React.ReactNode }) => <group position={p} rotation={r} scale={s}>{children}</group>
const box = (w: number, h: number, d: number) => geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d))
const cyl = (rt: number, rb: number, h: number, n = 24) => geo(`c${rt},${rb},${h},${n}`, () => new THREE.CylinderGeometry(rt, rb, h, n))
const sph = (r: number, n = 20) => geo(`s${r},${n}`, () => new THREE.SphereGeometry(r, n, n))

// # room: floor + back wall (+ optional left/right walls), with optional window hole in back wall
export function Room({ w = 8, d = 8, h = 3.2, floor, wall, left = true, right = false, ceiling = false, win, base = '#f4efe6' }: {
  w?: number; d?: number; h?: number; floor: THREE.Material; wall: THREE.Material; left?: boolean; right?: boolean; ceiling?: boolean
  win?: { x: number; y: number; w: number; h: number } // hole in the back wall (centre x, bottom y)
  base?: string
}) {
  const wallPieces: [number, number, number, number][] = [] // x, y, w, h
  if (win) {
    const x0 = -w / 2, x1 = w / 2, wl = win.x - win.w / 2, wr = win.x + win.w / 2
    wallPieces.push([(x0 + wl) / 2, h / 2, wl - x0, h], [(wr + x1) / 2, h / 2, x1 - wr, h], [win.x, win.y / 2, win.w, win.y], [win.x, (win.y + win.h + h) / 2, win.w, h - win.y - win.h])
  } else wallPieces.push([0, h / 2, w, h])
  return (
    <group>
      <M g={boxUV(w, 0.1, d, 1, 1)} m={floor} p={[0, -0.05, 0]} cast={false} />
      {wallPieces.map(([x, y, ww, hh], i) => <M key={i} g={boxUV(ww, hh, 0.2, 1.6, 1.6)} m={wall} p={[x, y, -d / 2]} />)}
      {left && <M g={boxUV(0.2, h, d, 1.6, 1.6)} m={wall} p={[-w / 2, h / 2, 0]} />}
      {right && <M g={boxUV(0.2, h, d, 1.6, 1.6)} m={wall} p={[w / 2, h / 2, 0]} />}
      {ceiling && <M g={boxUV(w, 0.1, d, 2, 2)} m={mat.paint('#f3ece0', 0.9)} p={[0, h + 0.05, 0]} />}
      {/* baseboards */}
      <M g={box(w, 0.12, 0.03)} m={mat.paint(base, 0.5)} p={[0, 0.06, -d / 2 + 0.115]} />
      {left && <M g={box(0.03, 0.12, d)} m={mat.paint(base, 0.5)} p={[-w / 2 + 0.115, 0.06, 0]} />}
    </group>
  )
}

// # window frame with horizontal blinds (cast stripe shadows) and a bright outside card
export function Window({ p, w = 1.6, h = 1.4, blinds = 0.65, outside = '#fff2d6', frame = '#f6f1e8', slats = 22 }: { p: V3; w?: number; h?: number; blinds?: number; outside?: string; frame?: string; slats?: number }) {
  const fr = mat.paint(frame, 0.45)
  const n = Math.round(slats * blinds)
  return (
    <group position={p}>
      <mesh position={[0, h / 2, -0.35]}><planeGeometry args={[w * 1.6, h * 1.6]} /><primitive object={emit('out' + outside, outside, 1.25)} attach="material" /></mesh>
      <M g={box(w + 0.12, 0.08, 0.16)} m={fr} p={[0, -0.04, 0]} />
      <M g={box(w + 0.12, 0.08, 0.16)} m={fr} p={[0, h + 0.04, 0]} />
      <M g={box(0.08, h, 0.16)} m={fr} p={[-w / 2 - 0.02, h / 2, 0]} />
      <M g={box(0.08, h, 0.16)} m={fr} p={[w / 2 + 0.02, h / 2, 0]} />
      <M g={box(0.04, h, 0.06)} m={fr} p={[0, h / 2, -0.02]} />
      <M g={box(w + 0.2, 0.05, 0.28)} m={fr} p={[0, -0.02, 0.1]} />
      {Array.from({ length: n }, (_, i) => (
        <M key={i} g={box(w, 0.006, 0.05)} m={mat.paint('#f2ede2', 0.5)} p={[0, h - 0.02 - (i * h) / slats, 0.05]} r={[0.55, 0, 0]} />
      ))}
      <M g={box(w + 0.06, 0.05, 0.08)} m={fr} p={[0, h - 0.02 - (n * h) / slats - 0.02, 0.05]} />
      <M g={box(0.004, (n * h) / slats, 0.004)} m={mat.paint('#d8d2c6')} p={[w * 0.35, h - (n * h) / slats / 2, 0.08]} cast={false} />
    </group>
  )
}

// # panel door; `open` 0..1 swings it (hinge on the left)
export function Door({ p, r = [0, 0, 0], open = 0, color = '#7a4a2c', frame = '#f1ebe0', glass = false }: { p: V3; r?: V3; open?: number; color?: string; frame?: string; glass?: boolean }) {
  const W = 0.95, H = 2.1
  const dm = std('door' + color, color, { rough: 0.5 })
  return (
    <group position={p} rotation={r}>
      <M g={box(0.1, H + 0.1, 0.2)} m={mat.paint(frame, 0.5)} p={[-W / 2 - 0.05, H / 2, 0]} />
      <M g={box(0.1, H + 0.1, 0.2)} m={mat.paint(frame, 0.5)} p={[W / 2 + 0.05, H / 2, 0]} />
      <M g={box(W + 0.2, 0.1, 0.2)} m={mat.paint(frame, 0.5)} p={[0, H + 0.05, 0]} />
      <group position={[-W / 2, 0, 0]} rotation={[0, -open * 1.6, 0]}>
        <M g={rbox(W, H, 0.05, 0.01)} m={dm} p={[W / 2, H / 2, 0]} />
        {(glass ? [[0, 1.45, 0.55]] : [[0, 1.45, 0.55], [0, 0.55, 0.75]]).map(([x, y, hh], i) => (
          <M key={i} g={rbox(W * 0.66, hh, 0.02, 0.008)} m={glass ? mat.glass('#dff1ff', 0.6) : std('doorp' + color, color, { rough: 0.45 })} p={[W / 2 + x, y, 0.03]} />
        ))}
        <M g={sph(0.04)} m={mat.metal('#d6b46a', 0.25)} p={[W - 0.1, 1.0, 0.07]} />
      </group>
    </group>
  )
}

// # wooden desk with 3 drawers on the right
export function Desk({ p, r, w = 1.6, d = 0.75, top = '#8a4e2c' }: P & { w?: number; d?: number; top?: string }) {
  const wd = mat.wood(top), dark = mat.wood('#6b3a20', 3)
  return (
    <G p={p} r={r}>
      <M g={rbox(w, 0.05, d, 0.012)} m={wd} p={[0, 0.76, 0]} />
      <M g={rbox(0.5, 0.72, d - 0.04, 0.01)} m={dark} p={[w / 2 - 0.27, 0.37, 0]} />
      <M g={rbox(0.05, 0.72, d - 0.06, 0.01)} m={dark} p={[-w / 2 + 0.05, 0.37, 0]} />
      {[0.6, 0.38, 0.16].map((y, i) => (
        <group key={i}>
          <M g={rbox(0.44, 0.19, 0.02, 0.006)} m={wd} p={[w / 2 - 0.27, y, d / 2 - 0.01]} />
          <M g={box(0.14, 0.02, 0.025)} m={mat.metal('#e8e2d6', 0.2)} p={[w / 2 - 0.27, y, d / 2 + 0.01]} />
        </group>
      ))}
    </G>
  )
}

export function Chair({ p, r, c = '#2d3550' }: P & { c?: string }) {
  const seat = std('chair' + c, c, { rough: 0.6 })
  return (
    <G p={p} r={r}>
      <M g={rbox(0.48, 0.08, 0.46, 0.03)} m={seat} p={[0, 0.48, 0]} />
      <M g={rbox(0.46, 0.55, 0.07, 0.03)} m={seat} p={[0, 0.82, -0.22]} r={[-0.1, 0, 0]} />
      <M g={cyl(0.03, 0.03, 0.4)} m={mat.metal('#555a62')} p={[0, 0.26, 0]} />
      {[0, 1, 2, 3, 4].map((i) => <M key={i} g={box(0.3, 0.03, 0.04)} m={mat.metal('#40444b')} p={[Math.cos((i * 2 * Math.PI) / 5) * 0.15, 0.05, Math.sin((i * 2 * Math.PI) / 5) * 0.15]} r={[0, -(i * 2 * Math.PI) / 5, 0]} />)}
    </G>
  )
}

// # shelf unit with books / boxes / binders
export function Shelf({ p, r, w = 1.4, h = 1.9, seed = 1, c = '#7c4a2c' }: P & { w?: number; h?: number; seed?: number; c?: string }) {
  const wd = mat.wood(c, 5)
  const rows = 4, rh = h / rows
  let k = seed * 9301
  const rnd = () => ((k = (k * 9301 + 49297) % 233280) / 233280)
  const books: React.ReactNode[] = []
  const cols = ['#b3362c', '#2f4f7a', '#e2b04a', '#3f6e4a', '#efe6d4', '#6a3a6e', '#d8742e', '#24303f']
  for (let j = 0; j < rows; j++) {
    let x = -w / 2 + 0.06
    while (x < w / 2 - 0.1) {
      if (rnd() < 0.12) { const bw = 0.28; books.push(<M key={`${j}b${x}`} g={rbox(bw, rh * 0.45, 0.28, 0.01)} m={mat.card()} p={[x + bw / 2, j * rh + 0.04 + rh * 0.225, 0]} />); x += bw + 0.02; continue }
      const bw = 0.03 + rnd() * 0.04, bh = rh * (0.55 + rnd() * 0.3)
      books.push(<M key={`${j}k${x}`} g={rbox(bw, bh, 0.22, 0.004)} m={std('bk' + cols[(rnd() * cols.length) | 0], cols[(rnd() * cols.length) | 0], { rough: 0.7 })} p={[x + bw / 2, j * rh + 0.04 + bh / 2, 0.02]} r={[0, 0, rnd() < 0.08 ? 0.25 : 0]} />)
      x += bw + 0.004
      if (rnd() < 0.06) x += 0.15
    }
  }
  return (
    <G p={p} r={r}>
      {Array.from({ length: rows + 1 }, (_, j) => <M key={j} g={rbox(w, 0.04, 0.34, 0.01)} m={wd} p={[0, j * rh + 0.02, 0]} />)}
      <M g={box(0.04, h, 0.34)} m={wd} p={[-w / 2, h / 2, 0]} />
      <M g={box(0.04, h, 0.34)} m={wd} p={[w / 2, h / 2, 0]} />
      <M g={box(w, h, 0.02)} m={wd} p={[0, h / 2, -0.16]} />
      {books}
    </G>
  )
}

// # potted plant: pot + bunch of leaf cards (double sided), sways with f
export function Plant({ p, s = 1, f = 0, pot = '#e9e2d4', leaf = '#4f8a3c', seed = 1 }: { p: V3; s?: number; f?: number; pot?: string; leaf?: string; seed?: number }) {
  const lm = std('leaf' + leaf, leaf, { rough: 0.6, side: THREE.DoubleSide })
  const lg = geo('leafg', () => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.09, 0.18, 0, 0.42); sh.quadraticCurveTo(-0.09, 0.18, 0, 0); return new THREE.ShapeGeometry(sh, 8) })
  const n = 14
  return (
    <G p={p} s={s}>
      <M g={cyl(0.17, 0.13, 0.32)} m={mat.paint(pot, 0.5)} p={[0, 0.16, 0]} />
      <M g={cyl(0.16, 0.16, 0.02)} m={mat.paint('#4a3426', 1)} p={[0, 0.31, 0]} />
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + seed, tilt = 0.25 + (i % 3) * 0.28
        const sway = Math.sin(f / 30 * 1.3 + i) * 0.04
        return <mesh key={i} geometry={lg} material={lm} position={[0, 0.3, 0]} rotation={[tilt + sway, a, 0]} scale={0.8 + (i % 4) * 0.15} castShadow receiveShadow />
      })}
    </G>
  )
}

// # desk lamp (green banker shade) with an emissive bulb
export function Lamp({ p, r, shade = '#2f7a52', on = true }: P & { shade?: string; on?: boolean }) {
  return (
    <G p={p} r={r}>
      <M g={cyl(0.09, 0.1, 0.03)} m={mat.metal('#c9a85a', 0.3)} p={[0, 0.015, 0]} />
      <M g={cyl(0.012, 0.012, 0.36)} m={mat.metal('#c9a85a', 0.3)} p={[0, 0.2, 0]} />
      <M g={geo('lshade', () => new THREE.CylinderGeometry(0.06, 0.16, 0.14, 24, 1, true))} m={std('shade' + shade, shade, { rough: 0.3, side: THREE.DoubleSide })} p={[0.05, 0.4, 0]} r={[0, 0, 0.25]} />
      {on && <mesh position={[0.05, 0.36, 0]} geometry={sph(0.045)} material={emit('bulb', '#fff0c8', 3)} />}
      {on && <pointLight position={[0.05, 0.3, 0.05]} color="#ffd59a" intensity={2.5} distance={3} decay={1.6} />}
    </G>
  )
}

// # pendant ceiling lamp
export function Pendant({ p, c = '#f2e7d0' }: { p: V3; c?: string }) {
  return (
    <group position={p}>
      <M g={cyl(0.006, 0.006, 0.8)} m={mat.paint('#222')} p={[0, 0.4, 0]} cast={false} />
      <M g={geo('pend', () => new THREE.SphereGeometry(0.26, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2))} m={std('pend' + c, c, { rough: 0.4, side: THREE.DoubleSide })} p={[0, 0, 0]} cast={false} />
      <mesh position={[0, -0.02, 0]} geometry={sph(0.09)} material={emit('pbulb', '#fff1cf', 3.2)} />
      <pointLight position={[0, -0.15, 0]} color="#ffd6a0" intensity={4} distance={6} decay={1.5} />
    </group>
  )
}

// # framed picture / poster (painted canvas)
export function Frame({ p, r, w = 0.6, h = 0.8, art, frame = '#3a2a20' }: P & { w?: number; h?: number; art: THREE.Texture; frame?: string }) {
  return (
    <G p={p} r={r}>
      <M g={rbox(w + 0.06, h + 0.06, 0.03, 0.008)} m={mat.paint(frame, 0.4)} />
      <mesh position={[0, 0, 0.017]}><planeGeometry args={[w, h]} /><meshStandardMaterial map={art} roughness={0.6} /></mesh>
    </G>
  )
}

// # cork board with pinned papers
export function CorkBoard({ p, r, w = 1.4, h = 1, pins = 7, seed = 2 }: P & { w?: number; h?: number; pins?: number; seed?: number }) {
  const cork = label('cork', 512, 384, (g) => {
    g.fillStyle = '#c07a3c'; g.fillRect(0, 0, 512, 384)
    for (let i = 0; i < 9000; i++) { g.fillStyle = Math.random() > 0.5 ? 'rgba(90,40,10,0.35)' : 'rgba(250,200,140,0.3)'; g.fillRect(Math.random() * 512, Math.random() * 384, 2, 2) }
  })
  const paper = label('pinpaper', 256, 320, (g) => {
    g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 256, 320); g.strokeStyle = '#7a8290'; g.lineWidth = 3
    for (let y = 60; y < 300; y += 26) { g.beginPath(); g.moveTo(24, y); g.lineTo(232 - (y % 3) * 30, y); g.stroke() }
    g.strokeStyle = '#c0392b'; g.lineWidth = 5; g.beginPath(); g.arc(70, 34, 18, 0, 6.3); g.stroke()
  })
  let k = seed
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647)
  return (
    <G p={p} r={r}>
      <M g={rbox(w + 0.08, h + 0.08, 0.04, 0.01)} m={mat.wood('#7a4426', 6)} />
      <mesh position={[0, 0, 0.022]}><planeGeometry args={[w, h]} /><meshStandardMaterial map={cork} roughness={1} /></mesh>
      {Array.from({ length: pins }, (_, i) => {
        const x = (rnd() - 0.5) * (w - 0.3), y = (rnd() - 0.5) * (h - 0.3)
        return (
          <group key={i} position={[x, y, 0.026]} rotation={[0, 0, (rnd() - 0.5) * 0.2]}>
            <mesh><planeGeometry args={[0.2, 0.25]} /><meshStandardMaterial map={paper} roughness={0.8} /></mesh>
            <mesh position={[0, 0.1, 0.01]} geometry={sph(0.012)} material={std('pin', '#d03a2a', { rough: 0.3 })} />
          </group>
        )
      })}
    </G>
  )
}

// # 90s desk phone (corded)
export function Phone({ p, r, c = '#e9e3d6', lift = 0 }: P & { c?: string; lift?: number }) {
  const pm = std('phone' + c, c, { rough: 0.35 })
  return (
    <G p={p} r={r}>
      <M g={rbox(0.24, 0.07, 0.2, 0.02)} m={pm} p={[0, 0.035, 0]} />
      <M g={rbox(0.12, 0.012, 0.1, 0.004)} m={mat.paint('#3a3a3a', 0.5)} p={[0.02, 0.072, 0.03]} r={[-0.2, 0, 0]} />
      <group position={[0, 0.09 + lift * 0.4, -0.04 + lift * 0.1]} rotation={[0, 0, lift * 0.6]}>
        <M g={rbox(0.26, 0.05, 0.06, 0.02)} m={pm} />
        <M g={rbox(0.07, 0.05, 0.08, 0.02)} m={pm} p={[-0.11, -0.02, 0]} />
        <M g={rbox(0.07, 0.05, 0.08, 0.02)} m={pm} p={[0.11, -0.02, 0]} />
      </group>
    </G>
  )
}

// # 90s fax machine (beige, paper tray, little screen + buttons)
export function Fax({ p, r, s = 1 }: P) {
  const body = std('fax', '#e6dcc8', { rough: 0.4 })
  return (
    <G p={p} r={r} s={s}>
      <M g={rbox(0.42, 0.13, 0.34, 0.03)} m={body} p={[0, 0.065, 0]} />
      <M g={rbox(0.3, 0.012, 0.16, 0.004)} m={mat.paint('#f7f5ee', 0.6)} p={[0, 0.18, -0.12]} r={[-0.9, 0, 0]} />
      <M g={rbox(0.12, 0.04, 0.03, 0.006)} m={emit('faxlcd', '#9fd7a0', 0.9)} p={[-0.1, 0.12, 0.15]} r={[-0.5, 0, 0]} />
      {[0, 1, 2, 3, 4, 5].map((i) => <M key={i} g={rbox(0.025, 0.012, 0.025, 0.005)} m={std('faxbtn', '#6b6f78', { rough: 0.5 })} p={[0.04 + (i % 3) * 0.04, 0.13, 0.08 + Math.floor(i / 3) * 0.04]} />)}
      <M g={rbox(0.08, 0.06, 0.12, 0.02)} m={body} p={[-0.25, 0.04, 0]} />
    </G>
  )
}

// # CRT computer monitor
export function CRT({ p, r }: P) {
  const b = std('crt', '#e2d8c4', { rough: 0.4 })
  return (
    <G p={p} r={r}>
      <M g={rbox(0.42, 0.36, 0.36, 0.04)} m={b} p={[0, 0.26, 0]} />
      <M g={rbox(0.34, 0.27, 0.02, 0.02)} m={emit('crtscr', '#7fb0d8', 0.8)} p={[0, 0.27, 0.18]} />
      <M g={rbox(0.24, 0.06, 0.2, 0.02)} m={b} p={[0, 0.03, 0]} />
      <M g={rbox(0.44, 0.025, 0.15, 0.008)} m={b} p={[0, 0.012, 0.32]} />
    </G>
  )
}

// # cardboard box (closed or open flaps)
export function Box({ p, r, w = 0.5, h = 0.4, d = 0.4, open = false, labelTex }: P & { w?: number; h?: number; d?: number; open?: boolean; labelTex?: THREE.Texture }) {
  const c = mat.card()
  return (
    <G p={p} r={r}>
      <M g={boxUV(w, h, d, 0.5, 0.5)} m={c} p={[0, h / 2, 0]} />
      {!open && <M g={box(w * 0.98, 0.004, 0.06)} m={mat.paint('#b9a37e', 0.3)} p={[0, h + 0.002, 0]} />}
      {open && [-1, 1].map((s) => <M key={s} g={boxUV(w, 0.01, d / 2, 0.5, 0.5)} m={c} p={[0, h + Math.sin(0.8) * d / 4, s * (d / 2 + Math.cos(0.8) * d / 4 - d / 4)]} r={[s * 0.8, 0, 0]} />)}
      {labelTex && <mesh position={[0, h / 2, d / 2 + 0.002]}><planeGeometry args={[w * 0.7, h * 0.5]} /><meshStandardMaterial map={labelTex} roughness={0.6} transparent /></mesh>}
    </G>
  )
}

// # bed with pillows and blanket
export function Bed({ p, r, c = '#e7d8c8', blanket = '#c96d5a' }: P & { c?: string; blanket?: string }) {
  return (
    <G p={p} r={r}>
      <M g={rbox(1.5, 0.3, 2.1, 0.04)} m={mat.wood('#8a5634', 7)} p={[0, 0.2, 0]} />
      <M g={rbox(1.6, 1.0, 0.08, 0.03)} m={mat.wood('#8a5634', 7)} p={[0, 0.55, -1.05]} />
      <M g={rbox(1.44, 0.22, 2.0, 0.08)} m={mat.fabric(c)} p={[0, 0.45, 0]} />
      <M g={rbox(1.48, 0.08, 1.3, 0.04)} m={mat.fabric(blanket)} p={[0, 0.58, 0.35]} />
      {[-0.35, 0.35].map((x) => <M key={x} g={rbox(0.55, 0.14, 0.36, 0.07)} m={mat.fabric('#f7f2ea')} p={[x, 0.62, -0.72]} />)}
    </G>
  )
}

// # free-standing mirror
export function Mirror({ p, r, h = 1.7 }: P & { h?: number }) {
  return (
    <G p={p} r={r}>
      <M g={rbox(0.62, h, 0.05, 0.02)} m={mat.wood('#d2b48a', 8)} p={[0, h / 2 + 0.05, 0]} r={[-0.06, 0, 0]} />
      <mesh position={[0, h / 2 + 0.05, 0.03]} rotation={[-0.06, 0, 0]}><planeGeometry args={[0.52, h - 0.1]} /><meshStandardMaterial color="#dfe9ee" metalness={1} roughness={0.05} envMapIntensity={1.6} /></mesh>
    </G>
  )
}

// # wardrobe with clothes rail visible (doors open)
export function Wardrobe({ p, r, clothes = ['#f4f1ea', '#c84a42', '#2f4f7a', '#e2b04a', '#3a3a3a'] }: P & { clothes?: string[] }) {
  const w = mat.wood('#e2cfae', 9)
  return (
    <G p={p} r={r}>
      <M g={rbox(1.3, 2.0, 0.06, 0.01)} m={w} p={[0, 1.0, -0.3]} />
      <M g={rbox(0.06, 2.0, 0.6, 0.01)} m={w} p={[-0.65, 1.0, 0]} />
      <M g={rbox(0.06, 2.0, 0.6, 0.01)} m={w} p={[0.65, 1.0, 0]} />
      <M g={rbox(1.3, 0.06, 0.6, 0.01)} m={w} p={[0, 2.0, 0]} />
      <M g={rbox(1.3, 0.06, 0.6, 0.01)} m={w} p={[0, 0.03, 0]} />
      <M g={cyl(0.012, 0.012, 1.2)} m={mat.metal()} p={[0, 1.8, 0]} r={[0, 0, Math.PI / 2]} />
      {clothes.map((c, i) => <M key={i} g={rbox(0.05, 0.8, 0.42, 0.02)} m={mat.fabric(c)} p={[-0.45 + i * 0.22, 1.36, 0]} />)}
    </G>
  )
}

// # simple 90s sedan (rounded), wheels turn with `spin`
export function Car({ p, r, c = '#c8423a', spin = 0, s = 1 }: P & { c?: string; spin?: number }) {
  const paint = std('car' + c, c, { rough: 0.25, metal: 0.4, env: 1.4 })
  const glass = mat.glass('#9cc4de', 0.7)
  const tyre = std('tyre', '#222226', { rough: 0.8 })
  return (
    <G p={p} r={r} s={s}>
      <M g={rbox(4.2, 0.62, 1.75, 0.18)} m={paint} p={[0, 0.62, 0]} />
      <M g={rbox(2.3, 0.55, 1.55, 0.2)} m={paint} p={[-0.2, 1.15, 0]} />
      <M g={rbox(2.1, 0.42, 1.58, 0.14)} m={glass} p={[-0.2, 1.17, 0]} />
      {[[1.35, 0.85], [-1.35, 0.85], [1.35, -0.85], [-1.35, -0.85]].map(([x, z], i) => (
        <group key={i} position={[x, 0.36, z]} rotation={[Math.PI / 2, spin, 0]}>
          <M g={cyl(0.36, 0.36, 0.24, 28)} m={tyre} />
          <M g={cyl(0.22, 0.22, 0.25, 20)} m={mat.metal('#d9dce2', 0.25)} />
        </group>
      ))}
      {[-0.6, 0.6].map((z) => <mesh key={z} position={[2.1, 0.72, z]} geometry={sph(0.11)} material={emit('head', '#fff6dc', 1.2)} />)}
      {[-0.65, 0.65].map((z) => <M key={z} g={rbox(0.05, 0.12, 0.3, 0.02)} m={emit('tail', '#ff3a2a', 1.1)} p={[-2.1, 0.75, z]} />)}
      <M g={rbox(0.12, 0.18, 4.25, 0.05)} m={mat.metal('#bfc3c9', 0.3)} p={[0, 0.4, 0]} r={[0, Math.PI / 2, 0]} />
    </G>
  )
}

// # palm tree (curved trunk + fronds)
export function Palm({ p, h = 6, f = 0, seed = 1 }: { p: V3; h?: number; f?: number; seed?: number }) {
  const trunk = std('palmt', '#a4825e', { rough: 0.9 })
  const frond = std('frond', '#4f9a44', { rough: 0.6, side: THREE.DoubleSide })
  const fg = geo('frondg', () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.5, 0.25, 2.2, -0.4); s.quadraticCurveTo(0.6, -0.05, 0, 0); return new THREE.ShapeGeometry(s, 10) })
  const seg = 8
  return (
    <group position={p}>
      {Array.from({ length: seg }, (_, i) => <M key={i} g={cyl(0.16 - i * 0.008, 0.18 - i * 0.008, h / seg + 0.02, 12)} m={trunk} p={[Math.sin(i / seg * 1.2 + seed) * 0.3, (i + 0.5) * (h / seg), 0]} />)}
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} geometry={fg} material={frond} position={[Math.sin(1.2 + seed) * 0.3, h, 0]} rotation={[0.3 + Math.sin(f / 40 + i) * 0.05, (i / 9) * Math.PI * 2, -0.2]} castShadow />)}
    </group>
  )
}

// # round leafy tree (low-poly clusters)
export function Tree({ p, h = 4, c = '#6fa344', s = 1, seed = 1 }: { p: V3; h?: number; c?: string; s?: number; seed?: number }) {
  const lm = std('tree' + c, c, { rough: 0.8, })
  const ico = geo('ico1', () => new THREE.IcosahedronGeometry(1, 1))
  let k = seed * 7 + 1
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647)
  return (
    <group position={p} scale={s}>
      <M g={cyl(0.12, 0.18, h * 0.55, 10)} m={std('bark', '#7a5638', { rough: 0.9 })} p={[0, h * 0.27, 0]} />
      {Array.from({ length: 6 }, (_, i) => <M key={i} g={ico} m={lm} p={[(rnd() - 0.5) * 1.4, h * 0.62 + rnd() * h * 0.3, (rnd() - 0.5) * 1.2]} s={0.7 + rnd() * 0.6} />)}
    </group>
  )
}

// # building facade block with window grid (painted texture)
export function Facade({ p, r, w = 8, h = 6, d = 4, c = '#f1d6b0', win = '#7fa8c8', rows = 2, cols = 4, awning }: P & { w?: number; h?: number; d?: number; c?: string; win?: string; rows?: number; cols?: number; awning?: string }) {
  const wall = mat.stucco(c)
  const items: React.ReactNode[] = []
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = -w / 2 + (w / cols) * (i + 0.5), y = (h / rows) * (j + 0.55)
    items.push(<group key={`${i}${j}`} position={[x, y, d / 2 + 0.02]}>
      <M g={rbox(0.9, 1.2, 0.05, 0.01)} m={mat.paint('#f7f2e8', 0.5)} />
      <M g={rbox(0.76, 1.06, 0.05, 0.01)} m={std('fwin' + win, win, { rough: 0.1, metal: 0.3, env: 1.6 })} p={[0, 0, 0.01]} />
      <M g={box(0.04, 1.06, 0.07)} m={mat.paint('#f7f2e8', 0.5)} />
    </group>)
  }
  return (
    <G p={p} r={r}>
      <M g={boxUV(w, h, d, 1.5, 1.5)} m={wall} p={[0, h / 2, 0]} />
      <M g={box(w + 0.2, 0.25, d + 0.2)} m={mat.paint('#e8dcc8', 0.7)} p={[0, h + 0.12, 0]} />
      {items}
      {awning && <M g={rbox(w * 0.5, 0.08, 1.1, 0.03)} m={std('awn' + awning, awning, { rough: 0.7 })} p={[0, 2.6, d / 2 + 0.55]} r={[0.25, 0, 0]} />}
    </G>
  )
}

// # scissors (open angle a), blades shiny; built along +x
export function Scissors({ p, r, s = 1, a = 0.35, handle = '#d8413a' }: P & { a?: number; handle?: string }) {
  const blade = mat.metal('#e4e7ec', 0.18)
  const h = std('sciss' + handle, handle, { rough: 0.35 })
  const ring = geo('sring', () => new THREE.TorusGeometry(0.032, 0.011, 10, 24))
  const bl = geo('sblade', () => { const sh = new THREE.Shape(); sh.moveTo(-0.03, 0.022); sh.lineTo(0.27, 0.006); sh.quadraticCurveTo(0.29, 0, 0.27, -0.006); sh.lineTo(-0.03, -0.02); sh.lineTo(-0.05, 0); return new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.002, bevelSegments: 2 }) })
  return (
    <G p={p} r={r} s={s}>
      {[-1, 1].map((k) => (
        <group key={k} rotation={[0, 0, (k * a) / 2]}>
          <mesh geometry={bl} material={blade} position={[0, 0, k * 0.004]} castShadow />
          <mesh geometry={ring} material={h} position={[-0.085, -k * 0.026, 0]} castShadow />
        </group>
      ))}
      <mesh geometry={sph(0.008)} material={mat.metal('#999', 0.3)} />
    </G>
  )
}

// # knitting machine (hosiery mill): base + cylinder head + spools on top
export function KnitMachine({ p, r, f = 0, run = true }: P & { f?: number; run?: boolean }) {
  const body = std('knit', '#4e7f8f', { rough: 0.45, metal: 0.3 })
  const spin = run ? f * 0.25 : 0
  return (
    <G p={p} r={r}>
      <M g={rbox(1.2, 0.9, 1.2, 0.06)} m={body} p={[0, 0.45, 0]} />
      <M g={cyl(0.45, 0.5, 0.5, 32)} m={mat.metal('#cfd3d8', 0.25)} p={[0, 1.15, 0]} r={[0, spin, 0]} />
      <M g={cyl(0.55, 0.55, 0.06, 32)} m={body} p={[0, 1.42, 0]} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        const col = ['#e9c9a6', '#2a2a2a', '#c48a6a', '#f0e6d8'][i % 4]
        return <group key={i} position={[Math.cos(a) * 0.4, 1.6, Math.sin(a) * 0.4]}>
          <M g={cyl(0.07, 0.07, 0.22, 14)} m={std('spool' + col, col, { rough: 0.8 })} />
          <M g={cyl(0.01, 0.01, 0.4)} m={mat.metal()} p={[0, 0.1, 0]} />
        </group>
      })}
      <M g={cyl(0.02, 0.02, 1.0)} m={mat.metal('#aaa')} p={[0, 1.9, 0]} />
      <M g={rbox(0.25, 0.18, 0.05, 0.02)} m={emit('knitlcd', '#ffb347', 1.0)} p={[0.4, 0.7, 0.61]} />
    </G>
  )
}

// # stack of cash bills
export function Cash({ p, r, n = 6, s = 1 }: P & { n?: number }) {
  const bill = label('bill', 256, 110, (g) => { g.fillStyle = '#b9d5a8'; g.fillRect(0, 0, 256, 110); g.strokeStyle = '#3f6a3a'; g.lineWidth = 6; g.strokeRect(8, 8, 240, 94); g.fillStyle = '#3f6a3a'; g.font = 'bold 60px serif'; g.fillText('$', 112, 76); g.beginPath(); g.arc(60, 55, 24, 0, 6.3); g.stroke(); g.beginPath(); g.arc(196, 55, 24, 0, 6.3); g.stroke() })
  const bm = std('bill', '#ffffff', { map: bill, rough: 0.8 })
  return <G p={p} r={r} s={s}>{Array.from({ length: n }, (_, i) => <M key={i} g={box(0.16, 0.01, 0.07)} m={bm} p={[(i % 2) * 0.005, i * 0.011 + 0.005, 0]} r={[0, (i % 3) * 0.04, 0]} />)}</G>
}


// # curtains: two soft folded panels either side of a window (x = window centre)
export function Curtains({ p, w = 1.6, h = 2.2, c = '#e9b8a0' }: { p: V3; w?: number; h?: number; c?: string }) {
  const g = geo('curt' + h, () => {
    const pg = new THREE.PlaneGeometry(0.45, h, 24, 1)
    const pos = pg.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 40) * 0.025)
    pg.computeVertexNormals(); return pg
  })
  const m = std('curt' + c, c, { rough: 0.9, side: THREE.DoubleSide })
  return <group position={p}>{[-1, 1].map((k) => <mesh key={k} geometry={g} material={m} position={[k * (w / 2 + 0.2), h / 2, 0.12]} castShadow receiveShadow />)}
    <M g={cyl(0.015, 0.015, w + 1.0)} m={mat.metal('#c9a85a', 0.3)} p={[0, h + 0.02, 0.12]} r={[0, 0, Math.PI / 2]} /></group>
}

// # string of warm fairy lights hanging in a sagging curve from a to b
export function FairyLights({ a, b, n = 18, sag = 0.25, c = '#ffd27a' }: { a: V3; b: V3; n?: number; sag?: number; c?: string }) {
  const pts = Array.from({ length: n }, (_, i) => { const k = i / (n - 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag, a[2] + (b[2] - a[2]) * k] as V3 })
  const wire = geo('fl' + a + b + sag, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 40, 0.004, 4))
  return <group>
    <mesh geometry={wire} material={mat.paint('#3a3a2a')} />
    {pts.map((q, i) => <mesh key={i} position={[q[0], q[1] - 0.03, q[2]]} geometry={sph(0.022, 10)} material={emit('fl' + c, c, 2.4)} />)}
  </group>
}

// # wall shelf with small objects (books, jar, frame, plant)
export function WallShelf({ p, r, w = 1.1 }: P & { w?: number }) {
  return (
    <G p={p} r={r}>
      <M g={rbox(w, 0.04, 0.22, 0.01)} m={mat.wood('#9a6a40', 11)} />
      {[0, 1, 2, 3].map((i) => <M key={i} g={rbox(0.04, 0.22 + (i % 2) * 0.04, 0.16, 0.005)} m={std('wsb' + i, ['#e2574c', '#2f4f7a', '#e2b04a', '#efe6d4'][i], { rough: 0.7 })} p={[-w / 2 + 0.1 + i * 0.045, 0.13 + (i % 2) * 0.02, 0]} />)}
      <M g={cyl(0.06, 0.06, 0.14, 16)} m={mat.glass('#ffe6c0', 0.5)} p={[0.05, 0.09, 0]} />
      <M g={cyl(0.06, 0.05, 0.1, 16)} m={mat.paint('#f2ede2', 0.4)} p={[w / 2 - 0.15, 0.07, 0]} />
      {[0, 1, 2, 3, 4].map((i) => <M key={'l' + i} g={sph(0.05, 8)} m={std('wsl', '#5a9a48', { rough: 0.7 })} p={[w / 2 - 0.15 + Math.cos(i) * 0.05, 0.15 + (i % 2) * 0.04, Math.sin(i) * 0.04]} />)}
    </G>
  )
}

// # vanity table with mirror, bottles and a stool
export function Vanity({ p, r }: P) {
  const wd = mat.paint('#f4ece0', 0.45)
  return (
    <G p={p} r={r}>
      <M g={rbox(1.1, 0.05, 0.45, 0.015)} m={wd} p={[0, 0.74, 0]} />
      {[-0.5, 0.5].map((x) => <M key={x} g={rbox(0.05, 0.74, 0.4, 0.01)} m={wd} p={[x, 0.37, 0]} />)}
      <M g={geo('vanmir', () => new THREE.CircleGeometry(0.34, 40))} m={std('vmir', '#e8f0f2', { metal: 1, rough: 0.05, env: 1.6 })} p={[0, 1.18, -0.2]} />
      <M g={geo('vanfr', () => new THREE.TorusGeometry(0.34, 0.025, 8, 40))} m={mat.metal('#d6b46a', 0.3)} p={[0, 1.18, -0.2]} />
      {[[-0.3, '#e2574c'], [-0.2, '#f2c6d8'], [0.25, '#9fd3c7'], [0.33, '#f3d36b']].map(([x, c], i) => <M key={i} g={cyl(0.03, 0.03, 0.12 + i * 0.02, 12)} m={mat.glass(c as string, 0.8)} p={[x as number, 0.83 + i * 0.01, 0.05]} />)}
      <M g={cyl(0.2, 0.18, 0.45, 20)} m={mat.fabric('#e9b8a0')} p={[0, 0.23, 0.45]} />
    </G>
  )
}

// # pair of shoes (heels) on the floor
export function Shoes({ p, r, c = '#c0392b' }: P & { c?: string }) {
  const m = std('shoe' + c, c, { rough: 0.3 })
  return <G p={p} r={r}>{[-0.07, 0.07].map((x) => <group key={x} position={[x, 0, 0]}><M g={rbox(0.08, 0.05, 0.22, 0.025)} m={m} p={[0, 0.03, 0]} /><M g={cyl(0.012, 0.008, 0.08)} m={m} p={[0, 0.04, -0.09]} /></group>)}</G>
}

// # wall clock
export function Clock({ p, r }: P) {
  const face = label('clockface', 256, 256, (g) => { g.fillStyle = '#fbf6ea'; g.beginPath(); g.arc(128, 128, 126, 0, 6.3); g.fill(); g.fillStyle = '#3a2519'; for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; g.fillRect(128 + Math.cos(a) * 100 - 4, 128 + Math.sin(a) * 100 - 4, 8, 8) } g.strokeStyle = '#3a2519'; g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 60); g.moveTo(128, 128); g.lineTo(175, 150); g.stroke() })
  return <G p={p} r={r}><M g={cyl(0.2, 0.2, 0.04, 32)} m={mat.paint('#2f4f7a', 0.4)} r={[Math.PI / 2, 0, 0]} /><mesh position={[0, 0, 0.021]}><circleGeometry args={[0.17, 32]} /><meshStandardMaterial map={face} roughness={0.6} /></mesh></G>
}
