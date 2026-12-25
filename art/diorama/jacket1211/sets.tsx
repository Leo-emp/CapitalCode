// ============================================================
// "Same Jacket, Different Sacrifice" (job 20261211-2039), 9:16 story Short, ~83 s — FRESH SETS + PROPS.
// Look = the owner's approved story refs (buffet 11-19, plane ticket 12-05): flat vector, soft gradients, thin ink
// outlines, warm bright walls, pendant lamps with light cones, patterned floors, ONE big clear subject per shot,
// full-body cast standing mid-frame (feet ≈ y 1560, caption bar below), nothing covering a face.
// Every set here is drawn new for this video (owner: fresh art per video). Backgrounds are still; motion is cued.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'

export const SW = 1080, SH = 1920
export const INK = '#2A1A22'
// # palette: warm boutique terracotta + sage + cream, gold accents, teal for the "time" motif
export const CREAM = '#FFF4E2', SAND = '#F3DDBF', TERRA = '#E0784E', TERRA2 = '#C45A34', SAGE = '#8FBF9A', SAGE2 = '#5E9A70'
export const GOLD = '#F2B544', GOLD2 = '#D8902A', TEAL = '#2BB5B0', TEAL2 = '#16807C', RED = '#E8443A', GREEN = '#3EBE6A'
export const PLUM = '#6A4A8A', SKY = '#8FD3FF', CORAL = '#FF7A5C', TAN = '#C8935A', TAN2 = '#A8723E', LILAC = '#B8A0E8'
export { Grad, Glow, BB, IN, rnd }

// ------------------------------------------------------------ small shared pieces
export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = '#FFFFFF', o = 0.9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={130} ry={46} fill={c} /><circle cx={-50} cy={-26} r={52} fill={c} /><circle cx={30} cy={-44} r={66} fill={c} /><circle cx={90} cy={-12} r={40} fill={c} />
  </g>
)
// # a pendant lamp with a soft cone of light (the refs' signature)
export const Pendant: React.FC<{ id: string; x: number; y: number; len?: number; c?: string; cone?: number; on?: number }> = ({ id, x, y, len = 160, c = '#2A3A44', cone = 900, on = 1 }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF2C8" stopOpacity={0.55 * on} /><stop offset="1" stopColor="#FFF2C8" stopOpacity={0} /></linearGradient></defs>
    <path d={`M${x - 46} ${y + len + 30} L${x - 260} ${y + len + cone} H${x + 260} L${x + 46} ${y + len + 30} Z`} fill={`url(#${id})`} />
    <path d={`M${x} 0 V${y + len}`} stroke={INK} strokeWidth={4} />
    <path d={`M${x - 56} ${y + len + 34} Q${x - 56} ${y + len - 6} ${x} ${y + len - 6} Q${x + 56} ${y + len - 6} ${x + 56} ${y + len + 34} Z`} fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={x} cy={y + len + 36} rx={30} ry={9} fill="#FFF2C8" opacity={0.5 + 0.5 * on} />
  </g>
)
export const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({ x, y, s = 1, pot = TERRA }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -230, -30], [40, -260, 20], [-10, -300, 0], [70, -190, 40], [-80, -170, -45]].map(([lx, ly, r], i) =>
      <ellipse key={i} cx={lx} cy={ly} rx={34} ry={78} fill={i % 2 ? SAGE : SAGE2} stroke={INK} strokeWidth={4} transform={`rotate(${r} ${lx} ${ly})`} />)}
    <path d="M0 -60 V-280" stroke={SAGE2} strokeWidth={8} />
    <path d="M-60 -90 H60 L48 0 H-48 Z" fill={pot} stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-100} width={132} height={22} rx={6} fill={pot} stroke={INK} strokeWidth={5} />
  </g>
)
// # a framed picture
export const Picture: React.FC<{ x: number; y: number; w?: number; h?: number; art?: number }> = ({ x, y, w = 150, h = 190, art = 0 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} fill={['#FFD9A8', '#BFE6F7', '#D8F0D0'][art % 3]} />
    {art % 3 === 0 && <g><circle cx={x + w * 0.65} cy={y + h * 0.35} r={18} fill={GOLD} /><path d={`M${x + 14} ${y + h - 14} L${x + w * 0.4} ${y + h * 0.5} L${x + w * 0.62} ${y + h * 0.7} L${x + w - 14} ${y + h * 0.42} V${y + h - 14} Z`} fill={TERRA} /></g>}
    {art % 3 === 1 && <g><path d={`M${x + 14} ${y + h * 0.7} Q${x + w / 2} ${y + h * 0.5} ${x + w - 14} ${y + h * 0.7} V${y + h - 14} H${x + 14} Z`} fill={TEAL} /><circle cx={x + w * 0.3} cy={y + h * 0.32} r={16} fill="#FFFFFF" /></g>}
    {art % 3 === 2 && <g><rect x={x + w * 0.3} y={y + h * 0.3} width={w * 0.4} height={h * 0.5} rx={30} fill={SAGE} /></g>}
  </g>
)
// # a diamond/check tile floor in perspective from y0 to the bottom
export const TileFloor: React.FC<{ y0: number; a?: string; b?: string; n?: number }> = ({ y0, a = '#F4E6CF', b = '#E6D2B2', n = 9 }) => (
  <g>
    <rect x={0} y={y0} width={SW} height={SH - y0} fill={a} />
    {Array.from({ length: 7 }, (_, r) => { const t0 = r / 7, t1 = (r + 1) / 7, ya = y0 + (SH - y0) * t0 * t0, yb = y0 + (SH - y0) * t1 * t1
      return Array.from({ length: n * 2 }, (_, k) => { if ((k + r) % 2) return null
        const x0 = (k - n) / n, x1 = (k + 1 - n) / n, wa = lerp(0.9, 2.4, t0), wb = lerp(0.9, 2.4, t1)
        return <path key={`${r}-${k}`} d={`M${540 + x0 * 540 * wa} ${ya} L${540 + x1 * 540 * wa} ${ya} L${540 + x1 * 540 * wb} ${yb} L${540 + x0 * 540 * wb} ${yb} Z`} fill={b} /> }) })}
    <path d={`M0 ${y0} H${SW}`} stroke={INK} strokeWidth={6} />
  </g>
)
// # warm wood planks in perspective
export const WoodFloor: React.FC<{ y0: number; a?: string; b?: string }> = ({ y0, a = '#D9A46C', b = '#C48A52' }) => (
  <g>
    <rect x={0} y={y0} width={SW} height={SH - y0} fill={a} />
    {Array.from({ length: 13 }, (_, k) => <path key={k} d={`M${540 + (k - 6) * 120} ${y0} L${540 + (k - 6) * 330} ${SH}`} stroke={b} strokeWidth={5} />)}
    {Array.from({ length: 6 }, (_, r) => { const y = y0 + (SH - y0) * ((r + 1) / 7) ** 1.6; return <path key={r} d={`M0 ${y} H${SW}`} stroke={b} strokeWidth={3} opacity={0.7} /> })}
    <path d={`M0 ${y0} H${SW}`} stroke={INK} strokeWidth={6} />
  </g>
)

