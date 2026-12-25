// ============================================================
// "Is the 9-to-5 Keeping You Poor?" (2026-12-22) — INCOME VS WEALTH, s14–s19. Owner: dense, rich, polished, no pile-ups.
// Arc: split screen, earning at a night desk vs building on a sunny plot → your salary pays at a café counter today →
// the overlooked coin-seed pays off: a coin tree, a little shop and a rented house rise on a hill and keep dropping
// coins into a jar even at night while you sleep in a hammock → two people with the same envelope reach a fork in the
// road → one walks a shopping street with bags and an empty envelope → the other plants one more asset every month.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays } from '../story/kit'
import {
  INK, TEAL, TEAL_D, TEAL_L, AMB, AMB_D, AMB_L, COR, COR_D, COR_L, PLUM, PLUM_D, PLUM_L, MINT, MINT_D, MINT_L, CREAM, CREAM_D, STEEL, STEEL_D, WOOD, WOOD_D, NAVY, BB,
  pop, spring, fin, push, wob, arc, P, beat, S, Block, Shadow, Label, Note, Coin, Pay, Clock, Plant, Room, CityWin, Desk,
} from './kit'
import { Birds, Fence, Flowers, Windmill, Mailbox, Butterfly, Shelf, HangLamp, Espresso, PastryCase, ChalkBoard, Bunting, DeskLamp, Mug, Rug, StreetLamp, Planter, Shopfront, Pigeon, Hydrant, Cat } from './sets'

// ------------------------------------------------------------ assets (shared with the ending)
// # a coin tree; `g` 0..1 grows it from a seedling to a full tree with coin fruit
export const CoinTree: React.FC<{ x: number; y: number; s?: number; g: number; fruit?: number }> = ({ x, y, s = 1, g, fruit = 1 }) => {
  const h = lerp(60, 320, g), r = lerp(30, 170, g)
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} rx={r * 0.9} />
    <path d={`M-14 0 Q-10 ${-h / 2} -8 ${-h} H8 Q10 ${-h / 2} 14 0Z`} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-h - r * 0.6} r={r} fill={MINT} stroke={INK} strokeWidth={5} />
    <circle cx={-r * 0.55} cy={-h - r * 0.3} r={r * 0.55} fill={MINT_D} stroke={INK} strokeWidth={4} /><circle cx={r * 0.55} cy={-h - r * 0.35} r={r * 0.6} fill={MINT} stroke={INK} strokeWidth={4} />
    <path d={`M${-r * 0.5} ${-h - r * 1.1} q${r * 0.3} ${-r * 0.3} ${r * 0.7} ${-r * 0.1}`} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={8} fill="none" strokeLinecap="round" />
    {g > 0.5 && [[-0.5, -0.7], [0.3, -0.95], [0.6, -0.45], [-0.2, -0.35], [0.05, -0.65]].map(([cx, cy], i) => <g key={i} opacity={clamp01((fruit - i * 0.15) * 3)}><Coin x={cx * r} y={-h + cy * r - r * 0.3} s={0.7 * g} /></g>)}
  </g>
}
// # a little shop with an awning and an OPEN sign; `o` pops it
export const LittleShop: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * o})`} opacity={o}>
    <Shadow x={0} y={6} rx={170} />
    <Block x={-150} y={-300} w={300} h={300} c={CREAM} r={10} />
    <path d="M-170 -300 H170 l-14 60 H-156Z" fill={COR} stroke={INK} strokeWidth={5} />{[-130, -70, -10, 50, 110].map((ax) => <rect key={ax} x={ax} y={-296} width={30} height={52} fill="#FFFFFF" opacity={0.55} />)}
    <rect x={-120} y={-210} width={130} height={110} rx={8} fill={AMB_L} stroke={INK} strokeWidth={4} /><rect x={40} y={-190} width={80} height={190} rx={6} fill={TEAL} stroke={INK} strokeWidth={4} />
    <g transform="translate(-55 -165)"><rect x={-40} y={-18} width={80} height={36} rx={8} fill={MINT} stroke={INK} strokeWidth={3} /><text y={10} textAnchor="middle" fill={CREAM} style={BB(28)}>OPEN</text></g>
  </g>
)
// # a rented house with a tenant light on; `o` pops it
export const RentHouse: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number }> = ({ x, y, s = 1, o = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * o})`} opacity={o}>
    <Shadow x={0} y={6} rx={170} />
    <Block x={-140} y={-260} w={280} h={260} c={AMB_L} r={10} />
    <path d="M-170 -256 L0 -400 L170 -256Z" fill={PLUM} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={60} y={-380} width={40} height={80} fill={COR_D} stroke={INK} strokeWidth={4} />
    <rect x={-30} y={-130} width={60} height={130} rx={6} fill={TEAL} stroke={INK} strokeWidth={4} />
    {[-100, 60].map((wx) => <g key={wx}><rect x={wx} y={-210} width={50} height={60} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} /><rect x={wx} y={-210} width={50} height={60} rx={6} fill={AMB} opacity={lit} stroke={INK} strokeWidth={4} /></g>)}
    {lit > 0 && [-100, 60].map((wx) => <ellipse key={wx} cx={wx + 25} cy={-180} rx={60} ry={50} fill={AMB_L} opacity={0.4 * lit} />)}
  </g>
)

