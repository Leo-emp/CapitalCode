// ============================================================
// "How to Invest Your First $1,000": the five steps (s4–s31). Same rules as the hook (invest.tsx):
// each shot acts out its line, the $100 buddies carry the jokes, the hero appears only on "you" lines.
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { TitleCard, Phone, HomeDesk, DeskTop, ShopStreet, BankHall, Study, SunRoom, Kitchen, KitchenTable, Coffee } from '../heropay/sets'
import { Calendar } from '../heropay/props'
import { Check, XMark, Sparkle, MoneyTree, Zzz } from '../goals25/props'
import { FL, NightRoom, PlanRoom, Bedroom } from '../goals25/sets'
import { P, still, beat, S, pop, spring, H } from '../goals25/kit'
import { NewsTV, ChartScreen } from '../btc1207/props'
import { Buddy, GoldBar, Site, StockBox, Basket, FundJar, MiniSkyline, Globe, BondBox, FeeMonster, Dial, LittleCar, MarketHall, BrokerStreet, RoadTrip, WallClock, BB, INK, Glow, GREEN, BUTTER, RED, GOLD } from './props'

const ease = (f: number, a: number, d: number) => clamp01((f - a) / d)
// # owner 2026-12-08: let every animation FINISH before the cut: progress from a to (next cut - pad)
const fin = (f: number, a: number, b: number, pad = 10) => clamp01((f - a) / Math.max(6, b - pad - a))
const Tag: React.FC<{ x: number; y: number; t: string; k: number; col?: string; size?: number }> = ({ x, y, t, k, col = BUTTER, size = 56 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <rect x={-(t.length * size * 0.26 + 30)} y={-size * 0.7} width={t.length * size * 0.52 + 60} height={size * 1.3} rx={size * 0.4} fill={col} stroke={INK} strokeWidth={7} />
    <text y={size * 0.34} textAnchor="middle" fill={INK} style={BB(size)}>{t}</text>
  </g>
)

// ============================================================ STEP ONE (s4-s8): open a brokerage account
const IStep1: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), s5 = c('s5'), account = c('s5:account'), s6 = c('s6'), buy = c('s6:buy'), sell = c('s6:sell'), stocks = c('s6:stocks'), etfs = c('s6:etfs')
  const s7 = c('s7'), rh = c('s7:robinhood'), fi = c('s7:fidelity'), va = c('s7:vanguard'), cs = c('s7:schwab'), us = c('s7:united')
  const s8 = c('s8'), low = c('s8:low'), fees = c('s8:fees'), avail = c('s8:available'), country = c('s8:country')
  const shot = cut(f, [[s4, 'title'], [s5, 'open'], [s6, 'market'], [s7, 'street'], [s8, 'choose']])
  if (shot === 'title') return <Shot cam={still()}>
    <TitleCard id="i1t" t={f} k={pop(f, s4, 8)} label="STEP ONE" bg={['#6AB4F4', '#1F5FB8']}>
      <g transform={`scale(${1.2 * spring(f, s4 + 4)})`}><Phone x={0} y={60} s={0.9}><rect x={0} y={0} width={200} height={380} fill="#EAF4FF" /><rect x={50} y={90} width={100} height={200} rx={8} fill="#6A3A22" stroke={INK} strokeWidth={5} /><circle cx={130} cy={190} r={8} fill={GOLD} /></Phone>
        <Buddy x={170} y={250} s={0.7} t={f} mood="happy" /></g>
    </TitleCard>
  </Shot>
  if (shot === 'open') {
    // # at your desk you tap OPEN ACCOUNT; the phone's door swings open and a buddy peeks out of the light
    const pose = act(f, [[s5, 'phone', 'thinking'], [account, 'point', 'smiling']])
    const door = ease(f, account, 14)
    return <Shot cam={still()}>
      <HomeDesk id="i1o" t={f} />
      <Cast who="hero" pose={pose} at={P(220, FL - 4, H)} f={f} />
      <g transform={`translate(700 860) rotate(4) scale(${1.5 + 0.06 * spring(f, account)})`}>
        <Phone x={0} y={0}>
          <rect x={0} y={0} width={200} height={380} fill="#F2F7FF" />
          <rect x={0} y={0} width={200} height={60} fill="#1F5FB8" /><text x={100} y={40} textAnchor="middle" fill="#FFFFFF" style={BB(26, 2)}>BROKERAGE</text>
          <rect x={40} y={90} width={120} height={210} fill="#FFF6C8" />
          <g transform={`translate(40 90) scale(${1 - 0.9 * door} 1)`}><rect x={0} y={0} width={120} height={210} rx={6} fill="#6A3A22" stroke={INK} strokeWidth={4} /><circle cx={100} cy={110} r={7} fill={GOLD} /></g>
          <rect x={30} y={316} width={140} height={44} rx={22} fill={door > 0 ? GREEN : '#1F5FB8'} /><text x={100} y={346} textAnchor="middle" fill="#FFFFFF" style={BB(22, 2)}>OPEN ACCOUNT</text>
        </Phone>
        {door > 0.4 && <g transform={`translate(-30 ${110 - 60 * ease(f, account + 8, 10)})`}><Buddy x={0} y={0} s={0.42} t={f} mood="happy" /></g>}
      </g>
      <Glow id="i1o-g" x={700} y={800} r={300} c="#FFF6C8" o={0.4 * door} />
      <Grade id="i1o-gr" tint="#FFB86A" tintO={0.03} vig={0.3} />
    </Shot>
  }
  if (shot === 'market') {
    // # inside the brokerage: a market hall of STOCKS and ETFS; one buddy BUYS a box, another SELLS one back
    const b1 = ease(f, buy, 16), b2 = ease(f, sell, 16)
    return <Shot cam={still()}>
      <MarketHall id="i1m" t={f} />
      <g opacity={1}><rect x={60} y={1080} width={960} height={70} rx={16} fill="#C88A4A" stroke={INK} strokeWidth={7} /><rect x={80} y={1150} width={920} height={FL - 1150} fill="#A8703A" stroke={INK} strokeWidth={6} /></g>
      <Buddy x={300} y={1090} s={0.9} t={f} mood="happy" tool="none" />
      {b1 > 0 && <StockBox x={lerp(560, 380, b1)} y={lerp(1060, 860, b1)} s={0.9} i={2} />}
      <Buddy x={760} y={1090} s={0.9} t={f + 7} mood={b2 > 0 ? 'proud' : 'happy'} flip />
      {b2 > 0 && b2 < 1 && <StockBox x={lerp(700, 560, b2)} y={lerp(860, 1060, b2)} s={0.9} i={5} />}
      {b2 >= 1 && <g transform="translate(680 840)"><circle r={36} fill={GOLD} stroke={INK} strokeWidth={5} /><text y={13} textAnchor="middle" fill="#B07A10" style={BB(40)}>$</text></g>}
      <Tag x={300} y={720} t="BUY" k={pop(f, buy, 6)} col={GREEN} />
      <Tag x={760} y={720} t="SELL" k={pop(f, sell, 6)} col="#FF8A6A" />
      <Sparkle x={290} y={600} k={ease(f, stocks, 16)} /><Sparkle x={790} y={600} k={ease(f, etfs, 16)} />
      <Grade id="i1m-gr" tint="#FFB86A" tintO={0.03} vig={0.26} />
    </Shot>
  }
  if (shot === 'street') {
    // # the four popular platforms as shops on one street; each sign lights as it is named; buddies window-shop
    const lit = [rh, fi, va, cs].map((w) => pop(f, w, 6))
    return <Shot cam={still()}>
      <BrokerStreet id="i1s" t={f} names={['ROBINHOOD', 'FIDELITY', 'VANGUARD', 'CHARLES SCHWAB']} lit={lit} />
      {[0, 1, 2].map((i) => <Buddy key={i} x={((f - s7) * 4 + i * 150) % 1200 - 60} y={FL - 6} s={0.8} t={f + i * 5} walk={f + i * 3} mood="happy" />)}
      <g opacity={pop(f, us, 8)} transform={`translate(960 ${FL - 20})`}>
        <path d="M0 0 V-300" stroke={INK} strokeWidth={10} />
        <g transform="translate(0 -300)"><rect x={0} y={0} width={170} height={110} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5, 6].map((r) => r % 2 === 0 && <rect key={r} x={0} y={r * 15.7} width={170} height={15.7} fill="#D83A3A" />)}
          <rect x={0} y={0} width={76} height={62} fill="#2A4A9A" /></g>
      </g>
      <Grade id="i1s-gr" tint="#8AD0FF" tintO={0.03} vig={0.26} />
    </Shot>
  }
  // # choose: a fee monster munches a buddy's corner outside the HIGH FEES shop (X); LOW FEES gets a tick; a globe pins YOUR COUNTRY
  const pose = act(f, [[s8, 'think', 'thinking'], [low, 'point', 'smiling'], [country, 'thumbsUp', 'smug']])
  return <Shot cam={still()}>
    <ShopStreet id="i1c" t={f} />
    <FeeMonster x={820} y={FL - 10} s={1.35} t={f} />
    <Buddy x={980} y={FL - 6} s={0.75} t={f} mood="worried" flip r={-6} />
    <XMark x={820} y={1020} s={1.4} k={pop(f, fees, 8)} />
    <g transform="translate(520 300)" opacity={pop(f, low - 4, 8)}><Tag x={0} y={0} t="LOW FEES" k={1} col={GREEN} size={64} /><Check x={250} y={0} s={1.2} k={pop(f, fees, 8)} /></g>
    <g opacity={pop(f, avail, 8)} transform={`translate(640 590) scale(${spring(f, avail)})`}>
      <Globe x={0} y={0} s={0.85} spin={(f - avail) / 300} />
      <g transform="translate(30 -50)"><path d="M0 0 C-22 -30 -22 -54 0 -64 C22 -54 22 -30 0 0 Z" fill={RED} stroke={INK} strokeWidth={5} /><circle cy={-44} r={9} fill="#FFFFFF" /></g>
      <Check x={150} y={-110} s={1.1} k={pop(f, country, 8)} />
    </g>
    <Cast who="hero" pose={pose} at={P(220, FL - 4, H)} f={f} />
    <Grade id="i1c-gr" tint="#FFB86A" tintO={0.03} vig={0.28} />
  </Shot>
}

