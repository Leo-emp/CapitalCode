// ============================================================
// STORY SHORT — "Your Gym Makes Money Every Time You Skip a Workout"
// (2026-11-19, job 20261119-2025). Third animated-story Short, built in
// the owner-approved buffet style ("I like buffet shot") and "more alive":
// YOU are the hero; the gym is full of members running, lifting, waiting;
// real places, few idea cards. Palette: energetic coral + teal + sunny
// yellow gym, warm wood home, one short moody beat (the rainy evening).
// Sourced: Planet Fitness 10-K FY2025 ($15/month, $49 annual fee), NPR
// Planet Money 2014 (≈300 capacity, ≈6,500 members, about half lost a
// year, pizza / bagels / massage chairs, "best customer"), DellaVigna &
// Malmendier 2006 (7,752 members, $70+ plans, 4.3 visits, >$17 vs $10,
// $600). January, the rain and the 12 visits are story details.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { getPose, type Pose } from '../../rig/pose'
import { makePiece, type PieceProps } from '../registry'
import {
  act, BigHand, camAt, Cast, Chair, Cone, Cup, cut, DinerTable, Food, FLOOR, Frame, Grade, handOf, HERO_S, LightPool,
  Passers, Pill, Planks, Plate, POSE_X, Rays, seatAt, Shot, Soft, Steam, SW, SH, Tag, traffic, walking, Wallpaper, type At,
} from '../story/kit'
import { Money, Palm, Pendant, Tiles, Wainscot, Wall } from '../storybuffet/storybuffet'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const HERO = (x: number, y = FLOOR, scale = HERO_S): At => ({ x, y, scale })
export const Paper: React.FC<{ h?: number; y?: number; c?: string; kind?: 'diamond' | 'dot' | 'leaf'; o?: number }> = ({ h = 1330, y = 0, c = '#FFFFFF', kind = 'diamond', o = 0.28 }) => <Wallpaper y={y} h={h} c={c} kind={kind} o={o} step={60} />

// ------------------------------------------------------------ gym props
export const DECK = 40 // # treadmill deck height
export const Treadmill: React.FC<{ x: number; y?: number; s?: number; c?: string }> = ({ x, y = FLOOR, s = 1, c = '#2F3A4A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-DECK} width={300} height={DECK} rx={12} fill={c} /><rect x={-140} y={-DECK + 6} width={280} height={14} rx={6} fill="#4A5566" />
    <path d="M120 -40 L160 -420" stroke={c} strokeWidth={18} strokeLinecap="round" /><path d="M90 -300 L170 -330" stroke={c} strokeWidth={12} strokeLinecap="round" />
    <rect x={130} y={-470} width={90} height={60} rx={10} fill={c} /><rect x={140} y={-462} width={70} height={36} rx={6} fill="#7FE0C8" />
  </g>
)
export const Bike: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = FLOOR, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 0 L90 0 M-40 0 L-10 -230 L60 -230 M60 -230 L80 -320 M-10 -230 L-40 -250" stroke="#2F3A4A" strokeWidth={16} strokeLinecap="round" fill="none" />
    <circle cx={10} cy={-110} r={60} fill="none" stroke="#2F3A4A" strokeWidth={12} /><rect x={-70} y={-262} width={60} height={18} rx={8} fill="#E5484D" />
  </g>
)
export const Rack: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = FLOOR, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-260} width={340} height={14} fill="#2F3A4A" /><rect x={-170} y={-150} width={340} height={14} fill="#2F3A4A" />
    <rect x={-170} y={-260} width={14} height={260} fill="#2F3A4A" /><rect x={156} y={-260} width={14} height={260} fill="#2F3A4A" />
    {[0, 1].map((r) => Array.from({ length: 5 }, (_, k) => <g key={`${r}-${k}`}><rect x={-140 + k * 64} y={-290 + r * 110} width={46} height={30} rx={8} fill={['#E5484D', '#18A999', '#FFC93C', '#2B8FE0', '#7A4AD8'][k]} />
      <rect x={-130 + k * 64} y={-280 + r * 110} width={26} height={10} fill="#3A3F4A" /></g>))}
  </g>
)
// # the gym floor: coral wall with mirrors and a big window, banners, a row of treadmills; members run, lift, cycle
export type Member = { who: string; on: 'tread' | 'bike' | 'lift' | 'stand'; x: number; seed: number }
const RUN: [Pose | string, Pose | string] = ['runA', 'runB']
export const GymSet: React.FC<{ id: string; f: number; at: number; w?: number; members?: Member[]; banner?: string; mood?: 'day' | 'night' }> = ({ id, f, at, w = SW, members = [], banner = 'NEW YEAR · NEW YOU', mood = 'day' }) => (
  <g>
    <Wall id={id} top={mood === 'day' ? '#FF7A59' : '#7A3A6A'} bottom={mood === 'day' ? '#FFC9A8' : '#C46A8A'} stripe="#FFFFFF" w={w} />
    <Wallpaper w={w} h={1330} c="#FFFFFF" kind="dot" o={0.18} step={60} />
    {/* # big windows + mirrors along the wall */}
    {Array.from({ length: Math.ceil(w / 540) }, (_, k) => <g key={k}>
      <rect x={k * 540 + 40} y={300} width={220} height={560} rx={10} fill={mood === 'day' ? '#BDE8FF' : '#3A2A5A'} stroke="#FFFFFF" strokeWidth={12} />
      <rect x={k * 540 + 290} y={360} width={210} height={500} rx={8} fill="#E9F6FF" opacity={0.7} stroke="#C9D3DE" strokeWidth={8} />
      <path d={`M${k * 540 + 310} 380 L${k * 540 + 380} 470`} stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />
    </g>)}
    {mood === 'day' && <Rays id={id} x={60} y={300} angle={-26} n={5} color="#FFF4D0" o={0.2} />}
    {banner && <g transform={`translate(${Math.min(w, SW) / 2} 990)`}><rect x={-330} y={-60} width={660} height={120} rx={18} fill="#18A999" />
      <text y={26} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 80px "Bebas Neue"', letterSpacing: 8 }}>{banner}</text></g>}
    <Wainscot y={1120} wood="#18A999" trim="#BFF0E6" w={w} />
    <rect x={0} y={1330} width={w} height={SH - 1330} fill="#E8DCCF" />
    {Array.from({ length: Math.ceil(w / 160) }, (_, k) => <rect key={k} x={k * 160} y={1330} width={150} height={SH - 1330} fill="#DCCDBD" opacity={k % 2 ? 1 : 0} />)}
    <rect x={0} y={1330} width={w} height={12} fill="#C9B8A8" />
    {[140, w - 140].map((x) => <Pendant key={x} id={`${id}-p`} x={x} y={-200} to={1400} spread={500} color="#FFE7B0" />)}
    {/* # the members, each doing something */}
    {members.map((m) => {
      const y = m.on === 'tread' ? FLOOR - DECK : FLOOR
      const pose = m.on === 'tread' ? act(f, [[at - 200, RUN[0], 'neutral', RUN[1], 9 + (m.seed % 3)]])
        : m.on === 'bike' ? act(f, [[at - 200, { ...getPose('sit'), lean: 14 }, 'neutral', { ...getPose('sit'), lean: 18, ll: getPose('sit').rl, rl: getPose('sit').ll }, 14]])
        : m.on === 'lift' ? act(f, [[at - 200, 'weighA', 'neutral', 'weighB', 22 + (m.seed % 5)]])
        : act(f, [[at - 200, 'idle', 'neutral', { ...getPose('idle'), head: 8 }, 40]])
      const s = 1.0
      return <g key={m.x}>
        {m.on === 'tread' && <Treadmill x={m.x} s={s} />}
        {m.on === 'bike' && <Bike x={m.x} />}
        <Cast who={m.who} pose={pose} at={m.on === 'bike' ? { ...seatAt(m.x - 30, FLOOR - 250, s), y: seatAt(m.x - 30, FLOOR - 250, s).y } : { x: m.x, y, scale: s }} f={f} seed={m.seed} shadow={m.on !== 'tread'} />
      </g>
    })}
  </g>
)
// # the front desk: teal counter, sign-up banner, a card reader
export const DESK_HERO = HERO(360)
export const DESK_TOP = handOf(getPose('offer'), DESK_HERO).y + 18
export const FrontDesk: React.FC<{ id: string; f: number; at: number; clerk?: Pose; crowd?: boolean; banner?: string }> = ({ id, f, at, clerk, crowd = true, banner = 'NEW YEAR · NEW YOU' }) => (
  <g>
    <Wall id={id} top="#FFC93C" bottom="#FFEBB0" stripe="#FFFFFF" />
    <Paper c="#FF7A59" kind="diamond" o={0.16} />
    <g transform="translate(300 560) scale(0.62)"><rect x={-360} y={-80} width={720} height={160} rx={20} fill="#FF7A59" /><text y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 92px "Bebas Neue"', letterSpacing: 8 }}>{banner}</text></g>
    {/* # glass doors to the gym floor behind, with members visible */}
    <rect x={560} y={500} width={480} height={830} rx={10} fill="#FFFFFF" /><rect x={580} y={520} width={440} height={810} fill="#FFB89A" />
    {[680, 900].map((x, k) => <g key={x}><Treadmill x={x} y={1200} s={0.5} /><Cast who={k ? 'roomie' : 'coder'} pose={act(f, [[at - 200, 'runA', 'neutral', 'runB', 10 + k]])} at={{ x, y: 1180, scale: 0.5 }} f={f} seed={k + 2} shadow={false} /></g>)}
    <rect x={796} y={520} width={8} height={810} fill="#FFFFFF" />
    {[180, 900].map((x) => <Pendant key={x} id={`${id}-p`} x={x} y={-120} to={DESK_TOP} spread={420} color="#FFE7B0" />)}
    <Tiles a="#FFF4DE" b="#F3D7AC" />
    {crowd && <Passers f={f} list={traffic(at, 17, { n: 3, y: 1440, s: 0.7 })} />}
    <Cast who="buyer" pose={clerk ?? act(f, [[at, 'idle', 'smiling', { ...getPose('idle'), head: 6 }, 40]])} at={{ x: 820, y: DESK_TOP + 170, scale: 1.05 }} f={f} seed={9} shadow={false} />
    <rect x={0} y={DESK_TOP} width={SW} height={30} fill="#BFF0E6" /><rect x={0} y={DESK_TOP + 30} width={SW} height={FLOOR - DESK_TOP} fill="#18A999" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={30 + k * 180} y={DESK_TOP + 70} width={140} height={FLOOR - DESK_TOP - 110} rx={10} fill="#000" opacity={0.08} />)}
    <rect x={900} y={DESK_TOP - 80} width={120} height={80} rx={10} fill="#2F3A4A" /><rect x={912} y={DESK_TOP - 70} width={96} height={40} rx={6} fill="#7FE0C8" />
  </g>
)
// # home: warm wood living room with a window, a couch, a lamp and the gym bag by the door
export const Home: React.FC<{ id: string; f: number; at: number; rain?: boolean; season?: 'winter' | 'autumn' }> = ({ id, f, at, rain, season = 'winter' }) => (
  <g>
    <Wall id={id} top={rain ? '#6A6A9A' : '#FFB86B'} bottom={rain ? '#A8A0C8' : '#FFE3B8'} stripe="#FFFFFF" />
    <Paper c="#FFFFFF" kind="leaf" o={0.2} />
    <rect x={560} y={320} width={440} height={560} rx={12} fill="#C98A4A" /><rect x={580} y={340} width={400} height={520} fill={rain ? '#5A6A8A' : season === 'autumn' ? '#FFD9A0' : '#DFF4FF'} />
    {rain && Array.from({ length: 26 }, (_, k) => {
      const x = 590 + ((k * 61) % 380), y0 = 350 + ((k * 97) % 400), t = span(f, at + (k % 7) * 6, at + (k % 7) * 6 + 90)
      return <path key={k} d={`M${x} ${y0 + t * 120} l-8 34`} stroke="#DFF4FF" strokeWidth={4} opacity={0.7} />
    })}
    {season === 'autumn' && !rain && [[640, 420], [760, 520], [900, 460]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y + 60 * easeInOut(span(f, at + k * 10, at + k * 10 + 80))} rx={18} ry={10} fill="#E5804A" />)}
    <rect x={776} y={340} width={8} height={520} fill="#C98A4A" />
    <Frame x={200} y={500} w={200} h={240} art="#BDE8FF" />
    <g transform="translate(110 1330)"><rect x={-6} y={-380} width={12} height={380} fill="#3A2416" /><path d="M-70 -380 L70 -380 L46 -470 L-46 -470 Z" fill="#FFC93C" /></g>
    <Cone id={`${id}-l`} x={110} y0={1330 - 380} y1={1560} w0={120} w1={380} color="#FFE7A6" o={rain ? 0.45 : 0.3} />
    <Planks y={1330} a="#C27A3E" b="#A8622E" />
    <g transform="translate(960 1560)"><rect x={-90} y={-130} width={180} height={130} rx={30} fill="#18A999" /><rect x={-60} y={-160} width={120} height={40} rx={16} fill="none" stroke="#0F7A6E" strokeWidth={10} /></g>
  </g>
)
const COUCH_TOP = 1330
const Couch: React.FC<{ x: number; front?: boolean }> = ({ x, front }) => front
  ? <g><rect x={x - 330} y={COUCH_TOP + 30} width={660} height={140} rx={30} fill="#E5484D" /><rect x={x - 360} y={COUCH_TOP - 40} width={70} height={210} rx={30} fill="#C23A40" /><rect x={x + 290} y={COUCH_TOP - 40} width={70} height={210} rx={30} fill="#C23A40" /></g>
  : <rect x={x - 340} y={COUCH_TOP - 260} width={680} height={300} rx={40} fill="#C23A40" />
