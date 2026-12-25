// ============================================================
// COVERS for the 2026-12-09 overnight viral-format reels (one SCENE cover each; owner: headline never dark).
//   buf9  "Why one share costs more than a house": Buffett portrait + gold share in a case vs a house,
//         "1 SHARE > A HOUSE" red + yellow on deep indigo (#2E2A6E, palcheck red-yellow)
//   trk9  "$40K salary, $90K truck": hero shrugging by the red pickup in the showroom,
//         "$40K SALARY / $90K TRUCK" white + cyan on red (#C8323C, palcheck white-cyan)
//   hrs9  "How many hours does it cost?": hero by the sneakers on a pedestal, tag "13 HOURS", drawn divide sign,
//         "PRICE ÷ PAY" is NOT used (Bebas ÷ bug): "HOW MANY HOURS / DOES IT COST?" white + pink on teal (#0F8A7E)
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Hall, Portrait, Cert, House, Case } from '../../diorama/buffett1209/buffett'
import { Showroom, Truck } from '../../diorama/truck1209/truck'
import { Shop, Sneaker, Pedestal, Divide } from '../../diorama/hours1209/hours'
import { Sparkle } from '../../diorama/goals25/props'
import { BB, INK } from '../../diorama/invest1208/props'

const Band: React.FC<{ bg: string; edge: string }> = ({ bg, edge }) => <g><rect x={0} y={0} width={1080} height={600} fill={bg} /><rect x={0} y={592} width={1080} height={12} fill={edge} /></g>
const Label: React.FC<{ x: number; y: number; t: string; col: string; size?: number; r?: number }> = ({ x, y, t, col, size = 70, r = -4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-(t.length * size * 0.27 + 30)} y={-size * 0.78} width={2 * (t.length * size * 0.27 + 30)} height={size * 1.56} rx={16} fill={col} stroke={INK} strokeWidth={7} />
    <text y={size * 0.36} textAnchor="middle" fill={INK} style={BB(size)}>{t}</text></g>
)

const BUF = pair3("Why One Share of Buffett's Company Costs More Than a House", 'buf9', 'Gallery hall: Buffett portrait above the gold Berkshire share in a glass case, a house beside it with a price tag. "1 SHARE / MORE THAN A HOUSE" red and yellow on deep indigo.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#2E2A6E" />
    <g transform="translate(0 200)"><Hall /></g>
    <Band bg="#2E2A6E" edge="#1E1A50" />
    <Portrait x={540} y={900} s={0.9} mood="smirk" />
    <g transform="translate(-40 260)"><Case x={300} y={1100}><Cert x={0} y={40} s={0.8} /></Case></g>
    <Sparkle x={260} y={1250} k={0.6} r={170} />
    <House x={810} y={1640} s={1.15} />
    <Label x={810} y={1220} t="$416,700" col="#FFF6D8" size={58} r={5} />
    <Label x={260} y={1000} t="$860,000" col="#FFF6D8" size={58} r={-5} />
    <Head p="red-yellow" lines={[{ t: '1 SHARE', size: 190 }, { t: 'MORE THAN A HOUSE', size: 112 }]} x={540} y={300} />
  </g>
))
const TRK = pair3('He Makes $40K a Year and Bought a $90K Truck', 'trk9', 'Showroom: hero shrugging beside a shiny red pickup with a $90,000 tag and a $40,000/YEAR badge. "$40K SALARY / $90K TRUCK" white and cyan on red.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#C8323C" />
    <g transform="translate(0 180)"><Showroom /></g>
    <Band bg="#C8323C" edge="#8E1E26" />
    <ellipse cx={660} cy={1616} rx={440} ry={40} fill="#D8D0C4" stroke={INK} strokeWidth={5} />
    <Truck x={660} y={1600} s={0.9} shine={0.7} />
    <Label x={720} y={1080} t="$90,000" col="#FFF6D8" size={84} r={5} />
    <Label x={300} y={820} t="$40,000 / YEAR" col="#E2F7EA" size={52} r={-4} />
    <Person pose="shrug" face="shocked" x={190} y={1690} head={160} />
    <Head p="white-cyan" lines={[{ t: '$40K SALARY', size: 170 }, { t: '$90K TRUCK', size: 170 }]} x={540} y={300} />
  </g>
))
const HRS = pair3('Divide Any Price by Your Real Hourly Pay', 'hrs9', 'Shop: red sneakers on a pedestal with a "13 HOURS" tag, a drawn divide sign, the wall clock, hero pointing at it. "HOW MANY HOURS / DOES IT COST?" white and pink on teal.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#0F8A7E" />
    <g transform="translate(0 200)"><Shop hours={13} /></g>
    <Band bg="#0F8A7E" edge="#0A5E56" />
    <g transform="translate(0 200)"><Pedestal x={760}><Sneaker s={1.25} /></Pedestal></g>
    <Label x={760} y={1110} t="13 HOURS" col="#FFD3D3" size={80} r={4} />
    <Divide x={760} y={880} k={1} s={1.05} />
    <Person pose="pointUp" face="shocked" x={250} y={1690} head={165} />
    <Head p="white-pink" lines={[{ t: 'HOW MANY HOURS', size: 140 }, { t: 'DOES IT COST?', size: 150 }]} x={540} y={300} />
  </g>
))

export const REELS1209COVERS: V2[] = [...BUF, ...TRK, ...HRS]
