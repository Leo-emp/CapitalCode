// ============================================================
// COVERS v2 — long videos, batch 2 (14). See kit.tsx for the rules.
// ============================================================
import React from 'react'
import { v2, Bg, Floor, Canvas2, Say, P, Crash, Bill, Coin, Spray, Stamp, Sign, Face, INK } from './kit'

const W = 'wide' as const
const L = (folder: string, id: string, concept: string, C: React.FC) => v2('long', folder, id, concept, C)

// # 15 — casinos: a slot machine paying "777" while the house vault behind swallows far more; "YOU WIN. THEY WIN."
export const L_CASINO = L('How Casinos Win Even When You Win', 'casino',
  'A glowing slot machine hits 777 and spits coins while a giant golden house vault behind it fills up: "YOU WIN. THEY WIN."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="cas" top="#B0102A" bottom="#3A0410" rays={{ x: 1350, y: 520, color: '#FFD23A', o: 0.18 }} vig={0.5} />
    <P id="vault-door" x={1600} y={470} s={760} o={0.9} />
    <g transform="translate(1180 600)" strokeLinejoin="round">
      <rect x={-230} y={-330} width={460} height={660} rx={40} fill="#E8B33A" stroke={INK} strokeWidth={12} />
      <rect x={-190} y={-200} width={380} height={190} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
      {[-125, 0, 125].map((dx) => <text key={dx} x={dx} y={-55} textAnchor="middle" style={{ font: '400 150px "Bebas Neue"' }} fill="#D8243A">7</text>)}
      <rect x={-200} y={-300} width={400} height={70} rx={12} fill="#D8243A" stroke={INK} strokeWidth={8} /><text x={0} y={-245} textAnchor="middle" style={{ font: '400 60px "Bebas Neue"' }} fill="#FFE04A">JACKPOT</text>
      <path d="M230 -150 L300 -150 L300 -260" fill="none" stroke={INK} strokeWidth={16} /><circle cx={300} cy={-280} r={30} fill="#D8243A" stroke={INK} strokeWidth={8} />
    </g>
    {[0, 1, 2, 3, 4, 5].map((k) => <Coin key={k} x={1000 + k * 75} y={990 - (k % 2) * 30} r={40} />)}
    <Say lines={[{ t: 'YOU WIN.', size: 220 }, { t: 'THEY WIN.', size: 230, color: '#FFD23A' }]} x={460} y={210} ring="#3A0410" />
  </Canvas2>
))

// # 16 — credit scores: a giant score gauge, needle shaking into red at 580; "WHO DECIDES THIS?"
export const L_CREDIT = L('How Credit Scores Actually Work', 'credit',
  'A giant credit score gauge from red to green, the needle stuck in the red at 580: "WHO DECIDES THIS?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="crd" top="#1BA6A0" bottom="#0B4A5A" rays={{ x: 1350, y: 800, color: '#FFFFFF', o: 0.14 }} vig={0.35} />
    <g transform="translate(1350 820)" strokeLinejoin="round">
      {['#E5383B', '#F2843A', '#F2C23A', '#9BD34A', '#2FB86A'].map((c, k) => {
        const a0 = Math.PI + (k / 5) * Math.PI, a1 = Math.PI + ((k + 1) / 5) * Math.PI, R = 520, r = 330
        return <path key={k} d={`M${Math.cos(a0) * R} ${Math.sin(a0) * R} A${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R} L${Math.cos(a1) * r} ${Math.sin(a1) * r} A${r} ${r} 0 0 0 ${Math.cos(a0) * r} ${Math.sin(a0) * r} Z`} fill={c} stroke={INK} strokeWidth={10} />
      })}
      <path d="M0 0 L-380 -170" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M0 0 L-380 -170" stroke="#FFFFFF" strokeWidth={18} strokeLinecap="round" />
      <circle r={60} fill="#1B2A44" stroke={INK} strokeWidth={10} />
      <rect x={-160} y={40} width={320} height={150} rx={20} fill="#1B2A44" stroke={INK} strokeWidth={10} />
      <text x={0} y={160} textAnchor="middle" style={{ font: '400 140px "Bebas Neue"' }} fill="#FF5A5F">580</text>
    </g>
    <Say lines={[{ t: 'WHO', size: 230 }, { t: 'DECIDES THIS?', size: 170, color: '#FFE04A' }]} x={420} y={170} ring="#0B3A48" />
  </Canvas2>
))

