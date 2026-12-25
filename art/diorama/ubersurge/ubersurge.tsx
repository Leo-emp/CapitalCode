// ============================================================
// SHORT — "Why Your Uber Gets More Expensive When It Rains" (2026-11-18)
// Own world: a rainy city at dusk — slate-blue buildings, wet streets
// with neon reflections, rain streaks, a ride-app map glowing from
// orange to red, yellow taxis.
// Visual hook (r100/r110): frame 0 = rain pouring on you holding your
// phone (big) in the foreground; on "jumped" the ride price on the phone
// rockets up with a red flash; on "tug of war" a rope snaps tight between
// a crowd of riders and a few drivers.
// Story (r118): rain → everyone wants a ride (+22%) → more riders than
// drivers → the app raises the price (map turns red) → the price does
// two jobs (riders wait, drivers come: +77%, <5 min) → taxis with fixed
// prices (+5%) leave people in the rain → surge is local and fast.
// Sourced: Brodeur & Nield 2018 (NYC +22% Uber, +5% taxi), Uber Canada
// blog (Toronto, +77% drivers, <5 min), Uber driver guide (local, fast,
// orange→red map). Ride brands are spoken only; no logos are drawn.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { arc, easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Coin, Flash, Headline, Person, Sky, win, type Beat } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const SLATE0 = '#3B4A63', SLATE1 = '#172033', WET = '#24304A', NEON = '#FF4F7B', SURGE = '#FF3B30', ORANGE = '#FF9F1C', TAXI = '#FFD23F', CREAM = '#F4F7FB', TEAL = '#3FD0C9'

