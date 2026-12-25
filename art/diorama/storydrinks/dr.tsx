// ============================================================
// STORY SHORT: "Why Casinos Give You Free Drinks" (owner script 2026-12-05, job 20261205-0337_why-casinos-give-you-free-drinks).
// "You" story: $200 into a casino night, a free drink, then another → the roulette night (win, lose, try again) →
// the house edge (5.26%, $52.63 per $1,000) → it needs you to keep playing → drinks come to your seat →
// the alcohol research (the experiment vs a placebo) → takeaway: the drink is free, the extra bets are not.
// Cast: our usual hero as YOU, cdFriend, cdWaitress, cdDealer, cdPlayerA/B. Invented casino "Golden Crown"; no real brands.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, type At } from '../story/kit'
import {
  SW, SH, INK, WINE, PLUM, GOLD, GOLD2, FELT, NEON, CYAN, RED, BLACKP, CREAM, GREEN, ORANGE, LIME, TEAL, Glow, BB,
  Chip, ChipStack, Cocktail, Tray, Slot, Chandelier, CasinoFloor, RouletteTable, Wheel, Cage, Hourglass, GambleLab, CasinoOutside, Paper,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))

const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={110} fill="#FFFFFF" stroke={RED} strokeWidth={14} /><path d="M-56 -56 L56 56 M56 -56 L-56 56" stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>
)
// # a bold badge (numbers only)
const Badge: React.FC<{ x: number; y: number; t: string; c?: string; tc?: string; s?: number; o?: number; r?: number }> = ({ x, y, t, c = GOLD, tc = INK, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-20 - t.length * 26} y={-62} width={40 + t.length * 52} height={124} rx={28} fill={c} stroke={INK} strokeWidth={7} /><text y={30} textAnchor="middle" fill={tc} style={BB(96)}>{t}</text></g>
)
// # a little "exit" door far away (green sign + arrow drawn, no word)
const ExitDoor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-70} y={-200} width={140} height={200} fill="#3A2A2E" stroke={INK} strokeWidth={5} /><rect x={-60} y={-270} width={120} height={50} rx={8} fill={GREEN} stroke={INK} strokeWidth={4} />
    <path d="M-30 -245 H20 M5 -260 L22 -245 L5 -230" stroke="#FFFFFF" strokeWidth={7} fill="none" /><circle cx={-25} cy={-245} r={8} fill="#FFFFFF" /></g>
)

// ============================================================ HOOK: $200 in, a free drink, another, generous? why? (s1–s5)
const DrHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), dollars = c('s1:dollars'), casino = c('s1:casino'), waitress = c('s1:waitress'), offers = c('s1:offers'), free1 = c('s1:free')
  const s2 = c('s2'), one = c('s2:one')
  const s3 = c('s3'), generous = c('s3:generous'), right = c('s3:right')
  const s4 = c('s4'), why = c('s4:why'), business = c('s4:business'), money = c('s4:money'), losing = c('s4:losing')
  const s5 = c('s5'), happens = c('s5:happens')
  const shot = cut(f, [[s1, 'table'], [waitress, 'offer'], [s2, 'another'], [s3, 'generous'], [s4, 'outside'], [business, 'cage'], [s5, 'enter']])

  if (shot === 'table') {
    // # $200 into a casino night: you at the roulette table, a little stack of chips, the golden floor all around
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, s1, waitress))) }}>
      <CasinoFloor id="h1" />
      <Cast who="cdPlayerA" pose={act(f, [[s1, 'idle', 'smiling']])} at={P(150, 1420, 0.85)} f={f} />
      <Cast who="hero" pose={act(f, [[s1, 'idle', 'smiling'], [dollars, 'holdUp', 'smiling']])} at={P(540, 1430, 0.95)} f={f} />
      <Cast who="cdDealer" pose={act(f, [[s1, 'present', 'smiling']])} at={P(900, 1420, 0.85)} f={f} flip />
      <RouletteTable y={1300} spin={(f - s1) / 120} ball={-(f - s1) / 60} />
      <ChipStack x={560} y={1440} n={lerp(2, 8, pop(f, dollars, 14))} c={RED} /><ChipStack x={650} y={1450} n={lerp(1, 6, pop(f, dollars + 4, 14))} c={GOLD} />
      <Sparkle x={540} y={300} t={span(f, casino, casino + 18)} />
      <Grade id="h1-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'offer') {
    // # a waitress walks over and offers you a free drink: she glides in with a gold tray, holds out a pink cocktail
    const x = lerp(1100, 760, easeInOut(span(f, waitress, offers)))
    return <Shot cam={{ x: 640, y: 1000, z: 1.12 }}>
      <CasinoFloor id="h2" />
      <Cast who="hero" pose={act(f, [[waitress, 'idle', 'smiling'], [free1, 'reachUp', 'smiling']])} at={P(440, 1430, 0.95)} f={f} />
      <Cast who="cdWaitress" pose={act(f, [[waitress, 'walkA', 'smiling', 'walkB', 12], [offers, 'present', 'smiling']])} at={P(x, 1440, 0.95)} f={f} flip />
      <Tray x={x - 20} y={1010} s={0.8} drinks={3} />
      <g opacity={pop(f, free1 - 4, 8)}><Cocktail x={lerp(x - 140, 560, pop(f, free1, 14))} y={1060} s={0.7} kind="martini" c={NEON} /><Glow id="h2-gl" x={560} y={990} r={150} c={NEON} o={0.3} /></g>
      <RouletteTable y={1300} />
      <Grade id="h2-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'another') {
    // # then another one: a second glass lands beside the first on the table rail
    return <Shot cam={{ x: 540, y: 1100, z: 1.2 }}>
      <CasinoFloor id="h3" />
      <Cast who="hero" pose={act(f, [[s2, 'holdUp', 'smiling'], [one, 'thumbsUp', 'smiling']])} at={P(420, 1430, 0.95)} f={f} />
      <Cast who="cdWaitress" pose={act(f, [[s2, 'present', 'smiling']])} at={P(800, 1440, 0.95)} f={f} flip />
      <RouletteTable y={1300} />
      <Cocktail x={560} y={1310} s={0.6} kind="martini" c={NEON} />
      <Cocktail x={640} y={lerp(1150, 1310, pop(f, one - 4, 10))} s={0.6} kind="highball" c={ORANGE} o={pop(f, s2, 6)} />
      <Grade id="h3-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'generous') {
    // # sounds generous, right?: you lean back with both drinks, grinning, gold confetti in the air
    return <Shot cam={still()}>
      <CasinoFloor id="h4" />
      {Array.from({ length: 16 }, (_, k) => <rect key={k} x={60 + (k * 67) % 960} y={lerp(-60, 1100, clamp01((f - s3 - k * 2) / 50)) + (k % 4) * 30} width={18} height={10} fill={[GOLD, NEON, CYAN][k % 3]} transform={`rotate(${k * 37})`} />)}
      <Cast who="hero" pose={act(f, [[s3, 'celebrate', 'smiling'], [right, 'shrug', 'smiling']])} at={P(540, 1800, 1.1)} f={f} />
      <Cocktail x={300} y={1240} s={0.8} kind="martini" c={NEON} /><Cocktail x={790} y={1240} s={0.8} kind="highball" c={ORANGE} />
      <Sparkle x={540} y={800} t={span(f, generous, generous + 18)} />
      <Grade id="h4-g" tint="#FFD8A0" tintO={0.06} vig={0.32} />
    </Shot>
  }
  if (shot === 'outside') {
    // # but why would a casino give you free drinks?: the casino at night from outside, you on the pavement, head tilted
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, s4, business))) }}>
      <CasinoOutside id="h5" />
      <Cast who="hero" pose={act(f, [[s4, 'think', 'thinking'], [why, 'scratchHead', 'thinking']])} at={P(540, 1780, 1.0)} f={f} />
      <g opacity={pop(f, why, 8)} transform="translate(720 1000)"><circle r={54} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={26} textAnchor="middle" fill={INK} style={BB(76)}>?</text></g>
      <Grade id="h5-g" tint="#C8A0FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'cage') {
    // # its entire business makes money from people losing: behind the cashier bars the vault fills with chips and cash
    return <Shot cam={still()}>
      <Cage id="h6" fill={lerp(0.3, 1, easeInOut(span(f, money - 4, losing + 20)))} />
      <Cast who="cdDealer" pose={act(f, [[business, 'armsCrossed', 'smug'], [losing, 'thumbsUp', 'smug']])} at={P(780, 1800, 1.0)} f={f} flip />
      <Cast who="cdPlayerB" pose={act(f, [[business, 'emptyPockets', 'worried']])} at={P(260, 1800, 0.95)} f={f} />
      <Grade id="h6-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  // # here's what happens: you stride onto the casino floor between rows of glowing slots
  return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.1, easeInOut(span(f, s5, s5 + 40))) }}>
    <CasinoFloor id="h7" />
    <Slot x={90} y={1500} s={1.1} c={RED} /><Slot x={990} y={1500} s={1.1} c={TEAL} />
    <Cast who="hero" pose={act(f, [[s5, 'walkA', 'smiling', 'walkB', 12], [happens + 10, 'explain', 'smiling']])} at={P(540, 1800, 1.05)} f={f} />
    <Grade id="h7-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ NIGHT: sit, bet $20 on red, win, again, lose, again; hundreds placed; what it wants (s6–s8)
