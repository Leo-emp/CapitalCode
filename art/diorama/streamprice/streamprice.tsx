// ============================================================
// SHORT — "Why Streaming Services Keep Raising Their Prices" (2026-11-18)
// Own world: a cosy living room at night — plum walls, a glowing TV,
// a soft sofa, a bowl of popcorn; the hero object is the price on the TV
// that keeps ticking up like a lift counter.
// Visual hook (r100/r110): frame 0 = a TV showing a friendly CHEAP price;
// on "twice" the number doubles with a flash and a staircase grows
// behind the TV.
// Story (r118): step 1 grow at any cost (subscriber dots flood in, a
// money pit −$1B in 3 months) → step 2 raise it: staircase $8.99 (2014)
// → $15.49 (2022) → $17.99 (2025) = ×2 → trick 1 small steps under the
// $5 "cancel line" (48% would cancel at +$5) → trick 2 ads plan $6.99
// (ad blocks cover the cheap screen; advertisers pay too) → trick 3
// password crackdown (a padlock on a shared login, +13.1M in 3 months)
// → twist: several apps, $61/month for 4 (up from $48), 40% cancelled
// one → payoff: pause the rest.
// Sourced: Android Authority + Tom's Guide (Netflix prices); Yahoo
// Finance (Disney loss); CNBC (Netflix Q4 2023); Deloitte 2024 (Variety).
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270. Brand-neutral TV art.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const P0 = '#3A1D4A', P1c = '#160A1F', GLOW = '#8C7BFF', GOLD = '#FFC94D', WHITE = '#FFFFFF', RED = '#FF5470', GREEN = '#3CD68A', SOFA = '#C2577A', INK = '#160A1F'
const APPS = ['#8C7BFF', '#FF5470', '#3CD68A', '#FFC94D']