// # the manager's office above the gym floor, at night
export const Office: React.FC<{ id: string; f: number; at: number }> = ({ id, f, at }) => (
  <g>
    <Wall id={id} top="#7A3A6A" bottom="#C46A8A" stripe="#FFFFFF" /><Paper c="#FFFFFF" kind="diamond" o={0.14} />
    <rect x={80} y={300} width={920} height={620} rx={14} fill="#FFFFFF" /><rect x={100} y={320} width={880} height={580} fill="#3A2A5A" />
    {[260, 520, 780].map((x) => <g key={x}><Treadmill x={x} y={860} s={0.45} c="#5A6A8A" /></g>)}
    <LightPool id={`${id}-f`} x={540} y={860} rx={420} ry={60} color="#FFE7B0" o={0.25} />
    <Cone id={`${id}-c`} x={760} y0={920} y1={1500} w0={120} w1={520} color="#FFE7A6" o={0.4} />
    <Planks y={1330} a="#8A4A3A" b="#6A3A2E" />
    <rect x={0} y={1200} width={SW} height={30} rx={8} fill="#C9884A" /><rect x={20} y={1230} width={1040} height={SH} fill="#9A5A2E" />
  </g>
)

// ============================================================ 1: the hook (s1–s4)
const GyHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), join = c('s1:join'), n15 = c('s1:15'), s2 = c('s2'), smiles = c('s2:smiles'), why = c('s2:why')
  const s3 = c('s3'), money = c('s3:money'), skip = c('s3:skip'), s4 = c('s4'), swear = c('s4:swear'), different = c('s4:different'), see = c('s4:see')
  const shot = cut(f, [[s1, 'desk'], [s2, 'clerk'], [s3, 'empty'], [s4, 'mirror']])
  if (shot === 'desk' || shot === 'clerk') {
    // # January at the front desk: you walk in, sign up and hand over your card; the clerk smiles (a push-in: it's a reaction)
    const w = walking(f, s1, join, 80, 360, 'smiling')
    const pose = w.pose ?? act(f, [[join, 'offer', 'smiling'], [n15 + 10, 'holdUp', 'smiling']])
    const clerk = act(f, [[s1, 'idle', 'smiling'], [join + 6, 'receive', 'smiling'], [smiles - 4, 'armsCrossed', 'smug']])
    const cam = shot === 'clerk' ? camAt(f, [[s2, 560, 960, 1], [smiles, 820, 960 - 200, 1.22]], 36) : { x: 540, y: 960, z: 1 }
    const hp = handOf(pose, HERO(w.x))
    return <g><Shot cam={cam}><FrontDesk id="gyd" f={f} at={s1} clerk={clerk} /><Cast who="hero" pose={pose} at={HERO(w.x)} f={f} />
      {f >= join && <g transform={`translate(${hp.x} ${hp.y}) rotate(-8)`}><rect x={-50} y={-32} width={100} height={64} rx={8} fill="#FF7A59" /><rect x={-40} y={-10} width={50} height={10} fill="#FFFFFF" /></g>}</Shot>
      <Tag f={f} at={n15} x={760} y={760} text="$15 A MONTH" s={1.2} />
      {shot === 'clerk' && <Pill f={f} at={why} text="WHY IS HE SMILING?" />}
      <Soft id="gyd-fg" blur={12}><Palm x={-30} y={1990} s={1.6} /></Soft><Grade id="gyd" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'empty') {
    // # at night the gym floor stands empty — and at the desk till, a coin drops in for every skipped workout
    const drops = [money, skip - 6, skip + 6]
    return (
      <g>
        <GymSet id="gye" f={f} at={s3} mood="night" banner="CLOSED" />
        {[180, 540, 900].map((x) => <Treadmill key={x} x={x} c="#4A5566" />)}
        <g transform="translate(540 1120)"><rect x={-130} y={-120} width={260} height={120} rx={14} fill="#2F3A4A" /><rect x={-110} y={-100} width={220} height={50} rx={8} fill="#7FE0C8" />
          <rect x={-140} y={0} width={280} height={40} rx={8} fill="#18A999" /></g>
        {drops.map((d, k) => { const t = easeOut(span(f, d, d + 14)); return f >= d && t < 1 ? <ellipse key={k} cx={540} cy={lerp(700, 1000, t)} rx={40} ry={14} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} /> : null })}
        <Pill f={f} at={skip} text="EVERY SKIPPED WORKOUT" color="#FFFFFF" bg="#E5484D" />
        <Grade id="gye" tint="#C08AFF" tintO={0.12} vig={0.6} />
      </g>
    )
  }
  // # 'mirror': at home you hold up your new card in the mirror — this year is different
  const pose = act(f, [[s4, 'holdUp', 'smiling'], [different, 'fistPump', 'smiling'], [see, 'thumbsUp', 'smug']])
  return <g><Home id="gym1" f={f} at={s4} /><rect x={560} y={900} width={6} height={1} fill="none" />
    <g transform="translate(820 1100)"><rect x={-170} y={-560} width={340} height={600} rx={20} fill="#C98A4A" /><rect x={-150} y={-540} width={300} height={560} rx={14} fill="#E9F6FF" />
      <g transform="scale(-1 1)"><Cast who="hero" pose={pose} at={{ x: 0, y: 0, scale: 0.85 }} f={f} shadow={false} /></g></g>
    <Cast who="hero" pose={pose} at={HERO(330)} f={f} />
    <Pill f={f} at={swear} text="THIS YEAR IS DIFFERENT" /><Grade id="gym1" tint="#FFB070" tintO={0.12} /></g>
}

