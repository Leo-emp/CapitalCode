// ============================================================
// STORY SHORT: "Why the Tip Screen Starts at 20 Percent" (2026-12-06, job 20261206-1432_why-the-tip-screen-starts-at-20-percent).
// 60–90 s length test + virality rules (taste/scriptwriting.md §11).
// "You" story: the tip screen already decided → you and Leo take two cabs from the airport, both $20 →
// Leo's screen 15/20/25, yours 20/25/30 → both tap the middle: $4 vs $5 → 13 million NYC rides, two screen makers →
// higher buttons, tips up 10%+ → the company that made the screen picked them → too high: 50%+ more no-tips →
// takeaway: the first button is just a number someone else picked for you.
// Cast: our usual hero as YOU, plLeo (Leo), tpDriverA/B, tpMakerA/B, tpRider. Invented screen makers; no real brands.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, type At } from '../story/kit'
import { getPose, type Pose } from '../../rig/pose'
import {
  SW, INK, CORAL, PEACH, BUTTER, TAXI, CREAM, MINT, SCREEN, TEALD, RED, GREEN, BLUEA, ORANGEB, STEEL, ASPH, PLUM, Glow, BB, IN, rnd, Grad,
  Sky, Taxi, AirportCurb, CabInside, TipScreen, Meter, Coin, Bill, HotelFront, CityGrid, Workshop, Bench, TipJar,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
const HI = ['20%', '25%', '30%'], LO = ['15%', '20%', '25%']

const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = BUTTER, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={110} fill="#FFFFFF" stroke={RED} strokeWidth={14} /><path d="M-56 -56 L56 56 M56 -56 L-56 56" stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>
)
const Badge: React.FC<{ x: number; y: number; t: string; c?: string; tc?: string; s?: number; o?: number; r?: number }> = ({ x, y, t, c = BUTTER, tc = INK, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-20 - t.length * 26} y={-62} width={40 + t.length * 52} height={124} rx={28} fill={c} stroke={INK} strokeWidth={7} /><text y={30} textAnchor="middle" fill={tc} style={BB(96)}>{t}</text></g>
)
// # a finger (index pointing up-left), used to tap the screen
const Finger: React.FC<{ x: number; y: number; s?: number; o?: number; skin?: string }> = ({ x, y, s = 1, o = 1, skin = '#F0C8A4' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-30 0 Q-34 -150 -10 -170 Q14 -176 16 -150 L20 -40 Q60 -60 90 -30 Q120 10 100 90 Q80 170 0 190 Q-70 190 -80 120 Q-90 60 -30 0 Z" fill={skin} stroke={INK} strokeWidth={6} />
    <path d="M-4 -150 Q2 -164 8 -150" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />
    <rect x={-60} y={180} width={150} height={200} rx={30} fill="#3A7BE0" stroke={INK} strokeWidth={6} />
  </g>
)
// # seated versions of acting poses (legs stay seated, arms act) for everyone inside a cab
const SIT = getPose('sit')
const sitP = (name: string): Pose => ({ ...getPose(name), rl: SIT.rl, ll: SIT.ll } as Pose)
const SP = { scratch: sitP('scratchHead'), point: sitP('point'), shock: sitP('shock'), nervous: sitP('nervous'), shrug: sitP('shrug'), push: sitP('push'), pointUp: sitP('pointUp') }
// # a tap: rings spreading from where the button was pressed (no drawn hand)
const Tap: React.FC<{ x: number; y: number; t: number; c?: string }> = ({ x, y, t, c = '#FFFFFF' }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{[0, 1, 2].map((k) => <circle key={k} cx={x} cy={y} r={lerp(30, 150 + k * 50, t)} fill="none" stroke={c} strokeWidth={10 - k * 3} />)}</g>
)
// # one big tip button (drawn tile)
const Btn: React.FC<{ x: number; y: number; t: string; s?: number; o?: number; lit?: boolean }> = ({ x, y, t, s = 1, o = 1, lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-88} y={-80} width={176} height={160} rx={24} fill={lit ? MINT : '#2A5A5A'} stroke={lit ? '#FFFFFF' : MINT} strokeWidth={6} />
    <text y={22} textAnchor="middle" fill={lit ? SCREEN : '#FFFFFF'} style={BB(78)}>{t}</text></g>
)
// # the cab seen from the front: you on the back seat, the screen glowing on the partition in front of you
const CabRear: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-in`} top="#5A3A44" bottom="#3A2A30" h={1920} />
    {/* rear window: golden street behind */}
    <path d="M150 380 Q540 300 930 380 L960 860 H120 Z" fill="#FFC08A" stroke={INK} strokeWidth={8} />
    <Glow id={`${id}-sun`} x={540} y={620} r={420} c="#FFF2C0" o={0.6} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={140 + k * 120} y={860 - 120 - rnd(k, 7) * 220} width={100} height={400} fill={['#C8786A', '#D89A7A', '#B86A6A'][k % 3]} opacity={0.9} />)}
    <path d="M150 380 Q540 300 930 380 L960 860 H120 Z" fill="none" stroke="#2A2228" strokeWidth={26} />
    {/* back seat bench (cream leather) */}
    <path d="M60 880 Q540 820 1020 880 L1040 1420 H40 Z" fill="#E8D6BC" stroke={INK} strokeWidth={7} />
    {[300, 540, 780].map((x) => <path key={x} d={`M${x} 900 V1400`} stroke="#C8B496" strokeWidth={6} strokeDasharray="14 10" />)}
    <rect x={0} y={0} width={60} height={1920} fill="#2A2228" /><rect x={1020} y={0} width={60} height={1920} fill="#2A2228" />
    <Glow id={`${id}-warm`} x={540} y={900} r={700} c="#FFD8A0" o={0.18} />
  </g>
)
// # the partition (foreground) of CabRear, drawn after the passenger so it covers the legs
const Partition: React.FC = () => (
  <g><rect x={0} y={1380} width={SW} height={540} fill="#3A2E36" /><rect x={0} y={1380} width={SW} height={22} fill="#B8C2CC" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, k) => <circle key={k} cx={80 + k * 115} cy={1440} r={8} fill="#5A4E58" />)}</g>
)

// ============================================================ HOOK: the screen isn't asking, it decided; who picked the buttons? (s1–s3)
const TpHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), screen = c('s1:screen'), asking = c('s1:asking'), give = c('s1:give')
  const s2 = c('s2'), decided = c('s2:decided'), you2 = c('s2:you')
  const s3 = c('s3'), picked = c('s3:picked'), buttons = c('s3:buttons'), why = c('s3:why'), high = c('s3:high')
  const shot = cut(f, [[s1, 'swing'], [s2, 'decided'], [s3, 'who'], [why, 'high']])

  if (shot === 'swing') {
    // # frame 0: the glowing tip screen swings round to face you inside a golden-hour cab, your finger rising toward it
    const turn = easeOut(span(f, s1 - 6, screen + 10))
    return <Shot cam={still()}>
      <CabInside id="h1" pass={(f - s1) / 120} />
      <TipScreen x={540} y={1010} s={1.25} labels={HI} turn={turn} id="h1-ts" hi={[0, pop(f, asking, 10) * 0.4, 0]} />
      <Sparkle x={540} y={1010} t={span(f, screen, screen + 18)} c={MINT} r={260} />
      <Grade id="h1-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'decided') {
    // # it already decided for you: the middle button lights itself and pulses, your finger is drawn to it
    const t = easeInOut(span(f, decided - 4, you2 + 6))
    return <Shot cam={{ x: 540, y: 1060, z: 1.08 }}>
      <CabInside id="h2" pass={(f - s1) / 120} />
      <TipScreen x={540} y={1010} s={1.25} labels={HI} id="h2-ts" hi={[0, pop(f, decided - 2, 8), 0]} />
      <Glow id="h2-pulse" x={540} y={1022} r={lerp(120, 220, (Math.sin((f - decided) / 5) + 1) / 2)} c="#FFFFFF" o={0.5 * pop(f, decided, 8)} />
      <Tap x={540} y={1022} t={span(f, decided, decided + 20)} />
      <Tap x={540} y={1022} t={span(f, you2, you2 + 20)} c={MINT} />
      <Grade id="h2-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'who') {
    // # who picked those three buttons?: you on the back seat, the screen in front of you, a question over it
    return <Shot cam={still()}>
      <CabRear id="h3" />
      <Cast who="hero" pose={act(f, [[s3, 'sit', 'thinking'], [picked, SP.scratch, 'thinking']])} at={P(340, 1500, 1.2)} f={f} />
      <Partition />
      <TipScreen x={740} y={1150} s={0.62} labels={HI} id="h3-ts" q={pop(f, buttons - 4, 10)} hi={[pop(f, buttons, 6), pop(f, buttons + 4, 6), pop(f, buttons + 8, 6)].map((v) => v * 0.4)} />
      <Grade id="h3-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # and why do they start so high?: the three buttons stack up like a staircase climbing out of the screen
  return <Shot cam={still()}>
    <CabRear id="h4" />
    <Cast who="hero" pose={act(f, [[why, SP.shock, 'shocked']])} at={P(230, 1500, 1.1)} f={f} />
    <Partition />
    <Btn x={520} y={lerp(1180, 1120, pop(f, high - 2, 14))} t={HI[0]} o={pop(f, why, 12)} lit />
    <Btn x={700} y={lerp(1180, 950, pop(f, high - 2, 14))} t={HI[1]} o={pop(f, why + 6, 12)} />
    <Btn x={880} y={lerp(1180, 780, pop(f, high - 2, 14))} t={HI[2]} o={pop(f, why + 12, 12)} />
    <path d={`M440 1290 L${lerp(440, 900, pop(f, high, 14))} ${lerp(1290, 790, pop(f, high, 14))}`} stroke={CORAL} strokeWidth={16} strokeLinecap="round" opacity={pop(f, high, 6)} />
    <Grade id="h4-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ AIRPORT: you and Leo land, two taxis, both rides $20 (s4–s5)
const TpAirport: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), leo = c('s4:leo'), land = c('s4:land'), airport = c('s4:airport'), take = c('s4:take'), two = c('s4:two'), taxis = c('s4:taxis'), hotel = c('s4:hotel')
  const s5 = c('s5'), rides = c('s5:rides'), twenty = c('s5:twenty')
  const shot = cut(f, [[s4, 'arrive'], [take, 'cabs'], [s5, 'meters']])

  if (shot === 'arrive') {
    // # you and Leo land at the airport: you both roll suitcases out of the terminal into the golden evening
    const t = easeInOut(span(f, s4, take))
    return <Shot cam={still()}>
      <AirportCurb id="a1" />
      <Cast who="hero" pose={act(f, [[s4, 'walkA', 'smiling', 'walkB', 12], [take - 6, 'idle', 'smiling']])} at={P(lerp(300, 400, t), 1260, 0.9)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s4, 'walkA', 'smiling', 'walkB', 12], [take - 6, 'point', 'smiling']])} at={P(lerp(560, 680, t), 1260, 0.9)} f={f} flip />
      {[[lerp(400, 500, t), 1262], [lerp(660, 780, t), 1262]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><rect x={-38} y={-130} width={76} height={120} rx={12} fill={k ? CORAL : BLUEA} stroke={INK} strokeWidth={5} /><path d="M-14 -130 V-170 H14 V-130" stroke={INK} strokeWidth={5} fill="none" /><circle cx={-22} cy={-4} r={8} fill={INK} /><circle cx={22} cy={-4} r={8} fill={INK} /></g>)}
      <Taxi x={lerp(1400, 820, easeOut(span(f, airport, take)))} y={1520} s={0.75} id="a1-t1" />
      <Sparkle x={300} y={330} t={span(f, land, land + 18)} c="#FFFFFF" />
      <Grade id="a1-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'cabs') {
    // # take two taxis to the same hotel: two yellow cabs at the curb, Leo hops in the front one, you in the back one
    const t = easeInOut(span(f, take, hotel))
    return <Shot cam={still()}>
      <AirportCurb id="a2" rank={false} />
      <Taxi x={300} y={1560} s={0.72} id="a2-t1" door={pop(f, two, 10)} />
      <Taxi x={lerp(1300, 820, easeOut(span(f, take - 10, two + 6)))} y={1560} s={0.72} id="a2-t2" door={pop(f, taxis, 10)} />
      <Cast who="plLeo" pose={act(f, [[take, 'waveA', 'smiling', 'waveB', 14]])} at={P(lerp(330, 310, t), 1290, 0.85)} f={f} o={1 - pop(f, hotel, 10)} />
      <Cast who="hero" pose={act(f, [[take, 'point', 'smiling'], [taxis, 'thumbsUp', 'smiling']])} at={P(lerp(640, 780, t), 1290, 0.85)} f={f} o={1 - pop(f, hotel + 6, 10)} />
      <Grade id="a2-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  // # both rides cost $20: the two meters side by side, both counting up and landing on $20.00
  const m = (k: number) => { const v = Math.min(20, 3 + 17 * easeOut(span(f, s5 + k * 3, twenty + 4))); return `$${v.toFixed(2)}` }
  return <Shot cam={still()}>
    <CabInside id="a3" pass={(f - s5) / 90} />
    <Meter x={300} y={1080} s={1.0} fare={m(0)} />
    <Meter x={780} y={1080} s={1.0} fare={m(1)} />
    <Badge x={300} y={920} t="LEO" c={CORAL} tc="#FFFFFF" s={0.55} o={pop(f, s5, 8)} />
    <Badge x={780} y={920} t="YOU" c={BLUEA} tc="#FFFFFF" s={0.55} o={pop(f, s5 + 4, 8)} />
    <Sparkle x={540} y={1080} t={span(f, twenty + 4, twenty + 22)} />
    <Grade id="a3-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ SCREENS: Leo's 15/20/25, yours 20/25/30, tired, both tap middle, $4 vs $5, same trip (s6–s11)
const TpScreens: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), screen6 = c('s6:screen'), three = c('s6:three'), fifteen = c('s6:fifteen'), twenty6 = c('s6:twenty'), tf6 = c('s6:twentyfive')
  const s7 = c('s7'), yours = c('s7:yours'), twenty7 = c('s7:twenty'), tf7 = c('s7:twentyfive'), thirty = c('s7:thirty')
  const s8 = c('s8'), tired = c('s8:tired'), driver = c('s8:driver'), waiting = c('s8:waiting'), typing = c('s8:typing'), awkward = c('s8:awkward')
  const s9 = c('s9'), tap = c('s9:tap'), middle = c('s9:middle')
  const s10 = c('s10'), four = c('s10:four'), you10 = c('s10:you'), five = c('s10:five')
  const s11 = c('s11'), distance = c('s11:distance'), hotel11 = c('s11:hotel'), paid = c('s11:paid'), more = c('s11:more'), buttons11 = c('s11:buttons'), shown = c('s11:shown')
  const shot = cut(f, [[s6, 'leo'], [s7, 'yours'], [s8, 'tired'], [typing, 'typing'], [s9, 'tap'], [s10, 'tips'], [s11, 'hotel'], [paid, 'paid']])

  if (shot === 'leo') {
    // # in Leo's taxi the screen shows 15, 20, 25: Leo on his back seat, his screen lighting button by button
    return <Shot cam={still()}>
      <CabRear id="s1" />
      <Cast who="plLeo" pose={act(f, [[s6, 'sit', 'neutral'], [screen6, SP.point, 'smiling']])} at={P(330, 1500, 1.2)} f={f} />
      <Partition />
      <TipScreen x={720} y={1110} s={0.7} labels={LO} id="s1-ts" amount="$20" hi={[pop(f, fifteen, 8) * 0.45, pop(f, twenty6, 8) * 0.45, pop(f, tf6, 8) * 0.45]} />
      <Badge x={190} y={420} t="LEO" c={CORAL} tc="#FFFFFF" s={0.55} o={pop(f, s6, 8)} />
      <Grade id="s1-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'yours') {
    // # in yours: 20, 25, 30, the buttons land one by one, each a step higher than Leo's
    return <Shot cam={still()}>
      <CabRear id="s2" />
      <Cast who="hero" pose={act(f, [[s7, 'sit', 'neutral'], [thirty, 'sit', 'worried']])} at={P(330, 1500, 1.2)} f={f} />
      <Partition />
      <TipScreen x={720} y={1110} s={0.7} labels={HI} id="s2-ts" amount="$20" hi={[pop(f, twenty7, 8) * 0.45, pop(f, tf7, 8) * 0.45, pop(f, thirty, 8) * 0.45]} />
      <Badge x={190} y={420} t="YOU" c={BLUEA} tc="#FFFFFF" s={0.55} o={pop(f, yours - 4, 8)} />
      <Grade id="s2-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'tired') {
    // # you're tired, the driver is waiting: a yawn on the back seat, the driver's eyes watching in the rear-view mirror
    return <Shot cam={still()}>
      <CabInside id="s3" pass={0} />
      <g transform="translate(540 356)"><rect x={-70} y={-18} width={140} height={36} rx={12} fill="#9AD8F0" /><g opacity={pop(f, driver, 8)}><ellipse cx={-30} cy={0} rx={14} ry={10} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><ellipse cx={30} cy={0} rx={14} ry={10} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        <circle cx={-24} cy={2} r={6} fill={INK} /><circle cx={36} cy={2} r={6} fill={INK} /><path d="M-48 -16 L-14 -12 M14 -12 L48 -16" stroke={INK} strokeWidth={5} /></g></g>
      <TipScreen x={540} y={1010} s={1.0} labels={HI} id="s3-ts" />
      {/* a tired yawn bubble: zzz drawn as lines */}
      <g opacity={pop(f, tired, 8)} transform="translate(840 1500)">{[0, 1, 2].map((k) => <path key={k} d={`M${k * 50} ${-k * 60} h40 l-40 40 h40`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinejoin="round" />)}</g>
      <Grade id="s3-g" tint="#FFD8A0" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'typing') {
    // # typing your own amount feels awkward: a tiny keypad slides up; your thumb hovers, you wince
    return <Shot cam={still()}>
      <CabRear id="s4" />
      <Cast who="hero" pose={act(f, [[typing, 'sit', 'worried'], [awkward, SP.nervous, 'worried']])} at={P(300, 1500, 1.15)} f={f} />
      <Partition />
      <g transform={`translate(720 ${lerp(1500, 1120, pop(f, typing, 14))})`}>
        <rect x={-190} y={-250} width={380} height={480} rx={30} fill="#1E1A22" stroke={INK} strokeWidth={7} /><rect x={-160} y={-220} width={320} height={80} rx={12} fill={SCREEN} />
        <text x={120} y={-160} textAnchor="end" fill={MINT} style={BB(60)}>{f > awkward ? '$_' : '$'}</text>
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-150 + (k % 3) * 104} y={-120 + Math.floor(k / 3) * 80} width={88} height={64} rx={12} fill="#2A5A5A" stroke={MINT} strokeWidth={4} />)}
      </g>
      <Grade id="s4-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'tap') {
    // # so you both tap the middle button: split view, two fingers press the two middle buttons at once
    const press = pop(f, tap, 6)
    return <Shot cam={still()}>
      <Grad id="s5-bg" top="#FFC08A" bottom="#F27A6A" h={1920} />
      <rect x={0} y={950} width={SW} height={16} fill={INK} />
      <g transform="translate(0 0)"><TipScreen x={540} y={620} s={0.95} labels={LO} id="s5-a" hi={[0, press, 0]} amount="$20" /><Tap x={540} y={630} t={span(f, tap, tap + 20)} /></g>
      <g><TipScreen x={540} y={1260} s={0.95} labels={HI} id="s5-b" hi={[0, pop(f, tap + 3, 6), 0]} amount="$20" /><Tap x={540} y={1270} t={span(f, tap + 3, tap + 23)} /></g>
      <Badge x={140} y={330} t="LEO" c={CORAL} tc="#FFFFFF" s={0.5} /><Badge x={140} y={1000} t="YOU" c={BLUEA} tc="#FFFFFF" s={0.5} />
      <Sparkle x={540} y={1270} t={span(f, middle, middle + 16)} c="#FFFFFF" />
      <Grade id="s5-g" tint="#FFD8A0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'tips') {
    // # Leo tips $4, you tip $5: on the curb outside the hotel, Leo holds up four dollar bills, you hold up five
    return <Shot cam={still()}>
      <HotelFront id="s6" />
      <Cast who="plLeo" pose={act(f, [[s10, 'holdUp', 'smiling']])} at={P(300, 1420, 0.95)} f={f} />
      <Cast who="hero" pose={act(f, [[s10, 'idle', 'neutral'], [you10, 'holdUp', 'worried']])} at={P(780, 1420, 0.95)} f={f} flip />
      {Array.from({ length: 4 }, (_, k) => <Bill key={k} x={230 + k * 46} y={860 - k * 8} s={0.5} r={-14 + k * 9} o={pop(f, four + k * 3, 8)} />)}
      {Array.from({ length: 5 }, (_, k) => <Bill key={k} x={690 + k * 46} y={860 - k * 8} s={0.5} r={-16 + k * 8} o={pop(f, five + k * 2, 8)} />)}
      <Badge x={300} y={680} t="$4" c={CREAM} s={0.7} o={pop(f, four, 8)} /><Badge x={780} y={680} t="$5" c={RED} tc="#FFFFFF" s={0.7} o={pop(f, five, 8)} />
      <Grade id="s6-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'hotel') {
    // # same distance, same hotel: both cabs pull up side by side under the hotel awning
    return <Shot cam={still()}>
      <HotelFront id="s7" />
      <Taxi x={lerp(-300, 300, easeOut(span(f, s11 - 10, distance + 6)))} y={1620} s={0.62} id="s7-t1" />
      <Taxi x={lerp(1380, 790, easeOut(span(f, s11 - 6, distance + 10)))} y={1620} s={0.62} id="s7-t2" />
      <path d="M300 1700 H790" stroke={BUTTER} strokeWidth={10} strokeDasharray="20 14" opacity={pop(f, distance, 8)} />
      <Sparkle x={540} y={1060} t={span(f, hotel11, hotel11 + 18)} />
      <Grade id="s7-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  // # you paid more only because of the buttons you were shown: a see-saw, your $5 side sinks, Leo's $4 rises, your screen sits on your side
  const tilt = lerp(0, 9, easeInOut(span(f, more - 4, buttons11 + 6)))
  return <Shot cam={still()}>
    <HotelFront id="s8" />
    <g transform="translate(540 1240)"><path d="M-60 120 L0 0 L60 120 Z" fill={STEEL} stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${tilt})`}><rect x={-420} y={-18} width={840} height={36} rx={12} fill="#C8966A" stroke={INK} strokeWidth={6} />
        <g transform={`translate(-330 -18) rotate(${-tilt})`}><Cast who="plLeo" pose={act(f, [[paid, 'shrug', 'smiling']])} at={P(0, 0, 0.62)} f={f} shadow={false} /></g>
        <g transform={`translate(330 -18) rotate(${-tilt})`}><Cast who="hero" pose={act(f, [[paid, 'facepalm', 'worried']])} at={P(0, 0, 0.62)} f={f} flip shadow={false} /></g></g></g>
    <g opacity={pop(f, buttons11 - 4, 10)}><TipScreen x={760} y={640} s={0.5} labels={HI} id="s8-ts" hi={[0, 1, 0]} /></g>
    <Badge x={300} y={640} t="$4" c={CREAM} s={0.6} o={pop(f, paid, 8)} />
    <Grade id="s8-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
  </Shot>
}

