// ============================================================
// LOOP SHORT KIT (2026-12-02): shared parts for the 3-floor cut-away loops
// ("Same Salary, Different Future" and "While They Slept"). Only generic
// building blocks live here (rooms, slabs, tags, coins, notes, a bed with a
// sleeper); every video still draws its own set and props.
// ============================================================
import React from 'react'
import { span, easeOut } from '../kit'
import { pj, Poly, Line, INK, LW, type Cam, type V } from '../pizzafilm/toon'
import { Cast } from '../story/kit'
import { type Pose } from '../../rig/pose'

export const ZF = -0.9, ZB = 1.2, XW = 2.2

export const world = (cam: Cam, castM = 1.6) => {
  const scr = (v: V) => { const q = pj(cam, v); return [q[0], q[1]] as [number, number] }
  const pxPerM = (z: number) => cam.f / (z - cam.z)
  const CS = (pxPerM(0.4) * castM) / 560
  const at = (x: number, y: number, z: number) => { const q = scr([x, y, z]); return { x: q[0], y: q[1], scale: CS * pxPerM(z) / pxPerM(0.4) } }
  const wallRect = (x0: number, y0: number, x1: number, y1: number, z = ZB - 0.01) => { const a = scr([x0, y0, z]), b = scr([x1, y1, z]); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] } }
  return { scr, pxPerM, CS, at, wallRect }
}

