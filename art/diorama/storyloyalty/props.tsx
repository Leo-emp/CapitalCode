// ============================================================
// STORY SHORT (loyalty cards, owner script 2026-12-05) — the video's own sets + props.
// Palette: fresh morning — mint + forest green café, cream, caramel coffee browns, sunny yellow stars, coral accents;
// the data room is the one cool scene (teal glass, cyan screens). No real logos: the big chain is a generic green star café.
// Every set is layered (far / mid / near) and dense: passers-by, plants, signs, cups, lights, details.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd, Phone } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd, Phone }

export const SW = 1080, SH = 1920
export const INK = '#2A1A22'
export const MINT = '#8FE0C0', FOREST = '#1E7A5A', FOREST2 = '#2E9A70', CREAM = '#FFF4E2', CARAMEL = '#C8864A', COFFEE = '#6A4028', STAR = '#FFC83A'
export const CORAL = '#FF7A5C', RED = '#E8443A', GREEN = '#3EBE6A', SKY = '#8FD3FF', LILAC = '#B8A0E8', PINK = '#FF9AB8', TEAL = '#22C8C0', NAVYSOFT = '#2A4A6A'

// ---------------------------------------------------------------- small bits
// # a five-point star
export const StarShape: React.FC<{ x: number; y: number; r?: number; c?: string; o?: number; rot?: number }> = ({ x, y, r = 30, c = STAR, o = 1, rot = 0 }) => {
  const pts = Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, rr = k % 2 ? r * 0.45 : r; return `${Math.cos(a) * rr},${Math.sin(a) * rr}` }).join(' ')
  return <polygon points={pts} transform={`translate(${x} ${y}) rotate(${rot})`} fill={c} stroke={INK} strokeWidth={Math.max(2, r / 8)} strokeLinejoin="round" opacity={o} />
}
// # a takeaway coffee cup with sleeve + lid (c = sleeve colour); star = small star on the sleeve
export const Cup: React.FC<{ x: number; y: number; s?: number; c?: string; star?: boolean; steam?: number; r?: number }> = ({ x, y, s = 1, c = FOREST2, star, steam = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {steam > 0 && [-20, 14].map((sx) => <path key={sx} d={`M${sx} -170 q-12 -24 0 -48 q12 -24 0 -48`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.7 * steam} strokeLinecap="round" />)}
    <path d="M-56 -130 L56 -130 L44 0 L-44 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-52 -96 L52 -96 L47 -40 L-47 -40 Z" fill={c} stroke={INK} strokeWidth={4} />
    {star && <StarShape x={0} y={-68} r={18} c={STAR} />}
    <rect x={-64} y={-150} width={128} height={24} rx={8} fill="#F2EEE8" stroke={INK} strokeWidth={5} />
    <rect x={-44} y={-164} width={88} height={16} rx={6} fill="#F2EEE8" stroke={INK} strokeWidth={4} />
  </g>
)
// # a little leafy street tree
export const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-180} width={24} height={180} fill="#8A5A3A" stroke={INK} strokeWidth={4} />
    <circle cx={-50} cy={-220} r={70} fill="#4EB06A" stroke={INK} strokeWidth={5} /><circle cx={50} cy={-230} r={74} fill="#5EC07A" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-290} r={80} fill="#6ACC84" stroke={INK} strokeWidth={5} />
    <circle cx={-30} cy={-300} r={14} fill={PINK} /><circle cx={40} cy={-250} r={12} fill={PINK} /><circle cx={-60} cy={-210} r={10} fill={PINK} />
  </g>
)
// # simple flat passer-by (soft, background life)
export const Walker: React.FC<{ x: number; y: number; s?: number; c?: string; skin?: string; o?: number; flip?: boolean }> = ({ x, y, s = 1, c = LILAC, skin = '#E8B48E', o = 0.95, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <path d="M-14 0 L-8 -90 M14 0 L8 -90" stroke="#3A3448" strokeWidth={14} strokeLinecap="round" />
    <path d="M-36 -90 Q-40 -200 0 -206 Q40 -200 36 -90 Z" fill={c} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-236} r={30} fill={skin} stroke={INK} strokeWidth={4} /><path d="M-30 -246 Q0 -280 30 -246" fill="#3A2418" />
    <path d="M30 -170 L60 -120" stroke={c} strokeWidth={16} strokeLinecap="round" /><Cup x={64} y={-104} s={0.32} />
  </g>
)

