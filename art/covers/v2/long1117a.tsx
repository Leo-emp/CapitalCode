// ============================================================
// COVERS — packaged LONG videos without a new cover, batch L1 (owner 2026-11-17: "draw new cover for every
// packaged video"). Same rules as long1116.tsx: L3 = one drawing → wide (headline left, art right) + hand-laid
// tall TikTok (-t) and FB/IG (-f). Main idea of the title, facts.json numbers, palcheck palette.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Coin, Bill, P, BrandCard, Crash, INK, type V2 } from './kit'
import { Flying, Flame } from './scene'
import { L3, Art, H, Person } from './long1116'

const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>
const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-400} y={y} width={2720} height={400} fill={c} stroke={INK} strokeWidth={8} />

// ============================================================ L1 — 10 fastest ways to get rich (legally)
const RICH10 = L3('10 Fastest Ways to Get Rich (Legally)', 'r10', 'A tall ladder of 10 rungs up to a glowing money tree: the low rungs are solid and safe, the top rungs crack and burn; our hero climbs carefully from the bottom: "FASTER = RISKIER".', ({ c }) => (
  <g>
    <Bg c={c} id="r10" top="#24306A" bottom="#080C24" rays={{ x: 1500, y: 260, color: '#FFE7A0', o: 0.14 }} vig={0.4} />
    <Art c={c} box={[960, 90, 1880, 1060]} floor="#0E1434">
      <Glow id="r10g" x={1480} y={240} r={300} color="#FFD45A" opacity={0.55} />
      <Floor y={1000} c="#0E1434" />
      <P id="money-tree" x={1480} y={230} s={300} />
      {/* # the ladder: rails + 10 rungs; top 3 cracked and on fire */}
      <path d="M1340 1000 L1400 340 M1620 1000 L1560 340" stroke={INK} strokeWidth={26} /><path d="M1340 1000 L1400 340 M1620 1000 L1560 340" stroke="#C8955A" strokeWidth={14} />
      {Array.from({ length: 10 }, (_, k) => { const y = 950 - k * 64, w = 270 - k * 10, x = 1480
        return <g key={k}><rect x={x - w / 2} y={y - 10} width={w} height={20} rx={6} fill={k > 6 ? '#8A5A3A' : '#E8C080'} stroke={INK} strokeWidth={6} />
          {T(x - w / 2 - 30, y + 14, String(k + 1), 40, k > 6 ? '#FF6A4A' : '#FFE7A0')}
          {k > 6 && <path d={`M${x - 20} ${y - 10} L${x} ${y + 10} L${x + 14} ${y - 10}`} fill="none" stroke={INK} strokeWidth={5} />}</g> })}
      {[[1440, 500, 90], [1530, 440, 110], [1470, 380, 80]].map(([x, y, h], k) => <Flame key={k} x={x} y={y} h={h} />)}
      <Sign x={1760} y={430} w={220} h={64} bg="#E0242A" t="BET BIG" fg="#FFFFFF" size={48} r={6} />
      <Sign x={1770} y={900} w={220} h={64} bg="#3DDC84" t="KEEP MORE" fg="#0A1A10" size={48} r={-4} />
      <Person pose="reachUp" face="worried" x={1240} y={1000} head={70} />
    </Art>
    <H c={c} p="red-yellow" lines={[{ t: 'FASTER', size: 230 }, { t: '= RISKIER', size: 210 }]} x={500} y={300} />
  </g>
))

