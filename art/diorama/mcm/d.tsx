// ============================================================
// "Who Actually Creates Money?" — piece mc-gov (s21–s25).
// The loan officer eagerly cranks the money machine — a red-and-white barrier slams down ("can't create unlimited");
// the five limits pop up on plinths in a gallery (rulebook + inspector, capital safe, liquidity tank, a wobbly risk
// ladder with red flags, a short demand queue); the government plaza where money streams out into the town;
// a bridge rising under a crane, the hospital and school busy, pay envelopes handed out, workers spending in shops;
// then where it comes from: coins into a TAXES box, a BOND swapped for an investor's money bag, a licence-fee counter.
// ============================================================
import React from 'react'
import { lerp, easeInOut, span, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { INK, FL, Glow, BB, IN, GOLD, GOLD2, CORAL, CORAL2, TEAL, TEAL2, MINT, MINT2, SKY, SKY2, CREAM, LILAC, PINK, GREEN, RED, WOOD, WOODL, SAND,
  Banknote, Coin, Digi, Burst, Twinkles, Plate, pop, spring, fly, Tree, FlowArrow } from './kit'
import { BranchHall, CivicPlaza, Town, Shop, Counter, DaySky, Plaza, GovBuilding } from './sets'
import { Tank, Lever, Barrier, RuleBook, CapitalSafe, Ladder, RiskFlag, TaxBox, Bond, Crane, Bridge, Envelope } from './props'
import { P, beat, S } from './a'

// # a museum plinth
const Plinth: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 260, c = CREAM }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={0} width={w} height={150} fill={c} stroke={INK} strokeWidth={5} /><rect x={-w / 2 - 14} y={-16} width={w + 28} height={22} rx={6} fill={SAND} stroke={INK} strokeWidth={5} /></g>
)
// # a money bag
const MoneyBag: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-30 -110 Q0 -130 30 -110 L20 -86 Q90 -50 80 20 Q70 70 0 70 Q-70 70 -80 20 Q-90 -50 -20 -86 Z" fill="#E8C878" stroke={INK} strokeWidth={5} />
    <path d="M-26 -88 H26" stroke={CORAL2} strokeWidth={8} />
    <text y={30} textAnchor="middle" fill={GOLD2} style={BB(70)}>$</text>
  </g>
)

