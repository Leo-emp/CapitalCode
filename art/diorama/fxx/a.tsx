// ============================================================
// FXX part a — Currencies deep dive redraw, s1–s34.
// fx-hook (s1–s8): you land in Tokyo, walk up to an airport money counter and hand over $100 → almost ¥16,000; fly to
//   London, the same $100 → about £75; a thought bubble: JAPAN WEAK? BRITAIN STRONG?; the big ¥ number tells you
//   almost nothing; no banker needed; a map of the video: WHAT A PRICE IS · BIG NUMBERS · 4 FORCES · ONE TEST.
// fx-price (s9–s17): a market stall selling apples, oil, shoes … and a crate of banknotes; the exchange rate = a price
//   tag; Nov 6 2026: $1 ≈ ¥158, £1 ≈ $1.34; the two prices written in opposite directions (two arrows); a pound is a
//   bigger unit than a dollar, a yen a much smaller one (three coins of different sizes) — part of the airport mystery.
// fx-market (s18–s25): who sets the price? not one person or office (crossed-out desk) → a giant trading floor of banks,
//   companies, investors, travellers swapping notes; biggest market on earth, Apr 2025 $9.6T A DAY; two steps: more
//   buyers of yen → price up (a seesaw/arrow), more sellers → price down; every movement comes back to these two steps.
// fx-yen49 (s26–s34): why 158 and not 2? a long-ago choice: April 1949 the yen fixed at ¥360 = $1 (a nailed price
//   board); stayed 20+ years until the fixed system broke down in 1971; floating since 1973 (the board on a balloon);
//   1949 ¥360 vs today ¥158 → the yen got STRONGER; each yen buys more than twice as many dollars.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # this video's motif: a banknote in a currency colour with its symbol
export const Note: React.FC<{ x: number; y: number; s?: number; sym: string; col: string; r?: number; o?: number; amt?: string }> = ({ x, y, s = 1, sym, col, r = 0, o = 1, amt }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-60} width={240} height={120} rx={10} fill={col} stroke={INK} strokeWidth={5} />
    <rect x={-104} y={-44} width={208} height={88} rx={6} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
    <circle cx={0} cy={0} r={34} fill="#FFFFFF" opacity={0.7} stroke={INK} strokeWidth={3} />
    <text y={18} textAnchor="middle" style={BB(50)} fill={INK}>{sym}</text>
    {amt && <text x={-90} y={-14} style={BB(28)} fill={INK}>{amt}</text>}
  </g>
)
export const FX = { usd: '#9ACF8A', jpy: '#F4B8C8', gbp: '#C8B8F0', krw: '#BDE6FF', try: '#FFD8A0', chf: '#FF9A8A', hkd: '#FFE08A', ves: '#E8C89A' }
// # an airport-style exchange counter with a rates board
export const Counter: React.FC<{ x: number; y: number; s?: number; rows: [string, string][] }> = ({ x, y, s = 1, rows }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-520} width={720} height={240} rx={14} fill="#0A1E2A" stroke={INK} strokeWidth={6} />
    {rows.map(([a, b], k) => <g key={a}><text x={-320} y={-450 + k * 70} style={BB(48)} fill="#9AF0E0">{a}</text><text x={320} y={-450 + k * 70} textAnchor="end" style={BB(48)} fill={C.gold}>{b}</text></g>)}
    <rect x={-380} y={-260} width={760} height={260} fill="#E8E0D0" stroke={INK} strokeWidth={6} />
    <rect x={-380} y={-280} width={760} height={30} fill={C.red} stroke={INK} strokeWidth={5} />
    <rect x={-200} y={-200} width={400} height={120} fill="#BDE6FF" stroke={INK} strokeWidth={4} opacity={0.7} />
  </g>
)

