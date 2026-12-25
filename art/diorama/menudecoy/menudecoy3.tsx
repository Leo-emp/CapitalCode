// ============================================================
// SHORT v3 — "Why Restaurants Put One Very Expensive Dish on the Menu"
// CINEMATIC edit, after the owner's reference "Jensen's Revenge" (2026-11-18: "i like this kind of style,
// editing, it doesnt have to be dark but cinematic" — menu video only for now):
//   • a NEW setting every 2–4 s, hard cut on the line (40 beats in ~2 min)
//   • ONE big hero drawing centred per line, big character acting it
//   • cinematic light on every setting: spotlight cone, warm glow, vignette — backgrounds stay STILL
//   • a trick tracker (ANCHOR / MIDDLE / NO $) that ticks off; TRICK cards and a TWIST card
//   • headlines only at the hook and the closing question; word captions sit in the band y 1290–1490
// Sourced: Simonson & Tversky 1992 (JMR); Yang, Kimes & Sessarego 2009 (Cornell); Attwood et al. 2020.
// ============================================================
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece as registerPiece, type PieceProps } from '../registry'
import { Prop, W, H } from '../shorts/tall'
import { Headline, Person, type Beat } from '../shorts/hooks1117'
import {
  INK, Bricks, Planks, Tiles, Shelf, DiningRoom, Harbour, CafeCounter, CameraWindow, CameraCounter, TableClose, Kitchen,
  Library, CandleTable, CasinoFloor, Menu, Lobster, PriceTag, Cam, Cup,
} from './menudecoy2'

const CREAM = '#F7EBD7', GOLD = '#E8B954', WINE = '#9E2B3A', SAGE = '#7FB59A', WHITE = '#FFFFFF', NAVY = '#1F2E4A'
type C = (k: string) => number

