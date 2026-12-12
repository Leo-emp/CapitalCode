// art/s3d/cutout.tsx
// -----------------------------------------------------------------------------
// The S3D cast: flat 2D cut-out people (big round heads, tube bodies, bendy
// arms with elbows, stick legs, thick brown ink outline, paper grain) drawn on a
// canvas every frame and stood up in the 3D world as a lit card that faces the
// camera and casts a real silhouette shadow.
//
// Everything about a person is data:
//   Look  = who they are (hair, clothes, age, glasses ...)
//   Pose  = what the body does (arm angles, walk, lean, held prop slot)
//   Face  = what the face does (mood, blink, eye direction, talking)
// so a shot can change mood ON the spoken word just by switching Face.mood.
// -----------------------------------------------------------------------------
import React, { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { rng } from './look'

export type Mood = 'neutral' | 'smile' | 'grin' | 'laugh' | 'proud' | 'angry' | 'furious' | 'sad' | 'shock' | 'determined' | 'smug' | 'worried' | 'focus'
export type Hair = 'side' | 'kid' | 'white' | 'bald' | 'slick' | 'bob' | 'bun' | 'curly'
export type Outfit = 'shirt' | 'suit' | 'overall' | 'tee' | 'sweater' | 'coat' | 'apron' | 'dress'
export type Look = {
  skin?: string; hair?: Hair; hairColor?: string
  outfit?: Outfit; top?: string; top2?: string; tie?: string; pants?: string; shoes?: string
  glasses?: boolean; mustache?: boolean; beard?: boolean; stripes?: string
  kid?: boolean; old?: boolean; fem?: boolean; build?: number // 1 = normal width
  seed?: number
}
export type Arm = [number, number] // [shoulder deg from straight down, + = away from body ; elbow bend deg, + = forearm swings up/in]
export type Pose = { armL?: Arm; armR?: Arm; walk?: number; stride?: number; lean?: number; tilt?: number; bob?: number; armsFront?: boolean }
export type Face = { mood?: Mood; blink?: number; look?: [number, number]; talk?: number; back?: boolean; sweat?: number }

const INK = '#3a2519'
const W = 1000, H = 2000

// ---------- small drawing helpers ----------
type G = CanvasRenderingContext2D
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2) }
function fillInk(g: G, fill: string | CanvasGradient, lw = 9) { g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke() }
function shade(c: string, k: number) { // k<0 darker, k>0 lighter
  const n = parseInt(c.slice(1), 16); let r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255
  if (k < 0) { r *= 1 + k; gg *= 1 + k; b *= 1 + k } else { r += (255 - r) * k; gg += (255 - gg) * k; b += (255 - b) * k }
  return `rgb(${r | 0},${gg | 0},${b | 0})`
}
// soft "airbrushed" body shading like the ref: light centre, darker edges
function bodyGrad(g: G, x0: number, x1: number, c: string) {
  const gr = g.createLinearGradient(x0, 0, x1, 0)
  gr.addColorStop(0, shade(c, -0.16)); gr.addColorStop(0.28, shade(c, 0.12)); gr.addColorStop(0.55, c); gr.addColorStop(1, shade(c, -0.2))
  return gr
}
// a tube limb: ink outline stroke, then colour stroke, then a thin highlight
function tube(g: G, pts: [number, number][], w: number, c: string) {
  const path = () => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p) }
  g.lineCap = 'round'; g.lineJoin = 'round'
  path(); g.strokeStyle = INK; g.lineWidth = w + 18; g.stroke()
  path(); g.strokeStyle = c; g.lineWidth = w; g.stroke()
  path(); g.strokeStyle = shade(c, 0.22); g.lineWidth = w * 0.28; g.globalAlpha = 0.55; g.stroke(); g.globalAlpha = 1
}
function hand(g: G, x: number, y: number, a: number, skin: string, s = 1) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s)
  ell(g, 0, 0, 40, 36); fillInk(g, skin, 8)
  ell(g, -26, -20, 15, 13, -0.6); fillInk(g, skin, 7) // thumb
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(8, -14); g.lineTo(26, -6); g.moveTo(10, 2); g.lineTo(30, 8); g.stroke()
  g.restore()
}
function limb2(sx: number, sy: number, a1: number, a2: number, l1: number, l2: number, side: -1 | 1) {
  const r1 = (a1 * Math.PI) / 180, r2 = ((a1 + a2) * Math.PI) / 180
  const ex = sx + side * Math.sin(r1) * l1, ey = sy + Math.cos(r1) * l1
  const hx = ex + side * Math.sin(r2) * l2, hy = ey + Math.cos(r2) * l2
  return { e: [ex, ey] as [number, number], h: [hx, hy] as [number, number], ang: side * -r2 }
}

