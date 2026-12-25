// ============================================================
// STORY SHORT — "How to Build a Billion-Dollar Business in 8 Steps", steps two to eight + the ending (s8–s30).
// Each step opens on the giant staircase (Houston climbs one step, holding that step's object; the sky warms as he
// climbs), then Houston's real story beat, then "Your move" acted by YOU. Every step has its own fresh set (props2.tsx).
// One shot per phrase, sets dense, faces visible, cast full-body, backgrounds still.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Crowd, handOf, type At } from '../story/kit'
import {
  SW, INK, BLUE, SUN, CORAL, MINT, GOLD, RED, GREEN, PINK, LILAC, TEAL, BB, rr,
  USB, Laptop, Folder, OpenBox, CashPile, Cash, Bulb, NoCross, IconBubble, Coin,
  CityStreet, HomeOffice, HomeDesk, DevRoom, DevDesk, Cafe, CafeTable, CafeChair, Plaza, HQ, DaySky, Tree, PotPlant, BackTable, Cloud,
} from './props'
import {
  Phone, SignupPage, SignupList, Tripod, VideoCard, ProtoBox, GiftBox, Envelope, SpaceBar, Binder, CashBag, Hammer, BigMachine, SimpleBox,
  Gear, BarChart, Stanchion, Hall, HallFront, Workshop, WorkBench, Loft, Bed, Kitchen, KitchenTable, Park, Entrance, ForumRoom, Shop, ShopCounter,
  AdStreet, Stadium, StartupOffice, Boardroom, BoardTable, NightCity, MapRoom,
} from './props2'
import { Sparkle, Thought, STEP, stepTop, Staircase } from './bl'
import { YourBakery } from './alive'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const G = (id: string, tint = '#FFE2B0') => <Grade id={id} tint={tint} tintO={0.05} vig={0.3} />
// # a number badge (the few words allowed on screen: the line's own figure)
const Badge: React.FC<{ x: number; y: number; text: string; o?: number; s?: number; c?: string }> = ({ x, y, text, o = 1, s = 1, c = BLUE }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.8 + 0.2 * o)})`} opacity={o}>
    <rect x={-text.length * 26 - 40} y={-62} width={text.length * 52 + 80} height={124} rx={62} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <text x={0} y={34} textAnchor="middle" fill={c} style={BB(96)}>{text}</text>
  </g>
)
// # a few speed lines behind a runner
const Speed: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => (
  <g opacity={o}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 60 - k * 20} ${y - 200 + k * 70} h${-120 + k * 20}`} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />)}
    {[0, 1, 2, 3].map((k) => <path key={`b${k}`} d={`M${x - 60 - k * 20} ${y - 200 + k * 70} h${-120 + k * 20}`} stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.4} />)}</g>
)
// # floating heart
const Heart: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill={CORAL} stroke={INK} strokeWidth={5} />
)

// ============================================================ the step-opening staircase (shared by every step)
// # Houston climbs from step i-1 to step i (1-based) between `at` and `at+24`, then holds up the step's object.
// # The sky warms step by step (morning → golden hour); the HQ grows nearer.
type Hand = (h: { x: number; y: number }) => React.ReactNode
const StairShot: React.FC<{ f: number; i: number; at: number; id: string; prop?: Hand; hold?: number; who?: string; foot?: boolean }> = ({ f, i, at, id, prop, hold, who = 'blHouston', foot }) => {
  const t = easeInOut(span(f, at + 2, at + 24)), a = stepTop(Math.max(0, i - 2)), b = stepTop(i - 1)
  const hx = i === 1 ? lerp(STEP.x0 - 60, b.x, t) : lerp(a.x, b.x, t), hy = i === 1 ? lerp(1640, b.y, t) : lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * 30
  const warm = (i - 1) / 7, up = hold ?? at + 26
  const pose = act(f, [[at, 'walkA', 'smiling', 'walkB', 9], [at + 24, 'idle', 'smiling'], [up, prop ? 'holdUp' : i === 8 ? 'celebrate' : 'pointUp', 'smiling']])
  const at2 = P(hx, hy, 0.62), h = handOf(pose, at2)
  return <Shot cam={{ x: lerp(540, 560, warm), y: lerp(1000, 900, warm), z: 1.0 }}>
    <DaySky id={`${id}-sky`} h={1700} warm={i >= 5} />
    {i >= 7 && <rect x={0} y={0} width={SW} height={1700} fill="#FF9A6A" opacity={0.12 * (i - 6)} />}
    {([[0, 1000, 150, CORAL], [150, 1120, 130, SUN], [-20, 1240, 200, MINT]] as [number, number, number, string][]).map(([bx, top, w, c], k) => <g key={k}><rect x={bx} y={top} width={w} height={1700 - top} fill={c} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 5 }, (_, r) => <rect key={r} x={bx + 24} y={top + 30 + r * 80} width={w - 48} height={44} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}</g>)}
    <HQ x={900} y={850} s={lerp(0.62, 0.78, warm)} lit={1} coins={i === 8 ? easeOut(span(f, at + 24, at + 50)) : 0} />
    <rect x={0} y={1600} width={SW} height={320} fill="#EADCC4" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1600 L${k * 130 - 80} 1920`} stroke="#D8C8AC" strokeWidth={4} />)}
    <Staircase glow={i - 1} lit={8} />
    <path d={`M${STEP.x0 - 10} ${STEP.y0 - 90} L${STEP.x0 + 8 * STEP.w} ${STEP.y0 - 8 * STEP.h - 90}`} stroke="#3A4050" strokeWidth={10} strokeLinecap="round" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${STEP.x0 + k * STEP.w + 20} ${STEP.y0 - k * STEP.h - 4} V${STEP.y0 - k * STEP.h - 104}`} stroke="#3A4050" strokeWidth={6} />)}
    {[1, 3, 5].map((k) => <PotPlant key={k} x={stepTop(k).x + 40} y={stepTop(k).y + 4} s={0.32} pot={[CORAL, TEAL, SUN][(k - 1) / 2]} />)}
    <Tree x={60} y={1700} s={0.9} />
    <Sparkle x={b.x} y={b.y - 10} t={span(f, at + 22, at + 40)} r={120} />
    <Cast who={who} pose={pose} at={at2} f={f} />
    {prop && f >= up && <g opacity={pop(f, up, 6)}>{prop(h)}</g>}
    {foot && <Cast who="hero" pose={act(f, [[at, 'lookFar', 'thinking'], [at + 30, 'pointUp', 'smiling']])} at={P(lerp(-100, 150, easeOut(span(f, at, at + 24))), 1780, 0.95)} f={f} />}
    {G(`${id}-g`)}
  </Shot>
}

