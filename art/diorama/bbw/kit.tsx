// ============================================================
// BBW KIT — the 16:9 "alive" redraw of the long "How to Build a Billion-Dollar Business" (owner 2026-12-11:
// "redraw long videos with our fully detailed dense, rich, beautiful and polished scenes with much more active style").
// Same house style as the alive story Shorts (flat fills, ink outlines, our HD cast via Cast/act), on the WIDE canvas:
//   WShot   a 1920×1080 camera window into a bigger set (eased moves, edges never show)
//   WGrade  colour grade + vignette for the wide frame
//   P / pop / win   placement + timing helpers
//   shared props: Coin, CoinStack, Bill, Calendar, Laptop, Phone, Mailer, PriceTag, Sparkle, Confetti, Plant, Lamp, Window
// House rules: dense far/mid/near layers in every set; something new moves on nearly every phrase; facts live on
// in-world screens/signs (no floating headlines); our cast acts every key beat.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp, span } from '../kit'
import { type At } from '../story/kit'
export { act, Cast, handOf, walking, faceOf, headTopOf, cut, type At } from '../story/kit'
export { clamp01, easeInOut, easeOut, lerp, span }

export const W = 1920, H = 1080
export const INK = '#22202E'
export const C = {
  sky: '#8ED2FF', sky2: '#CDEBFF', sun: '#FFD25A', coral: '#FF7A5C', mint: '#7FE0C4', teal: '#2EB4A6', blue: '#2E7BF0', blue2: '#1E5CC8',
  gold: '#F2C94A', gold2: '#C8961E', red: '#E8443A', green: '#3EB86A', green2: '#2A8A4A', pink: '#FF9AB8', lilac: '#B8A0E8',
  wood: '#C88A4A', wood2: '#A06A34', cream: '#FFF2DC', paper: '#FFFDF6', navy: '#2A3656', grey: '#8A92A6', white: '#FFFFFF',
}
export const BB = (size: number, ls = 1): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700): React.CSSProperties => ({ font: `${w} ${size}px "Inter"` })

export const P = (x: number, y: number, s = 0.8): At => ({ x, y, scale: s })
// # 0→1 pop-in with a small overshoot (props landing)
export const pop = (f: number, at: number, d = 10) => {
  const t = clamp01((f - at) / d)
  return t >= 1 ? 1 : easeOut(t) * (1 + 0.12 * Math.sin(t * Math.PI))
}
export const on = (f: number, at: number, d = 12) => easeOut(clamp01((f - at) / d))
// # visible window a..b with fades (for whole sets inside a piece)
export const win = (f: number, a: number, b: number, d = 8) => Math.min(clamp01((f - a) / d), 1 - clamp01((f - b) / d))
// # deterministic pseudo-random 0..1
export const rr = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
// # a gentle idle sway that only starts at a cue (never a free-running background loop)
export const sway = (f: number, at: number, amp = 1, period = 40) => (f < at ? 0 : Math.sin(((f - at) / period) * Math.PI * 2) * amp * on(f, at, 20))

