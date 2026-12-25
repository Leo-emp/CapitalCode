// ============================================================
// STORY SHORT: "Your Gas Station Barely Makes Money on Gas" (2026-12-06, job 20261206-1432_your-gas-station-barely-makes-money-on-gas).
// 60–90 s length test + virality rules (taste/scriptwriting.md §11).
// "You" story: $37 of gas, the station kept under $2 → how does it stay open? it's counting on you walking inside →
// 12 gallons at $3.11, 35¢ a gallon on top → 6¢ truck, 8¢ card company, more for lights/staff/pumps → 13¢ left → $1.56 →
// you go inside for coffee and a snack, like more than half of drivers → gas is 2/3 of sales but under 40% of what they earn →
// 60%+ from inside (coffee, hot food, drinks, snacks) → the sign shows gas, not coffee → takeaway: it sells you the walk inside.
// Cast: our usual hero as YOU, gsCashier, gsTrucker, gsDriverA/B. Invented station; no real brands.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, type At } from '../story/kit'
import {
  SW, INK, CHERRY, CREAM, MINTP, GOLD, GOLD2, COFFEE, WOOD, GREEN, FUEL, STEEL, BLUE, PURPLE, Glow, BB, Grad,
  DaySky, Pump, Forecourt, Car, StoreInside, Till, Tanker, Coin, Stack, Card, Bill, Pie,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
const money = (v: number) => v.toFixed(2)

const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle r={110} fill="#FFFFFF" stroke={CHERRY} strokeWidth={14} /><path d="M-56 -56 L56 56 M56 -56 L-56 56" stroke={CHERRY} strokeWidth={22} strokeLinecap="round" /></g>
)
const Badge: React.FC<{ x: number; y: number; t: string; c?: string; tc?: string; s?: number; o?: number; r?: number }> = ({ x, y, t, c = GOLD, tc = INK, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-20 - t.length * 26} y={-62} width={40 + t.length * 52} height={124} rx={28} fill={c} stroke={INK} strokeWidth={7} /><text y={30} textAnchor="middle" fill={tc} style={BB(96)}>{t}</text></g>
)
// # coins flying from (x0,y0) to (x1,y1), n of them, starting at frame a
const Fly: React.FC<{ f: number; a: number; n: number; x0: number; y0: number; x1: number; y1: number; d?: number }> = ({ f, a, n, x0, y0, x1, y1, d = 16 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const t = easeInOut(clamp01((f - a - k * 3) / d)); if (t <= 0 || t >= 1) return null
    return <Coin key={k} x={lerp(x0, x1, t)} y={lerp(y0, y1, t) - Math.sin(t * Math.PI) * 120} s={0.85} /> })}</g>
)
// # a big glass gallon jug of fuel with a thin coin layer on top (what the station adds)
const Jug: React.FC<{ x: number; y: number; s?: number; fill: number; top: number; id: string }> = ({ x, y, s = 1, fill, top, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={200} ry={30} fill="#00000025" />
    <defs><clipPath id={`${id}-cl`}><path d="M-170 -420 Q-180 -470 -120 -480 H60 V-540 H130 V-480 Q180 -470 170 -420 V-20 Q170 10 140 10 H-140 Q-170 10 -170 -20 Z" /></clipPath></defs>
    <g clipPath={`url(#${id}-cl)`}><rect x={-200} y={10 - 480 * fill} width={400} height={480} fill={FUEL} /><rect x={-200} y={10 - 480 * fill} width={400} height={18} fill="#FFD86A" /></g>
    <path d="M-170 -420 Q-180 -470 -120 -480 H60 V-540 H130 V-480 Q180 -470 170 -420 V-20 Q170 10 140 10 H-140 Q-170 10 -170 -20 Z" fill="#DFF4FF" opacity={0.3} stroke={INK} strokeWidth={7} />
    <path d="M-120 -400 V-80" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" opacity={0.55} />
    <Stack x={0} y={10 - 480 * fill - 6} n={top} s={1.1} />
  </g>
)
// # footprints from (x0,y0) to (x1,y1), glowing in one by one up to t
const Steps: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number }> = ({ t, x0, y0, x1, y1, n = 8 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const u = k / (n - 1); if (u > t) return null; const x = lerp(x0, x1, u) + (k % 2 ? 18 : -18), y = lerp(y0, y1, u)
    return <g key={k} transform={`translate(${x} ${y}) rotate(${Math.atan2(y1 - y0, x1 - x0) * 57.3 + 90})`}><ellipse rx={14} ry={24} fill={GOLD} stroke={INK} strokeWidth={3} /><circle cy={-30} r={9} fill={GOLD} stroke={INK} strokeWidth={3} /></g> })}</g>
)

