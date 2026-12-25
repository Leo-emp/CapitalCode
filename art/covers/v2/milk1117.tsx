// ============================================================
// COVER — "Why Supermarkets Put the Milk at the Back" (Short, owner 2026-11-17: "package the milk short video").
// MIX style. Main idea: the milk is bait at the far end, so the long walk past shelf after shelf fills your basket.
// Picture: a long aisle in perspective; at the far end a glowing MILK fridge in a spotlight (the bait);
// shelves of colourful products + SALE tags on both sides; our hero in front, worried, holding a basket that
// is already overflowing. Floor tag from facts.json f_55: every extra 55 ft ≈ +$1 unplanned.
// Palette: palcheck "#2B6CB0" → white-orange (complementary, not RECENT).
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const VX = 540, FAR_L = 390, FAR_R = 690, FAR_T = 880, FAR_B = 1080 // # back wall of the aisle
const COLS = ['#E0242A', '#FFC93C', '#2FA84F', '#FF8A1F', '#3FA9F5', '#C04AE0', '#FF5FA2', '#FFFFFF']

// # one side of the aisle: shelf face in perspective, 4 rows of products drawn as quads that follow the shelf lines
const Side: React.FC<{ right?: boolean }> = ({ right }) => {
  const xr = (u: number) => (right ? 1080 - (1080 - FAR_R) * u : FAR_L * u)
  const top = (u: number) => 560 + (FAR_T - 560) * u
  const bot = (u: number) => 1700 + (FAR_B - 1700) * u
  const line = (u: number, r: number) => top(u) + (bot(u) - top(u)) * (r / 4) // # shelf r's y at depth u
  const face = `M${xr(0)} ${top(0)} L${xr(1)} ${top(1)} L${xr(1)} ${bot(1)} L${xr(0)} ${bot(0)} Z`
  const items: React.ReactNode[] = []
  const us = [0.02, 0.16, 0.29, 0.4, 0.5, 0.59, 0.67, 0.74, 0.8, 0.86, 0.91, 0.96]
  for (let i = 0; i < us.length - 1; i++) {
    const g = (us[i + 1] - us[i]) * 0.14, u0 = us[i] + g, u1 = us[i + 1] - g
    for (let r = 1; r <= 4; r++) {
      const h0 = (line(u0, r) - line(u0, r - 1)) * 0.7, h1 = (line(u1, r) - line(u1, r - 1)) * 0.7
      const b0 = line(u0, r) - 5, b1 = line(u1, r) - 5
      const c = COLS[(i * 3 + r * 5 + (right ? 2 : 0)) % COLS.length]
      const sw = Math.max(2, 5 * (1 - u0))
      items.push(<g key={`${i}-${r}`} strokeLinejoin="round">
        <path d={`M${xr(u0)} ${b0} L${xr(u1)} ${b1} L${xr(u1)} ${b1 - h1} L${xr(u0)} ${b0 - h0} Z`} fill={c} stroke={INK} strokeWidth={sw} />
        <path d={`M${xr(u0)} ${b0 - h0 * 0.55} L${xr(u1)} ${b1 - h1 * 0.55} L${xr(u1)} ${b1 - h1 * 0.32} L${xr(u0)} ${b0 - h0 * 0.32} Z`} fill="#FFFFFF" opacity={0.75} />
      </g>)
    }
  }
  return <g strokeLinejoin="round">
    <path d={face} fill="#7A4A2A" stroke={INK} strokeWidth={8} />
    {items}
    {[1, 2, 3].map((r) => <path key={r} d={`M${xr(0)} ${line(0, r)} L${xr(1)} ${line(1, r)}`} stroke={INK} strokeWidth={7} />)}
  </g>
}

// # SALE tag hanging off a shelf edge
const Sale: React.FC<{ x: number; y: number; s: number; r: number; t?: string }> = ({ x, y, s, r, t = 'SALE' }) =>
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-70} y={-34} width={140} height={68} rx={10} fill="#FFE04A" stroke={INK} strokeWidth={6} />
    <text x={0} y={22} textAnchor="middle" style={{ font: '400 60px "Bebas Neue"' }} fill="#E0242A">{t}</text></g>

// # milk carton (the bait)
const Carton: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-30 0 L-30 -90 L0 -120 L30 -90 L30 0 Z" fill="#FFFFFF" /><path d="M-30 -90 L30 -90" fill="none" />
    <rect x={-30} y={-62} width={60} height={30} fill="#3FA9F5" /></g>

