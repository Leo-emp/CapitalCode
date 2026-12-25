// ============================================================
// COVERS — packaged LONG videos, batch L5 (owner 2026-11-17: "draw new cover for every packaged video").
// Same rules as long1117a.tsx.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Coin, Bill, P, Disc, INK, type V2 } from './kit'
import { Flying } from './scene'
import { L3, Art, H, Person } from './long1116'
import { Famous } from './famous'

const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>
const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-400} y={y} width={2720} height={400} fill={c} stroke={INK} strokeWidth={8} />

// ============================================================ P1 — What your car really costs
const CARCOST = L3("What Your Car Really Costs (It's Not the Payment)", 'cc2', 'A shiny new car floats on calm water like the tip of an iceberg, tagged $787 A MONTH; below the waterline a giant iceberg holds DEPRECIATION, INSURANCE, GAS, REPAIRS, adding up to $1,072 A MONTH: "IT\'S NOT THE PAYMENT."', ({ c }) => (
  <g>
    <Bg c={c} id="cc2" top="#3A78C8" bottom="#0A2A5A" rays={{ x: 1440, y: 200, color: '#FFFFFF', o: 0.14 }} vig={0.3} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#06204A">
      {/* # the sea + the iceberg */}
      <rect x={-400} y={440} width={2720} height={700} fill="#0E3A7A" opacity={0.85} />
      <path d="M1100 440 L1240 980 L1640 1040 L1800 440 Z" fill="#BFE4FF" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {['DEPRECIATION', 'INSURANCE', 'GAS', 'REPAIRS'].map((t, k) => T(1450, 560 + k * 110, t, 64, '#0E3A7A'))}
      <path d="M960 440 L1880 440" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="30 20" />
      {/* # the tip: the car */}
      <path d="M1240 440 L1320 320 L1580 320 L1660 440 Z" fill="#E8F4FF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <P id="car" x={1450} y={240} s={340} />
      <Sign x={1160} y={240} w={320} h={62} bg="#FFE04A" t="$787 / MONTH" fg="#111111" size={46} r={-6} />
      <Stamp x={1450} y={1000} t="REAL: $1,072 A MONTH" size={56} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="white-orange" lines={[{ t: "IT'S NOT", size: 240 }, { t: 'THE PAYMENT', size: 210 }]} x={500} y={300} />
  </g>
))

// ============================================================ P2 — Who is actually making money from AI
const AISTACK = L3('Who Is Actually Making Money From AI', 'as1', 'A three-layer cake of the AI business: on top, AI app companies pour money in and lose it (OPENAI: $13B IN, $34B OUT), the money drips down through the CLOUD layer into the bottom CHIPS layer where a green chip glows on a pile of gold (NVIDIA 71% MARGIN): "MONEY FLOWS DOWN THE STACK."', ({ c }) => (
  <g>
    <Bg c={c} id="as1" top="#2A1A50" bottom="#08041A" grid="#C2FF3D" vig={0.4} />
    <Art c={c} box={[960, 130, 1880, 1040]} floor="#0E0828">
      <Floor y={1000} c="#0E0828" />
      {[['AI APPS', '#E0242A', 280, 520], ['CLOUD', '#3A86D8', 480, 680], ['CHIPS', '#2A9A3A', 700, 860]].map(([t, col, y, w], k) =>
        <g key={k}><rect x={1440 - Number(w) / 2} y={Number(y)} width={Number(w)} height={180} rx={18} fill={String(col)} stroke={INK} strokeWidth={9} />{T(1440 - Number(w) / 2 + 110, Number(y) + 108, String(t), 64, '#FFFFFF')}</g>)}
      {/* # money dripping down */}
      <Flying pts={[[1560, 470, 10], [1620, 660, -14], [1500, 640, 20]]} s={0.45} />
      {[5, 4, 3].flatMap((n, row) => Array.from({ length: n }, (_, i) => <Coin key={`${row}-${i}`} x={1680 + (i - (n - 1) / 2) * 52} y={850 - row * 44} r={28} />))}
      <P id="ai-chip" x={1520} y={790} s={150} />
      <Sign x={1560} y={200} w={480} h={60} bg="#FFFFFF" t="OPENAI 2025: $13B IN, $34B OUT" fg="#B3261E" size={30} />
      <Stamp x={1700} y={960} t="NVIDIA 71% MARGIN" size={44} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="white-lime" lines={[{ t: 'MONEY FLOWS', size: 210 }, { t: 'DOWN THE STACK', size: 180 }]} x={500} y={300} />
  </g>
))

