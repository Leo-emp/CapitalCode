// ============================================================
// HERO EXPLAINS "Why Is Bitcoin Crashing Right Now?" (job 20261207-1650), owner-written script, 89 s.
// Our hero ("you") acts out each reason in full sets: the crash on a trading screen, the encryption warning on a TV,
// the padlock that is NOT broken, big investors carrying money out (ETF outflows), the forced-selling dominoes,
// and the lesson. A new shot per phrase; hard cuts between pieces (format default).
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf } from '../story/kit'
import { Glow, Wallet } from '../heropay/props'
import { Study, BankHall, BankFront, ShopStreet } from '../heropay/sets'
import { Label, Check, XMark, Laptop, Sparkle, BB, INK, RED, GREEN, BUTTER, NAVY, SKY, STEEL } from '../goals25/props'
import { FL, Plant, Floor, Cowork, WorkDesk, NightRoom, CityWindow, RainStreet } from '../goals25/sets'
import { P, still, beat, S, pop, spring, H, fly } from '../goals25/kit'
import { BtcCoin, ChartScreen, crashAt, PriceTag, NewsTV, Padlock, QuantumPC, VaultMeter, Domino, PositionCard, Newspaper, BtcBag, ExitSign, Alarm, BTC, ORANGE, TEAL, PURPLE, PINK, WOOD } from './props'

