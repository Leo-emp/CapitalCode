// ============================================================
// COVER v2: "Same Paycheck. One Bought a $90,000 Truck." (2026-12-11), MIX, rich scene, NO answer shown.
// The video's own office plaza: Sam proud in front of his big shiny red truck ($90,000 tag), Leo shrugging beside
// his dented old car ($300/MO tag), a big hourglass "7 YEARS" between them. Headline asks who won, never says.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { Sparkle, BB } from '../../diorama/goals25/props'
import { INK, GOLD, GREEN } from '../../diorama/invest1208/props'
import { Truck } from '../../diorama/truck1209/truck'
import { Office, OldCar } from '../../diorama/samleo1210/samleo'

const Tag: React.FC<{ x: number; y: number; t: string; col: string; r?: number }> = ({ x, y, t, col, r = -4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-130} y={-50} width={260} height={100} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <text x={0} y={22} textAnchor="middle" fill={col} style={BB(64, 1)}>{t}</text>
  </g>
)

const SL = pair3('Same Paycheck. One Bought a $90,000 Truck.', 'sl11', 'MIX, rich: the office plaza from the video; Sam proud before his big shiny red truck with a $90,000 tag, Leo shrugging by his dented old car with a $300/MO tag, a big 7 YEARS hourglass between them. "SAME PAYCHECK. WHO WON?" (no answer shown).', () => (
  <g>
    <g transform="translate(0 -60)"><Office f={0} /></g>
    <Part name="red truck" kind="object" x={0} y={1080} w={720} h={480}>
      <Truck x={330} y={1560 - 40} s={0.88} shine={0.8} />
    </Part>
    <Part name="old car" kind="object" x={560} y={1300} w={520} h={380}>
      <OldCar x={820} y={1670} s={0.95} />
    </Part>
    <Tag x={330} y={1030} t="$90,000" col="#E5484D" />
    <Tag x={830} y={1270} t="$300/MO" col={GREEN} r={4} />
    {/* # hourglass between them */}
    <Part name="hourglass" kind="object" x={470} y={760} w={140} h={260}>
      <g transform="translate(540 870)">
        <rect x={-70} y={-130} width={140} height={22} rx={8} fill="#8A5A2A" stroke={INK} strokeWidth={5} />
        <rect x={-70} y={108} width={140} height={22} rx={8} fill="#8A5A2A" stroke={INK} strokeWidth={5} />
        <path d="M-56 -108 H56 L8 0 L56 108 H-56 L-8 0 Z" fill="#E8F6FF" stroke={INK} strokeWidth={6} />
        <path d="M-40 -90 H40 L6 -10 H-6 Z" fill={GOLD} /><path d="M-6 30 H6 L44 104 H-44 Z" fill={GOLD} />
        <text x={0} y={-150} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(64, 2)}>7 YEARS</text>
      </g>
    </Part>
    <Sparkle x={330} y={1250} k={0.6} r={200} />
    <Person who="buyer" pose="confident" face="smug" x={260} y={1680} head={88} />
    <Person who="hero" pose="shrug" face="smiling" x={640} y={1680} head={88} flip />
    <Head p="white-orange" lines={[{ t: 'SAME PAYCHECK.', size: 140 }, { t: 'WHO WON?', size: 170 }]} x={540} y={300} />
  </g>
))

export const SAMLEO1211COVER: V2[] = [...SL]
