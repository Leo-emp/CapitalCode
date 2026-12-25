// ============================================================
// STORY SHORT — "Why the Rich Get Richer" (2026-11-20, job 20261120-2212,
// owner-approved script, Andrew normal pace). Style: FABLE (owner's 4
// styles) — our own world: two friends, two snowballs, one mountain.
// Never the chicken reference: own figures, own setting, own idea
// (compounding of owned assets). Art direction: simple symbolic figures
// (cream heads, knitted beanies + scarves: Mia = coral, Leo = teal) in a
// rich, clean winter world — layered peaks, pines, sunrise gold, lavender
// dusk, a moonlit night. Lively, never messy; backgrounds stay still;
// snow only falls on its own cue (s18).
// Sourced: Fed Distributional Financial Accounts 2026 Q2 — top 1% hold
// 50.9% of US corporate equities + mutual fund shares, bottom 50% 0.6%.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { camAt, cut, Grade, LightPool, Pill as KPill, Rays, Shot, Soft, SW, SH, Tag } from '../story/kit'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const Pill: React.FC<React.ComponentProps<typeof KPill>> = (p) => <KPill y={160} {...p} />

export const RICH_C = {
  mia: '#F0644A', miaD: '#C8452E', leo: '#2BA3A8', leoD: '#1C7B80', skin: '#F7E6D2', ink: '#2A2440',
  snow: '#FFFFFF', snowS: '#D6E4F5', snowD: '#AFC4E2', pine: '#2E6E5A', pineD: '#1F5446', gold: '#F6C35B', night: '#1E2350',
}
const C = RICH_C

