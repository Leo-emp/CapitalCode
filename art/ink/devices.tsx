// ============================================================
// INK DEVICES — reusable story devices from the ref5 study (NOTES.md §3, §5):
// phone app screen (POV), confetti + money rain, an isometric grid of units that
// grows (the "scale up" moment), bunting row, sign post. Pure functions of the frame.
// ============================================================
import React from 'react'
import { INK, C, RED, ink, hash, clamp01, lerp, popS } from './kit'
import { Bill } from './props'

// ------------------------------------------------------------ phone with an app screen (children = the screen content, 300×560 box)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; title?: string }> = ({ x, y, s = 1, r = 0, children, title = 'App' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-330} width={340} height={660} rx={46} fill="#23262E" {...ink()} />
    <rect x={-150} y={-300} width={300} height={600} rx={30} fill="#FFFFFF" />
    <rect x={-44} y={-296} width={88} height={22} rx={11} fill="#23262E" />
    <text x={-120} y={-244} fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 26 }}>{title}</text>
    <rect x={64} y={-266} width={68} height={28} rx={14} fill="#5DBB63" />
    <text x={98} y={-246} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 17 }}>● LIVE</text>
    <g transform="translate(0 0)">{children}</g>
    <path d="M100 -300 L150 -250 V-170 L40 -300Z" fill="#FFFFFF" opacity={0.18} />
  </g>
)
// # a screen row: label + value (used inside Phone)
export const AppRow: React.FC<{ y: number; label: string; value: string; k?: number; col?: string }> = ({ y, label, value, k = 1, col = INK }) => k <= 0 ? null : (
  <g opacity={clamp01(k)} transform={`translate(0 ${y + (1 - clamp01(k)) * 20})`}>
    <rect x={-130} y={-30} width={260} height={60} rx={14} fill="#F2F1EC" />
    <text x={-112} y={8} fill="#6B6A64" style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 20 }}>{label}</text>
    <text x={112} y={9} textAnchor="end" fill={col} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 24 }}>{value}</text>
  </g>
)
// # POV hand holding a phone from the bottom (one arm)
export const PhoneHand: React.FC<{ x: number; y: number; sleeve?: string; skin?: string; children?: React.ReactNode }> = ({ x, y, sleeve = C.gold, skin = '#F6D3B3', children }) => (
  <g>
    <path d={`M${x + 260} 2000 L${x + 40} ${y + 240}`} stroke={INK} strokeWidth={130} strokeLinecap="round" />
    <path d={`M${x + 260} 2000 L${x + 40} ${y + 240}`} stroke={skin} strokeWidth={120} strokeLinecap="round" />
    <path d={`M${x + 320} 2000 L${x + 170} ${y + 560}`} stroke={INK} strokeWidth={170} strokeLinecap="round" />
    <path d={`M${x + 320} 2000 L${x + 170} ${y + 560}`} stroke={sleeve} strokeWidth={160} strokeLinecap="round" />
    {children}
    {/* # thumb + fingers wrapping the phone edges */}
    <ellipse cx={x + 150} cy={y + 170} rx={30} ry={60} fill={skin} {...ink()} transform={`rotate(-30 ${x + 150} ${y + 170})`} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={x - 160} cy={y + 60 + i * 70} rx={30} ry={24} fill={skin} {...ink(4)} />)}
  </g>
)

