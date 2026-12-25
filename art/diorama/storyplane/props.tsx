// ============================================================
// STORY SHORT (plane tickets, owner script 2026-12-05) — the video's own sets + props.
// Palette: bright sky blue + sunrise peach + cabin cream, coral/turquoise livery, price groups green→red.
// Every set is layered (far / mid / near) and dense with life: passengers, signs, lights, plants, details.
// Utilities (Grad, Glow, BB, IN, rnd, Phone, Thumb) come from the hotel props; every scene drawing here is new.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd, Phone, Thumb } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd, Phone, Thumb }

export const SW = 1080, SH = 1920
export const INK = '#2A1A22'
export const SKY = '#8FD3FF', SKY2 = '#CFEBFF', PEACH = '#FFC79A', SUN = '#FFD45A', CORAL = '#FF7A5C', TURQ = '#22C8C0', MINT = '#7FE0C4'
export const CREAM = '#FFF4E2', RED = '#E8443A', GREEN = '#3EBE6A', GOLD = '#F2B544', NAVYSOFT = '#3A4A78', LILAC = '#B8A0E8'
// # the price groups, cheapest → dearest (green, teal, yellow, orange, red)
export const GROUPS: { c: string; d: string; p: number }[] = [
  { c: '#5CCB6E', d: '#3A9A4E', p: 190 }, { c: '#2EC4C0', d: '#1E8E8A', p: 220 }, { c: '#F7C531', d: '#C89A12', p: 260 },
  { c: '#FF9A3C', d: '#D06E1A', p: 310 }, { c: '#E8443A', d: '#B02A22', p: 380 },
]
export const AIRLINE = 'SKYLARK'

