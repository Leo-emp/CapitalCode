// ============================================================
// BBW — s36–s55: what each customer costs, step three (repeat pay), the subscription maths (16:9, alive).
// bw-costs (s36–s42): a long street — a door-knocker sells one house at a time, then ONE giant screen in the sky
//   lights every window at once; your shop with an AD GATE: each customer costs $10 from your cash box, pays $5 and
//   leaves (red ledger), the queue speeds up and your pile shrinks; then the same customer STAYS: month cards M1, M2
//   pay back the $10 hole, from M3 coins stack green; two customers side by side — one leaves, one comes back.
// bw-subs (s43–s52): STEP 3 lands; a member's doorstep gets a fresh razor box every month ($1/MO card);
//   2012 small warehouse ($4M SALES) → 2016 giant warehouse (3.2M MEMBERS, $200M); a $200M coin mountain splits into
//   3.2M slices → $62/YEAR → $5/MONTH; your corkboard of ten bursts into a stadium of 3.2M; a hammock while months
//   pay without selling; your living room where the phone, streaming and cloud bills clip on every month.
// bw-spanx3 (s53–s55): her boutique till (no subscription) as the sales chart climbs; a newsstand FORBES 2014 $250M+;
//   the three steps light up with their pictures.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, IN, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Laptop, Phone, Mailer, PriceTag, Board, Plant, Lamp, Pool, Planks, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from './kit'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

const Home: React.FC<{ x: number; y: number; c: string; roof: string; lit?: number; s?: number }> = ({ x, y, c, roof, lit = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 -180 L0 -270 L120 -180 Z" fill={roof} stroke={INK} strokeWidth={5} />
    <rect x={-104} y={-180} width={208} height={180} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-24} y={-96} width={48} height={96} fill={C.wood2} stroke={INK} strokeWidth={4} />
    {[-70, 70].map((wx) => <rect key={wx} x={wx - 24} y={-150} width={48} height={40} fill={lit > 0.5 ? '#FFE08A' : '#CDEBFF'} stroke={INK} strokeWidth={4} />)}
    {lit > 0.5 && <circle cx={0} cy={-200} r={60} fill="#FFE8A0" opacity={0.25} />}
  </g>
)
// # a month card with a coin slot (green when paid in)
const MonthCard: React.FC<{ x: number; y: number; m: string; paid: number; tone: 'repay' | 'profit' | 'none' }> = ({ x, y, m, paid, tone }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-90} width={140} height={180} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-90} width={140} height={44} rx={12} fill={tone === 'profit' && paid > 0.5 ? C.green : tone === 'repay' && paid > 0.5 ? C.sun : C.grey} stroke={INK} strokeWidth={5} />
    <text x={0} y={-58} textAnchor="middle" style={BB(34)} fill="#FFFFFF">{m}</text>
    <Coin x={0} y={30 - 30 * (1 - paid)} s={1.3 * paid} o={paid} c={tone === 'profit' ? '#8EE09A' : C.gold} />
    {paid > 0.5 && <text x={0} y={82} textAnchor="middle" style={BB(30)} fill={tone === 'profit' ? C.green2 : C.gold2}>{tone === 'profit' ? '+$5' : 'PAYS BACK'}</text>}
  </g>
)

