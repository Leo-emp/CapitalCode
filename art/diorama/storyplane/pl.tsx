// ============================================================
// STORY SHORT — "Why Plane Tickets Get More Expensive the Closer You Get to Your Flight" (owner script 2026-12-05,
// job 20261205-0336_why-plane-tickets-get-more-expensive-the-closer-you-get-to-y). "You" story: you + Leo in identical seats,
// Leo paid $190, you paid $260 → the hidden price groups → who books late → the timing twist → the takeaway.
// Cast: our usual hero as YOU, plLeo (your friend), plPlanner (airline pricing manager), plMum + plDad (holidaymakers),
// plBiz (business traveller), plAgent (gate agent), plResearch (the study). Fresh sets in props.tsx.
// Every shot 1.5–4 s (owner rule r133), every set dense, nothing covers a face; still cameras with motion on cues.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, LightPool, Grade, BigHand, Crowd, type At } from '../story/kit'
import {
  SW, SH, INK, SKY, PEACH, SUN, CORAL, TURQ, MINT, CREAM, RED, GREEN, GOLD, LILAC, GROUPS, AIRLINE, Grad, Glow, BB, IN, rnd, Phone, Thumb,
  DaySky, Cloud, CloudSea, Jet, CabinAisle, SeatPair, SeatFront, Receipt, PriceTag, Coin, Bill, Flat, Sofa, FlightApp, PricingRoom, Terminal,
  Dispenser, FareHall, FamilyHome, Laptop, MeetingRoom, CompanyCard, RuleTicket, ResearchDesk, PriceHills, SunnyTown, Tram, Suitcase, BigCalendar,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))

// # small sparkle burst
const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = SUN, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)

// ============================================================ INTRO — the old hook in front (owner 2026-12-05, h1–h3)
// # "You check a flight, come back a few days later, and the same seat costs more. So why do tickets get pricier as your
// # flight gets closer? Picture this." — five fresh settings, none used later: a morning bus stop that turns to evening,
// # the phone close-up over street bokeh, the check-in hall price screen, the runway countdown at dusk, the jet in the sky.
const PlIntro: React.FC<PieceProps> = ({ f, c, to }) => {
  const h1 = c('h1'), come = c('h1:come'), later = c('h1:later'), and1 = c('h1:and'), same1 = c('h1:same'), seat = c('h1:seat'), more1 = c('h1:more')
  const h2 = c('h2'), tickets = c('h2:tickets'), pricier = c('h2:pricier'), as2 = c('h2:as'), closer = c('h2:closer')
  // # owner 2026-12-07: "Picture this." (h3) cut, so the runway shot runs to the end of the intro
  const h3 = to // # the intro's end now stands in for the old h3 cue (runway tag climbs until the cut)
  const shot = cut(f, [[h1, 'stop'], [and1, 'jump'], [h2, 'why'], [as2, 'closer']])

  if (shot === 'stop') {
    // # a bus stop on a city street: you check the flight on your phone in the morning; "a few days later" the day sign
    // # flips 1→4, the sky turns to evening and the windows light up — you're back at the same stop, checking again
    const eve = easeInOut(span(f, come, later + 8)), day = 1 + Math.min(3, Math.floor(span(f, come, later + 4) * 3.999))
    const flip = (span(f, come, later + 4) * 3) % 1
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.04, easeInOut(span(f, h1, and1))) }}>
      <Grad id="i1-eve" top="#4A3A8A" bottom="#F2A08A" h={1300} />
      <g opacity={1 - eve}><Grad id="i1-sky2" top="#8FD0F4" bottom="#E4F4FF" h={1300} /></g><circle cx={860} cy={260} r={70} fill={SUN} opacity={clamp01(1 - eve * 2.5)} />
      <g opacity={eve}><circle cx={200} cy={240} r={46} fill="#FFF2C8" /></g>
      {/* # far rooftops + a jet crossing high up */}
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={k * 190 - 20} y={420 + (k % 3) * 60} width={180} height={900} fill={['#C8B8E8', '#B8C8E8', '#D8C0D8'][k % 3]} opacity={0.6} />)}
      <g transform={`translate(${lerp(120, 300, span(f, h1, and1))} 340) scale(0.14)`}><Jet x={0} y={0} faces={false} /></g>
      {/* # street buildings: shop fronts, awnings, windows that light up in the evening */}
      {[0, 1, 2].map((k) => { const x = k * 360, col = [CORAL, TURQ, GOLD][k]
        return <g key={k}>
          <rect x={x} y={560} width={360} height={760} fill={['#F4D8C0', '#D8E8F0', '#F0E0B8'][k]} stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={x + 40 + q * 105} y={610 + r * 130} width={70} height={90} rx={6} fill={eve > 0.5 && (r + q + k) % 2 === 0 ? '#FFE08A' : '#9FD4EE'} stroke={INK} strokeWidth={4} />))}
          <path d={`M${x + 10} 1010 H${x + 350} L${x + 330} 1080 H${x + 30} Z`} fill={col} stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((s) => <path key={s} d={`M${x + 30 + s * 64} 1080 v-70`} stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />)}
          <rect x={x + 40} y={1100} width={280} height={200} fill="#BFE6F7" stroke={INK} strokeWidth={5} />
          <text x={x + 180} y={1060} textAnchor="middle" fill="#FFFFFF" style={BB(40, 3)}>{['BAKERY', 'BOOKS', 'CAFÉ'][k]}</text></g> })}
      {/* # pavement + kerb + road */}
      <rect y={1300} width={SW} height={360} fill="#D8D0C4" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1300 L${k * 130 - 60} 1660`} stroke="#C0B8AC" strokeWidth={4} />)}
      <rect y={1660} width={SW} height={260} fill="#6A6A78" /><path d="M0 1790 H1080" stroke="#FFFFFF" strokeWidth={10} strokeDasharray="70 50" />
      {/* # the bus shelter with a SUNNY BAY holiday poster, the day sign, a bench and a bin */}
      <g transform="translate(250 0)">
        <rect x={-210} y={940} width={20} height={620} fill="#8A94A4" stroke={INK} strokeWidth={4} /><rect x={190} y={940} width={20} height={620} fill="#8A94A4" stroke={INK} strokeWidth={4} />
        <path d="M-240 920 H240 L220 960 H-220 Z" fill={TURQ} stroke={INK} strokeWidth={6} />
        <rect x={-180} y={980} width={360} height={420} fill="#DFF3FB" opacity={0.6} stroke={INK} strokeWidth={4} />
        <g transform="translate(0 1180)"><rect x={-140} y={-170} width={280} height={340} rx={10} fill="#FFE6B0" stroke={INK} strokeWidth={5} />
          <rect x={-140} y={20} width={280} height={150} fill="#6EC0E0" /><circle cx={70} cy={-60} r={44} fill={SUN} />
          <path d="M-140 60 Q-60 30 0 60 T140 60" stroke="#FFFFFF" strokeWidth={6} fill="none" />
          <text y={-110} textAnchor="middle" fill={CORAL} style={BB(46, 2)}>SUNNY BAY</text><text y={140} textAnchor="middle" fill="#FFFFFF" style={BB(36, 2)}>FLY THERE</text></g>
        <rect x={-170} y={1440} width={340} height={30} rx={8} fill="#C8763A" stroke={INK} strokeWidth={5} />
      </g>
      <BigCalendar x={820} y={1140} s={0.5} top="DAY" big={String(day)} c={eve > 0.5 ? LILAC : CORAL} flip={f > come && f < later + 4 ? flip : 0} />
      <path d="M820 1250 V1560" stroke="#8A94A4" strokeWidth={14} />
      <g transform="translate(980 1560)"><rect x={-40} y={-120} width={80} height={120} rx={10} fill="#5A8A5A" stroke={INK} strokeWidth={5} /></g>
      <Cast who="hero" pose={act(f, [[h1, 'phone', 'smiling'], [come, 'walkA', 'neutral'], [later - 2, 'phone', 'neutral']])} at={P(560, 1600, 0.95)} f={f} />
      {/* # what's on your phone: a little screen bubble — the $190 flight in the morning, loading again in the evening */}
      {(() => { const am = 1 - on(f, come - 4, 6), pm = on(f, later, 6), o = Math.max(am, pm)
        return <g opacity={o} transform="translate(800 860)"><path d="M-150 -120 H150 Q170 -120 170 -100 V60 Q170 80 150 80 H-40 L-110 140 L-80 80 H-150 Q-170 80 -170 60 V-100 Q-170 -120 -150 -120 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
          <rect x={-150} y={-104} width={300} height={44} rx={10} fill={TURQ} /><text x={-136} y={-72} fill="#FFFFFF" style={BB(30, 2)}>SK 214 · SUNNY BAY</text>
          {am > 0.5 ? <text y={40} textAnchor="middle" fill={GREEN} style={BB(100)}>$190</text>
            : <g>{[0, 1, 2].map((k) => <circle key={k} cx={-50 + k * 50} cy={10} r={14} fill={INK} opacity={0.3 + 0.7 * (Math.min(2, Math.floor(span(f, later, later + 30) * 3)) >= k ? 1 : 0)} />)}</g>}</g> })()}
      {/* # a pigeon on the kerb */}
      <g transform="translate(140 1640)"><ellipse rx={34} ry={22} fill="#8A8EA4" stroke={INK} strokeWidth={4} /><circle cx={30} cy={-20} r={14} fill="#8A8EA4" stroke={INK} strokeWidth={4} /><path d="M44 -20 l14 4 l-14 4" fill={GOLD} /></g>
      <rect width={SW} height={SH} fill="#3A2A6A" opacity={eve * 0.12} />
      <Grade id="i1-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'jump') {
    // # close on your phone over evening street lights: SAME SEAT 14A, and the $190 flips to $260 with a red arrow
    const flipT = span(f, seat - 2, seat + 8), price = f < seat + 3 ? 190 : 260
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, and1, h2))) }}>
      <Grad id="i2" top="#3A2E6A" bottom="#C87A8A" />
      {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={(k * 211) % 1080} cy={160 + ((k * 337) % 1500)} r={40 + ((k * 41) % 90)} fill={['#FFE08A', '#FF9A8A', '#9FD4EE', '#FFFFFF'][k % 4]} opacity={0.22} />)}
      <Phone x={540} y={960} s={1.05} r={4}><FlightApp price={price} c={price === 190 ? GREEN : RED} flip={flipT > 0 && flipT < 1 ? flipT : 0} up={pop(f, more1 - 4, 10)} /></Phone>
      <g opacity={pop(f, same1 - 2, 8)} transform="translate(540 300) rotate(-3)"><rect x={-260} y={-62} width={520} height={124} rx={62} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><text y={24} textAnchor="middle" fill={INK} style={BB(70, 3)}>SAME SEAT · 14A</text></g>
      <Thumb x={500} y={1560} s={1.6} r={-4} skin={['#2B5DA8', '#1A3E7A']} sleeve="#2B8FE0" />
      <Sparkle x={700} y={1020} t={span(f, more1, more1 + 16)} c={RED} />
      <Grade id="i2-g" tint="#FF9ABF" tintO={0.04} vig={0.4} />
    </Shot>
  }
  if (shot === 'why') {
    // # the check-in hall: a big fare screen for SK 214 to Sunny Bay rolls up $190 → $260; you scratch your head under it, a "?" pops
    const roll = easeInOut(span(f, tickets, pricier + 18)), val = Math.round(lerp(190, 260, roll))
    return <Shot cam={still()}>
      <Terminal id="i3" board={false} tone="sunrise" />
      {/* # check-in desks with queue posts */}
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${200 + k * 340} 1440)`}><rect x={-120} y={-90} width={240} height={90} fill="#E8E0D4" stroke={INK} strokeWidth={5} /><rect x={-120} y={-130} width={240} height={40} fill={[TURQ, CORAL, GOLD][k]} stroke={INK} strokeWidth={5} /><g transform="translate(0 -110)"><rect x={-22} y={-12} width={44} height={30} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><path d="M-10 -12 V-20 H10 V-12" stroke="#FFFFFF" strokeWidth={4} fill="none" /></g></g>)}
      {/* # the fare screen */}
      <g transform="translate(540 560)"><rect x={-400} y={-230} width={800} height={460} rx={24} fill="#1E2A44" stroke={INK} strokeWidth={10} />
        <text x={-350} y={-150} fill="#9FD4EE" style={BB(54, 3)}>SK 214 · SUNNY BAY</text>
        <text x={-350} y={-80} fill="#FFFFFF" style={IN(30, 700)}>Economy · same seat</text>
        <text y={120} textAnchor="middle" fill={val > 200 ? '#FF8A7A' : '#7AE8A0'} style={BB(230)}>{`$${val}`}</text>
        <g opacity={roll > 0.05 ? 1 : 0} transform="translate(300 40)"><path d="M0 60 L0 -50 M-34 -16 L0 -50 L34 -16" stroke="#FF8A7A" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g></g>
      <Cast who="plBiz" pose={act(f, [[h2, 'walkA', 'neutral']])} at={P(lerp(940, 860, span(f, h2, as2)), 1560, 0.7)} f={f} flip />
      <Cast who="hero" pose={act(f, [[h2, 'scratchHead', 'thinking']])} at={P(460, 1720, 1.05)} f={f} />
      <Suitcase x={640} y={1720} s={0.9} c={TURQ} />
      <g opacity={pop(f, h2 + 2, 8)} transform={`translate(330 1080) scale(${lerp(0.6, 1, pop(f, h2 + 2, 8))})`}><circle r={80} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={46} textAnchor="middle" fill={CORAL} style={BB(140)}>?</text></g>
      <Grade id="i3-g" tint="#FFC79A" tintO={0.05} vig={0.34} />
    </Shot>
  }
  if (shot === 'closer') {
    // # the runway at dusk: your jet taxis closer and closer; the DAYS TO GO sign counts 30 → 3 while its price tag climbs
    const g = easeInOut(span(f, as2, h3)), days = Math.max(3, Math.round(lerp(30, 3, easeInOut(span(f, as2, closer + 14)))))
    const tagV = Math.round(lerp(190, 260, easeInOut(span(f, as2, closer + 14))))
    return <Shot cam={still()}>
      <DaySky id="i4" h={1200} sun={[300, 980]} tone="dusk" />
      <Cloud x={820} y={360} s={0.6} tint="#FFC8B8" /><Cloud x={260} y={520} s={0.45} tint="#FFC8B8" />
      {/* # terminal + tower on the horizon */}
      <rect x={0} y={1020} width={SW} height={180} fill="#8A7AA8" /><rect x={760} y={760} width={70} height={260} fill="#9A8AB8" stroke={INK} strokeWidth={5} /><rect x={720} y={700} width={150} height={80} rx={14} fill="#BFE6F7" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={30 + k * 85} y={1060} width={60} height={40} fill="#FFE08A" opacity={0.7} />)}
      {/* # runway with edge lights converging */}
      <path d="M0 1200 H1080 V1920 H0 Z" fill="#5A5A6A" />
      <path d="M540 1200 L540 1920" stroke="#FFFFFF" strokeWidth={14} strokeDasharray="80 60" />
      {Array.from({ length: 8 }, (_, k) => { const t = k / 7; return <g key={k}><circle cx={lerp(440, 40, t)} cy={lerp(1210, 1900, t)} r={lerp(6, 16, t)} fill="#FFE08A" /><circle cx={lerp(640, 1040, t)} cy={lerp(1210, 1900, t)} r={lerp(6, 16, t)} fill="#FFE08A" /></g> })}
      <g transform={`translate(540 ${lerp(1230, 1420, g)}) scale(${lerp(0.35, 0.8, g)})`}><Jet x={0} y={0} faces={false} /></g>
      {/* # the countdown sign and the climbing price tag */}
      <BigCalendar x={250} y={560} s={0.62} top="DAYS TO GO" big={String(days)} c={TURQ} />
      <PriceTag x={800} y={lerp(700, 470, easeInOut(span(f, as2, closer + 14)))} s={1.0} r={8} text={`$${tagV}`} c="#FFFFFF" ink={tagV > 200 ? RED : GREEN} />
      <Grade id="i4-g" tint="#FF9ABF" tintO={0.05} vig={0.36} />
    </Shot>
  }
  // # picture: the jet high over the clouds, the camera drifting in toward its windows (into row 14)
  const z = easeInOut(span(f, h3, h3 + 40))
  return <Shot cam={{ x: lerp(540, 600, z), y: lerp(960, 1000, z), z: lerp(1.0, 1.5, z) }}>
    <DaySky id="i5" h={SH} sun={[860, 380]} tone="day" />
    <Cloud x={180} y={420} s={0.8} /><Cloud x={900} y={620} s={0.6} /><Cloud x={520} y={260} s={0.5} />
    <CloudSea y={1380} seed={5} />
    <Jet x={560} y={1000} s={1.15} r={-4} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${120 - k * 40} ${1040 + k * 26} H${-200}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
    <Grade id="i5-g" tint="#FFE2B0" tintO={0.04} vig={0.28} />
  </Shot>
}