// ---------------------------------------------------------------- sky
// # a bright morning sky with a low sun and layered puffy clouds
export const DaySky: React.FC<{ id: string; h?: number; sun?: [number, number]; tone?: 'day' | 'sunrise' | 'dusk' }> = ({ id, h = SH, sun = [820, 420], tone = 'day' }) => {
  const g = tone === 'sunrise' ? ['#7EC8F2', '#FFD0A8', '#FFE8C4'] : tone === 'dusk' ? ['#5A6AB8', '#E88A9A', '#FFC79A'] : ['#6EC2F4', '#A8DCFA', '#E4F4FF']
  return <g>
    <Grad id={id} top={g[0]} mid={g[1]} bottom={g[2]} h={h} />
    <Glow id={`${id}-sun`} x={sun[0]} y={sun[1]} r={420} c="#FFF4C8" o={0.8} />
    <circle cx={sun[0]} cy={sun[1]} r={78} fill="#FFF6D0" /><circle cx={sun[0]} cy={sun[1]} r={60} fill="#FFFBEA" />
  </g>
}
// # one puffy cartoon cloud: outlined, flat white with a cool shadow tone underneath
export const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number; tint?: string }> = ({ x, y, s = 1, o = 1, tint = '#D8ECFA' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-170 30 Q-190 -20 -130 -30 Q-120 -90 -50 -80 Q-20 -130 50 -100 Q110 -120 130 -50 Q190 -50 180 20 Q180 40 150 40 L-150 40 Q-172 40 -170 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-160 30 Q-60 10 40 26 Q120 14 170 24 L170 38 L-160 38 Z" fill={tint} />
  </g>
)
export const CloudSea: React.FC<{ y: number; o?: number; seed?: number }> = ({ y, o = 1, seed = 1 }) => (
  <g opacity={o}>{Array.from({ length: 9 }, (_, k) => <Cloud key={k} x={(k * 167 + seed * 53) % 1300 - 110} y={y + (k % 3) * 70} s={0.9 + rnd(k, seed) * 0.8} />)}
    <rect x={0} y={y + 150} width={SW} height={SH - y} fill="#FFFFFF" /></g>
)

// ---------------------------------------------------------------- the jet (side view)
// # a chunky outlined airliner, nose right; coral/turquoise livery, windows with tiny passenger heads
export const Jet: React.FC<{ x: number; y: number; s?: number; r?: number; faces?: boolean; dir?: 1 | -1 }> = ({ x, y, s = 1, r = 0, faces = true, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * dir} ${s})`}>
    {/* # far wing + engine */}
    <path d="M-40 10 L-180 -120 L-120 -120 L60 0 Z" fill="#C8D8E8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* # tail fin with the airline bird */}
    <path d="M-380 -10 L-460 -210 L-390 -210 L-300 -20 Z" fill={CORAL} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-420 -150 Q-396 -176 -372 -150 Q-396 -160 -420 -150 Z" fill="#FFFFFF" />
    <path d="M-360 10 L-470 -40 L-430 -40 L-320 0 Z" fill="#E8EEF4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* # fuselage */}
    <path d="M-420 -30 Q-420 -70 -360 -70 L300 -70 Q420 -66 460 -10 Q470 10 440 30 Q380 60 300 62 L-340 62 Q-420 60 -420 -30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-410 20 L440 20 Q400 56 300 60 L-340 60 Q-400 58 -410 20 Z" fill={TURQ} />
    <path d="M-410 28 L440 28" stroke={CORAL} strokeWidth={8} />
    <path d="M330 -40 Q392 -40 420 -14 L340 -14 Z" fill="#2A3A5A" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 13 }, (_, k) => <g key={k}><rect x={-300 + k * 46} y={-40} width={24} height={30} rx={11} fill="#BFE6FF" stroke={INK} strokeWidth={3} />
      {faces && k % 3 !== 1 && <circle cx={-288 + k * 46} cy={-20} r={8} fill={['#E8B48E', '#8A5A3A', '#F0C8A4', '#C8906A'][k % 4]} />}</g>)}
    <rect x={-338} y={-52} width={30} height={74} rx={8} fill="none" stroke={INK} strokeWidth={3} />
    <text x={-60} y={-46} textAnchor="middle" fill={CORAL} style={BB(30, 4)}>{AIRLINE}</text>
    {/* # near wing + engine */}
    <path d="M-20 30 L-170 190 L-100 190 L90 40 Z" fill="#E8EEF4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-60} y={96} width={120} height={56} rx={26} fill="#D8E2EC" stroke={INK} strokeWidth={6} /><ellipse cx={58} cy={124} rx={10} ry={24} fill="#5A6A7A" stroke={INK} strokeWidth={4} />
  </g>
)

// ---------------------------------------------------------------- inside the cabin
// # looking down the aisle (vanishing point vx,vy): ceiling, lit bins, windows with sky, seat rows receding, heads in seats
export const CabinAisle: React.FC<{ id: string; vy?: number; heads?: number; tags?: number; tagFor?: (row: number, side: number) => number; lights?: number }> = ({ id, vy = 760, heads = 1, tags = 0, tagFor, lights = 1 }) => {
  const vx = 540
  const rows = Array.from({ length: 9 }, (_, k) => 8 - k) // # far first
  const sc = (k: number) => 1 / (1 + k * 0.42)
  return <g>
    <Grad id={`${id}-wall`} top="#F2EEE6" bottom="#E4DDD0" />
    {/* # ceiling with a soft lit strip down the middle */}
    <path d={`M0 0 L${SW} 0 L${vx + 110} ${vy - 160} L${vx - 110} ${vy - 160} Z`} fill="#F8F4EC" />
    <path d={`M${vx - 120} 0 L${vx + 120} 0 L${vx + 14} ${vy - 160} L${vx - 14} ${vy - 160} Z`} fill="#FFFBEA" opacity={0.9 * lights} />
    {/* # overhead bins both sides */}
    <path d={`M0 120 L${vx - 110} ${vy - 160} L${vx - 110} ${vy - 90} L0 520 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d={`M${SW} 120 L${vx + 110} ${vy - 160} L${vx + 110} ${vy - 90} L${SW} 520 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {[0.2, 0.42, 0.62, 0.78, 0.9].map((t, k) => <g key={k}><path d={`M${t * (vx - 110)} ${120 + t * (vy - 280)} L${t * (vx - 110)} ${520 + t * (vy - 610)}`} stroke={INK} strokeWidth={3} opacity={0.5} />
      <path d={`M${SW - t * (vx - 110)} ${120 + t * (vy - 280)} L${SW - t * (vx - 110)} ${520 + t * (vy - 610)}`} stroke={INK} strokeWidth={3} opacity={0.5} /></g>)}
    {/* # reading-light strip under bins */}
    <path d={`M0 540 L${vx - 110} ${vy - 84}`} stroke={SUN} strokeWidth={8} opacity={0.7 * lights} /><path d={`M${SW} 540 L${vx + 110} ${vy - 84}`} stroke={SUN} strokeWidth={8} opacity={0.7 * lights} />
    {/* # side walls with windows of bright sky */}
    <path d={`M0 560 L${vx - 110} ${vy - 80} L${vx - 110} ${vy + 140} L0 1500 Z`} fill="#EAE4D8" />
    <path d={`M${SW} 560 L${vx + 110} ${vy - 80} L${vx + 110} ${vy + 140} L${SW} 1500 Z`} fill="#EAE4D8" />
    {[0.06, 0.3, 0.5, 0.66, 0.79].map((t, k) => { const xl = t * (vx - 110), yl = 600 + t * (vy - 660), s = 1 - t * 0.85
      return <g key={k}><rect x={xl + 10 * s} y={yl} width={70 * s} height={110 * s} rx={30 * s} fill={SKY} stroke={INK} strokeWidth={4 * s + 1} /><rect x={xl + 16 * s} y={yl + 6 * s} width={24 * s} height={50 * s} rx={10 * s} fill="#FFFFFF" opacity={0.6} />
        <rect x={SW - xl - 80 * s} y={yl} width={70 * s} height={110 * s} rx={30 * s} fill={SKY} stroke={INK} strokeWidth={4 * s + 1} /><rect x={SW - xl - 74 * s} y={yl + 6 * s} width={24 * s} height={50 * s} rx={10 * s} fill="#FFFFFF" opacity={0.6} /></g> })}
    {/* # aisle carpet */}
    <path d={`M${vx - 150} ${SH} L${vx + 150} ${SH} L${vx + 20} ${vy + 130} L${vx - 20} ${vy + 130} Z`} fill="#4A5A8A" />
    <path d={`M${vx - 60} ${SH} L${vx + 60} ${SH} L${vx + 8} ${vy + 130} L${vx - 8} ${vy + 130} Z`} fill="#5A6A9A" />
    {/* # seat rows: three seats each side, far → near */}
    {rows.map((k) => { const s = sc(k), y = vy + 120 + (1 - s) * -60 + s * 520, spread = s * 470
      return <g key={k}>{[-1, 1].map((side) => <g key={side}>{[0, 1, 2].map((j) => {
        const cx = vx + side * (spread * 0.32 + j * spread * 0.3) , w = spread * 0.27, h = s * 330, gi = tagFor ? tagFor(k, side) : 0, g = GROUPS[gi]
        const head = heads && ((k * 3 + j + (side > 0 ? 1 : 0)) % 4 !== 0)
        return <g key={j}>
          {head && <g><circle cx={cx} cy={y - h * 0.86} r={w * 0.26} fill={['#E8B48E', '#8A5A3A', '#F0C8A4', '#C8906A', '#A06A44'][(k + j) % 5]} stroke={INK} strokeWidth={Math.max(1.5, 4 * s)} />
            <path d={`M${cx - w * 0.27} ${y - h * 0.9} Q${cx} ${y - h * 1.12} ${cx + w * 0.27} ${y - h * 0.9}`} fill={['#2A1A12', '#6A3A1E', '#C8862A', '#1A1210', '#8A8A8A'][(k * 2 + j) % 5]} /></g>}
          <rect x={cx - w / 2} y={y - h * 0.8} width={w} height={h * 0.8} rx={w * 0.3} fill="#3E6AB8" stroke={INK} strokeWidth={Math.max(1.5, 5 * s)} />
          <rect x={cx - w / 2 + w * 0.12} y={y - h * 0.78} width={w * 0.76} height={h * 0.16} rx={w * 0.12} fill="#FFFFFF" />
          <rect x={cx - w * 0.28} y={y - h * 0.5} width={w * 0.56} height={h * 0.2} rx={w * 0.06} fill="#1E2A44" stroke={INK} strokeWidth={Math.max(1, 3 * s)} />
          <rect x={cx - w * 0.24} y={y - h * 0.47} width={w * 0.48} height={h * 0.14} rx={w * 0.04} fill={['#7EC8F2', '#FFC79A', '#7FE0C4'][(k + j) % 3]} opacity={0.9} />
          {tags > 0 && <g opacity={tags} transform={`translate(${cx} ${y - h * 1.05}) scale(${s})`}>
            <path d="M-46 -30 L34 -30 L58 0 L34 30 L-46 30 Z" fill={g.c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cx={38} cy={0} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
            <text x={-8} y={13} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>${g.p}</text></g>}
        </g> })}</g>)}</g> })}
  </g>
}
// # row 14 seen from the aisle-front: wall + windows, overhead bins (one open with bags), service panel lights, three seats
// # (window = you, middle = Leo, aisle = empty with a neck pillow), the aisle with a drinks cart + crew, rows behind with heads.
// # Draw the cast AFTER this and <SeatFront> after the cast. seat x: 300 / 640 / 950, seat top y 860.
export const SEATX = [300, 640, 950]
export const SeatPair: React.FC<{ id: string; y?: number; sky?: 'day' | 'sunrise'; cart?: boolean; crew?: React.ReactNode }> = ({ id, sky = 'day', cart = true, crew }) => (
  <g>
    <Grad id={`${id}-w`} top="#F6F2EA" bottom="#E6DED0" />
    {/* # curved ceiling + bins band */}
    <path d="M0 0 H1080 V140 Q540 200 0 140 Z" fill="#FFFFFF" />
    <path d="M0 140 Q540 200 1080 140 V430 Q540 470 0 430 Z" fill="#FBF8F2" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <g key={k}><path d={`M${k * 280 + 14} ${160 + Math.abs(k - 1.5) * -8} V${420}`} stroke={INK} strokeWidth={4} opacity={0.5} />
      <rect x={k * 280 + 110} y={380} width={70} height={18} rx={9} fill="#C8C0B2" stroke={INK} strokeWidth={3} /></g>)}
    {/* # the open bin (top right) with a suitcase + backpack inside, its lid swung up */}
    <path d="M790 150 Q930 166 1080 150 V330 L790 330 Z" fill="#5A5468" stroke={INK} strokeWidth={5} />
    <rect x={810} y={200} width={150} height={120} rx={14} fill={CORAL} stroke={INK} strokeWidth={5} /><rect x={970} y={220} width={100} height={100} rx={30} fill="#5A9A6A" stroke={INK} strokeWidth={5} />
    <path d="M790 150 L840 60 Q960 40 1080 60 L1080 150" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {/* # passenger service strip: reading lights, air nozzles, seatbelt sign */}
    <rect x={0} y={440} width={1080} height={70} fill="#ECE6DA" stroke={INK} strokeWidth={5} />
    {SEATX.map((sx, k) => <g key={k}><circle cx={sx - 40} cy={475} r={18} fill={k === 1 ? '#FFF2B8' : '#F6F2EA'} stroke={INK} strokeWidth={4} /><circle cx={sx + 10} cy={475} r={12} fill="#C8C0B2" stroke={INK} strokeWidth={3} />
      {k === 1 && <Glow id={`${id}-rl`} x={sx - 40} y={520} r={160} c="#FFF0B0" o={0.5} />}</g>)}
    <rect x={500} y={452} width={70} height={44} rx={8} fill="#2A2430" stroke={INK} strokeWidth={4} /><path d="M518 486 Q535 462 552 486" stroke={SUN} strokeWidth={5} fill="none" />
    {/* # side wall with two windows behind the window seat */}
    {[90, 330].map((wx, k) => <g key={k}>
      <rect x={wx - 80} y={560} width={160} height={250} rx={76} fill="#DCD4C6" stroke={INK} strokeWidth={6} />
      <rect x={wx - 60} y={580} width={120} height={210} rx={58} fill={sky === 'sunrise' ? '#FFD0A8' : SKY} stroke={INK} strokeWidth={5} />
      <Cloud x={wx} y={740} s={0.26} /><Cloud x={wx + 30} y={660} s={0.15} />
      <rect x={wx - 60} y={580} width={120} height={50} rx={24} fill="#EDE6D8" stroke={INK} strokeWidth={4} /></g>)}
    {/* # the aisle: rows behind receding, heads, the drinks cart + crew */}
    <path d="M1000 520 L1080 520 L1080 1920 L860 1920 Z" fill="#4A5A8A" opacity={0.25} />
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${1010 - k * 18} ${600 + k * 20}) scale(${0.5 - k * 0.1})`}><rect x={-80} y={0} width={160} height={260} rx={40} fill="#3E6AB8" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-10} r={40} fill={['#E8B48E', '#8A5A3A', '#F0C8A4'][k]} stroke={INK} strokeWidth={5} /></g>)}
    {cart && <g transform="translate(1040 1240)"><rect x={-100} y={-300} width={200} height={300} rx={14} fill="#D8DEE8" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((k) => <rect key={k} x={-86} y={-284 + k * 96} width={172} height={80} rx={8} fill="#C8D0DC" stroke={INK} strokeWidth={3} />)}
      <rect x={-80} y={-350} width={40} height={50} rx={6} fill={CORAL} stroke={INK} strokeWidth={4} /><rect x={-30} y={-340} width={30} height={40} rx={6} fill={TURQ} stroke={INK} strokeWidth={4} /><rect x={10} y={-356} width={44} height={56} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>}
    {crew}
    {/* # the three seats of row 14 */}
    {SEATX.map((sx, k) => <g key={k}>
      <rect x={sx - 150} y={860} width={300} height={700} rx={70} fill="#3E6AB8" stroke={INK} strokeWidth={7} />
      <rect x={sx - 118} y={884} width={236} height={110} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <path d={`M${sx - 130} 1030 H${sx + 130}`} stroke="#2E5498" strokeWidth={6} />
      {[0, 1, 2, 3].map((j) => <path key={j} d={`M${sx - 100 + j * 66} 1060 V1500`} stroke="#3460A8" strokeWidth={4} />)}
    </g>)}
    {/* # neck pillow + folded blanket on the empty aisle seat */}
    <rect x={900} y={1080} width={100} height={130} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform="rotate(-6 950 1145)" /><rect x={912} y={1094} width={76} height={50} fill={TURQ} transform="rotate(-6 950 1145)" />
    <rect x={870} y={1250} width={160} height={70} rx={20} fill={LILAC} stroke={INK} strokeWidth={5} />
    <text x={470} y={840} textAnchor="middle" fill="#9A8E7A" style={BB(40, 6)}>14A · 14B · 14C</text>
  </g>
)
// # the row in front: seat backs with passengers' heads, trays down with a cup + pretzels (drawn AFTER the cast)
export const SeatFront: React.FC<{ y?: number; cups?: boolean }> = ({ y = 1450, cups = true }) => (
  <g>
    {SEATX.map((sx, k) => <g key={k}>
      <rect x={sx - 160} y={y} width={320} height={SH - y + 40} rx={70} fill="#36609E" stroke={INK} strokeWidth={7} />
      <rect x={sx - 126} y={y + 26} width={252} height={110} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={sx - 90} y={y + 170} width={180} height={110} rx={10} fill="#1E2A44" stroke={INK} strokeWidth={4} /><rect x={sx - 80} y={y + 180} width={160} height={90} rx={6} fill={['#7EC8F2', '#FFC79A', '#7FE0C4'][k]} />
      <path d={`M${sx - 70} ${y + 250} L${sx - 20} ${y + 210} L${sx + 20} ${y + 230} L${sx + 70} ${y + 196}`} stroke="#FFFFFF" strokeWidth={5} fill="none" />
    </g>)}
    {cups && <g><rect x={230} y={y - 66} width={50} height={60} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={234} y={y - 58} width={42} height={18} fill="#C8783A" />
      <rect x={600} y={y - 60} width={110} height={52} rx={10} fill={CORAL} stroke={INK} strokeWidth={4} /><text x={655} y={y - 24} textAnchor="middle" fill="#FFFFFF" style={BB(28)}>PRETZELS</text></g>}
  </g>
)

