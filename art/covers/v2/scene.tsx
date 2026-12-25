// ============================================================
// COVERS v2 "SCENE" STYLE (owner 2026-11-14, liked a Paper Billions cover)
// Our version: OUR hero in a big close-up with a strong emotion (sweat,
// teeth, wide eyes) in front of a full busy scene — small background
// characters reacting, fire/glow, flying money — and ONE huge shock number
// up top (red/white). The recurring close-up hero becomes the channel face.
// ============================================================
import React from 'react'
import { Hero } from '../cast'
import { actorHeight } from '../../rig/Actor'
import { getPose, type ExpressionId, type PoseId } from '../../rig/pose'
import { Words, type Line } from '../words'
import { INK, Bill } from './kit'

// # the big close-up hero (feet far below the frame) + sweat drops; cx = body centre, headY = top of the head, headH = head height px
export const CloseUp: React.FC<{ who?: string; pose: PoseId; face: ExpressionId; cx: number; headY: number; headH: number; sweat?: boolean; flip?: boolean }> =
  ({ who = 'hero', pose, face, cx, headY, headH, sweat = true, flip }) => {
    // # pick the scale so the head (top ≈ 22 % of the figure) is headH px tall
    const scale = headH / (0.22 * actorHeight(getPose(pose), 1)), H = actorHeight(getPose(pose), scale), y = headY + H, hh = headH
    return <g>
      <Hero who={who} pose={pose} expression={face} x={cx} y={y} scale={scale} flip={flip} />
      {sweat && [[0.46, 0.42, 1], [0.54, 0.62, 0.75], [-0.48, 0.5, 0.7]].map(([dx, dy, k], i) =>
        <path key={i} transform={`translate(${cx + dx * hh} ${headY + dy * hh}) scale(${(hh / 520) * k})`} d="M0 -40 Q26 0 22 22 Q12 44 0 44 Q-12 44 -22 22 Q-26 0 0 -40 Z" fill="#9FDcFF" stroke={INK} strokeWidth={6} />)}
    </g>
  }
// # a small background character reacting (extra, not the hero)
export const Extra: React.FC<{ who: string; pose: PoseId; face: ExpressionId; x: number; y: number; s: number; flip?: boolean; o?: number }> = ({ who, pose, face, x, y, s, flip, o = 1 }) =>
  <g opacity={o}><Hero who={who} pose={pose} expression={face} x={x} y={y} scale={s} flip={flip} main={false} /></g>
// # a flame (base centre x, y; height h)
export const Flame: React.FC<{ x: number; y: number; h: number; o?: number }> = ({ x, y, h, o = 1 }) => {
  const w = h * 0.55
  return <g opacity={o}>
    <path d={`M${x - w / 2} ${y} Q${x - w * 0.7} ${y - h * 0.5} ${x - w * 0.15} ${y - h * 0.75} Q${x - w * 0.1} ${y - h * 0.45} ${x + w * 0.05} ${y - h} Q${x + w * 0.55} ${y - h * 0.55} ${x + w * 0.35} ${y - h * 0.3} Q${x + w * 0.7} ${y - h * 0.35} ${x + w / 2} ${y} Z`} fill="#FF6A1A" />
    <path d={`M${x - w * 0.3} ${y} Q${x - w * 0.4} ${y - h * 0.35} ${x} ${y - h * 0.6} Q${x + w * 0.35} ${y - h * 0.35} ${x + w * 0.3} ${y} Z`} fill="#FFC23A" />
  </g>
}
// # a wall screen showing a red falling chart
export const Screen: React.FC<{ x: number; y: number; w: number; h: number; up?: boolean; o?: number }> = ({ x, y, w, h, up, o = 1 }) => (
  <g opacity={o}><rect x={x} y={y} width={w} height={h} rx={8} fill="#0A0E16" stroke={INK} strokeWidth={6} />
    <path d={up ? `M${x + w * 0.08} ${y + h * 0.8} L${x + w * 0.35} ${y + h * 0.6} L${x + w * 0.55} ${y + h * 0.65} L${x + w * 0.92} ${y + h * 0.2}` : `M${x + w * 0.08} ${y + h * 0.25} L${x + w * 0.35} ${y + h * 0.4} L${x + w * 0.5} ${y + h * 0.32} L${x + w * 0.92} ${y + h * 0.82}`}
      fill="none" stroke={up ? '#3DDC84' : '#FF3B4E'} strokeWidth={Math.max(4, w * 0.04)} strokeLinejoin="round" /></g>
)
// # the shock number: red on a white ring, dark outline (like a newspaper headline)
export const Shock: React.FC<{ lines: Line[]; x: number; y: number; r?: number }> = ({ lines, x, y, r = 0 }) =>
  <Words lines={lines.map((l) => ({ ...l, color: l.color ?? '#FF3B30' }))} x={x} y={y} rotate={r} ring="#FFFFFF" outline={INK} />
// # money flying through the air
export const Flying: React.FC<{ pts: [number, number, number][]; s?: number }> = ({ pts, s = 0.8 }) => <g>{pts.map(([x, y, r], k) => <Bill key={k} x={x} y={y} r={r} s={s} />)}</g>
