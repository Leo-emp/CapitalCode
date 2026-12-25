// ============================================================
// SHORT — "Why Your Bank Pays You Almost Nothing on Your Savings"
// (2026-11-18)
// Own world: a calm bank hall — sage-green walls, warm marble floor,
// tall arched window; the hero object is a big glass SAVINGS jar full of
// your money, with a tiny tap at the bottom that drips interest.
// Visual hook (r100/r110): frame 0 = the jar with $1,000 inside; a wall
// calendar flips through all 12 months; at the end of the year ONE tiny
// coin drips out of the tap: $3.80 (LESS THAN $4).
// Story (r118): avg 0.38% → $3.80 vs online 3% → $30 (two taps, a drip
// vs a stream, ≈8×) → how banks earn: your deposits are lent out at
// higher rates (pipes to a house, a car, a card), the gap 3.39%, profit
// $295.6B (2025) → trick: they don't have to — switching hassle (salary,
// bills, app chained to the bank), economists: rates up → savers get
// less of it; fewer banks nearby = stronger → the average hides the big
// banks paying even less → twist: FDIC insured to $250,000, big or small
// → payoff: check your rate.
// Sourced: NerdWallet/FDIC national rate; FRED; FDIC QBP Q4 2025;
// Drechsler, Savov & Schnabl 2017; FDIC deposit insurance.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270. Brand-neutral bank.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const G0 = '#B9D3C2', G1 = '#E9DCC8', INK = '#1F2E28', SAGE = '#2F5D47', MARBLE = '#EFE6D8', GOLD = '#E9B949', RED = '#D9473F', GREEN = '#2FB58E', NOTE = '#7FB59A', WHITE = '#FFFFFF'
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

// ------------------------------------------------------------ the world
const Hall: React.FC = () => (
  <g>
    <rect x={0} y={1180} width={W} height={120} fill="#D8CBB6" />
  </g>
)
// # the savings jar with banknotes; tap = drip strength 0..1; label = text on the jar
const Jar: React.FC<{ x: number; y: number; s?: number; f: number; fill?: number; tap?: number; stream?: number; label?: string; o?: number }> = ({ x, y, s = 1, f, fill = 0.8, tap = 0, stream = 0, label = '$1,000', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-230} width={300} height={380} rx={50} fill="#E8F3EE" opacity={0.55} stroke={SAGE} strokeWidth={8} />
    <rect x={-110} y={-270} width={220} height={50} rx={12} fill={SAGE} />
    {Array.from({ length: Math.round(9 * fill) }, (_, k) => <rect key={k} x={-120 + (k % 3) * 80} y={110 - Math.floor(k / 3) * 70} width={74} height={50} rx={6} fill={NOTE} stroke={INK} strokeWidth={3} transform={`rotate(${(k % 2 ? 6 : -6)} ${-80 + (k % 3) * 80} ${135 - Math.floor(k / 3) * 70})`} />)}
    <text y={-130} textAnchor="middle" fill={SAGE} style={{ font: '400 64px "Bebas Neue"' }}>{label}</text>
    {/* # the tap */}
    <rect x={150} y={60} width={70} height={30} rx={8} fill={SAGE} /><rect x={196} y={90} width={24} height={30} fill={SAGE} />
    {tap > 0 && <circle cx={208} cy={130 + ((f / 3) % 60)} r={9} fill={GOLD} stroke={INK} strokeWidth={2} opacity={tap} />}
    {stream > 0 && <rect x={198} y={120} width={20} height={180 * stream} rx={10} fill={GOLD} opacity={0.9} />}
  </g>
)
const Calendar: React.FC<{ x: number; y: number; m: number; o?: number }> = ({ x, y, m, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}><rect x={-90} y={-90} width={180} height={180} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-90} y={-90} width={180} height={50} fill={RED} /><text y={-54} textAnchor="middle" fill={WHITE} style={{ font: '400 34px "Bebas Neue"' }}>{'MONTH ' + (m + 1)}</text><text y={50} textAnchor="middle" fill={INK} style={{ font: '400 76px "Bebas Neue"' }}>{MONTHS[m]}</text></g>
)