// # 17 — Google: a search bar with an auction gavel slamming "SOLD"; "SOLD. EVERY SEARCH."
export const L_GOOGLE = L('How Google Makes Money From Your Searches', 'google',
  'A huge white search bar in Google colours, an auction gavel slams down on it with a red SOLD stamp: "SOLD. EVERY SEARCH."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ggl" top="#FFFFFF" bottom="#E6ECF5" vig={0.15} />
    {/* # Google colour bars at the bottom */}
    {['#4285F4', '#EA4335', '#FBBC05', '#34A853'].map((c, k) => <rect key={k} x={k * 480} y={1040} width={480} height={40} fill={c} />)}
    <g transform="translate(1250 600) rotate(-4)"><rect x={-560} y={-90} width={1120} height={180} rx={90} fill="#FFFFFF" stroke={INK} strokeWidth={12} />
      <circle cx={-470} cy={0} r={38} fill="none" stroke="#4285F4" strokeWidth={14} /><path d="M-442 28 L-410 60" stroke="#4285F4" strokeWidth={14} strokeLinecap="round" />
      <text x={-380} y={30} style={{ font: '400 90px "Bebas Neue"' }} fill="#5A6270">best credit card</text></g>
    <P id="gavel" x={1500} y={340} s={560} r={-20} />
    <Stamp x={1050} y={880} t="SOLD" size={220} fill="#EA4335" ring="#FFFFFF" r={-10} />
    <Say lines={[{ t: 'SOLD.', size: 280, color: '#EA4335' }, { t: 'EVERY SEARCH.', size: 150, color: '#4285F4' }]} x={420} y={180} ring="#FFFFFF" ink="#1B2A44" />
  </Canvas2>
))

// # 18 — inflation: a $100 bill shrinking inside a giant inflating price balloon; "YOUR $100 SHRANK"
export const L_INFLATE = L('How Inflation Actually Works', 'inflation',
  'A giant red price balloon swells over a tiny shrinking $100 bill: "YOUR $100 SHRANK".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="inf" top="#FF9A3C" bottom="#D8432F" rays={{ x: 1350, y: 500, color: '#FFFFFF', o: 0.2 }} vig={0.3} />
    <P id="inflation-balloon" x={1380} y={440} s={950} />
    <Bill x={1380} y={940} s={1.2} r={-6} />
    <Stamp x={1380} y={420} t="PRICES" size={130} fill="#FFFFFF" ring="#8A1A10" />
    <Say lines={[{ t: 'YOUR $100', size: 210 }, { t: 'SHRANK', size: 280, color: '#FFE04A' }]} x={440} y={190} ring="#8A1A10" />
  </Canvas2>
))

// # 19 — inflation deep dive: a grocery receipt so long it unrolls off the table; "WHO STOLE YOUR RAISE?"
export const L_INFLATED = L('How Inflation Actually Works The Deep Dive', 'inflationdeep',
  'A grocery receipt so long it unrolls off the counter onto the floor, total circled in red: "WHO STOLE YOUR RAISE?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="infd" top="#BDF2D5" bottom="#4FBF8A" vig={0.25} />
    <Floor c={W} y={880} color="#2E8A5E" />
    <P id="grocery-basket" x={1650} y={720} s={480} />
    <path d="M1180 140 L1440 140 L1440 700 Q1440 900 1260 960 L1000 1040 L920 900 L1180 820 Z" fill="#FFFFFF" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {[200, 260, 320, 380, 440, 500, 560].map((y) => <rect key={y} x={1210} y={y} width={200} height={20} rx={5} fill="#C8CDD6" />)}
    <text x={1310} y={680} textAnchor="middle" style={{ font: '400 100px "Bebas Neue"' }} fill="#D8243A">$287.40</text>
    <ellipse cx={1310} cy={650} rx={150} ry={70} fill="none" stroke="#D8243A" strokeWidth={10} />
    <Say lines={[{ t: 'WHO STOLE', size: 200 }, { t: 'YOUR RAISE?', size: 200, color: '#D8243A' }]} x={470} y={210} ring="#FFFFFF" ink="#0E3A28" />
  </Canvas2>
))