// ============================================================ figures
export type Arms = 'stand' | 'hold' | 'hug' | 'cheer' | 'point' | 'work' | 'shrug' | 'relax' | 'offer'
export type Face = 'happy' | 'calm' | 'sad' | 'worried' | 'smug' | 'sleep' | 'surprised'
export const KID_HANDS: Record<Arms, [[number, number], [number, number]]> = {
  stand: [[-64, -150], [64, -150]], hold: [[-34, -205], [34, -205]], hug: [[22, -218], [-22, -218]], cheer: [[-96, -370], [96, -370]],
  point: [[-60, -150], [140, -268]], work: [[-40, -128], [40, -128]], shrug: [[-110, -262], [110, -262]], relax: [[-30, -330], [30, -330]], offer: [[-60, -150], [120, -210]],
}
// # a fable figure: feet at (x, y); s = scale (1 ≈ 380 px tall); c = scarf/beanie colour
export const Kid: React.FC<{ x: number; y: number; s?: number; c: string; cd: string; arms?: Arms; face?: Face; flip?: boolean; sweat?: boolean; bob?: number }> = ({ x, y, s = 1, c, cd, arms = 'stand', face = 'calm', flip, sweat, bob = 0 }) => {
  const [l, r] = KID_HANDS[arms]
  const arm = (sx: number, [hx, hy]: [number, number]) => `M${sx} -238 Q${(sx + hx) / 2 + (sx < 0 ? -26 : 26)} ${(-238 + hy) / 2 + 10} ${hx} ${hy}`
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={6} rx={84} ry={16} fill="#2A3A6A" opacity={0.18} />
      {/* # boots + legs */}
      <path d="M-26 -4 L-30 -112 M26 -4 L30 -112" stroke={C.ink} strokeWidth={20} strokeLinecap="round" />
      <ellipse cx={-34} cy={-4} rx={26} ry={13} fill="#3A2A2A" /><ellipse cx={34} cy={-4} rx={26} ry={13} fill="#3A2A2A" />
      {/* # puffy coat */}
      <path d="M-58 -112 Q-66 -250 -40 -262 L40 -262 Q66 -250 58 -112 Q0 -96 -58 -112 Z" fill="#F4EFE6" />
      <path d="M-58 -112 Q0 -96 58 -112 L56 -128 Q0 -114 -56 -128 Z" fill="#E2DACB" />
      {[-200, -160].map((yy) => <path key={yy} d={`M-56 ${yy} Q0 ${yy + 12} 56 ${yy}`} stroke="#E2DACB" strokeWidth={5} fill="none" />)}
      {/* # arms + mittens */}
      <path d={arm(-44, l)} stroke="#F4EFE6" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={arm(44, r)} stroke="#F4EFE6" strokeWidth={22} fill="none" strokeLinecap="round" />
      <circle cx={l[0]} cy={l[1]} r={17} fill={c} /><circle cx={r[0]} cy={r[1]} r={17} fill={c} />
      {/* # scarf */}
      <path d="M-46 -262 Q0 -246 46 -262 L44 -284 Q0 -270 -44 -284 Z" fill={c} />
      <path d="M22 -270 L40 -196 L18 -192 L8 -262 Z" fill={cd} />
      {/* # head + beanie with a pompom */}
      <circle cx={0} cy={-336} r={60} fill={C.skin} />
      <path d="M-62 -344 Q-60 -412 0 -414 Q60 -412 62 -344 Z" fill={c} /><rect x={-64} y={-356} width={128} height={20} rx={10} fill={cd} />
      <circle cx={0} cy={-420} r={17} fill="#FFFFFF" />
      <circle cx={-34} cy={-318} r={10} fill="#F4A3A0" opacity={0.6} /><circle cx={34} cy={-318} r={10} fill="#F4A3A0" opacity={0.6} />
      {/* # faces */}
      {face === 'sleep' ? <><path d="M-30 -332 q10 8 20 0 M10 -332 q10 8 20 0" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" /></>
        : <><ellipse cx={-20} cy={-334} rx={6} ry={face === 'surprised' ? 9 : 7} fill={C.ink} /><ellipse cx={20} cy={-334} rx={6} ry={face === 'surprised' ? 9 : 7} fill={C.ink} /></>}
      {face === 'happy' && <path d="M-18 -312 Q0 -294 18 -312" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {face === 'smug' && <path d="M-14 -310 Q4 -300 18 -314" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {face === 'calm' && <path d="M-12 -308 L12 -308" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />}
      {face === 'sad' && <path d="M-16 -300 Q0 -314 16 -300" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {face === 'worried' && <><path d="M-16 -302 Q0 -312 16 -302" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-30 -352 l16 -6 M30 -352 l-16 -6" stroke={C.ink} strokeWidth={4} strokeLinecap="round" /></>}
      {face === 'surprised' && <ellipse cx={0} cy={-306} rx={9} ry={11} fill={C.ink} />}
      {face === 'sleep' && <path d="M-8 -306 Q0 -300 8 -306" stroke={C.ink} strokeWidth={4} fill="none" />}
      {sweat && <path d="M62 -372 q-12 22 0 30 q12 -8 0 -30" fill="#9AD8FF" />}
    </g>
  )
}
const mia = (p: Omit<React.ComponentProps<typeof Kid>, 'c' | 'cd'>) => <Kid c={C.mia} cd={C.miaD} {...p} />
const leo = (p: Omit<React.ComponentProps<typeof Kid>, 'c' | 'cd'>) => <Kid c={C.leo} cd={C.leoD} {...p} />

// # a snowball: soft shading, a highlight, and seams that turn with the distance it has rolled (spin = degrees)
let ballId = 0
export const Ball: React.FC<{ x: number; y: number; r: number; spin?: number; melt?: number; inside?: React.ReactNode }> = ({ x, y, r, spin = 0, melt = 0, inside }) => {
  const id = `sb${ballId++ % 64}-${Math.round(r)}`
  return (
    <g>
      <defs><radialGradient id={id} cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor={C.snowS} /><stop offset="1" stopColor={C.snowD} /></radialGradient></defs>
      <ellipse cx={x + r * 0.15} cy={y + r * 0.96} rx={r * 0.95} ry={r * 0.2} fill="#2A3A6A" opacity={0.16} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
      <g transform={`rotate(${spin} ${x} ${y})`} opacity={0.5}>
        <path d={`M${x - r * 0.8} ${y - r * 0.2} Q${x} ${y + r * 0.25} ${x + r * 0.8} ${y - r * 0.2}`} stroke={C.snowD} strokeWidth={Math.max(2, r * 0.04)} fill="none" />
        <path d={`M${x - r * 0.5} ${y + r * 0.55} Q${x + r * 0.1} ${y + r * 0.35} ${x + r * 0.55} ${y + r * 0.6}`} stroke={C.snowD} strokeWidth={Math.max(2, r * 0.035)} fill="none" />
      </g>
      {inside}
      <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.22} ry={r * 0.13} fill="#FFFFFF" opacity={0.9} transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} />
      {melt > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${x - r * 0.4 + k * r * 0.4} ${y + r * 0.9} q-6 ${14 * melt} 0 ${20 * melt} q6 -6 0 -${20 * melt}`} fill="#9AD8FF" opacity={0.85 * melt} />)}
    </g>
  )
}

// ============================================================ settings
const Pine: React.FC<{ x: number; y: number; s?: number; d?: boolean }> = ({ x, y, s = 1, d }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-40} width={20} height={40} fill="#5A3A2A" />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-90 + k * 18} ${-40 - k * 70} L0 ${-160 - k * 70} L${90 - k * 18} ${-40 - k * 70} Z`} fill={d ? C.pineD : C.pine} />)}
    {[0, 1, 2].map((k) => <path key={k} d={`M${-60 + k * 14} ${-60 - k * 70} Q0 ${-80 - k * 70} ${60 - k * 14} ${-60 - k * 70} L${40 - k * 10} ${-74 - k * 70} Q0 ${-92 - k * 70} ${-40 + k * 10} ${-74 - k * 70} Z`} fill="#FFFFFF" opacity={0.85} />)}
  </g>
)
type Sky = 'sunrise' | 'day' | 'dusk' | 'night'
const SKY: Record<Sky, [string, string, string]> = {
  sunrise: ['#7A8CD8', '#F4A6A0', '#FFD9A0'], day: ['#6CB8F0', '#A8D8F8', '#E6F4FF'], dusk: ['#5A4A9A', '#C87AA8', '#FFB08A'], night: ['#141A44', '#2A3270', '#4A4A90'],
}
// # the mountain world: layered peaks with snow caps, pines, a snowfield; `ground` = y of the near snow line
const Peaks: React.FC<{ id: string; sky: Sky; ground?: number; w?: number; sun?: boolean }> = ({ id, sky, ground = 1300, w = SW, sun = true }) => {
  const [a, b, c] = SKY[sky]
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
        <linearGradient id={`${id}-sn`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor={sky === 'night' ? '#8A9AD0' : '#DCE8F8'} /></linearGradient>
      </defs>
      <rect width={w} height={SH} fill={`url(#${id}-sky)`} />
      {sky === 'night' && Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(k * 211) % w} cy={(k * 137) % 700 + 40} r={k % 5 === 0 ? 3.5 : 2} fill="#FFFFFF" opacity={0.4 + (k % 4) * 0.15} />)}
      {sun && sky !== 'night' && <><circle cx={w * 0.72} cy={sky === 'sunrise' ? 820 : sky === 'dusk' ? 860 : 330} r={110} fill={sky === 'day' ? '#FFF6C8' : '#FFE0A0'} opacity={0.95} />
        <Soft id={`${id}-glow`} blur={40} o={0.5}><circle cx={w * 0.72} cy={sky === 'sunrise' ? 820 : sky === 'dusk' ? 860 : 330} r={200} fill="#FFF1C8" /></Soft></>}
      {sky === 'night' && <><circle cx={w * 0.76} cy={300} r={80} fill="#F4F0DC" /><circle cx={w * 0.76 + 26} cy={286} r={70} fill={a} opacity={0.0} /></>}
      {/* # far peaks (lavender), mid peaks (blue) with snow caps */}
      <path d={`M0 ${ground - 380} L${w * 0.18} ${ground - 640} L${w * 0.34} ${ground - 460} L${w * 0.52} ${ground - 720} L${w * 0.7} ${ground - 480} L${w * 0.86} ${ground - 620} L${w} ${ground - 420} L${w} ${ground} L0 ${ground} Z`} fill={sky === 'night' ? '#3A3E80' : '#B8B4E0'} opacity={0.85} />
      {[[0.18, 640], [0.52, 720], [0.86, 620]].map(([px, h], k) => <path key={k} d={`M${w * px - 70} ${ground - h + 90} L${w * px} ${ground - h} L${w * px + 70} ${ground - h + 90} Q${w * px} ${ground - h + 70} ${w * px - 70} ${ground - h + 90} Z`} fill="#FFFFFF" opacity={0.9} />)}
      <path d={`M0 ${ground - 200} L${w * 0.25} ${ground - 420} L${w * 0.45} ${ground - 250} L${w * 0.62} ${ground - 400} L${w * 0.82} ${ground - 220} L${w} ${ground - 330} L${w} ${ground} L0 ${ground} Z`} fill={sky === 'night' ? '#2C3470' : '#8FA8D8'} />
      {[[0.25, 420], [0.62, 400]].map(([px, h], k) => <path key={k} d={`M${w * px - 60} ${ground - h + 80} L${w * px} ${ground - h} L${w * px + 60} ${ground - h + 80} Q${w * px} ${ground - h + 60} ${w * px - 60} ${ground - h + 80} Z`} fill="#FFFFFF" opacity={0.95} />)}
      {/* # pine line */}
      {Array.from({ length: Math.ceil(w / 120) }, (_, k) => <Pine key={k} x={k * 120 + 40} y={ground - 40 + (k % 3) * 14} s={0.45 + (k % 3) * 0.08} d={k % 2 === 0} />)}
      <rect y={ground - 30} width={w} height={SH - ground + 30} fill={`url(#${id}-sn)`} />
      {/* # soft snow drifts + a few still sparkles */}
      {Array.from({ length: Math.ceil(w / 300) }, (_, k) => <ellipse key={k} cx={k * 300 + 120} cy={ground + 160 + (k % 2) * 120} rx={220} ry={34} fill={C.snowS} opacity={0.5} />)}
      {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${(k * 173) % w} ${ground + 80 + (k * 97) % 480} l0 -10 M${(k * 173) % w - 5} ${ground + 75 + (k * 97) % 480} l10 0`} stroke="#FFFFFF" strokeWidth={3} opacity={0.8} />)}
      {/* # snow shading bands, rocks poking through and a trail of footprints, so the snowfield is never a flat white */}
      {[0, 1, 2, 3].map((k) => <path key={`b${k}`} d={`M0 ${ground + 120 + k * 150} Q${w * 0.3} ${ground + 80 + k * 150} ${w * 0.55} ${ground + 130 + k * 150} T${w} ${ground + 110 + k * 150}`} stroke={C.snowS} strokeWidth={18} fill="none" opacity={0.55} />)}
      {[[0.08, 260], [0.9, 420], [0.5, 560], [0.22, 640]].map(([px, dy], k) => <g key={`r${k}`}><ellipse cx={w * px} cy={ground + dy} rx={44} ry={22} fill="#8A8FA8" /><ellipse cx={w * px - 6} cy={ground + dy - 12} rx={30} ry={10} fill="#FFFFFF" /></g>)}
      {Array.from({ length: 9 }, (_, k) => <ellipse key={`f${k}`} cx={w * 0.12 + k * 46 + (k % 2) * 14} cy={ground + 700 - k * 30} rx={9} ry={5} fill={C.snowD} opacity={0.6} />)}
    </g>
  )
}
const Cabin: React.FC<{ x: number; y: number; s?: number; lit?: boolean; bed?: boolean }> = ({ x, y, s = 1, lit, bed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-220} width={340} height={220} fill="#8A5A3A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-170} y={-220 + k * 37} width={340} height={4} fill="#6A4028" />)}
    <path d="M-210 -210 L0 -360 L210 -210 Z" fill="#5A3A2A" /><path d="M-220 -200 L0 -372 L220 -200 L200 -190 L0 -340 L-200 -190 Z" fill="#FFFFFF" />
    <rect x={90} y={-330} width={40} height={80} fill="#6A4028" /><rect x={84} y={-340} width={52} height={16} fill="#FFFFFF" />
    <rect x={-130} y={-170} width={130} height={110} rx={6} fill={lit ? '#FFD27A' : '#BFD8F0'} stroke="#5A3A2A" strokeWidth={8} />
    {bed && <g><rect x={-118} y={-110} width={106} height={40} rx={8} fill="#F4EFE6" /><circle cx={-96} cy={-112} r={14} fill={C.skin} /><path d="M-110 -122 Q-96 -136 -82 -122 Z" fill={C.mia} /><rect x={-86} y={-112} width={74} height={30} rx={8} fill={C.mia} opacity={0.8} /></g>}
    <path d="M-65 -170 L-65 -60 M-130 -115 L0 -115" stroke="#5A3A2A" strokeWidth={6} />
    <rect x={40} y={-150} width={80} height={150} rx={6} fill="#5A3A2A" /><circle cx={104} cy={-76} r={6} fill={C.gold} />
    {lit && <LightPool id={`cab${x}`} x={-65} y={20} rx={160} ry={40} color="#FFD27A" o={0.4} />}
  </g>
)

// ============================================================ 1: hook (s1–s2)
const RfHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), rich = c('s1:rich'), richer = c('s1:richer'), everyone = c('s1:everyone'), stuck = c('s1:stuck'), s2 = c('s2'), two = c('s2:two'), snowballs = c('s2:snowballs'), explain = c('s2:explain')
  const shot = cut(f, [[s1, 'town'], [s2, 'two']])
  if (shot === 'town') {
    // # a snowy town at dusk: one golden tower shoots up floor by floor ("richer"), the little houses below stay put ("stuck")
    const floors = Math.round(lerp(4, 16, easeOut(span(f, rich, richer + 20))))
    return (
      <g>
        <Peaks id="rh" sky="dusk" ground={1420} />
        {[[90, 1], [250, 0.9], [760, 0.95], [930, 1.05]].map(([x, s], k) => <g key={k} transform={`translate(${x} 1440) scale(${s})`}>
          <rect x={-80} y={-150} width={160} height={150} fill={['#8A5A3A', '#9A6A48', '#7A4A30', '#A07050'][k]} /><path d="M-100 -140 L0 -230 L100 -140 Z" fill="#FFFFFF" />
          <rect x={-40} y={-110} width={50} height={50} fill="#FFD27A" opacity={0.85} /><rect x={20} y={-80} width={36} height={80} fill="#5A3A2A" />
          {f >= stuck && <ellipse cx={0} cy={-6} rx={110} ry={30} fill="#FFFFFF" opacity={on(f, stuck, 12)} />}</g>)}
        {/* # the golden tower */}
        <g transform="translate(520 1440)">
          {Array.from({ length: floors }, (_, k) => <g key={k} opacity={on(f, rich + k * 3, 6)}><rect x={-110} y={-90 - k * 70} width={220} height={66} fill={k % 2 ? '#E8B04A' : '#F2C35B'} />
            {[-70, -20, 30, 80].map((wx) => <rect key={wx} x={wx - 16} y={-80 - k * 70} width={30} height={40} rx={4} fill="#FFF3C8" opacity={0.9} />)}</g>)}
          <rect x={-130} y={-24} width={260} height={24} fill="#C8902A" />
          <g transform={`translate(0 ${-90 - (floors - 1) * 70 - 10})`}><path d="M-120 0 L0 -90 L120 0 Z" fill="#F6D27A" /><circle cx={0} cy={-100} r={14} fill="#FFF6C8" /></g>
        </g>
        <Soft id="rh-tw" blur={40} o={0.35}><rect x={400} y={1440 - floors * 70 - 100} width={240} height={floors * 70 + 100} fill="#FFE08A" /></Soft>
        <Grade id="rh" tint="#FF9A7A" tintO={0.08} vig={0.55} />
      </g>
    )
  }
  // # 'two': close on a snowy ledge in a spotlight of morning sun — two small snowballs drop in, side by side
  const d1 = easeOut(span(f, two, two + 10)), d2 = easeOut(span(f, snowballs, snowballs + 10))
  return (
    <g>
      <Peaks id="rt" sky="sunrise" ground={1180} />
      <Rays id="rt-r" x={760} y={760} angle={-150} len={1500} n={5} color="#FFF1C8" o={0.18} />
      <LightPool id="rt-p" x={540} y={1380} rx={430} ry={110} color="#FFF6D8" o={0.6} />
      <Ball x={400} y={lerp(-200, 1300, d1)} r={120} spin={d1 * 220} />
      <Ball x={690} y={lerp(-200, 1300, d2)} r={120} spin={-d2 * 220} />
      {f >= two + 10 && <g opacity={1 - on(f, two + 10, 14)}>{[-1, 1].map((k) => <circle key={k} cx={400 + k * 140 * on(f, two + 10, 14)} cy={1400} r={18} fill="#FFFFFF" />)}</g>}
      <Grade id="rt" tint="#FFC08A" tintO={0.08} vig={0.45} />
    </g>
  )
}

// ============================================================ 2: the mountain top (s3–s5)
const RfTop: React.FC<PieceProps> = ({ f, c }) => {
  const s3 = c('s3'), mountain = c('s3:mountain'), mia_ = c('s3:mia'), leo_ = c('s3:leo'), top = c('s3:top')
  const s4 = c('s4'), same = c('s4:same'), small = c('s4:small'), snowball = c('s4:snowball')
  const s5 = c('s5'), holds = c('s5:holds'), all = c('s5:all'), lose = c('s5:lose')
  // # sunrise on the summit: the camera rises from the valley up to the two friends; each is handed one small snowball
  const cam = camAt(f, [[s3, 540, 1300, 1.0], [mountain + 6, 540, 960, 1], [s5, 680, 1040, 1.25]], 50)
  const got = on(f, small, 10)
  return (
    <g>
      <Shot cam={cam}>
        <Peaks id="rp" sky="sunrise" ground={1240} />
        {/* # the summit ledge */}
        <path d="M0 1420 Q260 1340 540 1360 T1080 1400 L1080 1920 L0 1920 Z" fill="#FFFFFF" />
        <path d="M0 1500 Q300 1460 640 1490 T1080 1520" stroke={C.snowS} strokeWidth={14} fill="none" opacity={0.7} />
        <Pine x={90} y={1440} s={0.9} /><Pine x={1000} y={1470} s={1} d />
        {/* # a little flag on the summit */}
        <g transform="translate(540 1360)"><rect x={-4} y={-220} width={8} height={220} fill="#5A3A2A" /><path d="M4 -220 L110 -190 L4 -160 Z" fill={C.gold} /></g>
        {mia({ x: 330, y: 1560, s: 1.15, arms: f >= small ? 'hold' : 'stand', face: f >= mia_ ? 'happy' : 'calm', bob: f >= mia_ && f < mia_ + 8 ? -10 : 0 })}
        {leo({ x: 760, y: 1560, s: 1.15, arms: f >= holds ? 'hug' : f >= small ? 'hold' : 'stand', face: f >= lose ? 'worried' : f >= leo_ ? 'happy' : 'calm', flip: true })}
        {got > 0 && <><Ball x={330} y={1560 - 205 * 1.15 - 6} r={34 * got} /><Ball x={f >= holds ? 760 : 760} y={f >= holds ? 1560 - 222 * 1.15 : 1560 - 205 * 1.15 - 6} r={34 * got} /></>}
      </Shot>
      <Tag f={f} at={snowball} x={330} y={980} text="1 EACH" />
      {f < top - 999 && null}
      <Grade id="rp" tint="#FFC08A" tintO={0.08} vig={0.4} />
    </g>
  )
}

// ============================================================ 3: let it roll (s6–s8)
const SLOPE = (t: number): [number, number] => [lerp(330, 860, t), lerp(1400, 3500, t) + Math.sin(t * Math.PI * 2) * 60]
const RfRoll: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), strange = c('s6:strange'), lets = c('s6:lets'), roll = c('s6:roll'), hill = c('s6:hill')
  const s7 = c('s7'), picks = c('s7:picks'), little = c('s7:little'), s8 = c('s8'), bigger = c('s8:bigger'), touches = c('s8:touches'), every = c('s8:every'), more = c('s8:more'), grows = c('s8:grows'), before = c('s8:before')
  const shot = cut(f, [[s6, 'slope'], [s8, 'layers']])
  if (shot === 'slope') {
    // # Mia lets go; the ball rolls down a long slope, picking up snow — the camera follows it down the mountainside
    const t = easeInOut(span(f, roll, s8 + 4))
    const [bx, by] = SLOPE(t)
    const r = 34 + 150 * t * t
    const cam = { x: 540, y: lerp(1100, 3000, t), z: 1 }
    return (
      <g>
        <Shot cam={cam} wh={4200}>
          <rect width={SW} height={4200} fill="#FFFFFF" />
          <Peaks id="rs" sky="sunrise" ground={1240} />
          <rect y={1300} width={SW} height={2900} fill="#F4F8FF" />
          {/* # the slope: drifts, pines and rocks along the way */}
          {Array.from({ length: 14 }, (_, k) => <ellipse key={k} cx={(k % 2 ? 180 : 900) + (k % 3) * 40} cy={1500 + k * 190} rx={170} ry={30} fill={C.snowS} opacity={0.55} />)}
          {Array.from({ length: 12 }, (_, k) => <Pine key={k} x={k % 2 ? 90 : 1000} y={1600 + k * 220} s={0.8 + (k % 3) * 0.12} d={k % 2 === 0} />)}
          {[[700, 1900], [260, 2600], [760, 3200]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={60} ry={32} fill="#8A8FA8" /><ellipse cx={x - 10} cy={y - 14} rx={40} ry={14} fill="#FFFFFF" /></g>)}
          {/* # the track the ball leaves behind */}
          <path d={Array.from({ length: 41 }, (_, k) => { const u = (k / 40) * t; const [x, y] = SLOPE(u); return `${k ? 'L' : 'M'}${x} ${y + 34 + 150 * u * u}` }).join(' ')} stroke={C.snowS} strokeWidth={lerp(10, 60, t)} fill="none" strokeLinecap="round" opacity={0.8} />
          {mia({ x: 330, y: 1560, s: 1.15, arms: f >= lets ? 'point' : 'hold', face: f >= strange ? 'happy' : 'calm' })}
          {leo({ x: 140, y: 1560, s: 1.05, arms: 'hug', face: f >= roll ? 'surprised' : 'calm', flip: false })}
          <Ball x={140} y={1560 - 222 * 1.05} r={34} />
          <Ball x={f < lets ? 330 : bx} y={f < lets ? 1560 - 205 * 1.15 - 6 : by} r={r} spin={t * 900} />
        </Shot>
        {f < hill - 999 && null}
        <Grade id="rs" tint="#FFC08A" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'layers': the rolling ball seen up close, layer rings — each new ring is thicker than the one before (compounding)
  const n = Math.round(lerp(1, 6, span(f, bigger, before + 6)))
  const radii = [60, 90, 130, 185, 260, 360]
  return (
    <g>
      <Peaks id="rl" sky="day" ground={1500} />
      <LightPool id="rl-p" x={540} y={1560} rx={500} ry={90} color="#FFFFFF" o={0.6} />
      {/* # each layer drawn as a ring around the core */}
      {radii.slice(0, n).reverse().map((rr, k) => { const i = n - 1 - k; return <g key={rr}><Ball x={540} y={1560 - rr} r={rr} spin={i * 30} /><circle cx={540} cy={1560 - rr} r={rr} fill="none" stroke={i % 2 ? '#8FB0E0' : '#B8CCEC'} strokeWidth={6} strokeDasharray="14 10" /></g> })}
      {/* # little growth arrows on the newest ring */}
      {n > 1 && <g opacity={on(f, grows, 10)}>{[-1, 1].map((k) => <path key={k} d={`M${540 + k * (radii[n - 2] + 10)} ${1560 - radii[n - 1]} l${k * (radii[n - 1] - radii[n - 2])} 0`} stroke={C.miaD} strokeWidth={10} strokeLinecap="round" markerEnd="" />)}</g>}
      {f < touches - 999 && null}
      <Grade id="rl" tint="#BFE0FF" tintO={0.08} vig={0.4} />
    </g>
  )
}

// ============================================================ 4: one week later (s9–s10)
const RfWeek: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), week = c('s9:week'), mias = c("s9:mia's"), size = c('s9:size'), car = c('s9:car'), s10 = c('s10'), same = c('s10:same'), smaller = c('s10:smaller'), melting = c('s10:melting'), hands = c('s10:hands'), actually = c('s10:actually')
  const shot = cut(f, [[s9, 'valley'], [s10, 'leo']])
  if (shot === 'valley') {
    // # the valley a week later: Mia's snowball has stopped beside a little red car — just as big
    const g = easeOut(span(f, week, car + 6))
    return (
      <g>
        <Peaks id="rw" sky="day" ground={1250} />
        <path d="M0 1560 L1080 1560 L1080 1700 L0 1700 Z" fill="#E4ECF8" />
        <Cabin x={200} y={1500} s={0.8} />
        {/* # a small red car parked on the snowy road */}
        <g transform="translate(330 1640)"><rect x={-150} y={-90} width={300} height={70} rx={24} fill="#E5484D" /><path d="M-90 -90 Q-60 -150 0 -150 Q60 -150 90 -90 Z" fill="#E5484D" /><path d="M-70 -92 Q-48 -136 -4 -136 L-4 -92 Z M8 -92 L8 -136 Q52 -136 72 -92 Z" fill="#BFE6F5" />
          <circle cx={-90} cy={-16} r={30} fill="#2A2A2A" /><circle cx={90} cy={-16} r={30} fill="#2A2A2A" /><path d="M-100 -150 Q0 -176 100 -150" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
        <Ball x={740} y={1640 - lerp(120, 170, g)} r={lerp(120, 170, g)} spin={g * 200} />
        {mia({ x: 960, y: 1700, s: 0.95, arms: f >= car ? 'cheer' : f >= mias ? 'point' : 'stand', face: 'happy', flip: true })}
        {f < size - 999 && null}
        <Tag f={f} at={car} x={740} y={1260} text="CAR-SIZED" />
        <Grade id="rw" tint="#BFE0FF" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'leo': still on the cold summit at dusk, Leo holds the same small snowball — it drips, melting in his mittens
  const m = on(f, melting, 16)
  return (
    <g>
      <Peaks id="rlo" sky="dusk" ground={1240} />
      <path d="M0 1420 Q260 1340 540 1360 T1080 1400 L1080 1920 L0 1920 Z" fill="#F0ECF8" />
      <Pine x={120} y={1440} s={1} d /><Pine x={980} y={1460} s={0.9} />
      {leo({ x: 540, y: 1640, s: 1.45, arms: 'hug', face: f >= smaller ? 'sad' : f >= actually ? 'surprised' : 'calm', bob: f >= actually && f < actually + 8 ? 8 : 0 })}
      <Ball x={540} y={1640 - 222 * 1.45} r={lerp(40, 30, m)} melt={m} />
      {f >= melting && <g opacity={m}>{[0, 1, 2].map((k) => <ellipse key={k} cx={500 + k * 40} cy={1660 + k * 6} rx={26 - k * 4} ry={6} fill="#9AD8FF" opacity={0.6} />)}</g>}
      {f < hands - 999 && null}
      <Grade id="rlo" tint="#C890C8" tintO={0.1} vig={0.5} />
    </g>
  )
}

// ============================================================ 5: one month later (s11–s13)
const RfMonth: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), month = c('s11:month'), mias11 = c("s11:mia's"), big = c('s11:big'), house = c('s11:house'), push = c('s11:push'), anymore = c('s11:anymore')
  const s12 = c('s12'), makes = c('s12:makes'), hand = c('s12:hand'), time = c('s12:time'), day = c('s12:day')
  const s13 = c('s13'), night = c('s13:night'), trades = c('s13:trades'), food = c('s13:food'), ahead = c('s13:ahead')
  const shot = cut(f, [[s11, 'giant'], [s12, 'work'], [s13, 'market']])
  if (shot === 'giant') {
    // # a month later: the snowball towers over a cabin and rolls on by itself; Mia relaxes on a bench, hands behind her head
    const g = easeOut(span(f, month, house + 10))
    const R = lerp(180, 360, g) * (1 + 0.04 * on(f, big, 6) * (1 - on(f, big + 8, 8)))
    const roll = span(f, push, anymore + 40)
    return (
      <g>
        <Peaks id="rm" sky="day" ground={1200} />
        <Cabin x={190} y={1600} s={0.78} lit />
        <Ball x={lerp(780, 840, roll)} y={1600 - R} r={R} spin={g * 160 + roll * 90} />
        {/* # bench + Mia relaxing */}
        <g transform="translate(330 1760)"><rect x={-150} y={-60} width={300} height={22} rx={8} fill="#8A5A3A" /><rect x={-130} y={-38} width={16} height={60} fill="#5A3A2A" /><rect x={114} y={-38} width={16} height={60} fill="#5A3A2A" /><rect x={-150} y={-150} width={300} height={20} rx={8} fill="#8A5A3A" /></g>
        {mia({ x: 330, y: 1790, s: 0.95, arms: f >= push ? 'relax' : f >= mias11 ? 'cheer' : 'stand', face: f >= push ? 'smug' : 'happy' })}
        {f < big - 999 && null}
        <Tag f={f} at={house} x={760} y={900} text="BIGGER THAN A HOUSE" />
        <Grade id="rm" tint="#BFE0FF" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  if (shot === 'work') {
    // # Leo packs small snowballs by hand, one at a time — a small pile grows, slowly (one per beat)
    const pile = Math.round(lerp(0, 6, span(f, hand, day + 10)))
    const spots = [[640, 1680], [720, 1690], [800, 1680], [680, 1630], [760, 1632], [720, 1582]]
    return (
      <g>
        <Peaks id="rk" sky="day" ground={1220} />
        <path d="M0 1420 Q260 1340 540 1360 T1080 1400 L1080 1920 L0 1920 Z" fill="#FFFFFF" />
        <Pine x={100} y={1440} s={1} /><Pine x={1000} y={1460} s={0.9} d />
        {leo({ x: 360, y: 1720, s: 1.3, arms: 'hold', face: 'worried', sweat: f >= time })}
        <Ball x={360} y={1720 - 205 * 1.3 - 6} r={36} />
        {spots.slice(0, pile).map(([x, y], k) => <Ball key={k} x={x} y={y} r={34} spin={k * 40} />)}
        {f < makes - 999 && null}
        <Grade id="rk" tint="#BFE0FF" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'market': night in the village — Leo hands his snowballs over a market stall for a loaf of bread; his pile is gone
  const give = on(f, trades, 12)
  return (
    <g>
      <Peaks id="rn" sky="night" ground={1260} />
      <rect y={1500} width={SW} height={420} fill="#9AA6D8" />
      {/* # the market stall: striped awning, lantern, bread on the counter */}
      <g transform="translate(720 1560)">
        <rect x={-220} y={-260} width={440} height={260} fill="#7A4A30" /><rect x={-240} y={-40} width={480} height={40} fill="#5A3A2A" />
        <path d="M-260 -380 L260 -380 L240 -260 L-240 -260 Z" fill="#E5484D" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${-240 + k * 104} -260 l52 0 l0 -120 l-52 0 Z`} fill="#FFFFFF" opacity={0.85} transform="translate(0 0)" />)}
        <g transform="translate(-200 -300)"><rect x={-4} y={-40} width={8} height={40} fill="#3A2A2A" /><rect x={-22} y={0} width={44} height={56} rx={10} fill={C.gold} /></g>
        <LightPool id="rn-l" x={-200} y={-200} rx={260} ry={200} color="#FFD27A" o={0.35} />
        {[-110, 0, 110].map((x) => <g key={x} transform={`translate(${x} -80)`}><ellipse rx={48} ry={26} fill="#D99A4A" /><path d="M-30 -6 l14 -10 M-6 -10 l14 -10 M18 -6 l14 -10" stroke="#F2C97A" strokeWidth={5} /></g>)}
        <circle cx={0} cy={-170} r={52} fill={C.skin} /><path d="M-60 -60 Q0 -150 60 -60 Z" fill="#6A8A5A" />
      </g>
      {leo({ x: 330, y: 1760, s: 1.2, arms: f >= trades ? 'offer' : 'hold', face: f >= ahead ? 'sad' : 'calm' })}
      {[0, 1, 2].map((k) => <Ball key={k} x={lerp(380 + k * 36, 600 + k * 40, give)} y={lerp(1500 - k * 30, 1470, give)} r={26 * (1 - 0.6 * on(f, food, 10))} />)}
      {f >= food && <g opacity={on(f, food, 10)} transform="translate(430 1480)"><ellipse rx={46} ry={24} fill="#D99A4A" /></g>}
      {f < night - 999 && null}
      <Grade id="rn" tint="#8A9AFF" tintO={0.1} vig={0.6} />
    </g>
  )
}