// ------------------------------------------------------------ the world
const Rain: React.FC<{ f: number; n?: number; o?: number }> = ({ f, n = 60, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, k) => { const x = (k * 97 + 30) % 1080, y = ((f * 22 + k * 131) % 1500) + 160; return <path key={k} d={`M${x} ${y} l-10 34`} stroke="#B9D6F2" strokeWidth={3} opacity={0.55} /> })}</g>
)
const City: React.FC<{ f: number; id: string; rain?: number }> = ({ f, id, rain = 1 }) => (
  <g>
    <Sky id={id} top={SLATE0} bottom={SLATE1} />
    {[[60, 520, 180], [260, 440, 160], [440, 560, 150], [610, 400, 190], [820, 500, 170]].map(([x, y, w], k) => <g key={k}>
      <rect x={x} y={y} width={w} height={1000 - y} fill={['#2E3B55', '#34425E', '#2A3650', '#323F5A', '#2C3954'][k]} />
      {Array.from({ length: 12 }, (_, j) => <rect key={j} x={x + 18 + (j % 3) * (w / 3.4)} y={y + 30 + Math.floor(j / 3) * 70} width={w / 5} height={34} fill="#FFD98A" opacity={(j + k) % 3 ? 0.55 : 0.15} />)}
    </g>)}
    <rect x={0} y={1000} width={W} height={320} fill={WET} />
    {/* # neon reflections in the wet street */}
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={100 + k * 160} y={1040 + (k % 2) * 30} width={60} height={160} fill={[NEON, TEAL, ORANGE][k % 3]} opacity={0.12 + 0.05 * Math.sin(f / 6 + k)} />)}
    <Rain f={f} o={rain} />
  </g>
)
// # a phone showing the ride app (price + a mini surge map)
const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; price: string; priceCol?: string; heat?: number; f: number; o?: number }> = ({ x, y, s = 1, r = 0, price, priceCol = '#111', heat = 0, f, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-220} width={240} height={440} rx={34} fill="#111" stroke="#3A3A4A" strokeWidth={6} />
    <rect x={-104} y={-200} width={208} height={400} rx={22} fill="#EEF2F7" />
    {/* # mini map with a heat blob */}
    <rect x={-92} y={-186} width={184} height={200} rx={12} fill="#D7DEE8" />
    {[-60, -10, 40].map((d) => <path key={d} d={`M${d} -186 V14`} stroke="#FFFFFF" strokeWidth={8} />)}
    <circle cx={0} cy={-86} r={lerp(20, 80, heat)} fill={heat > 0.6 ? SURGE : ORANGE} opacity={0.25 + 0.45 * heat} />
    <text y={90} textAnchor="middle" fill="#55606E" style={{ font: '400 34px "Bebas Neue"', letterSpacing: 2 }}>YOUR RIDE</text>
    <text y={160} textAnchor="middle" fill={priceCol} style={{ font: '400 86px "Bebas Neue"' }}>{price}</text>
  </g>
)
// # a small car (ride-share or taxi)
const Car: React.FC<{ x: number; y: number; s?: number; taxi?: boolean; flip?: boolean; o?: number }> = ({ x, y, s = 1, taxi, flip, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <path d="M-130 0 Q-125 -46 -78 -52 L-40 -92 H58 L98 -52 Q130 -46 136 0 Z" fill={taxi ? TAXI : '#2B2D33'} stroke="#111" strokeWidth={3} />
    <rect x={-32} y={-84} width={80} height={30} rx={4} fill="#9FC7EC" opacity={0.8} />
    {taxi && <rect x={-20} y={-112} width={50} height={20} rx={4} fill="#111" />}
    <circle cx={-72} cy={6} r={24} fill="#111" /><circle cx={84} cy={6} r={24} fill="#111" />
    <circle cx={126} cy={-20} r={8} fill="#FFF3B0" />
  </g>
)
// # a tiny rider figure with an umbrella and an optional ride-request bubble
const Rider: React.FC<{ x: number; y: number; k: number; ask?: number; o?: number }> = ({ x, y, k, ask = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d="M-34 -70 Q0 -110 34 -70 Z" fill={[NEON, TEAL, ORANGE, '#7B61FF'][k % 4]} /><path d="M0 -70 V-10" stroke="#111" strokeWidth={3} />
    <circle cx={0} cy={-44} r={12} fill="#F2C9A0" /><rect x={-12} y={-32} width={24} height={36} rx={8} fill="#5A6070" />
    {ask > 0 && <g opacity={ask} transform="translate(26 -118)"><rect x={-26} y={-20} width={52} height={36} rx={10} fill={CREAM} /><text y={8} textAnchor="middle" fill="#111" style={{ font: '700 22px Inter' }}>RIDE?</text></g>}
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const UbHook: React.FC<PieceProps> = ({ f, c }) => {
  const raining = c('s1:raining'), open = c('s1:open'), price = c('s1:price'), jumped = c('s1:jumped')
  const s2 = c('s2'), cost = c('s2:cost'), rains = c('s2:rains')
  const rain3 = c('s3:rain'), tug = c('s3:tug'), war = c('s3:war'), riders = c('s3:riders'), drivers = c('s3:drivers')
  const secret = c('s4:secret')
  const up = easeOut(span(f, jumped - 2, jumped + 8))
  const A = win(f, -10, tug - 2), B = on(f, tug - 2, 6)
  const pull = Math.sin(f / 5) * 18 * on(f, war, 6)
  return (
    <g>
      <TallStage id="ubh" f={f} />
      <City f={f} id="ubh" />
      <g opacity={A}>
        <Person f={f} who="buyer" beats={[[0, 'phone', 'neutral'], [jumped, 'shock', 'shocked'], [s2, 'think', 'thinking']]} x={230} y={1270} s={0.85} />
        <Phone x={640} y={760} s={1.1} r={-6} price={f >= jumped ? '$$$' : '$'} priceCol={f >= jumped ? SURGE : '#111'} heat={lerp(0.1, 1, up)} f={f} />
        {f >= jumped && [0, 1, 2].map((k) => <path key={k} d={`M${780 + k * 34} ${1000 - 120 * easeOut(span(f, jumped + k * 3, jumped + k * 3 + 12))} l0 -60 l-18 22 m18 -22 l18 22`} stroke={SURGE} strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - on(f, cost + 20, 10)} />)}
        <Flash f={f} at={jumped} col={SURGE} k={0.2} />
      </g>
      <g opacity={B}>
        {/* # the tug of war: a crowd of riders vs a few drivers, the rope snapping tight */}
        <path d={`M200 900 Q500 ${900 + 30 * (1 - on(f, war, 6))} 820 900`} stroke="#C9A36B" strokeWidth={14} fill="none" transform={`translate(${pull} 0)`} />
        {Array.from({ length: 6 }, (_, k) => <Rider key={k} x={100 + (k % 3) * 75 + pull} y={980 + Math.floor(k / 3) * 150} k={k} ask={on(f, riders, 6) * (k < 3 ? 1 : 0)} />)}
        {[0, 1].map((k) => <Car key={k} x={820 + pull} y={960 + k * 110} s={0.7} flip o={on(f, drivers - 2, 6)} />)}
        <g opacity={on(f, riders, 6)}><Label x={210} y={1240} text="RIDERS" size={56} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, drivers, 6)}><Label x={820} y={1240} text="DRIVERS" size={56} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, secret, 6)} transform={`translate(${CX} ${lerp(640, 600, on(f, secret, 12))}) scale(${pop(f, secret)})`}><Prop id="magnifier" x={0} y={0} size={200} f={f} /></g>
      </g>
      <Headline f={f} y={300} lines={[[raining, 'IT STARTS RAINING', CREAM, 120], [jumped, 'THE PRICE JUMPS', SURGE, 130], [s2, 'WHY?', CREAM, 160], [rain3, 'NOT THE RAIN', CREAM, 130], [tug, 'A TUG OF WAR', ORANGE, 140], [secret, 'THE SECRET', CREAM, 140]]} />
      <Vignette id="ubh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) EVERYONE WANTS A RIDE (s5–s7)
