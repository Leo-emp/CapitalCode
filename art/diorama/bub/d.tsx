// ============================================================
// BUB — s92–s123: the AI test (question one, question two) and the ending (16:9, alive; a modern daylight palette).
// bub-q1 (s92–s104): the bakery chalkboard rolls into a gleaming chip lab — QUESTION 1: HOW MUCH PER $1 OF PROFIT?;
//   an NVIDIA chip on a pedestal ($3.97T on Nov 12 2026), four quarterly crates = $193B of profit; $3.97T ÷ $193B ≈ 21;
//   a small asterisk note: part of that profit came from gains on stakes in other companies; three podiums side by side
//   — CISCO 2000 ~208, AVERAGE BIG US COMPANY ~26, NVIDIA ~21; the number nudges up without the gains but stays far
//   from 200; a final row of three: BAKERY SENSIBLE 20, NVIDIA ~21, BAKERY AT THE PEAK 200, CISCO 2000 ~208.
// bub-q2 (s105–s114): QUESTION 2: WHERE DO THE PROFITS COME FROM?; tech giants' trucks queue at the chip factory to build
//   data centres; three giants' spending pile ($560B this year: buildings + equipment); a flashback mirror — 2000 cables
//   and boxes; a customer's foot lifting off the pedal, the seller's profit crate shrinking; the same price tag that
//   looked fair turns expensive; a big spending loop (SPEND → EARN ENOUGH? → KEEP SPENDING?) with a "?" fog over it —
//   companies, experts and us shrug.
// bub-end (s115–s123): "IS AI A BUBBLE?" bubble over a crowd; you hold two cards (Q1 PRICE PER $1 PROFIT / Q2 WHO PAYS,
//   CAN THEY KEEP PAYING?); a split world: internet won (lit globe) while 2000 prices fell apart; headlines blow away,
//   the two answers stay; you and a friend at the bakery counter as the friend says "AI is a bubble" and you raise two
//   fingers; the baker's chalkboard: THE PRICE YOU PAY MATTERS AS MUCH AS THE BUSINESS YOU BUY.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Laptop, Phone, PriceTag, Board, Plant, Lamp, Pool, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from '../bbw/kit'
import { SoapBubble, Bakery, Jar, Crt } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a big black AI chip with gold pins and a soft green glow
const Chip: React.FC<{ x: number; y: number; s?: number; f: number; label?: string }> = ({ x, y, s = 1, f, label = 'AI CHIP' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={210} fill="#7AF0B0" opacity={0.15 + 0.05 * Math.sin(f / 10)} />
    {Array.from({ length: 10 }, (_, k) => [0, 1, 2, 3].map((side) => <rect key={`${k}-${side}`} x={-112 + k * 24} y={-170} width={12} height={36} fill={C.gold} stroke={INK} strokeWidth={2} transform={`rotate(${side * 90})`} />))}
    <rect x={-140} y={-140} width={280} height={280} rx={20} fill="#1E2430" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-100} width={200} height={200} rx={10} fill="#2E3A4A" stroke="#7AF0B0" strokeWidth={4} />
    <text y={14} textAnchor="middle" style={BB(40)} fill="#7AF0B0">{label}</text>
  </g>
)
// # a podium block with a big number on top (for the side-by-side comparisons)
const Podium: React.FC<{ x: number; y: number; h: number; c: string; title: string; num: string; o: number }> = ({ x, y, h, c, title, num, o }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-150} y={-h * o} width={300} height={h * o} fill={c} stroke={INK} strokeWidth={6} />
    <text y={-h * o - 30} textAnchor="middle" style={BB(90)} fill={INK}>{num}</text>
    <rect x={-150} y={0} width={300} height={70} fill={C.paper} stroke={INK} strokeWidth={5} />
    <text y={46} textAnchor="middle" style={BB(title.length > 14 ? 26 : 34)} fill={INK}>{title}</text>
  </g>
)

