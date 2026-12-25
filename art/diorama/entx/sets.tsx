// ============================================================
// "How to Become an Entrepreneur": the sets. Layered far / mid / near with light, shadow and small living motion
// driven by t (frames). Floor line FL = 1440 (feet stand there, just above the caption band at y 1450+).
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { Grad, Glow, BB, rnd, SW, INK, TEAL0, TEAL1, TEAL2, TEAL3, CONC, CONC2, CONCL, TUNG, TUNG2, WOOD, WOOD2, WOODL, CARD, CARD2, PAPER,
  DAWN0, DAWN1, DAWN2, DAWN3, DAWN4, SUN, LAV, LAV2, HILL, HILL2, HILL3, MOSS, SLATEL, GOLD, RED, GREEN, BLUE, CORAL, PLUM, Stone, Tower, Bird, Motes, Shadow } from './kit'

export const FL = 1440

// ---------------------------------------------------------------- the eight stones up the hill (door view coords)
export const PATH: { x: number; y: number; s: number }[] = [
  { x: 540, y: 1392, s: 0.95 },
  { x: 620, y: 1302, s: 0.82 },
  { x: 500, y: 1226, s: 0.7 },
  { x: 600, y: 1160, s: 0.6 },
  { x: 500, y: 1100, s: 0.5 },
  { x: 600, y: 1048, s: 0.42 },
  { x: 530, y: 1002, s: 0.35 },
  { x: 610, y: 962, s: 0.3 },
]
export const TOWER_AT = { x: 742, y: 930, s: 0.68 }

