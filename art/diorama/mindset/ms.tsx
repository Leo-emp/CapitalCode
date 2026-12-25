// ============================================================
// LOOP SHORT — "SAME SALARY. DIFFERENT FUTURE." (2026-12-02)
// Owner sent a reference loop (3 floors: poor / middle class / rich mindset,
// same +$3,000 a year, 5 years) and asked to recreate it in our style with
// our own characters. No music, sound effects only.
// The picture: a three-floor cut-away. Every YEAR the same pay bundle drops
// into all three hands. POOR (buyer) swaps it straight for stuff → the pile of
// boxes grows, the bank stays $0. MIDDLE (hero) saves it in a barrel → SAVED
// $3,000 … $15,000 while the INFLATION screen behind shows its value sliding.
// RICH (investor) buys a BUSINESS, STOCKS, PROPERTY… each one keeps spitting
// coins onto a tower that lifts him up through the floors to the top.
// Set drawn fresh with the toon 3D projection engine + art/diorama/loopkit.
// Still: npx remotion still art/index.tsx SameSalaryLoop out.png --frame=200
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp, rnd } from '../kit'
import { pj, Box, INK, LW, type Cam } from '../pizzafilm/toon'
import { Cast, act, handOf, POSE_X, type Key } from '../story/kit'
import { getPose } from '../../rig/pose'
import { world, Room, Slab, Lamp, Plate, MoneyTag, Coin, Bill, XW, ZF } from '../loopkit/lk'

export const MS_FPS = 30
export const MS_FRAMES = 480                         // # 16 s loop
const sec = (s: number) => Math.round(s * MS_FPS)

// ------------------------------------------------------------ story clock
const YEAR0 = sec(1.5), YEAR_LEN = sec(2.3)
const yearAt = (k: number) => YEAR0 + (k - 1) * YEAR_LEN // # k = 1…5
const WORK_END = sec(13.0)
const T = { end: WORK_END, endCap: WORK_END + 6, fade: sec(15.4) }
const yearOf = (f: number) => Math.max(0, Math.min(5, Math.floor((f - YEAR0) / YEAR_LEN) + 1))

// ------------------------------------------------------------ camera + floors (metres; y down)
const CAM: Cam = { x: 0, y: -3.3, z: -14.5, yaw: 0, pitch: 0, f: 3200, cx: 540, cy: 1065 }
const { scr, at, wallRect, CS } = world(CAM, 1.55)
const Y_RICH = 0, Y_MID = -2.2, Y_POOR = -4.4, Y_ROOF = -6.6, RH = 2.2
const C = {
  poor: { wall: '#C9566A', wallS: '#A8435A', wallD: '#B04C60', floor: '#6E3442', title: '#FF8A96' },
  mid: { wall: '#D6A848', wallS: '#B88A30', wallD: '#C49A3E', floor: '#6A5226', title: '#FFD86A' },
  rich: { wall: '#4A72C4', wallS: '#3A5AA0', wallD: '#4266B2', floor: '#263A66', title: '#9CC4FF' },
}

// ------------------------------------------------------------ the rich floor's assets + coin tower
const TX = 1.55, TZ = 0.45
const ASSETS = [
  { kind: 'BUSINESS', x: -1.7, y: 0 }, { kind: 'STOCKS', x: -1.0, y: 0 }, { kind: 'PROPERTY', x: -0.3, y: 0 },
  { kind: 'BUSINESS', x: 0.4, y: 0 }, { kind: 'STOCKS', x: -1.7, y: -0.62 },
] as const
const BUY = (k: number) => yearAt(k) + 28             // # the asset appears once the cash lands
const COIN_EVERY = 8, COIN_FLY = 14, COIN_H = 0.042
// # every coin any asset has ever made: [born frame, asset index]
const COINS: [number, number][] = (() => {
  const out: [number, number][] = []
  ASSETS.forEach((_, k) => { for (let t = BUY(k + 1) + 6; t < WORK_END; t += COIN_EVERY) out.push([t, k]) })
  return out.sort((a, b) => a[0] - b[0])
})()
const towerH = (f: number) => COINS.filter(([t]) => t + COIN_FLY <= f).length * COIN_H

