// ============================================================
// SHORT — "Why Restaurants Put One Very Expensive Dish on the Menu"
// (2026-11-18)
// Own world: a candle-lit restaurant at night — deep bottle-green walls,
// warm gold light, a cream menu card as the hero object.
// Visual hook (r100/r110): frame 0 = a tall menu, the top line GLOWS gold
// — LOBSTER $120 — and the price casts a long shadow down over every dish
// below it; on "cheaper" you point at a $38 dish and feel smart.
// Story (r118): trick 1 anchor (a giant weight drops on a seesaw scale:
// $120 makes $38 look light) → trick 2 middle choice, camera experiment
// (50/50 → 57/22/21 with three cameras on pedestals, a crowd of dots
// walks to each) → the menu does the same → trick 3: no dollar sign
// (+8%, 201 diners) → honest twist (not every study agrees; costs
// nothing) → payoff.
// Sourced: Simonson & Tversky 1992 (JMR); Yang, Kimes & Sessarego 2009
// (Cornell); Attwood et al. 2020; menu-engineering guidance.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const BG0 = '#1F3A2E', BG1 = '#0D1A14', GOLD = '#E8B954', CREAM = '#F7EBD7', INK = '#3A2A1E', WINE = '#9E2B3A', WHITE = '#FFFFFF', SAGE = '#7FB59A'

