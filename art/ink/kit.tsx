// ============================================================
// INK STYLE KIT (CapitalCode, owner 2026-12-11, studied from ref5 — see
// research/references/viral_short/owner_refs/ref5/NOTES.md). Our own identity:
// flat cartoon with black ink outlines + halftone screen-tone shading, a paper
// band at the top for the headline captions, pastel worlds with red only for
// numbers / stamps / NO signs. Everything here is a pure function of the frame.
// ============================================================
import React from 'react'

// ------------------------------------------------------------ palette (measured from ref5, tuned to our brand)
export const INK = '#1C1B17'          // # outline + text black (never pure #000: softer on paper)
export const LW = 5                    // # outline width at 1080 px (ref ≈ 3.5–4.5)
export const PAPER = '#F4F2EA'         // # the paper band
export const PAPER2 = '#EEEBE0'        // # paper texture dots / bottom paper
export const RED = '#E5333B'           // # key words, numbers, stamps
export const RED_D = '#9E1C22'         // # the 3D side of slam numbers
export const C = {
  sky: '#CFE8F2', sky2: '#EAF6F8', grass: '#8FD06E', grass2: '#7BC45C', grassD: '#5DA94A',
  road: '#535A5E', roadLine: '#F1E2A6', walk: '#DCD8C8', walk2: '#C9C4B2', hill: '#A9D98A',
  brick: '#C47A63', brickD: '#A8604C', cream: '#F3E9D2', glass: '#CFEAF5', glassD: '#9CCBE0',
  gold: '#F2B33D', goldD: '#D2931E', navy: '#2E3F6E', navyD: '#22304F', money: '#9BD27F', moneyD: '#5FA25A',
  wood: '#B9844F', woodD: '#8C5E33', white: '#FFFFFF', grey: '#B9BDB5', greyD: '#868B84',
  sage: '#B9CBA6', sand: '#E4D5B0', slate: '#B2C5D3', mustard: '#E8BE4E', blush: '#F29A9A',
}

// ------------------------------------------------------------ timing helpers (frames)
export const FPS = 30
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const ease = (t: number) => { const x = clamp01(t); return x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2 }
export const easeOut = (t: number) => 1 - (1 - clamp01(t)) ** 3
export const easeIn = (t: number) => clamp01(t) ** 3
// # 0→1 over d frames from frame a (eased)
export const prog = (f: number, a: number, d: number) => ease((f - a) / d)
// # pop scale: 0 → 1.18 overshoot → 1 in ~8 frames (ref5: every noun pops on its word)
export const popS = (f: number, a: number, d = 9) => {
  const t = (f - a) / d
  if (t <= 0) return 0
  if (t >= 1) return 1 + Math.sin(Math.min(1, (t - 1) / 0.6) * Math.PI) * 0.03 * (1 - clamp01(t - 1))
  return easeOut(t) * (1 + 0.18 * Math.sin(t * Math.PI))
}
// # slam: lands huge (1.5) and settles to 1 with a tiny bounce (ref5 big red numbers)
export const slamS = (f: number, a: number, d = 8) => {
  const t = (f - a) / d
  if (t <= 0) return 0
  if (t >= 2) return 1
  if (t < 1) return lerp(1.6, 0.94, t * t)
  return lerp(0.94, 1, easeOut(t - 1))
}
// # a small shake after an impact (px), decays over d frames
export const shake = (f: number, a: number, amp = 10, d = 10) => {
  const t = f - a
  if (t < 0 || t > d) return { x: 0, y: 0 }
  const k = (1 - t / d) * amp
  return { x: Math.sin(t * 2.7) * k, y: Math.cos(t * 3.3) * k * 0.6 }
}
// # interpolate a keyed value: keys [[frame, value], ...] with easing between keys
export const keyed = (f: number, keys: [number, number][], e = ease) => {
  if (f <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i], [f0, v0] = keys[i - 1]
    if (f < f1) return lerp(v0, v1, e((f - f0) / Math.max(1, f1 - f0)))
  }
  return keys[keys.length - 1][1]
}
// # tiny deterministic noise (no Math.random in renders)
export const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

// ------------------------------------------------------------ shared SVG defs: halftone + paper texture
// # halftone = the printed screen-tone dots on the shaded side of every object (ref5's premium "print" look)
export const InkDefs: React.FC = () => (
  <defs>
    <pattern id="ht" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={4.5} cy={4.5} r={1.9} fill={INK} />
    </pattern>
    <pattern id="htFine" width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={3} cy={3} r={1.1} fill={INK} />
    </pattern>
    <pattern id="htW" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={4.5} cy={4.5} r={1.7} fill="#FFFFFF" />
    </pattern>
    <pattern id="paperTex" width={14} height={14} patternUnits="userSpaceOnUse">
      <circle cx={3} cy={3} r={1.1} fill="#D9D5C6" opacity={0.55} />
      <circle cx={10} cy={10} r={0.8} fill="#D9D5C6" opacity={0.4} />
    </pattern>
  </defs>
)
// # a halftone shading layer: draw the same shape again with this fill on top (opacity = how dark)
export const ht = (o = 0.13) => ({ fill: 'url(#ht)', opacity: o })
export const ink = (w = LW) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const })