// ============================================================ 6: here's the thing (s14)
const RfThing: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), thing = c('s14:thing'), harder = c('s14:harder'), roll = c('s14:roll'), first = c('s14:first')
  // # two clean rounded panels on a soft sky: top = Leo sweating over his little snowballs; bottom = Mia relaxing beside
  // # her giant rolling snowball. Each panel has its own label; "she started first" lands a gold FIRST flag in hers.
  const Panel: React.FC<{ id: string; y: number; sky: 'day' | 'sunrise'; children: React.ReactNode }> = ({ id, y, sky, children }) => (
    <g>
      <defs><clipPath id={`${id}-c`}><rect x={50} y={y} width={980} height={760} rx={44} /></clipPath></defs>
      <rect x={58} y={y + 12} width={980} height={760} rx={44} fill="#2A3A6A" opacity={0.16} />
      <g clipPath={`url(#${id}-c)`}><g transform={`translate(0 ${y - 560})`}><Peaks id={id} sky={sky} ground={1100} sun={false} />{children}</g></g>
      <rect x={50} y={y} width={980} height={760} rx={44} fill="none" stroke="#FFFFFF" strokeWidth={10} />
    </g>
  )
  const flag = on(f, first, 10)
  return (
    <g>
      <rect width={SW} height={SH} fill="#DCE6F8" />
      {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={(k * 233) % 1080} cy={(k * 181) % 1920} r={4} fill="#FFFFFF" opacity={0.7} />)}
      <Panel id="rt1" y={120} sky="day">
        {leo({ x: 360, y: 1290, s: 1.05, arms: 'hold', face: 'worried', sweat: true })}<Ball x={360} y={1290 - 205 * 1.05 - 5} r={32} />
        {[0, 1, 2, 3].map((k) => <Ball key={k} x={600 + (k % 2) * 76 + (k > 1 ? 38 : 0)} y={1290 - (k > 1 ? 60 : 0)} r={32} />)}
      </Panel>
      <Panel id="rt2" y={1000} sky="sunrise">
        <Ball x={760} y={1290 - 300} r={300} spin={on(f, roll, 30) * 120} />
        {mia({ x: 330, y: 1300, s: 1.05, arms: 'relax', face: 'smug' })}
        <g opacity={flag} transform={`translate(560 ${1300 - 40 * flag})`}><rect x={-5} y={-260} width={10} height={260} fill="#5A3A2A" /><path d="M5 -260 L130 -225 L5 -190 Z" fill={C.gold} /></g>
      </Panel>
      <Pill f={f} at={first} text="SHE STARTED FIRST" color="#FFFFFF" bg={C.miaD} y={1080} />
      {f < thing - 999 && null}{f < s14 - 999 && null}
      <Grade id="rt" tint="#FFE0B0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 7: real life (s15–s18)
