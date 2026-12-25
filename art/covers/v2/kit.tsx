// ============================================================
// COVER KIT v2 (owner 2026-11-13: "people need to click my videos")
// Rules: 2–4 huge words that ADD to the title · one hero object/scene
// filling the frame · real brand cues (colours + shapes) · drawn famous
// faces with emotion · drama (breaking, falling, burning, traps) ·
// colours varied per video · mascot only when a reaction is the story.
// Each finished cover is saved as new_cover.jpg in its video folder
// (old thumb_*.jpg are never touched) by temp/v2all.ts.
// ============================================================
import React from 'react'
import { CoverCanvas, Sky, Glow, Burst, type Canvas } from '../kit'
import { Words, type Line } from '../words'
import { getProp } from '../../props/registry'
import { makeCover, type Cover } from '../registry'
import { Hero } from '../cast'

export const INK = '#05070C'
export type Kind = 'long' | 'shorts'
// # a v2 cover: `folder` = the video's output folder (kind/name), where new_cover.jpg goes
export type V2 = Cover & { folder: string }
export const v2 = (kind: Kind, folder: string, id: string, concept: string, C: React.FC): V2 =>
  ({ ...makeCover({ id: `v2-${id}`, job: 'v2', canvas: kind === 'long' ? 'wide' : 'tall', concept, Component: C }), folder: `${kind}/${folder}` })

