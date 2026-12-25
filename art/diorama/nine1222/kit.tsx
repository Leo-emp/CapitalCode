// ============================================================
// "Is the 9-to-5 Keeping You Poor?" (Hero Explains, 2026-12-22, job 20261222-1939_is-the-9-to-5-keeping-you-poor)
// The video's OWN kit, drawn fresh (rule r83): nothing imported from other videos' folders, only the shared engine
// (kit easing + story/kit Shot/Cast/Grade/Rays).
// Look for this video: GLOSSY CITY TOY-BOX. Deep teal, warm amber, coral and plum on soft cream. Rounded toy shapes
// with a light rim highlight along every top edge and a soft drop shadow (not the flat paper edge of the last video).
// Recurring colour code: CLOCK/TIME = amber, SALARY = teal envelope, BILLS = coral with grumpy faces,
// ASSETS = mint green seed / tree that grows coins.
// Motion rule (scene gate): nothing loops on the raw frame counter; every move starts on a cue (f - at).
// NO PILE-UPS: money is one note, one envelope, one jar that fills.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp } from '../kit'

// ------------------------------------------------------------ palette
export const INK = '#1F2433'
export const TEAL = '#1F8A8A', TEAL_D = '#12605F', TEAL_L = '#A8E2DC'
export const AMB = '#FFB23F', AMB_D = '#D9831A', AMB_L = '#FFE2A8'
export const COR = '#FF6F61', COR_D = '#CC4A3F', COR_L = '#FFC2B8'
export const PLUM = '#6A4C93', PLUM_D = '#463066', PLUM_L = '#CDB8EA'
export const MINT = '#4CC38A', MINT_D = '#2A8A5C', MINT_L = '#C4F0D8'
export const CREAM = '#FFF7EA', CREAM_D = '#EFDDBF', STEEL = '#8C97AD', STEEL_D = '#5E6880', WOOD = '#C88A58', WOOD_D = '#94603A'
export const NAVY = '#1E2A4A'
export const BB = (size: number): React.CSSProperties => ({ fontFamily: 'Bebas Neue', fontSize: size })

// ------------------------------------------------------------ timing helpers (all cue-relative)
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }
export const fin = (f: number, a: number, nextCut: number) => easeInOut(clamp01((f - a) / Math.max(4, nextCut - 10 - a)))
export const push = (f: number, a: number, b: number, x = 540, y = 960, z0 = 1, z1 = 1.05) => ({ x, y, z: lerp(z0, z1, easeInOut(clamp01((f - a) / Math.max(1, b - a)))) })
export const wob = (f: number, at: number, amp = 6, d = 24) => { const t = clamp01((f - at) / d); return t <= 0 || t >= 1 ? 0 : Math.sin((f - at) * 0.9) * amp * (1 - t) }
export const arc = (a: { x: number; y: number }, b: { x: number; y: number }, t: number, lift = 140) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * lift })
export const P = (x: number, y: number, s = 1.25) => ({ x, y, scale: s })
export const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// ------------------------------------------------------------ toy-box basics
// # a glossy rounded block: soft shadow, body, rim highlight on the top edge
export const Block: React.FC<{ x: number; y: number; w: number; h: number; c: string; r?: number; sw?: number }> = ({ x, y, w, h, c, r = 18, sw = 5 }) => (
  <g>
    <rect x={x + 6} y={y + 12} width={w} height={h} rx={r} fill="#0B1020" opacity={0.18} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={c} stroke={INK} strokeWidth={sw} />
    <path d={`M${x + r} ${y + 9} H${x + w - r}`} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />
  </g>
)
export const Shadow: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.22 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.15} fill="#0B1020" opacity={o} />

// # a rounded label with 1–3 words
export const Label: React.FC<{ x: number; y: number; text: string; bg?: string; ink?: string; o?: number; s?: number; rot?: number }> = ({ x, y, text, bg = AMB, ink = INK, o = 1, s = 1, rot = 0 }) => {
  const w = text.length * 27 + 60
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-w / 2 + 6} y={-30} width={w} height={74} rx={20} fill="#0B1020" opacity={0.25} />
    <rect x={-w / 2} y={-40} width={w} height={74} rx={20} fill={bg} stroke={INK} strokeWidth={6} />
    <path d={`M${-w / 2 + 18} -30 H${w / 2 - 18}`} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" />
    <text y={14} textAnchor="middle" fill={ink} style={BB(54)}>{text}</text>
  </g>
}