// ---------- the person ----------
export function drawPerson(g: G, look: Look, pose: Pose, face: Face) {
  g.clearRect(0, 0, W, H)
  const L = { skin: '#f4c9a0', hair: 'side' as Hair, hairColor: '#4b2c1d', outfit: 'shirt' as Outfit, top: '#f3f1ec', top2: '#6f7f99', tie: undefined as string | undefined, pants: '#7b7f8a', shoes: '#4a2c1e', build: 1, ...look }
  const kidK = L.kid ? 0.8 : 1
  const cx = W / 2
  const headR = 345 * (L.kid ? 0.96 : 1)
  const bob = pose.bob ?? 0
  const headY = (L.kid ? 620 : 440) + bob * 10
  const torsoTop = headY + headR * 0.8, torsoBot = L.kid ? 1470 : 1370
  const legTop = torsoBot - 20, footY = 1925
  const bw = 155 * L.build * kidK // half torso width at the hips
  g.save()
  // lean: rotate the whole body around the feet
  g.translate(cx, footY); g.rotate(((pose.lean ?? 0) * Math.PI) / 180); g.translate(-cx, -footY)

  // ---- legs (walk = swing phase) ----
  const walk = pose.walk, stride = pose.stride ?? 1
  const swing = walk === undefined ? 0 : Math.sin(walk * Math.PI * 2) * 16 * stride
  const lift = walk === undefined ? [0, 0] : [Math.max(0, Math.sin(walk * Math.PI * 2)) * 30, Math.max(0, -Math.sin(walk * Math.PI * 2)) * 30]
  const legs: [number, number, number][] = [[-48, swing, lift[0]], [48, -swing, lift[1]]]
  for (const [dx, sw, up] of legs) {
    const top: [number, number] = [cx + dx * kidK, legTop]
    const len = footY - legTop - 40
    const fx = top[0] + Math.sin(((dx < 0 ? -1 : 1) * Math.abs(sw) * 0.5 * Math.PI) / 180) * len, fy = top[1] + Math.cos((sw * Math.PI) / 180) * len - up
    tube(g, [top, [fx, fy]], 44 * kidK, L.pants)
    // shoe (points outward)
    const out = dx < 0 ? -1 : 1
    g.save(); g.translate(fx + out * 22, fy + 22); ell(g, 0, 0, 62, 30, out * 0.08); fillInk(g, L.shoes, 8)
    ell(g, out * 18, -8, 22, 9); g.fillStyle = shade(L.shoes, 0.3); g.globalAlpha = 0.6; g.fill(); g.globalAlpha = 1; g.restore()
  }

  // ---- arms behind the body (when not armsFront) ----
  const armL = pose.armL ?? [10, 8], armR = pose.armR ?? [10, 8]
  const shY = torsoTop + 70
  const sleeve = L.outfit === 'suit' || L.outfit === 'coat' ? L.top2 : L.outfit === 'tee' && !L.stripes ? L.skin : L.outfit === 'overall' ? L.top : L.top
  const arms = () => {
    for (const [arm, side] of [[armL, -1], [armR, 1]] as [Arm, -1 | 1][]) {
      const sx = cx + side * (bw - 22), sy = shY
      const { e, h, ang } = limb2(sx, sy, arm[0], arm[1], 190 * kidK, 175 * kidK, side)
      tube(g, [[sx, sy], e, h], 50 * kidK, sleeve)
      if (L.outfit === 'tee') { tube(g, [[sx, sy], [sx + (e[0] - sx) * 0.35, sy + (e[1] - sy) * 0.35]], 58 * kidK, L.top) }
      hand(g, h[0], h[1], ang + (side < 0 ? Math.PI : 0) * 0, L.skin, kidK)
    }
  }

  // ---- torso: jar shape (rounded shoulders, wider hips) ----
  const torso = () => {
    g.beginPath()
    const tw = bw * 0.9
    g.moveTo(cx - tw, torsoTop + 60)
    g.quadraticCurveTo(cx - tw, torsoTop, cx - tw + 70, torsoTop)
    g.lineTo(cx + tw - 70, torsoTop)
    g.quadraticCurveTo(cx + tw, torsoTop, cx + tw, torsoTop + 60)
    g.lineTo(cx + bw, torsoBot - 60)
    g.quadraticCurveTo(cx + bw, torsoBot, cx + bw - 60, torsoBot)
    g.lineTo(cx - bw + 60, torsoBot)
    g.quadraticCurveTo(cx - bw, torsoBot, cx - bw, torsoBot - 60)
    g.closePath()
  }
  torso(); fillInk(g, bodyGrad(g, cx - bw, cx + bw, L.top), 10)
  g.save(); torso(); g.clip()
  // outfit details (clipped to torso)
  if (L.stripes) { g.fillStyle = L.stripes; for (let y = torsoTop + 40; y < torsoBot; y += 70) g.fillRect(cx - bw - 10, y, bw * 2 + 20, 30) }
  if (L.outfit === 'shirt' || L.outfit === 'suit') {
    // collar + tie + buttons
    if (L.tie) { g.beginPath(); g.moveTo(cx - 16, torsoTop + 40); g.lineTo(cx + 16, torsoTop + 40); g.lineTo(cx + 24, torsoBot - 150); g.lineTo(cx, torsoBot - 115); g.lineTo(cx - 24, torsoBot - 150); g.closePath(); fillInk(g, L.tie, 6) }
    else { g.fillStyle = INK; for (let y = torsoTop + 120; y < torsoBot - 80; y += 95) { ell(g, cx, y, 7, 7); g.fill() } }
  }
  if (L.outfit === 'suit' || L.outfit === 'coat') {
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 30, torsoTop - 5); g.lineTo(cx + s * 95, torsoBot - 120); g.lineTo(cx + s * 70, torsoBot + 10); g.lineTo(cx + s * (bw + 20), torsoBot + 10); g.lineTo(cx + s * (bw + 20), torsoTop - 5); g.closePath(); fillInk(g, bodyGrad(g, cx - bw, cx + bw, L.top2), 8) }
  }
  if (L.outfit === 'overall') { g.fillStyle = shade(L.top, -0.12); for (let y = torsoTop + 110; y < torsoBot - 60; y += 110) { ell(g, cx, y, 9, 9); g.fill() } g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - bw * 0.6, torsoTop + 240); g.lineTo(cx - bw * 0.2, torsoTop + 240); g.stroke() }
  if (L.outfit === 'apron') { g.beginPath(); g.roundRect(cx - bw * 0.75, torsoTop + 140, bw * 1.5, torsoBot - torsoTop, 30); fillInk(g, '#fbfaf6', 7) }
  if (L.outfit === 'sweater') { g.strokeStyle = shade(L.top, -0.25); g.lineWidth = 5; for (let x = cx - bw; x < cx + bw; x += 22) { g.beginPath(); g.moveTo(x, torsoBot - 50); g.lineTo(x, torsoBot); g.stroke() } }
  // belt
  if (L.outfit === 'shirt' || L.outfit === 'overall' || L.outfit === 'tee') { g.fillStyle = shade(L.shoes, -0.1); g.fillRect(cx - bw - 10, torsoBot - 46, bw * 2 + 20, 30); g.fillStyle = '#d9b45a'; g.fillRect(cx - 18, torsoBot - 50, 36, 38) }
  g.restore()
  torso(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke()
  // collar wings on top of the outline
  if (L.outfit === 'shirt' || L.outfit === 'suit') for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx, torsoTop + 50); g.lineTo(cx + s * 70, torsoTop - 6); g.lineTo(cx + s * 12, torsoTop - 8); g.closePath(); fillInk(g, L.outfit === 'suit' ? '#f6f4ef' : shade(L.top, 0.1), 6) }

  arms()

  // ---- head ----
  g.save()
  g.translate(cx, headY); g.rotate(((pose.tilt ?? 0) * Math.PI) / 180); g.translate(-cx, -headY)
  drawHead(g, cx, headY, headR, L, face)
  g.restore()
  g.restore()

  // ---- paper grain + soft airbrush (only on drawn pixels) ----
  // the grain picture is painted once per seed and stamped with source-atop,
  // so re-drawing a person every frame stays fast
  g.save(); g.globalCompositeOperation = 'source-atop'
  g.drawImage(grainLayer(L.seed ?? 7), 0, 0)
  g.restore()
}