// ============================================================ P3 — The rich don't sell. They borrow.
const BORROW = L3("The Rich Don't Sell. They Borrow.", 'rb2', 'Jeff Bezos (approved drawing) laughs on top of an untouched mountain of share certificates while a bank hands him a fat LOAN bag; nearby the tax collector waits by a door marked SELL that stays locked; a stamp says $0 INCOME TAX (2007): "$0 TAX. THEY BORROW."', ({ c }) => (
  <g>
    <Bg c={c} id="rb2" top="#34344A" bottom="#0A0A12" spot={{ x: 1440, o: 0.32 }} vig={0.4} />
    <Art c={c} box={[960, 130, 1880, 1040]} floor="#14141C">
      <Floor y={1000} c="#14141C" />
      {/* # the share mountain */}
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={1260 + (k % 3) * 30 - 40} y={980 - k * 50} width={380 - k * 18} height={52} rx={5} fill="#F4ECD4" stroke={INK} strokeWidth={5} />)}
      <Famous who="bezos" x={1450} y={640} s={0.36} cue={false} />
      {/* # the loan from the bank */}
      <P id="bank" x={1780} y={820} s={220} />
      <P id="money-bag" x={1660} y={640} s={170} /><Stamp x={1660} y={670} t="LOAN" size={46} fill="#FFFFFF" ring={INK} />
      {/* # the locked SELL door + the waiting tax collector */}
      <g strokeLinejoin="round" stroke={INK}><rect x={1000} y={700} width={150} height={300} rx={8} fill="#5A3A2A" strokeWidth={8} /><circle cx={1120} cy={850} r={10} fill="#E8C04A" strokeWidth={4} /></g>
      <Sign x={1075} y={660} w={140} h={50} bg="#FFFFFF" t="SELL" fg="#B3261E" size={40} />
      <P id="padlock" x={1075} y={850} s={90} />
      <Person who="worker" pose="armsCrossed" face="worried" x={1210} y={1000} head={54} main={false} />
      <Stamp x={1700} y={220} t="BEZOS 2007: $0 INCOME TAX" size={44} fill="#FFFFFF" ring={INK} r={5} />
    </Art>
    <H c={c} p="white-gold" lines={[{ t: '$0 TAX.', size: 250 }, { t: 'THEY BORROW.', size: 200 }]} x={500} y={300} />
  </g>
))