// ------------------------------------------------------------ comic graphic devices
// # red NO circle-slash (ref5: "no toilet", "no windows")
export const NoSign: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={r} fill="none" stroke={INK} strokeWidth={r * 0.26 + 6} />
    <circle r={r} fill="none" stroke={RED} strokeWidth={r * 0.26} />
    <path d={`M${-r * 0.7} ${-r * 0.7} L${r * 0.7} ${r * 0.7}`} stroke={INK} strokeWidth={r * 0.24 + 6} />
    <path d={`M${-r * 0.7} ${-r * 0.7} L${r * 0.7} ${r * 0.7}`} stroke={RED} strokeWidth={r * 0.24} />
  </g>
)
// # jagged white comic burst with a word ("CLANG!", "SNAP!")
export const Burst: React.FC<{ x: number; y: number; w: number; text: string; k: number; r?: number; size?: number }> = ({ x, y, w, text, k, r = -6, size = 46 }) => {
  if (k <= 0) return null
  const n = 14, h = w * 0.55
  const d = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? 0.78 : 1 + hash(i) * 0.12
    return `${i ? 'L' : 'M'}${Math.cos(a) * w / 2 * rr} ${Math.sin(a) * h / 2 * rr}`
  }).join(' ') + 'Z'
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <path d={d} fill="#FFFFFF" {...ink(5)} />
    <text x={0} y={size * 0.36} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: size, letterSpacing: 1 }}>{text}</text>
  </g>
}
// # rubber stamp (UNPAID / SOLD / PAID ✓): red outlined box, slight rotation, slams in
export const Stamp: React.FC<{ x: number; y: number; text: string; k: number; r?: number; size?: number; col?: string }> = ({ x, y, text, k, r = -8, size = 64, col = RED }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.56 + 50
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.5} rx={12} fill={col} {...ink(5)} />
    <rect x={-w / 2 + 10} y={-size * 0.75 + 10} width={w - 20} height={size * 1.5 - 20} rx={6} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.85} />
    <text x={0} y={size * 0.36} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: size, letterSpacing: 2 }}>{text}</text>
  </g>
}
// # BIG red slam number with black outline + 3D extrusion (ref5 "$2,000", "200")
export const Slam: React.FC<{ x: number; y: number; text: string; k: number; size?: number; r?: number; col?: string; colD?: string }> = ({ x, y, text, k, size = 190, r = -3, col = RED, colD = RED_D }) => {
  if (k <= 0) return null
  const st = { fontFamily: 'Anton', fontSize: size, letterSpacing: 0 }
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    {/* # extrusion: the same text stepped down-right in the dark red, all outlined */}
    {[10, 8, 6, 4, 2].map((o) => <text key={o} x={o} y={o} textAnchor="middle" fill={colD} stroke={INK} strokeWidth={10} strokeLinejoin="round" style={st}>{text}</text>)}
    <text x={0} y={0} textAnchor="middle" fill={col} stroke={INK} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke" style={st}>{text}</text>
    <text x={0} y={0} textAnchor="middle" fill={col} style={st}>{text}</text>
    {/* # a white shine on the upper half of the letters */}
    <clipPath id={`sl-${text.replace(/\W/g, '')}-${Math.round(x)}`}><rect x={-2000} y={-size * 0.95} width={4000} height={size * 0.3} /></clipPath>
    <text x={0} y={0} textAnchor="middle" fill="#FFFFFF" opacity={0.22} clipPath={`url(#sl-${text.replace(/\W/g, '')}-${Math.round(x)})`} style={st}>{text}</text>
  </g>
}
// # black pill tag under a number ("A MONTH", "A YEAR"), with an optional tiny calendar icon
export const Pill: React.FC<{ x: number; y: number; text: string; k: number; cal?: boolean; r?: number }> = ({ x, y, text, k, cal = true, r = -3 }) => {
  if (k <= 0) return null
  const w = text.length * 26 + (cal ? 110 : 60)
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill={INK} />
    {cal && <g transform={`translate(${-w / 2 + 50} 0)`}>
      <rect x={-22} y={-20} width={44} height={40} rx={6} fill="#FFFFFF" />
      <rect x={-22} y={-20} width={44} height={12} rx={4} fill="#5E8BEA" />
      {[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={-15 + i * 11} y={-2 + j * 10} width={7} height={6} fill="#5E8BEA" />))}
    </g>}
    <text x={cal ? 26 : 0} y={14} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 40, letterSpacing: 2 }}>{text}</text>
  </g>
}
// # little 4-point sparkles around something that just popped in
export const Sparkles: React.FC<{ x: number; y: number; f: number; at: number; spread?: number; n?: number }> = ({ x, y, f, at, spread = 120, n = 4 }) => {
  const t = (f - at) / 16
  if (t <= 0 || t >= 1) return null
  return <g>{Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + 0.6, d = spread * (0.6 + 0.6 * t), s = Math.sin(t * Math.PI) * 18
    return <path key={i} transform={`translate(${x + Math.cos(a) * d} ${y + Math.sin(a) * d})`}
      d={`M0 ${-s} Q${s * 0.15} ${-s * 0.15} ${s} 0 Q${s * 0.15} ${s * 0.15} 0 ${s} Q${-s * 0.15} ${s * 0.15} ${-s} 0 Q${-s * 0.15} ${-s * 0.15} 0 ${-s}Z`} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
  })}</g>
}
// # "!" or "?" over a head
export const Mark: React.FC<{ x: number; y: number; k: number; ch?: '!' | '?'; r?: number }> = ({ x, y, k, ch = '!', r = 10 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <text x={0} y={0} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 90 }}>{ch}</text>
  </g>
)
// # speed lines streaking behind a moving thing (ref5 walk at 8.5 s)
export const SpeedLines: React.FC<{ x: number; y: number; h: number; o: number; dir?: 1 | -1; f: number }> = ({ x, y, h, o, dir = 1, f }) => o <= 0 ? null : (
  <g opacity={o}>{Array.from({ length: 9 }, (_, i) => {
    const yy = y - h / 2 + (i / 8) * h, len = 160 + hash(i + Math.floor(f / 2)) * 260
    return <path key={i} d={`M${x} ${yy} h${-dir * len}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
  })}</g>
)
