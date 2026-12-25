// ============================================================
// COVER: "How to Invest Your First $1,000" (2026-12-08), Hero Explains Short. SCENE style, one cover.
// Main idea: your first $1,000 climbs a 5-step staircase of cash (the video's 5 steps), with the video's own cast:
// the $100 bill buddies climb it, the top one proud under a sparkle; our hero full-body points up at it.
// Headline "HOW TO INVEST / YOUR FIRST $1,000" (owner wording): bright white + gold on a dark ring (owner: never dark headline text).
// Palette: palcheck "#1E7A5A" -> white-gold. Key art inside y 240–1680 (TikTok / IG crop).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { Kitchen, KitchenTable, NumBadge } from '../../diorama/heropay/sets'
import { Sparkle } from '../../diorama/goals25/props'
import { Buddy, CashStack, Glow } from '../../diorama/invest1208/props'

const INVC = pair3('How to Invest Your First $1,000', 'inv8', 'A sunny kitchen: a 5-step staircase of cash numbered 1-5 on the table, $100 bill buddies climbing it with the top one proud under a sparkle; our hero points up at it. "HOW TO INVEST YOUR FIRST $1,000" in white and gold on a deep-green band.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#1E7A5A" />
    {/* # the kitchen sits 250 px lower (floor at y 1690) so the staircase fills the middle and the band holds the headline */}
    <g transform="translate(0 250)">
      <Kitchen id="inv8-k" t={0} />
      <KitchenTable x={540} y={1260} w={1040} />
    </g>
    <rect x={0} y={0} width={1080} height={600} fill="#1E7A5A" />
    <rect x={0} y={592} width={1080} height={12} fill="#145A42" />
    <Glow id="inv8-g" x={760} y={1150} r={480} c="#FFF2C0" o={0.35} />
    <Part name="staircase" kind="object" x={350} y={930} w={680} h={570}>
      {[0, 1, 2, 3, 4].map((i) => <g key={i}>
        <CashStack x={430 + i * 140} y={1500} w={136} n={(i + 1) * 4} />
        <NumBadge x={430 + i * 140} y={1500 - (i + 1) * 52} n={`${i + 1}`} k={0.85} />
      </g>)}
    </Part>
    <Part name="buddies" kind="object" x={520} y={640} w={540} h={560}>
      <Buddy x={570} y={1500 - 2 * 104} s={0.62} t={10} mood="happy" walk={4} />
      <Buddy x={710} y={1500 - 3 * 104} s={0.62} t={16} mood="happy" walk={10} />
      <Buddy x={990} y={1500 - 5 * 104} s={0.78} t={24} mood="proud" />
    </Part>
    <Sparkle x={980} y={720} k={0.5} r={170} />
    <Person pose="pointUp" face="smiling" x={190} y={1690} head={165} />
    <Head p="white-gold" lines={[{ t: 'HOW TO INVEST', size: 150 }, { t: 'YOUR FIRST $1,000', size: 165 }]} x={540} y={300} />
  </g>
))

export const INVEST1208COVER: V2[] = [...INVC]
