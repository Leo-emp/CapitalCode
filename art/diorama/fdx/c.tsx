// ============================================================
// FDX part c — Federal Reserve alive redraw, s39–s61. Sam (cast "buyer") is the made-up person we follow.
// fdr-sam (s39–s42): Sam owes $4,200 on a card; prime rate 7% = 3 points above the top of the Fed's range; most cards
//   = prime + margin; Fed up → prime up → Sam's card rate up by the same amount.
// fdr-card (s43–s46): card ~22%; pays just interest → ~$924 a year; September's quarter point adds ~$10.50 — small;
//   Mar 2022 – Jul 2023 the Fed raised 5¼ points → ~$220 more interest every year on Sam's balance.
// fdr-save (s47–s52): other side: savings; Fed pays banks 3.9%; average savings account 0.38%; savings follow slowly
//   unless you shop around; other loans move too, not point for point: new 5-year car loan ~7.5%; touches both
//   sides — but why would a dearer card slow prices?
// fdr-chain (s53–s58): a chain, link by link: borrowing costs more → Sam borrows/spends less (waits on the car, trip
//   on hold); businesses borrow, build, buy less; fewer buyers → harder to raise prices, harder to hire; inflation
//   cools, jobs can cool too — the trade-off.
// fdr-ship (s59–s61): cut rates → chain runs the other way (cheaper loans, spending, hiring, price pressure); the
//   chain is slow: "not direct or immediate"; steering with a delay, like turning a big ship.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Burst,
  Calendar, Board, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, FG, FG2, MARB, BRASS, RUST, FedHall, Dial, CCard } from './a'