// ---------------------------------------------------------------- the street with two coffee shops
// # morning street: sky, far roofs, two shopfronts side by side — left: small cheap "BEAN STOP" (close, $3.20),
// # right: the big green star café ($4.80, stars banner) further down; trees, bikes, a bench, passers-by, pavement
export const CoffeeStreet: React.FC<{ id: string; hiL?: number; hiR?: number; prices?: number; walkers?: boolean }> = ({ id, hiL = 0, hiR = 0, prices = 0, walkers = true }) => (
  <g>
    <Grad id={id} top="#8FD3FF" mid="#CFEBFF" bottom="#FFF0D8" h={900} />
    <Glow id={`${id}-sun`} x={900} y={180} r={360} c="#FFF6C8" o={0.7} /><circle cx={900} cy={180} r={60} fill="#FFFBEA" />
    {/* # far roofs */}
    {Array.from({ length: 9 }, (_, k) => <g key={k}><rect x={k * 130 - 20} y={300 + (k % 3) * 40} width={124} height={600} fill={['#F2C8A8', '#E8D0B8', '#D8C0D8'][k % 3]} stroke={INK} strokeWidth={4} />
      <path d={`M${k * 130 - 30} ${300 + (k % 3) * 40} L${k * 130 + 42} ${240 + (k % 3) * 40} L${k * 130 + 114} ${300 + (k % 3) * 40} Z`} fill={['#C86A4A', '#B85A4A', '#8A6AA8'][k % 3]} stroke={INK} strokeWidth={4} />
      {[0, 1].map((cc) => <rect key={cc} x={k * 130 + 4 + cc * 56} y={340 + (k % 3) * 40} width={36} height={46} fill="#FFFFFF" stroke={INK} strokeWidth={3} opacity={0.9} />)}</g>)}
    {/* # LEFT: Bean Stop — small, cosy, close */}
    <g>
      <rect x={20} y={560} width={460} height={760} fill="#F2B8A0" stroke={INK} strokeWidth={7} />
      <rect x={50} y={600} width={400} height={90} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={250} y={666} textAnchor="middle" fill={COFFEE} style={BB(64, 6)}>BEAN STOP</text>
      <path d="M30 720 H470 L490 800 H10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${30 + k * 74} 720 H${67 + k * 74} L${48 + k * 80} 800 H${10 + k * 80} Z`} fill={CORAL} />)}
      <rect x={60} y={840} width={250} height={330} rx={8} fill="#FFE6B0" stroke={INK} strokeWidth={6} />
      <Cup x={130} y={1080} s={0.5} c={CORAL} /><Cup x={210} y={1080} s={0.5} c={CARAMEL} /><circle cx={260} cy={940} r={30} fill="#E8A060" stroke={INK} strokeWidth={4} />
      <rect x={330} y={860} width={120} height={310} rx={8} fill={COFFEE} stroke={INK} strokeWidth={6} /><circle cx={430} cy={1020} r={8} fill={STAR} />
      <g opacity={hiL} ><Glow id={`${id}-hl`} x={250} y={950} r={330} c="#FFE6A0" o={0.5} /></g>
      {/* # A-frame chalk sign */}
      <g transform="translate(410 1320)"><path d="M-60 0 L-40 -170 H40 L60 0" fill="#2A3A34" stroke={INK} strokeWidth={5} /><Cup x={0} y={-60} s={0.35} c={CORAL} />
        <text y={-110} textAnchor="middle" fill="#FFFFFF" style={BB(40)} opacity={prices}>$3.20</text></g>
    </g>
    {/* # RIGHT: the big green star café — further down the street (smaller in perspective) */}
    <g>
      <rect x={560} y={520} width={500} height={800} fill={FOREST} stroke={INK} strokeWidth={7} />
      <circle cx={810} cy={620} r={70} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={810} cy={620} r={56} fill={FOREST2} /><StarShape x={810} y={620} r={40} c={STAR} />
      <rect x={590} y={720} width={440} height={60} rx={10} fill={STAR} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, k) => <StarShape key={k} x={620 + k * 64} y={750} r={18} c="#FFFFFF" />)}
      <rect x={600} y={820} width={420} height={360} rx={8} fill="#FFF0C8" stroke={INK} strokeWidth={6} />
      {[680, 760, 840, 920].map((cx, k) => <Cup key={cx} x={cx} y={1090} s={0.5} c={FOREST2} star />)}
      <path d="M600 980 H1020" stroke={INK} strokeWidth={4} />
      {[650, 970].map((px) => <g key={px}><rect x={px - 30} y={1180} width={60} height={60} fill={CARAMEL} stroke={INK} strokeWidth={4} /><circle cx={px} cy={1150} r={44} fill="#3E9A5A" stroke={INK} strokeWidth={4} /></g>)}
      <g opacity={hiR}><Glow id={`${id}-hr`} x={810} y={950} r={340} c="#C8FFE0" o={0.5} /></g>
      <g transform="translate(700 1320)"><path d="M-60 0 L-40 -170 H40 L60 0" fill="#2A3A34" stroke={INK} strokeWidth={5} /><StarShape x={0} y={-60} r={30} c={STAR} />
        <text y={-110} textAnchor="middle" fill="#FFFFFF" style={BB(40)} opacity={prices}>$4.80</text></g>
    </g>
    {/* # pavement, kerb, road */}
    <rect x={0} y={1320} width={SW} height={360} fill="#E8DCCB" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1320 L${k * 120 - 60} 1680`} stroke="#D2C4B0" strokeWidth={4} />)}
    <rect x={0} y={1680} width={SW} height={30} fill="#B8AC9C" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1710} width={SW} height={210} fill="#7A7A88" />{[0, 1, 2, 3].map((k) => <rect key={k} x={60 + k * 280} y={1800} width={140} height={16} rx={6} fill="#FFFFFF" opacity={0.8} />)}
    <Tree x={520} y={1330} s={0.9} />
    {/* # bike rack + bench */}
    <g transform="translate(560 1660)"><circle cx={-40} cy={-40} r={40} fill="none" stroke={INK} strokeWidth={6} /><circle cx={60} cy={-40} r={40} fill="none" stroke={INK} strokeWidth={6} /><path d="M-40 -40 L0 -100 L60 -40 M0 -100 L30 -100 M-10 -110 H20" stroke={CORAL} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    {walkers && <g><Walker x={980} y={1500} s={0.75} c={LILAC} /><Walker x={140} y={1520} s={0.72} c={TEAL} skin="#A06A44" flip /></g>}
  </g>
)

// ---------------------------------------------------------------- the café interior
// # inside the green star café: menu boards drawn as cups, espresso machine, pastry case, hanging plants + lamps,
// # brick wall, a loyalty poster with stars, counter with card scanner, tip jar, stools
export const Cafe: React.FC<{ id: string; scanner?: number }> = ({ id, scanner = 0 }) => (
  <g>
    <Grad id={id} top="#E8F6EE" bottom="#FFF6E8" h={1300} />
    {/* # brick wall texture */}
    {Array.from({ length: 16 }, (_, r) => Array.from({ length: 9 }, (_, cc) => <rect key={`${r}-${cc}`} x={cc * 130 - (r % 2) * 65} y={200 + r * 50} width={124} height={44} rx={4} fill="#F2E0D0" opacity={0.7} />))}
    {/* # menu boards with drawn drinks */}
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${200 + k * 340} 330)`}><rect x={-150} y={-110} width={300} height={220} rx={10} fill="#22382E" stroke={COFFEE} strokeWidth={10} />
      {[0, 1, 2].map((j) => <g key={j}><Cup x={-90 + j * 90} y={60} s={0.4} c={[FOREST2, CARAMEL, CORAL][(j + k) % 3]} /><StarShape x={-90 + j * 90} y={-70} r={10} c={STAR} o={k === 1 ? 1 : 0.4} /></g>)}</g>)}
    {/* # hanging lamps + plants */}
    {[150, 540, 930].map((x) => <g key={x}><path d={`M${x} 0 V120`} stroke={INK} strokeWidth={4} /><path d={`M${x - 50} 170 Q${x} 110 ${x + 50} 170 Z`} fill={FOREST2} stroke={INK} strokeWidth={5} /><Glow id={`${id}-l${x}`} x={x} y={200} r={180} c="#FFF0B0" o={0.4} /></g>)}
    {[350, 730].map((x) => <g key={x}><path d={`M${x} 0 V70`} stroke={INK} strokeWidth={3} /><path d={`M${x - 36} 70 H${x + 36} L${x + 26} 120 H${x - 26} Z`} fill={CARAMEL} stroke={INK} strokeWidth={4} />{[-40, -10, 20, 45].map((dx) => <path key={dx} d={`M${x + dx * 0.4} 110 Q${x + dx} 170 ${x + dx * 1.2} ${200 + Math.abs(dx)}`} stroke="#3E9A5A" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>)}
    {/* # loyalty poster */}
    <g transform="translate(920 640) rotate(3)"><rect x={-110} y={-140} width={220} height={280} rx={10} fill={STAR} stroke={INK} strokeWidth={6} />
      <Cup x={0} y={60} s={0.6} c={FOREST2} star />{[-60, -20, 20, 60].map((sx) => <StarShape key={sx} x={sx} y={-100} r={16} c="#FFFFFF" />)}</g>
    {/* # back shelf with mugs + beans */}
    <rect x={40} y={620} width={720} height={18} fill={CARAMEL} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${80 + k * 78} 620)`}>{k % 3 === 2 ? <path d="M-24 0 V-70 H24 V0 Z" fill="#8A5A3A" stroke={INK} strokeWidth={4} /> : <g><rect x={-24} y={-46} width={48} height={46} rx={8} fill={['#FFFFFF', MINT, CORAL][k % 3]} stroke={INK} strokeWidth={4} /><path d="M24 -36 q18 0 18 14 q0 14 -18 14" stroke={INK} strokeWidth={4} fill="none" /></g>}</g>)}
    {/* # espresso machine + grinder */}
    <g transform="translate(260 1040)"><rect x={-180} y={-260} width={360} height={260} rx={20} fill="#C8D0D8" stroke={INK} strokeWidth={6} /><rect x={-180} y={-260} width={360} height={60} rx={20} fill="#8A949C" stroke={INK} strokeWidth={6} />
      {[-90, 0, 90].map((gx) => <g key={gx}><rect x={gx - 20} y={-170} width={40} height={60} rx={6} fill="#2A2A34" /><circle cx={gx} cy={-210} r={14} fill={RED} stroke={INK} strokeWidth={3} /></g>)}
      <rect x={-140} y={-60} width={280} height={20} fill="#2A2A34" /></g>
    <g transform="translate(560 1040)"><rect x={-50} y={-200} width={100} height={200} rx={10} fill={COFFEE} stroke={INK} strokeWidth={5} /><path d="M-40 -200 L-60 -280 H60 L40 -200 Z" fill="#DFF4FF" opacity={0.7} stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-250} rx={40} ry={14} fill="#5A3A28" /></g>
    {/* # pastry case */}
    <g transform="translate(860 1040)"><rect x={-170} y={-200} width={340} height={200} rx={14} fill="#DFF4FF" opacity={0.8} stroke={INK} strokeWidth={6} />
      {[-110, -40, 30, 100].map((px, k) => <g key={px}><ellipse cx={px} cy={-130} rx={30} ry={20} fill={['#E8A060', '#C87A3A', PINK, '#E8C060'][k]} stroke={INK} strokeWidth={3} /><ellipse cx={px} cy={-50} rx={30} ry={20} fill={['#C87A3A', PINK, '#E8A060', '#8A5A3A'][k]} stroke={INK} strokeWidth={3} /></g>)}</g>
    {/* # counter */}
    <rect x={0} y={1040} width={SW} height={50} fill={CARAMEL} stroke={INK} strokeWidth={6} />
    <rect x={0} y={1090} width={SW} height={300} fill={FOREST} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${60 + k * 120} 1090 V1390`} stroke={FOREST2} strokeWidth={8} />)}
    {/* # card scanner + tip jar on the counter */}
    <g transform="translate(700 1040)"><rect x={-50} y={-120} width={100} height={120} rx={14} fill="#2A2A34" stroke={INK} strokeWidth={5} /><rect x={-36} y={-104} width={72} height={50} rx={6} fill={scanner > 0 ? '#7AF0A0' : '#4A6A5A'} /><StarShape x={0} y={-30} r={14} c={STAR} />
      {scanner > 0 && <path d="M-60 -150 Q0 -190 60 -150" stroke="#7AF0A0" strokeWidth={8} fill="none" opacity={scanner} />}</g>
    <g transform="translate(420 1040)"><path d="M-36 0 L-40 -90 H40 L36 0 Z" fill="#DFF4FF" opacity={0.8} stroke={INK} strokeWidth={4} /><rect x={-20} y={-50} width={40} height={24} fill="#8ED08A" /></g>
    {/* # floor */}
    <rect x={0} y={1390} width={SW} height={530} fill="#D8B890" />
    {Array.from({ length: 64 }, (_, k) => <rect key={k} x={(k % 8) * 140} y={1390 + Math.floor(k / 8) * 70} width={140} height={70} fill={(k + Math.floor(k / 8)) % 2 ? '#E8CCA8' : '#CFAE84'} />)}
  </g>
)