// # what the poor floor buys each year (drawn as a box with a picture)
const ITEMS = ['IPHONE', 'SNEAKERS', 'TV', 'PS5', 'WATCH', 'TAKEOUT', 'CLOTHES'] as const
// # owner 2026-12-02: each ,000 pay is spent on several things at their real prices (iPhone, PS5…) down to /usr/bin/bash
type Buy = [typeof ITEMS[number], number]
const SPEND: Buy[][] = [
  [['IPHONE', 1200], ['PS5', 500], ['TV', 800], ['TAKEOUT', 500]],
  [['WATCH', 1000], ['CLOTHES', 600], ['SNEAKERS', 400], ['TAKEOUT', 1000]],
  [['IPHONE', 1200], ['TV', 900], ['CLOTHES', 400], ['TAKEOUT', 500]],
  [['PS5', 500], ['WATCH', 900], ['CLOTHES', 800], ['TAKEOUT', 800]],
  [['IPHONE', 1200], ['SNEAKERS', 300], ['TV', 1000], ['TAKEOUT', 500]],
]
const BUY_AT = [18, 28, 38, 48]                     // # frames after the pay lands: each purchase
const PILE: typeof ITEMS[number][] = SPEND.flatMap((y) => y.map((b) => b[0]))

// ------------------------------------------------------------ props
const PayBundle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((k) => <Bill key={k} x={(k - 1) * 3} y={-k * 7} s={0.9} r={(k - 1) * 4} />)}
    <rect x={-10} y={-30} width={20} height={40} fill="#F6C445" stroke={INK} strokeWidth={2.5} />
  </g>
)
// # the stuff the poor floor buys
const Item: React.FC<{ kind: typeof ITEMS[number]; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'IPHONE' && <g><rect x={-18} y={-34} width={36} height={64} rx={7} fill="#2A2A34" stroke={INK} strokeWidth={3.5} /><rect x={-13} y={-27} width={26} height={46} rx={3} fill="#7AC8FF" /><circle cx={0} cy={24} r={3} fill="#8A8A9A" /></g>}
    {kind === 'SNEAKERS' && <g><path d="M-40 10 L-40 -10 L-14 -14 L0 -2 L36 2 Q44 6 40 14 L-40 14 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><path d="M-40 14 L40 14" stroke="#E8473C" strokeWidth={6} /><path d="M-20 -8 L-10 2 M-10 -10 L0 -2" stroke={INK} strokeWidth={3} /></g>}
    {kind === 'TV' && <g><rect x={-46} y={-32} width={92} height={56} rx={6} fill="#2A2A34" stroke={INK} strokeWidth={3.5} /><rect x={-39} y={-26} width={78} height={44} rx={3} fill="#5AA8E8" /><path d="M-14 24 L14 24 L20 34 L-20 34 Z" fill="#3A3A44" stroke={INK} strokeWidth={3} /></g>}
    {kind === 'PS5' && <g><path d="M-40 -6 Q-40 -20 -24 -20 L24 -20 Q40 -20 40 -6 L44 14 Q44 24 32 22 L18 10 L-18 10 L-32 22 Q-44 24 -44 14 Z" fill="#3A3A48" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><circle cx={20} cy={-6} r={5} fill="#E8473C" /><circle cx={30} cy={-2} r={5} fill="#57C27A" /><rect x={-30} y={-9} width={16} height={6} fill="#8A8A9A" /><rect x={-25} y={-14} width={6} height={16} fill="#8A8A9A" /></g>}
    {kind === 'TAKEOUT' && <g><path d="M-30 -18 L30 -18 L24 30 L-24 30 Z" fill="#F4F0E6" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><path d="M-30 -18 L-18 -34 L18 -34 L30 -18" fill="#E8473C" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><circle cx={0} cy={6} r={11} fill="#F6C445" stroke={INK} strokeWidth={3} /></g>}
    {kind === 'CLOTHES' && <g><path d="M-16 -30 L-40 -18 L-32 0 L-22 -6 L-22 30 L22 30 L22 -6 L32 0 L40 -18 L16 -30 Q0 -20 -16 -30 Z" fill="#7A6AE8" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /></g>}
    {kind === 'WATCH' && <g><rect x={-10} y={-34} width={20} height={68} rx={4} fill="#6A3A22" stroke={INK} strokeWidth={3} /><circle r={20} fill="#F6C445" stroke={INK} strokeWidth={3.5} /><circle r={13} fill="#FFFBEE" stroke={INK} strokeWidth={2} /><path d="M0 0 L0 -9 M0 0 L6 3" stroke={INK} strokeWidth={3} /></g>}
  </g>
)
// # a shopping box with the item drawn on it (the pile of stuff)
const StuffBox: React.FC<{ kind: typeof ITEMS[number]; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-52} y={-62} width={104} height={62} rx={4} fill="#E2B07A" stroke={INK} strokeWidth={4} />
    <rect x={-52} y={-62} width={104} height={14} fill="#C8925A" stroke={INK} strokeWidth={3} />
    <g transform="translate(0 -28) scale(0.6)"><Item kind={kind} x={0} y={0} /></g>
  </g>
)
// # an asset on the rich floor: a box on the floor with its picture + label
const Asset: React.FC<{ kind: string; x: number; y: number; z: number; f: number; born: number }> = ({ kind, x, y, z, f, born }) => {
  if (f < born) return null
  const k = easeOut(span(f, born, born + 8)), pulse = 1 + 0.04 * Math.sin((f - born) * 0.8)
  const a = scr([x - 0.27, y - 0.5, z]), b = scr([x + 0.27, y, z]), w = b[0] - a[0], h = b[1] - a[1], cx = (a[0] + b[0]) / 2
  return <g transform={`translate(${cx} ${b[1]}) scale(${k * pulse}) translate(${-cx} ${-b[1]})`}>
    <rect x={a[0]} y={a[1]} width={w} height={h} rx={8} fill="#F4F0E6" stroke={INK} strokeWidth={LW} />
    {kind === 'BUSINESS' && <g>
      <rect x={a[0] + 10} y={a[1] + 30} width={w - 20} height={h - 36} fill="#FFE6C0" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${a[0] + 6 + i * (w - 12) / 5} ${a[1] + 12} L${a[0] + 6 + (i + 1) * (w - 12) / 5} ${a[1] + 12} L${a[0] + 6 + (i + 1) * (w - 12) / 5} ${a[1] + 34} Q${a[0] + 6 + (i + 0.5) * (w - 12) / 5} ${a[1] + 44} ${a[0] + 6 + i * (w - 12) / 5} ${a[1] + 34} Z`} fill={i % 2 ? '#FFFFFF' : '#E8473C'} stroke={INK} strokeWidth={2.5} />)}
      <rect x={cx - 14} y={b[1] - 40} width={28} height={34} fill="#7A4A9A" stroke={INK} strokeWidth={3} />
    </g>}
    {kind === 'STOCKS' && <g>
      <rect x={a[0] + 10} y={a[1] + 10} width={w - 20} height={h - 20} rx={5} fill="#1E2A3A" stroke={INK} strokeWidth={3} />
      <path d={`M${a[0] + 20} ${b[1] - 22} L${a[0] + w * 0.38} ${b[1] - 42} L${a[0] + w * 0.55} ${b[1] - 34} L${b[0] - 20} ${a[1] + 22}`} fill="none" stroke="#57D27A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${b[0] - 34} ${a[1] + 20} L${b[0] - 18} ${a[1] + 20} L${b[0] - 18} ${a[1] + 36}`} fill="none" stroke="#57D27A" strokeWidth={6} strokeLinecap="round" />
    </g>}
    {kind === 'PROPERTY' && <g>
      <path d={`M${a[0] + 10} ${a[1] + h * 0.45} L${cx} ${a[1] + 10} L${b[0] - 10} ${a[1] + h * 0.45} Z`} fill="#B5553A" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <rect x={a[0] + 18} y={a[1] + h * 0.45} width={w - 36} height={h * 0.5} fill="#FFF4DC" stroke={INK} strokeWidth={3} />
      <rect x={cx - 11} y={b[1] - 34} width={22} height={28} fill="#7A4A2A" stroke={INK} strokeWidth={2.5} />
    </g>}
    <g transform={`translate(${cx} ${a[1] - 18})`}>
      <rect x={-kind.length * 8 - 10} y={-15} width={kind.length * 16 + 20} height={30} rx={8} fill="#1C1626" stroke={INK} strokeWidth={3} />
      <text y={9} textAnchor="middle" fill="#9CC4FF" style={{ font: '900 18px "Inter"', letterSpacing: 0.5 }}>{kind}</text>
    </g>
  </g>
}

