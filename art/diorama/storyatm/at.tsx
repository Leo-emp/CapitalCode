// ============================================================
// STORY SHORT: "Why Taking Out 20 Dollars Can Cost You 5" (2026-12-06, job 20261206-1432_why-taking-out-20-dollars-can-cost-you-5).
// 60–90 s length test + virality rules (taste/scriptwriting.md §11).
// "You" story: almost $5 to take out $20 → only part of the fee was on the screen → where did the rest come from? →
// late-night cash-only food truck → the only machine isn't your bank's → screen warns $3.22, goes to the machine's owner →
// tap yes, take $20 → next morning the bank app shows your own bank's $1.64 → never on the machine → $4.86 for $20 →
// almost a quarter gone → twice a week = $500+ a year → record high three years running → two companies paid, one told you →
// takeaway: the machine shows one fee, your bank sends you the other.
// Cast: our usual hero as YOU, atOwner (machine owner), atBanker (your bank), atCook (food truck). No drawn hands: taps are rings.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, type At } from '../story/kit'
import {
  SW, INK, GOLD, TEAL, PINK, LIME, ORANGE, BANK, RED, GREEN, CREAM, Glow, BB,
  NightStreet, FoodTruck, Atm, BankFront, Kitchen, Phone, Coin, Stack, Twenty, Taco, Jar,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
const NIGHT = { tint: '#3A2450', tintO: 0.06, vig: 0.3 }
const DAY = { tint: '#FFF0C8', tintO: 0.05, vig: 0.22 }

const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
const Badge: React.FC<{ x: number; y: number; t: string; c?: string; tc?: string; s?: number; o?: number; r?: number }> = ({ x, y, t, c = GOLD, tc = INK, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-20 - t.length * 26} y={-62} width={40 + t.length * 52} height={124} rx={28} fill={c} stroke={INK} strokeWidth={7} /><text y={30} textAnchor="middle" fill={tc} style={BB(96)}>{t}</text></g>
)
// # a tap: a ring that pops out from a point (no drawn hands)
const Tap: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}><circle cx={x} cy={y} r={lerp(20, 90, t)} fill="none" stroke="#FFFFFF" strokeWidth={10} /><circle cx={x} cy={y} r={18} fill="#FFFFFF" opacity={0.8} /></g>
)
// # coins flying from (x0,y0) to (x1,y1)
const Fly: React.FC<{ f: number; a: number; n: number; x0: number; y0: number; x1: number; y1: number; d?: number }> = ({ f, a, n, x0, y0, x1, y1, d = 16 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const t = easeInOut(clamp01((f - a - k * 3) / d)); if (t <= 0 || t >= 1) return null
    return <Coin key={k} x={lerp(x0, x1, t)} y={lerp(y0, y1, t) - Math.sin(t * Math.PI) * 120} s={0.8} /> })}</g>
)
// # a curtain half over a screen region (what the machine doesn't show)
const Qmark: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><text y={34} textAnchor="middle" fill={INK} style={BB(100)}>?</text></g>
)

