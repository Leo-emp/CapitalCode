// ============================================================
// STORY SHORT v2 — "Your Gym Makes Money Every Time You Skip a Workout"
// (2026-11-20, job 20261119-2025, owner-approved v2 script ~78 s).
// One through-line: the cheap $15 price is built for people who DON'T come.
// Buffet style, alive: every shot is a real place with people doing things.
// Owner 2026-11-20: "in previous video, the character sitting on the couch,
// the body and legs are not intact" — the old couch drew its front cushion
// OVER the sitter. The Sofa here is drawn entirely BEHIND the sitter (seat,
// back, base), sized from the sit pose's real hip height, so the body and
// legs are whole: shins hang in front of the sofa base, feet on the floor.
// Sourced: Planet Fitness 10-K FY2025 ($15/month), NPR Planet Money 2014
// (~300 capacity, ~6,500 members, non-goers are the best customers, it goes
// after casual first-timers). January, March and the drawer are story details.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { footDrop, getPose, type Pose } from '../../rig/pose'
import { HD_SKELETON } from '../../rig/hd/CharacterHD'
import { STANDING_PX } from '../../rig/Actor'
import { makePiece, type PieceProps } from '../registry'
import {
  act, BigHand, camAt, Cast, Cone, Cup, cut, FLOOR, Frame, Grade, handOf, HERO_S, LightPool,
  Passers, Pill, Planks, Rays, Shot, Soft, Steam, SW, SH, Tag, traffic, walking, Wallpaper, type At, type Passer,
} from '../story/kit'
import { Money, Palm, Pendant, Tiles, Wall } from '../storybuffet/storybuffet'
import { DECK, DESK_HERO, DESK_TOP, FrontDesk, GymSet, Home, Office, Paper, Rack, Treadmill, type Member } from './storygym'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const HERO = (x: number, y = FLOOR, scale = HERO_S): At => ({ x, y, scale })
const WHO = ['guest', 'roomie', 'coder', 'buyer', 'investorF', 'guest2', 'roomie2']

// ------------------------------------------------------------ the sofa (whole body, drawn behind the sitter)
const BASE = STANDING_PX / (footDrop(getPose('idle'), HD_SKELETON) + 204)
// # scene y of the sitter's hips for a pose at an anchor (anchor = between the feet, on the floor)
export const hipY = (p: Pose, a: At) => a.y - (footDrop(p, HD_SKELETON) - HD_SKELETON.hipCentre.y) * BASE * a.scale
// # owner 2026-11-20 (style-test review): the straight front-facing sit read as STANDING in front of
// # the sofa (no visible lap/knee). Knees now open outward so the thighs + bent knees show clearly.
const OPEN = { rl: { hip: -40, knee: 40, up: 0.62, lo: 1 }, ll: { hip: 40, knee: -40, up: 0.62, lo: 1 } }
export const SIT = { ...getPose('sit'), ...OPEN } as Pose
// # relaxed on the sofa: leaning back, hands behind the head (the 'relax' pose is a seated pose)
export const LOUNGE = { ...getPose('relax'), ...OPEN, expression: 'smiling' } as Pose
export const Sofa: React.FC<{ x: number; at: At; w?: number; c?: [string, string, string] }> = ({ x, at, w = 760, c = ['#F2A93B', '#D98A22', '#FFD27A'] }) => {
  const seat = hipY(SIT, at) - 16, floor = at.y
  return (
    <g>
      <ellipse cx={x} cy={floor + 8} rx={w * 0.55} ry={26} fill="#000" opacity={0.18} />
      {/* # back + back cushions */}
      <rect x={x - w / 2} y={seat - 360} width={w} height={400} rx={46} fill={c[1]} />
      {[-1, 0, 1].map((k) => <rect key={k} x={x + k * (w / 3.2) - w / 6.8} y={seat - 330} width={w / 3.4} height={300} rx={40} fill={c[0]} />)}
      {[-1, 0, 1].map((k) => <path key={`s${k}`} d={`M${x + k * (w / 3.2) - w / 10} ${seat - 300} q${w / 20} 20 ${w / 10} 0`} stroke={c[2]} strokeWidth={8} fill="none" opacity={0.6} />)}
      {/* # seat cushions (the sitter sits ON these) */}
      <rect x={x - w / 2 + 40} y={seat - 10} width={w - 80} height={100} rx={30} fill={c[0]} />
      <rect x={x - 2} y={seat - 6} width={4} height={92} fill={c[1]} />
      {/* # base panel below the seat — the sitter's shins hang in front of it */}
      <rect x={x - w / 2 + 30} y={seat + 80} width={w - 60} height={floor - seat - 110} rx={18} fill={c[1]} />
      {/* # arms at the sides, outside the body */}
      {[-1, 1].map((k) => <g key={k}><rect x={x + k * (w / 2 - 50) - 60} y={seat - 150} width={120} height={floor - seat + 120} rx={44} fill={c[0]} />
        <rect x={x + k * (w / 2 - 50) - 60} y={seat - 150} width={120} height={40} rx={20} fill={c[2]} opacity={0.6} /></g>)}
      <rect x={x + w / 2 - 210} y={seat - 120} width={110} height={110} rx={26} fill="#E5484D" transform={`rotate(-10 ${x + w / 2 - 155} ${seat - 65})`} />
      {/* # little wooden legs */}
      {[-1, 1].map((k) => <rect key={`l${k}`} x={x + k * (w / 2 - 60) - 12} y={floor - 32} width={24} height={34} rx={6} fill="#5A3A22" />)}
    </g>
  )
}
// # a sitter on the sofa: anchor on the floor so the feet touch it
export const sofaAt = (x: number, scale = HERO_S): At => ({ x, y: FLOOR + 60, scale })
// # a cosy living room for the sofa shots: TV glow, plants, rug, side table with snacks
const Living: React.FC<{ id: string; f: number; at: number; night?: boolean; frames?: boolean }> = ({ id, f, at, night, frames = true }) => (
  <g>
    <Wall id={id} top={night ? '#5A4A8A' : '#FFB86B'} bottom={night ? '#9A86C8' : '#FFE3B8'} stripe="#FFFFFF" />
    <Paper c="#FFFFFF" kind="leaf" o={0.18} />
    {/* # window with the city */}
    <rect x={640} y={330} width={360} height={440} rx={12} fill="#C98A4A" /><rect x={660} y={350} width={320} height={400} fill={night ? '#2A2A5A' : '#BDE8FF'} />
    {[[690, 560, 70, 190], [780, 500, 80, 250], [880, 600, 70, 150]].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} fill={night ? '#3A3A7A' : '#8FC0E8'} />
      {Array.from({ length: 4 }, (_, j) => <rect key={j} x={x + 12 + (j % 2) * 30} y={y + 20 + Math.floor(j / 2) * 50} width={16} height={22} fill={night ? '#FFE07A' : '#FFFFFF'} opacity={0.8} />)}</g>)}
    <rect x={816} y={350} width={8} height={400} fill="#C98A4A" />
    {frames && <><Frame x={230} y={520} w={220} h={170} art="#FFE0B0" /><Frame x={430} y={480} w={120} h={150} art="#BDE8FF" /></>}
    {/* # tall plant + floor lamp */}
    <g transform="translate(1000 1330)"><rect x={-50} y={-90} width={100} height={90} rx={14} fill="#C9884A" />
      {[-40, -10, 20, 45].map((d, k) => <ellipse key={k} cx={d} cy={-170 - (k % 2) * 60} rx={36} ry={90} fill={k % 2 ? '#3FA06A' : '#4FB87A'} transform={`rotate(${d / 2} ${d} -120)`} />)}</g>
    <g transform="translate(90 1330)"><rect x={-6} y={-420} width={12} height={420} fill="#3A2416" /><path d="M-70 -420 L70 -420 L46 -510 L-46 -510 Z" fill="#FFC93C" /></g>
    <Cone id={`${id}-l`} x={90} y0={1330 - 420} y1={1600} w0={120} w1={420} color="#FFE7A6" o={night ? 0.45 : 0.28} />
    <Planks y={1330} a="#C27A3E" b="#A8622E" />
    <ellipse cx={540} cy={1720} rx={520} ry={110} fill={night ? '#7A5AA8' : '#FF9A7A'} opacity={0.7} />
    <ellipse cx={540} cy={1720} rx={440} ry={80} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} strokeDasharray="20 16" />
    {/* # the gym bag by the door, slowly gathering dust */}
    <g transform="translate(130 1600)"><rect x={-80} y={-120} width={160} height={120} rx={28} fill="#18A999" /><rect x={-52} y={-150} width={104} height={40} rx={16} fill="none" stroke="#0F7A6E" strokeWidth={9} /></g>
    {night && <LightPool id={`${id}-tv`} x={540} y={1300} rx={520} ry={360} color="#9AD8FF" o={0.16} />}
    {f < at - 999 && null}
  </g>
)
// # side table with snacks + the TV remote (to the right of the sofa, never over the sitter)
const SnackTable: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${FLOOR + 40})`}><rect x={-80} y={-170} width={160} height={20} rx={8} fill="#E9B871" /><rect x={-66} y={-150} width={14} height={150} fill="#A8622E" /><rect x={52} y={-150} width={14} height={150} fill="#A8622E" />
    <path d="M-60 -170 L-40 -230 L20 -230 L40 -170 Z" fill="#E5484D" /><path d="M-36 -230 l6 -30 M-14 -230 l2 -34 M8 -230 l-2 -30" stroke="#F2C14E" strokeWidth={12} strokeLinecap="round" />
    <rect x={30} y={-190} width={46} height={20} rx={6} fill="#2F3A4A" /></g>
)

// ------------------------------------------------------------ shared bits
const Card: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = -8, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-50} y={-32} width={100} height={64} rx={8} fill="#FF7A59" /><rect x={-40} y={-10} width={50} height={10} fill="#FFFFFF" /><circle cx={30} cy={14} r={8} fill="#FFC93C" /></g>
)
// # the gym regular: always 'coder' in a red tank, the one who trains every day
const REG = 'coder'
// # a street at dusk/day: sky, clouds, a row of buildings; `gym` draws the gym front with its big $15 sign
const Street: React.FC<{ id: string; w?: number; dusk?: boolean; children?: React.ReactNode }> = ({ id, w = SW, dusk, children }) => (
  <g>
    <rect width={w} height={SH} fill={dusk ? '#FF9A7A' : '#8ED8FF'} />
    <rect width={w} height={700} fill={dusk ? '#7A5AA8' : '#6CC4F4'} opacity={0.6} />
    <circle cx={w - 220} cy={dusk ? 760 : 300} r={110} fill={dusk ? '#FFD27A' : '#FFF1B0'} />
    {[[200, 240], [700, 180], [1300, 260], [1900, 200]].filter(([x]) => x < w).map(([x, y], k) => <g key={k} opacity={0.9}><ellipse cx={x} cy={y} rx={150} ry={54} fill="#FFFFFF" /><ellipse cx={x - 80} cy={y + 20} rx={90} ry={42} fill="#FFFFFF" /><ellipse cx={x + 90} cy={y + 14} rx={100} ry={44} fill="#FFFFFF" /></g>)}
    <rect x={0} y={1560} width={w} height={SH - 1560} fill="#C9D3DE" /><rect x={0} y={1560} width={w} height={24} fill="#AEB9C6" />
    {Array.from({ length: Math.ceil(w / 200) }, (_, k) => <rect key={k} x={k * 200 + 40} y={1700} width={120} height={14} rx={7} fill="#FFFFFF" opacity={0.7} />)}

    {children}
  </g>
)
const GymFront: React.FC<{ x: number; w?: number; sign?: string; full?: boolean; lit?: number }> = ({ x, w = 900, sign = '$15 A MONTH', full, lit = 1 }) => (
  <g>
    <rect x={x} y={500} width={w} height={1060} fill="#FF7A59" />
    {Array.from({ length: 21 }, (_, r2) => Array.from({ length: Math.ceil(w / 104) }, (_, k) => <rect key={`b${r2}-${k}`} x={x + k * 104 + (r2 % 2) * 52 - 26} y={500 + r2 * 50} width={96} height={42} rx={4} fill="#E8664A" opacity={0.5} />))}
    {Array.from({ length: 8 }, (_, k) => <g key={`w${k}`}><rect x={x + 60 + (k % 4) * (w / 4.3)} y={760 + Math.floor(k / 4) * 230} width={w / 6} height={170} rx={8} fill="#BDE8FF" stroke="#FFFFFF" strokeWidth={10} /></g>)}
    <rect x={x + 40} y={560} width={w - 80} height={130} rx={14} fill="#18A999" />
    <text x={x + w / 2} y={655} textAnchor="middle" fill="#FFFFFF" opacity={0.4 + 0.6 * lit} style={{ font: '400 96px "Bebas Neue"', letterSpacing: 8 }}>{sign}</text>
    <rect x={x + w / 2 - 110} y={1200} width={220} height={360} fill={full ? '#2F3A4A' : '#FFFFFF'} opacity={0.85} />
    <rect x={x + w / 2 - 6} y={1200} width={12} height={360} fill="#FFFFFF" />
    {full && <g transform={`translate(${x + w / 2} 1150)`}><rect x={-140} y={-50} width={280} height={100} rx={14} fill="#E5484D" /><text y={30} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 84px "Bebas Neue"', letterSpacing: 8 }}>FULL</text></g>}
  </g>
)

// # one rounded number chip (the on-screen sum, one part per spoken number)
const Chip: React.FC<{ f: number; at: number; x: number; y: number; w: number; text: string; bg: string; ink?: string }> = ({ f, at, x, y, w, text, bg, ink = '#FFFFFF' }) => (
  <g opacity={on(f, at, 6)} transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * easeOut(span(f, at, at + 8))})`}>
    <rect x={-w / 2} y={-50} width={w} height={100} rx={50} fill={bg} /><text y={24} textAnchor="middle" fill={ink} style={{ font: '400 74px "Bebas Neue"', letterSpacing: 4 }}>{text}</text></g>
)

