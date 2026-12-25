// ============================================================
// COVERS v2 — long videos, batch 4 (12). See kit.tsx for the rules.
// ============================================================
import React from 'react'
import { v2, Bg, Floor, Canvas2, Say, P, Mascot, Crash, Bill, Coin, Spray, Stamp, Sign, Face, Phone, BrandCard, INK } from './kit'

const W = 'wide' as const
const L = (folder: string, id: string, concept: string, C: React.FC) => v2('long', folder, id, concept, C)

// # 43 — buybacks: a skyscraper sucking its own stock certificates back in through a giant vacuum; "BUYING ITSELF?"
export const L_BUYBACK = L('Why Companies Buy Back Their Own Stock', 'buyback',
  'A glass skyscraper sucks its own stock certificates back through a giant funnel at its top: "BUYING ITSELF?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="bb" top="#2FC6E0" bottom="#0B4A7A" rays={{ x: 1400, y: 300, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <Floor c={W} y={960} color="#08305A" />
    <P id="skyscraper" x={1400} y={620} s={900} />
    <path d="M1260 120 L1540 120 L1440 260 L1360 260 Z" fill="#3A3F4A" stroke={INK} strokeWidth={10} />
    {[[1000, 220, -20], [1120, 140, 15], [1780, 200, 20], [1680, 110, -12]].map(([x, y, r], k) => <P key={k} id="stock-certificate" x={x} y={y} s={230} r={r} />)}
    <Say lines={[{ t: 'BUYING', size: 250 }, { t: 'ITSELF?', size: 270, color: '#FFE04A' }]} x={450} y={190} ring="#08305A" />
  </Canvas2>
))

// # 44 — gift cards: a gift card fading into a ghost, its $50 flying to the store; "UNSPENT = THEIRS"
export const L_GIFT = L('Why Companies Love Selling You Gift Cards', 'giftcard',
  'A shiny $50 gift card with a bow, half fading away like a ghost while its cash flies into the store till: "UNSPENT = THEIRS".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="gf" top="#FF5C8A" bottom="#A0144A" rays={{ x: 1300, y: 560, color: '#FFFFFF', o: 0.18 }} vig={0.3} />
    <BrandCard x={1250} y={560} r={-8} s={0.95} a="#7A1E48" name="GIFT CARD" sub="$50.00" />
    <rect x={1260} y={200} width={520} height={760} fill="#FF5C8A" opacity={0.55} transform="rotate(-8 1250 560)" />
    <path d="M1180 260 Q1250 180 1320 260 Q1250 320 1180 260 Z" fill="#FFD23A" stroke={INK} strokeWidth={8} />
    <P id="shop-mini" x={1720} y={820} s={360} />
    <Spray x={1500} y={600} dir={1} n={2} s={0.8} />
    <Say lines={[{ t: 'UNSPENT', size: 230 }, { t: '= THEIRS', size: 230, color: '#FFE04A' }]} x={450} y={210} ring="#6A0E30" />
  </Canvas2>
))

// # 45 — subscriptions: a phone wrapped in chains of $9.99 tags; "RENT. FOREVER."
export const L_SUBS = L('Why Every App Now Wants a Monthly Subscription', 'subs',
  'A glowing phone wrapped in chains, every app icon wearing a $9.99/MO tag: "RENT. FOREVER."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="sb" top="#8A3DFF" bottom="#2A0E6A" glow={{ x: 1350, y: 540, r: 520, color: '#D8B4FF', o: 0.35 }} vig={0.4} />
    <Phone x={1350} y={560} s={1.25} r={-6} screen="#1A1040">
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-120 + (k % 3) * 90} y={-240 + Math.floor(k / 3) * 120} width={70} height={70} rx={16} fill={['#FF5C8A', '#3FA9F5', '#2FB86A', '#F2B632', '#E5383B', '#7A4DFF', '#1DB954', '#FF8A3D', '#2FC6E0'][k]} stroke={INK} strokeWidth={5} />)}
    </Phone>
    {Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={1000 + k * 100} cy={700 - k * 34} rx={40} ry={22} fill="none" stroke="#B8C0D0" strokeWidth={14} transform={`rotate(${k % 2 ? 50 : -20} ${1000 + k * 100} ${700 - k * 34})`} />)}
    {[[1050, 330, -14], [1680, 420, 12], [1620, 860, -8]].map(([x, y, r], k) => <Sign key={k} x={x} y={y} w={240} h={90} bg="#FFE04A" t="$9.99/MO" fg="#2A0E6A" size={62} r={r} />)}
    <Say lines={[{ t: 'RENT.', size: 280 }, { t: 'FOREVER.', size: 240, color: '#FFE04A' }]} x={440} y={200} ring="#1A0848" />
  </Canvas2>
))

