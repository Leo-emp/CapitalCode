// ============================================================
// "Is the 9-to-5 Keeping You Poor?" (2026-12-22) — TIME FOR MONEY, s7–s10. Owner: "fully details dense, rich and
// polished scenes, no pile ups". Shot per phrase, hard cuts. Arc: you clock in at a busy lobby → at a market-style
// counter you put an hourglass on a scale and get one note back (the trade) → you fill a glass column with hour-blocks
// until a lid slams shut and your energy battery drains (the limit) → an office-tower cut-away lifts you floor by floor
// and your salary envelope grows (promotion) → a pay gauge rises and hits a steel cap while you push on a glass ceiling.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays } from '../story/kit'
import {
  INK, TEAL, TEAL_D, TEAL_L, AMB, AMB_D, AMB_L, COR, COR_D, COR_L, PLUM, PLUM_D, PLUM_L, MINT, MINT_D, MINT_L, CREAM, CREAM_D, STEEL, STEEL_D, WOOD, WOOD_D, NAVY, BB,
  pop, spring, fin, push, wob, arc, P, beat, S, Block, Shadow, Label, Note, Coin, Pay, Clock, Plant, Room, CityWin, Desk,
} from './kit'
import { Shelf, HangLamp, Bookcase, Cabinet, DeskLamp, Mug, Stickies, Rug, CoatRack, Planter, Cat } from './sets'

// ------------------------------------------------------------ props for this part
// # an hourglass; `t` 0..1 runs the sand from top to bottom
export const Hourglass: React.FC<{ x: number; y: number; s?: number; t?: number; rot?: number }> = ({ x, y, s = 1, t = 0.3, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-110} width={120} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-60} y={92} width={120} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[-48, 40].map((px) => <rect key={px} x={px} y={-92} width={8} height={184} fill={WOOD_D} stroke={INK} strokeWidth={2} />)}
    <path d="M-40 -92 H40 Q40 -30 6 0 Q40 30 40 92 H-40 Q-40 30 -6 0 Q-40 -30 -40 -92Z" fill={TEAL_L} fillOpacity={0.55} stroke={INK} strokeWidth={4} />
    <path d={`M${-34 + 30 * t} ${-86 + 80 * t} H${34 - 30 * t} Q20 -30 4 -4 H-4 Q-20 -30 ${-34 + 30 * t} ${-86 + 80 * t}Z`} fill={AMB} />
    <path d={`M-36 88 Q0 ${88 - 70 * t} 36 88Z`} fill={AMB} />
    {t > 0.02 && t < 0.98 && <rect x={-2} y={-4} width={4} height={90} fill={AMB} />}
  </g>
)
// # an hour-block: a small amber cube with a clock face (one hour of your time)
const HourBlock: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-46} y={-40} width={92} height={80} rx={12} fill={AMB} stroke={INK} strokeWidth={4} />
    <circle r={24} fill={CREAM} stroke={INK} strokeWidth={3} /><path d="M0 0 V-16 M0 0 H12" stroke={INK} strokeWidth={4} strokeLinecap="round" /><path d="M-34 -30 H34" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" /></g>
)
// # a balance scale with two pans; `tip` -1..1 (negative = left pan down)
const Scale: React.FC<{ x: number; y: number; tip: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, tip, left, right }) => {
  const a = tip * 12, dy = Math.sin((a * Math.PI) / 180) * 220
  return <g transform={`translate(${x} ${y})`}>
    <Shadow x={0} y={10} rx={170} />
    <path d="M-90 0 H90 L60 -40 H-60Z" fill={AMB_D} stroke={INK} strokeWidth={5} /><rect x={-12} y={-380} width={24} height={340} fill={AMB} stroke={INK} strokeWidth={5} />
    <g transform={`translate(0 -380) rotate(${a})`}><rect x={-240} y={-12} width={480} height={24} rx={10} fill={AMB} stroke={INK} strokeWidth={5} /><circle r={20} fill={AMB_D} stroke={INK} strokeWidth={4} /></g>
    {[[-220, -dy, left], [220, dy, right]].map(([px, py, kid], i) => <g key={i} transform={`translate(${px} ${-380 + Number(py)})`}>
      <path d="M0 0 L-80 150 M0 0 L80 150" stroke={INK} strokeWidth={4} /><path d="M-110 150 H110 Q90 200 0 200 Q-90 200 -110 150Z" fill={AMB} stroke={INK} strokeWidth={5} />
      <g transform="translate(0 150)">{kid as React.ReactNode}</g></g>)}
  </g>
}
// # energy battery over your head; `lvl` 1 → 0
const Battery: React.FC<{ x: number; y: number; lvl: number; o?: number }> = ({ x, y, lvl, o = 1 }) => {
  const c = lvl > 0.6 ? MINT : lvl > 0.3 ? AMB : COR
  return <g transform={`translate(${x} ${y})`} opacity={o}><rect x={-70} y={-34} width={140} height={68} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} /><rect x={70} y={-14} width={14} height={28} rx={4} fill={INK} />
    <rect x={-60} y={-24} width={120 * lvl} height={48} rx={8} fill={c} />{lvl < 0.35 && <path d="M-6 -20 L-16 4 H0 L-8 24" stroke={INK} strokeWidth={5} fill="none" />}</g>
}

