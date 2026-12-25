// ============================================================
// SETS + PROPS — "Why Microsoft Saved Apple in 1997" story Short REDO (2026-11-24, job 20261124-0605).
// Fresh for this video (r82/r83), 1997 period look: beige computers, CRT monitors, chunky phones, magazine racks.
// Owner bar: max quality, dense layered sets, many scenes, actors act the line, nothing covering, motion on cues only.
// ============================================================
import React from 'react'
import { lerp } from '../kit'
import { SW, SH, LightPool, Crowd } from '../story/kit'

export const INK = '#22181A'
export const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })
export const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
export const APPLE_C = ['#61BB46', '#FDB827', '#F5821F', '#E03A3E', '#963D97', '#009DDC'] // # the 1997 six-colour stripes (generic apple shape)
export const MS_C = ['#F25022', '#7FBA00', '#00A4EF', '#FFB900']

export const Sky: React.FC<{ id: string; top: string; bottom: string; h?: number; stars?: number }> = ({ id, top, bottom, h = SH, stars = 0 }) => (
  <g><defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect width={SW} height={h} fill={`url(#${id}-sky)`} />
    {Array.from({ length: stars }, (_, k) => <circle key={k} cx={rnd(k) * SW} cy={rnd(k + 50) * h * 0.5} r={1.5 + rnd(k + 9) * 2} fill="#FFFFFF" opacity={0.5} />)}</g>
)
export const City: React.FC<{ y: number; c?: [string, string]; win?: string; lit?: number; h?: number; seed?: number }> = ({ y, c = ['#2A3A5A', '#24324E'], win = '#FFD98A', lit = 0.5, h = 1, seed = 0 }) => (
  <g>{Array.from({ length: 12 }, (_, k) => {
    const bw = 80 + Math.floor(rnd(k + seed) * 60), bh = (160 + rnd(k * 3 + seed) * 300) * h, bx = k * 92 - 20
    return <g key={k}><rect x={bx} y={y - bh} width={bw} height={bh} fill={c[k % 2]} />
      {Array.from({ length: Math.floor(bh / 40) * 3 }, (_, w) => rnd(w * 7 + k * 13 + seed) < lit && <rect key={w} x={bx + 10 + (w % 3) * (bw - 20) / 3} y={y - bh + 14 + Math.floor(w / 3) * 40} width={(bw - 20) / 3 - 8} height={20} rx={2} fill={win} opacity={0.85} />)}</g>
  })}</g>
)
// # a generic six-stripe apple (the 1997 look) — `s` scale
export const AppleLogo: React.FC<{ x: number; y: number; s?: number; mono?: string }> = ({ x, y, s = 1, mono }) => {
  const id = `ap-${Math.round(x)}-${Math.round(y)}-${Math.round(s * 100)}`
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={id}><path d="M0 -40 C-10 -70 -60 -70 -70 -20 C-80 30 -40 80 -10 70 C0 66 4 66 10 70 C40 80 80 30 70 -20 C60 -70 10 -70 0 -40 Z" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>{mono ? <rect x={-80} y={-80} width={160} height={160} fill={mono} /> : APPLE_C.map((c, k) => <rect key={k} x={-80} y={-75 + k * 25} width={160} height={26} fill={c} />)}</g>
      <path d="M6 -48 Q14 -80 40 -86 Q34 -58 6 -48 Z" fill={mono ?? APPLE_C[0]} />
    </g>
  )
}
// # a generic four-square window logo
export const MsLogo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{MS_C.map((c, k) => <rect key={k} x={(k % 2) * 46 - 46} y={Math.floor(k / 2) * 46 - 46} width={42} height={42} fill={c} />)}</g>
)
// # a beige 1997 desktop: CRT monitor + keyboard; `screen` drawn inside the glass (250x190 centred at 0,-180)
export const CRT: React.FC<{ x: number; y: number; s?: number; screen?: React.ReactNode; glow?: string }> = ({ x, y, s = 1, screen, glow = '#BFE4FF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 -330 L170 -330 L160 -40 L-160 -40 Z" fill="#E8E0CC" stroke="#B8AE98" strokeWidth={5} />
    <rect x={-140} y={-300} width={280} height={220} rx={18} fill="#2A2E36" />
    <rect x={-125} y={-285} width={250} height={190} rx={12} fill="#1E2A3A" />
    <g transform="translate(0 -190)">{screen}</g>
    <path d="M-120 -280 Q-40 -300 30 -284" stroke="#FFFFFF" strokeWidth={6} opacity={0.15} fill="none" />
    <rect x={-60} y={-40} width={120} height={30} fill="#D8D0BC" /><rect x={-120} y={-10} width={240} height={20} rx={4} fill="#E8E0CC" stroke="#B8AE98" strokeWidth={4} />
    <path d="M-200 30 L200 30 L220 70 L-220 70 Z" fill="#E0D8C4" stroke="#B8AE98" strokeWidth={4} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-190 + k * 32} y={38} width={26} height={10} rx={2} fill="#C8C0AC" />)}
    {glow && <LightPool id={`crt-${Math.round(x)}-${Math.round(y)}`} x={0} y={-190} rx={220} ry={180} color={glow} o={0.18} />}
  </g>
)
// # a software box on a shelf (Office-style, generic)
export const SoftBox: React.FC<{ x: number; y: number; s?: number; c: string; label: string; icon?: string }> = ({ x, y, s = 1, c, label, icon }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 -110 L70 -110 L70 110 L-70 110 Z" fill={c} stroke={INK} strokeWidth={4} /><path d="M70 -110 L92 -96 L92 124 L70 110 Z" fill="#000" opacity={0.25} />
    <rect x={-56} y={-90} width={112} height={90} rx={8} fill="#FFFFFF" opacity={0.9} />
    {icon && <text y={-24} textAnchor="middle" fill={c} style={BB(80)}>{icon}</text>}
    <text y={50} textAnchor="middle" fill="#FFFFFF" style={BB(30, 2)}>{label}</text>
  </g>
)
export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" /><rect x={-56} y={-108} width={112} height={18} rx={6} fill="#D8683E" />
    {[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill={rr % 2 ? '#3FA06A' : '#2E8A56'} transform={`rotate(${rr} 0 -96)`} />)}
  </g>
)
export const Floor: React.FC<{ y: number; a?: string; b?: string }> = ({ y, a = '#C88A5A', b = '#B07648' }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={0} y={y + 12 + k * 46 * (1 + k * 0.12)} width={SW} height={5} fill={b} />)}</g>
)
// # a wall calendar page
export const Cal: React.FC<{ x: number; y: number; s?: number; top: string; big: string; r?: number; o?: number; c?: string }> = ({ x, y, s = 1, top, big, r = 0, o = 1, c = '#D9473A' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-170} width={300} height={330} rx={14} fill="#000" opacity={0.18} transform="translate(8 10)" />
    <rect x={-150} y={-170} width={300} height={330} rx={14} fill="#FFFDF6" />
    <rect x={-150} y={-170} width={300} height={90} rx={14} fill={c} /><rect x={-150} y={-100} width={300} height={20} fill={c} />
    <text y={-108} textAnchor="middle" fill="#FFFFFF" style={BB(60, 6)}>{top}</text>
    <text y={110} textAnchor="middle" fill={INK} style={BB(big.length > 2 ? 140 : 200)}>{big}</text>
    {[-80, 80].map((d) => <rect key={d} x={d - 10} y={-196} width={20} height={50} rx={10} fill="#9AA0A8" />)}
  </g>
)
// # a rubber stamp mark
export const Stamp: React.FC<{ x: number; y: number; text: string; o: number; s?: number; c?: string; r?: number }> = ({ x, y, text, o, s = 1, c = '#2E9A5A', r = -8 }) => o > 0.01 ? (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(1.6, 1, Math.min(1, o)) * s})`}>
    <rect x={-text.length * 17 - 30} y={-50} width={text.length * 34 + 60} height={100} rx={12} fill="none" stroke={c} strokeWidth={10} />
    <text y={20} textAnchor="middle" fill={c} style={BB(62, 4)}>{text}</text>
  </g>
) : null
// # a stack of banknote bundles `n` high
export const Cash: React.FC<{ x: number; y: number; n: number; w?: number }> = ({ x, y, n, w = 200 }) => (
  <g>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, k) => <g key={k} transform={`translate(${x + ((k % 2) - 0.5) * 6} ${y - 34 * (k + 1)})`}>
    <rect x={-w / 2} y={0} width={w} height={30} rx={4} fill="#7AC88A" stroke="#4A9A5A" strokeWidth={3} /><rect x={-24} y={0} width={48} height={30} fill="#F4EAD8" /></g>)}</g>
)
// # the Macworld keynote hall: dark, a huge screen at the back, a stage, rows of seated fans
export const Hall: React.FC<{ id: string; screen?: React.ReactNode; screenGlow?: string; rows?: number }> = ({ id, screen, screenGlow = '#BFE4FF', rows = 4 }) => (
  <g>
    <rect width={SW} height={SH} fill="#0E1018" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 0 L${k * 120 + 60} 0 L${540 + (k - 4.5) * 40} 300 Z`} fill="#FFFFFF" opacity={0.03} />)}
    <rect x={90} y={200} width={900} height={560} rx={8} fill="#141A26" stroke="#2A3040" strokeWidth={10} />
    <g transform="translate(540 480)">{screen}</g>
    <LightPool id={`${id}-scr`} x={540} y={520} rx={620} ry={420} color={screenGlow} o={0.22} />
    <rect x={0} y={860} width={SW} height={80} fill="#2A2230" /><rect x={0} y={840} width={SW} height={24} fill="#3A3040" />
    <path d="M0 940 L1080 940 L1080 1000 L0 1000 Z" fill="#1A1620" />
    {Array.from({ length: rows }, (_, r) => <Crowd key={r} n={9 + r * 2} x0={-40} x1={1120} y={1180 + r * 190} s={0.55 + r * 0.16} colors={['#2A2E3E', '#323648', '#2E2A3A', '#363244']} o={1} />)}
  </g>
)
// # a 1997 computer store: shelves of beige PCs and Macs, price tags, carpet, ceiling lights
export const Store: React.FC<{ id: string; macs?: number }> = ({ id, macs = 1 }) => (
  <g>
    <rect width={SW} height={1340} fill="#E8E4DA" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 + k * 170} y={100} width={120} height={20} rx={6} fill="#FFFDF0" />)}
    <LightPool id={`${id}-l`} x={540} y={500} rx={640} ry={420} color="#FFFFFF" o={0.4} />
    <rect x={0} y={200} width={SW} height={60} fill="#2A4A8A" /><text x={540} y={244} textAnchor="middle" fill="#FFFFFF" style={BB(48, 12)}>COMPUTER CITY · 1997</text>
    {[0, 1].map((r) => <g key={r}><rect x={30} y={560 + r * 340} width={1020} height={22} fill="#9AA4B4" />
      {Array.from({ length: 4 }, (_, k) => { const isMac = (k + r) % 4 === 0 && macs > 0
        return <g key={k} transform={`translate(${150 + k * 260} ${560 + r * 340}) scale(0.55)`}><CRT x={0} y={0} glow={isMac ? '#FFE6A0' : '#BFE4FF'} screen={isMac ? <AppleLogo x={0} y={0} s={0.55} /> : <MsLogo x={0} y={0} s={0.8} />} />
          <g transform="translate(140 -330)"><rect x={-56} y={-26} width={112} height={52} rx={6} fill="#FFE07A" stroke="#C8A040" strokeWidth={3} /><text y={12} textAnchor="middle" fill={INK} style={BB(34)}>{isMac ? '$1,999' : '$1,299'}</text></g></g> })}</g>)}
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#6A6A88" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 100} y={1340} width={50} height={SH - 1340} fill="#727292" opacity={0.6} />)}
  </g>
)
export const People: React.FC<{ n: number; x0: number; x1: number; y: number; s?: number; o?: number }> = ({ n, x0, x1, y, s = 1, o = 0.9 }) => (
  <Crowd n={n} x0={x0} x1={x1} y={y} s={s} colors={['#5A6A8A', '#8A5A4A', '#4A7A5A', '#7A6A9A', '#9A7A4A']} o={o} />
)
export { lerp, SW, SH }
