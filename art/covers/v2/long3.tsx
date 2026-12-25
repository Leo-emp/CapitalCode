// ============================================================
// COVERS v2 — long videos, batch 3 (14). See kit.tsx for the rules.
// ============================================================
import React from 'react'
import { v2, Bg, Floor, Canvas2, Say, P, Crash, Bill, Coin, Spray, Stamp, Sign, Face, Disc, INK } from './kit'

const W = 'wide' as const
const L = (folder: string, id: string, concept: string, C: React.FC) => v2('long', folder, id, concept, C)

// # 29 — real estate: a house wearing a giant price tag that keeps climbing; "WHO SETS THIS PRICE?"
export const L_REALTY = L('How the Real Estate Market Actually Works', 'realty',
  'A pretty house wearing a giant swinging $420K price tag, a green arrow shooting up behind it: "WHO SETS THE PRICE?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="re" top="#FF8FB1" bottom="#C2306A" rays={{ x: 1380, y: 600, color: '#FFFFFF', o: 0.18 }} vig={0.3} />
    <Floor c={W} y={920} color="#8A1E4A" />
    <Crash pts={[[900, 900], [1100, 700], [1220, 760], [1450, 380], [1580, 430], [1800, 140]]} up w={34} />
    <P id="house" x={1280} y={660} s={720} />
    <g transform="rotate(14 1640 560)"><path d="M1500 470 L1780 470 L1840 560 L1780 650 L1500 650 Z" fill="#FFE04A" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      <circle cx={1530} cy={560} r={20} fill={INK} /><text x={1680} y={600} textAnchor="middle" style={{ font: '400 120px "Bebas Neue"' }} fill="#8A1E4A">$420K</text></g>
    <Say lines={[{ t: 'WHO SETS', size: 210 }, { t: 'THE PRICE?', size: 210, color: '#FFE04A' }]} x={450} y={210} ring="#6A0E36" />
  </Canvas2>
))

// # 30 — US national debt: a giant IOU note pinned on a globe, a tower of cash crumbling; "WHO DO WE OWE?"
export const L_NATDEBT = L('How the US National Debt Actually Works', 'natdebt',
  'A giant IOU note signed USA stretched over a globe at night, a tower of cash leaning beside it: "WHO DO WE OWE?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="nd" top="#0F1E4A" bottom="#04081A" glow={{ x: 1400, y: 560, r: 600, color: '#6FA8FF', o: 0.35 }} />
    <P id="globe" x={1480} y={560} s={820} />
    <g transform="translate(1300 560) rotate(-8)"><rect x={-300} y={-170} width={600} height={340} rx={14} fill="#F7F4EE" stroke={INK} strokeWidth={12} />
      <text x={0} y={-30} textAnchor="middle" style={{ font: '400 200px "Bebas Neue"' }} fill="#B22A3A">I.O.U.</text>
      <text x={60} y={110} textAnchor="middle" style={{ font: 'italic 400 70px serif' }} fill="#1B2A44">— USA</text></g>
    <P id="cash-stack" x={1800} y={840} s={420} r={8} />
    <Say lines={[{ t: 'WHO DO', size: 230 }, { t: 'WE OWE?', size: 250, color: '#FF5A5F' }]} x={450} y={190} ring="#04081A" />
  </Canvas2>
))

// # 31 — financial freedom steps: a glowing staircase up to an open door of sunrise light; "THE ORDER MATTERS"
export const L_FREEDOM = L('How to Reach Financial Freedom, Step by Step', 'freedom',
  'Five glowing numbered steps climb to an open door pouring out golden sunrise light: "THE ORDER MATTERS".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="fr" top="#5BC0FF" bottom="#1A5AB0" rays={{ x: 1700, y: 280, color: '#FFFFFF', o: 0.2 }} vig={0.3} />
    {[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={900 + k * 170} y={900 - k * 140} width={320} height={180 + k * 140} fill={['#FFE9A8', '#FFD86A', '#FFC23A', '#F2A81E', '#E08A10'][k]} stroke={INK} strokeWidth={10} />
      <text x={1060 + k * 170} y={990 - k * 140} textAnchor="middle" style={{ font: '400 110px "Bebas Neue"' }} fill="#7A3A08">{k + 1}</text></g>)}
    <rect x={1640} y={40} width={200} height={300} fill="#FFF6D0" stroke={INK} strokeWidth={12} />
    <path d="M1640 40 L1560 70 L1560 340 L1640 340 Z" fill="#8A5A2A" stroke={INK} strokeWidth={10} />
    <Say lines={[{ t: 'THE ORDER', size: 210 }, { t: 'MATTERS', size: 250, color: '#FFE04A' }]} x={440} y={210} ring="#0E3A7A" />
  </Canvas2>
))

