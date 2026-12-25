// ============================================================
// "How to Make a Financial Plan in 7 Steps" (Hero Explains, 2026-12-21, job 20261221-2056_how-to-make-a-financial-plan-in-7-steps)
// The video's OWN kit, drawn fresh (rule r83): nothing imported from other videos' folders, only the shared engine
// (kit easing + story/kit Shot/Cast/Grade/Rays/Wallpaper/Planks).
// Look for this video: SUNNY PAPER-CRAFT — sky blue, sunflower yellow, tomato red, leaf green on warm sand; chunky
// rounded shapes with a darker "card-edge" under every prop (like layered paper), thick indigo ink lines.
// Motion rule (scene gate): nothing loops on the raw frame counter; every move starts on a cue (f - at).
// NO PILE-UPS: money is one note, one card, one stack or one meter that fills — never heaps.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp } from '../kit'

// ------------------------------------------------------------ palette
export const INK = '#22223B'
export const SKY = '#4D8DE8', SKY_D = '#2F64B8', SKY_L = '#BFD9FF'
export const SUN = '#FFC93C', SUN_D = '#E09A14', SUN_L = '#FFE9A6'
export const TOM = '#F25F4C', TOM_D = '#C23E30', TOM_L = '#FFB3A8'
export const LEAF = '#43AA6B', LEAF_D = '#2B7A4B', LEAF_L = '#B8E8C8'
export const SAND = '#F7E6C4', SAND_D = '#E2C894', PAPER = '#FFFBF2', LILAC = '#B79CED', LILAC_D = '#7E62C2'
export const NIGHT = '#232A55', WOODF = '#C98B55', WOODF_D = '#93603A', GREY = '#9AA3B5'
export const BB = (size: number): React.CSSProperties => ({ fontFamily: 'Bebas Neue', fontSize: size })

// ------------------------------------------------------------ timing helpers (all cue-relative)
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }
export const fin = (f: number, a: number, nextCut: number) => easeInOut(clamp01((f - a) / Math.max(4, nextCut - 10 - a)))
export const push = (f: number, a: number, b: number, x = 540, y = 960, z0 = 1, z1 = 1.05) => ({ x, y, z: lerp(z0, z1, easeInOut(clamp01((f - a) / Math.max(1, b - a)))) })
export const wob = (f: number, at: number, amp = 6, d = 24) => { const t = clamp01((f - at) / d); return t <= 0 || t >= 1 ? 0 : Math.sin((f - at) * 0.9) * amp * (1 - t) }
export const arc = (a: { x: number; y: number }, b: { x: number; y: number }, t: number, lift = 140) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * lift })

// ------------------------------------------------------------ paper-craft basics
// # every prop sits on a darker "paper edge" offset below it
export const Edge: React.FC<{ d: string; c: string; e?: string; sw?: number }> = ({ d, c, e = '#00000033', sw = 6 }) => (
  <g><path d={d} fill={e} transform="translate(0 10)" /><path d={d} fill={c} stroke={INK} strokeWidth={sw} strokeLinejoin="round" /></g>
)
export const Ground: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.22 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.16} fill="#2A1A40" opacity={o} />

// # a rounded tag with 1–3 words
export const Tag: React.FC<{ x: number; y: number; text: string; bg?: string; ink?: string; o?: number; s?: number; rot?: number }> = ({ x, y, text, bg = SUN, ink = INK, o = 1, s = 1, rot = 0 }) => {
  const w = text.length * 27 + 56
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-30} width={w} height={74} rx={37} fill="#00000033" />
    <rect x={-w / 2} y={-40} width={w} height={74} rx={37} fill={bg} stroke={INK} strokeWidth={6} />
    <text y={14} textAnchor="middle" fill={ink} style={BB(54)}>{text}</text>
  </g>
}

// # a single banknote (or n squared up) — sky-blue paper money with a sun seal
export const Note: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; n?: number; val?: string }> = ({ x, y, s = 1, rot = 0, o = 1, n = 1, val }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 7})`}>
      <rect x={-80} y={-40} width={160} height={80} rx={10} fill={i === n - 1 ? LEAF_L : LEAF} stroke={INK} strokeWidth={5} />
      {i === n - 1 && <><rect x={-66} y={-28} width={132} height={56} rx={6} fill="none" stroke={LEAF} strokeWidth={4} /><circle r={20} fill={SUN} stroke={INK} strokeWidth={4} /><text y={9} textAnchor="middle" fill={INK} style={BB(26)}>$</text>
        {val && <text x={-56} y={-8} fill={LEAF_D} style={BB(24)}>{val}</text>}</>}
    </g>)}
  </g>
)

// # a coin
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.15, Math.abs(Math.cos(spin)))} ${s})`} opacity={o}>
    <circle r={26} fill={SUN_D} stroke={INK} strokeWidth={4} /><circle r={19} fill={SUN} /><text y={9} textAnchor="middle" fill={SUN_D} style={BB(28)}>$</text>
  </g>
)

