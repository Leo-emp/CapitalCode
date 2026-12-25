// ============================================================
// LONG VIDEO — "How Apple Makes Billions" — drawing kit (ap- prefix)
// Art direction (r82/r83, drawn fresh): THE WALLED GARDEN. A sunlit orchard behind tall white-limestone walls
// with one arched gate: spring-green lawns, round fruit trees, terracotta-topped tollbooths at the gate, a
// marble fountain of gold coins in the middle (services: money that keeps coming). Outside the wall: a pale
// sky-blue world. A violet night version (moon, lamp glow) for "while you sleep" and shareholder beats.
// THE PHONE is a sleek modern phone drawn without any brand mark (no logos), screen glowing.
// Depth: far hills, the wall, near lawn; soft shadows, stone texture, leaf highlights, paper grain + vignette.
// One picture group at a time, no zooms (r56), labels stuck to their part, nothing behind headlines (r98).
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp, span } from '../kit'

export const A = {
  ink: '#22272E', inkSoft: '#5F6A75', sky: '#CFE9FA', skyD: '#9CCFEF', skyL: '#EEF8FF',
  grass: '#8FCB6E', grassD: '#5E9E47', grassL: '#C4E6A6', leaf: '#4E9A4A', leafD: '#2F6B30',
  stone: '#F1ECE2', stoneD: '#D6CDBE', stoneDD: '#B3A794', terra: '#D9774B', terraD: '#A9532E',
  gold: '#F4C24F', goldD: '#AE7F1C', goldL: '#FFE7A1', rose: '#F2A7B5', roseD: '#C96E80',
  violet: '#2B2550', violetL: '#4A4180', lamp: '#FFD98A', screen: '#1C2330', white: '#FFFFFF', red: '#D9413A', green: '#3E9B5A', blue: '#3D7BD9',
}
export const BIG = (size: number, ls = 1): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const FLOOR = 905
export const cues = <K extends Record<string, string>>(c: (k: string) => number, K: K) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof K]: number }
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
export const win = (f: number, a: number, b: number, d = 8) => clamp01((f - a) / d) * (1 - clamp01((f - (b - d)) / d))
export const pop = (f: number, a: number, d = 12) => { const x = clamp01((f - a) / d); return x <= 0 ? 0 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2) }

export const ADefs: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <>
    <rect width={1920} height={1080} fill={dark ? A.violet : A.skyL} />
    <defs>
      <linearGradient id="ap-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6F5FF" /><stop offset="1" stopColor={A.sky} /></linearGradient>
      <linearGradient id="ap-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#161333" /><stop offset="1" stopColor={A.violetL} /></linearGradient>
      <linearGradient id="ap-lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={A.grass} /><stop offset="1" stopColor={A.grassD} /></linearGradient>
      <linearGradient id="ap-lawnN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A5A50" /><stop offset="1" stopColor="#22383A" /></linearGradient>
      <linearGradient id="ap-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBF8F1" /><stop offset="1" stopColor={A.stoneD} /></linearGradient>
      <linearGradient id="ap-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#34405A" /><stop offset="1" stopColor={A.screen} /></linearGradient>
      <linearGradient id="ap-body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E7682" /><stop offset="0.5" stopColor="#C9CED6" /><stop offset="1" stopColor="#7A828E" /></linearGradient>
      <radialGradient id="ap-gold" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFF6CF" /><stop offset="0.4" stopColor={A.goldL} /><stop offset="0.8" stopColor={A.gold} /><stop offset="1" stopColor={A.goldD} /></radialGradient>
      <radialGradient id="ap-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF6D6" stopOpacity="0.95" /><stop offset="1" stopColor="#FFF6D6" stopOpacity="0" /></radialGradient>
      <radialGradient id="ap-sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF4C8" /><stop offset="1" stopColor="#FFF4C8" stopOpacity="0" /></radialGradient>
      <radialGradient id="ap-vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#1A2A20" stopOpacity="0.2" /></radialGradient>
      <pattern id="ap-blocks" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="none" /><path d="M0 30 H120 M60 0 V30 M0 30 V60 M120 30 V60" stroke={A.stoneDD} strokeWidth={2} opacity={0.35} /></pattern>
      <filter id="ap-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="13" /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.22  0 0 0 0 0.18  0 0 0 0.06 0" /></filter>
    </defs>
  </>
)
export const AGrain: React.FC = () => <><rect width={1920} height={1080} filter="url(#ap-grain)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#ap-vig)" pointerEvents="none" /></>

