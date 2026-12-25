// ============================================================
// LOOP SHORT — "HOW INFLATION WORKS" (2026-12-01)
// Owner: same style as the salary loop (toon cut-away building, our cast,
// no voice), "full understanding just by looking".
// The one picture idea: every banknote shows a little LOAF on it = how much
// bread that note buys. More notes get printed → the loaf on every note
// shrinks (whole → half → one slice) → the price tag flips $1 → $2 → $4.
// Same bread on the counter. More paper in the street.
// Cast: hero = customer · owner = baker · investor = runs the MONEY PRINTER
// upstairs · buyer = a second customer with a fat stack of new notes.
// Set: two-floor cut-away (printer room on top, bakery below) built with the
// toon 3D projection engine (art/diorama/pizzafilm/toon.tsx); drawn fresh.
// Still: npx remotion still art/index.tsx InflationLoop out.png --frame=120
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp, clamp01, rnd } from '../kit'
import { pj, Poly, Line, Box, INK, LW, type Cam, type V } from '../pizzafilm/toon'
import { Cast, act, handOf, faceOf, walking, POSE_X, type Key } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'

export const INF_FPS = 30
export const INF_FRAMES = 420                       // # 14 s loop
const sec = (s: number) => Math.round(s * INF_FPS)

// ------------------------------------------------------------ palette (cold steel printer room over a warm bakery)
const P = {
  ink: INK, white: '#FFFFFF',
  facade: '#5C8F7A', facadeS: '#47735F', slab: '#3E3448', slabT: '#5E5068',
  topWall: '#A9BCD0', topWallS: '#8DA2BA', topFloor: '#5C677E',
  bakWall: '#FBE3B8', bakWallS: '#F0CB8E', bakFloor: '#C9764E', bakFloorT: '#B4653F',
  note: '#A8DDA0', noteS: '#6FB878', noteD: '#3F7A4A',
  bread: '#D98A3E', breadS: '#B0652A', breadT: '#F2B260', crumb: '#FBE6B8',
  wood: '#8A5232', woodS: '#6A3A22', woodT: '#A8683E',
  metal: '#8C96A6', metalS: '#5E6878', metalT: '#C2CAD6', press: '#2F5E4C', pressS: '#21463A', pressT: '#3F7A62',
  red: '#E8473C', gold: '#F6C445', goldS: '#D99A1E', brick: '#B5553A', brickS: '#8E3F2A',
  sky: '#FFC58A', skyT: '#FFE2B4',
}

// ------------------------------------------------------------ story clock (frames)
export const T = {
  pay1: sec(0.5),                                   // # you hand over 1 note…
  loaf1: sec(0.9),                                  // # …and get a WHOLE loaf
  step1: sec(1.4), step1E: sec(2.2),                // # you step back to eat it
  lever: sec(2.0),                                  // # upstairs: the lever is pulled
  printA: sec(2.4), printB: sec(7.2),               // # the money printer runs
  eat: sec(2.4), eatE: sec(6.6),
  buyerA: sec(3.3), buyerB: sec(5.0),               // # a customer walks in with a fat stack of new notes
  shrink1: sec(5.3), shrink2: sec(5.9),             // # the loaf on EVERY note shrinks
  tag2: sec(5.6), tag4: sec(6.3),                   // # the baker flips the price $1 → $2 → $4
  buyerPay: sec(6.9), buyerLoaf: sec(7.2), buyerOutA: sec(7.6), buyerOutB: sec(8.8),
  pocket: sec(7.0),                                 // # you find another note (same note!)
  step2: sec(7.7), step2E: sec(8.5),                // # back to the counter
  offer2: sec(8.7),                                 // # you hold it out: it now shows one slice
  no: sec(9.1), shock: sec(9.5),
  slice: sec(10.2),                                 // # the baker gives you a single slice
  laugh: sec(10.3), laughOut: sec(12.6),
  cap: sec(10.6), capOut: sec(13.4),
  fade: sec(13.4),                                  // # crossfade back to frame 0 (loop)
}

// ------------------------------------------------------------ camera + world (metres; x right, y down, z into screen)
const CAM: Cam = { x: 0, y: -2.75, z: -14.0, yaw: 0, pitch: 0, f: 3200, cx: 540, cy: 880 }
const Y0 = 0, Y1 = -3.0, Y2 = -5.5                  // # bakery floor, printer floor, roof
const ZF = -0.9, ZB = 1.2, XW = 2.2
const scr = (v: V) => { const q = pj(CAM, v); return [q[0], q[1]] as [number, number] }
const pxPerM = (z: number) => CAM.f / (z - CAM.z)
const CS = (pxPerM(0.25) * 1.85) / 560             // # our HD cast at ~1.85 m (same size as the salary loop)
const at = (x: number, y: number, z: number) => { const q = scr([x, y, z]); return { x: q[0], y: q[1], scale: CS * pxPerM(z) / pxPerM(0.25) } }

// # the loaf printed on every note: 1 = whole loaf, 0.5 = half, 0.25 = one slice
const noteVal = (f: number) => (f < T.shrink1 ? 1 : f < T.shrink2 ? 0.5 : 0.25)
const shrinkPop = (f: number) => Math.max(span(f, T.shrink1, T.shrink1 + 6) * (1 - span(f, T.shrink1 + 6, T.shrink1 + 12)), span(f, T.shrink2, T.shrink2 + 6) * (1 - span(f, T.shrink2 + 6, T.shrink2 + 12)))