// # cypress tree (x = trunk base)
const Cypress: React.FC<{ x: number; y: number; s?: number; t: number; c?: string }> = ({ x, y, s = 1, t, c = HILL3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 35 + x) * 1.2})`}>
    <ellipse cx={0} cy={4} rx={34} ry={8} fill="#0D0A1E" opacity={0.2} />
    <path d="M0 0 C-44 -40 -40 -170 0 -260 C40 -170 44 -40 0 0Z" fill={c} stroke={INK} strokeWidth={5} />
    <path d="M6 -20 C30 -70 26 -160 4 -236" stroke="#FFFFFF" strokeWidth={6} opacity={0.12} fill="none" />
  </g>
)
// # round bush
const Bush: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = HILL2 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 Q-70 -50 -30 -56 Q-20 -90 14 -78 Q50 -92 60 -50 Q84 -30 60 0Z" fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={-14} cy={-50} r={6} fill={CORAL} /><circle cx={24} cy={-36} r={5} fill="#FFFFFF" /><circle cx={-36} cy={-24} r={5} fill={GOLD} />
  </g>
)

// ---------------------------------------------------------------- DAWN VIEW: sky, far city, lavender hills, the path hill, the tower
export const DawnView: React.FC<{ id: string; t: number; lit: number[]; tower?: number; sunUp?: number }> = ({ id, t, lit, tower = 0, sunUp = 0 }) => {
  const sunY = lerp(860, 760, sunUp)
  return <g>
    <Grad id={`${id}-sky`} top={DAWN0} mid={DAWN2} bottom={DAWN4} h={1100} y={160} />
    {/* stars fading out at the top */}
    {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={180 + rnd(k, 4) * 720} cy={280 + rnd(k, 5) * 220} r={2 + rnd(k, 6) * 2} fill="#FFFFFF" opacity={0.5 * (0.5 + 0.5 * Math.sin(t / 9 + k))} />)}
    {/* the rising sun behind the hill */}
    <Glow id={`${id}-sunG`} x={330} y={sunY} r={420} c={SUN} o={0.75} />
    <circle cx={330} cy={sunY} r={92} fill={SUN} />
    <circle cx={330} cy={sunY} r={92} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} />
    {/* long flat clouds drifting */}
    {[[260, 520, 1], [620, 600, 0.8], [420, 690, 0.7]].map(([cx, cy, s], k) => { const dx = ((t * (0.35 + k * 0.1) + cx) % 900) - 80; return <g key={k} transform={`translate(${dx} ${cy}) scale(${s})`} opacity={0.85}>
      <path d="M0 0 Q20 -28 60 -20 Q90 -46 130 -22 Q170 -30 190 0Z" fill="#FFD8C2" stroke={INK} strokeWidth={4} />
      <path d="M20 -6 H170" stroke="#FFFFFF" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
    </g> })}
    {/* birds */}
    {[0, 1, 2].map((k) => <Bird key={k} x={((t * 1.6 + k * 70) % 900) + 140} y={470 + k * 26 + Math.sin(t / 10 + k) * 8} s={0.7 - k * 0.12} t={t} k={k} />)}
    {/* far city skyline (lavender silhouettes with a few lit windows) */}
    {Array.from({ length: 14 }, (_, k) => { const bx = 170 + k * 56, bh = 70 + rnd(k, 12) * 130; return <g key={k}>
      <rect x={bx} y={930 - bh} width={48} height={bh} fill={k % 2 ? LAV2 : LAV} stroke={INK} strokeWidth={3} opacity={0.9} />
      {Array.from({ length: 3 }, (_, w) => <rect key={w} x={bx + 10 + (w % 2) * 18} y={930 - bh + 16 + w * 24} width={10} height={12} fill={DAWN4} opacity={0.6 + 0.4 * Math.sin(t / 20 + k + w)} />)}
    </g> })}
    {/* lavender far hills */}
    <path d="M150 990 Q300 860 470 930 Q620 840 760 900 Q860 860 930 900 V1200 H150Z" fill={LAV2} stroke={INK} strokeWidth={4} />
    <path d="M150 1040 Q330 950 520 1000 Q700 940 930 990 V1250 H150Z" fill="#9A87D0" stroke={INK} strokeWidth={4} />
    {/* the path hill */}
    <path d="M150 1450 V1100 Q330 1000 520 990 Q660 930 742 930 Q860 932 930 1010 V1450Z" fill={HILL} stroke={INK} strokeWidth={5} />
    <path d="M150 1450 V1180 Q340 1090 470 1140 Q600 1200 930 1130 V1450Z" fill={HILL2} opacity={0.55} />
    {/* grass tufts + small flowers */}
    {Array.from({ length: 26 }, (_, k) => { const gx = 170 + rnd(k, 14) * 740, gy = 1060 + rnd(k, 15) * 370; return <g key={k}>
      <path d={`M${gx} ${gy} q4 -14 8 0 q4 -12 8 0`} stroke={HILL3} strokeWidth={3} fill="none" />
      {k % 3 === 0 && <circle cx={gx + 6} cy={gy - 10} r={4} fill={[CORAL, '#FFFFFF', GOLD][k % 3 === 0 ? (k / 3) % 3 : 0]} />}
    </g> })}
    {/* worn dirt trail behind the stones */}
    <path d={`M${PATH[0].x} 1450 ${PATH.map((p) => `L${p.x} ${p.y}`).join(' ')} L${TOWER_AT.x} ${TOWER_AT.y}`} stroke="#C9A877" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
    {/* trees and bushes on the hill */}
    <Cypress x={850} y={1060} s={0.55} t={t} />
    <Cypress x={890} y={1090} s={0.45} t={t} c={HILL2} />
    <Cypress x={240} y={1150} s={0.6} t={t} />
    <Bush x={330} y={1260} s={0.7} />
    <Bush x={820} y={1230} s={0.8} c={HILL3} />
    <Bush x={250} y={1400} s={0.9} />
    {/* little wooden fence near the top */}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={800 + k * 26} y={980 - k * 4} width={7} height={34} fill={WOODL} stroke={INK} strokeWidth={2} />)}
    <path d="M796 990 L890 976 M796 1004 L890 990" stroke={WOODL} strokeWidth={5} />
    {/* the tower on the hilltop (unlit until the end) */}
    <Tower x={TOWER_AT.x} y={TOWER_AT.y} s={TOWER_AT.s} lit={tower} id={`${id}-tw`} t={t} />
    {/* the eight stones, far to near */}
    {[...PATH].map((p, i) => ({ p, i })).reverse().map(({ p, i }) => <Stone key={i} x={p.x} y={p.y} s={p.s} n={i + 1} lit={lit[i] ?? 0} id={`${id}-st${i}`} t={t} />)}
  </g>
}

// ---------------------------------------------------------------- GARAGE WORKSHOP (frame around the door) + roll-up door
// # up 0..1 = how far the door has rolled up; light 0..1 = dawn light flooding in
export const Garage: React.FC<{ id: string; t: number; up: number; light: number; children?: React.ReactNode }> = ({ id, t, up, light, children }) => {
  const doorTop = 260, doorBot = FL, doorH = doorBot - doorTop
  const panelBot = doorTop + 30 + doorH * (1 - up)
  return <g>
    {/* the view through the door */}
    <g>{children}</g>
    {/* roll-up door panel */}
    {up < 1 && <g>
      <rect x={170} y={doorTop} width={740} height={panelBot - doorTop} fill={TEAL2} stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.ceil((panelBot - doorTop) / 70) }, (_, k) => { const py = panelBot - (k + 1) * 70; return py < doorTop ? null : <g key={k}>
        <rect x={176} y={py} width={728} height={66} fill={k % 2 ? TEAL3 : TEAL2} />
        <path d={`M176 ${py + 64} H904`} stroke={INK} strokeWidth={4} opacity={0.6} />
        <path d={`M176 ${py + 8} H904`} stroke="#FFFFFF" strokeWidth={3} opacity={0.12} />
      </g> })}
      {/* handle at the bottom edge */}
      <rect x={500} y={panelBot - 46} width={80} height={18} rx={9} fill={SLATEL} stroke={INK} strokeWidth={4} />
      {/* sticky notes on the door (your ideas) */}
      {[[260, 760, GOLD, -6], [340, 840, CORAL, 5], [780, 800, '#9BE0FF', -4], [700, 900, MOSS, 7]].map(([sx, sy, c, r], k) => (sy as number) + 70 < panelBot ? <g key={k} transform={`translate(${sx} ${sy}) rotate(${r})`}>
        <rect x={-36} y={-36} width={72} height={72} fill={c as string} stroke={INK} strokeWidth={3} />
        <path d="M-22 -10 H22 M-22 6 H14 M-22 22 H18" stroke={INK} strokeWidth={3} opacity={0.5} />
      </g> : null)}
    </g>}
    {/* rolled drum at the top */}
    <rect x={160} y={doorTop - 10} width={760} height={50} rx={24} fill={TEAL3} stroke={INK} strokeWidth={6} />
    <path d="M180 245 H900" stroke="#FFFFFF" strokeWidth={4} opacity={0.15} />

    {/* ceiling with beams */}
    <rect x={0} y={0} width={SW} height={240} fill={TEAL0} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-20 + k * 260} y={0} width={60} height={240} fill={TEAL1} stroke={INK} strokeWidth={4} />)}
    <rect x={0} y={200} width={SW} height={44} fill={TEAL1} stroke={INK} strokeWidth={5} />
    {/* hanging bulb + cord, swinging slightly */}
    <g transform={`rotate(${Math.sin(t / 22) * 3} 540 0)`}>
      <path d="M540 0 V150" stroke={INK} strokeWidth={4} />
      <path d="M512 150 H568 L556 176 H524Z" fill="#2A2F3A" stroke={INK} strokeWidth={4} />
      <circle cx={540} cy={194} r={22} fill={TUNG} stroke={INK} strokeWidth={4} />
      <Glow id={`${id}-bulb`} x={540} y={194} r={180} c={TUNG} o={0.55 * (1 - light * 0.5)} />
    </g>

    {/* LEFT WALL: pegboard with tools, a hanging bike wheel */}
    <rect x={0} y={240} width={170} height={FL - 240} fill={TEAL1} stroke={INK} strokeWidth={5} />
    <rect x={14} y={330} width={140} height={360} rx={6} fill="#C69A6A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={30 + (k % 5) * 27} cy={348 + Math.floor(k / 5) * 42} r={3} fill={WOOD2} opacity={0.7} />)}
    {/* hammer, wrench, saw, tape */}
    <g transform="translate(46 400) rotate(-10)"><rect x={-5} y={0} width={10} height={90} fill={WOOD} stroke={INK} strokeWidth={3} /><rect x={-24} y={-14} width={48} height={20} rx={4} fill={SLATEL} stroke={INK} strokeWidth={3} /></g>
    <g transform="translate(112 410) rotate(14)"><rect x={-6} y={0} width={12} height={86} rx={6} fill={SLATEL} stroke={INK} strokeWidth={3} /><circle cx={0} cy={0} r={16} fill="none" stroke={SLATEL} strokeWidth={9} /></g>
    <g transform="translate(84 560)"><path d="M-50 0 H40 L50 30 H-50Z" fill="#D8DEE8" stroke={INK} strokeWidth={3} /><rect x={-70} y={-6} width={28} height={40} rx={8} fill={RED} stroke={INK} strokeWidth={3} /></g>
    <g transform="translate(60 640)"><circle r={24} fill={GOLD} stroke={INK} strokeWidth={4} /><circle r={9} fill={INK} /></g>
    {/* shelf with paint cans */}
    <rect x={10} y={840} width={150} height={14} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[[34, BLUE], [74, CORAL], [114, GREEN]].map(([cx, c], k) => <g key={k}><rect x={(cx as number) - 18} y={790} width={36} height={50} rx={4} fill={c as string} stroke={INK} strokeWidth={3} /><rect x={(cx as number) - 18} y={790} width={36} height={10} fill="#FFFFFF" opacity={0.3} /></g>)}
    {/* bike wheel hanging */}
    <g transform={`translate(86 1040) rotate(${t * 0.6})`}><circle r={62} fill="none" stroke={INK} strokeWidth={10} /><circle r={62} fill="none" stroke="#3A3F4C" strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 0 L${Math.cos(k * 0.785) * 58} ${Math.sin(k * 0.785) * 58}`} stroke={SLATEL} strokeWidth={2} />)}<circle r={8} fill={SLATEL} stroke={INK} strokeWidth={3} /></g>
    <path d="M86 960 V978" stroke={INK} strokeWidth={5} />

    {/* RIGHT WALL: shelves with labelled boxes, a wall clock */}
    <rect x={910} y={240} width={170} height={FL - 240} fill={TEAL1} stroke={INK} strokeWidth={5} />
    {[520, 760, 1000].map((sy, r) => <g key={sy}>
      <rect x={920} y={sy} width={150} height={14} fill={WOOD} stroke={INK} strokeWidth={4} />
      {[0, 1].map((k) => <g key={k}><rect x={930 + k * 68} y={sy - 70 + (k + r) % 2 * 10} width={60} height={70 - (k + r) % 2 * 10} rx={3} fill={(k + r) % 2 ? CARD2 : CARD} stroke={INK} strokeWidth={3} /><rect x={944 + k * 68} y={sy - 40} width={30} height={14} fill={PAPER} stroke={INK} strokeWidth={2} /></g>)}
    </g>)}
    <g transform="translate(995 360)"><circle r={44} fill={PAPER} stroke={INK} strokeWidth={6} /><path d={`M0 0 L${Math.cos(t / 30) * 26} ${Math.sin(t / 30) * 26}`} stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M0 0 V-20" stroke={INK} strokeWidth={6} strokeLinecap="round" /><circle r={5} fill={RED} /></g>
    {/* plant on the top shelf */}
    <g transform="translate(1030 1180)"><path d="M-22 0 H22 L18 -40 H-18Z" fill={CORAL} stroke={INK} strokeWidth={3} /><path d="M0 -40 Q-30 -90 -10 -120 M0 -40 Q30 -80 18 -112 M0 -40 Q0 -90 4 -130" stroke={HILL2} strokeWidth={8} fill="none" strokeLinecap="round" /></g>

    {/* door frame posts */}
    <rect x={150} y={240} width={26} height={FL - 240} fill={TEAL3} stroke={INK} strokeWidth={5} />
    <rect x={904} y={240} width={26} height={FL - 240} fill={TEAL3} stroke={INK} strokeWidth={5} />

    {/* CONCRETE FLOOR (below FL; under the caption band) */}
    <Grad id={`${id}-floor`} top={CONCL} bottom={CONC2} y={FL} h={1920 - FL} />
    <path d={`M0 ${FL} H${SW}`} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${180 + k * 240} ${FL} L${80 + k * 300} 1920`} stroke={CONC2} strokeWidth={4} opacity={0.6} />)}
    {/* floor seams in perspective */}
    {[1530, 1640, 1780].map((y, k) => <path key={k} d={`M0 ${y} H${SW}`} stroke={CONC2} strokeWidth={3} opacity={0.5} />)}
    {/* braided rug in the doorway */}
    <g transform="translate(470 1760)">
      <ellipse cx={0} cy={0} rx={380} ry={110} fill="#8C5A4A" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={0} cy={0} rx={350 - k * 52} ry={98 - k * 15} fill="none" stroke={['#C98B5E', '#E9C79A', '#6E8FA6', '#C98B5E', '#E9C79A', '#A86A50'][k]} strokeWidth={10} strokeDasharray="22 8" />)}
    </g>
    {/* toolbox, skateboard, extension cord on the left */}
    <g transform="translate(70 1880)">
      <rect x={-60} y={-90} width={150} height={90} rx={8} fill={RED} stroke={INK} strokeWidth={5} />
      <rect x={-60} y={-90} width={150} height={26} rx={8} fill="#B8322A" stroke={INK} strokeWidth={4} />
      <path d="M-10 -90 V-112 H40 V-90" stroke={INK} strokeWidth={6} fill="none" />
      <rect x={-6} y={-52} width={42} height={12} rx={3} fill={SLATEL} stroke={INK} strokeWidth={3} />
    </g>
    <g transform="translate(900 1880) rotate(-6)">
      <rect x={-130} y={-30} width={260} height={30} rx={15} fill={PLUM} stroke={INK} strokeWidth={5} />
      <path d="M-100 -22 H100" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      {[-90, 90].map((wx) => <circle key={wx} cx={wx} cy={8} r={16} fill={GOLD} stroke={INK} strokeWidth={4} />)}
    </g>
    <g transform="translate(860 1610)" opacity={0.95}>
      {[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={0} rx={70 - k * 16} ry={22 - k * 5} fill="none" stroke={GOLD} strokeWidth={8} />)}
      <path d="M70 0 Q140 30 200 10" stroke={GOLD} strokeWidth={8} fill="none" />
      <rect x={196} y={-2} width={26} height={18} rx={3} fill="#E8ECF2" stroke={INK} strokeWidth={3} />
    </g>
    {/* dawn light pool spilling in through the door */}
    <path d={`M170 ${FL} H910 L1080 1920 H0Z`} fill={DAWN3} opacity={0.28 * light} />
    <Motes x={180} y={500} w={720} h={900} t={t} o={0.6 * light} />
  </g>
}

// ---------------------------------------------------------------- WORKBENCH (right side, in front of the wall)
// # x = left edge, top = bench top y; lamp glow + laptop + mug steam + cardboard IDEA box
export const Workbench: React.FC<{ id: string; x: number; top: number; t: number; lamp?: number }> = ({ id, x, top, t, lamp = 1 }) => (
  <g>
    <Shadow x={x + 200} y={FL + 6} rx={230} o={0.3} />
    {/* legs + lower shelf */}
    <rect x={x + 16} y={top + 30} width={26} height={FL - top - 30} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={x + 358} y={top + 30} width={26} height={FL - top - 30} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={x + 10} y={FL - 90} width={380} height={16} fill={WOOD} stroke={INK} strokeWidth={4} />
    <g transform={`translate(${x + 60} ${FL - 90})`}><rect x={0} y={-80} width={110} height={80} rx={4} fill={CARD} stroke={INK} strokeWidth={4} /><path d="M0 -60 H110" stroke={CARD2} strokeWidth={4} /><text x={55} y={-24} textAnchor="middle" fill={INK} style={BB(24, 2)}>SPARE</text></g>
    <g transform={`translate(${x + 230} ${FL - 90})`}><rect x={0} y={-56} width={90} height={56} rx={6} fill={RED} stroke={INK} strokeWidth={4} /><rect x={30} y={-70} width={30} height={16} rx={4} fill="none" stroke={INK} strokeWidth={4} /></g>
    {/* bench top */}
    <rect x={x} y={top} width={400} height={34} rx={4} fill={WOODL} stroke={INK} strokeWidth={6} />
    <path d={`M${x + 8} ${top + 8} H${x + 392}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.3} />
    {/* desk lamp */}
    <g transform={`translate(${x + 340} ${top})`}>
      <rect x={-30} y={-12} width={60} height={12} rx={4} fill={INK} />
      <path d="M0 -12 L-40 -120 L-110 -150" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-160 -150 Q-130 -196 -84 -176 L-96 -126 Q-130 -140 -160 -150Z" fill={TEAL3} stroke={INK} strokeWidth={5} />
      <path d="M-158 -148 Q-128 -138 -98 -128" stroke={TUNG} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-140 -150 L-200 0 H-40 L-96 -126Z" fill={TUNG} opacity={0.16 * lamp} />
      <Glow id={`${id}-lamp`} x={-110} y={-120} r={160} c={TUNG} o={0.45 * lamp} />
    </g>
    {/* laptop */}
    <g transform={`translate(${x + 140} ${top})`}>
      <path d="M-80 0 H80 L90 -8 H-90Z" fill="#B9C2CF" stroke={INK} strokeWidth={4} />
      <rect x={-72} y={-112} width={144} height={104} rx={8} fill="#2A2F3A" stroke={INK} strokeWidth={5} />
      <rect x={-62} y={-102} width={124} height={84} rx={4} fill="#DFF0FF" />
      <rect x={-52} y={-92} width={60} height={10} rx={3} fill={BLUE} />
      {[0, 1, 2].map((k) => <rect key={k} x={-52} y={-74 + k * 16} width={80 - k * 18} height={7} rx={3} fill="#9DB4CC" />)}
      <rect x={20} y={-74} width={32} height={40} rx={4} fill={GOLD} opacity={0.8 + 0.2 * Math.sin(t / 8)} />
      <Glow id={`${id}-lap`} x={0} y={-60} r={120} c="#BFE3FF" o={0.35} />
    </g>
    {/* mug with steam */}
    <g transform={`translate(${x + 44} ${top})`}>
      <rect x={-18} y={-46} width={36} height={46} rx={6} fill={CORAL} stroke={INK} strokeWidth={4} />
      <path d="M18 -36 Q34 -30 18 -12" stroke={INK} strokeWidth={4} fill="none" />
      {[0, 1].map((k) => <path key={k} d={`M${-6 + k * 12} -54 q-8 -14 0 -26 q8 -14 0 -28`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.45 + 0.3 * Math.sin(t / 7 + k * 2)} transform={`translate(0 ${-((t * 0.6 + k * 10) % 16)})`} />)}
    </g>
    {/* cardboard IDEA box on the bench, lid a little open with a glow inside */}
    <g transform={`translate(${x + 262} ${top})`}>
      <path d="M-54 0 V-80 H54 V0Z" fill={CARD} stroke={INK} strokeWidth={5} />
      <Glow id={`${id}-box`} x={0} y={-96} r={80} c={GOLD} o={0.5 + 0.2 * Math.sin(t / 9)} />
      <path d="M-54 -80 L-84 -104 L-30 -104 L-4 -80Z" fill={CARD2} stroke={INK} strokeWidth={4} />
      <path d="M54 -80 L80 -112 L28 -112 L4 -80Z" fill={CARD} stroke={INK} strokeWidth={4} />
      <rect x={-50} y={-84} width={100} height={8} fill={GOLD} opacity={0.9} />
      <rect x={-34} y={-58} width={68} height={28} rx={3} fill={PAPER} stroke={INK} strokeWidth={3} />
      <text x={0} y={-36} textAnchor="middle" fill={INK} style={BB(24, 3)}>IDEA</text>
    </g>
    {/* a cat asleep under the bench, tail flicking */}
    <g transform={`translate(${x + 300} ${FL - 2})`}>
      <ellipse cx={0} cy={-22} rx={46} ry={24} fill="#3A3448" stroke={INK} strokeWidth={4} />
      <circle cx={-40} cy={-34} r={18} fill="#3A3448" stroke={INK} strokeWidth={4} />
      <path d="M-52 -48 L-50 -60 L-42 -50 M-34 -50 L-28 -62 L-26 -48" fill="#3A3448" stroke={INK} strokeWidth={3} />
      <path d="M-46 -34 q4 3 8 0" stroke={GOLD} strokeWidth={3} fill="none" />
      <path d={`M44 -18 Q70 ${-30 + Math.sin(t / 8) * 14} 64 -54`} stroke="#3A3448" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  </g>
)
