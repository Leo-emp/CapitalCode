// ============================================================
// COVER v2: "One House Into Five" (2026-12-17), MIX style — ink BRRRR Short (job 20261217-1602).
// Main idea: one down payment turns into five houses. Picture: a sunny suburban street. Front: house #1, freshly
// fixed (new roof, RENTED sign). Behind it, houses #2–#5 in a row, each with a gold number badge, the last one still
// a little "?" ghost to tease the method. Left foreground: YOU presenting the street, smiling, keys in hand.
// Headline: "HOW ONE HOUSE / BECOMES FIVE". Bg: sky blue #8FD0F5; palcheck → white-gold (88, not RECENT).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { B, BIG } from '../../diorama/billion/kit'
import { House, Tree } from '../../diorama/billion/kit2'

const INK = '#2A2230'
// # gold number badge above a house
const Badge: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={46} fill={B.gold} stroke={INK} strokeWidth={6} />
    <circle r={34} fill="none" stroke={B.goldL} strokeWidth={4} />
    <text y={20} textAnchor="middle" fill={INK} style={BIG(62, 1)}>#{n}</text>
  </g>
)
// # small sign on a post
const Sign: React.FC<{ x: number; y: number; t: string; bg: string; r?: number }> = ({ x, y, t, bg, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-6} y={0} width={12} height={110} fill={B.woodD} />
    <rect x={-95} y={-60} width={190} height={74} rx={10} fill={bg} stroke={INK} strokeWidth={6} />
    <text y={-8} textAnchor="middle" fill="#FFFFFF" style={BIG(50, 2)}>{t}</text>
  </g>
)
// # ring of keys held in the hand
const Keys: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={20} fill="none" stroke={B.steelD} strokeWidth={6} />
    {[-30, 10, 50].map((a, k) => <g key={k} transform={`rotate(${a}) translate(0 22)`}><rect x={-7} y={0} width={14} height={46} rx={4} fill={[B.gold, B.steel, B.gold][k]} stroke={INK} strokeWidth={3} /><circle cy={-2} r={11} fill={[B.gold, B.steel, B.gold][k]} stroke={INK} strokeWidth={3} /></g>)}
  </g>
)

const BR = pair3('One House Into Five', 'br1', 'Sunny suburban street: you present it with keys in hand; front house #1 freshly fixed with a RENTED sign; houses #2–#5 behind with gold number badges, #5 still a dashed ghost. "HOW ONE HOUSE BECOMES FIVE"', () => (
  <g>
    <defs>
      <linearGradient id="br1-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5DB4F0" /><stop offset="0.55" stopColor="#8FD0F5" /><stop offset="1" stopColor="#D9F1FF" /></linearGradient>
      <radialGradient id="br1-sun"><stop offset="0" stopColor="#FFF6C8" stopOpacity="0.9" /><stop offset="1" stopColor="#FFF6C8" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#br1-sky)" />
    <circle cx={900} cy={760} r={300} fill="url(#br1-sun)" />
    {/* # soft clouds */}
    {[[170, 820, 1], [620, 760, 0.8], [960, 940, 0.7]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF" opacity={0.9}><ellipse rx={110} ry={40} /><ellipse cx={-60} cy={-20} rx={60} ry={44} /><ellipse cx={40} cy={-34} rx={70} ry={52} /></g>)}
    {/* # far hills + lawn */}
    <path d="M0 1080 Q270 1000 540 1060 T1080 1040 V1240 H0Z" fill="#9ED39A" />
    <rect x={0} y={1180} width={1080} height={740} fill="#7CC37A" />
    <path d="M0 1180 H1080" stroke="#5FA85E" strokeWidth={6} />
    {/* # back row: houses #2–#5 */}
    <Part name="houses" kind="object" x={40} y={900} w={1000} h={300}>
      <House x={150} y={1190} s={0.36} hue={B.apricot} lit={1} />
      <House x={395} y={1190} s={0.36} hue={B.sageL} lit={1} />
      <House x={640} y={1190} s={0.36} hue={B.roseL} lit={1} />
      {/* # #5: still a dashed ghost — the next one */}
      <g transform="translate(900 1190) scale(0.36)" opacity={0.75}>
        <path d="M-290 -330 L0 -520 L290 -330 Z M-250 -330 H250 V0 H-250Z" fill="#FFFFFF" fillOpacity={0.35} stroke={INK} strokeWidth={12} strokeDasharray="34 22" />
        <text y={-120} textAnchor="middle" fill={INK} style={BIG(220, 1)}>?</text>
      </g>
      {[[150, 2], [395, 3], [640, 4], [900, 5]].map(([x, n]) => <Badge key={n} x={x} y={968} n={n} s={0.68} />)}
    </Part>
    {/* # street */}
    <rect x={0} y={1560} width={1080} height={150} fill="#6C7380" />
    {[60, 300, 540, 780, 1020].map((x) => <rect key={x} x={x - 60} y={1628} width={120} height={14} rx={6} fill="#F4F1E6" />)}
    <rect x={0} y={1550} width={1080} height={14} fill="#D9D4C8" />
    {/* # front: house #1, freshly fixed + RENTED */}
    <Part name="house1" kind="object" x={440} y={1080} w={560} h={470}>
      <Tree x={1010} y={1545} s={0.5} />
      <House x={700} y={1545} s={0.82} hue={B.cobaltL} lit={1} />
      <Badge x={700} y={1225} n={1} s={1.05} />
      <Sign x={480} y={1430} t="RENTED" bg={B.green} r={-5} />
    </Part>
    <Tree x={60} y={1200} s={0.42} />
    <Person pose="present" face="smiling" x={230} y={1700} head={150}
      hold={(h) => <Keys x={h.x} y={h.y - 10} />} />
    <Head p="white-gold" lines={[{ t: 'HOW ONE HOUSE', size: 130 }, { t: 'BECOMES FIVE', size: 160 }]} x={540} y={300} />
  </g>
))

export const BR1217COVER: V2[] = [...BR]