// # 46 — Buffett buys the panic: a calm smiling Buffett while the market crashes red behind him; "BUY THE PANIC"
export const L_BUFFETT = L('Why Warren Buffett Buys When Everyone Is Scared', 'buffett',
  'A calm, smiling Warren Buffett-like investor in front of a red market crash and a stormy sky: "BUY THE PANIC".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="wb" top="#1A2440" bottom="#060A16" grid="#FF4D5E" />
    <P id="lightning" x={1150} y={220} s={320} />
    <Crash pts={[[900, 180], [1050, 260], [1150, 220], [1300, 520], [1420, 460], [1600, 800], [1900, 1000]]} w={36} />
    <Face look="buffett" mood="smiling" x={1500} y={760} s={1.0} />
    <Say lines={[{ t: 'BUY THE', size: 220 }, { t: 'PANIC', size: 300, color: '#FFD23A' }]} x={450} y={180} ring="#060A16" />
  </Canvas2>
))

// # 47 — higher salary, still broke: the hero holds a bigger paycheck that drains through his hands; "MORE PAY. STILL BROKE."
export const L_SALARY = L('Why a Higher Salary Can Still Leave You Broke', 'salary',
  'The shocked hero holds up a bigger RAISE paycheck while the cash slides straight off it into bills: "MORE PAY. STILL BROKE."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="sal" top="#C6F06A" bottom="#3E9A2E" rays={{ x: 1300, y: 600, color: '#FFFFFF', o: 0.2 }} vig={0.25} />
    <Floor c={W} y={940} color="#2A6A1E" />
    <Mascot pose="shock" face="shocked" x={1500} y={1260} s={1.8} />
    <P id="receipt" x={1050} y={700} s={420} r={-10} />
    <Stamp x={1050} y={640} t="RAISE" size={110} fill="#2E7A3A" ring="#FFFFFF" r={-10} />
    <Bill x={1050} y={930} r={20} s={0.8} /><Bill x={900} y={980} r={-14} s={0.75} />
    <Say lines={[{ t: 'MORE PAY.', size: 210 }, { t: 'STILL BROKE.', size: 190, color: '#B3261E' }]} x={450} y={190} ring="#FFFFFF" ink="#14381A" />
  </Canvas2>
))