// ============================================================ STEP TWO (s8–s9): build a solution people really need
const BlStep2: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), build8 = c('s8:build'), need8 = c('s8:need'), houston8 = c('s8:houston'), dropbox8 = c('s8:dropbox'), so8 = c('s8:so'), access8 = c('s8:access'),
    any8 = c('s8:any'), computer8 = c('s8:computer'), without8 = c('s8:without'), usb8 = c('s8:usb')
  const s9 = c('s9'), problem9 = c('s9:problem'), learn9 = c('s9:learn'), actually9 = c('s9:actually'), and9 = c('s9:and'), build9 = c('s9:build'), around9 = c('s9:around')
  const shot = cut(f, [[s8, 'stair'], [build8, 'code'], [so8, 'any'], [without8, 'free'], [s9, 'talk'], [learn9, 'learn'], [build9, 'build']])

  if (shot === 'stair') return <StairShot f={f} i={2} at={s8} id="c1" prop={(h) => <OpenBox x={h.x} y={h.y - 60} s={0.32} />} />
  if (shot === 'code') {
    // # Houston builds it: at his desk, code flies up the left monitor; on "Dropbox" the open box pops onto the right monitor with sync arrows
    const box = pop(f, dropbox8, 10)
    return <Shot cam={{ x: 620, y: 1060, z: lerp(1.05, 1.12, easeInOut(span(f, build8, so8))) }}>
      <DevRoom id="c2" />
      <DevDesk x={720} y={1400} />
      <g transform="translate(870 1235)"><rect x={-116} y={-71} width={232} height={142} fill="#F4F8FF" />
        <g opacity={1 - box}>{[0, 1, 2].map((k) => <Folder key={k} x={-70 + k * 70} y={0} s={0.7} c={[SUN, CORAL, MINT][k]} />)}</g>
        <g opacity={box}><OpenBox x={0} y={-6} s={0.34 * (0.6 + 0.4 * box)} />
          <path d="M-80 -30 A90 60 0 0 1 80 -30" stroke={GREEN} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M80 -30 l-4 -20 M80 -30 l-20 2" stroke={GREEN} strokeWidth={7} strokeLinecap="round" />
          <path d="M80 40 A90 60 0 0 1 -80 40" stroke={GREEN} strokeWidth={7} fill="none" strokeLinecap="round" /></g></g>
      {Array.from({ length: 5 }, (_, k) => { const t = ((f - build8) / 50 + k / 5) % 1; return f < dropbox8 ? <rect key={k} x={590 + rr(k) * 100} y={1300 - t * 150} width={50 + rr(k + 4) * 60} height={8} rx={4} fill={['#5AE0A0', '#7AB4FF', '#FFD25A'][k % 3]} opacity={1 - t} /> : null })}
      <Sparkle x={870} y={1220} t={span(f, dropbox8, dropbox8 + 18)} c={BLUE} r={160} />
      <Cast who="blHouston" pose={act(f, [[build8, 'point', 'thinking'], [need8, 'explain', 'neutral'], [houston8, 'point', 'smiling'], [dropbox8, 'celebrate', 'smiling']])} at={P(330, 1720, 1.05)} f={f} />
      {G('c2-g', '#E8FFF8')}
    </Shot>
  }
  if (shot === 'any') {
    // # access their files from any computer: a cutaway building — an office, a library, a flat — each person at a computer;
    // # folders float down from the big cloud box into each screen, one per beat
    const rooms: [number, string, string, string, number][] = [[620, '#FFE2B8', 'blFriendA', 'office', access8], [960, '#D8F0E0', 'blFriendC', 'library', any8], [1300, '#E8E0FF', 'stGuestA', 'home', computer8]]
    return <Shot cam={still()}>
      <DaySky id="c3-sky" h={1700} />
      <Cloud x={540} y={300} s={1.6} /><OpenBox x={540} y={260} s={0.55} />
      {/* # the building shell */}
      <rect x={110} y={560} width={860} height={1080} fill="#F0A07A" stroke={INK} strokeWidth={8} />
      <path d="M90 560 L540 470 L990 560 Z" fill={WOOD2c} stroke={INK} strokeWidth={6} />
      {rooms.map(([y, wall, who, kind, at], k) => <g key={kind}>
        <rect x={140} y={y} width={800} height={300} fill={wall} stroke={INK} strokeWidth={5} />
        {Array.from({ length: 8 }, (_, d) => <circle key={d} cx={180 + d * 100} cy={y + 40} r={5} fill="#FFFFFF" opacity={0.6} />)}
        <rect x={140} y={y + 260} width={800} height={40} fill={['#C98A52', '#B8BCC4', '#D89A5E'][k]} />
        <rect x={720} y={y + 50} width={180} height={140} rx={8} fill={SKYc} stroke={INK} strokeWidth={5} /><path d={`M810 ${y + 50} V${y + 190}`} stroke={INK} strokeWidth={4} />
        {kind === 'library' && Array.from({ length: 10 }, (_, b) => <rect key={b} x={180 + b * 22} y={y + 80 + (b % 3) * 6} width={18} height={70 - (b % 3) * 6} fill={[CORAL, BLUE, SUN, MINT, LILAC][b % 5]} stroke={INK} strokeWidth={2} />)}
        {kind === 'office' && <g><rect x={180} y={y + 70} width={140} height={90} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d={`M200 ${y + 140} l30 -30 l30 20 l40 -40`} stroke={GREEN} strokeWidth={5} fill="none" /></g>}
        {kind === 'home' && <g><PotPlant x={230} y={y + 260} s={0.4} pot={CORAL} /><rect x={300} y={y + 80} width={90} height={70} fill={GOLD} stroke={INK} strokeWidth={4} /></g>}
        <rect x={420} y={y + 190} width={300} height={16} rx={5} fill={WOOD2c} stroke={INK} strokeWidth={4} /><path d={`M440 ${y + 206} V${y + 260} M700 ${y + 206} V${y + 260}`} stroke={INK} strokeWidth={6} />
        <rect x={560} y={y + 90} width={130} height={92} rx={6} fill="#1E2230" stroke={INK} strokeWidth={4} /><rect x={568} y={y + 98} width={114} height={72} fill="#F4F8FF" />
        <Folder x={625} y={y + 134} s={0.6} c={[SUN, CORAL, MINT][k]} o={pop(f, at + 10, 6)} />
        <Cast who={who} pose={act(f, [[so8, 'point', 'neutral'], [at + 10, 'thumbsUp', 'smiling']])} at={P(470, y + 268, 0.42)} f={f} />
        {/* # folder in flight from the cloud box to this screen */}
        {(() => { const t = easeInOut(span(f, at - 6, at + 10)); return t > 0 && t < 1 ? <Folder x={lerp(540, 625, t)} y={lerp(300, y + 134, t)} s={0.9} c={[SUN, CORAL, MINT][k]} /> : null })()}
      </g>)}
      <rect x={0} y={1640} width={SW} height={280} fill="#E8DCC8" /><rect x={0} y={1640} width={SW} height={16} fill="#C8BCA8" stroke={INK} strokeWidth={4} />
      <Tree x={60} y={1700} s={0.8} /><Tree x={1020} y={1700} s={0.75} c={['#5AC878', '#36A058']} />
      {G('c3-g')}
    </Shot>
  }
  if (shot === 'free') {
    // # without carrying a USB stick: Houston strolls down the street hands-free, laptop under his arm; the USB in his thought gets crossed out
    const walk = span(f, without8, s9)
    return <Shot cam={{ x: 540, y: 1000, z: 1.0 }}>
      <CityStreet id="c4" warm />
      <Cast who="stGuestB" pose={act(f, [[without8, 'walkA', 'neutral', 'walkB', 10]])} at={P(lerp(1000, 860, walk), 1530, 0.62)} f={f} flip />
      <Cast who="blHouston" pose={act(f, [[without8, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(240, 480, walk), 1740, 1.1)} f={f} />
      <Thought x={lerp(620, 800, walk)} y={760} s={0.75} o={pop(f, without8 + 4, 8)}><USB x={-40} y={0} s={1.1} /><NoCross x={0} y={0} s={0.9} t={span(f, usb8 - 2, usb8 + 12)} /></Thought>
      {G('c4-g')}
    </Shot>
  }
  if (shot === 'talk') {
    // # your move — talk to the people who have the problem: a community hall meetup; three people each show their trouble in a bubble
    const three: [string, number][] = [['blFriendB', 580], ['plMum', 760], ['stGuestA', 950]]
    return <Shot cam={{ x: 560, y: 1020, z: 1.0 }}>
      <Hall id="c5" /><HallFront />
      {three.map(([who, x], k) => <Cast key={who} who={who} pose={act(f, [[s9, 'idle', 'neutral'], [problem9 + k * 3, 'talk', 'worried']])} at={P(x, 1720 - (k % 2) * 30, 0.86)} f={f} flip />)}
      {three.map(([, x], k) => <IconBubble key={k} x={x - 10} y={1110 - (k % 2) * 30} s={0.72} kind={(['files', 'usb', 'q'] as const)[k]} o={pop(f, problem9 + k * 4, 8)} flip />)}
      <Cast who="hero" pose={act(f, [[s9, 'waveA', 'smiling'], [problem9 - 6, 'present', 'smiling']])} at={P(240, 1760, 1.05)} f={f} />
      {G('c5-g')}
    </Shot>
  }
  if (shot === 'learn') {
    // # learn what they actually need: you write it down in your notebook while she explains; the lines fill
    const lines = clamp01(span(f, learn9, build9)) * 7
    const pose = act(f, [[learn9, 'hold', 'thinking'], [actually9, 'hold', 'smiling']]), at = P(330, 1760, 1.1), h = handOf(pose, at)
    return <Shot cam={{ x: 560, y: 1100, z: 1.12 }}>
      <Hall id="c6" /><HallFront />
      <Cast who="plMum" pose={act(f, [[learn9, 'explain', 'smiling'], [and9, 'countOne', 'smiling']])} at={P(780, 1730, 1.0)} f={f} flip />
      <IconBubble x={760} y={1020} s={0.7} kind="files" o={pop(f, learn9, 8)} flip />
      <Cast who="hero" pose={pose} at={at} f={f} />
      <g transform={`translate(${h.x + 40} ${h.y - 20}) rotate(-8) scale(0.5)`}>
        <rect x={-130} y={-170} width={260} height={340} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-100} y={-130 + k * 42} width={(140 + rr(k) * 60) * clamp01(lines - k)} height={14} rx={7} fill={BLUE} opacity={0.75} />)}
      </g>
      {G('c6-g')}
    </Shot>
  }
  // # build your solution around it: your garage workshop; the parts slide together on the bench around the notebook page into your product
  const m = easeInOut(span(f, build9 + 2, around9 + 10))
  return <Shot cam={{ x: 560, y: 1080, z: 1.05 }}>
    <Workshop id="c7" />
    <WorkBench x={700} y={1440} w={600} />
    <g transform="translate(720 1440)">
      <g transform={`translate(0 ${-20})`}><rect x={-70} y={-110} width={140} height={100} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} opacity={1 - m} />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={-50} y={-90 + k * 20} width={90} height={8} rx={4} fill={BLUE} opacity={0.7 * (1 - m)} />)}</g>
      <g transform={`translate(${lerp(-220, 0, m)} 0)`}><rect x={-80} y={-40} width={160} height={40} rx={10} fill={BLUE} stroke={INK} strokeWidth={5} /></g>
      <g transform={`translate(${lerp(220, 0, m)} ${lerp(-60, -40, m)})`}><rect x={-80} y={-70} width={160} height={70} rx={14} fill={BLUE} stroke={INK} strokeWidth={5} opacity={m > 0.95 ? 0 : 1} /></g>
      <g transform={`translate(0 ${lerp(-260, -96, m)})`} opacity={m > 0.95 ? 0 : 1}><circle r={30} fill="#FFFFFF" stroke={INK} strokeWidth={5} /></g>
      {m > 0.95 && <SimpleBox x={0} y={0} s={1} on={pop(f, around9 + 8, 6)} />}
      <Hammer x={-230} y={-16} s={0.8} r={-80} />
    </g>
    <Sparkle x={720} y={1340} t={span(f, around9 + 6, around9 + 24)} c={GREEN} r={180} />
    <Cast who="hero" pose={act(f, [[build9, 'push', 'thinking'], [around9 + 6, 'taDa', 'smiling']])} at={P(270, 1760, 1.08)} f={f} />
    {G('c7-g')}
  </Shot>
}
const WOOD2c = '#A86A38', SKYc = '#8ED2FF'

