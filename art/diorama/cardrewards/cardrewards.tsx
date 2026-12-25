// ============================================================
// SHORT — "Why Credit Card Rewards Aren't Really Free" (2026-11-18)
// Own world: "money plumbing" — a slate-blue wall of copper pipes and
// valves; coins flow through the pipes from shoppers → shop → bank →
// a REWARDS tap. The hero object is a glossy credit card that drips
// cash back.
// Visual hook (r100/r110): frame 0 = a card with gold coins dripping
// out (FREE MONEY?); on "come from" the camera-free reveal — the wall
// behind lights up with pipes and you see where the coins really flow.
// Story (r118): swipe fee 2.26% (a tiny valve on every payment; $100 →
// $2.26) → $100B+ a year → shops raise prices for everyone (price tags
// tick up, even a cash payer) → Boston Fed: reward homes +$756, cash homes
// −$23 → interest: $15B a year flows from borrowers to full-payers →
// store cards ≈ 33% APR vs 2% back (a big drain vs a small drip) →
// twist: points devalued (CFPB 2024 warning) → payoff: pay in full.
// Sourced: Nilson via NACS; Merchants Payments Coalition; Boston Fed via
// American Banker; Agarwal et al. (Fed FEDS 2023); CFPB Dec 2024.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270. Brand-neutral card.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const S0 = '#34485E', S1 = '#1B2634', COPPER = '#C8794A', COPPER2 = '#8E4F2C', GOLD = '#F2C14E', WHITE = '#FFFFFF', RED = '#E5484D', GREEN = '#3CD68A', CREAM = '#F3E9DA', INK = '#111A24'

// ------------------------------------------------------------ the world
// # a copper pipe path with coins flowing along it
const Pipe: React.FC<{ d: string; o?: number; w?: number }> = ({ d, o = 1, w = 34 }) => (
  <g opacity={o}><path d={d} stroke={COPPER2} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={COPPER} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#E7A57C" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" /></g>
)
const Flow: React.FC<{ f: number; pts: [number, number][]; n?: number; speed?: number; o?: number; col?: string }> = ({ f, pts, n = 6, speed = 40, o = 1, col = GOLD }) => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), total = segs.reduce((a, b) => a + b, 0)
  const at = (t: number) => { let d = t * total; for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const k = d / segs[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)] } d -= segs[i] } return pts[pts.length - 1] }
  return <g opacity={o}>{Array.from({ length: n }, (_, k) => { const [x, y] = at(((f / speed) + k / n) % 1); return <circle key={k} cx={x} cy={y} r={13} fill={col} stroke={INK} strokeWidth={3} /> })}</g>
}
const Card: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; drip?: number; f: number }> = ({ x, y, s = 1, rot = 0, o = 1, drip = 0, f }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-230} y={-145} width={460} height={290} rx={30} fill="#2A3D6B" /><rect x={-230} y={-145} width={460} height={290} rx={30} fill="url(#ccgloss)" />
    <defs><linearGradient id="ccgloss" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={WHITE} stopOpacity={0.25} /><stop offset="0.5" stopColor={WHITE} stopOpacity={0} /></linearGradient></defs>
    <rect x={-180} y={-60} width={74} height={56} rx={8} fill={GOLD} />
    <text x={-180} y={90} fill={WHITE} style={{ font: '400 38px "Bebas Neue"', letterSpacing: 6 }}>•••• •••• •••• 1234</text>
    <text x={180} y={-90} textAnchor="end" fill={GOLD} style={{ font: '400 36px "Bebas Neue"', letterSpacing: 4 }}>REWARDS</text>
    {drip > 0 && Array.from({ length: 5 }, (_, k) => { const t = ((f / 22) + k / 5) % 1; return <circle key={k} cx={-120 + k * 60} cy={150 + 260 * t} r={16} fill={GOLD} stroke={INK} strokeWidth={3} opacity={drip * (1 - t)} /> })}
  </g>
)
const Shop: React.FC<{ x: number; y: number; s?: number; o?: number; price?: string }> = ({ x, y, s = 1, o = 1, price }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-130} y={-110} width={260} height={220} rx={10} fill={CREAM} /><path d="M-150 -110 H150 L130 -160 H-130 Z" fill={RED} /><rect x={-50} y={10} width={100} height={100} fill="#6B4A3A" />
    <text y={-70} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>SHOP</text>
    {price && <g transform="translate(110 -40) rotate(12)"><path d="M-10 0 H90 L110 26 L90 52 H-10 Z" fill={GOLD} stroke={INK} strokeWidth={3} /><text x={48} y={36} textAnchor="middle" fill={INK} style={{ font: '400 32px "Bebas Neue"' }}>{price}</text></g>}
  </g>
)
const Bank: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-140 -60 L0 -140 L140 -60 Z" fill={CREAM} />{[-100, -50, 0, 50, 100].map((xx) => <rect key={xx} x={xx - 14} y={-54} width={28} height={130} fill={CREAM} />)}<rect x={-160} y={76} width={320} height={26} fill={CREAM} /><text y={150} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>CARD BANK</text></g>
)

