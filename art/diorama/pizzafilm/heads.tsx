// ============================================================
// PIZZA SHORT — HEAD STYLE OPTIONS (2026-11-22)
// Owner: "for the head, we dont need to copy others. just our own style".
// Three ORIGINAL head designs on Laszlo (three-quarter view facing right),
// all in the outlined cartoon look, so the owner can pick one:
//   A  Egg      — egg-shaped head at real-ish size, big glossy oval eyes, bold brows, button nose
//   B  Angular  — squared jaw, flat-cut hair, small dot eyes under strong brows, long pointed nose
//   C  Soft     — near-real proportions, almond eyes with coloured irises, shaded nose + lips, layered hair
// ============================================================
import React from 'react'
import { SW, SH } from '../story/kit'

const INK = '#2A1E2C'
const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
const SK = '#F2C29A', SKS = '#D99C76', HR = '#4A2E1E', HRH = '#6E4A32', HOOD = '#6E8A5E', HOODS = '#55704A'

// # shared: hoodie shoulders + neck so the three heads sit on the same body
const Bust: React.FC<{ neckW?: number }> = ({ neckW = 34 }) => (
  <g>
    <path d={`M${-neckW / 2} 60 L${-neckW / 2 + 2} 120 L${neckW / 2} 120 L${neckW / 2 - 2} 60 Z`} fill={SKS} {...S} />
    <path d="M-150 300 Q-150 150 -60 118 Q0 100 60 118 Q150 150 150 300 Z" fill={HOOD} {...S} />
    <path d="M-150 300 Q-150 150 -60 118 Q-90 200 -80 300 Z" fill={HOODS} />
    <path d="M-62 120 Q0 160 64 118 Q40 100 0 104 Q-40 100 -62 120 Z" fill={HOODS} {...S} />
    <path d="M-10 150 L-14 220 M14 150 L18 220" stroke="#E8E0CC" strokeWidth={6} />
  </g>
)
// # A — EGG (OWNER PICKED 2026-11-22): rounded egg head, big glossy eyes, thick brows, button nose.
// # Exported as FaceA so every character in this video uses it, each with own hair/skin/extras.
export type EggMood = 'focus' | 'smile' | 'grin' | 'worried' | 'wow'
export type EggLook = { skin?: [string, string]; hair?: [string, string]; glasses?: boolean; cap?: [string, string]; beard?: boolean }
export const FaceA: React.FC<{ lk?: EggLook; mood?: EggMood; glow?: string; ns?: boolean }> = ({ lk = {}, mood = 'smile', glow, ns }) => {
  const [sk, sks] = lk.skin ?? [SK, SKS], [hr, hrh] = lk.hair ?? [HR, HRH]
  // # ns = outlines stay 5 px whatever the scale (used when the head is placed small in a 3D set)
  const s = ns ? { ...S, vectorEffect: 'non-scaling-stroke' as const } : S
  // # face features get a much thinner line so they stay crisp (not dark blobs) when the head is small
  const fs = ns ? { ...S, strokeWidth: 2.2, vectorEffect: 'non-scaling-stroke' as const } : { ...S, strokeWidth: 4 }
  return (
    <g>
      <path d="M-70 -10 Q-76 -120 6 -124 Q84 -122 82 -20 Q80 50 40 80 Q4 98 -30 80 Q-68 54 -70 -10 Z" fill={sk} {...s} />
      <path d="M-70 -10 Q-68 54 -30 80 Q-50 30 -48 -30 Z" fill={sks} opacity={0.6} />
      <ellipse cx={-54} cy={4} rx={12} ry={18} fill={sk} {...s} />
      {!lk.cap && <path d="M-76 -30 Q-86 -120 0 -132 Q70 -138 88 -60 Q70 -86 40 -80 Q46 -100 20 -96 Q0 -76 -30 -82 Q-44 -60 -52 -30 Z" fill={hr} {...s} />}
      {!lk.cap && <path d="M-40 -112 Q0 -126 40 -114" stroke={hrh} strokeWidth={7} fill="none" strokeLinecap="round" />}
      {lk.cap && <g>
        <path d="M-74 -40 Q-80 -60 -64 -64 L-52 -40 Z" fill={hr} {...s} />
        <path d="M-76 -46 Q-78 -134 4 -136 Q80 -134 86 -56 Z" fill={lk.cap[0]} {...s} />
        <path d="M60 -60 Q120 -66 140 -50 Q120 -38 60 -46 Z" fill={lk.cap[1]} {...s} />
        <path d="M-76 -46 Q6 -66 86 -56" fill="none" {...s} />
      </g>}
      {/* # eyes: big glossy ovals; 'grin' closes them into happy arcs */}
      {mood === 'grin'
        ? <g fill="none" {...fs}><path d="M-6 -10 Q8 -26 22 -10" /><path d="M46 -10 Q56 -22 66 -10" /></g>
        : <g>
            <ellipse cx={8} cy={-12} rx={15} ry={mood === 'focus' ? 17 : 20} fill="#FFFFFF" {...fs} /><ellipse cx={56} cy={-12} rx={11} ry={mood === 'focus' ? 14 : 17} fill="#FFFFFF" {...fs} />
            <ellipse cx={13} cy={-9} rx={8} ry={11} fill="#3A2A20" /><ellipse cx={59} cy={-9} rx={6} ry={9} fill="#3A2A20" />
            <circle cx={16} cy={-14} r={3.5} fill="#FFFFFF" /><circle cx={61} cy={-13} r={2.6} fill="#FFFFFF" />
          </g>}
      <path d={mood === 'focus' ? 'M-10 -40 Q8 -44 26 -38' : mood === 'worried' ? 'M-10 -38 Q8 -46 26 -54' : mood === 'wow' ? 'M-10 -52 Q8 -62 26 -52' : 'M-10 -44 Q8 -54 26 -44'} stroke={hr} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={mood === 'focus' ? 'M44 -38 Q56 -42 68 -38' : mood === 'worried' ? 'M44 -52 Q56 -46 68 -38' : mood === 'wow' ? 'M44 -50 Q56 -58 68 -50' : 'M44 -42 Q56 -50 68 -42'} stroke={hr} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M34 16 Q46 12 48 24 Q44 30 34 28" fill="none" stroke={sks} strokeWidth={6} strokeLinecap="round" />
      {lk.beard && <path d="M-40 50 Q-10 100 30 90 Q64 80 76 30 Q60 62 30 66 Q-6 70 -40 50 Z" fill={hr} {...s} />}
      {mood === 'focus' && <path d="M22 50 L48 48" fill="none" {...fs} />}
      {mood === 'smile' && <path d="M14 46 Q34 60 54 44" fill="none" {...fs} />}
      {mood === 'worried' && <path d="M18 54 Q34 44 50 52" fill="none" {...fs} />}
      {mood === 'wow' && <ellipse cx={34} cy={52} rx={9} ry={12} fill="#7A2A22" {...fs} />}
      {mood === 'grin' && <path d="M12 42 Q34 70 56 40 Q34 48 12 42 Z" fill="#C8584A" {...fs} />}
      <ellipse cx={-6} cy={26} rx={10} ry={6} fill="#E8806A" opacity={0.4} /><ellipse cx={70} cy={24} rx={7} ry={5} fill="#E8806A" opacity={0.4} />
      {lk.glasses && <g fill="none" {...fs}><circle cx={8} cy={-12} r={26} /><circle cx={58} cy={-12} r={20} /><path d="M34 -14 L38 -14 M-18 -14 L-56 -8" /></g>}
      {glow && <path d="M76 -50 Q90 -10 74 36" stroke={glow} strokeWidth={6} fill="none" opacity={0.75} strokeLinecap="round" />}
      {glow && lk.glasses && <path d="M-4 -30 Q8 -34 18 -28" stroke={glow} strokeWidth={4} fill="none" opacity={0.9} />}
    </g>
  )
}
const HeadA: React.FC = () => (
  <g>
    <Bust />
    <FaceA lk={{ glasses: true }} />
  </g>
)
// # B — ANGULAR: squared jaw, flat-cut hair, dot eyes, strong brows, long pointed nose
const HeadB: React.FC = () => (
  <g>
    <Bust neckW={40} />
    <path d="M-64 -100 L70 -104 L78 10 L58 70 L10 90 L-40 76 L-62 20 Z" fill={SK} {...S} />
    <path d="M-64 -100 L-62 20 L-40 76 L-30 76 L-44 10 L-44 -96 Z" fill={SKS} opacity={0.65} />
    <path d="M-60 -10 L-76 -16 L-78 20 L-58 26 Z" fill={SK} {...S} />
    <path d="M-74 -70 L-70 -126 L84 -128 L84 -74 L60 -90 L40 -76 L20 -92 L-10 -78 L-40 -94 L-56 -66 Z" fill={HR} {...S} />
    <path d="M-50 -116 L60 -118" stroke={HRH} strokeWidth={6} />
    <circle cx={10} cy={-18} r={7} fill={INK} /><circle cx={54} cy={-18} r={6} fill={INK} />
    <path d="M-12 -44 L30 -40" stroke={HR} strokeWidth={12} strokeLinecap="square" /><path d="M42 -40 L70 -44" stroke={HR} strokeWidth={11} strokeLinecap="square" />
    <path d="M34 -24 L76 26 L40 30" fill={SK} {...S} />
    <path d="M14 52 L52 50" fill="none" {...S} />
    <g fill="none" {...S}><rect x={-14} y={-34} width={46} height={32} rx={4} /><rect x={40} y={-34} width={34} height={32} rx={4} /><path d="M32 -20 L40 -20 M-14 -20 L-60 -14" /></g>
  </g>
)
// # C — SOFT: near-real proportions, almond eyes with irises, shaded nose, shaped lips, layered hair
const HeadC: React.FC = () => (
  <g>
    <Bust neckW={38} />
    <path d="M-62 -30 Q-66 -112 4 -116 Q70 -114 72 -36 Q74 20 60 52 Q44 84 14 90 Q-20 90 -40 66 Q-60 34 -62 -30 Z" fill={SK} {...S} />
    <path d="M-62 -30 Q-60 34 -40 66 Q-20 90 4 90 Q-28 72 -36 30 Q-42 -10 -36 -70 Q-58 -60 -62 -30 Z" fill={SKS} opacity={0.5} />
    <path d="M-46 -4 Q-62 -10 -62 10 Q-60 32 -44 30" fill={SK} {...S} />
    <path d="M-70 -20 Q-82 -110 -10 -130 Q60 -140 82 -70 Q84 -50 76 -40 Q66 -70 44 -74 Q50 -92 24 -92 Q20 -74 -4 -80 Q-14 -62 -34 -66 Q-40 -44 -48 -20 Q-58 -30 -70 -20 Z" fill={HR} {...S} />
    <path d="M-30 -112 Q10 -128 50 -108 M-46 -90 Q-30 -104 -10 -104" stroke={HRH} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-8 -14 Q12 -30 32 -14 Q12 -2 -8 -14 Z" fill="#FFFFFF" {...S} /><path d="M44 -14 Q56 -26 68 -14 Q56 -4 44 -14 Z" fill="#FFFFFF" {...S} />
    <circle cx={15} cy={-15} r={8} fill="#5A7A3A" /><circle cx={15} cy={-15} r={4} fill={INK} /><circle cx={18} cy={-18} r={2.4} fill="#FFFFFF" />
    <circle cx={58} cy={-15} r={6} fill="#5A7A3A" /><circle cx={58} cy={-15} r={3} fill={INK} />
    <path d="M-6 -36 Q12 -44 32 -36" stroke={HR} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M44 -34 Q56 -40 68 -33" stroke={HR} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M44 -6 Q60 22 52 30 Q44 34 36 28" fill="none" {...S} /><path d="M44 -6 Q50 14 40 26" stroke={SKS} strokeWidth={6} fill="none" opacity={0.7} />
    <path d="M22 52 Q36 46 52 50 Q38 62 22 52 Z" fill="#C8806A" {...S} />
    <ellipse cx={-4} cy={24} rx={12} ry={7} fill="#E8806A" opacity={0.3} />
    <g fill="none" {...S}><path d="M-12 -32 Q12 -36 34 -30 Q36 -4 12 2 Q-12 -2 -12 -32 Z" /><path d="M42 -30 Q58 -34 70 -28 Q70 -4 56 0 Q42 -4 42 -30 Z" /><path d="M34 -24 L42 -24 M-12 -22 L-48 -16" /></g>
  </g>
)
// # a labelled card for each option on the sheet
const Card: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-250} y={-300} width={500} height={560} rx={30} fill="#FFF6E6" {...S} />
    <clipPath id={`cl-${label[0]}`}><rect x={-250} y={-300} width={500} height={560} rx={30} /></clipPath><g clipPath={`url(#cl-${label[0]})`}><g transform="translate(0 -10) scale(1.2)">{children}</g></g><rect x={-250} y={-300} width={500} height={560} rx={30} fill="none" {...S} />
    <text x={-215} y={-240} fontSize={64} fontFamily="Bebas Neue, Arial Black" fill={INK}>{label}</text>
  </g>
)
export const PizzaHeads: React.FC = () => (
  <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
    <rect width={SW} height={SH} fill="#8E5E4E" />
    <Card x={290} y={360} label="A  EGG"><HeadA /></Card>
    <Card x={790} y={360} label="B  ANGULAR"><HeadB /></Card>
    <Card x={540} y={980} label="C  SOFT"><HeadC /></Card>
  </svg>
)