// ============================================================ 1: the hook (s1–s3)
const G2Hook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), join = c('s1:join'), n15 = c('s1:15'), s2 = c('s2')
  const s2b = c('s2b'), nw = c('s2b:new'), morning = c('s2b:morning'), s2c = c('s2c'), smiles = c('s2c:smiles')
  const s3 = c('s3'), knows = c('s3:knows'), money = c('s3:money'), skip = c('s3:skip')
  const shot = cut(f, [[s1, 'desk'], [s2b, 'dream'], [s2c, 'clerk'], [money, 'empty']])
  if (shot === 'desk' || shot === 'clerk') {
    // # January at the front desk: you walk in, sign up and hand over your card; "what a deal" — a happy thumbs up;
    // # then the clerk just smiles, and leans in: he knows something you don't (a push-in: it's his reaction)
    const w = walking(f, s1, join, 60, 360, 'smiling')
    const pose = w.pose ?? (shot === 'desk' ? act(f, [[join, 'offer', 'smiling'], [n15 + 8, 'holdUp', 'smiling'], [s2, 'thumbsUp', 'smiling']]) : act(f, [[s2c, 'thumbsUp', 'smiling'], [smiles + 8, 'idle', 'smiling']]))
    const clerk = shot === 'desk' ? act(f, [[s1, 'idle', 'smiling'], [join + 6, 'receive', 'smiling'], [s2, 'present', 'smiling']])
      : act(f, [[s2c, 'idle', 'smiling'], [smiles - 4, 'armsCrossed', 'smug'], [knows, 'leanBack', 'smug']])
    const cam = shot === 'clerk' ? camAt(f, [[s2c, 560, 960, 1], [smiles, 820, 760, 1.25]], 36) : camAt(f, [[s1, 540, 960, 1], [s2, 440, 900, 1.12]], 26)
    const hp = handOf(pose, HERO(w.x))
    return <g><Shot cam={cam}><FrontDesk id="g2d" f={f} at={s1} clerk={clerk} /><Cast who="hero" pose={pose} at={HERO(w.x)} f={f} />
      {shot === 'desk' && f >= join && f < s2 && <Card x={hp.x} y={hp.y} />}</Shot>
      {shot === 'desk' && <Tag f={f} at={n15} x={760} y={760} text="$15 A MONTH" s={1.2} />}
      {shot === 'desk' && <Pill f={f} at={s2} text="WHAT A DEAL!" color="#FFFFFF" bg="#18A999" />}
      {shot === 'clerk' && <Pill f={f} at={knows} text="HE KNOWS SOMETHING" color="#FFFFFF" bg="#E5484D" />}
      <Soft id="g2d-fg" blur={12}><Palm x={-30} y={1990} s={1.6} /></Soft><Grade id="g2d" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'dream') {
    // # you picture the new you: sunrise through the gym windows, you running strong, up early every morning
    const members: Member[] = [{ who: 'guest', on: 'tread', x: 170, seed: 2 }, { who: 'investorF', on: 'lift', x: 920, seed: 6 }]
    const cam = camAt(f, [[s2b, 540, 1000, 1.08], [morning, 540, 960, 1]], 40)
    return <g><Shot cam={cam}><GymSet id="g2m" f={f} at={s2b} members={members} banner="" />
      <Treadmill x={540} /><Cast who="hero" pose={act(f, [[s2b, 'runA', 'smiling', 'runB', 9]])} at={HERO(520, FLOOR - DECK)} f={f} shadow={false} /></Shot>
      <Rays id="g2m-sun" x={40} y={260} angle={-24} n={6} color="#FFE9A8" o={0.32} />
      {/* # a dreamy cloud frame: this is what you picture */}
      <g opacity={0.9}>{Array.from({ length: 14 }, (_, k) => <circle key={k} cx={k < 7 ? 70 + k * 157 : 70 + (k - 7) * 157} cy={k < 7 ? 40 : 1880} r={110} fill="#FFFFFF" />)}</g>
      <Pill f={f} at={nw} text="THE NEW YOU" y={300} /><Tag f={f} at={morning} x={820} y={760} text="EVERY MORNING" s={1.05} />
      <Grade id="g2m" tint="#FFD27A" tintO={0.14} /></g>
  }
  // # 'empty': at night the gym floor stands empty — and in the till a coin drops for every skipped workout
  const drops = [money, money + 10, skip - 4, skip + 6, skip + 16]
  return (
    <g>
      <GymSet id="g2e" f={f} at={s3} mood="night" banner="CLOSED" />
      {[180, 540, 900].map((x) => <Treadmill key={x} x={x} c="#4A5566" />)}
      <g transform="translate(540 1220)"><rect x={-150} y={-130} width={300} height={130} rx={14} fill="#2F3A4A" /><rect x={-126} y={-110} width={252} height={56} rx={8} fill="#7FE0C8" />
        <text y={-66} textAnchor="middle" fill="#0F3A34" style={{ font: '800 40px "Inter"' }}>{`+$${15 * drops.filter((d) => f >= d + 14).length}`}</text>
        <rect x={-160} y={0} width={320} height={46} rx={8} fill="#18A999" /></g>
      {drops.map((d, k) => { const t = easeOut(span(f, d, d + 14)); return f >= d && t < 1 ? <ellipse key={k} cx={540} cy={lerp(700, 1080, t)} rx={44} ry={15} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} /> : null })}
      <LightPool id="g2e-t" x={540} y={1200} rx={260} ry={60} color="#FFE7B0" o={0.3} />
      <Pill f={f} at={skip} text="EVERY SKIPPED WORKOUT" color="#FFFFFF" bg="#E5484D" />
      <Grade id="g2e" tint="#C08AFF" tintO={0.12} vig={0.6} />
    </g>
  )
}

