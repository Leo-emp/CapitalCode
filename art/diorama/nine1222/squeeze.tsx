// ============================================================
// "Is the 9-to-5 Keeping You Poor?" (2026-12-22) — COSTS RISE, s11–s13. Owner: dense, rich, polished, no pile-ups.
// Arc: four cost balloons (rent, groceries, bills, lifestyle) inflate on their words and lift the wallet out of your
// hand → your income tap opens wider but the wide pipes feed the bills and only one drip reaches the piggy and the
// sapling → you run in a giant clock wheel that spits coins only while you run → an empty building plot (nothing built)
// with a dashed ghost of a coin tree → you stop running and the coins stop at once.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays } from '../story/kit'
import {
  INK, TEAL, TEAL_D, TEAL_L, AMB, AMB_D, AMB_L, COR, COR_D, COR_L, PLUM, PLUM_D, PLUM_L, MINT, MINT_D, MINT_L, CREAM, CREAM_D, STEEL, STEEL_D, WOOD, WOOD_D, NAVY, BB,
  pop, spring, fin, push, wob, arc, P, beat, S, Block, Shadow, Label, Note, Coin, Pay, Bill, Clock, Plant, Room, CityWin,
} from './kit'
import { Birds, Fence, Flowers, Shelf, HangLamp, Bookcase, Mug, Rug, Sofa, Cat, Mailbox } from './sets'

// # a wallet (closed)
const Wallet: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><Block x={-90} y={-60} w={180} h={120} c={WOOD_D} r={18} /><rect x={30} y={-24} width={70} height={46} rx={12} fill={WOOD} stroke={INK} strokeWidth={4} /><circle cx={60} cy={0} r={8} fill={AMB} stroke={INK} strokeWidth={3} /></g>
)
// # a cost balloon with a picture inside (no words): house / bag / bill / sunglasses+cup
const Balloon: React.FC<{ x: number; y: number; r: number; c: string; kind: 'rent' | 'food' | 'bill' | 'life'; o?: number }> = ({ x, y, r, c, kind, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <ellipse rx={r} ry={r * 1.12} fill={c} stroke={INK} strokeWidth={5} /><path d={`M-6 ${r * 1.12} l6 14 l6 -14Z`} fill={c} stroke={INK} strokeWidth={3} />
    <ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.18} ry={r * 0.28} fill="#FFFFFF" opacity={0.45} />
    <g transform={`scale(${r / 90})`}>
      {kind === 'rent' && <g><rect x={-36} y={-10} width={72} height={50} fill={CREAM} stroke={INK} strokeWidth={4} /><path d="M-46 -8 L0 -46 L46 -8Z" fill={CREAM} stroke={INK} strokeWidth={4} /><rect x={-10} y={12} width={20} height={28} fill={INK} /></g>}
      {kind === 'food' && <g><path d="M-36 -20 H36 L30 44 H-30Z" fill={CREAM} stroke={INK} strokeWidth={4} /><path d="M-16 -20 q16 -30 32 0" stroke={INK} strokeWidth={4} fill="none" /><circle cx={-12} cy={-28} r={10} fill={COR_D} stroke={INK} strokeWidth={2} /><path d="M10 -30 l8 -20" stroke={MINT_D} strokeWidth={6} /></g>}
      {kind === 'bill' && <g><rect x={-30} y={-42} width={60} height={84} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} /><path d="M-18 -20 H18 M-18 -4 H18 M-18 12 H6" stroke={INK} strokeWidth={4} /><text y={38} textAnchor="middle" fill={COR_D} style={BB(26)}>$$</text></g>}
      {kind === 'life' && <g><circle cx={-20} cy={-14} r={16} fill={INK} /><circle cx={20} cy={-14} r={16} fill={INK} /><path d="M-4 -14 H4" stroke={INK} strokeWidth={4} /><path d="M-20 14 H20 L16 44 H-16Z" fill={CREAM} stroke={INK} strokeWidth={4} /></g>}
    </g>
  </g>
)

