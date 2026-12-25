// ============================================================
// STORY SHORT — "Why Every Store Wants You to Join Its Loyalty Card" (owner script 2026-12-05,
// job 20261205-0336_why-every-store-wants-you-to-join-its-loyalty-card). "You" story: the loyalty card on your phone,
// the two coffee shops, 180 of 200 points → the star maths (5¢ per $1) → a reason not to leave (59%, 3×) →
// every scan is data → personal offers → the takeaway: don't spend more just to reach a reward.
// Cast: our usual hero as YOU, lyBarista, lyRegular (other customer), lyAnalyst (the company's data analyst).
// No real logos: the chain is a generic green star café; the sneaker store is unbranded. Shots 1.5–4 s, sets dense.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, type At } from '../story/kit'
import {
  SW, SH, INK, MINT, FOREST, FOREST2, CREAM, CARAMEL, COFFEE, STAR, CORAL, RED, GREEN, TEAL, PINK, LILAC, Glow, BB, IN, Phone,
  StarShape, Cup, Tree, Walker, CoffeeStreet, Cafe, LoyaltyApp, DataRoom, DataCard, SneakerStore, Bag, StarJar,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))

const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = STAR, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
// # a big red X
const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={110} fill="#FFFFFF" stroke={RED} strokeWidth={14} /><path d="M-56 -56 L56 56 M56 -56 L-56 56" stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>
)
// # a dollar note
const Note: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-110} y={-52} width={220} height={104} rx={10} fill="#8ED08A" stroke={INK} strokeWidth={5} /><circle r={30} fill="#B8E8B0" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" fill={INK} style={BB(44)}>$1</text></g>
)
// # a coin
const Coin: React.FC<{ x: number; y: number; s?: number; label?: string; o?: number }> = ({ x, y, s = 1, label = '5¢', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={60} fill="#C8CCD6" stroke={INK} strokeWidth={6} /><circle r={44} fill="none" stroke="#9AA4AC" strokeWidth={4} /><text y={18} textAnchor="middle" fill={INK} style={BB(50)}>{label}</text></g>
)

// ============================================================ HOOK — the card on your phone, the extra muffin, why so generous? (s1–s4)
const LyHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), loyalty = c('s1:loyalty'), phone = c('s1:phone')
  const s2 = c('s2'), bought = c('s2:bought'), something = c('s2:something'), because = c('s2:because'), free2 = c('s2:free'), reward = c('s2:reward')
  const s3 = c('s3'), wondered = c('s3:wondered'), desperate = c('s3:desperate'), stuff = c('s3:stuff')
  const s4 = c('s4'), getting = c('s4:getting'), ret = c('s4:return')
  const shot = cut(f, [[s1, 'phone'], [s2, 'muffin'], [because, 'reward'], [s3, 'wonder'], [desperate, 'freebies'], [s4, 'data']])

  if (shot === 'phone') {
    // # you on the morning street, holding up your phone: the green star loyalty card shining on the screen
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, s1, s2))) }}>
      <CoffeeStreet id="h1" />
      <Cast who="hero" pose={act(f, [[s1, 'phone', 'smiling'], [phone, 'holdUp', 'smiling']])} at={P(330, 1760, 1.1)} f={f} />
      <Phone x={720} y={980} s={0.5} r={6}><LoyaltyApp pts={180} /></Phone>
      <Sparkle x={720} y={760} t={span(f, loyalty, loyalty + 18)} />
      <Grade id="h1-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'muffin') {
    // # you bought something you didn't need: at the counter, you add a big muffin you never planned on
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <Cafe id="h2" />
      <Cast who="lyBarista" pose={act(f, [[s2, 'present', 'smiling']])} at={P(800, 1240, 0.9)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s2, 'point', 'thinking'], [something, 'holdUp', 'smiling']])} at={P(330, 1800, 1.12)} f={f} />
      <g opacity={pop(f, bought, 10)} transform={`translate(560 ${lerp(1100, 1000, pop(f, something, 10))})`}><path d="M-80 30 Q-90 -60 0 -70 Q90 -60 80 30 Z" fill="#C87A3A" stroke={INK} strokeWidth={6} /><path d="M-70 30 L-60 110 H60 L70 30 Z" fill={PINK} stroke={INK} strokeWidth={6} />{[-40, 0, 40].map((dx) => <circle key={dx} cx={dx} cy={-30} r={9} fill={COFFEE} />)}</g>
      <Grade id="h2-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'reward') {
    // # because you were close to a free reward: the app ring creeps to 190, the free-drink card glowing
    return <Shot cam={still()}>
      <Cafe id="h3" />
      <rect x={0} y={0} width={SW} height={SH} fill="#1E3A2E" opacity={0.35} />
      <Phone x={540} y={940} s={1.15} r={-2}><LoyaltyApp pts={lerp(180, 190, easeInOut(span(f, because, free2 + 6)))} glow={pop(f, reward - 4, 10)} /></Phone>
      <Sparkle x={540} y={1180} t={span(f, reward, reward + 18)} />
      <Grade id="h3-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'wonder') {
    // # ever wondered why companies…: you outside, scratching your head under the star café's banner
    return <Shot cam={{ x: 620, y: 1000, z: 1.1 }}>
      <CoffeeStreet id="h4" hiR={0.6} />
      <Cast who="hero" pose={act(f, [[s3, 'think', 'thinking'], [wondered, 'scratchHead', 'thinking']])} at={P(540, 1780, 1.05)} f={f} />
      <g opacity={pop(f, wondered, 8)} transform="translate(700 1000)"><circle r={50} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={24} textAnchor="middle" fill={INK} style={BB(70)}>?</text></g>
      <Grade id="h4-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'freebies') {
    // # so desperate to give you free stuff: the barista hands out free cups, gift boxes and stars rain down
    return <Shot cam={still()}>
      <Cafe id="h5" />
      <Cast who="lyBarista" pose={act(f, [[desperate, 'present', 'smiling'], [stuff, 'celebrate', 'smiling']])} at={P(540, 1240, 0.95)} f={f} />
      {Array.from({ length: 12 }, (_, k) => <StarShape key={k} x={80 + (k * 89) % 940} y={lerp(-100, 1300, clamp01((f - desperate - k * 3) / 40)) + (k % 3) * 40} r={24} rot={k * 30 + (f - desperate) * 4} />)}
      <Cup x={260} y={1180} s={0.8} c={FOREST2} star /><Cup x={820} y={1180} s={0.8} c={FOREST2} star />
      <g transform="translate(540 1500)"><rect x={-90} y={-80} width={180} height={140} rx={10} fill={CORAL} stroke={INK} strokeWidth={6} /><path d="M0 -80 V60 M-90 -20 H90" stroke={STAR} strokeWidth={14} /></g>
      <Cast who="hero" pose={act(f, [[desperate, 'shrug', 'thinking']])} at={P(140, 1840, 0.9)} f={f} />
      <Grade id="h5-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # what they're getting in return: behind the scenes, the analyst's wall screens light up with customer dots — your face among them
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, s4, s4 + 60))) }}>
    <DataRoom id="h6" dots={easeInOut(span(f, s4 - 4, ret + 10))} />
    <Cast who="lyAnalyst" pose={act(f, [[s4, 'idle', 'smug'], [getting, 'present', 'smug']])} at={P(540, 1780, 1.05)} f={f} />
    <Grade id="h6-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
  </Shot>
}

