// ============================================================
// SHORT — "Why New Cars Lose Value the Moment You Drive Them Away"
// (2026-11-18)
// Own world: a sunset road — peach-to-violet sky, a glassy dealership on
// the left, dark asphalt running right with a painted line across it:
// NEW | USED. The hero object is a shiny red car with a big price tag.
// Visual hook (r100/r110): frame 0 = the car gleaming on the showroom
// turntable with a $51,109 tag; it drives right, crosses the NEW | USED
// line, and the tag flips over and its number starts falling.
// Story (r118): $51,109 record average → value meter: −10% month one
// (> $5,000), −20% year one (≈ $10,000), −50% in five years (> $25,000)
// → reason 1: it is officially USED → reason 2: miles, marks, brand → EV
// note → reason 3: the loan (≈ $45,000 over ≈ 70 months): value line vs
// loan line — the gap where you owe more than it is worth → twist: the
// steep drop hits the first owner; buy 2–3 years old → payoff.
// Sourced: KBB via NPR/OPB; Carfax + KBB via SlashGear; Edmunds;
// ClickOrlando (KBB-based slope).
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270. Brand-neutral car.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const SK0 = '#D9784A', SK1 = '#5A3D7A', ROAD = '#2E2B36', CAR = '#E5484D', GOLD = '#F2C14E', WHITE = '#FFFFFF', INK = '#1B1622', GREEN = '#3CD68A', BLUE = '#6FB7FF'