// ============================================================ STUDY: not just you, 13 million rides, two screen makers, tips up 10%+, the maker picked them (s12–s16)
const TpStudy: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), just = c('s12:just')
  const s13 = c('s13'), thirteen = c('s13:thirteen'), million = c('s13:million'), york = c('s13:york'), two = c('s13:two'), companies = c('s13:companies'), screens = c('s13:screens')
  const s14 = c('s14'), lower = c('s14:lower'), other = c('s14:other'), higher = c('s14:higher')
  const s15 = c('s15'), went = c('s15:went'), average = c('s15:average'), ten = c('s15:ten'), percent = c('s15:percent')
  const s16 = c('s16'), driver = c('s16:driver'), passenger = c('s16:passenger'), company = c('s16:company'), picked = c('s16:picked'), numbers = c('s16:numbers')
  const shot = cut(f, [[s12, 'city'], [two, 'makers'], [s14, 'benches'], [s15, 'jar'], [s16, 'driver'], [c('s16:not#2'), 'passenger'], [company, 'maker']])

  if (shot === 'city') {
    // # and it isn't just you … more than 13 million rides in New York: from above, the golden city fills with yellow cabs
    const n = lerp(2, 60, easeInOut(span(f, s12, million + 10)))
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.25, 1.0, easeInOut(span(f, s12, york))) }}>
      <CityGrid id="c1" n={n} />
      <Badge x={540} y={560} t="13 MILLION" c={TAXI} s={0.8} o={pop(f, thirteen, 10)} r={-3} />
      <Sparkle x={540} y={560} t={span(f, million, million + 18)} />
      <Grade id="c1-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'makers') {
    // # where two companies made the screens: a sunny workshop, a blue bench "A" and an orange bench "B", a maker at each
    return <Shot cam={still()}>
      <Workshop id="c2" />
      <Bench x={290} y={1120} s={0.88} c={BLUEA} labels={['', '', '']} id="c2-a" mark="A" />
      <Bench x={790} y={1120} s={0.88} c={ORANGEB} labels={['', '', '']} id="c2-b" mark="B" />
      <Cast who="tpMakerA" pose={act(f, [[two, 'idle', 'smiling'], [companies, 'present', 'smiling']])} at={P(200, 1430, 0.85)} f={f} o={pop(f, two - 4, 8)} />
      <Cast who="tpMakerB" pose={act(f, [[two, 'idle', 'smiling'], [screens, 'present', 'smiling']])} at={P(880, 1430, 0.85)} f={f} flip o={pop(f, companies - 4, 8)} />
      <Grade id="c2-g" tint="#FFE8C0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'benches') {
    // # one company showed the lower buttons, the other the higher ones: the numbers drop onto each bench's screen
    return <Shot cam={still()}>
      <Workshop id="c3" />
      <Bench x={290} y={1120} s={0.88} c={BLUEA} labels={f > lower - 6 ? LO : ['', '', '']} id="c3-a" mark="A" hi={[0, pop(f, lower, 8) * 0.4, 0]} />
      <Bench x={790} y={1120} s={0.88} c={ORANGEB} labels={f > higher - 6 ? HI : ['', '', '']} id="c3-b" mark="B" hi={[0, pop(f, higher, 8) * 0.4, 0]} />
      <Cast who="tpMakerA" pose={act(f, [[s14, 'point', 'smiling']])} at={P(200, 1430, 0.85)} f={f} />
      <Cast who="tpMakerB" pose={act(f, [[s14, 'idle', 'smiling'], [other, 'point', 'smiling']])} at={P(880, 1430, 0.85)} f={f} flip />
      <path d={`M700 ${lerp(820, 700, pop(f, higher, 12))} l60 -60 l60 60`} stroke={CORAL} strokeWidth={14} fill="none" strokeLinecap="round" opacity={pop(f, higher, 8)} />
      <Grade id="c3-g" tint="#FFE8C0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'jar') {
    // # when the buttons went up, the average tip went up by more than 10%: two tip jars, the higher-button jar fills higher
    return <Shot cam={still()}>
      <Workshop id="c4" />
      <rect x={60} y={1000} width={960} height={40} rx={10} fill="#C8966A" stroke={INK} strokeWidth={5} />
      <TipJar x={300} y={1000} s={0.95} fill={0.6 * easeOut(span(f, s15, average))} id="c4-a" />
      <TipJar x={780} y={1000} s={0.95} fill={lerp(0, 0.6, easeOut(span(f, s15, average))) + 0.1 * easeOut(span(f, went + 6, ten + 6))} id="c4-b" />
      <circle cx={300} cy={1100} r={40} fill={BLUEA} stroke={INK} strokeWidth={5} /><text x={300} y={1120} textAnchor="middle" fill="#FFFFFF" style={BB(52)}>A</text>
      <circle cx={780} cy={1100} r={40} fill={ORANGEB} stroke={INK} strokeWidth={5} /><text x={780} y={1120} textAnchor="middle" fill="#FFFFFF" style={BB(52)}>B</text>
      <Badge x={780} y={480} t="+10%" c={GREEN} tc="#FFFFFF" s={0.8} o={pop(f, ten, 8)} />
      <Sparkle x={780} y={480} t={span(f, percent, percent + 18)} />
      <Grade id="c4-g" tint="#FFE8C0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'driver') {
    // # not the driver: the driver at the wheel shakes his head, a cross by the screen
    return <Shot cam={still()}>
      <AirportCurb id="c5" rank={false} />
      <Taxi x={540} y={1560} s={0.9} id="c5-t" />
      <Cast who="tpDriverA" pose={act(f, [[s16, 'crossNoA', 'neutral', 'crossNoB', 14]])} at={P(300, 1300, 0.9)} f={f} />
      <Cross x={520} y={860} s={0.6} o={pop(f, driver, 8)} />
      <Grade id="c5-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'passenger') {
    // # not the passenger: a rider in the back seat shrugs, another cross
    return <Shot cam={still()}>
      <CabRear id="c6" />
      <Cast who="tpRider" pose={act(f, [[passenger - 6, SP.shrug, 'neutral']])} at={P(420, 1500, 1.2)} f={f} />
      <Partition />
      <Cross x={760} y={980} s={0.6} o={pop(f, passenger, 8)} />
      <Grade id="c6-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # the company that made the screen picked those numbers: maker B sets 20, 25, 30 into the screen like tiles
  return <Shot cam={{ x: 540, y: 1000, z: 1.08 }}>
    <Workshop id="c7" />
    <Bench x={540} y={1180} s={1.2} c={ORANGEB} labels={['', '', '']} id="c7-b" mark="B" />
    {[0, 1, 2].map((k) => { const p = easeInOut(span(f, picked + k * 6 - 10, picked + k * 6 + 6))
      return <Btn key={k} x={lerp(820, 440 + k * 100, p)} y={lerp(560, 1000, p)} s={lerp(1.3, 0.42, p)} t={HI[k]} o={pop(f, company + k * 3, 8)} /> })}
    <Cast who="tpMakerB" pose={act(f, [[company, 'present', 'smug'], [numbers, 'thumbsUp', 'smug']])} at={P(860, 1440, 0.85)} f={f} flip />
    <Grade id="c7-g" tint="#FFE8C0" tintO={0.04} vig={0.26} />
  </Shot>
}

