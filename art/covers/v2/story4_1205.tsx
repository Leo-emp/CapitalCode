// ============================================================
// COVERS — the four "you" story Shorts of 2026-12-05 (owner scripts): plane tickets, the $120 steak,
// loyalty cards, casino free drinks. MIX style, each one scene that answers its title at a glance,
// drawn with the video's own sets/cast. All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt.
// Palettes (palcheck, none RECENT, no repeats): pl1 cream-red on #8EC8F0 · st1 white-cyan on #F2E2C8 ·
// ly1 white-pink on #CDEFD8 · dr1 white-gold on #4A1E4A.
// Every number is from the video's facts: $190 / $260 (+$70) · $120 steak, $38 salmon · 5¢ back per $1 · 5.26% edge.
// ============================================================
import React from 'react'
import { INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { act, Cast } from '../../diorama/story/kit'
import { Terminal, Receipt, Suitcase, Jet, PriceTag } from '../../diorama/storyplane/props'
import { DiningRoom, Table, MenuCard, Dish } from '../../diorama/storysteak/props'
import { CoffeeStreet, LoyaltyApp, Phone, Cup, StarShape, Glow as LGlow, BB as LBB } from '../../diorama/storyloyalty/props'
import { CasinoFloor, RouletteTable, Tray, Cocktail, ChipStack, Chip, Glow as DGlow, BB as DBB, GOLD, RED, NEON } from '../../diorama/storydrinks/props'

const P = (x: number, y: number, s = 1.0) => ({ x, y, scale: s })
const pose = (p: string, e: string) => act(0, [[0, p, e as 'neutral']])

// ---------------------------------------------------------------- plane: same seat, you paid $70 more
const PLANE = pair3('Why Plane Tickets Get More Expensive the Closer You Get to Your Flight', 'pl1', 'Gate 12, jet in the glass wall: our hero (shocked) and Leo (smug) on the same floor line, each holding up a boarding pass for the same flight — red $260 vs green $190 (PAID 2 MONTHS AGO). "SAME SEAT. +$70."', () => (
  <g>
    {/* # the gate: glass wall, parked jet, gate seats (owner 2026-12-05 v2: old seat cover looked washed out and empty) */}
    <Terminal id="pl1" floor={1520} board={false} />
    <g transform="translate(860 760) scale(0.42)"><Jet x={0} y={0} faces={false} dir={-1} /></g>
    {/* # you and Leo, same ground line, same size, mirrored */}
    <Person who="hero" pose="holdUp" face="shocked" x={300} y={1760} head={128} />
    <Person who="plLeo" pose="holdUp" face="smug" x={780} y={1760} head={128} flip />
    <Suitcase x={470} y={1770} s={0.9} c="#2B8FE0" /><Suitcase x={610} y={1770} s={0.9} />
    {/* # the two boarding passes held up high — same flight, different price */}
    <Receipt x={300} y={890} s={0.66} r={-7} name="YOU" price="$260" c="#E8443A" stamp="LATE" />
    <Receipt x={780} y={890} s={0.66} r={7} name="LEO" price="$190" c="#2E9A52" stamp="EARLY" />
    <g transform="translate(540 900)"><circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><text y={26} textAnchor="middle" fill={INK} style={DBB(72)}>=</text></g>
    <g transform="translate(540 1010)"><rect x={-110} y={-34} width={220} height={52} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={6} textAnchor="middle" fill={INK} style={DBB(40)}>SAME SEAT</text></g>
    <Head p="cream-red" lines={[{ t: 'SAME SEAT.', size: 180 }, { t: '+$70.', size: 200 }]} x={540} y={300} />
  </g>
))

// ---------------------------------------------------------------- steak: the $120 steak sells the salmon
const STEAK = pair3('Why Restaurants Put One Very Expensive Dish on the Menu', 'st1', 'Birthday dinner: a giant menu with the $120 steak glowing at the top; our hero proudly points at the $38 salmon on the table while the smug waiter winks. "THE $120 STEAK SELLS THE SALMON."', () => (
  <g>
    <DiningRoom id="st1" diners tone="warm" />
    <Cast who="hero" pose={pose('point', 'smiling')} at={P(330, 1600, 1.15)} f={0} />
    <Table x={540} y={1440} w={900} plates={[]} />
    <Dish kind="salmon" x={430} y={1500} s={1.2} steam={1} />
    <PriceTag x={250} y={1350} s={0.9} r={-8} text="$38" c="#FFFFFF" ink="#2E9A52" />
    <MenuCard x={780} y={900} s={0.72} r={6} hi={0} hiO={1} />
    <g transform="translate(900 700) rotate(10)"><rect x={-120} y={-58} width={240} height={116} rx={26} fill={RED} stroke={INK} strokeWidth={7} /><text y={30} textAnchor="middle" fill="#FFFFFF" style={DBB(88)}>$120</text></g>
    <Head p="white-cyan" lines={[{ t: 'THE $120 STEAK', size: 150 }, { t: 'SELLS THE SALMON', size: 130 }]} x={540} y={290} />
  </g>
))

// ---------------------------------------------------------------- loyalty: 5¢ back per $1 — and your data
const LOYALTY = pair3('Why Every Store Wants You to Join Its Loyalty Card', 'ly1', 'Coffee street: our hero walks past the cheaper $3.20 shop toward the $4.80 star café, glued to a giant phone showing 180/200 points; a tiny 5¢ coin vs a $1 note. "5¢ BACK. THEY GET YOU."', () => (
  <g>
    <CoffeeStreet id="ly1" hiR={1} prices={1} />
    <LGlow id="ly1-ph" x={700} y={1060} r={420} c="#FFF2C0" o={0.4} />
    <Phone x={720} y={1080} s={0.62} r={6}><LoyaltyApp pts={180} glow={1} /></Phone>
    <Cast who="hero" pose={pose('phone', 'smiling')} at={P(250, 1700, 1.1)} f={0} />
    <g transform="translate(190 760) rotate(-8)"><rect x={-120} y={-56} width={240} height={112} rx={12} fill="#8ED08A" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fill={INK} style={LBB(64)}>$1</text></g>
    <path d="M190 840 Q210 900 280 920" stroke={INK} strokeWidth={8} fill="none" /><path d="M265 900 L285 922 L258 935" stroke={INK} strokeWidth={8} fill="none" />
    <g transform="translate(340 930)"><circle r={50} fill="#C8CCD6" stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" fill={INK} style={LBB(44)}>5¢</text></g>
    <StarShape x={980} y={820} r={40} /><Cup x={960} y={1560} s={0.6} c="#1E7A4E" star steam={1} />
    <Head p="white-pink" lines={[{ t: '5¢ BACK.', size: 190 }, { t: 'THEY GET YOU.', size: 150 }]} x={540} y={300} />
  </g>
))

// ---------------------------------------------------------------- casino: the drink is $0 — the 5.26% edge isn't
const DRINKS = pair3('Why Casinos Give You Free Drinks', 'dr1', 'Golden Crown casino: our hero at the roulette table raising a glowing free cocktail, the waitress bringing a tray of drinks tagged $0, while the dealer rakes his chip stacks across the felt toward the house; badge 5.26% EDGE. "$0 DRINK. PRICEY NIGHT."', () => (
  <g>
    {/* # owner 2026-12-05 v2: old cover had an empty green lower half — now the full roulette table fills it */}
    <CasinoFloor id="dr1" />
    {/* # behind the table: you (left) raising the free drink, the dealer (centre-right) with the rake, the waitress (right) */}
    <DGlow id="dr1-gl" x={300} y={980} r={300} c={NEON} o={0.3} />
    <Person who="hero" pose="hold" face="smiling" x={290} y={1480} head={120} hold={(h) => <g transform={`translate(${h.x} ${h.y - 30})`}><Cocktail x={0} y={0} s={1.0} kind="martini" c={NEON} /></g>} />
    <Person who="cdDealer" pose="point" face="smug" x={640} y={1460} head={110} flip />
    <Person who="cdWaitress" pose="holdUp" face="smiling" x={900} y={1480} head={110} flip main={false} />
    <Tray x={900} y={930} s={1.0} drinks={3} />
    <g transform="translate(900 860) rotate(8)"><rect x={-80} y={-50} width={160} height={100} rx={24} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={28} textAnchor="middle" fill={INK} style={DBB(80)}>$0</text></g>
    <RouletteTable y={1280} spin={0.2} ball={0.3} />
    {/* # your chips on the felt being raked toward the house */}
    {[0, 1, 2].map((k) => <ChipStack key={k} x={360 + k * 110} y={1560 + (k % 2) * 20} n={7 - k * 2} s={0.95} c={[RED, GOLD, '#2B8FE0'][k]} />)}
    <path d="M520 1600 L860 1420" stroke="#C8962A" strokeWidth={12} strokeLinecap="round" /><rect x={480} y={1570} width={110} height={26} rx={8} fill="#C8962A" stroke={INK} strokeWidth={5} transform="rotate(-28 535 1583)" />
    {[0, 1, 2, 3, 4].map((k) => <Chip key={`c${k}`} x={640 + k * 60} y={1540 - k * 36} s={0.62} c={[RED, GOLD, '#2B8FE0', RED, GOLD][k]} />)}
    <g transform="translate(830 1780) rotate(-4)"><rect x={-180} y={-52} width={360} height={104} rx={24} fill={RED} stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" fill="#FFFFFF" style={DBB(72)}>5.26% EDGE</text></g>
    <Head p="white-gold" lines={[{ t: '$0 DRINK.', size: 190 }, { t: 'PRICEY NIGHT.', size: 150 }]} x={540} y={300} />
  </g>
))

export const STORY4_1205: V2[] = [...PLANE, ...STEAK, ...LOYALTY, ...DRINKS]