// # 20 — insurance: the insurer's giant umbrella over a growing gold pile of premiums it invests; "PAID BEFORE YOU CLAIM"
export const L_INSURE = L('How Insurance Companies Actually Make Money', 'insure',
  'Premium bills rain into a huge vault under the insurer umbrella and grow into a gold mountain: "THEY GET PAID FIRST".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ins" top="#4D6BFF" bottom="#1A2A8A" rays={{ x: 1380, y: 300, color: '#FFFFFF', o: 0.14 }} vig={0.35} />
    <P id="umbrella" x={1380} y={380} s={900} />
    <P id="treasure-chest" x={1380} y={790} s={640} />
    <Bill x={1100} y={160} r={-20} s={0.8} /><Bill x={1700} y={200} r={18} s={0.8} /><Bill x={1450} y={120} r={6} s={0.7} />
    <Say lines={[{ t: 'THEY GET', size: 200 }, { t: 'PAID FIRST', size: 220, color: '#FFE04A' }]} x={450} y={230} ring="#14207A" />
  </Canvas2>
))

// # 21 — mortgages: a cosy house at golden hour chained to a giant bank, the payment mostly flying to the bank; "MOSTLY INTEREST"
export const L_MORTGAGE = L('How Mortgages Actually Work (Explained Simply)', 'mortgage',
  'A cosy house at golden hour chained to a looming bank; most of the cash from the house flies to the bank: "MOSTLY INTEREST".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="mg" top="#FF8A5B" bottom="#FFD08A" vig={0.3} />
    <Floor c={W} y={900} color="#C46A3A" />
    <P id="bank" x={1640} y={520} s={760} o={0.95} />
    <P id="house" x={1000} y={700} s={520} />
    {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1180 + k * 60} cy={720 - k * 20} rx={32} ry={18} fill="none" stroke="#3A3F4A" strokeWidth={12} transform={`rotate(${k % 2 ? 60 : -20} ${1180 + k * 60} ${720 - k * 20})`} />)}
    <Bill x={1300} y={400} r={-10} s={0.8} /><Bill x={1420} y={330} r={8} s={0.8} /><Bill x={1180} y={470} r={-18} s={0.7} />
    <Say lines={[{ t: 'MOSTLY', size: 240 }, { t: 'INTEREST', size: 240, color: '#8A1A10' }]} x={430} y={190} ring="#FFFFFF" ink="#3A1A0E" />
  </Canvas2>
))

// # 22 — private equity: a giant suited hand lifts a whole shop off the street on a LOAN tag; "BUY. LOAD DEBT. SELL."
export const L_PE = L('How Private Equity Actually Works', 'pe',
  'A giant gold-cufflinked hand lifts a whole shop off the street, a heavy LOAN weight chained under it: "BUY. DEBT. SELL."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="pe" top="#2A2A33" bottom="#0B0B10" glow={{ x: 1350, y: 480, r: 560, color: '#E8B33A', o: 0.35 }} />
    <P id="shop-mini" x={1400} y={470} s={760} />
    <P id="crane" x={1000} y={420} s={760} />
    <path d="M1180 120 L1350 120 L1350 200" fill="none" stroke={INK} strokeWidth={10} />
    {/* # chain + LOAN weight */}
    {Array.from({ length: 4 }, (_, k) => <ellipse key={k} cx={1350} cy={800 + k * 40} rx={18} ry={26} fill="none" stroke="#6A7080" strokeWidth={10} />)}
    <path d="M1200 960 L1500 960 L1460 1060 L1240 1060 Z" fill="#3A3F4A" stroke={INK} strokeWidth={10} /><text x={1350} y={1040} textAnchor="middle" style={{ font: '400 80px "Bebas Neue"' }} fill="#FF5A5F">LOAN</text>
    <Say lines={[{ t: 'BUY.', size: 200 }, { t: 'DEBT.', size: 200, color: '#FF5A5F' }, { t: 'SELL.', size: 200, color: '#E8B33A' }]} x={430} y={110} ring="#0B0B10" />
  </Canvas2>
))

