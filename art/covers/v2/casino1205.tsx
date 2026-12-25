// ============================================================
// COVER — "Why Casinos Make You Play With Chips Instead of Cash" (story Short, 2026-12-05).
// MIX style: one scene that answers the title at a glance.
// Main idea (the title's answer): a chip doesn't feel like money, so losing it barely hurts — the casino swaps
// your cash for plastic so you bet more.
// Picture: the casino floor (wine wall, chandeliers, slot row); our hero, relaxed and smiling, shrugging while
// a tall stack of red $5 chips slides away; on the right two "pain" cards from the video itself:
// "$100 IN CHIPS" with the gauge low (green) and "$32 IN CASH" with the gauge high (red) — the story's payoff (s20–s23).
// Headline adds to the title, doesn't repeat it: "CHIPS DON'T FEEL LIKE MONEY."
// Props = the casino video's own drawings (art/diorama/storychips/props.tsx).
// Palette: palcheck "#2A1424" → white-mint (80, complementary pop, not RECENT). Dark bg fits a "loss" story.
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { CasinoWall, Chandelier, Carpet, SlotRow, ChipStack, Chip, Card, Gauge, Glow, BB } from '../../diorama/storychips/props'

// # one "pain" card: a white tag with a label on top and the pain gauge under it
const PainCard: React.FC<{ x: number; y: number; label: string; v: number; c: string; r?: number }> = ({ x, y, label, v, c, r = 0 }) => (
  <g transform={`rotate(${r} ${x} ${y})`}>
    <rect x={x - 200} y={y - 150} width={400} height={300} rx={22} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <text x={x} y={y - 76} textAnchor="middle" style={BB(70)} fill={c}>{label}</text>
    <Gauge x={x} y={y + 120} s={0.62} v={v} />
  </g>
)

const CASINO = pair3('Why Casinos Make You Play With Chips Instead of Cash', 'cs1', 'Casino floor: our hero relaxed, smiling and shrugging while a tall stack of red $5 chips slides away; two pain cards from the video: "$100 IN CHIPS" gauge low, "$32 IN CASH" gauge high. "CHIPS DON\'T FEEL LIKE MONEY."', () => (
  <g>
    {/* # the casino: wine panelled wall, two chandeliers, a row of slot machines, patterned carpet */}
    <CasinoWall id="cs1-w" h={1180} />
    <Chandelier id="cs1-c1" x={230} y={620} s={0.7} />
    <Chandelier id="cs1-c2" x={850} y={600} s={0.6} />
    <SlotRow y={1170} s={0.62} x0={70} n={7} gap={157} />
    <Carpet y={1180} h={740} />
    <Glow id="cs1-g" x={330} y={1300} r={420} c="#FFD27A" o={0.35} />
    {/* # our hero: relaxed, smiling, shrugging — losing chips barely feels like anything */}
    <Person pose="shrug" face="smiling" x={300} y={1640} head={150} />
    {/* # the chips sliding away in front of him: a tall stack + a few tipping off it */}
    <ChipStack x={520} y={1660} n={14} w={130} />
    <ChipStack x={640} y={1675} n={7} w={130} c="#2E7AD8" />
    <Chip x={600} y={1400} r={62} rot={-20} />
    <Chip x={700} y={1470} r={56} rot={25} />
    <Card x={120} y={1640} face="A" rot={-14} s={0.9} />
    <Card x={190} y={1650} face="K" red rot={8} s={0.9} />
    {/* # the payoff, straight from the story: $100 in chips barely hurt, $32 in cash did */}
    <PainCard x={830} y={860} label="$100 IN CHIPS" v={0.12} c="#1F8058" r={-3} />
    <PainCard x={830} y={1230} label="$32 IN CASH" v={0.9} c="#D8342C" r={3} />
    <Head p="white-mint" lines={[{ t: "CHIPS DON'T", size: 170 }, { t: 'FEEL LIKE MONEY.', size: 150 }]} x={540} y={300} />
  </g>
))

export const CASINO1205: V2[] = [...CASINO]