const GRAIN = new Map<number, HTMLCanvasElement>()
function grainLayer(seed: number) {
  if (GRAIN.has(seed)) return GRAIN.get(seed)!
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const g = c.getContext('2d')!
  const r = rng(seed)
  for (let i = 0; i < 70; i++) { // big soft watercolour blotches
    const x = r() * W, y = r() * H, rr = 60 + r() * 200
    const gr = g.createRadialGradient(x, y, 0, x, y, rr)
    const dark = r() > 0.5
    gr.addColorStop(0, dark ? 'rgba(90,50,30,0.07)' : 'rgba(255,255,245,0.08)'); gr.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2)
  }
  for (let i = 0; i < 26000; i++) { // fine paper tooth
    g.fillStyle = r() > 0.5 ? 'rgba(60,35,20,0.09)' : 'rgba(255,255,250,0.10)'
    g.fillRect(r() * W, r() * H, 1 + r() * 2.2, 1 + r() * 2.2)
  }
  const vg = g.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, 'rgba(255,250,235,0.06)'); vg.addColorStop(1, 'rgba(60,30,20,0.12)')
  g.fillStyle = vg; g.fillRect(0, 0, W, H)
  GRAIN.set(seed, c)
  return c
}

function drawHead(g: G, cx: number, cy: number, R: number, L: Required<Pick<Look, 'skin' | 'hair' | 'hairColor'>> & Look, f: Face) {
  const mood = f.mood ?? 'smile'
  const skin = L.skin
  // ears
  for (const s of [-1, 1]) { ell(g, cx + s * R * 0.97, cy + 40, 48, 60); fillInk(g, skin, 9); ell(g, cx + s * R * 0.97, cy + 40, 20, 30); g.fillStyle = shade(skin, -0.15); g.fill() }
  // back hair (long styles)
  if (L.hair === 'bob') {
    g.beginPath(); g.moveTo(cx - R * 1.08, cy + R * 0.62)
    g.bezierCurveTo(cx - R * 1.25, cy - R * 0.2, cx - R * 1.0, cy - R * 1.15, cx, cy - R * 1.14)
    g.bezierCurveTo(cx + R * 1.0, cy - R * 1.15, cx + R * 1.25, cy - R * 0.2, cx + R * 1.08, cy + R * 0.62)
    g.quadraticCurveTo(cx + R * 0.9, cy + R * 0.74, cx + R * 0.7, cy + R * 0.6)
    g.lineTo(cx - R * 0.7, cy + R * 0.6); g.quadraticCurveTo(cx - R * 0.9, cy + R * 0.74, cx - R * 1.08, cy + R * 0.62)
    g.closePath(); fillInk(g, shade(L.hairColor, -0.08), 10)
  }
  // skull
  ell(g, cx, cy, R, R * 1.02)
  const sg = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R * 1.05)
  sg.addColorStop(0, shade(skin, 0.14)); sg.addColorStop(0.65, skin); sg.addColorStop(1, shade(skin, -0.12))
  fillInk(g, sg, 10)
  // cheeks
  for (const s of [-1, 1]) { const gr = g.createRadialGradient(cx + s * 150, cy + 95, 0, cx + s * 150, cy + 95, 70); gr.addColorStop(0, 'rgba(240,120,110,0.32)'); gr.addColorStop(1, 'rgba(240,120,110,0)'); g.fillStyle = gr; g.fillRect(cx + s * 150 - 70, cy + 25, 140, 140) }
  if (L.old) { g.strokeStyle = shade(skin, -0.3); g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 190, cy + 30, 24, -0.4 + (s > 0 ? Math.PI : 0), 0.4 + (s > 0 ? Math.PI : 0)); g.stroke() } g.beginPath(); g.moveTo(cx - 60, cy - 150); g.quadraticCurveTo(cx, cy - 162, cx + 60, cy - 150); g.stroke() }

  if (f.back) { // seen from behind: the hair covers the whole head
    ell(g, cx, cy - 4, R * 1.02, R * 1.03); fillInk(g, L.hairColor, 10)
    g.strokeStyle = shade(L.hairColor, 0.25); g.lineWidth = 7; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 60, cy - R * 0.9); g.quadraticCurveTo(cx + i * 70, cy, cx + i * 50, cy + R * 0.8); g.stroke() }
    return
  }
  // eyes
  const eyeY = cy - 5, ex = 98, rx = 70, ry = 80
  const look = f.look ?? [0, 0]
  const blink = f.blink ?? 0
  // lid coverage from the top (0..1) and slant (+ = inner corner lower = angry)
  let lid = 0, slant = 0, lower = 0
  switch (mood) {
    case 'angry': lid = 0.42; slant = 0.35; break
    case 'furious': lid = 0.36; slant = 0.5; break
    case 'determined': case 'focus': lid = 0.4; slant = 0.18; break
    case 'smug': lid = 0.5; slant = -0.05; lower = 0.12; break
    case 'sad': lid = 0.38; slant = -0.35; break
    case 'worried': lid = 0.12; slant = -0.25; break
    case 'proud': lid = 1; break
    case 'laugh': lid = 0.0; lower = 0.25; break
    case 'shock': lid = 0; break
    default: lid = 0.05
  }
  lid = Math.max(lid, blink)
  for (const s of [-1, 1]) {
    const x = cx + s * ex
    if (lid >= 0.98) { // closed happy eyes (proud / blink)
      g.strokeStyle = INK; g.lineWidth = 11; g.beginPath()
      if (mood === 'proud' || mood === 'laugh') g.arc(x, eyeY + 20, 48, Math.PI * 1.15, Math.PI * 1.85)
      else { g.moveTo(x - 55, eyeY + 10); g.quadraticCurveTo(x, eyeY + 32, x + 55, eyeY + 10) }
      g.stroke(); continue
    }
    const sry = mood === 'shock' ? ry * 1.08 : ry
    ell(g, x, eyeY, rx, sry); fillInk(g, '#fffdf7', 9)
    g.save(); ell(g, x, eyeY, rx, sry); g.clip()
    const pr = mood === 'shock' ? 20 : 29
    ell(g, x + look[0] * 26 + s * -4, eyeY + 8 + look[1] * 22, pr, pr * 1.08); g.fillStyle = '#20140e'; g.fill()
    ell(g, x + look[0] * 26 + s * -4 - 9, eyeY - 4 + look[1] * 22, 9, 9); g.fillStyle = '#ffffff'; g.fill()
    // eyelid (skin) from the top, slanted
    if (lid > 0) {
      const top = eyeY - sry - 4, yIn = top + sry * 2 * (lid + slant * 0.5), yOut = top + sry * 2 * (lid - slant * 0.5)
      const inner = x - s * rx, outer = x + s * rx
      g.beginPath(); g.moveTo(inner - s * 10, top - 10); g.lineTo(outer + s * 10, top - 10); g.lineTo(outer + s * 10, yOut); g.lineTo(inner - s * 10, yIn); g.closePath()
      g.fillStyle = shade(skin, -0.04); g.fill()
      g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(outer + s * 10, yOut); g.lineTo(inner - s * 10, yIn); g.stroke()
    }
    if (lower > 0) { const yb = eyeY + sry - sry * 2 * lower; g.fillStyle = shade(skin, -0.04); g.fillRect(x - rx - 5, yb, rx * 2 + 10, sry); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(x - rx, yb + 4); g.quadraticCurveTo(x, yb - 10, x + rx, yb + 4); g.stroke() }
    g.restore()
    ell(g, x, eyeY, rx, sry); g.strokeStyle = INK; g.lineWidth = 9; g.stroke()
    if (L.fem) { // three lashes on the outer top corner
      g.lineWidth = 8; g.lineCap = 'round'
      for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + s * (0.55 + k * 0.32); const x0 = x + Math.cos(a) * rx * 0.98, y0 = eyeY + Math.sin(a) * sry * 0.98; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(a) * 26, y0 + Math.sin(a) * 26 - 6); g.stroke() }
    }
  }
  // brows
  g.strokeStyle = shade(L.hairColor === '#e9e6e0' ? '#8d8880' : L.hairColor, -0.2); g.lineCap = 'round'; g.lineWidth = 20
  for (const s of [-1, 1]) {
    const x = cx + s * ex, by = eyeY - ry - 38
    let inner = 0, outer = 0, arch = -16
    switch (mood) {
      case 'angry': case 'furious': inner = 42; outer = -14; arch = 0; break
      case 'determined': case 'focus': inner = 26; outer = -6; arch = -4; break
      case 'sad': case 'worried': inner = -30; outer = 18; arch = -4; break
      case 'shock': inner = -34; outer = -34; arch = -22; break
      case 'smug': inner = 8; outer = -16; break
      case 'laugh': case 'grin': case 'proud': inner = -10; outer = -6; arch = -20; break
    }
    g.beginPath(); g.moveTo(x - s * 62, by + inner); g.quadraticCurveTo(x, by + arch + (inner + outer) / 2 - 8, x + s * 62, by + outer); g.stroke()
  }
  // nose
  g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx + 6, cy + 62); g.quadraticCurveTo(cx + 26, cy + 92, cx - 6, cy + 100); g.stroke()
  // mouth
  const my = cy + 168, talk = f.talk ?? 0
  const openMouth = (w: number, h: number, teeth = true, tongue = true) => {
    g.beginPath(); g.moveTo(cx - w, my - 6); g.quadraticCurveTo(cx, my - 14, cx + w, my - 6); g.quadraticCurveTo(cx + w * 0.9, my + h, cx, my + h); g.quadraticCurveTo(cx - w * 0.9, my + h, cx - w, my - 6); g.closePath()
    fillInk(g, '#6b1f1c', 9)
    g.save(); g.clip()
    if (teeth) { g.fillStyle = '#ffffff'; g.fillRect(cx - w, my - 20, w * 2, 26) }
    if (tongue) { ell(g, cx, my + h * 0.92, w * 0.55, h * 0.42); g.fillStyle = '#e46b6b'; g.fill() }
    g.restore()
    g.beginPath(); g.moveTo(cx - w, my - 6); g.quadraticCurveTo(cx, my - 14, cx + w, my - 6); g.quadraticCurveTo(cx + w * 0.9, my + h, cx, my + h); g.quadraticCurveTo(cx - w * 0.9, my + h, cx - w, my - 6); g.strokeStyle = INK; g.lineWidth = 9; g.stroke()
  }
  g.lineWidth = 9; g.strokeStyle = INK
  if (talk > 0.15 && mood !== 'angry' && mood !== 'furious') openMouth(52 + talk * 10, 30 + talk * 50, true, talk > 0.5)
  else switch (mood) {
    case 'grin': openMouth(80, 70, true, false); break
    case 'laugh': openMouth(92, 110); break
    case 'proud': openMouth(78, 85); break
    case 'shock': ell(g, cx, my + 25, 30, 40); fillInk(g, '#6b1f1c', 9); break
    case 'angry': case 'furious': { const w = mood === 'furious' ? 85 : 70; g.beginPath(); g.roundRect(cx - w, my - 18, w * 2, 52, 18); fillInk(g, '#ffffff', 9); g.lineWidth = 5; g.beginPath(); g.moveTo(cx - w + 4, my + 8); g.lineTo(cx + w - 4, my + 8); for (let x = cx - w + 28; x < cx + w; x += 28) { g.moveTo(x, my - 16); g.lineTo(x, my + 32) } g.stroke(); break }
    case 'sad': case 'worried': g.beginPath(); g.arc(cx, my + 50, 46, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); break
    case 'determined': case 'focus': g.beginPath(); g.moveTo(cx - 45, my + 6); g.quadraticCurveTo(cx, my - 2, cx + 45, my + 10); g.stroke(); break
    case 'smug': g.beginPath(); g.moveTo(cx - 55, my + 4); g.quadraticCurveTo(cx + 10, my + 30, cx + 70, my - 14); g.stroke(); break
    case 'neutral': g.beginPath(); g.moveTo(cx - 35, my + 6); g.lineTo(cx + 35, my + 6); g.stroke(); break
    default: g.beginPath(); g.moveTo(cx - 62, my - 8); g.quadraticCurveTo(cx, my + 44, cx + 62, my - 8); g.stroke()
  }
  if (L.mustache) { g.beginPath(); g.moveTo(cx, my - 30); g.bezierCurveTo(cx - 40, my - 60, cx - 110, my - 30, cx - 100, my - 8); g.bezierCurveTo(cx - 60, my - 22, cx - 20, my - 14, cx, my - 20); g.bezierCurveTo(cx + 20, my - 14, cx + 60, my - 22, cx + 100, my - 8); g.bezierCurveTo(cx + 110, my - 30, cx + 40, my - 60, cx, my - 30); fillInk(g, L.hairColor, 7) }

  // hair (front)
  const hc = L.hairColor
  const hg = g.createLinearGradient(cx - R, cy - R, cx + R, cy)
  hg.addColorStop(0, shade(hc, 0.12)); hg.addColorStop(1, shade(hc, -0.15))
  g.lineWidth = 10
  switch (L.hair) {
    case 'side': case 'kid': case 'slick': case 'bob': {
      g.beginPath()
      g.moveTo(cx - R * 1.0, cy + 10)
      g.bezierCurveTo(cx - R * 1.12, cy - R * 0.9, cx - R * 0.3, cy - R * 1.22, cx + R * 0.35, cy - R * 1.08)
      g.bezierCurveTo(cx + R * 0.95, cy - R * 0.92, cx + R * 1.08, cy - R * 0.4, cx + R * 0.98, cy + 10)
      g.lineTo(cx + R * 0.9, cy - R * 0.2)
      if (L.hair === 'slick') g.bezierCurveTo(cx + R * 0.6, cy - R * 0.6, cx - R * 0.4, cy - R * 0.62, cx - R * 0.9, cy - R * 0.2)
      else {
        // fringe swept to the right, ending in a little flick
        g.bezierCurveTo(cx + R * 0.75, cy - R * 0.55, cx + R * 0.35, cy - R * 0.5, cx + R * 0.05, cy - R * 0.42)
        g.bezierCurveTo(cx - R * 0.2, cy - R * 0.36, cx - R * 0.35, cy - R * 0.62, cx - R * 0.55, cy - R * 0.5)
        g.bezierCurveTo(cx - R * 0.8, cy - R * 0.4, cx - R * 0.88, cy - R * 0.15, cx - R * 0.9, cy - R * 0.05)
      }
      g.closePath(); fillInk(g, hg, 10)
      // strand highlights
      g.strokeStyle = shade(hc, 0.3); g.lineWidth = 7; g.globalAlpha = 0.8
      g.beginPath(); g.moveTo(cx - R * 0.55, cy - R * 0.85); g.quadraticCurveTo(cx - R * 0.1, cy - R * 1.02, cx + R * 0.35, cy - R * 0.88); g.stroke()
      g.beginPath(); g.moveTo(cx + R * 0.45, cy - R * 0.72); g.quadraticCurveTo(cx + R * 0.7, cy - R * 0.6, cx + R * 0.78, cy - R * 0.38); g.stroke()
      g.globalAlpha = 1
      // (bob side locks come from the back-hair mass)
      if (L.hair === 'kid') { g.beginPath(); g.moveTo(cx + R * 0.1, cy - R * 1.08); g.quadraticCurveTo(cx + R * 0.2, cy - R * 1.32, cx + R * 0.42, cy - R * 1.28); g.quadraticCurveTo(cx + R * 0.3, cy - R * 1.18, cx + R * 0.32, cy - R * 1.06); fillInk(g, hc, 8) }
      break
    }
    case 'white': case 'curly': {
      // fluffy cloud cap over the top of the head + small side puffs
      const r = rng(3)
      g.beginPath()
      g.moveTo(cx - R * 0.98, cy - R * 0.05)
      const n = 11
      for (let i = 0; i <= n; i++) {
        const a = Math.PI * (1.02 + (0.96 * i) / n)
        const rr = R * (1.08 + r() * 0.06)
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr - R * 0.05
        const am = a - (0.96 * Math.PI) / n / 2, rm = R * 1.2
        g.quadraticCurveTo(cx + Math.cos(am) * rm, cy + Math.sin(am) * rm - R * 0.05, x, y)
      }
      g.lineTo(cx + R * 0.98, cy - R * 0.05)
      g.bezierCurveTo(cx + R * 0.8, cy - R * 0.55, cx + R * 0.3, cy - R * 0.5, cx, cy - R * 0.58)
      g.bezierCurveTo(cx - R * 0.3, cy - R * 0.5, cx - R * 0.8, cy - R * 0.55, cx - R * 0.98, cy - R * 0.05)
      g.closePath(); fillInk(g, hg, 10)
      g.strokeStyle = shade(hc, -0.22); g.lineWidth = 6
      for (let i = 0; i < 7; i++) { const x = cx - R * 0.6 + i * R * 0.2; g.beginPath(); g.moveTo(x, cy - R * 0.95); g.quadraticCurveTo(x + 30, cy - R * 0.8, x + 5, cy - R * 0.66); g.stroke() }
      break
    }
    case 'bald': {
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * R * 0.98, cy + 30); g.quadraticCurveTo(cx + s * R * 1.08, cy - R * 0.45, cx + s * R * 0.72, cy - R * 0.62); g.quadraticCurveTo(cx + s * R * 0.85, cy - R * 0.2, cx + s * R * 0.84, cy + 20); g.closePath(); fillInk(g, hg, 8) }
      ell(g, cx - R * 0.35, cy - R * 0.62, 70, 30, -0.4); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill()
      break
    }
    case 'bun': {
      g.beginPath(); g.moveTo(cx - R * 1.02, cy + 40); g.bezierCurveTo(cx - R * 1.1, cy - R * 1.1, cx + R * 1.1, cy - R * 1.1, cx + R * 1.02, cy + 40)
      g.bezierCurveTo(cx + R * 0.7, cy - R * 0.5, cx - R * 0.2, cy - R * 0.7, cx - R * 1.02, cy + 40); g.closePath(); fillInk(g, hg, 10)
      ell(g, cx, cy - R * 1.12, 95, 80); fillInk(g, hg, 9)
      break
    }
  }
  if (f.sweat) for (const [dx, dy, k] of [[-0.82, -0.35, 1], [0.86, -0.1, 0.8]] as [number, number, number][]) {
    const y = cy + dy * R + ((f.sweat * 60 * k) % 40)
    g.beginPath(); g.moveTo(cx + dx * R, y - 26 * k); g.quadraticCurveTo(cx + dx * R + 16 * k, y + 4, cx + dx * R, y + 12 * k); g.quadraticCurveTo(cx + dx * R - 16 * k, y + 4, cx + dx * R, y - 26 * k)
    fillInk(g, '#9fd6ff', 6)
  }
  if (L.glasses) {
    g.strokeStyle = '#1e1612'; g.lineWidth = 12
    for (const s of [-1, 1]) { g.beginPath(); g.roundRect(cx + s * ex - 88, eyeY - 82, 176, 160, 46); g.stroke() }
    g.beginPath(); g.moveTo(cx - 12, eyeY - 18); g.quadraticCurveTo(cx, eyeY - 32, cx + 12, eyeY - 18); g.stroke()
    g.globalAlpha = 0.25; g.fillStyle = '#ffffff'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * ex - 60, eyeY - 60); g.lineTo(cx + s * ex - 20, eyeY - 60); g.lineTo(cx + s * ex - 60, eyeY - 10); g.fill() } g.globalAlpha = 1
  }
}