// # one cut-away room: back wall with vertical panels, a dado band, side walls, a floor
export const Room: React.FC<{ c: Cam; y: number; h: number; wall: string; wallS: string; wallD: string; floor: string; id: string; panels?: boolean }> = ({ c, y, h, wall, wallS, wallD, floor, id, panels = true }) => {
  const top = y - h + 0.2
  return <g>
    <Poly c={c} v={[[-XW, top, ZB], [XW, top, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wall} />
    {panels && Array.from({ length: 11 }, (_, k) => { const x = -XW + 0.2 + k * 0.4; return <Line key={id + k} c={c} a={[x, top, ZB]} b={[x, y - 0.5, ZB]} w={3} col={wallD} /> })}
    <Poly c={c} v={[[-XW, y - 0.5, ZB], [XW, y - 0.5, ZB], [XW, y, ZB], [-XW, y, ZB]]} fill={wallS} stroke={false} />
    <Line c={c} a={[-XW, y - 0.5, ZB]} b={[XW, y - 0.5, ZB]} w={4} />
    <Poly c={c} v={[[-XW, top, ZF], [-XW, top, ZB], [-XW, y, ZB], [-XW, y, ZF]]} fill={wallS} />
    <Poly c={c} v={[[XW, top, ZF], [XW, top, ZB], [XW, y, ZB], [XW, y, ZF]]} fill={wallS} />
    <Poly c={c} v={[[-XW, y, ZF], [XW, y, ZF], [XW, y, ZB], [-XW, y, ZB]]} fill={floor} />
    {Array.from({ length: 6 }, (_, k) => <Line key={id + 'f' + k} c={c} a={[-XW, y, ZF + k * 0.35]} b={[XW, y, ZF + k * 0.35]} w={2.5} col="#00000026" />)}
  </g>
}
// # the floor slab between rooms (front edge), with a coloured trim line
export const Slab: React.FC<{ c: Cam; y: number; trim?: string }> = ({ c, y, trim = '#5E5068' }) => (
  <g>
    <Poly c={c} v={[[-XW - 0.3, y - 0.2, ZF], [XW + 0.3, y - 0.2, ZF], [XW + 0.3, y + 0.03, ZF], [-XW - 0.3, y + 0.03, ZF]]} fill="#2E2838" />
    <Line c={c} a={[-XW - 0.3, y - 0.16, ZF]} b={[XW + 0.3, y - 0.16, ZF]} w={4} col={trim} />
  </g>
)
// # a hanging ceiling lamp with a soft pool of light
export const Lamp: React.FC<{ c: Cam; x: number; y: number; on?: number }> = ({ c, x, y, on = 1 }) => {
  const a = pj(c, [x, y, 0.6]), b = pj(c, [x, y + 0.35, 0.6])
  return <g>
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={4} />
    {on > 0 && <ellipse cx={b[0]} cy={b[1] + 70} rx={90} ry={70} fill="#FFE7A8" opacity={0.18 * on} />}
    <path d={`M${b[0] - 26} ${b[1] + 18} L${b[0] - 14} ${b[1]} L${b[0] + 14} ${b[1]} L${b[0] + 26} ${b[1] + 18} Z`} fill="#3A3448" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={b[0]} cy={b[1] + 20} r={7} fill={on > 0 ? '#FFE07A' : '#8A8494'} stroke={INK} strokeWidth={2.5} />
  </g>
}
// # a dark plate with a coloured title (the floor's name)
export const Plate: React.FC<{ x: number; y: number; text: string; col: string; fs?: number; anchor?: 'start' | 'middle'; big?: boolean }> = ({ x, y, text, col, fs = 34, anchor = 'start', big = false }) => {
  // # big (owner 2026-12-06, like the reference, NO black boxes): "90% · JOB ONLY" → a huge "90%", a clear gap,
  // # then "JOB ONLY" as plain white outlined text
  if (big) {
    const [pc, rest] = text.includes(' · ') ? text.split(' · ') : [text, '']
    const B = rest ? fs * 1.6 : fs
    const wB = [...pc].reduce((w, ch) => w + (ch === '%' ? 0.95 : /[0-9]/.test(ch) ? 0.68 : 0.72), 0) * B + 12   // # Inter 900 + stroke
    return <g>
      <text x={x} y={y + B * 0.34} fill={col} stroke={INK} strokeWidth={9} paintOrder="stroke" style={{ font: `900 ${B}px "Inter"` }}>{pc}</text>
      {rest && <text x={x + wB + 26} y={y + fs * 0.34} fill="#FFFFFF" stroke={INK} strokeWidth={7} paintOrder="stroke" style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 1 }}>{rest}</text>}
    </g>
  }
  const w = text.length * fs * 0.66 + 34, x0 = anchor === 'start' ? x : x - w / 2
  return <g>
    <rect x={x0} y={y - fs * 0.85} width={w} height={fs * 1.6} rx={10} fill="#1C1626" stroke={INK} strokeWidth={4} opacity={0.92} />
    <text x={x0 + w / 2} y={y + fs * 0.28} textAnchor="middle" fill={col} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 2 }}>{text}</text>
  </g>
}
// # a pop-up money tag (+$3,000 green / −$15 red) that rises and fades
export const MoneyTag: React.FC<{ f: number; a: number; x: number; y: number; text: string; good?: boolean; life?: number; fs?: number }> = ({ f, a, x, y, text, good = false, life = 34, fs = 38 }) => {
  if (f < a || f > a + life) return null
  const u = span(f, a, a + life), k = easeOut(span(f, a, a + 6))
  const w = text.length * fs * 0.6 + 30
  return <g transform={`translate(${x} ${y - u * 50}) scale(${0.6 + 0.4 * k})`} opacity={1 - span(u, 0.7, 1)}>
    <rect x={-w / 2} y={-fs * 0.8} width={w} height={fs * 1.5} rx={10} fill={good ? '#173A24' : '#3A1620'} stroke={good ? '#57D27A' : '#FF5A6E'} strokeWidth={3.5} />
    <text x={0} y={fs * 0.33} textAnchor="middle" fill={good ? '#7CFF9E' : '#FF8A96'} style={{ font: `900 ${fs}px "Inter"` }}>{text}</text>
  </g>
}
// # a speech bubble that pops in
export const Bubble: React.FC<{ f: number; a: number; b: number; x: number; y: number; text: string; jig?: number; fs?: number }> = ({ f, a, b, x, y, text, jig = 0, fs = 40 }) => {
  if (f < a || f > b + 8) return null
  const t = span(f, a, a + 8)
  const k = (t < 1 ? 0.4 + 0.75 * easeOut(t) - 0.15 * Math.sin(Math.PI * t) : 1) * (1 - span(f, b, b + 8))
  const w = text.length * fs * 0.62 + 46, h = fs + 32, j = Math.sin(f * 0.9 + jig) * 3
  return <g transform={`translate(${x} ${y + j}) scale(${k}) rotate(${-4 + jig})`}>
    <path d={`M${-w * 0.2 - 14} ${h / 2 - 4} L${-w * 0.2 - 30} ${h / 2 + 26} L${-w * 0.2 + 12} ${h / 2 - 4} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#FFFFFF" stroke={INK} strokeWidth={LW} />
    <rect x={-w * 0.2 - 12} y={h / 2 - 10} width={26} height={12} fill="#FFFFFF" />
    <text x={0} y={fs * 0.35} textAnchor="middle" fill={INK} style={{ font: `900 ${fs}px "Inter"`, letterSpacing: 1 }}>{text}</text>
  </g>
}
// # a gold coin (tilt squashes it like a spinning coin)
export const Coin: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.2, Math.abs(tilt))} ${s})`}>
    <circle r={18} fill="#F6C445" stroke={INK} strokeWidth={3.5} />
    <circle r={11.5} fill="none" stroke="#D99A1E" strokeWidth={3} />
    <text y={6.5} textAnchor="middle" fill="#D99A1E" style={{ font: '900 17px "Inter"' }}>$</text>
  </g>
)
// # a green banknote
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-40} y={-19} width={80} height={38} rx={4} fill="#9FDB95" stroke={INK} strokeWidth={3} />
    <rect x={-33} y={-13} width={66} height={26} rx={3} fill="none" stroke="#62B36C" strokeWidth={2} />
    <circle r={10} fill="#E2F6DA" stroke="#2E6B3A" strokeWidth={2} />
    <text y={5} textAnchor="middle" fill="#2E6B3A" style={{ font: '900 14px "Inter"' }}>$</text>
  </g>
)
// # a bed seen from the front; a sleeper lies in it (our cast, turned on their side with the head on the pillow)
export const Bed: React.FC<{ c: Cam; x: number; y: number; z: number; w?: number; sheet: string; frame?: string; who?: string; pose?: Pose; f: number; scale: number; seed?: number; glow?: string }> = ({ c, x, y, z, w = 1.5, sheet, frame = '#5A3A28', who, pose, f, scale, seed = 1, glow }) => {
  const L = pj(c, [x - w / 2, y, z]), R = pj(c, [x + w / 2, y, z]), top = pj(c, [x, y - 0.5, z])
  const bw = R[0] - L[0], my = top[1]
  const breathe = Math.sin(f * 0.12 + seed) * 3
  return <g>
    {/* # headboard on the left */}
    <rect x={L[0] - 16} y={my - 80} width={28} height={L[1] - my + 80} rx={8} fill={frame} stroke={INK} strokeWidth={LW} />
    {/* # mattress, pillow, blanket over the body */}
    <rect x={L[0]} y={my} width={bw} height={(L[1] - my) * 0.55} rx={10} fill="#F4F0E6" stroke={INK} strokeWidth={LW} />
    <ellipse cx={L[0] + 56} cy={my - 8} rx={52} ry={22} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {/* # the sleeper: rotated so the head is on the pillow, feet to the right */}
    {who && pose && <g transform={`translate(${R[0] - 24} ${my - 26}) rotate(-90)`}>
      <Cast who={who} pose={pose} at={{ x: 0, y: 0, scale: scale * 0.84 }} f={f} seed={seed} shadow={false} />
    </g>}
    {glow && <ellipse cx={L[0] + 70} cy={my - 20} rx={70} ry={50} fill={glow} opacity={0.35 + 0.1 * Math.sin(f * 0.5)} />}
    <path d={`M${L[0] + bw * 0.22} ${my - 34 + breathe * 0.3} Q${L[0] + bw * 0.55} ${my - 96 - breathe} ${L[0] + bw * 1.0} ${my - 50} L${L[0] + bw} ${my + (L[1] - my) * 0.5} L${L[0] + bw * 0.22} ${my + (L[1] - my) * 0.5} Z`} fill={sheet} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <rect x={L[0]} y={my + (L[1] - my) * 0.5} width={bw} height={(L[1] - my) * 0.5} rx={6} fill={frame} stroke={INK} strokeWidth={LW} />
    <rect x={R[0] - 14} y={my - 30} width={22} height={R[1] - my + 30} rx={6} fill={frame} stroke={INK} strokeWidth={LW} />
  </g>
}