// ============================================================ 1) HOOK (s1–s4)
const SyHook: React.FC<PieceProps> = ({ f, c }) => {
  const n1000 = c('s1:1000'), savings = c('s1:savings'), whole = c('s1:whole'), year = c('s1:year'), bank = c('s1:bank'), pays = c('s1:pays'), less = c('s1:less'), n4 = c('s1:4')
  const s2 = c('s2'), almost = c('s2:almost'), nothing = c('s2:nothing')
  const knows = c('s3:knows'), never = c('s3:never'), move = c('s3:move'), money = c('s3:money')
  const secret = c('s4:secret')
  const months = Math.min(11, Math.floor(Math.max(0, f - whole) / 2.2))
  return (
    <g>
      <TallStage id="syh" f={f} />
      <Sky id="syh" top={G0} bottom={G1} />
      <Hall />
      <Jar x={430} y={820} s={1} f={f} tap={0} />
      <g opacity={on(f, whole, 4) * (1 - on(f, s2, 6))}><Calendar x={800} y={520} m={months} /></g>
      {/* # one tiny coin at year end */}
      <g opacity={on(f, pays, 4)} transform={`translate(638 ${lerp(940, 1080, on(f, pays, 10))}) scale(${pop(f, pays)})`}><circle r={26} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={INK} style={{ font: '400 28px "Bebas Neue"' }}>$</text></g>
      <g opacity={on(f, less, 6)} transform={`translate(790 1060) scale(${pop(f, less)})`}><rect x={-140} y={-46} width={280} height={92} rx={20} fill={RED} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>{f >= n4 ? '< $4 A YEAR' : '…'}</text></g>
      <Flash f={f} at={n4} col={RED} k={0.12} />
      {/* # s3: a chained door — your money stays put */}
      <g opacity={on(f, move, 6)} transform="translate(800 540)"><rect x={-90} y={-130} width={180} height={260} rx={12} fill="#8A6A4A" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={-60 + j * 40} cy={(j % 2) * 12} rx={24} ry={12} fill="none" stroke="#9AA0A6" strokeWidth={7} />)}<text y={180} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>NEVER MOVED</text></g>
      <Person f={f} who="buyer" beats={[[0, 'idle', 'smiling'], [whole, 'think', 'thinking'], [n4, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={140} y={1270} s={0.82} />
      <Headline f={f} y={300} lines={[[n1000, '$1,000 SAVED', SAGE, 150], [whole, 'A WHOLE YEAR…', INK, 140], [less, 'LESS THAN $4', RED, 150], [s2, 'WHY SO LITTLE?', INK, 140], [never, 'MOST NEVER MOVE IT', RED, 120], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="syh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE RATE GAP (s5–s8)
const SyGap: React.FC<PieceProps> = ({ f, c }) => {
  const us = c('s5:us'), average = c('s5:average'), n038 = c('s5:038'), year = c('s5:year')
  const n1000 = c('s6:1000'), n3 = c('s6:3'), n80 = c('s6:80')
  const online = c('s7:online'), n3b = c('s7:3'), n30 = c('s7:30'), same = c('s7:same')
  const n8 = c('s8:8'), times = c('s8:times'), different = c('s8:different')
  return (
    <g>
      <TallStage id="syg" f={f} />
      <Sky id="syg" top={G0} bottom={G1} />
      <Hall />
      <Jar x={280} y={820} s={0.72} f={f} tap={on(f, n038, 6)} label="AVERAGE" />
      <g opacity={on(f, n038, 6)} transform={`translate(280 520) scale(${pop(f, n038)})`}><rect x={-120} y={-46} width={240} height={92} rx={20} fill={RED} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>0.38%</text></g>
      <g opacity={on(f, n80, 6)}><Label x={300} y={1150} text="$3.80 A YEAR" size={52} font="Bebas Neue" color={RED} /></g>
      <g opacity={on(f, online, 6)}>
        <Jar x={700} y={820} s={0.72} f={f} stream={on(f, n3b, 12)} label="ONLINE" />
        <g opacity={on(f, n3b, 6)} transform={`translate(700 520) scale(${pop(f, n3b)})`}><rect x={-120} y={-46} width={240} height={92} rx={20} fill={GREEN} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>3%+</text></g>
        <g opacity={on(f, n30, 6)}><Label x={730} y={1150} text="≈ $30 A YEAR" size={52} font="Bebas Neue" color={GREEN} /></g>
      </g>
      <g opacity={on(f, n8, 6)} transform={`translate(${CX} 680) scale(${pop(f, n8)})`}><circle r={70} fill={GOLD} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>≈8×</text></g>
      <Headline f={f} y={300} lines={[[us, 'THE US AVERAGE', INK, 140], [n1000, 'ON $1,000', INK, 150], [online, 'SOME ONLINE ACCOUNTS', GREEN, 116], [n8, 'ALMOST 8× MORE', GOLD, 140], [different, 'FOR DOING NOTHING DIFFERENT', SAGE, 90]]} />
      <Vignette id="syg" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) HOW BANKS EARN + WHY THEY DON'T PAY (s9–s18)
const SyBank: React.FC<PieceProps> = ({ f, c }) => {
  const how = c('s9:how'), banks = c('s9:banks'), savings = c('s9:savings')
  const take = c('s10:take'), lend = c('s10:lend'), people = c('s10:people'), higher = c('s10:higher'), rates = c('s10:rates')
  const mortgages = c('s10b:mortgages'), car = c('s10b:car'), credit = c('s10b:credit'), funded = c('s10b:funded'), savers = c('s10b:savers')
  const gap = c('s11:gap'), earn = c('s11:earn'), pay = c('s11:pay'), profit = c('s11:profit')
  const end = c('s12:end'), n2025 = c('s12:2025'), n339 = c('s12:339')
  const n2025b = c('s13:2025'), made = c('s13:made'), n2956 = c('s13:2956')
  const trick = c('s14:trick'), have = c('s14:have')
  const moving = c('s15:moving'), hassle = c('s15:hassle'), salary = c('s15:salary'), bills = c('s15:bills'), app = c('s15:app'), already = c('s15:already')
  const leave = c('s15b:leave'), year15 = c('s15b:year'), rate15 = c('s15b:rate'), zero = c('s15b:zero')
  const economists = c('s16:economists'), up = c('s16:up'), raise = c('s16:raise'), less = c('s16:less'), keep = c('s16:keep'), difference = c('s16:difference')
  const strongest = c('s17:strongest'), fewer = c('s17:fewer'), choose = c('s17:choose')
  const hides = c('s18:hides'), weighted = c('s18:weighted'), biggest = c('s18:biggest'), even = c('s18:even')
  const P1 = 1 - on(f, end - 2, 8), P2 = on(f, end - 2, 8) * (1 - on(f, trick - 2, 8)), P3 = on(f, trick - 2, 8) * (1 - on(f, economists - 2, 8)), P4 = on(f, economists - 2, 8)
  return (
    <g>
      <TallStage id="syb" f={f} />
      <Sky id="syb" top={G0} bottom={G1} />
      {/* # P1: your jar feeds pipes to a house, a car and a card — loans at higher rates */}
      <g opacity={P1}>
        <Jar x={250} y={820} s={0.6} f={f} label="YOU" />
        {[[mortgages, 760, 560, 'HOME LOAN'], [car, 760, 800, 'CAR LOAN'], [credit, 760, 1040, 'CREDIT CARD']].map(([at, x, y, t], k) => (
          <g key={k} opacity={on(f, lend, 6)}>
            <path d={`M380 820 C520 820 560 ${y} ${(x as number) - 120} ${y}`} stroke={SAGE} strokeWidth={14} fill="none" opacity={0.6} />
            <g opacity={on(f, at as number, 6)} transform={`translate(${x} ${y})`}><rect x={-120} y={-50} width={240} height={100} rx={16} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" fill={INK} style={{ font: '400 42px "Bebas Neue"' }}>{t as string}</text></g>
          </g>
        ))}
        <g opacity={on(f, higher, 6)}><Label x={560} y={1170} text="LENT OUT AT HIGHER RATES" size={48} font="Bebas Neue" color={RED} /></g>
        <g opacity={on(f, profit, 6)}><Label x={560} y={470} text="THE GAP = THEIR PROFIT" size={52} font="Bebas Neue" color={SAGE} /></g>
      </g>
      {/* # P2: the margin and the profit */}
      <g opacity={P2}>
        <g opacity={on(f, n339, 6)}><path d="M200 1100 H800" stroke={INK} strokeWidth={4} /><rect x={260} y={1100 - 80} width={180} height={80} rx={8} fill={RED} /><text x={350} y={1150} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>WHAT YOU GET</text><rect x={560} y={1100 - 80 - 339 * 0.9} width={180} height={80 + 339 * 0.9} rx={8} fill={GREEN} /><text x={650} y={1150} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>WHAT THEY EARN</text><text x={650} y={1100 - 80 - 339 * 0.9 - 20} textAnchor="middle" fill={GREEN} style={{ font: '400 52px "Bebas Neue"' }}>GAP ≈ 3.39%</text></g>
        <g opacity={on(f, n2956, 6)} transform={`translate(${CX} 560) scale(${pop(f, n2956)})`}><rect x={-260} y={-70} width={520} height={140} rx={24} fill={SAGE} /><text y={-6} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>$295.6 BILLION</text><text y={44} textAnchor="middle" fill={GOLD} style={{ font: '400 36px "Bebas Neue"' }}>US BANK PROFIT · 2025</text></g>
      </g>
      {/* # P3: switching hassle — salary, bills and app chained to the bank */}
      <g opacity={P3}>
        <g transform="translate(560 720)"><path d="M-140 -60 L0 -140 L140 -60 Z" fill={SAGE} />{[-100, -50, 0, 50, 100].map((xx) => <rect key={xx} x={xx - 14} y={-54} width={28} height={120} fill={SAGE} />)}<rect x={-160} y={66} width={320} height={26} fill={SAGE} /><text y={140} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>YOUR BANK</text></g>
        {[[salary, 240, 520, 'SALARY'], [bills, 880, 560, 'BILLS'], [app, 860, 940, 'APP']].map(([at, x, y, t], k) => (
          <g key={k} opacity={on(f, at as number, 6)}><path d={`M${x} ${y} L560 720`} stroke="#9AA0A6" strokeWidth={8} strokeDasharray="18 10" /><g transform={`translate(${x} ${y})`}><rect x={-80} y={-36} width={160} height={72} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>{t as string}</text></g></g>
        ))}
        <g opacity={on(f, year15, 6)} transform="translate(240 980)"><rect x={-100} y={-70} width={200} height={140} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-100} y={-70} width={200} height={40} fill={RED} /><text y={44} textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>{'YEAR ' + (1 + Math.min(4, Math.floor(Math.max(0, f - year15) / 6)))}</text></g>
        <g opacity={on(f, rate15, 6) * (1 - on(f, zero, 6))}><Label x={560} y={1100} text="AT A RATE OF…" size={46} font="Bebas Neue" color={RED} /></g>
        <g opacity={on(f, zero, 6)}><Label x={560} y={1100} text="RATE CLOSE TO ZERO · YEAR AFTER YEAR" size={42} font="Bebas Neue" color={RED} /></g>
      </g>
      {/* # P4: rates rise — loan line climbs fast, savers' line barely moves; fewer banks = stronger */}
      <g opacity={P4}>
        <path d="M160 1100 H880" stroke={INK} strokeWidth={4} /><path d="M160 1100 V560" stroke={INK} strokeWidth={4} />
        <g opacity={on(f, up, 6)}><polyline points={`180,1000 ${lerp(180, 860, on(f, up, 20))},${lerp(1000, 620, on(f, up, 20))}`} fill="none" stroke={GREEN} strokeWidth={10} /><text x={860} y={600} textAnchor="end" fill={GREEN} style={{ font: '400 40px "Bebas Neue"' }}>RATES GO UP</text></g>
        <g opacity={on(f, raise, 6)}><polyline points={`180,1040 ${lerp(180, 860, on(f, raise, 20))},${lerp(1040, 1000, on(f, raise, 20))}`} fill="none" stroke={RED} strokeWidth={10} /><text x={860} y={980} textAnchor="end" fill={RED} style={{ font: '400 40px "Bebas Neue"' }}>SAVERS' RATE</text></g>
        <g opacity={on(f, keep, 6)}><rect x={760} y={640} width={40} height={340} fill={GOLD} opacity={0.4} /><text x={720} y={900} textAnchor="end" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>THEY KEEP THIS</text></g>
        <g opacity={on(f, fewer, 6)}><Label x={CX} y={1170} text="STRONGEST WHERE THERE ARE FEWER BANKS" size={40} font="Bebas Neue" color={SAGE} /></g>
        <g opacity={on(f, biggest, 6)} transform={`translate(${CX} 520) scale(${pop(f, biggest)})`}><rect x={-250} y={-46} width={500} height={92} rx={20} fill={RED} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>BIGGEST BANKS: EVEN LESS</text></g>
      </g>
      <Headline f={f} y={300} lines={[[how, 'HOW BANKS EARN', INK, 140], [take, 'YOUR MONEY, LENT OUT', SAGE, 120], [end, 'THE GAP', INK, 160], [n2025b, 'THE PROFIT', SAGE, 150], [trick, 'THEY DON\'T HAVE TO', RED, 130], [moving, 'MOVING FEELS LIKE A HASSLE', INK, 96], [economists, 'WHAT ECONOMISTS FOUND', INK, 110], [hides, 'THE AVERAGE HIDES SOMETHING', INK, 96]]} />
      <Vignette id="syb" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s19–s22, cta)
const SyEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s19:twist'), stay = c('s19:stay'), big = c('s19:big'), safer = c('s19:safer')
  const deposits = c('s20:deposits'), insured = c('s20:insured'), protected_ = c('s20:protected'), n250 = c('s20:250000'), whether = c('s20:whether'), small = c('s20:small')
  const check = c('s21:check'), today = c('s21:today'), zero = c('s21:zero'), compare = c('s21:compare'), highyield = c('s21:highyield')
  const isnt = c("s22:isn't"), counting = c('s22:counting'), notice = c('s22:notice')
  const cta = c('cta'), next = c('cta:next'), cars = c('cta:cars'), lose = c('cta:lose'), value = c('cta:value'), drive = c('cta:drive'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, check - 2, 8), P2 = on(f, check - 2, 8)
  return (
    <g>
      <TallStage id="sye" f={f} />
      <g opacity={A}>
        <Sky id="sye" top={G0} bottom={G1} />
        <Hall />
        {/* # P1: a big bank and a small bank, both under the same $250,000 shield */}
        <g opacity={P1}>
          {[[big, 440, 1.0, 'BIG BANK'], [small, 790, 0.7, 'SMALL BANK']].map(([at, x, s, t], k) => (
            <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${x} 900) scale(${s})`}><path d="M-140 -60 L0 -140 L140 -60 Z" fill={SAGE} />{[-100, -50, 0, 50, 100].map((xx) => <rect key={xx} x={xx - 14} y={-54} width={28} height={120} fill={SAGE} />)}<rect x={-160} y={66} width={320} height={26} fill={SAGE} /><text y={140} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>{t as string}</text></g>
          ))}
          <g opacity={on(f, n250, 6)} transform={`translate(${CX} 600) scale(${pop(f, n250)})`}><path d="M0 -120 L150 -70 V20 Q150 110 0 150 Q-150 110 -150 20 V-70 Z" fill={GREEN} /><text y={10} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>$250,000</text><text y={56} textAnchor="middle" fill={WHITE} style={{ font: '400 32px "Bebas Neue"' }}>INSURED</text></g>
          <Person f={f} who="investorF" beats={[[twist, 'think', 'thinking'], [safer, 'relax', 'smiling'], [whether, 'explain', 'smug']]} x={140} y={1270} s={0.8} />
        </g>
        {/* # P2: check your rate — a phone with your rate; compare with an insured high-yield */}
        <g opacity={P2}>
          <g transform={`translate(${CX + 90} 760)`}><rect x={-140} y={-240} width={280} height={480} rx={36} fill="#111" /><rect x={-122} y={-220} width={244} height={440} rx={22} fill="#F3F8F5" />
            <text y={-150} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>YOUR SAVINGS RATE</text>
            <text y={-60} textAnchor="middle" fill={RED} style={{ font: '400 90px "Bebas Neue"' }}>{f >= compare ? '0.38%' : '?'}</text>
            <g opacity={on(f, highyield, 6)}><rect x={-100} y={10} width={200} height={140} rx={16} fill={GREEN} /><text y={60} textAnchor="middle" fill={WHITE} style={{ font: '400 28px "Bebas Neue"' }}>INSURED HIGH-YIELD</text><text y={124} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>3%+</text></g></g>
          <g opacity={on(f, counting, 6)}><Label x={CX + 90} y={1110} text="THEY COUNT ON YOU NOT NOTICING" size={44} font="Bebas Neue" color={RED} /></g>
          <Person f={f} who="buyer" beats={[[check, 'phone', 'thinking'], [highyield, 'thumbsUp', 'smiling'], [isnt, 'explain', 'smug']]} x={140} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a shiny new car leaves the lot and its price tag falls */}
        <Sky id="sye2" top="#E6EEF7" bottom="#C6D4E6" />
        <rect x={0} y={1080} width={W} height={220} fill="#7D8794" />
        <g transform={`translate(${lerp(420, 760, on(f, drive, 30))} 1010)`} opacity={on(f, cars, 6)}><path d="M-200 30 V-20 Q-200 -50 -160 -58 L-100 -110 H90 L150 -58 Q200 -50 200 -20 V30 Z" fill={RED} stroke={INK} strokeWidth={5} /><path d="M-90 -100 H-10 V-60 H-140 Z M10 -100 H80 L130 -60 H10 Z" fill="#DCEAF2" /><circle cx={-120} cy={36} r={34} fill={INK} /><circle cx={120} cy={36} r={34} fill={INK} /></g>
        <g opacity={on(f, value, 4)} transform={`translate(420 ${lerp(760, 1040, on(f, lose, 14))}) rotate(${lerp(0, 40, on(f, lose, 14))})`}><path d="M-80 -36 H60 L90 0 L60 36 H-80 Z" fill={GOLD} stroke={INK} strokeWidth={4} /><text x={-6} y={14} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>VALUE ↓</text></g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [lose, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', INK, 150], [stay, 'A BIG BANK FEELS SAFER', SAGE, 110], [insured, 'BUT BOTH ARE INSURED', GREEN, 120], [check, 'CHECK YOUR RATE', INK, 140], [compare, 'COMPARE IT', GREEN, 150], [isnt, 'THEY\'RE COUNTING ON YOU', RED, 104], [next, 'NEXT VIDEO', INK, 120], [cars, 'NEW CARS LOSE VALUE', RED, 116]]} />
      <Vignette id="sye" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const SAVINGSRATE = [
  makePiece('sy-hook', 'Short hook (r100/r110): a calm sage-and-marble bank hall; a big glass SAVINGS jar holds $1,000 in green notes ($1,000 SAVED); a wall calendar flips through all twelve months (A WHOLE YEAR…), then one tiny gold coin drips from the jar\'s tap with a red < $4 A YEAR badge (LESS THAN $4); a chained door labelled NEVER MOVED (MOST NEVER MOVE IT)', {
    canvas: 'tall', mood: 'light', Component: SyHook,
    beats: [...beat('s1', ['', '1000', 'savings', 'whole', 'year', 'bank', 'pays', 'less', '4']), ...beat('s2', ['', 'almost', 'nothing']), ...beat('s3', ['', 'knows', 'never', 'move', 'money']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:whole', 'tick', 0.3], ['s1:pays', 'pop', 0.35], ['s1:4', 'thud', 0.45], ['s3:move', 'thud', 0.35], ['s4:secret', 'chime', 0.4]] }),
  makePiece('sy-gap', 'Short: two jars side by side — the AVERAGE jar with a red 0.38% badge and a single drip ($3.80 A YEAR) vs the ONLINE jar with a green 3%+ badge and a steady gold stream (≈ $30 A YEAR); a gold ≈8× coin (ALMOST 8× MORE, FOR DOING NOTHING DIFFERENT)', {
    canvas: 'tall', mood: 'light', Component: SyGap,
    beats: [...beat('s5', ['', 'us', 'average', '038', 'year']), ...beat('s6', ['', '1000', '3', '80']), ...beat('s7', ['', 'online', '3', '30', 'same']), ...beat('s8', ['', '8', 'times', 'different'])],
    sfx: [['s5:038', 'thud', 0.4], ['s7:3', 'ding', 0.4], ['s7:30', 'cash', 0.35], ['s8:8', 'impact', 0.4]] }),
  makePiece('sy-bank', 'Short: your small jar feeds sage pipes to HOME LOAN, CAR LOAN and CREDIT CARD cards (LENT OUT AT HIGHER RATES, THE GAP = THEIR PROFIT); bars WHAT YOU GET vs WHAT THEY EARN (GAP ≈ 3.39%) and a $295.6 BILLION US BANK PROFIT · 2025 card; then YOUR BANK chained by dashed lines to SALARY, BILLS and APP (RATE CLOSE TO ZERO · YEAR AFTER YEAR); a chart where RATES GO UP steeply while SAVERS\' RATE barely moves and a gold band shows THEY KEEP THIS (STRONGEST WHERE THERE ARE FEWER BANKS, BIGGEST BANKS: EVEN LESS)', {
    canvas: 'tall', mood: 'light', Component: SyBank,
    beats: [...beat('s9', ['', 'how', 'banks', 'savings']), ...beat('s10', ['', 'take', 'lend', 'people', 'higher', 'rates']), ...beat('s10b', ['', 'mortgages', 'car', 'credit', 'funded', 'savers']), ...beat('s11', ['', 'gap', 'earn', 'pay', 'profit']), ...beat('s12', ['', 'end', '2025', '339']), ...beat('s13', ['', '2025', 'made', '2956']), ...beat('s14', ['', 'trick', 'have']), ...beat('s15', ['', 'moving', 'hassle', 'salary', 'bills', 'app', 'already']), ...beat('s15b', ['', 'leave', 'year', 'rate', 'zero']), ...beat('s16', ['', 'economists', 'up', 'raise', 'less', 'keep', 'difference']), ...beat('s17', ['', 'strongest', 'fewer', 'choose']), ...beat('s18', ['', 'hides', 'weighted', 'biggest', 'even'])],
    sfx: [['s10:lend', 'swish', 0.3], ['s12:339', 'thud', 0.4], ['s13:2956', 'cash', 0.45], ['s14:trick', 'chime', 0.35], ['s15:salary', 'pop', 0.3], ['s16:up', 'riser', 0.3], ['s18:biggest', 'thud', 0.4]] }),
  makePiece('sy-end', 'Short twist + payoff + CTA: a BIG BANK and a SMALL BANK under one green $250,000 INSURED shield (BUT BOTH ARE INSURED); a phone showing YOUR SAVINGS RATE 0.38% beside a green INSURED HIGH-YIELD 3%+ card (CHECK YOUR RATE, COMPARE IT, THEY COUNT ON YOU NOT NOTICING); teaser — a shiny red new car drives off the lot as its VALUE ↓ tag falls', {
    canvas: 'tall', mood: 'light', Component: SyEnd,
    beats: [...beat('s19', ['', 'twist', 'stay', 'big', 'safer']), ...beat('s20', ['', 'deposits', 'insured', 'protected', '250000', 'whether', 'small']), ...beat('s21', ['', 'check', 'today', 'zero', 'compare', 'highyield']), ...beat('s22', ['', "isn't", 'counting', 'notice']), ...beat('cta', ['', 'next', 'cars', 'lose', 'value', 'drive', 'follow'])],
    sfx: [['s19:twist', 'chime', 0.4], ['s20:250000', 'ding', 0.4], ['s21:highyield', 'pop', 0.35], ['s22:notice', 'thud', 0.35], ['cta:lose', 'swish', 0.35]] }),
]