// ------------------------------------------------------------ the world
// # candle glow: three candles with flickering warm halos
const Candles: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* # warm candle-light glows in the corners (background only, nothing to collide with) */}
    {[[60, 1300], [940, 1300], [940, 200]].map(([x, y], k) => {
      const fl = 1 + 0.06 * Math.sin(f / 3 + k * 2)
      return <g key={k}><circle cx={x} cy={y} r={320 * fl} fill={GOLD} opacity={0.06} /><circle cx={x} cy={y} r={170 * fl} fill={GOLD} opacity={0.07} /></g>
    })}
  </g>
)
// # the menu card; rows = [name, price, opacity]; top row can glow; dollar = show the $ sign
const Menu: React.FC<{ x: number; y: number; s?: number; glow?: number; rows: [string, string, number][]; hi?: number; dollar?: number; shadow?: number; o?: number }> = ({ x, y, s = 1, glow = 0, rows, hi = -1, dollar = 1, shadow = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-240} y={-340} width={480} height={680} rx={18} fill={CREAM} stroke={GOLD} strokeWidth={8} />
    <text y={-262} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 10 }}>MENU</text>
    {/* # the shadow the big price casts down the menu */}
    <path d="M-210 -150 L210 -150 L210 300 L-210 300 Z" fill={INK} opacity={0.12 * shadow} />
    {rows.map(([n, p, ro], k) => {
      const yy = -170 + k * 100, top = k === 0
      return <g key={k} opacity={ro}>
        {top && <rect x={-215} y={yy - 62} width={430} height={90} rx={10} fill={GOLD} opacity={0.25 + 0.6 * glow} />}
        {k === hi && <rect x={-215} y={yy - 62} width={430} height={90} rx={10} fill="none" stroke={WINE} strokeWidth={6} />}
        <text x={-190} y={yy} fill={INK} style={{ font: `400 ${top ? 54 : 46}px "Bebas Neue"` }}>{n}</text>
        <text x={190} y={yy} textAnchor="end" fill={top ? WINE : INK} style={{ font: `400 ${top ? 62 : 48}px "Bebas Neue"` }}>{(dollar > 0.5 ? '$' : '') + p}</text>
      </g>
    })}
  </g>
)
const ROWS: [string, string][] = [['LOBSTER', '120'], ['STEAK', '38'], ['SALMON', '29'], ['PASTA', '22'], ['CHICKEN', '19']]
// # a simple camera drawing
const Cam: React.FC<{ x: number; y: number; s?: number; col?: string; o?: number }> = ({ x, y, s = 1, col = '#333', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-50} width={160} height={100} rx={14} fill={col} stroke={CREAM} strokeWidth={4} />
    <rect x={-40} y={-72} width={60} height={26} rx={6} fill={col} stroke={CREAM} strokeWidth={4} />
    <circle r={34} fill="#111" stroke={CREAM} strokeWidth={5} /><circle r={14} fill="#4A6FA5" /><circle cx={56} cy={-30} r={8} fill={GOLD} />
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const MnHook: React.FC<PieceProps> = ({ f, c }) => {
  const menu = c('s1:menu'), crazy = c('s1:crazy'), expensive = c('s1:expensive'), order = c('s1:order'), cheaper = c('s1:cheaper'), smart = c('s1:smart')
  const s2 = c('s2'), huge = c('s2:huge'), price = c('s2:price')
  const sell = c('s3:sell'), everything = c('s3:everything'), cheap = c('s3:cheap')
  const secret = c('s4:secret')
  const glow = on(f, crazy, 10)
  return (
    <g>
      <TallStage id="mnh" f={f} />
      <Sky id="mnh" top={BG0} bottom={BG1} />
      <Candles f={f} />
      <Menu x={CX + 110} y={790} s={0.95} glow={glow} rows={ROWS.map(([n, p], k) => [n, p, k === 0 ? 1 : on(f, menu + k * 2, 4)])} hi={f >= order ? 1 : -1} shadow={on(f, everything, 10)} />
      <Flash f={f} at={expensive} col={GOLD} k={0.14} />
      {/* # on "cheap": a CHEAP! stamp lands across the lower dishes */}
      <g opacity={on(f, cheap, 4)} transform={`translate(${CX + 110} 1000) rotate(-10) scale(${pop(f, cheap)})`}><rect x={-160} y={-50} width={320} height={100} rx={12} fill="none" stroke={SAGE} strokeWidth={8} /><text y={24} textAnchor="middle" fill={SAGE} style={{ font: '400 76px "Bebas Neue"' }}>LOOKS CHEAP</text></g>
      <g opacity={on(f, smart, 6) * (1 - on(f, s2, 6))}><Label x={180} y={560} text="SO SMART!" size={60} font="Bebas Neue" color={SAGE} /></g>
      <g opacity={on(f, secret, 6)} transform={`translate(${CX + 260} 440) scale(${pop(f, secret)})`}><Prop id="magnifier" x={0} y={0} size={150} f={f} /></g>
      <Person f={f} who="buyer" beats={[[0, 'read', 'neutral'], [expensive, 'shock', 'shocked'], [order, 'point', 'smiling'], [smart, 'confident', 'smug'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[crazy, 'ONE CRAZY PRICE', GOLD, 140], [cheaper, 'YOU ORDER CHEAPER', SAGE, 120], [s2, 'WHY IS IT THERE?', WHITE, 130], [sell, 'NOT THERE TO SELL', WINE, 120], [everything, 'IT MAKES THE REST LOOK CHEAP', GOLD, 84], [secret, 'THE SECRET', WHITE, 140]]} />
      <Vignette id="mnh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) TRICK 1 — THE ANCHOR (s5–s7)
const MnAnchor: React.FC<PieceProps> = ({ f, c }) => {
  const first = c('s5:first'), anchor = c('s5:anchor')
  const big = c('s6:big'), becomes = c('s6:becomes'), brain = c('s6:brain'), compares = c('s6:compares')
  const high = c('s7:high'), normal = c('s7:normal'), fair = c('s7:fair'), isnt = c('s7:cheap'), all = c('s7:all')
  const drop = on(f, anchor, 12)
  const tilt = lerp(0, 16, on(f, high, 14))
  return (
    <g>
      <TallStage id="mna" f={f} />
      <Sky id="mna" top={BG0} bottom={BG1} />
      <Candles f={f} />
      {/* # a ship's anchor drops from the top with $120 on it */}
      <g opacity={on(f, anchor - 2, 4) * (1 - on(f, high - 2, 6))} transform={`translate(${CX} ${lerp(300, 720, drop)}) scale(${pop(f, anchor)})`}>
        <path d="M0 -150 V120 M-110 50 Q-100 150 0 150 Q100 150 110 50 M-60 -100 H60" stroke={GOLD} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cy={-170} r={28} fill="none" stroke={GOLD} strokeWidth={14} />
        <rect x={-90} y={-60} width={180} height={80} rx={12} fill={WINE} /><text y={0} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>$120</text>
      </g>
      {/* # the brain compares: a balance scale, $120 on one side makes $38 rise and look light */}
      <g opacity={on(f, brain - 4, 6)}>
        <path d={`M${CX + 60} 1180 V760`} stroke={GOLD} strokeWidth={14} /><path d={`M${CX - 60} 1180 H${CX + 180}`} stroke={GOLD} strokeWidth={14} />
        <g transform={`translate(${CX + 60} 760) rotate(${-tilt})`}>
          <path d="M-240 0 H240" stroke={GOLD} strokeWidth={12} />
          <g transform="translate(-220 0) rotate(0)"><path d="M0 0 L-60 120 H60 Z" fill="none" stroke={GOLD} strokeWidth={4} /><rect x={-80} y={120} width={160} height={70} rx={10} fill={WINE} /><text y={172} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>$120</text></g>
          <g opacity={on(f, normal, 6)} transform="translate(220 0)"><path d="M0 0 L-60 120 H60 Z" fill="none" stroke={GOLD} strokeWidth={4} /><rect x={-80} y={120} width={160} height={70} rx={10} fill={SAGE} /><text y={172} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>$38</text></g>
        </g>
        <g opacity={on(f, fair, 6)}><Label x={CX + 270} y={560} text="FEELS FAIR" size={60} font="Bebas Neue" color={SAGE} /></g>
        <g opacity={on(f, isnt, 6)}><Label x={CX + 270} y={620} text="(STILL NOT CHEAP)" size={40} font="Bebas Neue" color={CREAM} /></g>
      </g>
      <Person f={f} who="investorF" beats={[[first, 'idle', 'neutral'], [anchor, 'shock', 'shocked'], [brain, 'think', 'thinking'], [fair, 'nodA', 'smiling', 'nodB', 10]]} x={140} y={1270} s={0.8} />
      <Headline f={f} y={300} lines={[[first, 'TRICK 1: THE ANCHOR', GOLD, 116], [big, 'THE FIRST BIG PRICE', WHITE, 116], [compares, 'YOU COMPARE TO IT', GOLD, 116], [high, 'NEXT TO $120…', WINE, 130], [normal, '$38 FEELS FAIR', SAGE, 130]]} />
      <Vignette id="mna" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) TRICK 2 — THE MIDDLE (s8–s17)
const MnMiddle: React.FC<PieceProps> = ({ f, c }) => {
  const second = c('s8:second'), sneakier = c('s8:sneakier'), three = c('s8:three'), middle8 = c('s8:middle')
  const researchers = c('s9:researchers'), cameras9 = c('s9:cameras')
  const two = c('s10:two'), n170 = c('s10:170'), n240 = c('s10:240')
  const split = c('s11:split'), n50 = c('s11:50')
  const added = c('s12:added'), third = c('s12:third'), expensive12 = c('s12:expensive'), n470 = c('s12:470')
  const five = c('s13:five'), picked = c('s13:picked')
  const jumped = c('s14:jumped'), n57 = c('s14:57'), fell = c('s14:fell'), n22 = c('s14:22')
  const sell15 = c('s15:sell'), pushed = c('s15:pushed')
  const menu16 = c('s16:menu'), giant = c('s16:giant'), top = c('s16:top'), below = c('s16:below'), safe = c('s16:safe'), choice = c('s16:choice')
  const rest17 = c('s17:restaurant'), many17 = c('s17:many'), order17 = c('s17:order'), job = c('s17:job')
  const P1 = 1 - on(f, researchers - 2, 8), P2 = on(f, researchers - 2, 8) * (1 - on(f, menu16 - 2, 8)), P3 = on(f, menu16 - 2, 8)
  // # 20 shoppers (dots) — share at each pedestal: phase A 10/10/0, phase B 4/12/4 (22/57/21 ≈ 4/11/5 → shown 4/12/4)
  const B = on(f, n57 - 6, 18)
  const share = (k: number) => {
    const a = k < 10 ? 0 : 1 // # phase A: first 10 left, next 10 middle
    const b = k < 4 ? 0 : k < 16 ? 1 : 2
    return lerp(a, b, B)
  }
  const px = (slot: number) => lerp(220, 780, slot / 2)
  return (
    <g>
      <TallStage id="mnm" f={f} />
      <Sky id="mnm" top={BG0} bottom={BG1} />
      <Candles f={f} />
      {/* # P1: three plates, the middle one glows */}
      <g opacity={P1}>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 3, 4)} transform={`translate(${220 + k * 280} 760)`}><ellipse rx={110} ry={50} fill={CREAM} stroke={GOLD} strokeWidth={6} /><ellipse rx={60} ry={24} fill={[SAGE, GOLD, WINE][k]} />{k === 1 && <ellipse rx={130} ry={64} fill="none" stroke={GOLD} strokeWidth={6} opacity={on(f, middle8, 6)} />}</g>)}
        <g opacity={on(f, middle8, 6)}><Label x={500} y={900} text="MOST PICK THE MIDDLE" size={60} font="Bebas Neue" color={GOLD} /></g>
        <Person f={f} who="buyer" beats={[[second, 'think', 'thinking'], [middle8, 'pointUp', 'smiling']]} x={150} y={1270} s={0.8} />
      </g>
      {/* # P2: the camera experiment */}
      <g opacity={P2}>
        {[[0, n170, '$170', '#555'], [1, n240, '$240', '#3A5A8C'], [2, n470, '$470', '#8C6A2A']].map(([slot, at, p, col], k) => (
          <g key={k} opacity={on(f, at as number, 6)}>
            <rect x={px(slot as number) - 90} y={760} width={180} height={50} rx={8} fill={GOLD} opacity={0.7} />
            <Cam x={px(slot as number)} y={690} s={k === 2 ? 1.15 : 0.95} col={col as string} />
            <text x={px(slot as number)} y={860} textAnchor="middle" fill={CREAM} style={{ font: '400 60px "Bebas Neue"' }}>{p as string}</text>
          </g>
        ))}
        {/* # people dots walk to their camera */}
        <g opacity={on(f, split, 6)}>{Array.from({ length: 20 }, (_, k) => {
          const sl = share(k), cx = px(sl) + ((k % 4) - 1.5) * 34, row = Math.floor((k % 12) / 4)
          return <circle key={k} cx={cx} cy={960 + row * 38 + (k >= 12 ? 0 : 0)} r={14} fill={sl > 1.5 ? GOLD : sl > 0.5 ? SAGE : CREAM} />
        })}</g>
        {[[n50, 0, '50%', 1 - on(f, n57 - 6, 6)], [n50, 1, '50%', 1 - on(f, n57 - 6, 6)], [n57, 1, '57%', on(f, n57, 6)], [n22, 0, '22%', on(f, n22, 6)], [five, 2, '21%', on(f, five, 6)]].map(([at, slot, t, o], k) => (
          <g key={k} opacity={on(f, at as number, 6) * (o as number)}><text x={px(slot as number)} y={1190} textAnchor="middle" fill={slot === 1 ? SAGE : CREAM} style={{ font: '400 76px "Bebas Neue"' }}>{t as string}</text></g>
        ))}
        <g opacity={on(f, pushed, 6)}><path d={`M${px(2) - 60} 1240 Q${px(1) + 60} 1280 ${px(1) + 30} 1230`} stroke={GOLD} strokeWidth={8} fill="none" /><Label x={CX} y={560} text="PUSHES TO THE MIDDLE" size={40} font="Bebas Neue" color={GOLD} /></g>
      </g>
      {/* # P3: the menu does the same */}
      <g opacity={P3}>
        <Menu x={CX + 110} y={790} s={0.95} glow={on(f, giant, 8)} rows={ROWS.map(([n, p]) => [n, p, 1])} hi={f >= safe ? 1 : -1} shadow={on(f, below, 8)} />
        <g opacity={on(f, safe, 6) * (1 - on(f, rest17, 6))}><Label x={CX + 110} y={1180} text="THE SAFE CHOICE" size={60} font="Bebas Neue" color={SAGE} /></g>
        <g opacity={on(f, many17, 6) * (1 - on(f, job, 6))}><Label x={CX + 110} y={1180} text="FEW PEOPLE ORDER IT" size={56} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, job, 6)} transform={`translate(${CX + 290} 520) scale(${pop(f, job)})`}><circle r={50} fill={SAGE} /><path d="M-22 0 l16 18 l30 -34" stroke={WHITE} strokeWidth={10} fill="none" strokeLinecap="round" /></g>
        <Person f={f} who="buyer" beats={[[menu16, 'read', 'neutral'], [safe, 'point', 'smiling'], [order17, 'shrug', 'neutral']]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[second, 'TRICK 2: THE MIDDLE', GOLD, 116], [researchers, 'THE CAMERA TEST', WHITE, 130], [split, 'SPLIT 50 / 50', CREAM, 130], [added, '+ A VERY EXPENSIVE ONE', GOLD, 100], [five, 'ONLY 1 IN 5 BOUGHT IT', WINE, 104], [jumped, 'MIDDLE: 57%', SAGE, 140], [sell15, 'IT DIDN\'T NEED TO SELL', GOLD, 104], [menu16, 'A MENU WORKS THE SAME', WHITE, 100], [job, 'JOB DONE', SAGE, 150]]} />
      <Vignette id="mnm" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TRICK 3, TWIST, PAYOFF, CTA (s18–s25, cta)