// ============================================================ STEP TWO (s9-s14): choose your investments
const IStep2: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), s10 = c('s10'), s11 = c('s11'), index = c('s11:index'), etfs = c('s11:etfs'), start = c('s11:start')
  const s12 = c('s12'), around = c('s12:around'), largest = c('s12:largest'), one = c('s12:one'), purchase = c('s12:purchase')
  const s13 = c('s13'), voo = c('s13:voo'), spy = c('s13:spy'), s14 = c('s14'), company = c('s14:company'), well = c('s14:well')
  const shot = cut(f, [[s9, 'title'], [s10, 'cart'], [s11, 'basket'], [s12, 'bus'], [s13, 'two'], [s14, 'tower']])
  if (shot === 'title') return <Shot cam={still()}>
    <TitleCard id="i2t" t={f} k={pop(f, s9, 8)} label="STEP TWO" bg={['#7AD88A', '#2E8A4A']}>
      <g transform={`scale(${1.1 * spring(f, s9 + 4)})`}><Basket x={0} y={200} s={0.9} n={12} /></g>
    </TitleCard>
  </Shot>
  if (shot === 'cart') {
    // # "choose your investments": you push a shopping cart down the STOCKS / ETFS aisles, a buddy riding in it
    const pose = act(f, [[s10, 'think', 'thinking']])
    return <Shot cam={still()}>
      <MarketHall id="i2c" t={f} />
      <Cast who="hero" pose={pose} at={P(260, FL - 4, H)} f={f} />
      <g transform={`translate(${640 + Math.sin((f - s10) / 10) * 6} ${FL - 10})`}>
        <ellipse cx={0} cy={6} rx={190} ry={16} fill="#00000030" />
        <Buddy x={10} y={-200} s={0.7} t={f} mood="happy" />
        <path d="M-170 -260 H170 L140 -60 H-140 Z" fill="#DDE4EE" fillOpacity={0.6} stroke={INK} strokeWidth={7} />
        {[-110, -50, 10, 70, 130].map((d) => <path key={d} d={`M${d} -260 L${d * 0.86} -60`} stroke={INK} strokeWidth={3} />)}
        <path d="M-170 -260 L-230 -330" stroke={INK} strokeWidth={9} />
        {[-110, 110].map((wx) => <circle key={wx} cx={wx} cy={-20} r={22} fill="#2A2A3A" stroke={INK} strokeWidth={5} />)}
      </g>
      {[[520, 820, 6], [660, 790, 14], [800, 820, 22]].map(([qx, qy, d]) => <g key={d} opacity={pop(f, s10 + d, 6)} transform={`translate(${qx} ${qy})`}><text textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={7} paintOrder="stroke" style={BB(90)}>?</text></g>)}
      <Grade id="i2c-gr" tint="#FFB86A" tintO={0.03} vig={0.28} />
    </Shot>
  }
  if (shot === 'basket') {
    // # "index funds and ETFs ... a great place to start": one big basket full of companies at a START line; buddies hop in
    const fill = fin(f, index, etfs)
    return <Shot cam={still()}>
      <SunRoom id="i2b" t={f} />
      <rect x={0} y={FL - 30} width={1080} height={40} fill="#FFFFFF" />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 80} y={FL - 30} width={40} height={20} fill={INK} />)}
      <g opacity={pop(f, start - 4, 8)} transform={`translate(540 ${360}) rotate(-2) scale(${spring(f, start - 4)})`}>
        <path d="M-420 0 H420" stroke={INK} strokeWidth={8} />
        <rect x={-300} y={-10} width={600} height={140} rx={20} fill={RED} stroke={INK} strokeWidth={8} />
        <text y={95} textAnchor="middle" fill="#FFFFFF" style={BB(110, 6)}>START</text>
      </g>
      <Basket x={560} y={FL - 30} s={1.6} n={16} k={fill} label="INDEX FUND" />
      {[0, 1].map((i) => { const k = ease(f, etfs + i * 8, 16); return <Buddy key={i} x={lerp(i ? 950 : 140, 480 + i * 160, k)} y={lerp(FL - 6, FL - 500, k) - Math.sin(k * Math.PI) * 220} s={0.75} t={f} mood="happy" o={k < 1 ? 1 : 0.0} /> })}
      {[0, 1].map((i) => ease(f, etfs + i * 8, 16) >= 1 && <Buddy key={`in${i}`} x={480 + i * 160} y={FL - 470} s={0.6} t={f + i * 4} mood="proud" />)}
      <Grade id="i2b-gr" tint="#FFE0A0" tintO={0.03} vig={0.26} />
    </Shot>
  }
  if (shot === 'bus') {
    // # an S&P 500 ETF = one bus packed with about five hundred big US companies; ONE ticket buys the whole ride
    const n = Math.round(lerp(0, 500, ease(f, around, 24)))
    const drive = fin(f, purchase + 4, s13)
    return <Shot cam={still()}>
      <ShopStreet id="i2s" t={f} />
      <g transform={`translate(${lerp(560, 1500, drive * drive)} ${FL - 20})`}>
        <ellipse cx={0} cy={10} rx={480} ry={24} fill="#00000030" />
        <rect x={-460} y={-560} width={900} height={520} rx={40} fill="#E83A3A" stroke={INK} strokeWidth={8} />
        <rect x={-460} y={-300} width={900} height={26} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        {[0, 1].map((r) => Array.from({ length: 6 }, (_, k) => <g key={`${r}-${k}`}>
          <rect x={-430 + k * 140} y={-530 + r * 260} width={120} height={180} rx={14} fill="#BFE4F6" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 4 }, (_, q) => <StockBox key={q} x={-400 + k * 140 + (q % 2) * 60} y={-430 + r * 260 + Math.floor(q / 2) * 70} s={0.42} i={k + q + r * 3} o={ease(f, s12 + 4 + (k + r * 6) * 2, 6)} />)}
        </g>))}
        <rect x={-120} y={-590} width={240} height={60} rx={14} fill={BUTTER} stroke={INK} strokeWidth={6} />
        <text y={-546} textAnchor="middle" fill={INK} style={BB(46, 2)}>S&P 500</text>
        {[-300, 300].map((wx) => <g key={wx} transform={`translate(${wx} -20) rotate(${drive * 900})`}><circle r={64} fill="#2A2A3A" stroke={INK} strokeWidth={7} /><circle r={26} fill="#AEB7C4" /></g>)}
      </g>
      <g opacity={pop(f, around, 6)} transform="translate(540 420)">
        <rect x={-240} y={-90} width={480} height={180} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <text y={20} textAnchor="middle" fill={INK} style={BB(120)}>{`${n}`}</text>
        <text y={70} textAnchor="middle" fill="#6A7488" style={BB(34, 2)}>COMPANIES</text>
      </g>
      {f >= one - 6 && <g transform={`translate(${lerp(180, 360, ease(f, one, 10))} ${FL - 6})`}>
        <Buddy x={0} y={0} s={0.85} t={f} mood="proud" />
        <g transform="translate(90 -190) rotate(-12)" opacity={pop(f, one, 6)}><rect x={-70} y={-36} width={140} height={72} rx={8} fill={BUTTER} stroke={INK} strokeWidth={5} strokeDasharray="0" /><text y={14} textAnchor="middle" fill={INK} style={BB(36, 2)}>1 TICKET</text></g>
      </g>}
      <Grade id="i2s-gr" tint="#FFB86A" tintO={0.03} vig={0.26} />
    </Shot>
  }
  if (shot === 'two') {
    // # two popular S&P 500 ETFs as two jars on pedestals in the bank hall: VOO (Vanguard) and SPY (SPDR)
    return <Shot cam={still()}>
      <BankHall id="i2v" t={f} />
      {[[300, voo, 'VOO', 'VANGUARD', '#B0303A'], [780, spy, 'SPY', 'SPDR', '#2E9AD8']].map(([x, w, tk, by, col], i) => <g key={i} opacity={pop(f, +w, 8)} transform={`translate(0 ${(1 - pop(f, +w, 8)) * 60})`}>
        <rect x={+x - 170} y={FL - 200} width={340} height={200} rx={14} fill="#F4EEE4" stroke={INK} strokeWidth={7} />
        <text x={+x} y={FL - 80} textAnchor="middle" fill={INK} style={BB(52, 3)}>{by as string}</text>
        <FundJar x={+x} y={FL - 200} s={0.95} label={tk as string} col={col as string}><MiniSkyline x={0} y={-30} s={1} /></FundJar>
        <Sparkle x={+x} y={FL - 700} k={ease(f, +w, 18)} />
      </g>)}
      <Buddy x={540} y={FL - 6} s={0.75} t={f} mood="happy" />
      <Grade id="i2v-gr" tint="#FFE0A0" tintO={0.03} vig={0.3} />
    </Shot>
  }
  // # "not relying on just one company": a tower on ONE company's stilt wobbles and falls; the buddies stand safe
  // # on a wide platform held up by many company pillars
  const fall = ease(f, company, 24)
  return <Shot cam={still()}>
    <Site id="i2w" t={f} />
    <g transform={`translate(260 ${FL}) rotate(${fall * fall * 70 + Math.sin((f - s14) / 3) * 4 * (1 - fall)})`}>
      <rect x={-14} y={-560} width={28} height={560} fill="#FF6A5A" stroke={INK} strokeWidth={5} />
      <rect x={-130} y={-640} width={260} height={90} rx={10} fill="#C88A4A" stroke={INK} strokeWidth={6} />
      <Buddy x={0} y={-640} s={0.6} t={f} mood="worried" />
    </g>
    <g transform={`translate(760 ${FL})`}>
      {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-250 + i * 92} y={-420} width={52} height={420} fill={['#FF6A5A', '#4A9AF0', '#FFC23A', '#6AD07A', '#B07AFF', '#2EC4B6'][i]} stroke={INK} strokeWidth={5} /></g>)}
      <rect x={-290} y={-470} width={580} height={60} rx={12} fill="#C88A4A" stroke={INK} strokeWidth={7} />
      {[0, 1, 2].map((i) => <Buddy key={i} x={-160 + i * 160} y={-470} s={0.62} t={f + i * 6} mood={f > well ? 'proud' : 'happy'} />)}
    </g>
    <XMark x={260} y={760} s={1.3} k={pop(f, company + 18, 8)} />
    <Check x={760} y={720} s={1.3} k={pop(f, well, 8)} />
    <Grade id="i2w-gr" tint="#FFB86A" tintO={0.04} vig={0.28} />
  </Shot>
}

