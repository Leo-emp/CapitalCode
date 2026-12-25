// ============================================================
// "Why Being Poor Is Expensive" (ink, 2026-12-22) — sets + props drawn fresh for this video.
// Owner: "fully details dense, rich and polished scenes, no pile ups" → every set is a full real place, layered
// back → middle → front, and every story object has its own clear spot (nothing stacked over anything else).
// Colour code all video long: YOU = blue hero + RED tags, the person WITH SAVINGS = green (roomie) + GREEN tags.
// ============================================================
import React from 'react'
import { INK, C, RED, ink, ht, hash, lerp, clamp01, popS } from '../kit'
import { Cloud, Tree } from '../props'

export const GREEN = '#2E9A4E', BLUE = '#2B6FD6', GOLD = '#F2B33D', TEAL = '#4FA79B', NIGHT = '#26305A'
export const FEET = 1590
export const T = (x: number, y: number, txt: string, size: number, col = INK, anchor: 'start' | 'middle' | 'end' = 'middle', font = 'Anton') =>
  <text x={x} y={y} textAnchor={anchor} fill={col} style={{ fontFamily: font, fontSize: size, fontWeight: font === 'Manrope' ? 800 : undefined }}>{txt}</text>
const many = (n: number) => Array.from({ length: n }, (_, i) => i)

// ============================================================ surfaces
// # wall with a fine pattern + shaded right side
export const Wall: React.FC<{ c: string; c2: string; kind?: 'stripe' | 'tile' | 'brick' | 'panel'; y1?: number }> = ({ c, c2, kind = 'stripe', y1 = FEET }) => <g>
  <rect x={-300} y={0} width={1700} height={y1} fill={c} />
  {kind === 'stripe' && many(18).map((i) => <rect key={i} x={-300 + i * 100} y={0} width={44} height={y1} fill={c2} />)}
  {kind === 'tile' && <g>{many(24).map((i) => <path key={i} d={`M-300 ${i * 70} H1400`} stroke={c2} strokeWidth={4} />)}{many(25).map((i) => <path key={i} d={`M${-300 + i * 70} 0 V${y1}`} stroke={c2} strokeWidth={4} />)}</g>}
  {kind === 'brick' && many(34).map((r) => <g key={r}><path d={`M-300 ${r * 48} H1400`} stroke={c2} strokeWidth={4} />{many(18).map((i) => <path key={i} d={`M${-300 + i * 100 + (r % 2) * 50} ${r * 48} v48`} stroke={c2} strokeWidth={4} />)}</g>)}
  {kind === 'panel' && many(9).map((i) => <rect key={i} x={-290 + i * 190} y={1180} width={160} height={y1 - 1220} rx={6} fill={c2} {...ink(3)} />)}
  <rect x={860} y={0} width={540} height={y1} {...ht(0.07)} />
</g>
// # perspective floor with seams, skirting and a halftone front edge so the bottom of the frame is never empty
export const Floor: React.FC<{ c: string; c2: string; y?: number; check?: boolean; skirt?: string }> = ({ c, c2, y = FEET - 40, check, skirt = '#FFFFFF' }) => <g>
  <rect x={-300} y={y - 26} width={1700} height={26} fill={skirt} {...ink(4)} />
  <rect x={-300} y={y} width={1700} height={700} fill={c} {...ink(4)} />
  {check && many(5).map((r) => { const a = [0, 50, 120, 215, 340, 500], y0 = y + a[r], y2 = y + a[r + 1]
    return many(16).map((i) => (i + r) % 2 ? null : <path key={`${r}${i}`} d={`M${540 + (i - 8) * (130 + a[r] * 0.35)} ${y0} H${540 + (i - 7) * (130 + a[r] * 0.35)} L${540 + (i - 7) * (130 + a[r + 1] * 0.35)} ${y2} H${540 + (i - 8) * (130 + a[r + 1] * 0.35)}Z`} fill={c2} />) })}
  {!check && <g>{many(15).map((i) => <path key={i} d={`M${540 + (i - 7) * 130} ${y} L${540 + (i - 7) * 230} 2200`} stroke={c2} strokeWidth={4} />)}
    {[60, 145, 260, 410].map((d, r) => <path key={d} d={`M-300 ${y + d} H1400`} stroke={c2} strokeWidth={r === 3 ? 6 : 4} opacity={0.7} />)}</g>}
  <rect x={-300} y={y + 230} width={1700} height={470} {...ht(0.09)} />
</g>
export const Lamp: React.FC<{ x: number; y: number; c?: string; glow?: string }> = ({ x, y, c = GOLD, glow = '#FFF1B8' }) => <g>
  <path d={`M${x} 0 V${y - 50}`} stroke={INK} strokeWidth={5} />
  <path d={`M${x - 66} ${y + 8} L${x - 190} ${y + 420} H${x + 190} L${x + 66} ${y + 8}Z`} fill={glow} opacity={0.28} />
  <path d={`M${x - 74} ${y + 8} Q${x - 60} ${y - 58} ${x} ${y - 58} Q${x + 60} ${y - 58} ${x + 74} ${y + 8}Z`} fill={c} {...ink(4)} />
  <path d={`M${x - 46} ${y - 14} Q${x - 36} ${y - 42} ${x - 10} ${y - 44}`} stroke="#FFFFFF" strokeWidth={7} opacity={0.7} fill="none" strokeLinecap="round" />
  <ellipse cx={x} cy={y + 10} rx={34} ry={12} fill="#FFF6D0" {...ink(3)} />
