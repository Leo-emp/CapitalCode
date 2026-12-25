// ============================================================
// STORY SHORT — "Why Your Uber Costs More When It Rains" (2026-12-03, job 20261203-1740_why-your-uber-costs-more-when-it-rains)
// "You" story. Hook by the owner (Friday night with friends → rain → ride app → price way higher → "what is making you pay
// way more?"); body = the old 11-18 explainer script with the owner's demand wording. No CTA.
// Cast: our usual hero as YOU, ubFriendA/ubFriendB (your friends), ubDriver (driver at home, red hoodie), ubDriver2,
// ubCoupleA/B (take the bus), ubTaxi (taxi driver), ubWet (soaked rider in the taxi queue).
// Fresh sets (see props.tsx): Luca's restaurant at night, a neon shop street, the ride app, a sunny-vs-rainy split,
// a New York skyline, request stacks, a car park of the few nearby drivers, a rider/driver balance, a weather map,
// a hex surge map turning orange then red, a café window + bus stop, the driver's amber living room, a convoy of cars,
// Toronto's tower at morning, driver rows, a pickup with a stopwatch, a taxi rank + meter, a taxi queue in the rain,
// a calm street two blocks away, a bus shelter with a clock, and the tug of war for the few drivers.
// Still cameras; motion only on cues. Rain = still streaks. Nothing covers anything.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, LightPool, Grade, Cone, BigHand, Crowd, type At } from '../story/kit'
import {
  SW, SH, INK, NEON, WARM, TEAL, RED, ORANGE, BB, IN, Grad, Glow, Rain, NightSky, WetRoad, Pavement, Restaurant, ShopRow, Lamp, Umbrella,
  RideCar, Taxi, Bus, Shelter, Phone, BusyCorner, Brownstones, Station, QuietStreet, CarDash, ResearchDesk, CityMap, Heat, MapTiles, HexMap, NYSkyline, TOSkyline, DriverRoom, Sofa, Mug, Keys, Stopwatch, Clock, Asker, PriceTag, Meter, Rope,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// # the neon street at night: sky, shop row, pavement, wet road with light reflections, lamps, parked cars. rain 0..1
const NeonStreet: React.FC<{ id: string; rain?: number; shopY?: number; roadY?: number; cars?: boolean }> = ({ id, rain = 1, shopY = 1180, roadY = 1330, cars = true }) => (
  <g>
    <NightSky id={id} h={shopY - 300} clouds={rain} />
    <rect x={0} y={shopY - 640} width={SW} height={360} fill="#3A2A52" />
    <ShopRow y={shopY} />
    <Pavement y={shopY} h={roadY - shopY} />
    <WetRoad y={roadY} lights={rain > 0.2 ? [[145, NEON.pink], [415, NEON.teal], [675, NEON.amber], [945, NEON.lime]] : []} />
    <Lamp x={60} y={shopY + 20} h={760} /><Lamp x={1020} y={shopY + 20} h={760} flip />
    {cars && <g><RideCar x={230} y={roadY + 240} s={0.8} c="#6A5A8A" /><RideCar x={860} y={roadY + 300} s={0.85} c="#3E7A8A" dir={-1} /></g>}
  </g>
)
// # outside Luca's in the rain: the restaurant you just left, its pavement and the wet road — your waiting spot all night
const LucaStreet: React.FC<{ id: string }> = ({ id }) => (
  <g><NightSky id={id} h={900} clouds={1} /><Restaurant x={540} y={1260} s={1.0} /><Pavement y={1260} h={160} />
    <WetRoad y={1420} lights={[[240, WARM], [540, NEON.amber], [840, WARM]]} /><Lamp x={40} y={1270} h={760} /><Lamp x={1040} y={1270} h={760} flip />
    <LightPool id={`${id}-l`} x={540} y={1400} rx={420} ry={110} color={WARM} o={0.4} /></g>
)
// # soft neon bokeh for phone close-ups (out-of-focus street behind)
const Bokeh: React.FC<{ id: string; tone?: 'night' | 'day' }> = ({ id, tone = 'night' }) => (
  <g><Grad id={id} top={tone === 'night' ? '#3A2458' : '#9AD0F0'} mid={tone === 'night' ? '#5A3470' : '#C8E4F4'} bottom={tone === 'night' ? '#2A1E38' : '#F4E8D0'} />
    {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={180 + ((k * 331) % 1500)} r={50 + ((k * 37) % 90)}
      fill={tone === 'night' ? [NEON.pink, NEON.teal, NEON.amber, '#FFFFFF', NEON.lime][k % 5] : ['#FFFFFF', '#FFE6A0', '#BFE6FF'][k % 3]} opacity={tone === 'night' ? 0.16 : 0.3} />)}
  </g>
)
// # raindrops sitting on glass (still)
const Drops: React.FC<{ n?: number; x0?: number; x1?: number; y0?: number; y1?: number; o?: number }> = ({ n = 30, x0 = 0, x1 = SW, y0 = 0, y1 = SH, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const q = (k * 7717) % 9973, x = x0 + (q % Math.max(1, x1 - x0)), y = y0 + ((q * 11) % Math.max(1, y1 - y0)), r = 6 + (k % 4) * 4
    return <g key={k}><ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill="#FFFFFF" opacity={0.25} stroke="#FFFFFF" strokeWidth={1.5} strokeOpacity={0.5} /><circle cx={x - r * 0.3} cy={y - r * 0.4} r={r * 0.3} fill="#FFFFFF" opacity={0.7} /></g> })}</g>
)

// ============================================================ HOOK — Friday night, the rain, the price (s1–s3)
const UbHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), friday = c('s1:friday'), friends = c('s1:friends'), ready = c("s1:ready"), home = c('s1:home')
  const s2 = c('s2'), raining = c('s2:raining'), you2 = c('s2:you'), phone2 = c('s2:phone'), open = c('s2:open'), app = c('s2:app')
  const s3 = c('s3'), prices = c('s3:prices'), higher = c('s3:higher'), usual = c('s3:usual'), same = c('s3:same'), same2 = c('s3:same#2'), route = c('s3:route'), so3 = c('s3:so'), pay = c('s3:pay'), more = c('s3:more')
  const shot = cut(f, [[s1, 'night'], [ready, 'bye'], [s2, 'rain'], [you2, 'phone'], [open, 'app'], [s3, 'price'], [same, 'same'], [so3, 'ask']])

  if (shot === 'night') {
    // # Friday night: you and your two friends laughing outside Luca's, string lights, warm windows, the street still dry
    return <Shot cam={{ x: 540, y: lerp(990, 960, easeInOut(span(f, s1, ready))), z: 1.04 }}>
      <NightSky id="h1s" h={900} clouds={0.3} />
      <Restaurant x={540} y={1260} s={1.0} />
      <Pavement y={1260} h={160} />
      <rect x={0} y={1420} width={SW} height={500} fill="#3A3448" />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 240 + 40} y={1700} width={130} height={14} rx={7} fill="#E8E2F0" opacity={0.6} />)}
      <Lamp x={40} y={1270} h={760} /><Lamp x={1040} y={1270} h={760} flip />
      <LightPool id="h1-l" x={540} y={1400} rx={420} ry={120} color={WARM} o={0.45} />
      <Cast who="ubFriendA" pose={act(f, [[s1, 'talk', 'smiling'], [friday, 'celebrate', 'smiling'], [friends + 4, 'clapA', 'smiling', 'clapB', 12]])} at={P(250, 1560, 0.95)} f={f} />
      <Cast who="hero" pose={act(f, [[s1, 'idle', 'smiling'], [friday + 6, 'talk', 'smiling'], [friends, 'hug', 'smiling']])} at={P(540, 1580, 1.0)} f={f} />
      <Cast who="ubFriendB" pose={act(f, [[s1, 'pockets', 'smiling'], [friends - 4, 'thumbsUp', 'smiling']])} at={P(820, 1560, 0.95)} f={f} flip />
      <Grade id="h1-g" tint="#FFB86B" tintO={0.08} vig={0.42} />
    </Shot>
  }
  if (shot === 'bye') {
    // # ready to go home: your friends head off down the street waving; you wave back on the pavement
    const w = easeInOut(span(f, ready, s2 + 6))
    return <Shot cam={still()}>
      <NeonStreet id="h2" rain={0} cars={false} />
      <RideCar x={810} y={1420} s={1.3} c="#3E7A8A" dir={-1} lights={false} />{/* # owner 12-04: car parked back at the far kerb, not under your feet */}
      <Cast who="ubFriendA" pose={act(f, [[ready, 'waveA', 'smiling', 'waveB', 12]])} at={P(lerp(300, 170, w), 1440, 0.62)} f={f} flip />
      <Cast who="ubFriendB" pose={act(f, [[ready, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(420, 290, w), 1450, 0.62)} f={f} flip />
      <Cast who="hero" pose={act(f, [[ready, 'waveA', 'smiling', 'waveB', 12], [home, 'pockets', 'smiling']])} at={P(780, 1640, 1.0)} f={f} />
      <Grade id="h2-g" tint="#FFB86B" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'rain') {
    // # suddenly it starts raining: the clouds close in, the first streaks, you look up with a hand out, people open umbrellas
    const r = on(f, s2, 30) * 0.5 + on(f, raining, 16) * 0.5
    return <Shot cam={still()}>
      <BusyCorner id="h3" rain={r} />
      <rect width={SW} height={SH} fill="#1E1430" opacity={0.18 * r} />
      <Cast who="ubCoupleA" pose={act(f, [[s2, 'holdUp', 'worried']])} at={P(170, 1350, 0.6)} f={f} />
      <Umbrella x={196} y={1180} s={0.62} c={NEON.teal} open={on(f, raining, 14)} />
      <Cast who="ubCoupleB" pose={act(f, [[s2, 'lookFar', 'worried'], [raining, 'shock', 'shocked']])} at={P(850, 1350, 0.6)} f={f} flip />{/* # owner 12-04: moved clear of your head */}
      <Cast who="hero" pose={act(f, [[s2, 'lookFar', 'neutral'], [s2 + 10, 'offer', 'worried'], [raining, 'shock', 'shocked']])} at={P(540, 1680, 1.05)} f={f} />
      <Rain amt={r} ground={1360} seed={3} />
      <Grade id="h3-g" tint="#9A8AFF" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'phone') {
    // # you duck under the awning and take out your phone; rain pours past the awning edge
    return <Shot cam={{ x: 540, y: 1100, z: 1.18 }}>
      <LucaStreet id="h4" />
      <Glow id="h4-gl" x={560} y={1220} r={300} c={WARM} o={0.4} />
      <Cast who="hero" pose={act(f, [[you2, 'pockets', 'worried'], [phone2, 'phone', 'neutral']])} at={P(560, 1700, 1.1)} f={f} />
      <Rain amt={0.9} y0={760} ground={1420} seed={5} />
      <Grade id="h4-g" tint="#FFB86B" tintO={0.06} vig={0.48} />
    </Shot>
  }
  if (shot === 'app') {
    // # you open the ride app: your hand, the phone home screen, the app icon tapped, the map opening; drops on the screen
    const opened = on(f, open + 8, 8) > 0.5
    return <Shot cam={still()}>
      <Bokeh id="h5" />
      <Rain amt={0.6} seed={7} />
      <BigHand x={600} y={1500} rot={-6} s={1.5} grip />
      <Phone x={560} y={900} s={1.45} r={-4} screen={opened ? 'map' : 'home'} held />
      {!opened && <circle cx={522} cy={752} r={lerp(10, 70, on(f, open, 8))} fill="#FFFFFF" opacity={0.35 * (1 - on(f, open + 4, 6))} />}
      <Drops n={14} x0={330} x1={790} y0={420} y1={1400} o={0.8} />
      <Grade id="h5-g" tint="#FF8AD0" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'price') {
    // # the price card slides up: the usual fare greys out and the new fare counts up, way higher
    const climb = easeInOut(span(f, prices, usual + 10))
    return <Shot cam={{ x: 540, y: 940, z: lerp(1, 1.08, easeInOut(span(f, s3, same))) }}>
      <Bokeh id="h6" />
      <Rain amt={0.6} seed={9} />
      <BigHand x={600} y={1520} rot={-6} s={1.5} grip />
      <Phone x={560} y={920} s={1.45} r={-4} screen="price" price={lerp(14, 31, climb)} usual={14} held />
      <g opacity={on(f, higher, 8)} transform={`translate(880 ${lerp(980, 820, on(f, higher, 16))})`}><path d="M0 -90 L70 0 H28 V90 H-28 V0 H-70 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
      <Drops n={12} x0={330} x1={790} y0={420} y1={1400} o={0.8} />
      <Grade id="h6-g" tint="#FF8AD0" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'same') {
    // # same ride, same route: a split — a dry evening card on the left, tonight's rainy card on the right; the route line matches
    const m = on(f, same2, 12)
    return <Shot cam={still()}>
      <Bokeh id="h7a" tone="day" />
      <g><rect x={540} y={0} width={540} height={SH} fill="#2A1E38" /><Bokeh id="h7b" /></g>
      <g><defs><clipPath id="h7-c"><rect x={540} y={0} width={540} height={SH} /></clipPath></defs><g clipPath="url(#h7-c)"><Bokeh id="h7c" /><Rain amt={0.8} seed={11} /></g></g>
      <rect x={530} y={0} width={20} height={SH} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <g transform="translate(270 300)"><circle r={70} fill="#FFD23A" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-6} y={-120} width={12} height={30} rx={6} fill="#FFD23A" transform={`rotate(${k * 45})`} />)}</g>
      <g transform="translate(810 300)"><ellipse rx={110} ry={46} fill="#8A7AAA" stroke={INK} strokeWidth={5} /><ellipse cx={-50} cy={-30} rx={60} ry={44} fill="#9A8ABA" stroke={INK} strokeWidth={5} />{[-50, 0, 50].map((dx) => <path key={dx} d={`M${dx} 60 l-10 40`} stroke="#9ACAFF" strokeWidth={7} strokeLinecap="round" />)}</g>
      <Phone x={270} y={1000} s={0.95} screen="route" price={14} usual={14} />
      <Phone x={810} y={1000} s={0.95} screen="route" price={31} usual={14} heat={0.7} />
      <g opacity={m}><path d="M270 1000 H810" stroke={TEAL} strokeWidth={8} strokeDasharray="20 16" /><circle cx={540} cy={1000} r={46} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={540} y={1022} textAnchor="middle" fill={TEAL} style={BB(64)}>=</text></g>
      <Cast who="hero" pose={act(f, [[same, 'shrug', 'worried']])} at={P(540, 1840, 0.7)} f={f} />
      <Grade id="h7-g" tint="#FFFFFF" tintO={0.02} vig={0.38} />
    </Shot>
  }
  // # so, what is making you pay way more? — you under the awning, soaked shoes, staring at the phone; ride cars glide past
  return <Shot cam={{ x: 540, y: 1000, z: lerp(1.02, 1.12, easeInOut(span(f, so3, more + 20))) }}>
    <LucaStreet id="h8" />
    <RideCar x={lerp(-600, 60, easeOut(span(f, so3 - 4, more)))} y={1840} s={1.9} c="#5A4A7A" roof={TEAL} />{/* # owner 12-04: real car size (≈2× a person's scale) */}
    <Cast who="hero" pose={act(f, [[so3, 'phone', 'worried'], [pay, 'shrug', 'shocked']])} at={P(720, 1700, 1.0)} f={f} flip />
    <Rain amt={1} y0={760} ground={1420} seed={13} />
    <Grade id="h8-g" tint="#9A8AFF" tintO={0.06} vig={0.5} />
  </Shot>
}