// ------------------------------------------------------------ the jacket (tan suede, sherpa collar) + its tag
export const Jacket: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string; hanger?: boolean; r?: number }> = ({ x, y, s = 1, c = TAN, c2 = TAN2, hanger = true, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {hanger && <g><path d="M0 -150 q0 -26 18 -26 q16 0 16 16" stroke="#8A94A4" strokeWidth={6} fill="none" /><path d="M-96 -96 L0 -146 L96 -96" stroke="#8A6A4A" strokeWidth={12} fill="none" strokeLinecap="round" /></g>}
    {/* # sleeves */}
    <path d="M-92 -100 L-150 40 L-138 150 L-96 150 L-92 30 Z" fill={c2} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M92 -100 L150 40 L138 150 L96 150 L92 30 Z" fill={c2} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-142} y={128} width={48} height={24} rx={6} fill="#F4EAD8" stroke={INK} strokeWidth={4} /><rect x={94} y={128} width={48} height={24} rx={6} fill="#F4EAD8" stroke={INK} strokeWidth={4} />
    {/* # body */}
    <path d="M-96 -104 Q-40 -126 0 -96 Q40 -126 96 -104 L104 170 H-104 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* # sherpa collar */}
    <path d="M-70 -110 Q-30 -60 0 -30 Q30 -60 70 -110 L50 -40 L0 40 L-50 -40 Z" fill="#F4EAD8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 7 }, (_, k) => <circle key={k} cx={-46 + (k % 4) * 30} cy={-84 + Math.floor(k / 4) * 30} r={6} fill="#E2D4BC" />)}
    <path d="M0 40 V170" stroke={INK} strokeWidth={4} />
    {[70, 110, 150].map((by) => <circle key={by} cx={14} cy={by} r={7} fill={c2} stroke={INK} strokeWidth={3} />)}
    <rect x={-84} y={90} width={56} height={40} rx={6} fill="none" stroke={c2} strokeWidth={5} /><rect x={30} y={90} width={56} height={40} rx={6} fill="none" stroke={c2} strokeWidth={5} />
  </g>
)
// # a price tag on a string; flip 0..1 turns it over (shows the back at 0.5)
export const Tag: React.FC<{ x: number; y: number; s?: number; r?: number; t: string; c?: string; ink?: string; sub?: string; flip?: number }> = ({ x, y, s = 1, r = 0, t, c = '#FFFFFF', ink = INK, sub, flip = 0 }) => {
  const sx = Math.abs(Math.cos(flip * Math.PI))
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * Math.max(0.04, sx)} ${s})`}>
    <path d="M-80 -40 L-40 -80 H120 V80 H-40 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={-44} cy={0} r={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {flip < 0.5 && <text x={42} y={sub ? 14 : 24} textAnchor="middle" fill={ink} style={BB(sub ? 70 : 82)}>{t}</text>}
    {flip < 0.5 && sub && <text x={42} y={56} textAnchor="middle" fill={ink} style={BB(30, 2)}>{sub}</text>}
  </g>
}
// # an hourglass: k = how much sand has fallen (0..1), glow 0..1
export const Hourglass: React.FC<{ x: number; y: number; s?: number; k?: number; glow?: number; r?: number; sand?: string; o?: number }> = ({ x, y, s = 1, k = 0.5, glow = 0, r = 0, sand = GOLD, o = 1 }) => {
  const top = 1 - k
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={150} fill="#FFE9A8" opacity={0.45 * glow} />}
    <rect x={-80} y={-126} width={160} height={22} rx={8} fill={TAN2} stroke={INK} strokeWidth={5} />
    <rect x={-80} y={104} width={160} height={22} rx={8} fill={TAN2} stroke={INK} strokeWidth={5} />
    {[-66, 66].map((px) => <rect key={px} x={px - 6} y={-104} width={12} height={208} fill={TAN} stroke={INK} strokeWidth={3} />)}
    <path d="M-50 -104 Q-50 -30 -8 0 Q-50 30 -50 104 H50 Q50 30 8 0 Q50 -30 50 -104 Z" fill="#E4F6FF" opacity={0.85} stroke={INK} strokeWidth={5} />
    {/* # top sand (shrinks) and bottom pile (grows) */}
    {top > 0.02 && <path d={`M${-44 * top} ${-14 - 70 * top} Q0 ${-14 - 76 * top} ${44 * top} ${-14 - 70 * top} L8 -6 H-8 Z`} fill={sand} />}
    {k > 0.02 && k < 0.98 && <path d="M0 -2 V100" stroke={sand} strokeWidth={4} />}
    {k > 0.02 && <path d={`M-46 100 Q-46 ${100 - 70 * k} 0 ${100 - 84 * k} Q46 ${100 - 70 * k} 46 100 Z`} fill={sand} />}
    <path d="M-34 -90 Q-38 -50 -20 -26" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.8} />
  </g>
}
// # a round wall clock; h = hours (float) moves both hands
export const Clock: React.FC<{ x: number; y: number; r?: number; h: number; c?: string }> = ({ x, y, r = 80, h, c = '#FFFFFF' }) => {
  const ha = (h % 12) / 12 * 360, ma = (h % 1) * 360
  return <g transform={`translate(${x} ${y})`}>
    <circle r={r + 12} fill={TERRA} stroke={INK} strokeWidth={6} /><circle r={r} fill={c} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2; return <path key={k} d={`M${Math.sin(a) * r * 0.78} ${-Math.cos(a) * r * 0.78} L${Math.sin(a) * r * 0.9} ${-Math.cos(a) * r * 0.9}`} stroke={INK} strokeWidth={k % 3 ? 3 : 6} /> })}
    <path d={`M0 0 L${Math.sin(ha * Math.PI / 180) * r * 0.5} ${-Math.cos(ha * Math.PI / 180) * r * 0.5}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d={`M0 0 L${Math.sin(ma * Math.PI / 180) * r * 0.76} ${-Math.cos(ma * Math.PI / 180) * r * 0.76}`} stroke={RED} strokeWidth={5} strokeLinecap="round" />
    <circle r={8} fill={INK} />
  </g>
}
// # a paper bill and a coin
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; n?: string }> = ({ x, y, s = 1, r = 0, n = '50' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-44} width={180} height={88} rx={8} fill="#9FDDA8" stroke={INK} strokeWidth={5} />
    <rect x={-74} y={-30} width={148} height={60} rx={6} fill="none" stroke="#3E9A52" strokeWidth={4} />
    <circle r={22} fill="#C8EFCC" stroke="#3E9A52" strokeWidth={4} />
    <text x={-60} y={-8} fill="#2E7A42" style={BB(24)}>{n}</text><text x={60} y={30} textAnchor="end" fill="#2E7A42" style={BB(24)}>{n}</text>
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={34} ry={30} fill={GOLD2} stroke={INK} strokeWidth={4} /><ellipse rx={34} ry={30} fill={GOLD} stroke={INK} strokeWidth={4} />
    <text y={12} textAnchor="middle" fill={GOLD2} style={BB(36)}>$</text>
  </g>
)
// # a cardboard delivery box with tape
export const Box: React.FC<{ x: number; y: number; s?: number; w?: number; h?: number; dust?: number; r?: number }> = ({ x, y, s = 1, w = 200, h = 150, dust = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#D8A66A" stroke={INK} strokeWidth={5} />
    <path d={`M${-w / 2} ${-h} L${-w / 2 + 20} ${-h - 24} H${w / 2 + 20} L${w / 2} ${-h} Z`} fill="#E8BC84" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${w / 2} ${-h} L${w / 2 + 20} ${-h - 24} V-24 L${w / 2} 0 Z`} fill="#B8864E" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-16} y={-h} width={32} height={h} fill="#F2D8A8" opacity={0.85} />
    <rect x={-w / 2 + 16} y={-h + 30} width={60} height={36} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    {dust > 0 && <g opacity={dust}><path d={`M${-w / 2} ${-h - 4} H${w / 2}`} stroke="#B8B0A4" strokeWidth={8} /><path d={`M${w / 2 - 40} ${-h - 24} q20 -40 50 -30`} stroke="#E0DCD4" strokeWidth={3} fill="none" /></g>}
  </g>
)
// # a sneaker
export const Shoe: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = '#FFFFFF', flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-110 0 V-40 Q-110 -90 -60 -96 L-10 -100 Q20 -60 60 -50 Q110 -40 112 -14 V0 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-116} y={-12} width={232} height={18} rx={8} fill="#E8E0D4" stroke={INK} strokeWidth={5} />
    <path d="M-60 -60 Q-10 -40 40 -46" stroke={CORAL} strokeWidth={10} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 18} -92 l14 26`} stroke={INK} strokeWidth={4} />)}
  </g>
)
// # a quadcopter drone; props = 0..1 spin blur
export const Drone: React.FC<{ x: number; y: number; s?: number; spin?: number; r?: number }> = ({ x, y, s = 1, spin = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-1, 1].map((d) => <g key={d}>
      <path d={`M0 0 L${d * 130} -20`} stroke="#3A4250" strokeWidth={14} strokeLinecap="round" />
      <rect x={d * 130 - 8} y={-40} width={16} height={24} fill="#3A4250" />
      {spin > 0.3 ? <ellipse cx={d * 130} cy={-44} rx={80} ry={10} fill="#BFD0E0" opacity={0.6} />
        : <path d={`M${d * 130 - 70} -44 H${d * 130 + 70}`} stroke="#2A3240" strokeWidth={8} strokeLinecap="round" />}
    </g>)}
    <rect x={-70} y={-30} width={140} height={56} rx={22} fill="#F4F6FA" stroke={INK} strokeWidth={5} />
    <circle cy={30} r={18} fill="#2A3240" stroke={INK} strokeWidth={4} /><circle cy={30} r={7} fill={TEAL} />
    <rect x={-40} y={-18} width={80} height={10} rx={5} fill={TEAL} />
  </g>
)
// # a page calendar block (top band + big label)
export const Cal: React.FC<{ x: number; y: number; s?: number; top: string; big: string; c?: string; flip?: number }> = ({ x, y, s = 1, top, big, c = RED, flip = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-120} width={240} height={250} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-120} width={240} height={70} rx={18} fill={c} stroke={INK} strokeWidth={6} />
    {[-60, 60].map((rx) => <rect key={rx} x={rx - 8} y={-140} width={16} height={40} rx={8} fill="#8A94A4" stroke={INK} strokeWidth={4} />)}
    <text y={-70} textAnchor="middle" fill="#FFFFFF" style={BB(44, 3)}>{top}</text>
    <text y={90} textAnchor="middle" fill={INK} style={BB(140)}>{big}</text>
    {flip > 0 && flip < 1 && <path d={`M-120 -50 H120 V${-50 + 180 * (1 - flip)} H-120 Z`} fill="#F2EDE4" stroke={INK} strokeWidth={4} opacity={0.95} />}
  </g>
)
// # a balance scale; tilt in degrees (+ = right pan down)
export const Scale: React.FC<{ x: number; y: number; s?: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode; L?: number }> = ({ x, y, s = 1, tilt, left, right, L = 230 }) => {
  const a = tilt * Math.PI / 180
  const lx = -Math.cos(a) * L, ly = -Math.sin(a) * L, rx = Math.cos(a) * L, ry = Math.sin(a) * L
  const Pan = ({ px, py, kids }: { px: number; py: number; kids?: React.ReactNode }) => <g transform={`translate(${px} ${py})`}>
    <path d="M0 0 L-90 150 M0 0 L90 150" stroke="#B88A3A" strokeWidth={4} />
    <g transform="translate(0 146)">{kids}</g>
    <path d="M-120 150 Q0 196 120 150 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
  </g>
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 520 H150 L120 480 H-120 Z" fill={GOLD2} stroke={INK} strokeWidth={6} />
    <rect x={-16} y={0} width={32} height={490} fill={GOLD} stroke={INK} strokeWidth={6} />
    <path d={`M${lx} ${ly} L${rx} ${ry}`} stroke={GOLD2} strokeWidth={18} strokeLinecap="round" />
    <circle r={26} fill={GOLD} stroke={INK} strokeWidth={6} />
    <Pan px={lx} py={ly} kids={left} /><Pan px={rx} py={ry} kids={right} />
  </g>
}