// # shot 1: costs keep increasing — four cost balloons inflate and lift the wallet right out of your hand
const Balloons: React.FC<{ f: number; s11: number; rent: number; groceries: number; bills: number; lifestyle: number; keep: number; next: number }> = ({ f, s11, rent, groceries, bills, lifestyle, keep, next }) => {
  const grow = clamp01((f - keep) / 30)
  const lift = easeInOut(clamp01((f - keep - 6) / 30))
  const hand = { x: 470, y: 1110 }
  const wal = { x: hand.x + 30, y: lerp(hand.y, 820, lift) }
  const list = [[rent, 'rent', COR, -260, -360], [groceries + 4, 'food', MINT, -90, -470], [bills, 'bill', AMB, 90, -470], [lifestyle, 'life', PLUM_L, 260, -360]] as const
  return <Shot cam={push(f, s11, next, 540, 960, 1.04, 1.09)}>
    <Room id="qa" wall={['#FFE2C8', '#FFF5EA']} floor={['#B9845A', '#8A5A3A']} fy={1330}>
      <CityWin id="qa-w" x={170} y={560} w={240} h={360} kind="day" />
      <Shelf x={720} y={420} w={300} kind="mixed" />
      <g transform="translate(860 700)"><rect x={-100} y={-80} width={200} height={160} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M-80 60 L-20 -10 L30 40 L60 10 L90 60Z" fill={TEAL} /><circle cx={40} cy={-30} r={20} fill={AMB} /></g>
    </Room>
    <Rug x={540} y={1590} rx={430} c={COR_L} />
    <Sofa x={830} y={1360} s={0.9} c={TEAL} /><Plant x={70} y={1360} s={1} c={PLUM} />
    <Cast who="hero" pose={act(f, [[s11, 'hold', 'neutral'], [rent, 'hold', 'worried'], [keep, 'reachUp', 'shocked']])} at={P(400, 1560, 1.2)} f={f} />
    {/* strings from the wallet to each balloon, then the balloons */}
    {list.map(([a, k, col, dx, dy], i) => { const p = pop(f, a, 10); if (p <= 0) return null
      const r = (50 + 20 * p) * lerp(1, 1.35, grow), bx = wal.x + dx * lerp(0.9, 1.05, grow), by = wal.y + dy - 60 * grow
      return <g key={k}><path d={`M${wal.x} ${wal.y - 50} Q${(wal.x + bx) / 2 + 20} ${(wal.y + by) / 2} ${bx} ${by + r * 1.12 + 14}`} stroke={INK} strokeWidth={3} fill="none" />
        <Balloon x={bx + wob(f, a, 10, 30)} y={by} r={r} c={col} kind={k} /></g> })}
    <Wallet x={wal.x} y={wal.y} s={0.8} rot={lerp(0, -10, lift)} />
    <Label x={540} y={300} text="KEEP GOING UP" bg={COR} ink={CREAM} o={pop(f, keep, 6)} s={0.85 * clamp01(spring(f, keep, 10))} />
    <Grade id="qa-g" tint="#FFE0C0" tintO={0.05} vig={0.28} />
  </Shot>
}

