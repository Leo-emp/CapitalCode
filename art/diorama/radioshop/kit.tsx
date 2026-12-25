// ============================================================
// LONG VIDEO — "AI: What It Is, How It Works and Where It's Heading" — drawing kit (rk- prefix)
// Art direction: "THE RADIO WORKSHOP". The video's big metaphor is the knobs on an old radio, so the
// world is a warm 1950s radio-repair workshop: striped cream wallpaper, a walnut workbench, brass
// knobs, teal enamel, glowing valves. The AI is a walnut radio cabinet covered in brass knobs with a
// dial meter on top. Words are wooden letterpress blocks. Grandma's tomato garden is the second
// world (sky, fence, soil beds), and a navy night workshop is used for cost and risk beats.
// Palette: wallpaper cream (main world, r57), walnut, brass, teal, tomato red, leaf green, mustard;
// plum only for made-up (hallucinated) words. Depth: soft floor shadows, two-tone faces, brass
// highlights, wood grain lines, paper grain + vignette. One picture group at a time (scenes dip),
// no zooms (r56), every label stuck to its part. Drawn fresh for this video (r82/r83); only engine
// helpers (timing, Person rig, Headline) are shared.
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'

export const R = {
  ink: '#2B2420', inkSoft: '#6B5D52', inkL: '#A39484',
  wall: '#F6EEDC', wallS: '#EFE3C8', wallD: '#E0D0B0', paper: '#FFFAF0', paperD: '#EDE2CC',
  wood: '#9A6644', woodL: '#B98258', woodD: '#5E3A24', woodDD: '#3F2717',
  brass: '#D9A441', brassL: '#F3D27A', brassD: '#A8771F',
  teal: '#2E8C86', tealL: '#9ED3CE', tealLL: '#D7EEEB', tealD: '#1D5F5B',
  tomato: '#E04B36', tomatoD: '#A82E1F', tomatoL: '#F38C77',
  leaf: '#4E9A4A', leafD: '#2F6B30', leafL: '#A8D59B',
  mustard: '#E8B83A', mustardD: '#B88A16',
  sky: '#BFE3EE', skyD: '#8CC6DA', soil: '#8A5A3B', soilD: '#6A412A',
  night: '#1B2440', nightL: '#2E3A5E', glow: '#FFB45C', glowL: '#FFE2B0',
  plum: '#7A4E8C', plumL: '#C9A6D8', steel: '#B8C0C8', steelD: '#7D8794', white: '#FFFFFF',
  red: '#D63A2F', green: '#3E9B5A', blue: '#3B6FB0', blueL: '#B9D2EE',
}
export const FONT = { big: '"Bebas Neue"', body: 'Inter', mono: '"JetBrains Mono"' }
export const FLOOR = 900

export const cues = <K extends Record<string, string>>(c: (k: string) => number, K: K) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof K]: number }
// # scenes dip (old gone by b, next starts at b) — never two pictures at once
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
// # visible from a until b (fades out over d before b)
export const win = (f: number, a: number, b: number, d = 8) => clamp01((f - a) / d) * (1 - clamp01((f - (b - d)) / d))
export const grow = (f: number, a: number, d = 14) => easeOut(span(f, a, a + d))
export const draw = (p: number, len = 2000) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - clamp01(p)) })

