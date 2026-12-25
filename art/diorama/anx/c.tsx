// ============================================================
// ANX part c — Anthropic full story redraw, s67–s113.
// anr-api (s67–s71): two main ways; first = pay as you go: a business connects its app, pays for how much text Claude
//   reads and writes; e.g. a bank's help chat: "why did my payment fail?" → Claude reads, writes, bank pays a small amount
//   for that one answer; × millions of questions a day adds up.
// anr-plans (s72–s74): second = monthly plan: free, or $20/mo Pro up to $200/mo Ultra; companies buy plans for staff.
// anr-whales (s75–s82): surprise: most money not from people like you; 12 months to Sep 2026 ~11,900 customers each paid
//   ≥$100K → 74% of revenue; picture $100: $74 from those 11,900, $26 from ~40M smaller customers; mostly B2B; those
//   big customers kept buying more → growth.
// anr-growth (s83–s87): money in each year: 2023 $41M; 2024 $386M (>9×); 2025 ~$4.6B (~12× again); first 9 months
//   2026 ~$33B.
// anr-runrate (s88–s97): the $81B number = a run rate, not money already earned; last 28 days of usage × 13 (≈13 such
//   periods a year) + monthly plans × 12; end of October ≈ $81B; a snapshot of today's pace, company expects growth rate
//   to fall; that pace = ~$222M a day; all of 2023's $41M in about 4.5 hours.
// anr-spend (s98–s106): money in is half the story; follow $100 out the door (first 9 months 2026): ~$57 computer
//   power, ~$15 people, ~$32 everything else (sales, marketing, partners, offices, running the company) → ~$104 spent per
//   $100 earned; still losing ~$4 per $100; vs 2023: ~$1,440 per $100.
// anr-loss (s107–s113): scarier headline: a $104B loss in those 9 months; real on paper but mostly not money out the
//   door; special loans that turn into shares later; company worth more → those future shares worth more; accounting
//   counts that rise as a cost (~$94B of it); the business's actual operating gap ~$1.3B.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Asst, CLAY, Lab } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a $100 stack made of 100 small blocks in a 10×10 grid, colour ranges split by groups
const Grid100: React.FC<{ x: number; y: number; s?: number; groups: [number, string][]; fill?: number }> = ({ x, y, s = 1, groups, fill = 1 }) => {
  const cols: string[] = []
  groups.forEach(([n, col]) => { for (let i = 0; i < n; i++) cols.push(col) })
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: 100 }, (_, k) => <rect key={k} x={(k % 10) * 46 - 230} y={Math.floor(k / 10) * 46 - 230} width={40} height={40} rx={6} fill={k < Math.round(fill * 100) ? (cols[k] ?? '#E0E0E8') : '#F0F0F4'} stroke={INK} strokeWidth={2} />)}</g>
}

