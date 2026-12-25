// ============================================================
// FXX part b — s35–s81.
// fx-units (s35–s46): the yen started as a small unit and never got reset → a table measured 150 cm or 1.5 m (the
//   table never changes, only the unit); Korea's won: $1 ≈ ₩1,360 — just an even smaller unit; Turkey Jan 1 2005 cut 6
//   zeros: 1,000,000 old lira → 1 new lira; overnight every price tag shortened, the lira LOOKED stronger; nobody got
//   richer — a loaf costs the same, fewer zeros; a big number is like the unit on a ruler.
// fx-trade (s47–s60): what matters: 1 how much it buys at home, 2 how its price changes — the 4 forces; FORCE 1 TRADE:
//   a Japanese car factory sells a car to an American buyer for dollars; pays workers/rent/suppliers in yen; step 1 the
//   factory's bank takes the dollars to the currency market, step 2 sells dollars buys yen, step 3 one more yen buyer;
//   millions of cars, cameras, machines → a steady stream; more buyers → higher price; tourists too (you at the counter).
// fx-tug (s61–s70): flip it — a Japanese family buys American things / flies to Hawaii → sells yen buys dollars; a
//   tug-of-war: buyers of a country's things vs its people buying from abroad; when the world wants more of what a
//   country makes its currency tends to rise; trade is big but not the biggest — most of the $9.6T a day is banks and
//   investors chasing interest.
// fx-rates (s71–s81): FORCE 2 INTEREST RATES: each central bank sets a key rate (Federal Reserve / Bank of Japan);
//   it sets what you earn on safe savings and pay on loans; made-up example: $10M parked for a year — country A pays
//   4% = $400,000, country B 1% = $100,000 — 4×; step 1 sell B, step 2 buy A, step 3 A rises B falls.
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
// # a simple Japanese-style car (side view)
const Car: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = '#E84A3A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200 -40 L-170 -100 Q-120 -150 -40 -150 H60 Q120 -150 160 -100 L210 -90 Q240 -80 240 -40 V0 H-220 V-30 Z" fill={col} stroke={INK} strokeWidth={6} />
    <path d="M-130 -100 Q-100 -130 -40 -130 V-100 Z M-20 -130 H50 Q100 -130 130 -100 H-20 Z" fill="#BDE6FF" stroke={INK} strokeWidth={4} />
    <circle cx={-130} cy={0} r={42} fill={INK} /><circle cx={140} cy={0} r={42} fill={INK} /><circle cx={-130} cy={0} r={16} fill="#9AA4B0" /><circle cx={140} cy={0} r={16} fill="#9AA4B0" />
  </g>
)