// ============================================================ STEP THREE (s10–s13): prove people will pay
const BlStep3: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), pay10 = c('s10:pay'), before10 = c('s10:before'), houston10 = c('s10:houston'), video10 = c('s10:video'), work10 = c('s10:work')
  const s11 = c('s11'), waiting11 = c('s11:waiting'), jumped11 = c('s11:jumped'), five11 = c('s11:five'), seventy11 = c('s11:seventyfive')
  const s12 = c('s12'), before12 = c('s12:before'), time12 = c('s12:time'), money12 = c('s12:money'), building12 = c('s12:building'), make12 = c('s12:make'), simple12 = c('s12:simple'),
    page12 = c('s12:page'), video12 = c('s12:video'), ask12 = c('s12:ask'), sign12 = c('s12:sign'), early12 = c('s12:early'), access12 = c('s12:access')
  const s13 = c('s13'), lots13 = c('s13:lots'), build13 = c('s13:build'), confidence13 = c('s13:confidence'), if2 = c('s13:if#2'), dont13 = c("s13:don't"), nothing13 = c('s13:nothing'), wasted13 = c('s13:wasted')
  const shot = cut(f, [[s10, 'stair'], [before10, 'video'], [s11, 'night'], [s12, 'spend'], [make12, 'page'], [ask12, 'park'], [s13, 'lots'], [build13, 'confident'], [if2, 'none']])

  if (shot === 'stair') return <StairShot f={f} i={3} at={s10} id="d1" hold={pay10 - 6} prop={(h) => <Coin x={h.x} y={h.y - 30} s={1.2} />} />
  if (shot === 'video') {
    // # before the product was ready (a half-taped prototype on the desk), Houston films a three-minute video of how it would work
    return <Shot cam={{ x: 600, y: 1080, z: 1.06 }}>
      <DevRoom id="d2" />
      <DevDesk x={720} y={1400} />
      <g transform="translate(870 1235)"><rect x={-116} y={-71} width={232} height={142} fill="#1E2230" /><VideoCard x={0} y={-6} s={0.82} o={pop(f, video10, 8)} />
        <rect x={-100} y={52} width={200 * clamp01(span(f, video10, work10 + 20))} height={8} rx={4} fill={RED} /></g>
      <ProtoBox x={560} y={1330} s={0.45} />
      <Tripod x={960} y={1820} s={1.0} rec={pop(f, houston10, 6)} />
      <Cast who="blHouston" pose={act(f, [[before10, 'scratchHead', 'thinking'], [houston10, 'present', 'smiling'], [work10, 'explain', 'smiling']])} at={P(400, 1750, 1.05)} f={f} />
      {G('d2-g', '#E8FFF8')}
    </Shot>
  }
  if (shot === 'night') {
    // # overnight, his waiting list jumped from five thousand to seventy-five thousand: night turns to sunrise in the loft window;
    // # the laptop's sign-up list fills and the count runs up; Houston jumps
    const day = easeInOut(span(f, s11, jumped11 + 10)), n = lerp(5000, 75000, easeInOut(span(f, five11, seventy11 + 18)))
    return <Shot cam={still()}>
      <Loft id="d3" t={day} />
      <Bed x={330} y={1560} s={0.95} />
      <g transform="translate(860 1420)"><rect x={-150} y={0} width={300} height={24} rx={6} fill="#E8C898" stroke="#22202E" strokeWidth={5} /><path d="M-130 24 V340 M130 24 V340" stroke="#22202E" strokeWidth={10} /></g>
      <Laptop x={860} y={1420} s={0.72}><SignupList n={lerp(1, 6, easeInOut(span(f, waiting11, seventy11 + 18)))} /></Laptop>
      <Badge x={760} y={1060} text={fmt(n)} o={pop(f, five11 - 6, 8)} s={0.7} c={n > 70000 ? GREEN : BLUE} />
      <Cast who="blHouston" pose={act(f, [[s11, 'phone', 'neutral'], [jumped11, 'shock', 'shocked'], [seventy11, 'jump', 'smiling'], [seventy11 + 14, 'celebrate', 'smiling']])} at={P(560, 1780, 1.05)} f={f} />
      <Grade id="d3-g" tint={day < 0.5 ? '#A8B8FF' : '#FFE2B0'} tintO={0.06} vig={0.34} />
    </Shot>
  }
  if (shot === 'spend' || shot === 'lots' || shot === 'none') {
    // # your kitchen table. spend: time (a clock) and money (cash) float toward a big build — stop! a red cross.
    // # lots: the laptop's sign-up list fills, you punch the air. none: the list stays empty, you shrug and keep your cash
    const n = shot === 'lots' ? lerp(0.5, 6, easeOut(span(f, s13, lots13 + 30))) : 0
    return <Shot cam={still()}>
      <Kitchen id="d4" />
      <KitchenTable x={680} y={1440} w={600} />
      {shot !== 'spend' && <Laptop x={720} y={1440} s={0.8}><SignupList n={n} /></Laptop>}
      {shot === 'spend' && <g>
        <g opacity={0.55 + 0.45 * (1 - span(f, building12, building12 + 14))}><BigMachine x={760} y={1440} s={0.75} spin={(f - s12) * 2} /></g>
        <g transform={`translate(${lerp(400, 620, easeInOut(span(f, time12, building12)))} ${lerp(1000, 1080, easeInOut(span(f, time12, building12)))})`} opacity={pop(f, time12 - 4, 8)}><circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M0 0 V-46 M0 0 L32 14" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>
        <g transform={`translate(${lerp(980, 860, easeInOut(span(f, money12, building12)))} ${lerp(980, 1060, easeInOut(span(f, money12, building12)))})`} opacity={pop(f, money12 - 4, 8)}><Cash x={0} y={0} s={0.9} /></g>
        <NoCross x={760} y={1250} s={1.2} t={span(f, building12, building12 + 14)} />
      </g>}
      {shot === 'none' && <g>
        <g transform="translate(470 1440)"><ellipse cx={0} cy={-50} rx={70} ry={52} fill={PINK} stroke={INK} strokeWidth={5} /><circle cx={50} cy={-60} r={6} fill={INK} /><ellipse cx={72} cy={-46} rx={16} ry={12} fill="#FF8AA8" stroke={INK} strokeWidth={4} /><rect x={-20} y={-108} width={40} height={10} rx={5} fill={INK} /><path d="M-40 0 V-10 M30 0 V-10" stroke={INK} strokeWidth={10} /></g>
        {(() => { const t = easeInOut(span(f, nothing13, nothing13 + 16)); return t < 1 ? <Cash x={lerp(330, 470, t)} y={lerp(1300, 1340, t)} s={0.5 * (1 - t * 0.6)} /> : null })()}
        <IconBubble x={560} y={1060} s={0.7} kind="yes" o={pop(f, wasted13 - 4, 8)} />
      </g>}
      <Cast who="hero" pose={shot === 'spend' ? act(f, [[s12, 'think', 'thinking'], [before12, 'stop', 'neutral'], [building12, 'crossNoA', 'smiling', 'crossNoB', 10]])
        : shot === 'lots' ? act(f, [[s13, 'point', 'thinking'], [lots13 + 8, 'fistPump', 'smiling']])
        : act(f, [[if2, 'scratchHead', 'thinking'], [dont13, 'shrug', 'neutral'], [nothing13, 'offer', 'smiling'], [wasted13, 'thumbsUp', 'smiling']])} at={P(270, 1760, 1.1)} f={f} />
      {G('d4-g')}
    </Shot>
  }
  if (shot === 'page') {
    // # make a simple page or video: on your laptop the page builds — the box picture, then the green button; then a little video card
    return <Shot cam={{ x: 640, y: 1180, z: 1.15 }}>
      <Kitchen id="d5" />
      <KitchenTable x={680} y={1440} w={600} />
      <Laptop x={720} y={1440} s={1.0}>
        <g opacity={pop(f, simple12, 8)}><SignupPage press={0} /></g>
        <g opacity={pop(f, video12, 8)}><g transform="translate(240 40) scale(0.32)"><VideoCard x={0} y={0} s={1} /></g></g>
      </Laptop>
      <Cast who="hero" pose={act(f, [[make12, 'point', 'thinking'], [page12, 'present', 'smiling']])} at={P(300, 1760, 1.1)} f={f} />
      {G('d5-g')}
    </Shot>
  }
  if (shot === 'park') {
    // # and ask people to sign up for early access: in the park, people on their phones tap the green button — ticks pop over each
    const ppl: [string, number, number, number][] = [['blFriendA', 230, 1700, sign12], ['plDad', 470, 1740, sign12 + 6], ['blFriendD', 700, 1700, early12], ['stGuestB', 920, 1730, access12]]
    return <Shot cam={still()}>
      <Park id="d6" />
      {ppl.map(([who, x, y, at], k) => { const pose = act(f, [[ask12, 'phone', 'neutral'], [at + 6, 'phone', 'smiling']]), a = P(x, y, 0.82), h = handOf(pose, a, k % 2 === 1)
        return <g key={who}><Cast who={who} pose={pose} at={a} f={f} flip={k % 2 === 1} />
          <Phone x={h.x} y={h.y - 20} s={0.32}><SignupPage w={120} h={220} press={pop(f, at, 4)} /></Phone>
          <IconBubble x={x + (k % 2 ? -40 : 40)} y={y - 600} s={0.5} kind="yes" o={pop(f, at + 4, 8)} flip={k % 2 === 1} /></g> })}
      {G('d6-g')}
    </Shot>
  }
  // # build with confidence: in the workshop, hammer in hand, a row of finished products on the bench
  const pose = act(f, [[build13, 'hold', 'smiling'], [confidence13, 'confident', 'smiling']]), at = P(270, 1760, 1.1), h = handOf(pose, at)
  return <Shot cam={{ x: 560, y: 1060, z: 1.04 }}>
    <Workshop id="d7" />
    <WorkBench x={720} y={1440} w={580} />
    {[0, 1, 2].map((k) => <g key={k} opacity={pop(f, build13 + k * 5, 6)}><SimpleBox x={560 + k * 160} y={1440} s={0.7} on={1} /></g>)}
    <Cast who="hero" pose={pose} at={at} f={f} />
    {f < confidence13 && <Hammer x={h.x} y={h.y} s={0.7} r={-30} />}
    <Sparkle x={720} y={1300} t={span(f, confidence13, confidence13 + 20)} c={GOLD} r={220} />
    {G('d7-g')}
  </Shot>
}