// ---------------------------------------------------------------- the loyalty app (inside Phone)
// # app screen: green header with star, a progress ring "180 / 200", a free-drink card that glows when near
export const LoyaltyApp: React.FC<{ pts: number; goal?: number; glow?: number; offer?: number; offerKind?: 'oat' | 'pastry' }> = ({ pts, goal = 200, glow = 0, offer = 0, offerKind = 'oat' }) => {
  const W = 560, p = Math.min(1, pts / goal), R = 170
  const arc = (t: number) => { const a = -Math.PI / 2 + t * Math.PI * 2; return [280 + Math.cos(a) * R, 460 + Math.sin(a) * R] }
  const [ex, ey] = arc(p * 0.999)
  return <g>
    <rect width={W} height={200} fill={FOREST} /><StarShape x={280} y={120} r={46} c={STAR} />
    <circle cx={280} cy={460} r={R} fill="none" stroke="#E2E8E4" strokeWidth={34} />
    <path d={`M280 ${460 - R} A${R} ${R} 0 ${p > 0.5 ? 1 : 0} 1 ${ex} ${ey}`} fill="none" stroke={STAR} strokeWidth={34} strokeLinecap="round" />
    <text x={280} y={470} textAnchor="middle" fill={INK} style={BB(110)}>{Math.round(pts)}</text>
    <text x={280} y={540} textAnchor="middle" fill="#7A8A84" style={BB(46)}>/ {goal}</text>
    <g transform="translate(280 820)"><rect x={-220} y={-110} width={440} height={220} rx={30} fill={glow > 0 ? '#FFF6D0' : '#FFFFFF'} stroke={INK} strokeWidth={5} />
      {glow > 0 && <rect x={-220} y={-110} width={440} height={220} rx={30} fill="none" stroke={STAR} strokeWidth={14 * glow} />}
      <Cup x={-110} y={80} s={0.75} c={FOREST2} star /><path d="M20 -40 L60 -60 L100 -40 L100 30 L20 30 Z" fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M60 -60 V30 M20 -10 H100" stroke={STAR} strokeWidth={8} />
      <circle cx={170} cy={-50} r={30} fill={STAR} stroke={INK} strokeWidth={4} /></g>
    {offer > 0 && <g transform={`translate(280 ${lerpN(1200, 240, offer)})`}><rect x={-250} y={-90} width={500} height={180} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-250} y={-90} width={500} height={50} rx={26} fill={CORAL} /><Cup x={-170} y={80} s={0.55} c={offerKind === 'oat' ? CARAMEL : FOREST2} />
      {offerKind === 'pastry' && <ellipse cx={-80} cy={40} rx={40} ry={26} fill="#E8A060" stroke={INK} strokeWidth={4} />}
      <text x={60} y={40} textAnchor="middle" fill={CORAL} style={BB(70)}>-20%</text></g>}
  </g>
}
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t

