// ============================================================
// LUXURY BUFFET FOOD — drawn to look like the real dishes (owner 2026-12-01:
// "show visuals that actually look like that").
// Used only by the buffet story Short's "far end" shot (s15: "the steak, the
// shrimp, the expensive meat"). Kept in this video's own folder so the shared
// story kit Food (used by other videos) does not change.
//
// Every dish is drawn at its own origin (0,0) = the centre of its plate/board
// bottom, about 420 px wide at scale 1. Place it with x/y/s.
// ============================================================
import React from 'react'

type P = { id: string; x: number; y: number; s?: number }

// # small helper: a soft drop shadow under each dish so it sits on the counter
const Shadow: React.FC<{ rx: number; ry?: number }> = ({ rx, ry = 22 }) => <ellipse cx={0} cy={10} rx={rx} ry={ry} fill="#000" opacity={0.22} />

// ------------------------------------------------------------ STEAK: seared ribeye on a wooden board, sliced to show the pink inside
// # the steak itself (no board): whole seared steak + bone behind, pink slices laid in front, rosemary, garlic.
// # Coordinates sit on a board top at y = -48; used by LuxSteak (on the board) and SteakCut (plates, piles).
export const SteakPieces: React.FC<{ id: string }> = ({ id }) => {
  const slices = [-110, -50, 10, 70]
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-pink`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F08A8A" /><stop offset="0.55" stopColor="#E0626A" /><stop offset="1" stopColor="#B8404A" />
        </linearGradient>
        <radialGradient id={`${id}-crust`} cx="0.45" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#8A3E1E" /><stop offset="0.7" stopColor="#5E2410" /><stop offset="1" stopColor="#3C1608" />
        </radialGradient>
      </defs>
      {/* # the whole steak behind: thick seared crust, white fat cap, criss-cross grill marks, a bone */}
      <g transform="translate(40 -96)">
        <path d="M-150 30 C-170 -40 -90 -78 0 -74 C96 -70 168 -36 156 20 C146 56 60 66 -30 62 C-100 60 -142 58 -150 30 Z" fill={`url(#${id}-crust)`} />
        <path d="M-150 30 C-170 -40 -90 -78 0 -74 C-80 -64 -140 -30 -128 26 Z" fill="#F3DDB4" opacity={0.9} />
        <path d="M-142 22 C-150 -30 -96 -62 -20 -70" stroke="#E2C08C" strokeWidth={5} fill="none" />
        {[-70, -20, 30, 80, 128].map((gx) => <path key={gx} d={`M${gx - 30} -50 L${gx + 20} 40`} stroke="#2A0E04" strokeWidth={9} strokeLinecap="round" opacity={0.75} />)}
        {[-40, 10, 60].map((gy) => <path key={gy} d={`M-90 ${gy - 20} L120 ${gy - 34}`} stroke="#2A0E04" strokeWidth={7} strokeLinecap="round" opacity={0.45} />)}
        <path d="M-20 -60 C30 -66 90 -52 120 -30" stroke="#B5643A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
        {/* # the bone sticking out of the right side */}
        <path d="M150 0 L210 -14 C228 -18 236 0 222 8 C238 14 230 34 212 30 L150 24 Z" fill="#F4E8D2" stroke="#D8C6A6" strokeWidth={4} />
      </g>
      {/* # sliced pieces leaning forward, pink centre facing us */}
      {/* # slices laid flat on the board in front, overlapping like fallen dominoes: dark crust band on top, pink inside */}
      {slices.map((sx, k) => (
        <g key={sx} transform={`translate(${sx - 30} -46) rotate(${-6 + k * 3})`}>
          <path d="M-40 0 C-44 -22 -36 -40 -20 -44 L30 -44 C42 -40 46 -22 42 0 Z" fill="#3E1606" />
          <path d="M-34 -2 C-36 -20 -30 -32 -18 -34 L28 -34 C36 -30 38 -18 36 -2 Z" fill={`url(#${id}-pink)`} />
          <path d="M-20 -26 L24 -26" stroke="#FFC0BC" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
          <path d="M-30 -8 L32 -8" stroke="#F4D8C4" strokeWidth={3} opacity={0.55} />
        </g>
      ))}
      {/* # rosemary sprig + garlic clove */}
      <g transform="translate(150 -58) rotate(-20)">
        <path d="M-50 0 L60 0" stroke="#3E6B2A" strokeWidth={5} />
        {Array.from({ length: 9 }, (_, k) => <g key={k}><ellipse cx={-42 + k * 12} cy={-8} rx={4} ry={11} fill="#4F8A34" transform={`rotate(-30 ${-42 + k * 12} -8)`} /><ellipse cx={-36 + k * 12} cy={8} rx={4} ry={11} fill="#3F7A2A" transform={`rotate(30 ${-36 + k * 12} 8)`} /></g>)}
      </g>
      <ellipse cx={-180} cy={-60} rx={18} ry={13} fill="#FAF1DE" /><path d="M-180 -72 L-180 -50" stroke="#E2D2B4" strokeWidth={3} />
    </g>
  )
}
export const LuxSteak: React.FC<P> = ({ id, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow rx={230} />
      {/* # wooden carving board with grain + a handle */}
      <rect x={-230} y={-40} width={460} height={52} rx={18} fill="#8A5428" />
      <rect x={-230} y={-48} width={460} height={40} rx={18} fill="#C68A4E" />
      {[-180, -90, 20, 130].map((gx) => <path key={gx} d={`M${gx} -40 q30 8 60 0`} stroke="#A56C36" strokeWidth={4} fill="none" />)}
      <rect x={226} y={-38} width={50} height={22} rx={10} fill="#A56C36" /><circle cx={262} cy={-27} r={6} fill="#6E4220" />
    <SteakPieces id={id} />
  </g>
)
// # the steak on its own, origin = bottom centre, about 110 px wide at s = 1 (same footprint as the old kit steak)
export const SteakCut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${0.25 * s})`}><g transform="translate(-55 48)"><SteakPieces id="bf-steak" /></g></g>
)

// ------------------------------------------------------------ SHRIMP: shrimp cocktail — curled pink shrimp hung on a silver bowl of crushed ice
// # one shrimp: a C-shaped curl of shell segments getting thinner, then a red tail fan
export const Shrimp: React.FC<{ x: number; y: number; r: number; s?: number; flip?: boolean }> = ({ x, y, r, s = 1, flip }) => {
  const segs = Array.from({ length: 7 }, (_, k) => {
    const a = (200 - k * 30) * Math.PI / 180 // # walk round the curl
    const R = 42
    return { cx: Math.cos(a) * R, cy: -Math.sin(a) * R, rr: 22 - k * 2.2, k }
  })
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      {segs.map(({ cx, cy, rr, k }) => <g key={k}>
        <circle cx={cx} cy={cy} r={rr} fill={k % 2 ? '#FF9A72' : '#FF8A62'} />
        <path d={`M${cx - rr * 0.7} ${cy - rr * 0.4} Q${cx} ${cy + rr * 0.3} ${cx + rr * 0.7} ${cy - rr * 0.4}`} stroke="#FFE2D4" strokeWidth={5} fill="none" opacity={0.85} />
      </g>)}
      {/* # red tail fan at the end of the curl */}
      <g transform={`translate(${segs[6].cx + 10} ${segs[6].cy + 4})`}>
        <path d="M0 0 L26 -20 L30 -4 Z" fill="#D8342A" /><path d="M0 0 L32 4 L24 18 Z" fill="#E8483A" /><path d="M0 0 L14 24 L2 26 Z" fill="#C8281E" />
      </g>
      {/* # head end: little legs + a feeler */}
      {[0, 1, 2].map((k) => <path key={k} d={`M${segs[0].cx + 6 + k * 8} ${segs[0].cy + 14} l-6 16`} stroke="#E8704A" strokeWidth={3} strokeLinecap="round" />)}
      <path d={`M${segs[0].cx - 10} ${segs[0].cy} q-30 -10 -40 -40`} stroke="#E8704A" strokeWidth={3} fill="none" />
    </g>
  )
}
export const LuxShrimp: React.FC<P> = ({ id, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={`${id}-silver`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8E99A8" /><stop offset="0.35" stopColor="#F4F7FB" /><stop offset="0.6" stopColor="#C2CBD6" /><stop offset="1" stopColor="#7C8796" />
      </linearGradient>
    </defs>
    <Shadow rx={160} />
    {/* # stemmed silver bowl */}
    <ellipse cx={0} cy={-6} rx={90} ry={18} fill={`url(#${id}-silver)`} />
    <rect x={-16} y={-90} width={32} height={84} fill={`url(#${id}-silver)`} />
    <path d="M-200 -170 Q-190 -84 0 -80 Q190 -84 200 -170 Z" fill={`url(#${id}-silver)`} />
    <path d="M-170 -150 Q-150 -104 -60 -96" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
    {/* # crushed ice heaped in the bowl */}
    {[[-150, -178, 30], [-100, -196, 34], [-44, -206, 32], [12, -210, 36], [70, -202, 32], [124, -190, 30], [170, -176, 26], [-70, -176, 28], [40, -180, 30], [110, -170, 26]].map(([ix, iy, ir], k) =>
      <path key={k} d={`M${ix - ir} ${iy} L${ix - ir * 0.4} ${iy - ir * 0.9} L${ix + ir * 0.6} ${iy - ir * 0.7} L${ix + ir} ${iy + ir * 0.1} L${ix + ir * 0.3} ${iy + ir * 0.7} L${ix - ir * 0.7} ${iy + ir * 0.5} Z`} fill={k % 3 ? '#E8F6FF' : '#CFEAFB'} stroke="#FFFFFF" strokeWidth={3} />)}
    {/* # shrimp hung all round the rim, plus a few nested in the ice */}
    {[[-186, -170, -30, false], [-120, -150, -10, false], [-50, -140, 4, false], [30, -140, -4, true], [104, -148, 10, true], [176, -166, 28, true]].map(([sx, sy, r, fl], k) =>
      <Shrimp key={k} x={sx as number} y={sy as number} r={r as number} s={0.95} flip={fl as boolean} />)}
    {[[-80, -226, -60, false], [60, -232, 50, true]].map(([sx, sy, r, fl], k) => <Shrimp key={`t${k}`} x={sx as number} y={sy as number} r={r as number} s={0.85} flip={fl as boolean} />)}
    {/* # lemon wedge + parsley */}
    <g transform="translate(150 -236) rotate(20)">
      <path d="M-40 0 A40 40 0 0 1 40 0 Z" fill="#F6D23A" /><path d="M-32 -2 A32 32 0 0 1 32 -2 Z" fill="#FFF0A0" />
      {[-60, -30, 0, 30, 60].map((a) => <path key={a} d={`M0 -2 L${Math.sin(a * Math.PI / 180) * 30} ${-Math.cos(a * Math.PI / 180) * 30 - 2}`} stroke="#F6D23A" strokeWidth={3} />)}
    </g>
    {[[-170, -220], [-150, -232], [-186, -236]].map(([px, py], k) => <circle key={k} cx={px} cy={py} r={13} fill={k % 2 ? '#3F8A34' : '#55A43E'} />)}
  </g>
)

