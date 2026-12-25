// ============================================================
// COVERS — packaged LONG videos, batch L3 (owner 2026-11-17: "draw new cover for every packaged video").
// Same rules as long1117a.tsx.
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Stamp, Coin, Bill, P, INK, type V2 } from './kit'
import { Flying, Flame } from './scene'
import { L3, Art, H, Person } from './long1116'

const T = (x: number, y: number, t: string, size: number, fill: string, r = 0, o = 1) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"` }} fill={fill} opacity={o}>{t}</text>
const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-400} y={y} width={2720} height={400} fill={c} stroke={INK} strokeWidth={8} />
// # a shopping cart (x = left wheel, y = floor) with 0–1 fullness
const Cart = ({ x, y, full, label }: { x: number; y: number; full: number; label: string }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {['grocery-basket', 'shopping-bag', 'pizza', 'coffee-cup', 'wheat', 'shopping-bag', 'grocery-basket', 'pizza', 'coffee-cup'].slice(0, Math.round(full * 9)).map((id, k) =>
      <P key={k} id={id} x={x + 70 + (k % 3) * 90} y={y - 260 - Math.floor(k / 3) * 80} s={110} r={k * 9 - 12} />)}
    <path d={`M${x - 20} ${y - 240} L${x + 330} ${y - 240} L${x + 290} ${y - 90} L${x + 20} ${y - 90} Z`} fill="#C9D2DC" fillOpacity={0.6} stroke={INK} strokeWidth={9} />
    <path d={`M${x + 330} ${y - 240} L${x + 370} ${y - 290}`} stroke={INK} strokeWidth={10} />
    <circle cx={x + 50} cy={y - 30} r={26} fill="#2A2F3A" stroke={INK} strokeWidth={6} /><circle cx={x + 260} cy={y - 30} r={26} fill="#2A2F3A" stroke={INK} strokeWidth={6} />
    <Sign x={x + 155} y={y - 160} w={150} h={54} bg="#FFFFFF" t={label} fg="#1E2A44" size={40} />
  </g>
)

// ============================================================ N1 — How inflation actually works
const INFL1 = L3('How Inflation Actually Works', 'in1', 'Two shopping carts side by side, each bought with the same $100 bill: the 2000 cart is piled high, the 2026 cart is only half full; a stamp says PRICES x2: "SAME $100. HALF THE CART."', ({ c }) => (
  <g>
    <Bg c={c} id="in1" top="#147A6A" bottom="#03241E" rays={{ x: 1440, y: 500, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 160, 1880, 1040]} floor="#06302A">
      <Floor y={1000} c="#06302A" />
      <Cart x={1000} y={1000} full={1} label="2000" />
      <Cart x={1480} y={1000} full={0.2} label="2026" />
      <Bill x={1160} y={330} s={0.9} r={-8} /><Bill x={1640} y={480} s={0.9} r={8} />
      {T(1160, 260, '$100', 60, '#FFFFFF')}{T(1640, 410, '$100', 60, '#FFFFFF')}
      <Stamp x={1720} y={240} t="PRICES x2 SINCE 2000" size={46} fill="#FFFFFF" ring={INK} r={6} />
    </Art>
    <H c={c} p="white-orange" lines={[{ t: 'SAME $100.', size: 220 }, { t: 'HALF THE CART.', size: 180 }]} x={500} y={300} />
  </g>
))