// ------------------------------------------------------------ cinematic light (still: no motion at all)
// # a soft spotlight cone from above onto (x, floor), a warm glow pool and a vignette that darkens the edges
const Cine: React.FC<{ id: string; x?: number; tone?: string; dim?: number }> = ({ id, x = 540, tone = '#FFE9B8', dim = 0.42 }) => (
  <g pointerEvents="none">
    <defs>
      <linearGradient id={`${id}-cone`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={tone} stopOpacity={0.34} /><stop offset="100%" stopColor={tone} stopOpacity={0} /></linearGradient>
      <radialGradient id={`${id}-pool`} cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={tone} stopOpacity={0.3} /><stop offset="100%" stopColor={tone} stopOpacity={0} /></radialGradient>
      <radialGradient id={`${id}-vig`} cx="50%" cy="42%" r="75%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={dim} /></radialGradient>
    </defs>
    <path d={`M${x - 90} 0 H${x + 90} L${x + 420} 1300 H${x - 420} Z`} fill={`url(#${id}-cone)`} />
    <ellipse cx={x} cy={1250} rx={460} ry={110} fill={`url(#${id}-pool)`} />
    <rect width={W} height={H} fill={`url(#${id}-vig)`} />
  </g>
)

// ------------------------------------------------------------ new settings
// # a theatre stage: pleated curtain, footlights, plank stage floor — the "insert" set for one big object
const Stage: React.FC<{ col: string; dark: string }> = ({ col, dark }) => (
  <g>
    <rect width={W} height={1250} fill={dark} />
    {Array.from({ length: 18 }, (_, k) => <rect key={k} x={k * 60} y={0} width={34} height={1250} fill={col} opacity={0.55 + (k % 3) * 0.12} />)}
    <path d="M0 0 H1080 V90 Q810 150 540 100 Q270 150 0 90 Z" fill={dark} /><path d="M0 90 Q270 150 540 100 Q810 150 1080 90" stroke={GOLD} strokeWidth={8} fill="none" />
    <Planks x={0} y={1250} w={W} h={670} a="#6B4528" line="#4A2E1A" pw={90} />
    <rect x={0} y={1240} width={W} height={22} fill="#3E2616" />{Array.from({ length: 9 }, (_, k) => <g key={k}><rect x={60 + k * 120} y={1232} width={40} height={16} rx={6} fill="#C9A45C" /><circle cx={80 + k * 120} cy={1230} r={12} fill="#FFE6A8" opacity={0.7} /></g>)}
  </g>
)
// # a round pedestal (for the hero object on the stage)
const Pedestal: React.FC<{ x: number; y: number; w?: number; h?: number; col?: string }> = ({ x, y, w = 320, h = 160, col = '#E9E0CF' }) => (
  <g><rect x={x - w / 2} y={y} width={w} height={h} fill={col} stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={y} rx={w / 2} ry={30} fill={WHITE} stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={y + h} rx={w / 2} ry={30} fill={col} stroke={INK} strokeWidth={5} /></g>
)
// # under the sea: light rays, sand ripples, rocks, seaweed, still fish
const UnderSea: React.FC = () => (
  <g>
    <defs><linearGradient id="us-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3FA0C8" /><stop offset="100%" stopColor="#0E3A5A" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#us-water)" />
    {[120, 380, 640, 900].map((x, k) => <path key={x} d={`M${x} 0 L${x + 80} 0 L${x + 260} 1300 L${x + 120} 1300 Z`} fill="#BFEAF7" opacity={0.08 + (k % 2) * 0.05} />)}
    {Array.from({ length: 26 }, (_, k) => <circle key={k} cx={(k * 173) % 1040 + 20} cy={(k * 97) % 1100 + 80} r={6 + (k % 4) * 3} fill="none" stroke="#D8F3FB" strokeWidth={3} opacity={0.5} />)}
    {[[180, 520, '#F2A65A'], [820, 380, '#F2D04E'], [700, 760, '#E86A6A']].map(([x, y, c], k) => <g key={k} transform={`translate(${x} ${y}) scale(${k === 1 ? -1 : 1} 1)`}><path d="M-40 0 Q0 -30 40 0 Q0 30 -40 0 Z M40 0 L70 -24 V24 Z" fill={c as string} stroke={INK} strokeWidth={3} /><circle cx={-20} cy={-4} r={5} fill={INK} /></g>)}
    <path d="M0 1260 Q270 1200 540 1250 T1080 1230 V1920 H0 Z" fill="#E3C98E" />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${(k % 4) * 280 + 40} ${1320 + Math.floor(k / 4) * 170} q60 -18 120 0 t120 0`} stroke="#C9A96A" strokeWidth={5} fill="none" />)}
    {[90, 980, 260].map((x, k) => <path key={x} d={`M${x} 1280 q-30 -120 10 -230 q30 -110 -10 -220`} stroke={['#3E8E5A', '#2E7A4A', '#4EA06A'][k]} strokeWidth={22} fill="none" strokeLinecap="round" />)}
    {[[160, 1300, 90], [900, 1320, 120], [600, 1380, 60]].map(([x, y, r], k) => <ellipse key={k} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#6E7A80" stroke={INK} strokeWidth={4} />)}
  </g>
)
// # a research office: daylight window, whiteboard with a chart, bookshelves, a desk
const Lab: React.FC = () => (
  <g>
    <rect width={W} height={1250} fill="#DCE3EA" /><Tiles x={0} y={0} w={W} h={1250} a="#D3DBE3" b="#DCE3EA" s={120} />
    <rect x={60} y={260} width={300} height={460} fill="#BFE3F5" stroke="#8C969E" strokeWidth={14} /><path d="M210 260 V720 M60 490 H360" stroke="#8C969E" strokeWidth={10} /><circle cx={150} cy={360} r={44} fill="#FFF3C4" /><path d="M60 640 L160 560 L240 610 L360 520 V720 H60 Z" fill="#9CC9A0" />
    <rect x={430} y={300} width={590} height={380} fill={WHITE} stroke="#8C969E" strokeWidth={10} /><path d="M480 640 V340 M480 640 H980" stroke="#555" strokeWidth={5} />{[0, 1, 2].map((k) => <rect key={k} x={540 + k * 150} y={640 - [140, 260, 90][k]} width={90} height={[140, 260, 90][k]} fill={['#8C969E', SAGE, '#8C969E'][k]} />)}
    {[820, 960].map((y) => <Shelf key={y} x={60} y={y} w={960} items={['#7A2A2A', '#2A4A6A', '#3E5E2A', '#C9A45C', '#5A3A6A', '#8A5A2A', '#2A4A6A', '#7A2A2A', '#C9A45C', '#3E5E2A', '#5A3A6A']} />)}
    <rect x={0} y={1110} width={W} height={60} fill="#8A5A34" /><rect x={0} y={1170} width={W} height={80} fill="#6B4528" />
    <Planks x={0} y={1250} w={W} h={670} a="#A88A68" line="#7E6448" pw={100} />
  </g>
)
// # a dim back corridor: dark bricks, the STAFF ONLY door ajar, light spilling across the floor
const BackDoor: React.FC = () => (
  <g>
    <Bricks x={0} y={0} w={W} h={1250} a="#4A2E26" b="#2E1A14" />
    <rect x={330} y={330} width={420} height={920} fill="#1A0E0A" stroke="#8A6A48" strokeWidth={16} />
    <path d="M540 340 V1240 L740 1240 V340 Z" fill="#FFE6A8" opacity={0.85} /><path d="M330 340 L540 380 V1200 L330 1240 Z" fill="#6B4528" stroke={INK} strokeWidth={5} />
    <rect x={410} y={560} width={110} height={50} rx={6} fill={CREAM} stroke={INK} strokeWidth={3} /><path d="M425 585 H505" stroke={INK} strokeWidth={6} />
    {[150, 930].map((x) => <g key={x}><rect x={x - 14} y={420} width={28} height={50} fill="#3E2616" /><circle cx={x} cy={490} r={26} fill="#FFE6A8" /><circle cx={x} cy={490} r={70} fill="#FFE6A8" opacity={0.15} /></g>)}
    <Planks x={0} y={1250} w={W} h={670} a="#3E2A1E" line="#2A1A10" pw={90} />
    <path d="M540 1250 L740 1250 L1080 1920 L380 1920 Z" fill="#FFE6A8" opacity={0.3} />
  </g>
)

// ------------------------------------------------------------ story devices
// # a TRICK / TWIST card, like the reference's ROUND cards: framed, glowing border, small label + big word
const Card: React.FC<{ f: number; at: number; top: string; big: string; col: string; y?: number; rot?: number }> = ({ f, at, top, big, col, y = 560, rot = 0 }) => (
  <g opacity={on(f, at, 5)} transform={`translate(540 ${y}) rotate(${rot}) scale(${pop(f, at)})`}>
    <rect x={-380} y={-150} width={760} height={300} rx={24} fill="#141A26" stroke={col} strokeWidth={10} /><rect x={-366} y={-136} width={732} height={272} rx={18} fill="none" stroke={col} strokeWidth={3} opacity={0.5} />
    <text y={-50} textAnchor="middle" fill={CREAM} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 10 }}>{top}</text>
    <text y={90} textAnchor="middle" fill={col} style={{ font: '400 150px "Bebas Neue"' }}>{big}</text>
  </g>
)
// # the tracker across the top: three chips, each ticks when its trick is done
const Tracker: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const items: [string, number, number][] = [['ANCHOR', c('s5'), c('s8')], ['MIDDLE', c('s8'), c('s18')], ['NO $', c('s18'), c('s22')]]
  return (
    <g opacity={on(f, c('s5'), 6)}>{items.map(([t, a, done], k) => { const act = f >= a, ok = f >= done
      return <g key={k} transform={`translate(${250 + k * 230} 150)`}><rect x={-100} y={-30} width={200} height={60} rx={12} fill={act ? '#141A26' : '#141A2680'} stroke={ok ? SAGE : act ? GOLD : '#6E7680'} strokeWidth={5} /><text x={ok ? -20 : 0} y={14} textAnchor="middle" fill={ok ? SAGE : act ? GOLD : '#9AA2AA'} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>{t}</text>{ok && <path d="M50 0 l12 14 l24 -28" stroke={SAGE} strokeWidth={8} fill="none" strokeLinecap="round" />}</g> })}</g>
  )
}
const Stamp: React.FC<{ f: number; at: number; x: number; y: number; t: string; col?: string; rot?: number; s?: number }> = ({ f, at, x, y, t, col = WINE, rot = -12, s = 1 }) => (
  <g opacity={on(f, at, 4)} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * lerp(1.6, 1, on(f, at, 6))})`}><rect x={-230} y={-70} width={460} height={140} rx={14} fill="none" stroke={col} strokeWidth={12} /><text y={30} textAnchor="middle" fill={col} style={{ font: '400 100px "Bebas Neue"', letterSpacing: 6 }}>{t}</text></g>
)
const Badge: React.FC<{ f: number; at: number; x: number; y: number; t: string; col?: string; r?: number }> = ({ f, at, x, y, t, col = SAGE, r = 90 }) => (
  <g opacity={on(f, at, 5)} transform={`translate(${x} ${y}) scale(${pop(f, at)})`}><circle r={r} fill={col} stroke={WHITE} strokeWidth={8} /><text y={r * 0.3} textAnchor="middle" fill={WHITE} style={{ font: `400 ${r * 0.85}px "Bebas Neue"` }}>{t}</text></g>
)
const Tick: React.FC<{ f: number; at: number; x: number; y: number; s?: number }> = ({ f, at, x, y, s = 1 }) => (
  <g opacity={on(f, at, 5)} transform={`translate(${x} ${y}) scale(${s * pop(f, at)})`}><circle r={56} fill={SAGE} stroke={WHITE} strokeWidth={6} /><path d="M-22 0 l15 17 l32 -36" stroke={WHITE} strokeWidth={11} fill="none" strokeLinecap="round" /></g>
)
const Plate: React.FC<{ x: number; y: number; s?: number; food?: string }> = ({ x, y, s = 1, food = '#8A4A2A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={110} ry={32} fill={WHITE} stroke="#D9CFBC" strokeWidth={5} /><ellipse cy={-10} rx={56} ry={18} fill={food} /></g>
)
// # a person figure for crowds (simple, still)
const Mini: React.FC<{ x: number; y: number; s?: number; col: string; skin: string }> = ({ x, y, s = 1, col, skin }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-150} r={34} fill={skin} stroke={INK} strokeWidth={3} /><rect x={-38} y={-116} width={76} height={116} rx={26} fill={col} stroke={INK} strokeWidth={3} /></g>
)
const SKIN = ['#C68A5E', '#8D5A3B', '#E0B090', '#A86E48'], SHIRT = ['#5E3B22', NAVY, WINE, '#3E6E5A', '#6A4A8A']
const Wallet: React.FC<{ x: number; y: number; s?: number; shake?: number }> = ({ x, y, s = 1, shake = 0 }) => (
  <g transform={`translate(${x + shake} ${y}) scale(${s})`}><rect x={-160} y={-100} width={320} height={200} rx={24} fill="#8A5A2B" stroke={INK} strokeWidth={5} /><rect x={-160} y={-100} width={320} height={70} rx={24} fill="#A66E36" /><rect x={-120} y={-130} width={200} height={50} fill="#7FB59A" stroke={INK} strokeWidth={3} /></g>
)
const Receipt: React.FC<{ x: number; y: number; h: number; head: string; col?: string }> = ({ x, y, h, head, col = INK }) => (
  <g transform={`translate(${x} ${y})`}><path d={`M-130 0 H130 V${h} l-26 16 l-26 -16 l-26 16 l-26 -16 l-26 16 l-26 -16 l-26 16 l-26 -16 l-26 16 l-26 -16 Z`} fill={WHITE} stroke={INK} strokeWidth={4} />{Array.from({ length: Math.floor(h / 52) }, (_, j) => <rect key={j} x={-100} y={30 + j * 52} width={200} height={16} rx={6} fill="#DDD3C2" />)}<text y={-24} textAnchor="middle" fill={col} style={{ font: '400 70px "Bebas Neue"' }}>{head}</text></g>
)
const Anchor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -160 V130 M-120 50 Q-110 160 0 160 Q110 160 120 50 M-70 -110 H70" stroke="#4A5464" strokeWidth={28} fill="none" strokeLinecap="round" /><circle cy={-190} r={32} fill="none" stroke="#4A5464" strokeWidth={16} /></g>
)
const Brain: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-140 20 Q-160 -120 -40 -140 Q0 -200 80 -152 Q180 -140 160 -20 Q180 80 80 100 Q0 140 -60 100 Q-160 100 -140 20 Z" fill="#F2A7B5" stroke={INK} strokeWidth={7} /><path d="M0 -140 Q-20 -20 20 100 M-100 -40 Q-40 -20 -60 40 M80 -80 Q40 -20 100 40 M-60 -100 q30 20 10 50" stroke="#C9707F" strokeWidth={7} fill="none" /></g>
)
const Dome: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-200 0 Q-200 -260 0 -260 Q200 -260 200 0 Z" fill="#DCEAF2" opacity={0.45} stroke="#B9BEC6" strokeWidth={6} /><circle cy={-270} r={18} fill="#B9BEC6" /><path d="M-150 -60 Q-150 -200 -40 -220" stroke={WHITE} strokeWidth={10} fill="none" opacity={0.7} /></g>
)

