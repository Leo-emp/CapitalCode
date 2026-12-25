// ============================================================
// COVERS — every packaged Short without a new-style cover (owner 2026-11-17: "draw new cover for every
// packaged video; leave the ones you already created"). Batch A (8). Rules: the title's MAIN idea, SCENE or
// MIX style at the index-$100 bar, numbers from facts.json, palette via palcheck (LOG), 3 logo spots:
//   -yt logo y 180 (inside the YouTube Shorts shelf crop) · -fb logo y 30 · -tt logo y 270 then crop y 240–1680
// Cast note: only hero / buyer / investor / investorF / owner / worker render now (zoe/max removed by another session).
// ============================================================
import React from 'react'
import { CoverCanvas, Glow } from '../kit'
import { Emblem } from '../../logo/Emblem'
import { Hero } from '../cast'
import { actorHeight } from '../../rig/Actor'
import { getPose, type PoseId, type ExpressionId } from '../../rig/pose'
import { v2, Bg, Sign, Stamp, Bill, Coin, P, Arches, INK, type V2 } from './kit'
import { Flying, Flame } from './scene'
import { Head } from './headline'

const Logo: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(30 ${y})`}><rect width={86} height={86} rx={16} fill="rgba(5,7,12,0.82)" /><g transform="translate(6 7)"><Emblem size={74} /></g></g>
export const pair3 = (title: string, id: string, concept: string, S: React.FC): V2[] => [
  v2('shorts', title, `${id}-yt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={180} /></CoverCanvas>),
  v2('shorts', title, `${id}-fb`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={30} /></CoverCanvas>),
  v2('shorts', title, `${id}-tt`, concept, () => <CoverCanvas canvas="tall" emblem="none"><S /><Logo y={270} /></CoverCanvas>),
]
export const Person: React.FC<{ who?: string; pose: PoseId; face: ExpressionId; x: number; y: number; head: number; flip?: boolean; main?: boolean; hold?: (h: { x: number; y: number }) => React.ReactNode }> =
  ({ who = 'hero', pose, face, x, y, head, flip, main = true, hold }) => {
    const scale = head / (0.22 * actorHeight(getPose(pose), 1))
    return <Hero who={who} pose={pose} expression={face} x={x} y={y} scale={scale} flip={flip} main={main} hold={hold} />
  }
export const Ground: React.FC<{ y: number; c: string; line?: string }> = ({ y, c, line }) => <g><rect x={0} y={y} width={1080} height={1920 - y} fill={c} stroke={INK} strokeWidth={8} />
  {line && [0, 1, 2, 3, 4].map((k) => <rect key={k} x={60 + k * 230} y={y + 150} width={130} height={16} rx={8} fill={line} opacity={0.55} />)}</g>
const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>

