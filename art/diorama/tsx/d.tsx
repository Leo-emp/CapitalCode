// ============================================================
// TSX part d — s92–s116.
// tsr-bets (s92–s94): bet two: Optimus, a human-shaped robot, production started on the Fremont lines this year; bet
//   three, the oldest: grid batteries — a new battery factory near Houston started production Jul–Sep; a twist: Oct 2026
//   a brand-new Roadster unveiled — full circle.
// tsr-value (s95–s110): what's it all worth? Nov 12: one share ≈ $397; ~3.95B shares → ~$1.57 trillion; profit last 12
//   months ≈ $3.2B; value ÷ profit → ~$490 per $1 earned a year; S&P 500 average ≈ 26; made-up shop with $1,000 profit a
//   year: pay $26,000 → 26 years to earn it back; pay $490,000 → 490 years; nobody pays that for a shop that stays the
//   same — only if you believe profit will grow a lot; Tesla ≈ 19× the average; paying for profits that don't exist yet:
//   robotaxis, robots, more batteries; not a verdict, a bet — it can go either way; work → today's price looks small;
//   stall → lots of price with very little profit underneath.
// tsr-end (s111–s116): back to the 2006 plan — sports car pays for family car pays for cheaper one + clean energy; it
//   nearly ended at step one, Christmas Eve, 3 days from bankruptcy; instead 10M+ cars; today most money still from
//   step three (Model 3 + Y) while most of the price rests on next steps not yet paid off; next time a Tesla drives past
//   you: you're looking at step three, and the price is all about what comes next.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { EV, Road } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a humanoid robot (generic, white shell, dark face plate)
const Bot: React.FC<{ x: number; y: number; s?: number; f: number; wave?: number }> = ({ x, y, s = 1, f, wave = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-120} width={40} height={120} rx={14} fill="#E8E8EE" stroke={INK} strokeWidth={5} /><rect x={10} y={-120} width={40} height={120} rx={14} fill="#E8E8EE" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-320} width={160} height={210} rx={40} fill="#F4F4F8" stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-300} width={40} height={150} rx={16} fill="#E8E8EE" stroke={INK} strokeWidth={5} />
    <g transform={`rotate(${-wave * (60 + Math.sin(f / 4) * 20)} 100 -290)`}><rect x={80} y={-300} width={40} height={150} rx={16} fill="#E8E8EE" stroke={INK} strokeWidth={5} /></g>
    <rect x={-60} y={-430} width={120} height={110} rx={40} fill="#F4F4F8" stroke={INK} strokeWidth={6} />
    <rect x={-46} y={-410} width={92} height={56} rx={22} fill="#1A1E2A" />
  </g>
)