// ============================================================ N2 — How insurance companies actually make money
const INSURE = L3('How Insurance Companies Actually Make Money', 'is1', 'An insurer holds a giant umbrella over a row of little cars in a storm, while under its feet a huge glowing pool of customers\' premiums — THE FLOAT — sits invested and growing; a stamp says BERKSHIRE FLOAT $171B: "YOUR PREMIUM WORKS FOR THEM."', ({ c }) => (
  <g>
    <Bg c={c} id="is1" top="#2A3E66" bottom="#080E1E" vig={0.4} />
    <Art c={c} box={[960, 130, 1880, 1040]} floor="#0A1426">
      {/* # storm */}
      {Array.from({ length: 18 }, (_, k) => <path key={k} d={`M${1000 + k * 50} ${150 + (k % 3) * 30} l-16 40`} stroke="#9AC8F0" strokeWidth={5} opacity={0.7} />)}
      <P id="lightning" x={1780} y={200} s={110} />
      {/* # the umbrella */}
      <path d="M1100 420 Q1440 160 1780 420 Q1700 390 1610 420 Q1520 380 1440 420 Q1360 380 1270 420 Q1180 390 1100 420 Z" fill="#E0242A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M1440 420 L1440 760 Q1440 800 1400 800" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <P id="car" x={1250} y={640} s={170} /><P id="car" x={1630} y={640} s={170} />
      <Person who="investor" pose="hold" face="smug" x={1460} y={820} head={56} main={false} />
      {/* # the float pool under its feet */}
      <rect x={1000} y={830} width={880} height={170} rx={20} fill="#2A8A4A" stroke={INK} strokeWidth={9} />
      {Array.from({ length: 9 }, (_, k) => <Coin key={k} x={1060 + k * 95} y={880 + (k % 2) * 50} r={28} />)}
      {T(1440, 975, 'THE FLOAT', 64, '#FFFFFF')}
      <Floor y={1000} c="#0A1426" />
      <Stamp x={1700} y={760} t="BERKSHIRE FLOAT $171B" size={40} fill="#FFFFFF" ring={INK} r={-4} />
    </Art>
    <H c={c} p="white-mint" lines={[{ t: 'YOUR PREMIUM', size: 200 }, { t: 'WORKS FOR THEM', size: 180 }]} x={500} y={300} />
  </g>
))

// ============================================================ N3 — How mortgages actually work
const MORT = L3('How Mortgages Actually Work (Explained Simply)', 'mg2', 'A month-1 mortgage payment of $2,263 is a big pie: a banker carries off the huge $1,998 INTEREST slice while our hero holds the thin $265 sliver that actually pays for his house: "$2,263 PAID. $1,998 INTEREST."', ({ c }) => (
  <g>
    <Bg c={c} id="mg2" top="#8A2E1A" bottom="#240604" rays={{ x: 1440, y: 520, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 140, 1880, 1040]} floor="#2A0806">
      <Floor y={1000} c="#2A0806" />
      <P id="house" x={1760} y={830} s={260} />
      {/* # the payment pie: 88% interest, 12% house */}
      <g transform="translate(1360 520)" strokeLinejoin="round">
        <circle r={250} fill="#E0242A" stroke={INK} strokeWidth={10} />
        <path d={`M0 0 L0 -250 A250 250 0 0 1 ${250 * Math.sin(0.118 * 2 * Math.PI)} ${-250 * Math.cos(0.118 * 2 * Math.PI)} Z`} fill="#3DDC84" stroke={INK} strokeWidth={8} />
        {T(-40, 40, '$1,998', 100, '#FFFFFF')}{T(-40, 110, 'INTEREST', 54, '#FFE7A0')}
        {T(70, -180, '$265', 40, '#0A2A14', 20)}
      </g>
      <Sign x={1360} y={220} w={360} h={70} bg="#FFFFFF" t="MONTH 1: $2,263" fg="#8A2E1A" size={54} />
      <Person who="investor" pose="carry" face="smug" x={1080} y={1000} head={66} main={false} />
      <Person pose="shock" face="shocked" x={1620} y={1000} head={66} />
    </Art>
    <H c={c} p="sky-white" lines={[{ t: '$2,263 PAID.', size: 210 }, { t: '$1,998 INTEREST.', size: 165 }]} x={500} y={300} />
  </g>
))

