// ============================================================
// COVER — "Why Your Airport Sandwich Costs 15 Dollars" (story Short, owner said "package it" 2026-11-23).
// MIX style, built like the approved milk cover (owner reference 2026-11-23): one scene in perspective.
// Main idea: past security you're stuck, so the gate cafe can charge $15 — and the airport takes a cut.
// Picture: a long airport concourse past security, glass roof onto a sunset sky; glowing
// shop fronts on both sides; at the far end the GATE CAFE in a spotlight with its "SANDWICH $15" board
// (the trap, like the milk fridge); our hero in front, worried, holding the $15 sandwich.
// Fact card from facts.json f_rent (ACI-NA 2019): the airport keeps ~12¢ of every $1 of sales.
// Palette: palcheck "#F59A3A" → white-cyan (88, complementary, not RECENT).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Sandwich } from '../../diorama/storyairport/storyairport'

const VX = 540, FAR_L = 380, FAR_R = 700, FAR_T = 860, FAR_B = 1090 // # the far end of the concourse (gate cafe)
const SIGNS = ['#E5484D', '#2FA84F', '#3FA9F5', '#C04AE0', '#FFC93C', '#FF7A59']

// # one side of the concourse: wall in perspective with glass shop fronts and coloured signs, getting smaller with depth
const Side: React.FC<{ right?: boolean }> = ({ right }) => {
  const xr = (u: number) => (right ? 1080 - (1080 - FAR_R) * u : FAR_L * u)
  const top = (u: number) => 600 + (FAR_T - 600) * u
  const bot = (u: number) => 1700 + (FAR_B - 1700) * u
  const at = (u: number, k: number) => top(u) + (bot(u) - top(u)) * k // # height fraction k at depth u
  const quad = (u0: number, u1: number, k0: number, k1: number) =>
    `M${xr(u0)} ${at(u0, k0)} L${xr(u1)} ${at(u1, k0)} L${xr(u1)} ${at(u1, k1)} L${xr(u0)} ${at(u0, k1)} Z`
  const us = [0.0, 0.3, 0.52, 0.68, 0.8, 0.9, 1.0]
  const shops: React.ReactNode[] = []
  for (let i = 0; i < us.length - 1; i++) {
    const g = (us[i + 1] - us[i]) * 0.08, u0 = us[i] + g, u1 = us[i + 1] - g
    const sw = Math.max(2, 7 * (1 - u0))
    shops.push(<g key={i} strokeLinejoin="round">
      {/* # sign band, glass window, a lit inside */}
      <path d={quad(u0, u1, 0.08, 0.22)} fill={SIGNS[(i * 2 + (right ? 1 : 0)) % SIGNS.length]} stroke={INK} strokeWidth={sw} />
      <path d={quad(u0, u1, 0.26, 0.86)} fill="#FFF1C8" stroke={INK} strokeWidth={sw} />
      <path d={quad(u0 + (u1 - u0) * 0.15, u0 + (u1 - u0) * 0.4, 0.3, 0.6)} fill="#FFFFFF" opacity={0.6} />
      {/* # goods on two shelves inside each window (busy like the milk aisle) */}
      {[0.5, 0.78].map((k) => [0, 1, 2, 3].map((j) => { const a = u0 + (u1 - u0) * (0.08 + j * 0.23), b = a + (u1 - u0) * 0.17
        return <path key={`${k}-${j}`} d={quad(a, b, k - 0.16, k)} fill={SIGNS[(i * 3 + j * 2 + (k > 0.6 ? 1 : 0) + (right ? 2 : 0)) % SIGNS.length]} stroke={INK} strokeWidth={Math.max(1.5, sw * 0.6)} /> }))}
      {[0.5, 0.78].map((k) => <path key={`l${k}`} d={`M${xr(u0)} ${at(u0, k)} L${xr(u1)} ${at(u1, k)}`} stroke={INK} strokeWidth={Math.max(1.5, sw * 0.7)} />)}
    </g>)
  }
  return <g strokeLinejoin="round">
    <path d={`M${xr(0)} ${top(0)} L${xr(1)} ${top(1)} L${xr(1)} ${bot(1)} L${xr(0)} ${bot(0)} Z`} fill="#C9D3DE" stroke={INK} strokeWidth={8} />
    {shops}
  </g>
}