// ============================================================ HOOK: $37 of gas, kept under $2, how does it stay open? counting on you walking inside (s1–s4)
const GsHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), spent = c('s1:spent'), thirty = c('s1:thirtyseven'), gas1 = c('s1:gas')
  const s2 = c('s2'), kept = c('s2:kept'), less = c('s2:less'), two = c('s2:two')
  const s3 = c('s3'), how = c('s3:how'), stay = c('s3:stay'), business = c('s3:business')
  const s4 = c('s4'), counting = c('s4:counting'), walking = c('s4:walking'), inside = c('s4:inside')
  const shot = cut(f, [[s1, 'pump'], [s2, 'kept'], [s3, 'how'], [s4, 'door']])

  if (shot === 'pump') {
    // # frame 0: the pump digits race to $37 while bills stream out of your hand into the pump
    const v = 37.32 * easeOut(span(f, s1 - 4, gas1 + 4))
    return <Shot cam={still()}>
      <Forecourt id="h1" pumps={false} />
      <Car x={900} y={1420} s={0.85} c={PURPLE} id="h1-car" />
      <Pump x={330} y={1400} s={1.3} id="h1-p" dollars={money(v)} lit={1} hose={false} />
      <Cast who="hero" pose={act(f, [[s1, 'nozzle', 'neutral'], [thirty, 'nozzle', 'shocked']])} at={P(640, 1400, 0.95)} f={f} />
      {Array.from({ length: 7 }, (_, k) => { const t = clamp01((f - spent - k * 4) / 18); return t > 0 && t < 1 ? <Bill key={k} x={lerp(640, 330, t)} y={lerp(1080, 820, t) - Math.sin(t * Math.PI) * 160} s={0.45} r={k * 37} /> : null })}
      <Sparkle x={330} y={880} t={span(f, thirty, thirty + 18)} c="#7CFFB8" r={200} />
      <Grade id="h1-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
    </Shot>
  }
  if (shot === 'kept') {
    // # the station kept less than two dollars of it: at the till, only two coins clink in; the clerk holds them up
    return <Shot cam={still()}>
      <StoreInside id="h2" />
      <Cast who="gsCashier" pose={act(f, [[s2, 'idle', 'neutral'], [kept, 'holdUp', 'worried'], [two, 'shrug', 'worried']])} at={P(540, 1300, 1.0)} f={f} />
      <Till x={540} y={1300} s={1.0} id="h2-t" open={pop(f, less, 10)} />
      <Coin x={lerp(540, 470, pop(f, two, 10))} y={lerp(700, 1150, pop(f, two, 12))} s={0.8} o={pop(f, two - 6, 6)} />
      <Coin x={lerp(540, 600, pop(f, two + 4, 10))} y={lerp(700, 1150, pop(f, two + 4, 12))} s={0.8} o={pop(f, two - 2, 6)} />
      <Badge x={820} y={420} t="<$2" c={CREAM} s={0.7} o={pop(f, less, 8)} />
      <Grade id="h2-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
    </Shot>
  }
  if (shot === 'how') {
    // # so how does a gas station stay in business?: wide on the whole station, you by the pump, a question over the store
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.05, easeInOut(span(f, s3, business + 10))) }}>
      <Forecourt id="h3" />
      <Car x={380} y={1380} s={0.6} c={PURPLE} id="h3-car" />
      <Cast who="hero" pose={act(f, [[s3, 'think', 'thinking'], [stay, 'scratchHead', 'thinking']])} at={P(560, 1390, 0.75)} f={f} />
      <g opacity={pop(f, how, 8)} transform="translate(750 500)"><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={28} textAnchor="middle" fill={INK} style={BB(84)}>?</text></g>
      <Grade id="h3-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  // # it's counting on you walking inside: the store door swings open and glows, golden footprints run from your pump to the door
  return <Shot cam={still()}>
    <Forecourt id="h4" door={pop(f, counting, 12)} />
    <Steps t={easeInOut(span(f, walking - 4, inside + 10))} x0={460} y0={1340} x1={710} y1={960} n={9} />
    <Cast who="gsCashier" pose={act(f, [[s4, 'idle', 'smug'], [counting, 'present', 'smug']])} at={P(710, 950, 0.45)} f={f} o={pop(f, s4, 8)} />
    <Cast who="hero" pose={act(f, [[s4, 'idle', 'neutral'], [walking, 'point', 'smiling']])} at={P(400, 1390, 0.8)} f={f} />
    <Grade id="h4-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
  </Shot>
}

