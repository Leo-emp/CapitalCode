// ============================================================
// STORY SHORT — "Why Your Coffee Shop Gives You a Free Stamp Card"
// (2026-11-20, job 20261120-2211, owner-approved script, Andrew -5%).
// Style: "you" story (owner's 4 styles). Own art direction: a warm
// specialty café — terracotta walls, sage green, espresso wood, brass
// lamps, cream paper. Rich, clean, premium (owner 2026-11-20: "rich,
// clean premium look. i dont like empty scenes"; lively, not messy;
// background people only when the story needs them).
// Sourced: Kivetz, Urminsky & Zheng 2006 (JMR) — Columbia campus café,
// buy-10-get-1, 12-box card with 2 bonus stamps finished in 12.7 vs
// 15.6 days, buying speeds up near the reward, resets after it; Hull 1934.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { getPose, type Pose } from '../../rig/pose'
import { makePiece, type PieceProps } from '../registry'
import {
  act, BigHand, camAt, Cast, Cone, cut, FLOOR, Frame, Grade, handOf, HERO_S, LightPool, Pill as KPill, Planks, Rays, Shot, Soft, Steam, SW, SH, Tag, walking, type At,
} from '../story/kit'
import { Pendant } from '../storybuffet/storybuffet'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const HERO = (x: number, y = FLOOR, scale = HERO_S): At => ({ x, y, scale })
// # every label sits in a clear strip at the top (y 150) unless placed elsewhere — never over the menu or shelves
// # owner 2026-11-21: no label text at the top of the screen — the pictures + voice carry it

// ------------------------------------------------------------ palette
const P = {
  wallTop: '#C9674A', wallBot: '#E9A27A', cream: '#FFF4E2', paper: '#FBEBD2', ink: '#5A2E1A', espresso: '#4A2A1A', wood: '#8A5232', woodL: '#A8693E',
  sage: '#7FAF8A', sageD: '#5A8A66', brass: '#E2B04A', red: '#D9473A', tile: '#F3DCC0', tileB: '#E8C9A4',
}

// ============================================================ shared props
// # the stamp card: cream card, brown border, a grid of boxes; stamped boxes show a red coffee-cup stamp that thumps in
export const StampCard: React.FC<{ x: number; y: number; s?: number; r?: number; boxes: 10 | 12; stamps: number[]; f: number; cross?: number; glow?: number; label?: boolean }> = ({ x, y, s = 1, r = 0, boxes, stamps, f, cross = 0, glow = 0, label = true }) => {
  const cols = boxes === 12 ? 6 : 5, W = cols * 96 + 60, H = 2 * 96 + 150
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {glow > 0 && <rect x={-W / 2 - 24} y={-H / 2 - 24} width={W + 48} height={H + 48} rx={44} fill="#FFE08A" opacity={0.45 * glow} />}
      <rect x={-W / 2 + 8} y={-H / 2 + 14} width={W} height={H} rx={26} fill="#000" opacity={0.16} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={26} fill={P.cream} stroke={P.ink} strokeWidth={6} />
      <rect x={-W / 2 + 14} y={-H / 2 + 14} width={W - 28} height={H - 28} rx={18} fill="none" stroke={P.ink} strokeWidth={2} strokeDasharray="10 8" opacity={0.5} />
      {/* # the shop's little cup logo + the deal, printed on the card */}
      <g transform={`translate(${-W / 2 + 60} ${-H / 2 + 52})`}><path d="M-18 -14 L18 -14 L14 18 L-14 18 Z" fill={P.ink} /><path d="M18 -6 q14 0 12 12 q-2 10 -14 8" stroke={P.ink} strokeWidth={5} fill="none" /></g>
      {label && <text x={-W / 2 + 104} y={-H / 2 + 66} fill={P.ink} style={{ font: '800 38px "Inter"', letterSpacing: 1 }}>BUY 10 · GET 1 FREE</text>}
      {Array.from({ length: boxes }, (_, i) => {
        const bx = -W / 2 + 30 + (i % cols) * 96 + 48, by = -H / 2 + 112 + Math.floor(i / cols) * 96 + 48
        const at = stamps[i]
        const k = at === undefined ? 0 : on(f, at, 6)
        const thump = at === undefined ? 1 : 1 + 0.5 * (1 - easeOut(span(f, at, at + 7)))
        return (
          <g key={i}>
            <rect x={bx - 40} y={by - 40} width={80} height={80} rx={14} fill="#FFFFFF" stroke={P.ink} strokeWidth={3} opacity={0.95} />
            {k > 0 && <g opacity={k} transform={`translate(${bx} ${by}) scale(${thump}) rotate(${-12 + (i % 3) * 9})`}>
              <circle r={32} fill="none" stroke={P.red} strokeWidth={5} />
              <path d="M-14 -10 L14 -10 L11 14 L-11 14 Z" fill={P.red} /><path d="M14 -4 q10 0 8 9 q-2 7 -10 6" stroke={P.red} strokeWidth={4} fill="none" />
            </g>}
            {/* # the bonus stamps get crossed out when "12 minus 2" is said */}
            {cross > 0 && at !== undefined && i < 2 && <path d={`M${bx - 44} ${by + 44} L${bx - 44 + 88 * cross} ${by + 44 - 88 * cross}`} stroke="#2A6ACF" strokeWidth={10} strokeLinecap="round" />}
          </g>
        )
      })}
    </g>
  )
}