// ============================================================ 2: week one (s5–s7)
const GyWeek1: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), one = c('s5:one'), day = c('s5:day'), shoes = c('s5:shoes'), playlist = c('s5:playlist'), s6 = c('s6'), packed = c('s6:packed'), wait = c('s6:wait')
  const s7 = c('s7'), n49 = c('s7:49'), top = c('s7:top'), n229 = c('s7:229')
  const shot = cut(f, [[s5, 'run'], [shoes, 'shoes'], [playlist, 'phone'], [s6, 'packed'], [s7, 'receipt']])
  if (shot === 'run') {
    // # week one: you run every day, the floor busy around you
    const members: Member[] = [{ who: 'guest', on: 'tread', x: 160, seed: 2 }, { who: 'investorF', on: 'lift', x: 900, seed: 6 }]
    return <g><GymSet id="gyr" f={f} at={s5} members={members} />
      <Treadmill x={540} /><Cast who="hero" pose={act(f, [[s5, 'runA', 'smiling', 'runB', 9]])} at={HERO(520, FLOOR - DECK)} f={f} shadow={false} />
      <Pill f={f} at={one} text="WEEK 1" /><Tag f={f} at={day} x={820} y={720} text="EVERY DAY" s={1.1} />
      <Grade id="gyr" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'shoes') {
    // # close on your feet: brand-new shoes hitting the belt
    const ph = (f - shoes) / 9, k = Math.sin(ph * Math.PI) // # stride from the cue (not a background loop)
    return (
      <g>
        <Soft id="gys-bg" blur={14}><GymSet id="gys-b" f={f} at={s5} members={[{ who: 'roomie', on: 'tread', x: 300, seed: 4 }, { who: 'buyer', on: 'tread', x: 800, seed: 9 }]} /></Soft>
        <rect x={0} y={1200} width={SW} height={300} fill="#2F3A4A" /><rect x={0} y={1220} width={SW} height={30} fill="#4A5566" />
        {[0, 1].map((i) => { const ph = i ? -k : k; return <g key={i} transform={`translate(${380 + i * 280 + ph * 60} ${1200 - Math.max(0, ph) * 60})`}>
          <rect x={-40} y={-420} width={80} height={330} fill="#1E2F55" /><path d="M-90 -10 Q-100 -100 -40 -110 L60 -110 Q130 -60 140 -10 Z" fill="#FFFFFF" />
          <path d="M-90 -10 L140 -10 L140 6 L-90 6 Z" fill="#E5484D" /><path d="M-20 -100 L40 -60 M0 -105 L60 -66" stroke="#18A999" strokeWidth={8} /></g> })}
        <Pill f={f} at={shoes} text="NEW SHOES" />
        <Grade id="gys" tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'phone') {
    // # hands-only: your phone, a fresh workout playlist
    return (
      <g>
        <Soft id="gyp-bg" blur={14}><GymSet id="gyp-b" f={f} at={s5} members={[{ who: 'coder', on: 'lift', x: 300, seed: 3 }, { who: 'guest2', on: 'tread', x: 800, seed: 5 }]} /></Soft>
        <g transform="translate(540 980) rotate(-6)"><rect x={-190} y={-340} width={380} height={680} rx={44} fill="#1E2230" /><rect x={-170} y={-310} width={340} height={620} rx={30} fill="#FF7A59" />
          <rect x={-120} y={-250} width={240} height={240} rx={20} fill="#FFC93C" /><path d="M-30 -200 L-30 -70 M-30 -200 L60 -220 L60 -90" stroke="#1E2230" strokeWidth={16} fill="none" /><circle cx={-50} cy={-70} r={24} fill="#1E2230" /><circle cx={40} cy={-90} r={24} fill="#1E2230" />
          {[0, 1, 2].map((k) => <g key={k} opacity={on(f, playlist + k * 4, 5)}><rect x={-140} y={40 + k * 80} width={60} height={60} rx={10} fill={['#18A999', '#FFFFFF', '#7A4AD8'][k]} /><rect x={-60} y={58 + k * 80} width={180 - k * 30} height={22} rx={10} fill="#FFFFFF" opacity={0.85} /></g>)}</g>
        <BigHand x={420} y={1330} rot={20} s={1.1} grip /><BigHand x={680} y={1350} rot={-16} s={1.1} grip />
        <Pill f={f} at={playlist} text="NEW PLAYLIST" />
        <Grade id="gyp" tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'packed') {
    // # the place is packed: every treadmill taken; the camera moves along the row; you wait with your bottle, tapping your foot
    const members: Member[] = [{ who: 'guest', on: 'tread', x: 160, seed: 2 }, { who: 'roomie', on: 'tread', x: 480, seed: 4 }, { who: 'coder', on: 'tread', x: 800, seed: 3 }, { who: 'investorF', on: 'tread', x: 1120, seed: 6 }, { who: 'buyer', on: 'tread', x: 1440, seed: 9 }, { who: 'roomie2', on: 'lift', x: 1760, seed: 8 }]
    const cam = camAt(f, [[s6, 600, 960, 1], [packed, 1300, 960, 1]], 50)
    return <g><Shot cam={cam} ww={2000}><GymSet id="gyk" f={f} at={s6} w={2000} members={members} />
      <Cast who="hero" pose={act(f, [[s6, { ...getPose('idle'), head: 8 }, 'worried', 'idle', 18]])} at={HERO(1500, FLOOR + 10)} f={f} />
      <Passers f={f} list={traffic(s6, 9, { n: 4, y: FLOOR + 40, s: 1.1 })} /></Shot>
      <Pill f={f} at={packed} text="PACKED" color="#FFFFFF" bg="#E5484D" />
      <Grade id="gyk" tint="#FFC060" tintO={0.1} /></g>
  }
  // # 'receipt': at the desk the printer runs out a receipt: the $49 yearly fee, then the total — $229 a year
  const t = easeOut(span(f, n49 - 6, n229 + 20))
  return (
    <g>
      <FrontDesk id="gyf" f={f} at={s7} crowd={false} clerk={act(f, [[s7, 'present', 'smiling']])} />
      <Cast who="hero" pose={act(f, [[s7, 'idle', 'neutral'], [n229, 'shock', 'shocked']])} at={DESK_HERO} f={f} />
      <g transform={`translate(960 ${DESK_TOP - 80})`}><rect x={-60} y={-60} width={120} height={60} rx={10} fill="#3A3F4A" />
        <rect x={-46} y={-60 - 520 * t} width={92} height={520 * t} fill="#FFFFFF" />
        {Array.from({ length: Math.floor(t * 10) }, (_, k) => <rect key={k} x={-34} y={-90 - k * 50} width={60 - (k % 3) * 12} height={8} rx={4} fill="#C9D3DE" />)}</g>
      <Tag f={f} at={n49} x={780} y={620} text="+$49 A YEAR" s={1.1} />
      <Pill f={f} at={n229} text="≈$229 A YEAR" color="#FFFFFF" bg="#E5484D" />
      <Grade id="gyf" tint="#FFC060" tintO={0.1} />
    </g>
  )
}

// ============================================================ 3: skipping (s8–s11)
const GySkip: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), three = c('s8:three'), raining = c('s8:raining'), skip = c('s8:skip'), s9 = c('s9'), two = c('s9:two'), week = c('s9:week')
  const s10 = c('s10'), march = c('s10:march'), drawer = c('s10:drawer'), s11 = c('s11'), money = c('s11:money'), every = c('s11:every'), month = c('s11:month')
  const shot = cut(f, [[s8, 'rain'], [s9, 'couch'], [s10, 'drawer'], [s11, 'phone']])
  if (shot === 'rain') {
    // # week three: a rainy evening; your gym bag waits by the door; you look out — and sit back down (the one moody beat)
    const pose = act(f, [[s8, 'lookFar', 'thinking'], [skip - 4, { ...getPose('idle'), head: 10, lean: -4 }, 'worried']])
    return <g><Home id="gyw" f={f} at={s8} rain /><Cast who="hero" pose={pose} at={HERO(420)} f={f} />
      <Pill f={f} at={three} text="WEEK 3" /><Tag f={f} at={skip} x={940} y={1320} text="SKIP" s={1.1} />
      <Grade id="gyw" tint="#8A8AFF" tintO={0.14} vig={0.6} /></g>
  }
  if (shot === 'couch') {
    // # then two days, then the whole week: you on the couch, the fridge calendar filling with lazy days
    const seat = { ...seatAt(420, COUCH_TOP), y: seatAt(420, COUCH_TOP).y + 40 }
    const pose = act(f, [[s9, { ...getPose('sit'), lean: -10, head: -6 }, 'smiling', { ...getPose('sit'), lean: -10, head: -2 }, 40]])
    const filled = (k: number) => (k < 1 ? on(f, s9, 4) : k < 2 ? on(f, two, 4) : on(f, week + (k - 2) * 2, 4))
    return (
      <g>
        <Home id="gyc" f={f} at={s9} />
        <g transform="translate(840 620)"><rect x={-180} y={-200} width={360} height={360} rx={14} fill="#FFFFFF" /><rect x={-180} y={-200} width={360} height={70} rx={14} fill="#E5484D" />
          {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={-160 + (k % 4) * 82} y={-110 + Math.floor(k / 4) * 120} width={70} height={100} rx={8} fill="#EEF3F7" />
            <g opacity={filled(k)}><circle cx={-125 + (k % 4) * 82} cy={-60 + Math.floor(k / 4) * 120} r={24} fill="#FFC93C" /><path d={`M${-140 + (k % 4) * 82} ${-60 + Math.floor(k / 4) * 120} q15 14 30 0`} stroke="#3A2416" strokeWidth={5} fill="none" /></g></g>)}</g>
        <Couch x={420} />
        <Cast who="hero" pose={pose} at={seat} f={f} shadow={false} />
        <Couch x={420} front />
        <g transform="translate(700 1500)"><rect x={-60} y={-12} width={120} height={14} rx={6} fill="#C98A4A" /><Food kind="fries" x={0} y={-12} s={0.9} /></g>
        <Pill f={f} at={week} text="THE WHOLE WEEK" />
        <Grade id="gyc" tint="#FFB070" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'drawer') {
    // # hands-only: by March your card goes into the kitchen drawer, and the drawer slides shut
    const t = easeInOut(span(f, drawer - 10, drawer + 14)), shut = easeInOut(span(f, drawer + 12, drawer + 30))
    return (
      <g>
        <Wall id="gyx" top="#FFD9A0" bottom="#FFF1D6" stripe="#FFFFFF" /><Paper c="#C98A4A" kind="dot" o={0.2} />
        <Planks y={1500} a="#C27A3E" b="#A8622E" />
        {Array.from({ length: 5 }, (_, r2) => Array.from({ length: 10 }, (_, k) => <rect key={`${r2}-${k}`} x={k * 110 + (r2 % 2) * 55 - 20} y={460 + r2 * 88} width={102} height={80} rx={6} fill="#FFFFFF" stroke="#E2D3BC" strokeWidth={4} />))}
        {[[160, 0], [300, 1], [820, 2], [940, 0]].map(([x, k]) => <g key={x}><rect x={x - 36} y={800} width={72} height={100} rx={12} fill={["#FF7A59", "#18A999", "#FFC93C"][k]} /><rect x={x - 26} y={780} width={52} height={24} rx={6} fill="#3A2416" /></g>)}
        <rect x={60} y={900} width={960} height={40} fill="#E9B871" /><rect x={80} y={940} width={920} height={600} fill="#C27A3E" />
        <g transform={`translate(0 ${-40 + shut * 0})`}><rect x={200 + shut * 0} y={980} width={680} height={220} rx={12} fill="#A8622E" transform={`translate(0 ${(1 - shut) * 120})`} />
          <rect x={200} y={980 + (1 - shut) * 120} width={680} height={40} fill="#8A4A22" opacity={1 - shut} /></g>
        <rect x={480} y={1060 + (1 - shut) * 120} width={120} height={20} rx={10} fill="#E9B871" />
        <g opacity={1 - shut}><g transform={`translate(${lerp(540, 520, t)} ${lerp(700, 1050, t)}) rotate(${-10 + t * 30})`}><rect x={-70} y={-44} width={140} height={88} rx={10} fill="#FF7A59" /><rect x={-56} y={-14} width={70} height={12} fill="#FFFFFF" /></g></g>
        <BigHand x={lerp(600, 580, t)} y={lerp(720, 1000, t)} rot={180} s={1} grip />
        <Pill f={f} at={march} text="MARCH" />
        <Grade id="gyx" tint="#FFB070" tintO={0.1} />
      </g>
    )
  }
  // # 'phone': hands-only — your banking app; each month the same $15 flies out of the phone to the gym
  const outs = [money, every, month]
  return (
    <g>
      <Soft id="gyb-bg" blur={14}><Home id="gyb-h" f={f} at={s11} /></Soft>
      <rect width={SW} height={SH} fill="#FFE3B8" opacity={0.25} />
      <g transform="translate(420 1000) rotate(-4)"><rect x={-190} y={-340} width={380} height={680} rx={44} fill="#1E2230" /><rect x={-170} y={-310} width={340} height={620} rx={30} fill="#FFFFFF" />
        <rect x={-170} y={-310} width={340} height={110} rx={30} fill="#2B8FE0" /><circle cx={0} cy={-90} r={60} fill="#FF7A59" /><rect x={-24} y={-110} width={48} height={40} rx={6} fill="#FFFFFF" />
        <text y={40} textAnchor="middle" fill="#E5484D" style={{ font: '800 70px "Inter"' }}>−$15</text></g>
      <BigHand x={380} y={1360} rot={10} s={1.1} grip />
      {/* # the gym, far right, receiving */}
      <g transform="translate(900 700)"><rect x={-110} y={-80} width={220} height={160} rx={10} fill="#FF7A59" /><path d="M-130 -80 L0 -160 L130 -80 Z" fill="#18A999" /><rect x={-30} y={20} width={60} height={60} fill="#FFFFFF" /></g>
      {outs.map((d, k) => { const t = easeInOut(span(f, d, d + 24)); return f >= d && t < 1 ? <Money key={k} x={lerp(460, 880, t)} y={lerp(900, 720, t) - Math.sin(t * Math.PI) * 140} s={0.8} r={t * 30} label="15" /> : null })}
      <Pill f={f} at={every} text="EVERY SINGLE MONTH" />
      <Grade id="gyb" tint="#FFB070" tintO={0.1} />
    </g>
  )
}

