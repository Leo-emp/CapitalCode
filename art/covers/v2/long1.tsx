// ============================================================
// COVERS v2 — long videos, batch 1 (14). See kit.tsx for the rules.
// ============================================================
import React from 'react'
import { v2, Bg, Floor, Canvas2, Say, P, Mascot, Crash, Bill, Coin, Spray, Stamp, BrandCard, Sign, Face, INK } from './kit'

const W = 'wide' as const
const L = (folder: string, id: string, concept: string, C: React.FC) => v2('long', folder, id, concept, C)

// # 1 — $100 in 1928: a tiny jar with one bill vs a towering money tree; "SAME $100."
export const L_HUNDRED = L('$100 in 1928 Why Investing Beats Saving Over Time', 'hundred1928',
  'A dusty jar holding one $100 bill beside a giant glowing money tree grown from the same $100: "SAME $100."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="h28" top="#FBE7B8" bottom="#E8B060" rays={{ x: 1350, y: 560, color: '#FFFFFF', o: 0.25 }} vig={0.25} />
    <Floor c={W} y={930} color="#A8642E" edge="#6A3A18" />
    <P id="money-tree" x={1400} y={500} s={1150} />
    <P id="piggy-bank" x={790} y={840} s={300} o={0.9} />
    <Stamp x={760} y={690} t="1928" size={90} fill="#6A3A18" ring="#FBE7B8" />
    <Say lines={[{ t: 'SAME', size: 230 }, { t: '$100.', size: 300, color: '#1F7A3A' }]} x={420} y={140} ring="#6A3A18" />
  </Canvas2>
))

// # 2 — 10 fastest ways to get rich: a rocket loaded with money bags blasting up; "10 LEGAL SHORTCUTS"
export const L_RICH = L('10 Fastest Ways to Get Rich (Legally)', 'rich10',
  'A rocket stuffed with money bags blasts off over a city at sunset: "10 LEGAL SHORTCUTS".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="r10" top="#FF7A3D" bottom="#7A1E5A" rays={{ x: 1380, y: 900, color: '#FFE08A', o: 0.2 }} vig={0.35} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <rect key={k} x={760 + k * 150} y={760 - (k % 3) * 90} width={120} height={400} fill="#4A1240" opacity={0.7} />)}
    <P id="rocket" x={1380} y={460} s={900} r={18} />
    <P id="money-bag" x={1110} y={810} s={320} r={-12} />
    <P id="money-bag" x={1680} y={820} s={290} r={14} />
    <Say lines={[{ t: '10 LEGAL', size: 200 }, { t: 'SHORTCUTS', size: 220, color: '#FFE04A' }]} x={470} y={220} ring="#5A1240" />
  </Canvas2>
))

// # 3 — 4 money ideas / time: a giant hourglass, gold coins piling up on one side, sand of cash draining on the other; "TIME: FRIEND OR ENEMY?"
export const L_TIME = L('4 Money Ideas That Decide If Time Works For You or Against Y', 'time4',
  'A giant hourglass under a spotlight: the top is cash draining, the bottom is a growing gold pile: "FRIEND OR ENEMY?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="t4" top="#3B1E7A" bottom="#120A2E" spot={{ x: 1380, color: '#E6D2FF', o: 0.3 }} glow={{ x: 1380, y: 560, r: 520, color: '#B48CFF', o: 0.4 }} />
    <P id="hourglass" x={1380} y={540} s={880} />
    {[0, 1, 2, 3, 4].map((k) => <Coin key={k} x={1150 + k * 110} y={960 - (k % 2) * 30} r={46} />)}
    <Say lines={[{ t: 'FRIEND', size: 230, color: '#7CF0B0' }, { t: 'OR ENEMY?', size: 200, color: '#FF6B7A' }]} x={500} y={210} ring="#1E0E48" />
  </Canvas2>
))