// ------------------------------------------------------------ camera
export type CamKey = [at: number, x: number, y: number, zoom: number]
export const camAt = (f: number, keys: CamKey[], move = 26) => {
  let [, x, y, z] = keys[0]
  for (const [at, kx, ky, kz] of keys.slice(1)) {
    if (f < at) break
    const t = easeInOut(span(f, at, at + move))
    x = lerp(x, kx, t); y = lerp(y, ky, t); z = lerp(z, kz, t)
  }
  return { x, y, z }
}
// # the set lives in its own world (ww × wh); the camera shows a 1920×1080 window of it
export const WShot: React.FC<{ cam: { x: number; y: number; z: number }; ww?: number; wh?: number; children: React.ReactNode }> = ({ cam, ww = W, wh = H, children }) => {
  const vw = W / cam.z, vh = H / cam.z
  const x = Math.max(vw / 2, Math.min(ww - vw / 2, cam.x)), y = Math.max(vh / 2, Math.min(wh - vh / 2, cam.y))
  return <g transform={`translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-x} ${-y})`}>{children}</g>
}
export const WGrade: React.FC<{ id: string; tint?: string; tintO?: number; vig?: number }> = ({ id, tint = '#FFB86B', tintO = 0.08, vig = 0.45 }) => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id={`${id}-vg`} cx="0.5" cy="0.5" r="0.75"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={vig} /></radialGradient>
      <linearGradient id={`${id}-tn`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={tint} stopOpacity={tintO} /><stop offset="70%" stopColor={tint} stopOpacity={0} /></linearGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}-tn)`} />
    <rect width={W} height={H} fill={`url(#${id}-vg)`} />
  </g>
)
// # a vertical gradient fill rect
export const Grad: React.FC<{ id: string; top: string; bottom: string; x?: number; y?: number; w?: number; h?: number }> = ({ id, top, bottom, x = 0, y = 0, w = W, h = H }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-g)`} /></g>
)
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; color?: string; o?: number }> = ({ id, x, y, r, color = '#FFE8A0', o = 0.6 }) => (
  <g pointerEvents="none"><defs><radialGradient id={`${id}-gl`}><stop offset="0%" stopColor={color} stopOpacity={o} /><stop offset="100%" stopColor={color} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-gl)`} /></g>
)
// # a cut between two sets (a quick white flash, so cuts feel like edits not glitches)
export const Flash: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const o = f >= at && f < at + 6 ? 0.35 * (1 - (f - at) / 6) : 0
  return o > 0 ? <rect width={W} height={H} fill="#FFFFFF" opacity={o} /> : null
}

