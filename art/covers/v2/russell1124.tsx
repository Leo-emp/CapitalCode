// ============================================================
// COVER — "He Was the Youngest Billionaire on Earth. Then His Shares Hit Zero." (story Short, 2026-11-24). CC v2 MIX, 3 sizes.
// Main idea: a $2.4B fortune that was only paper — every share cancelled.
// Picture: the video's own dark price room — Russell (rig look arCeo) holds his own share certificate stamped CANCELLED
// while a big screen behind him shows $2.4B crossed out → $0. Facts: f_bill, f_zero.
// Palette: palcheck "#1E1A2E" → white-redring (58, not RECENT). Key art inside y 240–1680.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const AR = pair3('He Was the Youngest Billionaire on Earth. Then His Shares Hit Zero.', 'ar1', 'A dark price room: the youngest billionaire holds his own share certificate stamped CANCELLED, a screen behind him crossing out $2.4B for $0 — "$2.4 BILLION. THEN ZERO."', () => (
  <g>
    <Bg c="tall" id="ar1" top="#1E1A2E" bottom="#3A2A4A" spot={{ x: 540, color: '#FFE6B0', o: 0.35 }} vig={0.4} />
    {/* # the price screen: $2.4B crossed out, $0 in red, a crashing line */}
    <g transform="translate(540 930)"><rect x={-430} y={-200} width={860} height={400} rx={22} fill="#0E1A24" stroke={INK} strokeWidth={8} />
      {[0, 1, 2].map((k) => <path key={k} d={`M-400 ${-110 + k * 110} H400`} stroke="#1E3444" strokeWidth={3} />)}
      <text x={-200} y={50} textAnchor="middle" fill="#2E9A5A" style={{ font: '400 170px "Bebas Neue"' }}>$2.4B</text>
      <path d="M-370 -20 L-30 -20" stroke="#E8473A" strokeWidth={18} strokeLinecap="round" />
      <path d="M20 -10 L110 -10 M80 -44 L116 -10 L80 24" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={270} y={70} textAnchor="middle" fill="#E8473A" style={{ font: '400 230px "Bebas Neue"' }}>$0</text></g>
    {/* # floor */}
    <rect x={0} y={1440} width={1080} height={480} fill="#16121E" stroke={INK} strokeWidth={8} />
    {/* # Russell with his cancelled certificate */}
    <Person who="arCeo" pose="hold" face="worried" x={330} y={1720} head={120} />
    <g transform="translate(700 1360) rotate(-6)"><rect x={-230} y={-150} width={460} height={300} rx={10} fill="#F6EED8" stroke={INK} strokeWidth={6} /><rect x={-206} y={-126} width={412} height={252} rx={6} fill="none" stroke="#B8A46A" strokeWidth={4} strokeDasharray="12 6" />
      <text y={-66} textAnchor="middle" fill="#5A4A20" style={{ font: '400 42px "Bebas Neue"', letterSpacing: 6 }}>SHARE CERTIFICATE</text><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 60px "Bebas Neue"', letterSpacing: 4 }}>A. RUSSELL</text>
      <g transform="translate(0 70) rotate(-10)"><rect x={-180} y={-46} width={360} height={92} rx={10} fill="none" stroke="#D9473A" strokeWidth={10} /><text y={26} textAnchor="middle" fill="#D9473A" style={{ font: '400 76px "Bebas Neue"', letterSpacing: 8 }}>CANCELLED</text></g></g>
    <Head p="white-redring" lines={[{ t: '$2.4 BILLION.', size: 170 }, { t: 'THEN ZERO.', size: 190 }]} x={540} y={320} />
  </g>
))

export const RUSSELL1124: V2[] = [...AR]