// ============================================================ SETS
// # THE BOUTIQUE STREET — "THREAD & CO." on a brick corner; dusk 0..1 turns on lamps, window glow and a violet sky
export const Street: React.FC<{ id: string; dusk?: number; night?: number }> = ({ id, dusk = 0, night = 0 }) => (
  <g>
    <Grad id={`${id}-d`} top="#8FD3FF" bottom="#FFE6C8" h={1300} />
    <g opacity={dusk}><Grad id={`${id}-e`} top="#5A4A9A" mid="#E88A8A" bottom="#FFC08A" h={1300} /></g>
    <g opacity={night}><Grad id={`${id}-n`} top="#1E2450" bottom="#5A4A8A" h={1300} /></g>
    <circle cx={850} cy={250} r={70} fill="#FFE08A" opacity={1 - Math.max(dusk, night)} />
    <circle cx={210} cy={230} r={44} fill="#FFF2C8" opacity={night} />
    <Cloud x={230} y={300} s={0.7} o={0.8 - 0.5 * night} /><Cloud x={760} y={420} s={0.5} o={0.7 - 0.5 * night} />
    {/* # neighbours: a café on the left, a bookshop on the right (half in frame) */}
    <rect x={-40} y={520} width={260} height={1000} fill="#B8D4C8" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((r) => <rect key={r} x={30} y={600 + r * 170} width={130} height={110} rx={6} fill={dusk + night > 0.5 && r !== 1 ? '#FFE08A' : '#BFE6F7'} stroke={INK} strokeWidth={5} />)}
    <path d="M-40 1130 H220 L200 1190 H-40 Z" fill={SAGE2} stroke={INK} strokeWidth={5} />
    <rect x={860} y={560} width={260} height={960} fill="#E8C4A8" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((r) => <rect key={r} x={910} y={640 + r * 170} width={130} height={110} rx={6} fill={dusk + night > 0.5 && r !== 0 ? '#FFE08A' : '#BFE6F7'} stroke={INK} strokeWidth={5} />)}
    <path d="M860 1150 H1080 V1210 H880 Z" fill={PLUM} stroke={INK} strokeWidth={5} />
    {/* # the boutique: two-storey terracotta brick */}
    <rect x={190} y={420} width={700} height={1100} fill="#E89A74" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 26 }, (_, r) => <path key={r} d={`M190 ${450 + r * 40} H890`} stroke="#D07E58" strokeWidth={3} />)}
    {Array.from({ length: 26 }, (_, r) => Array.from({ length: 9 }, (_, k) => <path key={`${r}-${k}`} d={`M${210 + k * 80 + (r % 2) * 40} ${450 + r * 40} v40`} stroke="#D07E58" strokeWidth={3} />))}
    <rect x={180} y={400} width={720} height={40} fill="#F4E6CF" stroke={INK} strokeWidth={6} />
    {/* # upstairs: arched windows with plants, one person behind glass */}
    {[0, 1, 2].map((k) => <g key={k}>
      <path d={`M${260 + k * 210} 760 V600 Q${260 + k * 210 + 70} 520 ${260 + k * 210 + 140} 600 V760 Z`} fill={dusk + night > 0.4 ? '#FFE3A0' : '#BFE6F7'} stroke={INK} strokeWidth={6} />
      <path d={`M${330 + k * 210} 548 V760 M${260 + k * 210} 660 H${400 + k * 210}`} stroke={INK} strokeWidth={4} />
      <rect x={250 + k * 210} y={760} width={160} height={24} fill="#F4E6CF" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${330 + k * 210} 760)`}>{[-50, -20, 10, 40].map((fx, i) => <circle key={i} cx={fx} cy={-14} r={18} fill={[CORAL, '#FFFFFF', GOLD, CORAL][i]} stroke={INK} strokeWidth={3} />)}</g>
    </g>)}
    {/* # sign + awning */}
    <rect x={330} y={830} width={420} height={96} rx={14} fill="#2E4A44" stroke={INK} strokeWidth={6} />
    <text x={540} y={896} textAnchor="middle" fill="#FFE2A0" style={BB(62, 6)}>THREAD & CO.</text>
    <path d="M220 960 H860 L900 1060 H180 Z" fill={SAGE} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${180 + k * 90} 1060 Q${225 + k * 90} 1100 ${270 + k * 90} 1060`} fill={k % 2 ? SAGE : '#F4E6CF'} stroke={INK} strokeWidth={5} />)}
    {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${260 + k * 160} 962 L${240 + k * 160} 1060 H${300 + k * 160} L${320 + k * 160} 962 Z`} fill="#F4E6CF" opacity={0.7} />)}
    {/* # the shop window with three jackets on mannequins (the tan one in the middle) */}
    <rect x={230} y={1100} width={380} height={380} fill={dusk + night > 0.3 ? '#FFE9B8' : '#D6EEF8'} stroke={INK} strokeWidth={7} />
    <Glow id={`${id}-wg`} x={420} y={1290} r={260} c="#FFD98A" o={0.5 * Math.max(dusk, night)} />
    {[[300, '#6A8AB8', '#4A6A98'], [420, TAN, TAN2], [540, SAGE, SAGE2]].map(([mx, c1, c2]) => <g key={mx as number}>
      <rect x={(mx as number) - 4} y={1340} width={8} height={120} fill="#8A6A4A" /><ellipse cx={mx as number} cy={1462} rx={40} ry={10} fill="#8A6A4A" />
      <circle cx={mx as number} cy={1170} r={26} fill="#F2E6D8" stroke={INK} strokeWidth={4} />
      <Jacket x={mx as number} y={1270} s={0.48} c={c1 as string} c2={c2 as string} hanger={false} />
    </g>)}
    <path d="M250 1120 L330 1120 L260 1260 Z" fill="#FFFFFF" opacity={0.35} />
    {/* # door with a bell */}
    <rect x={650} y={1110} width={190} height={410} fill="#2E4A44" stroke={INK} strokeWidth={7} />
    <rect x={672} y={1134} width={146} height={240} fill={dusk + night > 0.3 ? '#FFE3A0' : '#BFE6F7'} stroke={INK} strokeWidth={5} />
    <circle cx={812} cy={1420} r={10} fill={GOLD} stroke={INK} strokeWidth={3} />
    <rect x={688} y={1240} width={110} height={44} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text x={743} y={1273} textAnchor="middle" fill={SAGE2} style={BB(32, 3)}>OPEN</text>
    {/* # pavement, kerb, planters, a lamp post, a bike */}
    <rect x={0} y={1500} width={SW} height={420} fill="#E2D6C6" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 135} 1500 L${k * 135 - 80} 1920`} stroke="#CFC2B0" strokeWidth={4} />)}
    {[1580, 1680, 1800].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#CFC2B0" strokeWidth={4} />)}
    <rect x={0} y={1880} width={SW} height={40} fill="#B8AC9C" />
    <Plant x={200} y={1530} s={0.55} pot={SAGE2} /><Plant x={880} y={1530} s={0.55} pot={TERRA2} />
    <g><rect x={1000} y={1000} width={16} height={520} fill="#3A4250" stroke={INK} strokeWidth={4} />
      <path d="M980 1000 h56 l-10 -60 h-36 Z" fill="#3A4250" stroke={INK} strokeWidth={4} />
      <circle cx={1008} cy={1010} r={20} fill="#FFE08A" opacity={0.3 + 0.7 * Math.max(dusk, night)} />
      <Glow id={`${id}-lg`} x={1008} y={1010} r={160} c="#FFE08A" o={0.5 * Math.max(dusk, night)} /></g>
    <g transform="translate(90 1560) scale(0.7)">
      <circle cx={-80} cy={0} r={56} fill="none" stroke="#3A4250" strokeWidth={10} /><circle cx={80} cy={0} r={56} fill="none" stroke="#3A4250" strokeWidth={10} />
      <path d="M-80 0 L-20 -70 H50 L80 0 M-20 -70 L0 0 L50 -70 M40 -96 H70" stroke={TEAL} strokeWidth={10} fill="none" strokeLinejoin="round" /></g>
    <rect x={0} y={0} width={SW} height={SH} fill="#1A1440" opacity={night * 0.18} />
  </g>
)