// # shot 1: clocking in at a busy office lobby — your card stamps on "nine-to-five"
const ClockIn: React.FC<{ f: number; s7: number; nine: number; usually: number; next: number }> = ({ f, s7, nine, usually, next }) => {
  const walk = clamp01((f - s7) / Math.max(1, nine - s7))
  const hx = lerp(120, 470, easeInOut(walk))
  const stamp = pop(f, nine, 5)
  return <Shot cam={push(f, s7, next, 560, 1000, 1.04, 1.1)}>
    <Room id="ta" wall={['#CFE3F2', '#F2F8FC']} floor={['#E6E0D6', '#BFB6A8']} fy={1320}>
      {/* revolving glass door + big windows */}
      <CityWin id="ta-w1" x={190} y={620} w={260} h={560} kind="day" />
      <g transform="translate(860 560)"><Block x={-150} y={-160} w={300} h={110} c={TEAL} r={14} /><text y={-88} textAnchor="middle" fill={CREAM} style={BB(56)}>OFFICE</text>
        {/* elevator doors */}
        <Block x={-130} y={-30} w={260} h={790} c={STEEL} r={8} /><rect x={-2} y={-30} width={4} height={790} fill={INK} /><circle cx={160} cy={300} r={16} fill={AMB} stroke={INK} strokeWidth={4} /></g>
      {/* the twin wall clocks show 9 and 5 */}
      <Clock x={470} y={330} s={0.8} t={fin(f, s7, next) * 0.2} c={TEAL} />
      <HangLamp x={470} len={60} f={f} at={s7} c={AMB} />
    </Room>
    <Rug x={540} y={1560} rx={460} c={TEAL_L} c2={CREAM} />
    <Planter x={60} y={1360} s={0.9} /><CoatRack x={1010} y={1360} s={0.75} />
    {/* the punch clock on its stand */}
    <g transform="translate(600 1330)"><rect x={-14} y={-300} width={28} height={300} fill={STEEL_D} stroke={INK} strokeWidth={4} />
      <Block x={-110} y={-560} w={220} h={270} c={COR} r={16} /><circle cx={0} cy={-470} r={60} fill={CREAM} stroke={INK} strokeWidth={5} />
      <path d={`M0 -470 V-512 M0 -470 L${30 * stamp} -470`} stroke={INK} strokeWidth={6} strokeLinecap="round" /><rect x={-50} y={-380} width={100} height={18} rx={6} fill={INK} />
      {/* the card slides in and comes out stamped */}
      <g transform={`translate(0 ${lerp(-300, -372, stamp)})`}><rect x={-34} y={-10} width={68} height={100} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} />{stamp > 0.5 && <text y={60} textAnchor="middle" fill={COR} style={BB(30)}>9:00</text>}</g>
      {stamp > 0 && stamp < 1 && [0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M0 -330 m0 -60 v-30" stroke={AMB} strokeWidth={7} strokeLinecap="round" transform={`rotate(${r} 0 -380)`} />)}
    </g>
    {/* coworkers queue behind you with their cards */}
    <Cast who="guest" pose={act(f, [[s7, 'idle', 'neutral'], [usually, 'phone', 'neutral']])} at={P(lerp(-200, 170, pop(f, usually - 10, 20)), 1530, 1.0)} f={f} />
    <Cast who="hero" pose={act(f, [[s7, 'walkA', 'neutral'], [s7 + 6, 'walkB', 'neutral'], [s7 + 12, 'walkA', 'neutral'], [nine, 'offer', 'neutral'], [usually, 'idle', 'neutral']])} at={P(hx, 1560, 1.2)} f={f} />
    <Grade id="ta-g" tint="#E0F0FF" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 2: the simple exchange — at a market-style counter you put your hourglass on the scale and get one note back
const Exchange: React.FC<{ f: number; exchange: number; time: number; money: number; next: number }> = ({ f, exchange, time, money, next }) => {
  const tip = lerp(0, -1, pop(f, time, 10)) + lerp(0, 1, pop(f, money, 12))
  return <Shot cam={push(f, exchange, next, 540, 1000, 1.06, 1.1)}>
    <Room id="tb" wall={['#FFE6C8', '#FFF6EA']} floor={['#C88A58', '#94603A']} fy={1330}>
      {/* a striped market awning over the counter */}
      <path d="M0 260 H1080 V360 Q1020 400 960 360 Q900 400 840 360 Q780 400 720 360 Q660 400 600 360 Q540 400 480 360 Q420 400 360 360 Q300 400 240 360 Q180 400 120 360 Q60 400 0 360Z" fill={COR} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 120 + 60} y={260} width={60} height={100} fill="#FFFFFF" opacity={0.5} />)}
      <Shelf x={80} y={560} w={300} kind="jars" /><Shelf x={700} y={560} w={300} kind="mixed" />
      <Clock x={540} y={520} s={0.7} t={fin(f, exchange, next) * 0.3} c={AMB} />
    </Room>
    {/* the counter */}
    <Block x={40} y={1150} w={1000} h={50} c={WOOD} r={12} />
    <rect x={70} y={1200} width={940} height={130} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={110 + i * 230} y={1220} width={180} height={90} rx={10} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}
    <Cast who="hero" pose={act(f, [[exchange, 'present', 'neutral'], [time, 'offer', 'neutral'], [money, 'receive', 'smiling']])} at={P(170, 1520, 1.15)} f={f} />
    <Cast who="guest2" pose={act(f, [[exchange, 'idle', 'smug'], [money, 'offer', 'smiling']])} at={P(930, 1520, 1.1)} f={f} flip />
    <Scale x={540} y={1150} tip={tip}
      left={f >= time ? <g transform={`translate(0 -84) scale(${0.8 * clamp01(spring(f, time, 10))})`}><Hourglass x={0} y={0} s={0.8} t={fin(f, time, next) * 0.7} /></g> : null}
      right={f >= money ? <g transform={`scale(${clamp01(spring(f, money, 10))})`}><Note x={0} y={-30} s={0.8} /></g> : null} />
    <Label x={330} y={760} text="TIME" bg={AMB} o={pop(f, time, 6)} s={0.8 * clamp01(spring(f, time, 10))} />
    <Label x={760} y={760} text="MONEY" bg={MINT} o={pop(f, money, 6)} s={0.8 * clamp01(spring(f, money, 10))} />
    <Grade id="tb-g" tint="#FFE0B0" tintO={0.05} vig={0.28} />
  </Shot>
}