// ============================================================ PUMP: 12 gallons at $3.11, 35¢ on top of what it paid, those cents have bills (s5–s7)
const GsPump: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), pumped = c('s5:pumped'), twelve = c('s5:twelve'), gallons = c('s5:gallons'), three = c('s5:three'), each = c('s5:each')
  const s6 = c('s6'), gallon = c('s6:gallon'), adds = c('s6:adds'), tf = c('s6:thirtyfive'), paid = c('s6:paid'), fuel = c('s6:fuel')
  const s7 = c('s7'), lot = c('s7:lot'), but = c('s7:but'), bills = c('s7:bills'), pay = c('s7:pay')
  const shot = cut(f, [[s5, 'fill'], [s6, 'jug'], [s7, 'lot'], [but, 'bills']])

  if (shot === 'fill') {
    // # you pumped 12 gallons at about $3.11 each: nozzle in, the car's fuel gauge swings to full, the pump shows 12.000 gal at 3.11
    const g = easeInOut(span(f, pumped, gallons + 14))
    return <Shot cam={still()}>
      <Forecourt id="p1" pumps={false} />
      <Pump x={260} y={1400} s={1.15} id="p1-p" dollars={money(37.32 * g)} gallons={`${(12 * g).toFixed(3)} GAL`} price={f > three - 4 ? '$3.11 / GAL' : undefined} hose={false} lit={1} />
      <Car x={760} y={1420} s={0.85} c={PURPLE} id="p1-car" gauge={lerp(0.1, 1, g)} />
      <Cast who="hero" pose={act(f, [[s5, 'nozzle', 'neutral'], [each, 'thumbsUp', 'smiling']])} at={P(500, 1400, 0.9)} f={f} />
      <Grade id="p1-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
    </Shot>
  }
  if (shot === 'jug') {
    // # on every gallon the station adds about 35¢ on top of what it paid for the fuel: one big gallon jug fills, a thin layer of coins lands on top
    return <Shot cam={still()}>
      <Forecourt id="p2" pumps={false} />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFFFFF" opacity={0.25} />
      <Jug x={540} y={1260} s={1.25} fill={lerp(0, 0.78, easeOut(span(f, s6, gallon + 10)))} top={lerp(0, 4, pop(f, tf, 12))} id="p2-j" />
      <Badge x={540} y={420} t="+35¢" c={GOLD} s={0.8} o={pop(f, tf, 8)} />
      <Cast who="gsCashier" pose={act(f, [[adds, 'present', 'smiling'], [paid, 'point', 'smiling']])} at={P(880, 1400, 0.8)} f={f} flip />
      <Sparkle x={540} y={560} t={span(f, fuel, fuel + 16)} />
      <Grade id="p2-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
    </Shot>
  }
  if (shot === 'lot') {
    // # sounds like a lot: the 35¢ coin tower shines, the clerk grins
    return <Shot cam={still()}>
      <StoreInside id="p3" />
      <Cast who="gsCashier" pose={act(f, [[s7, 'celebrate', 'smiling']])} at={P(540, 1300, 1.0)} f={f} />
      <Till x={540} y={1300} s={1.0} id="p3-t" />
      <Stack x={300} y={1220} n={8} s={1.2} />
      <Badge x={300} y={980} t="35¢" c={GOLD} s={0.6} />
      <Sparkle x={300} y={1100} t={span(f, lot, lot + 16)} />
      <Grade id="p3-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
    </Shot>
  }
  // # but those 35 cents have bills to pay: envelopes flutter in and land around the coin tower, the clerk's grin drops
  return <Shot cam={still()}>
    <StoreInside id="p4" />
    <Cast who="gsCashier" pose={act(f, [[but, 'shrug', 'worried'], [pay, 'facepalm', 'worried']])} at={P(540, 1300, 1.0)} f={f} />
    <Till x={540} y={1300} s={1.0} id="p4-t" />
    <Stack x={300} y={1220} n={8} s={1.2} />
    {[[180, 900, -12], [420, 860, 10], [820, 880, -6], [680, 760, 14]].map(([x, y, r], k) => { const t = pop(f, bills + k * 5, 14)
      return <g key={k} transform={`translate(${x} ${lerp(200, y, t)}) rotate(${r})`} opacity={t}><rect x={-80} y={-55} width={160} height={110} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-80 -55 L0 10 L80 -55" fill="none" stroke={INK} strokeWidth={5} /><circle cx={50} cy={30} r={14} fill={CHERRY} /></g> })}
    <Grade id="p4-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
  </Shot>
}

// ============================================================ COSTS: 6¢ truck, 8¢ card company, more for lights/staff/pumps, 13¢ left, $1.56 on your 12 gallons (s8–s12)
const GsCosts: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), six = c('s8:six'), truck = c('s8:truck'), delivered = c('s8:delivered')
  const s9 = c('s9'), eight = c('s9:eight'), card = c('s9:card'), company = c('s9:company'), paid9 = c('s9:paid')
  const s10 = c('s10'), lights = c('s10:lights'), staff = c('s10:staff'), pumps = c('s10:pumps')
  const s11 = c('s11'), left = c('s11:left'), thirteen = c('s11:thirteen')
  const s12 = c('s12'), twelve = c('s12:twelve'), dollar = c('s12:dollar'), fiftysix = c('s12:fiftysix')
  const shot = cut(f, [[s8, 'truck'], [s9, 'card'], [s10, 'running'], [s11, 'left'], [s12, 'twelve']])

  if (shot === 'truck') {
    // # about 6¢ pays for the truck that delivered the fuel: the tanker rolls in, six cents hop to the driver
    return <Shot cam={still()}>
      <Forecourt id="c1" />
      <Tanker x={lerp(1500, 560, easeOut(span(f, s8 - 6, truck + 6)))} y={1560} s={0.9} />
      <Stack x={200} y={1320} n={lerp(8, 6, pop(f, six + 6, 10))} s={1.8} />
      <Cast who="gsTrucker" pose={act(f, [[s8, 'idle', 'smiling'], [delivered, 'holdUp', 'smiling']])} at={P(860, 1340, 0.8)} f={f} flip o={pop(f, truck, 8)} />
      <Fly f={f} a={six} n={3} x0={200} y0={1160} x1={830} y1={1000} />
      <Badge x={200} y={1080} t="6¢" c={CREAM} s={0.6} o={pop(f, six, 8)} />
      <Grade id="c1-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'card') {
    // # about 8¢ goes to the card company, because you paid by card: your card at the pump slot, eight cents zip into it
    return <Shot cam={still()}>
      <Forecourt id="c2" pumps={false} />
      <Pump x={300} y={1400} s={1.2} id="c2-p" dollars="37.32" gallons="12.000 GAL" hose={false} />
      <Card x={lerp(820, 640, pop(f, card, 12))} y={880} s={1.1} r={-8} />
      <Stack x={780} y={1360} n={lerp(6, 3, pop(f, eight + 6, 10))} s={1.8} />
      <Fly f={f} a={eight} n={4} x0={760} y0={1220} x1={640} y1={900} />
      <Badge x={780} y={1140} t="8¢" c={BLUE} tc="#FFFFFF" s={0.6} o={pop(f, eight, 8)} />
      <Cast who="hero" pose={act(f, [[s9, 'holdUp', 'neutral'], [paid9, 'shrug', 'worried']])} at={P(560, 1400, 0.82)} f={f} />
      <Grade id="c2-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'running') {
    // # more goes to the lights, the staff, and the pumps: coins hop to the canopy lights, the clerk, and a pump in turn
    return <Shot cam={still()}>
      <Forecourt id="c3" />
      <Glow id="c3-lt" x={540} y={600} r={400} c="#FFF8D8" o={0.6 * pop(f, lights, 8)} />
      <Stack x={540} y={1360} n={lerp(3, 1.4, pop(f, pumps + 6, 10))} s={2.0} />
      <Fly f={f} a={lights} n={2} x0={540} y0={1260} x1={540} y1={620} />
      <Cast who="gsCashier" pose={act(f, [[staff, 'holdUp', 'smiling']])} at={P(870, 1390, 0.8)} f={f} flip o={pop(f, staff - 6, 8)} />
      <Fly f={f} a={staff} n={2} x0={540} y0={1260} x1={860} y1={1000} />
      <Fly f={f} a={pumps} n={2} x0={540} y0={1260} x1={380} y1={900} />
      <Glow id="c3-pm" x={380} y={900} r={160} c="#7CFFB8" o={0.5 * pop(f, pumps, 8)} />
      <Grade id="c3-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'left') {
    // # what's left is about 13¢ a gallon: one small stack sits alone on the counter
    return <Shot cam={still()}>
      <StoreInside id="c4" />
      <Cast who="gsCashier" pose={act(f, [[s11, 'shrug', 'neutral']])} at={P(780, 1300, 0.95)} f={f} />
      <Till x={760} y={1300} s={0.9} id="c4-t" />
      <rect x={60} y={1180} width={440} height={30} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} />
      <Stack x={280} y={1180} n={2} s={1.4} />
      <Badge x={280} y={940} t="13¢" c={GOLD} s={0.75} o={pop(f, thirteen, 8)} />
      <Sparkle x={280} y={1100} t={span(f, left, left + 16)} />
      <Grade id="c4-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
    </Shot>
  }
  // # on your 12 gallons, that's about $1.56: twelve little stacks slide together into one, $1.56
  const m = easeInOut(span(f, dollar - 6, fiftysix + 4))
  return <Shot cam={still()}>
    <StoreInside id="c5" />
    <rect x={20} y={1260} width={1040} height={40} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} /><rect x={40} y={1300} width={1000} height={200} fill="#A8764A" stroke={INK} strokeWidth={6} />
    {/* # twelve small 13¢ stacks (one per gallon) slide together into one tall $1.56 stack */}
    {Array.from({ length: 12 }, (_, k) => <Stack key={k} x={lerp(90 + k * 62, 400, m)} y={1262} n={lerp(2, 12, m)} s={1.0} o={k === 0 ? pop(f, twelve - 6, 6) : pop(f, twelve - 6 + k * 2, 6) * (1 - m)} />)}
    <Badge x={400} y={860} t="$1.56" c={GOLD} s={0.9} o={pop(f, fiftysix - 4, 8)} />
    <Cast who="hero" pose={act(f, [[s12, 'think', 'thinking'], [fiftysix, 'shock', 'shocked']])} at={P(860, 1560, 0.95)} f={f} flip />
    <Grade id="c5-g" tint="#FFF0C8" tintO={0.05} vig={0.26} />
  </Shot>
}

