// ============================================================
// "How to Become an Entrepreneur": STEP SIX (growth engine), STEP SEVEN (build a system), STEP EIGHT (scale up)
// and the ENDING: on the hilltop the YOUR BUSINESS tower finally lights up ("Congrats!"), it keeps growing while you
// relax on a bench, all eight stones glow, and you wave goodbye.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, handOf } from '../story/kit'
import { INK, PAPER, GOLD, GOLD2, RED, GREEN, CORAL, BLUE, PLUM, SLATEL, SLATE, CARD, WOOD, WOODL, HILL, HILL2, HILL3, LAV2, SUN, pop, spring, tw, fly, Sparkles, Notebook, Glow, BB, Grad, Shadow, rnd, Stone, Tower, Bird } from './kit'
import { FL } from './sets'
import { GarageDay, Street, Stall, TeamFloor, beltX, MapRoom, HomeNight, BigBench } from './sets2'
import { TheBox, Coin, Jar, Bubble, Tiny, StepPill, Gift, Gear, CashStack, BOXT, BOXT2, BOXTL } from './props'
import { P, beat, S, phase, StepCard } from './b'

// # boxes riding the conveyor (front of the belt)
const BeltBoxes: React.FC<{ f: number; running: number; n?: number; pile?: number }> = ({ f, running, n = 6, pile = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, k) => { const p = ((f * 0.006 * running + k / n) % 1); return <TheBox key={k} x={beltX(p)} y={1180} s={0.34} t={f} /> })}
    {pile > 0 && Array.from({ length: Math.round(pile * 6) }, (_, k) => <TheBox key={`p${k}`} x={160 + (k % 3) * 70} y={1180 - Math.floor(k / 3) * 52} s={0.3} r={(k % 2 ? 6 : -8)} t={f} />)}
  </g>
)
// # money bag
const Bag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={80} />
    <path d="M-80 0 Q-100 -110 -30 -140 L-46 -170 H46 L30 -140 Q100 -110 80 0Z" fill="#C9A86A" stroke={INK} strokeWidth={6} />
    <path d="M-40 -150 H40" stroke={INK} strokeWidth={8} />
    <text y={-46} textAnchor="middle" fill={GREEN} stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(80, 0)}>$</text>
  </g>
)