// ------------------------------------------------------------ the world
const Room: React.FC<{ f: number; sofa?: number }> = ({ f, sofa = 1 }) => (
  <g>
    <rect x={0} y={1120} width={W} height={180} fill="#2A1236" />
    <g transform="translate(220 1160)" opacity={sofa}><rect x={-180} y={-110} width={360} height={110} rx={30} fill={SOFA} /><rect x={-200} y={-170} width={400} height={80} rx={30} fill={SOFA} opacity={0.85} /></g>
    <circle cx={940} cy={1060} r={60} fill={GOLD} opacity={0.12 + 0.04 * Math.sin(f / 9)} />
  </g>
)
const TV: React.FC<{ x?: number; y?: number; s?: number; f: number; price?: string; priceCol?: string; ads?: number; lock?: number; o?: number; sub?: string }> = ({ x = 600, y = 760, s = 1, f, price, priceCol = WHITE, ads = 0, lock = 0, o = 1, sub }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={300} fill={GLOW} opacity={0.12} />
    <rect x={-280} y={-170} width={560} height={330} rx={18} fill="#0D0714" stroke="#3A2A4A" strokeWidth={10} />
    <rect x={-260} y={-150} width={520} height={290} rx={8} fill="#25124A" />
    <path d="M-30 -60 L40 -20 L-30 20 Z" fill={WHITE} opacity={0.35} />
    {price && <text y={90} textAnchor="middle" fill={priceCol} style={{ font: '400 110px "Bebas Neue"' }}>{price}</text>}
    {sub && <text y={-100} textAnchor="middle" fill={WHITE} opacity={0.8} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 4 }}>{sub}</text>}
    {ads > 0 && <g opacity={ads}>{[[-170, -90], [150, -40], [-60, 70]].map(([ax, ay], k) => <g key={k} transform={`translate(${ax} ${ay})`}><rect x={-70} y={-30} width={140} height={60} rx={8} fill={GOLD} /><text y={16} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>AD</text></g>)}</g>}
    {lock > 0 && <g opacity={lock} transform={`scale(${0.6 + 0.4 * lock})`}><rect x={-70} y={-40} width={140} height={110} rx={16} fill={GOLD} /><path d="M-40 -40 V-80 Q-40 -120 0 -120 Q40 -120 40 -80 V-40" stroke={GOLD} strokeWidth={20} fill="none" /><circle cy={10} r={14} fill={INK} /></g>}
    <rect x={-60} y={160} width={120} height={50} fill="#0D0714" /><rect x={-140} y={205} width={280} height={14} rx={6} fill="#0D0714" />
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const SxHook: React.FC<PieceProps> = ({ f, c }) => {
  const streaming = c('s1:streaming'), cheap = c('s1:cheap'), paying = c('s1:paying'), twice = c('s1:twice'), app = c('s1:app')
  const s2 = c('s2'), raising = c('s2:raising'), prices = c('s2:prices')
  const cheap3 = c('s3:cheap'), never = c('s3:never'), real = c('s3:real'), price3 = c('s3:price#3'), get = c('s3:get'), in3 = c('s3:in')
  const secret = c('s4:secret')
  const up = on(f, twice, 10)
  return (
    <g>
      <TallStage id="sxh" f={f} />
      <Sky id="sxh" top={P0} bottom={P1c} />
      <Room f={f} />
      {/* # a staircase rising behind the TV */}
      <g opacity={on(f, twice, 6)}>{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={360 + k * 110} y={lerp(1000, 1000 - (k + 1) * 70, up)} width={110} height={lerp(0, (k + 1) * 70, up)} fill={GOLD} opacity={0.25} />)}</g>
      <TV f={f} sub="MONTHLY" price={f >= twice ? '×2' : 'CHEAP'} priceCol={f >= twice ? RED : GREEN} />
      <Flash f={f} at={twice} col={RED} k={0.15} />
      <g opacity={on(f, price3, 4) * (1 - on(f, get, 6))} transform={`translate(860 520) scale(${pop(f, price3)})`}><circle r={50} fill={GREEN} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>$</text></g>
      {/* # the hook in s3: a fishing hook pulls "CHEAP" in */}
      <g opacity={on(f, get, 6)} transform={`translate(860 ${lerp(380, 520, on(f, in3, 10))})`}><path d="M0 -200 V40 Q0 80 -40 80 Q-80 80 -80 40" stroke={WHITE} strokeWidth={8} fill="none" strokeLinecap="round" /><Label x={-40} y={150} text="THE BAIT" size={44} font="Bebas Neue" color={GOLD} /></g>
      <Person f={f} who="buyer" beats={[[0, 'relax', 'smiling'], [paying, 'think', 'thinking'], [twice, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[cheap, 'IT FELT CHEAP', GREEN, 150], [twice, 'NOW: ABOUT ×2', RED, 150], [s2, 'WHY KEEP RAISING IT?', WHITE, 110], [never, 'NEVER THE REAL PRICE', GOLD, 116], [get, 'THE PRICE TO GET YOU IN', GOLD, 98], [secret, 'THE SECRET', WHITE, 140]]} />
      <Vignette id="sxh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) GROW, THEN RAISE (s5–s9b)
const SxSteps: React.FC<PieceProps> = ({ f, c }) => {
  const step = c('s5:step'), cost = c('s5:cost'), low = c('s5:low'), shows = c('s5:shows'), millions = c('s5:millions'), subscribers = c('s5:subscribers')
  const expensive = c('s6:expensive'), disneys = c("s6:disney's"), lost = c('s6:lost'), n1 = c('s6:1'), three = c('s6:three'), n2022 = c('s6:2022')
  const two = c('s7:two'), money = c('s7:money'), stayed = c('s7:stayed')
  const n2014 = c('s8:2014'), standard = c('s8:standard'), n899 = c('s8:899'), month = c('s8:month')
  const n2022b = c('s9:2022'), n1549 = c('s9:1549'), n2025 = c('s9:2025'), n1799 = c('s9:1799')
  const twice = c('s9b:twice'), same = c('s9b:same'), screen = c('s9b:screen')
  const P1 = 1 - on(f, two - 2, 8), P2 = on(f, two - 2, 8)
  // # staircase of prices
  const stairs: [number, string, string, number][] = [[n2014, '2014', '$8.99', 8.99], [n2022b, '2022', '$15.49', 15.49], [n2025, '2025', '$17.99', 17.99]]
  return (
    <g>
      <TallStage id="sxs" f={f} />
      <Sky id="sxs" top={P0} bottom={P1c} />
      <Room f={f} sofa={1 - on(f, two - 2, 8)} />
      {/* # P1: subscriber dots flood in, then a money pit swallows cash */}
      <g opacity={P1}>
        <TV f={f} x={600} y={680} s={0.8} sub="SIGN UP" price={f >= low ? '$' : ''} priceCol={GREEN} o={1 - on(f, expensive, 6)} />
        <g opacity={on(f, millions, 6) * (1 - on(f, expensive, 6))}>{Array.from({ length: 40 }, (_, k) => { const t = Math.min(1, Math.max(0, (f - millions - k) / 14)); return <circle key={k} cx={lerp(100 + (k * 47) % 800, 600 + ((k % 7) - 3) * 30, t)} cy={lerp(1260, 700 + (Math.floor(k / 7) - 3) * 30, t)} r={12} fill={APPS[k % 4]} opacity={1 - 0.6 * t} /> })}</g>
        <g opacity={on(f, expensive, 6)} transform="translate(600 860)">
          <ellipse rx={240} ry={70} fill="#0D0714" /><ellipse rx={200} ry={50} fill="#000" />
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - expensive) / 20 + k / 6) % 1; return <rect key={k} x={-40 + ((k * 37) % 80)} y={lerp(-320, -10, t)} width={70} height={36} rx={6} fill={GREEN} opacity={1 - t} /> })}
          <g opacity={on(f, n1, 6)}><text y={140} textAnchor="middle" fill={RED} style={{ font: '400 70px "Bebas Neue"' }}>−$1 BILLION</text></g>
          <g opacity={on(f, three, 6)}><text y={200} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>{f >= n2022 ? 'IN 3 MONTHS · 2022 (DISNEY)' : 'IN 3 MONTHS'}</text></g>
        </g>
        <Person f={f} who="investorF" beats={[[step, 'explain', 'neutral'], [millions, 'celebrate', 'smiling'], [lost, 'shock', 'shocked']]} x={150} y={1270} s={0.8} />
      </g>
      {/* # P2: the price staircase */}
      <g opacity={P2}>
        {stairs.map(([at, yr, p, v], k) => (
          <g key={k} opacity={on(f, at, 6)}>
            <rect x={200 + k * 230} y={1120 - v * 32} width={210} height={v * 32} rx={8} fill={[GREEN, GOLD, RED][k]} />
            <text x={305 + k * 230} y={1120 - v * 32 - 24} textAnchor="middle" fill={[GREEN, GOLD, RED][k]} style={{ font: '400 70px "Bebas Neue"' }}>{p}</text>
            <text x={305 + k * 230} y={1180} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>{yr}</text>
          </g>
        ))}
        <g opacity={on(f, standard, 6)}><Label x={CX} y={480} text="STANDARD PLAN · PER MONTH" size={48} font="Bebas Neue" color={WHITE} /></g>
        <g opacity={on(f, twice, 6)} transform={`translate(305 620) scale(${pop(f, twice)})`}><rect x={-120} y={-56} width={240} height={112} rx={20} fill={RED} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 76px "Bebas Neue"' }}>≈ ×2</text></g>
        <g opacity={on(f, same, 6)}><Label x={290} y={720} text="SAME APP, SAME SCREEN" size={30} font="Bebas Neue" color={GOLD} /></g>
      </g>
      <Headline f={f} y={300} lines={[[step, 'STEP 1: GROW', GREEN, 150], [expensive, 'HUGELY EXPENSIVE', RED, 130], [two, 'STEP 2: RAISE IT', GOLD, 140], [n2014, 'THE STANDARD PLAN', WHITE, 120]]} />
      <Vignette id="sxs" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE THREE TRICKS (s10–s17)