// # 32 — saving to investing: a piggy bank sprouting a rocket and taking off; "STOP JUST SAVING"
export const L_SAVEINV = L('How to Turn Saving Into Investing (Step by Step)', 'saveinvest',
  'A pink piggy bank strapped to a rocket blasts off over a sleepy savings jar: "STOP JUST SAVING".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="si" top="#FFC8A2" bottom="#FF7A59" rays={{ x: 1400, y: 900, color: '#FFFFFF', o: 0.2 }} vig={0.25} />
    <P id="rocket" x={1450} y={430} s={820} r={22} />
    <P id="piggy-bank" x={1330} y={560} s={420} r={-10} />
    <P id="smoke" x={1180} y={900} s={420} />
    <Say lines={[{ t: 'STOP JUST', size: 200 }, { t: 'SAVING', size: 290, color: '#FFFFFF' }]} x={450} y={210} ring="#8A2E1A" ink="#FFE04A" />
  </Canvas2>
))

// # 33 — $1 million: an open briefcase of glowing cash; "$1M. FOREVER?"
export const L_MILLION = L('If I Had $1 Million to Invest Today', 'million',
  'An open briefcase stuffed with glowing cash under a spotlight, a gold $1,000,000 tag on the handle: "$1M. FOREVER?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="mil" top="#0F6A3A" bottom="#032012" spot={{ x: 1350, o: 0.3 }} glow={{ x: 1350, y: 620, r: 560, color: '#7CF0B0', o: 0.4 }} />
    <g transform="translate(1350 700)" strokeLinejoin="round">
      <path d="M-420 -260 L420 -260 L380 -420 L-380 -420 Z" fill="#3A2A1A" stroke={INK} strokeWidth={12} />
      <rect x={-440} y={-260} width={880} height={360} rx={30} fill="#5A3A22" stroke={INK} strokeWidth={12} />
      {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={-400 + k * 134} y={-250} width={120} height={300} rx={8} fill="#5FBF6A" stroke={INK} strokeWidth={6} /><rect x={-400 + k * 134} y={-150} width={120} height={36} fill="#E8D7A8" /></g>)}
    </g>
    <Sign x={1350} y={940} w={520} h={110} bg="#F2B632" t="$1,000,000" fg="#3A2A1A" size={90} />
    <Say lines={[{ t: '$1M.', size: 300, color: '#7CF0B0' }, { t: 'FOREVER?', size: 220 }]} x={430} y={170} ring="#032012" />
  </Canvas2>
))

// # 34 — funds compared: four jars with fee tags, one tiny 0.03% fee vs a monster 2% + 20%; "ONE ROBS YOU"
export const L_FUNDS = L('Index Funds vs Mutual Funds vs ETFs vs Hedge Funds, Explaine', 'funds',
  'Four money jars side by side: INDEX, ETF, MUTUAL and a hedge-fund jar with a bandit mask and a 2% + 20% tag: "ONE ROBS YOU".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="fn" top="#7A4DFF" bottom="#2A1480" rays={{ x: 1350, y: 900, color: '#FFFFFF', o: 0.14 }} vig={0.35} />
    <Floor c={W} y={920} color="#1E0E5A" />
    {[['INDEX', '0.03%', '#2FB86A'], ['ETF', '0.1%', '#3FA9F5'], ['MUTUAL', '1%', '#F2A81E'], ['HEDGE', '2%+20%', '#E5383B']].map(([t, f, c], k) => <g key={k}>
      <rect x={880 + k * 260} y={480} width={220} height={440} rx={30} fill={String(c)} stroke={INK} strokeWidth={10} />
      <Sign x={990 + k * 260} y={560} w={200} h={70} bg="#FFFFFF" t={String(t)} fg="#1E0E5A" size={56} />
      <Sign x={990 + k * 260} y={820} w={200} h={80} bg="#1E0E5A" t={String(f)} fg="#FFE04A" size={60} />
    </g>)}
    {/* # the bandit mask on the hedge jar */}
    <path d="M1660 640 Q1770 600 1880 640 L1870 700 Q1770 670 1670 700 Z" fill={INK} /><circle cx={1720} cy={665} r={14} fill="#FFFFFF" /><circle cx={1820} cy={665} r={14} fill="#FFFFFF" />
    <Say lines={[{ t: 'ONE', size: 260 }, { t: 'ROBS YOU', size: 220, color: '#FF6B7A' }]} x={420} y={200} ring="#1E0E5A" />
  </Canvas2>
))