const AIRPORT = pair3('Why Your Airport Sandwich Costs 15 Dollars', 'aps1', 'A long airport concourse past security in perspective, glass roof onto a sunset sky; at the far end the GATE CAFE glows in a spotlight with a "SANDWICH $15" board (the trap); our hero in front, worried, holding the $15 sandwich; card: AIRPORT TAKES 12¢ OF EVERY $1. "YOU\'RE STUCK. THEY KNOW."', () => (
  <g>
    {/* # sunset sky seen through the glass roof */}
    <Bg c="tall" id="aps1" top="#F59A3A" bottom="#FFD27A" spot={{ x: 540, color: '#FFF4C8', o: 0.3 }} vig={0.3} />
    {/* # roof glazing bars converging to the far end */}
    {[-1, -0.5, 0, 0.5, 1].map((k) => <path key={k} d={`M${VX + k * 900} 0 L${VX + k * 160} ${FAR_T}`} stroke={INK} strokeWidth={6} opacity={0.35} />)}
    {/* # glossy floor in perspective */}
    <path d={`M${FAR_L} ${FAR_B} L${FAR_R} ${FAR_B} L1080 1700 L1080 1920 L0 1920 L0 1700 Z`} fill="#E9EEF3" stroke={INK} strokeWidth={8} />
    {[0.18, 0.4, 0.62, 0.82].map((t, k) => { const y = FAR_B + (1700 - FAR_B) * t; const xl = FAR_L * (1 - t), xr = 1080 - (1080 - FAR_R) * (1 - t)
      return <path key={k} d={`M${xl} ${y} L${xr} ${y}`} stroke="#C9D3DE" strokeWidth={4} /> })}
    <path d={`M${VX - 40} ${FAR_B} L${VX - 260} 1700 L${VX + 260} 1700 L${VX + 40} ${FAR_B} Z`} fill="#FFFFFF" opacity={0.35} />
    {/* # the far end: the gate cafe glowing in a spotlight, its board showing the $15 sandwich */}
    <rect x={FAR_L} y={FAR_T} width={FAR_R - FAR_L} height={FAR_B - FAR_T} fill="#FF7A59" stroke={INK} strokeWidth={7} />
    <circle cx={VX} cy={975} r={220} fill="#FFFFFF" opacity={0.25} />
    <rect x={FAR_L + 24} y={FAR_T + 24} width={FAR_R - FAR_L - 48} height={120} rx={10} fill="#2F3A3A" stroke={INK} strokeWidth={6} />
    <text x={VX} y={FAR_T + 76} textAnchor="middle" style={{ font: '400 46px "Bebas Neue"', letterSpacing: 2 }} fill="#FFFFFF">SANDWICH</text>
    <text x={VX} y={FAR_T + 130} textAnchor="middle" style={{ font: '400 62px "Bebas Neue"' }} fill="#FFD25A">$15</text>
    <rect x={FAR_L + 24} y={FAR_T + 160} width={FAR_R - FAR_L - 48} height={70} rx={8} fill="#F6CB86" stroke={INK} strokeWidth={6} />
    <rect x={FAR_L + 50} y={FAR_T - 62} width={FAR_R - FAR_L - 100} height={74} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text x={VX} y={FAR_T - 4} textAnchor="middle" style={{ font: '400 62px "Bebas Neue"' }} fill="#E5484D">GATE CAFE</text>
    {/* # shop fronts down both sides */}
    <Side /><Side right />
    {/* # dashed walk to the cafe */}
    <path d={`M600 1660 C 640 1450, 520 1260, ${VX} 1100`} fill="none" stroke="#FF7A59" strokeWidth={14} strokeDasharray="34 24" strokeLinecap="round" />
    {/* # the fact card */}
    <g transform="rotate(-4 800 1560)"><rect x={630} y={1490} width={360} height={140} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={810} y={1546} textAnchor="middle" style={{ font: '400 50px "Bebas Neue"' }} fill="#1E2A44">AIRPORT TAKES</text>
      <text x={810} y={1606} textAnchor="middle" style={{ font: '400 56px "Bebas Neue"' }} fill="#E5484D">12¢ OF EVERY $1</text></g>
    {/* # our hero: starving, worried, holding the $15 sandwich with its price tag */}
    <Person pose="hold" face="worried" x={330} y={1650} head={112}
      hold={(h) => <g>
        <Sandwich x={h.x + 30} y={h.y - 10} s={1.5} />
        <g transform={`translate(${h.x + 130} ${h.y - 120}) rotate(10)`}><rect x={-58} y={-34} width={116} height={68} rx={10} fill="#E5484D" stroke={INK} strokeWidth={6} />
          <text y={22} textAnchor="middle" style={{ font: '400 60px "Bebas Neue"' }} fill="#FFFFFF">$15</text></g></g>} />
    <Head p="white-cyan" lines={[{ t: "YOU'RE STUCK.", size: 160 }, { t: 'THEY KNOW.', size: 200 }]} x={540} y={290} />
  </g>
))

export const AIRPORT1123: V2[] = [...AIRPORT]