// ============================================================ L2 — Airlines are secretly credit card companies
const AIRCARD = L3('Airlines Are Secretly Credit Card Companies', 'ac1', 'A Delta-red plane whose wings are giant credit cards; a blue card company hands it a fat $8.2B money bag that is bigger than the small $6.2B profit bag the flights make: "MILES BEAT FLIGHTS".', ({ c }) => (
  <g>
    <Bg c={c} id="ac1" top="#3A86D8" bottom="#0A2A60" rays={{ x: 1440, y: 500, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#0A2A60">
      {/* # the plane with credit-card wings */}
      <g strokeLinejoin="round" stroke={INK}>
        <path d="M1000 420 L1820 400 Q1900 410 1900 470 Q1880 520 1820 520 L1000 520 Q960 470 1000 420 Z" fill="#F4F6FA" strokeWidth={10} />
        <path d="M1000 480 L1890 480 L1880 500 L1000 500 Z" fill="#C8102E" strokeWidth={0} />
        <path d="M1010 420 L1060 260 L1160 260 L1150 420 Z" fill="#C8102E" strokeWidth={9} />
        {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={1300 + k * 62} cy={450} r={14} fill="#BFE4FF" strokeWidth={4} />)}
      </g>
      <BrandCard x={1460} y={600} r={-6} s={0.42} a="#1B2A44" b="#C8102E" name="MILES" sub="CARD" />
      {T(1840, 470, 'DELTA', 46, '#C8102E')}
      {/* # the two money bags: card money vs flight profit */}
      <P id="money-bag" x={1210} y={840} s={320} /><Stamp x={1210} y={900} t="$8.2B CARD" size={64} fill="#FFFFFF" ring={INK} r={-4} />
      <P id="money-bag" x={1660} y={900} s={190} /><Stamp x={1640} y={960} t="$6.2B PROFIT" size={40} fill="#FFFFFF" ring={INK} r={4} />
      {T(1430, 920, '>', 160, '#FFFFFF')}
    </Art>
    <H c={c} p="white-orange" lines={[{ t: 'MILES', size: 240 }, { t: 'BEAT FLIGHTS', size: 180 }]} x={500} y={300} />
  </g>
))

// ============================================================ L3 — Amazon's profit comes from somewhere else
const AMZ = L3('Amazon Sells You Everything. Its Profit Comes From Somewhere', 'az1', 'A giant Amazon smile box overflowing with goods drops only a tiny 6¢ coin, while above it a glowing cloud rains gold coins tagged AWS 57% OF PROFIT: "THE PROFIT\'S IN THE CLOUD".', ({ c }) => (
  <g>
    <Bg c={c} id="az1" top="#1A2A4A" bottom="#060A14" rays={{ x: 1460, y: 300, color: '#FFB84A', o: 0.14 }} vig={0.4} />
    <Art c={c} box={[960, 110, 1880, 1040]} floor="#0A1020">
      <Glow id="az1g" x={1460} y={280} r={380} color="#FF9900" opacity={0.45} />
      <Floor y={1000} c="#0A1020" />
      {/* # the AWS cloud raining coins */}
      <P id="cloud" x={1460} y={250} s={420} />
      {T(1460, 290, 'AWS', 110, '#FF9900')}
      {[[1300, 460], [1400, 520], [1520, 480], [1620, 540], [1360, 600], [1560, 620]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={32} />)}
      <Stamp x={1760} y={430} t="57% OF PROFIT" size={54} fill="#FFFFFF" ring={INK} r={6} />
      {/* # the store box: huge sales, tiny profit */}
      <g strokeLinejoin="round" stroke={INK}>
        <path d="M1160 760 L1560 760 L1560 1000 L1160 1000 Z" fill="#C8955A" strokeWidth={10} />
        <path d="M1160 760 L1220 700 L1620 700 L1560 760 Z" fill="#E0B27A" strokeWidth={10} /><path d="M1560 760 L1620 700 L1620 940 L1560 1000 Z" fill="#A87A44" strokeWidth={10} />
        <path d="M1230 880 Q1360 950 1490 880" fill="none" strokeWidth={14} strokeLinecap="round" /><path d="M1470 864 L1494 880 L1478 904" fill="none" strokeWidth={12} strokeLinecap="round" />
      </g>
      <P id="shopping-bag" x={1250} y={690} s={110} r={-14} /><P id="grocery-basket" x={1420} y={680} s={110} r={10} />
      <Coin x={1700} y={960} r={22} t="¢" /><Stamp x={1760} y={880} t="STORE: 6¢" size={46} fill="#FFFFFF" ring={INK} r={-4} />
      <Person pose="shock" face="shocked" x={1060} y={1000} head={72} />
    </Art>
    <H c={c} p="white-cyan" lines={[{ t: "THE PROFIT'S", size: 200 }, { t: 'IN THE CLOUD', size: 200 }]} x={500} y={300} />
  </g>
))

// ============================================================ L4 — America once paid off all its debt
const DEBT1835 = L3("America Once Paid Off All Its Debt. Here's What Happened Nex", 'us35', 'An 1835 scene: a man in a top hat cheerfully burns a giant DEBT paper stamped PAID; behind him the ground cracks into the Panic of 1837 and a modern debt clock glows $40.6 TRILLION: "PAID OFF. THEN THE CRASH."', ({ c }) => (
  <g>
    <Bg c={c} id="us35" top="#8A6030" bottom="#241404" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.4} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#2A1606">
      <Floor y={1000} c="#2A1606" />
      {/* # the crack of 1837 opening up */}
      <path d="M1600 1000 L1640 920 L1610 860 L1680 780 L1650 720" fill="none" stroke={INK} strokeWidth={14} />
      <path d="M1560 1000 L1600 1000 L1640 920 L1610 860 L1580 920 Z" fill={INK} />
      <Sign x={1720} y={700} w={240} h={64} bg="#E0242A" t="PANIC OF 1837" fg="#FFFFFF" size={44} r={8} />
      {/* # the modern debt clock */}
      <g strokeLinejoin="round" stroke={INK}><rect x={1480} y={180} width={400} height={170} rx={14} fill="#0A0E16" strokeWidth={9} /></g>
      {T(1680, 240, 'US DEBT TODAY', 40, '#FFE7A0')}{T(1680, 320, '$40.6 TRILLION', 72, '#FF3B30')}
      {/* # the 1835 man burning the paid-off debt paper */}
      <g transform="rotate(-8 1260 600)" strokeLinejoin="round"><rect x={1140} y={470} width={240} height={300} rx={6} fill="#F4ECD4" stroke={INK} strokeWidth={8} />
        {T(1260, 540, 'US DEBT', 52, '#5A3A10')}{T(1260, 640, '$33,733', 64, '#5A3A10')}</g>
      <Stamp x={1270} y={720} t="PAID" size={90} fill="#FFFFFF" ring="#B3261E" r={-14} />
      <Flame x={1200} y={500} h={120} /><Flame x={1320} y={490} h={90} />
      <Person who="investor" pose="celebrate" face="smiling" x={1060} y={1000} head={74} main={false}
        hold={() => null} />
      <g strokeLinejoin="round" stroke={INK}><rect x={1030} y={640} width={60} height={70} fill="#1A1A1A" strokeWidth={5} /><rect x={1010} y={706} width={100} height={12} fill="#1A1A1A" strokeWidth={5} /></g>
    </Art>
    <H c={c} p="white-mint" lines={[{ t: 'PAID OFF.', size: 220 }, { t: 'THEN THE CRASH.', size: 160 }]} x={500} y={300} />
  </g>
))

