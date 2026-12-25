// ============================================================
// "How to Become an Entrepreneur": HOOK (s1). Night garage workshop, you at your bench under a swinging bulb with a
// glowing IDEA box. On "become" the roll-up door starts rising; by "entrepreneur" it is up and dawn floods in:
// a green hill with EIGHT numbered stepping stones winding up to a dark glass tower whose sign, YOUR BUSINESS,
// is unlit (the open question: it lights on "Congrats" at the very end). On "step by step" the stones light up
// gold one after another; on "beginners" a START signpost pops up at stone one and you give a thumbs up.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, type At } from '../story/kit'
import { INK, PAPER, WOOD, WOODL, GOLD, pop, spring, tw, Sparkles } from './kit'
import { FL, Garage, DawnView, Workbench, PATH } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// # wooden START signpost (x = post base)
const StartSign: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cx={0} cy={4} rx={30} ry={7} fill="#0D0A1E" opacity={0.25} />
    <rect x={-7} y={-150} width={14} height={150} fill={WOOD} stroke={INK} strokeWidth={4} />
    <path d="M-60 -150 H50 L74 -124 L50 -98 H-60Z" fill={WOODL} stroke={INK} strokeWidth={5} />
    <text x={-2} y={-112} textAnchor="middle" fill={INK} style={{ font: '400 34px "Bebas Neue"', letterSpacing: 2 }}>START</text>
  </g>
)

// ============================================================ HOOK (s1)
const EnHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), become = c('s1:become'), ent = c('s1:entrepreneur'), step = c('s1:step'), by = c('s1:by'), step2 = c('s1:step#2'), beg = c('s1:beginners')
  const up = tw(f, become - 2, Math.max(8, ent + 8 - become))
  const light = tw(f, ent - 4, 14)
  // # stones light one after another on "step by step"
  const litAt = [step, step + 3, step + 6, by, by + 3, step2, step2 + 3, step2 + 6]
  const lit = litAt.map((a) => pop(f, a, 6))
  const pose = act(f, [[s1, 'scratchHead', 'thinking'], [become, 'lookFar', 'thinking'], [ent, 'pointUp', 'shocked'], [step, 'present', 'smiling'], [step2, 'explain', 'smiling'], [beg, 'thumbsUp', 'smiling']])
  const hero = P(290, FL, 1.2)
  const z = lerp(1, 1.04, clamp01((f - s1) / 90))
  return <Shot cam={{ x: 540, y: 960, z }}>
    <Garage id="hk" t={f} up={up} light={light}>
      <DawnView id="hkv" t={f} lit={lit} tower={0} sunUp={tw(f, ent, 60)} />
      {/* START sign at stone one */}
      <StartSign x={PATH[0].x + 150} y={PATH[0].y + 30} k={0.8 * spring(f, beg, 10)} />
      <Sparkles x={PATH[0].x + 60} y={PATH[0].y - 170} w={160} h={80} t={f} n={5} c={GOLD} o={pop(f, beg, 6) * (1 - pop(f, beg + 20, 10))} />
    </Garage>
    <Workbench id="hkb" x={720} top={1200} t={f} lamp={1 - light * 0.4} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="hk-g" tint="#FFB86B" tintO={0.05 + 0.04 * light} vig={0.34} />
  </Shot>
}

export const ENTX_A = [
  makePiece('en-hook', 'Entrepreneur Hero Explains hook: night garage workshop, the roll-up door rises and dawn floods in; eight numbered stepping stones wind up a green hill to a dark glass tower with an unlit YOUR BUSINESS sign; the stones light gold on "step by step"; a START sign pops at stone one',
    { canvas: 'tall', mood: 'light', Component: EnHook, beats: beat('s1', ['', 'become', 'entrepreneur', 'step', 'by', 'step#2', 'beginners']),
      scenes: [S('s1', 'garage door opens onto the path', ['garage workshop', 'roll-up door', 'pegboard tools', 'shelves', 'workbench', 'laptop', 'idea box', 'cat', 'dawn sky', 'hills', 'eight stones', 'tower', 'start sign'])],
      sfx: [['s1:become', 'swish', 0.3], ['s1:beginners', 'pop', 0.35]] }),
]
