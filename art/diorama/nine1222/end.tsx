// ============================================================
// "Is the 9-to-5 Keeping You Poor?" (2026-12-22) — ENDING, s20–s25. Owner: dense, rich, polished, no pile-ups.
// Arc: a dusk office tower whose giant clock sweeps nine to five while you look up (the question) → not necessarily:
// you wag a finger on a park bench → the pattern: a home-office-home loop path worn deep, sun and moon circling,
// year flags flipping → on a one-legged stool (seat = paycheck) you try to set a roof on a house and wobble →
// on a treadmill you chase a note dangling from a stick → payoff: on the sunny asset hill the notes that marched your
// money away in the hook come back friendly, in hard hats, and work alongside you (warm ending, callback).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays } from '../story/kit'
import {
  INK, TEAL, TEAL_D, TEAL_L, AMB, AMB_D, AMB_L, COR, COR_D, COR_L, PLUM, PLUM_D, PLUM_L, MINT, MINT_D, MINT_L, CREAM, CREAM_D, STEEL, STEEL_D, WOOD, WOOD_D, NAVY, BB,
  pop, spring, fin, push, wob, arc, P, beat, S, Block, Shadow, Label, Note, Coin, Pay, Clock, Plant, Room, CityWin,
} from './kit'
import { Birds, Fence, Flowers, Windmill, Mailbox, Butterfly, HangLamp, Rug, StreetLamp, BusStop, Planter, Shopfront, Pigeon, Hydrant, Shelf, Bookcase, Cat } from './sets'
import { CoinTree, LittleShop, RentHouse } from './wealth'