// ============================================================ BACKLASH: too high → 50%+ more no-tips → they pushed back (s17–s19)
const TpBack: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), push = c('s17:push'), high = c('s17:high'), strange = c('s17:strange')
  const s18 = c('s18'), riders = c('s18:riders'), fifty = c('s18:fifty'), likely = c('s18:likely'), no = c('s18:no'), all = c('s18:all')
  const s19 = c('s19'), felt = c('s19:felt'), pushed = c('s19:pushed'), back = c('s19:back')
  const shot = cut(f, [[s17, 'grow'], [s18, 'riders'], [s19, 'push']])

  if (shot === 'grow') {
    // # push the buttons too high: the buttons swell and climb, the screen strains and wobbles, something strange is coming
    const g = easeInOut(span(f, push, high + 10)), wob = pop(f, strange - 4, 6) * (Math.floor((f - strange) / 3) % 2 ? 3 : -3)
    return <Shot cam={still()}>
      <CabInside id="b1" pass={0.4} />
      <g transform={`rotate(${wob} 540 1010)`}><TipScreen x={540} y={1010} s={lerp(1.0, 1.25, g)} labels={g > 0.5 ? ['30%', '35%', '40%'] : HI} id="b1-ts" hi={[g * 0.4, g * 0.4, g * 0.4]} /></g>
      <Glow id="b1-red" x={540} y={1010} r={520} c={CORAL} o={0.35 * g} />
      <Grade id="b1-g" tint="#FFD8A0" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'riders') {
    // # riders were 50%+ more likely to leave no tip on the screen: two rows of riders tapping "no tip" — more red taps under the higher buttons
    return <Shot cam={still()}>
      <CityGrid id="b2-city" n={40} />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFF0E0" opacity={0.55} />
      {[0, 1].map((r) => <g key={r}><rect x={0} y={690 + r * 520} width={SW} height={90} fill="#D8C6B8" stroke={INK} strokeWidth={5} /><rect x={0} y={780 + r * 520} width={SW} height={22} fill="#F4F0EA" stroke={INK} strokeWidth={5} />
        <rect x={533} y={540 + r * 520} width={14} height={160} fill="#6A5A62" stroke={INK} strokeWidth={4} /></g>)}
      {[0, 1].map((r) => <g key={r}>
        <g transform={`translate(540 ${420 + r * 520}) scale(0.55)`}><TipScreen x={0} y={0} labels={r ? HI : LO} id={`b2-ts${r}`} noTip={r ? pop(f, no, 8) : 0} /></g>
        {Array.from({ length: 6 }, (_, k) => { const red = r ? k < 3 : k < 2, o = pop(f, s18 + k * 2 + r * 4, 8), lit = red && f > no + k * 3
          return <g key={k} transform={`translate(${180 + k * 145} ${720 + r * 520})`} opacity={o}><circle cx={0} cy={-90} r={30} fill={lit ? RED : PLUM} stroke={INK} strokeWidth={4} /><rect x={-34} y={-58} width={68} height={90} rx={26} fill={lit ? RED : PLUM} stroke={INK} strokeWidth={4} />
            {lit && <g transform="translate(0 -170)"><circle r={24} fill="#FFFFFF" stroke={RED} strokeWidth={5} /><path d="M-16 16 L16 -16" stroke={RED} strokeWidth={6} /></g>}</g> })}
      </g>)}
      <Badge x={540} y={1360} t="+50%" c={RED} tc="#FFFFFF" s={0.75} o={pop(f, fifty, 8)} />
      <Sparkle x={540} y={1360} t={span(f, likely, likely + 18)} c={CORAL} />
      <Grade id="b2-g" tint="#FFE8C0" tintO={0.04} vig={0.26} />
    </Shot>
  }
  // # some people may have felt pushed, so they pushed back: the rider shoves the screen away and it tips back
  const shove = easeOut(span(f, pushed, back + 10))
  return <Shot cam={still()}>
    <CabRear id="b3" />
    <Cast who="tpRider" pose={act(f, [[s19, 'sit', 'worried'], [felt, 'sit', 'angry'], [pushed, SP.push, 'angry']])} at={P(400, 1500, 1.2)} f={f} />
    <Partition />
    <g transform={`translate(760 1180) rotate(${lerp(0, 18, shove)}) scale(${lerp(1, 0.86, shove)})`}><TipScreen x={0} y={0} s={0.7} labels={HI} id="b3-ts" noTip={pop(f, back, 8)} /></g>
    <Grade id="b3-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
  </Shot>
}