// ============================================================ N4 — How private equity actually works
const PE = L3('How Private Equity Actually Works', 'pe2', 'A private-equity boss in a suit lifts a toy store with a crane whose cable is a chain of DEBT, and the debt tag hangs on the store itself: THE STORE REPAYS $5B; the boss pockets a bag marked FEES: "BOUGHT WITH ITS OWN DEBT."', ({ c }) => (
  <g>
    <Bg c={c} id="pe2" top="#3A3220" bottom="#0C0A06" spot={{ x: 1440, o: 0.3 }} vig={0.4} />
    <Art c={c} box={[960, 120, 1880, 1040]} floor="#141008">
      <Floor y={1000} c="#141008" />
      {/* # the crane */}
      <g stroke={INK} strokeLinejoin="round"><path d="M1060 1000 L1060 200 L1720 200" fill="none" strokeWidth={30} /><path d="M1060 1000 L1060 200 L1720 200" fill="none" stroke="#F2B632" strokeWidth={16} />
        <path d="M1060 300 L1160 200 M1060 400 L1260 200" stroke="#F2B632" strokeWidth={10} /></g>
      {/* # the debt chain */}
      {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1600} cy={240 + k * 40} rx={16} ry={24} fill="none" stroke="#C9CED6" strokeWidth={9} transform={`rotate(${k % 2 ? 0 : 90} 1600 ${240 + k * 40})`} />)}
      {/* # the store being lifted */}
      <g strokeLinejoin="round" stroke={INK} transform="rotate(-4 1600 600)">
        <rect x={1440} y={480} width={320} height={260} fill="#3A86D8" strokeWidth={9} />
        <rect x={1420} y={460} width={360} height={50} fill="#E0242A" strokeWidth={8} />
        <rect x={1480} y={560} width={110} height={110} fill="#BFE4FF" strokeWidth={6} /><rect x={1630} y={580} width={90} height={160} fill="#1A3A6A" strokeWidth={6} />
      </g>
      {T(1600, 498, 'TOY STORE', 44, '#FFFFFF')}
      <g transform="rotate(8 1600 820)"><rect x={1470} y={780} width={260} height={84} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{T(1600, 818, 'DEBT: $5B', 40, '#B3261E')}{T(1600, 852, 'THE STORE REPAYS', 30, '#1E2A44')}</g>
      <path d="M1600 740 L1600 780" stroke={INK} strokeWidth={5} />
      <Person who="investor" pose="point" face="smug" x={1200} y={1000} head={70} main={false} hold={() => null} />
      <P id="money-bag" x={1300} y={930} s={130} /><Stamp x={1300} y={950} t="FEES" size={40} fill="#FFFFFF" ring={INK} />
    </Art>
    <H c={c} p="yellow-white" lines={[{ t: 'BOUGHT WITH', size: 200 }, { t: 'ITS OWN DEBT', size: 200 }]} x={500} y={300} />
  </g>
))

// ============================================================ N5 — How recessions actually work
const domino = (x: number, y: number, r: number, label: string, col: string) => <g transform={`rotate(${r} ${x} ${y})`} strokeLinejoin="round">
  <rect x={x - 70} y={y - 420} width={140} height={420} rx={14} fill={col} stroke={INK} strokeWidth={9} />
  <circle cx={x} cy={y - 330} r={16} fill="#FFFFFF" /><circle cx={x} cy={y - 90} r={16} fill="#FFFFFF" />
  {T(x, y - 195, label, 52, '#FFFFFF', -90)}</g>
const RECESS = L3('How Recessions Actually Work', 'rc2', 'A line of giant dominoes toppling left to right — SPENDING, SALES, HOURS, JOBS, SPENDING — each labelled, our hero pushing the first one by accident; a stamp says 8.7M JOBS LOST 2008-10: "YOUR SPENDING IS MY PAY."', ({ c }) => (
  <g>
    <Bg c={c} id="rc2" top="#4A5470" bottom="#0E1018" vig={0.4} />
    <Art c={c} box={[960, 200, 1880, 1040]} floor="#16181E">
      <Floor y={1000} c="#16181E" />
      {domino(1120, 1000, -60, 'SPENDING', '#E0242A')}{domino(1290, 1000, -48, 'SALES', '#E8642A')}{domino(1450, 1000, -30, 'HOURS', '#F2B632')}
      {domino(1610, 1000, -10, 'JOBS', '#3A86D8')}{domino(1770, 1000, 0, 'SPENDING', '#6A4AA8')}
      <Person pose="oops" face="shocked" x={1010} y={1000} head={64} />
      <Stamp x={1700} y={300} t="8.7M JOBS LOST 2008-10" size={50} fill="#FFFFFF" ring={INK} r={-4} />
    </Art>
    <H c={c} p="white-redring" lines={[{ t: 'YOUR SPENDING', size: 190 }, { t: 'IS MY PAY', size: 220 }]} x={500} y={300} />
  </g>
))

