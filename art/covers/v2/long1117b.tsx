// ============================================================
// COVERS — packaged LONG videos, batch L2 (owner 2026-11-17: "draw new cover for every packaged video").
// Same rules as long1117a.tsx.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Coin, Bill, P, Crash, INK, type V2 } from './kit'
import { Flying } from './scene'
import { L3, Art, H, Person } from './long1116'

const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>
const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-400} y={y} width={2720} height={400} fill={c} stroke={INK} strokeWidth={8} />

// ============================================================ M1 — Gyms make money from people who never go
// # facts: 20.8M members / 2,896 clubs ≈ 7,000+ per club; most clubs hold ~300 at once.
const GYMS = L3('Gyms Make Money From People Who Never Go', 'gm2', 'A small purple-and-yellow gym with a door sign ROOM FOR 300, while an endless river of membership cards pours past it tagged 7,000+ MEMBERS PER CLUB; inside, only a couple of people work out: "7,000 MEMBERS. ROOM FOR 300."', ({ c }) => (
  <g>
    <Bg c={c} id="gm2" top="#6A2A9A" bottom="#140628" rays={{ x: 1440, y: 500, color: '#FFE04A', o: 0.14 }} vig={0.4} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#1A0A30">
      <Floor y={1000} c="#1A0A30" />
      {/* # the gym */}
      <g stroke={INK} strokeLinejoin="round">
        <rect x={1300} y={460} width={440} height={540} fill="#4A1A7A" strokeWidth={10} />
        <rect x={1280} y={400} width={480} height={80} fill="#FFD21F" strokeWidth={9} />
        <rect x={1340} y={540} width={360} height={300} fill="#BFE4FF" fillOpacity={0.45} strokeWidth={7} />
        <rect x={1440} y={860} width={160} height={140} fill="#2A0A4A" strokeWidth={7} />
      </g>
      {T(1520, 458, 'GYM', 64, '#4A1A7A')}
      <Sign x={1520} y={920} w={250} h={52} bg="#FFFFFF" t="ROOM FOR 300" fg="#4A1A7A" size={36} />
      <Person who="worker" pose="runA" face="smiling" x={1460} y={820} head={40} main={false} />
      {/* # the river of membership cards */}
      {Array.from({ length: 22 }, (_, k) => { const x = 980 + (k % 8) * 40 + Math.floor(k / 8) * 20, y = 240 + k * 34
        return <rect key={k} x={x} y={y} width={120} height={72} rx={8} fill={k % 2 ? '#FFD21F' : '#E8D8FF'} stroke={INK} strokeWidth={5} transform={`rotate(${(k * 23) % 40 - 20} ${x + 60} ${y + 36})`} /> })}
      <Stamp x={1700} y={260} t="7,000+ MEMBERS PER CLUB" size={46} fill="#FFFFFF" ring={INK} r={-4} />
    </Art>
    <H c={c} p="white-lime" lines={[{ t: '7,000 MEMBERS.', size: 150 }, { t: 'ROOM FOR 300.', size: 160 }]} x={500} y={300} />
  </g>
))