// ============================================================ INSIDE: coffee and a snack, half of drivers go inside, the real business (s13–s15)
const GsInside: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), inside = c('s13:inside'), coffee = c('s13:coffee'), snack = c('s13:snack')
  const s14 = c('s14'), half = c('s14:half'), drivers = c('s14:drivers'), fill = c('s14:fill'), inside14 = c('s14:inside')
  const s15 = c('s15'), real = c('s15:real'), business = c('s15:business')
  const shot = cut(f, [[s13, 'shop'], [s14, 'crowd'], [s15, 'till']])

  if (shot === 'shop') {
    // # then you go inside for a coffee and a snack: you walk to the coffee bar (it glows), then grab a snack from the aisle
    const x = lerp(1000, 300, easeInOut(span(f, s13, coffee))) + lerp(0, 240, easeInOut(span(f, coffee + 8, snack + 6)))
    return <Shot cam={still()}>
      <StoreInside id="i1" coffee={pop(f, coffee, 8)} snacks={pop(f, snack, 8)} />
      <Cast who="hero" pose={act(f, [[s13, 'walkA', 'smiling', 'walkB', 12], [coffee - 4, 'hold', 'smiling'], [snack, 'holdUp', 'smiling']])} at={P(x, 1440, 1.0)} f={f} />
      <g opacity={pop(f, coffee, 8)} transform={`translate(${x + 70} 1080)`}><path d="M-26 -40 h52 l-8 70 h-36 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-28} y={-52} width={56} height={14} rx={5} fill={COFFEE} stroke={INK} strokeWidth={4} /></g>
      <g opacity={pop(f, snack, 8)} transform={`translate(${x - 80} 1020)`}><rect x={-36} y={-50} width={72} height={100} rx={12} fill={GOLD} stroke={INK} strokeWidth={5} /><circle r={16} fill={CHERRY} /></g>
      <Grade id="i1-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'crowd') {
    // # more than half of drivers who fill up go inside too: four of seven drivers leave their pumps and walk into the store
    const who = ['gsDriverA', 'gsDriverB', 'hero', 'gsDriverA', 'gsDriverB', 'hero', 'gsDriverA'] as const
    return <Shot cam={still()}>
      <Forecourt id="i2" door={pop(f, drivers, 10)} />
      <Car x={200} y={1500} s={0.5} c={BLUE} id="i2-c1" /><Car x={560} y={1520} s={0.5} c={GREEN} id="i2-c2" /><Car x={900} y={1500} s={0.5} c={CHERRY} id="i2-c3" />
      {who.map((w, k) => { const goes = k < 4, t = goes ? easeInOut(span(f, drivers + k * 6, inside14 + 10 + k * 4)) : 0, x0 = 160 + k * 125
        return <Cast key={k} who={k === 2 ? 'gsDriverB' : w} pose={act(f, [[s14, 'idle', 'neutral'], ...(goes ? [[drivers + k * 6, 'walkA', 'smiling', 'walkB', 12] as never] : [])])}
          at={P(lerp(x0, 710, t), lerp(1380, 960, t), lerp(0.6, 0.38, t))} f={f} o={1 - pop(f, inside14 + 16 + k * 4, 8) * (goes ? 1 : 0)} /> })}
      <Badge x={540} y={330} t="57%" c={GOLD} s={0.7} o={pop(f, half, 8)} />
      <Grade id="i2-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  // # and that's where the real business is: the till drawer slides open full of coins, the clerk beams
  return <Shot cam={still()}>
    <StoreInside id="i3" coffee={1} food={1} drinks={1} snacks={1} />
    <Cast who="gsCashier" pose={act(f, [[s15, 'present', 'smiling'], [business, 'celebrate', 'smiling']])} at={P(540, 1300, 1.0)} f={f} />
    <Till x={540} y={1300} s={1.0} id="i3-t" open={pop(f, real, 12)} />
    <Sparkle x={560} y={1240} t={span(f, business, business + 18)} />
    <Grade id="i3-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
  </Shot>
}

