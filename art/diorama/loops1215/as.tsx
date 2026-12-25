// ============================================================
// LOOP SHORT — "SAME PAYCHECK. ASSET vs LIABILITY." (2026-12-15, YOU vs YOUR FRIEND)
// Owner 2026-12-15: "do it liability vs asset". Same paycheck, 5 years, one buy a year
// (example numbers). A liability takes money out of your pocket every month; an asset
// puts money in. Coins fly OUT of the friend's cash pile into his stuff, and INTO yours.
//   FRIEND (buyerHome): NEW PHONE −$80 · BIG TV −$60 · JET SKI −$350 · GOLD WATCH −$150 ·
//                       HOLIDAY ON CARD −$300  → −$940 / month, his cash pile drains to nothing
//   YOU    (heroHome):  SHARES +$40 · VENDING MACHINE +$300 · ONLINE SHOP +$500 ·
//                       RENTAL FLAT +$700 · MORE SHARES +$160 → +$1,700 / month, pile grows
// Still: npx remotion still art/index.tsx AssetLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, lerp } from '../kit'
import { INK, LW } from '../pizzafilm/toon'
import { Cast, act, handOf, faceOf, type Key } from '../story/kit'
import { getPose } from '../../rig/pose'
import {
  sec, scr, at, W, wallRect, Y_YOU, Y_FR, ZP, Building, Counter, CashPile, Phone, Rug, FloorLamp,
  Bubble, MoneyTag, Coin, LoopHud, EndCard, LoopFrame, money, type RoomCol,
} from './common'

// ------------------------------------------------------------ time: 5 years, one buy a year
const Y0 = sec(1.2), YL = sec(2.1)
const END = Y0 + 5 * YL
const FREEZE = END + 45
const buyAt = (k: number) => Y0 + (k - 1) * YL + 8          // # k = 1…5
const yrOf = (f: number) => Math.max(0, Math.min(5, Math.floor((f - Y0) / YL) + 1))

type Item = { k: number; name: string; v: number }
const FR_ITEMS: Item[] = [{ k: 1, name: 'NEW PHONE', v: -80 }, { k: 2, name: 'BIG TV', v: -60 }, { k: 3, name: 'JET SKI', v: -350 }, { k: 4, name: 'GOLD WATCH', v: -150 }, { k: 5, name: 'HOLIDAY ON CARD', v: -300 }]
const YOU_ITEMS: Item[] = [{ k: 1, name: 'SHARES', v: 40 }, { k: 2, name: 'VENDING MACHINE', v: 300 }, { k: 3, name: 'ONLINE SHOP', v: 500 }, { k: 4, name: 'RENTAL FLAT', v: 700 }, { k: 5, name: 'MORE SHARES', v: 160 }]
const owned = (items: Item[], f: number) => items.filter((it) => f >= buyAt(it.k))
const flow = (items: Item[], f: number) => owned(items, f).reduce((s, it) => s + it.v, 0)
const popK = (f: number, k: number) => easeOut(span(f, buyAt(k), buyAt(k) + 9))

// ------------------------------------------------------------ rooms
const C: [RoomCol, RoomCol] = [
  { wall: '#9A5AA8', wallS: '#7A4488', wallD: '#8C509A', floor: '#3A1E44', title: '#F2C2FF' },   // # friend: flashy purple
  { wall: '#3A86C8', wallS: '#2C6AA4', wallD: '#347ABA', floor: '#16304E', title: '#A8DCFF' },   // # you: calm blue
]
const FR_X = -0.95, YOU_X = -0.95, PILE_X = -0.15