// # a friendly note-worker: a banknote with a smile, a little hard hat, arms and legs (walk phase `w`)
const Worker: React.FC<{ x: number; y: number; s?: number; w?: number; carry?: 'brick' | 'can' | 'coin'; hi?: number; flip?: boolean }> = ({ x, y, s = 1, w = 0, carry, hi = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    {[-26, 26].map((lx, i) => <path key={i} d={`M${lx} 36 l${(i ? 1 : -1) * 10 * Math.sin(w)} 40`} stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
    <path d={`M-80 -6 l-30 ${20 - hi * 70}`} stroke={INK} strokeWidth={7} strokeLinecap="round" /><path d={`M80 -6 l30 ${carry ? -10 : 20 - hi * 70}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <rect x={-80} y={-40} width={160} height={80} rx={12} fill={MINT_L} stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-28} width={132} height={56} rx={8} fill="none" stroke={MINT} strokeWidth={4} />
    <circle cx={-22} cy={-6} r={6} fill={INK} /><circle cx={22} cy={-6} r={6} fill={INK} /><path d="M-18 12 Q0 26 18 12" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-44 -40 Q0 -90 44 -40Z" fill={AMB} stroke={INK} strokeWidth={4} /><rect x={-54} y={-46} width={108} height={12} rx={5} fill={AMB_D} stroke={INK} strokeWidth={3} />
    {carry === 'brick' && <rect x={96} y={-40} width={70} height={40} rx={5} fill={COR_L} stroke={INK} strokeWidth={4} />}
    {carry === 'can' && <g transform="translate(130 -20)"><rect x={-26} y={-20} width={52} height={44} rx={8} fill={TEAL} stroke={INK} strokeWidth={4} /><path d="M26 -10 l30 -20" stroke={INK} strokeWidth={6} /></g>}
    {carry === 'coin' && <Coin x={120} y={-30} s={0.8} />}
  </g>
)

// # shot 1: is the nine-to-five system keeping people poor? — a dusk office tower with a giant clock sweeping 9 → 5
const Tower: React.FC<{ f: number; s20: number; nine: number; system: number; poor: number; next: number }> = ({ f, s20, nine, system, poor, next }) => {
  const sweep = easeInOut(clamp01((f - nine) / 30))
  const cloud = pop(f, poor, 12)
  return <Shot cam={push(f, s20, next, 540, 920, 1.02, 1.08)}>
    <defs><linearGradient id="ea-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A4A8A" /><stop offset="0.6" stopColor="#FF9A7A" /><stop offset="1" stopColor="#FFD8A8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#ea-s)" />
    {[[-40, 520, 220, PLUM_D], [900, 480, 220, PLUM_D]].map(([x, y, w, c], i) => <g key={i}><Block x={Number(x)} y={Number(y)} w={Number(w)} h={900} c={String(c)} r={6} />{Array.from({ length: 6 }, (_, r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={Number(x) + 30 + k * 90} y={Number(y) + 40 + r * 120} width={60} height={70} rx={6} fill={AMB_L} opacity={0.75} />))}</g>)}
    {/* the main tower with a giant clock */}
    <Block x={200} y={240} w={680} h={1100} c={TEAL_D} r={10} />
    <g transform="translate(540 440)"><circle r={150} fill={CREAM} stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-4} y={-140} width={8} height={i % 3 === 0 ? 26 : 14} fill={INK} transform={`rotate(${i * 30})`} />)}
      {/* hour hand 9 → 5, minute hand spins */}
      <rect x={-7} y={-80} width={14} height={86} rx={7} fill={INK} transform={`rotate(${lerp(270, 510, sweep)})`} /><rect x={-5} y={-120} width={10} height={126} rx={5} fill={COR} transform={`rotate(${sweep * 360 * 8})`} /><circle r={12} fill={INK} /></g>
    {/* windows with tiny workers at desks */}
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, k) => { const wx = 250 + k * 150, wy = 660 + r * 130
      return <g key={`${r}${k}`}><rect x={wx} y={wy} width={120} height={90} rx={6} fill={AMB_L} stroke={INK} strokeWidth={3} opacity={0.95} /><circle cx={wx + 50} cy={wy + 44} r={13} fill={NAVY} /><rect x={wx + 36} y={wy + 56} width={28} height={34} rx={6} fill={[TEAL, COR, PLUM, MINT][(r + k) % 4]} /><rect x={wx + 70} y={wy + 50} width={36} height={26} rx={3} fill={STEEL_D} /></g> }))}
    <rect x={430} y={1180} width={220} height={160} rx={8} fill={NAVY} stroke={INK} strokeWidth={5} />
    {/* a grey raincloud gathers over the tower on "poor" */}
    <g opacity={cloud} transform={`translate(540 ${lerp(120, 200, cloud)})`}><ellipse rx={260} ry={70} fill={STEEL} stroke={INK} strokeWidth={4} /><ellipse cx={-120} cy={-40} rx={120} ry={60} fill={STEEL} stroke={INK} strokeWidth={4} /><ellipse cx={100} cy={-50} rx={140} ry={70} fill={STEEL_D} stroke={INK} strokeWidth={4} /></g>
    <rect x={0} y={1330} width={1080} height={590} fill="#C8C0D0" /><rect x={0} y={1320} width={1080} height={22} fill={CREAM} stroke={INK} strokeWidth={4} />
    <StreetLamp x={120} y={1360} s={0.9} lit={pop(f, s20, 10)} /><BusStop x={920} y={1350} s={0.75} /><Hydrant x={1010} y={1720} s={1.0} />
    {/* commuters streaming into the door */}
    {[0, 1, 2].map((i) => { const t = clamp01((f - (system + i * 6)) / 24); const w = ['guest', 'roomie', 'guest2'][i]
      return t > 0 && t < 1 ? <Cast key={w} who={w} pose={act(f, [[system + i * 6, 'walkA', 'neutral'], [system + i * 6 + 6, 'walkB', 'neutral'], [system + i * 6 + 12, 'walkA', 'neutral'], [system + i * 6 + 18, 'walkB', 'neutral']])} at={P(lerp(1100, 560, t), 1380, 0.6)} f={f} flip o={1 - clamp01((t - 0.85) * 7)} /> : null })}
    <Cast who="hero" pose={act(f, [[s20, 'lookFar', 'thinking'], [poor, 'think', 'worried']])} at={P(300, 1600, 1.2)} f={f} />
    <Grade id="ea-g" tint="#FFB890" tintO={0.05} vig={0.32} />
  </Shot>
}

// # shot 2: not necessarily — you on a park bench, wagging a finger with a smile
const NotNec: React.FC<{ f: number; s21: number; next: number }> = ({ f, s21, next }) => (
  <Shot cam={push(f, s21, next, 540, 1060, 1.1, 1.16)}>
    <defs><linearGradient id="eb-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0F0" /><stop offset="1" stopColor="#FFF3DC" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#eb-s)" />
    <Birds f={f} at={s21} y={320} n={3} />
    <path d="M0 1000 Q300 900 600 980 T1080 950 V1920 H0Z" fill="#9AD6A8" /><path d="M0 1320 H1080 V1920 H0Z" fill="#6FC08A" />
    <Planter x={120} y={1340} s={1.1} /><Planter x={960} y={1340} s={1.0} c={MINT_D} /><StreetLamp x={830} y={1340} s={0.9} />
    <path d="M0 1500 Q540 1440 1080 1500" stroke={CREAM_D} strokeWidth={80} fill="none" />
    {/* the bench */}
    <g transform="translate(540 1380)"><Block x={-260} y={-150} w={520} h={30} c={WOOD} r={8} sw={4} /><Block x={-260} y={-210} w={520} h={30} c={WOOD} r={8} sw={4} /><Block x={-270} y={-70} w={540} h={34} c={WOOD} r={8} sw={4} />{[-230, 210].map((lx) => <rect key={lx} x={lx} y={-36} width={20} height={36} fill={NAVY} />)}</g>
    <Cat x={760} y={1320} s={0.7} f={f} at={s21} c={COR_L} />
    <Cast who="hero" pose={act(f, [[s21, 'crossNoA', 'smiling'], [s21 + 7, 'crossNoB', 'smiling'], [s21 + 14, 'crossNoA', 'smiling'], [s21 + 21, 'crossNoB', 'smiling']])} at={P(500, 1500, 1.3)} f={f} />
    <Flowers x={200} y={1700} s={1.3} /><Flowers x={880} y={1720} s={1.2} seed={2} />
    <Grade id="eb-g" tint="#FFF0D0" tintO={0.04} vig={0.24} />
  </Shot>
)

// # shot 3: the pattern — a home → office → home loop path worn into the ground; sun and moon circle; year flags flip
const Pattern: React.FC<{ f: number; s22: number; pattern: number; going: number; most: number; next: number }> = ({ f, s22, pattern, going, most, next }) => {
  const sky = (f - s22) / 40 * Math.PI
  const walkers = [0, 1, 2, 3]
  const yr = Math.min(9, Math.floor(clamp01((f - most) / 20) * 9))
  return <Shot cam={push(f, s22, next, 540, 1000, 1.02, 1.06)}>
    <defs><linearGradient id="ec-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FC8F0" /><stop offset="1" stopColor="#FFE8CC" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#ec-s)" />
    {/* sun and moon circling over the loop */}
    <circle cx={540 + Math.cos(sky) * 420} cy={560 - Math.sin(sky) * 300} r={60} fill="#FFF1A8" stroke={AMB_D} strokeWidth={4} />
    <g transform={`translate(${540 - Math.cos(sky) * 420} ${560 + Math.sin(sky) * 300})`}><circle r={46} fill="#FFF3C8" /><circle cx={18} cy={-12} r={40} fill="#BFD8F0" /></g>
    <path d="M0 880 Q300 800 600 860 T1080 840 V1920 H0Z" fill="#9AD6A8" />
    {/* the loop: home on the left, office on the right, a deep worn path between */}
    <ellipse cx={540} cy={1300} rx={420} ry={220} fill="none" stroke={WOOD_D} strokeWidth={90} opacity={pop(f, pattern, 10) * 0.5 + 0.3} />
    <ellipse cx={540} cy={1300} rx={420} ry={220} fill="none" stroke={CREAM_D} strokeWidth={60} />
    {Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2; return <ellipse key={i} cx={540 + Math.cos(a) * 420} cy={1300 + Math.sin(a) * 220} rx={8} ry={14} fill={WOOD_D} opacity={0.6} transform={`rotate(${(a * 180) / Math.PI + 90} ${540 + Math.cos(a) * 420} ${1300 + Math.sin(a) * 220})`} /> })}
    <g transform="translate(140 1180)"><Block x={-90} y={-150} w={180} h={150} c={CREAM} r={8} /><path d="M-110 -146 L0 -230 L110 -146Z" fill={COR} stroke={INK} strokeWidth={5} /><rect x={-24} y={-80} width={48} height={80} fill={TEAL} stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(940 1180)"><Block x={-90} y={-330} w={180} h={330} c={TEAL_D} r={8} />{Array.from({ length: 4 }, (_, r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-66 + k * 76} y={-300 + r * 70} width={56} height={44} rx={5} fill={AMB_L} />))}</g>
    <Fence x={300} y={1300} w={480} s={0.6} /><Flowers x={540} y={1250} s={0.9} /><Windmill x={540} y={900} s={0.55} f={f} at={s22} />
    {/* tiny walkers going round and round */}
    {walkers.map((i) => { const a = (f - going) / 50 * Math.PI * 2 + (i / 4) * Math.PI * 2; if (f < going) return null
      return <Cast key={i} who={['guest', 'roomie', 'guest2', 'guest'][i]} pose={act(f, [[going, 'walkA', 'neutral'], [going + 6, 'walkB', 'neutral'], [going + 12, 'walkA', 'neutral'], [going + 18, 'walkB', 'neutral'], [going + 24, 'walkA', 'neutral'], [going + 30, 'walkB', 'neutral']])} at={P(540 + Math.cos(a) * 420, 1300 + Math.sin(a) * 220 + 40, 0.5)} f={f} flip={Math.sin(a) < 0} /> })}
    {/* year flags counting up on "most of the time" */}
    <g transform="translate(540 1680)" opacity={pop(f, most, 6)}><rect x={-6} y={-150} width={12} height={150} fill={WOOD_D} /><Block x={-120} y={-230} w={240} h={90} c={AMB} r={14} /><text y={-166} textAnchor="middle" fill={INK} style={BB(64)}>{`YEAR ${yr + 1}`}</text></g>
    <Cast who="hero" pose={act(f, [[s22, 'explain', 'thinking'], [pattern, 'point', 'thinking'], [most, 'nervous', 'worried']])} at={P(200, 1660, 1.0)} f={f} />
    <Grade id="ec-g" tint="#FFE8C8" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 4: a paycheck alone — on a one-legged stool (seat = paycheck) you try to set a roof on a house and wobble
const Stool: React.FC<{ f: number; s23: number; paycheck: number; alone: number; harder: number; build: number; next: number }> = ({ f, s23, paycheck, alone, harder, build, next }) => {
  const sway = (at: number, amp: number, d: number) => { const t = clamp01((f - at) / d); return t <= 0 || t >= 1 ? 0 : Math.sin((f - at) * 0.22) * amp * (1 - t) }
  const tilt = sway(alone, 9, 50) + sway(harder, 7, 40)
  return <Shot cam={push(f, s23, next, 540, 980, 1.04, 1.1)}>
    <defs><linearGradient id="ed-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0F0" /><stop offset="1" stopColor="#FFF0D8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#ed-s)" />
    <Birds f={f} at={s23} y={220} n={3} dir={-1} />
    <path d="M0 960 Q300 880 600 940 T1080 910 V1920 H0Z" fill="#9AD6A8" /><path d="M0 1330 H1080 V1920 H0Z" fill="#6FC08A" />
    <Fence x={0} y={1340} w={1080} s={0.6} />
    {/* the house being built: walls done, scaffold, roof missing */}
    <g transform="translate(760 1340)"><Block x={-220} y={-420} w={440} h={420} c={COR_L} r={8} />{Array.from({ length: 7 }, (_, r) => <path key={r} d={`M-220 ${-60 * r - 60} H220`} stroke={COR} strokeWidth={3} />)}
      <rect x={-60} y={-200} width={120} height={200} rx={6} fill={TEAL} stroke={INK} strokeWidth={4} />
      {[-260, 260].map((sx) => <rect key={sx} x={sx - 6} y={-520} width={12} height={520} fill={WOOD} stroke={INK} strokeWidth={3} />)}<rect x={-266} y={-430} width={532} height={14} fill={WOOD} stroke={INK} strokeWidth={3} /></g>
    {/* the stool: one wobbly leg, the seat is the paycheck */}
    <g transform={`translate(400 1340) rotate(${tilt})`}>
      <rect x={-10} y={-300} width={20} height={300} fill={WOOD_D} stroke={INK} strokeWidth={4} />
      <g opacity={pop(f, paycheck, 6)}><Pay x={0} y={-330} s={0.9} label="PAYCHECK" /></g>
      {f < paycheck && <Block x={-100} y={-350} w={200} h={40} c={WOOD} r={10} />}
      <g transform="translate(0 -400)"><Cast who="hero" pose={act(f, [[s23, 'hold', 'neutral'], [alone, 'nervous', 'worried'], [harder, 'carryHeavy', 'worried'], [build, 'reachUp', 'worried']])} at={P(0, 0, 0.95)} f={f} /></g>
    </g>
    {/* the roof you hold up, swaying with the stool */}
    <g transform={`translate(${430 + tilt * 6} ${300 + Math.abs(tilt) * 2}) rotate(${tilt * 1.4})`}><path d="M-200 60 L0 -70 L200 60Z" fill={PLUM} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
    {/* motion lines on the wobble */}
    {[0, 1].map((i) => <path key={i} d={`M${330 - i * 30} ${1100 + i * 40} q-20 20 0 40`} stroke={INK} strokeWidth={4} fill="none" opacity={0.6 * pop(f, alone, 8) * (1 - pop(f, build + 10, 10))} />)}
    <Flowers x={100} y={1640} s={1.2} /><Flowers x={960} y={1680} s={1.1} seed={1} /><Mailbox x={1000} y={1400} s={0.9} />
    <Grade id="ed-g" tint="#FFF0D0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 5: not just more money — you run on a treadmill chasing a note dangling from a stick tied to your own back
const Treadmill: React.FC<{ f: number; s24: number; goal: number; just: number; more: number; next: number }> = ({ f, s24, goal, just, more, next }) => {
  const fast = f >= more ? 2 : 1
  const belt = ((f - s24) * 8 * fast) % 60
  const hero = P(420, 1300, 1.15)
  return <Shot cam={push(f, s24, next, 540, 1000, 1.04, 1.1)}>
    <Room id="ee" wall={['#FFE0D0', '#FFF4EC']} floor={['#8C97AD', '#5E6880']} fy={1330}>
      <CityWin id="ee-w" x={250} y={520} w={300} h={380} kind="day" />
      <Clock x={820} y={340} s={0.8} t={fin(f, s24, next)} c={COR} />
      <Shelf x={640} y={640} w={360} kind="mixed" /><HangLamp x={540} len={90} f={f} at={s24} c={COR} />
    </Room>
    <Bookcase x={1000} y={1330} s={0.75} /><Rug x={460} y={1620} rx={400} c={COR_L} />
    {/* the treadmill */}
    <g transform="translate(420 1330)">
      <Block x={-300} y={-60} w={600} h={60} c={STEEL_D} r={20} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={-290 + ((i * 60 + 600 - belt) % 600)} y={-56} width={8} height={52} fill={INK} opacity={0.3} />)}
      <rect x={240} y={-420} width={22} height={380} rx={8} fill={STEEL} stroke={INK} strokeWidth={4} /><Block x={180} y={-460} w={150} h={60} c={NAVY} r={10} />
      <rect x={200} y={-448} width={110} height={36} rx={6} fill={f >= more ? COR : MINT} />
    </g>
    {/* the stick on your back with a note dangling just out of reach */}
    <g transform={`translate(${hero.x - 40} 830)`}><path d="M0 120 L320 -80" stroke={WOOD_D} strokeWidth={10} strokeLinecap="round" /><path d={`M320 -80 V${20 + wob(f, s24, 10, 60)}`} stroke={INK} strokeWidth={3} />
      <Note x={320} y={60 + wob(f, s24, 10, 60)} s={0.7} rot={wob(f, s24 + 4, 12, 40)} /></g>
    <Cast who="hero" pose={act(f, [[s24, 'runA', 'worried'], [s24 + 5, 'runB', 'worried'], [s24 + 10, 'runA', 'worried'], [s24 + 15, 'runB', 'worried'], [goal, 'runA', 'worried'], [goal + 5, 'runB', 'worried'], [just, 'oops', 'shocked'], [just + 8, 'runA', 'worried'], [more, 'runB', 'worried'], [more + 4, 'runA', 'worried'], [more + 8, 'runB', 'worried'], [more + 12, 'runA', 'worried']])} at={hero} f={f} />
    {f >= more && [0, 1, 2].map((i) => <path key={i} d={`M${200 - i * 30} ${1000 + i * 50} h-70`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.5} />)}
    <Grade id="ee-g" tint="#FFE0D0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 6: payoff — on the sunny asset hill the friendly note-workers in hard hats build, water and carry alongside you
const Alongside: React.FC<{ f: number; s25: number; build: number; life: number; money: number; eventually: number; work: number; alongside: number; end: number }> = ({ f, s25, build, life, money, eventually, work, alongside, end }) => {
  const roof = pop(f, life, 12)
  const hi = pop(f, alongside, 8)
  const w = (f - money) * 0.5
  return <Shot cam={push(f, s25, end, 540, 1000, 1.06, 1.0)}>
    <defs><linearGradient id="ef-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9A7A" /><stop offset="0.55" stopColor="#FFD39A" /><stop offset="1" stopColor="#FFF3D8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#ef-s)" />
    <circle cx={820} cy={560} r={130} fill="#FFF1A8" /><Rays id="ef-r" x={820} y={560} angle={-30} len={1500} n={6} color="#FFF6C8" o={0.25} />
    <Birds f={f} at={s25} y={300} n={4} speed={6} />
    <path d="M0 960 Q300 860 600 940 T1080 900 V1920 H0Z" fill="#9AD6A8" /><path d="M0 1240 Q400 1160 1080 1230 V1920 H0Z" fill="#6FC08A" />
    <Windmill x={1000} y={950} s={0.5} f={f} at={s25} /><LittleShop x={150} y={1000} s={0.45} />
    {/* the big coin tree (the seed from the hook, fully grown) */}
    <CoinTree x={260} y={1300} s={1.0} g={1} fruit={1} />
    {/* your house: walls, then the roof lands on "life" */}
    <g transform="translate(780 1300)"><Shadow x={0} y={6} rx={220} /><Block x={-190} y={-320} w={380} h={320} c={AMB_L} r={10} />
      <rect x={-40} y={-170} width={80} height={170} rx={6} fill={TEAL} stroke={INK} strokeWidth={4} />{[-150, 80].map((wx) => <rect key={wx} x={wx} y={-260} width={70} height={70} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} />)}
      <g transform={`translate(0 ${lerp(-260, 0, roof)})`} opacity={pop(f, build, 6)}><path d="M-230 -316 L0 -480 L230 -316Z" fill={COR} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g></g>
    <Fence x={560} y={1320} w={480} s={0.6} />
    {/* the workers: one carries a brick to the house, one waters the tree, one brings a coin to you */}
    <Worker x={lerp(1150, 960, clamp01((f - money) / 20))} y={1380} s={0.95} w={w} carry="brick" flip />
    <Worker x={330} y={1430} s={0.95} w={f >= eventually ? w : 0} carry="can" />
    {f >= work && <Worker x={lerp(1150, 790, clamp01((f - work) / 16))} y={1480} s={0.95} w={w} hi={hi} flip />}
    {/* water drops from the can onto the tree */}
    {f >= eventually && [0, 1, 2].map((i) => { const t = clamp01(((f - eventually - i * 6) % 18) / 18); return <path key={i} d={`M${460 - t * 20} ${1400 + t * 60} q-6 10 0 14 q6 -4 0 -14Z`} fill="#6EC6F0" opacity={1 - t} /> })}
    <Cast who="hero" pose={act(f, [[s25, 'lookFar', 'smiling'], [build, 'present', 'smiling'], [money, 'pointUp', 'smiling'], [work, 'relief', 'smiling'], [alongside, 'waveA', 'smiling']])} at={P(600, 1600, 1.05)} f={f} />
    {/* a high-five spark on "alongside" */}
    {hi > 0 && hi < 1 && <g transform="translate(700 1150)" opacity={1 - hi}>{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <path key={r} d="M0 -20 V-50" stroke={AMB} strokeWidth={7} strokeLinecap="round" transform={`rotate(${r})`} />)}</g>}
    <Flowers x={80} y={1700} s={1.3} /><Flowers x={1000} y={1720} s={1.2} seed={2} /><Butterfly f={f} at={s25} x={600} y={1150} />
    <Grade id="ef-g" tint="#FFC890" tintO={0.06} vig={0.26} />
  </Shot>
}

// ============================================================ END piece (s20–s25)
const NineEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), nine = c('s20:ninetofive'), system = c('s20:system'), poor = c('s20:poor')
  const s21 = c('s21')
  const s22 = c('s22'), pattern = c('s22:pattern'), going = c('s22:going'), most = c('s22:most')
  const s23 = c('s23'), paycheck = c('s23:paycheck'), alone = c('s23:alone'), harder = c('s23:harder'), build = c('s23:build')
  const s24 = c('s24'), goal = c('s24:goal'), just = c('s24:just'), more = c('s24:more')
  const s25 = c('s25'), build2 = c('s25:build'), life = c('s25:life'), money = c('s25:money'), eventually = c('s25:eventually'), work = c('s25:work'), alongside = c('s25:alongside'), end = c('s25:you') + 40
  const shot = cut(f, [[s20, 'tower'], [s21, 'no'], [s22, 'pattern'], [s23, 'stool'], [s24, 'tread'], [s25, 'along']] as [number, string][])
  if (shot === 'tower') return <Tower f={f} s20={s20} nine={nine} system={system} poor={poor} next={s21} />
  if (shot === 'no') return <NotNec f={f} s21={s21} next={s22} />
  if (shot === 'pattern') return <Pattern f={f} s22={s22} pattern={pattern} going={going} most={most} next={s23} />
  if (shot === 'stool') return <Stool f={f} s23={s23} paycheck={paycheck} alone={alone} harder={harder} build={build} next={s24} />
  if (shot === 'tread') return <Treadmill f={f} s24={s24} goal={goal} just={just} more={more} next={s25} />
  return <Alongside f={f} s25={s25} build={build2} life={life} money={money} eventually={eventually} work={work} alongside={alongside} end={end} />
}

export const NINE_END = [
  makePiece('nine-end', '9-to-5 ending: a dusk office tower whose giant clock sweeps from nine to five, tiny workers in every window, commuters streaming in and a raincloud gathering as you look up; on a park bench you wag a finger, not necessarily; a home-to-office loop path worn deep with tiny walkers going round while the sun and moon circle and a YEAR flag counts up; on a one-legged stool whose seat is your PAYCHECK you wobble trying to set a roof on a half-built house; on a treadmill you chase a note dangling from a stick on your own back; on a sunset hill with the full coin tree, friendly banknote workers in hard hats carry bricks, water the tree and high-five you as your roof lands',
    { canvas: 'tall', mood: 'light', Component: NineEnd,
      beats: [...beat('s20', ['', 'ninetofive', 'system', 'poor']), ...beat('s21', ['']), ...beat('s22', ['', 'pattern', 'going', 'most']), ...beat('s23', ['', 'paycheck', 'alone', 'harder', 'build']), ...beat('s24', ['', 'goal', 'just', 'more']), ...beat('s25', ['', 'build', 'life', 'money', 'eventually', 'work', 'alongside'])],
      scenes: [
        S('s20', 'clock tower dusk', ['office tower', 'giant clock', 'lit windows', 'workers', 'commuters', 'raincloud', 'street lamp', 'bus stop']),
        S('s21', 'park bench', ['bench', 'planters', 'street lamp', 'path', 'cat', 'flowers']),
        S('s22', 'worn loop', ['loop path', 'footprints', 'home', 'office', 'walkers', 'sun', 'moon', 'year flag']),
        S('s23', 'one-legged stool', ['one-legged stool', 'paycheck seat', 'half-built house', 'scaffold', 'roof', 'fence']),
        S('s24', 'treadmill chase', ['treadmill', 'stick', 'dangling note', 'window', 'clock', 'bookcase', 'shelf']),
        S('s25', 'money works alongside', ['coin tree', 'house', 'note workers', 'hard hats', 'watering can', 'sunset', 'windmill', 'shop']),
      ], sfx: [] }),
]