// ============================================================ STEP FOUR (s14–s15): build an MVP
const BlStep4: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), the14 = c('s14:the'), simple14 = c('s14:simple'), test14 = c('s14:test'), and14 = c('s14:and'), invited14 = c('s14:invited'), small14 = c('s14:small'), groups14 = c('s14:groups')
  const s15 = c('s15'), build15 = c('s15:build'), simplest15 = c('s15:simplest'), one15 = c('s15:one'), job15 = c('s15:job'), and15 = c('s15:and'), real15 = c('s15:real'), users15 = c('s15:users'), fast15 = c('s15:fast')
  const shot = cut(f, [[s14, 'stair'], [the14, 'test'], [and14, 'invite'], [s15, 'simple'], [and15, 'ship']])

  if (shot === 'stair') return <StairShot f={f} i={4} at={s14} id="e1" prop={(h) => <ProtoBox x={h.x} y={h.y - 40} s={0.3} />} />
  if (shot === 'test') {
    // # the first Dropbox was a simple test version: the taped cardboard prototype on the desk; one folder hops into it on screen
    const hop = easeInOut(span(f, test14, test14 + 20))
    return <Shot cam={{ x: 620, y: 1100, z: 1.1 }}>
      <DevRoom id="e2" />
      <DevDesk x={720} y={1400} />
      <g transform="translate(870 1235)"><rect x={-116} y={-71} width={232} height={142} fill="#F4F8FF" /><OpenBox x={40} y={4} s={0.26} />
        <Folder x={lerp(-60, 40, hop)} y={lerp(0, -10, hop) - Math.sin(hop * Math.PI) * 40} s={0.7} o={1 - span(f, test14 + 18, test14 + 24)} /></g>
      <ProtoBox x={600} y={1300} s={0.62} o={pop(f, the14, 8)} />
      <Sparkle x={600} y={1300} t={span(f, simple14, simple14 + 18)} c={SUN} r={140} />
      <Cast who="blHouston" pose={act(f, [[the14, 'present', 'smiling'], [test14, 'thumbsUp', 'smiling']])} at={P(330, 1720, 1.05)} f={f} />
      {G('e2-g', '#E8FFF8')}
    </Shot>
  }
  if (shot === 'invite') {
    // # people from the waiting list were invited in small groups: a queue behind velvet ropes at the office door; Houston waves
    // # a group of three in; the doors open for them while the rest wait their turn
    const go = easeInOut(span(f, invited14, groups14 + 12)), open = easeOut(span(f, invited14 - 6, invited14 + 8))
    const group: [string, number][] = [['blFriendA', 0], ['plMum', 1], ['blFriendB', 2]]
    const wait: [string, number][] = [['stGuestA', 760], ['blFriendD', 880], ['plDad', 1000]]
    return <Shot cam={still()}>
      <Entrance id="e3" open={open} />
      <Crowd n={9} x0={600} x1={1120} y={1450} s={0.5} colors={[CORAL, BLUE, SUN, MINT, LILAC, PINK]} o={0.9} />
      {[640, 800, 960].map((sx) => <Stanchion key={sx} x={sx} y={1560} s={0.9} />)}
      <path d="M640 1420 Q720 1450 800 1420 Q880 1450 960 1420" stroke={RED} strokeWidth={14} fill="none" />
      {wait.map(([who, x], k) => <Cast key={who} who={who} pose={act(f, [[and14, 'idle', 'neutral'], [small14 + k * 3, 'pockets', 'smiling']])} at={P(x, 1680 + (k % 2) * 30, 0.82)} f={f} flip />)}
      {group.map(([who, k]) => <Cast key={who} who={who} pose={act(f, [[and14, 'idle', 'smiling'], [invited14, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(560 + k * 70, 470 + k * 40, go), lerp(1720 - k * 20, 1360, go), lerp(0.85, 0.5, go))} f={f} flip o={1 - span(f, groups14 + 4, groups14 + 12)} />)}
      <Cast who="blHouston" pose={act(f, [[and14, 'waveA', 'smiling', 'waveB', 10], [invited14, 'present', 'smiling']])} at={P(220, 1760, 1.05)} f={f} />
      {G('e3-g')}
    </Shot>
  }
  if (shot === 'simple') {
    // # build the simplest version that does the one main job: you push the huge gadget machine off the bench and hold up the one-button box; it lights green
    const away = easeInOut(span(f, simplest15 - 4, simplest15 + 18)), lift = span(f, one15 - 4, one15 + 6)
    const pose = act(f, [[s15, 'think', 'thinking'], [build15, 'scratchHead', 'thinking'], [simplest15 - 4, 'push', 'neutral'], [one15, 'holdUp', 'smiling']]), at = P(300, 1760, 1.1), h = handOf(pose, at)
    return <Shot cam={{ x: 560, y: 1060, z: 1.04 }}>
      <Workshop id="e4" />
      <WorkBench x={740} y={1440} w={580} />
      <g transform={`translate(${lerp(0, 500, away)} ${lerp(0, 60, away * away)}) rotate(${away * 20} 640 1440)`} opacity={1 - away * 0.9}><BigMachine x={640} y={1440} s={0.72} spin={(f - s15) * 3} /></g>
      {lift < 1 ? <SimpleBox x={lerp(900, h.x, lift)} y={lerp(1440, h.y + 30, lift)} s={0.7} on={0} /> : <SimpleBox x={h.x} y={h.y + 30} s={0.7} on={pop(f, job15, 6)} />}
      <Sparkle x={h.x} y={h.y - 30} t={span(f, job15, job15 + 18)} c={GREEN} r={150} />
      <Cast who="hero" pose={pose} at={at} f={f} />
      {G('e4-g')}
    </Shot>
  }
  // # and get it to real users fast: you dash across the plaza with the box; three people catch one each and hold it up
  const run = easeInOut(span(f, and15, fast15 + 10))
  const users: [string, number, number][] = [['blFriendC', 610, real15], ['stGuestA', 790, users15], ['blFriendD', 970, fast15]]
  return <Shot cam={{ x: 540, y: 1000, z: 1.0 }}>
    <Plaza id="e5" />
    <Crowd n={14} x0={-20} x1={1100} y={1200} s={0.42} colors={[CORAL, BLUE, SUN, MINT, LILAC, PINK]} o={0.85} />
    {users.map(([who, x, at], k) => { const pose = act(f, [[and15, 'idle', 'neutral'], [at, 'receive', 'smiling'], [at + 8, 'holdUp', 'smiling']]), a = P(x, 1700 + (k % 2) * 40, 0.86), h = handOf(pose, a, true)
      return <g key={who}><Cast who={who} pose={pose} at={a} f={f} flip />{f >= at + 8 && <SimpleBox x={h.x} y={h.y + 20} s={0.45} on={1} />}</g> })}
    <Speed x={lerp(60, 350, run)} y={1700} o={run > 0.02 && run < 0.98 ? 1 : 0} />
    <Cast who="hero" pose={act(f, [[and15, 'runA', 'smiling', 'runB', 7], [fast15 + 10, 'taDa', 'smiling']])} at={P(lerp(60, 310, run), 1780, 1.05)} f={f} />
    {G('e5-g')}
  </Shot>
}

// ============================================================ STEP FIVE (s16–s18): get your first customers
const BlStep5: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), get16 = c('s16:get'), customers16 = c('s16:customers'), houston16 = c('s16:houston'), posted16 = c('s16:posted'), video16 = c('s16:video'), in16 = c('s16:in'), online16 = c('s16:online'), communities16 = c('s16:communities'),
    people16 = c('s16:people'), like16 = c('s16:like'), spent16 = c('s16:spent')
  const s17 = c('s17'), talk17 = c('s17:talk'), ten17 = c('s17:ten'), yourself17 = c('s17:yourself'), watch17 = c('s17:watch'), product17 = c('s17:product'), resolve17 = c('s17:resolve'),
    every17 = c('s17:every'), complaint17 = c('s17:complaint'), quickly17 = c('s17:quickly')
  const s18 = c('s18'), whats18 = c("s18:what's"), broken18 = c('s18:broken'), satisfied18 = c('s18:satisfied'), recommend18 = c('s18:recommend'), free18 = c('s18:free')
  const shot = cut(f, [[s16, 'stair'], [houston16, 'post'], [in16, 'forum'], [s17, 'ten'], [watch17, 'watch'], [resolve17, 'resolve'], [s18, 'broken'], [satisfied18, 'recommend']])

  if (shot === 'stair') return <StairShot f={f} i={5} at={s16} id="g1" hold={get16} prop={(h) => <VideoCard x={h.x} y={h.y - 50} s={0.4} />} />
  if (shot === 'post') {
    // # Houston posted the video himself: at a café table, he hits post — the video card lifts off his laptop and flies away
    const fly = easeInOut(span(f, video16, in16 + 4))
    return <Shot cam={{ x: 560, y: 1080, z: 1.05 }}>
      <Cafe id="g2" />
      <BackTable x={900} y={1430} s={0.62} a={SUN} b={TEAL} />
      <BackTable x={200} y={1440} s={0.55} a={PINK} b={CORAL} />
      <CafeChair x={330} y={1780} s={1.15} />
      <Cast who="blHouston" pose={act(f, [[houston16, 'typeSit', 'thinking'], [posted16, 'typeSit', 'smiling']])} at={P(380, 1780, 1.1)} f={f} />
      <CafeTable x={450} y={1556} s={1.25} />
      <Laptop x={500} y={1520} s={0.62}><g transform="translate(150 95) scale(0.9)"><VideoCard x={0} y={0} s={1} o={1 - fly} /></g></Laptop>
      {fly > 0 && <VideoCard x={lerp(500, 900, fly)} y={lerp(1400, 500, fly)} s={lerp(0.5, 0.9, fly)} o={1} />}
      {G('g2-g')}
    </Shot>
  }
  if (shot === 'forum') {
    // # in online communities where people like him spent time: inside a giant browser window, a cosy lounge of programmers;
    // # the video drops onto their big screen — hearts and ticks pop up all over the room
    const land = easeOut(span(f, in16, online16 + 6))
    return <Shot cam={still()}>
      <ForumRoom id="g3" />
      <VideoCard x={678} y={lerp(-100, 520, land)} s={lerp(0.6, 1.2, land)} />
      {([[200, 1000, people16], [380, 980, like16], [820, 960, spent16]] as [number, number, number][]).map(([x, y, at], k) => <g key={k}>
        <IconBubble x={x} y={y} s={0.5} kind="yes" o={pop(f, at, 8)} flip={k === 2} />
        <Heart x={x + 60} y={y - 120 - (f - at) * 0.6} s={0.6} o={f > at ? clamp01(1 - (f - at) / 50) : 0} /></g>)}
      <Cast who="blFriendB" pose={act(f, [[in16, 'lookFar', 'neutral'], [communities16, 'thumbsUp', 'smiling']])} at={P(560, 1720, 0.82)} f={f} />
      <Cast who="blFriendD" pose={act(f, [[in16, 'lookFar', 'thinking'], [like16, 'clapA', 'smiling', 'clapB', 8]])} at={P(860, 1720, 0.82)} f={f} flip />
      {G('g3-g')}
    </Shot>
  }
  if (shot === 'ten') {
    // # your move — talk to ten customers yourself: your shop; a line of customers; ten little faces fill in above as you talk to them
    const n = clamp01(span(f, ten17, watch17)) * 10
    const line: [string, number][] = [['plMum', 650], ['blFriendC', 790], ['stGuestA', 910], ['plDad', 1020]]
    return <Shot cam={still()}>
      <Shop id="g4" />
      <ShopCounter x={760} y={1380} w={560} />
      {Array.from({ length: 10 }, (_, k) => <g key={k} opacity={0.25 + 0.75 * clamp01(n - k)} transform={`translate(${130 + k * 92} 300)`}><circle r={30} fill={[CORAL, TEAL, SUN, LILAC, PINK, MINT][k % 6]} stroke={INK} strokeWidth={4} /><circle cx={-9} cy={-4} r={4} fill={INK} /><circle cx={9} cy={-4} r={4} fill={INK} /><path d="M-10 10 q10 8 20 0" stroke={INK} strokeWidth={3} fill="none" /></g>)}
      {line.map(([who, x], k) => <Cast key={who} who={who} pose={act(f, [[s17, 'idle', 'neutral'], [talk17 + k * 6, k === 0 ? 'talk' : 'pockets', 'smiling']])} at={P(x, 1720 + (k % 2) * 30, 0.86 - k * 0.03)} f={f} flip />)}
      <Cast who="hero" pose={act(f, [[s17, 'waveA', 'smiling'], [talk17, 'talk', 'smiling'], [yourself17, 'present', 'smiling']])} at={P(270, 1760, 1.08)} f={f} />
      {G('g4-g')}
    </Shot>
  }
  if (shot === 'watch' || shot === 'broken') {
    // # watch them use your product: a customer tries your app on the counter laptop; she frowns at a red error — you watch, then note it.
    // # broken: close on the screen — the button is cracked; she points, you nod
    const err = shot === 'watch' ? pop(f, product17, 8) : 1
    return <Shot cam={shot === 'watch' ? { x: 600, y: 1100, z: 1.08 } : { x: 680, y: 1180, z: lerp(1.2, 1.32, easeInOut(span(f, s18, satisfied18))) }}>
      <Shop id="g5" />
      <ShopCounter x={720} y={1400} w={620} />
      <Laptop x={720} y={1400} s={0.85}>
        <SignupPage press={0} />
        <g opacity={err}><path d="M110 140 l20 10 l-10 10 l25 8 l-8 12" stroke={RED} strokeWidth={5} fill="none" /><circle cx={250} cy={40} r={22} fill={RED} /><text x={250} y={51} textAnchor="middle" fill="#FFFFFF" style={BB(32)}>!</text></g>
      </Laptop>
      <Cast who="plMum" pose={shot === 'watch' ? act(f, [[watch17, 'point', 'neutral'], [product17, 'scratchHead', 'worried']]) : act(f, [[s18, 'point', 'worried'], [broken18, 'point', 'angry']])} at={P(940, 1740, 1.0)} f={f} flip />
      <Cast who="hero" pose={shot === 'watch' ? act(f, [[watch17, 'think', 'thinking']]) : act(f, [[s18, 'think', 'thinking'], [whats18, 'nodA', 'thinking', 'nodB', 10]])} at={P(320, 1760, 1.08)} f={f} />
      {G('g5-g')}
    </Shot>
  }
  if (shot === 'resolve') {
    // # and resolve every complaint quickly: you type at the counter; complaint bubbles flip from red crosses to green ticks, one by one
    const ats = [every17, complaint17, quickly17]
    return <Shot cam={{ x: 560, y: 1060, z: 1.04 }}>
      <Shop id="g6" />
      <ShopCounter x={720} y={1400} w={620} />
      <Laptop x={720} y={1400} s={0.85}><SignupPage press={1} /></Laptop>
      {ats.map((at, k) => { const done = f >= at + 4; return <IconBubble key={k} x={560 + k * 200} y={820 - (k % 2) * 80} s={0.65} kind={done ? 'yes' : 'no'} o={1} flip={k === 2} /> })}
      {ats.map((at, k) => <Sparkle key={`s${k}`} x={560 + k * 200} y={820 - (k % 2) * 80} t={span(f, at + 4, at + 18)} c={GREEN} r={110} />)}
      <Cast who="hero" pose={act(f, [[resolve17, 'point', 'thinking'], [complaint17, 'present', 'smiling'], [quickly17 + 10, 'thumbsUp', 'smiling']])} at={P(310, 1760, 1.08)} f={f} />
      {G('g6-g')}
    </Shot>
  }
  // # satisfied customers recommend you for free: outside on the street she tells three friends about your shop (your box in her bubble);
  // # they head for your door — a FREE tag pops
  return <Shot cam={{ x: 540, y: 1000, z: 1.0 }}>
    <CityStreet id="g7" />
    <IconBubble x={380} y={980} s={0.85} kind="yes" o={pop(f, satisfied18, 8)} />
    <g opacity={pop(f, satisfied18 + 2, 8)}><SimpleBox x={380} y={990} s={0.5} on={1} /></g>
    {(['blFriendA', 'blFriendB', 'stGuestB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[satisfied18, 'idle', 'neutral'], [recommend18 + k * 4, 'nodA', 'smiling', 'nodB', 10]])} at={P(620 + k * 150, 1720 - (k % 2) * 30, 0.88)} f={f} flip />)}
    <Cast who="plMum" pose={act(f, [[satisfied18, 'talk', 'smiling'], [recommend18, 'point', 'smiling']])} at={P(300, 1760, 1.05)} f={f} />
    <Badge x={800} y={720} text="FREE" o={pop(f, free18 - 4, 8)} s={0.8} c={GREEN} />
    {G('g7-g')}
  </Shot>
}

// ============================================================ STEP SIX (s19–s21): build a growth engine
const BlStep6: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), growth19 = c('s19:growth'), dropbox19 = c('s19:dropbox'), instead19 = c('s19:instead'), ads19 = c('s19:ads'), every19 = c('s19:every'), invited19 = c('s19:invited'), got19 = c('s19:got'),
    both19 = c('s19:both'), free19 = c('s19:free'), space19 = c('s19:space')
  const s20 = c('s20'), fifteen20 = c('s20:fifteen'), grew20 = c('s20:grew'), hundred20 = c('s20:hundred'), users20 = c('s20:users'), four20 = c('s20:four'), million20 = c('s20:million')
  const s21 = c('s21'), reward21 = c('s21:reward'), bringing21 = c('s21:bringing'), friend21 = c('s21:friend'), people21 = c('s21:people'), trust21 = c('s21:trust'), friends21 = c('s21:friends'), ads21 = c('s21:ads')
  const shot = cut(f, [[s19, 'stair'], [dropbox19, 'ads'], [every19, 'invite'], [s20, 'stadium'], [s21, 'reward'], [people21, 'trust']])

  if (shot === 'stair') return <StairShot f={f} i={6} at={s19} id="h1" hold={growth19} prop={(h) => <GiftBox x={h.x} y={h.y + 20} s={0.5} />} />
  if (shot === 'ads' || shot === 'trust') {
    // # instead of ads: a loud billboard (megaphone, cash) towers over the street — it gets a big red cross.
    // # trust: two friends chat under the same billboard; hearts rise between them while the ad is ignored
    const ad = <g><circle cx={140} cy={160} r={90} fill={CORAL} stroke={INK} strokeWidth={6} /><path d="M100 130 L180 90 V230 L100 190 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={70} y={130} width={30} height={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((k) => <path key={k} d={`M210 ${120 + k * 40} l40 ${(k - 1) * 20}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}<Cash x={400} y={190} s={1.1} /><text x={400} y={90} textAnchor="middle" fill={RED} style={BB(80)}>$$$</text></g>
    return <Shot cam={shot === 'ads' ? { x: 540, y: lerp(900, 980, easeInOut(span(f, dropbox19, ads19))), z: 1.0 } : { x: 560, y: 1080, z: 1.06 }}>
      <AdStreet id={shot === 'ads' ? 'h2' : 'h6'} ad={ad} />
      {shot === 'ads' && <NoCross x={540} y={475} s={1.5} t={span(f, ads19 - 4, ads19 + 10)} />}
      {shot === 'ads' && <g>
        <Cast who="stGuestA" pose={act(f, [[dropbox19, 'walkA', 'neutral', 'walkB', 10]])} at={P(lerp(980, 820, span(f, dropbox19, every19)), 1530, 0.62)} f={f} flip />
        <Cast who="blHouston" pose={act(f, [[dropbox19, 'lookFar', 'thinking'], [instead19, 'crossNoA', 'smiling', 'crossNoB', 10]])} at={P(330, 1760, 1.05)} f={f} />
      </g>}
      {shot === 'trust' && <g>
        <rect x={0} y={0} width={SW} height={1300} fill="#FFFFFF" opacity={0.25 * pop(f, ads21 - 6, 10)} />
        <Cast who="blFriendA" pose={act(f, [[people21, 'talk', 'smiling'], [friends21, 'point', 'smiling']])} at={P(330, 1760, 1.05)} f={f} />
        <Cast who="blFriendB" pose={act(f, [[people21, 'nodA', 'smiling', 'nodB', 10]])} at={P(700, 1760, 1.05)} f={f} flip />
        {[0, 1, 2].map((k) => <Heart key={k} x={500 + k * 30} y={1040 - ((f - trust21 - k * 8) * 1.4)} s={0.7} o={f > trust21 + k * 8 ? clamp01(1 - (f - trust21 - k * 8) / 40) : 0} />)}
      </g>}
      {G(shot === 'ads' ? 'h2-g' : 'h6-g')}
    </Shot>
  }
  if (shot === 'invite') {
    // # every friend you invited got you both free space: in your home office you send an invite from your phone; it flies to your
    // # friend's phone — and both your storage meters fill up
    const fly = easeInOut(span(f, invited19 - 4, got19 + 4))
    const p1 = act(f, [[every19, 'phone', 'smiling'], [both19, 'celebrate', 'smiling']]), a1 = P(280, 1760, 1.05), h1 = handOf(p1, a1)
    const p2 = act(f, [[every19, 'phone', 'neutral'], [got19, 'phone', 'smiling'], [both19, 'fistPump', 'smiling']]), a2 = P(800, 1760, 1.05), h2 = handOf(p2, a2, true)
    return <Shot cam={still()}>
      <HomeOffice id="h3" />
      <HomeDesk x={540} y={1430} w={420} />
      <Cast who="hero" pose={p1} at={a1} f={f} />
      <Cast who="blFriendC" pose={p2} at={a2} f={f} flip />
      {f < both19 && <Phone x={h1.x} y={h1.y - 20} s={0.3} />}
      {f < both19 && <Phone x={h2.x} y={h2.y - 20} s={0.3} />}
      {fly > 0 && fly < 1 && <Envelope x={lerp(h1.x, h2.x, fly)} y={lerp(h1.y - 60, h2.y - 60, fly) - Math.sin(fly * Math.PI) * 260} s={0.8} r={lerp(-20, 20, fly)} />}
      <SpaceBar x={280} y={980} s={0.85} v={lerp(0.25, 1, easeOut(span(f, both19, space19 + 10)))} o={pop(f, got19, 8)} />
      <SpaceBar x={800} y={980} s={0.85} v={lerp(0.25, 1, easeOut(span(f, both19 + 4, space19 + 14)))} o={pop(f, got19 + 4, 8)} />
      <Sparkle x={540} y={900} t={span(f, free19, free19 + 20)} c={BLUE} r={200} />
      {G('h3-g')}
    </Shot>
  }
  if (shot === 'stadium') {
    // # in fifteen months, from about a hundred thousand users to four million: a stadium fills tier by tier; the count runs up
    const fill = lerp(0.12, 1, easeInOut(span(f, grew20, million20 + 14))), n = lerp(100000, 4000000, easeInOut(span(f, users20, million20 + 14)))
    return <Shot cam={{ x: 540, y: lerp(1200, 1000, easeInOut(span(f, s20, million20 + 20))), z: lerp(1.25, 1.0, easeInOut(span(f, s20, million20 + 20))) }}>
      <Stadium id="h4" fill={fill} />
      <Badge x={540} y={420} text={fmt(n)} o={pop(f, hundred20 - 6, 8)} s={0.75} c={n > 3900000 ? GREEN : BLUE} />
      <g opacity={pop(f, s20, 8)} transform="translate(540 1780)"><rect x={-180} y={-60} width={360} height={120} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 15 }, (_, k) => <rect key={k} x={-160 + k * 21.5} y={-30} width={16} height={60} rx={4} fill={k < clamp01(span(f, fifteen20, grew20 + 20)) * 15 ? CORAL : '#E2E8F2'} stroke={INK} strokeWidth={2} />)}</g>
      {G('h4-g')}
    </Shot>
  }
  // # your move — reward customers for bringing a friend: in your shop a customer walks in with her friend; you hand them both a gift box
  const walk = easeOut(span(f, s21, bringing21 + 10))
  const pose = act(f, [[s21, 'waveA', 'smiling'], [reward21, 'offer', 'smiling']]), at = P(300, 1760, 1.08), h = handOf(pose, at)
  return <Shot cam={still()}>
    <Shop id="h5" />
    <ShopCounter x={300} y={1380} w={420} />
    <Cast who="hero" pose={pose} at={at} f={f} />
    {f < friend21 && <GiftBox x={h.x} y={h.y + 20} s={0.5} o={pop(f, reward21, 6)} />}
    {(['blFriendA', 'blFriendB'] as const).map((who, k) => { const p = act(f, [[s21, 'walkA', 'smiling', 'walkB', 10], [bringing21 + 10, k === 0 ? 'present' : 'idle', 'smiling'], [friend21 + k * 4, 'holdUp', 'smiling']]), a = P(lerp(1150 + k * 140, 700 + k * 190, walk), 1740 - k * 20, 0.95), hh = handOf(p, a, true)
      return <g key={who}><Cast who={who} pose={p} at={a} f={f} flip />{f >= friend21 + k * 4 && <GiftBox x={hh.x} y={hh.y + 20} s={0.5} c={k ? TEAL : CORAL} />}</g> })}
    {G('h5-g')}
  </Shot>
}