// ------------------------------------------------------------ friend's liabilities
const Tv: React.FC<{ f: number; k: number }> = ({ f, k }) => { if (k <= 0) return null; const r = wallRect(-2.02, Y_FR - 1.86, -1.25, Y_FR - 1.38); return <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${k}) translate(${-r.x - r.w / 2} ${-r.y - r.h / 2})`}>
  <rect x={r.x - 8} y={r.y - 8} width={r.w + 16} height={r.h + 16} rx={10} fill="#1E1E28" stroke={INK} strokeWidth={4} />
  <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill={['#5AA8E8', '#E86AA8', '#6AE8A8', '#E8C85A'][Math.floor(f / 18) % 4]} opacity={0.85} />
  <path d={`M${r.x + r.w / 2 - 14} ${r.y + r.h / 2 - 18} L${r.x + r.w / 2 + 18} ${r.y + r.h / 2} L${r.x + r.w / 2 - 14} ${r.y + r.h / 2 + 18} Z`} fill="#FFFFFF" opacity={0.85} />
</g> }
const JetSki: React.FC<{ k: number }> = ({ k }) => { if (k <= 0) return null; const g = scr([0.75, Y_FR, 0.55]), m = W.pxPerM(0.55); return <g transform={`translate(${g[0]} ${g[1]}) scale(${k})`}>
  {/* # trailer */}
  <rect x={-0.7 * m} y={-0.22 * m} width={1.4 * m} height={0.07 * m} rx={4} fill="#5A6478" stroke={INK} strokeWidth={4} />
  {[-0.45, 0.45].map((x) => <circle key={x} cx={x * m} cy={-0.12 * m} r={0.12 * m} fill="#2A2A34" stroke={INK} strokeWidth={4} />)}
  {/* # hull + seat + handlebars */}
  <path d={`M${-0.72 * m} ${-0.25 * m} L${0.6 * m} ${-0.25 * m} Q${0.82 * m} ${-0.3 * m} ${0.78 * m} ${-0.5 * m} L${0.3 * m} ${-0.58 * m} L${-0.62 * m} ${-0.56 * m} Q${-0.76 * m} ${-0.45 * m} ${-0.72 * m} ${-0.25 * m} Z`} fill="#F4F0E6" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
  <path d={`M${-0.72 * m} ${-0.25 * m} L${0.6 * m} ${-0.25 * m} Q${0.75 * m} ${-0.28 * m} ${0.78 * m} ${-0.36 * m} L${-0.74 * m} ${-0.36 * m} Z`} fill="#E8473C" />
  <path d={`M${-0.5 * m} ${-0.58 * m} Q${-0.2 * m} ${-0.74 * m} ${0.1 * m} ${-0.6 * m}`} fill="#2A2A34" stroke={INK} strokeWidth={4} />
  <path d={`M${0.2 * m} ${-0.58 * m} L${0.28 * m} ${-0.86 * m} M${0.16 * m} ${-0.86 * m} L${0.42 * m} ${-0.86 * m}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
  <path d={`M${0.42 * m} ${-0.48 * m} L${0.66 * m} ${-0.44 * m}`} stroke="#2B8FE0" strokeWidth={8} strokeLinecap="round" />
</g> }
const WatchCase: React.FC<{ k: number; f: number }> = ({ k, f }) => { if (k <= 0) return null; const g = scr([1.85, Y_FR, 0.75]), m = W.pxPerM(0.75); return <g transform={`translate(${g[0]} ${g[1]}) scale(${k})`}>
  <rect x={-0.18 * m} y={-0.85 * m} width={0.36 * m} height={0.85 * m} fill="#3A2448" stroke={INK} strokeWidth={4} />
  <rect x={-0.24 * m} y={-1.2 * m} width={0.48 * m} height={0.35 * m} rx={6} fill="#DDEFF4" opacity={0.5} stroke={INK} strokeWidth={4} />
  <ellipse cx={0} cy={-1.02 * m} rx={30} ry={30} fill="#FFE07A" opacity={0.25 + 0.1 * Math.sin(f * 0.3)} />
  <rect x={-8} y={-1.16 * m} width={16} height={0.26 * m} rx={6} fill="#C89A2A" stroke={INK} strokeWidth={2.5} />
  <circle cx={0} cy={-1.03 * m} r={16} fill="#F6C445" stroke={INK} strokeWidth={3.5} /><circle cx={0} cy={-1.03 * m} r={9} fill="#FFFBEE" />
</g> }
const Suitcase: React.FC<{ k: number }> = ({ k }) => { if (k <= 0) return null; const g = scr([-1.85, Y_FR, 0.75]), m = W.pxPerM(0.75); return <g transform={`translate(${g[0]} ${g[1]}) scale(${k}) rotate(-4)`}>
  <path d={`M${-0.1 * m} ${-0.68 * m} L${-0.1 * m} ${-0.8 * m} L${0.1 * m} ${-0.8 * m} L${0.1 * m} ${-0.68 * m}`} fill="none" stroke={INK} strokeWidth={5} />
  <rect x={-0.24 * m} y={-0.68 * m} width={0.48 * m} height={0.64 * m} rx={10} fill="#FF7AA8" stroke={INK} strokeWidth={LW} />
  {[-0.1, 0.1].map((x) => <line key={x} x1={x * m} y1={-0.66 * m} x2={x * m} y2={-0.06 * m} stroke="#D8507E" strokeWidth={4} />)}
  <circle cx={-0.06 * m} cy={-0.45 * m} r={13} fill="#FFE07A" stroke={INK} strokeWidth={2.5} /><text x={-0.06 * m} y={-0.45 * m + 6} textAnchor="middle" style={{ font: '900 16px "Inter"' }}>✈</text>
  <rect x={0.02 * m} y={-0.3 * m} width={34} height={20} rx={4} fill="#7AC8FF" stroke={INK} strokeWidth={2.5} />
  {[-0.15, 0.15].map((x) => <circle key={x} cx={x * m} cy={-0.02 * m} r={7} fill="#2A2A34" />)}
</g> }

