// ============================================================
// COVER — "How to Become an Entrepreneur Step by Step" (2026-12-19), Hero Explains Short. SCENE style, one cover.
// Main idea: 8 steps take you from nothing to your own business. Picture: the video's own dawn hill — the
// winding path of 8 numbered stones (only stone 1 lit) climbing to the glowing YOUR BUSINESS tower on top.
// Our hero stands at the foot of the path, pointing up at the tower. The steps themselves are NOT shown
// (owner rule: never show the answers) — the stones are only numbers.
// Headline: "8 STEPS FROM ZERO / TO YOUR OWN / BUSINESS". Palette: palcheck "#4A4596" → white-gold (owner 12-21: no red text).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { DawnView } from '../../diorama/entx/sets'
import { Sparkles, GOLD, INK, DAWN0 } from '../../diorama/entx/kit'

// # DawnView is drawn for the garage door (x 150–930, y 160–1450); scale it to fill the whole 9:16 frame
const K = 1080 / 780

const ENT = pair3('How to Become an Entrepreneur Step by Step', 'ent1', 'Dawn hill from the video: path of 8 numbered stones (stone 1 lit) climbing to the glowing YOUR BUSINESS tower; hero at the foot points up. "8 STEPS FROM ZERO TO YOUR OWN BUSINESS"', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={DAWN0} />
    <Part name="dawn-hill" kind="scenery" x={0} y={120} w={1080} h={1800}>
      <g transform={`translate(${-150 * K} ${1680 - 1392 * K}) scale(${K})`}>
        <DawnView id="ent1-dv" t={30} lit={[1, 0, 0, 0, 0, 0, 0, 0]} tower={1} sunUp={0.6} />
      </g>
    </Part>
    {/* # the hill continues to the bottom edge (the set ends at y≈1755) */}
    <rect x={0} y={1754} width={1080} height={170} fill="#6AAE5F" />
    {[90, 260, 430, 700, 880, 1000].map((gx, k) => <path key={k} d={`M${gx} ${1820 + (k % 2) * 40} q5 -16 10 0 q5 -14 10 0`} stroke="#2F6E3A" strokeWidth={4} fill="none" />)}
    {/* # sparkle around the lit tower = the goal */}
    <Part name="tower-glow" kind="object" x={760} y={420} w={300} h={560}>
      <Sparkles x={760} y={420} w={260} h={360} t={30} n={14} c={GOLD} o={0.9} />
    </Part>
    {/* # our hero at the foot of the path, pointing up the hill at the tower */}
    <Person pose="pointUp" face="smiling" x={230} y={1660} head={140} />
    <rect x={0} y={1890} width={1080} height={30} fill={INK} opacity={0.2} />
    <Head p="white-gold" lines={[{ t: '8 STEPS', size: 150 }, { t: 'FROM ZERO TO', size: 104 }, { t: 'YOUR OWN', size: 124 }, { t: 'BUSINESS', size: 136 }]} x={360} y={290} />
  </g>
))

export const ENT1219COVER: V2[] = [...ENT]