// ------------------------------------------------------------ mobile safe zone (owner 2026-12-06)
// # Shorts / Reels / TikTok cover the top ≈ 200 px (search, status bar) and the bottom ≈ 400 px
// # (caption, title, music line), plus the like / comment buttons on the right edge.
// # A loop scene is drawn on the full 1080 × 1920 page: header band 0…250, building to ≈ y 1640.
// # SafeZone shrinks it to 86 % and moves it down, so the header text sits at y ≈ 200…330 and the
// # last floor ends at y ≈ 1560. The margins repeat the scene's own colours (header band, gold rule,
// # dark ground), so it does not look like a boxed picture.
export const SAFE_S = 1, SAFE_X = 0, SAFE_Y = 38   // # owner 2026-12-06 19:10: reference layout — building from y ≈ 300, ceiling + lamps above
export const SafeZone: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect width={1080} height={1920} fill="#1A1622" />                                {/* # dark ground */}
    <g transform={`translate(${SAFE_X} ${SAFE_Y}) scale(${SAFE_S})`}>{children}</g>
    {[170, 910].map((x) => <g key={x}>                                               {/* # two pendant lamps (the YEAR tag hangs in the middle) */}
      <ellipse cx={x} cy={210} rx={150} ry={60} fill="#FFE8A8" opacity={0.08} />
      <line x1={x} y1={0} x2={x} y2={150} stroke={INK} strokeWidth={5} />
      <path d={`M${x - 46} 196 Q${x} 128 ${x + 46} 196 Z`} fill="#3A3448" stroke={INK} strokeWidth={5} />
      <ellipse cx={x} cy={198} rx={22} ry={9} fill="#FFE8A8" />
    </g>)}
  </g>
)