// ============================================================ STEP THREE (s15-s20): divide your $1,000
const JARS = { sp: 250, intl: 590, bond: 900 }
const IStep3: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), s16 = c('s16'), divide = c('s16:divide'), s17 = c('s17'), stock = c('s17:stock'), consider = c('s17:consider'), portfolio = c('s17:portfolio')
  const s18 = c('s18'), seven = c('s18:seven'), two = c('s18:two'), intl = c('s18:international'), oneh = c('s18:one'), bond = c('s18:bond')
  const s19 = c('s19'), big = c('s19:big'), world = c('s19:world'), steadier = c('s19:steadier'), drops = c('s19:drops')
  const s20 = c('s20'), risk = c('s20:risk'), situation = c('s20:situation')
  const shot = cut(f, [[s15, 'title'], [s16, 'divide'], [s17, 'onebox'], [consider, 'spread'], [s18, 'jars'], [s19, 'own'], [s20, 'dial']])
  if (shot === 'title') return <Shot cam={still()}>
    <TitleCard id="i3t" t={f} k={pop(f, s15, 8)} label="STEP THREE" bg={['#FFB86A', '#E0662A']}>
      <g transform={`translate(0 -60) scale(${1.25 * spring(f, s15 + 4)})`}><FundJar x={-270} y={200} s={0.62} label="$700" col="#B0303A" /><Globe x={0} y={80} s={0.85} spin={f / 200} /><BondBox x={270} y={200} s={0.8} /></g>
    </TitleCard>
  </Shot>
  if (shot === 'divide') {
    // # kitchen table: the ten buddies in a row; a chalk line splits them 7 | 2 | 1
    const k = ease(f, divide, 14)
    return <Shot cam={still()}>
      <Kitchen id="i3d" t={f} />
      <KitchenTable x={540} y={1260} w={1040} />
      {Array.from({ length: 10 }, (_, i) => { const g = i < 7 ? 0 : i < 9 ? 1 : 2; return <Buddy key={i} x={80 + i * 88 + g * 50 * k} y={1262} s={0.72} t={f + i * 7} mood="happy" /> })}
      {[0, 1].map((j) => <path key={j} d={`M${j ? 905 : 700 + 25 * k} 860 V1260`} stroke="#FFFFFF" strokeWidth={10} strokeDasharray="22 16" opacity={k} />)}
      <Tag x={360} y={780} t="$700" k={pop(f, divide + 6, 6)} col={GREEN} /><Tag x={810} y={780} t="$200" k={pop(f, divide + 10, 6)} /><Tag x={990} y={640} t="$100" k={pop(f, divide + 14, 6)} col="#9AC8FF" size={44} />
      <Grade id="i3d-gr" tint="#FFB86A" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'onebox') {
    // # "all your money into one stock": all ten buddies squash into ONE small box that bulges and cracks
    const sq = ease(f, s17, 20)
    return <Shot cam={still()}>
      <PlanRoom id="i3o" t={f} />
      <g transform={`translate(540 ${FL - 10}) scale(${1 + 0.06 * Math.sin((f - stock) / 2) * ease(f, stock, 10)} 1)`}>
        <ellipse cx={0} cy={8} rx={300} ry={24} fill="#00000030" />
        {Array.from({ length: 10 }, (_, i) => <Buddy key={i} x={-220 + (i % 5) * 110} y={-220 - Math.floor(i / 5) * 140 + (1 - sq) * 200} s={0.62} t={f + i * 5} mood="worried" r={(i % 3 - 1) * 12} />)}
        <rect x={-280} y={-300} width={560} height={300} rx={16} fill="#FF6A5A" stroke={INK} strokeWidth={8} />
        <text y={-120} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={BB(90, 3)}>ONE STOCK</text>
        {ease(f, stock, 8) > 0 && <path d="M-60 -300 L-30 -230 L-70 -170 L-20 -100 L-50 0" stroke={INK} strokeWidth={8} fill="none" strokeLinejoin="round" />}
      </g>
      <Grade id="i3o-gr" tint="#FF8A6A" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'spread') {
    // # "build a diversified portfolio": the box bursts, buddies fly out into three different baskets
    const k = ease(f, consider, 22)
    const dest = (i: number) => (i < 4 ? [200 + (i % 4) * 60, 0] : i < 7 ? [470 + (i - 4) * 70, 1] : [780 + (i - 7) * 70, 2])
    return <Shot cam={still()}>
      <PlanRoom id="i3s" t={f} />
      {[200, 540, 880].map((x, j) => <Basket key={j} x={x} y={FL - 10} s={0.82} n={8} label={['US', 'WORLD', 'BONDS'][j]} col={['#C88A4A', '#5AAA6A', '#6A8ABA'][j]} />)}
      {Array.from({ length: 10 }, (_, i) => { const [dx] = dest(i); const kk = clamp01(k * 1.2 - i * 0.02); return <Buddy key={i} x={lerp(540, dx + 60, kk)} y={lerp(FL - 300, FL - 220, kk) - Math.sin(kk * Math.PI) * 360} s={0.5} t={f + i * 3} mood={kk >= 1 ? 'proud' : 'happy'} r={(1 - kk) * (i % 2 ? 30 : -30)} /> })}
      <Sparkle x={540} y={700} k={ease(f, portfolio, 18)} r={200} />
      <Grade id="i3s-gr" tint="#FFE0A0" tintO={0.03} vig={0.28} />
    </Shot>
  }
  if (shot === 'jars' || shot === 'own') {
    // # three funds: S&P 500 jar, the world globe jar, the BOND strongbox; buddies hop in 7, 2 and 1
    const hop = (i: number) => (i < 7 ? ease(f, seven + i * 3, 12) : i < 9 ? ease(f, two + (i - 7) * 4, 12) : ease(f, oneh + 4, 12))
    const target = (i: number) => (i < 7 ? [JARS.sp - 90 + (i % 4) * 60, FL - 260 - Math.floor(i / 4) * 80] : i < 9 ? [JARS.intl - 40 + (i - 7) * 80, FL - 260] : [JARS.bond, FL - 190])
    const quake = shot === 'own' ? ease(f, drops - 4, 6) * (1 - ease(f, drops + 30, 20)) : 0
    const sh = (amp: number) => Math.sin((f - drops) * 2.3) * amp * quake
    return <Shot cam={still()}>
      <BankHall id="i3j" t={f} />
      <g transform={`translate(${sh(10)} 0)`}>
        <FundJar x={JARS.sp} y={FL - 10} s={0.95} label="S&P 500" col="#B0303A" tilt={sh(1.4)}>{shot === 'own' && <MiniSkyline x={0} y={-30} s={1.05} k={ease(f, big, 16)} />}</FundJar>
        <g transform={`translate(${JARS.intl} ${FL - 10}) rotate(${sh(1.6)})`}>
          <ellipse cx={0} cy={6} rx={150} ry={16} fill="#00000030" />
          <Globe x={0} y={-150} s={1.15} spin={shot === 'own' ? (f - world) / 160 : 0} />
          <rect x={-120} y={-30} width={240} height={30} rx={8} fill="#5AAA6A" stroke={INK} strokeWidth={5} />
        </g>
      </g>
      <BondBox x={JARS.bond} y={FL - 10} s={0.9} open={shot === 'jars' ? ease(f, oneh, 8) * (1 - ease(f, bond + 6, 8)) : 0} />
      {shot === 'jars' && Array.from({ length: 10 }, (_, i) => { const k = hop(i); const [tx, ty] = target(i); return k > 0 && k < 1 ? <Buddy key={i} x={lerp(540, tx, k)} y={lerp(560, ty, k) - Math.sin(k * Math.PI) * 220} s={0.42} t={f} mood="happy" /> : null })}
      {Array.from({ length: 10 }, (_, i) => (shot === 'own' || hop(i) >= 1) && i < 9 && (() => { const [tx, ty] = target(i); return <Buddy key={`s${i}`} x={tx + sh(6)} y={ty} s={0.38} t={f + i * 5} mood={quake > 0 && i < 9 ? 'worried' : 'proud'} /> })())}
      <Tag x={JARS.sp} y={980} t="$700" k={pop(f, seven + 2, 6)} col={GREEN} />
      <Tag x={JARS.intl} y={980} t="$200" k={pop(f, intl, 6)} />
      <Tag x={JARS.bond} y={980} t="$100" k={pop(f, bond, 6)} col="#9AC8FF" />
      {shot === 'own' && <g>
        <Tag x={JARS.bond} y={860} t="STEADY" k={pop(f, steadier, 8)} col="#FFFFFF" size={44} />
        <g opacity={quake}><path d="M540 380 L600 520 L560 520 L640 700" stroke={RED} strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M610 680 L650 720 L660 660 Z" fill={RED} stroke={RED} strokeWidth={10} /></g>
        {ease(f, drops, 6) > 0 && <Buddy x={JARS.bond} y={FL - 190} s={0.4} t={f} mood="proud" />}
      </g>}
      <Grade id="i3j-gr" tint="#FFE0A0" tintO={0.03} vig={0.3} />
    </Shot>
  }
  // # "depends on your risk tolerance and financial situation": you turn a RISK dial and the three funds resize
  const v = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin((f - risk) / 14)) * ease(f, risk, 10)
  const pose = act(f, [[s20, 'think', 'thinking'], [risk, 'type', 'thinking'], [situation, 'point', 'smiling']])
  return <Shot cam={still()}>
    <Study id="i3r" t={f} />
    <Dial x={700} y={640} s={1.1} v={v} />
    <FundJar x={560} y={FL - 10} s={0.45 + 0.35 * v} label="S&P" col="#B0303A" />
    <Globe x={760} y={FL - 120} s={0.5} spin={f / 200} />
    <BondBox x={940} y={FL - 10} s={0.85 - 0.45 * v} />
    <Cast who="hero" pose={pose} at={P(220, FL - 4, H)} f={f} />
    <Grade id="i3r-gr" tint="#FFB86A" tintO={0.03} vig={0.3} />
  </Shot>
}

