// ============================================================
// COVER — "Why the Rich Get Richer" (fable story Short, owner approved packaging 2026-11-21)
// MIX style: the fable's own snowy-mountain dusk palette, our fable pair Leo + Mia.
// Main idea: same start, but Mia's snowball rolled and grew huge; Leo's is still tiny and melting in his hands.
// All key art sits in y 240–1680 so the TikTok 3:4 crop still works (pair3 renders the 3 logo spots).
// ============================================================
import React from 'react'
import { Bg, type V2 } from './kit'
import { Head } from './headline'
import { pair3 } from './shorts1117'
import { Kid, Ball, RICH_C as C } from '../../diorama/storyrich/storyrich'

const RICH = pair3('Why the Rich Get Richer', 'rch1', 'Snowy mountain at dusk: Mia cheers beside a house-sized snowball she let roll; Leo holds his same tiny snowball, melting in his hands: "HERS ROLLED. HIS MELTED."', () => (
  <g>
    <Bg c="tall" id="rch1" top="#6A4FA0" bottom="#E7A6C2" rays={{ x: 640, y: 780, color: '#FFE2A8', o: 0.16 }} vig={0.3} />
    {/* # far mountains with snow caps */}
    <path d="M0 1180 L240 820 L420 1040 L640 760 L860 1000 L1080 840 L1080 1300 L0 1300 Z" fill="#9C8CC8" />
    <path d="M240 820 L290 895 L190 895 Z M640 760 L700 850 L580 850 Z M1080 840 L1080 905 L1030 905 Z" fill="#FFFFFF" />
    {[[90,1250,0.9],[980,1280,0.8],[860,1240,0.6],[380,1215,0.55]].map(([x,y,k],i)=><g key={i} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-10} y={-40} width={20} height={40} fill="#5A3A2A" />{[0,1,2].map((j)=><path key={j} d={`M${-90+j*18} ${-40-j*70} L0 ${-160-j*70} L${90-j*18} ${-40-j*70} Z`} fill={C.pine} />)}</g>)}
    {/* # the snowy slope they stand on */}
    <path d="M0 1260 Q540 1180 1080 1300 L1080 1920 L0 1920 Z" fill={C.snow} />
    <path d="M0 1260 Q540 1180 1080 1300" stroke={C.snowD} strokeWidth={6} fill="none" />
    {/* # Mia's snowball: rolled and grew huge, its track behind it */}
    <path d="M1080 1290 Q820 1330 700 1560" stroke={C.snowS} strokeWidth={60} fill="none" strokeLinecap="round" opacity={0.8} />
    <Ball x={600} y={1380} r={260} spin={30} />
    <Kid x={950} y={1690} s={0.95} c={C.mia} cd={C.miaD} arms="cheer" face="happy" flip />
    {/* # Leo: same start, still holding his tiny ball, melting, worried */}
    <Kid x={230} y={1680} s={1.05} c={C.leo} cd={C.leoD} arms="hold" face="worried" sweat />
    <Ball x={230} y={1680 - 205 * 1.05 - 5} r={32} melt={1} />
    <Head p="white-cyan" lines={[{ t: 'HERS ROLLED.', size: 150 }, { t: 'HIS MELTED.', size: 150 }]} x={540} y={250} />
  </g>
))

export const RICH1121: V2[] = [...RICH]