// # 23 — recessions: a row of little shops falling like dominoes; "ONE FALLS. ALL FALL."
export const L_RECESS = L('How Recessions Actually Work', 'recession',
  'A row of little shops tipping over like dominoes under a storm cloud, the first one already crashing: "ONE FALLS. ALL FALL."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="rec" top="#5A6A80" bottom="#1E2633" vig={0.45} />
    <Floor c={W} y={900} color="#141A24" />
    {[[1250, 170, 120], [1380, 130, 150], [1520, 170, 120], [1390, 210, 130]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#2A3240" stroke={INK} strokeWidth={8} />)}
    <P id="lightning" x={1350} y={330} s={260} />
    {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`rotate(${[0, 6, 16, 34, 62][k]} ${1820 - k * 210} 900)`}><P id="shop-mini" x={1820 - k * 210} y={760} s={300} /></g>)}
    <Say lines={[{ t: 'ONE FALLS.', size: 200 }, { t: 'ALL FALL.', size: 230, color: '#FF6B5A' }]} x={470} y={200} ring="#141A24" />
  </Canvas2>
))

// # 24 — retirement accounts: three glowing jars labelled 401(K), IRA, ROTH, one overflowing; "WHICH ONE WINS?"
export const L_RETIRE = L('How Retirement Accounts Actually Work 401(k), IRA and Roth', 'retire',
  'Three glass jars labelled 401(K), IRA and ROTH on a greenhouse shelf; the ROTH jar overflows with gold: "WHICH ONE WINS?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ret" top="#A8F0C0" bottom="#2FA36A" rays={{ x: 1350, y: 400, color: '#FFFFFF', o: 0.2 }} vig={0.25} />
    <Floor c={W} y={900} color="#1E6A44" />
    {[['401(K)', 1000, 0.55], ['IRA', 1330, 0.7], ['ROTH', 1680, 1]].map(([t, x, f], k) => <g key={k}>
      <rect x={Number(x) - 140} y={430} width={280} height={470} rx={40} fill="#E8FFF2" opacity={0.55} stroke={INK} strokeWidth={10} />
      <rect x={Number(x) - 124} y={900 - 440 * Number(f)} width={248} height={440 * Number(f) - 16} rx={30} fill="#F2B632" stroke="#B8801A" strokeWidth={6} />
      <rect x={Number(x) - 120} y={400} width={240} height={50} rx={12} fill="#2A3A30" stroke={INK} strokeWidth={8} />
      <Sign x={Number(x)} y={690} w={220} h={90} bg="#FFFFFF" t={String(t)} fg="#1E4A30" size={70} />
    </g>)}
    {[0, 1, 2].map((k) => <Coin key={k} x={1620 + k * 60} y={380 - k * 30} r={40} />)}
    <Say lines={[{ t: 'WHICH', size: 230 }, { t: 'ONE WINS?', size: 200, color: '#FFE04A' }]} x={430} y={210} ring="#14502E" />
  </Canvas2>
))

// # 25 — social security: a cracked piggy bank labelled SOCIAL SECURITY draining coins; "RUNNING OUT?"
export const L_SOCIAL = L('How Social Security Actually Works', 'social',
  'A giant cracked piggy bank stamped SOCIAL SECURITY leaks coins onto the floor under a spotlight: "RUNNING OUT?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ss" top="#1E3A8A" bottom="#0A1540" spot={{ x: 1350, o: 0.28 }} glow={{ x: 1350, y: 600, r: 520, color: '#FF5A5F', o: 0.25 }} />
    <Floor c={W} y={920} color="#0A0F2A" />
    <P id="piggy-bank" x={1350} y={600} s={900} />
    <P id="cracks" x={1300} y={560} s={480} />
    {[0, 1, 2, 3].map((k) => <Coin key={k} x={1050 + k * 90} y={980 - (k % 2) * 20} r={38} />)}
    <Sign x={1350} y={300} w={640} h={110} bg="#B22A3A" t="SOCIAL SECURITY" size={78} />
    <Say lines={[{ t: 'RUNNING', size: 240 }, { t: 'OUT?', size: 300, color: '#FF5A5F' }]} x={440} y={170} ring="#0A1540" />
  </Canvas2>
))