// ============================================================ STEP SIX (s16 – s17)
const EnStep6: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), six = c('s16:six'), build = c('s16:build'), growth = c('s16:growth'), engine = c('s16:engine')
  const s17 = c('s17'), customers = c('s17:customers'), bringing = c('s17:bringing'), friend = c('s17:friend'), people = c('s17:people'), trust = c('s17:trust'), friends = c('s17:friends'), ads = c('s17:ads')
  const ph = phase(f, [s16, build, s17, people])

  if (ph === 0) return <StepCard f={f} n={6} a={s16} num={six} day={0.8} id="s6c" />

  if (ph === 1) {
    // # build a growth engine: a big machine on the workshop floor — one customer walks in, two walk out, then four
    const spin = f >= growth ? (f - growth) * 6 : 0
    const outs = (k: number) => engine + 4 + k * 4
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <GarageDay id="ge" t={f} />
      {/* the engine */}
      <g transform="translate(540 1080)">
        <rect x={-300} y={-300} width={600} height={360} rx={30} fill="#000" opacity={0.2} transform="translate(12 14)" />
        <rect x={-300} y={-300} width={600} height={360} rx={30} fill={BOXT} stroke={INK} strokeWidth={8} />
        <rect x={-270} y={-270} width={540} height={60} rx={14} fill={BOXT2} stroke={INK} strokeWidth={5} />
        <text x={0} y={-226} textAnchor="middle" fill="#FFFFFF" style={BB(48, 6)}>GROWTH ENGINE</text>
        <Gear x={-140} y={-80} r={80} a={spin} c={GOLD} />
        <Gear x={20} y={-60} r={56} a={-spin * 1.4} c={SLATEL} />
        <Gear x={150} y={-110} r={70} a={spin * 1.1} c={CORAL} />
        {/* chimney puffs */}
        <rect x={180} y={-400} width={60} height={110} fill={SLATE} stroke={INK} strokeWidth={5} />
        {f >= engine && [0, 1, 2].map((k) => { const t = ((f - engine + k * 10) % 30) / 30; return <circle key={k} cx={210 + t * 40} cy={-420 - t * 160} r={20 + t * 30} fill="#FFFFFF" opacity={0.8 * (1 - t)} stroke={INK} strokeWidth={3} /> })}
        <rect x={-340} y={-60} width={60} height={120} fill={INK} /><rect x={280} y={-60} width={60} height={120} fill={INK} />
      </g>
      {/* one in on the left, more and more out on the right */}
      <Tiny x={lerp(60, 200, tw(f, build, 12))} y={1440} s={2.2} c={CORAL} t={f} k={1} o={1 - pop(f, engine, 6)} />
      {[0, 1, 2, 3].map((k) => <Tiny key={k} x={lerp(880, 900 + (k % 2) * 90, pop(f, outs(k), 8)) - Math.floor(k / 2) * 0} y={1440 - Math.floor(k / 2) * 0} s={2.0 * pop(f, outs(k), 6)} c={[CORAL, BLUE, GOLD, PLUM][k]} t={f} k={k + 2} o={pop(f, outs(k), 6)} />)}
      <Grade id="ge-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 2) {
    // # reward customers for bringing a friend: your customer arrives with a friend; both get a gift box
    const walk = tw(f, s17, Math.max(8, bringing - s17))
    const pa = f < bringing ? act(f, [[s17, 'walkA', 'smiling', 'walkB', 8]]) : act(f, [[bringing, 'present', 'smiling'], [friend + 4, 'celebrate', 'smiling']])
    const pb = f < bringing ? act(f, [[s17, 'walkA', 'neutral', 'walkB', 8]]) : act(f, [[bringing, 'idle', 'thinking'], [friend + 4, 'celebrate', 'smiling']])
    const pose = act(f, [[s17, 'waveA', 'smiling', 'waveB', 10], [customers, 'offer', 'smiling']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Stall id="rf" t={f} />
      <Cast who="hero" pose={pose} at={P(260, FL, 1.12)} f={f} />
      <Cast who="roomie" pose={pa} at={P(lerp(1200, 620, walk), FL, 1.12)} f={f} flip />
      <Cast who="guest2" pose={pb} at={P(lerp(1380, 860, walk), FL, 1.1)} f={f} flip />
      <Gift x={560} y={1440} s={0.9 * spring(f, customers, 10)} c={PLUM} open={pop(f, friend + 4, 8)} />
      <Gift x={760} y={1440} s={0.9 * spring(f, friend, 10)} c={CORAL} open={pop(f, friend + 8, 8)} />
      <Sparkles x={480} y={1180} w={380} h={160} t={f} n={8} c={GOLD} o={pop(f, friend + 6, 6)} />
      <Grade id="rf-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  // # ph 3: people trust friends more than ads — they walk past a shouting billboard but lean in to a friend
  const ignore = pop(f, ads, 6)
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Street id="ad" t={f} ad />
    {/* the friend talking, a little group leaning in with hearts */}
    <Cast who="roomie" pose={act(f, [[people, 'explain', 'smiling'], [friends, 'present', 'smiling']])} at={P(300, FL, 1.12)} f={f} />
    {[0, 1, 2].map((k) => <Tiny key={k} x={500 + k * 90} y={1440} s={2.3} c={[BLUE, GOLD, PLUM][k]} t={f} k={k} hold={f > trust + k * 3 ? 'heart' : 'none'} />)}
    {[0, 1, 2].map((k) => f > trust + k * 3 ? <g key={k} transform={`translate(${500 + k * 90} 1080) scale(${spring(f, trust + k * 3, 8)})`}><circle r={24} fill={GREEN} stroke={INK} strokeWidth={4} /><path d="M-10 0 L-2 8 L12 -8" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : null)}
    {/* people walking past the billboard, looking away */}
    {[0, 1].map((k) => <Tiny key={`w${k}`} x={((f * 2 + k * 200) % 400) + 760} y={1440} s={2.1} c={[CORAL, '#1FB5A8'][k]} t={f} k={k + 4} />)}
    {/* the billboard crossed out on "ads" */}
    {ignore > 0 && <g transform={`translate(540 330) scale(${ignore})`} opacity={0.95}>
      <path d="M-300 -120 L300 120 M300 -120 L-300 120" stroke={RED} strokeWidth={26} strokeLinecap="round" />
    </g>}
    {f >= ads && <text x={820} y={1110} fill={INK} style={BB(54, 0)} opacity={pop(f, ads, 5)}>z</text>}
    {f >= ads && <text x={940} y={1110} fill={INK} style={BB(54, 0)} opacity={pop(f, ads + 3, 5)}>z</text>}
    <Grade id="ad-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
  </Shot>
}

// ============================================================ STEP SEVEN (s18 – s20)
// # one page of the manual: a drawn task with numbered steps
const ManualPage: React.FC<{ kind: number; ticks: number }> = ({ kind, ticks }) => (
  <g>
    <rect x={-170} y={-230} width={340} height={460} rx={8} fill={PAPER} stroke={INK} strokeWidth={5} />
    <rect x={-170} y={-230} width={340} height={60} rx={8} fill={[BOXT, CORAL, BLUE][kind]} stroke={INK} strokeWidth={5} />
    <text x={0} y={-188} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>{['PACK A BOX', 'SHIP IT', 'ANSWER EMAIL'][kind]}</text>
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(-120 ${-110 + k * 110})`}>
      <circle r={26} fill={k < ticks ? GREEN : '#FFFFFF'} stroke={INK} strokeWidth={4} />
      {k < ticks ? <path d="M-12 0 L-3 9 L13 -9" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" /> : <text y={10} textAnchor="middle" fill={INK} style={BB(30, 0)}>{k + 1}</text>}
      <rect x={46} y={-36} width={90} height={72} rx={8} fill="#EEF3FA" stroke={INK} strokeWidth={3} />
      {kind === 0 && <g transform="translate(91 12) scale(0.22)"><TheBox x={0} y={60} /></g>}
      {kind === 1 && <g transform="translate(91 0)"><rect x={-30} y={-14} width={50} height={30} fill={CARD} stroke={INK} strokeWidth={3} /><circle cx={-16} cy={20} r={8} fill={INK} /><circle cx={12} cy={20} r={8} fill={INK} /></g>}
      {kind === 2 && <g transform="translate(91 0)"><rect x={-30} y={-20} width={60} height={40} rx={4} fill={PAPER} stroke={INK} strokeWidth={3} /><path d="M-30 -20 L0 4 L30 -20" stroke={INK} strokeWidth={3} fill="none" /></g>}
      <path d="M150 -10 H180 M150 10 H170" stroke="#C9C3B2" strokeWidth={5} strokeLinecap="round" />
    </g>)}
  </g>
)
const EnStep7: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), seven = c('s18:seven'), build = c('s18:build'), system = c('s18:system')
  const s19 = c('s19'), every = c('s19:every'), repeated = c('s19:repeated'), task = c('s19:task'), step = c('s19:step'), by = c('s19:by'), step2 = c('s19:step#2'), so = c('s19:so'), team = c('s19:team'), without = c('s19:without')
  const s20 = c('s20'), only = c('s20:only'), works = c('s20:works'), there = c('s20:there'), stops = c('s20:stops'), stop = c('s20:stop'), systems = c('s20:systems'), growing = c('s20:growing')
  const ph = phase(f, [s18, build, s19, so, s20, systems])

  if (ph === 0) return <StepCard f={f} n={7} a={s18} num={seven} day={0.9} id="s7c" />

  if (ph === 1) {
    // # build a system: three gears drop onto the workshop wall and lock together, then all turn as one
    const g = [0, 1, 2].map((k) => spring(f, build + k * 3, 10))
    const spin = f >= system ? (f - system) * 5 : 0
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <GarageDay id="sy" t={f} />
      <g transform="translate(400 860)">
        {g[0] > 0 && <g transform={`scale(${g[0]})`}><Gear x={-120} y={0} r={130} a={spin} c={GOLD} teeth={12} /></g>}
        {g[1] > 0 && <g transform={`translate(90 -150) scale(${g[1]})`}><Gear x={0} y={0} r={100} a={-spin * 1.3} c={BOXT} teeth={10} /></g>}
        {g[2] > 0 && <g transform={`translate(170 100) scale(${g[2]})`}><Gear x={0} y={0} r={80} a={spin * 1.6} c={CORAL} teeth={9} /></g>}
      </g>
      <Cast who="hero" pose={act(f, [[build, 'present', 'smiling'], [system, 'pointUp', 'smiling']])} at={P(830, FL, 1.12)} f={f} flip />
      <Sparkles x={200} y={600} w={500} h={500} t={f} n={8} c={GOLD} o={pop(f, system, 6)} />
      <Grade id="sy-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 2) {
    // # write down how every repeated task is done, step by step: a binder whose pages flip, each step ticks
    const page = f < repeated ? 0 : f < task ? 1 : 2
    const ticks = (f >= step ? 1 : 0) + (f >= by ? 1 : 0) + (f >= step2 ? 1 : 0)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <HomeNight id="mn" t={f} day={1} />
      <g transform="translate(540 1000)">
        <rect x={-400} y={-300} width={800} height={560} rx={20} fill="#000" opacity={0.22} transform="translate(12 14)" />
        <rect x={-400} y={-300} width={800} height={560} rx={20} fill={BLUE} stroke={INK} strokeWidth={8} />
        <text x={0} y={-252} textAnchor="middle" fill="#FFFFFF" style={BB(42, 6)}>HOW WE DO IT</text>
        <g transform="translate(-190 30)"><ManualPage kind={Math.max(0, page - 1)} ticks={3} /></g>
        <g transform={`translate(190 30) scale(${spring(f, [s19, repeated, task][page], 8)} 1)`}><ManualPage kind={page} ticks={ticks} /></g>
        {[-140, 0, 140].map((ry) => <circle key={ry} cx={0} cy={ry + 30} r={14} fill={SLATEL} stroke={INK} strokeWidth={4} />)}
      </g>
      {/* your pen writing */}
      <g transform={`translate(${740 + Math.sin((f - s19) / 2) * 30} ${980 + Math.cos((f - s19) / 3) * 20}) rotate(30)`}><rect x={-10} y={-130} width={20} height={140} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M-10 10 L0 34 L10 10Z" fill={INK} /></g>
      <Grade id="mn-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
    </Shot>
  }

  if (ph === 3) {
    // # so your team can do it without you: three team members work the line with the manual; you wave and leave
    const leave = tw(f, without, 20)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <TeamFloor id="tm" t={f} running={1} />
      <BeltBoxes f={f} running={1} />
      <Cast who="worker" pose={act(f, [[so, 'reachDown', 'smiling'], [team, 'carry', 'smiling']])} at={P(240, FL, 1.0)} f={f} />
      <Cast who="coder" pose={act(f, [[so, 'type', 'smiling'], [team + 6, 'thumbsUp', 'smiling']])} at={P(520, FL, 1.0)} f={f} />
      <Cast who="roomie2" pose={act(f, [[so, 'read', 'thinking'], [team + 3, 'nodA', 'smiling', 'nodB', 10]])} at={P(780, FL, 1.0)} f={f} flip />
      <Cast who="hero" pose={f < without ? act(f, [[so, 'present', 'smiling']]) : act(f, [[without, 'waveA', 'smiling', 'waveB', 8]])} at={P(lerp(960, 1220, leave), FL, 1.05)} f={f} flip />
      <Grade id="tm-g" tint="#FFB86B" tintO={0.04} vig={0.28} />
    </Shot>
  }

  if (ph === 4) {
    // # only works when you're there: you run every station alone; you fall asleep and the whole line stops
    const stopK = pop(f, stops, 10)
    const runX = lerp(200, 880, (Math.sin((f - s20) / 7) + 1) / 2)
    const pose = f < stops ? act(f, [[s20, 'runA', 'worried', 'runB', 6]]) : act(f, [[stops, 'slump', 'worried'], [stop, 'sit', 'neutral']])
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <TeamFloor id="al" t={f} running={1 - stopK} dim={stopK * 0.9} />
      <BeltBoxes f={f} running={1 - stopK} n={5} pile={stopK} />
      {/* a station gear kicks on with "works"; a spotlight finds you on "there" */}
      {f >= works && <g transform={`translate(540 1000) scale(${spring(f, works, 8)})`} opacity={1 - stopK * 0.7}><Gear x={0} y={0} r={70} a={(f - works) * 6 * (1 - stopK)} c={GOLD} /></g>}
      {f >= there && <Glow id="al-sp" x={f < stops ? runX : 640} y={1100} r={260} c="#FFF4C0" o={0.55 * pop(f, there, 6) * (1 - stopK * 0.5)} />}
      {f >= only && <StepPill x={540} y={330} text="ONLY YOU" k={spring(f, only, 8) * (1 - pop(f, stops, 8))} bg={CORAL} size={60} />}
      <Cast who="hero" pose={pose} at={P(f < stops ? runX : 640, FL, 1.1)} f={f} flip={f < stops && Math.cos((f - s20) / 7) < 0} />
      {f >= stop && <text x={720} y={760} fill="#FFFFFF" stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(60, 0)} opacity={pop(f, stop, 6)}>Z</text>}
      {f >= stop && <text x={760} y={710} fill="#FFFFFF" stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(70, 0)} opacity={pop(f, stop + 4, 6)}>Z</text>}
      {f >= stop && <text x={800} y={660} fill="#FFFFFF" stroke={INK} strokeWidth={2} paintOrder="stroke" style={BB(80, 0)} opacity={pop(f, stop + 8, 6)}>Z</text>}
      {/* sweat drops while you run */}
      {f < stops && [0, 1].map((k) => <path key={k} transform={`translate(${runX + 60 + k * 20} ${700 + ((f + k * 6) % 12) * 4})`} d="M0 -12 Q8 0 0 8 Q-8 0 0 -12Z" fill="#8FD0FF" stroke={INK} strokeWidth={2} />)}
      <Grade id="al-g" tint="#6B8CFF" tintO={0.04 + stopK * 0.06} vig={0.3 + stopK * 0.15} />
    </Shot>
  }

  // # ph 5: systems keep it growing without you — the team runs the line, the wall chart climbs; your chair is empty
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <TeamFloor id="gr" t={f} running={0.3 + 0.7 * tw(f, growing, 20)} />
    <BeltBoxes f={f} running={1.4} n={8} />
    <Cast who="worker" pose={act(f, [[systems, 'carry', 'smiling']])} at={P(220, FL, 1.0)} f={f} />
    <Cast who="coder" pose={act(f, [[systems, 'type', 'smiling'], [growing, 'fistPump', 'smiling']])} at={P(500, FL, 1.0)} f={f} />
    <Cast who="roomie2" pose={act(f, [[systems, 'thumbsUp', 'smiling']])} at={P(760, FL, 1.0)} f={f} flip />
    {/* the growing arrow on the chart */}
    <path d={`M790 880 L${lerp(800, 1000, tw(f, growing, 16))} ${lerp(870, 700, tw(f, growing, 16))}`} stroke={GREEN} strokeWidth={10} strokeLinecap="round" />
    <Sparkles x={760} y={680} w={260} h={220} t={f} n={6} c={GOLD} o={pop(f, growing, 6)} />
    <Grade id="gr-g" tint="#FFB86B" tintO={0.04} vig={0.26} />
  </Shot>
}

// ============================================================ STEP EIGHT (s21 – s22)
const EnStep8: React.FC<PieceProps> = ({ f, c }) => {
  const s21 = c('s21'), eight = c('s21:eight'), scale = c('s21:scale'), up = c('s21:up')
  const s22 = c('s22'), runs = c('s22:runs'), raise = c('s22:raise'), investment = c('s22:investment'), reinvest = c('s22:reinvest'), profits = c('s22:profits'), expand = c('s22:expand'), nw = c('s22:new'), markets = c('s22:markets'), growth = c('s22:growth')
  const ph = phase(f, [s21, scale, s22, raise, reinvest, expand])

  if (ph === 0) return <StepCard f={f} n={8} a={s21} num={eight} day={1} id="s8c" />

  if (ph === 1) {
    // # scale up: your little stall grows into a two-, then three-storey THE BOX shop
    const floors = 1 + Math.round(tw(f, scale, Math.max(10, up + 12 - scale)) * 3)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Street id="sc" t={f} />
      <g transform="translate(540 1440)">
        <Shadow x={0} y={4} rx={340} o={0.3} />
        {Array.from({ length: floors }, (_, k) => <g key={k} transform={`translate(0 ${-k * 230}) scale(${k === floors - 1 ? spring(f, scale + k * 6, 8) || 1 : 1} 1)`}>
          <rect x={-300} y={-230} width={600} height={230} fill={k % 2 ? BOXT2 : BOXT} stroke={INK} strokeWidth={7} />
          {[-200, 0, 200].map((wx) => <rect key={wx} x={wx - 60} y={-190} width={120} height={120} rx={8} fill="#FFF3C8" stroke={INK} strokeWidth={5} />)}
        </g>)}
        <g transform={`translate(0 ${-floors * 230 - 10})`}>
          <rect x={-200} y={-90} width={400} height={90} rx={12} fill={PAPER} stroke={INK} strokeWidth={6} />
          <path transform="translate(-140 -45) scale(0.8)" d="M0 -34 L10 -10 L36 -10 L15 6 L23 32 L0 16 L-23 32 L-15 6 L-36 -10 L-10 -10Z" fill={GOLD} stroke={INK} strokeWidth={5} />
          <text x={30} y={-26} textAnchor="middle" fill={INK} style={BB(60, 6)}>THE BOX</text>
        </g>
      </g>
      <Grade id="sc-g" tint="#FFB86B" tintO={0.04} vig={0.26} />
    </Shot>
  }

  if (ph === 2) {
    // # once your system runs without you: the line hums, an AUTO light glows green, nobody minds the controls
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <TeamFloor id="au" t={f} running={1} />
      <BeltBoxes f={f} running={1.4} n={8} />
      <Cast who="worker" pose={act(f, [[s22, 'carry', 'smiling']])} at={P(260, FL, 1.0)} f={f} />
      <Cast who="coder" pose={act(f, [[s22, 'type', 'smiling'], [runs, 'thumbsUp', 'smiling']])} at={P(800, FL, 1.0)} f={f} flip />
      <g transform={`translate(540 980) scale(${spring(f, runs, 8)})`}>
        <rect x={-110} y={-60} width={220} height={120} rx={20} fill="#22263A" stroke={INK} strokeWidth={6} />
        <circle cx={-50} cy={0} r={30} fill={GREEN} stroke={INK} strokeWidth={4} />
        <Glow id="au-g" x={-50} y={0} r={80} c={GREEN} o={0.6} />
        <text x={30} y={16} textAnchor="middle" fill={GREEN} style={BB(48, 4)}>AUTO</text>
      </g>
      <Grade id="au-g2" tint="#FFB86B" tintO={0.04} vig={0.26} />
    </Shot>
  }

  if (ph === 3) {
    // # raise investment: two investors shake your hand across the map-room desk; a money bag lands
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <MapRoom id="iv" t={f} pins={[1, 0, 0, 0, 0, 0]} />
      <Cast who="investor" pose={act(f, [[raise, 'idle', 'smiling'], [investment, 'handshake', 'smiling']])} at={P(700, FL, 1.12)} f={f} flip />
      <Cast who="investorF" pose={act(f, [[raise, 'present', 'smiling']])} at={P(900, FL, 1.08)} f={f} flip />
      <Cast who="hero" pose={act(f, [[raise, 'idle', 'smiling'], [investment, 'handshake', 'smiling']])} at={P(420, FL, 1.12)} f={f} />
      <Bag x={560} y={1180} s={1.0 * spring(f, investment, 10)} />
      <Grade id="iv-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
    </Shot>
  }

  if (ph === 4) {
    // # or reinvest your profits: coins pour from the profit jar back into the line, and a second line appears
    const second = pop(f, profits, 10)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <TeamFloor id="rv" t={f} running={1} />
      <BeltBoxes f={f} running={1.4} n={8} />
      <Jar x={870} y={1440} s={1.0} fill={1 - 0.6 * pop(f, reinvest, 30)} label="PROFIT" t={f} />
      {Array.from({ length: 10 }, (_, k) => { const a = reinvest + k * 2; const p = fly(f, a, 16, 870, 1180, 200 + (k % 5) * 120, 1180, 220); return f > a && f < a + 16 ? <Coin key={k} x={p.x} y={p.y} s={0.8} r={f * 8} /> : null })}
      {/* a second, new line slides in above */}
      {second > 0 && <g transform={`translate(${lerp(-1080, 0, second)} -330)`}>
        <rect x={0} y={1180} width={1080} height={50} rx={10} fill="#3A3F4C" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 6 }, (_, k) => <TheBox key={k} x={beltX(((f * 0.008 + k / 6) % 1))} y={1180} s={0.3} t={f} />)}
      </g>}
      <Grade id="rv-g" tint="#FFB86B" tintO={0.04} vig={0.26} />
    </Shot>
  }

  // # ph 5: expand into new markets for growth — pins pop up across the world map, routes light up
  const pins = [1, pop(f, expand, 6), pop(f, nw, 6), pop(f, markets, 6), pop(f, markets + 6, 6), pop(f, growth, 6)].map((k, i) => (i === 0 ? 1 : spring(f, [0, expand, nw, markets, markets + 6, growth][i], 8) * (k > 0 ? 1 : 0)))
  return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.04, clamp01((f - expand) / 60)) }}>
    <MapRoom id="mp" t={f} pins={pins} />
    <Cast who="hero" pose={act(f, [[expand, 'point', 'smiling'], [growth, 'celebrate', 'smiling']])} at={P(540, FL, 1.08)} f={f} />
    <Grade id="mp-g" tint="#FFB86B" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ ENDING (s23 – s24)
// # the hilltop: all eight stones glow up the slope to the tower, which lights up on "Congrats"
const HillTop: React.FC<{ id: string; t: number; lit: number; grow: number }> = ({ id, t, lit, grow }) => (
  <g>
    <Grad id={`${id}-sky`} top="#6FC0F5" mid="#BFE6FF" bottom="#FFF0C8" />
    <Glow id={`${id}-sun`} x={200} y={320} r={360} c={SUN} o={0.8} /><circle cx={200} cy={320} r={80} fill={SUN} />
    {[[260, 240], [760, 380]].map(([cx, cy], k) => <g key={k} transform={`translate(${((t * 0.4 + cx) % 1300) - 150} ${cy})`}><path d="M0 0 Q24 -34 70 -24 Q104 -54 150 -26 Q196 -36 220 0Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>)}
    {[0, 1, 2].map((k) => <Bird key={k} x={((t * 1.6 + k * 90) % 1100)} y={520 + k * 30} s={0.9} t={t} k={k} />)}
    <path d="M0 1120 Q240 960 520 1020 Q760 940 1080 1000 V1300 H0Z" fill={LAV2} stroke={INK} strokeWidth={4} />
    <path d="M0 1920 V1180 Q300 1060 600 1100 Q860 1060 1080 1120 V1920Z" fill={HILL} stroke={INK} strokeWidth={5} />
    <path d="M0 1920 V1300 Q300 1220 560 1260 Q800 1300 1080 1240 V1920Z" fill={HILL2} opacity={0.5} />
    {Array.from({ length: 30 }, (_, k) => { const gx = rnd(k, 91) * 1080, gy = 1150 + rnd(k, 92) * 760; return <g key={k}><path d={`M${gx} ${gy} q5 -18 10 0 q5 -16 10 0`} stroke={HILL3} strokeWidth={4} fill="none" />{k % 3 === 0 && <circle cx={gx + 8} cy={gy - 14} r={6} fill={[CORAL, '#FFFFFF', GOLD][(k / 3) % 3]} />}</g> })}
    {/* the tower, a second wing grows beside it */}
    {grow > 0 && <g transform={`translate(890 1120) scale(${0.55} ${0.55 * grow})`}><Tower x={0} y={0} lit={1} id={`${id}-tw2`} t={t} /></g>}
    <Tower x={640} y={1110} s={0.95} lit={lit} id={`${id}-tw`} t={t} />
    {/* all eight stones, glowing up the hill */}
    {[[440, 1840, 1.2], [600, 1700, 1.0], [460, 1590, 0.85], [580, 1500, 0.72], [470, 1420, 0.6], [560, 1350, 0.5], [490, 1290, 0.42], [560, 1236, 0.36]].reverse().map(([x, y, s], i) => <Stone key={i} x={x} y={y} s={s} n={8 - i} lit={1} id={`${id}-st${i}`} t={t} />)}
  </g>
)
const EnEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s23 = c('s23'), now = c('s23:now'), have = c('s23:have'), business = c('s23:business'), keeps = c('s23:keeps'), growing = c('s23:growing'), without = c('s23:without')
  const s24 = c('s24'), follow = c('s24:follow'), insights = c('s24:insights')
  const lit = pop(f, s23 + 2, 12)
  const pose = act(f, [[s23, 'celebrate', 'smiling'], [now, 'taDa', 'smiling'], [business, 'holdUp', 'smiling'], [keeps, 'leanBack', 'smiling'], [growing, 'relax', 'smiling'], [s24, 'waveA', 'smiling', 'waveB', 10]])
  const sitting = f >= keeps && f < s24
  const hero = P(sitting ? 300 : 300, FL - (sitting ? 0 : 0), 1.12)
  const hp = handOf(pose, hero)
  return <Shot cam={{ x: 540, y: 960, z: lerp(1, 1.04, clamp01((f - s23) / 120)) }}>
    <HillTop id="end" t={f} lit={lit} grow={tw(f, growing, 30)} />
    {/* fireworks on "Congrats" */}
    {[[300, 420], [800, 360], [560, 220]].map(([x, y], k) => { const k0 = s23 + k * 6; const t = clamp01((f - k0) / 24); return f > k0 && t < 1 ? <g key={k} transform={`translate(${x} ${y})`} opacity={1 - t}>{Array.from({ length: 12 }, (_, j) => <circle key={j} cx={Math.cos(j * 0.524) * 140 * t} cy={Math.sin(j * 0.524) * 140 * t} r={10} fill={[GOLD, CORAL, BLUE, GREEN][(j + k) % 4]} />)}</g> : null })}
    {/* confetti */}
    {f > s23 && Array.from({ length: 40 }, (_, k) => { const x = rnd(k, 2) * 1080 + Math.sin((f - s23) / 9 + k) * 26, y = -40 + ((f - s23) * (5 + rnd(k, 3) * 6) + rnd(k, 4) * 300) % 1700; return <rect key={k} x={x} y={y} width={16} height={9} rx={2} fill={[GOLD, GREEN, CORAL, BLUE, PLUM][k % 5]} transform={`rotate(${(f - s23) * 6 + k * 40} ${x} ${y})`} /> })}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the notebook with every box ticked, held up on "business" */}
    {f >= business && f < keeps && <Notebook x={hp.x + 20} y={hp.y - 60} s={0.8 * spring(f, business, 8)} ticks={8} />}
    <StepPill x={300} y={560} text="CONGRATS!" k={spring(f, s23, 10) * (1 - pop(f, keeps, 8))} size={78} />
    <Sparkles x={500} y={300} w={300} h={600} t={f} n={10} c={GOLD} o={lit} />
    <Grade id="end-g" tint="#FFB86B" tintO={0.05} vig={0.26} />
  </Shot>
}

export const ENTX_D = [
  makePiece('en-step6', 'Entrepreneur step six: step card; a big GROWTH ENGINE machine turns one customer into four; your customer brings a friend to the stall and both open gift boxes; people walk past a shouting BUY NOW billboard (crossed out) but lean in to a friend',
    { canvas: 'tall', mood: 'light', Component: EnStep6,
      beats: [...beat('s16', ['', 'six', 'build', 'growth', 'engine']), ...beat('s17', ['', 'customers', 'bringing', 'friend', 'people', 'trust', 'friends', 'ads'])],
      scenes: [S('s16', 'hill step six', ['hill', 'stones', 'tower']), S('s16:build', 'growth engine', ['workshop', 'machine', 'gears', 'people']), S('s17', 'bring a friend', ['stall', 'friends', 'gifts']), S('s17:people', 'friends vs ads', ['street', 'billboard', 'group', 'hearts'])],
      sfx: [['s16:six', 'ding', 0.4], ['s16:engine', 'thump', 0.35], ['s17:friend', 'chime', 0.35], ['s17:ads', 'thud', 0.35]] }),
  makePiece('en-step7', 'Entrepreneur step seven: step card; three gears lock together on the wall; a HOW WE DO IT binder with ticked steps for packing, shipping and email; your team runs the line while you wave and leave; alone you run every station, fall asleep and the line stops; with the system the team keeps it growing',
    { canvas: 'tall', mood: 'light', Component: EnStep7,
      beats: [...beat('s18', ['', 'seven', 'build', 'system']), ...beat('s19', ['', 'repeated', 'task', 'step', 'by', 'step#2', 'so', 'team', 'without']), ...beat('s20', ['', 'only', 'works', 'there', 'stops', 'stop', 'systems', 'growing'])],
      scenes: [S('s18', 'hill step seven', ['hill', 'stones', 'tower']), S('s18:build', 'gears', ['workshop', 'pegboard', 'tools', 'garden door', 'gears']), S('s19', 'manual', ['room', 'binder', 'pages', 'pen']), S('s19:so', 'team line', ['factory', 'conveyor', 'team', 'boxes']),
        S('s20', 'alone and stopped', ['factory', 'conveyor', 'pile', 'zzz']), S('s20:systems', 'team growing', ['factory', 'team', 'chart'])],
      sfx: [['s18:seven', 'ding', 0.4], ['s18:system', 'click', 0.4], ['s19:step', 'tick', 0.3], ['s19:step#2', 'tick', 0.3], ['s20:stops', 'thud', 0.4], ['s20:growing', 'chime', 0.35]] }),
  makePiece('en-step8', 'Entrepreneur step eight: step card; your shop grows floor by floor; the line runs on AUTO; investors shake your hand and a money bag lands; profit coins pour back in and a second line slides in; pins pop up across the world map',
    { canvas: 'tall', mood: 'light', Component: EnStep8,
      beats: [...beat('s21', ['', 'eight', 'scale', 'up']), ...beat('s22', ['', 'runs', 'raise', 'investment', 'reinvest', 'profits', 'expand', 'new', 'markets', 'growth'])],
      scenes: [S('s21', 'hill step eight', ['hill', 'stones', 'tower']), S('s21:scale', 'shop grows', ['street', 'shop floors', 'sign']), S('s22', 'auto line', ['factory', 'conveyor', 'auto light']), S('s22:raise', 'investors', ['map room', 'desk', 'investors', 'bag']),
        S('s22:reinvest', 'reinvest', ['factory', 'jar', 'coins', 'second line']), S('s22:expand', 'world pins', ['map room', 'map', 'pins', 'globe'])],
      sfx: [['s21:eight', 'ding', 0.4], ['s21:up', 'riser', 0.35], ['s22:investment', 'cash', 0.4], ['s22:profits', 'coin', 0.35], ['s22:new', 'pop', 0.3], ['s22:markets', 'pop', 0.3]] }),
  makePiece('en-end', 'Entrepreneur ending: on the hilltop all eight stones glow and the YOUR BUSINESS tower lights up with fireworks and confetti (CONGRATS!); you hold up the notebook with all eight ticked; a second tower wing grows while you relax on a bench; you wave goodbye',
    { canvas: 'tall', mood: 'light', Component: EnEnd,
      beats: [...beat('s23', ['', 'now', 'business', 'keeps', 'growing']), ...beat('s24', ['', 'insights'])],
      scenes: [S('s23', 'hilltop tower lit', ['hill', 'eight stones', 'tower', 'fireworks', 'confetti', 'second tower'])],
      sfx: [['s23', 'chime', 0.5], ['s23:keeps', 'softpop', 0.3]] }),
]