// # 35 — Tesla's side hustle: Musk smug beside a red electric car while rival cars hand him cash; "RIVALS PAY TESLA"
export const L_TESLA = L("Tesla's Side Hustle Selling to Its Rivals", 'tesla',
  'A smug Elon Musk-like founder beside a sleek red electric car, cash flying in from the rivals behind him: "RIVALS PAY TESLA".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ts" top="#F4F4F4" bottom="#C8CCD4" vig={0.25} />
    <rect x={0} y={0} width={1920} height={90} fill="#E31937" />
    <P id="car" x={1080} y={760} s={620} />
    <Spray x={1100} y={500} dir={-1} n={3} s={0.85} />
    <Face look="musk" mood="smug" x={1580} y={760} s={0.95} />
    <Say lines={[{ t: 'RIVALS', size: 240, color: '#E31937' }, { t: 'PAY TESLA', size: 200 }]} x={450} y={220} ring="#FFFFFF" ink="#1B1B1F" />
  </Canvas2>
))

// # 36 — the 1% fee: a leaky bucket of savings, a gold stream draining out of a tiny 1% hole; "TINY FEE. HUGE LOSS."
export const L_FEE = L('The 1% Fee That Costs More Than You Save', 'fee1',
  'A big bucket of savings with a tiny hole marked 1% pouring a long gold stream away: "TINY FEE. HUGE LOSS."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="fee" top="#1FB5B0" bottom="#0B4A58" rays={{ x: 1300, y: 500, color: '#FFFFFF', o: 0.14 }} vig={0.35} />
    <P id="leaky-bucket" x={1280} y={480} s={820} />
    <path d="M1420 640 Q1560 760 1600 1080" fill="none" stroke="#F2B632" strokeWidth={46} strokeLinecap="round" />
    {[0, 1, 2].map((k) => <Coin key={k} x={1620 + k * 60} y={980 - k * 40} r={38} />)}
    <Sign x={1460} y={560} w={160} h={90} bg="#E5383B" t="1%" size={80} r={-8} />
    <Say lines={[{ t: 'TINY FEE.', size: 210 }, { t: 'HUGE LOSS.', size: 220, color: '#FFE04A' }]} x={450} y={220} ring="#08343F" />
  </Canvas2>
))

// # 37 — the rich borrow: a smug billionaire keeps his stock locked while a bank hands him cash; "NEVER SELL. BORROW."
export const L_BORROW = L("The Rich Don't Sell. They Borrow.", 'borrow',
  'A smug bald billionaire sits on a locked vault of stock while a bank shovels cash to him: "NEVER SELL. BORROW."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="br" top="#13233F" bottom="#05070C" glow={{ x: 1500, y: 600, r: 560, color: '#F2B632', o: 0.4 }} />
    <P id="vault-door" x={1250} y={720} s={560} />
    <P id="padlock" x={1250} y={720} s={200} />
    <Spray x={1100} y={420} dir={-1} n={3} s={0.8} />
    <Face look="bezos" mood="smug" x={1660} y={740} s={0.95} />
    <Say lines={[{ t: 'NEVER SELL.', size: 200 }, { t: 'BORROW.', size: 260, color: '#F2B632' }]} x={460} y={210} ring="#05070C" />
  </Canvas2>
))

// # 38 — the stock market: a charging bull smashing through a ticker board; "THE MONEY MACHINE"
export const L_STOCKS = L('The Stock Market Fully Explained for Beginners', 'stockmkt',
  'A giant green chart rockets up a glowing ticker board, a gold bull-shaped trophy at the top: "THE MONEY MACHINE".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="sm" top="#0E2A1E" bottom="#020A06" grid="#3DDC84" glow={{ x: 1400, y: 500, r: 600, color: '#3DDC84', o: 0.3 }} />
    <Crash pts={[[820, 960], [1000, 820], [1120, 880], [1300, 600], [1420, 660], [1620, 320], [1800, 160]]} up w={36} />
    <P id="chart-board" x={1300} y={560} s={560} o={0.0} />
    <P id="trophy" x={1580} y={620} s={420} />
    {[['AAPL', '+2.1%'], ['NVDA', '+4.8%'], ['MSFT', '+1.3%']].map(([a, b], k) => <Sign key={k} x={1000 + k * 330} y={200} w={310} h={100} bg="#0A1A12" t={`${a} ${b}`} fg="#3DDC84" size={66} />)}
    <Say lines={[{ t: 'THE MONEY', size: 210 }, { t: 'MACHINE', size: 260, color: '#3DDC84' }]} x={450} y={300} ring="#020A06" />
  </Canvas2>
))

