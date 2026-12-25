// ============================================================
// COVER v2: "Why Your Raise Doesn't Make You Richer" (2026-12-14), MIX style — ink raise Short.
// Pink studio: a giant +$500 coin being chomped by four little munchers (RENT, PHONE, FOOD, SUBS); you stand beside it
// shocked holding an empty wallet. Bg pink #F7A8C8 (new); palcheck → white-mint (88).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

const FLOOR = 1690
const Muncher: React.FC<{ x: number; y: number; col: string; label: string; flip?: boolean }> = ({ x, y, col, label, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M0 0 L66 -46 A80 80 0 1 0 66 46Z" fill={col} stroke={INK} strokeWidth={7} />
    <circle cx={-8} cy={-40} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={-4} cy={-40} r={6} fill={INK} />
    <g transform={`scale(${flip ? -1 : 1} 1)`}><rect x={-70} y={86} width={140} height={46} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={0} y={122} textAnchor="middle" fill={INK} style={BB(36, 1)}>{label}</text></g>
  </g>
)
const RS1 = pair3('Why Your Raise Doesn\'t Make You Richer', 'rs1', 'MIX: pink studio, giant +$500 gold coin with bites missing, four munchers RENT/PHONE/FOOD/SUBS chomping it, you beside it shocked. Headline "WHERE DID / MY RAISE GO?" white + mint.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#F7A8C8" />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 120} y={0} width={56} height={1920} fill="#F29DBF" />)}
    <rect x={0} y={FLOOR} width={1080} height={260} fill="#E58AAE" stroke={INK} strokeWidth={8} />
    {/* # the +$500 coin with bites taken out (bite circles in bg colour) */}
    <g transform="translate(640 1180)">
      <circle r={250} fill="#FFD45E" stroke={INK} strokeWidth={9} />
      <circle r={190} fill="none" stroke="#B8860B" strokeWidth={10} />
      <text x={0} y={60} textAnchor="middle" fill="#B8860B" style={BB(170, 1)}>+500</text>
      {[[-230, -150, 70], [230, -130, 66], [-220, 170, 64], [240, 160, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#F7A8C8" />)}
    </g>
    <Muncher x={390} y={990} col="#E5484D" label="RENT" />
    <Muncher x={890} y={1010} col="#3E8FE0" label="PHONE" flip />
    <Muncher x={400} y={1380} col="#F28A3C" label="FOOD" />
    <Muncher x={900} y={1390} col="#7A4FD6" label="SUBS" flip />
    <Person who="hero" pose="shock" face="shocked" x={170} y={FLOOR + 150} head={100} />
    <Head p="white-mint" lines={[{ t: 'WHERE DID', size: 170 }, { t: 'MY RAISE GO?', size: 160 }]} x={540} y={300} />
  </g>
))
export const RS1214COVER: V2[] = [...RS1]