// ------------------------------------------------------------ props
// # a small loaf icon (inside a note's oval)
const LoafIcon: React.FC<{ v: number; s?: number }> = ({ v, s = 1 }) => {
  if (v >= 1) return <g transform={`scale(${s})`}>
    <path d="M-17 6 Q-19 -9 0 -10 Q19 -9 17 6 Z" fill={P.bread} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    {[-8, 0, 8].map((x) => <path key={x} d={`M${x - 3} -6 L${x + 3} 0`} stroke={P.breadT} strokeWidth={2.2} strokeLinecap="round" />)}
  </g>
  if (v >= 0.5) return <g transform={`scale(${s})`}>
    <path d="M-15 6 Q-17 -9 0 -10 L0 6 Z" fill={P.bread} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M0 -10 Q4 -8 4 -2 L4 6 L0 6 Z" fill={P.crumb} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    {[-9, -2].map((x) => <path key={x} d={`M${x - 3} -6 L${x + 3} 0`} stroke={P.breadT} strokeWidth={2.2} strokeLinecap="round" />)}
  </g>
  return <g transform={`scale(${s})`}>
    <path d="M-5 7 L-5 -3 Q-6 -9 0 -9 Q6 -9 5 -3 L5 7 Z" fill={P.crumb} stroke={P.breadS} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-5 7 L-5 -3 Q-6 -9 0 -9 Q6 -9 5 -3 L5 7 Z" fill="none" stroke={INK} strokeWidth={1.6} />
  </g>
}
// # a $1 banknote with the loaf it buys printed in the middle
const Note: React.FC<{ x: number; y: number; s?: number; r?: number; v: number; pop?: number; icon?: boolean }> = ({ x, y, s = 1, r = 0, v, pop = 0, icon = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-48} y={-25} width={96} height={50} rx={5} fill={P.note} stroke={INK} strokeWidth={3} />
    <rect x={-41} y={-18} width={82} height={36} rx={3} fill="none" stroke={P.noteS} strokeWidth={2} />
    <text x={-35} y={-5} fill={P.noteD} style={{ font: '900 13px "Inter"' }}>1</text>
    <text x={35} y={16} textAnchor="end" fill={P.noteD} style={{ font: '900 13px "Inter"' }}>1</text>
    <ellipse cx={0} cy={0} rx={22} ry={15} fill="#E6F6DC" stroke={P.noteD} strokeWidth={2} />
    {icon && <LoafIcon v={v} s={0.82 * (1 + 0.35 * pop)} />}
  </g>
)
// # a real loaf of bread; `left` = how much is still uneaten (bites come off the right end)
const Loaf: React.FC<{ x: number; y: number; s?: number; left?: number; r?: number }> = ({ x, y, s = 1, left = 1, r = 0 }) => {
  const w = 120 * left, x0 = -60, x1 = x0 + w
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={left >= 0.999
      ? 'M-60 18 Q-66 -22 -20 -26 Q0 -28 20 -26 Q66 -22 60 18 Z'
      : `M-60 18 Q-66 -22 -20 -26 L${x1} -24 Q${x1 + 8} -14 ${x1 - 4} -6 Q${x1 + 8} 4 ${x1} 18 Z`}
      fill={P.bread} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {left < 0.999 && <path d={`M${x1} -24 Q${x1 + 8} -14 ${x1 - 4} -6 Q${x1 + 8} 4 ${x1} 18 L${x1 - 8} 18 L${x1 - 8} -22 Z`} fill={P.crumb} />}
    {[-36, -12, 12, 36].filter((sx) => sx + 8 < x1).map((sx) => <path key={sx} d={`M${sx - 8} -18 L${sx + 8} -4`} stroke={P.breadT} strokeWidth={5} strokeLinecap="round" />)}
    <path d={`M-48 -12 Q-30 -22 ${Math.min(x1 - 10, 10)} -20`} stroke={P.breadT} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
}
// # one slice of bread
const Slice: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22 26 L-22 -6 Q-30 -30 0 -30 Q30 -30 22 -6 L22 26 Z" fill={P.bread} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-15 21 L-15 -5 Q-20 -22 0 -22 Q20 -22 15 -5 L15 21 Z" fill={P.crumb} />
  </g>
)
// # a stack of notes (the new money), n high
const Stack: React.FC<{ x: number; y: number; n: number; v: number; s?: number }> = ({ x, y, n, v, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, k) => <Note key={k} x={x + (rnd(k * 3.3) - 0.5) * 6 * s} y={y - k * 7 * s} s={s} v={v} icon={k === n - 1} r={(rnd(k) - 0.5) * 6} />)}</g>
)
// # the price board above the bread: flips like an old station sign when the price changes
const PriceTag: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const flips: [number, string][] = [[0, '$1'], [T.tag2, '$2'], [T.tag4, '$4']]
  let txt = '$1', k = 1
  for (const [a, t] of flips.slice(1)) { if (f >= a) { const u = span(f, a, a + 8); k = Math.abs(Math.cos(Math.PI * u)); txt = u < 0.5 ? flips[flips.findIndex((q) => q[0] === a) - 1][1] : t; if (u >= 1) { k = 1; txt = t } } }
  const big = f >= T.tag4 ? 1 + 0.12 * (1 - span(f, T.tag4 + 8, T.tag4 + 20)) * span(f, T.tag4 + 4, T.tag4 + 8) : 1
  return <g transform={`translate(${x} ${y})`}>
    <line x1={-70} y1={-140} x2={-70} y2={-62} stroke={INK} strokeWidth={5} /><line x1={70} y1={-140} x2={70} y2={-62} stroke={INK} strokeWidth={5} />
    <g transform={`scale(${big} ${k * big})`}>
      <rect x={-125} y={-66} width={250} height={132} rx={14} fill="#24382E" stroke={INK} strokeWidth={LW} />
      <rect x={-114} y={-55} width={228} height={110} rx={9} fill="none" stroke={P.gold} strokeWidth={3} />
      <line x1={-114} y1={0} x2={114} y2={0} stroke="#00000055" strokeWidth={3} />
      {/* # what $ buys: a little loaf on the left, then the price */}
      <g transform="translate(-62 2)"><LoafIcon v={1} s={1.6} /></g>
      <text x={40} y={34} textAnchor="middle" fill={f >= T.tag2 ? '#FF8A70' : P.white} style={{ font: '900 92px "Inter"' }}>{txt}</text>
    </g>
  </g>
}
// # speech bubble
const Bubble: React.FC<{ f: number; a: number; b: number; x: number; y: number; text: string; jig?: number; fs?: number }> = ({ f, a, b, x, y, text, jig = 0, fs = 44 }) => {
  if (f < a || f > b + 8) return null
  const t = span(f, a, a + 8)
  const k = (t < 1 ? 0.4 + 0.75 * easeOut(t) - 0.15 * Math.sin(Math.PI * t) : 1) * (1 - span(f, b, b + 8))
  const w = text.length * fs * 0.62 + 50, h = fs + 36, j = Math.sin(f * 0.9 + jig) * 3
  return <g transform={`translate(${x} ${y + j}) scale(${k}) rotate(${-4 + jig})`}>
    <path d={`M${-w * 0.25 - 16} ${h / 2 - 4} L${-w * 0.25 - 34} ${h / 2 + 30} L${-w * 0.25 + 14} ${h / 2 - 4} Z`} fill={P.white} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={P.white} stroke={INK} strokeWidth={LW} />
    <rect x={-w * 0.25 - 14} y={h / 2 - 10} width={28} height={12} fill={P.white} />
    <text x={0} y={fs * 0.35} textAnchor="middle" fill={INK} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 1 }}>{text}</text>
  </g>
}

