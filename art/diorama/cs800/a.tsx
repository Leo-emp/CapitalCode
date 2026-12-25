// ============================================================
// "How to Get an 800 Credit Score": HOOK (s1). A sunlit atrium: four honey-wood steps rise to a locked green door
// with a brass 800 plaque (the open question, answered at the end when it swings open). Above it hangs the SCORE
// DIAL, which pops in on "credit score" and sweeps to 640. On "step by step" the four steps light up one by one and
// each tread gets its step's prop (autopay phone, a nearly empty LIMIT glass, the old card in glasses, a crossed-out
// application). You stand at the foot of the stair and point the way up.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, type At } from '../story/kit'
import { INK, GOLD, GREEN, RED, PAPER, STEEL2, BB, Glow, pop, spring, tw, ScoreDial, CCard, Toggle, Sparkles, PLUM, PLUM2 } from './kit'
import { FL, Atrium, STAIR } from './sets'

const P = (x: number, y: number, s: number): At => ({ x, y, scale: s })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// # small tread props
const MiniPhone: React.FC<{ x: number; y: number; s: number; on: number }> = ({ x, y, s, on }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-200} width={120} height={200} rx={20} fill="#22202E" stroke={INK} strokeWidth={6} />
    <rect x={-50} y={-188} width={100} height={176} rx={12} fill="#F7F8FC" />
    <text x={0} y={-140} textAnchor="middle" fill={INK} style={BB(26, 1)}>AUTOPAY</text>
    <Toggle x={0} y={-90} on={on} s={0.8} />
  </g>
)
const LimitGlass: React.FC<{ x: number; y: number; s: number; fill: number }> = ({ x, y, s, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -200 L-50 0 H50 L60 -200Z" fill="#DFF3FF" opacity={0.7} stroke={INK} strokeWidth={6} />
    <path d={`M${-50 - 10 * fill} ${-200 * fill} L-50 0 H50 L${50 + 10 * fill} ${-200 * fill}Z`} fill={GREEN} opacity={0.85} />
    <text x={0} y={-120} textAnchor="middle" fill={INK} style={BB(30, 2)}>LIMIT</text>
    <path d="M-40 -186 V-30" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />
  </g>
)
const Application: React.FC<{ x: number; y: number; s: number; x2: number }> = ({ x, y, s, x2 }) => (
  <g transform={`translate(${x} ${y}) rotate(-6) scale(${s})`}>
    <rect x={-80} y={-200} width={160} height={200} rx={8} fill={PAPER} stroke={INK} strokeWidth={6} />
    <text x={0} y={-160} textAnchor="middle" fill={INK} style={BB(26, 1)}>APPLY</text>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-56 ${-128 + i * 28} H56`} stroke={STEEL2} strokeWidth={5} />)}
    {x2 > 0 && <path d={`M-70 -190 L${-70 + 140 * x2} ${-190 + 180 * x2} M70 -190 L${70 - 140 * x2} ${-190 + 180 * x2}`} stroke={RED} strokeWidth={14} strokeLinecap="round" />}
  </g>
)

// ============================================================ HOOK (s1)
const CsHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), exactly = c('s1:exactly'), eight = c('s1:eight'), credit = c('s1:credit'), step = c('s1:step'), by = c('s1:by'), step2 = c('s1:step#2')
  const end = step2 + 14
  const litAt = [step, step + 5, by, step2]
  const lit = litAt.map((a) => pop(f, a, 6))
  const pose = act(f, [[s1, 'lookFar', 'thinking'], [exactly, 'pointUp', 'smiling'], [credit, 'explain', 'smiling'], [step, 'present', 'smiling'], [step2, 'confident', 'smug']])
  const hero = P(250, FL, 1.22)
  const score = f < credit ? 300 : lerp(300, 640, tw(f, credit, 18))
  const z = lerp(1, 1.05, clamp01((f - s1) / Math.max(1, end - s1)))
  const tread = (i: number) => ({ x: STAIR[i].x1 - 95, y: STAIR[i].top + 6 })
  return <Shot cam={{ x: 540, y: 980, z }}>
    <Atrium id="hk" t={f} lit={lit} />
    {/* the score dial over the door */}
    <g opacity={pop(f, credit, 6)}>
      <path d="M460 270 L540 200 L620 270" stroke={INK} strokeWidth={5} fill="none" />
      <circle cx={540} cy={200} r={10} fill={GOLD} stroke={INK} strokeWidth={4} />
      <ScoreDial x={540} y={440} s={0.78 * (f < credit ? 1 : spring(f, credit, 12))} score={score} id="hk-dial" t={f} glow={pop(f, credit, 10) * 0.5} />
    </g>
    {/* the 800 plaque flashes on "eight hundred" */}
    <Glow id="hk-800" x={540} y={735} r={150} c={GOLD} o={0.9 * pop(f, eight, 6) * (1 - pop(f, eight + 14, 10))} />
    <Sparkles x={460} y={680} w={160} h={110} t={f} n={6} c={GOLD} o={pop(f, eight, 6)} />
    {/* tread props land as each step lights */}
    {(() => { const p = tread(0), k = spring(f, litAt[0], 10); return k > 0 ? <MiniPhone x={p.x} y={p.y} s={0.5 * k} on={pop(f, litAt[0] + 8, 8)} /> : null })()}
    {(() => { const p = tread(1), k = spring(f, litAt[1], 10); return k > 0 ? <LimitGlass x={p.x} y={p.y} s={0.5 * k} fill={0.08 * pop(f, litAt[1] + 6, 10)} /> : null })()}
    {(() => { const p = tread(2), k = spring(f, litAt[2], 10); return k > 0 ? <CCard x={p.x} y={p.y - 52} s={0.34 * k} r={-8} col={[PLUM, PLUM2]} mood="happy" glasses t={f} /> : null })()}
    {(() => { const p = tread(3), k = spring(f, litAt[3], 10); return k > 0 ? <Application x={p.x} y={p.y} s={0.45 * k} x2={pop(f, litAt[3] + 6, 8)} /> : null })()}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="hk-g" tint="#FFB86B" tintO={0.06} vig={0.32} />
  </Shot>
}

export const CS800_A = [
  makePiece('cs-hook', '800 credit score Hero Explains hook: sunlit atrium, four honey-wood steps up to a locked green door with a brass 800 plaque; the score dial pops in over the door and sweeps to 640; the four steps light up with their props',
    { canvas: 'tall', mood: 'light', Component: CsHook, beats: beat('s1', ['', 'exactly', 'eight', 'credit', 'step', 'by', 'step#2']),
      scenes: [S('s1', 'the stair to 800', ['atrium', 'arched windows', 'pendant lamps', 'plants', 'stair', 'green door', '800 plaque', 'score dial', 'autopay phone', 'limit glass', 'old card', 'application'])],
      sfx: [['s1:credit', 'pop', 0.4], ['s1:step#2', 'pop', 0.35]] }),
]