// ============================================================ 4: the plan (s12–s18)
const GyPlan: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), planned = c('s12:planned'), s13 = c('s13'), hold = c('s13:hold'), n300 = c('s13:300'), s14 = c('s14'), average = c('s14:average'), n6500 = c('s14:6500'), members = c('s14:members')
  const s15 = c('s15'), n20 = c('s15:20'), spot = c('s15:spot'), s16 = c('s16'), everyone = c('s16:everyone'), same = c('s16:same'), stand = c('s16:stand')
  const s17 = c('s17'), need = c('s17:need'), pay = c('s17:pay'), s18 = c('s18'), never = c('s18:never'), best = c('s18:best')
  const shot = cut(f, [[s12, 'office'], [s13, 'floor'], [s14, 'line'], [s15, 'queue'], [s16, 'jam'], [s17, 'count'], [s18, 'ribbon']])
  if (shot === 'office' || shot === 'count') {
    // # the gym owner in the office above the empty floor at night; then counting the month's money at the desk
    const pose = shot === 'office' ? act(f, [[s12, 'armsCrossed', 'neutral'], [planned, 'armsCrossed', 'smug']]) : act(f, [[s17, 'idle', 'smug'], [need, 'countA', 'smug', 'countB', 14]])
    const cam = shot === 'office' ? camAt(f, [[s12, 540, 960, 1], [planned, 620, 900, 1.12]], 34) : { x: 540, y: 960, z: 1 }
    return <g><Shot cam={cam}><Office id="gyo" f={f} at={s12} /><Cast who="investor" pose={pose} at={{ x: 640, y: 1460, scale: 1.2 }} f={f} seed={8} shadow={false} />
      <rect x={0} y={1200} width={SW} height={30} rx={8} fill="#C9884A" /><rect x={20} y={1230} width={1040} height={SH} fill="#9A5A2E" />
      {shot === 'count' && Array.from({ length: 6 }, (_, k) => <g key={k} opacity={on(f, s17 + 6 + k * 8, 5)}><Money x={300 + (k % 3) * 40} y={1190 - k * 10} s={0.9} r={(k % 2) * 8 - 4} label="15" /></g>)}
      {shot === 'count' && Array.from({ length: 5 }, (_, k) => <rect key={k} x={760 + k * 16} y={1150 - k * 8} width={110} height={70} rx={8} fill="#FF7A59" stroke="#FFFFFF" strokeWidth={3} />)}</Shot>
      {shot === 'office' && <Pill f={f} at={planned} text="THEY PLANNED FOR THIS" />}
      {shot === 'count' && <Pill f={f} at={pay} text="IT NEEDS YOU TO PAY" color="#FFFFFF" bg="#E5484D" />}
      <Grade id="gyo" tint="#C08AFF" tintO={0.1} vig={0.55} /></g>
  }
  if (shot === 'floor') {
    // # the gym floor, full to capacity — about 300 people at once
    const ms: Member[] = [{ who: 'guest', on: 'tread', x: 140, seed: 2 }, { who: 'roomie', on: 'tread', x: 430, seed: 4 }, { who: 'coder', on: 'lift', x: 700, seed: 3 }, { who: 'buyer', on: 'tread', x: 960, seed: 9 }]
    return <g><GymSet id="gyl" f={f} at={s13} members={ms} />
      <Passers f={f} list={traffic(s13, 5, { n: 5, y: FLOOR + 60, s: 1.15 })} />
      <Pill f={f} at={hold} text="FULL HOUSE" until={n300} /><Pill f={f} at={n300} text="≈300 PEOPLE AT ONCE" color="#FFFFFF" bg="#18A999" />
      <Grade id="gyl" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'line') {
    // # outside: the member list as a line round the block — the camera pulls back to show how long it is
    const z = lerp(1.3, 0.62, easeInOut(span(f, average, members + 30)))
    return (
      <g>
        <Shot cam={{ x: 900, y: 1100, z }} ww={2400} wh={2600}>
          <rect width={2400} height={2600} fill="#8ED8FF" /><circle cx={2000} cy={300} r={120} fill="#FFF1B0" />
          {[[300, 220], [900, 160], [1500, 260], [2200, 520], [600, 400]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={150} ry={56} fill="#FFFFFF" /><ellipse cx={x - 80} cy={y + 20} rx={90} ry={44} fill="#FFFFFF" /><ellipse cx={x + 90} cy={y + 16} rx={100} ry={46} fill="#FFFFFF" /></g>)}
          {[1250, 1450, 1700, 1950, 2200].map((x, k) => <g key={x}><rect x={x} y={760 + (k % 2) * 120} width={200} height={800 - (k % 2) * 120} fill={k % 2 ? "#FFC93C" : "#BDE8FF"} />{Array.from({ length: 6 }, (_, w) => <rect key={w} x={x + 30 + (w % 2) * 80} y={820 + (k % 2) * 120 + Math.floor(w / 2) * 160} width={60} height={90} fill="#FFFFFF" opacity={0.8} />)}</g>)}
          {[120, 1180].map((x) => <g key={x}><rect x={x - 14} y={1300} width={28} height={260} fill="#7A4A22" /><circle cx={x} cy={1240} r={110} fill="#3FA06A" /><circle cx={x - 60} cy={1300} r={70} fill="#4FB87A" /></g>)}
          {Array.from({ length: 4 }, (_, k) => <rect key={k} x={260 + k * 200} y={760} width={140} height={180} fill="#FFFFFF" opacity={0.75} />)}
          <rect x={200} y={500} width={900} height={1060} fill="#FF7A59" />
          {Array.from({ length: 21 }, (_, r2) => Array.from({ length: 9 }, (_, k) => <rect key={`b${r2}-${k}`} x={200 + k * 104 + (r2 % 2) * 52 - 26} y={500 + r2 * 50} width={96} height={42} rx={4} fill="#E8664A" opacity={0.55} />))}
          {Array.from({ length: 8 }, (_, k) => <g key={`w${k}`}><rect x={260 + (k % 4) * 210} y={760 + Math.floor(k / 4) * 230} width={150} height={170} rx={8} fill="#BDE8FF" stroke="#FFFFFF" strokeWidth={10} /><rect x={330 + (k % 4) * 210} y={760 + Math.floor(k / 4) * 230} width={10} height={170} fill="#FFFFFF" /></g>)}<rect x={240} y={560} width={820} height={120} rx={14} fill="#18A999" />
          <text x={650} y={650} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 90px "Bebas Neue"', letterSpacing: 8 }}>THE GYM</text>
          <rect x={560} y={1200} width={180} height={360} fill="#FFFFFF" opacity={0.8} />
          <rect x={0} y={1560} width={2400} height={1040} fill="#C9D3DE" /><rect x={0} y={1560} width={2400} height={24} fill="#AEB9C6" />
          {/* # the queue snakes out of the door, along the street and back */}
          {Array.from({ length: 60 }, (_, k) => { const row = Math.floor(k / 15), x = row % 2 ? 2300 - (k % 15) * 110 : 760 + (k % 15) * 110, y = 1700 + row * 220
            return <g key={k} transform={`translate(${x} ${y}) scale(0.55)`}><Cast who={['guest', 'roomie', 'coder', 'buyer', 'investorF', 'guest2', 'roomie2'][k % 7]} pose={act(f, [[s14, 'idle', 'neutral', { ...getPose('idle'), head: 6 }, 30 + (k % 9)]])} at={{ x: 0, y: 0, scale: 1 }} f={f} seed={k} /></g> })}
        </Shot>
        <Pill f={f} at={n6500} text="≈6,500 MEMBERS (2014)" color="#FFFFFF" bg="#E5484D" />
        <Grade id="gyq" tint="#FFE07A" tintO={0.06} />
      </g>
    )
  }
  if (shot === 'queue') {
    // # more than 20 members for every spot: one treadmill, a long line of members waiting behind it
    return (
      <g>
        <GymSet id="gyu" f={f} at={s15} />
        <Treadmill x={180} /><Cast who="roomie" pose={act(f, [[s15, 'runA', 'neutral', 'runB', 9]])} at={{ x: 160, y: FLOOR - DECK, scale: 1 }} f={f} seed={4} shadow={false} />
        {Array.from({ length: 21 }, (_, k) => { const x = 400 + k * 34, y = FLOOR - k * 14, s = 0.95 - k * 0.025
          return k * 1.2 < (f - n20) * 0.6 || k < 3 ? <Cast key={k} who={['guest', 'coder', 'buyer', 'investorF', 'guest2', 'roomie2', 'hero'][k % 7]} pose={act(f, [[s15, 'idle', k === 6 ? 'worried' : 'neutral', { ...getPose('idle'), head: 8 }, 26 + k]])} at={{ x, y, scale: s }} f={f} flip seed={k + 3} /> : null }).reverse()}
        <Pill f={f} at={n20} text="20+ MEMBERS PER SPOT" color="#FFFFFF" bg="#E5484D" />
        <Grade id="gyu" tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'jam') {
    // # if everyone came the same day: shoulder to shoulder, you squeezed in the middle
    const crowd = Array.from({ length: 18 }, (_, k) => ({ x: 60 + (k % 9) * 120 + (Math.floor(k / 9) % 2) * 60, y: FLOOR - Math.floor(k / 9) * 70, s: 1 - Math.floor(k / 9) * 0.12 }))
    return (
      <g>
        <GymSet id="gyj" f={f} at={s16} />
        {crowd.reverse().map((p, k) => <Cast key={k} who={['guest', 'coder', 'buyer', 'investorF', 'guest2', 'roomie2', 'roomie'][k % 7]} pose={act(f, [[s16, 'idle', k % 3 ? 'neutral' : 'worried', 'nervous', 18 + (k % 6)]])} at={{ x: p.x, y: p.y, scale: p.s * 0.95 }} f={f} flip={k % 2 === 0} seed={k} />)}
        <Cast who="hero" pose={act(f, [[s16, 'idle', 'neutral'], [same, 'nervous', 'worried'], [stand - 4, 'shock', 'shocked']])} at={HERO(540, FLOOR + 20, 1.05)} f={f} />
        <Pill f={f} at={stand} text="NO ROOM TO STAND" color="#FFFFFF" bg="#E5484D" />
        <Grade id="gyj" tint="#FFC060" tintO={0.12} />
      </g>
    )
  }
  // # 'ribbon': you, at home on the couch with snacks — and a gold BEST CUSTOMER ribbon pinned on you
  const seat = { ...seatAt(460, COUCH_TOP), y: seatAt(460, COUCH_TOP).y + 40 }
  const pose = act(f, [[s18, { ...getPose('sit'), lean: -10 }, 'smiling', { ...getPose('sit'), lean: -10, head: 6 }, 36]])
  const face = { x: seat.x + 10, y: seat.y - 420 }
  return <g><Home id="gyz" f={f} at={s18} /><Couch x={460} /><Cast who="hero" pose={pose} at={seat} f={f} shadow={false} /><Couch x={460} front />
    <g opacity={on(f, best, 8)} transform={`translate(${face.x + 60} ${face.y + 240}) scale(${0.7 + 0.3 * easeOut(span(f, best, best + 12))})`}>
      <path d="M-30 30 L-50 130 L-10 110 L0 140 L10 110 L50 130 L30 30 Z" fill="#E5484D" /><circle r={56} fill="#F2C14E" stroke="#B8862E" strokeWidth={6} /><text y={12} textAnchor="middle" fill="#7A4A1E" style={{ font: '800 26px "Inter"' }}>BEST</text></g>
    <Pill f={f} at={never} text="YOU NEVER GO" until={best} /><Pill f={f} at={best} text="THE GYM'S BEST CUSTOMER" color="#7A4A1E" bg="#F2C14E" />
    <Grade id="gyz" tint="#FFB070" tintO={0.12} /></g>
}