// ============================================================ COFFEE — the two shops, 180/200, you go back, designed to influence (s5–s10)
const LyCoffee: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), usual = c('s5:usual'), coffee = c('s5:coffee')
  const s6 = c('s6'), two = c('s6:two'), nearby = c('s6:nearby'), one = c('s6:one'), cheaper = c('s6:cheaper'), closer = c('s6:closer')
  const s7 = c('s7'), keep = c('s7:keep'), other = c('s7:other'), collected = c('s7:collected'), eighty = c('s7:eighty')
  const s8 = c('s8'), purchase = c('s8:purchase'), free8 = c('s8:free')
  const s9 = c('s9'), back = c('s9:back')
  const exactly = c('s10:exactly'), designed = c('s10:designed'), influence = c('s10:influence')
  const shot = cut(f, [[s5, 'walk'], [s6, 'two'], [one, 'compare'], [s7, 'pass'], [collected, 'points'], [s8, 'away'], [s9, 'door'], [exactly, 'loop']])

  if (shot === 'walk') {
    // # your usual coffee run: you stroll along the sunny street, keys and phone in hand
    return <Shot cam={{ x: lerp(380, 520, easeInOut(span(f, s5, s6))), y: 1050, z: 1.15 }}>
      <CoffeeStreet id="c1" />
      <Cast who="hero" pose={act(f, [[s5, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(120, 380, easeInOut(span(f, s5, s6))), 1780, 1.0)} f={f} />
      <Sparkle x={300} y={1000} t={span(f, coffee, coffee + 18)} c={CARAMEL} />
      <Grade id="c1-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'two') {
    // # two coffee shops nearby: the wide street shows both — they light up one after the other
    return <Shot cam={still()}>
      <CoffeeStreet id="c2" hiL={pop(f, two, 10)} hiR={pop(f, nearby, 10)} />
      <Cast who="hero" pose={act(f, [[s6, 'idle', 'thinking'], [two, 'point', 'thinking']])} at={P(540, 1840, 0.95)} f={f} />
      <Grade id="c2-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'compare') {
    // # one is cheaper and closer: the A-boards show $3.20 vs $4.80; footprints — 2 steps to Bean Stop, a long trail to the star café
    return <Shot cam={still()}>
      <CoffeeStreet id="c3" hiL={1} prices={pop(f, cheaper - 4, 10)} />
      {Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={540 + k * 56} cy={1600 - (k % 2) * 30} rx={18} ry={10} fill="#8A7A6A" opacity={pop(f, closer + k * 2, 6) * 0.7} />)}
      {Array.from({ length: 3 }, (_, k) => <ellipse key={`l${k}`} cx={480 - k * 56} cy={1600 - (k % 2) * 30} rx={18} ry={10} fill={GREEN} opacity={pop(f, closer, 6)} />)}
      <Cast who="hero" pose={act(f, [[one, 'point', 'thinking']])} at={P(540, 1840, 0.95)} f={f} flip />
      <Grade id="c3-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'pass') {
    // # but you keep going to the other one: you walk right past Bean Stop toward the star café
    const x = lerp(140, 760, easeInOut(span(f, keep - 4, collected)))
    return <Shot cam={still()}>
      <CoffeeStreet id="c4" hiR={pop(f, other, 10)} prices={1} />
      <Cast who="hero" pose={act(f, [[s7, 'walkA', 'smiling', 'walkB', 12]])} at={P(x, 1800, 1.0)} f={f} flip={false} />
      <Grade id="c4-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'points') {
    // # you've already collected 180 out of 200 points: close on the phone ring filling to 180
    return <Shot cam={still()}>
      <CoffeeStreet id="c5" walkers={false} />
      <rect x={0} y={0} width={SW} height={SH} fill="#FFFFFF" opacity={0.25} />
      <Phone x={540} y={960} s={1.15} r={3}><LoyaltyApp pts={lerp(0, 180, easeOut(span(f, collected - 4, eighty + 10)))} /></Phone>
      <Grade id="c5-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'away') {
    // # one purchase away from a free drink: a ghostly free cup floats just beyond your fingertips
    return <Shot cam={{ x: 540, y: 1000, z: 1.06 }}>
      <CoffeeStreet id="c6" hiR={1} prices={1} />
      <Cast who="hero" pose={act(f, [[s8, 'reachUp', 'smiling']])} at={P(420, 1800, 1.05)} f={f} />
      <g opacity={0.4 + 0.6 * pop(f, free8 - 4, 10)}><Cup x={720} y={lerp(1100, 1040, pop(f, free8, 10))} s={1.1} c={FOREST2} star steam={1} /><Glow id="c6-gl" x={720} y={960} r={200} c="#FFF0B0" o={0.5} /></g>
      <g opacity={pop(f, purchase, 8)} transform="translate(720 700)"><rect x={-110} y={-44} width={220} height={88} rx={20} fill={STAR} stroke={INK} strokeWidth={5} /><StarShape x={-60} y={0} r={26} c="#FFFFFF" /><text x={30} y={22} textAnchor="middle" fill={INK} style={BB(56)}>+1</text></g>
      <Grade id="c6-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'door') {
    // # so you go back: you push open the star café's door, the bell jingling, the barista waving
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.08, easeInOut(span(f, s9, exactly))) }}>
      <Cafe id="c7" />
      <Cast who="lyBarista" pose={act(f, [[s9, 'waveA', 'smiling', 'waveB', 12]])} at={P(780, 1240, 0.9)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s9, 'walkA', 'smiling', 'walkB', 12], [back + 10, 'idle', 'smiling']])} at={P(lerp(120, 330, easeInOut(span(f, s9, back + 10))), 1800, 1.1)} f={f} />
      <g transform="translate(120 360)"><path d="M0 -60 V0" stroke={INK} strokeWidth={4} /><path d="M-30 40 Q-30 0 0 0 Q30 0 30 40 Z" fill={STAR} stroke={INK} strokeWidth={4} transform={`rotate(${lerp(18, 0, clamp01((f - back) / 30)) * (Math.round((f - back) / 4) % 2 ? 1 : -1)})`} /></g>
      <Grade id="c7-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # exactly what the program was designed to influence: the analyst at a glass board drawing a loop — street → café → phone → street
  const loop = easeInOut(span(f, exactly - 4, influence + 10))
  return <Shot cam={still()}>
    <DataRoom id="c8" screens={false} />
    <rect x={120} y={200} width={840} height={640} rx={20} fill="#DFF4FF" opacity={0.9} stroke={INK} strokeWidth={8} />
    {[[300, 380, 'cup'], [780, 380, 'calendar'], [540, 700, 'heart']].map(([x, y, k], i) => <DataCard key={i} x={x as number} y={y as number} s={0.7} kind={k as 'cup'} o={pop(f, exactly + i * 6, 10)} />)}
    <path d="M380 380 Q540 240 700 380 M780 470 Q760 640 620 700 M460 700 Q320 640 300 470" stroke={CORAL} strokeWidth={14} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - loop)} strokeLinecap="round" />
    <Cast who="lyAnalyst" pose={act(f, [[exactly, 'point', 'smug'], [designed, 'present', 'smug']])} at={P(540, 1780, 1.05)} f={f} />
    <Grade id="c8-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
  </Shot>
}