// # banknote (mint)
export const Note: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; legs?: number }> = ({ x, y, s = 1, rot = 0, o = 1, legs }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {legs !== undefined && [-30, 30].map((lx, i) => <path key={i} d={`M${lx} 36 l${(i ? 1 : -1) * 10 * Math.sin(legs)} 34`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    <rect x={-80} y={-40} width={160} height={80} rx={12} fill={MINT_L} stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-28} width={132} height={56} rx={8} fill="none" stroke={MINT} strokeWidth={4} />
    <circle r={20} fill={MINT} stroke={INK} strokeWidth={4} /><text y={9} textAnchor="middle" fill={CREAM} style={BB(28)}>$</text>
  </g>
)

// # coin
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.15, Math.abs(Math.cos(spin)))} ${s})`} opacity={o}>
    <circle r={26} fill={AMB_D} stroke={INK} strokeWidth={4} /><circle r={19} fill={AMB} /><text y={9} textAnchor="middle" fill={AMB_D} style={BB(28)}>$</text>
  </g>
)

// # the salary envelope (teal, with a window and a coin seal)
export const Pay: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; label?: string }> = ({ x, y, s = 1, rot = 0, o = 1, label = 'SALARY' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-104} y={-56} width={208} height={124} rx={14} fill="#0B1020" opacity={0.2} transform="translate(6 10)" />
    <rect x={-104} y={-62} width={208} height={124} rx={14} fill={TEAL} stroke={INK} strokeWidth={5} />
    <path d="M-104 -62 L0 8 L104 -62" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-86 -52 H86" stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={5} strokeLinecap="round" />
    <circle cy={4} r={20} fill={AMB} stroke={INK} strokeWidth={4} /><text y={13} textAnchor="middle" fill={INK} style={BB(26)}>$</text>
    <text y={50} textAnchor="middle" fill={CREAM} style={BB(32)}>{label}</text>
  </g>
)

// # a grumpy bill: coral sheet with eyes, frown and a word; `grab` raises its little arm
export const Bill: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; word: string; c?: string; grab?: number }> = ({ x, y, s = 1, rot = 0, o = 1, word, c = COR, grab = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d={`M66 -10 Q${100 + grab * 30} ${-30 - grab * 60} ${110 + grab * 40} ${-50 - grab * 70}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={110 + grab * 40} cy={-50 - grab * 70} r={12} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-70} y={-96} width={140} height={190} rx={14} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-96} width={140} height={50} rx={14} fill={c} stroke={INK} strokeWidth={5} />
    <text y={-58} textAnchor="middle" fill={CREAM} style={BB(36)}>{word}</text>
    {/* grumpy face */}
    <path d="M-40 -22 l22 8 M40 -22 l-22 8" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle cx={-26} cy={0} r={8} fill={INK} /><circle cx={26} cy={0} r={8} fill={INK} />
    <path d="M-26 44 Q0 26 26 44" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    {[62, 76].map((ly) => <rect key={ly} x={-46} y={ly} width={92} height={6} rx={3} fill={CREAM_D} />)}
  </g>
)

// # wall clock; `t` 0..1 turns the hands (a full day of spin = several turns)
export const Clock: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = AMB }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={92} fill="#0B1020" opacity={0.2} transform="translate(6 10)" />
    <circle r={92} fill={c} stroke={INK} strokeWidth={7} />
    <circle r={74} fill={CREAM} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-3} y={-68} width={6} height={i % 3 === 0 ? 16 : 9} fill={INK} transform={`rotate(${i * 30})`} />)}
    <rect x={-4} y={-58} width={8} height={62} rx={4} fill={COR} transform={`rotate(${t * 360 * 8})`} />
    <rect x={-5} y={-40} width={10} height={44} rx={5} fill={INK} transform={`rotate(${t * 360 * 0.7})`} />
    <circle r={9} fill={INK} />
  </g>
)

// # phone; children draw on the 124×232 screen centred at 0,0
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, glow = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <circle r={190} fill={TEAL_L} opacity={0.3 * glow} />}
    <rect x={-68} y={-128} width={148} height={264} rx={26} fill="#0B1020" opacity={0.2} />
    <rect x={-74} y={-136} width={148} height={264} rx={26} fill={NAVY} stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-120} width={124} height={232} rx={14} fill={CREAM} />
    <g transform="translate(0 -4)">{children}</g>
  </g>
)

// # potted plant
export const Plant: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = COR }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={60} />
    {[[-40, -120, -28], [30, -140, 22], [0, -170, 0], [52, -96, 48], [-56, -90, -52]].map(([lx, ly, r], i) => <path key={i} d="M0 0 Q-26 -50 0 -100 Q26 -50 0 0Z" transform={`translate(${lx * 0.5} -60) rotate(${r}) scale(1 ${-ly / 160})`} fill={i % 2 ? MINT : MINT_D} stroke={INK} strokeWidth={4} />)}
    <path d="M-44 -66 L44 -66 L34 0 L-34 0Z" fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-50} y={-78} width={100} height={18} rx={6} fill={c} stroke={INK} strokeWidth={4} />
  </g>
)

