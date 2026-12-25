// ============================================================
// SHORT — "Why Casinos Give You Free Drinks" (2026-11-18)
// Own world: a roulette table at night — emerald felt, midnight-blue
// room, polished wood rail, chips stacked in candy colours; the hero
// object is a cocktail on a silver tray with a FREE tag.
// Visual hook (r100/r110): frame 0 = a waiter's hand slides a glowing
// cocktail onto the felt next to your chips ("FREE"); on "longer" an
// hourglass appears inside the glass — the drink is a timer.
// Story (r118): the house edge (5% of every bet → $1,000 → $53) → time
// is the multiplier (1 hour vs 5 hours, the edge bar grows ×5) → comps
// reward time, not wins → the drink comes to your seat (you never stand
// up) → trick 2: alcohol (under one drink → bigger bets, broke faster;
// kept playing while losing; more drink, more spend) → honest twist:
// not every study agrees → but the edge keeps working → payoff: the
// FREE tag flips to "PAID — ONE BET AT A TIME".
// Sourced: Wizard of Odds; DeucesCracked (theo); Las Vegas Advisor /
// Cronce & Corbin 2010; Kyngdon & Dickerson 1999; Stuart, Hing &
// Russell 2022 (Sagoe et al.).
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
const NAVY0 = '#14213D', NAVY1 = '#060B18', FELT = '#0F6B4A', GOLD = '#F2C14E', CREAM = '#FFF4DC', WHITE = '#FFFFFF', PINK = '#FF5C8A', TEAL = '#3FD0C9', RED = '#E5484D', WOOD = '#6B3E1F'
const CHIPS = [RED, '#3FA9F5', GOLD, '#8E5BD8', TEAL]