// ============================================================ A1 — In 2000 the safest stocks were the giants too
// # thesis: of 2000's ten biggest, most trusted companies only one is still in the top ten. 10 marble pillars on a podium
// # labelled TOP 10 · 2000: nine cracked and toppled, one still standing in a spotlight.
const GIANTS = pair3('In 2000, the Safest Stocks Were the Giants Too', 'g2k', 'A marble hall of fame "TOP 10 · 2000": ten giant pillars, nine cracked and toppled into rubble, one still standing in a spotlight; our hero stares: "9 OF THE 10 FELL OUT."', () => (
  <g>
    <Bg c="tall" id="g2k" top="#2E4270" bottom="#0A1024" spot={{ x: 830, o: 0.35 }} vig={0.4} />
    <Ground y={1500} c="#141C34" />
    {/* # podium + banner */}
    <rect x={40} y={1440} width={1000} height={70} fill="#C9CED6" stroke={INK} strokeWidth={8} />
    <Sign x={540} y={760} w={520} h={96} bg="#FFFFFF" t="TOP 10 · 2000" fg="#1E2A44" size={80} r={-2} />
    {/* # nine toppled pillars */}
    {Array.from({ length: 9 }, (_, k) => {
      const x = 90 + k * 82, r = k % 2 ? 62 : -58, h = 300 + (k % 3) * 40
      return <g key={k} transform={`rotate(${r * 0.35} ${x} 1440)`} strokeLinejoin="round" stroke={INK}>
        <rect x={x - 28} y={1440 - h} width={56} height={h} fill="#E8ECF2" strokeWidth={7} />
        <path d={`M${x - 10} ${1440 - h + 40} L${x + 8} ${1440 - h + 110} L${x - 6} ${1440 - h + 170}`} fill="none" strokeWidth={5} />
        <rect x={x - 36} y={1440 - h - 18} width={72} height={20} fill="#C9CED6" strokeWidth={6} />
      </g>
    })}
    {[[150, 1470], [330, 1480], [520, 1470], [700, 1485]].map(([x, y], k) => <rect key={k} x={x} y={y - 26} width={60} height={28} rx={4} fill="#C9CED6" stroke={INK} strokeWidth={5} transform={`rotate(${k * 17 - 20} ${x} ${y})`} />)}
    {/* # the one still standing */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={790} y={900} width={80} height={540} fill="#FFFFFF" strokeWidth={9} />
      <rect x={772} y={880} width={116} height={28} fill="#E8ECF2" strokeWidth={7} /><rect x={772} y={1410} width={116} height={30} fill="#E8ECF2" strokeWidth={7} />
    </g>
    <P id="crown" x={830} y={850} s={110} />
    <Person pose="shock" face="shocked" x={190} y={1700} head={84} />
    <Head p="white-orange" lines={[{ t: '9 OF THE 10', size: 210 }, { t: 'FELL OUT.', size: 210 }]} x={540} y={270} />
  </g>
))

// ============================================================ A2 — The minimum payment trap
// # thesis: the minimum shrinks with the balance, so $5,000 becomes a 15-year, $12,600 debt. Hero chained to a giant
// # credit card ball-and-chain, dragging it up an endless calendar staircase "YEAR 15".
const MINPAY = pair3('The Minimum Payment Trap', 'mp1', 'Our hero, chained to a giant $5,000 credit card like a ball and chain, trudges up an endless staircase of calendar pages to YEAR 15; a tag reads TOTAL PAID $12,600: "$5,000. 15 YEARS."', () => (
  <g>
    <Bg c="tall" id="mp1" top="#8A1A28" bottom="#22040A" rays={{ x: 860, y: 760, color: '#FFD0C0', o: 0.14 }} vig={0.4} />
    {/* # staircase of calendar pages climbing to the top right */}
    {Array.from({ length: 8 }, (_, k) => { const x = 60 + k * 120, y = 1560 - k * 95
      return <g key={k} strokeLinejoin="round" stroke={INK}><rect x={x} y={y} width={130} height={1920 - y} fill={k % 2 ? '#5A0E18' : '#6A1420'} strokeWidth={6} />
        <rect x={x + 12} y={y - 64} width={104} height={64} rx={6} fill="#FFFFFF" strokeWidth={5} /><rect x={x + 12} y={y - 64} width={104} height={18} rx={6} fill="#E0242A" strokeWidth={5} />
        {T(x + 64, y - 10, `Y${k * 2 + 1}`, 38, '#1E2A44')}</g> })}
    {/* # the giant credit card (the ball) and its chain */}
    <g transform="rotate(-10 250 1480)" strokeLinejoin="round">
      <rect x={60} y={1380} width={380} height={240} rx={26} fill="#1B2A44" stroke={INK} strokeWidth={10} />
      <rect x={60} y={1430} width={380} height={46} fill="#0A1222" />
      <rect x={100} y={1510} width={70} height={52} rx={8} fill="#E8C04A" stroke={INK} strokeWidth={5} />
      {T(310, 1590, '$5,000', 66, '#FFFFFF')}
    </g>
    {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={420 + k * 34} cy={1420 - k * 30} rx={20} ry={13} fill="none" stroke="#9AA6B8" strokeWidth={9} transform={`rotate(${-40 + (k % 2) * 80} ${420 + k * 34} ${1420 - k * 30})`} />)}
    <Person pose="carryHeavy" face="worried" x={660} y={1270} head={84} />
    <Stamp x={770} y={1520} t="TOTAL PAID $12,600" size={60} fill="#FFFFFF" ring={INK} r={-4} />
    <Head p="white-mint" lines={[{ t: '$5,000.', size: 230 }, { t: '15 YEARS.', size: 230 }]} x={540} y={270} />
  </g>
))