// ------------------------------------------------------------ acting (built per year)
const I = getPose('idle')
const yearKeys = (role: 'poor' | 'mid' | 'rich'): Key[] => {
  const keys: Key[] = [[0, { ...I, expression: role === 'rich' ? 'smug' : 'neutral' }]]
  for (let k = 1; k <= 5; k++) {
    const B = yearAt(k)
    keys.push([B - 4, { ...getPose('receive'), expression: 'smiling' }])
    keys.push([B + 10, { ...getPose('hold'), expression: 'smiling' }])
    keys.push([B + 16, { ...getPose('offer'), expression: role === 'rich' ? 'smug' : 'smiling' }])
    if (role === 'poor') { keys.push([B + 30, { ...getPose('offer'), expression: 'smiling' }]); keys.push([B + 56, getPose('celebrate'), 'smiling']); keys.push([B + 62, { ...getPose('shrug'), expression: 'worried' }]) }
    if (role === 'mid') { keys.push([B + 30, { ...I, expression: 'smiling' }]); if (k >= 3) keys.push([B + 44, { ...getPose('think'), expression: 'worried' }]) }
    if (role === 'rich') keys.push([B + 30, POSE_X.rubA, 'smug', POSE_X.rubB, 10])
  }
  if (role === 'rich') keys.push([WORK_END, 'armsCrossed', 'smug'])
  else keys.push([WORK_END, { ...getPose('shock') }])
  return keys
}
const POOR_KEYS = yearKeys('poor'), MID_KEYS = yearKeys('mid'), RICH_KEYS = yearKeys('rich')