// ============================================================ 2: $15 can't pay for all this (s4)
const G2Cost: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), think = c('s4:think'), n15 = c('s4:15'), machines = c('s4:machines'), everyone = c('s4:everyone')
  // # a long gym floor; the camera slides along row after row of machines; you hold up one small $15 bill;
  // # at "if everyone used them" every machine fills with a member at once
  const WW = 2600
  const busy = f >= everyone
  const members: Member[] = busy ? [400, 720, 1040, 1360, 1680, 2000, 2320].map((x, k) => ({ who: WHO[k % 7], on: k % 3 === 2 ? 'lift' : 'tread', x, seed: k + 2 })) : []
  const cam = camAt(f, [[s4, 360, 960, 1], [machines - 6, 1500, 960, 1], [everyone, 1300, 960, 0.86]], 60)
  const pose = act(f, [[s4, 'think', 'thinking'], [n15, 'holdUp', 'neutral'], [everyone, 'shock', 'shocked']])
  const hp = handOf(pose, HERO(260))
  return (
    <g>
      <Shot cam={cam} ww={WW}>
        <GymSet id="g2c" f={f} at={s4} w={WW} members={members} banner="" />
        {!busy && [400, 720, 1040, 1360, 1680, 2000, 2320].map((x, k) => (k % 3 === 2 ? <Rack key={x} x={x} /> : <Treadmill key={x} x={x} />))}
        {busy && [2320 - 320 * 2].map((x) => <Rack key="r" x={x + 160} s={0.7} />)}
        <Cast who="hero" pose={pose} at={HERO(260)} f={f} />
        {f >= n15 && pose.r.hand !== 'chin' && <Money x={hp.x} y={hp.y - 30} s={0.75} r={-10} label="15" />}
      </Shot>
      <Pill f={f} at={think} text="THINK ABOUT IT" until={n15} />
      <Pill f={f} at={n15} text="$15 A MONTH" until={everyone} color="#FFFFFF" bg="#18A999" />
      <Pill f={f} at={everyone} text="IF EVERYONE CAME…" color="#FFFFFF" bg="#E5484D" />
      <Grade id="g2c" tint="#FFC060" tintO={0.1} />
    </g>
  )
}

