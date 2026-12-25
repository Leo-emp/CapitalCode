// ============================================================
// "How to Become an Entrepreneur": STEP THREE (prove people will pay), STEP FOUR (build an MVP),
// STEP FIVE (first customers and improve). Same cast and running objects: THE BOX, the cable knot, the notebook.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, handOf } from '../story/kit'
import { INK, PAPER, GOLD, GOLD2, RED, GREEN, CORAL, BLUE, PLUM, SLATEL, CARD, CARD2, WOOD, pop, spring, tw, fly, Sparkles, Notebook, Glow, BB, Shadow, rnd } from './kit'
import { FL } from './sets'
import { HomeNight, Cafe, GarageDay, BigBench, Street, Stall } from './sets2'
import { CableKnot, NeatCoil, TheBox, Coin, Jar, Bubble, Tiny, StepPill, Laptop, Phone, Clock, CashStack, Piggy, Ticket, BOXT, BOXT2, BOXTL } from './props'
import { P, beat, S, phase, StepCard } from './b'

// # cardboard mock-up of THE BOX (before it is built)
const Mockup: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-130} width={180} height={130} rx={6} fill={CARD} stroke={INK} strokeWidth={5} />
    <path d="M-90 -130 L-70 -150 H110 L90 -130Z" fill={CARD2} stroke={INK} strokeWidth={4} />
    <path transform="translate(-30 -70) scale(0.8)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill="none" stroke={INK} strokeWidth={5} strokeDasharray="8 6" />
    <circle cx={40} cy={-66} r={22} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="8 6" />
  </g>
)
// # landing page on a laptop screen (centre 0,0 = screen centre); parts appear by k values
const Page: React.FC<{ head: number; pic: number; btn: number; press?: number; t: number }> = ({ head, pic, btn, press = 0, t }) => (
  <g>
    <rect x={-176} y={-128} width={352} height={40} fill={BOXT} opacity={head} />
    <circle cx={-150} cy={-108} r={10} fill={GOLD} opacity={head} />
    <rect x={-124} y={-114} width={120} height={12} rx={6} fill="#FFFFFF" opacity={head} />
    <g opacity={pic} transform={`translate(-80 30) scale(${0.45 * Math.max(0.01, pic)})`}><TheBox x={0} y={80} t={t} /></g>
    <g opacity={pic}>{[0, 1, 2].map((k) => <rect key={k} x={10} y={-60 + k * 26} width={150 - k * 30} height={12} rx={6} fill="#B9C9DC" />)}</g>
    <g transform={`translate(85 70) scale(${btn * (1 - press * 0.08)})`}>
      <rect x={-80} y={-28} width={160} height={56} rx={28} fill={press > 0.5 ? GREEN2c : CORAL} stroke={INK} strokeWidth={4} />
      <text y={12} textAnchor="middle" fill="#FFFFFF" style={BB(34, 3)}>SIGN UP</text>
    </g>
  </g>
)
const GREEN2c = '#1E8C52'
// # grid of sign-up avatars: n filled of total
const SignGrid: React.FC<{ x: number; y: number; n: number; total?: number; t: number }> = ({ x, y, n, total = 24, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-310} y={-200} width={620} height={400} rx={24} fill="#000" opacity={0.2} transform="translate(10 12)" />
    <rect x={-310} y={-200} width={620} height={400} rx={24} fill="#22263A" stroke={INK} strokeWidth={7} />
    <text x={0} y={-140} textAnchor="middle" fill="#FFFFFF" style={BB(48, 6)}>EARLY ACCESS</text>
    {Array.from({ length: total }, (_, k) => { const cx = -250 + (k % 8) * 71, cy = -70 + Math.floor(k / 8) * 80, on = k < n; return <g key={k} transform={`translate(${cx} ${cy})`}>
      <circle r={28} fill={on ? ['#F2C9A0', '#8A5A3C', '#C98B5E', '#5A3A2A'][k % 4] : '#343A52'} stroke={INK} strokeWidth={3} />
      {on && <path d="M-26 34 Q0 6 26 34" fill={[CORAL, BLUE, GOLD, PLUM, '#1FB5A8'][k % 5]} stroke={INK} strokeWidth={3} />}
      {on && <><circle cx={-8} cy={-4} r={3} fill={INK} /><circle cx={8} cy={-4} r={3} fill={INK} /></>}
    </g> })}
  </g>
)