// ============================================================ HOOK — identical seats, $190 vs $260, the airline planned it (s1–s5)
const PlHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), identical = c('s1:identical'), flight = c('s1:flight'), destination = c('s1:destination')
  const s2 = c('s2'), leo2 = c('s2:leo'), paid2 = c('s2:paid'), ninety = c('s2:ninety')
  const s3 = c('s3'), paid3 = c('s3:paid'), sixty = c('s3:sixty')
  const s4 = c('s4'), seventy = c('s4:seventy'), more4 = c('s4:more'), nothing = c('s4:nothing'), extra = c('s4:extra')
  const s5 = c('s5'), strangest = c('s5:strangest'), airline = c('s5:airline'), planned = c('s5:planned')
  const shot = cut(f, [[s1, 'seats'], [flight, 'sky'], [s2, 'leo'], [s3, 'you'], [s4, 'diff'], [s5, 'room']])

  if (shot === 'seats') {
    // # row 14: you at the window, Leo on the aisle — identical blue seats, reading lights, pretzels, clouds outside
    const glow = pop(f, identical, 12)
    return <Shot cam={{ x: 540, y: lerp(1000, 960, easeInOut(span(f, s1, flight))), z: lerp(1.08, 1.0, easeInOut(span(f, s1, flight))) }}>
      <SeatPair id="h1" crew={<Cast who="plAgent" pose={act(f, [[0, "idle", "smiling"]])} at={P(990, 1180, 0.62)} f={f} flip />} />
      <rect x={140} y={850} width={320} height={720} rx={76} fill="none" stroke={SUN} strokeWidth={12 * glow} opacity={glow} />
      <rect x={480} y={850} width={320} height={720} rx={76} fill="none" stroke={SUN} strokeWidth={12 * glow} opacity={glow} />
      <Cast who="hero" pose={act(f, [[s1, 'sit', 'smiling'], [identical, 'sit', 'neutral']])} at={P(300, 1580, 1.25)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s1, 'sit', 'smiling'], [identical + 8, 'sit', 'smug']])} at={P(640, 1580, 1.25)} f={f} flip />
      <SeatFront y={1450} />
      <Sparkle x={300} y={860} t={span(f, identical, identical + 18)} /><Sparkle x={640} y={860} t={span(f, identical + 4, identical + 22)} />
      <Grade id="h1-g" tint="#FFE2B0" tintO={0.06} vig={0.32} />
    </Shot>
  }
  if (shot === 'sky') {
    // # the same flight: the jet climbing over layered clouds at sunrise; the sunny coast + town on the horizon; a far jet, gulls
    const g = easeInOut(span(f, flight, s2)), dest = on(f, destination - 8, 14)
    return <Shot cam={still()}>
      <DaySky id="h2" h={SH} sun={[820, 640]} tone="sunrise" />
      {/* # horizon: sea + coast + little white town (the destination) */}
      <path d="M0 900 L1080 900 L1080 1000 L0 1000 Z" fill="#6EC0E0" />
      <path d="M560 900 Q700 840 860 860 Q980 870 1080 840 L1080 900 Z" fill="#E8C88A" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <g key={k}><rect x={660 + k * 52} y={862 - (k % 3) * 14} width={40} height={38 + (k % 3) * 14} fill={['#FFFFFF', '#FFD8C8', '#FFE8B8'][k % 3]} stroke={INK} strokeWidth={3} /><path d={`M${656 + k * 52} ${862 - (k % 3) * 14} l24 -18 l24 18 Z`} fill={CORAL} stroke={INK} strokeWidth={2} /></g>)}
      <g opacity={dest}><circle cx={850} cy={820} r={34} fill="none" stroke={SUN} strokeWidth={6} /><Glow id="h2-dest" x={850} y={850} r={160} c="#FFF2C0" o={0.6} /></g>
      {/* # far clouds, a far jet, gulls */}
      <Cloud x={160} y={420} s={0.7} tint="#FFD8C0" /><Cloud x={980} y={330} s={0.5} tint="#FFD8C0" /><Cloud x={560} y={260} s={0.4} tint="#FFD8C0" />
      <g transform={`translate(${lerp(300, 380, g)} 560) scale(0.16)`}><Jet x={0} y={0} faces={false} dir={-1} /></g>
      {[0, 1, 2].map((k) => <path key={k} d={`M${420 + k * 50} ${700 + k * 14} q14 -14 28 0 q14 -14 28 0`} stroke={INK} strokeWidth={4} fill="none" />)}
      {/* # layered cloud banks, peach to white */}
      <g opacity={0.95}>{Array.from({ length: 7 }, (_, k) => <Cloud key={k} x={k * 180 - 40} y={1040 + (k % 2) * 30} s={0.9} tint="#FFD8C0" />)}</g>
      <rect x={0} y={1090} width={SW} height={120} fill="#FFF2E8" />
      {/* # our jet */}
      <Jet x={lerp(470, 600, g)} y={lerp(1300, 1220, g)} s={0.9} r={-7} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${lerp(470, 600, g) - 430} ${lerp(1300, 1220, g) + 60 + k * 26} H${lerp(470, 600, g) - 640 - k * 60}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
      <CloudSea y={1420} seed={3} />
      <Grade id="h2-g" tint="#FFC79A" tintO={0.06} vig={0.28} />
    </Shot>
  }
  if (shot === 'leo') {
    // # Leo leans back, pretzel in hand, and holds up his green $190 boarding receipt
    const up = pop(f, paid2, 12)
    return <Shot cam={{ x: 620, y: 1000, z: 1.18 }}>
      <SeatPair id="h3" crew={<Cast who="plAgent" pose={act(f, [[0, "idle", "smiling"]])} at={P(990, 1180, 0.62)} f={f} flip />} />
      <Cast who="hero" pose={act(f, [[s2, 'sit', 'neutral']])} at={P(300, 1580, 1.25)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s2, 'sit', 'smiling'], [paid2, 'holdUp', 'smug']])} at={P(640, 1580, 1.25)} f={f} flip />
      <SeatFront y={1450} />
      <Receipt x={lerp(640, 760, up)} y={lerp(1200, 700, up)} s={0.72} r={8} name="LEO" price="$190" c={GREEN} o={up} />
      <Sparkle x={760} y={880} t={span(f, ninety, ninety + 16)} c={GREEN} />
      <Grade id="h3-g" tint="#FFE2B0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'you') {
    // # you hold up yours: red $260 — your face drops
    const up = pop(f, s3, 12)
    return <Shot cam={{ x: 420, y: 1000, z: 1.18 }}>
      <SeatPair id="h4" crew={<Cast who="plAgent" pose={act(f, [[0, "idle", "smiling"]])} at={P(990, 1180, 0.62)} f={f} flip />} />
      <Cast who="hero" pose={act(f, [[s3, 'holdUp', 'neutral'], [sixty, 'holdUp', 'shocked']])} at={P(300, 1580, 1.25)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s3, 'sit', 'smug']])} at={P(640, 1580, 1.25)} f={f} flip />
      <SeatFront y={1450} />
      <Receipt x={lerp(300, 260, up)} y={lerp(1200, 700, up)} s={0.72} r={-8} name="YOU" price="$260" c={RED} o={up} />
      <g opacity={pop(f, sixty, 8)}><path d="M420 760 L460 700 M470 790 L540 760 M400 720 L400 660" stroke={RED} strokeWidth={10} strokeLinecap="round" /></g>
      <Grade id="h4-g" tint="#FFD0C0" tintO={0.07} vig={0.36} />
    </Shot>
  }
  if (shot === 'diff') {
    // # the two receipts side by side over the trays; $70 in notes peels off yours and flutters away; you facepalm, Leo shrugs
    const fly = span(f, seventy, nothing + 20)
    return <Shot cam={still()}>
      <SeatPair id="h5" crew={<Cast who="plAgent" pose={act(f, [[0, "idle", "smiling"]])} at={P(990, 1180, 0.62)} f={f} flip />} />
      <Cast who="hero" pose={act(f, [[s4, 'sit', 'worried'], [nothing, 'facepalm', 'worried']])} at={P(300, 1580, 1.25)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s4, 'sit', 'smug'], [extra, 'shrug', 'smiling']])} at={P(640, 1580, 1.25)} f={f} flip />
      <SeatFront y={1450} />
      <Receipt x={260} y={640} s={0.56} r={-4} name="YOU" price="$260" c={RED} />
      <Receipt x={680} y={640} s={0.56} r={4} name="LEO" price="$190" c={GREEN} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => { const t = clamp01((fly * 1.4) - k * 0.08)
        return <Bill key={k} x={260 + t * (k % 2 ? 260 : -200) + Math.sin(t * 8 + k) * 40} y={680 - t * (400 + k * 30)} s={0.7} r={t * 200 * (k % 2 ? 1 : -1)} /> })}
      <g opacity={pop(f, more4, 10)} transform="translate(470 330)"><rect x={-170} y={-70} width={340} height={140} rx={70} fill={RED} stroke={INK} strokeWidth={7} /><text y={36} textAnchor="middle" fill="#FFFFFF" style={BB(110)}>+$70</text></g>
      <Grade id="h5-g" tint="#FFE2B0" tintO={0.06} vig={0.34} />
    </Shot>
  }
  // # room: the airline's pricing room — the planner smiles at the big seat map in five price colours (planned it that way)
  const fill = easeInOut(span(f, airline - 6, planned + 30))
  return <Shot cam={{ x: 540, y: lerp(980, 900, easeInOut(span(f, s5, planned + 20))), z: lerp(1.0, 1.08, easeInOut(span(f, s5, planned + 20))) }}>
    <PricingRoom id="h6" fill={fill} />
    <Cast who="plPlanner" pose={act(f, [[s5, 'armsCrossed', 'smug'], [planned, 'point', 'smug']])} at={P(560, 1740, 1.1)} f={f} />
    <Cast who="plResearch" pose={act(f, [[s5, 'typeSit', 'neutral']])} at={P(180, 1620, 0.78)} f={f} />
    <Glow id="h6-gl" x={560} y={1200} r={300} c="#FFE6A0" o={0.18} />
    <Grade id="h6-g" tint="#9AE8FF" tintO={0.05} vig={0.4} />
  </Shot>
}


