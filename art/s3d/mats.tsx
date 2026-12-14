// art/s3d/mats.tsx
// -----------------------------------------------------------------------------
// Painted textures + the lighting rig for S3D sets.
// Textures are drawn once in canvas (seeded) and tiled at real size via boxUV.
// The ref's world reads as "game-engine GI": warm key sun with soft shadows,
// a bright warm sky/bounce fill, image-based reflections and lifted shadows.
// -----------------------------------------------------------------------------
import React, { useMemo } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { paint, tex, std, rng, type V3, type StdOpts } from './look'

type G = CanvasRenderingContext2D

// -----------------------------------------------------------------------------
// Surfaces (2026-12-14, owner: "more details and more real natural texture").
// Every texture paints THREE layers in one pass so features line up:
//   colour (map)  ·  height (bumpMap: mid-grey = flat, darker = groove)  ·  shine (roughnessMap: white = the
//   material's roughness, darker = polished / worn shiny)
// Grooves, mortar, grout and plank gaps now catch the light; worn patches shine differently.
// -----------------------------------------------------------------------------
export type Surf = { map: THREE.Texture; bump: THREE.Texture; rough: THREE.Texture }
const SC = new Map<string, Surf>()
function surf(key: string, size: number, seed: number, draw: (c: G, h: G, q: G, r: () => number, n: number) => void): Surf {
  if (SC.has(key)) return SC.get(key)!
  const mk = () => { const cv = document.createElement('canvas'); cv.width = cv.height = size; return cv }
  const cc = mk(), hc = mk(), qc = mk()
  const c = cc.getContext('2d')!, h = hc.getContext('2d')!, q = qc.getContext('2d')!
  h.fillStyle = '#808080'; h.fillRect(0, 0, size, size)
  q.fillStyle = '#ffffff'; q.fillRect(0, 0, size, size)
  draw(c, h, q, rng(seed), size)
  const t = (cv: HTMLCanvasElement, srgb: boolean) => { const x = new THREE.CanvasTexture(cv); if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 16; x.wrapS = x.wrapT = THREE.RepeatWrapping; return x }
  const s = { map: t(cc, true), bump: t(hc, false), rough: t(qc, false) }
  SC.set(key, s)
  return s
}
// # grit: small specks; light ones raised, dark ones pitted (colour and height at the same spot)
function grit(c: G, h: G, r: () => number, n: number, w: number, dark: string, light: string, s = 2, a = 0.25, ha = 0.35) {
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * w, sz = s * (0.5 + r()), up = r() > 0.5, k = r()
    c.globalAlpha = a * k; c.fillStyle = up ? light : dark; c.fillRect(x, y, sz, sz)
    h.globalAlpha = ha * k; h.fillStyle = up ? '#ffffff' : '#000000'; h.fillRect(x, y, sz, sz)
  }
  c.globalAlpha = h.globalAlpha = 1
}
// # soft blotch on one layer (large-scale variation)
function blot(g: G, r: () => number, n: number, w: number, col: string, rad: number, a = 0.12) {
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * w, rr = rad * (0.4 + r()), gr = g.createRadialGradient(x, y, 0, x, y, rr)
    gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2)
  }
  g.globalAlpha = 1
}
// # the same path stroked on several layers
function strokeAll(path: (g: G) => void, layers: [G, string, number, number][]) {
  for (const [g, col, a, lw] of layers) { g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); path(g); g.stroke() }
  for (const [g] of layers) g.globalAlpha = 1
}
const hsl = (base: string, r: () => number, dl = 8) => { const t = new THREE.Color(base); const o = { h: 0, s: 0, l: 0 }; t.getHSL(o); return `hsl(${o.h * 360 + (r() - 0.5) * 6},${o.s * 100}%,${Math.max(4, Math.min(96, o.l * 100 + (r() - 0.5) * dl))}%)` }