// ------------------------------------------------------------ anr-api (s67–s71)
const KA = {
  s67: 's67', claude: 's67:claude', money: 's67:money', two: 's67:two', main: 's67:main', ways: 's67:ways',
  s68: 's68', first: 's68:first', pay: 's68:pay', go: 's68:go',
  s69: 's69', business: 's69:business', connects: 's69:connects', app: 's69:app', pays: 's69:pays', much: 's69:much', text: 's69:text', reads: 's69:reads', writes: 's69:writes',
  s70: 's70', imagine: 's70:imagine', bank: "s70:bank's", help: 's70:help', customer: 's70:customer', asks: 's70:asks', payment: 's70:payment', failed: 's70:failed', claude70: 's70:claude', question: 's70:question', answer: 's70:answer', bank70: 's70:bank', small: 's70:small', one: 's70:one', answer70: 's70:answer#2',
  s71: 's71', multiply: 's71:multiply', millions: 's71:millions', questions: 's71:questions', day: 's71:day', adds: 's71:adds', up: 's71:up',
}
const Api: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KA)
  const shot = cut(f, [[0, 'two'], [q.s69 - 4, 'plug'], [q.s70 - 4, 'bank'], [q.s71 - 4, 'millions']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'two' && (() => {
        // # two money pipes out of the Claude card: 1 PAY AS YOU GO (taxi meter) · 2 MONTHLY PLAN (calendar); pipe 1 lights
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <Asst x={960} y={300} s={0.9} f={f} />
          <path d="M860 460 Q600 600 520 760 M1060 460 Q1320 600 1400 760" stroke={C.gold} strokeWidth={30} fill="none" strokeLinecap="round" opacity={on(f, q.two, 8)} />
          <g transform="translate(520 860)" opacity={f >= q.s68 ? 1 : on(f, q.ways, 8)}><rect x={-240} y={-90} width={480} height={180} rx={18} fill={f >= q.s68 ? '#FFE8D8' : '#FFFFFF'} stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(40)} fill={CLAY}>1</text><text y={50} textAnchor="middle" style={BB(50)} fill={INK}>PAY AS YOU GO</text></g>
          <g transform="translate(1400 860)" opacity={(f >= q.s68 ? 0.4 : 1) * on(f, q.ways, 8)}><rect x={-240} y={-90} width={480} height={180} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(40)} fill={CLAY}>2</text><text y={50} textAnchor="middle" style={BB(50)} fill={INK}>MONTHLY PLAN</text></g>
          <Tag x={960} y={90} t="CLAUDE MAKES MONEY IN TWO MAIN WAYS" s={0.7} fill={C.paper} o={on(f, q.two, 8)} />
        </g>
      })()}
      {shot === 'plug' && (() => {
        // # a business's app (shop window) plugs a cable into Claude; a taxi-style meter counts words read/written
        const n = Math.round(span(f, q.pays, q.writes + 40) * 4820)
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <g transform="translate(400 600)"><rect x={-220} y={-260} width={440} height={520} rx={30} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-190} y={-220} width={380} height={420} fill="#E8F4FF" /><text y={-160} textAnchor="middle" style={BB(40)} fill={INK}>A BUSINESS APP</text>{Array.from({ length: 4 }, (_, k) => <rect key={k} x={-150} y={-110 + k * 70} width={300} height={44} rx={10} fill={['#FFD0C8', '#B8F0A0', '#BDE6FF', '#FFE8A8'][k]} />)}</g>
          <path d={`M620 600 C800 600 860 ${600 - 40 * Math.sin(f / 10)} ${lerp(620, 1080, on(f, q.connects, 20))} 600`} stroke={INK} strokeWidth={14} fill="none" />
          <Asst x={1340} y={600} s={0.9} f={f} />
          <Board x={1340} y={240} w={560} h={180} c="#10141E"><text x={0} y={-30} textAnchor="middle" style={BB(32)} fill="#9AF0E0">TEXT READ + WRITTEN</text><text x={0} y={50} textAnchor="middle" style={BB(80)} fill={C.gold}>{n.toLocaleString('en-US')}</text></Board>
          <Tag x={960} y={1000} t="PAYS FOR HOW MUCH TEXT CLAUDE READS AND WRITES" s={0.6} fill={C.paper} o={on(f, q.pays, 8)} />
        </g>
      })()}
      {shot === 'bank' && (() => {
        // # a customer on a phone in a bank help chat: "WHY DID MY PAYMENT FAIL?" → Claude answers; a single tiny coin drops
        //   from the bank into Claude's jar
        return <g>
          <Grad id="cab-sky" top="#E8F0FF" bottom="#FFFFFF" />
          <g transform="translate(1500 940)"><path d="M-320 -500 L0 -620 L320 -500 Z" fill="#D8D0C0" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={-280 + k * 130} y={-480} width={50} height={480} fill="#ECE4D4" stroke={INK} strokeWidth={4} />)}<text y={-530} textAnchor="middle" style={BB(46)} fill={INK}>A BANK</text></g>
          <g transform="translate(560 520)"><rect x={-260} y={-380} width={520} height={760} rx={40} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-230} y={-340} width={460} height={680} fill="#FFFFFF" /><text x={-200} y={-290} style={BB(32)} fill={C.grey}>HELP CHAT</text>
            <g opacity={on(f, q.asks, 8)}><rect x={-60} y={-240} width={270} height={130} rx={20} fill="#BDE6FF" /><text x={75} y={-185} textAnchor="middle" style={BB(30)} fill={INK}>WHY DID MY</text><text x={75} y={-145} textAnchor="middle" style={BB(30)} fill={INK}>PAYMENT FAIL?</text></g>
            <g opacity={on(f, q.answer, 8)}><rect x={-210} y={-70} width={330} height={200} rx={20} fill="#FFE8D8" />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={-185} y={-40 + k * 40} width={Math.min(280, ((f - q.answer) * 8 - k * 120))} height={18} rx={9} fill={CLAY} opacity={0.6} />)}</g></g>
          <Cast who="plMum" pose={act(f, [[q.s70, 'phone', 'neutral'], [q.answer, 'phone', 'smiling']])} at={P(940, FL + 80, 0.6)} f={f} seed={5} />
          {f > q.pays - 10 && <Coin x={1240} y={lerp(380, 640, on(f, q.small, 16))} s={0.6} />}
          <Asst x={1240} y={760} s={0.5} f={f} />
          <Tag x={1240} y={230} t="A SMALL AMOUNT FOR THAT ONE ANSWER" s={0.55} fill="#B8F0A0" o={on(f, q.small, 8)} />
        </g>
      })()}
      {shot === 'millions' && (() => {
        // # zoom out: a wall of thousands of tiny chat windows, each dropping a tiny coin; a jar fills
        const t = span(f, q.millions, q.up + 20)
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          {Array.from({ length: 96 }, (_, k) => { const lit = ((k * 53) % 96) / 96 < t * 1.2; return <rect key={k} x={60 + (k % 16) * 112} y={60 + Math.floor(k / 16) * 100} width={96} height={80} rx={8} fill={lit ? '#FFE8D8' : '#2E3648'} stroke="#0A0C18" strokeWidth={2} /> })}
          <g transform="translate(960 960)"><path d="M-200 -260 H200 L170 0 H-170 Z" fill="#BDE6FF" opacity={0.5} stroke={INK} strokeWidth={6} /><rect x={-170} y={-240 * t} width={340} height={240 * t} fill={C.gold} opacity={0.9} /></g>
          <Tag x={960} y={600} t="× MILLIONS OF QUESTIONS A DAY — IT ADDS UP" s={0.7} fill={C.gold} o={on(f, q.millions, 8)} />
        </g>
      })()}
      <WGrade id="ana" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s69 - 4} /><Flash f={f} at={q.s70 - 4} /><Flash f={f} at={q.s71 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-plans (s72–s74)
const KPL = {
  s72: 's72', second: 's72:second', monthly: 's72:monthly', plan: 's72:plan',
  s73: 's73', person: 's73:person', free: 's73:free', pay: 's73:pay', more: 's73:more', twenty: 's73:twenty', month: 's73:month', pro: 's73:pro', two: 's73:two', hundred: 's73:hundred', ultra: 's73:ultra',
  s74: 's74', companies: 's74:companies', buy: 's74:buy', plans: 's74:plans', staff: 's74:staff', too: 's74:too',
}
const Plans: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KPL)
  const shot = cut(f, [[0, 'tiers'], [q.s74 - 4, 'staff']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'tiers' && (() => {
        // # three tier cards rise like podium blocks: FREE · PRO $20/MO · ULTRA $200/MO; you pick one
        const tiers = [['FREE', '$0', q.free, '#E8F4FF', 220], ['PRO', '$20/MO', q.pro, '#FFE8D8', 320], ['ULTRA', '$200/MO', q.ultra, CLAY, 440]] as [string, string, number, string, number][]
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          {tiers.map(([n, p, at, col, h], k) => <g key={n} transform={`translate(${520 + k * 440} ${FL})`}><rect x={-180} y={-h * on(f, at, 16)} width={360} height={h * on(f, at, 16)} rx={14} fill={col} stroke={INK} strokeWidth={6} /><g opacity={on(f, at, 8)}><text y={-h + 70} textAnchor="middle" style={BB(56)} fill={k === 2 ? '#FFFFFF' : INK}>{n}</text><text y={-h + 150} textAnchor="middle" style={BB(66)} fill={k === 2 ? '#FFFFFF' : INK}>{p}</text></g></g>)}
          <Cast who="hero" pose={act(f, [[q.s73, 'think', 'neutral'], [q.pro, 'point', 'smiling'], [q.ultra, 'shock', 'smiling']])} at={P(200, FL + 80, 0.7)} f={f} />
          <Tag x={960} y={100} t="THE SECOND WAY: A MONTHLY PLAN" s={0.75} fill={C.paper} o={on(f, q.monthly, 8)} />
        </g>
      })()}
      {shot === 'staff' && (() => {
        // # an office floor where a manager hands plan cards to a row of staff at desks
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={180 + k * 280} y={760} width={220} height={24} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={220 + k * 280} y={660} width={140} height={100} rx={8} fill="#2A2E3A" /><Mini x={290 + k * 280} y={FL + 40} s={2.8} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} /><g transform={`translate(${290 + k * 280} 600) scale(${pop(f, q.plans + k * 4)})`}><rect x={-60} y={-36} width={120} height={72} rx={10} fill={CLAY} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill="#FFFFFF">PLAN</text></g></g>)}
          <Tag x={960} y={100} t="COMPANIES BUY PLANS FOR THEIR STAFF TOO" s={0.75} fill={C.paper} o={on(f, q.companies, 8)} />
        </g>
      })()}
      <WGrade id="anpl" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s74 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-whales (s75–s82)