// ============================================================ SPLIT: gas = 2/3 of sales, under 40% of what they earn; 60%+ from inside (s16–s18)
const GsSplit: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), almost = c('s16:almost'), twothirds = c('s16:twothirds'), sell = c('s16:sell')
  const s17 = c('s17'), less = c('s17:less'), forty = c('s17:forty'), earn = c('s17:earn')
  const s18 = c('s18'), sixty = c('s18:sixty'), store = c('s18:store'), coffee = c('s18:coffee'), food = c('s18:food'), drinks = c('s18:drinks'), snacks = c('s18:snacks')
  const shot = cut(f, [[s16, 'sales'], [s17, 'earn'], [s18, 'store'], [coffee, 'shelves']])

  // # a fuel-drop icon and a shopping-basket icon (drawn) for the pie parts
  const Drop = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -60 Q-44 0 -40 24 Q-36 60 0 60 Q36 60 40 24 Q44 0 0 -60 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /></g>
  const Basket = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 -10 H50 L38 50 H-38 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-30 -10 Q0 -60 30 -10" fill="none" stroke={INK} strokeWidth={6} /><circle cx={-14} cy={-22} r={12} fill={CHERRY} stroke={INK} strokeWidth={3} /><rect x={4} y={-34} width={18} height={26} rx={4} fill={GOLD} stroke={INK} strokeWidth={3} /></g>

  if (shot === 'sales') {
    // # gas is almost two-thirds of everything gas stations sell: a big sales pie; the fuel slice sweeps round to two-thirds
    return <Shot cam={still()}>
      <Forecourt id="t1" />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFF8EE" opacity={0.6} />
      <Pie x={540} y={860} r={340} a={0.65} t={easeOut(span(f, almost - 4, twothirds + 12))} ca={FUEL} cb={MINTP} id="t1-pie" />
      <Drop x={700} y={980} s={1.1} /><g opacity={pop(f, sell, 8)}><Basket x={400} y={700} s={1.0} /></g>
      <Badge x={540} y={330} t="2/3 = GAS" c={FUEL} s={0.7} o={pop(f, twothirds, 8)} />
      <Grade id="t1-g" tint="#FFF0C8" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (shot === 'earn') {
    // # but it brings in less than 40% of what they earn on their sales: a second pie, the fuel slice shrinks back under 40%
    const a = lerp(0.65, 0.388, easeInOut(span(f, less - 4, forty + 10)))
    return <Shot cam={still()}>
      <Forecourt id="t2" />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFF8EE" opacity={0.6} />
      <Pie x={540} y={860} r={340} a={a} ca={FUEL} cb={MINTP} id="t2-pie" />
      <Drop x={lerp(700, 650, easeInOut(span(f, less, forty)))} y={lerp(980, 720, easeInOut(span(f, less, forty)))} s={1.1} /><Basket x={400} y={980} s={1.0} />
      <g opacity={pop(f, earn, 8)}><Coin x={260} y={500} s={1.1} /><Coin x={820} y={500} s={1.1} /></g>
      <Badge x={540} y={330} t="UNDER 40%" c={FUEL} s={0.7} o={pop(f, forty, 8)} />
      <Grade id="t2-g" tint="#FFF0C8" tintO={0.04} vig={0.2} />
    </Shot>
  }
  if (shot === 'store') {
    // # more than 60% comes from inside the store: the store slice lifts out of the pie and glows
    const up = easeOut(span(f, store - 6, store + 14))
    return <Shot cam={still()}>
      <Forecourt id="t3" door={1} />
      <rect x={0} y={0} width={SW} height={1920} fill="#FFF8EE" opacity={0.6} />
      <Pie x={540} y={860} r={340} a={0.388} ca={FUEL} cb={MINTP} id="t3-pie" />
      <g transform={`translate(${lerp(0, -30, up)} ${lerp(0, -30, up)})`}><Glow id="t3-gl" x={420} y={900} r={300} c={MINTP} o={0.5 * up} /><Basket x={400} y={940} s={1.2} /></g>
      <Badge x={540} y={330} t="60%+ INSIDE" c={MINTP} s={0.7} o={pop(f, sixty, 8)} />
      <Grade id="t3-g" tint="#FFF0C8" tintO={0.04} vig={0.2} />
    </Shot>
  }
  // # the coffee, the hot food, the drinks, the snacks: inside, each one lights up on its word
  return <Shot cam={still()}>
    <StoreInside id="t4" coffee={pop(f, coffee, 8)} food={pop(f, food, 8)} drinks={pop(f, drinks, 8)} snacks={pop(f, snacks, 8)} />
    <Cast who="gsCashier" pose={act(f, [[coffee, 'present', 'smiling'], [drinks, 'point', 'smiling']])} at={P(540, 1440, 0.85)} f={f} />
    <Sparkle x={190} y={420} t={span(f, coffee, coffee + 16)} /><Sparkle x={540} y={520} t={span(f, food, food + 16)} />
    <Sparkle x={890} y={700} t={span(f, drinks, drinks + 16)} /><Sparkle x={540} y={960} t={span(f, snacks, snacks + 16)} />
    <Grade id="t4-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
  </Shot>
}

