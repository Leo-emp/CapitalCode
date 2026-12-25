// ============================================================
// "7 Realistic Ways to Earn Passive Income" (2026-12-21) — ENDING, s33–s38.
// Feeling arc: a secret (lean in) → the myth (doing nothing = nothing) → PAYOFF of the hook's open loop: the money machine
// you started at s3 is finished and humming → the wrong question pops like a bubble → the right question becomes a
// blueprint → a sunrise town where all seven ways run at once → warm goodbye on your porch.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam, type At } from '../story/kit'
import {
  INK, GOLD, GOLD_D, GOLD_L, MINT, MINT_D, MINT_L, TEAL, TEAL_D, TEAL_L, PEACH, PEACH_D, CORAL, CREAM, PLUM, NAVY, WOOD, WOOD_D, BB,
  pop, spring, fin, push, wob, arc, Shadow, Label, Coin, Cash, Jar, Phone, Laptop, Calendar, Plant, Picture, Window, Room,
  FloorLamp, Shelf, Rug, Clock, Mug, Sofa, MoneyMachine,
} from './props'
import { beat, S } from './hook'

const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })

// # shot E1: the secret: a warm close-up, you lean in and cup a hand to whisper
const Whisper: React.FC<{ f: number; s33: number; tell: number; next: number }> = ({ f, s33, tell, next }) => {
  const hero = P(540, 2050, 2.3)
  return <Shot cam={push(f, s33, next, 540, 900, 1.0, 1.06)}>
    {/* cosy evening room, softly out of focus: bokeh lamps, bookshelf, window */}
    <rect x={0} y={0} width={1080} height={1920} fill="#5A3A5A" />
    <rect x={0} y={0} width={1080} height={1920} fill="#F49A7A" opacity={0.25} />
    <Window id="e1-w" x={820} y={380} w={300} h={360} kind="dusk" curtain={PLUM} />
    <Shelf x={220} y={520} w={320} /><Shelf x={220} y={760} w={320} />
    {[[140, 260, 70], [420, 200, 50], [640, 300, 90], [960, 760, 60], [100, 980, 80], [760, 140, 40]].map(([bx, by, r], i) => <circle key={i} cx={bx} cy={by} r={r} fill={[GOLD_L, '#FFB0A0', '#FFE0B0'][i % 3]} opacity={0.35} />)}
    <rect x={0} y={0} width={1080} height={1920} fill="#3A2440" opacity={0.25} />
    <Cast who="hero" pose={act(f, [[s33, 'think', 'smug'], [tell, 'explain', 'smiling']])} at={hero} f={f} shadow={false} />
    <Grade id="e1-g" tint="#FF9A70" tintO={0.06} vig={0.5} />
  </Shot>
}

