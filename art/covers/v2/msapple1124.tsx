// ============================================================
// COVER — "Why Microsoft Saved Apple in 1997" (story Short REDO, 2026-11-24). CC v2 MIX, 3 sizes.
// Main idea: the fans booed Microsoft's $150M — and it was the deal that saved Apple.
// Picture: the video's own Macworld 1997 hall — Gates (rig look gates97) huge on the giant screen; Jobs (jobs97) on the
// stage; two fans in the front booing (BOO! bubble); a giant $150M cheque edge in the corner. Facts: f_150, f_boo.
// Palette: palcheck "#3A2A5A" → red-yellow (88, complementary, not RECENT). Key art inside y 240–1680.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const MA = pair3('Why Microsoft Saved Apple in 1997', 'ma1', 'Macworld 1997: Bill Gates huge on the giant screen, Steve Jobs on stage, fans in front booing; "FANS BOOED. IT SAVED APPLE."', () => (
  <g>
    <Bg c="tall" id="ma1" top="#3A2A5A" bottom="#1E1830" spot={{ x: 540, color: '#BFE4FF', o: 0.3 }} vig={0.4} />
    {/* # the giant screen with Gates */}
    <rect x={110} y={620} width={860} height={560} rx={12} fill="#141A26" stroke={INK} strokeWidth={10} />
    <defs><clipPath id="ma1-scr"><rect x={130} y={640} width={820} height={520} /></clipPath></defs>
    <g clipPath="url(#ma1-scr)"><rect x={130} y={640} width={820} height={520} fill="#4A6A8A" />
      <Person who="gates97" pose="talk" face="smiling" x={540} y={1980} head={270} /></g>
    <rect x={130} y={1100} width={820} height={60} fill="#000" opacity={0.6} /><text x={540} y={1142} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 44px "Bebas Neue"', letterSpacing: 8 }}>BILL GATES · MICROSOFT</text>
    {/* # the stage and Jobs */}
    <rect x={0} y={1240} width={1080} height={70} fill="#3A3040" stroke={INK} strokeWidth={6} />
    <Person who="jobs97" pose="present" face="neutral" x={1010} y={1250} head={70} flip />
    {/* # the fans booing in front, with a BOO! bubble */}
    <rect x={0} y={1310} width={1080} height={610} fill="#1A1620" />
    <Person who="fanA" pose="angry" face="angry" x={230} y={1700} head={120} />
    <Person who="fanB" pose="crossNoA" face="angry" x={520} y={1720} head={110} flip />
    <g transform="translate(760 1420) rotate(6)"><path d="M-130 -60 Q-130 -110 -70 -110 L70 -110 Q130 -110 130 -60 L130 10 Q130 60 70 60 L-10 60 L-50 100 L-50 60 L-70 60 Q-130 60 -130 10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <text y={4} textAnchor="middle" fill="#C8202E" style={{ font: '400 86px "Bebas Neue"', letterSpacing: 4 }}>BOO!</text></g>
    <Head p="red-yellow" lines={[{ t: 'FANS BOOED.', size: 180 }, { t: 'IT SAVED APPLE.', size: 160 }]} x={540} y={300} />
  </g>
))

export const MSAPPLE1124: V2[] = [...MA]
