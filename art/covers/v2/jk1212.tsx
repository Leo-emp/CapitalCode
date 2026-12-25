// ============================================================
// COVER v2: "Same Jacket, Different Sacrifice" (2026-12-12), MIX style — ink jacket Short.
// Mini-story: a clothing store, two shoppers on the same floor line, each under the SAME $200 rust jacket on a hanger.
//   Under the worker ($25/h): 8 clocks + red tag 8 HOURS, worried. Under the buyer ($50/h): 4 clocks + green 4 HOURS, smiling.
// Owner 2026-12-12: no repeat bg colours (last 4 blue, parking gold) → mint #A8E6B8. palcheck → white-orange (76).
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { BB } from '../../diorama/goals25/props'
import { INK } from '../../diorama/invest1208/props'

const FLOOR = 1660
const Jacket: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-40 -170 Q0 -215 40 -170" fill="none" stroke="#8A92A8" strokeWidth={8} />
    <path d="M0 -215 V-232 Q0 -250 16 -250" fill="none" stroke="#8A92A8" strokeWidth={8} />
    <path d="M-95 -120 L-160 -40 L-150 90 L-108 92 L-100 -20Z M95 -120 L160 -40 L150 90 L108 92 L100 -20Z" fill="#C2683F" stroke={INK} strokeWidth={6} />
    <path d="M-100 -130 Q0 -150 100 -130 L104 110 H-104Z" fill="#C2683F" stroke={INK} strokeWidth={6} />
    <rect x={-104} y={92} width={208} height={30} rx={8} fill="#9A4E2C" stroke={INK} strokeWidth={5} />
    <path d="M-60 -140 L0 -90 L60 -140 L40 -158 L0 -122 L-40 -158Z" fill="#9A4E2C" stroke={INK} strokeWidth={5} />
    <path d="M0 -100 V100" stroke={INK} strokeWidth={5} />
    <path d="M-80 20 L-40 10 M80 20 L40 10" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {/* # $200 tag */}
    <g transform="translate(120 -60) rotate(12)">
      <path d="M-10 0 H120 L150 34 L120 68 H-10Z" fill="#FFF7E0" stroke={INK} strokeWidth={5} />
      <text x={62} y={50} textAnchor="middle" fill="#E5484D" style={BB(44, 1)}>$200</text>
    </g>
  </g>
)
const Clock: React.FC<{ x: number; y: number; r: number; a: number }> = ({ x, y, r, a }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path transform={`rotate(${a})`} d={`M0 0 V${-r * 0.7}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <path transform={`rotate(${a * 3 + 90})`} d={`M0 0 V${-r * 0.45}`} stroke="#E5484D" strokeWidth={6} strokeLinecap="round" />
  </g>
)
const Tag: React.FC<{ x: number; y: number; w: number; t: string; fg: string; r?: number }> = ({ x, y, w, t, fg, r = 0 }) => (
  <g transform={`rotate(${r} ${x} ${y})`}>
    <rect x={x - w / 2} y={y - 50} width={w} height={100} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <text x={x} y={y + 30} textAnchor="middle" fill={fg} style={BB(84, 1)}>{t}</text>
  </g>
)

const JK1 = pair3('Same Jacket, Different Sacrifice', 'jk1', 'MIX: mint clothing store, two shoppers on one floor line under the same $200 rust jacket. Left worker: 8 clocks + red 8 HOURS, worried. Right buyer: 4 clocks + green 4 HOURS, smiling. Headline "SAME JACKET. / DIFFERENT SACRIFICE" white + orange.', () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#A8E6B8" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={0} width={60} height={1920} fill="#9CDCAD" />)}
    {/* # back shelves of folded clothes */}
    {[700, 880].map((sy, r) => <g key={r}>
      <rect x={-20} y={sy} width={1120} height={20} fill="#B9844F" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={10 + i * 92} y={sy - 52} width={76} height={52} rx={8} fill={['#7FB3D5', '#F2C9A0', '#F29AC2', '#E6BF52', '#B9CBA6', '#C9B6F0'][(i + r * 2) % 6]} stroke={INK} strokeWidth={4} />)}
    </g>)}
    {/* # floor */}
    <rect x={0} y={FLOOR - 10} width={1080} height={400} fill="#D9A86C" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 160} ${FLOOR} L${k * 160 - 80} 1920`} stroke="#C28F55" strokeWidth={6} />)}
    {/* # divider */}
    <rect x={530} y={950} width={20} height={720} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {/* # LEFT worker ($25/h): jacket on a stand beside him, 8 clocks, red 8 HOURS */}
    <Tag x={270} y={950} w={380} t="8 HOURS" fg="#E5484D" r={-4} />
    {Array.from({ length: 8 }, (_, i) => <Clock key={i} x={120 + (i % 4) * 100} y={1060 + Math.floor(i / 4) * 86} r={38} a={i * 45} />)}
    <rect x={125} y={1260} width={10} height={FLOOR - 1260} fill="#8A92A8" stroke={INK} strokeWidth={3} />
    <Jacket x={130} y={1460} s={0.72} />
    <Person who="worker" pose="despair" face="worried" x={400} y={FLOOR + 150} head={104} main={false} flip />
    {/* # RIGHT buyer ($50/h): same jacket, only 4 clocks, green 4 HOURS */}
    <Tag x={810} y={950} w={380} t="4 HOURS" fg="#2E9A4E" r={4} />
    {Array.from({ length: 4 }, (_, i) => <Clock key={i} x={660 + i * 100} y={1060} r={38} a={i * 45} />)}
    <rect x={855} y={1260} width={10} height={FLOOR - 1260} fill="#8A92A8" stroke={INK} strokeWidth={3} />
    <Jacket x={860} y={1460} s={0.72} />
    <Person who="buyer" pose="celebrate" face="smiling" x={660} y={FLOOR + 150} head={104} main={false} />
    <Head p="white-orange" lines={[{ t: 'SAME JACKET.', size: 170 }, { t: 'DIFFERENT', size: 150 }, { t: 'SACRIFICE', size: 170 }]} x={540} y={290} />
  </g>
))

export const JK1212COVER: V2[] = [...JK1]