// ============================================================ P4 — The 1% fee that costs more than you save
const FEE1 = L3('The 1% Fee That Costs More Than You Save', 'fe2', 'A 40-year tower of savings coins grows tall, but a tiny vacuum labelled 1% FEE sucks a huge stream of coins out of it into its own bag tagged -$268,060, bigger than the $240,000 our hero put in: "1% FEE. $268K GONE."', ({ c }) => (
  <g>
    <Bg c={c} id="fe2" top="#14705A" bottom="#03221A" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 130, 1880, 1040]} floor="#062A20">
      <Floor y={1000} c="#062A20" />
      {/* # the tower of coins */}
      {Array.from({ length: 14 }, (_, k) => <ellipse key={k} cx={1180} cy={980 - k * 50} rx={110} ry={26} fill="#F2B632" stroke={INK} strokeWidth={6} />)}
      <Sign x={1180} y={230} w={400} h={60} bg="#FFFFFF" t="YOU SAVED $240K · 40 YRS" fg="#062A20" size={30} />
      {/* # the vacuum hose sucking coins out */}
      <path d="M1290 520 Q1440 420 1560 560" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
      <path d="M1290 520 Q1440 420 1560 560" fill="none" stroke="#9AA6B8" strokeWidth={30} strokeLinecap="round" />
      {[[1360, 470], [1440, 450], [1510, 490]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={20} />)}
      <g strokeLinejoin="round" stroke={INK}><rect x={1520} y={560} width={180} height={200} rx={24} fill="#E0242A" strokeWidth={9} /><circle cx={1560} cy={780} r={24} fill="#2A2F3A" strokeWidth={6} /><circle cx={1670} cy={780} r={24} fill="#2A2F3A" strokeWidth={6} /></g>
      {T(1610, 680, '1% FEE', 54, '#FFFFFF')}
      <P id="money-bag" x={1780} y={880} s={230} /><Stamp x={1780} y={920} t="-$268,060" size={52} fill="#FFFFFF" ring={INK} r={-4} />
      <Person pose="shock" face="shocked" x={1020} y={1000} head={56} />
    </Art>
    <H c={c} p="white-redring" lines={[{ t: '1% FEE.', size: 250 }, { t: '$268K GONE.', size: 210 }]} x={500} y={300} />
  </g>
))

// ============================================================ P5 — Why companies love selling you gift cards
const GIFT = L3('Why Companies Love Selling You Gift Cards', 'gc2', 'A giant green coffee-shop gift card sits like a vault with money locked inside that nobody ever spends; a coffee cup steams beside it and a stamp says $208M NEVER SPENT IN ONE YEAR: "MONEY YOU NEVER SPENT."', ({ c }) => (
  <g>
    <Bg c={c} id="gc2" top="#00704A" bottom="#00200F" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#02281A">
      <Floor y={1000} c="#02281A" />
      <g transform="rotate(-6 1400 560)" strokeLinejoin="round" stroke={INK}>
        <rect x={1100} y={360} width={600} height={380} rx={40} fill="#1E8A5A" strokeWidth={10} />
        <rect x={1140} y={400} width={520} height={300} rx={24} fill="#0E5A3A" strokeWidth={6} />
        <rect x={1180} y={440} width={240} height={220} rx={12} fill="#BFE4FF" fillOpacity={0.4} strokeWidth={5} />
      </g>
      <Flying pts={[[1290, 520, -10], [1320, 600, 14]]} s={0.42} />
      <P id="padlock" x={1300} y={560} s={110} />
      {T(1560, 560, 'GIFT', 90, '#FFFFFF', -6)}{T(1560, 650, 'CARD', 90, '#FFFFFF', -6)}
      <P id="coffee-cup" x={1780} y={860} s={200} />
      <Stamp x={1400} y={900} t="$208M NEVER SPENT · 1 YEAR" size={46} fill="#FFFFFF" ring={INK} r={-3} />
      <Person pose="scratchHead" face="thinking" x={1040} y={1000} head={58} />
    </Art>
    <H c={c} p="white-pink" lines={[{ t: 'MONEY YOU', size: 230 }, { t: 'NEVER SPENT', size: 210 }]} x={500} y={300} />
  </g>
))

// ============================================================ P6 — Why companies buy back their own stock
const pizzaSlices = (x: number, y: number, r: number, n: number, big: number) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
  <circle r={r} fill="#E8A040" stroke={INK} strokeWidth={9} /><circle r={r - 20} fill="#E8402A" stroke={INK} strokeWidth={5} />
  {Array.from({ length: n }, (_, k) => <path key={k} d={`M0 0 L${r * Math.cos(k * 2 * Math.PI / n)} ${r * Math.sin(k * 2 * Math.PI / n)}`} stroke={INK} strokeWidth={6} />)}
  <path d={`M0 0 L${r} 0 A${r} ${r} 0 0 1 ${r * Math.cos(2 * Math.PI / n * big)} ${r * Math.sin(2 * Math.PI / n * big)} Z`} fill="#F2B632" fillOpacity={0.55} stroke={INK} strokeWidth={6} />
  {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={(r * 0.55) * Math.cos(k + 0.5)} cy={(r * 0.55) * Math.sin(k + 0.5)} r={14} fill="#A8141A" />)}</g>