// ============================================================ 3: 300 spots, 6,500 members (s5–s6)
const G2Crowd: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), n300 = c('s5:300'), n6500 = c('s5:6500'), s5b = c('s5b'), same = c('s5b:same'), n6200 = c('s5b:6200'), outside = c('s5b:outside')
  const s6 = c('s6'), never = c('s6:never')
  const shot = cut(f, [[s5, 'full'], [n6500 - 4, 'line'], [s5b, 'door'], [s6, 'homes']])
  if (shot === 'full') {
    // # the gym floor at capacity: every machine taken, people walking through, a door counter hits 300
    const ms: Member[] = [{ who: 'guest', on: 'tread', x: 140, seed: 2 }, { who: 'roomie', on: 'tread', x: 430, seed: 4 }, { who: 'buyer', on: 'lift', x: 700, seed: 3 }, { who: 'roomie2', on: 'tread', x: 960, seed: 9 }]
    const count = Math.round(lerp(220, 300, clamp01((f - s5) / Math.max(1, n300 - s5))))
    return <g><GymSet id="g2f" f={f} at={s5} members={ms} banner="PLANET FITNESS" />
      <Passers f={f} list={traffic(s5, 5, { n: 6, y: FLOOR + 70, s: 1.15 })} />
      <g transform="translate(860 470)"><rect x={-150} y={-70} width={300} height={140} rx={16} fill="#2F3A4A" /><text y={30} textAnchor="middle" fill={count >= 300 ? '#FF8E6E' : '#7FE0C8'} style={{ font: '400 100px "Bebas Neue"', letterSpacing: 6 }}>{count}</text>
        <text y={-80} textAnchor="middle" fill="#FFFFFF" style={{ font: '800 30px "Inter"' }}>INSIDE NOW</text></g>
      <Pill f={f} at={n300} text="FITS ≈300 PEOPLE" color="#FFFFFF" bg="#18A999" y={300} />
      <Grade id="g2f" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'line') {
    // # outside: the members' line round the block — the camera pulls back to show how long it is
    const z = lerp(1.25, 0.6, easeInOut(span(f, n6500 - 4, s5b - 4)))
    return (
      <g>
        <Shot cam={{ x: 900, y: 1150, z }} ww={2400} wh={2700}>
          <Street id="g2l" w={2400} />
          {[1250, 1450, 1700, 1950, 2200].map((x, k) => <g key={x}><rect x={x} y={760 + (k % 2) * 120} width={200} height={800 - (k % 2) * 120} fill={k % 2 ? '#FFC93C' : '#BDE8FF'} />{Array.from({ length: 6 }, (_, w) => <rect key={w} x={x + 30 + (w % 2) * 80} y={820 + (k % 2) * 120 + Math.floor(w / 2) * 160} width={60} height={90} fill="#FFFFFF" opacity={0.8} />)}</g>)}
          <GymFront x={200} sign="PLANET FITNESS" />
          {[120, 1180].map((x) => <g key={x}><rect x={x - 14} y={1300} width={28} height={260} fill="#7A4A22" /><circle cx={x} cy={1240} r={110} fill="#3FA06A" /><circle cx={x - 60} cy={1300} r={70} fill="#4FB87A" /></g>)}
          <rect x={0} y={1584} width={2400} height={1116} fill="#C9D3DE" />
          {Array.from({ length: 64 }, (_, k) => { const row = Math.floor(k / 16), x = row % 2 ? 2330 - (k % 16) * 104 : 700 + (k % 16) * 104, y = 1760 + row * 230
            return <g key={k} transform={`translate(${x} ${y}) scale(0.55)`}><Cast who={WHO[k % 7]} pose={act(f, [[s5, 'idle', 'neutral', { ...getPose('idle'), head: 6 }, 30 + (k % 9)]])} at={{ x: 0, y: 0, scale: 1 }} f={f} seed={k} /></g> })}
        </Shot>
        <Pill f={f} at={n6500} text="≈6,500 MEMBERS (2014)" color="#FFFFFF" bg="#E5484D" />
        <Grade id="g2l" tint="#FFE07A" tintO={0.06} />
      </g>
    )
  }
  if (shot === 'door') {
    // # if all 6,500 came on the same day: the door slams to FULL; the street packed; you stuck outside.
    // # the sum on screen, step by step: 6,500 − 300 = 6,200 outside
    const crowd = Array.from({ length: 22 }, (_, k) => ({ x: 40 + (k % 11) * 100 + (Math.floor(k / 11) % 2) * 50, y: 1640 + Math.floor(k / 11) * 120, s: 0.78 + Math.floor(k / 11) * 0.14 }))
    const shut = f >= same
    return (
      <g>
        <Street id="g2o">
          <GymFront x={90} sign="PLANET FITNESS" full={shut} />
        </Street>
        {crowd.map((p, k) => <Cast key={k} who={WHO[k % 7]} pose={act(f, [[s5b, 'idle', 'neutral'], [same + (k % 5) * 3, k % 3 ? 'nervous' : 'shrug', k % 2 ? 'worried' : 'shocked']])} at={{ x: p.x, y: p.y, scale: p.s }} f={f} flip={k % 2 === 0} seed={k} />)}
        <Cast who="hero" pose={act(f, [[s5b, 'idle', 'neutral'], [same, 'shock', 'shocked'], [outside, 'despair', 'worried']])} at={HERO(560, 1840, 1.0)} f={f} />
        {/* # the sum as one line across the top: 6,500 − 300 = 6,200 (each part appears as it is said) */}
        <Chip f={f} at={s5b} x={230} y={400} w={300} text="6,500" bg="#FFFFFF" ink="#2A1A10" />
        <Chip f={f} at={n6200 - 14} x={590} y={400} w={320} text="− 300 IN" bg="#18A999" />
        <Chip f={f} at={n6200} x={540} y={520} w={780} text="= 6,200 STUCK OUTSIDE" bg="#E5484D" />
        <Grade id="g2o" tint="#FFC060" tintO={0.08} />
      </g>
    )
  }
  // # 'homes': it only works because most never come — night, an apartment block of lit windows,
  // # in almost every one a member on the sofa (TV glow); only a couple of windows show someone working out
  const WIN = Array.from({ length: 15 }, (_, k) => ({ c: k % 5, r: Math.floor(k / 5) }))
  return (
    <g>
      <rect width={SW} height={SH} fill="#2A2A5A" /><circle cx={880} cy={220} r={80} fill="#FFF1B0" />
      {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 137) % SW} cy={60 + ((k * 89) % 300)} r={3} fill="#FFFFFF" opacity={0.7} />)}
      <rect x={60} y={420} width={960} height={1260} rx={10} fill="#C46A5A" />
      {Array.from({ length: 24 }, (_, r2) => <rect key={r2} x={60} y={420 + r2 * 52} width={960} height={4} fill="#A8564A" />)}
      {WIN.map(({ c: col, r }, k) => {
        const x = 100 + col * 184, y = 470 + r * 400, gym = k === 6 || k === 13
        return <g key={k} opacity={on(f, s6 + k * 2, 6)}>
          <rect x={x} y={y} width={150} height={300} rx={8} fill={gym ? '#FFE07A' : '#9AD8FF'} stroke="#FFFFFF" strokeWidth={8} />
          <g transform={`translate(${x + 75} ${y + 286}) scale(0.28)`}>
            {gym ? <Cast who={WHO[k % 7]} pose={act(f, [[s6, 'weighA', 'neutral', 'weighB', 22 + k]])} at={{ x: 0, y: 0, scale: 1 }} f={f} seed={k} shadow={false} />
              : <g><rect x={-300} y={-330} width={600} height={260} rx={40} fill={['#2B8FE0', '#E5484D', '#7A4AD8', '#18A999'][k % 4]} />
                <Cast who={WHO[k % 7]} pose={{ ...LOUNGE, expression: k % 3 ? 'smiling' : 'neutral' }} at={{ x: 0, y: 0, scale: 1 }} f={f} seed={k} shadow={false} /></g>}
          </g>
        </g>
      })}
      <rect x={0} y={1680} width={SW} height={SH - 1680} fill="#3A3A6A" />
      <Passers f={f} list={traffic(s6, 3, { n: 2, y: 1820, s: 0.6 })} />
      <Pill f={f} at={never} text="MOST NEVER COME" color="#FFFFFF" bg="#E5484D" />
      <Grade id="g2h" tint="#8A8AFF" tintO={0.1} vig={0.5} />
    </g>
  )
}

// ============================================================ 4: who the gym wants (s7–s9)
const G2Want: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), want = c('s7:want'), trains = c('s7:trains'), s8 = c('s8'), signs = c('s8:signs'), great = c('s8:great'), home = c('s8:home')
  const s9 = c('s9'), never = c('s9:never'), best = c('s9:best')
  const shot = cut(f, [[s7, 'regular'], [signs - 4, 'signup'], [home - 4, 'sofa']])
  if (shot === 'regular') {
    // # dawn: the gym regular is there again, lifting hard; the manager watches from the side and shakes his head
    const ms: Member[] = [{ who: 'roomie2', on: 'tread', x: 150, seed: 8 }]
    return <g><GymSet id="g2r" f={f} at={s7} members={ms} banner="" />
      <Rack x={860} />
      <Cast who={REG} pose={act(f, [[s7, 'weighA', 'smug', 'weighB', 18]])} at={HERO(560, FLOOR, 1.25)} f={f} seed={3} />
      <Cast who="owner" pose={act(f, [[s7, 'armsCrossed', 'neutral'], [trains - 2, 'crossNoA', 'worried', 'crossNoB', 12]])} at={{ x: 880, y: FLOOR + 30, scale: 1.1 }} f={f} flip seed={5} />
      <Pill f={f} at={want} text="WHO DOES THE GYM WANT?" until={trains} />
      <Tag f={f} at={trains} x={360} y={820} text="NOT HIM" color="#E5484D" ink="#FFFFFF" s={1.2} />
      <Grade id="g2r" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'signup') {
    // # it wants the person who signs up and feels great: you at the desk with your new card, confetti
    const pose = act(f, [[signs - 4, 'offer', 'smiling'], [great, 'celebrate', 'smiling']])
    return <g><FrontDesk id="g2s" f={f} at={s8} clerk={act(f, [[s8, 'present', 'smiling'], [great, 'clapA', 'smiling', 'clapB', 12]])} />
      <Cast who="hero" pose={pose} at={DESK_HERO} f={f} />
      {Array.from({ length: 22 }, (_, k) => { const t = span(f, great + (k % 6), great + 40 + (k % 6)); return f >= great && t < 1 ? <rect key={k} x={200 + ((k * 97) % 700)} y={300 + t * (500 + (k % 4) * 120)} width={18} height={30} rx={4} fill={['#FF7A59', '#18A999', '#FFC93C', '#2B8FE0'][k % 4]} transform={`rotate(${k * 37 + t * 200} ${200 + ((k * 97) % 700)} ${300 + t * 500})`} /> : null })}
      <Tag f={f} at={great} x={780} y={700} text="FEELS GREAT" s={1.1} />
      <Grade id="g2s" tint="#FFC060" tintO={0.1} /></g>
  }
  // # 'sofa': … and stays home: you on the sofa (whole body, legs to the floor), the gym bag by the door;
  // # "you're the gym's best customer" — a gold BEST CUSTOMER ribbon pins on
  const at = sofaAt(470)
  const pose = act(f, [[home - 4, { ...SIT, expression: 'smiling' }], [home + 10, LOUNGE], [best, { ...LOUNGE, expression: 'smug' }]])
  const cam = camAt(f, [[home - 4, 540, 960, 1], [best, 500, 1100, 1.15]], 30)
  const ribbon = easeOut(span(f, best, best + 12))
  return <g><Shot cam={cam}><Living id="g2h2" f={f} at={s8} />
    <Sofa x={470} at={at} /><Cast who="hero" pose={pose} at={at} f={f} shadow={false} /><SnackTable x={900} />
    <g opacity={on(f, best, 6)} transform={`translate(${at.x + 70} ${hipY(SIT, at) - 300}) scale(${0.7 + 0.3 * ribbon})`}>
      <path d="M-30 30 L-50 130 L-10 110 L0 140 L10 110 L50 130 L30 30 Z" fill="#E5484D" /><circle r={56} fill="#F2C14E" stroke="#B8862E" strokeWidth={6} /><text y={12} textAnchor="middle" fill="#7A4A1E" style={{ font: '800 26px "Inter"' }}>BEST</text></g></Shot>
    <Pill f={f} at={home} text="…AND STAYS HOME" until={never} /><Pill f={f} at={never} text="YOU NEVER GO" until={best} />
    <Pill f={f} at={best} text="THE GYM'S BEST CUSTOMER" color="#7A4A1E" bg="#F2C14E" />
    <Grade id="g2h2" tint="#FFB070" tintO={0.12} /></g>
}

