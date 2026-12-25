// ============================================================
// COVERS v2 — Shorts, batch 2 (11). Tall 1080×1920: words up top,
// hero object in the middle, nothing important below y 1560 (Shorts UI).
// ============================================================
import React from 'react'
import { v2, Bg, Floor, Canvas2, Say, P, Crash, Bill, Coin, Spray, Stamp, Sign, Face, Phone, BrandCard, INK } from './kit'

const T = 'tall' as const
const S = (folder: string, id: string, concept: string, C: React.FC) => v2('shorts', folder, id, concept, C)

// # 13 — $1 salary: a smug tech billionaire holding up a paycheck for $1.00; "$1 SALARY?!"
export const S_SALARY1 = S('Why Billionaires Take a $1 Salary', 'sdollar',
  'A smug hoodie-and-tee tech billionaire holds up a paycheck for exactly $1.00 in front of a gold vault glow: "$1 SALARY?!"', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="d1" top="#1ED7A0" bottom="#0A5A50" rays={{ x: 540, y: 1100, color: '#FFFFFF', o: 0.18 }} vig={0.3} />
    <Face look="zuck" mood="smug" x={540} y={1560} s={1.15} />
    <g transform="translate(560 860) rotate(-8)"><rect x={-300} y={-130} width={600} height={260} rx={16} fill="#F7F4EE" stroke={INK} strokeWidth={12} />
      <text x={-260} y={-60} style={{ font: '400 56px "Bebas Neue"' }} fill="#5A6270">PAY TO THE ORDER OF: CEO</text>
      <text x={0} y={90} textAnchor="middle" style={{ font: '400 170px "Bebas Neue"' }} fill="#1E6A3A">$1.00</text></g>
    <Say lines={[{ t: '$1', size: 300, color: '#FFE04A' }, { t: 'SALARY?!', size: 230 }]} x={540} y={150} ring="#06403A" />
  </Canvas2>
))

// # 14 — cinema popcorn: a giant glowing popcorn bucket in a dark cinema, a huge price tag; "THE REAL BUSINESS"
export const S_POPCORN = S('Why Cinema Popcorn Costs So Much', 'spopcorn',
  'A giant red-striped popcorn bucket glowing in a dark cinema, a huge $9 tag swinging off it: "THE REAL BUSINESS".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="pc" top="#3A0A14" bottom="#0A0204" spot={{ x: 540, o: 0.34 }} glow={{ x: 540, y: 1050, r: 520, color: '#FFD23A', o: 0.35 }} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190} y={1460} width={160} height={120} rx={30} fill="#5A0A1A" stroke={INK} strokeWidth={6} />)}
    <g transform="translate(540 1080)" strokeLinejoin="round">
      {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-200 + (k % 6) * 80} cy={-330 - Math.floor(k / 6) * 60 + (k % 2) * 20} r={60} fill="#FFF4D0" stroke={INK} strokeWidth={7} />)}
      <path d="M-260 -300 L260 -300 L200 340 L-200 340 Z" fill="#FFFFFF" stroke={INK} strokeWidth={12} />
      {[-180, -60, 60, 180].map((x, k) => <path key={k} d={`M${x - 30} -300 L${x + 30} -300 L${x * 0.77 + 24} 340 L${x * 0.77 - 24} 340 Z`} fill="#D8243A" />)}
      <path d="M-260 -300 L260 -300 L200 340 L-200 340 Z" fill="none" stroke={INK} strokeWidth={12} />
    </g>
    <g transform="rotate(16 860 820)"><path d="M720 760 L960 760 L1010 830 L960 900 L720 900 Z" fill="#FFE04A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <text x={860} y={870} textAnchor="middle" style={{ font: '400 110px "Bebas Neue"' }} fill="#3A0A14">$9</text></g>
    <Say lines={[{ t: 'THE REAL', size: 220 }, { t: 'BUSINESS', size: 240, color: '#FFD23A' }]} x={540} y={190} ring="#0A0204" />
  </Canvas2>
))