// ============================================================ A3 — McDonald's makes more from rent than burgers
const MCD = pair3("McDonald's Makes More From Rent Than From Burgers", 'mc1', 'A red restaurant with giant golden arches, but the owner in a suit stands out front holding a giant RENT cheque for $10.4B while a tiny burger sits on the step: "SECRETLY A LANDLORD."', () => (
  <g>
    <Bg c="tall" id="mc1" top="#D8202E" bottom="#4A0408" rays={{ x: 540, y: 900, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Ground y={1540} c="#3A0408" />
    <Arches x={540} y={900} s={0.95} />
    {/* # the restaurant */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={130} y={1100} width={820} height={440} fill="#FFFFFF" strokeWidth={10} />
      <rect x={110} y={1060} width={860} height={60} fill="#FFC72C" strokeWidth={9} />
      <rect x={190} y={1180} width={300} height={220} fill="#BFE4FF" strokeWidth={7} /><rect x={600} y={1180} width={170} height={360} fill="#8A1A1A" strokeWidth={8} />
    </g>
    <Sign x={350} y={1290} w={300} h={84} bg="#E0242A" t="FOR RENT" fg="#FFFFFF" size={68} r={-4} />
    {/* # the landlord in a suit with a giant rent cheque */}
    <Person who="investor" pose="present" face="smug" x={880} y={1720} head={88} main={false} flip
      hold={(h) => <g transform={`rotate(-8 ${h.x - 160} ${h.y - 60})`} strokeLinejoin="round"><rect x={h.x - 330} y={h.y - 150} width={340} height={170} rx={10} fill="#FFF8E6" stroke={INK} strokeWidth={8} />
        {T(h.x - 160, h.y - 90, 'RENT', 50, '#8A1A1A')}{T(h.x - 160, h.y - 22, '$10.4B', 76, '#1E5A2A')}</g>} />
    {/* # the tiny burger */}
    <g transform="translate(260 1590)" strokeLinejoin="round" stroke={INK} strokeWidth={5}><path d="M-46 0 Q0 -46 46 0 Z" fill="#E8A040" /><rect x={-48} y={0} width={96} height={14} fill="#5A2A10" /><path d="M-46 14 L46 14 L42 30 L-42 30 Z" fill="#E8A040" /></g>
    {T(260, 1680, 'BURGERS: LESS', 46, '#FFE7A0')}
    <Head p="ink-yellow" lines={[{ t: 'SECRETLY', size: 220 }, { t: 'A LANDLORD', size: 200 }]} x={540} y={270} />
  </g>
))

// ============================================================ A4 — Why cinema popcorn costs so much
const POPCORN = pair3('Why Cinema Popcorn Costs So Much', 'pc1', 'A dark cinema: a movie ticket is snatched by a studio hand taking half, while a giant popcorn bucket overflows with cash and a stamp says 80¢ KEPT; our hero holds a tiny ticket stub: "THE POPCORN PAYS THE BILLS."', () => (
  <g>
    <Bg c="tall" id="pc1" top="#3A1450" bottom="#0A0414" spot={{ x: 560, o: 0.32 }} vig={0.45} />
    {/* # the screen glow + seats */}
    <rect x={90} y={660} width={900} height={200} rx={10} fill="#BFE4FF" opacity={0.25} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${40 + k * 150} 1600 L${40 + k * 150} 1480 Q${110 + k * 150} 1440 ${180 + k * 150} 1480 L${180 + k * 150} 1600 Z`} fill="#8A1A2A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}
    <Ground y={1600} c="#1A0814" />
    {/* # the giant popcorn bucket full of cash */}
    <g strokeLinejoin="round" stroke={INK}>
      <path d="M380 960 L760 960 L710 1440 L430 1440 Z" fill="#FFFFFF" strokeWidth={10} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${420 + k * 90} 960 L${440 + k * 78} 1440 L${480 + k * 78} 1440 L${470 + k * 90} 960 Z`} fill="#E0242A" strokeWidth={0} />)}
      <path d="M380 960 L760 960 L710 1440 L430 1440 Z" fill="none" strokeWidth={10} />
    </g>
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={400 + (k % 6) * 68} cy={940 - Math.floor(k / 6) * 50 - (k % 2) * 16} r={36} fill="#FFF2B8" stroke={INK} strokeWidth={5} />)}
    <Flying pts={[[480, 840, -20], [640, 820, 16], [560, 760, -6]]} s={0.6} />
    <Stamp x={570} y={1210} t="80¢ KEPT" size={86} fill="#FFFFFF" ring={INK} r={-6} />
    {/* # the ticket torn in half: one half flies off to the film studio */}
    <g transform="rotate(-10 160 1180)" strokeLinejoin="round"><rect x={70} y={1130} width={130} height={110} rx={10} fill="#FFE04A" stroke={INK} strokeWidth={7} />{T(135, 1200, 'TICK', 44, '#5A2A10')}</g>
    <g transform="rotate(24 270 1020)" strokeLinejoin="round"><rect x={210} y={970} width={120} height={110} rx={10} fill="#FFE04A" stroke={INK} strokeWidth={7} />{T(268, 1040, 'ET', 44, '#5A2A10')}</g>
    <path d="M250 960 Q240 880 170 840" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="14 12" />
    <Sign x={220} y={800} w={240} h={64} bg="#FFFFFF" t="½ TO STUDIO" fg="#3A1450" size={46} r={-6} />
    <Person pose="shock" face="shocked" x={900} y={1700} head={82} flip />
    <Head p="yellow-white" lines={[{ t: 'THE POPCORN', size: 200 }, { t: 'PAYS THE BILLS', size: 165 }]} x={540} y={270} />
  </g>
))