// ------------------------------------------------------------ bw-costs (s36–s42)
const KC = {
  s36: 's36', notice: 's36:notice', both: 's36:both', pay: 's36:pay', win: 's36:win', each: 's36:each', time: 's36:time', one2: 's36:one#2', moment: 's36:moment', reached: 's36:reached', millions: 's36:millions', once: 's36:once',
  s37: 's37', matters: 's37:matters', every: 's37:every', customer: 's37:customer', costs: 's37:costs', something: 's37:something',
  s38: 's38', idea: 's38:fivedollar', ten: 's38:ten', ads: 's38:ads', each38: 's38:each', newc: 's38:new', customer38: 's38:customer',
  s39: 's39', pays: 's39:pays', once39: 's39:once', leaves: 's39:leaves', spent: 's39:spent', collect: 's39:collect', five: 's39:five', down: 's39:down', single: 's39:single',
  s40: 's40', faster: 's40:faster', grow: 's40:grow', faster2: 's40:faster#2', lose: 's40:lose', money: 's40:money',
  s41: 's41', stays: 's41:stays', first: 's41:first', two: 's41:two', monthly: 's41:monthly', cover: 's41:cover', month: 's41:month', three: 's41:three', every41: 's41:every', coming: 's41:coming', product: 's41:product',
  s42: 's42', same: 's42:same', same2: 's42:same#2', difference: 's42:difference', whether: 's42:whether', come: 's42:come', back: 's42:back',
}
const Costs: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'street'], [q.s37 - 4, 'gate'], [q.s41 - 4, 'months']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'street' && (() => {
        // # one house at a time (a door-knocker) … then ONE giant screen lights every window at once
        const knock = Math.min(3, Math.floor(span(f, q.pay, q.time + 10) * 4))
        const allLit = on(f, q.reached, 10)
        return <g>
          <Grad id="cs-sky" top={allLit > 0.5 ? '#2A2A5A' : '#86CCFF'} bottom={allLit > 0.5 ? '#6A4A8A' : '#E4F4FF'} />
          {/* the giant sky screen */}
          <g transform={`translate(960 ${200 - 300 * (1 - on(f, q.moment, 14))})`}>
            <rect x={-300} y={-140} width={600} height={300} rx={18} fill="#22262E" stroke={INK} strokeWidth={8} />
            <rect x={-280} y={-120} width={560} height={260} rx={8} fill="#8ED2FF" />
            <rect x={-80} y={-60} width={160} height={110} rx={10} fill={C.red} stroke={INK} strokeWidth={5} /><text x={0} y={10} textAnchor="middle" style={BB(40)} fill="#FFFFFF">NEW!</text>
            {[0, 1, 2].map((k) => <path key={k} d={`M${-200 + k * 200} 160 L${-260 + k * 260} 420`} stroke="#FFF0A0" strokeWidth={30} opacity={0.18 * allLit} />)}
          </g>
          {Array.from({ length: 7 }, (_, k) => <Home key={k} x={140 + k * 275} y={FL} c={[C.cream, '#FFD8C8', '#D8F0E0', '#E0E4FF'][k % 4]} roof={[C.coral, C.blue, C.teal, C.lilac][k % 4]} lit={k < knock ? 1 : allLit} s={0.95} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          {/* the door-knocker walking house to house */}
          <Cast who="plAgent" pose={act(f, [[q.s36, 'walkA', 'neutral', 'walkB', 10], [q.reached, 'shock', 'shocked']])} at={P(lerp(80, 960, span(f, q.pay, q.time + 30)) * (allLit > 0.5 ? 1 : 1), FL + 80, 0.75)} f={f} seed={3} />
          {Array.from({ length: knock }, (_, k) => <g key={k} transform={`translate(${140 + k * 275} ${FL - 300})`}><circle r={30} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(36)} fill={INK}>1</text></g>)}
          {allLit > 0.3 && Array.from({ length: 7 }, (_, k) => <Burst key={k} f={f} at={q.reached + k * 2} x={140 + k * 275} y={FL - 220} r={70} n={5} />)}
          <Cast who="hero" pose={act(f, [[q.s36, 'present', 'smiling'], [q.moment, 'pointUp', 'smiling'], [q.once, 'celebrate', 'smiling']])} at={P(1760, FL + 100, 0.8)} f={f} flip />
        </g>
      })()}
      {shot === 'gate' && (() => {
        // # your shop with an AD GATE: every customer costs $10 from your cash box; pays $5 once and leaves; faster = worse
        const speed = 1 + 2.4 * on(f, q.faster, 30)
        const T = (f - q.s38) * speed
        const nThrough = Math.max(0, Math.floor(T / 70))
        const lost = f < q.s39 ? 0 : Math.min(nThrough, 40) * 5
        const box = Math.max(0, 40 - nThrough * 2)
        const cam = camAt(f, [[q.s37 - 4, 960, 540, 1.0], [q.ten, 760, 520, 1.15], [q.s39, 960, 540, 1.0], [q.lose, 1500, 480, 1.18]], 24)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#FFF0DC" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FFE4C4" strokeWidth={30} />)}
          {/* shop front with counter */}
          <rect x={1100} y={260} width={700} height={680} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
          <path d="M1080 260 L1100 180 H1800 L1820 260 Z" fill={C.coral} stroke={INK} strokeWidth={5} />
          <text x={1450} y={240} textAnchor="middle" style={BB(54)} fill="#FFFFFF">YOUR SHOP</text>
          <rect x={1180} y={640} width={540} height={300} fill={C.wood} stroke={INK} strokeWidth={5} />
          {/* exit door on the far right */}
          <rect x={1740} y={500} width={140} height={440} fill="#3A2A20" stroke={INK} strokeWidth={5} /><text x={1810} y={480} textAnchor="middle" style={BB(36)} fill={C.red}>EXIT</text>
          {/* the AD GATE */}
          <g transform="translate(700 940)">
            <rect x={-150} y={-520} width={300} height={40} rx={10} fill={C.blue} stroke={INK} strokeWidth={6} /><text x={0} y={-488} textAnchor="middle" style={BB(36)} fill="#FFFFFF">ADS</text>
            <rect x={-150} y={-480} width={30} height={480} fill={C.blue} stroke={INK} strokeWidth={5} /><rect x={120} y={-480} width={30} height={480} fill={C.blue} stroke={INK} strokeWidth={5} />
            <PriceTag x={0} y={-580} text="$10 EACH" c={C.sun} s={0.8} o={on(f, q.ten, 8)} />
          </g>
          {/* your cash box (shrinking) */}
          <g transform="translate(260 760)"><rect x={-120} y={-80} width={240} height={180} rx={12} fill={C.mint} stroke={INK} strokeWidth={6} />
            <CoinStack x={-50} y={-90} n={Math.min(14, box / 3)} /><CoinStack x={50} y={-90} n={Math.min(14, Math.max(0, box - 14) / 2)} />
            <text x={0} y={40} textAnchor="middle" style={BB(40)} fill={INK}>YOUR CASH</text></g>
          {/* coins flying from your box into the ad gate per customer */}
          {Array.from({ length: 4 }, (_, k) => { const t = ((T / 70) + k / 4) % 1; return f > q.ten && <Coin key={k} x={lerp(260, 700, t)} y={600 - Math.sin(t * Math.PI) * 200} s={0.9} /> })}
          {/* customers walking: queue → gate → counter → exit */}
          {Array.from({ length: 6 }, (_, k) => {
            const t = ((T / 70 + k) % 6) / 6
            const x = lerp(-100, 1900, t)
            return f > q.s38 - 30 && <g key={k}><Mini x={x} y={980} s={2.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(T / 8 + k)) * 6} />
              {x > 1200 && x < 1700 && <Coin x={x + 10} y={780} s={0.9} c="#8EE09A" />}</g>
          })}
          {/* red ledger: $5 down each */}
          <g opacity={on(f, q.down, 8)}><Board x={1450} y={430} w={420} h={160} c={C.paper}>
            <text x={0} y={-30} textAnchor="middle" style={BB(40)} fill={INK}>EACH CUSTOMER: −$5</text>
            <text x={0} y={46} textAnchor="middle" style={BB(80)} fill={C.red}>−${lost}</text></Board></g>
          <Cast who="hero" pose={act(f, [[q.s37, 'explain', 'neutral'], [q.costs, 'point', 'worried'], [q.s38, 'present', 'smiling'], [q.ads, 'point', 'neutral'], [q.leaves, 'shrug', 'worried'], [q.down, 'facepalm', 'worried'], [q.faster, 'nervous', 'worried'], [q.lose, 'despair', 'worried']])} at={P(1000, FL + 60, 0.85)} f={f} />
        </WShot>
      })()}
      {shot === 'months' && (() => {
        // # the customer STAYS: month cards — M1, M2 pay back the $10; from M3 every $5 is coming in; then the compare
        const months = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6']
        const paidAt = [q.first, q.two, q.three, q.three + 18, q.every41, q.coming]
        const hole = 1 - on(f, q.cover, 14)
        const compare = f >= q.s42
        return <g>
          <rect width={W} height={H} fill="#EAF6EE" />
          {Array.from({ length: 12 }, (_, i) => Array.from({ length: 7 }, (_, j) => <rect key={`${i}-${j}`} x={i * 160} y={j * 160} width={160} height={160} fill="none" stroke="#D8EEDE" strokeWidth={4} />))}
          {!compare && <g>
            {/* the $10 hole the ad dug */}
            <g transform="translate(380 330)"><ellipse rx={170} ry={50} fill="#3A2A20" stroke={INK} strokeWidth={5} opacity={0.4 + 0.6 * hole} />
              <text y={-80} textAnchor="middle" style={BB(46)} fill={C.red} opacity={hole}>AD COST −$10</text>
              {hole < 0.05 && <text y={14} textAnchor="middle" style={BB(46)} fill={C.green2}>COVERED</text>}</g>
            {months.map((m, k) => <MonthCard key={m} x={300 + k * 250} y={650} m={m} paid={pop(f, paidAt[k], 10)} tone={k < 2 ? 'repay' : 'profit'} />)}
            {/* green stack growing from M3 on */}
            <g transform="translate(1640 360)" opacity={on(f, q.three, 10)}><CoinStack x={0} y={0} n={lerp(0, 14, span(f, q.three, q.product))} c="#8EE09A" /><text x={0} y={60} textAnchor="middle" style={BB(40)} fill={C.green2}>COMING IN</text></g>
            <Cast who="plMum" pose={act(f, [[q.s41, 'waveA', 'smiling', 'waveB', 12], [q.first, 'offer', 'smiling'], [q.three, 'thumbsUp', 'smiling']])} at={P(120, 1010, 0.72)} f={f} seed={2} />
          </g>}
          {compare && <g>
            {/* two customers, same $10: one leaves (door), one comes back (round arrow) */}
            <line x1={960} y1={120} x2={960} y2={960} stroke={INK} strokeWidth={6} strokeDasharray="20 16" />
            {[0, 1].map((sd) => <g key={sd} transform={`translate(${sd * 960} 0)`}>
              <PriceTag x={480} y={160} text="−$10 AD" c={C.sun} s={0.8} o={on(f, q.same2, 8)} />
              <rect x={600} y={420} width={150} height={460} fill="#3A2A20" stroke={INK} strokeWidth={5} />
              {sd === 1 && <path d={`M620 320 A140 140 0 1 1 ${640} ${330}`} fill="none" stroke={C.green} strokeWidth={16} opacity={on(f, q.come, 8)} />}
              {sd === 1 && <CoinStack x={240} y={860} n={lerp(0, 10, span(f, q.come, q.back + 30))} c="#8EE09A" />}
              {sd === 0 && <text x={260} y={760} textAnchor="middle" style={BB(70)} fill={C.red} opacity={on(f, q.difference, 8)}>GONE</text>}
              <Cast who={sd ? 'plMum' : 'plDad'} pose={act(f, [[q.s42, 'walkA', 'neutral', 'walkB', 10], [q.come, sd ? 'waveA' : 'walkA', sd ? 'smiling' : 'neutral', sd ? 'waveB' : 'walkB', 10]])} at={P(sd ? lerp(700, 430, on(f, q.come, 30)) : lerp(400, 680, span(f, q.s42, q.back + 20)), 960, 0.78)} f={f} flip={sd === 1 && f > q.come} seed={sd + 4} />
            </g>)}
          </g>}
          <Board x={960} y={80} w={600} h={70} c={C.navy} o={compare ? 0 : on(f, q.stays, 8)}><text x={0} y={22} textAnchor="middle" style={BB(52)} fill="#FFFFFF">THE CUSTOMER STAYS</text></Board>
        </g>
      })()}
      <WGrade id="cs" tint="#FFC27A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s37 - 4} /><Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s42} />
    </g>
  )
}