// ============================================================ M2 — How AI data centers ended up on your power bill
const POWERBILL = L3('How AI Data Centers Ended Up on Your Power Bill', 'pb1', 'Night street: a glowing AI data center sucks power through thick cables, while next door a family house gets a giant electricity bill sliding out its mailbox; a stamp says STANDBY PRICE x9.3: "YOUR BILL PAYS FOR AI."', ({ c }) => (
  <g>
    <Bg c={c} id="pb1" top="#24285A" bottom="#060818" rays={{ x: 1600, y: 400, color: '#C2FF3D', o: 0.12 }} vig={0.4} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#0A0C20">
      <Floor y={1000} c="#0A0C20" />
      {/* # power lines + pylon */}
      <path d="M980 300 L1880 300" stroke={INK} strokeWidth={6} /><path d="M980 340 L1880 340" stroke={INK} strokeWidth={6} />
      {/* # the data center */}
      <g stroke={INK} strokeLinejoin="round">
        <rect x={1480} y={420} width={400} height={580} rx={12} fill="#1E2840" strokeWidth={10} />
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={1510 + (k % 3) * 120} y={470 + Math.floor(k / 3) * 120} width={100} height={90} rx={6} fill="#0A1020" strokeWidth={5} />)}
        {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={1530 + (k % 6) * 58} cy={492 + Math.floor(k / 6) * 120} r={7} fill={k % 3 ? '#C2FF3D' : '#7FE8FF'} stroke="none" />)}
      </g>
      <Glow id="pb1g" x={1680} y={700} r={320} color="#C2FF3D" opacity={0.3} />
      <rect x={1500} y={930} width={360} height={56} rx={10} fill="#C2FF3D" stroke={INK} strokeWidth={6} />{T(1680, 972, 'AI DATA CENTER', 44, '#0A1020')}
      
      <path d="M1600 300 L1600 420 M1760 300 L1760 420" stroke={INK} strokeWidth={22} /><P id="lightning" x={1680} y={350} s={80} />
      <rect x={1500} y={430} width={360} height={0} />
      <rect x={1520} y={1010} width={320} height={0} />
      {/* # the family house + the giant bill */}
      <P id="house" x={1160} y={760} s={380} />
      <g transform="rotate(-8 1180 900)" strokeLinejoin="round"><rect x={1040} y={830} width={300} height={170} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        {T(1190, 880, 'POWER BILL', 44, '#1E2A44')}{T(1190, 960, '+$$$', 80, '#E0242A')}</g>
      <Stamp x={1340} y={560} t="STANDBY PRICE x9.3" size={48} fill="#FFFFFF" ring={INK} r={-6} />
    </Art>
    <H c={c} p="white-orange" lines={[{ t: 'YOUR BILL', size: 230 }, { t: 'PAYS FOR AI', size: 210 }]} x={500} y={300} />
  </g>
))

// ============================================================ M3 — How billionaires use trusts to skip the estate tax
const TRUSTS = L3('How Billionaires Use Trusts to Skip the Estate Tax', 'tr1', 'A billionaire in a tuxedo slides a mountain of stock certificates into a glowing vault labelled TRUST; it comes out the other side to his smiling heirs, while the tax collector at the side holds an empty bucket marked $0: "THE TRUST TRICK."', ({ c }) => (
  <g>
    <Bg c={c} id="tr1" top="#14583E" bottom="#03180F" spot={{ x: 1440, o: 0.32 }} vig={0.4} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#062A1C">
      <Floor y={1000} c="#062A1C" />
      <P id="vault-door" x={1440} y={640} s={360} />
      <Sign x={1440} y={400} w={240} h={70} bg="#FFE04A" t="TRUST" fg="#14583E" size={60} />
      {/* # stocks going in, coming out to the heirs */}
      {[[1120, 760, -8], [1150, 700, 6], [1110, 640, -4]].map(([x, y, r], k) => <g key={k} transform={`rotate(${r} ${x} ${y})`}><rect x={Number(x) - 90} y={Number(y) - 30} width={180} height={60} rx={6} fill="#F4ECD4" stroke={INK} strokeWidth={6} />{T(Number(x), Number(y) + 12, 'STOCK', 36, '#5A4420')}</g>)}
      <Flying pts={[[1680, 560, 14], [1740, 640, -10], [1640, 680, 20]]} s={0.55} />
      <Person who="investor" pose="push" face="smug" x={1040} y={1000} head={70} main={false} />
      <Person who="investorF" pose="celebrate" face="smiling" x={1780} y={1000} head={62} main={false} flip />
      {/* # the tax collector with the empty bucket */}
      <Person who="worker" pose="shrug" face="worried" x={1440} y={1000} head={56} main={false} />
      <Sign x={1440} y={880} w={150} h={52} bg="#FFFFFF" t="TAX: $0" fg="#B3261E" size={40} />
      <Stamp x={1720} y={300} t="$2.8B TAX AVOIDED" size={46} fill="#FFFFFF" ring={INK} r={6} />
    </Art>
    <H c={c} p="white-pink" lines={[{ t: 'THE TRUST', size: 230 }, { t: 'TRICK', size: 260 }]} x={500} y={300} />
  </g>
))

