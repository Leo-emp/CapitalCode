// ============================================================
// LOOP SHORTS 2026-12-15 — shared parts for three new "YOU vs YOUR FRIEND" loops
// (owner 2026-12-15: NOT the 90/9/1 format; two people, viral-reel feel, rich,
// detailed and clean):
//   st.tsx  "Same $300 a Month. Different Start."   (StartLoop)
//   tk.tsx  "Same $10,000. Different Choice."       (TenKLoop)
//   as.tsx  "Same Paycheck. Assets vs Liabilities." (AssetLoop)
// Layout = the owner-approved 2-floor cut-away of "Degree vs Skills"
// (art/diorama/degree/dg.tsx): friend upstairs, YOU downstairs, toon 3D projection,
// home-look cast, outlined wall counters (NO black boxes), text inside the phone
// safe zone (SafeZone), a takeaway card + CTA, then a cross-fade into frame 0.
// Every video draws its own rooms and props in its own file.
// ============================================================
import React from 'react'
import { span, easeOut, easeInOut } from '../kit'
import { Box, INK, LW, type Cam } from '../pizzafilm/toon'
import { world, Room, Slab, Plate, XW, ZF, SafeZone } from '../loopkit/lk'

export const FPS = 30
export const FRAMES = 540                                   // # every loop is 18 s
export const sec = (s: number) => Math.round(s * FPS)
export const T_CARD = sec(14.2), T_FADE = sec(17.4)          // # takeaway card, then fade back to frame 0

// ------------------------------------------------------------ camera + floors (dg.tsx framing, owner-approved size)
export const CAM: Cam = { x: 0, y: -4.4, z: -14.5, yaw: 0, pitch: 0, f: 2900, cx: 540, cy: 640 }
export const W = world(CAM, 1.75)
export const { scr, at, wallRect } = W
export const Y_YOU = 0, Y_FR = -3.0, Y_ROOF = -6.0, RH = 3.0
export const ZP = 0.45                                       // # where the cast stands
export type RoomCol = { wall: string; wallS: string; wallD: string; floor: string; title: string }