// ============================================================ HOOK: almost $5 to take out $20; only part was on the screen; where did the rest come from? (s1–s3)
const AtHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), paid = c('s1:paid'), five = c('s1:five'), twenty = c('s1:twenty'), own = c('s1:own')
  const s2 = c('s2'), part = c('s2:part'), screen = c('s2:screen')
  const s3 = c('s3'), rest = c('s3:rest')
  const shot = cut(f, [[s1, 'bill'], [s2, 'screen'], [s3, 'where']])

  if (shot === 'bill') {
    // # frame 0: the $20 slides out of the machine, then almost a quarter of it is snipped off and flies away as coins
    return <Shot cam={still()}>
      <NightStreet id="h1" />
      <Atm x={300} y={1420} s={1.0} id="h1-a" screen="cash" bill={easeOut(span(f, s1 - 4, paid + 6))} />
      <Twenty x={720} y={1000} s={0.85} r={-6} o={pop(f, paid, 8)} cut={lerp(0, 0.243, easeInOut(span(f, five - 4, twenty + 4)))} />
      <Fly f={f} a={five} n={5} x0={890} y0={1000} x1={1000} y1={420} />
      <Badge x={760} y={700} t="-$4.86" c={RED} tc="#FFFFFF" s={0.62} o={pop(f, five, 8)} />
      <Cast who="hero" pose={act(f, [[s1, 'idle', 'neutral'], [five, 'shock', 'shocked'], [own, 'despair', 'worried']])} at={P(620, 1440, 0.8)} f={f} />
      <Grade id="h1-g" {...NIGHT} />
    </Shot>
  }
  if (shot === 'screen') {
    // # only part of that fee was on the screen: the machine screen shows $3.22, the rest of the fee hides behind it as a ? card
    return <Shot cam={still()}>
      <NightStreet id="h2" />
      <Atm x={540} y={1460} s={1.15} id="h2-a" screen="one" />
      <Glow id="h2-gl" x={540} y={640} r={300} c={LIME} o={0.4 * pop(f, part, 8)} />
      <Qmark x={860} y={620} s={1.1} o={pop(f, screen, 8)} />
      <Grade id="h2-g" {...NIGHT} />
    </Shot>
  }
  // # so where did the rest come from?: you, puzzled, in front of the machine; the ? floats over your head
  return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.04, easeInOut(span(f, s3, rest + 10))) }}>
    <NightStreet id="h3" />
    <Atm x={280} y={1420} s={0.85} id="h3-a" screen="one" />
    <Cast who="hero" pose={act(f, [[s3, 'think', 'thinking'], [rest, 'scratchHead', 'thinking']])} at={P(640, 1440, 0.9)} f={f} />
    <Qmark x={700} y={760} s={0.9} o={pop(f, s3, 8)} />
    <Grade id="h3-g" {...NIGHT} />
  </Shot>
}

// ============================================================ TRUCK: late night, cash-only food truck; the only machine isn't your bank's (s4–s5)
const AtTruck: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), truck = c('s4:truck'), late = c('s4:late'), cash = c('s4:cash')
  const s5 = c('s5'), only = c('s5:only'), isnt = c("s5:isn't"), bank = c("s5:bank's")
  const shot = cut(f, [[s4, 'truck'], [s5, 'machine']])

  if (shot === 'truck') {
    // # you're at a food truck late at night, and it only takes cash: the glowing truck, the cook, the cash-only board lights up; you rub your empty pockets
    return <Shot cam={still()}>
      <NightStreet id="t1" />
      <FoodTruck x={520} y={1400} s={1.0} id="t1-ft" cash={0.4 + 0.6 * pop(f, cash, 8)} />
      <Cast who="atCook" pose={act(f, [[s4, 'idle', 'smiling'], [cash, 'pointDown', 'smiling']])} at={P(420, 1180, 0.55)} f={f} />
      <Glow id="t1-cb" x={260} y={1290} r={200} c={GOLD} o={0.5 * pop(f, cash, 8)} />
      <Cast who="hero" pose={act(f, [[s4, 'walkA', 'smiling', 'walkB', 12], [late, 'idle', 'smiling'], [cash, 'emptyPockets', 'worried']])} at={P(lerp(1100, 860, easeOut(span(f, s4, late))), 1460, 0.85)} f={f} flip />
      <Grade id="t1-g" {...NIGHT} />
    </Shot>
  }
  // # the only cash machine nearby isn't your bank's: a lone orange machine on the corner; your blue bank is far away, tiny, at the end of the street
  return <Shot cam={still()}>
    <NightStreet id="t2" />
    <g opacity={pop(f, isnt, 10)}><BankFront x={870} y={1100} s={0.32} id="t2-b" /><Glow id="t2-bg" x={870} y={1000} r={160} c="#BFE0FF" o={0.4} /></g>
    <g opacity={pop(f, bank, 8)} transform="translate(870 760)"><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-26 0 L-8 22 L28 -20" fill="none" stroke={BANK} strokeWidth={10} strokeLinecap="round" /></g>
    <Atm x={360} y={1420} s={0.95} id="t2-a" screen="menu" lit={0.4 + 0.6 * pop(f, only, 8)} />
    <Cast who="hero" pose={act(f, [[s5, 'point', 'neutral'], [isnt, 'shrug', 'worried']])} at={P(680, 1460, 0.82)} f={f} />
    <Grade id="t2-g" {...NIGHT} />
  </Shot>
}