export const RDefs: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <>
    <rect width={1920} height={1080} fill={dark ? R.night : R.wall} />
    <defs>
      <linearGradient id="rk-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={R.woodL} /><stop offset="1" stopColor={R.woodD} /></linearGradient>
      <linearGradient id="rk-woodH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.woodD} /><stop offset="0.5" stopColor={R.woodL} /><stop offset="1" stopColor={R.woodD} /></linearGradient>
      <linearGradient id="rk-bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B07A52" /><stop offset="0.12" stopColor="#8E5E3E" /><stop offset="1" stopColor="#5E3A24" /></linearGradient>
      <radialGradient id="rk-brass" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFF1C2" /><stop offset="0.35" stopColor={R.brassL} /><stop offset="0.75" stopColor={R.brass} /><stop offset="1" stopColor={R.brassD} /></radialGradient>
      <radialGradient id="rk-tomato" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFB3A1" /><stop offset="0.3" stopColor={R.tomatoL} /><stop offset="0.7" stopColor={R.tomato} /><stop offset="1" stopColor={R.tomatoD} /></radialGradient>
      <radialGradient id="rk-yellow" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFF4BF" /><stop offset="0.5" stopColor="#F4CF48" /><stop offset="1" stopColor="#C2961B" /></radialGradient>
      <radialGradient id="rk-unripe" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#E3F5C4" /><stop offset="0.5" stopColor="#93C760" /><stop offset="1" stopColor="#4F8A2E" /></radialGradient>
      <radialGradient id="rk-shade" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#C77C63" /><stop offset="0.6" stopColor="#8E4A35" /><stop offset="1" stopColor="#5A2C1E" /></radialGradient>
      <radialGradient id="rk-plum" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#EBD8F3" /><stop offset="0.5" stopColor={R.plumL} /><stop offset="1" stopColor={R.plum} /></radialGradient>
      <linearGradient id="rk-teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FB0A9" /><stop offset="1" stopColor={R.tealD} /></linearGradient>
      <linearGradient id="rk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ED4E8" /><stop offset="1" stopColor="#E9F5F2" /></linearGradient>
      <linearGradient id="rk-soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={R.soil} /><stop offset="1" stopColor={R.soilD} /></linearGradient>
      <linearGradient id="rk-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A9D37E" /><stop offset="1" stopColor="#6FA54C" /></linearGradient>
      <linearGradient id="rk-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141B33" /><stop offset="1" stopColor={R.nightL} /></linearGradient>
      <linearGradient id="rk-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EAF2F1" /></linearGradient>
      <linearGradient id="rk-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.steelD} /><stop offset="0.45" stopColor="#E9EDF1" /><stop offset="1" stopColor={R.steel} /></linearGradient>
      <linearGradient id="rk-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FCE7A8" /><stop offset="1" stopColor={R.brassD} /></linearGradient>
      <linearGradient id="rk-chalk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E6B5A" /><stop offset="1" stopColor="#2B4F42" /></linearGradient>
      <radialGradient id="rk-valve" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stopColor="#FFF3D6" /><stop offset="0.4" stopColor={R.glow} stopOpacity="0.9" /><stop offset="1" stopColor={R.glow} stopOpacity="0" /></radialGradient>
      <radialGradient id="rk-lamp" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#FFF6DE" stopOpacity="0.75" /><stop offset="1" stopColor="#FFF6DE" stopOpacity="0" /></radialGradient>
      <radialGradient id="rk-vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#2A1A0E" stopOpacity="0.22" /></radialGradient>
      <pattern id="rk-stripes" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill={R.wall} /><rect width="26" height="64" fill={R.wallS} /></pattern>
      <filter id="rk-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.07 0" /></filter>
    </defs>
  </>
)
export const RGrain: React.FC = () => <><rect width={1920} height={1080} filter="url(#rk-grain)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#rk-vig)" pointerEvents="none" /></>