// # shot 3: a limit — you fill a glass column with hour-blocks until a lid slams shut; your energy battery drains
const Limit: React.FC<{ f: number; s8: number; limit: number; effort: number; sell: number; next: number }> = ({ f, s8, limit, effort, sell, next }) => {
  const n = 8, drops = Array.from({ length: n }, (_, i) => s8 + i * 3)
  const lid = pop(f, limit + 4, 5)
  const lvl = lerp(1, 0.15, clamp01((f - effort) / 24))
  const hero = P(260, 1530, 1.2)
  return <Shot cam={push(f, s8, next, 560, 1000, 1.04, 1.1)}>
    <Room id="tc" wall={['#D7E9DA', '#F2FAF3']} floor={['#8C97AD', '#5E6880']} fy={1320}>
      <CityWin id="tc-w" x={230} y={520} w={300} h={380} kind="dusk" />
      <Stickies x={480} y={330} /><Shelf x={60} y={860} w={340} kind="books" />
      <HangLamp x={760} len={80} f={f} at={s8} c={MINT} />
    </Room>
    <Bookcase x={1000} y={1330} s={0.8} /><Rug x={600} y={1580} rx={400} c={MINT_L} />
    {/* the glass column on a plinth */}
    <g transform="translate(700 1330)">
      <Block x={-130} y={-60} w={260} h={60} c={STEEL} r={10} />
      <rect x={-100} y={-820} width={200} height={760} rx={14} fill={TEAL_L} fillOpacity={0.35} stroke={INK} strokeWidth={6} />
      <path d="M-80 -800 V-100" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={10} strokeLinecap="round" />
      {drops.map((a, i) => { const t = clamp01((f - a) / 8); const ty = -100 - i * 88; return t > 0 ? <HourBlock key={i} x={0} y={lerp(-1000, ty, easeInOut(t))} s={1} /> : null })}
      {/* the lid slams shut on "limit" */}
      <g transform={`translate(0 ${lerp(-1060, -840, lid)})`}><Block x={-130} y={-30} w={260} h={50} c={COR} r={12} /><rect x={-20} y={-60} width={40} height={30} rx={8} fill={COR_D} stroke={INK} strokeWidth={4} /></g>
      {lid > 0 && lid < 1 && [-140, 140].map((sx) => <path key={sx} d={`M${sx} -840 l${sx > 0 ? 40 : -40} -20`} stroke={AMB} strokeWidth={7} strokeLinecap="round" />)}
      <Label x={0} y={-930} text="FULL" bg={COR} ink={CREAM} o={pop(f, limit + 6, 6)} s={0.8} />
    </g>
    <Cast who="hero" pose={act(f, [[s8, 'carry', 'neutral'], [limit, 'shock', 'shocked'], [effort, 'slump', 'worried'], [sell, 'despair', 'worried']])} at={hero} f={f} />
    <Battery x={hero.x + 190} y={760} lvl={lvl} o={pop(f, effort - 4, 6)} />
    {/* sweat drops on effort */}
    {[0, 1].map((i) => { const t = clamp01((f - (effort + 4 + i * 8)) / 12); return t > 0 && t < 1 ? <path key={i} d={`M${hero.x + 60 + i * 30} ${1030 + t * 80} q-8 14 0 20 q8 -6 0 -20Z`} fill={TEAL_L} stroke={INK} strokeWidth={2} opacity={1 - t} /> : null })}
    <Mug x={450} y={1330} f={f} at={s8} c={AMB} />
    <Grade id="tc-g" tint="#E0FFE8" tintO={0.04} vig={0.3} />
  </Shot>
}