// # a trading room: dark wall, small monitors with tickers, a desk (the hook + the domino traders)
export const TradingRoom: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={FL} fill="#1E2440" />
    <CityWindow id={`${id}-w`} x={40} y={120} w={1000} h={380} t={t} night />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${150 + i * 260} 600)`}>
      <rect x={-110} y={-70} width={220} height={140} rx={10} fill="#2A2E3E" stroke={INK} strokeWidth={6} />
      <rect x={-98} y={-58} width={196} height={116} fill="#121A2E" />
      <path d={`M-90 ${-30 + (i % 2) * 20} L-40 ${-10 + i * 6} L0 ${10 - i * 4} L40 ${20 + i * 5} L90 ${40}`} stroke={i === 1 ? GREEN : RED} strokeWidth={6} fill="none" />
      <rect x={-90} y={30} width={60 + i * 20} height={10} rx={5} fill="#3A4A6A" />
    </g>)}
    <rect x={0} y={700} width={1080} height={16} fill="#3A4060" />
    <Floor a="#3A3450" b="#2A2440" />
    <ellipse cx={540} cy={FL + 70} rx={420} ry={60} fill={RED} opacity={0.12} />
  </g>
)

// ============================================================ HOOK (s1-s3): the crash, the two prices, minus 45%
const BHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), crashing = c('s1:crashing'), now = c('s1:now'), s2 = c('s2'), oct = c('s2:october'), today = c('s2:today'), fe = c('s2:fortyeight')
  const s3 = c('s3'), drop = c('s3:drop'), ff = c('s3:fortyfive')
  const shot = cut(f, [[s1, 'crash'], [s2, 'prices'], [s3, 'drop']])
  const hero = P(250, FL - 4, H)
  if (shot === 'crash') {
    // # night trading room: the price line falls on a big screen; the Bitcoin coin above it cracks; you're shocked
    const pose = act(f, [[s1, 'shock', 'shocked'], [crashing, 'despair', 'shocked'], [now, 'shock', 'worried']])
    return <Shot cam={still()}>
      <TradingRoom id="bh" t={f} />
      <ChartScreen x={700} y={1020} w={520} h={420} p={clamp01((f - s1) / 50)} s={1.05} />
      <BtcCoin x={680} y={640} s={1.2} spin={0} crack={pop(f, crashing + 4, 10)} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Alarm t={f} k={pop(f, crashing, 10)} />
      <Grade id="bh-g" tint="#FF6A5A" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'prices') {
    // # the same screen up close: OCTOBER $87,000 at the peak, TODAY $48,000 at the bottom
    const pose = act(f, [[s2, 'point', 'worried'], [today, 'point', 'shocked']])
    const pk = crashAt(0.28), lo = crashAt(1)
    return <Shot cam={still()}>
      <TradingRoom id="bp" t={f} />
      <ChartScreen x={640} y={980} p={clamp01((f - s2) / 90)} s={1.05} />
      <PriceTag x={640 + pk.x * 1.05} y={980 + pk.y * 1.05 - 170} top="OCTOBER" big="$87,000" k={pop(f, oct - 30, 8)} />
      <PriceTag x={640 + lo.x * 1.05 - 80} y={980 + lo.y * 1.05 + 190} top="TODAY" big="$48,000" k={pop(f, fe, 8)} col={RED} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bp-g" tint="#FF6A5A" tintO={0.04} vig={0.34} />
    </Shot>
  }
  // # minus 45%: the coin shrinks to about half, a big red -45% stamps down
  const pose = act(f, [[s3, 'facepalm', 'worried'], [ff, 'shock', 'shocked']])
  const k = clamp01((f - drop) / 20)
  return <Shot cam={still()}>
    <TradingRoom id="bd" t={f} />
    <g opacity={0.35}><BtcCoin x={680} y={900} s={2.4} /></g>
    <BtcCoin x={680} y={900 + 120 * k} s={lerp(2.4, 1.3, k)} crack={1} />
    <g opacity={pop(f, ff, 6)} transform={`translate(680 560) scale(${spring(f, ff)}) rotate(-6)`}>
      <rect x={-210} y={-90} width={420} height={180} rx={28} fill={RED} stroke={INK} strokeWidth={9} />
      <text y={50} textAnchor="middle" fill="#FFFFFF" style={BB(150)}>-45%</text>
    </g>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Alarm t={f} k={0.8} />
    <Grade id="bd-g" tint="#FF6A5A" tintO={0.05} vig={0.36} />
  </Shot>
}

// ============================================================ WHAT HAPPENED (s4-s6): a shrinking coin, then the TV goes on
const BWhy: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), s5 = c('s5'), losing = c('s5:losing'), value = c('s5:value'), s6 = c('s6'), happened = c('s6:happened')
  const shot = cut(f, [[s4, 'puzzle'], [s6, 'tv']])
  const hero = P(200, FL - 4, H)
  if (shot === 'puzzle') {
    // # your living room at night: you scratch your head as a Bitcoin balloon slowly deflates above the sofa
    const pose = act(f, [[s4, 'scratchHead', 'thinking'], [s5, 'shrug', 'thinking'], [value, 'scratchHead', 'worried']])
    const k = clamp01((f - losing) / 40)
    return <Shot cam={still()}>
      <NightRoom id="bw" t={f} />
      <path d={`M760 ${1200} Q${740 + Math.sin((f - s4) / 10) * 20} ${1000} 760 ${900 - 60 * (1 - k)}`} stroke={INK} strokeWidth={4} fill="none" />
      <BtcCoin x={760} y={760 + 140 * k} s={lerp(1.9, 0.9, k)} />
      {[[560, 560, 0], [610, 530, 8], [660, 500, 16]].map(([qx, qy, d]) => <text key={d} x={qx} y={qy} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke" style={BB(80)} opacity={pop(f, s4 + d, 6)}>?</text>)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bw-g" tint="#3A4A9A" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # "here's what happened": you click the remote and the news TV powers on
  const pose = act(f, [[s6, 'point', 'smiling'], [happened, 'confident', 'smiling']])
  return <Shot cam={still()}>
    <NightRoom id="bt" t={f} />
    <rect x={480} y={1180} width={560} height={30} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} />
    <path d="M520 1210 V1440 M1000 1210 V1440" stroke={INK} strokeWidth={10} />
    <NewsTV x={740} y={860} s={0.98} on={pop(f, s6 + 8, 10)} t={f}><BtcCoin x={0} y={-40} s={1.1} crack={1} /></NewsTV>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Glow id="bt-tv" x={720} y={840} r={420} c="#9AB8FF" o={0.3 * pop(f, s6 + 8, 10)} />
    <Grade id="bt-g" tint="#3A4A9A" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ REASON 1 (s7-s11): the encryption warning
const BWarn: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), agencies = c('s7:agencies'), ai = c('s7:ai'), threaten = c('s7:threaten'), enc = c('s7:encryption')
  const s8 = c('s8'), s9 = c('s9'), crypto = c('s9:cryptography'), trans = c('s9:transactions'), wallets = c('s9:wallets')
  const s10 = c('s10'), hacked = c('s10:hacked'), quantum = c('s10:quantum'), brk = c('s10:break')
  const s11 = c('s11'), warning = c('s11:warning'), scare = c('s11:scare')
  const shot = cut(f, [[s7, 'news'], [s8, 'locks'], [s10, 'safe'], [s11, 'scare']])
  if (shot === 'news') {
    // # the news TV fills the room: an official shield, an AI chip and a padlock that starts to crack
    const hero = P(150, FL - 4, H)
    const pose = act(f, [[s7, 'shock', 'worried'], [threaten, 'point', 'worried']])
    return <Shot cam={still()}>
      <NightRoom id="bn" t={f} />
      <NewsTV x={660} y={760} s={1.12} on={1} t={f} head="SECURITY WARNING">
        <g transform="translate(-170 -40)" opacity={pop(f, agencies, 8)}>
          <path d="M0 -110 L90 -80 V0 Q90 80 0 110 Q-90 80 -90 0 V-80 Z" fill={NAVY} stroke="#FFFFFF" strokeWidth={6} />
          <text y={20} textAnchor="middle" fill={BUTTER} style={BB(50, 2)}>U.S.</text>
        </g>
        <g transform="translate(20 -40)" opacity={pop(f, ai, 8)}>
          <rect x={-60} y={-60} width={120} height={120} rx={14} fill={PURPLE} stroke="#FFFFFF" strokeWidth={6} />
          <text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>AI</text>
          {[-30, 0, 30].map((d) => <path key={d} d={`M${d} -60 v-20 M${d} 60 v20 M-60 ${d} h-20 M60 ${d} h20`} stroke="#FFFFFF" strokeWidth={6} />)}
        </g>
        <g transform="translate(200 -10) scale(0.7)" opacity={pop(f, enc - 6, 8)}><Padlock x={0} y={0} crack={pop(f, enc, 10)} /></g>
      </NewsTV>
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Glow id="bn-tv" x={620} y={760} r={460} c="#9AB8FF" o={0.25} />
      <Grade id="bn-g" tint="#3A4A9A" tintO={0.05} vig={0.34} />
    </Shot>
  }
  if (shot === 'locks') {
    // # why it matters: your Bitcoin wallet and every transaction sit behind padlocks (cryptography)
    const hero = P(200, FL - 4, H)
    const pose = act(f, [[s8, 'think', 'thinking'], [s9, 'explain', 'smiling'], [wallets, 'present', 'smiling']])
    return <Shot cam={still()}>
      <Cowork id="bl" t={f} />
      {/* a chain of transaction blocks, each locked */}
      {[0, 1, 2].map((i) => <g key={i} opacity={pop(f, trans + i * 4, 6)}>
        <rect x={440 + i * 215} y={470} width={180} height={200} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <BtcCoin x={530 + i * 215} y={540} s={0.5} />
        <Padlock x={530 + i * 215} y={630} s={0.42} col={GREEN} />
        {i < 2 && <path d={`M${620 + i * 215} 570 h35`} stroke={INK} strokeWidth={12} />}
      </g>)}
      <Label x={750} y={400} text="CRYPTOGRAPHY" k={pop(f, crypto, 8)} col={BUTTER} size={56} />
      <WorkDesk x={760} y={1100} w={520} />
      <Wallet x={700} y={1066} s={1.2} open={1} cash={0} o={pop(f, wallets - 6, 8)} />
      <BtcCoin x={700} y={1000} s={0.5} o={pop(f, wallets - 6, 8)} />
      <Padlock x={880} y={1040} s={0.75} col={GREEN} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bl-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'safe') {
    // # not hacked: the big padlock holds (green tick); a quantum computer beside it gets a red X ("can't break it yet")
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s10, 'stop', 'smiling'], [hacked, 'crossNoA', 'smiling'], [quantum, 'point', 'thinking'], [brk, 'crossNoA', 'smiling']])
    return <Shot cam={still()}>
      <Study id="bs" t={f} />
      <Padlock x={250} y={760} s={1.6} col={GREEN} />
      <Check x={250} y={460} s={1.5} k={pop(f, hacked, 8)} />
      <Label x={250} y={1000} text="NOT HACKED" k={pop(f, hacked, 8)} col={GREEN} ink="#FFFFFF" size={50} />
      <g opacity={pop(f, quantum - 4, 8)}><QuantumPC x={830} y={820} s={1.15} t={f} /></g>
      <XMark x={830} y={760} s={1.4} k={pop(f, brk, 8)} />
      <Label x={830} y={1040} text="QUANTUM" k={pop(f, quantum, 8)} col={SKY} ink={INK} size={46} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bs-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # but the warning scared investors: on a rainy street a headline flies by and people panic-run, you included
  const hero = P(560, FL - 4, H)
  const pose = act(f, [[s11, 'shock', 'shocked'], [scare, 'runA', 'shocked', 'runB', 10]])
  const run = clamp01((f - scare) / 40)
  const d = fly(f, warning - 10, 22, 1200, 300, 600, 640, 60)
  return <Shot cam={still()}>
    <RainStreet id="bsc" t={f} />
    <Cast who="investor" pose={act(f, [[s11, 'runA', 'shocked', 'runB', 10]])} at={P(880 - run * 260, FL - 4, H * 0.95)} f={f} flip />
    <Cast who="roomie" pose={act(f, [[s11, 'runA', 'worried', 'runB', 11]])} at={P(260 - run * 200, FL - 4, H * 0.95)} f={f} flip />
    <Cast who="hero" pose={pose} at={{ ...hero, x: hero.x - run * 180 }} f={f} flip />
    {d.t > 0 && <Newspaper x={d.x} y={d.y} s={0.9} r={-8 + d.t * 6} head="BTC FEARS" />}
    <Grade id="bsc-g" tint="#6A7AB0" tintO={0.06} vig={0.36} />
  </Shot>
}

// ============================================================ REASON 2 (s12-s14): institutions pull money out
const BEtf: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), second = c('s12:second'), pulling = c('s12:pulling'), out = c('s12:out')
  const s13 = c('s13'), nov = c('s13:november'), etfs = c('s13:etfs'), six = c('s13:six'), biggest = c('s13:biggest'), launching = c('s13:launching')
  const s14 = c('s14'), selling = c('s14:selling'), conf = c('s14:confidence'), rush = c('s14:rush'), exit = c('s14:exit')
  const shot = cut(f, [[s12, 'bags'], [s13, 'vault'], [s14, 'exit']])
  if (shot === 'bags') {
    // # at the bank, two suited investors carry big Bitcoin money bags out past you
    const hero = P(220, FL - 4, H)
    const pose = act(f, [[s12, 'countB', 'worried'], [pulling, 'point', 'worried']])
    const w = clamp01((f - s12) / 80)
    return <Shot cam={still()}>
      <BankHall id="be" t={f} />
      <BankFront />
      <Label x={540} y={300} text="SECOND" k={pop(f, second, 8)} col={BUTTER} size={70} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {[0, 1].map((i) => {
        const at = P(960 - i * 210 - w * 170, FL - 4, H * 0.98), pz = act(f, [[s12, 'carryHeavy', 'neutral', 'walkB', 14]]), hd = handOf(pz, at, true)
        return <g key={i}><Cast who={i ? 'investorF' : 'investor'} pose={pz} at={at} f={f} flip /><BtcBag x={hd.x - 30} y={hd.y + 30} s={0.9} /></g>
      })}
      <Label x={760} y={560} text="MONEY OUT" k={pop(f, out, 8)} col={RED} ink="#FFFFFF" size={56} />
      <Grade id="be-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'vault') {
    // # November: the Bitcoin ETF tank drains, -$6.2B, a RECORD badge on "biggest"
    const hero = P(230, FL - 4, H)
    const pose = act(f, [[s13, 'point', 'worried'], [six, 'shock', 'shocked'], [biggest, 'explain', 'worried']])
    return <Shot cam={still()}>
      <Cowork id="bv" t={f} />
      <g opacity={pop(f, nov, 8)} transform="translate(860 300)">
        <rect x={-120} y={-90} width={240} height={180} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <rect x={-120} y={-90} width={240} height={60} rx={16} fill={RED} stroke={INK} strokeWidth={7} />
        <text y={-46} textAnchor="middle" fill="#FFFFFF" style={BB(40, 3)}>NOVEMBER</text>
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-100 + (i % 6) * 34} y={-10 + Math.floor(i / 6) * 40} width={26} height={26} rx={4} fill="#E8E2D2" />)}
      </g>
      <VaultMeter x={640} y={1060} s={1.2} k={clamp01((f - etfs) / 50)} />
      {[0, 1, 2, 3].map((i) => { const dd = fly(f, etfs + 8 + i * 9, 24, 640, 820, 1000, 1300 - i * 40, 80); return dd.t > 0 && dd.t < 1 ? <rect key={i} x={dd.x - 40} y={dd.y - 18} width={80} height={36} rx={6} fill="#9BE09B" stroke={INK} strokeWidth={4} transform={`rotate(${dd.t * 90} ${dd.x} ${dd.y})`} /> : null })}
      <PriceTag x={640} y={560} top="OUTFLOW" big="-$6.2B" k={pop(f, six, 8)} col={RED} />
      <g opacity={pop(f, biggest, 8)} transform={`translate(930 760) rotate(10) scale(${spring(f, biggest)})`}>
        <circle r={86} fill={BUTTER} stroke={INK} strokeWidth={7} />
        <text y={16} textAnchor="middle" fill={RED} style={BB(46, 2)}>RECORD</text>
      </g>
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bv-g" tint="#FFE2B0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  // # confidence weakens: a crowd rushes to the EXIT door; you join them
  const hero = P(640, FL - 4, H)
  const pose = act(f, [[s14, 'nervous', 'worried'], [rush, 'runA', 'worried', 'runB', 10]])
  const r = clamp01((f - rush) / 40)
  return <Shot cam={still()}>
    <rect x={0} y={0} width={1080} height={FL} fill="#E8D8C0" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 180 + 10} y={0} width={160} height={FL} fill="#FFFFFF" opacity={0.07} />)}
    <rect x={720} y={620} width={300} height={820} rx={10} fill="#8E5634" stroke={INK} strokeWidth={9} />
    <rect x={750} y={650} width={240} height={790} fill="#2A2030" />
    <Glow id="bx-door" x={870} y={1000} r={300} c="#FFF2C0" o={0.3} />
    <ExitSign x={870} y={540} s={1.1} />
    <rect x={40} y={260} width={280} height={200} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M60 300 L120 330 L170 320 L220 380 L280 430" stroke={RED} strokeWidth={10} fill="none" />
    <Label x={180} y={520} text="CONFIDENCE ↓" k={pop(f, conf, 8)} col={RED} ink="#FFFFFF" size={40} />
    <Floor a="#B8774A" b="#8E5634" />
    {['worker', 'buyer', 'roomie2'].map((w, i) => <Cast key={w} who={w} pose={act(f, [[s14, 'runA', 'worried', 'runB', 9 + i]])} at={P(40 + i * 175 + clamp01((f - selling) / 70) * 110, FL - 4, H * 0.92)} f={f} seed={i + 2} />)}
    <Cast who="hero" pose={pose} at={{ ...hero, x: hero.x + r * 100 }} f={f} />
    <Label x={660} y={250} text="RUSH FOR THE EXIT" k={pop(f, exit, 8)} col={BUTTER} size={52} />
    <Grade id="bx-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
  </Shot>
}

// ============================================================ REASON 3 (s15-s18): the domino effect
const BDomino: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), third = c('s15:third'), domino = c('s15:domino'), s16 = c('s16'), bet = c('s16:bet'), rising = c('s16:rising')
  const s17 = c('s17'), dropped = c('s17:dropped'), auto = c('s17:automatically'), closed = c('s17:closed'), forcing = c('s17:forcing'), selling = c('s17:selling')
  const s18 = c('s18'), fall = c('s18:fall'), liq = c('s18:liquidated'), further = c('s18:further')
  const shot = cut(f, [[s15, 'title'], [s16, 'bets'], [s17, 'closed'], [s18, 'dominoes']])
  const row = (start: number, n = 9, x0 = 120, step = 100, y = FL - 4, sc = 1.6) => Array.from({ length: n }, (_, i) => <Domino key={i} x={x0 + i * step} y={y} a={Math.min(62, Math.max(0, (f - start - i * 5) * 9))} s={sc} />)
  if (shot === 'title') {
    // # THIRD: a line of Bitcoin dominoes; the first one tips over on "domino"
    const hero = P(170, FL - 4, H)
    const pose = act(f, [[s15, 'countB', 'smiling'], [domino, 'push', 'smiling']])
    return <Shot cam={still()}>
      <TradingRoom id="bdt" t={f} />
      <Label x={600} y={760} text="THIRD" k={pop(f, third, 8)} col={BUTTER} size={80} />
      <Label x={620} y={900} text="DOMINO EFFECT" k={pop(f, domino, 8)} col={RED} ink="#FFFFFF" size={56} />
      {row(domino + 6, 6, 370, 125)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bdt-g" tint="#FF6A5A" tintO={0.04} vig={0.34} />
    </Shot>
  }
  if (shot === 'bets') {
    // # traders at their desks bet on Bitcoin rising: LONG cards with green up arrows pop over them
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s16, 'confident', 'smug'], [rising, 'pointUp', 'smug']])
    return <Shot cam={still()}>
      <TradingRoom id="bdb" t={f} />
      <Cast who="coder" pose={act(f, [[s16, 'fistPump', 'smug']])} at={P(190, FL - 4, H * 0.92)} f={f} />
      <Cast who="investor" pose={act(f, [[s16, 'thumbsUp', 'smug']])} at={P(890, FL - 4, H * 0.92)} f={f} flip />
      {[[190, 470], [540, 440], [890, 470]].map(([x, y], i) => <PositionCard key={i} x={x} y={y} s={1.0 * spring(f, bet + i * 5)} o={pop(f, bet + i * 5, 6)} />)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <BtcCoin x={540} y={240} s={0.75} spin={(f - s16) / 10} o={pop(f, rising, 8)} />
      <Grade id="bdb-g" tint="#FFE2B0" tintO={0.03} vig={0.34} />
    </Shot>
  }
  if (shot === 'closed') {
    // # prices drop: the exchange's robot arm stamps each LONG card CLOSED and dumps the coins (forced selling)
    const hero = P(200, FL - 4, H)
    const pose = act(f, [[s17, 'shock', 'shocked'], [closed, 'despair', 'worried']])
    return <Shot cam={still()}>
      <TradingRoom id="bdc" t={f} />
      <ChartScreen x={680} y={520} w={540} h={260} p={0.3 + 0.7 * clamp01((f - dropped + 4) / 14)} s={0.9} />
      <Label x={680} y={330} text="EXCHANGE: AUTO-CLOSE" k={pop(f, auto, 8)} col={NAVY} ink="#FFFFFF" size={40} />
      {[0, 1, 2].map((i) => <PositionCard key={i} x={490 + i * 228} y={940} s={0.9} closed={pop(f, closed + i * 6, 6)} />)}
      {[0, 1, 2, 3, 4].map((i) => { const dd = fly(f, forcing + i * 6, 24, 680, 1000, 300 + i * 160, 1400, 100); return dd.t > 0 && dd.t < 1 ? <BtcCoin key={i} x={dd.x} y={dd.y} s={0.42} spin={f / 6 + i} /> : null })}
      <Label x={680} y={1220} text="FORCED SELLING" k={pop(f, selling, 8)} col={RED} ink="#FFFFFF" size={50} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bdc-g" tint="#FF6A5A" tintO={0.04} vig={0.34} />
    </Shot>
  }
  // # the cascade: dominoes fall across the room while the price steps down on the screen above
  const hero = P(160, FL - 4, H)
  const pose = act(f, [[s18, 'explain', 'worried'], [liq, 'facepalm', 'worried'], [further, 'shock', 'shocked']])
  return <Shot cam={still()}>
    <TradingRoom id="bdd" t={f} />
    <ChartScreen x={640} y={560} w={560} h={300} p={clamp01((f - s18) / 160)} s={0.95} />
    <Label x={640} y={800} text="PRICES FALL" k={pop(f, fall, 8)} col={RED} ink="#FFFFFF" size={44} />
    <Label x={640} y={900} text="LIQUIDATED" k={pop(f, liq, 8)} col={NAVY} ink="#FFFFFF" size={44} />
    {row(s18 + 10, 6, 370, 125)}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Alarm t={f} k={pop(f, further, 10)} />
    <Grade id="bdd-g" tint="#FF6A5A" tintO={0.05} vig={0.36} />
  </Shot>
}

// ============================================================ THE LESSON (s19-s22) + CTA (s23)
const BLesson: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), lesson = c('s19:lesson'), s20 = c('s20'), tech = c('s20:technology'), alone = c('s20:alone')
  const s21 = c('s21'), conf = c('s21:confidence'), inst = c('s21:institutional'), psych = c('s21:psychology')
  const s22 = c('s22'), headline = c('s22:headline'), market = c('s22:market'), panic = c('s22:panic'), s23 = c('s23')
  const shot = cut(f, [[s19, 'lesson'], [s21, 'three'], [s22, 'panic'], [s23, 'cta']])
  if (shot === 'lesson') {
    // # the study spotlight: the real lesson; a glowing blockchain cube says "not technology alone"
    const hero = P(330, FL - 4, H)
    const pose = act(f, [[s19, 'pointUp', 'smiling'], [s20, 'explain', 'smiling'], [alone, 'crossNoA', 'smiling']])
    return <Shot cam={still()}>
      <Study id="blz" t={f} />
      <g transform={`translate(720 760) scale(${spring(f, tech)})`} opacity={pop(f, tech, 8)}>
        <path d="M0 -150 L130 -75 V75 L0 150 L-130 75 V-75 Z" fill={SKY} stroke={INK} strokeWidth={8} />
        <path d="M-130 -75 L0 0 L130 -75 M0 0 V150" stroke={INK} strokeWidth={6} fill="none" />
        <BtcCoin x={-60} y={10} s={0.4} />
        <rect x={30} y={10} width={70} height={46} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      </g>
      <Label x={720} y={1000} text="NOT TECH ALONE" k={pop(f, alone, 8)} col={BUTTER} size={50} />
      <Label x={540} y={360} text="THE REAL LESSON" k={pop(f, lesson, 8)} col="#FFFFFF" size={60} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="blz-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'three') {
    // # what really drives the price: a confidence meter, a bank building (institutional money), a brain (psychology)
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s21, 'present', 'smiling'], [conf, 'countOne', 'smiling'], [inst, 'countA', 'smiling'], [psych, 'countB', 'smiling']])
    const card = (x: number, y: number, at: number, label: string, col: string, icon: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${spring(f, at)})`} opacity={pop(f, at, 6)}>
      <rect x={-150} y={-150} width={300} height={300} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      {icon}
      <rect x={-136} y={86} width={272} height={50} rx={20} fill={col} stroke={INK} strokeWidth={5} />
      <text y={124} textAnchor="middle" fill="#FFFFFF" style={BB(label.length > 10 ? 30 : 36, 2)}>{label}</text>
    </g>
    return <Shot cam={still()}>
      <ShopStreet id="bth" t={f} />
      {card(200, 560, conf, 'CONFIDENCE', GREEN, <g><path d="M-80 30 A80 80 0 0 1 80 30" stroke={GREEN} strokeWidth={22} fill="none" /><path d="M0 30 L50 -30" stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle cx={0} cy={30} r={12} fill={INK} /></g>)}
      {card(540, 420, inst, 'BIG MONEY', NAVY, <g><path d="M-90 -40 L0 -100 L90 -40 Z" fill={STEEL} stroke={INK} strokeWidth={5} />{[-60, -20, 20, 60].map((x) => <rect key={x} x={x - 10} y={-36} width={20} height={80} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}<rect x={-96} y={44} width={192} height={18} fill={STEEL} stroke={INK} strokeWidth={4} /></g>)}
      {card(880, 560, psych, 'PSYCHOLOGY', PINK, <g><path d="M-70 20 Q-90 -60 -20 -70 Q0 -100 30 -70 Q90 -70 80 0 Q90 50 30 50 Q0 70 -30 50 Q-80 60 -70 20 Z" fill="#FFB8C8" stroke={INK} strokeWidth={5} /><path d="M-30 -40 q20 20 0 40 M20 -50 q-14 30 10 50" stroke={INK} strokeWidth={4} fill="none" /></g>)}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Grade id="bth-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'panic') {
    // # one headline: a newspaper lands, the whole street panics, a red alarm pulses
    const hero = P(540, FL - 4, H)
    const pose = act(f, [[s22, 'shock', 'shocked'], [panic, 'despair', 'shocked']])
    const d = fly(f, headline - 14, 18, 1200, 200, 540, 520, 80)
    return <Shot cam={still()}>
      <RainStreet id="bpn" t={f} />
      {d.t > 0 && <Newspaper x={d.x} y={d.y} s={1.15} r={-6} head="ONE HEADLINE" />}
      <Cast who="worker" pose={act(f, [[s22, 'shock', 'shocked'], [market, 'runA', 'shocked', 'runB', 9]])} at={P(200, FL - 4, H * 0.92)} f={f} seed={4} />
      <Cast who="buyer" pose={act(f, [[s22, 'shock', 'shocked'], [market, 'runA', 'shocked', 'runB', 10]])} at={P(880, FL - 4, H * 0.92)} f={f} flip seed={5} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Label x={540} y={880} text="PANIC" k={pop(f, panic, 8)} col={RED} ink="#FFFFFF" size={90} />
      <Alarm t={f} k={pop(f, market, 10)} />
      <Grade id="bpn-g" tint="#6A7AB0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  // # CTA: back in the trading room, calm now, you wave
  const hero = P(620, FL - 4, H)
  const pose = act(f, [[s23, 'waveA', 'smiling', 'waveB', 14]])
  return <Shot cam={still()}>
    <TradingRoom id="bcta" t={f} />
    <BtcCoin x={540} y={420} s={1.3} spin={(f - s23) / 14} />
    <Glow id="bcta-gl" x={540} y={420} r={260} c="#FFD9A0" o={0.35} />
    {([[640, 'stories', <text key="d" y={30} textAnchor="middle" fill={BTC} style={BB(84)}>$</text>],
      [860, 'markets', <path key="m" d="M-40 30 L-10 0 L10 16 L40 -24 M18 -26 H40 V-4" stroke={GREEN} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />],
      [1080, 'technology', <g key="t"><rect x={-30} y={-30} width={60} height={60} rx={8} fill={NAVY} />{[-16, 0, 16].map((d) => <path key={d} d={`M${d} -30 v-12 M${d} 30 v12 M-30 ${d} h-12 M30 ${d} h12`} stroke={NAVY} strokeWidth={6} />)}</g>]] as [number, string, React.ReactNode][]).map(([y, w, icon]) => <g key={w} opacity={pop(f, c(`s23:${w}`), 6)} transform={`translate(190 ${y}) scale(${spring(f, c(`s23:${w}`))})`}>
      <circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{icon}
    </g>)}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="bcta-g" tint="#FFD8A0" tintO={0.05} vig={0.3} />
  </Shot>
}

