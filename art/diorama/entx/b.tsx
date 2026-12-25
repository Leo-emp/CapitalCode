// ============================================================
// "How to Become an Entrepreneur": the STEP CARD (shared by all eight steps) + STEP ONE + STEP TWO.
// Step card: a close-up of the hill; you jump onto the step's big stone, it lights gold on the number word,
// a STEP pill pops. Step one: the painful problem is tangled charger cables (a grumpy knot), you log a week of
// annoyances, ask two friends at the café, then the whole town turns out to have the same knot and coins fly into
// a jar; the IDEA box in the garage opens into a golden billion-dollar light bulb. Step two: you build in the
// workshop, interview a customer at the café, and the solution piece is shaped to fit the problem hole exactly.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, handOf, type At, type Key } from '../story/kit'
import { INK, PAPER, GOLD, GOLD2, RED, GREEN, CORAL, BLUE, PLUM, MOSS, SLATEL, TUNG, pop, spring, tw, fly, Sparkles, Notebook, Glow, BB, Shadow, rnd } from './kit'
import { FL, Garage, DawnView, Workbench, PATH } from './sets'
import { HillClose, HomeNight, Cafe, CafeTable, Town, GarageDay, BigBench } from './sets2'
import { CableKnot, NeatCoil, TheBox, Coin, Jar, Bubble, Tiny, StepPill, Laptop, BOXT, BOXT2, BOXTL } from './props'

export const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
export const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
// # which sub-scene: index of the last start frame <= f
export const phase = (f: number, starts: number[]) => { let i = 0; for (let k = 0; k < starts.length; k++) if (f >= starts[k]) i = k; return i }
const NUM = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT']

// ============================================================ STEP CARD (hill close-up, used by every step)
export const StepCard: React.FC<{ f: number; n: number; a: number; num: number; day: number; id: string; children?: React.ReactNode }> = ({ f, n, a, num, day, id, children }) => {
  const j = fly(f, a, 14, 180, FL + 40, 520, 1440 - 52, 220)
  const landed = f >= a + 14
  const pose = act(f, [[a - 30, 'runA', 'smiling'], [a, 'jump', 'smiling'], [a + 14, 'relief', 'smiling'], [num, 'taDa', 'smiling'], [num + 18, 'pointUp', 'smiling']])
  const z = lerp(1, 1.035, clamp01((f - a) / 80))
  return <Shot cam={{ x: 540, y: 960, z }}>
    <HillClose id={id} t={f} n={n} lit={pop(f, num, 6)} day={day} />
    <Cast who="hero" pose={pose} at={P(landed ? 520 : j.x, landed ? 1440 - 52 : j.y, 1.15)} f={f} />
    <StepPill x={540} y={330} text={`STEP ${NUM[n]}`} k={spring(f, num, 10)} />
    <Sparkles x={380} y={1300} w={360} h={140} t={f} n={7} c={GOLD} o={pop(f, num, 6) * (1 - pop(f, num + 30, 12))} seed={n} />
    {children}
    <Grade id={`${id}-g`} tint="#FFB86B" tintO={0.05} vig={0.3} />
  </Shot>
}