// ============================================================ STEP SEVEN (s22–s24): build a system
const BlStep7: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), build22 = c('s22:build'), system22 = c('s22:system'), houston22 = c('s22:houston'), everything22 = c('s22:everything'), alone22 = c('s22:alone'), hired22 = c('s22:hired'), executive22 = c('s22:executive'), woodside22 = c('s22:woodside'),
    run2 = c('s22:run#2'), sales22 = c('s22:sales'), operations22 = c('s22:operations')
  const s23 = c('s23'), write23 = c('s23:write'), every23 = c('s23:every'), step2 = c('s23:step#2'), so23 = c('s23:so'), team23 = c('s23:team'), without23 = c('s23:without')
  const s24 = c('s24'), only24 = c('s24:only'), works24 = c('s24:works'), there24 = c('s24:there'), stops24 = c('s24:stops'), stop24 = c('s24:stop'), systems24 = c('s24:systems'),
    keep24 = c('s24:keep'), growing24 = c('s24:growing'), without24 = c('s24:without')
  const shot = cut(f, [[s22, 'stair'], [houston22, 'alone'], [hired22, 'hire'], [run2, 'ops'], [s23, 'manual'], [so23, 'team'], [s24, 'stop'], [systems24, 'run']])

  if (shot === 'stair') return <StairShot f={f} i={7} at={s22} id="k1" hold={build22} prop={(h) => <Binder x={h.x} y={h.y - 10} s={0.28} n={6} />} />
  if (shot === 'alone') {
    // # Houston couldn't run everything alone: alone in the early office, juggling — task bubbles crowd around him, papers fly
    const k4: ['files', 'queue', 'q', 'traffic'] = ['files', 'queue', 'q', 'traffic']
    return <Shot cam={{ x: 540, y: 1060, z: lerp(1.0, 1.08, easeInOut(span(f, houston22, hired22))) }}>
      <StartupOffice id="k2" />
      {k4.map((kind, k) => <IconBubble key={kind} x={[300, 760, 230, 850][k]} y={[900, 860, 1160, 1140][k]} s={0.6} kind={kind} o={pop(f, everything22 + k * 4, 6)} flip={k % 2 === 1} />)}
      {Array.from({ length: 6 }, (_, k) => { const t = ((f - houston22) / 40 + k / 6) % 1; return <rect key={k} x={420 + rr(k) * 260 + Math.sin(t * 6 + k) * 30} y={1300 - t * 500} width={60} height={76} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform={`rotate(${(rr(k + 9) - 0.5) * 60 + t * 90} ${450 + rr(k) * 260} ${1300 - t * 500})`} opacity={1 - t} /> })}
      <Cast who="blHouston" pose={act(f, [[houston22, 'nervous', 'worried'], [alone22, 'despair', 'worried']])} at={P(540, 1760, 1.08)} f={f} />
      {G('k2-g')}
    </Shot>
  }
  if (shot === 'hire' || shot === 'ops') {
    // # so he hired top executive Dennis Woodside: Woodside walks in, they shake hands.
    // # to run sales and operations: Woodside at the board with a rising chart, the team busy at their desks; Houston relaxes
    const inW = easeOut(span(f, hired22, executive22 + 6))
    return <Shot cam={shot === 'hire' ? { x: 560, y: 1060, z: 1.04 } : still()}>
      <StartupOffice id={shot === 'hire' ? 'k3' : 'k4'} busy={shot === 'ops'} />
      {shot === 'hire' && <g>
        <Cast who="blWoodside" pose={act(f, [[hired22, 'walkA', 'smiling', 'walkB', 10], [executive22 + 6, 'idle', 'smiling'], [woodside22 - 4, 'handshake', 'smiling']])} at={P(lerp(1150, 650, inW), 1760, 1.05)} f={f} flip />
        <Cast who="blHouston" pose={act(f, [[hired22, 'waveA', 'smiling'], [woodside22 - 4, 'handshake', 'smiling']])} at={P(410, 1760, 1.05)} f={f} />
        <Sparkle x={530} y={1360} t={span(f, woodside22, woodside22 + 18)} r={120} />
      </g>}
      {shot === 'ops' && <g>
        <BarChart x={540} y={1180} s={1.0} v={easeOut(span(f, run2, operations22 + 20))} />
        <Cast who="blStaffA" pose={act(f, [[run2, 'phone', 'smiling']])} at={P(160, 1700, 0.8)} f={f} />
        <Cast who="blStaffB" pose={act(f, [[run2, 'talk', 'smiling']])} at={P(940, 1700, 0.8)} f={f} flip />
        <Cast who="blWoodside" pose={act(f, [[run2, 'explain', 'smiling'], [sales22, 'point', 'smiling']])} at={P(780, 1780, 1.02)} f={f} flip />
        <Cast who="blHouston" pose={act(f, [[run2, 'relief', 'smiling'], [operations22, 'thumbsUp', 'smiling']])} at={P(320, 1780, 1.02)} f={f} />
      </g>}
      {G(shot === 'hire' ? 'k3-g' : 'k4-g')}
    </Shot>
  }
  // # your move (s23–s24): one LIVING set — your bakery — that keeps changing on every phrase (alive.tsx, owner 2026-12-10)
  if (shot === 'manual' || shot === 'team' || shot === 'stop' || shot === 'run') return <YourBakery f={f} c={c} />
  return null
}

