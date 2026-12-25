// ============================================================
// THE EMPTY STAGE — more props drawn fresh for this video (see kit.tsx for the art direction)
// ============================================================
import React from 'react'
import { lerp } from '../kit'
import { Label } from '../charts'
import { CREAM, GOLD, GOLDD, GREEN, INK, PLUM3, RED, SKIN, VELVET, WHITE, WOOD, Stool } from './kit'

// # the top sign panel every headline sits on (so no curtain trim ever runs through the words)
export const SignPanel: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}>
    <rect x={360} y={30} width={1200} height={124} rx={20} fill="#12061A" stroke={GOLD} strokeWidth={5} />
    <rect x={376} y={46} width={1168} height={92} rx={12} fill="none" stroke={GOLDD} strokeOpacity={0.6} strokeWidth={2} />
  </g>
)

// # a small stage riser with a numbered plaque attached to its front (the five acts stand on these)
export const Riser: React.FC<{ x: number; y: number; n: number; t: string; lit: number }> = ({ x, y, n, t, lit }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={160} ry={18} fill="#000" opacity={0.4} />
    <path d="M-150 0 L-138 -110 L138 -110 L150 0 Z" fill={PLUM3} stroke={INK} strokeWidth={5} />
    <rect x={-160} y={-126} width={320} height={22} rx={5} fill={lit > 0.5 ? GOLD : GOLDD} stroke={INK} strokeWidth={4} />
    <circle cx={-108} cy={-56} r={26} fill={lit > 0.5 ? VELVET : '#5A3A60'} stroke={GOLD} strokeWidth={3} />
    <Label x={-108} y={-42} text={`${n}`} size={38} font="Bebas Neue" color={WHITE} />
    <Label x={26} y={-42} text={t} size={31} font="Bebas Neue" color={lit > 0.5 ? WHITE : '#B9A8C4'} />
  </g>
)

// # act 1 prop: a newspaper with a breaking front page (a photo of the empty stool)
export const Paper: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-110 -150 L110 -150 L118 140 L-104 146 Z" fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={-92} y={-132} width={184} height={40} fill={RED} />
    <Label x={0} y={-101} text="BREAKING" size={36} font="Bebas Neue" color={WHITE} />
    <rect x={-92} y={-76} width={110} height={110} fill="#2A1A2E" />
    <g transform="translate(-37 28) scale(0.36)"><Stool x={0} y={0} glow={1} /></g>
    {[-70, -46, -22, 2, 26].map((yy) => <rect key={yy} x={28} y={yy} width={64} height={8} rx={3} fill="#9C8E7A" />)}
    {[56, 78, 100, 122].map((yy) => <rect key={yy} x={-92} y={yy} width={184} height={8} rx={3} fill="#9C8E7A" />)}
  </g>
)

// # act 2 prop: a see-saw — one person on one end flings a big price tag up on the other (tilt 0..1)
export const SeeSaw: React.FC<{ x: number; y: number; tilt: number; s?: number }> = ({ x, y, tilt, s = 1 }) => {
  const a = lerp(0, 16, tilt)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-40 0 L0 -70 L40 0 Z" fill={GOLDD} stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 -70) rotate(${-a})`}>
        <rect x={-180} y={-12} width={360} height={24} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} />
        {/* # one person (left end, heavy): black jacket, silver hair */}
        <g transform="translate(-140 -12)"><path d="M-24 0 L-20 -62 L20 -62 L24 0 Z" fill="#0C0C0E" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-84} r={24} fill={SKIN} stroke={INK} strokeWidth={4} /><path d="M-24 -92 Q0 -124 24 -92 Q0 -102 -24 -92 Z" fill="#D9DCE2" stroke={INK} strokeWidth={3} /></g>
        {/* # a big price tag (right end, flung up) */}
        <g transform="translate(120 -12) rotate(-10)"><path d="M-50 -96 L40 -96 L62 -48 L40 0 L-50 0 Z" fill={GREEN} stroke={INK} strokeWidth={5} /><circle cx={38} cy={-48} r={8} fill={CREAM} stroke={INK} strokeWidth={3} /><Label x={-8} y={-30} text="$" size={60} font="Bebas Neue" color={INK} /></g>
      </g>
    </g>
  )
}

// # act 4 prop: the black leather jacket on a stand; leave 0..1 lifts it off and away (the empty hanger stays)
export const JacketStand: React.FC<{ x: number; y: number; leave: number; s?: number }> = ({ x, y, leave, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 L0 -250 M-50 0 L50 0" stroke={GOLDD} strokeWidth={10} strokeLinecap="round" />
    <path d="M-70 -236 Q0 -276 70 -236" stroke={INK} strokeWidth={8} fill="none" />
    <g transform={`translate(${lerp(0, 120, leave)} ${lerp(0, -50, leave)}) rotate(${lerp(0, 12, leave)} 0 -240)`} opacity={1 - 0.8 * leave}>
      <path d="M-80 -236 Q-104 -170 -96 -60 L-36 -60 L-30 -150 L30 -150 L36 -60 L96 -60 Q104 -170 80 -236 Q40 -250 0 -230 Q-40 -250 -80 -236 Z" fill="#0C0C0E" stroke={INK} strokeWidth={6} />
      <path d="M-26 -232 L0 -190 L26 -232 L18 -150 L-18 -150 Z" fill="#1C1E22" stroke={INK} strokeWidth={4} />
      <path d="M-50 -226 L-14 -200 L-46 -140 L-74 -196 Z M50 -226 L14 -200 L46 -140 L74 -196 Z" fill="#18181B" stroke={INK} strokeWidth={4} />
      <path d="M-84 -180 Q-76 -210 -60 -216 M70 -110 Q80 -140 88 -150" stroke="#6E727C" strokeWidth={6} strokeLinecap="round" fill="none" />
    </g>
  </g>
)