// ============================================================ 5: keeping you (s19–s21)
const GyKeep: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), half = c('s19:half'), s20 = c('s20'), keep = c('s20:keep'), pizza = c('s20:pizza'), bagel = c('s20:bagel'), massage = c('s20:massage')
  const s21 = c('s21'), january = c('s21:january'), wave = c('s21:wave'), people = c('s21:people')
  const shot = cut(f, [[s19, 'leave'], [pizza, 'pizza'], [bagel, 'bagel'], [massage, 'massage'], [s21, 'wave']])
  if (shot === 'leave') {
    // # about half the members walk out of the front door for good, bags on shoulders
    const out = Array.from({ length: 5 }, (_, k) => ({ who: ['guest', 'coder', 'investorF', 'roomie', 'buyer'][k], from: half - 30 + k * 14, x0: 300 + k * 60, x1: 1300, dur: 110, y: FLOOR, s: 1.0, seed: k + 2, bag: ['#E5484D', '#18A999', '#FFC93C', '#7A4AD8', '#2B8FE0'][k] }))
    return <g><FrontDesk id="gyv" f={f} at={s19} crowd={false} clerk={act(f, [[s19, 'idle', 'worried']])} />
      {Array.from({ length: 5 }, (_, k) => f < half - 30 + k * 14 ? <Cast key={k} who={out[k].who} pose={act(f, [[s19, 'idle', 'neutral']])} at={{ x: out[k].x0, y: FLOOR, scale: 1 }} f={f} seed={k + 2} /> : null)}
      <Passers f={f} list={out} />
      <Pill f={f} at={half} text="≈HALF LEAVE EVERY YEAR" color="#FFFFFF" bg="#E5484D" />
      <Grade id="gyv" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'pizza' || shot === 'bagel') {
    // # so they try to keep you: pizza night on the gym floor, then bagel breakfast — members gathered round, eating
    const seats = [200, 540, 880]
    return (
      <g>
        <GymSet id={`gy-${shot}`} f={f} at={shot === 'pizza' ? pizza : bagel} banner={shot === 'pizza' ? 'PIZZA NIGHT' : 'BAGEL BREAKFAST'} />
        {seats.map((x, k) => <g key={x}><Chair x={x} top={1330} s={0.9} />
          <Cast who={['guest', 'hero', 'roomie2'][k]} pose={act(f, [[keep, POSE_X.sitBiteDown, 'smiling', POSE_X.sitBiteUp, 20 + k * 4]])} at={seatAt(x, 1330, k === 1 ? 1.15 : 1.0)} f={f} seed={k + 3} shadow={false} /></g>)}
        <DinerTable x={540} top={1330} w={1000} cloth={shot === 'pizza' ? '#E5484D' : '#18A999'} />
        {shot === 'pizza' ? [260, 540, 820].map((x) => <g key={x}><rect x={x - 90} y={1300} width={180} height={34} rx={6} fill="#C98A4A" /><circle cx={x} cy={1300} r={80} fill="#F2C14E" transform={`scale(1 0.3) translate(0 ${1300 / 0.3 - 1300})`} />
          {[0, 1, 2, 3].map((p) => <circle key={p} cx={x - 40 + p * 26} cy={1294 - (p % 2) * 8} r={10} fill="#E5484D" />)}</g>)
          : [260, 540, 820].map((x) => <g key={x}><Plate x={x} y={1330} s={0.9} />{[-24, 24].map((d) => <ellipse key={d} cx={x + d} cy={1316} rx={34} ry={18} fill="#E9B871" stroke="#C98A4A" strokeWidth={6} />)}</g>)}
        <Pill f={f} at={shot === 'pizza' ? pizza : bagel} text={shot === 'pizza' ? 'FREE PIZZA NIGHTS' : 'BAGEL BREAKFASTS'} />
        <Grade id={`gy-${shot}`} tint="#FFC060" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'massage') {
    // # massage chairs: a member sinks back, eyes closed
    return (
      <g>
        <GymSet id="gym-m" f={f} at={massage} banner="RELAX ZONE" />
        {[300, 780].map((x, k) => <g key={x}><rect x={x - 140} y={1080} width={280} height={300} rx={60} fill="#2F3A4A" /><rect x={x - 160} y={1330} width={320} height={120} rx={40} fill="#3A4656" />
          <Cast who={k ? 'investorF' : 'coder'} pose={act(f, [[massage, { ...getPose('sit'), lean: -16, head: -10 }, 'smiling', { ...getPose('sit'), lean: -18, head: -14 }, 30]])} at={{ ...seatAt(x, 1330, 1.05), y: seatAt(x, 1330, 1.05).y + 20 }} f={f} seed={k + 4} shadow={false} />
          <rect x={x - 160} y={1380} width={320} height={60} rx={30} fill="#3A4656" /></g>)}
        <Pill f={f} at={massage} text="MASSAGE CHAIRS" />
        <Grade id="gym-m" tint="#FFC060" tintO={0.12} />
      </g>
    )
  }
  // # 'wave': next January — a fresh wave of new members queues at the front desk
  const queue = Array.from({ length: 5 }, (_, k) => ({ who: ['roomie', 'guest2', 'coder', 'investorF', 'roomie2'][k], from: s21 - 20 + k * 16, x0: -200 - k * 40, x1: 360 + k * 130, dur: 90, y: FLOOR, s: 1.0, seed: k + 7 }))
  return <g><FrontDesk id="gyn" f={f} at={s21} crowd={false} clerk={act(f, [[s21, 'idle', 'smiling'], [wave, 'waveA', 'smiling', 'waveB', 16]])} banner="NEW YEAR · NEW YOU" />
    {queue.map((q, k) => f >= q.from + q.dur ? <Cast key={k} who={q.who} pose={act(f, [[q.from + q.dur, 'idle', 'smiling', { ...getPose('idle'), head: 6 }, 30 + k]])} at={{ x: q.x1, y: FLOOR, scale: 1 }} f={f} seed={q.seed} /> : null)}
    <Passers f={f} list={queue} />
    <Pill f={f} at={january} text="NEXT JANUARY" until={wave} /><Pill f={f} at={wave} text="A NEW WAVE" color="#FFFFFF" bg="#18A999" />
    <Grade id="gyn" tint="#FFC060" tintO={0.1} /></g>
}