const McGov: React.FC<PieceProps> = ({ f, c }) => {
  const s21 = c('s21'), course = c('s21:course'), cant = c("s21:can't"), unlimited = c('s21:unlimited')
  const s22 = c('s22'), regulations = c('s22:regulations'), capital = c('s22:capital'), liquidity = c('s22:liquidity'), risks = c('s22:risks'), demand = c('s22:demand'), loans = c('s22:loans')
  const s23 = c('s23'), influence = c('s23:influence'), moves = c('s23:moves'), economy = c('s23:economy')
  const s24 = c('s24'), spend = c('s24:spend'), infrastructure = c('s24:infrastructure'), publicW = c('s24:public'), services = c('s24:services'), salaries = c('s24:salaries'), payments = c('s24:payments'), enter = c('s24:enter')
  const s25 = c('s25'), finance = c('s25:finance'), taxes = c('s25:taxes'), borrowing = c('s25:borrowing'), authorized = c('s25:authorized'), sources = c('s25:sources')
  const shot = cut(f, [[s21, 'machine'], [s22, 'limits'], [s23, 'plaza'], [infrastructure, 'bridge'], [publicW, 'services'], [salaries, 'pay'], [payments, 'shops'],
    [s25, 'tax'], [borrowing, 'bond'], [authorized, 'fees']])

  if (shot === 'machine') {
    // # banks can't create unlimited money: the officer cranks the lever, the tank climbs — a barrier arm slams down
    const level = lerp(0.3, 0.8, easeInOut(span(f, s21, unlimited)))
    const down = pop(f, unlimited - 4, 8)
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.06, easeInOut(span(f, s21, s22))) }}>
      <BranchHall id="d1" tellers={false} />
      <Tank x={600} y={1380} s={1.1} level={level} label="MONEY" />
      <Lever x={880} y={1430} s={1.0} v={f < unlimited ? pop(f, course, 10) : 0.4} c={GREEN} />
      <Cast who="tr3" pose={act(f, [[s21, 'reachDown', 'smiling'], [cant, 'push', 'smug'], [unlimited, 'oops', 'shocked']])} at={P(220, FL, 1.1)} f={f} />
      <Barrier x={330} y={1580} s={1.05} down={down} w={700} />
      <Burst x={700} y={1410} t={span(f, unlimited + 4, unlimited + 20)} c={RED} r={160} />
      <Grade id="d1-g" tint="#E6FFF0" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'limits') {
    // # restricted by regulations, capital, liquidity, lending risks and the demand for loans: five plinths light up in turn
    return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#F4ECFF" />
      <rect x={0} y={0} width={1080} height={200} fill="#E2D6F6" />
      {[200, 540, 880].map((lx) => <g key={lx}><path d={`M${lx} 200 V260`} stroke={INK} strokeWidth={4} /><path d={`M${lx - 60} 300 Q${lx} 240 ${lx + 60} 300 Z`} fill={LILAC} stroke={INK} strokeWidth={5} /><Glow id={`d2-l${lx}`} x={lx} y={320} r={220} c="#FFFFFF" o={0.5} /></g>)}
      {/* gallery dressing (stills gate 2026-12-19: the bare walls read as plain colour): wainscot panels, framed
          banknote prints between the lamps, two tall windows, columns, a velvet rope and potted plants */}
      <rect x={0} y={700} width={1080} height={380} fill="#E6DAF8" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={20 + k * 178} y={730} width={150} height={320} rx={6} fill="none" stroke="#C8B8E8" strokeWidth={5} />)}
      {[370, 710].map((fx, k) => <g key={fx}><rect x={fx - 70} y={380} width={140} height={180} fill={GOLD2} stroke={INK} strokeWidth={5} /><rect x={fx - 56} y={394} width={112} height={152} fill={k ? '#BFE8D8' : '#F8E0C0'} /><rect x={fx - 40} y={440} width={80} height={44} rx={4} fill={k ? MINT : CORAL} stroke={INK} strokeWidth={3} /><circle cx={fx} cy={462} r={12} fill="#FFFFFF" opacity={0.8} /></g>)}
      {[40, 1040].map((wx) => <g key={wx}><rect x={wx - 30} y={340} width={60} height={360} rx={30} fill="#CFE8FF" stroke={INK} strokeWidth={5} /><path d={`M${wx} 340 V700`} stroke={INK} strokeWidth={3} /></g>)}
      {[110, 970].map((cx) => <g key={cx}><rect x={cx - 26} y={300} width={52} height={780} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{[0, 1].map((j) => <path key={j} d={`M${cx - 10 + j * 20} 310 V1070`} stroke="#E2D6F6" strokeWidth={4} />)}</g>)}
      <rect x={0} y={1080} width={1080} height={40} fill="#D8C8F0" stroke={INK} strokeWidth={4} />
      <rect x={0} y={1120} width={1080} height={800} fill="#E8DCF8" />
      {/* herringbone-ish floor boards + a velvet rope line */}
      {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 100 - 60} 1120 L${k * 100 - 260} 1920`} stroke="#D4C4EE" strokeWidth={4} />)}
      {[1200, 1380, 1620].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#D4C4EE" strokeWidth={3} />)}
      {[40, 1040].map((px) => <g key={px}><rect x={px - 30} y={1060} width={60} height={50} rx={6} fill={CORAL2} stroke={INK} strokeWidth={4} />{[-20, 0, 20].map((a) => <ellipse key={a} cx={px + a} cy={1010 - Math.abs(a)} rx={14} ry={40} fill={GREEN} stroke={INK} strokeWidth={3} />)}</g>)}
      {/* row 1: rules, capital, liquidity */}
      <Plinth x={190} y={900} /><Plinth x={540} y={900} /><Plinth x={890} y={900} />
      <g opacity={pop(f, regulations, 8)}><RuleBook x={190} y={lerp(860, 760, pop(f, regulations, 10))} s={0.8} r={-6} /></g>
      <Cast who="reg97" pose={act(f, [[regulations, 'read', 'neutral']])} at={P(80, 1080, 0.6)} f={f} o={pop(f, regulations, 8)} />
      <g opacity={pop(f, capital, 8)}><CapitalSafe x={540} y={900} s={0.85} bars={pop(f, capital + 4, 16)} /><Plate x={540} y={620} w={200} text="CAPITAL" bg={GOLD} size={36} /></g>
      <g opacity={pop(f, liquidity, 8)}><Tank x={890} y={900} s={0.52} level={lerp(0, 0.7, pop(f, liquidity, 18))} label="CASH" c="#8FD3FF" /></g>
      {/* row 2: risk ladder, demand queue */}
      <g opacity={pop(f, risks, 8)}>
        <Ladder x={260} y={1560} s={0.8} wob={lerp(-4, 6, span(f, risks, risks + 30))} />
        <Cast who="guest" pose={act(f, [[risks, 'oops', 'worried']])} at={P(250, 1250, 0.6)} f={f} />
        <RiskFlag x={130} y={1560} s={1.0} o={pop(f, risks + 4, 8)} /><RiskFlag x={400} y={1560} s={0.9} o={pop(f, risks + 8, 8)} />
      </g>
      <g opacity={pop(f, demand, 8)}>
        <Plate x={790} y={1220} w={300} text="LOANS" bg={TEAL} ink="#FFFFFF" size={44} />
        <rect x={660} y={1260} width={260} height={60} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <text x={790} y={1304} textAnchor="middle" fill={INK} style={IN(26, 800)}>TAKE A NUMBER</text>
        {[['coder', 700], ['roomie', 860]].map(([w, x], k) => <Cast key={k} who={w as string} pose={act(f, [[demand, 'idle', k ? 'thinking' : 'neutral']])} at={P(x as number, 1560, 0.8)} f={f} flip />)}
      </g>
      <Grade id="d2-g" tint="#F4ECFF" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'plaza') {
    // # governments also influence how money moves through the economy: on the plaza the official spreads her arms;
    // golden streams of coins run out of the building into the streets
    const t = span(f, moves - 4, economy + 40)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.04, 1.0, easeInOut(span(f, s23, s24))) }}>
      <CivicPlaza id="d3" lit={1} />
      <FlowArrow d="M480 1080 Q300 1250 80 1480" t={t} c={GOLD} w={26} len={700} o={0.85} />
      <FlowArrow d="M600 1080 Q780 1250 1000 1480" t={t} c={GOLD} w={26} len={700} o={0.85} />
      {[0, 1, 2, 3].map((k) => { const u = clamp01(t * 1.4 - k * 0.15); return u > 0 && u < 1 ? <g key={k}><Coin x={lerp(480, 80, u)} y={lerp(1080, 1480, u) - Math.sin(u * Math.PI) * 120} s={0.6} /><Coin x={lerp(600, 1000, u)} y={lerp(1080, 1480, u) - Math.sin(u * Math.PI) * 120} s={0.6} /></g> : null })}
      <Cast who="trA" pose={act(f, [[s23, 'present', 'smiling'], [influence, 'explain', 'smiling'], [moves, 'taDa', 'smiling']])} at={P(540, FL, 1.05)} f={f} />
      <Grade id="d3-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'bridge') {
    // # spend money on infrastructure: a river bridge rising under a crane; workers in hi-vis wave
    const b = easeInOut(span(f, infrastructure - 6, publicW))
    return <Shot cam={{ x: 540, y: 960, z: 1.02 }}>
      <DaySky id="d4" top="#86CDF6" bottom="#EAF8FF" />
      <path d="M0 1100 Q300 1020 560 1060 Q820 1020 1080 1080 V1920 H0 Z" fill="#8FD67A" stroke={INK} strokeWidth={5} />
      <Crane x={180} y={1260} s={0.9} lift={b} />
      <Bridge x={540} y={1260} s={1.0} t={lerp(0.35, 1, b)} />
      <rect x={0} y={1460} width={1080} height={460} fill="#E9DCC6" />
      {[['worker', 380], ['worker', 640], ['worker', 880]].map(([w, x], k) => <Cast key={k} who={w as string} pose={act(f, [[s24, k === 1 ? 'carry' : 'idle', 'smiling'], [infrastructure, k === 0 ? 'waveA' : k === 1 ? 'carry' : 'thumbsUp', 'smiling', k === 0 ? 'waveB' : undefined, 12]])} at={P(x as number, FL, 0.95)} f={f} flip={k === 2} />)}
      {[0, 1, 2].map((k) => { const p = fly(f, spend + k * 6, 20, 540, 300, 380 + k * 250, 1300, 0); return p.t > 0 && p.t < 1 ? <Coin key={k} x={p.x} y={p.y} s={0.6} spin={1 - p.t * 1.5} /> : null })}
      <Grade id="d4-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'services') {
    // # public services: the hospital and the school, busy — a nurse at the door, children with backpacks heading in
    return <Shot cam={{ x: 540, y: 960, z: 1.0 }}>
      <Town id="d5" />
      <Cast who="fdB" pose={act(f, [[publicW, 'waveA', 'smiling', 'waveB', 12]])} at={P(250, 1170, 0.8)} f={f} />
      {[[700, 'teen'], [800, 'arTeen'], [900, 'teen']].map(([x, w], k) => <Cast key={k} who={w as string} pose={act(f, [[publicW, 'walkA', 'smiling', 'walkB', 10 + k * 2]])} at={P((x as number) + lerp(0, -40, span(f, publicW, salaries)), 1170, 0.6)} f={f} flip />)}
      <Cast who="parent" pose={act(f, [[services, 'waveA', 'smiling', 'waveB', 12]])} at={P(560, FL, 1.0)} f={f} />
      <Twinkles x={60} y={560} w={960} h={300} t={pop(f, services, 14)} c={GOLD} n={8} seed={13} />
      <Grade id="d5-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'pay') {
    // # and salaries: the official hands pay envelopes to a nurse, a teacher and a builder
    return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
      <CivicPlaza id="d6" lit={1} />
      <Cast who="trA" pose={act(f, [[salaries, 'offer', 'smiling']])} at={P(200, FL, 1.05)} f={f} />
      {[['fdB', 470], ['parent', 690], ['worker', 900]].map(([w, x], k) => { const at = salaries + 4 + k * 6; return <g key={k}>
        <Cast who={w as string} pose={act(f, [[salaries, 'idle', 'neutral'], [at, 'receive', 'smiling']])} at={P(x as number, FL, 0.95)} f={f} flip />
        <Envelope x={(x as number) - 60} y={lerp(1300, 1180, pop(f, at, 10))} s={0.6} r={-8} o={pop(f, at, 8)} /></g> })}
      <Grade id="d6-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'shops') {
    // # payments enter the economy: the same people shop on the high street; coins drop into the shop tills
    return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.05, easeInOut(span(f, payments, s25))) }}>
      <DaySky id="d7" top="#86CDF6" bottom="#EAF8FF" />
      <Shop x={190} y={1150} s={1.05} name="BAKERY" c="#FFB48E" />
      <Shop x={540} y={1150} s={1.05} name="GROCER" c={MINT2} c2={CREAM} />
      <Shop x={890} y={1150} s={1.05} name="CAFE" c={LILAC} />
      <Plaza y0={1150} c="#EFE3CC" c2="#DCCBAA" />
      {[['fdB', 190], ['parent', 540], ['worker', 890]].map(([w, x], k) => { const at = enter + k * 5, p = fly(f, at, 16, (x as number) + 40, 1280, x as number, 1040, 90); return <g key={k}>
        <Cast who={w as string} pose={act(f, [[payments, 'offer', 'smiling']])} at={P((x as number) - 40, FL, 0.95)} f={f} />
        {p.t > 0 && p.t < 1 && <Coin x={p.x} y={p.y} s={0.6} />}
        <Burst x={x as number} y={1040} t={span(f, at + 16, at + 30)} c={GOLD} r={90} n={8} /></g> })}
      <Grade id="d7-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'tax') {
    // # they finance this spending through taxes: townspeople drop coins into the big TAXES box on the plaza
    return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
      <CivicPlaza id="d8" />
      <TaxBox x={540} y={1440} s={1.1} />
      {[['guest', 240], ['roomie2', 830], ['coder', 960]].map(([w, x], k) => { const at = taxes + k * 6, p = fly(f, at, 14, (x as number) > 540 ? (x as number) - 80 : (x as number) + 80, 1250, 540, 1180, 80); return <g key={k}>
        <Cast who={w as string} pose={act(f, [[s25, 'idle', 'neutral'], [at, 'offer', 'smiling']])} at={P(x as number, FL, 0.95)} f={f} flip={(x as number) > 540} />
        {p.t > 0 && p.t < 1 && <Coin x={p.x} y={p.y} s={0.6} spin={1 - p.t * 1.4} />}</g> })}
      <Cast who="trA" pose={act(f, [[finance, 'present', 'smiling']])} at={P(420, 1300, 0.7)} f={f} />
      <Grade id="d8-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  if (shot === 'bond') {
    // # borrowing: the official hands an investor a BOND; the investor hands back a fat money bag
    const swap = easeInOut(span(f, borrowing, borrowing + 24))
    return <Shot cam={{ x: 540, y: 980, z: 1.04 }}>
      <CivicPlaza id="d9" lit={1} />
      <Cast who="trA" pose={act(f, [[borrowing, 'offer', 'smiling'], [borrowing + 24, 'receive', 'smiling']])} at={P(260, FL, 1.1)} f={f} />
      <Cast who="nwC" pose={act(f, [[borrowing, 'receive', 'smiling'], [borrowing + 24, 'offer', 'smiling']])} at={P(820, FL, 1.1)} f={f} flip />
      <Bond x={lerp(420, 660, swap)} y={lerp(1180, 1150, swap) - Math.sin(swap * Math.PI) * 60} s={0.6} r={-6} />
      <MoneyBag x={lerp(680, 420, swap)} y={1210 - Math.sin(swap * Math.PI) * 80} s={0.9} />
      <Grade id="d9-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  // # and other authorized sources: a city-hall counter — a licence stamped, fees paid in, a permit handed over
  return <Shot cam={{ x: 540, y: 980, z: 1.0 }}>
    <rect x={0} y={0} width={1080} height={1920} fill="#DDEEFF" />
    {[200, 540, 880].map((wx) => <g key={wx}><rect x={wx - 120} y={300} width={240} height={340} rx={120} fill="#CDEEFF" stroke={INK} strokeWidth={7} /><path d={`M${wx} 300 V640 M${wx - 120} 470 H${wx + 120}`} stroke={INK} strokeWidth={5} /></g>)}
    <Plate x={540} y={760} w={360} text="PERMITS & FEES" bg={SKY2} ink="#FFFFFF" size={44} />
    <Counter x={540} y={1160} w={980} c={SKY2} />
    <Cast who="trA" pose={act(f, [[authorized, 'offer', 'smiling']])} at={P(720, 1160, 0.95)} f={f} flip />
    <Cast who="owner" pose={act(f, [[authorized, 'receive', 'smiling']])} at={P(330, FL, 1.05)} f={f} />
    <g transform={`translate(${lerp(620, 480, pop(f, sources, 14))} 1100) rotate(-6)`}><rect x={-80} y={-60} width={160} height={110} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-16} textAnchor="middle" fill={INK} style={BB(32)}>LICENCE</text>
      <circle cx={40} cy={22} r={18} fill={CORAL} opacity={pop(f, authorized + 6, 8)} stroke={INK} strokeWidth={3} /></g>
    <Coin x={820} y={lerp(1000, 1120, pop(f, sources, 12))} s={0.7} />
    <Grade id="d10-g" tint="#EAF4FF" tintO={0.04} vig={0.26} />
  </Shot>
}

export const MCM_D = [
  makePiece('mc-gov', 'Story Short (who creates money): the loan officer cranks the money machine and a barrier slams down; five plinths — rulebook with an inspector, a capital safe of gold bars, a liquidity cash tank, a wobbly risk ladder with red flags, a short loan queue; on the government plaza golden coin streams run out into the town; a bridge rising under a crane; the busy hospital and school; pay envelopes for a nurse, a teacher and a builder; they spend in the high-street shops; townspeople drop coins in a TAXES box; a BOND swapped for an investor\'s money bag; a permits and fees counter',
    { canvas: 'tall', mood: 'light', Component: McGov,
      beats: [...beat('s21', ['', 'course', "can't", 'unlimited']), ...beat('s22', ['', 'regulations', 'capital', 'liquidity', 'risks', 'demand', 'loans']),
        ...beat('s23', ['', 'influence', 'moves', 'economy']), ...beat('s24', ['', 'spend', 'infrastructure', 'public', 'services', 'salaries', 'payments', 'enter']),
        ...beat('s25', ['', 'finance', 'taxes', 'borrowing', 'authorized', 'sources'])],
      scenes: [S('s21', 'machine', ['branch', 'money tank', 'lever', 'barrier', 'officer']),
        S('s22', 'limits', ['gallery lamps', 'plinths', 'rulebook', 'inspector', 'capital safe', 'cash tank', 'ladder', 'red flags', 'loan queue']),
        S('s23', 'plaza', ['government building', 'fountain', 'trees', 'coin streams', 'official']),
        S('s24:infrastructure', 'bridge', ['hills', 'crane', 'bridge', 'river', 'workers', 'coins']),
        S('s24:public', 'services', ['hospital', 'school', 'road', 'trees', 'nurse', 'children', 'parent']),
        S('s24:salaries', 'pay', ['plaza', 'official', 'envelopes', 'nurse', 'teacher', 'builder']),
        S('s24:payments', 'shops', ['bakery', 'grocer', 'cafe', 'coins', 'shoppers']),
        S('s25', 'taxes', ['plaza', 'tax box', 'coins', 'townspeople', 'official']),
        S('s25:borrowing', 'bond', ['plaza', 'bond', 'money bag', 'official', 'investor']),
        S('s25:authorized', 'fees', ['arched windows', 'sign', 'counter', 'licence', 'coin', 'clerk', 'owner'])],
      sfx: [] }),
]