// # office/room backdrop: gradient wall with soft vertical stripes, a skirting and a floor
export const Room: React.FC<{ id: string; wall?: [string, string]; floor?: [string, string]; fy?: number; stripe?: boolean; children?: React.ReactNode }> = ({ id, wall = ['#BFE6E2', '#EAF7F4'], floor = ['#C88A58', '#94603A'], fy = 1300, stripe = true, children }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient>
      <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floor[0]} /><stop offset="1" stopColor={floor[1]} /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={fy} fill={`url(#${id}-w)`} />
    {stripe && Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130 + 20} y={0} width={56} height={fy} fill="#FFFFFF" opacity={0.18} />)}
    {children}
    <rect x={0} y={fy} width={1080} height={1920 - fy} fill={`url(#${id}-f)`} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-200 + i * 220} 1920 L${300 + i * 90} ${fy}`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
    <rect x={0} y={fy - 10} width={1080} height={26} fill={CREAM} stroke={INK} strokeWidth={4} />
  </g>
)

// # window onto a city skyline; kind sets time of day
export const CityWin: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; kind?: 'day' | 'dusk' | 'night' }> = ({ id, x, y, w = 340, h = 380, kind = 'day' }) => {
  const sky = { day: ['#7CC8FF', '#E2F3FF'], dusk: ['#FF8A6A', '#FFD9A0'], night: ['#141B3A', '#34407A'] }[kind]
  const bld = kind === 'night' ? '#26305E' : kind === 'dusk' ? '#9A5A78' : '#8FB2D8'
  return <g transform={`translate(${x} ${y})`}>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient><clipPath id={`${id}-c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} /></clipPath></defs>
    <rect x={-w / 2 - 16} y={-h / 2 - 6} width={w + 32} height={h + 32} rx={14} fill="#0B1020" opacity={0.18} />
    <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id}-c)`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-s)`} />
      <circle cx={w / 4} cy={kind === 'dusk' ? h / 6 : -h / 4} r={30} fill={kind === 'night' ? '#FFF3C8' : '#FFF1A8'} />
      {[[-0.5, 0.55, 0.22], [-0.27, 0.75, 0.18], [-0.08, 0.45, 0.2], [0.13, 0.65, 0.16], [0.3, 0.5, 0.22]].map(([bx, hh, bw], i) => <g key={i}>
        <rect x={bx * w} y={h / 2 - h * hh} width={bw * w} height={h * hh} fill={bld} />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={bx * w + 8 + (k % 2) * (bw * w / 2)} y={h / 2 - h * hh + 14 + Math.floor(k / 2) * 34} width={bw * w / 2 - 16} height={18} fill={kind === 'night' ? AMB_L : '#FFFFFF'} opacity={kind === 'night' ? 0.8 : 0.35} />)}
      </g>)}
    </g>
    <rect x={-4} y={-h / 2} width={8} height={h} fill={CREAM} stroke={INK} strokeWidth={3} />
    <rect x={-w / 2} y={-6} width={w} height={8} fill={CREAM} stroke={INK} strokeWidth={3} />
    <rect x={-w / 2 - 28} y={h / 2 + 12} width={w + 56} height={22} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
  </g>
}

// # office desk with monitor (top at y)
export const Desk: React.FC<{ x: number; y: number; w?: number; screen?: React.ReactNode }> = ({ x, y, w = 620, screen }) => (
  <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={260} rx={w * 0.5} />
    <rect x={-w / 2 + 30} y={30} width={24} height={230} rx={6} fill={STEEL_D} stroke={INK} strokeWidth={4} />
    <rect x={w / 2 - 54} y={30} width={24} height={230} rx={6} fill={STEEL_D} stroke={INK} strokeWidth={4} />
    <Block x={-w / 2} y={-6} w={w} h={40} c={WOOD} r={10} />
    {screen !== undefined && <g transform="translate(60 -10)">
      <rect x={-14} y={-60} width={28} height={60} fill={STEEL_D} stroke={INK} strokeWidth={4} />
      <rect x={-60} y={-8} width={120} height={14} rx={6} fill={STEEL_D} stroke={INK} strokeWidth={4} />
      <rect x={-150} y={-250} width={300} height={196} rx={14} fill={NAVY} stroke={INK} strokeWidth={6} />
      <rect x={-136} y={-236} width={272} height={168} rx={8} fill={TEAL_L} />
      <g transform="translate(0 -152)">{screen}</g>
    </g>}
  </g>
)