// # 4 — airlines are credit card companies: an airplane whose body is a giant credit card; "NOT AN AIRLINE"
export const L_AIRLINE = L('Airlines Are Secretly Credit Card Companies', 'airline',
  'A huge airline credit card with wings and a tail flies over the clouds: "NOT AN AIRLINE".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="air" top="#3FA9F5" bottom="#BFE6FF" vig={0.2} />
    {[[300, 900, 260], [800, 980, 320], [1500, 950, 300], [1850, 860, 200]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.85} />)}
    {/* # wings + tail behind the card */}
    <path d="M1100 560 L1540 300 L1640 330 L1360 600 Z" fill="#D8DEE8" stroke={INK} strokeWidth={10} />
    <path d="M1100 640 L1540 900 L1640 870 L1360 620 Z" fill="#B8C2D2" stroke={INK} strokeWidth={10} />
    <path d="M1720 470 L1830 280 L1880 300 L1840 520 Z" fill="#C8102E" stroke={INK} strokeWidth={10} />
    <BrandCard x={1350} y={600} r={-6} s={0.95} a="#0B2A6B" b="#C8102E" name="SKYMILES+" sub="REWARDS CARD" />
    <Say lines={[{ t: 'NOT AN', size: 220 }, { t: 'AIRLINE', size: 260, color: '#FFD23A' }]} x={420} y={200} ring="#0B2A6B" />
  </Canvas2>
))

// # 5 — Amazon: a small shipping box next to a giant glowing cloud of servers; "NOT THE BOXES"
export const L_AMAZON = L('Amazon Sells You Everything. Its Profit Comes From Somewhere', 'amazon',
  'A small brown smile-box sits dim on the floor while a giant glowing server cloud above makes the money: "NOT THE BOXES".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="amz" top="#131A2A" bottom="#05070C" glow={{ x: 1380, y: 420, r: 560, color: '#FF9900', o: 0.45 }} />
    <P id="cloud" x={1380} y={400} s={1050} />
    <P id="server-rack" x={1200} y={470} s={400} />
    <P id="server-rack" x={1560} y={470} s={400} />
    {/* # the brown box with a smile arrow */}
    <g transform="translate(1380 860)"><rect x={-170} y={-120} width={340} height={220} rx={10} fill="#B8834A" stroke={INK} strokeWidth={10} />
      <path d="M-170 -60 L170 -60" stroke="#8A5E30" strokeWidth={8} /><path d="M-90 20 Q0 70 90 20" fill="none" stroke="#FF9900" strokeWidth={16} strokeLinecap="round" /><path d="M70 0 L95 22 L66 36" fill="none" stroke="#FF9900" strokeWidth={12} strokeLinecap="round" /></g>
    <Say lines={[{ t: 'NOT THE', size: 200 }, { t: 'BOXES', size: 300, color: '#FF9900' }]} x={450} y={190} ring="#131A2A" />
  </Canvas2>
))

// # 6 — America paid off its debt (1835): a sepia ledger stamped $0 cracking, a bank collapsing; "DEBT: $0. THEN..."
export const L_DEBT1835 = L("America Once Paid Off All Its Debt. Here's What Happened Nex", 'debt1835',
  'An old sepia ledger stamped DEBT $0 under a spotlight while a bank behind it cracks and crumbles: "DEBT $0. THEN…"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="d35" top="#E9D3A6" bottom="#9A6A3A" vig={0.55} />
    <P id="bank" x={1480} y={540} s={1050} />
    <P id="cracks" x={1480} y={500} s={700} />
    <P id="contract" x={980} y={720} s={560} r={-8} />
    <Stamp x={1000} y={760} t="$0" size={200} fill="#2E7A3A" ring="#F4E6C6" r={-8} />
    <Say lines={[{ t: 'DEBT: $0', size: 220, color: '#1F5A2E' }, { t: 'THEN...', size: 220, color: '#B3261E' }]} x={430} y={190} ring="#F4E6C6" ink="#2A1A0E" />
  </Canvas2>
))