// ============================================================ ACT 1 — the rush: demand jumps, drivers don't (s4–s10)
const UbRush: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), busy = c('s4:busy'), rain4 = c('s4:rain')
  const s5 = c('s5'), walk5 = c('s5:walk'), suddenly = c('s5:suddenly'), want = c('s5:want'), and5 = c('s5:and'), all5 = c('s5:all'), same5 = c('s5:same')
  const s6 = c('s6'), york = c('s6:york'), researchers = c('s6:researchers'), demand = c('s6:demand'), hour = c('s6:hour'), p22 = c('s6:twenty'), rains = c('s6:rains')
  const s7 = c('s7'), drivers7 = c('s7:drivers'), double = c('s7:double'), moment7 = c('s7:moment')
  const s8 = c('s8'), demand8 = c('s8:demand'), drivers8 = c('s8:drivers'), available = c('s8:available'), thats = c("s8:that's"), raises = c('s8:raises'), price8 = c('s8:price')
  const s9 = c('s9'), weather = c('s9:weather'), its = c("s9:it's"), asking = c('s9:asking'), drivers9 = c('s9:drivers'), free9 = c('s9:free'), nearby9 = c('s9:nearby')
  const s10 = c('s10'), map10 = c('s10:map'), orange = c('s10:orange'), red = c('s10:red')
  const shot = cut(f, [[s4, 'street'], [s5, 'walkers'], [and5, 'phones'], [s6, 'nyc'], [demand, 'stacks'], [s7, 'lot'], [s8, 'gap'], [thats, 'raise'], [s9, 'weather'], [its, 'balance'], [s10, 'map']])

  if (shot === 'street') {
    // # a busy street just as the rain starts: shoppers, a bus, lit shop fronts, the first streaks on the wet road
    const r = on(f, rain4 - 6, 20)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, s4, s5))) }}>
      <BusyCorner id="r1" rain={0.4 + 0.6 * r} />
      <Crowd n={7} x0={40} x1={1040} y={1350} s={0.55} colors={['#7A5A9A', '#3A6A8A', '#9A5A4A', '#5A8A5A', '#8A6A3A']} />
      <Bus x={560} y={1560} s={1.4} />{/* # owner 12-04: real bus size */}
      <Cast who="ubCoupleA" pose={act(f, [[s4, 'walkA', 'smiling', 'walkB', 14], [rain4, 'lookFar', 'worried']])} at={P(160, 1860, 0.8)} f={f} />
      <Cast who="ubCoupleB" pose={act(f, [[s4, 'walkA', 'smiling', 'walkB', 14], [rain4, 'shock', 'shocked']])} at={P(300, 1870, 0.8)} f={f} />
      <Cast who="ubWet" pose={act(f, [[busy, 'carry', 'neutral'], [rain4, 'holdUp', 'worried']])} at={P(900, 1870, 0.8)} f={f} flip />
      <Rain amt={0.3 + 0.7 * r} ground={1360} seed={21} />
      <Grade id="r1-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'walkers') {
    // # people who were happy to walk stop and pull out their phones — one by one, then everyone
    const k0 = [s5, walk5, suddenly, want, want + 6]
    return <Shot cam={still()}>
      <NeonStreet id="r2" rain={1} cars={false} />
      {[['ubFriendA', 140, 'smiling'], ['ubCoupleA', 330, 'smiling'], ['ubWet', 540, 'neutral'], ['ubCoupleB', 740, 'smiling'], ['ubDriver2', 940, 'neutral']].map(([who, x, face], k) =>
        <Cast key={k} who={who as string} pose={act(f, [[s5, 'walkA', face as 'smiling', 'walkB', 14], [k0[k], 'phone', 'worried']])} at={P(x as number, 1720 - (k % 2) * 30, 0.78)} f={f} flip={k > 2} />)}
      {[140, 330, 540, 740, 940].map((x, k) => <Glow key={k} id={`r2-p${k}`} x={x + (k > 2 ? -50 : 50)} y={1720 - (k % 2) * 30 - 330} r={70} c="#9AF2E8" o={0.6 * on(f, k0[k] + 6, 8)} />)}
      <Rain amt={1} ground={1330} seed={23} />
      <Grade id="r2-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'phones') {
    // # and they all want one at the same time: a whole crowd under umbrellas, every phone glowing at once
    const lit = on(f, same5 - 4, 8)
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.05, easeInOut(span(f, and5, s6))) }}>
      <BusyCorner id="r3" />
      {Array.from({ length: 14 }, (_, k) => { const row = Math.floor(k / 7), x = 80 + (k % 7) * 150 + row * 70, y = 1500 + row * 230, s = 0.95 + row * 0.25
        const g = k % 7 === 3 && row === 1 ? 1 : (k * 5) % 14 < 5 ? on(f, and5 + (k % 5) * 5, 8) : lit
        return <g key={k}><Asker x={x} y={y} s={s} c={['#7A5A9A', '#3A6A8A', '#9A5A4A', '#5A8A5A', '#8A6A3A', '#C8503A', '#3A8A7A'][k % 7]} glow={g} />
          {k % 3 === 0 && <Umbrella x={x - 20} y={y - 130 * s} s={0.7 * s} c={[NEON.pink, NEON.teal, NEON.amber][k % 3 ? 1 : (k / 3) % 3 | 0]} />}</g> })}
      <Rain amt={1} ground={1330} seed={25} />
      <Grade id="r3-g" tint="#9A8AFF" tintO={0.05} vig={0.45} />
    </Shot>
  }
  if (shot === 'nyc') {
    // # in New York: the skyline in the rain, a yellow cab and an avenue, researchers' notebooks open on a rainy windowsill
    return <Shot cam={still()}>
      <Brownstones id="r4s" />
      <Taxi x={lerp(560, 680, easeInOut(span(f, s6, demand)))} y={1690} s={1.5} />
      <Cast who="ikLabA" pose={act(f, [[researchers - 6, 'read', 'thinking']])} at={P(140, 1880, 0.72)} f={f} />
      <Umbrella x={176} y={1600} s={0.7} c={NEON.teal} />
      <Rain amt={1} ground={1370} seed={27} />
      <Grade id="r4-g" tint="#9A8AFF" tintO={0.05} vig={0.45} />
    </Shot>
  }
  if (shot === 'stacks') {
    // # demand for rides per hour up about 22%: the researchers' desk at night — two card stacks of ride requests (dry hour vs rainy hour), hourglass, the window rain
    const card = (k: number, x: number, hot: boolean, o = 1) => <g key={k} opacity={o} transform={`translate(${x} ${1480 - (k + 1) * 64})`}><rect x={-120} y={0} width={240} height={58} rx={12} fill={hot ? '#FFE0E8' : '#F6F4FA'} stroke={INK} strokeWidth={4} /><rect x={-104} y={16} width={40} height={26} rx={7} fill={INK} /><rect x={-52} y={22} width={130} height={12} rx={6} fill="#C8C2D8" /></g>
    return <Shot cam={still()}>
      <ResearchDesk id="r5" />
      <Cast who="ikLabA" pose={act(f, [[demand - 4, 'present', 'neutral'], [p22, 'point', 'smiling']])} at={P(100, 1900, 0.7)} f={f} />
      <g transform="translate(330 1460)"><circle cx={0} cy={-680} r={44} fill="#FFD23A" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-4} y={-760} width={8} height={18} rx={4} fill="#FFD23A" transform={`rotate(${k * 45} 0 -680)`} />)}</g>
      {Array.from({ length: 9 }, (_, k) => card(k, 330, false))}
      {Array.from({ length: 11 }, (_, k) => card(k, 720, k >= 9, k < 9 ? 1 : on(f, p22 - 10 + (k - 9) * 8, 8)))}
      <g transform="translate(720 680)"><ellipse rx={80} ry={34} fill="#8A7AAA" stroke={INK} strokeWidth={5} /><ellipse cx={-34} cy={-20} rx={46} ry={32} fill="#9A8ABA" stroke={INK} strokeWidth={5} />{[-34, 0, 34].map((dx) => <path key={dx} d={`M${dx} 42 l-8 28`} stroke="#3A8AE8" strokeWidth={7} strokeLinecap="round" />)}</g>
      <g opacity={on(f, p22, 10)} transform="translate(720 560)"><rect x={-140} y={-62} width={280} height={124} rx={20} fill={RED} stroke={INK} strokeWidth={6} /><text y={40} textAnchor="middle" fill="#FFFFFF" style={BB(108, 2)}>+22%</text></g>
      <g transform="translate(980 1640)"><path d="M-50 -90 H50 L8 0 L50 90 H-50 L-8 0 Z" fill="#F2E2B8" stroke={INK} strokeWidth={6} /><path d={`M${-36 + 28 * span(f, hour - 10, rains)} -78 H${36 - 28 * span(f, hour - 10, rains)} L0 -8 Z`} fill="#E8A24A" /><path d={`M-32 78 H32 L0 ${78 - 56 * span(f, hour - 10, rains)} Z`} fill="#E8A24A" /></g>
      <Grade id="r5-g" tint="#FFD9A0" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'lot') {
    // # but the drivers nearby don't double: the same four cars waiting at the kerb; ghost cars flicker in at "double" and fade
    const ghost = on(f, double - 2, 6) * (1 - on(f, moment7, 10))
    return <Shot cam={still()}>
      <QuietStreet id="r6" />
      {[[230, 1470, 0.95, '#6A5A8A'], [800, 1470, 0.95, '#3E7A8A'], [270, 1700, 1.15, '#8A5A4A'], [840, 1700, 1.15, '#4A6A8A']].map(([x, y, sc, col], k) => <RideCar key={k} x={x as number} y={y as number} s={sc as number} c={col as string} roof={TEAL} />)}
      <g opacity={ghost * 0.6}>{[[540, 1585, 1.05], [-20, 1585, 1.05], [560, 1830, 1.3], [1100, 1830, 1.3]].map(([x, y, sc], k) => <g key={k} opacity={0.6}><RideCar x={x} y={y} s={sc} c="#FFFFFF" lights={false} driver={false} /></g>)}</g>
      <g opacity={ghost}><path d="M380 1950 L720 1700 M380 1700 L720 1950" stroke={RED} strokeWidth={0} /></g>
      <g opacity={on(f, moment7, 8)} transform="translate(540 480)"><rect x={-170} y={-80} width={340} height={160} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-40} y={52} textAnchor="middle" fill={INK} style={BB(140)}>×2</text><path d="M-130 -50 L60 60" stroke={RED} strokeWidth={16} strokeLinecap="round" /><RideCar x={100} y={30} s={0.22} c="#6A5A8A" /></g>
      <Cast who="ubDriver2" pose={act(f, [[drivers7, 'idle', 'neutral'], [double, 'shrug', 'neutral']])} at={P(960, 1880, 0.72)} f={f} flip />
      <Rain amt={1} ground={1370} seed={29} />
      <Grade id="r6-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'gap') {
    // # more demand than drivers: a long queue of people with glowing phones on the left, three cars on the right — lopsided
    return <Shot cam={still()}>
      <BusyCorner id="r7" />
      {Array.from({ length: 12 }, (_, k) => { const row = Math.floor(k / 4), x = 70 + (k % 4) * 110 + row * 30, y = 1500 + row * 170
        return <Asker key={k} x={x} y={y} s={0.75 + row * 0.15} c={['#7A5A9A', '#3A6A8A', '#9A5A4A', '#5A8A5A'][k % 4]} glow={on(f, demand8 - 6 + k * 2, 6)} /> })}
      {[[800, 1560, 0.7], [870, 1740, 0.85], [950, 1900, 1.0]].map(([x, y, sc], k) => <g key={k} opacity={on(f, drivers8 - 6 + k * 4, 8)}><RideCar x={x} y={y} s={sc} c={['#6A5A8A', '#3E7A8A', '#8A5A4A'][k]} roof={TEAL} /></g>)}
      <g transform="translate(560 1000)" opacity={on(f, available - 4, 10)}><rect x={-14} y={-240} width={28} height={240} fill="#8A80A0" stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${lerp(0, -14, on(f, available, 18))})`}><rect x={-380} y={-264} width={760} height={24} rx={10} fill="#C8C2D8" stroke={INK} strokeWidth={5} />
          <g transform="translate(-300 -264)">{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={(k % 3) * 44 - 44} cy={-30 - Math.floor(k / 3) * 46} r={22} fill={['#7A5A9A', '#3A6A8A', '#9A5A4A'][k % 3]} stroke={INK} strokeWidth={3} />)}</g>
          <g transform="translate(300 -264)"><RideCar x={0} y={0} s={0.2} c="#3E7A8A" /></g></g></g>
      <Rain amt={1} ground={1330} seed={31} />
      <Grade id="r7-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'raise') {
    // # that's the moment the app raises the price: close on your phone, the fare ticks up, a surge badge pops
    const up = easeInOut(span(f, raises - 4, price8 + 14))
    return <Shot cam={still()}>
      <Bokeh id="r8" />
      <Rain amt={0.6} seed={33} />
      <BigHand x={600} y={1520} rot={-6} s={1.5} grip />
      <Phone x={560} y={920} s={1.45} r={-4} screen="price" price={lerp(18, 31, up)} usual={14} held />
      <g opacity={on(f, raises, 8)} transform={`translate(870 ${lerp(700, 560, on(f, raises, 14))})`}><circle r={86} fill={ORANGE} stroke={INK} strokeWidth={6} /><path d="M0 -50 L40 6 H14 V50 H-14 V6 H-40 Z" fill="#FFFFFF" /></g>
      <Drops n={12} x0={330} x1={790} y0={420} y1={1400} o={0.8} />
      <Grade id="r8-g" tint="#FF8AD0" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'weather') {
    // # the price isn't set by the weather: a TV weather studio — the big rain-cloud map, studio lights, a camera; the price tag tied to the cloud is snipped
    const snip = on(f, weather, 10)
    return <Shot cam={still()}>
      <Grad id="r9" top="#2A2E4A" mid="#3A3E5E" bottom="#1E2034" />
      {/* # studio back wall: acoustic panels, side monitors with radar loops, a crew desk */}
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: 7 }, (_, k) => <rect key={`${r}-${k}`} x={k * 156 + 6} y={170 + r * 140} width={144} height={128} rx={10} fill={(r + k) % 2 ? '#353A5C' : '#3E4468'} stroke="#2A2E4A" strokeWidth={4} />))}
      {[[20, 300], [880, 300], [20, 820], [880, 820]].map(([mx, my], k) => <g key={k}><rect x={mx} y={my} width={180} height={130} rx={10} fill="#1E2034" stroke={INK} strokeWidth={5} /><rect x={mx + 12} y={my + 12} width={156} height={106} rx={6} fill={k % 2 ? '#2E6A5A' : '#2E4A7A'} />
        {[0, 1, 2].map((j) => <circle key={j} cx={mx + 90} cy={my + 65} r={14 + j * 16} fill="none" stroke="#7AF2C8" strokeWidth={2} opacity={0.6} />)}<circle cx={mx + 110} cy={my + 50} r={12} fill="#3A8AE8" /><circle cx={mx + 70} cy={my + 80} r={9} fill="#3A8AE8" /></g>)}
      {[[160, '#FFE6A0'], [540, '#FFFFFF'], [920, '#FFE6A0']].map(([lx, col], k) => <g key={k}><rect x={(lx as number) - 60} y={40} width={120} height={70} rx={12} fill="#3A3A4E" stroke={INK} strokeWidth={4} /><ellipse cx={lx as number} cy={110} rx={46} ry={14} fill={col as string} /><path d={`M${(lx as number) - 46} 112 L${(lx as number) - 160} 600 L${(lx as number) + 160} 600 L${(lx as number) + 46} 112 Z`} fill={col as string} opacity={0.07} /></g>)}
      <rect x={0} y={140} width={SW} height={20} fill="#3A3A4E" />
      <g transform="translate(540 700)"><rect x={-460} y={-440} width={920} height={740} rx={30} fill="#1E2034" stroke={INK} strokeWidth={8} /><rect x={-430} y={-410} width={860} height={680} rx={20} fill="#6AA8D8" />
        <path d="M-400 170 Q-300 40 -160 90 T120 40 T400 120 V250 H-400 Z" fill="#7AC87A" /><path d="M-220 250 Q-150 130 -70 250 Z" fill="#5AA85A" /><path d="M60 250 Q120 170 200 250 Z" fill="#5AA85A" />
        {[[-300, -300], [260, -320], [300, 60]].map(([sx, sy], k) => <g key={k} transform={`translate(${sx} ${sy})`}><circle r={26} fill="#FFD23A" opacity={0.0} /></g>)}
        <g transform="translate(0 -170)"><ellipse rx={210} ry={88} fill="#9A9AB8" stroke={INK} strokeWidth={6} /><ellipse cx={-96} cy={-60} rx={116} ry={84} fill="#AAAAC8" stroke={INK} strokeWidth={6} /><ellipse cx={86} cy={-54} rx={104} ry={78} fill="#A4A4C2" stroke={INK} strokeWidth={6} />
          {[-120, -40, 40, 120].map((dx) => <path key={dx} d={`M${dx} 96 l-14 52`} stroke="#3A8AE8" strokeWidth={9} strokeLinecap="round" />)}</g>
        <rect x={-430} y={190} width={860} height={80} fill="#1E2034" opacity={0.85} /><text x={-400} y={246} fill="#FFFFFF" style={BB(48, 4)}>TONIGHT · HEAVY RAIN</text></g>
      <path d={`M540 630 Q560 ${lerp(820, 900, snip)} ${lerp(560, 600, snip)} ${lerp(1000, 1100, snip)}`} stroke={INK} strokeWidth={5} fill="none" opacity={1 - snip} />
      <PriceTag x={lerp(560, 660, snip)} y={lerp(1150, 1560, easeOut(snip))} r={lerp(0, 24, snip)} text="$31" c="#FFE0E0" ink={RED} />
      <g opacity={snip} transform="translate(520 1000) rotate(-30)"><path d="M0 0 L-70 -30 M0 0 L-70 30" stroke="#C8C8D8" strokeWidth={12} strokeLinecap="round" /><circle cx={-82} cy={-34} r={16} fill="none" stroke={INK} strokeWidth={6} /><circle cx={-82} cy={34} r={16} fill="none" stroke={INK} strokeWidth={6} /></g>
      <rect x={0} y={1460} width={SW} height={460} fill="#2A2A3A" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 160 - 40} 1920 L${380 + k * 50} 1460`} stroke="#3A3A4E" strokeWidth={4} />)}{[0, 1, 2, 3, 4].map((k) => <rect key={`f${k}`} x={0} y={1480 + k * k * 18} width={SW} height={4} fill="#3A3A4E" />)}
      <path d="M0 1700 Q300 1660 540 1720 T1080 1690" stroke="#1E1E28" strokeWidth={10} fill="none" /><path d="M0 1780 Q260 1740 600 1800 T1080 1770" stroke="#E8A24A" strokeWidth={6} fill="none" opacity={0.6} />
      <g transform="translate(430 1560)"><rect x={-130} y={-40} width={260} height={40} rx={8} fill="#5A5068" stroke={INK} strokeWidth={4} /><rect x={-110} y={-110} width={110} height={70} rx={8} fill="#1E2034" stroke={INK} strokeWidth={4} /><rect x={-98} y={-100} width={86} height={50} fill="#6AA8D8" /><Mug x={60} y={-40} s={0.6} /><rect x={-120} y={0} width={14} height={120} fill="#3A3A4E" /><rect x={106} y={0} width={14} height={120} fill="#3A3A4E" /></g>
      <g transform="translate(900 1720)"><path d="M-80 200 L0 0 L80 200 M0 0 V200" stroke="#3A3A4E" strokeWidth={12} /><rect x={-110} y={-140} width={180} height={120} rx={14} fill="#3A3A4E" stroke={INK} strokeWidth={5} /><rect x={70} y={-120} width={80} height={80} rx={10} fill="#2A2A34" stroke={INK} strokeWidth={5} /><circle cx={-20} cy={-80} r={34} fill="#5A6A9A" stroke={INK} strokeWidth={4} /><circle cx={-110} cy={-150} r={10} fill={RED} /></g>
      <Cast who="hero" pose={act(f, [[s9, 'think', 'thinking'], [weather, 'point', 'neutral']])} at={P(220, 1900, 0.8)} f={f} />
      <Grade id="r9-g" tint="#FFFFFF" tintO={0.02} vig={0.45} />
    </Shot>
  }
  if (shot === 'balance') {
    // # it's set by how many people are asking vs how many drivers are free nearby: a city-square balance scale, riders vs cars
    const riders = on(f, asking - 4, 14), cars = on(f, drivers9 - 4, 14)
    const tilt = lerp(0, -12, riders) + lerp(0, 4, cars)
    return <Shot cam={still()}>
      <Station id="r10" m={47} />
      <g transform="translate(540 1500)"><rect x={-30} y={-420} width={60} height={420} fill="#8A80A0" stroke={INK} strokeWidth={5} /><path d="M-120 0 H120 L80 -40 H-80 Z" fill="#6A6080" stroke={INK} strokeWidth={5} /><circle cy={-430} r={30} fill="#FFD23A" stroke={INK} strokeWidth={5} />
        <g transform={`translate(0 -430) rotate(${tilt})`}><rect x={-420} y={-14} width={840} height={28} rx={12} fill="#C8C2D8" stroke={INK} strokeWidth={5} />
          <g transform="translate(-360 0)"><path d="M0 0 L-90 160 H90 Z" fill="none" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={164} rx={120} ry={24} fill="#8A80A0" stroke={INK} strokeWidth={5} />
            <g transform={`rotate(${-tilt})`}>{Array.from({ length: 8 }, (_, k) => <g key={k} opacity={on(f, asking - 4 + k * 3, 6)}><Asker x={-84 + (k % 4) * 56} y={150 - Math.floor(k / 4) * 70} s={0.42} c={['#7A5A9A', '#3A6A8A', '#9A5A4A', '#5A8A5A'][k % 4]} /></g>)}</g></g>
          <g transform="translate(360 0)"><path d="M0 0 L-90 160 H90 Z" fill="none" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={164} rx={120} ry={24} fill="#8A80A0" stroke={INK} strokeWidth={5} />
            <g transform={`rotate(${-tilt})`}>{[0, 1].map((k) => <g key={k} opacity={on(f, drivers9 - 4 + k * 6, 6)}><RideCar x={-40 + k * 80} y={150 - k * 4} s={0.22} c={['#3E7A8A', '#8A5A4A'][k]} roof={TEAL} /></g>)}</g></g></g></g>
      <g opacity={on(f, free9, 8)}>{[[880, 1100], [960, 1180]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={14} fill={TEAL} />)}</g>
      <Cast who="ubFriendA" pose={act(f, [[its, 'phone', 'worried']])} at={P(120, 1880, 0.7)} f={f} />
      <Cast who="ubDriver2" pose={act(f, [[drivers9, 'idle', 'neutral'], [free9, 'thumbsUp', 'smiling']])} at={P(960, 1880, 0.7)} f={f} flip />
      <Rain amt={0.8} ground={1360} seed={35} />
      <Grade id="r10-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  // # on the map, that area turns orange, and then red: inside a driver's car — the phone on the vent mount shows the city map, your area going orange then red
  const t = lerp(0, 0.5, on(f, orange - 4, 14)) + lerp(0, 0.5, on(f, red - 2, 12))
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, s10, red + 30))) }}>
    <CarDash id="r11">
      <g transform="translate(560 760) rotate(-2)"><rect x={-330} y={-560} width={660} height={1020} rx={60} fill="#1E1A24" stroke={INK} strokeWidth={8} />
        <CityMap x={-300} y={-530} w={600} h={960} />
        <Heat id="r11h" x={20} y={-120} r={150} t={t} />
        {[[-200, -400], [200, -330], [-170, 260], [210, 300], [-40, 80]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><rect x={-24} y={-14} width={48} height={28} rx={8} fill={INK} /><rect x={-14} y={-9} width={28} height={9} rx={3} fill="#9ACAE8" /></g>)}
        <g transform="translate(20 -120)"><circle r={20} fill={TEAL} stroke="#FFFFFF" strokeWidth={7} /></g>
        <rect x={-300} y={330} width={600} height={100} rx={24} fill={t > 0.5 ? RED : t > 0.1 ? ORANGE : '#FFFFFF'} stroke={INK} strokeWidth={4} /><text x={0} y={398} textAnchor="middle" fill={t > 0.1 ? '#FFFFFF' : INK} style={IN(40, 800)}>{t > 0.5 ? 'Very busy · fares up' : t > 0.1 ? 'Busy area' : 'Normal'}</text></g>
      <rect x={520} y={1250} width={80} height={120} rx={12} fill="#1E1A24" stroke={INK} strokeWidth={4} />
      <BigHand x={900} y={1640} rot={-24} s={1.1} sleeve={['#FF7A66', '#BE3626']} />
    </CarDash>
    <Grade id="r11-g" tint="#FF8AD0" tintO={0.03} vig={0.45} />
  </Shot>
}