// # shot 2: the income tap opens wider, but wide pipes feed the bills and only one drip reaches the piggy + sapling
const Pipes: React.FC<{ f: number; s12: number; grows: number; save: number; invest: number; barely: number; next: number }> = ({ f, s12, grows, save, invest, barely, next }) => {
  const flow = lerp(26, 70, pop(f, grows, 14))
  const pipeW = lerp(22, 46, pop(f, grows + 6, 14))
  const drip = clamp01(((f - barely) % 24) / 24)
  const outs = [[400, 'RENT', COR], [600, 'FOOD', TEAL_D], [800, 'BILLS', PLUM]] as const
  return <Shot cam={push(f, s12, next, 540, 980, 1.02, 1.07)}>
    <defs><linearGradient id="qb-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0F0" /><stop offset="1" stopColor="#E8F6FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#qb-s)" />
    <Birds f={f} at={s12} y={160} n={3} />
    {/* back wall of a house (brick) with the big income tap */}
    <rect x={0} y={200} width={1080} height={420} fill={COR_L} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 10 }, (_, k) => <rect key={`${r}${k}`} x={k * 120 + (r % 2) * 60 - 30} y={210 + r * 58} width={110} height={50} rx={4} fill="none" stroke={COR} strokeWidth={3} />))}
    <g transform="translate(540 330)"><Block x={-140} y={-50} w={280} h={100} c={STEEL} r={20} /><rect x={-30} y={-110} width={60} height={60} fill={STEEL_D} stroke={INK} strokeWidth={4} /><rect x={-80} y={-130} width={160} height={24} rx={10} fill={COR} stroke={INK} strokeWidth={4} transform={`rotate(${lerp(0, 50, pop(f, grows, 10))} 0 -118)`} />
      <rect x={-40} y={50} width={80} height={70} fill={STEEL_D} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={INK} style={BB(46)}>INCOME</text></g>
    {/* the water stream into a funnel */}
    <rect x={540 - flow / 2} y={450} width={flow} height={140} fill="#6EC6F0" opacity={0.85} />
    <path d="M380 590 H700 L580 720 H500Z" fill={STEEL} stroke={INK} strokeWidth={5} />
    {/* three wide pipes to grumpy expense bills, widening as the income grows */}
    {outs.map(([x, w, col], i) => <g key={w}>
      <path d={`M540 720 C540 820 ${x} 800 ${x} 980`} stroke={INK} strokeWidth={pipeW + 10} fill="none" /><path d={`M540 720 C540 820 ${x} 800 ${x} 980`} stroke={STEEL} strokeWidth={pipeW} fill="none" />
      <Bill x={x} y={1100} s={0.9} word={w} c={col} grab={pop(f, grows + i * 4, 8)} rot={wob(f, grows + i * 4, 5, 20)} />
    </g>)}
    {/* the hairline pipe to the piggy and sapling, one drip */}
    <path d="M640 690 C900 700 960 880 960 1120" stroke={INK} strokeWidth={10} fill="none" /><path d="M640 690 C900 700 960 880 960 1120" stroke={STEEL} strokeWidth={4} fill="none" />
    {f >= barely && <path d={`M960 ${1130 + drip * 80} q-8 14 0 20 q8 -6 0 -20Z`} fill="#6EC6F0" stroke={INK} strokeWidth={2} />}
    <g transform="translate(0 0)">
      <rect x={0} y={1320} width={1080} height={600} fill="#6FC08A" />
      <Fence x={0} y={1330} w={1080} s={0.8} c={CREAM} />
      <Flowers x={90} y={1600} s={1.2} /><Flowers x={480} y={1660} s={1.1} seed={2} />
    </g>
    {/* the piggy (save) and the sapling pot (invest), level line unchanged */}
    <g transform="translate(940 1440)" opacity={pop(f, save, 6)}><Shadow x={0} y={10} rx={110} /><ellipse cx={0} cy={-80} rx={110} ry={86} fill={COR_L} stroke={INK} strokeWidth={5} /><circle cx={84} cy={-100} r={30} fill={COR_L} stroke={INK} strokeWidth={4} /><circle cx={96} cy={-104} r={5} fill={INK} /><rect x={-20} y={-170} width={40} height={10} rx={4} fill={INK} />
      {[-60, 50].map((lx) => <rect key={lx} x={lx} y={-14} width={24} height={30} rx={6} fill={COR_L} stroke={INK} strokeWidth={4} />)}
      <path d="M-100 -40 H100" stroke={TEAL_D} strokeWidth={5} strokeDasharray="12 8" /></g>
    <g transform="translate(760 1460)" opacity={pop(f, invest, 6)}><path d="M-44 -66 L44 -66 L34 0 L-34 0Z" fill={AMB} stroke={INK} strokeWidth={5} /><path d="M0 -66 V-110" stroke={MINT_D} strokeWidth={6} /><path d="M0 -100 q-24 -16 -32 4 q20 10 32 -4Z" fill={MINT} stroke={INK} strokeWidth={3} /></g>
    <Cast who="hero" pose={act(f, [[s12, 'lookFar', 'neutral'], [grows, 'celebrate', 'smiling'], [save, 'point', 'neutral'], [barely, 'shrug', 'worried']])} at={P(150, 1580, 1.05)} f={f} />
    <Label x={760} y={1600} text="BARELY CHANGES" bg={AMB} o={pop(f, barely, 6)} s={0.7 * clamp01(spring(f, barely, 10))} />
    <Grade id="qb-g" tint="#E8F8FF" tintO={0.04} vig={0.26} />
  </Shot>
}