// # 15 — Costco hot dog: the hot dog under a spotlight with a frozen $1.50 tag; "STILL $1.50. WHY?"
export const S_HOTDOG = S("Why Costco's Hot Dog Still Costs $1.50", 'shotdog',
  'A giant juicy hot dog on a red-and-blue Costco tray, a $1.50 tag frozen in ice: "STILL $1.50. WHY?"', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="hd" top="#005DAA" bottom="#002A5A" rays={{ x: 540, y: 1000, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <rect x={0} y={1380} width={1080} height={540} fill="#E31837" />
    <g transform="translate(540 1000) rotate(-8)" strokeLinejoin="round">
      <rect x={-420} y={-110} width={840} height={220} rx={110} fill="#E8B060" stroke={INK} strokeWidth={12} />
      <rect x={-460} y={-60} width={920} height={110} rx={55} fill="#C0442A" stroke={INK} strokeWidth={12} />
      <path d="M-380 -10 Q-320 -50 -260 -10 Q-200 30 -140 -10 Q-80 -50 -20 -10 Q40 30 100 -10 Q160 -50 220 -10 Q280 30 340 -10" fill="none" stroke="#FFD23A" strokeWidth={16} strokeLinecap="round" />
      <rect x={-420} y={60} width={840} height={100} rx={50} fill="#D89A50" stroke={INK} strokeWidth={12} />
    </g>
    <g transform="translate(540 1330)"><rect x={-230} y={-90} width={460} height={180} rx={24} fill="#CFEFFF" stroke="#7AC8F0" strokeWidth={10} opacity={0.95} />
      <text x={0} y={50} textAnchor="middle" style={{ font: '400 150px "Bebas Neue"' }} fill="#E31837">$1.50</text></g>
    <Say lines={[{ t: 'STILL $1.50.', size: 190 }, { t: 'WHY?', size: 300, color: '#FFE04A' }]} x={540} y={170} ring="#00204A" />
  </Canvas2>
))

// # 16 — free trials: a FREE gift box whose ribbon is a hook pulling a credit card; "FREE? CARD, PLEASE."
export const S_TRIAL = S('Why Free Trials Ask for Your Card', 'strial',
  'A bright FREE gift box with a fishing hook dangling from its bow, a credit card caught on the hook: "FREE? CARD, PLEASE."', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="ft" top="#B84DFF" bottom="#4A0E8A" rays={{ x: 540, y: 1100, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <g transform="translate(540 1200)" strokeLinejoin="round">
      <rect x={-300} y={-200} width={600} height={400} rx={20} fill="#FF5C8A" stroke={INK} strokeWidth={12} />
      <rect x={-330} y={-260} width={660} height={110} rx={20} fill="#FF7EA6" stroke={INK} strokeWidth={12} />
      <rect x={-45} y={-260} width={90} height={460} fill="#FFD23A" stroke={INK} strokeWidth={10} />
      <text x={0} y={120} textAnchor="middle" style={{ font: '400 170px "Bebas Neue"' }} fill="#FFFFFF" stroke={INK} strokeWidth={6}>FREE</text>
    </g>
    <path d="M540 940 L540 820" stroke={INK} strokeWidth={8} />
    <path d="M540 820 Q540 700 640 700 Q720 700 720 780" fill="none" stroke="#C8CCD6" strokeWidth={18} strokeLinecap="round" />
    <BrandCard x={760} y={720} r={24} s={0.42} a="#1B2A44" name="CARD" sub="•••• 1234" />
    <Say lines={[{ t: 'FREE?', size: 280 }, { t: 'CARD, PLEASE.', size: 170, color: '#FFE04A' }]} x={540} y={170} ring="#2A0650" />
  </Canvas2>
))

// # 17 — Buffett after 64: a smiling Buffett behind a giant snowball rolling downhill; "97% AFTER 64"
export const S_BUFF64 = S("Why Most of Buffett's Money Came After 64", 'sbuff64',
  'A smiling Warren Buffett-like old investor beside a giant snowball of gold coins rolling down a sunny hill: "97% AFTER 64".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="b64" top="#7FD3FF" bottom="#E6F6FF" vig={0.2} />
    <path d="M0 1300 Q540 1000 1080 1450 L1080 1920 L0 1920 Z" fill="#FFFFFF" stroke="#BFE0F0" strokeWidth={8} />
    <circle cx={330} cy={1180} r={250} fill="#F2B632" stroke={INK} strokeWidth={12} />
    {Array.from({ length: 9 }, (_, k) => <Coin key={k} x={330 + Math.cos(k * 0.7) * 160} y={1180 + Math.sin(k * 0.7) * 160} r={46} />)}
    <Face look="buffett" mood="smiling" x={770} y={1400} s={0.9} />
    <Say lines={[{ t: '97%', size: 320, color: '#F2B632' }, { t: 'AFTER 64', size: 230 }]} x={540} y={150} ring="#FFFFFF" ink="#1B2A44" />
  </Canvas2>
))

// # 18 — prices ending in .99: a giant $9.99 tag where the "9.99" blurs into a big "9"; "YOUR BRAIN SEES $9"
export const S_99 = S("Why Prices End in .99 (It's Not About the Cent)", 's99',
  'A giant $9.99 price tag where the .99 fades to a ghost and a huge bold 9 jumps out: "YOUR BRAIN SEES $9".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="p99" top="#FFE04A" bottom="#F29A1E" rays={{ x: 540, y: 1000, color: '#FFFFFF', o: 0.25 }} vig={0.2} />
    <g transform="rotate(-10 540 1050)" strokeLinejoin="round">
      <path d="M140 820 L760 820 L940 1050 L760 1280 L140 1280 Z" fill="#FFFFFF" stroke={INK} strokeWidth={14} />
      <circle cx={210} cy={1050} r={34} fill="#F29A1E" stroke={INK} strokeWidth={8} />
      <text x={420} y={1180} textAnchor="middle" style={{ font: '400 360px "Bebas Neue"' }} fill="#D8243A">$9</text>
      <text x={700} y={1080} textAnchor="middle" style={{ font: '400 150px "Bebas Neue"' }} fill="#D8243A" opacity={0.3}>.99</text>
    </g>
    <P id="magnifier" x={820} y={1380} s={380} r={-20} />
    <Say lines={[{ t: 'YOUR BRAIN', size: 200 }, { t: 'SEES $9', size: 260, color: '#D8243A' }]} x={540} y={180} ring="#FFFFFF" ink="#1B1B1F" />
  </Canvas2>
))