// # 7 — BNPL: a shopping bag chained to a ball and chain; "FREE? REALLY?"
export const L_BNPL = L("Buy Now, Pay Later Is Free. So Who's Paying", 'bnpl',
  'A shiny pink shopping bag with a "4 EASY PAYMENTS" tag, chained to a heavy iron ball: "FREE? REALLY?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="bn" top="#FF7EB6" bottom="#B0306A" rays={{ x: 1350, y: 520, color: '#FFFFFF', o: 0.16 }} vig={0.35} />
    <Floor c={W} y={940} color="#7A1E48" />
    <P id="shopping-bag" x={1240} y={520} s={820} r={-6} />
    {/* # chain to the iron ball */}
    {Array.from({ length: 7 }, (_, k) => <ellipse key={k} cx={1380 + k * 52} cy={780 + k * 22} rx={30} ry={18} fill="none" stroke="#3A3F4A" strokeWidth={12} transform={`rotate(${k % 2 ? 60 : 0} ${1380 + k * 52} ${780 + k * 22})`} />)}
    <circle cx={1760} cy={900} r={130} fill="#2A2E38" stroke={INK} strokeWidth={12} /><circle cx={1720} cy={860} r={30} fill="#4A505E" />
    <Sign x={1100} y={330} w={420} h={110} bg="#FFFFFF" t="4 EASY PAYMENTS" fg="#B0306A" size={70} r={-10} />
    <Say lines={[{ t: 'FREE?', size: 280 }, { t: 'REALLY?', size: 220, color: '#FFE04A' }]} x={420} y={200} ring="#7A1E48" />
  </Canvas2>
))

// # 8 — Costco: the giant glowing membership card is the real product; "NOT THE FOOD"
const CostcoCart: React.FC = () => (
  <g transform="translate(330 860)" strokeLinejoin="round" opacity={0.9}>
    {[[-150, -250, '#C9452E'], [-60, -290, '#E0A030'], [40, -260, '#3D8A5C'], [130, -240, '#D8C9A8']].map(([gx, gy, c], k) => <rect key={k} x={Number(gx) - 55} y={Number(gy) - 70} width={110} height={150} rx={14} fill={String(c)} stroke={INK} strokeWidth={8} />)}
    <path d="M-230 -200 L230 -200 L190 40 L-190 40 Z" fill="#3A4A66" stroke={INK} strokeWidth={10} />
    {[-140, -50, 40, 130].map((gx) => <path key={gx} d={`M${gx} -200 L${gx * 0.85} 40`} stroke="#8CA0C4" strokeWidth={8} />)}
    <circle cx={-140} cy={140} r={30} fill="#222A3A" stroke={INK} strokeWidth={8} /><circle cx={140} cy={140} r={30} fill="#222A3A" stroke={INK} strokeWidth={8} />
  </g>
)
export const L_COSTCO = L('Costco Barely Profits From What You Buy', 'costco',
  'A giant glowing Costco membership card under a warehouse spotlight; the full cart is dim: "NOT THE FOOD".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="cc" top="#0D1630" bottom="#05070C" glow={{ x: 1250, y: 560, r: 760, color: '#FFC94A', o: 0.55 }} spot={{ x: 1250, color: '#FFE7A8', o: 0.22 }} />
    <CostcoCart />
    <BrandCard x={1260} y={600} r={-9} a="#E31837" b="#005DAA" name="COSTCO" sub="EXECUTIVE MEMBER" />
    <Say lines={[{ t: 'NOT THE', size: 190 }, { t: 'FOOD', size: 300, color: '#FF4D4D' }]} x={420} y={150} r={-4} ring="#0D1630" />
  </Canvas2>
))

// # 9 — Financial literacy: a school with the money lesson padlocked; "SCHOOL SKIPPED THIS"
export const L_LITERACY = L('Financial Literacy Everything You Need to Know', 'literacy',
  'A bright school building with a giant padlocked money book in front of it: "SCHOOL SKIPPED THIS".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="lit" top="#FFD84A" bottom="#F29A1E" rays={{ x: 1350, y: 600, color: '#FFFFFF', o: 0.22 }} vig={0.25} />
    <Floor c={W} y={940} color="#C46A12" />
    <P id="school" x={1540} y={480} s={900} o={0.95} />
    {/* # the money book, locked */}
    <g transform="translate(1180 740) rotate(-8)"><rect x={-230} y={-160} width={460} height={320} rx={16} fill="#1F7A3A" stroke={INK} strokeWidth={12} />
      <rect x={-210} y={-140} width={20} height={280} fill="#155A2A" /><text x={20} y={-30} textAnchor="middle" style={{ font: '400 120px "Bebas Neue"' }} fill="#BFF0C4">MONEY</text></g>
    <P id="padlock" x={1180} y={800} s={330} />
    <Say lines={[{ t: 'SCHOOL', size: 220 }, { t: 'SKIPPED THIS', size: 170, color: '#B3261E' }]} x={460} y={210} ring="#7A3A08" />
  </Canvas2>
))