const KW = {
  s75: 's75', surprise: 's75:surprise', most: 's75:most', money: 's75:money', come: 's75:come', people: 's75:people', you: 's75:you',
  s76: 's76', twelve: 's76:twelve', september: 's76:september', eleven: 's76:eleven', thousand: 's76:thousand', customers: 's76:customers', paid: 's76:paid', least: 's76:least', hundred: 's76:hundred#2', dollars: 's76:dollars',
  s77: 's77', together: 's77:together', brought: 's77:brought', seventyfour: 's77:seventyfour', percent: 's77:percent', revenue: 's77:revenue',
  s78: 's78', picture: 's78:picture', hundred78: 's78:hundred', comes: 's78:comes', anthropic: 's78:anthropic',
  s79: 's79', seventyfour79: 's79:seventyfour', big: 's79:big', customers79: 's79:customers', those79: 's79:those', eleven79: 's79:eleven',
  s80: 's80', other: 's80:other', twentysix: 's80:twentysix', forty: 's80:forty', million: 's80:million', smaller: 's80:smaller', less: 's80:less',
  s81: 's81', mostly: 's81:mostly', business: 's81:business', sells: 's81:sells', businesses: 's81:businesses',
  s82: 's82', kept: 's82:kept', buying: 's82:buying', more: 's82:more', growth: 's82:growth',
}
const Whales: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KW)
  const shot = cut(f, [[0, 'surprise'], [q.s76 - 4, 'whales'], [q.s78 - 4, 'grid'], [q.s81 - 4, 'b2b']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'surprise' && (() => {
        // # a gift box pops open: arrow points AWAY from a person with a phone (you) → NOT FROM PEOPLE LIKE YOU
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8C0A0" />
          <g transform="translate(960 760)"><rect x={-160} y={-120} width={320} height={240} fill={CLAY} stroke={INK} strokeWidth={6} /><rect x={-20} y={-120} width={40} height={240} fill={C.gold} /><g transform={`translate(0 ${-120 - on(f, q.surprise, 10) * 120}) rotate(${on(f, q.surprise, 10) * -20})`}><rect x={-180} y={-40} width={360} height={60} fill={CLAY} stroke={INK} strokeWidth={6} /></g><text y={-300} textAnchor="middle" style={BB(140)} fill={INK} opacity={on(f, q.surprise, 8)}>!</text></g>
          <Cast who="hero" pose={act(f, [[q.s75, 'phone', 'neutral'], [q.people, 'shock', 'neutral']])} at={P(420, FL + 80, 0.8)} f={f} />
          <g opacity={on(f, q.people, 8)}><circle cx={420} cy={460} r={170} fill="none" stroke={C.red} strokeWidth={14} /><path d="M300 340 L540 580" stroke={C.red} strokeWidth={14} /></g>
          <Tag x={1400} y={200} t="MOST OF THE MONEY DOESN'T COME FROM PEOPLE LIKE YOU" s={0.55} fill={C.paper} o={on(f, q.most, 8)} />
        </g>
      })()}
      {shot === 'whales' && (() => {
        // # a harbour of big corporate ships (each "≥$100K") — counter to 11,900; a pie slice grows to 74%
        const n = Math.round(lerp(1200, 11900, span(f, q.eleven, q.customers + 10)))
        const pct = span(f, q.seventyfour, q.revenue + 10)
        return <g>
          <Grad id="cwh-sky" top="#9AC8F0" bottom="#E8F4FF" />
          <rect x={0} y={700} width={W} height={380} fill="#4A80C0" />
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${160 + k * 200} ${760 + (k % 2) * 80 + Math.sin(f / 12 + k) * 6})`} opacity={on(f, q.customers + k * 3, 6)}><path d="M-90 0 H90 L70 50 H-70 Z" fill="#E8E0D0" stroke={INK} strokeWidth={4} /><rect x={-50} y={-60} width={100} height={60} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-20} textAnchor="middle" style={BB(24)} fill={INK}>$100K+</text></g>)}
          <Board x={600} y={200} w={720} h={220} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(32)} fill="#9AF0E0">CUSTOMERS PAYING ≥ $100,000 · YEAR TO SEP 2026</text><text x={0} y={70} textAnchor="middle" style={BB(110)} fill={C.gold}>{n.toLocaleString('en-US')}</text></Board>
          <g transform="translate(1500 460)" opacity={on(f, q.s77, 8)}><circle r={240} fill="#F2E6DA" stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -240 A240 240 0 ${pct * 0.74 > 0.5 ? 1 : 0} 1 ${240 * Math.sin(pct * 0.74 * Math.PI * 2)} ${-240 * Math.cos(pct * 0.74 * Math.PI * 2)} Z`} fill={CLAY} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(90)} fill={INK}>{Math.round(pct * 74)}%</text></g>
          <Tag x={1500} y={780} t="OF ALL ITS REVENUE" s={0.6} fill={C.paper} o={on(f, q.revenue, 8)} />
        </g>
      })()}
      {shot === 'grid' && (() => {
        // # picture $100 as 100 blocks: 74 orange (11,900 big customers — a handful of big ships), 26 blue (40M small
        //   customers — a swarm of tiny dots)
        const big = f >= q.s79 ? 74 : 0; const small = f >= q.s80 ? 26 : 0
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <Grid100 x={620} y={560} s={1.4} groups={[[big, CLAY], [small, '#5AA8E8']]} />
          <Tag x={620} y={90} t="PICTURE $100 COMING INTO ANTHROPIC" s={0.65} fill={C.paper} o={on(f, q.picture, 8)} />
          <g opacity={on(f, q.s79, 8)}><Tag x={1440} y={300} t="$74 · FROM ~11,900 BIG CUSTOMERS" s={0.55} fill="#FFE8D8" />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={1260 + k * 76} y={380} width={60} height={60} rx={8} fill={CLAY} stroke={INK} strokeWidth={3} />)}</g>
          <g opacity={on(f, q.s80, 8)}><Tag x={1440} y={620} t="$26 · FROM ~40 MILLION SMALLER ONES" s={0.55} fill="#E8F4FF" />{Array.from({ length: 120 }, (_, k) => <circle key={k} cx={1200 + (k % 20) * 24 + (Math.floor(k / 20) % 2) * 12} cy={700 + Math.floor(k / 20) * 24} r={7} fill="#5AA8E8" />)}</g>
        </g>
      })()}
      {shot === 'b2b' && (() => {
        // # office towers trading with office towers — a business selling to businesses; then their orders stack higher → GROWTH
        const g = span(f, q.kept, q.growth + 20)
        return <g>
          <Grad id="cb2-sky" top="#BDD8F0" bottom="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <Lab x={960} y={FL} s={0.6} sign="ANTHROPIC" col="#F2E6DA" />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k < 2 ? 200 + k * 220 : 1500 + (k - 2) * 220} ${FL})`}><rect x={-90} y={-(380 + k * 40) - g * 160} width={180} height={380 + k * 40 + g * 160} fill={['#5A6478', '#6A7488', '#4A5468', '#7A8498'][k]} stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-60 + (j % 2) * 70} y={-(340 + k * 40) - g * 160 + Math.floor(j / 2) * 70} width={50} height={40} fill="#BDE6FF" />)}</g>)}
          <path d="M300 520 Q620 380 840 520 M1620 520 Q1300 380 1080 520" stroke={C.gold} strokeWidth={10} fill="none" strokeDasharray="24 16" strokeDashoffset={-f * 3} />
          <Tag x={960} y={100} t={f >= q.s82 ? 'BIG CUSTOMERS KEPT BUYING MORE' : 'MOSTLY A BUSINESS THAT SELLS TO OTHER BUSINESSES'} s={0.65} fill={C.paper} o={on(f, f >= q.s82 ? q.kept : q.mostly, 8)} />
        </g>
      })()}
      <WGrade id="anw" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s76 - 4} /><Flash f={f} at={q.s78 - 4} /><Flash f={f} at={q.s81 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-growth (s83–s87)
const KG = {
  s83: 's83', look: 's83:look', money: 's83:money', coming: 's83:coming', year: 's83:year',
  s84: 's84', twentythree: 's84:twentythree', fortyone: 's84:fortyone', million: 's84:million',
  s85: 's85', twentyfour: 's85:twentyfour', three: 's85:three', eightysix: 's85:eightysix', nine: 's85:nine', times: 's85:times',
  s86: 's86', twentyfive: 's86:twentyfive', four: 's86:four', six: 's86:six', billion: 's86:billion', twelve: 's86:twelve', times86: 's86:times', again: 's86:again',
  s87: 's87', first: 's87:first', nine87: 's87:nine', months: 's87:months', twentysix: 's87:twentysix', thirtythree: 's87:thirtythree', billion87: 's87:billion',
}
const Growth: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KG)
  const FL = 940
  // # one continuous shot: four columns erupt like geysers; each new one dwarfs the last, the camera's scale shrinks to fit
  const vals = [[41, q.s84, '2023', '$41M'], [386, q.s85, '2024', '$386M'], [4600, q.s86, '2025', '$4.6B'], [33000, q.s87, '2026 · 9 MO', '$33B']] as [number, number, string, string][]
  const vis = vals.filter(([, at]) => f >= at - 4)
  const maxV = Math.max(41, ...vis.map(([v]) => v))
  const sc = 680 / maxV
  return (
    <g>
      <rect width={W} height={H} fill="#F4F0E8" />
      <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
      {vals.map(([v, at, yr, lab], k) => { const g = on(f, at, 24); const h = Math.max(6, v * sc * g); return f >= at - 4 ? <g key={yr}><rect x={240 + k * 400} y={FL - h} width={260} height={h} rx={10} fill={k === 3 ? CLAY : ['#E8D8C8', '#E0C0A0', '#D8A880'][k]} stroke={INK} strokeWidth={5} /><text x={370 + k * 400} y={FL - h - 30} textAnchor="middle" style={BB(66)} fill={INK} opacity={g}>{lab}</text><text x={370 + k * 400} y={FL + 70} textAnchor="middle" style={BB(40)} fill={INK}>{yr}</text></g> : null })}
      {f >= q.nine && f < q.s86 && <Tag x={1100} y={240} t="MORE THAN 9× AS MUCH" s={0.7} fill="#B8F0A0" o={on(f, q.nine, 8)} />}
      {f >= q.twelve && f < q.s87 && <Tag x={1300} y={160} t="ALMOST 12× AS MUCH — AGAIN" s={0.7} fill="#B8F0A0" o={on(f, q.twelve, 8)} />}
      {f < q.s84 && <Tag x={960} y={300} t="THE MONEY COMING IN EACH YEAR" s={0.8} fill={C.paper} o={on(f, q.look, 8)} />}
      {f >= q.s87 && <Tag x={960} y={90} t="JUST THE FIRST NINE MONTHS OF 2026" s={0.7} fill={C.paper} o={on(f, q.first, 8)} />}
      {f >= q.thirtythree && <Confetti f={f} at={q.thirtythree} n={30} />}
      <WGrade id="ang" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s85} /><Flash f={f} at={q.s86} /><Flash f={f} at={q.s87} />
    </g>
  )
}

