// ============================================================
// COVER v2 #2 — "4 Money Ideas That Decide If Time Works For You or Against You"
// (owner 2026-11-15 picked option A: "SAME $100. TWO FUTURES.")
// The whole video in one picture: Ava holds ONE $100 bill where the road splits.
//   left road (red, downhill)  = inflation + low real return shrink the bill,
//                                 and a credit-card monster (21%) waits at the bottom
//   right road (green, uphill) = compounding grows it into a $76K money tree
// Light cream base (owner likes light colours), red/green tint per side.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { v2, Canvas2, Bg, P, Bill, Stamp, BrandCard, Say, INK } from './kit'
import { CloseUp, Shock } from './scene'

const W = 'wide' as const
const TITLE = '4 Money Ideas That Decide If Time Works For You or Against Y'

// # a credit card with angry eyes + teeth = debt that compounds against you
const CardMonster: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <BrandCard x={0} y={0} r={-8} s={1} a="#1B2A44" b="#C8102E" name="CREDIT" />
    {/* # angry eyes on the card */}
    {[-1, 1].map((k) => <g key={k}>
      <circle cx={k * 150 + 60} cy={-10} r={62} fill="#FFFFFF" stroke={INK} strokeWidth={12} />
      <circle cx={k * 150 + 60 + 14} cy={0} r={28} fill={INK} />
      <path d={`M${k * 150 + 60 - 70} ${-90 + (k < 0 ? -20 : 20)} L${k * 150 + 60 + 70} ${-90 + (k < 0 ? 20 : -20)}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
    </g>)}
    {/* # jagged mouth */}
    <path d="M-150 150 L-100 110 L-50 150 L0 110 L50 150 L100 110 L150 150 L200 110 L250 150 Q60 260 -150 150 Z" fill="#3A0E14" stroke={INK} strokeWidth={12} />
  </g>
)

export const L_TIME2 = { ...v2('long', TITLE, 'time4b',
  'Ava holds one $100 bill at a fork: the red road down shrinks the bill to a scrap toward a 21% credit-card monster; the green road up grows it into a $76K money tree: "SAME $100. TWO FUTURES."', () => (
  <Canvas2 c={W}>
    {/* # cream base, then a pale red left half and a pale green right half */}
    <Bg c={W} id="t4b" top="#FFF6E6" bottom="#F3E2C4" vig={0.25} />
    <path d="M0 0 L930 0 L960 1080 L0 1080 Z" fill="#FF5A4E" opacity={0.18} />
    <path d="M990 0 L1920 0 L1920 1080 L960 1080 Z" fill="#2FC46E" opacity={0.2} />
    <Glow id="t4bg" x={1560} y={560} r={420} color="#FFF2A8" opacity={0.6} />

    {/* # the fork in the road: one path from Ava splitting left (down) and right (up) */}
    <g strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M960 1100 L960 860 Q900 800 600 900 L80 1060" stroke={INK} strokeWidth={150} />
      <path d="M960 1100 L960 860 Q1020 780 1300 700 L1800 560" stroke={INK} strokeWidth={150} />
      <path d="M960 1100 L960 860 Q900 800 600 900 L80 1060" stroke="#E7B9A4" strokeWidth={130} />
      <path d="M960 1100 L960 860 Q1020 780 1300 700 L1800 560" stroke="#BFE3B0" strokeWidth={130} />
    </g>

    {/* # left: the same bill shrinking as it goes down the red road */}
    <Bill x={720} y={720} r={-8} s={0.85} c="#8FCB8A" />
    <Bill x={520} y={790} r={10} s={0.6} c="#A9C79B" />
    <Bill x={360} y={850} r={-14} s={0.38} c="#BFC7A6" />
    <Bill x={250} y={890} r={18} s={0.2} c="#C9C2AE" />
    {/* # the debt monster waiting at the bottom left */}
    <CardMonster x={250} y={600} s={0.38} />
    <Stamp x={380} y={460} t="21%" size={110} fill="#FF3B30" ring="#FFFFFF" r={-6} />

    {/* # right: the bill grows into a big money tree up the green road */}
    <P id="money-tree" x={1580} y={500} s={520} />
    <Stamp x={1580} y={860} t="$76K" size={150} fill="#1E9A50" ring="#FFFFFF" r={4} />

    {/* # Ava at the fork, holding up her one $100 bill */}
    <CloseUp who="zoe" pose="holdUp" face="smiling" cx={960} headY={600} headH={88} sweat={false} />
    <Bill x={960} y={545} s={0.8} />
    <Stamp x={960} y={562} t="$100" size={48} fill="#FFFFFF" ring="#2E7A3A" />

    {/* # the words: one shock line up top */}
    {/* # owner 2026-11-15: no red, no navy — natural white words with a dark outline */}
    <Say lines={[{ t: 'SAME $100.', size: 170, color: '#FFFFFF' }, { t: 'TWO FUTURES.', size: 130, color: '#2FC46E' }]} x={960} y={40} r={-2} ring={INK} />
  </Canvas2>
)) }

// ============================================================
// TALL version (TikTok 1080×1440 crop + FB/IG 1080×1920): the auto crop cut the card
// monster and the tree, so the same story is re-laid out for 9:16 with all key art
// inside y 240–1680. One drawing, two logo spots (TikTok y 270 before the crop, FB/IG y 30).
// ============================================================
import { CoverCanvas } from '../kit'
import { Emblem } from '../../logo/Emblem'
const TimeTall: React.FC<{ logoY: number }> = ({ logoY }) => (
  <CoverCanvas canvas="tall" emblem="none">
    <Bg c="tall" id="t4t" top="#FFF6E6" bottom="#F3E2C4" vig={0.25} />
    <path d="M0 0 L525 0 L540 1920 L0 1920 Z" fill="#FF5A4E" opacity={0.18} />
    <path d="M555 0 L1080 0 L1080 1920 L540 1920 Z" fill="#2FC46E" opacity={0.2} />
    <Glow id="t4tg" x={850} y={880} r={340} color="#FFF2A8" opacity={0.6} />
    {/* # the fork: left road bends down to the red side, right road climbs the green side */}
    <g strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M540 1760 L540 1250 Q480 1200 300 1260 L-60 1380" stroke={INK} strokeWidth={130} />
      <path d="M540 1760 L540 1250 Q600 1170 800 1100 L1140 960" stroke={INK} strokeWidth={130} />
      <path d="M540 1760 L540 1250 Q480 1200 300 1260 L-60 1380" stroke="#E7B9A4" strokeWidth={112} />
      <path d="M540 1760 L540 1250 Q600 1170 800 1100 L1140 960" stroke="#BFE3B0" strokeWidth={112} />
    </g>
    {/* # left: the bill shrinks down the red road; the 21% card monster sits above the bills, level with the tree (owner 2026-11-15) */}
    <Bill x={390} y={1120} r={-8} s={0.6} c="#8FCB8A" />
    <Bill x={250} y={1170} r={10} s={0.42} c="#A9C79B" />
    <Bill x={140} y={1215} r={-14} s={0.26} c="#BFC7A6" />
    <Stamp x={240} y={770} t="21%" size={96} fill="#FF3B30" ring="#FFFFFF" r={-6} />
    <CardMonster x={230} y={900} s={0.3} />
    {/* # right: the money tree grows up the green road */}
    <P id="money-tree" x={850} y={870} s={380} />
    <Stamp x={850} y={1330} t="$76K" size={130} fill="#1E9A50" ring="#FFFFFF" r={4} />
    {/* # Ava at the fork with her one $100 */}
    <CloseUp who="zoe" pose="holdUp" face="smiling" cx={540} headY={880} headH={80} sweat={false} />
    <Bill x={540} y={830} s={0.72} />
    <Stamp x={540} y={846} t="$100" size={44} fill="#FFFFFF" ring="#2E7A3A" />
    <Say lines={[{ t: 'SAME $100.', size: 150, color: '#FFFFFF' }, { t: 'TWO FUTURES.', size: 118, color: '#2FC46E' }]} x={540} y={270} r={-2} ring={INK} />
    <g transform={`translate(30 ${logoY})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
  </CoverCanvas>
)
const TT = 'Tall: Ava at a fork holding $100; red road shrinks it toward a 21% card monster, green road grows a $76K money tree.'
export const L_TIME2_TT = { ...v2('shorts', TITLE, 'time4b-tt', TT, () => <TimeTall logoY={270} />) }
export const L_TIME2_FB = { ...v2('shorts', TITLE, 'time4b-fbig', TT, () => <TimeTall logoY={30} />) }