// ------------------------------------------------------------ tsr-bets (s92–s94)
const KB = {
  s92: 's92', second: 's92:second', bet: 's92:bet', robot: 's92:robot', building: 's92:building', humanshaped: 's92:humanshaped', optimus: 's92:optimus', started: 's92:started', making: 's92:making', fremont: 's92:fremont', year: 's92:year',
  s93: 's93', third: 's93:third', oldest: 's93:oldest', batteries: 's93:batteries', grid: 's93:grid', factory: 's93:factory', houston: 's93:houston', production: 's93:production', july: 's93:july', september: 's93:september',
  s94: 's94', twist: 's94:twist', story: 's94:story', full: 's94:full', circle: 's94:circle', october: 's94:october', unveiled: 's94:unveiled', brand: 's94:brand', roadster: 's94:roadster',
}
const Bets: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'bot'], [q.s93 - 4, 'houston'], [q.s94 - 4, 'circle']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'bot' && (() => {
        // # a line of humanoid robots walking off the Fremont line; one waves; BET 2 · OPTIMUS
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <rect x={0} y={FL - 40} width={W} height={40} fill="#5A6070" />
          {Array.from({ length: 5 }, (_, k) => { const t = ((f - q.s92) / 120 + k / 5) % 1; return <Bot key={k} x={lerp(-100, 2000, t)} y={FL - 40} s={0.9} f={f + k * 10} wave={k === 2 ? on(f, q.optimus, 8) : 0} /> })}
          <Board x={960} y={110} w={720} h={100} c={C.navy} o={on(f, q.second, 8)}><text x={0} y={36} textAnchor="middle" style={BB(46)} fill={C.gold}>BET 2 · A ROBOT: OPTIMUS</text></Board>
          <Tag x={960} y={260} t="MADE ON ITS FREMONT LINES — THIS YEAR" s={0.65} fill={C.paper} o={on(f, q.fremont, 8)} />
        </g>
      })()}
      {shot === 'houston' && (() => {
        // # Texas plain at dusk: a new battery factory lights up; packs roll out to pylons; BET 3 · THE OLDEST
        return <g>
          <Grad id="tbh-sky" top="#FFB070" bottom="#FFF0D0" />
          <rect x={0} y={FL - 200} width={W} height={H - FL + 200} fill="#D8C090" />
          <g transform="translate(860 840)"><rect x={-560} y={-300} width={1120} height={300} fill="#F4F4F8" stroke={INK} strokeWidth={8} />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-520 + k * 108} y={-240} width={80} height={60} fill={f >= q.production ? '#FFE08A' : '#9AB0C8'} stroke={INK} strokeWidth={3} />)}<text y={-100} textAnchor="middle" style={BB(56)} fill={INK}>BATTERY FACTORY · NEAR HOUSTON</text></g>
          {f >= q.production && Array.from({ length: 4 }, (_, k) => { const t = ((f - q.production) / 50 + k / 4) % 1; return <g key={k} transform={`translate(${lerp(1420, 1860, t)} 900)`}><rect x={-40} y={-80} width={80} height={80} rx={8} fill="#F4F4F8" stroke={INK} strokeWidth={4} /><rect x={-24} y={-60} width={48} height={40} fill="#5AE08A" /></g> })}
          <Board x={960} y={110} w={760} h={100} c={C.navy} o={on(f, q.third, 8)}><text x={0} y={36} textAnchor="middle" style={BB(46)} fill={C.gold}>BET 3 · THE OLDEST: GRID BATTERIES</text></Board>
          <Calendar x={1700} y={280} top="JUL–SEP" big="2026" c={C.red} s={0.7} />
        </g>
      })()}
      {shot === 'circle' && (() => {
        // # a spotlight reveal of a brand-new red sports car; a dotted circle arrow loops from the 2008 Roadster ghost to it
        const rev = on(f, q.unveiled, 20)
        return <g>
          <rect width={W} height={H} fill="#1E1E2A" />
          <path d="M1000 0 L760 920 H1600 L1360 0 Z" fill="#FFF4D8" opacity={0.18} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A2A34" />
          <g opacity={0.35}><EV x={420} y={FL - 30} s={0.8} col="#E84A3A" kind="sport" /><Tag x={420} y={700} t="2008" s={0.6} fill={C.paper} /></g>
          <g transform={`translate(${lerp(1900, 1180, rev)} 0)`}><EV x={0} y={FL - 30} s={1.3} col="#E84A3A" kind="sport" glow={rev} /></g>
          <path d="M420 640 Q800 260 1180 600" stroke={C.gold} strokeWidth={8} fill="none" strokeDasharray="18 14" opacity={on(f, q.circle, 8)} />
          <Tag x={1180} y={480} t="A BRAND-NEW ROADSTER · OCT 2026" s={0.65} fill={C.gold} o={on(f, q.roadster, 8)} />
          <Tag x={960} y={110} t="A TWIST: THE STORY COMES FULL CIRCLE" s={0.8} fill={C.paper} o={on(f, q.twist, 8)} />
        </g>
      })()}
      <WGrade id="tsbe" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s93 - 4} /><Flash f={f} at={q.s94 - 4} /><Flash f={f} at={q.unveiled} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-value (s95–s110)