// ============================================================ the scene
export const SameSalaryScene: React.FC<{ f: number }> = ({ f }) => {
  const yr = yearOf(f)
  // ---------- the three people
  const poorAt = at(-0.75, Y_POOR, 0.4), midAt = at(-1.05, Y_MID, 0.4)
  const H = towerH(f), richAt = at(TX, Y_RICH - H, TZ)
  const poorPose = act(f, POOR_KEYS), midPose = act(f, MID_KEYS), richPose = act(f, RICH_KEYS)
  const poorHand = handOf(poorPose, poorAt), midHand = handOf(midPose, midAt), richHand = handOf(richPose, richAt, true)

  // ---------- the yearly pay drop (same bundle, all three)
  const k = yr, B = k >= 1 ? yearAt(k) : -999
  const drops: React.ReactNode[] = []
  const paid = (hand: { x: number; y: number }, key: string, floorY: number, xw: number, gone: number) => {
    if (k < 1 || f >= B + gone) return
    if (f < B + 10) { const u = easeInOut(span(f, B, B + 10)); const top = scr([xw, floorY - RH + 0.25, 0.4]); drops.push(<PayBundle key={key} x={lerp(top[0], hand.x, u)} y={lerp(top[1], hand.y - 14, u)} />) }
    else drops.push(<PayBundle key={key} x={hand.x} y={hand.y - 14} />)
  }
  paid(poorHand, 'p', Y_POOR, -0.6, 18); paid(midHand, 'm', Y_MID, -0.9, 18)
  if (k >= 1 && f < B + 18) { if (f < B + 10) { const u = easeInOut(span(f, B, B + 10)); const top = [richHand.x + 40, richHand.y - 260]; drops.push(<PayBundle key="r" x={lerp(top[0], richHand.x, u)} y={lerp(top[1], richHand.y - 14, u)} />) } else drops.push(<PayBundle key="r" x={richHand.x} y={richHand.y - 14} />) }

  // ---------- POOR: cash out to the shop, stuff in, stuff on the pile
  const flyers: React.ReactNode[] = []
  const shop = scr([XW + 0.4, Y_POOR - 1.2, 0.4])
  // # four purchases a pay: a little cash out to the shop, the thing flies back, then onto the pile
  let item: React.ReactNode = null
  const buys = k >= 1 ? SPEND[k - 1] : []
  buys.forEach(([kind, price], j) => {
    const t = B + BUY_AT[j]
    const cashS = 0.5 + 0.4 * price / 1200
    if (f >= t && f < t + 8) { const u = easeInOut(span(f, t, t + 8)); flyers.push(<Bill key={'pc' + j} x={lerp(poorHand.x, shop[0], u)} y={lerp(poorHand.y - 14, shop[1], u) - Math.sin(Math.PI * u) * 50} s={cashS} r={u * 200} />) }
    if (f >= t + 4 && f < t + 10) { const u = easeOut(span(f, t + 4, t + 9)); item = <Item kind={kind} x={lerp(shop[0], poorHand.x + 6, u)} y={lerp(shop[1], poorHand.y - 30, u) - Math.sin(Math.PI * u) * 40} s={1.05} /> }
  })
  // # the pile: everything bought so far (each lands 14 frames after its purchase)
  const bought = SPEND.reduce((n, y, yi) => n + y.filter((_, j) => f >= yearAt(yi + 1) + BUY_AT[j] + 10).length, 0)
  const pileN = Math.min(12, bought)
  const pileBase = scr([-1.75, Y_POOR, 0.6])
  // # poor bank screen: +$3,000 lands, then each purchase takes its bite down to $0
  const poorBank = k >= 1 && f >= B + 8 ? 3000 - buys.reduce((s2, [, price], j) => s2 + (f >= B + BUY_AT[j] + 4 ? price : 0), 0) : 0

  // ---------- MIDDLE: into the barrel
  const barrel = scr([-0.25, Y_MID, 0.45])
  if (k >= 1 && f >= B + 18 && f < B + 28) { const u = easeInOut(span(f, B + 18, B + 28)); flyers.push(<PayBundle key="mc" x={lerp(midHand.x, barrel[0], u)} y={lerp(midHand.y - 14, barrel[1] - 130, u) - Math.sin(Math.PI * u) * 60} />) }
  const saved = 3000 * Math.max(0, k - (k >= 1 && f < B + 28 ? 1 : 0))

  // ---------- RICH: into this year's asset
  if (k >= 1 && f >= B + 18 && f < B + 28) { const as = ASSETS[k - 1], tgt = scr([as.x, as.y - 0.55, 0.45]); const u = easeInOut(span(f, B + 18, B + 28)); flyers.push(<PayBundle key="rc" x={lerp(richHand.x, tgt[0], u)} y={lerp(richHand.y - 14, tgt[1], u) - Math.sin(Math.PI * u) * 90} />) }
  // # coins flying from every asset onto the tower
  const coins: React.ReactNode[] = []
  for (const [t, ai] of COINS) {
    if (t > f) break
    const age = f - t
    if (age >= COIN_FLY) continue
    const as = ASSETS[ai], from = scr([as.x, as.y - 0.55, 0.45]), to = scr([TX, Y_RICH - towerH(t) - 0.02, TZ])
    const u = age / COIN_FLY
    coins.push(<Coin key={`${t}-${ai}`} x={lerp(from[0], to[0], u)} y={lerp(from[1], to[1], u) - Math.sin(Math.PI * u) * 120} s={0.9} tilt={Math.cos(age * 0.7)} />)
  }

  // ---------- header
  const titleK = f < sec(1.3) ? 1 : f >= T.end ? easeOut(span(f, T.end, T.end + 8)) : 0
  const yearK = f >= YEAR0 && f < T.end ? 1 : 0
  const yearPop = k >= 1 ? 1 + 0.15 * (1 - span(f, B, B + 8)) : 1

  return (
    <g>
      <rect width={1080} height={1920} fill="#221C2C" />
      {/* ================= rooms (top → bottom: poor, middle, rich) */}
      <Room c={CAM} id="p" y={Y_POOR} h={RH} {...C.poor} />
      <Room c={CAM} id="m" y={Y_MID} h={RH} {...C.mid} />
      <Room c={CAM} id="r" y={Y_RICH} h={RH} {...C.rich} />
      {[Y_POOR, Y_MID, Y_RICH].map((y, i) => <g key={i}><Lamp c={CAM} x={-1.3} y={y - RH + 0.2} /><Lamp c={CAM} x={0.3} y={y - RH + 0.2} /></g>)}
      {(() => { const a = wallRect(-2.12, Y_POOR - 1.9, -2.1, Y_POOR - 1.9); return <Plate x={a.x} y={a.y} text="POOR MINDSET" col={C.poor.title} /> })()}
      {(() => { const a = wallRect(-2.12, Y_MID - 1.9, -2.1, Y_MID - 1.9); return <Plate x={a.x} y={a.y} text="MIDDLE CLASS MINDSET" col={C.mid.title} /> })()}
      {(() => { const a = wallRect(-2.12, Y_RICH - 1.9, -2.1, Y_RICH - 1.9); return <Plate x={a.x} y={a.y} text="RICH MINDSET" col={C.rich.title} /> })()}

      {/* ================= POOR floor */}
      {(() => { const r = wallRect(0.1, Y_POOR - 1.55, 0.95, Y_POOR - 0.95); return <g>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={10} fill="#1C1626" stroke={INK} strokeWidth={LW} />
        <text x={r.x + r.w / 2} y={r.y + 30} textAnchor="middle" fill="#B8AEC8" style={{ font: '800 22px "Inter"', letterSpacing: 4 }}>BANK</text>
        <text x={r.x + r.w / 2} y={r.y + r.h - 16} textAnchor="middle" fill={poorBank > 0 ? '#7CFF9E' : '#FF5A6E'} style={{ font: '900 50px "Inter"' }}>${poorBank.toLocaleString('en-US')}</text>
      </g> })()}
      {Array.from({ length: pileN }, (_, i) => <StuffBox key={i} kind={PILE[i]} x={pileBase[0] + (i % 3) * 82 - 20 + (Math.floor(i / 3) % 2) * 40} y={pileBase[1] - Math.floor(i / 3) * 56} s={0.85} />)}
      <Cast who="buyer" pose={poorPose} at={poorAt} f={f} seed={2} />
      {item}

      {/* ================= MIDDLE floor */}
      {(() => { const r = wallRect(0.3, Y_MID - 1.7, 1.2, Y_MID - 0.85); const ln = Math.max(0.15, Math.min(1, (f - YEAR0) / (T.end - YEAR0))); const x0 = r.x + 18, x1 = r.x + r.w - 18, y0 = r.y + 52, y1 = r.y + r.h - 22; const pts = Array.from({ length: 12 }, (_, i) => { const u = (i / 11) * ln; return [lerp(x0, x1, u), lerp(y0, y1, Math.pow(u, 0.8)) + Math.sin(i * 1.7) * 5] }); return <g>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={10} fill="#1C1626" stroke={INK} strokeWidth={LW} />
        <text x={r.x + r.w / 2} y={r.y + 32} textAnchor="middle" fill="#FF8A96" style={{ font: '900 24px "Inter"', letterSpacing: 3 }}>INFLATION</text>
        <path d={`M${pts.map((p) => `${p[0]} ${p[1]}`).join(' L')}`} fill="none" stroke="#FF5A6E" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${pts[11][0] - 12} ${pts[11][1] - 6} L${pts[11][0] + 4} ${pts[11][1] + 4} L${pts[11][0] - 14} ${pts[11][1] + 12}`} fill="none" stroke="#FF5A6E" strokeWidth={5} strokeLinecap="round" />
        <text x={r.x + r.w / 2} y={r.y + r.h + 30} textAnchor="middle" fill="#FF5A6E" stroke={INK} strokeWidth={6} paintOrder="stroke" style={{ font: '900 26px "Inter"' }}>VALUE ↓</text>
      </g> })()}
      <Cast who="hero" pose={midPose} at={midAt} f={f} seed={1} />
      {/* # the savings barrel */}
      {(() => { const q = barrel, w = 92, h = 120; return <g>
        <path d={`M${q[0] - w / 2} ${q[1] - h} Q${q[0] - w / 2 - 12} ${q[1] - h / 2} ${q[0] - w / 2} ${q[1]} L${q[0] + w / 2} ${q[1]} Q${q[0] + w / 2 + 12} ${q[1] - h / 2} ${q[0] + w / 2} ${q[1] - h} Z`} fill="#5A6070" stroke={INK} strokeWidth={LW} />
        {[0.2, 0.8].map((u, i) => <line key={i} x1={q[0] - w / 2 - 4} y1={q[1] - h * u} x2={q[0] + w / 2 + 4} y2={q[1] - h * u} stroke={INK} strokeWidth={4} />)}
        <ellipse cx={q[0]} cy={q[1] - h} rx={w / 2} ry={12} fill="#3A3E4A" stroke={INK} strokeWidth={4} />
        <rect x={q[0] - 52} y={q[1] - h * 0.68} width={104} height={50} rx={6} fill="#F4F0E6" stroke={INK} strokeWidth={3} />
        <text x={q[0]} y={q[1] - h * 0.68 + 18} textAnchor="middle" fill="#5A6070" style={{ font: '800 14px "Inter"', letterSpacing: 2 }}>SAVED</text>
        <text x={q[0]} y={q[1] - h * 0.68 + 42} textAnchor="middle" fill="#2E6B3A" style={{ font: '900 22px "Inter"' }}>${saved.toLocaleString('en-US')}</text>
      </g> })()}

      {/* ================= RICH floor: the assets */}
      {ASSETS.map((as, i) => <Asset key={i} kind={as.kind} x={as.x} y={as.y} z={0.45} f={f} born={BUY(i + 1)} />)}

      {/* ================= slabs + building sides */}
      <Slab c={CAM} y={Y_MID} trim="#E2B85A" /><Slab c={CAM} y={Y_POOR} trim="#FF8A96" /><Slab c={CAM} y={Y_ROOF + 0.2} />
      {(() => { const a = scr([-XW, Y_ROOF, ZF]), b = scr([XW, Y_RICH + 0.03, ZF]); return <g>
        <rect x={0} y={a[1] - 10} width={a[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
        <rect x={b[0]} y={a[1] - 10} width={1080 - b[0]} height={b[1] - a[1] + 10} fill="#3A3048" stroke={INK} strokeWidth={LW} />
      </g> })()}
      {(() => { const b = scr([0, Y_RICH + 0.03, ZF]); return <rect x={0} y={b[1]} width={1080} height={1920 - b[1]} fill="#1A1622" /> })()}

      {/* ================= the coin tower (in front: it breaks up through the floors) */}
      {H > 0.01 && (() => {
        const n = Math.round(H / COIN_H)
        return <g>{Array.from({ length: n }, (_, i) => { const q = scr([TX, Y_RICH - i * COIN_H, TZ]); return <g key={i}>
          <ellipse cx={q[0]} cy={q[1]} rx={58} ry={14} fill={i % 2 ? '#F6C445' : '#E8B030'} stroke={INK} strokeWidth={3} />
        </g> })}
          {(() => { const q = scr([TX, Y_RICH - H, TZ]); return <ellipse cx={q[0]} cy={q[1]} rx={58} ry={14} fill="#FFE58A" stroke={INK} strokeWidth={3.5} /> })()}
        </g>
      })()}
      <Cast who="investor" pose={richPose} at={richAt} f={f} seed={5} flip />
      {coins}
      {drops}
      {flyers}
      {/* # money tags */}
      {k >= 1 && <>
        <MoneyTag f={f} a={B + 8} x={poorAt.x + 120} y={poorAt.y - 330} text="+$3,000" good />
        <MoneyTag f={f} a={B + 8} x={midAt.x + 120} y={midAt.y - 330} text="+$3,000" good />
        <MoneyTag f={f} a={B + 8} x={richAt.x - 150} y={richAt.y - 330} text="+$3,000" good />
        {buys.map(([kind, price], j) => <MoneyTag key={j} f={f} a={B + BUY_AT[j] + 4} x={poorAt.x + 200} y={poorAt.y - 70} text={`${kind} −$${price.toLocaleString('en-US')}`} fs={32} life={10} />)}
      </>}

      {/* ================= header: title at start/end, YEAR counter between */}
      <rect x={0} y={0} width={1080} height={250} fill="#1A1424" />
      <rect x={0} y={246} width={1080} height={6} fill="#F6C445" />
      {titleK > 0.01 && <g opacity={titleK}>
        <text x={540} y={110} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 76px "Inter"' }}>SAME SALARY.</text>
        <text x={540} y={198} textAnchor="middle" fill="#F6C445" stroke={INK} strokeWidth={10} paintOrder="stroke" style={{ font: '900 76px "Inter"' }}>DIFFERENT FUTURE.</text>
      </g>}
      {yearK > 0 && <g transform={`translate(540 150) scale(${yearPop})`}>
        <text x={0} y={18} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 92px "Inter"', letterSpacing: 4 }}>YEAR {Math.max(1, k)}</text>
        {[1, 2, 3, 4, 5].map((j) => <circle key={j} cx={(j - 3) * 34} cy={64} r={10} fill={j <= k ? '#F6C445' : '#3A3448'} stroke={INK} strokeWidth={3} />)}
      </g>}
      <rect width={1080} height={1920} fill="url(#ms-vig)" />
    </g>
  )
}
void rnd; void CS

export const SameSalaryLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, MS_FRAMES - 1)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs><radialGradient id="ms-vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#140C18" stopOpacity={0.45} /></radialGradient></defs>
      <SameSalaryScene f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><SameSalaryScene f={0} /></g>}
    </svg>
  )
}
void Box; void pj
