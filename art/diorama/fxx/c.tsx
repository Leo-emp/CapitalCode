// ============================================================
// FXX part c — s82–s130.
// fx-yen22 (s82–s100): exactly what happened to the yen: early 2022 $1 ≈ ¥115; US prices rising → the Fed lifts its
//   rate from ~0 (Mar 2022) to 5%+ (Jul 2023); Japan stays at −0.1% until Mar 2024; the gap grows past 5 points;
//   investors sell yen buy dollars; Jul 2024 $1 ≈ ¥162 — lost over a quarter of its value in ~2.5 years; Japan raising
//   since, Sept 2026 1.25% (highest since 1995) vs US 3.75–4% — gap smaller, yen near a 40-year low; cuts both ways:
//   car makers win, tourists win, energy imports cost more → Bank of Japan raises; the catch: if the yen jumps back,
//   extra interest is wiped out; rates pull money in only while people believe the currency will hold.
// fx-inflation (s101–s110): FORCE 3 INFLATION — prices rising over time, each unit buys less; a made-up example: a
//   bottle of water costs 1 unit in A and 1 in B, so 1A = 1B; prices in B double → the bottle costs 2B; swapping 1A for
//   1B only gets half a bottle → nobody takes that deal; 1A ends up ≈ 2B; prices doubled, value halved in step.
// fx-burger (s111–s121): purchasing power parity — long run, rates drift to where the same things cost the same; the
//   Economist's Big Mac index since 1986: Jul 2026 US $6.22, Japan ¥500 ≈ $3.08 → half price; implied $1 = ¥80 not
//   160 → yen ~50% undervalued; Switzerland 7.30 francs ≈ $9.04 → franc looks expensive, yen cheap; but force 2 can hold
//   a currency away for years — a slow pull, not a rule for next month.
// fx-venez (s122–s130): inflation out of control — Venezuela: 2008 cut 3 zeros, 2018 5 more, 2021 6 more = 14 zeros
//   in 13 years; Nov 2026 $1 still ≈ 890 bolívars; without the cuts a 17-digit number; Turkey's cut shortened the tag,
//   inflation keeps lengthening it; inflation drains a currency from the inside.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Note, FX, Counter } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a cartoon burger (our own drawing)
const Burger: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 -20 Q-120 -130 0 -130 Q120 -130 120 -20 Z" fill="#E8A040" stroke={INK} strokeWidth={6} />
    {[-60, -20, 30, 70].map((sx, k) => <ellipse key={k} cx={sx} cy={-90 + (k % 2) * 16} rx={8} ry={4} fill="#FFF4D8" />)}
    <path d="M-130 -20 Q-90 10 -60 -20 Q-30 10 0 -20 Q30 10 60 -20 Q90 10 130 -20 V0 H-130 Z" fill="#5AC84A" stroke={INK} strokeWidth={4} />
    <rect x={-126} y={0} width={252} height={34} rx={12} fill="#8A4A2A" stroke={INK} strokeWidth={5} />
    <rect x={-120} y={34} width={240} height={14} fill="#F2C83A" stroke={INK} strokeWidth={3} />
    <path d="M-120 48 H120 Q120 90 0 90 Q-120 90 -120 48 Z" fill="#E8A040" stroke={INK} strokeWidth={6} />
  </g>
)