// # 19 — card works with $0: a card terminal flashing APPROVED over a $0.00 balance, a red fee sneaking out; "$0? APPROVED."
export const S_ZERO = S('Why Your Card Still Works With $0 in the Bank', 'szero',
  'A card terminal flashes green APPROVED over a phone showing $0.00, a red $35 FEE ticket printing out: "$0? APPROVED."', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="z0" top="#0A2A1A" bottom="#020A06" glow={{ x: 540, y: 1000, r: 520, color: '#3DDC84', o: 0.4 }} />
    <g transform="translate(540 1050)" strokeLinejoin="round">
      <rect x={-260} y={-360} width={520} height={720} rx={50} fill="#2A2F3A" stroke={INK} strokeWidth={12} />
      <rect x={-210} y={-310} width={420} height={260} rx={16} fill="#0A1A10" />
      <text x={0} y={-150} textAnchor="middle" style={{ font: '400 110px "Bebas Neue"' }} fill="#3DDC84">APPROVED</text>
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-180 + (k % 3) * 130} y={20 + Math.floor(k / 3) * 80} width={100} height={60} rx={10} fill="#4A505E" stroke={INK} strokeWidth={5} />)}
    </g>
    <BrandCard x={200} y={760} r={-20} s={0.35} a="#1B2A44" name="DEBIT" sub="BAL $0.00" />
    <g transform="translate(860 1400) rotate(10)"><rect x={-150} y={-90} width={300} height={180} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
      <text x={0} y={40} textAnchor="middle" style={{ font: '400 110px "Bebas Neue"' }} fill="#D8243A">$35 FEE</text></g>
    <Say lines={[{ t: '$0?', size: 300, color: '#FF5A5F' }, { t: 'APPROVED.', size: 220, color: '#3DDC84' }]} x={540} y={150} ring="#020A06" />
  </Canvas2>
))