</g>
export const Plant: React.FC<{ x: number; y: number; s?: number; c?: string; f?: number }> = ({ x, y, s = 1, c = C.brick, f = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={4} rx={70} ry={12} fill={INK} opacity={0.16} />
  {[-52, -28, 0, 28, 52].map((a, i) => <g key={a} transform={`rotate(${a + Math.sin(f / 24 + i) * 2} 0 -90)`}><path d="M0 -90 Q-34 -170 0 -260 Q34 -170 0 -90Z" fill={i % 2 ? C.grass2 : C.grassD} {...ink(4)} /><path d="M0 -100 V-226" stroke={INK} strokeWidth={2} opacity={0.4} /></g>)}
  <path d="M-52 -96 H52 L40 0 H-40Z" fill={c} {...ink(4)} /><path d="M14 -90 H50 L39 -2 H12Z" {...ht(0.18)} /><rect x={-60} y={-112} width={120} height={24} rx={6} fill={c} {...ink(4)} />
</g>
export const Frame: React.FC<{ x: number; y: number; w?: number; h?: number; kind?: number; r?: number }> = ({ x, y, w = 150, h = 120, kind = 0, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}>
  <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.woodD} {...ink(4)} /><rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} fill={kind === 1 ? '#FCE3C0' : '#DDF0F6'} {...ink(3)} />
  {kind === 0 && <g><circle cx={w * 0.16} cy={-h * 0.14} r={12} fill={GOLD} /><path d={`M${-w / 2 + 16} ${h / 2 - 16} L${-w * 0.14} ${-h * 0.06} L${w * 0.06} ${h * 0.18} L${w * 0.2} ${h * 0.04} L${w / 2 - 16} ${h / 2 - 16}Z`} fill={C.grassD} /></g>}
  {kind === 1 && <g><circle cx={-16} cy={-6} r={15} fill={BLUE} {...ink(2)} /><circle cx={18} cy={-10} r={15} fill={GREEN} {...ink(2)} /><path d={`M${-w * 0.3} ${h / 2 - 15} Q${-w * 0.28} 6 -16 8 Q${-2} 10 0 26 Q2 4 18 4 Q${w * 0.3} 6 ${w * 0.3} ${h / 2 - 15}Z`} fill={RED} {...ink(2)} /></g>}
</g>
// # window with curtains and a small city / rain outside
export const Win: React.FC<{ x: number; y: number; w?: number; h?: number; sky?: string; cur?: string; rain?: boolean; f?: number }> = ({ x, y, w = 300, h = 330, sky = '#CFE8F2', cur = '#E98B6B', rain, f = 0 }) => <g transform={`translate(${x} ${y})`}>
  <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} fill="#FFFFFF" {...ink(5)} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={sky} {...ink(3)} />
  {many(6).map((i) => { const bh = h * (0.28 + hash(i + 3) * 0.34); return <g key={i}><rect x={-w / 2 + i * (w / 6)} y={h / 2 - bh} width={w / 6} height={bh} fill={i % 2 ? '#9DB9CC' : '#B4CBDA'} stroke={INK} strokeWidth={2} />{many(3).map((k) => <rect key={k} x={-w / 2 + i * (w / 6) + 10} y={h / 2 - bh + 12 + k * 28} width={w / 6 - 20} height={14} fill="#FFF1B8" />)}</g> })}
  {rain && many(14).map((i) => <path key={i} d={`M${-w / 2 + 12 + hash(i) * (w - 24)} ${-h / 2 + ((f * 13 + i * 61) % (h - 30))} l-6 24`} stroke="#5F87AE" strokeWidth={4} strokeLinecap="round" />)}
  <path d={`M0 ${-h / 2} V${h / 2} M${-w / 2} 0 H${w / 2}`} stroke="#FFFFFF" strokeWidth={12} /><path d={`M-6 ${-h / 2} V${h / 2} M6 ${-h / 2} V${h / 2}`} stroke={INK} strokeWidth={2.5} />
  {[-1, 1].map((sd) => <g key={sd} transform={`scale(${sd} 1)`}><path d={`M${w / 2 + 34} ${-h / 2 - 30} H${w / 2 - 50} Q${w / 2 - 34} 0 ${w / 2 - 4} ${h * 0.2} Q${w / 2 - 20} ${h * 0.4} ${w / 2 - 8} ${h / 2 + 30} H${w / 2 + 34}Z`} fill={cur} {...ink(4)} /><path d={`M${w / 2 + 14} ${-h / 2 - 20} V${h / 2 + 24}`} stroke={INK} strokeWidth={3} opacity={0.3} /></g>)}
  <rect x={-w / 2 - 54} y={-h / 2 - 44} width={w + 108} height={18} rx={9} fill={C.woodD} {...ink(4)} /><rect x={-w / 2 - 30} y={h / 2 + 14} width={w + 60} height={20} fill="#FFFFFF" {...ink(4)} />
</g>
export const WallClock: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 56, t }) => <g transform={`translate(${x} ${y})`}>
  <circle r={r} fill="#FFFFFF" {...ink(6)} />{many(12).map((i) => <rect key={i} x={-2.5} y={-r + 8} width={5} height={i % 3 ? 7 : 13} fill={INK} transform={`rotate(${i * 30})`} />)}
  <path d={`M0 0 V${-r * 0.7}`} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 6})`} /><path d={`M0 0 V${-r * 0.45}`} stroke={RED} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t / 2 + 40})`} /></g>

