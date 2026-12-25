// ============================================================
// SHORTS HOOKS + CTA TEASERS — 2026-11-17 (owner rules r100,
// r102, r103, r104). Four Shorts get a brand-new opening and a
// one-line "next video" teaser at the end. Every hook has its OWN
// world, palette and dramatic first frame (never a calm still,
// never an empty frame), and lands on its stake word:
//   cn-vhook  Why cinema popcorn costs so much  — red-velvet cinema
//   gs-vhook  Your gym sells 22 memberships…     — midnight living room
//   tr-vhook  Why free trials ask for your card — plum "free gift" trap
//   ae-vhook  Why AI uses so much electricity    — electric night city
// CTA teasers: cn-cta (airport food), gs-cta (buffet),
//   tr-cta (loyalty card), ae-cta (Bitcoin power).
// House rules: no camera zoom (things move, the camera doesn't),
// nothing covers anything else, short labels only, safe area
// x 60–940, y 220–1270 (captions live below).
// ============================================================
import React from 'react'
import { expressionAt } from '../../motion/acting'
import { Actor, heldPoint } from '../../rig/Actor'
import { cyclePose, mixPose, type ExpressionId, type Pose, poseAt, type PoseId } from '../../rig/pose'
import { Label } from '../charts'
import { arc, easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from './tall'

const CX = 500

// ------------------------------------------------------------ shared helpers (same contract as the other Shorts)
// # visible from a to b with clean fades (gone by b)
export const win = (f: number, a: number, b: number, d = 6) => on(f, a, d) * (1 - easeOut(span(f, b - d, b)))
// # one headline slot at the top; each line holds until the next one's cue
export type Head = [at: number, text: string, color?: string, size?: number]
export const Headline: React.FC<{ f: number; lines: Head[]; until?: number; y?: number }> = ({ f, lines, until = 9e9, y = 300 }) => (
  <g>{lines.map(([a, text, color, size], k) => {
    const b = k + 1 < lines.length ? lines[k + 1][0] : until
    const o = on(f, a, 6) * (1 - easeOut(span(f, b - 6, b)))
    return o > 0.001 && text ? <g key={k} transform={`translate(${CX} ${y}) scale(${0.94 + 0.06 * on(f, a, 8)})`}><Label x={0} y={0} text={text} size={size ?? 110} font="Bebas Neue" color={color ?? '#FFF3DC'} o={o} /></g> : null
  })}</g>
)
// # acting: [at, pose, face, loopPose?, period?]
export type Beat = [at: number, pose: PoseId, face?: ExpressionId, loop?: PoseId, period?: number]
const posed = (f: number, beats: Beat[]): Pose => {
  const base = poseAt(f, 30, beats.map(([at, p]) => [at, p] as [number, PoseId]))
  const cur = beats.filter((b) => b[0] <= f).pop()
  if (!cur || !cur[3]) return base
  return mixPose(base, cyclePose(f, cur[1], cur[3], cur[4] ?? 16), on(f, cur[0], 10))
}
export const Person: React.FC<{ f: number; who: string; beats: Beat[]; x: number; y: number; s?: number; flip?: boolean; o?: number }> = ({ f, who, beats, x, y, s = 1, flip, o = 1 }) => {
  const p = posed(f, beats), ex = expressionAt(f, beats.map(([at, pose, face]) => ({ at, pose, expression: face })))
  return o > 0.001 ? <g opacity={o}><Actor who={who} pose={p} expression={ex.expression} blend={ex.from ? { from: ex.from, mix: ex.mix! } : undefined} x={x} y={y} scale={s} frame={f} flip={flip} life={3} /></g> : null
}
export const hand = (f: number, beats: Beat[], x: number, y: number, s = 1, flip = false) => heldPoint(posed(f, beats), { x, y, scale: s }, flip)
// # a full-canvas vertical gradient backdrop
export const Sky: React.FC<{ id: string; top: string; bottom: string }> = ({ id, top, bottom }) => (
  <g><defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect x={0} y={0} width={W} height={H} fill={`url(#${id}-sky)`} /></g>
)
// # a gold coin with a $
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.3 + 0.7 * Math.abs(Math.cos(spin)))} ${s})`} opacity={o}>
    <circle r={36} fill={P.gold} stroke={P.goldD} strokeWidth={5} /><text y={14} textAnchor="middle" fill={P.goldD} style={{ font: '400 42px "Bebas Neue"' }}>$</text>
  </g>
)
// # a burst of coins flying from a to b, one every `gap` frames from `at`
export const CoinStream: React.FC<{ f: number; at: number; n: number; a: { x: number; y: number }; b: { x: number; y: number }; gap?: number; d?: number; lift?: number; s?: number }> = ({ f, at, n, a, b, gap = 3, d = 16, lift = 200, s = 0.7 }) => (
  <g>{Array.from({ length: n }, (_, k) => {
    const t = easeInOut(span(f, at + k * gap, at + k * gap + d))
    if (t <= 0 || t >= 1) return null
    const p = arc(a, b, t, lift + (k % 3) * 40)
    return <Coin key={k} x={p.x} y={p.y} s={s} spin={t * 9 + k} />
  })}</g>
)
// # red flash for a stake word
export const Flash: React.FC<{ f: number; at: number; col?: string; k?: number }> = ({ f, at, col = '#FF3B3B', k = 0.22 }) => (
  <rect x={0} y={0} width={W} height={H} fill={col} opacity={k * Math.max(0, on(f, at, 2) - on(f, at + 4, 8))} />
)

// ============================================================ 1) POPCORN — "the red-velvet cinema"
// s1 "You've probably felt ripped off buying popcorn at the cinema."  s2 "It's just corn and salt, so why does it cost so much?"
// s3 "Because almost half of your ticket goes to the film studio, and your popcorn is what keeps the cinema alive."
// s3a "Here's the secret behind that price."
const VELVET = '#8E1B2C', VELVET2 = '#5C0F1C', MARQ = '#F5C451', BUTTER = '#FFE7A3'
// # a striped popcorn bucket overflowing with fluffy popcorn (base at y=0)
const Bucket: React.FC<{ x: number; y: number; s?: number; f: number; tilt?: number }> = ({ x, y, s = 1, f, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={22} fill="#000" opacity={0.35} />
    <clipPath id={`bk-clip-${x}`}><path d="M-190 -420 L190 -420 L150 0 L-150 0 Z" /></clipPath>
    <path d="M-190 -420 L190 -420 L150 0 L-150 0 Z" fill="#FFFFFF" />
    <g clipPath={`url(#bk-clip-${x})`}>{[-4, -2, 0, 2, 4].map((k) => <path key={k} d={`M${k * 44 - 22} -430 L${k * 44 + 22} -430 L${k * 36 + 18} 10 L${k * 36 - 18} 10 Z`} fill="#E0303F" />)}</g>
    <path d="M-190 -420 L190 -420" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
    {/* # the popcorn dome: puffy kernels, gently jostling */}
    {Array.from({ length: 22 }, (_, k) => {
      const px = -170 + ((k * 73) % 340), py = -440 - ((k * 37) % 120) + Math.sin(f / 6 + k) * 4
      return <g key={k}><circle cx={px} cy={py} r={34 + (k % 3) * 6} fill={BUTTER} /><circle cx={px - 8} cy={py - 8} r={12} fill="#FFFFFF" opacity={0.7} /></g>
    })}
    <path d="M-150 -380 L-130 -40" stroke="#FFFFFF" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
  </g>
)
// # a cinema ticket (half = 0 whole, 1 torn in two halves that drift apart)
const Ticket: React.FC<{ x: number; y: number; s?: number; tear?: number; o?: number }> = ({ x, y, s = 1, tear = 0, o = 1 }) => {
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * 70 * tear} ${side * 18 * tear}) rotate(${side * 10 * tear})`}>
      <clipPath id={`tk-${side}-${x}`}><rect x={side < 0 ? -200 : 0} y={-90} width={200} height={180} /></clipPath>
      <g clipPath={`url(#tk-${side}-${x})`}>
        <path d="M-190 -80 H190 V-20 A20 20 0 0 0 190 20 V80 H-190 V20 A20 20 0 0 0 -190 -20 Z" fill={MARQ} stroke="#B8862A" strokeWidth={4} />
        <text x={0} y={22} textAnchor="middle" fill={VELVET2} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 6 }}>ADMIT ONE</text>
      </g>
    </g>
  )
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{half(-1)}{half(1)}</g>
}
// # the cinema building: a marquee with bulbs that light up when it's "alive"
const Cinema: React.FC<{ x: number; y: number; s?: number; alive?: number; f: number }> = ({ x, y, s = 1, alive = 0, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-430} width={460} height={430} fill="#3A1420" />
    <rect x={-250} y={-470} width={500} height={60} fill={VELVET} />
    <rect x={-200} y={-380} width={400} height={110} rx={10} fill="#1A0A0E" stroke={MARQ} strokeWidth={6} />
    <text x={0} y={-308} textAnchor="middle" fill={alive > 0.5 ? MARQ : '#6B4A2A'} style={{ font: '400 70px "Bebas Neue"', letterSpacing: 8 }}>CINEMA</text>
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-190 + k * 34.5} cy={-392} r={8} fill={MARQ} opacity={0.25 + 0.75 * alive * (0.6 + 0.4 * Math.sin(f / 3 + k))} />)}
    {Array.from({ length: 12 }, (_, k) => <circle key={'b' + k} cx={-190 + k * 34.5} cy={-258} r={8} fill={MARQ} opacity={0.25 + 0.75 * alive * (0.6 + 0.4 * Math.cos(f / 3 + k))} />)}
    <rect x={-80} y={-200} width={160} height={200} fill="#12060A" /><rect x={-80} y={-200} width={160} height={200} fill={MARQ} opacity={0.25 * alive} />
  </g>
)
// # the film studio: a big film reel on a stand
const Reel: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 L0 -150 L60 0 Z" fill="#2A2A33" />
    <g transform={`translate(0 -190) rotate(${f * 2})`}>
      <circle r={130} fill="#3B3B46" stroke="#9EA3B5" strokeWidth={8} />
      {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={Math.cos(k * Math.PI / 3) * 74} cy={Math.sin(k * Math.PI / 3) * 74} r={30} fill="#16161C" />)}
      <circle r={22} fill="#9EA3B5" />
    </g>
    <text x={0} y={50} textAnchor="middle" fill="#E8E8F0" style={{ font: '400 46px "Bebas Neue"', letterSpacing: 4 }}>FILM STUDIO</text>
  </g>
)
const CnHook: React.FC<PieceProps> = ({ f, c }) => {
  const ripped = c('s1:ripped'), popcorn = c('s1:popcorn'), cinema = c('s1:cinema')
  const s2 = c('s2'), corn = c('s2:corn'), salt = c('s2:salt'), why = c('s2:why'), much = c('s2:much')
  const s3 = c('s3'), half = c('s3:half'), ticket = c('s3:ticket'), studio = c('s3:studio'), popcorn3 = c('s3:popcorn'), alive = c('s3:alive')
  const s3a = c('s3a'), secret = c('s3a:secret'), price = c('s3a:price')
  const A = win(f, -10, s2), B = win(f, s2, s3), Cc = win(f, s3, s3a), D = on(f, s3a, 6)
  // # A: frame 0 = a giant bucket under the projector beam, kernels popping out; your wallet tears open on "ripped"
  const rip = easeOut(span(f, ripped, ripped + 10))
  const youA: Beat[] = [[0, 'hold', 'smiling'], [ripped, 'shock', 'shocked'], [cinema, 'despair', 'worried']]
  const hpA = hand(f, youA, 230, 1250, 0.7)
  // # B: tiny corn kernel + salt shaker; a giant ? price tag swings over the bucket
  // # C: the ticket tears; the left half flies to the studio, the right half stays; the popcorn bucket holds up the cinema
  const tear = easeOut(span(f, half, half + 10))
  const fly = easeInOut(span(f, studio - 10, studio + 8))
  const hold = easeOut(span(f, popcorn3 - 4, popcorn3 + 12))
  const lit = on(f, alive, 8)
  // # D: velvet curtains close in, then part on "secret" to show the bucket glowing gold
  const shut = easeInOut(span(f, s3a, s3a + 10)) * (1 - easeInOut(span(f, secret, secret + 14)))
  return (
    <g>
      <TallStage id="cvh" f={f} />
      <Sky id="cvh" top="#2A0A12" bottom="#0B0306" />
      {/* # the projector beam over everything in the cinema */}
      <path d="M1080 120 L-40 640 L-40 1120 Z" fill="#FFF6DA" opacity={0.07 + 0.02 * Math.sin(f / 5)} />
      {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={(k * 97 + f * 3) % 1080} cy={420 + ((k * 61) % 500) - ((k * 97 + f * 3) % 1080) * 0.35} r={3} fill="#FFF6DA" opacity={0.35} />)}
      {/* # cinema seats at the bottom (a row of red seat backs) */}
      {Array.from({ length: 7 }, (_, k) => <rect key={k} x={40 + k * 140} y={1200} width={120} height={120} rx={26} fill={VELVET2} />)}
      <g opacity={A}>
        {/* # popped kernels bursting up out of the bucket non-stop */}
        {Array.from({ length: 14 }, (_, k) => { const t = ((f + k * 9) % 40) / 40; const p = arc({ x: 600, y: 760 }, { x: 600 + ((k * 71) % 400) - 200, y: 860 }, t, 380); return <circle key={k} cx={p.x} cy={p.y} r={20} fill={BUTTER} opacity={1 - t * 0.5} /> })}
        <Bucket x={600} y={1190} s={1.05} f={f} tilt={Math.sin(f / 10) * 2} />
        <Person f={f} who="buyer" beats={youA} x={230} y={1250} s={0.7} />
        {/* # your wallet rips in two on "ripped" — notes fly into the bucket */}
        <g transform={`translate(${hpA.x} ${hpA.y - 20})`}>
          <g transform={`translate(${-40 * rip} 0) rotate(${-25 * rip})`}><clipPath id="cvh-wl"><rect x={-140} y={-140} width={140} height={280} /></clipPath><g clipPath="url(#cvh-wl)"><Prop id="wallet" x={0} y={0} size={190} f={f} /></g></g>
          <g transform={`translate(${40 * rip} 0) rotate(${25 * rip})`}><clipPath id="cvh-wr"><rect x={0} y={-140} width={140} height={280} /></clipPath><g clipPath="url(#cvh-wr)"><Prop id="wallet" x={0} y={0} size={190} f={f} /></g></g>
        </g>
        {f >= ripped && <CoinStream f={f} at={ripped + 2} n={9} a={{ x: hpA.x, y: hpA.y - 30 }} b={{ x: 600, y: 760 }} gap={4} d={18} lift={240} />}
        <Flash f={f} at={ripped} />
      </g>
      <g opacity={B}>
        <Bucket x={640} y={1190} s={0.95} f={f} />
        {/* # what's really inside: one corn kernel, one salt shaker — tiny cost */}
        <g opacity={on(f, corn, 6)} transform={`translate(230 ${lerp(760, 720, on(f, corn, 12))}) scale(${pop(f, corn) * 1.4})`}>
          <path d="M0 -70 Q60 -40 48 30 Q30 80 0 80 Q-30 80 -48 30 Q-60 -40 0 -70 Z" fill="#F2B632" stroke="#B9801A" strokeWidth={5} /><path d="M-16 -40 Q-30 0 -14 50" stroke="#FFE08A" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
        <g opacity={on(f, salt, 6)} transform={`translate(230 ${lerp(1040, 1000, on(f, salt, 12))}) scale(${pop(f, salt) * 1.2})`}>
          <rect x={-46} y={-80} width={92} height={150} rx={20} fill="#E8EEF5" stroke="#9AA6B8" strokeWidth={5} /><path d="M-46 -60 Q0 -110 46 -60 Z" fill="#9AA6B8" />{[-18, 0, 18].map((d) => <circle key={d} cx={d} cy={-74} r={5} fill="#5A6578" />)}
          <text y={30} textAnchor="middle" fill="#5A6578" style={{ font: '400 56px "Bebas Neue"' }}>SALT</text>
        </g>
        {/* # the price tag with question marks crashes down onto the bucket */}
        <g opacity={on(f, why, 6)} transform={`translate(700 ${lerp(300, 560, easeOut(span(f, why, why + 10)))}) rotate(${-8 + Math.sin(f / 4) * 5 * (1 - on(f, much, 10))}) scale(${1 + 0.15 * on(f, much, 8)})`}>
          <path d="M-170 0 L-120 -100 H170 V100 H-120 Z" fill="#FFF3DC" stroke="#B8862A" strokeWidth={5} /><circle cx={-116} cy={0} r={14} fill={VELVET2} />
          <text x={30} y={40} textAnchor="middle" fill={VELVET} style={{ font: '400 128px "Bebas Neue"' }}>$??</text>
        </g>
      </g>
      <g opacity={Cc}>
        {/* # the ticket tears in half; the left half flies off to the film studio */}
        <g transform={`translate(${lerp(0, -90, fly)} ${lerp(0, 160, fly)})`} opacity={1 - on(f, popcorn3, 8)}>
          <Ticket x={CX + 60} y={560} s={1.1 * pop(f, s3)} tear={tear} />
        </g>
        <g opacity={on(f, ticket, 6) * (1 - on(f, popcorn3, 8))}><Reel x={250} y={1180} s={pop(f, ticket) * 1.1} f={f} /></g>
        {/* # the cinema, propped up on a giant popcorn bucket — the marquee comes alive on "alive" */}
        <g opacity={on(f, popcorn3 - 4, 8)}>
          <Cinema x={CX + 20} y={lerp(960, 900, hold)} s={0.95} alive={lit} f={f} />
          <Bucket x={CX + 20} y={1220} s={lerp(0.4, 0.95, hold) * 0.8} f={f} />
        </g>
      </g>
      <g opacity={D}>
        <Bucket x={CX + 20} y={1190} s={1.05} f={f} />
        <ellipse cx={CX + 20} cy={760} rx={lerp(100, 360, on(f, secret, 14))} ry={lerp(100, 420, on(f, secret, 14))} fill={MARQ} opacity={0.25 * on(f, secret, 10)} />
        {/* # the velvet curtains: close in, then part on "secret" */}
        <rect x={lerp(-560, -40, shut)} y={0} width={600} height={1500} fill={VELVET} />
        <rect x={lerp(1040, 520, shut)} y={0} width={600} height={1500} fill={VELVET} />
        {[0, 1, 2, 3].map((k) => <g key={k}><path d={`M${lerp(-560, -40, shut) + 120 + k * 120} 0 V1500`} stroke={VELVET2} strokeWidth={18} /><path d={`M${lerp(1040, 520, shut) + 120 + k * 120} 0 V1500`} stroke={VELVET2} strokeWidth={18} /></g>)}
        <g opacity={on(f, price, 6)}><Coin x={CX + 220} y={560} s={1.3 * pop(f, price)} spin={0} /></g>
      </g>
      <Headline f={f} lines={[[ripped, 'RIPPED OFF', '#FF5A5A', 140], [s2, '', '#FFF3DC'], [why, 'SO WHY?', '#FFF3DC', 140], [half, 'HALF → THE STUDIO', '#FFF3DC', 104], [alive, 'KEEPS IT ALIVE', MARQ, 120], [secret, 'THE SECRET', '#FFF3DC', 140]]} />
      <Vignette id="cvh" w={W} h={H} />
    </g>
  )
}
// # CTA: the airport gate — a plane outside the window, a tiny sandwich on a huge price tag
const CnCta: React.FC<PieceProps> = ({ f, c }) => {
  const next = c('cta:next'), food = c('cta:food'), airport = c('cta:airport'), much = c('cta:much'), follow = c('cta:follow')
  return (
    <g>
      <TallStage id="ccta" f={f} />
      <Sky id="ccta" top="#F7B27A" bottom="#5B6FA8" />
      {/* # the big gate window with a plane taxiing past */}
      <rect x={60} y={420} width={880} height={480} rx={20} fill="#9FC7EC" stroke="#3B4A6B" strokeWidth={14} />
      {[0, 1, 2].map((k) => <rect key={k} x={60 + (k + 1) * 220} y={420} width={12} height={480} fill="#3B4A6B" />)}
      <g transform={`translate(${lerp(1100, 300, easeInOut(span(f, next, much + 20)))} 700)`} opacity={on(f, next, 6)}>
        <path d="M-260 0 Q-260 -50 -200 -50 H200 Q270 -50 280 0 Q270 40 200 40 H-200 Q-260 40 -260 0 Z" fill="#FFFFFF" stroke="#3B4A6B" strokeWidth={5} />
        <path d="M-60 0 L40 -170 L90 -170 L40 0 Z" fill="#DDE6F2" stroke="#3B4A6B" strokeWidth={5} /><path d="M-230 -40 L-260 -150 L-200 -150 L-170 -40 Z" fill={P.coral} />
        {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={-140 + k * 50} cy={-12} r={10} fill="#6E8FC4" />)}
      </g>
      <rect x={0} y={900} width={W} height={420} fill="#2E3A5C" />
      {/* # the café counter: one small sandwich, one giant price tag */}
      <rect x={380} y={1000} width={560} height={40} rx={10} fill="#C98B5A" /><rect x={400} y={1040} width={520} height={220} fill="#8A5A3A" />
      <g opacity={on(f, food, 6)} transform={`translate(560 985) scale(${pop(f, food)})`}>
        <path d="M-70 0 L70 0 L0 -80 Z" fill="#F2D19B" stroke="#B88A4A" strokeWidth={5} /><path d="M-60 -6 L60 -6" stroke="#6CC46C" strokeWidth={10} />
      </g>
      <g opacity={on(f, much, 6)} transform={`translate(800 ${lerp(760, 880, easeOut(span(f, much, much + 10)))}) rotate(-6) scale(${pop(f, much) * 1.1})`}>
        <path d="M-120 0 L-80 -70 H120 V70 H-80 Z" fill="#FFF3DC" stroke="#B8862A" strokeWidth={5} /><text x={20} y={30} textAnchor="middle" fill="#C94A3E" style={{ font: '400 90px "Bebas Neue"' }}>$$$</text>
      </g>
      <Person f={f} who="buyer" beats={[[0, 'idle', 'thinking'], [airport, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={220} y={1255} s={0.72} />
      <Headline f={f} lines={[[next, 'NEXT VIDEO', '#FFFFFF', 120], [airport, 'AIRPORT FOOD', '#FFFFFF', 130]]} />
      <Vignette id="ccta" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) GYM — "the midnight living room"
// h1 "Your gym makes money every time you skip a workout."  h2 "In fact, it's counting on it."  h3 "Here's the secret behind how it works."
const NIGHT0 = '#1B1640', NIGHT1 = '#0A0820', LAMP = '#F2A65A', NEON = '#5CF2B0'
const GymBuilding: React.FC<{ x: number; y: number; s?: number; f: number; fill?: number; sign?: string }> = ({ x, y, s = 1, f, fill = 0, sign = 'GYM' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-420} width={400} height={420} fill="#24224A" stroke="#3C3A70" strokeWidth={6} />
    {/* # the gym fills up with coins like a piggy bank */}
    <clipPath id={`gb-${x}`}><rect x={-190} y={-410} width={380} height={400} /></clipPath>
    <g clipPath={`url(#gb-${x})`}>
      <rect x={-190} y={-10 - 400 * fill} width={380} height={400} fill={P.gold} opacity={0.9} />
      {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-160 + k * 46} cy={-10 - 400 * fill + 10} r={22} fill={P.goldD} opacity={0.7} />)}
      {/* # the idle treadmills inside */}
      {[-120, 0, 120].map((tx) => <g key={tx}><rect x={tx - 44} y={-90} width={88} height={20} rx={6} fill="#5A5890" /><path d={`M${tx + 30} -90 L${tx + 40} -170`} stroke="#5A5890" strokeWidth={8} /></g>)}
    </g>
    <rect x={-150} y={-500} width={300} height={70} rx={12} fill="#100E26" stroke={NEON} strokeWidth={5} />
    <text x={0} y={-448} textAnchor="middle" fill={NEON} opacity={0.75 + 0.25 * Math.sin(f / 4)} style={{ font: '400 62px "Bebas Neue"', letterSpacing: 8 }}>{sign}</text>
  </g>
)
const GsHook: React.FC<PieceProps> = ({ f, c }) => {
  const h1 = c('h1'), money = c('h1:money'), skip = c('h1:skip'), workout = c('h1:workout')
  const h2 = c('h2'), fact = c('h2:fact'), counting = c('h2:counting')
  const h3 = c('h3'), secret = c('h3:secret'), works = c('h3:works')
  const A = win(f, -10, h2), B = win(f, h2, h3), Cc = on(f, h3, 6)
  // # A: frame 0 — you on the sofa at night, phone buzzing "WORKOUT 6:00"; you hit SNOOZE on "skip";
  // #    every snooze, coins fly out of your pocket, out the window, into the glowing gym across the street, which fills up
  const snooze = on(f, skip, 6)
  const youA: Beat[] = [[0, 'phone', 'worried'], [skip, 'relax', 'smiling'], [workout, 'leanBack', 'smiling']]
  const hpA = hand(f, youA, 270, 1180, 0.72)
  const fillA = 0.15 + 0.35 * easeOut(span(f, money, workout + 20))
  // # B: the owner inside the gym counting coins on a huge tally board
  const fillB = lerp(0.5, 0.85, easeOut(span(f, h2, counting + 20)))
  return (
    <g>
      <TallStage id="gvh" f={f} />
      <Sky id="gvh" top={NIGHT0} bottom={NIGHT1} />
      {Array.from({ length: 20 }, (_, k) => <circle key={k} cx={(k * 137) % 1060 + 10} cy={(k * 89) % 380 + 60} r={2 + (k % 3)} fill="#FFFFFF" opacity={0.3 + 0.3 * Math.sin(f / 9 + k)} />)}
      <circle cx={960} cy={150} r={56} fill="#FFF4D0" opacity={0.85} />
      <g opacity={A}>
        {/* # the gym across the street, glowing neon, filling with your coins */}
        <GymBuilding x={790} y={900} s={0.85} f={f} fill={fillA} />
        {/* # your warm living room: window frame, lamp light, the sofa */}
        <path d="M0 520 H560 V1320 H0 Z" fill="#3A2340" />
        <ellipse cx={180} cy={760} rx={300} ry={260} fill={LAMP} opacity={0.22} />
        <rect x={360} y={560} width={180} height={300} rx={8} fill="#2A2560" stroke="#6B4A70" strokeWidth={12} />
        <path d="M60 640 L40 760 L120 760 Z" fill={LAMP} /><rect x={76} y={760} width={8} height={420} fill="#6B4A70" />
        <rect x={110} y={1060} width={420} height={120} rx={40} fill="#B5476A" /><rect x={90} y={980} width={90} height={200} rx={36} fill="#9C3A5A" /><rect x={460} y={980} width={90} height={200} rx={36} fill="#9C3A5A" />
        <Person f={f} who="investorF" beats={youA} x={270} y={1180} s={0.72} />
        {/* # the phone alarm in your hand: WORKOUT 6:00 → SNOOZE */}
        <g transform={`translate(${hpA.x + 120} ${hpA.y - 40}) rotate(${Math.sin(f * 1.7) * 6 * (1 - snooze)})`}>
          <rect x={-55} y={-95} width={110} height={190} rx={18} fill="#111" stroke="#444" strokeWidth={4} />
          <rect x={-46} y={-80} width={92} height={160} rx={10} fill={f >= skip ? '#3A3A55' : LAMP} />
          <text y={-20} textAnchor="middle" fill="#111" style={{ font: '400 30px "Bebas Neue"' }}>{f >= skip ? 'SNOOZED' : 'WORKOUT'}</text>
          <text y={30} textAnchor="middle" fill="#111" style={{ font: '400 44px "Bebas Neue"' }}>6:00</text>
          {f < skip && <g opacity={0.6}><path d="M-80 -60 L-100 -80 M80 -60 L100 -80 M-80 60 L-100 80 M80 60 L100 80" stroke={LAMP} strokeWidth={6} strokeLinecap="round" /></g>}
        </g>
        {/* # coins fly from you, out the window, into the gym */}
        <CoinStream f={f} at={money - 6} n={12} a={{ x: 330, y: 1040 }} b={{ x: 790, y: 700 }} gap={4} d={18} lift={260} s={0.6} />
        <Flash f={f} at={skip} col={NEON} k={0.15} />
      </g>
      <g opacity={B}>
        {/* # inside the gym: rows of empty machines, and the owner counting coins on a giant tally board */}
        <rect x={0} y={1040} width={W} height={300} fill="#24224A" />
        {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${140 + k * 200} 1100)`}><rect x={-60} y={0} width={120} height={26} rx={8} fill="#5A5890" /><path d="M40 0 L56 -110" stroke="#5A5890" strokeWidth={10} /><rect x={30} y={-130} width={50} height={26} rx={6} fill="#3C3A70" /></g>)}
        <GymBuilding x={700} y={1000} s={0.75} f={f} fill={fillB} sign="$$$" />
        <Person f={f} who="owner" beats={[[h2, 'countA', 'smug', 'countB', 12], [counting, 'thumbsUp', 'smug']]} x={250} y={1255} s={0.75} />
        <CoinStream f={f} at={fact} n={10} a={{ x: 300, y: 1010 }} b={{ x: 700, y: 640 }} gap={4} d={14} lift={180} s={0.55} />
      </g>
      <g opacity={Cc}>
        {/* # the gym's front door swings open — gold light spills out onto the street */}
        <rect x={0} y={1180} width={W} height={140} fill="#141233" />
        <GymBuilding x={CX + 20} y={1180} s={1.25} f={f} fill={0.9} />
        <g transform={`translate(${CX + 20} 1180)`}>
          <path d={`M-60 0 L-60 -170 L${lerp(60, -40, on(f, secret, 12))} ${lerp(-170, -190, on(f, secret, 12))} L${lerp(60, -40, on(f, secret, 12))} ${lerp(0, 20, on(f, secret, 12))} Z`} fill="#0D0B22" />
          <path d={`M-60 0 L60 0 L${lerp(60, 260, on(f, secret, 14))} 160 L${lerp(-60, -260, on(f, secret, 14))} 160 Z`} fill={P.gold} opacity={0.35 * on(f, secret, 10)} />
        </g>
        <g opacity={on(f, works, 6)}><Person f={f} who="investorF" beats={[[works, 'lookFar', 'shocked']]} x={180} y={1255} s={0.62} /></g>
      </g>
      <Headline f={f} lines={[[skip, 'THE GYM GETS PAID', P.gold, 100], [counting, 'COUNTING ON IT', NEON, 120], [secret, 'THE SECRET', '#FFFFFF', 140]]} />
      <Vignette id="gvh" w={W} h={H} />
    </g>
  )
}
// # CTA: the endless buffet — a long table of dishes in perspective; a diner piles a plate sky-high
const GsCta: React.FC<PieceProps> = ({ f, c }) => {
  const next = c('cta:next'), ayce = c('cta:allyoucaneat'), buffets = c('cta:buffets'), money = c('cta:money'), follow = c('cta:follow')
  const pile = easeOut(span(f, ayce, money + 10))
  return (
    <g>
      <TallStage id="gcta" f={f} />
      <Sky id="gcta" top="#FFE3B8" bottom="#E79A5C" />
      {/* # the buffet table running back into the distance */}
      <path d="M60 1180 L420 560 L580 560 L940 1180 Z" fill="#FFFFFF" stroke="#D9B48A" strokeWidth={6} />
      {Array.from({ length: 8 }, (_, k) => {
        const t = k / 7, y = lerp(600, 1110, t), w = lerp(30, 110, t)
        return <g key={k} opacity={on(f, buffets - 8 + k * 2, 6)}>
          <ellipse cx={lerp(470, 280, t)} cy={y} rx={w} ry={w * 0.35} fill="#B8BEC8" /><ellipse cx={lerp(470, 280, t)} cy={y - w * 0.15} rx={w * 0.8} ry={w * 0.25} fill={['#E9744F', '#7BC86C', '#F2C14E', '#C85A8A'][k % 4]} />
          <ellipse cx={lerp(530, 720, t)} cy={y} rx={w} ry={w * 0.35} fill="#B8BEC8" /><ellipse cx={lerp(530, 720, t)} cy={y - w * 0.15} rx={w * 0.8} ry={w * 0.25} fill={['#F2C14E', '#C85A8A', '#E9744F', '#7BC86C'][k % 4]} />
        </g>
      })}
      {/* # the diner's plate, piled higher and higher */}
      <g transform="translate(820 1060)">
        <ellipse cx={0} cy={0} rx={110} ry={30} fill="#FFFFFF" stroke="#B8BEC8" strokeWidth={5} />
        {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={((k * 37) % 60) - 30} cy={-20 - k * 34 * pile} rx={70 - k * 8} ry={26} fill={['#E9744F', '#7BC86C', '#F2C14E', '#C85A8A', '#9C6B3E', '#E9744F'][k]} opacity={on(f, ayce + k * 3, 4)} />)}
      </g>
      <Person f={f} who="investor" beats={[[0, 'idle', 'smiling'], [ayce, 'carry', 'smiling'], [money, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={200} y={1255} s={0.72} />
      <Headline f={f} lines={[[next, 'NEXT VIDEO', '#5A2E12', 120], [buffets, 'THE BUFFET TRICK', '#5A2E12', 116]]} />
      <Vignette id="gcta" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) FREE TRIAL — "the free gift that's a trap"
// h1 "You've signed up for a free trial, then forgot to cancel and got charged."  h2 "That wasn't your fault."
// h3 "That was the plan all along. It's why they asked for your card in the first place."  h4 "Here's the secret behind this trick."
const PLUM0 = '#26102E', PLUM1 = '#0D0612', GIFT = '#E2477A', RIBBON = '#F5C451', STEEL = '#C7D3DA'
// # your credit card
const Card: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-95} width={300} height={190} rx={22} fill="#3A7BEA" /><rect x={-150} y={-60} width={300} height={36} fill="#1E3F80" />
    <rect x={-120} y={0} width={60} height={44} rx={8} fill={RIBBON} /><text x={110} y={70} textAnchor="end" fill="#FFFFFF" style={{ font: '400 34px "Bebas Neue"', letterSpacing: 3 }}>•••• 4242</text>
  </g>
)
// # the steel jaws of a trap (open 1 → shut 0)
const Jaws: React.FC<{ x: number; y: number; s?: number; open: number }> = ({ x, y, s = 1, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((side) => <g key={side} transform={`rotate(${side * 70 * open})`}>
      <path d={`M-200 0 A200 200 0 0 ${side > 0 ? 0 : 1} 200 0`} fill="none" stroke={STEEL} strokeWidth={18} transform={side > 0 ? 'scale(1 -1)' : undefined} />
      {Array.from({ length: 9 }, (_, k) => { const a = Math.PI * (k + 0.5) / 9; const px = -Math.cos(a) * 200, py = -side * Math.sin(a) * 200; return <path key={k} d={`M${px} ${py} L${px * 0.84} ${py * 0.84 + side * 26} L${px * 0.92 + 14} ${py * 0.92}`} fill={STEEL} /> })}
    </g>)}
    <circle r={26} fill="#8A96A8" />
  </g>
)
const TrHook: React.FC<PieceProps> = ({ f, c }) => {
  const free = c('h1:free'), trial = c('h1:trial'), forgot = c('h1:forgot'), cancel = c('h1:cancel'), charged = c('h1:charged')
  const h2 = c('h2'), fault = c('h2:fault')
  const h3 = c('h3'), plan = c('h3:plan'), along = c('h3:along'), asked = c('h3:asked'), card = c('h3:card')
  const h4 = c('h4'), secret = c('h4:secret'), trick = c('h4:trick')
  const A = win(f, -10, h2), B = win(f, h2, h3), Cc = win(f, h3, h4), D = on(f, h4, 6)
  // # A: frame 0 — a glowing FREE gift box, lid lifting; you reach your card in… calendar days fly ("forgot");
  // #    on "charged" the box SNAPS shut like a trap on your card, a red flash, a receipt spits out
  const lid = easeOut(span(f, -10, trial)) * (1 - easeOut(span(f, charged - 3, charged + 1)))
  const snap = easeOut(span(f, charged - 2, charged + 2))
  const cardIn = easeInOut(span(f, free, forgot))
  const youA: Beat[] = [[0, 'offer', 'smiling'], [forgot, 'idle', 'neutral'], [charged, 'shock', 'shocked']]
  // # B: not your fault — the trap is lit; you're shown blameless (hands up), the box's shadow
  // # C: the blueprint — the trap was DRAWN on purpose, by a company tower, with your card slot marked
  // # D: the lid flips open with gold light: the secret
  return (
    <g>
      <TallStage id="tvh" f={f} />
      <Sky id="tvh" top={PLUM0} bottom={PLUM1} />
      {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={(k * 173) % 1040 + 20} cy={(k * 131) % 1100 + 200} r={4} fill={RIBBON} opacity={0.25 + 0.25 * Math.sin(f / 7 + k)} />)}
      <g opacity={A}>
        {/* # the gift box: a glowing magenta box, gold ribbon, its lid hovering open; inside — steel teeth */}
        <ellipse cx={CX + 60} cy={1030} rx={lerp(260, 330, lid)} ry={60} fill={GIFT} opacity={0.25} />
        <g transform={`translate(${CX + 60} 1020)`}>
          <rect x={-230} y={-300} width={460} height={300} fill={GIFT} /><rect x={-30} y={-300} width={60} height={300} fill={RIBBON} />
          {/* # the trap jaws hiding inside the box, glinting while open */}
          <g opacity={lid * (1 - snap) + 0.0}><Jaws x={0} y={-300} s={0.9} open={lid} /></g>
          {/* # the lid */}
          <g transform={`translate(0 ${-300 - lerp(0, 220, lid)}) rotate(${lerp(0, -18, lid)})`}>
            <rect x={-250} y={-70} width={500} height={70} fill="#C93A68" /><rect x={-30} y={-70} width={60} height={70} fill={RIBBON} />
            <path d="M0 -70 Q-90 -160 -40 -170 Q0 -150 0 -70 Q0 -150 40 -170 Q90 -160 0 -70 Z" fill={RIBBON} />
          </g>
          <text x={0} y={-120} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 110px "Bebas Neue"', letterSpacing: 10 }}>FREE</text>
        </g>
        {/* # your card slides toward the open box */}
        <Card x={lerp(250, CX + 60, cardIn)} y={lerp(760, 640, cardIn) + (snap > 0 ? lerp(0, 120, snap) : 0)} s={0.8} r={lerp(-12, 6, cardIn)} o={1 - snap * 0.6} />
        {/* # the days you forgot fly off a calendar */}
        {f >= forgot && f < charged && Array.from({ length: 6 }, (_, k) => { const t = span(f, forgot + k * 4, forgot + k * 4 + 14); return t > 0 && t < 1 ? <g key={k} transform={`translate(${150 + t * 220} ${560 - t * 260}) rotate(${t * 60})`} opacity={1 - t}><rect x={-46} y={-50} width={92} height={100} rx={8} fill="#FFFFFF" /><rect x={-46} y={-50} width={92} height={26} fill={GIFT} /><text y={32} textAnchor="middle" fill="#333" style={{ font: '400 46px "Bebas Neue"' }}>{24 + k}</text></g> : null })}
        {/* # the receipt spits out of the shut box on "charged" */}
        <g opacity={snap}><g transform={`translate(${CX + 290} ${lerp(980, 820, easeOut(span(f, charged, charged + 12)))})`}>
          <path d="M-90 -110 H90 V110 L60 96 L30 110 L0 96 L-30 110 L-60 96 L-90 110 Z" fill="#FFFFFF" /><text y={-40} textAnchor="middle" fill="#C0213C" style={{ font: '400 50px "Bebas Neue"' }}>CHARGED</text>
          {[0, 1, 2].map((k) => <rect key={k} x={-60} y={0 + k * 26} width={120 - k * 20} height={10} fill="#C9C9D0" />)}
        </g></g>
        <Person f={f} who="investorF" beats={youA} x={180} y={1255} s={0.68} />
        <Flash f={f} at={charged} />
      </g>
      <g opacity={B}>
        {/* # the shut box, lit like evidence; you in the clear with a green tick: not your fault */}
        <g transform={`translate(${CX + 120} 1100)`}><rect x={-200} y={-260} width={400} height={260} fill={GIFT} opacity={0.6} /><rect x={-26} y={-260} width={52} height={260} fill={RIBBON} opacity={0.6} /><rect x={-215} y={-320} width={430} height={60} fill="#C93A68" opacity={0.6} /></g>
        <ellipse cx={260} cy={1260} rx={200} ry={30} fill="#FFFFFF" opacity={0.08} />
        <path d="M260 300 L80 1260 L440 1260 Z" fill="#FFFFFF" opacity={0.06} />
        <Person f={f} who="investorF" beats={[[h2, 'stop', 'worried'], [fault, 'relief', 'smiling']]} x={260} y={1255} s={0.75} />
        <g opacity={on(f, fault, 6)} transform={`translate(420 760) scale(${pop(f, fault)})`}><Prop id="tick" x={0} y={0} size={180} f={f} /></g>
      </g>
      <g opacity={Cc}>
        {/* # the blueprint: a company's plan for the trap, drawn in white on blue, with "YOUR CARD" circled */}
        <rect x={80} y={440} width={840} height={760} rx={12} fill="#1F4E8C" />
        {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${80 + k * 60} 440 V1200`} stroke="#3A6BAA" strokeWidth={2} />)}
        {Array.from({ length: 12 }, (_, k) => <path key={'h' + k} d={`M80 ${440 + k * 64} H920`} stroke="#3A6BAA" strokeWidth={2} />)}
        {/* # the box + trap drawn as plan lines, appearing on "plan" */}
        <g opacity={on(f, plan, 8)} stroke="#FFFFFF" strokeWidth={5} fill="none">
          <rect x={300} y={760} width={400} height={260} strokeDasharray={`${1400 * on(f, plan, 20)} 1400`} />
          <path d="M300 760 L360 640 H760 L700 760" strokeDasharray={`${800 * on(f, plan + 6, 16)} 800`} />
          <path d="M340 900 A160 160 0 0 1 660 900" strokeDasharray={`${600 * on(f, along, 16)} 600`} />
        </g>
        <g opacity={on(f, along, 6)}><Label x={500} y={1110} text="STEP 1: FREE  ·  STEP 2: CHARGE" size={52} font="Bebas Neue" color="#FFFFFF" /></g>
        {/* # the card slot on the plan, circled in red on "card" */}
        <g opacity={on(f, asked, 6)}><Card x={500} y={600} s={0.55 * pop(f, asked)} /></g>
        <ellipse cx={500} cy={600} rx={130} ry={90} fill="none" stroke="#FF4D5E" strokeWidth={10} strokeDasharray={`${700 * on(f, card, 12)} 700`} />
        <g opacity={on(f, h3, 6)}><Prop id="skyscraper" x={820} y={1080} size={200} f={f} /></g>
      </g>
      <g opacity={D}>
        {/* # the secret: the gift box lid flips open and gold light pours out */}
        <g transform={`translate(${CX + 20} 1180)`}>
          <ellipse cx={0} cy={-150} rx={lerp(120, 440, on(f, secret, 14))} ry={lerp(120, 520, on(f, secret, 14))} fill={RIBBON} opacity={0.22 * on(f, secret, 10)} />
          <rect x={-230} y={-300} width={460} height={300} fill={GIFT} /><rect x={-30} y={-300} width={60} height={300} fill={RIBBON} />
          <g transform={`translate(-250 -300) rotate(${-lerp(0, 32, easeOut(span(f, secret, secret + 12)))})`}><rect x={0} y={-70} width={500} height={70} fill="#C93A68" /><rect x={220} y={-70} width={60} height={70} fill={RIBBON} /></g>
        </g>
        <g opacity={on(f, trick, 6)}><Person f={f} who="investorF" beats={[[trick, 'lookFar', 'shocked']]} x={170} y={1255} s={0.6} /></g>
      </g>
      <Headline f={f} lines={[[free, 'FREE?', '#FFFFFF', 150], [charged, 'CHARGED', '#FF4D5E', 150], [fault, 'NOT YOUR FAULT', '#FFFFFF', 120], [plan, 'THE PLAN', RIBBON, 140], [secret, 'THE SECRET', '#FFFFFF', 140]]} />
      <Vignette id="tvh" w={W} h={H} />
    </g>
  )
}
// # CTA: the store counter — a loyalty card glows on the counter and stamps punch into it one by one
const TrCta: React.FC<PieceProps> = ({ f, c }) => {
  const next = c('cta:next'), store = c('cta:store'), join = c('cta:join'), loyalty = c('cta:loyalty'), cardW = c('cta:card'), follow = c('cta:follow')
  return (
    <g>
      <TallStage id="tcta" f={f} />
      <Sky id="tcta" top="#FDE7EF" bottom="#E9A4C0" />
      {/* # the shop: shelves behind, a till on the counter */}
      {[0, 1, 2].map((k) => <g key={k}><rect x={80} y={460 + k * 150} width={840} height={16} fill="#B77A93" />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={100 + j * 92} y={400 + k * 150} width={60} height={60} rx={8} fill={['#7BC86C', '#F2C14E', '#6FA8E8', '#E9744F'][(j + k) % 4]} opacity={0.85} />)}</g>)}
      <rect x={60} y={940} width={900} height={60} rx={12} fill="#7A3E58" /><rect x={80} y={1000} width={860} height={260} fill="#5E2E44" />
      <g opacity={on(f, store, 6)} transform={`translate(780 ${lerp(960, 930, on(f, store, 10))}) scale(${pop(f, store)})`}><Prop id="shop-mini" x={0} y={-80} size={200} f={f} /></g>
      {/* # the loyalty card with 8 stamp spots, punched one by one */}
      <g transform={`translate(470 ${lerp(860, 760, easeOut(span(f, join, join + 12)))}) rotate(-4) scale(${pop(f, join) * 1.15})`} opacity={on(f, join, 6)}>
        <ellipse cx={0} cy={0} rx={300} ry={190} fill={RIBBON} opacity={0.25 * on(f, loyalty, 10)} />
        <rect x={-240} y={-140} width={480} height={280} rx={26} fill="#FFFFFF" stroke={GIFT} strokeWidth={8} />
        <text x={0} y={-70} textAnchor="middle" fill={GIFT} style={{ font: '400 60px "Bebas Neue"', letterSpacing: 6 }}>LOYALTY CARD</text>
        {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${-180 + (k % 4) * 120} ${k < 4 ? 0 : 80})`}><circle r={34} fill="none" stroke="#E8C2D2" strokeWidth={5} /><circle r={26} fill={GIFT} opacity={on(f, loyalty + k * 3, 3)} /></g>)}
      </g>
      <Person f={f} who="investorF" beats={[[0, 'idle', 'thinking'], [join, 'point', 'smiling'], [cardW, 'shrug', 'thinking'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1255} s={0.7} />
      <Headline f={f} lines={[[next, 'NEXT VIDEO', '#5A1E36', 120], [loyalty, 'THE LOYALTY CARD', '#5A1E36', 110]]} />
      <Vignette id="tcta" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) AI POWER — "the electric night city behind your phone"
// s1 "Every time you ask a chatbot a question, you use about as much power as nine seconds of TV."  s2 "Sounds like nothing, right?"
// s3 "But that tiny question is part of something that could soon use more electricity than the whole of Japan."
// s4 "Here's how one little question adds up to a whole country."
const IND0 = '#0B1030', IND1 = '#03040F', CY = '#3FE0FF', VOLTY = '#FFD400', JAP = '#FF6B57'
// # a data-centre block in perspective rows (lit 0→1 lights its windows)
const DCRow: React.FC<{ y: number; s: number; lit: number; f: number; k: number }> = ({ y, s, lit, f, k }) => (
  <g transform={`translate(0 ${y})`}>
    {Array.from({ length: 6 }, (_, j) => {
      const x = 80 + j * 160 * s + (1 - s) * 400
      return <g key={j}>
        <rect x={x} y={-180 * s} width={140 * s} height={180 * s} fill="#121A40" stroke="#26306A" strokeWidth={3} />
        {Array.from({ length: 4 }, (_, r) => <rect key={r} x={x + 14 * s} y={-160 * s + r * 40 * s} width={112 * s} height={14 * s} fill={CY} opacity={0.15 + 0.85 * lit * (0.7 + 0.3 * Math.sin(f / 3 + j + r + k))} />)}
      </g>
    })}
  </g>
)
const AeHook: React.FC<PieceProps> = ({ f, c }) => {
  const ask = c('s1:ask'), question = c('s1:question'), power = c('s1:power'), nine = c('s1:nine'), tv = c('s1:tv')
  const s2 = c('s2'), nothing = c('s2:nothing'), right = c('s2:right')
  const s3 = c('s3'), tiny = c('s3:tiny'), something = c('s3:something'), electricity = c('s3:electricity'), japan = c('s3:japan')
  const s4 = c('s4'), adds = c('s4:adds'), country = c('s4:country')
  const A = win(f, -10, s3), B = win(f, s3, s4), Cc = on(f, s4, 6)
  // # A: frame 0 — your hand holds a glowing phone in the foreground; behind it, a dark city of data centres.
  // #    On "question" a spark races down the phone's cable into the city and the FIRST row lights up.
  // #    A little TV beside the phone counts 9 seconds on "nine seconds of TV". On "nothing" you shrug — the spark is tiny.
  const sent = easeInOut(span(f, question, question + 16))
  const rows = [0, 1, 2, 3, 4]
  const rowLit = (k: number) => Math.max(on(f, question + 14, 8) * (k === 4 ? 1 : 0), on(f, something + k * 4, 8), on(f, electricity + k * 3, 8))
  // # B: the whole city blazes; two power columns rise — DATA CENTRES edges past ALL OF JAPAN
  const dc = on(f, something, 16) * 0.55 + on(f, electricity, 20) * 0.5
  const jp = on(f, japan - 4, 14)
  return (
    <g>
      <TallStage id="avh" f={f} />
      <Sky id="avh" top={IND0} bottom={IND1} />
      {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={(k * 149) % 1060 + 10} cy={(k * 71) % 360 + 40} r={2 + (k % 2)} fill="#FFFFFF" opacity={0.35} />)}
      {/* # the data-centre city, rows receding to the horizon; each row lights up when the power reaches it */}
      <g opacity={1 - Cc * 0.3}>
        {rows.map((k) => <DCRow key={k} y={560 + k * 120} s={0.45 + k * 0.14} lit={rowLit(4 - k)} f={f} k={k} />)}
        <rect x={0} y={1060} width={W} height={300} fill={IND1} />
        <rect x={0} y={560} width={W} height={500} fill={CY} opacity={0.08 * Math.max(dc, rowLit(0))} />
      </g>
      <g opacity={A}>
        {/* # the phone in your hand, big in the foreground */}
        <g transform="translate(420 1000) rotate(-8)">
          <rect x={-120} y={-240} width={240} height={420} rx={34} fill="#111" stroke="#3A3A4A" strokeWidth={6} />
          <rect x={-104} y={-220} width={208} height={380} rx={22} fill="#EAF6FF" />
          <rect x={-80} y={-180} width={160} height={70} rx={20} fill={CY} opacity={on(f, ask, 6)} />
          <text x={0} y={-135} textAnchor="middle" fill="#0B1030" opacity={on(f, ask, 6)} style={{ font: '400 34px "Bebas Neue"' }}>{f >= question ? 'ONE QUESTION…' : '…'}</text>
          <circle cx={60} cy={110} r={28} fill={f >= question ? VOLTY : '#9FB0C8'} />
          <path d="M54 96 L70 110 L54 124" stroke="#0B1030" strokeWidth={6} fill="none" />
        </g>
        {/* # the cable from the phone back into the city; the spark rides it on "question" */}
        <path d="M450 1180 Q600 1300 740 1080 Q840 940 780 820" stroke="#2A3470" strokeWidth={10} fill="none" />
        {sent > 0 && sent < 1 && (() => { const t = sent; const x = t < 0.5 ? lerp(450, 740, t * 2) : lerp(740, 780, (t - 0.5) * 2), y = t < 0.5 ? lerp(1180, 1080, t * 2) + Math.sin(t * Math.PI * 2) * 60 : lerp(1080, 820, (t - 0.5) * 2); return <g><circle cx={x} cy={y} r={36} fill={VOLTY} opacity={0.35} /><circle cx={x} cy={y} r={14} fill="#FFFFFF" /></g> })()}
        {/* # the little TV with a 9-second bar filling */}
        <g opacity={on(f, nine - 4, 6)} transform={`translate(790 1180) scale(${pop(f, nine - 4) * 0.9})`}>
          <rect x={-130} y={-100} width={260} height={170} rx={16} fill="#1B1E36" stroke="#5A5F8A" strokeWidth={6} />
          <rect x={-110} y={-80} width={220} height={130} rx={8} fill="#3A6BAA" />
          <rect x={-100} y={20} width={200 * span(f, nine, tv + 30)} height={18} rx={9} fill={VOLTY} />
          <text x={0} y={-10} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 56px "Bebas Neue"' }}>{Math.min(9, Math.floor(9 * span(f, nine, tv + 30)) + 1)}s</text>
        </g>
        <Person f={f} who="investorF" beats={[[0, 'phone', 'smiling'], [nothing, 'shrug', 'smiling'], [right, 'shrug', 'smug']]} x={130} y={1255} s={0.62} />
      </g>
      <g opacity={B}>
        {/* # the two power columns: DATA CENTRES (cyan) rising past ALL OF JAPAN (coral) */}
        <g transform="translate(0 1180)">
          <rect x={230} y={-lerp(0, 700, dc)} width={170} height={lerp(0, 700, dc)} rx={12} fill={CY} />
          <rect x={600} y={-lerp(0, 660, jp)} width={170} height={lerp(0, 660, jp)} rx={12} fill={JAP} />
          <text x={315} y={60} textAnchor="middle" fill={CY} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 3 }}>DATA CENTRES</text>
          <text x={685} y={60} textAnchor="middle" fill={JAP} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 3 }}>ALL OF JAPAN</text>
        </g>
        {/* # the tiny question at the bottom of the cyan column */}
        <g opacity={on(f, tiny, 6)} transform={`translate(315 ${lerp(1150, 1120, on(f, tiny, 10))})`}><circle r={18} fill={VOLTY} /></g>
      </g>
      <g opacity={Cc}>
        {/* # one little question → a whole country: a single spark multiplies into a lit grid shaped like a map of lights */}
        {Array.from({ length: 60 }, (_, k) => {
          const at = adds + (k % 20) * 1.2
          const gx = 160 + (k % 10) * 72, gy = 620 + Math.floor(k / 10) * 80
          const t = easeOut(span(f, at, at + 10))
          return <circle key={k} cx={lerp(CX, gx, t)} cy={lerp(1150, gy, t)} r={lerp(6, 16, t)} fill={k % 7 === 0 ? VOLTY : CY} opacity={on(f, s4, 4) * (0.5 + 0.5 * t)} />
        })}
        <circle cx={CX} cy={1150} r={24 * pop(f, s4)} fill={VOLTY} />
        <g opacity={on(f, country, 8)}><rect x={140} y={580} width={740} height={500} rx={40} fill="none" stroke={CY} strokeWidth={6} strokeDasharray="20 14" /></g>
      </g>
      <Headline f={f} lines={[[question, 'ONE QUESTION', '#FFFFFF', 120], [tv, '9 SECONDS OF TV', VOLTY, 110], [nothing, 'NOTHING?', '#FFFFFF', 140], [s3, '', '#FFFFFF'], [japan, 'MORE THAN JAPAN', JAP, 116], [adds, 'A WHOLE COUNTRY', CY, 116]]} />
      <Vignette id="avh" w={W} h={H} />
    </g>
  )
}
// # CTA: a glowing Bitcoin coin wired into a city power grid — every tower lights up around it
const AeCta: React.FC<PieceProps> = ({ f, c }) => {
  const next = c('cta:next'), bitcoin = c('cta:bitcoin'), power = c('cta:power'), country = c('cta:country'), follow = c('cta:follow')
  const grid = on(f, power, 20)
  return (
    <g>
      <TallStage id="acta" f={f} />
      <Sky id="acta" top="#1A1030" bottom="#05030C" />
      {/* # power pylons marching away, their cables lighting up from the coin */}
      {Array.from({ length: 5 }, (_, k) => {
        const x = 120 + k * 190, s = 0.6 + (k % 2) * 0.15
        return <g key={k} transform={`translate(${x} 1150) scale(${s})`} opacity={on(f, next, 6)}>
          <path d="M-60 0 L0 -420 L60 0 M-40 -140 H40 M-28 -260 H28 M-70 -360 H70" stroke="#5A5F8A" strokeWidth={10} fill="none" />
          <circle cx={0} cy={-420} r={14} fill={VOLTY} opacity={grid} />
        </g>
      })}
      <path d={`M120 900 Q215 960 310 880 Q405 960 500 900 Q595 960 690 880 Q785 960 880 900`} stroke={VOLTY} strokeWidth={6} fill="none" strokeDasharray={`${1000 * grid} 1000`} />
      {/* # the Bitcoin coin rising in the middle, crackling */}
      <g opacity={on(f, bitcoin, 6)} transform={`translate(${CX} ${lerp(820, 700, easeOut(span(f, bitcoin, bitcoin + 14)))}) scale(${pop(f, bitcoin) * 1.2})`}>
        <circle r={150} fill={VOLTY} opacity={0.2 + 0.1 * Math.sin(f / 3)} />
        <Prop id="bitcoin" x={0} y={0} size={240} f={f} />
      </g>
      {f >= power && [0, 1, 2].map((k) => <g key={k} opacity={0.5 + 0.5 * Math.sin(f / 2 + k)}><path d={`M${CX + Math.cos(k * 2.1) * 150} ${700 + Math.sin(k * 2.1) * 150} l${30 * Math.cos(k * 2.1)} ${30 * Math.sin(k * 2.1)} l-14 18 l40 ${20 * Math.sin(k)}`} stroke={VOLTY} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
      {/* # a country's worth of lit windows on the horizon on "country" */}
      {Array.from({ length: 30 }, (_, k) => <rect key={k} x={70 + (k % 15) * 60} y={1180 + Math.floor(k / 15) * 40} width={40} height={24} rx={4} fill={VOLTY} opacity={0.15 + 0.85 * on(f, country + (k % 15), 6)} />)}
      <Person f={f} who="investorF" beats={[[0, 'idle', 'thinking'], [bitcoin, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={150} y={1255} s={0.62} />
      <Headline f={f} lines={[[next, 'NEXT VIDEO', '#FFFFFF', 120], [bitcoin, 'BITCOIN', VOLTY, 150], [country, "A COUNTRY'S POWER", VOLTY, 110]]} />
      <Vignette id="acta" w={W} h={H} />
    </g>
  )
}

// ------------------------------------------------------------ registry
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const HOOKS1117 = [
  makePiece('cn-vhook', 'Short hook (r104): a dark red-velvet cinema; a giant striped bucket bursts with popcorn under the projector beam; your wallet rips in two and coins fly into the bucket (RIPPED OFF); one corn kernel and a salt shaker vs a $?? tag slamming down (SO WHY?); an ADMIT ONE ticket tears and half flies to a spinning FILM STUDIO reel; the cinema stands on a popcorn bucket and its marquee lights up (KEEPS IT ALIVE); velvet curtains close and part on a golden bucket (THE SECRET)', {
    canvas: 'tall', mood: 'dark', Component: CnHook,
    beats: [...beat('s1', ['', 'ripped', 'popcorn', 'cinema']), ...beat('s2', ['', 'corn', 'salt', 'why', 'much']), ...beat('s3', ['', 'half', 'ticket', 'studio', 'popcorn', 'alive']), ...beat('s3a', ['', 'secret', 'price'])],
    sfx: [['s1', 'pop', 0.4], ['s1:ripped', 'crack', 0.5], ['s1:popcorn', 'cash', 0.4], ['s2:corn', 'softpop', 0.4], ['s2:salt', 'softpop', 0.4], ['s2:why', 'thud', 0.5], ['s3:half', 'swish', 0.5], ['s3:studio', 'whoosh', 0.4], ['s3:alive', 'chime', 0.5], ['s3a:secret', 'whoosh', 0.4]] }),
  makePiece('cn-cta', 'Short CTA teaser: an airport gate at sunset, a plane taxiing past the big window, a small sandwich next to a giant $$$ price tag (AIRPORT FOOD)', {
    canvas: 'tall', mood: 'light', Component: CnCta,
    beats: [...beat('cta', ['', 'next', 'food', 'airport', 'much', 'follow'])],
    sfx: [['cta:next', 'whoosh', 0.3], ['cta:airport', 'pop', 0.4], ['cta:much', 'cash', 0.4]] }),
  makePiece('gs-vhook', 'Short hook (r104): a midnight living room — you on the sofa, phone buzzing WORKOUT 6:00, you hit SNOOZE and coins fly out the window into the neon GYM across the street, which fills up with gold (YOU SKIP, THE GYM GETS PAID); inside, the owner counts coins on a gym marked $$$ (COUNTING ON IT); the gym door swings open with gold light (THE SECRET)', {
    canvas: 'tall', mood: 'dark', Component: GsHook,
    beats: [...beat('h1', ['', 'money', 'skip', 'workout']), ...beat('h2', ['', 'fact', 'counting']), ...beat('h3', ['', 'secret', 'works'])],
    sfx: [['h1', 'tick', 0.4], ['h1:skip', 'click', 0.5], ['h1:workout', 'cash', 0.4], ['h2:counting', 'coin', 0.5], ['h3:secret', 'whoosh', 0.4]] }),
  makePiece('gs-cta', 'Short CTA teaser: an endless all-you-can-eat buffet table in perspective; a diner piles a plate sky-high (THE BUFFET TRICK)', {
    canvas: 'tall', mood: 'light', Component: GsCta,
    beats: [...beat('cta', ['', 'next', 'allyoucaneat', 'buffets', 'money', 'follow'])],
    sfx: [['cta:next', 'whoosh', 0.3], ['cta:buffets', 'pop', 0.4], ['cta:money', 'cash', 0.4]] }),
  makePiece('tr-vhook', 'Short hook (r104): a plum night; a glowing magenta FREE gift box opens with steel trap teeth inside; your card slides in, calendar days fly off (forgot) and the box SNAPS shut, a CHARGED receipt spits out; you, cleared with a green tick (NOT YOUR FAULT); a blueprint shows the trap was planned — STEP 1 FREE · STEP 2 CHARGE, your card circled in red (THE PLAN); the lid flips open with gold light (THE SECRET)', {
    canvas: 'tall', mood: 'dark', Component: TrHook,
    beats: [...beat('h1', ['', 'free', 'trial', 'forgot', 'cancel', 'charged']), ...beat('h2', ['', 'fault']), ...beat('h3', ['', 'plan', 'along', 'asked', 'card']), ...beat('h4', ['', 'secret', 'trick'])],
    sfx: [['h1:free', 'chime', 0.4], ['h1:forgot', 'flutter', 0.4], ['h1:charged', 'impact', 0.6], ['h2:fault', 'ding', 0.4], ['h3:plan', 'swish', 0.4], ['h3:card', 'click', 0.5], ['h4:secret', 'whoosh', 0.4]] }),
  makePiece('tr-cta', 'Short CTA teaser: a shop counter; a LOYALTY CARD lands and its stamps punch in one by one (THE LOYALTY CARD)', {
    canvas: 'tall', mood: 'light', Component: TrCta,
    beats: [...beat('cta', ['', 'next', 'store', 'join', 'loyalty', 'card', 'follow'])],
    sfx: [['cta:next', 'whoosh', 0.3], ['cta:join', 'pop', 0.4], ['cta:loyalty', 'click', 0.4]] }),
  makePiece('ae-vhook', 'Short hook (r104): an electric indigo night; your phone glows big in the foreground; on "question" a spark races down its cable into a dark city of data centres and a row lights up; a little TV counts 9 seconds (9 SECONDS OF TV); you shrug (NOTHING?); the whole city blazes and a cyan DATA CENTRES column rises past ALL OF JAPAN (MORE THAN JAPAN); one spark multiplies into a country-sized grid of lights (A WHOLE COUNTRY)', {
    canvas: 'tall', mood: 'dark', Component: AeHook,
    beats: [...beat('s1', ['', 'ask', 'question', 'power', 'nine', 'tv']), ...beat('s2', ['', 'nothing', 'right']), ...beat('s3', ['', 'tiny', 'something', 'electricity', 'japan']), ...beat('s4', ['', 'adds', 'country'])],
    sfx: [['s1:question', 'click', 0.4], ['s1:nine', 'tick', 0.4], ['s2:nothing', 'softpop', 0.4], ['s3:something', 'whoosh', 0.4], ['s3:japan', 'thud', 0.5], ['s4:adds', 'glitch', 0.3], ['s4:country', 'chime', 0.5]] }),
  makePiece('ae-cta', 'Short CTA teaser: a glowing Bitcoin coin rises over a night grid of power pylons whose cables light up; a horizon of lit windows (BITCOIN, A COUNTRY\'S POWER)', {
    canvas: 'tall', mood: 'dark', Component: AeCta,
    beats: [...beat('cta', ['', 'next', 'bitcoin', 'power', 'country', 'follow'])],
    sfx: [['cta:next', 'whoosh', 0.3], ['cta:bitcoin', 'chime', 0.4], ['cta:power', 'glitch', 0.3]] }),
]