// -----------------------------------------------------------------------------
// <Person> : the cut-out card in the 3D world
// -----------------------------------------------------------------------------
export type PersonProps = {
  id: string; look: Look; pose?: Pose; face?: Face
  p: [number, number, number]; h?: number // height in metres (feet at p)
  yaw?: number // fixed yaw; default = turn toward the camera
  flip?: boolean; shadow?: boolean; glow?: number // extra self-light so faces read
}
export function Person({ id, look, pose = {}, face = {}, p, h = 1.75, yaw, flip, shadow = true, glow = 0.14, children }: PersonProps) {
  const ref = useRef<THREE.Group>(null)
  const { canvas, texture, mat, depth } = useMemo(() => {
    const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 16
    const mat = new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.92, metalness: 0, emissive: new THREE.Color('#ffffff'), emissiveMap: texture, emissiveIntensity: glow, envMapIntensity: 0.3 })
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: texture, alphaTest: 0.5 })
    return { canvas, texture, mat, depth }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])
  const key = JSON.stringify([look, pose, face])
  useEffect(() => { drawPerson(canvas.getContext('2d')!, look, pose, face); texture.needsUpdate = true }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  // draw synchronously too (first frame of a still render)
  useMemo(() => { drawPerson(canvas.getContext('2d')!, look, pose, face); texture.needsUpdate = true }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  mat.emissiveIntensity = glow
  const cam = useThree((s) => s.camera)
  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.y = yaw ?? Math.atan2(cam.position.x - p[0], cam.position.z - p[2])
  })
  const w = (h * W) / H
  return (
    <group ref={ref} position={p}>
      <mesh position={[0, h / 2, 0]} scale={[flip ? -1 : 1, 1, 1]} castShadow={shadow} customDepthMaterial={depth} material={mat}>
        <planeGeometry args={[w, h]} />
      </mesh>
      {children}
    </group>
  )
}