// # the giant clock wheel you run in; coins come out of a chute only while you run
const WheelShot: React.FC<{ id: string; f: number; a: number; stopAt: number; earning: number; next: number; tired?: boolean }> = ({ id, f, a, stopAt, earning, next, tired }) => {
  const running = f < stopAt
  const spin = running ? (f - a) * 6 : (stopAt - a) * 6 + 30 * clamp01((f - stopAt) / 20)
  const coins = Array.from({ length: 10 }, (_, k) => earning + k * 6).filter((t) => t < stopAt)
  return <Shot cam={push(f, a, next, 540, 1000, 1.04, 1.1)}>
    <Room id={id} wall={['#1E2A4A', '#34407A']} floor={['#3A3050', '#2A2440']} fy={1330} stripe={false}>
      <CityWin id={`${id}-w`} x={200} y={480} w={260} h={360} kind="night" />
      <Clock x={880} y={320} s={0.9} t={fin(f, a, next)} c={AMB} />
      <HangLamp x={540} len={90} f={f} at={a} c={AMB} />
    </Room>
    {/* the wheel: a big clock face on its side, on a stand */}
    <g transform="translate(500 1000)">
      <path d="M-260 330 L0 0 L260 330" stroke={STEEL_D} strokeWidth={22} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${spin})`}>
        <circle r={330} fill="none" stroke={AMB_D} strokeWidth={40} /><circle r={330} fill="none" stroke={INK} strokeWidth={6} /><circle r={290} fill="none" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-6} y={-330} width={12} height={40} fill={INK} transform={`rotate(${i * 30})`} />)}
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={0} y2={-290} stroke={STEEL} strokeWidth={6} transform={`rotate(${i * 45})`} />)}
      </g>
      <circle r={30} fill={AMB} stroke={INK} strokeWidth={5} />
    </g>
    <Cast who="hero" pose={running ? act(f, [[a, 'runA', 'worried'], [a + 5, 'runB', 'worried'], [a + 10, 'runA', 'worried'], [a + 15, 'runB', 'worried'], [a + 20, 'runA', 'worried'], [a + 25, 'runB', 'worried'], [a + 30, 'runA', 'worried'], [a + 35, 'runB', 'worried'], [a + 40, 'runA', 'worried'], [a + 45, 'runB', 'worried']]) : act(f, [[stopAt, tired ? 'slump' : 'idle', 'worried'], [stopAt + 14, 'shrug', 'worried']])} at={P(500, 1300, 1.0)} f={f} />
    {/* the coin chute and a jar on the right */}
    <path d="M760 1200 L960 1260" stroke={STEEL_D} strokeWidth={34} strokeLinecap="round" /><path d="M760 1200 L960 1260" stroke={STEEL} strokeWidth={22} strokeLinecap="round" />
    <g transform="translate(980 1400)"><path d="M-60 -120 L60 -120 L70 0 L-70 0Z" fill={TEAL_L} fillOpacity={0.6} stroke={INK} strokeWidth={5} /><rect x={-70} y={-140} width={140} height={22} rx={8} fill={COR} stroke={INK} strokeWidth={4} /></g>
    {coins.map((t, k) => { const u = clamp01((f - t) / 14); return u > 0 && u < 1 ? <Coin key={k} x={lerp(760, 980, u)} y={lerp(1190, 1300, u)} s={0.8} spin={u * 8} /> : null })}
    <Rug x={500} y={1600} rx={380} c={PLUM} c2={PLUM_L} />
    <Grade id={`${id}-g`} tint="#5060C0" tintO={0.06} vig={0.45} />
  </Shot>
}

// # shot 4: not building anything — an empty building plot, a blank sign, an idle crane, a dashed ghost of a coin tree
const Plot: React.FC<{ f: number; building: number; generates: number; next: number }> = ({ f, building, generates, next }) => {
  const ghost = pop(f, generates, 10)
  return <Shot cam={push(f, building, next, 540, 1000, 1.02, 1.08)}>
    <defs><linearGradient id="qd-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB88A" /><stop offset="1" stopColor="#FFF0D8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#qd-s)" />
    <Birds f={f} at={building} y={240} n={3} dir={-1} />
    {/* neighbours' finished houses on both sides */}
    {[[-60, 640, COR], [900, 600, TEAL]].map(([x, y, c], i) => <g key={i}><Block x={Number(x)} y={Number(y)} w={240} h={740} c={CREAM} r={8} /><path d={`M${Number(x) - 20} ${Number(y) + 4} L${Number(x) + 120} ${Number(y) - 120} L${Number(x) + 260} ${Number(y) + 4}Z`} fill={String(c)} stroke={INK} strokeWidth={5} />
      {[0, 1].map((r) => <rect key={r} x={Number(x) + 70} y={Number(y) + 80 + r * 200} width={100} height={120} rx={8} fill={AMB_L} stroke={INK} strokeWidth={4} />)}</g>)}
    {/* the empty lot: dirt, weeds, pegs + string, a blank sign, an idle crane */}
    <path d="M0 1320 H1080 V1920 H0Z" fill="#C9A27A" />
    <path d="M200 1400 L880 1400 L940 1620 L140 1620Z" fill="#B48A62" stroke={INK} strokeWidth={4} strokeDasharray="20 14" />
    {[[200, 1400], [880, 1400], [940, 1620], [140, 1620]].map(([px, py], i) => <rect key={i} x={px - 6} y={py - 40} width={12} height={44} fill={WOOD} stroke={INK} strokeWidth={3} />)}
    <Flowers x={300} y={1520} s={0.8} /><Flowers x={760} y={1560} s={0.7} seed={3} />
    <g transform="translate(330 1320)"><rect x={-8} y={-240} width={16} height={240} fill={WOOD_D} stroke={INK} strokeWidth={4} /><Block x={-110} y={-330} w={220} h={120} c={CREAM} r={8} /></g>
    <g transform="translate(760 1320)"><rect x={-20} y={-800} width={40} height={800} fill={AMB} stroke={INK} strokeWidth={5} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-20 ${-780 + i * 78} L20 ${-740 + i * 78}`} stroke={INK} strokeWidth={4} />)}
      <rect x={-260} y={-820} width={420} height={30} fill={AMB} stroke={INK} strokeWidth={5} /><line x1={-220} y1={-790} x2={-220} y2={-560} stroke={INK} strokeWidth={4} /><path d="M-236 -560 h32 l-6 30 h-20Z" fill={STEEL_D} stroke={INK} strokeWidth={3} /></g>
    {/* the dashed ghost of what could be there: a coin tree */}
    <g transform="translate(560 1400)" opacity={0.85 * ghost}>
      <path d="M0 0 V-260" stroke={MINT_D} strokeWidth={10} strokeDasharray="20 14" />
      <circle cx={0} cy={-360} r={150} fill="none" stroke={MINT_D} strokeWidth={8} strokeDasharray="24 16" />
      {[[-60, -400], [50, -320], [70, -430], [-40, -300]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={26} fill="none" stroke={AMB_D} strokeWidth={6} strokeDasharray="10 8" />)}
    </g>
    <Cast who="hero" pose={act(f, [[building, 'read', 'thinking'], [generates, 'scratchHead', 'thinking']])} at={P(180, 1600, 1.15)} f={f} />
    <Grade id="qd-g" tint="#FFD0A0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ============================================================ SQUEEZE piece (s11–s13)