// # shot 1: split screen — earning income at a night desk vs building wealth on a sunny plot
const Split: React.FC<{ f: number; s14: number; earning: number; building: number; important: number; next: number }> = ({ f, s14, earning, building, important, next }) => {
  const L = pop(f, earning, 8), R = pop(f, building, 8)
  const bricks = Array.from({ length: 6 }, (_, i) => building + i * 3)
  return <Shot cam={push(f, s14, next, 540, 960, 1.0, 1.04)}>
    {/* left half: night office */}
    <g><defs><clipPath id="wa-l"><rect x={0} y={0} width={536} height={1920} /></clipPath><clipPath id="wa-r"><rect x={544} y={0} width={536} height={1920} /></clipPath></defs>
      <g clipPath="url(#wa-l)">
        <Room id="wa-a" wall={['#1E2A4A', '#34407A']} floor={['#3A3050', '#2A2440']} fy={1330} stripe={false}>
          <CityWin id="wa-aw" x={270} y={480} w={300} h={360} kind="night" />
          <Clock x={110} y={220} s={0.6} t={fin(f, s14, next)} />
        </Room>
        <Desk x={300} y={1150} w={460} screen={<rect x={-90} y={-30} width={180} height={14} rx={6} fill={STEEL} />} />
        <DeskLamp x={110} y={1144} s={0.9} c={AMB} /><Mug x={470} y={1144} f={f} at={s14} c={COR} />
        <Cast who="hero" pose={act(f, [[s14, 'typeSit', 'neutral'], [earning, 'typeSit', 'worried']])} at={P(160, 1450, 1.0)} f={f} />
        <g opacity={L}><Pay x={300} y={760} s={0.9 * clamp01(spring(f, earning, 10))} rot={-6} label="INCOME" /></g>
        <rect x={0} y={0} width={536} height={1920} fill="#0B1020" opacity={0.25 * (1 - L)} />
      </g>
      {/* right half: sunny plot, a small house rises brick row by brick row */}
      <g clipPath="url(#wa-r)">
        <defs><linearGradient id="wa-bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0F0" /><stop offset="1" stopColor="#FFF3D8" /></linearGradient></defs>
        <rect x={544} y={0} width={536} height={1920} fill="url(#wa-bs)" />
        <circle cx={960} cy={260} r={80} fill="#FFF1A8" /><Birds f={f} at={s14} y={200} n={2} />
        <path d="M544 1000 Q800 900 1080 980 V1920 H544Z" fill="#9AD6A8" /><path d="M544 1330 H1080 V1920 H544Z" fill="#6FC08A" />
        <Fence x={560} y={1340} w={500} s={0.7} />
        <g transform="translate(860 1320)">{bricks.map((a, i) => { const t = pop(f, a, 6); return <g key={i} opacity={t} transform={`translate(0 ${lerp(-60, 0, t)})`}>{[0, 1, 2].map((k) => <rect key={k} x={-150 + k * 100 + (i % 2) * 50 - 25} y={-60 - i * 60} width={96} height={56} rx={6} fill={COR_L} stroke={INK} strokeWidth={4} />)}</g> })}
          <g opacity={pop(f, important, 8)}><path d="M-200 -380 L0 -520 L200 -380Z" fill={COR} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g></g>
        <Flowers x={620} y={1640} s={1.1} /><Flowers x={1030} y={1680} s={1} seed={2} />
        <Cast who="hero" pose={act(f, [[s14, 'idle', 'neutral'], [building, 'carry', 'smiling'], [important, 'thumbsUp', 'smiling']])} at={P(650, 1600, 1.0)} f={f} />
        <g opacity={R}><Label x={810} y={640} text="WEALTH" bg={MINT} s={0.8 * clamp01(spring(f, building, 10))} /></g>
        <rect x={544} y={0} width={536} height={1920} fill="#FFFFFF" opacity={0.3 * (1 - R)} />
      </g>
      <rect x={532} y={0} width={16} height={1920} fill={CREAM} stroke={INK} strokeWidth={4} />
    </g>
    <Grade id="wa-g" tint="#FFE8C0" tintO={0.03} vig={0.26} />
  </Shot>
}

