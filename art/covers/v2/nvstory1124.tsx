// ============================================================
// COVER — "Nvidia Lost Its Founder. 11 Days Later, He Was Back" (story Short, 2026-11-24). CC v2 MIX, 3 sizes.
// Main idea: he was out for 11 days, came back, and the stock jumped ~30% in a day.
// Picture: the video's own world — Nvidia's triangle-glass HQ at dusk; Jensen (rig look "jensen", leather jacket)
// walks back through the glass doors; a tear-off calendar strip 12 → 23 beside him; a big green +30% arrow rising
// behind the building. Facts: f_8k (12 Nov), f_back (23 Nov), f_jump (~30%).
// Palette: palcheck "#123A2E" → white-redring (80, complementary, not RECENT). Key art inside y 240–1680.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const GR = ['#B9F24E', '#76B900', '#4E7A00']

const NB = pair3('Nvidia Lost Its Founder. 11 Days Later, He Was Back', 'nb1', 'Nvidia HQ at dusk: Jensen in his leather jacket walks back through the glass doors, a 12 → 23 calendar strip beside him, a giant green +30% arrow rising behind the building: "OUT 11 DAYS. BACK +30%."', () => (
  <g>
    <Bg c="tall" id="nb1" top="#123A2E" bottom="#F2A066" spot={{ x: 540, color: '#FFE6A0', o: 0.35 }} vig={0.35} />
    {/* # the green +30% arrow rising behind HQ */}
    <path d="M140 1180 L360 1000 L520 1090 L820 790 L760 750 L960 690 L930 890 L880 850 L540 1190 L380 1110 L200 1270 Z" fill={GR[1]} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {/* # HQ: two angular glass wings with triangle windows and a lit lobby */}
    <path d="M0 1500 L0 1000 L470 880 L470 1500 Z" fill="#2A4A6A" stroke={INK} strokeWidth={8} />
    <path d="M1080 1500 L1080 1010 L610 890 L610 1500 Z" fill="#2A4A6A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 24 }, (_, k) => { const col = k % 6, row = Math.floor(k / 6), x = 20 + col * 72, y = 1010 - col * 20 + row * 110
      return <path key={k} d={`M${x} ${y + 90} L${x + 34} ${y} L${x + 68} ${y + 90} Z`} fill={(k * 7) % 5 < 2 ? '#FFE6A0' : '#4A7A9A'} /> })}
    {Array.from({ length: 24 }, (_, k) => { const col = k % 6, row = Math.floor(k / 6), x = 640 + col * 72, y = 900 + col * 20 + row * 110
      return <path key={k} d={`M${x} ${y + 90} L${x + 34} ${y} L${x + 68} ${y + 90} Z`} fill={(k * 3) % 5 < 2 ? '#FFE6A0' : '#4A7A9A'} /> })}
    <path d="M0 1000 L470 880" stroke={GR[1]} strokeWidth={14} /><path d="M1080 1010 L610 890" stroke={GR[1]} strokeWidth={14} />
    <rect x={440} y={1080} width={200} height={420} fill="#CDE8F4" stroke={INK} strokeWidth={8} /><path d="M540 1080 V1500" stroke={INK} strokeWidth={6} />
    <rect x={430} y={1040} width={220} height={44} rx={6} fill="#0E1418" stroke={INK} strokeWidth={5} /><text x={540} y={1074} textAnchor="middle" fill={GR[1]} style={{ font: '400 38px "Bebas Neue"', letterSpacing: 10 }}>NVIDIA</text>
    <rect x={0} y={1500} width={1080} height={420} fill="#C8B49A" stroke={INK} strokeWidth={8} />
    {/* # the calendar strip: 12 crossed out → 23 circled */}
    <g transform="translate(860 1330) rotate(4)">
      {[['12', '#D9473A'], ['23', GR[1]]].map(([d, c], k) => <g key={d} transform={`translate(${k * 150 - 75} 0)`}>
        <rect x={-64} y={-80} width={128} height={150} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><rect x={-64} y={-80} width={128} height={36} rx={10} fill={c} stroke={INK} strokeWidth={6} />
        <text y={50} textAnchor="middle" fill={INK} style={{ font: '400 90px "Bebas Neue"' }}>{d}</text></g>)}
      <path d="M-130 -30 L-20 60" stroke="#D9473A" strokeWidth={10} /><ellipse cx={75} cy={6} rx={84} ry={96} fill="none" stroke={GR[1]} strokeWidth={8} />
    </g>
    {/* # Jensen walking back in, waving */}
    <Person who="jensen" pose="waveA" face="smiling" x={300} y={1680} head={130} />
    <Head p="white-redring" lines={[{ t: 'OUT 11 DAYS.', size: 170 }, { t: 'BACK +30%.', size: 190 }]} x={540} y={300} />
  </g>
))

export const NVSTORY1124: V2[] = [...NB]