// ============================================================ STEP THREE (s8 – s10)
const EnStep3: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), three = c('s8:three'), prove = c('s8:prove'), pay = c('s8:pay')
  const s9 = c('s9'), spend = c('s9:spend'), time = c('s9:time'), money = c('s9:money'), building = c('s9:building'), make = c('s9:make'), simple = c('s9:simple'), page = c('s9:page'), video = c('s9:video'), ask = c('s9:ask'), sign = c('s9:sign'), access = c('s9:access')
  const s10 = c('s10'), lots = c('s10:lots'), sign2 = c('s10:sign'), build = c('s10:build'), confidence = c('s10:confidence'), if2 = c('s10:if#2'), dont = c("s10:don't"), nothing = c('s10:nothing'), wasted = c('s10:wasted')
  const ph = phase(f, [s8, prove, s9, make, ask, s10, build, if2])

  if (ph === 0) return <StepCard f={f} n={3} a={s8} num={three} day={0.5} id="s3c" />

  if (ph === 1) {
    // # prove people will pay: you hold up a cardboard mock-up; a passer-by drops a coin into a PRE-ORDER jar
    const hero = P(280, FL, 1.15), pose = act(f, [[prove, 'holdUp', 'smiling'], [pay, 'celebrate', 'smiling']])
    const hp = handOf(pose, hero)
    const coin = fly(f, pay - 6, 14, 820, 760, 640, 1120, 140)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Street id="pv" t={f} />
      <Cast who="guest2" pose={act(f, [[prove, 'idle', 'thinking'], [pay - 8, 'offer', 'smiling']])} at={P(880, FL, 1.12)} f={f} flip />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Mockup x={hp.x + 20} y={hp.y + 40} s={0.8} r={-6} />
      <Jar x={640} y={1440} s={0.8} fill={0.05 + 0.15 * pop(f, pay + 8, 6)} label="PRE-ORDER" t={f} />
      {f > pay - 6 && f < pay + 9 && <Coin x={coin.x} y={coin.y} s={0.8} r={f * 10} />}
      <Grade id="pv-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 2) {
    // # before you spend time or money building: the clock spins, cash sits on the desk, you raise a STOP hand at the toolbox
    const pose = act(f, [[s9, 'idle', 'thinking'], [spend, 'think', 'thinking'], [building, 'stop', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <HomeNight id="bf" t={f} day={1} />
      <Clock x={300} y={330} s={1.4 * spring(f, time, 10)} t={f} speed={6} />
      <CashStack x={560} y={1150} s={1.4 * spring(f, money, 10)} n={5} />
      {/* toolbox with a big red STOP sign on "building" */}
      <g transform="translate(820 1150)">
        <rect x={-110} y={-110} width={220} height={110} rx={10} fill={RED} stroke={INK} strokeWidth={5} />
        <path d="M-40 -110 V-140 H40 V-110" stroke={INK} strokeWidth={8} fill="none" />
        {f >= building && <g transform={`translate(0 -260) scale(${spring(f, building, 8)})`}>
          <path d="M-60 -145 H60 L145 -60 V60 L60 145 H-60 L-145 60 V-60Z" transform="scale(0.6)" fill={RED} stroke={INK} strokeWidth={8} />
          <text y={18} textAnchor="middle" fill="#FFFFFF" style={BB(58, 3)}>WAIT</text>
        </g>}
      </g>
      <Cast who="hero" pose={pose} at={P(220, FL, 1.15)} f={f} />
      <Grade id="bf-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
    </Shot>
  }

  if (ph === 3) {
    // # make a simple page or video: the page builds on a big laptop; then a phone films you with the mock-up
    const head = pop(f, make, 6), pic = pop(f, simple, 6), btn = pop(f, page, 6)
    const v = spring(f, video, 10)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Cafe id="pg" t={f} />
      <rect x={60} y={1150} width={960} height={36} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
      <Laptop x={430} y={1150} s={1.2} glow={0.5}><Page head={head} pic={pic} btn={btn} t={f} /></Laptop>
      {f >= video && <g>
        <Phone x={860} y={960} s={1.15 * v} r={8} rec={Math.sin((f - video) / 4) > 0 ? 1 : 0}>
          <g transform="translate(0 70) scale(0.42)"><Mockup x={0} y={0} s={1.3} /></g>
          <circle cx={0} cy={-40} r={34} fill="#1E2F55" stroke={INK} strokeWidth={3} />
          <path d="M-34 -60 Q0 -96 34 -60" fill="#13306B" />
        </Phone>
      </g>}
      <Grade id="pg-g" tint="#FFB86B" tintO={0.04} vig={0.3} />
    </Shot>
  }

  if (ph === 4) {
    // # ask people to sign up for early access: tiny people around tap SIGN UP; the early-access grid fills
    const n = Math.round(clamp01((f - sign) / Math.max(1, s10 - sign)) * 9)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Cafe id="su" t={f} />
      <rect x={60} y={1260} width={960} height={36} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
      <Laptop x={540} y={1260} s={1.0} glow={0.5}><Page head={1} pic={1} btn={1} press={pop(f, sign, 4) * (Math.sin((f - sign) / 3) > 0 ? 1 : 0.4)} t={f} /></Laptop>
      <SignGrid x={540} y={520} n={n} t={f} />
      {/* envelopes flying into the laptop */}
      {Array.from({ length: 8 }, (_, k) => { const a = ask + k * 4; const p = fly(f, a, 16, k % 2 ? 1100 : -40, 900 + (k % 4) * 60, 540, 1100, 120); return f > a && f < a + 16 ? <g key={k} transform={`translate(${p.x} ${p.y}) scale(0.9)`}><rect x={-34} y={-22} width={68} height={44} rx={4} fill={PAPER} stroke={INK} strokeWidth={4} /><path d="M-34 -22 L0 6 L34 -22" stroke={INK} strokeWidth={4} fill="none" /></g> : null })}
      {[[150, 1250], [930, 1250]].map(([x, y], k) => <Tiny key={k} x={x} y={y} s={2.2} c={[CORAL, PLUM][k]} t={f} k={k} />)}
      <Grade id="su-g" tint="#FFB86B" tintO={0.04} vig={0.3} />
    </Shot>
  }

  if (ph === 5) {
    // # lots of people sign up: the grid overflows, avatars spill out and cheer
    const n = 9 + Math.round(clamp01((f - lots) / Math.max(1, sign2 + 10 - lots)) * 15)
    return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.05, clamp01((f - s10) / 40)) }}>
      <Cafe id="lt" t={f} />
      <SignGrid x={540} y={760} n={n} t={f} />
      {Array.from({ length: 10 }, (_, k) => { const a = sign2 + k * 2; const p = fly(f, a, 14, 540, 760, 120 + k * 92, 330 + (k % 3) * 60, 160); return f > a ? <g key={k} transform={`translate(${p.x} ${p.y}) scale(1.1)`}><circle r={30} fill={['#F2C9A0', '#8A5A3C', '#C98B5E'][k % 3]} stroke={INK} strokeWidth={3} /><path d="M-10 6 Q0 16 10 6" stroke={INK} strokeWidth={3} fill="none" /><circle cx={-9} cy={-6} r={3} fill={INK} /><circle cx={9} cy={-6} r={3} fill={INK} /></g> : null })}
      <Sparkles x={200} y={300} w={680} h={300} t={f} n={10} c={GOLD} o={pop(f, sign2, 6)} />
      <Grade id="lt-g" tint="#FFB86B" tintO={0.04} vig={0.3} />
    </Shot>
  }

  if (ph === 6) {
    // # build with confidence: parts snap together into THE BOX on the bench; you pump your fist
    const pose = act(f, [[build, 'push', 'smiling'], [confidence, 'confident', 'smug']])
    const parts = [0, 1, 2].map((k) => fly(f, build + k * 3, 12, [400, 1000, 700][k], [700, 760, 520][k], 760, 1150, 60))
    const done = pop(f, confidence, 8)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <GarageDay id="bc" t={f} />
      <BigBench x0={440} x1={1080} top={1180} />
      {done < 1 && parts.map((p, k) => <rect key={k} x={p.x - 50} y={p.y - 40} width={100} height={80} rx={10} fill={[BOXT, BOXT2, GOLD][k]} stroke={INK} strokeWidth={5} opacity={1 - done} />)}
      <TheBox x={760} y={1180} s={1.1 * done} glow={done} t={f} o={done} />
      <Cast who="hero" pose={pose} at={P(270, FL, 1.2)} f={f} />
      <Grade id="bc-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  // # ph 7: if they don't, nothing gets wasted — an almost empty grid, a tumbleweed, but the piggy bank is still full
  const pose = act(f, [[if2, 'shrug', 'neutral'], [nothing, 'relief', 'smiling']])
  const tumble = (f - dont) * 9
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Cafe id="nw" t={f} />
    <SignGrid x={540} y={560} n={2} t={f} />
    {f >= dont && <g transform={`translate(${-100 + tumble} ${1400 - Math.abs(Math.sin((f - dont) / 4)) * 50}) rotate(${(f - dont) * 12})`}>
      {[0, 1, 2].map((k) => <circle key={k} r={44 - k * 10} fill="none" stroke="#B99A6A" strokeWidth={6} />)}
      <path d="M-40 0 H40 M0 -40 V40" stroke="#B99A6A" strokeWidth={5} />
    </g>}
    <Piggy x={770} y={1440} s={1.3 * spring(f, nothing, 10)} t={f} />
    {f >= wasted && [0, 1, 2].map((k) => <Coin key={k} x={700 + k * 60} y={1180 - k * 20} s={0.7 * spring(f, wasted + k * 2, 8)} />)}
    <Cast who="hero" pose={pose} at={P(300, FL, 1.15)} f={f} />
    <Grade id="nw-g" tint="#FFB86B" tintO={0.04} vig={0.3} />
  </Shot>
}