// # texture library (all repeat; 1 tile = 1 m with boxUV)
export const S = {
  wood: (col = '#9a5a34', seed = 1) => surf('wood' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n)
    blot(c, r, 14, n, 'rgba(70,30,10,1)', 90, 0.08)
    for (let i = 0; i < 110; i++) {
      const y = r() * n, amp = 6 * r(), ph = i, dark = r() > 0.45, lw = 1 + r() * 4
      strokeAll((g) => { g.moveTo(0, y); for (let x = 0; x <= n; x += 16) g.lineTo(x, y + Math.sin(x / 70 + ph) * amp) },
        [[c, dark ? 'rgb(60,25,10)' : 'rgb(255,210,160)', dark ? 0.22 : 0.12, lw], [h, dark ? '#000' : '#fff', dark ? 0.5 : 0.15, lw]])
    }
    for (let i = 0; i < 3; i++) { const x = r() * n, y = r() * n, rr = 8 + r() * 10; c.globalAlpha = 0.35; c.fillStyle = '#3c1c0c'; c.beginPath(); c.ellipse(x, y, rr * 1.8, rr, 0, 0, 7); c.fill(); h.globalAlpha = 0.5; h.fillStyle = '#000'; h.beginPath(); h.ellipse(x, y, rr * 1.6, rr * 0.8, 0, 0, 7); h.fill() }
    c.globalAlpha = h.globalAlpha = 1
    blot(q, r, 10, n, '#9a9a9a', 120, 0.35)  // # polished, handled patches
    grit(c, h, r, 3000, n, '#3a1a08', '#ffe0b8', 1.5, 0.08, 0.2)
  }),
  planks: (col = '#b07a4c', seed = 2) => surf('planks' + col + seed, 512, seed, (c, h, q, r, n) => {
    for (let i = 0; i < 4; i++) { c.fillStyle = hsl(col, r, 12); c.fillRect(0, i * 128, n, 128) }
    for (let i = 0; i < 180; i++) {
      const y = r() * n, dark = r() > 0.3, lw = 1 + r() * 2, k1 = r() * 8 - 4, k2 = r() * 8 - 4
      strokeAll((g) => { g.moveTo(0, y); g.bezierCurveTo(170, y + k1, 340, y + k2, n, y + 2) }, [[c, dark ? 'rgb(70,35,15)' : 'rgb(255,220,180)', dark ? 0.18 : 0.1, lw], [h, dark ? '#000' : '#fff', 0.35, lw]])
    }
    for (let i = 0; i < 4; i++) { const yy = i * 128, b = blot; b(q, r, 2, n, '#8c8c8c', 90, 0.3); c.fillStyle = `rgba(255,240,220,${0.05 + r() * 0.06})`; c.fillRect(0, yy + 6, n, 20) }
    c.fillStyle = 'rgba(40,20,10,0.6)'; h.fillStyle = '#000'
    for (let i = 0; i <= 4; i++) { c.fillRect(0, i * 128 - 2, n, 4); h.fillRect(0, i * 128 - 3, n, 6) }
    for (let i = 0; i < 4; i++) { const x = r() * n; c.fillRect(x, i * 128, 3, 128); h.fillRect(x - 1, i * 128, 5, 128) }
    grit(c, h, r, 2500, n, '#3a1a08', '#ffe0b8', 1.5, 0.06, 0.15)
  }),
  plaster: (col = '#e8cfa8', seed = 3) => surf('plaster' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n)
    blot(c, r, 40, n, 'rgba(150,100,60,1)', 120, 0.022); blot(c, r, 30, n, 'rgba(255,250,235,1)', 110, 0.03)
    blot(h, r, 60, n, '#ffffff', 50, 0.12); blot(h, r, 60, n, '#000000', 50, 0.12)  // # trowel lumps
    grit(c, h, r, 6000, n, '#6b4a30', '#fff6e8', 2, 0.16, 0.3)
  }),
  carpet: (col = '#8e5d6c', seed = 4) => surf('carpet' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n); blot(c, r, 20, n, 'rgba(0,0,0,1)', 100, 0.05)
    grit(c, h, r, 30000, n, '#000000', '#ffffff', 2, 0.12, 0.6)
  }),
  tile: (col = '#e9e4da', grout = '#b8ada0', k = 4, seed = 5) => surf('tile' + col + grout + k + seed, 512, seed, (c, h, q, r, n) => {
    const s = n / k
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
      c.fillStyle = hsl(col, r, 4); c.fillRect(i * s, j * s, s, s)
      const gr = h.createLinearGradient(i * s, j * s, i * s + s, j * s + s); gr.addColorStop(0, '#b4b4b4'); gr.addColorStop(1, '#9c9c9c'); h.fillStyle = gr; h.fillRect(i * s, j * s, s, s)
    }
    blot(c, r, k * k, n, 'rgba(120,100,80,1)', s, 0.05)
    q.fillStyle = '#5a5a5a'; q.fillRect(0, 0, n, n)  // # glazed
    c.fillStyle = grout; h.fillStyle = '#1a1a1a'; q.fillStyle = '#ffffff'
    for (let i = 0; i <= k; i++) for (const g of [c, h, q]) { g.fillRect(i * s - 3, 0, 6, n); g.fillRect(0, i * s - 3, n, 6) }
    grit(c, h, r, 2000, n, '#806a55', '#ffffff', 2, 0.1, 0.1)
  }),
  subway: (col = '#f3f1ec', grout = '#c9c2b6', seed = 14) => surf('subway' + col + grout + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = grout; c.fillRect(0, 0, n, n); h.fillStyle = '#141414'; h.fillRect(0, 0, n, n)
    const tw = n / 4, th = n / 8
    for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) {
      const x = i * tw + (j % 2) * tw / 2 + 3, y = j * th + 3, w = tw - 6, hh = th - 6
      c.fillStyle = hsl(col, r, 3); c.fillRect(x, y, w, hh)
      // # pillowed glaze: bright in the middle, rounding off at the edges
      const g1 = h.createLinearGradient(0, y, 0, y + hh); g1.addColorStop(0, '#7a7a7a'); g1.addColorStop(0.2, '#c8c8c8'); g1.addColorStop(0.8, '#c8c8c8'); g1.addColorStop(1, '#7a7a7a'); h.fillStyle = g1; h.fillRect(x, y, w, hh)
      q.fillStyle = '#3c3c3c'; q.fillRect(x, y, w, hh)
      c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x + 4, y + 3, w * 0.6, 3)
    }
  }),
  concrete: (col = '#b9b2a6', seed = 6) => surf('conc' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n); blot(c, r, 50, n, 'rgba(70,60,50,1)', 90, 0.035)
    blot(h, r, 40, n, '#000', 40, 0.08); grit(c, h, r, 16000, n, '#3a342c', '#ffffff', 2, 0.15, 0.45)
    for (let i = 0; i < 40; i++) { const x = r() * n, y = r() * n, rr = 1 + r() * 3; c.fillStyle = 'rgba(40,35,30,0.4)'; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); h.fillStyle = '#000'; h.beginPath(); h.arc(x, y, rr, 0, 7); h.fill() }
    blot(q, r, 8, n, '#b0b0b0', 100, 0.3)
  }),
  asphalt: (col = '#6d6670', seed = 7) => surf('asph' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n); blot(c, r, 30, n, 'rgba(20,15,20,1)', 120, 0.1)
    grit(c, h, r, 34000, n, '#2b262c', '#b8b0b8', 2.2, 0.3, 0.7)
    for (let i = 0; i < 3; i++) {  // # cracks
      let x = r() * n, y = r() * n; const pts: [number, number][] = [[x, y]]
      for (let k = 0; k < 14; k++) { x += (r() - 0.5) * 40; y += 8 + r() * 18; pts.push([x, y]) }
      strokeAll((g) => { g.moveTo(...pts[0]); for (const p of pts) g.lineTo(...p) }, [[c, '#1a161a', 0.6, 1.5 + r()], [h, '#000', 0.9, 2.5]])
    }
    blot(q, r, 6, n, '#8a8a8a', 110, 0.35)  // # worn smooth tyre tracks
  }),
  brick: (col = '#b4563c', seed = 8) => surf('brick' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = '#d8c7b0'; c.fillRect(0, 0, n, n); h.fillStyle = '#262626'; h.fillRect(0, 0, n, n)
    const bh = n / 8, bw = n / 4
    for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) {
      const x = i * bw + (j % 2) * bw / 2; c.fillStyle = `hsl(${12 + r() * 8},${45 + r() * 15}%,${38 + r() * 12}%)`; c.fillRect(x + 4, j * bh + 4, bw - 8, bh - 8)
      h.fillStyle = `rgb(${150 + r() * 30},${150},${150})`; h.fillRect(x + 4, j * bh + 4, bw - 8, bh - 8)
    }
    c.globalCompositeOperation = 'multiply'; c.fillStyle = col; c.globalAlpha = 0.35; c.fillRect(0, 0, n, n); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'
    grit(c, h, r, 9000, n, '#3a1a10', '#ffe0c8', 2, 0.2, 0.4)
  }),
  stucco: (col = '#f1d9b8', seed = 9) => surf('stucco' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n); blot(c, r, 30, n, 'rgba(160,110,70,1)', 140, 0.025)
    grit(c, h, r, 26000, n, '#8a6a48', '#ffffff', 2.2, 0.16, 0.7)
  }),
  fabric: (col = '#c9c2b8', seed = 10) => surf('fab' + col + seed, 256, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n)
    for (let i = 0; i < n; i += 4) for (const [g, a] of [[c, 0.06], [h, 0.5]] as [G, number][]) { g.globalAlpha = a; g.fillStyle = '#000'; g.fillRect(i, 0, 1.5, n); g.fillRect(0, i + 2, n, 1.5) }
    c.globalAlpha = h.globalAlpha = 1
    grit(c, h, r, 3000, n, '#000', '#fff', 1.5, 0.1, 0.2)
  }),
  grass: (seed = 11) => surf('grass' + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = '#6f9e3e'; c.fillRect(0, 0, n, n); blot(c, r, 30, n, 'rgba(60,90,20,1)', 120, 0.14)
    for (let i = 0; i < 9000; i++) {  // # blades
      const x = r() * n, y = r() * n, l = 4 + r() * 9, a = (r() - 0.5) * 0.8, col = ['#4f7f2a', '#a9d168', '#7fae4a', '#5e8f33'][(r() * 4) | 0]
      strokeAll((g) => { g.moveTo(x, y); g.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l) }, [[c, col, 0.7, 1.4], [h, '#fff', 0.35, 1.4]])
    }
  }),
  sand: (seed = 12) => surf('sand' + seed, 512, seed, (c, h, q, r, n) => { c.fillStyle = '#e8d3a8'; c.fillRect(0, 0, n, n); grit(c, h, r, 22000, n, '#b99868', '#fff6dc', 2, 0.25, 0.5) }),
  cardboard: (seed = 13) => surf('card' + seed, 256, seed, (c, h, q, r, n) => {
    c.fillStyle = '#c79a62'; c.fillRect(0, 0, n, n)
    for (let i = 0; i < n; i += 6) strokeAll((g) => { g.moveTo(0, i); g.lineTo(n, i) }, [[c, 'rgb(90,60,30)', 0.15, 1], [h, '#000', 0.25, 2]])
    grit(c, h, r, 2000, n, '#6a4520', '#f0d2a0', 2, 0.2, 0.2)
  }),
  // # new natural surfaces
  siding: (col = '#e9e1d2', seed = 15) => surf('siding' + col + seed, 512, seed, (c, h, q, r, n) => {
    const k = 8, bh = n / k  // # lap boards ~12 cm
    for (let i = 0; i < k; i++) {
      const y = i * bh; c.fillStyle = hsl(col, r, 3); c.fillRect(0, y, n, bh)
      const g1 = h.createLinearGradient(0, y, 0, y + bh); g1.addColorStop(0, '#5a5a5a'); g1.addColorStop(0.92, '#c8c8c8'); g1.addColorStop(1, '#101010'); h.fillStyle = g1; h.fillRect(0, y, n, bh)
      const g2 = c.createLinearGradient(0, y, 0, y + bh); g2.addColorStop(0, 'rgba(0,0,0,0.10)'); g2.addColorStop(0.3, 'rgba(0,0,0,0)'); g2.addColorStop(0.92, 'rgba(255,255,255,0.06)'); g2.addColorStop(1, 'rgba(0,0,0,0.35)'); c.fillStyle = g2; c.fillRect(0, y, n, bh)
      for (let s = 0; s < 6; s++) { const yy = y + 4 + r() * (bh - 8); strokeAll((g) => { g.moveTo(0, yy); g.lineTo(n, yy + (r() - 0.5) * 3) }, [[c, '#000', 0.04, 1], [h, '#000', 0.15, 1]]) }
      const jx = r() * n; c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(jx, y, 2, bh); h.fillStyle = '#000'; h.fillRect(jx, y, 2, bh)
    }
    grit(c, h, r, 3000, n, '#7a7060', '#ffffff', 1.5, 0.08, 0.15)
  }),
  shingles: (col = '#4a4f5c', seed = 16) => surf('shingle' + col + seed, 512, seed, (c, h, q, r, n) => {
    const rows = 8, rh = n / rows, tw = n / 4
    for (let j = 0; j < rows; j++) for (let i = -1; i < 5; i++) {
      const x = i * tw + (j % 2) * tw / 2 + (r() - 0.5) * 8, y = j * rh
      c.fillStyle = hsl(col, r, 10); c.fillRect(x, y, tw - 3, rh)
      const g1 = h.createLinearGradient(0, y, 0, y + rh); g1.addColorStop(0, '#606060'); g1.addColorStop(0.95, '#c0c0c0'); g1.addColorStop(1, '#000'); h.fillStyle = g1; h.fillRect(x, y, tw - 3, rh)
      c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(x, y + rh - 4, tw - 3, 4)
      c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(x + tw - 3, y, 3, rh); h.fillStyle = '#000'; h.fillRect(x + tw - 3, y, 3, rh)
    }
    grit(c, h, r, 26000, n, '#1c1e24', '#9aa0aa', 2, 0.3, 0.55)  // # mineral granules
  }),
  marble: (col = '#f2efe9', vein = '#8f8a84', seed = 17) => surf('marble' + col + vein + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n); blot(c, r, 20, n, 'rgba(180,170,160,1)', 140, 0.08)
    for (let v = 0; v < 7; v++) {
      let x = r() * n, y = -20; const pts: [number, number][] = [[x, y]]
      while (y < n + 20) { x += (r() - 0.5) * 50; y += 10 + r() * 30; pts.push([x, y]) }
      const w = 0.6 + r() * 2.2
      strokeAll((g) => { g.moveTo(...pts[0]); for (const p of pts) g.lineTo(...p) }, [[c, vein, 0.25 + r() * 0.3, w], [c, vein, 0.06, w * 6]])
    }
    q.fillStyle = '#3a3a3a'; q.fillRect(0, 0, n, n); blot(q, r, 6, n, '#7a7a7a', 90, 0.3)  // # polished, a few duller patches
  }),
  wallpaper: (col = '#e9e4d6', col2 = '#dcd4c2', seed = 18) => surf('wallp' + col + col2 + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = col; c.fillRect(0, 0, n, n)
    for (let x = 0; x < n; x += 64) { c.fillStyle = col2; c.fillRect(x + 22, 0, 20, n); c.fillStyle = 'rgba(0,0,0,0.05)'; c.fillRect(x + 22, 0, 1, n); c.fillRect(x + 41, 0, 1, n) }
    for (let y = 16; y < n; y += 64) for (let x = 0; x < n; x += 64) { c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(x + 6, y + ((x / 64) % 2) * 32, 3, 0, 7); c.fill() }
    grit(c, h, r, 8000, n, '#8a8070', '#ffffff', 1.5, 0.05, 0.25)
    c.fillStyle = 'rgba(0,0,0,0.06)'; c.fillRect(255, 0, 2, n); h.fillStyle = '#404040'; h.fillRect(255, 0, 2, n)  // # seam
  }),
  // # detail for painted surfaces: near-white so it multiplies any paint colour; roller marks + orange peel
  paintDetail: (seed = 19) => surf('paintD' + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, n, n)
    for (let i = 0; i < 26; i++) { const x = r() * n, w = 30 + r() * 70; c.fillStyle = r() > 0.5 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.5)'; c.fillRect(x, 0, w, n); h.globalAlpha = 0.12; h.fillStyle = r() > 0.5 ? '#000' : '#fff'; h.fillRect(x, 0, w, n); h.globalAlpha = 1 }
    blot(c, r, 30, n, 'rgba(0,0,0,1)', 100, 0.03)
    grit(c, h, r, 20000, n, '#c8c8c8', '#ffffff', 2.5, 0.12, 0.35)
    blot(q, r, 14, n, '#c4c4c4', 90, 0.4)  // # handled, slightly shinier patches
  }),
  brushed: (seed = 20) => surf('brushed' + seed, 256, seed, (c, h, q, r, n) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, n, n)
    for (let i = 0; i < 700; i++) { const y = r() * n, a = r(); strokeAll((g) => { g.moveTo(0, y); g.lineTo(n, y) }, [[c, a > 0.5 ? '#000' : '#fff', 0.04, 1], [q, a > 0.5 ? '#9a9a9a' : '#ffffff', 0.25, 1], [h, a > 0.5 ? '#000' : '#fff', 0.15, 1]]) }
  }),
  leaves: (col = '#5b8f3a', seed = 21) => surf('leaves' + col + seed, 512, seed, (c, h, q, r, n) => {
    c.fillStyle = new THREE.Color(col).multiplyScalar(0.58).getStyle(); c.fillRect(0, 0, n, n)  // # shadowed depths of the canopy; h.fillStyle = '#303030'; h.fillRect(0, 0, n, n)
    for (let i = 0; i < 1600; i++) {
      const x = r() * n, y = r() * n, l = 10 + r() * 12, a = r() * 7
      for (const [g, fill] of [[c, hsl(col, r, 22)], [h, `rgb(${130 + r() * 110},0,0)`], [q, '#e6e6e6']] as [G, string][]) {
        g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = fill; g.beginPath(); g.ellipse(0, 0, l, l * 0.45, 0, 0, 7); g.fill(); g.restore()
      }
      c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-l, 0); c.lineTo(l, 0); c.stroke(); c.restore()
    }
  }),
}
// # back-compatible colour-only lookups (old sets call T.wood(...) for a map)
export const T = {
  wood: (c?: string, seed?: number) => S.wood(c, seed).map, planks: (c?: string, seed?: number) => S.planks(c, seed).map,
  plaster: (c?: string, seed?: number) => S.plaster(c, seed).map, carpet: (c?: string, seed?: number) => S.carpet(c, seed).map,
  tile: (c?: string, gr?: string, n?: number, seed?: number) => S.tile(c, gr, n, seed).map, concrete: (c?: string, seed?: number) => S.concrete(c, seed).map,
  asphalt: (c?: string, seed?: number) => S.asphalt(c, seed).map, brick: (c?: string, seed?: number) => S.brick(c, seed).map,
  stucco: (c?: string, seed?: number) => S.stucco(c, seed).map, fabric: (c?: string, seed?: number) => S.fabric(c, seed).map,
  grass: (seed?: number) => S.grass(seed).map, sand: (seed?: number) => S.sand(seed).map, cardboard: (seed?: number) => S.cardboard(seed).map,
}

