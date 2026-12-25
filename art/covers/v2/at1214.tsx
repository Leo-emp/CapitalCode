// ============================================================
// COVER v2: "The ATM Cheat Code" (2026-12-14), MIX style — ink ATM Short.
// A busy bar entrance at night-lit coral: your smiling ATM by the door spits cash, a queue waits, you celebrate beside it.
// Tag "$2.50 EVERY TIME". Owner rule: bg unlike recent covers (blue/gold/mint) → coral #FF7A59; palcheck → white-cyan (88).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

const FLOOR = 1680
const Bill: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-70} y={-34} width={140} height={68} rx={8} fill="#8FD18A" stroke={INK} strokeWidth={5} />
    <circle r={18} fill="#C9E8B5" stroke={INK} strokeWidth={3} />
    <text x={0} y={9} textAnchor="middle" fill={INK} style={BB(26, 1)}>$</text>
  </g>
)
const AT1 = pair3('The ATM Cheat Code', 'at1', 'MIX: coral bar front "THE TIPSY OWL", your smiling ATM by the door spitting cash, a queue of three, you celebrating beside it; red tag "$2.50 EVERY TIME". Headline "THE ATM / CHEAT CODE" white + cyan.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#FF7A59" />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 120} y={0} width={56} height={1920} fill="#F86F4E" />)}
    {/* # bar facade */}
    <rect x={40} y={760} width={1000} height={920} fill="#5A3A28" stroke={INK} strokeWidth={8} />
    <rect x={180} y={790} width={720} height={110} rx={14} fill="#2B2340" stroke={INK} strokeWidth={6} />
    <text x={540} y={872} textAnchor="middle" fill="#FFD45E" style={BB(78, 1)}>THE TIPSY OWL</text>
    {[120, 760].map((wx) => <rect key={wx} x={wx} y={960} width={200} height={240} rx={10} fill="#FFE9A8" stroke={INK} strokeWidth={6} />)}
    <rect x={420} y={960} width={240} height={720} fill="#3A2518" stroke={INK} strokeWidth={6} />
    {/* # the ATM: smiling face, cash fanning out */}
    <g transform="translate(250 1680)">
      <rect x={-130} y={-470} width={260} height={470} rx={24} fill="#8FC9A8" stroke={INK} strokeWidth={8} />
      <rect x={-96} y={-430} width={192} height={130} rx={14} fill="#BFF5EE" stroke={INK} strokeWidth={6} />
      <circle cx={-34} cy={-380} r={11} fill={INK} /><circle cx={34} cy={-380} r={11} fill={INK} />
      <path d="M-40 -340 Q0 -305 40 -340" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <rect x={-80} y={-250} width={160} height={24} rx={6} fill={INK} />
      <text x={0} y={-120} textAnchor="middle" fill={INK} style={BB(70, 1)}>ATM</text>
    </g>
    {[[130, 1330, -30], [210, 1270, -8], [300, 1290, 18], [380, 1340, 34], [60, 1410, -48]].map(([x, y, r], i) => <Bill key={i} x={x} y={y} r={r} />)}
    {/* # the queue + you */}
    <Person who="pdVolA" pose="idle" face="smiling" x={980} y={FLOOR + 150} head={80} main={false} flip />
    <Person who="htGuestA" pose="holdChest" face="smiling" x={860} y={FLOOR + 150} head={84} main={false} flip />
    <Person who="hero" pose="celebrate" face="smiling" x={600} y={FLOOR + 150} head={104} />
    <rect x={0} y={FLOOR} width={1080} height={260} fill="#B9A58B" stroke={INK} strokeWidth={8} />
    <g transform="translate(760 1180) rotate(6)">
      <path d="M-180 -60 H150 L200 0 L150 60 H-180Z" fill="#E5484D" stroke={INK} strokeWidth={7} />
      <text x={-10} y={-6} textAnchor="middle" fill="#FFFFFF" style={BB(60, 1)}>$2.50</text>
      <text x={-10} y={46} textAnchor="middle" fill="#FFFFFF" style={BB(40, 1)}>EVERY TIME</text>
    </g>
    <Head p="white-cyan" lines={[{ t: 'THE ATM', size: 190 }, { t: 'CHEAT CODE', size: 170 }]} x={540} y={310} />
  </g>
))
export const AT1214COVER: V2[] = [...AT1]