// ============================================================ L5 — Buy now, pay later is free. So who's paying?
const BNPL = L3("Buy Now, Pay Later Is Free. So Who's Paying", 'bn1', 'A shiny shopping bag tagged PAY IN 4 · FREE floats in the spotlight, while four hands reach from the shadows taking money from different pockets: STORE FEES, INTEREST, INVESTORS, OVERSPENDING: "FREE? 4 WAYS SOMEONE PAYS."', ({ c }) => (
  <g>
    <Bg c={c} id="bn1" top="#9A2A8A" bottom="#24061E" spot={{ x: 1420, o: 0.35 }} vig={0.4} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#2A0824">
      <Floor y={1000} c="#2A0824" />
      <P id="shopping-bag" x={1420} y={580} s={540} />
      <Sign x={1420} y={700} w={300} h={84} bg="#FFFFFF" t="PAY IN 4 · FREE" fg="#9A2A8A" size={54} r={-3} />
      {/* # the four hands taking money */}
      {[[1080, 300, 30, 'STORE FEES'], [1760, 300, -30, 'INTEREST'], [1060, 860, -20, 'INVESTORS'], [1780, 860, 20, 'YOU SPEND MORE']].map(([x, y, r, t], k) => (
        <g key={k}>
          <g transform={`rotate(${r} ${x} ${y})`} strokeLinejoin="round" stroke={INK}>
            <path d={`M${Number(x) - 90} ${Number(y) - 20} L${Number(x) + 20} ${Number(y) - 30} Q${Number(x) + 70} ${Number(y)} ${Number(x) + 20} ${Number(y) + 30} L${Number(x) - 90} ${Number(y) + 20} Z`} fill="#F0C8A8" strokeWidth={7} />
          </g>
          <Bill x={Number(x) + (k % 2 ? -40 : 40)} y={Number(y) + 40} s={0.5} r={Number(r)} />
          <Sign x={Number(x)} y={Number(y) - 80} w={240} h={54} bg="#FFE04A" t={String(t)} fg="#2A0824" size={36} r={Number(r) / 3} />
        </g>))}
    </Art>
    <H c={c} p="white-lime" lines={[{ t: 'FREE?', size: 260 }, { t: '4 WAYS SOMEONE PAYS', size: 120 }]} x={500} y={300} />
  </g>
))