// ============================================================ shop goods
const PC = ['#E8553A', '#F2B33D', '#5FBF6A', '#8E7BD0', '#3E9BDD', '#F29A9A', '#4FA79B', '#F4D9A6']
// # one product standing on y (0 box, 1 can, 2 bottle, 3 jar, 4 bag)
export const Prod: React.FC<{ x: number; y: number; k: number; c: string; s?: number }> = ({ x, y, k, c, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {k === 0 && <g><rect x={-24} y={-92} width={48} height={92} rx={3} fill={c} {...ink(3)} /><circle cx={-2} cy={-54} r={14} fill="#FFFFFF" /><rect x={-16} y={-28} width={32} height={8} fill="#FFFFFF" opacity={0.8} /><rect x={10} y={-90} width={14} height={88} {...ht(0.2)} /></g>}
  {k === 1 && <g><rect x={-24} y={-64} width={48} height={64} rx={5} fill="#D7DCE2" {...ink(3)} /><rect x={-24} y={-52} width={48} height={38} fill={c} {...ink(2)} /><circle cy={-33} r={9} fill="#FFFFFF" /><rect x={10} y={-62} width={14} height={60} {...ht(0.2)} /></g>}
  {k === 2 && <g><path d="M-19 0 V-62 Q-19 -76 -8 -80 V-98 H8 V-80 Q19 -76 19 -62 V0Z" fill={c} {...ink(3)} /><rect x={-10} y={-108} width={20} height={14} rx={3} fill="#FFFFFF" {...ink(3)} /><rect x={-19} y={-48} width={38} height={26} fill="#FFFFFF" {...ink(2)} /></g>}
  {k === 3 && <g><rect x={-23} y={-58} width={46} height={58} rx={9} fill={c} {...ink(3)} /><rect x={-25} y={-72} width={50} height={16} rx={4} fill="#FFFFFF" {...ink(3)} /><rect x={-15} y={-42} width={30} height={22} rx={3} fill="#FFF6DE" /></g>}
  {k === 4 && <g><path d="M-28 0 Q-34 -44 -24 -84 L-28 -96 H28 L24 -84 Q34 -44 28 0Z" fill={c} {...ink(3)} /><path d="M-24 -84 H24" stroke={INK} strokeWidth={3} /><ellipse cy={-42} rx={15} ry={18} fill="#FFFFFF" opacity={0.9} /></g>}
</g>
// # a full shelf unit: back panel, boards with price strips, tidy facings (two of each product side by side)
export const Shelves: React.FC<{ x: number; y: number; w: number; rows: number; rh?: number; seed?: number; c?: string; back?: string }> = ({ x, y, w, rows, rh = 146, seed = 0, c = C.wood, back = '#F7EBD2' }) => <g>
  <rect x={x} y={y} width={w} height={rows * rh + 16} fill={back} {...ink(5)} />
  {many(rows).map((r) => { const n = Math.floor((w - 30) / 62), by = y + (r + 1) * rh
    return <g key={r}><rect x={x} y={by - rh + 16} width={w} height={22} {...ht(0.16)} />
      {many(n).map((i) => { const g = Math.floor(i / 2) + r * 7 + seed; return <Prod key={i} x={x + 15 + (w - 30) * (i + 0.5) / n} y={by} k={Math.floor(hash(g) * 5)} c={PC[Math.floor(hash(g + 31) * PC.length)]} /> })}
      <rect x={x - 6} y={by} width={w + 12} height={18} fill={c} {...ink(4)} />
      {many(Math.floor(n / 2)).map((i) => <rect key={i} x={x + 30 + i * ((w - 30) / Math.floor(n / 2))} y={by + 2} width={44} height={13} rx={2} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}</g> })}
  <rect x={x + w - 26} y={y} width={26} height={rows * rh + 16} {...ht(0.14)} />
</g>
// # food sack (rice). big = 10 LB, small = 1 LB
export const Sack: React.FC<{ x: number; y: number; s?: number; big?: boolean; r?: number }> = ({ x, y, s = 1, big = true, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <path d="M-92 0 Q-112 -120 -90 -226 L-98 -262 Q0 -242 98 -262 L90 -226 Q112 -120 92 0 Q0 12 -92 0Z" fill="#F8EFD8" {...ink(5)} />
  <path d="M-90 -226 Q0 -210 90 -226" stroke={INK} strokeWidth={4} fill="none" strokeDasharray="10 8" />
  <path d="M-102 -168 Q0 -150 102 -168 L103 -70 Q0 -54 -103 -70Z" fill={big ? GREEN : RED} {...ink(4)} />
  {T(0, -88, 'RICE', 66, '#FFFFFF')}{T(0, -24, big ? '10 LB' : '1 LB', 36)}
  <path d="M46 -250 Q74 -120 58 2 L92 0 Q112 -120 90 -226 L98 -262Z" {...ht(0.14)} /><path d="M-76 -196 Q-88 -120 -78 -40" stroke="#FFFFFF" strokeWidth={9} opacity={0.8} fill="none" strokeLinecap="round" />
</g>
// # hanging / shelf price tag with 1–2 lines
export const Tag: React.FC<{ x: number; y: number; k: number; a: string; b?: string; col?: string; s?: number; r?: number }> = ({ x, y, k, a, b, col = GREEN, s = 1, r = -3 }) => { if (k <= 0) return null
  const w = Math.max(a.length * 34, (b?.length ?? 0) * 19) + 64, h = b ? 136 : 92
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k * s})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={16} fill={INK} opacity={0.22} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={col} {...ink(5)} /><rect x={-w / 2 + 9} y={-h / 2 + 9} width={w - 18} height={h - 18} rx={9} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.75} />
    {T(0, b ? 8 : 24, a, 66, '#FFFFFF')}{b && T(0, 48, b, 32, '#FFFFFF')}
  </g> }
// # small paper note "EXAMPLE" (illustrative numbers are marked)
export const Ex: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-72} y={-24} width={144} height={46} rx={8} fill="#FFFFFF" {...ink(3)} />{T(0, 10, 'EXAMPLE', 28, '#6B6A64')}</g>
// # glass savings jar; fill 0..1 (level only, coins never heap outside)
export const Jar: React.FC<{ x: number; y: number; s?: number; label?: string; fill: number }> = ({ x, y, s = 1, label = 'SAVINGS', fill }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={4} rx={100} ry={12} fill={INK} opacity={0.16} /><path d="M-82 -200 H82 Q96 -180 96 -160 V-18 Q96 0 78 0 H-78 Q-96 0 -96 -18 V-160 Q-96 -180 -82 -200Z" fill="#E4F4FA" {...ink(5)} />
  {fill > 0.02 && <g><rect x={-90} y={-8 - 160 * fill} width={180} height={160 * fill + 2} rx={8} fill={C.money} stroke={C.moneyD} strokeWidth={4} />{many(Math.floor(fill * 6)).map((i) => <path key={i} d={`M-84 ${-30 - i * 26} H84`} stroke={C.moneyD} strokeWidth={4} />)}</g>}
  <rect x={-72} y={-126} width={144} height={54} rx={8} fill="#FFFFFF" {...ink(4)} />{T(0, -86, label, label.length > 8 ? 25 : 34)}
  <path d="M-78 -176 V-30" stroke="#FFFFFF" strokeWidth={9} opacity={0.8} strokeLinecap="round" /><rect x={-88} y={-226} width={176} height={30} rx={8} fill={GOLD} {...ink(4)} />
</g>
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 28, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r} fill={GOLD} {...ink(4)} /><circle r={r * 0.68} fill="none" stroke={C.goldD} strokeWidth={3} />{T(0, r * 0.36, '$', r, C.goldD)}</g>

// ============================================================ cars
// # your old hatchback, side view. hood 0..1 opens, wheel 0..1 front wheel off, tape = quick patch
export const MyCar: React.FC<{ x: number; y: number; s?: number; spin?: number; hood?: number; tape?: boolean; off?: number; c?: string; patch?: boolean }> = ({ x, y, s = 1, spin = 0, hood = 0, tape, off = 0, c = '#E9A23B', patch = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-290 -54 V-130 Q-286 -160 -250 -164 L-190 -250 Q-180 -264 -160 -264 H46 Q66 -264 80 -250 L142 -170 L262 -152 Q296 -146 298 -110 V-54Z" fill={c} {...ink(6)} />
  <path d="M-172 -240 H-64 V-168 H-222Z" fill={C.glass} {...ink(4)} /><path d="M-46 -240 H44 L104 -168 H-46Z" fill={C.glass} {...ink(4)} />
  <path d="M-150 -232 L-190 -176 M-20 -232 L-34 -176" stroke="#FFFFFF" strokeWidth={9} opacity={0.8} />
  <path d="M-55 -168 V-60 M-222 -166 Q-226 -90 -200 -60 M112 -166 V-60" stroke={INK} strokeWidth={3} fill="none" /><rect x={-104} y={-146} width={36} height={10} rx={5} fill="#FFFFFF" {...ink(3)} />
  <path d="M-290 -96 H298 V-54 H-290Z" {...ht(0.18)} />
  {patch && <g><path d="M-268 -120 q20 -16 40 0 q12 16 -8 22 q-26 4 -32 -22Z" fill="#A65B2E" {...ink(2)} /><rect x={20} y={-140} width={64} height={48} fill="#C7CCD2" {...ink(3)} transform="rotate(-4 50 -116)" /></g>}
  {hood > 0 && <g><path d="M144 -168 L262 -152 L262 -120 H150Z" fill="#4B4F57" {...ink(3)} /><path d={`M142 -170 L${142 + 118 * Math.cos(hood * 1.05)} ${-168 - 118 * Math.sin(hood * 1.05)}`} stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d={`M142 -170 L${142 + 118 * Math.cos(hood * 1.05)} ${-168 - 118 * Math.sin(hood * 1.05)}`} stroke={c} strokeWidth={10} strokeLinecap="round" /></g>}
  {tape && <g transform="translate(206 -116) rotate(-12)"><rect x={-54} y={-15} width={108} height={30} fill="#C9D0D8" {...ink(3)} /><rect x={-15} y={-46} width={30} height={92} fill="#C9D0D8" {...ink(3)} /></g>}
  <rect x={278} y={-128} width={22} height={28} rx={6} fill="#FFF1A8" {...ink(3)} /><rect x={-298} y={-130} width={16} height={30} rx={4} fill={RED} {...ink(3)} /><rect x={-306} y={-66} width={614} height={22} rx={10} fill="#6D737C" {...ink(4)} />
  {[-180, 190].map((wx, i) => <g key={wx} transform={`translate(${wx + (i ? off * 150 : 0)} ${-46 + (i ? off * 46 : 0)}) rotate(${spin + (i ? off * 80 : 0)})`}><circle r={58} fill="#2A2D33" {...ink(5)} /><circle r={32} fill="#C9CFD6" {...ink(3)} />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 -8 V-28" stroke={INK} strokeWidth={6} transform={`rotate(${a})`} />)}<circle r={8} fill={INK} /></g>)}
</g>

// ============================================================ outside: city strip used behind street scenes (drawn differently per mood)
export const City: React.FC<{ f: number; sky: string; sky2: string; y?: number; night?: boolean; seed?: number }> = ({ f, sky, sky2, y = 1240, night, seed = 0 }) => <g>
  <defs><linearGradient id={`px-${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stopColor={sky} /><stop offset="1" stopColor={sky2} /></linearGradient></defs>
  <rect x={-300} y={0} width={1700} height={2200} fill={`url(#px-${seed})`} />
  {night ? <g>{many(26).map((i) => <circle key={i} cx={-200 + hash(i) * 1500} cy={420 + hash(i + 9) * 380} r={3 + hash(i + 2) * 3} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 9 + i)} />)}<circle cx={880} cy={560} r={52} fill="#FFF3C2" {...ink(4)} /><circle cx={862} cy={548} r={9} fill="#EBD998" /><circle cx={896} cy={574} r={13} fill="#EBD998" /></g>
    : <g><Cloud x={180 + (f * 0.35) % 160} y={560} s={0.9} /><Cloud x={880 - (f * 0.25) % 140} y={500} s={0.7} /></g>}
  {[0, 1].map((l) => many(13).map((i) => { const h = (l ? 200 : 360) + hash(i * 3 + l * 7 + seed) * (l ? 190 : 260), x = -290 + i * 130 + l * 50, col = night ? (l ? '#35407A' : '#2C3568') : (l ? '#B9CEDA' : '#D3E1E8')
    return <g key={`${l}${i}`}><rect x={x} y={y - h} width={118} height={h} fill={col} stroke={INK} strokeWidth={l ? 3 : 2} strokeOpacity={l ? 0.8 : 0.4} />
      {l === 1 && many(Math.floor(h / 48)).map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={x + 14 + k * 33} y={y - h + 16 + r * 48} width={20} height={26} fill={hash(i * 9 + r * 3 + k + seed) > 0.45 ? '#FFE79A' : night ? '#232B58' : '#EAF4F8'} />))}
      {l === 1 && i % 3 === 0 && <g><path d={`M${x + 24} ${y - h} v-22 h36 v22 M${x + 28} ${y - h - 22} l14 -16 l14 16`} fill="#B98A62" stroke={INK} strokeWidth={3} /></g>}</g> }))}
</g>
// # pavement + road + near kerb with planters (fills the bottom of the 9:16 frame)
export const Road: React.FC<{ f: number; y?: number; roll?: number; night?: boolean; front?: boolean }> = ({ y = FEET - 70, roll = 0, night, front = true, f }) => <g>
  <rect x={-300} y={y} width={1700} height={100} fill={night ? '#8E90A8' : C.walk} {...ink(4)} />{many(14).map((i) => <path key={i} d={`M${-280 + i * 130} ${y} l-24 100`} stroke={night ? '#777995' : C.walk2} strokeWidth={4} />)}
  <rect x={-300} y={y + 100} width={1700} height={18} fill={night ? '#6E7090' : '#C2BDAB'} {...ink(4)} />
  <rect x={-300} y={y + 118} width={1700} height={180} fill={night ? '#363C52' : C.road} {...ink(4)} />{many(12).map((i) => <rect key={i} x={-420 + i * 190 - (roll % 190)} y={y + 200} width={104} height={14} rx={4} fill={C.roadLine} />)}
  <rect x={-300} y={y + 298} width={1700} height={420} fill={night ? '#777995' : C.walk} {...ink(4)} />{many(12).map((i) => <path key={i} d={`M${-280 + i * 160 - (roll % 160)} ${y + 316} l-50 300`} stroke={night ? '#63658A' : C.walk2} strokeWidth={5} />)}
  {front && many(5).map((i) => { const x = 60 + i * 330 - (roll * 1.3) % 330; return <g key={i}><rect x={x - 90} y={y + 350} width={180} height={74} rx={6} fill={C.brick} {...ink(4)} /><rect x={x + 40} y={y + 350} width={50} height={74} {...ht(0.18)} />{[-62, -22, 20, 60].map((d, k) => <g key={d}><path d={`M${x + d} ${y + 350} v-34`} stroke={C.grassD} strokeWidth={7} /><circle cx={x + d} cy={y + 308 + Math.sin(f / 16 + k) * 2} r={17} fill={[RED, GOLD, '#F29AC2', '#FFFFFF'][k]} {...ink(3)} /><circle cx={x + d} cy={y + 308} r={5} fill={C.goldD} /></g>)}</g> })}
</g>

// ============================================================ CORNER SHOP (hook)
export const Corner: React.FC<{ f: number; price: string; hot: boolean; back?: React.ReactNode; children?: React.ReactNode }> = ({ f, price, hot, back, children }) => <g>
  <Wall c="#F6D9A8" c2="#F0CD94" /><Shelves x={-120} y={520} w={760} rows={3} rh={150} seed={3} />
  {/* # drinks fridge */}
  <g><rect x={690} y={500} width={420} height={760} rx={12} fill="#3F6EA8" {...ink(5)} />{T(900, 566, 'COLD DRINKS', 50, '#FFFFFF')}<rect x={716} y={594} width={368} height={640} fill="#DDF3FA" {...ink(4)} />
    {[0, 1, 2, 3].map((r) => <g key={r}>{many(6).map((i) => <Prod key={i} x={750 + i * 60} y={740 + r * 156} k={i % 2 ? 1 : 2} c={PC[(i + r * 3) % 8]} />)}<rect x={716} y={740 + r * 156} width={368} height={10} fill="#9FB4C2" {...ink(2)} /></g>)}<path d="M740 610 L800 610 L728 900Z" fill="#FFFFFF" opacity={0.5} /></g>
  <Lamp x={250} y={470} c={RED} /><Lamp x={640} y={470} c={RED} />
  {back}
  <Floor c="#F2E6CC" c2="#D9795F" check />
  {/* # counter */}
  <rect x={440} y={1262} width={860} height={330} fill={TEAL} {...ink(5)} />{many(5).map((i) => <rect key={i} x={466 + i * 150} y={1296} width={124} height={264} rx={8} fill="#5FB8AB" {...ink(3)} />)}<rect x={440} y={1262} width={860} height={40} {...ht(0.2)} /><rect x={420} y={1232} width={900} height={36} rx={8} fill={C.wood} {...ink(5)} />
  {/* # till */}
  <g transform="translate(720 1232)"><path d="M-120 0 L-104 -100 H104 L120 0Z" fill="#59606E" {...ink(5)} />{many(12).map((i) => <rect key={i} x={-78 + (i % 6) * 27} y={-78 + Math.floor(i / 6) * 32} width={20} height={20} rx={4} fill={i === 11 ? GREEN : '#F4F2EA'} {...ink(2)} />)}
    <rect x={-14} y={-134} width={28} height={36} fill="#59606E" {...ink(4)} /><rect x={-132} y={-256} width={264} height={128} rx={14} fill="#262A33" {...ink(5)} /><rect x={-116} y={-240} width={232} height={96} rx={8} fill={hot ? '#4A1216' : '#12301F'} />{T(0, -166, price, 76, hot ? '#FF7466' : '#86FFA6')}</g>
  {children}
</g>

// ============================================================ PLAYGROUND
export const Park: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <City f={f} sky="#BFE3F0" sky2="#FFF1D2" y={1160} seed={4} />
  <rect x={-300} y={1150} width={1700} height={1000} fill={C.grass} {...ink(4)} />{many(9).map((i) => <circle key={i} cx={-120 + i * 170} cy={1130} r={62 + hash(i) * 20} fill={i % 2 ? '#79BD5E' : '#8CCB70'} {...ink(3)} />)}<rect x={-300} y={1150} width={1700} height={60} fill={C.grass} />
  {/* # swing set (left) + slide (right) */}
  <g><path d="M20 1330 L90 900 H330 L400 1330 M90 900 L120 1330 M330 900 L300 1330" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M20 1330 L90 900 H330 L400 1330 M90 900 L120 1330 M330 900 L300 1330" stroke={RED} strokeWidth={11} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${Math.sin(f / 14) * 9} 210 900)`}><path d="M180 900 V1180 M240 900 V1180" stroke={INK} strokeWidth={5} /><rect x={166} y={1180} width={88} height={16} rx={5} fill={GOLD} {...ink(4)} /></g></g>
  <g><path d="M760 1330 V960 M840 1330 V960" stroke={INK} strokeWidth={14} />{many(6).map((i) => <path key={i} d={`M760 ${1010 + i * 54} H840`} stroke={INK} strokeWidth={9} />)}<path d="M740 960 H870 Q900 1230 1080 1320 L1080 1360 Q850 1290 830 990 H740Z" fill="#3E9BDD" {...ink(5)} /><path d="M740 960 V900 L800 850 L870 900 V960" fill={GOLD} {...ink(5)} /></g>
  <Tree x={-40} y={1370} s={0.8} f={f} /><Tree x={1080} y={1190} s={0.6} f={f} />
  <ellipse cx={540} cy={1560} rx={620} ry={150} fill="#EED9A2" {...ink(4)} /><ellipse cx={540} cy={1560} rx={620} ry={150} {...ht(0.05)} />
  {many(14).map((i) => <path key={i} d={`M${-100 + i * 92} ${1760 + hash(i) * 120} l8 -26 l8 26 l8 -34 l8 34`} stroke={C.grassD} strokeWidth={5} fill="none" strokeLinejoin="round" />)}{many(8).map((i) => <g key={i} transform={`translate(${40 + i * 144} ${1800 + (i % 2) * 60})`}><circle r={13} fill="#FFFFFF" {...ink(3)} /><circle r={5} fill={GOLD} /></g>)}
  {children}
</g>

// ============================================================ KITCHEN: same layout for both people (same leak!), different finish. burst = frames since the pipe burst (<0 = dry)
export const Kitchen: React.FC<{ f: number; rich: boolean; burst: number; fixed?: boolean; children?: React.ReactNode }> = ({ f, rich, burst, fixed, children }) => { const cab = rich ? '#7FB59A' : '#C9B48E', top = rich ? '#F4F2EA' : C.woodD, on = burst > 0 && !fixed
  return <g><Wall c={rich ? '#EAF3EC' : '#EFE2C6'} c2={rich ? '#D2E4D8' : '#E0CDA6'} kind="tile" />
    {/* # upper cupboards + hood */}
    {[-140, 60].map((x) => <g key={x}><rect x={x} y={470} width={190} height={250} fill={cab} {...ink(5)} /><rect x={x + 18} y={490} width={154} height={210} rx={5} fill="none" {...ink(3)} /><circle cx={x + 158} cy={600} r={9} fill={GOLD} {...ink(3)} /></g>)}
    <Win x={540} y={690} w={280} h={300} cur={rich ? '#F2B33D' : '#C98B7A'} f={f} />
    <rect x={800} y={600} width={330} height={20} fill={C.wood} {...ink(4)} />{[0, 1, 2, 3].map((i) => <Prod key={i} x={842 + i * 62} y={600} k={[3, 1, 3, 2][i]} c={PC[i * 2]} s={0.95} />)}<rect x={800} y={800} width={330} height={20} fill={C.wood} {...ink(4)} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${860 + i * 80} 800)`}><path d="M-28 -50 H28 V-14 Q28 0 12 0 H-12 Q-28 0 -28 -14Z" fill={['#3E9BDD', '#FFFFFF', RED][i]} {...ink(3)} /><path d="M28 -40 q18 0 16 14 q-2 12 -16 12" stroke={INK} strokeWidth={4} fill="none" /></g>)}
    {!rich && <g><path d="M-60 780 l30 50 l-22 40 l30 60" stroke={INK} strokeWidth={4} fill="none" /><path d="M1010 470 q30 30 10 70" stroke={INK} strokeWidth={4} fill="none" /></g>}
    <Floor c={rich ? '#F4EFE2' : '#E2D2AC'} c2={rich ? '#8FBFA5' : '#C7A878'} check />
    {/* # lower run: drawers, OPEN sink cabinet in the middle showing the pipe */}
    <rect x={-300} y={1120} width={1700} height={440} fill={cab} {...ink(5)} />{[-110, 80, 850, 1040].map((x) => <g key={x}><rect x={x} y={1150} width={170} height={90} rx={6} fill={cab} {...ink(4)} /><rect x={x} y={1260} width={170} height={270} rx={6} fill={cab} {...ink(4)} /><rect x={x + 60} y={1190} width={50} height={11} rx={5} fill={GOLD} {...ink(2)} /><circle cx={x + 146} cy={1380} r={9} fill={GOLD} {...ink(3)} /><rect x={x + 120} y={1262} width={48} height={266} {...ht(0.12)} /></g>)}
    <rect x={340} y={1160} width={400} height={376} fill="#5C4A3A" {...ink(5)} /><rect x={340} y={1160} width={400} height={60} {...ht(0.35)} />
    <path d="M530 1160 V1300 Q530 1370 600 1370 Q664 1370 664 1300 H740" stroke={INK} strokeWidth={46} fill="none" /><path d="M530 1160 V1300 Q530 1370 600 1370 Q664 1370 664 1300 H740" stroke="#C3CAD2" strokeWidth={35} fill="none" /><path d="M520 1170 V1300 Q522 1360 566 1374" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} fill="none" /><rect x={500} y={1246} width={60} height={26} rx={5} fill={GOLD} {...ink(4)} />
    <g transform="translate(400 1536)"><path d="M-24 0 V-70 Q-24 -84 -10 -86 V-100 H14 V-86 Q26 -82 26 -70 V0Z" fill="#3E9BDD" {...ink(3)} /><rect x={-24} y={-54} width={50} height={28} fill="#FFFFFF" {...ink(2)} /></g>
    {fixed && <g><rect x={556} y={1340} width={86} height={58} rx={10} fill={GREEN} {...ink(4)} />{T(599, 1383, 'OK', 36, '#FFFFFF')}</g>}
    {/* # counter top, sink, tap, dish rack, kettle */}
    <rect x={-300} y={1092} width={1700} height={36} fill={top} {...ink(5)} /><rect x={410} y={1080} width={260} height={24} rx={8} fill="#B7C0CA" {...ink(4)} /><path d="M540 1082 V1000 Q540 966 578 966 Q612 966 612 1004" stroke={INK} strokeWidth={26} fill="none" /><path d="M540 1082 V1000 Q540 966 578 966 Q612 966 612 1004" stroke="#D5DBE1" strokeWidth={16} fill="none" />
    <g transform="translate(950 1092)"><path d="M-48 0 L-38 -84 H38 L48 0Z" fill={RED} {...ink(4)} /><path d="M-24 -84 Q0 -130 24 -84" stroke={INK} strokeWidth={8} fill="none" /><path d="M42 -50 l34 -20" stroke={INK} strokeWidth={12} strokeLinecap="round" /></g>
    {/* # the burst: a fan of water + a growing puddle */}
    {on && <g>{many(16).map((i) => { const t = ((burst + i * 5) % 22) / 22, a = -150 + i * 8; const vx = Math.cos(a * Math.PI / 180) * 300, vy = Math.sin(a * Math.PI / 180) * 240; return <ellipse key={i} cx={600 + vx * t} cy={1376 + vy * t + 330 * t * t} rx={9} ry={13} fill="#5DB4E8" {...ink(3)} opacity={1 - t * 0.3} /> })}
      <path d={`M600 1376 L${540 - 20 * Math.sin(burst / 3)} 1530 L660 1536Z`} fill="#7CC8F0" {...ink(4)} opacity={0.9} /><ellipse cx={580} cy={1610} rx={Math.min(400, 90 + burst * 7)} ry={Math.min(62, 18 + burst)} fill="#8FD3F4" {...ink(4)} /><ellipse cx={540} cy={1600} rx={Math.min(250, 40 + burst * 4)} ry={Math.min(28, 8 + burst / 2)} fill="#C5EAFB" /></g>}
    {children}</g> }

// ============================================================ GARAGE
export const Garage: React.FC<{ f: number; lift?: number; children?: React.ReactNode; car?: React.ReactNode }> = ({ f, lift = 0, children, car }) => <g>
  <Wall c="#D7DEE4" c2="#C3CDD6" kind="brick" />
  {/* # peg-board of tools */}
  <rect x={-100} y={500} width={560} height={330} fill="#E9C68C" {...ink(5)} />{many(60).map((i) => <circle key={i} cx={-76 + (i % 12) * 46} cy={526 + Math.floor(i / 12) * 70} r={4} fill={INK} opacity={0.35} />)}
  {many(7).map((i) => { const x = -50 + i * 78; return <g key={i} transform={`translate(${x} 560)`}>{i % 3 === 0 ? <g><rect x={-8} y={40} width={16} height={150} rx={7} fill="#AEB8C2" {...ink(4)} /><path d="M-26 40 Q-30 0 -10 -8 V18 H10 V-8 Q30 0 26 40 Q0 62 -26 40Z" fill="#AEB8C2" {...ink(4)} /></g> : i % 3 === 1 ? <g><rect x={-11} y={0} width={22} height={86} rx={9} fill={[RED, BLUE, GOLD][i % 3]} {...ink(4)} /><rect x={-5} y={86} width={10} height={90} fill="#AEB8C2" {...ink(3)} /></g> : <g><rect x={-8} y={50} width={16} height={140} rx={6} fill={C.wood} {...ink(4)} /><path d="M-32 10 H30 V48 H-32Z" fill="#7D8792" {...ink(4)} /></g>}</g> })}
  <Win x={860} y={650} w={320} h={250} cur="#8FA6B8" f={f} />
  {/* # tyre rack + tool chest */}
  <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-20 + i * 130} 960)`}><circle r={58} fill="#33363D" {...ink(5)} /><circle r={28} fill="#D7DEE4" {...ink(4)} />{many(8).map((k) => <path key={k} d="M0 -56 V-46" stroke="#777E88" strokeWidth={6} transform={`rotate(${k * 45})`} />)}</g>)}<rect x={-110} y={1020} width={430} height={18} fill={C.woodD} {...ink(4)} /></g>
  <Floor c="#B8BEC6" c2="#A2A9B2" skirt={GOLD} />{many(14).map((i) => <path key={i} d={`M${-300 + i * 130} 1524 l26 26 h40 l-26 -26Z`} fill={INK} />)}
  <g transform="translate(980 1550)"><rect x={-100} y={-300} width={210} height={290} rx={8} fill={RED} {...ink(5)} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-84} y={-284 + i * 66} width={178} height={54} rx={5} fill="#F05A5F" {...ink(3)} /><rect x={-40} y={-262 + i * 66} width={90} height={10} rx={5} fill="#E5E9ED" {...ink(2)} /></g>)}<rect x={60} y={-298} width={50} height={286} {...ht(0.18)} /></g>
  {/* # two-post lift */}
  {car && <g><rect x={150} y={880} width={38} height={690} fill={BLUE} {...ink(5)} /><rect x={820} y={880} width={38} height={690} fill={BLUE} {...ink(5)} />{car}<rect x={150} y={1452 - lift * 260} width={708} height={24} rx={8} fill={GOLD} {...ink(5)} /></g>}
  {children}
