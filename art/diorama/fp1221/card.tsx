// ============================================================
// "How to Make a Financial Plan in 7 Steps" (2026-12-21) — the STEP CARDS.
// Callback to the hook's staircase: on "Step N" you climb from stair N-1 onto stair N; on the step's title the stair
// lights, its own icon pops up beside you and the step's name hangs above. Sky tint, side and icon change per step.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { act, Cast, Shot, Grade, Rays, type At } from '../story/kit'
import { INK, SUN_L, PAPER, pop, spring, push, Tag } from './kit'

const STAIR_C = ['#F25F4C', '#FFC93C', '#43AA6B', '#4D8DE8', '#B79CED', '#FFB3A8', '#E09A14']

export const StepCard: React.FC<{ f: number; n: number; num: number; title: number; next: number; name: string; sky: [string, string]; icon: React.ReactNode; id: string; tagBg?: string }> = ({ f, n, num, title, next, name, sky, icon, id, tagBg = PAPER }) => {
  // # three big stairs: the one below (left), THIS one (centre), the next (right, higher)
  const stairs = [-1, 0, 1].map((d) => ({ d, k: n - 1 + d, x: 540 + d * 360, y: 1300 - d * 170 }))
  const climb = easeInOut(clamp01((f - num) / 12))
  const hero: At = { x: lerp(200, 520, climb), y: lerp(1470, 1300, climb) - Math.sin(climb * Math.PI) * 60, scale: 1.1 }
  const pose = act(f, [[num, 'walkA', 'smiling'], [num + 6, 'walkB', 'smiling'], [num + 12, 'idle', 'smiling'], [title, 'present', 'smiling'], [title + 10, 'pointUp', 'smiling']])
  const lit = pop(f, title, 8)
  return <Shot cam={push(f, num, next, 560, 1000, 1.0, 1.06)}>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#${id}-s)`} />
    <circle cx={880} cy={300} r={110} fill="#FFF3A0" opacity={0.9} />
    <Rays id={`${id}-r`} x={880} y={300} angle={-36} len={1500} n={5} color="#FFF8D0" o={0.18} />
    {[[180, 240, 110], [600, 160, 80], [320, 520, 70], [960, 620, 90]].map(([cx, cy, w], i) => <g key={i} fill="#FFFFFF" opacity={0.85}><ellipse cx={cx} cy={cy} rx={w} ry={w * 0.3} /><ellipse cx={Number(cx) + w * 0.4} cy={Number(cy) - w * 0.2} rx={w * 0.6} ry={w * 0.28} /></g>)}
    {/* a far paper town on the hills, trees and birds fill the sky */}
    {Array.from({ length: 12 }, (_, i) => <g key={`t${i}`}><rect x={i * 92 - 10} y={1300 - (i * 53 % 4) * 60 - 160} width={80} height={(i * 53 % 4) * 60 + 260} fill={['#F6C8A0', '#E8B890', '#FFD8B8', '#F0BC96'][i % 4]} stroke="#00000022" strokeWidth={3} />{[0, 1, 2].map((r) => <rect key={r} x={i * 92 + 8} y={1300 - (i * 53 % 4) * 60 - 130 + r * 56} width={44} height={26} rx={4} fill="#FFFFFF" opacity={0.55} />)}</g>)}
    {Array.from({ length: 9 }, (_, i) => <g key={`b${i}`} transform={`translate(${80 + i * 120} ${640 + (i % 3) * 90})`}><path d="M-18 0 q9 -12 18 0 q9 -12 18 0" stroke="#6A5A80" strokeWidth={4} fill="none" /></g>)}
    {Array.from({ length: 10 }, (_, i) => <g key={`tr${i}`} transform={`translate(${40 + i * 110} ${1480 + (i % 2) * 30})`}><rect x={-6} y={-20} width={12} height={40} fill={"#93603A"} /><circle cy={-50} r={40} fill={i % 2 ? '#5DB070' : '#4A9A5E'} stroke="#00000022" strokeWidth={3} /></g>)}
    {/* rolling paper hills far below */}
    <path d="M0 1500 Q270 1400 540 1480 T1080 1460 V1920 H0Z" fill="#8CCB8E" />
    <path d="M0 1620 Q540 1540 1080 1640 V1920 H0Z" fill="#6DB878" />
    {stairs.map(({ d, k, x, y }) => k < 0 || k > 6 ? null : <g key={d} opacity={d === 0 ? 1 : 0.85}>
      <rect x={x - 180} y={y + 12} width={360} height={1920 - y} fill="#00000026" />
      <rect x={x - 180} y={y} width={360} height={1920 - y} fill={STAIR_C[k]} stroke={INK} strokeWidth={7} />
      <rect x={x - 180} y={y} width={360} height={34} fill="#FFFFFF" opacity={d === 0 ? 0.3 + 0.4 * lit : 0.3} />
      {d === 0 && lit > 0 && <ellipse cx={x} cy={y} rx={260} ry={60} fill={SUN_L} opacity={0.6 * lit} />}
      <circle cx={x} cy={y + 110} r={52} fill={PAPER} stroke={INK} strokeWidth={6} />
      <text x={x} y={y + 134} textAnchor="middle" fill={INK} style={{ fontFamily: 'Bebas Neue', fontSize: 72 }}>{k + 1}</text>
    </g>)}
    {/* this step's icon pops up on the stair beside you */}
    <g transform={`translate(700 1300) scale(${clamp01(spring(f, title + 2, 12))})`} opacity={pop(f, title + 2, 6)}>{icon}</g>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Tag x={540} y={330} text={`STEP ${n}`} bg={STAIR_C[n - 1]} o={pop(f, num, 6)} s={1.5 * clamp01(spring(f, num, 10))} />
    <Tag x={540} y={480} text={name} bg={tagBg} o={pop(f, title + 4, 6)} s={1.45 * clamp01(spring(f, title + 4, 12))} />
    <Grade id={`${id}-g`} tint="#FFD8A0" tintO={0.04} vig={0.28} />
  </Shot>
}