const KV = {
  s95: 's95', much: 's95:much', worth: 's95:worth',
  s96: 's96', november: 's96:november', twelfth: 's96:twelfth', share: 's96:share', cost: 's96:cost', ninetyseven: 's96:ninetyseven', dollars: 's96:dollars',
  s97: 's97', three: 's97:three', nine: 's97:nine', five: 's97:five', billion: 's97:billion', shares: 's97:shares',
  s98: 's98', multiply: 's98:multiply', whole: 's98:whole', valued: 's98:valued', seven: 's98:seven', trillion: 's98:trillion',
  s99: 's99', take: 's99:take', profit: 's99:profit', last: 's99:last', months: 's99:months', two: 's99:two', billion99: 's99:billion',
  s100: 's100', divide: 's100:divide', value: 's100:value', investors: 's100:investors', paying: 's100:paying', ninety: 's100:ninety', every: 's100:every', dollar: 's100:dollar', earns: 's100:earns',
  s101: 's101', company101: 's101:company', that101: 's101:that', average: 's101:average', big: 's101:big', number: 's101:number', twentysix: 's101:twentysix',
  s102: 's102', mean: 's102:mean', madeup: 's102:madeup', shop: 's102:shop', makes: 's102:makes', thousand: 's102:thousand', profit102: 's102:profit',
  s103: 's103', pay: 's103:pay', twentysix103: 's103:twentysix', takes: 's103:takes', years: 's103:years', earn: 's103:earn', back: 's103:back', nothing: 's103:nothing',
  s104: 's104', four: 's104:four', ninety104: 's104:ninety', same: 's104:same', take104: 's104:take', years104: 's104:years',
  s105: 's105', same105: 's105:same', only105: 's105:only', nobody: 's105:nobody', stays: 's105:stays', believe: 's105:believe', grow: 's105:grow', lot: 's105:lot',
  s106: 's106', priced: 's106:priced', nineteen: 's106:nineteen', times: 's106:times', average106: 's106:average',
  s107: 's107', only: 's107:only', today: "s107:today's", car: 's107:car', gap: 's107:gap', hard: 's107:hard', explain: 's107:explain',
  s108: 's108', profits: 's108:profits', exist: 's108:exist', yet: 's108:yet', robotaxis: 's108:robotaxis', robots: 's108:robots', batteries: 's108:batteries',
  s109: 's109', verdict: 's109:verdict', bet: 's109:bet', either: 's109:either', way: 's109:way',
  s110: 's110', plans: 's110:plans', work: 's110:work', small: 's110:small', stall: 's110:stall', little: 's110:little', underneath: 's110:underneath',
}
const Value: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KV)
  const shot = cut(f, [[0, 'math'], [q.s99 - 4, 'ratio'], [q.s102 - 4, 'shop'], [q.s104 - 4, 'shop490'], [q.s106 - 4, 'nineteen'], [q.s108 - 4, 'future'], [q.s109 - 4, 'bet']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'math' && (() => {
        // # a share certificate $397 × a mountain of 3.95B share sheets = $1.57 TRILLION board
        const ph = f < q.s97 ? 0 : f < q.s98 ? 1 : 2
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <Calendar x={200} y={180} top="NOV 12" big="2026" c={C.red} s={0.7} />
          <g transform={`translate(440 520) rotate(-4) scale(${0.85 + 0.15 * pop(f, q.share)})`}><rect x={-220} y={-150} width={440} height={300} rx={10} fill="#FFFDF0" stroke="#C8A040" strokeWidth={10} /><text y={-70} textAnchor="middle" style={BB(40)} fill={INK}>1 TESLA SHARE</text><text y={60} textAnchor="middle" style={BB(110)} fill={C.green2}>${Math.round(lerp(120, 397, span(f, q.cost, q.dollars)))}</text></g>
          {ph >= 1 && <g><text x={780} y={560} style={BB(110)} fill={INK}>×</text><g transform="translate(1180 760)">{Array.from({ length: 14 }, (_, k) => <rect key={k} x={-200 + (k % 2) * 30} y={-k * 34} width={360} height={30} rx={4} fill="#FFFDF0" stroke={INK} strokeWidth={3} />)}<text y={80} textAnchor="middle" style={BB(56)} fill={INK}>3.95 BILLION SHARES</text></g></g>}
          {ph === 2 && <Board x={960} y={180} w={900} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(40)} fill="#9AF0E0">THE WHOLE COMPANY IS VALUED AT</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={C.gold}>≈ ${lerp(0.4, 1.57, span(f, q.valued, q.trillion)).toFixed(2)} TRILLION</text></Board>}
          <Tag x={960} y={1000} t="SO HOW MUCH IS ALL THIS WORTH?" s={0.75} fill={C.paper} o={on(f, q.much, 8) * (1 - on(f, q.s96, 8))} />
        </g>
      })()}
      {shot === 'ratio' && (() => {
        // # a big balance: $1.57T value on one side ÷ a tiny $3.2B profit coin; result board $490 FOR EVERY $1 IT EARNS;
        //   then an S&P 500 average stall card ≈ 26
        const avg = f >= q.s101
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <g transform="translate(560 520)"><rect x={-260} y={-260} width={520} height={520} rx={20} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={20} textAnchor="middle" style={BB(90)} fill={INK}>$1.57T</text><text y={90} textAnchor="middle" style={BB(32)} fill={INK}>VALUE</text></g>
          <text x={900} y={560} textAnchor="middle" style={BB(140)} fill={INK} opacity={on(f, q.divide, 8)}>÷</text>
          <g transform="translate(1180 520)" opacity={on(f, q.profit, 8)}><circle r={60} fill="#5AC88A" stroke={INK} strokeWidth={6} /><text y={-90} textAnchor="middle" style={BB(46)} fill={INK}>PROFIT ≈ $3.2B</text><text y={110} textAnchor="middle" style={BB(30)} fill={INK}>LAST 12 MONTHS</text></g>
          <g transform="translate(1520 860)" opacity={on(f, q.paying, 8)}><rect x={-340} y={-100} width={680} height={200} rx={16} fill="#0A1E2A" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(80)} fill={C.gold}>≈ $490</text><text y={50} textAnchor="middle" style={BB(30)} fill="#9AF0E0">PAID FOR EVERY $1 IT EARNS A YEAR</text></g>
          {avg && <g transform={`translate(560 900) scale(${pop(f, q.twentysix)})`}><rect x={-300} y={-80} width={600} height={160} rx={16} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-16} textAnchor="middle" style={BB(32)} fill={INK}>AVERAGE BIG S&amp;P 500 COMPANY</text><text y={54} textAnchor="middle" style={BB(70)} fill={C.blue}>≈ $26</text></g>}
        </g>
      })()}
      {shot === 'shop' && (() => {
        // # a made-up corner shop with $1,000 profit a year; you hand over $26,000; a row of 26 calendar years fills to earn it
        //   back
        const yrs = Math.round(26 * span(f, q.takes, q.years + 30))
        return <g>
          <Grad id="tvs-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform="translate(480 940)"><path d="M-260 -420 H260 L280 -360 H-280 Z" fill="#E85A5A" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-260 + k * 104} -420 V-360`} stroke="#FFFFFF" strokeWidth={20} />)}<rect x={-250} y={-360} width={500} height={360} fill="#F4E8D4" stroke={INK} strokeWidth={6} /><rect x={-180} y={-300} width={200} height={160} fill="#BDE6FF" stroke={INK} strokeWidth={4} /><rect x={60} y={-260} width={140} height={260} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><Tag x={0} y={-480} t="PROFIT: $1,000 A YEAR" s={0.55} fill={C.paper} o={on(f, q.thousand, 8)} /></g>
          <Cast who="hero" pose={act(f, [[q.s103, 'offer', 'smiling'], [q.takes, 'think', 'neutral']])} at={P(940, FL + 80, 0.75)} f={f} flip />
          <g transform="translate(940 440)" opacity={on(f, q.pay, 8)}><rect x={-150} y={-50} width={300} height={100} rx={12} fill="#B8F0A0" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill={INK}>$26,000</text></g>
          <g transform="translate(1180 760)">{Array.from({ length: 26 }, (_, k) => <rect key={k} x={(k % 9) * 78} y={-Math.floor(k / 9) * 78} width={66} height={66} rx={8} fill={k < yrs ? C.gold : '#FFFFFF'} stroke={INK} strokeWidth={3} />)}</g>
          <Tag x={1520} y={480} t={`${yrs} YEARS TO EARN IT BACK`} s={0.6} fill={C.paper} o={on(f, q.takes, 8)} />
          <Tag x={960} y={110} t="A MADE-UP SHOP" s={0.8} fill={C.paper} o={on(f, q.madeup, 8)} />
        </g>
      })()}
      {shot === 'shop490' && (() => {
        // # the same shop with a $490,000 price; the year counter races to 490 — a skeleton-clock gag: generations pass (the
        //   shop ages, the town grows); then NOBODY PAYS THAT… UNLESS PROFIT GROWS A LOT (an arrow growth curve)
        const yrs = Math.round(490 * span(f, q.take104, q.years104 + 30))
        const grow = f >= q.s105
        return <g>
          <Grad id="tv4-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform="translate(480 940)"><rect x={-250} y={-360} width={500} height={360} fill="#F4E8D4" stroke={INK} strokeWidth={6} /><path d="M-260 -420 H260 L280 -360 H-280 Z" fill="#E85A5A" stroke={INK} strokeWidth={6} /><rect x={-180} y={-300} width={200} height={160} fill="#BDE6FF" stroke={INK} strokeWidth={4} /></g>
          <g transform="translate(480 420)" opacity={on(f, q.four, 8)}><rect x={-170} y={-50} width={340} height={100} rx={12} fill="#FFD0C8" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill={INK}>$490,000</text></g>
          {!grow && <Board x={1300} y={480} w={640} h={260} c="#0A1E2A"><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#9AF0E0">YEARS TO EARN IT BACK</text><text x={0} y={80} textAnchor="middle" style={BB(150)} fill="#FF8A7A">{yrs}</text></Board>}
          {grow && <g><g transform="translate(1000 860)"><path d="M0 0 H760 M0 0 V-560" stroke={INK} strokeWidth={6} /><path d={`M0 -40 ${Array.from({ length: 20 }, (_, k) => `L${k * 38} ${-40 - Math.pow(k / 19, 3) * 500 * on(f, q.grow, 30)}`).join(' ')}`} stroke={C.green2} strokeWidth={10} fill="none" /><text x={380} y={60} textAnchor="middle" style={BB(32)} fill={INK}>PROFIT OVER TIME</text></g><Tag x={1380} y={150} t="ONLY IF YOU BELIEVE PROFIT WILL GROW A LOT" s={0.6} fill="#B8F0A0" o={on(f, q.believe, 8)} /><Tag x={1380} y={260} t="NOBODY PAYS THAT FOR A SHOP THAT STAYS THE SAME" s={0.5} fill={C.paper} o={on(f, q.nobody, 8)} /></g>}
        </g>
      })()}
      {shot === 'nineteen' && (() => {
        // # 19 average-company blocks stacked next to one Tesla block of the same height: ≈ 19× THE AVERAGE; a car-business
        //   foundation only fills the bottom sliver — THE GAP
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(560 940)"><rect x={-120} y={-40} width={240} height={40} fill={C.blue} stroke={INK} strokeWidth={4} /><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>AVERAGE</text></g>
          <g transform="translate(1200 940)">{Array.from({ length: Math.round(19 * on(f, q.nineteen, 30)) }, (_, k) => <rect key={k} x={-120} y={-40 - k * 40} width={240} height={40} fill={k === 0 ? '#5AC88A' : '#E84A3A'} stroke={INK} strokeWidth={3} opacity={k === 0 ? 1 : 0.85} />)}<text y={60} textAnchor="middle" style={BB(36)} fill={INK}>TESLA</text></g>
          <g transform={`translate(1460 520) scale(${pop(f, q.times)})`}><circle r={100} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill={INK}>≈19×</text></g>
          {f >= q.s107 && <g><Tag x={1500} y={880} t="TODAY'S CAR BUSINESS" s={0.5} fill="#B8F0A0" o={on(f, q.car, 8)} /><Tag x={1560} y={300} t="THE GAP: HARD TO EXPLAIN" s={0.6} fill="#FFD0C8" o={on(f, q.gap, 8)} /></g>}
        </g>
      })()}
      {shot === 'future' && (() => {
        // # the red gap blocks become ghost boxes labelled ROBOTAXIS / ROBOTS / MORE BATTERIES — PROFITS THAT DON'T EXIST YET
        const items = [['ROBOTAXIS', q.robotaxis], ['ROBOTS', q.robots], ['MORE BATTERIES', q.batteries]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#1E2240" />
          {items.map(([t, at], k) => <g key={t} transform={`translate(${380 + k * 580} 560)`} opacity={on(f, at, 8)}><rect x={-230} y={-200} width={460} height={400} rx={20} fill="none" stroke="#9AC8FF" strokeWidth={6} strokeDasharray="20 12" /><g opacity={0.6}>{k === 0 && <EV x={0} y={60} s={0.6} col="#BDE6FF" kind="cab" />}{k === 1 && <Bot x={0} y={160} s={0.6} f={f} />}{k === 2 && <g transform="translate(0 120)"><rect x={-90} y={-180} width={180} height={180} rx={12} fill="#BDE6FF" /><rect x={-60} y={-150} width={120} height={110} fill="#5AE08A" /></g>}</g><text y={-230} textAnchor="middle" style={BB(46)} fill="#FFFFFF">{t}</text></g>)}
          <Tag x={960} y={110} t="PAYING FOR PROFITS THAT DON'T EXIST YET" s={0.8} fill={C.gold} o={on(f, q.profits, 8)} />
        </g>
      })()}
      {shot === 'bet' && (() => {
        // # NOT A VERDICT — A BET: a coin spins in the air; then a fork in the road — WORK: a small price tag on a huge profit
        //   mountain; STALL: a huge price balloon over a tiny profit pebble
        const fork = f >= q.s110
        return <g>
          <Grad id="tvb-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AC07A" />
          {!fork && <g><g transform={`translate(960 ${520 - Math.abs(Math.sin(f / 10)) * 200}) scale(${Math.abs(Math.cos(f / 6))} 1)`}><circle r={140} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(110)} fill={INK}>?</text></g><Tag x={960} y={110} t="NOT A VERDICT — IT'S A BET" s={0.9} fill={C.paper} o={on(f, q.verdict, 8)} /><Tag x={960} y={860} t="IT CAN GO EITHER WAY" s={0.75} fill="#FFF0D8" o={on(f, q.either, 8)} /></g>}
          {fork && <g><path d="M960 1080 L960 820 L500 560 M960 820 L1420 560" stroke="#C8A06A" strokeWidth={70} fill="none" strokeLinecap="round" />
            <g transform="translate(460 440)" opacity={on(f, q.work, 8)}><path d="M-260 160 L0 -200 L260 160 Z" fill="#5AC88A" stroke={INK} strokeWidth={6} /><text y={110} textAnchor="middle" style={BB(32)} fill={INK}>PROFIT</text><g transform="translate(0 -250)"><rect x={-90} y={-30} width={180} height={60} rx={10} fill="#FFE08A" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill={INK}>PRICE</text></g><Tag x={0} y={250} t="PLANS WORK → TODAY'S PRICE LOOKS SMALL" s={0.45} fill="#B8F0A0" /></g>
            <g transform="translate(1460 440)" opacity={on(f, q.stall, 8)}><circle cx={0} cy={140} r={20} fill="#5AC88A" stroke={INK} strokeWidth={4} /><path d="M0 120 V-40" stroke={INK} strokeWidth={3} /><g transform={`translate(0 ${-130 + Math.sin(f / 10) * 10})`}><ellipse rx={200} ry={110} fill="#FFE08A" stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" style={BB(56)} fill={INK}>PRICE</text></g><Tag x={0} y={250} t="THEY STALL → LOTS OF PRICE, LITTLE PROFIT" s={0.45} fill="#FFD0C8" /></g></g>}
        </g>
      })()}
      <WGrade id="tsv" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s97} /><Flash f={f} at={q.s98} /><Flash f={f} at={q.s99 - 4} /><Flash f={f} at={q.s101} /><Flash f={f} at={q.s102 - 4} /><Flash f={f} at={q.s104 - 4} /><Flash f={f} at={q.s105} /><Flash f={f} at={q.s106 - 4} /><Flash f={f} at={q.s108 - 4} /><Flash f={f} at={q.s109 - 4} /><Flash f={f} at={q.s110} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-end (s111–s116)
const KE = {
  s111: 's111', back: 's111:back', plan: 's111:plan', six: 's111:six',
  s112: 's112', family112b: 's112:family#2', pay112b: 's112:pay#2', sports: 's112:sports', family: 's112:family', cheaper: 's112:cheaper', clean: 's112:clean', energy: 's112:energy', way: 's112:way',
  s113: 's113', nearly: 's113:nearly', ended: 's113:ended', step: 's113:step', christmas: 's113:christmas', three: 's113:three', bankruptcy: 's113:bankruptcy',
  s114: 's114', instead: 's114:instead', reached: 's114:reached', ten: 's114:ten', million: 's114:million', cars: 's114:cars',
  s115: 's115', model115: 's115:model', while115: 's115:while', today: 's115:today', money: 's115:money', still: 's115:still', comes: 's115:comes', three115: 's115:three', price: 's115:price', rests: 's115:rests', next: 's115:next', steps: 's115:steps', paid: 's115:paid', yet: 's115:yet',
  s116: 's116', time: 's116:time', drives: 's116:drives', past: 's116:past', know: "s116:you'll", looking: 's116:looking', step116: 's116:step', price116: 's116:price', comes116: 's116:comes', next116: 's116:next',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'stairs'], [q.s113 - 4, 'eve'], [q.s114 - 4, 'cars'], [q.s115 - 4, 'split'], [q.s116 - 4, 'street']] as [number, string][])
  const FL = 900
  return (
    <g>
      {shot === 'stairs' && (() => {
        // # the 2006 staircase returns: SPORTS → FAMILY → CHEAPER with a solar sun shining over the whole way
        const st = [['SPORTS CAR', 'sport', '#E84A3A', q.sports], ['FAMILY CAR', 'sedan', '#2A3444', q.family], ['CHEAPER ONE', 'suv', '#F4F4F8', q.cheaper]] as [string, 'sport', string, number][]
        return <g>
          <Grad id="tes-sky" top="#FFD8A0" bottom="#FFF4E8" />
          <g transform="translate(1700 180)" opacity={on(f, q.clean, 8)}><circle r={80 + Math.sin(f / 6) * 4} fill="#FFE04A" />{Array.from({ length: 10 }, (_, k) => <path key={k} d="M0 -100 V-140" stroke="#FFC84A" strokeWidth={8} transform={`rotate(${k * 36 + f})`} />)}<Tag x={0} y={160} t="+ CLEAN ENERGY" s={0.55} fill="#B8F0A0" /></g>
          {st.map(([t, kind, col, at], k) => <g key={t} transform={`translate(${380 + k * 520} ${420 + k * 160})`} opacity={on(f, at, 10)}><rect x={-240} y={0} width={480} height={900} fill={['#E8C8A0', '#D8B890', '#C8A880'][k]} stroke={INK} strokeWidth={6} /><EV x={0} y={-30} s={0.6} col={col} kind={kind} /><text y={80} textAnchor="middle" style={BB(44)} fill={INK}>{t}</text></g>)}
          {f > q.family && Array.from({ length: 8 }, (_, k) => { const t = ((f - q.family) / 40 + k / 8) % 1; const leg = k % 2; return <Coin key={k} x={lerp(380 + leg * 520, 900 + leg * 520, t)} y={lerp(320 + leg * 160, 480 + leg * 160, t) - Math.sin(t * Math.PI) * 100} s={0.5} /> })}
          <Tag x={760} y={100} t="BACK TO THAT PLAN FROM 2006" s={0.8} fill={C.paper} o={on(f, q.plan, 8)} />
        </g>
      })()}
      {shot === 'eve' && (() => {
        // # the snowy Christmas Eve window again, the first step on the staircase cracked — 3 DAYS FROM BANKRUPTCY
        return <g>
          <rect width={W} height={H} fill="#141C30" />
          {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 97 + Math.sin(f / 20 + k) * 30) % 1920} cy={((k * 61 + f * 2) % 1080)} r={4} fill="#FFFFFF" opacity={0.7} />)}
          <g transform="translate(760 560)"><rect x={-300} y={-260} width={600} height={520} fill="#FFE8B8" stroke={INK} strokeWidth={10} /><circle cx={0} cy={-80} r={90} fill="none" stroke="#3A8A4A" strokeWidth={34} /><circle cx={0} cy={-170} r={14} fill={C.red} /><EV x={0} y={180} s={0.5} col="#E84A3A" kind="sport" /><path d="M-260 230 L-80 170 L40 240 L260 160" stroke={C.red} strokeWidth={8} fill="none" opacity={on(f, q.nearly, 10)} /></g>
          <g transform={`translate(1460 520) scale(${pop(f, q.three)})`}><rect x={-220} y={-110} width={440} height={220} rx={16} fill="#FFD0C8" stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" style={BB(80)} fill={C.red}>3 DAYS</text><text y={60} textAnchor="middle" style={BB(32)} fill={INK}>FROM BANKRUPTCY</text></g>
          <Tag x={960} y={100} t="IT NEARLY ENDED AT STEP ONE — CHRISTMAS EVE" s={0.7} fill={C.paper} o={on(f, q.ended, 8)} />
        </g>
      })()}
      {shot === 'cars' && (() => {
        // # zoom-out of a vast lot filling with cars, the counter tops 10,000,000+, confetti
        const n = Math.round(lerp(20, 160, span(f, q.s114, q.cars + 20)))
        return <g>
          <Grad id="tec-sky" top="#9AD4FF" bottom="#FFF4E0" />
          {Array.from({ length: n }, (_, k) => <EV key={k} x={60 + (k % 20) * 96} y={420 + Math.floor(k / 20) * 76} s={0.14} col={['#F4F4F8', '#E84A3A', '#2A3444', '#5AA8E8', '#9AA4B0'][k % 5]} />)}
          <Board x={960} y={190} w={760} h={180} c="#0A1E2A"><text x={0} y={-24} textAnchor="middle" style={BB(40)} fill="#9AF0E0">INSTEAD IT REACHED</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>10,000,000+ CARS</text></Board>
          <Confetti f={f} at={q.million} />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # a see-saw: the left seat MONEY TODAY holds the Model 3 + Model Y (heavy, grounded); the right seat PRICE rests on
        //   ghost NEXT STEPS (robotaxi, robot) — HAVEN'T PAID OFF YET
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <path d="M960 900 L880 1000 H1040 Z" fill="#5A6070" stroke={INK} strokeWidth={6} />
          <g transform={`translate(960 890) rotate(${4 + Math.sin(f / 16) * 2})`}><rect x={-760} y={-14} width={1520} height={28} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />
            <g transform="translate(-480 -20)" opacity={0.35 + 0.65 * on(f, q.money, 8)}><EV x={-120} y={-40} s={0.45} col="#F4F4F8" /><EV x={140} y={-50} s={0.45} col="#5AA8E8" kind="suv" /><Tag x={0} y={-240} t="TODAY'S MONEY: STEP 3 · MODEL 3 + Y" s={0.5} fill="#B8F0A0" /></g>
            <g transform="translate(480 -20)" opacity={0.35 + 0.65 * on(f, q.price, 8)}><g opacity={0.4}><EV x={-120} y={-40} s={0.45} col="#BDE6FF" kind="cab" /><Bot x={160} y={0} s={0.4} f={f} /></g><Tag x={0} y={-260} t="THE PRICE: NEXT STEPS · NOT PAID OFF YET" s={0.5} fill="#FFF0D8" /></g></g>
        </g>
      })()}
      {shot === 'street' && (() => {
        // # callback to the opener: a Tesla drives past you on the street; it carries a STEP 3 badge, and a long dotted
        //   arrow points ahead down the road to a glowing "WHAT COMES NEXT" horizon; you smile and nod
        return <g>
          <Grad id="tet-sky" top="#FFB88A" bottom="#FFF0D8" />
          {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 290 - 40} y={340 - rr(k) * 160} width={260} height={600} fill={['#F2D6B0', '#E8C8A0', '#D8E0E8'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={4} />)}
          <rect x={0} y={FL - 60} width={W} height={60} fill="#C8C0B0" />
          <Road y={FL} t={f * 8} />
          <g transform={`translate(${lerp(-300, 1100, span(f, q.drives, q.looking))} 0)`}><EV x={0} y={FL + 70} s={1.1} col="#F4F4F8" /><Tag x={0} y={FL - 160} t="STEP 3" s={0.6} fill={C.gold} o={on(f, q.step116, 8)} /></g>
          <Cast who="hero" pose={act(f, [[q.s116, 'idle', 'smiling'], [q.know, 'point', 'smiling'], [q.next116, 'thumbsUp', 'smiling']])} at={P(1580, FL - 40, 0.62)} f={f} flip />
          <path d="M1260 840 H1880" stroke={C.gold} strokeWidth={8} strokeDasharray="20 14" strokeDashoffset={-f * 4} opacity={on(f, q.price116, 8)} />
          <Tag x={1460} y={180} t="THE PRICE IS ALL ABOUT WHAT COMES NEXT" s={0.6} fill={C.paper} o={on(f, q.price116, 8)} />
        </g>
      })()}
      <WGrade id="tse" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s113 - 4} /><Flash f={f} at={q.s114 - 4} /><Flash f={f} at={q.s115 - 4} /><Flash f={f} at={q.s116 - 4} />
    </g>
  )
}