const NineSqueeze: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), rent = c('s11:rent'), groceries = c('s11:groceries'), bills = c('s11:bills'), lifestyle = c('s11:lifestyle'), keep = c('s11:keep')
  const s12 = c('s12'), grows = c('s12:grows'), save = c('s12:save'), invest = c('s12:invest'), barely = c('s12:barely')
  const s13 = c('s13'), earning = c('s13:earning'), building = c('s13:building'), generates = c('s13:generates'), without = c('s13:without'), end = c('s14')
  const shot = cut(f, [[s11, 'balloons'], [s12, 'pipes'], [s13, 'wheel'], [building, 'plot'], [without, 'stop']] as [number, string][])
  if (shot === 'balloons') return <Balloons f={f} s11={s11} rent={rent} groceries={groceries} bills={bills} lifestyle={lifestyle} keep={keep} next={s12} />
  if (shot === 'pipes') return <Pipes f={f} s12={s12} grows={grows} save={save} invest={invest} barely={barely} next={s13} />
  if (shot === 'wheel') return <WheelShot id="qc" f={f} a={s13} stopAt={building + 999} earning={earning} next={building} />
  if (shot === 'plot') return <Plot f={f} building={building} generates={generates} next={without} />
  return <WheelShot id="qe" f={f} a={without - 40} stopAt={without + 6} earning={without - 40} next={end} tired />
}

