// ============================================================
// SHORT — "Why Car Dealers Push You to Take Their Financing" (2026-11-18)
// Own world: the dealership finance office — a small windowless room,
// warm wood desk, a desk lamp, a framed "EMPLOYEE OF THE MONTH", one
// thick stack of paperwork; deep teal walls. The hero object is the
// LOAN CONTRACT with a rate box that someone keeps writing over.
// Visual hook (r100/r110): frame 0 = a big green handshake ✓ "PRICE
// AGREED"; then a door marked FINANCE swings open and a "SALE #2" sign
// lights up above the desk.
// Story (r118): the buy rate (lender's card 5.9%) vs the rate written on
// your contract 7.9% (pen strike) → the 2-point dealer reserve: a slice
// of each payment slides to the dealer → $30,000 / 72 months: +$29 a
// month, > $2,000 overall → typical cap 2–2.5 points → add-ons stacked
// on the loan → $1,989 profit per car (2026), 40–60% of profit → twist:
// unfair markups (Ally 2013: 235,000 borrowers, $98M) → payoff:
// bring your own pre-approved offer, ask them to beat it.
// Sourced: Rework F&I guides; StoneEagle via Dealership Guy; F&I
// Magazine on the Ally settlement; computed worked example.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270. Brand-neutral.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const T0 = '#2F5C63', T1 = '#16302F', WOOD = '#8A5A34', WOOD2 = '#5E3B22', PAPER = '#FBF6EC', INK = '#1A2526', RED = '#E5484D', GREEN = '#3CD68A', GOLD = '#F2C14E', WHITE = '#FFFFFF'