// ============================================================ STEP FOUR (s11 – s12)
const EnStep4: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), four = c('s11:four'), build = c('s11:build'), mvp = c('s11:mvp')
  const s12 = c('s12'), simplest = c('s12:simplest'), version = c('s12:version'), one = c('s12:one'), job = c('s12:job'), get = c('s12:get'), real = c('s12:real'), users = c('s12:users'), fast = c('s12:fast')
  const ph = phase(f, [s11, build, s12, get])

  if (ph === 0) return <StepCard f={f} n={4} a={s11} num={four} day={0.6} id="s4c" />

  if (ph === 1) {
    // # build an MVP: a blueprint unrolls on the workshop wall and the first rough version lands on the bench
    const unroll = tw(f, build, 10)
    const pose = act(f, [[build, 'present', 'smiling'], [mvp, 'point', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <GarageDay id="mv" t={f} />
      <g transform="translate(560 760)">
        <rect x={-300} y={-220} width={600} height={440 * unroll} fill="#2E6BC9" stroke={INK} strokeWidth={7} />
        {unroll > 0.6 && <g opacity={(unroll - 0.6) / 0.4}>
          {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M-300 ${-180 + k * 48} H300`} stroke="#FFFFFF" strokeWidth={1.5} opacity={0.25} />)}
          <g transform="translate(-100 120) scale(0.9)"><path d="M-110 0 V-150 L-80 -180 H110 V-30 L80 0Z" fill="none" stroke="#FFFFFF" strokeWidth={5} /><circle cx={30} cy={-76} r={26} fill="none" stroke="#FFFFFF" strokeWidth={5} /><path d="M-130 20 H130" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="10 8" /></g>
          <text x={150} y={-60} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>VERSION 1</text>
          <path d="M80 -40 H220 M80 0 H200" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
        </g>}
        <rect x={-320} y={-240} width={640} height={30} rx={14} fill="#1E4E9A" stroke={INK} strokeWidth={6} />
      </g>
      <StepPill x={790} y={1120} text="MVP" k={spring(f, mvp, 10)} bg={BOXTL} size={80} />
      <Cast who="hero" pose={pose} at={P(230, FL, 1.15)} f={f} />
      <Grade id="mv-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 2) {
    // # the simplest version that does the one main job: a silly over-built machine sheds its extras; the knot goes
    // # in, a neat coil comes out
    const shed = (k: number) => tw(f, simplest + k * 2, 14)
    const extras = [[-180, -260, 'antenna'], [180, -240, 'fan'], [-230, -80, 'arm'], [230, -60, 'horn'], [0, -330, 'light']] as const
    const knot = fly(f, one - 4, 14, 180, 900, 520, 1000, 120)
    const out = pop(f, job + 4, 8)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <GarageDay id="sm" t={f} />
      <BigBench x0={120} x1={1000} top={1260} />
      {extras.map(([dx, dy, kind], k) => { const s = shed(k); const x = 540 + dx + (dx < 0 ? -1 : 1) * s * 700, y = 1260 - 200 + dy - Math.sin(s * Math.PI) * 200 + s * 300; return f < c('s12') ? null : <g key={k} transform={`translate(${x} ${y}) rotate(${s * 220 * (dx < 0 ? -1 : 1)})`} opacity={1 - s * 0.3}>
        {kind === 'antenna' && <g><path d="M0 60 V-80" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-90} r={18} fill={RED} stroke={INK} strokeWidth={4} /></g>}
        {kind === 'fan' && <g><circle r={56} fill={SLATEL} stroke={INK} strokeWidth={5} />{[0, 1, 2].map((j) => <path key={j} transform={`rotate(${j * 120 + f * 20})`} d="M0 0 Q30 -50 0 -50 Q-20 -40 0 0Z" fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}</g>}
        {kind === 'arm' && <g><rect x={-90} y={-14} width={120} height={28} rx={12} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={-96} cy={0} r={22} fill={SLATEL} stroke={INK} strokeWidth={4} /></g>}
        {kind === 'horn' && <path d="M-30 -20 L60 -60 V60 L-30 20Z" fill={PLUM} stroke={INK} strokeWidth={5} />}
        {kind === 'light' && <g><rect x={-30} y={-40} width={60} height={40} rx={8} fill={CORAL} stroke={INK} strokeWidth={4} /><Glow id="sm-l" x={0} y={-20} r={70} c={CORAL} o={0.5 * (Math.sin((f - simplest) / 2) > 0 ? 1 : 0)} /></g>}
      </g> })}
      <TheBox x={540} y={1260} s={1.3} t={f} press={pop(f, job, 4)} glow={pop(f, job, 6) * 0.6} />
      {f > one - 4 && f < one + 12 && <CableKnot x={knot.x} y={knot.y} s={0.5} t={f} mood="angry" />}
      <NeatCoil x={lerp(720, 840, out)} y={1255} s={0.9 * out} o={out} />
      {out > 0 && <path d="M700 1200 h40 m-40 20 h60" stroke={INK} strokeWidth={5} opacity={out} strokeLinecap="round" />}
      <Grade id="sm-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  // # ph 3: get it to real users fast — you run down the street with the box and hand it over at a front door
  const run = tw(f, get, Math.max(10, users - get))
  const x = lerp(120, 640, run)
  const handed = f >= users + 4
  const pose = handed ? act(f, [[users + 4, 'offer', 'smiling'], [fast + 6, 'thumbsUp', 'smiling']]) : act(f, [[get, 'runA', 'smiling', 'runB', 8]])
  const user = act(f, [[get, 'idle', 'neutral'], [users + 6, 'receive', 'smiling'], [fast + 8, 'celebrate', 'smiling']])
  const hero = P(x, FL, 1.12), hp = handOf(pose, hero)
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Street id="dl" t={f} />
    {/* speed lines behind you */}
    {!handed && [0, 1, 2].map((k) => <path key={k} d={`M${x - 140 - k * 30} ${1100 + k * 70} h-${120 + k * 40}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
    <Cast who="buyer" pose={user} at={P(880, FL, 1.12)} f={f} flip />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <TheBox x={handed ? lerp(hp.x + 30, 800, pop(f, users + 6, 8)) : hp.x + 30} y={handed ? lerp(hp.y + 70, 1080, pop(f, users + 6, 8)) : hp.y + 70} s={0.42} t={f} />
    {/* stopwatch on "fast" */}
    {f >= fast && <g transform={`translate(540 360) scale(${spring(f, fast, 8)})`}>
      <circle r={90} fill={PAPER} stroke={INK} strokeWidth={8} /><rect x={-16} y={-120} width={32} height={26} rx={6} fill={INK} />
      <path d={`M0 0 L${Math.cos((f - fast) / 2) * 64} ${Math.sin((f - fast) / 2) * 64}`} stroke={RED} strokeWidth={7} strokeLinecap="round" /><circle r={8} fill={INK} />
    </g>}
    <Grade id="dl-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
  </Shot>
}

// ============================================================ STEP FIVE (s13 – s15)
const EnStep5: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), five = c('s13:five'), get = c('s13:get'), customers = c('s13:customers'), improve = c('s13:improve')
  const s14 = c('s14'), ten = c('s14:ten'), yourself = c('s14:yourself'), watch = c('s14:watch'), use = c('s14:use'), product = c('s14:product'), resolve = c('s14:resolve'), every = c('s14:every'), complaint = c('s14:complaint'), quickly = c('s14:quickly')
  const s15 = c('s15'), broken = c('s15:broken'), satisfied = c('s15:satisfied'), recommend = c('s15:recommend'), free = c('s15:free')
  const ph = phase(f, [s13, get, s14, watch, resolve, s15, satisfied])

  if (ph === 0) return <StepCard f={f} n={5} a={s13} num={five} day={0.7} id="s5c" />

  if (ph === 1) {
    // # your first customer at your market stall: coin, bell, box handed over; then you note one improvement
    const pose = act(f, [[get, 'waveA', 'smiling', 'waveB', 10], [customers, 'offer', 'smiling'], [improve, 'think', 'thinking']])
    const cust = act(f, [[get, 'walkA', 'neutral', 'walkB', 8], [customers - 2, 'offer', 'smiling'], [improve, 'thumbsUp', 'smiling']])
    const cx = lerp(1180, 820, tw(f, get, 14))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Stall id="st" t={f} />
      <Cast who="hero" pose={pose} at={P(400, FL, 1.12)} f={f} />
      <Cast who="guest" pose={cust} at={P(cx, FL, 1.12)} f={f} flip />
      {f >= customers && <Coin x={lerp(760, 600, pop(f, customers, 8))} y={lerp(1000, 1120, pop(f, customers, 8))} s={0.8} />}
      {f >= customers && <TheBox x={lerp(560, 740, pop(f, customers + 6, 8))} y={lerp(1130, 1050, pop(f, customers + 6, 8))} s={0.4} t={f} />}
      {/* bell rings */}
      {f >= customers && <g opacity={1 - pop(f, customers + 14, 8)}>{[0, 1].map((k) => <path key={k} d={`M${230 - k * 14} ${1060 - k * 10} q-14 -20 0 -40 M${290 + k * 14} ${1060 - k * 10} q14 -20 0 -40`} stroke={GOLD} strokeWidth={5} fill="none" />)}</g>}
      <Bubble x={330} y={620} w={240} h={170} k={spring(f, improve, 10)} tail="left">
        <g transform="rotate(-30)"><rect x={-60} y={-10} width={110} height={20} rx={8} fill={SLATEL} stroke={INK} strokeWidth={4} /><circle cx={-66} cy={0} r={22} fill="none" stroke={SLATEL} strokeWidth={12} /></g>
        <path d="M60 30 L80 -30 L100 30Z" fill={GREEN} stroke={INK} strokeWidth={4} transform="translate(-10 0)" />
      </Bubble>
      <Grade id="st-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 2) {
    // # talk to ten customers yourself: a line of ten, each gets a number tag as you chat with them one by one
    const tags = (k: number) => pop(f, ten + Math.round((k / 9) * Math.max(10, yourself + 14 - ten)), 5)
    const pose = act(f, [[s14, 'talk', 'smiling'], [yourself, 'explain', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Street id="tn" t={f} />
      {Array.from({ length: 10 }, (_, k) => { const x = 380 + k * 72, y = 1440 - k * 14, s = 1.9 - k * 0.07; return <g key={k}>
        <Tiny x={x} y={y} s={s} c={[CORAL, BLUE, GOLD, PLUM, '#1FB5A8', '#E8A0B4'][k % 6]} skin={['#8A5A3C', '#F2C9A0', '#5A3A2A', '#C98B5E'][k % 4]} t={f} k={k} />
        {tags(k) > 0 && <g transform={`translate(${x} ${y - s * 140}) scale(${tags(k)})`}><circle r={22} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={9} textAnchor="middle" fill={INK} style={BB(28, 0)}>{k + 1}</text></g>}
      </g> }).reverse()}
      <Cast who="hero" pose={pose} at={P(200, FL, 1.12)} f={f} />
      <Grade id="tn-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 3) {
    // # watch them use your product: at a customer's home you peek over their shoulder with the notebook
    const user = act(f, [[watch, 'reachDown', 'thinking'], [product, 'oops', 'worried']])
    const pose = act(f, [[watch, 'lookFar', 'thinking'], [use, 'hold', 'thinking']])
    const knot = fly(f, use, 12, 620, 1000, 760, 1110, 80)
    const hero = P(250, FL, 1.12), hp = handOf(pose, hero)
    return <Shot cam={{ x: 540, y: 960, z: 1.04 }}>
      <HomeNight id="wt" t={f} day={1} />
      <TheBox x={800} y={1150} s={0.9} t={f} press={pop(f, product, 4)} />
      {f >= use && f < use + 14 && <CableKnot x={knot.x} y={knot.y} s={0.45} t={f} mood="angry" />}
      <Cast who="roomie" pose={user} at={P(560, FL, 1.15)} f={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <Notebook x={hp.x + 40} y={hp.y - 30} s={0.55} r={-10} ticks={0} />
      {/* question marks over the user on "product" */}
      <text x={600} y={620} fill={RED} stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(70, 0)} opacity={pop(f, product, 5)}>?</text>
      <text x={660} y={580} fill={RED} stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(70, 0)} opacity={pop(f, product + 3, 5)}>?</text>
      <Grade id="wt-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
    </Shot>
  }

  if (ph === 4) {
    // # resolve every complaint quickly: a board of complaint tickets, you stamp FIXED on each, fast
    const pose = act(f, [[resolve, 'point', 'thinking'], [every, 'clapA', 'smiling', 'clapB', 6], [quickly, 'celebrate', 'smiling']])
    const stampAt = (k: number) => every + k * Math.max(3, Math.round((quickly + 8 - every) / 6))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <GarageDay id="cp" t={f} />
      <rect x={140} y={300} width={800} height={720} rx={14} fill="#C69A6A" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 50 }, (_, k) => <circle key={k} cx={160 + rnd(k, 81) * 760} cy={320 + rnd(k, 82) * 680} r={3} fill="#7F4A26" opacity={0.6} />)}
      {Array.from({ length: 6 }, (_, k) => <Ticket key={k} x={290 + (k % 3) * 250} y={480 + Math.floor(k / 3) * 300} s={1.1 * spring(f, resolve + k, 6)} r={[-5, 4, -3, 6, -6, 3][k]} fixed={pop(f, stampAt(k), 4)} />)}
      <Cast who="hero" pose={pose} at={P(540, FL, 1.1)} f={f} />
      <Grade id="cp-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 5) {
    // # they show you what's broken: the customer points at a crack; you tighten it with a wrench
    const cust = act(f, [[s15, 'point', 'worried'], [broken + 10, 'thumbsUp', 'smiling']])
    const pose = act(f, [[s15, 'lookFar', 'thinking'], [broken, 'reachDown', 'thinking']])
    const fixed = pop(f, broken + 10, 8)
    return <Shot cam={{ x: 540, y: 960, z: 1.03 }}>
      <Stall id="bk" t={f} />
      <Cast who="guest" pose={cust} at={P(860, FL, 1.12)} f={f} flip />
      <TheBox x={560} y={1130} s={1.0} t={f} crack={pop(f, broken, 6) * (1 - fixed)} glow={fixed * 0.5} />
      <Cast who="hero" pose={pose} at={P(250, FL, 1.12)} f={f} />
      {f >= broken && <g transform={`translate(470 ${960 + Math.sin((f - broken) / 2) * 8}) rotate(${-30 + Math.sin((f - broken) / 2) * 20})`}><rect x={-80} y={-12} width={140} height={24} rx={10} fill={SLATEL} stroke={INK} strokeWidth={4} /><circle cx={-86} cy={0} r={26} fill="none" stroke={SLATEL} strokeWidth={13} /></g>}
      <Sparkles x={460} y={920} w={200} h={120} t={f} n={6} c={GOLD} o={fixed} />
      <Grade id="bk-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  // # ph 6: satisfied customers recommend you for free — at the bus stop the customer shows a friend; hearts spread
  const a = act(f, [[satisfied, 'celebrate', 'smiling'], [recommend, 'present', 'smiling']])
  const b = act(f, [[satisfied, 'idle', 'neutral'], [recommend + 6, 'shock', 'shocked'], [free, 'thumbsUp', 'smiling']])
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Street id="wm" t={f} />
    {/* bus stop shelter */}
    <g><rect x={120} y={860} width={840} height={24} fill="#3A3F4C" stroke={INK} strokeWidth={5} /><rect x={140} y={884} width={14} height={556} fill="#3A3F4C" /><rect x={926} y={884} width={14} height={556} fill="#3A3F4C" /><rect x={170} y={900} width={740} height={300} fill="#BFE3FF" opacity={0.35} stroke={INK} strokeWidth={4} /></g>
    <Cast who="roomie" pose={a} at={P(380, FL, 1.15)} f={f} />
    <Cast who="guest2" pose={b} at={P(720, FL, 1.15)} f={f} flip />
    <TheBox x={500} y={1070} s={0.42} t={f} glow={0.5} />
    <Bubble x={420} y={560} w={260} h={190} k={spring(f, recommend, 10)} tail="left"><TheBox x={0} y={60} s={0.42} t={f} /><text x={86} y={-40} fill={GOLD2} style={BB(70, 0)}>★</text></Bubble>
    {Array.from({ length: 6 }, (_, k) => { const p = fly(f, recommend + 6 + k * 3, 30, 540, 900, 200 + k * 140, 300 + (k % 2) * 80, 60); return f > recommend + 6 + k * 3 ? <path key={k} transform={`translate(${p.x} ${p.y}) scale(1.4)`} d="M0 10 C-30 -14 -20 -36 0 -22 C20 -36 30 -14 0 10Z" fill={CORAL} stroke={INK} strokeWidth={3} opacity={1 - p.t * 0.3} /> : null })}
    <StepPill x={780} y={460} text="FREE" k={spring(f, free, 8)} bg={GREEN} size={64} />
    <Grade id="wm-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
  </Shot>
}

export const ENTX_C = [
  makePiece('en-step3', 'Entrepreneur step three: step card; a passer-by drops a coin into your PRE-ORDER jar; a clock, cash and a WAIT sign before you build; a landing page builds on a laptop and a phone films your mock-up; envelopes fly in and the EARLY ACCESS grid fills; lots sign up so parts snap into THE BOX; if not, a tumbleweed rolls but the piggy bank is still full',
    { canvas: 'tall', mood: 'light', Component: EnStep3,
      beats: [...beat('s8', ['', 'three', 'prove', 'pay']), ...beat('s9', ['', 'spend', 'time', 'money', 'building', 'make', 'simple', 'page', 'video', 'ask', 'sign']), ...beat('s10', ['', 'lots', 'sign', 'build', 'confidence', 'if#2', "don't", 'nothing', 'wasted'])],
      scenes: [S('s8', 'hill step three', ['hill', 'stones', 'tower']), S('s8:prove', 'street pre-order', ['shops', 'awnings', 'lamp post', 'jar', 'mock-up']), S('s9', 'desk wait', ['room', 'clock', 'cash', 'toolbox', 'stop sign']),
        S('s9:make', 'laptop page', ['cafe', 'laptop', 'page', 'phone']), S('s9:ask', 'sign ups', ['cafe', 'laptop', 'grid', 'envelopes']), S('s10', 'grid overflows', ['cafe', 'grid', 'avatars']), S('s10:build', 'box built', ['workshop', 'bench', 'parts', 'box']), S('s10:if#2', 'nothing wasted', ['cafe', 'grid', 'tumbleweed', 'piggy bank'])],
      sfx: [['s8:three', 'ding', 0.4], ['s8:pay', 'coin', 0.4], ['s9:building', 'thud', 0.35], ['s9:video', 'click', 0.3], ['s9:sign', 'pop', 0.3], ['s10:sign', 'chime', 0.35], ['s10:confidence', 'click', 0.4], ['s10:wasted', 'coin', 0.35]] }),
  makePiece('en-step4', 'Entrepreneur step four: step card; a VERSION 1 blueprint unrolls and an MVP pill pops; an over-built machine sheds its antenna, fan, arm, horn and light until only THE BOX is left, the knot goes in and a neat coil comes out; you run down the street and hand the box to a user, stopwatch',
    { canvas: 'tall', mood: 'light', Component: EnStep4,
      beats: [...beat('s11', ['', 'four', 'build', 'mvp']), ...beat('s12', ['', 'simplest', 'version', 'one', 'job', 'get', 'users', 'fast'])],
      scenes: [S('s11', 'hill step four', ['hill', 'stones', 'tower']), S('s11:build', 'blueprint', ['workshop', 'blueprint', 'tools']), S('s12', 'simplest version', ['workshop', 'bench', 'machine parts', 'box', 'coil']), S('s12:get', 'delivery run', ['street', 'shops', 'user', 'box', 'stopwatch'])],
      sfx: [['s11:four', 'ding', 0.4], ['s11:mvp', 'pop', 0.35], ['s12:simplest', 'swish', 0.3], ['s12:job', 'click', 0.4], ['s12:users', 'softpop', 0.35]] }),
  makePiece('en-step5', 'Entrepreneur step five: step card; your first customer at your market stall, coin and bell; a line of ten customers gets number tags; you watch a customer use the box at home; you stamp FIXED on every complaint ticket; a crack gets tightened with a wrench; at the bus stop a satisfied customer tells a friend and hearts spread, FREE',
    { canvas: 'tall', mood: 'light', Component: EnStep5,
      beats: [...beat('s13', ['', 'five', 'get', 'customers', 'improve']), ...beat('s14', ['', 'ten', 'yourself', 'watch', 'use', 'product', 'resolve', 'every', 'quickly']), ...beat('s15', ['', 'broken', 'satisfied', 'recommend', 'free'])],
      scenes: [S('s13', 'hill step five', ['hill', 'stones', 'tower']), S('s13:get', 'market stall', ['stall', 'bunting', 'shelves', 'counter', 'customer']), S('s14', 'ten customers', ['street', 'shops', 'queue', 'tags']),
        S('s14:watch', 'watch them use it', ['room', 'window', 'desk', 'box', 'customer']), S('s14:resolve', 'complaint board', ['workshop', 'cork board', 'tickets']), S('s15', 'fix the crack', ['stall', 'box', 'wrench']), S('s15:satisfied', 'word of mouth', ['street', 'bus stop', 'friends', 'hearts'])],
      sfx: [['s13:five', 'ding', 0.4], ['s13:customers', 'cash', 0.4], ['s14:ten', 'pop', 0.3], ['s14:every', 'thump', 0.35], ['s14:quickly', 'thump', 0.35], ['s15:broken', 'crack', 0.3], ['s15:free', 'chime', 0.35]] }),
]