// # hangar showroom backdrop: truss roof, tall glazed hangar doors with runway light, hanging banners, tool carts, velvet ropes
const HangarBack: React.FC<{ id: string }> = ({ id }) => <g>
  <Grad id={id} top="#5A6A9A" bottom="#8A9AC8" h={1400} />
  {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 135} 180 L${540} 60`} stroke="#4A5A88" strokeWidth={6} />)}
  <path d="M0 180 H1080" stroke="#3A4A78" strokeWidth={14} />
  {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={40 + k * 170} y={380} width={150} height={860} fill="#BFE6F7" stroke={INK} strokeWidth={6} />
    <rect x={40 + k * 170} y={380} width={150} height={860} fill="#FFFFFF" opacity={0.25} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M${40 + k * 170} ${380 + r * 215} H${190 + k * 170}`} stroke={INK} strokeWidth={4} />)}
    <path d={`M${60 + k * 170} 1000 L${170 + k * 170} 900`} stroke="#FFFFFF" strokeWidth={10} opacity={0.5} /></g>)}
  <rect x={0} y={1090} width={SW} height={150} fill="#9AA6B8" opacity={0.55} />
  {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <rect key={k} x={60 + k * 130} y={1150} width={60} height={10} rx={5} fill="#FFFFFF" opacity={0.8} />)}
  <path d="M900 1140 L960 980 L1000 980 L980 1140 Z" fill={CORAL} stroke={INK} strokeWidth={5} />
  {[['SKYLARK', 230, CORAL], ['SHOWROOM', 850, TURQ]].map(([txt, x, col]) => <g key={txt as string} transform={`translate(${x} 200)`}><path d="M0 0 V40" stroke={INK} strokeWidth={4} /><rect x={-110} y={40} width={220} height={300} rx={10} fill={col as string} stroke={INK} strokeWidth={6} /><path d="M-110 340 L0 300 L110 340" fill="#FFFFFF" opacity={0.25} /><text y={210} textAnchor="middle" fill="#FFFFFF" style={BB(44, 3)} transform="rotate(-90 0 190)">{txt}</text></g>)}
  <rect x={0} y={1240} width={SW} height={20} fill="#3A4A78" />
  <g transform="translate(70 1380)"><rect x={-50} y={-110} width={100} height={110} rx={8} fill={RED} stroke={INK} strokeWidth={5} />{[-80, -50, -20].map((y) => <path key={y} d={`M-50 ${y} H50`} stroke={INK} strokeWidth={4} />)}<circle cx={-30} cy={6} r={10} fill={INK} /><circle cx={30} cy={6} r={10} fill={INK} /></g>
  <g transform="translate(1010 1380)"><rect x={-40} y={-150} width={80} height={150} rx={8} fill="#F7C531" stroke={INK} strokeWidth={5} /><path d="M-40 -110 H40" stroke={INK} strokeWidth={4} /></g>
</g>

// ============================================================ FLASHBACK — two months ago, Leo books, you wait, four days later $260 (s6–s15)
const PlFlash: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), months = c('s6:months'), opened = c('s6:opened')
  const s7 = c('s7'), ninety7 = c('s7:ninety')
  const s8 = c('s8'), booked = c('s8:booked'), imm = c('s8:immediately')
  const s9 = c('s9'), wait9 = c('s9:wait'), payday = c('s9:payday')
  const s10 = c('s10'), later = c('s10:later'), checked = c('s10:checked')
  const s11 = c('s11'), sixty11 = c('s11:sixty')
  const s12 = c('s12'), same1 = c('s12:same'), flight12 = c('s12:flight'), same3 = c('s12:same#3'), time12 = c('s12:time')
  const s13 = c('s13'), suddenly = c('s13:suddenly'), worth = c('s13:worth'), more13 = c('s13:more')
  const s14 = c('s14'), exactly = c('s14:exactly')
  const s15 = c('s15'), pricing = c('s15:pricing'), never = c('s15:never')
  const shot = cut(f, [[s6, 'sofa'], [s7, 'phone'], [s8, 'booked'], [s9, 'wait'], [s10, 'night'], [s11, 'jump'], [s12, 'board'], [s13, 'hangar'], [s14, 'notreally'], [pricing - 6, 'gate']])

  if (shot === 'sofa') {
    // # two months earlier: your flat in warm evening light — you and Leo side by side on the sofa, both opening the app; the calendar rolls back
    return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, s6, s7))) }}>
      <Flat id="f1" />
      <BigCalendar x={250} y={820} s={0.62} top="2 MONTHS" big="−8W" c={TURQ} flip={span(f, months - 4, months + 14)} />
      <Sofa x={560} y={1560} />
      <Cast who="hero" pose={act(f, [[s6, 'sit', 'smiling'], [opened, 'phone', 'smiling']])} at={P(420, 1560, 1.0)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s6, 'sit', 'smiling'], [opened - 4, 'phone', 'smiling']])} at={P(700, 1560, 1.0)} f={f} flip />
      <Sofa x={560} y={1560} front />
      <g transform="translate(560 1720)"><rect x={-200} y={-30} width={400} height={40} rx={10} fill="#C8763A" stroke={INK} strokeWidth={5} /><rect x={-120} y={-80} width={80} height={50} rx={8} fill={SUN} stroke={INK} strokeWidth={4} /><circle cx={80} cy={-50} r={26} fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>
      <Grade id="f1-g" tint="#FFB86B" tintO={0.07} vig={0.36} />
    </Shot>
  }
  if (shot === 'phone') {
    // # over your shoulder: the flight card at $190, Leo's phone right beside yours showing the same card
    return <Shot cam={still()}>
      <Grad id="f2" top="#FFD8B0" bottom="#FFC090" />
      {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={200 + ((k * 331) % 1400)} r={50 + ((k * 37) % 80)} fill={['#FFFFFF', '#FFE6A0', CORAL, TURQ][k % 4]} opacity={0.18} />)}
      <Phone x={380} y={900} s={0.95} r={-5}><FlightApp price={190} c={GREEN} /></Phone>
      <Phone x={820} y={980} s={0.62} r={6}><FlightApp price={190} c={GREEN} /></Phone>
      <Thumb x={330} y={1430} s={1.5} r={-6} skin={['#2B5DA8', '#1A3E7A']} sleeve="#2B8FE0" />
      <Thumb x={850} y={1350} s={1.1} r={8} skin={['#E8B48E', '#C8906A']} sleeve="#F29A2E" />
      <Sparkle x={390} y={980} t={span(f, ninety7, ninety7 + 16)} c={GREEN} />
      <Grade id="f2-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'booked') {
    // # Leo taps BOOK NOW straight away: BOOKED, confetti, Leo throws his arms up on the sofa; you still scrolling
    const tap = on(f, booked - 4, 4) * (1 - on(f, booked + 2, 6)), done = f >= booked
    return <Shot cam={{ x: 620, y: 980, z: 1.08 }}>
      <Flat id="f3" />
      <Sofa x={560} y={1560} />
      <Cast who="hero" pose={act(f, [[s8, 'phone', 'neutral']])} at={P(420, 1560, 1.0)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s8, 'phone', 'smiling'], [booked + 2, 'celebrate', 'smiling']])} at={P(700, 1560, 1.0)} f={f} flip />
      <Sofa x={560} y={1560} front />
      <Phone x={860} y={760} s={0.42} r={8}><FlightApp price={190} c={GREEN} booked={done ? 1 : 0} tap={tap} /></Phone>
      {Array.from({ length: 22 }, (_, k) => { const t = span(f, booked, booked + 40); return <rect key={k} x={700 + Math.cos(k * 1.7) * 380 * t} y={700 - Math.sin(k * 2.3 + 1) * 300 * t + 500 * t * t} width={18} height={30} rx={4} fill={[SUN, CORAL, TURQ, GREEN, LILAC][k % 5]} transform={`rotate(${k * 40 + t * 400} ${700 + Math.cos(k * 1.7) * 380 * t} ${700 - Math.sin(k * 2.3 + 1) * 300 * t + 500 * t * t})`} opacity={t > 0 && t < 1 ? 1 : 0} /> })}
      <Grade id="f3-g" tint="#FFB86B" tintO={0.07} vig={0.36} />
    </Shot>
  }
  if (shot === 'wait') {
    // # you decide to wait for payday: you get up, pat your empty pockets and point at the circled payday on the calendar
    return <Shot cam={{ x: 400, y: 1000, z: 1.08 }}>
      <Flat id="f4" calendar={false} />
      <BigCalendar x={260} y={760} s={0.8} top="PAYDAY" big="28" c={CORAL} />
      <circle cx={260} cy={830} r={lerp(0, 110, pop(f, payday, 10))} fill="none" stroke={RED} strokeWidth={12} opacity={pop(f, payday, 10)} />
      <Sofa x={760} y={1560} />
      <Cast who="plLeo" pose={act(f, [[s9, 'relax', 'smiling']])} at={P(840, 1560, 0.95)} f={f} flip />
      <Sofa x={760} y={1560} front />
      <Cast who="hero" pose={act(f, [[s9, 'emptyPockets', 'worried'], [payday - 6, 'point', 'smiling']])} at={P(500, 1700, 1.1)} f={f} flip />
      <Grade id="f4-g" tint="#FFB86B" tintO={0.07} vig={0.36} />
    </Shot>
  }
  if (shot === 'night') {
    // # four days later, at night: the calendar pages flip by; you back on the sofa under the lamp, checking again
    return <Shot cam={still()}>
      <Flat id="f5" night calendar={false} />
      <BigCalendar x={260} y={760} s={0.7} top="+4 DAYS" big={String(Math.min(4, 1 + Math.floor(span(f, s10, later + 6) * 4)))} c={TURQ} flip={(span(f, s10, later + 6) * 4) % 1} />
      <Sofa x={600} y={1560} c={['#5A6AC8', '#3E4AA4']} />
      <Cast who="hero" pose={act(f, [[s10, 'sit', 'neutral'], [checked - 6, 'phone', 'neutral']])} at={P(600, 1560, 1.05)} f={f} />
      <Sofa x={600} y={1560} c={['#5A6AC8', '#3E4AA4']} front />
      <Glow id="f5-ph" x={620} y={1180} r={180} c="#BFE6FF" o={on(f, checked - 6, 8) * 0.5} />
      <Grade id="f5-g" tint="#8A7AFF" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'jump') {
    // # the same card now: the price flips from $190 to $260 with a red arrow; your hand freezes
    const fl = span(f, s11 - 2, s11 + 12)
    return <Shot cam={still()}>
      <Grad id="f6" top="#4A3E70" bottom="#6A5A8E" />
      {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={200 + ((k * 331) % 1400)} r={50 + ((k * 37) % 80)} fill={['#FFE08A', '#BFE6FF', CORAL][k % 3]} opacity={0.14} />)}
      <Phone x={540} y={900} s={1.15} r={-3}><FlightApp price={fl < 0.5 ? 190 : 260} c={fl < 0.5 ? GREEN : RED} flip={fl} up={pop(f, sixty11, 8)} /></Phone>
      <Thumb x={470} y={1520} s={1.7} r={-4} skin={['#2B5DA8', '#1A3E7A']} sleeve="#2B8FE0" />
      <Glow id="f6-gl" x={540} y={900} r={600} c="#BFE6FF" o={0.15} />
      <Grade id="f6-g" tint="#8A7AFF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'board') {
    // # same airline, same flight, same time: you at the gate under the departures board — SK 214 highlights, three ticks land
    return <Shot cam={{ x: 540, y: lerp(900, 980, easeInOut(span(f, s12, time12 + 20))), z: 1.04 }}>
      <Terminal id="f7" hi={0} />
      {[same1, flight12, same3].map((at, k) => <g key={k} opacity={pop(f, at, 8)} transform={`translate(${[310, 560, 800][k]} 1000) scale(${0.6 + pop(f, at, 8) * 0.4})`}><circle r={52} fill={GREEN} stroke={INK} strokeWidth={6} /><path d="M-24 2 L-6 22 L26 -18" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
      <Crowd n={6} x0={60} x1={1020} y={1500} s={0.7} colors={['#FF9AB8', '#7ED39A', '#B8A0E8', '#FFB65C']} />
      <Cast who="hero" pose={act(f, [[s12, 'lookFar', 'thinking'], [time12, 'think', 'thinking']])} at={P(540, 1720, 1.15)} f={f} />
      <Suitcase x={700} y={1720} s={1.1} c={TURQ} />
      <Grade id="f7-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'hangar') {
    // # did the plane get worth more? a hangar showroom: the jet on a turntable, a gold crown lowered onto it, a giant price tag rising
    const up = easeOut(span(f, worth - 6, more13 + 10))
    return <Shot cam={still()}>
      <HangarBack id="f8" />
      {[200, 540, 880].map((lx) => <g key={lx}><path d={`M${lx} 180 V300`} stroke={INK} strokeWidth={5} /><path d={`M${lx - 60} 300 L${lx + 60} 300 L${lx + 40} 270 L${lx - 40} 270 Z`} fill="#3A3448" /><path d={`M${lx - 60} 300 L${lx - 240} 1300 L${lx + 240} 1300 L${lx + 60} 300 Z`} fill="#FFF2C0" opacity={0.12} /></g>)}
      <rect x={0} y={1400} width={SW} height={520} fill="#C8CCD6" /><ellipse cx={540} cy={1460} rx={480} ry={80} fill="#E8B84A" stroke={INK} strokeWidth={7} /><ellipse cx={540} cy={1440} rx={460} ry={70} fill="#F2C94A" stroke={INK} strokeWidth={5} />
      {[60, 300, 780, 1020].map((x) => <g key={x}><rect x={x - 8} y={1540} width={16} height={110} fill="#C8A040" stroke={INK} strokeWidth={3} /><circle cx={x} cy={1536} r={14} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}<path d="M60 1560 Q180 1610 300 1560 M780 1560 Q900 1610 1020 1560" stroke="#B0283A" strokeWidth={12} fill="none" />
      <Jet x={540} y={1240} s={1.0} r={0} />
      <g transform={`translate(560 ${lerp(700, 1120, easeOut(span(f, suddenly - 4, suddenly + 16)))})`}><path d="M-80 0 L-100 -90 L-50 -50 L0 -110 L50 -50 L100 -90 L80 0 Z" fill={SUN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />{[-60, 0, 60].map((cx) => <circle key={cx} cx={cx} cy={-20} r={10} fill={CORAL} stroke={INK} strokeWidth={3} />)}</g>
      <PriceTag x={830} y={lerp(980, 720, up)} s={lerp(0.7, 1.15, up)} r={-10} text={up > 0.5 ? '$$$' : '$'} c="#FFFFFF" ink={RED} />
      <Cast who="plPlanner" pose={act(f, [[s13, 'present', 'smiling']])} at={P(170, 1700, 0.95)} f={f} />
      <Cast who="hero" pose={act(f, [[s13, 'scratchHead', 'thinking']])} at={P(930, 1760, 1.05)} f={f} flip />
      <Sparkle x={560} y={1080} t={span(f, worth, worth + 18)} />
      <Grade id="f8-g" tint="#FFE2B0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'notreally') {
    // # not exactly: the crown tips off and the tag snaps back down; you shake your head
    const drop = easeInOut(span(f, s14, exactly + 10))
    return <Shot cam={still()}>
      <HangarBack id="f9" />
      <rect x={0} y={1400} width={SW} height={520} fill="#C8CCD6" /><ellipse cx={540} cy={1460} rx={480} ry={80} fill="#E8B84A" stroke={INK} strokeWidth={7} /><ellipse cx={540} cy={1440} rx={460} ry={70} fill="#F2C94A" stroke={INK} strokeWidth={5} />
      {[60, 300, 780, 1020].map((x) => <g key={x}><rect x={x - 8} y={1540} width={16} height={110} fill="#C8A040" stroke={INK} strokeWidth={3} /><circle cx={x} cy={1536} r={14} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}<path d="M60 1560 Q180 1610 300 1560 M780 1560 Q900 1610 1020 1560" stroke="#B0283A" strokeWidth={12} fill="none" />
      <Jet x={540} y={1240} s={1.0} />
      <g transform={`translate(${lerp(560, 860, drop)} ${lerp(1120, 1500, drop)}) rotate(${drop * 120})`}><path d="M-80 0 L-100 -90 L-50 -50 L0 -110 L50 -50 L100 -90 L80 0 Z" fill={SUN} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
      <g opacity={pop(f, exactly, 8)} transform="translate(540 600)"><circle r={130} fill="#FFFFFF" stroke={RED} strokeWidth={14} /><path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>
      <Cast who="hero" pose={act(f, [[s14, 'crossNoA', 'neutral', 'crossNoB', 10]])} at={P(930, 1760, 1.05)} f={f} flip />
      <Grade id="f9-g" tint="#FFE2B0" tintO={0.05} vig={0.4} />
    </Shot>
  }
  // # gate: a full gate of passengers on their phones — above each head a ghostly price tag they can't see, every one different
  const ghost = on(f, pricing - 6, 14)
  return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.06, easeInOut(span(f, pricing - 6, s15 + 120))) }}>
    <Terminal id="f10" board={false} />
    {[['plMum', 140, 1620], ['plBiz', 330, 1640], ['plDad', 560, 1620], ['plAgent', 760, 1640], ['plLeo', 950, 1630]].map(([who, x, y], k) => <g key={k}>
      <Cast who={who as string} pose={act(f, [[pricing - 6, k % 2 ? 'phone' : 'idle', 'neutral']])} at={P(x as number, y as number, 0.82)} f={f} flip={k % 2 === 1} />
      <g opacity={ghost * 0.55} transform={`translate(${x} ${(y as number) - 470})`}><path d="M-70 -40 L50 -40 L84 0 L50 40 L-70 40 Z" fill={GROUPS[[0, 4, 1, 3, 2][k]].c} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="10 8" /><text x={-10} y={16} textAnchor="middle" fill="#FFFFFF" style={BB(48)}>${GROUPS[[0, 4, 1, 3, 2][k]].p}</text></g>
    </g>)}
    <Cast who="hero" pose={act(f, [[pricing - 6, 'phone', 'thinking'], [never, 'think', 'thinking']])} at={P(540, 1800, 1.12)} f={f} />
    <Grade id="f10-g" tint="#FFE2B0" tintO={0.05} vig={0.34} />
  </Shot>
}