// ------------------------------------------------------------ backgrounds
// # one call = a full backdrop: gradient + optional rays/grid/spotlight + vignette
export const Bg: React.FC<{ c: Canvas; top: string; bottom: string; id: string; spot?: { x: number; color?: string; o?: number }
  rays?: { x: number; y: number; color: string; o?: number }; grid?: string; glow?: { x: number; y: number; r: number; color: string; o?: number }; vig?: number }> =
  ({ c, top, bottom, id, spot, rays, grid, glow, vig = 0.6 }) => {
    const W = c === 'wide' ? 1920 : 1080, H = c === 'wide' ? 1080 : 1920
    return <g>
      <Sky canvas={c} top={top} bottom={bottom} id={`s${id}`} />
      {rays && <Burst canvas={c} cx={rays.x} cy={rays.y} color={rays.color} opacity={rays.o ?? 0.14} rays={20} />}
      {grid && <g opacity={0.14}>{Array.from({ length: 14 }, (_, k) => <path key={`v${k}`} d={`M${k * W / 12} 0 L${k * W / 12} ${H}`} stroke={grid} strokeWidth={2} />)}
        {Array.from({ length: 14 }, (_, k) => <path key={`h${k}`} d={`M0 ${k * H / 8} L${W} ${k * H / 8}`} stroke={grid} strokeWidth={2} />)}</g>}
      {glow && <Glow id={`g${id}`} x={glow.x} y={glow.y} r={glow.r} color={glow.color} opacity={glow.o ?? 0.5} />}
      {spot && <g><defs><linearGradient id={`sp${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={spot.color ?? '#FFF1C8'} stopOpacity={spot.o ?? 0.3} /><stop offset="1" stopColor={spot.color ?? '#FFF1C8'} stopOpacity={0} /></linearGradient></defs>
        <path d={`M${spot.x - 70} 0 L${spot.x + 70} 0 L${spot.x + W * 0.33} ${H} L${spot.x - W * 0.33} ${H} Z`} fill={`url(#sp${id})`} /></g>}
      {vig > 0 && <g><defs><radialGradient id={`vg${id}`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor={INK} stopOpacity={0} /><stop offset="1" stopColor={INK} stopOpacity={vig} /></radialGradient></defs>
        <rect width={W} height={H} fill={`url(#vg${id})`} /></g>}
    </g>
  }
// # a floor band
export const Floor: React.FC<{ c: Canvas; y: number; color: string; edge?: string }> = ({ c, y, color, edge }) => {
  const W = c === 'wide' ? 1920 : 1080, H = c === 'wide' ? 1080 : 1920
  return <g><rect x={0} y={y} width={W} height={H - y} fill={color} />{edge && <path d={`M0 ${y} L${W} ${y}`} stroke={edge} strokeWidth={6} opacity={0.6} />}</g>
}

// ------------------------------------------------------------ words + canvas
export const Canvas2: React.FC<{ c: Canvas; children: React.ReactNode }> = ({ c, children }) => <CoverCanvas canvas={c} emblem="tl">{children}</CoverCanvas>
export const Say: React.FC<{ lines: Line[]; x: number; y: number; r?: number; ring?: string; ink?: string }> = ({ lines, x, y, r = -3, ring = '#101522', ink }) =>
  <Words lines={lines} x={x} y={y} rotate={r} ring={ring} ink={ink} />

// ------------------------------------------------------------ library prop (no gate box)
export const P: React.FC<{ id: string; x: number; y: number; s: number; r?: number; o?: number }> = ({ id, x, y, s, r = 0, o = 1 }) => {
  const C = getProp(id).Component
  return <g opacity={o} transform={`rotate(${r} ${x} ${y})`}><C size={s} x={x - s / 2} y={y - s / 2} frame={0} /></g>
}
// # the mascot, only when a reaction is the story
export const Mascot: React.FC<{ pose: any; face: any; x: number; y: number; s: number; who?: string }> = ({ pose, face, x, y, s, who }) =>
  <Hero pose={pose} expression={face} x={x} y={y} scale={s} who={who} />

// ------------------------------------------------------------ drama pieces
// # a jagged red crash line (points in canvas px)
export const Crash: React.FC<{ pts: [number, number][]; color?: string; w?: number; up?: boolean }> = ({ pts, color = '#FF3B4E', w = 30, up }) => {
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L')
  const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), hl = w * 2.6
  const side = (k: number) => `${b[0] - Math.cos(ang) * hl + Math.cos(ang + k * Math.PI / 2) * hl * 0.6} ${b[1] - Math.sin(ang) * hl + Math.sin(ang + k * Math.PI / 2) * hl * 0.6}`
  const head = `M${b[0] + Math.cos(ang) * w * 0.6} ${b[1] + Math.sin(ang) * w * 0.6} L${side(1)} L${side(-1)} Z`
  return <g strokeLinejoin="round" strokeLinecap="round">
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 22} /><path d={head} fill={INK} stroke={INK} strokeWidth={18} />
    <path d={d} fill="none" stroke={up ? '#3DDC84' : color} strokeWidth={w} /><path d={head} fill={up ? '#3DDC84' : color} />
  </g>
}
// # a flying banknote
export const Bill: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = '#5FBF6A' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-95} y={-48} width={190} height={96} rx={10} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-80} y={-34} width={160} height={68} rx={6} fill="none" stroke="#2E7A3A" strokeWidth={4} />
    <circle r={24} fill="#2E7A3A" /><text y={12} textAnchor="middle" style={{ font: '400 36px "Bebas Neue"' }} fill="#BFF0C4">$</text>
  </g>
)
// # a gold coin
export const Coin: React.FC<{ x: number; y: number; r?: number; t?: string }> = ({ x, y, r = 40, t = '$' }) => (
  <g><circle cx={x} cy={y} r={r} fill="#F2B632" stroke={INK} strokeWidth={r * 0.18} /><circle cx={x} cy={y} r={r * 0.68} fill="none" stroke="#B8801A" strokeWidth={r * 0.1} />
    <text x={x} y={y + r * 0.36} textAnchor="middle" style={{ font: `400 ${r * 1.05}px "Bebas Neue"` }} fill="#8A5A0E">{t}</text></g>
)
// # a burst of flying bills from a point, spreading to one side
export const Spray: React.FC<{ x: number; y: number; dir?: 1 | -1; n?: number; s?: number }> = ({ x, y, dir = 1, n = 4, s = 1 }) =>
  <g>{Array.from({ length: n }, (_, k) => <Bill key={k} x={x + dir * (90 + k * 120) * s} y={y - 60 * s + ((k * 97) % 160) * s - 40 * s} r={dir * (-25 + k * 17)} s={s * (1 - k * 0.08)} />)}</g>