// ------------------------------------------------------------ the world
const Office: React.FC<{ f: number; lamp?: number }> = ({ f, lamp = 1 }) => (
  <g>
    <rect x={0} y={1160} width={W} height={140} fill="#3A2A20" />
    <g transform="translate(120 520) scale(0.8)"><rect x={-70} y={-80} width={140} height={160} fill={GOLD} stroke={WOOD2} strokeWidth={6} /><circle cy={-20} r={30} fill="#C68A5E" /><text y={60} textAnchor="middle" fill={INK} style={{ font: '400 22px "Bebas Neue"' }}>EMPLOYEE OF THE MONTH</text></g>
    <g opacity={lamp}><circle cx={300} cy={860} r={160} fill={GOLD} opacity={0.08 + 0.02 * Math.sin(f / 9)} /><path d="M260 820 L340 820 L320 770 L280 770 Z" fill={GOLD} /><path d="M300 820 V960" stroke={INK} strokeWidth={6} /></g>
  </g>
)
const Desk: React.FC = () => (
  <g><rect x={120} y={960} width={800} height={40} rx={8} fill={WOOD} /><rect x={140} y={1000} width={30} height={160} fill={WOOD2} /><rect x={870} y={1000} width={30} height={160} fill={WOOD2} /></g>
)
// # the loan contract: a rate box; struck = old rate crossed with the new rate written over
const Contract: React.FC<{ x: number; y: number; s?: number; rate?: string; over?: string; strike?: number; o?: number; rows?: string[]; rowO?: number[] }> = ({ x, y, s = 1, rate = '?', over, strike = 0, o = 1, rows = [], rowO = [] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-190} y={-240} width={380} height={480} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} />
    <text y={-190} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 6 }}>LOAN CONTRACT</text>
    {[0, 1, 2].map((k) => <rect key={k} x={-150} y={-160 + k * 30} width={300} height={12} rx={6} fill="#DDD3C2" />)}
    <rect x={-150} y={-60} width={300} height={110} rx={10} fill="none" stroke={INK} strokeWidth={4} />
    <text x={-130} y={-30} fill={INK} style={{ font: '400 28px "Bebas Neue"' }}>INTEREST RATE</text>
    <text y={36} textAnchor="middle" fill={INK} opacity={1 - 0.6 * strike} style={{ font: '400 62px "Bebas Neue"' }}>{rate}</text>
    {strike > 0 && <path d={`M-80 18 L${lerp(-80, 80, strike)} 10`} stroke={RED} strokeWidth={8} strokeLinecap="round" />}
    {over && strike > 0.9 && <text x={110} y={-4} textAnchor="middle" fill={RED} transform="rotate(-10 110 -4)" style={{ font: '400 56px "Bebas Neue"' }}>{over}</text>}
    {rows.map((r, k) => <g key={k} opacity={rowO[k] ?? 1}><rect x={-160} y={70 + k * 46} width={320} height={38} rx={8} fill={GOLD} opacity={0.5} /><text x={-140} y={98 + k * 46} fill={INK} style={{ font: '400 28px "Bebas Neue"' }}>{'+ ' + r}</text></g>)}
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const DfHook: React.FC<PieceProps> = ({ f, c }) => {
  const agree = c('s1:agree'), price = c('s1:price'), walked = c('s1:walked'), office = c('s1:office'), second = c('s1:second'), sale = c('s1:sale')
  const s2 = c('s2'), push = c('s2:push'), loans = c('s2:loans')
  const loan = c('s3:loan'), money = c('s3:money'), interest = c('s3:interest'), rate = c('s3:rate')
  const secret = c('s4:secret')
  const door = on(f, walked, 12)
  return (
    <g>
      <TallStage id="dfh" f={f} />
      <Sky id="dfh" top={T0} bottom={T1} />
      {/* # PRICE AGREED handshake */}
      <g opacity={1 - on(f, office, 8)} transform={`translate(${CX} 760) scale(${pop(f, agree)})`}>
        <circle r={170} fill={GREEN} opacity={0.2} />
        <path d="M-150 20 L-60 -30 L0 0 L60 -30 L150 20 L60 80 L0 50 L-60 80 Z" fill="#C68A5E" stroke={INK} strokeWidth={6} />
        <g opacity={on(f, price, 6)}><rect x={-160} y={130} width={320} height={80} rx={16} fill={GREEN} /><text y={184} textAnchor="middle" fill={INK} style={{ font: '400 52px "Bebas Neue"' }}>✓ PRICE AGREED</text></g>
      </g>
      {/* # the FINANCE door swings open, SALE #2 lights up */}
      <g opacity={on(f, walked - 2, 6)}>
        <Office f={f} lamp={on(f, office, 8)} />
        <g transform="translate(560 820)"><rect x={-130} y={-260} width={260} height={400} fill={INK} /><g transform={`translate(-130 0) scale(${lerp(1, 0.15, door)} 1) translate(130 0)`}><rect x={-130} y={-260} width={260} height={400} fill={WOOD} stroke={WOOD2} strokeWidth={6} /><text y={-180} textAnchor="middle" fill={GOLD} style={{ font: '400 50px "Bebas Neue"' }}>FINANCE</text><circle cx={100} cy={-40} r={12} fill={GOLD} /></g></g>
        <g opacity={on(f, second, 6)} transform={`translate(560 480) scale(${pop(f, second)})`}><rect x={-170} y={-50} width={340} height={100} rx={20} fill={RED} /><text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 66px "Bebas Neue"' }}>SALE #2</text></g>
      </g>
      <g opacity={on(f, rate, 6)} transform={`translate(810 900) scale(${pop(f, rate)})`}><circle r={70} fill={GOLD} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>%</text></g>
      <Person f={f} who="buyer" beats={[[0, 'celebrate', 'smiling'], [walked, 'walkA', 'neutral', 'walkB', 10], [second, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={170} y={1270} s={0.82} />
      <Headline f={f} y={300} lines={[[agree, 'PRICE AGREED', GREEN, 150], [walked, 'THEN… A SMALL OFFICE', WHITE, 116], [s2, 'WHY PUSH THEIR LOANS?', WHITE, 110], [loan, 'THE LOAN PAYS THEM TOO', GOLD, 110], [secret, 'THE SECRET', WHITE, 140]]} />
      <Vignette id="dfh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE MARKUP (s5–s11)
const DfMarkup: React.FC<PieceProps> = ({ f, c }) => {
  const arranges = c('s5:arranges'), lender = c('s5:lender'), lowest = c('s5:lowest'), buy = c('s5:buy'), rate5 = c('s5:rate')
  const doesnt = c("s6:doesn't"), offer = c('s6:offer'), add = c('s6:add'), top = c('s6:top')
  const guide = c('s7:guide'), example7 = c('s7:example'), n59 = c('s7:59'), writes = c('s7:writes'), n79 = c('s7:79')
  const extra = c('s8:extra'), reserve = c('s8:reserve'), goes = c('s8:goes'), dealer8 = c('s8:dealer#2')
  const n30000 = c('s9:30000'), n72 = c('s9:72'), n29 = c('s9:29'), month = c('s9:month')
  const whole = c('s10:whole'), n2000 = c('s10:2000'), car = c('s10:car')
  const cap = c('s11:cap'), n25 = c('s11:25'), lot = c('s11:lot')
  const P1 = 1 - on(f, n30000 - 2, 8), P2 = on(f, n30000 - 2, 8)
  return (
    <g>
      <TallStage id="dfm" f={f} />
      <Sky id="dfm" top={T0} bottom={T1} />
      <Office f={f} /><Desk />
      {/* # P1: the lender's card says 5.9% (buy rate); the contract gets 7.9% written over it */}
      <g opacity={P1}>
        <g opacity={on(f, lender, 6)} transform={`translate(260 640) rotate(-6) scale(${pop(f, lender)})`}><rect x={-150} y={-90} width={300} height={180} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-40} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>FROM THE LENDER</text><text y={36} textAnchor="middle" fill={GREEN} style={{ font: '400 70px "Bebas Neue"' }}>{f >= n59 ? '5.9%' : f >= buy ? 'BUY RATE' : '…'}</text></g>
        <Contract x={680} y={720} s={0.85} rate={f >= n59 ? '5.9%' : '?'} over="7.9%" strike={on(f, n79, 10)} o={on(f, offer, 6)} />
        <g opacity={on(f, example7, 4) * (1 - on(f, extra, 6))} transform={`translate(680 470) rotate(-6) scale(${pop(f, example7)})`}><rect x={-110} y={-36} width={220} height={72} rx={10} fill="none" stroke={GOLD} strokeWidth={6} /><text y={16} textAnchor="middle" fill={GOLD} style={{ font: '400 46px "Bebas Neue"' }}>EXAMPLE</text></g>
        <g opacity={on(f, add, 6) * (1 - on(f, n79, 6))}><Label x={680} y={1020} text="ADD A LITTLE ON TOP…" size={48} font="Bebas Neue" color={GOLD} /></g>
        {/* # the dealer reserve: a slice of each payment slides off to the dealer */}
        <g opacity={on(f, reserve, 6)}><Label x={680} y={1020} text="+2 POINTS = DEALER RESERVE" size={48} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, goes, 6)}>{Array.from({ length: 4 }, (_, k) => { const t = ((f - goes) / 20 + k / 4) % 1; return <circle key={k} cx={lerp(680, 860, t)} cy={lerp(820, 560, t)} r={16} fill={GOLD} stroke={INK} strokeWidth={3} /> })}</g>
      </g>
      {/* # P2: the worked example and the cap */}
      <g opacity={P2}>
        <g transform="translate(300 700)"><rect x={-190} y={-130} width={380} height={260} rx={16} fill={PAPER} stroke={INK} strokeWidth={4} /><text y={-70} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>$30,000 · 72 MONTHS</text>
          <text x={-150} y={0} fill={GREEN} style={{ font: '400 44px "Bebas Neue"' }}>5.9%: $496/MO</text><g opacity={on(f, n72, 6)}><text x={-150} y={60} fill={RED} style={{ font: '400 44px "Bebas Neue"' }}>7.9%: $525/MO</text></g></g>
        <g opacity={on(f, n29, 6)} transform={`translate(720 620) scale(${pop(f, n29)})`}><rect x={-150} y={-56} width={300} height={112} rx={20} fill={RED} /><text y={-4} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>+$29</text><text y={40} textAnchor="middle" fill={WHITE} style={{ font: '400 32px "Bebas Neue"' }}>EVERY MONTH</text></g>
        <g opacity={on(f, n2000, 6)} transform={`translate(720 790) scale(${pop(f, n2000)})`}><rect x={-160} y={-56} width={320} height={112} rx={20} fill={GOLD} /><text y={-4} textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>{'> $2,000'}</text><text y={40} textAnchor="middle" fill={INK} style={{ font: '400 32px "Bebas Neue"' }}>SAME CAR</text></g>
        <g opacity={on(f, cap, 6)}><Label x={CX} y={1100} text={f >= n25 ? 'TYPICAL CAP: 2–2.5 POINTS' : 'LENDERS CAP IT…'} size={50} font="Bebas Neue" color={WHITE} /></g>
      </g>
      <Headline f={f} y={300} lines={[[arranges, 'THE LENDER\'S RATE', WHITE, 130], [buy, '"THE BUY RATE"', GREEN, 140], [doesnt, 'BUT THE DEALER CAN ADD MORE', GOLD, 92], [guide, 'AN EXAMPLE', WHITE, 150], [extra, 'THE EXTRA 2 POINTS', GOLD, 120], [n30000, 'WHAT IT COSTS YOU', WHITE, 120], [cap, 'STILL A LOT OF MONEY', RED, 120]]} />
      <Vignette id="dfm" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) ADD-ONS + PROFIT + TWIST (s12–s18)
const DfAddons: React.FC<PieceProps> = ({ f, c }) => {
  const second = c('s12:second'), sell = c('s12:sell'), warranties = c('s12:warranties'), protection = c('s12:protection'), extras = c('s12:extras'), loan12 = c('s12:loan')
  const months = c('s13:months'), small = c('s13:small'), together = c('s13:together'), hundreds = c('s13:hundreds'), thousands = c('s13:thousands'), owe = c('s13:owe')
  const half = c('s14:half'), n2026 = c('s14:2026'), n1989 = c('s14:1989'), car = c('s14:car'), alone = c('s14:alone')
  const guide = c('s15:guide'), n40 = c('s15:40'), n60 = c('s15:60'), profit = c('s15:profit')
  const twist = c('s16:twist'), markup = c('s16:markup'), fairly = c('s16:fairly')
  const n2013 = c('s17:2013'), regulators = c('s17:regulators'), lenders = c("s17:lender's"), n235 = c('s17:235000'), minority = c('s17:minority'), paid = c('s17:paid')
  const agreed = c('s18:agreed'), n98 = c('s18:98'), n80 = c('s18:80'), admitting = c('s18:admitting')
  const P1 = 1 - on(f, half - 2, 8), P2 = on(f, half - 2, 8) * (1 - on(f, twist - 2, 8)), P3 = on(f, twist - 2, 8)
  return (
    <g>
      <TallStage id="dfa" f={f} />
      <Sky id="dfa" top={T0} bottom={T1} />
      <Office f={f} /><Desk />
      <g opacity={P1}>
        <Contract x={CX + 120} y={700} s={0.9} rate="7.9%" rows={['WARRANTY', 'PROTECTION PLAN', 'EXTRAS']} rowO={[on(f, warranties, 4), on(f, protection, 4), on(f, extras, 4)]} />
        <g opacity={on(f, small, 6)}><Label x={CX + 120} y={1040} text={f >= thousands ? '+ HUNDREDS… OR THOUSANDS' : f >= hundreds ? '+ HUNDREDS…' : 'EACH LOOKS SMALL'} size={48} font="Bebas Neue" color={GOLD} /></g>
        <Person f={f} who="buyer" beats={[[second, 'think', 'thinking'], [sell, 'shrug', 'neutral'], [thousands, 'shock', 'shocked']]} x={170} y={1270} s={0.82} />
      </g>
      <g opacity={P2}>
        <g opacity={on(f, n1989, 6)} transform={`translate(${CX} 640) scale(${pop(f, n1989)})`}><rect x={-250} y={-80} width={500} height={160} rx={24} fill={GOLD} /><text y={0} textAnchor="middle" fill={INK} style={{ font: '400 80px "Bebas Neue"' }}>$1,989</text><text y={56} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>PROFIT PER CAR · FINANCE OFFICE · 2026</text></g>
        <g opacity={on(f, n40, 6)} transform={`translate(${CX} 900)`}><rect x={-300} y={-40} width={600} height={80} rx={40} fill="#3A5A5E" /><rect x={-300} y={-40} width={600 * lerp(0, 0.5, on(f, n60, 14))} height={80} rx={40} fill={RED} /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>40–60% OF A DEALER'S PROFIT</text></g>
        <g opacity={on(f, guide, 6)}><Label x={CX} y={1010} text="(ONE INDUSTRY GUIDE)" size={34} font="Bebas Neue" color={WHITE} /></g>
      </g>
      <g opacity={P3}>
        <g opacity={on(f, regulators, 6)} transform="translate(300 640)"><path d="M-140 -40 L0 -110 L140 -40 Z" fill={PAPER} />{[-100, -50, 0, 50, 100].map((xx) => <rect key={xx} x={xx - 12} y={-34} width={24} height={110} fill={PAPER} />)}<rect x={-160} y={76} width={320} height={24} fill={PAPER} /><text y={150} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>US REGULATORS · 2013</text></g>
        <g opacity={on(f, n235, 6)}>{Array.from({ length: 30 }, (_, k) => <circle key={k} cx={560 + (k % 10) * 36} cy={560 + Math.floor(k / 10) * 40} r={13} fill={GOLD} opacity={on(f, n235 + k * 0.3, 3)} />)}<text x={720} y={720} textAnchor="middle" fill={GOLD} style={{ font: '400 44px "Bebas Neue"' }}>≈ 235,000 BORROWERS</text><text x={720} y={764} textAnchor="middle" fill={WHITE} style={{ font: '400 34px "Bebas Neue"' }}>{f >= paid ? 'PAID HIGHER MARKUPS' : ''}</text></g>
        <g opacity={on(f, n98, 6)} transform={`translate(${CX} 940) scale(${pop(f, n98)})`}><rect x={-260} y={-56} width={520} height={112} rx={20} fill={RED} /><text y={-6} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>$98 MILLION</text><text y={38} textAnchor="middle" fill={WHITE} style={{ font: '400 32px "Bebas Neue"' }}>{f >= n80 ? 'INCL. $80 MILLION BACK TO BORROWERS' : ''}</text></g>
        <g opacity={on(f, admitting, 6)}><Label x={CX} y={1060} text="NO ADMISSION OF WRONGDOING" size={40} font="Bebas Neue" color={WHITE} /></g>
      </g>
      <Headline f={f} y={300} lines={[[second, 'REASON 2: THE EXTRAS', GOLD, 116], [months, 'SPREAD OVER MONTHS', WHITE, 120], [half, 'THE FINANCE OFFICE', GOLD, 130], [twist, 'THE TWIST', GOLD, 150], [markup, 'NOT ALWAYS FAIR', RED, 140], [agreed, 'THE LENDER PAID', WHITE, 140]]} />
      <Vignette id="dfa" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) PAYOFF + CTA (s19–s21, cta)
const DfEnd: React.FC<PieceProps> = ({ f, c }) => {
  const visit = c('s19:visit'), offer = c('s19:offer'), bank = c('s19:bank'), credit = c('s19:credit'), first = c('s19:first')
  const ask = c('s20:ask'), beat_ = c('s20:beat'), great = c('s20:great'), not = c('s20:not'), better = c('s20:better')
  const price = c('s21:price'), first21 = c('s21:first'), loan = c('s21:loan'), second = c('s21:second')
  const cta = c('cta'), next = c('cta:next'), stores = c('cta:stores'), extended = c('cta:extended'), warranties = c('cta:warranties'), hard = c('cta:hard'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  return (
    <g>
      <TallStage id="dfe" f={f} />
      <g opacity={A}>
        <Sky id="dfe" top={T0} bottom={T1} />
        <Office f={f} /><Desk />
        {/* # your own pre-approval card vs the dealer's contract; "BEAT IT?" */}
        <g opacity={on(f, bank, 6)} transform={`translate(320 760) rotate(-6) scale(${pop(f, bank)})`}><rect x={-170} y={-110} width={340} height={220} rx={16} fill={WHITE} stroke={GREEN} strokeWidth={8} /><text y={-50} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>{f >= credit ? 'BANK / CREDIT UNION' : 'YOUR BANK'}</text><text y={20} textAnchor="middle" fill={GREEN} style={{ font: '400 46px "Bebas Neue"' }}>PRE-APPROVED</text><text y={76} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>YOUR OFFER</text></g>
        <Contract x={720} y={760} s={0.75} rate="7.9%" o={on(f, ask, 6)} />
        <g opacity={on(f, beat_, 6)} transform={`translate(720 470) scale(${pop(f, beat_)})`}><rect x={-140} y={-46} width={280} height={92} rx={46} fill={GOLD} /><text y={18} textAnchor="middle" fill={INK} style={{ font: '400 52px "Bebas Neue"' }}>BEAT IT?</text></g>
        <g opacity={on(f, better, 6)}><Label x={320} y={940} text="ALREADY HAVE A BETTER DEAL" size={40} font="Bebas Neue" color={GREEN} /></g>
        <g opacity={on(f, loan, 6)}><Label x={CX} y={1100} text={f >= second ? 'SALE #1: THE CAR · SALE #2: THE LOAN' : 'SALE #1: THE CAR'} size={46} font="Bebas Neue" color={GOLD} /></g>
        <Person f={f} who="investorF" beats={[[visit, 'think', 'thinking'], [bank, 'holdUp', 'smiling'], [ask, 'point', 'smug'], [price, 'explain', 'smug']]} x={150} y={1270} s={0.8} o={0} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: an electronics counter, a TV with a long EXTENDED WARRANTY scroll unrolling */}
        <Sky id="dfe2" top="#EEF2F5" bottom="#CBD6DE" />
        <rect x={300} y={980} width={620} height={60} rx={10} fill="#4A5563" />
        <g opacity={on(f, stores, 6)} transform="translate(700 860)"><rect x={-170} y={-110} width={340} height={210} rx={12} fill="#111" /><rect x={-155} y={-96} width={310} height={182} rx={6} fill="#3A6EA5" /></g>
        <g opacity={on(f, warranties, 4)} transform={`translate(520 ${lerp(560, 760, on(f, warranties, 14))})`}><rect x={-120} y={-60} width={240} height={lerp(60, 260, on(f, hard, 14))} rx={8} fill={PAPER} stroke={INK} strokeWidth={4} /><text y={-16} textAnchor="middle" fill={RED} style={{ font: '400 40px "Bebas Neue"' }}>EXTENDED WARRANTY</text></g>
        <Person f={f} who="buyer" beats={[[cta, 'idle', 'thinking'], [hard, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={170} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[visit, 'BEFORE YOU GO', WHITE, 140], [offer, 'GET YOUR OWN LOAN OFFER', GREEN, 104], [ask, 'ASK THEM TO BEAT IT', GOLD, 120], [price, 'TWO SALES, NOT ONE', WHITE, 130], [next, 'NEXT VIDEO', INK, 120], [extended, 'EXTENDED WARRANTIES', RED, 116]]} />
      <Vignette id="dfe" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const DEALERFINANCE = [
  makePiece('df-hook', 'Short hook (r100/r110): a green handshake ✓ PRICE AGREED; then you walk into a small teal finance office with a desk lamp and an EMPLOYEE OF THE MONTH frame; a wooden FINANCE door swings open and a red SALE #2 sign lights up; a gold % coin (THE LOAN PAYS THEM TOO)', {
    canvas: 'tall', mood: 'dark', Component: DfHook,
    beats: [...beat('s1', ['', 'agree', 'price', 'walked', 'office', 'second', 'sale']), ...beat('s2', ['', 'push', 'loans']), ...beat('s3', ['', 'loan', 'money', 'interest', 'rate']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:price', 'ding', 0.35], ['s1:walked', 'swish', 0.3], ['s1:second', 'impact', 0.45], ['s3:rate', 'pop', 0.3], ['s4:secret', 'chime', 0.4]] }),
  makePiece('df-markup', 'Short: a FROM THE LENDER card shows the BUY RATE 5.9%; on the LOAN CONTRACT the 5.9% gets struck through with a red pen and 7.9% is written over it (ADD A LITTLE ON TOP…, +2 POINTS = DEALER RESERVE) while gold coins slide off to the dealer; then $30,000 · 72 MONTHS: 5.9% $496/MO vs 7.9% $525/MO, a red +$29 EVERY MONTH and a gold > $2,000 SAME CAR (TYPICAL CAP: 2–2.5 POINTS)', {
    canvas: 'tall', mood: 'dark', Component: DfMarkup,
    beats: [...beat('s5', ['', 'arranges', 'lender', 'lowest', 'buy', 'rate']), ...beat('s6', ['', "doesn't", 'offer', 'add', 'top']), ...beat('s7', ['', 'guide', 'example', '59', 'writes', '79']), ...beat('s8', ['', 'extra', 'reserve', 'goes', 'dealer#2']), ...beat('s9', ['', '30000', '72', '29', 'month']), ...beat('s10', ['', 'whole', '2000', 'car']), ...beat('s11', ['', 'cap', '25', 'lot'])],
    sfx: [['s5:buy', 'pop', 0.3], ['s7:79', 'swish', 0.4], ['s8:reserve', 'cash', 0.35], ['s9:29', 'thud', 0.4], ['s10:2000', 'thud', 0.45]] }),
  makePiece('df-addons', 'Short: REASON 2 — gold lines + WARRANTY, + PROTECTION PLAN, + EXTRAS stack onto the loan contract (EACH LOOKS SMALL → + HUNDREDS… OR THOUSANDS); a gold $1,989 PROFIT PER CAR · FINANCE OFFICE · 2026 card and a 40–60% OF A DEALER\'S PROFIT bar (ONE INDUSTRY GUIDE); THE TWIST — US REGULATORS · 2013, a crowd of gold dots ≈ 235,000 BORROWERS PAID HIGHER MARKUPS, a red $98 MILLION INCL. $80 MILLION BACK TO BORROWERS (NO ADMISSION OF WRONGDOING)', {
    canvas: 'tall', mood: 'dark', Component: DfAddons,
    beats: [...beat('s12', ['', 'second', 'sell', 'warranties', 'protection', 'extras', 'loan']), ...beat('s13', ['', 'months', 'small', 'together', 'hundreds', 'thousands', 'owe']), ...beat('s14', ['', 'half', '2026', '1989', 'car', 'alone']), ...beat('s15', ['', 'guide', '40', '60', 'profit']), ...beat('s16', ['', 'twist', 'markup', 'fairly']), ...beat('s17', ['', '2013', 'regulators', "lender's", '235000', 'minority', 'paid']), ...beat('s18', ['', 'agreed', '98', '80', 'admitting'])],
    sfx: [['s12:warranties', 'pop', 0.3], ['s12:protection', 'pop', 0.3], ['s12:extras', 'pop', 0.3], ['s14:1989', 'cash', 0.4], ['s16:twist', 'chime', 0.4], ['s18:98', 'thud', 0.45]] }),
  makePiece('df-end', 'Short payoff + CTA: a green BANK / CREDIT UNION PRE-APPROVED card beside the dealer\'s 7.9% contract with a gold BEAT IT? bubble (ALREADY HAVE A BETTER DEAL, SALE #1: THE CAR · SALE #2: THE LOAN); teaser — an electronics counter where an EXTENDED WARRANTY paper keeps unrolling beside a TV', {
    canvas: 'tall', mood: 'dark', Component: DfEnd,
    beats: [...beat('s19', ['', 'visit', 'offer', 'bank', 'credit', 'first']), ...beat('s20', ['', 'ask', 'beat', 'great', 'not', 'better']), ...beat('s21', ['', 'price', 'first', 'loan', 'second']), ...beat('cta', ['', 'next', 'stores', 'extended', 'warranties', 'hard', 'follow'])],
    sfx: [['s19:bank', 'ding', 0.35], ['s20:beat', 'pop', 0.35], ['s21:second', 'thud', 0.35], ['cta:warranties', 'swish', 0.35]] }),
]