// ------------------------------------------------------------ fx-hook (s1–s8)
const KH = {
  s1: 's1', land: 's1:land', tokyo: 's1:tokyo', walk: 's1:walk', counter: 's1:counter', hand: 's1:hand', hundred: 's1:hundred', dollars: 's1:dollars', worth: 's1:worth', here: 's1:here',
  s2: 's2', market: 's2:market', rate: 's2:rate', fees: 's2:fees', back: 's2:back', sixteen: 's2:sixteen', thousand: 's2:thousand', yen: 's2:yen',
  s3: 's3', fly: 's3:fly', london: 's3:london', same: 's3:same', seventyfive: 's3:seventyfive', pounds: 's3:pounds',
  s4: 's4', thinking: 's4:thinking', japan: "s4:japan's", weak: 's4:weak', britain: "s4:britain's", strong: 's4:strong',
  s5: 's5', big: 's5:big', number: 's5:number', tells: 's5:tells', nothing: 's5:nothing', own: 's5:own',
  s6: 's6', need: "s6:don't", banker: 's6:banker', trader: 's6:trader', understand: 's6:understand',
  s7: 's7', why7: 's7:why', big7: 's7:big', today: 's7:today', step: 's7:step', price: 's7:price', currency: 's7:currency', numbers: 's7:numbers', four: 's7:four', forces: 's7:forces', push: 's7:push', down: 's7:down',
  s8: 's8', end: 's8:end', test: 's8:test', money: 's8:money', really: 's8:really', abroad: 's8:abroad',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'tokyo'], [q.s3 - 4, 'london'], [q.s4 - 4, 'think'], [q.s7 - 4, 'map']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'tokyo' && (() => {
        // # Tokyo arrivals hall: a plane outside the glass, a red-lantern sign, you walk up to the counter and slide a $100
        //   note; a fat stack of pink yen notes slides back, a counter racing to ¥15,8xx
        const n = Math.round(lerp(0, 15800, span(f, q.back, q.yen + 6)))
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={80} width={W} height={420} fill="#BDE6FF" stroke={INK} strokeWidth={4} />
          <g transform={`translate(${lerp(2100, 1300, on(f, q.land, 40))} 260)`}><path d="M-260 0 Q-200 -40 200 -30 Q260 -20 260 0 Q260 20 200 30 Q-200 40 -260 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-40 -10 L-140 -120 H-90 L40 -10 Z M-40 10 L-140 120 H-90 L40 10 Z M-220 -10 L-260 -70 H-230 L-180 -10 Z" fill="#E8EEF4" stroke={INK} strokeWidth={4} /><circle cx={60} cy={0} r={34} fill={C.red} /></g>
          {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${200 + k * 90} 150)`}><path d="M0 -30 V-10" stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={20} rx={30} ry={40} fill={C.red} stroke={INK} strokeWidth={4} /></g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <Counter x={1240} y={FL} rows={[['USD → JPY', '158.00'], ['USD → GBP', '0.75']]} />
          <Cast who="hero" pose={act(f, [[0, 'walkA', 'smiling', 'walkB', 10], [q.hand, 'offer', 'smiling'], [q.back, 'receive', 'smiling'], [q.yen, 'shock', 'smiling']])} at={P(lerp(200, 760, span(f, q.walk, q.hand)), FL + 80, 0.82)} f={f} />
          <Note x={lerp(860, 1180, on(f, q.hand, 14))} y={720} s={0.6} sym="$" col={FX.usd} amt="100" o={on(f, q.hundred, 6) * (1 - on(f, q.back, 8))} />
          {f > q.back && Array.from({ length: 8 }, (_, k) => <Note key={k} x={lerp(1180, 900, on(f, q.back + k * 2, 10))} y={730 - k * 10} s={0.55} sym="¥" col={FX.jpy} r={(k % 3) - 1} />)}
          <Board x={760} y={300} w={560} h={170} c="#0A1E2A" o={on(f, q.back, 8)}><text x={0} y={-30} textAnchor="middle" style={BB(32)} fill="#9AF0E0">YOU GET · AT THE MARKET RATE</text><text x={0} y={52} textAnchor="middle" style={BB(80)} fill={C.gold}>¥{n.toLocaleString('en-US')}</text></Board>
          <Tag x={420} y={560} t="HOW MUCH IS $100 WORTH HERE?" s={0.6} fill={C.paper} o={on(f, q.worth, 8) * (1 - on(f, q.back, 8))} />
        </g>
      })()}
      {shot === 'london' && (() => {
        // # a red double-decker past Big-Ben-style clock tower (generic); the same $100 → a slim stack of purple notes £75
        return <g>
          <Grad id="fhl-sky" top="#9AB0C8" bottom="#E8EEF4" />
          <g transform="translate(1600 960)"><rect x={-70} y={-700} width={140} height={700} fill="#C8B080" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-560} r={56} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><path d="M0 -560 V-600 M0 -560 L24 -548" stroke={INK} strokeWidth={5} /><path d="M-80 -700 L0 -820 L80 -700 Z" fill="#8A7A5A" stroke={INK} strokeWidth={6} /></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9A9AA0" />
          <g transform={`translate(${lerp(-400, 1100, span(f, q.s3, q.pounds + 30))} ${FL - 20})`}><rect x={-220} y={-300} width={440} height={280} rx={20} fill="#C8302A" stroke={INK} strokeWidth={6} />{[0, 1].map((r) => Array.from({ length: 4 }, (_, k) => <rect key={`${r}${k}`} x={-190 + k * 100} y={-280 + r * 130} width={80} height={80} fill="#BDE6FF" stroke={INK} strokeWidth={3} />))}<circle cx={-130} cy={-10} r={34} fill={INK} /><circle cx={130} cy={-10} r={34} fill={INK} /></g>
          <Note x={560} y={420} s={0.9} sym="$" col={FX.usd} amt="100" o={on(f, q.same, 8)} />
          <path d="M700 420 H860" stroke={INK} strokeWidth={10} opacity={on(f, q.seventyfive, 8)} /><path d="M860 395 L900 420 L860 445 Z" fill={INK} opacity={on(f, q.seventyfive, 8)} />
          {Array.from({ length: 3 }, (_, k) => <Note key={k} x={1080 + k * 14} y={420 - k * 10} s={0.9} sym="£" col={FX.gbp} o={on(f, q.seventyfive + k * 3, 6)} />)}
          <Board x={1080} y={200} w={380} h={110} c="#0A1E2A" o={on(f, q.pounds, 8)}><text x={0} y={36} textAnchor="middle" style={BB(70)} fill={C.gold}>≈ £75</text></Board>
          <Tag x={300} y={160} t="FLY TO LONDON" s={0.8} fill={C.paper} o={on(f, q.fly, 8)} />
        </g>
      })()}
      {shot === 'think' && (() => {
        // # you at a hotel desk with two stacks: a tall pink ¥ pile and a short purple £ pile; a thought cloud labels them
        //   WEAK? / STRONG?; then a big ¥15,800 sign gets a red "≠ STRENGTH" stamp — the number alone tells almost nothing;
        //   then a banker's hat and a trader's screen crossed out: YOU DON'T NEED TO BE…
        const ph = f < q.s5 ? 0 : f < q.s6 ? 1 : 2
        return <g>
          <rect width={W} height={H} fill="#F4ECE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <rect x={300} y={720} width={1100} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
          {Array.from({ length: 12 }, (_, k) => <Note key={k} x={560} y={690 - k * 16} s={0.7} sym="¥" col={FX.jpy} />)}
          {Array.from({ length: 2 }, (_, k) => <Note key={k} x={1140} y={690 - k * 16} s={0.7} sym="£" col={FX.gbp} />)}
          {ph === 0 && <g><Tag x={560} y={380} t="JAPAN'S MONEY: WEAK?" s={0.65} fill="#FFD0C8" o={on(f, q.weak, 8)} /><Tag x={1140} y={540} t="BRITAIN'S: STRONG?" s={0.65} fill="#B8F0A0" o={on(f, q.strong, 8)} /></g>}
          {ph === 1 && <g><Board x={860} y={300} w={640} h={180} c="#0A1E2A"><text x={0} y={30} textAnchor="middle" style={BB(110)} fill={C.gold}>¥15,800</text></Board><g transform={`translate(860 470) rotate(-6) scale(${pop(f, q.nothing)})`}><rect x={-300} y={-60} width={600} height={120} rx={14} fill="none" stroke={C.red} strokeWidth={10} /><text y={22} textAnchor="middle" style={BB(56)} fill={C.red}>TELLS ALMOST NOTHING</text></g></g>}
          {ph === 2 && <g>{[['BANKER', 520, q.banker], ['TRADER', 1200, q.trader]].map(([t, x, at]) => <g key={t as string} transform={`translate(${x} 320)`} opacity={on(f, at as number, 8)}><rect x={-160} y={-90} width={320} height={180} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(56)} fill={INK}>{t as string}</text><path d="M-150 -80 L150 80 M150 -80 L-150 80" stroke={C.red} strokeWidth={12} opacity={on(f, (at as number) + 6, 6)} /></g>)}<Tag x={860} y={110} t="YOU DON'T NEED TO BE ONE" s={0.8} fill={C.paper} o={on(f, q.understand, 8)} /></g>}
          <Cast who="hero" pose={act(f, [[q.s4, 'think', 'neutral'], [q.weak, 'point', 'neutral'], [q.strong, 'scratchHead', 'worried'], [q.s6, 'shrug', 'smiling']])} at={P(1640, FL + 80, 0.78)} f={f} flip />
        </g>
      })()}
      {shot === 'map' && (() => {
        // # a world map pinned with four route stops: 1 WHAT A PRICE IS · 2 WHY BIG NUMBERS · 3 FOUR FORCES (up/down arrows on
        //   a note) · 4 ONE TEST; a dotted plane path hops between them
        const stops = [['WHAT A CURRENCY PRICE IS', q.price, 400, 360], ['WHY SOME HAVE BIG NUMBERS', q.numbers, 900, 620], ['4 FORCES PUSH IT UP & DOWN', q.forces, 1400, 380], ['ONE TEST: WHAT IT\'S REALLY WORTH', q.test, 1560, 800]] as [string, number, number, number][]
        const t = clamp01(span(f, q.price, q.test + 30))
        return <g>
          <rect width={W} height={H} fill="#BDE0F4" />
          {[[200, 300, 380, 200], [760, 260, 300, 260], [1200, 280, 420, 220], [1100, 640, 260, 200], [400, 640, 260, 280], [1600, 760, 200, 140]].map(([x, y, w, h], k) => <ellipse key={k} cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill="#C8E0A0" stroke={INK} strokeWidth={4} />)}
          <path d="M400 360 Q650 400 900 620 Q1150 420 1400 380 Q1600 600 1560 800" stroke={INK} strokeWidth={5} fill="none" strokeDasharray="16 14" />
          {stops.map(([tt, at, x, y], k) => <g key={tt} transform={`translate(${x} ${y})`} opacity={0.35 + 0.65 * on(f, at, 8)}><circle r={24} fill={C.red} stroke={INK} strokeWidth={4} /><g transform={`translate(0 -80) scale(${0.8 + 0.2 * pop(f, at)})`}><rect x={-230} y={-40} width={460} height={80} rx={12} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(tt.length > 26 ? 26 : 30)} fill={INK}>{k + 1} · {tt}</text></g></g>)}
          <g transform={`translate(${t < 0.33 ? lerp(400, 900, t * 3) : t < 0.66 ? lerp(900, 1400, t * 3 - 1) : lerp(1400, 1560, t * 3 - 2)} ${t < 0.33 ? lerp(360, 620, t * 3) : t < 0.66 ? lerp(620, 380, t * 3 - 1) : lerp(380, 800, t * 3 - 2)})`}><path d="M-40 0 L40 0 M0 -10 L-20 -40 M0 10 L-20 40" stroke={INK} strokeWidth={8} /></g>
          <Tag x={960} y={1000} t="STEP BY STEP" s={0.8} fill={C.paper} o={on(f, q.step, 8)} />
        </g>
      })()}
      <WGrade id="fxh" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5} /><Flash f={f} at={q.s6} /><Flash f={f} at={q.s7 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-price (s9–s17)
const KP = {
  s9: 's9', start: "s9:let's", simplest: 's9:simplest', idea: 's9:idea', video: 's9:video',
  s10: 's10', currency: 's10:currency', people: 's10:people', buy: 's10:buy', sell: 's10:sell', apples: 's10:apples', oil: 's10:oil', shoes: 's10:shoes',
  s11: 's11', anything: 's11:anything', price: 's11:price',
  s12: 's12', exchange: 's12:exchange', rate: 's12:rate', simply: 's12:simply', much: 's12:much', need: 's12:need', unit: 's12:unit', another: 's12:another',
  s13: 's13', sixth: 's13:sixth', november: 's13:november', dollar: 's13:dollar', cost: 's13:cost', fiftyeight: 's13:fiftyeight', yen: 's13:yen',
  s14: 's14', same: 's14:same', british: 's14:british', pound: 's14:pound', thirtyfour: 's14:thirtyfour', cents: 's14:cents',
  s15: 's15', notice: 's15:notice', prices: 's15:prices', written: 's15:written', opposite: 's15:opposite', directions: 's15:directions',
  s16: 's16', yen16: 's16:yen', many: 's16:many', pound16: 's16:pound', dollars: 's16:dollars',
  s17: 's17', dollar17: 's17:dollar', habit: 's17:habit', shows: 's17:shows', bigger: 's17:bigger', smaller: 's17:smaller', explains: 's17:explains', airport: 's17:airport',
}
const Price: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'stall'], [q.s12 - 4, 'tag'], [q.s13 - 4, 'rates'], [q.s15 - 4, 'arrows'], [q.s17 - 4, 'sizes']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'stall' && (() => {
        // # a street-market row: apples, oil barrels, shoes … and a crate of banknotes with its own price tag
        const items = [['APPLES', q.apples, '#E84A3A'], ['OIL', q.oil, '#3A3A44'], ['SHOES', q.shoes, '#C8843A'], ['CURRENCY', q.currency, '#9ACF8A']] as [string, number, string][]
        return <g>
          <Grad id="fps-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL - 40} width={W} height={H - FL + 40} fill="#C8B090" />
          {items.map(([t, at, col], k) => <g key={t} transform={`translate(${300 + k * 440} ${FL - 40})`} opacity={0.35 + 0.65 * on(f, k === 3 ? q.s10 : at, 8)}><path d="M-180 -420 H180 L200 -360 H-200 Z" fill={['#F25A5A', '#5AA8E8', '#F2C84A', '#5AC88A'][k]} stroke={INK} strokeWidth={5} /><rect x={-170} y={-360} width={340} height={360} fill="#F4E8D0" stroke={INK} strokeWidth={5} />
            {k === 0 && Array.from({ length: 9 }, (_, j) => <circle key={j} cx={-80 + (j % 3) * 80} cy={-200 + Math.floor(j / 3) * 70} r={30} fill={col} stroke={INK} strokeWidth={3} />)}
            {k === 1 && [-80, 0, 80].map((x) => <rect key={x} x={x - 34} y={-280} width={68} height={140} rx={8} fill={col} stroke={INK} strokeWidth={3} />)}
            {k === 2 && [-60, 60].map((x) => <path key={x} d={`M${x - 60} -140 V-200 H${x} L${x + 60} -150 V-140 Z`} fill={col} stroke={INK} strokeWidth={4} />)}
            {k === 3 && Array.from({ length: 4 }, (_, j) => <Note key={j} x={(j % 2) * 60 - 30} y={-240 + Math.floor(j / 2) * 70} s={0.5} sym={['$', '¥', '£', '€'][j]} col={[FX.usd, FX.jpy, FX.gbp, FX.krw][j]} />)}
            <text y={-380} textAnchor="middle" style={BB(40)} fill="#FFFFFF">{t}</text></g>)}
          {Array.from({ length: 6 }, (_, k) => <Mini key={k} x={((f - q.s10) * 2 + k * 330) % 2000 - 40} y={FL + 60} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 5 + k)) * 6} />)}
          <Tag x={960} y={120} t="A CURRENCY IS BOUGHT AND SOLD LIKE ANYTHING ELSE" s={0.7} fill={C.paper} o={on(f, q.buy, 8) * (1 - on(f, q.s11, 8))} />
          <Tag x={960} y={120} t="AND ANYTHING BOUGHT AND SOLD HAS A PRICE" s={0.7} fill="#FFF0D8" o={on(f, q.price, 8)} />
        </g>
      })()}
      {shot === 'tag' && (() => {
        // # a giant swing tag hangs off a $1 note: EXCHANGE RATE = THE PRICE OF ONE CURRENCY IN ANOTHER
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <Note x={620} y={520} s={2.2} sym="$" col={FX.usd} amt="1" r={-4} />
          <path d="M860 470 Q980 420 1080 460" stroke={INK} strokeWidth={5} fill="none" />
          <g transform={`translate(1360 520) rotate(${4 + Math.sin(f / 14) * 3}) scale(${pop(f, q.exchange)})`}><path d="M-280 -160 H240 L300 -100 V100 L240 160 H-280 Z" fill="#FFE08A" stroke={INK} strokeWidth={6} /><circle cx={240} cy={0} r={20} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text x={-20} y={-60} textAnchor="middle" style={BB(56)} fill={INK}>EXCHANGE RATE</text><text x={-20} y={20} textAnchor="middle" style={BB(36)} fill={INK} opacity={on(f, q.much, 8)}>HOW MUCH OF ONE CURRENCY</text><text x={-20} y={76} textAnchor="middle" style={BB(36)} fill={INK} opacity={on(f, q.unit, 8)}>BUYS ONE UNIT OF ANOTHER</text></g>
        </g>
      })()}
      {shot === 'rates' && (() => {
        // # Nov 6 2026 a market board: $1 = ¥158 (a dollar note on a balance with a pink pile), £1 = $1.34
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <Calendar x={220} y={200} top="NOV 6" big="2026" c={C.red} s={0.8} />
          <g transform="translate(620 560)" opacity={on(f, q.dollar, 8)}><path d="M0 -40 V300 M-160 300 H160" stroke={INK} strokeWidth={12} /><path d="M-260 -40 H260" stroke={INK} strokeWidth={10} /><Note x={-260} y={-90} s={0.8} sym="$" col={FX.usd} amt="1" />{Array.from({ length: Math.round(10 * on(f, q.fiftyeight, 20)) }, (_, k) => <Note key={k} x={260} y={-80 - k * 12} s={0.5} sym="¥" col={FX.jpy} />)}<text y={380} textAnchor="middle" style={BB(70)} fill={INK}>$1 ≈ ¥158</text></g>
          <g transform="translate(1340 560)" opacity={on(f, q.s14, 8)}><path d="M0 -40 V300 M-160 300 H160" stroke={INK} strokeWidth={12} /><path d="M-260 -40 H260" stroke={INK} strokeWidth={10} /><Note x={-260} y={-90} s={0.8} sym="£" col={FX.gbp} amt="1" /><Note x={260} y={-80} s={0.8} sym="$" col={FX.usd} amt="1" /><g transform="translate(260 -150)" opacity={on(f, q.thirtyfour, 8)}><Coin x={-30} y={0} s={0.4} /><Coin x={10} y={-10} s={0.4} /><text x={60} y={14} style={BB(34)} fill={INK}>34¢</text></g><text y={380} textAnchor="middle" style={BB(70)} fill={INK}>£1 ≈ $1.34</text></g>
        </g>
      })()}
      {shot === 'arrows' && (() => {
        // # two signposts pointing opposite ways: YEN → "HOW MANY ¥ BUY $1"; POUND ← "HOW MANY $ BUY £1"
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <path d="M960 960 V200" stroke={C.wood2} strokeWidth={30} />
          <g transform={`translate(960 360) rotate(${-4 + Math.sin(f / 20) * 2})`} opacity={on(f, q.yen16, 8)}><path d="M-40 -80 H620 L700 0 L620 80 H-40 Z" fill={FX.jpy} stroke={INK} strokeWidth={6} /><text x={330} y={18} textAnchor="middle" style={BB(46)} fill={INK}>HOW MANY ¥ BUY $1</text></g>
          <g transform={`translate(960 600) rotate(${4 - Math.sin(f / 20) * 2})`} opacity={on(f, q.pound16, 8)}><path d="M40 -80 H-620 L-700 0 L-620 80 H40 Z" fill={FX.gbp} stroke={INK} strokeWidth={6} /><text x={-330} y={18} textAnchor="middle" style={BB(46)} fill={INK}>HOW MANY $ BUY £1</text></g>
          <Tag x={960} y={110} t="WRITTEN IN OPPOSITE DIRECTIONS" s={0.9} fill={C.paper} o={on(f, q.opposite, 8)} />
        </g>
      })()}
      {shot === 'sizes' && (() => {
        // # three coins on a counter in different sizes: £ big, $ medium, ¥ tiny; a ruler beside; "IT'S JUST HABIT" then the
        //   airport counter clue — PART OF THE MYSTERY SOLVED
        const units = [['£', 220, FX.gbp, 'BIGGER UNIT'], ['$', 160, FX.usd, ''], ['¥', 40, FX.jpy, 'MUCH SMALLER']] as [string, number, string, string][]
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          {units.map(([s, r, col, lab], k) => <g key={s} transform={`translate(${460 + k * 460} ${FL - r})`} opacity={0.3 + 0.7 * on(f, k === 0 ? q.bigger : k === 1 ? q.s17 : q.smaller, 8)}><circle r={r} fill={col} stroke={INK} strokeWidth={8} /><text y={r * 0.3} textAnchor="middle" style={BB(Math.max(40, r * 0.9))} fill={INK}>{s}</text>{lab && <Tag x={0} y={-r - 60} t={lab} s={0.6} fill={C.paper} />}</g>)}
          <Tag x={960} y={110} t="IT'S JUST HABIT — BUT IT SHOWS THE UNIT SIZE" s={0.75} fill={C.paper} o={on(f, q.habit, 8)} />
          <Tag x={1500} y={400} t="PART OF THE AIRPORT MYSTERY" s={0.6} fill="#B8F0A0" o={on(f, q.explains, 8)} />
        </g>
      })()}
      <WGrade id="fxp" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s11} /><Flash f={f} at={q.s12 - 4} /><Flash f={f} at={q.s13 - 4} /><Flash f={f} at={q.s15 - 4} /><Flash f={f} at={q.s17 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fx-market (s18–s25)
const KM = {
  s18: 's18', who: 's18:who', sets: 's18:sets', prices: 's18:prices',
  s19: 's19', not: 's19:not', person: 's19:person', government: 's19:government', office: 's19:office', most: 's19:most', currencies: 's19:currencies',
  s20: 's20', foreign: 's20:foreign', market: 's20:market', banks: 's20:banks', companies: 's20:companies', investors: 's20:investors', travellers: 's20:travellers', swap: 's20:swap', another: 's20:another',
  s21: 's21', biggest: 's21:biggest', earth: 's21:earth', april: 's21:april', traded: 's21:traded', nine: 's21:nine', trillion: 's21:trillion', day: 's21:day',
  s22: 's22', works: 's22:works', two: 's22:two', steps: 's22:steps',
  s23: 's23', one: 's23:one', more: 's23:more', want: 's23:want', buy: 's23:buy', yen: 's23:yen', price: 's23:price', up: 's23:up',
  s24: 's24', two24: 's24:two', yen24: 's24:yen', buy24: 's24:buy', price24: 's24:price', sell: 's24:sell', down: 's24:down',
  s25: 's25', every: 's25:every', movement: 's25:movement', comes: 's25:comes', back: 's25:back',
}
const Market: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM)
  const shot = cut(f, [[0, 'desk'], [q.s20 - 4, 'floor'], [q.s21 - 4, 'globe'], [q.s23 - 4, 'steps']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'desk' && (() => {
        // # a single official at a PRICE OFFICE desk with a rubber stamp — the desk is crossed out; NOT ONE PERSON
        return <g>
          <rect width={W} height={H} fill="#EEE8DC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9A8A70" />
          <Cast who="lawyer" pose={act(f, [[q.s18, 'idle', 'neutral'], [q.sets, 'present', 'smiling'], [q.not, 'shrug', 'neutral']])} at={P(960, FL - 60, 0.72)} f={f} seed={3} />
          <g transform="translate(960 960)"><rect x={-360} y={-260} width={720} height={40} fill={C.wood} stroke={INK} strokeWidth={6} /><rect x={-320} y={-220} width={40} height={220} fill={C.wood2} /><rect x={280} y={-220} width={40} height={220} fill={C.wood2} /><g transform="translate(0 -620)"><rect x={-200} y={-50} width={400} height={100} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(40)} fill={INK}>CURRENCY PRICE OFFICE</text></g></g>
          <path d="M500 200 L1420 960 M1420 200 L500 960" stroke={C.red} strokeWidth={20} opacity={on(f, q.office, 10)} />
          <Tag x={960} y={110} t="WHO SETS THESE PRICES?" s={0.9} fill={C.paper} o={on(f, q.who, 8) * (1 - on(f, q.s19, 8))} />
          <Tag x={960} y={110} t="NOT ONE PERSON · NOT ONE OFFICE" s={0.9} fill="#FFD0C8" o={on(f, q.person, 8)} />
        </g>
      })()}
      {shot === 'floor' && (() => {
        // # a giant trading floor: rows of desks with BANK / COMPANY / INVESTOR / TRAVELLER signs; notes fly between them
        const who = [['BANKS', q.banks], ['COMPANIES', q.companies], ['INVESTORS', q.investors], ['TRAVELLERS', q.travellers]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          <rect x={0} y={200} width={W} height={120} fill="#0A1408" />{Array.from({ length: 10 }, (_, k) => <text key={k} x={((k * 260 - f * 3) % 2400 + 2400) % 2400 - 200} y={280} style={BB(46)} fill={k % 2 ? '#5AE08A' : '#FF8A7A'}>{['USD/JPY 158.0', 'GBP/USD 1.34', 'EUR/USD 1.16', 'USD/KRW 1360', 'USD/CHF 0.80'][k % 5]}</text>)}
          {who.map(([t, at], k) => <g key={t} transform={`translate(${300 + k * 440} 760)`} opacity={on(f, at, 8)}><rect x={-180} y={-40} width={360} height={40} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={-140} y={-160} width={120} height={110} rx={8} fill="#2A2E3A" stroke={INK} strokeWidth={3} /><rect x={20} y={-160} width={120} height={110} rx={8} fill="#2A2E3A" stroke={INK} strokeWidth={3} /><Tag x={0} y={-220} t={t} s={0.6} fill={C.paper} /><Mini x={0} y={100} s={2.6} c={MINI_C[k * 2]} skin={MINI_SKIN[k]} hair={MINI_HAIR[k]} bob={-Math.abs(Math.sin(f / 4 + k)) * 6} /></g>)}
          {f > q.swap && Array.from({ length: 8 }, (_, k) => { const t = ((f - q.swap) / 30 + k / 8) % 1; const a = k % 4; const b = (k + 1 + (k % 2)) % 4; return <Note key={k} x={lerp(300 + a * 440, 300 + b * 440, t)} y={560 - Math.sin(t * Math.PI) * 180} s={0.35} sym={['$', '¥', '£', '€'][k % 4]} col={[FX.usd, FX.jpy, FX.gbp, FX.krw][k % 4]} r={t * 360} /> })}
          <Tag x={960} y={110} t="THE FOREIGN EXCHANGE MARKET" s={0.9} fill={C.gold} o={on(f, q.foreign, 8)} />
        </g>
      })()}
      {shot === 'globe' && (() => {
        // # a spinning globe wrapped in flowing note-ribbons; a counter $9.6 TRILLION A DAY (Apr 2025)
        const n = lerp(0, 9.6, span(f, q.traded, q.day))
        return <g>
          <rect width={W} height={H} fill="#0E1430" />
          <g transform="translate(700 560)"><circle r={320} fill="#2A6AC8" stroke={INK} strokeWidth={8} />{[[-140, -100, 110], [100, 40, 140], [-60, 160, 80]].map(([x, y, r], k) => <ellipse key={k} cx={x + Math.sin(f / 40) * 30} cy={y} rx={r} ry={r * 0.7} fill="#5AC88A" stroke={INK} strokeWidth={4} />)}{Array.from({ length: 10 }, (_, k) => { const a = f / 30 + (k / 10) * Math.PI * 2; return <Note key={k} x={Math.cos(a) * 400} y={Math.sin(a) * 140} s={0.35} sym={['$', '¥', '£', '€'][k % 4]} col={[FX.usd, FX.jpy, FX.gbp, FX.krw][k % 4]} o={Math.sin(a) > -0.2 ? 1 : 0.3} /> })}</g>
          <Board x={1460} y={500} w={700} h={280} c="#0A1E2A"><text x={0} y={-80} textAnchor="middle" style={BB(40)} fill="#9AF0E0">TRADED · EVERY DAY · APRIL 2025</text><text x={0} y={60} textAnchor="middle" style={BB(130)} fill={C.gold}>${n.toFixed(1)}T</text></Board>
          <Tag x={1460} y={200} t="THE BIGGEST MARKET ON EARTH" s={0.75} fill={C.paper} o={on(f, q.biggest, 8)} />
        </g>
      })()}
      {shot === 'steps' && (() => {
        // # STEP 1: a crowd of buyers on the left pushes a ¥ price arrow up a pole; STEP 2: sellers pile on the right and it
        //   slides down; then both STEPS framed — every move comes back to these two
        const s2 = f >= q.s24
        const lvl = s2 ? lerp(0.85, 0.2, on(f, q.down, 24)) : lerp(0.45, 0.85, on(f, q.up, 24))
        const nBuy = s2 ? 3 : Math.round(lerp(3, 10, on(f, q.more, 30)))
        const nSell = s2 ? Math.round(lerp(3, 10, on(f, q.sell, 30))) : 3
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(960 960)"><rect x={-20} y={-760} width={40} height={760} fill="#9AA4B0" stroke={INK} strokeWidth={4} /><g transform={`translate(0 ${-lvl * 740})`}><rect x={-140} y={-50} width={280} height={100} rx={14} fill={FX.jpy} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>¥ PRICE</text></g></g>
          {Array.from({ length: nBuy }, (_, k) => <g key={`b${k}`}><Mini x={240 + (k % 5) * 90} y={FL + 30 - Math.floor(k / 5) * 60} s={2.4} c="#5AC88A" skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} /></g>)}
          {Array.from({ length: nSell }, (_, k) => <g key={`s${k}`}><Mini x={1320 + (k % 5) * 90} y={FL + 30 - Math.floor(k / 5) * 60} s={2.4} c="#E85A5A" skin={MINI_SKIN[(k + 2) % 5]} hair={MINI_HAIR[(k + 1) % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} /></g>)}
          <Tag x={420} y={700} t="BUYERS OF ¥" s={0.6} fill="#B8F0A0" /><Tag x={1500} y={700} t="SELLERS OF ¥" s={0.6} fill="#FFD0C8" />
          <Board x={480} y={150} w={620} h={110} c={C.navy} o={on(f, q.s23, 8) * (s2 ? 0.4 : 1)}><text x={0} y={36} textAnchor="middle" style={BB(42)} fill={C.gold}>STEP 1 · MORE BUYERS → PRICE UP</text></Board>
          <Board x={1440} y={150} w={660} h={110} c={C.navy} o={on(f, q.s24, 8)}><text x={0} y={36} textAnchor="middle" style={BB(42)} fill={C.gold}>STEP 2 · MORE SELLERS → DOWN</text></Board>
          {f >= q.s25 && <Tag x={960} y={330} t="EVERY MOVE COMES BACK TO THESE TWO STEPS" s={0.7} fill="#FFF0D8" o={on(f, q.movement, 8)} />}
        </g>
      })()}
      <WGrade id="fxm" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s19} /><Flash f={f} at={q.s20 - 4} /><Flash f={f} at={q.s21 - 4} /><Flash f={f} at={q.s23 - 4} /><Flash f={f} at={q.s24} />
    </g>
  )
}

// ------------------------------------------------------------ fx-yen49 (s26–s34)
const KY = {
  s26: 's26', raises: 's26:raises', question: 's26:question', supply: 's26:supply', demand: 's26:demand', why: 's26:why', fiftyeight: 's26:fiftyeight', not: 's26:not', two: 's26:two',
  s27: 's27', answer: 's27:answer', choice: 's27:choice', long: 's27:long', ago: 's27:ago',
  s28: 's28', second: 's28:second', war: 's28:war', april: 's28:april', fortynine: 's28:fortynine', fixed: 's28:fixed', sixty: 's28:sixty', dollar: 's28:dollar',
  s29: 's29', stayed: 's29:stayed', twenty: 's29:twenty', years: 's29:years', old: 's29:old', system: 's29:system', broke: 's29:broke', seventyone: 's29:seventyone',
  s30: 's30', seventythree: 's30:seventythree', floated: 's30:floated', moving: 's30:moving', supply30: 's30:supply',
  s31: 's31', look: 's31:look', happened: 's31:happened', number: 's31:number',
  s32: 's32', bought: 's32:bought', sixty32: 's32:sixty', today: 's32:today', buys: 's32:buys', fiftyeight32: 's32:fiftyeight',
  s33: 's33', yen: 's33:yen', weaker: 's33:weaker', against: 's33:against', stronger: 's33:stronger',
  s34: 's34', each: 's34:each', twice: 's34:twice', dollars: 's34:dollars', nineteen: 's34:nineteen',
}
const Yen49: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KY)
  const shot = cut(f, [[0, 'q'], [q.s28 - 4, 'fixed'], [q.s30 - 4, 'float'], [q.s31 - 4, 'compare'], [q.s33 - 4, 'strong']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'q' && (() => {
        // # a scale with $1 vs a big pink pile labelled 158; a ghost alternative "2?" pile flickers; then an old sepia clock
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(760 560)"><path d="M0 -40 V320 M-160 320 H160" stroke={INK} strokeWidth={12} /><path d="M-300 -40 H300" stroke={INK} strokeWidth={10} /><Note x={-300} y={-90} s={0.9} sym="$" col={FX.usd} amt="1" />{Array.from({ length: 12 }, (_, k) => <Note key={k} x={300} y={-80 - k * 12} s={0.55} sym="¥" col={FX.jpy} />)}<text x={300} y={-260} textAnchor="middle" style={BB(70)} fill={INK}>158</text></g>
          <g transform="translate(1500 500)" opacity={on(f, q.two, 8) * (0.5 + 0.5 * Math.sin(f / 4))}><Note x={0} y={0} s={0.55} sym="¥" col={FX.jpy} /><Note x={0} y={-14} s={0.55} sym="¥" col={FX.jpy} /><text y={-90} textAnchor="middle" style={BB(90)} fill={C.grey}>2?</text></g>
          <Tag x={960} y={110} t="WHY 158 — AND NOT, SAY, 2?" s={0.9} fill={C.paper} o={on(f, q.why, 8)} />
          {f >= q.s27 && <Tag x={960} y={900} t="THE ANSWER: A CHOICE MADE LONG AGO" s={0.75} fill="#FFF0D8" o={on(f, q.choice, 8)} />}
        </g>
      })()}
      {shot === 'fixed' && (() => {
        // # sepia 1949: a post-war street, a price board NAILED in place: ¥360 = $1; calendar pages flutter for 20+ years; then
        //   1971 the nails pop out and the board cracks — OLD SYSTEM BROKE DOWN
        const broke = on(f, q.broke, 16)
        return <g>
          <rect width={W} height={H} fill="#E8D8B8" />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 250} y={420 + rr(k) * 100} width={220} height={560} fill={['#C8B090', '#B8A080', '#D8C0A0'][k % 3]} stroke={INK} strokeOpacity={0.4} strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A89070" />
          <g transform={`translate(960 460) rotate(${broke * 8})`}><rect x={-420} y={-160} width={840} height={320} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={8} /><text y={-50} textAnchor="middle" style={BB(46)} fill={INK}>FIXED RATE</text><text y={80} textAnchor="middle" style={BB(130)} fill={C.red}>¥360 = $1</text>{[[-380, -120], [380, -120], [-380, 120], [380, 120]].map(([x, y], k) => <g key={k} transform={`translate(${x + (k % 2 ? 1 : -1) * broke * 60} ${y - broke * 40})`}><circle r={16} fill="#8A8A90" stroke={INK} strokeWidth={4} /></g>)}{broke > 0.3 && <path d="M-60 -160 L-20 -40 L-80 60 L-30 160" stroke={INK} strokeWidth={8} fill="none" />}</g>
          <Calendar x={260} y={200} top={f < q.s29 ? 'APRIL' : 'YEAR'} big={f < q.s29 ? '1949' : String(Math.round(lerp(1949, 1971, span(f, q.stayed, q.seventyone))))} c={C.red} s={0.85} />
          <Tag x={960} y={820} t="AFTER THE SECOND WORLD WAR" s={0.7} fill={C.paper} o={on(f, q.war, 8) * (1 - on(f, q.s29, 8))} />
          <Tag x={960} y={820} t="1971: THE OLD FIXED SYSTEM BROKE DOWN" s={0.7} fill="#FFD0C8" o={broke} />
        </g>
      })()}
      {shot === 'float' && (() => {
        // # 1973: the price board is tied to a balloon and bobs up and down with SUPPLY & DEMAND winds
        return <g>
          <Grad id="fyf-sky" top="#9AD4FF" bottom="#E8F6FF" />
          {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={(k * 460 + f) % 2200 - 140} cy={160 + (k % 3) * 70} rx={160} ry={50} fill="#FFFFFF" opacity={0.7} />)}
          <g transform={`translate(960 ${520 + Math.sin(f / 18) * 120})`}><ellipse cx={0} cy={-300} rx={160} ry={190} fill={C.red} stroke={INK} strokeWidth={6} /><path d="M0 -110 V-20" stroke={INK} strokeWidth={4} /><rect x={-220} y={-20} width={440} height={140} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={70} textAnchor="middle" style={BB(70)} fill={INK}>¥ PRICE</text></g>
          <Calendar x={260} y={200} top="SINCE" big="1973" c={C.blue} s={0.85} />
          <Tag x={480} y={600} t="SUPPLY ↑" s={0.7} fill="#B8F0A0" o={on(f, q.supply30, 8)} /><Tag x={1440} y={760} t="DEMAND ↓" s={0.7} fill="#FFD0C8" o={on(f, q.supply30 + 10, 8)} />
          <Tag x={960} y={1000} t="FLOATING WITH SUPPLY AND DEMAND" s={0.75} fill={C.paper} o={on(f, q.floated, 8)} />
        </g>
      })()}
      {shot === 'compare' && (() => {
        // # two scales side by side: 1949 $1 ↔ ¥360 (tall pink pile) · TODAY $1 ↔ ¥158 (shorter pile)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          {[['1949', 360, q.s32, '#E8D8B8'], ['TODAY', 158, q.today, '#EEF2F8']].map(([t, v, at, bg], k) => <g key={t as string} transform={`translate(${520 + k * 880} 0)`} opacity={0.35 + 0.65 * on(f, at as number, 8)}><rect x={-380} y={140} width={760} height={820} rx={20} fill={bg as string} stroke={INK} strokeWidth={5} /><Note x={-160} y={860} s={0.8} sym="$" col={FX.usd} amt="1" /><text x={10} y={880} textAnchor="middle" style={BB(70)} fill={INK}>=</text>{Array.from({ length: Math.round((v as number) / 14) }, (_, j) => <Note key={j} x={190} y={880 - j * 24} s={0.55} sym="¥" col={FX.jpy} />)}<text y={230} textAnchor="middle" style={BB(56)} fill={INK}>{t as string} · ¥{v as number}</text></g>)}
          <Tag x={960} y={60} t="NOW LOOK AT WHAT HAPPENED TO THE NUMBER" s={0.7} fill={C.paper} o={on(f, q.look, 8)} />
        </g>
      })()}
      {shot === 'strong' && (() => {
        // # a weightlifter yen coin flexing: NOT WEAKER — STRONGER; each ¥ buys more than 2× the dollars of 1949
        return <g>
          <Grad id="fys-sky" top="#FFC89A" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform={`translate(700 600) scale(${1 + 0.06 * Math.sin(f / 5)})`}><circle r={220} fill={FX.jpy} stroke={INK} strokeWidth={10} /><text y={70} textAnchor="middle" style={BB(220)} fill={INK}>¥</text><path d="M-220 0 Q-360 -60 -340 -220 M220 0 Q360 -60 340 -220" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" /><circle cx={-340} cy={-240} r={44} fill={MINI_SKIN[0]} stroke={INK} strokeWidth={5} /><circle cx={340} cy={-240} r={44} fill={MINI_SKIN[0]} stroke={INK} strokeWidth={5} /></g>
          <g transform="translate(1440 320)" opacity={on(f, q.weaker, 8)}><rect x={-240} y={-60} width={480} height={120} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill={C.grey}>WEAKER</text><path d="M-220 0 H220" stroke={C.red} strokeWidth={12} opacity={on(f, q.stronger, 8)} /></g>
          <g transform={`translate(1440 520) scale(${pop(f, q.stronger)})`}><rect x={-260} y={-70} width={520} height={140} rx={14} fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" style={BB(80)} fill={INK}>STRONGER</text></g>
          <Tag x={1440} y={760} t="EACH ¥ BUYS 2×+ THE DOLLARS IT DID IN 1949" s={0.55} fill={C.paper} o={on(f, q.twice, 8)} />
        </g>
      })()}
      <WGrade id="fxy" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s28 - 4} /><Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s31 - 4} /><Flash f={f} at={q.s33 - 4} />
    </g>
  )
}

export const FXX_A = [
  makePiece('fxr-hook', 'Alive redraw, s1–s8: a plane lands past Tokyo red lanterns; you hand a $100 note across an airport exchange counter with a USD → JPY 158.00 board and a pink stack of yen slides back, YOU GET ¥15,800; a red double-decker passes a clock tower in LONDON as $100 → ≈ £75 in three purple notes; at a hotel desk a tall ¥ pile and a tiny £ pile, JAPAN\'S MONEY: WEAK? / BRITAIN\'S: STRONG?, then ¥15,800 stamped TELLS ALMOST NOTHING, BANKER and TRADER crossed out; a world map with a plane hopping 1 · WHAT A CURRENCY PRICE IS → 2 · WHY SOME HAVE BIG NUMBERS → 3 · 4 FORCES PUSH IT UP & DOWN → 4 · ONE TEST', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s2:yen', 'pop', 0.05], ['s5:nothing', 'tick', 0.05]] }),
  makePiece('fxr-price', 'Alive redraw, s9–s17: a street market of APPLES, OIL, SHOES and a CURRENCY stall of $ ¥ £ € notes with shoppers strolling, AND ANYTHING BOUGHT AND SOLD HAS A PRICE; a giant yellow swing tag on a $1 note, EXCHANGE RATE — HOW MUCH OF ONE CURRENCY BUYS ONE UNIT OF ANOTHER; NOV 6 2026 two balances, $1 ≈ ¥158 (a pink pile) and £1 ≈ $1.34 (a $1 note plus 34¢ coins); a signpost with HOW MANY ¥ BUY $1 → and ← HOW MANY $ BUY £1, WRITTEN IN OPPOSITE DIRECTIONS; three coins of shrinking size £ (BIGGER UNIT), $, ¥ (MUCH SMALLER), PART OF THE AIRPORT MYSTERY', {
    mood: 'light', Component: Price, beats: Object.values(KP), sfx: [['s12:exchange', 'pop', 0.05]] }),
  makePiece('fxr-market', 'Alive redraw, s18–s25: a lone official at a CURRENCY PRICE OFFICE desk crossed out in red, NOT ONE PERSON · NOT ONE OFFICE; a dark trading floor under a scrolling rates ticker with BANKS / COMPANIES / INVESTORS / TRAVELLERS desks tossing spinning notes, THE FOREIGN EXCHANGE MARKET; a globe ringed by orbiting notes, TRADED · EVERY DAY · APRIL 2025 $9.6T, THE BIGGEST MARKET ON EARTH; a ¥ PRICE tag on a pole pushed up by a growing green crowd of BUYERS (STEP 1 · MORE BUYERS → PRICE UP) then sliding down as red SELLERS pile in (STEP 2 · MORE SELLERS → DOWN), EVERY MOVE COMES BACK TO THESE TWO STEPS', {
    mood: 'light', Component: Market, beats: Object.values(KM), sfx: [['s21:trillion', 'pop', 0.05], ['s23:up', 'pop', 0.04]] }),
  makePiece('fxr-yen49', 'Alive redraw, s26–s34: a scale with $1 against a pink 158 pile and a flickering ghost "2?" pile, WHY 158 — AND NOT, SAY, 2?, THE ANSWER: A CHOICE MADE LONG AGO; a sepia post-war street with a nailed FIXED RATE ¥360 = $1 board as the calendar runs 1949 → 1971 and the nails pop and it cracks, THE OLD FIXED SYSTEM BROKE DOWN; SINCE 1973 the ¥ PRICE board hangs from a red balloon bobbing in SUPPLY ↑ / DEMAND ↓ winds, FLOATING; two panels 1949 · ¥360 (tall pile) vs TODAY · ¥158 (short pile); a flexing ¥ coin with arms, WEAKER struck out, STRONGER, EACH ¥ BUYS 2×+ THE DOLLARS IT DID IN 1949', {
    mood: 'light', Component: Yen49, beats: Object.values(KY), sfx: [['s29:broke', 'tick', 0.05], ['s33:stronger', 'pop', 0.05]] }),
]