// ============================================================ THE GROUPS — identical seats, a dozen price groups, the machines that sell out (s16–s28)
const PlGroups: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), economy = c('s16:economy')
  const s17 = c('s17'), identical17 = c('s17:identical')
  const s18 = c('s18'), sell = c('s18:sell'), price18 = c('s18:price')
  const s19 = c('s19'), groups = c('s19:groups'), dozen = c('s19:dozen')
  const s20 = c('s20'), invisible = c('s20:invisible'), tags = c('s20:tags')
  const s21 = c('s21'), cheapest = c('s21:cheapest'), first = c('s21:first')
  const s22 = c('s22'), sold = c('s22:sold'), disappears = c('s22:disappears')
  const s23 = c('s23'), opens = c('s23:opens'), higher = c('s23:higher')
  const s24 = c('s24'), next24 = c('s24:next')
  const s25 = c('s25'), leo25 = c('s25:leo'), bought = c('s25:bought'), group25 = c('s25:group')
  const s26 = c('s26'), returned = c('s26:returned'), gone = c('s26:gone')
  const s27 = c('s27'), better = c('s27:better')
  const s28 = c('s28'), cheaper = c('s28:cheaper')
  const shot = cut(f, [[s16, 'aisle'], [s17, 'same'], [s18, 'tags'], [s19, 'map'], [groups, 'deck'], [s20, 'ghost'], [s21, 'hall'], [s22, 'soldout'], [s23, 'next'], [s25, 'leo'], [s26, 'you'], [s27, 'compare']])
  const lit = (at: number) => on(f, at, 8)

  if (shot === 'aisle') {
    // # looking down the aisle of the empty cabin before boarding — rows of identical seats into the distance; the camera glides in
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.12, easeInOut(span(f, s16, s17))) }}>
      <CabinAisle id="g1" heads={0} />
      <Cast who="plAgent" pose={act(f, [[s16, 'present', 'smiling']])} at={P(540, 1500, 0.55)} f={f} />
      <Sparkle x={300} y={1300} t={span(f, economy, economy + 18)} /><Sparkle x={780} y={1300} t={span(f, economy + 4, economy + 22)} />
      <Grade id="g1-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'same') {
    // # three seats side by side, empty, with matching pillows and the same legroom ruler under each: identical
    return <Shot cam={still()}>
      <SeatPair id="g2" cart={false} />
      {[0, 1, 2].map((k) => <g key={k} opacity={pop(f, identical17 - 6 + k * 4, 8)}><path d={`M${[300, 640, 950][k] - 110} 1600 H${[300, 640, 950][k] + 110}`} stroke={SUN} strokeWidth={10} /><path d={`M${[300, 640, 950][k] - 110} 1580 V1620 M${[300, 640, 950][k] + 110} 1580 V1620`} stroke={SUN} strokeWidth={10} /><text x={[300, 640, 950][k]} y={1680} textAnchor="middle" fill={INK} style={BB(50)}>31"</text></g>)}
      <Sparkle x={300} y={880} t={span(f, identical17, identical17 + 16)} /><Sparkle x={640} y={880} t={span(f, identical17 + 3, identical17 + 19)} /><Sparkle x={950} y={880} t={span(f, identical17 + 6, identical17 + 22)} />
      <Grade id="g2-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'tags') {
    // # but the airline doesn't sell them at one price: price tags drop onto every seat in the cabin, five different colours
    return <Shot cam={{ x: 540, y: 960, z: 1.05 }}>
      <CabinAisle id="g3" heads={0} tags={on(f, sell - 4, 14)} tagFor={(k, side) => (k * 2 + (side > 0 ? 1 : 0) + Math.floor(k / 3)) % 5} />
      <Cast who="plPlanner" pose={act(f, [[s18, 'idle', 'smug'], [price18, 'present', 'smug']])} at={P(540, 1560, 0.6)} f={f} />
      <Grade id="g3-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'map') {
    // # the planner's screen: the seat map fills in group by group, five price colours
    return <Shot cam={{ x: 540, y: lerp(900, 820, easeInOut(span(f, s19, groups))), z: lerp(1.05, 1.2, easeInOut(span(f, s19, groups))) }}>
      <PricingRoom id="g4" fill={easeInOut(span(f, s19 - 4, groups))} />
      <Cast who="plPlanner" pose={act(f, [[s19, 'point', 'smiling']])} at={P(840, 1720, 1.0)} f={f} flip />
      <Grade id="g4-g" tint="#9AE8FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'deck') {
    // # a dozen or more: the planner fans out a deck of twelve fare cards, cheapest green to dearest red
    const fan = easeOut(span(f, groups, dozen + 14))
    return <Shot cam={still()}>
      <PricingRoom id="g5" />
      <rect x={0} y={0} width={SW} height={SH} fill="#1A2238" opacity={0.35} />
      {Array.from({ length: 12 }, (_, k) => { const a = (k - 5.5) * 9 * fan, g = GROUPS[Math.min(4, Math.floor(k / 2.5))], price = 190 + k * 20
        return <g key={k} transform={`translate(540 1250) rotate(${a}) translate(0 -480)`} opacity={on(f, groups + k, 6)}>
          <rect x={-90} y={-150} width={180} height={300} rx={22} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-90} y={-150} width={180} height={80} rx={22} fill={g.c} stroke={INK} strokeWidth={6} />
          <text y={-92} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>{String.fromCharCode(65 + k)}</text><text y={60} textAnchor="middle" fill={g.d} style={BB(70)}>${price}</text></g> })}
      <Cast who="plPlanner" pose={act(f, [[groups, 'hold', 'smug'], [dozen, 'present', 'smug']])} at={P(540, 1800, 1.1)} f={f} />
      <Grade id="g5-g" tint="#9AE8FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'ghost') {
    // # think of them as invisible price tags: the cabin full of passengers, glassy tags shimmering over every seat; a magnifier makes one solid
    const mag = easeInOut(span(f, invisible, tags + 20))
    return <Shot cam={{ x: 540, y: 960, z: 1.05 }}>
      <CabinAisle id="g6" heads={1} tags={0.32} tagFor={(k, side) => (k * 3 + (side > 0 ? 2 : 0)) % 5} />
      <g transform={`translate(${lerp(300, 420, mag)} ${lerp(900, 980, mag)})`}><circle r={150} fill="#BFE6FF" opacity={0.3} stroke={INK} strokeWidth={12} /><path d="M100 110 L210 230" stroke="#7A4A2A" strokeWidth={34} strokeLinecap="round" />
        <g opacity={on(f, tags - 4, 8)}><path d="M-70 -40 L50 -40 L84 0 L50 40 L-70 40 Z" fill={GROUPS[2].c} stroke={INK} strokeWidth={6} /><text x={-10} y={18} textAnchor="middle" fill="#FFFFFF" style={BB(54)}>$260</text></g></g>
      <Grade id="g6-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'hall' || shot === 'soldout' || shot === 'next' || shot === 'leo' || shot === 'you') {
    // # the fare hall: five ticket machines, one per price group. Only the cheapest is lit first; passengers queue at it
    const shut0 = shot === 'hall' ? 0 : easeInOut(span(f, sold - 4, disappears + 8)), lit1 = shot === 'next' ? lit(opens - 4) : shot === 'leo' || shot === 'you' ? 1 : 0, lit2 = shot === 'next' ? lit(next24 - 4) : shot === 'leo' || shot === 'you' ? 1 : 0
    const camX = shot === 'next' ? lerp(400, 640, easeInOut(span(f, s23, next24 + 10))) : shot === 'leo' || shot === 'you' ? 420 : 470
    return <Shot cam={{ x: camX, y: 980, z: shot === 'hall' ? 1.0 : 1.08 }}>
      <FareHall id={`g7${shot}`} />
      {GROUPS.map((g, k) => <Dispenser key={k} x={150 + k * 195} y={1440} gi={k} s={0.95} lit={k === 0 ? 1 - shut0 : k === 1 ? lit1 : k === 2 ? lit2 : 0} shut={k === 0 ? (shot === 'leo' ? 0 : shut0) : 0} out={k === 0 && shot === 'hall' ? (f % 40) / 40 : 0} />)}
      {shot === 'hall' && <g>
        {['plMum', 'plDad', 'plLeo', 'plBiz'].map((who, k) => <Cast key={k} who={who} pose={act(f, [[s21, k === 2 ? 'hold' : 'idle', 'smiling']])} at={P(160 + k * 120, 1760 + k * 14, 0.82)} f={f} flip />)}
        <Sparkle x={150} y={1040} t={span(f, cheapest, cheapest + 16)} c={GREEN} />
      </g>}
      {shot === 'soldout' && <g>
        {['plMum', 'plDad'].map((who, k) => <Cast key={k} who={who} pose={act(f, [[s22, 'hold', 'smiling'], [disappears, k ? 'shrug' : 'despair', 'worried']])} at={P(250 + k * 160, 1760, 0.82)} f={f} />)}
      </g>}
      {shot === 'next' && <g>
        <Cast who="plBiz" pose={act(f, [[s23, 'walkA', 'neutral', 'walkB', 14], [higher, 'idle', 'neutral']])} at={P(lerp(160, 360, easeInOut(span(f, s23, higher))), 1760, 0.85)} f={f} />
        <Sparkle x={345} y={1160} t={span(f, opens, opens + 16)} c={GROUPS[1].c} /><Sparkle x={540} y={1160} t={span(f, next24, next24 + 16)} c={GROUPS[2].c} />
      </g>}
      {shot === 'leo' && <g>
        <Cast who="plLeo" pose={act(f, [[s25, 'holdUp', 'smiling'], [group25, 'celebrate', 'smiling']])} at={P(250, 1760, 1.0)} f={f} />
        <g transform="translate(250 1080) rotate(-6)"><rect x={-70} y={-90} width={140} height={180} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-70} y={-90} width={140} height={50} rx={12} fill={GROUPS[0].c} stroke={INK} strokeWidth={6} /><text y={50} textAnchor="middle" fill={GROUPS[0].d} style={BB(60)}>$190</text></g>
      </g>}
      {shot === 'you' && <g>
        <Cast who="hero" pose={act(f, [[s26, 'walkA', 'neutral', 'walkB', 14], [returned + 6, 'reachUp', 'worried'], [gone, 'slump', 'worried']])} at={P(lerp(600, 290, easeInOut(span(f, s26, returned + 6))), 1760, 1.05)} f={f} flip />
      </g>}
      <Grade id={`g7${shot}-g`} tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # compare: two identical seats on display — same seat, so "better seat" is crossed out; only the tags differ: $190 vs $260
  return <Shot cam={still()}>
    <FareHall id="g8" />
    {[340, 740].map((sx, k) => <g key={k}><ellipse cx={sx} cy={1500} rx={190} ry={40} fill="#C8C0B4" stroke={INK} strokeWidth={5} />
      <rect x={sx - 130} y={920} width={260} height={560} rx={64} fill="#3E6AB8" stroke={INK} strokeWidth={7} /><rect x={sx - 104} y={944} width={208} height={96} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={sx - 170} y={1300} width={340} height={120} rx={36} fill="#36609E" stroke={INK} strokeWidth={6} />
      <g opacity={on(f, cheaper - 4, 8)} transform={`translate(${sx} 860) rotate(${k ? 6 : -6})`}><PriceTag x={0} y={0} s={0.85} text={k ? '$260' : '$190'} c={k ? RED : GREEN} ink="#FFFFFF" /></g></g>)}
    <g opacity={on(f, better - 4, 8)}><text x={540} y={1200} textAnchor="middle" fill={INK} style={BB(90)}>=</text></g>
    <Cast who="hero" pose={act(f, [[s27, 'think', 'thinking'], [cheaper, 'facepalm', 'worried']])} at={P(540, 1840, 1.0)} f={f} />
    <Grade id="g8-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}


