// ============================================================
// COVER — "The Two Shares That Control Anthropic" (story Short, 2026-11-24; owner wants the CC v2 cover system,
// MIX style, 3 sizes, as for the pizza Short). Main idea: two special shares (earning nothing) control Anthropic.
// Picture: the video's own marble vault — a glass case on a velvet pedestal with the gold CLASS F and silver CLASS T
// shares glowing, a velvet NOT FOR SALE rope; a founder (rig look fdA) proudly presents them, a buyer (pubB) is shocked.
// Facts: f_classf, f_classt (one share each). Palette: palcheck "#5A2E3A" → white-mint (80, complementary, not RECENT).
// All key art inside y 240–1680; pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { Bg, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Cert } from '../../diorama/anthro2/sets'

const AN = pair3('The Two Shares That Control Anthropic', 'an2', 'A marble vault: a glass case on a velvet pedestal holds two glowing special shares (gold F, silver T) behind a NOT FOR SALE rope; a founder presents them proudly, a buyer gasps: "2 SHARES RUN ANTHROPIC."', () => (
  <g>
    <Bg c="tall" id="an2" top="#5A2E3A" bottom="#C8764E" spot={{ x: 540, color: '#FFE6A0', o: 0.45 }} vig={0.35} />
    {/* # marble columns at the sides */}
    {[70, 1010].map((cx) => <g key={cx}><rect x={cx - 56} y={560} width={112} height={1100} fill="#F4E8D6" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((k) => <rect key={k} x={cx - 32 + k * 24} y={590} width={10} height={1040} fill="#E6D8C2" />)}<rect x={cx - 70} y={540} width={140} height={40} fill="#E8D8C0" stroke={INK} strokeWidth={6} /></g>)}
    {/* # floor */}
    <rect x={0} y={1500} width={1080} height={420} fill="#D8C4A8" stroke={INK} strokeWidth={8} />
    {/* # the pedestal and glass case with the two shares */}
    <rect x={300} y={1240} width={480} height={260} rx={10} fill="#7A2E3E" stroke={INK} strokeWidth={8} />
    <rect x={280} y={1210} width={520} height={44} rx={8} fill="#9A3A4A" stroke={INK} strokeWidth={6} />
    <rect x={290} y={700} width={500} height={510} rx={12} fill="#DFF2FA" opacity={0.35} stroke="#FFFFFF" strokeWidth={8} />
    <Cert x={430} y={960} s={0.82} r={-7} kind="F" glow={1} />
    <Cert x={660} y={1000} s={0.82} r={6} kind="T" glow={1} />
    <path d="M320 720 L360 1190 M720 730 L760 1170" stroke="#FFFFFF" strokeWidth={12} opacity={0.4} />
    {/* # sparkles */}
    {[[330, 760], [760, 820], [520, 1160], [800, 1100]].map(([sx, sy], k) => <path key={k} d={`M${sx} ${sy - 22} L${sx + 6} ${sy - 6} L${sx + 22} ${sy} L${sx + 6} ${sy + 6} L${sx} ${sy + 22} L${sx - 6} ${sy + 6} L${sx - 22} ${sy} L${sx - 6} ${sy - 6} Z`} fill="#FFF6C0" stroke={INK} strokeWidth={3} />)}
    {/* # the velvet rope with NOT FOR SALE */}
    {[170, 910].map((px) => <g key={px}><rect x={px - 12} y={1380} width={24} height={260} fill="#C8A04A" stroke={INK} strokeWidth={4} /><circle cx={px} cy={1374} r={24} fill="#E8C060" stroke={INK} strokeWidth={4} /></g>)}
    <path d="M170 1400 Q540 1500 910 1400" stroke="#B8202E" strokeWidth={22} fill="none" />
    <g transform="translate(540 1490) rotate(-3)"><rect x={-180} y={-42} width={360} height={84} rx={10} fill="#FFFDF6" stroke="#B8202E" strokeWidth={6} />
      <text y={22} textAnchor="middle" fill="#B8202E" style={{ font: '400 62px "Bebas Neue"', letterSpacing: 5 }}>NOT FOR SALE</text></g>
    {/* # a founder presents them (left), a buyer gasps (right) */}
    <Person who="fdA" pose="present" face="smug" x={150} y={1660} head={118} />
    <Person who="pubB" pose="shock" face="shocked" x={940} y={1660} head={118} flip />
    <Head p="white-mint" lines={[{ t: '2 SHARES', size: 200 }, { t: 'RUN ANTHROPIC', size: 150 }]} x={540} y={300} />
  </g>
))

export const ANTHRO1124: V2[] = [...AN]