// ============================================================ END: next time the screen turns, remember: the first button is someone else's number; CTA (s20–s23)
const TpEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), screen = c('s20:screen'), turns = c('s20:turns'), remember = c('s20:remember')
  const s21 = c('s21'), first = c('s21:first'), normal = c('s21:normal'), tip = c('s21:tip')
  const s22 = c('s22'), number = c('s22:number'), someone = c('s22:someone'), picked = c('s22:picked')
  const s23 = c('s23'), valuable = c('s23:valuable')
  const shot = cut(f, [[s20, 'turn'], [remember, 'remember'], [s21, 'first'], [s22, 'peel'], [s23, 'wave']])

  if (shot === 'turn') {
    // # next time a screen turns toward you: inside a cab again, the screen swings round
    return <Shot cam={still()}>
      <CabInside id="z1" pass={(f - s20) / 120} />
      <TipScreen x={540} y={1010} s={1.15} labels={HI} turn={easeOut(span(f, turns - 6, turns + 14))} id="z1-ts" />
      <Grade id="z1-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'remember') {
    // # remember: you sit back, calm, finger up
    return <Shot cam={still()}>
      <CabRear id="z2" />
      <Cast who="hero" pose={act(f, [[remember, SP.pointUp, 'smiling']])} at={P(400, 1500, 1.2)} f={f} />
      <Partition />
      <TipScreen x={760} y={1250} s={0.5} labels={HI} id="z2-ts" />
      <Grade id="z2-g" tint="#FFD8A0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'first') {
    // # the first button isn't the normal tip: the 20% button glows huge, then a cross stamps beside it
    return <Shot cam={still()}>
      <CabInside id="z3" pass={0.3} />
      <TipScreen x={540} y={1010} s={1.25} labels={HI} id="z3-ts" hi={[pop(f, first, 8), 0, 0]} />
      <Cross x={300} y={700} s={0.7} o={pop(f, normal, 8)} />
      <Grade id="z3-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  if (shot === 'peel') {
    // # it's just a number someone else picked for you: the 20% button lifts off like a sticker — a maker's hand placed it
    const lift = easeInOut(span(f, number, picked + 6))
    return <Shot cam={still()}>
      <CabInside id="z4" pass={0.3} />
      <TipScreen x={540} y={1010} s={1.25} labels={['', '25%', '30%']} id="z4-ts" />
      <g transform={`translate(${lerp(290, 330, lift)} ${lerp(1022, 760, lift)}) rotate(${lerp(0, -12, lift)}) scale(${1.25 * (1 + 0.1 * lift)})`}>
        <rect x={-88} y={-80} width={176} height={160} rx={24} fill={MINT} stroke="#FFFFFF" strokeWidth={6} /><text y={22} textAnchor="middle" fill={SCREEN} style={BB(78)}>20%</text></g>
      <g opacity={pop(f, someone - 4, 10)} transform={`translate(290 1022) scale(${lerp(0.6, 1.0, pop(f, someone, 12))})`}><circle r={70} fill={ORANGEB} stroke="#FFFFFF" strokeWidth={8} /><text y={30} textAnchor="middle" fill="#FFFFFF" style={BB(92)}>B</text></g>
      <Grade id="z4-g" tint="#FFD8A0" tintO={0.06} vig={0.36} />
    </Shot>
  }
  // # follow for more valuable insights: you step out at the hotel and wave, Leo already at the door
  return <Shot cam={still()}>
    <HotelFront id="z5" />
    <Taxi x={260} y={1640} s={0.6} id="z5-t" door={1} />
    <Cast who="plLeo" pose={act(f, [[s23, 'idle', 'smiling']])} at={P(540, 1300, 0.75)} f={f} />
    <Cast who="hero" pose={act(f, [[s23, 'walkA', 'smiling', 'walkB', 12], [valuable, 'waveA', 'smiling', 'waveB', 14]])} at={P(lerp(560, 760, easeInOut(span(f, s23, valuable))), 1420, 0.95)} f={f} />
    <Grade id="z5-g" tint="#FFD8A0" tintO={0.06} vig={0.3} />
  </Shot>
}