const DrNight: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), roulette = c('s6:roulette'), bet = c('s6:bet'), twenty = c('s6:twenty'), red = c('s6:red'), win = c('s6:win'), bet2 = c('s6:bet#2'), lose = c('s6:lose'), tryA = c('s6:try')
  const s7 = c('s7'), realize = c('s7:realize'), hundreds = c('s7:hundreds'), bets = c('s7:bets')
  const s8 = c('s8'), exactly = c('s8:exactly'), wants = c('s8:wants')
  const shot = cut(f, [[s6, 'sit'], [bet, 'bet'], [red + 12, 'win'], [c('s6:again'), 'again'], [lose, 'lose'], [tryA, 'try'], [s7, 'pile'], [s8, 'wants']])

  if (shot === 'sit') {
    // # you sit at the roulette table: wide on the busy table, players either side, the dealer at the wheel
    return <Shot cam={still()}>
      <CasinoFloor id="n1" />
      <Cast who="cdPlayerA" pose={act(f, [[s6, 'idle', 'smiling']])} at={P(140, 1420, 0.85)} f={f} />
      <Cast who="hero" pose={act(f, [[s6, 'walkA', 'smiling', 'walkB', 12], [roulette, 'idle', 'smiling']])} at={P(lerp(420, 520, easeInOut(span(f, s6, roulette))), 1430, 0.95)} f={f} />
      <Cast who="cdPlayerB" pose={act(f, [[s6, 'idle', 'thinking']])} at={P(720, 1420, 0.85)} f={f} flip />
      <Cast who="cdDealer" pose={act(f, [[s6, 'present', 'smiling']])} at={P(940, 1410, 0.85)} f={f} flip />
      <RouletteTable y={1300} spin={(f - s6) / 140} />
      <Grade id="n1-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'bet') {
    // # you bet $20 on red: close over the felt, your hand slides a red chip onto the RED box, the red boxes glow
    const t = easeInOut(span(f, twenty - 4, red))
    return <Shot cam={{ x: 600, y: 1500, z: 1.5 }}>
      <CasinoFloor id="n2" slots={false} />
      <RouletteTable y={1300} hiRed={pop(f, red, 10)} />
      <Chip x={lerp(380, 520, t)} y={lerp(1760, 1630, t)} s={1.2} c={RED} />
      <Badge x={520} y={1260} t="$20" c={RED} tc="#FFFFFF" s={0.8} o={pop(f, twenty, 8)} />
      <Grade id="n2-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'win') {
    // # you win: the wheel slows, the ball drops into a red pocket, your chip doubles, you punch the air
    const sp = easeOut(span(f, red + 12, win + 6))
    return <Shot cam={still()}>
      <CasinoFloor id="n3" />
      <g transform="translate(540 820)"><Wheel s={1.4} spin={sp * 2} ball={sp * -3 + 0.07} land={f > win ? 1 : undefined} /></g>
      <Cast who="hero" pose={act(f, [[win, 'celebrate', 'smiling']])} at={P(540, 1840, 0.95)} f={f} />
      <ChipStack x={250} y={1500} n={lerp(1, 2, pop(f, win + 4, 8))} c={RED} s={1.2} />
      <Sparkle x={540} y={820} t={span(f, win, win + 18)} />
      <Grade id="n3-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'again') {
    // # bet again: you push both chips back onto red, eyes glued to the wheel
    return <Shot cam={{ x: 540, y: 1200, z: 1.15 }}>
      <CasinoFloor id="n4" />
      <Cast who="hero" pose={act(f, [[bet2, 'point', 'smiling']])} at={P(460, 1430, 0.95)} f={f} />
      <Cast who="cdDealer" pose={act(f, [[bet2, 'present', 'smiling']])} at={P(900, 1410, 0.85)} f={f} flip />
      <RouletteTable y={1300} spin={(f - bet2) / 40} ball={-(f - bet2) / 20} hiRed={1} />
      <ChipStack x={lerp(560, 480, pop(f, bet2, 14))} y={lerp(1450, 1620, pop(f, bet2, 14))} n={2} c={RED} />
      <Grade id="n4-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'lose') {
    // # you lose: the dealer's rake sweeps your chips away; the ball sits in black
    const t = easeInOut(span(f, lose, lose + 26))
    return <Shot cam={{ x: 540, y: 1200, z: 1.15 }}>
      <CasinoFloor id="n5" />
      <Cast who="hero" pose={act(f, [[lose, 'facepalm', 'worried']])} at={P(440, 1430, 0.95)} f={f} />
      <Cast who="cdDealer" pose={act(f, [[lose, 'point', 'neutral']])} at={P(880, 1410, 0.85)} f={f} flip />
      <RouletteTable y={1300} spin={0.3} ball={0.27} />
      <ChipStack x={lerp(480, 860, t)} y={1620} n={2} c={RED} />
      <path d={`M${lerp(560, 940, t)} 1660 l60 -10 M${lerp(560, 940, t) + 30} 1655 L${lerp(560, 940, t) + 200} 1420`} stroke="#C8A070" strokeWidth={12} strokeLinecap="round" />
      <Grade id="n5-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'try') {
    // # try again: you dig another chip out of your pocket and slap it down
    return <Shot cam={{ x: 540, y: 1100, z: 1.2 }}>
      <CasinoFloor id="n6" />
      <Cast who="hero" pose={act(f, [[tryA, 'holdUp', 'worried']])} at={P(460, 1430, 0.95)} f={f} />
      <RouletteTable y={1300} spin={(f - tryA) / 40} />
      <Chip x={lerp(520, 540, pop(f, tryA + 8, 10))} y={lerp(1000, 1620, pop(f, tryA + 8, 10))} s={1.2} c={GOLD} />
      <Grade id="n6-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'pile') {
    // # before you realize it, hundreds of dollars in bets: a time-lapse of chips flowing onto the felt into tall towers
    const n = easeOut(span(f, s7, bets + 6))
    return <Shot cam={{ x: 540, y: 1200, z: lerp(1.25, 1.05, n) }}>
      <CasinoFloor id="n7" />
      <Cast who="hero" pose={act(f, [[s7, 'point', 'worried'], [hundreds, 'shock', 'shocked']])} at={P(540, 1430, 0.95)} f={f} />
      <RouletteTable y={1300} spin={(f - s7) / 30} />
      {[[380, RED], [470, GOLD], [560, '#2B8FE0'], [650, RED], [740, GREEN], [830, GOLD]].map(([x, col], k) => <ChipStack key={k} x={x as number} y={1560 + (k % 2) * 60} n={lerp(0, 10 + k * 2, clamp01(n * 1.4 - k * 0.08))} c={col as string} s={0.9} />)}
      <Badge x={820} y={1060} t="$400" c={RED} tc="#FFFFFF" s={0.8} o={pop(f, hundreds, 10)} />
      <Grade id="n7-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # that's exactly what the casino wants: high on the balcony the casino manager watches the floor, smiling, a gold crown pin
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, s8, wants + 20))) }}>
    <CasinoFloor id="n8" />
    <rect x={0} y={1180} width={SW} height={40} fill={GOLD} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={20 + k * 92} y={1220} width={14} height={160} fill={GOLD2} stroke={INK} strokeWidth={3} />)}
    <rect x={0} y={1380} width={SW} height={30} fill={GOLD} stroke={INK} strokeWidth={5} />
    <Cast who="cdDealer" pose={act(f, [[s8, 'armsCrossed', 'smug'], [exactly, 'thumbsUp', 'smug']])} at={P(540, 1250, 0.9)} f={f} />
    <rect x={0} y={1410} width={SW} height={510} fill="#5A1428" />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><ellipse cx={100 + k * 180} cy={1660} rx={80} ry={30} fill={FELT} stroke={INK} strokeWidth={4} /><ChipStack x={100 + k * 180} y={1650} n={3 + k % 3} s={0.5} c={[RED, GOLD][k % 2]} /></g>)}
    <Grade id="n8-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
  </Shot>
}