// # a paper envelope labelled with one word; `open` lifts the flap
export const Env: React.FC<{ x: number; y: number; s?: number; rot?: number; label?: string; c?: string; o?: number; open?: number }> = ({ x, y, s = 1, rot = 0, label, c = PAPER, o = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-50} width={180} height={110} rx={10} fill="#00000033" transform="translate(0 8)" />
    <rect x={-90} y={-50} width={180} height={110} rx={10} fill={c} stroke={INK} strokeWidth={5} />
    <path d={`M-90 -50 L0 ${open > 0.5 ? -110 : 14} L90 -50`} fill={open > 0.5 ? SAND : 'none'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {label && <text y={46} textAnchor="middle" fill={INK} style={BB(34)}>{label}</text>}
  </g>
)

// # phone; children draw on the 124×232 screen centred at 0,0
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, glow = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <circle r={190} fill={SKY_L} opacity={0.3 * glow} />}
    <rect x={-74} y={-128} width={148} height={264} rx={26} fill="#00000033" />
    <rect x={-74} y={-136} width={148} height={264} rx={26} fill={NIGHT} stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-120} width={124} height={232} rx={14} fill={PAPER} />
    <g transform="translate(0 -4)">{children}</g>
  </g>
)

// # wall calendar page; `flip` animates the old page tearing up and away
export const Cal: React.FC<{ x: number; y: number; s?: number; top: string; big: string; prev?: string; flip?: number; c?: string }> = ({ x, y, s = 1, top, big, prev, flip = 1, c = TOM }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-84} y={-90} width={168} height={196} rx={14} fill="#00000033" />
    <rect x={-84} y={-100} width={168} height={196} rx={14} fill={PAPER} stroke={INK} strokeWidth={5} />
    <rect x={-84} y={-100} width={168} height={54} rx={14} fill={c} stroke={INK} strokeWidth={5} />
    <text y={-62} textAnchor="middle" fill="#FFF" style={BB(38)}>{top}</text>
    <text y={56} textAnchor="middle" fill={INK} style={BB(big.length > 3 ? 60 : 100)}>{big}</text>
    {prev && flip < 1 && <g transform={`translate(0 -46) rotate(${-150 * easeInOut(flip)}) translate(0 46)`} opacity={1 - flip * 0.6}>
      <rect x={-82} y={-46} width={164} height={140} fill={PAPER} stroke={INK} strokeWidth={4} /><text y={56} textAnchor="middle" fill={INK} style={BB(prev.length > 3 ? 60 : 100)}>{prev}</text>
    </g>}
  </g>
)

// # potted plant (paper leaves)
export const Pot: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = TOM }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ground x={0} y={4} rx={60} />
    {[[-40, -120, -28], [30, -140, 22], [0, -170, 0], [52, -96, 48], [-56, -90, -52]].map(([lx, ly, r], i) => <path key={i} d="M0 0 Q-24 -50 0 -100 Q24 -50 0 0Z" transform={`translate(${lx * 0.5} ${-60}) rotate(${r}) scale(1 ${-ly / 160})`} fill={i % 2 ? LEAF : LEAF_D} stroke={INK} strokeWidth={4} />)}
    <path d="M-44 -66 L44 -66 L34 0 L-34 0Z" fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-50} y={-78} width={100} height={18} rx={6} fill={c} stroke={INK} strokeWidth={4} />
  </g>
)

