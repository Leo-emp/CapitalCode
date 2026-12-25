// ============================================================
// COVER — "Why the Cheapest Hotel Can Cost You More" (story Short, 2026-12-05).
// MIX style: one dusk resort scene that answers the title at a glance.
// Main idea (the title's answer): the cheapest price on the app hides a mandatory resort fee, so the "cheap" room
// really costs more — the video's example: $129 shown + $42 resort fee = $171 a night (facts f_ex129, f_42, f_171).
// Picture: the Sunset Palms tower at dusk; a giant phone shows the app's top card "$129" crossed out;
// a red "$42 RESORT FEE" tag swings off the phone on a string; the real "$171 A NIGHT" tag beside it;
// our hero mid-size, shocked, with his suitcase at the hotel entrance reading the bill.
// Fact card (f_2b): "US GUESTS PAID $2 BILLION IN FEES · 2015".
// Headline adds to the title (the twist): "$129? / REALLY $171."
// Palette: palcheck "#3A2A5A" → red-yellow (88, complementary pop, not RECENT).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { SunsetSky, Mountains, ResortSkyline, Tower, Palm, Phone, AppList, PriceTag, Glow, BB, CORAL, TURQ, GOLD, RED, type HotelCard } from '../../diorama/storyhotel/props'

const ONE: HotelCard = { name: 'Sunset Palms', price: 129, fee: true, star: 4, pic: 'pool' }
const TWO: HotelCard = { name: 'Desert Rose', price: 159, star: 4, pic: 'tower' }
const THREE: HotelCard = { name: 'Golden Mirage', price: 189, fee: true, star: 5, pic: 'gold' }

const HOTEL = pair3('Why the Cheapest Hotel Can Cost You More', 'ht1', 'A dusk Vegas resort: a giant phone shows the cheapest card $129 crossed out, a red $42 RESORT FEE tag swings off it, the real $171 A NIGHT tag beside it; our hero shocked at the entrance with his suitcase; card US GUESTS PAID $2 BILLION IN FEES (2015). "$129? REALLY $171."', () => (
  <g>
    {/* # dusk sky, mountains, the resort skyline and the Sunset Palms tower */}
    <SunsetSky id="ht1" h={1500} sunX={820} sunY={1240} tone="dusk" />
    <Mountains y={1280} c1="#A86A8A" c2="#8A5A7A" />
    <ResortSkyline y={1500} lit={0.85} />
    <Tower x={40} y={1500} w={300} h={800} c="#FFE2C0" c2="#F2C8A0" crown="arch" lit={0.75} sign="SUNSET PALMS" signC={CORAL} />
    <rect y={1490} width={1080} height={430} fill="#E8D2B0" stroke={INK} strokeWidth={6} />
    <path d="M380 1490 H700 L820 1920 H260 Z" fill="#C8283A" />
    <Palm x={60} y={1520} s={1.2} /><Palm x={1020} y={1520} s={1.15} lean={-6} />
    {/* # the giant phone: the cheapest card on top, its $129 crossed out */}
    <Glow id="ht1-ph" x={640} y={1040} r={520} c="#FFF2C0" o={0.4} />
    <g transform="rotate(5 640 1050)">
      <Phone x={640} y={1050} s={0.68}>
        <AppList cards={[ONE, TWO, THREE]} sorted={1} hi={[1]} feeO={1} />
        <path d="M330 470 L520 410" stroke={RED} strokeWidth={14} strokeLinecap="round" />
      </Phone>
    </g>
    {/* # the $42 resort fee swings off the phone on a string; the real price beside it */}
    <path d="M830 1360 Q880 1380 880 1400" stroke={INK} strokeWidth={5} fill="none" />
    <PriceTag x={880} y={1450} s={0.8} r={10} text="+$42" sub="RESORT FEE" c="#FFE0D8" ink={RED} />
    <g transform="translate(250 870) rotate(-8)"><PriceTag x={0} y={0} s={1.05} text="$171" sub="A NIGHT" c="#FFFFFF" ink={RED} /></g>
    {/* # our hero at the entrance, shocked, reading the bill, suitcase beside him */}
    <Glow id="ht1-hero" x={300} y={1500} r={300} c="#FFD08A" o={0.25} />
    <Person pose="phone" face="shocked" x={300} y={1680} head={130} hold={(h) => <g transform={`translate(${h.x} ${h.y}) rotate(-8)`}><rect x={-34} y={-50} width={68} height={96} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-22 -26 H22 M-22 -6 H14 M-22 14 H22" stroke={RED} strokeWidth={5} /></g>} />
    <g transform="translate(470 1690)"><rect x={-56} y={-160} width={112} height={150} rx={16} fill={TURQ} stroke={INK} strokeWidth={5} /><path d="M-28 -160 V-210 H28 V-160" stroke={INK} strokeWidth={8} fill="none" /><circle cx={-36} cy={-4} r={10} fill={INK} /><circle cx={36} cy={-4} r={10} fill={INK} /></g>
    {/* # the fact card */}
    <g transform="rotate(-3 790 1600)"><rect x={590} y={1535} width={400} height={140} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={790} y={1592} textAnchor="middle" style={BB(44)} fill="#1E2A44">US GUESTS PAID</text>
      <text x={790} y={1654} textAnchor="middle" style={BB(56)} fill={RED}>$2B IN FEES · 2015</text></g>
    <Head p="red-yellow" lines={[{ t: '$129?', size: 210 }, { t: 'REALLY $171.', size: 170 }]} x={540} y={270} />
    <rect width={0} height={0} fill={GOLD} />
  </g>
))

export const HOTEL1205: V2[] = [...HOTEL]