// ------------------------------------------------------------ fx-yen22 (s82–s100)
const KY = {
  s82: 's82', exactly: 's82:exactly', happened: 's82:happened', yen: 's82:yen',
  s83: 's83', early: 's83:early', twentytwo: 's83:twentytwo', dollar: 's83:dollar', bought: 's83:bought', fifteen: 's83:fifteen',
  s84: 's84', america: "s84:america's", prices: 's84:prices', rising: 's84:rising', federal: 's84:federal', raised: 's84:raised', zero: 's84:zero', march: 's84:march', five: 's84:five', percent: 's84:percent', july: 's84:july',
  s85: 's85', japan: 's85:japan', follow: 's85:follow', kept: 's85:kept', below: 's85:below', minus: 's85:minus', until: 's85:until', twentyfour: 's85:twentyfour',
  s86: 's86', gap: 's86:gap', grew: 's86:grew', points: 's86:points',
  s87: 's87', just87: 's87:just', example87: 's87:example', investors: 's87:investors', sold: 's87:sold', bought87: 's87:bought', higher: 's87:higher', rate: 's87:rate',
  s88: 's88', july88: 's88:july', almost: 's88:almost', sixtytwo: 's88:sixtytwo',
  s89: 's89', about89: 's89:about', years89: 's89:years', same: 's89:same', half: 's89:half', lost: 's89:lost', quarter: 's89:quarter', value: 's89:value',
  s90: 's90', raising: 's90:raising', september: 's90:september', reached: 's90:reached', highest: 's90:highest', ninetyfive: 's90:ninetyfive',
  s91: 's91', still: 's91:still', between: 's91:between', seven: 's91:seven', four: 's91:four',
  s92: 's92', smaller: 's92:smaller', there: 's92:there', weakest: 's92:weakest', forty: 's92:forty', years: 's92:years',
  s93: 's93', weak: 's93:weak', bad: 's93:bad', cuts: 's93:cuts', both: 's93:both', ways: 's93:ways',
  s94: 's94', car: 's94:car', makers: 's94:makers', helps: 's94:helps', dollar94: 's94:dollar', sale: 's94:sale', abroad: 's94:abroad', more: 's94:more', home: 's94:home',
  s95: 's95', tourists: 's95:tourists', dollars95: 's95:dollars', stretch: 's95:stretch', further: 's95:further', tokyo: 's95:tokyo',
  s96: 's96', abroad96: 's96:abroad', weak96: 's96:weak', buys: 's96:buys', energy: 's96:energy', fuel: 's96:fuel', cost: 's96:cost', pushes: 's96:pushes', prices96: 's96:prices',
  s97: 's97', reason: 's97:reason', bank: 's97:bank', raising97: 's97:raising',
  s98: 's98', catch: 's98:catch', investors98: 's98:investors', though: 's98:though',
  s99: 's99', suddenly: 's99:suddenly', jumps: 's99:jumps', extra: 's99:extra', interest: 's99:interest', wiped: 's99:wiped', change: 's99:change', back: 's99:back',
  s100: 's100', pull: 's100:pull', money: 's100:money', only: 's100:only', long: 's100:long', believe: 's100:believe', hold: 's100:hold',
}
const Yen22: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KY)
  const shot = cut(f, [[0, 'start'], [q.s84 - 4, 'rates'], [q.s87 - 4, 'flow'], [q.s90 - 4, 'now'], [q.s93 - 4, 'ways'], [q.s98 - 4, 'risk']] as [number, string][])
  const FL = 960
  const yr = (t: number) => t
  return (
    <g>
      {shot === 'start' && (() => {
        // # a price board flips to early 2022: $1 ≈ ¥115
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <Calendar x={260} y={220} top="EARLY" big="2022" c={C.red} s={0.85} />
          <Board x={1060} y={480} w={900} h={320} c="#0A1E2A" o={on(f, q.dollar, 8)}><text x={0} y={-80} textAnchor="middle" style={BB(46)} fill="#9AF0E0">ONE DOLLAR BOUGHT ABOUT</text><text x={0} y={80} textAnchor="middle" style={BB(170)} fill={C.gold}>¥115</text></Board>
          <Tag x={960} y={110} t="EXACTLY WHAT HAPPENED TO THE YEN" s={0.85} fill={C.paper} o={on(f, q.exactly, 8)} />
        </g>
      })()}
      {shot === 'rates' && (() => {
        // # two thermometer-style rate columns: US rises from ~0 (Mar 2022) to 5%+ (Jul 2023); Japan stuck at −0.1% under the
        //   zero line until Mar 2024; the gap bracket grows to 5+ POINTS
        const us = lerp(0.1, 5.3, span(f, q.raised, q.july + 20))
        const gap = f >= q.s86
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(0 820)"><path d="M300 0 H1500" stroke={INK} strokeWidth={6} /><text x={260} y={14} textAnchor="end" style={BB(40)} fill={INK}>0%</text>
            <g transform="translate(600 0)"><rect x={-120} y={-us * 110} width={240} height={us * 110} fill={FX.usd} stroke={INK} strokeWidth={6} /><text y={-us * 110 - 30} textAnchor="middle" style={BB(70)} fill={INK}>{us.toFixed(1)}%</text><text y={90} textAnchor="middle" style={BB(40)} fill={INK}>FEDERAL RESERVE</text></g>
            <g transform="translate(1200 0)" opacity={on(f, q.s85, 8)}><rect x={-120} y={0} width={240} height={11} fill={FX.jpy} stroke={INK} strokeWidth={4} /><text y={-30} textAnchor="middle" style={BB(70)} fill={INK}>−0.1%</text><text y={90} textAnchor="middle" style={BB(40)} fill={INK}>BANK OF JAPAN</text></g>
            {gap && <g opacity={on(f, q.grew, 10)}><path d={`M900 ${-us * 110} H960 V0 H900`} stroke={C.red} strokeWidth={8} fill="none" /><text x={990} y={-us * 55} style={BB(60)} fill={C.red}>5+ POINTS</text></g>}
          </g>
          <Tag x={600} y={110} t="U.S. PRICES RISING FAST → FED RAISES" s={0.65} fill={C.paper} o={on(f, q.prices, 8) * (1 - on(f, q.s85, 8))} />
          <Tag x={1200} y={110} t="JAPAN DIDN'T FOLLOW · BELOW ZERO TILL MAR 2024" s={0.6} fill="#FFF0D8" o={on(f, q.follow, 8)} />
          <Calendar x={1700} y={200} top={f < q.s85 ? 'MAR 22 →' : 'UNTIL'} big={f < q.s85 ? 'JUL 23' : 'MAR 24'} c={C.red} s={0.7} />
        </g>
      })()}
      {shot === 'flow' && (() => {
        // # a river of pink notes flows from a Japan dock to a US dock; the price board ticks ¥115 → ¥162 (Jul 2024); a ¥
        //   coin with a quarter bitten off
        const n = Math.round(lerp(115, 162, span(f, q.s87, q.sixtytwo)))
        const bite = f >= q.s89
        return <g>
          <Grad id="fyf2-sky" top="#9AC8F0" bottom="#E8F4FF" />
          <rect x={0} y={700} width={W} height={H - 700} fill="#5A8AC0" />
          <rect x={0} y={760} width={300} height={320} fill={FX.jpy} stroke={INK} strokeWidth={5} /><text x={150} y={850} textAnchor="middle" style={BB(46)} fill={INK}>JAPAN</text>
          <rect x={1620} y={760} width={300} height={320} fill={FX.usd} stroke={INK} strokeWidth={5} /><text x={1770} y={850} textAnchor="middle" style={BB(46)} fill={INK}>U.S.</text>
          {Array.from({ length: 12 }, (_, k) => { const t = ((f - q.s87) / 50 + k / 12) % 1; return <Note key={k} x={lerp(300, 1620, t)} y={780 + (k % 3) * 60} s={0.4} sym={t < 0.5 ? '¥' : '$'} col={t < 0.5 ? FX.jpy : FX.usd} r={Math.sin(t * 6) * 10} /> })}
          {!bite && <Board x={960} y={300} w={700} h={260} c="#0A1E2A"><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#9AF0E0">{f >= q.s88 ? 'JULY 2024 · $1 BOUGHT ALMOST' : '$1 BUYS'}</text><text x={0} y={80} textAnchor="middle" style={BB(150)} fill={C.gold}>¥{n}</text></Board>}
          {bite && <g><g transform="translate(760 360)"><circle r={180} fill={FX.jpy} stroke={INK} strokeWidth={8} /><text y={56} textAnchor="middle" style={BB(170)} fill={INK}>¥</text><path d={`M0 0 L0 -190 A190 190 0 0 1 190 0 Z`} fill="#9AC8F0" opacity={on(f, q.quarter, 12)} /></g><Tag x={1360} y={300} t="LOST OVER A QUARTER OF ITS VALUE" s={0.7} fill="#FFD0C8" o={on(f, q.lost, 8)} /><Tag x={1360} y={440} t="IN ABOUT 2½ YEARS" s={0.7} fill={C.paper} o={on(f, q.half, 8)} /></g>}
          <Tag x={960} y={640} t="SELL YEN → BUY DOLLARS → EARN THE HIGHER RATE" s={0.6} fill={C.paper} o={on(f, q.sold, 8) * (1 - on(f, q.s88, 8))} />
        </g>
      })()}
      {shot === 'now' && (() => {
        // # Sept 2026: Japan's column up to 1.25% (highest since 1995); US down to 3.75–4%; gap smaller but there; a 40-year
        //   chart with the yen near its low point
        const chart = f >= q.s92
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          {!chart && <g transform="translate(0 820)"><path d="M300 0 H1500" stroke={INK} strokeWidth={6} />
            <g transform="translate(600 0)" opacity={on(f, q.s91, 8)}><rect x={-120} y={-3.9 * 110} width={240} height={3.9 * 110} fill={FX.usd} stroke={INK} strokeWidth={6} /><text y={-3.9 * 110 - 30} textAnchor="middle" style={BB(60)} fill={INK}>3.75–4%</text><text y={90} textAnchor="middle" style={BB(40)} fill={INK}>U.S.</text></g>
            <g transform="translate(1200 0)"><rect x={-120} y={-1.25 * 110 * on(f, q.reached, 20)} width={240} height={1.25 * 110 * on(f, q.reached, 20)} fill={FX.jpy} stroke={INK} strokeWidth={6} /><text y={-1.25 * 110 - 30} textAnchor="middle" style={BB(60)} fill={INK}>1.25%</text><text y={90} textAnchor="middle" style={BB(40)} fill={INK}>JAPAN</text></g></g>}
          {!chart && <Calendar x={1700} y={200} top="SEPTEMBER" big="2026" c={C.red} s={0.7} />}
          {!chart && <Tag x={1200} y={200} t="HIGHEST SINCE 1995" s={0.6} fill="#B8F0A0" o={on(f, q.highest, 8)} />}
          {chart && <g><g transform="translate(960 560)"><rect x={-760} y={-300} width={1520} height={560} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d={`M-700 ${-100} ${Array.from({ length: 40 }, (_, k) => `L${-700 + k * 36} ${-100 - Math.sin(k / 5) * 80 - (k > 20 && k < 30 ? -60 : 0) + (k > 34 ? 150 : 0) * span(f, q.s92, q.years)}`).join(' ')}`} stroke={FX.jpy} strokeWidth={10} fill="none" /><circle cx={700} cy={50} r={30} fill={C.red} opacity={on(f, q.weakest, 8)} /><text x={-700} y={230} style={BB(32)} fill={C.grey}>1986</text><text x={700} y={230} textAnchor="end" style={BB(32)} fill={C.grey}>2026</text></g><Tag x={960} y={110} t="YEN NEAR ITS WEAKEST IN ABOUT 40 YEARS" s={0.75} fill="#FFD0C8" o={on(f, q.weakest, 8)} /></g>}
        </g>
      })()}
      {shot === 'ways' && (() => {
        // # three panels: CAR MAKERS (a dollar sale turning into more yen) · TOURISTS (you with a bulging bag in Tokyo) ·
        //   ENERGY (an oil tanker, a fuel pump price rising) → BANK OF JAPAN raising
        const ph = f < q.s94 ? 0 : f < q.s95 ? 1 : f < q.s96 ? 2 : 3
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          {[['CAR MAKERS', '#B8F0A0', 'HELPS'], ['TOURISTS', '#B8F0A0', 'HELPS TOO'], ['ENERGY IMPORTS', '#FFD0C8', 'COSTS MORE']].map(([t, col, v], k) => <g key={t} transform={`translate(${340 + k * 620} 520)`} opacity={ph >= k + 1 ? 1 : 0.2}><rect x={-280} y={-340} width={560} height={680} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-270} textAnchor="middle" style={BB(46)} fill={INK}>{t}</text>
            {k === 0 && <g><g transform="translate(0 -60) scale(0.6)"><rect x={-200} y={-120} width={400} height={160} rx={20} fill="#E84A3A" stroke={INK} strokeWidth={6} /></g><Note x={-100} y={110} s={0.5} sym="$" col={FX.usd} /><text x={0} y={124} textAnchor="middle" style={BB(50)} fill={INK}>→</text>{Array.from({ length: 3 }, (_, j) => <Note key={j} x={110} y={120 - j * 14} s={0.5} sym="¥" col={FX.jpy} />)}</g>}
            {k === 1 && <g>{Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${-150 + j * 60} 60 V-80`} stroke={MINI_C[j]} strokeWidth={40} />)}<path d="M-180 -100 H180 L150 120 H-150 Z" fill="#E8C84A" stroke={INK} strokeWidth={5} opacity={0.4} /></g>}
            {k === 2 && <g><rect x={-60} y={-160} width={120} height={260} rx={14} fill="#5A6070" stroke={INK} strokeWidth={5} /><rect x={-40} y={-140} width={80} height={60} fill="#0A1408" /><text y={-96} textAnchor="middle" style={BB(30)} fill="#FF8A7A">¥{Math.round(lerp(160, 210, span(f, q.s96, q.prices96)))}</text></g>}
            <g transform="translate(0 260)"><rect x={-180} y={-40} width={360} height={80} rx={40} fill={col} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(40)} fill={INK}>{v}</text></g></g>)}
          <Tag x={960} y={90} t="A WEAK YEN CUTS BOTH WAYS" s={0.8} fill={C.paper} o={on(f, q.cuts, 8)} />
          {ph === 3 && f >= q.s97 && <Tag x={960} y={960} t="ONE REASON THE BANK OF JAPAN IS RAISING RATES" s={0.65} fill="#FFF0D8" o={on(f, q.reason, 8)} />}
        </g>
      })()}
      {shot === 'risk' && (() => {
        // # an investor with a pile of interest coins; the yen price spring snaps back up and a wave washes the coins away;
        //   then a magnet RATES PULL MONEY IN… only while people BELIEVE (a trust meter)
        const wash = on(f, q.wiped, 20)
        const mag = f >= q.s100
        return <g>
          <Grad id="fyr-sky" top="#9AC8F0" bottom="#EEF6FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          {!mag && <g>
            <Cast who="lawyer" pose={act(f, [[q.s98, 'idle', 'smiling'], [q.jumps, 'shock', 'worried'], [q.wiped, 'facepalm', 'worried']])} at={P(560, FL + 80, 0.78)} f={f} seed={3} />
            {Array.from({ length: 8 }, (_, k) => <Coin key={k} x={800 + (k % 4) * 60 + wash * 600} y={FL - 30 - Math.floor(k / 4) * 40 - wash * 200 * rr(k)} s={0.5} o={1 - wash} />)}
            <path d={`M0 ${FL - 20} Q480 ${FL - 160 * wash} 960 ${FL - 220 * wash} T1920 ${FL - 20}`} fill="#5AA8E8" opacity={wash * 0.8} />
            <g transform={`translate(1500 ${lerp(700, 300, on(f, q.jumps, 12))})`}><rect x={-140} y={-50} width={280} height={100} rx={14} fill={FX.jpy} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(46)} fill={INK}>¥ JUMPS ↑</text></g>
            <Tag x={960} y={110} t="THE CATCH FOR THOSE INVESTORS" s={0.8} fill={C.paper} o={on(f, q.catch, 8) * (1 - on(f, q.s99, 8))} />
            <Tag x={960} y={110} t="EXTRA INTEREST WIPED OUT WHEN THEY CHANGE BACK" s={0.65} fill="#FFD0C8" o={on(f, q.wiped, 8)} />
          </g>}
          {mag && <g>
            <g transform="translate(560 500)"><path d="M-140 -160 V60 Q-140 200 0 200 Q140 200 140 60 V-160" stroke={C.red} strokeWidth={80} fill="none" /><rect x={-180} y={-200} width={80} height={60} fill="#C8C8D0" /><rect x={100} y={-200} width={80} height={60} fill="#C8C8D0" /><text y={0} textAnchor="middle" style={BB(46)} fill={INK}>RATES</text></g>
            {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.s100) / 40 + k / 6) % 1; return <Note key={k} x={lerp(1700, 760, t)} y={300 + (k % 3) * 120} s={0.45} sym="$" col={FX.usd} /> })}
            <g transform="translate(1440 760)" opacity={on(f, q.believe, 8)}><rect x={-260} y={-70} width={520} height={140} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-14} textAnchor="middle" style={BB(32)} fill={INK}>ONLY WHILE PEOPLE BELIEVE</text><text y={40} textAnchor="middle" style={BB(32)} fill={INK}>THE CURRENCY WILL HOLD</text></g>
          </g>}
        </g>
      })()}
      <WGrade id="fy2" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s84 - 4} /><Flash f={f} at={q.s87 - 4} /><Flash f={f} at={q.s89} /><Flash f={f} at={q.s90 - 4} /><Flash f={f} at={q.s92} /><Flash f={f} at={q.s93 - 4} /><Flash f={f} at={q.s98 - 4} /><Flash f={f} at={q.s100} />
    </g>
  )
}

// ------------------------------------------------------------ fx-inflation (s101–s110)
const KI = {
  s101: 's101', thing: 's101:thing', eats: 's101:eats', away: 's101:away', value: 's101:value', force: 's101:force', three: 's101:three',
  s102: 's102', inflation: 's102:inflation', means: 's102:means', prices: 's102:prices', rising: 's102:rising', time: 's102:time',
  s103: 's103', rise: 's103:rise', unit: 's103:unit', money: 's103:money', buys: 's103:buys', less: 's103:less',
  s104: 's104', simple: 's104:simple', way: 's104:way', moves: 's104:moves', exchange: 's104:exchange', rate: 's104:rate',
  s105: 's105', so105: 's105:so', b105: 's105:b', imagine: 's105:imagine', bottle: 's105:bottle', water: 's105:water', costs: 's105:costs', one: 's105:one', country: 's105:country', swaps: 's105:swaps',
  s106: 's106', double: 's106:double', bottle106: 's106:bottle', two: 's106:two', units: 's106:units', stay: 's106:stay', same: 's106:same',
  s107: 's107', swapped: 's107:swapped', only: 's107:only', half: 's107:half',
  s108: 's108', over108: 's108:over', time108: 's108:time', nobody: 's108:nobody', wants: 's108:wants', deal: 's108:deal', anymore: 's108:anymore', swapping: 's108:swapping', two108: 's108:two',
  s109: 's109', doubled: 's109:doubled', halved: 's109:halved', step: 's109:step',
}
const Inflation: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KI)
  const shot = cut(f, [[0, 'shrink'], [q.s105 - 4, 'bottles'], [q.s108 - 4, 'deal']] as [number, string][])
  const FL = 960
  const Bottle = ({ x, y, s = 1, fill = 1 }: { x: number; y: number; s?: number; fill?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-20} y={-200} width={40} height={30} fill="#5AA8E8" stroke={INK} strokeWidth={4} /><path d="M-20 -170 Q-60 -150 -60 -100 V0 H60 V-100 Q60 -150 20 -170 Z" fill="#EEF8FF" stroke={INK} strokeWidth={5} /><rect x={-56} y={-100 * fill} width={112} height={100 * fill} fill="#9AD4FF" opacity={0.9} /></g>
  return (
    <g>
      {shot === 'shrink' && (() => {
        // # FORCE 3 door; a shopping basket: the same note buys fewer items each year (items vanish one by one), a price
        //   tag climbs
        const n = Math.max(1, 6 - Math.floor(span(f, q.rising, q.less + 20) * 5))
        return <g>
          <rect width={W} height={H} fill="#FFF0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Board x={960} y={110} w={720} h={100} c={C.navy} o={on(f, q.force, 8)}><text x={0} y={36} textAnchor="middle" style={BB(46)} fill={C.gold}>FORCE 3 · INFLATION</text></Board>
          <Note x={520} y={540} s={1.4} sym="$" col={FX.usd} amt="10" />
          <text x={760} y={560} style={BB(90)} fill={INK}>=</text>
          <g transform="translate(1260 760)"><path d="M-260 -200 H260 L220 0 H-220 Z" fill="#E8C84A" stroke={INK} strokeWidth={6} />{Array.from({ length: n }, (_, k) => <circle key={k} cx={-180 + k * 72} cy={-230} r={36} fill={['#E84A3A', '#F2C84A', '#5AC88A', '#F28A3A', '#C84A8A', '#5AA8E8'][k]} stroke={INK} strokeWidth={4} />)}</g>
          <Calendar x={1700} y={300} top="YEAR" big={String(2020 + Math.floor(span(f, q.rising, q.less + 20) * 6))} c={C.red} s={0.7} />
          <Tag x={960} y={900} t="EACH UNIT OF MONEY BUYS LESS" s={0.8} fill="#FFD0C8" o={on(f, q.less, 8)} />
        </g>
      })()}
      {shot === 'bottles' && (() => {
        // # made-up example: two shop counters A and B, a water bottle tagged 1A / 1B; B's tag doubles to 2B; a swap of 1A
        //   for 1B buys only HALF a bottle in B
        const dbl = f >= q.s106
        const half = f >= q.s107
        return <g>
          <rect width={W} height={H} fill="#EEF6FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B8C4" />
          {[['COUNTRY A', '1 A', 480, '#B8F0A0'], ['COUNTRY B', dbl ? '2 B' : '1 B', 1440, '#FFE8D0']].map(([t, p, x, col], k) => <g key={t as string} transform={`translate(${x} 0)`}><rect x={-320} y={700} width={640} height={260} fill={col as string} stroke={INK} strokeWidth={6} /><text y={680} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text><Bottle x={0} y={690} s={1.3} fill={k === 1 && half ? 0.5 : 1} /><g transform={`translate(160 400) scale(${k === 1 ? pop(f, dbl ? q.double : q.s105) : 1})`}><rect x={-90} y={-44} width={180} height={88} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill={k === 1 && dbl ? C.red : INK}>{p as string}</text></g></g>)}
          {!dbl && <Tag x={960} y={150} t="1 A SWAPS FOR 1 B" s={0.8} fill={C.paper} o={on(f, q.swaps, 8)} />}
          {dbl && !half && <Tag x={960} y={150} t="PRICES IN B DOUBLE · A STAYS THE SAME" s={0.75} fill="#FFD0C8" o={on(f, q.double, 8)} />}
          {half && <Tag x={960} y={150} t="1 A → 1 B BUYS ONLY HALF A BOTTLE" s={0.75} fill="#FFD0C8" o={on(f, q.half, 8)} />}
          <Tag x={960} y={60} t="A MADE-UP EXAMPLE" s={0.6} fill={C.paper} o={on(f, q.imagine, 8)} />
        </g>
      })()}
      {shot === 'deal' && (() => {
        // # a swap counter where 1 A no longer gets 1 B — a sign slides: 1 A = 2 B; then a seesaw PRICES ×2 ↔ VALUE ÷2
        const ss = f >= q.s109
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          {!ss && <g><Note x={600} y={500} s={1.2} sym="A" col="#B8F0A0" /><text x={860} y={530} style={BB(110)} fill={INK}>=</text><Note x={1200} y={460} s={1.2} sym="B" col="#FFE8D0" /><Note x={1260} y={560} s={1.2} sym="B" col="#FFE8D0" o={on(f, q.two108, 12)} /><Tag x={960} y={150} t="NOBODY WANTS THAT DEAL ANYMORE" s={0.8} fill={C.paper} o={on(f, q.nobody, 8)} /><Tag x={960} y={820} t="OVER TIME: 1 A ≈ 2 B" s={0.8} fill="#B8F0A0" o={on(f, q.swapping, 8)} /></g>}
          {ss && <g><path d="M960 760 L900 860 H1020 Z" fill="#5A6070" stroke={INK} strokeWidth={6} /><g transform={`translate(960 750) rotate(${Math.sin(f / 10) * 6})`}><rect x={-640} y={-14} width={1280} height={28} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} /><g transform="translate(-460 -100)"><rect x={-200} y={-70} width={400} height={140} rx={16} fill="#FFD0C8" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(60)} fill={INK}>PRICES ×2</text></g><g transform="translate(460 -100)"><rect x={-200} y={-70} width={400} height={140} rx={16} fill="#BDE6FF" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(60)} fill={INK}>VALUE ÷2</text></g></g><Tag x={960} y={150} t="IN STEP" s={1} fill={C.gold} o={on(f, q.step, 8)} /></g>}
        </g>
      })()}
      <WGrade id="fxi" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s105 - 4} /><Flash f={f} at={q.s106} /><Flash f={f} at={q.s107} /><Flash f={f} at={q.s108 - 4} /><Flash f={f} at={q.s109} />
    </g>
  )
}

// ------------------------------------------------------------ fx-burger (s110–s121)
const KB = {
  s110: 's110', economists: 's110:economists', idea: 's110:idea', purchasing: 's110:purchasing', power: 's110:power', parity: 's110:parity', long: 's110:long', drift: 's110:drift', same: 's110:same', everywhere: 's110:everywhere',
  s111: 's111', economist: 's111:economist', magazine: 's111:magazine', tested: 's111:tested', famous: 's111:famous', eightysix: 's111:eightysix', big: 's111:big', mac: 's111:mac',
  s112: 's112', july: 's112:july', cost: 's112:cost', six: 's112:six', twentytwo: 's112:twentytwo', america: 's112:america',
  s113: 's113', japan: 's113:japan', five: 's113:five', yen: 's113:yen',
  s114: 's114', month: "s114:month's", exchange: 's114:exchange', only: 's114:only', three: 's114:three', eight: 's114:eight', cents: 's114:cents',
  s115: 's115', burger: 's115:burger', half: 's115:half', much: 's115:much',
  s116: 's116', alone: 's116:alone', set: 's116:set', dollar: 's116:dollar', buy: 's116:buy', eighty: 's116:eighty', sixty: 's116:sixty',
  s117: 's117', index: 's117:index', called: 's117:called', fifty: 's117:fifty', percent: 's117:percent', undervalued: 's117:undervalued',
  s118: 's118', there118: 's118:there', cost118: 's118:cost', switzerland: 's118:switzerland', opposite: 's118:opposite', seven: 's118:seven', francs: 's118:francs', nine: 's118:nine', four: 's118:four',
  s119: 's119', test: 's119:test', swiss: 's119:swiss', franc: 's119:franc', expensive: 's119:expensive', cheap: 's119:cheap',
  s120: 's120', remember: 's120:remember', force: 's120:force', gaps: 's120:gaps', investor: 's120:investor', hold: 's120:hold', away: 's120:away', years: 's120:years',
  s121: 's121', slow: 's121:slow', pull: 's121:pull', run: 's121:run', rule: 's121:rule', next: 's121:next',
}
const BurgerTest: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'ppp'], [q.s111 - 4, 'mag'], [q.s112 - 4, 'two'], [q.s116 - 4, 'implied'], [q.s118 - 4, 'swiss'], [q.s120 - 4, 'pull']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'ppp' && (() => {
        // # a world shelf where the same basket sits on flags of many countries; arrows drift the price tags toward the same
        //   level — PURCHASING POWER PARITY
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          {Array.from({ length: 5 }, (_, k) => { const lvl = lerp([200, 520, 360, 600, 280][k], 400, span(f, q.drift, q.everywhere + 20)); return <g key={k} transform={`translate(${300 + k * 330} 0)`}><rect x={-120} y={lvl} width={240} height={960 - lvl} fill={[FX.usd, FX.jpy, FX.gbp, FX.chf, FX.krw][k]} stroke={INK} strokeWidth={5} /><text y={lvl + 60} textAnchor="middle" style={BB(60)} fill={INK}>{['$', '¥', '£', '₣', '₩'][k]}</text><Burger x={0} y={lvl - 70} s={0.5} /></g> })}
          <path d="M120 400 H1800" stroke={C.red} strokeWidth={6} strokeDasharray="20 14" opacity={on(f, q.drift, 8)} />
          <Tag x={960} y={110} t="PURCHASING POWER PARITY" s={0.9} fill={C.paper} o={on(f, q.purchasing, 8)} />
          <Tag x={960} y={1010} t="LONG RUN: SAME THINGS → SAME COST EVERYWHERE" s={0.65} fill="#FFF0D8" o={on(f, q.same, 8)} />
        </g>
      })()}
      {shot === 'mag' && (() => {
        // # a magazine cover drops: THE BIG MAC INDEX · SINCE 1986 with a burger hero shot
        return <g>
          <rect width={W} height={H} fill="#F4ECDC" />
          <g transform={`translate(960 ${lerp(-500, 540, on(f, q.magazine, 20))}) rotate(-3)`}><rect x={-340} y={-440} width={680} height={880} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><rect x={-340} y={-440} width={680} height={120} fill={C.red} /><text y={-360} textAnchor="middle" style={BB(56)} fill="#FFFFFF">THE WEEKLY ECONOMIST</text><Burger x={0} y={60} s={1.6} /><text y={300} textAnchor="middle" style={BB(60)} fill={INK}>BIG MAC INDEX</text><text y={370} textAnchor="middle" style={BB(40)} fill={C.grey}>SINCE 1986</text></g>
        </g>
      })()}
      {shot === 'two' && (() => {
        // # July 2026 two burger counters: AMERICA $6.22 · JAPAN ¥500 → at that month's rate ≈ $3.08; the Japan burger tag
        //   gets a HALF PRICE sticker
        const conv = f >= q.s114
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Calendar x={960} y={160} top="JULY" big="2026" c={C.red} s={0.7} />
          {[['AMERICA', '$6.22', FX.usd, q.s112], ['JAPAN', conv ? '¥500 ≈ $3.08' : '¥500', FX.jpy, q.s113]].map(([t, p, col, at], k) => <g key={t as string} transform={`translate(${480 + k * 960} 0)`} opacity={on(f, at as number, 8)}><rect x={-340} y={640} width={680} height={320} fill={col as string} stroke={INK} strokeWidth={6} /><text y={720} textAnchor="middle" style={BB(50)} fill={INK}>{t as string}</text><Burger x={0} y={540} s={k === 1 && conv ? 1.4 : 1.4} /><g transform="translate(0 860)"><rect x={-260} y={-50} width={520} height={100} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>{p as string}</text></g></g>)}
          {f >= q.s115 && <g transform={`translate(1700 360) rotate(12) scale(${pop(f, q.half)})`}><circle r={120} fill={C.red} stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" style={BB(50)} fill="#FFFFFF">ABOUT</text><text y={46} textAnchor="middle" style={BB(50)} fill="#FFFFFF">HALF</text></g>}
        </g>
      })()}
      {shot === 'implied' && (() => {
        // # if the burger alone set the rate: $1 = ¥80 (a dotted board) vs the real ¥160; a gauge UNDERVALUED ~50%
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <Board x={560} y={420} w={640} h={260} c="#1A3A2A"><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#9AF0E0">BURGER SAYS $1 =</text><text x={0} y={80} textAnchor="middle" style={BB(140)} fill={C.gold}>¥80</text></Board>
          <Board x={1360} y={420} w={640} h={260} c="#0A1E2A" o={on(f, q.sixty, 8)}><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#9AF0E0">MARKET SAYS $1 =</text><text x={0} y={80} textAnchor="middle" style={BB(140)} fill="#FF9A8A">¥160+</text></Board>
          {f >= q.s117 && <g transform={`translate(960 820) scale(${pop(f, q.undervalued)})`}><rect x={-440} y={-80} width={880} height={160} rx={20} fill="#FFE08A" stroke={INK} strokeWidth={6} /><text y={28} textAnchor="middle" style={BB(70)} fill={INK}>YEN ~50% UNDERVALUED</text></g>}
          <Burger x={960} y={200} s={0.7} />
        </g>
      })()}
      {shot === 'swiss' && (() => {
        // # Swiss Alps counter: 7.30 francs ≈ $9.04 burger; two labels: FRANC LOOKS EXPENSIVE / YEN LOOKS CHEAP
        return <g>
          <Grad id="fbs-sky" top="#9AC8F0" bottom="#F0F6FF" />
          {[[300, 560], [800, 440], [1400, 520]].map(([x, y], k) => <g key={k}><path d={`M${x - 360} 960 L${x} ${y} L${x + 360} 960 Z`} fill="#8A9AB0" stroke={INK} strokeWidth={5} /><path d={`M${x - 90} ${y + 120} L${x} ${y} L${x + 90} ${y + 120} Z`} fill="#FFFFFF" /></g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8AB86A" />
          <Burger x={760} y={640} s={1.6} />
          <g transform={`translate(760 880) scale(${pop(f, q.francs)})`}><rect x={-300} y={-50} width={600} height={100} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(50)} fill={INK}>7.30 FRANCS ≈ $9.04</text></g>
          {f >= q.s119 && <g><Tag x={1460} y={360} t="FRANC LOOKS EXPENSIVE" s={0.7} fill={FX.chf} o={on(f, q.expensive, 8)} /><Tag x={1460} y={500} t="YEN LOOKS CHEAP" s={0.7} fill={FX.jpy} o={on(f, q.cheap, 8)} /></g>}
          <Tag x={760} y={110} t="SWITZERLAND IS THE OPPOSITE" s={0.8} fill={C.paper} o={on(f, q.opposite, 8)} />
        </g>
      })()}
      {shot === 'pull' && (() => {
        // # a slow elastic band pulls the yen tag toward the burger level, but a big RATE GAP magnet holds it away; a calendar
        //   of years ticks — A SLOW PULL, NOT NEXT MONTH'S RULE
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <path d="M240 540 H1680" stroke={INK} strokeWidth={4} strokeDasharray="12 10" />
          <text x={240} y={500} style={BB(40)} fill={C.green2}>BURGER LEVEL</text>
          <g transform={`translate(${1100 + Math.sin(f / 20) * 30} 540)`}><path d="M-760 0 Q-380 40 -60 0" stroke={C.red} strokeWidth={6} fill="none" /><rect x={-60} y={-50} width={200} height={100} rx={14} fill={FX.jpy} stroke={INK} strokeWidth={5} /><text x={40} y={18} textAnchor="middle" style={BB(46)} fill={INK}>¥</text></g>
          <g transform="translate(1600 540)" opacity={on(f, q.gaps, 8)}><path d="M-80 -100 V20 Q-80 100 0 100 Q80 100 80 20 V-100" stroke="#2A6AC8" strokeWidth={50} fill="none" /><text y={-140} textAnchor="middle" style={BB(36)} fill={INK}>RATE GAPS</text></g>
          <Tag x={960} y={150} t="REMEMBER FORCE 2 — CAN HOLD IT AWAY FOR YEARS" s={0.65} fill={C.paper} o={on(f, q.remember, 8) * (1 - on(f, q.s121, 8))} />
          <Tag x={960} y={150} t="A SLOW PULL, NOT A RULE FOR NEXT MONTH" s={0.75} fill="#FFF0D8" o={on(f, q.slow, 8)} />
        </g>
      })()}
      <WGrade id="fxb" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s111 - 4} /><Flash f={f} at={q.s112 - 4} /><Flash f={f} at={q.s114} /><Flash f={f} at={q.s116 - 4} /><Flash f={f} at={q.s118 - 4} /><Flash f={f} at={q.s120 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-venez (s122–s130)
const KV = {
  s122: 's122', inflation: 's122:inflation', truly: 's122:truly', control: 's122:control',
  s123: 's123', look: 's123:look', venezuela: 's123:venezuela',
  s124: 's124', years: 's124:years', high: 's124:high', cut: 's124:cut', three: 's124:three', zeros: 's124:zeros', bolivar: 's124:bolivar', eight: 's124:eight',
  s125: 's125', prices: 's125:prices', spun: 's125:spun', five: 's125:five', eighteen: 's125:eighteen', six: 's125:six', twentyone: 's125:twentyone',
  s126: 's126', fourteen: 's126:fourteen', zeros126: 's126:zeros', thirteen: 's126:thirteen',
  s127: 's127', even: 's127:even', november: 's127:november', dollar: 's127:dollar', still: 's127:still', ninety: 's127:ninety', bolivars: 's127:bolivars',
  s128: 's128', without: 's128:without', cuts: 's128:cuts', number: 's128:number', seventeen: 's128:seventeen', digits: 's128:digits',
  s129: 's129', zeros129: 's129:zeros', tag129: 's129:tag', remember: 's129:remember', turkey: 's129:turkey', shorter: 's129:shorter', keeps: 's129:keeps', longer: 's129:longer',
  s130: 's130', drains: 's130:drains', currency: 's130:currency', inside: 's130:inside',
}
const Venez: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KV)
  const shot = cut(f, [[0, 'map'], [q.s124 - 4, 'cuts'], [q.s127 - 4, 'today'], [q.s129 - 4, 'tag'], [q.s130 - 4, 'drain']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'map' && (() => {
        // # a pressure gauge spinning past red into OUT OF CONTROL; a map pin drops on Venezuela
        return <g>
          <rect width={W} height={H} fill="#2A1E1E" />
          <g transform="translate(560 540)"><circle r={260} fill="#FFFDF0" stroke={INK} strokeWidth={10} /><path d="M-200 0 A200 200 0 0 1 200 0" stroke={C.red} strokeWidth={30} fill="none" strokeDasharray="0 400 300 1000" /><path d="M0 0 L0 -220" stroke={INK} strokeWidth={14} transform={`rotate(${lerp(-80, 100, on(f, q.control, 20)) + (f > q.control ? Math.sin(f) * 6 : 0)})`} /><text y={140} textAnchor="middle" style={BB(46)} fill={INK}>INFLATION</text></g>
          <g transform="translate(1360 560)" opacity={on(f, q.venezuela, 8)}><path d="M-260 -120 Q-100 -220 120 -160 Q260 -100 220 60 Q120 200 -60 160 Q-240 100 -260 -120 Z" fill="#C8E0A0" stroke={INK} strokeWidth={6} /><g transform={`translate(0 ${lerp(-300, 0, on(f, q.venezuela, 14))})`}><path d="M0 0 L-30 -60 Q0 -110 30 -60 Z" fill={C.red} stroke={INK} strokeWidth={4} /></g><text y={260} textAnchor="middle" style={BB(56)} fill="#FFFFFF">VENEZUELA</text></g>
          <Tag x={560} y={110} t="WHEN IT TRULY GETS OUT OF CONTROL" s={0.75} fill={C.paper} o={on(f, q.truly, 8)} />
        </g>
      })()}
      {shot === 'cuts' && (() => {
        // # a long bolívar note with zeros; three snips in sequence: 2008 −3, 2018 −5, 2021 −6; zero tally 3 → 8 → 14 over 13 yrs
        const snips = [[q.eight, 3, '2008'], [q.eighteen, 5, '2018'], [q.twentyone, 6, '2021']] as [number, number, string][]
        const done = snips.filter(([at]) => f >= at).length
        const total = snips.slice(0, done).reduce((a, [, n]) => a + n, 0)
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          <g transform="translate(960 420)"><rect x={-860} y={-110} width={1720} height={220} rx={14} fill={FX.ves} stroke={INK} strokeWidth={8} /><text x={-800} y={50} style={BB(130)} fill={INK}>1</text>{Array.from({ length: 14 }, (_, k) => { const gone = k >= 14 - total; return <text key={k} x={-700 + k * 106} y={50} style={BB(130)} fill={gone ? C.red : INK} opacity={gone ? 0.25 : 1}>0</text> })}</g>
          {snips.map(([at, n, y], k) => <g key={y} transform={`translate(${420 + k * 540} 760) scale(${pop(f, at)})`} opacity={on(f, at, 6)}><rect x={-200} y={-90} width={400} height={180} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(56)} fill={INK}>{y}</text><text y={60} textAnchor="middle" style={BB(56)} fill={C.red}>−{n} ZEROS</text></g>)}
          {f >= q.s126 && <Board x={960} y={140} w={760} h={140} c="#0A1E2A"><text x={0} y={46} textAnchor="middle" style={BB(70)} fill={C.gold}>14 ZEROS IN 13 YEARS</text></Board>}
        </g>
      })()}
      {shot === 'today' && (() => {
        // # Nov 2026: even after all that, $1 ≈ 890 bolívars; a ghost tag without the cuts unspools 17 digits long
        const long = f >= q.s128
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <Calendar x={220} y={200} top="NOVEMBER" big="2026" c={C.red} s={0.8} />
          <Note x={560} y={460} s={1.2} sym="$" col={FX.usd} amt="1" />
          <text x={800} y={480} style={BB(90)} fill={INK}>=</text>
          <Board x={1340} y={460} w={640} h={220} c="#0A1E2A" o={0.4 + 0.6 * on(f, q.ninety, 8)}><text x={0} y={-40} textAnchor="middle" style={BB(36)} fill="#9AF0E0">STILL ABOUT</text><text x={0} y={60} textAnchor="middle" style={BB(100)} fill={C.gold}>890 Bs</text></Board>
          {long && <g><rect x={100} y={740} width={1720 * on(f, q.digits, 30)} height={140} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text x={140} y={840} style={BB(100)} fill={C.red} opacity={on(f, q.digits, 20)}>{'89,000,000,000,000,000'.slice(0, Math.round(on(f, q.digits, 30) * 22))}</text><Tag x={960} y={680} t="WITHOUT THE CUTS: A 17-DIGIT NUMBER" s={0.7} fill="#FFD0C8" o={on(f, q.without, 8)} /></g>}
        </g>
      })()}
      {shot === 'tag' && (() => {
        // # a price tag: Turkey's scissors cut it shorter; inflation's hand keeps stretching it longer like taffy
        const t = Math.sin(f / 14) * 0.5 + 0.5
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <g transform="translate(960 520)"><rect x={-200 - t * 500} y={-90} width={400 + t * 1000} height={180} rx={16} fill="#FFFDF0" stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" style={BB(80)} fill={INK}>{'1' + '0'.repeat(Math.round(2 + t * 12))}</text></g>
          <Tag x={480} y={200} t="TURKEY'S CUT: TAG SHORTER" s={0.7} fill="#B8F0A0" o={on(f, q.shorter, 8)} />
          <Tag x={1440} y={860} t="INFLATION: KEEPS MAKING IT LONGER" s={0.7} fill="#FFD0C8" o={on(f, q.longer, 8)} />
        </g>
      })()}
      {shot === 'drain' && (() => {
        // # a bathtub-shaped coin with water draining out of a plug hole — DRAINS A CURRENCY FROM THE INSIDE
        const lvl = 1 - span(f, q.s130, q.inside + 40) * 0.8
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <g transform="translate(960 600)"><path d="M-500 -200 V100 Q-500 260 -340 260 H340 Q500 260 500 100 V-200 Z" fill="#FFFFFF" stroke={INK} strokeWidth={10} /><rect x={-490} y={240 - 440 * lvl} width={980} height={440 * lvl} fill={FX.ves} opacity={0.9} /><text y={80} textAnchor="middle" style={BB(120)} fill={INK}>Bs</text><circle cx={0} cy={250} r={24} fill={INK} /><path d={`M0 270 Q${Math.sin(f / 3) * 10} 360 0 440`} stroke={FX.ves} strokeWidth={18} /></g>
          <Tag x={960} y={120} t="INFLATION DRAINS A CURRENCY FROM THE INSIDE" s={0.75} fill={C.paper} o={on(f, q.drains, 8)} />
        </g>
      })()}
      <WGrade id="fxv" tint="#FF9A6A" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s124 - 4} /><Flash f={f} at={q.s127 - 4} /><Flash f={f} at={q.s129 - 4} /><Flash f={f} at={q.s130 - 4} />
    </g>
  )
}

export const FXX_C = [
  makePiece('fxr-yen22', 'Alive redraw, s82–s100: EARLY 2022 a board ONE DOLLAR BOUGHT ABOUT ¥115; a green FEDERAL RESERVE column rising 0.1% → 5.3% while the BANK OF JAPAN sits at −0.1%, a red 5+ POINTS gap bracket; pink notes flow from a JAPAN dock and turn green at a U.S. dock as the board ticks to JULY 2024 · ¥162; a ¥ coin with a quarter missing, LOST OVER A QUARTER OF ITS VALUE IN ABOUT 2½ YEARS; SEPTEMBER 2026 JAPAN 1.25% (HIGHEST SINCE 1995) vs U.S. 3.75–4%, then a 40-year yen chart dipping, NEAR ITS WEAKEST IN ABOUT 40 YEARS; three panels CAR MAKERS (HELPS) / TOURISTS (HELPS TOO) / ENERGY IMPORTS (COSTS MORE, a fuel pump ticking up), A WEAK YEN CUTS BOTH WAYS; an investor\'s coin pile washed away as ¥ JUMPS ↑, EXTRA INTEREST WIPED OUT; a red RATES magnet pulling dollars, ONLY WHILE PEOPLE BELIEVE THE CURRENCY WILL HOLD', {
    mood: 'light', Component: Yen22, beats: Object.values(KY), sfx: [['s88:sixtytwo', 'pop', 0.05], ['s99:wiped', 'tick', 0.05]] }),
  makePiece('fxr-inflation', 'Alive redraw, s101–s109: FORCE 3 · INFLATION — a $10 note beside a basket whose fruit vanishes year by year, EACH UNIT OF MONEY BUYS LESS; A MADE-UP EXAMPLE with COUNTRY A and COUNTRY B shop counters, a water bottle at 1 A and 1 B (1 A SWAPS FOR 1 B), B\'s tag doubles to a red 2 B, then 1 A → 1 B BUYS ONLY HALF A BOTTLE as the bottle half empties; NOBODY WANTS THAT DEAL ANYMORE, OVER TIME: 1 A ≈ 2 B; a seesaw PRICES ×2 ↔ VALUE ÷2, IN STEP', {
    mood: 'light', Component: Inflation, beats: Object.values(KI), sfx: [['s106:double', 'tick', 0.05], ['s109:halved', 'pop', 0.05]] }),
  makePiece('fxr-burger', 'Alive redraw, s110–s121: five currency columns $ ¥ £ ₣ ₩ each topped by a burger drift toward one red dashed line, PURCHASING POWER PARITY; a magazine cover drops — THE WEEKLY ECONOMIST · BIG MAC INDEX · SINCE 1986; JULY 2026 counters AMERICA $6.22 vs JAPAN ¥500 ≈ $3.08 with a red ABOUT HALF sticker; BURGER SAYS $1 = ¥80 vs MARKET SAYS $1 = ¥160+, YEN ~50% UNDERVALUED; a burger under Swiss Alps, 7.30 FRANCS ≈ $9.04, FRANC LOOKS EXPENSIVE / YEN LOOKS CHEAP; a ¥ tag on a red elastic toward the BURGER LEVEL held back by a blue RATE GAPS magnet, A SLOW PULL, NOT A RULE FOR NEXT MONTH', {
    mood: 'light', Component: BurgerTest, beats: Object.values(KB), sfx: [['s115:half', 'pop', 0.05], ['s117:undervalued', 'pop', 0.05]] }),
  makePiece('fxr-venez', 'Alive redraw, s122–s130: an INFLATION gauge spinning into the red as a pin drops on VENEZUELA; a long bolívar note whose 14 zeros turn red as cards pop 2008 −3 ZEROS, 2018 −5 ZEROS, 2021 −6 ZEROS, 14 ZEROS IN 13 YEARS; NOVEMBER 2026 $1 = STILL ABOUT 890 Bs, then a ghost tag unspooling 89,000,000,000,000,000, WITHOUT THE CUTS: A 17-DIGIT NUMBER; a taffy price tag stretching and shrinking, TURKEY\'S CUT: TAG SHORTER / INFLATION: KEEPS MAKING IT LONGER; a bathtub of Bs draining through a plug, INFLATION DRAINS A CURRENCY FROM THE INSIDE', {
    mood: 'light', Component: Venez, beats: Object.values(KV), sfx: [['s126:fourteen', 'tick', 0.05]] }),
]