</g>
export const Quote: React.FC<{ x: number; y: number; k: number; title: string; rows: [string, string][]; total: string; s?: number; r?: number; col?: string }> = ({ x, y, k, title, rows, total, s = 1, r = -3, col = RED }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k * s})`}>
  <rect x={-184} y={-210} width={380} height={260 + rows.length * 48} rx={10} fill={INK} opacity={0.2} /><rect x={-190} y={-220} width={380} height={260 + rows.length * 48} rx={10} fill="#FFFFFF" {...ink(5)} /><rect x={-190} y={-220} width={380} height={74} rx={10} fill={col} {...ink(5)} />{T(0, -168, title, 44, '#FFFFFF')}
  {rows.map(([a, b], i) => <g key={i}>{T(-164, -96 + i * 52, a, 32, INK, 'start', 'Manrope')}{T(164, -96 + i * 52, b, 36, INK, 'end')}<path d={`M-164 ${-82 + i * 52} H164`} stroke="#D9D6CC" strokeWidth={3} strokeDasharray="8 7" /></g>)}
  {T(-164, -46 + rows.length * 50, 'TOTAL', 38, INK, 'start')}{T(164, -36 + rows.length * 50, total, 70, col, 'end')}
</g>
export const Puff: React.FC<{ x: number; y: number; f: number; n?: number; c?: string; s?: number }> = ({ x, y, f, n = 5, c = '#E6E9EC', s = 1 }) => <g>{many(n).map((i) => { const t = ((f + i * 9) % (n * 9)) / (n * 9); return <circle key={i} cx={x + Math.sin(i * 2 + t * 4) * 26 * s} cy={y - t * 210 * s} r={(16 + t * 40) * s} fill={c} {...ink(3)} opacity={Math.min(1, (1 - t) * 2.2)} /> })}</g>
export { many, PC, popS, lerp, clamp01 }

// # a moth leaving an empty wallet, off to the right (never across a face)
export const Moth: React.FC<{ x: number; y: number; f: number; at: number }> = ({ x, y, f, at }) => { const t = (f - at) / 42; return t <= 0 || t >= 1 ? null : <g transform={`translate(${x + t * 50} ${y - t * 210 + Math.sin(t * 14) * 14}) scale(1.25)`}><path d={`M0 0 L-28 ${Math.sin(f) * 16 - 14} L-8 8Z M0 0 L28 ${Math.sin(f) * 16 - 14} L8 8Z`} fill="#E3D8C2" {...ink(3)} /><ellipse rx={6} ry={12} fill="#8C7B66" {...ink(2)} /></g> }
