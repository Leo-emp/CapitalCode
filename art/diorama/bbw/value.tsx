// ============================================================
// BBW — s56–s80: the puzzle, step four (the multiplier), Spanx's billion, both ways (16:9, alive).
// bw-puzzle (s56–s59): a giant jigsaw on a table in a glass HQ lobby — DSC 2016 $200M; a boardroom where the
//   UNILEVER exec hands Dubin a $1B cheque; you on a seesaw of $200M vs $1B; a hidden library door "4" swings open.
// bw-orchard (s60–s66): the business as an apple orchard: a buyer ignores this year's crate and looks down the
//   row of future harvests; the harvest pays the product, staff and ads, the GOLD crate left is profit; the tree grows
//   year by year; the buyer pays a wagon of cash up front; $1M/yr tree, $18M = 18 crates in a row; the stock-exchange
//   floor board: S&P 500 · 17.7× NEXT YEAR'S PROFIT.
// bw-multi (s67–s72): THE MULTIPLIER — a brass machine: $56.5M of profit goes in, a $1B price tag comes out; a growth
//   booster pushes the dial higher; DSC bars 4M → 200M (×50); five $200M stacks = the $1B Unilever cheque (a bet).
// bw-spanxwin (s73–s77): a magazine cover 2012 youngest self-made female billionaire (crown); 2021 Blackstone
//   valuation board $1.2B; the tiny $5,000 jar next to a tower 240,000× its size; scissors crossed out → an orchard
//   of customers coming back.
// bw-falls (s78–s80): the dial spins back from ×18 to ×9, the price board drops $18M → $9M, half the cash bags blow away
//   while the same tree keeps the same crate.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, IN, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, PriceTag, Board, Plant, Lamp, Pool, Planks, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from './kit'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ shared props
export const AppleTree: React.FC<{ x: number; y: number; s?: number; apples?: number; sw?: number }> = ({ x, y, s = 1, apples = 10, sw = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-24 0 Q-30 -120 -10 -200 H14 Q30 -120 24 0 Z" fill="#8A5A3A" stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${sw} 0 -200)`}>
      {[[-110, -280, 110], [0, -340, 130], [110, -280, 110], [-60, -200, 90], [70, -210, 90]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k % 2 ? '#4CB86A' : '#3EA25A'} stroke={INK} strokeWidth={6} />)}
      {Array.from({ length: Math.round(apples) }, (_, k) => <circle key={k} cx={-150 + rr(k) * 300} cy={-380 + rr(k + 7) * 220} r={16} fill={C.red} stroke={INK} strokeWidth={4} />)}
    </g>
  </g>
)
export const Crate: React.FC<{ x: number; y: number; s?: number; gold?: boolean; o?: number; label?: string }> = ({ x, y, s = 1, gold, o = 1, label }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[-40, -10, 20, 50].map((ax, k) => <circle key={k} cx={ax - 5} cy={-66 - (k % 2) * 10} r={22} fill={gold ? C.gold : C.red} stroke={INK} strokeWidth={4} />)}
    <rect x={-70} y={-60} width={140} height={60} fill={gold ? '#F4D070' : C.wood} stroke={INK} strokeWidth={5} />
    <path d="M-70 -30 H70" stroke={INK} strokeWidth={4} />
    {label && <text x={0} y={-12} textAnchor="middle" style={BB(26)} fill={INK}>{label}</text>}
  </g>
)
export const CashBag: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number }> = ({ x, y, s = 1, o = 1, r = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-50 0 Q-70 -70 -24 -96 L-34 -120 H34 L24 -96 Q70 -70 50 0 Z" fill="#C8A86A" stroke={INK} strokeWidth={5} />
    <path d="M-30 -104 H30" stroke={INK} strokeWidth={6} />
    <text x={0} y={-26} textAnchor="middle" style={BB(48)} fill={C.green2}>$</text>
  </g>
)
// # the multiplier machine: a brass box with a dial (×n), an input chute and an output slot
export const Machine: React.FC<{ x: number; y: number; s?: number; mult: number; glow?: number; f: number; run?: number }> = ({ x, y, s = 1, mult, glow = 0, f, run = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-250} r={330} fill="#FFF0A0" opacity={0.35 * glow} />}
    <rect x={-260} y={-480} width={520} height={480} rx={30} fill={C.gold} stroke={INK} strokeWidth={8} />
    <rect x={-230} y={-450} width={460} height={60} rx={14} fill={C.gold2} stroke={INK} strokeWidth={5} />
    <text x={0} y={-406} textAnchor="middle" style={BB(46, 3)} fill={INK}>THE MULTIPLIER</text>
    <circle cx={0} cy={-250} r={120} fill={C.paper} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 11 }, (_, k) => { const a = (-210 + k * 24) * Math.PI / 180; return <path key={k} d={`M${Math.cos(a) * 96} ${-250 + Math.sin(a) * 96} L${Math.cos(a) * 112} ${-250 + Math.sin(a) * 112}`} stroke={INK} strokeWidth={5} /> })}
    <g transform={`rotate(${-120 + (mult / 25) * 240} 0 -250)`}><path d="M0 -250 L0 -350" stroke={C.red} strokeWidth={10} strokeLinecap="round" /></g>
    <circle cx={0} cy={-250} r={16} fill={INK} />
    <text x={0} y={-170} textAnchor="middle" style={BB(56)} fill={INK}>×{mult.toFixed(mult < 10 && mult % 1 ? 1 : mult % 1 ? 1 : 0)}</text>
    {/* gears */}
    {[[-190, -140, 40], [190, -150, 50]].map(([gx, gy, r], k) => <g key={k} transform={`rotate(${f * 4 * run * (k ? -1 : 1)} ${gx} ${gy})`}>{Array.from({ length: 8 }, (_, t) => <rect key={t} x={gx - 10} y={gy - r - 14} width={20} height={28} fill={C.gold2} stroke={INK} strokeWidth={3} transform={`rotate(${t * 45} ${gx} ${gy})`} />)}<circle cx={gx} cy={gy} r={r} fill={C.gold2} stroke={INK} strokeWidth={5} /><circle cx={gx} cy={gy} r={r / 3} fill={INK} /></g>)}
    {/* input chute (left) + output slot (right) */}
    <path d="M-260 -360 L-380 -420 V-300 L-260 -300 Z" fill={C.gold2} stroke={INK} strokeWidth={6} />
    <rect x={250} y={-120} width={110} height={90} rx={10} fill="#3A2A20" stroke={INK} strokeWidth={6} />
    {[-200, 200].map((lx) => <rect key={lx} x={lx - 30} y={0} width={60} height={30} rx={8} fill={INK} />)}
  </g>
)

