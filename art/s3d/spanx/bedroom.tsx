// art/s3d/spanx/bedroom.tsx — Sara's Atlanta apartment bedroom, evening (party prep + the scissors moment)
import React, { useMemo } from 'react'
import * as THREE from 'three'
import { M, std, type V3 } from '../look'
import { mat, label, Lights } from '../mats'
import { Room, Window, Bed, Wardrobe, Mirror, Lamp, Plant, Frame, Box, Curtains, FairyLights, WallShelf, Vanity, Shoes, Clock } from '../props'
import { Dust, CardProp } from '../fx'

// # sheer tan pantyhose, drawn in the cast's ink style (flat card prop).
// `feet` = draw the feet (false after the cut); the cut-off feet are their own cards.
const INK = '#3a2519'
function drawHose(g: CanvasRenderingContext2D, W: number, H: number, feet: boolean) {
  const sheer = '#d9a37c', dark = '#b97f5a'
  g.lineJoin = 'round'; g.lineCap = 'round'
  // waistband
  g.beginPath(); g.roundRect(W * 0.18, H * 0.02, W * 0.64, H * 0.07, 10); g.fillStyle = dark; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke()
  // panty part + two legs as one outlined shape
  const legEnd = feet ? 0.9 : 0.8
  g.beginPath()
  g.moveTo(W * 0.2, H * 0.09); g.lineTo(W * 0.8, H * 0.09)
  g.quadraticCurveTo(W * 0.86, H * 0.25, W * 0.74, H * 0.32)
  g.lineTo(W * 0.72, H * legEnd); g.lineTo(W * 0.55, H * legEnd); g.lineTo(W * 0.53, H * 0.36)
  g.quadraticCurveTo(W * 0.5, H * 0.33, W * 0.47, H * 0.36)
  g.lineTo(W * 0.45, H * legEnd); g.lineTo(W * 0.28, H * legEnd); g.lineTo(W * 0.26, H * 0.32)
  g.quadraticCurveTo(W * 0.14, H * 0.25, W * 0.2, H * 0.09); g.closePath()
  const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, dark); gr.addColorStop(0.3, sheer); gr.addColorStop(0.5, '#e8bb98'); gr.addColorStop(0.7, sheer); gr.addColorStop(1, dark)
  g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke()
  // sheer sheen stripes
  g.globalAlpha = 0.35; g.strokeStyle = '#fff3e4'; g.lineWidth = 6
  for (const x of [0.33, 0.62]) { g.beginPath(); g.moveTo(W * x, H * 0.38); g.lineTo(W * (x + 0.01), H * (legEnd - 0.05)); g.stroke() }
  g.globalAlpha = 1
  if (feet) for (const x of [0.365, 0.635]) drawFoot(g, W * x, H * 0.9, W * 0.1)
  else { g.setLineDash([10, 10]); g.strokeStyle = INK; g.lineWidth = 5; for (const [a, b] of [[0.28, 0.45], [0.55, 0.72]]) { g.beginPath(); g.moveTo(W * a, H * 0.8); g.lineTo(W * b, H * 0.8); g.stroke() } g.setLineDash([]) }
}
function drawFoot(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.beginPath(); g.moveTo(x - r * 0.85, y); g.lineTo(x + r * 0.85, y); g.quadraticCurveTo(x + r * 0.95, y + r * 0.8, x + r * 0.2, y + r * 0.95); g.quadraticCurveTo(x - r * 1.6, y + r * 1.1, x - r * 0.85, y); g.closePath()
  g.fillStyle = '#b97f5a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke()
}
export function Pantyhose({ p, r = [0, 0, 0], s = 1, cut = 0, flat = false }: { p: V3; r?: V3; s?: number; cut?: number; flat?: boolean }) {
  const w = 0.5, h = 0.95
  const feet = cut < 0.02
  return (
    <group position={p} rotation={r} scale={s}>
      <CardProp id={feet ? 'hose' : 'hosecut'} w={w} h={h} p={[0, -h / 2, 0]} draw={(g, W, H) => drawHose(g, W, H, feet)} shadow={!flat} />
      {!feet && [-1, 1].map((k) => (
        <CardProp key={k} id="hosefoot" w={0.12} h={0.12} p={[k * 0.067 + k * cut * 0.05, -h * 0.84 - cut * 0.55, 0.02]} r={[0, 0, k * cut * 1.4]}
          draw={(g, W, H) => { g.beginPath(); g.moveTo(W * 0.08, H * 0.05); g.lineTo(W * 0.92, H * 0.05); g.lineTo(W * 0.9, H * 0.3); g.lineTo(W * 0.1, H * 0.3); g.closePath(); g.fillStyle = '#d9a37c'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); drawFoot(g, W * 0.5, H * 0.3, W * 0.34) }} />
      ))}
    </group>
  )
}