// ------------------------------------------------------------ worlds
// # the walled garden seen from the lawn: far hills, the white wall with its arched gate, round trees, the lawn
export const Garden: React.FC<{ f?: number; dark?: boolean; gate?: boolean }> = ({ f = 0, dark, gate = true }) => (
  <g>
    <rect width={1920} height={FLOOR} fill={dark ? 'url(#ap-night)' : 'url(#ap-sky)'} />
    {!dark && <><circle cx={1620} cy={250} r={200} fill="url(#ap-sun)" /><circle cx={1620} cy={250} r={64} fill="#FFF0B0" /></>}
    {dark && <><circle cx={1620} cy={230} r={60} fill="#FFF4D6" /><circle cx={1640} cy={215} r={56} fill="#2A2550" />{Array.from({ length: 24 }, (_, k) => <circle key={k} cx={(k * 197) % 1920} cy={40 + ((k * 83) % 300)} r={2.5} fill="#FFF3D6" opacity={0.5 + 0.3 * Math.sin(f / 15 + k)} />)}</>}
    <path d="M0 560 Q320 470 700 520 T1400 500 T1920 530 V905 H0 Z" fill={dark ? '#2E3E5A' : '#B5DCA0'} />
    {/* # the white limestone wall with a stone coping and an arched gate in the middle */}
    <rect x={0} y={540} width={1920} height={220} fill={dark ? '#5A5878' : 'url(#ap-stone)'} /><rect x={0} y={540} width={1920} height={220} fill="url(#ap-blocks)" />
    <rect x={0} y={526} width={1920} height={22} fill={dark ? '#6E6B8E' : '#FFFFFF'} />
    {gate && <g transform="translate(960 760)"><path d="M-110 0 V-150 A110 110 0 0 1 110 -150 V0 Z" fill={dark ? '#1E1B3A' : '#7A5A3A'} /><path d="M-110 0 V-150 A110 110 0 0 1 110 -150 V0" fill="none" stroke={dark ? '#8A86AE' : A.stoneDD} strokeWidth={14} />{[-60, 0, 60].map((x) => <rect key={x} x={x - 4} y={-220} width={8} height={220} fill={dark ? '#3A3660' : A.goldD} />)}</g>}
    {[[180, 520, 90], [420, 500, 110], [1500, 505, 105], [1760, 520, 90]].map(([x, y, r], k) => <g key={k}><rect x={x - 8} y={y} width={16} height={60} fill={A.leafD} /><circle cx={x + Math.sin(f / 50 + k) * 2} cy={y - r * 0.4} r={r} fill={dark ? '#26403A' : A.leaf} /><circle cx={x - r * 0.3} cy={y - r * 0.6} r={r * 0.4} fill="#FFFFFF" opacity={0.1} /></g>)}
    <rect y={760} width={1920} height={1080 - 760} fill={dark ? 'url(#ap-lawnN)' : 'url(#ap-lawn)'} />
    <path d="M760 1080 Q900 860 960 760 Q1020 860 1160 1080 Z" fill={dark ? '#4A4870' : '#E8DCC4'} opacity={0.9} />
  </g>
)
// # a bright modern room for close-ups: soft sky wall, a window strip, a light wood table
export const Room: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="#EAF3F8" />
    <rect x={1240} y={270} width={520} height={420} rx={16} fill="#FFFFFF" /><rect x={1258} y={288} width={484} height={384} rx={10} fill="url(#ap-sky)" />
    <svg x={1258} y={288} width={484} height={384} viewBox="660 420 1100 520" preserveAspectRatio="xMidYMax slice"><path d="M0 560 Q320 470 700 520 T1400 500 T1920 530 V905 H0 Z" fill="#B5DCA0" /><rect x={0} y={540} width={1920} height={220} fill="url(#ap-stone)" /></svg>
    <rect x={1490} y={288} width={20} height={384} fill="#FFFFFF" />
    <rect y={FLOOR - 30} width={1920} height={30} fill="#E7D4B6" /><rect y={FLOOR} width={1920} height={1080 - FLOOR} fill="#CDB08A" />
    <ellipse cx={1500} cy={FLOOR - 4} rx={280} ry={26} fill="#FFFFFF" opacity={0.2 + 0.05 * Math.sin(f / 30)} />
  </g>
)