// ============================================================ N6 — How retirement accounts actually work
const chest = (x: number, y: number, label: string, col: string) => <g strokeLinejoin="round" stroke={INK}>
  <rect x={x - 150} y={y - 170} width={300} height={170} rx={14} fill={col} strokeWidth={9} />
  <path d={`M${x - 150} ${y - 170} Q${x} ${y - 280} ${x + 150} ${y - 170} Z`} fill={col} strokeWidth={9} />
  <rect x={x - 26} y={y - 120} width={52} height={60} rx={8} fill="#E8C04A" strokeWidth={6} />
  {T(x, y - 18, label, 46, '#FFFFFF')}</g>
const RETIRE = L3('How Retirement Accounts Actually Work 401(k), IRA and Roth', 'ra1', 'Two treasure chests full of coins: on the TRADITIONAL chest the tax collector waits at the end of the road, on the ROTH chest he stands at the start; a boss drops free match coins into a 401(k) jar: "PAY TAX NOW OR LATER?"', ({ c }) => (
  <g>
    <Bg c={c} id="ra1" top="#1E7A4A" bottom="#04200F" rays={{ x: 1440, y: 520, color: '#FFE7A0', o: 0.14 }} vig={0.35} />
    <Art c={c} box={[960, 160, 1880, 1040]} floor="#062A16">
      <Floor y={1000} c="#062A16" />
      {chest(1200, 840, 'TRADITIONAL', '#8A5A2A')}{chest(1680, 840, 'ROTH', '#2A5A8A')}
      {[[1150, 640], [1230, 620], [1640, 640], [1720, 630]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={30} />)}
      <Sign x={1200} y={460} w={220} h={60} bg="#FFFFFF" t="TAX: LATER" fg="#8A5A2A" size={46} />
      <Sign x={1680} y={460} w={220} h={60} bg="#FFFFFF" t="TAX: NOW" fg="#2A5A8A" size={46} />
      <Person who="worker" pose="present" face="angry" x={1440} y={1000} head={58} main={false} />
      {/* # the 401(k) match jar */}
      <g strokeLinejoin="round" stroke={INK}><path d="M1420 230 L1540 230 L1550 360 Q1480 380 1410 360 Z" fill="#BFE4FF" fillOpacity={0.6} strokeWidth={7} /></g>
      {T(1480, 330, '401(K)', 40, '#062A16')}<Coin x={1480} y={190} r={22} /><Coin x={1520} y={150} r={18} />
      <Sign x={1700} y={230} w={200} h={54} bg="#FFE04A" t="FREE MATCH" fg="#062A16" size={40} r={6} />
    </Art>
    <H c={c} p="white-pink" lines={[{ t: 'PAY TAX NOW', size: 210 }, { t: 'OR LATER?', size: 230 }]} x={500} y={300} />
  </g>
))

