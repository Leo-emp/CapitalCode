// ============================================================
// SHORT — "Why Pay Later Apps Make You Spend More" (2026-11-18)
// Own world: a bright boutique — blush-pink walls, a brass clothes rail,
// cream floor; the hero object is a jacket on a hanger with a big price
// tag that SPLITS into four small tags.
// Visual hook (r100/r110): frame 0 = the jacket with a heavy red $200
// tag (it sags the hanger); on "four payments" the tag snaps into four
// light $50 tags and the hanger springs back up.
// Story (r118): how it works (4 × $50, 0% interest) → the number in your
// head (thought bubble 200 → 50) → evidence: +10% at a big US retailer,
// +$130 first-time jump lasting 24 weeks, shops +20% sales → more money
// out in smaller pieces → repeat use 72% / 89% → twist: interest-free ≠
// cost-free ($7 late fee on a $135 loan, overdrafts, 1 in 10 pay by
// credit card) → payoff: would you buy it at full price today?
// Sourced: Richmond Fed Econ Focus Q4 2024 (CFPB, NY Fed, Berg et al.,
// Harvard); Imperial College via ESM Magazine.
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
const B0 = '#F4BFD0', B1 = '#F2D9C8', BRASS = '#C9A45C', INK = '#3A2433', PINK = '#FF6FA3', RED = '#E5484D', GREEN = '#2FB58E', JACKET = '#3E5C8A', WHITE = '#FFFFFF'