// # a coffee cup with the café's sleeve (on a saucer when `saucer`)
const Coffee: React.FC<{ x: number; y: number; s?: number; saucer?: boolean; lid?: boolean }> = ({ x, y, s = 1, saucer, lid = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {saucer && <ellipse cx={0} cy={4} rx={70} ry={14} fill="#FFFFFF" stroke="#D8C8B0" strokeWidth={3} />}
    <path d="M-40 -110 L40 -110 L30 0 L-30 0 Z" fill="#FFFFFF" stroke="#D8C8B0" strokeWidth={3} />
    <path d="M-37 -78 L37 -78 L34 -42 L-34 -42 Z" fill={P.sage} />
    <circle cx={0} cy={-60} r={10} fill={P.cream} />
    {lid && <><rect x={-46} y={-126} width={92} height={18} rx={8} fill={P.espresso} /><rect x={-30} y={-138} width={60} height={14} rx={6} fill={P.espresso} /></>}
  </g>
)

// # the café interior: terracotta wall with shelves of beans + cups, a chalk menu of drawn icons, brass pendants,
// # a big window with the morning street, the espresso machine and pastry case on a wood counter.
const CAFE_TOP = 1180
const Cafe: React.FC<{ id: string; f: number; light?: 'morning' | 'warm'; counter?: boolean; children?: React.ReactNode }> = ({ id, light = 'morning', counter = true, children }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.wallTop} /><stop offset="1" stopColor={P.wallBot} /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-w)`} />
    {/* # subtle brick texture on the wall */}
    {Array.from({ length: 16 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}-${c}`} x={c * 130 + (r % 2) * 65 - 30} y={r * 64 + 40} width={120} height={54} rx={6} fill="#FFFFFF" opacity={0.05} />))}
    {/* # big window onto the street */}
    <rect x={620} y={300} width={400} height={560} rx={16} fill={P.espresso} />
    <rect x={640} y={320} width={360} height={520} fill={light === 'morning' ? '#BFE6F5' : '#F7C98A'} />
    {[[660, 600, 90, 240, '#E9B48A'], [760, 510, 110, 330, '#D98F6A'], [880, 630, 100, 210, '#F2C9A0']].map(([x, y, w, h, c], k) => <g key={k}><rect x={+x} y={+y} width={+w} height={+h} fill={String(c)} />
      {Array.from({ length: 6 }, (_, j) => <rect key={j} x={+x + 14 + (j % 2) * (+w / 2)} y={+y + 24 + Math.floor(j / 2) * 70} width={22} height={30} rx={3} fill="#FFFFFF" opacity={0.7} />)}</g>)}
    <rect x={816} y={320} width={10} height={520} fill={P.espresso} /><rect x={640} y={570} width={360} height={10} fill={P.espresso} />
    <Rays id={`${id}-r`} x={700} y={300} angle={-28} len={1300} n={4} color="#FFF1C8" o={light === 'morning' ? 0.14 : 0.08} />
    {/* # shelves: bean bags, cup stacks, a plant */}
    {[600, 790].map((y, k) => <g key={y}><rect x={50} y={y} width={500} height={18} rx={6} fill={P.wood} /><rect x={50} y={y + 18} width={500} height={8} fill="#000" opacity={0.12} />
      {[0, 1, 2].map((j) => <g key={j} transform={`translate(${110 + j * 120 + k * 30} ${y})`}><path d="M-34 0 L-30 -96 Q0 -110 30 -96 L34 0 Z" fill={['#B97A4A', '#8A5232', '#D9A06A'][(j + k) % 3]} /><rect x={-22} y={-64} width={44} height={30} rx={4} fill={P.cream} opacity={0.9} /></g>)}
      <g transform={`translate(${470 - k * 40} ${y})`}>{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={0} cy={-12 - j * 16} rx={34} ry={10} fill="#FFFFFF" stroke="#D8C8B0" strokeWidth={2} />)}</g></g>)}
    <g transform="translate(500 600)"><rect x={-30} y={-60} width={60} height={60} rx={10} fill={P.sageD} />{[-24, 0, 24].map((d) => <ellipse key={d} cx={d} cy={-96} rx={18} ry={44} fill={P.sage} transform={`rotate(${d} ${d} -70)`} />)}</g>
    {/* # chalk menu with drawn cups (no text list) */}
    <rect x={60} y={250} width={500} height={200} rx={14} fill="#2E2A26" stroke={P.wood} strokeWidth={12} />
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${150 + k * 160} 370)`} opacity={0.9}><path d="M-34 -50 L34 -50 L26 20 L-26 20 Z" fill="none" stroke="#FFFFFF" strokeWidth={5} /><path d="M34 -36 q20 0 16 22 q-4 14 -22 12" stroke="#FFFFFF" strokeWidth={5} fill="none" />
      <path d={`M-14 -64 q-8 -14 0 -28 M10 -64 q-8 -14 0 -28`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.7} /><circle cx={0} cy={56} r={14} fill={['#F2C14E', '#7FAF8A', '#E9A27A'][k]} /></g>)}
    <Pendant id={`${id}-p1`} x={250} y={760} to={CAFE_TOP + 40} spread={420} color="#FFE2A8" />
    <Pendant id={`${id}-p2`} x={830} y={880} to={CAFE_TOP + 40} spread={420} color="#FFE2A8" />
    {/* # floor tiles */}
    <rect y={CAFE_TOP} width={SW} height={SH - CAFE_TOP} fill={P.tile} />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 12 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}-${c}`} x={c * 96} y={CAFE_TOP + r * 70} width={96} height={70} fill={P.tileB} opacity={0.8} />))}
    {counter && <CafeCounter id={id} />}
    {children}
  </g>
)
// # the counter: espresso wood front with panels, a sage top, the espresso machine, grinder and pastry case
const COUNTER_TOP = 1240
const CafeCounter: React.FC<{ id: string }> = ({ id }) => (
  <g>
    {/* # the espresso machine + grinder behind the counter line */}
    <g transform="translate(820 1240)">
      <rect x={-150} y={-230} width={300} height={230} rx={22} fill="#C8CDD2" /><rect x={-150} y={-230} width={300} height={44} rx={18} fill="#A8AEB4" />
      <rect x={-130} y={-170} width={260} height={110} rx={12} fill={P.red} /><circle cx={-60} cy={-115} r={22} fill="#FFFFFF" opacity={0.85} /><circle cx={60} cy={-115} r={22} fill="#FFFFFF" opacity={0.85} />
      {[-60, 60].map((x) => <rect key={x} x={x - 12} y={-60} width={24} height={34} rx={6} fill="#3A3A3A" />)}
      <g transform="translate(-230 0)"><path d="M-40 -170 L40 -170 L28 -230 L-28 -230 Z" fill={P.espresso} /><rect x={-34} y={-170} width={68} height={170} rx={10} fill="#3A3A3A" /></g>
    </g>
    {/* # pastry case at the left end */}
    <g transform="translate(200 1240)">
      <rect x={-150} y={-150} width={300} height={150} rx={14} fill="#FFFFFF" opacity={0.35} stroke="#FFFFFF" strokeWidth={4} />
      {[-90, -30, 30, 90].map((x, k) => <g key={x} transform={`translate(${x} -40)`}><ellipse rx={26} ry={16} fill={['#E8A84A', '#C97A3A', '#F2C97A', '#B9663A'][k]} /><path d="M-16 -4 q16 -12 32 0" stroke="#FFF1C8" strokeWidth={4} fill="none" /></g>)}
      {[-60, 30].map((x) => <circle key={x} cx={x} cy={-100} r={22} fill="#D9473A" opacity={0.8} />)}
    </g>
    <rect x={0} y={COUNTER_TOP} width={SW} height={36} rx={6} fill={P.sageD} />
    <rect x={0} y={COUNTER_TOP + 36} width={SW} height={420} fill={P.wood} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={k * 180 + 20} y={COUNTER_TOP + 70} width={140} height={340} rx={10} fill={P.woodL} /><rect x={k * 180 + 34} y={COUNTER_TOP + 84} width={112} height={312} rx={8} fill={P.wood} opacity={0.6} /></g>)}
    <rect x={0} y={COUNTER_TOP + 456} width={SW} height={20} fill="#000" opacity={0.18} />
    <LightPool id={`${id}-ct`} x={540} y={COUNTER_TOP + 6} rx={520} ry={30} color="#FFF1C8" o={0.3} />
  </g>
)
// # the barista (our 'owner' cast: green shirt, cream apron) stands behind the counter — feet hidden by the counter
const baristaAt = (x: number): At => ({ x, y: COUNTER_TOP + 330, scale: HERO_S })
// # the café front from the street: brick, a sage awning, the big window full of warm light, a door with a bell, a sign
const CafeFront: React.FC<{ id: string; sky?: 'dawn' | 'day' | 'dusk'; children?: React.ReactNode }> = ({ id, sky = 'day', children }) => {
  const s = { dawn: ['#F7B98A', '#FFE2C0'], day: ['#8ED2F2', '#D8F1FF'], dusk: ['#C97AA8', '#FFC08A'] }[sky]
  return (
    <g>
      <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s[0]} /><stop offset="1" stopColor={s[1]} /></linearGradient></defs>
      <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
      {/* # neighbouring buildings */}
      <rect x={-40} y={300} width={260} height={1300} fill="#B9A08A" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={10 + (k % 2) * 110} y={360 + Math.floor(k / 2) * 230} width={70} height={130} rx={6} fill="#F7E7CF" opacity={0.85} />)}
      <rect x={860} y={380} width={260} height={1220} fill="#9AA8B8" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={900 + (k % 2) * 110} y={440 + Math.floor(k / 2) * 230} width={70} height={130} rx={6} fill="#EAF2F8" opacity={0.85} />)}
      {/* # the café: brick facade */}
      <rect x={180} y={420} width={720} height={1180} fill="#B2553C" />
      {Array.from({ length: 18 }, (_, r) => Array.from({ length: 7 }, (_, c) => <rect key={`${r}-${c}`} x={190 + c * 104 + (r % 2) * 52 - 26} y={430 + r * 64} width={96} height={54} rx={4} fill="#C9674A" opacity={0.55} />))}
      {/* # sign board with a cup */}
      <rect x={330} y={470} width={420} height={120} rx={20} fill={P.espresso} stroke={P.brass} strokeWidth={8} />
      <g transform="translate(540 532)"><path d="M-34 -26 L34 -26 L26 30 L-26 30 Z" fill={P.cream} /><path d="M34 -14 q22 0 18 22 q-4 16 -22 12" stroke={P.cream} strokeWidth={8} fill="none" /></g>
      {/* # awning */}
      <path d="M160 700 L920 700 L960 820 L120 820 Z" fill={P.sage} />
      {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${160 + k * 95} 700 L${208 + k * 95} 700 L${214 + k * 105 - k * 2} 820 L${120 + k * 105} 820 Z`} fill={P.cream} opacity={k % 2 ? 0 : 0.85} />)}
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${120 + k * 105} 820 q52 40 105 0`} fill={k % 2 ? P.cream : P.sage} />)}
      {/* # window (warm inside) + door with a bell */}
      <rect x={220} y={880} width={420} height={480} rx={12} fill={P.espresso} /><rect x={238} y={898} width={384} height={444} fill="#FFD9A0" />
      <LightPool id={`${id}-in`} x={430} y={1120} rx={170} ry={200} color="#FFFFFF" o={0.35} />
      {[300, 420, 540].map((x) => <g key={x}><line x1={x} y1={898} x2={x} y2={960} stroke={P.espresso} strokeWidth={3} /><ellipse cx={x} cy={968} rx={26} ry={10} fill={P.brass} /></g>)}
      <rect x={250} y={1250} width={360} height={20} fill={P.wood} />
      {[290, 380, 470, 560].map((x, k) => <Coffee key={x} x={x} y={1250} s={0.45} lid={k % 2 === 0} />)}
      <rect x={680} y={900} width={190} height={660} rx={10} fill={P.espresso} /><rect x={700} y={920} width={150} height={300} rx={8} fill="#FFD9A0" opacity={0.9} />
      <circle cx={840} cy={1260} r={12} fill={P.brass} /><path d="M690 890 q20 -40 40 0" stroke={P.brass} strokeWidth={6} fill="none" /><circle cx={710} cy={900} r={14} fill={P.brass} />
      {/* # pavement + planters */}
      <rect y={1560} width={SW} height={SH - 1560} fill="#CFC4B6" /><rect y={1560} width={SW} height={20} fill="#B8AC9C" />
      {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 160} y={1640} width={6} height={280} fill="#B8AC9C" opacity={0.6} />)}
      {[150, 940].map((x) => <g key={x} transform={`translate(${x} 1580)`}><rect x={-60} y={-90} width={120} height={90} rx={12} fill={P.sageD} />{[-36, -8, 20, 44].map((d, k) => <circle key={k} cx={d} cy={-110 - (k % 2) * 30} r={34} fill={k % 2 ? P.sage : '#6CA478'} />)}</g>)}
      {children}
    </g>
  )
}