export const STORYTIP = [
  makePiece('tp-hook', 'Story Short (tip screen): a glowing tip screen swinging round to face you in a golden-hour cab; the middle 25% button lighting by itself as your finger is drawn to it; you on the back seat scratching your head with a question over the screen; the three buttons climbing like stairs',
    { canvas: 'tall', mood: 'light', Component: TpHook,
      beats: [...beat('s1', ['', 'screen', 'asking', 'give']), ...beat('s2', ['', 'decided', 'you']), ...beat('s3', ['', 'picked', 'buttons', 'why', 'high'])],
      scenes: [S('s1', 'screen swings', ['cab interior', 'street', 'tip screen', 'finger']), S('s2', 'decided', ['cab interior', 'tip screen', 'lit button', 'finger']),
        S('s3', 'who picked', ['cab rear', 'back seat', 'you', 'screen', 'question']), S('s3:why', 'so high', ['cab rear', 'you', 'button stairs', 'arrow'])],
      sfx: [] }),
  makePiece('tp-airport', 'Story Short (tip screen): you and Leo rolling suitcases out of a golden-hour airport terminal; two yellow cabs at the curb as you each hop in; the two taxi meters both landing on $20.00',
    { canvas: 'tall', mood: 'light', Component: TpAirport,
      beats: [...beat('s4', ['', 'leo', 'land', 'airport', 'take', 'two', 'taxis', 'hotel']), ...beat('s5', ['', 'rides', 'twenty'])],
      scenes: [S('s4', 'arrive', ['terminal', 'sunset', 'tower', 'plane', 'you', 'Leo', 'suitcases', 'taxi']), S('s4:take', 'two cabs', ['terminal', 'curb', 'two taxis', 'you', 'Leo']),
        S('s5', 'meters', ['cab interior', 'street', 'two meters', 'you', 'Leo'])],
      sfx: [] }),
  makePiece('tp-screens', "Story Short (tip screen): Leo on his back seat with a 15/20/25 screen; you with a 20/25/30 screen; the driver's eyes in the mirror while you yawn; a keypad you wince at; two fingers tapping the two middle buttons; Leo holding $4 and you $5 outside the hotel; both cabs at the same hotel; a see-saw where your side sinks",
    { canvas: 'tall', mood: 'light', Component: TpScreens,
      beats: [...beat('s6', ['', 'leo\'s', 'screen', 'three', 'fifteen', 'twenty', 'twentyfive']), ...beat('s7', ['', 'yours', 'twenty', 'twentyfive', 'thirty']),
        ...beat('s8', ['', 'tired', 'driver', 'waiting', 'typing', 'amount', 'awkward']), ...beat('s9', ['', 'both', 'tap', 'middle']),
        ...beat('s10', ['', 'four', 'you', 'five']), ...beat('s11', ['', 'distance', 'hotel', 'paid', 'more', 'buttons', 'shown'])],
      scenes: [S('s6', "Leo's screen", ['cab rear', 'Leo', 'tip screen', 'badge']), S('s7', 'your screen', ['cab rear', 'you', 'tip screen', 'badge']),
        S('s8', 'tired', ['cab interior', 'mirror eyes', 'tip screen', 'zzz']), S('s8:typing', 'keypad', ['cab rear', 'you', 'keypad']),
        S('s9', 'tap', ['two screens', 'two fingers', 'badges']), S('s10', '$4 vs $5', ['hotel', 'Leo', 'you', 'bills', 'badges']),
        S('s11', 'same hotel', ['hotel', 'two taxis', 'dashed line']), S('s11:paid', 'see-saw', ['hotel', 'see-saw', 'Leo', 'you', 'screen', 'badge'])],
      sfx: [] }),
  makePiece('tp-study', 'Story Short (tip screen): the golden city from above filling with yellow cabs (13 million); a sunny workshop with blue bench A and orange bench B; the lower and higher numbers dropping onto each screen; two tip jars, B filling higher (+10%); the driver saying no; a rider shrugging; maker B setting 20, 25, 30 into a screen',
    { canvas: 'tall', mood: 'light', Component: TpStudy,
      beats: [...beat('s12', ['', 'just']), ...beat('s13', ['', 'thirteen', 'million', 'taxi', 'york', 'two', 'companies', 'screens']), ...beat('s14', ['', 'lower', 'other', 'higher']),
        ...beat('s15', ['', 'buttons', 'went', 'average', 'tip', 'ten', 'percent']), ...beat('s16', ['', 'driver', 'not#2', 'passenger', 'company', 'screen', 'picked', 'numbers'])],
      scenes: [S('s12', 'city', ['city grid', 'streets', 'cabs', 'badge']), S('s13:two', 'two makers', ['workshop', 'windows', 'shelves', 'bench A', 'bench B', 'makers']),
        S('s14', 'lower vs higher', ['workshop', 'benches', 'screens', 'makers', 'arrow']), S('s15', 'tip jars', ['workshop', 'shelf', 'two jars', 'coins', 'badge']),
        S('s16', 'not the driver', ['airport curb', 'taxi', 'driver', 'cross']), S('s16:not#2', 'not the passenger', ['cab rear', 'rider', 'cross']),
        S('s16:company', 'the maker', ['workshop', 'bench', 'button tiles', 'maker'])],
      sfx: [] }),
  makePiece('tp-back', 'Story Short (tip screen): the buttons swelling to 30, 35, 40 as the screen wobbles; two rows of riders, more of them tapping no-tip under the higher buttons (+50%); a rider shoving the screen away',
    { canvas: 'tall', mood: 'light', Component: TpBack,
      beats: [...beat('s17', ['', 'push', 'high', 'strange']), ...beat('s18', ['', 'riders', 'fifty', 'likely', 'no', 'all']), ...beat('s19', ['', 'felt', 'pushed', 'back'])],
      scenes: [S('s17', 'too high', ['cab interior', 'swelling screen', 'red glow']), S('s18', 'no tip', ['two screens', 'two rows of riders', 'no-tip marks', 'badge']),
        S('s19', 'push back', ['cab rear', 'rider', 'screen tipping away'])],
      sfx: [] }),
  makePiece('tp-end', "Story Short (tip screen): a screen swinging round in a cab; you on the back seat, finger up; the 20% button glowing with a cross beside it; the 20% button peeling off like a sticker as a maker's hand reaches in; you stepping out at the hotel and waving",
    { canvas: 'tall', mood: 'light', Component: TpEnd,
      beats: [...beat('s20', ['', 'screen', 'turns', 'remember']), ...beat('s21', ['', 'first', 'normal', 'tip']), ...beat('s22', ['', 'number', 'someone', 'picked']), ...beat('s23', ['', 'valuable', 'insights'])],
      scenes: [S('s20', 'turns', ['cab interior', 'street', 'tip screen']), S('s20:remember', 'remember', ['cab rear', 'you', 'screen']),
        S('s21', 'first button', ['cab interior', 'tip screen', 'cross']), S('s22', 'peel', ['cab interior', 'tip screen', 'sticker button', 'hand']),
        S('s23', 'wave', ['hotel', 'taxi', 'Leo', 'you'])],
      sfx: [] }),
]