// # white trousers on a hanger
export function WhitePants({ p, r }: { p: V3; r?: V3 }) {
  const w = mat.fabric('#f7f4ec')
  return (
    <group position={p} rotation={r}>
      <M g={useMemo(() => new THREE.TorusGeometry(0.2, 0.008, 6, 24, Math.PI), [])} m={mat.metal('#bba06a', 0.3)} p={[0, 0, 0]} />
      <M g={useMemo(() => new THREE.CylinderGeometry(0.004, 0.004, 0.12), [])} m={mat.metal('#bba06a', 0.3)} p={[0, 0.25, 0]} />
      {[-1, 1].map((k) => <M key={k} g={useMemo(() => new THREE.BoxGeometry(0.17, 0.95, 0.05), [])} m={w} p={[k * 0.1, -0.48, 0]} r={[0, 0, k * 0.04]} />)}
      <M g={useMemo(() => new THREE.BoxGeometry(0.38, 0.08, 0.06), [])} m={w} p={[0, -0.02, 0]} />
    </group>
  )
}

export const Bedroom = ({ f, dusk = 1, hose = true }: { f: number; dusk?: number; hose?: boolean }) => {
  const poster = label('bedposter', 300, 400, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 400); gr.addColorStop(0, '#f6b27a'); gr.addColorStop(1, '#e2574c'); g.fillStyle = gr; g.fillRect(0, 0, 300, 400)
    g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(150, 170, 70, 0, 6.3); g.fill(); g.fillStyle = '#5a2a3a'; g.fillRect(0, 280, 300, 120)
  })
  const photo = label('bedphoto', 300, 240, (g) => { g.fillStyle = '#9fc6d8'; g.fillRect(0, 0, 300, 240); g.fillStyle = '#f2d8b0'; g.fillRect(0, 170, 300, 70); g.fillStyle = '#3f7a4a'; g.beginPath(); g.arc(80, 170, 60, Math.PI, 0); g.fill() })
  return (
    <group>
      <Lights
        sun={{ from: [-3.2, 2.6, -7.5], to: [0.2, 0, 0.6], color: '#ffb36e', i: 4.2 * dusk, size: 6 }}
        sky="#ffd9b8" ground="#8a5a50" hemi={0.55} env={0.4}
        fill={[{ p: [2.4, 1.7, 1.8], color: '#ffb877', i: 5, d: 6 }, { p: [-1.2, 2.4, 3.2], color: '#ffe2c4', i: 3, d: 7 }]}
      />
      <Room w={7} d={9} h={3.1} floor={mat.planks('#c08a5a')} wall={mat.plaster('#efc9b4')} right ceiling win={{ x: -1.3, y: 0.9, w: 1.6, h: 1.5 }} />
      <Window p={[-1.3, 0.9, -3]} w={1.6} h={1.5} blinds={0.55} outside="#ffb98a" />
      <Curtains p={[-1.3, 0.1, -2.95]} w={1.6} h={2.6} c="#e7a98f" />
      <FairyLights a={[-3.3, 2.85, -2.86]} b={[3.3, 2.85, -2.86]} sag={0.22} n={26} />
      <WallShelf p={[2.2, 1.45, -2.78]} w={1.2} />
      <Vanity p={[-0.2, 0, -2.6]} />
      <Shoes p={[0.9, 0, -1.4]} r={[0, 0.6, 0]} />
      <Shoes p={[-1.6, 0, -0.4]} r={[0, -0.4, 0]} c="#e2b04a" />
      <Clock p={[-0.2, 2.35, -2.88]} />
      {/* rug */}
      <M g={useMemo(() => new THREE.CylinderGeometry(1.3, 1.3, 0.015, 48), [])} m={mat.fabric('#c98f6c')} p={[0.1, 0.008, 0.3]} s={[1.3, 1, 0.9] as any} cast={false} />
      <Bed p={[2.2, 0, -1.6]} blanket="#c5675e" />
      <Wardrobe p={[-2.8, 0, -2.2]} r={[0, 0.5, 0]} />
      <WhitePants p={[-2.05, 1.95, -1.7]} r={[0, 0.5, 0]} />
      <Mirror p={[-2.95, 0, -0.9]} r={[0, 1.2, 0]} />
      {/* nightstand + lamp */}
      <M g={useMemo(() => new THREE.BoxGeometry(0.5, 0.55, 0.42), [])} m={mat.wood('#a66b40', 4)} p={[1.0, 0.275, -2.55]} />
      <Lamp p={[1.0, 0.55, -2.55]} shade="#f0d7a8" />
      <Plant p={[-2.9, 0, 0.2]} s={1.4} f={f} />
      <Frame p={[1.15, 1.95, -2.88]} w={0.5} h={0.66} art={poster} />
      <Frame p={[2.4, 2.25, -2.88]} w={0.6} h={0.45} art={photo} />
      <Box p={[-2.2, 0, 0.9]} r={[0, 0.4, 0]} w={0.45} h={0.3} d={0.35} open />
      {hose && <Pantyhose p={[1.7, 0.69, -0.5]} r={[-Math.PI / 2, 0, 1.2]} s={0.8} flat />}
      <Dust min={[-3, 0.2, -2.8]} max={[2.5, 2.8, 1.5]} f={f} n={160} />
    </group>
  )
}