// # shot E2: the myth: you slouch on the sofa doing nothing; the jar beside you stays empty, a cobweb grows on it
const Nothing: React.FC<{ f: number; s34: number; really: number; nothing: number; next: number }> = ({ f, s34, really, nothing, next }) => {
  const hero = P(560, 1430, 1.2)
  const web = fin(f, really, next)
  return <Shot cam={push(f, s34, next, 540, 1020, 1.06, 1.12)}>
    <Room id="e2" wall={['#9A9AB0', '#C8C8D8']} floor={['#8A7A6A', '#6A5C50']} floorY={1250} wains="#8A8AA0">
      <Window id="e2-w" x={820} y={460} w={280} h={320} kind="day" curtain="#8A8AA0" />
      <Clock x={300} y={300} s={0.8} h={3} m={Math.round(fin(f, s34, next) * 240) % 60} />
      <Picture x={300} y={560} w={180} h={130} art="hills" />
    </Room>
    <Sofa x={560} y={1250} w={640} c="#8A9AB0" c2="#6A7A90" />
    <Cast who="hero" pose={act(f, [[s34, 'sit', 'neutral'], [nothing, 'sit', 'worried']])} at={hero} f={f} shadow={false} />
    {/* side table with the EMPTY jar */}
    <g transform="translate(940 1440)"><rect x={-90} y={-150} width={180} height={16} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-8} y={-134} width={16} height={134} fill={WOOD_D} /></g>
    <Jar x={940} y={1290} s={0.6} fill={0} label="$0" />
    {/* a cobweb spun across the jar lid */}
    <g opacity={web} transform="translate(940 1140)">
      {[0, 30, 60, 90, 120, 150].map((a) => <line key={a} x1={0} y1={0} x2={70 * Math.cos((a * Math.PI) / 180)} y2={-70 * Math.sin((a * Math.PI) / 180)} stroke="#FFFFFF" strokeWidth={2} />)}
      {[24, 46, 68].map((r) => <path key={r} d={`M${r} 0 A${r} ${r} 0 0 0 ${-r} 0`} stroke="#FFFFFF" strokeWidth={2} fill="none" />)}
    </g>
    {/* a single fly buzzes out of your empty pocket on "nothing" */}
    {f >= nothing && (() => { const t = clamp01((f - nothing) / 30); return <g transform={`translate(${520 + t * 260} ${1200 - t * 300 + Math.sin(t * 12) * 20})`} opacity={1 - t * 0.5}><ellipse rx={10} ry={8} fill={INK} /><ellipse cx={-6} cy={-10} rx={8} ry={5} fill="#FFFFFF" opacity={0.8} /><ellipse cx={6} cy={-10} rx={8} ry={5} fill="#FFFFFF" opacity={0.8} /></g> })()}
    <Rug x={560} y={1480} rx={400} c="#7A7A90" c2="#9A9AB0" />
    <Grade id="e2-g" tint="#8090B0" tintO={0.08} vig={0.42} />
  </Shot>
}

// # the hook's workshop, re-dressed (same pegboard idea, warm late light)
const Shop: React.FC<{ id: string; kind: 'day' | 'dawn' }> = ({ id, kind }) => (
  <Room id={id} wall={kind === 'dawn' ? ['#F6B890', '#FFE6CC'] : ['#9AC8B8', '#E2F2E8']} floor={['#9A7A60', '#7A5E48']} floorY={1260} stripes={false}>
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92} y={0} width={88} height={1260} fill="#000" opacity={i % 2 ? 0.035 : 0} />)}
    <rect x={60} y={300} width={520} height={360} rx={10} fill="#D8B48A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 14 }, (_, k) => <circle key={`${r}${k}`} cx={86 + k * 36} cy={326 + r * 42} r={4} fill="#8A6A4A" />))}
    <g stroke={INK} strokeWidth={5}><rect x={110} y={350} width={24} height={150} rx={6} fill={CORAL} /><circle cx={300} cy={420} r={50} fill="none" stroke={TEAL} strokeWidth={12} /><rect x={490} y={360} width={50} height={190} rx={10} fill={TEAL} /></g>
    <Window id={`${id}-w`} x={830} y={430} w={300} h={340} kind={kind} city={false} curtain={MINT_D} />
    <line x1={360} y1={0} x2={360} y2={150} stroke={INK} strokeWidth={4} /><path d="M310 150 L410 150 L390 110 L330 110Z" fill={TEAL_D} stroke={INK} strokeWidth={4} />
  </Room>
)

