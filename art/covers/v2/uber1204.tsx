// ============================================================
// COVER — "Why Your Uber Costs More When It Rains" (story Short, owner said go 2026-12-04).
// MIX style: one rainy scene that answers the title at a glance.
// Main idea (the title's answer): it's not the rain — rain makes everyone want a ride at once (+22% ride requests
// in New York rain) while the drivers nearby stay the same, so the app raises the price.
// Picture: a neon street corner at night in the rain; a crowd of riders all holding up glowing phones;
// only two ride cars at the kerb; our hero mid-size and worried in front under a teal umbrella,
// and his big phone showing the surged fare ($31, usual $14 — the video's own example screen).
// Fact card (facts.json f_22): "RIDE REQUESTS +22%".
// Headline = the video's twist, adds to the title: "IT'S NOT THE RAIN."
// Props = the Uber video's own drawings (art/diorama/storyuber/props.tsx).
// Palette: palcheck "#4A2E6A" → white-lime (80, complementary pop, not RECENT; ink-yellow read muddy on the billboard).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BusyCorner, Rain, RideCar, Phone, Asker, Glow, TEAL, NEON, BB } from '../../diorama/storyuber/props'

const UBER = pair3('Why Your Uber Costs More When It Rains', 'ub3', 'A rainy neon street corner at night: a crowd of riders all holding up glowing phones, only two ride cars at the kerb; our hero shocked in the rain in front, his big phone showing the surged fare $31 (usual $14); card RIDE REQUESTS +22%. "IT-S NOT THE RAIN."', () => (
  <g>
    {/* # the neon corner at night, wet road from y 1240 */}
    <BusyCorner id="ub3" />
    <rect width={1080} height={1920} fill="#1E1626" opacity={0.25} />
    {/* # the crowd of riders, every one holding up a glowing phone */}
    {[[60, 1350, 0.8, '#7A5A9A'], [470, 1360, 0.8, '#9A5A4A'], [570, 1372, 0.85, '#5A8A6A'], [670, 1360, 0.8, '#8A4A7A'], [770, 1374, 0.85, '#3A6A8A'], [870, 1360, 0.8, '#7A5A9A'], [970, 1372, 0.85, '#9A5A4A'], [1050, 1360, 0.75, '#5A8A6A']].map(([x, y, s, c], k) =>
      <Asker key={k} x={x as number} y={y as number} s={s as number} c={c as string} />)}
    {/* # only two ride cars at the kerb */}
    <RideCar x={330} y={1410} s={0.55} c="#3E7A8A" roof={TEAL} />
    <RideCar x={780} y={1440} s={0.6} c="#8A3A3A" roof={TEAL} dir={-1} />
    {/* # our hero in front, worried, under a teal umbrella, staring at the fare */}
    <Glow id="ub3-g" x={300} y={1300} r={380} c="#FFD08A" o={0.22} />
    <Person pose="phone" face="shocked" x={290} y={1660} head={140} hold={(h) => <g transform={`translate(${h.x} ${h.y})`}><rect x={-22} y={-40} width={44} height={78} rx={8} fill="#1E1A24" stroke={INK} strokeWidth={4} /><rect x={-16} y={-32} width={32} height={60} rx={4} fill="#9AF2E8" /></g>} />
    {/* # the surged fare, big */}
    <g transform="rotate(6 800 940)"><circle cx={800} cy={940} r={290} fill="#FF4FA0" opacity={0.18} />
      <Phone x={800} y={940} s={0.66} screen="price" price={31} usual={14} /></g>
    {/* # the fact card */}
    <g transform="rotate(-4 810 1560)"><rect x={620} y={1490} width={380} height={150} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={810} y={1554} textAnchor="middle" style={BB(56)} fill="#1E2A44">RIDE REQUESTS</text>
      <text x={810} y={1622} textAnchor="middle" style={BB(70)} fill="#E5484D">+22% IN RAIN</text></g>
    <Rain amt={1} ground={1700} seed={31} />
    <Head p="white-lime" lines={[{ t: "IT'S NOT", size: 200 }, { t: 'THE RAIN.', size: 200 }]} x={540} y={290} />
  </g>
))

export const UBER1204: V2[] = [...UBER]