// ============================================================ 6: the twist — the study (s22–s27)
const GyTwist: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), twist = c('s22:twist'), economists = c('s22:economists'), n7700 = c('s22:7700'), years = c('s22:years')
  const s23 = c('s23'), n70 = c('s23:70'), n4 = c('s23:4'), s24 = c('s24'), n17 = c('s24:17'), s25 = c('s25'), pass = c('s25:pass'), n10 = c('s25:10')
  const s26 = c('s26'), n600 = c('s26:600'), needed = c('s26:needed'), s27 = c('s27'), workouts = c('s27:workouts'), person = c('s27:person'), become = c('s27:become')
  const shot = cut(f, [[s22, 'study'], [s23, 'swipe'], [s24, 'ticket'], [s25, 'pass'], [s26, 'coins'], [s27, 'mirror']])
  if (shot === 'study') {
    // # two economists in a book-lined office pore over three years of gym records; files stack up
    const files = Math.round(lerp(2, 14, clamp01((f - n7700) / 40)))
    return (
      <g>
        <Wall id="gyt" top="#18A999" bottom="#BFF0E6" stripe="#FFFFFF" /><Paper c="#FFFFFF" kind="diamond" o={0.18} />
        {[0, 1, 2].map((r) => <g key={r}><rect x={60} y={380 + r * 170} width={960} height={14} fill="#7A3A22" />{Array.from({ length: 16 }, (_, k) => <rect key={k} x={80 + k * 58} y={290 + r * 170} width={44} height={90} rx={4} fill={['#FF7A59', '#FFC93C', '#2B8FE0', '#FFFFFF'][(k + r) % 4]} opacity={0.85} />)}</g>)}
        <Pill f={f} at={twist} text="THE TWIST" color="#FFFFFF" bg="#E5484D" until={economists} />
        <Planks y={1330} a="#C27A3E" b="#A8622E" />
        <Cast who="coder" pose={act(f, [[s22, 'read', 'thinking', { ...getPose('read'), head: 10 }, 30]])} at={{ x: 280, y: FLOOR, scale: 1.15 }} f={f} seed={3} />
        <Cast who="investorF" pose={act(f, [[economists, 'point', 'smiling']])} at={{ x: 800, y: FLOOR, scale: 1.15 }} f={f} flip seed={6} />
        <rect x={100} y={1290} width={880} height={30} rx={8} fill="#E9B871" /><rect x={120} y={1320} width={840} height={SH} fill="#A8622E" />
        {Array.from({ length: files }, (_, k) => <rect key={k} x={420 + (k % 2) * 110} y={1280 - Math.floor(k / 2) * 22} width={100} height={20} rx={3} fill={k % 3 ? '#FFFFFF' : '#FFE7A6'} stroke="#C9D3DE" strokeWidth={2} />)}
        <Pill f={f} at={n7700} text="7,700+ MEMBERS" until={years} /><Pill f={f} at={years} text="FOLLOWED FOR 3 YEARS" />
        <Grade id="gyt" tint="#7AE0C8" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'swipe') {
    // # a member on a $70+ plan swipes in — only about four times a month (a visit counter by the door ticks)
    const visits = Math.round(lerp(0, 4, clamp01((f - n4 + 20) / 30)))
    return <g><FrontDesk id="gyw2" f={f} at={s23} crowd={false} />
      <Cast who="investor" pose={act(f, [[s23, 'offer', 'neutral']])} at={DESK_HERO} f={f} seed={8} />
      <g transform="translate(260 520)"><rect x={-180} y={-110} width={360} height={220} rx={18} fill="#FFFFFF" />
        {Array.from({ length: 4 }, (_, k) => <rect key={k} x={-130 + k * 70} y={-60} width={20} height={120} rx={6} fill={k < visits ? '#18A999' : '#EEF3F7'} />)}</g>
      <Tag f={f} at={n70} x={780} y={760} text="$70+ A MONTH" s={1.1} />
      <Pill f={f} at={n4} text="≈4 VISITS A MONTH" />
      <Grade id="gyw2" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'ticket' || shot === 'pass') {
    // # hands-only: one visit costs them more than $17 — a 10-visit pass would have been about $10 a visit
    const punches = shot === 'pass' ? Math.round(lerp(0, 10, clamp01((f - pass) / 30))) : 0
    return (
      <g>
        <Soft id={`gy-${shot}-bg`} blur={14}><FrontDesk id={`gy-${shot}-d`} f={f} at={s24} crowd={false} /></Soft>
        <rect width={SW} height={SH} fill="#FFEBB0" opacity={0.25} />
        {shot === 'ticket' ? <g transform="translate(540 980) rotate(-6)"><rect x={-300} y={-150} width={600} height={300} rx={20} fill="#FF7A59" />
          <circle cx={-300} cy={0} r={40} fill="#FFEBB0" /><circle cx={300} cy={0} r={40} fill="#FFEBB0" /><path d="M-200 -90 L-200 90" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="14 12" />
          <text x={60} y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 120px "Bebas Neue"', letterSpacing: 6 }}>1 VISIT</text></g>
          : <g transform="translate(540 980) rotate(4)"><rect x={-330} y={-170} width={660} height={340} rx={24} fill="#18A999" />
            {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={-240 + (k % 5) * 120} cy={-50 + Math.floor(k / 5) * 120} r={36} fill={k < punches ? '#FFEBB0' : '#FFFFFF'} stroke="#0F7A6E" strokeWidth={6} />)}</g>}
        <BigHand x={300} y={1320} rot={26} s={1.15} grip /><BigHand x={800} y={1320} rot={-26} s={1.15} grip />
        {shot === 'ticket' ? <Pill f={f} at={n17} text="$17+ PER VISIT" color="#FFFFFF" bg="#E5484D" /> : <Pill f={f} at={n10} text="≈$10 A VISIT" color="#FFFFFF" bg="#18A999" />}
        <Grade id={`gy-${shot}`} tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'coins') {
    // # the extra they paid piles up on the counter — about $600 each
    const n = pileNCoins(f, n600 - 10, 30)
    return (
      <g>
        <Soft id="gyc2-bg" blur={14}><FrontDesk id="gyc2-d" f={f} at={s26} crowd={false} /></Soft>
        <rect width={SW} height={SH} fill="#FFEBB0" opacity={0.25} />
        <rect x={0} y={1200} width={SW} height={40} fill="#BFF0E6" /><rect x={0} y={1240} width={SW} height={SH} fill="#18A999" />
        {Array.from({ length: n }, (_, k) => <ellipse key={k} cx={260 + (k % 5) * 140} cy={1190 - Math.floor(k / 5) * 22} rx={56} ry={16} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} />)}
        <Pill f={f} at={n600} text="≈$600 MORE" color="#FFFFFF" bg="#E5484D" until={needed} /><Pill f={f} at={needed} text="THAN THEY NEEDED TO" color="#FFFFFF" bg="#E5484D" />
        <Grade id="gyc2" tint="#FFC060" tintO={0.1} />
      </g>
    )
  }
  // # 'mirror': the gym mirror — you see the fit 'future you' you were paying for... and it fades
  const fade = 1 - on(f, become, 16)
  return (
    <g>
      <GymSet id="gyf2" f={f} at={s27} />
      <g transform="translate(700 1140)"><rect x={-240} y={-700} width={480} height={760} rx={20} fill="#C9D3DE" /><rect x={-220} y={-680} width={440} height={720} rx={14} fill="#E9F6FF" />
        <g opacity={(0.35 + 0.65 * fade) * on(f, workouts, 10)}><Cast who="hero" pose={act(f, [[s27, 'fistPump', 'smiling', 'celebrate', 22]])} at={{ x: 0, y: 40, scale: 1.0 }} f={f} shadow={false} /></g>
        <LightPool id="gyf2-m" x={0} y={-300} rx={200} ry={300} color="#FFF4C0" o={0.4 * fade} /></g>
      <Cast who="hero" pose={act(f, [[s27, 'idle', 'thinking'], [person, 'lookFar', 'thinking'], [become, { ...getPose('idle'), head: 10 }, 'worried']])} at={HERO(260)} f={f} />
      <Pill f={f} at={person} text="THE PERSON YOU PLANNED TO BE" size={44} />
      <Grade id="gyf2" tint="#FFC060" tintO={0.1} />
    </g>
  )
}
const pileNCoins = (f: number, at: number, max: number) => Math.round(lerp(0, max, clamp01((f - at) / 40)))