// # 39 — car costs: a shiny car with a monster monthly price tag; "$1,072 A MONTH?"
export const L_CAR = L("What Your Car Really Costs (It's Not the Payment)", 'car',
  'A shiny red car on a showroom spotlight wearing a giant price tag: $1,072 A MONTH: "NOT THE PAYMENT".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="car" top="#2A3A5A" bottom="#0A0F1E" spot={{ x: 1300, o: 0.34 }} />
    <Floor c={W} y={900} color="#141A2A" />
    <P id="car" x={1250} y={740} s={860} />
    <g transform="translate(-160 0) rotate(-10 1650 380)"><path d="M1430 300 L1830 300 L1890 380 L1830 460 L1430 460 Z" fill="#FFE04A" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      <text x={1650} y={412} textAnchor="middle" style={{ font: '400 92px "Bebas Neue"' }} fill="#B3261E">$1,072/MO</text></g>
    <Say lines={[{ t: 'NOT THE', size: 200 }, { t: 'PAYMENT', size: 250, color: '#FF5A5F' }]} x={440} y={200} ring="#0A0F1E" />
  </Canvas2>
))

// # 40 — what a bank does: a vault door swung open — empty inside, cash flying out the back to borrowers; "IT'S NOT IN THERE"
export const L_BANK = L('What a Bank Really Does With Your Money', 'bank',
  'A giant bank vault door swings open on an almost empty vault, the cash flying out the back: "IT\'S NOT IN THERE".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="bk" top="#F2C23A" bottom="#C47A10" rays={{ x: 1350, y: 560, color: '#FFFFFF', o: 0.2 }} vig={0.3} />
    <circle cx={1280} cy={560} r={360} fill="#2A2E38" stroke={INK} strokeWidth={14} />
    <circle cx={1280} cy={560} r={300} fill="#14161C" />
    <P id="vault-door" x={1720} y={560} s={640} />
    <Spray x={1300} y={500} dir={-1} n={3} s={0.85} />
    <Say lines={[{ t: "IT'S NOT", size: 220 }, { t: 'IN THERE', size: 220, color: '#FFFFFF' }]} x={440} y={210} ring="#6A3A08" ink="#1B1B1F" />
  </Canvas2>
))

// # 41 — Spotify: the green disc spinning out a pile of cash, the artist gets one coin; "ARTISTS GET THIS?"
export const L_SPOTIFY = L('Where Your Spotify Money Actually Goes', 'spotify',
  'A giant green music disc spins out a big stack of cash to the label while the artist holds up one tiny coin: "ARTISTS GET THIS?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="sp" top="#121212" bottom="#000000" glow={{ x: 1400, y: 540, r: 600, color: '#1DB954', o: 0.4 }} />
    <Disc x={1380} y={520} r={360} />
    <P id="cash-stack" x={1770} y={860} s={440} />
    <Coin x={960} y={880} r={50} />
    <Stamp x={960} y={1010} t="$0.003" size={90} fill="#FFE04A" />
    <Say lines={[{ t: 'ARTISTS', size: 240, color: '#1DB954' }, { t: 'GET THIS?', size: 220 }]} x={460} y={200} ring="#000000" />
  </Canvas2>
))

// # 42 — who makes money from AI: a smug chip boss sits on a gold pile while a worried AI founder looks at red numbers; "ONE CLEAR WINNER"
export const L_AIMONEY = L('Who Is Actually Making Money From AI', 'aimoney',
  'A smug leather-jacket chip boss beside a glowing gold pile, a worried AI-lab founder behind with a red falling line: "ONE CLEAR WINNER".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="aim" top="#0A1A0A" bottom="#020502" glow={{ x: 1300, y: 600, r: 560, color: '#76B900', o: 0.4 }} />
    <Crash pts={[[1500, 220], [1620, 300], [1700, 260], [1880, 470]]} w={24} />
    <Face look="altman" mood="worried" x={1720} y={840} s={0.7} />
    <P id="treasure-chest" x={1000} y={830} s={420} />
    <Face look="jensen" mood="smug" x={1320} y={780} s={0.95} />
    <Say lines={[{ t: 'ONE CLEAR', size: 200 }, { t: 'WINNER', size: 260, color: '#76B900' }]} x={460} y={190} ring="#020502" />
  </Canvas2>
))

export const LONG3 = [L_REALTY, L_NATDEBT, L_FREEDOM, L_SAVEINV, L_MILLION, L_FUNDS, L_TESLA, L_FEE, L_BORROW, L_STOCKS, L_CAR, L_BANK, L_SPOTIFY, L_AIMONEY]