// ------------------------------------------------------------ bw-puzzle (s56–s59)
const KP = {
  s56: 's56', puzzle: 's56:puzzle', sixteen: 's56:sixteen', dollar: 's56:dollar', expected: 's56:expected', two: 's56:two', hundred: 's56:hundred', sales: 's56:sales',
  s57: 's57', same: 's57:same', unilever: 's57:unilever', bought: 's57:bought', reported: 's57:reported', billion: 's57:billion',
  s58: 's58', why: 's58:why', anyone: 's58:anyone', pay: 's58:pay', billion58: 's58:billion', sells: 's58:sells', year: 's58:year',
  s59: 's59', step: 's59:step', four: 's59:four', most: 's59:most', never: 's59:never', hear: 's59:hear',
}
const Puzzle: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'lobby'], [q.s57 - 4, 'boardroom'], [q.s58 - 4, 'seesaw'], [q.s59 - 4, 'library']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'lobby' && (() => {
        // # a giant jigsaw on a table: pieces fly in; the last piece is missing ("the puzzle")
        const nP = Math.floor(lerp(0, 11, span(f, q.puzzle, q.sales)))
        return <g>
          <rect width={W} height={H} fill="#E4EEF8" />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 340 + 40} y={60} width={300} height={560} fill="#CDEBFF" stroke={INK} strokeWidth={5} />)}
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 340 + 190} 60 V620`} stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />)}
          <rect x={0} y={620} width={W} height={H - 620} fill="#D8E0EA" />
          <rect x={360} y={660} width={1200} height={50} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />
          <rect x={420} y={710} width={30} height={260} fill={C.wood2} /><rect x={1470} y={710} width={30} height={260} fill={C.wood2} />
          {/* jigsaw pieces on the table (3×4, last missing) */}
          {Array.from({ length: 12 }, (_, k) => { const x = 620 + (k % 4) * 170, y = 300 + Math.floor(k / 4) * 120, show = k < nP; const t = on(f, q.puzzle + k * 6, 10); return show && <g key={k} transform={`translate(${lerp(x + (rr(k) - 0.5) * 900, x, t)} ${lerp(y - 500, y, t)})`}><path d="M0 0 H70 q10 -24 30 0 H170 V50 q-24 10 0 30 V120 H0 Z" fill={['#5AA0E8', C.coral, C.sun, C.mint][k % 4]} stroke={INK} strokeWidth={4} /></g> })}
          <g opacity={on(f, q.puzzle + 40, 8)}><rect x={1130} y={540} width={170} height={120} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="14 10" /><text x={1215} y={620} textAnchor="middle" style={BB(80)} fill={C.red}>?</text></g>
          <Board x={960} y={180} w={560} h={150} c="#1E2230" o={on(f, q.dollar, 8)}><text x={0} y={-24} textAnchor="middle" style={BB(42)} fill="#9AEAD4">DOLLAR SHAVE CLUB · 2016</text><text x={0} y={50} textAnchor="middle" style={BB(80)} fill={C.gold}>$200M SALES</text></Board>
          <Cast who="ubFriendA" pose={act(f, [[q.s56, 'scratchHead', 'thinking'], [q.puzzle, 'think', 'thinking'], [q.sales, 'point', 'thinking']])} at={P(220, FL + 80, 0.88)} f={f} />
        </g>
      })()}
      {shot === 'boardroom' && (() => {
        // # a skyscraper boardroom: the UNILEVER exec slides a $1B cheque to Dubin, handshake
        const slide = on(f, q.bought, 20)
        return <g>
          <Grad id="pb-sky" top="#5A8AD8" bottom="#C8E0FF" />
          {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 220} y={200 + rr(k) * 200} width={180} height={700} fill="#A8C0E8" stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 400 - 10} y={0} width={30} height={H} fill="#3A4A6A" />)}
          <rect x={0} y={0} width={W} height={40} fill="#3A4A6A" />
          <Board x={960} y={130} w={480} h={80} c={C.blue} o={on(f, q.unilever, 8)}><text x={0} y={28} textAnchor="middle" style={BB(70, 6)} fill="#FFFFFF">UNILEVER</text></Board>
          <Calendar x={1700} y={260} top="YEAR" big="2016" c={C.blue} s={0.9} />
          <path d="M260 720 L1660 720 L1760 820 L160 820 Z" fill="#5A3A2A" stroke={INK} strokeWidth={6} />
          <g transform={`translate(${lerp(1300, 820, slide)} 740) rotate(-4)`} opacity={on(f, q.bought - 8, 6)}>
            <rect x={-200} y={-50} width={400} height={100} rx={8} fill="#E8F8E8" stroke={INK} strokeWidth={5} />
            <text x={-170} y={-16} style={BB(24)} fill={INK}>PAY TO: DOLLAR SHAVE CLUB</text>
            <text x={170} y={36} textAnchor="end" style={BB(56)} fill={C.green2}>$1,000,000,000</text>
          </g>
          <Burst f={f} at={q.billion} x={820} y={720} r={200} n={8} />
          <Cast who="bbDubin" pose={act(f, [[q.s57, 'idle', 'smiling'], [q.bought, 'handshake', 'smiling'], [q.billion, 'celebrate', 'smiling']])} at={P(560, FL + 100, 0.92)} f={f} />
          <Cast who="plBiz" pose={act(f, [[q.s57, 'confident', 'smiling'], [q.bought, 'handshake', 'smiling']])} at={P(1360, FL + 100, 0.92)} f={f} flip seed={4} />
        </g>
      })()}
      {shot === 'seesaw' && (() => {
        // # a playground seesaw: $200M a year on one side, a $1B price on the other — why would anyone?
        const tilt = lerp(0, 12, on(f, q.billion58, 14))
        return <g>
          <Grad id="ps-sky" top="#86CCFF" bottom="#E4F4FF" />
          {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={60 + k * 340} y={560} width={24} height={260} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><circle cx={72 + k * 340} cy={520} r={110} fill={k % 2 ? '#4CB86A' : '#3EA25A'} stroke={INK} strokeWidth={5} /></g>)}
          <rect x={0} y={800} width={W} height={H - 800} fill="#8ED27A" />
          <g transform="translate(960 820)">
            <path d="M-60 0 L0 -150 L60 0 Z" fill={C.coral} stroke={INK} strokeWidth={6} />
            <g transform={`rotate(${tilt} 0 -150)`}>
              <rect x={-620} y={-170} width={1240} height={40} rx={14} fill={C.wood} stroke={INK} strokeWidth={6} />
              <g transform="translate(-480 -170)"><CoinStack x={-40} y={0} n={7} s={1.4} /><CoinStack x={40} y={0} n={5} s={1.4} /><PriceTag x={0} y={-160} text="$200M / YR" c={C.mint} s={0.8} o={on(f, q.sells, 8)} /></g>
              <g transform="translate(480 -170)"><rect x={-110} y={-260} width={220} height={260} fill={C.gold} stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <rect key={k} x={-80} y={-230 + k * 76} width={160} height={40} fill="#FFF6C8" stroke={INK} strokeWidth={3} />)}<PriceTag x={0} y={-320} text="$1B PRICE" c={C.gold} s={0.8} o={on(f, q.pay, 8)} /></g>
            </g>
          </g>
          <Cast who="blFriendB" pose={act(f, [[q.s58, 'shrug', 'thinking'], [q.anyone, 'scratchHead', 'thinking'], [q.billion58, 'shock', 'shocked'], [q.sells, 'shrug', 'worried']])} at={P(960, 1040, 0.85)} f={f} />
        </g>
      })()}
      {shot === 'library' && (() => {
        // # a quiet library; a bookcase swings open to a glowing door "4"; people walk past with headphones on
        const open = on(f, q.four, 18)
        return <g>
          <rect width={W} height={H} fill="#5A3A2A" />
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${k * 330 - 20} 0)`}>{Array.from({ length: 6 }, (_, r) => <g key={r}><rect x={20} y={80 + r * 140} width={300} height={16} fill={C.wood2} stroke={INK} strokeWidth={3} />{Array.from({ length: 10 }, (_, b) => <rect key={b} x={26 + b * 29} y={80 + r * 140 - 100 + (b % 3) * 8} width={26} height={100 - (b % 3) * 8} fill={MINI_C[(b + r + k) % 8]} stroke={INK} strokeWidth={2} />)}</g>)}</g>)}
          {/* the secret door */}
          <g transform="translate(960 900)">
            <rect x={-200} y={-640} width={400} height={640} fill="#FFF0B0" />
            <Glow id="lib-g" x={0} y={-320} r={500} o={0.8 * open} />
            <g transform={`translate(-200 0) scale(${1 - 0.9 * open} 1) translate(200 0)`}><rect x={-200} y={-640} width={400} height={640} fill={C.wood} stroke={INK} strokeWidth={6} />{Array.from({ length: 4 }, (_, r) => <rect key={r} x={-190} y={-620 + r * 160} width={380} height={14} fill={C.wood2} />)}</g>
            <g opacity={open}><circle cx={0} cy={-340} r={110} fill={C.blue} stroke={INK} strokeWidth={8} /><text x={0} y={-300} textAnchor="middle" style={BB(150)} fill="#FFFFFF">4</text><text x={0} y={-130} textAnchor="middle" style={BB(60)} fill={INK}>STEP</text></g>
          </g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A2418" />
          {[0, 1, 2].map((k) => <g key={k}><Cast who={['plDad', 'ubFriendA', 'blFriendB'][k]} pose={act(f, [[q.s59, 'walkA', 'neutral', 'walkB', 10]])} at={P(((f - q.s59) * 3 + k * 700) % 2300 - 200, FL + 90, 0.75)} f={f} seed={k + 5} /><path d={`M${((f - q.s59) * 3 + k * 700) % 2300 - 225} ${FL - 260} q25 -30 50 0`} fill="none" stroke={INK} strokeWidth={8} opacity={on(f, q.never, 6)} /></g>)}
          <Cast who="plMum" pose={act(f, [[q.s59, 'point', 'smiling'], [q.four, 'shock', 'shocked'], [q.most, 'present', 'smiling']])} at={P(560, FL + 90, 0.88)} f={f} />
        </g>
      })()}
      <WGrade id="pz" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s57 - 4} /><Flash f={f} at={q.s58 - 4} /><Flash f={f} at={q.s59 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-orchard (s60–s66)
const KH = {
  s60: 's60', buys: 's60:buys', business: 's60:business', paying: 's60:paying', years: 's60:year\'s', sales: 's60:sales', paying2: 's60:paying#2', profit: 's60:profit', years2: 's60:years', come: 's60:come',
  s61: 's61', find: 's61:find', profit61: 's61:profit', money: 's61:money', left: 's61:left', product: 's61:product', staff: 's61:staff', ads: 's61:ads', everything: 's61:everything',
  s62: 's62', guess: 's62:guess', many: 's62:many', years62: 's62:years', keep: 's62:keep', fast: 's62:fast', grow: 's62:grow',
  s63: 's63', pay: 's63:pay', many63: 's63:many', up: 's63:up', front: 's63:front', once: 's63:once',
  s64: 's64', example: 's64:example', makes: 's64:makes', one: 's64:one', profit64: 's64:profit', buyer: 's64:buyer', eighteen: 's64:eighteen', million: 's64:million',
  s65: 's65', eighteen65: 's65:eighteen', years65: 's65:years', one65: 's65:one', go: 's65:go',
  s66: 's66', companies66: 's66:companies', expected66: 's66:expected', madeup: 's66:madeup', right: 's66:right', investors: 's66:investors', biggest: 's66:biggest', sp: 's66:sp', seventeen: 's66:seventeen', times: 's66:times', next: 's66:next', year: 's66:year',
}
const Orchard: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'orchard'], [q.s64 - 4, 'eighteen'], [q.s66 - 4, 'exchange']] as [number, string][])
  const FL = 900
  return (
    <g>
      {shot === 'orchard' && (() => {
        // # one long orchard: this year's crate at the front, a row of future-year crates fading to the horizon
        const grow = on(f, q.grow, 30)
        const futures = on(f, q.years2, 20)
        const costs = [['PRODUCT', q.product], ['STAFF', q.staff], ['ADS', q.ads], ['EVERYTHING ELSE', q.everything]] as [string, number][]
        const wagon = span(f, q.pay, q.once + 30)
        const cam = camAt(f, [[0, 960, 540, 1.0], [q.find, 760, 560, 1.15], [q.s62, 960, 520, 1.0], [q.s63, 1100, 560, 1.06]], 26)
        return <WShot cam={cam}>
          <Grad id="oc-sky" top="#7AC8FF" bottom="#FFF0C8" />
          <circle cx={1680} cy={160} r={70} fill={C.sun} stroke={INK} strokeWidth={5} />
          <path d={`M0 560 Q600 500 1200 540 T${W} 520 V${H} H0 Z`} fill="#9AD87A" />
          <path d={`M0 ${FL} Q960 ${FL - 60} ${W} ${FL} V${H} H0 Z`} fill="#7CC864" />
          {/* far rows of trees */}
          {Array.from({ length: 12 }, (_, k) => <AppleTree key={k} x={1000 + k * 80} y={560} s={0.25} apples={6} />)}
          <AppleTree x={520} y={FL} s={lerp(0.9, 1.15, grow)} apples={lerp(10, 18, grow)} sw={Math.sin(f / 50) * 2 * on(f, q.s60, 20)} />
          {/* this year's crate + the future crates (year 2, 3, …) fading down the path */}
          <Crate x={760} y={FL + 40} s={1.2} label="THIS YEAR" />
          {Array.from({ length: 8 }, (_, k) => <Crate key={k} x={980 + k * 110} y={FL - 10 - k * 22} s={(1 - k * 0.07) * lerp(1, 1.1 + k * 0.03, grow)} o={futures * (1 - k * 0.08)} label={`YR ${k + 2}`} />)}
          {/* the costs take apples away from the harvest; the gold crate left = profit */}
          {costs.map(([t, at], k) => <g key={t} opacity={on(f, at, 8) * (1 - on(f, q.s62, 10))} transform={`translate(${300 + k * 230} ${380 - 30 * on(f, at, 10)})`}><rect x={-100} y={-34} width={200} height={68} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text x={0} y={14} textAnchor="middle" style={BB(t.length > 8 ? 30 : 42)} fill={C.red}>−{t}</text></g>)}
          <g opacity={on(f, q.left, 10) * (1 - on(f, q.s62, 10))}><Crate x={760} y={FL - 80} s={1.3} gold label="PROFIT" /><Burst f={f} at={q.left} x={760} y={FL - 180} r={120} /></g>
          {/* growth arrow over the future crates */}
          <g opacity={on(f, q.fast, 10)}><path d="M980 760 Q1300 640 1760 520" fill="none" stroke={C.green} strokeWidth={14} /><path d="M1730 500 L1770 520 L1740 556" fill="none" stroke={C.green} strokeWidth={14} strokeLinejoin="round" /></g>
          {/* the buyer: ignores this year's crate, looks down the row; then pays a wagon of cash up front */}
          <Cast who="investor" pose={act(f, [[q.s60, 'walkA', 'neutral', 'walkB', 10], [q.paying, 'crossNoA', 'neutral', 'crossNoB', 12], [q.profit, 'lookFar', 'thinking'], [q.s61, 'read', 'thinking'], [q.s62, 'measure', 'thinking'], [q.pay, 'push', 'smiling'], [q.once, 'offer', 'smiling']])}
            at={P(lerp(1700, 1250, on(f, q.s60, 40)) - 260 * wagon, FL + 120, 0.82)} f={f} flip seed={7} />
          <g transform={`translate(${1500 - 260 * wagon} ${FL + 110})`} opacity={on(f, q.pay - 10, 8)}>
            <rect x={-110} y={-120} width={220} height={90} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3, 4].map((k) => <CashBag key={k} x={-80 + k * 40} y={-110 - (k % 2) * 30} s={0.6} />)}
            <circle cx={-70} cy={-20} r={26} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><circle cx={70} cy={-20} r={26} fill="#2A2E3A" stroke={INK} strokeWidth={4} />
          </g>
          <Board x={1500} y={300} w={360} h={70} c={C.navy} o={on(f, q.up, 8)}><text x={0} y={24} textAnchor="middle" style={BB(56)} fill={C.gold}>PAID UP FRONT</text></Board>
          <Cast who="ikWorker" pose={act(f, [[q.s60, 'reachUp', 'smiling'], [q.s61, 'carry', 'smiling']])} at={P(300, FL + 110, 0.78)} f={f} seed={3} />
        </WShot>
      })()}
      {shot === 'eighteen' && (() => {
        // # one tree making $1M of profit a year; the buyer pays $18M — 18 cash bags line up = 18 years in one go
        const n = Math.round(lerp(1, 18, span(f, q.s64 + 6, q.million + 30)))
        const lit = span(f, q.eighteen65, q.go + 10)
        return <g>
          <Grad id="e8-sky" top="#86CCFF" bottom="#FFF4D8" />
          <rect x={0} y={760} width={W} height={H - 760} fill="#8ED27A" />
          <AppleTree x={260} y={800} s={0.9} apples={12} />
          <Crate x={460} y={820} s={1.1} gold label="$1M / YR" o={on(f, q.makes, 8)} />
          {Array.from({ length: n }, (_, k) => <g key={k}><CashBag x={620 + (k % 9) * 140} y={700 + Math.floor(k / 9) * 170} s={0.9} o={pop(f, q.s64 + 6 + k * 2)} />
            {lit > k / 18 && <g transform={`translate(${620 + (k % 9) * 140} ${720 + Math.floor(k / 9) * 170})`}><rect x={-46} y={-16} width={92} height={32} rx={8} fill={C.paper} stroke={INK} strokeWidth={3} /><text y={10} textAnchor="middle" style={BB(24)} fill={INK}>YEAR {k + 1}</text></g>}</g>)}
          <Board x={1100} y={190} w={640} h={140} c="#1E2230" o={on(f, q.buyer, 8)}><text x={0} y={-12} textAnchor="middle" style={BB(44)} fill="#9AEAD4">THE BUYER PAYS</text><text x={0} y={52} textAnchor="middle" style={BB(80)} fill={C.gold}>$18M</text></Board>
          <Cast who="investor" pose={act(f, [[q.s64, 'present', 'smiling'], [q.buyer, 'offer', 'smiling'], [q.s65, 'countA', 'smiling', 'countB', 10], [q.go, 'taDa', 'smiling']])} at={P(1780, 1020, 0.82)} f={f} flip seed={7} />
        </g>
      })()}
      {shot === 'exchange' && (() => {
        // # the stock-exchange floor: traders, ticker ribbon, the big board: S&P 500 · 17.7× next year's profit
        const tick = (f - q.s66) * 4
        return <g>
          <rect width={W} height={H} fill="#1E2440" />
          <rect x={160} y={80} width={1600} height={420} rx={16} fill="#0E1226" stroke="#3A4A7A" strokeWidth={8} />
          <text x={960} y={190} textAnchor="middle" style={BB(70, 4)} fill="#9AEAD4">S&amp;P 500 · AMERICA'S BIGGEST 500</text>
          <text x={960} y={360} textAnchor="middle" style={BB(190)} fill={C.gold} opacity={on(f, q.seventeen, 8)}>17.7×</text>
          <text x={960} y={460} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={on(f, q.next, 8)}>NEXT YEAR'S PROFIT</text>
          <rect x={0} y={540} width={W} height={70} fill="#0E1226" />
          {Array.from({ length: 14 }, (_, k) => <text key={k} x={((k * 260 - tick) % 3640 + 3640) % 3640 - 200} y={590} style={BB(44)} fill={k % 3 ? C.green : C.red}>{['AAPL ▲', 'MSFT ▲', 'NVDA ▲', 'AMZN ▼', 'GOOG ▲', 'META ▲', 'JPM ▼'][k % 7]}</text>)}
          <rect x={0} y={760} width={W} height={H - 760} fill="#3A4060" />
          {Array.from({ length: 6 }, (_, k) => <Cast key={k} who={['trA', 'trB', 'tr2', 'tr3', 'trA', 'trB'][k]} pose={act(f, [[q.s66, k % 2 ? 'phone' : 'type', 'thinking'], [q.investors + k * 4, k % 2 ? 'pointUp' : 'celebrate', 'smiling']])} at={P(180 + k * 310, 1040 + (k % 2) * 20, 0.72)} f={f} flip={k % 2 === 1} seed={k + 1} />)}
          <Calendar x={1780} y={300} top="RIGHT" big="NOW" c={C.red} s={0.8} />
        </g>
      })()}
      <WGrade id="oc" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s64 - 4} /><Flash f={f} at={q.s66 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-multi (s67–s72)
const KM2 = {
  s67: 's67', surprising: 's67:surprising', price: 's67:price', worth: 's67:worth', billion: 's67:billion', need: 's67:need', profit: 's67:profit',
  s68: 's68', needs: 's68:needs', fiftysix: 's68:fiftysix', half: 's68:half', year: 's68:year',
  s69: 's69', multiplier: 's69:multiplier', buyers: 's69:buyers', turn: 's69:turn', one: 's69:one', price69: 's69:price', many: 's69:many', bigger: 's69:bigger',
  s70: 's70', growing: 's70:growing', fast: 's70:fast', priced: 's70:priced', higher: 's70:higher', expect: 's70:expect', next: 's70:next', bigger70: 's70:bigger',
  s71: 's71', dollar: 's71:dollar', grown: 's71:grown', four: 's71:four', two: 's71:two', hundred: 's71:hundred', four2: 's71:four#2', years: 's71:years', fifty: 's71:fifty', bigger71: 's71:bigger',
  s72: 's72', unilever: 's72:unilever', paid: 's72:paid', five: 's72:five', times: 's72:times', sales: 's72:sales', betting: 's72:betting', growth: 's72:growth', going: 's72:going',
}
const Multi: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM2)
  const shot = cut(f, [[0, 'machine'], [q.s71 - 4, 'bars']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'machine' && (() => {
        // # the brass MULTIPLIER in a workshop: $56.5M profit crate in → $1B tag out; a growth booster pushes the dial
        const mult = lerp(lerp(0, 17.7, on(f, q.price, 20)), 24, on(f, q.higher, 24))
        const feed = span(f, q.fiftysix, q.year + 20)
        const out = on(f, q.year + 10, 14)
        const run = on(f, q.fiftysix, 10)
        return <g>
          <rect width={W} height={H} fill="#F4E8D8" />
          {Array.from({ length: 14 }, (_, i) => Array.from({ length: 9 }, (_, j) => <rect key={`${i}-${j}`} x={i * 140 + (j % 2) * 70} y={j * 70} width={140} height={70} fill="none" stroke="#E4D2BA" strokeWidth={4} />))}
          {[300, 960, 1620].map((x) => <g key={x}><Lamp x={x} y={70} len={70} /><Pool id={`mm${x}`} x={x} y={FL} rx={360} ry={70} o={0.3} /></g>)}
          {/* back wall: shelves of crates + a tool pegboard */}
          {[1440, 1720].map((sx) => <g key={sx}><rect x={sx - 120} y={300} width={240} height={14} fill={C.wood2} stroke={INK} strokeWidth={3} /><rect x={sx - 120} y={470} width={240} height={14} fill={C.wood2} stroke={INK} strokeWidth={3} />{[0, 1].map((r) => [0, 1, 2].map((k) => <rect key={`${r}-${k}`} x={sx - 110 + k * 76} y={240 + r * 170} width={64} height={60} rx={4} fill={[C.coral, C.mint, C.sun][(k + r) % 3]} stroke={INK} strokeWidth={3} />))}</g>)}
          <g transform="translate(200 300)"><rect x={-130} y={-110} width={260} height={220} rx={10} fill="#D8B888" stroke={INK} strokeWidth={5} />{Array.from({ length: 30 }, (_, k) => <circle key={k} cx={-110 + (k % 6) * 44} cy={-90 + Math.floor(k / 6) * 44} r={4} fill="#8A6A4A" />)}<path d="M-80 -60 v90 M-90 -60 h20" stroke={INK} strokeWidth={8} /><path d="M0 -70 l20 20 l-60 70" stroke={INK} strokeWidth={8} fill="none" /><circle cx={70} cy={-20} r={30} fill="none" stroke={C.red} strokeWidth={8} /></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A878" />
          <Machine x={960} y={FL} s={1.05} mult={mult} glow={on(f, q.multiplier, 10)} f={f} run={run} />
          {/* the $56.5M profit crate travelling up the input chute */}
          <g transform={`translate(${lerp(400, 560, feed)} ${lerp(FL - 40, 520, feed)})`} opacity={1 - clamp01((feed - 0.92) * 12)}><Crate x={0} y={0} s={1.2} gold label="$56.5M" /></g>
          <PriceTag x={420} y={FL - 220} text="PROFIT / YR" c={C.mint} s={0.7} o={on(f, q.fiftysix, 8) * (1 - feed)} />
          {/* the $1B tag sliding out of the output slot */}
          <g transform={`translate(${1340 + 260 * out} ${FL - 100}) rotate(${-6 * out})`} opacity={out}><rect x={-160} y={-80} width={320} height={160} rx={14} fill={C.gold} stroke={INK} strokeWidth={6} /><text x={0} y={-16} textAnchor="middle" style={BB(40)} fill={INK}>PRICE</text><text x={0} y={56} textAnchor="middle" style={BB(80)} fill={INK}>$1B</text></g>
          <Burst f={f} at={q.year + 22} x={1600} y={FL - 120} r={180} n={8} />
          {/* the booster rocket for fast growth */}
          <g transform={`translate(${1260} ${FL - 520 - 30 * on(f, q.higher, 10)})`} opacity={on(f, q.growing, 8)}><path d="M0 -70 Q30 -40 30 30 H-30 Q-30 -40 0 -70 Z" fill={C.coral} stroke={INK} strokeWidth={5} /><path d="M-30 10 L-50 40 H-30 Z M30 10 L50 40 H30 Z" fill={C.red} stroke={INK} strokeWidth={4} /><path d={`M-14 34 Q0 ${70 + 16 * Math.sin(f / 2)} 14 34`} fill={C.sun} stroke={INK} strokeWidth={3} /><text x={0} y={-80} textAnchor="middle" style={BB(30)} fill={C.green2}>GROWTH</text></g>
          {/* "next year bigger" crates beside the machine */}
          <g opacity={on(f, q.next, 8)}><Crate x={420} y={FL - 10} s={0.8} gold label="THIS YR" /><Crate x={420} y={FL - 110} s={1.0} gold label="NEXT YR" /><path d="M520 FL" /></g>
          <Cast who="ikWorker" pose={act(f, [[q.s67, 'present', 'smiling'], [q.surprising, 'shock', 'shocked'], [q.need, 'crossNoA', 'smiling', 'crossNoB', 12], [q.s68, 'point', 'smiling'], [q.multiplier, 'taDa', 'smiling'], [q.bigger, 'celebrate', 'smiling'], [q.s70, 'explain', 'smiling'], [q.higher, 'pointUp', 'smiling']])} at={P(160, FL + 80, 0.86)} f={f} />
        </g>
      })()}
      {shot === 'bars' && (() => {
        // # DSC sales bars 2012 $4M → 2016 $200M (×50); then five $200M stacks = the $1B cheque; dice = the bet
        const g = span(f, q.s71 - 4, q.years + 20)
        const five = on(f, q.five, 12)
        return <g>
          <rect width={W} height={H} fill="#EAF2FC" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DCE6F4" strokeWidth={4} />)}
          {f < q.s72 && <g>
            <path d="M240 900 H1500 M240 900 V180" stroke={INK} strokeWidth={6} />
            {[2012, 2013, 2014, 2015, 2016].map((y, k) => { const v = [4, 20, 65, 152, 200][k], h = (v / 200) * 640 * clamp01(g * 5 - k); return <g key={y}><rect x={320 + k * 230} y={900 - h} width={150} height={h} rx={8} fill={k === 4 ? C.gold : C.blue} stroke={INK} strokeWidth={5} /><text x={395 + k * 230} y={950} textAnchor="middle" style={BB(40)} fill={INK}>{y}</text>{h > 30 && <text x={395 + k * 230} y={890 - h} textAnchor="middle" style={BB(40)} fill={INK}>${v}M</text>}</g> })}
            <g transform="translate(1700 360)" opacity={on(f, q.fifty, 8)}><circle r={160} fill={C.coral} stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(130)} fill="#FFFFFF">×50</text></g>
            <Cast who="bbDubin" pose={act(f, [[q.s71, 'present', 'smiling'], [q.two, 'pointUp', 'smiling'], [q.fifty, 'celebrate', 'smiling']])} at={P(1700, 1040, 0.82)} f={f} flip />
          </g>}
          {f >= q.s72 && <g>
            {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${300 + k * 200} ${900 - 40 * (1 - pop(f, q.five + k * 4))})`} opacity={pop(f, q.five + k * 4)}><CoinStack x={0} y={0} n={14} s={1.4} /><text x={0} y={60} textAnchor="middle" style={BB(36)} fill={INK}>$200M</text></g>)}
            <text x={720} y={300} textAnchor="middle" style={BB(110)} fill={INK} opacity={five}>5 × SALES</text>
            <g transform="translate(1500 640) rotate(-6)" opacity={on(f, q.sales, 8)}><rect x={-240} y={-70} width={480} height={140} rx={10} fill="#E8F8E8" stroke={INK} strokeWidth={6} /><text x={-210} y={-26} style={BB(28)} fill={INK}>UNILEVER PAYS</text><text x={210} y={46} textAnchor="end" style={BB(80)} fill={C.green2}>$1B</text></g>
            {/* dice for "betting" */}
            {[0, 1].map((k) => { const t = on(f, q.betting + k * 4, 20); return <g key={k} transform={`translate(${1400 + k * 160} ${lerp(200, 380, t)}) rotate(${(1 - t) * 360 + k * 20})`} opacity={on(f, q.betting, 6)}><rect x={-50} y={-50} width={100} height={100} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{[[-22, -22], [22, 22], [0, 0]].slice(0, k + 2).map(([dx, dy], j) => <circle key={j} cx={dx} cy={dy} r={10} fill={INK} />)}</g> })}
            <path d="M1300 220 Q1500 120 1700 200" fill="none" stroke={C.green} strokeWidth={12} opacity={on(f, q.growth, 8)} /><path d="M1680 180 L1710 204 L1676 222" fill="none" stroke={C.green} strokeWidth={12} opacity={on(f, q.growth, 8)} />
            <Cast who="plBiz" pose={act(f, [[q.s72, 'offer', 'smiling'], [q.betting, 'confident', 'smiling']])} at={P(1760, 1040, 0.82)} f={f} flip seed={4} />
          </g>}
        </g>
      })()}
      <WGrade id="mu" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s71 - 4} /><Flash f={f} at={q.s72} />
    </g>
  )
}

// ------------------------------------------------------------ bw-spanxwin (s73–s77)
const KW = {
  s73: 's73', got: 's73:got', twelve: 's73:twelve', forbes: 's73:forbes', blakely: 's73:blakely', youngest: 's73:youngest', billionaire: 's73:billionaire', world: 's73:world',
  s74: 's74', twentyone: 's74:twentyone', blackstone: 's74:blackstone', bought: 's74:bought', majority: 's74:majority', valued: 's74:valued', spanx: 's74:spanx', two: 's74:two', billion: 's74:billion',
  s75: 's75', earlier: 's75:earlier', started: 's75:started', five: 's75:five', savings: 's75:savings',
  s76: 's76', two76: 's76:two', forty: 's76:forty', thousand: 's76:thousand', times: 's76:times',
  s77: 's77', wasn: 's77:wasn\'t', pair: 's77:pair', scissors: 's77:scissors', years: 's77:years', future: 's77:future', profit: 's77:profit', customers: 's77:customers', coming: 's77:coming', back: 's77:back',
}
const SpanxWin: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KW)
  const shot = cut(f, [[0, 'cover'], [q.s74 - 4, 'deal'], [q.s75 - 4, 'jar'], [q.s77 - 4, 'orchard']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'cover' && (() => {
        const s = on(f, q.forbes, 16)
        return <g>
          <Grad id="sw-bg" top="#FFD8E4" bottom="#FFF4F0" />
          {Array.from({ length: 30 }, (_, k) => <Sparkle key={k} x={rr(k) * W} y={rr(k + 3) * H} s={0.5 + rr(k + 6) * 0.6} c="#FFFFFF" o={0.6} />)}
          <g transform={`translate(960 ${lerp(1400, 540, s)}) scale(${lerp(0.7, 1.05, s)})`}>
            <rect x={-330} y={-450} width={660} height={900} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
            <text x={0} y={-330} textAnchor="middle" style={{ font: '700 140px "Georgia", serif' }} fill={C.red}>Forbes</text>
            <text x={-290} y={-270} style={BB(40)} fill={INK}>2012</text>
            <Cast who="bbSara" pose={act(f, [[q.s73, 'confident', 'smiling'], [q.youngest, 'celebrate', 'smiling']])} at={P(0, 260, 0.8)} f={f} shadow={false} />
            <g transform={`translate(10 ${-190 - 30 * (1 - on(f, q.billionaire, 10))})`} opacity={on(f, q.billionaire, 10)}><path d="M-60 0 L-50 -60 L-20 -24 L0 -74 L20 -24 L50 -60 L60 0 Z" fill={C.gold} stroke={INK} strokeWidth={5} /></g>
            <rect x={-300} y={290} width={600} height={140} rx={10} fill={C.gold} stroke={INK} strokeWidth={5} opacity={on(f, q.youngest, 8)} />
            <text x={0} y={350} textAnchor="middle" style={BB(46)} fill={INK} opacity={on(f, q.youngest, 8)}>YOUNGEST SELF-MADE</text>
            <text x={0} y={406} textAnchor="middle" style={BB(46)} fill={INK} opacity={on(f, q.billionaire, 8)}>FEMALE BILLIONAIRE</text>
          </g>
          <Confetti f={f} at={q.billionaire} />
        </g>
      })()}
      {shot === 'deal' && (() => {
        // # 2021: a Blackstone boardroom — majority stake, the valuation board lights $1.2B
        const val = on(f, q.valued, 14)
        return <g>
          <rect width={W} height={H} fill="#2A3048" />
          {Array.from({ length: 5 }, (_, k) => <rect key={k} x={k * 400 + 40} y={80} width={340} height={520} fill="#3A5A9A" stroke={INK} strokeWidth={5} />)}
          {Array.from({ length: 30 }, (_, k) => <rect key={k} x={60 + (k % 10) * 180} y={420 + Math.floor(k / 10) * 50} width={30} height={30} fill="#FFE08A" opacity={0.8} />)}
          <Board x={960} y={240} w={720} h={250} c="#0E1226">
            <text x={0} y={-60} textAnchor="middle" style={BB(46)} fill="#9AEAD4">BLACKSTONE BUYS A MAJORITY STAKE</text>
            <text x={0} y={60} textAnchor="middle" style={BB(150)} fill={C.gold} opacity={val}>$1.2B</text>
          </Board>
          <Calendar x={1720} y={260} top="YEAR" big="2021" c={C.blue} s={0.9} />
          <path d="M200 760 L1720 760 L1820 860 L100 860 Z" fill="#5A3A2A" stroke={INK} strokeWidth={6} />
          {/* a pie: majority slice */}
          <g transform="translate(960 640)" opacity={on(f, q.majority, 8)}><circle r={90} fill={C.red} stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -90 A90 90 0 1 1 ${-90 * Math.sin(0.3)} ${-90 * Math.cos(0.3)} Z`} transform={`scale(${1 + 0.06 * on(f, q.majority, 8)})`} fill="#3A4A7A" stroke={INK} strokeWidth={6} /></g>
          <Cast who="bbSara" pose={act(f, [[q.s74, 'idle', 'smiling'], [q.bought, 'handshake', 'smiling'], [q.billion, 'celebrate', 'smiling']])} at={P(560, 1060, 0.92)} f={f} />
          <Cast who="blInvA" pose={act(f, [[q.s74, 'confident', 'smiling'], [q.bought, 'handshake', 'smiling']])} at={P(1360, 1060, 0.92)} f={f} flip seed={4} />
        </g>
      })()}
      {shot === 'jar' && (() => {
        // # 21 years earlier: the little $5,000 jar … next to a tower 240,000 times its size (camera tilts up)
        const up = easeInOut(span(f, q.s76, q.times + 30))
        return <g>
          <Grad id="sj-sky" top={up > 0.5 ? '#3A5AA8' : '#86CCFF'} bottom="#FFF0D8" />
          <g transform={`translate(0 ${up * 2400})`}>
            <rect x={0} y={FL} width={W} height={200} fill="#E4D4B4" />
            <g transform={`translate(760 ${FL})`}><path d="M-50 -120 H50 V-110 Q66 -100 66 -80 V-14 Q66 0 50 0 H-50 Q-66 0 -66 -14 V-80 Q-66 -100 -50 -110 Z" fill="#DFF4FF" fillOpacity={0.7} stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <Bill key={k} x={-24 + (k % 2) * 48} y={-24 - Math.floor(k / 2) * 30} s={0.5} r={(rr(k) - 0.5) * 30} />)}<rect x={-50} y={-84} width={100} height={36} rx={6} fill={C.paper} stroke={INK} strokeWidth={3} /><text x={0} y={-58} textAnchor="middle" style={BB(28)} fill={INK}>$5,000</text></g>
            <Calendar x={500} y={FL - 200} top="YEAR" big="2000" c={C.coral} s={0.8} />
            <Cast who="bbSara" pose={act(f, [[q.s75, 'present', 'smiling'], [q.five, 'point', 'smiling'], [q.s76, 'lookFar', 'shocked']])} at={P(560, FL + 60, 0.8)} f={f} />
            {/* the tower: rises out of frame */}
            <rect x={1040} y={FL - 3400} width={420} height={3400} fill={C.gold} stroke={INK} strokeWidth={8} />
            {Array.from({ length: 46 }, (_, j) => [0, 1, 2].map((i) => <rect key={`${j}-${i}`} x={1070 + i * 130} y={FL - 3360 + j * 72} width={100} height={36} fill="#FFF6C8" stroke={INK} strokeWidth={3} />))}
            <PriceTag x={1250} y={FL - 3460} text="$1.2B" s={1.2} />
          </g>
          <g opacity={on(f, q.times, 10)}><Board x={600} y={200} w={600} h={160} c={C.navy}><text x={0} y={58} textAnchor="middle" style={BB(140)} fill={C.gold}>240,000×</text></Board></g>
        </g>
      })()}
      {shot === 'orchard' && (() => {
        // # not a pair of scissors (crossed out) — years of future profit: the orchard where customers keep coming back
        const x2 = on(f, q.scissors, 8)
        return <g>
          <Grad id="so-sky" top="#7AC8FF" bottom="#FFF0C8" />
          <path d={`M0 640 Q960 580 ${W} 640 V${H} H0 Z`} fill="#8ED27A" />
          {Array.from({ length: 7 }, (_, k) => <AppleTree key={k} x={200 + k * 260} y={720 + (k % 2) * 20} s={0.55} apples={12} />)}
          <g transform="translate(960 380)" opacity={1 - on(f, q.years, 10)}>
            <g transform="scale(2)"><path d="M0 0 L150 -10 L150 4 Z" fill="#D8DEE8" stroke={INK} strokeWidth={4} transform="translate(-60 0)" /><path d="M0 0 L150 10 L150 -4 Z" fill="#C8D0DC" stroke={INK} strokeWidth={4} transform="translate(-60 0)" /><circle cx={-110} cy={-24} r={26} fill="none" stroke={C.red} strokeWidth={12} /><circle cx={-110} cy={24} r={26} fill="none" stroke={C.red} strokeWidth={12} /></g>
            <circle r={230} fill="none" stroke={C.red} strokeWidth={20} opacity={x2} /><path d={`M-160 -160 L${-160 + 320 * x2} ${-160 + 320 * x2}`} stroke={C.red} strokeWidth={20} strokeLinecap="round" />
          </g>
          {Array.from({ length: 8 }, (_, k) => <Crate key={k} x={300 + k * 190} y={820} s={0.9} gold o={on(f, q.years + k * 4, 8)} label={`YR ${k + 1}`} />)}
          {/* customers walking back in a loop with baskets */}
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.customers) / 90 + k / 6) % 1; return f > q.customers - 20 && <Mini key={k} x={lerp(-80, 2000, t)} y={1000 + Math.sin(t * 6) * 6} s={1.8} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} /> })}
          <g opacity={on(f, q.coming, 8)}><path d="M200 960 Q960 1060 1720 960" fill="none" stroke={C.green} strokeWidth={12} strokeDasharray="30 20" /><path d="M1690 940 L1726 958 L1694 984" fill="none" stroke={C.green} strokeWidth={12} /></g>
          <Cast who="blInvA" pose={act(f, [[q.s77, 'crossNoA', 'neutral', 'crossNoB', 12], [q.years, 'present', 'smiling'], [q.customers, 'point', 'smiling']])} at={P(1760, 1020, 0.82)} f={f} flip seed={4} />
        </g>
      })()}
      <WGrade id="sw" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s74 - 4} /><Flash f={f} at={q.s75 - 4} /><Flash f={f} at={q.s77 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-falls (s78–s80)
const KF2 = {
  s78: 's78', multiplier: 's78:multiplier', works: 's78:works', both: 's78:both', ways: 's78:ways', stop: 's78:stop', believing: 's78:believing', last: 's78:last', price: 's78:price', fall: 's78:fall', fast: 's78:fast', sales: 's78:sales', changed: 's78:changed',
  s79: 's79', back: 's79:back', profit: 's79:profit', buyers: 's79:buyers', nine: 's79:nine', eighteen: 's79:eighteen', drops: 's79:drops', eighteen2: 's79:eighteen#2', nine2: 's79:nine#2', million2: 's79:million#2',
  s80: 's80', same: 's80:same', profit80: 's80:profit', multiplier80: 's80:multiplier', changed80: 's80:changed', half: 's80:half', value: 's80:value', gone: 's80:gone',
}
const Falls: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KF2)
  const FL = 960
  const mult = f < q.s79 ? lerp(18, 9, on(f, q.stop, 30)) * (1 - 0.0 * on(f, q.fall, 10)) : lerp(18, 9, on(f, q.nine, 24))
  const bags = f < q.s79 ? Math.round(lerp(18, 9, on(f, q.fall, 24))) : Math.round(lerp(18, 9, on(f, q.drops, 24)))
  const blown = f >= q.s80 ? on(f, q.half, 20) : 0
  const price = f < q.s79 ? lerp(18, 9, on(f, q.fall, 24)) : lerp(18, 9, on(f, q.drops, 24))
  const storm = on(f, q.stop, 20) * (1 - on(f, q.s79, 20)) + on(f, q.half, 10) * 0.6
  return (
    <g>
      <Grad id="fl-sky" top={storm > 0.4 ? '#6A7290' : '#9AD0F0'} bottom="#F4E8D8" />
      {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={200 + k * 400 + Math.sin((f + k * 40) / 60) * 30} cy={120} rx={170} ry={60} fill={storm > 0.4 ? '#8A90A6' : '#FFFFFF'} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
      <rect x={0} y={FL} width={W} height={H - FL} fill="#8ED27A" />
      {/* the same tree with the same crate (sales haven't changed) */}
      <AppleTree x={220} y={FL} s={0.85} apples={12} sw={Math.sin(f / 9) * 3 * storm} />
      <Crate x={400} y={FL + 10} s={1} gold label="$1M / YR" />
      <g opacity={on(f, q.sales, 8)}><PriceTag x={300} y={560} text="SAME PROFIT" c={C.mint} s={0.7} /></g>
      <Machine x={820} y={FL} s={0.7} mult={mult} f={f} run={on(f, q.works, 8)} />
      {/* the price board falling */}
      <Board x={1500} y={230} w={420} h={170} c="#1E2230">
        <text x={0} y={-30} textAnchor="middle" style={BB(42)} fill="#9AEAD4">PRICE</text>
        <text x={0} y={56} textAnchor="middle" style={BB(100)} fill={price < 17.5 ? C.red : C.gold}>${price.toFixed(0)}M</text>
      </Board>
      <path d={`M1340 380 L${1340 + 320 * on(f, q.fall, 20)} ${380 + 120 * on(f, q.fall, 20)}`} stroke={C.red} strokeWidth={14} strokeLinecap="round" opacity={on(f, q.fall, 6)} />
      {/* cash bags: 18 → 9; on "half the value was gone" they blow away */}
      {Array.from({ length: 18 }, (_, k) => {
        const there = k < bags, gone = k >= 9 ? blown : 0
        const x = 1240 + (k % 6) * 100 + gone * (400 + k * 30), y = FL - 10 - Math.floor(k / 6) * 110 - gone * (300 + rr(k) * 300)
        return (there || gone > 0) && <CashBag key={k} x={x} y={y} s={0.8} r={gone * 200} o={there ? 1 - gone : clamp01(1 - on(f, k < bags ? 0 : q.fall, 8))} />
      })}
      <Board x={1520} y={560} w={300} h={60} c={C.paper} o={on(f, q.eighteen, 8) * (1 - on(f, q.s80, 8))}><text x={0} y={20} textAnchor="middle" style={BB(44)} fill={INK}>{f < q.nine ? '18 YEARS' : '9 YEARS'}</text></Board>
      <Board x={960} y={110} w={580} h={80} c={C.red} o={on(f, q.half, 8)}><text x={0} y={28} textAnchor="middle" style={BB(70)} fill="#FFFFFF">HALF THE VALUE: GONE</text></Board>
      <Cast who="investor" pose={act(f, [[q.s78, 'explain', 'neutral'], [q.both, 'weighA', 'thinking', 'weighB', 18], [q.stop, 'nervous', 'worried'], [q.fall, 'shock', 'shocked'], [q.changed, 'shrug', 'worried'], [q.s79, 'point', 'thinking'], [q.drops, 'despair', 'worried'], [q.s80, 'present', 'neutral'], [q.gone, 'facepalm', 'worried']])} at={P(560, FL + 90, 0.82)} f={f} />
      <WGrade id="fl" tint="#FFC27A" tintO={0.05} vig={0.38} />
    </g>
  )
}

