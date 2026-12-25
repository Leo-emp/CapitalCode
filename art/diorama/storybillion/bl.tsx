// ============================================================
// STORY SHORT — "How to Build a Billion-Dollar Business in 8 Steps" (owner script 2026-12-06,
// job 20261206-1926_how-to-build-a-billion-dollar-business-in-8-steps). Drew Houston's Dropbox story, step by step,
// with "Your move" beats acted by YOU (our usual hero). Cast: hero (you), blHouston (Drew Houston), blFriendA–D.
// Fresh sets in props.tsx. Every shot is a phrase (1.5–4 s), every set dense, faces never covered, cast full-body.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Crowd, type At } from '../story/kit'
import {
  SW, INK, BLUE, SUN, CORAL, MINT, GOLD, RED, GREEN, PINK, LILAC, TEAL, Glow, BB, rr,
  USB, Laptop, Folder, OpenBox, CashPile, Bulb, NoCross, Notebook, WeekStrip, IconBubble, Coin,
  CityStreet, HomeOffice, HomeDesk, DevRoom, DevDesk, Cafe, CafeTable, Plaza, HQ, DaySky, Tree, BackTable, CafeChair, DeskChair, PotPlant,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))

// # small sparkle burst
export const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
// # a thought cloud holding a picture
export const Thought: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-220 40 Q-260 -40 -180 -80 Q-170 -170 -60 -160 Q0 -230 90 -170 Q200 -190 210 -90 Q280 -40 220 40 Q200 110 100 100 Q20 150 -60 110 Q-180 130 -220 40 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <circle cx={-170} cy={170} r={26} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={-210} cy={240} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <g transform="translate(0 -30)">{children}</g>
  </g>
)
// # the giant eight-step staircase up to the HQ: steps rise left → right; returns the top-centre of step i (0-based)
export const STEP = { x0: 120, y0: 1600, w: 118, h: 96 }
export const stepTop = (i: number) => ({ x: STEP.x0 + i * STEP.w + STEP.w / 2, y: STEP.y0 - (i + 1) * STEP.h })
export const Staircase: React.FC<{ glow?: number; lit?: number }> = ({ glow = -1, lit = 8 }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => { const x = STEP.x0 + i * STEP.w, top = STEP.y0 - (i + 1) * STEP.h
      return <g key={i} opacity={i < lit ? 1 : 0.25}>
        <rect x={x} y={top} width={STEP.w + 2} height={STEP.y0 - top + 320} fill={['#FFE2A8', '#FFD48A'][i % 2]} stroke={INK} strokeWidth={6} />
        <rect x={x} y={top} width={STEP.w + 2} height={22} fill={i === glow ? SUN : '#FFF2D0'} stroke={INK} strokeWidth={5} />
        <circle cx={x + STEP.w / 2} cy={top + 62} r={30} fill={i === glow ? CORAL : BLUE} stroke={INK} strokeWidth={5} />
        <text x={x + STEP.w / 2} y={top + 76} textAnchor="middle" fill="#FFFFFF" style={BB(42)}>{i + 1}</text>
      </g> })}
  </g>
)