// ------------------------------------------------------------ anr-runrate (s88–s97)
const KRR = {
  s88: 's88', hear: 's88:hear', eightyone: 's88:eightyone', billion: 's88:billion', number: 's88:number',
  s89: 's89', called: 's89:called', run: 's89:run', rate: 's89:rate', isn: "s89:isn't", already: 's89:already', earned: 's89:earned',
  s90: 's90', how: 's90:how', worked: 's90:worked',
  s91: 's91', take: 's91:take', customers: 's91:customers', paid: 's91:paid', last: 's91:last', twentyeight: 's91:twentyeight', days: 's91:days', multiply: 's91:multiply', thirteen: 's91:thirteen', because: 's91:because', thirteen2: 's91:thirteen#2', periods: 's91:periods', year: 's91:year',
  s92: 's92', add: 's92:add', monthly: 's92:monthly', plans: 's92:plans', times: 's92:times', twelve: 's92:twelve',
  s93: 's93', end: 's93:end', october: 's93:october', came: 's93:came', eightyone93: 's93:eightyone', dollars93: 's93:dollars',
  s94: 's94', snapshot: 's94:snapshot', pace: 's94:pace', itself: 's94:itself', expects: 's94:expects', growth: 's94:growth', fall: 's94:fall', time: 's94:time',
  s95: 's95', pace95: 's95:pace', means: 's95:means',
  s96: 's96', eightyone96: 's96:eightyone', year96: 's96:year', two: 's96:two', twentytwo: 's96:twentytwo', million: 's96:million', day: 's96:day',
  s97: 's97', today: "s97:today's", brings: 's97:brings', all: 's97:all', money97: 's97:money', fortyone: 's97:fortyone', four: 's97:four', half: 's97:half', hours: 's97:hours',
}
const RunRate: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KRR)
  const shot = cut(f, [[0, 'speedo'], [q.s91 - 4, 'formula'], [q.s93 - 4, 'total'], [q.s94 - 4, 'snapshot'], [q.s96 - 4, 'day'], [q.s97 - 4, 'clock']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'speedo' && (() => {
        // # a car speedometer reads 81B/YR; a speech bubble: it's a RUN RATE — like 100 km/h isn't 100 km already driven
        return <g>
          <rect width={W} height={H} fill="#1E1A2A" />
          <g transform="translate(620 640)"><circle r={360} fill="#2A2638" stroke="#4A4458" strokeWidth={20} />{Array.from({ length: 11 }, (_, k) => <path key={k} d="M0 -330 V-290" stroke="#FFFFFF" strokeWidth={6} transform={`rotate(${-120 + k * 24})`} />)}<path d="M0 0 L0 -280" stroke={C.red} strokeWidth={14} transform={`rotate(${60 + Math.sin(f / 8) * 3})`} /><circle r={30} fill="#FFFFFF" /><text y={180} textAnchor="middle" style={BB(80)} fill={C.gold}>$81B/YR</text></g>
          <g opacity={on(f, q.run, 8)}><Board x={1400} y={400} w={640} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(40)} fill="#9AF0E0">IT'S CALLED A</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={C.gold}>RUN RATE</text></Board></g>
          <Tag x={1400} y={680} t="NOT MONEY ALREADY EARNED IN A YEAR" s={0.6} fill="#FFD0C8" o={on(f, q.already, 8)} />
          <Tag x={960} y={90} t={f >= q.s90 ? "HERE'S HOW IT'S WORKED OUT" : 'YOU’LL OFTEN HEAR THAT $81 BILLION NUMBER'} s={0.65} fill={C.paper} o={on(f, f >= q.s90 ? q.how : q.hear, 8)} />
        </g>
      })()}
      {shot === 'formula' && (() => {
        // # a calendar strip of 28 days glows; a jar of that period's money × 13 (13 strips fill a year wall); + plans × 12
        const s92 = f >= q.s92
        const strips = Math.round(span(f, q.multiply, q.year + 10) * 13)
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <g transform="translate(140 180)">{Array.from({ length: 28 }, (_, k) => <rect key={k} x={(k % 14) * 56} y={Math.floor(k / 14) * 56} width={50} height={50} rx={6} fill={on(f, q.last + k, 4) > 0.5 ? '#FFE8D8' : '#FFFFFF'} stroke={INK} strokeWidth={3} />)}<text x={0} y={-20} style={BB(40)} fill={INK} opacity={on(f, q.twentyeight, 8)}>LAST 28 DAYS OF USE</text></g>
          <g transform="translate(140 420)">{Array.from({ length: strips }, (_, k) => <rect key={k} x={(k % 13) * 64} y={0} width={56} height={160} rx={6} fill={CLAY} stroke={INK} strokeWidth={3} opacity={0.6 + 0.4 * ((k + 1) / 13)} />)}<text x={0} y={220} style={BB(46)} fill={INK} opacity={on(f, q.thirteen, 8)}>× 13 — ABOUT 13 SUCH PERIODS IN A YEAR</text></g>
          {s92 && <g transform="translate(1440 560)"><text x={-120} y={-200} style={BB(140)} fill={INK} opacity={on(f, q.add, 8)}>+</text><rect x={-200} y={-120} width={400} height={240} rx={16} fill="#E8F4FF" stroke={INK} strokeWidth={6} opacity={on(f, q.monthly, 8)} /><text y={-30} textAnchor="middle" style={BB(50)} fill={INK} opacity={on(f, q.monthly, 8)}>MONTHLY PLANS</text><text y={60} textAnchor="middle" style={BB(80)} fill={CLAY} opacity={on(f, q.twelve, 8)}>× 12</text></g>}
          <Tag x={1440} y={110} t="TAKE WHAT CUSTOMERS PAID IN 28 DAYS…" s={0.55} fill={C.paper} o={on(f, q.take, 8)} />
        </g>
      })()}
      {shot === 'total' && (() => {
        // # END OF OCTOBER: the pieces snap together into one big total tag $81B
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <Calendar x={220} y={200} top="END OF" big="OCTOBER" c={C.red} s={0.75} />
          <g transform={`translate(960 560) scale(${pop(f, q.eightyone93)})`}><path d="M-420 -150 H320 L440 0 L320 150 H-420 Z" fill={C.gold} stroke={INK} strokeWidth={8} /><circle cx={340} cy={0} r={26} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={-40} y={50} textAnchor="middle" style={BB(170)} fill={INK}>≈ $81B</text></g>
          <Tag x={960} y={900} t="THAT CAME TO ABOUT $81 BILLION" s={0.7} fill={C.paper} o={on(f, q.came, 8)} />
        </g>
      })()}
      {shot === 'snapshot' && (() => {
        // # a polaroid snapshot ejects showing the speedometer; next to it a gentle down-curving GROWTH RATE line
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <g transform={`translate(600 ${lerp(1200, 540, on(f, q.snapshot, 20))}) rotate(-6)`}><rect x={-280} y={-320} width={560} height={640} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-240} y={-280} width={480} height={460} fill="#1E1A2A" /><g transform="translate(0 -40) scale(0.5)"><circle r={300} fill="#2A2638" /><path d="M0 0 L0 -240" stroke={C.red} strokeWidth={20} transform="rotate(60)" /></g><text y={260} textAnchor="middle" style={BB(46)} fill={INK}>TODAY'S PACE</text></g>
          <g transform="translate(1200 820)" opacity={on(f, q.expects, 8)}><path d="M0 0 H600 M0 0 V-500" stroke={INK} strokeWidth={6} /><path d={`M0 -450 Q300 -400 ${600 * span(f, q.expects, q.time + 20)} ${-450 + 300 * span(f, q.expects, q.time + 20)}`} stroke={CLAY} strokeWidth={12} fill="none" /><text x={300} y={60} textAnchor="middle" style={BB(36)} fill={INK}>GROWTH RATE → FALL OVER TIME</text></g>
          <Tag x={1500} y={130} t="ANTHROPIC ITSELF EXPECTS IT TO SLOW" s={0.55} fill={C.paper} o={on(f, q.itself, 8)} />
        </g>
      })()}
      {shot === 'day' && (() => {
        // # $81B a year sliced into 365 days; one day's slice pops out: ~$222M A DAY
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <g transform="translate(960 380)">{Array.from({ length: 73 }, (_, k) => <rect key={k} x={-730 + k * 20} y={-80} width={16} height={160} fill={k === 36 ? CLAY : '#E8D8C8'} stroke={INK} strokeWidth={1} transform={k === 36 ? `translate(0 ${on(f, q.day, 16) * 260})` : undefined} />)}<text y={-120} textAnchor="middle" style={BB(44)} fill={INK}>$81B A YEAR</text></g>
          <g transform={`translate(960 800) scale(${pop(f, q.twentytwo)})`}><rect x={-360} y={-80} width={720} height={160} rx={20} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(90)} fill={INK}>≈ $222M A DAY</text></g>
          <Tag x={960} y={90} t={f >= q.s96 ? 'WHAT THAT PACE MEANS' : "HERE'S WHAT THAT PACE MEANS"} s={0.65} fill={C.paper} />
        </g>
      })()}
      {shot === 'clock' && (() => {
        // # a clock spins 4½ hours while the whole 2023 money jar ($41M) fills to the brim
        const t = span(f, q.fortyone, q.hours + 20)
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          <g transform="translate(560 540)"><circle r={300} fill="#FFFDF0" stroke={INK} strokeWidth={12} />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M0 -270 V-240" stroke={INK} strokeWidth={8} transform={`rotate(${k * 30})`} />)}<path d={`M0 0 L0 -180`} stroke={INK} strokeWidth={14} transform={`rotate(${t * 135})`} /><path d="M0 0 L0 -250" stroke={C.red} strokeWidth={6} transform={`rotate(${t * 1620})`} /><circle r={18} fill={INK} /><path d={`M0 0 L0 -300 A300 300 0 ${t * 135 > 180 ? 1 : 0} 1 ${300 * Math.sin(t * 135 * Math.PI / 180)} ${-300 * Math.cos(t * 135 * Math.PI / 180)} Z`} fill={CLAY} opacity={0.25} /></g>
          <g transform="translate(1340 860)"><path d="M-220 -560 H220 L190 0 H-190 Z" fill="#BDE6FF" opacity={0.35} stroke="#FFFFFF" strokeWidth={6} /><rect x={-190} y={-540 * t} width={380} height={540 * t} fill={C.gold} /><text y={-600} textAnchor="middle" style={BB(46)} fill="#FFFFFF">ALL OF 2023: $41M</text></g>
          <Tag x={560} y={960} t="IN ABOUT FOUR AND A HALF HOURS" s={0.6} fill={C.gold} o={on(f, q.four, 8)} />
        </g>
      })()}
      <WGrade id="anrr" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s91 - 4} /><Flash f={f} at={q.s93 - 4} /><Flash f={f} at={q.s94 - 4} /><Flash f={f} at={q.s96 - 4} /><Flash f={f} at={q.s97 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-spend (s98–s106)
const KS = {
  s98: 's98', bringing: 's98:bringing', only: 's98:only', half: 's98:half', story: 's98:story',
  s99: 's99', follow: 's99:follow', hundred: 's99:hundred', out: 's99:out', door: 's99:door',
  s100: 's100', first: 's100:first', nine: 's100:nine', months: 's100:months', twentysix: 's100:twentysix',
  s101: 's101', every: 's101:every', fiftyseven: 's101:fiftyseven', computer: 's101:computer', power: 's101:power',
  s102: 's102', fifteen: 's102:fifteen', people: 's102:people',
  s103: 's103', thirtytwo: 's103:thirtytwo', everything: 's103:everything', sales: 's103:sales', marketing: 's103:marketing', partners: 's103:partners', offices: 's103:offices', running: 's103:running', company: 's103:company',
  s104: 's104', add: 's104:add', four: 's104:four', spent: 's104:spent', earned: 's104:earned',
  s105: 's105', still: 's105:still', losing: 's105:losing', four105: 's105:four', hundred105: 's105:hundred',
  s106: 's106', compare: 's106:compare', twentythree: 's106:twentythree', thousand: 's106:thousand', forty: 's106:forty', earned106: 's106:earned', dollars106: 's106:dollars', every106: 's106:every',
}
const Spend: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'door'], [q.s101 - 4, 'split'], [q.s104 - 4, 'sum'], [q.s106 - 4, 'compare']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'door' && (() => {
        // # a $100 bill walks (little legs) toward an open door labeled OUT; FIRST 9 MONTHS OF 2026 calendar
        const t = span(f, q.follow, q.door + 30)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform="translate(1500 940)"><rect x={-160} y={-460} width={320} height={460} fill="#FFF8E0" stroke={INK} strokeWidth={6} /><path d={`M-160 -460 L${-160 + 200 * on(f, q.out, 12)} -420 V-40 L-160 0 Z`} fill="#8A5A3A" stroke={INK} strokeWidth={6} /><text y={-500} textAnchor="middle" style={BB(56)} fill={INK}>OUT</text></g>
          <g transform={`translate(${lerp(300, 1380, t)} ${FL - 120 - Math.abs(Math.sin(f / 4)) * 16})`}><rect x={-120} y={-60} width={240} height={120} rx={10} fill="#9ACF8A" stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(60)} fill={INK}>$100</text><path d={`M-40 60 L${-50 + Math.sin(f / 3) * 20} 120 M40 60 L${50 - Math.sin(f / 3) * 20} 120`} stroke={INK} strokeWidth={8} /></g>
          <Calendar x={220} y={200} top="FIRST 9 MONTHS" big="2026" c={C.red} s={0.7} />
          <Tag x={960} y={100} t={f >= q.s99 ? 'FOLLOW THAT SAME $100 OUT THE DOOR' : 'BRINGING MONEY IN IS ONLY HALF THE STORY'} s={0.7} fill={C.paper} o={on(f, f >= q.s99 ? q.follow : q.bringing, 8)} />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # the 100 grid recolours as each cost is named: 57 chip-grey (computer power) · 15 blue (people) · 32 purple (rest) —
        //   overflowing by 4 past the edge
        const a = f >= q.fiftyseven ? 57 : 0; const b = f >= q.fifteen ? 15 : 0; const cc = f >= q.thirtytwo ? 28 : 0
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <Grid100 x={560} y={560} s={1.4} groups={[[a, '#5A6478'], [b, '#5AA8E8'], [cc, '#A88AD8']]} />
          {f >= q.thirtytwo && Array.from({ length: 4 }, (_, k) => <rect key={k} x={560 - 322 + k * 64} y={560 + 340 + on(f, q.thirtytwo + 10, 12) * 20} width={56} height={56} rx={8} fill={C.red} stroke={INK} strokeWidth={3} opacity={on(f, q.thirtytwo + 10, 12)} />)}
          <g transform="translate(1440 0)">{[['$57 · COMPUTER POWER', q.fiftyseven, '#5A6478'], ['$15 · ITS PEOPLE', q.fifteen, '#5AA8E8'], ['$32 · EVERYTHING ELSE', q.thirtytwo, '#A88AD8']].map(([t, at, col], k) => <g key={t as string} transform={`translate(0 ${260 + k * 180})`} opacity={on(f, at as number, 8)}><rect x={-360} y={-56} width={56} height={56} rx={8} fill={col as string} stroke={INK} strokeWidth={3} /><text x={-280} y={-12} style={BB(50)} fill={INK}>{t as string}</text></g>)}
            <g opacity={on(f, q.sales, 8)}><text x={-280} y={680} style={BB(30)} fill={C.grey}>{['SALES', 'MARKETING', 'PARTNERS', 'OFFICES', 'RUNNING THE COMPANY'].filter((_, k) => f >= [q.sales, q.marketing, q.partners, q.offices, q.running][k]).join(' · ')}</text></g></g>
          <Tag x={960} y={70} t="FOR EVERY $100 THAT CAME IN…" s={0.65} fill={C.paper} />
        </g>
      })()}
      {shot === 'sum' && (() => {
        // # a till receipt totals $104 SPENT vs $100 EARNED; a small red -$4 stamp
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(760 540)"><rect x={-300} y={-380} width={600} height={760} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{[['COMPUTER POWER', '$57'], ['PEOPLE', '$15'], ['EVERYTHING ELSE', '$32']].map(([a, b], k) => <g key={a}><text x={-260} y={-280 + k * 90} style={BB(40)} fill={INK}>{a}</text><text x={260} y={-280 + k * 90} textAnchor="end" style={BB(40)} fill={INK}>{b}</text></g>)}<path d="M-260 0 H260" stroke={INK} strokeWidth={5} strokeDasharray="14 10" /><text x={-260} y={80} style={BB(56)} fill={INK} opacity={on(f, q.add, 8)}>SPENT</text><text x={260} y={80} textAnchor="end" style={BB(56)} fill={C.red} opacity={on(f, q.four, 8)}>$104</text><text x={-260} y={170} style={BB(56)} fill={INK} opacity={on(f, q.earned, 8)}>EARNED</text><text x={260} y={170} textAnchor="end" style={BB(56)} fill="#2A8A4A" opacity={on(f, q.earned, 8)}>$100</text></g>
          <g transform={`translate(1400 480) rotate(-12) scale(${pop(f, q.losing)})`}><rect x={-230} y={-90} width={460} height={180} rx={14} fill="none" stroke={C.red} strokeWidth={12} /><text y={30} textAnchor="middle" style={BB(100)} fill={C.red}>−$4</text></g>
          <Tag x={1400} y={720} t="STILL LOSING — BUT ONLY ~$4 IN EVERY $100" s={0.55} fill={C.paper} o={on(f, q.still, 8)} />
        </g>
      })()}
      {shot === 'compare' && (() => {
        // # 2023 vs 2026 side by side: a giant red $1,440 spent tower next to a $104 block
        const t = on(f, q.thousand, 24)
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform={`translate(560 ${FL})`}><rect x={-160} y={-780 * t} width={320} height={780 * t} fill="#E85A5A" stroke={INK} strokeWidth={6} /><text y={-780 * t - 30} textAnchor="middle" style={BB(70)} fill={C.red} opacity={t}>$1,440</text><text y={70} textAnchor="middle" style={BB(44)} fill={INK}>2023</text></g>
          <g transform={`translate(1360 ${FL})`}><rect x={-160} y={-56} width={320} height={56} fill="#E8A85A" stroke={INK} strokeWidth={6} /><text y={-90} textAnchor="middle" style={BB(70)} fill={INK}>$104</text><text y={70} textAnchor="middle" style={BB(44)} fill={INK}>2026 (9 MO)</text></g>
          <Tag x={960} y={100} t="SPENT FOR EVERY $100 EARNED" s={0.75} fill={C.paper} o={on(f, q.compare, 8)} />
        </g>
      })()}
      <WGrade id="ans" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s101 - 4} /><Flash f={f} at={q.s104 - 4} /><Flash f={f} at={q.s106 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-loss (s107–s113)
const KLO = {
  s107: 's107', see: 's107:see', scarier: 's107:scarier', headline: 's107:headline', loss: 's107:loss', four: 's107:four', billion: 's107:billion', nine: 's107:nine', months: 's107:months',
  s108: 's108', real: 's108:real', paper: 's108:paper', most: 's108:most', money: 's108:money', walked: 's108:walked', door: 's108:door',
  s109: 's109', happened: 's109:happened',
  s110: 's110', borrowed: 's110:borrowed', special: 's110:special', loans: 's110:loans', turn: 's110:turn', shares: 's110:shares', later: 's110:later',
  s111: 's111', company: 's111:company', worth: 's111:worth', future: 's111:future', shares111: 's111:shares', worth2: 's111:worth#2', too: 's111:too',
  s112: 's112', accounting: 's112:accounting', rules: 's112:rules', count: 's112:count', rise: 's112:rise', cost: 's112:cost', ninetyfour: 's112:ninetyfour', billion112: 's112:billion',
  s113: 's113', gap: 's113:gap', actually: 's113:actually', running: 's113:running', business: 's113:business', smaller: 's113:smaller', one: 's113:one', three: 's113:three', billion113: 's113:billion',
}
const Loss: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KLO)
  const shot = cut(f, [[0, 'paper'], [q.s110 - 4, 'loan'], [q.s112 - 4, 'ledger'], [q.s113 - 4, 'gap']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'paper' && (() => {
        // # a newspaper spins in: LOSS OF $104 BILLION; then it's pinned "ON PAPER" — a closed door with nothing walking out
        const s108 = f >= q.s108
        return <g>
          <rect width={W} height={H} fill={s108 ? '#F4F0E8' : '#2A2238'} />
          <g transform={`translate(${s108 ? 620 : 960} 520) rotate(${(1 - on(f, q.headline, 20)) * 720}) scale(${on(f, q.headline, 20) * (s108 ? 0.8 : 1)})`}><rect x={-440} y={-300} width={880} height={600} fill="#F8F4EA" stroke={INK} strokeWidth={6} /><text y={-200} textAnchor="middle" style={BB(46)} fill={C.grey}>THE DAILY HEADLINE</text><text y={-60} textAnchor="middle" style={BB(80)} fill={INK}>A LOSS OF</text><text y={80} textAnchor="middle" style={BB(130)} fill={C.red} opacity={on(f, q.four, 8)}>$104 BILLION</text><text y={190} textAnchor="middle" style={BB(40)} fill={INK} opacity={on(f, q.nine, 8)}>IN NINE MONTHS</text>{Array.from({ length: 2 }, (_, k) => <rect key={k} x={-400} y={220 + k * 30} width={800} height={14} fill="#D8D0C0" />)}</g>
          {s108 && <g><g transform="translate(1440 900)"><rect x={-150} y={-440} width={300} height={440} fill="#8A5A3A" stroke={INK} strokeWidth={6} /><circle cx={100} cy={-220} r={14} fill={C.gold} /><text y={-480} textAnchor="middle" style={BB(46)} fill={INK}>THE DOOR</text></g><Tag x={1440} y={200} t="MOST OF IT NEVER WALKED OUT THE DOOR" s={0.55} fill="#B8F0A0" o={on(f, q.most, 8)} /><Tag x={620} y={920} t="REAL — ON PAPER" s={0.65} fill={C.paper} o={on(f, q.paper, 8)} /></g>}
          {f >= q.s109 && <Tag x={960} y={70} t="HERE'S WHAT HAPPENED" s={0.65} fill={C.gold} o={on(f, q.happened, 8)} />}
        </g>
      })()}
      {shot === 'loan' && (() => {
        // # a loan note with a hatching egg: it turns into SHARES later; the company building grows → those future shares
        //   (in the egg) swell too
        const grow = span(f, q.s111, q.too + 20)
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <g transform="translate(520 560)"><rect x={-260} y={-180} width={520} height={360} rx={10} fill="#FFF8E0" stroke={INK} strokeWidth={6} /><text y={-110} textAnchor="middle" style={BB(46)} fill={INK}>SPECIAL LOAN</text><text y={-50} textAnchor="middle" style={BB(30)} fill={C.grey}>TURNS INTO SHARES LATER</text>
            <g transform={`translate(0 70) scale(${0.7 + grow * 0.9})`}><ellipse cx={0} cy={0} rx={70} ry={90} fill="#F4E8D0" stroke={INK} strokeWidth={5} /><path d="M-60 -10 L-30 10 L0 -20 L30 10 L60 -10" stroke={INK} strokeWidth={4} fill="none" opacity={on(f, q.turn, 8)} /><text y={30} textAnchor="middle" style={BB(30)} fill={CLAY} opacity={on(f, q.shares, 8)}>SHARES</text></g></g>
          <Lab x={1380} y={FL} s={0.45 + grow * 0.35} sign="ANTHROPIC" col="#F2E6DA" />
          <Tag x={960} y={90} t={f >= q.s111 ? 'COMPANY WORTH MORE → THOSE FUTURE SHARES WORTH MORE' : 'IT HAD BORROWED THROUGH SPECIAL LOANS'} s={0.6} fill={C.paper} o={on(f, f >= q.s111 ? q.worth : q.borrowed, 8)} />
        </g>
      })()}
      {shot === 'ledger' && (() => {
        // # an accountant's ledger: the rise in value is written under COSTS — a fat line ~$94B
        return <g>
          <rect width={W} height={H} fill="#3A2A22" />
          <Lamp x={960} y={0} />
          <g transform="translate(960 560)"><rect x={-600} y={-360} width={1200} height={720} rx={10} fill="#FFF8E4" stroke={INK} strokeWidth={8} /><path d="M0 -360 V360" stroke="#C8B8A0" strokeWidth={6} /><text x={-300} y={-280} textAnchor="middle" style={BB(46)} fill={INK}>INCOME</text><text x={300} y={-280} textAnchor="middle" style={BB(46)} fill={INK}>COSTS</text>
            {Array.from({ length: 4 }, (_, k) => <rect key={k} x={-540} y={-200 + k * 70} width={400 - k * 40} height={18} rx={9} fill="#C8D8C0" />)}
            <g opacity={on(f, q.count, 8)}><rect x={40} y={-210} width={520} height={260 * on(f, q.ninetyfour, 20) + 40} rx={10} fill="#FFD0C8" stroke={C.red} strokeWidth={5} /><text x={300} y={-150} textAnchor="middle" style={BB(36)} fill={INK}>RISE IN THOSE SHARES</text><text x={300} y={-30} textAnchor="middle" style={BB(90)} fill={C.red} opacity={on(f, q.ninetyfour, 8)}>≈ $94B</text></g></g>
          <Tag x={960} y={70} t="THE ACCOUNTING RULES COUNT THAT RISE AS A COST" s={0.6} fill={C.paper} o={on(f, q.accounting, 8)} />
        </g>
      })()}
      {shot === 'gap' && (() => {
        // # the $104B bar splits: a huge pale "paper" part ($94B, dashed) peels away, leaving the real business gap ~$1.3B
        //   (plus other paper items) — a small solid red block
        const peel = on(f, q.smaller, 24)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform={`translate(${760 - peel * 240} ${FL})`} opacity={1 - peel * 0.6}><rect x={-160} y={-720} width={320} height={720} fill="#FFE8E0" stroke={C.red} strokeWidth={6} strokeDasharray="20 12" /><text y={-760} textAnchor="middle" style={BB(56)} fill={C.red}>$104B ON PAPER</text></g>
          <g transform={`translate(${lerp(760, 1360, peel)} ${FL})`}><rect x={-160} y={-40} width={320} height={40} fill={C.red} stroke={INK} strokeWidth={5} /><text y={-80} textAnchor="middle" style={BB(70)} fill={INK} opacity={on(f, q.one, 8)}>≈ $1.3B</text></g>
          <Tag x={1360} y={560} t="THE GAP FROM ACTUALLY RUNNING THE BUSINESS" s={0.5} fill="#B8F0A0" o={on(f, q.gap, 8)} />
          <Tag x={960} y={90} t="MUCH SMALLER" s={0.85} fill={C.paper} o={on(f, q.smaller, 8)} />
        </g>
      })()}
      <WGrade id="anlo" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s108} /><Flash f={f} at={q.s110 - 4} /><Flash f={f} at={q.s112 - 4} /><Flash f={f} at={q.s113 - 4} />
    </g>
  )
}