// ============================================================ FEE: $3.22 warning; it goes to the machine's owner; you tap yes and take $20 (s6–s8)
const AtFee: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), warns = c('s6:warns'), fee = c('s6:fee'), three = c('s6:three')
  const s7 = c('s7'), money = c('s7:money'), owns = c('s7:owns'), machine = c('s7:machine')
  const s8 = c('s8'), hungry = c('s8:hungry'), yes = c('s8:yes'), take = c('s8:take'), dollars = c('s8:dollars')
  const shot = cut(f, [[s6, 'warn'], [s7, 'owner'], [s8, 'yes']])

  if (shot === 'warn') {
    // # the screen warns you about a $3.22 fee: close on the machine, the screen flashes FEE $3.22 with YES / NO
    return <Shot cam={{ x: 540, y: lerp(960, 900, easeInOut(span(f, s6, fee))), z: 1 }}>
      <NightStreet id="f1" lights={false} />
      <Atm x={540} y={1700} s={1.6} id="f1-a" screen="fee" lit={1} />
      <Glow id="f1-w" x={540} y={520} r={360} c="#FFE29A" o={0.45 * pop(f, warns, 8) * (1 - pop(f, three + 20, 10))} />
      <Sparkle x={540} y={520} t={span(f, three, three + 16)} c="#FFE29A" r={260} />
      <Grade id="f1-g" {...NIGHT} />
    </Shot>
  }
  if (shot === 'owner') {
    // # that money goes to whoever owns the machine: the owner in an orange vest steps up beside it, coins hop from the screen to him
    return <Shot cam={still()}>
      <NightStreet id="f2" />
      <Atm x={400} y={1420} s={0.95} id="f2-a" screen="one" />
      <Cast who="atOwner" pose={act(f, [[s7, 'idle', 'smiling'], [owns, 'holdUp', 'smug'], [machine, 'present', 'smug']])} at={P(800, 1460, 0.85)} f={f} flip o={pop(f, s7, 8)} />
      <Fly f={f} a={money} n={4} x0={400} y0={720} x1={790} y1={1000} />
      <Stack x={880} y={1440} n={lerp(0, 5, pop(f, owns, 14))} s={1.3} />
      <Grade id="f2-g" {...NIGHT} />
    </Shot>
  }
  // # you're hungry, so you tap yes and take your $20: tap ring on YES, the bill slides out, you walk off with a taco
  return <Shot cam={still()}>
    <NightStreet id="f3" />
    <Atm x={360} y={1420} s={0.95} id="f3-a" screen={f < take ? 'fee' : 'cash'} pick={pop(f, yes, 6)} bill={easeOut(span(f, take, dollars + 8))} />
    <Tap x={360 - 66 * 0.95} y={1420 - 650 * 0.95} t={span(f, yes, yes + 14)} />
    <Cast who="hero" pose={act(f, [[s8, 'nervous', 'worried'], [hungry, 'nervous', 'worried'], [yes, 'idle', 'neutral'], [dollars, 'thumbsUp', 'smiling']])} at={P(720, 1460, 0.85)} f={f} />
    <Taco x={830} y={1000} s={0.9} o={pop(f, dollars, 8)} />
    <Grade id="f3-g" {...NIGHT} />
  </Shot>
}