// ------------------------------------------------------------ your assets
const Shares: React.FC<{ k: number; x0: number; label: string }> = ({ k, x0, label }) => { if (k <= 0) return null; const r = wallRect(x0, Y_YOU - 1.9, x0 + 0.42, Y_YOU - 1.42); return <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${k}) translate(${-r.x - r.w / 2} ${-r.y - r.h / 2})`}>
  <rect x={r.x - 7} y={r.y - 7} width={r.w + 14} height={r.h + 14} rx={4} fill="#C9A24A" stroke={INK} strokeWidth={4} />
  <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="#FFFBEE" stroke={INK} strokeWidth={2.5} />
  <path d={`M${r.x + 10} ${r.y + r.h - 14} L${r.x + r.w * 0.35} ${r.y + r.h * 0.55} L${r.x + r.w * 0.55} ${r.y + r.h * 0.68} L${r.x + r.w - 10} ${r.y + 24}`} fill="none" stroke="#2EA85A" strokeWidth={5} strokeLinejoin="round" />
  <text x={r.x + r.w / 2} y={r.y + 20} textAnchor="middle" fill="#2A1A10" style={{ font: '900 15px "Inter"' }}>{label}</text>
</g> }
const Vending: React.FC<{ k: number; f: number }> = ({ k, f }) => { if (k <= 0) return null; const g = scr([1.8, Y_YOU, 0.95]), m = W.pxPerM(0.95); return <g transform={`translate(${g[0]} ${g[1]}) scale(${k})`}>
  <rect x={-0.3 * m} y={-1.5 * m} width={0.6 * m} height={1.5 * m} rx={8} fill="#E8473C" stroke={INK} strokeWidth={LW} />
  <rect x={-0.24 * m} y={-1.42 * m} width={0.34 * m} height={0.95 * m} rx={4} fill="#1E2A3A" stroke={INK} strokeWidth={3.5} />
  {Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => <rect key={r + '-' + c} x={-0.22 * m + c * 0.105 * m} y={-1.38 * m + r * 0.23 * m} width={0.08 * m} height={0.15 * m} rx={3} fill={['#F6C445', '#5AB0E8', '#6CC47A', '#FF8A3D'][(r + c) % 4]} stroke={INK} strokeWidth={2} />))}
  <rect x={0.14 * m} y={-1.3 * m} width={0.1 * m} height={0.18 * m} rx={3} fill="#2A2A34" stroke={INK} strokeWidth={2.5} />
  <circle cx={0.19 * m} cy={-1.0 * m} r={5} fill={Math.floor(f / 12) % 2 ? '#7CFF9E' : '#2E7E4A'} />
  <rect x={-0.22 * m} y={-0.35 * m} width={0.44 * m} height={0.14 * m} rx={4} fill="#2A2A34" stroke={INK} strokeWidth={3} />
  <text x={0} y={-1.54 * m} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke" style={{ font: '900 22px "Inter"' }}>SNACKS</text>
</g> }
const ShopDesk: React.FC<{ k: number; f: number }> = ({ k, f }) => { if (k <= 0) return null; const x = 0.5, y = Y_YOU, q = scr([x, y - 0.72, 0.6]); return <g opacity={k}>
  <g transform={`translate(0 ${(1 - k) * 40})`}>
    {(() => { const a = scr([x - 0.42, y - 0.72, 0.6]), b = scr([x + 0.42, y, 0.6]); return <g>
      <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={14} rx={4} fill="#A8743E" stroke={INK} strokeWidth={4} />
      <rect x={a[0] + 10} y={a[1] + 14} width={14} height={b[1] - a[1] - 14} fill="#7A4E26" stroke={INK} strokeWidth={3} />
      <rect x={b[0] - 24} y={a[1] + 14} width={14} height={b[1] - a[1] - 14} fill="#7A4E26" stroke={INK} strokeWidth={3} />
    </g> })()}
    <g transform={`translate(${q[0]} ${q[1]})`}>
      <ellipse cx={0} cy={-70} rx={110} ry={44} fill="#9AF0B0" opacity={0.2 + 0.06 * Math.sin(f * 0.6)} />
      <path d="M-96 0 L96 0 L88 -12 L-88 -12 Z" fill="#5E6878" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-82} y={-118} width={164} height={106} rx={10} fill="#C2CAD6" stroke={INK} strokeWidth={LW} />
      <text x={0} y={-74} textAnchor="middle" fill="#2E7E70" style={{ font: '900 22px "Inter"' }}>MY SHOP</text>
      <path d="M-22 -58 l8 0 l8 26 l26 0 l6 -18 l-36 0" fill="none" stroke="#2E7E70" strokeWidth={4} strokeLinejoin="round" />
      <circle cx={-2} cy={-26} r={4} fill="#2E7E70" /><circle cx={16} cy={-26} r={4} fill="#2E7E70" />
    </g>
  </g>
</g> }
const FlatModel: React.FC<{ k: number }> = ({ k }) => { if (k <= 0) return null; const g = scr([1.15, Y_YOU, 0.75]), m = W.pxPerM(0.75); return <g transform={`translate(${g[0]} ${g[1]}) scale(${k})`}>
  <rect x={-0.16 * m} y={-0.55 * m} width={0.32 * m} height={0.55 * m} fill="#4A3A6A" stroke={INK} strokeWidth={4} />
  <rect x={-0.24 * m} y={-0.6 * m} width={0.48 * m} height={0.06 * m} rx={3} fill="#5E4E80" stroke={INK} strokeWidth={3} />
  <rect x={-0.2 * m} y={-1.0 * m} width={0.4 * m} height={0.4 * m} fill="#F4E2C0" stroke={INK} strokeWidth={4} />
  <path d={`M${-0.25 * m} ${-1.0 * m} L0 ${-1.22 * m} L${0.25 * m} ${-1.0 * m} Z`} fill="#D9452B" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  {[[-0.12, -0.9], [0.04, -0.9], [-0.12, -0.76], [0.04, -0.76]].map(([x, y], i) => <rect key={i} x={x * m} y={y * m} width={0.08 * m} height={0.08 * m} fill="#FFE07A" stroke={INK} strokeWidth={2} />)}
  <rect x={-0.15 * m} y={-0.69 * m} width={0.3 * m} height={0.09 * m} rx={3} fill="#2EA85A" stroke={INK} strokeWidth={2} />
  <text x={0} y={-0.62 * m} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 13px "Inter"' }}>RENTED</text>
</g> }

// ------------------------------------------------------------ coins in flight (asset → your pile, his pile → liability)
const Stream: React.FC<{ f: number; from: [number, number]; to: [number, number]; start: number; period: number; stop: number }> = ({ f, from, to, start, period, stop }) => {
  if (f < start + 10 || f >= stop) return null
  return <g>{[0, 0.5].map((o) => { const u = (((f - start) / period) + o) % 1; if (u > 0.8) return null; const v = u / 0.8
    return <Coin key={o} x={lerp(from[0], to[0], v)} y={lerp(from[1], to[1], v) - Math.sin(v * Math.PI) * 70} s={0.95} tilt={Math.cos(f * 0.4 + o * 3)} /> })}</g>
}

// ------------------------------------------------------------ acting
const FR_KEYS: Key[] = (() => {
  const k: Key[] = [[0, 'idle', 'smiling']]
  for (let i = 1; i <= 5; i++) { k.push([buyAt(i) - 2, 'celebrate', 'smiling']); k.push([buyAt(i) + 22, i < 3 ? 'present' : i < 5 ? 'scratchHead' : 'shock', i < 3 ? 'smiling' : 'worried']) }
  k.push([END, 'despair', 'worried'])
  return k
})()
const YOU_KEYS: Key[] = (() => {
  const k: Key[] = [[0, 'idle', 'smiling']]
  for (let i = 1; i <= 5; i++) { k.push([buyAt(i) - 2, 'present', 'smiling']); k.push([buyAt(i) + 22, 'thumbsUp', 'smiling']) }
  k.push([END, 'celebrate', 'smiling'])
  return k
})()

// ============================================================ the scene
const Scene: React.FC<{ f: number }> = ({ f }) => {
  const yr = yrOf(f)
  const pop = f >= Y0 ? 1 + 0.15 * (1 - span(f, Y0 + (yr - 1) * YL, Y0 + (yr - 1) * YL + 8)) : 1
  const titleK = f < Y0 ? 1 : 0
  const endPop = f >= END && f < END + 12 ? 1.14 : 1
  const frFlow = flow(FR_ITEMS, f), yoFlow = flow(YOU_ITEMS, f)
  const t = span(f, Y0, END)

  const fAt = at(FR_X, Y_FR, ZP), fPose = act(f, FR_KEYS), fHand = handOf(fPose, fAt)
  const yAt = at(YOU_X, Y_YOU, ZP), yPose = act(f, YOU_KEYS)
  const frPile: [number, number] = [scr([PILE_X, 0, 0.25])[0], scr([PILE_X, Y_FR - 0.2, 0.25])[1]]
  const yoPile: [number, number] = [scr([PILE_X, 0, 0.25])[0], scr([PILE_X, Y_YOU - 0.2, 0.25])[1]]
  const P = (x: number, y: number, z = 0.6): [number, number] => scr([x, y, z]) as [number, number]
  // # where each item's coins go to / come from
  const frTo: Record<number, [number, number]> = { 1: [fHand.x, fHand.y], 2: P(-1.62, Y_FR - 1.6, 1.15), 3: P(0.75, Y_FR - 0.6, 0.55), 4: P(1.85, Y_FR - 1.05, 0.75), 5: P(-1.85, Y_FR - 0.5, 0.75) }
  const yoFrom: Record<number, [number, number]> = { 1: P(-1.6, Y_YOU - 1.65, 1.15), 2: P(1.8, Y_YOU - 0.3, 0.95), 3: P(0.5, Y_YOU - 0.95, 0.6), 4: P(1.15, Y_YOU - 0.9, 0.75), 5: P(0.11, Y_YOU - 1.65, 1.15) }
  const period = (v: number) => Math.round(lerp(34, 12, Math.min(1, Math.abs(v) / 700)))

  return (
    <Building cols={C} names={['FRIEND · BUYS STUFF', 'YOU · BUY ASSETS']}>
      <Counter y={Y_FR} label="HIS STUFF COSTS HIM / MONTH" v={money(frFlow)} col={frFlow < 0 ? '#FF8A9A' : '#FFFFFF'} sub={`THAT'S ${money(frFlow * 12)} A YEAR`} subCol="#FFB0B8" pop={endPop} />
      <Counter y={Y_YOU} label="YOUR ASSETS PAY YOU / MONTH" v={money(yoFlow, true)} col={yoFlow > 0 ? '#7CFF9E' : '#FFFFFF'} sub={`THAT'S ${money(yoFlow * 12, true)} A YEAR`} subCol="#B8FFC8" pop={endPop} />

      {/* ================= FRIEND floor */}
      <Rug x={-0.5} y={Y_FR} w={2.6} col="#C85AA0" edge="#9A3A7A" />
      <Tv f={f} k={popK(f, 2)} />
      <Suitcase k={popK(f, 5)} />
      <JetSki k={popK(f, 3)} />
      <WatchCase k={popK(f, 4)} f={f} />
      <CashPile x={frPile[0]} y={scr([PILE_X, Y_FR, 0.25])[1]} n={lerp(9, 0, Math.min(1, t * 1.15))} cols={3} s={0.85} />
      <Cast who="buyerHome" pose={fPose} at={fAt} f={f} seed={2} />
      {f >= buyAt(1) && fHand.y > faceOf(fPose, fAt).y + 70 && <Phone x={fHand.x} y={fHand.y - 8} s={fAt.scale / 0.5} f={f} />}
      {FR_ITEMS.map((it) => <Stream key={it.k} f={f} from={frPile} to={frTo[it.k]} start={buyAt(it.k)} period={period(it.v)} stop={END} />)}

      {/* ================= YOU floor */}
      <Rug x={-0.5} y={Y_YOU} w={2.6} col="#2E6EA8" edge="#1E4E80" />
      <FloorLamp x={-2.0} y={Y_YOU} />
      <Shares k={popK(f, 1)} x0={-1.82} label="SHARES" />
      <Shares k={popK(f, 5)} x0={-0.1} label="SHARES" />
      <Vending k={popK(f, 2)} f={f} />
      <FlatModel k={popK(f, 4)} />
      <ShopDesk k={popK(f, 3)} f={f} />
      <CashPile x={yoPile[0]} y={scr([PILE_X, Y_YOU, 0.25])[1]} n={lerp(2, 14, t * t)} cols={3} s={0.85} />
      <Cast who="heroHome" pose={yPose} at={yAt} f={f} seed={1} />
      {YOU_ITEMS.map((it) => <Stream key={it.k} f={f} from={yoFrom[it.k]} to={yoPile} start={buyAt(it.k)} period={period(it.v)} stop={END} />)}

      {/* ================= tags: what each one bought, and what it does to their month */}
      {FR_ITEMS.map((it) => <MoneyTag key={it.k} f={f} a={buyAt(it.k)} x={scr([0.25, 0, 0])[0]} y={scr([0, Y_FR - 1.3, 0.4])[1]} text={`${it.name} ${money(it.v)}/MO`} fs={32} life={46} />)}
      {YOU_ITEMS.map((it) => <MoneyTag key={it.k} f={f} a={buyAt(it.k)} x={scr([0.25, 0, 0])[0]} y={scr([0, Y_YOU - 1.3, 0.4])[1]} text={`${it.name} ${money(it.v, true)}/MO`} good fs={32} life={46} />)}
      {(() => { const q = scr([FR_X + 1.0, Y_FR - 1.5, 0.6]); return <>
        <Bubble f={f} a={buyAt(1) + 2} b={buyAt(1) + 30} x={q[0]} y={q[1]} text="I DESERVE IT!" fs={28} />
        <Bubble f={f} a={END - 10} b={FREEZE} x={q[0]} y={q[1]} text="WHERE'S MY MONEY?" fs={28} jig={2} />
      </> })()}
      {(() => { const q = scr([YOU_X + 1.0, Y_YOU - 1.5, 0.6]); return <Bubble f={f} a={END - 4} b={FREEZE} x={q[0]} y={q[1]} text="MONEY WHILE I SLEEP" fs={28} /> })()}

      {/* ================= header */}
      <LoopHud l1="SAME PAYCHECK." l2="ASSET vs LIABILITY" titleK={titleK} yr={0} ny={0} pop={pop} sub="EXAMPLE NUMBERS" pill={`YEAR ${Math.max(1, yr)}`} />
    </Building>
  )
}
void getPose

export const AssetLoop: React.FC = () => {
  const f = useCurrentFrame()
  return <LoopFrame f={f} freeze={FREEZE} Scene={Scene}
    card={<EndCard f={f} l1="Assets put money" l1b="in your pocket." l2="Liabilities take it" l3="out of your pocket." />} />
}