// # canvas-painted label / sign / poster texture (not repeating)
export function label(key: string, w: number, h: number, draw: (g: G) => void) {
  return tex('lbl' + key, () => paint(w, h, (g) => draw(g)))
}

// # material from a surface: colour + relief + shine (bump = relief strength)
const surfMat = (key: string, s: Surf, rough: number, bump: number, extra: StdOpts = {}) => std(key, '#ffffff', { map: s.map, bump: s.bump, bumpScale: bump, roughMap: s.rough, rough, ...extra })

// # quick material shorthands
export const mat = {
  wood: (c?: string, seed?: number) => surfMat('wood' + (c ?? '') + (seed ?? ''), S.wood(c, seed), 0.55, 1.6),
  planks: (c?: string) => surfMat('planks' + (c ?? ''), S.planks(c), 0.6, 2),
  plaster: (c?: string) => surfMat('plaster' + (c ?? ''), S.plaster(c), 0.95, 1.4),
  carpet: (c?: string) => surfMat('carpet' + (c ?? ''), S.carpet(c), 1, 2),
  tile: (c?: string, gr?: string, n?: number) => surfMat('tile' + c + gr + n, S.tile(c, gr, n), 0.6, 2.5),
  subway: (c?: string, gr?: string) => surfMat('subway' + c + gr, S.subway(c, gr), 0.6, 2.5),
  concrete: (c?: string) => surfMat('conc' + (c ?? ''), S.concrete(c), 0.9, 1.6),
  asphalt: () => surfMat('asph', S.asphalt(), 0.95, 2),
  brick: (c?: string) => surfMat('brick' + (c ?? ''), S.brick(c), 0.9, 3),
  stucco: (c?: string) => surfMat('stucco' + (c ?? ''), S.stucco(c), 0.95, 2.2),
  fabric: (c?: string) => surfMat('fab' + (c ?? ''), S.fabric(c), 1, 1.5),
  grass: () => surfMat('grass', S.grass(), 1, 2),
  sand: () => surfMat('sand', S.sand(), 1, 1.5),
  card: () => surfMat('card', S.cardboard(), 0.9, 1),
  siding: (c?: string) => surfMat('siding' + (c ?? ''), S.siding(c), 0.75, 3),
  shingles: (c?: string) => surfMat('shingle' + (c ?? ''), S.shingles(c), 0.95, 3),
  marble: (c?: string, vein?: string) => surfMat('marble' + c + vein, S.marble(c, vein), 0.6, 0.3),
  wallpaper: (c?: string, c2?: string) => surfMat('wallp' + c + c2, S.wallpaper(c, c2), 0.9, 0.8),
  leaves: (c?: string) => surfMat('leaves' + (c ?? ''), S.leaves(c), 0.92, 2.5),
  // # painted surfaces carry roller marks + orange peel; flat() keeps the old perfectly clean fill (screens, signs)
  paint: (c: string, rough = 0.6) => std('paintT' + rough, c, { map: S.paintDetail().map, bump: S.paintDetail().bump, bumpScale: 0.6, roughMap: S.paintDetail().rough, rough }),
  flat: (c: string, rough = 0.6) => std('paint' + rough, c, { rough }),
  metal: (c = '#c9ccd2', rough = 0.32) => std('metalB' + rough, c, { metal: 0.9, rough, map: S.brushed().map, roughMap: S.brushed().rough, bump: S.brushed().bump, bumpScale: 0.3 }),
  plastic: (c: string) => std('plasticT', c, { rough: 0.35, roughMap: S.paintDetail().rough, bump: S.paintDetail().bump, bumpScale: 0.25 }),
  glass: (c = '#cfe6ff', o = 0.25) => std('glass' + o, c, { rough: 0.05, metal: 0.1, transparent: true, opacity: o, env: 1.5 }),
}