// # 20 — free phone: a shiny phone labelled $0 DOWN chained to a 36-month calendar; "FREE FOR 36 MONTHS"
export const S_PHONE = S("Why Your Free Phone Isn't Really Free", 'sphone',
  'A shiny new phone with a $0 DOWN sticker, chained to a giant 36-month calendar: "FREE? FOR 36 MONTHS".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="ph" top="#FFB0D0" bottom="#C24A8A" rays={{ x: 540, y: 1000, color: '#FFFFFF', o: 0.2 }} vig={0.3} />
    <Phone x={400} y={1050} s={1.15} r={-8} screen="#3FA9F5">
      <rect x={-120} y={-80} width={240} height={160} rx={20} fill="#FFE04A" stroke={INK} strokeWidth={6} />
      <text x={0} y={30} textAnchor="middle" style={{ font: '400 90px "Bebas Neue"' }} fill="#B0306A">$0 DOWN</text>
    </Phone>
    {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={560 + k * 50} cy={1100 + k * 20} rx={30} ry={18} fill="none" stroke="#3A3F4A" strokeWidth={12} transform={`rotate(${k % 2 ? 60 : 0} ${560 + k * 50} ${1100 + k * 20})`} />)}
    <g transform="translate(860 1250) rotate(8)"><rect x={-170} y={-170} width={340} height={340} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
      <rect x={-170} y={-170} width={340} height={90} rx={20} fill="#D8243A" stroke={INK} strokeWidth={10} />
      <text x={0} y={110} textAnchor="middle" style={{ font: '400 180px "Bebas Neue"' }} fill="#1B1B1F">36</text>
      <text x={0} y={-105} textAnchor="middle" style={{ font: '400 60px "Bebas Neue"' }} fill="#FFFFFF">MONTHS</text></g>
    <Say lines={[{ t: 'FREE?', size: 280 }, { t: 'FOR 36 MONTHS', size: 160, color: '#FFE04A' }]} x={540} y={170} ring="#6A0E40" />
  </Canvas2>
))

// # 21 — savings account: a sleeping piggy bank with a snail-slow drip of one coin; "YOUR BANK KEEPS IT"
export const S_SAVINGS = S('Why Your Savings Account Pays Almost Nothing', 'ssavings',
  'A sleepy piggy bank snoring under a bank pillar while the bank pockets a big gold stack beside it: "THE BANK KEEPS IT".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="sv" top="#3A4AFF" bottom="#101A6A" glow={{ x: 760, y: 1200, r: 420, color: '#F2B632', o: 0.35 }} vig={0.35} />
    <Floor c={T} y={1440} color="#0A1048" />
    <P id="bank" x={760} y={900} s={620} o={0.9} />
    <P id="coin-stack" x={820} y={1260} s={380} />
    <P id="piggy-bank" x={300} y={1290} s={500} />
    <Stamp x={330} y={1060} t="Z z z" size={90} fill="#BFD0FF" />
    <Stamp x={300} y={1540} t="0.01%" size={100} fill="#FF6B7A" />
    <Say lines={[{ t: 'THE BANK', size: 230 }, { t: 'KEEPS IT', size: 240, color: '#F2B632' }]} x={540} y={180} ring="#0A1048" />
  </Canvas2>
))