// -----------------------------------------------------------------------------
// rig(): where the hands and head are, in metres relative to the feet
// (same maths as drawPerson; ignores lean). Use it to put 3D props in hands.
// -----------------------------------------------------------------------------
export function rig(look: Look, pose: Pose = {}, h = 1.75) {
  const kid = !!look.kid, kidK = kid ? 0.8 : 1
  const headR = 345 * (kid ? 0.96 : 1)
  const headY = (kid ? 620 : 440) + (pose.bob ?? 0) * 10
  const torsoTop = headY + headR * 0.8
  const bw = 155 * (look.build ?? 1) * kidK
  const shY = torsoTop + 70
  const toM = (x: number, y: number): [number, number] => [((x / W) - 0.5) * (h * W) / H, h * (1 - y / H)]
  const hand = (arm: Arm | undefined, side: -1 | 1) => {
    const a = arm ?? [10, 8]
    const { h: hp } = limb2(W / 2 + side * (bw - 22), shY, a[0], a[1], 190 * kidK, 175 * kidK, side)
    return toM(hp[0], hp[1])
  }
  return { handL: hand(pose.armL, -1), handR: hand(pose.armR, 1), head: toM(W / 2, headY), headR: (headR / H) * h }
}

// # named poses (arm angles calibrated on the 2D pose sheet, 2026-12-11)
export const POSE: Record<string, Pose> = {
  rest: {},
  hold: { armL: [30, -130], armR: [30, -130] }, // both hands at the chest (holding a thing)
  holdHigh: { armL: [20, -150], armR: [20, -150] },
  holdR: { armL: [10, 8], armR: [30, -130] }, // right hand holds, left hangs
  holdL: { armL: [30, -130], armR: [10, 8] },
  hips: { armL: [40, -70], armR: [40, -70] },
  cross: { armL: [25, -140], armR: [35, -125] }, // arms crossed (refusal)
  shrug: { armL: [60, 75], armR: [60, 75] },
  wave: { armL: [10, 8], armR: [125, 25] },
  point: { armL: [10, 8], armR: [85, 5] },
  cheer: { armL: [128, 0], armR: [128, 0] },
  thumbs: { armL: [10, 8], armR: [40, -120] },
  phone: { armL: [10, 8], armR: [25, -160] }, // hand at the ear
  stop: { armL: [10, 8], armR: [70, -70] },
}