export const ANX_C = [
  makePiece('anr-api', 'Alive redraw, s67–s71: two gold pipes from the Claude card to 1 PAY AS YOU GO and 2 MONTHLY PLAN; a business app plugs a cable into Claude while a meter counts TEXT READ + WRITTEN into the thousands; a bank help chat on a big phone — WHY DID MY PAYMENT FAIL? — Claude writes an orange answer as the customer smiles and one small coin drops from A BANK into Claude\'s jar, A SMALL AMOUNT FOR THAT ONE ANSWER; a dark wall of 96 chat windows lighting up as a jar fills gold, × MILLIONS OF QUESTIONS A DAY — IT ADDS UP', {
    mood: 'light', Component: Api, beats: Object.values(KA), sfx: [['s70:small', 'tick', 0.05], ['s71:millions', 'pop', 0.04]] }),
  makePiece('anr-plans', 'Alive redraw, s72–s74: three podium tiers rise FREE $0 · PRO $20/MO · ULTRA $200/MO while you point and gasp, THE SECOND WAY: A MONTHLY PLAN; an office row of six desks where orange PLAN cards pop above each worker, COMPANIES BUY PLANS FOR THEIR STAFF TOO', {
    mood: 'light', Component: Plans, beats: Object.values(KPL), sfx: [['s73:ultra', 'pop', 0.05]] }),
  makePiece('anr-whales', 'Alive redraw, s75–s82: a gift box bursts open as you, phone in hand, get a red no-sign, MOST OF THE MONEY DOESN\'T COME FROM PEOPLE LIKE YOU; a harbour of $100K+ ships and a counter rolling to 11,900, while a pie fills to 74% OF ALL ITS REVENUE; a 10×10 grid of $100 — 74 orange blocks $74 · FROM ~11,900 BIG CUSTOMERS and 26 blue $26 · FROM ~40 MILLION SMALLER ONES with a swarm of dots; office towers trading gold dotted lines with Anthropic and growing taller, MOSTLY A BUSINESS THAT SELLS TO OTHER BUSINESSES → BIG CUSTOMERS KEPT BUYING MORE', {
    mood: 'light', Component: Whales, beats: Object.values(KW), sfx: [['s77:seventyfour', 'pop', 0.05], ['s79:seventyfour', 'tick', 0.04]] }),
  makePiece('anr-growth', 'Alive redraw, s83–s87: one rescaling bar chart — 2023 $41M, then 2024 $386M erupts and flattens it, MORE THAN 9× AS MUCH; 2025 $4.6B erupts, ALMOST 12× AS MUCH — AGAIN; then an orange 2026 · 9 MO $33B column dwarfs everything with confetti, JUST THE FIRST NINE MONTHS OF 2026', {
    mood: 'light', Component: Growth, beats: Object.values(KG), sfx: [['s85:eightysix', 'pop', 0.05], ['s86:billion', 'pop', 0.05], ['s87:thirtythree', 'pop', 0.06]] }),
  makePiece('anr-runrate', 'Alive redraw, s88–s97: a dark car speedometer at $81B/YR and a board IT\'S CALLED A RUN RATE, NOT MONEY ALREADY EARNED IN A YEAR; a calendar strip LAST 28 DAYS OF USE, then 13 orange strips fill a year × 13, + MONTHLY PLANS × 12; END OF OCTOBER a huge gold tag ≈ $81B; a polaroid of TODAY\'S PACE beside a growth-rate line bending down, ANTHROPIC ITSELF EXPECTS IT TO SLOW; a year sliced into 73 bars, one orange day drops out, ≈ $222M A DAY; a clock sweeps 4½ hours as a jar ALL OF 2023: $41M fills', {
    mood: 'light', Component: RunRate, beats: Object.values(KRR), sfx: [['s93:eightyone', 'pop', 0.05], ['s96:twentytwo', 'pop', 0.05]] }),
  makePiece('anr-spend', 'Alive redraw, s98–s106: a walking $100 bill heads for a door marked OUT, FIRST 9 MONTHS 2026; a 10×10 grid recolours $57 · COMPUTER POWER (slate), $15 · ITS PEOPLE (blue), $32 · EVERYTHING ELSE (purple) with four red blocks spilling over the edge and SALES · MARKETING · PARTNERS · OFFICES · RUNNING THE COMPANY; a receipt totals SPENT $104 / EARNED $100 with a red −$4 stamp; a towering 2023 $1,440 bar beside a squat 2026 $104 block, SPENT FOR EVERY $100 EARNED', {
    mood: 'light', Component: Spend, beats: Object.values(KS), sfx: [['s104:four', 'tick', 0.05], ['s106:thousand', 'pop', 0.05]] }),
  makePiece('anr-loss', 'Alive redraw, s107–s113: a newspaper spins in on a dark background: A LOSS OF $104 BILLION IN NINE MONTHS, then REAL — ON PAPER beside a closed door, MOST OF IT NEVER WALKED OUT THE DOOR; a SPECIAL LOAN note with an egg that hatches SHARES and swells as the Anthropic building grows; a lamp-lit ledger where COSTS gets a fat red RISE IN THOSE SHARES ≈ $94B; a dashed $104B ON PAPER tower peels away leaving a thin solid red ≈ $1.3B block, THE GAP FROM ACTUALLY RUNNING THE BUSINESS — MUCH SMALLER', {
    mood: 'light', Component: Loss, beats: Object.values(KLO), sfx: [['s107:billion', 'tick', 0.05], ['s113:one', 'pop', 0.05]] }),
]