// # shot 2: a salary pays for your life today — you pay at a busy morning café counter and get your coffee
const Today: React.FC<{ f: number; s15: number; pays: number; today: number; next: number }> = ({ f, s15, pays, today, next }) => {
  const give = clamp01((f - pays) / 12)
  return <Shot cam={push(f, s15, next, 540, 1000, 1.06, 1.12)}>
    <Room id="wb" wall={['#D8F0E4', '#F2FBF6']} floor={['#C88A58', '#94603A']} fy={1320}>
      <Bunting y={110} c={[MINT, AMB, COR, TEAL]} />
      <ChalkBoard x={820} y={470} /><Shelf x={80} y={560} w={380} kind="cups" /><Shelf x={80} y={760} w={380} kind="jars" />
      <HangLamp x={560} len={140} f={f} at={s15} c={MINT} />
      <CityWin id="wb-w" x={820} y={900} w={300} h={220} kind="day" />
    </Room>
    <Block x={60} y={1150} w={960} h={50} c={WOOD} r={12} />
    <rect x={90} y={1200} width={900} height={120} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    <Espresso x={760} y={1150} f={f} at={s15} /><PastryCase x={420} y={1150} />
    <Cast who="roomie" pose={act(f, [[s15, 'idle', 'smiling'], [pays, 'receive', 'smiling'], [today, 'offer', 'smiling']])} at={P(900, 1180, 0.9)} f={f} flip shadow={false} />
    <Cast who="hero" pose={act(f, [[s15, 'hold', 'neutral'], [pays, 'offer', 'smiling'], [today, 'hold', 'smiling']])} at={P(230, 1560, 1.2)} f={f} />
    {/* the note goes over the counter, the coffee comes back */}
    {give > 0 && give < 1 && <Note {...arc({ x: 380, y: 1060 }, { x: 860, y: 960 }, give, 160)} s={0.6} rot={give * 30} />}
    {f >= today && <g transform={`translate(${lerp(860, 400, clamp01((f - today) / 12))} ${lerp(1000, 1080, clamp01((f - today) / 12))})`}><rect x={-26} y={-56} width={52} height={56} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} /><rect x={-26} y={-40} width={52} height={16} fill={MINT} /></g>}
    <g transform="translate(160 330)" opacity={pop(f, today, 6)}><rect x={-90} y={-90} width={180} height={190} rx={14} fill={CREAM} stroke={INK} strokeWidth={5} /><rect x={-90} y={-90} width={180} height={54} rx={14} fill={COR} stroke={INK} strokeWidth={5} /><text y={-52} textAnchor="middle" fill={CREAM} style={BB(38)}>TODAY</text><circle cx={0} cy={30} r={40} fill={AMB} /></g>
    <Grade id="wb-g" tint="#E8FFF0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 3: assets — the coin-seed grows into a tree, a shop opens, a house gets a tenant; coins keep flowing at night