// ------------------------------------------------------------ bub-q1 (s92–s104)
const K1 = {
  s92: 's92', ai: 's92:ai', test: 's92:test',
  s93: 's93', question: 's93:question', paying: 's93:paying', dollar: 's93:dollar', profit: 's93:profit', now: 's93:now',
  s94: 's94', nvidia: 's94:nvidia', chips: 's94:chips', runs: 's94:runs',
  s95: 's95', november: 's95:november', company: 's95:company', worth: 's95:worth', three: 's95:three', trillion: 's95:trillion',
  s96: 's96', four: 's96:four', quarters: 's96:quarters', made: 's96:made', ninetythree: 's96:ninetythree', billion: 's96:billion', profit96: 's96:profit',
  s97: 's97', divide: 's97:divide', twentyone: 's97:twentyone', each: 's97:each', yearly: 's97:yearly',
  s98: 's98', honest: 's98:honest', catch: 's98:catch', gains: 's98:gains', companies: 's98:companies', invested: 's98:invested', selling: 's98:selling', chips98: 's98:chips',
  s99: 's99', cisco: 's99:cisco', peak: 's99:peak', eight: 's99:eight', average: 's99:average', big: 's99:big', twentysix: 's99:twentysix',
  s100: 's100', first: 's100:first', biggest: 's100:biggest', priced: 's100:priced', cisco100: 's100:cisco', thousand: 's100:thousand',
  s101: 's101', investment: 's101:investment', out: 's101:out', goes: 's101:goes', little: 's101:little', nowhere: 's101:nowhere', hundred: 's101:hundred',
  s102: 's102', side: 's102:side', bakery: 's102:bakery', sensible: 's102:sensible', twenty: 's102:twenty', nvidia102: 's102:nvidia', twentyone102: 's102:twentyone',
  s103: 's103', thousand103: 's103:thousand', two3: 's103:two#3', height: 's103:height', excitement: 's103:excitement', two: 's103:two', cisco103: 's103:cisco', eight103: 's103:eight',
  s104: 's104', half: 's104:half', test104: 's104:test',
}
const Q1: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, K1)
  const shot = cut(f, [[0, 'lab'], [q.s96 - 4, 'crates'], [q.s98 - 4, 'catch'], [q.s99 - 4, 'podiums'], [q.s102 - 4, 'row']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'lab' && (() => {
        // # a gleaming chip lab; the baker wheels his chalkboard in: QUESTION 1; the chip on a pedestal, $3.97T price board
        const cam = camAt(f, [[0, 760, 540, 1.0], [q.nvidia, 1100, 520, 1.08]], 30)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#EAF4F8" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={0} width={14} height={H} fill="#D4E6EE" />)}
          {[300, 960, 1620].map((x) => <rect key={x} x={x - 140} y={40} width={280} height={20} rx={10} fill="#FFFFFF" stroke="#B8CCD8" strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D8E0" />
          <g transform="translate(520 470)"><rect x={-380} y={-240} width={760} height={420} rx={16} fill="#2E3A34" stroke={C.wood} strokeWidth={18} />
            <text y={-140} textAnchor="middle" style={BB(56, 3)} fill={C.sun} opacity={on(f, q.question, 8)}>QUESTION 1</text>
            <text y={-50} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={on(f, q.paying, 8)}>HOW MUCH PER</text>
            <text y={30} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={on(f, q.dollar, 8)}>$1 OF PROFIT</text>
            <text y={110} textAnchor="middle" style={BB(56)} fill={C.mint} opacity={on(f, q.now, 8)}>RIGHT NOW?</text></g>
          <g transform="translate(1320 960)"><rect x={-180} y={-260} width={360} height={260} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><Chip x={0} y={-460} s={0.9} f={f} label="NVIDIA" /></g>
          <SoapBubble id="q1" x={1320} y={500} r={260} f={f} o={on(f, q.s92, 10) * (1 - on(f, q.nvidia, 10))} label="AI" lsize={110} />
          <Board x={1320} y={130} w={560} h={150} c="#0A0E1E" o={on(f, q.worth, 8)}><text x={0} y={-24} textAnchor="middle" style={BB(36)} fill="#CFE6FF">WHOLE COMPANY · NOV 12 2026</text><text x={0} y={52} textAnchor="middle" style={BB(90)} fill={C.gold}>$3.97T</text></Board>
          <Cast who="stChef" pose={act(f, [[q.s92, 'push', 'smiling'], [q.test, 'present', 'smiling'], [q.s93, 'point', 'thinking']])} at={P(140, FL + 90, 0.8)} f={f} seed={2} />
          <Cast who="ikLabB" pose={act(f, [[q.s94, 'present', 'smiling'], [q.runs, 'point', 'smiling'], [q.trillion, 'shock', 'shocked']])} at={P(1760, FL + 90, 0.8)} f={f} flip seed={4} />
        </WShot>
      })()}
      {shot === 'crates' && (() => {
        // # four quarterly crates roll in (Q1–Q4) = $193B profit; the chalkboard divides: ≈ 21
        const n = Math.min(4, Math.floor(span(f, q.four, q.billion) * 5))
        return <g>
          <rect width={W} height={H} fill="#EAF4F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D8E0" />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${260 + k * 260} ${FL})`} opacity={k < n ? 1 : 0.15}><rect x={-110} y={-140} width={220} height={140} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" style={BB(44)} fill="#FFFFFF">Q{k + 1}</text><CoinStack x={0} y={-150} n={k < n ? 6 : 0} /></g>)}
          <Board x={650} y={260} w={620} h={150} c="#0A0E1E" o={on(f, q.made, 8)}><text x={0} y={-24} textAnchor="middle" style={BB(36)} fill="#CFE6FF">PROFIT · LAST 4 REPORTED QUARTERS</text><text x={0} y={52} textAnchor="middle" style={BB(90)} fill={C.green}>$193B</text></Board>
          <g transform="translate(1480 480)" opacity={on(f, q.s97, 8)}><rect x={-340} y={-260} width={680} height={520} rx={16} fill="#2E3A34" stroke={C.wood} strokeWidth={18} />
            <text y={-130} textAnchor="middle" style={BB(80)} fill="#FFFFFF">$3.97T</text><text y={-40} textAnchor="middle" style={BB(80)} fill={C.sun}>÷ $193B</text>
            <text y={120} textAnchor="middle" style={BB(150)} fill={C.mint} opacity={on(f, q.twentyone, 8)}>≈ 21</text></g>
          <Cast who="ikWorker" pose={act(f, [[q.s96, 'push', 'smiling'], [q.billion, 'present', 'smiling'], [q.s97, 'thumbsUp', 'smiling']])} at={P(1180, FL + 90, 0.78)} f={f} flip seed={3} />
        </g>
      })()}
      {shot === 'catch' && (() => {
        // # an honest catch: one profit crate holds a different label — GAINS ON STAKES IN OTHER COMPANIES — not chip sales
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CCB8" />
          <g transform="translate(620 940)"><rect x={-200} y={-200} width={400} height={200} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-110} textAnchor="middle" style={BB(46)} fill="#FFFFFF">PROFIT</text>
            {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${-150 + k * 60} -230)`}><rect x={-24} y={-24} width={48} height={48} rx={6} fill={k > 3 && on(f, q.gains, 8) > 0.5 ? C.lilac : '#1E2430'} stroke={INK} strokeWidth={3} /></g>)}</g>
          <g transform="translate(1260 420)" opacity={on(f, q.gains, 8)}><rect x={-340} y={-150} width={680} height={300} rx={14} fill={C.paper} stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(50)} fill={C.lilac}>* PART OF IT:</text><text y={0} textAnchor="middle" style={BB(46)} fill={INK}>GAINS ON STAKES IN</text><text y={60} textAnchor="middle" style={BB(46)} fill={INK}>OTHER COMPANIES</text>
            <text y={124} textAnchor="middle" style={BB(36)} fill={C.grey} opacity={on(f, q.selling, 8)}>NOT ONLY FROM SELLING CHIPS</text></g>
          <path d="M880 760 Q1000 640 980 560" fill="none" stroke={C.lilac} strokeWidth={8} opacity={on(f, q.gains, 8)} />
          <Cast who="lyAnalyst" pose={act(f, [[q.s98, 'holdUp', 'thinking'], [q.catch, 'point', 'thinking'], [q.selling, 'shrug', 'neutral']])} at={P(1700, FL + 90, 0.82)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'podiums' && (() => {
        // # three podiums rise: CISCO 2000 ~208 (towering), AVERAGE BIG US CO. ~26, NVIDIA ~21; taking the gains out nudges 21 up a bit
        const adj = on(f, q.goes, 14)
        return <g>
          <Grad id="pd-sky" top="#86CCFF" bottom="#EAF8FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D8E0" />
          <Podium x={420} y={FL - 70} h={720} c={C.red} title="CISCO 2000" num="~208" o={on(f, q.cisco, 14)} />
          <Podium x={960} y={FL - 70} h={90} c={C.blue} title="AVERAGE BIG US CO." num="~26" o={on(f, q.average, 14)} />
          <Podium x={1500} y={FL - 70} h={lerp(72, 96, adj)} c={C.green} title="NVIDIA" num={adj > 0.5 ? '~21↑' : '~21'} o={on(f, q.s100, 14)} />
          <g opacity={on(f, q.priced, 8)} transform="translate(1500 560) rotate(-6)"><rect x={-220} y={-50} width={440} height={100} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(46)} fill={C.green2}>NOT PRICED LIKE CISCO</text></g>
          <g opacity={on(f, q.nowhere, 8)} transform="translate(960 380)"><path d="M520 -60 L-80 -60" stroke={C.red} strokeWidth={6} strokeDasharray="18 12" /><text x={220} y={-80} textAnchor="middle" style={BB(46)} fill={C.red}>NOWHERE NEAR 200</text></g>
          <Cast who="hero" pose={act(f, [[q.s99, 'point', 'thinking'], [q.twentysix, 'present', 'smiling'], [q.s100, 'thumbsUp', 'smiling'], [q.s101, 'measure', 'thinking']])} at={P(1800, FL + 90, 0.76)} f={f} flip />
        </g>
      })()}
      {shot === 'row' && (() => {
        // # a line-up on the bakery street: four price tags hanging from shop signs — BAKERY (SENSIBLE) 20, NVIDIA ~21, BAKERY AT THE PEAK 200, CISCO 2000 ~208
        const items = [['BAKERY · SENSIBLE', '20', q.sensible, C.mint], ['NVIDIA TODAY', '~21', q.twentyone102, C.green], ['BAKERY · PEAK', '200', q.two, C.coral], ['CISCO 2000', '~208', q.eight103, C.red]] as [string, string, number, string][]
        return <g>
          <Grad id="rw-sky" top="#86CCFF" bottom="#FFF0D8" />
          {items.map(([t, n, at, col], k) => { const x = 260 + k * 460; const big = k >= 2; return <g key={t}>
            <rect x={x - 180} y={360} width={360} height={600} fill={['#F0D0C0', '#D8E0F0', '#FFD8C8', '#D0D8F0'][k]} stroke={INK} strokeWidth={5} />
            <rect x={x - 160} y={380} width={320} height={60} rx={8} fill={C.paper} stroke={INK} strokeWidth={4} /><text x={x} y={424} textAnchor="middle" style={BB(32)} fill={INK}>{t}</text>
            <g transform={`translate(${x} ${560 + 20 * Math.sin(f / 18 + k)}) scale(${pop(f, at) * (big ? 1.25 : 1)})`}><path d="M0 -110 V-70" stroke={INK} strokeWidth={4} /><rect x={-110} y={-70} width={220} height={130} rx={14} fill={col} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(90)} fill="#FFFFFF">{n}</text></g>
            {big && <SoapBubble id={`rw${k}`} x={x} y={560} r={190} f={f} o={on(f, at + 6, 10)} />}
          </g> })}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          <Board x={960} y={150} w={700} h={80} c={C.navy} o={on(f, q.half, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>THAT'S ONLY HALF THE TEST</text></Board>
          <Cast who="stChef" pose={act(f, [[q.s102, 'present', 'smiling'], [q.excitement, 'shock', 'shocked'], [q.s104, 'countOne', 'thinking']])} at={P(140, FL + 100, 0.7)} f={f} seed={2} />
        </g>
      })()}
      <WGrade id="q1" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s96 - 4} /><Flash f={f} at={q.s98 - 4} /><Flash f={f} at={q.s99 - 4} /><Flash f={f} at={q.s102 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-q2 (s105–s114)
const K2 = {
  s105: 's105', question: 's105:question', profits: 's105:profits', come: 's105:come', last: 's105:last',
  s106: 's106', customers: 's106:customers', buying: 's106:buying', chips: 's106:chips', giant: 's106:giant', tech: 's106:tech', data: 's106:data', centers: 's106:centers',
  s107: 's107', three: 's107:three', amazon: 's107:amazon', alphabet: 's107:alphabet', meta: 's107:meta', spend: 's107:spend', five: 's107:five', sixty: 's107:sixty', billion: 's107:billion', buildings: 's107:buildings', equipment: 's107:equipment', year: 's107:year',
  s108: 's108', exactly: 's108:exactly', story: 's108:story', warning: 's108:warning',
  s109: 's109', profits109: 's109:profits', customers109: 's109:customers', racing: 's109:racing', build: 's109:build', cables: 's109:cables', boxes: 's109:boxes', internet: 's109:internet',
  s110: 's110', ever: 's110:ever', slow: 's110:slow', down: 's110:down', profits110: 's110:profits', shrink: 's110:shrink', fast: 's110:fast',
  s111: 's111', shrink111: 's111:shrink', price: 's111:price', fair: 's111:fair', suddenly: 's111:suddenly', expensive: 's111:expensive',
  s112: 's112', real: 's112:real', question112: 's112:question', price112: 's112:price', high: 's112:high',
  s113: 's113', spending: 's113:spending', earns: 's113:earns', enough: 's113:enough', money: 's113:money', spending2: 's113:spending#2',
  s114: 's114', nobody: 's114:nobody', knows: 's114:knows', sure: 's114:sure', companies: 's114:companies', experts: 's114:experts', us: 's114:us',
}
const Q2: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, K2)
  const shot = cut(f, [[0, 'trucks'], [q.s107 - 4, 'pile'], [q.s108 - 4, 'mirror'], [q.s110 - 4, 'pedal'], [q.s112 - 4, 'loop']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'trucks' && (() => {
        // # QUESTION 2 on the chalkboard; trucks from giant tech firms queue at the chip factory, chips loaded, carried to data centres
        return <g>
          <Grad id="qt-sky" top="#86CCFF" bottom="#EAF8FF" />
          <g transform="translate(420 520)"><rect x={-340} y={-240} width={680} height={380} rx={16} fill="#2E3A34" stroke={C.wood} strokeWidth={18} />
            <text y={-140} textAnchor="middle" style={BB(56, 3)} fill={C.sun}>QUESTION 2</text>
            <text y={-50} textAnchor="middle" style={BB(50)} fill="#FFFFFF" opacity={on(f, q.profits, 8)}>WHERE DO THE PROFITS</text>
            <text y={10} textAnchor="middle" style={BB(50)} fill="#FFFFFF" opacity={on(f, q.come, 8)}>COME FROM?</text>
            <text y={90} textAnchor="middle" style={BB(50)} fill={C.mint} opacity={on(f, q.last, 8)}>CAN THEY LAST?</text></g>
          {/* chip factory + data centre */}
          <g transform="translate(1000 960)" opacity={on(f, q.s106, 8)}><rect x={-140} y={-300} width={280} height={300} fill="#E0E8F0" stroke={INK} strokeWidth={5} /><rect x={-140} y={-340} width={280} height={40} fill="#1E2430" stroke={INK} strokeWidth={4} /><text y={-312} textAnchor="middle" style={BB(28)} fill="#7AF0B0">CHIPS</text><rect x={-60} y={-120} width={120} height={120} fill="#B8C8D8" stroke={INK} strokeWidth={4} /></g>
          <g transform="translate(1720 960)" opacity={on(f, q.data, 8)}><rect x={-170} y={-360} width={340} height={360} fill="#3A4A68" stroke={INK} strokeWidth={5} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-150 + (k % 4) * 76} y={-330 + Math.floor(k / 4) * 100} width={60} height={70} fill="#2A3450" stroke="#7AF0B0" strokeWidth={2} />)}<text y={-376} textAnchor="middle" style={BB(32)} fill={INK}>DATA CENTRE</text></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AA0AE" />
          {Array.from({ length: 3 }, (_, k) => { const t = ((f - q.buying) / 110 + k / 3) % 1; return f > q.buying - 30 && <g key={k} transform={`translate(${lerp(1120, 1560, t)} ${FL + 50})`}><rect x={-90} y={-90} width={140} height={90} rx={6} fill={['#4A6AC8', '#E8443A', '#3EB86A'][k]} stroke={INK} strokeWidth={4} /><rect x={50} y={-66} width={50} height={66} rx={6} fill="#5A6A88" stroke={INK} strokeWidth={4} /><circle cx={-60} cy={0} r={16} fill={INK} /><circle cx={70} cy={0} r={16} fill={INK} /><rect x={-60} y={-70} width={40} height={30} fill="#1E2430" /></g> })}
          <Cast who="ikLabB" pose={act(f, [[q.s106, 'carry', 'smiling'], [q.giant, 'offer', 'smiling']])} at={P(880, FL + 90, 0.72)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'pile' && (() => {
        // # three giants (logo-free coloured towers: the shop, the search engine owner, the social network) pour into one pile:
        //   ~$560B this year on buildings and equipment
        const pile = span(f, q.spend, q.year + 10)
        return <g>
          <rect width={W} height={H} fill="#EEF2FA" />
          {[['AMAZON', '#F2A23A', q.amazon], ['ALPHABET', '#4A8AE8', q.alphabet], ['META', '#3A6AE0', q.meta]].map(([t, col, at], k) => <g key={t as string} transform={`translate(${300 + k * 660} 520)`} opacity={on(f, at as number, 8)}><rect x={-130} y={-360} width={260} height={360} fill={col as string} stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-100 + (j % 2) * 120} y={-330 + Math.floor(j / 2) * 80} width={80} height={50} fill="#FFFFFF" opacity={0.5} />)}<text y={-380} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text>
            {Array.from({ length: 4 }, (_, j) => { const t2 = ((f - q.spend) / 30 + j / 4) % 1; return f > q.spend && <Bill key={j} x={lerp(0, 660 - k * 660 + 0, t2) * (k === 1 ? 0 : 1) + (k === 1 ? 0 : 0)} y={lerp(30, 330, t2)} s={0.6} r={t2 * 180} /> })}</g>)}
          <g transform="translate(960 960)"><path d={`M${-500 * pile - 60} 0 Q0 ${-380 * pile - 40} ${500 * pile + 60} 0 Z`} fill={C.gold} stroke={INK} strokeWidth={6} />{Array.from({ length: Math.round(30 * pile) }, (_, k) => <Coin key={k} x={(rr(k) - 0.5) * 800 * pile} y={-20 - rr(k + 5) * 260 * pile * (1 - Math.abs(rr(k) - 0.5))} s={0.9} />)}</g>
          {/* buildings + equipment icons on the pile */}
          <g transform="translate(760 640)" opacity={on(f, q.buildings, 8)}><rect x={-70} y={-120} width={140} height={120} fill="#3A4A68" stroke={INK} strokeWidth={4} /><text y={-130} textAnchor="middle" style={BB(28)} fill={INK}>BUILDINGS</text></g>
          <g transform="translate(1160 640)" opacity={on(f, q.equipment, 8)}><rect x={-60} y={-90} width={120} height={90} rx={10} fill="#1E2430" stroke="#7AF0B0" strokeWidth={4} /><text y={-100} textAnchor="middle" style={BB(28)} fill={INK}>EQUIPMENT</text></g>
          <Board x={960} y={110} w={660} h={110} c="#0A0E1E" o={on(f, q.billion, 8)}><text x={0} y={42} textAnchor="middle" style={BB(90)} fill={C.gold}>~$560B THIS YEAR</text></Board>
        </g>
      })()}
      {shot === 'mirror' && (() => {
        // # a tall mirror: today's data-centre racks; its reflection shows 2000's cables and blue Cisco boxes — the warning
        return <g>
          <rect width={W} height={H} fill="#2A2438" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A3048" />
          {/* today: racks */}
          <g transform="translate(420 960)">{Array.from({ length: 3 }, (_, k) => <g key={k} transform={`translate(${-200 + k * 200} 0)`}><rect x={-80} y={-560} width={160} height={560} fill="#2A3450" stroke="#7AF0B0" strokeWidth={4} />{Array.from({ length: 10 }, (_, j) => <rect key={j} x={-64} y={-540 + j * 54} width={128} height={36} fill="#1E2430" stroke="#7AF0B0" strokeWidth={2} />)}</g>)}<text y={-600} textAnchor="middle" style={BB(56)} fill="#7AF0B0">TODAY</text></g>
          {/* the mirror frame showing 2000 */}
          <g transform="translate(1320 520)"><rect x={-380} y={-440} width={760} height={880} rx={40} fill="#3A4A7A" stroke={C.gold} strokeWidth={22} opacity={on(f, q.s108, 10)} />
            <g opacity={on(f, q.story, 10)}><rect x={-340} y={-400} width={680} height={800} rx={26} fill="#1A2440" />
              {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M-300 ${-300 + k * 110} Q0 ${-240 + k * 110} 300 ${-300 + k * 110}`} stroke={MINI_C[k]} strokeWidth={10} fill="none" opacity={on(f, q.cables, 8)} />)}
              {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-250 + (k % 3) * 180} y={-150 + Math.floor(k / 3) * 220} width={140} height={60} rx={6} fill={C.blue} stroke={INK} strokeWidth={4} opacity={on(f, q.boxes, 8)} />)}
              <text y={-330} textAnchor="middle" style={BB(56)} fill="#CFE6FF">2000</text>
              <g transform="translate(0 330)" opacity={on(f, q.warning, 8)}><rect x={-200} y={-44} width={400} height={88} rx={12} fill={C.sun} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>⚠ WARNING</text></g></g></g>
          <Cast who="coder" pose={act(f, [[q.s108, 'lookFar', 'thinking'], [q.warning, 'shock', 'shocked'], [q.s109, 'point', 'thinking']])} at={P(860, FL + 90, 0.82)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'pedal' && (() => {
        // # a customer's foot lifts off a SPEND pedal; the seller's profit crate shrinks fast; the same "FAIR" price tag on the shelf
        //   flips to EXPENSIVE as the crate under it shrinks
        const lift = on(f, q.slow, 16)
        const shrink = on(f, q.shrink, 20)
        return <g>
          <rect width={W} height={H} fill="#F4EEE4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CCB8" />
          <g transform="translate(420 900)"><rect x={-160} y={-60} width={320} height={60} rx={10} fill="#3A3E4C" stroke={INK} strokeWidth={5} /><g transform={`rotate(${-18 * lift} -140 -60)`}><rect x={-140} y={-110} width={260} height={50} rx={10} fill={C.green} stroke={INK} strokeWidth={5} /><text x={-10} y={-74} textAnchor="middle" style={BB(32)} fill="#FFFFFF">SPEND</text></g>
            <g transform={`translate(-20 ${-150 - 160 * lift})`}><path d="M-80 0 H60 Q100 0 100 30 H-80 Z" fill="#2A2A3A" stroke={INK} strokeWidth={5} /><rect x={-60} y={-160} width={70} height={160} fill="#4A6AC8" stroke={INK} strokeWidth={5} /></g></g>
          <g transform={`translate(1100 ${FL})`}><rect x={-160 * lerp(1, 0.4, shrink)} y={-200 * lerp(1, 0.4, shrink)} width={320 * lerp(1, 0.4, shrink)} height={200 * lerp(1, 0.4, shrink)} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-60 * lerp(1, 0.4, shrink)} textAnchor="middle" style={BB(46 * lerp(1, 0.6, shrink))} fill="#FFFFFF">SELLER'S PROFIT</text></g>
          {/* the price tag: FAIR → EXPENSIVE */}
          <g transform={`translate(1560 ${520 + 6 * Math.sin(f / 8)}) rotate(-6)`} opacity={on(f, q.s111, 8)}><path d="M0 -150 V-110" stroke={INK} strokeWidth={4} /><rect x={-170} y={-110} width={340} height={160} rx={14} fill={on(f, q.expensive, 8) > 0.5 ? C.red : C.mint} stroke={INK} strokeWidth={6} /><text y={-40} textAnchor="middle" style={BB(40)} fill={INK}>SAME PRICE</text><text y={26} textAnchor="middle" style={BB(66)} fill="#FFFFFF">{on(f, q.expensive, 8) > 0.5 ? 'EXPENSIVE' : 'LOOKS FAIR'}</text></g>
          <Cast who="lyAnalyst" pose={act(f, [[q.s110, 'point', 'thinking'], [q.shrink, 'shock', 'shocked'], [q.s111, 'explain', 'thinking'], [q.expensive, 'facepalm', 'worried']])} at={P(1320, FL + 90, 0.8)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'loop' && (() => {
        // # a spending loop in fog: SPEND → EARN ENOUGH? → KEEP SPENDING?; a big "?" sign; the companies, an expert and you shrug
        return <g>
          <Grad id="ql-sky" top="#A8B4C8" bottom="#EEF0F4" />
          {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={(k * 380 + f * 0.8) % 2300 - 200} cy={200 + (k % 3) * 160} rx={260} ry={60} fill="#FFFFFF" opacity={0.6} />)}
          <g transform="translate(860 470)">
            <circle r={300} fill="none" stroke={C.navy} strokeWidth={14} strokeDasharray="40 20" transform={`rotate(${f})`} />
            {[['SPEND', q.spending, -90], ['EARN ENOUGH?', q.earns, 30], ['KEEP SPENDING?', q.spending2, 150]].map(([t, at, a]) => { const r = (a as number) * Math.PI / 180; return <g key={t as string} transform={`translate(${Math.cos(r) * 300} ${Math.sin(r) * 300}) scale(${pop(f, at as number)})`}><rect x={-160} y={-46} width={320} height={92} rx={16} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text></g> })}
            <text y={60} textAnchor="middle" style={BB(240)} fill={C.red} opacity={on(f, q.nobody, 8)}>?</text>
          </g>
          <Board x={960} y={110} w={760} h={80} c={C.navy} o={on(f, q.real, 8)}><text x={0} y={28} textAnchor="middle" style={BB(54)} fill={C.gold}>NOT ONLY: IS THE PRICE TOO HIGH?</text></Board>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {[['plBiz', 1360, q.companies], ['lyAnalyst', 1580, q.experts], ['hero', 1800, q.us]].map(([who, x, at], k) => <Cast key={who as string} who={who as string} pose={act(f, [[q.s112, 'think', 'thinking'], [at as number, 'shrug', 'thinking']])} at={P(x as number, FL + 90, 0.76)} f={f} flip seed={k + 2} />)}
        </g>
      })()}
      <WGrade id="q2" tint="#FFB86B" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s107 - 4} /><Flash f={f} at={q.s108 - 4} /><Flash f={f} at={q.s110 - 4} /><Flash f={f} at={q.s112 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-end (s115–s123)
const KE = {
  s115: 's115', ai: 's115:ai', bubble: 's115:bubble',
  s116: 's116', word: 's116:word', check: 's116:check', two: 's116:two', questions: 's116:questions',
  s117: 's117', one: 's117:one', dollars: 's117:dollars', paying: 's117:paying', profit: 's117:profit', bakery: 's117:bakery', twenty: 's117:twenty', hundred: 's117:hundred',
  s118: 's118', two118: 's118:two', paying118: 's118:paying', profits: 's118:profits', keep: 's118:keep',
  s119: 's119', dotcom: 's119:dotcom', technology: 's119:technology', change: 's119:change', world: 's119:world', prices: 's119:prices', apart: 's119:apart',
  s120: 's120', internet: 's120:internet', won: 's120:won', buyers: 's120:buyers', top: 's120:top', lost: 's120:lost',
  s121: 's121', whether: 's121:whether', same: 's121:same', answers: 's121:answers', headlines: 's121:headlines',
  s122: 's122', next: 's122:next', tells: 's122:tells', bubble122: 's122:bubble', know: "s122:you'll", questions122: 's122:questions', ask: 's122:ask',
  s123: 's123', remember: 's123:remember', bakery123: 's123:bakery', price: 's123:price', matters: 's123:matters', business: 's123:business', buy: 's123:buy',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'crowd'], [q.s119 - 4, 'split'], [q.s121 - 4, 'wind'], [q.s122 - 4, 'counter'], [q.s123 - 4, 'board']] as [number, string][])
  const FL = 960
  const Card: React.FC<{ x: number; y: number; n: string; t1: string; t2: string; o: number; r?: number }> = ({ x, y, n, t1, t2, o, r = 0 }) => o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${o})`}><rect x={-230} y={-120} width={460} height={240} rx={18} fill={C.paper} stroke={INK} strokeWidth={6} /><circle cx={-170} cy={-60} r={40} fill={C.blue} stroke={INK} strokeWidth={5} /><text x={-170} y={-44} textAnchor="middle" style={BB(56)} fill="#FFFFFF">{n}</text><text x={30} y={-40} textAnchor="middle" style={BB(40)} fill={INK}>{t1}</text><text x={0} y={50} textAnchor="middle" style={BB(40)} fill={C.blue2}>{t2}</text></g>
  )
  return (
    <g>
      {shot === 'crowd' && (() => {
        // # "IS AI A BUBBLE?" bubble over a crowd; you step forward and hold up two cards: Q1 and Q2
        return <g>
          <Grad id="ec-sky" top="#7AB8F0" bottom="#FFE4C8" />
          {Array.from({ length: 16 }, (_, k) => <rect key={k} x={k * 125} y={420 + rr(k) * 200} width={110} height={700} fill={['#D8C0E0', '#C0D0F0', '#F0D0C0', '#C8E0D0'][k % 4]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <SoapBubble id="ec" x={960} y={280} r={220} f={f} label="AI?" lsize={130} />
          <rect x={0} y={FL - 40} width={W} height={H - FL + 40} fill="#D8CFC0" />
          {Array.from({ length: 12 }, (_, k) => <Mini key={k} x={80 + k * 160} y={1040} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}
          <Card x={560} y={560} n="1" t1="PRICE PER $1 PROFIT?" t2="20 YEARS OR 200?" o={on(f, q.one, 10)} r={-4} />
          <Card x={1360} y={560} n="2" t1="WHO PAYS THE PROFITS?" t2="CAN THEY KEEP PAYING?" o={on(f, q.two118, 10)} r={4} />
          <Cast who="hero" pose={act(f, [[q.s115, 'scratchHead', 'thinking'], [q.s116, 'confident', 'smiling'], [q.two, 'countA', 'smiling', 'countB', 10], [q.s117, 'holdUp', 'smiling'], [q.s118, 'present', 'smiling']])} at={P(960, FL + 80, 0.9)} f={f} />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # a split world: the internet WON (lit globe, people online) | 2000 prices fell apart (a chart shatters into shards)
        const shatter = on(f, q.apart, 16)
        return <g>
          <rect width={960} height={H} fill="#1A2A4A" /><rect x={960} width={960} height={H} fill="#3A2438" />
          <line x1={960} y1={0} x2={960} y2={H} stroke={INK} strokeWidth={8} />
          <g transform="translate(480 480)"><circle r={240} fill="#2E6AC8" stroke={INK} strokeWidth={8} /><path d="M-160 -110 q60 -40 120 0 q40 60 -30 110 q-70 20 -90 -110 Z M60 -50 q90 -40 140 40 q-20 100 -120 80 Z" fill="#5AC878" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 + f / 70; return <g key={k} opacity={on(f, q.change + k, 6)}><path d={`M0 0 L${Math.cos(a) * 330} ${Math.sin(a) * 330}`} stroke="#6AE0FF" strokeWidth={4} /><circle cx={Math.cos(a) * 330} cy={Math.sin(a) * 330} r={14} fill="#FFF0A0" stroke={INK} strokeWidth={3} /></g> })}</g>
          <text x={480} y={900} textAnchor="middle" style={BB(70)} fill="#6AE0FF" opacity={on(f, q.won, 8)}>THE INTERNET WON</text>
          <g transform="translate(1440 480)">{Array.from({ length: 8 }, (_, k) => { const x0 = -300 + k * 80, y0 = -200 + k * 40 * (k < 5 ? -1 : 1) + 160; return <g key={k} transform={`translate(${x0 + (rr(k) - 0.5) * 300 * shatter} ${y0 + 400 * shatter * rr(k + 3)}) rotate(${shatter * (rr(k) - 0.5) * 180})`}><path d="M0 0 L80 -30" stroke={C.red} strokeWidth={14} strokeLinecap="round" /></g> })}</g>
          <text x={1440} y={900} textAnchor="middle" style={BB(60)} fill="#FF9A8A" opacity={on(f, q.lost, 8)}>BUYERS AT THE TOP LOST</text>
          <Calendar x={1800} y={160} top="YEAR" big="2000" c={C.red} s={0.7} />
        </g>
      })()}
      {shot === 'wind' && (() => {
        // # a gust: headline papers blow away across the square; the two question cards stay pinned to a board
        return <g>
          <Grad id="ew-sky" top="#86CCFF" bottom="#FFF0D8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          <g transform="translate(960 520)"><rect x={-560} y={-300} width={1120} height={600} rx={16} fill="#D8A868" stroke={INK} strokeWidth={8} />
            <Card x={-270} y={0} n="1" t1="PRICE PER $1 PROFIT?" t2="20 YEARS OR 200?" o={1} r={-3} />
            <Card x={270} y={0} n="2" t1="WHO PAYS THE PROFITS?" t2="CAN THEY KEEP PAYING?" o={1} r={3} />
            {[-270, 270].map((x) => <circle key={x} cx={x} cy={-110} r={14} fill={C.red} stroke={INK} strokeWidth={4} />)}
            <text y={-230} textAnchor="middle" style={BB(56)} fill={INK} opacity={on(f, q.answers, 8)}>THE ANSWERS DECIDE</text></g>
          {Array.from({ length: 8 }, (_, k) => { const t = on(f, q.headlines - 20 + k * 4, 40); return <g key={k} transform={`translate(${lerp(-200 + k * 120, 2200, t)} ${300 + k * 70 - 200 * t}) rotate(${t * 300 + k * 30})`}><rect x={-90} y={-60} width={180} height={120} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={-20} textAnchor="middle" style={BB(28)} fill={C.red}>{['AI BOOM!', 'AI BUBBLE!', 'CRASH?', 'NEW HIGH!'][k % 4]}</text>{[0, 1, 2].map((j) => <path key={j} d={`M-70 ${10 + j * 18} H70`} stroke={C.grey} strokeWidth={5} />)}</g> })}
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${((f * 10 + k * 340) % 2200) - 200} ${200 + k * 120} q60 -20 120 0`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} />)}
        </g>
      })()}
      {shot === 'counter' && (() => {
        // # at the bakery counter a friend says "AI IS A BUBBLE!"; you smile and raise two fingers — the two questions
        return <g>
          <rect width={W} height={H} fill="#FFE8D0" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 0 V${H}`} stroke="#FFDCC0" strokeWidth={40} />)}
          {[0, 1].map((r) => <g key={r}><rect x={1160} y={260 + r * 150} width={640} height={14} fill={C.wood2} />{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1210 + k * 105} cy={246 + r * 150} rx={40} ry={22} fill="#E8A65A" stroke={INK} strokeWidth={3} />)}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A07A" />
          <rect x={1100} y={640} width={760} height={320} fill={C.wood} stroke={INK} strokeWidth={6} />
          <g transform="translate(560 260)" opacity={on(f, q.tells, 8)}><path d="M-260 -90 H260 V90 H40 L0 150 L-20 90 H-260 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" style={BB(70)} fill={C.red}>AI IS A BUBBLE!</text></g>
          <g transform="translate(1180 300)" opacity={on(f, q.questions122, 8)}><circle r={80} fill={C.blue} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(100)} fill="#FFFFFF">2</text></g>
          <Cast who="ubFriendA" pose={act(f, [[q.s122, 'talk', 'neutral'], [q.tells, 'explain', 'worried'], [q.know, 'scratchHead', 'thinking']])} at={P(420, FL + 90, 0.9)} f={f} seed={3} />
          <Cast who="hero" pose={act(f, [[q.s122, 'idle', 'smiling'], [q.know, 'countA', 'smiling', 'countB', 10], [q.ask, 'confident', 'smiling']])} at={P(860, FL + 90, 0.9)} f={f} flip />
          <Cast who="stChef" pose={act(f, [[q.s122, 'carry', 'smiling'], [q.ask, 'thumbsUp', 'smiling']])} at={P(1560, FL + 40, 0.82)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'board' && (() => {
        // # the baker's chalkboard on the pavement, the street at golden hour, a little scale: PRICE = BUSINESS
        return <g>
          <Grad id="eb-sky" top="#FFB88A" bottom="#FFF0D8" />
          <Bakery x={1460} y={FL} s={0.85} f={f} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          <g transform="translate(660 520)"><path d="M-300 440 L-240 -300 M300 440 L240 -300" stroke={C.wood2} strokeWidth={20} /><rect x={-340} y={-320} width={680} height={540} rx={16} fill="#2E3A34" stroke={C.wood} strokeWidth={18} />
            <text y={-190} textAnchor="middle" style={BB(60)} fill="#FFFFFF" opacity={on(f, q.price, 8)}>THE PRICE YOU PAY</text>
            <text y={-100} textAnchor="middle" style={BB(60)} fill={C.sun} opacity={on(f, q.matters, 8)}>MATTERS JUST AS MUCH</text>
            <text y={-10} textAnchor="middle" style={BB(60)} fill="#FFFFFF" opacity={on(f, q.business, 8)}>AS THE BUSINESS</text>
            <text y={80} textAnchor="middle" style={BB(60)} fill="#FFFFFF" opacity={on(f, q.buy, 8)}>YOU BUY</text>
            <g transform={`translate(0 160) rotate(${Math.sin(f / 20) * 3})`} opacity={on(f, q.matters, 8)}><path d="M-160 0 H160" stroke={C.gold} strokeWidth={8} /><path d="M0 0 V40" stroke={C.gold} strokeWidth={8} /><circle cx={-160} cy={10} r={14} fill={C.gold} /><circle cx={160} cy={10} r={14} fill={C.gold} /></g></g>
          <Cast who="stChef" pose={act(f, [[q.s123, 'present', 'smiling'], [q.bakery123, 'waveA', 'smiling', 'waveB', 12], [q.buy, 'thumbsUp', 'smiling']])} at={P(1200, FL + 90, 0.82)} f={f} flip seed={2} />
          <SoapBubble id="eb" x={300} y={240} r={70} f={f} o={1 - on(f, q.matters, 10)} />
        </g>
      })()}
      <WGrade id="en" tint="#FFB86B" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s119 - 4} /><Flash f={f} at={q.s121 - 4} /><Flash f={f} at={q.s122 - 4} /><Flash f={f} at={q.s123 - 4} />
    </g>
  )
}