// ============================================================ M4 — How bonds actually work
const BONDS = L3('How Bonds Actually Work', 'bo1', 'A giant seesaw: on one end a heavy RATES weight crashes down, on the other a bond certificate with our hero on it flies up and loses value; a stamp says 10-YEAR BONDS -17.8% IN 2022: "SAFE? NOT FROM RATES."', ({ c }) => (
  <g>
    <Bg c={c} id="bo1" top="#2E5A9A" bottom="#081830" rays={{ x: 1440, y: 500, color: '#FFFFFF', o: 0.12 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#0A1A34">
      <Floor y={1000} c="#0A1A34" />
      {/* # the seesaw */}
      <path d="M1380 1000 L1440 860 L1500 1000 Z" fill="#9AA6B8" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <g transform="rotate(16 1440 860)"><rect x={1000} y={844} width={880} height={32} rx={10} fill="#C8955A" stroke={INK} strokeWidth={9} /></g>
      {/* # the RATES weight (down, right) */}
      <g strokeLinejoin="round" stroke={INK}><path d="M1680 820 L1840 820 L1870 1000 L1650 1000 Z" fill="#3A3F4A" strokeWidth={9} /><rect x={1730} y={780} width={60} height={44} rx={10} fill="#3A3F4A" strokeWidth={8} /></g>
      {T(1760, 940, 'RATES ↑', 60, '#FFFFFF')}
      {/* # the bond (up, left) with our hero */}
      <g transform="rotate(16 1120 720)" strokeLinejoin="round"><rect x={1000} y={690} width={260} height={130} rx={8} fill="#F4ECD4" stroke={INK} strokeWidth={8} />{T(1130, 770, 'BOND', 60, '#5A4420')}</g>
      <Person pose="shock" face="shocked" x={1110} y={690} head={60} />
      <Crash pts={[[1040, 380], [1160, 420], [1240, 560], [1300, 600]]} />
      <Stamp x={1640} y={400} t="10-YR BONDS -17.8% (2022)" size={44} fill="#FFFFFF" ring={INK} r={-4} />
    </Art>
    <H c={c} p="white-redring" lines={[{ t: 'SAFE?', size: 260 }, { t: 'NOT FROM RATES', size: 160 }]} x={500} y={300} />
  </g>
))

// ============================================================ M5 — How casinos win even when you win
const CASINO = L3('How Casinos Win Even When You Win', 'cn1', 'A giant roulette wheel on green felt: our hero cheers with a winning stack of chips, but behind him a long chute drains chips round and round into a gold vault marked THE HOUSE; a stamp says 5¢ EDGE, EVERY SPIN: "YOU WIN. THEY STILL WIN."', ({ c }) => (
  <g>
    <Bg c={c} id="cn1" top="#147A3A" bottom="#032010" spot={{ x: 1440, o: 0.3 }} vig={0.45} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#04220E">
      <Floor y={1000} c="#04220E" />
      {/* # the roulette wheel */}
      <g transform="translate(1460 560)">
        <circle r={300} fill="#5A2A10" stroke={INK} strokeWidth={12} />
        {Array.from({ length: 36 }, (_, k) => <path key={k} d={`M0 0 L${260 * Math.cos((k * 10 - 90) * Math.PI / 180)} ${260 * Math.sin((k * 10 - 90) * Math.PI / 180)} A260 260 0 0 1 ${260 * Math.cos(((k + 1) * 10 - 90) * Math.PI / 180)} ${260 * Math.sin(((k + 1) * 10 - 90) * Math.PI / 180)} Z`} fill={k === 0 ? '#1E8A3A' : k % 2 ? '#C8102E' : '#111111'} stroke={INK} strokeWidth={2} />)}
        <circle r={150} fill="#C8955A" stroke={INK} strokeWidth={8} /><circle r={40} fill="#E8C04A" stroke={INK} strokeWidth={6} />
        <circle cx={210} cy={-120} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      </g>
      {/* # the chute draining chips to the house */}
      <path d="M1180 900 Q1460 980 1760 900" fill="none" stroke="#C9A23A" strokeWidth={40} />
      {[1260, 1360, 1480, 1600, 1700].map((x, k) => <circle key={x} cx={x} cy={930 - Math.abs(k - 2) * 10} r={22} fill={k % 2 ? '#E0242A' : '#3A7AD8'} stroke={INK} strokeWidth={5} />)}
      <P id="vault-door" x={1800} y={860} s={200} />
      <Sign x={1800} y={720} w={220} h={56} bg="#FFE04A" t="THE HOUSE" fg="#111111" size={42} />
      <Stamp x={1460} y={210} t="5¢ EDGE, EVERY SPIN" size={52} fill="#FFFFFF" ring={INK} r={-3} />
      <Person pose="celebrate" face="smiling" x={1060} y={1000} head={70} />
      {[0, 1, 2].map((k) => <circle key={k} cx={1100} cy={760 - k * 16} r={24} fill="#E0242A" stroke={INK} strokeWidth={5} />)}
    </Art>
    <H c={c} p="red-yellow" lines={[{ t: 'YOU WIN.', size: 230 }, { t: 'THEY STILL WIN.', size: 170 }]} x={500} y={300} />
  </g>
))

// ============================================================ M6 — How credit scores actually work
const gauge = (x: number, y: number, v: string, col: string, a: number) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
  <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke={INK} strokeWidth={34} /><path d="M-120 0 A120 120 0 0 1 -40 -113" fill="none" stroke="#E0242A" strokeWidth={22} />
  <path d="M-40 -113 A120 120 0 0 1 40 -113" fill="none" stroke="#FFD21F" strokeWidth={22} /><path d="M40 -113 A120 120 0 0 1 120 0" fill="none" stroke="#3DDC84" strokeWidth={22} />
  <path d={`M0 0 L${100 * Math.cos(a * Math.PI / 180)} ${-100 * Math.sin(a * Math.PI / 180)}`} stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle r={14} fill={INK} />
  {T(0, 70, v, 70, col)}</g>
const CREDIT = L3('How Credit Scores Actually Work', 'cr1', 'Two identical houses side by side, each with a credit-score gauge: 760 green and 620 red; the 620 house carries a far heavier price tag of mortgage interest; a stamp says +$60,980 INTEREST: "ONE NUMBER. $60,980 MORE."', ({ c }) => (
  <g>
    <Bg c={c} id="cr1" top="#0E6A7A" bottom="#022026" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#042A30">
      <Floor y={1000} c="#042A30" />
      <P id="house" x={1200} y={740} s={380} /><P id="house" x={1680} y={740} s={380} />
      {gauge(1200, 380, '760', '#3DDC84', 30)}{gauge(1680, 380, '620', '#FF3B30', 150)}
      <g transform="rotate(-6 1200 960)"><rect x={1080} y={920} width={240} height={70} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{T(1200, 972, '$345K INTEREST', 36, '#1E5A2A')}</g>
      <g transform="rotate(6 1680 960)"><rect x={1540} y={910} width={280} height={86} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{T(1680, 970, '$406K INTEREST', 44, '#B3261E')}</g>
      <Stamp x={1440} y={200} t="SAME LOAN: +$60,980" size={52} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="white-gold" lines={[{ t: 'ONE NUMBER.', size: 210 }, { t: '$60,980 MORE.', size: 190 }]} x={500} y={300} />
  </g>
))

// ============================================================ M7 — How Google makes money from your searches
const GOOGLE = L3('How Google Makes Money From Your Searches', 'go1', 'A giant Google search bar becomes an auction podium: three business owners raise bid paddles for one glowing cursor labelled YOUR CLICK; a stamp says $615M A DAY: "EVERY SEARCH IS AN AUCTION."', ({ c }) => (
  <g>
    <Bg c={c} id="go1" top="#22304E" bottom="#080C18" spot={{ x: 1440, o: 0.3 }} vig={0.4} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#0E1424">
      <Floor y={1000} c="#0E1424" />
      {/* # the search bar podium */}
      <g strokeLinejoin="round" stroke={INK}><rect x={1040} y={260} width={800} height={130} rx={65} fill="#FFFFFF" strokeWidth={10} />
        <circle cx={1110} cy={325} r={30} fill="none" strokeWidth={8} /><path d="M1132 347 L1156 371" strokeWidth={8} /></g>
      <text x={1460} y={350} textAnchor="middle" style={{ font: '400 96px "Bebas Neue"', letterSpacing: 2 }}>
        <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">O</tspan><tspan fill="#FBBC05">O</tspan><tspan fill="#4285F4">G</tspan><tspan fill="#34A853">L</tspan><tspan fill="#EA4335">E</tspan></text>
      {/* # the one click being auctioned */}
      <Glow id="go1g" x={1460} y={530} r={140} color="#FFE04A" opacity={0.7} />
      <path d="M1440 470 L1440 590 L1470 562 L1494 610 L1512 600 L1488 554 L1528 552 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {T(1460, 446, 'YOUR CLICK', 50, '#FFE04A')}
      {/* # bidders */}
      {[['investor', 1140, '$2'], ['owner', 1460, '$5'], ['investorF', 1780, '$9']].map(([w, x, b], k) => <g key={k}>
        <Person who={String(w)} pose="holdUp" face="angry" x={Number(x)} y={1000} head={60} main={false} flip={k === 2}
          hold={(h) => <g><path d={`M${h.x} ${h.y} L${h.x} ${h.y - 70}`} stroke={INK} strokeWidth={8} /><circle cx={h.x} cy={h.y - 110} r={42} fill="#FFE04A" stroke={INK} strokeWidth={6} />{T(h.x, h.y - 94, String(b), 48, '#111111')}</g>} />
      </g>)}
      <Stamp x={1760} y={180} t="$615M A DAY" size={56} fill="#FFFFFF" ring={INK} r={5} />
    </Art>
    <H c={c} p="white-cyan" lines={[{ t: 'EVERY SEARCH', size: 190 }, { t: 'IS AN AUCTION', size: 190 }]} x={500} y={300} />
  </g>
))

// ============================================================ M8 — How inflation actually works (deep dive)
const INFL = L3('How Inflation Actually Works The Deep Dive', 'in2', 'A $100 bill melts like an ice cream in the sun, dripping coins, next to a shopping basket whose price tag reads 2000: $100 → TODAY: $199.61: "$100 THEN. $200 NOW."', ({ c }) => (
  <g>
    <Bg c={c} id="in2" top="#E0782A" bottom="#4A1606" rays={{ x: 1700, y: 200, color: '#FFF4C8', o: 0.22 }} vig={0.3} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#3A1206">
      <Glow id="in2s" x={1760} y={190} r={180} color="#FFF4C8" opacity={0.8} /><circle cx={1760} cy={190} r={80} fill="#FFE04A" stroke={INK} strokeWidth={6} />
      <Floor y={1000} c="#3A1206" />
      {/* # the melting $100 bill */}
      <g strokeLinejoin="round" stroke={INK}>
        <path d="M1020 420 L1360 420 L1360 640 Q1340 700 1320 640 Q1300 760 1270 650 Q1240 820 1210 660 Q1180 720 1150 650 Q1110 780 1080 650 Q1050 700 1020 640 Z" fill="#7CCB7A" strokeWidth={9} />
        <ellipse cx={1190} cy={530} rx={60} ry={70} fill="#B8E6B0" strokeWidth={5} />
      </g>
      {T(1080, 490, '100', 60, '#1E5A2A')}{T(1300, 490, '100', 60, '#1E5A2A')}
      <ellipse cx={1200} cy={990} rx={200} ry={22} fill="#5FAF5A" stroke={INK} strokeWidth={6} />
      {[[1140, 900], [1260, 940], [1200, 820]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={20} />)}
      {/* # the shopping basket + price tag */}
      <P id="grocery-basket" x={1620} y={820} s={320} />
      <g transform="rotate(8 1640 560)" strokeLinejoin="round"><path d="M1500 480 L1760 480 L1800 560 L1760 640 L1500 640 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        {T(1630, 545, '2000: $100', 52, '#6A6A6A')}{T(1630, 615, 'NOW: $199.61', 56, '#E0242A')}</g>
      <Person pose="shock" face="shocked" x={1420} y={1000} head={66} />
    </Art>
    <H c={c} p="white-lilac" lines={[{ t: '$100 THEN.', size: 220 }, { t: '$200 NOW.', size: 230 }]} x={500} y={300} />
  </g>
))

export const LONG1117B: V2[] = [...GYMS, ...POWERBILL, ...TRUSTS, ...BONDS, ...CASINO, ...CREDIT, ...GOOGLE, ...INFL]