// ---------------------------------------------------------------- tickets + receipts
export const Receipt: React.FC<{ x: number; y: number; s?: number; r?: number; name: string; price: string; c?: string; stamp?: string; o?: number }> = ({ x, y, s = 1, r = 0, name, price, c = GREEN, stamp, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-170 -250 L170 -250 L170 230 L150 250 L130 230 L110 250 L90 230 L70 250 L50 230 L30 250 L10 230 L-10 250 L-30 230 L-50 250 L-70 230 L-90 250 L-110 230 L-130 250 L-150 230 L-170 250 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-170} y={-250} width={340} height={80} fill={CORAL} stroke={INK} strokeWidth={6} />
    <text x={0} y={-196} textAnchor="middle" fill="#FFFFFF" style={BB(48, 4)}>{AIRLINE}</text>
    <text x={-140} y={-120} fill="#7A6E62" style={IN(24, 700)}>PASSENGER</text><text x={-140} y={-84} fill={INK} style={IN(34, 800)}>{name}</text>
    <text x={-140} y={-30} fill="#7A6E62" style={IN(24, 700)}>SEAT</text><text x={-140} y={6} fill={INK} style={IN(34, 800)}>ECONOMY</text>
    {[40, 74, 108].map((ly, k) => <rect key={k} x={-140} y={ly} width={[200, 240, 160][k]} height={12} rx={6} fill="#E4DCD0" />)}
    <text x={0} y={206} textAnchor="middle" fill={c} style={BB(110)}>{price}</text>
    {stamp && <g transform="translate(70 60) rotate(-14)"><rect x={-110} y={-44} width={220} height={88} rx={14} fill="none" stroke={c} strokeWidth={8} /><text y={22} textAnchor="middle" fill={c} style={BB(60, 4)}>{stamp}</text></g>}
  </g>
)
export const PriceTag: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; c?: string; ink?: string; o?: number }> = ({ x, y, s = 1, r = 0, text, c = '#FFFFFF', ink = INK, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-130 -70 L90 -70 L150 0 L90 70 L-130 70 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={98} cy={0} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={-20} y={28} textAnchor="middle" fill={ink} style={BB(96)}>{text}</text>
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={38} ry={38} fill={SUN} stroke={INK} strokeWidth={5} /><ellipse rx={26} ry={26} fill="none" stroke="#C89A12" strokeWidth={4} /><text y={15} textAnchor="middle" fill="#8A6A10" style={BB(44)}>$</text></g>
)
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-90} y={-46} width={180} height={92} rx={10} fill="#8ED08A" stroke={INK} strokeWidth={5} /><circle r={26} fill="#B8E6B0" stroke="#4E9A4A" strokeWidth={4} /><text y={12} textAnchor="middle" fill="#2E7A2E" style={BB(38)}>$</text></g>
)

