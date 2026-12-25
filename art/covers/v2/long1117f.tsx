// ============================================================
// COVERS — packaged LONG videos, batch L6 (last batch) (owner 2026-11-17: "draw new cover for every packaged video").
// Same rules as long1117a.tsx.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Coin, Bill, P, Crash, INK, type V2 } from './kit'
import { Flying } from './scene'
import { L3, Art, H, Person } from './long1116'
import { Famous } from './famous'

const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>
const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-400} y={y} width={2720} height={400} fill={c} stroke={INK} strokeWidth={8} />

// ============================================================ Q1 — Why every app now wants a monthly subscription
const SUBS = L3('Why Every App Now Wants a Monthly Subscription', 'sb2', 'An old boxed software package under a museum glass dome tagged $2,599 ONCE, next to a phone with a running meter that keeps ticking $49.99 EVERY MONTH as calendar pages fly off; a stamp says ADOBE REVENUE ~5x: "PAY ONCE? NOT ANYMORE."', ({ c }) => (
  <g>
    <Bg c={c} id="sb2" top="#B0203E" bottom="#2A040E" rays={{ x: 1440, y: 500, color: '#FFE0E8', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#2A040E">
      <Floor y={1000} c="#2A040E" />
      {/* # the old box under glass */}
      <g strokeLinejoin="round" stroke={INK}>
        <rect x={1040} y={880} width={300} height={120} fill="#5A5A6A" strokeWidth={8} />
        <rect x={1080} y={600} width={220} height={280} rx={6} fill="#3A86D8" strokeWidth={8} />
        <path d="M1040 880 L1040 560 Q1190 440 1340 560 L1340 880" fill="#BFE4FF" fillOpacity={0.25} strokeWidth={6} />
      </g>
      {T(1190, 720, 'SOFTWARE', 44, '#FFFFFF')}{T(1190, 780, 'BOX', 44, '#FFFFFF')}
      <Sign x={1190} y={940} w={220} h={56} bg="#FFFFFF" t="$2,599 ONCE" fg="#2A040E" size={42} />
      {/* # the phone with the ticking meter */}
      <g transform="rotate(6 1650 640)" strokeLinejoin="round" stroke={INK}>
        <rect x={1540} y={420} width={220} height={440} rx={34} fill="#1A1A1A" strokeWidth={9} />
        <rect x={1556} y={450} width={188} height={380} rx={20} fill="#F4F6FA" strokeWidth={4} />
      </g>
      {T(1655, 600, 'EVERY', 52, '#B0203E', 6)}{T(1655, 660, 'MONTH', 52, '#B0203E', 6)}{T(1650, 760, '$49.99', 66, '#111111', 6)}
      <Stamp x={1440} y={230} t="ADOBE REVENUE ~5x" size={52} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="white-gold" lines={[{ t: 'PAY ONCE?', size: 240 }, { t: 'NOT ANYMORE.', size: 200 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q2 — Why Warren Buffett buys when everyone is scared
const BUFFSCARED = L3('Why Warren Buffett Buys When Everyone Is Scared', 'bs2', 'A red crashing chart; a crowd of investors runs away screaming, while Warren Buffett (approved drawing) calmly walks the other way toward a giant SALE sign, money bag in hand; a stamp says GOLDMAN 2008: 10% A YEAR: "THEY RUN. HE BUYS."', ({ c }) => (
  <g>
    <Bg c={c} id="bs2" top="#7A1A14" bottom="#1A0404" grid="#FF8A7A" vig={0.4} />
    <Art c={c} box={[960, 130, 1880, 1040]} floor="#200606">
      <Floor y={1000} c="#200606" />
      <Crash pts={[[1000, 200], [1180, 280], [1300, 240], [1460, 480], [1600, 430], [1800, 620]]} />
      {[['investor', 1080, 'runA'], ['investorF', 1200, 'runB'], ['owner', 1320, 'runA']].map(([w, x, p], k) => <Person key={k} who={String(w)} pose={p as any} face="shocked" x={Number(x)} y={1000} head={52} main={false} />)}
      <Sign x={1760} y={420} w={220} h={90} bg="#FFE04A" t="SALE" fg="#B3261E" size={80} r={6} />
      <Famous who="buffett" x={1620} y={900} s={0.34} cue={false} />
      <P id="money-bag" x={1800} y={900} s={140} />
      <Stamp x={1500} y={740} t="GOLDMAN 2008: 10% A YEAR" size={42} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="white-orange" lines={[{ t: 'THEY RUN.', size: 240 }, { t: 'HE BUYS.', size: 250 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q3 — Why a higher salary can still leave you broke
const SALARY = L3('Why a Higher Salary Can Still Leave You Broke', 'hs2', 'Our hero holds up a much bigger paycheck, but a conveyor belt behind him carries a bigger car, a bigger house and stacks of monthly bills straight into the same small gap, so his wallet stays empty; a stamp says SPENDING RISES TOO: "BIGGER PAY. SAME BROKE."', ({ c }) => (
  <g>
    <Bg c={c} id="hs2" top="#127080" bottom="#02202A" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#04282E">
      <Floor y={1000} c="#04282E" />
      {/* # the conveyor of new spending */}
      <rect x={1240} y={760} width={640} height={50} rx={25} fill="#3A3F4A" stroke={INK} strokeWidth={8} />
      {[1290, 1450, 1610, 1770, 1830].map((x) => <circle key={x} cx={x} cy={785} r={18} fill="#9AA6B8" stroke={INK} strokeWidth={5} />)}
      <P id="car" x={1360} y={690} s={160} /><P id="house" x={1560} y={660} s={190} />
      {[0, 1, 2].map((k) => <g key={k} transform={`rotate(${k * 8 - 8} ${1760} ${700 - k * 30})`}><rect x={1710} y={670 - k * 30} width={110} height={70} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} />{T(1765, 714 - k * 30, 'BILL', 30, '#B3261E')}</g>)}
      <Sign x={1560} y={880} w={340} h={56} bg="#FFE04A" t="SPENDING RISES TOO" fg="#04282E" size={38} />
      {/* # our hero with the bigger paycheck and an empty wallet */}
      <Person pose="holdUp" face="worried" x={1080} y={1000} head={62} hold={(h) => <g transform={`rotate(-8 ${h.x} ${h.y})`}><rect x={h.x - 120} y={h.y - 110} width={240} height={110} rx={8} fill="#FFF8E6" stroke={INK} strokeWidth={6} />{T(h.x, h.y - 60, 'RAISE!', 44, '#1E5A2A')}{T(h.x, h.y - 18, '+$$$', 36, '#1E5A2A')}</g>} />
      <P id="wallet" x={1180} y={940} s={110} />{T(1180, 1050, 'STILL EMPTY', 34, '#FFE7A0')}
    </Art>
    <H c={c} p="white-pink" lines={[{ t: 'BIGGER PAY.', size: 220 }, { t: 'SAME BROKE.', size: 220 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q4 — You're already paying for AI, even if you never use it
const PAYAI = L3("You're Already Paying for AI, Even If You Never Use It", 'pa2', 'A yearly software bill with a bright sticker slapped on: +$30 A YEAR FOR AI (+43%); a little robot sneaks a coin out of our hero\'s wallet while he shrugs, saying he never even uses it: "YOU PAY FOR AI ANYWAY."', ({ c }) => (
  <g>
    <Bg c={c} id="pa2" top="#24409A" bottom="#081230" rays={{ x: 1440, y: 500, color: '#E8FF7A', o: 0.12 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#0A1638">
      <Floor y={1000} c="#0A1638" />
      {/* # the bill */}
      <g transform="rotate(-6 1420 560)" strokeLinejoin="round"><rect x={1240} y={300} width={360} height={500} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
        {T(1420, 380, 'YEARLY PLAN', 52, '#1E2A44')}{[440, 500, 560].map((y) => <rect key={y} x={1280} y={y} width={280} height={18} rx={4} fill="#C9CED6" />)}
        {T(1420, 720, '$99.99', 90, '#1E2A44')}</g>
      <g transform="rotate(10 1560 620)"><circle cx={1560} cy={620} r={110} fill="#C2FF3D" stroke={INK} strokeWidth={8} />{T(1560, 610, '+$30', 64, '#0A1638', 10)}{T(1560, 660, 'FOR AI', 38, '#0A1638', 10)}</g>
      {/* # the robot sneaking a coin from the wallet */}
      <P id="robot-head" x={1760} y={850} s={140} />
      <P id="wallet" x={1640} y={940} s={110} /><Coin x={1710} y={900} r={22} />
      <Person pose="shrug" face="thinking" x={1080} y={1000} head={62} />
      <Stamp x={1420} y={900} t="+43%" size={70} fill="#FFFFFF" ring={INK} r={-4} />
    </Art>
    <H c={c} p="white-lime" lines={[{ t: 'YOU PAY', size: 250 }, { t: 'FOR AI ANYWAY', size: 190 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q5 — Your cheap Uber rides were paid for by investors
const UBER = L3('Your Cheap Uber Rides Were Paid For by Investors', 'ub2', 'Our hero rides happily in the back of a cheap black ride-share car, while behind it a team of investors in suits pushes the car along, throwing money bags into it; a stamp says 2019: -$1.25 EVERY TRIP: "INVESTORS PAID YOUR RIDE."', ({ c }) => (
  <g>
    <Bg c={c} id="ub2" top="#2A2A2A" bottom="#060606" rays={{ x: 1440, y: 500, color: '#FFFFFF', o: 0.1 }} vig={0.45} />
    <Art c={c} box={[960, 200, 1880, 1040]} floor="#0E0E0E">
      <Floor y={1000} c="#0E0E0E" />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={980 + k * 200} y={1040} width={110} height={14} rx={7} fill="#FFFFFF" opacity={0.6} />)}
      {/* # the car */}
      <g strokeLinejoin="round" stroke={INK}>
        <path d="M1140 900 L1140 820 Q1150 770 1220 760 L1320 750 Q1380 680 1480 680 L1600 680 Q1660 690 1700 760 L1760 770 L1760 900 Z" fill="#111111" strokeWidth={10} />
        <path d="M1360 750 Q1400 700 1480 700 L1540 700 L1540 750 Z M1560 700 L1600 700 Q1640 708 1670 750 L1560 750 Z" fill="#BFE4FF" strokeWidth={6} />
        {[1240, 1660].map((x) => <g key={x}><circle cx={x} cy={910} r={46} fill="#2A2F3A" strokeWidth={8} /><circle cx={x} cy={910} r={18} fill="#C9CED6" strokeWidth={5} /></g>)}
      </g>
      <Sign x={1450} y={830} w={150} h={46} bg="#FFFFFF" t="$ CHEAP" fg="#111111" size={34} />
      <g stroke={INK} strokeWidth={4}><circle cx={1500} cy={728} r={20} fill="#F0C8A8" /><path d="M1480 722 Q1500 696 1520 722 Z" fill="#2A1E16" /></g>
      {/* # investors pushing + throwing money */}
      {[1020, 1080].map((x, k) => <Person key={k} who={k ? 'investorF' : 'investor'} pose="push" face="worried" x={x} y={1000} head={54} main={false} />)}
      <P id="money-bag" x={1180} y={620} s={110} r={-20} /><P id="money-bag" x={1300} y={560} s={100} r={14} />
      <Stamp x={1500} y={300} t="2019: -$1.25 EVERY TRIP" size={52} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="red-yellow" lines={[{ t: 'INVESTORS PAID', size: 190 }, { t: 'YOUR RIDE', size: 230 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q6 — Your crypto dollar earns interest. Just not for you.
const STABLE = L3('Your Crypto Dollar Earns Interest. Just Not for You.', 'st2', 'Our hero holds a shiny $1 crypto coin, while a glowing pipe behind it carries the real dollar into a columned US TREASURY building that pours interest coins into the coin company\'s vault; a stamp says TETHER 2025 PROFIT: $10B+: "YOUR $1 EARNS. NOT FOR YOU."', ({ c }) => (
  <g>
    <Bg c={c} id="st2" top="#0E5A4A" bottom="#021A14" rays={{ x: 1500, y: 400, color: '#BFFFE8', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#04241C">
      <Floor y={1000} c="#04241C" />
      <P id="bank" x={1560} y={460} s={320} />
      {T(1560, 600, 'US TREASURY', 44, '#FFFFFF')}
      <path d="M1180 720 Q1300 520 1440 520" fill="none" stroke="#3DFFB0" strokeWidth={16} strokeDasharray="30 18" />
      {/* # interest coins pouring into the issuer's vault */}
      {[[1680, 640], [1720, 700], [1760, 760]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={24} />)}
      <P id="vault-door" x={1780} y={880} s={200} />
      <Sign x={1780} y={740} w={210} h={50} bg="#FFFFFF" t="THE ISSUER" fg="#04241C" size={38} />
      <Person pose="holdUp" face="smiling" x={1100} y={1000} head={64} hold={(h) => <g><circle cx={h.x} cy={h.y - 50} r={60} fill="#26A17B" stroke={INK} strokeWidth={8} />{T(h.x, h.y - 30, '$1', 60, '#FFFFFF')}</g>} />
      <Stamp x={1500} y={230} t="TETHER 2025 PROFIT: $10B+" size={48} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="white-coral" lines={[{ t: 'YOUR $1 EARNS.', size: 180 }, { t: 'NOT FOR YOU.', size: 200 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q7 — Your free stock app gets paid every time you trade
const STOCKAPP = L3('Your Free Stock App Gets Paid Every Time You Trade', 'sa2', 'A phone shows a trading app with a big FREE TRADES button; our hero taps it, and behind the phone a trading-firm hand slips a coin to the app for every order; a stamp says ROBINHOOD 2025: $2.6B: "FREE TRADES? THEY GET PAID."', ({ c }) => (
  <g>
    <Bg c={c} id="sa2" top="#1A2A50" bottom="#060A18" rays={{ x: 1440, y: 500, color: '#3DFFB0', o: 0.12 }} vig={0.4} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#0A1020">
      <Floor y={1000} c="#0A1020" />
      <g strokeLinejoin="round" stroke={INK}>
        <rect x={1320} y={280} width={280} height={560} rx={40} fill="#1A1A1A" strokeWidth={10} />
        <rect x={1340} y={316} width={240} height={488} rx={24} fill="#F4F6FA" strokeWidth={4} />
        <path d="M1360 520 L1420 470 L1460 500 L1560 400" fill="none" stroke="#3DDC84" strokeWidth={12} />
        <rect x={1360} y={660} width={200} height={80} rx={40} fill="#3DDC84" strokeWidth={6} />
      </g>
      {T(1460, 714, 'FREE TRADES', 40, '#06240F')}
      {/* # the trading firm's hand paying the app */}
      <g strokeLinejoin="round" stroke={INK}><path d="M1880 560 L1700 560 Q1640 580 1650 620 Q1660 650 1700 650 L1880 650 Z" fill="#F0C8A8" strokeWidth={7} /><rect x={1760} y={540} width={140} height={130} fill="#1E2A44" strokeWidth={7} /></g>
      <Coin x={1640} y={600} r={28} t="¢" />
      <Sign x={1780} y={480} w={220} h={50} bg="#FFFFFF" t="TRADING FIRM" fg="#1E2A44" size={36} />
      <Person pose="phone" face="smiling" x={1080} y={1000} head={62} />
      <Stamp x={1460} y={930} t="ROBINHOOD 2025: $2.6B" size={50} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="white-cyan" lines={[{ t: 'FREE TRADES?', size: 210 }, { t: 'THEY GET PAID.', size: 190 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q8 — Your index fund is less diversified than you think (long)
const INDEXL = L3('Your Index Fund Is Less Diversified Than You Think', 'id2', 'A giant pie of 500 companies: one huge golden slice holds ten big brand names (NVIDIA, APPLE, GOOGLE, MICROSOFT, AMAZON...) and fills 38% of the pie, while the other 490 companies share the rest in thin slivers: "500 STOCKS? 10 = 38%."', ({ c }) => (
  <g>
    <Bg c={c} id="id2" top="#2066A0" bottom="#061C34" rays={{ x: 1440, y: 540, color: '#FFE7A0', o: 0.16 }} vig={0.35} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#082038">
      <Floor y={1000} c="#082038" />
      <g transform="translate(1420 560)" strokeLinejoin="round">
        <circle r={380} fill="#9AB8D8" stroke={INK} strokeWidth={10} />
        {Array.from({ length: 40 }, (_, k) => { const a = 0.38 * 2 * Math.PI + k * (0.62 * 2 * Math.PI / 40); return <path key={k} d={`M0 0 L${380 * Math.sin(a)} ${-380 * Math.cos(a)}`} stroke="#6A8AB0" strokeWidth={3} /> })}
        <path d={`M0 0 L0 -380 A380 380 0 0 1 ${380 * Math.sin(0.38 * 2 * Math.PI)} ${-380 * Math.cos(0.38 * 2 * Math.PI)} Z`} fill="#F2B632" stroke={INK} strokeWidth={9} transform="translate(30 -20)" />
        {['NVIDIA', 'APPLE', 'GOOGLE', 'MICROSOFT', 'AMAZON'].map((t, k) => T(150 + (k % 2) * 40, -250 + k * 56, t, 40 + (k === 0 ? 14 : 0), '#5A3A0A'))}
        {T(-150, 120, '490 OTHERS', 54, '#1E2A44')}
      </g>
      <Stamp x={1700} y={190} t="TOP 10 = 38%" size={66} fill="#FFFFFF" ring={INK} r={6} />
    </Art>
    <H c={c} p="cream-red" lines={[{ t: '500 STOCKS?', size: 220 }, { t: '10 = 38%', size: 250 }]} x={500} y={300} />
  </g>
))

// ============================================================ Q9 — Your snacks are shrinking
const SNACK = L3("Your Snacks Are Shrinking. Here's What It Really Costs You.", 'sn2', 'A triangle chocolate bar on a shop shelf with a gap where one peak used to be, wearing the same price tag as before; a magnifying glass over the shelf label reveals the UNIT PRICE going up; a stamp says 10% LESS CHOCOLATE: "SAME PRICE. LESS SNACK."', ({ c }) => (
  <g>
    <Bg c={c} id="sn2" top="#6A2A8A" bottom="#16061E" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#1E0A28">
      <Floor y={1000} c="#1E0A28" />
      <rect x={980} y={800} width={900} height={40} fill="#C9D2DC" stroke={INK} strokeWidth={8} />
      {/* # the triangle bar with a missing peak */}
      <g strokeLinejoin="round" stroke={INK}>
        <path d="M1000 780 L1800 780 L1800 740 L1000 740 Z" fill="#E8C04A" strokeWidth={8} />
        {[0, 1, 2, 3, 5, 6].map((k) => <path key={k} d={`M${1010 + k * 112} 740 L${1066 + k * 112} 560 L${1122 + k * 112} 740 Z`} fill="#8A4A1A" strokeWidth={7} />)}
        <path d="M1458 740 L1514 560 L1570 740" fill="none" strokeWidth={5} strokeDasharray="14 10" />
      </g>
      {T(1514, 700, '?', 70, '#FFE04A')}
      <g transform="rotate(-4 1240 880)"><rect x={1120} y={850} width={240} height={110} rx={8} fill="#FFE04A" stroke={INK} strokeWidth={7} />{T(1240, 930, 'SAME $', 64, '#111111')}</g>
      <P id="magnifier" x={1640} y={900} s={200} />
      {T(1660, 900, 'UNIT', 34, '#B3261E')}{T(1660, 936, 'PRICE ↑', 34, '#B3261E')}
      <Stamp x={1400} y={420} t="10% LESS CHOCOLATE" size={56} fill="#FFFFFF" ring={INK} r={-3} />
      <Person pose="scratchHead" face="worried" x={1000} y={1000} head={56} />
    </Art>
    <H c={c} p="white-mint" lines={[{ t: 'SAME PRICE.', size: 220 }, { t: 'LESS SNACK.', size: 220 }]} x={500} y={300} />
  </g>
))

export const LONG1117F: V2[] = [...SUBS, ...BUFFSCARED, ...SALARY, ...PAYAI, ...UBER, ...STABLE, ...STOCKAPP, ...INDEXL, ...SNACK]