// ------------------------------------------------------------ backdrops
// # the workshop: striped cream wallpaper, a pegboard strip, a hanging lamp glow and a walnut bench top
export const Workshop: React.FC<{ lamp?: number }> = ({ lamp = 1 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#rk-stripes)" />
    <rect y={FLOOR - 250} width={1920} height={12} fill={R.wallD} />
    <ellipse cx={960} cy={180} rx={900} ry={560} fill="url(#rk-lamp)" opacity={0.6 * lamp} />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#rk-bench)" />
    <rect y={FLOOR} width={1920} height={10} fill="#C08A60" />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${FLOOR + 50 + k * 34} q480 ${k % 2 ? 10 : -10} 960 0 t960 0`} stroke={R.woodDD} strokeWidth={2} fill="none" opacity={0.25} />)}
  </g>
)
// # grandma's garden: sky, a far hedge, a white picket fence, two soil beds on grass
export const Garden: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#rk-sky)" />
    <circle cx={1660} cy={170} r={70} fill="#FFE9A8" /><circle cx={1660} cy={170} r={110} fill="#FFE9A8" opacity={0.25} />
    {[[260, 150, 1], [980, 110, 0.8]].map(([x, y, s], k) => <g key={k} transform={`translate(${x + Math.sin(f / 90 + k) * 12} ${y}) scale(${s})`} fill="#FFFFFF" opacity={0.9}><ellipse cx={0} cy={0} rx={110} ry={36} /><ellipse cx={-50} cy={-22} rx={60} ry={40} /><ellipse cx={40} cy={-30} rx={70} ry={46} /></g>)}
    <path d={`M0 ${FLOOR - 230} q240 -70 480 -20 t480 -10 t480 -20 t480 10 V${FLOOR} H0 Z`} fill="#7FB36A" />
    <g>{Array.from({ length: 25 }, (_, k) => <g key={k} transform={`translate(${k * 80 + 10} ${FLOOR - 170})`}><path d="M0 170 V20 L18 0 L36 20 V170 Z" fill="#FFFFFF" stroke="#D8D2C4" strokeWidth={2} /></g>)}
      <rect y={FLOOR - 120} width={1920} height={16} fill="#FFFFFF" /><rect y={FLOOR - 50} width={1920} height={16} fill="#FFFFFF" /></g>
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#rk-grass)" />
    <rect y={FLOOR} width={1920} height={8} fill="#5E9440" opacity={0.6} />
  </g>
)
// # the night workshop: navy wall, a shelf of glowing valves, the bench in shadow (costs and risks)
export const NightShop: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#rk-night)" />
    <rect y={66} width={1920} height={10} fill="#3A4670" />
    {Array.from({ length: 14 }, (_, k) => { const x = 70 + k * 136, fl = 0.75 + 0.25 * Math.sin(f / 9 + k * 1.7)
      return <g key={k}><ellipse cx={x} cy={40} rx={30} ry={38} fill="url(#rk-valve)" opacity={fl} /><rect x={x - 10} y={20} width={20} height={42} rx={10} fill="#F7E3C2" opacity={0.55} /><rect x={x - 14} y={58} width={28} height={10} rx={3} fill="#59627F" /></g> })}
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="#2A1B12" />
    <rect y={FLOOR} width={1920} height={10} fill="#4A3020" />
  </g>
)
// # a 1950s lecture room: chalkboard with a wood frame, a window, wood floor (Dartmouth, 1956)
export const Classroom: React.FC = () => (
  <g>
    <rect width={1920} height={FLOOR} fill="#EFE4CC" />
    <rect x={260} y={170} width={1400} height={560} rx={10} fill="url(#rk-wood)" />
    <rect x={284} y={194} width={1352} height={512} fill="url(#rk-chalk)" />
    <rect x={300} y={706} width={1320} height={22} rx={6} fill={R.woodD} />
    <rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="url(#rk-bench)" />
  </g>
)
// # a data-center hall: long rows of server racks with blinking lights receding to a vanishing point
export const Hall: React.FC<{ f: number; o?: number }> = ({ f, o = 1 }) => (
  <g opacity={o}>
    <rect width={1920} height={1080} fill="#D9E2E6" />
    <path d="M0 1080 L860 560 H1060 L1920 1080 Z" fill="#B7C3C9" />
    <path d="M0 0 L860 470 H1060 L1920 0 Z" fill="#EEF2F3" />
    {[0, 1, 2, 3, 4].map((k) => { const t = k / 5, x1 = lerp(0, 860, t), x2 = lerp(0, 860, t + 0.2), y1 = lerp(150, 470, t), y2 = lerp(1080, 560, t)
      return <g key={k}><path d={`M${x1} ${y1} L${x2} ${lerp(150, 470, t + 0.2)} L${x2} ${lerp(1080, 560, t + 0.2)} L${x1} ${y2} Z`} fill={k % 2 ? '#2F3A4A' : '#38465A'} />
        <path d={`M${1920 - x1} ${y1} L${1920 - x2} ${lerp(150, 470, t + 0.2)} L${1920 - x2} ${lerp(1080, 560, t + 0.2)} L${1920 - x1} ${y2} Z`} fill={k % 2 ? '#2F3A4A' : '#38465A'} />
        {Array.from({ length: 6 }, (_, j) => { const yy = lerp(y1, y2, 0.15 + j * 0.13), on1 = Math.sin(f / 5 + k * 3 + j * 2) > 0
          return <g key={j}><circle cx={x1 + 24 * (1 - t)} cy={yy} r={7 * (1 - t * 0.6)} fill={on1 ? '#5CE0A0' : '#2E6E58'} /><circle cx={1920 - x1 - 24 * (1 - t)} cy={yy} r={7 * (1 - t * 0.6)} fill={!on1 ? '#7FC6FF' : '#2E567A'} /></g> })}</g> })}
  </g>
)

// ------------------------------------------------------------ small parts
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; size?: number; bg?: string; ink?: string }> = ({ x, y, text, o = 1, size = 44, bg = R.ink, ink = '#fff' }) => {
  if (o <= 0.01) return null
  const w = text.length * size * 0.5 + size * 1.1
  return <g opacity={o}><rect x={x - w / 2 + 4} y={y - size * 0.82 + 6} width={w} height={size * 1.28} rx={10} fill="#000" opacity={0.12} /><rect x={x - w / 2} y={y - size * 0.82} width={w} height={size * 1.28} rx={10} fill={bg} /><text x={x} y={y + size * 0.22} textAnchor="middle" fill={ink} style={{ font: `400 ${size}px ${FONT.big}`, letterSpacing: 2 }}>{text}</text></g>
}
export const Big: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; o?: number; anchor?: 'middle' | 'start' | 'end' }> = ({ x, y, text, size = 90, color = R.ink, o = 1, anchor = 'middle' }) => o <= 0.01 ? null : (
  <text x={x} y={y} textAnchor={anchor} fill={color} opacity={o} style={{ font: `400 ${size}px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>
)
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 100, p }) => {
  if (p <= 0.01) return null
  const a = clamp01(p * 2), b = clamp01(p * 2 - 1)
  return <g strokeLinecap="round" stroke={R.red} strokeWidth={r * 0.2}><line x1={x - r} y1={y - r} x2={lerp(x - r, x + r, a)} y2={lerp(y - r, y + r, a)} />{b > 0 && <line x1={x + r} y1={y - r} x2={lerp(x + r, x - r, b)} y2={lerp(y - r, y + r, b)} />}</g>
}
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 50, p }) => p <= 0.01 ? null : (
  <g opacity={clamp01(p * 2)}><circle cx={x} cy={y} r={r} fill={R.green} /><path d={`M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.35} L${x + r * 0.5} ${y - r * 0.35}`} stroke="#fff" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - clamp01(p))} /></g>
)
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number }> = ({ x1, y1, x2, y2, p = 1, color = R.ink, w = 12 }) => {
  if (p <= 0.01) return null
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.4
  return <g><line x1={x1} y1={y1} x2={x - Math.cos(a) * h * 0.6} y2={y - Math.sin(a) * h * 0.6} stroke={color} strokeWidth={w} strokeLinecap="round" />
    <path d={`M${x} ${y} L${x - Math.cos(a - 0.5) * h} ${y - Math.sin(a - 0.5) * h} L${x - Math.cos(a + 0.5) * h} ${y - Math.sin(a + 0.5) * h} Z`} fill={color} /></g>
}
export const Shadow: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.18 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.12} fill="#000" opacity={o} />