// ============================================================ EDGE: the house edge, 5.26%, $52.63, keep playing, drinks to your seat (s9–s15)
const DrEdge: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), mathematical = c('s9:mathematical'), advantage = c('s9:advantage'), house9 = c('s9:house')
  const s10 = c('s10'), american = c('s10:american'), edge10 = c('s10:edge'), five = c('s10:five'), percent = c('s10:percent')
  const s11 = c('s11'), thousand = c('s11:thousand'), wagered = c('s11:wagered'), expects = c('s11:expects'), fifty = c('s11:fifty'), time11 = c('s11:time')
  const s12 = c('s12'), important = c('s12:important')
  const s13 = c('s13'), lose13 = c('s13:lose'), big = c('s13:big'), needs13 = c('s13:needs'), playing = c('s13:playing')
  const s14 = c('s14'), stay14 = c('s14:stay'), bets14 = c('s14:bets'), house14 = c('s14:house'), favor = c('s14:favor')
  const s15 = c('s15'), straight = c('s15:straight'), seat = c('s15:seat'), never = c('s15:never'), interrupt = c('s15:interrupt')
  const shot = cut(f, [[s9, 'scale'], [s10, 'wheel'], [s11, 'thousand'], [expects, 'slice'], [s12, 'lean'], [s13, 'bigloss'], [needs13, 'keep'], [s14, 'hourglass'], [house14, 'vault'], [s15, 'seat'], [never, 'glued']])

  if (shot === 'scale') {
    // # every game has a mathematical advantage built in for the house: a gold balance tilts — your chips light, the crown heavy
    const tilt = lerp(0, 14, easeInOut(span(f, mathematical - 4, house9 + 6)))
    return <Shot cam={still()}>
      <CasinoFloor id="e1" />
      <g transform="translate(540 1050)"><path d="M0 0 V-480 M-120 60 H120" stroke={GOLD2} strokeWidth={22} strokeLinecap="round" /><rect x={-80} y={0} width={160} height={60} rx={10} fill={GOLD2} stroke={INK} strokeWidth={5} />
        <g transform={`translate(0 -480) rotate(${tilt})`}><path d="M-340 0 H340" stroke={GOLD} strokeWidth={18} strokeLinecap="round" /><circle r={26} fill={GOLD} stroke={INK} strokeWidth={5} />
          {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 320} 0) rotate(${-tilt})`}><path d="M0 0 L-90 160 M0 0 L90 160" stroke={INK} strokeWidth={4} /><path d="M-120 160 Q0 220 120 160 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
            {sd < 0 ? <ChipStack x={0} y={160} n={3} s={0.8} c={RED} /> : <path d="M-60 150 L-40 90 L-15 125 L0 70 L15 125 L40 90 L60 150 Z" fill={GOLD} stroke={INK} strokeWidth={5} />}</g>)}</g></g>
      <Cast who="hero" pose={act(f, [[s9, 'think', 'thinking'], [advantage, 'shrug', 'worried']])} at={P(180, 1840, 0.85)} f={f} />
      <Grade id="e1-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'wheel') {
    // # on American roulette that edge is 5.26%: the big wheel, its two green pockets (0 and 00) ring up, the 5.26% badge drops
    return <Shot cam={still()}>
      <CasinoFloor id="e2" slots={false} />
      <g transform="translate(540 900)"><Wheel s={1.65} spin={(f - s10) / 300} ball={0.6} greens={pop(f, edge10 - 4, 12)} /></g>
      <Badge x={540} y={1360} t="5.26%" c={GOLD} s={1.0} o={pop(f, five - 2, 10)} r={-3} />
      <Sparkle x={540} y={1360} t={span(f, percent, percent + 18)} />
      <Grade id="e2-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'thousand') {
    // # for every $1,000 wagered: ten towers of chips line up on the felt
    return <Shot cam={{ x: 540, y: 1100, z: 1.05 }}>
      <CasinoFloor id="e3" slots={false} />
      <rect x={60} y={900} width={960} height={500} rx={60} fill={FELT} stroke={GOLD2} strokeWidth={14} />
      {Array.from({ length: 10 }, (_, k) => <ChipStack key={k} x={150 + (k % 5) * 195} y={1140 + Math.floor(k / 5) * 200} n={lerp(0, 9, pop(f, thousand - 6 + k * 2, 8))} c={[RED, GOLD, '#2B8FE0', GREEN, BLACKP][k % 5]} s={0.95} />)}
      <Badge x={540} y={720} t="$1,000" c={CREAM} s={0.9} o={pop(f, thousand, 10)} />
      <Sparkle x={540} y={720} t={span(f, wagered, wagered + 18)} />
      <Grade id="e3-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'slice') {
    // # the casino expects to keep about $52.63 over time: the dealer's rake pulls a thin slice off the towers into the house tray
    const t = easeInOut(span(f, fifty - 6, time11))
    return <Shot cam={{ x: 540, y: 1100, z: 1.05 }}>
      <CasinoFloor id="e4" slots={false} />
      <rect x={60} y={900} width={960} height={500} rx={60} fill={FELT} stroke={GOLD2} strokeWidth={14} />
      {Array.from({ length: 10 }, (_, k) => <ChipStack key={k} x={150 + (k % 5) * 195} y={1140 + Math.floor(k / 5) * 200} n={k === 9 ? lerp(9, 4, t) : 9} c={[RED, GOLD, '#2B8FE0', GREEN, BLACKP][k % 5]} s={0.95} />)}
      <ChipStack x={lerp(930, 940, t)} y={lerp(1340, 820, t)} n={5} s={0.95} c={BLACKP} />
      <Badge x={540} y={720} t="$52.63" c={RED} tc="#FFFFFF" s={0.9} o={pop(f, fifty, 10)} />
      <Cast who="cdDealer" pose={act(f, [[expects, 'point', 'smug']])} at={P(880, 1840, 0.85)} f={f} flip />
      <Grade id="e4-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'lean') {
    // # but here's the important part: you lean in across the table, finger up
    return <Shot cam={{ x: 540, y: 1100, z: 1.2 }}>
      <CasinoFloor id="e5" />
      <Cast who="hero" pose={act(f, [[s12, 'think', 'thinking'], [important, 'pointUp', 'smiling']])} at={P(540, 1430, 1.0)} f={f} />
      <RouletteTable y={1300} />
      <Grade id="e5-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'bigloss') {
    // # the casino doesn't need you to lose big: a single giant all-in bet appears, then a red X crosses it out
    return <Shot cam={still()}>
      <CasinoFloor id="e6" />
      <ChipStack x={540} y={1300} n={lerp(0, 40, pop(f, lose13 - 6, 14))} c={GOLD} s={1.2} />
      <Cross x={540} y={900} s={1.1} o={pop(f, big + 4, 8)} />
      <Cast who="cdDealer" pose={act(f, [[s13, 'shrug', 'smiling']])} at={P(880, 1840, 0.9)} f={f} flip />
      <Grade id="e6-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'keep') {
    // # it needs you to keep playing: you, a steady trickle of small chips going onto the table, round after round
    return <Shot cam={{ x: 540, y: 1150, z: 1.1 }}>
      <CasinoFloor id="e7" />
      <Cast who="hero" pose={act(f, [[needs13, 'point', 'smiling', 'idle', 16]])} at={P(460, 1430, 0.95)} f={f} />
      <RouletteTable y={1300} spin={(f - needs13) / 30} ball={-(f - needs13) / 15} />
      {Array.from({ length: 6 }, (_, k) => { const t = clamp01((f - needs13 - k * 6) / 12); return <Chip key={k} x={lerp(520, 400 + k * 110, t)} y={lerp(1450, 1560 + (k % 2) * 60, t)} s={0.8} c={[RED, GOLD][k % 2]} o={t > 0 ? 1 : 0} /> })}
      <Sparkle x={700} y={1560} t={span(f, playing, playing + 16)} />
      <Grade id="e7-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'hourglass') {
    // # the longer you stay, the more bets you make: a giant hourglass of gold chips runs; you shrink beside it
    return <Shot cam={still()}>
      <CasinoFloor id="e8" />
      <Hourglass x={600} y={900} s={1.1} t={easeInOut(span(f, s14 - 4, house14))} />
      <Cast who="hero" pose={act(f, [[s14, 'idle', 'neutral'], [bets14, 'nervous', 'worried']])} at={P(190, 1840, 0.9)} f={f} />
      {Array.from({ length: 8 }, (_, k) => <Chip key={k} x={880 + (k % 2) * 60} y={1260 - k * 22} s={0.7} c={[RED, GOLD][k % 2]} o={pop(f, stay14 + k * 4, 6)} />)}
      <Grade id="e8-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'vault') {
    // # the more that house edge works in its favour: the cashier vault fills higher and higher
    return <Shot cam={{ x: 540, y: 900, z: 1.04 }}>
      <Cage id="e9" fill={lerp(0.4, 1, easeInOut(span(f, house14, favor + 14)))} />
      <Cast who="cdDealer" pose={act(f, [[house14, 'armsCrossed', 'smug'], [favor, 'thumbsUp', 'smug']])} at={P(800, 1800, 1.0)} f={f} flip />
      <Grade id="e9-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'seat') {
    // # drinks come straight to your seat: the waitress weaves through the crowd and sets a glass at your elbow
    const x = lerp(1100, 760, easeInOut(span(f, s15, seat)))
    return <Shot cam={{ x: 600, y: 1050, z: 1.1 }}>
      <CasinoFloor id="e10" />
      <Cast who="hero" pose={act(f, [[s15, 'point', 'smiling']])} at={P(400, 1430, 0.95)} f={f} />
      <Cast who="cdWaitress" pose={act(f, [[s15, 'walkA', 'smiling', 'walkB', 12], [seat, 'present', 'smiling']])} at={P(x, 1440, 0.95)} f={f} flip />
      <Tray x={x - 20} y={1010} s={0.8} />
      <RouletteTable y={1300} />
      <Cocktail x={560} y={1310} s={0.6} kind="flute" c={GOLD} o={pop(f, seat, 8)} />
      <Sparkle x={560} y={1220} t={span(f, straight, straight + 16)} c={NEON} />
      <Grade id="e10-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # you never have to leave the table: the exit sign is far away down the hall; you stay glued, drink in hand
  return <Shot cam={still()}>
    <CasinoFloor id="e11" />
    <ExitDoor x={960} y={1000} s={0.6} />
    {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={lerp(560, 920, k / 5)} cy={1180 - k * 30} rx={24} ry={10} fill={GOLD} opacity={0.5} />)}
    <Cross x={820} y={860} s={0.6} o={pop(f, interrupt - 4, 8)} />
    <Cast who="hero" pose={act(f, [[never, 'holdUp', 'smiling']])} at={P(400, 1430, 0.95)} f={f} />
    <RouletteTable y={1300} spin={(f - never) / 40} />
    <Cocktail x={560} y={1310} s={0.6} kind="flute" c={GOLD} />
    <Grade id="e11-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ ALCOHOL: another reason, the experiment, more research, the business logic (s16–s22)
const DrAlcohol: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), reason16 = c('s16:reason'), matter = c('s16:matter')
  const s17 = c('s17'), change = c('s17:change'), gamble17 = c('s17:gamble')
  const s18 = c('s18'), experiment = c('s18:experiment'), drank = c('s18:drank'), standard = c('s18:standard'), bigger = c('s18:bigger'), lost = c('s18:lost'), faster = c('s18:faster'), given = c('s18:got'), placebo = c('s18:alcohol')
  const s19 = c('s19'), research = c('s19:research'), gamble19 = c('s19:gamble'), longer19 = c('s19:longer'), even = c('s19:even'), losing19 = c('s19:losing')
  const s20 = c('s20'), agrees = c('s20:agrees'), but = c('s20:but'), logic = c('s20:logic')
  const s21 = c('s21'), need21 = c('s21:need'), reckless = c('s21:reckless')
  const s22 = c('s22'), stay22 = c('s22:stay'), longer22 = c('s22:longer'), planned = c('s22:planned')
  const shot = cut(f, [[s16, 'glass'], [s17, 'change'], [s18, 'lab'], [drank, 'drinker'], [bigger, 'bets'], [lost, 'faster'], [given, 'placebo'], [s19, 'papers'], [even, 'losing'], [s20, 'doubt'], [but, 'logic'], [s21, 'calm'], [s22, 'longer']])

  if (shot === 'glass') {
    // # there's another reason those drinks matter: a slow push-in on the glowing cocktail on the felt, chips blurred behind
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.12, easeInOut(span(f, s16, s17))) }}>
      <CasinoFloor id="a1" />
      <rect x={0} y={1100} width={SW} height={820} fill={FELT} />{Array.from({ length: 5 }, (_, k) => <ChipStack key={k} x={140 + k * 200} y={1240} n={4 + k} s={0.8} c={[RED, GOLD, '#2B8FE0'][k % 3]} />)}
      <rect x={0} y={1100} width={SW} height={24} fill={GOLD2} stroke={INK} strokeWidth={4} />
      <Glow id="a1-gl" x={540} y={1100} r={360} c={NEON} o={0.35 + 0.2 * pop(f, matter, 10)} />
      <Cocktail x={540} y={1500} s={2.2} kind="martini" c={NEON} />
      <Sparkle x={540} y={1000} t={span(f, reason16, reason16 + 18)} c={NEON} />
      <Grade id="a1-g" tint="#FFD8A0" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'change') {
    // # alcohol can change how you gamble: you sip, and the chips in your hand swirl in a woozy spiral
    return <Shot cam={{ x: 540, y: 1100, z: 1.15 }}>
      <CasinoFloor id="a2" />
      <Cast who="hero" pose={act(f, [[s17, 'holdUp', 'smiling'], [change, 'shrug', 'thinking']])} at={P(500, 1430, 0.95)} f={f} />
      <RouletteTable y={1300} />
      {Array.from({ length: 7 }, (_, k) => { const a = k * 0.9 + (f - change) * 0.06, r = 60 + k * 18; return <Chip key={k} x={720 + Math.cos(a) * r} y={980 + Math.sin(a) * r * 0.6} s={0.6} c={[RED, GOLD, CYAN][k % 3]} o={pop(f, change - 4 + k, 6)} /> })}
      <Cocktail x={300} y={1310} s={0.6} kind="martini" c={NEON} />
      <Sparkle x={720} y={980} t={span(f, gamble17, gamble17 + 16)} c={NEON} />
      <Grade id="a2-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'lab') {
    // # in one experiment: a research lab with a mock bar, two booths running a roulette game, a scientist with a clipboard
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.05, easeInOut(span(f, s18, drank))) }}>
      <GambleLab id="a3" />
      <Cast who="cdFriend" pose={act(f, [[s18, 'read', 'thinking'], [experiment, 'present', 'smiling']])} at={P(540, 1800, 1.0)} f={f} />
      <Grade id="a3-g" tint="#E2F0FF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'drinker') {
    // # people who drank slightly less than one standard drink: booth A, a player with one small glass beside the laptop
    return <Shot cam={{ x: 300, y: 1150, z: 1.35 }}>
      <GambleLab id="a4" />
      <Cast who="cdPlayerA" pose={act(f, [[drank, 'holdUp', 'smiling']])} at={P(270, 1330, 0.9)} f={f} />
      <g opacity={pop(f, standard - 6, 10)}><Cocktail x={430} y={1140} s={0.55} kind="highball" c={ORANGE} /></g>
      <Grade id="a4-g" tint="#E2F0FF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'bets') {
    // # made bigger bets: on the laptop screen the bet chips grow fatter, the stack shoots up
    return <Shot cam={{ x: 300, y: 1150, z: 1.35 }}>
      <GambleLab id="a5" />
      <Cast who="cdPlayerA" pose={act(f, [[bigger, 'point', 'smiling']])} at={P(150, 1330, 0.9)} f={f} />
      <Cocktail x={430} y={1140} s={0.55} kind="highball" c={ORANGE} />
      <ChipStack x={330} y={1130} n={lerp(2, 9, pop(f, bigger, 14))} s={0.7} c={RED} />
      <Grade id="a5-g" tint="#E2F0FF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'faster') {
    // # and lost their money faster: the wall chart, the red line (drinkers) plunging faster than the teal one
    const t = easeInOut(span(f, lost - 4, faster + 14))
    return <Shot cam={{ x: 760, y: 720, z: 1.25 }}>
      <GambleLab id="a6" />
      <g transform="translate(800 470)"><rect x={-200} y={-210} width={400} height={420} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-170 170 H180 M-170 170 V-180" stroke={INK} strokeWidth={5} />
        <path d="M-160 -150 L-80 -100 L0 -20 L80 60 L160 150" stroke={RED} strokeWidth={12} fill="none" strokeDasharray="520" strokeDashoffset={520 * (1 - t)} strokeLinecap="round" />
        <path d="M-160 -150 L-80 -130 L0 -100 L80 -70 L160 -40" stroke={TEAL} strokeWidth={12} fill="none" strokeDasharray="360" strokeDashoffset={360 * (1 - t)} strokeLinecap="round" />
        <Cocktail x={180} y={180} s={0.35} kind="highball" c={ORANGE} /></g>
      <Grade id="a6-g" tint="#E2F0FF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'placebo') {
    // # than people given a placebo: booth B, a player with a lookalike drink with nothing in it, a steady stack
    return <Shot cam={{ x: 800, y: 1150, z: 1.35 }}>
      <GambleLab id="a7" />
      <Cast who="cdPlayerB" pose={act(f, [[given, 'holdUp', 'neutral'], [placebo, 'thumbsUp', 'smiling']])} at={P(940, 1330, 0.9)} f={f} flip />
      <g opacity={pop(f, placebo - 6, 10)}><Cocktail x={660} y={1140} s={0.55} kind="highball" c="#DFF4FF" /></g>
      <ChipStack x={760} y={1130} n={5} s={0.7} c={TEAL} />
      <Grade id="a7-g" tint="#E2F0FF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'papers') {
    // # other research found alcohol can make people gamble longer: papers fan out on the lab desk, an hourglass beside them
    return <Shot cam={still()}>
      <GambleLab id="a8" />
      {[[300, -8], [540, 0], [780, 8]].map(([x, r], k) => <Paper key={k} x={x} y={1200} s={0.9} r={r} kind="up" o={pop(f, research - 6 + k * 5, 10)} />)}
      <Hourglass x={540} y={760} s={0.5} t={easeInOut(span(f, gamble19, even))} />
      <Cast who="cdFriend" pose={act(f, [[s19, 'read', 'thinking'], [longer19, 'point', 'smiling']])} at={P(140, 1840, 0.85)} f={f} />
      <Grade id="a8-g" tint="#E2F0FF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'losing') {
    // # even when they're losing: back at the casino, a player's chip stack shrinks, yet he keeps reaching for more, drink in hand
    return <Shot cam={{ x: 540, y: 1150, z: 1.15 }}>
      <CasinoFloor id="a9" />
      <Cast who="cdPlayerB" pose={act(f, [[even, 'point', 'worried']])} at={P(500, 1430, 0.95)} f={f} />
      <RouletteTable y={1300} spin={(f - even) / 40} />
      <ChipStack x={640} y={1600} n={lerp(8, 1, easeInOut(span(f, even, losing19 + 18)))} c={GOLD} />
      <Cocktail x={330} y={1310} s={0.6} kind="highball" c={ORANGE} />
      <Grade id="a9-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'doubt') {
    // # not every study agrees: one paper with a question mark, the scientist shrugging
    return <Shot cam={still()}>
      <GambleLab id="a10" />
      <Paper x={300} y={1180} s={0.85} r={-6} kind="up" /><Paper x={780} y={1180} s={0.85} r={6} kind="flat" o={pop(f, s20, 8)} /><Paper x={540} y={1150} s={1.0} kind="q" o={pop(f, agrees - 4, 10)} />
      <Cast who="cdFriend" pose={act(f, [[s20, 'shrug', 'thinking']])} at={P(140, 1840, 0.85)} f={f} />
      <Grade id="a10-g" tint="#E2F0FF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'logic') {
    // # but the business logic is simple: the manager in the cage points at a simple loop — drink → time → bets
    return <Shot cam={still()}>
      <Cage id="a11" fill={0.8} />
      <g opacity={pop(f, logic - 4, 10)}><rect x={150} y={420} width={780} height={300} rx={30} fill={CREAM} stroke={INK} strokeWidth={7} />
        <Cocktail x={280} y={640} s={0.6} kind="martini" c={NEON} /><Hourglass x={540} y={570} s={0.3} t={0.5} /><ChipStack x={800} y={640} n={6} s={0.8} c={RED} />
        <path d="M360 560 H440 M640 560 H720" stroke={INK} strokeWidth={10} /><path d="M430 540 L455 560 L430 580 M710 540 L735 560 L710 580" stroke={INK} strokeWidth={10} fill="none" /></g>
      <Cast who="cdDealer" pose={act(f, [[but, 'present', 'smug']])} at={P(540, 1800, 1.0)} f={f} />
      <Grade id="a11-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'calm') {
    // # the casino doesn't need the drink to make you reckless: no wild all-in (crossed) — you're calm, sipping, just betting small
    return <Shot cam={{ x: 540, y: 1100, z: 1.12 }}>
      <CasinoFloor id="a12" />
      <Cast who="hero" pose={act(f, [[s21, 'holdUp', 'smiling']])} at={P(460, 1430, 0.95)} f={f} />
      <RouletteTable y={1300} />
      <g opacity={pop(f, need21, 8)}><ChipStack x={800} y={1080} n={20} s={0.8} c={GOLD} /></g>
      <Cross x={800} y={860} s={0.7} o={pop(f, reckless, 8)} />
      <Chip x={560} y={1600} s={0.9} c={RED} /><Cocktail x={300} y={1310} s={0.6} kind="martini" c={NEON} />
      <Grade id="a12-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # it just needs you to stay a little longer than you planned: your plan (one short hourglass) vs the real night (a tall one still running)
  return <Shot cam={still()}>
    <CasinoFloor id="a13" />
    <Hourglass x={300} y={900} s={0.55} t={1} />
    <Hourglass x={720} y={820} s={0.85} t={easeInOut(span(f, stay22 - 4, planned + 10)) * 0.7} />
    <Badge x={300} y={1300} t="1h" c={CREAM} s={0.6} o={pop(f, planned - 4, 8)} />
    <Badge x={720} y={1350} t="3h" c={RED} tc="#FFFFFF" s={0.6} o={pop(f, longer22, 8)} />
    <Cast who="hero" pose={act(f, [[s22, 'think', 'thinking'], [longer22, 'nervous', 'worried']])} at={P(140, 1840, 0.85)} f={f} />
    <Grade id="a13-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ END: next time, the drink may be free, every extra bet has a price, CTA (s23–s26)
const DrEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s23 = c('s23'), waitress = c('s23:waitress'), free23 = c('s23:free'), remember = c('s23:remember')
  const s24 = c('s24'), free24 = c('s24:free')
  const s25 = c('s25'), extra = c('s25:extra'), bet25 = c('s25:bet'), after = c('s25:after'), price = c('s25:price')
  const s26 = c('s26'), strategies = c('s26:valuable')
  const shot = cut(f, [[s23, 'tray'], [remember, 'remember'], [s24, 'free'], [s25, 'price'], [s26, 'leave'], [strategies, 'wave']])

  if (shot === 'tray') {
    // # next time a waitress brings you a free drink: she arrives again, smiling, the tray glowing
    return <Shot cam={{ x: 600, y: 1050, z: 1.1 }}>
      <CasinoFloor id="z1" />
      <Cast who="hero" pose={act(f, [[s23, 'idle', 'neutral']])} at={P(400, 1430, 0.95)} f={f} />
      <Cast who="cdWaitress" pose={act(f, [[s23, 'walkA', 'smiling', 'walkB', 12], [waitress + 20, 'present', 'smiling']])} at={P(lerp(1100, 760, easeInOut(span(f, s23, waitress + 20))), 1440, 0.95)} f={f} flip />
      <Tray x={lerp(1080, 740, easeInOut(span(f, s23, waitress + 20)))} y={1010} s={0.8} />
      <Glow id="z1-gl" x={740} y={980} r={180} c={GOLD} o={0.3 * pop(f, free23, 10)} />
      <RouletteTable y={1300} />
      <Grade id="z1-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'remember') {
    // # remember: you raise a finger, the drink paused mid-air
    return <Shot cam={{ x: 480, y: 1050, z: 1.15 }}>
      <CasinoFloor id="z2" />
      <Cast who="hero" pose={act(f, [[remember, 'pointUp', 'smiling']])} at={P(420, 1430, 0.95)} f={f} />
      <RouletteTable y={1300} />
      <Cocktail x={660} y={1150} s={0.7} kind="martini" c={NEON} />
      <Grade id="z2-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'free') {
    // # the drink might be free: the cocktail under a spotlight with a gold 0 dollars tag
    return <Shot cam={still()}>
      <CasinoFloor id="z3" slots={false} />
      <path d="M440 0 L640 0 L840 1500 L240 1500 Z" fill="#FFF0C0" opacity={0.18} />
      <rect x={340} y={1300} width={400} height={300} fill={WINE} stroke={GOLD} strokeWidth={8} />
      <Cocktail x={540} y={1300} s={1.8} kind="martini" c={NEON} />
      <Badge x={800} y={760} t="$0" c={GOLD} s={0.9} o={pop(f, free24 - 4, 10)} r={8} />
      <Sparkle x={540} y={1000} t={span(f, free24, free24 + 18)} />
      <Grade id="z3-g" tint="#FFD8A0" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'price') {
    // # but every extra bet you make after it has a price: chips slide out after the glass, each one tagged red
    const n = Math.round(lerp(0, 5, easeOut(span(f, extra - 4, price))))
    return <Shot cam={still()}>
      <CasinoFloor id="z4" slots={false} />
      <rect x={0} y={1100} width={SW} height={820} fill={FELT} /><rect x={0} y={1100} width={SW} height={24} fill={GOLD2} stroke={INK} strokeWidth={4} />
      <Cocktail x={160} y={1420} s={1.0} kind="martini" c={NEON} />
      {Array.from({ length: n }, (_, k) => <g key={k}><ChipStack x={330 + k * 160} y={1400 - (k % 2) * 40} n={3 + k} s={0.9} c={[RED, GOLD][k % 2]} />
        <g transform={`translate(${330 + k * 160} ${1180 - (k % 2) * 40 - k * 12}) rotate(${(k % 2 ? 8 : -8)})`}><path d="M-50 -30 H40 L60 0 L40 30 H-50 Z" fill={RED} stroke={INK} strokeWidth={4} /><text x={-4} y={14} textAnchor="middle" fill="#FFFFFF" style={BB(38)}>-$</text></g></g>)}
      <Cast who="hero" pose={act(f, [[s25, 'think', 'thinking'], [after, 'facepalm', 'worried']])} at={P(540, 1840, 0.8)} f={f} />
      <Grade id="z4-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'leave') {
    // # CTA: you walk out of the Golden Crown into the night, chips still in your pocket, smiling
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.06, 1.0, easeInOut(span(f, s26, strategies))) }}>
      <CasinoOutside id="z5" />
      <Cast who="hero" pose={act(f, [[s26, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(500, 380, easeInOut(span(f, s26, strategies))), 1780, 1.05)} f={f} />
      <Grade id="z5-g" tint="#C8A0FF" tintO={0.05} vig={0.34} />
    </Shot>
  }
  // # wave goodbye under the casino lights
  return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
    <CasinoOutside id="z6" />
    <Cast who="hero" pose={act(f, [[strategies, 'waveA', 'smiling', 'waveB', 12]])} at={P(420, 1780, 1.1)} f={f} />
    <Chip x={640} y={1300} s={0.9} c={GOLD} />
    <Grade id="z6-g" tint="#C8A0FF" tintO={0.05} vig={0.34} />
  </Shot>
}

export const STORYDRINKS = [
  makePiece('dr-hook', 'Story Short (casino free drinks): you at a roulette table in a gold-and-plum casino with a stack of chips; a waitress gliding in with a tray offering a pink cocktail; a second glass; you celebrating with two drinks under confetti; you outside the casino at night puzzled; the cashier vault filling with chips; you striding between glowing slot machines',
    { canvas: 'tall', mood: 'light', Component: DrHook,
      beats: [...beat('s1', ['', 'hundred', 'dollars', 'casino', 'night', 'waitress', 'walks', 'offers', 'free', 'drink']), ...beat('s2', ['', 'another', 'one']), ...beat('s3', ['', 'generous', 'right']),
        ...beat('s4', ['', 'why', 'casino', 'free', 'drinks', 'entire', 'business', 'money', 'people', 'losing']), ...beat('s5', ['', 'happens'])],
      scenes: [S('s1', 'roulette night', ['casino floor', 'chandeliers', 'slots', 'roulette table', 'wheel', 'dealer', 'players', 'you', 'chips']),
        S('s1:waitress', 'free drink', ['casino floor', 'waitress', 'tray', 'cocktail', 'table', 'you']), S('s2', 'another', ['casino floor', 'table', 'two glasses', 'waitress', 'you']),
        S('s3', 'generous', ['casino floor', 'confetti', 'two drinks', 'you']), S('s4', 'outside', ['casino facade', 'crown sign', 'palms', 'fountain', 'you', 'question']),
        S('s4:business', 'vault', ['cashier cage', 'vault door', 'chips', 'cash', 'dealer', 'player']), S('s5', 'enter', ['casino floor', 'slot machines', 'you'])],
      sfx: [] }),
  makePiece('dr-night', 'Story Short (casino free drinks): you sitting down at a busy roulette table; a red $20 chip slid onto red; the wheel ball dropping into red and you celebrating; pushing chips back on red; the dealer sweeping your chips away; another chip slapped down; towers of chips piling up ($400); the manager watching from a gold balcony',
    { canvas: 'tall', mood: 'light', Component: DrNight,
      beats: [...beat('s6', ['', 'sit', 'roulette', 'table', 'bet', 'twenty', 'red', 'win', 'bet#2', 'again', 'lose', 'try', 'again#2']), ...beat('s7', ['', 'realize', 'placed', 'hundreds', 'dollars', 'bets']),
        ...beat('s8', ['', 'exactly', 'casino', 'wants'])],
      scenes: [S('s6', 'sit', ['casino floor', 'roulette table', 'dealer', 'players', 'you']), S('s6:bet', '$20 on red', ['felt', 'number grid', 'chip', 'badge']),
        S('s6:win', 'win', ['casino floor', 'wheel', 'ball', 'chips', 'you']), S('s6:bet#2', 'again', ['casino floor', 'table', 'chips', 'dealer', 'you']),
        S('s6:lose', 'lose', ['casino floor', 'table', 'rake', 'chips', 'dealer', 'you']), S('s6:try', 'try again', ['casino floor', 'table', 'chip', 'you']),
        S('s7', 'hundreds', ['casino floor', 'table', 'chip towers', 'badge', 'you']), S('s8', 'balcony', ['casino floor', 'balcony', 'manager', 'tables', 'chips'])],
      sfx: [] }),
  makePiece('dr-edge', 'Story Short (casino free drinks): a gold balance tipping toward the house crown; the big roulette wheel with its two green pockets ringed and a 5.26% badge; ten chip towers for $1,000; the rake pulling $52.63 into the house; you leaning in with a finger up; a giant all-in crossed out; small chips trickling onto the table; a giant chip hourglass; the vault filling; the waitress bringing a glass to your seat; the far-away exit and you glued to the table',
    { canvas: 'tall', mood: 'light', Component: DrEdge,
      beats: [...beat('s9', ['', 'casino', 'game', 'mathematical', 'advantage', 'built', 'house']), ...beat('s10', ['', 'american', 'roulette', 'edge', 'five', 'percent']),
        ...beat('s11', ['', 'every', 'thousand', 'wagered', 'casino', 'expects', 'keep', 'fifty', 'sixty', 'cents', 'time']), ...beat('s12', ['', 'important', 'part']),
        ...beat('s13', ['', 'casino', 'need', 'lose', 'big', 'it', 'needs', 'keep', 'playing']), ...beat('s14', ['', 'longer', 'stay', 'more', 'bets', 'make', 'house', 'edge', 'works', 'favor']),
        ...beat('s15', ['', 'drinks', 'straight', 'seat', 'never', 'leave', 'table', 'interrupt', 'game'])],
      scenes: [S('s9', 'balance', ['casino floor', 'gold balance', 'chips', 'crown', 'you']), S('s10', 'wheel', ['casino floor', 'wheel', 'green pockets', 'badge']),
        S('s11', '$1,000', ['casino floor', 'felt', 'chip towers', 'badge']), S('s11:expects', '$52.63', ['felt', 'chip towers', 'house stack', 'badge', 'dealer']),
        S('s12', 'lean in', ['casino floor', 'table', 'you']), S('s13', 'not big', ['casino floor', 'all-in stack', 'cross', 'dealer']), S('s13:needs', 'keep playing', ['casino floor', 'table', 'chips', 'you']),
        S('s14', 'hourglass', ['casino floor', 'hourglass', 'counter', 'you']), S('s14:house', 'vault', ['cashier cage', 'vault', 'chips', 'dealer']),
        S('s15', 'to your seat', ['casino floor', 'waitress', 'tray', 'table', 'glass', 'you']), S('s15:never', 'glued', ['casino floor', 'exit door', 'cross', 'table', 'glass', 'you'])],
      sfx: [] }),
  makePiece('dr-alcohol', 'Story Short (casino free drinks): a glowing cocktail on the felt; you sipping as chips swirl; a research lab with a mock bar and two booths; a player with one small drink making bigger bets; a wall chart where the drinkers lose faster; a placebo player with a steady stack; research papers and an hourglass; a player losing but still betting; papers that disagree; the manager showing drink to time to bets; a wild bet crossed out; your 1h plan vs a 3h night',
    { canvas: 'tall', mood: 'light', Component: DrAlcohol,
      beats: [...beat('s16', ['', 'another', 'reason', 'drinks', 'matter']), ...beat('s17', ['', 'change', 'gamble']),
        ...beat('s18', ['', 'experiment', 'people', 'drank', 'slightly', 'standard', 'drink', 'made', 'bigger', 'bets', 'lost', 'money', 'faster', 'got', 'drink', 'no', 'alcohol']),
        ...beat('s19', ['', 'research', 'found', 'alcohol', 'people', 'gamble', 'longer', 'even', 'losing']), ...beat('s20', ['', 'study', 'agrees', 'but', 'business', 'logic', 'simple']),
        ...beat('s21', ['', 'casino', 'need', 'drink', 'reckless']), ...beat('s22', ['', 'just', 'needs', 'stay', 'little', 'longer', 'planned'])],
      scenes: [S('s16', 'the glass', ['felt', 'chips', 'cocktail', 'glow']), S('s17', 'woozy', ['casino floor', 'table', 'swirling chips', 'cocktail', 'you']),
        S('s18', 'lab', ['lab', 'mock bar', 'booths', 'chart', 'scientist']), S('s18:drank', 'drinker', ['lab', 'booth', 'laptop', 'drink', 'player']), S('s18:bigger', 'bigger bets', ['lab', 'booth', 'chips', 'drink', 'player']),
        S('s18:lost', 'chart', ['lab', 'chart', 'two lines', 'drink']), S('s18:got', 'no-alcohol drink', ['lab', 'booth', 'placebo drink', 'chips', 'player']),
        S('s19', 'papers', ['lab', 'papers', 'hourglass', 'scientist']), S('s19:even', 'losing', ['casino floor', 'table', 'shrinking stack', 'drink', 'player']),
        S('s20', 'not all agree', ['lab', 'papers', 'question', 'scientist']), S('s20:but', 'logic', ['cashier cage', 'loop board', 'drink', 'hourglass', 'chips', 'manager']),
        S('s21', 'not reckless', ['casino floor', 'table', 'big stack', 'cross', 'drink', 'you']), S('s22', 'longer', ['casino floor', 'two hourglasses', 'badges', 'you'])],
      sfx: [] }),
  makePiece('dr-end', 'Story Short (casino free drinks): the waitress arriving again with a glowing tray; you raising a finger; the cocktail in a spotlight with a $0 tag; chip stacks sliding out after the glass each with a red price tag; you walking out of the Golden Crown into the night and waving',
    { canvas: 'tall', mood: 'light', Component: DrEnd,
      beats: [...beat('s23', ['', 'next', 'waitress', 'brings', 'free', 'drink', 'remember']), ...beat('s24', ['', 'drink', 'might', 'free']), ...beat('s25', ['', 'every', 'extra', 'bet', 'after', 'price']),
        ...beat('s26', ['', 'more', 'valuable', 'insights'])],
      scenes: [S('s23', 'tray', ['casino floor', 'waitress', 'tray', 'table', 'you']), S('s23:remember', 'remember', ['casino floor', 'table', 'cocktail', 'you']),
        S('s24', 'free drink', ['casino floor', 'spotlight', 'plinth', 'cocktail', 'badge']), S('s25', 'price', ['felt', 'cocktail', 'chip stacks', 'price tags', 'you']),
        S('s26', 'walk out', ['casino facade', 'sign', 'palms', 'you']), S('s26:valuable', 'wave', ['casino facade', 'fountain', 'chip', 'you'])],
      sfx: [] }),
]
