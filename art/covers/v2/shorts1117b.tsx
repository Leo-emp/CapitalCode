// ============================================================
// COVERS — packaged Shorts without a new cover, batch B (owner 2026-11-17: "draw new cover for every packaged video").
// Same rules as shorts1117.tsx (main idea, SCENE/MIX, facts.json numbers, palcheck palette, 3 logo spots).
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Coin, P, BrandCard, INK, type V2 } from './kit'
import { Head } from './headline'
import { Famous } from './famous'
import { pair3, Person, Ground } from './shorts1117'

const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>

// ============================================================ B1 — Your gym sells 22 memberships per spot
// # thesis: most members rarely come, so the ones who stay home pay for the ones who show up.
const GYM = pair3('Your Gym Sells 22 Memberships Per Spot', 'gy22', 'A tiny gym window with one treadmill and one runner, while in front a giant couch is packed with members asleep, each holding a gym card that drips coins into the gym: "22 MEMBERS. 1 SPOT."', () => (
  <g>
    <Bg c="tall" id="gy1" top="#F07A3A" bottom="#5A1A06" rays={{ x: 760, y: 820, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Ground y={1560} c="#3A1206" />
    <g transform="translate(0 90)">
    {/* # the gym: one treadmill, one runner */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={560} y={700} width={440} height={520} fill="#2A3A5A" strokeWidth={10} />
      <rect x={540} y={650} width={480} height={70} fill="#E0242A" strokeWidth={9} />
      <rect x={600} y={760} width={360} height={320} fill="#BFE4FF" fillOpacity={0.5} strokeWidth={7} />
    </g>
    {T(780, 702, 'GYM', 58, '#FFFFFF')}
    <path d="M640 1050 L900 1050 L920 1020 L660 1020 Z" fill="#2A2F3A" stroke={INK} strokeWidth={6} />
    <Person who="worker" pose="runA" face="smiling" x={780} y={1030} head={44} main={false} />
    <Sign x={780} y={1150} w={240} h={56} bg="#FFE04A" t="MAX 1 SPOT" fg="#111111" size={42} />
    </g>
    {/* # coins dripping from the couch crowd into the gym */}
    {[[560, 1300], [600, 1250], [640, 1200], [520, 1350]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={22} />)}
    {/* # members slumped behind the couch back (only upper bodies show) */}
    {[['buyer', 140], ['investorF', 260], ['owner', 380], ['investor', 500]].map(([w, x], k) =>
      <Person key={k} who={String(w)} pose="slump" face="neutral" x={Number(x)} y={1450} head={66} main={false} flip={k % 2 === 1}
        hold={(h) => <rect x={h.x - 26} y={h.y - 16} width={52} height={34} rx={5} fill="#E0242A" stroke={INK} strokeWidth={4} />} />)}
    {/* # the giant couch of members who never go */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={30} y={1260} width={600} height={200} rx={40} fill="#6A4AA8" strokeWidth={10} />
      <rect x={60} y={1380} width={540} height={140} rx={30} fill="#7E5EC0" strokeWidth={9} />
      <rect x={0} y={1300} width={80} height={240} rx={30} fill="#5A3A98" strokeWidth={9} /><rect x={580} y={1300} width={80} height={240} rx={30} fill="#5A3A98" strokeWidth={9} />
    </g>
    {T(200, 1250, 'Z', 70, '#FFFFFF', -10, 0.8)}{T(250, 1200, 'Z', 54, '#FFFFFF', -10, 0.7)}{T(470, 1230, 'Z', 64, '#FFFFFF', 10, 0.8)}
    <Head p="white-cyan" lines={[{ t: '22 MEMBERS.', size: 210 }, { t: '1 SPOT.', size: 240 }]} x={540} y={270} />
  </g>
))

// ============================================================ B2 — Why free trials ask for your card
const TRIAL = pair3('Why Free Trials Ask for Your Card', 'ft1', 'A giant mousetrap baited with a glowing FREE TRIAL gift box; our hero reaches in holding out his credit card, while a hidden timer on the trap reads AUTO-RENEW: "FREE... UNTIL IT ISN\'T."', () => (
  <g>
    <Bg c="tall" id="ft1" top="#5A2A9A" bottom="#120628" spot={{ x: 560, o: 0.3 }} vig={0.4} />
    <Glow id="ft1g" x={560} y={1200} r={420} color="#E8C8FF" opacity={0.35} />
    <Ground y={1520} c="#1A0A34" />
    {/* # the giant mousetrap */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={180} y={1360} width={760} height={150} rx={14} fill="#C8955A" strokeWidth={10} />
      <path d="M240 1360 L240 1250 Q240 1180 320 1180 L880 1180" fill="none" stroke="#9AA6B8" strokeWidth={22} />
      <path d="M240 1360 L240 1250 Q240 1180 320 1180 L880 1180" fill="none" stroke={INK} strokeWidth={6} />
      <rect x={560} y={1330} width={120} height={36} rx={8} fill="#9AA6B8" strokeWidth={6} />
    </g>
    {/* # the bait: a glowing FREE gift box */}
    <g strokeLinejoin="round" stroke={INK}>
      <rect x={520} y={1150} width={200} height={170} rx={10} fill="#E0242A" strokeWidth={9} />
      <rect x={605} y={1150} width={30} height={170} fill="#FFE04A" strokeWidth={5} /><rect x={500} y={1110} width={240} height={50} rx={8} fill="#FF4A5A" strokeWidth={8} />
    </g>
    <Sign x={620} y={1040} w={300} h={72} bg="#FFFFFF" t="FREE TRIAL" fg="#E0242A" size={58} r={-3} />
    {/* # the timer hidden on the trap */}
    <g strokeLinejoin="round" stroke={INK}><rect x={760} y={1390} width={170} height={70} rx={10} fill="#1A1030" strokeWidth={6} /></g>
    {T(845, 1440, 'AUTO-RENEW', 40, '#3DFFB0')}
    {/* # our hero reaching in with his card */}
    <Person pose="offer" face="smiling" x={250} y={1720} head={88}
      hold={(h) => <g transform={`rotate(-12 ${h.x} ${h.y})`}><rect x={h.x - 20} y={h.y - 40} width={130} height={82} rx={10} fill="#1B2A44" stroke={INK} strokeWidth={6} /><rect x={h.x} y={h.y - 16} width={30} height={22} rx={4} fill="#E8C04A" /></g>} />
    <Head p="white-lime" lines={[{ t: 'FREE...', size: 230 }, { t: "UNTIL IT ISN'T.", size: 175 }]} x={540} y={270} />
  </g>
))

// ============================================================ B3 — Why your savings account pays almost nothing
const SAVE = pair3('Why Your Savings Account Pays Almost Nothing', 'sv1', 'A bank building split in two: your deposit goes in the front and comes back as a single tiny coin labelled 0.38%, while out the back the banker pours the same money into a Federal Reserve vault that gushes coins labelled 3.9%: "BANK GETS 3.9%. YOU GET 0.38%."', () => (
  <g>
    <Bg c="tall" id="sv1" top="#1A3E80" bottom="#06122A" rays={{ x: 760, y: 1000, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Glow id="sv1g" x={800} y={1180} r={360} color="#FFD45A" opacity={0.45} />
    <Ground y={1560} c="#0A1834" />
    {/* # the bank */}
    <P id="bank" x={420} y={1200} s={560} />
    {/* # the Fed vault paying the bank */}
    <P id="vault-door" x={860} y={1300} s={260} />
    <Sign x={860} y={1110} w={220} h={60} bg="#FFFFFF" t="THE FED" fg="#1E2A44" size={46} />
    {[5, 4, 3, 2].flatMap((n, row) => Array.from({ length: n }, (_, i) => <Coin key={`${row}-${i}`} x={860 + (i - (n - 1) / 2) * 50} y={1530 - row * 42} r={26} />))}
        {/* # you: one tiny coin */}
    <Person pose="holdUp" face="worried" x={200} y={1720} head={86} hold={(h) => <Coin x={h.x} y={h.y - 20} r={18} />} />
    <Head p="white-orange" lines={[{ t: 'BANK GETS 3.9%.', size: 170 }, { t: 'YOU GET 0.38%.', size: 175 }]} x={540} y={270} />
  </g>
))

// ============================================================ B4 — Why your card still works with $0 in the bank
const OVERDRAFT = pair3('Why Your Card Still Works With $0 in the Bank', 'od0', 'Our hero taps his card at a till that flashes APPROVED, while his phone shows a $0.00 balance and a loan shark in a suit slips him a $27 FEE tag stamped 13,600% A YEAR: "APPROVED AT $0? IT\'S A LOAN."', () => (
  <g>
    <Bg c="tall" id="od1" top="#7A1420" bottom="#1A0206" rays={{ x: 540, y: 1000, color: '#FFD0C0', o: 0.14 }} vig={0.4} />
    <Ground y={1560} c="#2A0408" />
    {/* # the card terminal: APPROVED */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={380} y={860} width={320} height={480} rx={36} fill="#2A2F3A" strokeWidth={10} />
      <rect x={410} y={900} width={260} height={150} rx={14} fill="#3DDC84" strokeWidth={7} />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={420 + (k % 3) * 85} y={1080 + Math.floor(k / 3) * 70} width={70} height={52} rx={8} fill="#9AA6B8" strokeWidth={5} />)}
    </g>
    {T(540, 995, 'APPROVED', 74, '#0A2A14')}
    {/* # the phone showing $0.00 */}
    <g transform="rotate(-10 180 1100)" stroke={INK} strokeLinejoin="round"><rect x={90} y={950} width={180} height={320} rx={26} fill="#1A1A1A" strokeWidth={8} /><rect x={104} y={980} width={152} height={260} rx={14} fill="#F4F6FA" strokeWidth={4} /></g>
    {T(180, 1120, '$0.00', 64, '#E0242A', -10)}
    {/* # the loan shark with the fee tag */}
    <Person who="investor" pose="offer" face="smug" x={900} y={1720} head={86} main={false} flip
      hold={(h) => <g transform={`rotate(10 ${h.x - 80} ${h.y})`}><path d={`M${h.x - 190} ${h.y - 50} L${h.x - 20} ${h.y - 50} L${h.x + 10} ${h.y} L${h.x - 20} ${h.y + 50} L${h.x - 190} ${h.y + 50} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        {T(h.x - 100, h.y + 22, '$27 FEE', 60, '#E0242A')}</g>} />
    <Stamp x={760} y={1420} t="13,600% A YEAR" size={64} fill="#FFFFFF" ring={INK} r={-4} />
    <Person pose="shock" face="shocked" x={220} y={1720} head={86} />
    <Head p="white-mint" lines={[{ t: 'APPROVED AT $0?', size: 160 }, { t: "IT'S A LOAN.", size: 210 }]} x={540} y={270} />
  </g>
))

// ============================================================ B5 — Why most of Buffett's money came after 64
const BUFF64 = pair3("Why Most of Buffett's Money Came After 64", 'bf64', 'Warren Buffett (approved drawing, Coke in hand) stands beside a giant age chart: his money line crawls along flat for decades, then rockets straight up after a big 64 marker; a stamp says 97% CAME AFTER 64: "97% AFTER AGE 64."', () => (
  <g>
    <Bg c="tall" id="bf1" top="#7A4A1A" bottom="#1A0A02" grid="#FFE7A0" vig={0.4} />
    <Glow id="bf1g" x={820} y={820} r={420} color="#FFD45A" opacity={0.4} />
    {/* # the chart: flat for decades, then a rocket */}
    <path d="M80 1300 L1000 1300 M80 1300 L80 700" stroke="#FFE7A0" strokeWidth={8} />
    <path d="M90 1290 Q400 1285 560 1260 Q700 1230 780 1100 Q860 900 920 640" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M90 1290 Q400 1285 560 1260 Q700 1230 780 1100 Q860 900 920 640" fill="none" stroke="#3DDC84" strokeWidth={20} strokeLinecap="round" />
    <path d="M890 640 L940 590 L960 660 Z" fill="#3DDC84" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M620 1320 L620 700" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="20 14" />
    <Sign x={620} y={1360} w={150} h={64} bg="#FFFFFF" t="AGE 64" fg="#1A0A02" size={50} />
    {T(300, 1250, 'DECADES OF SLOW', 46, '#FFE7A0')}
    <Famous who="buffett" x={330} y={1560} s={0.5} />
    <Ground y={1700} c="#2A1404" />
    <Head p="white-lilac" lines={[{ t: '97% AFTER', size: 220 }, { t: 'AGE 64', size: 240 }]} x={540} y={270} />
  </g>
))

// ============================================================ B6 — Why your free phone isn't really free
const PHONE0 = pair3("Why Your Free Phone Isn't Really Free", 'fp1', 'A shiny new phone wrapped in a FREE ribbon, but a heavy chain runs from it to a giant 36-month calendar; our hero, holding the phone, realises he is locked in: "FREE PHONE? 36-MONTH CHAIN."', () => (
  <g>
    <Bg c="tall" id="fp1" top="#0E5A6A" bottom="#021A20" rays={{ x: 400, y: 1000, color: '#BFF4FF', o: 0.14 }} vig={0.35} />
    <Ground y={1560} c="#04262C" />
    {/* # the giant 36-month calendar */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={600} y={760} width={420} height={460} rx={22} fill="#FFFFFF" strokeWidth={10} />
      <rect x={600} y={760} width={420} height={90} rx={22} fill="#E0242A" strokeWidth={10} />
      {Array.from({ length: 36 }, (_, k) => <rect key={k} x={624 + (k % 6) * 64} y={872 + Math.floor(k / 6) * 54} width={52} height={42} rx={5} fill="#E8ECF2" strokeWidth={3} />)}
    </g>
    {T(810, 830, '36 MONTHS', 64, '#FFFFFF')}
    {/* # the chain from the calendar to the phone */}
    {Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={610 - k * 40} cy={1200 + k * 26} rx={24} ry={15} fill="none" stroke="#C9CED6" strokeWidth={10} transform={`rotate(${30 + (k % 2) * 70} ${610 - k * 40} ${1200 + k * 26})`} />)}
    {/* # the shiny 'free' phone with a ribbon */}
    <g transform="rotate(-8 300 1200)" stroke={INK} strokeLinejoin="round">
      <rect x={200} y={1000} width={200} height={380} rx={34} fill="#1A1A1A" strokeWidth={9} />
      <rect x={216} y={1030} width={168} height={320} rx={20} fill="#7FD4FF" strokeWidth={4} />
      <path d="M200 1180 L400 1180 M300 1000 L300 1380" stroke="#E0242A" strokeWidth={22} />
    </g>
    <Sign x={300} y={950} w={180} h={64} bg="#E0242A" t="FREE!" fg="#FFFFFF" size={54} r={-8} />
    <Person pose="shock" face="shocked" x={180} y={1720} head={82} />
    <Head p="cream-red" lines={[{ t: 'FREE PHONE?', size: 210 }, { t: '36-MONTH CHAIN', size: 170 }]} x={540} y={270} />
  </g>
))

// ============================================================ B7 — Why Costco's hot dog still costs $1.50
const HOTDOG = pair3("Why Costco's Hot Dog Still Costs $1.50", 'hd15', 'A giant hot dog and soda on a museum pedestal with a gold plaque $1.50 SINCE 1985; a crossed-out tag says INFLATION PRICE $4.70; a glowing Costco membership card hangs behind as the real reason: "$1.50 SINCE 1985."', () => (
  <g>
    <Bg c="tall" id="hd1" top="#C8202E" bottom="#2A0408" spot={{ x: 540, o: 0.35 }} vig={0.4} />
    <BrandCard x={760} y={820} r={10} s={0.42} a="#E31837" b="#005DAA" name="COSTCO" sub="MEMBER" />
    {/* # museum pedestal */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={260} y={1300} width={560} height={280} fill="#E8ECF2" strokeWidth={10} />
      <rect x={230} y={1270} width={620} height={50} fill="#C9CED6" strokeWidth={8} />
      <rect x={380} y={1400} width={320} height={90} rx={8} fill="#E8C04A" strokeWidth={7} />
    </g>
    {T(540, 1466, '$1.50 · 1985', 70, '#5A3A0A')}
    {/* # the hot dog + the soda cup */}
    <g stroke={INK} strokeLinejoin="round">
      <rect x={300} y={1150} width={300} height={90} rx={45} fill="#E8A040" strokeWidth={9} />
      <rect x={290} y={1130} width={320} height={60} rx={30} fill="#C8502A" strokeWidth={9} />
      <path d="M320 1150 Q360 1130 400 1150 T480 1150 T560 1150" fill="none" stroke="#FFD21F" strokeWidth={12} />
      <path d="M660 1040 L780 1040 L760 1260 L680 1260 Z" fill="#FFFFFF" strokeWidth={9} />
      <path d="M660 1040 L780 1040 L776 1090 L664 1090 Z" fill="#E0242A" strokeWidth={0} />
      <path d="M740 1040 L770 960" stroke="#E0242A" strokeWidth={12} />
    </g>
    {/* # the inflation price, crossed out */}
    <g transform="rotate(-10 230 1040)"><rect x={110} y={990} width={240} height={100} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{T(230, 1064, 'SHOULD BE $4.70', 40, '#6A6A6A')}
      <path d="M120 1040 L340 1040" stroke="#E0242A" strokeWidth={10} strokeLinecap="round" /></g>
    <Ground y={1580} c="#2A0408" />
    <Person pose="point" face="shocked" x={900} y={1740} head={80} flip />
    <Head p="yellow-white" lines={[{ t: '$1.50', size: 260 }, { t: 'SINCE 1985', size: 200 }]} x={540} y={250} />
  </g>
))

// ============================================================ B8 — Your index fund is less diversified than you think (Short)
// # S&P 500: 500 companies, but the top 10 hold about 38% (NVIDIA alone ~7.5%). A basket of 500 tiny eggs where
// # 10 giant golden eggs take up most of the room.
const EGGS = pair3('Your Index Fund Is Less Diversified Than You Think', 'ix38', 'A huge basket labelled 500 STOCKS: hundreds of tiny white eggs squeezed at the bottom while 10 giant golden eggs, the biggest labelled NVIDIA, fill most of the basket; a stamp says TOP 10 = 38%: "500 EGGS. 10 BIG ONES."', () => (
  <g>
    <Bg c="tall" id="ix3" top="#1E6A9A" bottom="#06203A" rays={{ x: 540, y: 1100, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Glow id="ix3g" x={540} y={1140} r={460} color="#FFD45A" opacity={0.45} />
    {/* # tiny eggs heaped at the bottom */}
    {Array.from({ length: 60 }, (_, k) => <ellipse key={k} cx={190 + (k % 15) * 50 + (Math.floor(k / 15) % 2) * 25} cy={1430 - Math.floor(k / 15) * 30} rx={20} ry={26} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
    {/* # the 10 giant golden eggs */}
    {[[540, 1060, 150, 'NVIDIA'], [330, 1150, 120, 'APPLE'], [760, 1150, 115, 'GOOGLE'], [220, 1010, 95, 'MSFT'], [860, 990, 92, 'AMAZON'], [430, 900, 80, ''], [650, 880, 78, ''], [330, 820, 64, ''], [750, 790, 62, ''], [540, 760, 56, '']].map(([x, y, r, n], k) =>
      <g key={k}><ellipse cx={Number(x)} cy={Number(y)} rx={Number(r) * 0.8} ry={Number(r)} fill="#F2B632" stroke={INK} strokeWidth={8} />
        <ellipse cx={Number(x) - Number(r) * 0.3} cy={Number(y) - Number(r) * 0.4} rx={Number(r) * 0.16} ry={Number(r) * 0.26} fill="#FFF4C8" opacity={0.8} />
        {n && T(Number(x), Number(y) + Number(r) * 0.15, String(n), Number(r) * 0.42, '#5A3A0A')}</g>)}
    {/* # the basket in front */}
    <g stroke={INK} strokeLinejoin="round">
      <path d="M120 1300 L960 1300 L880 1620 L200 1620 Z" fill="#C8955A" strokeWidth={10} />
      {[1360, 1440, 1520].map((y) => <path key={y} d={`M${130 + (y - 1300) * 0.25} ${y} L${950 - (y - 1300) * 0.25} ${y}`} stroke="#8A5A2A" strokeWidth={8} />)}
    </g>
    <Sign x={540} y={1560} w={380} h={80} bg="#FFFFFF" t="500 STOCKS" fg="#1E2A44" size={64} />
    <Stamp x={540} y={1710} t="TOP 10 = 38%" size={70} fill="#FFFFFF" ring={INK} r={-3} />
    <Head p="white-gold" lines={[{ t: '500 EGGS.', size: 220 }, { t: '10 BIG ONES.', size: 200 }]} x={540} y={270} />
  </g>
))

export const SHORTS1117B: V2[] = [...GYM, ...TRIAL, ...SAVE, ...OVERDRAFT, ...BUFF64, ...PHONE0, ...HOTDOG, ...EGGS]