// ============================================================ STEP FOUR (s21-s25): invest consistently
const IStep4: React.FC<PieceProps> = ({ f, c, to }) => {
  const s21 = c('s21'), s22 = c('s22'), s23 = c('s23'), stop = c('s23:stop'), s24 = c('s24'), fifty = c('s24:fifty'), hund = c('s24:hundred'), month = c('s24:month')
  const s25 = c('s25'), grow = c('s25:grow'), compound = c('s25:compound'), generate = c('s25:generate'), additional = c('s25:additional')
  const shot = cut(f, [[s21, 'title'], [s22, 'monthly'], [s23, 'stop'], [s24, 'belt'], [s25, 'grow']])
  if (shot === 'title') return <Shot cam={still()}>
    <TitleCard id="i4t" t={f} k={pop(f, s21, 8)} label="STEP FOUR" bg={['#B08AF0', '#5A3AB0']}>
      <g transform={`scale(${1.1 * spring(f, s21 + 4)})`}><Calendar x={0} y={-120} s={1.0} crossed={0} circle={0} month="EVERY MONTH" /></g>
    </TitleCard>
  </Shot>
  if (shot === 'monthly') {
    // # "invest consistently": the wall calendar flips month after month; with every flip a buddy drops into the jar
    const flips = Math.floor(Math.max(0, f - s22) / 9)
    const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG']
    return <Shot cam={still()}>
      <Kitchen id="i4m" t={f} />
      <KitchenTable x={540} y={1260} w={1040} />
      <g transform="translate(300 700)"><rect x={-150} y={-160} width={300} height={320} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-150} y={-160} width={300} height={90} rx={16} fill={RED} stroke={INK} strokeWidth={7} />
        <text y={-100} textAnchor="middle" fill="#FFFFFF" style={BB(56, 3)}>{M[flips % 8]}</text>
        <text y={80} textAnchor="middle" fill={INK} style={BB(140)}>1</text></g>
      <FundJar x={760} y={1262} s={0.9} label="MY FUND" col="#2E8A4A">
        {Array.from({ length: Math.min(8, flips + 1) }, (_, i) => <Buddy key={i} x={-80 + (i % 3) * 80} y={-30 - Math.floor(i / 3) * 90} s={0.32} t={f + i * 5} mood="happy" />)}
      </FundJar>
      <Buddy x={760} y={lerp(380, 860, ((f - s22) % 9) / 9)} s={0.4} t={f} mood="happy" />
      <Grade id="i4m-gr" tint="#FFB86A" tintO={0.03} vig={0.28} />
    </Shot>
  }
  if (shot === 'stop') {
    // # "don't stop at your first $1,000": you start walking away from the $1,000 jar; buddies hold up a MORE! sign
    const pose = act(f, [[s23, 'walkA', 'smiling'], [stop + 4, 'scratchHead', 'thinking']])
    return <Shot cam={still()}>
      <Bedroom id="i4s" t={f} />
      <FundJar x={330} y={FL - 10} s={0.9} label="$1,000" col="#2E8A4A">{Array.from({ length: 6 }, (_, i) => <Buddy key={i} x={-80 + (i % 3) * 80} y={-30 - Math.floor(i / 3) * 90} s={0.32} t={f + i * 5} mood="worried" />)}</FundJar>
      <g opacity={pop(f, stop, 6)} transform={`translate(330 560) rotate(${Math.sin((f - stop) / 4) * 6}) scale(${spring(f, stop)})`}>
        <path d="M-80 120 V40 M80 120 V40" stroke={INK} strokeWidth={8} />
        <rect x={-200} y={-80} width={400} height={140} rx={20} fill={BUTTER} stroke={INK} strokeWidth={8} />
        <text y={30} textAnchor="middle" fill={INK} style={BB(110)}>MORE!</text>
      </g>
      <Cast who="hero" pose={pose} at={P(lerp(720, 820, ease(f, s23, 20)) - 60 * ease(f, stop + 4, 10), FL - 4, H)} f={f} flip={f < stop + 4} />
      <Grade id="i4s-gr" tint="#FFB0A0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'belt') {
    // # "add $50 or $100 every month": a conveyor belt from your phone carries $50 and $100 coins into the fund jar
    const pose = act(f, [[s24, 'phone', 'smiling']])
    const run = (f - s24) * 5
    // # one coin leaves the phone every 16 frames from "fifty" ($50s), "hundred" adds $100s; each rides the belt,
    // # hops off the end and drops INTO the fund jar, which fills up coin by coin
    const T = 34, gap = 16, n = Math.max(0, Math.floor((f - fifty) / gap) + 1)
    const coins = Array.from({ length: n }, (_, i) => { const t0 = fifty + i * gap; return { i, t0, big: t0 >= hund, u: (f - t0) / T } })
    const landed = coins.filter((q) => q.u >= 1).length
    const at = (u: number) => u < 0.65 ? { x: lerp(330, 820, u / 0.65), y: 1020 } : (() => { const v = (u - 0.65) / 0.35; return { x: lerp(820, 930, v), y: lerp(1020, 1140, v) - Math.sin(v * Math.PI) * 140 } })()
    return <Shot cam={still()}>
      <HomeDesk id="i4b" t={f} />
      <Cast who="hero" pose={pose} at={P(170, FL - 4, H)} f={f} />
      <g transform="translate(0 1060)">
        <rect x={300} y={0} width={540} height={40} rx={20} fill="#3A4060" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 11 }, (_, i) => <circle key={i} cx={320 + i * 48} cy={20} r={12} fill={((i * 48 + run) | 0) % 96 < 48 ? '#5A6480' : '#4A5470'} />)}
      </g>
      <FundJar x={930} y={1262} s={0.7} label="FUND" col="#2E8A4A">
        {Array.from({ length: Math.min(18, landed) }, (_, k) => <ellipse key={k} cx={-80 + (k % 5) * 40 + (Math.floor(k / 5) % 2) * 20} cy={-26 - Math.floor(k / 5) * 26} rx={28} ry={12} fill={GOLD} stroke={INK} strokeWidth={4} />)}
      </FundJar>
      {coins.filter((q) => q.u >= 0 && q.u < 1).map((q) => { const p = at(q.u); return <g key={q.i} transform={`translate(${p.x} ${p.y})`} opacity={q.u > 0.92 ? (1 - q.u) / 0.08 : 1}>
        <circle r={q.big ? 44 : 36} fill={GOLD} stroke={INK} strokeWidth={5} /><text y={q.big ? 14 : 12} textAnchor="middle" fill="#8A5A10" style={BB(q.big ? 34 : 30)}>{q.big ? '$100' : '$50'}</text></g> })}
      <g opacity={pop(f, month, 6)} transform="translate(560 720)"><Tag x={0} y={0} t="EVERY MONTH" k={1} col="#FFFFFF" size={60} /></g>
      <Grade id="i4b-gr" tint="#FFB86A" tintO={0.03} vig={0.3} />
    </Shot>
  }
  // # compound returns: a money tree grows in a sunny room; its coins fall, sprout baby trees that grow coins too
  const k = fin(f, grow, generate)
  const s26n = to
  return <Shot cam={still()}>
    <SunRoom id="i4g" t={f} />
    <MoneyTree x={420} y={FL - 10} s={1.25} k={k} t={f} />
    {[0, 1, 2].map((i) => { const at = generate + i * 5; const drop = ease(f, at, 8); const sprout = fin(f, at + 8, s26n, 12); return <g key={i}>
      {drop > 0 && drop < 1 && <circle cx={560 + i * 150} cy={lerp(900, FL - 30, drop)} r={24} fill={GOLD} stroke={INK} strokeWidth={4} />}
      {sprout > 0 && <MoneyTree x={600 + i * 150} y={FL - 10} s={0.45} k={sprout} t={f + i * 9} />}
    </g> })}
    <Buddy x={180} y={FL - 6} s={0.8} t={f} mood={f > additional ? 'proud' : 'happy'} />
    <Sparkle x={420} y={600} k={ease(f, compound, 18)} r={180} />
    <Grade id="i4g-gr" tint="#FFE0A0" tintO={0.04} vig={0.26} />
  </Shot>
}