// # 48 — Nvidia's $440B day: the green chip splitting in two over a red crash line; "-$440B IN ONE DAY"
const NV = '#76B900'
const ChipHalf: React.FC<{ side: -1 | 1 }> = ({ side }) => (
  <g>
    <path d={`M0 -330 L${side * 330} -330 L${side * 330} 330 L30 330 L-30 130 L40 -20 L-50 -150 Z`} fill="#1A2230" stroke={INK} strokeWidth={12} />
    {[-230, -120, -10, 100, 210].map((yy) => <path key={yy} d={`M${side * 300} ${yy} L${side * 170} ${yy} L${side * 140} ${yy + 30} L${side * 70} ${yy + 30}`} fill="none" stroke={NV} strokeWidth={10} />)}
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={side < 0 ? -380 : 330} y={-300 + k * 80} width={50} height={36} rx={6} fill="#D9B341" stroke={INK} strokeWidth={5} />)}
  </g>
)
export const L_NVSELL = L("Why the Stock Market Just Fell Nvidia's $440 Billion Day", 'nvsell',
  'Nvidia lost $440B in one day: a giant green-lit NVIDIA chip splits in two as a red crash line slashes behind it: "-$440B IN ONE DAY".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="nv" top="#3A0610" bottom="#070205" grid="#FF4D5E" glow={{ x: 1340, y: 560, r: 560, color: NV, o: 0.45 }} />
    <Crash pts={[[620, 160], [860, 230], [960, 190], [1110, 420], [1220, 360], [1420, 760], [1520, 700], [1880, 1040]]} />
    <g transform="translate(1340 580)">
      <g transform="translate(-40 10) rotate(-7)"><ChipHalf side={-1} /></g>
      <g transform="translate(60 40) rotate(8)"><ChipHalf side={1} /></g>
      <g transform="rotate(-2)"><rect x={-230} y={-110} width={460} height={200} rx={18} fill="#0B1408" stroke={NV} strokeWidth={12} />
        <text x={0} y={40} textAnchor="middle" style={{ font: '400 150px "Bebas Neue"', letterSpacing: 6 }} fill={NV}>NVIDIA</text></g>
    </g>
    <Say lines={[{ t: '-$440B', size: 290, color: '#FF4D5E' }, { t: 'IN ONE DAY', size: 150 }]} x={430} y={330} ring="#2A0410" />
  </Canvas2>
))

// # 49 — already paying for AI: a phone bill with a hidden AI robot charge peeking out; "YOU'RE ALREADY PAYING"
export const L_AIBUNDLE = L("You're Already Paying for AI, Even If You Never Use It", 'aibundle',
  'A friendly AI robot head peeks out from inside a monthly bill, a magnifier showing the hidden +AI line: "ALREADY PAYING".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="aib" top="#4FA3FF" bottom="#123A8A" rays={{ x: 1300, y: 560, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <g transform="translate(1250 600) rotate(-6)"><rect x={-280} y={-360} width={560} height={720} rx={14} fill="#F7F4EE" stroke={INK} strokeWidth={12} />
      <text x={0} y={-260} textAnchor="middle" style={{ font: '400 96px "Bebas Neue"' }} fill="#1B2A44">MONTHLY BILL</text>
      {[-170, -100, -30, 40].map((yy) => <rect key={yy} x={-210} y={yy} width={420} height={26} rx={6} fill="#C8CDD6" />)}
      <rect x={-220} y={120} width={440} height={120} rx={12} fill="#FFE1E1" stroke="#D8243A" strokeWidth={8} />
      <text x={0} y={210} textAnchor="middle" style={{ font: '400 110px "Bebas Neue"' }} fill="#D8243A">+ AI $30/YR</text></g>
    <P id="robot-head" x={1640} y={360} s={420} r={12} />
    <P id="magnifier" x={1500} y={800} s={460} r={-20} />
    <Say lines={[{ t: 'ALREADY', size: 240 }, { t: 'PAYING', size: 280, color: '#FFE04A' }]} x={440} y={200} ring="#0E2A6A" />
  </Canvas2>
))

// # 50 — Uber: a cheap ride whose car is carried by a giant investor money bag; "INVESTORS PAID IT"
export const L_UBER = L('Your Cheap Uber Rides Were Paid For by Investors', 'uber',
  'A black ride-share car rides on top of a giant bulging investor money bag on a night street, a $9 fare sign above: "INVESTORS PAID IT".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ub" top="#1B1B1F" bottom="#000000" glow={{ x: 1350, y: 640, r: 560, color: '#06C167', o: 0.3 }} />
    <Floor c={W} y={960} color="#0A0A0C" edge="#06C167" />
    <P id="money-bag" x={1350} y={760} s={720} />
    <P id="car" x={1350} y={380} s={640} />
    <Sign x={1700} y={220} w={260} h={110} bg="#FFFFFF" t="$9 RIDE" fg="#000000" size={80} r={8} />
    <Say lines={[{ t: 'INVESTORS', size: 210 }, { t: 'PAID IT', size: 260, color: '#06C167' }]} x={450} y={210} ring="#000000" />
  </Canvas2>
))