// ------------------------------------------------------------ LOBSTER: a whole bright-red cooked lobster on a silver platter (seen from above, head left)
export const LuxLobster: React.FC<P> = ({ id, x, y, s = 1 }) => {
  const RED = '#D8261C', DARK = '#9C140E', LIGHT = '#F2553E'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`${id}-shell`} cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor={LIGHT} /><stop offset="0.6" stopColor={RED} /><stop offset="1" stopColor={DARK} /></radialGradient>
      </defs>
      <Shadow rx={250} />
      {/* # oval silver platter with a bed of lettuce + lemon halves */}
      <ellipse cx={0} cy={-20} rx={250} ry={46} fill="#9AA4B2" /><ellipse cx={0} cy={-26} rx={238} ry={38} fill="#E6EBF1" /><ellipse cx={0} cy={-28} rx={200} ry={26} fill="#CFD6DF" />
      {[-170, -120, 120, 170].map((lx, k) => <ellipse key={lx} cx={lx} cy={-40} rx={46} ry={18} fill={k % 2 ? '#7CC35A' : '#5EAE44'} transform={`rotate(${k * 20 - 30} ${lx} -40)`} />)}
      {[-200, 200].map((lx) => <g key={lx}><ellipse cx={lx} cy={-44} rx={30} ry={20} fill="#F6D23A" /><ellipse cx={lx} cy={-46} rx={22} ry={14} fill="#FFF0A0" /></g>)}
      <g transform="translate(0 -96)">
        {/* # long antennae sweeping back from the head */}
        <path d="M-150 -20 C-230 -80 -200 -150 -90 -170" stroke={DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-150 -8 C-240 -40 -250 -110 -170 -150" stroke={DARK} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* # four walking legs on each side, under the body */}
        {[-80, -50, -20, 10].map((lx) => <g key={lx}>
          <path d={`M${lx} -20 l-14 -46 l-18 -14`} stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${lx} 20 l-14 46 l-18 14`} stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>)}
        {/* # the two big claws: arm → elbow → fat claw with an open pincer */}
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(1 ${side})`}>
            {/* # arm: two segments bending forward from the body */}
            <path d="M-120 -34 L-150 -78 L-196 -92" stroke={RED} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={-150} cy={-78} r={14} fill={DARK} />
            <g transform="translate(-210 -96) rotate(-6)">
              {/* # the claw: a fat palm, then two curved pincer fingers with a gap between */}
              <path d="M-50 -14 C-70 -34 -110 -38 -132 -26 C-120 -22 -96 -18 -70 -6 Z" fill={`url(#${id}-shell)`} stroke={DARK} strokeWidth={4} />
              <path d="M-50 10 C-70 26 -104 30 -126 22 C-112 16 -92 12 -68 4 Z" fill={`url(#${id}-shell)`} stroke={DARK} strokeWidth={4} />
              <ellipse cx={-16} cy={0} rx={48} ry={30} fill={`url(#${id}-shell)`} stroke={DARK} strokeWidth={4} />
              {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-118 + k * 14} -24 l3 8`} stroke="#F7E0C8" strokeWidth={3} />)}
              {[[-20, -14], [0, 10], [-36, 8], [10, -10]].map(([dx, dy], k) => <circle key={k} cx={dx} cy={dy} r={4} fill={DARK} opacity={0.6} />)}
              <path d="M10 -18 C-10 -28 -36 -28 -56 -20" stroke="#FF8A70" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />
            </g>
          </g>
        ))}
        {/* # head + body shell (carapace) */}
        <path d="M-160 0 C-160 -40 -110 -56 -40 -54 C20 -52 40 -40 40 0 C40 40 20 52 -40 54 C-110 56 -160 40 -160 0 Z" fill={`url(#${id}-shell)`} stroke={DARK} strokeWidth={4} />
        <path d="M-40 -50 C-50 -20 -50 20 -40 50" stroke={DARK} strokeWidth={4} fill="none" opacity={0.6} />
        <path d="M-140 -14 C-110 -36 -60 -38 -20 -30" stroke="#FF9A84" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
        {[-120, -90, -60].map((dx, k) => <circle key={k} cx={dx} cy={k % 2 ? 16 : -6} r={4} fill={DARK} opacity={0.5} />)}
        {/* # eyes + the pointed snout */}
        <path d="M-160 -10 L-188 0 L-160 10 Z" fill={DARK} />
        <circle cx={-164} cy={-22} r={7} fill="#1A0606" /><circle cx={-164} cy={22} r={7} fill="#1A0606" />
        {/* # tail: six overlapping segments getting narrower, then the fan */}
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const tx = 50 + k * 34, h = 46 - k * 4
          return <g key={k}>
            <path d={`M${tx - 6} ${-h} C${tx + 24} ${-h - 4} ${tx + 34} ${-h + 10} ${tx + 34} 0 C${tx + 34} ${h - 10} ${tx + 24} ${h + 4} ${tx - 6} ${h} Z`} fill={`url(#${id}-shell)`} stroke={DARK} strokeWidth={4} />
            <path d={`M${tx + 4} ${-h + 10} C${tx + 18} ${-h + 8} ${tx + 24} ${-h + 16} ${tx + 24} ${-h + 24}`} stroke="#FF9A84" strokeWidth={4} fill="none" opacity={0.7} />
          </g>
        })}
        <g transform="translate(258 0)">
          {[-36, -16, 0, 16, 36].map((a, k) => <path key={k} d={`M0 0 C10 ${a - 10} 40 ${a * 1.4 - 14} 54 ${a * 1.5} C40 ${a * 1.5 + 12} 14 ${a + 8} 0 0 Z`} fill={k === 2 ? DARK : RED} stroke={DARK} strokeWidth={3} />)}
        </g>
      </g>
    </g>
  )
}