// ---------------------------------------------------------------- your flat (flashback, evening-warm)
export const Flat: React.FC<{ id: string; floor?: number; calendar?: boolean; night?: boolean }> = ({ id, floor = 1520, calendar = true, night = false }) => (
  <g>
    <Grad id={`${id}-wall`} top={night ? '#5A4E7A' : '#FFE2C4'} bottom={night ? '#7A6A94' : '#FFD2A8'} h={floor} />
    {/* # wallpaper dots */}
    {Array.from({ length: 70 }, (_, k) => <circle key={k} cx={(k % 10) * 112 + ((Math.floor(k / 10) % 2) * 56) + 20} cy={Math.floor(k / 10) * 150 + 90} r={6} fill="#FFFFFF" opacity={night ? 0.12 : 0.35} />)}
    {/* # big window with the city */}
    <rect x={560} y={300} width={440} height={560} rx={16} fill={night ? '#2A2A5A' : '#9AD6F6'} stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={580 + k * 70} y={600 - ((k * 53) % 160)} width={60} height={260 + ((k * 53) % 160)} fill={night ? '#3E3E72' : '#C8E6F8'} stroke={INK} strokeWidth={3} />)}
    {[0, 1, 2, 3, 4, 5].map((k) => [0, 1, 2, 3].map((j) => <rect key={`${k}${j}`} x={592 + k * 70} y={640 - ((k * 53) % 160) + j * 50} width={14} height={18} fill={night ? '#FFE08A' : '#FFFFFF'} opacity={(k + j) % 3 === 0 ? 0.2 : 0.8} />))}
    <path d="M780 300 V860 M560 580 H1000" stroke={INK} strokeWidth={7} />
    <rect x={540} y={850} width={480} height={30} rx={8} fill="#E8C49A" stroke={INK} strokeWidth={5} />
    <path d="M540 290 Q600 520 560 880 L520 880 L520 290 Z" fill={CORAL} stroke={INK} strokeWidth={5} /><path d="M1020 290 Q960 520 1000 880 L1040 880 L1040 290 Z" fill={CORAL} stroke={INK} strokeWidth={5} />
    {/* # shelf with books, plant and a little plane model */}
    <rect x={60} y={560} width={380} height={22} rx={6} fill="#C8925A" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={80 + k * 36} y={560 - [110, 90, 120, 80, 104, 96][k]} width={30} height={[110, 90, 120, 80, 104, 96][k]} fill={[CORAL, TURQ, SUN, LILAC, '#7ED39A', '#FF9AB8'][k]} stroke={INK} strokeWidth={4} />)}
    <g transform="translate(370 520) scale(0.12)"><Jet x={0} y={0} faces={false} /></g>
    <path d="M330 560 Q300 470 340 440 Q350 500 330 560 M330 560 Q360 480 400 470 Q380 530 330 560" fill="#3EBE6A" stroke={INK} strokeWidth={4} />
    {/* # wall calendar (payday circled) */}
    {calendar && <g transform="translate(250 820)"><rect x={-130} y={-120} width={260} height={250} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-130} y={-120} width={260} height={60} rx={10} fill={CORAL} stroke={INK} strokeWidth={6} />
      <circle cx={-80} cy={-130} r={8} fill={INK} /><circle cx={80} cy={-130} r={8} fill={INK} />
      {Array.from({ length: 28 }, (_, k) => <rect key={k} x={-112 + (k % 7) * 32} y={-46 + Math.floor(k / 7) * 40} width={24} height={26} rx={4} fill="#EFE8DC" />)}
      <circle cx={-112 + 5 * 32 + 12} cy={-46 + 3 * 40 + 13} r={22} fill="none" stroke={RED} strokeWidth={6} /></g>}
    {/* # floor, rug, standing lamp, big plant */}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#C8925A" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${floor + 60 + k * 70} H${SW}`} stroke="#B07A46" strokeWidth={4} />)}
    <ellipse cx={540} cy={floor + 190} rx={460} ry={110} fill={TURQ} stroke={INK} strokeWidth={6} /><ellipse cx={540} cy={floor + 190} rx={380} ry={80} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="20 16" />
    <g><path d="M70 1520 L70 900" stroke={INK} strokeWidth={8} /><path d="M20 900 L120 900 L100 820 L40 820 Z" fill={SUN} stroke={INK} strokeWidth={5} /><Glow id={`${id}-lamp`} x={70} y={920} r={220} c="#FFE6A0" o={night ? 0.6 : 0.35} /></g>
    <g transform="translate(990 1540)"><rect x={-60} y={-110} width={120} height={110} rx={14} fill="#E8743A" stroke={INK} strokeWidth={5} />
      {[-60, -30, 0, 30, 60].map((a, k) => <path key={k} d={`M0 -110 Q${a * 2} -260 ${a * 3} ${-380 + Math.abs(a) * 2}`} stroke="#2E9A5A" strokeWidth={26} strokeLinecap="round" fill="none" />)}</g>
  </g>
)
// # a chunky sofa (two seats) drawn after the cast sits
export const Sofa: React.FC<{ x: number; y: number; w?: number; c?: [string, string]; front?: boolean }> = ({ x, y, w = 760, c = ['#6A7AD8', '#4E5AB4'], front = false }) => front
  ? <g><rect x={x - w / 2} y={y - 40} width={w} height={150} rx={40} fill={c[0]} stroke={INK} strokeWidth={7} /><rect x={x - w / 2 - 40} y={y - 160} width={110} height={290} rx={46} fill={c[1]} stroke={INK} strokeWidth={7} /><rect x={x + w / 2 - 70} y={y - 160} width={110} height={290} rx={46} fill={c[1]} stroke={INK} strokeWidth={7} /></g>
  : <g><rect x={x - w / 2} y={y - 380} width={w} height={360} rx={60} fill={c[1]} stroke={INK} strokeWidth={7} />{[0, 1].map((k) => <rect key={k} x={x - w / 2 + 30 + k * (w / 2 - 20)} y={y - 350} width={w / 2 - 50} height={260} rx={40} fill={c[0]} stroke={INK} strokeWidth={5} />)}</g>

// ---------------------------------------------------------------- phone screen: the flight card
export const FlightApp: React.FC<{ price: number | string; c?: string; flip?: number; booked?: number; up?: number; tap?: number }> = ({ price, c = GREEN, flip = 0, booked = 0, up = 0, tap = 0 }) => (
  <g>
    <rect width={560} height={220} fill={TURQ} />
    <text x={40} y={110} fill="#FFFFFF" style={BB(60, 3)}>LONDON → SUNNY BAY</text>
    <rect x={40} y={140} width={330} height={50} rx={25} fill="#FFFFFF" opacity={0.25} /><text x={64} y={175} fill="#FFFFFF" style={IN(24, 700)}>1 adult · Economy</text>
    <g transform="translate(30 260)"><rect width={500} height={420} rx={36} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <g transform="translate(250 90) scale(0.28)"><Jet x={0} y={0} faces={false} /></g>
      <text x={40} y={200} fill={INK} style={BB(64)}>08:40</text><text x={460} y={200} textAnchor="end" fill={INK} style={BB(64)}>11:25</text>
      <path d="M180 180 H320" stroke="#B8B0A4" strokeWidth={5} strokeDasharray="10 8" />
      <text x={40} y={240} fill="#7A6E62" style={IN(24, 700)}>{AIRLINE} · Flight SK 214</text>
      <g transform={`translate(250 330) scale(${1 + up * 0.08})`}><text textAnchor="middle" y={30} fill={c} style={BB(120)}>{typeof price === 'number' ? `$${price}` : price}</text></g>
      {up > 0 && <g opacity={up} transform="translate(440 300)"><path d="M0 40 L0 -30 M-24 -6 L0 -30 L24 -6" stroke={RED} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>}
      {flip > 0 && <rect width={500} height={420} rx={36} fill="#FFFFFF" opacity={Math.sin(flip * Math.PI) * 0.9} />}
    </g>
    <g transform="translate(30 720)"><rect width={500} height={130} rx={65} fill={booked ? GREEN : CORAL} stroke={INK} strokeWidth={5} transform={`translate(250 65) scale(${1 - tap * 0.06}) translate(-250 -65)`} />
      <text x={250} y={86} textAnchor="middle" fill="#FFFFFF" style={BB(66, 4)}>{booked ? 'BOOKED ✓' : 'BOOK NOW'}</text></g>
    <g transform="translate(30 880)">{[0, 1, 2].map((k) => <rect key={k} x={k * 172} y={0} width={152} height={120} rx={22} fill="#EFE8F2" stroke="#D8CEE0" strokeWidth={3} />)}</g>
  </g>
)