// # INSIDE THE BOUTIQUE — sage walls, shelves of folded sweaters, a chrome rack of jackets, mirror, pendant lamps,
// # a checkout counter on the left. rack = x of the rail centre. The tan jacket hangs at rackX + 0 unless `taken`.
export const Store: React.FC<{ id: string; taken?: number; dim?: number; back?: React.ReactNode }> = ({ id, taken = 0, dim = 0, back }) => (
  <g>
    <Grad id={`${id}-w`} top="#CFE2D2" bottom="#E8F0E0" h={1280} />
    {/* # wainscot + wallpaper stripes */}
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={0} width={40} height={1000} fill="#FFFFFF" opacity={0.18} />)}
    <rect x={0} y={1000} width={SW} height={280} fill="#B8D2BC" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={20 + k * 120} y={1030} width={90} height={220} rx={6} fill="none" stroke="#9ABEA2" strokeWidth={5} />)}
    {/* # back shelves with folded sweaters in colour stacks */}
    {[0, 1, 2].map((r) => <g key={r}>
      <rect x={600} y={330 + r * 190} width={440} height={16} fill={TAN} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, k) => Array.from({ length: 3 }, (_, h) => <rect key={`${k}-${h}`} x={616 + k * 84} y={300 + r * 190 - h * 30} width={72} height={30} rx={6}
        fill={[CORAL, '#FFFFFF', SAGE2, GOLD, '#6A8AB8', TERRA][(k + h + r) % 6]} stroke={INK} strokeWidth={3} />))}
    </g>)}
    <Picture x={70} y={300} w={170} h={210} art={0} /><Picture x={280} y={340} w={130} h={160} art={1} />
    {/* # tall mirror on the far right */}
    <rect x={930} y={720} width={130} height={560} rx={60} fill="#DDEFF5" stroke={TAN2} strokeWidth={12} />
    <path d="M960 800 L1010 760 M960 900 L1030 840" stroke="#FFFFFF" strokeWidth={8} opacity={0.8} />
    <Pendant id={`${id}-p1`} x={300} y={40} len={200} c={SAGE2} /><Pendant id={`${id}-p2`} x={780} y={40} len={160} c={TERRA2} />
    <WoodFloor y0={1280} />
    {/* # round rug + a little ottoman */}
    <ellipse cx={720} cy={1640} rx={330} ry={70} fill={TERRA} opacity={0.55} /><ellipse cx={720} cy={1640} rx={280} ry={52} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="14 12" opacity={0.6} />
    {/* # the chrome rack with five jackets */}
    <g>
      <rect x={470} y={800} width={12} height={500} fill="#A8B0BC" stroke={INK} strokeWidth={3} /><rect x={1010} y={800} width={12} height={500} fill="#A8B0BC" stroke={INK} strokeWidth={3} />
      <rect x={460} y={796} width={572} height={14} rx={6} fill="#C8D0DC" stroke={INK} strokeWidth={4} />
      <rect x={440} y={1290} width={70} height={14} rx={6} fill="#A8B0BC" stroke={INK} strokeWidth={3} /><rect x={980} y={1290} width={70} height={14} rx={6} fill="#A8B0BC" stroke={INK} strokeWidth={3} />
      {[[560, '#6A8AB8', '#4A6A98'], [660, CORAL, '#C85A44'], [860, SAGE, SAGE2], [950, '#3A4A5A', '#2A3440']].map(([jx, c1, c2]) =>
        <Jacket key={jx as number} x={jx as number} y={960} s={0.62} c={c1 as string} c2={c2 as string} />)}
      {taken < 1 && <g opacity={1 - taken}><Jacket x={760} y={960} s={0.62} /><Tag x={800} y={1020} s={0.42} t="$200" r={8} /></g>}
    </g>
    {back}
    {/* # checkout counter (left), register, bag stand */}
    <g>
      <rect x={30} y={1180} width={400} height={300} fill="#F4E6CF" stroke={INK} strokeWidth={6} />
      <rect x={20} y={1160} width={420} height={30} rx={6} fill={TAN} stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((k) => <rect key={k} x={60 + k * 125} y={1230} width={100} height={200} rx={8} fill="none" stroke="#E2CFB0" strokeWidth={5} />)}
      <rect x={250} y={1060} width={150} height={100} rx={10} fill="#3A4250" stroke={INK} strokeWidth={5} /><rect x={264} y={1074} width={122} height={46} rx={6} fill="#7FE0C4" />
      <path d="M50 1160 V1100 H140 V1160" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={50} y={1090} width={90} height={70} fill={TERRA} stroke={INK} strokeWidth={4} />
    </g>
    <Plant x={450} y={1300} s={0.55} pot={TERRA2} />
    <rect x={0} y={0} width={SW} height={SH} fill="#1A2440" opacity={dim} />
  </g>
)