// ============================================================ WHO BOOKS — holidaymakers early, business late, the rules, flexibility + urgency (s29–s42)
const PlWho: React.FC<PieceProps> = ({ f, c }) => {
  const s29 = c('s29'), clever = c('s29:clever')
  const s30 = c('s30'), every = c('s30:every'), cheaply = c('s30:cheaply')
  const s31 = c('s31'), knows = c('s31:knows'), passengers = c('s31:passengers')
  const s32 = c('s32'), months32 = c('s32:months'), holidaymakers = c('s32:holidaymakers')
  const s33 = c('s33'), compare = c('s33:compare'), deal = c('s33:deal')
  const s34 = c('s34'), minute = c('s34:minute'), business = c('s34:business')
  const s35 = c('s35'), meetings = c('s35:meetings'), date = c('s35:date')
  const s36 = c('s36'), employers = c('s36:employers'), paying = c('s36:paying')
  const s37 = c('s37'), restrictions = c('s37:restrictions')
  const s38 = c('s38'), early = c('s38:early'), limited = c('s38:limited')
  const s39 = c('s39'), live = c('s39:live')
  const s40 = c('s40'), cant = c("s40:can't")
  const s41 = c('s41'), charging41 = c('s41:charging'), seat41 = c('s41:seat')
  const s42 = c('s42'), flexibility = c('s42:flexibility'), urgency = c('s42:urgency')
  const shot = cut(f, [[s29, 'clever'], [s30, 'allgreen'], [s31, 'profiles'], [s32, 'family'], [s33, 'laptop'], [s34, 'rush'], [s35, 'meeting'], [s36, 'card'], [s37, 'ticket'], [s39, 'familyok'], [s40, 'bizno'], [s41, 'plinth']])

  if (shot === 'clever') {
    // # the planner taps her temple with a sly smile in front of the glowing seat map
    return <Shot cam={{ x: 560, y: 1080, z: 1.2 }}>
      <PricingRoom id="w1" />
      <Cast who="plPlanner" pose={act(f, [[s29, 'pointUp', 'smug']])} at={P(560, 1740, 1.1)} f={f} />
      <Sparkle x={520} y={1080} t={span(f, clever, clever + 16)} />
      <Grade id="w1-g" tint="#9AE8FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'allgreen') {
    // # why not sell every seat cheaply? the seat map flips to all green $190 — and the takings meter on the desk drops
    const g = easeInOut(span(f, every - 4, cheaply + 6))
    return <Shot cam={still()}>
      <PricingRoom id="w2" />
      <g opacity={g}><rect x={180} y={620} width={720} height={300} fill="#2A3454" />{Array.from({ length: 22 }, (_, col) => Array.from({ length: 6 }, (_, row) => <rect key={`${col}-${row}`} x={250 + col * 30} y={630 + row * 44 + (row >= 3 ? 24 : 0)} width={22} height={34} rx={6} fill={GROUPS[0].c} />))}</g>
      <g transform="translate(830 1250)"><rect x={-130} y={-200} width={260} height={200} rx={16} fill="#E8E2D6" stroke={INK} strokeWidth={6} /><rect x={-104} y={-170} width={208} height={70} rx={8} fill="#1E2A44" /><text y={-118} textAnchor="middle" fill={g > 0.5 ? RED : GREEN} style={BB(50)}>${Math.round(lerp(41800, 25080, g)).toLocaleString('en-US')}</text>
        <rect x={-80} y={-80} width={160} height={50} rx={10} fill={g > 0.5 ? RED : GREEN} /></g>
      <Cast who="plPlanner" pose={act(f, [[s30, 'think', 'thinking'], [cheaply, 'crossNoA', 'worried', 'crossNoB', 10]])} at={P(400, 1740, 1.05)} f={f} />
      <Grade id="w2-g" tint="#9AE8FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'profiles') {
    // # it knows its passengers: the wall screen shows two traveller cards — a beach family and a suit with a briefcase
    return <Shot cam={still()}>
      <PricingRoom id="w3" />
      <rect x={70} y={460} width={940} height={560} rx={24} fill="#1A2238" stroke={INK} strokeWidth={8} />
      {[0, 1].map((k) => <g key={k} opacity={pop(f, (k ? passengers : knows) - 6, 10)} transform={`translate(${k ? 770 : 310} 740)`}>
        <rect x={-210} y={-240} width={420} height={480} rx={26} fill={k ? '#E4E8F0' : '#FFF4D8'} stroke={INK} strokeWidth={6} />
        <rect x={-210} y={-240} width={420} height={80} rx={26} fill={k ? '#5E6878' : SUN} stroke={INK} strokeWidth={6} />
        <text y={-186} textAnchor="middle" fill={k ? '#FFFFFF' : INK} style={BB(46, 4)}>{k ? 'LATE BOOKER' : 'EARLY BOOKER'}</text>
        {k ? <g><rect x={-90} y={20} width={180} height={130} rx={14} fill="#5A3A2A" stroke={INK} strokeWidth={5} /><path d="M-40 20 V-10 H40 V20" stroke={INK} strokeWidth={8} fill="none" /><g transform="translate(120 -40)"><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M0 0 V-40 M0 0 L28 14" stroke={RED} strokeWidth={7} strokeLinecap="round" /></g></g>
          : <g><circle cx={-80} cy={-40} r={60} fill={SUN} /><path d="M-170 150 Q0 80 170 150 Z" fill="#FFE0A0" /><rect x={-190} y={60} width={380} height={50} fill="#2EA8C8" /><path d="M80 120 Q70 0 120 -60" stroke="#8A5A2A" strokeWidth={10} fill="none" /><path d="M120 -60 Q60 -70 40 -30 M120 -60 Q170 -80 190 -40" stroke="#2E9A5A" strokeWidth={12} fill="none" strokeLinecap="round" /></g>}
      </g>)}
      <Cast who="plPlanner" pose={act(f, [[s31, 'present', 'smiling']])} at={P(540, 1740, 1.05)} f={f} />
      <Grade id="w3-g" tint="#9AE8FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'family') {
    // # holidaymakers months ahead: mum and dad at home in front of the beach poster and the family planner, already dreaming
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.05, easeInOut(span(f, s32, s33))) }}>
      <FamilyHome id="w4" />
      <Cast who="plMum" pose={act(f, [[s32, 'point', 'smiling'], [holidaymakers, 'celebrate', 'smiling']])} at={P(330, 1720, 1.05)} f={f} />
      <Cast who="plDad" pose={act(f, [[s32, 'idle', 'smiling'], [months32, 'pointUp', 'smiling']])} at={P(720, 1720, 1.05)} f={f} flip />
      <Grade id="w4-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'laptop') {
    // # they compare prices: dad at the table with three airline tabs, mum leaning in, both pointing at the cheapest
    return <Shot cam={{ x: 540, y: 1100, z: 1.12 }}>
      <FamilyHome id="w5" />
      <Cast who="plDad" pose={act(f, [[s33, 'typeSit', 'thinking'], [deal, 'typeSit', 'smiling']])} at={P(470, 1520, 1.0)} f={f} />
      <Laptop x={560} y={1255} s={0.9} pick={pop(f, compare, 8)} />
      <Cast who="plMum" pose={act(f, [[s33, 'idle', 'smiling'], [compare, 'point', 'smiling'], [deal, 'thumbsUp', 'smiling']])} at={P(830, 1700, 1.0)} f={f} flip />
      <rect x={180} y={1260} width={720} height={40} rx={10} fill="#C8763A" stroke={INK} strokeWidth={6} />
      <g transform="translate(300 1250)"><rect x={-24} y={-60} width={48} height={60} rx={8} fill="#FFB65C" stroke={INK} strokeWidth={4} /></g>
      <Grade id="w5-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'rush') {
    // # last-minute business traveller: suit, tie, briefcase, running through the terminal past the board
    const x = lerp(-80, 760, easeInOut(span(f, s34 - 4, s35)))
    return <Shot cam={still()}>
      <Terminal id="w6" hi={3} />
      <Crowd n={7} x0={40} x1={1040} y={1520} s={0.66} colors={['#FF9AB8', '#7ED39A', '#B8A0E8', '#FFB65C']} />
      <Cast who="plBiz" pose={act(f, [[s34 - 4, 'runA', 'worried', 'runB', 8]])} at={P(x, 1780, 1.1)} f={f} />
      <g transform={`translate(${x - 120} 1600)`}><rect x={-60} y={-60} width={120} height={90} rx={12} fill="#5A3A2A" stroke={INK} strokeWidth={5} /></g>
      {[0, 1, 2].map((k) => <path key={k} d={`M${x - 160 - k * 30} ${1300 + k * 60} H${x - 300 - k * 40}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
      <Grade id="w6-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'meeting') {
    // # meetings to attend: the meeting room with the clock ticking toward 9; that date can't move
    return <Shot cam={still()}>
      <MeetingRoom id="w7" clock={span(f, s35, date + 20) * 2 + 17.8} />
      <g opacity={pop(f, meetings - 4, 10)} transform="translate(780 1080)"><rect x={-170} y={-60} width={340} height={120} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-6} textAnchor="middle" fill={INK} style={IN(30, 800)}>BOARD MEETING</text><text y={40} textAnchor="middle" fill={RED} style={IN(30, 800)}>TUE · 9:00 AM</text></g>
      <Cast who="plBiz" pose={act(f, [[s35, 'nervous', 'worried'], [date, 'crossNoA', 'worried', 'crossNoB', 10]])} at={P(540, 1760, 1.1)} f={f} />
      <Grade id="w7-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'card') {
    // # and their employer may be paying: the company card slides into his hand; the $380 fare doesn't make him blink
    const slide = easeOut(span(f, employers - 6, paying + 6))
    return <Shot cam={still()}>
      <MeetingRoom id="w8" />
      <rect x={0} y={0} width={SW} height={SH} fill="#1A2238" opacity={0.25} />
      <Phone x={760} y={760} s={0.55} r={6}><FlightApp price={380} c={RED} /></Phone>
      <Cast who="plBiz" pose={act(f, [[s36, 'idle', 'neutral'], [employers, 'receive', 'smiling'], [paying, 'thumbsUp', 'smiling']])} at={P(380, 1760, 1.1)} f={f} />
      <CompanyCard x={lerp(1200, 560, slide)} y={lerp(1300, 1180, slide)} s={0.85} r={lerp(20, -8, slide)} />
      <Glow id="w8-gl" x={560} y={1180} r={260} c="#FFE6A0" o={0.3 * slide} />
      <Grade id="w8-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'ticket') {
    // # restrictions on cheap tickets: the green $190 ticket on the counter — BOOK EARLY and LIMITED CHANGES stamps slam down
    const st = (at: number) => clamp01((f - at) / 6)
    const second = f >= limited - 8
    return <Shot cam={still()}>
      <FareHall id="w9" />
      <rect x={0} y={1000} width={SW} height={500} fill="#E8D8C0" stroke={INK} strokeWidth={7} /><rect x={0} y={1000} width={SW} height={40} fill="#C8763A" stroke={INK} strokeWidth={6} />
      <RuleTicket x={540} y={1250} s={1.15} r={-3} stamps={[st(early - 2), st(limited - 2)]} />
      <g transform={`translate(${second ? 700 : 380} ${lerp(760, 1060, clamp01(((second ? f - limited : f - early) + 8) / 8))})`} opacity={on(f, restrictions, 8)}><rect x={-60} y={-200} width={120} height={150} rx={20} fill="#7A4A2A" stroke={INK} strokeWidth={6} /><rect x={-90} y={-50} width={180} height={50} rx={10} fill={RED} stroke={INK} strokeWidth={6} /></g>
      <Cast who="plAgent" pose={act(f, [[s37, 'present', 'neutral'], [early, 'point', 'neutral']])} at={P(940, 1840, 0.9)} f={f} flip />
      <Grade id="w9-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'familyok') {
    // # holidaymakers can live with those rules: the family nods, stamped ticket pinned to their planner
    return <Shot cam={still()}>
      <FamilyHome id="w10" />
      <RuleTicket x={790} y={980} s={0.5} r={8} stamps={[1, 1]} />
      <Cast who="plMum" pose={act(f, [[s39, 'nodA', 'smiling', 'nodB', 12], [live, 'thumbsUp', 'smiling']])} at={P(330, 1720, 1.05)} f={f} />
      <Cast who="plDad" pose={act(f, [[s39, 'thumbsUp', 'smiling']])} at={P(620, 1720, 1.05)} f={f} flip />
      <Grade id="w10-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'bizno') {
    // # business travellers often can't: he pushes the rule-stamped ticket away and takes the red flexible one
    return <Shot cam={still()}>
      <Terminal id="w11" />
      <RuleTicket x={lerp(380, 120, easeInOut(span(f, s40, cant + 8)))} y={1140} s={0.6} r={-14} stamps={[1, 1]} />
      <RuleTicket x={760} y={lerp(1400, 1120, pop(f, cant, 12))} s={0.6} r={8} c={GROUPS[4].c} price="$380" />
      <Cast who="plBiz" pose={act(f, [[s40, 'push', 'worried'], [cant, 'stop', 'neutral']])} at={P(540, 1780, 1.1)} f={f} />
      <Grade id="w11-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  // # plinth: one seat on a display stand; its $190 base block gets FLEXIBILITY and URGENCY blocks stacked on top → $380
  // # owner cut 2026-12-07 shifted timings: the SEAT $190 block now drops in on "charging" so the screen changes inside s41
  const b0 = pop(f, charging41 - 4, 10), b1 = pop(f, flexibility - 4, 10), b2 = pop(f, urgency - 4, 10)
  return <Shot cam={still()}>
    <FareHall id="w12" />
    <ellipse cx={360} cy={1500} rx={220} ry={46} fill="#C8C0B4" stroke={INK} strokeWidth={5} />
    <rect x={240} y={900} width={240} height={560} rx={60} fill="#3E6AB8" stroke={INK} strokeWidth={7} /><rect x={264} y={924} width={192} height={90} rx={32} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={200} y={1300} width={320} height={110} rx={32} fill="#36609E" stroke={INK} strokeWidth={6} />
    <g transform="translate(780 1440)">
      <g opacity={b0} transform={`translate(0 ${lerp(-350, 0, b0)})`}><rect x={-170} y={-150} width={340} height={150} rx={18} fill={GROUPS[0].c} stroke={INK} strokeWidth={6} /><text x={0} y={-90} textAnchor="middle" fill="#FFFFFF" style={BB(48, 3)}>SEAT</text><text x={0} y={-30} textAnchor="middle" fill="#FFFFFF" style={BB(52)}>$190</text></g>
      <g opacity={b1} transform={`translate(0 ${lerp(-500, -150, b1)})`}><rect x={-170} y={-150} width={340} height={150} rx={18} fill={GROUPS[2].c} stroke={INK} strokeWidth={6} /><text y={-62} textAnchor="middle" fill="#FFFFFF" style={BB(52, 3)}>FLEXIBILITY</text></g>
      <g opacity={b2} transform={`translate(0 ${lerp(-650, -300, b2)})`}><rect x={-170} y={-150} width={340} height={150} rx={18} fill={GROUPS[4].c} stroke={INK} strokeWidth={6} /><text y={-62} textAnchor="middle" fill="#FFFFFF" style={BB(56, 3)}>URGENCY</text></g>
      <g opacity={b2} transform="translate(0 -468)"><text textAnchor="middle" fill={RED} stroke="#FFFFFF" strokeWidth={4} paintOrder="stroke" style={BB(96)}>$380</text></g>
    </g>
    <Cast who="plBiz" pose={act(f, [[s41, 'idle', 'neutral'], [seat41, 'point', 'neutral'], [urgency, 'shrug', 'neutral']])} at={P(150, 1820, 0.85)} f={f} />
    <Grade id="w12-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ TIMING — the study, the last-week peak, the twist (too early costs too), the valley (s43–s48)
const PlTime: React.FC<PieceProps> = ({ f, c }) => {
  const s43 = c('s43'), timing = c('s43:timing')
  const s44 = c('s44'), study = c('s44:study'), week = c('s44:week'), fifty = c('s44:fifty'), best = c('s44:best'), window44 = c('s44:window')
  const s45 = c('s45')
  const s46 = c('s46'), seven = c('s46:seven'), thirty = c('s46:thirty')
  const s47 = c('s47'), earliest = c('s47:earliest')
  const s48 = c('s48'), weeks = c('s48:weeks'), departure = c('s48:departure')
  const shot = cut(f, [[s43, 'road'], [s44, 'desk'], [week - 8, 'peak'], [best - 6, 'valley1'], [s45, 'twist'], [seven - 4, 'early'], [s47, 'look'], [s48, 'meadow']])
  const me = (x: number, y: number, pose: ReturnType<typeof act>, s = 0.8) => <Cast who="hero" pose={pose} at={P(x, y, s)} f={f} />

  if (shot === 'road') {
    // # timing matters: the price landscape — hills, a valley, a little farm; you set off along the road with your suitcase
    return <Shot cam={{ x: 540, y: lerp(1100, 980, easeInOut(span(f, s43, s44))), z: 1.0 }}>
      <PriceHills id="t1" flags={pop(f, timing, 12)} />
      {me(lerp(120, 260, easeInOut(span(f, s43, s44))), 1520, act(f, [[s43, 'walkA', 'smiling', 'walkB', 14]]), 0.75)}
      <Suitcase x={lerp(40, 180, easeInOut(span(f, s43, s44)))} y={1520} s={0.8} />
      <Grade id="t1-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'desk') {
    // # one study of US domestic flights: the researcher at a wall map as flight arcs draw themselves coast to coast
    return <Shot cam={still()}>
      <ResearchDesk id="t2" arcs={easeInOut(span(f, s44, week - 8))} />
      <Cast who="plResearch" pose={act(f, [[s44, 'present', 'smiling'], [study + 10, 'point', 'smiling']])} at={P(540, 1760, 1.1)} f={f} />
      <Grade id="t2-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'peak') {
    // # the same week as departure: the right-hand peak glows red, +59% flag planted on top; a booker sweats up the slope
    return <Shot cam={{ x: lerp(700, 780, easeInOut(span(f, week - 8, best))), y: 920, z: 1.25 }}>
      <PriceHills id="t3" hi={pop(f, week, 10)} />
      <g opacity={pop(f, fifty - 4, 10)} transform="translate(700 860)"><path d="M0 40 V-160" stroke={INK} strokeWidth={10} /><path d="M0 -160 L170 -120 L0 -80 Z" fill={RED} stroke={INK} strokeWidth={6} /><text x={70} y={-112} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>+59%</text></g>
      <Cast who="plBiz" pose={act(f, [[week - 8, 'walkA', 'worried', 'walkB', 12]])} at={P(lerp(820, 880, span(f, week - 8, best)), 920, 0.6)} f={f} />
      <Grade id="t3-g" tint="#FFD0C0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'valley1') {
    // # compared with the best window: the camera drops into the green valley between the hills
    return <Shot cam={{ x: 540, y: lerp(1000, 1080, easeInOut(span(f, best - 6, s45))), z: 1.15 }}>
      <PriceHills id="t4" meadow={pop(f, window44 - 4, 12)} />
      {/* # foreground below the road (owner cut 2026-12-07 made this shot hold longer): a farm fence, hay bales and wild flowers */}
      {Array.from({ length: 12 }, (_, k) => <rect key={`fp${k}`} x={-20 + k * 100} y={1520 + Math.sin(k * 0.6) * 10} width={18} height={110} rx={4} fill="#9A6A40" stroke={INK} strokeWidth={4} />)}
      {[1550, 1600].map((y) => <path key={`fr${y}`} d={`M-40 ${y} Q540 ${y + 24} 1120 ${y}`} stroke="#B07C4C" strokeWidth={12} fill="none" />)}
      {[[210, 1760], [820, 1800]].map(([x, y]) => <g key={`hb${x}`} transform={`translate(${x} ${y})`}><ellipse rx={90} ry={70} fill="#E8C060" stroke={INK} strokeWidth={5} /><path d="M-60 -20 Q0 -36 60 -20 M-70 14 Q0 -2 70 14" stroke="#C49A3C" strokeWidth={6} fill="none" /></g>)}
      {/* # grass tufts on the meadow and slopes, a few birds in the evening sky */}
      {/* # even rows: one strip between the road and the fence, a few on the slopes either side of the farm */}
      {[...Array.from({ length: 24 }, (_, k) => [25 + k * 45, 1420 + (k % 3) * 18]), ...Array.from({ length: 10 }, (_, k) => [40 + k * 110, 1190 + (k % 2) * 34]).filter(([x]) => Math.abs(x - 540) > 230)].map(([x, y], k) => {
        return <path key={`gt${k}`} d={`M${x - 14} ${y} l6 -24 l8 24 l6 -30 l8 30`} stroke="#4E9E5E" strokeWidth={5} fill="none" strokeLinejoin="round" /> })}
      {[[300, 420], [380, 380], [700, 520], [760, 470], [640, 330]].map(([x, y], k) => <path key={`bd${k}`} d={`M${x - 26} ${y} q13 -16 26 0 q13 -16 26 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      {Array.from({ length: 26 }, (_, k) => { const x = 30 + k * 40 + ((k * 37) % 20), y = 1690 + ((k * 71) % 210), col = [CORAL, SUN, '#FFFFFF', LILAC][k % 4]
        return <g key={`fl${k}`}><path d={`M${x} ${y + 30} V${y}`} stroke="#3E8A4E" strokeWidth={5} /><circle cx={x} cy={y} r={13} fill={col} stroke={INK} strokeWidth={3} /><circle cx={x} cy={y} r={4} fill={GOLD} /></g> })}
      {me(540, 1180, act(f, [[best - 6, 'idle', 'smiling'], [window44, 'celebrate', 'smiling']]), 0.6)}
      <Grade id="t4-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'twist') {
    // # but here's the twist: you spin round on the road — the camera whips to the left hill
    return <Shot cam={{ x: lerp(600, 300, easeInOut(span(f, s45, seven - 4))), y: 1000, z: 1.15 }}>
      <PriceHills id="t5" />
      {me(480, 1360, act(f, [[s45, 'shock', 'shocked']]), 0.8)}
      <Grade id="t5-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'early') {
    // # booking seven to ten months early: the left hill glows yellow, +36% flag; a very-early booker stands on top
    return <Shot cam={{ x: 300, y: 940, z: 1.25 }}>
      <PriceHills id="t6" hi={pop(f, seven, 10)} />
      <g opacity={pop(f, thirty - 4, 10)} transform="translate(450 900)"><path d="M0 40 V-160" stroke={INK} strokeWidth={10} /><path d="M0 -160 L170 -120 L0 -80 Z" fill="#F7C531" stroke={INK} strokeWidth={6} /><text x={70} y={-112} textAnchor="middle" fill={INK} style={BB(44)}>+36%</text></g>
      <Cast who="plDad" pose={act(f, [[seven - 4, 'phone', 'smiling'], [thirty, 'shock', 'shocked']])} at={P(330, 900, 0.6)} f={f} />
      <Grade id="t6-g" tint="#FFF0B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'look') {
    // # the cheapest window wasn't the earliest: you on the left hilltop, looking down into the green valley, pointing
    return <Shot cam={{ x: 420, y: 1000, z: 1.1 }}>
      <PriceHills id="t7" hi={0.5} meadow={pop(f, earliest - 4, 12)} />
      {me(220, 930, act(f, [[s47, 'lookFar', 'thinking'], [earliest, 'pointDown', 'smiling']]), 0.7)}
      <Grade id="t7-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # meadow: three weeks to two and a half months — the valley lights up green, our jet flies low over it, you cheer below
  const fly = easeInOut(span(f, s48, departure + 30))
  return <Shot cam={{ x: 540, y: 1000, z: 1.05 }}>
    <PriceHills id="t8" meadow={1} flags={1} />
    <Glow id="t8-gl" x={530} y={1170} r={420} c="#C8FFB0" o={0.45 * pop(f, weeks, 12)} />
    <Jet x={lerp(-200, 1250, fly)} y={lerp(900, 760, fly)} s={0.45} r={-4} />
    {me(540, 1200, act(f, [[s48, 'idle', 'smiling'], [weeks, 'celebrate', 'smiling']]), 0.6)}
    <Grade id="t8-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ END — what to remember, compare dates, back in row 14, the sunny town (s49–s54)
const PlEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s49 = c('s49'), jump = c('s49:jump'), remember = c('s49:remember')
  const s50 = c('s50'), better = c('s50:better')
  const s51 = c('s51'), cheaper = c('s51:cheaper'), disappeared = c('s51:disappeared')
  const s52 = c('s52'), dates = c('s52:dates'), airlines = c('s52:airlines'), year = c('s52:year'), deal52 = c('s52:deal')
  const s53 = c('s53'), sitting = c('s53:sitting'), less = c('s53:less')
  const s54 = c('s54'), follow = c('s54:follow')
  const shot = cut(f, [[s49, 'sofa'], [s50, 'seat'], [s51, 'shutters'], [s52, 'dates'], [year - 6, 'yearahead'], [s53, 'row'], [less - 4, 'jet'], [s54, 'town']])

  if (shot === 'sofa') {
    // # next time a price jumps: you on the sofa, phone shows the jump — but this time you smile and remember
    return <Shot cam={{ x: 540, y: 1000, z: 1.05 }}>
      <Flat id="e1" calendar={false} />
      <Sofa x={560} y={1560} />
      <Cast who="hero" pose={act(f, [[s49, 'phone', 'neutral'], [remember, 'pointUp', 'smiling']])} at={P(560, 1560, 1.05)} f={f} />
      <Sofa x={560} y={1560} front />
      <Phone x={850} y={820} s={0.42} r={6}><FlightApp price={260} c={RED} up={pop(f, jump, 8)} /></Phone>
      <Grade id="e1-g" tint="#FFB86B" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'seat') {
    // # not because the seat got better: the seat on its stand, a gold UPGRADE ribbon crossed out
    return <Shot cam={still()}>
      <FareHall id="e2" />
      <ellipse cx={540} cy={1500} rx={240} ry={50} fill="#C8C0B4" stroke={INK} strokeWidth={5} />
      <rect x={410} y={880} width={260} height={580} rx={64} fill="#3E6AB8" stroke={INK} strokeWidth={7} /><rect x={434} y={904} width={212} height={96} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={370} y={1300} width={340} height={120} rx={36} fill="#36609E" stroke={INK} strokeWidth={6} />
      <g transform="translate(540 820) rotate(-6)"><rect x={-170} y={-50} width={340} height={100} rx={18} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(64, 4)}>UPGRADE</text></g>
      <g opacity={pop(f, better - 4, 8)}><path d="M340 720 L740 920" stroke={RED} strokeWidth={24} strokeLinecap="round" /></g>
      <Cast who="hero" pose={act(f, [[s50, 'crossNoA', 'neutral', 'crossNoB', 10]])} at={P(880, 1820, 0.95)} f={f} flip />
      <Grade id="e2-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'shutters') {
    // # the cheaper options have disappeared: the green and teal machines shuttered, only the dearer ones still lit
    const sh = (at: number) => easeInOut(span(f, at, at + 14))
    return <Shot cam={{ x: 540, y: 980, z: 1.04 }}>
      <FareHall id="e3" />
      {GROUPS.map((g, k) => <Dispenser key={k} x={150 + k * 195} y={1440} gi={k} s={0.95} lit={k >= 2 ? 1 : 0} shut={k === 0 ? 1 : k === 1 ? sh(disappeared - 8) : 0} />)}
      <Cast who="hero" pose={act(f, [[s51, 'think', 'thinking'], [cheaper, 'point', 'thinking'], [disappeared, 'nodA', 'thinking', 'nodB', 12]])} at={P(540, 1840, 1.0)} f={f} />
      <Grade id="e3-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'dates') {
    // # compare dates, check different airlines: you at your desk — a price calendar of green and red days and three airline tabs
    return <Shot cam={{ x: 540, y: 1060, z: 1.08 }}>
      <Flat id="e4" calendar={false} />
      <g transform="translate(540 760)"><rect x={-300} y={-220} width={600} height={440} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-300} y={-220} width={600} height={70} rx={20} fill={TURQ} stroke={INK} strokeWidth={7} />
        <text y={-170} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>PRICE CALENDAR</text>
        {Array.from({ length: 28 }, (_, k) => { const p = [260, 240, 190, 210, 190, 300, 330, 220, 190, 200, 260, 280, 190, 210, 230, 190, 250, 310, 380, 220, 190, 200, 260, 190, 210, 240, 300, 190][k]; const o = on(f, dates - 6 + k, 4)
          return <g key={k} opacity={o}><rect x={-280 + (k % 7) * 80} y={-130 + Math.floor(k / 7) * 84} width={70} height={74} rx={10} fill={p <= 200 ? '#D8F6E0' : p >= 300 ? '#FFE0DC' : '#FFF4D8'} stroke={p <= 200 ? GREEN : p >= 300 ? RED : GOLD} strokeWidth={4} /><text x={-245 + (k % 7) * 80} y={-78 + Math.floor(k / 7) * 84} textAnchor="middle" fill={INK} style={IN(20, 800)}>{p}</text></g> })}</g>
      <rect x={140} y={1260} width={800} height={40} rx={10} fill="#C8763A" stroke={INK} strokeWidth={6} />
      <Laptop x={540} y={1255} s={0.8} pick={pop(f, airlines, 8)} />
      <Cast who="hero" pose={act(f, [[s52, 'point', 'thinking'], [airlines, 'thumbsUp', 'smiling']])} at={P(880, 1640, 1.0)} f={f} flip />
      <Grade id="e4-g" tint="#FFB86B" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'yearahead') {
    // # don't assume a year ahead is best: a twelve-month calendar wall, the far month circled — then crossed out
    return <Shot cam={still()}>
      <Flat id="e5" calendar={false} />
      <g transform="translate(540 760)">{Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${-330 + (k % 4) * 220} ${-260 + Math.floor(k / 4) * 220})`} opacity={on(f, year - 6 + k * 1.2, 4)}>
        <rect x={-90} y={-90} width={180} height={180} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-90} y={-90} width={180} height={46} rx={14} fill={k < 2 ? GOLD : k < 10 ? GREEN : RED} stroke={INK} strokeWidth={5} />
        <text y={40} textAnchor="middle" fill={INK} style={BB(70)}>{12 - k}</text></g>)}
        <circle cx={-330} cy={-260} r={120} fill="none" stroke={RED} strokeWidth={10} opacity={pop(f, year, 8)} />
        <path d="M-430 -360 L-230 -160 M-230 -360 L-430 -160" stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={pop(f, deal52 - 6, 8)} /></g>
      <Cast who="hero" pose={act(f, [[year - 6, 'think', 'thinking'], [deal52, 'crossNoA', 'neutral', 'crossNoB', 10]])} at={P(540, 1800, 1.05)} f={f} />
      <Grade id="e5-g" tint="#FFB86B" tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'row') {
    // # back in row 14: the person sitting next to you — Leo grins and raises his pretzels; you laugh
    return <Shot cam={{ x: 470, y: 1000, z: 1.1 }}>
      <SeatPair id="e6" crew={<Cast who="plAgent" pose={act(f, [[0, 'idle', 'smiling']])} at={P(990, 1180, 0.62)} f={f} flip />} />
      <Cast who="hero" pose={act(f, [[s53, 'sit', 'smiling']])} at={P(300, 1580, 1.25)} f={f} />
      <Cast who="plLeo" pose={act(f, [[s53, 'sit', 'smug'], [sitting + 6, 'holdUp', 'smiling']])} at={P(640, 1580, 1.25)} f={f} flip />
      <SeatFront y={1450} />
      <Grade id="e6-g" tint="#FFE2B0" tintO={0.06} vig={0.32} />
    </Shot>
  }
  if (shot === 'jet') {
    // # paid a lot less for exactly the same journey: the jet sails on over the clouds, every window a passenger
    const g = easeInOut(span(f, less - 4, s54))
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.15, 1.0, g) }}>
      <DaySky id="e7" h={SH} sun={[780, 560]} />
      <Cloud x={200} y={420} s={0.8} /><Cloud x={900} y={340} s={0.5} />
      {Array.from({ length: 7 }, (_, k) => <Cloud key={k} x={k * 180 - 40} y={1100 + (k % 2) * 30} s={0.9} />)}
      <Jet x={lerp(420, 640, g)} y={lerp(1000, 940, g)} s={1.1} r={-3} />
      <CloudSea y={1400} seed={7} />
      <Grade id="e7-g" tint="#FFE2B0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  // # town: you and Leo arrive in the sunny old town — the yellow tram rolls past, you both wave
  const tram = easeInOut(span(f, s54 - 10, follow + 70))
  return <Shot cam={still()}>
    <SunnyTown id="e8" />
    <Tram x={lerp(1500, 760, tram)} y={1640} s={0.95} />
    <Cast who="hero" pose={act(f, [[s54, 'waveA', 'smiling', 'waveB', 12]])} at={P(260, 1760, 1.05)} f={f} />
    <Cast who="plLeo" pose={act(f, [[s54, 'waveB', 'smiling', 'waveA', 12]])} at={P(470, 1760, 1.05)} f={f} />
    <Suitcase x={120} y={1760} s={1.0} c={TURQ} /><Suitcase x={590} y={1760} s={0.9} c={CORAL} />
    <Grade id="e8-g" tint="#FFE2B0" tintO={0.06} vig={0.28} />
  </Shot>
}

export const STORYPLANE = [
  makePiece('pl-intro', 'Story Short (plane tickets) intro: a city bus stop with a SUNNY BAY poster, you checking your phone, the DAY sign flipping 1 to 4 as morning turns to evening; your phone close-up, SAME SEAT 14A, $190 flipping to a red $260; the check-in hall fare screen rolling up to $260, you scratching your head, a question mark; the runway at dusk, your jet taxiing closer, DAYS TO GO counting 30 to 3, the price tag climbing; the jet high over the clouds',
    { canvas: 'tall', mood: 'light', Component: PlIntro,
      beats: [...beat('h1', ['', 'come', 'later', 'and', 'same', 'seat', 'more']), ...beat('h2', ['', 'tickets', 'pricier', 'as', 'closer'])],
      scenes: [S('h1', 'bus stop', ['sky', 'rooftops', 'jet', 'shop fronts', 'awnings', 'shelter', 'SUNNY BAY poster', 'day sign', 'bench', 'bin', 'you', 'pigeon']),
        S('h1:and', 'phone', ['street bokeh', 'phone', 'flight card', 'SAME SEAT chip', 'thumb', 'red arrow']),
        S('h2', 'check-in hall', ['glass wall', 'jets', 'fare screen', 'check-in desks', 'traveller', 'you', 'suitcase', 'question mark']),
        S('h2:as', 'runway', ['dusk sky', 'terminal', 'tower', 'runway lights', 'jet', 'DAYS TO GO', 'price tag'])],
      sfx: [] }),
  makePiece('pl-hook', 'Story Short (plane tickets): row 14 — you at the window and Leo on the aisle in identical blue seats, reading lights, pretzels, clouds; the jet over a sea of clouds at sunrise toward a sunny coast; Leo holding up his green $190 receipt; you holding up your red $260 receipt, shocked; both receipts with $70 in notes flying off yours, +$70; the airline pricing room with the planner pointing at the seat map in five price colours',
    { canvas: 'tall', mood: 'light', Component: PlHook,
      beats: [...beat('s1', ['', 'identical', 'flight', 'destination']), ...beat('s2', ['', 'paid', 'ninety']), ...beat('s3', ['', 'sixty']),
        ...beat('s4', ['', 'seventy', 'more', 'nothing', 'extra']), ...beat('s5', ['', 'strangest', 'airline', 'planned'])],
      scenes: [S('s1', 'row 14', ['cabin wall', 'two windows', 'reading lights', 'seat backs', 'you', 'Leo', 'trays', 'pretzels']),
        S('s1:flight', 'the jet', ['sunrise sky', 'jet', 'cloud sea', 'coast on the horizon', 'contrails']),
        S('s2', 'Leo $190', ['seats', 'Leo', 'green receipt']), S('s3', 'you $260', ['seats', 'you', 'red receipt']),
        S('s4', 'the $70', ['two receipts', 'notes flying', '+$70', 'you facepalm', 'Leo shrug']),
        S('s5', 'pricing room', ['runway window', 'jets', 'seat map screen', 'desks', 'monitors', 'plants', 'planner', 'analyst'])],
      sfx: [] }),
  makePiece('pl-flash', 'Story Short (plane tickets): your flat two months earlier, you and Leo on the sofa opening the app; the $190 flight card on both phones; Leo taps BOOK, confetti; you pat empty pockets and point at payday; four days later at night, calendar flipping; the price flips to $260 with a red arrow; you at the gate under the departures board, three ticks; the jet in a hangar showroom with a crown and a rising tag; the crown falls, a red X, you shake your head; a gate full of passengers with ghostly different price tags over their heads',
    { canvas: 'tall', mood: 'light', Component: PlFlash,
      beats: [...beat('s6', ['', 'months', 'opened']), ...beat('s7', ['', 'ninety']), ...beat('s8', ['', 'booked']), ...beat('s9', ['', 'wait', 'payday']), ...beat('s10', ['', 'later', 'checked']),
        ...beat('s11', ['', 'sixty']), ...beat('s12', ['', 'same', 'flight', 'same#3', 'time']), ...beat('s13', ['', 'suddenly', 'worth', 'more']), ...beat('s14', ['', 'exactly']), ...beat('s15', ['', 'pricing', 'never'])],
      scenes: [S('s6', 'your flat', ['window city', 'shelf', 'calendar', 'sofa', 'you', 'Leo', 'lamp', 'plant', 'rug']), S('s7', 'two phones', ['flat backdrop', 'two phones', 'flight cards', 'hands', 'BOOK buttons']), S('s8', 'booked', ['sofa', 'phone BOOKED', 'confetti']),
        S('s9', 'payday', ['calendar 28', 'you', 'Leo relaxing']), S('s10', 'four days later', ['night flat', 'calendar flipping', 'you on sofa']), S('s11', 'price jump', ['phone $260', 'red arrow', 'hand']),
        S('s12', 'departures', ['glass terminal', 'jets', 'departures board', 'ticks', 'crowd', 'you', 'suitcase']), S('s13', 'hangar', ['showroom turntable', 'jet', 'crown', 'price tag', 'planner', 'you']),
        S('s14', 'not exactly', ['crown falling', 'red X', 'you']), S('s15:pricing', 'the gate', ['terminal', 'five passengers', 'ghost price tags', 'you'])],
      sfx: [] }),
  makePiece('pl-groups', 'Story Short (plane tickets): the empty cabin down the aisle; three identical seats with the same legroom; price tags in five colours dropping onto every seat; the seat map filling in; a fanned deck of twelve fare cards; invisible shimmering tags and a magnifier; the fare hall with five ticket machines, the green one lit and a queue; its shutter slams SOLD OUT; the teal then yellow machines light up; Leo with his green $190 ticket; you reaching the shuttered machine; two identical seats tagged $190 and $260',
    { canvas: 'tall', mood: 'light', Component: PlGroups,
      beats: [...beat('s16', ['', 'economy']), ...beat('s17', ['', 'identical']), ...beat('s18', ['', 'sell', 'price']), ...beat('s19', ['', 'divides', 'groups', 'sometimes', 'dozen']), ...beat('s20', ['', 'invisible', 'tags']),
        ...beat('s21', ['', 'cheapest', 'first']), ...beat('s22', ['', 'sold', 'disappears']), ...beat('s23', ['', 'opens', 'higher']), ...beat('s24', ['', 'next']), ...beat('s25', ['', 'bought', 'group']),
        ...beat('s26', ['', 'returned', 'gone']), ...beat('s27', ['', 'better']), ...beat('s28', ['', 'cheaper'])],
      scenes: [S('s16', 'cabin aisle', ['bins', 'windows', 'rows of seats', 'aisle', 'crew']), S('s17', 'identical seats', ['bins', 'windows', 'three seats', 'legroom marks', 'magazine']), S('s18', 'tags', ['cabin', 'rows of seats', 'aisle', 'colour tags', 'crew']),
        S('s19', 'seat map', ['pricing room', 'map filling', 'planner']), S('s19:groups', 'fare deck', ['pricing room', 'runway window', 'twelve cards', 'desks', 'planner']), S('s20', 'invisible tags', ['cabin', 'passengers', 'ghost tags', 'magnifier']),
        S('s21', 'fare hall', ['five machines', 'queue', 'banner', 'windows', 'tail fins']), S('s22', 'sold out', ['shutter', 'SOLD OUT', 'family']), S('s23', 'next group', ['teal lit', 'yellow lit', 'business traveller']),
        S('s25', 'Leo ticket', ['fare hall', 'five machines', 'Leo', 'green ticket']), S('s26', 'you too late', ['fare hall', 'five machines', 'you', 'shutter']), S('s27', 'same seat', ['two seats', 'two tags', 'you'])],
      sfx: [] }),
  makePiece('pl-who', 'Story Short (plane tickets): the planner taps her temple; the seat map turns all green and the takings drop; two traveller cards — early beach family, late suit; mum and dad at home under the beach poster; dad at the laptop with three airline tabs; the business traveller running through the terminal; the meeting room clock and BOARD MEETING TUE 9:00; the company card sliding into his hand by a $380 fare; BOOK EARLY and LIMITED CHANGES stamps slamming on the green ticket; the family nodding; him pushing the cheap ticket away for the red one; a seat whose $190 block gets FLEXIBILITY and URGENCY blocks stacked to $380',
    { canvas: 'tall', mood: 'light', Component: PlWho,
      beats: [...beat('s29', ['', 'clever']), ...beat('s30', ['', 'every', 'cheaply']), ...beat('s31', ['', 'knows', 'passengers']), ...beat('s32', ['', 'months', 'holidaymakers']), ...beat('s33', ['', 'compare', 'deal']),
        ...beat('s34', ['', 'minute', 'business']), ...beat('s35', ['', 'meetings', 'attend', 'choose', 'date']), ...beat('s36', ['', 'employers', 'paying']), ...beat('s37', ['', 'restrictions']), ...beat('s38', ['', 'early', 'limited']),
        ...beat('s39', ['', 'live']), ...beat('s40', ['', "can't"]), ...beat('s41', ['', 'charging', 'seat']), ...beat('s42', ['', 'flexibility', 'urgency'])],
      scenes: [S('s29', 'planner', ['pricing room', 'seat map', 'desks', 'planner']), S('s30', 'all green', ['all-green map', 'takings meter', 'planner']), S('s31', 'two travellers', ['beach card', 'suit card', 'planner']),
        S('s32', 'family home', ['beach poster', 'planner calendar', 'suitcase', 'mum', 'dad']), S('s33', 'laptop', ['three tabs', 'dad', 'mum']), S('s34', 'running', ['terminal', 'board', 'crowd', 'business traveller']),
        S('s35', 'meeting room', ['city window', 'whiteboard', 'clock', 'meeting card']), S('s36', 'company card', ['meeting room', 'city window', '$380 phone', 'card', 'business traveller']), S('s37', 'rules', ['counter', 'ticket', 'stamps', 'agent']),
        S('s39', 'family ok', ['family home', 'beach poster', 'family', 'stamped ticket']), S('s40', 'business no', ['terminal', 'departures board', 'two tickets', 'business traveller']), S('s41', 'price stack', ['seat on stand', 'SEAT', 'FLEXIBILITY', 'URGENCY', '$380'])],
      sfx: [] }),
  makePiece('pl-time', 'Story Short (plane tickets): the price landscape of hills and a valley with signposts, you setting off; the researcher at a US map with flight arcs; the right-hand peak glowing red with a +59% flag; the green valley; you spinning round; the left hill glowing yellow with +36% and an early booker; you on the hilltop pointing down at the valley; the valley lit green as the jet flies low over it',
    { canvas: 'tall', mood: 'light', Component: PlTime,
      beats: [...beat('s43', ['', 'timing', 'matters', 'think']), ...beat('s44', ['', 'study', 'domestic', 'found', 'week', 'departure', 'fifty', 'percent', 'best', 'purchase', 'window']), ...beat('s45', ['', 'twist']), ...beat('s46', ['', 'seven', 'months', 'thirty', 'more']), ...beat('s47', ['', 'cheapest', 'earliest']), ...beat('s48', ['', 'weeks', 'departure'])],
      scenes: [S('s43', 'price landscape', ['hills', 'valley', 'farm', 'road', 'trees', 'signposts', 'you']), S('s44', 'the study', ['US map', 'flight arcs', 'desk', 'researcher']), S('s44:week', 'last-week peak', ['red peak', '+59% flag', 'traveller']),
        S('s44:best', 'valley', ['hills', 'green valley', 'farm', 'signposts', 'you']), S('s45', 'twist', ['hills', 'road', 'trees', 'you spinning']), S('s46:seven', 'early hill', ['yellow hill', '+36% flag', 'early booker']),
        S('s47', 'look down', ['hilltop', 'valley', 'you']), S('s48', 'meadow', ['lit valley', 'jet', 'you'])],
      sfx: [] }),
  makePiece('pl-end', 'Story Short (plane tickets): you on the sofa smiling at a price jump; a seat on a stand with UPGRADE crossed out; the green and teal machines shuttered; you at the laptop with a price calendar of green and red days; a twelve-month calendar with the far month circled then crossed; back in row 14 with Leo raising his pretzels; the jet over the clouds; you and Leo waving in a sunny old town as a yellow tram rolls past',
    { canvas: 'tall', mood: 'light', Component: PlEnd,
      beats: [...beat('s49', ['', 'jump', 'remember']), ...beat('s50', ['', 'paying', 'seat', 'better']), ...beat('s51', ['', 'cheaper', 'disappeared']), ...beat('s52', ['', 'dates', 'airlines', 'year', 'deal']),
        ...beat('s53', ['', 'business', 'sitting', 'paid', 'less', 'exactly', 'journey']), ...beat('s54', ['', 'follow', 'business', 'secrets', 'everyday'])],
      scenes: [S('s49', 'sofa', ['flat', 'you', 'phone jump']), S('s50', 'same seat', ['fare hall', 'seat on stand', 'UPGRADE crossed', 'you']), S('s51', 'shutters', ['five machines', 'two shut', 'you']),
        S('s52', 'compare dates', ['price calendar', 'laptop', 'you']), S('s52:year', 'year ahead', ['twelve months', 'circle', 'cross', 'you']), S('s53', 'row 14', ['seats', 'you', 'Leo', 'crew']),
        S('s53:less', 'jet', ['sky', 'sun', 'clouds', 'cloud sea', 'jet']), S('s54', 'sunny town', ['roofs', 'castle', 'tiled facades', 'tram', 'you', 'Leo', 'suitcases'])],
      sfx: [] }),
]