// ------------------------------------------------------------ confetti + money rain (start at frame `at`)
export const Confetti: React.FC<{ f: number; at: number; x?: number; w?: number; top?: number; n?: number }> = ({ f, at, x = 540, w = 1000, top = 300, n = 60 }) => {
  if (f < at) return null
  return <g>{Array.from({ length: n }, (_, i) => {
    const t = (f - at - (i % 12)) / 60
    if (t < 0) return null
    const px = x - w / 2 + hash(i) * w + Math.sin(t * 6 + i) * 30, py = top + t * (900 + hash(i + 3) * 500)
    const col = [RED, C.gold, '#5E8BEA', C.money, '#F29AC2'][i % 5]
    return <rect key={i} x={px} y={py} width={18} height={10} fill={col} stroke={INK} strokeWidth={2} transform={`rotate(${t * 400 + i * 40} ${px} ${py})`} />
  })}</g>
}
export const MoneyRain: React.FC<{ f: number; at: number; x?: number; w?: number; top?: number; bottom?: number; n?: number; s?: number }> = ({ f, at, x = 540, w = 800, top = 400, bottom = 1600, n = 16, s = 0.7 }) => {
  if (f < at) return null
  return <g>{Array.from({ length: n }, (_, i) => {
    const t = (f - at - i * 3) / 45
    return t > 0 && t < 1.5 ? <Bill key={i} x={x - w / 2 + hash(i) * w} y={lerp(top, bottom, Math.min(1, t))} r={Math.sin(t * 6 + i) * 40} s={s} /> : null
  })}</g>
}

// ------------------------------------------------------------ isometric grid of units (storage boxes, parking bays, machines…)
// # cols × rows laid out on a slanted plot; `count` = how many have arrived (they drop in, in order, with a bounce)
// # cell(i, x, y) draws one unit standing at (x, y) — so any business can reuse the grid
export const IsoGrid: React.FC<{
  x: number; y: number; cols: number; rows: number; dx?: number; dy?: number; skew?: number; count: number
  f: number; at: number; every?: number; cell: (i: number, x: number, y: number) => React.ReactNode
}> = ({ x, y, cols, rows, dx = 110, dy = 90, skew = 40, count, f, at, every = 2, cell }) => {
  const out: React.ReactNode[] = []
  // # back rows first so nearer units overlap them
  for (let r = rows - 1; r >= 0; r--) for (let c = 0; c < cols; c++) {
    const i = (rows - 1 - r) * cols + c
    if (i >= count) continue
    const t = clamp01((f - at - i * every) / 10)
    if (t <= 0) continue
    const drop = (1 - t) * -260, bounce = t >= 1 ? 0 : Math.sin(t * Math.PI) * -12
    const ux = x + c * dx + r * skew, uy = y - r * dy + drop + bounce
    out.push(<g key={i}>{cell(i, ux, uy)}</g>)
  }
  return <g>{out}</g>
}
// # a bunting row between two points (sways)
export const Bunting: React.FC<{ x1: number; x2: number; y: number; f: number; sag?: number }> = ({ x1, x2, y, f, sag = 50 }) => {
  const n = Math.max(4, Math.round((x2 - x1) / 70))
  return <g>
    <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2 + Math.sin(f / 9) * 8} ${x2} ${y}`} fill="none" stroke={INK} strokeWidth={4} />
    {Array.from({ length: n + 1 }, (_, i) => { const t = i / n, bx = lerp(x1, x2, t), by = y + 4 * t * (1 - t) * (sag + Math.sin(f / 9) * 4)
      return <path key={i} d={`M${bx - 20} ${by} L${bx + 20} ${by} L${bx} ${by + 42}Z`} fill={[RED, C.gold, '#5E8BEA', C.money][i % 4]} {...ink(3)} transform={`rotate(${Math.sin(f / 7 + i) * 6} ${bx} ${by})`} /> })}
  </g>
}
// # a sign on a post (pops in), e.g. "EVENT PARKING $40"
export const PostSign: React.FC<{ x: number; y: number; k: number; lines: string[]; col?: string; w?: number }> = ({ x, y, k, lines, col = '#FFFFFF', w = 360 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-10} y={-420} width={20} height={420} fill={C.grey} {...ink(4)} />
    <rect x={-w / 2} y={-420 - lines.length * 70} width={w} height={lines.length * 70 + 30} rx={14} fill={col} {...ink()} />
    {lines.map((l, i) => <text key={i} x={0} y={-420 - lines.length * 70 + 70 + i * 70} textAnchor="middle" fill={i === lines.length - 1 && lines.length > 1 ? RED : INK} style={{ fontFamily: 'Anton', fontSize: 58, letterSpacing: 2 }}>{l}</text>)}
  </g>
)
export { popS }