// ============================================================ 1: the hook (s1–s3)
const StHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), coffee = c('s1:coffee'), slides = c('s1:slides'), card = c('s1:card')
  const s2 = c('s2'), ten = c('s2:ten'), free = c('s2:free'), stamped = c('s2:stamped'), two = c('s2:two'), boxes = c('s2:boxes')
  const s3 = c('s3'), right = c('s3:right')
  const shot = cut(f, [[s1, 'counter'], [s2, 'card'], [s3, 'nice']])
  if (shot === 'counter' || shot === 'nice') {
    // # Monday: you walk up to the counter, the barista sets your coffee down, then slides a stamp card across
    const w = walking(f, s1 - 20, coffee, 120, 330, 'smiling')
    const pose = shot === 'nice' ? act(f, [[s3, 'thumbsUp', 'smiling']]) : (w.pose ?? act(f, [[coffee, 'idle', 'smiling'], [card, 'receive', 'smiling']]))
    const barista = shot === 'nice' ? act(f, [[s3, 'present', 'smiling']]) : act(f, [[s1, 'idle', 'smiling'], [coffee - 6, 'offer', 'smiling'], [slides, 'push', 'smiling'], [card + 10, 'idle', 'smiling']])
    const slide = easeInOut(span(f, slides, card + 8))
    const cam = shot === 'nice' ? camAt(f, [[s3, 540, 1000, 1.12]], 1) : camAt(f, [[s1, 540, 960, 1], [slides, 560, 1060, 1.1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Cafe id="sth" f={f}>
            <Cast who="owner" pose={barista} at={baristaAt(700)} f={f} shadow={false} />
            {/* # the counter top in front of the barista: coffee + the card sliding toward you */}
            <rect x={0} y={COUNTER_TOP} width={SW} height={36} rx={6} fill={P.sageD} />
            <rect x={0} y={COUNTER_TOP + 36} width={SW} height={420} fill={P.wood} />
            {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 180 + 20} y={COUNTER_TOP + 70} width={140} height={340} rx={10} fill={P.woodL} />)}
            {f >= coffee - 4 && <g opacity={on(f, coffee - 4, 8)}><Coffee x={shot === 'nice' ? 470 : lerp(640, 470, easeOut(span(f, coffee - 4, coffee + 10)))} y={COUNTER_TOP + 8} s={0.9} /><Steam f={f} at={coffee + 4} x={470} y={COUNTER_TOP - 110} s={0.7} /></g>}
            {f >= slides && shot === 'counter' && <StampCard x={lerp(700, 470, slide)} y={COUNTER_TOP + 6} s={0.28} r={-4} boxes={12} stamps={[]} f={f} label={false} />}
          </Cafe>
          <Cast who="hero" pose={pose} at={HERO(w.x, FLOOR + 160, 1.35)} f={f} flip={false} />
          {shot === 'nice' && <StampCard x={handOf(pose, HERO(w.x, FLOOR + 160, 1.35)).x + 40} y={handOf(pose, HERO(w.x, FLOOR + 160, 1.35)).y - 80} s={0.26} r={-8} boxes={12} stamps={[0, 0]} f={f + 99} label={false} />}
        </Shot>
        <Grade id="sth" tint="#FFB86B" tintO={0.1} vig={0.45} />
      </g>
    )
  }
  // # 'card': close on the counter — the card, the deal printed on it; the barista's hand thumps two stamps
  const st = [stamped, two + 4]
  const hand = f < stamped - 10 ? 0 : f < boxes + 14 ? 1 : 0
  const dip = (t: number) => Math.max(0, 1 - Math.abs(f - t) / 7)
  // # the stamp base lands on box 1 / box 2 of the card (card at 520,1020 ×1.32): bottom of the base at the box centre
  const handY = 915 - 300 * (1 - Math.max(dip(st[0]), dip(st[1])))
  return (
    <g>
      {/* # wood counter top with grain, a coffee and a few beans */}
      <rect width={SW} height={SH} fill={P.woodL} />
      {Array.from({ length: 22 }, (_, k) => <path key={k} d={`M0 ${k * 90 + 20} q270 ${k % 2 ? 24 : -18} 540 0 t540 0`} stroke={P.wood} strokeWidth={6} fill="none" opacity={0.35} />)}
      <LightPool id="stc-l" x={540} y={900} rx={620} ry={520} color="#FFE7B0" o={0.3} />
      <Coffee x={880} y={560} s={1.5} saucer /><Steam f={f} at={s2} x={880} y={330} s={1.1} />
      {[[160, 1500], [220, 1560], [930, 1420], [120, 420], [980, 1640]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${k * 40})`}><ellipse rx={20} ry={13} fill={P.espresso} /><path d="M-12 0 q12 -6 24 0" stroke={P.wood} strokeWidth={3} fill="none" /></g>)}
      <StampCard x={520} y={1020} s={1.32} r={-3} boxes={12} stamps={st} f={f} glow={on(f, free, 10) * (1 - on(f, stamped, 8))} />
      {/* # the barista's hand with the stamp */}
      {hand > 0 && <ellipse cx={f < two ? 205 : 332} cy={1005} rx={70 - 0.25 * (915 - handY)} ry={18} fill="#000" opacity={0.18} />}
      {hand > 0 && <g transform={`translate(${f < two ? 205 : 332} ${handY})`}>
        {/* # the rubber stamp: a round wooden knob, a neck, a wide base with the red ink pad; the sleeve comes in from above */}
        <circle cx={0} cy={-36} r={46} fill={P.woodL} stroke={P.wood} strokeWidth={6} />
        <rect x={-16} y={-4} width={32} height={50} fill={P.wood} />
        <rect x={-56} y={44} width={112} height={34} rx={8} fill={P.espresso} /><rect x={-50} y={78} width={100} height={12} rx={4} fill={P.red} />
      </g>}
      <Grade id="stc" tint="#FFB86B" tintO={0.08} vig={0.5} />
    </g>
  )
}

// ============================================================ 2: the trap (s4–s5)
const StTrap: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), gift = c('s4:gift'), built = c('s4:built'), back = c('s4:back'), faster = c('s4:faster'), s5 = c('s5'), secret = c('s5:secret')
  const shot = cut(f, [[s4, 'front'], [s5, 'window']])
  if (shot === 'front') {
    // # (owner 2026-11-21: no in-and-out loops with a racing sky) — one clear action instead:
    // # you stroll away from the café admiring your card… a thin golden thread runs from the card back to the
    // # barista in the window ("built"), it snaps taut ("back") and you spin round and hurry back to the door ("faster")
    const walkOut = walking(f, s4, back, 600, 880, 'smiling')
    const runBack = walking(f, faster - 2, faster + 26, 880, 780, 'smiling')
    const turned = f >= back
    const pose = !turned ? (walkOut.pose ?? act(f, [[s4, 'idle', 'smiling']]))
      : f < faster - 2 ? act(f, [[back, 'hold', 'shocked']])
      : (runBack.pose ?? act(f, [[faster + 26, 'idle', 'smiling']]))
    const x = turned ? runBack.x : walkOut.x
    const at = HERO(x, FLOOR + 40, 1.25)
    const hand = handOf(pose, at, turned)
    // # the barista behind the window glass, arms crossed — then she gives the thread a little tug on "back"
    const bPose = act(f, [[s4, 'armsCrossed', 'smug'], [back - 4, 'pull', 'smug'], [faster + 10, 'armsCrossed', 'smug']])
    const bAt = { x: 400, y: 1400, scale: 0.7 }
    const bHand = handOf(bPose, bAt, false)
    // # thread: draws on at "built", hangs loose, then snaps tight on "back"
    const draw = easeOut(span(f, built, built + 14))
    const sag = 150 * (1 - easeOut(span(f, back - 2, back + 5)))
    const mx = (bHand.x + hand.x) / 2, my = (bHand.y + hand.y) / 2 + sag
    return (
      <g>
        <CafeFront id="stt" sky="day">
          <defs><clipPath id="stt-win"><rect x={238} y={898} width={384} height={444} /></clipPath></defs>
          <g clipPath="url(#stt-win)">
            <Cast who="owner" pose={bPose} at={bAt} f={f} shadow={false} />
            <rect x={238} y={1250} width={384} height={92} fill={P.wood} />
            {[290, 380, 470, 560].map((cx, k) => <Coffee key={cx} x={cx} y={1250} s={0.45} lid={k % 2 === 0} />)}
          </g>
          {f >= built && <path d={`M${bHand.x} ${bHand.y} Q${mx} ${my} ${hand.x} ${hand.y}`} pathLength={1} strokeDasharray={`${draw} 1`} stroke={P.brass} strokeWidth={5} fill="none" strokeLinecap="round" />}
          <Cast who="hero" pose={pose} at={at} f={f} flip={turned} />
          <StampCard x={hand.x + (turned ? -24 : 24)} y={hand.y - 30} s={0.2} r={turned ? 8 : -8} boxes={12} stamps={[0, 0]} f={f + 99} label={false} />
        </CafeFront>
        <Grade id="stt" tint="#FFC080" tintO={0.08} />
      </g>
    )
  }
  // # 'window': "here's the secret" — push in through the café window to the barista, who gives a knowing smile
  const cam = camAt(f, [[s5, 540, 1000, 1], [secret, 430, 1080, 1.45]], 34)
  return (
    <g>
      <Shot cam={cam}>
        <CafeFront id="stw" sky="day">
          <Cast who="owner" pose={act(f, [[s5, 'armsCrossed', 'smug']])} at={{ x: 430, y: 1400, scale: 0.7 }} f={f} shadow={false} />
          <rect x={250} y={1250} width={360} height={20} fill={P.wood} />
        </CafeFront>
      </Shot>
      <Grade id="stw" tint="#FFC080" tintO={0.1} vig={0.55} />
    </g>
  )
}

// ============================================================ 3: the campus café study (s6)
const Campus: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC4EC" /><stop offset="1" stopColor="#D6F0FF" /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
    {[[200, 220], [760, 300]].map(([x, y], k) => <g key={k} opacity={0.95}><ellipse cx={x} cy={y} rx={140} ry={50} fill="#FFFFFF" /><ellipse cx={x - 80} cy={y + 18} rx={80} ry={38} fill="#FFFFFF" /><ellipse cx={x + 90} cy={y + 12} rx={90} ry={40} fill="#FFFFFF" /></g>)}
    {/* # a grand university hall: limestone, columns, a dome, red brick wings */}
    <rect x={0} y={640} width={SW} height={660} fill="#B9553C" />
    {Array.from({ length: 10 }, (_, r) => Array.from({ length: 11 }, (_, c) => <rect key={`${r}-${c}`} x={c * 104 + (r % 2) * 52 - 26} y={650 + r * 64} width={96} height={54} rx={4} fill="#C9674A" opacity={0.5} />))}
    {[60, 880].map((x) => <g key={x}>{[0, 1].map((r) => <rect key={r} x={x + 20} y={720 + r * 220} width={100} height={150} rx={50} fill="#F4EBD8" opacity={0.9} />)}</g>)}
    <ellipse cx={540} cy={500} rx={170} ry={150} fill="#9FB8A8" /><rect x={520} y={330} width={40} height={40} fill="#9FB8A8" />
    <rect x={250} y={560} width={580} height={740} fill="#EFE6D2" />
    <path d="M230 560 L540 420 L850 560 Z" fill="#E4D8BE" stroke="#CFC1A2" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={290 + k * 96} y={620} width={44} height={560} fill="#FFFFFF" /><rect x={282 + k * 96} y={600} width={60} height={24} fill="#E4D8BE" /><rect x={282 + k * 96} y={1176} width={60} height={24} fill="#E4D8BE" /></g>)}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={220 - k * 30} y={1300 + k * 34} width={640 + k * 60} height={34} fill={k % 2 ? '#E4D8BE' : '#EFE6D2'} />)}
    {/* # lawn, a path, trees */}
    <rect y={1436} width={SW} height={SH - 1436} fill="#7CC07A" />
    <path d="M440 1436 L640 1436 L900 1920 L180 1920 Z" fill="#E9DCC4" />
    {[90, 990].map((x) => <g key={x}><rect x={x - 16} y={1180} width={32} height={260} fill="#6A4A2E" /><circle cx={x} cy={1120} r={130} fill="#4E9A5A" /><circle cx={x - 60} cy={1180} r={90} fill="#5CAA66" /><circle cx={x + 60} cy={1170} r={95} fill="#5CAA66" /></g>)}
    <LightPool id={`${id}-sun`} x={540} y={1500} rx={520} ry={120} color="#FFF6C8" o={0.25} />
  </g>
)
// # a small coffee cart outside the hall: sage cart, an umbrella, a menu board with a drawn cup
const CoffeeCart: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-170 -420 Q0 -520 170 -420 Z" fill={P.red} /><path d="M-170 -420 Q-85 -390 0 -420 Q85 -390 170 -420" fill={P.cream} opacity={0.9} /><rect x={-6} y={-420} width={12} height={160} fill="#3A2416" />
    <rect x={-160} y={-260} width={320} height={200} rx={20} fill={P.sage} /><rect x={-160} y={-270} width={320} height={26} rx={10} fill={P.sageD} />
    <rect x={-120} y={-220} width={110} height={120} rx={10} fill={P.cream} /><Coffee x={-65} y={-110} s={0.6} />
    <circle cx={-110} cy={-50} r={34} fill="#3A3A3A" /><circle cx={110} cy={-50} r={34} fill="#3A3A3A" /><circle cx={-110} cy={-50} r={12} fill="#9A9A9A" /><circle cx={110} cy={-50} r={12} fill="#9A9A9A" />
  </g>
)
const StCampus: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), researchers = c('s6:researchers'), columbia = c('s6:columbia'), tested = c('s6:tested'), real = c('s6:real'), campus = c('s6:campus')
  const cam = camAt(f, [[s6, 540, 900, 1.08], [real, 540, 1000, 1]], 50)
  const res = walking(f, researchers - 10, tested, 1220, 850, 'smiling')
  const resPose = res.pose ?? act(f, [[tested, 'read', 'thinking'], [campus, 'point', 'smiling']])
  return (
    <g>
      <Shot cam={cam}>
        <Campus id="stu" />
        <CoffeeCart x={220} y={1580} />
        {/* # students in line at the cart — the café's real customers (relevant: the study ran on them) */}
        <Cast who="guest" pose={act(f, [[s6, 'phone', 'neutral']])} at={HERO(450, 1600, 0.9)} f={f} seed={2} />
        <Cast who="coder" pose={act(f, [[s6, 'hold', 'smiling']])} at={HERO(590, 1610, 0.9)} f={f} seed={5} flip />
        {/* # the researcher with a clipboard */}
        <Cast who="investorF" pose={resPose} at={HERO(res.x, 1720, 1.1)} f={f} flip={res.flip} seed={7} />
        {f >= tested && <g opacity={on(f, tested, 8)} transform={`translate(${handOf(resPose, HERO(res.x, 1720, 1.1), res.flip).x} ${handOf(resPose, HERO(res.x, 1720, 1.1), res.flip).y})`}><rect x={-34} y={-46} width={68} height={92} rx={6} fill="#C9A06A" /><rect x={-26} y={-34} width={52} height={74} fill="#FFFFFF" /><rect x={-14} y={-52} width={28} height={12} rx={4} fill="#8A8A8A" /></g>}
      </Shot>
      <Grade id="stu" tint="#FFE0A0" tintO={0.08} />
    </g>
  )
}

// ============================================================ 4: the two cards (s7–s9b)
const StCards: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), normal = c('s7:normal'), empty = c('s7:empty'), buy = c('s7:buy'), freeA = c('s7:free'), n2 = c('s8:2'), s8 = c('s8'), bigger = c('s8:bigger'), n12 = c('s8:12'), stamped = c('s8:stamped'), already = c('s8:already')
  const s9 = c('s9'), twelve = c('s9:12'), minus = c('s9:minus'), ten = c('s9:10'), both = c('s9:both'), exactly = c('s9:exactly')
  const s9b = c('s9b'), difference = c('s9b:difference'), looked = c('s9b:looked'), started = c('s9b:started')
  // # a clean café table seen from above-front: card A on the left (customer A), card B on the right (customer B)
  const a = on(f, s7, 12), b = on(f, s8, 12)
  const cross = easeOut(span(f, minus, ten))
  const glowB = on(f, looked, 10)
  const poseA = act(f, [[s7, 'holdUp', 'neutral'], [both, 'holdUp', 'neutral'], [s9b, 'holdUp', 'neutral']])
  const poseB = act(f, [[s7, 'idle', 'neutral'], [s8, 'holdUp', 'neutral'], [stamped, 'holdUp', 'smiling']])
  return (
    <g>
      <Cafe id="stk" f={f} light="warm" counter={false}>
        {/* # a cosy corner: a small round table with two cups between the two customers */}
        <g transform="translate(540 1600)"><ellipse cx={0} cy={0} rx={150} ry={34} fill={P.woodL} /><rect x={-12} y={0} width={24} height={150} fill={P.wood} /><ellipse cx={0} cy={150} rx={80} ry={16} fill={P.wood} />
          <Coffee x={-50} y={-6} s={0.55} /><Coffee x={50} y={-6} s={0.55} /></g>
      </Cafe>
      {/* # the two customers, full body, each holding up their card */}
      <Cast who="guest" pose={poseA} at={HERO(250, FLOOR + 160, 1.2)} f={f} seed={2} />
      <Cast who="roomie" pose={poseB} at={HERO(830, FLOOR + 160, 1.2)} f={f} seed={4} flip />
      <StampCard x={handOf(poseA, HERO(250, FLOOR + 160, 1.2)).x + 30} y={handOf(poseA, HERO(250, FLOOR + 160, 1.2)).y - 50} s={0.2} r={-8} boxes={10} stamps={[]} f={f} label={false} />
      <StampCard x={handOf(poseB, HERO(830, FLOOR + 160, 1.2), true).x - 30} y={handOf(poseB, HERO(830, FLOOR + 160, 1.2), true).y - 50} s={0.18} r={8} boxes={12} stamps={[n2, stamped]} f={f} label={false} />
      {/* # the same two cards, big, above each customer (a callout with a soft line down to the hand) */}
      <g opacity={a}><rect x={60} y={420} width={420} height={330} rx={36} fill="#FFFFFF" opacity={0.92} /><path d="M230 748 L270 748 L250 820 Z" fill="#FFFFFF" opacity={0.92} /></g>
      <g opacity={b}><rect x={600} y={420} width={420} height={330} rx={36} fill="#FFFFFF" opacity={0.92} /><path d="M790 748 L830 748 L812 820 Z" fill="#FFFFFF" opacity={0.92} /></g>
      <g opacity={a} transform={`translate(0 ${30 * (1 - a)})`}><StampCard x={270} y={585} s={0.66} boxes={10} stamps={[]} f={f} label={false} glow={on(f, freeA, 8) * (1 - on(f, s8, 8))} /></g>
      <g opacity={b} transform={`translate(0 ${30 * (1 - b)})`}><StampCard x={810} y={585} s={0.6} boxes={12} stamps={[n2, stamped]} f={f} cross={cross} glow={glowB} label={false} /></g>
      {/* # small labels under each card: the box counts, then the same "10 TO GO" */}
      <Tag f={f} at={empty} x={250} y={840} text="10 BOXES" s={0.9} />
      <Tag f={f} at={n12} x={812} y={840} text="12 BOXES" s={0.9} />
      {f < normal - 999 && null}{f < bigger - 999 && null}{f < already - 999 && null}
      <Grade id="stk" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}

// ============================================================ 5: the race (s10–s11)
const StRace: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), people = c('s10:people'), finished = c('s10:finished'), n20 = c('s10:20'), faster = c('s10:faster'), almost = c('s10:almost'), sooner = c('s10:sooner')
  const s11 = c('s11'), already = c('s11:already'), way = c('s11:way')
  const shot = cut(f, [[s10, 'calendar'], [s11, 'path']])
  if (shot === 'calendar') {
    // # two calendars side by side; days tick by, a stamp lands per visit — card B (two free stamps) fills first:
    // # B done on day 12.7, A on day 15.6
    const t = span(f, people, sooner + 10)
    const day = lerp(0, 15.6, t)
    const fillA = Math.min(10, Math.floor((day / 15.6) * 10 + 0.0001)), fillB = Math.min(10, Math.floor((day / 12.7) * 10 + 0.0001))
    const Cal: React.FC<{ x: number; who: string; fill: number; bonus: boolean; done: number; tint: string }> = ({ x, who, fill, bonus, done, tint }) => (
      <g>
        <rect x={x - 230} y={420} width={460} height={560} rx={28} fill={P.cream} stroke={P.ink} strokeWidth={5} />
        <rect x={x - 230} y={420} width={460} height={110} rx={28} fill={tint} /><rect x={x - 230} y={490} width={460} height={40} fill={tint} />
        {[-140, 140].map((d) => <rect key={d} x={x + d - 10} y={390} width={20} height={70} rx={10} fill={P.ink} />)}
        {Array.from({ length: 20 }, (_, i) => {
          const dx = x - 206 + (i % 5) * 86, dy = 560 + Math.floor(i / 5) * 92
          const past = i < Math.floor(day)
          return <g key={i}><rect x={dx} y={dy} width={74} height={74} rx={10} fill={past ? '#EFE2CC' : '#FFFFFF'} stroke="#D8C8B0" strokeWidth={2} />
            {past && <path d={`M${dx + 18} ${dy + 18} L${dx + 56} ${dy + 56}`} stroke="#C9B89A" strokeWidth={6} strokeLinecap="round" />}</g>
        })}
        <StampCard x={x} y={1180} s={0.42} boxes={bonus ? 12 : 10} stamps={[...(bonus ? [0, 0] : []), ...Array.from({ length: fill }, () => 0)]} f={f + 99} label={false} glow={done} />
        <Cast who={who} pose={act(f, [[s10, 'hold', 'neutral'], ...(done > 0 ? [[f - 1, 'celebrate', 'smiling'] as [number, string, 'smiling']] : [])])} at={HERO(x, 1720, 0.95)} f={f} />
      </g>
    )
    const doneB = day >= 12.7 ? 1 : 0, doneA = day >= 15.6 - 0.01 ? 1 : 0
    return (
      <g>
        <Cafe id="str" f={f} light="warm" counter={false} />
        <rect width={SW} height={SH} fill="#FFF4E2" opacity={0.25} />
        <Cal x={280} who="guest" fill={fillA} bonus={false} done={doneA} tint="#E9A27A" />
        <Cal x={800} who="roomie" fill={fillB} bonus done={doneB} tint={P.sage} />
        <Tag f={f} at={people + Math.round((12.7 / 15.6) * (sooner + 10 - people))} x={800} y={1420} text="12.7 DAYS" />
        <Tag f={f} at={sooner + 10} x={280} y={1420} text="15.6 DAYS" />
        {f < finished - 999 && null}{f < faster - 999 && null}
        <Grade id="str" tint="#FFB86B" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'path': a winding path to a café on a hill; card-shaped milestones — two already passed, so you feel "on your way"
  const prog = on(f, already, 20)
  const pts = [[200, 1640], [420, 1460], [640, 1360], [520, 1150], [330, 1000], [560, 860], [780, 760]]
  const at = (u: number) => { const k = Math.min(pts.length - 2, Math.floor(u)), t = u - k; return [lerp(pts[k][0], pts[k + 1][0], t), lerp(pts[k][1], pts[k + 1][1], t)] }
  const [hx, hy] = at(lerp(0.6, 1.8, prog))
  return (
    <g>
      <rect width={SW} height={SH} fill="#BFE6F5" />
      <circle cx={880} cy={300} r={100} fill="#FFF1B0" />
      {[[200, 260], [600, 200]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={130} ry={46} fill="#FFFFFF" /><ellipse cx={x + 80} cy={y + 14} rx={80} ry={36} fill="#FFFFFF" /></g>)}
      <path d="M0 900 Q300 700 600 760 T1080 640 L1080 1920 L0 1920 Z" fill="#9FD08A" />
      <path d="M0 1200 Q400 1000 1080 1100 L1080 1920 L0 1920 Z" fill="#7CC07A" />
      {/* # the café on the hilltop */}
      <g transform="translate(800 760) scale(0.5)"><rect x={-160} y={-260} width={320} height={260} fill="#B2553C" /><path d="M-190 -260 L190 -260 L150 -200 L-150 -200 Z" fill={P.sage} /><rect x={-60} y={-150} width={120} height={150} fill="#FFD9A0" /></g>
      <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} stroke="#E9DCC4" strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {pts.slice(1, -1).map(([x, y], k) => <g key={k} transform={`translate(${x + 70} ${y - 60}) scale(1.6)`}><rect x={-4} y={0} width={8} height={50} fill={P.ink} /><rect x={-36} y={-26} width={72} height={46} rx={8} fill={k < 2 ? P.red : P.cream} stroke={P.ink} strokeWidth={3} />
        {k < 2 && <circle cx={0} cy={-3} r={12} fill="none" stroke="#FFFFFF" strokeWidth={4} />}</g>)}
      {[[120, 1700], [980, 1500], [90, 1300]].map(([x, y], k) => <g key={k}><rect x={x - 10} y={y - 120} width={20} height={120} fill="#6A4A2E" /><circle cx={x} cy={y - 160} r={70} fill="#4E9A5A" /></g>)}
      <Cast who="hero" pose={prog < 1 ? act(f, [[s11, 'walkA', 'smiling', 'walkB', 8]]) : act(f, [[way, 'thumbsUp', 'smiling']])} at={{ x: hx, y: hy, scale: 0.85 }} f={f} />
      <Grade id="stp" tint="#FFE0A0" tintO={0.08} />
    </g>
  )
}

// ============================================================ 6: faster near the reward (s12–s13)
const Lab: React.FC<{ id: string }> = ({ id }) => (
  <g>
    {/* # a 1930s lab: sepia walls, wooden cabinets, glass jars, a big window, a desk lamp */}
    <rect width={SW} height={SH} fill="#D8C29A" />
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={0} y={k * 110} width={SW} height={2} fill="#B8A07A" opacity={0.5} />)}
    <rect x={640} y={220} width={360} height={480} fill="#8A6A44" /><rect x={660} y={240} width={320} height={440} fill="#F2E6C8" /><rect x={816} y={240} width={8} height={440} fill="#8A6A44" /><rect x={660} y={456} width={320} height={8} fill="#8A6A44" />
    {[0, 1].map((r) => <g key={r}><rect x={60} y={260 + r * 220} width={480} height={16} fill="#7A5A36" />
      {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${110 + k * 120} ${260 + r * 220})`}><rect x={-26} y={-110} width={52} height={110} rx={10} fill="#E8EEF0" opacity={0.7} stroke="#9AA8A8" strokeWidth={3} /><rect x={-26} y={-50} width={52} height={50} rx={6} fill={['#C9A06A', '#A8C0A0', '#D9B48A', '#B8A8C8'][(k + r) % 4]} opacity={0.8} /></g>)}</g>)}
    {/* # a blackboard: a sketch of the runway and a curve of the rat's speed rising toward the food */}
    <rect x={60} y={560} width={520} height={330} rx={12} fill="#2E3A30" stroke="#7A5A36" strokeWidth={14} />
    <path d="M110 840 C260 830 380 780 450 650 L470 600" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.85} />
    <path d="M110 600 L110 850 L540 850" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.6} />
    <rect x={130} y={610} width={160} height={40} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} /><circle cx={300} cy={630} r={10} fill="#F2C14E" opacity={0.8} />
    <rect y={1200} width={SW} height={720} fill="#9A7A52" />
    <LightPool id={`${id}-l`} x={540} y={1300} rx={560} ry={160} color="#FFF0C8" o={0.3} />
  </g>
)
const StSpeed: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), stronger = c('s12:stronger'), closer = c('s12:closer'), free = c('s12:free'), faster = c('s12:faster'), back = c('s12:back')
  const s13 = c('s13'), n1934 = c('s13:1934'), rats = c('s13:rats'), running = c('s13:running'), food = c('s13:food')
  const shot = cut(f, [[s12, 'visits'], [s13, 'lab']])
  if (shot === 'visits') {
    // # your visits on a timeline above the café counter: the gaps between stamps shrink as the free coffee gets close
    const gaps = [150, 140, 128, 116, 104, 92, 80, 68, 56]
    const xs = gaps.reduce<number[]>((a, g) => [...a, a[a.length - 1] + g * 0.95], [90])
    const show = Math.round(lerp(1, 10, span(f, stronger, back + 6)))
    return (
      <g>
        <Cafe id="sts" f={f}>
          <Cast who="owner" pose={act(f, [[s12, 'idle', 'smiling'], [closer, 'present', 'smiling']])} at={baristaAt(820)} f={f} shadow={false} />
          <rect x={0} y={COUNTER_TOP} width={SW} height={36} rx={6} fill={P.sageD} /><rect x={0} y={COUNTER_TOP + 36} width={SW} height={420} fill={P.wood} />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 180 + 20} y={COUNTER_TOP + 70} width={140} height={340} rx={10} fill={P.woodL} />)}
        </Cafe>
        {/* # the visit strip: a calendar ribbon with a cup at each visit */}
        <rect x={40} y={180} width={1000} height={200} rx={30} fill={P.cream} stroke={P.ink} strokeWidth={5} />
        <line x1={80} y1={300} x2={1000} y2={300} stroke="#D8C8B0" strokeWidth={8} strokeLinecap="round" />
        {xs.slice(0, show).map((x, i) => <g key={i} opacity={on(f, stronger + i * 6, 6)}><circle cx={x} cy={300} r={30} fill={i === 9 ? '#F2C14E' : P.red} /><path d={`M${x - 11} ${292} L${x + 11} ${292} L${x + 8} ${310} L${x - 8} ${310} Z`} fill="#FFFFFF" /></g>)}
        {show >= 10 && <g transform={`translate(${xs[9]} 230)`}><path d="M-30 0 L30 0 L22 -40 L-22 -40 Z" fill="#F2C14E" /><text y={-52} textAnchor="middle" fill={P.ink} style={{ font: '800 30px "Inter"' }}>FREE</text></g>}
        <Cast who="hero" pose={act(f, [[s12, 'walkA', 'smiling', 'walkB', 10], [faster, 'walkA', 'smiling', 'walkB', 6], [back, 'thumbsUp', 'smiling']])} at={HERO(lerp(220, 420, span(f, s12, back)), FLOOR + 160, 1.3)} f={f} />
        <StampCard x={lerp(220, 420, span(f, s12, back)) + 150} y={FLOOR - 120} s={0.24} r={-8} boxes={12} stamps={Array.from({ length: Math.min(12, show + 2) }, () => 0)} f={f + 99} label={false} />
        {f < free - 999 && null}
        <Grade id="sts" tint="#FFB86B" tintO={0.08} />
      </g>
    )
  }
  // # 'lab': 1934 — a rat runs down a wooden runway toward a food box and speeds up as it gets close (speed lines)
  const t = span(f, rats, food + 12)
  const x = lerp(170, 820, Math.pow(t, 1.8))
  const speed = 1 + 4 * t
  return (
    <g>
      <Lab id="stl" />
      {/* # the runway */}
      {/* # the runway sits on a long lab table */}
      <rect x={40} y={1240} width={1000} height={30} fill="#7A5A36" />{[90, 990].map((x) => <rect key={x} x={x - 14} y={1270} width={28} height={420} fill="#6A4A2E" />)}
      <rect x={60} y={1040} width={960} height={200} rx={10} fill="#C9A06A" stroke="#7A5A36" strokeWidth={6} />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={80 + k * 96} y={1042} width={4} height={196} fill="#7A5A36" opacity={0.5} />)}
      <rect x={60} y={960} width={960} height={14} fill="#7A5A36" /><rect x={60} y={1236} width={960} height={14} fill="#7A5A36" />
      {/* # food box at the end */}
      <g transform="translate(960 1236)"><rect x={-70} y={-130} width={120} height={130} rx={10} fill="#8A6A44" /><path d="M-50 -40 q30 -40 60 0 Z" fill="#F2C14E" /><circle cx={-20} cy={-50} r={10} fill="#E9B04A" /></g>
      {/* # the rat */}
      <g transform={`translate(${x} 1160) scale(1.5)`} opacity={on(f, rats, 8)}>
        {Array.from({ length: Math.round(speed) }, (_, k) => <line key={k} x1={-90 - k * 28} y1={-20 + k * 10} x2={-140 - k * 50} y2={-20 + k * 10} stroke="#7A5A36" strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}
        <ellipse cx={0} cy={0} rx={62} ry={34} fill="#9A9A9A" /><circle cx={56} cy={-12} r={26} fill="#A8A8A8" /><circle cx={46} cy={-36} r={14} fill="#E8B8B8" /><circle cx={70} cy={-16} r={5} fill="#2A2A2A" />
        <path d="M-60 0 q-60 10 -90 -20" stroke="#C8A0A0" strokeWidth={6} fill="none" strokeLinecap="round" />
        {[-30, 20].map((d) => <rect key={d} x={d} y={24} width={12} height={16} rx={4} fill="#C8A0A0" />)}
      </g>
      {/* # a scientist with a stopwatch */}
      <Cast who="investor" pose={act(f, [[s13, 'read', 'thinking'], [running, 'point', 'shocked']])} at={HERO(250, 1900, 0.95)} f={f} seed={3} />
      <Grade id="stl" tint="#C89A5A" tintO={0.16} vig={0.6} />
    </g>
  )
}

