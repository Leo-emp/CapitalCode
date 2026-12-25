// ============================================================
// COVER — "Why IKEA Makes You Build It Yourself" (story Short, owner said "package ikea with cc cover mix style" 2026-12-04).
// MIX style: one scene that answers the title at a glance.
// Main idea (the title's answer): the flat box makes YOU do IKEA's work — you drive it home (no delivery) and you
// build it (no factory worker) — for free, on your Saturday.
// Picture: your living room floor late at night (wall clock near midnight); our hero standing, sweating, worried,
// holding the wordless manual; the bookcase half-built beside him with the unfitted shelves leaning on it;
// the opened flat box, torn screw bag, spilled screws and hex key on the floor in front.
// Fact card (from the script, s12 + s14): "DELIVERY: YOU / BUILDING: YOU".
// Headline adds to the title, doesn't repeat it: "YOU ARE IKEA-S FREE WORKER" (v2 owner 2026-12-04: hero bigger, better headline)
// Props = the IKEA video's own drawings (art/diorama/storyikea/props.tsx).
// Palette: palcheck "#9CC4A4" → white-orange (76, split-complementary, not RECENT).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { WoodFloor, Bookcase, FlatBox, ScrewBag, Screw, HexKey, Manual, Clock, Plant, BB } from '../../diorama/storyikea/props'

const FLOOR = 1330 // # where the wall meets the floor

const IKEA = pair3('Why IKEA Makes You Build It Yourself', 'ik2', 'Your living room near midnight: our hero sweating and worried, holding the IKEA manual, next to a half-built bookcase with shelves leaning on it; opened flat box, torn screw bag, screws and hex key on the floor; card DELIVERY: YOU / BUILDING: YOU. "YOU ARE IKEA-S FREE WORKER" (v2 owner 2026-12-04: hero bigger, better headline)', () => (
  <g>
    {/* # sage living-room wall, warm lamp light from the left */}
    <Bg c="tall" id="ik2" top="#9CC4A4" bottom="#C8E0C4" spot={{ x: 300, color: '#FFF4D8', o: 0.3 }} vig={0.3} />
    {/* # wainscot + skirting board */}
    <rect x={0} y={FLOOR - 260} width={1080} height={260} fill="#F4EEDF" />
    <rect x={0} y={FLOOR - 276} width={1080} height={20} fill="#FFFFFF" stroke="#D8CEB6" strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={40 + k * 180} y={FLOOR - 234} width={140} height={190} rx={6} fill="#EFE7D4" stroke="#DCD0B6" strokeWidth={5} />)}
    <rect x={0} y={FLOOR - 30} width={1080} height={30} fill="#FFFFFF" stroke="#D8CEB6" strokeWidth={3} />
    {/* # wall clock: almost midnight — the whole day went on this */}
    <Clock x={170} y={760} s={0.95} h={11.8} />
    {/* # standing lamp glow, right corner */}
    <g><path d="M990 1330 V820" stroke={INK} strokeWidth={10} /><path d="M930 820 L1050 820 L1020 720 L960 720 Z" fill="#F2B83A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={990} cy={830} rx={150} ry={60} fill="#FFF1B8" opacity={0.35} /></g>
    {/* # wooden floor */}
    <WoodFloor y={FLOOR} />
    <Plant x={1000} y={1560} s={0.9} />
    {/* # the half-built bookcase: frame up, back half on, shelves still leaning on its side */}
    <Bookcase x={660} y={1470} s={1.05} p={0.55} />
    {/* # our hero: worried, sweating, holding the wordless manual */}
    <Person pose="hold" face="worried" x={270} y={1650} head={165}
      hold={(h) => <Manual x={h.x + 60} y={h.y - 30} s={0.45} r={-6} step={7} mess />} />
    <path d="M372 930 q18 34 0 52 q-18 -18 0 -52 Z" fill="#8FD3FF" stroke={INK} strokeWidth={5} />
    <path d="M196 960 q14 26 0 40 q-14 -14 0 -40 Z" fill="#8FD3FF" stroke={INK} strokeWidth={4} />
    {/* # floor clutter in front: the opened flat box lying down, torn screw bag, screws, hex key */}
    <FlatBox x={600} y={1580} s={0.62} r={-82} open={1} />
    <ScrewBag x={90} y={1610} s={0.55} r={-14} torn={1} />
    {[[300, 1610, 30], [360, 1598, 110], [420, 1618, 70], [250, 1626, 150], [470, 1604, 20]].map(([x, y, r], k) => <Screw key={k} x={x} y={y} r={r} s={0.9} />)}
    <HexKey x={420} y={1585} r={64} s={0.75} />
    {/* # the fact card: who did the work */}
    <g transform="rotate(4 880 1500)"><rect x={710} y={1408} width={340} height={168} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={880} y={1478} textAnchor="middle" style={BB(60)} fill="#1E2A44">DELIVERY: YOU</text>
      <text x={880} y={1548} textAnchor="middle" style={BB(60)} fill="#E8642A">BUILDING: YOU</text></g>
    <Head p="white-orange" lines={[{ t: "YOU'RE IKEA'S", size: 170 }, { t: 'FREE WORKER.', size: 190 }]} x={540} y={300} />
  </g>
))

export const IKEA1204: V2[] = [...IKEA]