const SxTricks: React.FC<PieceProps> = ({ f, c }) => {
  const first = c('s10:first'), small = c('s10:small'), dollar = c('s10:dollar'), time = c('s10:time')
  const cancel = c('s11:cancel'), adds = c('s11:adds')
  const survey = c('s12:survey'), half = c('s12:half'), favourite = c('s12:favourite'), n5 = c('s12:5'), go = c('s12:go')
  const smaller = c('s13:smaller')
  const second = c('s14:second'), cheaper = c('s14:cheaper'), ads = c('s14:ads'), n2023 = c('s14:2023'), n699 = c('s14:699')
  const premium = c('s15:premium'), company = c('s15:company'), advertisers = c('s15:advertisers')
  const third = c('s16:third'), loopholes = c('s16:loopholes'), n2023b = c('s16:2023'), password = c('s16:password'), sharing = c('s16:sharing')
  const complained = c('s17:complained'), end = c('s17:end'), added = c('s17:added'), n131 = c('s17:131'), three = c('s17:three'), biggest = c('s17:biggest'), ever = c('s17:ever')
  const P1 = 1 - on(f, second - 2, 8), P2 = on(f, second - 2, 8) * (1 - on(f, third - 2, 8)), P3 = on(f, third - 2, 8)
  return (
    <g>
      <TallStage id="sxt" f={f} />
      <Sky id="sxt" top={P0} bottom={P1c} />
      <Room f={f} sofa={on(f, third - 2, 8)} />
      {/* # P1: small steps that stay under the red $5 CANCEL LINE */}
      <g opacity={P1}>
        {[0, 1, 2, 3, 4, 5].map((k) => <g key={k} opacity={on(f, small + k * 3, 4)}><rect x={180 + k * 120} y={1100 - (k + 1) * 60} width={110} height={(k + 1) * 60} rx={6} fill={GOLD} opacity={0.8} /><text x={235 + k * 120} y={1100 - (k + 1) * 60 - 14} textAnchor="middle" fill={GOLD} style={{ font: '400 36px "Bebas Neue"' }}>+$1</text></g>)}
        <g opacity={on(f, n5, 6)}><path d="M140 640 H900" stroke={RED} strokeWidth={8} strokeDasharray="24 14" /><text x={890} y={690} textAnchor="end" fill={RED} style={{ font: '400 46px "Bebas Neue"' }}>+$5 IN ONE GO = CANCEL</text></g>
        <g opacity={on(f, half, 6)}>{Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${230 + k * 60} 480)`}><circle cy={-20} r={14} fill={k < 5 ? RED : '#7A6A8A'} /><rect x={-14} y={-4} width={28} height={40} rx={10} fill={k < 5 ? RED : '#7A6A8A'} /></g>)}<Label x={530} y={560} text="ALMOST HALF" size={40} font="Bebas Neue" color={RED} /></g>
        <g opacity={on(f, adds, 6) * (1 - on(f, survey, 6))}><Label x={CX} y={560} text="BUT IT ADDS UP" size={60} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, smaller, 6)}><Label x={CX} y={1180} text="EACH STEP STAYS BELOW THE LINE" size={44} font="Bebas Neue" color={GREEN} /></g>
      </g>
      {/* # P2: the ads plan — cheap screen covered in ad blocks, ad-free looks premium, advertisers pay */}
      <g opacity={P2}>
        <TV f={f} x={330} y={720} s={0.55} sub="WITH ADS" price={f >= n699 ? '$6.99' : ''} priceCol={GOLD} ads={on(f, ads, 8)} />
        <g opacity={on(f, premium, 6)}><TV f={f} x={720} y={720} s={0.55} sub="NO ADS" price="$$$" priceCol={GREEN} /><Label x={720} y={900} text="LOOKS PREMIUM" size={44} font="Bebas Neue" color={GREEN} /></g>
        <g opacity={on(f, advertisers, 6)}>{Array.from({ length: 4 }, (_, k) => { const t = ((f - advertisers) / 20 + k / 4) % 1; return <circle key={k} cx={lerp(120, 330, t)} cy={lerp(1000, 760, t)} r={18} fill={GOLD} stroke={INK} strokeWidth={3} /> })}<Label x={330} y={1010} text="+ ADVERTISERS PAY" size={44} font="Bebas Neue" color={GOLD} /></g>
      </g>
      {/* # P3: password sharing — two homes, one login, a padlock; +13.1M */}
      <g opacity={P3}>
        <TV f={f} x={CX + 100} y={720} s={0.75} sub={f >= n2023b ? '2023' : ''} lock={on(f, password, 10)} />
        <g opacity={on(f, sharing, 6)}><Label x={CX + 100} y={950} text="ONE HOME · ONE ACCOUNT" size={48} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, n131, 6)} transform={`translate(${CX + 100} 1080) scale(${pop(f, n131)})`}><rect x={-260} y={-56} width={520} height={112} rx={20} fill={GREEN} /><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>+13.1 MILLION IN 3 MONTHS</text><text y={38} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"' }}>{f >= biggest ? 'BIGGEST FINAL QUARTER EVER' : ''}</text></g>
        <Person f={f} who="investorF" beats={[[third, 'think', 'thinking'], [complained, 'angry', 'worried'], [added, 'shrug', 'neutral']]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[first, 'TRICK 1: SMALL STEPS', GOLD, 116], [cancel, 'TOO SMALL TO CANCEL', WHITE, 116], [survey, 'A BIG SURVEY', WHITE, 140], [second, 'TRICK 2: THE ADS PLAN', GOLD, 110], [third, 'TRICK 3: NO SHARING', GOLD, 116], [complained, 'PEOPLE COMPLAINED…', WHITE, 120], [added, '…AND PAID', GREEN, 140]]} />
      <Vignette id="sxt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s18–s22, cta)
const SxEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s18:twist'), one = c('s18:one'), several = c('s18:several')
  const survey = c('s19:survey'), home = c('s19:home'), n61 = c('s19:61'), n4 = c('s19:4'), n48 = c('s19:48'), before = c('s19:before')
  const n40 = c('s20:40'), cancelled = c('s20:cancelled'), service20 = c('s20:service'), months = c('s20:months')
  const check = c('s21:check'), apps = c('s21:apps'), watched = c('s21:watched'), pause = c('s21:pause'), rest = c('s21:rest')
  const cheap = c('s22:cheap'), never = c('s22:never'), deal = c('s22:deal'), stay = c('s22:stay'), climbed = c('s22:climbed')
  const cta = c('cta'), next = c('cta:next'), subscriptions = c('cta:subscriptions'), hard = c('cta:hard'), cancel = c('cta:cancel'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, check - 2, 8), P2 = on(f, check - 2, 8)
  return (
    <g>
      <TallStage id="sxe" f={f} />
      <g opacity={A}>
        <Sky id="sxe" top={P0} bottom={P1c} />
        <Room f={f} sofa={on(f, check - 2, 8)} />
        {/* # P1: four app tiles add up to a bill; 61 vs 48; 40% cancelled */}
        <g opacity={P1}>
          {APPS.map((col, k) => <g key={k} opacity={on(f, several + k * 3, 4)} transform={`translate(${220 + k * 190} 600)`}><rect x={-75} y={-75} width={150} height={150} rx={30} fill={col} opacity={k === 3 && f >= service20 ? 0.35 : 1} /><path d="M-18 -26 L26 0 L-18 26 Z" fill={WHITE} />{k === 3 && <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={RED} strokeWidth={12} opacity={on(f, service20, 6)} />}</g>)}
          <g opacity={on(f, n61, 6)} transform={`translate(${CX} 800) scale(${pop(f, n61)})`}><rect x={-230} y={-60} width={460} height={120} rx={20} fill={RED} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 72px "Bebas Neue"' }}>$61 / MONTH</text></g>
          <g opacity={on(f, n48, 6)}><Label x={CX} y={910} text="A YEAR BEFORE: $48" size={50} font="Bebas Neue" color={WHITE} /></g>
          <g opacity={on(f, n40, 6)} transform={`translate(${CX} 1030) scale(${pop(f, n40)})`}><rect x={-320} y={-44} width={640} height={88} rx={44} fill={GOLD} /><text y={16} textAnchor="middle" fill={INK} style={{ font: '400 42px "Bebas Neue"' }}>40% CANCELLED ONE · LAST 6 MONTHS</text></g>
        </g>
        {/* # P2: pause the apps you didn't watch */}
        <g opacity={P2}>
          {APPS.map((col, k) => { const paused = k >= 2 && f >= pause
            return <g key={k} transform={`translate(${220 + k * 190} 640)`} opacity={on(f, apps, 4)}><rect x={-75} y={-75} width={150} height={150} rx={30} fill={col} opacity={paused ? 0.3 : 1} />{paused ? <g><rect x={-24} y={-30} width={16} height={60} fill={WHITE} /><rect x={8} y={-30} width={16} height={60} fill={WHITE} /></g> : <path d="M-18 -26 L26 0 L-18 26 Z" fill={WHITE} />}<text y={120} textAnchor="middle" fill={WHITE} style={{ font: '400 36px "Bebas Neue"' }}>{f >= watched ? (k < 2 ? 'WATCHED' : 'NOT WATCHED') : ''}</text></g> })}
          <g opacity={on(f, climbed, 6)}><Label x={CX} y={880} text="THE CHEAP PRICE WAS THE BAIT" size={52} font="Bebas Neue" color={GOLD} /></g>
          <Person f={f} who="buyer" beats={[[check, 'phone', 'thinking'], [pause, 'thumbsUp', 'smiling'], [never, 'explain', 'smug']]} x={150} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a CANCEL button that runs away from the cursor */}
        <Sky id="sxe2" top="#F3EEFF" bottom="#D9CCF5" />
        <g transform={`translate(${CX + 120} 780)`} opacity={on(f, subscriptions, 6)}>
          <rect x={-240} y={-240} width={480} height={480} rx={30} fill={WHITE} stroke="#C9B8F0" strokeWidth={6} />
          <text y={-150} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>MY SUBSCRIPTION</text>
          <g transform={`translate(${lerp(0, 150, on(f, cancel, 16))} ${lerp(40, 150, on(f, cancel, 16))}) scale(${lerp(1, 0.5, on(f, cancel, 16))})`}><rect x={-120} y={-40} width={240} height={80} rx={40} fill={RED} /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>CANCEL</text></g>
          <g opacity={on(f, hard, 6)}><path d={`M-80 60 l40 30 l-14 4 l14 26 l-10 4 l-12 -26 l-12 10 Z`} fill={INK} /></g>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [cancel, 'facepalm', 'worried'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', GOLD, 150], [several, 'NOT ONE APP — SEVERAL', WHITE, 104], [survey, 'THE AVERAGE HOME', WHITE, 130], [n40, 'PEOPLE ARE CUTTING BACK', GREEN, 104], [check, 'CHECK WHAT YOU WATCHED', WHITE, 104], [pause, 'PAUSE THE REST', GREEN, 140], [cheap, 'NEVER THE DEAL', GOLD, 140], [next, 'NEXT VIDEO', INK, 120], [hard, 'HARD TO CANCEL', RED, 140]]} />
      <Vignette id="sxe" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const STREAMPRICE = [
  makePiece('sx-hook', 'Short hook (r100/r110): a plum living room at night with a glowing TV and a pink sofa; the TV shows a green CHEAP monthly price, then on "twice" it flips to a red ×2 with a flash while a gold staircase grows behind it (NOW: ABOUT ×2); a fishing hook drops (THE BAIT, THE PRICE TO GET YOU IN)', {
    canvas: 'tall', mood: 'dark', Component: SxHook,
    beats: [...beat('s1', ['', 'streaming', 'cheap', 'paying', 'twice', 'app']), ...beat('s2', ['', 'raising', 'prices']), ...beat('s3', ['', 'cheap', 'never', 'real', 'price#3', 'get', 'in']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:twice', 'impact', 0.45], ['s3:get', 'swish', 0.3], ['s4:secret', 'chime', 0.4]] }),
  makePiece('sx-steps', 'Short: STEP 1 — a SIGN UP TV as coloured subscriber dots flood in, then cash falls into a black money pit (−$1 BILLION IN 3 MONTHS · 2022 (DISNEY)); STEP 2 — a price staircase for the standard plan: 2014 $8.99, 2022 $15.49, 2025 $17.99 (≈ ×2, SAME APP · SAME SCREEN)', {
    canvas: 'tall', mood: 'dark', Component: SxSteps,
    beats: [...beat('s5', ['', 'step', 'cost', 'low', 'shows', 'millions', 'subscribers']), ...beat('s6', ['', 'expensive', "disney's", 'lost', '1', 'three', '2022']), ...beat('s7', ['', 'two', 'money', 'stayed']), ...beat('s8', ['', '2014', 'standard', '899', 'month']), ...beat('s9', ['', '2022', '1549', '2025', '1799']), ...beat('s9b', ['', 'twice', 'same', 'screen'])],
    sfx: [['s5:millions', 'swish', 0.3], ['s6:1', 'thud', 0.45], ['s8:899', 'pop', 0.3], ['s9:1549', 'pop', 0.3], ['s9:1799', 'thud', 0.4], ['s9b:twice', 'impact', 0.35]] }),
  makePiece('sx-tricks', 'Short: TRICK 1 — small +$1 gold steps climbing under a red dashed +$5 IN ONE GO = CANCEL line, ten people with five red (ALMOST HALF), EACH STEP STAYS BELOW THE LINE; TRICK 2 — a cheap WITH ADS $6.99 TV covered in AD blocks next to a NO ADS TV that LOOKS PREMIUM, coins from advertisers (+ ADVERTISERS PAY); TRICK 3 — a padlock snaps onto the TV (2023, ONE HOME · ONE ACCOUNT) and a green +13.1 MILLION IN 3 MONTHS · BIGGEST FINAL QUARTER EVER', {
    canvas: 'tall', mood: 'dark', Component: SxTricks,
    beats: [...beat('s10', ['', 'first', 'small', 'dollar', 'time']), ...beat('s11', ['', 'cancel', 'adds']), ...beat('s12', ['', 'survey', 'half', 'favourite', '5', 'go']), ...beat('s13', ['', 'smaller']), ...beat('s14', ['', 'second', 'cheaper', 'ads', '2023', '699']), ...beat('s15', ['', 'premium', 'company', 'advertisers']), ...beat('s16', ['', 'third', 'loopholes', '2023', 'password', 'sharing']), ...beat('s17', ['', 'complained', 'end', 'added', '131', 'three', 'biggest', 'ever'])],
    sfx: [['s10:small', 'tick', 0.3], ['s12:5', 'thud', 0.4], ['s14:ads', 'pop', 0.35], ['s15:advertisers', 'cash', 0.35], ['s16:password', 'thud', 0.4], ['s17:131', 'ding', 0.4]] }),
  makePiece('sx-end', 'Short twist + payoff + CTA: four coloured app tiles pop in (NOT ONE APP — SEVERAL) adding up to a red $61 / MONTH (A YEAR BEFORE: $48) and a gold 40% CANCELLED ONE · LAST 6 MONTHS; then two tiles marked WATCHED and two NOT WATCHED get paused (PAUSE THE REST, THE CHEAP PRICE WAS THE BAIT); teaser — a MY SUBSCRIPTION card whose red CANCEL button shrinks away from the cursor (HARD TO CANCEL)', {
    canvas: 'tall', mood: 'dark', Component: SxEnd,
    beats: [...beat('s18', ['', 'twist', 'one', 'several']), ...beat('s19', ['', 'survey', 'home', '61', '4', '48', 'before']), ...beat('s20', ['', '40', 'cancelled', 'service', 'months']), ...beat('s21', ['', 'check', 'apps', 'watched', 'pause', 'rest']), ...beat('s22', ['', 'cheap', 'never', 'deal', 'stay', 'climbed']), ...beat('cta', ['', 'next', 'subscriptions', 'hard', 'cancel', 'follow'])],
    sfx: [['s18:twist', 'chime', 0.4], ['s19:61', 'thud', 0.45], ['s20:40', 'pop', 0.35], ['s21:pause', 'ding', 0.35], ['cta:cancel', 'swish', 0.35]] }),
]