// ------------------------------------------------------------ shared props
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = C.gold }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={26} ry={10} fill={C.gold2} stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={26} ry={10} fill={c} stroke={INK} strokeWidth={4} />
    <path d="M-10 -1 h20" stroke={C.gold2} strokeWidth={3} strokeLinecap="round" />
  </g>
)
export const CoinStack: React.FC<{ x: number; y: number; n: number; s?: number; c?: string }> = ({ x, y, n, s = 1, c }) => (
  <g>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, k) => <Coin key={k} x={x + (rr(k) - 0.5) * 3 * s} y={y - k * 9 * s} s={s} c={c} />)}</g>
)
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; red?: boolean }> = ({ x, y, s = 1, r = 0, o = 1, red }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-26} width={100} height={52} rx={6} fill={red ? '#F28A80' : '#8ED89A'} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={0} r={13} fill={red ? '#E8443A' : '#3EB86A'} stroke={INK} strokeWidth={3} />
    <text x={0} y={7} textAnchor="middle" style={BB(20)} fill="#FFFFFF">$</text>
  </g>
)
export const Sparkle: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = '#FFFFFF' }) => o <= 0.01 ? null : (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill={c} stroke={INK} strokeWidth={3} />
)
// # a burst of sparkles around a point, from a cue (fades out)
export const Burst: React.FC<{ f: number; at: number; x: number; y: number; r?: number; n?: number; c?: string }> = ({ f, at, x, y, r = 90, n = 6, c = C.sun }) => {
  const t = span(f, at, at + 22)
  if (t <= 0 || t >= 1) return null
  return <g>{Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2 + 0.3; return <Sparkle key={k} x={x + Math.cos(a) * r * easeOut(t)} y={y + Math.sin(a) * r * easeOut(t)} s={0.7 * (1 - t) + 0.3} o={1 - t} c={c} /> })}</g>
}
export const Confetti: React.FC<{ f: number; at: number; x0?: number; x1?: number; n?: number }> = ({ f, at, x0 = 200, x1 = 1720, n = 40 }) => {
  const t = f - at
  if (t < 0 || t > 120) return null
  const cols = [C.coral, C.sun, C.mint, C.blue, C.pink, C.lilac]
  return <g>{Array.from({ length: n }, (_, k) => {
    const x = lerp(x0, x1, rr(k)) + Math.sin(t / 9 + k) * 20, y = -40 + t * (6 + rr(k + 9) * 5)
    return <rect key={k} x={x} y={y} width={14} height={8} rx={2} fill={cols[k % cols.length]} transform={`rotate(${t * 6 + k * 40} ${x} ${y})`} opacity={1 - clamp01((t - 90) / 30)} />
  })}</g>
}
// # wall calendar: big month/year card
export const Calendar: React.FC<{ x: number; y: number; s?: number; top: string; big: string; c?: string }> = ({ x, y, s = 1, top, big, c = C.red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-80} width={140} height={160} rx={10} fill={C.paper} stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-80} width={140} height={44} rx={10} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={-36} cy={-84} r={6} fill={INK} /><circle cx={36} cy={-84} r={6} fill={INK} />
    <text x={0} y={-48} textAnchor="middle" style={BB(30)} fill="#FFFFFF">{top}</text>
    <text x={0} y={52} textAnchor="middle" style={BB(top.length > 6 ? 64 : 80)} fill={INK}>{big}</text>
  </g>
)
export const Laptop: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; screen?: string }> = ({ x, y, s = 1, children, screen = '#EAF4FF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={150} rx={10} fill="#3A3E4C" stroke={INK} strokeWidth={5} />
    <rect x={-108} y={-138} width={216} height={126} rx={4} fill={screen} />
    <g transform="translate(0 -75)">{children}</g>
    <path d="M-150 0 H150 L136 16 H-136 Z" fill="#C8CCD8" stroke={INK} strokeWidth={5} />
  </g>
)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; screen?: string }> = ({ x, y, s = 1, r = 0, children, screen = '#EAF4FF' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-40} y={-76} width={80} height={152} rx={14} fill="#2A2E3A" stroke={INK} strokeWidth={5} />
    <rect x={-32} y={-62} width={64} height={124} rx={6} fill={screen} />
    <g>{children}</g>
  </g>
)
// # a shipping mailer box (with a coloured stripe and a label)
export const Mailer: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; c?: string; label?: string }> = ({ x, y, s = 1, r = 0, o = 1, c = '#3A6EC8', label }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-60 -20 L-40 -44 H60 L40 -20 Z" fill="#E8C898" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-20} width={100} height={60} fill="#D9B07A" stroke={INK} strokeWidth={4} />
    <path d="M40 -20 L60 -44 V16 L40 40 Z" fill="#C49A62" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-4} width={100} height={12} fill={c} />
    {label && <text x={-10} y={32} textAnchor="middle" style={BB(16)} fill={INK}>{label}</text>}
  </g>
)
export const PriceTag: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; text: string; c?: string; ink?: string }> = ({ x, y, s = 1, r = -6, o = 1, text, c = C.sun, ink = INK }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={`M-${30 + text.length * 13} -32 H${30 + text.length * 13} V32 H-${30 + text.length * 13} L-${52 + text.length * 13} 0 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={-(40 + text.length * 13)} cy={0} r={7} fill={C.paper} stroke={INK} strokeWidth={3} />
    <text x={8} y={16} textAnchor="middle" style={BB(46)} fill={ink}>{text}</text>
  </g>
)
// # a sign board on a wall or post (in-world text for facts)
export const Board: React.FC<{ x: number; y: number; w: number; h: number; o?: number; c?: string; children?: React.ReactNode; s?: number }> = ({ x, y, w, h, o = 1, c = '#2A3240', children, s = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={14} fill={C.wood2} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={c} stroke={INK} strokeWidth={4} />
    {children}
  </g>
)
export const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string; f?: number; at?: number }> = ({ x, y, s = 1, pot = C.coral, f = 0, at = 0 }) => {
  const sw = sway(f, at, 3, 70)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${sw} 0 -60)`}>
        {[[-34, -130, -30], [0, -150, 0], [34, -126, 30], [-18, -100, -50], [20, -96, 50]].map(([lx, ly, r], k) => (
          <ellipse key={k} cx={lx} cy={ly} rx={22} ry={46} transform={`rotate(${r} ${lx} ${ly})`} fill={k % 2 ? '#3E9A5A' : '#56B870'} stroke={INK} strokeWidth={4} />))}
      </g>
      <path d="M-40 -60 H40 L30 0 H-30 Z" fill={pot} stroke={INK} strokeWidth={5} />
    </g>
  )
}
export const Lamp: React.FC<{ x: number; y: number; s?: number; on?: number; c?: string; len?: number }> = ({ x, y, s = 1, on: lit = 1, c = C.sun, len = 120 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 ${-len} V-30`} stroke={INK} strokeWidth={4} />
    <path d="M-44 0 Q-40 -36 0 -36 Q40 -36 44 0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={2} rx={20} ry={8} fill="#FFF6C8" opacity={0.4 + 0.6 * lit} />
  </g>
)
// # a pool of warm light under a lamp
export const Pool: React.FC<{ id: string; x: number; y: number; rx: number; ry: number; o?: number; c?: string }> = ({ id, x, y, rx, ry, o = 0.35, c = '#FFE2A8' }) => (
  <g pointerEvents="none"><defs><radialGradient id={`${id}-pl`}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id}-pl)`} /></g>
)
// # floor of planks across the frame
export const Planks: React.FC<{ y: number; w?: number; h?: number; a?: string; b?: string; x?: number }> = ({ y, w = W, h = 400, a = '#C88A4A', b = '#B07838', x = 0 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={a} />
    {Array.from({ length: Math.ceil(h / 46) }, (_, k) => <g key={k}>
      <rect x={x} y={y + k * 46} width={w} height={46} fill={k % 2 ? a : b} />
      <path d={`M${x} ${y + k * 46} H${x + w}`} stroke={INK} strokeOpacity={0.25} strokeWidth={3} />
      {Array.from({ length: Math.ceil(w / 260) }, (_, j) => <path key={j} d={`M${x + j * 260 + (k % 2) * 130} ${y + k * 46} v46`} stroke={INK} strokeOpacity={0.18} strokeWidth={3} />)}
    </g>)}
  </g>
)
// # a window onto a sunny street (sky, buildings, a tree)
export const Window: React.FC<{ id: string; x: number; y: number; w: number; h: number; night?: number; children?: React.ReactNode }> = ({ id, x, y, w, h, night = 0, children }) => (
  <g>
    <defs><clipPath id={`${id}-wc`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id}-wc)`}>
      <Grad id={`${id}-ws`} top={night > 0.5 ? '#1E2A50' : '#7CC8FF'} bottom={night > 0.5 ? '#4A3A6A' : '#D8F0FF'} x={x} y={y} w={w} h={h} />
      {Array.from({ length: 6 }, (_, k) => {
        const bx = x + (k / 6) * w + 6, bh = h * (0.35 + rr(k + 3) * 0.4)
        return <g key={k}><rect x={bx} y={y + h - bh} width={w / 6 - 10} height={bh} fill={['#B8C8E8', '#C8D4F0', '#A8B8DC'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={2} />
          {Array.from({ length: Math.floor(bh / 40) }, (_, j) => <rect key={j} x={bx + 10} y={y + h - bh + 12 + j * 40} width={w / 6 - 30} height={14} fill={night > 0.5 ? '#FFE08A' : '#E8F2FF'} opacity={0.8} />)}
        </g>
      })}
      {children}
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={C.paper} strokeWidth={14} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={C.paper} strokeWidth={10} />
    <rect x={x - 16} y={y + h} width={w + 32} height={18} rx={4} fill={C.paper} stroke={INK} strokeWidth={4} />
  </g>
)
// # a simple drawn person seen from far (crowds, queues, windows)
export const Mini: React.FC<{ x: number; y: number; s?: number; c?: string; skin?: string; hair?: string; o?: number; bob?: number }> = ({ x, y, s = 1, c = C.blue, skin = '#E8B48E', hair = '#3A2418', o = 1, bob = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y + bob}) scale(${s})`} opacity={o}>
    <rect x={-16} y={-40} width={32} height={46} rx={12} fill={c} stroke={INK} strokeWidth={3} />
    <rect x={-12} y={4} width={10} height={30} fill="#2E3A54" stroke={INK} strokeWidth={2.5} /><rect x={2} y={4} width={10} height={30} fill="#2E3A54" stroke={INK} strokeWidth={2.5} />
    <circle cx={0} cy={-56} r={17} fill={skin} stroke={INK} strokeWidth={3} />
    <path d="M-17 -60 Q-14 -78 0 -76 Q16 -78 17 -58 Q8 -68 -4 -66 Q-12 -66 -17 -60 Z" fill={hair} stroke={INK} strokeWidth={2.5} />
  </g>
)
export const MINI_C = ['#FF7A5C', '#2E7BF0', '#3EB86A', '#F2C94A', '#B8A0E8', '#FF9AB8', '#2EB4A6', '#E8443A']
export const MINI_SKIN = ['#F2CDB0', '#C8906A', '#8A5A3A', '#E8BC98', '#A06A44']
export const MINI_HAIR = ['#3A2418', '#14100C', '#B07A3A', '#E8C070', '#6A3A1E']