export const BW_VALUE = [
  makePiece('bw-puzzle', 'Alive redraw, s56–s59: a glass HQ lobby where a jigsaw assembles on a table with one piece missing (?) under DOLLAR SHAVE CLUB · 2016 $200M SALES; a skyscraper boardroom (UNILEVER, 2016): a $1,000,000,000 cheque slides to Dubin, handshake; you on a park seesaw of $200M / YR vs a $1B PRICE; a library bookcase swings open to a glowing STEP 4 door while people walk past with headphones', {
    mood: 'light', Component: Puzzle, beats: Object.values(KP), sfx: [['s57:billion', 'pop', 0.06], ['s59:four', 'swish', 0.06]] }),
  makePiece('bw-orchard', 'Alive redraw, s60–s66: an apple orchard (the business): a buyer waves off THIS YEAR\'s crate and looks down a row of future crates YR 2…9; −PRODUCT, −STAFF, −ADS, −EVERYTHING ELSE tags take the harvest and the GOLD PROFIT crate is left; the tree grows and a growth arrow rises over the future crates; the buyer pushes a wagon of cash bags (PAID UP FRONT); a $1M / YR tree and 18 cash bags labelled YEAR 1…18 under THE BUYER PAYS $18M; the stock-exchange floor with traders and the big board S&P 500 17.7× NEXT YEAR\'S PROFIT', {
    mood: 'light', Component: Orchard, beats: Object.values(KH), sfx: [['s61:left', 'pop', 0.05], ['s66:seventeen', 'swish', 0.06]] }),
  makePiece('bw-multi', 'Alive redraw, s67–s72: a brass THE MULTIPLIER machine in a workshop — its dial swings to ×17.7, a $56.5M profit crate rides up the chute and a $1B PRICE tag slides out; a GROWTH rocket pushes the dial higher, THIS YR / NEXT YR crates; DSC bars 2012 $4M → 2016 $200M with a ×50 badge; five $200M coin stacks = 5 × SALES = UNILEVER PAYS $1B, dice rolling for the bet', {
    mood: 'light', Component: Multi, beats: Object.values(KM2), sfx: [['s69:multiplier', 'swish', 0.06], ['s71:fifty', 'pop', 0.05]] }),
  makePiece('bw-spanxwin', 'Alive redraw, s73–s77: a Forbes 2012 cover sliding up with Sara crowned YOUNGEST SELF-MADE FEMALE BILLIONAIRE, confetti; a 2021 Blackstone boardroom, majority-stake pie, the board lights $1.2B, handshake; the little $5,000 jar (2000) and a gold tower the camera climbs, 240,000×; the scissors crossed out → an orchard of gold YR crates with customers looping back', {
    mood: 'light', Component: SpanxWin, beats: Object.values(KW), sfx: [['s73:billionaire', 'pop', 0.06], ['s76:times', 'swish', 0.06]] }),
  makePiece('bw-falls', 'Alive redraw, s78–s80: the multiplier both ways — storm clouds roll in, the same tree keeps the same $1M crate (SAME PROFIT) while the machine dial falls ×18 → ×9, the PRICE board drops $18M → $9M in red, 18 YEARS → 9 YEARS, and half the cash bags blow away: HALF THE VALUE: GONE', {
    mood: 'light', Component: Falls, beats: Object.values(KF2), sfx: [['s78:fall', 'swish', 0.06], ['s80:gone', 'swish', 0.06]] }),
]