// # shot E3 (PAYOFF): back in the workshop, you tighten the last bolt TODAY and the machine wakes up
const Finish: React.FC<{ f: number; s35: number; building: number; today: number; next: number }> = ({ f, s35, building, today, next }) => {
  const hero = P(280, 1420, 1.25)
  const run = pop(f, today, 10)
  return <Shot cam={push(f, s35, next, 580, 1000, 1.12, 1.18)}>
    <Shop id="e3" kind="day" />
    <Calendar x={830} y={820} s={1.05} page="MON" head="TODAY" />
    <rect x={40} y={1180} width={1000} height={40} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {[80, 980].map((lx) => <rect key={lx} x={lx} y={1220} width={30} height={200} fill={WOOD_D} stroke={INK} strokeWidth={5} />)}
    <MoneyMachine x={640} y={1180} s={0.95} build={lerp(0.9, 1, fin(f, building, today))} run={run} gauge={0.2 + 0.6 * run} />
    {/* sparks of life when it switches on */}
    {run > 0 && run < 1 && [0, 60, 120, 180, 240, 300].map((r) => <rect key={r} x={-4} y={-40 - run * 80} width={8} height={30} fill={GOLD} transform={`translate(640 760) rotate(${r})`} />)}
    <Cast who="hero" pose={act(f, [[s35, 'present', 'smiling'], [building, 'signA', 'smiling'], [today, 'taDa', 'smug']])} at={hero} f={f} />
    <Grade id="e3-g" tint="#FFE0A0" tintO={0.05} vig={0.32} />
  </Shot>
}

