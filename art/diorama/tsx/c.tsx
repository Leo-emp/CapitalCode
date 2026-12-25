// ============================================================
// TSX part c — s61–s91.
// tsr-money (s61–s67): fewer cars → where does the money come from? every $100 Tesla took in during 2025: ~$73 cars
//   (selling + leasing), ~$13 energy (big batteries + solar), ~$13 services (charging, repairs, insurance, used cars);
//   energy = step four, fastest-growing part in 2025; Powerwall home battery and Megapack giant one used by power
//   companies and big businesses to store electricity for later.
// tsr-battery (s68–s74): how a battery earns its keep, step by step: 1 sunny midday solar makes more than needed → power
//   cheap; 2 battery soaks it up; 3 evening everyone home, switches on, short supply → worth more; 4 battery sends it back
//   to the grid; fill when cheap, give back when needed, day after day; 2025 ~47 GWh installed, nearly half as much again
//   as the year before; 2016 also bought SolarCity.
// tsr-profit (s75–s81): of that $100, how much kept as profit? about $4 → $3.794B on almost $95B of sales — about half
//   what it kept the year before; last 12 months sales passed $100B, 900× its 2009 sales; a giant car company with an
//   energy business growing inside; but that's not what most of its price is about.
// tsr-robotaxi (s82–s91): the future = cars that drive themselves; June 2025 a robotaxi service, nobody in the driver's
//   seat; by end Sept 2026 ~2M miles with no one supervising; Sept 3 in Austin rides in the Cybercab — two seats, no
//   steering wheel, no pedals; why it matters: a sold car earns once; made-up: $30,000 once vs a robotaxi $20 × 20 rides
//   = $400 a day before costs → ~$146,000 a year from one car; only pays if safe, legal and people actually ride.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { EV, Road } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a big battery cabinet with a charge level
const Pack: React.FC<{ x: number; y: number; s?: number; lvl: number; label?: string }> = ({ x, y, s = 1, lvl, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-300} width={320} height={300} rx={14} fill="#F4F4F8" stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-260} width={240} height={220} rx={8} fill="#2A3444" />
    <rect x={-112} y={-48 - 204 * lvl} width={224} height={204 * lvl} rx={6} fill="#5AE08A" />
    <path d="M10 -200 L-20 -140 H10 L-10 -80" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.8} />
    {label && <text y={50} textAnchor="middle" style={BB(40)} fill={INK}>{label}</text>}
  </g>
)

