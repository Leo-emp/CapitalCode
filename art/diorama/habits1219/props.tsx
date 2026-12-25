// ============================================================
// Props for "10 Money Habits That Keep You Broke" (2026-12-19), drawn fresh for this video.
// Every prop has shading (a darker side + a highlight), an ink outline and a soft ground shadow so it sits in its set.
// ============================================================
import React from 'react'
import { clamp01, easeOut, lerp } from '../kit'

export const INK = '#22160E', GOLD = '#F2C14E', GOLD_D = '#C8902A', CREAM = '#FFF4DC', RED = '#D0342C', GREEN = '#3D9058'
export const BB = (size: number): React.CSSProperties => ({ fontFamily: 'Bebas Neue', fontSize: size })
export const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
export const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }
export const Shadow: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.28 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.18} fill="#000" opacity={o} />

// # a short label attached to what it names (1–3 words), sticker style
export const Label: React.FC<{ x: number; y: number; text: string; bg?: string; ink?: string; o?: number; s?: number }> = ({ x, y, text, bg = GOLD, ink = INK, o = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-text.length * 14 - 22} y={-38} width={text.length * 28 + 44} height={68} rx={16} fill={bg} stroke={INK} strokeWidth={6} />
    <text y={17} textAnchor="middle" fill={ink} style={BB(52)}>{text}</text>
  </g>
)

// # a gold coin, `spin` turns it edge-on and back
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(spin)))
  return <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`} opacity={o}>
    <circle r={26} fill={GOLD_D} stroke={INK} strokeWidth={4} /><circle r={19} fill={GOLD} /><text y={9} textAnchor="middle" fill={GOLD_D} style={BB(28)}>$</text>
  </g>
}

// # a stack of banknotes
export const Cash: React.FC<{ x: number; y: number; s?: number; n?: number; o?: number; rot?: number }> = ({ x, y, s = 1, n = 3, o = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i * 3} ${-i * 9})`}>
      <rect x={-70} y={-34} width={140} height={68} rx={6} fill="#7CC08A" stroke={INK} strokeWidth={4} />
      <rect x={-58} y={-24} width={116} height={48} rx={4} fill="none" stroke="#3D7A4A" strokeWidth={3} />
      <circle r={16} fill="#A8DCB0" stroke="#3D7A4A" strokeWidth={3} /><text y={8} textAnchor="middle" fill="#3D7A4A" style={BB(24)}>$</text>
    </g>)}
  </g>
)

// # a phone held or standing; `screen` draws whatever is on it (in a 120×220 box centred at 0,0)
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; children?: React.ReactNode; glow?: number }> = ({ x, y, s = 1, rot = 0, o = 1, children, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={170} fill="#BFE4FF" opacity={0.25 * glow} />}
    <rect x={-72} y={-132} width={144} height={264} rx={22} fill="#1E2430" stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-116} width={124} height={232} rx={12} fill="#F4F8FC" />
    <rect x={-20} y={-126} width={40} height={6} rx={3} fill="#3A4250" />
    <g>{children}</g>
  </g>
)

// # a bank-app balance on a phone screen: label + big number, red when low
export const BalanceScreen: React.FC<{ amount: string; low?: boolean }> = ({ amount, low }) => (
  <g>
    <rect x={-62} y={-116} width={124} height={44} fill={low ? RED : '#2B6FD0'} />
    <text y={-86} textAnchor="middle" fill="#FFF" style={BB(26)}>BALANCE</text>
    <text y={10} textAnchor="middle" fill={low ? RED : INK} style={BB(56)}>{amount}</text>
    {[30, 56, 82].map((y) => <rect key={y} x={-48} y={y} width={96} height={14} rx={7} fill="#DDE4EE" />)}
  </g>
)

