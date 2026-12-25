// ============================================================
// "Who Actually Creates Money?" — piece mc-central (s7–s10).
// Inside the marble central bank hall the governor walks you in; a big globe ringed by tiny central banks
// (every country has one); the monetary control room with dials and screens; the banknote press printing
// notes; digital reserves appearing on the vault screen; two high-street banks settling a payment by passing
// glowing reserves through the central bank; then you turn on the steps toward the high-street bank: "interesting".
// ============================================================
import React from 'react'
import { lerp, easeInOut, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { INK, FL, Glow, BB, IN, GOLD, GOLD2, CORAL, TEAL, TEAL2, MINT, SKY, SKY2, CREAM, LILAC, GREEN, MARBLE2, WOODL, NoteStack, Digi, Burst, Twinkles, QBubble, Plate, pop, spring, fly, Shade } from './kit'
import { CBHall, CBStreet, BranchBuilding, CBBuilding, DaySky, Plaza, Desk } from './sets'
import { Globe, MiniBank, Dial, Lever, Press, Pipe, Keyboard } from './props'
import { P, beat, S } from './a'

const McCentral: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), central7 = c('s7:central')
  const s8 = c('s8'), every = c('s8:every'), country = c('s8:country'), major = c('s8:major'), managing = c('s8:managing'), monetary = c('s8:monetary')
  const s9 = c('s9'), issue = c('s9:issue'), banknotes = c('s9:banknotes'), create = c('s9:create'), digital = c('s9:digital'), reserves = c('s9:reserves'),
    commercial = c('s9:commercial'), settle = c('s9:settle'), payments = c('s9:payments'), between = c('s9:between')
  const s10 = c('s10'), interesting = c('s10:interesting')
  const shot = cut(f, [[s7, 'hall'], [s8, 'globe'], [managing, 'control'], [s9, 'press'], [create, 'reserves'], [commercial, 'settle'], [s10, 'turn']])

  if (shot === 'hall') {
    // # let's start with central banks: inside the marble hall, the governor strides in and welcomes you
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.1, 1.0, easeInOut(span(f, s7, s8))) }}>
      <CBHall id="b1" />
      <Cast who="nwA" pose={act(f, [[s7, 'walkA', 'smiling', 'walkB', 10], [central7, 'present', 'smiling']])} at={P(lerp(860, 700, span(f, s7, central7)), FL, 1.15)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s7, 'lookFar', 'smiling']])} at={P(300, FL, 1.15)} f={f} />
      <Grade id="b1-g" tint="#FFE6A8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'globe') {
    // # every country has a central bank: a big globe; tiny central-bank temples pop up all around it
    const rot = lerp(0, 120, span(f, s8, managing))
    const pins: [number, number, number][] = [[260, 600, 0], [820, 560, 1], [180, 900, 2], [900, 880, 3], [300, 1220, 4], [790, 1230, 5], [540, 430, 6], [120, 1100, 7], [960, 1100, 8]]
    return <Shot cam={{ x: 540, y: 900, z: lerp(1.0, 1.05, easeInOut(span(f, s8, managing))) }}>
      <CBHall id="b2" />
      <rect x={0} y={0} width={1080} height={1920} fill="#FFF6E4" opacity={0.55} />
      <Globe x={540} y={880} s={1.5} rot={rot} />
      {pins.map(([px, py, k]) => { const at = every + k * 3; return <g key={k}><MiniBank x={px} y={py + 30} s={spring(f, at, 12) * 1.0} o={pop(f, at, 6)} c={[TEAL, CORAL, GOLD, '#5FBFA6', LILAC][k % 5]} />
        <path d={`M${px} ${py + 40} L${lerp(px, 540, 0.25)} ${lerp(py + 40, 880, 0.25)}`} stroke={GOLD2} strokeWidth={5} strokeDasharray="10 10" opacity={pop(f, at + 4, 8)} /></g> })}
      <Cast who="nwA" pose={act(f, [[s8, 'present', 'smiling'], [major, 'explain', 'smiling']])} at={P(870, FL, 1.0)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s8, 'idle', 'shocked'], [country, 'lookFar', 'smiling']])} at={P(200, FL, 1.0)} f={f} />
      <Grade id="b2-g" tint="#FFE6A8" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'control') {
    // # managing its monetary system: the control room — screens of charts, three dials, a big lever; the governor adjusts
    const v = easeInOut(span(f, monetary, s9))
    return <Shot cam={{ x: 540, y: 960, z: 1.02 }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#E6F4F2" />
      <rect x={0} y={0} width={1080} height={180} fill="#CFE6E2" />
      {/* screen wall */}
      {[[60, 260], [400, 260], [740, 260]].map(([sx, sy], k) => <g key={k}><rect x={sx} y={sy} width={280} height={200} rx={12} fill="#24404A" stroke={INK} strokeWidth={6} />
        <path d={`M${sx + 20} ${sy + 160} L${sx + 80} ${sy + 110 + k * 10} L${sx + 140} ${sy + 130 - k * 12} L${sx + 200} ${sy + 70} L${sx + 260} ${sy + 60 + k * 8}`} stroke={['#5FE0A8', GOLD, '#8FD3FF'][k]} strokeWidth={8} fill="none" strokeLinejoin="round" strokeDasharray={`${400 * pop(f, managing + k * 4, 20)} 400`} />
        {[0, 1, 2].map((r) => <rect key={r} x={sx + 20 + r * 60} y={sy + 20} width={40} height={10} rx={5} fill="#4FE0D2" opacity={0.5} />)}</g>)}
      <rect x={220} y={500} width={640} height={60} rx={12} fill={TEAL} stroke={INK} strokeWidth={5} />
      <text x={540} y={545} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>MONETARY CONTROL</text>
      <Dial x={220} y={790} s={0.95} v={lerp(0.4, 0.55, v)} label="RATES" />
      <Dial x={540} y={790} s={0.95} v={lerp(0.3, 0.62, v)} label="MONEY" c={MINT} />
      <Dial x={860} y={790} s={0.95} v={lerp(0.5, 0.5, v)} label="PRICES" c={SKY} />
      {/* console desk */}
      <rect x={60} y={1080} width={960} height={50} rx={10} fill="#8A8496" stroke={INK} strokeWidth={6} />
      <rect x={90} y={1130} width={900} height={300} fill="#B8B2C4" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={130 + k * 60} cy={1105} r={12} fill={[GOLD, '#5FE0A8', CORAL, SKY][k % 4]} stroke={INK} strokeWidth={3} />)}
      <Lever x={760} y={1080} s={1.0} v={v} c={CORAL} />
      <Cast who="nwA" pose={act(f, [[managing, 'type', 'thinking'], [monetary, 'reachDown', 'smiling']])} at={P(560, 1500, 1.1)} f={f} />
      <Cast who="hero" pose={act(f, [[managing, 'idle', 'thinking']])} at={P(200, 1520, 1.05)} f={f} />
      <rect x={0} y={1430} width={1080} height={490} fill="#D6E8E4" />
      <Grade id="b3-g" tint="#E6FFF6" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'press') {
    // # central banks issue banknotes: the press spins, fresh notes slide out onto stacks; a worker wheels a cart of bundles
    const out = lerp(0, 6, span(f, banknotes - 4, create))
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.06, easeInOut(span(f, s9, create))) }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFEFD2" />
      {/* brick-lined print hall: high windows, hanging lamps, shelves of paper rolls */}
      {[160, 540, 920].map((wx) => <g key={wx}><rect x={wx - 110} y={240} width={220} height={300} rx={110} fill="#CDEEFF" stroke={INK} strokeWidth={7} /><path d={`M${wx} 240 V540 M${wx - 110} 400 H${wx + 110}`} stroke={INK} strokeWidth={5} /></g>)}
      {[300, 780].map((lx) => <g key={lx}><path d={`M${lx} 0 V600`} stroke={INK} strokeWidth={4} /><path d={`M${lx - 70} 660 Q${lx} 580 ${lx + 70} 660 Z`} fill={TEAL} stroke={INK} strokeWidth={5} /><Glow id={`b4-l${lx}`} x={lx} y={680} r={240} c="#FFE6A0" o={0.4} /></g>)}
      <rect x={0} y={760} width={1080} height={22} fill={WOODL} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={80 + k * 130} cy={720} r={40} fill={k % 2 ? CREAM : '#E8F6E0'} stroke={INK} strokeWidth={5} />)}
      <rect x={0} y={1380} width={1080} height={540} fill="#D8B88A" />
      {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M0 ${1400 + k * k * 18} H1080`} stroke="#C4A070" strokeWidth={3} />)}
      <Press x={440} y={1300} s={1.25} out={out} spin={lerp(0, 540, span(f, s9, create))} />
      <NoteStack x={860} y={1380} s={0.9} n={Math.round(lerp(3, 9, span(f, banknotes, create)))} />
      <Cast who="worker" pose={act(f, [[s9, 'carryHeavy', 'smiling']])} at={P(lerp(150, 230, span(f, s9, create)), 1560, 1.0)} f={f} />
      <Twinkles x={700} y={1100} w={300} h={260} t={pop(f, banknotes, 14)} c={GOLD} n={6} seed={8} />
      <Grade id="b4-g" tint="#FFE6A8" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'reserves') {
    // # and create digital reserves: the governor types; glowing reserve blocks build up on the big vault screen
    const n = Math.round(lerp(0, 9, span(f, reserves - 4, commercial)))
    return <Shot cam={{ x: 540, y: 940, z: 1.02 }}>
      <CBHall id="b5" />
      <rect x={140} y={420} width={800} height={600} rx={24} fill="#1E4A56" stroke={INK} strokeWidth={8} />
      <rect x={170} y={450} width={740} height={540} rx={14} fill="#246070" />
      <text x={540} y={520} textAnchor="middle" fill="#BFF4EE" style={BB(48, 5)}>RESERVES</text>
      {Array.from({ length: 9 }, (_, k) => <Digi key={k} x={300 + (k % 3) * 240} y={640 + Math.floor(k / 3) * 120} s={k < n ? spring(f, reserves - 4 + k * 3, 10) * 0.9 : 0} o={k < n ? 1 : 0} />)}
      <Glow id="b5-sc" x={540} y={720} r={520} c="#4FE0D2" o={0.25 * pop(f, digital, 12)} />
      <Desk x={600} y={1400} w={620} screen={false} />
      <Keyboard x={600} y={1278} s={1.1} tap={Math.round(lerp(0, 23, span(f, create, commercial))) % 24} />
      <Cast who="nwA" pose={act(f, [[create, 'type', 'smiling']])} at={P(600, 1240, 0.95)} f={f} />
      <Cast who="hero" pose={act(f, [[create, 'idle', 'shocked'], [reserves, 'point', 'smiling']])} at={P(170, FL, 1.05)} f={f} />
      <Grade id="b5-g" tint="#E6FFF6" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'settle') {
    // # that commercial banks use to settle payments between each other: bank A and bank B each keep an account at the
    // central bank; a payment = reserves leave A, pass through the central bank, arrive at B; bankers wave across
    const t = span(f, settle, settle + 60)
    const a2c = fly(f, payments, 20, 220, 1250, 540, 860, 40), c2b = fly(f, between, 20, 540, 860, 860, 1250, 40)
    return <Shot cam={{ x: 540, y: 960, z: 1.0 }}>
      <DaySky id="b6" top="#7CC8F4" bottom="#F2FBFF" />
      <CBBuilding x={540} y={900} s={0.62} sign />
      <Plaza y0={900} c="#E9E2D6" c2="#D2C8B6" />
      <BranchBuilding x={210} y={1420} s={0.55} name="BANK A" />
      <BranchBuilding x={870} y={1420} s={0.55} name="BANK B" c="#FFD9C2" c2={TEAL} />
      <Pipe x0={250} y0={1180} x1={500} y1={880} t={t} on={pop(f, commercial, 14)} n={1} />
      <Pipe x0={580} y0={880} x1={830} y1={1180} t={t + 0.5} on={pop(f, commercial, 14)} n={1} />
      {a2c.t > 0 && a2c.t < 1 && <Digi x={a2c.x} y={a2c.y} s={0.6} />}
      {c2b.t > 0 && c2b.t < 1 && <Digi x={c2b.x} y={c2b.y} s={0.6} />}
      <Burst x={860} y={1250} t={span(f, between + 20, between + 36)} c={GOLD} r={120} />
      <Cast who="tr3" pose={act(f, [[commercial, 'idle', 'smiling'], [settle, 'waveA', 'smiling', 'waveB', 12]])} at={P(130, 1580, 0.85)} f={f} />
      <Cast who="investorF" pose={act(f, [[commercial, 'idle', 'smiling'], [between, 'thumbsUp', 'smiling']])} at={P(950, 1580, 0.85)} f={f} flip />
      <Grade id="b6-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
    </Shot>
  }
  // # but here's where things get interesting: back on the steps, you turn to the busy high-street bank across the road
  const pan = easeInOut(span(f, s10, interesting))
  return <Shot cam={{ x: lerp(380, 700, pan), y: 960, z: 1.12 }}>
    <DaySky id="b7" top="#86CDF6" bottom="#EAF8FF" />
    <CBBuilding x={160} y={1100} s={0.8} sign={false} />
    <BranchBuilding x={900} y={1120} s={0.95} />
    <Plaza y0={1110} c="#EFE3CC" c2="#DCCBAA" />
    {[[760, 'guest'], [1000, 'roomie'], [880, 'coder']].map(([px, w], k) => <Cast key={k} who={w as string} pose={act(f, [[s10, 'walkA', 'smiling', 'walkB', 10 + k * 3]])} at={P((px as number) + lerp(0, k % 2 ? -40 : 40, span(f, s10, s10 + 80)), 1430 + k * 20, 0.8)} f={f} flip={k % 2 === 1} />)}
    <Cast who="hero" pose={act(f, [[s10, 'lookFar', 'thinking'], [interesting, 'point', 'shocked']])} at={P(500, FL, 1.1)} f={f} />
    <QBubble x={680} y={760} s={spring(f, interesting, 14)} o={pop(f, interesting, 8)} ch="!" />
    <Grade id="b7-g" tint="#FFF2C8" tintO={0.04} vig={0.26} />
  </Shot>
}

export const MCM_B = [
  makePiece('mc-central', 'Story Short (who creates money): the governor welcomes you into the marble central bank hall; a big globe ringed by tiny central banks; the monetary control room with RATES / MONEY / PRICES dials and a lever; the banknote press printing notes; glowing digital reserves building up on the vault screen; bank A pays bank B by passing reserves through the central bank; you turn on the steps to the high-street bank, intrigued',
    { canvas: 'tall', mood: 'light', Component: McCentral,
      beats: [...beat('s7', ['', 'central']), ...beat('s8', ['', 'every', 'country', 'major', 'managing', 'monetary']),
        ...beat('s9', ['', 'issue', 'banknotes', 'create', 'digital', 'reserves', 'commercial', 'settle', 'payments', 'between']), ...beat('s10', ['', 'interesting'])],
      scenes: [S('s7', 'hall', ['coffered ceiling', 'chandeliers', 'columns', 'vault door', 'gold seal', 'marble floor', 'governor', 'you']),
        S('s8', 'globe', ['hall', 'globe', 'tiny central banks', 'governor', 'you']),
        S('s8:managing', 'control room', ['chart screens', 'sign', 'three dials', 'console', 'lever', 'governor', 'you']),
        S('s9', 'press', ['arched windows', 'lamps', 'paper rolls', 'press', 'note stacks', 'worker']),
        S('s9:create', 'reserves', ['hall', 'vault screen', 'reserve blocks', 'keyboard', 'governor', 'you']),
        S('s9:commercial', 'settle', ['central bank', 'bank A', 'bank B', 'pipes', 'reserves', 'bankers']),
        S('s10', 'turn', ['central bank', 'high-street bank', 'passers-by', 'you'])],
      sfx: [] }),
]