const MnEnd: React.FC<PieceProps> = ({ f, c }) => {
  const third = c('s18:third'), hiding = c('s18:hiding'), menus = c('s18:menus'), dollar = c('s18:dollar'), sign = c('s18:sign')
  const study = c('s19:study'), n201 = c('s19:201'), diners19 = c('s19:diners'), rest19 = c('s19:restaurant'), cooking = c('s19:cooking'), school = c('s19:school')
  const without = c('s20:without'), spent = c('s20:spent'), n8 = c('s20:8')
  const reminds = c('s21:reminds'), paying = c('s21:paying')
  const twist = c('s22:twist'), every = c('s22:every'), works = c('s22:works')
  const costs = c('s23:costs'), nothing = c('s23:nothing'), experts = c('s23:experts')
  const crazy = c('s24:crazy'), question = c('s24:question'), me = c('s24:me'), below = c('s24:below')
  const never = c('s25:never'), sale = c('s25:sale'), feel25 = c('s25:feel'), saving = c('s25:saving')
  const cta = c('cta'), next = c('cta:next'), casinos = c('cta:casinos'), clocks = c('cta:clocks'), windows = c('cta:windows'), follow = c('cta:follow')
  const A = win(f, -6, cta), Bc = on(f, cta, 8)
  const P1 = 1 - on(f, twist - 2, 8), P2 = on(f, twist - 2, 8) * (1 - on(f, crazy - 2, 8)), P3 = on(f, crazy - 2, 8)
  const noDollar = on(f, sign, 10)
  return (
    <g>
      <TallStage id="mne" f={f} />
      <g opacity={A}>
        <Sky id="mne" top={BG0} bottom={BG1} />
        <Candles f={f} />
        <g opacity={P1}>
          {/* # the $ signs float off the menu prices */}
          <Menu x={CX + 110} y={740} s={0.85} rows={ROWS.map(([n, p]) => [n, p, 1])} dollar={1 - noDollar} o={1 - on(f, study - 2, 6)} />
          {[0, 1, 2, 3, 4].map((k) => <text key={k} x={lerp(CX + 110 + 150 * 0.85 - 30, CX + 110 + 260, noDollar)} y={lerp(740 + (-170 + k * 100) * 0.85, 600 + (-170 + k * 100) * 0.85, noDollar)} fill={WINE} opacity={on(f, sign, 4) * (1 - on(f, sign + 18, 8))} style={{ font: '400 56px "Bebas Neue"' }}>$</text>)}
          {/* # the study: 201 diners at a cooking school */}
          <g opacity={on(f, study - 2, 6)}>
            <g opacity={on(f, n201, 6)}>{Array.from({ length: 40 }, (_, k) => <circle key={k} cx={180 + (k % 10) * 72} cy={560 + Math.floor(k / 10) * 60} r={20} fill={CREAM} opacity={0.85} />)}</g><g opacity={on(f, diners19, 6)}><Label x={CX} y={830} text="201 DINERS" size={60} font="Bebas Neue" color={CREAM} /></g><g opacity={on(f, rest19, 6) * (1 - on(f, cooking, 6))} transform={`translate(${CX + 230} 950) scale(${pop(f, rest19)})`}><ellipse rx={90} ry={40} fill={CREAM} /><ellipse rx={50} ry={20} fill={WINE} /><text y={100} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>A RESTAURANT</text></g>
            <g opacity={on(f, cooking, 6)} transform={`translate(${CX + 230} 950) scale(${pop(f, cooking)})`}><path d="M-60 0 Q-80 -70 -30 -70 Q-10 -110 30 -80 Q80 -90 70 -20 Q70 0 50 0 Z" fill={WHITE} /><rect x={-50} y={0} width={100} height={40} rx={6} fill={WHITE} /><text y={100} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>COOKING SCHOOL</text></g>
            <g opacity={on(f, without, 6)} transform="translate(300 1000)"><rect x={-130} y={-60} width={260} height={120} rx={14} fill={CREAM} /><text y={26} textAnchor="middle" fill={INK} style={{ font: '400 80px "Bebas Neue"' }}>38</text><text x={-90} y={26} fill={WINE} opacity={1} style={{ font: '400 80px "Bebas Neue"' }}><tspan textDecoration="line-through">$</tspan></text></g>
            <g opacity={on(f, n8, 6)} transform={`translate(${CX + 230} 1180) scale(${pop(f, n8)})`}><rect x={-150} y={-50} width={300} height={100} rx={20} fill={SAGE} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 68px "Bebas Neue"' }}>+8% SPENT</text></g>
          </g>
        </g>
        {/* # P2: honest twist — a scale of studies, still used because it's free */}
        <g opacity={P2}>
          <g opacity={on(f, every, 6)} transform={`translate(${CX} 700)`}>
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${(k - 1) * 220} 0)`}><rect x={-80} y={-100} width={160} height={200} rx={10} fill={CREAM} />{[0, 1, 2, 3].map((r) => <rect key={r} x={-55} y={-70 + r * 34} width={110} height={10} fill={INK} opacity={0.3} />)}<g transform="translate(0 70)">{k === 1 ? <path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke={WINE} strokeWidth={12} strokeLinecap="round" /> : <path d="M-24 0 l16 18 l32 -36" stroke={SAGE} strokeWidth={12} fill="none" strokeLinecap="round" />}</g></g>)}
          </g>
          <g opacity={on(f, works, 6)}><Label x={CX} y={880} text="NOT EVERY STUDY AGREES" size={60} font="Bebas Neue" color={CREAM} /></g>
          <g opacity={on(f, nothing, 6)} transform={`translate(${CX + 180} 1060) scale(${pop(f, nothing)})`}><rect x={-140} y={-50} width={280} height={100} rx={20} fill={GOLD} /><text y={22} textAnchor="middle" fill={INK} style={{ font: '400 60px "Bebas Neue"' }}>COST: $0</text></g>
          <Person f={f} who="investorF" beats={[[twist, 'think', 'thinking'], [costs, 'shrug', 'smug'], [experts, 'explain', 'neutral']]} x={150} y={1270} s={0.8} />
        </g>
        {/* # P3: payoff — the question, then the lobster is unplugged from the menu */}
        <g opacity={P3}>
          <Menu x={CX + 110} y={790} s={0.95} glow={1} rows={ROWS.map(([n, p], k) => [n, p, k === 0 ? 1 - 0.6 * on(f, never, 8) : 1])} hi={f >= below ? 1 : -1} />
          <g opacity={on(f, question, 6)} transform={`translate(${CX + 290} 420) scale(${pop(f, question)})`}><Prop id="question" x={0} y={0} size={140} f={f} /></g>
          <g opacity={on(f, sale, 6)} transform={`translate(${CX + 110} 620) rotate(-8) scale(${pop(f, sale)})`}><rect x={-180} y={-44} width={360} height={88} rx={10} fill="none" stroke={WINE} strokeWidth={8} /><text y={22} textAnchor="middle" fill={WINE} style={{ font: '400 62px "Bebas Neue"' }}>NOT FOR SALE</text></g>
          <g opacity={on(f, feel25, 6)}><Label x={CX + 110} y={1220} text={f >= saving ? '…SO YOU FEEL YOU SAVED' : '…SO YOU FEEL'} size={52} font="Bebas Neue" color={SAGE} /></g>
          <Person f={f} who="buyer" beats={[[crazy, 'read', 'thinking'], [me, 'point', 'thinking'], [never, 'explain', 'smug'], [feel25, 'celebrate', 'smiling']]} x={150} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={Bc}>
        {/* # CTA teaser: a casino floor with no clock and no windows — a crossed-out clock and a bricked window */}
        <Sky id="mne2" top="#3A0D1A" bottom="#12040A" />
        {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={80 + (k % 12) * 78} cy={480 + Math.floor(k / 12) * 40} r={10} fill={GOLD} opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 4 + k))} />)}
        <g opacity={on(f, clocks, 6)} transform={`translate(330 800) scale(${pop(f, clocks)})`}><circle r={100} fill={CREAM} stroke={GOLD} strokeWidth={8} /><path d="M0 0 V-60 M0 0 L44 20" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d="M-110 -110 L110 110" stroke={WINE} strokeWidth={18} strokeLinecap="round" /></g>
        <g opacity={on(f, windows, 6)} transform={`translate(720 800) scale(${pop(f, windows)})`}><rect x={-110} y={-110} width={220} height={220} rx={8} fill="#6B3A2A" stroke={GOLD} strokeWidth={8} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M-110 ${-55 + r * 55} H110`} stroke="#3A1A10" strokeWidth={6} />)}<path d="M-110 -110 L110 110" stroke={WINE} strokeWidth={18} strokeLinecap="round" /></g>
        <g opacity={on(f, casinos, 6)} transform="translate(520 1080)"><Prop id="dice" x={0} y={0} size={220} f={f} /></g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [clocks, 'scratchHead', 'thinking'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[third, 'TRICK 3', GOLD, 150], [dollar, 'NO DOLLAR SIGN', WINE, 130], [study, 'ONE STUDY', WHITE, 140], [n8, 'THEY SPENT MORE', SAGE, 120], [reminds, '$ = PAIN OF PAYING', WINE, 116], [twist, 'THE TWIST', WHITE, 150], [costs, 'BUT IT COSTS NOTHING', GOLD, 110], [crazy, 'ASK ONE QUESTION', WHITE, 120], [below, 'FOR ME, OR THE DISH BELOW?', GOLD, 86], [never, 'NEVER REALLY FOR SALE', WINE, 104], [next, 'NEXT VIDEO', WHITE, 120], [casinos, 'NO CLOCKS. NO WINDOWS.', GOLD, 100]]} />
      <Vignette id="mne" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const MENUDECOY = [
  makePiece('mn-hook', 'Short hook (r100/r110): a candle-lit green restaurant; a tall cream menu whose top line LOBSTER $120 glows gold with a flash (ONE CRAZY PRICE); you point at STEAK $38 and feel smart (YOU ORDER CHEAPER); the gold price casts a shadow down the menu and a LOOKS CHEAP stamp lands on the dishes below (IT MAKES THE REST LOOK CHEAP); a magnifier (THE SECRET)', {
    canvas: 'tall', mood: 'dark', Component: MnHook,
    beats: [...beat('s1', ['', 'menu', 'crazy', 'expensive', 'order', 'cheaper', 'smart']), ...beat('s2', ['', 'huge', 'price']), ...beat('s3', ['', 'sell', 'everything', 'cheap']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:expensive', 'impact', 0.45], ['s1:smart', 'ding', 0.3], ['s3:cheap', 'thud', 0.4], ['s4:secret', 'chime', 0.4]] }),
  makePiece('mn-anchor', 'Short: TRICK 1 — a gold ship anchor with a $120 tag drops from the top; then a balance scale: $120 on one side makes the $38 side rise (NEXT TO $120… $38 FEELS FAIR, STILL NOT CHEAP)', {
    canvas: 'tall', mood: 'dark', Component: MnAnchor,
    beats: [...beat('s5', ['', 'first', 'anchor']), ...beat('s6', ['', 'big', 'becomes', 'brain', 'compares']), ...beat('s7', ['', 'high', 'normal', 'fair', 'cheap', 'all'])],
    sfx: [['s5:anchor', 'thud', 0.5], ['s7:high', 'swish', 0.35], ['s7:fair', 'ding', 0.35]] }),
  makePiece('mn-middle', 'Short: TRICK 2 — three plates, the middle glows (MOST PICK THE MIDDLE); THE CAMERA TEST: cameras on gold pedestals at $170 and $240, a crowd of dots splits 50/50; a big $470 camera is added, only 1 in 5 walk to it, the middle jumps to 57% and the cheap one falls to 22% (PUSHES TO THE MIDDLE); then the menu again — the glowing lobster pushes you to STEAK, THE SAFE CHOICE, JOB DONE', {
    canvas: 'tall', mood: 'dark', Component: MnMiddle,
    beats: [...beat('s8', ['', 'second', 'sneakier', 'three', 'middle']), ...beat('s9', ['', 'researchers', 'cameras']), ...beat('s10', ['', 'two', '170', '240']), ...beat('s11', ['', 'split', '50']), ...beat('s12', ['', 'added', 'third', 'expensive', '470']), ...beat('s13', ['', 'five', 'picked']), ...beat('s14', ['', 'jumped', '57', 'fell', '22']), ...beat('s15', ['', 'sell', 'pushed']), ...beat('s16', ['', 'menu', 'giant', 'top', 'below', 'safe', 'choice']), ...beat('s17', ['', 'restaurant', 'many', 'order', 'job'])],
    sfx: [['s8:second', 'chime', 0.35], ['s10:170', 'pop', 0.3], ['s10:240', 'pop', 0.3], ['s12:470', 'thud', 0.45], ['s14:57', 'ding', 0.4], ['s17:job', 'ding', 0.35]] }),
  makePiece('mn-end', 'Short: TRICK 3 — the $ signs float off the menu prices (NO DOLLAR SIGN); 201 DINERS at a COOKING SCHOOL, a price card 38 with the $ struck, +8% SPENT ($ = PAIN OF PAYING); THE TWIST — three study papers, one with a red cross (NOT EVERY STUDY AGREES), COST: $0; payoff — the glowing lobster fades and a NOT FOR SALE stamp lands; teaser — a casino floor with a crossed-out clock, a bricked-up window and dice (NO CLOCKS. NO WINDOWS.)', {
    canvas: 'tall', mood: 'dark', Component: MnEnd,
    beats: [...beat('s18', ['', 'third', 'hiding', 'menus', 'dollar', 'sign']), ...beat('s19', ['', 'study', '201', 'diners', 'restaurant', 'cooking', 'school']), ...beat('s20', ['', 'without', 'spent', '8']), ...beat('s21', ['', 'reminds', 'paying']), ...beat('s22', ['', 'twist', 'every', 'works']), ...beat('s23', ['', 'costs', 'nothing', 'experts']), ...beat('s24', ['', 'crazy', 'question', 'me', 'below']), ...beat('s25', ['', 'never', 'sale', 'feel', 'saving']), ...beat('cta', ['', 'next', 'casinos', 'clocks', 'windows', 'follow'])],
    sfx: [['s18:sign', 'swish', 0.35], ['s20:8', 'cash', 0.4], ['s22:twist', 'chime', 0.4], ['s25:sale', 'thud', 0.4], ['cta:clocks', 'tick', 0.35]] }),
]