// ============================================================ STEP EIGHT (s25–s27): scale up
const BlStep8: React.FC<PieceProps> = ({ f, c }) => {
  const s25 = c('s25'), scale25 = c('s25:scale'), once25 = c('s25:once'), working25 = c('s25:working'), raised25 = c('s25:raised'), two25 = c('s25:two'), million25 = c('s25:million'), dollars25 = c('s25:dollars'),
    investors25 = c('s25:investors'), used25 = c('s25:used'), grow25 = c('s25:grow'), faster25 = c('s25:faster')
  const s26 = c('s26'), four26 = c('s26:four'), launch26 = c('s26:launch'), hundred26 = c('s26:hundred'), users26 = c('s26:users')
  const s27 = c('s27'), runs27 = c('s27:runs'), raise27 = c('s27:raise'), investment27 = c('s27:investment'), reinvest27 = c('s27:reinvest'), profits27 = c('s27:profits'),
    expand27 = c('s27:expand'), markets27 = c('s27:markets'), growth27 = c('s27:growth')
  const shot = cut(f, [[s25, 'stair'], [once25, 'board'], [used25, 'grow'], [s26, 'city'], [s27, 'yours'], [raise27, 'fund'], [expand27, 'map']])

  if (shot === 'stair') return <StairShot f={f} i={8} at={s25} id="m1" hold={scale25} />
  if (shot === 'board') {
    // # it raised two hundred and fifty million dollars from investors: a glass boardroom; two investors slide cash bags down the table to Houston
    const bags = [raised25, two25, million25]
    return <Shot cam={{ x: 540, y: 1060, z: 1.02 }}>
      <Boardroom id="m2" chart={easeOut(span(f, once25, working25 + 20))} />
      <Cast who="blInvA" pose={act(f, [[once25, 'idle', 'smiling'], [raised25, 'offer', 'smiling'], [dollars25, 'handshake', 'smiling']])} at={P(780, 1700, 0.95)} f={f} flip />
      <Cast who="blInvB" pose={act(f, [[once25, 'idle', 'smiling'], [two25, 'present', 'smiling'], [investors25, 'clapA', 'smiling', 'clapB', 9]])} at={P(960, 1720, 0.92)} f={f} flip />
      <BoardTable x={520} y={1440} w={640} />
      {bags.map((at, k) => { const t = easeOut(span(f, at, at + 16)); return f >= at ? <CashBag key={k} x={lerp(760, 300 + k * 90, t)} y={1420} s={0.55} /> : null })}
      <Badge x={540} y={760} text="$250M" o={pop(f, million25, 8)} s={0.8} c={GREEN} />
      <Cast who="blHouston" pose={act(f, [[once25, 'confident', 'smiling'], [raised25, 'receive', 'smiling'], [dollars25, 'celebrate', 'smiling']])} at={P(160, 1760, 1.0)} f={f} />
      {G('m2-g')}
    </Shot>
  }
  if (shot === 'grow') {
    // # and used it to grow faster: the office fills up — new teammates appear desk by desk as the chart shoots up
    return <Shot cam={still()}>
      <StartupOffice id="m3" busy />
      <BarChart x={540} y={1150} s={0.9} v={easeOut(span(f, used25, faster25 + 16))} />
      {(['blStaffA', 'blFriendC', 'blStaffB', 'blFriendD'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[used25, 'idle', 'smiling'], [grow25 + k * 3, k % 2 ? 'thumbsUp' : 'waveA', 'smiling']])} at={P([180, 360, 740, 920][k], 1700 + (k % 2) * 40, 0.82)} f={f} flip={k >= 2} o={pop(f, used25 + k * 4, 8)} />)}
      <Cast who="blHouston" pose={act(f, [[used25, 'present', 'smiling'], [faster25, 'pointUp', 'smiling']])} at={P(540, 1800, 1.0)} f={f} />
      {G('m3-g')}
    </Shot>
  }
  if (shot === 'city') {
    // # four years after launch, a hundred million users: the city at night lights up window by window, each with the little box;
    // # Houston and Woodside look out from a rooftop terrace
    const lit = lerp(0.08, 1, easeInOut(span(f, four26, users26 + 16)))
    return <Shot cam={{ x: 540, y: lerp(1000, 920, easeInOut(span(f, s26, users26 + 30))), z: 1.0 }}>
      <NightCity id="m4" lit={lit} />
      <Badge x={540} y={520} text="100,000,000" o={pop(f, hundred26 - 4, 8)} s={0.62} c={BLUE} />
      <rect x={0} y={1600} width={SW} height={320} fill="#3A3E5C" /><rect x={0} y={1560} width={SW} height={16} fill="#5A6070" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 96} 1576 V1500`} stroke="#5A6070" strokeWidth={8} />)}<path d="M0 1500 H1080" stroke="#5A6070" strokeWidth={10} />
      <PotPlant x={980} y={1640} s={0.6} pot={TEAL} />
      <Cast who="blWoodside" pose={act(f, [[s26, 'lookFar', 'smiling'], [users26, 'clapA', 'smiling', 'clapB', 9]])} at={P(700, 1800, 1.0)} f={f} flip />
      <Cast who="blHouston" pose={act(f, [[s26, 'lookFar', 'thinking'], [hundred26, 'taDa', 'smiling']])} at={P(380, 1800, 1.0)} f={f} />
      <Grade id="m4-g" tint="#A8B8FF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'yours' || shot === 'fund') {
    // # your move — once your system runs without you: your shop humming with your team, you stand back.
    // # raise investment (an investor walks in with a cash bag) or reinvest your profits (coins from the till drop into a pot plant that grows)
    const grow = easeOut(span(f, profits27, expand27))
    return <Shot cam={still()}>
      <Shop id={shot === 'yours' ? 'm5' : 'm6'} />
      <ShopCounter x={720} y={1400} w={560} />
      <Binder x={600} y={1340} s={0.4} r={-4} n={6} />
      <Cast who="blStaffA" pose={act(f, [[s27, 'offer', 'smiling']])} at={P(640, 1740, 0.92)} f={f} />
      <Cast who="blStaffB" pose={act(f, [[s27, 'present', 'smiling']])} at={P(860, 1730, 0.9)} f={f} flip />
      {shot === 'yours' && <g><Gear x={880} y={300} r={46} a={(f - s27) * 3} /><Gear x={950} y={360} r={30} a={-(f - s27) * 4.6} c={TEAL} />
        <Cast who="hero" pose={act(f, [[s27, 'idle', 'smiling'], [runs27, 'confident', 'smiling']])} at={P(250, 1760, 1.08)} f={f} /></g>}
      {shot === 'fund' && <g>
        <Cast who="blInvB" pose={act(f, [[raise27, 'offer', 'smiling']])} at={P(lerp(-120, 150, easeOut(span(f, raise27, investment27 + 8))), 1760, 1.0)} f={f} />
        <CashBag x={lerp(-40, 250, easeOut(span(f, raise27, investment27 + 8)))} y={1380} s={0.5} />
        <PotPlant x={1000} y={1400 + 0} s={lerp(0.6, 1.2, grow)} pot={SUN} />
        {[0, 1, 2].map((k) => { const t = span(f, reinvest27 + k * 5, reinvest27 + k * 5 + 14); return t > 0 && t < 1 ? <Coin key={k} x={lerp(830, 1000, t)} y={lerp(1300, 1260, t) - Math.sin(t * Math.PI) * 160} s={0.7} /> : null })}
        <Cast who="hero" pose={act(f, [[raise27, 'think', 'thinking'], [investment27, 'handshake', 'smiling'], [reinvest27, 'point', 'smiling'], [profits27, 'thumbsUp', 'smiling']])} at={P(420, 1770, 1.02)} f={f} />
      </g>}
      {G(shot === 'yours' ? 'm5-g' : 'm6-g')}
    </Shot>
  }
  // # and expand into new markets for growth: the map room — pins spread from your first shop across the world map; you point
  return <Shot cam={{ x: 540, y: 1000, z: 1.0 }}>
    <MapRoom id="m7" spread={easeOut(span(f, expand27, growth27 + 16))} />
    <Cast who="hero" pose={act(f, [[expand27, 'point', 'smiling'], [growth27, 'celebrate', 'smiling']])} at={P(300, 1780, 1.05)} f={f} />
    {G('m7-g')}
  </Shot>
}

// ============================================================ ENDING (s28–s30)
const BlEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s28 = c('s28'), forgotten28 = c('s28:forgotten'), usb28 = c('s28:usb'), became28 = c('s28:became'), company28 = c('s28:company'), seven28 = c('s28:seven'), dollars28 = c('s28:dollars')
  const s29 = c('s29'), problem29 = c('s29:problem'), keep29 = c('s29:keep'), running29 = c('s29:running'), it29 = c('s29:it'), step29 = c('s29:step'), one29 = c('s29:one')
  const s30 = c('s30'), idea30 = c('s30:idea'), follow30 = c('s30:follow')
  const shot = cut(f, [[s28, 'usb'], [became28, 'tower'], [s29, 'problem'], [it29, 'step']])

  if (shot === 'usb') {
    // # that's how one forgotten USB stick…: back to the stick on Houston's old desk, glinting, the camera closing in
    return <Shot cam={{ x: lerp(600, 610, span(f, s28, became28)), y: lerp(1200, 1360, easeInOut(span(f, s28, became28))), z: lerp(1.1, 1.8, easeInOut(span(f, s28, became28))) }}>
      <DevRoom id="n1" />
      <DevDesk x={720} y={1400} />
      <USB x={600} y={1388} s={0.6} r={-8} glint={pop(f, usb28, 6) * (1 - span(f, usb28 + 12, usb28 + 26))} />
      {G('n1-g', '#E8FFF8')}
    </Shot>
  }
  if (shot === 'tower') {
    // # …became a company worth over seven billion dollars: the stick spins up and grows into the HQ tower; coins burst; everyone cheers
    const m = easeInOut(span(f, became28, company28 + 10))
    return <Shot cam={{ x: 540, y: lerp(1100, 960, m), z: lerp(1.1, 1.0, m) }}>
      <CityStreet id="n2" tower={{ x: 600, y: 1300, s: lerp(0.15, 0.9, m), lit: m, coins: easeOut(span(f, seven28 - 4, dollars28 + 14)) }} warm />
      <g opacity={1 - m}><USB x={600} y={lerp(1300, 900, m)} s={lerp(1.0, 2.2, m)} r={m * 270} /></g>
      <Badge x={600} y={300} text="$7B+" o={pop(f, seven28, 8)} s={0.8} c={GREEN} />
      {(['blFriendA', 'blWoodside', 'blFriendB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[became28, 'lookFar', 'shocked'], [seven28 + k * 3, 'celebrate', 'smiling']])} at={P([840, 980, 120][k], 1560 + (k % 2) * 20, 0.68)} f={f} flip={k < 2} />)}
      <Cast who="blHouston" pose={act(f, [[became28, 'lookFar', 'smiling'], [company28, 'taDa', 'smiling']])} at={P(380, 1750, 1.08)} f={f} />
      {G('n2-g')}
    </Shot>
  }
  if (shot === 'problem') {
    // # that problem you keep running into?: back in your home office the wifi dies again… and again — you groan at the laptop
    const hits = [problem29, keep29, running29]
    return <Shot cam={{ x: 540, y: 1060, z: 1.06 }}>
      <HomeOffice id="n3" />
      <HomeDesk x={700} y={1430} w={560} />
      <Laptop x={700} y={1430} s={0.75}><rect width={300} height={190} fill="#F4F8FF" /><circle cx={150} cy={95} r={30} fill="none" stroke="#9AA4B4" strokeWidth={8} strokeDasharray="40 20" transform={`rotate(${span(f, s29, it29) * 400} 150 95)`} /></Laptop>
      {hits.map((at, k) => <IconBubble key={k} x={[560, 820, 690][k]} y={[1020, 940, 780][k]} s={0.62} kind="wifi" o={pop(f, at, 6)} flip={k === 1} />)}
      <Cast who="hero" pose={act(f, [[s29, 'point', 'neutral'], [keep29, 'facepalm', 'angry'], [running29, 'despair', 'worried']])} at={P(280, 1760, 1.1)} f={f} />
      {G('n3-g')}
    </Shot>
  }
  // # it might be your step one: the giant staircase again — now it's YOU at the foot; step one glows as you step on and point up.
  // # (CTA) the bulb lights above you and you wave
  const b = stepTop(0), t = easeInOut(span(f, step29 - 4, one29 + 10))
  const pose = act(f, [[it29, 'lookFar', 'thinking'], [step29 - 4, 'walkA', 'smiling', 'walkB', 9], [one29 + 10, 'pointUp', 'smiling'], [s30, 'idle', 'smiling'], [idea30 - 6, 'celebrate', 'smiling'], [follow30, 'waveA', 'smiling', 'waveB', 10]])
  return <Shot cam={{ x: lerp(560, 400, easeInOut(span(f, it29, s30))), y: lerp(1000, 1260, easeInOut(span(f, it29, s30))), z: lerp(1.0, 1.3, easeInOut(span(f, it29, s30))) }}>
    <DaySky id="n4-sky" h={1700} />
    {([[0, 1000, 150, CORAL], [150, 1120, 130, SUN], [-20, 1240, 200, MINT]] as [number, number, number, string][]).map(([bx, top, w, cc], k) => <g key={k}><rect x={bx} y={top} width={w} height={1700 - top} fill={cc} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 5 }, (_, r) => <rect key={r} x={bx + 24} y={top + 30 + r * 80} width={w - 48} height={44} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}</g>)}
    <HQ x={900} y={850} s={0.62} lit={1} />
    <rect x={0} y={1600} width={SW} height={320} fill="#EADCC4" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1600 L${k * 130 - 80} 1920`} stroke="#D8C8AC" strokeWidth={4} />)}
    <Staircase glow={0} lit={f >= one29 ? 8 : 1} />
    <path d={`M${STEP.x0 - 10} ${STEP.y0 - 90} L${STEP.x0 + 8 * STEP.w} ${STEP.y0 - 8 * STEP.h - 90}`} stroke="#3A4050" strokeWidth={10} strokeLinecap="round" />
    <Tree x={60} y={1700} s={0.9} />
    <Sparkle x={b.x} y={b.y} t={span(f, one29, one29 + 18)} r={140} />
    <Bulb x={lerp(STEP.x0 - 40, b.x, t)} y={b.y - 460} s={0.55} on={pop(f, idea30 - 8, 10)} o={pop(f, s30, 8)} />
    <Cast who="hero" pose={pose} at={P(lerp(STEP.x0 - 40, b.x, t), lerp(1660, b.y, t), lerp(0.75, 0.62, t))} f={f} />
    {(['blFriendA', 'blFriendC'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[it29, 'idle', 'smiling'], [one29 + k * 4, 'clapA', 'smiling', 'clapB', 9]])} at={P(560 + k * 150, 1840 - k * 20, 0.68)} f={f} flip />)}
    {G('n4-g')}
  </Shot>
}