// # 26 — tax brackets: a pay-rise envelope on a ladder, the myth that a raise costs you money; "RAISE = LESS PAY?"
export const L_TAX = L('How Tax Brackets Actually Work', 'tax',
  'A paycheck marked RAISE climbs a giant tax ladder, a 22% tag glowing on the next rung: "RAISE = LESS PAY?"', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="tx" top="#3BB273" bottom="#0F5A36" rays={{ x: 1350, y: 900, color: '#FFFFFF', o: 0.14 }} vig={0.35} />
    <P id="ladder" x={1400} y={540} s={1000} />
    {[['10%', 900], ['12%', 720], ['22%', 540], ['24%', 360]].map(([t, y], k) => <Sign key={k} x={1700} y={Number(y)} w={200} h={90} bg={k === 2 ? '#FFE04A' : '#FFFFFF'} t={String(t)} fg="#0F5A36" size={70} />)}
    <P id="tax-form" x={1180} y={520} s={420} r={-10} />
    <Stamp x={1180} y={480} t="RAISE" size={100} fill="#D8243A" ring="#FFFFFF" r={-10} />
    <Say lines={[{ t: 'RAISE =', size: 220 }, { t: 'LESS PAY?', size: 230, color: '#FFE04A' }]} x={450} y={210} ring="#0A3A22" />
  </Canvas2>
))

// # 27 — the economy: a whole little world (factory, shop, bank) turning on giant gears around a globe; "THE WHOLE GAME"
export const L_ECON = L('How the Economy Actually Works Basic Economics in 9 Minutes', 'economy',
  'A globe turning on giant brass gears, a factory, a shop and a bank riding on its top like a toy town: "THE WHOLE GAME".', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="ec" top="#FFB347" bottom="#E0601E" rays={{ x: 1380, y: 560, color: '#FFFFFF', o: 0.2 }} vig={0.3} />
    {[[1180, 820, 200], [1620, 830, 170]].map(([x, y, r], k) => <g key={k}><circle cx={x} cy={y} r={r} fill="#C9902E" stroke={INK} strokeWidth={12} />
      {Array.from({ length: 10 }, (_, j) => <rect key={j} x={x - 26} y={y - r - 40} width={52} height={60} rx={8} fill="#C9902E" stroke={INK} strokeWidth={8} transform={`rotate(${j * 36} ${x} ${y})`} />)}<circle cx={x} cy={y} r={r * 0.3} fill="#8A5A1A" stroke={INK} strokeWidth={8} /></g>)}
    <P id="globe" x={1400} y={500} s={700} />
    <P id="factory" x={1150} y={250} s={300} /><P id="shop-mini" x={1400} y={170} s={260} /><P id="bank" x={1650} y={250} s={300} />
    <Say lines={[{ t: 'THE WHOLE', size: 200 }, { t: 'GAME', size: 320, color: '#FFFFFF' }]} x={450} y={190} ring="#8A2E08" ink="#FFE04A" />
  </Canvas2>
))

// # 28 — the Fed: a stern central banker with a hand on a giant RATES lever; "12 PEOPLE. YOUR MONEY."
export const L_FED = L('How the Federal Reserve Actually Works', 'fed',
  'A stern grey-haired central banker grips a giant red RATES lever beside a marble Fed building: "12 PEOPLE. YOUR MONEY."', () => (
  <Canvas2 c={W}>
    <Bg c={W} id="fed" top="#7A1530" bottom="#2A0410" glow={{ x: 1400, y: 500, r: 600, color: '#FFB0B0', o: 0.2 }} />
    <P id="bank" x={1600} y={480} s={820} o={0.55} />
    <g transform="translate(1180 700)"><rect x={-60} y={-40} width={120} height={300} rx={14} fill="#3A3F4A" stroke={INK} strokeWidth={10} />
      <g transform="rotate(-25 0 0)"><rect x={-18} y={-420} width={36} height={420} rx={14} fill="#8A90A0" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-430} r={60} fill="#D8243A" stroke={INK} strokeWidth={10} /></g>
      <Sign x={0} y={200} w={220} h={80} bg="#FFE04A" t="RATES" fg="#2A0410" size={60} /></g>
    <Face look="oldman" mood="angry" x={1620} y={720} s={0.95} />
    <Say lines={[{ t: '12 PEOPLE.', size: 210 }, { t: 'YOUR MONEY.', size: 200, color: '#FFD23A' }]} x={460} y={210} ring="#2A0410" />
  </Canvas2>
))

export const LONG2 = [L_CASINO, L_CREDIT, L_GOOGLE, L_INFLATE, L_INFLATED, L_INSURE, L_MORTGAGE, L_PE, L_RECESS, L_RETIRE, L_SOCIAL, L_TAX, L_ECON, L_FED]