// ------------------------------------------------------------ the AI: a walnut radio cabinet covered in brass knobs
// # one brass knob; `a` = pointer angle in degrees (0 = straight up)
export const Knob: React.FC<{ x: number; y: number; r?: number; a: number; o?: number; ring?: string }> = ({ x, y, r = 34, a, o = 1, ring }) => o <= 0.01 ? null : (
  <g opacity={o}>
    {ring && <circle cx={x} cy={y} r={r + 10} fill="none" stroke={ring} strokeWidth={7} />}
    <circle cx={x} cy={y + 5} r={r} fill={R.woodDD} opacity={0.5} />
    <circle cx={x} cy={y} r={r} fill="url(#rk-brass)" stroke={R.brassD} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, k) => { const t = (k / 12) * Math.PI * 2; return <line key={k} x1={x + Math.cos(t) * r * 0.82} y1={y + Math.sin(t) * r * 0.82} x2={x + Math.cos(t) * r} y2={y + Math.sin(t) * r} stroke={R.brassD} strokeWidth={2} /> })}
    <line x1={x} y1={y} x2={x + Math.sin((a * Math.PI) / 180) * r * 0.72} y2={y - Math.cos((a * Math.PI) / 180) * r * 0.72} stroke={R.ink} strokeWidth={r * 0.16} strokeLinecap="round" />
  </g>
)
// # a needle dial meter in a brass bezel; v 0..1 sweeps left to right; label under the arc
export const Meter: React.FC<{ x: number; y: number; r?: number; v: number; o?: number; label?: string; ticks?: string[] }> = ({ x, y, r = 120, v, o = 1, label, ticks = ['0', '50', '100'] }) => {
  if (o <= 0.01) return null
  const ang = lerp(-70, 70, clamp01(v)) * Math.PI / 180
  return <g opacity={o}>
    <path d={`M${x - r - 18} ${y} A${r + 18} ${r + 18} 0 0 1 ${x + r + 18} ${y} Z`} fill="url(#rk-brass)" />
    <path d={`M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y} Z`} fill="#FFF7E2" />
    <path d={`M${x - r * 0.86} ${y - r * 0.3} A${r * 0.9} ${r * 0.9} 0 0 1 ${x + r * 0.86} ${y - r * 0.3}`} fill="none" stroke={R.inkL} strokeWidth={3} />
    <path d={`M${x + r * 0.5} ${y - r * 0.72} A${r * 0.9} ${r * 0.9} 0 0 1 ${x + r * 0.86} ${y - r * 0.3}`} fill="none" stroke={R.green} strokeWidth={10} />
    {ticks.map((t, k) => { const q = lerp(-70, 70, k / (ticks.length - 1)) * Math.PI / 180; return <text key={k} x={x + Math.sin(q) * r * 0.66} y={y - Math.cos(q) * r * 0.66 + 10} textAnchor="middle" fill={R.inkSoft} style={{ font: `600 ${Math.round(r * 0.2)}px ${FONT.body}` }}>{t}</text> })}
    <line x1={x} y1={y - 6} x2={x + Math.sin(ang) * r * 0.92} y2={y - 6 - Math.cos(ang) * r * 0.92} stroke={R.tomatoD} strokeWidth={6} strokeLinecap="round" />
    <circle cx={x} cy={y - 6} r={12} fill={R.ink} />
    {label && <text x={x} y={y + 44} textAnchor="middle" fill={R.ink} style={{ font: `400 ${Math.round(r * 0.34)}px ${FONT.big}`, letterSpacing: 2 }}>{label}</text>}
  </g>
}
// # the radio cabinet: walnut body, speaker cloth, a dial window, a grid of knobs (angles given), optional photo slot glow
export const Cabinet: React.FC<{ x: number; y: number; s?: number; o?: number; knobs: number[]; cols?: number; meter?: number; meterLabel?: string; glow?: number; name?: string; rings?: (string | undefined)[] }> = ({ x, y, s = 1, o = 1, knobs, cols = 4, meter, meterLabel, glow = 0, name, rings = [] }) => {
  if (o <= 0.01) return null
  const rows = Math.ceil(knobs.length / cols), W = 560, H = 300 + rows * 96
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} rx={330} o={0.22} />
    <rect x={-W / 2 - 14} y={-H} width={W + 28} height={H} rx={40} fill={R.woodDD} />
    <rect x={-W / 2} y={-H + 10} width={W} height={H - 20} rx={34} fill="url(#rk-woodH)" />
    {[0.2, 0.45, 0.7].map((q, k) => <path key={k} d={`M${-W / 2 + 20} ${-H + H * q} q${W / 4} 14 ${W / 2} 0 t${W / 2 - 40} 0`} stroke={R.woodDD} strokeWidth={2} fill="none" opacity={0.25} />)}
    <rect x={-W / 2 + 40} y={-H + 40} width={W - 80} height={200} rx={20} fill={R.woodDD} />
    <rect x={-W / 2 + 50} y={-H + 50} width={W - 100} height={180} rx={16} fill="#F2E3BE" />
    {glow > 0 && <rect x={-W / 2 + 50} y={-H + 50} width={W - 100} height={180} rx={16} fill={R.glow} opacity={0.35 * glow} />}
    {meter !== undefined && <Meter x={0} y={-H + 210} r={130} v={meter} label={undefined} />}
    {meterLabel && <text x={0} y={-H + 120} textAnchor="middle" fill={R.ink} style={{ font: `400 34px ${FONT.big}`, letterSpacing: 2 }}>{meterLabel}</text>}
    {knobs.map((a, k) => { const col = k % cols, row = Math.floor(k / cols), kx = -W / 2 + 80 + col * ((W - 160) / Math.max(1, cols - 1)), ky = -H + 300 + row * 96
      return <Knob key={k} x={kx} y={ky} r={32} a={a} ring={rings[k]} /> })}
    {name && <g><rect x={-W / 2 + 140} y={-36} width={W - 280} height={40} rx={8} fill={R.brass} /><text x={0} y={-6} textAnchor="middle" fill={R.woodDD} style={{ font: `400 32px ${FONT.big}`, letterSpacing: 3 }}>{name}</text></g>}
    <rect x={-W / 2 + 30} y={-6} width={60} height={22} rx={6} fill={R.woodDD} /><rect x={W / 2 - 90} y={-6} width={60} height={22} rx={6} fill={R.woodDD} />
  </g>
}