// # 10 — 9-to-5 to freedom: the hero sprints out of a grey office door into golden light; "QUIT THE 9-5"
export const L_NINE = L('From 9-to-5 to Financial Freedom, Step by Step', 'nine5',
  'The hero bursts out of a grey office door into golden beach light, tie flying, the office clock cracking behind: "QUIT THE 9-5".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="n95" top="#2EC4B6" bottom="#FFD27A" rays={{ x: 1250, y: 520, color: '#FFFFFF', o: 0.25 }} vig={0.2} />
    <rect x={0} y={0} width={760} height={1080} fill="#5A6270" />
    <rect x={480} y={180} width={300} height={760} fill="#3A404C" stroke={INK} strokeWidth={12} />
    <P id="clock" x={260} y={330} s={300} /><P id="cracks" x={260} y={330} s={260} />
    <Mascot pose="runA" face="smiling" x={1040} y={1220} s={1.75} />
    <Say lines={[{ t: 'QUIT', size: 260 }, { t: 'THE 9-5', size: 220, color: '#FFE04A' }]} x={1520} y={180} r={3} ring="#0E5A54" />
  </Canvas2>
))

// # 11 — Gyms: one dusty treadmill alone under a spotlight, a gym card on it spitting cash; "NEVER GO? PERFECT."
export const L_GYMS = L('Gyms Make Money From People Who Never Go', 'gyms',
  'One dusty treadmill alone in a dark purple gym under a spotlight; the gym card on its belt spits cash: "NEVER GO? PERFECT."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="gy" top="#3A1E6E" bottom="#0E0820" spot={{ x: 1280, o: 0.32 }} />
    <Floor c={W} y={800} color="#140C26" />
    <g transform="translate(1260 780) scale(1.15)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-420 120 L360 120 L420 40 L-360 40 Z" fill="#2A2F3A" stroke={INK} strokeWidth={12} />
      <path d="M-420 120 L360 120 L360 170 L-420 170 Z" fill="#171B22" stroke={INK} strokeWidth={12} />
      {Array.from({ length: 26 }, (_, k) => <circle key={k} cx={-340 + (k * 61) % 700} cy={60 + (k * 23) % 50} r={4 + (k % 3)} fill="#B8B0A0" opacity={0.6} />)}
      <path d="M250 40 L470 40 L470 170 L340 170 Z" fill="#3A404D" stroke={INK} strokeWidth={12} />
      <path d="M300 60 L250 -420 M380 60 L330 -420" stroke="#3A404D" strokeWidth={30} />
      <rect x={120} y={-520} width={340} height={150} rx={22} fill="#1F2430" stroke={INK} strokeWidth={12} />
      <rect x={150} y={-495} width={180} height={90} rx={10} fill="#0A1A12" />
      <text x={240} y={-430} textAnchor="middle" style={{ font: '400 64px "Bebas Neue"' }} fill="#3DDC84">0:00</text>
      <path d="M120 -400 L-60 -330 M460 -400 L520 -300" stroke="#3A404D" strokeWidth={22} />
    </g>
    <BrandCard x={1010} y={770} r={-6} s={0.4} a="#E8343A" name="GYM" sub="$49.99/MO" />
    <Bill x={1000} y={560} r={-18} /><Bill x={860} y={470} r={14} s={0.9} /><Bill x={1110} y={420} r={-8} s={0.85} />
    <Say lines={[{ t: 'NEVER GO?', size: 210 }, { t: 'PERFECT.', size: 250, color: '#FFC23A' }]} x={470} y={230} r={-4} ring="#1E1040" />
  </Canvas2>
))