// ============================================================ N7 — How Social Security actually works
const SOCSEC = L3('How Social Security Actually Works', 'ss2', 'A giant pipe carries money straight from a row of young workers\' paychecks into retirees\' mailboxes — nothing stored in between — while a side tank labelled TRUST FUND drains toward a gauge marked 2034; a stamp says THEN ~83% PAID: "NOT YOUR SAVINGS ACCOUNT."', ({ c }) => (
  <g>
    <Bg c={c} id="ss2" top="#22346E" bottom="#060A1E" rays={{ x: 1440, y: 480, color: '#FFFFFF', o: 0.12 }} vig={0.35} />
    <Art c={c} box={[960, 160, 1880, 1040]} floor="#0A1028">
      <Floor y={1000} c="#0A1028" />
      {/* # the pay-as-you-go pipe */}
      <path d="M1040 760 Q1040 480 1440 480 Q1840 480 1840 760" fill="none" stroke={INK} strokeWidth={70} />
      <path d="M1040 760 Q1040 480 1440 480 Q1840 480 1840 760" fill="none" stroke="#9AA6B8" strokeWidth={50} />
      <Flying pts={[[1140, 520, -30], [1440, 470, 0], [1740, 520, 30]]} s={0.45} />
      {/* # workers paying in, retirees' mailboxes receiving */}
      <Person who="worker" pose="offer" face="neutral" x={1000} y={1000} head={56} main={false} />
      <Person who="investorF" pose="offer" face="neutral" x={1110} y={1000} head={52} main={false} />
      <g strokeLinejoin="round" stroke={INK}><rect x={1780} y={780} width={110} height={80} rx={20} fill="#3A86D8" strokeWidth={7} /><rect x={1826} y={860} width={18} height={140} fill="#5A4A3A" strokeWidth={5} /></g>
      <Person who="owner" pose="receive" face="smiling" x={1700} y={1000} head={56} main={false} flip />
      {/* # the trust fund tank draining */}
      <g strokeLinejoin="round" stroke={INK}><rect x={1340} y={620} width={200} height={300} rx={20} fill="#1A2440" strokeWidth={9} /><rect x={1350} y={850} width={180} height={60} rx={10} fill="#3DDC84" strokeWidth={0} /></g>
      {T(1440, 680, 'TRUST FUND', 40, '#FFFFFF')}{T(1440, 790, 'EMPTY 2034', 44, '#FF6A4A')}
      <Stamp x={1440} y={260} t="THEN ~83% PAID" size={56} fill="#FFFFFF" ring={INK} r={-3} />
    </Art>
    <H c={c} p="red-yellow" lines={[{ t: 'NOT YOUR', size: 220 }, { t: 'SAVINGS ACCOUNT', size: 160 }]} x={500} y={300} />
  </g>
))

// ============================================================ N8 — How tax brackets actually work
const TAXB = L3('How Tax Brackets Actually Work', 'tx2', 'A staircase of buckets labelled 10%, 12%, 22%, 24%: each fills with coins in turn, and a new raise only spills into the top bucket while the lower ones stay the same; our hero smiles with his bigger paycheck: "A RAISE NEVER CUTS YOUR PAY."', ({ c }) => (
  <g>
    <Bg c={c} id="tx2" top="#5A3A9A" bottom="#140830" rays={{ x: 1440, y: 500, color: '#E8FF7A', o: 0.12 }} vig={0.35} />
    <Art c={c} box={[960, 150, 1880, 1040]} floor="#1A0E36">
      <Floor y={1000} c="#1A0E36" />
      {[['10%', 1080, 900, 1], ['12%', 1280, 760, 1], ['22%', 1480, 620, 1], ['24%', 1680, 480, 0.3]].map(([t, x, y, f], k) => (
        <g key={k} strokeLinejoin="round" stroke={INK}>
          <rect x={Number(x) - 90} y={Number(y)} width={180} height={1000 - Number(y)} fill="#2A1A50" strokeWidth={7} />
          <path d={`M${Number(x) - 80} ${Number(y) - 140} L${Number(x) + 80} ${Number(y) - 140} L${Number(x) + 64} ${Number(y)} L${Number(x) - 64} ${Number(y)} Z`} fill="#C9D2DC" strokeWidth={8} />
          <rect x={Number(x) - 70} y={Number(y) - 6 - 128 * Number(f)} width={140} height={128 * Number(f)} fill="#F2B632" strokeWidth={0} opacity={0.95} />
          {T(Number(x), Number(y) + 70, String(t), 64, '#FFFFFF')}
        </g>))}
      <Flying pts={[[1640, 300, -16], [1720, 260, 14]]} s={0.45} />
      <Sign x={1680} y={200} w={200} h={56} bg="#C2FF3D" t="THE RAISE" fg="#1A0E36" size={42} />
      <Person pose="celebrate" face="smiling" x={1860} y={1000} head={62} flip />
    </Art>
    <H c={c} p="white-lime" lines={[{ t: 'A RAISE NEVER', size: 200 }, { t: 'CUTS YOUR PAY', size: 200 }]} x={500} y={300} />
  </g>
))

export const LONG1117C: V2[] = [...INFL1, ...INSURE, ...MORT, ...PE, ...RECESS, ...RETIRE, ...SOCSEC, ...TAXB]