// ---------------------------------------------------------------- the airline's pricing room
// # revenue room: a huge wall screen with the plane's seat map in price colours, desks with monitors, plants, runway window
export const PricingRoom: React.FC<{ id: string; fill?: number; floor?: number }> = ({ id, fill = 1, floor = 1500 }) => (
  <g>
    <Grad id={`${id}-w`} top="#2E3E6A" bottom="#3E5486" h={floor} />
    {/* # runway window strip at the top */}
    <rect x={0} y={150} width={SW} height={250} fill="#9AD6F6" stroke={INK} strokeWidth={6} />
    <rect x={0} y={330} width={SW} height={70} fill="#7A8A9A" /><path d="M0 365 H1080" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="40 30" />
    <g transform="translate(300 300) scale(0.32)"><Jet x={0} y={0} /></g><g transform="translate(860 230) rotate(-8) scale(0.18)"><Jet x={0} y={0} faces={false} /></g>
    {[180, 360, 540, 720, 900].map((x) => <path key={x} d={`M${x} 150 V400`} stroke={INK} strokeWidth={6} />)}
    {/* # the big wall screen: seat map of the plane in price groups */}
    <rect x={70} y={460} width={940} height={560} rx={24} fill="#1A2238" stroke={INK} strokeWidth={8} />
    <text x={110} y={520} fill="#8AE8E0" style={BB(40, 4)}>{AIRLINE} · SK 214 · SEAT MAP</text>
    <g transform="translate(110 560)">
      <path d="M0 200 Q0 60 120 40 L800 40 Q860 100 860 200 Q860 300 800 360 L120 360 Q0 340 0 200 Z" fill="#2A3454" stroke="#5A6A9A" strokeWidth={5} />
      {Array.from({ length: 22 }, (_, col) => Array.from({ length: 6 }, (_, row) => { const gi = Math.min(4, Math.floor(((col * 7 + row * 3) % 22) / 4.5)), g = GROUPS[gi]
        const shown = rnd(col * 6 + row, 4) < fill
        return <rect key={`${col}-${row}`} x={140 + col * 30} y={70 + row * 44 + (row >= 3 ? 24 : 0)} width={22} height={34} rx={6} fill={shown ? g.c : '#3A4466'} /> }))}
    </g>
    <g transform="translate(110 960)">{GROUPS.map((g, k) => <g key={k} transform={`translate(${k * 170} 0)`}><rect width={36} height={30} rx={6} fill={g.c} /><text x={46} y={26} fill="#FFFFFF" style={IN(26, 800)}>${g.p}</text></g>)}</g>
    {/* # desks with monitors + mugs + plants */}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#5A6A96" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 160 - 200} ${SH} L${k * 160 + 100} ${floor}`} stroke="#4E5E88" strokeWidth={4} />)}
    {[[180, 1330], [900, 1330]].map(([dx, dy], k) => <g key={k}>
      <rect x={dx - 150} y={dy} width={300} height={30} rx={8} fill="#E8D8C0" stroke={INK} strokeWidth={5} /><path d={`M${dx - 130} ${dy + 30} V${dy + 170} M${dx + 130} ${dy + 30} V${dy + 170}`} stroke={INK} strokeWidth={8} />
      <rect x={dx - 100} y={dy - 150} width={200} height={130} rx={12} fill="#1A2238" stroke={INK} strokeWidth={5} />
      <path d={`M${dx - 80} ${dy - 50} L${dx - 40} ${dy - 80} L${dx} ${dy - 70} L${dx + 40} ${dy - 120} L${dx + 80} ${dy - 110}`} stroke={GROUPS[k * 2].c} strokeWidth={6} fill="none" />
      <rect x={dx - 10} y={dy - 20} width={20} height={20} fill={INK} /><rect x={dx + 90} y={dy - 44} width={34} height={44} rx={6} fill={k ? CORAL : TURQ} stroke={INK} strokeWidth={4} /></g>)}
    {[40, 1040].map((px, k) => <g key={k} transform={`translate(${px} ${floor + 20})`}><rect x={-44} y={-90} width={88} height={90} rx={10} fill="#E8743A" stroke={INK} strokeWidth={5} />
      {[-40, -14, 14, 40].map((a, j) => <path key={j} d={`M0 -90 Q${a} -220 ${a * 2} -300`} stroke="#2E9A5A" strokeWidth={22} strokeLinecap="round" fill="none" />)}</g>)}
    {/* # extra life: wall clock, sticky notes, a printer, a water cooler, ceiling lights */}
    <g transform="translate(980 1100)"><circle r={52} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M0 0 V-34 M0 0 L24 10" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={70 + k * 44} y={1060 + (k % 2) * 30} width={38} height={38} fill={[SUN, '#FF9AB8', MINT, SUN, '#FFB65C'][k]} stroke={INK} strokeWidth={3} transform={`rotate(${k * 4 - 8} ${90 + k * 44} ${1080 + (k % 2) * 30})`} />)}
    <g transform="translate(560 1480)"><rect x={-70} y={-110} width={140} height={110} rx={10} fill="#D8DEE8" stroke={INK} strokeWidth={5} /><rect x={-50} y={-130} width={100} height={30} fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(400 1490)"><rect x={-36} y={-150} width={72} height={150} rx={10} fill="#E8EEF4" stroke={INK} strokeWidth={5} /><rect x={-30} y={-230} width={60} height={80} rx={20} fill="#8AD0F0" stroke={INK} strokeWidth={5} /></g>
    {[200, 540, 880].map((lx) => <g key={lx}><rect x={lx - 80} y={420} width={160} height={16} rx={8} fill="#FFF6D0" /><Glow id={`${id}-cl${lx}`} x={lx} y={440} r={160} c="#FFF2C0" o={0.25} /></g>)}
    <Glow id={`${id}-scr`} x={540} y={740} r={620} c="#6AE0FF" o={0.18} />
  </g>
)

// ---------------------------------------------------------------- airport terminal + departures board
export const Terminal: React.FC<{ id: string; floor?: number; board?: boolean; hi?: number; tone?: 'day' | 'sunrise' }> = ({ id, floor = 1480, board = true, hi = -1, tone = 'day' }) => (
  <g>
    <Grad id={`${id}-sky`} top={tone === 'sunrise' ? '#FFB88A' : '#7EC8F2'} bottom={tone === 'sunrise' ? '#FFE2B8' : '#D8F0FF'} h={floor} />
    {/* # huge glass wall with a parked jet and a taxiing one */}
    <rect x={0} y={260} width={SW} height={floor - 260} fill="none" />
    <rect x={0} y={1080} width={SW} height={floor - 1080} fill="#9AA6B4" />
    <path d="M0 1200 H1080" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="60 40" />
    <g transform="translate(560 1110) scale(0.95)"><Jet x={0} y={0} /></g>
    <g transform="translate(160 980) scale(0.3)"><Jet x={0} y={0} faces={false} dir={-1} /></g>
    {/* # jet bridge */}
    <path d="M1080 1000 L860 1000 L840 1090 L1080 1090 Z" fill="#C8D0D8" stroke={INK} strokeWidth={6} />
    {/* # mullions + roof trusses */}
    {[0, 216, 432, 648, 864, 1080].map((x) => <path key={x} d={`M${x} 260 V${floor}`} stroke="#3A4A5A" strokeWidth={14} />)}
    <rect x={0} y={200} width={SW} height={70} fill="#3A4A5A" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 200 L${k * 120 + 60} 140 L${k * 120 + 120} 200`} stroke="#3A4A5A" strokeWidth={8} fill="none" />)}
    <rect x={0} y={0} width={SW} height={145} fill="#E8EEF4" />
    {/* # departures board hanging from the roof */}
    {board && <g transform="translate(540 330)"><rect x={-330} y={-20} width={660} height={380} rx={16} fill="#1E2436" stroke={INK} strokeWidth={8} /><path d="M-200 -20 V-130 M200 -20 V-130" stroke={INK} strokeWidth={8} />
      <rect x={-330} y={-20} width={660} height={64} rx={16} fill={SUN} stroke={INK} strokeWidth={8} /><text x={0} y={28} textAnchor="middle" fill={INK} style={BB(46, 6)}>DEPARTURES</text>
      {['08:40  SUNNY BAY   SK 214  BOARDING', '09:05  NORTH PEAK  NP 330  ON TIME', '09:20  OLD HARBOR  SK 118  ON TIME', '09:55  RIVERTON   RT 902  DELAYED', '10:10  SUNNY BAY   SK 216  ON TIME'].map((row, k) => <g key={k}>
        {hi === k && <rect x={-316} y={60 + k * 56} width={632} height={48} rx={8} fill={TURQ} opacity={0.5} />}
        <text x={-300} y={96 + k * 56} fill={k === 3 ? '#FF9A8A' : '#FFE9A8'} style={IN(26, 800)}>{row}</text></g>)}</g>}
    {/* # floor tiles with reflections */}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#E8E2D8" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 150 - 120} ${SH} L${k * 135 - 40} ${floor}`} stroke="#D2CABE" strokeWidth={4} />)}
    {[floor + 70, floor + 170, floor + 300].map((y) => <path key={y} d={`M0 ${y} H${SW}`} stroke="#D2CABE" strokeWidth={4} />)}
    <rect x={0} y={floor} width={SW} height={22} fill="#C8C0B2" />
    {/* # gate seating rows */}
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <g key={k}><rect x={30 + k * 150} y={floor - 70} width={120} height={60} rx={12} fill={TURQ} stroke={INK} strokeWidth={4} /><rect x={30 + k * 150} y={floor - 120} width={120} height={60} rx={12} fill="#2EA8A4" stroke={INK} strokeWidth={4} /></g>)}
    <g transform={`translate(110 ${floor - 160})`}><rect x={-60} y={-60} width={120} height={60} rx={10} fill={INK} /><text x={0} y={-18} textAnchor="middle" fill={SUN} style={BB(44, 4)}>GATE 12</text></g>
  </g>
)

