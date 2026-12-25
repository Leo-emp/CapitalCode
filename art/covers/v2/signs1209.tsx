// ============================================================
// COVER: "5 Signs You're Doing Well With Money" (2026-12-09), viral-format Short. SCENE style, one cover.
// Main idea: our hero, proud, in the video's sunny living room, with the five signs as five drawn icons
// (cash, card, magnifier, money plant, up arrow), each ticked. Headline "5 SIGNS / YOU'RE DOING WELL"
// bright white + orange on a dark ring (owner: never dark headline text). palcheck "#3E7BD9" -> white-orange.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { Check, Sparkle } from '../../diorama/goals25/props'
import { Lounge, Cash, Card, Magnifier } from '../../diorama/signs1209/signs'
import { INK, GOLD, GREEN } from '../../diorama/invest1208/props'

const SIGC = pair3("5 Signs You're Doing Well With Money", 'sig9', 'Our hero celebrating in a sunny living room beside five ticked icons (cash, credit card, magnifier, money plant, green up arrow). "5 SIGNS YOU\'RE DOING WELL" in white and orange on a blue band.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#3E7BD9" />
    <g transform="translate(0 250)"><Lounge t={0} /></g>
    <rect x={0} y={0} width={1080} height={600} fill="#3E7BD9" />
    <rect x={0} y={592} width={1080} height={12} fill="#2A5AA8" />
    <Part name="five icons" kind="object" x={560} y={700} w={500} h={900}>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = i % 2 ? 940 : 700, y = 780 + i * 170
        return <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={92} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
          {i === 0 && <Cash x={0} y={34} n={3} w={110} />}
          {i === 1 && <g transform="scale(0.32)"><Card x={0} y={0} /></g>}
          {i === 2 && <g transform="scale(0.45)"><Magnifier x={0} y={-30} r={-20} /></g>}
          {i === 3 && <g><path d="M-42 40 H42 L32 72 H-32 Z" fill="#FF9B5A" stroke={INK} strokeWidth={5} /><circle cx={0} cy={6} r={40} fill="#5DBB7A" stroke={INK} strokeWidth={5} /><circle cx={-12} cy={-4} r={9} fill={GOLD} /><circle cx={16} cy={16} r={9} fill={GOLD} /></g>}
          {i === 4 && <g transform="scale(0.5) translate(0 14)"><path d="M0 -150 L110 -20 H46 V120 H-46 V-20 H-110 Z" fill={GREEN} stroke={INK} strokeWidth={10} /></g>}
          <g transform="translate(66 62)"><Check x={0} y={0} s={0.55} k={1} /></g>
        </g>
      })}
    </Part>
    <Sparkle x={300} y={820} k={0.5} r={190} />
    <Person pose="celebrate" face="smiling" x={300} y={1690} head={170} />
    <Head p="white-orange" lines={[{ t: '5 SIGNS', size: 190 }, { t: "YOU'RE DOING WELL", size: 120 }]} x={540} y={300} />
  </g>
))

export const SIGNS1209COVER: V2[] = [...SIGC]