// # a big text block on an object (e.g. a price, a %)
export const Stamp: React.FC<{ x: number; y: number; t: string; size: number; fill?: string; ring?: string; r?: number }> = ({ x, y, t, size, fill = '#FFFFFF', ring = INK, r = 0 }) => (
  <g transform={`rotate(${r} ${x} ${y})`}>
    <text x={x} y={y} textAnchor="middle" style={{ font: `400 ${size}px "Bebas Neue"` }} fill={ring} stroke={ring} strokeWidth={size * 0.16} strokeLinejoin="round">{t}</text>
    <text x={x} y={y} textAnchor="middle" style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill}>{t}</text>
  </g>
)

// ------------------------------------------------------------ brand pieces
// # a payment / member card with two brand colour bands
export const BrandCard: React.FC<{ x: number; y: number; r?: number; s?: number; a: string; b?: string; name: string; sub?: string; body?: string; nameC?: string }> =
  ({ x, y, r = 0, s = 1, a, b, name, sub, body = '#F7F4EE', nameC = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-424} y={-254} width={900} height={560} rx={44} fill={INK} opacity={0.5} />
    <rect x={-450} y={-280} width={900} height={560} rx={44} fill={body} stroke={INK} strokeWidth={12} />
    <path d={`M-450 -236 Q-450 -280 -406 -280 L${b ? 120 : 406} -280 ${b ? 'L60 -120' : 'Q450 -280 450 -236 L450 -120'} L-450 -120 Z`} fill={a} />
    {b && <path d="M120 -280 L406 -280 Q450 -280 450 -236 L450 -120 L60 -120 Z" fill={b} />}
    <text x={-400} y={-160} style={{ font: '400 128px "Bebas Neue"', letterSpacing: 6 }} fill={nameC}>{name}</text>
    <rect x={-390} y={-60} width={150} height={112} rx={18} fill="#E8B33A" stroke={INK} strokeWidth={7} />
    <path d="M-390 -4 L-240 -4 M-315 -60 L-315 52" stroke="#9A6E12" strokeWidth={6} />
    {sub && <text x={-390} y={160} style={{ font: '400 80px "Bebas Neue"', letterSpacing: 8 }} fill="#1B2A44">{sub}</text>}
    <path d="M150 -280 L260 -280 L-40 280 L-150 280 Z" fill="#FFFFFF" opacity={0.16} />
  </g>
)
// # the golden arches (McDonald's cue)
export const Arches: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300 200 C -300 -240, -60 -240, 0 40 C 60 -240, 300 -240, 300 200" fill="none" stroke={INK} strokeWidth={110} strokeLinecap="butt" />
    <path d="M-300 200 C -300 -240, -60 -240, 0 40 C 60 -240, 300 -240, 300 200" fill="none" stroke="#FFC72C" strokeWidth={80} strokeLinecap="butt" />
  </g>
)
// # a green music disc with three sound arcs (Spotify cue)
export const Disc: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g><circle cx={x} cy={y} r={r} fill="#1DB954" stroke={INK} strokeWidth={r * 0.06} />
    {[0.42, 0.25, 0.1].map((k, i) => <path key={i} d={`M${x - r * (0.55 - i * 0.05)} ${y - r * k} Q${x} ${y - r * (k + 0.2)} ${x + r * (0.55 - i * 0.05)} ${y - r * k + r * 0.12}`} fill="none" stroke={INK} strokeWidth={r * (0.13 - i * 0.02)} strokeLinecap="round" />)}</g>
)
// # a phone with an app screen (centre x,y)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; screen: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, screen, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-330} width={340} height={660} rx={48} fill="#10131C" stroke={INK} strokeWidth={12} />
    <rect x={-148} y={-300} width={296} height={600} rx={30} fill={screen} />
    <rect x={-50} y={-318} width={100} height={14} rx={7} fill="#2A2F3A" />
    {children}
  </g>
)
// # a storefront sign / billboard
export const Sign: React.FC<{ x: number; y: number; w: number; h: number; bg: string; t: string; fg?: string; size?: number; r?: number }> = ({ x, y, w, h, bg, t, fg = '#FFFFFF', size, r = 0 }) => (
  <g transform={`rotate(${r} ${x} ${y})`}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={18} fill={bg} stroke={INK} strokeWidth={10} />
    <text x={x} y={y + (size ?? h * 0.6) * 0.36} textAnchor="middle" style={{ font: `400 ${size ?? h * 0.6}px "Bebas Neue"`, letterSpacing: 4 }} fill={fg}>{t}</text></g>
)