// ============================================================ 7: the reset (s14–s16)
const StReset: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), freeC = c('s14:free'), happens = c('s14:happens'), s15 = c('s15'), brand = c('s15:brand'), card = c('s15:card')
  const s16 = c('s16'), slowed = c('s16:slowed'), reward = c('s16:reward'), sped = c('s16:sped'), filled = c('s16:filled')
  const shot = cut(f, [[s14, 'free'], [s16, 'graph']])
  if (shot === 'free') {
    // # your free coffee arrives (a little celebration) — then the barista slides over a brand-new EMPTY card
    const hero = act(f, [[s14, 'receive', 'smiling'], [freeC + 6, 'celebrate', 'smiling'], [happens, 'idle', 'thinking'], [brand, 'shrug', 'worried']])
    const slide = easeInOut(span(f, brand, card + 8))
    const conf = span(f, freeC, freeC + 40)
    return (
      <g>
        <Shot cam={camAt(f, [[s14, 540, 1000, 1.05], [s15, 560, 1080, 1.15]], 26)}>
          <Cafe id="stf" f={f}>
            <Cast who="owner" pose={act(f, [[s14, 'offer', 'smiling'], [brand, 'push', 'smiling']])} at={baristaAt(720)} f={f} shadow={false} />
            <rect x={0} y={COUNTER_TOP} width={SW} height={36} rx={6} fill={P.sageD} /><rect x={0} y={COUNTER_TOP + 36} width={SW} height={420} fill={P.wood} />
            {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 180 + 20} y={COUNTER_TOP + 70} width={140} height={340} rx={10} fill={P.woodL} />)}
            <Coffee x={460} y={COUNTER_TOP + 8} s={0.95} /><Steam f={f} at={freeC} x={460} y={COUNTER_TOP - 110} s={0.7} />
            {f >= brand && <StampCard x={lerp(720, 560, slide)} y={COUNTER_TOP + 6} s={0.28} r={-4} boxes={12} stamps={[]} f={f} label={false} />}
          </Cafe>
          <Cast who="hero" pose={hero} at={HERO(300, FLOOR + 160, 1.35)} f={f} />
          {conf > 0 && conf < 1 && Array.from({ length: 16 }, (_, k) => <rect key={k} x={300 + Math.cos(k * 1.7) * 260 * conf} y={900 - 200 * conf + Math.sin(k * 2.3) * 160 + 500 * conf * conf} width={18} height={10} fill={['#F2C14E', P.red, P.sage, '#FFFFFF'][k % 4]} transform={`rotate(${k * 40} 300 900)`} opacity={1 - conf} />)}
        </Shot>
        <Grade id="stf" tint="#FFB86B" tintO={0.1} vig={0.45} />
      </g>
    )
  }
  // # 'graph': the second card on the café table — under it, your visits: slow right after the reward, then quick again
  const gaps = [70, 150, 140, 128, 112, 98, 84, 70, 58]
  const xs = gaps.reduce<number[]>((a, g) => [...a, a[a.length - 1] + g * 0.95], [90])
  const show = Math.round(lerp(1, 10, span(f, s16, filled + 10)))
  return (
    <g>
      <Cafe id="stg" f={f} light="warm" counter={false}>
        <rect x={0} y={1350} width={SW} height={40} rx={8} fill={P.woodL} /><rect x={0} y={1390} width={SW} height={530} fill={P.wood} />
      </Cafe>
      <rect x={40} y={1020} width={1000} height={200} rx={30} fill={P.cream} stroke={P.ink} strokeWidth={5} />
      <line x1={80} y1={1140} x2={1000} y2={1140} stroke="#D8C8B0" strokeWidth={8} strokeLinecap="round" />
      <g transform="translate(90 1080)"><path d="M-22 0 L22 0 L16 -30 L-16 -30 Z" fill="#F2C14E" /></g>
      {xs.slice(1, show).map((x, i) => <g key={i}><circle cx={x} cy={1140} r={26} fill={P.red} opacity={on(f, s16 + i * 8, 6)} /></g>)}
      {/* # slow gap, then quick: little brackets */}
      <g opacity={on(f, slowed, 8)}><path d={`M${xs[0] + 10} 1200 q${(xs[1] - xs[0]) / 2} 30 ${xs[1] - xs[0] - 20} 0`} stroke="#2A6ACF" strokeWidth={6} fill="none" /></g>
      <StampCard x={540} y={620} s={0.9} boxes={12} stamps={Array.from({ length: Math.max(0, show - 1) }, (_, i) => s16 + i * 8)} f={f} label={false} />
      <Cast who="hero" pose={act(f, [[s16, 'read', 'thinking'], [sped, 'walkA', 'neutral', 'walkB', 7]])} at={HERO(900, 1700, 0.9)} f={f} />
      {f < reward - 999 && null}
      <Grade id="stg" tint="#FFB86B" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ 8: the twist (s17–s18)
const StEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), twist = c('s17:twist'), s18 = c('s18'), rewarding = c('s18:rewarding'), training = c('s18:training'), back = c('s18:back#2')
  const shot = cut(f, [[s17, 'card'], [s18, 'door']])
  if (shot === 'card') {
    // # the card fills the screen and flips… on its back, a little café pawprint-style stamp trail leading to the door
    const flip = easeInOut(span(f, twist - 4, twist + 12))
    const sx = Math.abs(Math.cos(flip * Math.PI))
    return (
      <g>
        <rect width={SW} height={SH} fill={P.woodL} />
        {Array.from({ length: 22 }, (_, k) => <path key={k} d={`M0 ${k * 90 + 20} q270 ${k % 2 ? 24 : -18} 540 0 t540 0`} stroke={P.wood} strokeWidth={6} fill="none" opacity={0.35} />)}
        <LightPool id="ste-l" x={540} y={960} rx={600} ry={520} color="#FFE7B0" o={0.3} />
        <Coffee x={860} y={1560} s={1.4} saucer />
        <g transform={`translate(540 960) scale(${Math.max(0.02, sx)} 1) translate(-540 -960)`}>
          {flip < 0.5 ? <StampCard x={540} y={960} s={1.3} r={-3} boxes={12} stamps={Array.from({ length: 12 }, () => 0)} f={f + 99} />
            : <g><rect x={540 - 450} y={960 - 260} width={900} height={520} rx={40} fill={P.sage} stroke={P.ink} strokeWidth={8} />
              <g transform="translate(540 960)"><path d="M-60 -50 L60 -50 L48 60 L-48 60 Z" fill={P.cream} /><path d="M60 -30 q40 0 34 40 q-6 28 -40 22" stroke={P.cream} strokeWidth={12} fill="none" /></g></g>}
        </g>
        <Grade id="ste" tint="#FFB86B" tintO={0.08} vig={0.5} />
      </g>
    )
  }
  // # 'door': tomorrow morning — you walk up to the café door again, card in hand, like on autopilot; the bell rings
  const w = walking(f, s18, training + 10, 1180, 760, 'smiling')
  const ring = on(f, training, 6) * (1 - on(f, training + 18, 10))
  return (
    <g>
      <Shot cam={camAt(f, [[s18, 540, 960, 1], [training, 640, 1080, 1.12]], 40)}>
        <CafeFront id="std" sky="dawn">
          <Cast who="hero" pose={w.pose ?? act(f, [[training + 10, 'reachUp', 'smiling']])} at={HERO(w.x, FLOOR + 40, 1.25)} f={f} flip={w.x > 760} />
          {ring > 0 && <g opacity={ring}>{[-40, 0, 40].map((d) => <path key={d} d={`M${710 + d} 860 q${d / 2} -30 ${d} -50`} stroke={P.brass} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>}
        </CafeFront>
      </Shot>
      {f < back - 999 && null}
      <Grade id="std" tint="#FFB080" tintO={0.1} vig={0.5} />
    </g>
  )
}

export const STORYSTAMP = [
  makePiece('st-hook', 'Stamp-card hook: Monday at a warm café counter, you get your coffee and the barista slides you a stamp card; close on the card (BUY 10, GET 1 FREE) as her stamp thumps two free stamps; you give a happy thumbs up (NICE, RIGHT?)', {
    canvas: 'tall', mood: 'light', Component: StHook,
    beats: [...beat('s1', ['', 'coffee', 'slides', 'card']), ...beat('s2', ['', 'ten', 'stamped', 'two']), ...beat('s3', ['', 'right'])],
    scenes: [
      { at: 's1', name: 'cafe counter', drawn: ['espresso machine', 'pastry case', 'shelves of beans and cups', 'chalk menu', 'brass pendant lamps', 'window onto the street', 'barista'] },
      { at: 's2', name: 'stamp card close-up on the counter', drawn: ['stamp card', 'coffee on a saucer', 'wood grain counter', 'coffee beans', 'barista hand with stamp'] },
    ],
    sfx: [['s2:stamped', 'click', 0.35], ['s2:two', 'click', 0.35]] }),
  makePiece('st-trap', 'Stamp-card trap: outside the café you stroll away admiring your card; a golden thread runs from it to the barista in the window, snaps taut, and you spin round and hurry back to the door; then a push in through the window to the barista smiling knowingly (HERE\'S THE SECRET)', {
    canvas: 'tall', mood: 'light', Component: StTrap,
    beats: [...beat('s4', ['', 'gift', 'built', 'back', 'faster']), ...beat('s5', ['', 'secret'])],
    scenes: [{ at: 's4', name: 'cafe front on the street', drawn: ['brick facade', 'sage awning', 'warm window with the barista', 'golden thread to the card', 'door with a bell', 'planters', 'neighbouring buildings'] }],
    sfx: [] }),
  makePiece('st-campus', 'Stamp-card study: a grand university hall on a sunny lawn, students at a campus coffee cart, a researcher walks up with a clipboard (COLUMBIA UNIVERSITY, A REAL CAMPUS CAFÉ)', {
    canvas: 'tall', mood: 'light', Component: StCampus,
    beats: beat('s6', ['', 'researchers', 'columbia', 'tested', 'real', 'campus']),
    scenes: [{ at: 's6', name: 'university campus', drawn: ['columned limestone hall', 'dome', 'brick wings', 'lawn and path', 'trees', 'coffee cart', 'students', 'researcher'] }],
    sfx: [] }),
  makePiece('st-cards', 'Stamp-card experiment: two customers at a café bench table hold up their cards — a normal 10-box card and a bigger 12-box card with 2 boxes already stamped; 12 − 2 = 10, both 10 TO GO, EXACTLY THE SAME; the second card glows — it looks already started', {
    canvas: 'tall', mood: 'light', Component: StCards,
    beats: [...beat('s7', ['', 'empty', 'buy', 'free']), ...beat('s8', ['', '12', '2', 'stamped']), ...beat('s9', ['', '12', 'minus', '10', 'exactly']), ...beat('s9b', ['', 'difference', 'looked', 'started'])],
    scenes: [{ at: 's7', name: 'cafe bench table', drawn: ['bench table', 'brick wall', 'window', 'shelves', 'pendant lamps', 'two customers', 'two stamp cards'] }],
    sfx: [] }),
  makePiece('st-race', 'Stamp-card result: two calendars side by side tick through the days while each card fills — the pre-stamped card finishes at 12.7 days, the normal one at 15.6 (~20% FASTER, ALMOST 3 DAYS SOONER); then you walk a winding path to a hilltop café past two milestones already done (ON YOUR WAY)', {
    canvas: 'tall', mood: 'light', Component: StRace,
    beats: [...beat('s10', ['', 'people', '20', 'almost', 'sooner']), ...beat('s11', ['', 'already', 'way'])],
    scenes: [
      { at: 's10', name: 'two calendars in the cafe', drawn: ['two calendars', 'two stamp cards', 'two customers', 'cafe wall and window'] },
      { at: 's11', name: 'path to the hilltop cafe', drawn: ['winding path', 'hills', 'trees', 'milestone signs', 'cafe on the hill', 'sun and clouds'] },
    ],
    sfx: [] }),
  makePiece('st-speed', 'Stamp-card goal gradient: at the café counter your visits fill a timeline and the gaps between them shrink as the free coffee gets close (FASTER AND FASTER); then a 1934 lab where a rat runs faster and faster down a wooden runway toward the food box', {
    canvas: 'tall', mood: 'light', Component: StSpeed,
    beats: [...beat('s12', ['', 'stronger', 'closer', 'faster', 'back']), ...beat('s13', ['', '1934', 'rats', 'running', 'food'])],
    scenes: [
      { at: 's12', name: 'cafe counter with a visit timeline', drawn: ['counter', 'espresso machine', 'barista', 'visit timeline', 'stamp card'] },
      { at: 's13', name: '1934 lab', drawn: ['wooden runway', 'food box', 'rat', 'glass jars on shelves', 'window', 'scientist'] },
    ],
    sfx: [] }),
  makePiece('st-reset', 'Stamp-card reset: your free coffee arrives (confetti, FREE COFFEE!) — then the barista slides over a brand-new empty card (A BRAND NEW CARD); on the café table the new card fills while your visits slow right after the reward, then speed up again', {
    canvas: 'tall', mood: 'light', Component: StReset,
    beats: [...beat('s14', ['', 'free', 'happens']), ...beat('s15', ['', 'brand']), ...beat('s16', ['', 'slowed', 'sped', 'filled'])],
    scenes: [
      { at: 's14', name: 'cafe counter, free coffee', drawn: ['counter', 'espresso machine', 'barista', 'free coffee', 'new stamp card'] },
      { at: 's16', name: 'cafe table with the new card', drawn: ['bench table', 'new stamp card', 'visit timeline', 'cafe wall and window'] },
    ],
    sfx: [['s14:free', 'ding', 0.3]] }),
  makePiece('st-end', 'Stamp-card twist: the full card flips over (THE TWIST); then next morning you walk up to the café door again like on autopilot and the bell rings (NOT A REWARD… IT\'S TRAINING)', {
    canvas: 'tall', mood: 'light', Component: StEnd,
    beats: [...beat('s17', ['', 'twist']), ...beat('s18', ['', 'rewarding', 'training'])],
    scenes: [
      { at: 's17', name: 'full stamp card on the counter', drawn: ['stamp card', 'coffee on a saucer', 'wood grain counter'] },
      { at: 's18', name: 'cafe door at dawn', drawn: ['brick facade', 'sage awning', 'door with a bell', 'warm window', 'planters'] },
    ],
    sfx: [] }),
]