// # 12 — AI on your power bill: a huge power bill with a red "+AI" charge, server racks crackling with lightning; "YOU'RE PAYING"
export const L_POWER = L('How AI Data Centers Ended Up on Your Power Bill', 'power',
  'A giant power bill with a red +AI line in front of humming server racks crackling with lightning: "WHO PAYS? YOU."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="pw" top="#0A2440" bottom="#03060C" glow={{ x: 1450, y: 480, r: 600, color: '#3FC8FF', o: 0.45 }} />
    <P id="server-rack" x={1660} y={500} s={720} />
    <P id="lightning" x={1480} y={280} s={380} />
    <g transform="translate(1180 600) rotate(-7)"><rect x={-260} y={-340} width={520} height={680} rx={14} fill="#F7F4EE" stroke={INK} strokeWidth={12} />
      <text x={0} y={-230} textAnchor="middle" style={{ font: '400 100px "Bebas Neue"' }} fill="#1B2A44">POWER BILL</text>
      {[-130, -60, 10].map((yy) => <rect key={yy} x={-200} y={yy} width={400} height={26} rx={6} fill="#C8CDD6" />)}
      <rect x={-210} y={90} width={420} height={130} rx={12} fill="#FFE1E1" stroke="#D8243A" strokeWidth={8} />
      <text x={0} y={190} textAnchor="middle" style={{ font: '400 120px "Bebas Neue"' }} fill="#D8243A">+ AI</text></g>
    <Say lines={[{ t: 'WHO PAYS?', size: 200 }, { t: 'YOU.', size: 320, color: '#FF4D5E' }]} x={450} y={170} ring="#0A2440" />
  </Canvas2>
))

// # 13 — trusts: a billionaire's treasure chest padlocked shut, the tax man's bill bouncing off; "THE $0 TAX TRICK"
export const L_TRUSTS = L('How Billionaires Use Trusts to Skip the Estate Tax', 'trusts',
  'A smug old billionaire leans on a treasure chest wrapped in chains and a padlock marked TRUST: "THE $0 TAX TRICK".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="tr" top="#0F5A46" bottom="#04201A" glow={{ x: 1200, y: 700, r: 520, color: '#F2B632', o: 0.4 }} />
    <P id="treasure-chest" x={1130} y={740} s={780} />
    <P id="padlock" x={1130} y={790} s={280} />
    <Stamp x={1150} y={600} t="TRUST" size={110} fill="#F2B632" ring={INK} />
    <Face look="oldman" mood="smug" x={1650} y={720} s={0.95} />
    <Say lines={[{ t: 'THE $0', size: 240, color: '#F2B632' }, { t: 'TAX TRICK', size: 190 }]} x={450} y={170} ring="#04201A" />
  </Canvas2>
))

// # 14 — bonds: the "safe" bond on a seesaw flung up as RATES drops on the other end; "SAFE? NOT ALWAYS."
export const L_BONDS = L('How Bonds Actually Work', 'bonds',
  'On a big seesaw a heavy red RATES weight slams down and flings the "safe" bond certificate into the air, cracking: "SAFE? NOT ALWAYS."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="bd" top="#F4EEDC" bottom="#D8CBA8" vig={0.2} />
    <Floor c={W} y={900} color="#B8A57E" />
    <path d="M1050 900 L1250 680 L1450 900 Z" fill="#6A5A3A" stroke={INK} strokeWidth={12} />
    <g transform="rotate(-18 1250 680)"><rect x={800} y={650} width={900} height={50} rx={14} fill="#8A6A3A" stroke={INK} strokeWidth={10} />
      <g transform="translate(860 520)"><rect x={-20} y={0} width={260} height={130} rx={12} fill="#D8243A" stroke={INK} strokeWidth={10} /><text x={110} y={95} textAnchor="middle" style={{ font: '400 90px "Bebas Neue"' }} fill="#FFFFFF">RATES ↑</text></g></g>
    <P id="stock-certificate" x={1580} y={360} s={560} r={18} />
    <P id="cracks" x={1600} y={360} s={260} />
    <Say lines={[{ t: 'SAFE?', size: 260, color: '#1B2A44' }, { t: 'NOT ALWAYS.', size: 180, color: '#D8243A' }]} x={470} y={190} ring="#FFFFFF" ink="#1B2A44" />
  </Canvas2>
))

export const LONG1 = [L_HUNDRED, L_RICH, L_TIME, L_AIRLINE, L_AMAZON, L_DEBT1835, L_BNPL, L_COSTCO, L_LITERACY, L_NINE, L_GYMS, L_POWER, L_TRUSTS, L_BONDS]
