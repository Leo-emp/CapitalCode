// ============================================================
// COVER — "Why Free Trials Ask for Your Card" (story Short REDO, 2026-11-24). CC v2 MIX, 3 sizes.
// Main idea: the trial is free — doing nothing is what you pay for.
// Picture: the video's own living room at night — YOU (rig look youFT) asleep on the sofa, a giant phone beside you
// lighting up -$14.99 STREAMFLIX, your bank card on the coffee table. Facts: f_72 (doing nothing keeps the charge going).
// Palette: palcheck "#5A3A6A" → white-lime (80, complementary, not RECENT). Key art inside y 240–1680.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const FT = pair3('Why Free Trials Ask for Your Card', 'ft1', 'Your living room at night: you asleep on the sofa while a giant phone beside you lights up -$14.99, your card on the table: "FREE TRIAL. YOU PAID $14.99."', () => (
  <g>
    <Bg c="tall" id="ft1" top="#5A3A6A" bottom="#E8826A" spot={{ x: 760, color: '#BFE4FF', o: 0.35 }} vig={0.35} />
    {/* # window with the night city, a floor lamp */}
    <rect x={640} y={560} width={360} height={360} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={656} y={576} width={328} height={328} fill="#1E2A4A" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={670 + (k % 6) * 52} y={700 + Math.floor(k / 6) * 90} width={34} height={60} fill={k % 3 ? '#FFD8A0' : '#2A3A5A'} />)}
    <rect x={70} y={760} width={14} height={760} fill="#4A4A52" /><path d="M20 760 L134 760 L110 690 L44 690 Z" fill="#F4E0B0" stroke={INK} strokeWidth={5} />
    {/* # floor and rug */}
    <rect x={0} y={1500} width={1080} height={420} fill="#B07D4C" stroke={INK} strokeWidth={8} /><ellipse cx={540} cy={1640} rx={460} ry={70} fill="#E8685A" opacity={0.7} />
    {/* # the sofa with you asleep */}
    <rect x={120} y={1180} width={640} height={330} rx={60} fill="#5A8AA8" stroke={INK} strokeWidth={6} />
    <Person who="youFT" pose="sit" face="smiling" x={420} y={1560} head={120} />
    <rect x={100} y={1400} width={680} height={170} rx={40} fill="#6A9AB8" stroke={INK} strokeWidth={6} />
    {/* # the giant phone lighting up with the charge */}
    <g transform="translate(850 1180) rotate(8)"><rect x={-170} y={-320} width={340} height={640} rx={44} fill="#1A1A20" stroke={INK} strokeWidth={6} /><rect x={-150} y={-290} width={300} height={580} rx={28} fill="#FFFFFF" />
      <rect x={-150} y={-290} width={300} height={90} fill="#2A4A8A" /><text y={-232} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 4 }}>YOUR BANK</text>
      <rect x={-130} y={-150} width={260} height={170} rx={18} fill="#FDECEA" stroke="#C8202E" strokeWidth={5} /><text y={-90} textAnchor="middle" fill={INK} style={{ font: '800 24px "Inter"' }}>STREAMFLIX</text>
      <text y={-16} textAnchor="middle" fill="#C8202E" style={{ font: '400 84px "Bebas Neue"' }}>−$14.99</text></g>
    {/* # your card on the table */}
    <g transform="translate(300 1700) rotate(-8)"><rect x={-130} y={-80} width={260} height={160} rx={18} fill="#2A4A8A" stroke={INK} strokeWidth={5} /><rect x={-104} y={-14} width={50} height={36} rx={6} fill="#F2B83A" /></g>
    <Head p="white-lime" lines={[{ t: 'FREE TRIAL.', size: 190 }, { t: 'YOU PAID ANYWAY.', size: 140 }]} x={540} y={300} />
  </g>
))

export const FTRIAL1124: V2[] = [...FT]