// ============================================================ STEP FIVE (s26-s31): think long term, payoff, CTA
const IStep5: React.FC<PieceProps> = ({ f, c }) => {
  const s26 = c('s26'), s27 = c('s27'), s28 = c('s28'), panic = c('s28:panic'), down = c('s28:down'), dont2 = c('s28:expect'), overnight = c('s28:overnight')
  const s29 = c('s29'), cons = c('s29:consistently'), fees = c('s29:fees'), time = c('s29:time'), grow = c('s29:grow')
  const s30 = c('s30'), journey = c('s30:journey'), s31 = c('s31')
  const shot = cut(f, [[s26, 'title'], [s27, 'long'], [s28, 'panic'], [dont2 - 6, 'night'], [s29, 'three'], [s30, 'road'], [s31, 'cta']])
  if (shot === 'title') return <Shot cam={still()}>
    <TitleCard id="i5t" t={f} k={pop(f, s26, 8)} label="STEP FIVE" bg={['#6AD8C8', '#1E8A8A']}>
      <g transform={`scale(${1.1 * spring(f, s26 + 4)})`}><MoneyTree x={0} y={330} s={0.7} k={1} t={f} /></g>
    </TitleCard>
  </Shot>
  if (shot === 'long') {
    // # "think long term": by the window the seasons race past while a little money tree grows tall
    const k = fin(f, s27, s28), sea = Math.floor(k * 8) % 4
    const sky = ['#BFE8FF', '#FFE6A0', '#FFB878', '#DDE6F2'][sea]
    const pose = act(f, [[s27, 'think', 'thinking']])
    return <Shot cam={still()}>
      <rect x={0} y={0} width={1080} height={FL} fill="#F6E6D2" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${80 + i * 160} 0 V${FL}`} stroke="#FFFFFF" strokeWidth={26} opacity={0.25} />)}
      {[[90, 230, '#FF8A6A'], [250, 300, '#6AB4F4']].map(([px, py, pc], i) => <g key={i}><rect x={+px} y={+py} width={130} height={110} rx={6} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><path d={`M${+px + 14} ${+py + 96} L${+px + 54} ${+py + 50} L${+px + 84} ${+py + 80} L${+px + 116} ${+py + 40} V${+py + 96} Z`} fill={pc as string} /></g>)}
      <g transform="translate(120 560)"><rect x={0} y={0} width={260} height={18} rx={6} fill="#C88A5A" stroke={INK} strokeWidth={5} />{['#FF6A5A', '#4A9AF0', '#FFC23A', '#6AD07A', '#B07AFF'].map((bc, i) => <rect key={i} x={14 + i * 34} y={-90 + (i % 2) * 14} width={28} height={90 - (i % 2) * 14} fill={bc} stroke={INK} strokeWidth={4} />)}</g>
      <ellipse cx={540} cy={FL + 150} rx={460} ry={80} fill="#E8A87A" opacity={0.6} />
      <rect x={460} y={160} width={560} height={640} rx={14} fill={sky} stroke={INK} strokeWidth={9} />
      {sea === 3 && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={480 + ((i * 97) % 520)} cy={180 + ((i * 53 + f * 3) % 600)} r={6} fill="#FFFFFF" />)}
      {sea === 2 && Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={480 + ((i * 131) % 520)} cy={180 + ((i * 71 + f * 4) % 600)} rx={12} ry={7} fill="#E07A2A" />)}
      <circle cx={880} cy={300} r={60} fill={sea === 3 ? '#FFFFFF' : '#FFE27A'} opacity={0.9} />
      <path d="M740 160 V800 M460 480 H1020" stroke={INK} strokeWidth={8} />
      <rect x={430} y={800} width={620} height={30} rx={8} fill="#C88A5A" stroke={INK} strokeWidth={6} />
      <MoneyTree x={760} y={FL - 10} s={lerp(0.45, 1.3, k)} k={1} t={f} />
      <g transform={`translate(760 ${FL - 10})`}><path d="M-90 0 L-70 -110 H70 L90 0 Z" fill="#C2563A" stroke={INK} strokeWidth={6} /></g>
      <Cast who="hero" pose={pose} at={P(230, FL - 4, H)} f={f} />
      <rect x={0} y={FL} width={1080} height={480} fill="#C8925A" />
      <Grade id="i5l-gr" tint="#FFB86A" tintO={0.03} vig={0.3} />
    </Shot>
  }
  if (shot === 'panic') {
    // # "don't panic when the market goes down": the TV chart crashes, the buddies run around screaming, you sip coffee calmly
    const pose = act(f, [[s28, 'hold', 'smiling']])
    return <Shot cam={still()}>
      <NightRoom id="i5p" t={f} />
      <NewsTV x={680} y={720} s={1.0} on={1} t={f} head="MARKET DOWN" ticker="STOCKS FALL · INVESTORS WORRY · MARKET DOWN · STOCKS FALL · INVESTORS WORRY"><g transform="scale(0.6)"><ChartScreen x={0} y={0} p={fin(f, s28, down + 10, 0)} /></g></NewsTV>
      {[0, 1, 2].map((i) => <Buddy key={i} x={420 + ((f * (6 + i * 2) + i * 300) % 640)} y={FL - 6} s={0.7} t={f + i * 4} walk={f * 2 + i} mood="worried" flip={i % 2 === 0} />)}
      <Cast who="hero" pose={pose} at={P(200, FL - 4, H)} f={f} />
      <Coffee x={290} y={1030} s={0.9} t={f} />
      <g opacity={pop(f, panic, 6)}><Tag x={240} y={600} t="CALM" k={1} col="#9AE0B0" size={54} /></g>
      <Grade id="i5p-gr" tint="#3A4A9A" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'night') {
    // # "don't expect to become rich overnight": moon to sun in a blink, and the fund jar has barely changed; you shrug
    const day = ease(f, overnight, 10)
    const pose = act(f, [[dont2 - 6, 'think', 'thinking'], [overnight + 8, 'shrug', 'smiling']])
    return <Shot cam={still()}>
      <Bedroom id="i5n" t={f} />
      <rect x={0} y={0} width={1080} height={FL} fill="#1A2450" opacity={0.55 * (1 - day)} />
      <g transform={`translate(330 ${lerp(330, 560, day)})`} opacity={1 - day}><circle r={50} fill="#F4F0D8" /><circle cx={18} cy={-10} r={42} fill="#1A2450" opacity={0.6} /></g>
      <g transform={`translate(330 ${lerp(560, 330, day)})`} opacity={day}><circle r={56} fill="#FFE27A" /></g>
      <FundJar x={620} y={FL - 10} s={0.85} label="FUND" col="#2E8A4A">{Array.from({ length: 3 }, (_, i) => <Buddy key={i} x={-80 + i * 80} y={-30} s={0.32} t={f + i * 5} mood="sleepy" />)}</FundJar>
      <Zzz x={640} y={FL - 420} t={f} o={1 - day} />
      <Cast who="hero" pose={pose} at={P(230, FL - 4, H)} f={f} />
      <Grade id="i5n-gr" tint="#FFB0A0" tintO={0.04} vig={0.34} />
    </Shot>
  }
  if (shot === 'three') {
    // # "consistently, fees low, time to grow": a coin drops in; the fee monster shrinks to tiny; the clock spins as the tree grows
    const fm = 1.1 - 0.85 * ease(f, fees, 14)
    return <Shot cam={still()}>
      <Study id="i5f" t={f} />
      <FundJar x={220} y={FL - 10} s={0.75} label="FUND" col="#2E8A4A" />
      {ease(f, cons, 12) < 1 && <circle cx={220} cy={lerp(500, 1150, ease(f, cons, 12))} r={30} fill={GOLD} stroke={INK} strokeWidth={5} />}
      <Check x={220} y={860} s={1.0} k={pop(f, cons + 6, 8)} />
      <FeeMonster x={560} y={FL - 10} s={fm} t={f} />
      <XMark x={560} y={1060} s={0.9} k={pop(f, fees + 10, 8)} />
      <WallClock x={880} y={600} t={(f - time) * 60 * ease(f, time, 4)} s={1.3} />
      <MoneyTree x={880} y={FL - 10} s={0.75} k={fin(f, time, s30)} t={f} />
      <Grade id="i5f-gr" tint="#FFB86A" tintO={0.03} vig={0.3} />
    </Shot>
  }
  if (shot === 'road') {
    // # payoff: the ten buddies drive off in a little car toward a golden city at sunrise; you wave them on, proud
    const pose = act(f, [[s30, 'waveA', 'smiling']])
    const go = fin(f, s30, s31)
    return <Shot cam={still()}>
      <RoadTrip id="i5r" t={f} />
      <g transform={`translate(${lerp(600, 545, go)} ${lerp(1400, 1060, go)}) scale(${lerp(0.95, 0.42, go)})`}>
        <LittleCar x={0} y={0} t={f}>
          {Array.from({ length: 5 }, (_, i) => <Buddy key={i} x={-180 + i * 90} y={-50} s={0.55} t={f + i * 6} mood="proud" />)}
        </LittleCar>
      </g>
      <Sparkle x={540} y={760} k={ease(f, journey, 20)} r={220} />
      <Cast who="hero" pose={pose} at={P(170, FL - 4, H * 0.9)} f={f} />
      <Grade id="i5r-gr" tint="#FFB0A0" tintO={0.03} vig={0.24} />
    </Shot>
  }
  // # CTA: the car honks and the buddies wave from the roof, you wave too
  const pose = act(f, [[s31, 'waveA', 'smiling']])
  return <Shot cam={still()}>
    <RoadTrip id="i5c" t={f} />
    <LittleCar x={640} y={1390} s={0.95} t={f}>
      {Array.from({ length: 5 }, (_, i) => <Buddy key={i} x={-180 + i * 90} y={-50} s={0.55} t={f + i * 6} mood="proud" r={Math.sin((f + i * 5) / 4) * 8} />)}
    </LittleCar>
    <Cast who="hero" pose={pose} at={P(190, FL - 4, H * 0.9)} f={f} />
    <Grade id="i5c-gr" tint="#FFB0A0" tintO={0.03} vig={0.24} />
  </Shot>
}

export const INVEST1208B = [
  makePiece('inv-step1', 'Invest $1,000 step one: STEP ONE card; you tap OPEN ACCOUNT and the phone door swings open; a market hall of STOCKS and ETFS where buddies buy and sell; a street of four broker shops (Robinhood, Fidelity, Vanguard, Charles Schwab) lighting up with a US flag; a fee monster gets an X, LOW FEES a tick, a globe pins your country',
    { canvas: 'tall', mood: 'light', Component: IStep1, beats: [...beat('s4', ['']), ...beat('s5', ['', 'account']), ...beat('s6', ['', 'buy', 'sell', 'stocks', 'etfs']), ...beat('s7', ['', 'robinhood', 'fidelity', 'vanguard', 'schwab', 'united']), ...beat('s8', ['', 'low', 'fees', 'available', 'country'])],
      scenes: [S('s4', 'step one', ['title card', 'phone', 'buddy']), S('s5', 'open account', ['home desk', 'big phone', 'door']), S('s6', 'buy and sell', ['market hall', 'stock shelf', 'ETF shelf', 'counter']), S('s7', 'platforms', ['broker street', 'four shops', 'US flag']), S('s8', 'low fees', ['shop street', 'fee monster', 'globe pin'])], sfx: [] }),
  makePiece('inv-step2', 'Invest $1,000 step two: STEP TWO card; you push a cart in the market; an INDEX FUND basket at a START line; an S&P 500 bus packed with about 500 companies bought with 1 ticket; VOO and SPY jars; a one-stilt tower falls while buddies stand safe on many pillars',
    { canvas: 'tall', mood: 'light', Component: IStep2, beats: [...beat('s9', ['']), ...beat('s10', ['']), ...beat('s11', ['', 'index', 'etfs', 'start']), ...beat('s12', ['', 'example', 'etf', 'around', 'largest', 'traded', 'companies', 'one', 'purchase']), ...beat('s13', ['', 'voo', 'spy']), ...beat('s14', ['', 'company', 'well'])],
      scenes: [S('s9', 'step two', ['title card', 'sun rays', 'basket', 'company boxes']), S('s10', 'choose', ['market hall', 'cart', 'buddy']), S('s11', 'index fund', ['sun room', 'start banner', 'basket']), S('s12', 'S&P 500 bus', ['shop street', 'bus', 'counter', 'ticket']), S('s13', 'VOO and SPY', ['bank hall', 'two jars', 'pedestals']), S('s14', 'not one company', ['building site', 'stilt tower', 'pillar platform'])], sfx: [] }),
  makePiece('inv-step3', 'Invest $1,000 step three: STEP THREE card; ten buddies split 7|2|1 on the kitchen table; all of them squashed into ONE STOCK box that cracks, then flying into US / WORLD / BONDS baskets; $700 S&P 500 jar, $200 globe, $100 BOND box; a market drop shakes them but the bond stays steady; you turn a RISK dial',
    { canvas: 'tall', mood: 'light', Component: IStep3, beats: [...beat('s15', ['']), ...beat('s16', ['', 'divide']), ...beat('s17', ['', 'stock', 'consider', 'portfolio']), ...beat('s18', ['', 'seven', 'dollars', 'five', 'two', 'international', 'one', 'bond']), ...beat('s19', ['', 'big', 'world', 'steadier', 'drops']), ...beat('s20', ['', 'risk', 'situation'])],
      scenes: [S('s15', 'step three', ['title card', 'jar', 'globe', 'bond box']), S('s16', 'divide', ['kitchen', 'ten buddies', 'chalk lines', 'amount tags']), S('s17', 'one stock', ['plan room', 'one box', 'buddies', 'crack']), S('s17:consider', 'diversify', ['plan room', 'three baskets', 'flying buddies']), S('s18', 'the split', ['bank hall', 'S&P jar', 'globe', 'bond box', 'tags']), S('s19', 'why', ['bank hall', 'skyline', 'globe', 'steady bond', 'drop arrow']), S('s20', 'your risk', ['study', 'risk dial', 'resizing funds'])], sfx: [] }),
  makePiece('inv-step4', 'Invest $1,000 step four: STEP FOUR card; a calendar flips months and a buddy drops into the fund each time; you walk away from the $1,000 jar and buddies hold up MORE!; a conveyor carries $50 and $100 coins from your phone into the fund; a money tree drops coins that sprout more trees',
    { canvas: 'tall', mood: 'light', Component: IStep4, beats: [...beat('s21', ['']), ...beat('s22', ['']), ...beat('s23', ['', 'stop']), ...beat('s24', ['', 'fifty', 'hundred', 'month']), ...beat('s25', ['', 'grow', 'compound', 'generate', 'additional'])],
      scenes: [S('s21', 'step four', ['title card', 'sun rays', 'calendar', 'floating dots']), S('s22', 'every month', ['kitchen', 'calendar', 'fund jar', 'buddies']), S('s23', 'more', ['bedroom', 'jar', 'MORE sign']), S('s24', 'monthly adds', ['home desk', 'conveyor', 'coins', 'fund']), S('s25', 'compounding', ['sun room', 'money tree', 'baby trees'])], sfx: [] }),
  makePiece('inv-step5', 'Invest $1,000 step five + payoff + CTA: STEP FIVE card; seasons race past a window as a money tree grows; the TV says MARKET DOWN and buddies panic while you sip coffee calmly; moon to sun and the jar barely changes; a coin drops in, the fee monster shrinks, the clock spins; the buddies drive off toward a golden city and wave',
    { canvas: 'tall', mood: 'light', Component: IStep5, beats: [...beat('s26', ['']), ...beat('s27', ['']), ...beat('s28', ['', 'panic', 'down', 'expect', 'overnight']), ...beat('s29', ['', 'consistently', 'fees', 'time', 'grow']), ...beat('s30', ['', 'turn', 'thousand', 'beginning', 'journey']), ...beat('s31', [''])],
      scenes: [S('s26', 'step five', ['title card', 'sun rays', 'money tree', 'floating dots']), S('s27', 'long term', ['window seasons', 'growing tree', 'pictures', 'bookshelf', 'flower pot']), S('s28', 'no panic', ['night room', 'news TV', 'running buddies', 'coffee']), S('s28:expect', 'not overnight', ['bedroom', 'moon to sun', 'fund jar']), S('s29', 'the habits', ['study', 'fund', 'fee monster', 'clock', 'tree']), S('s30', 'the journey', ['sunrise road', 'little car', 'golden city']), S('s31', 'follow', ['sunrise road', 'car', 'wave'])], sfx: [] }),
]