const Factory: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 L-60 -50 L-30 -70 L-30 -50 L0 -70 L0 -50 L30 -70 L30 0 Z" fill="#6A7A9A" /><rect x={36} y={-100} width={20} height={100} fill="#5A6A8A" /><rect x={-50} y={-30} width={20} height={16} fill="#FFD27A" /></g>
)
const Tower: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-30} y={-130} width={60} height={130} fill="#4A6AA8" />{[0, 1, 2, 3].map((r) => <rect key={r} x={-20} y={-120 + r * 30} width={40} height={14} fill="#BFE6F5" />)}</g>
)
const House: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-40} y={-50} width={80} height={50} fill="#C9674A" /><path d="M-52 -46 L0 -90 L52 -46 Z" fill="#7A3A2A" /><rect x={-10} y={-30} width={20} height={30} fill="#5A3A2A" /></g>
)
const Share: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-50} y={-36} width={100} height={72} rx={8} fill="#FFF4D8" stroke="#C8902A" strokeWidth={4} /><path d="M-34 18 L-10 -4 L8 8 L34 -20" stroke="#2FA36A" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
)
const RfReal: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), real = c('s15:real'), snowW = c('s15:snow'), grow = c('s15:grow'), companies = c('s15:companies'), shares = c('s15:shares'), buildings = c('s15:buildings')
  const s16 = c('s16'), america = c('s16:america'), richest = c('s16:richest'), half = c('s16:half'), stocks = c('s16:stocks')
  const s17 = c('s17'), bottom = c('s17:bottom'), less = c('s17:less'), pct = c('s17:percent')
  const s18 = c('s18'), hill = c('s18:hill'), snow = c('s18:snow'), sticks = c('s18:sticks'), biggest = c('s18:biggest')
  const shot = cut(f, [[s15, 'inside'], [s16, 'field']])
  if (shot === 'inside') {
    // # the giant snowball, close: packed inside it are the things that grow on their own — companies, shares, buildings
    return (
      <g>
        <Peaks id="ri" sky="day" ground={1500} />
        <Soft id="ri-g" blur={40} o={0.5 * on(f, grow, 10)}><circle cx={540} cy={1100} r={520} fill="#FFE08A" /></Soft>
        <Ball x={540} y={1100} r={480} inside={<g>
          <circle cx={540} cy={1100} r={430} fill="#EAF2FC" opacity={0.75} />
          {/* # packed layers of snow (growth rings) + ice crystals — the ball is full, never an empty disc */}
          {[400, 330, 260, 190, 120].map((r, k) => <circle key={`ring${k}`} cx={540 + k * 6} cy={1100 + k * 8} r={r} fill="none" stroke={C.snowD} strokeWidth={6} opacity={0.35 * (1 - 0.6 * on(f, companies, 10))} strokeDasharray={k % 2 ? '40 18' : undefined} />)}
          {Array.from({ length: 18 }, (_, k) => { const a = k * 2.4, d = 90 + (k * 53) % 300; const x = 540 + Math.cos(a) * d, y = 1100 + Math.sin(a) * d; return <g key={`cr${k}`} transform={`translate(${x} ${y}) rotate(${k * 17})`} opacity={0.7 * (1 - on(f, companies, 10))}>{[0, 60, 120].map((r) => <line key={r} x1={-14} y1={0} x2={14} y2={0} stroke="#9FC4EA" strokeWidth={4} strokeLinecap="round" transform={`rotate(${r})`} />)}</g> })}
          {/* # "things that grow on their own": little green sprouts push up through the snow on "grow" */}
          {[[380, 1180], [500, 1010], [640, 1150], [720, 980], [450, 1300], [600, 1290], [760, 1230]].map(([x, y], k) => { const g = on(f, grow + k * 3, 9) * (1 - on(f, companies, 8)); return g > 0 && <g key={`sp${k}`} transform={`translate(${x} ${y}) scale(${g * 1.6})`}><path d="M0 0 L0 -46" stroke="#3E8A4E" strokeWidth={7} strokeLinecap="round" /><path d="M0 -30 Q-30 -44 -36 -20 Q-14 -14 0 -30 Z" fill="#5CB870" /><path d="M0 -40 Q30 -58 38 -32 Q14 -24 0 -40 Z" fill="#6CC880" /><ellipse cx={0} cy={2} rx={20} ry={6} fill="#8A6A4A" opacity={0.6} /></g> })}
          <g opacity={on(f, companies, 8)} transform={`translate(0 ${20 * (1 - on(f, companies, 8))})`}><Factory x={360} y={960} s={2.6} /><Factory x={600} y={1000} s={1.8} /></g>
          <g opacity={on(f, shares, 8)} transform={`translate(0 ${20 * (1 - on(f, shares, 8))})`}><Share x={760} y={900} s={2.2} /><Share x={430} y={1240} s={1.6} /></g>
          <g opacity={on(f, buildings, 8)} transform={`translate(0 ${20 * (1 - on(f, buildings, 8))})`}><Tower x={640} y={1340} s={2.4} /><House x={820} y={1320} s={2.2} /><House x={300} y={1080} s={1.6} /></g>
        </g>} />
        {/* # Mia at the foot of her giant snowball, pointing in */}
        {mia({ x: 150, y: 1700, s: 0.75, arms: 'point', face: 'happy' })}
        {f < grow - 999 && null}{f < s15 - 999 && null}
        <Grade id="ri" tint="#BFE0FF" tintO={0.06} vig={0.45} />
      </g>
    )
  }
  // # 'field': all the snow on the hill = all US stocks. One giant snowball (the richest 1%) holds about half of it;
  // # a long row of little people (the bottom half) share a few crumbs; then snow falls and sticks to the giant
  const fall = span(f, snow, biggest + 30)
  const R = 250 + 60 * easeOut(span(f, sticks, biggest + 30))
  return (
    <g>
      <Peaks id="rf" sky="dusk" ground={1160} />
      {/* # the snowfield split in two: the giant's half (left), everyone else's half (right) */}
      <g opacity={on(f, half, 10)}><path d="M540 1180 L540 1560" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="20 14" opacity={0.8} /></g>
      <Ball x={290} y={1420 - R} r={R} spin={fall * 120} />
      {/* # the bottom half: many little people, each with a crumb of snow */}
      {Array.from({ length: 12 }, (_, k) => <g key={`p${k}`}>{(k % 2 ? leo : mia)({ x: 640 + (k % 4) * 110, y: 1260 + Math.floor(k / 4) * 120, s: 0.27, arms: 'hold', face: 'calm' })}</g>)}
      {Array.from({ length: 12 }, (_, k) => <circle key={`c${k}`} cx={640 + (k % 4) * 110} cy={1260 + Math.floor(k / 4) * 120 - 58} r={5} fill="#FFFFFF" opacity={on(f, bottom, 10)} />)}
      {/* # snow falling on cue: it lands on the giant */}
      {fall > 0 && fall < 1 && Array.from({ length: 40 }, (_, k) => { const x0 = (k * 97) % 1080, y0 = -100 - (k * 53) % 600; const tx = lerp(x0, 290 + ((k % 7) - 3) * 60, fall), ty = lerp(y0, 1420 - R - 200 + (k % 5) * 40, fall); return <circle key={`s${k}`} cx={tx} cy={ty} r={7 + (k % 3) * 3} fill="#FFFFFF" opacity={0.9} /> })}
      <Pill f={f} at={richest} text="RICHEST 1%" x={290} y={480} until={s18} color="#2A1A10" bg={C.gold} />
      <Pill f={f} at={bottom} text="BOTTOM HALF" x={800} y={1100} until={s18} color="#FFFFFF" bg={C.leoD} />
      {f < america - 999 && null}{f < stocks - 999 && null}{f < pct - 999 && null}{f < hill - 999 && null}
      <Grade id="rf" tint="#FFB08A" tintO={0.08} vig={0.5} />
    </g>
  )
}