// ------------------------------------------------------------ rooms
const Room: React.FC<{ y: number; h: number; wall: string; wallS: string; floor: string; id: string; tiles?: boolean }> = ({ y, h, wall, wallS, floor, id, tiles }) => {
  const top = y - h + 0.22
  return <g>
    <Poly c={CAM} v={[[-XW, top, ZB], [XW, top, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wall} />
    <Poly c={CAM} v={[[-XW, y - 0.6, ZB], [XW, y - 0.6, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wallS} stroke={false} />
    <Line c={CAM} a={[-XW, y - 0.6, ZB]} b={[XW, y - 0.6, ZB]} w={4} />
    <Poly c={CAM} v={[[-XW, top, ZF], [-XW, top, ZB], [-XW, y, ZB], [-XW, y, ZF]]} fill={wallS} />
    <Poly c={CAM} v={[[XW, top, ZF], [XW, top, ZB], [XW, y, ZB], [XW, y, ZF]]} fill={wallS} />
    <Poly c={CAM} v={[[-XW, y, ZF], [XW, y, ZF], [XW, y, ZB], [-XW, y, ZB]]} fill={floor} />
    {tiles
      ? Array.from({ length: 11 }, (_, i) => Array.from({ length: 4 }, (_, j) => (i + j) % 2 ? null : <Poly key={`${id}${i}-${j}`} c={CAM} v={[[-XW + i * 0.4, y, ZF + j * 0.525], [-XW + (i + 1) * 0.4, y, ZF + j * 0.525], [-XW + (i + 1) * 0.4, y, ZF + (j + 1) * 0.525], [-XW + i * 0.4, y, ZF + (j + 1) * 0.525]]} fill={P.bakFloorT} stroke={false} />))
      : [-1.6, -0.8, 0, 0.8, 1.6].map((x, k) => <Line key={id + k} c={CAM} a={[x, y, ZF]} b={[x, y, ZB]} w={2.5} col="#00000022" />)}
  </g>
}
const Slab: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <Poly c={CAM} v={[[-XW - 0.25, y - 0.22, ZF], [XW + 0.25, y - 0.22, ZF], [XW + 0.25, y + 0.02, ZF], [-XW - 0.25, y + 0.02, ZF]]} fill={P.slab} />
    <Line c={CAM} a={[-XW - 0.25, y - 0.17, ZF]} b={[XW + 0.25, y - 0.17, ZF]} w={3} col={P.slabT} />
  </g>
)
const Window: React.FC<{ x0: number; x1: number; y0: number; y1: number; warm?: boolean }> = ({ x0, x1, y0, y1, warm }) => {
  const a = scr([x0, y0, ZB - 0.01]), b = scr([x1, y1, ZB - 0.01]), w = b[0] - a[0], h = b[1] - a[1]
  return <g>
    <rect x={a[0]} y={a[1]} width={w} height={h} fill={warm ? P.sky : '#CFE6F5'} stroke={INK} strokeWidth={LW} />
    <rect x={a[0]} y={a[1] + h * 0.6} width={w} height={h * 0.4} fill={warm ? P.skyT : '#E6F3FB'} opacity={0.7} />
    {[0.15, 0.38, 0.62, 0.85].map((u, k) => { const bh = h * (0.25 + rnd(k + x0 * 5) * 0.4); return <rect key={k} x={a[0] + w * u - w * 0.08} y={a[1] + h - bh} width={w * 0.16} height={bh} fill={warm ? '#D99A72' : '#94B2CC'} /> })}
    <line x1={a[0] + w / 2} y1={a[1]} x2={a[0] + w / 2} y2={b[1]} stroke={INK} strokeWidth={4} />
    <rect x={a[0]} y={a[1]} width={w} height={h} fill="none" stroke={INK} strokeWidth={LW} />
  </g>
}
const WallPlate: React.FC<{ x: number; y: number; text: string; fs?: number }> = ({ x, y, text, fs = 30 }) => {
  const w = text.length * fs * 0.7 + 36
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-fs * 0.85} width={w} height={fs * 1.7} rx={8} fill="#3A2418" stroke={INK} strokeWidth={4} />
    <text x={0} y={fs * 0.36} textAnchor="middle" fill={P.gold} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 2 }}>{text}</text>
  </g>
}