// ============================================================ ACT 2 — the two jobs; Toronto (s11–s15)
const UbJobs: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), higher11 = c('s11:higher'), two = c('s11:two'), jobs = c('s11:jobs')
  const s12 = c('s12'), riders12 = c('s12:riders'), stop12 = c('s12:stop'), think12 = c('s12:think'), some2 = c('s12:some#2'), wait12 = c('s12:wait'), bus = c('s12:bus'), walk12 = c('s12:walk')
  const s13 = c('s13'), tells = c('s13:tells'), money = c('s13:money'), drivers2 = c('s13:drivers#2'), home13 = c('s13:home'), across = c('s13:across'), head = c('s13:head'), red13 = c('s13:red')
  const s14 = c('s14'), rainy = c('s14:rainy'), toronto = c('s14:toronto'), uber14 = c('s14:uber'), brought = c('s14:brought'), p77 = c('s14:seventy'), drivers14 = c('s14:drivers'), monday = c('s14:monday')
  const s15 = c('s15'), pickups = c('s15:pickups'), five = c('s15:five'), minutes = c('s15:minutes')
  const shot = cut(f, [[s11, 'twojobs'], [s12, 'think'], [some2, 'choices'], [s13, 'driverphone'], [drivers2, 'home'], [head, 'convoy'], [s14, 'toronto'], [uber14, 'count'], [s15, 'pickup']])

  if (shot === 'twojobs') {
    // # the higher price does two jobs at once: the big price tag over a split street — riders on one side, a driver's door on the other
    return <Shot cam={still()}>
      <NeonStreet id="j1" rain={1} cars={false} />
      <rect x={536} y={1180} width={8} height={740} fill="#FFFFFF" opacity={0.6} />
      <PriceTag x={540} y={lerp(620, 700, on(f, s11, 14))} s={1.3} text="$31" c="#FFE0E0" ink={RED} />
      <g opacity={on(f, two, 10)}><path d="M440 820 Q300 900 260 1180" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 20" /><path d="M640 820 Q780 900 820 1180" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 20" />
        <text x={210} y={1120} textAnchor="middle" fill="#FFFFFF" style={BB(110)}>1</text><text x={870} y={1120} textAnchor="middle" fill="#FFFFFF" style={BB(110)}>2</text></g>
      <Cast who="ubFriendA" pose={act(f, [[s11, 'phone', 'worried'], [jobs, 'think', 'thinking']])} at={P(180, 1760, 0.85)} f={f} />
      <Cast who="ubCoupleB" pose={act(f, [[s11, 'phone', 'neutral']])} at={P(380, 1700, 0.75)} f={f} flip />
      <Cast who="ubDriver" pose={act(f, [[higher11, 'idle', 'neutral'], [jobs, 'pointUp', 'smiling']])} at={P(960, 1640, 0.75)} f={f} flip />
      <RideCar x={900} y={1900} s={1.7} c="#8A3A3A" roof={TEAL} dir={-1} />{/* # owner 12-04: real size, in front of the driver */}
      <Rain amt={1} ground={1330} seed={41} />
      <Grade id="j1-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'think') {
    // # first, it makes some riders stop and think: your friend under the awning frowns at the fare, finger hovering
    return <Shot cam={{ x: 540, y: 1000, z: 1.1 }}>
      <LucaStreet id="j2" />
      <Cast who="ubFriendA" pose={act(f, [[s12, 'phone', 'neutral'], [stop12, 'think', 'thinking'], [think12, 'scratchHead', 'thinking']])} at={P(420, 1720, 1.05)} f={f} />
      <Phone x={760} y={1080} s={0.7} r={8} screen="price" price={31} usual={14} />
      <Cast who="hero" pose={act(f, [[riders12, 'phone', 'worried']])} at={P(880, 1700, 0.8)} f={f} flip />
      <Rain amt={1} y0={760} ground={1420} seed={43} />
      <Grade id="j2-g" tint="#9A8AFF" tintO={0.05} vig={0.46} />
    </Shot>
  }
  if (shot === 'choices') {
    // # some decide to wait, take the bus, or walk: your friend waits in the café window with a coffee, the couple boards the bus, someone walks off under an umbrella
    const busIn = easeOut(span(f, bus - 26, bus + 4)), leave = easeInOut(span(f, walk12 - 4, walk12 + 40))
    return <Shot cam={still()}>
      <NeonStreet id="j3" rain={1} cars={false} />
      <g opacity={on(f, some2, 8)}><rect x={300} y={1015} width={210} height={150} fill="#FFE2A8" opacity={0.9} /><Cast who="ubFriendA" pose={act(f, [[some2, 'holdChest', 'smiling'], [wait12, 'relax', 'smiling']])} at={P(400, 1290, 0.45)} f={f} /><Mug x={450} y={1150} s={0.6} /></g>
      <Bus x={lerp(1800, 700, busIn)} y={1670} s={1.3} dir={-1} />{/* # owner 12-04: bus bigger + behind; the couple stands in front of it and walks to its door (x≈275) */}
      <Cast who="ubCoupleA" pose={act(f, [[some2, 'phone', 'neutral'], [bus - 4, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(640, 230, easeInOut(span(f, bus, walk12 + 20))), 1740, 0.55)} f={f} />
      <Cast who="ubCoupleB" pose={act(f, [[some2, 'phone', 'neutral'], [bus, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(750, 330, easeInOut(span(f, bus, walk12 + 20))), 1750, 0.55)} f={f} />
      <Cast who="ubWet" pose={act(f, [[some2, 'idle', 'neutral'], [walk12 - 4, 'walkA', 'neutral', 'walkB', 14]])} at={P(lerp(180, -60, leave), 1840, 0.9)} f={f} flip />
      <Umbrella x={lerp(150, -90, leave)} y={1550} s={0.9} c={NEON.pink} />
      <Rain amt={1} ground={1330} seed={45} />
      <Grade id="j3-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'driverphone') {
    // # second, it tells drivers where the money is: a driver's phone on the armrest lights up, the red zone + coins rising from it
    return <Shot cam={still()}>
      <Grad id="j4" top="#C8784A" bottom="#E8A86A" />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 120} y={0} width={4} height={SH} fill="#B8683A" opacity={0.5} />)}
      <Glow id="j4-gl" x={540} y={900} r={600} c="#FFE6A0" o={0.35} />
      <rect x={0} y={1300} width={SW} height={620} rx={60} fill="#3E8A9A" stroke={INK} strokeWidth={6} /><rect x={0} y={1300} width={SW} height={60} fill="#2E6A78" />
      <BigHand x={640} y={1560} rot={-4} s={1.4} grip sleeve={['#FF7A66', '#BE3626']} />
      <g transform="translate(560 900) rotate(-3) scale(1.35)"><rect x={-190} y={-380} width={380} height={760} rx={56} fill="#1E1A24" stroke={INK} strokeWidth={8} />
        <rect x={-170} y={-356} width={340} height={712} rx={40} fill="#F6F4FA" /><g transform="translate(-170 -356)"><HexMap x={40} y={60} cols={4} rows={8} r={46} hot={(cc, rr) => (Math.hypot(cc - 1.6, rr - 3.5) < 1.6 ? on(f, s13, 14) : 0)} /></g>
        <rect x={-150} y={250} width={300} height={80} rx={20} fill={RED} /><text x={0} y={305} textAnchor="middle" fill="#FFFFFF" style={IN(34, 800)}>Busy area · higher fares</text></g>
      {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, money - 6 + k * 4, 8) * (1 - on(f, drivers2 - 6, 6))} transform={`translate(${430 + k * 70} ${lerp(800, 420 - k * 30, on(f, money - 6 + k * 4, 20))})`}><circle r={38} fill="#F7CC4A" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fill="#8A6A10" style={BB(46)}>$</text></g>)}
      <Grade id="j4-g" tint="#FFB86B" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'home') {
    // # drivers who were at home, or across town: Maya on her sofa with tea, rain on the window, she grabs her keys from the hook
    const grab = on(f, across - 6, 12)
    return <Shot cam={still()}>
      <DriverRoom id="j5" />
      <Sofa x={460} y={1520} s={1.0} />
      <Mug x={760} y={1440} s={0.9} />
      <Keys x={lerp(930, 1010, grab)} y={lerp(750, 1210, grab)} s={1.1} r={lerp(0, -30, grab)} />
      <Cast who="ubDriver" pose={act(f, [[drivers2, 'phone', 'neutral'], [home13 + 4, 'phone', 'smiling'], [across - 6, 'reachUp', 'smiling'], [across + 8, 'confident', 'smiling']])} at={P(lerp(640, 900, grab), 1660, 1.0)} f={f} flip={grab < 0.5} />
      <Grade id="j5-g" tint="#FFB86B" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'convoy') {
    // # head straight for the red area: a suspension bridge at night, cars streaming over it toward the red-glowing downtown
    const g = easeInOut(span(f, head, red13 + 20))
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, g) }}>
      <NightSky id="j6s" h={1000} clouds={1} />
      <NYSkyline y={1000} c="#4A3A62" win="#FFB0A0" />
      <Glow id="j6-red" x={540} y={820} r={560} c={RED} o={0.5} />
      <rect x={0} y={1000} width={SW} height={920} fill="#2A3050" />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={(k * 151) % 1080} y={1030 + k * 14} width={120} height={5} fill={k % 3 ? '#FFB0A0' : '#9ACAE8'} opacity={0.4} />)}
      {[200, 880].map((tx) => <g key={tx}><rect x={tx - 40} y={560} width={80} height={720} fill="#5A4A6A" stroke={INK} strokeWidth={6} /><rect x={tx - 60} y={760} width={120} height={30} fill="#4A3A5A" stroke={INK} strokeWidth={4} /><rect x={tx - 60} y={980} width={120} height={30} fill="#4A3A5A" stroke={INK} strokeWidth={4} /><circle cx={tx} cy={550} r={12} fill={RED} /></g>)}
      <path d="M-40 1100 Q200 560 200 560 Q540 1060 880 560 Q1120 1100 1120 1100" stroke="#8A7AAA" strokeWidth={10} fill="none" />
      {Array.from({ length: 13 }, (_, k) => { const x = 220 + k * 50, yTop = 560 + Math.pow((x - 540) / 340, 2) * 0 + (1 - Math.pow((x - 540) / 340, 2)) * 420; return <path key={k} d={`M${x} ${yTop} V1270`} stroke="#8A7AAA" strokeWidth={4} /> })}
      <path d="M-40 1280 H1120 V1340 H-40 Z" fill="#3E3650" stroke={INK} strokeWidth={5} /><path d="M-40 1290 H1120" stroke="#E8E2F0" strokeWidth={4} strokeDasharray="40 30" />
      {Array.from({ length: 8 }, (_, k) => { const t = clamp01(g * 1.4 - k * 0.12), x = lerp(-180, 1200, t)
        return <g key={k} transform={`translate(${x} ${1290 - (k % 2) * 6})`}><RideCar x={0} y={0} s={0.3} c={['#6A5A8A', '#3E7A8A', '#8A3A3A', '#4A6A8A'][k % 4]} roof={TEAL} /></g> })}
      <path d="M0 1500 L1080 1460 V1920 H0 Z" fill="#2E2838" /><WetRoad y={1520} lights={[[300, RED], [800, '#FFF4C8']]} />
      <RideCar x={lerp(-500, 640, g)} y={1840} s={1.6} c="#8A3A3A" roof={TEAL} />
      <Rain amt={0.8} ground={1520} seed={47} />
      <Grade id="j6-g" tint="#FF6A6A" tintO={0.05} vig={0.45} />
    </Shot>
  }
  if (shot === 'toronto') {
    // # one very rainy morning in Toronto: the needle tower in grey morning rain, the lake, a wet streetcar line, commuters
    return <Shot cam={{ x: 540, y: lerp(1000, 960, easeInOut(span(f, s14, uber14))), z: 1.04 }}>
      <Grad id="j7" top="#8A92B0" mid="#B8BED2" bottom="#E8D8D0" h={1300} />
      {[[200, 200, 1.2], [760, 160, 1.3], [480, 330, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={170} ry={56} fill="#9A9EB8" /><ellipse cx={-90} cy={-24} rx={100} ry={52} fill="#A8ACC4" /><ellipse cx={80} cy={-30} rx={110} ry={58} fill="#A2A6BE" /></g>)}
      <TOSkyline y={1240} />
      <rect x={0} y={1240} width={SW} height={80} fill="#7A9AB8" /><path d="M0 1270 H1080" stroke="#A8C4DA" strokeWidth={4} />
      <rect x={0} y={1320} width={SW} height={600} fill="#5A5A6A" />{[0, 1].map((k) => <path key={k} d={`M0 ${1560 + k * 40} H1080`} stroke="#8A8A9A" strokeWidth={8} />)}
      <g transform="translate(540 1560)"><rect x={-330} y={-230} width={660} height={200} rx={30} fill="#E8503E" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={-300 + k * 124} y={-200} width={100} height={90} rx={10} fill="#FFE2A8" stroke={INK} strokeWidth={4} />)}<path d="M0 -230 V-330 M-40 -330 H40" stroke={INK} strokeWidth={5} /></g>
      <Cast who="ubCoupleA" pose={act(f, [[s14, 'phone', 'worried']])} at={P(140, 1860, 0.8)} f={f} />
      <Umbrella x={170} y={1600} s={0.8} c={NEON.amber} />
      <Cast who="ubWet" pose={act(f, [[rainy, 'holdUp', 'worried'], [toronto, 'phone', 'worried']])} at={P(940, 1880, 0.8)} f={f} flip />
      <Rain amt={1} ground={1320} seed={49} c="#F2F4FF" />
      <Grade id="j7-g" tint="#C8D0FF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'count') {
    // # 77% more drivers than on a normal Monday: a Toronto avenue in perspective — top lane a normal Monday's cars (ghosted), bottom lanes this morning's much longer stream
    const mon = on(f, monday - 10, 12)
    return <Shot cam={still()}>
      <Grad id="j8" top="#9AA2BE" bottom="#D8D0D8" h={700} /><g transform="translate(0 -540)"><TOSkyline y={1240} /></g>
      <rect x={0} y={700} width={SW} height={1220} fill="#5A5A6A" />
      <rect x={0} y={700} width={SW} height={30} fill="#8A8A9A" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={700} width={4} height={30} fill="#6A6A7A" />)}
      <rect x={0} y={1000} width={SW} height={14} fill="#E8E2F0" opacity={0.85} /><rect x={0} y={1290} width={SW} height={10} fill="#E8E2F0" opacity={0.6} /><rect x={0} y={1560} width={SW} height={14} fill="#E8E2F0" opacity={0.85} />
      {Array.from({ length: 5 }, (_, k) => <g key={k} opacity={0.35 + 0.65 * mon}><RideCar x={110 + k * 205} y={960} s={0.36} c="#9AA2B8" lights={false} driver={false} /></g>)}
      <g opacity={0.4 + 0.6 * mon} transform="translate(980 830)"><rect x={-90} y={-40} width={180} height={70} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill="#5A5A6A" style={BB(48, 4)}>MONDAY</text></g>
      {Array.from({ length: 9 }, (_, k) => { const row = Math.floor(k / 5), x = 110 + (k % 5) * 205 + row * 100
        return <g key={`r${k}`} opacity={on(f, brought - 6 + k * 4, 6)}><RideCar x={x} y={1250 + row * 260} s={0.4} c={['#6A5A8A', '#3E7A8A', '#8A3A3A', '#4A6A8A'][k % 4]} roof={TEAL} /></g> })}
      <g opacity={on(f, p77, 10)} transform="translate(540 1800)"><rect x={-170} y={-70} width={340} height={140} rx={20} fill={TEAL} stroke={INK} strokeWidth={6} /><text y={46} textAnchor="middle" fill="#FFFFFF" style={BB(116, 2)}>+77%</text></g>
      <Rain amt={0.7} ground={720} seed={51} c="#F2F4FF" />
      <Grade id="j8-g" tint="#C8D0FF" tintO={0.04} vig={0.36} />
    </Shot>
  }
  // # pickups still took less than 5 minutes: a car pulls up to a rider; a big stopwatch sweeps under five minutes
  const pull = easeOut(span(f, s15, pickups + 20))
  return <Shot cam={still()}>
    <Grad id="j9" top="#9AA2BE" bottom="#E0D4D0" h={1200} /><TOSkyline y={1200} />
    <rect x={0} y={1200} width={SW} height={130} fill="#8A8A9A" /><rect x={0} y={1316} width={SW} height={14} fill="#B8B8C8" stroke={INK} strokeWidth={3} /><rect x={0} y={1330} width={SW} height={590} fill="#5A5A6A" />
    <RideCar x={lerp(-700, 300, pull)} y={1700} s={1.8} c="#3E7A8A" roof={TEAL} />
    <Cast who="ubWet" pose={act(f, [[s15, 'phone', 'worried'], [pickups + 10, 'waveA', 'smiling', 'waveB', 12]])} at={P(860, 1320, 0.85)} f={f} flip />
    <Umbrella x={890} y={1040} s={0.8} c={NEON.amber} />
    <Stopwatch x={540} y={600} s={1.1} t={lerp(0, 0.3, easeInOut(span(f, s15, minutes + 10)))} />
    <g opacity={on(f, five, 8)} transform="translate(540 930)"><rect x={-200} y={-56} width={400} height={112} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={36} textAnchor="middle" fill={TEAL} style={BB(96, 2)}>&lt; 5 MIN</text></g>
    <Rain amt={0.6} ground={1330} seed={53} c="#F2F4FF" />
    <Grade id="j9-g" tint="#C8D0FF" tintO={0.04} vig={0.36} />
  </Shot>
}