// # 51 — crypto dollar interest: a stablecoin dollar coin dripping interest coins into someone else's vault; "NOT YOURS."
export const L_CRYPTO = L('Your Crypto Dollar Earns Interest. Just Not for You.', 'cryptodollar',
  'A giant glowing crypto dollar coin drips gold interest coins into a locked issuer vault, not the owner: "INTEREST? NOT YOURS."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="cd" top="#3A2AFF" bottom="#100A5A" glow={{ x: 1250, y: 460, r: 520, color: '#7AD0FF', o: 0.4 }} vig={0.35} />
    <g><circle cx={1200} cy={440} r={260} fill="#2775CA" stroke={INK} strokeWidth={14} /><circle cx={1200} cy={440} r={200} fill="none" stroke="#FFFFFF" strokeWidth={14} />
      <text x={1200} y={540} textAnchor="middle" style={{ font: '400 300px "Bebas Neue"' }} fill="#FFFFFF">$</text></g>
    <P id="vault-door" x={1680} y={800} s={420} />
    {[0, 1, 2].map((k) => <Coin key={k} x={1360 + k * 100} y={660 + k * 50} r={40} t="%" />)}
    <Say lines={[{ t: 'INTEREST?', size: 210 }, { t: 'NOT YOURS.', size: 220, color: '#FF6B7A' }]} x={450} y={210} ring="#0A0640" />
  </Canvas2>
))

// # 52 — free stock app: a phone saying FREE while a sneaky hand pulls a coin from every trade; "YOU'RE THE PRODUCT"
export const L_STOCKAPP = L('Your Free Stock App Gets Paid Every Time You Trade', 'stockapp',
  'A phone glowing green with a big FREE button while a sneaky hand reaches out from behind it, pinching a coin from each trade: "YOU\'RE THE PRODUCT".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="sa" top="#D8FF4A" bottom="#3EA82E" rays={{ x: 1300, y: 560, color: '#FFFFFF', o: 0.22 }} vig={0.25} />
    <Phone x={1250} y={560} s={1.25} r={6} screen="#0A1A10">
      <rect x={-120} y={-60} width={240} height={110} rx={55} fill="#3DDC84" stroke={INK} strokeWidth={6} />
      <text x={0} y={20} textAnchor="middle" style={{ font: '400 90px "Bebas Neue"' }} fill="#0A1A10">FREE</text>
      <path d="M-120 180 L-60 120 L0 150 L60 60 L120 90" fill="none" stroke="#3DDC84" strokeWidth={10} />
    </Phone>
    {/* # the sneaky hand from the right edge pinching a coin */}
    <path d="M1920 560 L1620 600 Q1560 610 1570 650 Q1590 690 1640 670 L1920 660 Z" fill="#1E2638" stroke={INK} strokeWidth={10} />
    <path d="M1620 600 Q1540 560 1520 620 Q1540 680 1600 660" fill="#E8B990" stroke={INK} strokeWidth={8} />
    <Coin x={1500} y={600} r={44} />
    <Say lines={[{ t: "YOU'RE THE", size: 200 }, { t: 'PRODUCT', size: 260, color: '#FFFFFF' }]} x={450} y={210} ring="#1E5A14" ink="#14281A" />
  </Canvas2>
))