const BUYBACK = L3('Why Companies Buy Back Their Own Stock', 'bb2', 'Two identical pizzas: the first is cut into many thin slices, the second into fewer slices after the company bought some back, so your highlighted slice is bigger even though the pizza is the same; a stamp says APPLE: $95B IN ONE YEAR: "SAME PIZZA. BIGGER SLICE."', ({ c }) => (
  <g>
    <Bg c={c} id="bb2" top="#3A86D8" bottom="#0A2A5A" rays={{ x: 1440, y: 500, color: '#FFFFFF', o: 0.14 }} vig={0.3} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#0A2A5A">
      <Floor y={1000} c="#0A2A5A" />
      {pizzaSlices(1180, 640, 200, 12, 1)}{pizzaSlices(1700, 640, 200, 8, 1)}
      {T(1440, 660, '→', 160, '#FFFFFF')}
      <Sign x={1180} y={400} w={220} h={56} bg="#FFFFFF" t="BEFORE" fg="#0A2A5A" size={44} />
      <Sign x={1700} y={400} w={320} h={56} bg="#FFE04A" t="AFTER BUYBACK" fg="#0A2A5A" size={44} />
      <Stamp x={1440} y={930} t="APPLE: $95B IN ONE YEAR" size={52} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="red-yellow" lines={[{ t: 'SAME PIZZA.', size: 220 }, { t: 'BIGGER SLICE.', size: 200 }]} x={500} y={300} />
  </g>
))

// ============================================================ P7 — Tesla's side hustle selling to its rivals
const TESLA2 = L3("Tesla's Side Hustle Selling to Its Rivals", 'ts2', 'A red Tesla parked in front of a market stall stacked with boxes labelled EMISSION CREDITS; a queue of smoky gas-car makers hands over cash bags; a stamp says $12.7B FROM RIVALS (2017-2025): "$12.7B FROM ITS RIVALS."', ({ c }) => (
  <g>
    <Bg c={c} id="ts2" top="#4A0E18" bottom="#120206" rays={{ x: 1440, y: 500, color: '#FFD0C0', o: 0.14 }} vig={0.4} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#1A0408">
      <Floor y={1000} c="#1A0408" />
      {/* # the credits stall */}
      <g stroke={INK} strokeLinejoin="round"><path d="M1340 420 L1860 420 L1820 360 L1380 360 Z" fill="#E31937" strokeWidth={8} />
        <rect x={1360} y={420} width={20} height={400} fill="#5A3A2A" strokeWidth={5} /><rect x={1820} y={420} width={20} height={400} fill="#5A3A2A" strokeWidth={5} />
        <rect x={1340} y={760} width={520} height={60} fill="#8A5A3A" strokeWidth={8} /></g>
      {T(1600, 404, 'TESLA', 50, '#FFFFFF')}
      {[[1440, 700], [1560, 700], [1680, 700], [1500, 620], [1620, 620]].map(([x, y], k) => <g key={k}><rect x={x - 54} y={y - 46} width={108} height={86} rx={6} fill="#C8955A" stroke={INK} strokeWidth={6} />{T(x, y + 6, 'CREDITS', 26, '#3A1A0A')}</g>)}
      {/* # rival carmakers with smoke and cash */}
      <P id="car" x={1100} y={900} s={200} />
      {[1030, 990, 950].map((x, k) => <circle key={k} cx={x} cy={880 - k * 30} r={30 + k * 8} fill="#6A6A6A" opacity={0.6} />)}
      <Person who="investor" pose="offer" face="worried" x={1250} y={1000} head={54} main={false} hold={(h) => <P id="money-bag" x={h.x + 20} y={h.y} s={90} />} />
      <Stamp x={1600} y={240} t="2017-2025: $12.7B" size={56} fill="#FFFFFF" ring={INK} r={4} />
    </Art>
    <H c={c} p="white-cyan" lines={[{ t: '$12.7B', size: 260 }, { t: 'FROM ITS RIVALS', size: 170 }]} x={500} y={300} />
  </g>
))