// ------------------------------------------------------------ famous faces
// # a close-up illustrated portrait, head + shoulders (x = centre, y = chin)
export type Look = 'buffett' | 'musk' | 'jensen' | 'altman' | 'zuck' | 'bezos' | 'man' | 'woman' | 'oldman'
export type Mood = 'shocked' | 'smug' | 'worried' | 'smiling' | 'angry' | 'sly'
const LOOK: Record<Look, { skin: string; hair: string; top: 'bald' | 'short' | 'swept' | 'curly' | 'long' | 'white'; glasses?: string; fit: 'suit' | 'leather' | 'tee' | 'hoodie'; tie?: string }> = {
  buffett: { skin: '#F1C7A8', hair: '#F2F0EA', top: 'white', glasses: '#1A1A1A', fit: 'suit', tie: '#B22A3A' },
  musk:    { skin: '#EFC4A4', hair: '#4A3426', top: 'short', fit: 'tee' },
  jensen:  { skin: '#E8B990', hair: '#1C1C22', top: 'swept', glasses: '#2A2A2A', fit: 'leather' },
  altman:  { skin: '#F0C8A8', hair: '#6B4A30', top: 'curly', fit: 'hoodie' },
  zuck:    { skin: '#F2CCAE', hair: '#5A3A22', top: 'short', fit: 'tee' },
  bezos:   { skin: '#E9BC98', hair: '#E9BC98', top: 'bald', fit: 'suit', tie: '#22304A' },
  man:     { skin: '#D9A47E', hair: '#2A1E16', top: 'short', fit: 'suit', tie: '#2F5FD0' },
  woman:   { skin: '#C98E6A', hair: '#2A1A12', top: 'long', fit: 'suit' },
  oldman:  { skin: '#EEC4A2', hair: '#D8D4CC', top: 'white', fit: 'suit', tie: '#3A6A4A' },
}
export const Face: React.FC<{ look: Look; mood: Mood; x: number; y: number; s?: number; flip?: boolean }> = ({ look, mood, x, y, s = 1, flip }) => {
  const L = LOOK[look], sk = L.skin, sh = '#00000022'
  const fit = { suit: '#1E2638', leather: '#141414', tee: '#22262E', hoodie: '#3A3F4A' }[L.fit]
  // # eyes: whites + pupils, brows by mood
  const brow = { shocked: [-30, 30, -38], smug: [-6, 14, -26], worried: [18, -18, -26], smiling: [-4, -4, -28], angry: [24, -24, -18], sly: [-14, 18, -22] }[mood]
  const eyeR = mood === 'shocked' ? 26 : mood === 'sly' || mood === 'smug' ? 16 : 21
  const mouth = {
    shocked: <ellipse cx={0} cy={-95} rx={34} ry={46} fill="#3A0E14" stroke={INK} strokeWidth={7} />,
    smug: <path d="M-50 -100 Q10 -80 60 -118" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />,
    worried: <path d="M-50 -88 Q-25 -108 0 -92 Q25 -76 50 -96" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />,
    smiling: <path d="M-62 -112 Q0 -40 62 -112 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />,
    angry: <path d="M-56 -84 Q0 -120 56 -84" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />,
    sly: <path d="M-40 -104 Q20 -88 64 -120" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />,
  }[mood]
  return <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`} strokeLinejoin="round">
    {/* # shoulders + outfit */}
    <path d="M-330 340 Q-320 70 -120 30 L120 30 Q320 70 330 340 Z" fill={fit} stroke={INK} strokeWidth={10} />
    {L.fit === 'suit' && <g><path d="M-70 30 L0 150 L70 30 Z" fill="#F4F4F0" stroke={INK} strokeWidth={7} />{L.tie && <path d="M-18 50 L18 50 L28 200 L0 240 L-28 200 Z" fill={L.tie} stroke={INK} strokeWidth={6} />}
      <path d="M-120 30 L-20 200 M120 30 L20 200" stroke="#0A0F1A" strokeWidth={8} /></g>}
    {L.fit === 'leather' && <path d="M-110 30 L-30 190 M110 30 L30 190 M-200 120 L-150 300" stroke="#3A3A3A" strokeWidth={10} fill="none" />}
    {L.fit === 'hoodie' && <path d="M-130 40 Q0 120 130 40" fill="none" stroke="#2A2E38" strokeWidth={22} />}
    {/* # neck + head */}
    <rect x={-58} y={-40} width={116} height={90} fill={sk} stroke={INK} strokeWidth={8} />
    <ellipse cx={-150} cy={-210} rx={30} ry={46} fill={sk} stroke={INK} strokeWidth={8} />
    <ellipse cx={150} cy={-210} rx={30} ry={46} fill={sk} stroke={INK} strokeWidth={8} />
    <path d="M-150 -250 Q-155 -60 -60 -20 Q0 0 60 -20 Q155 -60 150 -250 Q150 -420 0 -425 Q-150 -420 -150 -250 Z" fill={sk} stroke={INK} strokeWidth={9} />
    <path d="M60 -20 Q155 -60 150 -250 Q130 -120 40 -30 Z" fill={sh} />
    {/* # hair */}
    {L.top === 'white' && <g fill={L.hair} stroke={INK} strokeWidth={7}><path d="M-158 -230 Q-170 -330 -110 -370 Q-120 -300 -130 -220 Z" /><path d="M158 -230 Q170 -330 110 -370 Q120 -300 130 -220 Z" /><path d="M-100 -395 Q0 -450 100 -395 Q40 -415 0 -410 Q-40 -415 -100 -395 Z" /></g>}
    {L.top === 'short' && <path d="M-156 -260 Q-170 -440 0 -450 Q170 -440 156 -260 Q140 -350 60 -370 Q0 -350 -60 -372 Q-140 -350 -156 -260 Z" fill={L.hair} stroke={INK} strokeWidth={8} />}
    {L.top === 'swept' && <path d="M-156 -250 Q-175 -450 20 -460 Q190 -440 156 -250 Q150 -330 100 -365 Q20 -395 -80 -370 Q-140 -340 -156 -250 Z" fill={L.hair} stroke={INK} strokeWidth={8} />}
    {L.top === 'curly' && <g fill={L.hair} stroke={INK} strokeWidth={7}>{[-130, -80, -30, 20, 70, 120].map((cx, k) => <circle key={k} cx={cx} cy={-395 + (k % 2) * 22} r={48} />)}<path d="M-158 -250 Q-170 -340 -130 -380 L-120 -300 Z" /></g>}
    {L.top === 'long' && <path d="M-170 -60 Q-200 -460 0 -460 Q200 -460 170 -60 L130 -60 Q150 -330 0 -380 Q-150 -330 -130 -60 Z" fill={L.hair} stroke={INK} strokeWidth={8} />}
    {/* # brows, eyes */}
    {[-1, 1].map((sd) => <g key={sd}>
      <path d={`M${sd * 25} ${-300 + (sd < 0 ? brow[1] : brow[0]) * 0.5} L${sd * 105} ${-300 + (sd < 0 ? brow[0] : brow[1]) * 0.5}`} stroke={look === 'buffett' || look === 'oldman' ? '#CFCBC2' : L.hair === sk ? '#5A4030' : L.hair} strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={sd * 62} cy={-240} rx={34} ry={mood === 'shocked' ? 34 : mood === 'sly' || mood === 'smug' ? 16 : 26} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <circle cx={sd * 62 + (mood === 'sly' ? 10 : 0)} cy={-238} r={eyeR * 0.6} fill={INK} />
    </g>)}
    {L.glasses && <g fill="none" stroke={L.glasses} strokeWidth={12}><circle cx={-62} cy={-240} r={56} /><circle cx={62} cy={-240} r={56} /><path d="M-6 -240 L6 -240 M-118 -246 L-150 -256 M118 -246 L150 -256" /></g>}
    {/* # nose + mouth */}
    <path d="M0 -215 Q-22 -160 -8 -150 Q10 -146 20 -156" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    {mouth}
    {mood === 'worried' || mood === 'shocked' ? <path d="M128 -300 q14 26 0 40 q-14 -14 0 -40 Z" fill="#8FD3FF" stroke={INK} strokeWidth={4} /> : null}
  </g>
}

export { Words, Glow, Burst }