// ============================================================ SIGN: the giant sign shows gas, not coffee; gas gets you to stop; the store makes the money (s19–s21)
const GsSign: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), giant = c('s19:giant'), sign = c('s19:sign'), gas = c('s19:gas'), not = c('s19:not'), coffee = c('s19:coffee')
  const s20 = c('s20'), stop = c('s20:stop')
  const s21 = c('s21'), store = c('s21:store'), money = c('s21:money')
  const shot = cut(f, [[s19, 'sign'], [not, 'nocoffee'], [s20, 'stop'], [s21, 'money']])

  if (shot === 'sign') {
    // # that's why the giant sign out front shows the price of gas: the price sign grows tall, its digits light up; you look up at it
    return <Shot cam={still()}>
      <Forecourt id="g1" signBig={pop(f, giant, 14)} />
      <Glow id="g1-sg" x={150} y={600} r={260} c="#7CFFB8" o={0.4 * pop(f, gas, 8)} />
      <Cast who="hero" pose={act(f, [[s19, 'idle', 'neutral'], [sign, 'lookFar', 'thinking']])} at={P(560, 1390, 0.8)} f={f} />
      <Grade id="g1-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'nocoffee') {
    // # not the price of coffee: a coffee cup floats up beside the sign and gets crossed out — no coffee price on the sign
    return <Shot cam={still()}>
      <Forecourt id="g2" signBig={1} />
      <g transform="translate(470 560)" opacity={pop(f, coffee - 6, 8)}><path d="M-60 -90 h120 l-18 160 h-84 Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-66} y={-118} width={132} height={32} rx={10} fill={COFFEE} stroke={INK} strokeWidth={6} /><path d="M60 -50 q46 10 0 60" stroke={INK} strokeWidth={7} fill="none" /></g>
      {/* # see-through "no" ring so the crossed-out cup stays visible */}
      <g transform="translate(470 540)" opacity={pop(f, coffee + 6, 8)}><circle r={160} fill="none" stroke={CHERRY} strokeWidth={22} /><path d="M-113 113 L113 -113" stroke={CHERRY} strokeWidth={22} strokeLinecap="round" /></g>
      <Cast who="hero" pose={act(f, [[not, 'crossNoA', 'smiling', 'crossNoB', 14]])} at={P(700, 1390, 0.8)} f={f} />
      <Grade id="g2-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'stop') {
    // # the gas gets you to stop: a car turns in off the road and brakes at the pump
    const t = easeOut(span(f, s20 - 6, stop + 6))
    return <Shot cam={still()}>
      <Forecourt id="g3" />
      <Car x={lerp(-300, 520, t)} y={lerp(1700, 1420, t)} s={lerp(0.9, 0.7, t)} c={GREEN} id="g3-car" />
      <g opacity={pop(f, stop, 6) * (1 - pop(f, stop + 14, 8))}>{[0, 1, 2].map((k) => <path key={k} d={`M${180 - k * 40} ${1380 - k * 30} h-60`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}</g>
      <Grade id="g3-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  // # the store makes the money: inside, the till drawer opens, coins pour in
  return <Shot cam={still()}>
    <StoreInside id="g4" coffee={1} food={1} />
    <Cast who="gsCashier" pose={act(f, [[s21, 'idle', 'smiling'], [money, 'celebrate', 'smiling']])} at={P(540, 1300, 1.0)} f={f} />
    <Till x={540} y={1300} s={1.0} id="g4-t" open={pop(f, store, 12)} />
    <Fly f={f} a={store} n={6} x0={200} y0={900} x1={560} y1={1240} />
    <Sparkle x={560} y={1240} t={span(f, money, money + 18)} />
    <Grade id="g4-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
  </Shot>
}

// ============================================================ END: next time you fill up, it's selling you the walk inside; CTA (s22–s24)
const GsEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), fill = c('s22:fill'), remember = c('s22:remember')
  const s23 = c('s23'), isnt = c("s23:isn't"), gas = c('s23:gas#2'), selling2 = c('s23:selling#2'), walk = c('s23:walk'), inside = c('s23:inside')
  const s24 = c('s24'), valuable = c('s24:valuable')
  const shot = cut(f, [[s22, 'pump'], [s23, 'notgas'], [selling2, 'walk'], [s24, 'wave']])

  if (shot === 'pump') {
    // # so next time you fill up, remember: you at the pump again, finger up
    return <Shot cam={still()}>
      <Forecourt id="z1" pumps={false} />
      <Pump x={260} y={1400} s={1.15} id="z1-p" dollars="37.32" hose={false} />
      <Car x={780} y={1420} s={0.85} c={PURPLE} id="z1-car" />
      <Cast who="hero" pose={act(f, [[s22, 'nozzle', 'neutral'], [remember, 'pointUp', 'smiling']])} at={P(520, 1400, 0.9)} f={f} />
      <Grade id="z1-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'notgas') {
    // # the gas station isn't really selling you gas: the pump's fuel drop gets a cross
    return <Shot cam={still()}>
      <Forecourt id="z2" pumps={false} />
      <Pump x={360} y={1400} s={1.25} id="z2-p" dollars="37.32" hose={false} />
      <Cross x={680} y={800} s={0.8} o={pop(f, isnt, 8)} />
      <Cast who="hero" pose={act(f, [[s23, 'idle', 'neutral'], [gas, 'shrug', 'smiling']])} at={P(800, 1400, 0.85)} f={f} flip />
      <Grade id="z2-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  if (shot === 'walk') {
    // # it's selling you the walk inside: golden footprints light up from the pump to the glowing door as you walk them
    const t = easeInOut(span(f, walk - 6, inside + 14))
    return <Shot cam={still()}>
      <Forecourt id="z3" door={pop(f, walk, 10)} />
      <Steps t={t} x0={420} y0={1360} x1={710} y1={960} n={9} />
      <Cast who="hero" pose={act(f, [[selling2, 'walkA', 'smiling', 'walkB', 12]])} at={P(lerp(420, 700, t), lerp(1390, 980, t), lerp(0.8, 0.5, t))} f={f} />
      <Grade id="z3-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
    </Shot>
  }
  // # follow for more valuable insights: you step back out with your coffee and wave
  return <Shot cam={still()}>
    <Forecourt id="z4" door={1} />
    <Cast who="hero" pose={act(f, [[s24, 'hold', 'smiling'], [valuable, 'waveA', 'smiling', 'waveB', 14]])} at={P(560, 1390, 0.85)} f={f} />
    <g transform="translate(470 1110)"><path d="M-22 -34 h44 l-7 60 h-30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-24} y={-44} width={48} height={12} rx={4} fill={COFFEE} stroke={INK} strokeWidth={4} /></g>
    <Grade id="z4-g" tint="#FFF0C8" tintO={0.05} vig={0.24} />
  </Shot>
}