// ------------------------------------------------------------ the world
// # the table: an emerald felt slab with a wooden rail, seen from the front
const Table: React.FC<{ y?: number; o?: number }> = ({ y = 980, o = 1 }) => (
  <g opacity={o}>
    <path d={`M40 ${y} Q500 ${y - 80} 960 ${y} V${y + 300} H40 Z`} fill={FELT} />
    <path d={`M40 ${y} Q500 ${y - 80} 960 ${y}`} stroke={WOOD} strokeWidth={30} fill="none" />
    <path d={`M120 ${y + 80} Q500 ${y + 20} 880 ${y + 80}`} stroke={GOLD} strokeWidth={3} fill="none" opacity={0.5} />
  </g>
)
const Chip: React.FC<{ x: number; y: number; col: string; s?: number }> = ({ x, y, col, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={36} ry={14} fill={col} stroke={WHITE} strokeWidth={3} /><ellipse rx={20} ry={7} fill="none" stroke={WHITE} strokeWidth={3} strokeDasharray="6 5" /></g>
)
const Stack: React.FC<{ x: number; y: number; n: number; col: string; s?: number }> = ({ x, y, n, col, s = 1 }) => (
  <g>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <Chip key={k} x={x} y={y - k * 12 * s} col={col} s={s} />)}</g>
)
// # the cocktail: a coupe glass with a glowing pink drink; sand = optional hourglass inside (0..1)
const Cocktail: React.FC<{ x: number; y: number; s?: number; f: number; sand?: number; o?: number }> = ({ x, y, s = 1, f, sand = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={-150} r={120} fill={PINK} opacity={0.12 + 0.04 * Math.sin(f / 5)} />
    <path d="M-110 -220 H110 Q90 -120 0 -110 Q-90 -120 -110 -220 Z" fill={PINK} opacity={0.85} stroke={CREAM} strokeWidth={5} />
    <path d="M0 -110 V0 M-60 6 H60" stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
    <circle cx={70} cy={-226} r={16} fill="#2FB58E" /><path d="M70 -226 L40 -280" stroke="#2FB58E" strokeWidth={4} />
    {sand > 0 && <g opacity={sand} transform="translate(0 -170)"><path d="M-26 -36 H26 L0 0 L26 36 H-26 L0 0 Z" fill="none" stroke={CREAM} strokeWidth={5} /><path d={`M-18 ${-30 + 24 * ((f / 60) % 1)} H18 L0 0 Z`} fill={GOLD} /><path d={`M0 0 L${-20 * ((f / 60) % 1)} 32 H${20 * ((f / 60) % 1)} Z`} fill={GOLD} /></g>}
  </g>
)
const Tag: React.FC<{ x: number; y: number; t: string; col?: string; s?: number; o?: number; rot?: number }> = ({ x, y, t, col = GOLD, s = 1, o = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-110 -46 H90 L130 0 L90 46 H-110 Z" fill={col} stroke={NAVY1} strokeWidth={4} /><circle cx={92} cy={0} r={8} fill={NAVY1} />
    <text x={-10} y={20} textAnchor="middle" fill={NAVY1} style={{ font: '400 58px "Bebas Neue"' }}>{t}</text>
  </g>
)
// # a roulette wheel seen from above (spins)
const Wheel: React.FC<{ x: number; y: number; s?: number; f: number; o?: number }> = ({ x, y, s = 1, f, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={180} fill={WOOD} /><circle r={150} fill="#111" />
    <g transform={`rotate(${f * 3})`}>{Array.from({ length: 38 }, (_, k) => { const a0 = (k / 38) * Math.PI * 2, a1 = ((k + 1) / 38) * Math.PI * 2; const col = k === 0 || k === 19 ? '#2FB58E' : k % 2 ? RED : '#111'; return <path key={k} d={`M0 0 L${Math.cos(a0) * 150} ${Math.sin(a0) * 150} A150 150 0 0 1 ${Math.cos(a1) * 150} ${Math.sin(a1) * 150} Z`} fill={col} stroke={GOLD} strokeWidth={1} /> })}<circle r={70} fill={WOOD} stroke={GOLD} strokeWidth={6} /><path d="M-50 0 H50 M0 -50 V50" stroke={GOLD} strokeWidth={8} /></g>
    <circle cx={Math.cos(-f / 7) * 120} cy={Math.sin(-f / 7) * 120} r={12} fill={WHITE} />
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const DkHook: React.FC<PieceProps> = ({ f, c }) => {
  const casino = c('s1:casino'), waiter = c('s1:waiter'), free = c('s1:free'), drink = c('s1:drink'), nice = c('s1:nice')
  const s2 = c('s2'), away = c('s2:away'), free2 = c('s2:free')
  const cheapest = c('s3:cheapest'), keep = c('s3:keep'), playing = c('s3:playing'), longer = c('s3:longer')
  const secret = c('s4:secret')
  const slide = on(f, waiter, 16)
  return (
    <g>
      <TallStage id="dkh" f={f} />
      <Sky id="dkh" top={NAVY0} bottom={NAVY1} />
      <Table />
      <Stack x={760} y={1060} n={6} col={CHIPS[0]} /><Stack x={850} y={1080} n={4} col={CHIPS[1]} />
      {/* # the waiter's arm + tray slides the drink in from the right */}
      <g transform={`translate(${lerp(1200, 0, slide)} 0)`} opacity={on(f, waiter - 2, 4)}>
        <path d={`M${CX + 600} 760 L${CX + 260} 820`} stroke="#1B1B1B" strokeWidth={60} strokeLinecap="round" /><path d={`M${CX + 600} 760 L${CX + 260} 820`} stroke={WHITE} strokeWidth={16} strokeLinecap="round" opacity={0.3} />
        <ellipse cx={CX + 120} cy={850} rx={200} ry={26} fill="#C9CED6" stroke={WHITE} strokeWidth={4} />
        <Cocktail x={CX + 120} y={840} s={1.1} f={f} sand={on(f, longer, 10)} />
      </g>
      <g opacity={on(f, free, 6)}><Tag x={CX + 150} y={520} t="FREE" s={pop(f, free)} rot={-6} /></g>
      <Flash f={f} at={longer} col={GOLD} k={0.15} />
      <g opacity={on(f, keep, 6)}><Label x={CX + 120} y={1180} text={f >= longer ? 'THE DRINK IS A TIMER' : 'KEEP PLAYING…'} size={60} font="Bebas Neue" color={GOLD} /></g>
      <g opacity={on(f, secret, 6)} transform={`translate(${CX + 330} 420) scale(${pop(f, secret)})`}><Prop id="magnifier" x={0} y={0} size={140} f={f} /></g>
      <Person f={f} who="buyer" beats={[[0, 'idle', 'neutral'], [waiter, 'idle', 'smiling'], [nice, 'thumbsUp', 'smiling'], [s2, 'think', 'thinking'], [longer, 'shock', 'shocked'], [secret, 'lookFar', 'thinking']]} x={160} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[waiter, 'A FREE DRINK', GOLD, 140], [nice, 'NICE, RIGHT?', CREAM, 140], [s2, 'WHY GIVE IT AWAY?', CREAM, 120], [cheapest, 'THE CHEAPEST WAY', GOLD, 130], [playing, 'TO KEEP YOU PLAYING', PINK, 116], [secret, 'THE SECRET', CREAM, 140]]} />
      <Vignette id="dkh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE EDGE × TIME (s5–s11)
const DkEdge: React.FC<PieceProps> = ({ f, c }) => {
  const know = c('s5:know'), makes = c('s5:makes'), money = c('s5:money')
  const game = c('s6:game'), edge = c('s6:edge'), house = c('s6:house'), see = c('s6:see'), always = c('s6:always')
  const american = c('s7:american'), roulette = c('s7:roulette'), n5 = c('s7:5'), every = c('s7:every')
  const total = c('s8:total'), n1000 = c('s8:1000'), night = c('s8:night'), keep8 = c('s8:keep'), n53 = c('s8:53')
  const bet9 = c('s9:bet'), time9 = c('s9:time'), longer9 = c('s9:longer'), adds = c('s9:adds')
  const one = c('s9b:one'), works9 = c('s9b:works'), five = c('s9b:five'), times = c('s9b:times'), long = c('s9b:long')
  const reward = c('s10:reward'), much = c('s10:much'), long10 = c('s10:long'), win10 = c('s10:win')
  const drinks = c('s11:drinks'), seat = c('s11:seat'), never = c('s11:never'), walk = c('s11:walk'), game11 = c('s11:game')
  const P1 = 1 - on(f, bet9 - 2, 8), P2 = on(f, bet9 - 2, 8) * (1 - on(f, reward - 2, 8)), P3 = on(f, reward - 2, 8)
  const bar1 = on(f, one, 14), bar5 = on(f, five, 24)
  return (
    <g>
      <TallStage id="dke" f={f} />
      <Sky id="dke" top={NAVY0} bottom={NAVY1} />
      {/* # P1: the wheel; every bet, a sliver goes to the house; $1,000 → $53 */}
      <g opacity={P1}>
        <Wheel x={CX} y={680} s={0.95} f={f} o={on(f, game - 2, 6)} />
        <g opacity={on(f, edge, 6)}><Label x={CX} y={910} text={f >= n5 ? 'HOUSE EDGE ≈ 5%' : 'THE HOUSE EDGE'} size={64} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, see, 6) * (1 - on(f, total, 6))}><Label x={CX} y={970} text="INVISIBLE, ALWAYS ON" size={44} font="Bebas Neue" color={CREAM} /></g>
        {/* # $1,000 of chips: a 53-dollar slice slides to the house */}
        <g opacity={on(f, total, 6)}>
          <Stack x={360} y={1200} n={10} col={CHIPS[1]} s={1.2} />
          <text x={360} y={1260} textAnchor="middle" fill={CREAM} style={{ font: '400 48px "Bebas Neue"' }}>YOU BET $1,000</text>
          <g opacity={on(f, keep8, 6)} transform={`translate(${lerp(360, 720, on(f, keep8, 16))} ${lerp(1060, 1150, on(f, keep8, 16))})`}><Chip x={0} y={0} col={GOLD} s={1.3} /></g>
          <g opacity={on(f, n53, 6)}><text x={720} y={1260} textAnchor="middle" fill={GOLD} style={{ font: '400 56px "Bebas Neue"' }}>HOUSE KEEPS ≈ $53</text></g>
        </g>
      </g>
      {/* # P2: time is the multiplier — 1 hour bar vs 5 hours bar */}
      <g opacity={P2}>
        <g opacity={on(f, time9, 6)} transform={`translate(${CX} 620)`}><Prop id="hourglass" x={0} y={0} size={170} f={f} /></g>
        <path d="M160 1160 H840" stroke={CREAM} strokeWidth={5} />
        <rect x={250} y={1160 - 80 * bar1} width={180} height={80 * bar1} rx={8} fill={TEAL} />
        <rect x={570} y={1160 - 400 * bar5} width={180} height={400 * bar5} rx={8} fill={GOLD} />
        <g opacity={on(f, one, 6)}><text x={340} y={1220} textAnchor="middle" fill={CREAM} style={{ font: '400 46px "Bebas Neue"' }}>1 HOUR</text></g>
        <g opacity={on(f, works9, 6)}><text x={340} y={1160 - 80 - 20} textAnchor="middle" fill={TEAL} style={{ font: '400 50px "Bebas Neue"' }}>EDGE ×1</text></g>
        <g opacity={on(f, five, 6)}><text x={660} y={1220} textAnchor="middle" fill={CREAM} style={{ font: '400 46px "Bebas Neue"' }}>5 HOURS</text></g>
        <g opacity={on(f, times, 6)}><text x={660} y={730} textAnchor="middle" fill={GOLD} style={{ font: '400 90px "Bebas Neue"' }}>×5</text></g>
      </g>
      {/* # P3: comps reward time, not wins; the drink comes to your seat */}
      <g opacity={P3}>
        <Table y={1000} />
        <g opacity={on(f, much, 6) * (1 - on(f, drinks - 2, 6))} transform={`translate(${CX + 120} 640) scale(${pop(f, much)})`}><rect x={-230} y={-130} width={460} height={260} rx={24} fill={CREAM} />
          <text y={-60} textAnchor="middle" fill={NAVY1} style={{ font: '400 50px "Bebas Neue"' }}>REWARDS BASED ON</text>
          <text y={10} textAnchor="middle" fill="#2FB58E" style={{ font: '400 56px "Bebas Neue"' }}>✓ HOW MUCH YOU BET</text>
          <g opacity={on(f, long10, 6)}><text y={70} textAnchor="middle" fill="#2FB58E" style={{ font: '400 56px "Bebas Neue"' }}>✓ HOW LONG YOU PLAY</text></g>
          <g opacity={on(f, win10, 6)}><text y={190} textAnchor="middle" fill={RED} style={{ font: '400 56px "Bebas Neue"' }}>✗ NOT IF YOU WIN</text></g></g>
        <g opacity={on(f, drinks, 6)}><Cocktail x={CX + 160} y={980} s={0.9} f={f} /><Stack x={820} y={1080} n={5} col={CHIPS[2]} /></g>
        <g opacity={on(f, never, 6)} transform={`translate(${CX + 160} 600) scale(${pop(f, never)})`}><rect x={-200} y={-50} width={400} height={100} rx={20} fill={PINK} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 54px "Bebas Neue"' }}>NO NEED TO GET UP</text></g>
        <Person f={f} who="buyer" beats={[[reward, 'think', 'thinking'], [drinks, 'idle', 'smiling'], [never, 'relax', 'smiling']]} x={170} y={1270} s={0.85} />
      </g>
      <Headline f={f} y={300} lines={[[know, 'HOW CASINOS MAKE MONEY', CREAM, 96], [edge, 'A SMALL BUILT-IN EDGE', GOLD, 104], [american, 'AMERICAN ROULETTE', CREAM, 116], [total, '$1,000 → $53', GOLD, 140], [time9, 'TIME DOES', PINK, 150], [one, 'MORE HOURS, MORE EDGE', GOLD, 106], [reward, 'THEY REWARD TIME', TEAL, 130], [drinks, 'THE DRINK COMES TO YOU', PINK, 100]]} />
      <Vignette id="dke" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) ALCOHOL + TWIST (s12–s19)
const DkAlcohol: React.FC<PieceProps> = ({ f, c }) => {
  const first = c('s12:first'), second = c('s12:second'), alcohol = c('s12:alcohol')
  const experiment = c('s13:experiment'), drank = c('s13:drank'), slightly = c('s13:slightly'), standard = c('s13:standard'), game = c('s13:game')
  const fake = c('s14:fake'), bigger = c('s14:bigger'), lost = c('s14:lost'), faster = c('s14:faster')
  const small = c('s14b:small'), big = c('s14b:big')
  const another = c('s15:another'), kept = c('s15:kept'), longer = c('s15:longer'), losing = c('s15:losing')
  const research = c('s16:research'), drank16 = c('s16:drank'), spent = c('s16:spent')
  const twist = c('s17:twist'), agrees = c('s17:agrees')
  const slot = c('s18:slot'), change = c('s18:change'), drinking = c('s18:drinking')
  const matters = c('s19:matters'), drink19 = c('s19:drink'), seated = c('s19:seated'), edge = c('s19:edge'), working = c('s19:working')
  const P1 = 1 - on(f, another - 2, 8), P2 = on(f, another - 2, 8) * (1 - on(f, twist - 2, 8)), P3 = on(f, twist - 2, 8)
  // # two players side by side: fake drink vs real drink; their chip stacks
  const bigBet = on(f, bigger, 12), broke = on(f, faster, 30)
  return (
    <g>
      <TallStage id="dka" f={f} />
      <Sky id="dka" top={NAVY0} bottom={NAVY1} />
      <g opacity={P1}>
        <path d="M500 480 V1240" stroke={CREAM} strokeWidth={4} strokeDasharray="14 12" opacity={0.3} />
        {/* # left: fake drink (water glass) — right: under one standard drink */}
        <g opacity={on(f, fake, 6)}><g transform="translate(280 760)"><path d="M-40 -100 H40 L30 40 H-30 Z" fill="#BFE6FF" opacity={0.6} stroke={CREAM} strokeWidth={4} /><text y={110} textAnchor="middle" fill={CREAM} style={{ font: '400 44px "Bebas Neue"' }}>FAKE DRINK</text></g>
          <Stack x={280} y={1080} n={2} col={CHIPS[1]} s={1.1} /><text x={280} y={1150} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>SMALL BETS</text></g>
        <g opacity={on(f, drank, 6)}><Cocktail x={720} y={850} s={0.6} f={f} /><g opacity={on(f, standard, 6)}><text x={720} y={890} textAnchor="middle" fill={PINK} style={{ font: '400 44px "Bebas Neue"' }}>{'< 1 DRINK'}</text></g>
          <g opacity={on(f, bigger, 6)}><Stack x={720} y={1080} n={lerp(2, 7, bigBet) * (1 - broke)} col={CHIPS[0]} s={1.1} /><text x={720} y={1150} textAnchor="middle" fill={PINK} style={{ font: '400 40px "Bebas Neue"' }}>{f >= faster + 20 ? 'BROKE FASTER' : 'BIGGER BETS'}</text></g></g>
        <g opacity={on(f, experiment, 6) * (1 - on(f, drank - 3, 5))}><Label x={CX} y={760} text="ONE EXPERIMENT" size={70} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, big, 6)} transform={`translate(${CX} 1220) scale(${pop(f, big)})`}><rect x={-230} y={-40} width={460} height={80} rx={40} fill={GOLD} /><text y={18} textAnchor="middle" fill={NAVY1} style={{ font: '400 50px "Bebas Neue"' }}>SMALL DRINK, BIG EFFECT</text></g>
      </g>
      {/* # P2: kept playing while losing; more drink, more spend */}
      <g opacity={P2}>
        <g opacity={on(f, kept, 6)} transform={`translate(${CX} 640)`}>
          <path d="M-300 -40 Q-150 40 0 60 Q150 80 300 160" stroke={RED} strokeWidth={10} fill="none" />
          <text x={300} y={220} textAnchor="end" fill={RED} style={{ font: '400 46px "Bebas Neue"' }}>LOSING…</text>
          <g transform={`translate(${lerp(-300, 300, on(f, longer, 40))} 0)`}><circle cy={lerp(-40, 160, on(f, longer, 40))} r={22} fill={PINK} /></g>
          <g opacity={on(f, losing, 6)}><text x={-300} y={220} fill={CREAM} style={{ font: '400 46px "Bebas Neue"' }}>…STILL PLAYING</text></g>
        </g>
        <g opacity={on(f, research, 6)}>
          {[1, 2, 3, 4].map((k) => <g key={k} opacity={on(f, drank16 + k * 3, 4)}><Cocktail x={180 + k * 150} y={1110} s={0.25 + 0.06 * k} f={f} /><rect x={150 + k * 150} y={1200 - k * 40} width={60} height={k * 40} fill={GOLD} /></g>)}
          <g opacity={on(f, spent, 6)}><Label x={CX + 80} y={960} text="MORE DRINKS → MORE SPENT" size={50} font="Bebas Neue" color={GOLD} /></g>
        </g>
      </g>
      {/* # P3: honest twist — one slot study disagrees; the edge keeps working anyway */}
      <g opacity={P3}>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, agrees, 6)} transform={`translate(${280 + k * 220} 680)`}><rect x={-80} y={-100} width={160} height={200} rx={10} fill={CREAM} />{[0, 1, 2, 3].map((r) => <rect key={r} x={-55} y={-70 + r * 34} width={110} height={10} fill={NAVY1} opacity={0.3} />)}<g transform="translate(0 70)">{k === 2 && f >= slot ? <path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke={RED} strokeWidth={12} strokeLinecap="round" /> : <path d="M-24 0 l16 18 l32 -36" stroke="#2FB58E" strokeWidth={12} fill="none" strokeLinecap="round" />}</g></g>)}
        <g opacity={on(f, change, 6) * (1 - on(f, matters, 6))}><Label x={CX + 100} y={880} text="ONE SLOT STUDY: NO CHANGE" size={50} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, drink19, 6) * (1 - on(f, seated, 6))}><Cocktail x={CX + 120} y={1080} s={0.6} f={f} /></g>
        <g opacity={on(f, seated, 6)}><Prop id="hourglass" x={CX + 120} y={950} size={120} f={f} /></g>
        <g opacity={on(f, working, 6)}><Wheel x={CX + 120} y={1130} s={0.45} f={f} /><Label x={CX + 120} y={1250} text="THE EDGE KEEPS WORKING" size={44} font="Bebas Neue" color={GOLD} /></g>
        <Person f={f} who="investorF" beats={[[twist, 'think', 'thinking'], [slot, 'shrug', 'neutral'], [matters, 'explain', 'smug']]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[second, 'TRICK 2: THE ALCOHOL', PINK, 110], [experiment, 'ONE EXPERIMENT', CREAM, 130], [bigger, 'BIGGER BETS', PINK, 140], [faster, 'LOST IT ALL FASTER', RED, 120], [another, 'ANOTHER STUDY', CREAM, 130], [kept, 'KEPT PLAYING WHILE LOSING', PINK, 92], [twist, 'THE TWIST', GOLD, 150], [agrees, 'NOT EVERY STUDY AGREES', CREAM, 100], [matters, 'IT HARDLY MATTERS', GOLD, 120]]} />
      <Vignette id="dka" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) PAYOFF + CTA (s20–s21, cta)