// # 53 — index fund less diversified: a basket of eggs where 7 giant golden eggs crush the rest; "JUST 7 STOCKS?"
export const L_INDEX = L('Your Index Fund Is Less Diversified Than You Think', 'indexfund',
  'An index fund basket where seven giant golden eggs crowd out hundreds of tiny ones: "JUST 7 STOCKS?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ix" top="#FFE27A" bottom="#E0A010" rays={{ x: 1350, y: 700, color: '#FFFFFF', o: 0.22 }} vig={0.25} />
    <Floor c={W} y={940} color="#B07A08" />
    {[[1080, 520], [1250, 470], [1420, 500], [1590, 530], [1160, 640], [1340, 620], [1510, 650]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={95} ry={125} fill="#F2B632" stroke={INK} strokeWidth={10} /><ellipse cx={x - 30} cy={y - 50} rx={22} ry={34} fill="#FFFFFF" opacity={0.5} /></g>)}
    {Array.from({ length: 18 }, (_, k) => <ellipse key={k} cx={1000 + k * 40} cy={755 + (k % 2) * 8} rx={16} ry={22} fill="#F7F4EE" stroke={INK} strokeWidth={4} />)}
    <path d="M920 740 L1780 740 L1700 980 L1000 980 Z" fill="#8A5A2A" stroke={INK} strokeWidth={12} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${960 + k * 10} ${780 + k * 50} L${1740 - k * 10} ${780 + k * 50}`} stroke="#5A3A1A" strokeWidth={8} />)}
    <Sign x={1340} y={880} w={360} h={90} bg="#FFFFFF" t="S&P 500" fg="#5A3A1A" size={70} />
    <Say lines={[{ t: 'JUST', size: 240 }, { t: '7 STOCKS?', size: 240, color: '#FFFFFF' }]} x={440} y={200} ring="#6A3A08" ink="#2A1A08" />
  </Canvas2>
))

// # 54 — shrinkflation: a big chip bag with a tiny handful inside, same price tag; "LESS CHIPS. SAME PRICE."
export const L_SHRINK = L("Your Snacks Are Shrinking. Here's What It Really Costs You.", 'shrink',
  'A huge puffy chip bag cut open to show a sad tiny handful of chips inside, the same $4.99 price tag: "LESS CHIPS. SAME PRICE."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="sh" top="#FF4A3A" bottom="#9A1010" rays={{ x: 1300, y: 560, color: '#FFE04A', o: 0.18 }} vig={0.3} />
    <g transform="translate(1250 560) rotate(-5)" strokeLinejoin="round">
      <path d="M-300 -360 L300 -360 L320 -300 L340 330 L320 380 L-320 380 L-340 330 L-320 -300 Z" fill="#FFD23A" stroke={INK} strokeWidth={12} />
      <path d="M-300 -360 L-280 -330 L-250 -360 L-220 -330 L-190 -360 L-160 -330 L-130 -360 L-100 -330 L-70 -360 L-40 -330 L-10 -360 L20 -330 L50 -360 L80 -330 L110 -360 L140 -330 L170 -360 L200 -330 L230 -360 L260 -330 L300 -360" fill="none" stroke={INK} strokeWidth={8} />
      <text x={0} y={-120} textAnchor="middle" style={{ font: '400 190px "Bebas Neue"' }} fill="#D8243A">CHIPS</text>
      {/* # the cut-open window showing mostly air */}
      <rect x={-220} y={-20} width={440} height={340} rx={20} fill="#2A1A10" stroke={INK} strokeWidth={10} />
      {[[-60, 270], [10, 280], [80, 265]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={46} ry={26} fill="#F2B632" stroke={INK} strokeWidth={6} />)}
      <text x={0} y={140} textAnchor="middle" style={{ font: '400 90px "Bebas Neue"' }} fill="#5A4A40">AIR</text>
    </g>
    <Sign x={1680} y={300} w={260} h={120} bg="#FFFFFF" t="$4.99" fg="#9A1010" size={96} r={10} />
    <Say lines={[{ t: 'LESS CHIPS.', size: 200 }, { t: 'SAME PRICE.', size: 200, color: '#FFE04A' }]} x={450} y={220} ring="#5A0808" />
  </Canvas2>
))

export const LONG4 = [L_BUYBACK, L_GIFT, L_SUBS, L_BUFFETT, L_SALARY, L_NVSELL, L_AIBUNDLE, L_UBER, L_CRYPTO, L_STOCKAPP, L_INDEX, L_SHRINK]