// ============================================================ L6 — Costco barely profits from what you buy
const COSTCO = L3('Costco Barely Profits From What You Buy', 'cs2', 'A Costco cart piled sky-high with goods worth $100 leaves only two tiny coins of profit, while the glowing red-and-blue membership card behind it is the real gold: "$2 PROFIT PER $100".', ({ c }) => (
  <g>
    <Bg c={c} id="cs2" top="#C8202E" bottom="#2A0408" rays={{ x: 1500, y: 380, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#2A0408">
      <Glow id="cs2g" x={1620} y={360} r={340} color="#FFD45A" opacity={0.5} />
      <BrandCard x={1620} y={380} r={10} s={0.4} a="#E31837" b="#005DAA" name="COSTCO" sub="MEMBER" />
      <Stamp x={1640} y={580} t="FEES = HALF THE PROFIT" size={42} fill="#FFFFFF" ring={INK} r={6} />
      <Floor y={1000} c="#2A0408" />
      {/* # the overflowing cart */}
      <g strokeLinejoin="round" strokeLinecap="round">
        {[['warehouse-boxes', 1180, 600, 220], ['grocery-basket', 1320, 640, 170], ['shopping-bag', 1100, 660, 150], ['pizza', 1250, 520, 140], ['coffee-cup', 1400, 560, 110]].map(([id, x, y, s], k) => <P key={k} id={String(id)} x={Number(x)} y={Number(y)} s={Number(s)} r={k * 7 - 10} />)}
        <path d="M1020 700 L1470 700 L1420 900 L1070 900 Z" fill="#C9D2DC" fillOpacity={0.6} stroke={INK} strokeWidth={10} />
        <path d="M1470 700 L1520 640 L1560 640" fill="none" stroke={INK} strokeWidth={12} />
        <circle cx={1100} cy={960} r={30} fill="#2A2F3A" stroke={INK} strokeWidth={7} /><circle cx={1390} cy={960} r={30} fill="#2A2F3A" stroke={INK} strokeWidth={7} />
      </g>
      <Sign x={1245} y={800} w={290} h={60} bg="#FFFFFF" t="$100 OF GOODS" fg="#C8202E" size={40} />
      <Coin x={1620} y={950} r={26} /><Coin x={1680} y={958} r={26} />
      <Stamp x={1680} y={860} t="PROFIT $2" size={52} fill="#FFFFFF" ring={INK} r={-4} />
    </Art>
    <H c={c} p="white-gold" lines={[{ t: '$2 PROFIT', size: 230 }, { t: 'PER $100', size: 230 }]} x={500} y={300} />
  </g>
))

// ============================================================ L7 — Financial literacy: everything you need to know
const LITERACY = L3('Financial Literacy Everything You Need to Know', 'fl1', 'Two workers with the same paycheck stand at a fork: one path of stepping stones (EARN, SPEND, SAVE, PROTECT, BORROW, CREDIT, GROW) climbs to a sunny house with a money tree, the other slides into a dark pit of bills: "SAME SALARY. OPPOSITE LIVES."', ({ c }) => (
  <g>
    <Bg c={c} id="fl1" top="#147A7A" bottom="#032222" rays={{ x: 1700, y: 300, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#062A2A">
      <Glow id="fl1g" x={1720} y={300} r={300} color="#FFE7A0" opacity={0.55} />
      {/* # the high road: stepping stones up to the house */}
      <path d="M1140 1000 Q1400 760 1840 420 L1920 420 L1920 1100 L1140 1100 Z" fill="#2A9A6A" stroke={INK} strokeWidth={8} />
      {['EARN', 'SPEND', 'SAVE', 'PROTECT', 'BORROW', 'CREDIT', 'GROW'].map((t, k) => { const x = 1240 + k * 88, y = 930 - k * 72
        return <g key={t}><ellipse cx={x} cy={y} rx={46} ry={18} fill="#E8ECF2" stroke={INK} strokeWidth={5} />{T(x, y - 26, t, 28, '#FFFFFF')}</g> })}
      <P id="house" x={1770} y={330} s={210} /><P id="money-tree" x={1640} y={300} s={160} />
      {/* # the low road: a pit of bills */}
      <path d="M960 1000 L1140 1000 L1100 1060 L960 1060 Z" fill="#062A2A" stroke={INK} strokeWidth={8} />
      <ellipse cx={1050} cy={1010} rx={110} ry={26} fill="#020A0A" stroke={INK} strokeWidth={6} />
      <Flying pts={[[1000, 940, -20], [1110, 960, 18]]} s={0.45} />
      <Person who="worker" pose="despair" face="worried" x={1000} y={1000} head={56} main={false} />
      <Person pose="celebrate" face="smiling" x={1240} y={960} head={60} />
      <Stamp x={1110} y={640} t="SAME PAYCHECK" size={46} fill="#FFFFFF" ring={INK} r={-6} />
    </Art>
    <H c={c} p="white-coral" lines={[{ t: 'SAME SALARY.', size: 190 }, { t: 'OPPOSITE LIVES.', size: 170 }]} x={500} y={300} />
  </g>
))

// ============================================================ L8 — From 9-to-5 to financial freedom, step by step
const NINE5 = L3('From 9-to-5 to Financial Freedom, Step by Step', 'nf1', 'An office desk with a 9-to-5 clock; beside it a money tree grows a second paycheck envelope, and a chart shows the investment-income line rising until it crosses the salary line at a big FREEDOM star: "YOUR 2ND PAYCHECK."', ({ c }) => (
  <g>
    <Bg c={c} id="nf1" top="#34485C" bottom="#0A1018" grid="#9AB8D8" vig={0.4} />
    <Art c={c} box={[960, 110, 1880, 1040]} floor="#141C26">
      <Floor y={1000} c="#141C26" />
      {/* # the crossover chart */}
      <path d="M1000 380 L1860 380" stroke="#FF9A6A" strokeWidth={14} />{T(1100, 360, 'SALARY', 40, '#FF9A6A')}
      <path d="M1000 600 Q1300 590 1500 500 Q1650 420 1860 200" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d="M1000 600 Q1300 590 1500 500 Q1650 420 1860 200" fill="none" stroke="#3DDC84" strokeWidth={14} strokeLinecap="round" />
      <path d="M1690 360 l14 30 l32 4 l-24 22 l6 32 l-28 -16 l-28 16 l6 -32 l-24 -22 l32 -4 Z" fill="#FFE04A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {T(1720, 470, 'FREEDOM', 44, '#FFE04A')}
      {/* # the desk + 9-to-5 clock */}
      <g strokeLinejoin="round" stroke={INK}><rect x={1000} y={820} width={420} height={40} fill="#8A5A3A" strokeWidth={8} /><path d="M1030 860 L1030 1000 M1390 860 L1390 1000" strokeWidth={14} />
        <rect x={1100} y={700} width={160} height={120} rx={8} fill="#2A3A4A" strokeWidth={7} /></g>
      <P id="clock" x={1180} y={600} s={130} />{T(1180, 700, '9 TO 5', 40, '#FFFFFF')}
      {/* # the money tree with the second paycheck */}
      <P id="money-tree" x={1640} y={780} s={300} />
      <g transform="rotate(-8 1640 900)"><rect x={1560} y={860} width={170} height={100} rx={8} fill="#FFF8E6" stroke={INK} strokeWidth={7} />{T(1645, 925, 'PAYCHECK #2', 34, '#1E5A2A')}</g>
      <Person pose="point" face="smiling" x={1480} y={1000} head={68} />
    </Art>
    <H c={c} p="yellow-white" lines={[{ t: 'YOUR 2ND', size: 230 }, { t: 'PAYCHECK', size: 230 }]} x={500} y={300} />
  </g>
))

export const LONG1117A: V2[] = [...RICH10, ...AIRCARD, ...AMZ, ...DEBT1835, ...BNPL, ...COSTCO, ...LITERACY, ...NINE5]