// ------------------------------------------------------------ fx-units (s35–s46)
const KU = {
  s35: 's35', number: 's35:number', big: 's35:big', started: 's35:started', small: 's35:small', unit: 's35:unit', never: 's35:never', reset: 's35:reset',
  s36: 's36', think: 's36:think', measuring: 's36:measuring', table: 's36:table', centimetres: 's36:centimetres', metres: 's36:metres',
  s37: 's37', hundred: 's37:hundred', fifty: 's37:fifty', metres37: 's37:metres', half: 's37:half',
  s38: 's38', table38: 's38:table', change: 's38:change', only: 's38:only', unit38: 's38:unit',
  s39: 's39', south: 's39:south', korea: "s39:korea's", won: 's39:won', november: 's39:november', dollar: 's39:dollar', thousand: 's39:thousand', sixty: 's39:sixty',
  s40: 's40', weak: 's40:weak', even: 's40:even', smaller: 's40:smaller',
  s41: 's41', real: 's41:real', example: 's41:example', country: 's41:country', changing: 's41:changing',
  s42: 's42', january: 's42:january', turkey: 's42:turkey', took: 's42:took', six: 's42:six', zeros: 's42:zeros', money: 's42:money',
  s43: 's43', million: 's43:million', old: 's43:old', lira: 's43:lira', became: 's43:became', new: 's43:new',
  s44: 's44', overnight: 's44:overnight', price: 's44:price', tag: 's44:tag', shorter: 's44:shorter', looked: 's44:looked', stronger: 's44:stronger',
  s45: 's45', nobody: 's45:nobody', richer: 's45:richer', poorer: 's45:poorer', morning: 's45:morning', loaf: 's45:loaf', bread: 's45:bread', same: 's45:same', fewer: 's45:fewer',
  s46: 's46', big46: 's46:big', ruler: 's46:ruler', tell: 's46:tell', strong: 's46:strong', weak46: 's46:weak',
}
const Units: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KU)
  const shot = cut(f, [[0, 'table'], [q.s39 - 4, 'won'], [q.s41 - 4, 'turkey'], [q.s45 - 4, 'bread'], [q.s46 - 4, 'ruler']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'table' && (() => {
        // # a wooden table with a tape measure laid along it: first in CM (150), then a second tape in METRES (1.5); a
        //   carpenter measures; the table doesn't move — only the label changes
        const m = f >= q.metres37 - 6
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <g transform="translate(960 760)"><rect x={-500} y={-40} width={1000} height={50} fill={C.wood} stroke={INK} strokeWidth={6} /><rect x={-460} y={10} width={40} height={190} fill={C.wood2} stroke={INK} strokeWidth={4} /><rect x={420} y={10} width={40} height={190} fill={C.wood2} stroke={INK} strokeWidth={4} />
            <g transform="translate(0 -110)"><rect x={-500} y={-30} width={1000 * on(f, q.measuring, 20)} height={60} fill="#FFE08A" stroke={INK} strokeWidth={4} />{Array.from({ length: 16 }, (_, k) => <g key={k} opacity={on(f, q.measuring + k, 4)}><path d={`M${-500 + k * 66.6} -30 V${k % 5 === 0 ? 20 : 0}`} stroke={INK} strokeWidth={3} />{!m && k % 5 === 0 && <text x={-500 + k * 66.6} y={-40} textAnchor="middle" style={BB(28)} fill={INK}>{k * 10}</text>}{m && k % 5 === 0 && <text x={-500 + k * 66.6} y={-40} textAnchor="middle" style={BB(28)} fill={C.blue}>{(k / 10).toFixed(1)}</text>}</g>)}</g></g>
          <Board x={960} y={240} w={560} h={170} c="#0A1E2A"><text x={0} y={-20} textAnchor="middle" style={BB(40)} fill="#9AF0E0">{m ? 'IN METRES' : 'IN CENTIMETRES'}</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>{m ? '1.5' : '150'}</text></Board>
          <Tag x={960} y={480} t="THE TABLE DIDN'T CHANGE — ONLY THE UNIT" s={0.7} fill="#B8F0A0" o={on(f, q.s38, 8)} />
          <Tag x={960} y={110} t="THE YEN: A SMALL UNIT, NEVER RESET" s={0.75} fill={C.paper} o={on(f, q.small, 8) * (1 - on(f, q.s36, 8))} />
          <Cast who="ikWorker" pose={act(f, [[q.s36, 'measure', 'smiling'], [q.s38, 'present', 'smiling']])} at={P(1640, FL + 80, 0.7)} f={f} flip seed={5} />
        </g>
      })()}
      {shot === 'won' && (() => {
        // # Seoul skyline; a $1 note vs a tall blue won stack 1,360 — "JUST AN EVEN SMALLER UNIT" (a tiny coin beside a
        //   smaller yen coin)
        return <g>
          <Grad id="fuw-sky" top="#9AC8F0" bottom="#F0F6FF" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={520 - rr(k) * 240} width={170} height={600} fill={['#C8D4E4', '#D8E0EC', '#B8C8DC'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <path d="M1500 960 V300 L1520 220 L1540 300 V960" fill="#E8E8E8" stroke={INK} strokeWidth={4} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <Note x={420} y={700} s={1} sym="$" col={FX.usd} amt="1" o={0.4 + 0.6 * on(f, q.dollar, 8)} />
          <text x={620} y={720} style={BB(90)} fill={INK} opacity={on(f, q.dollar, 8)}>=</text>
          {Array.from({ length: Math.round(18 * on(f, q.thousand, 24)) }, (_, k) => <Note key={k} x={960} y={820 - k * 22} s={0.8} sym="₩" col={FX.krw} />)}
          <Board x={960} y={180} w={460} h={120} c="#0A1E2A" o={on(f, q.thousand, 8)}><text x={0} y={40} textAnchor="middle" style={BB(80)} fill={C.gold}>₩1,360</text></Board>
          <g transform="translate(1500 700)" opacity={on(f, q.smaller, 8)}><circle cx={-60} cy={0} r={40} fill={FX.jpy} stroke={INK} strokeWidth={5} /><text x={-60} y={14} textAnchor="middle" style={BB(40)} fill={INK}>¥</text><circle cx={60} cy={10} r={24} fill={FX.krw} stroke={INK} strokeWidth={5} /><text x={60} y={20} textAnchor="middle" style={BB(28)} fill={INK}>₩</text></g>
          <Tag x={1500} y={880} t="NOT WEAK — EVEN SMALLER UNIT" s={0.55} fill={C.paper} o={on(f, q.weak, 8)} />
          <Tag x={420} y={460} t="SOUTH KOREA'S WON" s={0.6} fill={C.paper} o={on(f, q.won, 8)} />
        </g>
      })()}
      {shot === 'turkey' && (() => {
        // # Jan 1 2005: a giant old lira note 1,000,000; scissors snip SIX zeros off; it shrinks to a crisp 1 NEW LIRA; shop
        //   price tags shrink from 2,500,000 to 2.50; vs a dollar it suddenly looks stronger
        const snip = on(f, q.zeros, 20)
        const tags = f >= q.s44
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Calendar x={220} y={200} top="JAN 1" big="2005" c={C.red} s={0.8} />
          {!tags && <g>
            <g transform="translate(960 480)"><rect x={-560} y={-150} width={1120} height={300} rx={14} fill={FX.try} stroke={INK} strokeWidth={8} /><text x={-460} y={40} style={BB(140)} fill={INK}>1</text>{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${-330 + k * 120 + snip * (200 + k * 30)} ${snip * (300 + k * 40)}) rotate(${snip * (20 + k * 30)})`} opacity={1 - snip * 0.9}><text style={BB(140)} y={40} fill={C.red}>0</text></g>)}<text x={0} y={120} textAnchor="middle" style={BB(36)} fill={INK}>{f < q.s43 ? 'OLD TURKISH LIRA' : ''}</text></g>
            <g transform={`translate(${lerp(1600, 1100, snip)} 300) rotate(${-30 + snip * 60})`} opacity={on(f, q.took, 8)}><circle cx={-30} cy={-40} r={30} fill="none" stroke={INK} strokeWidth={8} /><circle cx={-30} cy={40} r={30} fill="none" stroke={INK} strokeWidth={8} /><path d="M0 -30 L140 20 M0 30 L140 -20" stroke="#9AA4B0" strokeWidth={14} /></g>
            {f >= q.s43 && <g transform={`translate(960 840) scale(${pop(f, q.new)})`}><rect x={-200} y={-80} width={400} height={160} rx={12} fill={FX.try} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(70)} fill={INK}>1 NEW LIRA</text></g>}
            <Tag x={960} y={110} t="TURKEY TOOK SIX ZEROS OFF ITS MONEY" s={0.8} fill={C.paper} o={on(f, q.turkey, 8)} />
          </g>}
          {tags && <g>
            {[['BREAD', '500,000', '0.50'], ['MILK', '1,200,000', '1.20'], ['SHOES', '45,000,000', '45']].map(([t, a, b], k) => <g key={t} transform={`translate(${380 + k * 580} 520) rotate(${(k - 1) * 4})`}><path d="M-200 -120 H160 L220 -60 V60 L160 120 H-200 Z" fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text x={-10} y={-50} textAnchor="middle" style={BB(40)} fill={INK}>{t}</text><text x={-10} y={50} textAnchor="middle" style={BB(on(f, q.shorter, 16) > 0.5 ? 80 : 56)} fill={C.red}>{on(f, q.shorter, 16) > 0.5 ? b : a}</text></g>)}
            <Tag x={960} y={850} t="OVERNIGHT, EVERY PRICE TAG GOT SHORTER" s={0.75} fill={C.paper} o={on(f, q.overnight, 8)} />
            <Tag x={960} y={150} t="THE LIRA SUDDENLY LOOKED FAR STRONGER" s={0.75} fill="#B8F0A0" o={on(f, q.looked, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'bread' && (() => {
        // # a bakery morning: the same loaf, the same family; yesterday's tag ₺500,000 → today's ₺0.50; nobody richer/poorer
        return <g>
          <rect width={W} height={H} fill="#FFF0DC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <rect x={300} y={640} width={1320} height={40} fill={C.wood} stroke={INK} strokeWidth={6} />
          {[['YESTERDAY', '500,000'], ['THIS MORNING', '0.50']].map(([t, p], k) => <g key={t} transform={`translate(${620 + k * 680} 560)`} opacity={on(f, q.loaf + k * 12, 8)}><ellipse cx={0} cy={0} rx={200} ry={90} fill="#D89A4A" stroke={INK} strokeWidth={6} />{[-100, -30, 40, 110].map((x) => <path key={x} d={`M${x - 20} -60 Q${x} -20 ${x + 20} -60`} stroke="#A86A2A" strokeWidth={6} fill="none" />)}<g transform="translate(0 -180)"><rect x={-150} y={-44} width={300} height={88} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>₺{p}</text></g><text y={170} textAnchor="middle" style={BB(40)} fill={INK}>{t}</text></g>)}
          <text x={960} y={580} textAnchor="middle" style={BB(110)} fill={C.green2} opacity={on(f, q.same, 8)}>=</text>
          <Tag x={960} y={110} t="NOBODY GOT RICHER OR POORER" s={0.9} fill={C.paper} o={on(f, q.nobody, 8)} />
          <Tag x={960} y={900} t="SAME BREAD — JUST FEWER ZEROS" s={0.8} fill="#B8F0A0" o={on(f, q.fewer, 8)} />
        </g>
      })()}
      {shot === 'ruler' && (() => {
        // # a giant ruler with ¥ / ₩ / ₺ / £ / $ markings at different spacings; a magnifier: BIG NUMBER ≠ STRONG OR WEAK
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <g transform="translate(960 540) rotate(-4)"><rect x={-800} y={-90} width={1600} height={180} rx={14} fill="#FFE08A" stroke={INK} strokeWidth={8} />{Array.from({ length: 40 }, (_, k) => <path key={k} d={`M${-780 + k * 40} -90 V${k % 5 === 0 ? -20 : -50}`} stroke={INK} strokeWidth={3} />)}{['£', '$', '¥', '₩', '₺'].map((s, k) => <text key={s} x={-640 + k * 320} y={60} textAnchor="middle" style={BB(70)} fill={INK} opacity={0.3 + 0.7 * on(f, q.ruler + k * 4, 6)}>{s}</text>)}</g>
          <Tag x={960} y={150} t="A BIG NUMBER IS LIKE THE UNIT ON A RULER" s={0.8} fill={C.paper} o={on(f, q.ruler, 8)} />
          <Tag x={960} y={880} t="IT DOESN'T TELL YOU STRONG OR WEAK" s={0.8} fill="#FFD0C8" o={on(f, q.tell, 8)} />
        </g>
      })()}
      <WGrade id="fxu" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s39 - 4} /><Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s44} /><Flash f={f} at={q.s45 - 4} /><Flash f={f} at={q.s46 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-trade (s47–s60)
const KT = {
  s47: 's47', matters: 's47:matters', two: 's47:two', things: 's47:things',
  s48: 's48', first: 's48:first', much: 's48:much', buys: 's48:buys', home: 's48:home',
  s49: 's49', second: 's49:second', price: 's49:price', changes: 's49:changes', time: 's49:time',
  s50: 's50', real: 's50:real', story: 's50:story', makes: 's50:makes', move: 's50:move',
  s51: 's51', first51: 's51:first', most51: 's51:most', four: 's51:four', forces: 's51:forces', earth: 's51:earth', trade: 's51:trade',
  s52: 's52', picture: 's52:picture', car: 's52:car', factory: 's52:factory', japan: 's52:japan',
  s53: 's53', sells: 's53:sells', buyer: 's53:buyer', united: 's53:united', states: 's53:states', pays: 's53:pays', dollars: 's53:dollars',
  s54: 's54', workers: 's54:workers', rent: 's54:rent', suppliers: 's54:suppliers', yen: 's54:yen',
  s55: 's55', step: 's55:step', bank: 's55:bank', takes: 's55:takes', market: 's55:market',
  s56: 's56', sells56: 's56:sells', buys56: 's56:buys', yen56: 's56:yen',
  s57: 's57', more: 's57:more', buyer57: 's57:buyer', yen57: 's57:yen',
  s58: 's58', multiply: 's58:multiply', millions: 's58:millions', cars: 's58:cars', cameras: 's58:cameras', machines: 's58:machines', steady: 's58:steady', stream: 's58:stream', buying: 's58:buying',
  s59: 's59', buyers: 's59:buyers', means: 's59:means', higher: 's59:higher',
  s60: 's60', tourists: 's60:tourists', swap: 's60:swap', counter: 's60:counter', tokyo: 's60:tokyo', buyer60: 's60:buyer', too: 's60:too',
}
const Trade: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'two'], [q.s51 - 4, 'forces'], [q.s52 - 4, 'factory'], [q.s55 - 4, 'steps'], [q.s58 - 4, 'stream'], [q.s60 - 4, 'tourist']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'two' && (() => {
        // # two cards: 1 WHAT IT BUYS AT HOME (a shopping basket), 2 HOW ITS PRICE CHANGES (a line chart); the second glows
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform={`translate(560 520) scale(${pop(f, q.first)})`}><rect x={-300} y={-260} width={600} height={520} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={-180} textAnchor="middle" style={BB(46)} fill={INK}>1 · WHAT IT BUYS AT HOME</text><path d="M-140 -40 H140 L110 140 H-110 Z" fill="#E8C84A" stroke={INK} strokeWidth={6} /><path d="M-100 -40 Q0 -160 100 -40" stroke={INK} strokeWidth={8} fill="none" />{[-60, 0, 60].map((x, k) => <circle key={x} cx={x} cy={-60} r={30} fill={['#E84A3A', '#F2C84A', '#5AC88A'][k]} stroke={INK} strokeWidth={4} />)}</g>
          <g transform={`translate(1360 520) scale(${pop(f, q.second)})`}><rect x={-300} y={-260} width={600} height={520} rx={24} fill="#FFFFFF" stroke={f >= q.s50 ? C.gold : INK} strokeWidth={f >= q.s50 ? 14 : 8} /><text y={-180} textAnchor="middle" style={BB(46)} fill={INK}>2 · HOW ITS PRICE CHANGES</text><path d={`M-220 120 ${Array.from({ length: 12 }, (_, k) => `L${-220 + k * 40} ${60 - Math.sin(k / 2 + f / 20) * 60 - k * 6}`).join(' ')}`} stroke={C.blue} strokeWidth={10} fill="none" /></g>
          <Tag x={960} y={110} t="WHAT MATTERS: TWO OTHER THINGS" s={0.8} fill={C.paper} o={on(f, q.matters, 8)} />
          <Tag x={1360} y={900} t="WHERE THE REAL STORY IS" s={0.7} fill="#FFF0D8" o={on(f, q.real, 8)} />
        </g>
      })()}
      {shot === 'forces' && (() => {
        // # four doors labelled FORCE 1…4; door 1 swings open: TRADE
        return <g>
          <rect width={W} height={H} fill="#2A2440" />
          {[0, 1, 2, 3].map((k) => { const open = k === 0 ? on(f, q.trade, 16) : 0; return <g key={k} transform={`translate(${360 + k * 400} 980)`} opacity={on(f, q.four + k * 4, 8)}><rect x={-150} y={-560} width={300} height={560} fill="#1A1430" stroke={INK} strokeWidth={6} /><rect x={-150} y={-560} width={300 * (1 - open * 0.8)} height={560} fill={['#E8C84A', '#5AA8E8', '#E85A5A', '#5AC88A'][k]} stroke={INK} strokeWidth={6} /><text x={0} y={-600} textAnchor="middle" style={BB(46)} fill="#FFFFFF">FORCE {k + 1}</text>{k === 0 && open > 0.5 && <text y={-260} textAnchor="middle" style={BB(70)} fill={C.gold}>TRADE</text>}</g> })}
          <Tag x={960} y={110} t="FOUR BIG FORCES — THE FIRST IS TRADE" s={0.8} fill={C.paper} o={on(f, q.forces, 8)} />
        </g>
      })()}
      {shot === 'factory' && (() => {
        // # a Japanese car factory with Mt-Fuji-ish hill; a car rolls onto a ship → American buyer pays with green $ notes;
        //   back at the factory the bills are paid in yen: WORKERS · RENT · SUPPLIERS
        const ph = f < q.s53 ? 0 : f < q.s54 ? 1 : 2
        return <g>
          <Grad id="ftf-sky" top="#FFC8A0" bottom="#FFF4E8" />
          <path d="M1300 560 L1560 220 L1820 560 Z" fill="#9AB0C8" stroke={INK} strokeWidth={5} /><path d="M1490 310 L1560 220 L1630 310 Z" fill="#FFFFFF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9A9AA0" />
          <g transform="translate(520 960)"><rect x={-360} y={-380} width={720} height={380} fill="#E8E8E8" stroke={INK} strokeWidth={8} />{[-260, -60, 140].map((x) => <path key={x} d={`M${x} -380 L${x + 100} -460 L${x + 200} -380`} fill="#C8C8D0" stroke={INK} strokeWidth={5} />)}<rect x={-300} y={-480} width={60} height={120} fill="#8A8A90" stroke={INK} strokeWidth={5} /><circle cx={140} cy={-260} r={50} fill={C.red} /><text y={-120} textAnchor="middle" style={BB(46)} fill={INK}>CAR FACTORY · JAPAN</text></g>
          <Car x={lerp(900, 1500, span(f, q.sells, q.buyer + 20))} y={FL - 10} s={0.9} />
          {ph >= 1 && <Cast who="plDad" pose={act(f, [[q.s53, 'idle', 'smiling'], [q.pays, 'offer', 'smiling']])} at={P(1700, FL + 80, 0.66)} f={f} flip seed={7} />}
          {ph >= 1 && <Tag x={1700} y={520} t="BUYER IN THE U.S." s={0.55} fill={C.paper} o={on(f, q.buyer, 8)} />}
          {ph >= 1 && Array.from({ length: 4 }, (_, k) => <Note key={k} x={lerp(1640, 900, on(f, q.dollars + k * 3, 16))} y={640 - k * 20} s={0.5} sym="$" col={FX.usd} />)}
          {ph === 2 && [['WORKERS', q.workers], ['RENT', q.rent], ['SUPPLIERS', q.suppliers]].map(([t, at], k) => <g key={t as string} transform={`translate(${260 + k * 260} 320)`} opacity={on(f, at as number, 8)}><rect x={-110} y={-44} width={220} height={88} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(36)} fill={INK}>{t as string}</text><Note x={0} y={90} s={0.4} sym="¥" col={FX.jpy} /></g>)}
          {ph === 2 && <Tag x={520} y={160} t="…BUT ITS BILLS ARE IN YEN" s={0.7} fill="#FFD0C8" o={on(f, q.yen, 8)} />}
        </g>
      })()}
      {shot === 'steps' && (() => {
        // # STEP 1 the bank carries dollars to the currency market booth; STEP 2 swaps them for yen; STEP 3 a +1 on the YEN
        //   BUYERS counter
        const step = f < q.s56 ? 1 : f < q.s57 ? 2 : 3
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <g transform="translate(1300 960)"><rect x={-300} y={-420} width={600} height={420} fill="#0A1E2A" stroke={INK} strokeWidth={6} /><text y={-340} textAnchor="middle" style={BB(46)} fill="#9AF0E0">CURRENCY MARKET</text><rect x={-200} y={-260} width={400} height={180} rx={10} fill="#1E3448" /></g>
          <Cast who="lawyer" pose={act(f, [[q.s55, 'walkA', 'smiling', 'walkB', 10], [q.market, 'offer', 'smiling'], [q.s56, 'receive', 'smiling'], [q.s57, 'thumbsUp', 'smiling']])} at={P(lerp(300, 920, span(f, q.takes, q.market)), FL + 80, 0.75)} f={f} seed={3} />
          <Tag x={lerp(300, 920, span(f, q.takes, q.market))} y={520} t="FACTORY'S BANK" s={0.5} fill={C.paper} o={on(f, q.bank, 8)} />
          {step === 1 && Array.from({ length: 3 }, (_, k) => <Note key={k} x={lerp(300, 920, span(f, q.takes, q.market)) + 60} y={700 - k * 14} s={0.45} sym="$" col={FX.usd} />)}
          {step >= 2 && Array.from({ length: 3 }, (_, k) => <Note key={k} x={lerp(1300, 980, on(f, q.buys56, 16))} y={720 - k * 14} s={0.45} sym="¥" col={FX.jpy} />)}
          {step >= 2 && Array.from({ length: 3 }, (_, k) => <Note key={`d${k}`} x={lerp(980, 1300, on(f, q.sells56, 16))} y={620 - k * 14} s={0.45} sym="$" col={FX.usd} o={1 - on(f, q.buys56, 16)} />)}
          <Board x={480} y={150} w={620} h={110} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(40)} fill={C.gold}>{['', 'STEP 1 · DOLLARS TO THE MARKET', 'STEP 2 · SELL $ → BUY ¥', 'STEP 3 · ONE MORE ¥ BUYER'][step]}</text></Board>
          {step === 3 && <g transform={`translate(1460 220) scale(${pop(f, q.s57)})`}><rect x={-200} y={-80} width={400} height={160} rx={16} fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(36)} fill={INK}>YEN BUYERS</text><text y={50} textAnchor="middle" style={BB(70)} fill={INK}>+1</text></g>}
        </g>
      })()}
      {shot === 'stream' && (() => {
        // # a river of goods (cars, cameras, machines) flows out of Japan; a river of buyers flows into the yen booth; a ¥
        //   price arrow climbs
        return <g>
          <Grad id="fts-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={700} width={W} height={H - 700} fill="#5A8AC0" />
          {Array.from({ length: 12 }, (_, k) => { const t = ((f - q.s58) / 90 + k / 12) % 1; const kind = k % 3; return <g key={k} transform={`translate(${lerp(-100, 2000, t)} ${760 + (k % 3) * 80})`}>{kind === 0 && <Car x={0} y={0} s={0.35} col={MINI_C[k % 8]} />}{kind === 1 && <g><rect x={-40} y={-50} width={80} height={56} rx={8} fill="#3A3A44" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-22} r={18} fill="#9AA4B0" stroke={INK} strokeWidth={3} /></g>}{kind === 2 && <g><rect x={-50} y={-60} width={100} height={60} fill="#C8A040" stroke={INK} strokeWidth={3} /><circle cx={-20} cy={-30} r={14} fill="#8A8A90" /></g>}</g> })}
          {['CARS', 'CAMERAS', 'MACHINES'].map((t, k) => <Tag key={t} x={400 + k * 560} y={620} t={t} s={0.6} fill={C.paper} o={on(f, [q.cars, q.cameras, q.machines][k], 8)} />)}
          <g transform="translate(1660 340)"><rect x={-30} y={-220} width={60} height={440} fill="#9AA4B0" stroke={INK} strokeWidth={4} /><g transform={`translate(0 ${lerp(160, -160, span(f, q.s58, q.higher + 20))})`}><rect x={-120} y={-40} width={240} height={80} rx={12} fill={FX.jpy} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(40)} fill={INK}>¥ PRICE ↑</text></g></g>
          <Tag x={760} y={150} t="A STEADY STREAM OF PEOPLE BUYING YEN" s={0.75} fill={C.paper} o={on(f, q.stream, 8)} />
          <Tag x={760} y={260} t="MORE BUYERS → HIGHER PRICE" s={0.7} fill="#B8F0A0" o={on(f, q.higher, 8)} />
        </g>
      })()}
      {shot === 'tourist' && (() => {
        // # back at the Tokyo counter: you swap your $100 and a little +1 YEN BUYER badge pops over your head
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <Counter x={1240} y={FL} rows={[['USD → JPY', '158.00'], ['TOURISTS', 'WELCOME']]} />
          {Array.from({ length: 4 }, (_, k) => <Mini key={k} x={140 + k * 80} y={FL + 40} s={2.4} c={MINI_C[k + 2]} skin={MINI_SKIN[k]} hair={MINI_HAIR[k]} bob={-Math.abs(Math.sin(f / 5 + k)) * 4} />)}
          <Cast who="hero" pose={act(f, [[q.s60, 'offer', 'smiling'], [q.buyer60, 'thumbsUp', 'smiling']])} at={P(760, FL + 80, 0.82)} f={f} />
          <g transform={`translate(760 360) scale(${pop(f, q.buyer60)})`}><rect x={-180} y={-50} width={360} height={100} rx={50} fill="#B8F0A0" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(42)} fill={INK}>+1 YEN BUYER</text></g>
          <Tag x={760} y={180} t="TOURISTS DO THE SAME THING" s={0.75} fill={C.paper} o={on(f, q.tourists, 8)} />
        </g>
      })()}
      <WGrade id="fxt" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s51 - 4} /><Flash f={f} at={q.s52 - 4} /><Flash f={f} at={q.s55 - 4} /><Flash f={f} at={q.s58 - 4} /><Flash f={f} at={q.s60 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-tug (s61–s70)
const KG = {
  s61: 's61', flip: 's61:flip', around: 's61:around',
  s62: 's62', family: 's62:family', japan: 's62:japan', buys: 's62:buys', america: 's62:america', flies: 's62:flies', hawaii: 's62:hawaii', holiday: 's62:holiday', need: 's62:need', dollars: 's62:dollars',
  s63: 's63', sell: 's63:sell', yen: 's63:yen', buy: 's63:buy', seller: 's63:seller',
  s64: 's64', every: 's64:every', currency: 's64:currency', sits: 's64:sits', tug: 's64:tug', war: 's64:war',
  s65: 's65', one: 's65:one', side: 's65:side', everyone: 's65:everyone', needs: 's65:needs', things: 's65:things',
  s66: 's66', other: 's66:other', country: 's66:country', foreign: 's66:foreign', abroad: 's66:abroad',
  s67: 's67', world: 's67:world', wants: 's67:wants', makes: 's67:makes', tends: 's67:tends', rise: 's67:rise',
  s68: 's68', catch: 's68:catch', trade: 's68:trade', force: 's68:force', biggest: 's68:biggest',
  s69: 's69', most: 's69:most', nine: 's69:nine', trillion: 's69:trillion', banks: 's69:banks', investors: 's69:investors', cars: 's69:cars', holidays: 's69:holidays',
  s70: 's70', reasons: 's70:reasons', move: 's70:move', money: 's70:money', earn: 's70:earn', interest: 's70:interest',
}
const Tug: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KG)
  const shot = cut(f, [[0, 'family'], [q.s64 - 4, 'tug'], [q.s68 - 4, 'pie']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'family' && (() => {
        // # a Japanese family packs for Hawaii (a palm-tree poster), swaps pink notes for green ones: SELLERS OF YEN
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform="translate(1460 400)" opacity={0.35 + 0.65 * on(f, q.hawaii, 8)}><rect x={-240} y={-200} width={480} height={360} rx={12} fill="#9AE0F0" stroke={INK} strokeWidth={6} /><circle cx={140} cy={-110} r={50} fill="#FFE08A" /><rect x={-240} y={60} width={480} height={100} fill="#F4E0A0" /><path d="M-80 140 Q-60 -40 -40 -80" stroke={C.wood2} strokeWidth={16} fill="none" /><path d="M-40 -80 Q-120 -120 -160 -60 M-40 -80 Q20 -140 80 -80 M-40 -80 Q-60 -160 0 -170" stroke="#3A9A4A" strokeWidth={14} fill="none" /><text y={-140} textAnchor="middle" style={BB(40)} fill={INK}>HAWAII</text></g>
          {['plMum', 'plDad', 'arTeen'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s62, 'carry', 'smiling'], [q.sell, 'offer', 'smiling']])} at={P(360 + k * 200, FL + 80, k === 2 ? 0.6 : 0.72)} f={f} seed={k + 4} />)}
          {f > q.sell && Array.from({ length: 4 }, (_, k) => <Note key={k} x={lerp(760, 1100, on(f, q.sell + k * 3, 14))} y={640 - k * 14} s={0.5} sym="¥" col={FX.jpy} />)}
          {f > q.buy && Array.from({ length: 3 }, (_, k) => <Note key={`d${k}`} x={lerp(1100, 800, on(f, q.buy + k * 3, 14))} y={560 - k * 14} s={0.5} sym="$" col={FX.usd} />)}
          <g transform={`translate(560 300) scale(${pop(f, q.seller)})`}><rect x={-200} y={-50} width={400} height={100} rx={50} fill="#FFD0C8" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(42)} fill={INK}>A SELLER OF YEN</text></g>
          <Tag x={960} y={110} t="NOW FLIP IT AROUND" s={0.9} fill={C.paper} o={on(f, q.flip, 8) * (1 - on(f, q.s62, 8))} />
        </g>
      })()}
      {shot === 'tug' && (() => {
        // # a tug-of-war over a giant ¥ coin: left team = the world buying Japan's things, right team = Japanese buying from
        //   abroad; when the world wants more, the left pulls harder and the coin rises up a slope
        const t = f < q.s67 ? Math.sin(f / 14) * 40 : lerp(0, -220, on(f, q.rise, 30))
        return <g>
          <Grad id="ftg-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8AB86A" />
          <path d={`M160 ${FL - 120} H1760`} stroke={C.wood2} strokeWidth={18} transform={`translate(${t} 0)`} />
          <g transform={`translate(${960 + t} ${FL - 160 + (f >= q.s67 ? -on(f, q.rise, 30) * 60 : 0)})`}><circle r={120} fill={FX.jpy} stroke={INK} strokeWidth={8} /><text y={44} textAnchor="middle" style={BB(130)} fill={INK}>¥</text></g>
          {Array.from({ length: 4 }, (_, k) => <Cast key={`l${k}`} who={['plDad', 'bbSara', 'lawyer', 'coder'][k]} pose={act(f, [[q.s64, 'push', 'smiling']])} at={P(280 + k * 120 + t, FL + 80, 0.55)} f={f} flip seed={k + 2} />)}
          {Array.from({ length: 4 }, (_, k) => <Cast key={`r${k}`} who={['plMum', 'arTeen', 'aiGran', 'ikWorker'][k]} pose={act(f, [[q.s64, 'push', 'worried']])} at={P(1640 - k * 120 + t, FL + 80, 0.55)} f={f} seed={k + 6} />)}
          <Tag x={480} y={420} t="WORLD BUYING JAPAN'S THINGS" s={0.6} fill="#B8F0A0" o={on(f, q.s65, 8)} />
          <Tag x={1440} y={420} t="JAPAN BUYING FROM ABROAD" s={0.6} fill="#FFD0C8" o={on(f, q.s66, 8)} />
          <Tag x={960} y={110} t="EVERY CURRENCY SITS IN A TUG OF WAR" s={0.8} fill={C.paper} o={on(f, q.tug, 8) * (1 - on(f, q.s67, 8))} />
          <Tag x={960} y={110} t="WORLD WANTS MORE → CURRENCY TENDS TO RISE" s={0.75} fill="#FFF0D8" o={on(f, q.wants, 8)} />
        </g>
      })()}
      {shot === 'pie' && (() => {
        // # the $9.6T-a-day pie: a thin slice of cars + holidays, a giant slice banks + investors; a sign points to INTEREST
        const p = on(f, q.most, 20)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(720 560)"><circle r={320} fill="#5AA8E8" stroke={INK} strokeWidth={8} opacity={0.3 + p * 0.7} /><path d={`M0 0 L0 -320 A320 320 0 0 1 ${320 * Math.sin(0.12 * 2 * Math.PI)} ${-320 * Math.cos(0.12 * 2 * Math.PI)} Z`} fill="#E8C84A" stroke={INK} strokeWidth={8} /><text x={90} y={-200} style={BB(34)} fill={INK}>TRADE</text><text y={90} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={p}>BANKS + INVESTORS</text></g>
          <Board x={720} y={110} w={520} h={100} c="#0A1E2A"><text x={0} y={36} textAnchor="middle" style={BB(50)} fill={C.gold}>$9.6T A DAY</text></Board>
          <Tag x={1460} y={260} t="TRADE: BIG, BUT NOT THE BIGGEST" s={0.6} fill={C.paper} o={on(f, q.catch, 8)} />
          {f >= q.s70 && <g transform={`translate(1460 600) scale(${pop(f, q.interest)})`}><path d="M-260 -80 H220 L280 0 L220 80 H-260 Z" fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text x={-10} y={20} textAnchor="middle" style={BB(50)} fill={INK}>TO EARN MORE INTEREST</text></g>}
        </g>
      })()}
      <WGrade id="fxg" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s62} /><Flash f={f} at={q.s64 - 4} /><Flash f={f} at={q.s67} /><Flash f={f} at={q.s68 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-rates (s71–s81)
const KR = {
  s71: 's71', brings: 's71:brings', force: 's71:force', number: 's71:number', two: 's71:two',
  s72: 's72', every: 's72:every', central: 's72:central', bank: 's72:bank', sets: 's72:sets', key: 's72:key', interest: 's72:interest', rate: 's72:rate',
  s73: 's73', america: 's73:america', federal: 's73:federal', reserve: 's73:reserve', japan: 's73:japan', bank73: 's73:bank',
  s74: 's74', helps: 's74:helps', earn: 's74:earn', safe: 's74:safe', savings: 's74:savings', pay: 's74:pay', loans: 's74:loans',
  s75: 's75', imagine: 's75:imagine', investor: 's75:investor', ten: 's75:ten', million: 's75:million', park: 's75:park', year: 's75:year', simple: 's75:simple', example: 's75:example', round: 's75:round',
  s76: 's76', country: 's76:country', four: 's76:four', percent: 's76:percent', b: 's76:b', one: 's76:one',
  s77: 's77', hundred77b: 's77:hundred#2', hundred: 's77:hundred', thousand: 's77:thousand', one77: 's77:one',
  s78: 's78', same: 's78:same', times: 's78:times', interest78: 's78:interest',
  s79: 's79', step: 's79:step', investors: 's79:investors', sell: 's79:sell', currency: 's79:currency',
  s80: 's80', step80: 's80:step', buy: 's80:buy', put: 's80:put', savings80: 's80:savings',
  s81: 's81', three: 's81:three', rises: 's81:rises', falls: 's81:falls',
}
const Rates: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'banks'], [q.s74 - 4, 'dial'], [q.s75 - 4, 'vaults'], [q.s79 - 4, 'move']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'banks' && (() => {
        // # FORCE 2 door opens: two grand central-bank buildings, each with a big dial on the front: FEDERAL RESERVE (US) and
        //   BANK OF JAPAN
        return <g>
          <Grad id="frb-sky" top="#9AB8E0" bottom="#EEF4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          {[['FEDERAL RESERVE', 'U.S.', q.federal, FX.usd], ['BANK OF JAPAN', 'JAPAN', q.bank73, FX.jpy]].map(([t, cc, at, col], k) => <g key={t as string} transform={`translate(${540 + k * 840} ${FL})`} opacity={on(f, k === 0 ? q.s72 : (at as number), 8)}><path d="M-340 -480 L0 -600 L340 -480 Z" fill="#C8B8A0" stroke={INK} strokeWidth={6} /><rect x={-320} y={-480} width={640} height={480} fill="#F0E8D8" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, j) => <rect key={j} x={-280 + j * 130} y={-440} width={40} height={440} fill="#E0D8C8" stroke={INK} strokeWidth={3} />)}<g transform="translate(0 -260)"><circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><path d="M0 0 L0 -80" stroke={C.red} strokeWidth={10} transform={`rotate(${-60 + Math.sin(f / 20 + k) * 40})`} /><text y={70} textAnchor="middle" style={BB(28)} fill={INK}>KEY RATE</text></g><text y={-620} textAnchor="middle" style={BB(40)} fill={INK}>{t as string}</text><rect x={-60} y={-60} width={120} height={60} fill={col as string} stroke={INK} strokeWidth={3} /><text y={-20} textAnchor="middle" style={BB(28)} fill={INK}>{cc as string}</text></g>)}
          <Board x={960} y={110} w={720} h={100} c={C.navy} o={on(f, q.force, 8)}><text x={0} y={36} textAnchor="middle" style={BB(46)} fill={C.gold}>FORCE 2 · INTEREST RATES</text></Board>
        </g>
      })()}
      {shot === 'dial' && (() => {
        // # the key rate dial wired to two meters: SAFE SAVINGS (what you earn) and LOANS (what you pay)
        const r = 2 + Math.sin(f / 16) * 1.5
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <g transform="translate(560 520)"><circle r={200} fill="#FFFFFF" stroke={INK} strokeWidth={10} /><path d="M0 0 L0 -150" stroke={C.red} strokeWidth={14} transform={`rotate(${lerp(-120, 120, r / 5)})`} /><text y={110} textAnchor="middle" style={BB(56)} fill={INK}>{r.toFixed(1)}%</text><text y={-230} textAnchor="middle" style={BB(46)} fill={INK}>KEY RATE</text></g>
          <path d="M760 480 Q1000 300 1200 340 M760 560 Q1000 760 1200 720" stroke="#2A8AC8" strokeWidth={8} fill="none" strokeDasharray="20 12" strokeDashoffset={-f * 3} />
          <g transform="translate(1440 340)" opacity={on(f, q.savings, 8)}><rect x={-240} y={-90} width={480} height={180} rx={16} fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>SAFE SAVINGS · YOU EARN</text><text y={56} textAnchor="middle" style={BB(60)} fill={INK}>{(r * 0.9).toFixed(1)}%</text></g>
          <g transform="translate(1440 720)" opacity={on(f, q.loans, 8)}><rect x={-240} y={-90} width={480} height={180} rx={16} fill="#FFD0C8" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>LOANS · YOU PAY</text><text y={56} textAnchor="middle" style={BB(60)} fill={INK}>{(r * 1.8 + 2).toFixed(1)}%</text></g>
        </g>
      })()}
      {shot === 'vaults' && (() => {
        // # a made-up example: an investor with a $10M briefcase picks between two vault doors: COUNTRY A 4% → $400,000 and
        //   COUNTRY B 1% → $100,000; a 4× badge
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <Tag x={960} y={90} t="A MADE-UP EXAMPLE · ROUND NUMBERS" s={0.75} fill={C.paper} o={on(f, q.simple, 8)} />
          <Cast who="lawyer" pose={act(f, [[q.s75, 'carry', 'smiling'], [q.s76, 'think', 'neutral'], [q.times, 'point', 'smiling']])} at={P(960, FL + 80, 0.75)} f={f} seed={3} />
          <g transform="translate(960 520)" opacity={on(f, q.ten, 8)}><rect x={-110} y={-60} width={220} height={120} rx={14} fill="#3A3A44" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={C.gold}>$10M</text></g>
          {[['COUNTRY A', '4%', '$400,000', q.four, '#B8F0A0'], ['COUNTRY B', '1%', '$100,000', q.one, '#FFE8D0']].map(([t, r, v, at, col], k) => <g key={t as string} transform={`translate(${380 + k * 1160} 560)`} opacity={0.3 + 0.7 * on(f, at as number, 8)}><circle r={230} fill="#9AA4B0" stroke={INK} strokeWidth={10} /><circle r={180} fill={col as string} stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(40)} fill={INK}>{t as string}</text><text y={20} textAnchor="middle" style={BB(90)} fill={INK}>{r as string}</text><text y={100} textAnchor="middle" style={BB(40)} fill={C.green2} opacity={on(f, q.s77 + k * 20, 8)}>{v as string}/YR</text></g>)}
          {f >= q.s78 && <g transform={`translate(380 220) scale(${pop(f, q.times)})`}><circle r={90} fill={C.red} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill="#FFFFFF">4×</text></g>}
        </g>
      })()}
      {shot === 'move' && (() => {
        // # STEP 1 investors pour B notes out; STEP 2 pour into A notes and into A's savings vault; STEP 3 the two currency
        //   price arrows: A up, B down
        const step = f < q.s80 ? 1 : f < q.s81 ? 2 : 3
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <g transform="translate(400 960)"><rect x={-220} y={-420} width={440} height={420} fill="#FFE8D0" stroke={INK} strokeWidth={6} /><text y={-440} textAnchor="middle" style={BB(46)} fill={INK}>COUNTRY B</text></g>
          <g transform="translate(1520 960)"><rect x={-220} y={-420} width={440} height={420} fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text y={-440} textAnchor="middle" style={BB(46)} fill={INK}>COUNTRY A</text></g>
          {Array.from({ length: 8 }, (_, k) => { const t = ((f - q.s79) / 40 + k / 8) % 1; return <Note key={k} x={lerp(500, 1420, t)} y={700 - Math.sin(t * Math.PI) * 240} s={0.45} sym={t < 0.5 ? 'B' : 'A'} col={t < 0.5 ? '#FFE8D0' : '#B8F0A0'} r={t * 180} /> })}
          {step === 3 && <g><g transform={`translate(400 ${380 + on(f, q.falls, 20) * 160})`}><path d="M0 -60 V60 M-40 20 L0 70 L40 20" stroke={C.red} strokeWidth={18} fill="none" /></g><g transform={`translate(1520 ${380 - on(f, q.rises, 20) * 160})`}><path d="M0 60 V-60 M-40 -20 L0 -70 L40 -20" stroke={C.green2} strokeWidth={18} fill="none" /></g></g>}
          <Board x={960} y={130} w={760} h={110} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(42)} fill={C.gold}>{['', 'STEP 1 · SELL COUNTRY B\'S CURRENCY', 'STEP 2 · BUY A\'S → SAVINGS THERE', 'STEP 3 · A RISES · B FALLS'][step]}</text></Board>
        </g>
      })()}
      <WGrade id="fxr" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s73} /><Flash f={f} at={q.s74 - 4} /><Flash f={f} at={q.s75 - 4} /><Flash f={f} at={q.s78} /><Flash f={f} at={q.s79 - 4} /><Flash f={f} at={q.s81} />
    </g>
  )
}

export const FXX_B = [
  makePiece('fxr-units', 'Alive redraw, s35–s46: a carpenter lays a tape along a wooden table — IN CENTIMETRES 150, then IN METRES 1.5, THE TABLE DIDN\'T CHANGE — ONLY THE UNIT; a Seoul skyline with $1 = a tall blue ₩1,360 stack and a tiny ₩ coin beside a ¥ coin, NOT WEAK — EVEN SMALLER UNIT; JAN 1 2005 scissors snip six red zeros off a 1,000,000 OLD TURKISH LIRA note into 1 NEW LIRA; price tags BREAD 500,000 → 0.50, MILK, SHOES shrink, OVERNIGHT EVERY PRICE TAG GOT SHORTER, THE LIRA SUDDENLY LOOKED FAR STRONGER; the same loaf YESTERDAY ₺500,000 = THIS MORNING ₺0.50, NOBODY GOT RICHER OR POORER; a giant yellow ruler marked £ $ ¥ ₩ ₺, IT DOESN\'T TELL YOU STRONG OR WEAK', {
    mood: 'light', Component: Units, beats: Object.values(KU), sfx: [['s42:zeros', 'tick', 0.05], ['s43:new', 'pop', 0.05]] }),
  makePiece('fxr-trade', 'Alive redraw, s47–s60: two cards 1 · WHAT IT BUYS AT HOME (a fruit basket) and 2 · HOW ITS PRICE CHANGES (a wiggling line) glowing gold, WHERE THE REAL STORY IS; four coloured doors FORCE 1–4, the first opening on TRADE; a CAR FACTORY · JAPAN under a snowy peak sends a red car to a BUYER IN THE U.S. who pays in green $ notes, but WORKERS / RENT / SUPPLIERS are paid in ¥; the FACTORY\'S BANK walks dollars to the CURRENCY MARKET booth, STEP 1 → STEP 2 · SELL $ → BUY ¥ → STEP 3 · ONE MORE ¥ BUYER +1; a river of cars, cameras and machines flows past as a ¥ PRICE ↑ tag climbs, MORE BUYERS → HIGHER PRICE; back at the Tokyo counter you get a +1 YEN BUYER badge', {
    mood: 'light', Component: Trade, beats: Object.values(KT), sfx: [['s57:buyer', 'pop', 0.05], ['s60:buyer', 'pop', 0.05]] }),
  makePiece('fxr-tug', 'Alive redraw, s61–s70: NOW FLIP IT AROUND — a Japanese family with suitcases under a HAWAII poster swaps pink yen for green dollars, A SELLER OF YEN; a tug-of-war over a giant ¥ coin, WORLD BUYING JAPAN\'S THINGS vs JAPAN BUYING FROM ABROAD, the left team winning as the coin lifts, WORLD WANTS MORE → CURRENCY TENDS TO RISE; a $9.6T A DAY pie with a thin TRADE slice and a huge BANKS + INVESTORS slice, TRADE: BIG, BUT NOT THE BIGGEST, an arrow sign TO EARN MORE INTEREST', {
    mood: 'light', Component: Tug, beats: Object.values(KG), sfx: [['s67:rise', 'pop', 0.05]] }),
  makePiece('fxr-rates', 'Alive redraw, s71–s81: FORCE 2 · INTEREST RATES — two columned central banks, FEDERAL RESERVE (U.S.) and BANK OF JAPAN, each with a swinging KEY RATE dial; the dial wired to SAFE SAVINGS · YOU EARN and LOANS · YOU PAY meters; A MADE-UP EXAMPLE · ROUND NUMBERS — an investor with a $10M briefcase between vault doors COUNTRY A 4% $400,000/YR and COUNTRY B 1% $100,000/YR, a red 4× badge; notes stream from COUNTRY B to COUNTRY A turning colour mid-air, STEP 1 · SELL B → STEP 2 · BUY A → STEP 3 · A RISES · B FALLS with green and red arrows', {
    mood: 'light', Component: Rates, beats: Object.values(KR), sfx: [['s78:times', 'pop', 0.05], ['s81:rises', 'pop', 0.05]] }),
]