// ---------------------------------------------------------------- data + business
// # the data room: night city through glass, wall of screens (customer dots map, bar charts, profile cards), desks, plants
export const DataRoom: React.FC<{ id: string; dots?: number; screens?: boolean }> = ({ id, dots = 1, screens = true }) => (
  <g>
    <Grad id={id} top="#1E3A5A" bottom="#3A6A8A" h={1350} />
    {/* # glass wall with city */}
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={760 - (k % 3) * 60} width={120} height={600} fill="#2A4A6A" />)}
    {Array.from({ length: 60 }, (_, k) => <rect key={`w${k}`} x={(k % 8) * 140 + 20 + (Math.floor(k / 8) % 2) * 40} y={800 + Math.floor(k / 8) * 60 - (k % 3) * 20} width={18} height={26} fill="#FFE08A" opacity={(k * 7) % 3 ? 0.8 : 0.3} />)}
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${k * 270 + 135} 600 V1350`} stroke="#5A8AAA" strokeWidth={8} />)}
    {screens && <g>
      {/* # big screen: map of customer dots */}
      <rect x={90} y={160} width={900} height={440} rx={20} fill="#0E2238" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 120 }, (_, k) => <circle key={k} cx={130 + rnd(k, 3) * 820} cy={200 + rnd(k, 7) * 360} r={6 + (k % 4) * 2} fill={[STAR, TEAL, CORAL, MINT][k % 4]} opacity={k / 120 < dots ? 0.85 : 0} />)}
      {Array.from({ length: 14 }, (_, k) => <path key={`l${k}`} d={`M${130 + rnd(k, 3) * 820} ${200 + rnd(k, 7) * 360} Q540 380 ${130 + rnd(k + 40, 3) * 820} ${200 + rnd(k + 40, 7) * 360}`} stroke={TEAL} strokeWidth={2} fill="none" opacity={0.35 * dots} />)}
      {/* # side screens: bars + rings */}
      <rect x={90} y={630} width={420} height={200} rx={14} fill="#0E2238" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={120 + k * 64} y={800 - (40 + k * 22)} width={40} height={40 + k * 22} fill={k === 5 ? STAR : TEAL} />)}
      <rect x={570} y={630} width={420} height={200} rx={14} fill="#0E2238" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((k) => <g key={k}><circle cx={660 + k * 120} cy={730} r={44} fill="none" stroke="#2A4A6A" strokeWidth={14} /><path d={`M${660 + k * 120} 686 A44 44 0 ${k ? 1 : 0} 1 ${660 + k * 120 + (k ? -30 : 44)} ${k ? 762 : 730}`} stroke={[STAR, CORAL, MINT][k]} strokeWidth={14} fill="none" /></g>)}
    </g>}
    {/* # floor + desks */}
    <rect x={0} y={1350} width={SW} height={570} fill="#2A3A4A" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150} 1350 L${k * 150 - 100} 1920`} stroke="#3A4A5A" strokeWidth={3} />)}
    {[180, 900].map((dx) => <g key={dx}><rect x={dx - 150} y={1280} width={300} height={24} rx={6} fill="#E8E4DE" stroke={INK} strokeWidth={5} /><path d={`M${dx - 130} 1304 V1400 M${dx + 130} 1304 V1400`} stroke={INK} strokeWidth={8} />
      <rect x={dx - 80} y={1170} width={160} height={110} rx={10} fill="#0E2238" stroke={INK} strokeWidth={5} /><path d={`M${dx - 60} 1250 L${dx - 20} 1210 L${dx + 20} 1230 L${dx + 60} 1190`} stroke={STAR} strokeWidth={6} fill="none" /></g>)}
    {/* # floor life: a patterned rug, office chairs at the desks, cable runs, a server rack glowing on the left */}
    <ellipse cx={540} cy={1760} rx={520} ry={130} fill="#34506A" stroke={INK} strokeWidth={5} />
    <ellipse cx={540} cy={1760} rx={430} ry={96} fill="none" stroke={TEAL} strokeWidth={6} strokeDasharray="30 18" opacity={0.7} />
    {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={180 + k * 80} cy={1760 + (k % 2 ? 20 : -20)} r={8} fill={STAR} opacity={0.6} />)}
    {[180, 900].map((dx) => <g key={`ch${dx}`} transform={`translate(${dx} 1460)`}><rect x={-50} y={-110} width={100} height={90} rx={20} fill="#3A4A5A" stroke={INK} strokeWidth={4} /><rect x={-56} y={-26} width={112} height={26} rx={10} fill="#3A4A5A" stroke={INK} strokeWidth={4} /><path d="M0 0 V50 M-40 60 L40 60" stroke={INK} strokeWidth={6} /><circle cx={-40} cy={64} r={7} fill={INK} /><circle cx={40} cy={64} r={7} fill={INK} /></g>)}
    <g transform="translate(40 1600)"><rect x={-30} y={-300} width={90} height={300} rx={8} fill="#1A2A3A" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-18} y={-284 + k * 34} width={66} height={22} rx={4} fill="#2A3A4A" /><circle cx={38} cy={-273 + k * 34} r={4} fill={k % 3 ? TEAL : STAR} /></g>)}</g>
    <path d="M60 1600 Q300 1640 540 1630 T1080 1650" stroke="#1A2A3A" strokeWidth={8} fill="none" />
    <g transform="translate(1030 1360)"><path d="M-30 0 L-24 -60 H24 L30 0 Z" fill={CARAMEL} stroke={INK} strokeWidth={4} />{[-50, -20, 10, 40].map((a) => <path key={a} d={`M0 -60 Q${a} -140 ${a * 1.6} -180`} stroke="#3E9A5A" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
  </g>
)
// # a data card that floats: icon kind + small label strip (cup / clock / calendar / heart / pastry)
export const DataCard: React.FC<{ x: number; y: number; s?: number; kind: 'cup' | 'clock' | 'calendar' | 'heart' | 'pastry'; o?: number; r?: number }> = ({ x, y, s = 1, kind, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-110} width={220} height={220} rx={28} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-110} y={-110} width={220} height={44} rx={28} fill={TEAL} />
    {kind === 'cup' && <Cup x={0} y={80} s={0.7} c={CARAMEL} />}
    {kind === 'clock' && <g transform="translate(0 16)"><circle r={62} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M0 0 V-42 M0 0 L30 18" stroke={CORAL} strokeWidth={8} strokeLinecap="round" /></g>}
    {kind === 'calendar' && <g transform="translate(0 16)"><rect x={-66} y={-56} width={132} height={120} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-66} y={-56} width={132} height={30} rx={10} fill={CORAL} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-56 + (k % 4) * 30} y={-18 + Math.floor(k / 4) * 26} width={22} height={18} fill={k % 3 === 0 ? STAR : '#E2E8E4'} />)}</g>}
    {kind === 'heart' && <g transform="translate(0 20)"><path d="M0 50 Q-80 -10 -50 -50 Q-20 -76 0 -40 Q20 -76 50 -50 Q80 -10 0 50 Z" fill={PINK} stroke={INK} strokeWidth={5} /><Cup x={0} y={30} s={0.4} c={CARAMEL} /></g>}
    {kind === 'pastry' && <g transform="translate(0 30)"><path d="M-70 10 Q-60 -50 0 -54 Q60 -50 70 10 Q40 30 0 26 Q-40 30 -70 10 Z" fill="#E8A060" stroke={INK} strokeWidth={5} /><path d="M-40 -30 Q-30 0 -36 18 M0 -50 V20 M40 -30 Q30 0 36 18" stroke="#B8763A" strokeWidth={5} fill="none" /></g>}
  </g>
)
// # a sneaker store: shoe wall, benches, mirrors, a till; the members' green bag vs plain bag
export const SneakerStore: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#F2F2F6" bottom="#FFFFFF" h={1350} />
    {/* # shoe wall: lit shelves with sneakers */}
    {Array.from({ length: 5 }, (_, r) => <g key={r}><rect x={60} y={200 + r * 170} width={960} height={14} fill="#C8CCD6" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${140 + k * 160} ${200 + r * 170})`}><path d="M-56 0 Q-58 -40 -30 -46 L10 -50 Q30 -70 50 -50 Q66 -30 60 0 Z" fill={[CORAL, TEAL, STAR, LILAC, '#FFFFFF', GREEN][(k + r) % 6]} stroke={INK} strokeWidth={4} /><path d="M-56 -8 H60" stroke="#FFFFFF" strokeWidth={8} /><path d="M-20 -30 L20 -36" stroke={INK} strokeWidth={4} /></g>)}</g>)}
    <Glow id={`${id}-wall`} x={540} y={560} r={600} c="#FFFFFF" o={0.4} />
    {/* # mirror + bench + till */}
    <rect x={40} y={1080} width={160} height={260} rx={10} fill="#DFF4FF" stroke={INK} strokeWidth={6} /><path d="M70 1300 L170 1120" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />
    <rect x={300} y={1240} width={480} height={50} rx={14} fill={CARAMEL} stroke={INK} strokeWidth={5} /><path d="M340 1290 V1350 M740 1290 V1350" stroke={INK} strokeWidth={8} />
    {[380, 540, 700].map((bx, k) => <g key={bx}><rect x={bx - 50} y={1170} width={100} height={70} rx={8} fill={['#E8E4DE', CORAL, '#FFFFFF'][k]} stroke={INK} strokeWidth={4} /><path d={`M${bx - 50} 1190 H${bx + 50}`} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={860} y={1100} width={180} height={240} rx={10} fill="#2A2A34" stroke={INK} strokeWidth={6} /><rect x={890} y={1060} width={120} height={60} rx={8} fill="#0E2238" stroke={INK} strokeWidth={4} />
    <rect x={0} y={1350} width={SW} height={570} fill="#D8D8E0" />{Array.from({ length: 64 }, (_, k) => <rect key={k} x={(k % 8) * 140} y={1350 + Math.floor(k / 8) * 72} width={138} height={70} fill={(k + Math.floor(k / 8)) % 2 ? '#E2E2EA' : '#CED0DA'} />)}
  </g>
)
// # a shopping bag
export const Bag: React.FC<{ x: number; y: number; s?: number; c?: string; star?: boolean; r?: number }> = ({ x, y, s = 1, c = GREEN, star, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30 -130 Q-30 -180 0 -180 Q30 -180 30 -130" stroke={INK} strokeWidth={8} fill="none" />
    <path d="M-80 -130 H80 L90 0 H-90 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />{star && <StarShape x={0} y={-64} r={30} c={STAR} />}
  </g>
)
// # a glass jar of stars, fill 0..1 with a goal line + free drink at the top
export const StarJar: React.FC<{ x: number; y: number; s?: number; fill?: number }> = ({ x, y, s = 1, fill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: Math.round(fill * 40) }, (_, k) => <StarShape key={k} x={-120 + (k % 7) * 40 + (Math.floor(k / 7) % 2) * 20} y={-30 - Math.floor(k / 7) * 46} r={22} c={STAR} rot={k * 23} />)}
    <path d="M-160 -360 Q-170 -20 -150 0 H150 Q170 -20 160 -360 Z" fill="#DFF4FF" opacity={0.35} stroke={INK} strokeWidth={7} />
    <rect x={-170} y={-390} width={340} height={40} rx={14} fill={CARAMEL} stroke={INK} strokeWidth={6} />
    <path d="M-170 -300 H170" stroke={CORAL} strokeWidth={6} strokeDasharray="20 10" />
    <Cup x={240} y={-260} s={0.7} c={FOREST2} star />
  </g>
)