const MILK = pair3('Why Supermarkets Put the Milk at the Back', 'mk1', 'A long supermarket aisle in perspective; at the far end a glowing MILK fridge in a spotlight (the bait); colourful shelves and SALE tags on both sides; our hero in front, worried, holding an overflowing basket; floor tag "EVERY 55 FT = +$1": "THE MILK IS BAIT."', () => (
  <g>
    <Bg c="tall" id="mk1" top="#2B6CB0" bottom="#0E2A55" spot={{ x: 540, color: '#FFF4C8', o: 0.3 }} vig={0.35} />
    {/* # floor in perspective + tiles */}
    <path d={`M${FAR_L} ${FAR_B} L${FAR_R} ${FAR_B} L1080 1700 L1080 1920 L0 1920 L0 1700 Z`} fill="#D8D2C2" stroke={INK} strokeWidth={8} />
    {[0.2, 0.42, 0.62, 0.8].map((t, k) => { const y = FAR_B + (1700 - FAR_B) * t; const xl = FAR_L * (1 - t), xr = 1080 - (1080 - FAR_R) * (1 - t)
      return <path key={k} d={`M${xl} ${y} L${xr} ${y}`} stroke="#B8B0A0" strokeWidth={4} /> })}
    {/* # the back wall + glowing milk fridge (the bait) */}
    <rect x={FAR_L} y={FAR_T} width={FAR_R - FAR_L} height={FAR_B - FAR_T} fill="#E9F4FF" stroke={INK} strokeWidth={7} />
    <circle cx={VX} cy={980} r={210} fill="#FFFFFF" opacity={0.28} />
    <rect x={FAR_L + 22} y={FAR_T + 50} width={FAR_R - FAR_L - 44} height={FAR_B - FAR_T - 62} rx={8} fill="#BFE6FF" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5].map((k) => <Carton key={k} x={FAR_L + 60 + k * 36} y={1000} s={0.38} />)}
    {[0, 1, 2, 3, 4, 5].map((k) => <Carton key={`b${k}`} x={FAR_L + 60 + k * 36} y={1060} s={0.38} />)}
    <rect x={FAR_L + 50} y={FAR_T - 62} width={FAR_R - FAR_L - 100} height={74} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text x={VX} y={FAR_T - 4} textAnchor="middle" style={{ font: '400 68px "Bebas Neue"' }} fill="#1E5AA8">MILK</text>
    {/* # shelves */}
    <Side /><Side right />
    <Sale x={250} y={1010} s={0.9} r={-8} /><Sale x={850} y={1150} s={1} r={7} t="2 FOR 1" /><Sale x={130} y={1420} s={1.15} r={6} />
    {/* # dashed walking path to the milk + the cost tag */}
    <path d={`M560 1660 C 600 1450, 520 1250, ${VX} 1090`} fill="none" stroke="#FF8A1F" strokeWidth={14} strokeDasharray="34 24" strokeLinecap="round" />
    <g transform="rotate(-4 790 1560)"><rect x={640} y={1500} width={330} height={122} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={805} y={1552} textAnchor="middle" style={{ font: '400 48px "Bebas Neue"' }} fill="#1E2A44">EVERY 55 FT</text>
      <text x={805} y={1606} textAnchor="middle" style={{ font: '400 56px "Bebas Neue"' }} fill="#E0242A">= +$1 SPENT</text></g>
    {/* # our hero: came for milk, basket already overflowing */}
    <Person pose="hold" face="worried" x={360} y={1650} head={112}
      hold={(h) => <g stroke={INK} strokeWidth={6} strokeLinejoin="round" transform="translate(-30 10)">
        <rect x={h.x - 34} y={h.y - 92} width={40} height={80} rx={6} fill="#FF5FA2" /><rect x={h.x + 8} y={h.y - 110} width={52} height={96} rx={6} fill="#FFC93C" />
        <circle cx={h.x + 84} cy={h.y - 40} r={30} fill="#2FA84F" /><rect x={h.x - 72} y={h.y - 70} width={44} height={60} rx={6} fill="#3FA9F5" />
        <path d={`M${h.x - 90} ${h.y - 20} L${h.x + 120} ${h.y - 20} L${h.x + 96} ${h.y + 80} L${h.x - 66} ${h.y + 80} Z`} fill="#E0242A" />
        <path d={`M${h.x - 50} ${h.y - 20} Q ${h.x + 15} ${h.y - 120} ${h.x + 80} ${h.y - 20}`} fill="none" strokeWidth={8} /></g>} />
    <Head p="white-orange" lines={[{ t: 'THE MILK', size: 200 }, { t: 'IS BAIT.', size: 230 }]} x={540} y={290} />
  </g>
))

export const MILK1117: V2[] = [...MILK]