// ============================================================ HOOK + STEP ONE (s1–s7)
const BlHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), closer = c('s1:closer'), billion = c('s1:billiondollar'), think = c('s1:think')
  const s2 = c('s2'), millions = c('s2:millions'), or2 = c('s2:or'), genius = c('s2:genius'), idea = c('s2:idea')
  const s3 = c('s3'), forgotten = c('s3:forgotten'), usb3 = c('s3:usb'), became = c('s3:became'), dropbox = c('s3:dropbox'), a3 = c('s3:a'), worth = c('s3:worth'), billions = c('s3:billions')
  const s4 = c('s4'), eight = c('s4:eight'), took = c('s4:took'), exactly = c('s4:exactly'), you4 = c('s4:you')
  const s5 = c('s5'), find = c('s5:find'), painful = c('s5:painful'), drew = c('s5:drew'), forgetting = c('s5:forgetting'), so5 = c('s5:so'), files = c('s5:files')
  const s6 = c('s6'), week = c('s6:week'), write = c('s6:write'), annoys = c('s6:annoys'), then6 = c('s6:then'), five = c('s6:five'), people6 = c('s6:people')
  const s7 = c('s7'), bothers = c('s7:bothers'), thousands = c('s7:thousands'), feel = c('s7:feel'), pay = c('s7:pay'), solve = c('s7:solve'), that7 = c('s7:that'), idea7 = c('s7:idea')
  const shot = cut(f, [[s1, 'tower'], [s2, 'cash'], [or2, 'bulb'], [s3, 'forgot'], [became, 'box'], [a3, 'worth'], [s4, 'stairs'],
    [s5, 'pain'], [drew, 'home'], [so5, 'files'], [s6, 'week'], [write, 'list'], [then6, 'ask'], [s7, 'nod'], [thousands, 'crowd'], [that7, 'idea']])

  if (shot === 'tower') {
    // # you on a sunny street; the billion-dollar HQ tower far down the avenue glides CLOSER as the line says it
    const near = easeInOut(span(f, closer, closer + 30))
    return <Shot cam={{ x: 540, y: 980, z: lerp(1.0, 1.05, easeInOut(span(f, s1, s2))) }}>
      <CityStreet id="b1" tower={{ x: lerp(760, 700, near), y: 1300, s: lerp(0.5, 0.95, near), lit: pop(f, billion, 12) }} />
      <Cast who="stGuestA" pose={act(f, [[s1, 'walkA', 'neutral', 'walkB', 10]])} at={P(lerp(980, 900, span(f, s1, s2)), 1500, 0.62)} f={f} flip />
      <Cast who="hero" pose={act(f, [[s1, 'lookFar', 'thinking'], [closer, 'point', 'shocked'], [think, 'confident', 'smiling']])} at={P(300, 1720, 1.1)} f={f} />
      <Sparkle x={lerp(760, 700, near)} y={lerp(700, 200, near)} t={span(f, billion, billion + 20)} />
      <Grade id="b1-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'cash' || shot === 'bulb') {
    // # you don't need millions (a cash pile drops in, gets crossed) — or a genius idea (a giant bulb lights, gets crossed)
    return <Shot cam={still()}>
      <HomeOffice id="b2" />
      <HomeDesk x={700} y={1430} w={560} />
      <Laptop x={700} y={1430} s={0.75} back />
      <Cast who="hero" pose={shot === 'cash' ? act(f, [[s2, 'idle', 'neutral'], [millions, 'shrug', 'neutral']]) : act(f, [[or2, 'think', 'thinking'], [idea, 'crossNoA', 'smiling', 'crossNoB', 10]])} at={P(250, 1760, 1.1)} f={f} />
      {shot === 'cash' && <g><g transform={`translate(0 ${lerp(-500, 0, easeOut(span(f, millions - 4, millions + 10)))})`}><CashPile x={720} y={1180} s={0.95} n={10} /></g>
        <NoCross x={720} y={1080} s={1.4} t={span(f, millions + 10, millions + 22)} /></g>}
      {shot === 'bulb' && <g><Bulb x={700} y={900} s={1.6} on={pop(f, genius, 10)} o={pop(f, or2, 8)} />
        <NoCross x={700} y={860} s={1.6} t={span(f, idea + 4, idea + 16)} /></g>}
      <Grade id="b2-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'forgot') {
    // # one programmer's forgotten USB stick: Houston heads out of his flat with his bag; the USB stays behind on the desk, glinting
    const out = easeInOut(span(f, s3 + 4, forgotten + 18))
    return <Shot cam={{ x: lerp(540, 600, easeInOut(span(f, usb3 - 6, usb3 + 12))), y: 1000, z: lerp(1.0, 1.12, easeInOut(span(f, usb3 - 6, usb3 + 14))) }}>
      <DevRoom id="b3" doorOpen={out} />
      <DevDesk x={720} y={1400} />
      <USB x={560} y={1388} s={0.55} r={-8} glint={pop(f, usb3, 6) * (1 - span(f, usb3 + 10, usb3 + 24))} />
      <Cast who="blHouston" pose={act(f, [[s3, 'walkA', 'neutral', 'walkB', 10]])} at={P(lerp(420, 180, out), 1700, 1.05)} f={f} flip />
      <Grade id="b3-g" tint="#E8FFF8" tintO={0.04} vig={0.32} />
    </Shot>
  }
  if (shot === 'box') {
    // # became Dropbox: the USB stick on the desk spins and swells into the open blue box; Houston, back at the desk, beams
    const m = easeInOut(span(f, became, dropbox + 6))
    return <Shot cam={{ x: 640, y: 1040, z: 1.1 }}>
      <DevRoom id="b4" />
      <DevDesk x={720} y={1400} />
      <g opacity={1 - m}><USB x={600} y={1388 - m * 120} s={0.55 + m * 0.4} r={-8 + m * 180} /></g>
      <OpenBox x={600} y={lerp(1300, 1080, m)} s={lerp(0.2, 1.0, m)} o={m} open={easeOut(span(f, dropbox, dropbox + 14))} />
      <Sparkle x={600} y={1100} t={span(f, dropbox, dropbox + 20)} c={BLUE} r={200} />
      <Cast who="blHouston" pose={act(f, [[became, 'shock', 'shocked'], [dropbox, 'celebrate', 'smiling']])} at={P(250, 1720, 1.05)} f={f} />
      <Grade id="b4-g" tint="#E8FFF8" tintO={0.04} vig={0.32} />
    </Shot>
  }
  if (shot === 'worth') {
    // # a company worth billions: the gleaming HQ tower towers over the avenue, gold coins burst up around its box; Houston arms wide in front
    return <Shot cam={{ x: 540, y: lerp(900, 1000, easeInOut(span(f, a3, s4))), z: 1.0 }}>
      <CityStreet id="b5" tower={{ x: 600, y: 1300, s: 1.05, lit: 1, coins: easeOut(span(f, billions - 6, billions + 20)) }} warm />
      <Cast who="stGuestB" pose={act(f, [[a3, 'lookFar', 'shocked']])} at={P(880, 1560, 0.7)} f={f} flip />
      <Cast who="stGuestA" pose={act(f, [[a3, 'point', 'smiling']])} at={P(130, 1540, 0.68)} f={f} />
      <Cast who="blHouston" pose={act(f, [[a3, 'confident', 'smiling'], [worth, 'taDa', 'smiling']])} at={P(420, 1740, 1.1)} f={f} />
      <Grade id="b5-g" tint="#FFE2B0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'stairs') {
    // # the eight steps he took: a giant numbered staircase rises to the HQ; Houston climbs a step per beat; YOU arrive at the foot
    const climb = clamp01(span(f, eight, took + 10)) * 7
    const ci = Math.min(7, Math.floor(climb)), ct = climb - ci, a = stepTop(Math.max(0, ci - 1)), b = stepTop(ci)
    const hx = ci === 0 ? lerp(stepTop(0).x - 30, b.x, ct) : lerp(a.x, b.x, ct), hy = ci === 0 ? b.y : lerp(a.y, b.y, ct) - Math.sin(ct * Math.PI) * 30
    return <Shot cam={{ x: 540, y: 1000, z: 1.0 }}>
      <DaySky id="b6-sky" h={1700} />
      {([[0, 1000, 150, CORAL], [150, 1120, 130, SUN], [-20, 1240, 200, MINT]] as [number, number, number, string][]).map(([bx, top, w, c], k) => <g key={k}><rect x={bx} y={top} width={w} height={1700 - top} fill={c} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 5 }, (_, r) => <rect key={r} x={bx + 24} y={top + 30 + r * 80} width={w - 48} height={44} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}</g>)}
      <HQ x={900} y={850} s={0.62} lit={1} />
      <rect x={0} y={1600} width={SW} height={320} fill="#EADCC4" />
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1600 L${k * 130 - 80} 1920`} stroke="#D8C8AC" strokeWidth={4} />)}
      <Staircase glow={ci} />
      {/* # handrail along the stair edge + pot plants on alternate steps */}
      <path d={`M${STEP.x0 - 10} ${STEP.y0 - 90} L${STEP.x0 + 8 * STEP.w} ${STEP.y0 - 8 * STEP.h - 90}`} stroke="#3A4050" strokeWidth={10} strokeLinecap="round" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${STEP.x0 + i * STEP.w + 20} ${STEP.y0 - i * STEP.h - 4} V${STEP.y0 - i * STEP.h - 104}`} stroke="#3A4050" strokeWidth={6} />)}
      {[1, 3, 5].map((i) => <PotPlant key={i} x={stepTop(i).x + 40} y={stepTop(i).y + 4} s={0.32} pot={[CORAL, TEAL, SUN][(i - 1) / 2]} />)}
      <Tree x={60} y={1700} s={0.9} />
      <Cast who="blHouston" pose={act(f, [[s4, 'walkA', 'smiling', 'walkB', 9], [took + 10, 'pointUp', 'smiling']])} at={P(hx, hy, 0.62)} f={f} />
      <Cast who="hero" pose={act(f, [[you4, 'lookFar', 'thinking'], [you4 + 14, 'pointUp', 'smiling']])} at={P(lerp(-120, 160, easeOut(span(f, exactly, you4 + 10))), 1780, 0.95)} f={f} />
      <Grade id="b6-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'pain' || shot === 'files') {
    // # find a painful problem: Houston at a café table opens his laptop — his files aren't on it; frustration, then despair
    const gone = shot === 'files' ? easeInOut(span(f, so5, files + 6)) : 0
    return <Shot cam={shot === 'pain' ? { x: 540, y: 1000, z: 1.0 } : { x: 480, y: 1200, z: lerp(1.05, 1.2, easeInOut(span(f, so5, files))) }}>
      <Cafe id="b7" />
      <Cast who="lyBarista" pose={act(f, [[s5, 'present', 'smiling']])} at={P(130, 1330, 0.55)} f={f} />
      <BackTable x={900} y={1430} s={0.62} a={SUN} b={TEAL} />
      <BackTable x={250} y={1440} s={0.55} a={PINK} b={CORAL} />
      <CafeChair x={330} y={1780} s={1.15} />
      <Cast who="blHouston" pose={shot === 'pain' ? act(f, [[s5, 'typeSit', 'neutral'], [find, 'typeSit', 'thinking'], [painful, 'typeSit', 'worried']]) : act(f, [[so5, 'typeSit', 'worried']])} at={P(380, 1780, 1.1)} f={f} />
      <CafeTable x={450} y={1556} s={1.25} />
      <Laptop x={500} y={1520} s={0.62}>
        {[0, 1, 2].map((k) => <Folder key={k} x={70 + k * 80} y={70} s={1} c={[SUN, CORAL, MINT][k]} o={1 - gone} />)}
        {[0, 1, 2].map((k) => <Folder key={`e${k}`} x={70 + k * 80} y={70} s={1} empty o={gone} />)}
        <g opacity={shot === 'pain' ? pop(f, painful, 8) : 1}><rect x={60} y={110} width={180} height={60} rx={8} fill="#FFFFFF" stroke={RED} strokeWidth={4} /><circle cx={90} cy={140} r={16} fill={RED} /><text x={90} y={149} textAnchor="middle" fill="#FFFFFF" style={BB(28)}>!</text><rect x={115} y={128} width={100} height={9} rx={4} fill="#C8D0DC" /><rect x={115} y={146} width={70} height={9} rx={4} fill="#C8D0DC" /></g>
      </Laptop>
      <Grade id="b7-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'home') {
    // # kept forgetting his USB stick: meanwhile, back in his empty flat, the USB stick lies on the desk by the door, alone; the coat hook is empty
    return <Shot cam={{ x: lerp(560, 600, span(f, drew, so5)), y: 1180, z: lerp(1.15, 1.3, easeInOut(span(f, drew, so5))) }}>
      <DevRoom id="b8" />
      <DevDesk x={720} y={1400} />
      <USB x={600} y={1388} s={0.6} r={-8} glint={pop(f, forgetting, 8) * (1 - span(f, forgetting + 10, forgetting + 26))} />
      <Grade id="b8-g" tint="#D8F0FF" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'week' || shot === 'list') {
    // # your move: one week — the wall calendar days cross off; then you write down everything that annoys you, and the annoyances pop up
    const items = ['slow wifi', 'long queues', 'traffic', 'lost keys', 'late bus', 'bank fees', 'spam calls', 'parking', 'bills']
    const lines = shot === 'list' ? clamp01(span(f, write, then6)) * 9 : 0
    return <Shot cam={still()}>
      <HomeOffice id="b9" />
      <WeekStrip x={330} y={shot === 'week' ? 780 : 520} s={shot === 'week' ? 1.0 : 0.7} done={shot === 'week' ? clamp01(span(f, week - 4, write)) * 7 : 7} />
      <HomeDesk x={720} y={1430} w={560} />
      <Notebook x={shot === 'list' ? 640 : 760} y={shot === 'list' ? 1360 : 1390} s={shot === 'list' ? 0.95 : 0.6} r={-4} lines={lines} items={items} />
      {shot === 'list' && <g>
        <IconBubble x={760} y={900} s={0.9} kind="wifi" o={pop(f, write + 6, 8)} flip />
        <IconBubble x={500} y={760} s={0.85} kind="queue" o={pop(f, annoys - 4, 8)} />
        <IconBubble x={880} y={660} s={0.8} kind="traffic" o={pop(f, annoys + 6, 8)} flip />
      </g>}
      <Cast who="hero" pose={shot === 'week' ? act(f, [[s6, 'idle', 'neutral'], [week, 'countOne', 'thinking']]) : act(f, [[write, 'type', 'thinking'], [annoys, 'type', 'angry']])} at={P(340, 1760, 1.1)} f={f} />
      <Grade id="b9-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
    </Shot>
  }
  if (shot === 'ask' || shot === 'nod') {
    // # then ask five people if it annoys them too — in the café, five friends listen; then they all nod "yes"
    const yes = shot === 'nod' ? pop(f, bothers, 8) : 0
    const five5: [string, number, number][] = [['blFriendA', 470, 1660], ['blFriendB', 610, 1640], ['blFriendC', 750, 1660], ['blFriendD', 890, 1640], ['stGuestB', 1010, 1660]]
    return <Shot cam={{ x: 560, y: 1050, z: 1.02 }}>
      <Cafe id="b10" />
      {five5.map(([who, x, y], k) => <Cast key={who} who={who} pose={shot === 'ask' ? act(f, [[s6, 'idle', 'neutral'], [five + k * 3, 'think', 'thinking']]) : act(f, [[s7, 'nodA', 'smiling', 'nodB', 10 + k]])} at={P(x, y, 0.78)} f={f} flip />)}
      {shot === 'nod' && five5.map(([, x, y], k) => <IconBubble key={k} x={x + 10} y={y - 560} s={0.5} kind="yes" o={pop(f, bothers + k * 3, 8)} flip />)}
      <Cast who="hero" pose={shot === 'ask' ? act(f, [[then6, 'explain', 'smiling'], [people6, 'present', 'thinking']]) : act(f, [[s7, 'fistPump', 'smiling']])} at={P(220, 1740, 1.05)} f={f} />
      {shot === 'ask' && <IconBubble x={330} y={1020} s={0.8} kind="q" o={pop(f, people6 - 4, 8)} />}
      <Grade id="b10-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
      <g opacity={yes * 0}>{/* (yes bubbles above) */}</g>
    </Shot>
  }
  if (shot === 'crowd') {
    // # thousands probably feel it, and would pay to solve it: the plaza fills with people — rows of them raise cash
    const fill = easeOut(span(f, thousands - 4, feel))
    return <Shot cam={{ x: 540, y: lerp(1100, 1000, fill), z: lerp(1.15, 1.0, fill) }}>
      <Plaza id="b11" />
      {[[1150, 0.4, 24], [1250, 0.47, 20], [1370, 0.55, 17], [1500, 0.64, 14], [1640, 0.74, 12]].map(([y, s, n], row) => <g key={row} opacity={clamp01(fill * 5 - row * 0.6)}>
        <Crowd n={n} x0={-20} x1={1100} y={y} s={s} colors={[CORAL, BLUE, SUN, MINT, LILAC, PINK, TEAL]} o={1} />
        {Array.from({ length: Math.ceil(n / 2) }, (_, k) => { const x = -20 + (1120 * (k * 2 + 0.5)) / n, up = pop(f, pay + row * 2 + (k % 3) * 2, 8)
          return <g key={k} opacity={up} transform={`translate(${x} ${y - (300 + 60 * up) * s}) scale(${s * 0.55}) rotate(-8)`}><rect x={-60} y={-30} width={120} height={60} rx={6} fill="#8EDC98" stroke={INK} strokeWidth={6} /><text x={0} y={14} textAnchor="middle" fill="#2E7A3E" style={BB(46)}>$</text></g> })}
      </g>)}
      {(['blFriendA', 'stGuestA', 'blFriendB', 'plDad', 'blFriendD', 'stGuestB', 'plMum', 'blFriendC'] as const).map((who, k) => <Cast key={who} who={who}
        pose={act(f, [[thousands, 'idle', 'neutral'], [feel, 'nodA', 'thinking'], [pay + (k % 3) * 3, 'holdUp', 'smiling']])} at={P(70 + k * 135, 1880 - (k % 2) * 50, 0.72)} f={f} flip={k % 2 === 1} o={clamp01(fill * 3 - 1.5)} />)}
      <Grade id="b11-g" tint="#FFE2B0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # that could be your billion-dollar idea: back home, a huge light bulb glows above you; you punch the air
  return <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, that7, that7 + 40))) }}>
    <HomeOffice id="b12" />
    <HomeDesk x={760} y={1430} w={520} />
    <Notebook x={760} y={1390} s={0.6} r={-4} lines={9} items={['slow wifi', 'long queues', 'traffic', 'lost keys', 'late bus', 'bank fees', 'spam calls', 'parking', 'bills']} />
    <Bulb x={400} y={960} s={1.1} on={pop(f, idea7 - 8, 10)} o={pop(f, that7, 8)} />
    <Sparkle x={400} y={920} t={span(f, idea7 - 4, idea7 + 16)} r={220} />
    <Cast who="hero" pose={act(f, [[that7, 'think', 'thinking'], [idea7 - 6, 'celebrate', 'smiling']])} at={P(400, 1760, 1.1)} f={f} />
    <Grade id="b12-g" tint="#FFE2B0" tintO={0.05} vig={0.32} />
  </Shot>
}