// # shot E4: a sunny garden: the finished machine hums and fills a neat row of jars, day after day
const Humming: React.FC<{ f: number; that: number; making: number; tomorrow: number; next: number }> = ({ f, that, making, tomorrow, next }) => {
  const hero = P(880, 1440, 1.1)
  const drops = Array.from({ length: 8 }, (_, k) => that + 4 + k * 7).filter((a) => a < next - 12)
  const jarX = [560, 690, 820]
  const jarFill = (j: number) => drops.filter((a, k) => k % 3 === j && f >= a + 10).length * 0.3
  return <Shot cam={push(f, that, next, 540, 1000, 1.04, 1.1)}>
    <defs><linearGradient id="e4-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC8F0" /><stop offset="1" stopColor="#E0F6FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1200} fill="url(#e4-sky)" />
    <circle cx={880} cy={220} r={90} fill="#FFF2A0" />
    <Rays id="e4-r" x={880} y={220} angle={-30} len={1400} n={4} color="#FFF6C8" o={0.18} />
    <path d="M0 1000 Q270 900 540 980 T1080 960 V1200 H0Z" fill="#8CC79A" />
    {/* the back of your house + picket fence + flowers */}
    <rect x={40} y={560} width={360} height={560} fill={PEACH} stroke={INK} strokeWidth={6} /><path d="M10 570 L220 400 L430 570Z" fill={CORAL} stroke={INK} strokeWidth={6} />
    <rect x={120} y={680} width={200} height={160} rx={6} fill="#FFE9A8" stroke={INK} strokeWidth={5} /><path d="M220 680 V840 M120 760 H320" stroke={INK} strokeWidth={4} />
    <rect x={0} y={1180} width={1080} height={740} fill="#7FBF8E" />
    {Array.from({ length: 16 }, (_, i) => <g key={i}><rect x={i * 70 + 10} y={1080} width={40} height={130} fill={CREAM} stroke={INK} strokeWidth={4} /><path d={`M${i * 70 + 10} 1080 l20 -26 l20 26`} fill={CREAM} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={0} y={1120} width={1080} height={14} fill={CREAM} stroke={INK} strokeWidth={3} />
    {[[80, 1250], [1000, 1260]].map(([bx, by], i) => <g key={i} transform={`translate(${bx} ${by})`}><ellipse rx={80} ry={40} fill={MINT_D} stroke={INK} strokeWidth={4} />{[-36, 0, 36].map((dx) => <circle key={dx} cx={dx} cy={-26} r={13} fill={[CORAL, GOLD, '#E27FB0'][i + 1] ?? CORAL} stroke={INK} strokeWidth={3} />)}</g>)}
    <Calendar x={540} y={640} s={0.9} page={f >= tomorrow ? 'TUE' : 'MON'} head={f >= tomorrow ? 'TOMORROW' : 'TODAY'} prev="MON" flip={pop(f, tomorrow, 10)} headC={MINT_D} />
    {/* machine on a stone slab + the row of three jars */}
    <rect x={120} y={1380} width={820} height={30} rx={10} fill="#C8C0B8" stroke={INK} strokeWidth={5} />
    <MoneyMachine x={300} y={1380} s={0.85} build={1} run={1} gauge={0.85} crank={fin(f, that, next) * 4} />
    {jarX.map((x, j) => <Jar key={j} x={x} y={1380} s={0.6} fill={0.2 + jarFill(j)} />)}
    {drops.map((a, k) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Coin key={k} {...arc({ x: 300, y: 1270 }, { x: jarX[k % 3], y: 1270 }, t, 110)} s={0.65} spin={t * 6} /> : null })}
    <Cast who="hero" pose={act(f, [[that, 'thumbsUp', 'smiling'], [making, 'relax', 'smug']])} at={hero} f={f} flip />
    <Grade id="e4-g" tint="#FFE8B0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot E5: the wrong question: you sit on your bed dreaming of a mansion + yacht; on "working" the bubble POPS
const Dream: React.FC<{ f: number; s36: number; how: number; rich: number; working: number; next: number }> = ({ f, s36, how, rich, working, next }) => {
  const hero = P(380, 1450, 1.2)
  const grow = pop(f, how, 10), popT = clamp01((f - working) / 8)
  return <Shot cam={push(f, s36, next, 540, 960, 1.02, 1.07)}>
    <Room id="e5" wall={['#3A3A70', '#5A5A9A']} floor={['#5A4A6A', '#44384E']} floorY={1260} wains="#34346A">
      <Window id="e5-w" x={850} y={1000} w={220} h={240} kind="night" curtain={PLUM} />
    </Room>
    {/* the bed */}
    <rect x={60} y={1080} width={640} height={60} rx={20} fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={40} y={1130} width={680} height={140} rx={16} fill={TEAL} stroke={INK} strokeWidth={6} />
    <rect x={30} y={900} width={60} height={420} rx={14} fill={WOOD_D} stroke={INK} strokeWidth={6} />
    <rect x={80} y={1010} width={180} height={80} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <FloorLamp x={960} y={1270} s={0.9} />
    <Cast who="hero" pose={act(f, [[s36, 'sit', 'thinking'], [rich, 'sit', 'smug'], [working, 'sit', 'shocked']])} at={hero} f={f} shadow={false} />
    {/* thought bubble trail + big bubble with the dream */}
    {popT < 1 && <g opacity={1 - popT} transform={`translate(600 560) scale(${grow * (1 + popT * 0.4)})`}>
      {[[-180, 300, 20], [-130, 240, 30], [-60, 170, 42]].map(([bx, by, r], i) => <circle key={i} cx={bx} cy={by} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={5} />)}
      <ellipse cx={60} cy={-60} rx={380} ry={250} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <clipPath id="e5-clip"><ellipse cx={60} cy={-60} rx={360} ry={232} /></clipPath>
      <g clipPath="url(#e5-clip)">
        <rect x={-320} y={-300} width={760} height={260} fill="#BFE6F6" /><rect x={-320} y={-40} width={760} height={240} fill="#7FBF8E" />
        {/* mansion */}
        <rect x={-200} y={-200} width={300} height={180} fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M-220 -196 L-50 -280 L120 -196Z" fill={GOLD} stroke={INK} strokeWidth={5} />
        {[-160, -100, 0, 60].map((wx) => <rect key={wx} x={wx} y={-160} width={36} height={50} fill="#FFE9A8" stroke={INK} strokeWidth={3} />)}
        {[-180, -120, 20, 80].map((cx) => <rect key={cx} x={cx} y={-90} width={14} height={70} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
        {/* yacht on blue */}
        <rect x={120} y={-50} width={320} height={90} fill="#4A9AC0" />
        <path d="M170 -20 L380 -20 L350 20 L190 20Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={220} y={-60} width={110} height={40} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        {/* sports car */}
        <g transform="translate(-60 110)"><path d="M-110 0 L-80 -40 L40 -40 L90 0 L120 10 L120 30 L-120 30 L-120 10Z" fill={CORAL} stroke={INK} strokeWidth={5} />{[-70, 70].map((wx) => <circle key={wx} cx={wx} cy={30} r={20} fill="#2A2A36" stroke={INK} strokeWidth={4} />)}</g>
      </g>
    </g>}
    {/* POP! burst */}
    {popT > 0 && popT < 1 && <g transform="translate(660 500)" opacity={1 - popT}>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-6} y={-220 - popT * 140} width={12} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} transform={`rotate(${i * 36})`} />)}<text y={30} textAnchor="middle" fill={CORAL} stroke={INK} strokeWidth={4} style={BB(160)}>POP!</text></g>}
    <Grade id="e5-g" tint="#7A7AFF" tintO={0.05} vig={0.42} />
  </Shot>
}

// # shot E6: the right question: a sunny drafting table, you draw the money machine's blueprint line by line
const Blueprint: React.FC<{ f: number; s37: number; build: number; next: number }> = ({ f, s37, build, next }) => {
  const hero = P(260, 1440, 1.2)
  const d = fin(f, s37, next)
  const L = (k: number) => clamp01(d * 5 - k)     // # each part's line draws in turn
  const dash = (len: number, k: number) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - L(k)) })
  return <Shot cam={push(f, s37, next, 580, 1000, 1.06, 1.12)}>
    <Room id="e6" wall={['#FFE0B0', '#FFF4E0']} floor={['#C49470', '#A87652']} floorY={1280} stripes={false}>
      <Window id="e6-w" x={300} y={450} w={380} h={420} kind="day" curtain={GOLD_D} />
      <Shelf x={830} y={420} w={300} />
      <Picture x={830} y={640} w={180} h={140} art="sun" />
    </Room>
    <Rays id="e6-r" x={300} y={300} angle={-28} len={1500} n={4} color="#FFF4C8" o={0.22} />
    <Plant x={60} y={1290} s={1.1} />
    {/* drafting table tilted toward us */}
    <g transform="translate(680 1060)">
      <path d="M-120 60 L-160 380 M120 60 L160 380" stroke={WOOD_D} strokeWidth={18} strokeLinecap="round" />
      <path d="M-300 -260 L300 -300 L330 60 L-330 60Z" fill="#2E5A9A" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-290 + i * 6} ${-200 + i * 50} L${300 + i * 5} ${-240 + i * 50}`} stroke="#5A8AC8" strokeWidth={2} />)}
      {/* the blueprint machine (white lines) */}
      <g stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round">
        <rect x={-140} y={-10} width={280} height={40} style={dash(640, 0)} />
        <rect x={-110} y={-200} width={220} height={190} rx={14} style={dash(800, 1)} />
        <circle cx={-50} cy={-140} r={34} style={dash(220, 2)} />
        <circle cx={140} cy={-120} r={30} style={dash(200, 3)} />
        <path d="M-70 -200 Q-70 -300 0 -300 Q70 -300 70 -200" style={dash(320, 4)} />
      </g>
      <g opacity={L(4)}><text x={180} y={-230} fill="#FFFFFF" style={BB(36)}>V1</text></g>
    </g>
    <Cast who="hero" pose={act(f, [[s37, 'think', 'thinking'], [build, 'point', 'smiling']])} at={hero} f={f} />
    <Mug x={1000} y={1270} s={0.9} c={TEAL} /><Steam f={f} at={s37} x={1000} y={1190} s={0.7} />
    <Grade id="e6-g" tint="#FFE0A0" tintO={0.05} vig={0.28} />
  </Shot>
}

// # shot E7: the future: a sunrise town where all seven ways run at once, each sending a coin to your big jar
const Future: React.FC<{ f: number; pay: number; future: number; next: number }> = ({ f, pay, future, next }) => {
  const spots = [[140, 900], [330, 780], [540, 700], [750, 780], [940, 900], [240, 1130], [840, 1130]]
  const sends = spots.map((_, i) => pay + 2 + i * 3)
  const landed = sends.filter((a) => f >= a + 12).length
  return <Shot cam={push(f, pay, next, 540, 960, 1.0, 1.05)}>
    <defs><linearGradient id="e7-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6A27A" /><stop offset="0.6" stopColor="#FFD8A0" /><stop offset="1" stopColor="#FFF0D0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#e7-sky)" />
    <circle cx={540} cy={560} r={200} fill="#FFF0A0" opacity={0.9} />
    <Rays id="e7-r" x={540} y={560} angle={0} len={1500} n={8} color="#FFF6D0" o={0.18} />
    <path d="M0 1000 Q270 880 540 960 T1080 940 V1920 H0Z" fill="#8CC79A" />
    <path d="M0 1250 Q540 1150 1080 1250 V1920 H0Z" fill="#7FBF8E" />
    <path d="M440 1920 Q520 1500 540 1300 Q560 1500 640 1920Z" fill="#E8D6B0" />
    {/* the seven little landmarks (one per way) */}
    {spots.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${0.9 * clamp01(spring(f, pay - 6 + i * 2, 10))})`}>
      <Shadow x={0} y={4} rx={80} />
      {i === 0 && <><rect x={-50} y={-220} width={100} height={220} fill={TEAL_L} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-190} r={18} fill={CREAM} stroke={INK} strokeWidth={3} /></>}
      {i === 1 && <><path d="M-80 -120 L0 -170 L80 -120Z" fill="#C8CCD8" stroke={INK} strokeWidth={5} /><rect x={-80} y={-120} width={160} height={120} fill="#DADDE6" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-60} r={34} fill="#9AA2B4" stroke={INK} strokeWidth={4} /></>}
      {i === 2 && <><rect x={-80} y={-120} width={160} height={120} fill="#FFE6C4" stroke={INK} strokeWidth={5} /><path d="M-96 -116 L0 -190 L96 -116Z" fill={CORAL} stroke={INK} strokeWidth={5} /><rect x={-18} y={-60} width={36} height={60} fill={TEAL} stroke={INK} strokeWidth={3} /></>}
      {i === 3 && <><rect x={-70} y={-130} width={140} height={130} fill="#7A6AC8" stroke={INK} strokeWidth={5} /><rect x={-40} y={-110} width={80} height={60} rx={4} fill={CORAL} stroke={INK} strokeWidth={3} /></>}
      {i === 4 && <><rect x={-70} y={-130} width={140} height={130} fill={MINT_D} stroke={INK} strokeWidth={5} /><rect x={-44} y={-110} width={88} height={60} rx={18} fill={CORAL} stroke={INK} strokeWidth={3} /><path d="M-10 -96 L16 -80 L-10 -64Z" fill="#FFF" /></>}
      {i === 5 && <><rect x={-70} y={-130} width={140} height={130} fill="#E27FB0" stroke={INK} strokeWidth={5} /><path d="M-40 -60 Q-40 -110 0 -110 Q40 -110 40 -60" fill="none" stroke={INK} strokeWidth={10} /></>}
      {i === 6 && <><rect x={-90} y={-130} width={180} height={130} fill={NAVY} stroke={INK} strokeWidth={5} /><rect x={-90} y={-150} width={180} height={30} fill={CORAL} stroke={INK} strokeWidth={4} /><rect x={-60} y={-100} width={120} height={60} fill="#FFE9A8" stroke={INK} strokeWidth={3} /></>}
      <g transform="translate(0 30)"><circle r={24} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={INK} style={BB(32)}>{i + 1}</text></g>
    </g>)}
    {/* your big jar in the middle foreground, every way sends a coin */}
    <Jar x={540} y={1420} s={1.1} fill={0.15 + landed * 0.12} label="YOU" />
    {sends.map((a, i) => { const t = clamp01((f - a) / 12); return t > 0 && t < 1 ? <Coin key={i} {...arc({ x: spots[i][0], y: spots[i][1] - 120 }, { x: 540, y: 1180 }, t, 200)} s={0.9} spin={t * 6} /> : null })}
    <Label x={540} y={260} text="THE FUTURE" bg={GOLD} o={pop(f, future, 6)} s={0.95 * clamp01(spring(f, future, 10))} />
    <Grade id="e7-g" tint="#FFC890" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot E8 (CTA): your porch at dusk, string lights numbered 1–7, the machine humming; you wave goodbye