// # 22 — gym 22 per spot: one treadmill with a fan of 22 gym cards behind it; "22 PEOPLE. 1 SPOT."
export const S_GYM22 = S('Your Gym Sells 22 Memberships Per Spot', 'sgym22',
  'One lonely treadmill spot under a spotlight with a huge fan of 22 gym membership cards spread behind it: "22 PEOPLE. 1 SPOT."', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="g22" top="#FF6A2A" bottom="#8A1A0A" spot={{ x: 540, o: 0.3 }} vig={0.35} />
    {Array.from({ length: 11 }, (_, k) => <g key={k} transform={`rotate(${-60 + k * 12} 540 1350)`}><rect x={460} y={700} width={160} height={250} rx={16} fill={k % 2 ? '#2F5FD0' : '#E8343A'} stroke={INK} strokeWidth={6} /><text x={540} y={790} textAnchor="middle" style={{ font: '400 50px "Bebas Neue"' }} fill="#FFFFFF">GYM</text></g>)}
    <g transform="translate(540 1300) scale(0.75)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-420 120 L360 120 L420 40 L-360 40 Z" fill="#2A2F3A" stroke={INK} strokeWidth={12} />
      <path d="M-420 120 L360 120 L360 170 L-420 170 Z" fill="#171B22" stroke={INK} strokeWidth={12} />
      <path d="M300 60 L250 -420 M380 60 L330 -420" stroke="#3A404D" strokeWidth={30} />
      <rect x={120} y={-520} width={340} height={150} rx={22} fill="#1F2430" stroke={INK} strokeWidth={12} />
    </g>
    <Say lines={[{ t: '22 PEOPLE.', size: 220 }, { t: '1 SPOT.', size: 260, color: '#FFE04A' }]} x={540} y={180} ring="#5A0E04" />
  </Canvas2>
))

// # 23 — index fund (Short): a pie of the S&P 500 where one giant slice is just 7 stocks; "1/3 IS 7 STOCKS"
export const S_INDEXS = S('Your Index Fund Is Less Diversified Than You Think', 'sindexs',
  'A big S&P 500 pie where one glowing third is labelled 7 STOCKS and the rest is 493 thin slivers: "1/3 IS 7 STOCKS".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="ixs" top="#1E7A5A" bottom="#06241A" glow={{ x: 540, y: 1050, r: 520, color: '#7CF0B0', o: 0.3 }} />
    <g transform="translate(540 1080)">
      {Array.from({ length: 24 }, (_, k) => { const a0 = -Math.PI / 2 + (2 * Math.PI) / 3 + (k / 24) * (4 * Math.PI / 3), a1 = a0 + (4 * Math.PI / 3) / 24, R = 380
        return <path key={k} d={`M0 0 L${Math.cos(a0) * R} ${Math.sin(a0) * R} A${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`} fill={k % 2 ? '#5A6A80' : '#4A5A70'} stroke={INK} strokeWidth={4} /> })}
      <g transform="translate(40 -30)"><path d={`M0 0 L0 -400 A400 400 0 0 1 ${Math.cos(Math.PI / 6) * 400} ${Math.sin(Math.PI / 6) * 400} Z`} fill="#F2B632" stroke={INK} strokeWidth={12} />
        <Stamp x={200} y={-40} t="7" size={220} fill="#5A3A08" ring="#F2B632" /></g>
      <Stamp x={-150} y={140} t="493" size={120} fill="#E6ECF5" ring="#2A3A50" />
    </g>
    <Say lines={[{ t: '1/3 IS', size: 260 }, { t: '7 STOCKS', size: 250, color: '#F2B632' }]} x={540} y={170} ring="#06241A" />
  </Canvas2>
))

export const SHORTS2 = [S_SALARY1, S_POPCORN, S_HOTDOG, S_TRIAL, S_BUFF64, S_99, S_ZERO, S_PHONE, S_SAVINGS, S_GYM22, S_INDEXS]