// # THE CAFÉ where person one works — espresso machine, chalk menu, pastry case, cup tower, window on the street.
// # sky 0..1 = morning → evening outside the window (time passing)
export const Cafe: React.FC<{ id: string; sky?: number }> = ({ id, sky = 0 }) => (
  <g>
    <Grad id={`${id}-w`} top="#F6D7A8" bottom="#FBE8C8" h={1260} />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={`${r}-${k}`} x={600 + k * 80 + (r % 2) * 40} y={160 + r * 44} width={76} height={40} rx={4} fill="#FFFFFF" opacity={0.35} />))}
    {/* # window on the street: the sky outside changes with the hours */}
    <rect x={60} y={200} width={440} height={520} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <Grad id={`${id}-am`} top="#9FD8FF" bottom="#E8F6FF" x={78} y={218} w={404} h={484} />
    <g opacity={sky}><Grad id={`${id}-pm`} top="#3A3A7A" mid="#D87A7A" bottom="#FFB87A" x={78} y={218} w={404} h={484} /></g>
    <circle cx={lerp(160, 420, sky)} cy={lerp(330, 640, sky)} r={40} fill={sky > 0.6 ? '#FF9A5A' : '#FFE08A'} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={90 + k * 100} y={560 - (k % 2) * 80} width={80} height={160 + (k % 2) * 80} fill={sky > 0.6 ? '#5A4A7A' : '#B8C8DC'} />)}
    <path d="M280 200 V720 M60 460 H500" stroke={INK} strokeWidth={6} />
    <text x={280} y={180} textAnchor="middle" fill={TERRA2} style={BB(48, 8)}>CAFÉ</text>
    {/* # chalk menu board */}
    <rect x={580} y={140} width={440} height={330} rx={12} fill="#2E3A36" stroke={TAN2} strokeWidth={14} />
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={620} y={190 + k * 66} width={200 + (k % 2) * 60} height={14} rx={7} fill="#F2EDE4" opacity={0.8} /><circle cx={960} cy={196 + k * 66} r={12} fill="#F2EDE4" opacity={0.8} /></g>)}
    <path d="M640 440 q30 -30 60 0 t60 0" stroke={GOLD} strokeWidth={5} fill="none" />
    <Pendant id={`${id}-p`} x={800} y={20} len={120} c={TERRA2} cone={700} />
    {/* # back counter: espresso machine, grinder, cup tower */}
    <rect x={540} y={760} width={540} height={24} fill={TAN} stroke={INK} strokeWidth={5} />
    <g transform="translate(700 760)">
      <rect x={-130} y={-200} width={260} height={200} rx={16} fill="#C8D0DC" stroke={INK} strokeWidth={6} />
      <rect x={-130} y={-230} width={260} height={40} rx={10} fill="#A8B0BC" stroke={INK} strokeWidth={5} />
      {[-60, 60].map((gx) => <g key={gx}><rect x={gx - 26} y={-110} width={52} height={30} rx={6} fill="#3A4250" /><rect x={gx - 8} y={-80} width={16} height={30} fill="#3A4250" /></g>)}
      <circle cx={0} cy={-160} r={24} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M0 -160 l12 -10" stroke={RED} strokeWidth={4} />
    </g>
    <g transform="translate(940 760)">{Array.from({ length: 4 }, (_, k) => <path key={k} d={`M-40 ${-k * 40} l8 -40 h64 l8 40 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform={`translate(${(k % 2) * 6} 0)`} />)}</g>
    {/* # front counter with pastry case and tip jar (person one stands behind it) */}
    <rect x={0} y={1260} width={SW} height={660} fill="#8A5A3A" />
    <rect x={0} y={1260} width={SW} height={6} fill={INK} />
  </g>
)
// # the café front counter, drawn AFTER the barista so it hides the legs
export const CafeCounter: React.FC<{ id: string; tip?: number }> = ({ id, tip = 0 }) => (
  <g>
    <rect x={-20} y={1240} width={1120} height={360} fill="#C8763A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 112} y={1250} width={18} height={340} fill="#B0642E" />)}
    <rect x={-20} y={1220} width={1120} height={32} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
    {/* # pastry case */}
    <g transform="translate(250 1220)"><rect x={-200} y={-170} width={400} height={170} rx={10} fill="#E4F6FF" opacity={0.85} stroke={INK} strokeWidth={5} />
      {[-130, -40, 50, 140].map((px, i) => <g key={px}><ellipse cx={px} cy={-30} rx={40} ry={22} fill={['#E8B060', '#D88A50', '#F2C080', '#C87040'][i]} stroke={INK} strokeWidth={3} /><path d={`M${px - 30} -36 q30 -20 60 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" /></g>)}
      <path d="M-200 -90 H200" stroke={INK} strokeWidth={3} /></g>
    {/* # tip jar fills with coins */}
    <g transform="translate(880 1220)"><path d="M-50 -130 H50 V-10 Q50 0 40 0 H-40 Q-50 0 -50 -10 Z" fill="#E4F6FF" opacity={0.8} stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.round(tip * 6) }, (_, k) => <ellipse key={k} cx={-24 + (k % 3) * 24} cy={-16 - Math.floor(k / 3) * 16} rx={18} ry={8} fill={GOLD} stroke={INK} strokeWidth={2} />)}
      <rect x={-34} y={-90} width={68} height={30} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><text y={-68} textAnchor="middle" fill={INK} style={BB(22, 2)}>TIPS</text></g>
    <rect x={-20} y={1600} width={1120} height={320} fill="#E2D2BC" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220} 1600 L${k * 220 - 120} 1920`} stroke="#CFBEA6" strokeWidth={4} />)}
  </g>
)

// # THE DESIGN STUDIO where person two works — glass wall on a skyline, drafting desk with blueprints, monitors, plants
export const Studio: React.FC<{ id: string; sky?: number }> = ({ id, sky = 0 }) => (
  <g>
    <Grad id={`${id}-s`} top="#8FD3FF" bottom="#E4F4FF" h={1200} />
    <g opacity={sky}><Grad id={`${id}-e`} top="#4A4A8A" mid="#E89A8A" bottom="#FFD0A0" h={1200} /></g>
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140 - 20} y={520 + (k % 3) * 90} width={120} height={700} fill={sky > 0.5 ? '#6A5A8A' : '#A8C4DC'} />)}
    {Array.from({ length: 8 }, (_, k) => Array.from({ length: 5 }, (_, r) => <rect key={`${k}-${r}`} x={k * 140} y={560 + (k % 3) * 90 + r * 90} width={30} height={40} fill={sky > 0.5 ? '#FFE08A' : '#DCEBF6'} opacity={0.8} />))}
    {/* # mullions of the glass wall */}
    {[0, 270, 540, 810, 1080].map((x) => <rect key={x} x={x - 10} y={0} width={20} height={1240} fill="#3A4250" />)}
    <rect x={0} y={1200} width={SW} height={40} fill="#3A4250" />
    <rect x={0} y={1240} width={SW} height={680} fill="#D8DEE6" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${540 + (k - 4) * 140} 1240 L${540 + (k - 4) * 360} 1920`} stroke="#C4CCD6" strokeWidth={4} />)}
    <path d="M0 1240 H1080" stroke={INK} strokeWidth={6} />
    {/* # model building on a plinth (right) + a tall plant (left) */}
    <g transform="translate(900 1240)"><rect x={-100} y={-180} width={200} height={180} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-70} y={-380} width={70} height={200} fill="#E8EEF6" stroke={INK} strokeWidth={4} /><rect x={10} y={-300} width={60} height={120} fill="#F4F6FA" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((r) => <rect key={r} x={-60} y={-360 + r * 45} width={50} height={20} fill={TEAL} opacity={0.5} />)}</g>
    <Plant x={110} y={1260} s={0.9} pot="#FFFFFF" />
  </g>
)
// # the studio drafting desk with blueprint + monitor, drawn after the architect so it hides the legs
export const StudioDesk: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <path d="M200 1300 L880 1300 L940 1420 L140 1420 Z" fill="#F4F6FA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M300 1310 L700 1310 L730 1400 L270 1400 Z" fill="#2E6AB8" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${330 + k * 80} 1320 V1390`} stroke="#9FC4F0" strokeWidth={3} />)}
    <path d="M320 1350 H700 M360 1330 L420 1390 L520 1330 L620 1390" stroke="#9FC4F0" strokeWidth={3} fill="none" />
    <rect x={170} y={1420} width={20} height={300} fill="#8A94A4" /><rect x={890} y={1420} width={20} height={300} fill="#8A94A4" />
    <g transform="translate(830 1300)"><rect x={-90} y={-170} width={180} height={120} rx={10} fill="#3A4250" stroke={INK} strokeWidth={5} /><rect x={-78} y={-158} width={156} height={96} rx={6} fill="#BFE6F7" />
      <path d="M-60 -80 L-20 -130 L20 -100 L60 -140" stroke={TEAL2} strokeWidth={5} fill="none" /><rect x={-10} y={-50} width={20} height={50} fill="#3A4250" /></g>
    <g transform="translate(210 1300)"><rect x={-26} y={-60} width={52} height={60} rx={8} fill={TERRA} stroke={INK} strokeWidth={4} />{[-12, 0, 12].map((px) => <path key={px} d={`M${px} -60 l${px / 3} -60`} stroke={[RED, GOLD, TEAL][(px + 12) / 12]} strokeWidth={6} strokeLinecap="round" />)}</g>
  </g>
)

// # NIGHT SHOPPING STREET — neon-lit shop fronts, SALE banners, string lights
export const NightMall: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-s`} top="#1E2450" bottom="#5A3A7A" h={1300} />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={rnd(k, 1) * 1080} cy={rnd(k, 2) * 380} r={2 + rnd(k, 3) * 3} fill="#FFFFFF" opacity={0.6} />)}
    {[0, 1, 2].map((k) => { const x = k * 370 - 10, c = [CORAL, TEAL, GOLD][k]
      return <g key={k}>
        <rect x={x} y={460} width={360} height={1060} fill={['#3A3A6A', '#2E4A5A', '#4A3A5A'][k]} stroke={INK} strokeWidth={6} />
        <rect x={x + 30} y={520} width={300} height={80} rx={14} fill="#1A1A2A" stroke={c} strokeWidth={6} />
        <text x={x + 180} y={578} textAnchor="middle" fill={c} style={BB(50, 6)}>{['SHOES', 'TECH', 'STYLE'][k]}</text>
        <rect x={x + 30} y={680} width={300} height={560} fill="#FFE9B8" stroke={INK} strokeWidth={6} />
        <Glow id={`${id}-g${k}`} x={x + 180} y={960} r={240} c="#FFD98A" o={0.45} />
        {k === 0 && [0, 1, 2].map((r) => <Shoe key={r} x={x + 180} y={800 + r * 150} s={0.6} c={['#FFFFFF', CORAL, '#6A8AB8'][r]} />)}
        {k === 1 && <g><rect x={x + 80} y={760} width={200} height={130} rx={10} fill="#3A4250" stroke={INK} strokeWidth={5} /><rect x={x + 92} y={772} width={176} height={100} fill="#9FD4EE" />
          <g transform={`translate(${x + 180} 1080)`}><rect x={-80} y={-50} width={160} height={100} rx={14} fill="#3A4250" stroke={INK} strokeWidth={4} /><circle r={34} fill="#1E2430" stroke="#8A94A4" strokeWidth={6} /><rect x={30} y={-70} width={40} height={22} rx={6} fill="#3A4250" /></g></g>}
        {k === 2 && <g><Jacket x={x + 120} y={860} s={0.5} c={CORAL} c2="#C85A44" /><Jacket x={x + 240} y={860} s={0.5} c={SAGE} c2={SAGE2} /><Jacket x={x + 180} y={1100} s={0.5} c={TAN} c2={TAN2} /></g>}
        <g transform={`translate(${x + 180} 650) rotate(-4)`}><rect x={-80} y={-28} width={160} height={56} rx={8} fill={RED} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BB(42, 4)}>SALE</text></g>
      </g> })}
    {/* # string lights */}
    <path d="M0 430 Q270 500 540 430 T1080 430" stroke="#2A2A3A" strokeWidth={4} fill="none" />
    {Array.from({ length: 16 }, (_, k) => { const t = k / 15, x = t * 1080, y = 430 + Math.sin(t * Math.PI * 2) * -35 + 35 * Math.abs(Math.sin(t * Math.PI * 2)) * 0
      return <circle key={k} cx={x} cy={y + (Math.abs(((t * 2) % 1) - 0.5) < 0.5 ? 30 * Math.sin(((t * 2) % 1) * Math.PI) : 0)} r={11} fill={[GOLD, CORAL, TEAL][k % 3]} /> })}
    <rect x={0} y={1500} width={SW} height={420} fill="#5A5068" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 135} 1500 L${k * 135 - 80} 1920`} stroke="#4A4258" strokeWidth={4} />)}
    <ellipse cx={540} cy={1700} rx={500} ry={90} fill="#FFD98A" opacity={0.12} />
  </g>
)

// # A COSY KITCHEN AT NIGHT — the giant hourglass stands on the table (s13)
export const KitchenNight: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-w`} top="#3E4A78" bottom="#6A6A9A" h={1240} />
    <rect x={640} y={200} width={360} height={420} rx={14} fill="#1E2450" stroke={TAN2} strokeWidth={14} />
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={670 + rnd(k, 4) * 300} cy={230 + rnd(k, 5) * 360} r={3} fill="#FFFFFF" />)}
    <circle cx={900} cy={300} r={46} fill="#FFF2C8" /><path d="M820 200 V620 M640 410 H1000" stroke={TAN2} strokeWidth={10} />
    {/* # wall cabinets + open shelf with jars */}
    <rect x={40} y={160} width={500} height={240} fill="#C8D8E8" stroke={INK} strokeWidth={6} /><path d="M290 160 V400" stroke={INK} strokeWidth={5} />
    {[150, 400].map((hx) => <rect key={hx} x={hx - 30} y={360} width={60} height={12} rx={6} fill={GOLD} />)}
    <rect x={40} y={540} width={500} height={16} fill={TAN} stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={70 + k * 92} y={460} width={66} height={80} rx={10} fill="#E4F6FF" opacity={0.8} stroke={INK} strokeWidth={4} /><rect x={70 + k * 92} y={500} width={66} height={40} fill={[CORAL, GOLD, SAGE, TERRA, '#FFFFFF'][k]} opacity={0.8} /></g>)}
    <Pendant id={`${id}-p`} x={540} y={40} len={480} c={GOLD2} cone={900} />
    {/* # back counter with a stove + kettle */}
    <rect x={0} y={1000} width={SW} height={240} fill="#E8E0D4" stroke={INK} strokeWidth={6} />
    <rect x={0} y={980} width={SW} height={30} fill={TAN} stroke={INK} strokeWidth={5} />
    <g transform="translate(170 980)"><path d="M-50 0 V-60 Q-50 -90 0 -90 Q50 -90 50 -60 V0 Z" fill={CORAL} stroke={INK} strokeWidth={5} /><path d="M50 -50 q30 0 40 -30" stroke={INK} strokeWidth={6} fill="none" /></g>
    <rect x={0} y={1240} width={SW} height={680} fill="#8A7A9A" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 160} 1240 L${k * 160 - 100} 1920`} stroke="#7A6A8A" strokeWidth={4} />)}
  </g>
)
// # the kitchen table (front), drawn after the hourglass base
export const KTable: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect x={160} y={1380} width={760} height={34} rx={10} fill={TAN} stroke={INK} strokeWidth={6} />
    <rect x={200} y={1414} width={680} height={40} fill={TAN2} stroke={INK} strokeWidth={5} />
    <rect x={220} y={1454} width={26} height={300} fill={TAN2} stroke={INK} strokeWidth={4} /><rect x={834} y={1454} width={26} height={300} fill={TAN2} stroke={INK} strokeWidth={4} />
  </g>
)

// # AN OFFICE WITH A BIG WINDOW — sky 0 day → 1 night (moon, lit towers)
export const Office: React.FC<{ id: string; sky?: number }> = ({ id, sky = 0 }) => (
  <g>
    <Grad id={`${id}-w`} top="#E4ECF4" bottom="#F4F6FA" h={1260} />
    <rect x={120} y={160} width={840} height={620} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <Grad id={`${id}-d`} top="#8FD3FF" bottom="#E4F4FF" x={138} y={178} w={804} h={584} />
    <g opacity={sky}><Grad id={`${id}-n`} top="#141A3A" bottom="#3A3A6A" x={138} y={178} w={804} h={584} /></g>
    <circle cx={lerp(300, 300, sky)} cy={lerp(300, 820, sky)} r={56} fill="#FFE08A" />
    <circle cx={800} cy={lerp(820, 300, sky)} r={44} fill="#FFF2C8" />
    {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={150 + k * 115} y={460 + (k % 3) * 70} width={100} height={320} fill={sky > 0.5 ? '#2E3460' : '#A8C4DC'} />
      {Array.from({ length: 4 }, (_, r) => <rect key={r} x={165 + k * 115} y={490 + (k % 3) * 70 + r * 60} width={24} height={30} fill={sky > 0.5 && (k + r) % 2 ? '#FFE08A' : '#DCEBF6'} />)}</g>)}
    <rect x={120} y={150} width={840} height={0} />
    <path d="M540 160 V780 M120 470 H960" stroke="#FFFFFF" strokeWidth={10} />
    <Clock x={980} y={120} r={60} h={lerp(9, 21, sky)} />
    <rect x={0} y={1260} width={SW} height={660} fill="#B8C4D4" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${540 + (k - 4) * 150} 1260 L${540 + (k - 4) * 380} 1920`} stroke="#A8B4C4" strokeWidth={4} />)}
    <path d="M0 1260 H1080" stroke={INK} strokeWidth={6} />
    <rect x={0} y={0} width={SW} height={SH} fill="#141A3A" opacity={sky * 0.25} />
  </g>
)