// ============================================================ 7: the ending (s28 → cta)
const GyEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s28 = c('s28'), november = c('s28:november'), drawer = c('s28:drawer'), s29 = c('s29'), count = c('s29:count'), twelve = c('s29:twelve'), n20 = c('s29:20')
  const s30 = c('s30'), price = c('s30:price'), s31 = c('s31'), divide = c('s31:divide'), go = c('s31:go'), s32 = c('s32'), honest = c('s32:honest'), gymW = c('s32:gym'), shows = c('s32:shows')
  const cta = c('cta'), coffee = c('cta:coffee'), stamp = c('cta:stamp'), follow = c('cta:follow')
  const shot = cut(f, [[s28, 'find'], [s29, 'count'], [s30, 'banner'], [s31, 'divide'], [s32, 'mirror'], [cta, 'coffee'], [follow, 'loop']])
  if (shot === 'find') {
    // # November: autumn leaves outside; you open the kitchen drawer and find the card
    const pose = act(f, [[s28, 'idle', 'neutral'], [drawer - 10, 'reachDown', 'neutral'], [drawer + 6, 'holdUp', 'shocked']])
    const hp = handOf(pose, HERO(380))
    return <g><Home id="gyh" f={f} at={s28} season="autumn" />
      <rect x={540} y={1180} width={500} height={30} fill="#E9B871" /><rect x={560} y={1210} width={460} height={350} fill="#C27A3E" /><rect x={600} y={1240} width={380} height={100} rx={10} fill="#A8622E" />
      <Cast who="hero" pose={pose} at={HERO(380)} f={f} />
      {f >= drawer && <g transform={`translate(${hp.x} ${hp.y}) rotate(-8)`}><rect x={-50} y={-32} width={100} height={64} rx={8} fill="#FF7A59" /><rect x={-40} y={-10} width={50} height={10} fill="#FFFFFF" /></g>}
      <Pill f={f} at={november} text="NOVEMBER" /><Grade id="gyh" tint="#FF9A4A" tintO={0.12} /></g>
  }
  if (shot === 'count') {
    // # you count: twelve visits marked on the year's calendar — almost $20 a visit
    const lit = Math.round(lerp(0, 12, clamp01((f - twelve + 8) / 24)))
    return (
      <g>
        <Home id="gyk2" f={f} at={s29} />
        <g transform="translate(540 760)"><rect x={-420} y={-330} width={840} height={660} rx={20} fill="#FFFFFF" /><rect x={-420} y={-330} width={840} height={90} rx={20} fill="#18A999" />
          {Array.from({ length: 12 }, (_, m) => <g key={m}><rect x={-390 + (m % 4) * 200} y={-210 + Math.floor(m / 4) * 170} width={180} height={150} rx={12} fill="#EEF3F7" />
            <circle cx={-300 + (m % 4) * 200} cy={-135 + Math.floor(m / 4) * 170} r={34} fill={m < lit ? '#FF7A59' : '#FFFFFF'} stroke="#C9D3DE" strokeWidth={4} /></g>)}</g>
        <Cast who="hero" pose={act(f, [[s29, 'think', 'thinking'], [n20, 'facepalm', 'worried']])} at={HERO(220, FLOOR, 1.1)} f={f} />
        <Pill f={f} at={count} text="12 VISITS" until={n20} /><Pill f={f} at={n20} text="ALMOST $20 A VISIT" color="#FFFFFF" bg="#E5484D" />
        <Grade id="gyk2" tint="#FFB070" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'banner') {
    // # back at the front desk next time: you look past the big $15 banner
    return <g><FrontDesk id="gyb2" f={f} at={s30} banner="ONLY $15 A MONTH!" /><Cast who="hero" pose={act(f, [[s30, 'lookFar', 'thinking'], [price, 'crossNoA', 'smug', 'crossNoB', 12]])} at={DESK_HERO} f={f} />
      <Pill f={f} at={price} text="DON'T LOOK AT THE MONTHLY PRICE" size={42} y={520} /><Grade id="gyb2" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'divide') {
    // # hands-only: your year's money splits into one small pile per visit you'll really make
    const t = easeInOut(span(f, divide, go + 10))
    return (
      <g>
        <Soft id="gyv2-bg" blur={14}><Home id="gyv2-h" f={f} at={s31} /></Soft>
        <rect width={SW} height={SH} fill="#FFE3B8" opacity={0.25} />
        <rect x={0} y={1200} width={SW} height={40} fill="#E9B871" /><rect x={0} y={1240} width={SW} height={SH} fill="#C27A3E" />
        {Array.from({ length: 24 }, (_, k) => { const pile = k % 4, h = Math.floor(k / 4)
          return <ellipse key={k} cx={lerp(540, 240 + pile * 200, t)} cy={lerp(1190 - k * 14, 1190 - h * 16, t)} rx={50} ry={14} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} /> })}
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, go - 6 + k * 3, 6)}><Tag f={f} at={go - 6 + k * 3} x={240 + k * 200} y={980} text="1 VISIT" s={0.7} /></g>)}
        <BigHand x={lerp(700, 860, t)} y={1300} rot={-30} s={1.1} />
        <Pill f={f} at={divide} text="COST PER REAL VISIT" color="#FFFFFF" bg="#18A999" />
        <Grade id="gyv2" tint="#FFB070" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'mirror') {
    // # be honest: you and your reflection — are you paying for the gym, or for the you that never shows up?
    const fade = 1 - on(f, shows, 14)
    return <g><Home id="gym2" f={f} at={s32} />
      <g transform="translate(800 1120)"><rect x={-190} y={-620} width={380} height={660} rx={20} fill="#C98A4A" /><rect x={-170} y={-600} width={340} height={620} rx={14} fill="#E9F6FF" />
        <g opacity={fade}><Cast who="hero" pose={act(f, [[s32, 'fistPump', 'smiling', 'celebrate', 20]])} at={{ x: 0, y: 0, scale: 0.9 }} f={f} shadow={false} /></g></g>
      <Cast who="hero" pose={act(f, [[s32, 'idle', 'thinking'], [honest, 'think', 'thinking'], [gymW, 'shrug', 'thinking']])} at={HERO(320)} f={f} />
      <Pill f={f} at={honest} text="WHO ARE YOU PAYING FOR?" color="#FFFFFF" bg="#E5484D" />
      <Grade id="gym2" tint="#FFB070" tintO={0.12} /></g>
  }
  if (shot === 'coffee') {
    // # next time: a coffee shop counter — a free stamp card gets its stamp
    const t = easeInOut(span(f, stamp - 10, stamp + 6))
    return (
      <g>
        <Wall id="gyq2" top="#8A5A3A" bottom="#E9B871" stripe="#FFFFFF" /><Paper c="#FFE7B0" kind="leaf" o={0.2} />
        {[220, 860].map((x) => <Pendant key={x} id="gyq2" x={x} y={300} to={1220} spread={420} color="#FFD27A" />)}
        <rect x={0} y={1200} width={SW} height={40} fill="#E9B871" /><rect x={0} y={1240} width={SW} height={SH} fill="#7A3A22" />
        <g opacity={on(f, coffee, 8)}><Cup x={260} y={1200} s={1.4} kind="coffee" /></g><Steam f={f} at={coffee} x={260} y={1080} />
        <g transform="translate(620 1150) rotate(-4)"><rect x={-240} y={-130} width={480} height={260} rx={20} fill="#FFF6E8" stroke="#C98A4A" strokeWidth={6} />
          {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={-180 + (k % 5) * 90} cy={-40 + Math.floor(k / 5) * 90} r={30} fill={k < 3 || (k === 3 && f >= stamp) ? '#C98A4A' : 'none'} stroke="#C98A4A" strokeWidth={5} />)}</g>
        <BigHand x={lerp(700, 690, t)} y={lerp(700, 980, t)} rot={180} s={1} grip />
        <Pill f={f} at={cta} text="NEXT: THE FREE STAMP CARD" />
        <Grade id="gyq2" tint="#FFB070" tintO={0.12} />
      </g>
    )
  }
  // # 'loop': back to January at the front desk — the first frame again
  return <g><FrontDesk id="gyl2" f={f} at={follow} /><Cast who="hero" pose={act(f, [[follow, 'idle', 'smiling']])} at={HERO(360)} f={f} />
    <Soft id="gyl2-fg" blur={12}><Palm x={-30} y={1990} s={1.6} /></Soft><Grade id="gyl2" tint="#FFC060" tintO={0.1} /></g>
}