export const BTC1207 = [
  makePiece('btc-hook', 'Hero Explains (Bitcoin crash) hook: night trading room, the price line crashes on a big screen and the Bitcoin coin cracks; OCTOBER $87,000 vs TODAY $48,000 tags; the coin shrinks and a red -45% stamps down',
    { canvas: 'tall', mood: 'light', Component: BHook, beats: [...beat('s1', ['', 'crashing', 'now']), ...beat('s2', ['', 'sitting', 'eightyseven', 'october', 'today', 'fortyeight']), ...beat('s3', ['', 'drop', 'fortyfive'])],
      scenes: [S('s1', 'the crash', ['trading room', 'night city window', 'ticker monitors', 'big chart screen', 'cracked coin']), S('s2', 'two prices', ['trading room', 'chart screen', 'october tag', 'today tag']), S('s3', 'minus 45%', ['trading room', 'shrinking coin', '-45% stamp'])], sfx: [] }),
  makePiece('btc-why', 'Bitcoin crash: in your night living room you scratch your head as a Bitcoin balloon deflates; then you turn on the news TV',
    { canvas: 'tall', mood: 'light', Component: BWhy, beats: [...beat('s4', ['']), ...beat('s5', ['', 'losing', 'value']), ...beat('s6', ['', 'happened'])],
      scenes: [S('s4', 'what happened?', ['night room', 'sofa', 'moon window', 'coin balloon', 'question marks']), S('s6', 'the news', ['night room', 'TV stand', 'news TV'])], sfx: [] }),
  makePiece('btc-warn', 'Bitcoin crash reason 1: the news TV shows a US shield, an AI chip and a cracking padlock; wallets and transaction blocks sit behind padlocks; a padlock holds (NOT HACKED) and a quantum computer gets an X; on a rainy street a headline flies by and people run',
    { canvas: 'tall', mood: 'light', Component: BWarn, beats: [...beat('s7', ['', 'agencies', 'ai', 'threaten', 'encryption']), ...beat('s8', ['']), ...beat('s9', ['', 'cryptography', 'transactions', 'wallets']), ...beat('s10', ['', 'hacked', 'quantum', 'break']), ...beat('s11', ['', 'warning', 'scare'])],
      scenes: [S('s7', 'security warning', ['night room', 'news TV', 'shield', 'AI chip', 'padlock']), S('s8', 'why it matters', ['cowork', 'locked blocks', 'wallet', 'padlock']), S('s10', 'not hacked', ['study', 'padlock', 'tick', 'quantum computer', 'red X']), S('s11', 'investors scared', ['rainy street', 'newspaper', 'running people'])], sfx: [] }),
  makePiece('btc-etf', 'Bitcoin crash reason 2: investors carry Bitcoin money bags out of the bank; the Bitcoin ETF tank drains with a -$6.2B tag, NOVEMBER calendar and RECORD badge; a crowd rushes for the EXIT',
    { canvas: 'tall', mood: 'light', Component: BEtf, beats: [...beat('s12', ['', 'second', 'institutional', 'started', 'pulling', 'out']), ...beat('s13', ['', 'november', 'etfs', 'six', 'investments', 'biggest', 'launching']), ...beat('s14', ['', 'selling', 'confidence', 'rush', 'exit'])],
      scenes: [S('s12', 'money out', ['bank', 'counter', 'investors', 'money bags']), S('s13', 'ETF outflow', ['cowork', 'calendar', 'ETF tank', 'flying cash', 'record badge']), S('s14', 'rush for the exit', ['hallway', 'exit door', 'exit sign', 'falling chart', 'crowd'])], sfx: [] }),
  makePiece('btc-domino', 'Bitcoin crash reason 3: THIRD, a row of Bitcoin dominoes tips; traders hold LONG bets with up arrows; the exchange stamps them CLOSED and coins are dumped; dominoes fall while the price steps down',
    { canvas: 'tall', mood: 'light', Component: BDomino, beats: [...beat('s15', ['', 'third', 'domino']), ...beat('s16', ['', 'bet', 'rising']), ...beat('s17', ['', 'dropped', 'automatically', 'closed', 'forcing', 'selling']), ...beat('s18', ['', 'fall', 'liquidated', 'further'])],
      scenes: [S('s15', 'domino effect', ['trading room', 'dominoes', 'labels']), S('s16', 'bets on rising', ['trading room', 'traders', 'long cards', 'coin']), S('s17', 'auto-closed', ['trading room', 'chart screen', 'closed cards', 'coins dumped']), S('s18', 'the cascade', ['trading room', 'chart screen', 'falling dominoes'])], sfx: [] }),
  makePiece('btc-lesson', 'Bitcoin crash lesson + CTA: in the study a blockchain cube, NOT TECH ALONE; confidence meter, big-money bank and a brain on the high street; a newspaper headline sets off panic in the rain; you wave in the calm trading room',
    { canvas: 'tall', mood: 'light', Component: BLesson, beats: [...beat('s19', ['', 'lesson']), ...beat('s20', ['', 'technology', 'alone']), ...beat('s21', ['', 'confidence', 'institutional', 'psychology']), ...beat('s22', ['', 'headline', 'market', 'panic']), ...beat('s23', ['', 'stories', 'markets', 'technology'])],
      scenes: [S('s19', 'the real lesson', ['study', 'spotlight', 'blockchain cube']), S('s21', 'three drivers', ['shop street', 'confidence meter', 'bank', 'brain']), S('s22', 'one headline', ['rainy street', 'newspaper', 'panicking people', 'alarm']), S('s23', 'follow', ['trading room', 'spinning coin', 'wave'])], sfx: [] }),
]