// ============================================================ A5 — How Visa makes $23B from your card
const VISA = pair3('How Visa Makes $23 Billion a Year From Your Card', 'vs1', 'A giant blue-and-gold card stands as a toll gate across a highway of payments; every coin passing through drops a tiny fee into a towering gold pile tagged $23.5B: "A TINY FEE. EVERY SWIPE."', () => (
  <g>
    <Bg c="tall" id="vs1" top="#1E2A90" bottom="#060A30" rays={{ x: 540, y: 1000, color: '#F7B600', o: 0.14 }} vig={0.35} />
    <Glow id="vs1g" x={760} y={1200} r={420} color="#F7B600" opacity={0.4} />
    {/* # the highway */}
    <path d="M0 1700 L1080 1700 L1080 1500 L0 1500 Z" fill="#2A2F3A" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={40 + k * 230} y={1594} width={120} height={14} rx={7} fill="#FFE04A" opacity={0.7} />)}
    <rect x={0} y={1700} width={1080} height={220} fill="#0A0E30" />
    {/* # the giant card as a toll gate */}
    <g strokeLinejoin="round" stroke={INK}>
      <rect x={300} y={860} width={480} height={300} rx={30} fill="#1A1F71" strokeWidth={10} />
      <rect x={300} y={1100} width={480} height={60} fill="#F7B600" strokeWidth={0} />
      <rect x={300} y={860} width={480} height={300} rx={30} fill="none" strokeWidth={10} />
      <rect x={340} y={940} width={80} height={60} rx={8} fill="#E8C04A" strokeWidth={5} />
      <text x={640} y={1060} textAnchor="middle" style={{ font: 'italic 700 110px Arial', letterSpacing: -2 }} fill="#FFFFFF" stroke="none">VISA</text>
      <rect x={520} y={1160} width={40} height={340} fill="#9AA6B8" strokeWidth={7} />
      <path d="M560 1300 L1000 1300" stroke="#E0242A" strokeWidth={26} strokeDasharray="60 40" />
    </g>
    {/* # coins rolling through; a tiny fee drops off each into the pile */}
    {[[120, 1540], [250, 1550], [380, 1545]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={44} />)}
    {[[640, 1400], [700, 1440], [760, 1420]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={16} t="¢" />)}
    {[6, 5, 4, 3, 2].flatMap((n, row) => Array.from({ length: n }, (_, i) => <Coin key={`${row}-${i}`} x={860 + (i - (n - 1) / 2) * 52} y={1490 - row * 46} r={28} />))}
    <Stamp x={860} y={1180} t="$23.5B A YEAR" size={64} fill="#FFFFFF" ring={INK} r={-4} />
    <Person pose="phone" face="shocked" x={160} y={1460} head={80} />
    <Head p="white-gold" lines={[{ t: 'A TINY FEE.', size: 210 }, { t: 'EVERY SWIPE.', size: 200 }]} x={540} y={270} />
  </g>
))