export const STORYGAS = [
  makePiece('gs-hook', 'Story Short (gas station): the pump digits racing to $37 as bills stream from your hand into the pump; the clerk at the till catching just two coins (<$2); the whole sunny station with a question over the store; the store door glowing and golden footprints from your pump to the door',
    { canvas: 'tall', mood: 'light', Component: GsHook,
      beats: [...beat('s1', ['', 'spent', 'thirtyseven', 'gas']), ...beat('s2', ['', 'kept', 'less', 'two']), ...beat('s3', ['', 'how', 'stay', 'business']), ...beat('s4', ['', 'counting', 'walking', 'inside'])],
      scenes: [S('s1', 'pump', ['forecourt', 'canopy', 'store', 'pump', 'car', 'you', 'bills']), S('s2', 'till', ['store inside', 'fridges', 'coffee bar', 'till', 'clerk', 'coins', 'badge']),
        S('s3', 'how', ['forecourt', 'canopy', 'price sign', 'store', 'car', 'you', 'question']), S('s4', 'door', ['forecourt', 'glowing door', 'footprints', 'clerk', 'you'])],
      sfx: [] }),
  makePiece('gs-pump', 'Story Short (gas station): you filling up as the car gauge swings to full and the pump shows 12.000 gal at $3.11; a big gallon jug of fuel with a thin layer of coins on top (+35¢); the clerk grinning by a 35¢ coin tower; bills in envelopes fluttering down around it',
    { canvas: 'tall', mood: 'light', Component: GsPump,
      beats: [...beat('s5', ['', 'pumped', 'twelve', 'gallons', 'three', 'each']), ...beat('s6', ['', 'gallon', 'adds', 'thirtyfive', 'paid', 'fuel']), ...beat('s7', ['', 'lot', 'but', 'bills', 'pay'])],
      scenes: [S('s5', 'fill', ['forecourt', 'pump', 'display', 'car', 'gauge', 'you']), S('s6', 'jug', ['forecourt', 'gallon jug', 'fuel', 'coins', 'badge', 'clerk']),
        S('s7', 'a lot', ['store inside', 'till', 'clerk', 'coin tower', 'badge']), S('s7:but', 'bills', ['store inside', 'till', 'clerk', 'coin tower', 'envelopes'])],
      sfx: [] }),
  makePiece('gs-costs', 'Story Short (gas station): the tanker rolling in as 6¢ hops to its driver; your card at the pump as 8¢ zips into it; coins hopping to the canopy lights, the clerk and a pump; 13¢ left alone on the counter; twelve little stacks sliding into one ($1.56)',
    { canvas: 'tall', mood: 'light', Component: GsCosts,
      beats: [...beat('s8', ['', 'six', 'truck', 'delivered']), ...beat('s9', ['', 'eight', 'card', 'company', 'paid']), ...beat('s10', ['', 'lights', 'staff', 'pumps']),
        ...beat('s11', ['', 'left', 'thirteen']), ...beat('s12', ['', 'twelve', 'dollar', 'fiftysix'])],
      scenes: [S('s8', 'truck', ['forecourt', 'tanker', 'trucker', 'coins', 'badge']), S('s9', 'card', ['forecourt', 'pump', 'card', 'coins', 'badge', 'you']),
        S('s10', 'running', ['forecourt', 'canopy lights', 'clerk', 'pump', 'coins']), S('s11', '13¢', ['store inside', 'counter', 'stack', 'badge', 'clerk', 'till']),
        S('s12', '$1.56', ['store inside', 'counter', 'twelve stacks', 'badge', 'you'])],
      sfx: [] }),
  makePiece('gs-inside', 'Story Short (gas station): you walking to the glowing coffee bar and grabbing a snack; four of seven drivers leaving their pumps for the store door (57%); the till drawer sliding open full of coins as the clerk beams',
    { canvas: 'tall', mood: 'light', Component: GsInside,
      beats: [...beat('s13', ['', 'inside', 'coffee', 'snack']), ...beat('s14', ['', 'half', 'drivers', 'fill', 'inside']), ...beat('s15', ['', 'real', 'business'])],
      scenes: [S('s13', 'shop', ['store inside', 'coffee bar', 'snack aisle', 'you', 'cup', 'snack']), S('s14', 'drivers', ['forecourt', 'cars', 'drivers', 'door', 'badge']),
        S('s15', 'till', ['store inside', 'till', 'coins', 'clerk'])],
      sfx: [] }),
  makePiece('gs-split', 'Story Short (gas station): a big sales pie whose fuel slice sweeps to two-thirds; the same pie with the fuel slice shrinking under 40% of earnings; the store slice lifting out and glowing (60%+); inside, the coffee, hot food, drinks and snacks lighting up one by one',
    { canvas: 'tall', mood: 'light', Component: GsSplit,
      beats: [...beat('s16', ['', 'almost', 'twothirds', 'sell']), ...beat('s17', ['', 'less', 'forty', 'earn']), ...beat('s18', ['', 'sixty', 'store', 'coffee', 'food', 'drinks', 'snacks'])],
      scenes: [S('s16', 'sales pie', ['forecourt', 'pie', 'drop', 'basket', 'badge']), S('s17', 'earnings pie', ['forecourt', 'pie', 'drop', 'basket', 'coins', 'badge']),
        S('s18', 'store slice', ['forecourt', 'pie', 'glowing slice', 'basket', 'badge']), S('s18:coffee', 'shelves light', ['store inside', 'coffee bar', 'hot food', 'fridges', 'snacks', 'clerk'])],
      sfx: [] }),
  makePiece('gs-sign', 'Story Short (gas station): the giant price sign growing and lighting up as you look up; a coffee cup beside the sign crossed out; a car turning in and braking at the pump; the till opening as coins pour in',
    { canvas: 'tall', mood: 'light', Component: GsSign,
      beats: [...beat('s19', ['', 'giant', 'sign', 'gas', 'not', 'coffee']), ...beat('s20', ['', 'stop']), ...beat('s21', ['', 'store', 'money'])],
      scenes: [S('s19', 'sign', ['forecourt', 'giant price sign', 'you']), S('s19:not', 'no coffee', ['forecourt', 'sign', 'coffee cup', 'cross', 'you']),
        S('s20', 'stop', ['forecourt', 'car', 'brake lines']), S('s21', 'money', ['store inside', 'till', 'coins', 'clerk'])],
      sfx: [] }),
  makePiece('gs-end', 'Story Short (gas station): you at the pump again with a finger up; the pump crossed out; golden footprints lighting from the pump to the glowing store door as you walk them; you stepping back out with a coffee and waving',
    { canvas: 'tall', mood: 'light', Component: GsEnd,
      beats: [...beat('s22', ['', 'fill', 'remember']), ...beat('s23', ['', "isn't", 'gas#2', 'selling#2', 'walk', 'inside']), ...beat('s24', ['', 'valuable', 'insights'])],
      scenes: [S('s22', 'pump', ['forecourt', 'pump', 'car', 'you']), S('s23', 'not gas', ['forecourt', 'pump', 'cross', 'you']),
        S('s23:selling#2', 'walk inside', ['forecourt', 'footprints', 'glowing door', 'you']), S('s24', 'wave', ['forecourt', 'store', 'coffee', 'you'])],
      sfx: [] }),
]