// # window with sky, frame and blind; `kind` sets the time of day
export const Win: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; kind?: 'day' | 'gold' | 'night'; blind?: string }> = ({ id, x, y, w = 300, h = 340, kind = 'day', blind = SUN }) => {
  const sky = { day: ['#7FC0FF', '#DDEEFF'], gold: ['#FF9A6A', '#FFE0A0'], night: ['#1A2048', '#3C4C8C'] }[kind]
  return <g transform={`translate(${x} ${y})`}>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient><clipPath id={`${id}-c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath></defs>
    <rect x={-w / 2 - 18} y={-h / 2 - 8} width={w + 36} height={h + 36} rx={12} fill="#00000026" />
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={12} fill={PAPER} stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id}-c)`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-s)`} />
      {kind === 'night' ? <><circle cx={w / 4} cy={-h / 4} r={24} fill="#FFF3C8" />{[[-w / 3, -h / 3], [-w / 7, -h / 5], [w / 7, -h / 2.5]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3} fill="#FFF" />)}</>
        : <circle cx={w / 4} cy={kind === 'gold' ? h / 8 : -h / 4} r={30} fill="#FFF1A8" />}
      {[[-w / 2, 0.5, 80], [-w / 2 + 84, 0.36, 70], [-w / 2 + 160, 0.6, 90], [-w / 2 + 256, 0.44, 80]].map(([bx, hh, bw], i) => <rect key={i} x={bx} y={h / 2 - h * hh} width={bw} height={h * hh} rx={6} fill={kind === 'night' ? '#2C3570' : kind === 'gold' ? '#C86A7A' : '#9DB8DC'} />)}
    </g>
    <rect x={-4} y={-h / 2} width={8} height={h} fill={PAPER} stroke={INK} strokeWidth={3} />
    {/* roller blind half down */}
    <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.22} fill={blind} stroke={INK} strokeWidth={4} />
    <rect x={-w / 2 - 30} y={h / 2 + 14} width={w + 60} height={22} rx={8} fill={PAPER} stroke={INK} strokeWidth={5} />
  </g>
}

// # a room: wallpaper (shared engine pattern), dado rail, skirting and a plank floor
export const Room: React.FC<{ id: string; wall?: [string, string]; floor?: [string, string]; fy?: number; pat?: 'diamond' | 'dot' | 'leaf'; dado?: string; children?: React.ReactNode }> = ({ id, wall = ['#BFD9FF', '#E8F2FF'], floor = ['#D9A56E', '#B9844E'], fy = 1260, pat = 'dot', dado, children }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient>
      <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floor[0]} /><stop offset="1" stopColor={floor[1]} /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={fy} fill={`url(#${id}-w)`} />
    {Array.from({ length: Math.ceil(fy / 90) }, (_, r) => Array.from({ length: 13 }, (_, k) => pat === 'dot'
      ? <circle key={`${r}-${k}`} cx={k * 90 + (r % 2) * 45} cy={r * 90 + 40} r={7} fill="#FFFFFF" opacity={0.35} />
      : pat === 'diamond' ? <path key={`${r}-${k}`} d={`M${k * 90 + (r % 2) * 45} ${r * 90 + 20} l14 20 l-14 20 l-14 -20Z`} fill="#FFFFFF" opacity={0.25} />
        : <path key={`${r}-${k}`} d={`M${k * 90 + (r % 2) * 45} ${r * 90 + 30} q12 -18 0 -34 q-12 16 0 34Z`} fill="#FFFFFF" opacity={0.3} />))}
    {dado && <><rect x={0} y={fy - 320} width={1080} height={320} fill={dado} /><rect x={0} y={fy - 334} width={1080} height={20} rx={4} fill={PAPER} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={24 + i * 134} y={fy - 290} width={104} height={250} rx={12} fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={5} />)}</>}
    {children}
    <rect x={0} y={fy} width={1080} height={1920 - fy} fill={`url(#${id}-f)`} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${fy + 40 + i * 90} H1080`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 100 + ((i % 2) * 50)} ${fy + 40 + (i % 4) * 90} v90`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
    <rect x={0} y={fy - 8} width={1080} height={28} fill={PAPER} stroke={INK} strokeWidth={4} />
  </g>
)

// # pendant lamp from the ceiling with a warm pool
export const Pendant: React.FC<{ x: number; y?: number; c?: string; on?: number }> = ({ x, y = 160, c = SUN, on = 1 }) => (
  <g><line x1={x} y1={0} x2={x} y2={y} stroke={INK} strokeWidth={4} />
    <path d={`M${x - 70} ${y + 60} Q${x} ${y - 40} ${x + 70} ${y + 60}Z`} fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={x} cy={y + 90} rx={150} ry={60} fill={SUN_L} opacity={0.35 * on} /></g>
)

// # simple table (top at y)
export const Table: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 600, c = WOODF }) => (
  <g transform={`translate(${x} ${y})`}>
    <Ground x={0} y={250} rx={w * 0.5} />
    {[-w / 2 + 40, w / 2 - 60].map((lx) => <rect key={lx} x={lx} y={24} width={20} height={226} rx={6} fill={WOODF_D} stroke={INK} strokeWidth={4} />)}
    <rect x={-w / 2} y={-6} width={w} height={42} rx={10} fill="#00000033" transform="translate(0 8)" />
    <rect x={-w / 2} y={-6} width={w} height={36} rx={10} fill={c} stroke={INK} strokeWidth={6} />
  </g>
)

// # wallet (open 0..1)
export const Wallet: React.FC<{ x: number; y: number; s?: number; open?: number; rot?: number }> = ({ x, y, s = 1, open = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-110} y={-70} width={220} height={140} rx={20} fill={WOODF_D} stroke={INK} strokeWidth={6} />
    <g transform={`translate(0 -70) scale(1 ${1 - 1.8 * easeInOut(open)})`}><rect x={-110} y={0} width={220} height={70} rx={18} fill={WOODF} stroke={INK} strokeWidth={6} /></g>
    <rect x={60} y={-20} width={40} height={30} rx={8} fill={SUN} stroke={INK} strokeWidth={4} />
    <path d="M-96 50 H96" stroke={INK} strokeOpacity={0.3} strokeWidth={4} strokeDasharray="10 8" />
  </g>
)