// ------------------------------------------------------------ bw-subs (s43–s52)
const KB = {
  s43: 's43', step: 's43:step', three: 's43:three', s44: 's44', paid: 's44:paid', again: 's44:again', again2: 's44:again#2', without: 's44:without', sell: 's44:sell', twice: 's44:twice',
  s45: 's45', sell45: 's45:sell', razor: 's45:razor', signed: 's45:signed', member: 's45:member', blades: 's45:blades', arriving: 's45:arriving', every: 's45:every', month: 's45:month', little: 's45:little', dollar: 's45:dollar', month2: 's45:month#2',
  s46: 's46', fast: 's46:fast', twelve: 's46:twelve', first: 's46:first', four: 's46:four', million: 's46:million', sales: 's46:sales',
  s47: 's47', sixteen: 's47:sixteen', three47: 's47:three', members: 's47:members', two: 's47:two', hundred: 's47:hundred', sales47: 's47:sales',
  s48: 's48', split: 's48:split', two48: 's48:two', shared: 's48:shared', three48: 's48:three', members48: 's48:members', sixtytwo: 's48:sixtytwo', member48: 's48:member', year: 's48:year',
  s49: 's49', five: 's49:five', month49: 's49:month',
  s50: 's50', remember: 's50:remember', exactly: 's50:exactly', three50: 's50:three', people: 's50:people', instead: 's50:instead', ten: 's50:ten',
  s51: 's51', every51: 's51:every', cancel: 's51:cancel', paid51: 's51:paid', again51: 's51:again', selling: 's51:selling', anything: 's51:anything',
  s52: 's52', companies: 's52:companies', monthly: 's52:monthly', phone: 's52:phone', streaming: 's52:streaming', cloud: 's52:cloud', storage: 's52:storage',
}
const Subs: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'door'], [q.s46 - 4, 'warehouse'], [q.s48 - 4, 'split'], [q.s50 - 4, 'stadium'], [q.s51 - 4, 'hammock'], [q.s52 - 4, 'living']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'door' && (() => {
        // # STEP 3 drops; a member's front door: a fresh razor box arrives every month while the season changes
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL']
        const mi = Math.min(6, Math.floor(span(f, q.again, q.month2 + 20) * 7))
        const step = easeOut(span(f, q.step - 6, q.step + 8))
        return <g>
          <Grad id="sb-sky" top={mi < 2 ? '#B8D4F0' : mi < 5 ? '#86D0FF' : '#7AC4FF'} bottom="#F4FAFF" />
          <rect x={360} y={120} width={1200} height={820} fill="#FFE0C8" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M360 ${170 + k * 66} H1560`} stroke="#F4CCB0" strokeWidth={6} />)}
          <rect x={820} y={420} width={280} height={520} fill={C.teal} stroke={INK} strokeWidth={6} /><rect x={860} y={460} width={200} height={160} rx={8} fill="#BFE6F2" stroke={INK} strokeWidth={4} /><circle cx={1070} cy={700} r={12} fill={C.gold} stroke={INK} strokeWidth={4} />
          <rect x={460} y={300} width={240} height={200} fill="#CDEBFF" stroke={INK} strokeWidth={5} /><rect x={1220} y={300} width={240} height={200} fill="#CDEBFF" stroke={INK} strokeWidth={5} />
          <Plant x={760} y={FL} s={1} f={f} at={q.s44} /><Plant x={1160} y={FL} s={1} pot={C.blue} f={f} at={q.s44} />
          <rect x={0} y={FL} width={W} height={H - FL} fill={mi < 2 ? '#F4F8FC' : '#8ED27A'} />
          <rect x={760} y={FL} width={400} height={30} fill="#C8C0B0" stroke={INK} strokeWidth={4} />
          {/* this month's box lands + older ones opened beside */}
          {months.slice(0, mi + 1).map((m, k) => k === mi ? <g key={m} transform={`translate(960 ${FL - 20 - 500 * (1 - easeOut(span(f, q.again + (k * (q.month2 + 20 - q.again)) / 7, q.again + (k * (q.month2 + 20 - q.again)) / 7 + 12)))})`}><Mailer x={0} y={0} s={1.1} c={C.blue} label="DSC" /></g> : null)}
          <Board x={1700} y={300} w={240} h={100} c={C.paper} o={on(f, q.again, 8)}><text x={0} y={34} textAnchor="middle" style={BB(90)} fill={C.red}>{months[mi]}</text></Board>
          <g opacity={on(f, q.member, 8)} transform="translate(300 360) rotate(-8)"><rect x={-150} y={-90} width={300} height={180} rx={18} fill={C.blue} stroke={INK} strokeWidth={6} /><text x={0} y={-30} textAnchor="middle" style={BB(48)} fill="#FFFFFF">MEMBER</text><text x={0} y={50} textAnchor="middle" style={BB(70)} fill={C.gold} opacity={on(f, q.dollar, 8)}>$1/MO</text></g>
          {/* STEP 3 block dropping in at the start */}
          <g transform={`translate(960 ${-200 + 460 * step})`} opacity={1 - on(f, q.s44 + 40, 10)}><rect x={-230} y={-90} width={460} height={180} rx={10} fill="#E8D4B0" stroke={INK} strokeWidth={6} /><rect x={-230} y={-90} width={460} height={26} fill={C.gold} stroke={INK} strokeWidth={5} /><circle cx={-130} cy={20} r={52} fill={C.blue} stroke={INK} strokeWidth={5} /><text x={-130} y={44} textAnchor="middle" style={BB(70)} fill="#FFFFFF">3</text><text x={60} y={44} textAnchor="middle" style={BB(74)} fill={INK}>STEP</text></g>
          <Burst f={f} at={q.three} x={960} y={260} r={260} n={8} />
          {/* coins landing in your hand again and again without a sales pitch */}
          <Cast who="hero" pose={act(f, [[q.s43, 'point', 'smiling'], [q.paid, 'receive', 'smiling'], [q.without, 'crossNoA', 'smiling', 'crossNoB', 12], [q.s45, 'present', 'smiling'], [q.member, 'thumbsUp', 'smiling'], [q.every, 'receive', 'smiling']])} at={P(1440, FL + 60, 0.88)} f={f} flip />
          {f > q.paid && [0, 1, 2].map((k) => { const t = ((f - q.paid) / 36 + k / 3) % 1; return <Coin key={k} x={lerp(1060, 1380, t)} y={FL - 360 - Math.sin(t * Math.PI) * 160} s={0.9} /> })}
        </g>
      })()}
      {shot === 'warehouse' && (() => {
        // # 2012: a small room with a few shelves ($4M) → 2016: a giant warehouse to the horizon (3.2M members, $200M)
        const big = on(f, q.s47, 30)
        const rows = Math.round(lerp(2, 8, big))
        return <g>
          <rect width={W} height={H} fill={big > 0.5 ? '#DDE6F2' : '#EEE4D8'} />
          {Array.from({ length: rows }, (_, r) => {
            const y = lerp(360, 220, big) + r * lerp(160, 80, big), sc = lerp(1, 0.45, big) * (big > 0.5 ? 0.5 + r * 0.08 : 1)
            return <g key={r}>{Array.from({ length: Math.round(lerp(6, 30, big)) }, (_, k) => <Mailer key={k} x={lerp(300, 60, big) + k * lerp(110, 62, big)} y={y} s={lerp(0.9, 0.5, big)} c={C.blue} />)}
              <rect x={lerp(240, 30, big)} y={y + 24 * sc} width={lerp(720, 1860, big)} height={10} fill="#4A6A9A" /></g>
          })}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Calendar x={1700} y={180} top="YEAR" big={big > 0.5 ? '2016' : '2012'} c={C.blue} s={1} />
          <Board x={1560} y={470} w={460} h={150} c="#1E2230" o={on(f, q.four, 8) * (1 - big)}><text x={0} y={-20} textAnchor="middle" style={BB(40)} fill="#9AEAD4">SALES · FIRST YEAR</text><text x={0} y={50} textAnchor="middle" style={BB(86)} fill={C.gold}>$4M</text></Board>
          <g opacity={big}>
            <Board x={1560} y={440} w={460} h={140} c="#1E2230" o={on(f, q.members, 8)}><text x={0} y={-16} textAnchor="middle" style={BB(40)} fill="#9AEAD4">MEMBERS</text><text x={0} y={52} textAnchor="middle" style={BB(86)} fill="#FFFFFF">3.2M</text></Board>
            <Board x={1560} y={640} w={460} h={140} c="#1E2230" o={on(f, q.hundred, 8)}><text x={0} y={-16} textAnchor="middle" style={BB(40)} fill="#9AEAD4">SALES THAT YEAR</text><text x={0} y={52} textAnchor="middle" style={BB(86)} fill={C.gold}>$200M</text></Board>
          </g>
          {Array.from({ length: Math.round(lerp(1, 6, big)) }, (_, k) => <Cast key={k} who={k % 2 ? 'bbPacker' : 'ikWorker'} pose={act(f, [[q.s46, 'carry', 'smiling'], [q.s47 + k * 5, 'push', 'smiling']])} at={P(lerp(500, 180 + k * 230, big), FL + 60 + (k % 2) * 20, lerp(0.9, 0.62, big))} f={f} seed={k + 1} flip={k % 2 === 1} />)}
          <Cast who="bbDubin" pose={act(f, [[q.s46, 'present', 'smiling'], [q.four, 'point', 'smiling'], [q.s47, 'shock', 'shocked'], [q.members, 'celebrate', 'smiling']])} at={P(1180, FL + 70, 0.86)} f={f} flip />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # a $200M coin mountain splits into 3.2M slices → one member's slice: $62/YEAR → $5/MONTH
        const sp = on(f, q.shared, 24)
        const one = on(f, q.sixtytwo, 14)
        return <g>
          <rect width={W} height={H} fill="#FFF4DC" />
          {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${k * 160} 0 V${H}`} stroke="#FFE8C0" strokeWidth={40} />)}
          {/* the mountain */}
          <g opacity={1 - sp}><path d="M560 900 L960 300 L1360 900 Z" fill={C.gold} stroke={INK} strokeWidth={8} />{Array.from({ length: 30 }, (_, k) => <Coin key={k} x={700 + rr(k) * 520} y={860 - rr(k + 3) * 400 * (1 - Math.abs(rr(k) - 0.5))} s={1.2} />)}<PriceTag x={960} y={240} text="$200M" s={1} /></g>
          {/* split into a field of tiny slices */}
          {sp > 0 && Array.from({ length: 160 }, (_, k) => { const x = 100 + (k % 20) * 88, y = 380 + Math.floor(k / 20) * 70; return <g key={k} opacity={sp * (1 - one * (k === 69 ? 0 : 0.7))}><Coin x={lerp(960, x, sp)} y={lerp(600, y, sp)} s={0.55} /><Mini x={lerp(960, x, sp) + 22} y={lerp(600, y, sp) + 8} s={0.42} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} /></g> })}
          <Board x={960} y={160} w={620} h={90} c={C.navy} o={sp * (1 - one)}><text x={0} y={30} textAnchor="middle" style={BB(70)} fill="#FFFFFF">÷ 3.2M MEMBERS</text></Board>
          {/* one member's slice, zoomed */}
          <g transform={`translate(960 560) scale(${one})`} opacity={one}>
            <circle r={300} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
            <CoinStack x={-90} y={80} n={lerp(0, 8, on(f, q.sixtytwo, 20))} s={1.6} />
            <text x={110} y={-30} textAnchor="middle" style={BB(110)} fill={INK}>{f < q.s49 ? '$62' : '$5'}</text>
            <text x={110} y={60} textAnchor="middle" style={BB(56)} fill={C.gold2}>{f < q.s49 ? 'PER YEAR' : 'PER MONTH'}</text>
          </g>
          <Cast who="hero" pose={act(f, [[q.s48, 'explain', 'thinking'], [q.split, 'measure', 'thinking'], [q.sixtytwo, 'point', 'smiling'], [q.five, 'countOne', 'smiling']])} at={P(1720, FL + 80, 0.82)} f={f} flip />
        </g>
      })()}
      {shot === 'stadium' && (() => {
        // # your corkboard of ten cards → a stadium of 3.2 million (same $5 idea)
        const grow = on(f, q.three50, 30)
        return <g>
          <Grad id="sd-sky" top="#1E3A7A" bottom="#5A8AD8" />
          <g opacity={grow}>
            {Array.from({ length: 9 }, (_, r) => <path key={r} d={`M${-100 + r * 40} ${300 + r * 70} Q960 ${220 + r * 70} ${2020 - r * 40} ${300 + r * 70}`} fill="none" stroke={MINI_C[r % 8]} strokeWidth={60} opacity={0.8} />)}
            {Array.from({ length: 220 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={300 + rr(k + 2) * 600} r={9} fill={MINI_SKIN[k % 5]} stroke={INK} strokeWidth={2} />)}
            <ellipse cx={960} cy={1000} rx={700} ry={140} fill="#56B870" stroke={INK} strokeWidth={6} />
            <Board x={960} y={150} w={560} h={110} c="#1E2230"><text x={0} y={36} textAnchor="middle" style={BB(100)} fill={C.gold}>3.2M × $5</text></Board>
          </g>
          {/* the corkboard of ten shrinking away */}
          <g transform={`translate(960 560) scale(${1 - 0.8 * grow})`} opacity={1 - grow * 0.9}>
            <rect x={-300} y={-200} width={600} height={400} rx={12} fill="#D8A868" stroke={INK} strokeWidth={8} />
            {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${-220 + (k % 5) * 110} ${-80 + Math.floor(k / 5) * 160})`}><rect x={-40} y={-50} width={80} height={100} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-14} r={18} fill={MINI_SKIN[k % 5]} stroke={INK} strokeWidth={3} /></g>)}
            <PriceTag x={0} y={-260} text="$5/MO" c={C.green} ink="#FFFFFF" s={0.9} o={on(f, q.remember, 8)} />
          </g>
          <Cast who="hero" pose={act(f, [[q.s50, 'think', 'thinking'], [q.exactly, 'point', 'smiling'], [q.three50, 'shock', 'shocked'], [q.ten, 'celebrate', 'smiling']])} at={P(1700, 1060, 0.82)} f={f} flip />
        </g>
      })()}
      {shot === 'hammock' && (() => {
        // # you nap in a hammock between two palms while the calendar flips month after month and coins keep landing
        const mi = Math.floor(span(f, q.every51, q.anything + 20) * 6)
        return <g>
          <Grad id="hm-sky" top="#7AC8FF" bottom="#FFE8C0" />
          <circle cx={1600} cy={180} r={80} fill={C.sun} stroke={INK} strokeWidth={5} />
          <path d={`M0 820 Q960 760 ${W} 820 V${H} H0 Z`} fill="#F4DCA8" />
          <path d={`M0 760 Q480 720 960 760 T${W} 760 V830 H0 Z`} fill="#5AC8E8" opacity={0.7} />
          {[400, 1300].map((x) => <g key={x}><path d={`M${x} 900 Q${x - 20} 600 ${x + 10} 360`} stroke="#8A5A3A" strokeWidth={30} fill="none" />{[-150, -90, -30, 30, 90].map((a, k) => <path key={k} d={`M${x + 10} 360 q${Math.cos((a * Math.PI) / 180) * 90} ${Math.sin((a * Math.PI) / 180) * 60 - 10} ${Math.cos((a * Math.PI) / 180) * 170} ${Math.sin((a * Math.PI) / 180) * 120 + 30}`} stroke="#3EA25A" strokeWidth={28} fill="none" strokeLinecap="round" />)}</g>)}
          <path d="M410 560 Q850 760 1300 560" fill="none" stroke={C.coral} strokeWidth={60} />
          <Cast who="hero" pose={act(f, [[q.s51, 'relax', 'smiling'], [q.paid51, 'relax', 'smiling']])} at={P(850, 720, 0.7)} f={f} shadow={false} />
          <Calendar x={1660} y={520} top="MONTH" big={`${mi + 1}`} c={C.red} />
          {[0, 1, 2].map((k) => { const t = ((f - q.every51) / 28 + k / 3) % 1; return f > q.every51 && <Coin key={k} x={850 + (k - 1) * 60} y={-40 + t * 700} s={1} /> })}
          <CoinStack x={1100} y={800} n={lerp(0, 16, span(f, q.every51, q.anything + 20))} />
          <g opacity={on(f, q.selling, 8)} transform="translate(560 240) rotate(-6)"><rect x={-170} y={-50} width={340} height={100} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text x={0} y={18} textAnchor="middle" style={BB(50)} fill={INK}>NO SALES PITCH</text></g>
        </g>
      })()}
      {shot === 'living' && (() => {
        // # your living room: phone, streaming and cloud bills clip onto the fridge, each with a little monthly tick
        const items = [['PHONE', q.phone, C.blue], ['STREAMING', q.streaming, C.red], ['CLOUD', q.cloud, C.teal]] as [string, number, string][]
        return <g>
          <rect width={W} height={H} fill="#F4E8FF" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#ECDCF8" strokeWidth={30} />)}
          <Window id="lv-w" x={120} y={150} w={420} h={340} />
          <rect x={700} y={240} width={520} height={300} rx={14} fill="#22262E" stroke={INK} strokeWidth={8} />
          <rect x={716} y={256} width={488} height={268} rx={6} fill={on(f, q.streaming, 6) > 0.5 ? '#FF7A7A' : '#3A4050'} />
          {on(f, q.streaming, 6) > 0.5 && <path d="M930 340 L1000 390 L930 440 Z" fill="#FFFFFF" />}
          <rect x={660} y={540} width={600} height={30} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} />
          {/* fridge with bills */}
          <rect x={1400} y={200} width={340} height={740} rx={20} fill="#F4F8FC" stroke={INK} strokeWidth={6} /><path d="M1400 470 H1740" stroke={INK} strokeWidth={5} /><rect x={1420} y={300} width={16} height={120} rx={6} fill="#C8CCD8" />
          {items.map(([t, at, col], k) => <g key={t} transform={`translate(1570 ${300 + k * 200}) rotate(${(k - 1) * 5}) scale(${pop(f, at)})`} opacity={on(f, at, 6)}>
            <rect x={-130} y={-70} width={260} height={140} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-130} y={-70} width={260} height={40} rx={10} fill={col} stroke={INK} strokeWidth={5} />
            <text x={0} y={-40} textAnchor="middle" style={BB(32)} fill="#FFFFFF">{t}</text><text x={0} y={40} textAnchor="middle" style={BB(50)} fill={INK}>EVERY MONTH</text>
            <circle cx={0} cy={-80} r={14} fill={C.red} stroke={INK} strokeWidth={4} />
          </g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A0D8" />
          <rect x={160} y={720} width={480} height={160} rx={30} fill={C.coral} stroke={INK} strokeWidth={6} /><rect x={140} y={640} width={520} height={110} rx={30} fill="#FF9A7A" stroke={INK} strokeWidth={6} />
          <Cast who="hero" pose={act(f, [[q.s52, 'sit', 'neutral'], [q.phone, 'sit', 'thinking']])} at={P(400, 870, 0.82)} f={f} shadow={false} />
          <Phone x={600} y={560} s={0.8} r={8 * Math.sin(f / 3) * (f > q.phone && f < q.phone + 20 ? 1 : 0)}><rect x={-26} y={-20} width={52} height={20} rx={4} fill={C.blue} /><text x={0} y={-5} textAnchor="middle" style={BB(14)} fill="#FFFFFF">BILL PAID</text></Phone>
          <g opacity={on(f, q.cloud, 8)}><ellipse cx={1080} cy={130} rx={140} ry={60} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><ellipse cx={1010} cy={110} rx={70} ry={50} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M1060 140 V90 M1040 108 L1060 88 L1080 108" stroke={C.teal} strokeWidth={8} fill="none" /></g>
          <Plant x={1850} y={FL} s={1} f={f} at={q.s52} />
        </g>
      })()}
      <WGrade id="sb" tint="#FFC27A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s46 - 4} /><Flash f={f} at={q.s48 - 4} /><Flash f={f} at={q.s50 - 4} /><Flash f={f} at={q.s51 - 4} /><Flash f={f} at={q.s52 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-spanx3 (s53–s55)
const KX = {
  s53: 's53', sell: 's53:sell', subscription: 's53:subscription', sales: 's53:sales', grew: 's53:grew', fast: 's53:fast',
  s54: 's54', fourteen: 's54:fourteen', forbes: 's54:forbes', estimated: 's54:estimated', two: 's54:two', fifty: 's54:fifty', year: 's54:year',
  s55: 's55', three: 's55:three', steps: 's55:steps', problem: 's55:problem', feel: 's55:feel', cheap: 's55:cheap', reach: 's55:reach', millions: 's55:millions', customers: 's55:customers', keep: 's55:keep', paying: 's55:paying',
}
const Spanx3: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KX)
  const shot = cut(f, [[0, 'boutique'], [q.s54 - 4, 'newsstand'], [q.s55 - 4, 'steps']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'boutique' && (() => {
        const chart = span(f, q.sales, q.fast + 30)
        return <g>
          <rect width={W} height={H} fill="#FFF0F0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FFE0E0" strokeWidth={30} />)}
          <rect x={200} y={120} width={700} height={70} rx={10} fill={C.red} stroke={INK} strokeWidth={5} /><text x={550} y={174} textAnchor="middle" style={BB(56, 4)} fill="#FFFFFF">SPANX</text>
          {[0, 1, 2].map((r) => <g key={r}><rect x={200} y={360 + r * 160} width={700} height={16} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={220 + k * 112} y={290 + r * 160} width={90} height={70} rx={6} fill={C.red} stroke={INK} strokeWidth={3} />)}</g>)}
          {/* the till: one sale at a time (no subscription card) */}
          <g transform="translate(560 860)"><rect x={-160} y={-80} width={320} height={80} rx={10} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={-60} y={-160} width={120} height={80} rx={8} fill="#3A3E4C" stroke={INK} strokeWidth={5} /><rect x={-46} y={-148} width={92} height={36} fill="#9AEAD4" /></g>
          <g opacity={on(f, q.subscription, 8)} transform="translate(560 560)"><rect x={-130} y={-60} width={260} height={120} rx={14} fill={C.blue} stroke={INK} strokeWidth={5} /><text x={0} y={12} textAnchor="middle" style={BB(40)} fill="#FFFFFF">SUBSCRIPTION</text><path d="M-120 -50 L120 50 M120 -50 L-120 50" stroke={C.red} strokeWidth={14} strokeLinecap="round" /></g>
          {/* a big wall chart climbing */}
          <Board x={1420} y={460} w={640} h={460} c={C.paper}>
            <path d="M-280 180 H280 M-280 180 V-200" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 8 }, (_, k) => { const h = (40 + k * k * 4.6) * clamp01(chart * 8 - k); return <rect key={k} x={-260 + k * 66} y={180 - h} width={50} height={h} rx={4} fill={C.red} stroke={INK} strokeWidth={3} /> })}
            <text x={0} y={-160} textAnchor="middle" style={BB(46)} fill={INK}>SALES</text>
          </Board>
          <Cast who="bbSara" pose={act(f, [[q.s53, 'present', 'smiling'], [q.subscription, 'crossNoA', 'neutral', 'crossNoB', 12], [q.sales, 'point', 'smiling'], [q.fast, 'celebrate', 'smiling']])} at={P(1020, FL + 60, 0.9)} f={f} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#E8C8C8" />
          {[0, 1, 2].map((k) => <Cast key={k} who={['plMum', 'blFriendA', 'emB'][k]} pose={act(f, [[q.s53, 'hold', 'smiling']])} at={P(220 + k * 130, FL + 100, 0.7)} f={f} seed={k + 3} />)}
        </g>
      })()}
      {shot === 'newsstand' && (() => {
        // # a city newsstand: the FORBES 2014 issue slides to the front, $250M+ / YEAR
        const s = on(f, q.forbes, 14)
        return <g>
          <Grad id="ns-sky" top="#86CCFF" bottom="#E8F4FF" />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={160 + rr(k) * 160} width={160} height={800} fill={['#E8C8A8', '#C8D8F0', '#D8E8C8'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <rect x={360} y={260} width={1200} height={680} fill="#2E5A4A" stroke={INK} strokeWidth={6} />
          <path d="M330 260 L360 180 H1560 L1590 260 Z" fill={C.sun} stroke={INK} strokeWidth={5} /><text x={960} y={240} textAnchor="middle" style={BB(50)} fill={INK}>NEWS</text>
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={400 + (k % 6) * 190} y={300 + Math.floor(k / 6) * 260} width={160} height={210} rx={6} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={4} />)}
          <g transform={`translate(960 ${lerp(1300, 560, s)}) scale(${lerp(0.8, 1.25, s)}) rotate(${-4 * s})`}>
            <rect x={-200} y={-260} width={400} height={520} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
            <text x={0} y={-180} textAnchor="middle" style={{ font: '700 92px "Georgia", serif' }} fill={C.red}>Forbes</text>
            <text x={0} y={-110} textAnchor="middle" style={BB(40)} fill={INK}>2014</text>
            <g transform="translate(0 60)"><Cast who="bbSara" pose={act(f, [[q.s54, 'confident', 'smiling']])} at={P(0, 120, 0.4)} f={f} shadow={false} /></g>
            <rect x={-180} y={140} width={360} height={90} rx={10} fill={C.gold} stroke={INK} strokeWidth={5} opacity={on(f, q.two, 8)} />
            <text x={0} y={204} textAnchor="middle" style={BB(60)} fill={INK} opacity={on(f, q.two, 8)}>$250M+ / YEAR</text>
          </g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <Cast who="plDad" pose={act(f, [[q.s54, 'read', 'thinking'], [q.estimated, 'point', 'smiling'], [q.year, 'thumbsUp', 'smiling']])} at={P(1700, FL + 100, 0.85)} f={f} flip />
        </g>
      })()}
      {shot === 'steps' && (() => {
        // # the three steps light up with their pictures: trousers (a felt problem), megaphone (cheap reach), coin loop
        const lit = [on(f, q.problem, 8), on(f, q.cheap, 8), on(f, q.customers, 8)]
        return <g>
          <Grad id="s3-sky" top="#7AC4FF" bottom="#D8F0FF" />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={360 - rr(k + 4) * 160} width={150} height={700} fill={['#E8C8A8', '#D8B8E8', '#B8D8E8'][k % 3]} stroke={INK} strokeOpacity={0.35} strokeWidth={3} />)}
          <rect x={0} y={900} width={W} height={H - 900} fill="#E8DCC4" />
          {[0, 1, 2].map((k) => {
            const x = 420 + k * 360, top = 900 - (k + 1) * 170
            return <g key={k}>
              <rect x={x} y={top} width={362} height={900 - top} fill={lit[k] > 0.5 ? '#FFE08A' : '#E8D4B0'} stroke={INK} strokeWidth={6} />
              <rect x={x} y={top} width={362} height={24} fill={lit[k] > 0.5 ? C.gold : '#F4E8D0'} stroke={INK} strokeWidth={5} />
              <circle cx={x + 60} cy={top + 80} r={40} fill={C.blue} stroke={INK} strokeWidth={5} /><text x={x + 60} y={top + 98} textAnchor="middle" style={BB(56)} fill="#FFFFFF">{k + 1}</text>
              <g transform={`translate(${x + 230} ${top - 70}) scale(${pop(f, [q.problem, q.cheap, q.customers][k])})`}>
                {k === 0 && <g><path d="M-40 -60 h80 l10 120 h-36 l-14 -90 l-14 90 h-36 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /></g>}
                {k === 1 && <g transform="scale(0.5) translate(-80 0)"><path d="M0 -30 L180 -110 V110 L0 30 Z" fill={C.coral} stroke={INK} strokeWidth={8} /><ellipse cx={180} cy={0} rx={26} ry={110} fill="#E8584A" stroke={INK} strokeWidth={8} /></g>}
                {k === 2 && <g><path d="M-50 0 A50 50 0 1 1 0 50" fill="none" stroke={C.green} strokeWidth={12} /><path d="M-8 36 L4 52 L-14 62" fill="none" stroke={C.green} strokeWidth={10} /><Coin x={0} y={0} s={1} /></g>}
              </g>
              {lit[k] > 0 && <Glow id={`s3g${k}`} x={x + 180} y={top} r={220} o={0.5 * lit[k]} />}
            </g>
          })}
          <Cast who="bbSara" pose={act(f, [[q.s55, 'countA', 'smiling'], [q.problem, 'point', 'smiling'], [q.cheap, 'point', 'smiling'], [q.customers, 'present', 'smiling'], [q.paying, 'thumbsUp', 'smiling']])} at={P(220, 1010, 0.86)} f={f} />
          <Burst f={f} at={q.paying} x={1300} y={300} r={140} />
        </g>
      })()}
      <WGrade id="x3" tint="#FFC27A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s54 - 4} /><Flash f={f} at={q.s55 - 4} />
    </g>
  )
}

export const BW_MONEY = [
  makePiece('bw-costs', 'Alive redraw, s36–s42: a street where a door-knocker sells one house at a time, then ONE giant sky screen lights every window at once; YOUR SHOP with an ADS gate — $10 from your cash box per customer, they pay $5 once and walk out the EXIT, the red ledger and the speeding queue as your cash shrinks; the customer who STAYS: month cards M1, M2 PAY BACK the AD COST −$10 hole, from M3 green coins stack COMING IN; two customers, same −$10 ad: one is GONE through the door, one comes back round a green arrow with a growing stack', {
    mood: 'light', Component: Costs, beats: Object.values(KC), sfx: [['s36:reached', 'swish', 0.06], ['s41:cover', 'pop', 0.05]] }),
  makePiece('bw-subs', 'Alive redraw, s43–s52: STEP 3 drops in front of a member\'s house where a DSC razor box lands every month (JAN → JUL) and a MEMBER $1/MO card, coins landing in your hand with no sales pitch; 2012 small stock room ($4M) grows into a 2016 warehouse to the horizon (3.2M MEMBERS, $200M); a $200M coin mountain splits ÷ 3.2M into tiny slices, one slice zooms in: $62 PER YEAR → $5 PER MONTH; your corkboard of ten shrinks as a stadium of 3.2M × $5 fills; you nap in a hammock while the months flip and coins land (NO SALES PITCH); your living room where PHONE / STREAMING / CLOUD bills clip on the fridge EVERY MONTH', {
    mood: 'light', Component: Subs, beats: Object.values(KB), sfx: [['s43:three', 'pop', 0.07], ['s48:shared', 'swish', 0.06]] }),
  makePiece('bw-spanx3', 'Alive redraw, s53–s55: Sara\'s red boutique — SUBSCRIPTION crossed out at the till while the wall SALES chart climbs; a city newsstand where the FORBES 2014 issue slides out with $250M+ / YEAR; the three steps light up one by one with their pictures (white trousers, a megaphone, a coin loop)', {
    mood: 'light', Component: Spanx3, beats: Object.values(KX), sfx: [['s54:forbes', 'pop', 0.05], ['s55:paying', 'swish', 0.05]] }),
]
