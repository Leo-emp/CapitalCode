// ============================================================
// COVER v2: "Why Rich People Borrow Instead of Selling" (2026-12-11), MIX style.
// Mini-story at a glance (the video's main idea: selling costs tax + growth, borrowing keeps the tree growing):
//   one sunny backyard split by a fence post. LEFT: Jake (our hero), slumped beside the stump of his cut money
//   tree, red SOLD stamp, "-$8,000 TAX" flying off. RIGHT: Michael (investor) celebrating beside his big money tree,
//   gold padlock on the trunk (collateral), a LOAN sack and a pile of cash bundles at his feet.
// Full title on top. Drawn once on 9:16; key art inside y 240-1680 (TikTok / IG grid crop).
// palcheck "#8FD0F5" (sky) -> white-gold (88, not RECENT).
// ============================================================
import React from 'react'
import { type V2, Stamp } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { BB, MoneyTree } from '../../diorama/goals25/props'
import { Coin } from '../../diorama/signs1209/signs'
import { INK, GOLD, GREEN } from '../../diorama/invest1208/props'

const FLOOR = 1640

// # one banded $ bundle (same look as the video's cash pile)
const Bundle: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 130 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-44} width={w} height={44} rx={6} fill="#6FC27A" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-22} rx={w * 0.17} ry={14} fill="#A8E2B0" stroke={INK} strokeWidth={3} />
    <text x={0} y={-11} textAnchor="middle" fill="#2E7A3A" style={BB(24, 0)}>$</text>
    <rect x={-w * 0.36} y={-46} width={20} height={48} fill="#F4EBD0" stroke={INK} strokeWidth={3} />
  </g>
)
// # a soft cartoon cloud
const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 30 Q-130 -20 -80 -24 Q-70 -80 -10 -70 Q30 -110 80 -60 Q140 -60 130 0 Q150 30 110 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
)
// # small house for the back row
const House: React.FC<{ x: number; y: number; wall: string; roof: string }> = ({ x, y, wall, roof }) => (
  <g strokeLinejoin="round">
    <rect x={x - 90} y={y - 150} width={180} height={150} fill={wall} stroke={INK} strokeWidth={6} />
    <path d={`M${x - 115} ${y - 145} L${x} ${y - 250} L${x + 115} ${y - 145} Z`} fill={roof} stroke={INK} strokeWidth={6} />
    <rect x={x - 60} y={y - 115} width={50} height={46} fill="#BFE6FF" stroke={INK} strokeWidth={4} />
    <rect x={x + 15} y={y - 95} width={44} height={95} fill="#8A5A3A" stroke={INK} strokeWidth={4} />
  </g>
)
// # white pointer tag
const Tag: React.FC<{ x: number; y: number; w: number; t: string; fg: string; r?: number }> = ({ x, y, w, t, fg, r = 0 }) => (
  <g transform={`rotate(${r} ${x} ${y})`}>
    <rect x={x - w / 2} y={y - 40} width={w} height={80} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text x={x} y={y + 22} textAnchor="middle" fill={fg} style={BB(60, 1)}>{t}</text>
  </g>
)