// ============================================================ STARS — the chain's star maths, 5¢ per $1, a reason not to leave, 59%, 3× (s11–s19)
const LyStars: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), earns = c('s12:earns'), star12 = c('s12:star'), need = c('s12:need'), free12 = c('s12:free')
  const s13 = c('s13'), dollars13 = c('s13:dollars'), drink13 = c('s13:drink'), ten = c('s13:ten')
  const s14 = c('s14'), cents = c('s14:cents'), dollar14 = c('s14:dollar')
  const s15 = c('s15'), interesting = c('s15:interesting')
  const s16 = c('s16'), valuable = c('s16:valuable'), it16 = c('s16:it'), reason = c('s16:reason'), leave = c('s16:leave')
  const s17 = c('s17'), numbers = c('s17:numbers'), powerful = c('s17:powerful')
  const s18 = c('s18'), members = c('s18:members'), fifty = c('s18:fifty'), sales = c('s18:sales'), early = c('s18:early')
  const s19 = c('s19'), members19 = c('s19:members'), three = c('s19:three'), times = c('s19:times')
  const shot = cut(f, [[s11, 'chain'], [earns, 'coin'], [need, 'jar'], [s13, 'spend'], [drink13, 'drink'], [s14, 'nickel'], [s15, 'window'], [s16, 'small'], [it16, 'rope'],
    [s17, 'dash'], [s18, 'queue'], [fifty, 'share'], [early, 'year'], [s19, 'shoes'], [three, 'bags']])

  if (shot === 'chain') {
    // # take the big coffee chain: its green flagship store on a corner, star emblem glowing, customers streaming in
    return <Shot cam={{ x: 810, y: 960, z: 1.35 }}>
      <CoffeeStreet id="s1" hiR={1} />
      <Walker x={700} y={1520} s={0.8} c={CORAL} /><Walker x={920} y={1540} s={0.8} c={TEAL} flip /><Walker x={1020} y={1500} s={0.75} c={STAR} />
      <Sparkle x={810} y={620} t={span(f, s11, s11 + 18)} />
      <Grade id="s1-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'coin') {
    // # every dollar earns one star: a $1 note slides into the till and a gold star pops out
    const t = easeInOut(span(f, earns - 6, star12))
    return <Shot cam={{ x: 600, y: 1040, z: 1.25 }}>
      <Cafe id="s2" scanner={1} />
      <Note x={lerp(300, 700, t)} y={lerp(800, 960, t)} s={0.9} r={lerp(-12, 0, t)} o={1 - pop(f, star12, 6)} />
      <StarShape x={700} y={lerp(960, 760, pop(f, star12, 10))} r={lerp(10, 70, pop(f, star12, 10))} o={pop(f, star12, 6)} />
      <Sparkle x={700} y={760} t={span(f, star12, star12 + 16)} />
      <Grade id="s2-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'jar') {
    // # you need 200 stars for a free handcrafted drink: a big glass jar filling with stars toward the line; the drink waits above
    return <Shot cam={still()}>
      <Cafe id="s3" />
      <StarJar x={480} y={1500} s={1.25} fill={easeInOut(span(f, need - 4, free12 + 30))} />
      <Cast who="hero" pose={act(f, [[need, 'think', 'thinking']])} at={P(130, 1840, 0.85)} f={f} />
      <Grade id="s3-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'spend') {
    // # spending around $200: dollar notes pile up into a tall stack on the counter
    const n = Math.round(lerp(0, 16, easeOut(span(f, s13, dollars13 + 10))))
    return <Shot cam={still()}>
      <Cafe id="s4" />
      {Array.from({ length: n }, (_, k) => <Note key={k} x={540 + (k % 2 ? 12 : -12)} y={1020 - k * 34} s={1.2} r={(k % 3 - 1) * 4} />)}
      <g opacity={pop(f, dollars13, 8)} transform="translate(850 600)"><rect x={-120} y={-56} width={240} height={112} rx={20} fill={RED} stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" fill="#FFFFFF" style={BB(80)}>$200</text></g>
      <Cast who="hero" pose={act(f, [[s13, 'emptyPockets', 'worried']])} at={P(160, 1840, 0.9)} f={f} />
      <Grade id="s4-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'drink') {
    // # to earn a drink worth up to $10: one fancy handcrafted drink on a little pedestal, a $10 tag
    return <Shot cam={{ x: 540, y: 1000, z: 1.1 }}>
      <Cafe id="s5" />
      <Glow id="s5-gl" x={540} y={820} r={300} c="#FFF0B0" o={0.5} />
      <Cup x={540} y={1000} s={1.8} c={FOREST2} star steam={1} />
      <g opacity={pop(f, ten - 4, 10)} transform="translate(780 640) rotate(10)"><path d="M-110 -50 H70 L120 0 L70 50 H-110 Z" fill={GREEN} stroke={INK} strokeWidth={6} /><text x={-20} y={22} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>$10</text></g>
      <Grade id="s5-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'nickel') {
    // # roughly 5¢ back for every dollar: a $1 note goes in, a single little 5¢ coin rolls back out
    return <Shot cam={still()}>
      <Cafe id="s6" />
      <Note x={360} y={900} s={1.4} r={-6} />
      <path d="M520 900 H640" stroke={INK} strokeWidth={10} markerEnd="" /><path d="M630 870 L670 900 L630 930" stroke={INK} strokeWidth={10} fill="none" />
      <Coin x={lerp(700, 800, pop(f, cents - 4, 12))} y={900} s={lerp(0.4, 1.0, pop(f, cents - 4, 12))} o={pop(f, cents - 4, 8)} />
      <Cast who="hero" pose={act(f, [[s14, 'think', 'thinking'], [dollar14, 'shrug', 'thinking']])} at={P(540, 1840, 0.95)} f={f} />
      <Grade id="s6-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'window') {
    // # here's what's interesting: you at the café window, eyebrow raised, finger up
    return <Shot cam={{ x: 760, y: 1000, z: 1.2 }}>
      <CoffeeStreet id="s7" hiR={0.5} />
      <Cast who="hero" pose={act(f, [[s15, 'think', 'thinking'], [interesting, 'pointUp', 'smiling']])} at={P(760, 1780, 1.0)} f={f} />
      <Grade id="s7-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'small') {
    // # it doesn't need to give you a valuable reward: the free drink is just a small cup on a big plinth
    return <Shot cam={still()}>
      <Cafe id="s8" />
      <rect x={380} y={1100} width={320} height={300} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={360} y={1080} width={360} height={30} rx={8} fill={STAR} stroke={INK} strokeWidth={5} />
      <Cup x={540} y={1080} s={lerp(1.0, 0.5, pop(f, valuable, 12))} c={FOREST2} star />
      <Cast who="lyAnalyst" pose={act(f, [[s16, 'shrug', 'smug']])} at={P(880, 1820, 0.9)} f={f} flip />
      <Grade id="s8-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'rope') {
    // # a reason not to leave: a golden chain of stars links your wrist to the café door; you tug, it holds
    return <Shot cam={still()}>
      <CoffeeStreet id="s9" hiR={1} />
      <Cast who="hero" pose={act(f, [[it16, 'walkA', 'worried'], [leave, 'nervous', 'worried']])} at={P(260, 1800, 1.05)} f={f} />
      {Array.from({ length: 12 }, (_, k) => { const t = k / 11; const show = pop(f, reason - 6 + k * 1.5, 6)
        return <StarShape key={k} x={lerp(360, 760, t)} y={lerp(1340, 1180, t) + Math.sin(t * Math.PI) * 120} r={22} o={show} rot={k * 20} /> })}
      <Grade id="s9-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'dash') {
    // # the numbers show how powerful it can be: the analyst before the data wall, bars climbing
    return <Shot cam={{ x: 540, y: 960, z: 1.04 }}>
      <DataRoom id="s10" />
      <Cast who="lyAnalyst" pose={act(f, [[s17, 'present', 'smiling'], [powerful, 'pointUp', 'smiling']])} at={P(540, 1780, 1.05)} f={f} />
      <Sparkle x={460} y={700} t={span(f, numbers, numbers + 18)} />
      <Grade id="s10-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'queue') {
    // # rewards members: a morning queue at the counter — almost everyone holds up a phone with a gold star card
    return <Shot cam={still()}>
      <Cafe id="s11" />
      <Cast who="lyBarista" pose={act(f, [[s18, 'present', 'smiling']])} at={P(860, 1240, 0.85)} f={f} flip />
      {[[140, 'lyRegular'], [320, 'hero'], [500, 'lyAnalyst'], [680, 'lyRegular']].map(([x, who], k) => <g key={k}>
        <Cast who={who as string} pose={act(f, [[members - 4 + k * 3, 'phone', 'smiling']])} at={P(x as number, 1820 - (k % 2) * 30, 0.82)} f={f} />
        <g opacity={pop(f, members + k * 4, 8)}><StarShape x={(x as number) + 40} y={1150 - (k % 2) * 30} r={24} /></g></g>)}
      <Grade id="s11-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'share') {
    // # 59% of sales at its US company-run stores: a till receipt pie — 59% gold star slice sweeping round
    const t = easeInOut(span(f, fifty - 4, sales + 10)) * 0.59
    const a = -Math.PI / 2 + t * Math.PI * 2
    return <Shot cam={still()}>
      <DataRoom id="s12" screens={false} />
      <circle cx={540} cy={780} r={320} fill="#2A4A6A" stroke={INK} strokeWidth={8} />
      <path d={`M540 780 L540 460 A320 320 0 ${t > 0.5 ? 1 : 0} 1 ${540 + Math.cos(a) * 320} ${780 + Math.sin(a) * 320} Z`} fill={STAR} stroke={INK} strokeWidth={6} />
      <g opacity={pop(f, fifty + 10, 10)} transform="translate(680 700)"><StarShape x={0} y={-80} r={40} c="#FFFFFF" /><text y={30} textAnchor="middle" fill={INK} style={BB(110)}>59%</text></g>
      <Cup x={330} y={1000} s={0.7} c={FOREST2} star /><Cup x={760} y={1060} s={0.6} c={FOREST2} star />
      <Cast who="lyAnalyst" pose={act(f, [[fifty, 'point', 'smiling']])} at={P(150, 1820, 0.85)} f={f} />
      <Grade id="s12-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'year') {
    // # in early 2024: a desk calendar flips to January–March 2024 beside the pie
    return <Shot cam={{ x: 540, y: 960, z: 1.06 }}>
      <DataRoom id="s13" screens={false} />
      <circle cx={360} cy={760} r={220} fill="#2A4A6A" stroke={INK} strokeWidth={6} /><path d="M360 760 L360 540 A220 220 0 1 1 168 870 Z" fill={STAR} stroke={INK} strokeWidth={5} />
      <g transform="translate(780 780)"><rect x={-170} y={-200} width={340} height={380} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-170} y={-200} width={340} height={90} rx={16} fill={CORAL} stroke={INK} strokeWidth={7} />
        <text y={-136} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>2024</text>
        {Array.from({ length: 20 }, (_, k) => <rect key={k} x={-140 + (k % 5) * 58} y={-80 + Math.floor(k / 5) * 62} width={44} height={46} rx={6} fill={k < 8 ? STAR : '#E2E8E4'} opacity={k < 8 ? pop(f, early + k, 6) : 1} />)}</g>
      <Grade id="s13-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'shoes') {
    // # a sportswear brand reports members spend three times more: a bright sneaker store, a member browsing the wall
    return <Shot cam={still()}>
      <SneakerStore id="s14" />
      <Cast who="lyRegular" pose={act(f, [[s19, 'point', 'smiling'], [members19, 'holdUp', 'smiling']])} at={P(330, 1800, 1.0)} f={f} />
      <Cast who="hero" pose={act(f, [[s19, 'idle', 'neutral']])} at={P(780, 1800, 1.0)} f={f} flip />
      <Grade id="s14-g" tint="#FFF0E0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  // # three times more: the member walks out with three bags; the non-member with one
  return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
    <SneakerStore id="s15" />
    <Cast who="lyRegular" pose={act(f, [[three, 'celebrate', 'smiling']])} at={P(330, 1800, 1.0)} f={f} />
    {[0, 1, 2].map((k) => <Bag key={k} x={200 + k * 110} y={1840} s={0.9} c={[GREEN, CORAL, TEAL][k]} star={k === 0} r={(k - 1) * 6} />)}
    <g opacity={pop(f, three, 8)} transform="translate(330 960)"><rect x={-90} y={-60} width={180} height={120} rx={20} fill={STAR} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" fill={INK} style={BB(90)}>3×</text></g>
    <Cast who="hero" pose={act(f, [[three, 'idle', 'neutral'], [times, 'shrug', 'neutral']])} at={P(780, 1800, 1.0)} f={f} flip />
    <Bag x={880} y={1840} s={0.9} c="#E8E4DE" />
    <Grade id="s15-g" tint="#FFF0E0" tintO={0.04} vig={0.26} />
  </Shot>
}