export const STORYBILLION = [
  makePiece('bl-hook', 'Story Short (Billion-Dollar Business): you on a sunny street as the billion-dollar HQ tower glides closer; a cash pile and a giant bulb each crossed out; Houston leaves his flat while his USB stick stays on the desk; the stick swells into an open blue box; the HQ tower bursting gold coins; a giant eight-step staircase Houston climbs while you arrive below; Houston at a café, his laptop missing his files; the forgotten USB alone at home; your week calendar crossing off days; your notebook of annoyances; you asking five friends in a café, who nod yes; a plaza filling with thousands holding up cash; a big bulb glowing over you',
    { canvas: 'tall', mood: 'light', Component: BlHook,
      beats: [...beat('s1', ['', 'closer', 'billiondollar', 'think']), ...beat('s2', ['', 'millions', 'or', 'genius', 'idea']),
        ...beat('s3', ['', 'forgotten', 'usb', 'became', 'dropbox', 'a', 'worth', 'billions']), ...beat('s4', ['', 'eight', 'took', 'exactly', 'you']),
        ...beat('s5', ['', 'find', 'painful', 'drew', 'forgetting', 'so', 'files']), ...beat('s6', ['', 'week', 'write', 'annoys', 'then', 'five', 'people']),
        ...beat('s7', ['', 'bothers', 'thousands', 'feel', 'pay', 'solve', 'that', 'idea'])],
      scenes: [S('s1', 'street + tower', ['sky', 'sun', 'clouds', 'far skyline', 'HQ tower', 'shopfronts', 'awnings', 'trees', 'lamp', 'bench', 'hydrant', 'passer-by', 'you']),
        S('s2', 'cash crossed', ['home office', 'window city', 'shelves', 'pinboard', 'desk', 'laptop', 'cash pile', 'red cross', 'you']),
        S('s2:or', 'idea crossed', ['home office', 'desk', 'light bulb', 'red cross', 'you']),
        S('s3', 'forgotten USB', ['dev room', 'door', 'coat rack', 'whiteboard', 'posters', 'shelf', 'monitors', 'USB stick', 'Houston']),
        S('s3:became', 'box', ['dev room', 'desk', 'monitors', 'open blue box', 'Houston']),
        S('s3:a', 'worth billions', ['street', 'HQ tower', 'gold coins', 'passers-by', 'Houston']),
        S('s4', 'eight steps', ['sky', 'HQ tower', 'eight numbered steps', 'tree', 'Houston', 'you']),
        S('s5', 'painful problem', ['café', 'windows', 'menu board', 'counter', 'espresso machine', 'barista', 'customer', 'table', 'laptop', 'error', 'Houston']),
        S('s5:drew', 'USB at home', ['dev room', 'desk', 'monitors', 'USB stick', 'thought cloud']),
        S('s5:so', 'files gone', ['café', 'table', 'laptop', 'empty folders', 'Houston']),
        S('s6', 'one week', ['home office', 'week calendar', 'desk', 'notebook', 'you']),
        S('s6:write', 'annoyances', ['home office', 'notebook list', 'wifi bubble', 'queue bubble', 'traffic bubble', 'you']),
        S('s6:then', 'ask five', ['café', 'five friends', 'question bubble', 'you']),
        S('s7', 'they nod', ['café', 'five friends', 'yes bubbles', 'you']),
        S('s7:thousands', 'thousands', ['plaza', 'bunting', 'fountain', 'facades', 'crowd rows', 'cash raised']),
        S('s7:that', 'your idea', ['home office', 'desk', 'notebook', 'light bulb', 'you'])],
      sfx: [] }),
]