// ------------------------------------------------------------ tsr-money (s61–s67)
const KM = {
  s61: 's61', fewer: 's61:fewer', sold: 's61:sold', actually: 's61:actually', money: 's61:money', today: 's61:today',
  s62: 's62', every: 's62:every', hundred: 's62:hundred', dollars: 's62:dollars', took: 's62:took', twentyfive: 's62:twentyfive',
  s63: 's63', seventythree: 's63:seventythree', selling: 's63:selling', leasing: 's63:leasing', cars: 's63:cars',
  s64: 's64', thirteen: 's64:thirteen', energy: 's64:energy', batteries: 's64:batteries', solar: 's64:solar',
  s65: 's65', thirteen65: 's65:thirteen', services: 's65:services', charging: 's65:charging', repairs: 's65:repairs', insurance: 's65:insurance', used: 's65:used',
  s66: 's66', plan66: 's66:plan', twenty66: 's66:twenty', slice: 's66:slice', step: 's66:step', four: 's66:four', fastest: 's66:fastest', growing: 's66:growing',
  s67: 's67', home: 's67:home', battery: 's67:battery', powerwall: 's67:powerwall', giant: 's67:giant', megapack: 's67:megapack', power: 's67:power', businesses: 's67:businesses', store: 's67:store', later: 's67:later',
}
const Money: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM)
  const shot = cut(f, [[0, 'q'], [q.s62 - 4, 'stack'], [q.s66 - 4, 'grow'], [q.s67 - 4, 'packs']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'q' && (() => {
        // # an emptier showroom with fewer cars; you lift a cash box and peek: WHERE DOES THE MONEY COME FROM?
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {[0, 1, 2].map((k) => <g key={k} opacity={k < 3 - Math.floor(on(f, q.fewer, 30) * 2) ? 1 : 0.15}><EV x={360 + k * 600} y={FL - 30} s={0.7} col={['#F4F4F8', '#E84A3A', '#2A3444'][k]} /></g>)}
          <g transform={`translate(960 420) scale(${pop(f, q.actually)})`}><rect x={-160} y={-110} width={320} height={220} rx={16} fill="#3A3A44" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(110)} fill={C.gold}>?</text></g>
          <Tag x={960} y={110} t="FEWER CARS SOLD — SO WHERE DOES THE MONEY COME FROM?" s={0.6} fill={C.paper} o={on(f, q.fewer, 8)} />
        </g>
      })()}
      {shot === 'stack' && (() => {
        // # $100 as a stack of 100 coins sorted into three jars: CARS 73 · ENERGY 13 · SERVICES 13 (icons above each)
        const jars = [['CARS', 73, q.seventythree, '#5AA8E8', 'SELLING + LEASING'], ['ENERGY', 13, q.thirteen, '#5AC88A', 'BIG BATTERIES + SOLAR'], ['SERVICES', 13, q.thirteen65, '#F2A03A', 'CHARGING · REPAIRS · INSURANCE · USED CARS']] as [string, number, number, string, string][]
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Board x={960} y={110} w={760} h={110} c={C.navy} o={on(f, q.every, 8)}><text x={0} y={36} textAnchor="middle" style={BB(42)} fill={C.gold}>EVERY $100 TESLA TOOK IN · 2025</text></Board>
          {jars.map(([t, v, at, col, sub], k) => { const fill = on(f, at, 30); return <g key={t} transform={`translate(${420 + k * 540} ${FL})`}><path d="M-170 -600 H170 V-30 Q170 0 140 0 H-140 Q-170 0 -170 -30 Z" fill="#EEF8FF" opacity={0.6} stroke={INK} strokeWidth={6} /><rect x={-160} y={-570 * (v / 73) * fill} width={320} height={570 * (v / 73) * fill} fill={col} opacity={0.85} /><text y={-630} textAnchor="middle" style={BB(50)} fill={INK}>{t}</text><text y={-80} textAnchor="middle" style={BB(90)} fill={INK} opacity={fill}>${v}</text><Tag x={0} y={80} t={sub} s={k === 2 ? 0.38 : 0.5} fill={C.paper} o={fill} /></g> })}
          {f < q.s65 + 30 && <g transform="translate(960 232)" opacity={1 - on(f, q.s65 + 20, 10)}>{Array.from({ length: 12 }, (_, k) => <Coin key={k} x={(k % 6 - 2.5) * 46} y={-Math.floor(k / 6) * 20} s={0.45} />)}</g>}
          {f > q.s63 && Array.from({ length: 6 }, (_, k) => { const t = ((f - q.s63) / 26 + k / 6) % 1; const j = f < q.s64 ? 0 : f < q.s65 ? 1 : 2; return <Coin key={k} x={lerp(960, 420 + j * 540, t)} y={lerp(240, 400, t) - Math.sin(t * Math.PI) * 80} s={0.5} /> })}
        </g>
      })()}
      {shot === 'grow' && (() => {
        // # STEP 4 card from the 2006 plan glows; the energy jar sprouts like a plant — FASTEST-GROWING PART IN 2025
        return <g>
          <Grad id="tmg-sky" top="#BDE8C8" bottom="#FFF8E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8AB86A" />
          <g transform="translate(560 400) rotate(-3)"><rect x={-340} y={-90} width={680} height={180} rx={14} fill="#FFF8D0" stroke={INK} strokeWidth={6} /><text x={-300} y={20} style={BB(46)} fill={C.red}>STEP 4</text><text x={-120} y={20} style={BB(40)} fill={INK}>CLEAN POWER</text></g>
          <g transform="translate(1340 940)"><rect x={-140} y={-200} width={280} height={200} fill="#5AC88A" stroke={INK} strokeWidth={6} /><path d={`M0 -200 V${-200 - 500 * on(f, q.fastest, 30)}`} stroke="#3A8A4A" strokeWidth={20} />{[0.3, 0.55, 0.8].map((h, k) => <ellipse key={k} cx={(k % 2 ? 1 : -1) * 70} cy={-200 - 500 * h} rx={70} ry={30} fill="#5AC88A" stroke={INK} strokeWidth={4} opacity={on(f, q.fastest + k * 6, 8)} transform={`rotate(${(k % 2 ? -1 : 1) * 25} ${(k % 2 ? 1 : -1) * 70} ${-200 - 500 * h})`} />)}<text y={-90} textAnchor="middle" style={BB(46)} fill={INK}>ENERGY</text></g>
          <Tag x={1340} y={160} t="FASTEST-GROWING PART IN 2025" s={0.7} fill={C.gold} o={on(f, q.fastest, 8)} />
        </g>
      })()}
      {shot === 'packs' && (() => {
        // # left: a house with a POWERWALL on the garage wall; right: a power-station yard of MEGAPACK cabinets; electricity
        //   arrows flow into them — STORE ELECTRICITY FOR LATER
        return <g>
          <Grad id="tmp-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AC07A" />
          <g transform="translate(440 940)" opacity={on(f, q.home, 8)}><path d="M-300 -360 L0 -560 L300 -360 Z" fill="#C86A4A" stroke={INK} strokeWidth={6} /><rect x={-280} y={-360} width={560} height={360} fill="#F4E8D4" stroke={INK} strokeWidth={6} /><rect x={-200} y={-260} width={120} height={120} fill="#BDE6FF" stroke={INK} strokeWidth={4} /><Pack x={140} y={-40} s={0.6} lvl={0.4 + 0.4 * Math.sin(f / 20) ** 2} /><Tag x={0} y={80} t="POWERWALL · HOME BATTERY" s={0.55} fill={C.paper} o={on(f, q.powerwall, 8)} /></g>
          <g transform="translate(1340 940)" opacity={on(f, q.giant, 8)}>{Array.from({ length: 6 }, (_, k) => <Pack key={k} x={-360 + (k % 3) * 300} y={-Math.floor(k / 3) * 60} s={0.8 - Math.floor(k / 3) * 0.1} lvl={0.3 + 0.6 * ((Math.sin(f / 18 + k) + 1) / 2)} />)}<Tag x={0} y={80} t="MEGAPACK · GIANT BATTERY" s={0.55} fill={C.paper} o={on(f, q.megapack, 8)} /></g>
          <g transform="translate(1700 380)" opacity={on(f, q.power, 8)}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * 120} 0)`}><path d="M0 400 L-40 0 H40 Z" fill="none" stroke={INK} strokeWidth={6} /><path d="M-60 60 H60 M-50 140 H50" stroke={INK} strokeWidth={6} /></g>)}</g>
          <Tag x={960} y={110} t="USED TO STORE ELECTRICITY FOR LATER" s={0.75} fill="#B8F0A0" o={on(f, q.store, 8)} />
        </g>
      })()}
      <WGrade id="tsmo" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s62 - 4} /><Flash f={f} at={q.s66 - 4} /><Flash f={f} at={q.s67 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-battery (s68–s74)
const KB = {
  s68: 's68', battery: 's68:battery', earns: 's68:earns', keep: 's68:keep', step: 's68:step',
  s69: 's69', one: 's69:one', middle: 's69:middle', sunny: 's69:sunny', solar: 's69:solar', farms: 's69:farms', more: 's69:more', need: 's69:need', cheap: 's69:cheap',
  s70: 's70', two: 's70:two', soaks: 's70:soaks', up: 's70:up',
  s71: 's71', three: 's71:three', evening: 's71:evening', home: 's71:home', switches: 's71:switches', suddenly: 's71:suddenly', short: 's71:short', worth: 's71:worth',
  s72: 's72', four: 's72:four', sends: 's72:sends', back: 's72:back', grid: 's72:grid', fill: 's72:fill', give: 's72:give', needed: 's72:needed', after: 's72:after',
  s73: 's73', installed: 's73:installed', fortyseven: 's73:fortyseven', gigawatt: 's73:gigawatt', nearly: 's73:nearly', half: 's73:half', again: 's73:again', before: 's73:before',
  s74: 's74', sixteen: 's74:sixteen', bought: 's74:bought', solar74: 's74:solar', panel: 's74:panel', solarcity: 's74:solarcity',
}
const Battery: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'title'], [q.s69 - 4, 'day'], [q.s71 - 4, 'night'], [q.s73 - 4, 'gwh'], [q.s74 - 4, 'solarcity']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'title' && (() => {
        // # a Megapack in a field with a price tag swinging: HOW IT EARNS ITS KEEP · STEP BY STEP
        return <g>
          <Grad id="tbt-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AC07A" />
          <Pack x={760} y={FL} s={1.4} lvl={0.5 + 0.4 * Math.sin(f / 10)} label="MEGAPACK" />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${1200 + k * 160} 520)`} opacity={on(f, q.step + k * 4, 6)}><circle r={60} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(60)} fill={INK}>{k + 1}</text></g>)}
          <Tag x={960} y={110} t="HOW A BATTERY EARNS ITS KEEP" s={0.85} fill={C.paper} o={on(f, q.earns, 8)} />
        </g>
      })()}
      {shot === 'day' && (() => {
        // # midday: a blazing sun over solar farms; a price meter drops to CHEAP; the battery soaks electricity up (STEP 2)
        const s2 = f >= q.s70
        return <g>
          <Grad id="tbd-sky" top="#7AC8FF" bottom="#FFF4D0" />
          <circle cx={360} cy={200} r={110 + Math.sin(f / 6) * 6} fill="#FFE04A" />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M0 -140 V-190" stroke="#FFC84A" strokeWidth={10} transform={`translate(360 200) rotate(${k * 30 + f})`} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D890" />
          {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${120 + (k % 5) * 220} ${740 + Math.floor(k / 5) * 120})`} opacity={on(f, q.solar, 8)}><path d="M-90 30 L-60 -40 H90 L60 30 Z" fill="#2A4A8A" stroke={INK} strokeWidth={4} /><path d="M0 30 V70" stroke={INK} strokeWidth={6} /></g>)}
          <g transform="translate(1260 300)"><rect x={-160} y={-110} width={320} height={220} rx={16} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-50} textAnchor="middle" style={BB(32)} fill={INK}>POWER PRICE</text><text y={50} textAnchor="middle" style={BB(70)} fill={C.green2}>{f >= q.cheap ? 'CHEAP' : '…'}</text></g>
          <Pack x={1620} y={FL} s={1} lvl={s2 ? on(f, q.soaks, 40) * 0.9 + 0.05 : 0.05} />
          {s2 && Array.from({ length: 6 }, (_, k) => { const t = ((f - q.s70) / 20 + k / 6) % 1; return <path key={k} d="M0 -20 L-12 4 H4 L-6 24" transform={`translate(${lerp(1100, 1580, t)} ${lerp(780, 800, t)})`} stroke="#F2C84A" strokeWidth={8} fill="none" /> })}
          <Board x={960} y={110} w={900} h={110} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(40)} fill={C.gold}>{s2 ? 'STEP 2 · THE BATTERY SOAKS IT UP' : 'STEP 1 · SUNNY MIDDAY: MORE POWER THAN NEEDED'}</text></Board>
        </g>
      })()}
      {shot === 'night' && (() => {
        // # evening: a street of houses lights up window by window, TVs, ovens; price meter jumps to WORTH MORE; STEP 4 the
        //   battery's charge flows back out along wires to the houses; then a day/night loop arrow FILL CHEAP · GIVE BACK
        const s4 = f >= q.s72
        const lit = span(f, q.home, q.switches + 20)
        return <g>
          <Grad id="tbn-sky" top="#2A1E4A" bottom="#E88A5A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A4A3A" />
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${160 + k * 230} 940)`}><path d="M-100 -260 L0 -360 L100 -260 Z" fill="#8A4A3A" stroke={INK} strokeWidth={5} /><rect x={-90} y={-260} width={180} height={260} fill="#E8D8C0" stroke={INK} strokeWidth={5} />{[[-50, -200], [50, -200], [-50, -110], [50, -110]].map(([x, y], j) => <rect key={j} x={x - 26} y={y - 26} width={52} height={52} fill={lit * 24 > k * 4 + j ? '#FFE08A' : '#2A3444'} stroke={INK} strokeWidth={3} />)}</g>)}
          <g transform="translate(1260 220)"><rect x={-180} y={-110} width={360} height={220} rx={16} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-50} textAnchor="middle" style={BB(32)} fill={INK}>POWER PRICE</text><text y={50} textAnchor="middle" style={BB(60)} fill={C.red} opacity={on(f, q.short, 8)}>WORTH MORE</text></g>
          <Pack x={1680} y={FL} s={1} lvl={s4 ? 0.95 - on(f, q.sends, 60) * 0.8 : 0.95} />
          {s4 && <g><path d="M1520 760 H180" stroke="#FFE08A" strokeWidth={4} strokeDasharray="20 14" strokeDashoffset={f * 4} /><Tag x={960} y={470} t="FILL UP WHEN IT'S CHEAP · GIVE IT BACK WHEN IT'S NEEDED" s={0.55} fill="#B8F0A0" o={on(f, q.fill, 8)} /></g>}
          <Board x={760} y={110} w={980} h={110} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(40)} fill={C.gold}>{s4 ? 'STEP 4 · THE BATTERY SENDS ITS POWER BACK' : 'STEP 3 · EVENING: SHORT SUPPLY → WORTH MORE'}</text></Board>
        </g>
      })()}
      {shot === 'gwh' && (() => {
        // # two stacks of battery cabinets: 2024 (smaller) vs 2025 ~47 GWh (half as much again)
        return <g>
          <rect width={W} height={H} fill="#EEF4F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B8A8" />
          {[['2024', 31, q.before], ['2025', 47, q.installed]].map(([y, v, at], k) => <g key={y as string} transform={`translate(${560 + k * 800} ${FL})`} opacity={on(f, at as number, 8)}>{Array.from({ length: Math.round((v as number) / 4) }, (_, j) => <rect key={j} x={-260 + (j % 4) * 130} y={-110 - Math.floor(j / 4) * 110} width={120} height={100} rx={8} fill="#F4F4F8" stroke={INK} strokeWidth={4} />)}<text y={60} textAnchor="middle" style={BB(56)} fill={INK}>{y as string}</text><text y={-110 - Math.ceil((v as number) / 16) * 110 - 30} textAnchor="middle" style={BB(70)} fill={C.green2}>≈ {v as number} GWh</text></g>)}
          <Tag x={960} y={110} t="2025: ABOUT 47 GIGAWATT-HOURS INSTALLED" s={0.75} fill={C.paper} o={on(f, q.fortyseven, 8)} />
          <Tag x={960} y={220} t="NEARLY HALF AS MUCH AGAIN AS THE YEAR BEFORE" s={0.65} fill="#B8F0A0" o={on(f, q.half, 8)} />
        </g>
      })()}
      {shot === 'solarcity' && (() => {
        // # 2016: rooftops covered with solar panels; a BOUGHT sign on a SOLARCITY van (plain)
        return <g>
          <Grad id="tbs-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AC07A" />
          {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${260 + k * 420} 940)`}><path d="M-170 -260 L0 -420 L170 -260 Z" fill="#C86A4A" stroke={INK} strokeWidth={5} /><path d="M-130 -280 L0 -400 L60 -340 L-70 -230 Z" fill="#2A4A8A" stroke={INK} strokeWidth={3} opacity={on(f, q.panel + k * 4, 8)} /><rect x={-150} y={-260} width={300} height={260} fill="#F4E8D4" stroke={INK} strokeWidth={5} /></g>)}
          <g transform={`translate(${lerp(-300, 960, on(f, q.solarcity, 20))} 990)`}><rect x={-220} y={-160} width={440} height={160} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(46)} fill="#2A4A8A">SOLARCITY</text><circle cx={-130} cy={0} r={36} fill={INK} /><circle cx={130} cy={0} r={36} fill={INK} /></g>
          <Calendar x={220} y={200} top="IN" big="2016" c={C.red} s={0.75} />
          <Tag x={960} y={110} t="TESLA ALSO BOUGHT A SOLAR PANEL COMPANY" s={0.75} fill={C.paper} o={on(f, q.bought, 8)} />
        </g>
      })()}
      <WGrade id="tsb" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s69 - 4} /><Flash f={f} at={q.s70} /><Flash f={f} at={q.s71 - 4} /><Flash f={f} at={q.s72} /><Flash f={f} at={q.s73 - 4} /><Flash f={f} at={q.s74 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-profit (s75–s81)
const KP = {
  s75: 's75', same: 's75:same', hundred: 's75:hundred', much: 's75:much', keep: 's75:keep', profit: 's75:profit',
  s76: 's76', four: 's76:four', dollars: 's76:dollars',
  s77: 's77', three: 's77:three', billion: 's77:billion', ninetyfour: 's77:ninetyfour', almost: 's77:almost', ninetyfive: 's77:ninetyfive', sales: 's77:sales',
  s78: 's78', half: 's78:half', kept: 's78:kept', year: 's78:year', before: 's78:before',
  s79: 's79', billion79: 's79:billion', dollars79: 's79:dollars', last: 's79:last', months: 's79:months', passed: 's79:passed', nine: 's79:nine', times: 's79:times', back: 's79:back',
  s80: 's80', giant: 's80:giant', car: 's80:car', energy: 's80:energy', business: 's80:business', growing: 's80:growing', inside: 's80:inside',
  s81: 's81', not: 's81:not', most: 's81:most', price: 's81:price', about: 's81:about',
}
const Profit: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'coins'], [q.s77 - 4, 'big'], [q.s79 - 4, 'growth'], [q.s80 - 4, 'nest']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'coins' && (() => {
        // # the same 100 coins (10×10 grid); a sieve lets 96 roll away to costs, 4 gold coins stay in your palm: ABOUT $4
        const sift = on(f, q.s76, 30)
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          {Array.from({ length: 100 }, (_, k) => { const keep = k < 4; const x = 560 + (k % 10) * 60, y = 260 + Math.floor(k / 10) * 60; return <Coin key={k} x={keep ? lerp(x, 1360 + k * 70, sift) : x + sift * (300 + rr(k) * 600)} y={keep ? lerp(y, 620, sift) : y + sift * (700 + rr(k + 3) * 300)} s={0.5} o={keep ? 1 : 1 - sift * 0.8} /> })}
          <Tag x={760} y={110} t="OF THAT SAME $100 — HOW MUCH WAS PROFIT?" s={0.65} fill={C.paper} o={on(f, q.much, 8)} />
          {f >= q.s76 && <g transform={`translate(1460 420) scale(${pop(f, q.four)})`}><rect x={-200} y={-70} width={400} height={140} rx={16} fill="#B8F0A0" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill={INK}>ABOUT $4</text></g>}
          <Tag x={760} y={960} t="THE REST WENT ON COSTS" s={0.6} fill="#FFD0C8" o={sift} />
        </g>
      })()}
      {shot === 'big' && (() => {
        // # the real numbers: a slim gold bar $3.794B on top of a huge grey block $95B SALES; then last year's twice-as-big
        //   gold bar ghosted beside it: ABOUT HALF
        const yb = f >= q.s78
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(760 940)"><rect x={-300} y={-600} width={600} height={600} fill="#C8CCD4" stroke={INK} strokeWidth={6} /><text y={-280} textAnchor="middle" style={BB(70)} fill={INK} opacity={on(f, q.ninetyfive, 8)}>≈ $95B</text><text y={-210} textAnchor="middle" style={BB(40)} fill={INK} opacity={on(f, q.sales, 8)}>OF SALES · 2025</text><rect x={-300} y={-624} width={600} height={24} fill={C.gold} stroke={INK} strokeWidth={4} opacity={on(f, q.three, 8)} /><text y={-650} textAnchor="middle" style={BB(56)} fill={C.green2} opacity={on(f, q.billion, 8)}>PROFIT $3.794B</text></g>
          {yb && <g transform="translate(1460 940)" opacity={on(f, q.kept, 8)}><rect x={-200} y={-48} width={400} height={48} fill={C.gold} opacity={0.5} stroke={INK} strokeWidth={4} strokeDasharray="12 8" /><text y={-70} textAnchor="middle" style={BB(46)} fill={INK}>THE YEAR BEFORE</text></g>}
          {yb && <Tag x={1460} y={600} t="ABOUT HALF WHAT IT KEPT THE YEAR BEFORE" s={0.55} fill="#FFD0C8" o={on(f, q.half, 8)} />}
        </g>
      })()}
      {shot === 'growth' && (() => {
        // # a tiny 2009 coin pile vs a towering pile: LAST 12 MONTHS SALES > $100B · 900× 2009
        const t = span(f, q.passed, q.nine + 20)
        return <g>
          <Grad id="tpg-sky" top="#FFD8A0" bottom="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform="translate(400 940)"><Coin x={0} y={-30} s={0.6} /><text y={-90} textAnchor="middle" style={BB(46)} fill={INK} opacity={on(f, q.back, 8)}>2009</text></g>
          <g transform="translate(1260 940)">{Array.from({ length: Math.round(t * 40) }, (_, k) => <rect key={k} x={-200} y={-22 - k * 18} width={400} height={18} rx={8} fill={C.gold} stroke={INK} strokeWidth={2} />)}</g>
          <Board x={1260} y={140} w={720} h={200} c="#0A1E2A" o={on(f, q.passed, 8)}><text x={0} y={-30} textAnchor="middle" style={BB(36)} fill="#9AF0E0">LAST 12 MONTHS · SALES</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>$100B+</text></Board>
          <g transform={`translate(760 520) scale(${pop(f, q.times)})`}><circle r={110} fill={C.red} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill="#FFFFFF">900×</text></g>
        </g>
      })()}
      {shot === 'nest' && (() => {
        // # a giant car factory building with a glowing green battery room growing inside it; then a price tag balloon floats
        //   AWAY from the building toward a faint cab silhouette: NOT WHAT MOST OF ITS PRICE IS ABOUT
        const away = f >= q.s81
        return <g>
          <Grad id="tpn-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A090" />
          <g transform="translate(700 940)"><rect x={-520} y={-520} width={1040} height={520} fill="#E8E8EE" stroke={INK} strokeWidth={8} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-520 + k * 208} -520 L${-416 + k * 208} -600 L${-312 + k * 208} -520`} fill="#C8C8D0" stroke={INK} strokeWidth={5} />)}<EV x={-260} y={-60} s={0.6} col="#F4F4F8" /><EV x={160} y={-60} s={0.6} col="#E84A3A" /><g opacity={on(f, q.energy, 10)}><rect x={-140} y={-440 - 40 * Math.sin(f / 12)} width={280 + 60 * on(f, q.growing, 30)} height={220} rx={14} fill="#5AE08A" opacity={0.85} stroke={INK} strokeWidth={5} /><text x={0 + 30 * on(f, q.growing, 30)} y={-310} textAnchor="middle" style={BB(40)} fill={INK}>ENERGY</text></g><text y={-560 - 60} textAnchor="middle" style={BB(46)} fill={INK}>A GIANT CAR COMPANY</text></g>
          {away && <g><g transform={`translate(${lerp(700, 1500, on(f, q.most, 30))} ${lerp(300, 260, on(f, q.most, 30)) + Math.sin(f / 12) * 14})`}><path d="M-150 -60 H110 L160 0 L110 60 H-150 Z" fill="#FFE08A" stroke={INK} strokeWidth={6} /><text x={-10} y={18} textAnchor="middle" style={BB(46)} fill={INK}>ITS PRICE</text></g><g opacity={0.35}><EV x={1560} y={FL - 40} s={0.9} col="#BDE6FF" kind="cab" /></g><Tag x={1460} y={600} t="NOT WHAT MOST OF ITS PRICE IS ABOUT" s={0.55} fill="#FFF0D8" o={on(f, q.not, 8)} /></g>}
        </g>
      })()}
      <WGrade id="tspr" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s76} /><Flash f={f} at={q.s77 - 4} /><Flash f={f} at={q.s79 - 4} /><Flash f={f} at={q.s80 - 4} /><Flash f={f} at={q.s81} />
    </g>
  )
}