// # the loop's on-screen words (scene coords; drawn inside SafeZone): a title card in the top floor for the
// # first second, then a small YEAR pill hanging under the ceiling (like the reference's "YEAR 2" tag)
export const LoopHud: React.FC<{ l1: string; l2: string; titleK: number; yr: number; ny: number; pop: number; sub?: string; pill?: string }> = ({ l1, l2, titleK, yr, ny, pop, sub, pill }) => {
  const label = pill ?? (yr >= 1 ? `YEAR ${yr}` : '')
  const w = label.length * 30 + 60
  return <g>
    {label && titleK === 0 && <g transform={`translate(540 214) scale(${pop})`}>
      <rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill="#F6C445" stroke={INK} strokeWidth={5} />
      <text x={0} y={16} textAnchor="middle" fill="#1C1626" style={{ font: '900 46px "Inter"', letterSpacing: 2 }}>{label}</text>
      {!pill && Array.from({ length: ny }, (_, j) => <circle key={j} cx={(j - (ny - 1) / 2) * 26} cy={54} r={7} fill={j < yr ? '#F6C445' : '#3A3448'} stroke={INK} strokeWidth={3} />)}
      {sub && <text x={0} y={-50} textAnchor="middle" fill="#E8E0F4" stroke={INK} strokeWidth={6} paintOrder="stroke" style={{ font: '900 28px "Inter"', letterSpacing: 2 }}>{sub}</text>}
    </g>}
    {titleK > 0 && <g>
      {/* # no box: big outlined words over the top floor */}
      <text x={540} y={430} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={12} paintOrder="stroke" style={{ font: '900 80px "Inter"' }}>{l1}</text>
      <text x={540} y={525} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={12} paintOrder="stroke" style={{ font: '900 80px "Inter"' }}>{l2}</text>
    </g>}
  </g>
}