const UbDemand: React.FC<PieceProps> = ({ f, c }) => {
  const street = c('s5:street'), starts = c('s5:starts')
  const walk = c('s6:walk'), suddenly = c('s6:suddenly'), ride = c('s6:ride'), same = c('s6:same'), time = c('s6:time')
  const york = c('s7:york'), uber = c('s7:uber'), rides = c('s7:rides'), n22 = c('s7:22'), rains = c('s7:rains')
  return (
    <g>
      <TallStage id="ubd" f={f} />
      <City f={f} id="ubd" rain={on(f, starts - 4, 10)} />
      {/* # people on the street; when the rain starts, umbrellas pop open and RIDE? bubbles appear all at once */}
      {Array.from({ length: 12 }, (_, k) => <Rider key={k} x={110 + (k % 6) * 150} y={1100 + Math.floor(k / 6) * 120} k={k} ask={on(f, same - 6 + (k % 6), 4)} o={on(f, street - 6 + k * 0.6, 4)} />)}
      <g opacity={on(f, york, 6)} transform={`translate(${CX} 640) scale(${pop(f, york)})`}>
        <rect x={-220} y={-110} width={440} height={220} rx={24} fill={CREAM} />
        <text y={-40} textAnchor="middle" fill="#2E3B55" style={{ font: '400 44px "Bebas Neue"', letterSpacing: 3 }}>NEW YORK · RAIN</text>
        <text y={60} textAnchor="middle" fill={SURGE} style={{ font: '400 120px "Bebas Neue"' }}>{f >= n22 ? '+22%' : '…'}</text>
      </g>
      <g opacity={on(f, rides, 6)}><Label x={CX} y={800} text="RIDES PER HOUR" size={48} font="Bebas Neue" color={CREAM} /></g>
      <Headline f={f} y={300} lines={[[street, 'A BUSY STREET', CREAM, 120], [suddenly, 'EVERYONE WANTS A RIDE', ORANGE, 104], [same, 'ALL AT ONCE', ORANGE, 130], [york, '', CREAM]]} />
      <Vignette id="ubd" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) MORE RIDERS THAN DRIVERS → THE PRICE RISES (s8–s10)
const UbSurge: React.FC<PieceProps> = ({ f, c }) => {
  const drivers = c('s8:drivers'), double = c('s8:double'), clouds = c('s8:clouds')
  const riders = c('s9:riders'), drivers9 = c('s9:drivers'), app = c('s9:app'), raises = c('s9:raises'), price = c('s9:price')
  const weather = c('s9b:weather'), people9 = c('s9b:people'), asking = c('s9b:asking'), free = c('s9b:free')
  const map = c('s10:map'), orange = c('s10:orange'), red = c('s10:red')
  const heat = Math.max(on(f, orange, 10) * 0.6, on(f, red, 10))
  return (
    <g>
      <TallStage id="ubs" f={f} />
      <City f={f} id="ubs" />
      {/* # a scale: riders (left pan, heavy) vs drivers (right pan, light) */}
      <g transform="translate(330 820) scale(1.35)" opacity={on(f, riders - 4, 6) * (1 - on(f, map - 2, 8))}>
        <path d="M0 0 V300" stroke={CREAM} strokeWidth={10} />
        <g transform={`rotate(${-lerp(0, 16, on(f, drivers9, 12))})`}>
          <path d="M-240 0 H240" stroke={CREAM} strokeWidth={10} />
          <g transform="translate(-200 30)">{Array.from({ length: 6 }, (_, k) => <Rider key={k} x={-60 + (k % 3) * 60} y={Math.floor(k / 3) * -70} k={k} />)}</g>
          <g transform="translate(200 20)"><Car x={0} y={0} s={0.5} /></g>
        </g>
      </g>
      <g opacity={on(f, double, 6) * (1 - on(f, riders - 4, 6))}>{[0, 1].map((k) => <Car key={k} x={300 + k * 360} y={1150} s={0.8} />)}<Label x={CX} y={1250} text="SAME FEW DRIVERS" size={52} font="Bebas Neue" color={CREAM} /></g>
      {/* # the app map heating up: orange, then red */}
      <g opacity={on(f, app - 2, 6)}><Phone x={830} y={840} s={0.85} price={f >= raises ? '$$$' : '$'} priceCol={f >= raises ? SURGE : '#111'} heat={Math.max(heat, on(f, raises, 10) * 0.5)} f={f} /></g>
      <g opacity={on(f, weather, 6) * (1 - on(f, map - 2, 8))}><Label x={330} y={520} text={f >= asking ? 'RIDERS vs FREE DRIVERS' : f >= people9 ? 'HOW MANY RIDERS…' : 'NOT THE WEATHER'} size={50} font="Bebas Neue" color={ORANGE} /></g>
      <g opacity={on(f, map - 2, 6)} transform="translate(320 820)">
        <rect x={-230} y={-260} width={460} height={520} rx={24} fill="#D7DEE8" />
        {[-150, -50, 50, 150].map((d) => <g key={d}><path d={`M${d} -260 V260`} stroke="#FFFFFF" strokeWidth={14} /><path d={`M-230 ${d} H230`} stroke="#FFFFFF" strokeWidth={14} /></g>)}
        <circle cx={0} cy={0} r={lerp(40, 200, heat)} fill={heat > 0.7 ? SURGE : ORANGE} opacity={0.3 + 0.4 * heat} />
        <circle cx={0} cy={0} r={lerp(20, 110, heat)} fill={heat > 0.7 ? SURGE : ORANGE} opacity={0.4 + 0.4 * heat} />
      </g>
      <Headline f={f} y={300} lines={[[drivers, 'DRIVERS DON\'T DOUBLE', CREAM, 110], [riders, 'MORE RIDERS THAN DRIVERS', ORANGE, 96], [raises, 'PRICE GOES UP', SURGE, 130], [map, 'ON THE MAP…', CREAM, 120], [red, 'ORANGE → RED', SURGE, 130]]} />
      <Vignette id="ubs" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) THE PRICE DOES TWO JOBS (s11–s15)
const UbJobs: React.FC<PieceProps> = ({ f, c }) => {
  const price11 = c('s11:price'), two = c('s11:two'), jobs = c('s11:jobs')
  const first = c('s12:first'), think = c('s12:think'), wait = c('s12:wait'), bus = c('s12:bus'), walk = c('s12:walk')
  const second = c('s13:second'), money = c('s13:money'), home = c('s13:home'), town = c('s13:town'), red = c('s13:red')
  const toronto = c('s14:toronto'), prices14 = c('s14:prices'), n77 = c('s14:77'), drivers14 = c('s14:drivers'), monday = c('s14:monday')
  const pickups = c('s15:pickups'), n5 = c('s15:5'), minutes = c('s15:minutes')
  const A = win(f, -6, second), B = win(f, second, toronto), Cc = on(f, toronto, 6)
  const drive = easeInOut(span(f, home, red + 10))
  return (
    <g>
      <TallStage id="ubj" f={f} />
      <City f={f} id="ubj" />
      <g opacity={A}>
        <g opacity={on(f, price11, 6) * (1 - on(f, first, 6))} transform={`translate(${CX} 760) scale(${pop(f, price11)})`}><path d="M-150 0 L-110 -70 H150 V70 H-110 Z" fill={CREAM} stroke={SURGE} strokeWidth={6} /><text x={20} y={26} textAnchor="middle" fill={SURGE} style={{ font: '400 80px "Bebas Neue"' }}>$$$</text></g>
        {/* # JOB 1: some riders stop and think — a clock (wait), a bus, someone walking */}
        <g opacity={on(f, first, 6)} transform={`translate(${CX} 560) scale(${pop(f, first)})`}><circle r={60} fill={ORANGE} /><text y={24} textAnchor="middle" fill="#111" style={{ font: '400 70px "Bebas Neue"' }}>1</text></g>
        <g opacity={on(f, wait, 6)} transform="translate(420 700)"><circle r={70} fill={CREAM} stroke="#2E3B55" strokeWidth={6} /><path d="M0 0 V-46 M0 0 L30 16" stroke="#2E3B55" strokeWidth={7} strokeLinecap="round" /><text y={120} textAnchor="middle" fill={CREAM} style={{ font: '400 44px "Bebas Neue"' }}>WAIT</text></g>
        <g opacity={on(f, bus, 6)} transform={`translate(${lerp(1100, 560, easeOut(span(f, bus, bus + 14)))} 900)`}><rect x={-140} y={-80} width={280} height={140} rx={20} fill={TEAL} />{[-90, -30, 30, 90].map((d) => <rect key={d} x={d - 24} y={-60} width={48} height={44} rx={6} fill="#CFF7F5" />)}<circle cx={-80} cy={64} r={22} fill="#111" /><circle cx={80} cy={64} r={22} fill="#111" /><text y={34} textAnchor="middle" fill="#111" style={{ font: '400 36px "Bebas Neue"' }}>BUS</text></g>
        <Person f={f} who="investorF" beats={[[first, 'think', 'thinking'], [walk, 'walkA', 'smiling', 'walkB', 12]]} x={lerp(200, 300, on(f, walk, 20))} y={1270} s={0.78} />
      </g>
      <g opacity={B}>
        {/* # JOB 2: the price tells drivers where the money is — cars from home and across town race to the red zone */}
        <g opacity={on(f, second, 6)} transform={`translate(${CX} 560) scale(${pop(f, second)})`}><circle r={60} fill={ORANGE} /><text y={24} textAnchor="middle" fill="#111" style={{ font: '400 70px "Bebas Neue"' }}>2</text></g>
        <circle cx={760} cy={880} r={150} fill={SURGE} opacity={0.35} /><circle cx={760} cy={880} r={80} fill={SURGE} opacity={0.5} />
        <g opacity={on(f, money, 6)}><Coin x={760} y={880} s={1.1 * pop(f, money)} /></g>
        {[[home, 150, 1180], [town, 150, 700], [red, 300, 1250]].map(([at, x0, y0], k) => { const t = easeInOut(span(f, (at as number) - 4, (at as number) + 18)); return <Car key={k} x={lerp(x0 as number, 640, t)} y={lerp(y0 as number, 900 + k * 40, t)} s={0.6} o={on(f, (at as number) - 4, 6)} /> })}
        <g opacity={on(f, home, 6)}><Label x={190} y={1100} text="FROM HOME" size={42} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, town, 6)}><Label x={190} y={620} text="ACROSS TOWN" size={42} font="Bebas Neue" color={CREAM} /></g>
      </g>
      <g opacity={Cc}>
        {/* # Toronto: +77% drivers, pickups under 5 minutes */}
        <g transform={`translate(${CX} 640) scale(${pop(f, toronto)})`}>
          <rect x={-240} y={-120} width={480} height={240} rx={24} fill={CREAM} />
          <text y={-50} textAnchor="middle" fill="#2E3B55" style={{ font: '400 44px "Bebas Neue"', letterSpacing: 3 }}>TORONTO · RAINY MORNING</text>
          <text y={60} textAnchor="middle" fill={TEAL} style={{ font: '400 110px "Bebas Neue"' }}>{f >= n77 ? '+77% DRIVERS' : '…'}</text>
          <g opacity={on(f, prices14, 6)}><Coin x={210} y={-110} s={0.8 * pop(f, prices14)} /></g>
        </g>
        {Array.from({ length: Math.round(lerp(4, 7, on(f, drivers14, 12))) }, (_, k) => <Car key={k} x={150 + (k % 4) * 230} y={1060 + Math.floor(k / 4) * 120} s={0.55} o={k < 4 ? 1 : on(f, drivers14, 8)} />)}
        <g opacity={on(f, pickups, 6)} transform={`translate(${CX} 880) scale(${pop(f, pickups)})`}><rect x={-200} y={-50} width={400} height={100} rx={18} fill={TEAL} /><text y={26} textAnchor="middle" fill="#111" style={{ font: '400 70px "Bebas Neue"' }}>PICKUP &lt; 5 MIN</text></g>
      </g>
      <Headline f={f} y={300} lines={[[two, 'TWO JOBS', ORANGE, 150], [first, 'JOB 1: SOME RIDERS WAIT', CREAM, 96], [second, 'JOB 2: DRIVERS COME', TEAL, 110], [toronto, '', CREAM]]} />
      <Vignette id="ubj" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) TAXIS WITH FIXED PRICES (s16–s19)
const UbTaxi: React.FC<PieceProps> = ({ f, c }) => {
  const taxis = c('s16:taxis'), same = c('s16:same'), prices = c('s16:prices')
  const study = c('s17:study'), taxi17 = c('s17:taxi'), n5 = c('s17:5'), rained = c('s17:rained')
  const fair = c('s18:fair'), enough = c('s18:enough'), many18 = c('s18:many'), left = c('s18:left'), standing = c('s18:standing')
  const higher = c('s19:higher'), finds = c('s19:finds'), driver = c('s19:driver')
  return (
    <g>
      <TallStage id="ubt" f={f} />
      <City f={f} id="ubt" />
      {/* # a taxi with a fixed meter */}
      <g opacity={on(f, taxis - 2, 6)}><Car x={330} y={1150} s={1.1 * pop(f, taxis - 2)} taxi /></g>
      <g opacity={on(f, prices, 6)} transform="translate(330 900)"><rect x={-110} y={-50} width={220} height={100} rx={14} fill="#111" stroke={TAXI} strokeWidth={5} /><text y={22} textAnchor="middle" fill={TAXI} style={{ font: '400 56px "Bebas Neue"' }}>SAME PRICE</text></g>
      {/* # +22% (Uber) vs +5% (taxi) bars */}
      <g opacity={on(f, study, 6)} transform="translate(720 1120)">
        <rect x={-120} y={-lerp(0, 440, on(f, study, 14))} width={100} height={lerp(0, 440, on(f, study, 14))} rx={10} fill={ORANGE} />
        <rect x={20} y={-lerp(0, 100, on(f, n5, 14))} width={100} height={lerp(0, 100, on(f, n5, 14))} rx={10} fill={TAXI} />
        <text x={-70} y={-lerp(0, 440, on(f, study, 14)) - 14} textAnchor="middle" fill={ORANGE} style={{ font: '400 50px "Bebas Neue"' }}>+22%</text>
        <g opacity={on(f, n5, 6)}><text x={70} y={-lerp(0, 100, on(f, n5, 14)) - 14} textAnchor="middle" fill={TAXI} style={{ font: '400 50px "Bebas Neue"' }}>+5%</text></g>
        <text x={-70} y={50} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>RIDE APPS</text><text x={70} y={50} textAnchor="middle" fill={CREAM} style={{ font: '400 40px "Bebas Neue"' }}>TAXIS</text>
      </g>
      {/* # people left standing in the rain */}
      <g opacity={on(f, many18, 6) * (1 - on(f, higher, 8))}>{Array.from({ length: 6 }, (_, k) => <Rider key={k} x={140 + k * 70} y={1260} k={k} ask={on(f, standing, 6)} />)}</g>
      <g opacity={on(f, higher, 6)} transform={`translate(330 600) scale(${pop(f, higher)})`}><Prop id="map-pin" x={0} y={0} size={150} f={f} /><text y={120} textAnchor="middle" fill={CREAM} style={{ font: '400 56px "Bebas Neue"' }}>PRICE → A DRIVER</text></g>
      <Headline f={f} y={300} lines={[[taxis, 'TAXIS: SAME PRICE', TAXI, 120], [n5, 'ONLY +5% MORE RIDES', TAXI, 104], [enough, 'NOT ENOUGH TAXIS', CREAM, 120], [standing, 'LEFT IN THE RAIN', ORANGE, 120], [higher, '', CREAM]]} />
      <Vignette id="ubt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 6) LOCAL + FAST, PAYOFF, CTA (s20–s22, cta)
const UbEnd: React.FC<PieceProps> = ({ f, c }) => {
  const good = c('s20:good'), local = c('s20:local'), fast = c('s20:fast')
  const streets = c('s21:streets'), wait = c('s21:wait'), minutes = c('s21:minutes'), drop = c('s21:drop')
  const rain22 = c('s22:rain'), win22 = c('s22:win'), tug = c('s22:tug'), nearby = c('s22:nearby')
  const cta = c('cta'), next = c('cta:next'), plane = c('cta:plane'), tickets = c('cta:tickets'), expensive = c('cta:expensive'), closer = c('cta:closer'), flight = c('cta:flight'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const walkOut = easeInOut(span(f, streets - 4, minutes))
  return (
    <g>
      <TallStage id="ube" f={f} />
      <g opacity={A}>
        <City f={f} id="ube" />
        {/* # the map: a red surge zone; your dot walks two streets out of it and the price drops */}
        <g transform="translate(560 760)">
          <rect x={-300} y={-300} width={600} height={600} rx={24} fill="#D7DEE8" />
          {[-200, -100, 0, 100, 200].map((d) => <g key={d}><path d={`M${d} -300 V300`} stroke="#FFFFFF" strokeWidth={14} /><path d={`M-300 ${d} H300`} stroke="#FFFFFF" strokeWidth={14} /></g>)}
          <circle cx={-60} cy={-40} r={170} fill={SURGE} opacity={0.4} /><circle cx={-60} cy={-40} r={90} fill={SURGE} opacity={0.5} />
          <circle cx={lerp(-60, 200, walkOut)} cy={lerp(-40, 200, walkOut)} r={22} fill="#2E6BFF" stroke="#FFFFFF" strokeWidth={6} />
          <g opacity={on(f, drop, 6)}><rect x={90} y={210} width={200} height={70} rx={14} fill={TEAL} /><text x={190} y={258} textAnchor="middle" fill="#111" style={{ font: '400 50px "Bebas Neue"' }}>PRICE ↓</text></g>
        </g>
        <g opacity={on(f, local, 6) * (1 - on(f, streets - 4, 6))}><Label x={560} y={1120} text="LOCAL + CHANGES FAST" size={56} font="Bebas Neue" color={ORANGE} /></g>
        <Person f={f} who="buyer" beats={[[good, 'idle', 'smiling'], [streets, 'walkA', 'smiling', 'walkB', 12], [drop, 'thumbsUp', 'smiling'], [win22, 'explain', 'smug']]} x={150} y={1270} s={0.82} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a plane at the gate; the ticket price climbs as the calendar counts down to the flight */}
        <Sky id="ube2" top="#9FC7EC" bottom="#E8F2FB" />
        <g transform={`translate(${lerp(1200, 560, easeOut(span(f, plane - 4, plane + 14)))} 560)`} opacity={on(f, plane - 4, 6)}>
          <path d="M-260 0 Q-260 -50 -200 -50 H200 Q270 -50 280 0 Q270 40 200 40 H-200 Q-260 40 -260 0 Z" fill="#FFFFFF" stroke="#2E3B55" strokeWidth={5} />
          <path d="M-60 0 L40 -170 L90 -170 L40 0 Z" fill="#DDE6F2" stroke="#2E3B55" strokeWidth={5} /><path d="M-230 -40 L-260 -150 L-200 -150 L-170 -40 Z" fill={NEON} />
        </g>
        <g opacity={on(f, tickets, 6)} transform="translate(700 960)">
          <rect x={-200} y={-90} width={400} height={180} rx={18} fill={CREAM} stroke="#2E3B55" strokeWidth={5} />
          <text y={-26} textAnchor="middle" fill="#2E3B55" style={{ font: '400 44px "Bebas Neue"', letterSpacing: 3 }}>TICKET</text>
          <text y={60} textAnchor="middle" fill={SURGE} style={{ font: '400 90px "Bebas Neue"' }}>{f >= closer ? '$$$' : f >= expensive ? '$$' : '$'}</text>
        </g>
        <g opacity={on(f, closer - 4, 6)} transform="translate(320 760)"><rect x={-90} y={-90} width={180} height={180} rx={14} fill="#FFFFFF" stroke="#2E3B55" strokeWidth={5} /><rect x={-90} y={-90} width={180} height={44} fill={NEON} /><text y={50} textAnchor="middle" fill="#2E3B55" style={{ font: '400 70px "Bebas Neue"' }}>{Math.max(1, 30 - Math.floor(span(f, closer - 4, flight + 6) * 29))}d</text></g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [expensive, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={190} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[good, 'THE GOOD PART', TEAL, 130], [streets, 'WALK OUT OF THE RED', CREAM, 110], [rain22, 'NOT THE RAIN…', CREAM, 120], [tug, 'THE TUG OF WAR', ORANGE, 130], [next, 'NEXT VIDEO', '#2E3B55', 120], [tickets, 'PLANE TICKETS', '#2E3B55', 130]]} />
      <Vignette id="ube" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const UBERSURGE = [
  makePiece('ur-hook', 'Short hook (r100/r110): a rainy city at dusk, rain pouring; you hold your phone and the ride price on it rockets from $ to a red $$$ with arrows and a red flash (THE PRICE JUMPS); then a rope snaps tight between a crowd of riders with umbrellas and RIDE? bubbles and two cars (A TUG OF WAR); a magnifier (THE SECRET)', {
    canvas: 'tall', mood: 'dark', Component: UbHook,
    beats: [...beat('s1', ['', 'raining', 'open', 'price', 'jumped']), ...beat('s2', ['', 'cost', 'rains']), ...beat('s3', ['', 'rain', 'tug', 'war', 'riders', 'drivers']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:raining', 'swish', 0.3], ['s1:jumped', 'impact', 0.55], ['s3:war', 'thud', 0.4], ['s4:secret', 'chime', 0.4]] }),
  makePiece('ur-demand', 'Short: a busy street; as the rain starts, umbrellas pop open and RIDE? bubbles appear over everyone at once (ALL AT ONCE); a card reads NEW YORK · RAIN +22% (RIDES PER HOUR)', {
    canvas: 'tall', mood: 'dark', Component: UbDemand,
    beats: [...beat('s5', ['', 'street', 'starts']), ...beat('s6', ['', 'walk', 'suddenly', 'ride', 'same', 'time']), ...beat('s7', ['', 'york', 'uber', 'rides', '22', 'rains'])],
    sfx: [['s5:starts', 'swish', 0.35], ['s6:same', 'pop', 0.35], ['s7:22', 'thud', 0.45]] }),
  makePiece('ur-surge', 'Short: SAME FEW DRIVERS (two cars); a scale tips — many riders vs one car (MORE RIDERS THAN DRIVERS); the phone price turns red $$$ (PRICE GOES UP); the app map heats from orange to red (ORANGE → RED)', {
    canvas: 'tall', mood: 'dark', Component: UbSurge,
    beats: [...beat('s8', ['', 'drivers', 'double', 'clouds']), ...beat('s9', ['', 'riders', 'drivers', 'app', 'raises', 'price']), ...beat('s9b', ['', 'weather', 'people', 'asking', 'free']), ...beat('s10', ['', 'map', 'orange', 'red'])],
    sfx: [['s9:raises', 'cash', 0.4], ['s10:orange', 'pop', 0.35], ['s10:red', 'thud', 0.45]] }),
  makePiece('ur-jobs', 'Short: TWO JOBS — 1: a WAIT clock, a BUS pulling in and a rider walking; 2: cars FROM HOME and ACROSS TOWN race to the red zone and its coin; then a TORONTO · RAINY MORNING card +77% DRIVERS with more cars appearing and PICKUP < 5 MIN', {
    canvas: 'tall', mood: 'dark', Component: UbJobs,
    beats: [...beat('s11', ['', 'price', 'two', 'jobs']), ...beat('s12', ['', 'first', 'think', 'wait', 'bus', 'walk']), ...beat('s13', ['', 'second', 'money', 'home', 'town', 'red']), ...beat('s14', ['', 'toronto', 'prices', '77', 'drivers', 'monday']), ...beat('s15', ['', 'pickups', '5', 'minutes'])],
    sfx: [['s11:two', 'chime', 0.35], ['s12:bus', 'whoosh', 0.3], ['s13:red', 'swish', 0.35], ['s14:77', 'thud', 0.45], ['s15:5', 'ding', 0.4]] }),
  makePiece('ur-taxi', 'Short: a yellow taxi with a SAME PRICE meter; RIDE APPS +22% vs TAXIS +5% bars; a row of riders left standing in the rain with RIDE? bubbles; a map pin (PRICE → A DRIVER)', {
    canvas: 'tall', mood: 'dark', Component: UbTaxi,
    beats: [...beat('s16', ['', 'taxis', 'same', 'prices']), ...beat('s17', ['', 'study', 'taxi', '5', 'rained']), ...beat('s18', ['', 'fair', 'enough', 'many', 'left', 'standing']), ...beat('s19', ['', 'higher', 'finds', 'driver'])],
    sfx: [['s16:taxis', 'pop', 0.35], ['s17:5', 'thud', 0.4], ['s18:standing', 'swish', 0.3], ['s19:driver', 'ding', 0.4]] }),
  makePiece('ur-end', 'Short payoff + CTA: the app map with a red surge zone; your dot walks two streets out and a PRICE ↓ tag appears (WALK OUT OF THE RED); (THE TUG OF WAR); teaser — a plane at the gate and a TICKET whose price climbs from $ to $$$ as a calendar counts down to the flight (PLANE TICKETS)', {
    canvas: 'tall', mood: 'dark', Component: UbEnd,
    beats: [...beat('s20', ['', 'good', 'local', 'fast']), ...beat('s21', ['', 'streets', 'wait', 'minutes', 'drop']), ...beat('s22', ['', 'rain', 'win', 'tug', 'nearby']), ...beat('cta', ['', 'next', 'plane', 'tickets', 'expensive', 'closer', 'flight', 'follow'])],
    sfx: [['s20:local', 'pop', 0.35], ['s21:drop', 'ding', 0.4], ['s22:tug', 'thud', 0.35], ['cta:tickets', 'pop', 0.35], ['cta:closer', 'cash', 0.35]] }),
]