export const TSX_D = [
  makePiece('tsr-bets', 'Alive redraw, s92–s94: white humanoid robots walk off a factory line, one waving, BET 2 · A ROBOT: OPTIMUS, MADE ON ITS FREMONT LINES — THIS YEAR; a BATTERY FACTORY · NEAR HOUSTON on a Texas plain at dusk lights its windows as packs roll out, BET 3 · THE OLDEST: GRID BATTERIES, JUL–SEP 2026; a dark showroom where a glowing new red sports car slides into the spotlight beside a faded 2008 Roadster, a gold dotted loop between them, A BRAND-NEW ROADSTER · OCT 2026, THE STORY COMES FULL CIRCLE', {
    mood: 'light', Component: Bets, beats: Object.values(KB), sfx: [['s94:unveiled', 'pop', 0.05]] }),
  makePiece('tsr-value', 'Alive redraw, s95–s110: NOV 12 2026 a share certificate counting to $397 × a pile of 3.95 BILLION SHARES = ≈ $1.57 TRILLION; a gold $1.57T block ÷ a tiny green PROFIT ≈ $3.2B coin = ≈ $490 PAID FOR EVERY $1 IT EARNS A YEAR vs AVERAGE BIG S&P 500 COMPANY ≈ $26; A MADE-UP SHOP with PROFIT $1,000 A YEAR — you pay $26,000 as 26 year-tiles fill gold, then the price jumps to $490,000 and YEARS TO EARN IT BACK races to 490, ONLY IF YOU BELIEVE PROFIT WILL GROW A LOT over a curving profit chart; one AVERAGE block vs a 19-block TESLA tower, ≈19×, TODAY\'S CAR BUSINESS at the bottom, THE GAP: HARD TO EXPLAIN; dashed ghost boxes ROBOTAXIS / ROBOTS / MORE BATTERIES, PAYING FOR PROFITS THAT DON\'T EXIST YET; a spinning gold ? coin, NOT A VERDICT — IT\'S A BET, then a fork: a small PRICE tag on a big PROFIT mountain vs a huge PRICE balloon over a tiny profit pebble', {
    mood: 'light', Component: Value, beats: Object.values(KV), sfx: [['s100:paying', 'pop', 0.05], ['s104:years', 'tick', 0.05], ['s106:times', 'pop', 0.05]] }),
  makePiece('tsr-end', 'Alive redraw, s111–s116: the 2006 staircase returns — SPORTS CAR → FAMILY CAR → CHEAPER ONE with coins flowing down and a sun + CLEAN ENERGY; the snowy Christmas Eve window with a cracked red sports car and 3 DAYS FROM BANKRUPTCY; a vast lot filling with cars under INSTEAD IT REACHED 10,000,000+ CARS and confetti; a see-saw with TODAY\'S MONEY: STEP 3 · MODEL 3 + Y on one end and a ghost cab + robot, THE PRICE: NEXT STEPS · NOT PAID OFF YET, on the other; back on the opening street a white car with a gold STEP 3 badge drives past you as a gold dotted line runs on down the road, THE PRICE IS ALL ABOUT WHAT COMES NEXT', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s114:million', 'pop', 0.05]] }),
]