// # Sam's home: a cosy flat (window, lamp, sofa) — the room we keep coming back to
const SamRoom: React.FC<{ id: string; FL: number; night?: boolean }> = ({ id, FL, night }) => (
  <g>
    <Grad id={id} top={night ? '#3A3A5A' : '#F8E8D0'} bottom={night ? '#5A5070' : '#FFF6EA'} />
    <Window id={`${id}-w`} x={1460} y={140} w={320} h={300} />
    <rect x={0} y={FL} width={W} height={H - FL} fill="#B8865A" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} ${FL} V${H}`} stroke="#A0744C" strokeWidth={4} />)}
    <g transform={`translate(260 ${FL})`}><rect x={-160} y={-170} width={320} height={110} rx={30} fill="#6A8AB8" stroke={INK} strokeWidth={5} /><rect x={-180} y={-90} width={360} height={90} rx={20} fill="#5A7AA8" stroke={INK} strokeWidth={5} /></g>
    <Lamp x={520} y={FL - 400} s={0.8} />
  </g>
)
// # a stacked rate block (label + value) used for prime/margin
const RBlock: React.FC<{ x: number; y: number; w: number; h: number; col: string; t: string; v?: string }> = ({ x, y, w, h, col, t, v }) => (
  <g><rect x={x - w / 2} y={y - h} width={w} height={h} fill={col} stroke={INK} strokeWidth={5} /><text x={x} y={y - h / 2 + (v ? -6 : 12)} textAnchor="middle" style={BB(Math.min(44, h * 0.4))} fill="#FFFFFF">{t}</text>{v && <text x={x} y={y - h / 2 + 40} textAnchor="middle" style={BB(40)} fill="#FFF4D0">{v}</text>}</g>
)

// ------------------------------------------------------------ fdr-sam (s39–s42)
const KS = {
  s39: 's39', follow: 's39:follow', person: 's39:person', name: 's39:name', sam: 's39:sam', made: 's39:made', owes: 's39:owes', four: 's39:four', thousand: 's39:thousand', hundred: 's39:hundred', credit: 's39:credit', card: 's39:card',
  s40: 's40', price: 's40:price', loans: 's40:loans', called: 's40:called', prime: 's40:prime', rate: 's40:rate', seven: 's40:seven', percent: 's40:percent', exactly: 's40:exactly', three: 's40:three', points: 's40:points', above: 's40:above', top: 's40:top', range: 's40:range',
  s41: 's41', most: 's41:most', cards: 's41:cards', prime41: 's41:prime', plus: 's41:plus', margin: 's41:margin',
  s42: 's42', raises: 's42:raises', prime42: 's42:prime', goes: 's42:goes', sams: "s42:sam's", card42: 's42:card', goes2: 's42:goes#2', same: 's42:same', amount: 's42:amount',
}
const Sam: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'sam'], [q.s40 - 4, 'prime'], [q.s41 - 4, 'margin'], [q.s42 - 4, 'lift']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'sam' && (() => {
        // # meet Sam in his flat; a card statement floats up: BALANCE $4,200; MADE-UP name tag
        return <g>
          <SamRoom id="fs-s" FL={FL} />
          <Cast who="buyer" pose={act(f, [[q.s39, 'waveA', 'smiling'], [q.owes, 'hold', 'neutral'], [q.card, 'nervous', 'worried']])} at={P(760, FL + 60, 0.95)} f={f} seed={3} />
          <g transform={`translate(760 300) scale(${pop(f, q.name)})`}><rect x={-140} y={-46} width={280} height={92} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-140} y={-46} width={280} height={30} rx={14} fill={RUST} /><text y={34} textAnchor="middle" style={BB(44)} fill={INK}>SAM</text></g>
          <Tag x={760} y={180} t="MADE UP" s={0.45} fill="#FFE8A8" o={on(f, q.made, 8)} />
          <g transform={`translate(1320 ${lerp(900, 620, on(f, q.owes, 16))})`} opacity={0.35 + 0.65 * on(f, q.owes, 8)}><CCard x={0} y={-160} s={0.8} rate="" /><rect x={-220} y={-20} width={440} height={180} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={-190} y={40} style={BB(30)} fill={INK}>CARD BALANCE</text><text x={190} y={120} textAnchor="end" style={BB(80)} fill={RUST}>${Math.round(lerp(1200, 4200, on(f, q.thousand, 18))).toLocaleString('en-US')}</text></g>
        </g>
      })()}
      {shot === 'prime' && (() => {
        // # a measuring wall: the Fed's range (3.75–4%) as a band, a 3-point ruler stacked on top, reaching PRIME RATE 7%
        const Y = (v: number) => 900 - v * 100
        const t = on(f, q.points, 20)
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          {Array.from({ length: 8 }, (_, k) => <g key={k}><path d={`M300 ${Y(k)} H1300`} stroke="#D8D0C0" strokeWidth={3} /><text x={270} y={Y(k) + 10} textAnchor="end" style={BB(30)} fill={INK}>{k}%</text></g>)}
          <rect x={500} y={Y(4)} width={300} height={Y(3.75) - Y(4)} fill={FG} stroke={INK} strokeWidth={4} /><text x={650} y={Y(3.75) + 44} textAnchor="middle" style={BB(30)} fill={FG}>FED'S RANGE</text>
          <rect x={500} y={Y(4 + 3 * t)} width={300} height={Y(4) - Y(4 + 3 * t)} fill="#F4C040" stroke={INK} strokeWidth={4} opacity={0.35 + 0.65 * on(f, q.three, 8)} /><text x={650} y={Y(5.5)} textAnchor="middle" style={BB(50)} fill={INK} opacity={on(f, q.three, 8)}>+3 POINTS</text>
          <g transform={`translate(1100 ${Y(7)}) scale(${0.5 + 0.5 * pop(f, q.seven)})`}><rect x={-200} y={-60} width={400} height={120} rx={14} fill={RUST} stroke={INK} strokeWidth={5} /><text y={-6} textAnchor="middle" style={BB(36)} fill="#FFFFFF">PRIME RATE</text><text y={46} textAnchor="middle" style={BB(50)} fill="#FFF4D0">7%</text></g>
          <BankLine f={f} at={q.loans} />
          <Tag x={960} y={70} t="BANKS PRICE MANY LOANS OFF ONE NUMBER" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.price, 8)} />
        </g>
      })()}
      {shot === 'margin' && (() => {
        // # the card's rate built like a tower: PRIME block + MARGIN block = CARD RATE; Sam's card hovers beside
        const m = on(f, q.margin, 16)
        return <g>
          <SamRoom id="fs-m" FL={FL} />
          <RBlock x={960} y={FL - 40} w={340} h={280} col={RUST} t="PRIME" v="7%" />
          <g transform={`translate(0 ${lerp(-500, 0, 0.3 + 0.7 * m)})`}><RBlock x={960} y={FL - 320} w={340} h={600} col="#2B4C8C" t="+ MARGIN" v="≈ 15%" /></g>
          <CCard x={1500} y={480} s={0.9} r={8} rate="= 22%" />
          <Tag x={960} y={90} t="MOST CREDIT CARDS: PRIME + A MARGIN" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.most, 8)} />
        </g>
      })()}
      {shot === 'lift' && (() => {
        // # three linked platforms on one chain: FED RATE → PRIME → SAM'S CARD — the Fed platform rises and pulls the others up by the same amount
        const u = on(f, q.raises, 18) * 60
        return <g>
          <rect width={W} height={H} fill="#EEF2EE" />
          <path d={`M300 ${120} H1620`} stroke={INK} strokeWidth={6} />
          {[['FED RATE', 360, FG, q.raises], ['PRIME', 960, RUST, q.prime42], ["SAM'S CARD", 1560, '#2B4C8C', q.sams]].map(([t, x, col, at], k) => { const up = on(f, at as number, 16) * 120; return <g key={t as string}><path d={`M${x} 120 V${620 - up - 60}`} stroke={INK} strokeWidth={4} strokeDasharray="10 8" /><g transform={`translate(${x} ${620 - up})`}><rect x={-180} y={-60} width={360} height={120} rx={14} fill={col as string} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill="#FFFFFF">{t as string}</text><text y={110} textAnchor="middle" style={BB(40)} fill={FG} opacity={on(f, at as number, 8)}>▲ +0.25</text></g></g> })}
          <Cast who="buyer" pose={act(f, [[q.s42, 'idle', 'neutral'], [q.sams, 'shock', 'worried']])} at={P(1560, FL + 60, 0.6)} f={f} seed={3} />
          <Tag x={960} y={940} t="UP BY THE SAME AMOUNT" s={0.65} fill="#FFE8A8" o={on(f, q.same, 8)} />
        </g>
      })()}
      <WGrade id="fs" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s40 - 4} /><Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s42 - 4} />
    </g>
  )
}
// # little loan papers clipping onto the prime line (mortgages, business loans, cards)
const BankLine: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>{['CARD', 'BIZ LOAN', 'HELOC'].map((t, k) => <g key={t} transform={`translate(${1450 + k * 150} ${260 + k * 30})`} opacity={0.35 + 0.65 * on(f, at + k * 6, 8)}><path d={`M-80 ${-k * 30 + 0} L-240 ${-k * 30}`} stroke={INK} strokeWidth={3} strokeDasharray="6 6" /><rect x={-60} y={-40} width={120} height={80} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" style={BB(24)} fill={INK}>{t}</text></g>)}</g>
)

// ------------------------------------------------------------ fdr-card (s43–s46)
const KD = {
  s43: 's43', charges: 's43:charges', twenty: 's43:twenty', percent: 's43:percent', typical: 's43:typical', keeps: 's43:keeps', balance: 's43:balance', interest: 's43:interest', month: 's43:month', nine: 's43:nine', hundred: 's43:hundred', four: 's43:four', dollars: 's43:dollars', year: 's43:year',
  s44: 's44', quarter: 's44:quarter', september: 's44:september', adds: 's44:adds', ten: 's44:ten', fifty: 's44:fifty', cents: 's44:cents', small: 's44:small',
  s45: 's45', moves: 's45:moves', add: 's45:add', march: 's45:march', july: 's45:july', raised: 's45:raised', five: 's45:five', quarter45: 's45:quarter', points: 's45:points',
  s46: 's46', balance46: 's46:balance', two: 's46:two', hundred46: 's46:hundred', twenty46: 's46:twenty', more: 's46:more', every: 's46:every', year46: 's46:year',
}
const Card: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KD)
  const shot = cut(f, [[0, 'year'], [q.s44 - 4, 'quarter'], [q.s45 - 4, 'stairs'], [q.s46 - 4, 'bill']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'year' && (() => {
        // # Sam's card at 22%; twelve monthly interest coins drop into a jar → ≈ $924 A YEAR
        const n = Math.round(3 + 9 * on(f, q.month, 40))
        return <g>
          <SamRoom id="fd-y" FL={FL} />
          <CCard x={520} y={360} s={1.1} r={-6} rate="22%" />
          <Tag x={520} y={560} t="TYPICAL" s={0.5} fill="#FFE8A8" o={on(f, q.typical, 8)} />
          <g transform={`translate(1200 ${FL - 20})`}><path d="M-160 -360 H160 V-20 Q160 20 120 20 H-120 Q-160 20 -160 -20 Z" fill="#DDEEF4" opacity={0.7} stroke={INK} strokeWidth={5} />{Array.from({ length: n }, (_, k) => <Coin key={k} x={-90 + (k % 4) * 60} y={-40 - Math.floor(k / 4) * 50} s={0.6} />)}<text y={-400} textAnchor="middle" style={BB(32)} fill={INK}>INTEREST ONLY · {n} MONTHS</text></g>
          <Cast who="buyer" pose={act(f, [[q.s43, 'hold', 'neutral'], [q.nine, 'despair', 'worried']])} at={P(1640, FL + 60, 0.85)} f={f} seed={3} />
          <Board x={1200} y={170} w={420} h={130} c="#0B2219"><text x={0} y={36} textAnchor="middle" style={BB(70)} fill={BRASS}>≈ ${Math.round(lerp(240, 924, on(f, q.nine, 20)))}/YR</text></Board>
        </g>
      })()}
      {shot === 'quarter' && (() => {
        // # September's quarter point: one small brass coin labelled +$10.50 clinks on a scale — SMALL
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          <Calendar x={220} y={190} top="IN" big="SEPT" c={RUST} s={0.7} />
          <g transform="translate(960 640)"><path d="M-400 0 H400" stroke={INK} strokeWidth={10} transform={`rotate(${-2 * on(f, q.adds, 14)})`} /><path d="M0 0 V260 M-120 260 H120" stroke={INK} strokeWidth={10} /><g transform={`translate(-360 ${-20 + 8 * on(f, q.adds, 14)})`}><Coin x={0} y={-50} s={1.2} /><text y={-130} textAnchor="middle" style={BB(56)} fill={RUST}>+$10.50</text></g><g transform="translate(360 -20)"><CoinStack x={0} y={0} n={14} s={1.2} /><text y={-380} textAnchor="middle" style={BB(40)} fill={INK}>$924</text></g></g>
          <Tag x={960} y={140} t="THE QUARTER POINT ADDS ABOUT $10.50 A YEAR" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.quarter, 8)} />
          <g transform={`translate(1500 260) rotate(-8) scale(${pop(f, q.small)})`}><rect x={-120} y={-50} width={240} height={100} rx={12} fill="none" stroke={FG} strokeWidth={10} /><text y={22} textAnchor="middle" style={BB(66)} fill={FG}>SMALL</text></g>
        </g>
      })()}
      {shot === 'stairs' && (() => {
        // # MARCH 2022 → JULY 2023: the rate climbs a staircase of 11 hikes, +5¼ POINTS; Sam's card climbs alongside
        const t = span(f, q.march, q.points + 10)
        const n = Math.max(2, Math.round(t * 11))
        return <g>
          <rect width={W} height={H} fill="#EEF2EE" />
          {Array.from({ length: 11 }, (_, k) => <rect key={k} x={260 + k * 120} y={860 - (k + 1) * 50} width={120} height={(k + 1) * 50} fill={k < n ? RUST : '#E0DCD0'} stroke={INK} strokeWidth={3} />)}
          <text x={260} y={920} style={BB(40)} fill={INK}>MARCH 2022</text><text x={1580} y={920} textAnchor="end" style={BB(40)} fill={INK}>JULY 2023</text>
          <Cast who="buyer" pose={act(f, [[q.s45, 'walkA', 'worried', 'walkB', 10], [q.points, 'despair', 'worried']])} at={P(260 + n * 120, 860 - n * 50, 0.4)} f={f} seed={3} />
          <Board x={1500} y={240} w={420} h={170} c="#0B2219"><text x={0} y={-20} textAnchor="middle" style={BB(30)} fill="#BFE0D0">FED RAISED ITS RATE</text><text x={0} y={50} textAnchor="middle" style={BB(70)} fill={BRASS}>+{(5.25 * n / 11).toFixed(2)} PTS</text></Board>
          <Tag x={760} y={140} t="BUT RATE MOVES ADD UP" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.add, 8)} />
        </g>
      })()}
      {shot === 'bill' && (() => {
        // # Sam's yearly interest bill grows by a red slab: +$220 MORE EVERY YEAR
        const t = on(f, q.two, 18)
        return <g>
          <SamRoom id="fd-b" FL={FL} night />
          <g transform={`translate(1100 ${FL})`}><rect x={-180} y={-400} width={360} height={400} fill="#9AC8E8" stroke={INK} strokeWidth={5} /><text y={-200} textAnchor="middle" style={BB(44)} fill={INK}>BEFORE</text><rect x={-180} y={-400 - 200 * t} width={360} height={200 * t} fill={RUST} stroke={INK} strokeWidth={5} /><text y={-400 - 100 * t + 20} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={t}>+$220</text></g>
          <Cast who="buyer" pose={act(f, [[q.s46, 'read', 'worried'], [q.more, 'facepalm', 'worried']])} at={P(560, FL + 60, 0.9)} f={f} seed={3} />
          <Tag x={1100} y={140} t="ABOUT $220 MORE INTEREST — EVERY YEAR" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.more, 8)} />
        </g>
      })()}
      <WGrade id="fd" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s44 - 4} /><Flash f={f} at={q.s45 - 4} /><Flash f={f} at={q.s46 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-save (s47–s52)
const KV = {
  s47: 's47', look: 's47:look', other: 's47:other', side: 's47:side', sams: "s47:sam's", savings: 's47:savings',
  s48: 's48', pays: 's48:pays', banks: 's48:banks', three: 's48:three', nine: 's48:nine', percent: 's48:percent', reserves: 's48:reserves',
  s49: 's49', average: 's49:average', savings49: 's49:savings', account: 's49:account', america: 's49:america', zero: 's49:zero', three49: 's49:three', eight: 's49:eight', percent49: 's49:percent',
  s50: 's50', rates: 's50:rates', often: 's50:often', follow: 's50:follow', slowly: 's50:slowly', unless: 's50:unless', shop: 's50:shop', around: 's50:around', better: 's50:better',
  s51: 's51', loans: 's51:loans', move: 's51:move', always: 's51:always', point: 's51:point', new: 's51:new', five: 's51:five', car: 's51:car', loan: 's51:loan', averages: 's51:averages', seven: 's51:seven', half: 's51:half',
  s52: 's52', touches: 's52:touches', both: 's52:both', sides: 's52:sides', why: 's52:why', making: 's52:making', expensive: 's52:expensive', slow: 's52:slow', prices: 's52:prices',
}
const Save: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KV)
  const shot = cut(f, [[0, 'gap'], [q.s50 - 4, 'snail'], [q.s51 - 4, 'car'], [q.s52 - 4, 'both']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'gap' && (() => {
        // # Sam's piggy bank flips into view; two bars: FED PAYS BANKS 3.9% (tall green) vs AVERAGE SAVINGS ACCOUNT 0.38% (tiny)
        const Y = (v: number) => FL - v * 150
        return <g>
          <SamRoom id="fv-g" FL={FL} />
          <g transform={`translate(330 ${FL - 120}) scale(${0.5 + 0.5 * on(f, q.savings, 14)})`}><ellipse rx={130} ry={100} fill="#F4A8B8" stroke={INK} strokeWidth={5} /><rect x={-20} y={-110} width={40} height={10} fill={INK} /><circle cx={80} cy={-30} r={10} fill={INK} /><text y={20} textAnchor="middle" style={BB(30)} fill={INK}>SAVINGS</text></g>
          <g transform="translate(860 0)"><rect x={-130} y={Y(3.9 * (0.3 + 0.7 * on(f, q.nine, 16)))} width={260} height={FL - Y(3.9 * (0.3 + 0.7 * on(f, q.nine, 16)))} fill={FG} stroke={INK} strokeWidth={5} /><text y={Y(3.9) - 30} textAnchor="middle" style={BB(70)} fill={FG}>3.9%</text><text y={FL + 50} textAnchor="middle" style={BB(30)} fill={INK}>FED PAYS BANKS</text></g>
          <g transform="translate(1340 0)" opacity={0.3 + 0.7 * on(f, q.average, 8)}><rect x={-130} y={Y(0.38)} width={260} height={FL - Y(0.38)} fill="#F4A8B8" stroke={INK} strokeWidth={5} /><text y={Y(0.38) - 30} textAnchor="middle" style={BB(70)} fill={RUST}>{(lerp(0.1, 0.38, on(f, q.eight, 12))).toFixed(2)}%</text><text y={FL + 50} textAnchor="middle" style={BB(30)} fill={INK}>AVERAGE SAVINGS</text></g>
          <Cast who="buyer" pose={act(f, [[q.s47, 'idle', 'neutral'], [q.zero, 'shock', 'worried']])} at={P(1700, FL + 60, 0.8)} f={f} seed={3} />
          <Tag x={960} y={90} t="NOW THE OTHER SIDE: SAM'S SAVINGS" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.side, 8)} />
        </g>
      })()}
      {shot === 'snail' && (() => {
        // # a race: the FED RATE hare sprints ahead, the SAVINGS RATE snail creeps; Sam on a laptop comparing accounts — SHOP AROUND
        const t = span(f, q.s50, q.better + 10)
        return <g>
          <Grad id="fv-s" top="#BFE4F4" bottom="#F4FAEA" />
          <rect x={0} y={620} width={W} height={460} fill="#B8D890" />
          <path d="M0 700 H1920" stroke="#E8D4A8" strokeWidth={60} /><path d="M0 820 H1920" stroke="#E8D4A8" strokeWidth={60} />
          <g transform={`translate(${lerp(200, 1500, t)} 680)`}><ellipse rx={70} ry={40} fill="#D8C8B8" stroke={INK} strokeWidth={4} /><ellipse cx={60} cy={-50} rx={14} ry={46} fill="#D8C8B8" stroke={INK} strokeWidth={4} /><Tag x={0} y={-120} t="FED RATE" s={0.42} fill="#D8F0E4" /></g>
          <g transform={`translate(${lerp(200, 420, t)} 800)`}><path d="M-50 20 Q-50 -50 0 -50 Q50 -50 50 0 Q50 20 0 20 Z" fill="#C8A060" stroke={INK} strokeWidth={4} /><path d="M-70 20 H80" stroke="#8A9A6A" strokeWidth={14} strokeLinecap="round" /><Tag x={0} y={-100} t="SAVINGS RATES" s={0.42} fill="#FFD0C8" /></g>
          <g opacity={0.35 + 0.65 * on(f, q.shop, 10)}><Cast who="buyer" pose={act(f, [[q.s50, 'think', 'neutral'], [q.shop, 'typeSit', 'smiling']])} at={P(1500, 1010, 0.6)} f={f} seed={3} /><g transform="translate(1500 380)"><rect x={-220} y={-120} width={440} height={240} rx={14} fill="#2A2E3A" /><rect x={-200} y={-100} width={400} height={200} fill="#FFFFFF" />{['BANK A 0.38%', 'BANK B 3.6%', 'BANK C 4.0%'].map((t, k) => <text key={t} x={-180} y={-50 + k * 60} style={BB(34)} fill={k === 2 ? FG : INK}>{t}</text>)}</g></g>
          <Tag x={760} y={120} t="SAVINGS RATES FOLLOW MUCH MORE SLOWLY…" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.slowly, 8)} />
          <Tag x={1500} y={160} t="UNLESS YOU SHOP AROUND" s={0.5} fill="#D8F0E4" o={on(f, q.shop, 8)} />
        </g>
      })()}
      {shot === 'car' && (() => {
        // # a car dealership: a new car with a loan tag 5 YEARS · ≈ 7.5%; NOT ALWAYS POINT FOR POINT
        return <g>
          <Grad id="fv-c" top="#DCEAF4" bottom="#F8FAFC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0C0" />
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${120 + k * 240} 120 L${180 + k * 240} 240 L${240 + k * 240} 120`} stroke={['#E86A4A', '#F4C04A', '#5A9AE8'][k % 3]} strokeWidth={6} fill="none" />)}
          <g transform={`translate(820 ${FL - 30})`}><path d="M-380 0 V-120 Q-360 -170 -240 -180 L-140 -280 H160 L280 -180 Q380 -170 380 -120 V0 Z" fill="#C83A3A" stroke={INK} strokeWidth={6} /><path d="M-110 -260 H130 L210 -185 H-180 Z" fill="#BFE4F4" stroke={INK} strokeWidth={4} /><circle cx={-220} cy={0} r={60} fill={INK} /><circle cx={220} cy={0} r={60} fill={INK} /><circle cx={-220} cy={0} r={26} fill="#C8CCD4" /><circle cx={220} cy={0} r={26} fill="#C8CCD4" /></g>
          <g transform={`translate(1460 420) rotate(6) scale(${0.6 + 0.4 * pop(f, q.car)})`}><rect x={-200} y={-130} width={400} height={260} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-60} textAnchor="middle" style={BB(36)} fill={INK}>NEW CAR LOAN</text><text y={-10} textAnchor="middle" style={BB(32)} fill={INK}>5 YEARS</text><text y={80} textAnchor="middle" style={BB(80)} fill={RUST}>≈ {(lerp(5.5, 7.5, on(f, q.half, 12))).toFixed(1)}%</text></g>
          <Tag x={760} y={140} t="OTHER LOANS MOVE TOO — NOT ALWAYS POINT FOR POINT" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.always, 8)} />
        </g>
      })()}
      {shot === 'both' && (() => {
        // # Sam between a card (left, red arrow up) and a piggy (right, slow green arrow) — then a big ? over a price tag
        return <g>
          <SamRoom id="fv-b" FL={FL} />
          <CCard x={460} y={420} s={0.9} r={-8} rate="▲" />
          <g transform="translate(1460 420)"><ellipse rx={130} ry={100} fill="#F4A8B8" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(40)} fill={FG}>▲ slowly</text></g>
          <Cast who="buyer" pose={act(f, [[q.s52, 'explain', 'neutral'], [q.why, 'think', 'neutral']])} at={P(960, FL + 60, 0.9)} f={f} seed={3} />
          <g transform={`translate(960 260) scale(${pop(f, q.why)})`}><rect x={-170} y={-60} width={340} height={120} rx={14} fill="#FFE14A" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>PRICES ↓ ?</text></g>
          <Tag x={960} y={90} t="IT TOUCHES BOTH SIDES OF SAM'S MONEY" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.both, 8)} />
        </g>
      })()}
      <WGrade id="fv" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s50 - 4} /><Flash f={f} at={q.s51 - 4} /><Flash f={f} at={q.s52 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-chain (s53–s58)
const KN = {
  s53: 's53', works: 's53:works', chain: 's53:chain', link: 's53:link', time: 's53:time',
  s54: 's54', borrowing: 's54:borrowing', costs: 's54:costs', people: 's54:people', sam: 's54:sam', borrow: 's54:borrow', less: 's54:less', spend: 's54:spend',
  s55: 's55', maybe: 's55:maybe', waits: 's55:waits', year: 's55:year', car: 's55:car', trip: 's55:trip', hold: 's55:hold', card: 's55:card',
  s56: 's56', businesses: 's56:businesses', borrow56: 's56:borrow', build: 's56:build', buy: 's56:buy',
  s57: 's57', fewer: 's57:fewer', buyers: 's57:buyers', harder: 's57:harder', stores: 's57:stores', raising: 's57:raising', prices: 's57:prices', companies: 's57:companies', hire: 's57:hire',
  s58: 's58', inflation: 's58:inflation', cools: 's58:cools', jobs: 's58:jobs', cool: 's58:cool', tradeoff: 's58:tradeoff',
}
const LINKS = ['BORROWING COSTS MORE', 'PEOPLE SPEND LESS', 'BUSINESSES BUY LESS', 'HARDER TO RAISE PRICES', 'INFLATION COOLS']
const Chain: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'chain'], [q.s54 - 4, 'sam'], [q.s56 - 4, 'biz'], [q.s58 - 4, 'cool']] as [number, string][])
  const FL = 960
  // # the chain strip at the top of every shot, lit up to link n
  const Strip: React.FC<{ n: number }> = ({ n }) => <g>{LINKS.map((t, k) => <g key={t} transform={`translate(${230 + k * 365} 120)`} opacity={k < n ? 1 : 0.3}><ellipse rx={170} ry={62} fill="none" stroke={k < n ? BRASS : '#8A8A8A'} strokeWidth={18} /><text y={10} textAnchor="middle" style={BB(26)} fill={INK}>{t}</text></g>)}</g>
  return (
    <g>
      {shot === 'chain' && (() => {
        // # a heavy brass chain hangs from the Fed rate dial; links light one at a time
        const n = Math.min(5, 1 + Math.floor(span(f, q.chain, q.time + 20) * 5))
        return <g>
          <Grad id="fn-c" top="#24443A" bottom="#3E6457" />
          <Dial x={220} y={560} s={0.7} v={3.75} />
          {LINKS.map((t, k) => <g key={t} transform={`translate(${520 + k * 290} ${560 + Math.sin(f / 14 + k) * 10})`} opacity={k < n ? 1 : 0.35}><ellipse rx={130} ry={70} fill="none" stroke={k < n ? BRASS : '#8A9A90'} strokeWidth={26} transform={`rotate(${k % 2 ? 90 : 0})`} /><Tag x={0} y={k % 2 ? 220 : -160} t={t} s={0.4} fill={C.paper} /></g>)}
          <Tag x={960} y={110} t="IT WORKS LIKE A CHAIN — ONE LINK AT A TIME" s={0.65} fill={BRASS} o={0.4 + 0.6 * on(f, q.works, 8)} />
        </g>
      })()}
      {shot === 'sam' && (() => {
        // # Sam spends less: the car brochure goes back in the drawer, a suitcase gets a WAIT tag, card goes in the wallet
        return <g>
          <SamRoom id="fn-s" FL={FL} />
          <Strip n={2} />
          <Cast who="buyer" pose={act(f, [[q.s54, 'stop', 'neutral'], [q.waits, 'think', 'neutral'], [q.trip, 'crossNoA', 'neutral'], [q.card, 'crossNoB', 'smiling']])} at={P(900, FL + 60, 0.9)} f={f} seed={3} />
          <g transform="translate(460 640)" opacity={0.35 + 0.65 * on(f, q.car, 8)}><rect x={-140} y={-90} width={280} height={180} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-110} y={-60} width={220} height={80} fill="#C83A3A" /><text y={70} textAnchor="middle" style={BB(28)} fill={INK}>NEW CAR — NEXT YEAR</text></g>
          <g transform="translate(1400 760)" opacity={0.35 + 0.65 * on(f, q.trip, 8)}><rect x={-140} y={-110} width={280} height={200} rx={20} fill="#E8A040" stroke={INK} strokeWidth={5} /><rect x={-40} y={-150} width={80} height={40} rx={10} fill="none" stroke={INK} strokeWidth={6} /><g transform={`translate(140 -60) rotate(${Math.sin(f / 8) * 8})`}><rect x={0} y={-30} width={150} height={60} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><text x={75} y={12} textAnchor="middle" style={BB(30)} fill={RUST}>ON HOLD</text></g></g>
          <Tag x={960} y={290} t="BORROW LESS · SPEND LESS" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.less, 8)} />
        </g>
      })()}
      {shot === 'biz' && (() => {
        // # a quiet street: crane idle (BUILD LESS), a store's price tag can't go up, a HIRING sign flips to NOT NOW
        const s57 = f >= q.s57
        return <g>
          <Grad id="fn-b" top="#D4DCE4" bottom="#F0F2F4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <Strip n={s57 ? 4 : 3} />
          <g transform={`translate(300 ${FL})`}><rect x={-20} y={-640} width={40} height={640} fill="#F4C040" stroke={INK} strokeWidth={4} /><rect x={-20} y={-640} width={420} height={30} fill="#F4C040" stroke={INK} strokeWidth={4} /><path d="M360 -610 V-400" stroke={INK} strokeWidth={4} /><rect x={330} y={-400} width={60} height={40} fill="#8A94A8" /><rect x={-120} y={-160} width={460} height={160} fill="#D8D0C0" stroke={INK} strokeWidth={4} strokeDasharray="12 8" /><Tag x={160} y={-700} t="BUILD LESS" s={0.45} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.build, 8)} /></g>
          <g transform={`translate(1000 ${FL})`}><rect x={-220} y={-380} width={440} height={380} fill="#F0D0C8" stroke={INK} strokeWidth={5} /><rect x={-220} y={-430} width={440} height={60} fill={RUST} /><text y={-390} textAnchor="middle" style={BB(36)} fill="#FFFFFF">STORE</text><g transform={`translate(0 -200) rotate(${s57 ? Math.sin(f / 4) * 4 : 0})`}><rect x={-110} y={-50} width={220} height={100} rx={10} fill="#FFE14A" stroke={INK} strokeWidth={4} /><text y={18} textAnchor="middle" style={BB(50)} fill={INK}>$4.99</text></g><text y={-90} textAnchor="middle" style={BB(30)} fill={RUST} opacity={on(f, q.raising, 8)}>CAN'T RAISE IT</text></g>
          <g transform={`translate(1600 ${FL - 340})`}><g transform={`scale(1 ${Math.abs(Math.cos(on(f, q.hire, 14) * Math.PI))})`}><rect x={-170} y={-60} width={340} height={120} rx={12} fill={on(f, q.hire, 14) > 0.5 ? '#8A94A8' : FG} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill="#FFFFFF">{on(f, q.hire, 14) > 0.5 ? 'NOT NOW' : 'HIRING'}</text></g></g>
          <Cast who="owner" pose={act(f, [[q.s56, 'idle', 'neutral'], [q.fewer, 'shrug', 'worried']])} at={P(1320, FL + 60, 0.7)} f={f} seed={4} />
          <Tag x={960} y={290} t={s57 ? 'FEWER BUYERS' : 'BUSINESSES BORROW LESS TOO'} s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, s57 ? q.fewer : q.businesses, 8)} />
        </g>
      })()}
      {shot === 'cool' && (() => {
        // # two thermometers side by side: INFLATION cools (good) — JOBS cool too (the trade-off)
        return <g>
          <rect width={W} height={H} fill="#EEF4F8" />
          <Strip n={5} />
          {[['INFLATION', q.cools, '#E86A4A'], ['JOBS', q.cool, '#5A9AE8']].map(([t, at, col], k) => { const v = 0.85 - 0.4 * on(f, at as number, 24); return <g key={t as string} transform={`translate(${640 + k * 640} 640)`}><rect x={-50} y={-360} width={100} height={420} rx={50} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cy={100} r={90} fill={col as string} stroke={INK} strokeWidth={6} /><rect x={-30} y={60 - 400 * v} width={60} height={400 * v} fill={col as string} /><text y={260} textAnchor="middle" style={BB(56)} fill={INK}>{t as string} ↓</text>{Array.from({ length: 4 }, (_, j) => <Sparkle key={j} x={-140 + j * 90} y={-200 + (((f / 30) + j / 4) % 1) * 200} s={0.6} c="#BFE4FF" o={on(f, at as number, 8)} />)}</g> })}
          <Tag x={960} y={980} t="THAT'S THE TRADE-OFF FROM BEFORE" s={0.6} fill="#FFE8A8" o={on(f, q.tradeoff, 8)} />
        </g>
      })()}
      <WGrade id="fn" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s54 - 4} /><Flash f={f} at={q.s56 - 4} /><Flash f={f} at={q.s58 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-ship (s59–s61)
const KP = {
  s59: 's59', cut: 's59:cut', rates: 's59:rates', whole: 's59:whole', chain: 's59:chain', runs: 's59:runs', way: 's59:way', cheaper: 's59:cheaper', loans: 's59:loans', spending: 's59:spending', hiring: 's59:hiring', pressure: 's59:pressure', prices: 's59:prices',
  s60: 's60', slow: 's60:slow', itself: 's60:itself', says: 's60:says', effects: 's60:effects', direct: 's60:direct', immediate: 's60:immediate',
  s61: 's61', always: 's61:always', steering: 's61:steering', delay: 's61:delay', turning: 's61:turning', big: 's61:big', ship: 's61:ship',
}
const Ship: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'reverse'], [q.s60 - 4, 'slow'], [q.s61 - 4, 'ship']] as [number, string][])
  return (
    <g>
      {shot === 'reverse' && (() => {
        // # CUT RATES: the dial drops; four green tiles flip in sequence: CHEAPER LOANS → MORE SPENDING → MORE HIRING → PRICES PRESSURE ↑
        const tiles = [['CHEAPER LOANS', q.cheaper, '#D8F0E4'], ['MORE SPENDING', q.spending, '#D8F0E4'], ['MORE HIRING', q.hiring, '#D8F0E4'], ['PRESSURE ON PRICES ↑', q.pressure, '#FFD0C8']] as [string, number, string][]
        return <g>
          <Grad id="fs2-r" top="#24443A" bottom="#3E6457" />
          <Dial x={280} y={520} s={0.8} v={lerp(3.75, 3.0, on(f, q.cut, 16))} label="CUT RATES" />
          {tiles.map(([t, at, col], k) => <g key={t} transform={`translate(${720 + k * 330} 520) scale(${Math.abs(Math.cos((1 - on(f, at, 12)) * Math.PI / 2))} 1)`}><rect x={-150} y={-140} width={300} height={280} rx={18} fill={on(f, at, 12) > 0.05 ? col : '#5A6A62'} stroke={INK} strokeWidth={5} /><text y={12} textAnchor="middle" style={BB(t.length > 14 ? 30 : 38)} fill={INK}>{t}</text></g>)}
          <path d="M600 760 H1800" stroke={BRASS} strokeWidth={10} markerEnd="" /><path d="M1800 760 l-30 -20 v40 Z" fill={BRASS} />
          <Tag x={960} y={110} t="THE WHOLE CHAIN RUNS THE OTHER WAY" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.runs, 8)} />
        </g>
      })()}
      {shot === 'slow' && (() => {
        // # an hourglass trickles; a quote card from the Fed: "NOT DIRECT OR IMMEDIATE"
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          <g transform="translate(520 540)"><path d="M-150 -300 H150 L20 0 L150 300 H-150 L-20 0 Z" fill="#DDEEF4" opacity={0.7} stroke={INK} strokeWidth={6} /><path d={`M${-110 + 100 * on(f, q.s60, 120)} -270 H${110 - 100 * on(f, q.s60, 120)} L0 -20 Z`} fill="#E8C878" /><path d={`M-130 290 L0 ${290 - 140 * (0.2 + 0.8 * on(f, q.s60, 120))} L130 290 Z`} fill="#E8C878" /><path d="M0 -20 V290" stroke="#E8C878" strokeWidth={4} strokeDasharray="6 10" strokeDashoffset={-f * 2} /><rect x={-180} y={-330} width={360} height={30} fill="#7A4A2A" /><rect x={-180} y={300} width={360} height={30} fill="#7A4A2A" /></g>
          <g transform="translate(1240 500) rotate(-2)"><rect x={-420} y={-200} width={840} height={400} fill="#FFFDF4" stroke={FG} strokeWidth={8} /><text y={-110} textAnchor="middle" style={BB(36)} fill={FG}>THE FED ITSELF SAYS</text><text y={10} textAnchor="middle" style={BB(66)} fill={INK} opacity={0.35 + 0.65 * on(f, q.direct, 10)}>"NOT DIRECT</text><text y={100} textAnchor="middle" style={BB(66)} fill={INK} opacity={0.35 + 0.65 * on(f, q.immediate, 10)}>OR IMMEDIATE"</text></g>
          <Tag x={960} y={100} t="AND THE CHAIN IS SLOW" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.slow, 8)} />
        </g>
      })()}
      {shot === 'ship' && (() => {
        // # a huge cargo ship at sea; the Fed at the wheel turns hard, the bow swings round only slowly
        const turn = span(f, q.steering, q.ship + 60)
        return <g>
          <Grad id="fs2-s" top="#FFC89A" bottom="#BFE0F0" />
          <circle cx={1500} cy={260} r={110} fill="#FFE08A" />
          <rect x={0} y={640} width={W} height={440} fill="#3A7AAA" />
          {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${(k * 160 + f * 2) % 2080 - 80} ${700 + (k % 4) * 90} q30 -14 60 0`} stroke="#BFE0F4" strokeWidth={5} fill="none" />)}
          <g transform={`translate(960 720) rotate(${-14 * turn}) translate(0 0)`}><path d="M-640 -20 H560 L700 -120 L640 80 H-600 Z" fill="#2A3A5A" stroke={INK} strokeWidth={6} />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-520 + k * 100} y={-120 - (k % 3) * 40} width={90} height={100 + (k % 3) * 40} fill={['#E86A4A', '#F4C04A', '#5AC88A', '#5A9AE8'][k % 4]} stroke={INK} strokeWidth={3} />)}<rect x={-640} y={-260} width={160} height={240} fill="#F4F0E6" stroke={INK} strokeWidth={5} /><text x={-560} y={-190} textAnchor="middle" style={BB(28)} fill={FG}>THE FED</text><circle cx={-560} cy={-110} r={40} fill="none" stroke="#7A4A2A" strokeWidth={10} transform={`rotate(${f * 4} -560 -110)`} /></g>
          <path d={`M1700 520 Q1800 ${600} 1700 680`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeDasharray="20 12" opacity={on(f, q.delay, 10)} />
          <Tag x={760} y={120} t="ALWAYS STEERING WITH A DELAY" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.always, 8)} />
          <Tag x={760} y={230} t="LIKE TURNING A BIG SHIP" s={0.65} fill="#FFE8A8" o={on(f, q.turning, 8)} />
        </g>
      })()}
      <WGrade id="fs2" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s60 - 4} /><Flash f={f} at={q.s61 - 4} />
    </g>
  )
}

export const FDX_C = [
  makePiece('fdr-sam', 'Alive redraw, s39–s42: in a cosy flat Sam waves under a SAM name tag stamped MADE UP while a card statement rises, CARD BALANCE $4,200; on a measuring wall a green FED\'S RANGE band gets a yellow +3 POINTS block stacked on top reaching a red PRIME RATE 7% tag, loan papers CARD · BIZ LOAN · HELOC clipped to it; a blue + MARGIN ≈ 15% block drops onto a red PRIME 7% block beside Sam\'s card = 22%; three hanging platforms FED RATE → PRIME → SAM\'S CARD each rise ▲ +0.25 in turn, UP BY THE SAME AMOUNT', {
    mood: 'light', Component: Sam, beats: Object.values(KS), sfx: [['s39:card', 'pop', 0.05], ['s42:same', 'tick', 0.05]] }),
  makePiece('fdr-card', 'Alive redraw, s43–s46: Sam\'s 22% card (TYPICAL) and a glass jar filling with twelve monthly interest coins, INTEREST ONLY, a board ≈ $924/YR; IN SEPT one brass coin +$10.50 barely tips a scale against a $924 stack, a green SMALL stamp; a red staircase of eleven hikes MARCH 2022 → JULY 2023 that Sam trudges up while a board counts +5.25 PTS, BUT RATE MOVES ADD UP; at night Sam reads his bill as a red +$220 slab lands on his yearly interest, ABOUT $220 MORE INTEREST — EVERY YEAR', {
    mood: 'light', Component: Card, beats: Object.values(KD), sfx: [['s44:small', 'pop', 0.05], ['s46:more', 'tick', 0.05]] }),
  makePiece('fdr-save', 'Alive redraw, s47–s52: Sam\'s pink SAVINGS piggy and two bars — a tall green 3.9% FED PAYS BANKS vs a tiny pink 0.38% AVERAGE SAVINGS as Sam gapes; a meadow race where the FED RATE hare sprints while the SAVINGS RATES snail creeps, and Sam at a laptop comparing BANK A 0.38% / BANK B 3.6% / BANK C 4.0%, UNLESS YOU SHOP AROUND; a red new car in a bunting-lit lot with a NEW CAR LOAN 5 YEARS ≈ 7.5% tag, NOT ALWAYS POINT FOR POINT; Sam between his card ▲ and his piggy ▲ slowly under a yellow PRICES ↓ ? sign', {
    mood: 'light', Component: Save, beats: Object.values(KV), sfx: [['s49:eight', 'tick', 0.05], ['s52:why', 'pop', 0.05]] }),
  makePiece('fdr-chain', 'Alive redraw, s53–s58: a heavy brass chain hangs from the rate dial, links lighting one at a time BORROWING COSTS MORE → PEOPLE SPEND LESS → BUSINESSES BUY LESS → HARDER TO RAISE PRICES → INFLATION COOLS; Sam puts a NEW CAR — NEXT YEAR brochure away and tags his suitcase ON HOLD, BORROW LESS · SPEND LESS; a quiet street: an idle crane BUILD LESS, a store\'s $4.99 tag that CAN\'T RAISE IT, a green HIRING sign flipping to NOT NOW, FEWER BUYERS; two thermometers INFLATION ↓ and JOBS ↓ frosting over, THAT\'S THE TRADE-OFF FROM BEFORE', {
    mood: 'light', Component: Chain, beats: Object.values(KN), sfx: [['s53:link', 'tick', 0.05], ['s58:tradeoff', 'pop', 0.05]] }),
  makePiece('fdr-ship', 'Alive redraw, s59–s61: a CUT RATES dial swings down and four tiles flip one after another CHEAPER LOANS → MORE SPENDING → MORE HIRING → PRESSURE ON PRICES ↑, THE WHOLE CHAIN RUNS THE OTHER WAY; a big hourglass trickles beside a card THE FED ITSELF SAYS "NOT DIRECT OR IMMEDIATE", AND THE CHAIN IS SLOW; at sunset a huge container ship with THE FED at the wheel swings its bow round very slowly, ALWAYS STEERING WITH A DELAY — LIKE TURNING A BIG SHIP', {
    mood: 'light', Component: Ship, beats: Object.values(KP), sfx: [['s59:cut', 'tick', 0.05], ['s61:ship', 'pop', 0.05]] }),
]