// ------------------------------------------------------------ the building: friend upstairs, YOU downstairs
// # rooms + names first, then the floors' contents (children), then slab + side walls on top.
export const Building: React.FC<{ cols: [RoomCol, RoomCol]; names: [string, string]; children: React.ReactNode }> = ({ cols, names, children }) => {
  const plate = (y: number) => wallRect(-2.1, y - 2.15, -2.1, y - 2.15)
  return <g>
    <rect width={1080} height={1920} fill="#221C2C" />
    <Room c={CAM} id="fr" y={Y_FR} h={RH} {...cols[0]} />
    <Room c={CAM} id="yo" y={Y_YOU} h={RH} {...cols[1]} />
    {[Y_FR, Y_YOU].map((y, i) => { const a = plate(y); return <Plate key={i} x={a.x} y={a.y} text={names[i]} col={cols[i].title} big fs={30} /> })}
    {children}
    <Slab c={CAM} y={Y_FR} trim={cols[0].title} /><Slab c={CAM} y={Y_ROOF + 0.2} />
    {(() => { const a = scr([-XW, Y_ROOF, ZF]), b = scr([XW, Y_YOU + 0.03, ZF]); return <g>
      <rect x={0} y={a[1] - 10} width={a[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
      <rect x={b[0]} y={a[1] - 10} width={1080 - b[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
    </g> })()}
    {(() => { const b = scr([0, Y_YOU + 0.03, ZF]); return <rect x={0} y={b[1]} width={1080} height={1920 - b[1]} fill="#1A1622" /> })()}
  </g>
}

// ------------------------------------------------------------ outlined wall counter (top-right of a floor), no box
export const Counter: React.FC<{ y: number; label: string; v: string; col: string; pop?: number; sub?: string; subCol?: string }> = ({ y, label, v, col, pop = 1, sub, subCol = '#FFFFFF' }) => {
  const r = wallRect(0.6, y - 2.62, 2.05, y - 1.98)
  return <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${pop})`}>
    <text x={0} y={-r.h / 2 + 22} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={{ font: '900 24px "Inter"', letterSpacing: 1 }}>{label}</text>
    <text x={0} y={r.h * 0.38} textAnchor="middle" fill={col} stroke={INK} strokeWidth={9} paintOrder="stroke" style={{ font: `900 ${Math.round(r.h * 0.52)}px "Inter"` }}>{v}</text>
    {sub && <text x={0} y={r.h * 0.38 + 38} textAnchor="middle" fill={subCol} stroke={INK} strokeWidth={6} paintOrder="stroke" style={{ font: '900 24px "Inter"', letterSpacing: 1 }}>{sub}</text>}
  </g>
}
export const money = (v: number, plus = false) => `${v < 0 ? '−' : plus && v > 0 ? '+' : ''}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`

// ------------------------------------------------------------ props shared by the three sets
// # a bundle of notes with a paper band (money progress is drawn as cash, owner 2026-12-06)
export const Bundle: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-36} y={-26} width={72} height={26} rx={3} fill="#5FBF6A" stroke={INK} strokeWidth={3.5} />
    <rect x={-36} y={-26} width={72} height={6} fill="#86DA8E" />
    <rect x={-8} y={-26} width={16} height={26} fill="#F2E6B0" stroke={INK} strokeWidth={2.5} />
    <text x={-22} y={-7} textAnchor="middle" fill="#1E5A2A" style={{ font: '900 19px "Inter"' }}>$</text>
    <text x={22} y={-7} textAnchor="middle" fill="#1E5A2A" style={{ font: '900 19px "Inter"' }}>$</text>
  </g>
)
// # a neat pile of n bundles in `cols` columns (a fractional last bundle drops in)
export const CashPile: React.FC<{ x: number; y: number; n: number; cols?: number; s?: number }> = ({ x, y, n, cols = 3, s = 1 }) => {
  const whole = Math.floor(n), part = n - whole
  return <g>
    {Array.from({ length: whole + (part > 0.02 ? 1 : 0) }, (_, k) => {
      const c = k % cols, r = Math.floor(k / cols), last = k === whole
      const k2 = last ? easeOut(part) : 1
      return <g key={k} opacity={k2}><Bundle x={x + (c - (cols - 1) / 2) * 76 * s} y={y - r * 26 * s - (last ? (1 - k2) * 30 : 0)} s={s} /></g>
    })}
  </g>
}
export const Couch: React.FC<{ x: number; y: number; part: 'back' | 'front'; col?: [string, string, string] }> = ({ x, y, part, col = ['#E07A3A', '#C4622A', '#A8521F'] }) => {
  const t = { top: col[0], front: col[1], side: col[2] }
  if (part === 'back') return <Box c={CAM} b={[x - 0.75, y - 0.95, 0.75, x + 0.75, y, 0.95]} t={t} />
  return <g>
    <Box c={CAM} b={[x - 0.72, y - 0.42, 0.25, x + 0.72, y, 0.75]} t={t} />
    <Box c={CAM} b={[x - 0.88, y - 0.62, 0.25, x - 0.72, y, 0.95]} t={t} />
    <Box c={CAM} b={[x + 0.72, y - 0.62, 0.25, x + 0.88, y, 0.95]} t={t} />
  </g>
}
export const Phone: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-10} rx={46} ry={40} fill={['#7AC8FF', '#FF7AD0', '#FFE07A'][Math.floor(f / 14) % 3]} opacity={0.35} />
    <rect x={-14} y={-26} width={28} height={50} rx={6} fill="#2A2A34" stroke={INK} strokeWidth={3} />
  </g>
)
// # a window on the back wall (day, dusk or night)
export const Win: React.FC<{ y: number; x0: number; w?: number; sky?: 'day' | 'dusk' | 'night' }> = ({ y, x0, w = 0.6, sky = 'day' }) => {
  const r = wallRect(x0, y - 2.0, x0 + w, y - 1.35)
  const bg = sky === 'day' ? '#8FD0F0' : sky === 'dusk' ? '#F0A878' : '#1A2244'
  return <g>
    <rect x={r.x - 6} y={r.y - 6} width={r.w + 12} height={r.h + 12} rx={8} fill="#F4F0E6" stroke={INK} strokeWidth={4} />
    <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill={bg} stroke={INK} strokeWidth={3} />
    {sky === 'night' ? <circle cx={r.x + r.w * 0.7} cy={r.y + r.h * 0.35} r={12} fill="#FFF4C0" /> : <ellipse cx={r.x + r.w * 0.3} cy={r.y + r.h * 0.4} rx={22} ry={9} fill="#FFFFFF" opacity={0.9} />}
    <line x1={r.x + r.w / 2} y1={r.y} x2={r.x + r.w / 2} y2={r.y + r.h} stroke={INK} strokeWidth={3} />
    <line x1={r.x} y1={r.y + r.h / 2} x2={r.x + r.w} y2={r.y + r.h / 2} stroke={INK} strokeWidth={3} />
  </g>
}
// # a framed picture on the back wall
export const Frame: React.FC<{ y: number; x0: number; x1: number; y0: number; y1: number; art: string; frame?: string }> = ({ y, x0, x1, y0, y1, art, frame = '#C98A4A' }) => {
  const r = wallRect(x0, y + y0, x1, y + y1)
  return <g>
    <rect x={r.x - 7} y={r.y - 7} width={r.w + 14} height={r.h + 14} rx={4} fill={frame} stroke={INK} strokeWidth={4} />
    <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={art} stroke={INK} strokeWidth={2.5} />
    <path d={`M${r.x} ${r.y + r.h} L${r.x + r.w * 0.35} ${r.y + r.h * 0.45} L${r.x + r.w * 0.6} ${r.y + r.h * 0.75} L${r.x + r.w * 0.8} ${r.y + r.h * 0.5} L${r.x + r.w} ${r.y + r.h} Z`} fill="#00000030" />
  </g>
}
// # a rug on the floor (flat ellipse)
export const Rug: React.FC<{ x: number; y: number; w: number; col: string; edge: string }> = ({ x, y, w, col, edge }) => {
  const a = scr([x - w / 2, y, 0.2]), b = scr([x + w / 2, y, 0.2]), c = scr([x, y, -0.3]), d = scr([x, y, 0.7])
  const cx = (a[0] + b[0]) / 2, cy = (c[1] + d[1]) / 2
  return <g>
    <ellipse cx={cx} cy={cy} rx={(b[0] - a[0]) / 2} ry={Math.abs(c[1] - d[1]) / 2 + 6} fill={edge} stroke={INK} strokeWidth={3} />
    <ellipse cx={cx} cy={cy} rx={(b[0] - a[0]) / 2 - 14} ry={Math.abs(c[1] - d[1]) / 2 - 4} fill={col} />
  </g>
}
// # a floor lamp
export const FloorLamp: React.FC<{ x: number; y: number; on?: boolean }> = ({ x, y, on = true }) => {
  const b = scr([x, y, 0.95]), t = scr([x, y - 1.5, 0.95])
  return <g>
    {on && <ellipse cx={t[0]} cy={t[1] + 70} rx={110} ry={90} fill="#FFE8A8" opacity={0.16} />}
    <line x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke={INK} strokeWidth={6} />
    <ellipse cx={b[0]} cy={b[1]} rx={26} ry={7} fill="#3A3448" stroke={INK} strokeWidth={3} />
    <path d={`M${t[0] - 34} ${t[1] + 20} L${t[0] - 20} ${t[1] - 22} L${t[0] + 20} ${t[1] - 22} L${t[0] + 34} ${t[1] + 20} Z`} fill={on ? '#FFE2A0' : '#C8B898'} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
}
// # a potted plant on the floor
export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const q = scr([x, y, 0.95]); return <g transform={`translate(${q[0]} ${q[1]}) scale(${s})`}>
  {[-40, -12, 14, 38].map((a, k) => <ellipse key={k} cx={a * 0.7} cy={-96 - (k % 2) * 16} rx={16} ry={42} transform={`rotate(${a} ${a * 0.7} -96)`} fill="#4EA860" stroke={INK} strokeWidth={3.5} />)}
  <path d="M-30 -52 L30 -52 L22 0 L-22 0 Z" fill="#C8703A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
</g> }
// # a wall shelf with books, a trophy or a clock (dressing for a bare wall)
export const Shelf: React.FC<{ y: number; x0: number; x1: number; h: number; items?: ('books' | 'clock' | 'cup' | 'globe')[] }> = ({ y, x0, x1, h, items = ['books', 'clock'] }) => {
  const r = wallRect(x0, y + h, x1, y + h)
  const n = items.length, step = r.w / n
  return <g>
    {items.map((it, i) => { const cx = r.x + step * (i + 0.5); return <g key={i}>
      {it === 'books' && ['#E8473C', '#2B8FE0', '#F6C445', '#8A5AC8'].map((c, k) => <rect key={k} x={cx - 40 + k * 20} y={r.y - 52 + (k % 2) * 8} width={17} height={52 - (k % 2) * 8} rx={2} fill={c} stroke={INK} strokeWidth={2.5} />)}
      {it === 'clock' && <g><circle cx={cx} cy={r.y - 30} r={26} fill="#FFFBEE" stroke={INK} strokeWidth={4} /><line x1={cx} y1={r.y - 30} x2={cx} y2={r.y - 46} stroke={INK} strokeWidth={3.5} /><line x1={cx} y1={r.y - 30} x2={cx + 12} y2={r.y - 30} stroke="#D93A30" strokeWidth={3} /></g>}
      {it === 'cup' && <g><path d={`M${cx - 22} ${r.y - 50} L${cx + 22} ${r.y - 50} L${cx + 14} ${r.y - 18} L${cx - 14} ${r.y - 18} Z`} fill="#F6C445" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><rect x={cx - 14} y={r.y - 18} width={28} height={18} rx={3} fill="#8A5A2E" stroke={INK} strokeWidth={3} /></g>}
      {it === 'globe' && <g><circle cx={cx} cy={r.y - 36} r={24} fill="#5AB0E8" stroke={INK} strokeWidth={3.5} /><path d={`M${cx - 12} ${r.y - 48} q10 6 4 16 q-8 4 -2 12`} fill="#6CC47A" stroke={INK} strokeWidth={2} /><rect x={cx - 14} y={r.y - 10} width={28} height={10} fill="#8A5A2E" stroke={INK} strokeWidth={3} /></g>}
    </g> })}
    <rect x={r.x - 10} y={r.y} width={r.w + 20} height={14} rx={3} fill="#8A5A2E" stroke={INK} strokeWidth={3.5} />
  </g>
}
// # a speech bubble anchored to a point; pops in at a, out at b
export { Bubble, MoneyTag, Bill, Coin, LoopHud } from '../loopkit/lk'

// ------------------------------------------------------------ the takeaway card (2–3 big lines + CTA + small example note)
export const EndCard: React.FC<{ f: number; l1: string; l1b?: string; l2: string; l3?: string; note?: string }> = ({ f, l1, l1b, l2, l3, note }) => {
  if (f < T_CARD) return null
  const k = easeOut(span(f, T_CARD, T_CARD + 10)), b = easeOut(span(f, T_CARD + 20, T_CARD + 30)), cta = easeOut(span(f, T_CARD + 40, T_CARD + 50))
  const big = (t: string, y: number, col: string) => <text x={540} y={y} textAnchor="middle" fill={col} stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 68px "Inter"' }}>{t}</text>
  const y2 = l1b ? 990 : 900
  return <g>
    <rect width={1080} height={1920} fill="#120E18" opacity={0.8 * k} />
    <g opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>{big(l1, 760, '#FFFFFF')}{l1b && big(l1b, 846, '#FFFFFF')}</g>
    <g opacity={b} transform={`translate(0 ${(1 - b) * 30})`}>{big(l2, y2, '#F6C445')}{l3 && big(l3, y2 + 86, '#F6C445')}</g>
    <text x={540} y={1250} textAnchor="middle" fill="#CFC6DE" opacity={cta} style={{ font: '700 44px "Inter"' }}>Follow for more valuable insights.</text>
    {note && <text x={540} y={1330} textAnchor="middle" fill="#9A92AC" opacity={cta} style={{ font: '600 28px "Inter"' }}>{note}</text>}
  </g>
}

// ------------------------------------------------------------ the loop wrapper: scene (frozen after `freeze`),
// # takeaway card, then a cross-fade into frame 0 so the end meets the start
export const LoopFrame: React.FC<{ f: number; freeze: number; Scene: React.FC<{ f: number }>; card: React.ReactNode }> = ({ f, freeze, Scene, card }) => {
  const k = span(f, T_FADE, FRAMES - 1)
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <SafeZone><Scene f={Math.min(f, freeze)} /></SafeZone>
    {card}
    {k > 0 && <g opacity={easeInOut(k)}><SafeZone><Scene f={0} /></SafeZone></g>}
  </svg>
}