// ============================================================ ACT 3 — taxis keep the same price (s16–s19)
const UbTaxi: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), compare = c('s16:compare'), taxis16 = c('s16:taxis'), which = c('s16:which'), same16 = c('s16:same'), rain16 = c('s16:rain')
  const s17 = c('s17'), study = c('s17:study'), taxi17 = c('s17:taxi'), only = c('s17:only'), five = c('s17:five'), rained = c('s17:rained')
  const s18 = c('s18'), fair = c('s18:fair'), but18 = c('s18:but'), enough = c('s18:enough'), around = c('s18:around'), many = c('s18:many'), standing = c('s18:standing')
  const s19 = c('s19'), app19 = c('s19:app'), finds = c('s19:finds'), driver19 = c('s19:driver')
  const shot = cut(f, [[s16, 'rank'], [which, 'meter'], [s17, 'nyc2'], [taxi17, 'taxi5'], [s18, 'fair'], [but18, 'queue'], [many, 'soaked'], [s19, 'found']])

  if (shot === 'rank') {
    // # now compare that with taxis: a taxi rank sign, a row of yellow cabs under a dripping canopy, a taxi driver leaning on his cab
    return <Shot cam={still()}>
      <Station id="t1" m={51} />
      <g transform="translate(150 1240)"><rect x={-8} y={-420} width={16} height={420} fill="#3A3A4E" /><rect x={-90} y={-470} width={180} height={90} rx={12} fill="#FFC21E" stroke={INK} strokeWidth={5} /><text y={-410} textAnchor="middle" fill={INK} style={BB(56, 6)}>TAXI</text></g>
      {[[250, 1560, 1.0], [850, 1580, 1.05], [560, 1770, 1.4]].map(([x, y, sc], k) => <g key={k} opacity={on(f, s16 - 6 + k * 6, 8)}><Taxi x={x as number} y={y as number} s={sc as number} lit /></g>)}
      <Cast who="ubTaxi" pose={act(f, [[compare, 'armsCrossed', 'neutral'], [taxis16, 'leanBack', 'smiling']])} at={P(500, 1880, 0.85)} f={f} />
      <Rain amt={1} ground={1360} seed={61} />
      <Grade id="t1-g" tint="#FFD86A" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'meter') {
    // # which keep the same prices in the rain: the taxi meter close-up, a sun sticker and a rain sticker both showing the same fare
    return <Shot cam={still()}>
      <Grad id="t2" top="#2A2430" bottom="#3E3446" />
      <rect x={0} y={0} width={SW} height={700} fill="#3A3448" /><path d="M0 700 Q540 560 1080 700" fill="#2A2430" />
      <rect x={60} y={80} width={960} height={520} rx={30} fill="#5A5068" opacity={0.6} /><Rain amt={0.7} y0={80} y1={600} seed={63} />
      <Meter x={540} y={1000} s={1.4} fare="$14" />
      {[[330, 1460, 'sun'], [750, 1460, 'rain']].map(([x, y, kind], k) => <g key={k} opacity={on(f, which + k * 10, 8)} transform={`translate(${x} ${y})`}><rect x={-160} y={-120} width={320} height={240} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        {kind === 'sun' ? <g transform="translate(-70 -10)"><circle r={42} fill="#FFD23A" stroke={INK} strokeWidth={4} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-4} y={-74} width={8} height={20} rx={4} fill="#FFD23A" transform={`rotate(${j * 45})`} />)}</g>
          : <g transform="translate(-70 -10)"><ellipse rx={60} ry={28} fill="#9A9AB8" stroke={INK} strokeWidth={4} />{[-24, 0, 24].map((dx) => <path key={dx} d={`M${dx} 34 l-6 22`} stroke="#3A8AE8" strokeWidth={6} strokeLinecap="round" />)}</g>}
        <text x={60} y={30} textAnchor="middle" fill={INK} style={BB(90)}>$14</text></g>)}
      <g opacity={on(f, same16, 8)}><text x={540} y={1490} textAnchor="middle" fill="#FFFFFF" style={BB(90)}>=</text></g>
      <Grade id="t2-g" tint="#FFD86A" tintO={0.04} vig={0.5} />
    </Shot>
  }
  if (shot === 'nyc2') {
    // # in the same New York study: the skyline again, the avenue full of yellow cabs in the rain
    return <Shot cam={still()}>
      <Brownstones id="t3s" />
      {[[250, 1560, 1.0], [800, 1600, 1.05], [420, 1780, 1.35]].map(([x, y, s], k) => <Taxi key={k} x={x} y={y} s={s} lit={false} full dir={k % 2 ? -1 : 1} />)}
      <Cast who="ikLabA" pose={act(f, [[s17, 'read', 'thinking'], [study, 'point', 'neutral']])} at={P(940, 1880, 0.72)} f={f} flip />
      <Umbrella x={910} y={1600} s={0.7} c={NEON.teal} />
      <Rain amt={1} ground={1370} seed={65} />
      <Grade id="t3-g" tint="#9A8AFF" tintO={0.05} vig={0.45} />
    </Shot>
  }
  if (shot === 'taxi5') {
    // # taxi rides went up only about 5%: the same researchers' desk — two stacks of yellow taxi tickets, dry hour vs rainy hour, barely different
    const tk = (k: number, x: number, o = 1) => <g key={k} opacity={o} transform={`translate(${x} ${1480 - (k + 1) * 64})`}><rect x={-120} y={0} width={240} height={58} rx={10} fill={k >= 9 ? '#FFD06A' : '#FFE9A8'} stroke={INK} strokeWidth={4} /><rect x={-104} y={14} width={50} height={30} rx={7} fill="#FFC21E" stroke={INK} strokeWidth={3} /><rect x={-42} y={22} width={120} height={12} rx={6} fill="#C8A85A" /></g>
    return <Shot cam={still()}>
      <ResearchDesk id="t4" />
      <Cast who="ikLabA" pose={act(f, [[taxi17, 'present', 'neutral'], [five, 'shrug', 'neutral']])} at={P(100, 1900, 0.7)} f={f} />
      <g transform="translate(330 1460)"><circle cx={0} cy={-680} r={44} fill="#FFD23A" stroke={INK} strokeWidth={5} /></g>
      {Array.from({ length: 9 }, (_, k) => tk(k, 330))}
      {Array.from({ length: 10 }, (_, k) => tk(k, 720, k < 9 ? 1 : on(f, five - 8, 10)))}
      <g opacity={0.6 * on(f, only, 10)}>{[10, 11].map((k) => <rect key={k} x={600} y={1480 - (k + 1) * 64} width={240} height={58} rx={10} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="16 12" />)}</g>
      <g transform="translate(720 640)"><ellipse rx={80} ry={34} fill="#8A7AAA" stroke={INK} strokeWidth={5} />{[-34, 0, 34].map((dx) => <path key={dx} d={`M${dx} 42 l-8 28`} stroke="#3A8AE8" strokeWidth={7} strokeLinecap="round" />)}</g>
      <g opacity={on(f, five, 10)} transform="translate(720 540)"><rect x={-120} y={-60} width={240} height={120} rx={20} fill="#FFC21E" stroke={INK} strokeWidth={6} /><text y={40} textAnchor="middle" fill={INK} style={BB(104, 2)}>+5%</text></g>
      <Grade id="t4-g" tint="#FFD9A0" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'fair') {
    // # the price stayed fair: the meter fare steady at $14 on the dashboard, the wipers sweeping, the windscreen streaming
    return <Shot cam={still()}>
      <NeonStreet id="t5" rain={1} cars={false} />
      <rect x={0} y={0} width={SW} height={SH} fill="#1E1A24" opacity={0.35} /><Drops n={40} y1={1200} o={0.9} />
      <path d={`M540 1240 L${540 + 520 * Math.cos(Math.PI * lerp(0.9, 0.6, easeInOut(span(f, s18, fair + 20))))} ${1240 - 520 * Math.sin(Math.PI * lerp(0.9, 0.6, easeInOut(span(f, s18, fair + 20))))}`} stroke="#1E1A24" strokeWidth={18} strokeLinecap="round" />
      <path d="M0 1200 Q540 1120 1080 1200 V1920 H0 Z" fill="#2A2430" stroke={INK} strokeWidth={6} />
      <Meter x={540} y={1520} s={0.95} fare="$14" />
      <g transform="translate(900 1380)"><circle r={50} fill="#3A3448" stroke={INK} strokeWidth={5} /><circle r={18} fill="#8A80A0" /></g>
      <Grade id="t5-g" tint="#FFD86A" tintO={0.04} vig={0.5} />
    </Shot>
  }
  if (shot === 'queue') {
    // # but there just weren't enough taxis to go around: one lit cab and a long queue snaking down the pavement under umbrellas
    return <Shot cam={still()}>
      <Station id="t6" m={53} />
      <g transform="translate(130 1240)"><rect x={-8} y={-420} width={16} height={420} fill="#3A3A4E" /><rect x={-90} y={-470} width={180} height={90} rx={12} fill="#FFC21E" stroke={INK} strokeWidth={5} /><text y={-410} textAnchor="middle" fill={INK} style={BB(56, 6)}>TAXI</text></g>
      <Taxi x={lerp(300, -500, easeInOut(span(f, enough, around + 20)))} y={1640} s={1.5} lit={false} full />
      {Array.from({ length: 11 }, (_, k) => { const x = 250 + k * 78, y = 1350 + (k % 2) * 16
        return <g key={k}><Asker x={x} y={y} s={0.6} c={['#7A5A9A', '#3A6A8A', '#9A5A4A', '#5A8A5A', '#8A6A3A'][k % 5]} glow={0} />{k % 3 === 1 && <Umbrella x={x - 10} y={y - 90} s={0.45} c={[NEON.pink, NEON.teal, NEON.amber][k % 3]} />}</g> })}
      <Cast who="ubWet" pose={act(f, [[but18, 'idle', 'worried'], [enough, 'armsCrossed', 'angry']])} at={P(420, 1880, 0.9)} f={f} />
      <Cast who="ubCoupleB" pose={act(f, [[but18, 'lookFar', 'worried']])} at={P(800, 1860, 0.85)} f={f} flip />
      <Rain amt={1} ground={1360} seed={67} />
      <Grade id="t6-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'soaked') {
    // # many people were left standing in the rain: soaked riders at the kerb, hands up, as full taxis splash past
    const pass = easeInOut(span(f, many, standing + 30))
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, pass) }}>
      <Brownstones id="t7" />
      <Taxi x={lerp(-700, 1800, pass)} y={1720} s={1.7} lit={false} full />
      <g opacity={on(f, many + 10, 6) * (1 - on(f, standing + 30, 10))}>{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${lerp(-700, 1800, pass) - 420 + k * 50} 1720 q-40 -80 -80 -40`} stroke="#BFD8FF" strokeWidth={6} fill="none" />)}</g>
      <Cast who="ubWet" pose={act(f, [[many, 'pointUp', 'worried'], [standing, 'despair', 'worried']])} at={P(240, 1360, 0.8)} f={f} />
      <Cast who="ubCoupleA" pose={act(f, [[many, 'waveA', 'worried', 'waveB', 10], [standing + 10, 'slump', 'worried']])} at={P(540, 1350, 0.78)} f={f} />
      <Cast who="ubFriendB" pose={act(f, [[many, 'holdUp', 'worried'], [standing, 'shrug', 'angry']])} at={P(840, 1360, 0.8)} f={f} flip />
      <Rain amt={1} ground={1370} seed={69} />
      <Grade id="t7-g" tint="#9A8AFF" tintO={0.06} vig={0.45} />
    </Shot>
  }
  // # so the higher price is how the app finds you a driver: back to you under the awning — the app says "arriving", the car pulls up
  const arrive = easeOut(span(f, finds - 6, driver19 + 24))
  return <Shot cam={still()}>
    <LucaStreet id="t8" />
    <RideCar x={lerp(-900, 200, arrive)} y={1880} s={1.9} c="#8A3A3A" roof={TEAL} />
    <Cast who="hero" pose={act(f, [[s19, 'phone', 'neutral'], [app19, 'phone', 'smiling'], [driver19, 'waveA', 'smiling', 'waveB', 12]])} at={P(820, 1640, 0.95)} f={f} flip />
    <Phone x={900} y={760} s={0.55} r={6} screen="arriving" car={easeInOut(span(f, s19, driver19 + 10))} eta="2 MIN" />
    <Rain amt={1} y0={760} ground={1420} seed={71} />
    <Grade id="t8-g" tint="#FFB86B" tintO={0.06} vig={0.45} />
  </Shot>
}

// ============================================================ ENDING — surge is local and fast; walk or wait; the tug of war (s20–s22)
const UbEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), good = c('s20:good'), surge = c('s20:surge'), local = c('s20:local'), changes = c('s20:changes'), fast = c('s20:fast')
  const s21 = c('s21'), streets = c('s21:streets'), red21 = c('s21:red'), or21 = c('s21:or'), minutes = c('s21:minutes'), price21 = c('s21:price'), drop = c('s21:drop')
  const s22 = c('s22'), rain22 = c('s22:rain'), youre2 = c("s22:you're#2"), win = c('s22:win'), war = c('s22:war'), few = c('s22:few'), nearby = c('s22:nearby')
  const s23 = c('s23') // # CTA line (owner 2026-12-04): "Follow for more insights."
  const shot = cut(f, [[s20, 'local'], [changes, 'fast'], [s21, 'walk'], [or21, 'wait'], [s22, 'notrain'], [youre2, 'tug'], [s23, 'cta']])

  if (shot === 'local') {
    // # surge is local: you hold the phone up — the city map with ONE small red patch around your corner, every other block calm
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.1, 1.0, easeInOut(span(f, s20, local + 10))) }}>
      <QuietStreet id="e1" />
      <rect width={SW} height={SH} fill="#1E1626" opacity={0.45} />
      <g transform="translate(540 860) rotate(-3)"><rect x={-330} y={-600} width={660} height={1120} rx={60} fill="#1E1A24" stroke={INK} strokeWidth={8} />
        <CityMap x={-300} y={-570} w={600} h={1060} /><Heat id="e1h" x={-60} y={-160} r={110} t={1} />
        <g transform="translate(-60 -160)"><circle r={20} fill={TEAL} stroke="#FFFFFF" strokeWidth={7} /></g>
        <g opacity={on(f, local, 10)}><circle cx={-60} cy={-160} r={200} fill="none" stroke={INK} strokeWidth={8} strokeDasharray="26 18" /></g>
        {[[150, 200], [-200, 320], [180, -420]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><circle r={14} fill="#2EB06A" opacity={0.7} /><circle r={40} fill="#2EB06A" opacity={0.15} /></g>)}</g>
      <BigHand x={600} y={1430} rot={-4} s={1.3} grip />
      <Rain amt={0.5} seed={95} />
      <Grade id="e1-g" tint="#FF8AD0" tintO={0.03} vig={0.45} />
    </Shot>
  }
  if (shot === 'fast') {
    // # and it changes fast: the same phone map — the red patch cooling to orange to calm while the minute hand turns
    const cool = easeInOut(span(f, changes, fast + 30))
    return <Shot cam={still()}>
      <QuietStreet id="e2" />
      <rect width={SW} height={SH} fill="#1E1626" opacity={0.45} />
      <g transform="translate(540 860) rotate(-3)"><rect x={-330} y={-600} width={660} height={1120} rx={60} fill="#1E1A24" stroke={INK} strokeWidth={8} />
        <CityMap x={-300} y={-570} w={600} h={1060} /><Heat id="e2h" x={-60} y={-160} r={lerp(110, 60, cool)} t={lerp(1, 0.25, cool)} />
        <g transform="translate(-60 -160)"><circle r={20} fill={TEAL} stroke="#FFFFFF" strokeWidth={7} /></g></g>
      <BigHand x={600} y={1430} rot={-4} s={1.3} grip />
      <Clock x={900} y={1500} s={0.9} m={lerp(45, 52, cool)} />
      <Rain amt={0.5} seed={97} />
      <Grade id="e2-g" tint="#FF8AD0" tintO={0.03} vig={0.45} />
    </Shot>
  }
  if (shot === 'walk') {
    // # walk a few streets out of the red area: you stride with an umbrella from the red-lit busy corner toward a calm, quiet street
    const w = easeInOut(span(f, s21, or21 + 6))
    return <Shot cam={{ x: lerp(420, 660, w), y: 960, z: 1.12 }}>
      <QuietStreet id="e3s" />
      <Glow id="e3-red" x={60} y={1200} r={560} c={RED} o={0.4 * (1 - w * 0.6)} />
      <Crowd n={4} x0={0} x1={300} y={1360} s={0.55} colors={['#7A5A9A', '#3A6A8A', '#9A5A4A']} />
      <Cast who="hero" pose={act(f, [[s21, 'walkA', 'smug', 'walkB', 14], [red21 + 14, 'walkA', 'smiling', 'walkB', 14]])} at={P(lerp(380, 760, w), 1720, 1.0)} f={f} />
      <Umbrella x={lerp(420, 800, w)} y={1400} s={1.0} c={NEON.teal} />
      <Rain amt={1} ground={1370} seed={81} />
      <Grade id="e3-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'wait') {
    // # or wait a few minutes, and the price can drop: you on the bus-shelter bench, the clock moving on, the fare on your phone falling
    const fall = easeInOut(span(f, price21 - 4, drop + 16))
    return <Shot cam={still()}>
      <QuietStreet id="e4" />
      <Shelter x={420} y={1660} s={1.0} />
      <Clock x={820} y={620} s={1.0} m={lerp(52, 58, easeInOut(span(f, or21, minutes + 20)))} />
      <Cast who="hero" pose={act(f, [[or21, 'phone', 'neutral'], [drop, 'fistPump', 'smiling']])} at={P(380, 1700, 0.95)} f={f} />
      <Phone x={820} y={1220} s={0.72} r={6} screen="price" price={lerp(31, 17, fall)} usual={14} />
      <g opacity={on(f, drop, 8)} transform={`translate(1010 ${lerp(1060, 1180, on(f, drop, 14))})`}><path d="M0 90 L60 0 H24 V-90 H-24 V0 H-60 Z" fill={TEAL} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
      <Rain amt={1} ground={1370} seed={83} />
      <Grade id="e4-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'notrain') {
    // # so you're not really paying for the rain: your ride's back door open on a quiet street, warm light inside, you folding your umbrella with a smile
    const fold = on(f, rain22 - 6, 14)
    return <Shot cam={still()}>
      <QuietStreet id="e5" />
      <g transform="translate(520 1660) scale(1.2)"><ellipse cx={0} cy={10} rx={470} ry={30} fill="#000" opacity={0.3} />
        <path d="M-440 -60 Q-450 -170 -360 -184 L-220 -196 Q-130 -330 50 -334 L190 -330 Q300 -320 370 -196 L420 -186 Q460 -160 450 -60 Z" fill="#8A3A3A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-190 -200 Q-110 -300 30 -304 L40 -200 Z" fill="#9ACAE8" stroke={INK} strokeWidth={5} /><path d="M70 -200 L64 -304 L180 -300 Q260 -294 320 -200 Z" fill="#FFE2A8" stroke={INK} strokeWidth={5} />
        <rect x={60} y={-200} width={240} height={150} fill="#FFD08A" stroke={INK} strokeWidth={5} /><rect x={80} y={-190} width={200} height={60} rx={14} fill="#7A4A3A" />
        <g transform="translate(60 -200) skewY(-12)"><rect x={-10} y={0} width={30} height={170} fill="#8A3A3A" stroke={INK} strokeWidth={5} /></g>
        <path d="M300 -200 L460 -250 L470 -40 L300 -50 Z" fill="#8A3A3A" stroke={INK} strokeWidth={6} /><rect x={330} y={-210} width={110} height={100} fill="#9ACAE8" stroke={INK} strokeWidth={4} transform="skewY(-14)" />
        {[-250, 250].map((wx) => <g key={wx}><circle cx={wx} cy={-50} r={70} fill="#1E1A24" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-50} r={28} fill="#8A8AA0" /></g>)}
        <rect x={-60} y={-370} width={120} height={36} rx={10} fill={TEAL} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-352} r={80} fill={TEAL} opacity={0.15} /></g>
      <Glow id="e5-gl" x={740} y={1500} r={360} c={WARM} o={0.35} />
      <Cast who="hero" pose={act(f, [[s22, 'holdUp', 'smiling'], [rain22, 'relief', 'smiling']])} at={P(860, 1800, 0.9)} f={f} flip />
      <Umbrella x={960} y={1540} s={0.8} c={NEON.teal} open={1 - fold} />
      <Rain amt={0.8} ground={1370} seed={87} />
      <Grade id="e5-g" tint="#FFB86B" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'cta') {
    // # CTA "Follow for more insights.": the rain easing on the quiet street, your ride pulling away, you waving at us with a smile
    const go = easeInOut(span(f, s23, s23 + 50))
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.05, go) }}>
      <QuietStreet id="e7" />
      <Glow id="e7-gl" x={540} y={1300} r={520} c={WARM} o={0.3} />
      <g transform={`translate(${lerp(800, 1250, go)} 1540)`}><RideCar x={0} y={0} s={1.5} c="#8A3A3A" roof={TEAL} /></g>
      <Cast who="hero" pose={act(f, [[s23, 'waveA', 'smiling', 'waveB', 12]])} at={P(400, 1800, 1.0)} f={f} />
      <Umbrella x={250} y={1560} s={0.8} c={NEON.teal} open={0} />
      <Rain amt={0.3} ground={1370} seed={89} />
      <Grade id="e7-g" tint="#FFB86B" tintO={0.06} vig={0.42} />
    </Shot>
  }
  // # you're paying to win the tug of war for the few drivers nearby: riders pulling one rope on a rainy square, a single ride car as the prize
  const pull = easeInOut(span(f, win, nearby + 20))
  return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.06, pull) }}>
    <BusyCorner id="e6" />
    <Rope x0={60} x1={1020} y={1560} m={lerp(0.5, 0.42, pull)} />
    {[['hero', 150, 1.0], ['ubCoupleA', 300, 0.9], ['ubWet', 430, 0.85]].map(([who, x, s], k) => <Cast key={k} who={who as string} pose={act(f, [[youre2, 'pull', k ? 'angry' : 'worried'], [war, 'pull', 'angry']])} at={P((x as number) - pull * 40, 1800, s as number)} f={f} flip />)}
    {[['ubFriendB', 930, 0.9], ['ubCoupleB', 780, 0.85]].map(([who, x, s], k) => <Cast key={k} who={who as string} pose={act(f, [[youre2, 'pull', 'angry']])} at={P((x as number) - pull * 40, 1800, s as number)} f={f} />)}
    <g transform="translate(560 1260)"><RideCar x={0} y={0} s={0.7} c="#8A3A3A" roof={TEAL} /></g>
    <g opacity={on(f, few, 8)}>{[[300, 1100], [820, 1080]].map(([x, y], k) => <g key={k} opacity={0.5}><RideCar x={x} y={y} s={0.3} c="#3E7A8A" roof={TEAL} /></g>)}</g>
    <Rain amt={1} ground={1360} seed={85} />
    <Grade id="e6-g" tint="#FFB86B" tintO={0.06} vig={0.45} />
  </Shot>
}

export const STORYUBER = [
  makePiece('ub-hook', 'Story Short (Uber in the rain): Friday night outside Luca\'s with your two friends; your friends heading off as you wave; the rain starting, umbrellas opening; you ducking under an awning with your phone; opening the ride app; the fare climbing way higher than usual; a sunny card vs a rainy card, same route; you staring at the phone as ride cars pass',
    { canvas: 'tall', mood: 'dark', Component: UbHook,
      beats: [...beat('s1', ['', 'friday', 'you', 'hanging', 'friends', 'ready', 'home']), ...beat('s2', ['', 'starts', 'raining', 'you', 'phone', 'open', 'app']),
        ...beat('s3', ['', 'prices', 'way', 'higher', 'usual', 'same', 'ride', 'same#2', 'route', 'so', 'making', 'pay', 'more'])],
      scenes: [S('s1', 'outside the restaurant', ["Luca's restaurant", 'string lights', 'you', 'two friends', 'lamp posts']), S('s1:ready', 'saying bye', ['neon shop row', 'friends walking off', 'you waving', 'parked car']),
        S('s2', 'rain starts', ['neon street', 'rain', 'umbrella opening', 'you looking up', 'couple']), S('s2:you', 'under the awning', ['striped awning', 'you with phone', 'rain', 'ride cars']),
        S('s2:open', 'opening the app', ['your hand', 'phone', 'app icon', 'neon bokeh', 'raindrops']), S('s3', 'the fare climbs', ['your hand', 'phone price card', 'up arrow', 'raindrops']),
        S('s3:same', 'same route', ['sunny card', 'rainy card', 'same route line', 'sun', 'rain cloud', 'you']), S('s3:so', 'what are you paying for', ['awning', 'you staring at phone', 'ride car passing', 'neon street', 'rain'])],
      sfx: [] }),
  makePiece('ub-rush', 'Story Short (Uber in the rain): a busy neon street as the rain starts, a bus and shoppers; walkers stopping one by one to pull out phones; a whole crowd lit by phones at once; New York in the rain with a researcher; ride-request stacks dry vs rainy, +22%; the same four cars at the kerb, ×2 crossed out; a queue of riders vs three cars on a tilting balance; your fare ticking up with a surge badge; a weather wall whose price tag gets snipped; a city-square scale of riders vs free cars; the driver hex map turning orange then red',
    { canvas: 'tall', mood: 'dark', Component: UbRush,
      beats: [...beat('s4', ['', 'busy', 'street', 'rain']), ...beat('s5', ['', 'walk', 'suddenly', 'want', 'and', 'all', 'same']), ...beat('s6', ['', 'york', 'researchers', 'demand', 'rides', 'hour', 'about', 'twenty', 'rains']),
        ...beat('s7', ['', 'drivers', 'double', 'moment']), ...beat('s8', ['', 'demand', 'rides', 'drivers', 'available', "that's", 'raises', 'price']),
        ...beat('s9', ['', 'set', 'weather', "it's", 'many', 'asking', 'rides', 'drivers', 'free', 'nearby']), ...beat('s10', ['', 'map', 'area', 'orange', 'red'])],
      scenes: [S('s4', 'busy street', ['neon shop row', 'bus', 'shoppers', 'wet road', 'rain']), S('s5', 'walkers stop', ['neon street', 'five walkers', 'phones lighting up', 'rain']),
        S('s5:and', 'every phone at once', ['crowd with glowing phones', 'umbrellas', 'neon street', 'rain']), S('s6', 'new york', ['NY skyline', 'yellow cab', 'ride car', 'researcher with umbrella', 'rain']),
        S('s6:demand', 'request stacks', ['two stacks of ride requests', 'sun', 'rain cloud', 'hourglass', '+22% badge', 'skyline']), S('s7', 'the same drivers', ['four ride cars', 'ghost cars', '×2 crossed out', 'driver', 'rain']),
        S('s8', 'the gap', ['queue of riders', 'three cars', 'tilting balance', 'neon street']), S("s8:that's", 'price rises', ['your hand', 'phone fare', 'surge badge', 'raindrops']),
        S('s9', 'not the weather', ['weather wall', 'rain cloud', 'price tag snipped', 'scissors', 'you']), S("s9:it's", 'riders vs drivers', ['balance scale', 'riders', 'free cars', 'neon street', 'friend', 'driver']),
        S('s10', 'surge map', ['driver map', 'hexes turning orange and red', 'river', 'cars', 'your pin'])],
      sfx: [] }),
  makePiece('ub-jobs', 'Story Short (Uber in the rain): the $31 tag over a split street, job 1 riders and job 2 a driver; your friend frowning at the fare; the café window wait, the bus, a walker leaving; a driver\'s phone lighting up with the busy area and coins; Maya on her sofa grabbing her keys; cars streaming over a bridge to the red downtown; Toronto\'s tower in morning rain; a normal-Monday row vs this morning\'s +77% row of cars; a pickup with a stopwatch under 5 minutes',
    { canvas: 'tall', mood: 'dark', Component: UbJobs,
      beats: [...beat('s11', ['', 'higher', 'does', 'two', 'jobs']), ...beat('s12', ['', 'makes', 'riders', 'stop', 'think', 'some#2', 'wait', 'bus', 'walk']),
        ...beat('s13', ['', 'tells', 'drivers', 'money', 'drivers#2', 'home', 'across', 'head', 'red']), ...beat('s14', ['', 'rainy', 'morning', 'toronto', 'uber', 'prices', 'brought', 'seventy', 'drivers', 'normal', 'monday']),
        ...beat('s15', ['', 'pickups', 'took', 'five', 'minutes'])],
      scenes: [S('s11', 'two jobs', ['price tag', 'two arrows', 'riders', 'driver by her car', 'neon street']), S('s12', 'stop and think', ['teal awning', 'friend thinking', 'fare on phone', 'you', 'rain']),
        S('s12:some#2', 'wait, bus or walk', ['café window with friend', 'bus pulling in', 'couple boarding', 'walker with umbrella', 'rain']),
        S('s13', "driver's phone", ['sofa arm', "driver's hand", 'surge map phone', 'coins']), S('s13:drivers#2', 'driver at home', ['amber living room', 'rainy window', 'sofa', 'tea', 'keys', 'driver']),
        S('s13:head', 'convoy', ['night skyline', 'red glow downtown', 'bridge road', 'stream of cars']), S('s14', 'toronto', ['needle tower', 'lake', 'streetcar', 'commuters', 'morning rain']),
        S('s14:uber', '77% more drivers', ['avenue', 'Monday row', 'this morning row', '+77% badge', 'skyline']), S('s15', 'pickup', ['car pulling up', 'rider waving', 'stopwatch', '< 5 MIN', 'skyline'])],
      sfx: [] }),
  makePiece('ub-taxi', 'Story Short (Uber in the rain): a taxi rank in the rain with three cabs and their driver; the meter close-up, sun and rain stickers both $14; New York avenue of full cabs; taxi trip stacks dry vs rainy, +5%; the steady meter behind a streaming windscreen; one cab leaving a long umbrella queue; soaked riders as full taxis splash past; back to you as your ride pulls up',
    { canvas: 'tall', mood: 'dark', Component: UbTaxi,
      beats: [...beat('s16', ['', 'compare', 'taxis', 'which', 'same', 'rain']), ...beat('s17', ['', 'study', 'taxi', 'only', 'five', 'rained']),
        ...beat('s18', ['', 'fair', 'but', 'enough', 'around', 'many', 'standing']), ...beat('s19', ['', 'price', 'app', 'finds', 'driver'])],
      scenes: [S('s16', 'taxi rank', ['TAXI sign', 'three cabs', 'taxi driver', 'neon street', 'rain']), S('s16:which', 'meter', ['taxi meter $14', 'sun sticker', 'rain sticker', 'windscreen rain']),
        S('s17', 'new york cabs', ['NY skyline', 'full cabs', 'researcher', 'rain']), S('s17:taxi', 'taxi stacks', ['two stacks of taxi trips', 'sun', 'cloud', '+5% badge']),
        S('s18', 'steady meter', ['windscreen drops', 'wiper', 'dashboard', 'meter $14']), S('s18:but', 'taxi queue', ['TAXI sign', 'one cab leaving', 'long queue', 'umbrellas', 'angry rider']),
        S('s18:many', 'left in the rain', ['full taxi splashing', 'soaked riders', 'neon street', 'rain']), S('s19', 'your ride arrives', ['awning', 'ride car pulling up', 'you waving', 'arriving screen'])],
      sfx: [] }),
  makePiece('ub-end', 'Story Short (Uber in the rain): the city hex map with one small red patch around your street; the patch cooling as a clock turns; you walking from the red-lit corner to a calm street; you on the bus-shelter bench as the fare drops; you warm in the back seat, rain on the window; the tug of war of riders over a single ride car; you waving goodbye as your ride pulls away (CTA)',
    { canvas: 'tall', mood: 'dark', Component: UbEnd,
      beats: [...beat('s20', ['', 'good', 'surge', 'local', 'changes', 'fast']), ...beat('s21', ['', 'streets', 'red', 'or', 'wait', 'minutes', 'price', 'drop']),
        ...beat('s22', ['', 'paying', 'rain', "you're#2", 'win', 'war', 'few', 'nearby']), ...beat('s23', ['', 'insights'])],
      scenes: [S('s20', 'local surge', ['city hex map', 'small red patch', 'your pin', 'dashed circle']), S('s20:changes', 'cooling fast', ['hex map cooling', 'clock', 'your pin']),
        S('s21', 'walk out of the red', ['red-lit corner', 'shop row', 'you with umbrella', 'calm street', 'lamp']), S('s21:or', 'wait a few minutes', ['bus shelter', 'you on the bench', 'clock', 'fare dropping', 'rain']),
        S('s22', 'back seat', ['car window', 'raindrops', 'warm seat', 'you smiling']), S("s22:you're#2", 'tug of war', ['rope', 'riders pulling', 'one ride car', 'neon street', 'rain']),
        S('s23', 'follow for more', ['quiet street', 'ride car pulling away', 'you waving', 'folded umbrella', 'easing rain'])],
      sfx: [] }),
]