// ------------------------------------------------------------ the world
const Road: React.FC<{ line?: number }> = ({ line = 1 }) => (
  <g>
    <circle cx={905} cy={470} r={50} fill="#FFD8A8" opacity={0.5} />
    <rect x={0} y={1060} width={W} height={240} fill={ROAD} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={40 + k * 180} y={1170} width={100} height={12} rx={6} fill="#C9C2D6" opacity={0.6} />)}
    <g opacity={line}><rect x={556} y={1060} width={14} height={240} fill={WHITE} /><text x={530} y={1110} textAnchor="end" fill={GREEN} style={{ font: '400 44px "Bebas Neue"' }}>NEW</text><text x={596} y={1110} fill={GOLD} style={{ font: '400 44px "Bebas Neue"' }}>USED</text></g>
  </g>
)
const Showroom: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}><rect x={40} y={700} width={420} height={360} fill="#BFD7EA" opacity={0.55} stroke={WHITE} strokeWidth={6} />{[0, 1, 2].map((k) => <rect key={k} x={40 + k * 140} y={700} width={6} height={360} fill={WHITE} />)}<rect x={40} y={660} width={420} height={50} fill={INK} /><text x={250} y={698} textAnchor="middle" fill={GOLD} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 6 }}>NEW CARS</text></g>
)
const Car: React.FC<{ x: number; y: number; s?: number; tag?: string; tagCol?: string; tagFlip?: number; o?: number; f: number }> = ({ x, y, s = 1, tag, tagCol = GOLD, tagFlip = 0, o = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-200 30 V-20 Q-200 -50 -160 -58 L-100 -112 H90 L150 -58 Q200 -50 200 -20 V30 Z" fill={CAR} stroke={INK} strokeWidth={5} />
    <path d="M-90 -102 H-10 V-60 H-140 Z M10 -102 H80 L130 -60 H10 Z" fill="#DCEAF2" />
    <path d="M-170 -30 H170" stroke={WHITE} strokeWidth={4} opacity={0.4} />
    <circle cx={-120} cy={36} r={34} fill={INK} /><circle cx={-120} cy={36} r={14} fill="#888" /><circle cx={120} cy={36} r={34} fill={INK} /><circle cx={120} cy={36} r={14} fill="#888" />
    <circle cx={190} cy={-24} r={10} fill="#FFE9A8" opacity={0.9} />
    {tag && <g transform={`translate(-40 -160) scale(${Math.max(0.05, Math.abs(Math.cos(tagFlip * Math.PI)))} 1)`}><path d="M-110 -36 H90 L120 0 L90 36 H-110 Z" fill={tagCol} stroke={INK} strokeWidth={4} /><text x={-10} y={16} textAnchor="middle" fill={INK} style={{ font: '400 48px "Bebas Neue"' }}>{tag}</text></g>}
  </g>
)
// # a value meter: a vertical bar that drains
const Meter: React.FC<{ x: number; y: number; v: number; label: string; o?: number }> = ({ x, y, v, label, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}><rect x={-50} y={-260} width={100} height={520} rx={20} fill="#3A3346" stroke={WHITE} strokeWidth={4} /><rect x={-40} y={250 - 500 * v} width={80} height={500 * v} rx={14} fill={v > 0.6 ? GREEN : v > 0.4 ? GOLD : CAR} /><text y={310} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>{label}</text></g>
)

// ============================================================ 1) HOOK (s1–s4)
const NcHook: React.FC<PieceProps> = ({ f, c }) => {
  const brand = c('s1:brand'), home = c('s1:home'), park = c('s1:park'), worth = c('s1:worth'), thousands = c('s1:thousands'), less = c('s1:less')
  const s2 = c('s2'), lose = c('s2:lose'), fast = c('s2:fast')
  const moment = c('s3:moment'), drive = c('s3:drive'), away = c('s3:away'), becomes = c('s3:becomes'), used = c('s3:used')
  const secret = c('s4:secret')
  const go = on(f, home, 28)
  const crossed = go > 0.62
  return (
    <g>
      <TallStage id="nch" f={f} />
      <Sky id="nch" top={SK0} bottom={SK1} />
      <Showroom />
      <Road />
      <Car x={lerp(250, 760, go)} y={1030} s={0.9} f={f} tag={crossed ? (f >= less ? '−$$$$' : '$51,109') : '$51,109'} tagCol={crossed ? CAR : GOLD} tagFlip={on(f, worth, 8)} />
      <Flash f={f} at={worth} col={CAR} k={0.14} />
      <g opacity={on(f, used, 6)} transform={`translate(760 820) scale(${pop(f, used)})`}><rect x={-130} y={-50} width={260} height={100} rx={16} fill={GOLD} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 66px "Bebas Neue"' }}>USED</text></g>
      <Person f={f} who="buyer" beats={[[0, 'celebrate', 'smiling'], [home, 'thumbsUp', 'smiling'], [worth, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={140} y={1270} s={0.8} o={0} />
      <Headline f={f} y={300} lines={[[brand, 'BRAND NEW', WHITE, 150], [worth, 'WORTH THOUSANDS LESS', WHITE, 110], [s2, 'WHY SO FAST?', WHITE, 140], [moment, 'THE MOMENT YOU DRIVE AWAY…', WHITE, 90], [used, '…IT BECOMES USED', WHITE, 120], [secret, 'THE SECRET', WHITE, 140]]} />
      <Vignette id="nch" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) HOW FAST (s5–s9b)
const NcFast: React.FC<PieceProps> = ({ f, c }) => {
  const average = c('s5:average'), costs = c('s5:costs'), n51 = c('s5:51000'), record = c('s5:record')
  const carfax = c('s6:carfax'), loses6 = c('s6:loses'), n10 = c('s6:10'), month = c('s6:month')
  const n5000 = c('s7:5000'), weeks = c('s7:weeks')
  const kelley = c('s8:kelley'), n20 = c('s8:20'), year = c('s8:year'), n10000 = c('s8:10000')
  const five = c('s9:five'), half = c('s9:half'), gone = c('s9:gone')
  const n25000 = c('s9b:25000'), owning = c('s9b:owning')
  const v = f < n10 ? 1 : f < n20 ? 0.9 : f < half ? 0.8 : 0.48
  const stamps: [number, string, string][] = [[n10, '1 MONTH', '−10%+'], [n20, '1 YEAR', '−20%'], [half, '5 YEARS', '−50%+']]
  return (
    <g>
      <TallStage id="ncf" f={f} />
      <Sky id="ncf" top={SK0} bottom={SK1} />
      <Road line={0.4} />
      <Car x={300} y={1030} s={0.75} f={f} tag={f >= costs ? '$51,109' : undefined} />
      <g opacity={on(f, record, 6)} transform={`translate(300 820) scale(${pop(f, record)})`}><rect x={-120} y={-36} width={240} height={72} rx={14} fill={GOLD} /><text y={14} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>RECORD AVERAGE</text></g>
      <Meter x={760} y={740} v={v} label="VALUE" o={on(f, carfax, 6)} />
      <g opacity={on(f, loses6, 6) * (1 - on(f, n10, 6))} transform={`translate(880 ${lerp(560, 640, on(f, loses6, 12))})`}><path d="M0 -50 V40 M-30 10 L0 44 L30 10" stroke={CAR} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
      {stamps.map(([at, t, p], k) => <g key={k} opacity={on(f, at, 6)} transform={`translate(540 ${520 + k * 120}) scale(${pop(f, at)})`}><rect x={-110} y={-44} width={220} height={88} rx={14} fill={CAR} /><text y={-6} textAnchor="middle" fill={WHITE} style={{ font: '400 32px "Bebas Neue"' }}>{t}</text><text y={34} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>{p}</text></g>)}
      {[[n5000, '> $5,000 GONE'], [n10000, '≈ $10,000 GONE'], [n25000, '> $25,000 GONE']].map(([at, t], k) => <g key={k} opacity={on(f, at as number, 6) * (1 - on(f, k === 0 ? n10000 : k === 1 ? n25000 : 1e9, 6))}><Label x={540} y={900} text={t as string} size={52} font="Bebas Neue" color={GOLD} /></g>)}
      <Headline f={f} y={300} lines={[[average, 'THE AVERAGE NEW CAR', WHITE, 110], [carfax, 'THE FIRST MONTH', WHITE, 130], [kelley, 'THE FIRST YEAR', WHITE, 140], [five, 'FIVE YEARS', WHITE, 150], [owning, 'JUST FOR OWNING IT', WHITE, 120]]} />
      <Vignette id="ncf" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE REASONS (s10–s17b)
const NcWhy: React.FC<PieceProps> = ({ f, c }) => {
  const changed = c('s10:changed'), first = c('s10:first'), reason = c('s10:reason')
  const officially = c('s11:officially'), used = c('s11:used'), prices = c('s11:prices'), days = c('s11:days')
  const buyer = c('s12:buyer'), price12 = c('s12:price'), experience = c('s12:experience')
  const second = c('s13:second'), time = c('s13:time'), miles = c('s13:miles'), marks = c('s13:marks'), reputation = c('s13:reputation')
  const electric = c('s14:electric'), discounts = c('s14:discounts'), models = c('s14:models'), faster = c('s14:faster')
  const third = c('s15:third'), loan15 = c('s15:loan')
  const n45 = c('s16:45000'), n70 = c('s16:70'), months = c('s16:months')
  const fastest = c('s17:fastest'), shrinks = c('s17:shrinks'), owe = c('s17:owe'), worth = c('s17:worth')
  const sell = c('s17b:sell'), early = c('s17b:early'), pay = c('s17b:pay'), loan17 = c('s17b:loan')
  const P1 = 1 - on(f, second - 2, 8), P2 = on(f, second - 2, 8) * (1 - on(f, third - 2, 8)), P3 = on(f, third - 2, 8)
  return (
    <g>
      <TallStage id="ncw" f={f} />
      <Sky id="ncw" top={SK0} bottom={SK1} />
      <Road line={P1} />
      {/* # P1: officially used — a USED stamp; the next buyer won't pay new */}
      <g opacity={P1}>
        <Car x={760} y={1030} s={0.8} f={f} tag={f >= prices ? 'USED PRICE' : undefined} tagCol={GOLD} />
        <g opacity={on(f, officially, 4)} transform={`translate(760 760) rotate(-10) scale(${pop(f, officially)})`}><rect x={-150} y={-50} width={300} height={100} rx={10} fill="none" stroke={GOLD} strokeWidth={8} /><text y={24} textAnchor="middle" fill={GOLD} style={{ font: '400 70px "Bebas Neue"' }}>USED</text></g>
        <g opacity={on(f, price12, 6)} transform={`translate(560 760) scale(${pop(f, price12)})`}><path d="M-110 -36 H90 L120 0 L90 36 H-110 Z" fill={GOLD} stroke={INK} strokeWidth={4} /><text x={-10} y={16} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>NEW PRICE</text><path d="M-110 -40 L120 40" stroke={CAR} strokeWidth={10} /></g>
        <g opacity={on(f, days, 6) * (1 - on(f, price12, 6))}><Label x={760} y={600} text="ONLY A FEW DAYS OLD" size={46} font="Bebas Neue" color={WHITE} /></g>
        <g opacity={on(f, buyer, 6)}><Person f={f} who="investorF" beats={[[buyer, 'think', 'thinking'], [experience, 'crossNoA', 'smug', 'crossNoB', 10]]} x={300} y={1270} s={0.8} /><Label x={300} y={620} text="NEXT BUYER: NO NEW PRICE" size={40} font="Bebas Neue" color={GOLD} /></g>
      </g>
      {/* # P2: wear — odometer, scratches, brand stars; EV note */}
      <g opacity={P2}>
        <Car x={CX} y={1030} s={0.9} f={f} />
        <g opacity={on(f, miles, 6)} transform="translate(250 640)"><circle r={90} fill={INK} stroke={WHITE} strokeWidth={5} /><path d={`M0 0 L${Math.cos(-Math.PI / 2 + on(f, miles, 30) * 2) * 70} ${Math.sin(-Math.PI / 2 + on(f, miles, 30) * 2) * 70}`} stroke={CAR} strokeWidth={8} strokeLinecap="round" /><text y={130} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>MILES</text></g>
        <g opacity={on(f, marks, 6)}><path d="M420 990 l40 20 M440 980 l30 30 M560 1000 l30 -10" stroke={WHITE} strokeWidth={5} /><Label x={CX} y={880} text="SMALL MARKS" size={44} font="Bebas Neue" color={WHITE} /></g>
        <g opacity={on(f, reputation, 6)} transform="translate(760 640)">{[0, 1, 2, 3, 4].map((k) => <path key={k} d="M0 -26 L8 -8 L28 -8 L12 4 L18 24 L0 12 L-18 24 L-12 4 L-28 -8 L-8 -8 Z" fill={k < 3 ? GOLD : '#5A5066'} transform={`translate(${(k - 2) * 60} 0)`} />)}<text y={70} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>BRAND REPUTATION</text></g>
        <g opacity={on(f, electric, 6)} transform={`translate(${CX} 520) scale(${pop(f, electric)})`}><rect x={-240} y={-44} width={480} height={88} rx={20} fill={BLUE} /><text y={18} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>{f >= models ? 'EVs: DISCOUNTS + NEW MODELS' : 'ELECTRIC CARS…'}</text></g>
      </g>
      {/* # P3: value line vs loan line — the underwater gap */}
      <g opacity={P3}>
        <path d="M160 1120 H880" stroke={WHITE} strokeWidth={4} /><path d="M160 1120 V520" stroke={WHITE} strokeWidth={4} />
        <g opacity={on(f, n45, 6)}><polyline points={Array.from({ length: 21 }, (_, k) => `${160 + k * 36},${lerp(600, 1110, k / 20)}`).join(' ')} fill="none" stroke={BLUE} strokeWidth={10} /><text x={890} y={1080} textAnchor="end" fill={BLUE} style={{ font: '400 40px "Bebas Neue"' }}>WHAT YOU OWE</text></g>
        <g opacity={on(f, fastest, 6)}><polyline points={Array.from({ length: 21 }, (_, k) => `${160 + k * 36},${560 + 520 * (1 - Math.pow(0.86, k * 0.9)) * 0.85}`).join(' ')} fill="none" stroke={CAR} strokeWidth={10} /><text x={890} y={940} textAnchor="end" fill={CAR} style={{ font: '400 40px "Bebas Neue"' }}>WHAT IT'S WORTH</text></g>
        <g opacity={on(f, owe, 6)}><path d="M200 640 L380 760 L380 820 L200 700 Z" fill={GOLD} opacity={0.35} /><Label x={460} y={600} text="YOU OWE MORE THAN IT'S WORTH" size={44} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, n70, 6)} transform={`translate(${CX} 1190)`}><text textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>≈ $45,000 LOAN · ≈ 70 MONTHS</text></g>
        <g opacity={on(f, sell, 6)} transform={`translate(${CX} 1240) scale(${pop(f, sell)})`}><rect x={-260} y={-30} width={520} height={60} rx={30} fill={CAR} /><text y={14} textAnchor="middle" fill={WHITE} style={{ font: '400 36px "Bebas Neue"' }}>SELL EARLY? MAY NOT PAY OFF THE LOAN</text></g>
      </g>
      <Headline f={f} y={300} lines={[[changed, 'WHAT CHANGED?', WHITE, 150], [first, 'REASON 1: IT\'S USED', WHITE, 130], [second, 'REASON 2: WEAR & BRAND', WHITE, 110], [third, 'REASON 3: THE LOAN', WHITE, 130], [fastest, 'VALUE FALLS FASTEST FIRST', WHITE, 100]]} />
      <Vignette id="ncw" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s18–s21, cta)
const NcEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s18:twist'), steep = c('s18:steep'), first = c('s18:first'), owner = c('s18:owner')
  const year = c('s19:year'), slows = c('s19:slows'), lot = c('s19:lot')
  const buy = c('s20:buy'), two = c('s20:two'), three = c('s20:three'), old = c('s20:old'), someone = c('s20:someone'), biggest = c('s20:biggest')
  const worse = c('s21:worse'), stopped = c('s21:stopped'), expensive = c('s21:expensive'), part = c('s21:part')
  const cta = c('cta'), next = c('cta:next'), dealers = c('cta:dealers'), push = c('cta:push'), financing = c('cta:financing'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, worse - 2, 8), P2 = on(f, worse - 2, 8)
  return (
    <g>
      <TallStage id="nce" f={f} />
      <g opacity={A}>
        <Sky id="nce" top={SK0} bottom={SK1} />
        <Road line={0} />
        {/* # P1: a depreciation curve with a steep first-year cliff (owner 1) and a gentle slope after (owner 2) */}
        <g opacity={P1}>
          <path d="M160 1020 H880" stroke={WHITE} strokeWidth={4} />
          <polyline points="180,560 300,700 420,770 540,820 660,860 800,890" fill="none" stroke={GOLD} strokeWidth={10} opacity={on(f, steep, 6)} />
          <g opacity={on(f, owner, 6)}><rect x={180} y={560} width={120} height={460} fill={CAR} opacity={0.3} /><text x={240} y={1060} textAnchor="middle" fill={CAR} style={{ font: '400 36px "Bebas Neue"' }}>OWNER 1</text></g>
          <g opacity={on(f, slows, 6)}><text x={600} y={760} textAnchor="middle" fill={GREEN} style={{ font: '400 50px "Bebas Neue"' }}>THE FALL SLOWS</text></g>
          <g opacity={on(f, two, 6)}><rect x={420} y={770} width={240} height={250} fill={GREEN} opacity={0.25} /><text x={540} y={1060} textAnchor="middle" fill={GREEN} style={{ font: '400 36px "Bebas Neue"' }}>BUY 2–3 YEARS OLD</text></g>
          <g opacity={on(f, someone, 6)}><Label x={CX} y={500} text="LET SOMEONE ELSE PAY THE BIG DROP" size={46} font="Bebas Neue" color={GOLD} /></g>
          <Person f={f} who="investorF" beats={[[twist, 'think', 'thinking'], [buy, 'explain', 'smug'], [biggest, 'thumbsUp', 'smiling']]} x={140} y={1270} s={0.8} o={0} />
        </g>
        {/* # P2: payoff — the same shiny car; the NEW sticker peels off and was the priciest part */}
        <g opacity={P2}>
          <Car x={CX} y={1030} s={1} f={f} />
          <g opacity={1 - on(f, stopped, 10)} transform={`translate(${CX} 860) rotate(${lerp(0, 30, on(f, stopped, 10))})`}><rect x={-120} y={-44} width={240} height={88} rx={14} fill={GREEN} /><text y={20} textAnchor="middle" fill={INK} style={{ font: '400 60px "Bebas Neue"' }}>NEW</text></g>
          <g opacity={on(f, expensive, 6)}><Label x={CX} y={700} text="'NEW' WAS THE PRICIEST PART" size={56} font="Bebas Neue" color={GOLD} /></g>
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a dealer desk sliding a FINANCE contract across with a smile */}
        <Sky id="nce2" top="#EEF1F6" bottom="#CED6E3" />
        <rect x={360} y={960} width={560} height={50} rx={10} fill="#5A4A3A" />
        <g opacity={on(f, financing, 4)} transform={`translate(${lerp(820, 600, on(f, financing, 14))} 920) rotate(-6)`}><rect x={-130} y={-90} width={260} height={180} rx={10} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-40} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>FINANCE</text>{[0, 1, 2].map((k) => <rect key={k} x={-100} y={-10 + k * 30} width={200} height={14} rx={6} fill="#D6DCE6" />)}</g>
        <g opacity={on(f, dealers, 6)} transform="translate(780 760)"><circle cy={-60} r={50} fill="#C68A5E" /><rect x={-60} y={-14} width={120} height={150} rx={40} fill={INK} /><path d="M-24 -56 Q0 -36 24 -56" stroke={INK} strokeWidth={5} fill="none" /></g>
        <Person f={f} who="buyer" beats={[[cta, 'idle', 'thinking'], [push, 'think', 'worried'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={200} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', WHITE, 150], [steep, 'IT HITS THE FIRST OWNER', WHITE, 104], [year, 'AFTER YEAR ONE…', WHITE, 140], [buy, 'BUY A FEW YEARS OLD', WHITE, 120], [worse, 'NOT WORSE — JUST NOT NEW', WHITE, 104], [next, 'NEXT VIDEO', INK, 120], [financing, 'DEALER FINANCING', CAR, 130]]} />
      <Vignette id="nce" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NEWCAR = [
  makePiece('nc-hook', 'Short hook (r100/r110): a peach-violet sunset; a shiny red car with a gold $51,109 tag rolls out of a glassy NEW CARS showroom along a dark road and crosses a painted NEW | USED line; its tag flips over to a red −$$$$ with a flash (WORTH THOUSANDS LESS) and a gold USED badge pops (…IT BECOMES USED)', {
    canvas: 'tall', mood: 'dark', Component: NcHook,
    beats: [...beat('s1', ['', 'brand', 'home', 'park', 'worth', 'thousands', 'less']), ...beat('s2', ['', 'lose', 'fast']), ...beat('s3', ['', 'moment', 'drive', 'away', 'becomes', 'used']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:home', 'swish', 0.3], ['s1:worth', 'impact', 0.45], ['s3:used', 'thud', 0.4], ['s4:secret', 'chime', 0.4]] }),
  makePiece('nc-fast', 'Short: the red car with its $51,109 tag and a RECORD AVERAGE badge; a VALUE meter drains in steps as red stamps pop — 1 MONTH −10%+, 1 YEAR −20%, 5 YEARS −50%+ — with gold lines > $5,000 GONE, ≈ $10,000 GONE, > $25,000 GONE (JUST FOR OWNING IT)', {
    canvas: 'tall', mood: 'dark', Component: NcFast,
    beats: [...beat('s5', ['', 'average', 'costs', '51000', 'record']), ...beat('s6', ['', 'carfax', 'loses', '10', 'month']), ...beat('s7', ['', '5000', 'weeks']), ...beat('s8', ['', 'kelley', '20', 'year', '10000']), ...beat('s9', ['', 'five', 'half', 'gone']), ...beat('s9b', ['', '25000', 'owning'])],
    sfx: [['s5:51000', 'cash', 0.35], ['s6:10', 'thud', 0.4], ['s8:20', 'thud', 0.4], ['s9:half', 'impact', 0.4], ['s9b:25000', 'thud', 0.35]] }),
  makePiece('nc-why', 'Short: REASON 1 — a gold USED stamp on the car, ONLY A FEW DAYS OLD, a USED PRICE tag, and the next buyer shaking her head (NEXT BUYER: NO NEW PRICE); REASON 2 — a spinning MILES dial, SMALL MARKS, three-of-five BRAND REPUTATION stars and a blue EVs: DISCOUNTS + NEW MODELS card; REASON 3 — a chart where WHAT IT\'S WORTH drops fast while WHAT YOU OWE falls slowly, the gold gap YOU OWE MORE THAN IT\'S WORTH (≈ $45,000 LOAN · ≈ 70 MONTHS, SELL EARLY? MAY NOT PAY OFF THE LOAN)', {
    canvas: 'tall', mood: 'dark', Component: NcWhy,
    beats: [...beat('s10', ['', 'changed', 'first', 'reason']), ...beat('s11', ['', 'officially', 'used', 'prices', 'days']), ...beat('s12', ['', 'buyer', 'price', 'experience']), ...beat('s13', ['', 'second', 'time', 'miles', 'marks', 'reputation']), ...beat('s14', ['', 'electric', 'discounts', 'models', 'faster']), ...beat('s15', ['', 'third', 'loan']), ...beat('s16', ['', '45000', '70', 'months']), ...beat('s17', ['', 'fastest', 'shrinks', 'owe', 'worth']), ...beat('s17b', ['', 'sell', 'early', 'pay', 'loan'])],
    sfx: [['s11:officially', 'thud', 0.4], ['s13:miles', 'tick', 0.3], ['s14:electric', 'pop', 0.3], ['s16:45000', 'cash', 0.35], ['s17:owe', 'thud', 0.4], ['s17b:sell', 'pop', 0.3]] }),
  makePiece('nc-end', 'Short twist + payoff + CTA: a depreciation curve with a steep red OWNER 1 cliff and a gentle green slope (THE FALL SLOWS, BUY 2–3 YEARS OLD, LET SOMEONE ELSE PAY THE BIG DROP); the shiny car loses its green NEW sticker ("NEW" WAS THE PRICIEST PART); teaser — a smiling dealer slides a FINANCE contract across a desk', {
    canvas: 'tall', mood: 'dark', Component: NcEnd,
    beats: [...beat('s18', ['', 'twist', 'steep', 'first', 'owner']), ...beat('s19', ['', 'year', 'slows', 'lot']), ...beat('s20', ['', 'buy', 'two', 'three', 'old', 'someone', 'biggest']), ...beat('s21', ['', 'worse', 'stopped', 'expensive', 'part']), ...beat('cta', ['', 'next', 'dealers', 'push', 'financing', 'follow'])],
    sfx: [['s18:twist', 'chime', 0.4], ['s19:slows', 'swish', 0.3], ['s20:two', 'ding', 0.35], ['s21:stopped', 'pop', 0.35], ['cta:financing', 'swish', 0.35]] }),
]