const DkEnd: React.FC<PieceProps> = ({ f, c }) => {
  const free = c('s20:free'), remember = c('s20:remember'), running = c('s20:running'), background = c('s20:background')
  const never = c('s21:never'), pay = c('s21:pay'), bet = c('s21:bet'), time = c('s21:time'), stay = c('s21:stay')
  const cta = c('cta'), next = c('cta:next'), casinos = c('cta:casinos'), chips = c('cta:chips'), cash = c('cta:cash'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const flip = on(f, pay, 8)
  return (
    <g>
      <TallStage id="dkz" f={f} />
      <g opacity={A}>
        <Sky id="dkz" top={NAVY0} bottom={NAVY1} />
        <Table />
        <Cocktail x={CX + 120} y={960} s={1} f={f} sand={on(f, running, 8)} />
        <g opacity={on(f, running, 6)}><Wheel x={820} y={560} s={0.4} f={f} /><Label x={820} y={680} text="STILL RUNNING" size={40} font="Bebas Neue" color={GOLD} /></g>
        <Tag x={CX + 140} y={560} t={flip > 0.5 ? 'PAID' : 'FREE'} col={flip > 0.5 ? PINK : GOLD} rot={-6} s={1 + 0.15 * Math.sin(Math.PI * flip)} />
        <g opacity={on(f, bet, 6)}>{Array.from({ length: 6 }, (_, k) => <g key={k} opacity={on(f, bet + k * 3, 3)}><Chip x={560 + k * 50} y={1120 - (k % 2) * 10} col={CHIPS[k % 5]} /></g>)}<Label x={CX + 140} y={1220} text="ONE BET AT A TIME" size={52} font="Bebas Neue" color={CREAM} /></g>
        <Person f={f} who="buyer" beats={[[free, 'idle', 'smiling'], [remember, 'think', 'thinking'], [pay, 'shock', 'shocked'], [stay, 'explain', 'smug']]} x={160} y={1270} s={0.85} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a cashier window — real banknotes turn into colourful chips */}
        <Sky id="dkz2" top="#2A0F45" bottom="#0E0518" />
        <g opacity={on(f, casinos, 6)} transform="translate(640 560)"><rect x={-200} y={-50} width={400} height={100} rx={12} fill={GOLD} /><text y={20} textAnchor="middle" fill={NAVY1} style={{ font: '400 56px "Bebas Neue"' }}>CASHIER</text></g>
        <g opacity={on(f, cash - 6, 6)} transform="translate(640 760)">
          {[0, 1, 2].map((k) => <g key={k} transform={`translate(${-120 + k * 20} ${-40 + k * 20}) rotate(${-8 + k * 6})`} opacity={1 - on(f, cash + 4, 10)}><rect x={-110} y={-50} width={220} height={100} rx={8} fill="#7FB59A" stroke={CREAM} strokeWidth={4} /><text y={18} textAnchor="middle" fill={NAVY1} style={{ font: '400 50px "Bebas Neue"' }}>$100</text></g>)}
          {[0, 1, 2, 3, 4].map((k) => <g key={k} opacity={on(f, cash + 4 + k * 2, 4)}><Chip x={-160 + k * 80} y={120} col={CHIPS[k]} s={1.4} /></g>)}
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [chips, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={180} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[free, 'NEXT FREE DRINK…', GOLD, 130], [remember, 'REMEMBER THE EDGE', CREAM, 120], [never, 'NEVER REALLY FREE', PINK, 130], [next, 'NEXT VIDEO', CREAM, 120], [chips, 'CHIPS, NOT CASH', GOLD, 130]]} />
      <Vignette id="dkz" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const CASINODRINKS = [
  makePiece('dk-hook', 'Short hook (r100/r110): an emerald roulette table at night; a waiter\'s arm slides a glowing pink cocktail on a silver tray next to your chips (A FREE DRINK, a gold FREE tag, NICE, RIGHT?); on "longer" a gold hourglass appears inside the glass with a flash (THE DRINK IS A TIMER)', {
    canvas: 'tall', mood: 'dark', Component: DkHook,
    beats: [...beat('s1', ['', 'casino', 'waiter', 'free', 'drink', 'nice']), ...beat('s2', ['', 'away', 'free']), ...beat('s3', ['', 'cheapest', 'keep', 'playing', 'longer']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:waiter', 'swish', 0.4], ['s1:free', 'ding', 0.35], ['s3:longer', 'impact', 0.45], ['s4:secret', 'chime', 0.4]] }),
  makePiece('dk-edge', 'Short: a spinning roulette wheel (HOUSE EDGE ≈ 5%, INVISIBLE, ALWAYS ON); a $1,000 stack of chips and one gold chip slides to the house (HOUSE KEEPS ≈ $53); an hourglass and two bars — 1 HOUR vs 5 HOURS, ×5; a rewards card ✓ HOW MUCH YOU BET ✓ HOW LONG YOU PLAY ✗ NOT IF YOU WIN; the cocktail arrives at your seat (NO NEED TO GET UP)', {
    canvas: 'tall', mood: 'dark', Component: DkEdge,
    beats: [...beat('s5', ['', 'know', 'makes', 'money']), ...beat('s6', ['', 'game', 'edge', 'house', 'see', 'always']), ...beat('s7', ['', 'american', 'roulette', '5', 'every']), ...beat('s8', ['', 'total', '1000', 'night', 'keep', '53']), ...beat('s9', ['', 'bet', 'time', 'longer', 'adds']), ...beat('s9b', ['', 'one', 'works', 'five', 'times', 'long']), ...beat('s10', ['', 'reward', 'much', 'long', 'win']), ...beat('s11', ['', 'drinks', 'seat', 'never', 'walk', 'game'])],
    sfx: [['s6:edge', 'pop', 0.35], ['s7:5', 'thud', 0.4], ['s8:keep', 'cash', 0.4], ['s9:time', 'tick', 0.35], ['s9b:times', 'thud', 0.4], ['s10:win', 'pop', 0.35], ['s11:never', 'ding', 0.35]] }),
  makePiece('dk-alcohol', 'Short: TRICK 2 — split screen: a FAKE DRINK with SMALL BETS vs a < 1 DRINK cocktail whose chip stack grows (BIGGER BETS) and then vanishes (BROKE FASTER), SMALL DRINK, BIG EFFECT; a falling losing line with a dot that keeps going (…STILL PLAYING); four cocktails with growing spend bars (MORE DRINKS → MORE SPENT); THE TWIST — three studies, one crossed (ONE SLOT STUDY: NO CHANGE), an hourglass and a small wheel (THE EDGE KEEPS WORKING)', {
    canvas: 'tall', mood: 'dark', Component: DkAlcohol,
    beats: [...beat('s12', ['', 'first', 'second', 'alcohol']), ...beat('s13', ['', 'experiment', 'drank', 'slightly', 'standard', 'game']), ...beat('s14', ['', 'fake', 'bigger', 'lost', 'faster']), ...beat('s14b', ['', 'small', 'big']), ...beat('s15', ['', 'another', 'kept', 'longer', 'losing']), ...beat('s16', ['', 'research', 'drank', 'spent']), ...beat('s17', ['', 'twist', 'agrees']), ...beat('s18', ['', 'slot', 'change', 'drinking']), ...beat('s19', ['', 'matters', 'drink', 'seated', 'edge', 'working'])],
    sfx: [['s12:second', 'chime', 0.35], ['s14:bigger', 'pop', 0.35], ['s14:faster', 'thud', 0.4], ['s15:losing', 'thud', 0.35], ['s16:spent', 'cash', 0.35], ['s17:twist', 'chime', 0.4], ['s19:working', 'tick', 0.3]] }),
  makePiece('dk-end', 'Short payoff + CTA: the cocktail on the felt with an hourglass inside and a small wheel STILL RUNNING; the gold FREE tag flips to a pink PAID tag, chips drop one by one (ONE BET AT A TIME, NEVER REALLY FREE); teaser — $100 banknotes at a cashier turn into colourful chips (CHIPS, NOT CASH)', {
    canvas: 'tall', mood: 'dark', Component: DkEnd,
    beats: [...beat('s20', ['', 'free', 'remember', 'running', 'background']), ...beat('s21', ['', 'never', 'pay', 'bet', 'time', 'stay']), ...beat('cta', ['', 'next', 'casinos', 'chips', 'cash', 'follow'])],
    sfx: [['s21:pay', 'impact', 0.4], ['s21:bet', 'pop', 0.3], ['cta:cash', 'cash', 0.4]] }),
]
