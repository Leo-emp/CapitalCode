// ============================================================
// COVER — "They Sold on Friday. Monday Was the Market's Best Day in a Year and a Half." (story Short, 2026-11-25). CC v2 MIX, 3 sizes.
// Main idea: small investors sold right before the best day — the rally left without them.
// Picture: the video's own station — a green MONDAY RALLY train pulling away (+4.7% on its side), a small investor
// (rig look rtBarista) left on the platform holding a phone with a red SELL. Facts: f_retail, f_mon.
// Palette: palcheck "#0E3A22" → white-coral (80, not RECENT). Key art inside y 240–1680.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'

const DS = pair3("They Sold on Friday. Monday Was the Market's Best Day in a Year and a Half.", 'ds1', 'A station platform: the green MONDAY RALLY train (+4.7%) pulls away while a small investor who just pressed SELL is left behind — "SOLD FRIDAY. MISSED MONDAY."', () => (
  <g>
    <Bg c="tall" id="ds1" top="#0E3A22" bottom="#1E5A3A" spot={{ x: 540, color: '#FFE6B0', o: 0.3 }} vig={0.4} />
    {/* # the rally train, pulling out to the right */}
    <g transform="translate(560 900)"><rect x={-420} y={-210} width={940} height={400} rx={50} fill="#2EB06A" stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-370 + k * 220} y={-160} width={170} height={130} rx={14} fill="#BFE4FF" stroke={INK} strokeWidth={4} />)}
      <rect x={-420} y={110} width={940} height={26} fill="#1E6A3E" />
      <text x={60} y={86} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 120px "Bebas Neue"', letterSpacing: 8 }}>+4.7%</text>
      {[-300, 380].map((wx) => <circle key={wx} cx={wx} cy={196} r={40} fill="#2A2A30" />)}
      {[0, 1, 2].map((k) => <path key={k} d={`M-470 ${-120 + k * 90} H-560`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}</g>
    {/* # platform edge */}
    <rect x={0} y={1080} width={1080} height={40} fill="#F2B83A" /><rect x={0} y={1120} width={1080} height={800} fill="#5A5A62" />
    <Person who="rtBarista" pose="hold" face="worried" x={400} y={1660} head={130} hold={(h) => <g transform={`translate(${h.x} ${h.y - 120}) rotate(8) scale(0.8)`}><rect x={-90} y={-170} width={180} height={340} rx={24} fill="#16161C" /><rect x={-78} y={-152} width={156} height={304} rx={14} fill="#F4F6F8" />
      <path d="M-56 -60 L-20 -40 L10 -70 L56 40" stroke="#E0483C" strokeWidth={8} fill="none" />
      <rect x={-62} y={70} width={124} height={54} rx={27} fill="#A8281E" /><text y={108} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 4 }}>SELL</text></g>} />
    <Head p="white-coral" lines={[{ t: 'SOLD FRIDAY.', size: 170 }, { t: 'MISSED MONDAY.', size: 160 }]} x={540} y={320} />
  </g>
))

export const DIPSELL1125: V2[] = [...DS]