// ============================================================ DATA — every scan tells them something, the picture of you, the offers (s20–s28)
const LyData: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), reason20 = c('s20:reason'), love = c('s20:love')
  const s21 = c('s21'), scan = c('s21:scan'), telling = c("s21:you're")
  const s22 = c('s22'), buy = c('s22:buy'), when = c('s22:when'), how = c('s22:how'), visit = c('s22:visit'), even = c('s22:even'), prefer = c('s22:prefer')
  const s23 = c('s23'), builds = c('s23:builds'), picture = c('s23:picture'), habits = c('s23:habits')
  const s24 = c('s24'), send = c('s24:send'), offers = c('s24:offers'), reminders = c('s24:reminders'), discounts = c('s24:discounts'), designed = c('s24:designed'), back24 = c('s24:back')
  const s25 = c('s25'), offer25 = c('s25:offer'), phone25 = c('s25:phone'), might = c('s25:might'), random = c('s25:random')
  const based = c('s26:based'), before = c('s26:before')
  const s27 = c('s27'), collecting = c('s27:collecting'), company27 = c('s27:company'), learning = c('s27:learning'), customer = c('s27:customer')
  const s28 = c('s28'), real = c('s28:real'), programs = c('s28:programs')
  const shot = cut(f, [[s20, 'counter'], [s21, 'scan'], [telling, 'stream'], [s22, 'what'], [how, 'often'], [even, 'prefer'], [s23, 'portrait'], [s24, 'send'], [offers, 'notifs'], [designed, 'pull'],
    [s25, 'buzz'], [might, 'match'], [s27, 'jar'], [company27, 'puzzle'], [s28, 'wall']])

  if (shot === 'counter') {
    // # another reason companies love these programs: at the counter you hold up your phone; behind the poster the analyst peeks
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <Cafe id="d1" />
      <Cast who="lyBarista" pose={act(f, [[s20, 'present', 'smiling']])} at={P(840, 1240, 0.9)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s20, 'phone', 'smiling'], [reason20, 'holdUp', 'smiling']])} at={P(360, 1800, 1.1)} f={f} />
      <g opacity={pop(f, love - 4, 10)}><circle cx={1000} cy={480} r={60} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M1000 520 Q960 490 975 465 Q990 450 1000 470 Q1010 450 1025 465 Q1040 490 1000 520 Z" fill={PINK} stroke={INK} strokeWidth={3} /></g>
      <Grade id="d1-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'scan') {
    // # every time you scan your card: close on the scanner — green beam sweeps your phone's star code, a beep ring
    return <Shot cam={{ x: 700, y: 900, z: 1.6 }}>
      <Cafe id="d2" scanner={pop(f, scan, 6)} />
      <Phone x={760} y={760} s={0.32} r={-14}><LoyaltyApp pts={190} /></Phone>
      {[0, 1, 2].map((k) => <circle key={k} cx={700} cy={960} r={lerp(30, 160, clamp01((f - scan - k * 5) / 18))} fill="none" stroke="#7AF0A0" strokeWidth={6} opacity={(1 - clamp01((f - scan - k * 5) / 18)) * (f > scan + k * 5 ? 1 : 0)} />)}
      <Grade id="d2-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'stream') {
    // # you're telling the company something: a ribbon of glowing data flows from the scanner up through the ceiling
    const t = easeInOut(span(f, telling - 4, s22))
    return <Shot cam={still()}>
      <Cafe id="d3" scanner={1} />
      <path d="M700 920 C700 700 400 600 540 300 S700 0 760 -100" stroke="#7AF0A0" strokeWidth={22} fill="none" strokeDasharray="1600" strokeDashoffset={1600 * (1 - t)} strokeLinecap="round" opacity={0.85} />
      {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={lerp(700, 560, k / 8)} cy={lerp(900, 200, k / 8)} r={12} fill={STAR} opacity={t > k / 8 ? 1 : 0} />)}
      <Cast who="hero" pose={act(f, [[telling, 'lookFar', 'thinking']])} at={P(330, 1800, 1.05)} f={f} />
      <Grade id="d3-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'what') {
    // # what you buy, when you buy it: in the data room, cards pop onto the glass — a latte card, then a clock at 8:10
    return <Shot cam={still()}>
      <DataRoom id="d4" screens={false} />
      <DataCard x={340} y={600} s={1.3} kind="cup" o={pop(f, buy - 4, 10)} r={-4} />
      <DataCard x={740} y={600} s={1.3} kind="clock" o={pop(f, when, 10)} r={4} />
      <Cast who="lyAnalyst" pose={act(f, [[s22, 'read', 'thinking'], [when, 'point', 'smiling']])} at={P(540, 1800, 1.0)} f={f} />
      <Grade id="d4-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'often') {
    // # how often you visit: a calendar card with your visit days lit up
    return <Shot cam={{ x: 540, y: 900, z: 1.1 }}>
      <DataRoom id="d5" screens={false} />
      <DataCard x={300} y={620} s={0.8} kind="cup" /><DataCard x={780} y={620} s={0.8} kind="clock" />
      <DataCard x={540} y={820} s={1.5} kind="calendar" o={pop(f, visit - 6, 10)} />
      <Grade id="d5-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'prefer') {
    // # even which products you prefer: a heart card — oat latte + the same pastry every Friday
    return <Shot cam={still()}>
      <DataRoom id="d6" screens={false} />
      <DataCard x={250} y={540} s={0.7} kind="cup" /><DataCard x={540} y={500} s={0.7} kind="clock" /><DataCard x={830} y={540} s={0.7} kind="calendar" />
      <DataCard x={400} y={900} s={1.2} kind="heart" o={pop(f, prefer - 4, 10)} r={-5} />
      <DataCard x={720} y={920} s={1.0} kind="pastry" o={pop(f, prefer + 4, 10)} r={6} />
      <Cast who="lyAnalyst" pose={act(f, [[even, 'present', 'smug']])} at={P(150, 1820, 0.85)} f={f} />
      <Grade id="d6-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'portrait') {
    // # over time it builds a picture of your habits: the cards fly together into a big portrait frame of YOU
    const t = easeInOut(span(f, builds - 6, habits))
    return <Shot cam={still()}>
      <DataRoom id="d7" screens={false} />
      <rect x={260} y={300} width={560} height={700} rx={20} fill="#0E2238" stroke={STAR} strokeWidth={10} opacity={pop(f, picture - 6, 10)} />
      {(['cup', 'clock', 'calendar', 'heart', 'pastry'] as const).map((k, i) => <DataCard key={k} x={lerp([150, 930, 150, 930, 540][i], [360, 720, 360, 720, 540][i], t)} y={lerp([300, 300, 1000, 1000, 1200][i], [420, 420, 880, 880, 650][i], t)} s={lerp(0.8, 0.55, t)} kind={k} />)}
      <g opacity={pop(f, habits - 6, 12)}><Cast who="hero" pose={act(f, [[0, 'idle', 'smiling']])} at={P(540, 1000, 0.75)} f={f} /></g>
      <Grade id="d7-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'send') {
    // # it uses that information to send you…: the analyst presses a big SEND key, paper planes launch from the screens
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <DataRoom id="d8" />
      <Cast who="lyAnalyst" pose={act(f, [[s24, 'idle', 'smug'], [send, 'point', 'smug']])} at={P(540, 1780, 1.05)} f={f} />
      {[0, 1, 2].map((k) => { const t = clamp01((f - send - k * 5) / 30); return <path key={k} d="M0 0 L80 30 L0 60 L16 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} transform={`translate(${lerp(540, 1100, t) + k * 40} ${lerp(800, 200 + k * 80, t)}) rotate(-20)`} opacity={t > 0 && t < 1 ? 1 : 0} /> })}
      <Grade id="d8-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  if (shot === 'notifs') {
    // # personalised offers, reminders and discounts: your phone lights up, three notification cards stack on the screen
    return <Shot cam={still()}>
      <CoffeeStreet id="d9" walkers={false} />
      <rect x={0} y={0} width={SW} height={SH} fill="#FFFFFF" opacity={0.25} />
      <Phone x={540} y={960} s={1.15}><LoyaltyApp pts={190} offer={pop(f, offers - 4, 10)} offerKind="oat" />
        {[[reminders, 'remind', CORAL], [discounts, 'disc', GREEN]].map(([at, key, col], k) => <g key={key as string} opacity={pop(f, (at as number) - 4, 8)} transform={`translate(280 ${520 + k * 200})`}><rect x={-250} y={-80} width={500} height={160} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-250} y={-80} width={500} height={44} rx={26} fill={col as string} />
          {k === 0 ? <g transform="translate(-160 30)"><circle r={44} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M0 0 V-28 M0 0 L20 12" stroke={CORAL} strokeWidth={6} /></g> : <text x={-150} y={50} textAnchor="middle" fill={GREEN} style={BB(70)}>2×</text>}
          <StarShape x={130} y={30} r={34} /></g>)}</Phone>
      <Grade id="d9-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'pull') {
    // # designed to bring you back: a star-chain lasso from the café pulls you back across the street
    const t = easeInOut(span(f, designed - 4, back24 + 12))
    return <Shot cam={still()}>
      <CoffeeStreet id="d10" hiR={1} />
      <Cast who="hero" pose={act(f, [[designed, 'walkA', 'shocked', 'walkB', 10]])} at={P(lerp(140, 560, t), 1800, 1.0)} f={f} />
      {Array.from({ length: 10 }, (_, k) => <StarShape key={k} x={lerp(lerp(240, 640, t), 800, k / 9)} y={lerp(1300, 1150, k / 9)} r={20} rot={k * 30} />)}
      <Grade id="d10-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'buzz') {
    // # next time an offer appears on your phone: you on the street, the phone buzzing in your hand
    return <Shot cam={{ x: 480, y: 1000, z: 1.1 }}>
      <CoffeeStreet id="d11" />
      <Cast who="hero" pose={act(f, [[s25, 'phone', 'neutral'], [phone25, 'phone', 'thinking']])} at={P(400, 1780, 1.1)} f={f} />
      <Phone x={720} y={980} s={0.48} r={8}><LoyaltyApp pts={190} offer={pop(f, offer25, 10)} offerKind="oat" /></Phone>
      {[0, 1].map((k) => <path key={k} d={`M${830 + k * 30} ${780 - k * 10} q20 30 0 60`} stroke={INK} strokeWidth={6} fill="none" opacity={pop(f, offer25 + k * 3, 6)} />)}
      <Grade id="d11-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'match') {
    // # not random — based on what you've bought before: the offer's oat latte lines up with your old receipts of oat lattes
    return <Shot cam={still()}>
      <Cafe id="d12" />
      <rect x={0} y={0} width={SW} height={SH} fill="#1E3A2E" opacity={0.3} />
      <Phone x={300} y={900} s={0.8} r={-4}><LoyaltyApp pts={190} offer={1} offerKind="oat" /></Phone>
      {[0, 1, 2].map((k) => <g key={k} opacity={pop(f, based - 6 + k * 5, 8)} transform={`translate(${760 + (k - 1) * 30} ${600 + k * 230}) rotate(${(k - 1) * 5})`}><rect x={-140} y={-100} width={280} height={200} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <Cup x={-60} y={70} s={0.5} c={CARAMEL} /><path d="M10 -40 H110 M10 0 H90 M10 40 H110" stroke="#9A9AA0" strokeWidth={8} /></g>)}
      <path d="M420 760 L600 640 M420 820 L600 870 M420 880 L600 1100" stroke={STAR} strokeWidth={8} strokeDasharray="16 10" opacity={pop(f, before - 4, 10)} />
      <Grade id="d12-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'jar') {
    // # you thought you were collecting rewards: you proudly drop stars into your jar
    return <Shot cam={still()}>
      <Cafe id="d13" />
      <StarJar x={640} y={1500} s={1.1} fill={lerp(0.6, 0.85, easeInOut(span(f, s27, company27)))} />
      <Cast who="hero" pose={act(f, [[s27, 'holdUp', 'smiling'], [collecting, 'celebrate', 'smiling']])} at={P(220, 1820, 1.0)} f={f} />
      <Grade id="d13-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'puzzle') {
    // # the company was learning how to keep you: the analyst slots the last puzzle piece into your portrait
    const t = easeInOut(span(f, learning - 4, customer + 4))
    return <Shot cam={{ x: 540, y: 900, z: 1.04 }}>
      <DataRoom id="d14" screens={false} />
      <rect x={260} y={260} width={560} height={700} rx={20} fill="#0E2238" stroke={STAR} strokeWidth={10} />
      <Cast who="hero" pose={act(f, [[0, 'idle', 'smiling']])} at={P(540, 960, 0.75)} f={f} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={260 + (k % 3) * 186} y={260 + Math.floor(k / 3) * 175} width={186} height={175} fill="none" stroke="#4A6A8A" strokeWidth={4} />)}
      <rect x={lerp(1000, 632, t)} y={lerp(1100, 785, t)} width={186} height={175} fill={STAR} opacity={0.75} stroke={INK} strokeWidth={6} />
      <Cast who="lyAnalyst" pose={act(f, [[company27, 'holdUp', 'smug'], [customer, 'thumbsUp', 'smug']])} at={P(900, 1820, 0.95)} f={f} flip />
      <Grade id="d14-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  // # the real business behind loyalty programs: the whole data wall of a million glowing customers — your portrait one small tile in it
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.15, 1.0, easeInOut(span(f, s28, programs + 20))) }}>
    <DataRoom id="d15" dots={1} />
    <rect x={480} y={330} width={110} height={130} rx={8} fill="#0E2238" stroke={STAR} strokeWidth={6} />
    <Cast who="lyAnalyst" pose={act(f, [[s28, 'armsCrossed', 'smug'], [real, 'present', 'smug']])} at={P(540, 1780, 1.0)} f={f} />
    <Grade id="d15-g" tint="#B8E8FF" tintO={0.05} vig={0.36} />
  </Shot>
}