// # A PACKED COMMUTER TRAIN — poles, hand straps, seats, windows streaking city lights (x offset `run`)
export const Train: React.FC<{ id: string; run: number }> = ({ id, run }) => (
  <g>
    <Grad id={`${id}-w`} top="#C8D4E0" bottom="#E4EAF0" h={1300} />
    {/* # windows with passing lights */}
    {[0, 1, 2].map((k) => <g key={k}>
      <rect x={60 + k * 340} y={360} width={280} height={380} rx={40} fill="#1E2A4A" stroke={INK} strokeWidth={7} />
      <clipPath id={`${id}-c${k}`}><rect x={60 + k * 340} y={360} width={280} height={380} rx={40} /></clipPath>
      <g clipPath={`url(#${id}-c${k})`}>{Array.from({ length: 10 }, (_, i) => { const x = ((i * 190 - run * 1400) % 1900 + 1900) % 1900 - 400
        return <g key={i}><rect x={x} y={460 + (i % 3) * 50} width={120 + (i % 2) * 80} height={14} rx={7} fill={['#FFE08A', '#FF9A8A', '#9FD4EE'][i % 3]} opacity={0.8} />
          <rect x={x + 60} y={560 + (i % 2) * 60} width={60} height={160} fill="#2E3A5A" /></g> })}</g>
    </g>)}
    <rect x={0} y={300} width={SW} height={20} fill="#8A94A4" />
    {/* # ad strip */}
    <rect x={60} y={200} width={960} height={90} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((k) => <rect key={k} x={80 + k * 320} y={214} width={290} height={62} rx={8} fill={[CORAL, TEAL, GOLD][k]} opacity={0.8} />)}
    {/* # overhead bar */}
    <rect x={0} y={120} width={SW} height={18} rx={9} fill="#C8D0DC" stroke={INK} strokeWidth={4} />
    {/* # seats along the bottom wall + floor */}
    <rect x={0} y={1080} width={SW} height={200} fill="#2E6AB8" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 180 + 180} 1080 V1280`} stroke="#1E4A8A" strokeWidth={6} />)}
    <rect x={0} y={1280} width={SW} height={640} fill="#9AA4B4" />
    <path d="M0 1280 H1080" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 97) % 1080} cy={1320 + ((k * 53) % 560)} r={6} fill="#8A94A4" />)}
  </g>
)

// # GREY CUBICLE FARM — partitions, ringing phone, a flickering tube light (light = 0..1, cue-driven)
export const Cubicles: React.FC<{ id: string; light?: number }> = ({ id, light = 1 }) => (
  <g>
    <Grad id={`${id}-w`} top="#C4C8CC" bottom="#DADCDE" h={1260} />
    {[0, 1, 2].map((k) => <g key={k}><rect x={80 + k * 330} y={80} width={260} height={30} rx={8} fill="#F4F6FA" stroke={INK} strokeWidth={4} opacity={k === 1 ? light : 1} /><rect x={80 + k * 330} y={110} width={260} height={8} fill="#E4E8EC" /></g>)}
    {/* # back row of cubicles with heads of co-workers */}
    {[0, 1, 2, 3].map((k) => <g key={k}>
      <circle cx={140 + k * 270} cy={760} r={34} fill={['#C8906A', '#8A5A3A', '#E8B48E', '#6A4A3A'][k]} stroke={INK} strokeWidth={4} />
      <rect x={20 + k * 270} y={780} width={250} height={240} fill="#8A929E" stroke={INK} strokeWidth={6} />
      <rect x={34 + k * 270} y={794} width={222} height={212} fill="#9AA2AE" />
    </g>)}
    <rect x={0} y={420} width={SW} height={8} fill="#B4B8BC" />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={60 + k * 210} y={300} width={150} height={100} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} opacity={0.6} />)}
    <rect x={0} y={1260} width={SW} height={660} fill="#8C9098" />
    {Array.from({ length: 12 }, (_, r) => <path key={r} d={`M0 ${1260 + r * r * 5} H1080`} stroke="#7C8088" strokeWidth={3} />)}
    <path d="M0 1260 H1080" stroke={INK} strokeWidth={6} />
    <rect x={0} y={0} width={SW} height={SH} fill="#1A1E26" opacity={(1 - light) * 0.25} />
  </g>
)

// # A WARM LIVING ROOM — sofa, TV on a console, lamp, door on the right, rug; night 0..1
export const Living: React.FC<{ id: string; night?: number; tv?: number }> = ({ id, night = 0, tv = 0 }) => (
  <g>
    <Grad id={`${id}-w`} top="#F6C8A8" bottom="#FBE2CC" h={1260} />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 0 V1260`} stroke="#FFFFFF" strokeWidth={14} opacity={0.18} />)}
    <rect x={60} y={220} width={330} height={380} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <Grad id={`${id}-sky`} top={night > 0.5 ? '#1E2450' : '#9FD8FF'} bottom={night > 0.5 ? '#4A3A7A' : '#E8F6FF'} x={78} y={238} w={294} h={344} />
    <path d="M225 220 V600 M60 410 H390" stroke={INK} strokeWidth={6} />
    {night > 0.5 && <circle cx={300} cy={310} r={30} fill="#FFF2C8" />}
    <Picture x={470} y={240} w={140} h={170} art={1} /><Picture x={640} y={280} w={110} h={130} art={2} />
    {/* # floor lamp */}
    <g transform="translate(980 1300)"><rect x={-6} y={-620} width={12} height={620} fill="#3A4250" /><path d="M-70 -620 H70 L44 -720 H-44 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
      <Glow id={`${id}-lamp`} x={0} y={-640} r={300} c="#FFE08A" o={0.35 + 0.3 * night} /></g>
    <rect x={0} y={1260} width={SW} height={660} fill="#C88A5A" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${540 + (k - 5) * 120} 1260 L${540 + (k - 5) * 320} 1920`} stroke="#B07A4A" strokeWidth={4} />)}
    <path d="M0 1260 H1080" stroke={INK} strokeWidth={6} />
    <ellipse cx={540} cy={1640} rx={440} ry={90} fill={TEAL} opacity={0.5} />
    <rect x={0} y={0} width={SW} height={SH} fill="#1A1440" opacity={night * 0.2} />
    {tv > 0 && <Glow id={`${id}-tvg`} x={540} y={760} r={420} c="#9FD4EE" o={0.25 * tv} />}
  </g>
)

// # INSIDE A WARDROBE — rail of shirts, shelves, the shoe box on the floor shelf
export const Closet: React.FC<{ id: string; open: number }> = ({ id, open }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill="#E8D6BC" />
    <rect x={120} y={160} width={840} height={1440} fill="#5A4A3A" stroke={INK} strokeWidth={8} />
    <rect x={150} y={190} width={780} height={1380} fill="#F4E6CF" />
    <Glow id={`${id}-in`} x={540} y={400} r={500} c="#FFE9B8" o={0.5} />
    <rect x={170} y={330} width={740} height={14} rx={7} fill="#A8B0BC" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 7 }, (_, k) => <g key={k} transform={`translate(${230 + k * 100} 340)`}>
      <path d="M0 -6 q0 -16 12 -16" stroke="#8A94A4" strokeWidth={4} fill="none" />
      <path d="M-40 10 L0 -6 L40 10 L46 280 H-46 Z" fill={[CORAL, '#FFFFFF', '#6A8AB8', SAGE, GOLD, LILAC, TERRA][k]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-12 -2 L0 30 L12 -2" fill="none" stroke={INK} strokeWidth={3} /></g>)}
    {[880, 1180].map((y) => <rect key={y} x={150} y={y} width={780} height={22} fill={TAN} stroke={INK} strokeWidth={5} />)}
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={190 + k * 180} y={790} width={150} height={90} rx={6} fill={['#FFFFFF', '#D8E8F0', '#F2D8C8', '#E0E8D0'][k]} stroke={INK} strokeWidth={4} /></g>)}
    {/* # doors swing open (they shrink toward the hinges) */}
    <rect x={120} y={160} width={420 * (1 - open)} height={1440} fill="#7A5A3A" stroke={INK} strokeWidth={8} />
    <rect x={960 - 420 * (1 - open)} y={160} width={420 * (1 - open)} height={1440} fill="#7A5A3A" stroke={INK} strokeWidth={8} />
    {open < 0.9 && <g><circle cx={120 + 420 * (1 - open) - 30} cy={880} r={12} fill={GOLD} /><circle cx={960 - 420 * (1 - open) + 30} cy={880} r={12} fill={GOLD} /></g>}
  </g>
)

// # A CRAMPED STORAGE ROOM — shelves of dusty boxes, a bare bulb, things you forgot you bought
export const Storage: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-w`} top="#B8A890" bottom="#D8C8B0" h={1300} />
    <Pendant id={`${id}-b`} x={540} y={0} len={140} c="#6A5A4A" cone={1100} />
    {[560, 900, 1240].map((y) => <rect key={y} x={40} y={y} width={1000} height={20} fill="#8A6A4A" stroke={INK} strokeWidth={5} />)}
    <rect x={40} y={300} width={20} height={1000} fill="#8A6A4A" /><rect x={1020} y={300} width={20} height={1000} fill="#8A6A4A" />
    {[[140, 560, 180, 140], [360, 560, 150, 110], [560, 560, 210, 160], [820, 560, 170, 120], [180, 900, 220, 170], [440, 900, 160, 120], [700, 900, 240, 180], [920, 900, 120, 90]].map(([x, y, w, h], i) =>
      <Box key={i} x={x} y={y} w={w} h={h} dust={1} />)}
    <g transform="translate(200 1240)"><Shoe x={0} y={0} s={0.6} c={CORAL} /></g>
    <g transform="translate(780 1240)"><rect x={-70} y={-140} width={140} height={140} rx={16} fill="#5A6A7A" stroke={INK} strokeWidth={5} /><circle cy={-70} r={40} fill="#3A4250" /></g>
    <rect x={0} y={1300} width={SW} height={620} fill="#9A8A72" />
    <path d="M0 1300 H1080" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${rnd(k, 7) * 1080} ${320 + rnd(k, 8) * 900} l40 30 M${rnd(k, 7) * 1080 + 20} ${320 + rnd(k, 8) * 900} l-10 40`} stroke="#E8E0D0" strokeWidth={2} opacity={0.6} />)}
  </g>
)