// ------------------------------------------------------------ the world
const Rail: React.FC = () => (
  <g><rect x={290} y={440} width={620} height={14} rx={7} fill={BRASS} /><rect x={300} y={440} width={12} height={760} fill={BRASS} /><rect x={888} y={440} width={12} height={760} fill={BRASS} /><rect x={0} y={1200} width={W} height={100} fill="#DDBBA4" /></g>
)
// # the jacket on its hanger; sag = how far the heavy tag pulls it down; split = 0..1 tag split into four
const Jacket: React.FC<{ x: number; y: number; s?: number; sag?: number; split?: number; price?: string; f: number; o?: number }> = ({ x, y, s = 1, sag = 0, split = 0, price = '$200', f, o = 1 }) => (
  <g transform={`translate(${x} ${y + 30 * sag}) scale(${s})`} opacity={o}>
    <path d="M0 -30 Q0 -60 20 -60 Q40 -60 40 -40" stroke={BRASS} strokeWidth={8} fill="none" />
    <path d="M-150 0 L0 -30 L150 0" stroke={INK} strokeWidth={8} fill="none" />
    <path d="M-150 0 L-190 300 L-110 310 L-100 120 L-90 360 H90 L100 120 L110 310 L190 300 L150 0 L40 -20 L0 80 L-40 -20 Z" fill={JACKET} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={140 + k * 60} r={10} fill={BRASS} />)}
    {/* # the tag: one big red tag, or four small pink tags */}
    <g transform="translate(150 40)">
      <path d={`M0 0 L${lerp(60, 40, split)} ${lerp(60, 30, split)}`} stroke={INK} strokeWidth={3} />
      <g opacity={1 - split} transform={`translate(60 60) rotate(${10 + 8 * sag})`}><path d="M-10 0 H150 L180 40 L150 80 H-10 Z" fill={RED} stroke={INK} strokeWidth={4} /><text x={78} y={56} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>{price}</text></g>
      {split > 0 && [0, 1, 2, 3].map((k) => <g key={k} opacity={split} transform={`translate(${30 + k * lerp(0, 40, split)} ${30 + k * lerp(0, 46, split)}) rotate(${-6 + k * 6})`}><path d="M-6 0 H64 L80 20 L64 40 H-6 Z" fill={PINK} stroke={INK} strokeWidth={3} /><text x={36} y={30} textAnchor="middle" fill={WHITE} style={{ font: '400 28px "Bebas Neue"' }}>$50</text></g>)}
    </g>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const PlHook: React.FC<PieceProps> = ({ f, c }) => {
  const n200 = c('s1:200'), jacket = c('s1:jacket'), lot = c('s1:lot'), four = c('s1:four'), payments = c('s1:payments'), n50 = c('s1:50'), easy = c('s1:easy')
  const s2 = c('s2'), later = c('s2:later'), spend = c('s2:spend')
  const big = c('s3:big'), small = c('s3:small'), shops = c('s3:shops'), basket = c('s3:basket')
  const secret = c('s4:secret')
  const split = on(f, four, 10)
  return (
    <g>
      <TallStage id="plh2" f={f} />
      <Sky id="plh2" top={B0} bottom={B1} />
      <Rail />
      <Jacket x={560} y={560} s={0.95} f={f} sag={on(f, lot, 10) * (1 - split)} split={split} />
      <Flash f={f} at={four} col={PINK} k={0.14} />
      {/* # s3: a shopping basket fills up */}
      <g opacity={on(f, shops, 6)} transform="translate(790 1100)"><path d="M-90 -40 H90 L70 60 H-70 Z" fill={BRASS} stroke={INK} strokeWidth={4} /><path d="M-60 -40 Q0 -110 60 -40" stroke={INK} strokeWidth={6} fill="none" />{[0, 1, 2].map((k) => <rect key={k} x={-60 + k * 40} y={lerp(-40, -90 - k * 14, on(f, basket + k * 3, 6))} width={34} height={50} rx={6} fill={[PINK, GREEN, JACKET][k]} opacity={on(f, basket + k * 3, 4)} />)}</g>
      <Person f={f} who="buyer" beats={[[0, 'idle', 'thinking'], [lot, 'shock', 'worried'], [easy, 'thumbsUp', 'smiling'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[n200, '$200 FEELS HEAVY', RED, 130], [four, '4 × $50 FEELS EASY', PINK, 130], [s2, 'WHY YOU SPEND MORE', INK, 120], [big, 'BIG PRICE → FEELS SMALL', PINK, 104], [shops, 'SHOPS LOVE IT', GREEN, 140], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="plh2" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) HOW IT WORKS + THE NUMBER IN YOUR HEAD (s5–s8)
const PlHead: React.FC<PieceProps> = ({ f, c }) => {
  const works = c('s5:works'), split = c('s5:split'), four = c('s5:four'), payments = c('s5:payments'), interest = c('s5:interest')
  const harmless = c('s6:harmless'), look6 = c('s6:look'), number = c('s6:number'), head = c('s6:head')
  const stop = c('s7:stop'), n200 = c('s7:200'), start = c('s7:start'), n50 = c('s7:50'), today = c('s7:today')
  const first = c('s8:first'), smaller = c('s8:smaller'), decision = c('s8:decision')
  const P1 = 1 - on(f, harmless - 2, 8), P2 = on(f, harmless - 2, 8)
  return (
    <g>
      <TallStage id="plk" f={f} />
      <Sky id="plk" top={B0} bottom={B1} />
      <Rail />
      {/* # P1: a calendar strip — four payment slots, 0% badge */}
      <g opacity={P1}>
        <Jacket x={420} y={560} s={0.62} f={f} split={1} />
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, four + k * 3, 4)} transform={`translate(${650 + (k % 2) * 160} ${640 + Math.floor(k / 2) * 170})`}><rect x={-70} y={-70} width={140} height={140} rx={16} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-70} y={-70} width={140} height={34} fill={PINK} /><text y={36} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>$50</text><text y={-44} textAnchor="middle" fill={WHITE} style={{ font: '400 24px "Bebas Neue"' }}>{'PAYMENT ' + (k + 1)}</text></g>)}
        <g opacity={on(f, interest, 6)} transform={`translate(730 1060) scale(${pop(f, interest)})`}><circle r={70} fill={GREEN} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>0%</text></g>
      </g>
      {/* # P2: thought bubble — "CAN I AFFORD $200?" becomes "CAN I AFFORD $50 TODAY?" */}
      <g opacity={P2}>
        <g opacity={on(f, look6, 6) * (1 - on(f, number, 6))} transform={`translate(560 700) scale(${pop(f, look6)})`}><path d="M-120 0 Q0 -90 120 0 Q0 90 -120 0 Z" fill={WHITE} stroke={INK} strokeWidth={6} /><circle r={40} fill={INK} /><circle cx={12} cy={-12} r={12} fill={WHITE} /></g>
        <g opacity={on(f, number, 6)} transform="translate(560 700)">
          <ellipse rx={300} ry={190} fill={WHITE} stroke={INK} strokeWidth={5} /><circle cx={-280} cy={240} r={30} fill={WHITE} stroke={INK} strokeWidth={4} /><circle cx={-330} cy={300} r={16} fill={WHITE} stroke={INK} strokeWidth={3} />
          <g opacity={on(f, stop, 6) * (1 - on(f, start, 6))}><text y={-20} textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>CAN I AFFORD</text><text y={70} textAnchor="middle" fill={RED} style={{ font: '400 110px "Bebas Neue"' }}>$200?</text></g>
          <g opacity={on(f, start, 6)}><text y={-20} textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>CAN I AFFORD</text><text y={70} textAnchor="middle" fill={PINK} style={{ font: '400 110px "Bebas Neue"' }}>{f >= today ? '$50 TODAY?' : '$50?'}</text></g>
        </g>
        <g opacity={on(f, decision, 6)}><Label x={580} y={1050} text="SMALLER NUMBER = SMALLER DECISION" size={46} font="Bebas Neue" color={PINK} /></g>
        <Person f={f} who="investorF" beats={[[harmless, 'idle', 'neutral'], [stop, 'think', 'worried'], [start, 'think', 'smiling'], [decision, 'shrug', 'smug']]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[works, 'HOW IT WORKS', INK, 140], [four, '4 PAYMENTS', PINK, 150], [interest, 'USUALLY NO INTEREST', GREEN, 120], [harmless, 'SOUNDS HARMLESS', INK, 130], [head, 'THE NUMBER IN YOUR HEAD', PINK, 96], [first, 'TRICK 1', PINK, 150]]} />
      <Vignette id="plk" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE EVIDENCE + REPEAT (s9–s15)