// ============================================================ 8: while they sleep (s19–s20)
const RfEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), work = c('s19:work'), more = c('s19:more'), s20 = c('s20'), money = c('s20:money'), rolling = c('s20:rolling'), sleep = c('s20:sleep')
  const shot = cut(f, [[s19, 'leo'], [s20, 'night']])
  if (shot === 'leo') {
    // # "they don't work more": Leo is the one still working — at dusk he packs one more snowball, tired
    return (
      <g>
        <Peaks id="re1" sky="dusk" ground={1240} />
        <path d="M0 1420 Q260 1340 540 1360 T1080 1400 L1080 1920 L0 1920 Z" fill="#F0ECF8" />
        <Pine x={140} y={1440} s={1} d /><Pine x={960} y={1460} s={0.9} />
        {leo({ x: 540, y: 1680, s: 1.4, arms: 'hold', face: 'worried', sweat: f >= work })}
        <Ball x={540} y={1680 - 205 * 1.4 - 6} r={40} />
        {f < more - 999 && null}
        <Grade id="re1" tint="#C890C8" tintO={0.1} vig={0.5} />
      </g>
    )
  }
  // # night: Mia sleeps in the warm cabin; outside under the moon her snowball keeps rolling — and growing
  const g = span(f, money, sleep + 40)
  const R = lerp(220, 280, easeOut(g))
  return (
    <g>
      <Peaks id="re2" sky="night" ground={1200} />
      <Cabin x={260} y={1620} s={1.05} lit bed />
      <Ball x={lerp(790, 850, g)} y={1620 - R} r={R} spin={g * 140} />
      {f >= sleep && <g opacity={on(f, sleep, 10)}>{/* # sleepy Z's drawn as strokes */}{[0, 1, 2].map((k) => { const z = 22 + k * 8, x = 180 + k * 40, y = 1330 - k * 46; return <path key={k} d={`M${x} ${y} l${z} 0 l${-z} ${z} l${z} 0`} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinejoin="round" /> })}</g>}
      <Grade id="re2" tint="#8A9AFF" tintO={0.1} vig={0.6} />
    </g>
  )
}

