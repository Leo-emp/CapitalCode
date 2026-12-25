// ============================================================
// COVER — "Your Credit Card's Minimum Payment Is a Trap" (story Short, 2026-11-25). CC v2 MIX, 3 sizes.
// Main idea: paying only the minimum keeps you paying for 15+ years.
// Picture: the video's own ending — you (rig look ccYou) running in a hamster wheel shaped like a credit card, beside the
// bill's MINIMUM PAYMENT DUE $141.67 box. Facts: c_first, c_years.
// Palette: palcheck "#2A3A6A" → red-yellow (88, not RECENT). Key art inside y 240–1680.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const MP = pair3("Your Credit Card's Minimum Payment Is a Trap", 'mp1', 'You running in a credit-card hamster wheel next to the bill box MINIMUM PAYMENT DUE $141.67 — "PAY THE MINIMUM? 15 YEARS."', () => (
  <g>
    <Bg c="tall" id="mp1" top="#2A3A6A" bottom="#1A2448" spot={{ x: 540, color: '#FFE6A0', o: 0.35 }} vig={0.4} />
    {/* # the wheel: a credit card ring with spokes, on a stand */}
    <g transform="translate(400 1180)"><rect x={-30} y={200} width={60} height={300} fill="#5A6478" /><path d="M-160 500 H160 L130 460 H-130 Z" fill="#5A6478" />
      <circle r={330} fill="none" stroke="#3A5ABA" strokeWidth={56} /><circle r={330} fill="none" stroke="#F2B83A" strokeWidth={8} strokeDasharray="28 28" />
      {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 0 L${310 * Math.cos(k * Math.PI / 6)} ${310 * Math.sin(k * Math.PI / 6)}`} stroke="#5A7AB8" strokeWidth={6} opacity={0.6} />)}
      <circle r={40} fill="#F2B83A" /></g>
    <Person who="ccYou" pose="runA" face="worried" x={400} y={1440} head={110} />
    {/* # the bill's minimum box */}
    <g transform="translate(820 900) rotate(6)"><rect x={-190} y={-130} width={380} height={260} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-190} y={-130} width={380} height={60} rx={16} fill="#3A5ABA" />
      <text y={-88} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 34px "Bebas Neue"', letterSpacing: 5 }}>MINIMUM PAYMENT DUE</text>
      <text y={56} textAnchor="middle" fill={INK} style={{ font: '400 120px "Bebas Neue"' }}>$141.67</text></g>
    <Head p="red-yellow" lines={[{ t: 'PAY THE MINIMUM?', size: 140 }, { t: '15 YEARS.', size: 200 }]} x={540} y={320} />
  </g>
))

export const MINPAY1125: V2[] = [...MP]