const PlData: React.FC<PieceProps> = ({ f, c }) => {
  const data = c('s9:data'), study = c('s9:study'), retailer = c('s9:retailer')
  const shoppers = c('s10:shoppers'), n10 = c('s10:10'), kept = c('s10:kept')
  const another = c('s11:another'), first = c('s11:first'), used11 = c('s11:used'), jumped = c('s11:jumped'), n130 = c('s11:130'), stayed = c('s11:stayed'), n24 = c('s11:24'), weeks = c('s11:weeks')
  const happy = c('s12:happy'), offer = c('s12:offer')
  const tests = c('s13:tests'), offered13 = c('s13:offered'), normal13 = c('s13:normal'), button = c('s13:button'), sold = c('s13:sold'), n20 = c('s13:20')
  const sales = c('s13b:sales'), money = c('s13b:money'), pieces = c('s13b:pieces')
  const second = c('s14:second'), back = c('s14:back')
  const survey = c('s15:survey'), n72 = c('s15:72'), again = c('s15:again'), struggling = c('s15:struggling'), n89 = c('s15:89')
  const P1 = 1 - on(f, happy - 2, 8), P2 = on(f, happy - 2, 8) * (1 - on(f, second - 2, 8)), P3 = on(f, second - 2, 8)
  return (
    <g>
      <TallStage id="pld" f={f} />
      <Sky id="pld" top={B0} bottom={B1} />
      {/* # P1: spend line chart — a step up when pay-later arrives; a +$130 jump that stays for 24 weeks */}
      <g opacity={P1}>
        <g opacity={on(f, retailer, 6)} transform="translate(300 560)"><rect x={-150} y={-80} width={300} height={160} rx={10} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-150} y={-80} width={300} height={46} fill={PINK} /><text y={40} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>BIG US RETAILER</text></g>
        <g opacity={on(f, n10, 6) * (1 - on(f, another, 6))} transform={`translate(700 560) scale(${pop(f, n10)})`}><rect x={-140} y={-56} width={280} height={112} rx={20} fill={PINK} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 72px "Bebas Neue"' }}>+10%</text></g>
        <path d="M140 1120 H880" stroke={INK} strokeWidth={4} /><path d="M140 1120 V720" stroke={INK} strokeWidth={4} />
        <polyline points={Array.from({ length: 30 }, (_, k) => { const x = 160 + k * 24, jump = k >= 10 ? (f >= n130 ? 140 : f >= n10 ? 60 : 0) : 0; return `${x},${1000 - jump - 6 * Math.sin(k)}` }).join(' ')} fill="none" stroke={PINK} strokeWidth={8} opacity={on(f, shoppers, 6)} />
        <g opacity={on(f, shoppers, 6)}><path d="M400 1120 V760" stroke={INK} strokeWidth={3} strokeDasharray="10 8" /><text x={410} y={790} fill={INK} style={{ font: '400 32px "Bebas Neue"' }}>PAY LATER ARRIVES</text></g>
        <g opacity={on(f, first, 6) * (1 - on(f, n130, 6))} transform={`translate(640 760) scale(${pop(f, first)})`}><rect x={-140} y={-44} width={280} height={88} rx={16} fill={INK} /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>{f >= used11 ? 'FIRST TIME: PAY LATER' : 'FIRST TIME'}</text></g>
        <g opacity={on(f, n130, 6)} transform={`translate(640 760) scale(${pop(f, n130)})`}><rect x={-120} y={-44} width={240} height={88} rx={16} fill={RED} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>+$130</text></g>
        <g opacity={on(f, n24, 6)}><Label x={640} y={1170} text="STILL HIGHER AFTER 24 WEEKS" size={44} font="Bebas Neue" color={INK} /></g>
      </g>
      {/* # P2: two checkout buttons — the pay-later one sells +20% */}
      <g opacity={P2}>
        <g opacity={on(f, tests, 6) * (1 - on(f, offered13, 6))}><Label x={CX} y={560} text="REAL SHOP TESTS" size={56} font="Bebas Neue" color={INK} /></g>
        <g opacity={on(f, normal13, 6)} transform="translate(300 720)"><rect x={-150} y={-50} width={300} height={100} rx={50} fill="#9AA6B8" /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>PAY NOW</text></g>
        <g opacity={on(f, offered13, 6)} transform="translate(700 720)"><rect x={-150} y={-50} width={300} height={100} rx={50} fill={PINK} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>PAY LATER</text></g>
        <path d="M140 1140 H880" stroke={INK} strokeWidth={4} />
        <g opacity={on(f, sold, 6)}><rect x={210} y={1140 - 200} width={180} height={200} rx={8} fill="#9AA6B8" /><rect x={610} y={1140 - 200 - 40 * on(f, n20, 14)} width={180} height={200 + 40 * on(f, n20, 14)} rx={8} fill={PINK} /><text x={700} y={1140 - 280} textAnchor="middle" fill={PINK} style={{ font: '400 70px "Bebas Neue"' }}>+20% SALES</text></g>
        <g opacity={on(f, pieces, 6)}>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${180 + k * 60} 560)`}><rect x={-24} y={-16} width={48} height={32} rx={6} fill={GREEN} /></g>)}<Label x={300} y={620} text="YOUR MONEY, IN PIECES" size={40} font="Bebas Neue" color={INK} /></g>
      </g>
      {/* # P3: people coming back — two groups */}
      <g opacity={P3}>
        {[[n72, 300, 72, 'STEADY USERS', GREEN], [n89, 700, 89, 'STRUGGLING WITH MONEY', RED]].map(([at, x, pc, t, col], k) => (
          <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${x} 760)`}>
            <circle r={150} fill="none" stroke="#EAD3DD" strokeWidth={30} />
            <circle r={150} fill="none" stroke={col as string} strokeWidth={30} strokeDasharray={`${(2 * Math.PI * 150 * (pc as number) / 100) * on(f, at as number, 16)} 2000`} transform="rotate(-90)" />
            <text y={24} textAnchor="middle" fill={col as string} style={{ font: '400 90px "Bebas Neue"' }}>{(pc as number) + '%'}</text>
            <text y={220} textAnchor="middle" fill={INK} style={{ font: '400 38px "Bebas Neue"' }}>{t as string}</text>
          </g>
        ))}
        <g opacity={on(f, again, 6)}><Label x={CX} y={520} text="USED IT AGAIN WITHIN A YEAR" size={50} font="Bebas Neue" color={INK} /></g>
      </g>
      <Headline f={f} y={300} lines={[[data, 'IT SHOWS IN THE DATA', INK, 120], [shoppers, 'THEY SPENT MORE', PINK, 130], [another, 'ANOTHER STUDY', INK, 140], [happy, 'SHOPS ARE HAPPY', GREEN, 140], [sales, 'MORE SALES = MORE OUT', RED, 116], [second, 'TRICK 2: COMING BACK', PINK, 116]]} />
      <Vignette id="pld" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s16–s21, cta)
const PlEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s16:twist'), interest = c('s16:interest'), cost = c('s16:cost')
  const miss = c('s17:miss'), late = c('s17:late'), report = c('s17:report'), n7 = c('s17:7'), loan = c('s17:loan'), n135 = c('s17:135')
  const linked = c('s18:linked'), overdrafts = c('s18:overdrafts'), fees = c('s18:fees')
  const n1 = c('s19:1'), n10 = c('s19:10'), credit = c('s19:credit'), real = c('s19:real')
  const before = c('s20:before'), question = c('s20:question'), full = c('s20:full'), today = c('s20:today')
  const never = c('s21:never'), cheaper = c('s21:cheaper'), easier = c('s21:easier'), yes = c('s21:yes')
  const cta = c('cta'), next = c('cta:next'), credit2 = c('cta:credit'), rewards = c('cta:rewards'), free = c('cta:free'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, before - 2, 8), P2 = on(f, before - 2, 8)
  return (
    <g>
      <TallStage id="ple2" f={f} />
      <g opacity={A}>
        <Sky id="ple2" top={B0} bottom={B1} />
        <g opacity={P1}>
          {/* # "INTEREST FREE" sign with "COST FREE" crossed out */}
          <g opacity={on(f, interest, 6)} transform="translate(560 560)"><rect x={-230} y={-60} width={460} height={120} rx={16} fill={GREEN} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>INTEREST FREE</text></g>
          <g opacity={on(f, cost, 6)} transform="translate(560 700)"><text textAnchor="middle" fill={INK} style={{ font: '400 56px "Bebas Neue"' }}>COST FREE?</text><path d="M-160 -16 H160" stroke={RED} strokeWidth={8} /></g>
          {/* # three hidden costs pop in */}
          <g opacity={on(f, n7, 6)} transform={`translate(560 860) scale(${pop(f, n7)})`}><rect x={-250} y={-50} width={500} height={100} rx={20} fill={RED} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>{f >= n135 ? 'LATE FEE ≈ $7 ON A $135 LOAN' : 'LATE FEE ≈ $7'}</text></g>
          <g opacity={on(f, overdrafts, 6)} transform={`translate(560 980) scale(${pop(f, overdrafts)})`}><rect x={-250} y={-44} width={500} height={88} rx={20} fill={INK} /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 42px "Bebas Neue"' }}>MORE OVERDRAFTS + LATE FEES</text></g>
          <g opacity={on(f, n10, 6)} transform={`translate(560 1100) scale(${pop(f, n10)})`}><rect x={-250} y={-44} width={500} height={88} rx={20} fill={BRASS} /><text y={16} textAnchor="middle" fill={INK} style={{ font: '400 42px "Bebas Neue"' }}>1 IN 10 PAID BY CREDIT CARD</text></g>
          <Person f={f} who="investorF" beats={[[twist, 'think', 'thinking'], [miss, 'shock', 'worried'], [credit, 'facepalm', 'worried']]} x={150} y={1270} s={0.8} />
        </g>
        <g opacity={P2}>
          <Rail />
          <Jacket x={560} y={560} s={0.95} f={f} split={1 - on(f, full, 10)} />
          <g opacity={on(f, question, 6)} transform="translate(800 980)"><circle r={70} fill={WHITE} stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" fill={PINK} style={{ font: '400 100px "Bebas Neue"' }}>?</text></g>
          <g opacity={on(f, today, 6)}><Label x={580} y={1130} text="WOULD I PAY $200 TODAY?" size={50} font="Bebas Neue" color={INK} /></g>
          <g opacity={on(f, easier, 6)}><Label x={580} y={1185} text="NOT CHEAPER — JUST EASIER TO SAY YES" size={34} font="Bebas Neue" color={RED} /></g>
          <Person f={f} who="buyer" beats={[[before, 'think', 'thinking'], [today, 'holdUp', 'thinking'], [never, 'explain', 'smug']]} x={150} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a shiny credit card spitting out "REWARD" points with a tiny price tag on each */}
        <Sky id="ple3" top="#F2F4FA" bottom="#D9DEEC" />
        <g transform={`translate(${CX + 120} 760)`} opacity={on(f, credit2, 6)}>
          <rect x={-220} y={-140} width={440} height={280} rx={30} fill="#2D2F48" /><rect x={-170} y={-60} width={70} height={54} rx={8} fill={BRASS} /><text x={-170} y={90} fill={WHITE} style={{ font: '400 36px "Bebas Neue"', letterSpacing: 6 }}>•••• •••• •••• 4242</text>
          {[0, 1, 2].map((k) => <g key={k} opacity={on(f, rewards + k * 4, 4)} transform={`translate(${-120 + k * 120} ${-200 - k * 20})`}><circle r={40} fill={BRASS} /><text y={14} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>PTS</text></g>)}
          <g opacity={on(f, free, 6)}><text y={230} textAnchor="middle" fill={RED} style={{ font: '400 60px "Bebas Neue"' }}>FREE?</text></g>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [free, 'shrug', 'thinking'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={170} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', INK, 150], [miss, 'MISS A PAYMENT…', RED, 130], [linked, 'MORE MONEY TROUBLE', INK, 120], [before, 'BEFORE YOU SPLIT IT', INK, 120], [full, 'THE FULL PRICE', RED, 140], [never, 'NEVER CHEAPER', PINK, 140], [next, 'NEXT VIDEO', INK, 120], [rewards, 'CREDIT CARD REWARDS', '#2D2F48', 110]]} />
      <Vignette id="ple2" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const PAYLATER = [
  makePiece('pl-hook', 'Short hook (r100/r110): a blush-pink boutique with a brass rail; a navy jacket hangs with a heavy red $200 tag that makes the hanger sag ($200 FEELS HEAVY); on "four payments" the tag snaps with a pink flash into four light $50 tags and the hanger springs up (4 × $50 FEELS EASY); a basket fills with items (SHOPS LOVE IT)', {
    canvas: 'tall', mood: 'light', Component: PlHook,
    beats: [...beat('s1', ['', '200', 'jacket', 'lot', 'four', 'payments', '50', 'easy']), ...beat('s2', ['', 'later', 'spend']), ...beat('s3', ['', 'big', 'small', 'shops', 'basket']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:lot', 'thud', 0.35], ['s1:four', 'pop', 0.45], ['s3:basket', 'pop', 0.3], ['s4:secret', 'chime', 0.4]] }),
  makePiece('pl-head', 'Short: the jacket with four $50 tags beside four calendar cards PAYMENT 1–4 and a green 0% badge (4 PAYMENTS, USUALLY NO INTEREST); a big thought bubble "CAN I AFFORD $200?" changes to "CAN I AFFORD $50 TODAY?" (THE NUMBER IN YOUR HEAD, SMALLER NUMBER = SMALLER DECISION)', {
    canvas: 'tall', mood: 'light', Component: PlHead,
    beats: [...beat('s5', ['', 'works', 'split', 'four', 'payments', 'interest']), ...beat('s6', ['', 'harmless', 'look', 'number', 'head']), ...beat('s7', ['', 'stop', '200', 'start', '50', 'today']), ...beat('s8', ['', 'first', 'smaller', 'decision'])],
    sfx: [['s5:four', 'tick', 0.3], ['s5:interest', 'ding', 0.35], ['s7:start', 'swish', 0.35], ['s8:decision', 'pop', 0.3]] }),
  makePiece('pl-data', 'Short: a BIG US RETAILER card and a +10% badge; a pink spending line that steps up where PAY LATER ARRIVES, a red +$130 jump STILL HIGHER AFTER 24 WEEKS; two checkout buttons PAY NOW vs PAY LATER with sales bars (+20% SALES) and money leaving in small green pieces (YOUR MONEY, IN PIECES); two ring charts: STEADY USERS 72% and STRUGGLING WITH MONEY 89% (USED IT AGAIN WITHIN A YEAR)', {
    canvas: 'tall', mood: 'light', Component: PlData,
    beats: [...beat('s9', ['', 'data', 'study', 'retailer']), ...beat('s10', ['', 'shoppers', '10', 'kept']), ...beat('s11', ['', 'another', 'first', 'used', 'jumped', '130', 'stayed', '24', 'weeks']), ...beat('s12', ['', 'happy', 'offer']), ...beat('s13', ['', 'tests', 'offered', 'normal', 'button', 'sold', '20']), ...beat('s13b', ['', 'sales', 'money', 'pieces']), ...beat('s14', ['', 'second', 'back']), ...beat('s15', ['', 'survey', '72', 'again', 'struggling', '89'])],
    sfx: [['s10:10', 'thud', 0.4], ['s11:130', 'thud', 0.4], ['s13:20', 'cash', 0.4], ['s14:second', 'chime', 0.35], ['s15:72', 'pop', 0.3], ['s15:89', 'pop', 0.35]] }),
  makePiece('pl-end', 'Short twist + payoff + CTA: a green INTEREST FREE sign above a crossed-out COST FREE?, then three hidden-cost bars pop: LATE FEE ≈ $7 ON A $135 LOAN, MORE OVERDRAFTS + LATE FEES, 1 IN 10 PAID BY CREDIT CARD; the four $50 tags merge back into one $200 tag with a "?" (WOULD I PAY $200 TODAY?, NOT CHEAPER — JUST EASIER TO SAY YES); teaser — a dark credit card shooting out gold PTS coins with a red FREE?', {
    canvas: 'tall', mood: 'light', Component: PlEnd,
    beats: [...beat('s16', ['', 'twist', 'interest', 'cost']), ...beat('s17', ['', 'miss', 'late', 'report', '7', 'loan', '135']), ...beat('s18', ['', 'linked', 'overdrafts', 'fees']), ...beat('s19', ['', '1', '10', 'credit', 'real']), ...beat('s20', ['', 'before', 'question', 'full', 'today']), ...beat('s21', ['', 'never', 'cheaper', 'easier', 'yes']), ...beat('cta', ['', 'next', 'credit', 'rewards', 'free', 'follow'])],
    sfx: [['s16:twist', 'chime', 0.4], ['s17:7', 'thud', 0.4], ['s18:overdrafts', 'thud', 0.35], ['s19:10', 'pop', 0.3], ['s20:full', 'swish', 0.35], ['cta:rewards', 'ding', 0.35]] }),
]