const Assets: React.FC<{ f: number; s16: number; assets: number; investments: number; businesses: number; property: number; generate: number; beyond: number; next: number }> = ({ f, s16, assets, investments, businesses, property, generate, beyond, next }) => {
  const night = easeInOut(clamp01((f - beyond + 6) / 40))
  const g = lerp(0.05, 1, pop(f, investments, 16)) * (f >= assets ? 1 : 0.5)
  const src = [{ x: 220, y: 1100, at: investments }, { x: 540, y: 1150, at: businesses }, { x: 860, y: 1100, at: property }]
  const flows = Array.from({ length: 12 }, (_, k) => generate + k * 5).filter((a) => a < next - 6)
  return <Shot cam={push(f, s16, next, 540, 1020, 1.02, 1.06)}>
    <defs><linearGradient id="wc-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC8FF" /><stop offset="1" stopColor="#FFF0D0" /></linearGradient>
      <linearGradient id="wc-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141B3A" /><stop offset="1" stopColor="#3A4A8A" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#wc-d)" />
    <rect x={0} y={0} width={1080} height={1920} fill="url(#wc-n)" opacity={night} />
    <circle cx={880} cy={300} r={90} fill="#FFF1A8" opacity={1 - night} />
    <g opacity={night}><circle cx={860} cy={280} r={60} fill="#FFF3C8" /><circle cx={884} cy={262} r={52} fill="#2A3670" />{[[120, 200], [300, 320], [520, 160], [700, 400], [980, 520], [200, 560]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={4} fill="#FFFFFF" />)}</g>
    <Birds f={f} at={s16} y={260} n={3} speed={6} />
    <path d="M0 980 Q300 880 600 960 T1080 930 V1920 H0Z" fill="#9AD6A8" /><path d="M0 1200 Q400 1120 1080 1190 V1920 H0Z" fill="#6FC08A" />
    <rect x={0} y={0} width={1080} height={1920} fill="#1A2048" opacity={0.35 * night} />
    <Windmill x={980} y={980} s={0.5} f={f} at={s16} />
    {/* the three assets, each on its word */}
    <CoinTree x={220} y={1100} s={0.95} g={g} fruit={clamp01((f - generate) / 30) + (f >= investments + 10 ? 0.4 : 0)} />
    <LittleShop x={540} y={1150} s={0.8} o={clamp01(spring(f, businesses, 12))} />
    <RentHouse x={860} y={1100} s={0.8} o={clamp01(spring(f, property, 12))} lit={night} />
    {f >= businesses + 8 && <Cast who="guest" pose={act(f, [[businesses + 8, 'walkA', 'smiling'], [businesses + 14, 'walkB', 'smiling'], [businesses + 20, 'hold', 'smiling']])} at={P(lerp(380, 470, clamp01((f - businesses - 8) / 16)), 1160, 0.6)} f={f} o={1 - night} />}
    <Mailbox x={1000} y={1160} s={0.8} />
    {/* coin flows from each asset to the jar in the middle foreground */}
    {flows.map((a, k) => { const sp = src[k % 3]; if (f < sp.at) return null; const t = clamp01((f - a) / 18); return t > 0 && t < 1 ? <Coin key={k} {...arc({ x: sp.x, y: sp.y - 160 }, { x: 680, y: 1430 }, t, 200)} s={0.8} spin={t * 8} /> : null })}
    <g transform="translate(680 1560)"><Shadow x={0} y={6} rx={110} /><path d="M-80 -150 L80 -150 L94 0 L-94 0Z" fill={TEAL_L} fillOpacity={0.6} stroke={INK} strokeWidth={5} />
      <rect x={-74} y={-30 - 90 * clamp01((f - generate) / 90)} width={148} height={20 + 90 * clamp01((f - generate) / 90)} rx={8} fill={AMB} opacity={0.9} /><rect x={-94} y={-172} width={188} height={26} rx={10} fill={COR} stroke={INK} strokeWidth={4} /></g>
    {/* a hammock between two posts: you lie back in the day, asleep at night */}
    <g transform="translate(260 1560)"><rect x={-180} y={-260} width={16} height={260} fill={WOOD_D} stroke={INK} strokeWidth={3} /><rect x={164} y={-260} width={16} height={260} fill={WOOD_D} stroke={INK} strokeWidth={3} />
      <path d="M-164 -230 Q0 -90 164 -230" stroke={COR} strokeWidth={30} fill="none" /><path d="M-164 -230 Q0 -90 164 -230" stroke={INK} strokeWidth={4} fill="none" /></g>
    {f < generate ? <Cast who="hero" pose={act(f, [[s16, 'point', 'smiling'], [businesses, 'pointUp', 'smiling']])} at={P(110, 1600, 0.9)} f={f} />
      : <Cast who="hero" pose={act(f, [[generate, 'sit', 'smiling'], [beyond, 'sit', 'neutral']])} at={P(260, 1420, 0.9)} f={f} shadow={false} />}
    {f >= beyond + 10 && [0, 1, 2].map((i) => { const t = clamp01(((f - beyond - 10 - i * 10) % 30) / 30); return <path key={i} d="M0 0 h22 l-22 26 h22" transform={`translate(${330 + t * 50 + i * 20} ${1120 - t * 80 - i * 30}) scale(${1 + i * 0.2})`} stroke={CREAM} strokeWidth={5} fill="none" opacity={1 - t} /> })}
    <Flowers x={60} y={1680} s={1.2} /><Flowers x={1000} y={1700} s={1.1} seed={3} />
    <Grade id="wc-g" tint="#FFE8B0" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 4: two people, the same salary — two identical envelopes, then a fork in the road to very different places
const Fork: React.FC<{ f: number; s17: number; two: number; same: number; different: number; next: number }> = ({ f, s17, two, same, different, next }) => {
  const split = easeInOut(clamp01((f - different + 6) / 32))
  return <Shot cam={push(f, s17, next, 540, 1000, 1.02, 1.07)}>
    <defs><linearGradient id="wd-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FD6F5" /><stop offset="1" stopColor="#FFF3DC" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#wd-s)" />
    <Birds f={f} at={s17} y={200} n={3} />
    {/* left far: a small grey rainy shack; right far: a sunny house with a coin tree */}
    <g opacity={0.4 + 0.6 * split}>
      <g transform="translate(200 860)"><ellipse cx={0} cy={-260} rx={160} ry={60} fill={STEEL} /><ellipse cx={60} cy={-290} rx={110} ry={50} fill={STEEL_D} />{[-80, -30, 20, 70].map((rx, i) => <path key={i} d={`M${rx} -200 l-10 50`} stroke={TEAL_L} strokeWidth={4} opacity={split} />)}
        <Block x={-90} y={-110} w={180} h={110} c={STEEL} r={6} /><path d="M-110 -106 L0 -170 L110 -106Z" fill={STEEL_D} stroke={INK} strokeWidth={5} /></g>
      <g transform="translate(860 840)"><circle cx={120} cy={-260} r={60} fill="#FFF1A8" /><RentHouse x={0} y={0} s={0.55} /><CoinTree x={-150} y={0} s={0.5} g={1} /></g>
    </g>
    <path d="M0 900 Q300 820 540 880 T1080 860 V1920 H0Z" fill="#9AD6A8" />
    {/* the forked path */}
    <path d="M540 1920 L540 1300 Q520 1100 220 900" stroke={CREAM_D} strokeWidth={110} fill="none" strokeLinecap="round" />
    <path d="M540 1300 Q560 1100 860 880" stroke={CREAM_D} strokeWidth={110} fill="none" strokeLinecap="round" />
    <g transform="translate(540 1240)"><rect x={-8} y={-260} width={16} height={260} fill={WOOD_D} stroke={INK} strokeWidth={4} />
      <path d="M-10 -240 H-170 L-200 -210 L-170 -180 H-10Z" fill={STEEL} stroke={INK} strokeWidth={4} /><path d="M10 -170 H170 L200 -140 L170 -110 H10Z" fill={MINT} stroke={INK} strokeWidth={4} /></g>
    <Fence x={0} y={1340} w={300} s={0.7} /><Fence x={800} y={1340} w={300} s={0.7} />
    <Flowers x={120} y={1600} s={1.2} /><Flowers x={960} y={1620} s={1.2} seed={2} />
    {/* the two of you, same envelope each */}
    <Cast who="guest" pose={act(f, [[s17, 'idle', 'neutral'], [two, 'holdUp', 'smiling'], [different, 'walkA', 'neutral']])} at={P(lerp(400, 300, split), lerp(1600, 1500, split), 1.05)} f={f} />
    <Cast who="hero" pose={act(f, [[s17, 'idle', 'neutral'], [two, 'holdUp', 'smiling'], [different, 'walkB', 'smiling']])} at={P(lerp(680, 780, split), lerp(1600, 1500, split), 1.05)} f={f} flip />
    <g opacity={pop(f, same, 6) * (1 - split * 0.4)}><Pay x={lerp(400, 300, split)} y={1000 - split * 90} s={0.55} rot={-6} label="SAME" /></g>
    <g opacity={pop(f, same + 3, 6) * (1 - split * 0.4)}><Pay x={lerp(680, 780, split)} y={1000 - split * 90} s={0.55} rot={6} label="SAME" /></g>
    <Grade id="wd-g" tint="#FFF0D0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 5: one spends everything — a shopping street, bag after bag, a new phone, then a flat empty envelope
const Spender: React.FC<{ f: number; s18: number; spends: number; everything: number; earn: number; next: number }> = ({ f, s18, spends, everything, earn, next }) => {
  const bags = [[spends, COR], [spends + 6, TEAL], [everything, PLUM], [everything + 6, AMB]] as const
  return <Shot cam={push(f, s18, next, 540, 1000, 1.04, 1.1)}>
    <defs><linearGradient id="we-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC8A8" /><stop offset="1" stopColor="#FFF0E0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1340} fill="url(#we-s)" />
    {[[0, 360, 280, PLUM_L], [270, 300, 270, AMB_L], [530, 420, 260, TEAL_L], [780, 340, 300, COR_L]].map(([x, y, w, c], i) => <g key={i}><Block x={Number(x)} y={Number(y)} w={Number(w)} h={1340 - Number(y)} c={String(c)} r={6} />
      {Array.from({ length: 3 }, (_, r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={Number(x) + 30 + k * (Number(w) / 2 - 10)} y={Number(y) + 60 + r * 150} width={Number(w) / 2 - 50} height={100} rx={8} fill="#FFFFFF" opacity={0.55} stroke={INK} strokeWidth={3} />))}</g>)}
    {[[0, 280, COR], [270, 270, MINT], [530, 260, PLUM], [780, 300, TEAL]].map(([x, w, c], i) => <Shopfront key={i} x={Number(x)} y={1320} w={Number(w)} c={String(c)} />)}
    <rect x={0} y={1330} width={1080} height={590} fill="#D8D2DE" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 150} 1340 l-60 580`} stroke="#BDB4C6" strokeWidth={5} />)}
    <rect x={0} y={1320} width={1080} height={22} fill={CREAM} stroke={INK} strokeWidth={4} />
    <StreetLamp x={1000} y={1360} s={0.9} /><Planter x={80} y={1360} s={0.8} c={COR} /><Pigeon x={880} y={1720} f={f} at={s18} />
    <Cast who="guest" pose={act(f, [[s18, 'walkA', 'smiling'], [spends, 'celebrate', 'smiling'], [everything, 'holdUp', 'smiling'], [earn, 'emptyPockets', 'shocked']])} at={P(500, 1580, 1.2)} f={f} />
    {/* shopping bags pop around the spender's feet, spaced out in a row */}
    {bags.map(([a, c], i) => { const t = clamp01(spring(f, a, 10)); return t > 0 ? <g key={i} transform={`translate(${[300, 380, 640, 720][i]} 1580) scale(${t})`}><path d="M-44 -100 H44 L50 0 H-50Z" fill={c} stroke={INK} strokeWidth={4} /><path d="M-20 -100 q20 -40 40 0" stroke={INK} strokeWidth={5} fill="none" /></g> : null })}
    {/* the envelope turns inside out: empty */}
    <g opacity={pop(f, earn, 6)} transform={`translate(760 940) rotate(${wob(f, earn, 10, 20)})`}><Pay x={0} y={0} s={0.8} label="EMPTY" /><path d="M-60 -90 l20 -30 M0 -100 v-36 M60 -90 l-20 -30" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>
    <Grade id="we-g" tint="#FFD8C0" tintO={0.05} vig={0.28} />
  </Shot>
}

// # shot 6: the other gradually acquires assets — month after month you plant one more: a sapling row, then a shop and a house
const Gradual: React.FC<{ f: number; s19: number; gradually: number; income: number; acquire: number; assets: number; next: number }> = ({ f, s19, gradually, income, acquire, assets, next }) => {
  const plots = [0, 1, 2, 3]
  const planted = (i: number) => gradually + i * 8
  return <Shot cam={push(f, s19, next, 540, 1000, 1.02, 1.07)}>
    <defs><linearGradient id="wf-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC8FF" /><stop offset="1" stopColor="#FFF3D8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#wf-s)" />
    <circle cx={160} cy={260} r={80} fill="#FFF1A8" /><Birds f={f} at={s19} y={220} n={3} dir={-1} />
    {[[260, 420, 1], [760, 330, 1.2], [520, 560, 0.8]].map(([cx, cy, sc], i) => <g key={i} fill="#FFFFFF" opacity={0.92} transform={`translate(${cx} ${cy}) scale(${sc})`}><ellipse rx={120} ry={34} /><ellipse cx={46} cy={-24} rx={70} ry={32} /><ellipse cx={-44} cy={-14} rx={54} ry={26} /></g>)}
    <path d="M0 860 Q260 760 560 840 T1080 800 V1000 H0Z" fill="#B8E2C0" />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${60 + i * 125} ${880 - (i % 3) * 14})`}><rect x={-5} y={-30} width={10} height={30} fill={WOOD_D} /><circle cy={-50} r={30} fill={i % 2 ? MINT_D : MINT} stroke={INK} strokeWidth={3} /></g>)}
    <path d="M0 960 Q300 860 600 940 T1080 900 V1920 H0Z" fill="#9AD6A8" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M0 ${1000 + i * 40} Q540 ${960 + i * 40} 1080 ${990 + i * 40}`} stroke={i % 2 ? '#86CC96' : '#A8DEB2'} strokeWidth={18} fill="none" />)}
    <path d="M0 1240 H1080 V1920 H0Z" fill="#6FC08A" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 120 - 40} 1920 L${i * 110 + 20} 1240`} stroke="#62B07C" strokeWidth={10} />)}
    <path d="M540 1920 Q520 1700 560 1560" stroke={CREAM_D} strokeWidth={70} fill="none" strokeLinecap="round" />
    {/* a garden shed with a watering can and a wheelbarrow */}
    <g transform="translate(980 1240)"><Block x={-90} y={-190} w={180} h={190} c={COR_L} r={8} /><path d="M-110 -186 L0 -260 L110 -186Z" fill={TEAL} stroke={INK} strokeWidth={5} /><rect x={-30} y={-110} width={60} height={110} fill={WOOD_D} stroke={INK} strokeWidth={4} /></g>
    {/* far hill: the shop and house appear on "acquire" / "assets" */}
    <LittleShop x={300} y={960} s={0.5} o={clamp01(spring(f, acquire, 12))} />
    <RentHouse x={780} y={940} s={0.5} o={clamp01(spring(f, assets, 12))} />
    <Fence x={0} y={1250} w={1080} s={0.6} />
    {/* month flags + four plots in a row, each tree older than the next */}
    {plots.map((i) => { const x = 180 + i * 240, a = planted(i), g = clamp01((f - a) / 30) * lerp(1, 0.4, i / 3)
      return <g key={i}>
        <ellipse cx={x} cy={1500} rx={100} ry={26} fill={WOOD_D} stroke={INK} strokeWidth={4} />
        {f >= a && <CoinTree x={x} y={1500} s={0.6} g={0.1 + g * 0.9} fruit={g} />}
        <g transform={`translate(${x - 90} 1640)`} opacity={pop(f, a, 6)}><rect x={-4} y={-90} width={8} height={90} fill={WOOD_D} /><path d="M4 -90 H70 L58 -70 L70 -50 H4Z" fill={[COR, AMB, TEAL, PLUM][i]} stroke={INK} strokeWidth={3} /></g>
      </g> })}
    {/* you, walking along the row dropping one coin into each new plot */}
    {plots.map((i) => { const a = planted(i) - 6, t = clamp01((f - a) / 8); return t > 0 && t < 1 ? <Coin key={i} {...arc({ x: 180 + i * 240 - 60, y: 1300 }, { x: 180 + i * 240, y: 1490 }, t, 80)} s={0.8} spin={t * 6} /> : null })}
    <Cast who="hero" pose={act(f, [[s19, 'hold', 'smiling'], [gradually, 'walkA', 'smiling'], [gradually + 6, 'offer', 'smiling'], [income, 'walkB', 'smiling'], [acquire, 'pointUp', 'smiling'], [assets, 'fistPump', 'smiling']])} at={P(lerp(120, 840, clamp01((f - gradually) / 40)), 1620, 1.0)} f={f} />
    <Butterfly f={f} at={s19} x={300} y={1200} />
    <Grade id="wf-g" tint="#FFF0C8" tintO={0.04} vig={0.26} />
  </Shot>
}