// ============================================================ 5: same price, used or not (s9b)
const G2Same: React.FC<PieceProps> = ({ f, c }) => {
  const s9b = c('s9b'), machines = c('s9b:machines'), showers = c('s9b:showers'), space = c('s9b:space'), same = c('s9b:same'), none = c('s9b:none')
  const shot = cut(f, [[s9b, 'machines'], [showers, 'showers'], [space, 'space'], [same - 6, 'split']])
  if (shot === 'machines') {
    // # the regular, every day: running hard on the treadmill, sweat flying, the screen ticking up
    const ms: Member[] = [{ who: 'investorF', on: 'lift', x: 900, seed: 6 }]
    const km = (Math.max(0, f - s9b) / 30 * 0.12).toFixed(1)
    return <g><GymSet id="g2u" f={f} at={s9b} members={ms} banner="" />
      <Treadmill x={460} /><Cast who={REG} pose={act(f, [[s9b, 'runA', 'smug', 'runB', 8]])} at={HERO(440, FLOOR - DECK)} f={f} seed={3} shadow={false} />
      <g transform="translate(620 1080)"><rect x={-70} y={-30} width={140} height={60} rx={8} fill="#2F3A4A" /><text y={14} textAnchor="middle" fill="#7FE0C8" style={{ font: '800 34px "Inter"' }}>{`${km} km`}</text></g>
      {[0, 1, 2].map((k) => { const t = span(f, s9b + 10 + k * 14, s9b + 30 + k * 14); return t > 0 && t < 1 ? <ellipse key={k} cx={400 - t * 60} cy={760 + t * 80} rx={8} ry={12} fill="#9AD8FF" /> : null })}
      <Pill f={f} at={machines} text="THE MACHINES" />
      <Grade id="g2u" tint="#FFC060" tintO={0.1} /></g>
  }
  if (shot === 'showers') {
    // # the locker room: steam, tiles, towels — the regular steps out of the shower with a towel round his neck
    return (
      <g>
        <Wall id="g2w" top="#18A999" bottom="#BFF0E6" stripe="#FFFFFF" />
        {Array.from({ length: 14 }, (_, r2) => Array.from({ length: 10 }, (_, k) => <rect key={`${r2}-${k}`} x={k * 110 - 10} y={300 + r2 * 74} width={104} height={68} rx={6} fill="#FFFFFF" opacity={0.55} />))}
        {[200, 540, 880].map((x, k) => <g key={x}><rect x={x - 130} y={360} width={260} height={960} rx={14} fill="#FFFFFF" opacity={0.35} /><path d={`M${x - 40} 420 q40 -50 80 0`} stroke="#C9D3DE" strokeWidth={14} fill="none" />
          <Steam f={f} at={showers + k * 6} x={x} y={700} s={1.4} /></g>)}
        <Tiles a="#E9F6FF" b="#C9E6F2" />
        {[[160, '#FF7A59'], [300, '#FFC93C'], [860, '#2B8FE0']].map(([x, col]) => <g key={x as number}><rect x={(x as number) - 40} y={1180} width={80} height={14} rx={6} fill="#C9D3DE" /><rect x={(x as number) - 34} y={1194} width={68} height={140} rx={10} fill={col as string} /></g>)}
        <Cast who={REG} pose={act(f, [[showers, 'idle', 'smiling'], [showers + 14, 'thumbsUp', 'smiling']])} at={HERO(560)} f={f} seed={3} />
        <Pill f={f} at={showers} text="THE SHOWERS" />
        <Grade id="g2w" tint="#9AE8FF" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'space') {
    // # the space: the regular on a big mat doing push-ups and stretches, taking room — camera pulls back
    const z = lerp(1.15, 0.92, easeInOut(span(f, space, space + 50)))
    return <g><Shot cam={{ x: 540, y: 1100, z }}><GymSet id="g2p" f={f} at={space} members={[{ who: 'guest2', on: 'tread', x: 150, seed: 7 }, { who: 'investorF', on: 'lift', x: 950, seed: 6 }]} banner="STRETCH ZONE" />
      <rect x={220} y={1480} width={640} height={110} rx={20} fill="#7A4AD8" /><rect x={240} y={1496} width={600} height={78} rx={16} fill="#9A6AF0" />
      <Cast who={REG} pose={act(f, [[space, 'reachUp', 'smug', 'celebrate', 20]])} at={HERO(540, FLOOR + 10)} f={f} seed={3} /></Shot>
      <Pill f={f} at={space} text="THE SPACE" />
      <Grade id="g2p" tint="#FFC060" tintO={0.1} /></g>
  }
  // # 'split': two panels, the same moment: top — the regular in the gym, sweating; bottom — you on the sofa.
  // # both phones show the same −$15; at "none of it" your side's machines are all switched off (0 used)
  const PANEL = 900
  const top = act(f, [[same - 6, 'runA', 'smug', 'runB', 8]])
  const you = act(f, [[same - 6, LOUNGE], [none, { ...SIT, expression: 'neutral' }]])
  const atY = sofaAt(380, 0.95)
  return (
    <g>
      <svg x={0} y={0} width={SW} height={PANEL} viewBox={`0 0 ${SW} ${PANEL}`}><g transform={`translate(0 ${-(1960 - PANEL) + 300}) scale(1)`}>
        <GymSet id="g2t" f={f} at={same} members={[{ who: 'investorF', on: 'lift', x: 900, seed: 6 }]} banner="" />
        <Treadmill x={420} /><Cast who={REG} pose={top} at={HERO(400, FLOOR - DECK)} f={f} seed={3} shadow={false} /></g></svg>
      <svg x={0} y={PANEL + 20} width={SW} height={SH - PANEL - 20} viewBox={`0 0 ${SW} ${SH - PANEL - 20}`}><g transform={`translate(0 ${-(FLOOR + 60) + (SH - PANEL - 20) - 120})`}>
        <Living id="g2b" f={f} at={same} />
        <Sofa x={380} at={atY} w={640} /><Cast who="hero" pose={you} at={atY} f={f} shadow={false} /><SnackTable x={780} /></g></svg>
      <rect x={0} y={PANEL} width={SW} height={20} fill="#FFFFFF" />
      {[[860, 260], [860, PANEL + 280]].map(([x, y], k) => <g key={k} opacity={on(f, same + k * 6, 6)} transform={`translate(${x} ${y}) rotate(${k ? 4 : -4})`}>
        <rect x={-110} y={-170} width={220} height={340} rx={28} fill="#1E2230" /><rect x={-96} y={-150} width={192} height={300} rx={18} fill="#FFFFFF" />
        <rect x={-96} y={-150} width={192} height={60} rx={18} fill="#2B8FE0" /><text y={30} textAnchor="middle" fill="#E5484D" style={{ font: '800 56px "Inter"' }}>−$15</text></g>)}
      <Pill f={f} at={same} text="SAME $15" y={PANEL - 70} color="#FFFFFF" bg="#E5484D" until={none} />
      <Pill f={f} at={none} text="YOU USE NONE OF IT" y={PANEL - 70} color="#FFFFFF" bg="#E5484D" />
      <Grade id="g2sp" tint="#FFC060" tintO={0.08} />
    </g>
  )
}

// ============================================================ 6: months go by (s10–s11)
const G2Month: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), march = c('s10:march'), drawer = c('s10:drawer'), still = c('s10:still'), month = c('s10:month')
  const s10b = c('s10b'), mm = c('s10b:month'), telling = c('s10b:telling'), back = c('s10b:back'), s11 = c('s11'), counted = c('s11:counted'), walked = c('s11:walked')
  const shot = cut(f, [[s10, 'drawer'], [still - 4, 'bank'], [s10b, 'calendar'], [s11, 'office']])
  if (shot === 'drawer') {
    // # hands-only: by March your card goes into the kitchen drawer, and the drawer slides shut
    const t = easeInOut(span(f, drawer - 10, drawer + 12)), shut = easeInOut(span(f, drawer + 10, drawer + 26))
    return (
      <g>
        <Wall id="g2x" top="#FFD9A0" bottom="#FFF1D6" stripe="#FFFFFF" /><Paper c="#C98A4A" kind="dot" o={0.2} />
        {Array.from({ length: 5 }, (_, r2) => Array.from({ length: 10 }, (_, k) => <rect key={`${r2}-${k}`} x={k * 110 + (r2 % 2) * 55 - 20} y={460 + r2 * 88} width={102} height={80} rx={6} fill="#FFFFFF" stroke="#E2D3BC" strokeWidth={4} />))}
        {[[160, 0], [300, 1], [820, 2], [940, 0]].map(([x, k]) => <g key={x}><rect x={x - 36} y={800} width={72} height={100} rx={12} fill={['#FF7A59', '#18A999', '#FFC93C'][k]} /><rect x={x - 26} y={780} width={52} height={24} rx={6} fill="#3A2416" /></g>)}
        <Planks y={1300} a="#C27A3E" b="#A8622E" /><rect x={60} y={900} width={960} height={40} fill="#E9B871" /><rect x={80} y={940} width={920} height={980} fill="#C27A3E" />
        <rect x={200} y={980 + (1 - shut) * 120} width={680} height={220} rx={12} fill="#A8622E" />
        <rect x={480} y={1060 + (1 - shut) * 120} width={120} height={20} rx={10} fill="#E9B871" />
        <g opacity={1 - shut}><Card x={lerp(540, 520, t)} y={lerp(700, 1050, t)} r={-10 + t * 30} s={1.4} /></g>
        <BigHand x={lerp(600, 580, t)} y={lerp(720, 1000, t)} rot={180} s={1} grip />
        <Pill f={f} at={march} text="MARCH" />
        <Grade id="g2x" tint="#FFB070" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'bank') {
    // # hands-only: your banking app — the same $15 still flies out to the gym, every month
    const outs = [still, still + 20, month]
    return (
      <g>
        <Soft id="g2k-bg" blur={14}><Living id="g2k-h" f={f} at={s10} /></Soft>
        <rect width={SW} height={SH} fill="#FFE3B8" opacity={0.25} />
        <g transform="translate(420 1000) rotate(-4)"><rect x={-190} y={-340} width={380} height={680} rx={44} fill="#1E2230" /><rect x={-170} y={-310} width={340} height={620} rx={30} fill="#FFFFFF" />
          <rect x={-170} y={-310} width={340} height={110} rx={30} fill="#2B8FE0" />
          {['JAN', 'FEB', 'MAR'].map((m, k) => <g key={m} transform={`translate(0 ${-150 + k * 120})`}><rect x={-140} y={-44} width={280} height={88} rx={14} fill="#EEF3F7" />
            <text x={-120} y={12} fill="#2A1A10" style={{ font: '800 34px "Inter"' }}>{m}</text><text x={120} y={12} textAnchor="end" fill="#E5484D" style={{ font: '800 38px "Inter"' }}>−$15</text></g>)}</g>
        <BigHand x={380} y={1360} rot={10} s={1.1} grip />
        <g transform="translate(900 700)"><rect x={-110} y={-80} width={220} height={160} rx={10} fill="#FF7A59" /><path d="M-130 -80 L0 -160 L130 -80 Z" fill="#18A999" /><rect x={-30} y={20} width={60} height={60} fill="#FFFFFF" /></g>
        {outs.map((d, k) => { const t = easeInOut(span(f, d, d + 24)); return f >= d && t < 1 ? <Money key={k} x={lerp(460, 880, t)} y={lerp(900, 720, t) - 140 * 4 * t * (1 - t)} s={0.8} r={t * 30} label="15" /> : null })}
        <Pill f={f} at={still} text="STILL $15 EVERY MONTH" color="#FFFFFF" bg="#E5484D" />
        <Grade id="g2k" tint="#FFB070" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'calendar') {
    // # month after month: the wall calendar flips — April, May, June, July — the gym bag gathers dust;
    // # you on the sofa, pointing at it: "next week, for sure"
    const MONTHS = ['APR', 'MAY', 'JUN', 'JUL', 'AUG']
    const flips = [s10b, mm, mm + 14, telling, back]
    const n = flips.filter((d) => f >= d).length
    const at = sofaAt(360, 1.15)
    return <g><Living id="g2cal" f={f} at={s10b} night={n >= 4} frames={false} />
      <g transform="translate(320 560)"><rect x={-150} y={-170} width={300} height={340} rx={14} fill="#FFFFFF" /><rect x={-150} y={-170} width={300} height={90} rx={14} fill="#E5484D" />
        <text y={-104} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 6 }}>{MONTHS[Math.max(0, n - 1)]}</text>
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-130 + (k % 4) * 66} y={-60 + Math.floor(k / 4) * 70} width={52} height={54} rx={6} fill="#EEF3F7" />)}
        {flips.map((d, k) => { const t = span(f, d, d + 10); return t > 0 && t < 1 ? <rect key={k} x={-150} y={-170} width={300} height={340 * (1 - t)} rx={14} fill="#FFF6E8" opacity={0.9} /> : null })}</g>
      <Sofa x={360} at={at} w={660} />
      <Cast who="hero" pose={act(f, [[s10b, LOUNGE], [telling, { ...SIT, expression: 'smiling', r: getPose('point').r }], [back, { ...SIT, expression: 'smiling', r: getPose('thumbsUp').r }]])} at={at} f={f} shadow={false} />
      {/* # dust on the gym bag grows month by month */}
      {Array.from({ length: n * 4 }, (_, k) => <circle key={k} cx={70 + ((k * 23) % 130)} cy={1480 + ((k * 17) % 30)} r={6} fill="#D8D0C0" opacity={0.8} />)}
      <Pill f={f} at={mm} text="MONTH AFTER MONTH" until={telling} />
      <Pill f={f} at={telling} text="“I'LL GO BACK…”" color="#FFFFFF" bg="#18A999" />
      <Grade id="g2cal" tint="#FFB070" tintO={0.1} /></g>
  }
  // # 'office': back in January — the owner upstairs, his plan on the wall: most sign-ups stop coming;
  // # below the window you walk in and sign up. He counted on it before you even walked in
  const pose = act(f, [[s11, 'armsCrossed', 'neutral'], [counted, 'point', 'smug'], [walked, 'leanBack', 'smug']])
  const cam = camAt(f, [[s11, 540, 960, 1], [counted, 600, 900, 1.12]], 30)
  return <g><Shot cam={cam}><Office id="g2of" f={f} at={s11} />
    {/* # through the window: tiny you walking to the desk */}
    <g transform="translate(0 0)"><Passers f={f} list={[{ who: 'hero', from: s11 - 6, x0: 120, x1: 640, dur: 70, y: 860, s: 0.4, seed: 1 }]} /></g>
    <g transform="translate(280 1000)"><rect x={-190} y={-150} width={380} height={290} rx={12} fill="#FFFFFF" />
      <text y={-96} textAnchor="middle" fill="#2A1A10" style={{ font: '800 30px "Inter"' }}>THE PLAN</text>
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-150 + k * 64} y={100 - (k < 1 ? 160 : 160 - k * 34)} width={44} height={k < 1 ? 160 : 160 - k * 34} rx={6} fill={k ? '#E5484D' : '#18A999'} opacity={on(f, counted + k * 3, 5)} />)}</g>
    <Cast who="owner" pose={pose} at={{ x: 720, y: 1460, scale: 1.2 }} f={f} flip seed={5} shadow={false} />
    <rect x={0} y={1200} width={SW} height={30} rx={8} fill="#C9884A" /><rect x={20} y={1230} width={1040} height={SH} fill="#9A5A2E" /></Shot>
    <Pill f={f} at={counted} text="THEY COUNTED ON IT" color="#FFFFFF" bg="#E5484D" />
    <Grade id="g2of" tint="#C08AFF" tintO={0.1} vig={0.55} /></g>
}