// ============================================================ END — take the points if you'd buy anyway; don't chase the reward; CTA (s29–s33)
const LyEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s29 = c('s29'), remember = c('s29:remember')
  const s30 = c('s30'), anyway = c('s30:anyway'), points = c('s30:points')
  const s31 = c('s31'), spend = c('s31:spend'), travel = c('s31:travel'), or = c('s31:or'), worse = c('s31:worse'), close = c('s31:close')
  const s32 = c('s32'), free32 = c("s32:isn't"), makes = c('s32:makes'), spent = c('s32:spent')
  const s33 = c('s33'), strategies = c('s33:strategies')
  const shot = cut(f, [[s29, 'remember'], [s30, 'anyway'], [s31, 'nomore'], [or, 'choose'], [s32, 'freecup'], [makes, 'cost'], [s33, 'walk'], [strategies, 'wave']])

  if (shot === 'remember') {
    // # here's what to remember: you on the street, finger up, both cafés behind you
    return <Shot cam={{ x: 540, y: 1000, z: 1.06 }}>
      <CoffeeStreet id="e1" />
      <Cast who="hero" pose={act(f, [[s29, 'explain', 'smiling'], [remember, 'pointUp', 'smiling']])} at={P(540, 1800, 1.1)} f={f} />
      <Grade id="e1-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'anyway') {
    // # buying that coffee anyway? take the points: you buy your usual, scan, and a star pops up
    return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
      <Cafe id="e2" scanner={pop(f, points - 4, 6)} />
      <Cast who="lyBarista" pose={act(f, [[s30, 'present', 'smiling']])} at={P(840, 1240, 0.9)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s30, 'phone', 'smiling'], [points, 'thumbsUp', 'smiling']])} at={P(360, 1800, 1.1)} f={f} />
      <Cup x={560} y={1030} s={0.8} c={FOREST2} star steam={1} />
      <StarShape x={700} y={lerp(900, 760, pop(f, points, 10))} r={40} o={pop(f, points, 8)} />
      <Grade id="e2-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'nomore') {
    // # don't spend more or travel farther: an extra muffin on the tray — crossed; a long trail of footprints — crossed
    return <Shot cam={still()}>
      <CoffeeStreet id="e3" walkers={false} />
      <g transform="translate(300 1100)"><rect x={-150} y={-20} width={300} height={30} rx={8} fill={CARAMEL} stroke={INK} strokeWidth={5} /><path d="M-60 -10 Q-70 -100 10 -110 Q90 -100 80 -10 Z" fill="#C87A3A" stroke={INK} strokeWidth={5} /><path d="M-50 -10 L-40 40 H70 L80 -10" fill={PINK} stroke={INK} strokeWidth={5} /></g>
      <Cross x={300} y={1000} s={0.9} o={pop(f, spend, 8)} />
      {Array.from({ length: 10 }, (_, k) => <ellipse key={k} cx={560 + k * 50} cy={1560 - (k % 2) * 30} rx={16} ry={9} fill="#8A7A6A" opacity={0.7} />)}
      <Cross x={800} y={1400} s={0.8} o={pop(f, travel, 8)} />
      <Grade id="e3-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'choose') {
    // # or choose a worse deal just to reach a reward: you turn away from the dear café and step into Bean Stop
    return <Shot cam={still()}>
      <CoffeeStreet id="e4" hiL={pop(f, worse, 10)} prices={1} />
      <Cross x={810} y={900} s={0.8} o={pop(f, close - 4, 8)} />
      <Cast who="hero" pose={act(f, [[or, 'think', 'thinking'], [worse, 'walkA', 'smiling', 'walkB', 12]])} at={P(lerp(600, 300, easeInOut(span(f, worse, s32))), 1800, 1.0)} f={f} flip />
      <Grade id="e4-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'freecup') {
    // # a free drink isn't free: the free cup on its plinth — its gold FREE tag flips over to a red price
    const flip = easeInOut(span(f, free32 - 2, free32 + 12))
    return <Shot cam={{ x: 540, y: 1000, z: 1.06 }}>
      <Cafe id="e5" />
      <Glow id="e5-gl" x={540} y={820} r={300} c="#FFF0B0" o={0.45} />
      <Cup x={540} y={1020} s={1.6} c={FOREST2} star />
      <g transform={`translate(800 680) scale(${Math.abs(1 - 2 * flip)} 1)`}><rect x={-140} y={-60} width={280} height={120} rx={20} fill={flip < 0.5 ? STAR : RED} stroke={INK} strokeWidth={6} />
        <text y={26} textAnchor="middle" fill={flip < 0.5 ? INK : '#FFFFFF'} style={BB(80)}>{flip < 0.5 ? 'FREE' : '$$$'}</text></g>
      <Grade id="e5-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'cost') {
    // # if it makes you spend money you wouldn't have: a chain of extra receipts trails from the free cup, longer and longer
    const n = Math.round(lerp(0, 6, easeOut(span(f, makes, spent + 10))))
    return <Shot cam={still()}>
      <Cafe id="e6" />
      <Cup x={220} y={1000} s={1.0} c={FOREST2} star />
      {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${360 + k * 120} ${880 + (k % 2) * 60}) rotate(${(k % 2 ? 6 : -6)})`}><rect x={-50} y={-80} width={100} height={160} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-30 -40 H30 M-30 -10 H20 M-30 20 H30" stroke="#9A9AA0" strokeWidth={6} /><text y={60} textAnchor="middle" fill={RED} style={BB(32)}>${[4, 3, 5, 4, 6, 3][k]}</text></g>)}
      <Cast who="hero" pose={act(f, [[makes, 'think', 'worried'], [spent, 'facepalm', 'worried']])} at={P(540, 1840, 1.0)} f={f} />
      <Grade id="e6-g" tint="#FFF0C8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'walk') {
    // # CTA: you stroll out of Bean Stop with your cheaper coffee, sun on the street
    return <Shot cam={{ x: 420, y: 1040, z: 1.12 }}>
      <CoffeeStreet id="e7" hiL={0.6} />
      <Cast who="hero" pose={act(f, [[s33, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(250, 400, easeInOut(span(f, s33, strategies))), 1780, 1.05)} f={f} flip />
      <Grade id="e7-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
    </Shot>
  }
  // # wave: you raise your coffee and wave goodbye
  return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
    <CoffeeStreet id="e8" hiL={0.6} />
    <Cast who="hero" pose={act(f, [[strategies, 'waveA', 'smiling', 'waveB', 12]])} at={P(420, 1780, 1.1)} f={f} />
    <Cup x={600} y={1300} s={0.6} c={CORAL} steam={1} />
    <Grade id="e8-g" tint="#FFF0C8" tintO={0.05} vig={0.28} />
  </Shot>
}

export const STORYLOYALTY = [
  makePiece('ly-hook', 'Story Short (loyalty cards): you on a sunny street holding up your phone with a star loyalty card; an extra muffin at the café counter; the app ring creeping to 190 with a glowing free drink; you puzzled under the star café banner; the barista handing out free cups as stars rain down; the analyst before a wall of customer dots',
    { canvas: 'tall', mood: 'light', Component: LyHook,
      beats: [...beat('s1', ['', 'loyalty', 'phone']), ...beat('s2', ['', 'chance', 'bought', 'something', 'because', 'close', 'free', 'reward']), ...beat('s3', ['', 'wondered', 'companies', 'desperate', 'stuff']), ...beat('s4', ['', 'getting', 'return'])],
      scenes: [S('s1', 'street', ['two shopfronts', 'roofs', 'trees', 'bike', 'passers-by', 'you', 'phone']), S('s2', 'counter', ['café', 'menu boards', 'espresso machine', 'pastry case', 'barista', 'you', 'muffin']),
        S('s2:because', 'app', ['café', 'phone', 'progress ring', 'free drink card']), S('s3', 'wonder', ['street', 'star café', 'you', 'question']), S('s3:desperate', 'freebies', ['café', 'barista', 'stars', 'cups', 'gift', 'you']),
        S('s4', 'data room', ['night city', 'screens', 'customer dots', 'desks', 'analyst'])],
      sfx: [] }),
  makePiece('ly-coffee', 'Story Short (loyalty cards): you walking along the morning street; two cafés lighting up; price boards $3.20 vs $4.80 and footprints; you walking past the cheap café; the app ring filling to 180 of 200; a ghostly free cup just out of reach; you pushing open the star café door; the analyst drawing a loop on a glass board',
    { canvas: 'tall', mood: 'light', Component: LyCoffee,
      beats: [...beat('s5', ['', 'usual', 'coffee']), ...beat('s6', ['', 'two', 'nearby', 'one', 'cheaper', 'closer']), ...beat('s7', ['', 'keep', 'other', 'because', 'collected', 'eighty']), ...beat('s8', ['', 'purchase', 'free', 'drink']),
        ...beat('s9', ['', 'back']), ...beat('s10', ['', 'tiny', 'exactly', 'loyalty', 'designed', 'influence'])],
      scenes: [S('s5', 'street', ['shopfronts', 'roofs', 'tree', 'bike', 'you']), S('s6', 'two cafés', ['Bean Stop', 'star café', 'street', 'you']), S('s6:one', 'compare', ['price boards', 'footprints', 'street', 'you']),
        S('s7', 'walk past', ['street', 'cafés', 'you']), S('s7:collected', 'points', ['street', 'phone', 'ring']), S('s8', 'one away', ['street', 'free cup', '+1 badge', 'you']),
        S('s9', 'door', ['café', 'bell', 'barista', 'you']), S('s10:exactly', 'loop', ['data room', 'glass board', 'cards', 'loop', 'analyst'])],
      sfx: [] }),
  makePiece('ly-stars', 'Story Short (loyalty cards): the green star café flagship; a $1 note turning into a star; a jar filling with stars toward 200; a tall stack of $1 notes ($200); one fancy $10 drink; $1 in, 5¢ back; you raising a finger at the window; a small cup on a big plinth; a chain of stars tying you to the café; the analyst at the data wall; a queue of members with star phones; a 59% pie; a 2024 calendar; a sneaker store; a member with three bags',
    { canvas: 'tall', mood: 'light', Component: LyStars,
      beats: [...beat('s11', ['']), ...beat('s12', ['', 'dollar', 'earns', 'star', 'need', 'stars', 'free', 'drink']), ...beat('s13', ['', 'spending', 'dollars', 'earn', 'drink', 'ten']), ...beat('s14', ['', 'five', 'cents', 'dollar']),
        ...beat('s15', ['', 'interesting']), ...beat('s16', ['', 'valuable', 'reward', 'it', 'reason', 'leave']), ...beat('s17', ['', 'numbers', 'powerful']), ...beat('s18', ['', 'members', 'accounted', 'fifty', 'sales', 'stores', 'early']),
        ...beat('s19', ['', 'reported', 'members', 'three', 'times', 'non'])],
      scenes: [S('s11', 'flagship', ['star café', 'emblem', 'passers-by', 'street']), S('s12:earns', 'note to star', ['café', 'scanner', 'note', 'star']), S('s12:need', 'star jar', ['café', 'jar', 'stars', 'free cup', 'you']),
        S('s13', '$200', ['café', 'note stack', 'tag', 'you']), S('s13:drink', '$10 drink', ['café', 'drink', 'glow', 'tag']), S('s14', '5 cents', ['café', 'note', 'arrow', 'coin', 'you']), S('s15', 'window', ['street', 'café', 'you']),
        S('s16', 'small reward', ['café', 'plinth', 'cup', 'analyst']), S('s16:it', 'chain', ['street', 'star chain', 'café', 'you']), S('s17', 'data wall', ['data room', 'screens', 'analyst']),
        S('s18', 'queue', ['café', 'members', 'phones', 'stars', 'barista']), S('s18:fifty', '59%', ['data room', 'pie', 'cups', 'analyst']), S('s18:early', '2024', ['data room', 'pie', 'calendar']),
        S('s19', 'sneaker store', ['shoe wall', 'mirror', 'bench', 'till', 'member', 'you']), S('s19:three', 'bags', ['store', 'three bags', 'one bag', 'member', 'you'])],
      sfx: [] }),
  makePiece('ly-data', 'Story Short (loyalty cards): you at the counter holding up your phone; the scanner beam on the star code; a ribbon of data flowing up; data cards — latte, clock, calendar, heart, pastry; the cards flying into a portrait of you; the analyst pressing send; three notifications on your phone; a star lasso pulling you back; your phone buzzing; the offer matching old receipts; you dropping stars in a jar; the analyst slotting the last puzzle piece; the full data wall',
    { canvas: 'tall', mood: 'light', Component: LyData,
      beats: [...beat('s20', ['', 'reason', 'love']), ...beat('s21', ['', 'scan', 'card', "you're", 'company']), ...beat('s22', ['', 'buy', 'when', 'how', 'visit', 'even', 'prefer']), ...beat('s23', ['', 'builds', 'picture', 'habits']),
        ...beat('s24', ['', 'information', 'send', 'offers', 'reminders', 'discounts', 'designed', 'back']), ...beat('s25', ['', 'offer', 'phone', 'might', 'random']), ...beat('s26', ['', 'based', 'before']),
        ...beat('s27', ['', 'collecting', 'company', 'learning', 'customer']), ...beat('s28', ['', 'real', 'loyalty', 'programs'])],
      scenes: [S('s20', 'counter', ['café', 'barista', 'phone', 'heart', 'you']), S('s21', 'scanner', ['café counter', 'scanner', 'phone', 'beep rings']), S("s21:you're", 'data ribbon', ['café', 'scanner', 'ribbon', 'you']),
        S('s22', 'data cards', ['data room', 'latte card', 'clock card', 'analyst']), S('s22:how', 'calendar', ['data room', 'cards', 'calendar']), S('s22:even', 'favourites', ['data room', 'heart card', 'pastry card', 'analyst']),
        S('s23', 'portrait', ['data room', 'frame', 'cards', 'you']), S('s24', 'send', ['data room', 'screens', 'paper planes', 'analyst']), S('s24:offers', 'notifications', ['street', 'phone', 'three cards']),
        S('s24:designed', 'lasso', ['street', 'star chain', 'café', 'you']), S('s25', 'buzz', ['street', 'phone', 'offer', 'you']), S('s25:might', 'match', ['café', 'phone', 'receipts', 'lines']),
        S('s27', 'star jar', ['café', 'jar', 'stars', 'you']), S('s27:company', 'puzzle', ['data room', 'portrait', 'piece', 'analyst']), S('s28', 'data wall', ['data room', 'dots', 'portrait tile', 'analyst'])],
      sfx: [] }),
  makePiece('ly-end', 'Story Short (loyalty cards): you on the street with a finger up; buying your usual and scanning, a star popping up; an extra muffin and a long trail crossed out; you choosing Bean Stop over the dearer café; the FREE tag flipping to $$$; a chain of extra receipts from the free cup; you strolling out of Bean Stop and waving',
    { canvas: 'tall', mood: 'light', Component: LyEnd,
      beats: [...beat('s29', ['', 'remember']), ...beat('s30', ['', 'coffee', 'anyway', 'points']), ...beat('s31', ['', 'spend', 'travel', 'or', 'worse', 'close']), ...beat('s32', ['', "isn't", 'makes', 'money', 'spent']),
        ...beat('s33', ['', 'hidden', 'strategies', 'everyday'])],
      scenes: [S('s29', 'street', ['cafés', 'roofs', 'tree', 'you']), S('s30', 'usual', ['café', 'barista', 'cup', 'scanner', 'star', 'you']), S('s31', 'not more', ['street', 'tray', 'muffin', 'footprints', 'crosses']),
        S('s31:or', 'choose', ['street', 'Bean Stop', 'star café', 'cross', 'you']), S('s32', 'not free', ['café', 'cup', 'flipping tag', 'glow']), S('s32:makes', 'receipts', ['café', 'cup', 'receipts', 'you']),
        S('s33', 'walk out', ['street', 'Bean Stop', 'you']), S('s33:strategies', 'wave', ['street', 'coffee', 'you'])],
      sfx: [] }),
]