export const BUB_D = [
  makePiece('bub-q1', 'Alive redraw, s92–s104: a bright chip lab where the baker wheels in his chalkboard QUESTION 1: HOW MUCH PER $1 OF PROFIT RIGHT NOW?, the AI bubble gives way to a glowing NVIDIA chip on a pedestal, board WHOLE COMPANY · NOV 12 2026 $3.97T; four crates Q1–Q4 = $193B PROFIT and $3.97T ÷ $193B ≈ 21; a profit crate where some blocks turn lilac: * PART OF IT: GAINS ON STAKES IN OTHER COMPANIES; three podiums CISCO 2000 ~208, AVERAGE BIG US CO. ~26, NVIDIA ~21 (NOT PRICED LIKE CISCO, NOWHERE NEAR 200); four shopfront price tags BAKERY · SENSIBLE 20, NVIDIA TODAY ~21, BAKERY · PEAK 200, CISCO 2000 ~208 — THAT\'S ONLY HALF THE TEST', {
    mood: 'light', Component: Q1, beats: Object.values(K1), sfx: [['s97:twentyone', 'pop', 0.05], ['s99:eight', 'pop', 0.05]] }),
  makePiece('bub-q2', 'Alive redraw, s105–s114: QUESTION 2: WHERE DO THE PROFITS COME FROM? CAN THEY LAST? while tech trucks shuttle chips from a CHIPS factory to a DATA CENTRE; AMAZON, ALPHABET and META towers pour cash into one gold pile of BUILDINGS and EQUIPMENT, ~$560B THIS YEAR; a tall mirror where today\'s racks reflect 2000\'s cables and blue boxes, ⚠ WARNING; a customer\'s foot lifting off a SPEND pedal as the SELLER\'S PROFIT crate shrinks and the SAME PRICE tag flips from LOOKS FAIR to EXPENSIVE; a spending loop in fog SPEND → EARN ENOUGH? → KEEP SPENDING? with a red ? as a businessman, an analyst and you shrug', {
    mood: 'light', Component: Q2, beats: Object.values(K2), sfx: [['s107:billion', 'pop', 0.05], ['s111:expensive', 'pop', 0.05]] }),
  makePiece('bub-end', 'Alive redraw, s115–s123: an AI? bubble over a crowd as you hold up two cards — 1 PRICE PER $1 PROFIT? 20 YEARS OR 200? and 2 WHO PAYS THE PROFITS? CAN THEY KEEP PAYING?; a split world, THE INTERNET WON (cabled globe) | BUYERS AT THE TOP LOST (a red chart shattering, 2000); a gust blows AI BOOM!/AI BUBBLE! headlines away while the two cards stay pinned, THE ANSWERS DECIDE; at the bakery counter a friend says AI IS A BUBBLE! and you raise 2; the baker\'s pavement chalkboard at golden hour: THE PRICE YOU PAY MATTERS JUST AS MUCH AS THE BUSINESS YOU BUY', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s116:two', 'pop', 0.05], ['s123:matters', 'pop', 0.05]] }),
]
