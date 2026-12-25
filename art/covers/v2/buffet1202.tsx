// ============================================================
// COVER — "Why the Buffet Manager Smiles When You Walk In" (story Short, owner said "package it" 2026-12-02).
// MIX style, built like the approved milk cover (owner reference 2026-11-23): one scene in perspective,
// the bait glowing at the far end, a 2-line punch headline, one fact card, a mid-size worried hero.
// Main idea (the title's answer): the buffet is laid out so you fill up on cheap food first —
// the expensive steak + lobster wait at the very end, and the manager smiles because you never get there hungry.
// Picture: a buffet line running away from us; big trays of bread, potatoes, rice, pasta in front (cheap, huge);
// at the far end, under red velvet and a gold spotlight, the steak + lobster with the manager smiling behind them;
// our hero in front, worried, holding a plate already piled high with carbs.
// Fact card from facts.json f_potato / f_steak (The Hustle): potatoes 30¢ a serving, steak $2.25.
// Food = the buffet video's own polished food (art/diorama/storybuffet/bfood.tsx + luxfood.tsx).
// Palette: palcheck "#F7C89A" → white-mint (76, split-complementary, not RECENT; airport used white-cyan).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Food, Pile } from '../../diorama/storybuffet/bfood'
import { LuxLobster, SteakCut } from '../../diorama/storybuffet/luxfood'
import type { FoodKind } from '../../diorama/story/kit'

const VX = 540, FAR_L = 380, FAR_R = 700, FAR_T = 800, FAR_B = 1060 // # the far end of the line (the good stuff)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

// # one side of the buffet line: a steel counter running into the distance with food trays on it, smaller with depth
const Counter: React.FC<{ right?: boolean; kinds: FoodKind[] }> = ({ right, kinds }) => {
  const m = (x: number) => (right ? 1080 - x : x) // # mirror for the right side
  // # counter-top edges: inner (aisle) edge and outer edge, near (u=0, y 1480) → far (u=1, y FAR_B)
  const yT = (u: number) => lerp(1480, FAR_B + 10, u)
  const xIn = (u: number) => lerp(270, FAR_L + 30, u), xOut = (u: number) => lerp(-140, FAR_L - 40, u)
  const face = (u: number) => lerp(330, 46, u) // # the side panel facing the aisle runs down to the floor
  const top = `M${m(xOut(0))} ${yT(0)} L${m(xIn(0))} ${yT(0)} L${m(xIn(1))} ${yT(1)} L${m(xOut(1))} ${yT(1)} Z`
  const front = `M${m(xIn(0))} ${yT(0)} L${m(xIn(1))} ${yT(1)} L${m(xIn(1))} ${yT(1) + face(1)} L${m(xIn(0))} ${yT(0) + face(0)} Z`
  const us = [0.04, 0.36, 0.6, 0.78]
  return <g strokeLinejoin="round">
    <path d={front} fill="#7E8C9C" stroke={INK} strokeWidth={7} />
    {/* # panels on the front face */}
    {[0.12, 0.42, 0.66].map((u) => <path key={u} d={`M${m(xIn(u))} ${yT(u) + 16} L${m(xIn(u + 0.18))} ${yT(u + 0.18) + 10} L${m(xIn(u + 0.18))} ${yT(u + 0.18) + face(u + 0.18) - 10} L${m(xIn(u))} ${yT(u) + face(u) - 16} Z`} fill="#97A4B3" stroke={INK} strokeWidth={4} />)}
    <path d={top} fill="#DDE4EC" stroke={INK} strokeWidth={7} />
    {/* # a tray of food at each depth: steel pan + a heap of the same dish, scaled with distance */}
    {us.map((u, i) => {
      const s = lerp(1.3, 0.5, u), cx = m(lerp(80, FAR_L - 10, u)), cy = yT(u) - 6
      return <g key={i}>
        <ellipse cx={cx} cy={cy} rx={120 * s} ry={26 * s} fill="#AEB9C6" stroke={INK} strokeWidth={Math.max(2, 5 * s)} />
        <ellipse cx={cx} cy={cy - 4 * s} rx={106 * s} ry={19 * s} fill="#C9D3DE" />
        {[-46, 46, 0].map((dx, k) => <Food key={k} kind={kinds[i]} x={cx + dx * s} y={cy - (k === 2 ? 20 : 2) * s} s={s * (k === 2 ? 1.05 : 0.95)} />)}
      </g>
    })}
  </g>
}