// # designer shopping bag (colour + a little logo square)
export const ShopBag: React.FC<{ x: number; y: number; s?: number; c?: string; rot?: number; o?: number }> = ({ x, y, s = 1, c = '#E8556A', rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-26 -90 C-26 -130 26 -130 26 -90" fill="none" stroke={INK} strokeWidth={6} />
    <path d="M-50 -90 L50 -90 L58 0 L-58 0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <path d="M24 -90 L58 0 L36 0 Z" fill="#000" opacity={0.14} />
    <rect x={-16} y={-58} width={32} height={22} rx={3} fill="#FFF" opacity={0.85} />
  </g>
)

// # takeaway coffee cup with a sleeve and steam
export const CoffeeCup: React.FC<{ x: number; y: number; s?: number; f?: number; o?: number }> = ({ x, y, s = 1, f = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-14 + i * 14} -96 c-10 -18 10 -30 0 -50`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(f / 8 + i)} />)}
    <path d="M-34 -80 L34 -80 L26 0 L-26 0 Z" fill="#F4EEDC" stroke={INK} strokeWidth={5} />
    <rect x={-38} y={-92} width={76} height={16} rx={6} fill="#5A3A2A" stroke={INK} strokeWidth={4} />
    <path d="M-31 -54 L31 -54 L28 -26 L-28 -26 Z" fill="#B8742A" stroke={INK} strokeWidth={3} />
  </g>
)

// # a parcel box with tape (online order)
export const Parcel: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-80 -110 L80 -110 L80 0 L-80 0 Z" fill="#C8955A" stroke={INK} strokeWidth={5} />
    <path d="M-80 -110 L-50 -140 L110 -140 L80 -110 Z" fill="#DDAA6C" stroke={INK} strokeWidth={5} />
    <path d="M80 -110 L110 -140 L110 -30 L80 0 Z" fill="#A8753E" stroke={INK} strokeWidth={5} />
    <rect x={-12} y={-110} width={24} height={110} fill="#E8D8A8" opacity={0.8} />
    <rect x={20} y={-80} width={46} height={30} fill="#FFFDF4" stroke={INK} strokeWidth={2} />
  </g>
)

// # paper bill / envelope with a big red amount or stamp
export const BillPaper: React.FC<{ x: number; y: number; s?: number; rot?: number; title: string; amount?: string; o?: number }> = ({ x, y, s = 1, rot = 0, title, amount, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-120} width={180} height={240} rx={8} fill="#FFFDF4" stroke={INK} strokeWidth={5} />
    <rect x={-90} y={-120} width={180} height={46} rx={8} fill={RED} />
    <text y={-86} textAnchor="middle" fill="#FFF" style={BB(34)}>{title}</text>
    {[-50, -26, -2].map((yy) => <rect key={yy} x={-66} y={yy} width={132} height={12} rx={6} fill="#E2DACA" />)}
    {amount && <text y={80} textAnchor="middle" fill={RED} style={BB(64)}>{amount}</text>}
  </g>
)

// # a credit card (front)
export const CreditCard: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; c?: string }> = ({ x, y, s = 1, rot = 0, o = 1, c = '#2B4C9A' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-56} width={180} height={112} rx={14} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-90 10 C-30 -30 40 40 90 -10 L90 44 C90 52 84 56 76 56 L-76 56 C-84 56 -90 52 -90 44 Z" fill="#FFFFFF" opacity={0.12} />
    <rect x={-66} y={-26} width={38} height={28} rx={5} fill={GOLD} stroke={INK} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-66 + i * 36} y={18} width={28} height={10} rx={4} fill="#DDE4F4" />)}
  </g>
)

// # glass savings jar; `fill` 0..1 coins inside
export const Jar: React.FC<{ x: number; y: number; s?: number; fill?: number; o?: number; label?: string }> = ({ x, y, s = 1, fill = 0, o = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={4} rx={80} />
    <rect x={-56} y={-196} width={112} height={26} rx={8} fill="#B8802A" stroke={INK} strokeWidth={5} />
    <path d="M-70 -170 L70 -170 C82 -150 82 -10 70 0 L-70 0 C-82 -10 -82 -150 -70 -170 Z" fill="#DDF0F4" opacity={0.6} stroke={INK} strokeWidth={5} />
    {fill > 0 && <g>{Array.from({ length: Math.round(fill * 14) }, (_, i) => <ellipse key={i} cx={-36 + (i % 3) * 36} cy={-14 - Math.floor(i / 3) * 24} rx={30} ry={10} fill={GOLD} stroke={GOLD_D} strokeWidth={3} />)}</g>}
    <path d="M-52 -150 C-60 -110 -60 -60 -52 -24" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    {label && <g><rect x={-50} y={-110} width={100} height={40} rx={8} fill="#FFFDF4" stroke={INK} strokeWidth={3} /><text y={-80} textAnchor="middle" fill={GREEN} style={BB(30)}>{label}</text></g>}
  </g>
)

// # a wallet (closed or open); `cash` shows notes peeking out, `holes` = leaks
export const Wallet: React.FC<{ x: number; y: number; s?: number; rot?: number; cash?: number; o?: number; holes?: boolean }> = ({ x, y, s = 1, rot = 0, cash = 0, o = 1, holes }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {cash > 0 && <g transform={`translate(0 ${-30 - cash * 30})`}><rect x={-60} y={-24} width={120} height={50} rx={4} fill="#7CC08A" stroke={INK} strokeWidth={4} /></g>}
    <rect x={-90} y={-60} width={180} height={120} rx={18} fill="#7A4A2A" stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-60} width={180} height={40} rx={14} fill="#8E5A34" stroke={INK} strokeWidth={4} />
    <rect x={40} y={-14} width={56} height={40} rx={12} fill="#5A3420" stroke={INK} strokeWidth={4} />
    <circle cx={64} cy={6} r={8} fill={GOLD} stroke={INK} strokeWidth={3} />
    <path d="M-80 46 L80 46" stroke="#A8693C" strokeWidth={4} strokeDasharray="10 8" />
    {holes && [[-50, 64], [-6, 64], [34, 64]].map(([hx, hy], i) => <ellipse key={i} cx={hx} cy={hy - 6} rx={14} ry={7} fill="#1A0E08" />)}
  </g>
)

// # a car (side view); `shine` adds a gloss sweep (new car), `smoke` puffs from the bonnet
export const Car: React.FC<{ x: number; y: number; s?: number; c?: string; sport?: boolean; flip?: boolean; smoke?: number; f?: number; o?: number }> = ({ x, y, s = 1, c = '#3A6AB0', sport, flip, smoke = 0, f = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <Shadow x={0} y={6} rx={250} o={0.35} />
    {sport
      ? <path d="M-240 -40 C-236 -80 -180 -96 -110 -104 L-40 -160 C20 -170 90 -160 150 -110 L220 -96 C246 -90 250 -60 246 -30 L246 -10 L-240 -10 Z" fill={c} stroke={INK} strokeWidth={6} />
      : <path d="M-230 -30 L-226 -100 C-220 -116 -200 -120 -180 -122 L-120 -200 C-100 -214 80 -214 110 -200 L170 -124 C210 -120 234 -110 236 -90 L236 -10 L-230 -10 Z" fill={c} stroke={INK} strokeWidth={6} />}
    {sport
      ? <path d="M-90 -108 L-34 -150 C10 -158 70 -150 120 -112 Z" fill="#BFE4FF" stroke={INK} strokeWidth={4} />
      : <g><path d="M-104 -124 L-78 -192 L-8 -192 L-8 -124 Z" fill="#BFE4FF" stroke={INK} strokeWidth={4} /><path d="M8 -124 L8 -192 L92 -192 L150 -124 Z" fill="#BFE4FF" stroke={INK} strokeWidth={4} /></g>}
    <path d="M-220 -60 L230 -60" stroke="#FFFFFF" strokeWidth={6} opacity={0.25} />
    {[-140, 150].map((wx) => <g key={wx}><circle cx={wx} cy={-10} r={46} fill="#22262E" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-10} r={22} fill="#B8BCC8" /><circle cx={wx} cy={-10} r={8} fill="#5A5E68" /></g>)}
    <rect x={222} y={-80} width={20} height={16} rx={4} fill="#FFE9A0" stroke={INK} strokeWidth={3} />
    {smoke > 0 && [0, 1, 2, 3].map((i) => { const t = ((f / 40 + i / 4) % 1); return <circle key={i} cx={200 + t * 40} cy={-120 - t * 220} r={24 + t * 50} fill="#B8B8B8" opacity={smoke * 0.7 * (1 - t)} /> })}
  </g>
)

// # a piggy bank; `crack` 0..1, `empty` shows a sad open slot
export const Piggy: React.FC<{ x: number; y: number; s?: number; crack?: number; o?: number }> = ({ x, y, s = 1, crack = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Shadow x={0} y={4} rx={110} />
    {[-60, -20, 30, 70].map((lx) => <rect key={lx} x={lx - 12} y={-30} width={24} height={34} rx={8} fill="#E88AA0" stroke={INK} strokeWidth={4} />)}
    <ellipse cx={0} cy={-90} rx={120} ry={84} fill="#F4A6B8" stroke={INK} strokeWidth={6} />
    <ellipse cx={-30} cy={-130} rx={50} ry={20} fill="#FFFFFF" opacity={0.3} />
    <ellipse cx={116} cy={-90} rx={26} ry={30} fill="#E88AA0" stroke={INK} strokeWidth={5} />
    <circle cx={110} cy={-96} r={5} fill={INK} /><circle cx={124} cy={-84} r={5} fill={INK} />
    <circle cx={70} cy={-122} r={7} fill={INK} />
    <path d="M40 -168 L70 -200 L80 -160 Z" fill="#E88AA0" stroke={INK} strokeWidth={4} />
    <rect x={-30} y={-178} width={60} height={10} rx={5} fill={INK} />
    {crack > 0 && <path d={`M-20 -172 l20 30 l-24 26 l22 34 l-18 30`} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="200" strokeDashoffset={200 * (1 - crack)} />}
  </g>
)

// # a hanging iron weight number card shape for the Number cards (big, glowing rim)
export const BigWeight: React.FC<{ x: number; y: number; s?: number; n: number; glow?: number; rot?: number }> = ({ x, y, s = 1, n, glow = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={0} cy={-60} r={170} fill={GOLD} opacity={0.25 * glow} />
    <path d="M-38 -96 C-38 -150 38 -150 38 -96" fill="none" stroke="#2E3138" strokeWidth={22} strokeLinecap="round" />
    <path d="M-62 0 C-74 -40 -66 -96 0 -104 C66 -96 74 -40 62 0 Z" fill={n === 10 ? GOLD_D : '#4A4E58'} stroke={INK} strokeWidth={6} />
    <path d="M-44 -20 C-52 -50 -44 -84 -10 -92" fill="none" stroke={n === 10 ? '#FFE39A' : '#767C88'} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    <text x={2} y={-28} textAnchor="middle" fill={n === 10 ? INK : CREAM} style={BB(66)}>{n}</text>
  </g>
)

// # a sparkle star (small reward moments)
export const Sparkle: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -30 L7 -7 L30 0 L7 7 L0 30 L-7 7 L-30 0 L-7 -7 Z" fill="#FFF6C8" stroke={GOLD_D} strokeWidth={3} opacity={o} />
)

// # helper: an object flying from a to b with an arc (t 0..1)
export const arc = (a: [number, number], b: [number, number], t: number, h = 160): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * h]