// ------------------------------------------------------------ KING CRAB: a pile of long spiky red king-crab legs, one cracked open to show the white meat
// # one leg: three long segments with knobbly joints, spikes along the top, cream underside
const CrabLeg: React.FC<{ x: number; y: number; r: number; len?: number; open?: boolean }> = ({ x, y, r, len = 1, open }) => {
  const segs = [130, 110, 80].map((w) => w * len)
  let cx = 0
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      {segs.map((w, k) => {
        const h = 34 - k * 6, x0 = cx
        cx += w + 6
        const isOpen = open && k === 0
        return <g key={k}>
          {/* # cream underside, then the red shell on top */}
          <rect x={x0} y={-h / 2} width={w} height={h} rx={h / 2} fill="#F7E6CC" />
          {isOpen
            ? <g>
              {/* # cracked shell: top half lifted off — juicy white meat with pink-red streaks */}
              <rect x={x0 + 4} y={-h / 2 - 4} width={w - 8} height={h * 0.62} rx={h / 3} fill="#FFF6EC" />
              {[0.2, 0.45, 0.7].map((p) => <path key={p} d={`M${x0 + w * p} ${-h / 2} q10 6 20 0`} stroke="#F08A7A" strokeWidth={4} fill="none" />)}
              <path d={`M${x0 + 8} ${-h / 2 - 2} L${x0 + w - 8} ${-h / 2 - 2}`} stroke="#E8504A" strokeWidth={4} opacity={0.7} />
              <path d={`M${x0 + 6} ${h / 2 - 2} L${x0 + w - 6} ${h / 2 - 2}`} stroke="#D8341E" strokeWidth={8} strokeLinecap="round" />
            </g>
            : <path d={`M${x0} 2 C${x0} ${-h / 2 - 2} ${x0 + 8} ${-h / 2} ${x0 + h / 2} ${-h / 2} L${x0 + w - h / 2} ${-h / 2} C${x0 + w - 8} ${-h / 2} ${x0 + w} ${-h / 2 - 2} ${x0 + w} 2 Z`} fill="#D8341E" />}
          {/* # spikes along the top of the shell */}
          {!isOpen && Array.from({ length: Math.floor(w / 18) }, (_, s) => <path key={s} d={`M${x0 + 10 + s * 18} ${-h / 2 + 2} l5 -11 l5 11 Z`} fill="#B0200E" />)}
          {!isOpen && <path d={`M${x0 + 10} ${-h / 2 + 6} L${x0 + w - 10} ${-h / 2 + 6}`} stroke="#FF7A5E" strokeWidth={4} opacity={0.7} strokeLinecap="round" />}
          {/* # knobbly joint */}
          {k < 2 && <circle cx={cx - 3} cy={0} r={h / 2 - 2} fill="#C42A16" />}
        </g>
      })}
      {/* # pointed tip */}
      <path d={`M${cx} -10 L${cx + 34} 0 L${cx} 10 Z`} fill="#C42A16" />
    </g>
  )
}
export const LuxKingCrab: React.FC<P> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow rx={240} />
    {/* # black slate board with crushed ice */}
    <rect x={-240} y={-40} width={480} height={50} rx={14} fill="#2C2F36" /><rect x={-240} y={-48} width={480} height={36} rx={14} fill="#454A54" />
    {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={-216 + k * 33} cy={-52 - (k % 3) * 6} r={14 + (k % 2) * 4} fill={k % 2 ? '#E8F6FF' : '#CFEAFB'} />)}
    {/* # the legs: stacked, fanned, one cracked open in front */}
    <CrabLeg x={-220} y={-150} r={-4} len={1.05} />
    <CrabLeg x={-210} y={-118} r={2} len={1} />
    <CrabLeg x={-230} y={-88} r={-2} len={1.08} />
    {/* # a big king crab claw resting on top */}
    <g transform="translate(130 -150) rotate(-10)">
      <path d="M-70 0 C-70 -36 -10 -48 40 -36 C70 -28 86 -12 90 -2 C60 -6 40 2 40 6 C60 10 80 20 84 30 C40 40 -10 40 -40 30 C-62 22 -70 14 -70 0 Z" fill="#D8341E" stroke="#9A1A0C" strokeWidth={4} />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-50 + k * 16} -30 l5 -12 l5 12 Z`} fill="#B0200E" />)}
      <path d="M-50 -14 C-20 -30 20 -30 50 -22" stroke="#FF7A5E" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
    <CrabLeg x={-200} y={-58} r={0} len={1.02} open />
    {/* # melted butter cup + lemon */}
    <g transform="translate(196 -62)">
      <path d="M-34 -30 L34 -30 L26 6 L-26 6 Z" fill="#F4F6F8" stroke="#C7D0DA" strokeWidth={4} />
      <ellipse cx={0} cy={-30} rx={34} ry={9} fill="#F6C83A" />
    </g>
    <g transform="translate(-200 -40)"><ellipse cx={0} cy={0} rx={30} ry={20} fill="#F6D23A" /><ellipse cx={0} cy={-2} rx={22} ry={14} fill="#FFF0A0" /></g>
  </g>
)

// ------------------------------------------------------------ ONE STEAK SLICE (owner 2026-12-01): for "one small slice" — a single
// # thick slice held flat: seared dark crust all round, juicy pink centre, a line of fat, grill marks on top. Origin = centre, ~100 px wide at s = 1.
export const SteakSlice: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = -8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <defs>
      <linearGradient id="ss-pink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F49A98" /><stop offset="0.5" stopColor="#E2646C" /><stop offset="1" stopColor="#B8404A" /></linearGradient>
    </defs>
    <ellipse cx={0} cy={30} rx={50} ry={8} fill="#000" opacity={0.18} />
    {/* # top surface (seared, grill marks) seen slightly from above */}
    <path d="M-50 -6 C-48 -22 -20 -30 8 -30 C34 -30 52 -20 50 -6 Z" fill="#5A2410" />
    {[-30, -10, 10, 30].map((gx) => <path key={gx} d={`M${gx - 8} -26 L${gx + 8} -8`} stroke="#250C02" strokeWidth={5} strokeLinecap="round" />)}
    <path d="M-30 -24 C-10 -30 16 -30 34 -24" stroke="#9A4A24" strokeWidth={3} fill="none" opacity={0.8} />
    {/* # the cut face toward us: crust rim, pink centre, fat line */}
    <path d="M-50 -6 L50 -6 C52 8 48 22 40 26 L-42 26 C-50 22 -52 8 -50 -6 Z" fill="#3E1606" />
    <path d="M-44 -2 L44 -2 C46 8 42 18 36 21 L-38 21 C-44 18 -46 8 -44 -2 Z" fill="url(#ss-pink)" />
    <path d="M-30 4 L30 4" stroke="#FFC4C0" strokeWidth={3} strokeLinecap="round" opacity={0.85} />
    <path d="M-44 12 C-20 9 10 15 40 11" stroke="#F6E2CC" strokeWidth={3} fill="none" opacity={0.75} />
  </g>
)