const BUFFET = pair3('Why the Buffet Manager Smiles When You Walk In', 'bf1', 'A buffet line in perspective: huge trays of bread, potatoes, rice, pasta in front; at the far end under red velvet and a gold spotlight, the steak + lobster with the manager smiling behind them; our hero in front, worried, holding a plate already piled with carbs; card: POTATOES 30¢ / STEAK $2.25. "STEAK LAST. ON PURPOSE."', () => (
  <g>
    {/* # warm peach restaurant wall */}
    <Bg c="tall" id="bf1" top="#F7C89A" bottom="#FFE6C4" spot={{ x: 540, color: '#FFF4D8', o: 0.35 }} vig={0.28} />
    {/* # pendant lamps converging to the far end */}
    {[200, 380, 700, 880].map((x, k) => { const y = k === 0 || k === 3 ? 640 : 720, r = k === 0 || k === 3 ? 46 : 30
      return <g key={x}><path d={`M${x} 0 L${x} ${y - r}`} stroke={INK} strokeWidth={5} /><path d={`M${x - r} ${y} Q${x} ${y - r * 1.6} ${x + r} ${y} Z`} fill="#2F4A3A" stroke={INK} strokeWidth={5} />
        <ellipse cx={x} cy={y + 4} rx={r * 0.7} ry={r * 0.22} fill="#FFF1B8" /></g> })}
    {/* # tiled floor in perspective */}
    <path d={`M${FAR_L} ${FAR_B} L${FAR_R} ${FAR_B} L1080 1700 L1080 1920 L0 1920 L0 1700 Z`} fill="#F6E9D2" stroke={INK} strokeWidth={8} />
    {[0.16, 0.36, 0.58, 0.8].map((t, k) => { const y = FAR_B + (1700 - FAR_B) * t; const xl = FAR_L * (1 - t), xr = 1080 - (1080 - FAR_R) * (1 - t)
      return <path key={k} d={`M${xl} ${y} L${xr} ${y}`} stroke="#E2CDA8" strokeWidth={5} /> })}
    {[-2, -1, 0, 1, 2].map((k) => <path key={k} d={`M${VX + k * 60} ${FAR_B} L${VX + k * 330} 1920`} stroke="#E2CDA8" strokeWidth={5} />)}
    {/* # the far end: red velvet, gold spotlight, the steak + lobster on a gold counter, manager smiling behind */}
    <rect x={FAR_L} y={FAR_T} width={FAR_R - FAR_L} height={FAR_B - FAR_T} fill="#A81E34" stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${FAR_L + 20 + k * 70} ${FAR_T} Q${FAR_L + 50 + k * 70} ${FAR_T + 120} ${FAR_L + 20 + k * 70} ${FAR_B - 60}`} stroke="#7A1024" strokeWidth={16} fill="none" opacity={0.6} />)}
    <path d={`M${VX - 50} ${FAR_T} L${VX - 170} ${FAR_B - 60} L${VX + 170} ${FAR_B - 60} L${VX + 50} ${FAR_T} Z`} fill="#FFE7A0" opacity={0.35} />
    <Person who="owner" pose="idle" face="smug" x={VX} y={FAR_B - 40} head={46} />
    <rect x={FAR_L + 10} y={FAR_B - 70} width={FAR_R - FAR_L - 20} height={30} fill="#F4C15A" stroke={INK} strokeWidth={5} />
    <rect x={FAR_L + 10} y={FAR_B - 40} width={FAR_R - FAR_L - 20} height={40} fill="#8A2030" stroke={INK} strokeWidth={5} />
    <SteakCut x={VX - 75} y={FAR_B - 68} s={1.25} />
    <LuxLobster id="bf1-lb" x={VX + 85} y={FAR_B - 66} s={0.27} />
    <circle cx={VX} cy={FAR_B - 110} r={190} fill="#FFF4C8" opacity={0.16} />
    {/* # the two counters running down the line: cheap carbs, biggest at the front */}
    <Counter kinds={['potato', 'bread', 'pasta', 'rice']} />
    <Counter right kinds={['bread', 'rice', 'potato', 'pasta']} />
    {/* # the fact card */}
    <g transform="rotate(-4 820 1560)"><rect x={650} y={1478} width={340} height={164} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={820} y={1546} textAnchor="middle" style={{ font: '400 58px "Bebas Neue"' }} fill="#1E2A44">POTATOES 30¢</text>
      <text x={820} y={1614} textAnchor="middle" style={{ font: '400 58px "Bebas Neue"' }} fill="#E5484D">STEAK $2.25</text></g>
    {/* # our hero: worried, plate already piled with carbs before reaching the steak */}
    <Person pose="hold" face="worried" x={360} y={1660} head={108}
      hold={(h) => <Pile x={h.x + 40} y={h.y - 4} items={['bread', 'potato', 'rice', 'pasta', 'bread', 'potato']} n={6} s={1.1} />} />
    <Head p="white-mint" lines={[{ t: 'STEAK LAST.', size: 190 }, { t: 'ON PURPOSE.', size: 190 }]} x={540} y={290} />
  </g>
))

export const BUFFET1202: V2[] = [...BUFFET]