// ============================================================ WEALTH piece (s14–s19)
const NineWealth: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), earning = c('s14:earning'), building = c('s14:building'), important = c('s14:important')
  const s15 = c('s15'), pays = c('s15:pays'), today = c('s15:today')
  const s16 = c('s16'), assets = c('s16:assets'), investments = c('s16:investments'), businesses = c('s16:businesses'), property = c('s16:property'), generate = c('s16:generate'), beyond = c('s16:beyond')
  const s17 = c('s17'), two = c('s17:two'), same = c('s17:same'), different = c('s17:different')
  const s18 = c('s18'), spends = c('s18:spends'), everything = c('s18:everything'), earn = c('s18:earn')
  const s19 = c('s19'), gradually = c('s19:gradually'), income = c('s19:income'), acquire = c('s19:acquire'), assets2 = c('s19:assets'), end = c('s20')
  const shot = cut(f, [[s14, 'split'], [s15, 'today'], [s16, 'assets'], [s17, 'fork'], [s18, 'spend'], [s19, 'grad']] as [number, string][])
  if (shot === 'split') return <Split f={f} s14={s14} earning={earning} building={building} important={important} next={s15} />
  if (shot === 'today') return <Today f={f} s15={s15} pays={pays} today={today} next={s16} />
  if (shot === 'assets') return <Assets f={f} s16={s16} assets={assets} investments={investments} businesses={businesses} property={property} generate={generate} beyond={beyond} next={s17} />
  if (shot === 'fork') return <Fork f={f} s17={s17} two={two} same={same} different={different} next={s18} />
  if (shot === 'spend') return <Spender f={f} s18={s18} spends={spends} everything={everything} earn={earn} next={s19} />
  return <Gradual f={f} s19={s19} gradually={gradually} income={income} acquire={acquire} assets={assets2} next={end} />
}