// ============================================================ A6 — The lottery keeps 33 cents of every dollar
const LOTTO = pair3('The Lottery Keeps 33 Cents of Every Dollar', 'lt1', 'A giant $1 lottery ticket being cut by scissors: the big 67¢ piece floats down to prize winners, the 33¢ slice drops into a state vault; our hero holds his losing ticket: "33¢ GONE. EVERY TICKET."', () => (
  <g>
    <Bg c="tall" id="lt1" top="#127A4A" bottom="#03200F" rays={{ x: 540, y: 1000, color: '#FFE7A0', o: 0.18 }} vig={0.35} />
    <Glow id="lt1g" x={540} y={1060} r={460} color="#FFD45A" opacity={0.4} />
    <Ground y={1560} c="#062A16" />
    {/* # the giant $1 ticket, split */}
    <g strokeLinejoin="round">
      <g transform="rotate(-6 420 1080)"><rect x={140} y={940} width={540} height={280} rx={20} fill="#FFE04A" stroke={INK} strokeWidth={10} />
        {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={210 + k * 82} cy={1030} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={5} />)}
        {T(410, 1170, '67¢ PRIZES', 76, '#1E5A2A')}</g>
      <g transform="rotate(18 860 1150)"><rect x={720} y={1010} width={250} height={280} rx={20} fill="#FFE04A" stroke={INK} strokeWidth={10} />{T(845, 1190, '33¢', 120, '#E0242A')}</g>
      <path d="M700 900 L720 1300" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="22 16" />
    </g>
    {/* # scissors */}
    <g transform="translate(700 860) rotate(30)" stroke={INK} strokeLinejoin="round"><path d="M-10 0 L-40 -150 L10 -150 Z" fill="#C9CED6" strokeWidth={6} /><path d="M10 0 L60 -140 L20 -150 Z" fill="#9AA6B8" strokeWidth={6} />
      <circle cx={-30} cy={40} r={34} fill="none" stroke="#E0242A" strokeWidth={14} /><circle cx={30} cy={40} r={34} fill="none" stroke="#E0242A" strokeWidth={14} /></g>
    {/* # the state vault the 33¢ drops into */}
    <P id="vault-door" x={880} y={1450} s={220} />
    <Sign x={880} y={1300} w={200} h={60} bg="#FFFFFF" t="THE STATE" fg="#1E2A44" size={46} r={4} />
    <Person pose="despair" face="worried" x={260} y={1720} head={86} hold={(h) => <rect x={h.x - 30} y={h.y - 20} width={70} height={44} rx={6} fill="#FFE04A" stroke={INK} strokeWidth={5} />} />
    <Head p="white-pink" lines={[{ t: '33¢ GONE.', size: 220 }, { t: 'EVERY TICKET.', size: 190 }]} x={540} y={270} />
  </g>
))

// ============================================================ A7 — Lose 50%, gain 50%, still down
const HALF = pair3("Lose 50%, Gain 50%, and You're Still Down", 'lg1', 'A money bag of $1,000 tumbles down a steep -50% cliff to $500, then climbs a +50% ramp but only reaches $750, far below where it started; our hero frowns at the gap: "-50% +50% = -25%".', () => (
  <g>
    <Bg c="tall" id="lg1" top="#262A48" bottom="#080A18" grid="#8A9AC8" vig={0.4} />
    {/* # the terrain: high start, cliff, low pit, ramp up to a lower ledge */}
    <path d="M0 900 L330 900 L380 1400 L620 1400 L1000 1120 L1080 1120 L1080 1920 L0 1920 Z" fill="#3A4268" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M330 900 L1080 900" stroke="#3DDC84" strokeWidth={8} strokeDasharray="30 22" />
    {T(900, 880, 'START', 60, '#3DDC84')}
    <P id="money-bag" x={180} y={790} s={190} /><Stamp x={180} y={820} t="$1,000" size={50} fill="#FFFFFF" ring={INK} />
    <P id="money-bag" x={500} y={1300} s={150} /><Stamp x={500} y={1320} t="$500" size={44} fill="#FFFFFF" ring={INK} />
    <P id="money-bag" x={1000} y={1040} s={170} /><Stamp x={1000} y={1060} t="$750" size={48} fill="#FFFFFF" ring={INK} />
    {/* # the labels on the slopes */}
    <Sign x={350} y={1130} w={160} h={70} bg="#E0242A" t="-50%" fg="#FFFFFF" size={60} r={80} />
    <Sign x={800} y={1290} w={170} h={70} bg="#3DDC84" t="+50%" fg="#0A1A10" size={60} r={-36} />
    {/* # the gap that never closes */}
    <path d="M1040 920 L1040 1100" stroke="#FF3B30" strokeWidth={10} /><path d="M1020 930 L1060 930 M1020 1090 L1060 1090" stroke="#FF3B30" strokeWidth={10} />
    <Person pose="scratchHead" face="worried" x={760} y={1720} head={84} />
    <Head p="white-redring" lines={[{ t: '-50% +50%', size: 210 }, { t: '= -25%', size: 230 }]} x={540} y={270} />
  </g>
))