// ------------------------------------------------------------ the money printer (a big green press with two rollers)
const PRESS = { x0: -0.95, x1: 0.85, z0: 0.15, z1: 0.85, h: 1.55 }
const printing = (f: number) => f >= T.printA && f < T.printB
const Printer: React.FC<{ f: number }> = ({ f }) => {
  const run = printing(f) ? 1 : 0
  const jx = run * Math.sin(f * 2.1) * 2.5, jy = run * Math.cos(f * 2.7) * 2
  const ang = (f >= T.printA ? Math.min(f, T.printB) - T.printA : 0) * 0.55
  const r1 = scr([-0.4, Y1 - PRESS.h - 0.05, 0.5]), r2 = scr([0.35, Y1 - PRESS.h - 0.05, 0.5])
  return <g transform={`translate(${jx} ${jy})`}>
    <Box c={CAM} b={[PRESS.x0, Y1 - PRESS.h, PRESS.z0, PRESS.x1, Y1, PRESS.z1]} t={{ top: P.pressT, front: P.press, side: P.pressS }} />
    {/* # the two big rollers on top */}
    {[r1, r2].map((q, i) => <g key={i}>
      <circle cx={q[0]} cy={q[1]} r={62} fill={P.metalS} stroke={INK} strokeWidth={LW} />
      <circle cx={q[0]} cy={q[1]} r={46} fill={P.metalT} stroke={INK} strokeWidth={3.5} />
      {[0, 1, 2, 3].map((k) => { const a = (i ? -ang : ang) + (k * Math.PI) / 2; return <line key={k} x1={q[0]} y1={q[1]} x2={q[0] + Math.cos(a) * 44} y2={q[1] + Math.sin(a) * 44} stroke={P.metalS} strokeWidth={8} strokeLinecap="round" /> })}
      <circle cx={q[0]} cy={q[1]} r={12} fill={P.metalS} stroke={INK} strokeWidth={3} />
    </g>)}
    {/* # the paper sheet running between the rollers */}
    <path d={`M${r1[0]} ${r1[1] + 62} L${r2[0]} ${r2[1] + 62}`} stroke={P.note} strokeWidth={10} />
    {/* # front plate + the out slot on the left */}
    {(() => { const q = scr([-0.05, Y1 - 0.95, PRESS.z0]); return <g>
      <rect x={q[0] - 150} y={q[1] - 34} width={300} height={68} rx={10} fill="#18342A" stroke={INK} strokeWidth={4} />
      <text x={q[0]} y={q[1] + 12} textAnchor="middle" fill={P.gold} style={{ font: '900 34px "Inter"', letterSpacing: 2 }}>MONEY PRINTER</text>
    </g> })()}
    {(() => { const q = scr([PRESS.x0, Y1 - 0.55, PRESS.z0]); return <rect x={q[0] - 14} y={q[1] - 30} width={22} height={60} rx={4} fill="#101A16" stroke={INK} strokeWidth={4} /> })()}
    {/* # gauges */}
    {[0.3, 0.6].map((x, k) => { const q = scr([x, Y1 - 0.42, PRESS.z0]); const a = -Math.PI * 0.9 + (run ? 0.7 + 0.3 * Math.sin(f * 0.8 + k) : 0.1) * Math.PI * 0.8; return <g key={k}>
      <circle cx={q[0]} cy={q[1]} r={24} fill={P.white} stroke={INK} strokeWidth={4} />
      <line x1={q[0]} y1={q[1]} x2={q[0] + Math.cos(a) * 18} y2={q[1] + Math.sin(a) * 18} stroke={P.red} strokeWidth={4} strokeLinecap="round" />
    </g> })}
  </g>
}

// ------------------------------------------------------------ the notes: out of the press → down the hatch → rain into the bakery → the pile
const HATCH_X = -1.55
const NOTE_EVERY = 3                                // # one note every 3 frames while printing
const notesOut = (f: number) => Math.max(0, Math.floor((Math.min(f, T.printB) - T.printA) / NOTE_EVERY))
const FLY = 10, FALL = 20                           // # frames: press → hatch, ceiling → pile
const PILE_X = -1.5, PILE_W = 0.68
const pileH = (n: number) => Math.min(0.75, 0.05 + 0.0075 * n)

// ------------------------------------------------------------ acting
const I = getPose('idle')
const OFFER: Pose = { ...getPose('offer'), expression: 'smiling' }
const OFFER2: Pose = { ...getPose('offer'), expression: 'neutral' }
const HOLD: Pose = { ...getPose('hold'), expression: 'smiling' }
const HOLD_SAD: Pose = { ...getPose('hold'), expression: 'worried', head: 10 }
const POCKET_FIND: Pose = { ...getPose('emptyPockets'), expression: 'neutral' }
const BITE_UP: Pose = { ...POSE_X.biteUp, expression: 'smiling' }
const BITE_DN: Pose = { ...POSE_X.biteDown, expression: 'smiling' }
// # hero x track: at the counter → step back to eat → back to the counter
const heroX = (f: number) => f < T.step1 ? 0.0 : f < T.step2 ? lerp(0.0, -0.62, easeInOut(span(f, T.step1, T.step1E))) : lerp(-0.62, 0.0, easeInOut(span(f, T.step2, T.step2E)))
const HERO_KEYS: Key[] = [
  [0, OFFER],
  [T.loaf1 - 6, { ...getPose('receive'), expression: 'smiling' }],
  [T.loaf1 + 6, HOLD],
  [T.eat, BITE_UP, 'smiling', BITE_DN, 22],
  [T.eatE, { ...I, expression: 'smiling' }],
  [T.pocket, POCKET_FIND],
  [T.pocket + 12, { ...getPose('hold'), expression: 'neutral' }],
  [T.offer2, OFFER2],
  [T.shock, { ...getPose('shock') }],
  [T.slice - 8, { ...getPose('receive'), expression: 'worried' }],
  [T.slice + 6, HOLD_SAD],
]
// # baker (owner look) behind the counter, facing left (flip)
const BAKER_KEYS: Key[] = [
  [0, { ...getPose('receive'), expression: 'smiling' }],
  [T.pay1 + 2, { ...getPose('offer'), expression: 'smiling' }],
  [T.loaf1 + 10, { ...I, expression: 'smiling' }],
  [T.tag2 - 8, { ...getPose('pointUp'), expression: 'smug' }],
  [T.tag4 + 16, { ...I, expression: 'smug' }],
  [T.buyerPay - 4, { ...getPose('receive'), expression: 'smiling' }],
  [T.buyerPay + 4, { ...getPose('offer'), expression: 'smiling' }],
  [T.buyerLoaf + 10, { ...I, expression: 'smiling' }],
  [T.no, getPose('crossNoA'), 'neutral', getPose('crossNoB'), 10],
  [T.shock + 6, { ...getPose('pointUp'), expression: 'neutral' }],
  [T.slice - 8, { ...getPose('offer'), expression: 'neutral' }],
  [T.slice + 12, { ...I, expression: 'neutral' }],
]
// # the printer boss: pulls the lever, watches it run, laughs
const BOSS_KEYS: Key[] = [
  [0, 'armsCrossed', 'smug'],
  [T.lever - 10, { ...getPose('pull'), expression: 'smug' }],
  [T.lever + 14, POSE_X.rubA, 'smug', POSE_X.rubB, 10],
  [T.printB, 'armsCrossed', 'smug'],
  [T.laugh, { ...getPose('nodA'), expression: 'smiling', head: -10 }, 'smiling', { ...getPose('nodB'), expression: 'smiling', head: -2 }, 8],
  [T.laughOut, 'armsCrossed', 'smug'],
]
// # the buyer walks in carrying a fat stack, pays it all, gets a loaf, walks to the back
const BUYER_KEYS: Key[] = [
  [0, 'carry', 'smiling'],
  [T.buyerPay - 6, { ...getPose('offer'), expression: 'smiling' }],
  [T.buyerLoaf + 4, HOLD],
]