// ============================================================ P8 — Where your Spotify money actually goes
const SPOT = L3('Where Your Spotify Money Actually Goes', 'sp2', 'A giant green music disc spins out a subscription coin that splits in two: the big 68¢ share pours down a pipe to the music rights holders (a guitar and a record label), a small share stays to run the app: "68¢ OF $1 PAYS FOR MUSIC."', ({ c }) => (
  <g>
    <Bg c={c} id="sp2" top="#1E1E1E" bottom="#050505" rays={{ x: 1300, y: 460, color: '#1DB954', o: 0.14 }} vig={0.4} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#0A0A0A">
      <Glow id="sp2g" x={1220} y={480} r={320} color="#1DB954" opacity={0.4} />
      <Floor y={1000} c="#0A0A0A" />
      <Disc x={1220} y={480} r={230} />
      {/* # the split coin */}
      <g transform="translate(1520 520)" strokeLinejoin="round"><circle r={100} fill="#F2B632" stroke={INK} strokeWidth={9} />
        <path d={`M0 0 L0 -100 A100 100 0 1 1 ${-100 * Math.sin(0.32 * 2 * Math.PI)} ${-100 * Math.cos(0.32 * 2 * Math.PI)} Z`} fill="#1DB954" stroke={INK} strokeWidth={6} /></g>
      {T(1540, 556, '68¢', 64, '#06240F')}
      {/* # pipe to the music owners */}
      <path d="M1600 600 Q1700 760 1760 860" fill="none" stroke={INK} strokeWidth={40} /><path d="M1600 600 Q1700 760 1760 860" fill="none" stroke="#1DB954" strokeWidth={26} />
      <g transform="translate(1790 900) rotate(-20)" strokeLinejoin="round" stroke={INK}><ellipse cx={0} cy={30} rx={50} ry={60} fill="#C8502A" strokeWidth={6} /><rect x={-10} y={-120} width={20} height={130} fill="#5A3A2A" strokeWidth={5} /></g>
      <Sign x={1760} y={980} w={220} h={50} bg="#FFFFFF" t="MUSIC OWNERS" fg="#0A0A0A" size={36} />
      <Sign x={1360} y={760} w={180} h={50} bg="#2A2A2A" t="APP: THE REST" fg="#FFFFFF" size={32} />
      <Person pose="phone" face="shocked" x={1100} y={1000} head={56} />
    </Art>
    <H c={c} p="white-mint" lines={[{ t: '68¢ OF $1', size: 230 }, { t: 'PAYS FOR MUSIC', size: 180 }]} x={500} y={300} />
  </g>
))