// ------------------------------------------------------------ tsr-robotaxi (s82–s91)
const KT = {
  s82: 's82', says: 's82:says', future: 's82:future', cars: 's82:cars', drive: 's82:drive', themselves: 's82:themselves',
  s83: 's83', june: 's83:june', started: 's83:started', robotaxi: 's83:robotaxi', service: 's83:service', call: 's83:call', ride: 's83:ride', picks: 's83:picks', nobody: 's83:nobody', seat: 's83:seat',
  s84: 's84', twentysix84: 's84:twentysix', those84: 's84:those', end: 's84:end', september: 's84:september', driven: 's84:driven', nearly: 's84:nearly', million: 's84:million', miles: 's84:miles', supervising: 's84:supervising', wheel: 's84:wheel',
  s85: 's85', third: 's85:third', austin: 's85:austin', giving: 's85:giving', cybercab: 's85:cybercab', twoseat: 's85:twoseat', built: 's85:built', steering: 's85:steering', pedals: 's85:pedals',
  s86: 's86', why: 's86:why', matter: 's86:matter', because: 's86:because', sell: 's86:sell', earns: 's86:earns', once: 's86:once',
  s87: 's87', madeup: 's87:madeup', round: 's87:round', thirty: 's87:thirty', thousand: 's87:thousand', payment: 's87:payment',
  s88: 's88', robotaxi88: 's88:robotaxi', twenty: 's88:twenty', rides: 's88:rides', day: 's88:day',
  s89: 's89', four: 's89:four', hundred: 's89:hundred', paying: 's89:paying', charging: 's89:charging', cleaning: 's89:cleaning', repairs: 's89:repairs',
  s90: 's90', year: 's90:year', fortysix: 's90:fortysix', car: 's90:car', costs: 's90:costs',
  s91: 's91', investors: 's91:investors', care: 's91:care', only: 's91:only', safe: 's91:safe', law: 's91:law', allows: 's91:allows', people: 's91:people', actually: 's91:actually',
}
const Robotaxi: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'future'], [q.s83 - 4, 'call'], [q.s84 - 4, 'miles'], [q.s85 - 4, 'cab'], [q.s86 - 4, 'once'], [q.s88 - 4, 'day'], [q.s90 - 4, 'year'], [q.s91 - 4, 'ifs']] as [number, string][])
  const FL = 900
  return (
    <g>
      {shot === 'future' && (() => {
        // # a futuristic city street: empty-seat cars glide in lanes, steering wheels turning by themselves
        return <g>
          <Grad id="trf-sky" top="#7A9AE0" bottom="#E8F0FF" />
          {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 230 - 30} y={260 - rr(k + 2) * 200} width={210} height={700} fill={['#C8D4EC', '#D8E0F4', '#B8C8E4'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <Road y={FL} t={f * 10} />
          {[0, 1, 2].map((k) => <EV key={k} x={((f * (6 + k * 2) + k * 700) % 2400) - 240} y={FL + 70 - k * 0} s={0.7} col={['#F4F4F8', '#E84A3A', '#2A3444'][k]} />)}
          <Tag x={960} y={110} t="TESLA SAYS ITS FUTURE IS CARS THAT DRIVE THEMSELVES" s={0.65} fill={C.paper} o={on(f, q.future, 8)} />
        </g>
      })()}
      {shot === 'call' && (() => {
        // # you tap a phone: RIDE REQUESTED; a white car pulls up, nobody in the driver's seat (empty seat highlighted)
        const arrive = on(f, q.picks, 24)
        return <g>
          <Grad id="trc-sky" top="#FFC89A" bottom="#FFF0DC" />
          <rect x={0} y={FL - 60} width={W} height={60} fill="#C8C0B0" />
          <Road y={FL} />
          <Calendar x={220} y={200} top="JUNE" big="2025" c={C.red} s={0.7} />
          <Cast who="hero" pose={act(f, [[q.s83, 'idle', 'smiling'], [q.call, 'phone', 'smiling'], [q.picks, 'thumbsUp', 'smiling'], [q.nobody, 'shock', 'smiling']])} at={P(1560, FL - 40, 0.7)} f={f} flip />
          <Phone x={1300} y={420} s={0.9}><text x={0} y={-20} textAnchor="middle" style={BB(30)} fill={INK}>ROBOTAXI</text><text x={0} y={30} textAnchor="middle" style={BB(30)} fill={C.green2} opacity={on(f, q.call, 8)}>RIDE REQUESTED</text></Phone>
          <EV x={lerp(-300, 900, arrive)} y={FL + 70} s={1.2} col="#F4F4F8" />
          {arrive > 0.9 && <g transform="translate(940 720)"><circle r={60} fill="none" stroke={C.red} strokeWidth={8} opacity={0.6 + 0.4 * Math.sin(f / 4)} /><Tag x={0} y={-110} t="NOBODY IN THE DRIVER'S SEAT" s={0.55} fill="#FFF0D8" o={on(f, q.nobody, 8)} /></g>}
        </g>
      })()}
      {shot === 'miles' && (() => {
        // # a city map with glowing route lines piling up; odometer to ~2,000,000 MILES; NO ONE SUPERVISING BEHIND THE WHEEL
        const t = span(f, q.driven, q.miles + 20)
        return <g>
          <rect width={W} height={H} fill="#1A2238" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${100 + k * 80} H1920 M${100 + k * 160} 0 V1080`} stroke="#2A3454" strokeWidth={6} />)}
          {Array.from({ length: Math.round(t * 30) }, (_, k) => <path key={k} d={`M${rr(k) * 1900} ${rr(k + 1) * 1000} Q${rr(k + 2) * 1900} ${rr(k + 3) * 1000} ${rr(k + 4) * 1900} ${rr(k + 5) * 1000}`} stroke="#5AE0FF" strokeWidth={4} opacity={0.5} fill="none" />)}
          <Board x={960} y={460} w={900} h={300} c="#0A1E2A"><text x={0} y={-80} textAnchor="middle" style={BB(40)} fill="#9AF0E0">BY END OF SEPT 2026 · MILES DRIVEN</text><text x={0} y={70} textAnchor="middle" style={BB(140)} fill={C.gold}>{Math.round(t * 2000).toLocaleString('en-US')},000</text></Board>
          <Tag x={960} y={800} t="WITH NO ONE SUPERVISING BEHIND THE WHEEL" s={0.7} fill={C.paper} o={on(f, q.supervising, 8)} />
        </g>
      })()}
      {shot === 'cab' && (() => {
        // # Austin, Sept 3: the two-seat Cybercab interior cutaway — two seats, NO STEERING WHEEL, NO PEDALS (ghost wheel +
        //   pedals crossed out)
        return <g>
          <Grad id="trcb-sky" top="#FFB88A" bottom="#FFF0D8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <EV x={760} y={FL - 20} s={1.6} col="#C8CCD4" kind="cab" />
          {[680, 840].map((x) => <rect key={x} x={x - 50} y={FL - 230} width={100} height={110} rx={16} fill="#5A3A2A" stroke={INK} strokeWidth={4} />)}
          {[['NO STEERING WHEEL', q.steering], ['NO PEDALS', q.pedals]].map(([t, at], k) => <g key={t as string} transform={`translate(1500 ${380 + k * 240})`} opacity={on(f, at as number, 8)}>{k === 0 ? <circle r={70} fill="none" stroke={INK} strokeWidth={14} /> : <g><rect x={-60} y={-40} width={50} height={80} rx={8} fill={INK} /><rect x={10} y={-40} width={50} height={80} rx={8} fill={INK} /></g>}<path d="M-100 -100 L100 100" stroke={C.red} strokeWidth={14} /><text y={130} textAnchor="middle" style={BB(40)} fill={INK}>{t as string}</text></g>)}
          <Tag x={760} y={300} t="THE CYBERCAB · TWO SEATS" s={0.7} fill={C.paper} o={on(f, q.cybercab, 8)} />
          <Calendar x={220} y={200} top="SEPT 3" big="2026" c={C.red} s={0.7} />
        </g>
      })()}
      {shot === 'once' && (() => {
        // # A MADE-UP EXAMPLE: a dealer hands over keys, one $30,000 coin bag drops once into a jar, then the jar sits idle
        //   (cobwebs) — ONE PAYMENT, ONCE
        const sell = f >= q.s87
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <EV x={560} y={FL - 30} s={1} col="#F4F4F8" />
          <g transform="translate(1340 900)"><path d="M-180 -420 H180 V-40 Q180 0 140 0 H-140 Q-180 0 -180 -40 Z" fill="#EEF8FF" opacity={0.6} stroke={INK} strokeWidth={6} />{sell && <g transform={`translate(0 ${lerp(-700, -120, on(f, q.thirty, 14))})`}><circle r={100} fill="#C8A040" stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>$30,000</text></g>}</g>
          <Tag x={960} y={110} t={sell ? 'A MADE-UP EXAMPLE · ROUND NUMBERS' : 'A CAR YOU SELL EARNS MONEY ONCE'} s={0.75} fill={C.paper} o={on(f, sell ? q.madeup : q.earns, 8)} />
          {sell && <Tag x={1340} y={240} t="ONE PAYMENT · ONCE" s={0.7} fill="#FFF0D8" o={on(f, q.payment, 8)} />}
        </g>
      })()}
      {shot === 'day' && (() => {
        // # a day clock spins; a robotaxi loops a city block picking up rider after rider; a counter: RIDES × $20 → $400/DAY
        const rides = Math.min(20, Math.round(span(f, q.rides, q.s89 + 20) * 20))
        const t = ((f - q.s88) / 40) % 1
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={420} y={200} width={1080} height={680} rx={60} fill="none" stroke="#5A5A64" strokeWidth={60} />
          <g transform={`translate(${t < 0.25 ? lerp(420, 1500, t * 4) : t < 0.5 ? 1500 : t < 0.75 ? lerp(1500, 420, (t - 0.5) * 4) : 420} ${t < 0.25 ? 200 : t < 0.5 ? lerp(200, 880, (t - 0.25) * 4) : t < 0.75 ? 880 : lerp(880, 200, (t - 0.75) * 4)})`}><EV x={0} y={20} s={0.32} col="#F4F4F8" /></g>
          {Array.from({ length: rides }, (_, k) => <Mini key={k} x={560 + (k % 10) * 82} y={460 + Math.floor(k / 10) * 110} s={2.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}
          <Board x={960} y={790} w={760} h={100} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(46)} fill={C.gold}>{rides} RIDES × $20 = ${rides * 20}/DAY</text></Board>
          {f >= q.s89 && <Tag x={960} y={110} t="BEFORE CHARGING, CLEANING AND REPAIRS" s={0.7} fill="#FFF0D8" o={on(f, q.paying, 8)} />}
        </g>
      })()}
      {shot === 'year' && (() => {
        // # a year-calendar flips 365 pages as coins pour: ≈ $146,000 FROM ONE CAR vs the single $30,000 bag
        const t = span(f, q.s90, q.fortysix + 20)
        return <g>
          <Grad id="try-sky" top="#FFD8A0" bottom="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Calendar x={300} y={300} top="DAY" big={String(Math.max(1, Math.round(t * 365)))} c={C.red} s={1.1} />
          <g transform="translate(860 900)"><circle cx={0} cy={-100} r={100} fill="#C8A040" stroke={INK} strokeWidth={6} /><text y={-84} textAnchor="middle" style={BB(40)} fill={INK}>$30K</text><text y={60} textAnchor="middle" style={BB(32)} fill={INK}>SELL ONCE</text></g>
          <g transform="translate(1440 900)">{Array.from({ length: Math.round(t * 24) }, (_, k) => <rect key={k} x={-180} y={-28 - k * 24} width={360} height={24} rx={10} fill={C.gold} stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(32)} fill={INK}>ROBOTAXI · ONE YEAR</text></g>
          <Board x={1440} y={160} w={600} h={160} c="#0A1E2A" o={on(f, q.fortysix, 8)}><text x={0} y={-20} textAnchor="middle" style={BB(32)} fill="#9AF0E0">FROM ONE CAR · BEFORE COSTS</text><text x={0} y={50} textAnchor="middle" style={BB(70)} fill={C.gold}>≈ $146,000</text></Board>
        </g>
      })()}
      {shot === 'ifs' && (() => {
        // # investors peer at the robotaxi through binoculars; three gates it must pass: SAFE · LAW ALLOWS · PEOPLE RIDE
        const gates = [['SAFE', q.safe], ['THE LAW ALLOWS IT', q.law], ['PEOPLE ACTUALLY RIDE', q.actually]] as [string, number][]
        return <g>
          <Grad id="tri-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <Road y={FL} t={0} />
          <EV x={260} y={FL + 70} s={0.8} col="#F4F4F8" />
          {gates.map(([t, at], k) => <g key={t} transform={`translate(${700 + k * 420} ${FL})`} opacity={0.3 + 0.7 * on(f, at, 8)}><path d="M-160 0 V-320 H160 V0" stroke={INK} strokeWidth={14} fill="none" /><rect x={-170} y={-380} width={340} height={70} rx={10} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-332} textAnchor="middle" style={BB(t.length > 10 ? 28 : 40)} fill={INK}>{t}</text><text y={-160} textAnchor="middle" style={BB(110)} fill={C.gold}>?</text></g>)}
          {['lawyer', 'bbSara'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s91, 'think', 'neutral'], [q.care, 'point', 'smiling']])} at={P(120 + k * 160, FL - 40, 0.5)} f={f} seed={k + 3} />)}
          <Tag x={960} y={110} t="WHY INVESTORS CARE — BUT IT ONLY PAYS IF…" s={0.7} fill={C.paper} o={on(f, q.investors, 8)} />
        </g>
      })()}
      <WGrade id="tsrt" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s83 - 4} /><Flash f={f} at={q.s84 - 4} /><Flash f={f} at={q.s85 - 4} /><Flash f={f} at={q.s86 - 4} /><Flash f={f} at={q.s87} /><Flash f={f} at={q.s88 - 4} /><Flash f={f} at={q.s90 - 4} /><Flash f={f} at={q.s91 - 4} />
    </g>
  )
}

export const TSX_C = [
  makePiece('tsr-money', 'Alive redraw, s61–s67: a showroom whose cars fade away one by one and a cash box with a gold ?, FEWER CARS SOLD — SO WHERE DOES THE MONEY COME FROM?; EVERY $100 TESLA TOOK IN · 2025 — coins arc into three jars CARS $73 (SELLING + LEASING), ENERGY $13 (BIG BATTERIES + SOLAR), SERVICES $13 (CHARGING · REPAIRS · INSURANCE · USED CARS); the 2006 STEP 4 CLEAN POWER card beside an ENERGY box sprouting a fast-growing green plant, FASTEST-GROWING PART IN 2025; a house with a POWERWALL · HOME BATTERY and a yard of pulsing MEGAPACK · GIANT BATTERY cabinets by pylons, USED TO STORE ELECTRICITY FOR LATER', {
    mood: 'light', Component: Money, beats: Object.values(KM), sfx: [['s63:seventythree', 'pop', 0.05]] }),
  makePiece('tsr-battery', 'Alive redraw, s68–s74: a Megapack in a field with four gold step badges, HOW A BATTERY EARNS ITS KEEP; a blazing midday sun over rows of solar panels, POWER PRICE CHEAP, lightning bolts stream into the battery as it fills (STEP 1 · STEP 2 · THE BATTERY SOAKS IT UP); dusk over a street of houses lighting up window by window, POWER PRICE WORTH MORE, the battery drains along a glowing wire back to the houses (STEP 3 · STEP 4), FILL UP WHEN IT\'S CHEAP · GIVE IT BACK WHEN IT\'S NEEDED; stacks of cabinets 2024 ≈ 31 GWh vs 2025 ≈ 47 GWh, NEARLY HALF AS MUCH AGAIN; IN 2016 rooftops fill with panels as a SOLARCITY van rolls in, TESLA ALSO BOUGHT A SOLAR PANEL COMPANY', {
    mood: 'light', Component: Battery, beats: Object.values(KB), sfx: [['s70:soaks', 'pop', 0.04], ['s72:sends', 'pop', 0.04]] }),
  makePiece('tsr-profit', 'Alive redraw, s75–s81: a 10×10 grid of 100 coins where 96 roll away and 4 gold coins slide aside, ABOUT $4, THE REST WENT ON COSTS; a huge grey block ≈ $95B OF SALES · 2025 with a thin gold layer PROFIT $3.794B, and a dashed THE YEAR BEFORE bar twice as thick, ABOUT HALF WHAT IT KEPT THE YEAR BEFORE; one 2009 coin beside a towering stack, LAST 12 MONTHS · SALES $100B+, a red 900× badge; A GIANT CAR COMPANY factory with a glowing ENERGY room growing inside, then an ITS PRICE tag floats away toward a faint driverless cab, NOT WHAT MOST OF ITS PRICE IS ABOUT', {
    mood: 'light', Component: Profit, beats: Object.values(KP), sfx: [['s76:four', 'pop', 0.05], ['s79:times', 'pop', 0.05]] }),
  makePiece('tsr-robotaxi', 'Alive redraw, s82–s91: a future city street of gliding cars, TESLA SAYS ITS FUTURE IS CARS THAT DRIVE THEMSELVES; JUNE 2025 you tap ROBOTAXI · RIDE REQUESTED and a white car pulls up with a pulsing ring on the empty seat, NOBODY IN THE DRIVER\'S SEAT; a night city map filling with glowing routes, BY END OF SEPT 2026 · MILES DRIVEN 2,000,000, WITH NO ONE SUPERVISING; SEPT 3 · AUSTIN the grey CYBERCAB · TWO SEATS, NO STEERING WHEEL and NO PEDALS crossed out; A MADE-UP EXAMPLE — a $30,000 coin drops once into a jar, ONE PAYMENT · ONCE; a robotaxi laps a block as riders pile up, 20 RIDES × $20 = $400/DAY, BEFORE CHARGING, CLEANING AND REPAIRS; a DAY counter to 365 as a gold stack towers over the $30K coin, ≈ $146,000 FROM ONE CAR; three gates SAFE / THE LAW ALLOWS IT / PEOPLE ACTUALLY RIDE with gold ? marks, IT ONLY PAYS IF…', {
    mood: 'light', Component: Robotaxi, beats: Object.values(KT), sfx: [['s83:picks', 'pop', 0.05], ['s90:fortysix', 'pop', 0.05]] }),
]