// ============================================================ the scene
export const InflationScene: React.FC<{ f: number }> = ({ f }) => {
  const v = noteVal(f), pop = shrinkPop(f)
  // ---------- positions
  const heroAt = at(heroX(f), Y0, 0.15)
  const heroWalk1 = f >= T.step1 && f < T.step1E, heroWalk2 = f >= T.step2 && f < T.step2E
  const wk = heroWalk1 ? walking(f, T.step1, T.step1E, 0, -0.62) : heroWalk2 ? walking(f, T.step2, T.step2E, -0.62, 0) : null
  const heroPose = wk?.pose ? { ...wk.pose, r: getPose('hold').r, expression: heroWalk1 ? 'smiling' as const : 'neutral' as const } : act(f, HERO_KEYS)
  const heroFlip = heroWalk1                         // # faces left only while walking away
  const heroHand = handOf(heroPose, heroAt, heroFlip)
  const bakerAt = at(1.5, Y0, 0.9)
  const bakerPose = act(f, BAKER_KEYS), bakerHand = handOf(bakerPose, bakerAt, true)
  const bossAt = at(1.4, Y1, 0.5)
  const bossPose = act(f, BOSS_KEYS)
  // # buyer: walks in at the back, to the counter, then back out left with his loaf
  const bx = f < T.buyerA ? -2.9 : f < T.buyerOutA ? lerp(-2.9, -0.25, easeInOut(span(f, T.buyerA, T.buyerB))) : lerp(-0.25, -1.35, easeInOut(span(f, T.buyerOutA, T.buyerOutB)))
  const buyerAt = at(bx, Y0, 0.62)
  const bWalkIn = f >= T.buyerA && f < T.buyerB, bWalkOut = f >= T.buyerOutA && f < T.buyerOutB
  const bwk = bWalkIn ? walking(f, T.buyerA, T.buyerB, -2.9, -0.25) : bWalkOut ? walking(f, T.buyerOutA, T.buyerOutB, -0.25, -1.35) : null
  const buyerPose = bwk?.pose ? { ...bwk.pose, ...(bWalkIn ? { r: getPose('carry').r, l: getPose('carry').l } : { r: getPose('hold').r }), expression: 'smiling' as const } : act(f, BUYER_KEYS)
  const buyerFlip = bWalkOut || (f >= T.buyerOutB)
  const buyerHand = handOf(buyerPose, buyerAt, buyerFlip)

  // ---------- the hero's money + bread
  let heroNote: [number, number] | null = null, heroNoteS = 1.55
  if (f < T.pay1) heroNote = [heroHand.x + 10, heroHand.y - 18]
  else if (f < T.pay1 + 8) { const t = easeInOut(span(f, T.pay1, T.pay1 + 8)); heroNote = [lerp(heroHand.x + 10, bakerHand.x, t), lerp(heroHand.y - 18, bakerHand.y - 10, t) - Math.sin(Math.PI * t) * 30]; heroNoteS = lerp(1.55, 1, t) }
  if (f >= T.pocket + 6 && f < T.slice - 4) { heroNote = [heroHand.x + 10, heroHand.y - 18]; heroNoteS = f >= T.offer2 ? 1.75 : 1.3 }
  // # whole loaf: baker → you → eaten bite by bite
  let loaf1: [number, number] | null = null
  if (f >= T.pay1 + 6 && f < T.loaf1 + 4) { const t = easeInOut(span(f, T.pay1 + 6, T.loaf1 + 4)); loaf1 = [lerp(bakerHand.x, heroHand.x + 6, t), lerp(bakerHand.y, heroHand.y - 14, t) - Math.sin(Math.PI * t) * 40] }
  else if (f >= T.loaf1 + 4 && f < T.eatE) loaf1 = [heroHand.x + 6, heroHand.y - 14]
  const bites = f < T.eat ? 0 : Math.min(4, Math.floor((f - T.eat + 11) / 22))
  const loafLeft = 1 - bites * 0.24
  // # the last slice (the baker cuts it off the last loaf)
  let slice: [number, number] | null = null
  if (f >= T.slice - 6 && f < T.slice + 4) { const t = easeInOut(span(f, T.slice - 6, T.slice + 4)); slice = [lerp(bakerHand.x, heroHand.x, t), lerp(bakerHand.y, heroHand.y - 20, t) - Math.sin(Math.PI * t) * 30] }
  else if (f >= T.slice + 4) slice = [heroHand.x + 4, heroHand.y - 20]
  // # loaves left in the display case: 3 → 2 (you) → 1 (buyer) — bread never gets more
  const caseN = f < T.pay1 + 6 ? 3 : f < T.buyerLoaf - 4 ? 2 : 1
  // # buyer's loaf + his stack
  let buyerLoaf: [number, number] | null = null
  if (f >= T.buyerLoaf - 4 && f < T.buyerLoaf + 6) { const t = easeInOut(span(f, T.buyerLoaf - 4, T.buyerLoaf + 6)); buyerLoaf = [lerp(bakerHand.x, buyerHand.x, t), lerp(bakerHand.y, buyerHand.y - 14, t) - Math.sin(Math.PI * t) * 40] }
  else if (f >= T.buyerLoaf + 6) buyerLoaf = [buyerHand.x, buyerHand.y - 14]
  const stackN = f < T.buyerPay ? 9 : 0
  let paidStack: [number, number] | null = null
  if (f >= T.buyerPay && f < T.buyerPay + 8) { const t = easeInOut(span(f, T.buyerPay, T.buyerPay + 8)); paidStack = [lerp(buyerHand.x, bakerHand.x - 40, t), lerp(buyerHand.y - 10, bakerHand.y - 4, t) - Math.sin(Math.PI * t) * 34] }
  // # the till behind the counter fills up with paper
  const tillN = (f >= T.pay1 + 8 ? 1 : 0) + (f >= T.buyerPay + 8 ? 9 : 0)

  // ---------- printed notes
  const nOut = notesOut(f)
  const hatchTop = scr([HATCH_X, Y1, 0.3]), hatchBot = scr([HATCH_X, Y1 + 0.24, 0.3])
  const slot = scr([PRESS.x0 - 0.05, Y1 - 0.55, PRESS.z0])
  const flying: React.ReactNode[] = [], falling: React.ReactNode[] = []
  let landed = 0
  for (let i = 0; i < nOut + 1; i++) {
    const born = T.printA + i * NOTE_EVERY
    if (born > f || born >= T.printB) break
    const age = f - born
    if (age < FLY) { const t = age / FLY; flying.push(<Note key={i} x={lerp(slot[0], hatchTop[0] + (rnd(i) - 0.5) * 40, t)} y={lerp(slot[1], hatchTop[1] - 6, t) - Math.sin(Math.PI * t) * 90} s={0.7} r={t * 200 + i * 40} v={v} icon={false} />) }
    else if (age < FLY + FALL) {
      const t = (age - FLY) / FALL, sway = Math.sin(age * 0.5 + i) * 46 * t
      const lx = PILE_X + (rnd(i * 1.3) - 0.5) * PILE_W * 1.6
      const end = scr([lx, Y0 - pileH(landed) * 0.8, -0.2])
      falling.push(<Note key={i} x={lerp(hatchBot[0], end[0], t) + sway} y={lerp(hatchBot[1], end[1], t * t)} s={0.82} r={Math.sin(age * 0.4 + i) * 40} v={v} />)
    } else landed++
  }
  const H = pileH(landed)

  // ---------- labels
  const capK = f >= T.cap && f < T.capOut + 8 ? (1 - span(f, T.capOut, T.capOut + 8)) * easeOut(span(f, T.cap, T.cap + 8)) : 0
  const street = scr([0, Y0 + 0.02, ZF])

  return (
    <g>
      <rect width={1080} height={1920} fill="#3A2E44" />

      {/* ================= the two rooms */}
      <Room id="top" y={Y1} h={2.5} wall={P.topWall} wallS={P.topWallS} floor={P.topFloor} />
      <Room id="bak" y={Y0} h={3.0} wall={P.bakWall} wallS={P.bakWallS} floor={P.bakFloor} tiles />

      {/* ---------- printer room dressing: a vault door, a pipe, a hanging lamp */}
      {(() => { const q = scr([-1.55, Y1 - 1.25, ZB]); return <g>
        <circle cx={q[0]} cy={q[1]} r={92} fill={P.metal} stroke={INK} strokeWidth={LW} />
        <circle cx={q[0]} cy={q[1]} r={70} fill={P.metalT} stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((k) => { const a = (k / 3) * Math.PI * 2 + 0.5; return <line key={k} x1={q[0]} y1={q[1]} x2={q[0] + Math.cos(a) * 52} y2={q[1] + Math.sin(a) * 52} stroke={P.metalS} strokeWidth={10} strokeLinecap="round" /> })}
        <circle cx={q[0]} cy={q[1]} r={14} fill={P.metalS} stroke={INK} strokeWidth={3} />
      </g> })()}
      <Line c={CAM} a={[-XW, Y1 - 2.0, ZB - 0.02]} b={[XW, Y1 - 2.0, ZB - 0.02]} w={18} /><Line c={CAM} a={[-XW, Y1 - 2.0, ZB - 0.02]} b={[XW, Y1 - 2.0, ZB - 0.02]} w={10} col={P.metalS} />
      {/* # floor hatch (where the new notes drop through) */}
      {(() => { const a = scr([HATCH_X - 0.3, Y1, 0.05]), b = scr([HATCH_X + 0.3, Y1, 0.55]); return <ellipse cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2} rx={(b[0] - a[0]) / 2 + 6} ry={16} fill="#1A1420" stroke={INK} strokeWidth={4} /> })()}

      {/* ---------- bakery dressing: window, brick oven, BAKERY sign */}
      <Window x0={-2.05} x1={-1.15} y0={Y0 - 2.25} y1={Y0 - 1.05} warm />
      {(() => { const a = scr([1.0, Y0 - 2.1, ZB]), b = scr([2.05, Y0 - 0.6, ZB]); const w = b[0] - a[0], h = b[1] - a[1]; return <g>
        <rect x={a[0]} y={a[1]} width={w} height={h} fill={P.brick} stroke={INK} strokeWidth={LW} />
        {Array.from({ length: 6 }, (_, r) => <line key={r} x1={a[0]} y1={a[1] + (r + 1) * h / 7} x2={b[0]} y2={a[1] + (r + 1) * h / 7} stroke={P.brickS} strokeWidth={3} />)}
        <path d={`M${a[0] + w * 0.2} ${b[1] - 10} L${a[0] + w * 0.2} ${a[1] + h * 0.5} Q${a[0] + w * 0.5} ${a[1] + h * 0.18} ${a[0] + w * 0.8} ${a[1] + h * 0.5} L${a[0] + w * 0.8} ${b[1] - 10} Z`} fill="#2A1612" stroke={INK} strokeWidth={4} />
        <path d={`M${a[0] + w * 0.3} ${b[1] - 12} Q${a[0] + w * 0.5} ${b[1] - 60 - Math.sin(f * 0.3) * 8} ${a[0] + w * 0.7} ${b[1] - 12} Z`} fill="#FF9A3C" opacity={0.85} />
      </g> })()}
      {(() => { const q = scr([-0.35, Y0 - 2.35, ZB]); return <WallPlate x={q[0]} y={q[1]} text="BAKERY" /> })()}
      {/* # ceiling hatch the notes rain from */}
      {(() => { const q = scr([HATCH_X, Y0 - 2.78, 0.3]); return <rect x={q[0] - 70} y={q[1] - 4} width={140} height={22} rx={6} fill="#1A1420" stroke={INK} strokeWidth={4} /> })()}

      {/* ================= TOP: the money printer + its boss */}
      <Printer f={f} />
      {/* # the lever */}
      {(() => { const b = scr([1.95, Y1, 0.45]); const a = -0.45 + 1.1 * easeInOut(span(f, T.lever - 4, T.lever + 4)) - 1.1 * easeInOut(span(f, T.printB - 6, T.printB + 4)); const L = 150; const k: [number, number] = [b[0] + Math.sin(a) * L * -1, b[1] - 40 - Math.cos(a) * L]; return <g>
        <rect x={b[0] - 34} y={b[1] - 44} width={68} height={44} rx={6} fill={P.metalS} stroke={INK} strokeWidth={4} />
        <line x1={b[0]} y1={b[1] - 40} x2={k[0]} y2={k[1]} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <line x1={b[0]} y1={b[1] - 40} x2={k[0]} y2={k[1]} stroke={P.metalT} strokeWidth={8} strokeLinecap="round" />
        <circle cx={k[0]} cy={k[1]} r={22} fill={P.red} stroke={INK} strokeWidth={4} />
      </g> })()}
      <Cast who="investor" pose={bossPose} at={bossAt} f={f} seed={5} />
      {/* # BRRR while it runs */}
      {printing(f) && (() => { const q = scr([0.1, Y1 - PRESS.h - 0.75, 0.5]); const k = 1 + 0.06 * Math.sin(f * 1.7); return <g transform={`translate(${q[0]} ${q[1]}) scale(${k}) rotate(${-5 + Math.sin(f) * 2})`}>
        <text x={0} y={0} textAnchor="middle" fill={P.gold} stroke={INK} strokeWidth={9} paintOrder="stroke" style={{ font: '900 64px "Inter"', letterSpacing: 3 }}>BRRRR</text>
      </g> })()}
      {flying}

      {/* ================= BOTTOM: the bakery */}
      {/* # the buyer (furthest back) */}
      {f >= T.buyerA && <Cast who="buyer" pose={buyerPose} at={buyerAt} f={f} seed={2} flip={buyerFlip} />}
      {stackN > 0 && f >= T.buyerA && <Stack x={buyerHand.x} y={buyerHand.y - 8} n={stackN} v={v} s={0.85} />}
      {paidStack && <Stack x={paidStack[0]} y={paidStack[1]} n={9} v={v} s={0.85} />}
      {buyerLoaf && <Loaf x={buyerLoaf[0]} y={buyerLoaf[1]} s={0.85} />}
      {/* # the baker behind the counter */}
      <Cast who="owner" pose={bakerPose} at={bakerAt} f={f} seed={4} flip shadow={false} />
      {/* # counter: a glass bread case on the left, the till on the right */}
      <Box c={CAM} b={[0.45, Y0 - 1.05, 0.25, 2.1, Y0, 0.7]} t={{ top: P.woodT, front: P.wood, side: P.woodS }} />
      {(() => { const a = scr([0.55, Y0 - 1.55, 0.3]), b = scr([1.35, Y0 - 1.05, 0.3]); return <g>
        <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} fill="#DFF3FA" opacity={0.55} stroke={INK} strokeWidth={4} />
        {Array.from({ length: caseN }, (_, k) => <Loaf key={k} x={a[0] + 48 + k * 64} y={b[1] - 26} s={0.5} />)}
        <line x1={a[0] + 10} y1={a[1] + 12} x2={a[0] + 40} y2={a[1] + 40} stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />
      </g> })()}
      {(() => { const q = scr([1.8, Y0 - 1.05, 0.4]); return <g>
        <rect x={q[0] - 52} y={q[1] - 62} width={104} height={62} rx={6} fill={P.metalS} stroke={INK} strokeWidth={4} />
        <rect x={q[0] - 40} y={q[1] - 52} width={80} height={26} rx={3} fill="#1A2420" />
        {Array.from({ length: Math.min(10, tillN) }, (_, k) => <Note key={k} x={q[0] + (rnd(k) - 0.5) * 20} y={q[1] - 70 - k * 5} s={0.55} v={v} icon={false} r={(rnd(k + 9) - 0.5) * 20} />)}
      </g> })()}
      {(() => { const q = scr([0.95, Y0 - 0.55, 0.25]); return <g transform={`translate(${q[0]} ${q[1]})`}><rect x={-80} y={-26} width={160} height={52} rx={8} fill="#3A2418" stroke={INK} strokeWidth={4} /><text x={0} y={11} textAnchor="middle" fill={P.gold} style={{ font: '900 30px "Inter"', letterSpacing: 2 }}>BREAD</text></g> })()}
      {/* # the price board over the bread */}
      {(() => { const q = scr([0.95, Y0 - 2.12, 0.3]); return <PriceTag x={q[0]} y={q[1]} f={f} /> })()}

      {/* # you */}
      <Cast who="hero" pose={heroPose} at={heroAt} f={f} seed={1} flip={heroFlip} />
      {loaf1 && <Loaf x={loaf1[0]} y={loaf1[1]} s={0.85} left={loafLeft} />}
      {slice && <Slice x={slice[0]} y={slice[1]} s={1.0} />}
      {heroNote && <g>
        {heroNoteS > 1.6 && <ellipse cx={heroNote[0]} cy={heroNote[1]} rx={110} ry={70} fill="#FFFFFF" opacity={0.35} />}
        <Note x={heroNote[0]} y={heroNote[1]} s={heroNoteS} v={f < T.pay1 + 8 ? 1 : v} pop={pop} />
      </g>}

      {/* # the pile of new paper on the bakery floor (in front) */}
      {landed > 0 && (() => {
        const N = 20, edge = Array.from({ length: N + 1 }, (_, k) => { const u = k / N * 2 - 1; const x = PILE_X + u * PILE_W; return scr([x, Y0 - H * Math.max(0, 1 - Math.pow(Math.abs(u), 1.8)), -0.2]) })
        return <g>
          <path d={`M${edge.map((q) => `${q[0]} ${q[1]}`).join(' L')} Z`} fill={P.noteS} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
          {Array.from({ length: Math.min(70, landed) }, (_, k) => { const u = rnd(k * 2.1) * 2 - 1; const x = PILE_X + u * PILE_W * 0.9; const hy = H * Math.max(0, 1 - Math.pow(Math.abs(u), 1.8)); const q = scr([x, Y0 - 0.04 - rnd(k * 5.3) * hy * 0.9, -0.2]); return <Note key={k} x={q[0]} y={q[1]} s={0.62} r={(rnd(k * 7.1) - 0.5) * 70} v={v} pop={pop} /> })}
        </g>
      })()}
      {falling}

      {/* ================= slabs + building frame */}
      <Slab y={Y1} /><Slab y={Y2 + 0.22} />
      {(() => { const a = scr([-XW - 0.25, Y2, ZF]), b = scr([-XW, Y0 + 0.02, ZF]), c = scr([XW, Y2, ZF]), d = scr([XW + 0.25, Y0 + 0.02, ZF]); return <g>
        <rect x={a[0] - 60} y={a[1]} width={b[0] - a[0] + 60} height={b[1] - a[1]} fill={P.facade} stroke={INK} strokeWidth={LW} />
        <rect x={c[0]} y={c[1]} width={d[0] - c[0] + 60} height={d[1] - c[1]} fill={P.facade} stroke={INK} strokeWidth={LW} />
        {Array.from({ length: 24 }, (_, k) => <g key={k}><line x1={a[0] - 60} y1={a[1] + k * 64} x2={b[0]} y2={a[1] + k * 64} stroke={P.facadeS} strokeWidth={3} /><line x1={c[0]} y1={c[1] + k * 64} x2={d[0] + 60} y2={c[1] + k * 64} stroke={P.facadeS} strokeWidth={3} /></g>)}
      </g> })()}
      <rect x={0} y={street[1]} width={1080} height={1920 - street[1]} fill="#2E2638" /><rect x={0} y={street[1]} width={1080} height={14} fill="#4E4260" />

      {/* ================= bubbles */}
      <Bubble f={f} a={T.shock} b={T.slice} x={heroAt.x - 150} y={heroAt.y - 520} text="?!" fs={56} />
      <Bubble f={f} a={T.laugh} b={T.laughOut} x={bossAt.x - 250} y={bossAt.y - 420} text="HA HA!" jig={2} />

      {/* ================= caption in the street band */}
      {capK > 0.01 && <g transform={`translate(540 ${street[1] + 120}) scale(${0.9 + 0.1 * capK})`} opacity={capK}>
        <rect x={-300} y={-62} width={600} height={124} rx={22} fill="#1E1626" stroke={P.gold} strokeWidth={4} />
        <text x={0} y={-12} textAnchor="middle" fill={P.white} style={{ font: '800 46px "Inter"' }}>Same bread.</text>
        <text x={0} y={42} textAnchor="middle" fill={P.gold} opacity={span(f, T.cap + 14, T.cap + 22)} style={{ font: '800 46px "Inter"' }}>More paper.</text>
      </g>}

      {/* ================= header */}
      <rect x={0} y={0} width={1080} height={150} fill="#1E1626" />
      <rect x={0} y={146} width={1080} height={8} fill={P.gold} />
      <text x={540} y={84} textAnchor="middle" fill={P.white} style={{ font: '900 62px "Inter"', letterSpacing: 1 }}>HOW INFLATION WORKS</text>
      <text x={540} y={126} textAnchor="middle" fill={P.gold} style={{ font: '700 30px "Inter"' }}>more money, same bread</text>
      <rect width={1080} height={1920} fill="url(#inf-vig)" />
    </g>
  )
}
void faceOf; void clamp01

export const InflationLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, INF_FRAMES - 1)          // # the last frames blend into frame 0 so the loop is seamless
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs><radialGradient id="inf-vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#140C18" stopOpacity={0.45} /></radialGradient></defs>
      <InflationScene f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><InflationScene f={0} /></g>}
    </svg>
  )
}
