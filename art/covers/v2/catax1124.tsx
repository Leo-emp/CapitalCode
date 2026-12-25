// ============================================================
// COVER — "6 Billionaires Fled California to Dodge a Tax. Then It Lost." (story Short, 2026-11-24). CC v2 MIX, 3 sizes.
// Main idea: they ran from a tax that then lost — they fled for nothing.
// Picture: the video's own desert freeway — a billionaire (rig look page) hauling a suitcase past the NOW LEAVING
// CALIFORNIA sign, a moving truck behind him, while a ballot sticker reads PROP 40: FAILED. Facts: f_left, f_vote.
// Palette: palcheck "#2E5AA8" → ink-yellow (88, complementary, not RECENT). Key art inside y 240–1680.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const CT = pair3('6 Billionaires Fled California to Dodge a Tax. Then It Lost.', 'ct1', 'The desert freeway out of California: a billionaire drags his suitcase past NOW LEAVING CALIFORNIA with a moving truck behind, a stamp reads PROP 40: FAILED — "THEY FLED. THE TAX LOST."', () => (
  <g>
    <Bg c="tall" id="ct1" top="#2E5AA8" bottom="#F2A27A" spot={{ x: 760, color: '#FFE07A', o: 0.45 }} vig={0.3} />
    {/* # sun and desert hills */}
    <circle cx={800} cy={820} r={120} fill="#FFE07A" stroke={INK} strokeWidth={6} />
    <path d="M0 980 L200 820 L360 920 L560 760 L760 920 L940 800 L1080 900 L1080 1100 L0 1100 Z" fill="#C88A5A" stroke={INK} strokeWidth={6} />
    <rect x={0} y={1080} width={1080} height={840} fill="#E8C89A" stroke={INK} strokeWidth={8} />
    <path d="M520 1920 L640 1080 L700 1080 L860 1920 Z" fill="#5A5A64" stroke={INK} strokeWidth={6} />
    {[1200, 1420, 1700].map((y, k) => <rect key={y} x={660 + k * 14} y={y} width={18 + k * 8} height={90} fill="#F2E6C8" />)}
    {/* # the LEAVING sign */}
    <g transform="translate(260 1150)"><rect x={-10} y={0} width={20} height={260} fill="#6A6A72" stroke={INK} strokeWidth={4} /><rect x={250} y={0} width={20} height={260} fill="#6A6A72" stroke={INK} strokeWidth={4} />
      <rect x={-70} y={-180} width={410} height={190} rx={14} fill="#2E7A4A" stroke={INK} strokeWidth={6} /><rect x={-58} y={-168} width={386} height={166} rx={10} fill="none" stroke="#FFFFFF" strokeWidth={5} />
      <text x={135} y={-104} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 54px "Bebas Neue"', letterSpacing: 5 }}>NOW LEAVING</text>
      <text x={135} y={-36} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 6 }}>CALIFORNIA</text></g>
    {/* # a moving truck heading out */}
    <g transform="translate(760 1300) scale(0.7)"><rect x={-260} y={-300} width={380} height={260} rx={10} fill="#F4F4F6" stroke={INK} strokeWidth={7} /><text x={-70} y={-150} textAnchor="middle" fill="#F28C2A" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 6 }}>MOVERS</text>
      <path d="M120 -220 L210 -220 L250 -140 L250 -40 L120 -40 Z" fill="#F28C2A" stroke={INK} strokeWidth={7} />{[-180, 0, 190].map((wx) => <circle key={wx} cx={wx} cy={-30} r={40} fill="#2A2A30" />)}</g>
    {/* # the billionaire with his suitcase */}
    <Person who="page" pose="walkA" face="worried" x={430} y={1700} head={110} />
    <g transform="translate(570 1720)"><rect x={-70} y={-150} width={140} height={150} rx={14} fill="#8A3A2A" stroke={INK} strokeWidth={6} /><rect x={-24} y={-190} width={48} height={44} rx={8} fill="none" stroke={INK} strokeWidth={8} /></g>
    {/* # the result stamp */}
    <g transform="translate(830 1580) rotate(-10)"><rect x={-180} y={-80} width={360} height={160} rx={16} fill="#FFFFFF" stroke="#C8202E" strokeWidth={10} />
      <text y={-14} textAnchor="middle" fill="#C8202E" style={{ font: '400 60px "Bebas Neue"', letterSpacing: 4 }}>PROP 40</text><text y={56} textAnchor="middle" fill="#C8202E" style={{ font: '400 66px "Bebas Neue"', letterSpacing: 6 }}>FAILED</text></g>
    <Head p="ink-yellow" lines={[{ t: 'THEY FLED.', size: 200 }, { t: 'THE TAX LOST.', size: 160 }]} x={540} y={320} />
  </g>
))

export const CATAX1124: V2[] = [...CT]