// ---------------------------------------------------------------- fare dispensers (the price groups as ticket machines)
export const Dispenser: React.FC<{ x: number; y: number; gi: number; s?: number; shut?: number; lit?: number; out?: number }> = ({ x, y, gi, s = 1, shut = 0, lit = 1, out = 0 }) => {
  const g = GROUPS[gi]
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-470} width={180} height={470} rx={26} fill={g.c} stroke={INK} strokeWidth={7} />
    <rect x={-70} y={-450} width={140} height={110} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={0} y={-376} textAnchor="middle" fill={g.d} style={BB(76)}>${g.p}</text>
    <circle cx={0} cy={-280} r={36} fill={lit ? '#FFF6C8' : '#4A4A56'} stroke={INK} strokeWidth={5} />{lit > 0 && <Glow id={`dl${x}-${gi}`} x={0} y={-280} r={90} c="#FFF2A0" o={0.5 * lit} />}
    <rect x={-60} y={-200} width={120} height={40} rx={10} fill={INK} />
    {/* # ticket sticking out of the slot */}
    {out > 0 && <g transform={`translate(0 ${-180 + out * 70})`}><rect x={-44} y={0} width={88} height={110} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-44} y={0} width={88} height={24} fill={g.c} /></g>}
    <rect x={-70} y={-120} width={140} height={90} rx={14} fill={g.d} stroke={INK} strokeWidth={5} />
    {/* # roller shutter + SOLD OUT */}
    {shut > 0 && <g><rect x={-90} y={-470} width={180} height={470 * shut} rx={26} fill="#8A8494" stroke={INK} strokeWidth={7} />
      {Array.from({ length: Math.floor(12 * shut) }, (_, k) => <path key={k} d={`M-86 ${-450 + k * 38} H86`} stroke="#6A6474" strokeWidth={5} />)}
      {shut > 0.95 && <g transform="translate(0 -250) rotate(-12)"><rect x={-100} y={-40} width={200} height={80} rx={12} fill={RED} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(56, 3)}>SOLD OUT</text></g>}</g>}
  </g>
}
// # the fare hall: a bright concourse where the five machines stand in a row (counts as a real place)
export const FareHall: React.FC<{ id: string; floor?: number }> = ({ id, floor = 1500 }) => (
  <g>
    <Grad id={`${id}-w`} top="#CFEBFF" bottom="#F4F8FC" h={floor} />
    <rect x={0} y={0} width={SW} height={240} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={40 + k * 180} y={70} width={130} height={40} rx={20} fill="#FFF6D0" stroke={INK} strokeWidth={4} /><Glow id={`${id}-cl${k}`} x={105 + k * 180} y={120} r={140} c="#FFF2C0" o={0.35} /></g>)}
    {/* # far windows with sky + tail fins */}
    <rect x={0} y={300} width={SW} height={420} fill="#9AD6F6" stroke={INK} strokeWidth={6} />
    {[160, 480, 820].map((x, k) => <path key={k} d={`M${x} 720 L${x + 40} 520 L${x + 110} 520 L${x + 90} 720 Z`} fill={[CORAL, TURQ, SUN][k]} stroke={INK} strokeWidth={5} />)}
    {[0, 270, 540, 810, 1080].map((x) => <path key={x} d={`M${x} 300 V720`} stroke={INK} strokeWidth={10} />)}
    <rect x={0} y={720} width={SW} height={floor - 720} fill="#E4EEF6" />
    {/* # a big overhead banner */}
    <g transform="translate(540 820)"><rect x={-300} y={-50} width={600} height={100} rx={20} fill={TURQ} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(62, 6)}>SK 214 · ECONOMY</text></g>
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#D8D2C6" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 100 - 50} ${SH} L${k * 95} ${floor}`} stroke="#C8C0B4" strokeWidth={4} />)}
    <Glow id={`${id}-fl`} x={540} y={floor + 40} r={600} c="#FFFFFF" o={0.4} />
  </g>
)

// ---------------------------------------------------------------- the family at home (holidaymakers)
export const FamilyHome: React.FC<{ id: string; floor?: number }> = ({ id, floor = 1520 }) => (
  <g>
    <Grad id={`${id}-w`} top="#C8F0E4" bottom="#A8E4D4" h={floor} />
    {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${k * 80} 0 V${floor}`} stroke="#FFFFFF" strokeWidth={14} opacity={0.35} />)}
    {/* # beach poster */}
    <g transform="translate(300 560)"><rect x={-190} y={-250} width={380} height={480} rx={12} fill="#FFE8B8" stroke={INK} strokeWidth={7} />
      <rect x={-170} y={-230} width={340} height={260} fill="#7EC8F2" /><circle cx={80} cy={-150} r={50} fill={SUN} /><rect x={-170} y={-40} width={340} height={70} fill="#2EA8C8" />
      <path d="M-170 30 Q0 -10 170 30 L170 30 Z" fill="#FFE0A0" /><path d="M-110 30 Q-120 -100 -60 -160" stroke="#8A5A2A" strokeWidth={12} fill="none" /><path d="M-60 -160 Q-120 -170 -150 -130 M-60 -160 Q-10 -190 20 -150 M-60 -160 Q-70 -110 -40 -90" stroke="#2E9A5A" strokeWidth={14} fill="none" strokeLinecap="round" />
      <text x={0} y={120} textAnchor="middle" fill={CORAL} style={BB(70, 4)}>SUMMER!</text><text x={0} y={180} textAnchor="middle" fill="#7A6E62" style={IN(30, 800)}>12 weeks to go</text></g>
    {/* # month planner with the trip block coloured in */}
    <g transform="translate(790 560)"><rect x={-180} y={-230} width={360} height={440} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <text x={0} y={-180} textAnchor="middle" fill={INK} style={BB(44, 4)}>FAMILY PLANNER</text>
      {Array.from({ length: 35 }, (_, k) => <rect key={k} x={-160 + (k % 7) * 46} y={-150 + Math.floor(k / 7) * 64} width={38} height={54} rx={6} fill={k >= 29 && k <= 33 ? SUN : '#EFE8DC'} />)}
      <text x={0} y={190} textAnchor="middle" fill={CORAL} style={IN(26, 800)}>✈ TRIP</text></g>
    {/* # suitcase by the wall, kids' drawings */}
    <g transform="translate(980 1490)"><rect x={-70} y={-200} width={140} height={200} rx={18} fill={CORAL} stroke={INK} strokeWidth={6} /><path d="M-30 -200 V-250 H30 V-200" stroke={INK} strokeWidth={8} fill="none" /><path d="M-70 -140 H70 M-70 -80 H70" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} /></g>
    {[[90, 330, SUN], [150, 380, TURQ]].map(([x, y, c], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${k ? 6 : -5})`}><rect x={-50} y={-60} width={100} height={120} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-10} r={24} fill={c as string} /></g>)}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#E8B87A" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${floor + 50 + k * 70} H${SW}`} stroke="#D0A066" strokeWidth={4} />)}
    {/* # dining table with laptop + juice */}
    <rect x={180} y={1260} width={720} height={40} rx={10} fill="#C8763A" stroke={INK} strokeWidth={6} />
    <path d="M230 1300 V1560 M850 1300 V1560" stroke={INK} strokeWidth={12} />
  </g>
)
// # a laptop with three airline tabs; `pick` highlights the cheapest
export const Laptop: React.FC<{ x: number; y: number; s?: number; pick?: number }> = ({ x, y, s = 1, pick = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-260} width={400} height={260} rx={16} fill="#2A2430" stroke={INK} strokeWidth={6} /><rect x={-184} y={-244} width={368} height={228} rx={8} fill="#F6F2F8" />
    {[0, 1, 2].map((k) => <g key={k}><rect x={-176 + k * 120} y={-236} width={112} height={30} rx={8} fill={[CORAL, TURQ, LILAC][k]} /><rect x={-170} y={-190 + k * 58} width={340} height={50} rx={10} fill={pick && k === 1 ? '#D8F6E0' : '#FFFFFF'} stroke={pick && k === 1 ? GREEN : '#D8CEE0'} strokeWidth={4} />
      <text x={-150} y={-156 + k * 58} fill={INK} style={IN(22, 800)}>{['NORTHAIR', 'SKYLARK', 'BLUEJET'][k]}</text><text x={150} y={-156 + k * 58} textAnchor="end" fill={k === 1 ? GREEN : INK} style={BB(34)}>{['$245', '$190', '$230'][k]}</text></g>)}
    <path d="M-240 0 L240 0 L210 24 L-210 24 Z" fill="#8A8494" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
)