// ============================================================ 7: the secret + CTA (s12 → cta)
const G2End: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), secret = c('s12:secret'), s13 = c('s13'), shows = c('s13:shows'), s14 = c('s14'), made = c('s14:made')
  const cta = c('cta'), coffee = c('cta:coffee'), stamp = c('cta:stamp'), follow = c('cta:follow')
  const shot = cut(f, [[s12, 'street'], [cta, 'coffee'], [follow, 'loop']])
  if (shot === 'street') {
    // # dusk on one street: the gym with its big $15 sign on the left, your apartment block on the right.
    // # "here's the secret": the sign lights up; at "the person who shows up" its spotlight lands on the regular
    // # walking in; at "the one who doesn't" the camera pulls back and the spotlight swings across the street to
    // # YOUR big lit window — you lounging on the sofa. Street life throughout: walkers, a cyclist, lamps, trees.
    const WW = 2000
    const cam = camAt(f, [[s12, 540, 960, 1], [shows - 10, 600, 1000, 1.05], [s14 - 6, 1480, 960, 1]], 40)
    const swing = easeInOut(span(f, s14, made + 12))
    const beamX = lerp(560, 1500, swing)
    const at = { x: 1500, y: 1150, scale: 0.78 }
    const walkers: Passer[] = [
      { who: 'guest2', from: s12 - 40, x0: 2100, x1: -200, dur: 260, y: 1660, s: 0.9, seed: 4, cup: true },
      { who: 'roomie2', from: s12 + 10, x0: -200, x1: 2100, dur: 300, y: 1700, s: 0.95, seed: 7 },
      { who: 'buyer', from: s13 + 20, x0: 2100, x1: 900, dur: 200, y: 1680, s: 0.92, seed: 9 },
    ]
    return (
      <g>
        <Shot cam={cam} ww={WW}>
          <Street id="g2z" w={WW} dusk>
            <GymFront x={60} sign="$15 A MONTH" lit={0.5 + 0.5 * on(f, secret, 8)} />
            {/* # your apartment block across the street, with one big lit window: you on the sofa */}
            <rect x={1100} y={420} width={820} height={1140} fill="#FFC93C" />
            {Array.from({ length: 22 }, (_, r2) => <rect key={r2} x={1100} y={420 + r2 * 52} width={820} height={4} fill="#E0A82A" />)}
            {[[1160, 520], [1700, 520], [1160, 1300], [1700, 1300]].map(([x, y], k) => <rect key={k} x={x} y={y} width={170} height={190} rx={8} fill="#9AD8FF" stroke="#FFFFFF" strokeWidth={8} />)}
            <rect x={1270} y={780} width={460} height={420} rx={12} fill="#FFE07A" stroke="#FFFFFF" strokeWidth={12} />
            <rect x={1290} y={800} width={420} height={60} fill="#FF9A7A" opacity={0.6} />
            <g><rect x={1320} y={1040} width={360} height={150} rx={30} fill="#F2A93B" /><rect x={1330} y={990} width={340} height={90} rx={26} fill="#D98A22" />
              <Cast who="hero" pose={act(f, [[s12, LOUNGE], [made, { ...LOUNGE, expression: 'smug' }]])} at={at} f={f} shadow={false} /></g>
            <rect x={1440} y={1380} width={120} height={180} fill="#A8622E" /><circle cx={1540} cy={1470} r={8} fill="#FFE07A" />
            {/* # street lamps + trees */}
            {[1000, 1960].map((x) => <g key={x}><rect x={x - 8} y={1180} width={16} height={380} fill="#2F3A4A" /><circle cx={x} cy={1170} r={34} fill="#FFE07A" /><LightPool id={`g2z-l${x}`} x={x} y={1580} rx={140} ry={30} color="#FFE07A" o={0.5} /></g>)}
            <g transform="translate(1040 1560)"><rect x={-14} y={-260} width={28} height={260} fill="#7A4A22" /><circle cx={0} cy={-320} r={100} fill="#3FA06A" /><circle cx={-60} cy={-260} r={66} fill="#4FB87A" /></g>
          </Street>
          {/* # the regular walks in under the sign, gym bag on his shoulder */}
          {(() => { const w = walking(f, s13 - 10, s13 + 50, -150, 520, 'smiling'); return f >= s13 - 10 && f < s14 + 30 ? <g opacity={1 - on(f, s14 + 10, 16)}>
            <Cast who={REG} pose={w.pose ?? act(f, [[s13 + 50, 'thumbsUp', 'smiling']])} at={{ x: w.x, y: 1600, scale: 1.05 }} f={f} seed={3} />
            <rect x={w.x - 120} y={1360} width={110} height={70} rx={20} fill="#18A999" /></g> : null })()}
          <Passers f={f} list={walkers} />
          {/* # the spotlight from the sign */}
          <g opacity={on(f, shows - 6, 10)}><path d={`M560 690 L${beamX - 210} ${swing > 0.6 ? 1180 : 1640} L${beamX + 210} ${swing > 0.6 ? 1180 : 1640} Z`} fill="#FFF4C0" opacity={0.3} /><ellipse cx={beamX} cy={swing > 0.6 ? 1000 : 1640} rx={swing > 0.6 ? 260 : 200} ry={swing > 0.6 ? 220 : 40} fill="#FFF4C0" opacity={0.35} /></g>
        </Shot>
        <Pill f={f} at={secret} text="HERE'S THE SECRET" until={shows} />
        <Pill f={f} at={shows} text="NOT FOR WHO SHOWS UP" until={s14} size={46} />
        <Pill f={f} at={made} text="IT'S MADE FOR YOU" color="#7A4A1E" bg="#F2C14E" />
        <Grade id="g2z" tint="#FF9A4A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'coffee') {
    // # next time: a coffee shop counter — a barista slides over a free stamp card and it gets stamped
    const t = easeInOut(span(f, stamp - 10, stamp + 6))
    return (
      <g>
        <Wall id="g2q" top="#8A5A3A" bottom="#E9B871" stripe="#FFFFFF" /><Paper c="#FFE7B0" kind="leaf" o={0.2} />
        {[220, 860].map((x) => <Pendant key={x} id="g2q" x={x} y={300} to={1220} spread={420} color="#FFD27A" />)}
        <Cast who="owner" pose={act(f, [[cta, 'present', 'smiling'], [stamp, 'thumbsUp', 'smiling']])} at={{ x: 820, y: 1300, scale: 1.0 }} f={f} flip seed={4} shadow={false} />
        <rect x={0} y={1200} width={SW} height={40} fill="#E9B871" /><rect x={0} y={1240} width={SW} height={SH} fill="#7A3A22" />
        <g opacity={on(f, coffee, 8)}><Cup x={240} y={1200} s={1.4} kind="coffee" /></g><Steam f={f} at={coffee} x={240} y={1080} />
        <g transform="translate(600 1120) rotate(-4)"><rect x={-240} y={-130} width={480} height={260} rx={20} fill="#FFF6E8" stroke="#C98A4A" strokeWidth={6} />
          {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={-180 + (k % 5) * 90} cy={-40 + Math.floor(k / 5) * 90} r={30} fill={k < 3 || (k === 3 && f >= stamp) ? '#C98A4A' : 'none'} stroke="#C98A4A" strokeWidth={5} />)}</g>
        <BigHand x={lerp(700, 690, t)} y={lerp(700, 960, t)} rot={180} s={1} grip />
        <Pill f={f} at={cta} text="NEXT: THE FREE STAMP CARD" />
        <Grade id="g2q" tint="#FFB070" tintO={0.12} />
      </g>
    )
  }
  // # 'loop': back to January at the front desk — the first frame again
  return <g><FrontDesk id="g2l2" f={f} at={follow} /><Cast who="hero" pose={act(f, [[follow, 'idle', 'smiling']])} at={HERO(60)} f={f} />
    <Soft id="g2l2-fg" blur={12}><Palm x={-30} y={1990} s={1.6} /></Soft><Grade id="g2l2" tint="#FFC060" tintO={0.1} /></g>
}