// ------------------------------------------------------------ garden things
export type TomKind = 'red' | 'yellow' | 'striped' | 'shade' | 'green' | 'moon'
export const Tomato: React.FC<{ x: number; y: number; r?: number; kind?: TomKind; o?: number }> = ({ x, y, r = 60, kind = 'red', o = 1 }) => {
  if (o <= 0.01) return null
  const fill = { red: 'url(#rk-tomato)', yellow: 'url(#rk-yellow)', striped: 'url(#rk-tomato)', shade: 'url(#rk-shade)', green: 'url(#rk-unripe)', moon: 'url(#rk-plum)' }[kind]
  return <g opacity={o}>
    <ellipse cx={x} cy={y + r * 0.95} rx={r * 0.9} ry={r * 0.14} fill="#000" opacity={0.15} />
    <path d={`M${x} ${y - r * 0.78} C${x + r * 1.1} ${y - r * 0.95} ${x + r * 1.15} ${y + r * 0.95} ${x} ${y + r * 0.9} C${x - r * 1.15} ${y + r * 0.95} ${x - r * 1.1} ${y - r * 0.95} ${x} ${y - r * 0.78} Z`} fill={fill} />
    {kind === 'striped' && [-0.5, -0.15, 0.2, 0.55].map((q, k) => <path key={k} d={`M${x + q * r} ${y - r * 0.7} q${r * 0.18} ${r * 0.8} 0 ${r * 1.5}`} stroke="#F4CF48" strokeWidth={r * 0.1} fill="none" opacity={0.85} />)}
    {kind === 'moon' && [[-0.3, -0.1], [0.3, 0.25], [0, 0.45]].map(([a, b], k) => <circle key={k} cx={x + a * r} cy={y + b * r} r={r * 0.11} fill="#FFFFFF" opacity={0.55} />)}
    <ellipse cx={x - r * 0.38} cy={y - r * 0.3} rx={r * 0.18} ry={r * 0.11} fill="#FFFFFF" opacity={0.55} transform={`rotate(-30 ${x - r * 0.38} ${y - r * 0.3})`} />
    <path d={`M${x} ${y - r * 0.72} l${-r * 0.42} ${-r * 0.12} l${r * 0.28} ${-r * 0.08} l${-r * 0.1} ${-r * 0.26} l${r * 0.26} ${r * 0.18} l${r * 0.26} ${-r * 0.18} l${-r * 0.1} ${r * 0.26} l${r * 0.28} ${r * 0.08} Z`} fill={R.leaf} stroke={R.leafD} strokeWidth={2} />
    <rect x={x - r * 0.05} y={y - r * 1.02} width={r * 0.1} height={r * 0.26} rx={r * 0.04} fill={R.leafD} />
  </g>
}
// # a polaroid photo frame holding any drawing (children are drawn centred at 0,0, ~200x170)
export const Photo: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode; caption?: string }> = ({ x, y, s = 1, r = 0, o = 1, children, caption }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-124} y={-114} width={256} height={262} rx={6} fill="#000" opacity={0.15} />
    <rect x={-130} y={-120} width={260} height={262} rx={6} fill="#FFFFFF" stroke="#E2D9C6" strokeWidth={2} />
    <rect x={-112} y={-102} width={224} height={190} fill="#E7F1EA" />
    <g>{children}</g>
    {caption && <text x={0} y={128} textAnchor="middle" fill={R.ink} style={{ font: `400 30px ${FONT.big}`, letterSpacing: 2 }}>{caption}</text>}
  </g>
)
// # a wooden letterpress block with a word cut in it (the video's "token")
export const Block: React.FC<{ x: number; y: number; text: string; o?: number; size?: number; color?: string; ink?: string; lift?: number }> = ({ x, y, text, o = 1, size = 54, color = R.woodL, ink = R.woodDD, lift = 0 }) => {
  if (o <= 0.01) return null
  const w = Math.max(size * 1.3, text.length * size * 0.52 + size * 0.8), h = size * 1.5
  return <g opacity={o} transform={`translate(0 ${-lift})`}>
    <rect x={x - w / 2 + 6} y={y - h / 2 + 10} width={w} height={h} rx={10} fill="#000" opacity={0.18} />
    <rect x={x - w / 2} y={y - h / 2 + 8} width={w} height={h} rx={10} fill={R.woodD} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill={color} />
    <rect x={x - w / 2 + 6} y={y - h / 2 + 6} width={w - 12} height={8} rx={4} fill="#FFFFFF" opacity={0.25} />
    <text x={x} y={y + size * 0.36} textAnchor="middle" fill={ink} style={{ font: `400 ${size}px ${FONT.big}`, letterSpacing: 3 }}>{text}</text>
  </g>
}
export const blockW = (text: string, size = 54) => Math.max(size * 1.3, text.length * size * 0.52 + size * 0.8)
// # a phone; children are drawn in screen space (screen 0..360 x 0..680, origin at screen top-left)
export const Phone: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-380} width={400} height={760} rx={56} fill="#000" opacity={0.15} transform="translate(10 14)" />
    <rect x={-200} y={-380} width={400} height={760} rx={56} fill="#2B2F3A" />
    <rect x={-186} y={-366} width={372} height={732} rx={46} fill="url(#rk-screen)" />
    <rect x={-50} y={-352} width={100} height={22} rx={11} fill="#2B2F3A" />
    <g transform="translate(-180 -330)">{children}</g>
  </g>
)
// # a chat bubble in phone space; `n` = words shown (word-by-word reveal); wraps at `wrap` chars
export const Bubble: React.FC<{ x: number; y: number; text: string; n?: number; me?: boolean; o?: number; w?: number; size?: number }> = ({ x, y, text, n = 999, me, o = 1, w = 300, size = 26 }) => {
  if (o <= 0.01) return null
  const words = text.split(' ').slice(0, Math.max(0, n)), maxc = Math.floor(w / (size * 0.52)), lines: string[] = []
  let cur = ''; for (const wd of words) { if ((cur + ' ' + wd).trim().length > maxc) { lines.push(cur.trim()); cur = wd } else cur += ' ' + wd }
  if (cur.trim()) lines.push(cur.trim())
  const all = text.split(' '); let tl = 0, c2 = ''; for (const wd of all) { if ((c2 + ' ' + wd).trim().length > maxc) { tl++; c2 = wd } else c2 += ' ' + wd } tl++
  const h = tl * size * 1.35 + 30
  return <g opacity={o}>
    <rect x={x} y={y} width={w + 30} height={h} rx={22} fill={me ? R.teal : '#FFFFFF'} stroke={me ? 'none' : '#E3DBCB'} strokeWidth={2} />
    {lines.map((l, k) => <text key={k} x={x + 16} y={y + 18 + size + k * size * 1.35} fill={me ? '#FFFFFF' : R.ink} style={{ font: `500 ${size}px ${FONT.body}` }}>{l}</text>)}
  </g>
}
// # a graphics card: green-black board, two fans that spin, gold edge connector
export const Chip: React.FC<{ x: number; y: number; s?: number; o?: number; f?: number; spin?: number; label?: string }> = ({ x, y, s = 1, o = 1, f = 0, spin = 1, label }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={120} rx={250} />
    <rect x={-250} y={-100} width={500} height={200} rx={18} fill="#2E3440" />
    <rect x={-240} y={-90} width={480} height={180} rx={14} fill="#3C4454" />
    {[-120, 120].map((cx, k) => <g key={k}><circle cx={cx} cy={0} r={72} fill="#1F242D" />
      <g transform={`rotate(${(f * 14 * spin) % 360} ${cx} 0)`}>{Array.from({ length: 7 }, (_, j) => <path key={j} d={`M${cx} 0 q20 -30 0 -62 q-14 30 0 62`} fill="#8C97A8" transform={`rotate(${j * 51.4} ${cx} 0)`} />)}</g>
      <circle cx={cx} cy={0} r={16} fill={R.leaf} /></g>)}
    <rect x={-200} y={100} width={400} height={18} fill={R.brass} />
    {Array.from({ length: 20 }, (_, k) => <rect key={k} x={-196 + k * 20} y={100} width={8} height={18} fill={R.brassD} />)}
    {label && <text x={0} y={-60} textAnchor="middle" fill="#E8F0E6" style={{ font: `400 30px ${FONT.big}`, letterSpacing: 3 }}>{label}</text>}
  </g>
)
// # a stack of gold coins seen from the side; `n` coins, bottom at y
export const Coins: React.FC<{ x: number; y: number; n: number; rx?: number; o?: number }> = ({ x, y, n, rx = 80, o = 1 }) => o <= 0.01 || n <= 0 ? null : (
  <g opacity={o}><ellipse cx={x} cy={y + 8} rx={rx * 1.1} ry={rx * 0.22} fill="#000" opacity={0.15} />
    {Array.from({ length: Math.round(n) }, (_, k) => <g key={k}><rect x={x - rx} y={y - k * 24 - 20} width={rx * 2} height={20} fill={R.brassD} /><ellipse cx={x} cy={y - k * 24} rx={rx} ry={rx * 0.24} fill={R.brassD} /><ellipse cx={x} cy={y - k * 24 - 20} rx={rx} ry={rx * 0.24} fill={k % 2 ? R.brass : '#EDBE55'} /></g>)}
  </g>
)
// # a tear-off calendar page
export const CalPage: React.FC<{ x: number; y: number; top: string; big: string; o?: number; s?: number; color?: string }> = ({ x, y, top, big, o = 1, s = 1, color = R.tomato }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#000" opacity={0.14} transform="translate(8 10)" />
    <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#FFFFFF" />
    <rect x={-130} y={-150} width={260} height={80} rx={14} fill={color} /><rect x={-130} y={-90} width={260} height={20} fill={color} />
    <text x={0} y={-96} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 46px ${FONT.big}`, letterSpacing: 3 }}>{top}</text>
    <text x={0} y={92} textAnchor="middle" fill={R.ink} style={{ font: `400 ${big.length > 3 ? 110 : 150}px ${FONT.big}` }}>{big}</text>
  </g>
)
// # a gold prize medal on a ribbon
export const Medal: React.FC<{ x: number; y: number; s?: number; o?: number; text?: string; sub?: string }> = ({ x, y, s = 1, o = 1, text = '2024', sub }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 -260 L-20 -80 L20 -80 L70 -260 L30 -260 L0 -150 L-30 -260 Z" fill={R.teal} />
    <circle cx={6} cy={10} r={110} fill="#000" opacity={0.15} />
    <circle cx={0} cy={0} r={110} fill="url(#rk-gold)" stroke={R.brassD} strokeWidth={6} />
    <circle cx={0} cy={0} r={84} fill="none" stroke="#FFF1C2" strokeWidth={4} opacity={0.7} />
    <text x={0} y={14} textAnchor="middle" fill={R.woodDD} style={{ font: `400 64px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>
    {sub && <text x={0} y={60} textAnchor="middle" fill={R.woodDD} style={{ font: `400 30px ${FONT.big}`, letterSpacing: 3 }}>{sub}</text>}
  </g>
)
// # a small person-dot for crowds (head + body), coloured
export const Dot: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = R.teal }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-16 0 q0 -34 16 -34 q16 0 16 34 Z" fill={color} /><circle cx={0} cy={-46} r={11} fill="#F1C7A3" /></g>
)
// # a little helper robot (the agent): a radio-cabinet body on wheels, one antenna, a screen face
export const Bot: React.FC<{ x: number; y: number; s?: number; o?: number; f?: number; arm?: number }> = ({ x, y, s = 1, o = 1, f = 0, arm = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y + Math.sin(f / 8) * 4}) scale(${s})`}>
    <Shadow x={0} y={4} rx={110} />
    <circle cx={-60} cy={-20} r={22} fill={R.ink} /><circle cx={60} cy={-20} r={22} fill={R.ink} />
    <rect x={-100} y={-200} width={200} height={170} rx={30} fill="url(#rk-woodH)" stroke={R.woodDD} strokeWidth={5} />
    <Knob x={-50} y={-70} r={18} a={-30} /><Knob x={50} y={-70} r={18} a={40} />
    <rect x={-80} y={-330} width={160} height={120} rx={26} fill={R.teal} stroke={R.tealD} strokeWidth={5} />
    <rect x={-62} y={-312} width={124} height={84} rx={16} fill="#E9F7F5" />
    <circle cx={-24} cy={-272} r={10} fill={R.ink} /><circle cx={24} cy={-272} r={10} fill={R.ink} />
    <path d="M-20 -248 q20 14 40 0" stroke={R.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    <line x1={0} y1={-330} x2={0} y2={-380} stroke={R.ink} strokeWidth={5} /><circle cx={0} cy={-386} r={11} fill={R.tomato} />
    <g transform={`rotate(${lerp(20, -70, arm)} 100 -160)`}><rect x={96} y={-170} width={110} height={22} rx={11} fill={R.brassD} /><circle cx={210} cy={-159} r={16} fill={R.brass} /></g>
  </g>
)
// # a short pencil flourish under the headline on a spoken key word (gap filler; fades after ~1 s)
export const Mark: React.FC<{ f: number; at: number[]; y?: number; w?: number }> = ({ f, at, y = 214, w = 420 }) => {
  const a = at.filter((t) => f >= t && f < t + 26).pop()
  if (a === undefined) return null
  const p = clamp01((f - a) / 10), o = 1 - clamp01((f - a - 14) / 12), x0 = 960 - w / 2
  return <g opacity={o}><path d={`M${x0} ${y} q${w * 0.25} -8 ${w * 0.5} 0 t${w * 0.5} 0`} stroke={R.tomato} strokeWidth={8} fill="none" strokeLinecap="round" style={draw(p, w * 1.1)} /></g>
}