// ------------------------------------------------------------ objects
export const Shade: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => <ellipse cx={x} cy={y} rx={w / 2} ry={w / 10} fill="#1C2A18" opacity={0.17 * o} />
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; color?: string; ink?: string; size?: number; dx?: number; dy?: number }> = ({ x, y, text, o = 1, color = A.white, ink = A.ink, size = 40, dx = 0, dy = -70 }) => {
  if (o <= 0.01) return null
  const w = text.length * size * 0.5 + 44
  return (
    <g opacity={o}>
      <path d={`M${x} ${y} L${x + dx} ${y + dy + size * 0.7}`} stroke={A.inkSoft} strokeWidth={3} /><circle cx={x} cy={y} r={6} fill={A.inkSoft} />
      <g transform={`translate(${x + dx} ${y + dy})`}><rect x={-w / 2 + 3} y={-size * 0.65 + 5} width={w} height={size * 1.35} rx={size * 0.3} fill="#000" opacity={0.14} /><rect x={-w / 2} y={-size * 0.65} width={w} height={size * 1.35} rx={size * 0.3} fill={color} /><text y={size * 0.33} textAnchor="middle" fill={ink} style={BIG(size, 1.5)}>{text}</text></g>
    </g>
  )
}
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 60, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y})`}><path d={`M${-r} ${-r} L${r} ${r}`} stroke={A.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2))} /><path d={`M${r} ${-r} L${-r} ${r}`} stroke={A.red} strokeWidth={r * 0.24} strokeLinecap="round" strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - clamp01(p * 2 - 1))} /></g>
)
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 50, p }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${easeOut(p)})`}><circle r={r} fill={A.green} /><path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} stroke="#fff" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
)
// # THE PHONE: a sleek modern phone, no brand mark. `apps` lights a 3×3 grid; children draw on the screen (0,0 = screen centre, 300×600)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, o = 1, glow = 0, children }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={420} fill="url(#ap-glow)" opacity={glow} />}
    <rect x={-170} y={-330} width={340} height={660} rx={58} fill="url(#ap-body)" />
    <rect x={-158} y={-318} width={316} height={636} rx={50} fill="#111418" />
    <svg x={-150} y={-300} width={300} height={600} viewBox="-150 -300 300 600"><rect x={-150} y={-300} width={300} height={600} rx={40} fill="url(#ap-screen)" />{children}</svg>
    <rect x={-46} y={-300} width={92} height={24} rx={12} fill="#05070A" />
    <path d="M-120 -260 L-60 -260 L-150 120 Z" fill="#FFFFFF" opacity={0.06} />
  </g>
)
// # one app tile on the phone screen: a rounded square in a colour with a simple white glyph
export type Glyph = 'cloud' | 'note' | 'grid' | 'pad' | 'store' | 'search'
export const AppTile: React.FC<{ x: number; y: number; s?: number; hue: string; glyph: Glyph; lit?: number }> = ({ x, y, s = 1, hue, glyph, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.12 * lit)})`}>
    {lit > 0 && <circle r={70} fill="url(#ap-glow)" opacity={lit} />}
    <rect x={-46} y={-46} width={92} height={92} rx={24} fill={hue} />
    <g stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {glyph === 'cloud' && <path d="M-24 12 h46 a14 14 0 0 0 0 -28 a20 20 0 0 0 -38 -4 a14 14 0 0 0 -8 32 Z" fill="#FFFFFF" stroke="none" />}
      {glyph === 'note' && <><path d="M-6 18 V-22 L22 -28 V10" /><circle cx={-14} cy={18} r={9} fill="#FFFFFF" /><circle cx={14} cy={10} r={9} fill="#FFFFFF" /></>}
      {glyph === 'grid' && [-14, 14].map((gx) => [-14, 14].map((gy) => <rect key={`${gx}${gy}`} x={gx - 9} y={gy - 9} width={18} height={18} rx={5} fill="#FFFFFF" stroke="none" />))}
      {glyph === 'pad' && <><rect x={-28} y={-14} width={56} height={30} rx={14} /><path d="M-14 -4 v12 M-20 2 h12" /><circle cx={14} cy={-2} r={3} fill="#FFFFFF" /><circle cx={20} cy={6} r={3} fill="#FFFFFF" /></>}
      {glyph === 'store' && <><path d="M-22 -10 h44 l-6 32 h-32 Z" /><path d="M-10 -10 q0 -18 10 -18 q10 0 10 18" /></>}
      {glyph === 'search' && <><circle cx={-4} cy={-4} r={16} /><path d="M8 8 L22 22" /></>}
    </g>
  </g>
)
// # a single gold coin (flying or resting)
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; label?: string }> = ({ x, y, r = 30, o = 1, label = '$' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r} fill={A.goldD} transform="translate(0 4)" /><circle r={r} fill="url(#ap-gold)" stroke={A.goldD} strokeWidth={3} /><text y={r * 0.36} textAnchor="middle" fill={A.goldD} style={BIG(r * (label.length > 2 ? 0.7 : 1.05))}>{label}</text></g>
)
export const FlyCoin: React.FC<{ a: [number, number]; b: [number, number]; t: number; lift?: number; r?: number; label?: string }> = ({ a, b, t, lift = 140, r = 28, label }) => {
  if (t <= 0 || t >= 1) return null
  const e = easeOut(t)
  return <Coin x={lerp(a[0], b[0], e)} y={lerp(a[1], b[1], e) - Math.sin(e * Math.PI) * lift} r={r} label={label} />
}
// # a heap of gold coins; k = 0..1 grows the heap; w = width
export const GoldHeap: React.FC<{ x: number; y: number; k: number; w?: number; o?: number }> = ({ x, y, k, w = 520, o = 1 }) => {
  if (o <= 0.01 || k <= 0) return null
  const h = w * 0.55 * easeOut(k)
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <Shade x={0} y={0} w={w * 1.2} />
      <path d={`M${-w / 2} 0 Q${-w * 0.3} ${-h * 0.8} 0 ${-h} Q${w * 0.3} ${-h * 0.8} ${w / 2} 0 Z`} fill="url(#ap-gold)" stroke={A.goldD} strokeWidth={4} />
      {Array.from({ length: Math.round(14 * k) }, (_, j) => { const cx = (((j * 137) % 100) / 100 - 0.5) * w * 0.8, cy = -((j * 71) % 100) / 100 * h * 0.85 * (1 - Math.abs(cx) / w)
        return <ellipse key={j} cx={cx} cy={cy - 6} rx={26} ry={9} fill={A.goldL} stroke={A.goldD} strokeWidth={2} /> })}
    </g>
  )
}
// # a tear-off day calendar page
export const DayPage: React.FC<{ x: number; y: number; s?: number; o?: number; tear?: number; label?: string }> = ({ x, y, s = 1, o = 1, tear = 0, label = '1 DAY' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-150} width={240} height={280} rx={16} fill="#000" opacity={0.12} transform="translate(6 8)" />
    <rect x={-120} y={-150} width={240} height={280} rx={16} fill="#FFFFFF" />
    <rect x={-120} y={-150} width={240} height={74} rx={16} fill={A.red} /><rect x={-120} y={-100} width={240} height={24} fill={A.red} />
    <text y={60} textAnchor="middle" fill={A.ink} style={BIG(96, 2)}>{label}</text>
    {tear > 0 && <g transform={`translate(${tear * 160} ${tear * 220}) rotate(${tear * 30})`} opacity={1 - tear}><rect x={-120} y={-76} width={240} height={206} fill="#F7F3EC" /></g>}
  </g>
)
// # a terracotta-roofed tollbooth with a striped barrier arm (up 0..1) and a coin slot glow
export const Tollbooth: React.FC<{ x: number; y: number; s?: number; up?: number; lit?: number; o?: number }> = ({ x, y, s = 1, up = 0, lit = 0, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={300} />
    <rect x={-90} y={-260} width={180} height={260} rx={10} fill={A.stone} stroke={A.stoneDD} strokeWidth={4} />
    <path d="M-120 -260 L0 -340 L120 -260 Z" fill={A.terra} /><path d="M-120 -260 L0 -340 L0 -320 L-96 -260 Z" fill="#FFFFFF" opacity={0.2} />
    <rect x={-60} y={-220} width={120} height={90} rx={8} fill={A.skyD} />
    <rect x={-20} y={-100} width={40} height={10} rx={5} fill={lit > 0 ? A.gold : A.stoneDD} />
    {lit > 0 && <circle cx={0} cy={-95} r={40} fill="url(#ap-glow)" opacity={lit} />}
    <g transform={`translate(90 -110) rotate(${-80 * easeOut(up)})`}><rect x={0} y={-10} width={300} height={20} rx={10} fill="#FFFFFF" stroke={A.red} strokeWidth={3} />{[0, 1, 2, 3].map((k) => <rect key={k} x={30 + k * 70} y={-10} width={30} height={20} fill={A.red} />)}</g>
    <rect x={84} y={-130} width={14} height={130} fill={A.stoneDD} />
  </g>
)
// # the coin fountain: a marble basin; gold coins arc out of a spout and fall back (rate 0..1)
export const Fountain: React.FC<{ x: number; y: number; s?: number; rate?: number; f: number; o?: number; dark?: boolean }> = ({ x, y, s = 1, rate = 1, f, o = 1, dark }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shade x={0} y={0} w={520} />
    <ellipse cx={0} cy={-60} rx={240} ry={50} fill={dark ? '#7A7598' : A.stone} stroke={A.stoneDD} strokeWidth={4} />
    <path d="M-240 -60 V-20 Q0 30 240 -20 V-60" fill={dark ? '#6A6588' : '#E6DFD2'} stroke={A.stoneDD} strokeWidth={4} />
    <ellipse cx={0} cy={-64} rx={210} ry={38} fill="url(#ap-gold)" opacity={0.9} />
    <rect x={-20} y={-230} width={40} height={170} rx={10} fill={dark ? '#8A86AE' : A.stone} stroke={A.stoneDD} strokeWidth={4} />
    <ellipse cx={0} cy={-232} rx={70} ry={18} fill={dark ? '#8A86AE' : A.stone} stroke={A.stoneDD} strokeWidth={4} />
    {rate > 0 && Array.from({ length: 8 }, (_, k) => { const p = ((f / 26) + k / 8) % 1, side = k % 2 ? 1 : -1
      return <g key={k} opacity={rate * (1 - Math.pow(p, 6))}><Coin x={side * lerp(0, 170, p)} y={-240 - Math.sin(p * Math.PI) * 120 + p * 170} r={16} /></g> })}
    {dark && <circle cx={0} cy={-140} r={260} fill={A.lamp} opacity={0.14} />}
  </g>
)