const Porch: React.FC<{ f: number; s38: number; more: number; lessons: number; sense: number; next: number }> = ({ f, s38, more, lessons, sense, next }) => {
  const hero = P(560, 1440, 1.25)
  return <Shot cam={push(f, s38, next, 540, 1000, 1.06, 1.1)}>
    <defs><linearGradient id="e8-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A4A98" /><stop offset="0.6" stopColor="#F49A7A" /><stop offset="1" stopColor="#FFD9A0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1300} fill="url(#e8-sky)" />
    {/* house wall at the back of the porch */}
    <rect x={0} y={420} width={1080} height={880} fill={PEACH} />
    {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M0 ${440 + i * 50} H1080`} stroke={PEACH_D} strokeWidth={4} opacity={0.5} />)}
    <rect x={0} y={380} width={1080} height={50} fill={CORAL} stroke={INK} strokeWidth={6} />
    <Window id="e8-w" x={220} y={760} w={260} h={300} kind="night" city={false} curtain={TEAL} />
    <rect x={720} y={620} width={220} height={680} rx={8} fill={TEAL} stroke={INK} strokeWidth={6} /><circle cx={900} cy={980} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
    {/* string lights with seven numbered bulbs (callback to the seven doors) */}
    <path d="M0 470 Q540 600 1080 470" stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({ length: 7 }, (_, i) => { const x = 110 + i * 143, y = 470 + Math.sin((x / 1080) * Math.PI) * 125; const on = pop(f, s38 + i * 3, 6); return <g key={i}><circle cx={x} cy={y + 30} r={30} fill={on > 0.5 ? GOLD_L : '#C8A880'} stroke={INK} strokeWidth={4} />{on > 0 && <circle cx={x} cy={y + 30} r={60} fill={GOLD_L} opacity={0.3 * on} />}<text x={x} y={y + 42} textAnchor="middle" fill={INK} style={BB(34)}>{i + 1}</text></g> })}
    {/* porch floor + rail */}
    <rect x={0} y={1290} width={1080} height={630} fill="#B88A6A" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${1320 + i * 90} H1080`} stroke={WOOD_D} strokeWidth={4} opacity={0.5} />)}
    <rect x={0} y={1280} width={1080} height={22} fill={CREAM} stroke={INK} strokeWidth={4} />
    <MoneyMachine x={210} y={1420} s={0.62} build={1} run={1} gauge={0.9} crank={fin(f, s38, next) * 3} />
    <Jar x={380} y={1420} s={0.5} fill={0.9} />
    <Plant x={1000} y={1420} s={1.2} pot={TEAL} />
    {/* on "lessons" a little open book of money lessons glows on the porch bench */}
    <g transform={`translate(820 1400) scale(${clamp01(spring(f, lessons, 10))})`} opacity={pop(f, lessons, 6)}><rect x={-120} y={-20} width={240} height={30} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} /><path d="M0 -30 L-110 -60 L-110 -150 L0 -120Z" fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M0 -30 L110 -60 L110 -150 L0 -120Z" fill={CREAM} stroke={INK} strokeWidth={5} /><Coin x={-55} y={-95} s={0.8} /><ellipse cx={0} cy={-100} rx={160} ry={90} fill={GOLD_L} opacity={0.3} /></g>
    <Cast who="hero" pose={act(f, [[s38, 'waveA', 'smiling', 'waveB', 14], [more, 'waveA', 'smiling', 'waveB', 14], [lessons, 'thumbsUp', 'smiling'], [sense, 'waveA', 'smiling', 'waveB', 14]])} at={hero} f={f} />
    <Grade id="e8-g" tint="#FF9A70" tintO={0.05} vig={0.36} />
  </Shot>
}

const PiEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s33 = c('s33'), tell = c('s33:tell')
  const s34 = c('s34'), really = c('s34:really'), nothing = c('s34:nothing')
  const s35 = c('s35'), building = c('s35:building'), today = c('s35:today'), that = c('s35:that'), making = c('s35:making'), tomorrow = c('s35:tomorrow')
  const s36 = c('s36'), how = c('s36:how'), rich = c('s36:rich'), working = c('s36:working')
  const s37 = c('s37'), build = c('s37:build'), pay = c('s37:pay'), future = c('s37:future')
  const s38 = c('s38'), more = c('s38:more'), lessons = c('s38:lessons'), sense = c('s38:sense'), end = s38 + 120
  const shot = cut(f, [[s33, 'whisper'], [s34, 'nothing'], [s35, 'finish'], [that, 'hum'], [s36, 'dream'], [s37, 'blue'], [pay, 'future'], [s38, 'porch']] as [number, string][])
  if (shot === 'whisper') return <Whisper f={f} s33={s33} tell={tell} next={s34} />
  if (shot === 'nothing') return <Nothing f={f} s34={s34} really={really} nothing={nothing} next={s35} />
  if (shot === 'finish') return <Finish f={f} s35={s35} building={building} today={today} next={that} />
  if (shot === 'hum') return <Humming f={f} that={that} making={making} tomorrow={tomorrow} next={s36} />
  if (shot === 'dream') return <Dream f={f} s36={s36} how={how} rich={rich} working={working} next={s37} />
  if (shot === 'blue') return <Blueprint f={f} s37={s37} build={build} next={pay} />
  if (shot === 'future') return <Future f={f} pay={pay} future={future} next={s38} />
  return <Porch f={f} s38={s38} more={more} lessons={lessons} sense={sense} next={end} />
}