// ---------------------------------------------------------------- business side
// # an office meeting room: city window, whiteboard, clock, long table — the meeting that can't move
export const MeetingRoom: React.FC<{ id: string; floor?: number; clock?: number }> = ({ id, floor = 1500, clock = 0 }) => (
  <g>
    <Grad id={`${id}-w`} top="#E8ECF2" bottom="#D8DEE8" h={floor} />
    <rect x={500} y={240} width={540} height={700} rx={10} fill="#8ACBF0" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={520 + k * 104} y={940 - [520, 380, 600, 450, 300][k]} width={90} height={[520, 380, 600, 450, 300][k]} fill={['#5A7AA8', '#7A96C0', '#4A6A98', '#6A86B0', '#8AA6D0'][k]} stroke={INK} strokeWidth={4} />)}
    {[0, 1, 2, 3, 4].map((k) => Array.from({ length: 8 }, (_, j) => <rect key={`${k}${j}`} x={534 + k * 104} y={960 - [520, 380, 600, 450, 300][k] + j * 60} width={24} height={30} fill="#D8F0FF" opacity={0.7} />))}
    <path d="M770 240 V940 M500 590 H1040" stroke={INK} strokeWidth={8} />
    {/* # whiteboard with a chart + clock */}
    <rect x={40} y={300} width={400} height={300} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <path d="M80 540 L160 480 L240 500 L320 400 L400 380" stroke={TURQ} strokeWidth={10} fill="none" /><rect x={80} y={330} width={180} height={30} rx={6} fill="#E4E8EE" />
    <g transform="translate(240 760)"><circle r={90} fill="#FFFFFF" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${Math.sin(k * Math.PI / 6) * 70} ${-Math.cos(k * Math.PI / 6) * 70} L${Math.sin(k * Math.PI / 6) * 80} ${-Math.cos(k * Math.PI / 6) * 80}`} stroke={INK} strokeWidth={5} />)}
      <path d={`M0 0 L${Math.sin(clock * 0.5) * 44} ${-Math.cos(clock * 0.5) * 44}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={`M0 0 L${Math.sin(clock * 6) * 64} ${-Math.cos(clock * 6) * 64}`} stroke={RED} strokeWidth={6} strokeLinecap="round" /><circle r={8} fill={INK} /></g>
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#7A8AA8" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M0 ${floor + 40 + k * 60} H${SW}`} stroke="#6A7A98" strokeWidth={4} />)}
    <rect x={100} y={1240} width={880} height={50} rx={14} fill="#3A3440" stroke={INK} strokeWidth={6} />
    {[200, 380, 700, 880].map((cx) => <g key={cx}><rect x={cx - 50} y={1150} width={100} height={90} rx={20} fill="#2E3446" stroke={INK} strokeWidth={5} /></g>)}
    <rect x={460} y={1196} width={160} height={44} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={680} y={1206} width={44} height={34} rx={6} fill={CORAL} stroke={INK} strokeWidth={4} />
  </g>
)
export const CompanyCard: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-170} y={-106} width={340} height={212} rx={22} fill="#3A4A78" stroke={INK} strokeWidth={7} />
    <rect x={-170} y={-60} width={340} height={44} fill="#2A3458" />
    <rect x={-130} y={6} width={66} height={50} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} />
    <text x={130} y={-74} textAnchor="end" fill="#FFFFFF" style={BB(34, 3)}>ACME CORP</text>
    <text x={-130} y={90} fill="#C8D2F0" style={IN(22, 800)}>COMPANY CARD</text>
  </g>
)
// # a cheap ticket with chain-like rule stamps
export const RuleTicket: React.FC<{ x: number; y: number; s?: number; r?: number; stamps?: number[]; c?: string; price?: string }> = ({ x, y, s = 1, r = 0, stamps = [0, 0], c = GROUPS[0].c, price = '$190' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-300} y={-150} width={600} height={300} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-300} y={-150} width={170} height={300} rx={26} fill={c} stroke={INK} strokeWidth={7} />
    <path d="M-130 -150 V150" stroke={INK} strokeWidth={5} strokeDasharray="14 10" />
    <text x={-215} y={30} textAnchor="middle" fill="#FFFFFF" style={BB(80)} transform="rotate(-90 -215 0)">{price}</text>
    <text x={-100} y={-90} fill="#7A6E62" style={IN(24, 800)}>{AIRLINE} · ECONOMY</text>
    {[-40, 10, 60].map((ly, k) => <rect key={k} x={-100} y={ly} width={[300, 240, 280][k]} height={16} rx={8} fill="#E8E0D4" />)}
    {['BOOK EARLY', 'LIMITED CHANGES'].map((t, k) => <g key={k} opacity={Math.min(1, stamps[k] ?? 0)} transform={`translate(${k ? 120 : 60} ${k ? 70 : -40}) rotate(${k ? 10 : -12}) scale(${1 + (1 - Math.min(1, stamps[k] ?? 0)) * 0.6})`}>
      <rect x={-t.length * 16 - 20} y={-42} width={t.length * 32 + 40} height={84} rx={12} fill="#FFFFFF" fillOpacity={0.7} stroke={RED} strokeWidth={8} /><text y={20} textAnchor="middle" fill={RED} style={BB(56, 3)}>{t}</text></g>)}
  </g>
)