// ------------------------------------------------------------ the beat engine: hard cut to each beat's setting on its line
type BeatDef = {
  at: string; scene: string; drawn: string[]; cues?: string[]
  Set: React.FC; light?: { x?: number; tone?: string; dim?: number }
  hero: (f: number, c: C) => React.ReactNode
  who?: { x: number; y?: number; s?: number; flip?: boolean; beats: (c: C) => [string, string, string][] }
}
const Beats: React.FC<{ f: number; c: C; id: string; list: BeatDef[]; head?: React.ReactNode }> = ({ f, c, id, list, head }) => {
  let i = 0
  for (let k = 0; k < list.length; k++) if (f >= c(list[k].at)) i = k
  const b = list[i], S = b.Set
  return (
    <g>
      <S />
      <Cine id={`${id}-${i}`} {...(b.light ?? {})} />
      {b.hero(f, c)}
      {b.who && <Person f={f} who="buyer" beats={b.who.beats(c).map(([a, p, e]) => [c(a), p, e]) as unknown as Beat[]} x={b.who.x} y={b.who.y ?? 1270} s={b.who.s ?? 1.2} flip={b.who.flip} />}
      {head}
    </g>
  )
}
const sceneList = (l: BeatDef[]) => l.map((b) => ({ at: b.at, name: b.scene, drawn: b.drawn }))
const beatList = (l: BeatDef[]) => [...new Set(l.flatMap((b) => [b.at, ...(b.cues ?? [])]))]
const STAGE_RED = () => <Stage col="#B8404F" dark="#5E1A24" />
const STAGE_BLUE = () => <Stage col="#3E6E9E" dark="#16283E" />
const STAGE_GOLD = () => <Stage col="#C9A45C" dark="#4A3416" />
const STAGE_GREEN = () => <Stage col="#4E8E6A" dark="#163A28" />

// ============================================================ HOOK (s1–s4)
const HOOK: BeatDef[] = [
  { at: 's1', scene: 'dining room', drawn: ['brick wall', 'paintings', 'pendant lamps', 'wine shelf', 'booths'], cues: ['s1:menu'], Set: DiningRoom,
    hero: (f, c) => <g opacity={on(f, c('s1:menu'), 6)}><Menu x={680} y={780} s={1.15} /></g>,
    who: { x: 250, beats: (c) => [['s1', 'idle', 'neutral'], ['s1:menu', 'read', 'neutral']] } },
  { at: 's1:crazy', scene: 'menu close-up', drawn: ['gingham cloth', 'candles', 'flower vase', 'cutlery'], cues: ['s1:expensive'], Set: TableClose, light: { tone: '#FFD98A' },
    hero: (f, c) => <g><Menu x={540} y={960} s={1.6} glow={on(f, c('s1:crazy'), 8)} /><Badge f={f} at={c('s1:expensive')} x={880} y={640} t="$$$" col={WINE} r={80} /></g> },
  { at: 's1:order', scene: 'dining room', drawn: ['brick wall', 'paintings', 'pendant lamps', 'wine shelf', 'booths'], cues: ['s1:cheaper', 's1:smart'], Set: DiningRoom,
    hero: (f, c) => <g><Menu x={680} y={780} s={1.15} hi={1} /><Tick f={f} at={c('s1:smart')} x={900} y={500} /></g>,
    who: { x: 250, beats: (c) => [['s1:order', 'point', 'smiling'], ['s1:smart', 'confident', 'smug']] } },
  { at: 's2', scene: 'red stage', drawn: ['pleated curtain', 'footlights', 'plank stage', 'pedestal'], cues: ['s2:huge', 's2:price'], Set: STAGE_RED, light: { tone: '#FFE9B8' },
    hero: (f, c) => <g><Pedestal x={540} y={1000} /><g opacity={on(f, c('s2'), 6)}><Lobster x={540} y={960} s={1.7} /></g><g opacity={on(f, c('s2:price'), 5)}><PriceTag x={560} y={640} t="$120" col={WINE} s={1.8 * pop(f, c('s2:price'))} rot={-6} /></g></g> },
  { at: 's3', scene: 'kitchen pass', drawn: ['white tiles', 'hanging pots', 'steel range', 'prep table'], cues: ['s3:sell'], Set: Kitchen, light: { tone: '#FFB86A' },
    hero: (f, c) => <g><path d="M300 520 H780" stroke="#6E7680" strokeWidth={8} />{[380, 700].map((x) => <g key={x}><path d={`M${x} 520 V600`} stroke="#6E7680" strokeWidth={5} /><path d={`M${x - 70} 640 L${x} 600 L${x + 70} 640 Z`} fill="#C0392B" /><path d={`M${x - 80} 660 L${x - 120} 900 H${x + 120} L${x + 80} 660 Z`} fill="#FF9A4A" opacity={0.2} /></g>)}<Lobster x={540} y={900} s={1.5} /><g opacity={on(f, c('s3:sell'), 5)} transform="translate(850 760) rotate(8)"><rect x={-90} y={-110} width={180} height={220} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-40} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>ORDERS</text><text y={70} textAnchor="middle" fill={WINE} style={{ font: '400 120px "Bebas Neue"' }}>0</text></g></g> },
  { at: 's3:everything', scene: 'table close-up', drawn: ['gingham cloth', 'candles', 'flower vase', 'chair back'], cues: ['s3:cheap'], Set: TableClose,
    hero: (f, c) => <g>{[0, 1, 2].map((k) => <g key={k} opacity={on(f, c('s3:everything') + k * 5, 5)}><Plate x={260 + k * 280} y={1000 + (k % 2) * 60} s={1.15} food={['#8A4A2A', '#F28C6A', '#E3B857'][k]} /><PriceTag x={260 + k * 280} y={860 + (k % 2) * 60} t={['$38', '$29', '$22'][k]} col={SAGE} s={0.7} /></g>)}<Stamp f={f} at={c('s3:cheap')} x={540} y={700} t="LOOKS CHEAP" col={SAGE} s={0.9} /></g> },
  { at: 's4', scene: 'back corridor', drawn: ['dark bricks', 'staff door', 'wall lamps', 'light spill'], cues: ['s4:secret'], Set: BackDoor, light: { tone: '#FFE6A8', dim: 0.55 },
    hero: () => null, who: { x: 640, s: 1.25, beats: () => [['s4', 'lookFar', 'thinking']] } },
]
const MnHook: React.FC<PieceProps> = ({ f, c }) => <Beats f={f} c={c} id="h3" list={HOOK} head={<Headline f={f} y={330} until={c('s4') + 8} lines={[[c('s1:crazy'), 'THE $120 LOBSTER', GOLD, 130], [c('s2'), 'WHY IS IT THERE?', WHITE, 130], [c('s3'), '', WHITE, 10], [c('s4'), 'THE SECRET', GOLD, 140]]} />} />