export const PI_END = [
  makePiece('pi-end', 'Ending: a warm close-up as you lean in to whisper a secret; you slouch on a grey sofa doing nothing beside an empty $0 jar that grows a cobweb; PAYOFF back in the workshop you tighten the last bolt TODAY and the money machine wakes up; in a sunny garden it hums and fills a neat row of jars as TODAY flips to TOMORROW; on your bed a dream bubble of a mansion, yacht and sports car POPS on "working"; at a sunny drafting table you draw the machine blueprint line by line; a sunrise town where all seven ways send a coin into your YOU jar; your porch at dusk with seven numbered string lights, the machine humming, you wave goodbye',
    { canvas: 'tall', mood: 'light', Component: PiEnd,
      beats: [...beat('s33', ['', 'tell']), ...beat('s34', ['', 'really', 'nothing']), ...beat('s35', ['', 'building', 'today', 'that', 'making', 'tomorrow']), ...beat('s36', ['', 'how', 'rich', 'working']), ...beat('s37', ['', 'build', 'pay', 'future']), ...beat('s38', ['', 'more', 'lessons', 'sense'])],
      scenes: [
        S('s33', 'whisper close up', ['hero close up', 'bokeh lamps', 'bookshelf', 'dusk window']),
        S('s34', 'grey sofa nothing', ['sofa', 'empty jar', 'cobweb', 'fly', 'clock', 'rug']),
        S('s35', 'workshop payoff', ['money machine', 'workbench', 'pegboard', 'calendar today', 'sparks']),
        S('s35:that', 'garden machine jars', ['money machine', 'three jars', 'picket fence', 'house', 'calendar']),
        S('s36', 'dream bubble bed', ['bed', 'thought bubble', 'mansion', 'yacht', 'sports car']),
        S('s37', 'blueprint table', ['drafting table', 'blueprint', 'sunny window', 'shelf', 'mug']),
        S('s37:pay', 'sunrise town seven ways', ['seven landmarks', 'big jar', 'sunrise', 'hills', 'path']),
        S('s38', 'dusk porch goodbye', ['porch', 'string lights', 'money machine', 'front door', 'plant']),
      ], sfx: [] }),
]