// ============================================================ A8 — A billion-dollar company doesn't make a billion
const BILLION = pair3("A Billion-Dollar Company Doesn't Make a Billion", 'bd1', 'A small shop wears a giant gold $1B price tag while buyers haul a mountain of cash to it; inside, the till holds only one small bag tagged $56.5M a year; our hero points: "WORTH $1B. EARNS $56M."', () => (
  <g>
    <Bg c="tall" id="bd1" top="#0E5A7A" bottom="#021824" rays={{ x: 540, y: 980, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Glow id="bd1g" x={540} y={1060} r={460} color="#FFD45A" opacity={0.4} />
    <Ground y={1560} c="#04202E" />
    {/* # the little shop */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={300} y={1140} width={480} height={420} fill="#F4E6D4" strokeWidth={10} />
      <path d="M270 1140 L810 1140 L770 1060 L310 1060 Z" fill="#2A8AD8" strokeWidth={9} />
      <rect x={340} y={1220} width={200} height={170} fill="#BFE4FF" strokeWidth={7} /><rect x={600} y={1260} width={140} height={300} fill="#6A3A1A" strokeWidth={8} />
    </g>
    {/* # the small bag of yearly profit in the window */}
    <P id="money-bag" x={440} y={1330} s={110} />
    <Stamp x={440} y={1440} t="$56.5M A YEAR" size={44} fill="#FFFFFF" ring={INK} r={-4} />
    {/* # the giant price tag hanging off the roof */}
    <path d="M700 1060 L760 900" stroke={INK} strokeWidth={6} />
    <g transform="rotate(12 820 820)" strokeLinejoin="round"><path d="M640 740 L940 740 L1000 830 L940 920 L640 920 Z" fill="#F2B632" stroke={INK} strokeWidth={10} />
      <circle cx={950} cy={830} r={14} fill="#0E5A7A" stroke={INK} strokeWidth={5} />{T(790, 880, '$1B', 150, '#1A1A1A')}</g>
    {/* # buyers hauling the mountain of cash */}
    <P id="cash-stack" x={130} y={1520} s={170} /><P id="cash-stack" x={150} y={1420} s={150} />
    <Person who="investor" pose="carryHeavy" face="worried" x={200} y={1720} head={70} main={false} />
    <Person pose="point" face="shocked" x={900} y={1720} head={84} flip />
    <Head p="white-coral" lines={[{ t: 'WORTH $1B.', size: 210 }, { t: 'EARNS $56M.', size: 200 }]} x={540} y={270} />
  </g>
))

export const SHORTS1117A: V2[] = [...GIANTS, ...MINPAY, ...MCD, ...POPCORN, ...VISA, ...LOTTO, ...HALF, ...BILLION]
export const SHORTS1117A_TITLE: Record<string, string> = {
  g2k: 'In 2000, the Safest Stocks Were the Giants Too', mp1: 'The Minimum Payment Trap', mc1: "McDonald's Makes More From Rent Than From Burgers",
  pc1: 'Why Cinema Popcorn Costs So Much', vs1: 'How Visa Makes $23 Billion a Year From Your Card', lt1: 'The Lottery Keeps 33 Cents of Every Dollar',
  lg1: "Lose 50%, Gain 50%, and You're Still Down", bd1: "A Billion-Dollar Company Doesn't Make a Billion",
}