const beats = (ks: string[]) => ks
export const STORYBILLION2 = [
  makePiece('bl-step2', 'Story Short (Billion-Dollar Business), step two: the staircase (Houston on step two holding the box); Houston coding at his desk until the open box pops onto his monitor; a cutaway building (office, library, flat) with folders floating from a cloud box into each screen; Houston strolling hands-free, a crossed-out USB in his thought; you at a community-hall meetup where three people show their problems; you noting what she needs; parts sliding together into your one-button product in your garage workshop',
    { canvas: 'tall', mood: 'light', Component: BlStep2,
      beats: beats(['s8', 's8:build', 's8:need', 's8:houston', 's8:dropbox', 's8:so', 's8:access', 's8:any', 's8:computer', 's8:without', 's8:usb', 's9', 's9:problem', 's9:learn', 's9:actually', 's9:and', 's9:build', 's9:around']),
      scenes: [S('s8', 'staircase', ['sky', 'HQ tower', 'eight numbered steps', 'handrail', 'plants', 'side buildings', 'Houston', 'box']),
        S('s8:build', 'Houston codes', ['dev room', 'whiteboard', 'posters', 'shelves', 'monitors', 'code', 'box on screen', 'Houston']),
        S('s8:so', 'any computer', ['sky', 'cloud box', 'cutaway building', 'office', 'library', 'flat', 'three people', 'computers', 'folders']),
        S('s8:without', 'hands-free', ['street', 'shops', 'trees', 'passer-by', 'Houston', 'thought', 'crossed USB']),
        S('s9', 'meetup', ['community hall', 'arched windows', 'bunting', 'noticeboard', 'tea table', 'chairs', 'three people', 'problem bubbles', 'you']),
        S('s9:learn', 'notes', ['hall', 'woman explaining', 'notebook', 'you']),
        S('s9:build', 'workshop build', ['garage workshop', 'pegboard tools', 'roller door', 'bike', 'bins', 'workbench', 'parts', 'product', 'you'])],
      sfx: [] }),
  makePiece('bl-step3', 'Story Short (Billion-Dollar Business), step three: Houston on step three holding a coin; Houston filming a video of the half-built prototype on a tripod camera; night turning to sunrise in his loft while the sign-up count runs from 5,000 to 75,000; your kitchen: a clock and cash floating toward a big machine, crossed out; your laptop building a simple sign-up page; people in the park tapping sign up on their phones; your sign-up list filling; you in the workshop with finished products; an empty list, you keeping your cash in the piggy bank',
    { canvas: 'tall', mood: 'light', Component: BlStep3,
      beats: beats(['s10', 's10:pay', 's10:before', 's10:houston', 's10:video', 's10:work', 's11', 's11:waiting', 's11:jumped', 's11:five', 's11:seventyfive', 's12', 's12:before', 's12:time', 's12:money', 's12:building', 's12:make', 's12:simple', 's12:page', 's12:video', 's12:ask', 's12:sign', 's12:early', 's12:access', 's13', 's13:lots', 's13:build', 's13:confidence', 's13:if#2', "s13:don't", 's13:nothing', 's13:wasted']),
      scenes: [S('s10', 'staircase', ['sky', 'HQ', 'steps', 'Houston', 'coin']),
        S('s10:before', 'filming', ['dev room', 'desk', 'prototype', 'tripod camera', 'video on screen', 'Houston']),
        S('s11', 'overnight', ['loft', 'night-to-sunrise window', 'bed', 'posters', 'wardrobe', 'guitar', 'laptop list', 'count', 'Houston']),
        S('s12', 'spend', ['kitchen', 'cabinets', 'fridge', 'window', 'pans', 'table', 'clock', 'cash', 'big machine', 'red cross', 'you']),
        S('s12:make', 'simple page', ['kitchen', 'laptop', 'sign-up page', 'video card', 'you']),
        S('s12:ask', 'sign-ups', ['park', 'bus shelter', 'pond', 'ducks', 'kiosk', 'bench', 'four people', 'phones', 'ticks']),
        S('s13', 'lots sign up', ['kitchen', 'laptop list', 'you']),
        S('s13:build', 'confidence', ['workshop', 'bench', 'products', 'hammer', 'you']),
        S('s13:if#2', 'nothing wasted', ['kitchen', 'empty list', 'piggy bank', 'cash', 'tick', 'you'])],
      sfx: [] }),
  makePiece('bl-step4', 'Story Short (Billion-Dollar Business), step four: Houston on step four with a cardboard prototype; the taped test version on his desk; a queue behind velvet ropes at the first office door, Houston waving a small group in; you pushing a huge gadget machine away and holding up the one-button box; you dashing across the plaza handing it to three people',
    { canvas: 'tall', mood: 'light', Component: BlStep4,
      beats: beats(['s14', 's14:the', 's14:simple', 's14:test', 's14:and', 's14:invited', 's14:small', 's14:groups', 's15', 's15:build', 's15:simplest', 's15:one', 's15:job', 's15:and', 's15:real', 's15:users', 's15:fast']),
      scenes: [S('s14', 'staircase', ['sky', 'HQ', 'steps', 'Houston', 'prototype']),
        S('s14:the', 'test version', ['dev room', 'desk', 'monitor', 'cardboard prototype', 'Houston']),
        S('s14:and', 'small groups', ['office front', 'brick facade', 'windows', 'awning', 'box sign', 'glass doors', 'velvet ropes', 'queue', 'planters', 'Houston']),
        S('s15', 'simplest', ['workshop', 'bench', 'big machine', 'one-button box', 'you']),
        S('s15:and', 'to users fast', ['plaza', 'fountain', 'bunting', 'crowd', 'three users', 'you running'])],
      sfx: [] }),
  makePiece('bl-step5', 'Story Short (Billion-Dollar Business), step five: Houston on step five with a video card; Houston posting the video from a café; the video landing in a cosy programmers\' lounge inside a giant browser window, hearts popping; you talking to a line of customers in your shop as ten faces fill in; a customer frowning at an error on your app; complaint bubbles flipping to ticks; she points at the cracked button; outside she tells three friends about you — FREE',
    { canvas: 'tall', mood: 'light', Component: BlStep5,
      beats: beats(['s16', 's16:get', 's16:customers', 's16:houston', 's16:posted', 's16:video', 's16:in', 's16:online', 's16:communities', 's16:people', 's16:like', 's16:spent', 's17', 's17:talk', 's17:ten', 's17:yourself', 's17:watch', 's17:product', 's17:resolve', 's17:every', 's17:complaint', 's17:quickly', 's18', "s18:what's", 's18:broken', 's18:satisfied', 's18:recommend', 's18:free']),
      scenes: [S('s16', 'staircase', ['sky', 'HQ', 'steps', 'Houston', 'video card']),
        S('s16:houston', 'posting', ['café', 'tables', 'diners', 'laptop', 'video card', 'Houston']),
        S('s16:in', 'online community', ['browser window', 'tabs', 'lounge', 'sofa', 'beanbag', 'programmers', 'big screen', 'hearts', 'ticks']),
        S('s17', 'ten customers', ['your shop', 'shop window', 'product shelves', 'counter', 'till', 'line of customers', 'ten faces', 'you']),
        S('s17:watch', 'watch them', ['shop', 'counter laptop', 'error', 'customer', 'you']),
        S('s17:resolve', 'resolve', ['shop', 'laptop', 'complaint bubbles', 'ticks', 'you']),
        S('s18', 'broken', ['shop', 'cracked button', 'customer', 'you']),
        S('s18:satisfied', 'recommend', ['street', 'shops', 'customer', 'three friends', 'bubble', 'FREE tag'])],
      sfx: [] }),
  makePiece('bl-step6', 'Story Short (Billion-Dollar Business), step six: Houston on step six with a gift box; a loud billboard crossed out; you inviting a friend by phone — an envelope flies and both storage meters fill; a stadium filling tier by tier as the count runs from 100,000 to 4,000,000; a customer and her friend each getting a gift box in your shop; two friends chatting under an ignored billboard',
    { canvas: 'tall', mood: 'light', Component: BlStep6,
      beats: beats(['s19', 's19:growth', 's19:dropbox', 's19:instead', 's19:ads', 's19:every', 's19:invited', 's19:got', 's19:both', 's19:free', 's19:space', 's20', 's20:fifteen', 's20:grew', 's20:hundred', 's20:users', 's20:four', 's20:million', 's21', 's21:reward', 's21:bringing', 's21:friend', 's21:people', 's21:trust', 's21:friends', 's21:ads']),
      scenes: [S('s19', 'staircase', ['sky', 'HQ', 'steps', 'Houston', 'gift box']),
        S('s19:dropbox', 'no ads', ['street', 'buildings', 'billboard', 'lamps', 'traffic light', 'red cross', 'Houston']),
        S('s19:every', 'invite', ['home office', 'desk', 'two phones', 'envelope', 'storage meters', 'you', 'friend']),
        S('s20', 'four million', ['stadium', 'floodlights', 'flags', 'tiers of fans', 'count', 'fifteen months']),
        S('s21', 'reward', ['shop', 'counter', 'gift boxes', 'customer', 'friend', 'you']),
        S('s21:people', 'trust friends', ['street', 'billboard', 'two friends', 'hearts'])],
      sfx: [] }),
  makePiece('bl-step7', 'Story Short (Billion-Dollar Business), step seven: Houston on step seven with a binder; Houston alone in the early office, swamped; Woodside walking in and shaking hands; Woodside at a rising chart with the team busy; you writing every task step by step into a binder; your staff following it while you leave; the shop going dark when you step away; the team running it all while you wave from the street',
    { canvas: 'tall', mood: 'light', Component: BlStep7,
      beats: beats(['s22', 's22:build', 's22:system', 's22:houston', 's22:everything', 's22:alone', 's22:hired', 's22:executive', 's22:woodside', 's22:run#2', 's22:sales', 's22:operations', 's23', 's23:write', 's23:every', 's23:repeated', 's23:task', 's23:done', 's23:step', 's23:by', 's23:step#2', 's23:so', 's23:team', 's23:can', 's23:it', 's23:without', 's24', 's24:business', 's24:only', 's24:works', 's24:there', 's24:stops', 's24:stop', 's24:systems', 's24:keep', 's24:growing', 's24:without']),
      scenes: [S('s22', 'staircase', ['sky', 'HQ', 'steps', 'Houston', 'binder']),
        S('s22:houston', 'alone', ['startup office', 'brick wall', 'factory windows', 'task board', 'desks', 'task bubbles', 'flying papers', 'Houston']),
        S('s22:hired', 'hire', ['startup office', 'Woodside', 'handshake', 'Houston']),
        S('s22:run#2', 'sales + operations', ['startup office', 'team at desks', 'chart', 'Woodside', 'Houston']),
        S('s23', 'your bakery: write it down', ['bakery', 'brick oven', 'order rail', 'tickets', 'conveyor', 'loaves', 'door + bell', 'shop window', 'binder', 'step cards flying to the wall', 'you']),
        S('s23:so', 'team takes over', ['bakery', 'staff walk in', 'oven loading', 'bagging', 'bags piling', 'you leaving']),
        S('s24', 'it stops', ['bakery', 'you rushing alone', 'tickets piling', 'belt stops', 'smoke', 'burnt loaves', 'CLOSED sign', 'angry queue outside']),
        S('s24:systems', 'keeps growing', ['bakery', 'lights back', 'team at speed', 'customer', 'coins', 'chart', 'queue', 'you outside waving'])],
      sfx: [] }),
  makePiece('bl-step8', 'Story Short (Billion-Dollar Business), step eight: Houston at the top step as the HQ bursts with coins; investors sliding cash bags down a boardroom table ($250M); the office filling with new teammates as the chart rises; the night city lighting up with a hundred million little boxes, Houston and Woodside on a rooftop; your shop running itself; an investor with a cash bag and your profits growing a plant; pins spreading across a world map',
    { canvas: 'tall', mood: 'light', Component: BlStep8,
      beats: beats(['s25', 's25:scale', 's25:once', 's25:working', 's25:raised', 's25:two', 's25:million', 's25:dollars', 's25:investors', 's25:used', 's25:grow', 's25:faster', 's26', 's26:four', 's26:launch', 's26:hundred', 's26:users', 's27', 's27:runs', 's27:raise', 's27:investment', 's27:reinvest', 's27:profits', 's27:expand', 's27:markets', 's27:growth']),
      scenes: [S('s25', 'top step', ['sky', 'HQ', 'coins', 'steps', 'Houston']),
        S('s25:once', 'investors', ['glass boardroom', 'skyline', 'chart screen', 'credenza', 'awards', 'table', 'cash bags', 'two investors', 'Houston']),
        S('s25:used', 'grow faster', ['startup office', 'chart', 'new teammates', 'Houston']),
        S('s26', 'hundred million', ['night city', 'stars', 'moon', 'lit windows', 'boxes', 'rooftop', 'Woodside', 'Houston']),
        S('s27', 'runs without you', ['shop', 'staff', 'binder', 'gears', 'you']),
        S('s27:raise', 'invest or reinvest', ['shop', 'investor', 'cash bag', 'coins', 'growing plant', 'you']),
        S('s27:expand', 'new markets', ['map room', 'world map', 'pins', 'globe', 'shelves', 'you'])],
      sfx: [] }),
  makePiece('bl-end', 'Story Short (Billion-Dollar Business), ending: the forgotten USB stick glinting on the desk; the stick spinning up into the HQ tower as coins burst ($7B+); you groaning as your wifi dies again and again; you stepping onto glowing step one of the giant staircase as a bulb lights above you and you wave',
    { canvas: 'tall', mood: 'light', Component: BlEnd,
      beats: beats(['s28', 's28:forgotten', 's28:usb', 's28:became', 's28:company', 's28:seven', 's28:dollars', 's29', 's29:problem', 's29:keep', 's29:running', 's29:it', 's29:step', 's29:one', 's30', 's30:idea', 's30:follow']),
      scenes: [S('s28', 'the USB', ['dev room', 'desk', 'USB stick']),
        S('s28:became', 'worth billions', ['street', 'HQ tower', 'coins', 'cheering friends', 'Woodside', 'Houston']),
        S('s29', 'your problem', ['home office', 'desk', 'laptop', 'wifi bubbles', 'you']),
        S('s29:it', 'your step one', ['sky', 'HQ', 'staircase', 'step one glowing', 'bulb', 'you'])],
      sfx: [] }),
]