export const STORYRICH = [
  makePiece('rf-hook', 'Rich fable hook: a snowy town at dusk where one golden tower shoots up floor by floor (RICHER…) while the little houses below get snowed in (…EVERYONE ELSE STUCK); then two small snowballs drop onto a sunlit ledge (TWO SNOWBALLS)', {
    canvas: 'tall', mood: 'light', Component: RfHook,
    beats: [...beat('s1', ['', 'rich', 'richer', 'stuck']), ...beat('s2', ['', 'two', 'snowballs', 'explain'])],
    scenes: [
      { at: 's1', name: 'snowy town at dusk', drawn: ['golden tower', 'small houses', 'mountains', 'pine trees', 'sunset sky'] },
      { at: 's2', name: 'sunlit snowy ledge', drawn: ['two snowballs', 'mountains', 'sun rays', 'pine trees', 'snowfield'] },
    ],
    sfx: [['s2:snowballs', 'pop', 0.25]] }),
  makePiece('rf-top', 'Rich fable: sunrise on the summit, the camera rises to Mia and Leo; each gets one small snowball (SAME START, 1 EACH); Leo hugs his close (ALL HE HAS)', {
    canvas: 'tall', mood: 'light', Component: RfTop,
    beats: [...beat('s3', ['', 'mountain', 'mia', 'leo']), ...beat('s4', ['', 'same', 'small']), ...beat('s5', ['', 'holds', 'all', 'lose'])],
    scenes: [{ at: 's3', name: 'mountain summit at sunrise', drawn: ['summit ledge', 'flag', 'pine trees', 'layered peaks', 'sun', 'Mia and Leo'] }],
    sfx: [] }),
  makePiece('rf-roll', 'Rich fable: Mia lets her snowball roll; the camera follows it down a long slope of drifts, pines and rocks as it picks up snow (IT PICKS UP SNOW); then the ball up close, layer rings each thicker than the last (…GROWS MORE EVERY TURN)', {
    canvas: 'tall', mood: 'light', Component: RfRoll,
    beats: [...beat('s6', ['', 'strange', 'lets', 'roll']), ...beat('s7', ['', 'picks', 'little']), ...beat('s8', ['', 'bigger', 'touches', 'every', 'grows', 'before'])],
    scenes: [
      { at: 's6', name: 'long mountain slope', drawn: ['slope with drifts', 'pine trees', 'rocks', 'snow track', 'rolling snowball'] },
      { at: 's8', name: 'snowball layers close-up', drawn: ['layer rings', 'snowfield', 'mountains', 'growth arrows'] },
    ],
    sfx: [] }),
  makePiece('rf-week', 'Rich fable: a week later in the valley Mia\'s snowball sits beside a little red car, just as big (ONE WEEK LATER, CAR-SIZED); up on the dusk summit Leo\'s small snowball drips, melting in his mittens (A LITTLE SMALLER)', {
    canvas: 'tall', mood: 'light', Component: RfWeek,
    beats: [...beat('s9', ['', 'week', "mia's", 'size', 'car']), ...beat('s10', ['', 'same', 'actually', 'smaller', 'melting'])],
    scenes: [
      { at: 's9', name: 'valley road', drawn: ['red car', 'cabin', 'giant snowball', 'mountains', 'pine trees'] },
      { at: 's10', name: 'summit at dusk', drawn: ['summit ledge', 'pine trees', 'dusk peaks', 'melting snowball'] },
    ],
    sfx: [] }),
  makePiece('rf-month', 'Rich fable: a month later the snowball towers over a cabin and rolls on by itself while Mia relaxes on a bench (BIGGER THAN A HOUSE, NO PUSHING NEEDED); Leo packs small snowballs by hand one at a time (BY HAND); at a night market stall he trades them for bread (NEVER GETS AHEAD)', {
    canvas: 'tall', mood: 'light', Component: RfMonth,
    beats: [...beat('s11', ['', 'month', "mia's", 'big', 'house', 'push']), ...beat('s12', ['', 'hand', 'time', 'day']), ...beat('s13', ['', 'trades', 'food', 'ahead'])],
    scenes: [
      { at: 's11', name: 'cabin and giant snowball', drawn: ['cabin', 'giant snowball', 'bench', 'mountains', 'pine trees'] },
      { at: 's12', name: 'snowy ledge workplace', drawn: ['pile of small snowballs', 'pine trees', 'mountains', 'snow ledge'] },
      { at: 's13', name: 'night market stall', drawn: ['market stall', 'striped awning', 'lantern', 'bread', 'night mountains', 'stars'] },
    ],
    sfx: [] }),
  makePiece('rf-thing', 'Rich fable: split screen — on top Leo sweats over his little snowballs (NOT HARDER WORK), below Mia relaxes next to her giant rolling snowball (SHE STARTED FIRST)', {
    canvas: 'tall', mood: 'light', Component: RfThing,
    beats: beat('s14', ['', 'thing', 'harder', 'roll', 'first']),
    scenes: [{ at: 's14', name: 'split mountain view', drawn: ['Leo with small snowballs', 'Mia with giant snowball', 'two mountain backdrops', 'snow ledges'] }],
    sfx: [] }),
  makePiece('rf-real', 'Rich fable to real life: inside the giant snowball appear companies, shares and buildings (IN REAL LIFE); then a dusk snowfield where one giant snowball (RICHEST 1%) holds about half of all stocks and a crowd of little people (BOTTOM HALF) share crumbs (LESS THAN 1%); snow falls and sticks to the biggest ball', {
    canvas: 'tall', mood: 'light', Component: RfReal,
    beats: [...beat('s15', ['', 'real', 'snow', 'grow', 'companies', 'shares', 'buildings']), ...beat('s16', ['', 'richest', 'half']), ...beat('s17', ['', 'bottom', 'less']), ...beat('s18', ['', 'snow', 'sticks', 'biggest'])],
    scenes: [
      { at: 's15', name: 'inside the giant snowball', drawn: ['giant snowball', 'factories', 'share certificates', 'tower and houses', 'mountains'] },
      { at: 's16', name: 'dusk snowfield split in half', drawn: ['giant snowball', 'crowd of little people', 'dividing line', 'dusk mountains', 'pine trees'] },
    ],
    sfx: [['s16:half', 'ding', 0.3]] }),
  makePiece('rf-end', 'Rich fable ending: at dusk Leo packs one more snowball, tired (NOT MORE WORK); at night Mia sleeps in the warm cabin while under the moon her snowball keeps rolling and growing (EVEN WHILE SHE SLEEPS)', {
    canvas: 'tall', mood: 'light', Component: RfEnd,
    beats: [...beat('s19', ['', 'work']), ...beat('s20', ['', 'money', 'rolling', 'sleep'])],
    scenes: [
      { at: 's19', name: 'summit at dusk', drawn: ['summit ledge', 'pine trees', 'dusk peaks', 'Leo with a snowball'] },
      { at: 's20', name: 'moonlit cabin', drawn: ['cabin with a lit window', 'Mia asleep in bed', 'moon and stars', 'giant snowball', 'night mountains'] },
    ],
    sfx: [] }),
]
