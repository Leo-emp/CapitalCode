// ============================================================
// COVER v2: "5 Signs You're Doing Well Financially" (2026-12-10), MIX style, v2 (rich scene, NO answers).
// Owner 2026-12-10: never show the answers on a cover; covers must be rich. So: the video's own living room
// as a full set, five hanging wooden signs numbered 1-5 with "?" (curiosity gap, echo of the video's hook sign),
// our hero cheering mid-size, a crowned piggy bank, growing cash stacks on the coffee table, coins and confetti.
// Top = warm orange feature wall with rays behind a white-gold headline.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { Sparkle, BB } from '../../diorama/goals25/props'
import { Lounge, Coin } from '../../diorama/signs1209/signs'
import { INK, GOLD, CashStack, Piggy, Confetti } from '../../diorama/invest1208/props'

const SIGNCOL = ['#E9B36A', '#DDA25A', '#E9B36A', '#DDA25A', '#E9B36A']

// # one hanging wooden sign: two ropes from the line, number tab, big "?"
const Sign: React.FC<{ x: number; y: number; n: number; r: number }> = ({ x, y, n, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <line x1={-48} y1={-70} x2={-40} y2={-10} stroke={INK} strokeWidth={5} />
    <line x1={48} y1={-70} x2={40} y2={-10} stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-10} width={160} height={180} rx={18} fill={SIGNCOL[n - 1]} stroke={INK} strokeWidth={8} />
    <path d="M-68 30 H68 M-68 80 H68 M-68 130 H68" stroke="#B9803F" strokeWidth={4} opacity={0.6} />
    <text x={0} y={140} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={BB(150, 0)}>?</text>
    <circle cx={-56} cy={14} r={26} fill={GOLD} stroke={INK} strokeWidth={5} />
    <text x={-56} y={28} textAnchor="middle" fill={INK} style={BB(38, 0)}>{n}</text>
  </g>
)

const SIG10 = pair3("5 Signs You're Doing Well Financially", 'sig10', 'MIX, rich: the video living room as a full set; five hanging wooden signs numbered 1-5 each showing a big "?" (no answers); our hero cheering, a crowned piggy bank, growing cash stacks and coins on the coffee table, confetti. "5 SIGNS YOU\'RE DOING WELL FINANCIALLY" white + gold on a warm orange wall with rays.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#FFE2C2" />
    <g transform="translate(0 250)"><Lounge t={0} /></g>
    {/* warm orange feature wall with rays behind the headline, fading into the room */}
    <defs>
      <linearGradient id="s10-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E8553A" /><stop offset="0.82" stopColor="#F27A3E" /><stop offset="1" stopColor="#F27A3E" stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={820} fill="url(#s10-top)" />
    {Array.from({ length: 16 }, (_, k) => {
      const a = Math.PI + (k / 15) * Math.PI, b = a + Math.PI / 40
      return <path key={k} d={`M540 820 L${540 + 1400 * Math.cos(a)} ${820 + 1400 * Math.sin(a)} L${540 + 1400 * Math.cos(b)} ${820 + 1400 * Math.sin(b)} Z`} fill="#FFFFFF" opacity={0.08} />
    })}

    {/* rope + five mystery signs */}
    <Part name="five mystery signs" kind="object" x={40} y={760} w={1000} h={300}>
      <path d="M0 770 Q540 860 1080 770" stroke={INK} strokeWidth={7} fill="none" />
      <Sign x={140} y={860} n={1} r={-6} />
      <Sign x={340} y={890} n={2} r={4} />
      <Sign x={540} y={900} n={3} r={-3} />
      <Sign x={740} y={890} n={4} r={5} />
      <Sign x={940} y={860} n={5} r={-5} />
    </Part>

    {/* coffee table goodies: growing cash stacks + coins + crowned piggy */}
    <Part name="cash stacks" kind="object" x={560} y={1380} w={420} h={300}>
      <CashStack x={640} y={1660} w={130} n={2} />
      <CashStack x={790} y={1660} w={130} n={4} />
      <CashStack x={940} y={1660} w={130} n={7} />
      <path d="M895 1500 L906 1458 L926 1482 L940 1442 L954 1482 L974 1458 L985 1500 Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <Coin x={580} y={1640} r={26} t="$" />
      <Coin x={700} y={1600} r={22} t="$" />
    </Part>
    <Piggy x={790} y={1552} s={0.6} t={0} hat={1} />
    <Confetti x={540} y={1150} k={0.6} n={36} spread={520} />
    <Sparkle x={940} y={1420} k={0.7} r={120} />
    <Sparkle x={300} y={1260} k={0.5} r={170} />

    <Person pose="celebrate" face="smiling" x={300} y={1690} head={110} />
    <Head p="white-gold" lines={[{ t: "5 SIGNS YOU'RE", size: 120 }, { t: 'DOING WELL', size: 150 }, { t: 'FINANCIALLY', size: 150 }]} x={540} y={290} />
  </g>
))

export const SIGNS1210COVER: V2[] = [...SIG10]