export const NINE_WEALTH = [
  makePiece('nine-wealth', '9-to-5 income vs wealth: a split screen of you at a night desk earning an INCOME envelope versus you laying brick rows of a small house on a sunny plot; at a morning café you pay over the counter and get your coffee under a TODAY calendar; on a hill the coin-seed grows into a coin tree, a little OPEN shop pops up with a customer, a rented house appears, coins arc from all three into a jar and keep coming at night while you lie in a hammock; two people hold up identical SAME envelopes then walk apart at a fork toward a grey rainy shack and a sunny house; the spender walks a shopping street as bags pop round their feet and the envelope turns out EMPTY; you walk a row of four plots planting one coin tree each month while a shop and a house appear on the hill',
    { canvas: 'tall', mood: 'light', Component: NineWealth,
      beats: [...beat('s14', ['', 'earning', 'building', 'important']), ...beat('s15', ['', 'pays', 'today']), ...beat('s16', ['', 'assets', 'investments', 'businesses', 'property', 'generate', 'beyond']), ...beat('s17', ['', 'two', 'same', 'different']), ...beat('s18', ['', 'spends', 'everything', 'earn']), ...beat('s19', ['', 'gradually', 'income', 'acquire', 'assets'])],
      scenes: [
        S('s14', 'split earn vs build', ['night office', 'desk', 'income envelope', 'sunny plot', 'brick house', 'fence', 'flowers']),
        S('s15', 'cafe counter today', ['cafe counter', 'espresso machine', 'pastry case', 'barista', 'shelves', 'bunting', 'today calendar']),
        S('s16', 'asset hill', ['coin tree', 'little shop', 'rented house', 'coin jar', 'hammock', 'windmill', 'night sky']),
        S('s17', 'fork in the road', ['forked path', 'signpost', 'rainy shack', 'sunny house', 'two envelopes', 'fences']),
        S('s18', 'shopping street', ['shopfronts', 'shopping bags', 'empty envelope', 'street lamp', 'pigeon']),
        S('s19', 'planting row', ['four plots', 'coin trees', 'month flags', 'shop', 'house', 'fence']),
      ], sfx: [] }),
]
