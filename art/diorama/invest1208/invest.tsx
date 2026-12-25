// ============================================================
// HERO EXPLAINS "How to Invest Your First $1,000" (job 20261208-1531), owner-written script, 110 s.
// New visual rules (owner 2026-12-08): every shot acts out its line; the surprise is in HOW (the money itself
// acts: ten $100 "buddies" lounge, march, build, ride into funds); the hero only where the line is about "you";
// every shot a rich set; tension → relief → pride; playful and always moving. Hard cuts (format default).
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { Kitchen, KitchenTable, Phone, NumBadge } from '../heropay/sets'
import { Label, Sparkle, Zzz } from '../goals25/props'
import { FL, Bedroom } from '../goals25/sets'
import { P, still, beat, S, pop, spring, H } from '../goals25/kit'
import { Buddy, GoldBar, CashStack, Piggy, Confetti, Sofa, WallClock, Vault, Site, BB, INK, Glow, GREEN, BUTTER } from './props'

// # where the ten buddies stand on the kitchen table (two rows of five)
// # back row stands on the kitchen counter (top y 920), front row on the table
// # owner 2026-12-08: animations finish before the cut
const fin = (f: number, a: number, b: number, pad = 10) => clamp01((f - a) / Math.max(6, b - pad - a))
const ROW = (i: number) => ({ x: i < 5 ? 260 + i * 140 : 150 + (i - 5) * 195, y: i < 5 ? 924 : 1268, s: i < 5 ? 0.8 : 1.12 })

// ============================================================ HOOK (s1-s3)
const IHook: React.FC<PieceProps> = ({ f, c, to }) => {
  const s1 = c('s1'), thousand = c('s1:thousand'), step = c('s1:step'), beginners = c('s1:beginners')
  // # owner 2026-12-08 removed s2 + s3 ("So, you've finally saved..." / "Instead of letting it sit..."): the hook is s1 only
  const shot = cut(f, [[s1, 'ten'], [step - 4, 'stairs']])

  if (shot === 'ten') {
    // # sunny kitchen: ten $100 buddies pop up on the table one by one and wave; a "$1,000" tag lands above them
    return <Shot cam={still()}>
      <Kitchen id="ih" t={f} />
      <KitchenTable x={540} y={1260} w={1040} />
      {Array.from({ length: 10 }, (_, i) => {
        const k = pop(f, s1 + 2 + i * 4, 8), at = ROW(i)
        return k > 0 && <Buddy key={i} x={at.x} y={at.y + (1 - k) * 80} s={at.s * spring(f, s1 + 2 + i * 4)} t={f + i * 11} mood={i === 3 ? 'proud' : 'happy'} />
      })}
      <g opacity={pop(f, thousand, 8)} transform={`translate(540 500) scale(${spring(f, thousand)}) rotate(-3)`}>
        <rect x={-250} y={-100} width={500} height={200} rx={34} fill={GREEN} stroke={INK} strokeWidth={10} />
        <text y={62} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(170)}>$1,000</text>
      </g>
      <Glow id="ih-g" x={540} y={1050} r={560} c="#FFF2C0" o={0.25} />
      <Grade id="ih-gr" tint="#FFB86A" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'stairs') {
    // # "step by step for beginners": the cash rises into a five-step staircase, and one little buddy climbs it
    const k = clamp01((f - step) / 14)
    const climb = fin(f, step + 4, to)
    const st = Math.min(4, Math.floor(climb * 5)), u = (climb * 5) % 1
    const sx = (i: number) => 180 + i * 180
    const top = (i: number) => 1240 - (i + 1) * 4 * 26
    const bx = lerp(sx(st), sx(Math.min(4, st + 1)), st < 4 ? Math.max(0, (u - 0.5) * 2) : 0)
    const by = top(st) - Math.sin(Math.min(1, u * 2) * Math.PI) * 60
    return <Shot cam={still()}>
      <Kitchen id="is" t={f} />
      <KitchenTable x={540} y={1260} w={1040} />
      {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(0 ${(1 - k) * 200})`} opacity={k}>
        <CashStack x={sx(i)} y={1240} w={176} n={(i + 1) * 4} />
        <NumBadge x={sx(i)} y={1240 - (i + 1) * 52 - 4} n={`${i + 1}`} k={pop(f, step + 4 + i * 4, 6)} />
      </g>)}
      <Buddy x={bx} y={by} s={0.95} t={f} mood={st === 4 ? 'proud' : 'happy'} walk={f} />
      {st === 4 && <Sparkle x={sx(4)} y={top(4) - 260} k={clamp01((f - beginners) / 20)} r={170} />}
      <Grade id="is-gr" tint="#FFB86A" tintO={0.04} vig={0.28} />
    </Shot>
  }
  return null
}

export const INVEST1208 = [
  makePiece('inv-hook', 'Invest your first $1,000 hook: ten $100 bill buddies pop up on a sunny kitchen counter and table under a $1,000 tag, then the cash rises into a numbered 5-step staircase a buddy climbs to the top',
    { canvas: 'tall', mood: 'light', Component: IHook, beats: [...beat('s1', ['', 'invest', 'thousand', 'step', 'beginners'])],
      scenes: [S('s1', 'ten buddies', ['kitchen', 'table', 'ten bill buddies', '$1,000 tag']), S('s1:step', 'step by step', ['kitchen', 'cash staircase', 'numbers 1-5', 'climbing buddy'])], sfx: [] }),
]