// # shot 4: an office-tower cut-away — you work harder, ride up a floor on "promoted", and your salary envelope grows
const Promote: React.FC<{ f: number; s9: number; harder: number; promoted: number; higher: number; next: number }> = ({ f, s9, harder, promoted, higher, next }) => {
  const up = easeInOut(clamp01((f - promoted + 4) / 34))
  const floors = [1460, 1000, 540] // # floor lines (feet), bottom → top
  const lift = lerp(floors[0], floors[1], up)
  const grow = lerp(0.6, 1.1, pop(f, higher, 12))
  return <Shot cam={{ x: 540, y: lerp(1060, 820, up), z: 1.04 }}>
    <defs><linearGradient id="td-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC8FF" /><stop offset="1" stopColor="#E2F3FF" /></linearGradient></defs>
    <rect x={0} y={-400} width={1080} height={2400} fill="url(#td-s)" />
    {/* neighbour towers */}
    {[[-40, 200, 140, PLUM_L], [940, 260, 180, COR_L]].map(([x, y, w, c], i) => <Block key={i} x={Number(x)} y={Number(y)} w={Number(w)} h={1700} c={String(c)} r={6} />)}
    {/* the tower: three floors, each a furnished office */}
    <Block x={120} y={-20} w={840} h={1660} c={CREAM} r={10} />
    {floors.map((fy, i) => <g key={i}>
      <rect x={140} y={fy - 440} width={800} height={440} fill={[TEAL_L, AMB_L, PLUM_L][i]} stroke={INK} strokeWidth={4} />
      <rect x={130} y={fy} width={820} height={22} fill={STEEL} stroke={INK} strokeWidth={4} />
      <CityWin id={`td-w${i}`} x={760} y={fy - 260} w={240} h={220} kind="day" />
      <Shelf x={180} y={fy - 300} w={240} kind={i === 2 ? 'books' : 'mixed'} />
    </g>)}
    {/* floor 1: a small desk; floor 2: a bigger desk with a plant; floor 3: corner office (lit later) */}
    <g transform={`translate(0 0)`}><Desk x={620} y={floors[0] - 260} w={360} screen={<rect x={-90} y={-30} width={180} height={14} rx={6} fill={STEEL} />} /></g>
    <Desk x={600} y={floors[1] - 260} w={460} screen={<rect x={-90} y={-30} width={180} height={14} rx={6} fill={MINT} />} />
    <Plant x={880} y={floors[1]} s={0.9} c={AMB} />
    <Desk x={600} y={floors[2] - 260} w={480} /><Cat x={860} y={floors[2]} s={0.8} f={f} at={s9} />
    {/* the elevator shaft on the left side carrying you up */}
    <rect x={150} y={floors[2] - 440} width={170} height={floors[0] - floors[2] + 440} fill={STEEL_D} opacity={0.25} />
    <Block x={155} y={lift - 420} w={160} h={420} c={TEAL} r={10} />
    {/* colleagues clap on "promoted" on the new floor */}
    <Cast who="roomie" pose={act(f, [[s9, 'idle', 'neutral'], [promoted + 8, 'clapA', 'smiling'], [promoted + 14, 'clapB', 'smiling']])} at={P(500, floors[1], 0.95)} f={f} />
    <Cast who="guest" pose={act(f, [[s9, 'typeSit', 'neutral']])} at={P(420, floors[0] + 10, 0.95)} f={f} />
    <Cast who="hero" pose={act(f, [[s9, 'type', 'neutral'], [harder, 'type', 'worried'], [promoted, 'celebrate', 'smiling'], [higher, 'holdUp', 'smiling']])} at={P(240, lift, 0.95)} f={f} />
    {/* sparks from the fast keyboard on "harder" */}
    {[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 20} ${floors[0] - 230} l${(i - 1) * 20} -30`} stroke={AMB} strokeWidth={6} strokeLinecap="round" opacity={0.8 * pop(f, harder + i * 2, 6) * (1 - pop(f, promoted - 6, 6))} />)}
    {/* your salary envelope grows */}
    <g opacity={pop(f, higher, 6)}><Pay x={600} y={floors[1] - 360} s={grow} rot={-6} /></g>
    <Grade id="td-g" tint="#E8F4FF" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 5: still capped — a pay gauge climbs and slams into a steel cap; you push on a glass ceiling above your ladder
const Capped: React.FC<{ f: number; s10: number; potential: number; capped: number; next: number }> = ({ f, s10, potential, capped, next }) => {
  const rise = Math.min(fin(f, s10, capped + 6), 0.78)
  const bonk = wob(f, capped, 8, 20)
  return <Shot cam={push(f, s10, next, 560, 980, 1.04, 1.1)}>
    <Room id="te" wall={['#E3D6F5', '#F6F0FF']} floor={['#C88A58', '#94603A']} fy={1330}>
      <Bookcase x={140} y={1330} s={0.9} />
      <CityWin id="te-w" x={540} y={700} w={260} h={360} kind="day" />
    </Room>
    {/* the glass ceiling across the room */}
    <rect x={0} y={470} width={1080} height={40} fill={TEAL_L} fillOpacity={0.6} stroke={INK} strokeWidth={5} />
    {[120, 380, 640, 900].map((gx) => <path key={gx} d={`M${gx} 480 l60 20`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />)}
    {f >= capped && <path d="M540 470 l-30 -40 l40 -10 l-20 -40 M540 510 l40 30 l-20 20" stroke={INK} strokeWidth={4} fill="none" opacity={pop(f, capped, 4)} />}
    {/* ladder + you pushing up */}
    <g transform="translate(480 1330)">{[-70, 70].map((lx) => <rect key={lx} x={lx - 8} y={-700} width={16} height={700} fill={WOOD} stroke={INK} strokeWidth={4} />)}{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-70} y={-640 + i * 96} width={140} height={14} fill={WOOD_D} stroke={INK} strokeWidth={3} />)}</g>
    <Cast who="hero" pose={act(f, [[s10, 'reachUp', 'neutral'], [potential, 'push', 'smug'], [capped, 'reachUp', 'shocked']])} at={P(480, 978, 0.95)} f={f} />
    {/* the pay gauge on the right with a steel cap */}
    <g transform="translate(860 1300)">
      <Shadow x={0} y={20} rx={120} />
      <rect x={-50} y={-760} width={100} height={760} rx={50} fill={CREAM} stroke={INK} strokeWidth={6} />
      <circle cy={0} r={80} fill={MINT} stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" fill={CREAM} style={BB(56)}>$</text>
      <rect x={-30} y={-60 - 680 * rise} width={60} height={680 * rise} rx={30} fill={MINT} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={50} y={-120 - i * 80} width={26} height={6} fill={INK} />)}
      <g transform={`translate(0 ${-640 + bonk})`}><Block x={-90} y={-50} w={180} h={60} c={STEEL_D} r={10} />{[-60, -20, 20, 60].map((bx) => <circle key={bx} cx={bx} cy={-20} r={7} fill={STEEL} stroke={INK} strokeWidth={2} />)}</g>
      <Label x={0} y={-780} text="CAP" bg={STEEL} o={pop(f, capped, 6)} s={0.9 * clamp01(spring(f, capped, 10))} />
    </g>
    <Grade id="te-g" tint="#D8C8FF" tintO={0.04} vig={0.3} />
  </Shot>
}

// ============================================================ TRADE piece (s7–s10)
const NineTrade: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), nine = c('s7:ninetofive'), usually = c('s7:usually'), exchange = c('s7:exchange'), time = c('s7:time'), money = c('s7:money')
  const s8 = c('s8'), limit = c('s8:limit'), effort = c('s8:effort'), sell = c('s8:sell')
  const s9 = c('s9'), harder = c('s9:harder'), promoted = c('s9:promoted'), higher = c('s9:higher')
  const s10 = c('s10'), potential = c('s10:potential'), capped = c('s10:capped'), end = c('s11')
  const shot = cut(f, [[s7, 'in'], [exchange, 'ex'], [s8, 'limit'], [s9, 'promo'], [s10, 'cap']] as [number, string][])
  if (shot === 'in') return <ClockIn f={f} s7={s7} nine={nine} usually={usually} next={exchange} />
  if (shot === 'ex') return <Exchange f={f} exchange={exchange} time={time} money={money} next={s8} />
  if (shot === 'limit') return <Limit f={f} s8={s8} limit={limit} effort={effort} sell={sell} next={s9} />
  if (shot === 'promo') return <Promote f={f} s9={s9} harder={harder} promoted={promoted} higher={higher} next={s10} />
  return <Capped f={f} s10={s10} potential={potential} capped={capped} next={end} />
}

export const NINE_TRADE = [
  makePiece('nine-trade', '9-to-5 time for money: you walk into a busy office lobby and your card stamps 9:00 in a red punch clock while coworkers queue; at a market-style counter you set an hourglass on a balance scale and the boss puts one note on the other pan; you fill a glass column with amber hour-blocks until a red lid slams shut and your energy battery drains; an office-tower cut-away lifts you up a floor as colleagues clap and your salary envelope grows; a pay gauge climbs into a steel CAP while you push on a glass ceiling from a ladder',
    { canvas: 'tall', mood: 'light', Component: NineTrade,
      beats: [...beat('s7', ['', 'ninetofive', 'usually', 'exchange', 'time', 'money']), ...beat('s8', ['', 'limit', 'effort', 'sell']), ...beat('s9', ['', 'harder', 'promoted', 'higher']), ...beat('s10', ['', 'potential', 'capped'])],
      scenes: [
        S('s7', 'office lobby', ['punch clock', 'elevator', 'windows', 'rug', 'planter', 'coat rack', 'coworker']),
        S('s7:exchange', 'market counter', ['awning', 'counter', 'balance scale', 'hourglass', 'note', 'shelves', 'boss']),
        S('s8', 'hour column', ['glass column', 'hour blocks', 'lid', 'battery', 'bookcase', 'window', 'mug']),
        S('s9', 'office tower', ['tower floors', 'elevator', 'desks', 'colleagues', 'salary envelope', 'cat']),
        S('s10', 'glass ceiling', ['glass ceiling', 'ladder', 'pay gauge', 'steel cap', 'bookcase', 'window']),
      ], sfx: [] }),
]