export const NINE_SQUEEZE = [
  makePiece('nine-squeeze', '9-to-5 costs rise: in a living room four cost balloons (a house, a grocery bag, a bill, sunglasses and a cup) inflate on their words and lift the wallet out of your hand; in a back garden the INCOME tap opens wider but wide pipes feed grumpy RENT, FOOD and BILLS while one drip reaches the piggy bank and a tiny sapling; at night you run in a giant clock wheel that drops coins down a chute into a jar; an empty building plot with pegs, a blank sign, an idle crane and a dashed ghost of a coin tree; you stop running and the coins stop at once',
    { canvas: 'tall', mood: 'light', Component: NineSqueeze,
      beats: [...beat('s11', ['', 'rent', 'groceries', 'bills', 'lifestyle', 'keep']), ...beat('s12', ['', 'grows', 'save', 'invest', 'barely']), ...beat('s13', ['', 'earning', 'building', 'generates', 'without'])],
      scenes: [
        S('s11', 'cost balloons', ['living room', 'balloons', 'wallet', 'sofa', 'rug', 'shelf', 'window', 'picture']),
        S('s12', 'income pipes', ['brick wall', 'income tap', 'funnel', 'pipes', 'grumpy bills', 'piggy bank', 'sapling', 'fence', 'flowers']),
        S('s13', 'clock wheel', ['clock wheel', 'coin chute', 'jar', 'night window', 'wall clock', 'lamp']),
        S('s13:building', 'empty plot', ['empty lot', 'pegs', 'blank sign', 'crane', 'neighbour houses', 'ghost tree']),
        S('s13:without', 'wheel stops', ['clock wheel', 'coin chute', 'jar', 'night window']),
      ], sfx: [] }),
]