// ============================================================ 1) HOOK (s1–s4)
const CcHook: React.FC<PieceProps> = ({ f, c }) => {
  const cash = c('s1:cash'), back = c('s1:back'), pay = c('s1:pay'), free = c('s1:free'), money = c('s1:money'), right = c('s1:right')
  const s2 = c('s2'), reward = c('s2:reward'), come = c('s2:come'), from2 = c('s2:from')
  const fees = c('s3:fees'), prices = c('s3:prices'), carry = c('s3:carry'), balance = c('s3:balance')
  const secret = c('s4:secret')
  const reveal = on(f, come, 12)
  return (
    <g>
      <TallStage id="cch" f={f} />
      <Sky id="cch" top={S0} bottom={S1} />
      {/* # the hidden plumbing behind the wall lights up */}
      <g opacity={reveal}>
        <Pipe d="M330 1180 V900 H520 V700 H700 V520 H900" />
        <Flow f={f} pts={[[330, 1180], [330, 900], [520, 900], [520, 700], [700, 700], [700, 520], [900, 520]]} n={10} />
        {[[fees, 330, 1060, 'FEES'], [prices, 520, 800, 'PRICES'], [balance, 700, 610, 'BALANCES']].map(([at, x, y, t], k) => <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${x} ${y}) scale(${pop(f, at as number)})`}><rect x={-80} y={-30} width={160} height={60} rx={12} fill={INK} stroke={GOLD} strokeWidth={3} /><text y={14} textAnchor="middle" fill={GOLD} style={{ font: '400 38px "Bebas Neue"' }}>{t as string}</text></g>)}
      </g>
      <Card x={lerp(CX + 120, 760, reveal)} y={lerp(700, 1060, reveal)} s={lerp(1.1, 0.55, reveal)} rot={-8} f={f} drip={on(f, cash, 8) * (1 - reveal)} />
      <Flash f={f} at={come} col={GOLD} k={0.12} />
      <g opacity={on(f, free, 6) * (1 - reveal)}><Label x={CX + 120} y={460} text="FREE MONEY?" size={70} font="Bebas Neue" color={GOLD} /></g>
      <Person f={f} who="buyer" beats={[[0, 'celebrate', 'smiling'], [right, 'thumbsUp', 'smiling'], [s2, 'think', 'thinking'], [come, 'shock', 'shocked'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.82} />
      <Headline f={f} y={300} lines={[[cash, 'CASH BACK!', GOLD, 150], [free, 'FREE MONEY…?', CREAM, 140], [s2, 'WHERE DOES IT COME FROM?', CREAM, 96], [fees, 'FEES · PRICES · DEBT', GOLD, 116], [secret, 'THE SECRET', CREAM, 140]]} />
      <Vignette id="cch" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE SWIPE FEE (s5–s9)
const CcFee: React.FC<PieceProps> = ({ f, c }) => {
  const pay = c('s5:pay'), card = c('s5:card'), shop = c('s5:shop'), fee = c('s5:fee')
  const n2023 = c('s6:2023'), networks = c('s6:networks'), averaged = c('s6:averaged'), n226 = c('s6:226'), payment = c('s6:payment')
  const n100 = c('s7:100'), purchase = c('s7:purchase'), pays = c('s7:pays'), n2 = c('s7:2'), n26 = c('s7:26')
  const add = c('s8:add'), up8 = c('s8:up'), n100b = c('s8:100'), year = c('s8:year')
  const part = c('s9:part'), rewards = c('s9:rewards')
  return (
    <g>
      <TallStage id="ccf" f={f} />
      <Sky id="ccf" top={S0} bottom={S1} />
      <Shop x={240} y={760} s={0.95} />
      <Bank x={780} y={720} s={0.85} o={on(f, part - 4, 6)} />
      {/* # the payment pipe from shop to bank with a small valve taking a slice */}
      <Pipe d="M380 760 H700" o={on(f, card, 6)} />
      <g opacity={on(f, fee, 6)} transform="translate(540 760)"><circle r={44} fill={COPPER2} stroke={COPPER} strokeWidth={8} /><path d={`M0 0 L${Math.cos(f / 8) * 30} ${Math.sin(f / 8) * 30}`} stroke={CREAM} strokeWidth={8} strokeLinecap="round" /></g>
      <Flow f={f} pts={[[380, 760], [700, 760]]} n={5} speed={30} o={on(f, card, 6)} />
      <g opacity={on(f, fee, 6)}><path d="M540 800 V900" stroke={COPPER} strokeWidth={14} /><Flow f={f} pts={[[540, 800], [540, 900]]} n={2} speed={20} col={RED} /></g>
      <g opacity={on(f, n226, 6) * (1 - on(f, n100, 6))} transform={`translate(540 980) scale(${pop(f, n226)})`}><rect x={-140} y={-50} width={280} height={100} rx={20} fill={RED} /><text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 66px "Bebas Neue"' }}>≈ 2.26%</text></g>
      <g opacity={on(f, n100, 6) * (1 - on(f, add, 6))} transform={`translate(540 980) scale(${pop(f, n100)})`}><rect x={-200} y={-56} width={400} height={112} rx={20} fill={CREAM} /><text y={-8} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>ON $100:</text><text y={40} textAnchor="middle" fill={RED} style={{ font: '400 54px "Bebas Neue"' }}>{f >= n2 ? 'SHOP PAYS $2.26' : 'SHOP PAYS…'}</text></g>
      <g opacity={on(f, up8, 6) * (1 - on(f, n100b, 6))}>{Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={540} cy={1080 - k * 16 * on(f, up8 + k, 3)} rx={60} ry={16} fill={GOLD} stroke={INK} strokeWidth={3} />)}</g>
      <g opacity={on(f, n100b, 6)} transform={`translate(540 1000) scale(${pop(f, n100b)})`}><rect x={-240} y={-60} width={480} height={120} rx={20} fill={GOLD} /><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>$100+ BILLION</text><text y={42} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>IN ONE YEAR · 2023</text></g>
      <g opacity={on(f, rewards, 6)}><Pipe d="M780 860 V1060 H600" w={24} /><Flow f={f} pts={[[780, 860], [780, 1060], [600, 1060]]} n={3} speed={26} /><Label x={560} y={1140} text="→ YOUR REWARDS" size={46} font="Bebas Neue" color={GOLD} /></g>
      <Headline f={f} y={300} lines={[[pay, 'EVERY CARD PAYMENT', CREAM, 116], [fee, 'THE SHOP PAYS A FEE', RED, 116], [n2023, 'TWO BIGGEST NETWORKS', CREAM, 110], [n100, 'ON A $100 PURCHASE', CREAM, 116], [add, 'ADD IT ALL UP', GOLD, 140], [part, 'IT FUNDS YOUR REWARDS', GOLD, 106]]} />
      <Vignette id="ccf" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) PRICES + INTEREST (s10–s18)
const CcCatch: React.FC<PieceProps> = ({ f, c }) => {
  const first = c('s10:first'), eat = c('s10:eat'), build = c('s10:build'), prices = c('s10:prices')
  const everyone = c('s11:everyone'), more = c('s11:more'), cash = c('s11:cash')
  const economists = c('s12:economists'), boston = c('s12:boston'), means = c('s12:means')
  const estimated = c('s13:estimated'), reward = c('s13:reward'), n756 = c('s13:756'), paying13 = c('s13:paying'), cash13 = c('s13:cash'), n23 = c('s13:23')
  const second = c('s14:second'), interest = c('s14:interest')
  const federal = c('s15:federal'), study = c('s15:study'), n15 = c('s15:15'), year15 = c('s15:year'), holders = c('s15:cardholders'), others = c('s15:others')
  const strong = c('s16:strong'), full = c('s16:full'), earn = c('s16:earn'), rewards16 = c('s16:rewards'), interest16 = c('s16:interest'), carry = c('s16:carry'), debt = c('s16:debt'), fund = c('s16:fund')
  const same = c('s16b:same'), great = c('s16b:great'), expensive = c('s16b:expensive')
  const huge = c('s17:huge'), store = c('s17:store'), n33 = c('s17:33'), accounts = c('s17:accounts')
  const getting = c('s18:getting'), n2 = c('s18:2'), n33b = c('s18:33'), owe = c('s18:owe')
  const P1 = 1 - on(f, second - 2, 8), P2 = on(f, second - 2, 8) * (1 - on(f, huge - 2, 8)), P3 = on(f, huge - 2, 8)
  return (
    <g>
      <TallStage id="ccc" f={f} />
      <Sky id="ccc" top={S0} bottom={S1} />
      {/* # P1: price tags tick up for everyone, even the cash payer; Boston Fed +$756 / −$23 */}
      <g opacity={P1}>
        <Shop x={500} y={640} s={0.9} price={f >= build ? '$102' : '$100'} />
        <g opacity={on(f, everyone, 6) * (1 - on(f, estimated, 6))}>
          <Card x={300} y={980} s={0.42} f={f} /><text x={300} y={1100} textAnchor="middle" fill={CREAM} style={{ font: '400 38px "Bebas Neue"' }}>CARD PAYER</text>
          <g transform="translate(700 980)"><rect x={-110} y={-55} width={220} height={110} rx={10} fill="#7FB59A" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" fill={INK} style={{ font: '400 48px "Bebas Neue"' }}>$ CASH</text></g><text x={700} y={1100} textAnchor="middle" fill={CREAM} style={{ font: '400 38px "Bebas Neue"' }}>{f >= cash ? 'CASH PAYER PAYS MORE TOO' : 'CASH PAYER'}</text>
        </g>
        <g opacity={on(f, estimated, 6)}>
          <g opacity={on(f, n756, 6)} transform={`translate(300 1000) scale(${pop(f, n756)})`}><rect x={-170} y={-70} width={340} height={140} rx={20} fill={GREEN} /><text y={-4} textAnchor="middle" fill={INK} style={{ font: '400 60px "Bebas Neue"' }}>+$756 / YEAR</text><text y={44} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>REWARD-CARD HOMES</text></g>
          <g opacity={on(f, paying13, 6)} transform={`translate(700 1000) scale(${pop(f, paying13)})`}><rect x={-170} y={-70} width={340} height={140} rx={20} fill={RED} /><text y={-4} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>{f >= n23 ? '−$23 / YEAR' : '−$…'}</text><text y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 34px "Bebas Neue"' }}>CASH-PAYING HOMES</text></g>
        </g>
      </g>
      {/* # P2: interest — a big pipe of coins flows from BORROWERS to FULL PAYERS ($15B a year) */}
      <g opacity={P2}>
        <g opacity={on(f, study, 6)}>
          <g transform="translate(220 640)"><circle r={90} fill={RED} opacity={0.85} /><text y={14} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>CARRY DEBT</text></g>
          <g transform="translate(780 640)"><circle r={90} fill={GREEN} opacity={0.85} /><text y={14} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>PAY IN FULL</text></g>
          <g opacity={on(f, rewards16, 6)}><text x={780} y={770} textAnchor="middle" fill={GREEN} style={{ font: '400 40px "Bebas Neue"' }}>+ MORE REWARDS</text></g><g opacity={on(f, interest16, 6)}><text x={780} y={814} textAnchor="middle" fill={GREEN} style={{ font: '400 40px "Bebas Neue"' }}>− LESS INTEREST</text></g>
          <Pipe d="M310 640 H690" w={40} /><Flow f={f} pts={[[310, 640], [690, 640]]} n={7} speed={24} />
        </g>
        <g opacity={on(f, n15, 6)} transform={`translate(${CX} 920) scale(${pop(f, n15)})`}><rect x={-230} y={-60} width={460} height={120} rx={20} fill={GOLD} /><text y={-4} textAnchor="middle" fill={INK} style={{ font: '400 62px "Bebas Neue"' }}>≈ $15 BILLION</text><text y={44} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>{f >= year15 ? 'EVERY YEAR' : ''}</text></g>
        <g opacity={on(f, holders, 6) * (1 - on(f, same, 6))}><Label x={CX} y={1060} text="FROM SOME CARDHOLDERS → TO OTHERS" size={44} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, same, 6)}><Label x={CX} y={1040} text={f >= expensive ? 'SAME CARD: A DEAL — OR A HABIT' : 'SAME CARD…'} size={52} font="Bebas Neue" color={CREAM} /></g>
      </g>
      {/* # P3: 33% drain vs 2% drip */}
      <g opacity={P3}>
        <g opacity={on(f, store, 6)} transform={`translate(${CX} 560) scale(${pop(f, store)})`}><rect x={-230} y={-60} width={460} height={120} rx={20} fill={RED} /><text y={-4} textAnchor="middle" fill={WHITE} style={{ font: '400 62px "Bebas Neue"' }}>≈ 33% INTEREST</text><text y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 32px "Bebas Neue"' }}>STORE CARDS · NEW ACCOUNTS</text></g>
        {/* # a bucket: 2% drips in from the top, 33% gushes out the bottom */}
        <g opacity={on(f, getting, 6)} transform="translate(500 920)">
          <path d="M-150 -120 H150 L120 140 H-120 Z" fill="#2B3A4C" stroke={CREAM} strokeWidth={6} />
          <path d={`M-140 ${-120 + 200 * (1 - on(f, owe, 30) * 0.8)} H140 L120 140 H-120 Z`} fill={GOLD} opacity={0.7} />
          <g opacity={on(f, n2, 6)}><circle cx={0} cy={-170 + ((f / 3) % 40)} r={10} fill={GOLD} /><text x={180} y={-150} fill={GREEN} style={{ font: '400 48px "Bebas Neue"' }}>+2% IN</text></g>
          <g opacity={on(f, n33b, 6)}><path d="M0 140 V260" stroke={RED} strokeWidth={50} strokeLinecap="round" /><text x={180} y={220} fill={RED} style={{ font: '400 48px "Bebas Neue"' }}>−33% OUT</text></g>
        </g>
      </g>
      <Headline f={f} y={300} lines={[[first, 'CATCH 1: PRICES', GOLD, 130], [everyone, 'EVERYONE PAYS MORE', RED, 120], [economists, 'BOSTON FED ECONOMISTS', CREAM, 106], [second, 'CATCH 2: INTEREST', GOLD, 130], [federal, 'A FEDERAL RESERVE STUDY', CREAM, 100], [strong, 'WHO WINS, WHO PAYS', CREAM, 120], [huge, 'AND IT CAN BE HUGE', RED, 120], [getting, '2% BACK VS 33% OWED', GOLD, 110]]} />
      <Vignette id="ccc" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s19–s22, cta)
const CcEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s19:twist'), points = c('s19:points'), lose = c('s19:lose'), value = c('s19:value')
  const n2024 = c('s20:2024'), watchdog = c('s20:watchdog'), warned = c('s20:warned'), cutting = c('s20:cutting'), points20 = c('s20:points'), sign20 = c('s20:sign'), illegal = c('s20:illegal')
  const use = c('s21:use'), cards21 = c('s21:cards'), full = c('s21:full'), month = c('s21:month'), cant = c("s21:can't"), interest = c('s21:interest'), back = c('s21:back')
  const never = c('s22:never'), free = c('s22:free'), someone = c('s22:someone'), often = c('s22:often'), card = c('s22:card')
  const cta = c('cta'), next = c('cta:next'), bank = c('cta:bank'), nothing = c('cta:nothing'), savings = c('cta:savings'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, use - 2, 8), P2 = on(f, use - 2, 8)
  return (
    <g>
      <TallStage id="cce" f={f} />
      <g opacity={A}>
        <Sky id="cce" top={S0} bottom={S1} />
        {/* # P1: a points jar that shrinks; CFPB warning stamp */}
        <g opacity={P1}>
          <g opacity={on(f, points, 6)} transform="translate(280 760)"><rect x={-120} y={-160} width={240} height={320} rx={30} fill="none" stroke={CREAM} strokeWidth={8} /><rect x={-110} y={150 - 290 * lerp(1, 0.45, on(f, lose, 24))} width={220} height={290 * lerp(1, 0.45, on(f, lose, 24))} rx={20} fill={GOLD} /><text y={210} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>YOUR POINTS</text></g>
          <g opacity={on(f, watchdog, 6)} transform={`translate(700 700) scale(${pop(f, watchdog)})`}><rect x={-220} y={-110} width={440} height={220} rx={16} fill={CREAM} /><text y={-40} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>US CONSUMER WATCHDOG</text><text y={20} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>{f >= sign20 ? 'CUT POINTS AFTER SIGN-UP?' : f >= points20 ? 'CUTTING POINTS…' : '2024'}</text>
            <g opacity={on(f, illegal, 4)} transform={`rotate(-10) scale(${pop(f, illegal)})`}><rect x={-150} y={40} width={300} height={60} rx={8} fill="none" stroke={RED} strokeWidth={6} /><text y={84} textAnchor="middle" fill={RED} style={{ font: '400 40px "Bebas Neue"' }}>MAY BE ILLEGAL</text></g></g>
        </g>
        {/* # P2: the pay-in-full rule; then the drain closes */}
        <g opacity={P2}>
          <g opacity={on(f, cards21, 6) * (1 - on(f, full, 6))}><Card x={CX + 80} y={620} s={0.5} f={f} /></g>
          <g opacity={on(f, full, 6)} transform={`translate(${CX + 80} 600) scale(${pop(f, full)})`}><rect x={-260} y={-70} width={520} height={140} rx={24} fill={GREEN} /><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>PAY THE FULL BILL</text><text y={44} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>EVERY MONTH</text></g>
          <g opacity={on(f, cant, 6)} transform={`translate(${CX + 80} 790) scale(${pop(f, cant)})`}><rect x={-260} y={-56} width={520} height={112} rx={24} fill={RED} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>OR INTEREST BEATS REWARDS</text></g>
          <g opacity={on(f, someone, 6)}><Card x={CX + 80} y={1020} s={0.5} f={f} /><Label x={CX + 80} y={1160} text="SOMEONE ALWAYS PAYS" size={48} font="Bebas Neue" color={GOLD} /></g>
          <Person f={f} who="buyer" beats={[[use, 'explain', 'neutral'], [cant, 'crossNoA', 'smug', 'crossNoB', 10], [often, 'point', 'thinking']]} x={140} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a savings jar with a tiny 0.0…% sign and a snail */}
        <Sky id="cce2" top="#E9F2EC" bottom="#C9DDD0" />
        <g transform={`translate(${CX + 120} 820)`} opacity={on(f, bank, 6)}>
          <rect x={-150} y={-200} width={300} height={380} rx={40} fill="none" stroke="#2F5D47" strokeWidth={10} /><rect x={-140} y={60} width={280} height={110} rx={30} fill="#7FB59A" />
          <g opacity={on(f, nothing, 6)} transform={`scale(${pop(f, nothing)})`}><text y={-40} textAnchor="middle" fill="#2F5D47" style={{ font: '400 110px "Bebas Neue"' }}>0.0…%</text></g>
          <g transform={`translate(${lerp(-120, 60, on(f, savings, 60))} 230)`}><path d="M-40 0 Q-40 -50 0 -50 Q40 -50 40 0 Z" fill="#C8794A" /><path d="M40 0 H70 L60 -20" stroke="#2F5D47" strokeWidth={6} fill="none" /></g>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [nothing, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', GOLD, 150], [points, 'POINTS CAN SHRINK', CREAM, 130], [warned, 'A WARNING · 2024', RED, 130], [use, 'THE ONE RULE', GREEN, 140], [never, 'NEVER REALLY FREE', GOLD, 130], [next, 'NEXT VIDEO', INK, 120], [savings, 'TINY SAVINGS INTEREST', '#2F5D47', 104]]} />
      <Vignette id="cce" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const CARDREWARDS = [
  makePiece('cc-hook', 'Short hook (r100/r110): a slate-blue wall; a glossy REWARDS credit card drips gold coins (CASH BACK!, FREE MONEY?); on "come from" copper pipes light up behind the wall and coins flow through them past three valves labelled FEES, PRICES and BALANCES (WHERE DOES IT COME FROM?)', {
    canvas: 'tall', mood: 'dark', Component: CcHook,
    beats: [...beat('s1', ['', 'cash', 'back', 'pay', 'free', 'money', 'right']), ...beat('s2', ['', 'reward', 'come', 'from']), ...beat('s3', ['', 'fees', 'prices', 'carry', 'balance']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:cash', 'cash', 0.35], ['s2:come', 'impact', 0.4], ['s3:fees', 'pop', 0.3], ['s3:prices', 'pop', 0.3], ['s3:balance', 'pop', 0.3], ['s4:secret', 'chime', 0.4]] }),
  makePiece('cc-fee', 'Short: a little SHOP sends a coin pipe to a CARD BANK; a copper valve skims a red trickle (THE SHOP PAYS A FEE, ≈ 2.26%), ON $100: SHOP PAYS $2.26, a gold $100+ BILLION IN ONE YEAR · 2023 card; a small pipe from the bank feeds → YOUR REWARDS', {
    canvas: 'tall', mood: 'dark', Component: CcFee,
    beats: [...beat('s5', ['', 'pay', 'card', 'shop', 'fee']), ...beat('s6', ['', '2023', 'networks', 'averaged', '226', 'payment']), ...beat('s7', ['', '100', 'purchase', 'pays', '2', '26']), ...beat('s8', ['', 'add', 'up', '100', 'year']), ...beat('s9', ['', 'part', 'rewards'])],
    sfx: [['s5:fee', 'tick', 0.3], ['s6:226', 'thud', 0.4], ['s7:26', 'cash', 0.35], ['s8:100', 'thud', 0.45], ['s9:rewards', 'ding', 0.35]] }),
  makePiece('cc-catch', 'Short: CATCH 1 — the shop\'s price tag ticks from $100 to $102 for a CARD PAYER and a CASH PAYER alike (EVERYONE PAYS MORE), then Boston Fed results: green +$756 / YEAR REWARD-CARD HOMES vs red −$23 / YEAR CASH-PAYING HOMES; CATCH 2 — a fat copper pipe carries coins from a red CARRY DEBT circle to a green PAY IN FULL circle (≈ $15 BILLION EVERY YEAR, SAME CARD: A DEAL — OR A HABIT); a red ≈ 33% INTEREST card and a bucket where +2% drips in while −33% gushes out', {
    canvas: 'tall', mood: 'dark', Component: CcCatch,
    beats: [...beat('s10', ['', 'first', 'eat', 'build', 'prices']), ...beat('s11', ['', 'everyone', 'more', 'cash']), ...beat('s12', ['', 'economists', 'boston', 'means']), ...beat('s13', ['', 'estimated', 'reward', '756', 'paying', 'cash', '23']), ...beat('s14', ['', 'second', 'interest']), ...beat('s15', ['', 'federal', 'study', '15', 'year', 'cardholders', 'others']), ...beat('s16', ['', 'strong', 'full', 'earn', 'rewards', 'interest', 'carry', 'debt', 'fund']), ...beat('s16b', ['', 'same', 'great', 'expensive']), ...beat('s17', ['', 'huge', 'store', '33', 'accounts']), ...beat('s18', ['', 'getting', '2', '33', 'owe'])],
    sfx: [['s10:build', 'tick', 0.3], ['s13:756', 'ding', 0.35], ['s13:23', 'thud', 0.35], ['s14:second', 'chime', 0.35], ['s15:15', 'cash', 0.4], ['s17:33', 'thud', 0.45], ['s18:owe', 'swish', 0.3]] }),
  makePiece('cc-end', 'Short twist + payoff + CTA: a YOUR POINTS jar that shrinks while a US CONSUMER WATCHDOG · 2024 card gets a red MAY BE ILLEGAL stamp; then a green PAY THE FULL BILL EVERY MONTH card, a red OR INTEREST BEATS REWARDS card, the small card with SOMEONE ALWAYS PAYS; teaser — a savings jar with a tiny 0.0…% sign and a snail crawling past', {
    canvas: 'tall', mood: 'dark', Component: CcEnd,
    beats: [...beat('s19', ['', 'twist', 'points', 'lose', 'value']), ...beat('s20', ['', '2024', 'watchdog', 'warned', 'cutting', 'points', 'sign', 'illegal']), ...beat('s21', ['', 'use', 'cards', 'full', 'month', "can't", 'interest', 'back']), ...beat('s22', ['', 'never', 'free', 'someone', 'often', 'card']), ...beat('cta', ['', 'next', 'bank', 'nothing', 'savings', 'follow'])],
    sfx: [['s19:twist', 'chime', 0.4], ['s19:lose', 'swish', 0.3], ['s20:illegal', 'impact', 0.4], ['s21:full', 'ding', 0.35], ['cta:nothing', 'pop', 0.35]] }),
]