const BBD1 = pair3('Why Rich People Borrow Instead of Selling', 'bbd1', 'MIX: sunny backyard split by a fence post. Left: Jake slumped by the stump of his cut money tree, red SOLD stamp, -$8,000 TAX flying away. Right: Michael celebrating by his big money tree with a gold padlock (collateral), LOAN sack and a pile of cash bundles. Full title "WHY RICH PEOPLE BORROW INSTEAD OF SELLING" white + gold on sky.', () => (
  <g>
    <defs>
      <linearGradient id="bbdsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5FB4EC" /><stop offset="0.6" stopColor="#8FD0F5" /><stop offset="1" stopColor="#D8F0FF" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#bbdsky)" />
    <circle cx={930} cy={720} r={90} fill="#FFE27A" stroke="#F5B53C" strokeWidth={8} />
    <Cloud x={160} y={760} s={0.8} /><Cloud x={640} y={700} s={0.55} />
    {[[330, 820], [380, 800]].map(([x, y], k) => <path key={k} d={`M${x - 18} ${y} q9 -12 18 0 q9 -12 18 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}
    <g transform="translate(0 -210)">
    {/* # back row: hills + houses + fence */}
    <path d="M-50 1180 Q260 1050 560 1150 T1130 1120 V1400 H-50 Z" fill="#B6E0A0" stroke={INK} strokeWidth={5} />
    <House x={150} y={1290} wall="#F2B8A0" roof="#8A5A44" />
    <House x={560} y={1270} wall="#FFE08A" roof="#5A4A6A" />
    <House x={950} y={1290} wall="#C9B6F0" roof="#8A5A44" />
    <rect x={0} y={1290} width={1080} height={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 19 }, (_, k) => <path key={k} d={`M${k * 58 + 6} 1390 V1250 L${k * 58 + 26} 1228 L${k * 58 + 46} 1250 V1390 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
    <rect x={0} y={1350} width={1080} height={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {/* # lawn */}
    <rect x={0} y={1390} width={1080} height={800} fill="#7CC86A" stroke={INK} strokeWidth={8} />
    {/* # split post down the middle */}
    <rect x={500} y={1140} width={30} height={740} rx={8} fill="#B98A5A" stroke={INK} strokeWidth={6} />

    {/* # LEFT: Jake sold — stump, SOLD stamp, tax flying off */}
    <Part name="stump" kind="object" x={290} y={1700} w={190} h={150}>
      <ellipse cx={385} cy={1850} rx={120} ry={20} fill="#00000022" />
      <rect x={315} y={1720} width={140} height={130} fill="#9A6A42" stroke={INK} strokeWidth={7} />
      <ellipse cx={385} cy={1720} rx={70} ry={20} fill="#E8C08A" stroke={INK} strokeWidth={6} />
      <ellipse cx={385} cy={1720} rx={32} ry={9} fill="none" stroke="#B98A5A" strokeWidth={4} />
    </Part>
    <Stamp x={385} y={1620} t="SOLD" size={84} fill="#E5484D" ring="#FFFFFF" r={-12} />
    <Person pose="despair" face="worried" x={150} y={1860} head={104} />
    <Tag x={250} y={1100} w={340} t="-$8,000 TAX" fg="#E5484D" r={-5} />
    {[[110, 1160, 20], [400, 1180, 16]].map(([x, y, r], k) => <g key={k} opacity={0.75}><Coin x={x} y={y} r={r} t="$" /></g>)}

    {/* # RIGHT: Michael borrowed — big locked money tree, loan sack, cash pile */}
    <Part name="money tree" kind="object" x={700} y={900} w={360} h={560}>
      <MoneyTree x={860} y={1560} s={1.0} k={1} t={0} />
    </Part>
    <g transform="translate(860 1450)">
      <path d="M-30 -20 V-50 A30 30 0 0 1 30 -50 V-20" fill="none" stroke="#8A92A8" strokeWidth={12} />
      <rect x={-46} y={-24} width={92} height={74} rx={12} fill={GOLD} stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={10} r={10} fill={INK} />
    </g>
    {[[740, 1860], [866, 1860], [803, 1816], [929, 1816], [866, 1772], [992, 1860]].map(([x, y], k) => <Bundle key={k} x={x} y={y} />)}
    <g transform="translate(990 1760) scale(0.9)">
      <path d="M-62 0 Q-80 -90 -26 -120 L-36 -146 H36 L26 -120 Q80 -90 62 0 Z" fill="#D8B27A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <text x={0} y={-36} textAnchor="middle" fill="#5A3A1A" style={BB(40, 1)}>LOAN</text>
    </g>
    <Person who="investor" pose="celebrate" face="smiling" x={630} y={1860} head={104} main={false} />
    <Tag x={830} y={1000} w={330} t="STILL GROWING" fg={GREEN} r={4} />
    </g>

    {/* # headline: the complete title */}
    <Head p="white-gold" lines={[{ t: 'WHY RICH PEOPLE', size: 140 }, { t: 'BORROW INSTEAD', size: 140 }, { t: 'OF SELLING', size: 160 }]} x={540} y={290} />
  </g>
))

export const BBD1211COVER: V2[] = [...BBD1]