// ============================================================ BANK: next morning, the bank app; your own bank charged $1.64; the machine never showed it (s9–s11)
const AtBank: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), later = c('s9:later'), check = c('s9:check'), account = c('s9:account')
  const s10 = c('s10'), own = c('s10:own'), charged = c('s10:charged'), sixtyfour = c('s10:sixtyfour'), outside = c('s10:outside'), network = c('s10:network')
  const s11 = c('s11'), never = c('s11:never'), amount = c('s11:amount')
  const shot = cut(f, [[s9, 'kitchen'], [s10, 'phone'], [outside, 'banker'], [s11, 'never']])

  if (shot === 'kitchen') {
    // # later, you check your bank account: a sunny kitchen next morning, you with your coffee, the phone lighting up on the counter
    return <Shot cam={still()}>
      <Kitchen id="b1" />
      <Phone x={760} y={790} s={0.42} id="b1-p" r1={pop(f, check, 8)} r2={pop(f, account, 8)} r3={0} />
      <Glow id="b1-pg" x={760} y={790} r={260} c="#BFE0FF" o={0.5 * pop(f, check, 8)} />
      <Cast who="hero" pose={act(f, [[s9, 'idle', 'smiling'], [check, 'lookFar', 'neutral']])} at={P(380, 1500, 0.95)} f={f} />
      <Grade id="b1-g" {...DAY} />
    </Shot>
  }
  if (shot === 'phone') {
    // # your own bank charged you too, about $1.64: the phone fills the frame, a third line slides in, red, -$1.64
    return <Shot cam={still()}>
      <Kitchen id="b2" />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFFFFF" opacity={0.3} />
      <Phone x={540} y={900} s={1.25} id="b2-p" r3={pop(f, charged, 10)} hl={pop(f, sixtyfour, 8)} />
      <Sparkle x={780} y={1060} t={span(f, sixtyfour, sixtyfour + 16)} c={RED} r={200} />
      <Grade id="b2-g" {...DAY} />
    </Shot>
  }
  if (shot === 'banker') {
    // # for using a machine outside its network: your bank's banker by the blue branch pockets the $1.64
    return <Shot cam={still()}>
      <Kitchen id="b3" />
      <rect x={0} y={0} width={SW} height={1920} fill="#EAF4FF" opacity={0.6} />
      <BankFront x={540} y={1360} s={1.05} id="b3-b" />
      <Cast who="atBanker" pose={act(f, [[outside, 'holdUp', 'smug'], [network, 'present', 'smug']])} at={P(800, 1460, 0.85)} f={f} flip />
      <Stack x={250} y={1440} n={lerp(0, 4, pop(f, outside, 12))} s={1.4} />
      <Badge x={250} y={1180} t="$1.64" c="#FFFFFF" tc={RED} s={0.6} o={pop(f, outside, 8)} />
      <Grade id="b3-g" {...DAY} />
    </Shot>
  }
  // # the machine never showed you that amount: back at night, the machine screen shows only $3.22; a dotted empty box where $1.64 should be
  return <Shot cam={still()}>
    <NightStreet id="b4" lights={false} />
    <Atm x={460} y={1700} s={1.5} id="b4-a" screen="one" />
    <g opacity={pop(f, never, 8)}><rect x={760} y={400} width={260} height={150} rx={20} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="22 16" /><text x={890} y={500} textAnchor="middle" fill={RED} style={BB(64)}>$1.64</text>
      <path d="M770 545 L1010 405" stroke={RED} strokeWidth={10} strokeLinecap="round" /></g>
    <Glow id="b4-r" x={890} y={475} r={200} c={RED} o={0.3 * pop(f, amount, 8)} />
    <Grade id="b4-g" {...NIGHT} />
  </Shot>
}