// ---------------------------------------------------------------- annoyance icons for the notebook page
const Icon: React.FC<{ kind: number; x: number; y: number; s: number; t: number }> = ({ kind, x, y, s, t }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
  {kind === 0 && <CableKnot x={0} y={-6} s={0.42} t={t} />}
  {kind === 1 && <g>{[0, 1, 2].map((k) => <path key={k} d={`M${-20 - k * 14} ${-k * 12} A${24 + k * 16} ${24 + k * 16} 0 0 1 ${20 + k * 14} ${-k * 12}`} stroke={k === 0 ? INK : '#B9C2CF'} strokeWidth={8} fill="none" strokeLinecap="round" />)}<circle cx={0} cy={14} r={8} fill={INK} /><path d="M-40 40 q14 -24 30 -6 q10 -16 20 0 h14" stroke={GREEN} strokeWidth={6} fill="none" /></g>}
  {kind === 2 && <g>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${-36 + k * 24} 10)`}><circle cx={0} cy={-28} r={9} fill={[CORAL, BLUE, GOLD, PLUM][k]} stroke={INK} strokeWidth={3} /><rect x={-8} y={-18} width={16} height={34} rx={6} fill={[CORAL, BLUE, GOLD, PLUM][k]} stroke={INK} strokeWidth={3} /></g>)}</g>}
  {kind === 3 && <g><circle cx={-14} cy={-6} r={18} fill="none" stroke={GOLD2} strokeWidth={8} /><path d="M2 -2 H40 M28 -2 V12 M38 -2 V8" stroke={GOLD2} strokeWidth={8} strokeLinecap="round" /><text x={20} y={-22} fill={RED} style={BB(40, 0)}>?</text></g>}
</g>

// ============================================================ STEP ONE (s2 – s5)
const EnStep1: React.FC<PieceProps> = ({ f, c }) => {
  const s2 = c('s2'), one = c('s2:one'), find = c('s2:find'), painful = c('s2:painful'), problem = c('s2:problem')
  const s3 = c('s3'), week = c('s3:week'), write = c('s3:write'), every = c('s3:everything'), annoys = c('s3:annoys'), then = c('s3:then'), ask = c('s3:ask'), people = c('s3:people'), annoys2 = c('s3:annoys#2'), too = c('s3:too')
  const s4 = c('s4'), bothers = c('s4:bothers'), thousands = c('s4:thousands'), feel = c('s4:feel'), and = c('s4:and'), pay = c('s4:pay'), solve = c('s4:solve')
  const s5 = c('s5'), your = c('s5:your'), idea = c('s5:idea')
  const ph = phase(f, [s2, find, s3, then, s4, thousands, and, s5])

  if (ph === 0) return <StepCard f={f} n={1} a={s2} num={one} day={0.15} id="s1c" />

  if (ph === 1) {
    // # the painful problem: you at your desk at night, a grumpy cable knot wraps round your hands, phone at 1%
    const pose = act(f, [[find, 'reachDown', 'thinking'], [painful, 'shock', 'worried'], [problem, 'despair', 'worried']])
    const hero = P(360, FL, 1.25)
    const k = spring(f, painful, 10)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.04, clamp01((f - find) / 40)) }}>
      <HomeNight id="pp" t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <CableKnot x={640} y={1080} s={1.15 * k} t={f} mood="angry" o={k > 0 ? 1 : 0} />
      {/* phone on the desk with an almost empty battery */}
      <g transform={`translate(820 1150) rotate(${Math.sin((f - problem) / 3) * 2 * pop(f, problem, 4)})`}>
        <rect x={-50} y={-110} width={100} height={110} rx={14} fill="#22202E" stroke={INK} strokeWidth={5} />
        <rect x={-40} y={-100} width={80} height={90} rx={8} fill="#2A2F3A" />
        <rect x={-24} y={-70} width={44} height={22} rx={4} fill="none" stroke="#FFFFFF" strokeWidth={4} /><rect x={20} y={-64} width={6} height={10} fill="#FFFFFF" />
        <rect x={-20} y={-66} width={6} height={14} fill={RED} opacity={0.5 + 0.5 * Math.sin((f - find) / 3)} />
      </g>
      {/* pain stars */}
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${520 + i * 70} ${700 + (i % 2) * 40}) scale(${pop(f, problem + i * 2, 6)}) rotate(${(f - problem) * 4 + i * 40})`} d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6Z" fill={GOLD} stroke={INK} strokeWidth={3} />)}
      <Grade id="pp-g" tint="#6B8CFF" tintO={0.06} vig={0.4} />
    </Shot>
  }

  if (ph === 2) {
    // # one week of notes: a 7-day calendar crosses off, the notebook page fills with annoyance icons
    const days = clamp01((f - week) / Math.max(1, every - week)) * 7
    const icons = [write + 4, every, every + 8, annoys]
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <HomeNight id="nb" t={f} />
      {/* wall calendar: Mon..Sun, crossed one by one */}
      <g transform="translate(260 300)">
        <rect x={-200} y={-90} width={400} height={180} rx={10} fill={PAPER} stroke={INK} strokeWidth={6} />
        <rect x={-200} y={-90} width={400} height={44} rx={10} fill={RED} stroke={INK} strokeWidth={6} />
        <text x={0} y={-56} textAnchor="middle" fill="#FFFFFF" style={BB(34, 6)}>ONE WEEK</text>
        {Array.from({ length: 7 }, (_, d) => <g key={d}>
          <rect x={-184 + d * 53} y={-30} width={46} height={100} rx={5} fill={d < days ? '#FFE8E0' : '#FFFFFF'} stroke={INK} strokeWidth={3} />
          <text x={-161 + d * 53} y={2} textAnchor="middle" fill={INK} style={BB(26, 0)}>{'MTWTFSS'[d]}</text>
          {d < days && <path d={`M${-176 + d * 53} 10 L${-146 + d * 53} 56 M${-146 + d * 53} 10 L${-176 + d * 53} 56`} stroke={RED} strokeWidth={6} strokeLinecap="round" />}
        </g>)}
      </g>
      {/* big notebook on the desk, page of annoyances */}
      <g transform="translate(540 1110)">
        <rect x={-380} y={-280} width={760} height={330} rx={16} fill="#000" opacity={0.2} transform="translate(12 14)" />
        <rect x={-380} y={-280} width={760} height={330} rx={16} fill="#1E8C52" stroke={INK} strokeWidth={7} />
        <rect x={-362} y={-264} width={350} height={298} rx={6} fill={PAPER} />
        <rect x={12} y={-264} width={350} height={298} rx={6} fill={PAPER} />
        <path d="M0 -270 V40" stroke={INK} strokeWidth={6} />
        <text x={-187} y={-214} textAnchor="middle" fill={INK} style={BB(40, 4)}>WHAT ANNOYS ME</text>
        {[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M-340 ${-170 + r * 36} H-30 M30 ${-170 + r * 36} H340`} stroke="#C9E0F2" strokeWidth={3} />)}
      </g>
      {icons.map((a, i) => <Icon key={i} kind={i} x={[310, 450, 690, 830][i]} y={[960, 1050, 960, 1050][i]} s={0.85 * spring(f, a, 10)} t={f} />)}
      {/* your hand writing with a pen */}
      {(() => { const px = lerp(260, 860, ((f - write) % 40) / 40), py = 1040 + Math.sin((f - write) / 2) * 6; return f >= write ? <g transform={`translate(${px} ${py}) rotate(30)`}><rect x={-10} y={-130} width={20} height={140} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M-10 10 L0 34 L10 10Z" fill={INK} /></g> : null })()}
      <Grade id="nb-g" tint="#FFB86B" tintO={0.06} vig={0.38} />
    </Shot>
  }

  if (ph === 3) {
    // # at the café you show the list to two friends; both point at the cable knot: "me too!"
    const hero = P(250, FL, 1.12), fA = P(720, FL, 1.08), fB = P(900, FL, 1.02)
    const pose = act(f, [[then, 'idle', 'smiling'], [ask, 'present', 'smiling'], [annoys2, 'talk', 'smiling']])
    const pA = act(f, [[then, 'idle', 'neutral'], [annoys2, 'nodA', 'thinking', 'nodB', 8], [too, 'point', 'shocked']])
    const pB = act(f, [[then, 'idle', 'neutral'], [annoys2 + 4, 'nodA', 'thinking', 'nodB', 8], [too + 3, 'thumbsUp', 'smiling']])
    const nb = handOf(pose, hero)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Cafe id="cf" t={f} />
      <Cast who="roomie" pose={pA} at={fA} f={f} flip />
      <Cast who="guest" pose={pB} at={fB} f={f} flip />
      <CafeTable x={560} top={1210} t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Notebook x={nb.x + 60} y={nb.y - 30} s={0.6 * pop(f, ask, 6)} r={-8} ticks={0} o={pop(f, ask, 6)} />
      <Bubble x={700} y={560} w={230} h={190} k={spring(f, too, 10)} tail="left"><CableKnot x={0} y={0} s={0.45} t={f} /></Bubble>
      <Bubble x={930} y={440} w={180} h={150} k={spring(f, too + 4, 10)} tail="left"><text y={22} textAnchor="middle" fill={RED} style={BB(80, 0)}>!</text></Bubble>
      <Grade id="cf-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
    </Shot>
  }

  if (ph === 4) {
    // # it bothers them too: both friends wrestle their own knots
    const pA = act(f, [[s4, 'carryHeavy', 'angry'], [bothers, 'despair', 'worried']])
    const pB = act(f, [[s4, 'shock', 'worried'], [bothers + 6, 'facepalm', 'worried']])
    return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.05, clamp01((f - s4) / 40)) }}>
      <Cafe id="cf2" t={f} />
      <Cast who="roomie" pose={pA} at={P(300, FL, 1.2)} f={f} />
      <Cast who="guest" pose={pB} at={P(780, FL, 1.16)} f={f} flip />
      <CableKnot x={420} y={1000} s={0.9 * spring(f, s4 + 2, 10)} t={f} mood="angry" />
      <CableKnot x={660} y={960} s={0.85 * spring(f, bothers, 10)} t={f + 20} mood="sad" />
      <Grade id="cf2-g" tint="#FFB86B" tintO={0.05} vig={0.32} />
    </Shot>
  }

  if (ph === 5 || ph === 6) {
    // # thousands probably feel it: the whole town pops out holding knots; then coins fly into a big jar
    const crowdAt = (k: number) => thousands + Math.floor(rnd(k, 71) * Math.max(10, feel - thousands))
    const spots = Array.from({ length: 42 }, (_, k) => ({ x: 60 + (k % 14) * 70 + (Math.floor(k / 14) % 2) * 35, y: 1400 + Math.floor(k / 14) * 0 - (Math.floor(k / 14)) * 0, row: Math.floor(k / 14) }))
    const coinsN = 14
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Town id="tw" t={f} />
      {/* people in windows + on the street */}
      {spots.map((p, k) => { const y = [1420, 1560, 1700][p.row], s = [0.9, 1.05, 1.2][p.row]; return <Tiny key={k} x={p.x} y={y} s={s * pop(f, crowdAt(k), 6)} c={[CORAL, BLUE, GOLD, PLUM, GREEN, '#E8A0B4'][k % 6]} skin={['#8A5A3C', '#F2C9A0', '#5A3A2A', '#C98B5E'][k % 4]} t={f} k={k} hold={ph === 6 && f > and + (k % 7) * 2 ? 'coin' : 'knot'} o={pop(f, crowdAt(k), 6)} /> })}
      {/* red ! over heads on "feel" */}
      {ph === 5 && spots.filter((_, k) => k % 5 === 0).map((p, k) => <text key={k} x={p.x} y={[1300, 1440, 1570][p.row]} textAnchor="middle" fill={RED} stroke={INK} strokeWidth={2} style={BB(56, 0)} opacity={pop(f, feel + k, 5)}>!</text>)}
      {ph === 6 && <g>
        <Glow id="tw-jg" x={540} y={900} r={420} c="#FFF3C8" o={0.85 * pop(f, and, 8)} />
        <Jar x={540} y={1300} s={1.75 * spring(f, and, 10)} fill={clamp01((f - pay) / Math.max(1, (s5 - pay)))} label="PAY" t={f} />
        {Array.from({ length: coinsN }, (_, k) => { const sx = 80 + (k * 71) % 920, a = pay + k * 2; const p = fly(f, a, 18, sx, 1500, 540 + (k % 3 - 1) * 40, 960 - 40, 260); return f > a && f < a + 20 ? <Coin key={k} x={p.x} y={p.y} s={0.9} r={f * 8} /> : null })}
      </g>}
      <Grade id="tw-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  // # ph 7: back in the garage, the IDEA box bursts open into a golden billion-dollar light bulb
  const pose = act(f, [[s5, 'lookFar', 'thinking'], [your, 'shock', 'shocked'], [idea, 'celebrate', 'smiling']])
  const b = spring(f, your, 14), rise = tw(f, your, 18)
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.02, 1.07, clamp01((f - s5) / 60)) }}>
    <Garage id="bi" t={f} up={1} light={1}>
      <DawnView id="biv" t={f} lit={[0, 0, 0, 0, 0, 0, 0, 0]} sunUp={0.6} />
    </Garage>
    <Workbench id="bib" x={720} top={1200} t={f} lamp={0.6} />
    {/* rays + bulb rising out of the box */}
    <g opacity={b > 0 ? 1 : 0}>
      <Glow id="bi-gl" x={982} y={lerp(1080, 760, rise)} r={360} c={GOLD} o={0.8 * Math.min(1, b)} />
      {Array.from({ length: 12 }, (_, k) => <path key={k} transform={`translate(982 ${lerp(1080, 760, rise)}) rotate(${k * 30 + f})`} d="M0 -150 L12 -260 L-12 -260Z" fill={GOLD} opacity={0.5 * Math.min(1, b)} />)}
      <g transform={`translate(982 ${lerp(1080, 760, rise)}) scale(${0.95 * b})`}>
        <path d="M-80 30 Q-120 -40 -90 -100 Q-50 -170 0 -170 Q50 -170 90 -100 Q120 -40 80 30 Q60 60 56 90 H-56 Q-60 60 -80 30Z" fill="#FFF3B0" stroke={INK} strokeWidth={7} />
        <path d="M-40 -110 Q-70 -80 -60 -30" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
        <text x={0} y={-30} textAnchor="middle" fill={GOLD2} stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(96, 2)}>$1B</text>
        {[0, 1, 2].map((k) => <rect key={k} x={-54} y={92 + k * 22} width={108} height={20} rx={8} fill={SLATEL} stroke={INK} strokeWidth={4} />)}
      </g>
    </g>
    <Sparkles x={780} y={520} w={300} h={400} t={f} n={10} c={GOLD} o={pop(f, idea, 6)} />
    <Cast who="hero" pose={pose} at={P(400, FL, 1.2)} f={f} />
    <Grade id="bi-g" tint="#FFB86B" tintO={0.07} vig={0.32} />
  </Shot>
}

// ============================================================ STEP TWO (s6 – s7)
const EnStep2: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), two = c('s6:two'), build = c('s6:build'), solution = c('s6:solution'), people = c('s6:people'), need = c('s6:need')
  const s7 = c('s7'), problem = c('s7:problem'), learn = c('s7:learn'), actually = c('s7:actually'), need2 = c('s7:need'), and = c('s7:and'), build2 = c('s7:build'), around = c('s7:around'), it = c('s7:it')
  const ph = phase(f, [s6, build, s7, learn, and])

  if (ph === 0) return <StepCard f={f} n={2} a={s6} num={two} day={0.35} id="s2c" />

  if (ph === 1) {
    // # build a solution people really need: you tinker at the workshop bench; a thought bubble of real people
    const pose = act(f, [[build, 'hold', 'thinking'], [solution, 'type', 'smiling'], [people, 'think', 'thinking'], [need, 'point', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <GarageDay id="gd" t={f} />
      <Cast who="hero" pose={pose} at={P(300, FL, 1.2)} f={f} />
      <BigBench x0={420} x1={1080} top={1180} />
      {/* blueprint + parts on the bench */}
      <g transform="translate(700 1180)">
        <rect x={-150} y={-12} width={300} height={12} fill="#3D7BD9" stroke={INK} strokeWidth={3} />
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${-100 + k * 100} -10) scale(${spring(f, solution + k * 4, 8)})`}><rect x={-26} y={-40} width={52} height={40} rx={6} fill={[BOXT, GOLD, SLATEL][k]} stroke={INK} strokeWidth={4} /></g>)}
      </g>
      {/* sparks from the solder */}
      {f > solution && Array.from({ length: 8 }, (_, k) => { const a = (f * 7 + k * 45) % 360, d = ((f + k * 5) % 14) * 6; return <circle key={k} cx={600 + Math.cos(a) * d} cy={1150 + Math.sin(a) * d * 0.6} r={4} fill={GOLD} /> })}
      <Bubble x={540} y={600} w={340} h={220} k={spring(f, people, 10)} tail="left">
        {[0, 1, 2].map((k) => <Tiny key={k} x={-90 + k * 90} y={70} s={1.1} c={[CORAL, BLUE, PLUM][k]} t={f} k={k} hold="knot" />)}
      </Bubble>
      {f >= need && <g transform={`translate(700 520) scale(${spring(f, need, 8)})`}><circle r={40} fill={GREEN} stroke={INK} strokeWidth={6} /><path d="M-18 0 L-4 14 L20 -14" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
      <Grade id="gd-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 2 || ph === 3) {
    // # talk to the people who have the problem (café interview) → learn what they actually need
    const hero = P(250, FL, 1.12), cust = P(830, FL, 1.12)
    const pose = act(f, [[s7, 'talk', 'smiling'], [problem, 'think', 'thinking'], [learn, 'hold', 'thinking'], [actually, 'nodA', 'smiling', 'nodB', 10]])
    const cp = act(f, [[s7, 'idle', 'worried'], [c('s7:people'), 'explain', 'angry'], [learn, 'talk', 'neutral'], [need2, 'present', 'smiling']])
    const nb = handOf(pose, hero)
    return <Shot cam={{ x: 540, y: 960, z: ph === 3 ? 1.06 : 1 }}>
      <Cafe id="iv" t={f} />
      <Cast who="buyer" pose={cp} at={cust} f={f} flip />
      <CafeTable x={560} top={1210} t={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {ph === 2 && <CableKnot x={780} y={1080} s={0.7 * spring(f, problem, 10)} t={f} mood="angry" />}
      {ph === 2 && <Bubble x={760} y={600} w={300} h={210} k={spring(f, c('s7:people'), 10)} tail="right"><CableKnot x={0} y={-4} s={0.5} t={f} /><text x={110} y={-50} fill={RED} style={BB(70, 0)}>!</text></Bubble>}
      {ph === 3 && <Notebook x={nb.x + 50} y={nb.y - 40} s={0.6} r={-10} ticks={0} />}
      {ph === 3 && <Bubble x={720} y={600} w={360} h={250} k={spring(f, actually, 10)} tail="right">
        {/* what they need: every cable neat in one place */}
        <rect x={-110} y={-70} width={220} height={130} rx={14} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="14 8" />
        <NeatCoil x={-40} y={40} s={0.55} />
        <NeatCoil x={50} y={40} s={0.55} c="#E8ECF2" />
        {f >= need2 && <g transform={`translate(130 -80) scale(${spring(f, need2, 8)})`}><circle r={30} fill={GREEN} stroke={INK} strokeWidth={5} /><path d="M-13 0 L-3 10 L15 -10" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
      </Bubble>}
      <Grade id="iv-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
    </Shot>
  }

  // # ph 4: build your solution around it — the problem is a jagged hole, your piece is cut to fit it exactly
  const fit = tw(f, build2, Math.max(8, around + 6 - build2))
  const done = pop(f, around + 6, 6), morph = pop(f, it + 4, 10)
  const pose = act(f, [[and, 'present', 'thinking'], [build2, 'push', 'smiling'], [around + 6, 'fistPump', 'smiling']])
  const piece = 'M-120 -90 H-30 L-10 -60 L10 -100 L40 -70 L70 -96 L120 -90 V90 H60 L40 60 L10 96 L-20 64 L-60 96 L-120 90Z'
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <GarageDay id="pz" t={f} />
    <BigBench x0={300} x1={1080} top={1220} />
    {/* the problem board with the knot-shaped hole */}
    <g transform="translate(690 860)">
      <rect x={-240} y={-230} width={480} height={460} rx={18} fill="#000" opacity={0.2} transform="translate(10 12)" />
      <rect x={-240} y={-230} width={480} height={460} rx={18} fill="#F2D6B0" stroke={INK} strokeWidth={8} />
      <path d={piece} fill="#5A2A2A" stroke={RED} strokeWidth={6} />
      <CableKnot x={0} y={170} s={0.3} t={f} mood="sad" o={1 - done} />
      {done > 0 && <Glow id="pz-g" x={0} y={0} r={300} c={BOXTL} o={0.6 * done} />}
    </g>
    {/* your piece flies in and drops into the hole */}
    {(() => { const x = lerp(360, 690, fit), y = lerp(560, 860, fit) - Math.sin(fit * Math.PI) * 120; return <g transform={`translate(${x} ${y}) rotate(${lerp(-25, 0, fit)})`} opacity={1 - morph}>
      <path d={piece} fill={BOXT} stroke={INK} strokeWidth={6} />
      <path transform="translate(0 0) scale(1)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill={GOLD} stroke={INK} strokeWidth={4} />
    </g> })()}
    {/* …and becomes THE BOX */}
    <TheBox x={690} y={1210} s={0.95 * morph} glow={morph} t={f} o={morph} />
    <Sparkles x={450} y={620} w={480} h={480} t={f} n={10} c={GOLD} o={done * (1 - pop(f, it + 30, 10))} />
    <Cast who="hero" pose={pose} at={P(210, FL, 1.12)} f={f} />
    <Grade id="pz-g2" tint="#FFB86B" tintO={0.04} vig={0.28} />
  </Shot>
}

export const ENTX_B = [
  makePiece('en-step1', 'Entrepreneur step one: hill step card; the painful problem is a grumpy cable knot at your night desk; a week of annoyances on a calendar and notebook; two friends at the café say me too; the whole town holds the same knot and coins fly into a PAY jar; the IDEA box opens into a golden $1B bulb',
    { canvas: 'tall', mood: 'light', Component: EnStep1,
      beats: [...beat('s2', ['', 'one', 'find', 'painful', 'problem']), ...beat('s3', ['', 'week', 'write', 'everything', 'annoys', 'then', 'ask', 'annoys#2', 'too']), ...beat('s4', ['', 'bothers', 'thousands', 'feel', 'and', 'pay']), ...beat('s5', ['', 'your', 'idea'])],
      scenes: [S('s2', 'hill step one', ['hill', 'stones', 'tower', 'trees', 'clouds']), S('s2:find', 'night desk problem', ['bedroom wall', 'window city', 'desk', 'lamp', 'cable knot', 'phone']),
        S('s3', 'week of notes', ['calendar', 'notebook', 'icons', 'desk', 'pen']), S('s3:then', 'cafe friends', ['cafe', 'menu board', 'window', 'table', 'friends']),
        S('s4', 'friends knots', ['cafe', 'friends', 'cable knots', 'lamps']), S('s4:thousands', 'town crowd', ['houses', 'street', 'trees', 'crowd', 'jar', 'coins']), S('s5', 'garage idea bulb', ['garage', 'workbench', 'hill view', 'bulb'])],
      sfx: [['s2:one', 'ding', 0.4], ['s2:painful', 'thud', 0.4], ['s3:everything', 'pop', 0.3], ['s3:too', 'pop', 0.35], ['s4:thousands', 'softpop', 0.35], ['s4:pay', 'coin', 0.4], ['s5:idea', 'chime', 0.45]] }),
  makePiece('en-step2', 'Entrepreneur step two: step card; you tinker at the workshop bench with a thought bubble of real people; you interview a customer at the café about the knot and learn they need every cable neat in one place; your solution piece is cut to fit the problem hole and becomes THE BOX',
    { canvas: 'tall', mood: 'light', Component: EnStep2,
      beats: [...beat('s6', ['', 'two', 'build', 'solution', 'people', 'need']), ...beat('s7', ['', 'people', 'problem', 'learn', 'actually', 'need', 'and', 'build', 'around', 'it'])],
      scenes: [S('s6', 'hill step two', ['hill', 'stones', 'tower', 'trees']), S('s6:build', 'workshop build', ['pegboard', 'tools', 'door garden', 'bench', 'parts']),
        S('s7', 'cafe interview', ['cafe', 'menu', 'table', 'customer', 'notebook']), S('s7:and', 'puzzle fit', ['workshop', 'board', 'piece', 'the box'])],
      sfx: [['s6:two', 'ding', 0.4], ['s6:solution', 'click', 0.3], ['s7:actually', 'pop', 0.3], ['s7:around', 'click', 0.45], ['s7:it', 'chime', 0.35]] }),
]