// ---------------------------------------------------------------- research desk (the study) + the price landscape
export const ResearchDesk: React.FC<{ id: string; floor?: number; arcs?: number }> = ({ id, floor = 1500, arcs = 1 }) => (
  <g>
    <Grad id={`${id}-w`} top="#FFF0DC" bottom="#FFE2C0" h={floor} />
    {/* # wall map of the USA with flight arcs */}
    <rect x={60} y={260} width={960} height={620} rx={18} fill="#BFE6FF" stroke={INK} strokeWidth={8} />
    <path d="M140 420 L300 360 L520 380 L700 360 L880 400 L940 470 L900 560 L940 640 L860 700 L760 690 L700 760 L560 720 L420 760 L300 700 L180 640 L130 540 Z" fill="#FFE8B8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[[200, 600, 800, 450], [260, 450, 870, 640], [420, 700, 700, 400], [320, 520, 600, 690], [760, 640, 520, 420]].map(([x1, y1, x2, y2], k) => <g key={k}>
      <path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 150} ${x2} ${y2}`} stroke={GROUPS[k].c} strokeWidth={7} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - arcs)} />
      <circle cx={x1} cy={y1} r={12} fill={INK} /><circle cx={x2} cy={y2} r={12} fill={INK} /></g>)}
    <text x={540} y={850} textAnchor="middle" fill="#3A4A78" style={BB(40, 6)}>US DOMESTIC FLIGHTS</text>
    {/* # desk with papers, mug, lamp, stacks of printouts */}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#B8875A" />
    <rect x={120} y={1290} width={840} height={44} rx={10} fill="#8A5A34" stroke={INK} strokeWidth={6} /><path d="M170 1334 V1560 M910 1334 V1560" stroke={INK} strokeWidth={12} />
    {[0, 1, 2].map((k) => <rect key={k} x={200 + k * 14} y={1240 - k * 18} width={180} height={50} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform={`rotate(${k * 3 - 3} 290 1260)`} />)}
    <g transform="translate(860 1290)"><path d="M-10 0 L-10 -160 L60 -220" stroke={INK} strokeWidth={10} fill="none" /><path d="M40 -250 L110 -200 L80 -170 L10 -220 Z" fill={SUN} stroke={INK} strokeWidth={5} /><Glow id={`${id}-dl`} x={90} y={-160} r={180} c="#FFE6A0" o={0.5} /></g>
    <rect x={700} y={1230} width={50} height={60} rx={8} fill={TURQ} stroke={INK} strokeWidth={4} />
  </g>
)
// # the price over time as a real landscape: two hills (too early, last week) and the green valley between them
export const PriceHills: React.FC<{ id: string; hi?: number; flags?: number; meadow?: number }> = ({ id, hi = 0, flags = 1, meadow = 0 }) => (
  <g>
    <DaySky id={`${id}-sky`} h={1300} sun={[540, 380]} tone="sunrise" />
    <Cloud x={200} y={300} s={0.7} /><Cloud x={860} y={250} s={0.55} />
    {/* # far range */}
    <path d="M0 1050 L160 900 L300 980 L470 860 L640 960 L800 880 L1080 1000 L1080 1300 L0 1300 Z" fill="#B8C8E8" />
    {/* # the price landscape: left hill (7–10 months), valley (3 wk–2.5 mo), right peak (last week) */}
    <path d="M0 860 Q120 840 220 940 Q340 1100 520 1170 Q640 1200 760 1100 Q880 980 940 760 Q980 640 1080 600 L1080 1920 L0 1920 Z" fill="#7ED39A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M0 860 Q120 840 220 940 Q300 1020 360 1060 L0 1060 Z" fill="#F7C531" opacity={0.55 * hi} />
    <path d="M760 1100 Q880 980 940 760 Q980 640 1080 600 L1080 1120 Z" fill={RED} opacity={0.5 * hi} />
    <path d={`M380 1150 Q520 1210 680 1150`} stroke="#3EBE6A" strokeWidth={70 * meadow} strokeLinecap="round" opacity={0.8} fill="none" />
    {/* # trees, a little farm and a road winding through */}
    {[[90, 900], [170, 930], [470, 1180], [600, 1200], [820, 1080], [1000, 680], [300, 1060]].map(([tx, ty], k) => <g key={k} transform={`translate(${tx} ${ty})`}><rect x={-6} y={-10} width={12} height={30} fill="#7A4A2A" /><circle cx={0} cy={-34} r={30} fill="#2E9A5A" stroke={INK} strokeWidth={4} /></g>)}
    <path d="M0 1500 Q300 1300 520 1340 Q760 1380 1080 1260" stroke="#E8D8B8" strokeWidth={60} fill="none" /><path d="M0 1500 Q300 1300 520 1340 Q760 1380 1080 1260" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="30 30" fill="none" />
    <g transform="translate(560 1260)"><rect x={-60} y={-80} width={120} height={80} fill="#FFE8D0" stroke={INK} strokeWidth={5} /><path d="M-76 -76 L0 -140 L76 -76 Z" fill={CORAL} stroke={INK} strokeWidth={5} /><rect x={-14} y={-46} width={28} height={46} fill="#8A5A34" /></g>
    {/* # signposts */}
    {[['7–10 MONTHS', 150, 900, '#F7C531'], ['3 WEEKS – 2.5 MONTHS', 520, 1100, GREEN], ['SAME WEEK', 960, 640, RED]].map(([t, x, y, c], k) => <g key={k} opacity={flags} transform={`translate(${x} ${y})`}>
      <path d="M0 0 V-170" stroke="#7A4A2A" strokeWidth={12} /><rect x={-((t as string).length * 13) - 20} y={-250} width={(t as string).length * 26 + 40} height={76} rx={14} fill={c as string} stroke={INK} strokeWidth={6} />
      <text y={-196} textAnchor="middle" fill="#FFFFFF" style={BB(48, 2)}>{t}</text></g>)}
  </g>
)

// ---------------------------------------------------------------- destination (ending): sunny old town with a yellow tram
export const SunnyTown: React.FC<{ id: string; floor?: number }> = ({ id, floor = 1520 }) => (
  <g>
    <DaySky id={`${id}-sky`} h={floor} sun={[840, 300]} />
    <Cloud x={220} y={260} s={0.6} />
    {/* # terracotta roofs climbing the hill + a castle wall at the top */}
    <path d="M0 700 L200 620 L420 560 L600 520 L820 560 L1080 600 L1080 1100 L0 1100 Z" fill="#F2D8B8" />
    <rect x={480} y={430} width={260} height={110} fill="#E8D0A8" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={480 + k * 56} y={410} width={36} height={30} fill="#E8D0A8" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 16 }, (_, k) => { const x = (k % 8) * 140 - 20, y = 640 + Math.floor(k / 8) * 170 + (k % 3) * 20
      return <g key={k}><rect x={x} y={y} width={130} height={170} fill={['#FFFFFF', '#FFE8B8', '#BFE6FF', '#FFD8C8', '#E8F4D8'][k % 5]} stroke={INK} strokeWidth={4} /><path d={`M${x - 10} ${y} L${x + 65} ${y - 50} L${x + 140} ${y} Z`} fill={CORAL} stroke={INK} strokeWidth={4} />
        {[0, 1].map((j) => <rect key={j} x={x + 22 + j * 56} y={y + 40} width={30} height={40} fill="#2EA8C8" stroke={INK} strokeWidth={3} />)}</g> })}
    {/* # tiled facades at street level */}
    {[0, 1, 2].map((k) => <g key={k}><rect x={k * 360} y={1000} width={360} height={floor - 1000} fill={['#3E8AC8', '#F2C94A', '#2EC4C0'][k]} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 30 }, (_, j) => <rect key={j} x={k * 360 + (j % 6) * 60 + 6} y={1010 + Math.floor(j / 6) * 60} width={48} height={48} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.45} />)}
      <rect x={k * 360 + 120} y={floor - 230} width={120} height={230} rx={60} fill="#5A3A2A" stroke={INK} strokeWidth={5} /></g>)}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#D8CCB8" />
    {Array.from({ length: 40 }, (_, k) => <rect key={k} x={(k % 10) * 110 + (Math.floor(k / 10) % 2) * 55} y={floor + 20 + Math.floor(k / 10) * 90} width={96} height={70} rx={10} fill="#E8DCC8" stroke="#C8B89E" strokeWidth={3} />)}
    {/* # tram rails */}
    <path d={`M0 ${floor + 120} H${SW} M0 ${floor + 150} H${SW}`} stroke="#8A8070" strokeWidth={8} />
  </g>
)
export const Tram: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -460 V-560" stroke={INK} strokeWidth={6} /><path d="M-40 -560 H40" stroke={INK} strokeWidth={6} />
    <rect x={-260} y={-460} width={520} height={400} rx={40} fill="#F7C531" stroke={INK} strokeWidth={7} />
    <rect x={-260} y={-460} width={520} height={60} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-230 + k * 120} y={-380} width={100} height={130} rx={14} fill="#BFE6FF" stroke={INK} strokeWidth={5} />)}
    <rect x={-260} y={-200} width={520} height={30} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={0} y={-418} textAnchor="middle" fill={INK} style={BB(40, 4)}>28 · OLD TOWN</text>
    {[-160, 160].map((wx) => <circle key={wx} cx={wx} cy={-50} r={40} fill="#4A4A56" stroke={INK} strokeWidth={6} />)}
  </g>
)
// # a rolling suitcase prop
export const Suitcase: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-170} width={120} height={160} rx={18} fill={c} stroke={INK} strokeWidth={5} /><path d="M-30 -170 V-230 H30 V-170" stroke={INK} strokeWidth={8} fill="none" />
    <path d="M-60 -120 H60 M-60 -70 H60" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} /><circle cx={-40} cy={-4} r={10} fill={INK} /><circle cx={40} cy={-4} r={10} fill={INK} /></g>
)
// # a big wall calendar page block that flips (for "four days later" / "two months ago")
export const BigCalendar: React.FC<{ x: number; y: number; s?: number; top: string; big: string; c?: string; flip?: number }> = ({ x, y, s = 1, top, big, c = CORAL, flip = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-220} width={400} height={440} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <rect x={-200} y={-220} width={400} height={110} rx={24} fill={c} stroke={INK} strokeWidth={8} />
    <text x={0} y={-146} textAnchor="middle" fill="#FFFFFF" style={BB(60, 6)}>{top}</text>
    <text x={0} y={120} textAnchor="middle" fill={INK} style={BB(230)}>{big}</text>
    {[-120, 0, 120].map((rx) => <rect key={rx} x={rx - 10} y={-246} width={20} height={56} rx={10} fill="#8A8494" stroke={INK} strokeWidth={4} />)}
    {flip > 0 && flip < 1 && <path d={`M-200 -110 L200 -110 L200 ${-110 + 330 * (1 - flip)} L-200 ${-110 + 330 * (1 - flip)} Z`} fill="#F4EEE4" stroke={INK} strokeWidth={6} />}
  </g>
)