// ============================================================ P9 — What a bank really does with your money
const BANKV = L3('What a Bank Really Does With Your Money', 'bk2', 'Inside a bank vault that is almost empty — one lonely bill on a shelf tagged 10% CASH — a teller hands out loans to a queue, and each loan conjures brand-new money from thin air: "YOUR MONEY ISN\'T THERE."', ({ c }) => (
  <g>
    <Bg c={c} id="bk2" top="#5A4420" bottom="#140E04" spot={{ x: 1300, o: 0.32 }} vig={0.4} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#1A1206">
      <Floor y={1000} c="#1A1206" />
      {/* # the empty vault */}
      <g strokeLinejoin="round" stroke={INK}><rect x={1000} y={300} width={480} height={600} rx={20} fill="#3A3A40" strokeWidth={10} />
        {[440, 600, 760].map((y) => <rect key={y} x={1030} y={y} width={420} height={18} fill="#9AA6B8" strokeWidth={5} />)}</g>
      <Bill x={1240} y={415} s={0.6} />
      <Sign x={1240} y={340} w={200} h={52} bg="#FFE04A" t="10% CASH" fg="#111111" size={40} />
      <P id="vault-door" x={1560} y={560} s={260} />
      {/* # teller conjuring loan money */}
      <Person who="investor" pose="present" face="smiling" x={1620} y={1000} head={56} main={false} />
      <Flying pts={[[1720, 640, -10], [1780, 720, 14], [1700, 780, -20]]} s={0.45} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${1700 + k * 30} ${600 - (k % 2) * 30} l8 -18 l8 18 l-8 18 Z`} fill="#FFE04A" />)}
      <Person who="buyer" pose="receive" face="smiling" x={1820} y={1000} head={52} main={false} flip />
      <Stamp x={1600} y={220} t="ONLY 1 IN 10 DOLLARS IS CASH" size={42} fill="#FFFFFF" ring={INK} r={4} />
    </Art>
    <H c={c} p="white-lilac" lines={[{ t: 'YOUR MONEY', size: 220 }, { t: "ISN'T THERE", size: 230 }]} x={500} y={300} />
  </g>
))

// ============================================================ P10 — The stock market fully explained for beginners
const STOCK = L3('The Stock Market Fully Explained for Beginners', 'sm2', 'A baker cuts her bakery into slices like a cake, each slice a share certificate; buyers at an auction raise paddles for the slices, and a chart behind shows every 20-year stretch since 1928 ending up: "A STOCK IS A SLICE."', ({ c }) => (
  <g>
    <Bg c={c} id="sm2" top="#D8702A" bottom="#4A1A06" rays={{ x: 1440, y: 500, color: '#FFF4C8', o: 0.18 }} vig={0.3} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#3A1406">
      <Floor y={1000} c="#3A1406" />
      {/* # the bakery cake, sliced */}
      <g strokeLinejoin="round" stroke={INK}>
        <ellipse cx={1400} cy={720} rx={260} ry={80} fill="#C8955A" strokeWidth={9} />
        <path d="M1140 720 L1140 560 Q1400 470 1660 560 L1660 720" fill="#F4D8B0" strokeWidth={9} />
        <ellipse cx={1400} cy={560} rx={260} ry={80} fill="#FFF4DC" strokeWidth={9} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M1400 560 L${1400 + 260 * Math.cos(k * 1.57 + 0.4)} ${560 + 80 * Math.sin(k * 1.57 + 0.4)}`} strokeWidth={6} />)}
      </g>
      <P id="shop-mini" x={1400} y={440} s={160} />
      {/* # one slice lifted out as a share */}
      <g transform="rotate(-10 1760 520)"><rect x={1660} y={460} width={200} height={110} rx={8} fill="#F4ECD4" stroke={INK} strokeWidth={7} />{T(1760, 530, '1 SHARE', 44, '#5A4420')}</g>
      <Person who="investorF" pose="present" face="smiling" x={1100} y={1000} head={58} main={false} />
      {[['buyer', 1580], ['investor', 1720]].map(([w, x], k) => <Person key={k} who={String(w)} pose="holdUp" face="smiling" x={Number(x)} y={1000} head={50} main={false} flip
        hold={(h) => <g><path d={`M${h.x} ${h.y} L${h.x} ${h.y - 50}`} stroke={INK} strokeWidth={6} /><circle cx={h.x} cy={h.y - 80} r={30} fill="#FFE04A" stroke={INK} strokeWidth={5} /></g>} />)}
      <Stamp x={1440} y={240} t="20-YR STRETCHES LOST: 0 OF 79" size={46} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="sky-white" lines={[{ t: 'A STOCK IS', size: 230 }, { t: 'A SLICE', size: 260 }]} x={500} y={300} />
  </g>
))

export const LONG1117E: V2[] = [...CARCOST, ...AISTACK, ...BORROW, ...FEE1, ...GIFT, ...BUYBACK, ...TESLA2, ...SPOT, ...BANKV, ...STOCK]