// ============================================================ TRICK 1: THE ANCHOR (s5–s7)
const ANCHOR: BeatDef[] = [
  { at: 's5', scene: 'harbour', drawn: ['sea', 'hills', 'sailboats', 'pier', 'crates'], cues: ['s5:anchor'], Set: Harbour, light: { tone: '#FFD9A0' },
    hero: (f, c) => <g><Card f={f} at={c('s5')} top="TRICK 1" big="THE ANCHOR" col={GOLD} y={480} /><g opacity={on(f, c('s5:anchor'), 5)} transform={`translate(0 ${lerp(-200, 0, on(f, c('s5:anchor'), 14))})`}><Anchor x={540} y={980} s={1.1} /></g></g> },
  { at: 's6', scene: 'sea floor', drawn: ['light rays', 'fish', 'sand ripples', 'seaweed', 'rocks'], cues: ['s6:big', 's6:price', 's6:number'], Set: UnderSea,
    hero: (f, c) => <g><path d="M540 0 V860" stroke="#C9A45C" strokeWidth={10} /><Anchor x={540} y={1060} s={1.2} /><g opacity={on(f, c('s6:price'), 5)}><PriceTag x={540} y={880} t="$120" col={WINE} s={1.3 * pop(f, c('s6:price'))} /></g><Badge f={f} at={c('s6:number')} x={840} y={640} t="#1" col={GOLD} r={80} /></g> },
  { at: 's6:brain', scene: 'blue stage', drawn: ['pleated curtain', 'footlights', 'plank stage', 'ruler'], cues: ['s6:compares'], Set: STAGE_BLUE, light: { tone: '#CFE6FF' },
    hero: (f, c) => <g><Brain x={540} y={800} s={1.6} /><g opacity={on(f, c('s6:compares'), 6)}><path d="M140 1120 H940" stroke={CREAM} strokeWidth={10} />{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${140 + k * 100} 1090 V1150`} stroke={CREAM} strokeWidth={6} />)}<PriceTag x={170} y={1040} t="$120" col={WINE} s={0.6} />{['$38', '$29', '$22'].map((t, k) => <g key={k} opacity={on(f, c('s6:compares') + 6 + k * 4, 4)}><PriceTag x={480 + k * 200} y={1040} t={t} col={SAGE} s={0.55} /></g>)}</g></g> },
  { at: 's7', scene: 'harbour pier', drawn: ['sea', 'hills', 'pier planks', 'rope posts', 'crates'], cues: ['s7:high', 's7:normal'], Set: () => <Harbour boats={false} />,
    hero: (f, c) => { const t = on(f, c('s7:high'), 14), a = (lerp(0, 12, t) * Math.PI) / 180, L = 320, px = 540, py = 540
      const lx = px - L * Math.cos(a), ly = py + L * Math.sin(a), rx = px + L * Math.cos(a), ry = py - L * Math.sin(a)
      // # one pan: two chains straight down from the arm end to a brass dish, the item sitting in the dish
      const pan = (x: number, y: number, item: React.ReactNode, tag: React.ReactNode, o = 1) => <g opacity={o}><path d={`M${x} ${y} L${x - 135} ${y + 260} M${x} ${y} L${x + 135} ${y + 260}`} stroke="#C9A45C" strokeWidth={6} /><path d={`M${x - 155} ${y + 260} Q${x} ${y + 350} ${x + 155} ${y + 260} Z`} fill="#D9B26A" stroke="#8A6A3A" strokeWidth={6} />{item}{tag}</g>
      return <g>
        <path d={`M${px - 90} 1225 L${px - 50} 1170 H${px + 50} L${px + 90} 1225 Z`} fill="#5A4028" /><rect x={px - 14} y={py} width={28} height={1175 - py} fill="#6B4A2E" />
        <path d={`M${lx} ${ly} L${rx} ${ry}`} stroke="#6B4A2E" strokeWidth={22} strokeLinecap="round" /><circle cx={px} cy={py} r={26} fill="#C9A45C" stroke="#5A4028" strokeWidth={6} />
        {pan(lx, ly, <Lobster x={lx} y={ly + 215} s={1.1} />, <PriceTag x={lx} y={ly + 400} t="$120" col={WINE} s={0.8} />)}
        {pan(rx, ry, <Plate x={rx} y={ry + 245} s={1.0} />, <PriceTag x={rx} y={ry + 400} t="$38" col={SAGE} s={0.8} />, on(f, c('s7:normal'), 5))}
      </g> } },
  { at: 's7:fair', scene: 'price close-up', drawn: ['gingham cloth', 'candles', 'flower vase', 'chair back'], cues: ['s7:cheap'], Set: TableClose, light: { tone: '#FFD98A' },
    hero: (f, c) => <g><PriceTag x={540} y={880} t="$38" col={SAGE} s={2.6} rot={-4} /><g opacity={1 - on(f, c('s7:cheap'), 4)}><Badge f={f} at={c('s7:fair')} x={860} y={640} t="FAIR?" col={SAGE} r={90} /></g><Stamp f={f} at={c('s7:cheap')} x={540} y={1100} t="NOT CHEAP" /></g> },
]
const MnAnchor: React.FC<PieceProps> = ({ f, c }) => <Beats f={f} c={c} id="a3" list={ANCHOR} />

// ============================================================ TRICK 2: THE MIDDLE (s8)
const MIDDLE: BeatDef[] = [
  { at: 's8', scene: 'cafe counter', drawn: ['tiled wall', 'chalk board', 'espresso machine', 'pastry case'], cues: ['s8:second', 's8:sneakier'], Set: CafeCounter, light: { tone: '#FFE0B0' },
    hero: (f, c) => <g><Card f={f} at={c('s8:second')} top="TRICK 2" big="THE MIDDLE" col="#3FD0C9" y={460} /><g opacity={on(f, c('s8:sneakier'), 6)} transform="translate(540 1150)"><circle cy={-330} r={70} fill="#C68A5E" stroke={INK} strokeWidth={4} /><path d="M-30 -310 Q0 -290 30 -310" stroke={INK} strokeWidth={6} fill="none" /><circle cx={-24} cy={-345} r={7} fill={INK} /><circle cx={24} cy={-345} r={7} fill={INK} /><path d="M-40 -360 l30 10 M40 -360 l-30 10" stroke={INK} strokeWidth={6} /><rect x={-100} y={-260} width={200} height={260} rx={50} fill="#2E3A32" stroke={INK} strokeWidth={4} /><rect x={-60} y={-230} width={120} height={230} fill={CREAM} /></g></g> },
  { at: 's8:three', scene: 'coffee counter close-up', drawn: ['tiled wall', 'chalk board', 'espresso machine', 'wood counter'], cues: ['s8:middle'], Set: CafeCounter,
    hero: (f, c) => <g>{[[250, 1.05, '#C9A45C'], [540, 1.4, '#8A5A34'], [850, 1.8, '#5A3A22']].map(([x, s, col], k) => <g key={k} opacity={on(f, c('s8:three') + k * 4, 4)}><Cup x={x as number} y={1100} s={s as number} col={col as string} hi={k === 1 ? on(f, c('s8:middle'), 8) : 0} /></g>)}<g opacity={on(f, c('s8:middle'), 5)} transform={`translate(540 ${lerp(1450, 1180, on(f, c('s8:middle'), 14))})`}><path d="M-44 120 V-10 Q-44 -56 0 -56 Q44 -56 44 -10 V120 Z" fill="#C68A5E" stroke={INK} strokeWidth={5} /></g><Tick f={f} at={c('s8:middle') + 10} x={540} y={640} /></g> },
]
const MnMiddle: React.FC<PieceProps> = ({ f, c }) => <Beats f={f} c={c} id="m3" list={MIDDLE} />

// ============================================================ THE CAMERA STUDY (s9–s15)
const crowd = (n: number, x0: number, y0: number, gap: number, s: number, hi = -1) => Array.from({ length: n }, (_, k) => <g key={k} opacity={hi >= 0 && k !== hi ? 0.55 : 1}><Mini x={x0 + k * gap} y={y0 + (k % 2) * 24} s={s} col={k === hi ? GOLD : SHIRT[k % 5]} skin={SKIN[k % 4]} /></g>)
const CAMS: BeatDef[] = [
  { at: 's9', scene: 'research office', drawn: ['daylight window', 'whiteboard chart', 'bookshelves', 'desk'], cues: ['s9:cameras'], Set: Lab, light: { tone: '#FFF3D6', dim: 0.3 },
    hero: (f, c) => <g>{[330, 760].map((x, k) => <g key={k}><Mini x={x} y={1110} s={2.3} col={k ? NAVY : '#5E3B22'} skin={SKIN[k]} /><rect x={x + 40} y={810} width={90} height={120} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} /></g>)}<g opacity={on(f, c('s9:cameras'), 5)}><Cam x={545} y={lerp(1110, 1010, on(f, c('s9:cameras'), 12))} s={1.3} col="#555" /></g></g> },
  { at: 's10', scene: 'camera shop window', drawn: ['brick shopfront', 'striped awning', 'window display', 'pavement'], cues: ['s10:people', 's10:two'], Set: CameraWindow, light: { tone: '#FFE9B8' },
    hero: (f, c) => <g><g opacity={on(f, c('s10:two'), 5)}><Cam x={300} y={760} s={1.4} col="#555" /><Cam x={780} y={760} s={1.4} col="#3A5A8C" /></g><g opacity={on(f, c('s10:people'), 6)}>{crowd(6, 180, 1240, 145, 1.5)}</g></g> },
  { at: 's10:170', scene: 'twin spotlight stage', drawn: ['pleated curtain', 'footlights', 'two pedestals', 'plank stage'], cues: ['s10:240'], Set: STAGE_BLUE, light: { x: 540, tone: '#CFE6FF' },
    hero: (f, c) => <g>{[[290, '#555', '$170', 's10:170'], [790, '#3A5A8C', '$240', 's10:240']].map(([x, col, t, cue]) => <g key={t as string} opacity={on(f, c(cue as string), 5)}><Pedestal x={x as number} y={1020} w={300} /><Cam x={x as number} y={900} s={1.7} col={col as string} /><PriceTag x={x as number} y={660} t={t as string} s={1.1 * pop(f, c(cue as string))} /></g>)}</g> },
  { at: 's11', scene: 'split stage', drawn: ['two coloured halves', 'footlights', 'plank stage', 'crowds'], cues: ['s11:split'], Set: () => <g><STAGE_BLUE /><rect x={540} y={0} width={540} height={1250} fill="#B8404F" opacity={0.55} /><path d="M540 0 V1920" stroke={CREAM} strokeWidth={8} /></g>,
    hero: (f, c) => <g><g opacity={on(f, c('s11:split'), 5)}>{crowd(5, 70, 1220, 100, 1.25)}{crowd(5, 610, 1220, 100, 1.25)}</g><Badge f={f} at={c('s11')} x={270} y={700} t="50%" col="#3A5A8C" r={120} /><Badge f={f} at={c('s11')} x={810} y={700} t="50%" col={WINE} r={120} /></g> },
  { at: 's12', scene: 'camera shop counter', drawn: ['wood-panel wall', 'shelves of lenses', 'spotlights', 'glass counter'], cues: ['s12:added', 's12:expensive', 's12:470'], Set: CameraCounter, light: { tone: '#FFE0A0' },
    hero: (f, c) => <g><Cam x={200} y={880} s={1.0} col="#555" /><Cam x={460} y={880} s={1.0} col="#3A5A8C" /><g opacity={on(f, c('s12:added'), 5) * (1 - on(f, c('s12:470'), 5))} transform={`translate(780 ${lerp(600, 870, on(f, c('s12:added'), 12))})`}><rect x={-140} y={-110} width={280} height={220} rx={10} fill="#C9A45C" stroke={INK} strokeWidth={5} /><path d="M-140 -40 H140 M0 -110 V110" stroke={INK} strokeWidth={5} /><g opacity={on(f, c('s12:expensive'), 5)} transform={`rotate(${lerp(0, -40, on(f, c('s12:expensive'), 10))} -140 -110)`}><rect x={-150} y={-136} width={300} height={34} rx={6} fill="#E0BE78" stroke={INK} strokeWidth={4} /></g></g><g opacity={on(f, c('s12:470'), 5)}><Cam x={780} y={860} s={1.9} col="#8C6A2A" /><PriceTag x={780} y={600} t="$470" col={WINE} s={1.2 * pop(f, c('s12:470'))} /></g></g> },
  { at: 's13', scene: 'shop floor', drawn: ['glass counter', 'shelves of lenses', 'spotlights', 'tiled floor'], cues: ['s13:five'], Set: CameraCounter,
    hero: (f, c) => <g><Cam x={540} y={600} s={1.3} col="#8C6A2A" /><g opacity={on(f, c('s13:five'), 5)}>{crowd(5, 150, 1230, 195, 2.0, 2)}</g><Badge f={f} at={c('s13:five')} x={540} y={860} t="1 IN 5" col={GOLD} r={100} /></g> },
  { at: 's14', scene: 'podium stage', drawn: ['pleated curtain', 'footlights', 'three podiums', 'plank stage'], cues: ['s14:57', 's14:22'], Set: STAGE_GREEN, light: { tone: '#E6FFE0' },
    hero: (f, c) => { const g = on(f, c('s14:57'), 16), d = on(f, c('s14:22'), 14)
      return <g>{[[220, lerp(110, 70, d), '#555', '22%', c('s14:22')], [540, lerp(110, 340, g), '#3A5A8C', '57%', c('s14:57')], [860, 90, '#8C6A2A', '21%', c('s14')]].map(([x, h, col, t, at], k) => <g key={k}><rect x={(x as number) - 130} y={1240 - (h as number) * 2} width={260} height={(h as number) * 2} fill={k === 1 ? SAGE : '#9AA2AA'} stroke={INK} strokeWidth={5} /><Cam x={x as number} y={1240 - (h as number) * 2 - 90} s={1.15} col={col as string} /><g opacity={on(f, at as number, 5)}><text x={x as number} y={1240 - (h as number) * 2 + 80} textAnchor="middle" fill={WHITE} style={{ font: '400 80px "Bebas Neue"' }}>{t}</text></g></g>)}</g> } },
  { at: 's15', scene: 'camera shop counter', drawn: ['wood-panel wall', 'shelves of lenses', 'spotlights', 'glass counter'], cues: ['s15:sell', 's15:pushed'], Set: CameraCounter,
    hero: (f, c) => <g><Cam x={200} y={880} s={1.0} col="#555" /><Cam x={480} y={880} s={1.3} col="#3A5A8C" /><Cam x={820} y={860} s={1.7} col="#8C6A2A" /><PriceTag x={820} y={lerp(620, 660, on(f, c('s15:sell'), 10))} t="$470" col={WINE} s={1.0} rot={lerp(0, 26, on(f, c('s15:sell'), 10))} /><g opacity={on(f, c('s15:pushed'), 5)}><path d={`M${lerp(760, 640, on(f, c('s15:pushed'), 12))} 1120 H600`} stroke={GOLD} strokeWidth={26} strokeLinecap="round" /><path d="M560 1120 l60 -46 v92 Z" fill={GOLD} /></g><Tick f={f} at={c('s15:pushed') + 10} x={480} y={640} /></g> },
]
const MnCameras: React.FC<PieceProps> = ({ f, c }) => <Beats f={f} c={c} id="c3" list={CAMS} />

// ============================================================ A MENU WORKS THE SAME (s16–s17)
const TABLE: BeatDef[] = [
  { at: 's16', scene: 'dining room', drawn: ['brick wall', 'paintings', 'pendant lamps', 'wine shelf', 'booths'], cues: ['s16:menu'], Set: DiningRoom, light: { tone: '#FFD98A' },
    hero: (f, c) => <g opacity={on(f, c('s16'), 6)}><Menu x={680} y={800} s={1.25} /></g>, who: { x: 240, beats: () => [['s16', 'read', 'thinking']] } },
  { at: 's16:giant', scene: 'menu close-up', drawn: ['gingham cloth', 'candles', 'flower vase', 'chair back'], cues: ['s16:below', 's16:safe'], Set: TableClose,
    hero: (f, c) => <g><Menu x={500} y={960} s={1.55} glow={on(f, c('s16:giant'), 8)} hi={f >= c('s16:safe') ? 1 : -1} /><g opacity={on(f, c('s16:below'), 5)}><path d="M860 640 Q960 780 860 900" stroke={GOLD} strokeWidth={14} fill="none" /><path d="M860 900 l-34 -14 l38 -30" stroke={GOLD} strokeWidth={14} fill="none" /></g><Stamp f={f} at={c('s16:safe')} x={560} y={1440} t="SAFE CHOICE" col={SAGE} rot={-4} s={0.85} /></g> },
  { at: 's17', scene: 'kitchen pass', drawn: ['white tiles', 'hanging pots', 'steel range', 'prep table'], cues: ['s17:many', 's17:order'], Set: Kitchen, light: { tone: '#FFB86A' },
    hero: (f, c) => <g><Lobster x={540} y={820} s={1.4} /><g opacity={on(f, c('s17:order'), 5)}>{[0, 1].map((k) => <g key={k} transform={`translate(${lerp(400 + k * 280, 180 + k * 720, on(f, c('s17:order'), 30))} 1240)`}><Mini x={0} y={0} s={2.2} col={INK} skin={SKIN[k + 1]} /><Plate x={90} y={-200} s={0.7} /></g>)}</g><Badge f={f} at={c('s17:many')} x={850} y={600} t="FEW" col={WINE} r={80} /></g> },
  { at: 's17:job', scene: 'gold stage', drawn: ['pleated curtain', 'footlights', 'pedestal', 'plank stage'], Set: STAGE_GOLD,
    hero: (f, c) => <g><Pedestal x={540} y={1000} /><Lobster x={540} y={960} s={1.6} /><g transform={`translate(780 640) scale(${pop(f, c('s17:job'))})`}><path d="M-40 -150 L0 -60 L40 -150" stroke={WINE} strokeWidth={26} fill="none" /><circle r={80} fill={GOLD} stroke={INK} strokeWidth={6} /><path d="M-30 0 l20 22 l42 -48" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" /></g></g> },
]
const MnTable: React.FC<PieceProps> = ({ f, c }) => <Beats f={f} c={c} id="t3" list={TABLE} head={<Headline f={f} y={330} until={c('s18')} lines={[[c('s17:job'), 'JOB DONE', GOLD, 150]]} />} />

// ============================================================ TRICK 3: NO DOLLAR SIGN (s18–s21)
const DOLLAR: BeatDef[] = [
  { at: 's18', scene: 'dining room', drawn: ['brick wall', 'paintings', 'pendant lamps', 'wine shelf', 'booths'], cues: ['s18:hiding', 's18:sight'], Set: DiningRoom, light: { tone: '#FFC98A', dim: 0.5 },
    hero: (f, c) => <g><Card f={f} at={c('s18')} top="TRICK 3" big="NO $ SIGN" col="#FF8A5C" y={500} /><g opacity={on(f, c('s18:sight'), 5)} transform={`translate(540 900) scale(${pop(f, c('s18:sight'))})`}><path d="M-160 0 Q0 -120 160 0 Q0 120 -160 0 Z" fill={WHITE} stroke={INK} strokeWidth={7} /><circle r={52} fill={NAVY} /><circle cx={16} cy={-16} r={14} fill={WHITE} /></g></g> },
  { at: 's18:dollar', scene: 'menu close-up', drawn: ['gingham cloth', 'candles', 'flower vase', 'chair back'], cues: ['s18:sign'], Set: TableClose,
    hero: (f, c) => <g><Menu x={500} y={960} s={1.55} dollar={!(f >= c('s18:sign') + 10)} />{[0, 1, 2, 3].map((k) => <g key={k} opacity={1 - on(f, c('s18:sign') + 18, 8)} transform={`translate(${lerp(700, 930, on(f, c('s18:sign'), 18))} ${lerp(760 + k * 155, 560 + k * 60, on(f, c('s18:sign'), 18))})`}><circle r={42} fill={GOLD} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" fill={WINE} style={{ font: '400 58px "Bebas Neue"' }}>$</text></g>)}</g> },
  { at: 's19', scene: 'cooking school kitchen', drawn: ['white tiles', 'hanging pots', 'steel range', 'prep table', 'produce crate'], cues: ['s19:201', 's19:restaurant', 's19:cooking'], Set: Kitchen,
    hero: (f, c) => <g>{[300, 540, 780].map((x, k) => <g key={k} opacity={on(f, c('s19:cooking') + k * 3, 4)} transform={`translate(${x} 1240)`}><path d="M-50 -400 Q-74 -470 -14 -470 Q0 -510 44 -470 Q90 -470 60 -400 Z" fill={WHITE} stroke="#B9BEC6" strokeWidth={5} /><circle cy={-350} r={52} fill={SKIN[k]} stroke={INK} strokeWidth={3} /><rect x={-72} y={-296} width={144} height={296} rx={40} fill={WHITE} stroke="#B9BEC6" strokeWidth={5} /></g>)}<Badge f={f} at={c('s19:201')} x={540} y={620} t="201" col={NAVY} r={110} /><g opacity={on(f, c('s19:restaurant'), 5)}><text x={540} y={490} textAnchor="middle" fill={NAVY} style={{ font: '400 54px "Bebas Neue"', letterSpacing: 6 }}>DINERS</text></g></g> },
  { at: 's20', scene: 'receipt close-up', drawn: ['gingham cloth', 'candles', 'flower vase', 'chair back'], cues: ['s20:without', 's20:8'], Set: TableClose, light: { tone: '#FFE9B8' },
    hero: (f, c) => <g><Receipt x={300} y={640} h={420} head="$38" /><g opacity={on(f, c('s20:without'), 5)}><Receipt x={780} y={640} h={420 + 160 * on(f, c('s20:8'), 14)} head="38" col={SAGE} /></g><Badge f={f} at={c('s20:8')} x={780} y={500} t="+8%" col={SAGE} r={90} /></g> },
  { at: 's21', scene: 'red stage', drawn: ['pleated curtain', 'footlights', 'plank stage', 'spotlight'], cues: ['s21:reminds', 's21:paying'], Set: STAGE_RED,
    hero: (f, c) => <g><g opacity={on(f, c('s21:reminds'), 5)} transform={`translate(640 620) scale(${pop(f, c('s21:reminds'))})`}><text textAnchor="middle" y={120} fill={WINE} stroke={CREAM} strokeWidth={6} paintOrder="stroke" style={{ font: '400 360px "Bebas Neue"' }}>$</text></g><Wallet x={640} y={1060} s={1.3} shake={f >= c('s21:paying') && f < c('s21:paying') + 12 ? ((f % 4) - 1.5) * 8 : 0} /></g>,
    who: { x: 230, s: 1.2, beats: () => [['s21', 'idle', 'neutral'], ['s21:paying', 'shock', 'shocked']] } },
]
const MnDollar: React.FC<PieceProps> = ({ f, c }) => <Beats f={f} c={c} id="d3" list={DOLLAR} />

// ============================================================ TWIST, PAYOFF, CTA (s22–cta)
const END: BeatDef[] = [
  { at: 's22', scene: 'research library', drawn: ['tall bookshelves', 'library ladder', 'wood floor'], cues: ['s22:twist'], Set: Library, light: { tone: '#FFD98A', dim: 0.5 },
    hero: (f, c) => <Card f={f} at={c('s22:twist')} top="BUT HERE'S THE" big="TWIST" col={GOLD} y={760} rot={-6} /> },
  { at: 's22:every', scene: 'library desk', drawn: ['tall bookshelves', 'library ladder', 'wood floor', 'reading desk'], cues: ['s22:works'], Set: Library,
    hero: (f, c) => <g><rect x={60} y={1120} width={960} height={40} fill="#6B4528" />{[0, 1, 2].map((k) => <g key={k} opacity={on(f, c('s22:every') + k * 4, 4)} transform={`translate(${220 + k * 320} 1000) scale(1.3)`}><path d="M-110 -60 L0 -40 L110 -60 V60 L0 80 L-110 60 Z" fill={CREAM} stroke={INK} strokeWidth={4} /><path d="M0 -40 V80" stroke={INK} strokeWidth={3} />{k === 2 ? <g opacity={on(f, c('s22:works'), 5)}><path d="M-70 -14 L-24 32 M-24 -14 L-70 32" stroke={WINE} strokeWidth={10} strokeLinecap="round" /></g> : <path d="M-76 10 l16 18 l32 -36" stroke={SAGE} strokeWidth={10} fill="none" strokeLinecap="round" />}</g>)}</g> },
  { at: 's23', scene: 'gold stage', drawn: ['pleated curtain', 'footlights', 'pedestal', 'plank stage'], cues: ['s23:nothing'], Set: STAGE_GOLD,
    hero: (f, c) => <g><Pedestal x={540} y={1020} /><g opacity={on(f, c('s23:nothing'), 5)}><PriceTag x={540} y={860} t="COST: $0" col={GOLD} s={2.0 * pop(f, c('s23:nothing'))} /></g></g> },
  { at: 's23:experts', scene: 'consultant office', drawn: ['daylight window', 'whiteboard', 'bookshelves', 'desk'], cues: ['s23:tell'], Set: Lab, light: { tone: '#FFF3D6', dim: 0.3 },
    hero: (f, c) => <g><g transform="translate(725 490)"><rect x={-180} y={-150} width={360} height={300} fill={CREAM} stroke={INK} strokeWidth={4} /><rect x={-160} y={-130} width={320} height={60} fill="none" stroke={WINE} strokeWidth={8} />{[0, 1, 2].map((k) => <rect key={k} x={-140} y={-40 + k * 60} width={280} height={20} rx={8} fill="#C9BBA0" />)}</g><Tick f={f} at={c('s23:tell')} x={940} y={400} s={0.9} /></g>,
    who: { x: 260, s: 1.25, beats: () => [['s23:experts', 'explain', 'smiling'], ['s23:tell', 'pointUp', 'smug']] } },
  { at: 's24', scene: 'candlelit table', drawn: ['green wainscot', 'night window', 'candles', 'flower vase', 'wine glasses'], cues: ['s24:crazy'], Set: CandleTable, light: { tone: '#FFC98A', dim: 0.5 },
    hero: (f, c) => <g><Menu x={680} y={900} s={1.2} glow={on(f, c('s24:crazy'), 8)} /></g>, who: { x: 240, beats: () => [['s24', 'read', 'thinking']] } },
  { at: 's24:question', scene: 'candlelit menu close-up', drawn: ['green wainscot', 'night window', 'candles', 'flower vase', 'tablecloth'], cues: ['s24:me', 's24:below'], Set: CandleTable, light: { tone: '#FFC98A' },
    hero: (f, c) => <g><Menu x={480} y={1000} s={1.5} glow={1} hi={f >= c('s24:below') ? 1 : -1} /><g opacity={on(f, c('s24:me'), 5)}><Prop id="question" x={880} y={720} size={220} f={f} /></g></g> },
  { at: 's25', scene: 'gold stage', drawn: ['pleated curtain', 'footlights', 'pedestal', 'plank stage'], cues: ['s25:never', 's25:sale'], Set: STAGE_GOLD,
    hero: (f, c) => <g><Pedestal x={540} y={1000} /><Lobster x={540} y={960} s={1.5} /><g opacity={on(f, c('s25:never'), 5)} transform={`translate(0 ${lerp(-260, 0, on(f, c('s25:never'), 12))})`}><Dome x={540} y={980} s={1.5} /></g><Stamp f={f} at={c('s25:sale')} x={540} y={600} t="NOT FOR SALE" s={0.95} /></g> },
  { at: 's25:feel', scene: 'candlelit table', drawn: ['green wainscot', 'night window', 'candles', 'flower vase', 'wine glasses'], cues: ['s25:saving'], Set: CandleTable,
    hero: (f, c) => <g><Plate x={700} y={1100} s={1.6} /><Receipt x={760} y={560} h={260} head="$38" col={SAGE} /><Tick f={f} at={c('s25:saving')} x={940} y={500} /></g>,
    who: { x: 250, beats: () => [['s25:feel', 'confident', 'smiling']] } },
  { at: 'cta', scene: 'casino floor', drawn: ['patterned carpet', 'slot machines', 'chandeliers'], cues: ['cta:casinos', 'cta:clocks', 'cta:windows', 'cta:follow'], Set: CasinoFloor, light: { tone: '#FFD98A' },
    hero: (f, c) => { const no = (x: number, at: number, icon: React.ReactNode) => <g opacity={on(f, at, 5)} transform={`translate(${x} 500) scale(${pop(f, at)})`}><circle r={120} fill="#2A0A12" stroke="#C9A45C" strokeWidth={8} />{icon}<circle r={96} fill="none" stroke="#E5484D" strokeWidth={16} /><path d="M-68 -68 L68 68" stroke="#E5484D" strokeWidth={16} strokeLinecap="round" /></g>
      return <g>
        {no(560, c('cta:clocks'), <g><circle r={58} fill={CREAM} /><path d="M0 0 V-38 M0 0 L28 14" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>)}
        {no(860, c('cta:windows'), <g><rect x={-54} y={-54} width={108} height={108} fill="#9EC9E6" stroke={CREAM} strokeWidth={8} /><path d="M0 -54 V54 M-54 0 H54" stroke={CREAM} strokeWidth={8} /></g>)}
        <g opacity={on(f, c('cta:casinos'), 5)}><Prop id="dice" x={800} y={1180} size={220} f={f} /></g>
      </g> },
    who: { x: 230, beats: () => [['cta', 'idle', 'thinking'], ['cta:follow', 'waveA', 'smiling']] } },
]
const MnEnd: React.FC<PieceProps> = ({ f, c }) => <Beats f={f} c={c} id="e3" list={END} head={<Headline f={f} y={330} until={c('s25')} lines={[[c('s24:question'), 'FOR YOU…', WHITE, 130], [c('s24:below'), '…OR THE DISH BELOW?', GOLD, 104]]} />} />

// # named makePiece so each id appears as a literal makePiece('id' — the render art fingerprint finds pieces that way
const makePiece = (id: string, title: string, mood: 'dark' | 'light', Component: React.FC<PieceProps>, list: BeatDef[], sfx: [string, string, number][]) =>
  registerPiece(id, title, { canvas: 'tall', mood, Component, scenes: sceneList(list), beats: beatList(list), sfx })
export const MENUDECOY3 = [
  makePiece('mn3-hook', 'v3 cinematic hook: dining room → menu close-up with the $120 lobster glowing → you point at the steak → lobster on a red-curtain stage pedestal with a giant $120 tag → kitchen pass, lobster under heat lamps, 0 ORDERS ticket → three cheaper plates, LOOKS CHEAP → back corridor, light through the staff door (THE SECRET)', 'dark', MnHook, HOOK, [['s1:crazy', 'impact', 0.45], ['s2:price', 'thud', 0.4], ['s3:sell', 'pop', 0.3], ['s3:cheap', 'ding', 0.3]]),
  makePiece('mn3-anchor', 'v3 TRICK 1 THE ANCHOR: harbour card + anchor drops → sea floor, anchor with $120 tag, #1 → blue stage, giant brain with a ruler measuring other prices from $120 → pier balance, lobster outweighs the steak → $38 tag close-up FAIR? then NOT CHEAP stamp', 'light', MnAnchor, ANCHOR, [['s5:anchor', 'thud', 0.5], ['s6:compares', 'swish', 0.3], ['s7:high', 'swish', 0.3], ['s7:cheap', 'impact', 0.4]]),
  makePiece('mn3-middle', 'v3 TRICK 2 THE MIDDLE: café counter card + a sly barista → three cups small/medium/large, a hand picks the middle, tick', 'light', MnMiddle, MIDDLE, [['s8:second', 'chime', 0.4], ['s8:middle', 'pop', 0.35]]),
  makePiece('mn3-cameras', 'v3 camera study: research office, two researchers and a camera → shop window with two cameras and shoppers → twin spotlight stage $170 / $240 → split stage 50% / 50% → shop counter, box opens, gold $470 camera → shop floor 1 IN 5 → podium stage, middle podium rises to 57% → gold arrow pushes to the middle', 'dark', MnCameras, CAMS, [['s10:170', 'pop', 0.3], ['s10:240', 'pop', 0.3], ['s12:470', 'thud', 0.45], ['s14:57', 'ding', 0.4], ['s15:pushed', 'swish', 0.3]]),
  makePiece('mn3-table', 'v3 a menu works the same: dining room menu → menu close-up, arrow down, SAFE CHOICE stamp → kitchen pass, lobster untouched while waiters carry steaks → gold stage, lobster with a medal (JOB DONE)', 'light', MnTable, TABLE, [['s16:safe', 'ding', 0.35], ['s17:order', 'swish', 0.3], ['s17:job', 'chime', 0.4]]),
  makePiece('mn3-dollar', 'v3 TRICK 3 NO $ SIGN: dining room card + a big eye → menu close-up, $ coins fly off the prices → cooking-school kitchen, three chefs and 201 diners → two receipts, the one without $ grows, +8% → red stage, a giant $ looms over a flinching wallet', 'dark', MnDollar, DOLLAR, [['s18:sign', 'swish', 0.35], ['s19:201', 'pop', 0.3], ['s20:8', 'cash', 0.4], ['s21:paying', 'thud', 0.35]]),
  makePiece('mn3-end', 'v3 twist and payoff: library TWIST card → study books tick tick cross → gold stage COST: $0 → consultant at a menu-layout board → candlelit table, the menu glows → menu close-up with a question mark (FOR YOU… OR THE DISH BELOW?) → lobster sealed under a glass dome, NOT FOR SALE → your plate and receipt, tick → casino floor CTA, crossed-out clock and window', 'dark', MnEnd, END, [['s22:twist', 'impact', 0.45], ['s23:nothing', 'pop', 0.3], ['s24:question', 'chime', 0.35], ['s25:sale', 'thud', 0.4], ['cta:clocks', 'tick', 0.35]]),
]