export const STORYGYM2 = [
  makePiece('g2-hook', 'Gym v2 hook: January at a sunny gym front desk, you walk in and sign up for $15 a month (WHAT A DEAL!), you picture the new you running at sunrise in a dreamy cloud frame, the clerk just smiles and leans back smugly (HE KNOWS SOMETHING), then the gym floor stands empty at night while coins drop into the till for every skipped workout', {
    canvas: 'tall', mood: 'light', Component: G2Hook,
    beats: [...beat('s1', ['', 'join', '15']), ...beat('s2', ['']), ...beat('s2b', ['', 'new', 'morning']), ...beat('s2c', ['', 'smiles']), ...beat('s3', ['', 'knows', 'money', 'skip'])],
    scenes: [
      { at: 's1', name: 'gym front desk', drawn: ['teal front desk', 'NEW YEAR banner', 'glass doors onto members running', 'pendant lamps', 'clerk'] },
      { at: 's2b', name: 'sunrise dream run', drawn: ['treadmills', 'sun rays', 'cloud frame', 'lifter', '6 AM CLUB banner'] },
      { at: 's3:money', name: 'gym floor at night', drawn: ['empty treadmills', 'till with a counter', 'falling coins', 'CLOSED banner'] },
    ],
    sfx: [['s1:join', 'click', 0.3], ['s1:15', 'ding', 0.3], ['s2', 'pop', 0.25], ['s2b:new', 'chime', 0.25], ['s2c:smiles', 'chime', 0.3], ['s3:money', 'coin', 0.3], ['s3:skip', 'coin', 0.3]] }),
  makePiece('g2-cost', "Gym v2 cost: a long gym floor, the camera slides along row after row of treadmills and racks while you hold up one small $15 bill (THINK ABOUT IT), then every machine fills with a member at once and you're shocked (IF EVERYONE CAME…)", {
    canvas: 'tall', mood: 'light', Component: G2Cost,
    beats: beat('s4', ['', 'think', '15', 'machines', 'everyone']),
    scenes: [{ at: 's4', name: 'long gym floor', drawn: ['row of treadmills', 'weight racks', 'mirrors and windows', 'you with a $15 bill', 'banner'] }],
    sfx: [['s4:15', 'ding', 0.25], ['s4:machines', 'whoosh', 0.25], ['s4:everyone', 'impact', 0.3]] }),
  makePiece('g2-crowd', 'Gym v2 crowd: the floor at capacity with a door counter reaching 300 (FITS ≈300), a pull-back on the members queue round the block (≈6,500 MEMBERS), the door slams FULL with the crowd and you stuck outside while the sum builds 6,500 − 300 = 6,200 OUTSIDE, then a night apartment block where almost every window shows a member on the sofa (MOST NEVER COME)', {
    canvas: 'tall', mood: 'light', Component: G2Crowd,
    beats: [...beat('s5', ['', '300', '6500']), ...beat('s5b', ['', 'same', '6200', 'outside']), ...beat('s6', ['', 'never'])],
    scenes: [
      { at: 's5', name: 'gym at capacity', drawn: ['treadmills with runners', 'members walking', 'door counter', 'mirrors'] },
      { at: 's5:6500', name: 'queue round the block', drawn: ['gym building', 'sky and clouds', 'long queue', 'street', 'trees'] },
      { at: 's5b', name: 'FULL door', drawn: ['gym front with FULL sign', 'crowd on the street', 'you', 'the sum'] },
      { at: 's6', name: 'apartment windows at night', drawn: ['apartment block', 'windows with members on sofas', 'moon and stars', 'street'] },
    ],
    sfx: [['s5:300', 'ding', 0.25], ['s5:6500', 'whoosh', 0.3], ['s5b:same', 'impact', 0.3], ['s5b:6200', 'ding', 0.3], ['s6:never', 'softpop', 0.25]] }),
  makePiece('g2-want', "Gym v2 who it wants: at dawn the gym regular lifts hard while the manager shakes his head (NOT HIM), you sign up at the desk and celebrate in confetti (FEELS GREAT), then you on the sofa at home, whole body, legs to the floor, a gold BEST CUSTOMER ribbon pins on", {
    canvas: 'tall', mood: 'light', Component: G2Want,
    beats: [...beat('s7', ['', 'want', 'trains']), ...beat('s8', ['', 'signs', 'great', 'home']), ...beat('s9', ['', 'never', 'best'])],
    scenes: [
      { at: 's7', name: 'gym at dawn', drawn: ['regular lifting', 'manager shaking his head', 'weight rack', 'treadmill runner'] },
      { at: 's8:signs', name: 'sign-up confetti', drawn: ['front desk', 'confetti', 'clapping clerk', 'you celebrating'] },
      { at: 's8:home', name: 'living room sofa', drawn: ['blue sofa', 'window with the city', 'plant and lamp', 'gym bag by the door', 'snack table'] },
    ],
    sfx: [['s7:trains', 'thud', 0.25], ['s8:great', 'chime', 0.3], ['s8:home', 'softpop', 0.25], ['s9:best', 'pop', 0.3]] }),
  makePiece('g2-same', 'Gym v2 same price: the regular uses the machines (treadmill counter ticking), the showers (steamy locker room, towel) and the space (stretching on a big mat), then a split screen — the regular running on top, you on the sofa below — both phones show the same −$15 (YOU USE NONE OF IT)', {
    canvas: 'tall', mood: 'light', Component: G2Same,
    beats: beat('s9b', ['', 'machines', 'showers', 'space', 'same', 'none']),
    scenes: [
      { at: 's9b', name: 'treadmill every day', drawn: ['regular running', 'distance screen', 'lifter', 'mirrors'] },
      { at: 's9b:showers', name: 'locker room', drawn: ['tiled walls', 'shower stalls with steam', 'towels', 'regular with towel'] },
      { at: 's9b:space', name: 'stretch mat', drawn: ['big purple mat', 'regular stretching', 'treadmill', 'lifter'] },
      { at: 's9b:same', name: 'split screen', drawn: ['gym panel', 'living room panel', 'two phones with −$15', 'sofa'] },
    ],
    sfx: [['s9b:machines', 'whoosh', 0.25], ['s9b:showers', 'swish', 0.25], ['s9b:space', 'whoosh', 0.25], ['s9b:same', 'ding', 0.3], ['s9b:none', 'thud', 0.3]] }),
  makePiece('g2-month', "Gym v2 months: hands drop your card in the kitchen drawer by March, the banking app shows the same $15 leaving every month, the wall calendar flips April to August while the gym bag gathers dust and you on the sofa promise to go back, then in January the owner upstairs points at his plan as tiny you walk in below (THEY COUNTED ON IT)", {
    canvas: 'tall', mood: 'light', Component: G2Month,
    beats: [...beat('s10', ['', 'march', 'drawer', 'still', 'month']), ...beat('s10b', ['', 'month', 'telling', 'back']), ...beat('s11', ['', 'counted', 'walked'])],
    scenes: [
      { at: 's10', name: 'kitchen drawer', drawn: ['kitchen tiles', 'jars', 'drawer sliding shut', 'membership card', 'your hand'] },
      { at: 's10:still', name: 'banking app', drawn: ['phone with three −$15 rows', 'your hand', 'little gym building', 'flying bills'] },
      { at: 's10b', name: 'calendar flipping', drawn: ['wall calendar', 'sofa', 'dusty gym bag', 'window', 'plant'] },
      { at: 's11', name: "owner's office", drawn: ['window onto the gym floor', 'plan chart', 'owner pointing', 'desk'] },
    ],
    sfx: [['s10:drawer', 'thud', 0.3], ['s10:still', 'swish', 0.25], ['s10:month', 'swish', 0.25], ['s10b:month', 'flutter', 0.25], ['s10b:back', 'softpop', 0.25], ['s11:counted', 'chime', 0.3]] }),
  makePiece('g2-end', "Gym v2 ending: dusk on one street — the gym's big $15 A MONTH sign lights up (HERE'S THE SECRET), its spotlight lands on the regular walking in, then swings across the street to your window where you lounge on the sofa (IT'S MADE FOR YOU), then a coffee shop stamp card gets stamped (next video) and back to the January front desk", {
    canvas: 'tall', mood: 'light', Component: G2End,
    beats: [...beat('s12', ['', 'secret']), ...beat('s13', ['', 'shows']), ...beat('s14', ['', 'made']), ...beat('cta', ['', 'coffee', 'stamp', 'follow'])],
    scenes: [
      { at: 's12', name: 'street at dusk', drawn: ['gym front with $15 sign', 'apartment block', 'your lit window with sofa', 'spotlight', 'dusk sky'] },
      { at: 'cta', name: 'coffee shop', drawn: ['coffee cup with steam', 'stamp card', 'barista', 'pendant lamps'] },
    ],
    sfx: [['s12:secret', 'riser', 0.35], ['s13:shows', 'whoosh', 0.25], ['s14:made', 'chime', 0.35], ['cta:stamp', 'thump', 0.35], ['cta:follow', 'whoosh', 0.3]] }),
]