export const STORYGYM = [
  makePiece('gy-hook', 'Gym story hook: January at a sunny gym front desk, you walk in, sign up for $15 a month and hand over your card while the clerk smiles (push-in, WHY IS HE SMILING?), the gym floor empty at night as a coin drops into the till for every skipped workout, then at home you hold your new card up to the mirror (THIS YEAR IS DIFFERENT)', {
    canvas: 'tall', mood: 'light', Component: GyHook,
    beats: [...beat('s1', ['', 'join', '15']), ...beat('s2', ['', 'smiles', 'why']), ...beat('s3', ['', 'money', 'skip']), ...beat('s4', ['', 'swear', 'different', 'see'])],
    scenes: [
      { at: 's1', name: 'gym front desk', drawn: ['teal front desk', 'NEW YEAR banner', 'glass doors onto members running', 'pendant lamps', 'clerk'] },
      { at: 's3', name: 'gym floor at night', drawn: ['empty treadmills', 'till on a stand', 'mirrors and windows', 'CLOSED banner'] },
      { at: 's4', name: 'home mirror', drawn: ['standing mirror with your reflection', 'window', 'lamp', 'gym bag by the door', 'wood floor'] },
    ],
    sfx: [['s1:join', 'click', 0.3], ['s1:15', 'ding', 0.3], ['s2:smiles', 'chime', 0.3], ['s3:money', 'coin', 0.3], ['s3:skip', 'coin', 0.3], ['s4:different', 'pop', 0.3]] }),
  makePiece('gy-week1', 'Gym story week one: you run on a treadmill every day among busy members, close on brand-new shoes on the belt, hands with a fresh playlist on your phone, a tracking shot along a packed row of treadmills while you wait, then the front-desk receipt printer runs out the $49 yearly fee and the ≈$229 a year total', {
    canvas: 'tall', mood: 'light', Component: GyWeek1,
    beats: [...beat('s5', ['', 'one', 'day', 'shoes', 'playlist']), ...beat('s6', ['', 'packed', 'wait']), ...beat('s7', ['', '49', 'top', '229'])],
    scenes: [
      { at: 's5', name: 'gym floor, week one', drawn: ['treadmills with runners', 'weights rack', 'mirrors and windows', 'banner'] },
      { at: 's5:shoes', name: 'your shoes on the belt', drawn: ['new sneakers', 'treadmill belt', 'blurred gym behind'] },
      { at: 's6', name: 'packed treadmill row', drawn: ['six busy treadmills', 'members walking past', 'mirrors', 'windows'] },
      { at: 's7', name: 'front desk receipt', drawn: ['front desk', 'receipt printer', 'long receipt', 'clerk'] },
    ],
    sfx: [['s5:one', 'pop', 0.25], ['s5:shoes', 'thump', 0.25], ['s5:playlist', 'click', 0.25], ['s6:packed', 'whoosh', 0.25], ['s7:49', 'tick', 0.25], ['s7:229', 'ding', 0.35]] }),
  makePiece('gy-skip', 'Gym story skipping: week three, a rainy evening at home with the gym bag by the door, then you on the couch with fries as the fridge calendar fills with lazy days, hands drop the card in the kitchen drawer by March, and your banking app shows the same $15 flying to the gym every month', {
    canvas: 'tall', mood: 'light', Component: GySkip,
    beats: [...beat('s8', ['', 'three', 'raining', 'skip']), ...beat('s9', ['', 'two', 'week']), ...beat('s10', ['', 'march', 'drawer']), ...beat('s11', ['', 'money', 'every', 'month'])],
    scenes: [
      { at: 's8', name: 'rainy evening at home', drawn: ['rainy window', 'lamp', 'gym bag by the door', 'framed picture', 'wood floor'] },
      { at: 's9', name: 'couch and calendar', drawn: ['red couch', 'fridge calendar', 'fries', 'window'] },
      { at: 's10', name: 'kitchen drawer', drawn: ['kitchen counter', 'drawer sliding shut', 'membership card', 'your hand'] },
      { at: 's11', name: 'banking app', drawn: ['phone with banking app', 'your hand', 'little gym building', 'flying bills'] },
    ],
    sfx: [['s8:skip', 'thud', 0.25], ['s9:two', 'softpop', 0.25], ['s9:week', 'softpop', 0.25], ['s10:drawer', 'thud', 0.3], ['s11:money', 'swish', 0.25], ['s11:every', 'swish', 0.25], ['s11:month', 'swish', 0.25]] }),
  makePiece('gy-plan', "Gym story plan: the gym owner smiles down from the office over the empty floor at night (THEY PLANNED FOR THIS), the floor full at about 300 people, a pull-back on a queue of members snaking round the block (≈6,500 MEMBERS), a long line waiting behind one treadmill (20+ PER SPOT), everyone squeezed in shoulder to shoulder (NO ROOM TO STAND), the owner counting the month's money, and you on the couch wearing a gold BEST CUSTOMER ribbon", {
    canvas: 'tall', mood: 'light', Component: GyPlan,
    beats: [...beat('s12', ['', 'planned']), ...beat('s13', ['', 'hold', '300']), ...beat('s14', ['', 'average', '6500', 'members']), ...beat('s15', ['', '20', 'spot']), ...beat('s16', ['', 'everyone', 'same', 'stand']), ...beat('s17', ['', 'need', 'pay']), ...beat('s18', ['', 'never', 'best'])],
    scenes: [
      { at: 's12', name: "owner's office at night", drawn: ['window onto the dark gym floor', 'desk with lamp', 'wood floor', 'owner'] },
      { at: 's13', name: 'gym at capacity', drawn: ['treadmills with runners', 'lifters', 'members walking', 'mirrors'] },
      { at: 's14', name: 'queue round the block', drawn: ['gym building', 'sun and sky', 'long queue of members', 'street'] },
      { at: 's15', name: 'line for one treadmill', drawn: ['one treadmill', 'runner', 'long line of members'] },
      { at: 's16', name: 'everyone at once', drawn: ['crowd shoulder to shoulder', 'mirrors', 'banner'] },
      { at: 's18', name: 'couch, best customer', drawn: ['red couch', 'gold ribbon', 'window', 'lamp'] },
    ],
    sfx: [['s12:planned', 'chime', 0.3], ['s13:300', 'ding', 0.25], ['s14:6500', 'whoosh', 0.3], ['s15:20', 'tick', 0.25], ['s16:stand', 'impact', 0.3], ['s17:pay', 'cash', 0.35], ['s18:best', 'pop', 0.3]] }),
  makePiece('gy-keep', 'Gym story keeping you: about half the members walk out of the front door with their bags, then pizza night on the gym floor, a bagel breakfast and members sinking into massage chairs, and next January a new wave queues at the front desk', {
    canvas: 'tall', mood: 'light', Component: GyKeep,
    beats: [...beat('s19', ['', 'half']), ...beat('s20', ['', 'keep', 'pizza', 'bagel', 'massage']), ...beat('s21', ['', 'january', 'wave', 'people'])],
    scenes: [
      { at: 's19', name: 'members leaving', drawn: ['front desk', 'members walking out with bags', 'glass doors', 'banner'] },
      { at: 's20:pizza', name: 'pizza night', drawn: ['long table', 'pizza boxes', 'members eating', 'PIZZA NIGHT banner'] },
      { at: 's20:bagel', name: 'bagel breakfast', drawn: ['long table', 'plates of bagels', 'members eating'] },
      { at: 's20:massage', name: 'massage chairs', drawn: ['two massage chairs', 'members relaxing', 'RELAX ZONE banner'] },
      { at: 's21', name: 'new wave at the desk', drawn: ['front desk', 'queue of new members', 'waving clerk'] },
    ],
    sfx: [['s19:half', 'whoosh', 0.3], ['s20:pizza', 'pop', 0.25], ['s20:bagel', 'pop', 0.25], ['s20:massage', 'softpop', 0.25], ['s21:wave', 'chime', 0.3]] }),
  makePiece('gy-twist', 'Gym story twist: two economists in a book-lined office stack up three years of gym records (7,700+ MEMBERS), a member on a $70+ plan swipes in only about four times a month, hands hold a single visit ticket ($17+ PER VISIT) and a 10-visit punch card (≈$10 A VISIT), coins pile up (≈$600 MORE), and in the gym mirror the fit future you fades', {
    canvas: 'tall', mood: 'light', Component: GyTwist,
    beats: [...beat('s22', ['', 'twist', 'economists', '7700', 'years']), ...beat('s23', ['', '70', '4']), ...beat('s24', ['', '17']), ...beat('s25', ['', 'pass', '10']), ...beat('s26', ['', '600', 'needed']), ...beat('s27', ['', 'workouts', 'person', 'become'])],
    scenes: [
      { at: 's22', name: "economists' office", drawn: ['bookshelves', 'desk with stacks of files', 'two economists', 'wood floor'] },
      { at: 's23', name: 'swipe-in at the desk', drawn: ['front desk', 'visit counter on the wall', 'member', '$70+ tag'] },
      { at: 's24', name: 'tickets in your hands', drawn: ['one-visit ticket', '10-visit punch card', 'your hands', 'blurred desk'] },
      { at: 's26', name: 'coins on the counter', drawn: ['piles of coins', 'teal counter', 'blurred desk'] },
      { at: 's27', name: 'gym mirror', drawn: ['big mirror', 'fit reflection fading', 'gym wall', 'you'] },
    ],
    sfx: [['s22:twist', 'riser', 0.35], ['s22:7700', 'flutter', 0.25], ['s23:4', 'tick', 0.25], ['s24:17', 'ding', 0.3], ['s25:10', 'ding', 0.3], ['s26:600', 'coin', 0.35], ['s27:become', 'swish', 0.25]] }),
  makePiece('gy-end', 'Gym story ending: November with autumn leaves, you find the card in the kitchen drawer, count 12 visits on the year calendar (ALMOST $20 A VISIT), look past the ONLY $15 A MONTH banner, hands split your money into one pile per real visit, you face the mirror where the planned you fades (WHO ARE YOU PAYING FOR?), a coffee shop stamp card gets stamped (next video), then back to the January front desk', {
    canvas: 'tall', mood: 'light', Component: GyEnd,
    beats: [...beat('s28', ['', 'november', 'drawer']), ...beat('s29', ['', 'count', 'twelve', '20']), ...beat('s30', ['', 'price']), ...beat('s31', ['', 'divide', 'go']), ...beat('s32', ['', 'honest', 'gym', 'shows']), ...beat('cta', ['', 'coffee', 'stamp', 'follow'])],
    scenes: [
      { at: 's28', name: 'kitchen in November', drawn: ['autumn window with leaves', 'kitchen drawer', 'lamp', 'membership card'] },
      { at: 's29', name: 'year calendar', drawn: ['wall calendar with twelve months', 'visit dots', 'you thinking'] },
      { at: 's30', name: 'front desk banner', drawn: ['ONLY $15 A MONTH banner', 'front desk', 'clerk', 'glass doors'] },
      { at: 's31', name: 'coins split by visit', drawn: ['coins splitting into piles', 'visit tags', 'your hand', 'wood counter'] },
      { at: 's32', name: 'mirror at home', drawn: ['standing mirror', 'reflection fading', 'window', 'lamp'] },
      { at: 'cta', name: 'coffee shop', drawn: ['coffee cup with steam', 'stamp card', 'hand with stamp', 'pendant lamps'] },
    ],
    sfx: [['s28:drawer', 'click', 0.3], ['s29:twelve', 'tick', 0.25], ['s29:20', 'ding', 0.3], ['s31:divide', 'swish', 0.25], ['s32:shows', 'swish', 0.25], ['cta:stamp', 'thump', 0.35], ['cta:follow', 'whoosh', 0.3]] }),
]