// -----------------------------------------------------------------------------
// Lighting rig
// -----------------------------------------------------------------------------
function Env({ intensity }: { intensity: number }) {
  const { gl, scene } = useThree()
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const rt = pm.fromScene(new RoomEnvironment(), 0.04)
    pm.dispose()
    return rt.texture
  }, [gl])
  scene.environment = env
  ;(scene as any).environmentIntensity = intensity
  return null
}
export type LightSpec = {
  sun?: { from: V3; to?: V3; color?: string; i?: number; size?: number; bias?: number }
  sky?: string; ground?: string; hemi?: number
  env?: number; fill?: { p: V3; color?: string; i?: number; d?: number }[]
  bg?: string; fog?: { color: string; near: number; far: number }
}
export function Lights({ sun, sky = '#ffe6c8', ground = '#b88a70', hemi = 0.9, env = 0.55, fill = [], bg, fog }: LightSpec) {
  const scene = useThree((s) => s.scene)
  if (bg) scene.background = new THREE.Color(bg)
  scene.fog = fog ? new THREE.Fog(fog.color, fog.near, fog.far) : null
  const target = useMemo(() => new THREE.Object3D(), [])
  if (sun) target.position.set(...(sun.to ?? [0, 0, 0]))
  const s = sun?.size ?? 8
  return (
    <>
      <Env intensity={env} />
      <hemisphereLight args={[sky, ground, hemi]} />
      {sun && (
        <>
          <primitive object={target} />
          <directionalLight
            position={sun.from} target={target} color={sun.color ?? '#ffd9a8'} intensity={sun.i ?? 3.2} castShadow
            shadow-mapSize-width={4096} shadow-mapSize-height={4096} shadow-bias={sun.bias ?? -0.0004} shadow-normalBias={0.02} shadow-radius={6}
            shadow-camera-left={-s} shadow-camera-right={s} shadow-camera-top={s} shadow-camera-bottom={-s} shadow-camera-near={0.5} shadow-camera-far={80}
          />
        </>
      )}
      {fill.map((q, i) => <pointLight key={i} position={q.p} color={q.color ?? '#ffcf9a'} intensity={q.i ?? 6} distance={q.d ?? 10} decay={1.6} />)}
    </>
  )
}