// ============================================================ SUM: $4.86 for $20; almost a quarter; twice a week = $500+ a year; record high 3 years (s12–s16)
const AtSum: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), add = c('s12:add'), four = c('s12:four'), eightysix = c('s12:eightysix')
  const s13 = c('s13'), twenty13 = c('s13:twenty')
  const s14 = c('s14'), quarter = c('s14:quarter'), gone = c('s14:gone')
  const s15 = c('s15'), twice = c('s15:twice'), week = c('s15:week'), five = c('s15:five'), year = c('s15:year')
  const s16 = c('s16'), climbing = c('s16:climbing'), record = c('s16:record'), three = c('s16:three'), row = c('s16:row')
  const shot = cut(f, [[s12, 'add'], [s13, 'quarter'], [s15, 'jar'], [s16, 'climb']])

  if (shot === 'add') {
    // # add them up, and you paid $4.86: the owner's $3.22 pile and the banker's $1.64 pile slide together into one pile
    const m = easeInOut(span(f, add, four + 4))
    return <Shot cam={still()}>
      <Kitchen id="s1" />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFF6EC" opacity={0.55} />
      <Stack x={lerp(250, 470, m)} y={1240} n={lerp(5, 4, m)} s={1.6} />
      <Stack x={lerp(830, 610, m)} y={1240} n={lerp(4, 4, m)} s={1.6} />
      <g opacity={1 - m}><Badge x={250} y={940} t="$3.22" c={ORANGE} tc="#FFFFFF" s={0.6} /><Badge x={830} y={940} t="$1.64" c={BANK} tc="#FFFFFF" s={0.6} /></g>
      <Badge x={540} y={880} t="$4.86" c={RED} tc="#FFFFFF" s={0.85} o={pop(f, eightysix - 4, 8)} />
      <Sparkle x={540} y={1120} t={span(f, eightysix, eightysix + 16)} />
      <Cast who="hero" pose={act(f, [[s12, 'think', 'thinking'], [eightysix, 'shock', 'shocked']])} at={P(540, 1700, 0.75)} f={f} />
      <Grade id="s1-g" {...DAY} />
    </Shot>
  }
  if (shot === 'quarter') {
    // # for twenty dollars. almost a quarter of your cash, gone: the big $20, a quarter of it snipped away into the fee pile
    return <Shot cam={still()}>
      <Kitchen id="s2" />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFF6EC" opacity={0.55} />
      <Twenty x={540} y={860} s={1.6} cut={lerp(0, 0.243, easeInOut(span(f, quarter - 6, gone + 4)))} o={pop(f, s13 - 4, 8)} />
      <Glow id="s2-q" x={850} y={860} r={240} c={RED} o={0.35 * pop(f, quarter, 8)} />
      <Badge x={540} y={1180} t="ALMOST 1/4" c={RED} tc="#FFFFFF" s={0.6} o={pop(f, quarter, 8)} />
      <Cast who="hero" pose={act(f, [[s13, 'idle', 'worried'], [twenty13, 'shrug', 'worried'], [gone, 'facepalm', 'worried']])} at={P(540, 1720, 0.8)} f={f} />
      <Grade id="s2-g" {...DAY} />
    </Shot>
  }
  if (shot === 'jar') {
    // # twice a week, it adds up to more than $500 a year: a jar fills with coins as the weeks flash by, to $500+
    const g = easeInOut(span(f, week, year + 6))
    return <Shot cam={still()}>
      <Kitchen id="s3" />
      <Jar x={540} y={1260} s={1.3} fill={g} id="s3-j" />
      <g opacity={pop(f, twice, 8)}><Badge x={300} y={460} t="2× A WEEK" c={CREAM} s={0.55} /></g>
      <Badge x={540} y={640} t="$500+" c={GOLD} s={0.9} o={pop(f, five, 8)} />
      <Sparkle x={540} y={720} t={span(f, year, year + 18)} />
      <Grade id="s3-g" {...DAY} />
    </Shot>
  }
  // # these fees keep climbing, a record high three years in a row: three bars rise one after another, the last one sparkles
  const bars = [[0.72, record], [0.84, three], [1.0, row]] as const
  return <Shot cam={still()}>
    <Kitchen id="s4" />
    <rect x={0} y={0} width={SW} height={1920} fill="#FFF6EC" opacity={0.6} />
    <rect x={120} y={1280} width={840} height={16} rx={8} fill={INK} />
    {bars.map(([h, at], k) => { const t = easeOut(span(f, (k === 0 ? climbing : at) - 6, (k === 0 ? climbing : at) + 10)); const H = 640 * h * t
      return <g key={k}><rect x={200 + k * 250} y={1280 - H} width={180} height={H} rx={16} fill={k === 2 ? RED : '#FF9A8A'} stroke={INK} strokeWidth={6} />
        {k === 2 && <g opacity={pop(f, row, 8)}><path d={`M${290} ${1280 - H - 60} l0 -60 m-30 30 l30 -30 l30 30`} stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(500 0)" /></g>}</g> })}
    <Sparkle x={790} y={600} t={span(f, row, row + 18)} c={RED} r={180} />
    <Badge x={540} y={420} t="RECORD HIGH" c={RED} tc="#FFFFFF" s={0.6} o={pop(f, record, 8)} />
    <Grade id="s4-g" {...DAY} />
  </Shot>
}

// ============================================================ END: two companies paid; one told you, the other didn't; next time; the machine shows one fee, your bank the other; CTA (s17–s21)
const AtEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), two = c('s17:two'), one17 = c('s17:one')
  const s18 = c('s18'), told = c('s18:told'), didnt = c("s18:didn't")
  const s19 = c('s19'), remember = c('s19:remember')
  const s20 = c('s20'), shows = c('s20:shows'), bank = c('s20:bank'), other = c('s20:other')
  const s21 = c('s21'), valuable = c('s21:valuable')
  const shot = cut(f, [[s17, 'two'], [s18, 'told'], [s19, 'next'], [s20, 'split'], [s21, 'wave']])

  if (shot === 'two') {
    // # two companies got paid for one withdrawal: you in the middle holding one $20; the owner and the banker on each side, each with coins
    return <Shot cam={still()}>
      <NightStreet id="e1" />
      <Cast who="atOwner" pose={act(f, [[s17, 'holdUp', 'smug']])} at={P(220, 1460, 0.8)} f={f} o={pop(f, two, 8)} />
      <Cast who="atBanker" pose={act(f, [[s17, 'holdUp', 'smug']])} at={P(860, 1460, 0.8)} f={f} flip o={pop(f, two + 4, 8)} />
      <Cast who="hero" pose={act(f, [[s17, 'shrug', 'worried']])} at={P(540, 1460, 0.85)} f={f} />
      <Twenty x={540} y={760} s={0.55} o={pop(f, one17, 8)} />
      <Stack x={220} y={1480} n={5} s={1.1} o={pop(f, two, 8)} /><Stack x={860} y={1480} n={4} s={1.1} o={pop(f, two + 4, 8)} />
      <Grade id="e1-g" {...NIGHT} />
    </Shot>
  }
  if (shot === 'told') {
    // # one told you. the other didn't.: the owner holds up the glowing machine screen ($3.22); the banker turns away, coins behind his back
    return <Shot cam={still()}>
      <NightStreet id="e2" />
      <Atm x={300} y={1420} s={0.85} id="e2-a" screen="one" lit={pop(f, told, 8)} />
      <Cast who="atOwner" pose={act(f, [[s18, 'point', 'smiling']])} at={P(560, 1460, 0.75)} f={f} flip />
      <Cast who="atBanker" pose={act(f, [[s18, 'idle', 'neutral'], [didnt, 'armsCrossed', 'smug']])} at={P(860, 1460, 0.8)} f={f} flip={f < didnt} o={pop(f, didnt - 10, 8)} />
      <g opacity={pop(f, didnt, 8)}><circle cx={860} cy={760} r={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M830 760 h60" stroke={RED} strokeWidth={12} strokeLinecap="round" /></g>
      <Grade id="e2-g" {...NIGHT} />
    </Shot>
  }
  if (shot === 'next') {
    // # so next time you need cash, remember: you at the machine again, finger up
    return <Shot cam={still()}>
      <NightStreet id="e3" />
      <Atm x={320} y={1420} s={0.95} id="e3-a" screen="menu" />
      <Cast who="hero" pose={act(f, [[s19, 'idle', 'neutral'], [remember, 'pointUp', 'smiling']])} at={P(700, 1460, 0.85)} f={f} />
      <Grade id="e3-g" {...NIGHT} />
    </Shot>
  }
  if (shot === 'split') {
    // # the machine shows you one fee. your bank sends you the other.: left the night machine screen ($3.22), right the morning phone (-$1.64)
    return <Shot cam={still()}>
      <NightStreet id="e4" lights={false} />
      <g opacity={pop(f, bank - 6, 10)}><rect x={540} y={0} width={540} height={1920} fill="#FFE2C8" /><circle cx={900} cy={320} r={56} fill="#FFF2B0" /></g>
      <Atm x={280} y={1520} s={0.95} id="e4-a" screen="one" lit={pop(f, shows, 8)} />
      <g opacity={pop(f, bank, 10)}><Phone x={810} y={900} s={0.6} id="e4-p" hl={pop(f, other, 8)} /></g>
      <rect x={532} y={0} width={16} height={1920} fill={INK} opacity={pop(f, bank - 6, 10)} />
      <Grade id="e4-g" tint="#FFF0E0" tintO={0.04} vig={0.24} />
    </Shot>
  }
  // # follow for more valuable insights: you by the food truck with your taco, waving
  return <Shot cam={still()}>
    <NightStreet id="e5" />
    <FoodTruck x={460} y={1400} s={0.85} id="e5-ft" />
    <Cast who="hero" pose={act(f, [[s21, 'hold', 'smiling'], [valuable, 'waveA', 'smiling', 'waveB', 14]])} at={P(820, 1460, 0.85)} f={f} />
    <Taco x={740} y={1080} s={0.7} />
    <Grade id="e5-g" {...NIGHT} />
  </Shot>
}

export const STORYATM = [
  makePiece('at-hook', 'Story Short (ATM fees): a $20 sliding out of a glowing cash machine on a night street, then almost a quarter of it snipped off and flying away as coins (-$4.86); the machine screen showing only $3.22 with a ? card beside it; you puzzled under a ?',
    { canvas: 'tall', mood: 'light', Component: AtHook,
      beats: [...beat('s1', ['', 'paid', 'five', 'twenty', 'own']), ...beat('s2', ['', 'part', 'screen']), ...beat('s3', ['', 'rest'])],
      scenes: [S('s1', 'bill', ['night street', 'string lights', 'cash machine', '$20 bill', 'coins', 'badge', 'you']), S('s2', 'one fee', ['night street', 'cash machine', 'screen', 'question card']),
        S('s3', 'where', ['night street', 'cash machine', 'you', 'question'])],
      sfx: [] }),
  makePiece('at-truck', 'Story Short (ATM fees): a glowing teal food truck at night with a cash-only board lighting up, the cook pointing at it, you checking empty pockets; a lone orange cash machine on the corner while your blue bank sits tiny at the end of the street',
    { canvas: 'tall', mood: 'light', Component: AtTruck,
      beats: [...beat('s4', ['', 'truck', 'late', 'cash']), ...beat('s5', ['', 'only', "isn't", "bank's"])],
      scenes: [S('s4', 'food truck', ['night street', 'food truck', 'cash-only board', 'cook', 'you']), S('s5', 'lone machine', ['night street', 'cash machine', 'far bank', 'tick', 'you'])],
      sfx: [] }),
  makePiece('at-fee', 'Story Short (ATM fees): close on the machine screen flashing FEE $3.22 with YES / NO; the machine owner in an orange vest catching the coins; a tap ring on YES, the $20 sliding out and you with a taco',
    { canvas: 'tall', mood: 'light', Component: AtFee,
      beats: [...beat('s6', ['', 'warns', 'fee', 'three']), ...beat('s7', ['', 'money', 'owns', 'machine']), ...beat('s8', ['', 'hungry', 'yes', 'take', 'dollars'])],
      scenes: [S('s6', 'warning', ['night street', 'cash machine close', 'fee screen', 'yes/no']), S('s7', 'owner', ['night street', 'cash machine', 'owner', 'coins', 'stack']),
        S('s8', 'yes', ['night street', 'cash machine', 'tap ring', '$20 bill', 'you', 'taco'])],
      sfx: [] }),
  makePiece('at-bank', 'Story Short (ATM fees): a sunny kitchen next morning, you and your phone lighting up; the phone filling the frame as a red -$1.64 line slides in; your bank\'s banker by the blue branch pocketing $1.64; the night machine screen with an empty dotted box where $1.64 should be',
    { canvas: 'tall', mood: 'light', Component: AtBank,
      beats: [...beat('s9', ['', 'later', 'check', 'account']), ...beat('s10', ['', 'own', 'charged', 'sixtyfour', 'outside', 'network']), ...beat('s11', ['', 'never', 'amount'])],
      scenes: [S('s9', 'kitchen', ['kitchen', 'window', 'phone', 'you']), S('s10', 'statement', ['kitchen', 'phone', 'statement rows', 'red line']),
        S('s10:outside', 'banker', ['bank branch', 'banker', 'coins', 'badge']), S('s11', 'never shown', ['night street', 'cash machine', 'dotted box'])],
      sfx: [] }),
  makePiece('at-sum', 'Story Short (ATM fees): the $3.22 and $1.64 coin piles sliding into one ($4.86); a big $20 with almost a quarter snipped away; a jar filling with coins to $500+ a year; three fee bars climbing to a record high',
    { canvas: 'tall', mood: 'light', Component: AtSum,
      beats: [...beat('s12', ['', 'add', 'four', 'eightysix']), ...beat('s13', ['', 'twenty']), ...beat('s14', ['', 'quarter', 'gone']), ...beat('s15', ['', 'twice', 'week', 'five', 'year']), ...beat('s16', ['', 'climbing', 'record', 'three', 'row'])],
      scenes: [S('s12', 'add up', ['kitchen', 'two coin piles', 'badges', 'you']), S('s13', 'quarter', ['kitchen', '$20 bill', 'cut', 'badge', 'you']),
        S('s15', 'jar', ['kitchen', 'jar', 'coins', 'badges']), S('s16', 'record', ['kitchen', 'three bars', 'arrow', 'badge'])],
      sfx: [] }),
  makePiece('at-end', 'Story Short (ATM fees): you between the machine owner and your banker, each with coins; the owner pointing at the lit screen while the banker turns away; you at the machine with a finger up; split night machine / morning phone; you waving with a taco by the food truck',
    { canvas: 'tall', mood: 'light', Component: AtEnd,
      beats: [...beat('s17', ['', 'two', 'one']), ...beat('s18', ['', 'told', "didn't"]), ...beat('s19', ['', 'remember']), ...beat('s20', ['', 'shows', 'bank', 'other']), ...beat('s21', ['', 'valuable'])],
      scenes: [S('s17', 'two paid', ['night street', 'owner', 'banker', 'you', '$20', 'stacks']), S('s18', 'told', ['night street', 'cash machine', 'owner', 'banker']),
        S('s19', 'next time', ['night street', 'cash machine', 'you']), S('s20', 'split', ['night street', 'cash machine', 'morning', 'phone']), S('s21', 'wave', ['night street', 'food truck', 'you', 'taco'])],
      sfx: [] }),
]
