// ============================================================
// STORY SHORT REDO — "Why Free Trials Ask for Your Card" (2026-11-24, job 20261124-0658). "You" story.
// Cast: our usual hero as YOU (owner 2026-12-02 "we will use our usual characters"; v1 used a one-off youFT), resFT (newspaper researcher), rdA/rdB (readers), ftcL (FTC lawyer).
// Fresh sets (r82/r83): your living room, phone UIs, a kitchen with a fridge note, a marketing office, a newspaper
// newsroom + print hall, an experiment lab with two doors, a subscription machine, a scoreboard, a reader's flat,
// a turnstile, a card machine, a maze of cancel buttons, the FTC building, a press room, a Greek scroll, a survey hall.
// Still camera except two beats. ≤ 2 SFX. Motion only on cues. Nothing covers anything; props never pile up.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, camAt, Shot, walking, LightPool, Rays, Grade, Tag, Crowd, type At } from '../story/kit'
import { getPose } from '../../rig/pose'

const SW = 1080, SH = 1920
const INK = '#1E1A22'
const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
// # seated legs: knees out, short (foreshortened) thighs, shins hanging over the cushion edge
const SIT_LEGS = { rl: { ...getPose('sit').rl, hip: -24, knee: 26, up: 0.42, lo: 0.96 }, ll: { ...getPose('sit').ll, hip: 24, knee: -26, up: 0.42, lo: 0.96 } }
const sit = (id: string, extra: object = {}) => ({ ...getPose(id), ...SIT_LEGS, ...extra })
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const TEAL = '#2EA898', CORAL = '#E8685A', GOLD = '#F2B83A'

// ------------------------------------------------------------ shared sets + props
const Sky: React.FC<{ id: string; top: string; bottom: string; h?: number }> = ({ id, top, bottom, h = SH }) => (
  <g><defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs><rect width={SW} height={h} fill={`url(#${id}-sky)`} /></g>
)
const City: React.FC<{ y: number; c?: [string, string]; win?: string; lit?: number; h?: number; seed?: number }> = ({ y, c = ['#C8D8E8', '#B8CADC'], win = '#FFFFFF', lit = 0.1, h = 1, seed = 0 }) => (
  <g>{Array.from({ length: 12 }, (_, k) => { const bw = 80 + Math.floor(rnd(k + seed) * 60), bh = (160 + rnd(k * 3 + seed) * 300) * h, bx = k * 92 - 20
    return <g key={k}><rect x={bx} y={y - bh} width={bw} height={bh} fill={c[k % 2]} />{Array.from({ length: Math.floor(bh / 40) * 3 }, (_, w) => rnd(w * 7 + k * 13 + seed) < lit && <rect key={w} x={bx + 10 + (w % 3) * (bw - 20) / 3} y={y - bh + 14 + Math.floor(w / 3) * 40} width={(bw - 20) / 3 - 8} height={20} rx={2} fill={win} opacity={0.85} />)}</g> })}</g>
)
const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" /><rect x={-56} y={-108} width={112} height={18} rx={6} fill="#D8683E" />
    {[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill={rr % 2 ? '#3FA06A' : '#2E8A56'} transform={`rotate(${rr} 0 -96)`} />)}</g>
)
const Floor: React.FC<{ y: number; a?: string; b?: string }> = ({ y, a = '#C88A5A', b = '#B07648' }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={0} y={y + 12 + k * 46 * (1 + k * 0.12)} width={SW} height={5} fill={b} />)}</g>
)
// # a smartphone (screen 300x580 centred)
const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-170} y={-320} width={340} height={640} rx={44} fill="#1A1A20" /><rect x={-150} y={-290} width={300} height={580} rx={28} fill="#FFFFFF" />
    <rect x={-40} y={-306} width={80} height={10} rx={5} fill="#3A3A42" />{children}</g>
)
// # a bank card
const Card: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-160} y={-100} width={320} height={200} rx={22} fill="#2A4A8A" /><rect x={-160} y={-60} width={320} height={34} fill="#1A2A5A" />
    <rect x={-130} y={-10} width={60} height={44} rx={8} fill={GOLD} /><text x={-130} y={74} fill="#FFFFFF" style={IN(26, 700)}>•••• 4821</text><circle cx={100} cy={60} r={22} fill="#E8685A" opacity={0.9} /><circle cx={124} cy={60} r={22} fill={GOLD} opacity={0.9} /></g>
)
// # your living room v2 (2026-12-02, owner: "rich and detail dense beautifully polished"): dotted wallpaper + moulding,
// # curtained window onto the city, a gallery wall of frames, a book shelf with a plant, lamp glow, a sofa with cushions +
// # a knitted throw, a side table with a mug and the TV remote, a patterned rug, a floor plant and a speaker
const Living: React.FC<{ id: string; night?: boolean }> = ({ id, night }) => {
  const wall = night ? '#5A4A6A' : '#F2C8A0', wall2 = night ? '#524262' : '#EABE94'
  return <g>
    <rect width={SW} height={1340} fill={wall} />
    {Array.from({ length: 14 }, (_, r) => Array.from({ length: 10 }, (_, k) => <circle key={`${r}-${k}`} cx={k * 120 + (r % 2) * 60 + 20} cy={r * 90 + 40} r={7} fill={wall2} />))}
    <rect x={0} y={0} width={SW} height={30} fill="#FFF6EA" opacity={night ? 0.4 : 1} /><rect x={0} y={30} width={SW} height={8} fill="#000" opacity={0.08} />
    <rect x={0} y={1000} width={SW} height={340} fill={night ? '#4A3C5A' : '#F7E2CC'} /><rect x={0} y={990} width={SW} height={16} fill="#FFFFFF" opacity={night ? 0.4 : 1} />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={30 + k * 180} y={1030} width={150} height={280} rx={6} fill="none" stroke={night ? '#5A4A6A' : '#EBCDB0'} strokeWidth={5} />)}
    {/* # window with curtains + rod, the city outside, a sill with a candle */}
    <rect x={620} y={220} width={380} height={460} rx={8} fill="#FFFFFF" /><rect x={640} y={240} width={340} height={420} fill={night ? '#1E2A4A' : '#9AD6F2'} />
    {night && Array.from({ length: 14 }, (_, k) => <circle key={k} cx={660 + (k * 53) % 320} cy={260 + (k * 37) % 160} r={2.5} fill="#FFFFFF" opacity={0.8} />)}
    <City y={660} c={night ? ['#2A3A5A', '#24324E'] : ['#E8C8B0', '#D8B49A']} win="#FFD8A0" lit={night ? 0.5 : 0} seed={3} h={0.6} />
    <path d="M810 240 V660 M640 450 H980" stroke="#FFFFFF" strokeWidth={8} />
    <rect x={600} y={676} width={420} height={22} rx={6} fill="#FFFFFF" /><g transform="translate(940 676)"><rect x={-14} y={-40} width={28} height={40} fill="#FFF6E0" /><path d="M0 -40 q-8 -14 0 -26 q8 12 0 26" fill="#FFB84A" /></g>
    <path d="M580 200 H1040" stroke="#7A5A3A" strokeWidth={12} strokeLinecap="round" />
    <path d="M590 206 Q560 440 600 700 L650 700 Q620 440 640 206 Z" fill={night ? '#3A6A8A' : '#2EA898'} /><path d="M1030 206 Q1060 440 1020 700 L970 700 Q1000 440 980 206 Z" fill={night ? '#3A6A8A' : '#2EA898'} />
    {[600, 1000].map((cx, k) => <path key={k} d={`M${cx + (k ? 8 : 12)} 210 Q${cx + (k ? -10 : 30)} 450 ${cx + (k ? 4 : 20)} 696`} stroke={night ? '#2A5A7A' : '#1E8478'} strokeWidth={5} fill="none" />)}
    {!night && <Rays id={`${id}-r`} x={640} y={240} angle={-22} len={1300} color="#FFF4D8" o={0.14} />}
    {/* # gallery wall */}
    <rect x={60} y={240} width={220} height={170} rx={6} fill="#C8A04A" /><rect x={72} y={252} width={196} height={146} fill="#7AB8D8" /><path d="M72 360 Q160 300 268 350 L268 398 L72 398 Z" fill="#5A9A6A" /><circle cx={230} cy={290} r={16} fill="#FFE6A0" />
    <rect x={300} y={240} width={110} height={140} fill="#FFFFFF" stroke="#3A3A42" strokeWidth={7} /><circle cx={355} cy={310} r={30} fill={CORAL} opacity={0.8} />
    <rect x={430} y={250} width={130} height={100} fill="#FFFFFF" stroke="#8A5A34" strokeWidth={7} /><path d="M440 330 l30 -40 l25 25 l20 -20 l35 35 Z" fill={TEAL} />
    {/* # book shelf + plant */}
    <rect x={320} y={480} width={240} height={14} fill="#8A5A34" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={330 + k * 30} y={406 + (k % 2) * 12} width={24} height={74 - (k % 2) * 12} rx={3} fill={['#E8685A', '#2EA898', GOLD, '#8AA8E8'][k % 4]} />)}
    <g transform="translate(530 480)"><path d="M-18 0 L18 0 L14 -30 L-14 -30 Z" fill="#F4EEDF" /><path d="M0 -30 q-20 -30 -6 -54 M0 -30 q18 -26 10 -50" stroke="#3FA06A" strokeWidth={7} fill="none" /></g>
    <g transform="translate(80 1340)"><rect x={-8} y={-560} width={16} height={560} fill="#4A4A52" /><path d="M-70 -620 L70 -620 L50 -540 L-50 -540 Z" fill="#F4E0B0" /><LightPool id={`${id}-lamp`} x={0} y={-500} rx={260} ry={220} color="#FFE6A0" o={night ? 0.6 : 0.4} /></g>
    <Floor y={1340} a="#C8935E" b="#B07D4C" />
    <rect x={0} y={1340} width={SW} height={20} fill="#000" opacity={0.08} />
    {/* # patterned rug */}
    <ellipse cx={540} cy={1700} rx={470} ry={96} fill="#000" opacity={0.08} />
    <ellipse cx={540} cy={1700} rx={460} ry={90} fill={CORAL} opacity={0.8} /><ellipse cx={540} cy={1700} rx={390} ry={70} fill="none" stroke="#FFF2E0" strokeWidth={8} strokeDasharray="22 16" /><ellipse cx={540} cy={1700} rx={300} ry={50} fill="none" stroke={GOLD} strokeWidth={10} />
    {/* # sofa back with cushions + throw */}
    <rect x={160} y={1030} width={760} height={320} rx={60} fill="#5A8AA8" /><rect x={180} y={1050} width={720} height={30} rx={15} fill="#6E9EBC" />
    <rect x={220} y={1110} width={170} height={150} rx={40} fill={GOLD} transform="rotate(-8 305 1185)" /><rect x={700} y={1110} width={170} height={150} rx={40} fill={CORAL} transform="rotate(8 785 1185)" />
    <path d="M820 1060 Q880 1150 840 1300 L900 1300 Q920 1160 880 1060 Z" fill="#F4EEDF" />{[0, 1, 2].map((k) => <path key={k} d={`M${830 + k * 18} 1080 v200`} stroke="#E0D4BE" strokeWidth={5} />)}
    {/* # side table with a mug + remote, speaker, floor plant */}
    <g transform="translate(1010 1500)"><rect x={-60} y={-140} width={120} height={14} rx={7} fill="#8A5A34" /><rect x={-6} y={-126} width={12} height={126} fill="#6A4224" /><rect x={-36} y={-180} width={40} height={40} rx={6} fill="#FFFFFF" /><path d="M4 -170 q16 0 16 14 q0 14 -16 14" stroke="#FFFFFF" strokeWidth={6} fill="none" /><rect x={10} y={-152} width={36} height={12} rx={5} fill="#2A2A30" /></g>
    <Plant x={1000} y={1340} s={0.9} />
  </g>
}
// # the seat cushion + its front panel sit BEHIND the person, so legs hang over the front edge (owner 2026-11-24: "no legs" on the sofa)
const SofaSeat: React.FC = () => <g><rect x={130} y={1268} width={820} height={172} rx={40} fill="#6A9AB8" /><rect x={150} y={1268} width={780} height={22} rx={11} fill="#7EAECA" /><ellipse cx={540} cy={1446} rx={420} ry={14} fill="#000" opacity={0.18} /></g>
// # only the two arm rests stay in front of the person
const SofaFront: React.FC = () => <g><rect x={110} y={1130} width={110} height={330} rx={40} fill="#5A8AA8" /><rect x={860} y={1130} width={110} height={330} rx={40} fill="#5A8AA8" /></g>
// # an office v2: glass wall onto the city, ceiling lights, a row of desks with monitors + chairs, plants, a pinboard
// # of sticky notes, colleagues working in the background, carpet tiles
const Office: React.FC<{ id: string; c?: string }> = ({ id, c = '#E8EEF2' }) => (
  <g>
    <rect width={SW} height={1340} fill={c} />{Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={60 + k * 170} y={100} width={120} height={18} rx={6} fill="#FFFFFF" /><path d={`M${60 + k * 170} 118 L${20 + k * 170} 300 L${220 + k * 170} 300 L${180 + k * 170} 118 Z`} fill="#FFFFFF" opacity={0.12} /></g>)}
    <rect x={0} y={200} width={SW} height={600} fill="#CDE8F4" opacity={0.6} />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 170} y={200} width={10} height={600} fill="#9AB0C0" />)}
    <City y={800} c={['#C8D8E8', '#B8CADC']} seed={9} h={0.9} win="#FFFFFF" lit={0.25} />
    {[[120, 260], [900, 320]].map(([px, py], k) => <path key={k} d={`M${px} ${py} l60 120`} stroke="#FFFFFF" strokeWidth={14} opacity={0.35} />)}
    <rect x={0} y={800} width={SW} height={540} fill={c} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={820 + k * 64} width={SW} height={3} fill="#000" opacity={0.04} />)}
    {/* # background desks with monitors, chairs and a colleague or two */}
    {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${135 + k * 270} 1180)`}>
      <rect x={-110} y={0} width={220} height={16} fill="#D8DCE2" stroke="#9AA4B0" strokeWidth={3} /><rect x={-100} y={16} width={10} height={160} fill="#9AA4B0" /><rect x={90} y={16} width={10} height={160} fill="#9AA4B0" />
      <rect x={-60} y={-90} width={120} height={80} rx={6} fill="#2A2E36" /><rect x={-52} y={-82} width={104} height={64} fill={['#8AB8E8', '#9AD0A0', '#F2C88A', '#C8A8F0'][k]} /><rect x={-8} y={-10} width={16} height={12} fill="#2A2E36" />
      <rect x={70} y={-40} width={24} height={40} rx={4} fill="#FFFFFF" />{k % 2 === 0 && <Plant x={-80} y={0} s={0.3} />}</g>)}
    {/* # pinboard with sticky notes */}
    <rect x={40} y={860} width={200} height={140} rx={6} fill="#C8A47A" stroke="#8A6A4A" strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={56 + (k % 3) * 60} y={876 + Math.floor(k / 3) * 60} width={46} height={46} fill={['#FFE07A', '#FF9A8A', '#9AE0C8'][k % 3]} transform={`rotate(${(k % 2 ? 4 : -5)} ${79 + (k % 3) * 60} ${899 + Math.floor(k / 3) * 60})`} />)}
    <Plant x={1020} y={1340} s={0.9} />
    <LightPool id={`${id}-l`} x={540} y={600} rx={600} ry={420} color="#FFFFFF" o={0.3} />
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#B8BCC4" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={1360 + k * 70} width={SW} height={4} fill="#A8ACB4" />)}{Array.from({ length: 9 }, (_, k) => <rect key={`v${k}`} x={k * 135} y={1340} width={4} height={SH - 1340} fill="#A8ACB4" />)}
  </g>
)
const People: React.FC<{ n: number; x0: number; x1: number; y: number; s?: number; o?: number }> = ({ n, x0, x1, y, s = 1, o = 0.9 }) => (
  <Crowd n={n} x0={x0} x1={x1} y={y} s={s} colors={['#5A6A8A', '#8A5A4A', '#4A7A5A', '#7A6A9A', '#9A7A4A']} o={o} />
)
const Bar: React.FC<{ x: number; base: number; h: number; w?: number; c: string; label: string; value?: string }> = ({ x, base, h, w = 200, c, label, value }) => (
  <g><rect x={x - w / 2} y={base - h} width={w} height={h} rx={8} fill={c} stroke={INK} strokeWidth={4} />
    <text x={x} y={base + 56} textAnchor="middle" fill={INK} style={BB(40, 4)}>{label}</text>{value && <text x={x} y={base - h - 20} textAnchor="middle" fill={INK} style={BB(56)}>{value}</text>}</g>
)

// # mall corridor v2: skylight, shop fronts with signs + window displays, hanging banners, an escalator, a kiosk,
// # benches + planters, distant shoppers, a polished tiled floor with reflections
const Mall: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={1340} fill="#F2EEE8" />
    <path d="M0 0 H1080 V60 H0 Z" fill="#CDE8F4" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={0} width={8} height={60} fill="#B8C4CC" />)}
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 + k * 170} y={70} width={120} height={18} rx={6} fill="#FFFDF0" />)}
    {[[0, '#E8685A', 'BOOKS'], [360, '#2EA898', 'PHONES'], [720, '#F2B83A', 'COFFEE']].map(([x, c, t], k) => <g key={k} transform={`translate(${x} 0)`}>
      <rect x={20} y={140} width={320} height={70} rx={8} fill={c as string} /><text x={180} y={190} textAnchor="middle" fill="#FFFFFF" style={BB(44, 6)}>{t as string}</text>
      <rect x={30} y={220} width={300} height={420} fill="#CDE8F4" opacity={0.7} stroke="#B8C4CC" strokeWidth={6} />
      {Array.from({ length: 6 }, (_, j) => <rect key={j} x={50 + (j % 3) * 90} y={260 + Math.floor(j / 3) * 160} width={70} height={110} rx={6} fill={[c as string, '#FFFFFF', '#8AA8E8'][j % 3]} opacity={0.8} />)}
      <path d="M40 230 L120 630" stroke="#FFFFFF" strokeWidth={12} opacity={0.4} /><path d="M20 210 h320 l-20 30 h-280 Z" fill={c as string} opacity={0.5} /></g>)}
    {[[200, '#E8685A'], [880, '#2EA898']].map(([bx, bc], k) => <g key={k}><path d={`M${bx} 88 V720`} stroke="#B8C0CA" strokeWidth={3} /><path d={`M${(bx as number) - 40} 720 h80 v120 l-40 -24 l-40 24 Z`} fill={bc as string} opacity={0.9} /></g>)}
    <rect x={0} y={660} width={SW} height={30} fill="#E0D8CC" /><rect x={0} y={690} width={SW} height={650} fill="#ECE6DC" />
    {/* # lower floor: a row of shop fronts with window displays (shoes, lamps, bags, plants), set back + softened */}
    <g opacity={0.8}>{[0, 1, 2, 3].map((k) => { const x = 20 + k * 265
      return <g key={k}><rect x={x} y={760} width={245} height={380} fill="#DDEEF6" stroke="#C4CCD4" strokeWidth={5} /><rect x={x} y={740} width={245} height={30} fill={['#C8A8F0', '#9AD0A0', '#F2C88A', '#8AB8E8'][k]} />
        <rect x={x + 10} y={1040} width={225} height={14} fill="#C8CED6" />
        {k === 0 && [0, 1, 2].map((j) => <path key={j} d={`M${x + 30 + j * 70} 1040 l0 -26 q30 -6 46 14 l0 12 Z`} fill={['#E8685A', '#2A4A8A', GOLD][j]} />)}
        {k === 1 && [0, 1].map((j) => <g key={j}><rect x={x + 60 + j * 100} y={900} width={6} height={140} fill="#5A6270" /><path d={`M${x + 33 + j * 100} 900 h60 l-10 -50 h-40 Z`} fill="#FFF2C8" stroke="#C8B88A" strokeWidth={3} /></g>)}
        {k === 2 && [0, 1, 2].map((j) => <g key={j}><rect x={x + 30 + j * 70} y={990 - j * 10} width={56} height={50 + j * 10} rx={8} fill={['#C8643A', '#8A5A34', CORAL][j]} /><path d={`M${x + 42 + j * 70} ${990 - j * 10} q16 -24 32 0`} stroke="#5A3A24" strokeWidth={4} fill="none" /></g>)}
        {k === 3 && [0, 1, 2].map((j) => <g key={j}><rect x={x + 40 + j * 66} y={1000} width={40} height={40} fill="#C2552E" /><circle cx={x + 60 + j * 66} cy={980} r={26} fill={j % 2 ? '#3FA06A' : '#2E8A56'} /></g>)}
        <path d={`M${x + 20} 780 L${x + 80} 1030`} stroke="#FFFFFF" strokeWidth={10} opacity={0.5} /></g> })}</g>
    <rect x={0} y={1140} width={SW} height={200} fill="#E8E2D8" />
    <Crowd n={7} x0={60} x1={1020} y={1250} s={0.5} colors={['#C8A890', '#9AB0C8', '#B8C8A0', '#D8B0B8']} o={0.6} />
    {[300, 780].map((bx) => <g key={bx} transform={`translate(${bx} 1300)`}><rect x={-80} y={-30} width={160} height={14} rx={4} fill="#8A6A4A" /><rect x={-80} y={-60} width={160} height={10} rx={4} fill="#8A6A4A" /><rect x={-70} y={-16} width={8} height={30} fill="#5A6270" /><rect x={62} y={-16} width={8} height={30} fill="#5A6270" /></g>)}
    {[[150, 1340], [930, 1340]].map(([px, py], k) => <g key={k}><rect x={px - 70} y={py - 90} width={140} height={90} rx={10} fill="#D8CEC0" stroke="#B8AE9E" strokeWidth={4} /><circle cx={px - 30} cy={py - 120} r={46} fill="#3FA06A" /><circle cx={px + 26} cy={py - 140} r={50} fill="#2E8A56" /></g>)}
    <LightPool id={`${id}-ml`} x={540} y={500} rx={640} ry={420} color="#FFFFFF" o={0.35} />
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#E0DCD4" />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 110 - 120} ${SH} L${300 + k * 50} 1340`} stroke="#D0CAC0" strokeWidth={4} />)}
    {[1360, 1460, 1600, 1780].map((y) => <rect key={y} x={0} y={y} width={SW} height={4} fill="#D0CAC0" />)}
    <path d="M140 1350 L100 1920 L260 1920 L230 1350 Z" fill="#FFFFFF" opacity={0.25} /><path d="M860 1350 L840 1920 L1000 1920 L950 1350 Z" fill="#FFFFFF" opacity={0.25} />
  </g>
)
// # a dark office at night behind the screen shots (window city, desk lamps, monitors)
const NightOffice: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#1A2030" />
    <rect x={40} y={60} width={1000} height={160} rx={8} fill="#141A28" /><City y={220} c={['#2A3448', '#24304A']} win="#FFD98A" lit={0.5} seed={22} h={0.5} />
    <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#242C3E" />
    {[160, 920].map((lx) => <g key={lx}><rect x={lx - 6} y={1180} width={12} height={160} fill="#3A3A42" /><path d={`M${lx - 50} 1180 L${lx + 50} 1180 L${lx + 30} 1130 L${lx - 30} 1130 Z`} fill="#F4E0B0" /><LightPool id={`${id}-${lx}`} x={lx} y={1300} rx={200} ry={120} color="#FFD8A0" o={0.45} /></g>)}
    {[300, 780].map((mx) => <g key={mx}><rect x={mx - 90} y={1200} width={180} height={110} rx={6} fill="#10141C" stroke="#3A4250" strokeWidth={4} /><rect x={mx - 80} y={1210} width={160} height={90} fill="#2A3A50" /><rect x={mx - 10} y={1310} width={20} height={30} fill="#3A4250" /></g>)}
    <rect x={0} y={1340} width={SW} height={40} fill="#3A4250" />
  </g>
)
// ------------------------------------------------------------ v2 one-off sets (2026-12-02, dense + polished)
// # a kitchen: upper + lower cabinets, a tiled backsplash, a window with a plant, kettle, toaster, fruit bowl, hanging pans
const Kitchen: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={1340} fill="#E8F0F2" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 14 }, (_, k) => <rect key={`${r}-${k}`} x={k * 80 + (r % 2) * 40 - 40} y={600 + r * 40} width={76} height={36} rx={4} fill={(r + k) % 4 ? '#DCEAEE' : '#C8E0E6'} />))}
    <rect x={460} y={80} width={620} height={300} fill="#F4F6F8" stroke="#C8D0D8" strokeWidth={6} />{[0, 1, 2].map((k) => <g key={k}><rect x={480 + k * 200} y={100} width={180} height={260} rx={6} fill="#FFFFFF" stroke="#C8D0D8" strokeWidth={4} /><rect x={560 + k * 200} y={320} width={24} height={10} rx={5} fill="#9AA4B0" /></g>)}
    <path d="M520 420 H1000" stroke="#5A6270" strokeWidth={8} />{[[580, '#3A3E48'], [700, '#C8643A'], [820, '#3A3E48']].map(([px, pc], k) => <g key={k}><path d={`M${px} 420 v30`} stroke="#5A6270" strokeWidth={5} /><circle cx={px as number} cy={490} r={38} fill={pc as string} stroke={INK} strokeWidth={4} /><rect x={(px as number) - 4} y={450} width={8} height={10} fill="#5A6270" /></g>)}
    <g transform="translate(700 760)"><rect x={-40} y={-70} width={80} height={70} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><rect x={60} y={-90} width={90} height={90} rx={12} fill="#C8CED6" stroke={INK} strokeWidth={3} /><rect x={74} y={-104} width={20} height={14} fill="#3A3E48" /><rect x={112} y={-104} width={20} height={14} fill="#3A3E48" /></g>
    <g transform="translate(950 790)"><ellipse cx={0} cy={0} rx={70} ry={20} fill="#C8643A" stroke={INK} strokeWidth={3} />{[[-30, -20, '#E8685A'], [10, -26, GOLD], [36, -14, '#7AB86A'], [-6, -40, '#E8685A']].map(([fx, fy, fc], k) => <circle key={k} cx={fx as number} cy={fy as number} r={20} fill={fc as string} stroke={INK} strokeWidth={2} />)}</g>
    <LightPool id={`${id}-l`} x={820} y={700} rx={400} ry={300} color="#FFFFFF" o={0.3} />
  </g>
)
// # a cosy reader's flat: striped wallpaper, a tall bookcase, framed poster, a floor lamp, a window with blinds, a rug
const Flat: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={1340} fill="#E8DCD0" />{Array.from({ length: 18 }, (_, k) => <rect key={k} x={k * 60} y={0} width={30} height={1340} fill="#E2D2C4" />)}
    <rect x={600} y={220} width={420} height={480} rx={8} fill="#FFFFFF" /><rect x={620} y={240} width={380} height={440} fill="#9AD6F2" /><City y={680} c={['#E8C8B0', '#D8B49A']} seed={5} h={0.6} />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={620} y={240 + k * 22} width={380} height={10} fill="#F4F0E8" opacity={0.9} />)}
    <g transform="translate(70 1340)"><rect x={-70} y={-900} width={240} height={900} fill="#8A5A34" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={-60} y={-880 + r * 175} width={220} height={12} fill="#6A4224" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-54 + k * 34} y={-868 + r * 175 - 110 + (k % 3) * 12} width={28} height={110 - (k % 3) * 12} rx={3} fill={['#E8685A', TEAL, GOLD, '#8AA8E8', '#C8A8F0', '#9AD0A0'][(k + r) % 6]} />)}</g>)}</g>
    <rect x={330} y={300} width={200} height={260} fill="#FFFFFF" stroke="#2A2A30" strokeWidth={8} /><circle cx={430} cy={400} r={60} fill={GOLD} /><path d="M350 540 l60 -80 l40 50 l30 -30 l40 60 Z" fill={TEAL} />
    <g transform="translate(560 1340)"><rect x={-6} y={-520} width={12} height={520} fill="#3A3A42" /><path d="M-60 -580 L60 -580 L44 -510 L-44 -510 Z" fill="#F4E0B0" /><LightPool id={`${id}-fl`} x={0} y={-460} rx={220} ry={180} color="#FFE6A0" o={0.4} /></g>
  </g>
)
// # a home study wall: corkboard of bills + notes, a shelf with box files, a desk lamp, a window with a cactus
const Study: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={1340} fill="#F2E6D4" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1340} fill="#E6D8C2" />)}
    <rect x={60} y={500} width={960} height={520} rx={10} fill="#C8A47A" stroke="#8A6A4A" strokeWidth={10} />{Array.from({ length: 60 }, (_, k) => <circle key={k} cx={80 + (k * 97) % 920} cy={520 + (k * 61) % 480} r={3} fill="#A8845A" />)}
    {[[120, 960, '#FFE07A'], [960, 940, '#9AE0C8'], [940, 560, '#FF9A8A']].map(([nx, ny, nc], k) => <rect key={k} x={(nx as number) - 40} y={(ny as number) - 40} width={80} height={80} fill={nc as string} transform={`rotate(${k * 6 - 6} ${nx} ${ny})`} />)}
    <rect x={80} y={180} width={360} height={14} fill="#8A5A34" />{[0, 1, 2, 3].map((k) => <rect key={k} x={100 + k * 80} y={60} width={64} height={120} rx={4} fill={['#2A4A8A', CORAL, TEAL, GOLD][k]} stroke={INK} strokeWidth={3} />)}
    <rect x={640} y={80} width={360} height={340} rx={8} fill="#FFFFFF" /><rect x={656} y={96} width={328} height={308} fill="#9AD6F2" /><path d="M820 96 V404" stroke="#FFFFFF" strokeWidth={8} />
    <g transform="translate(940 420)"><path d="M-30 0 L30 0 L24 -40 L-24 -40 Z" fill="#C8643A" /><rect x={-12} y={-110} width={24} height={70} rx={12} fill="#3FA06A" /><rect x={8} y={-90} width={30} height={14} rx={7} fill="#3FA06A" /></g>
    <LightPool id={`${id}-l`} x={540} y={760} rx={560} ry={320} color="#FFE6B0" o={0.25} />
  </g>
)
// # the FTC street in Washington: trees, lamp posts, flags, broad steps, parked cars, passers-by
const DCStreet: React.FC = () => (
  <g>
    <rect x={0} y={1280} width={SW} height={SH - 1280} fill="#C8C0B0" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1290 + k * 16} width={SW} height={6} fill="#B8B0A0" />)}
    {[40, 1000].map((tx) => <g key={tx}><rect x={tx - 12} y={980} width={24} height={300} fill="#6A4A2A" /><circle cx={tx} cy={940} r={120} fill="#4E9A5A" stroke={INK} strokeWidth={4} /><circle cx={tx - 40} cy={900} r={36} fill="#FFFFFF" opacity={0.15} /></g>)}
    {[300, 780].map((fx) => <g key={fx}><rect x={fx - 4} y={300} width={8} height={240} fill="#9AA4B0" /><path d={`M${fx + 4} 306 h90 v54 h-90 Z`} fill="#3A5AA8" stroke={INK} strokeWidth={3} />{[0, 1, 2].map((k) => <rect key={k} x={fx + 4} y={316 + k * 16} width={90} height={7} fill="#E8685A" />)}</g>)}
    <Crowd n={5} x0={120} x1={960} y={1360} s={0.45} colors={['#5A6A8A', '#8A5A4A', '#4A7A5A', '#7A6A9A']} o={0.8} />
  </g>
)

// ============================================================ F1 — the charge; it was the plan; the newspaper test (s1–s5)
const FtOpen: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), you2 = c('s1:you#2'), then = c('s1:then'), charge = c('s1:charge')
  const s2 = c('s2'), plan = c('s2:plan'), and2 = c('s2:and'), card2 = c('s2:card')
  const s3 = c('s3'), more3 = c('s3:more'), readers3 = c('s3:readers')
  const s4 = c('s4'), ended = c('s4:ended')
  const s5 = c('s5'), turned = c('s5:turned'), unless = c('s5:unless')
  const shot = cut(f, [[s1, 'tap'], [you2, 'fridge'], [then, 'charge'], [s2, 'plan'], [and2, 'form'], [s3, 'newsroom'], [more3, 'readers'], [s4, 'doorA'], [s5, 'doorB']])
  if (shot === 'tap') {
    // # you on the sofa, tapping START FREE TRIAL on your phone (the camera eases in to the phone)
    const cam = camAt(f, [[s1, 540, 960, 1], [s1 + 12, 600, 1080, 1.12]], 30)
    return <Shot cam={cam}>
      <Living id="f1t" />
<SofaSeat />
      <Cast who="hero" pose={act(f, [[s1, sit('phone'), 'smiling']])} at={{ x: 470, y: 1440, scale: 1.05 }} f={f} />
      <SofaFront />
      <Phone x={760} y={1000} s={0.62} r={8}><rect x={-150} y={-290} width={300} height={120} fill={TEAL} /><text y={-220} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>STREAMFLIX</text>
        <text y={-80} textAnchor="middle" fill={INK} style={BB(64)}>30 DAYS FREE</text><rect x={-120} y={20} width={240} height={90} rx={45} fill={on(f, s1 + 18, 4) > 0.5 ? '#1E7A6E' : TEAL} /><text y={80} textAnchor="middle" fill="#FFFFFF" style={BB(40, 3)}>START FREE TRIAL</text></Phone>
      <Grade id="f1t-g" tint="#FFE2B0" tintO={0.1} vig={0.42} />
    </Shot>
  }
  if (shot === 'fridge') {
    // # you meant to cancel: a CANCEL TRIAL! note on the fridge — you walk right past it with breakfast
    const w = walking(f, you2, you2 + 50, 260, 820, 'neutral')
    return <Shot cam={still()}>
      <Kitchen id="f1k" />
      <rect x={60} y={300} width={360} height={1040} rx={20} fill="#F4F6F8" stroke="#C8D0D8" strokeWidth={6} /><path d="M60 700 H420" stroke="#C8D0D8" strokeWidth={6} /><rect x={380} y={440} width={14} height={160} rx={6} fill="#9AA4B0" /><rect x={380} y={760} width={14} height={200} rx={6} fill="#9AA4B0" />
      <g transform="translate(240 520) rotate(-5)"><rect x={-110} y={-80} width={220} height={160} fill="#FFE07A" /><text y={-16} textAnchor="middle" fill="#C8202E" style={BB(50, 2)}>CANCEL</text><text y={44} textAnchor="middle" fill="#C8202E" style={BB(50, 2)}>TRIAL!</text></g>
      {[[150, 380, '#E8685A'], [330, 380, TEAL]].map(([mx, my, mc], k) => <circle key={k} cx={mx as number} cy={my as number} r={18} fill={mc as string} />)}
      <rect x={520} y={820} width={540} height={60} fill="#B8C4CC" /><rect x={540} y={880} width={500} height={460} fill="#D8E0E6" />{[0, 1].map((k) => <rect key={k} x={560 + k * 250} y={900} width={230} height={420} rx={8} fill="#E8EEF2" stroke="#C8D0D8" strokeWidth={4} />)}
      <g transform="translate(700 800)"><rect x={-40} y={-70} width={80} height={70} rx={8} fill="#FFFFFF" /><rect x={60} y={-110} width={60} height={110} rx={8} fill="#E8A23A" /></g>
      {[[110, 900], [300, 880], [170, 1060]].map(([px, py], k) => <rect key={k} x={px - 40} y={py - 30} width={80} height={60} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={3} transform={`rotate(${k * 7 - 7} ${px} ${py})`} />)}
      <Floor y={1340} a="#D8C8B0" b="#C8B89E" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={1340} width={4} height={580} fill="#C8B89E" />)}
      <Cast who="hero" pose={{ ...(w.pose ?? getPose('hold')), r: getPose('hold').r, expression: 'smiling' }} at={P(w.x, 1720, 1.0)} f={f} flip={w.flip} />
      <Grade id="f1f-g" tint="#FFFFFF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'charge') {
    // # the charge: your phone buzzes with a bank alert, -$14.99 STREAMFLIX; you freeze with your coffee
    return <Shot cam={still()}>
      <Living id="f1c" />
      <Cast who="hero" pose={act(f, [[then, 'phone', 'neutral'], [charge, 'shock', 'shocked']])} at={P(330, 1720, 1.05)} f={f} />
      <Phone x={760} y={1040} s={0.7} r={-4}><rect x={-150} y={-290} width={300} height={90} fill="#2A4A8A" /><text y={-232} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>YOUR BANK</text>
        <g opacity={on(f, charge - 4, 6)}><rect x={-130} y={-150} width={260} height={160} rx={18} fill="#FDECEA" stroke="#C8202E" strokeWidth={4} /><text y={-90} textAnchor="middle" fill={INK} style={IN(24, 800)}>STREAMFLIX</text><text y={-20} textAnchor="middle" fill="#C8202E" style={BB(80)}>−$14.99</text></g>
        {[0, 1, 2].map((k) => <rect key={k} x={-130} y={60 + k * 60} width={260} height={44} rx={8} fill="#F2F4F6" />)}</Phone>
      <Grade id="f1c-g" tint="#FFE2B0" tintO={0.1} vig={0.42} />
    </Shot>
  }
  if (shot === 'plan') {
    // # it was the plan: the company's planning room, a whiteboard TRIAL → CARD → AUTO-RENEW, a team nodding
    return <Shot cam={still()}>
      <Office id="f1p" />
      <rect x={140} y={300} width={800} height={460} rx={10} fill="#FFFFFF" stroke="#9AA4B0" strokeWidth={8} />
      {[['FREE TRIAL', TEAL], ['YOUR CARD', '#2A4A8A'], ['AUTO-RENEW', CORAL]].map(([t, cc], k) => <g key={t} opacity={on(f, s2 + k * 8, 6)}><rect x={180 + k * 260} y={460} width={220} height={110} rx={14} fill={cc} /><text x={290 + k * 260} y={530} textAnchor="middle" fill="#FFFFFF" style={BB(40, 3)}>{t}</text>
        {k < 2 && <path d={`M${405 + k * 260} 515 l30 0 l-10 -12 M${435 + k * 260} 515 l-10 12`} stroke={INK} strokeWidth={6} fill="none" />}</g>)}
      <text x={540} y={380} textAnchor="middle" fill={INK} style={BB(56, 8)}>GROWTH PLAN</text>
      <g opacity={on(f, plan - 2, 6)}><path d="M180 640 Q540 720 900 640" stroke="#C8202E" strokeWidth={6} fill="none" /><text x={540} y={720} textAnchor="middle" fill="#C8202E" style={BB(40, 4)}>DOING NOTHING = PAYING</text></g>
      {(['nwB', 'nwC', 'trA'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s2, k === 0 ? 'point' : 'armsCrossed', 'smug'], [plan + k * 4, 'nodA', 'smug']])} at={P(220 + k * 320, 1700, 0.9)} f={f} flip={k === 2} seed={k + 1} />)}
      <Grade id="f1p-g" tint="#FFFFFF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'form') {
    // # the sign-up form on a laptop: "Free for 30 days" — and the CARD NUMBER field glowing, required
    const cam = camAt(f, [[and2, 540, 960, 1], [card2, 540, 900, 1.1]], 24)
    return <Shot cam={cam}>
      <NightOffice id="f1m-n" /><rect width={SW} height={SH} fill="#1A2030" opacity={0.35} /><LightPool id="f1m-l" x={540} y={900} rx={560} ry={560} color="#BFE4FF" o={0.3} />
      <g transform="translate(540 1300)"><path d="M-460 0 L460 0 L500 50 L-500 50 Z" fill="#B8BCC4" /><path d="M-440 -10 L-410 -760 L410 -760 L440 -10 Z" fill="#C8CCD4" /><path d="M-420 -30 L-392 -740 L392 -740 L420 -30 Z" fill="#FFFFFF" />
        <rect x={-392} y={-740} width={784} height={70} fill={TEAL} /><text x={-360} y={-692} fill="#FFFFFF" style={BB(40, 4)}>STREAMFLIX · SIGN UP</text>
        <text y={-600} textAnchor="middle" fill={INK} style={BB(60)}>FREE FOR 30 DAYS</text>
        {['EMAIL', 'PASSWORD'].map((l, k) => <g key={l}><circle cx={-336} cy={-528 + k * 110} r={6} fill={TEAL} /><text x={-320} y={-520 + k * 110} fill="#6A7280" style={IN(22, 700)}>{l}</text><rect x={-320} y={-506 + k * 110} width={640} height={56} rx={8} fill="#F2F4F6" stroke="#C8D0D8" strokeWidth={3} /></g>)}
        <text x={-320} y={-300} fill="#C8202E" style={IN(22, 800)}>CARD NUMBER (REQUIRED)</text>
        <rect x={-320} y={-286} width={640} height={70} rx={10} fill="#FFFFFF" stroke={on(f, card2 - 4, 6) > 0.5 ? '#C8202E' : '#C8D0D8'} strokeWidth={on(f, card2 - 4, 6) > 0.5 ? 8 : 3} />
        <text x={-290} y={-238} fill={INK} style={IN(30, 700)}>4821 •••• •••• ••••</text>
        <rect x={-180} y={-180} width={360} height={80} rx={40} fill={TEAL} /><text y={-128} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>START TRIAL</text>
        <text y={-60} textAnchor="middle" fill="#9AA0A8" style={IN(16, 600)}>Renews at $14.99/month unless cancelled.</text></g>
      <Card x={850} y={1500} s={0.9} r={-12} />
      <Grade id="f1m-g" tint="#BFE4FF" tintO={0.05} vig={0.55} />
    </Shot>
  }
  if (shot === 'newsroom') {
    // # a big European newspaper: the newsroom with the press hall below, researchers with a laptop of results
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8E2D8" />
      <rect x={0} y={160} width={SW} height={520} fill="#D8D0C2" />{Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${110 + k * 215} ${260 + r * 110})`}><rect x={-80} y={-34} width={160} height={60} rx={6} fill="#2A2E36" /><rect x={-70} y={-26} width={140} height={44} fill={(r + k) % 3 ? '#3A4A5E' : '#5A6A4E'} /></g>))}
      <g transform="translate(540 760)"><rect x={-420} y={-60} width={840} height={110} fill="#2A2E36" /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BB(70, 14)}>THE DAILY HERALD</text></g>
      {/* # the press hall: big rollers and a ribbon of paper */}
      <rect x={0} y={860} width={SW} height={480} fill="#5A6070" />
      {[200, 540, 880].map((rx) => <g key={rx}><circle cx={rx} cy={1100} r={120} fill="#3A3E48" stroke="#2A2E36" strokeWidth={10} /><circle cx={rx} cy={1100} r={40} fill="#8A929E" /></g>)}
      <path d="M0 980 Q200 1220 540 980 Q880 1220 1080 980" stroke="#F4F0E6" strokeWidth={40} fill="none" />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#8A8E98" />
      <Cast who="resFT" pose={act(f, [[s3, 'present', 'smiling']])} at={P(220, 1720, 0.95)} f={f} />
      <Cast who="rdB" pose={act(f, [[s3, 'think', 'thinking']])} at={P(860, 1720, 0.92)} f={f} flip />
      <Tag f={f} at={s3 + 6} x={540} y={1240} text="NEWSPAPER TEST" />
      <Grade id="f1n-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'readers') {
    // # more than two million readers: a city at dusk, every window a reader with a phone or tablet glowing
    const lit = span(f, more3 - 6, readers3 + 20)
    return <Shot cam={still()}>
      <Sky id="f1r" top="#4A4A8A" bottom="#FFB88A" />
      {Array.from({ length: 5 }, (_, b) => { const bx = 20 + b * 212, bh = 700 + (b % 2) * 160
        return <g key={b}><rect x={bx} y={1340 - bh} width={190} height={bh} fill={b % 2 ? '#5A4A7A' : '#4A3E6A'} />
          {Array.from({ length: Math.floor(bh / 100) * 2 }, (_, w) => { const col = w % 2, row = Math.floor(w / 2), l = rnd(w * 3 + b) < lit
            return <g key={w}><rect x={bx + 20 + col * 90} y={1340 - bh + 30 + row * 100} width={70} height={70} rx={4} fill={l ? '#FFE6C0' : '#3A3054'} />
              {l && <g><circle cx={bx + 55 + col * 90} cy={1340 - bh + 54 + row * 100} r={10} fill="#5A4A3A" /><rect x={bx + 46 + col * 90} y={1340 - bh + 70 + row * 100} width={18} height={14} rx={3} fill={TEAL} /></g>}</g> })}</g> })}
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#3A2E48" />
      <g opacity={on(f, readers3 - 4, 8)} transform="translate(540 380)"><rect x={-280} y={-60} width={560} height={110} rx={14} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(70, 4)}>2 MILLION+ READERS</text></g>
      <Grade id="f1r-g" tint="#FFB88A" tintO={0.12} vig={0.5} />
    </Shot>
  }
  if (shot === 'doorA') {
    // # group 1: a glowing door marked TRIAL — it simply swings shut by itself at the end; a reader shrugs and walks on
    const shut = easeInOut(span(f, ended - 6, ended + 16))
    return <Shot cam={still()}>
      <Mall id="f1a" />
      <rect x={340} y={420} width={400} height={920} fill="#2A2E36" /><LightPool id="f1a-in" x={540} y={880} rx={260} ry={420} color="#FFE6A0" o={0.6 * (1 - shut)} />
      <g transform={`translate(340 420) scale(${lerp(0.12, 1, shut)} 1)`}><rect x={0} y={0} width={400} height={920} fill="#8AA8C8" stroke="#5A7A9A" strokeWidth={8} /><circle cx={360} cy={480} r={16} fill="#E8C060" /></g>
      <g transform="translate(540 360)"><rect x={-220} y={-46} width={440} height={92} rx={12} fill={TEAL} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(52, 4)}>GROUP 1 · TRIAL</text></g>
      <g opacity={on(f, ended, 8)} transform="translate(540 1100)"><rect x={-150} y={-40} width={300} height={80} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={20} textAnchor="middle" fill={INK} style={BB(46, 4)}>TRIAL ENDED</text></g>
      <Cast who="rdA" pose={act(f, [[s4, 'lookFar', 'neutral'], [ended + 6, 'shrug', 'smiling']])} at={P(220, 1720, 0.95)} f={f} />
      <Plant x={960} y={1340} s={0.9} />
      <Grade id="f1a-g" tint="#FFFFFF" tintO={0.05} vig={0.38} />
    </Shot>
  }
  // # group 2: the same door, but behind it a machine turns the trial ticket into a paid subscription — unless the reader cancels
  const run = easeInOut(span(f, turned - 6, unless + 6))
  return <Shot cam={still()}>
    <Mall id="f1b" />
    <g transform="translate(540 360)"><rect x={-280} y={-46} width={560} height={92} rx={12} fill={CORAL} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(52, 4)}>GROUP 2 · AUTO-RENEW</text></g>
    {/* # the subscription machine: ticket in on the left, PAID out on the right */}
    <g transform="translate(540 820)"><rect x={-260} y={-240} width={520} height={480} rx={30} fill="#5A6070" stroke={INK} strokeWidth={6} /><rect x={-220} y={-200} width={440} height={160} rx={14} fill="#1A2030" />
      <text y={-100} textAnchor="middle" fill={GOLD} style={BB(56, 4)}>{run > 0.6 ? 'PAID · MONTHLY' : 'TRIAL...'}</text>
      {[-120, 0, 120].map((gx, k) => <g key={k} transform={`translate(${gx} 100) rotate(${run * 360 * (k % 2 ? -1 : 1)})`}><circle r={46} fill="#8A929E" stroke={INK} strokeWidth={4} />{[0, 60, 120].map((a) => <rect key={a} x={-6} y={-56} width={12} height={112} fill="#6A727E" transform={`rotate(${a})`} />)}</g>)}</g>
    <g transform={`translate(${lerp(120, 300, run)} 820)`}><rect x={-80} y={-40} width={160} height={80} rx={8} fill={TEAL} /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BB(36, 3)}>TRIAL</text></g>
    <g opacity={on(f, turned + 10, 8)} transform={`translate(${lerp(780, 940, run)} 820)`}><rect x={-80} y={-40} width={160} height={80} rx={8} fill={CORAL} /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BB(36, 3)}>PAID</text></g>
    <g opacity={on(f, unless - 2, 6)} transform="translate(540 1180)"><rect x={-110} y={-36} width={220} height={72} rx={8} fill="#FFFFFF" stroke="#C8202E" strokeWidth={4} /><text y={14} textAnchor="middle" fill="#C8202E" style={BB(36, 3)}>CANCEL?</text></g>
    <Cast who="rdB" pose={act(f, [[s5, 'idle', 'neutral'], [unless, 'scratchHead', 'thinking']])} at={P(880, 1720, 0.95)} f={f} flip />
    <Grade id="f1b-g" tint="#FFF0E0" tintO={0.06} vig={0.38} />
  </Shot>
}

// ============================================================ F2 — the result, half didn't want it, the last day, with vs without (s6–s11)
const FtHow: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), won = c('s6:won'), twenty = c('s6:twenty')
  const s7 = c('s7'), want = c('s7:want'), many = c('s7:many'), read = c('s7:read')
  const s8 = c('s8'), last = c('s8:last')
  const s9 = c('s9'), nothing9 = c('s9:nothing'), and9 = c('s9:and'), pay9 = c('s9:pay')
  const s10 = c('s10'), flips = c('s10:flips'), and10 = c('s10:and'), cancel10 = c('s10:cancel')
  const s11 = c('s11'), the11 = c('s11:the'), nothing11 = c('s11:nothing')
  const shot = cut(f, [[s6, 'score'], [s7, 'unread'], [many, 'stats'], [s8, 'lastday'], [s9, 'nocard'], [and9, 'choosepay'], [s10, 'withcard'], [and10, 'maze'], [s11, 'split'], [the11, 'nothing']])
  if (shot === 'score') {
    // # the scoreboard after four months: AUTO-RENEW bar grows 20% past the plain trial; researchers watch
    const g = easeInOut(span(f, won - 6, twenty + 14))
    return <Shot cam={still()}>
      <Office id="f2s" c="#F2EEE6" />
      <rect x={140} y={250} width={800} height={620} rx={14} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={6} />
      <text x={540} y={330} textAnchor="middle" fill={INK} style={BB(52, 6)}>PAYING SUBSCRIBERS · 4 MONTHS</text>
      <Bar x={380} base={780} h={300} c={TEAL} label="TRIAL ENDS" />
      <Bar x={700} base={780} h={300 + 60 * g} c={CORAL} label="AUTO-RENEW" value={g > 0.5 ? '+20%' : undefined} />
      <path d="M200 780 H880" stroke="#8A929E" strokeWidth={4} />
      {(['resFT', 'rdB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s6, 'lookFar', 'thinking'], [twenty + k * 4, k ? 'nodA' : 'point', 'smiling']])} at={P(k ? 860 : 220, 1720, 0.95)} f={f} flip={k === 1} seed={k + 1} />)}
      <Grade id="f2s-g" tint="#FFFFFF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'unread') {
    // # a reader who didn't want it: her tablet shows 41 unread issues of the paper; she's on her phone, ignoring it
    return <Shot cam={still()}>
      <Flat id="f2u-f" />
      <Floor y={1340} a="#B88A5A" b="#A07448" />
      <path d="M80 1220 L620 1220 L660 1290 L40 1290 Z" fill="#8A5A34" /><rect x={40} y={1290} width={620} height={300} fill="#6A4224" />
      <g transform="translate(300 1160) rotate(-6)"><rect x={-170} y={-120} width={340} height={230} rx={18} fill="#1A1A20" /><rect x={-154} y={-104} width={308} height={198} rx={10} fill="#FFFFFF" />
        <text x={-130} y={-64} fill={INK} style={BB(34, 3)}>THE DAILY HERALD</text><g opacity={on(f, want - 4, 6)}><circle cx={120} cy={-70} r={34} fill="#C8202E" /><text x={120} y={-56} textAnchor="middle" fill="#FFFFFF" style={BB(38)}>41</text></g>
        {[0, 1, 2].map((k) => <rect key={k} x={-130} y={-30 + k * 40} width={240} height={24} rx={6} fill="#E8ECF0" />)}<text x={-130} y={90} fill="#C8202E" style={IN(18, 800)}>UNREAD</text></g>
      <Cast who="rdA" pose={act(f, [[s7, sit('phone'), 'neutral']])} at={{ x: 820, y: 1330, scale: 0.95 }} f={f} flip />
      <g transform="translate(820 1360)"><rect x={-130} y={-30} width={260} height={50} rx={14} fill="#5A8AA8" /><rect x={-110} y={20} width={20} height={140} fill="#3A3A42" /><rect x={90} y={20} width={20} height={140} fill="#3A3A42" /></g>
      <Grade id="f2u-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'stats') {
    // # the browsing data: a dashboard of reading time — most auto-renew readers barely open it (tiny bars)
    return <Shot cam={still()}>
      <NightOffice id="f2t" />
      {/* # carpet tiles on the office floor so the lower frame isn't one flat colour */}
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1420 + k * 90} H1080`} stroke="#2E3444" strokeWidth={4} />)}{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${540 + (k - 3) * 120} 1380 L${540 + (k - 3) * 300} 1920`} stroke="#2E3444" strokeWidth={4} />)}
      <ellipse cx={540} cy={1730} rx={380} ry={70} fill="#3A4A6A" opacity={0.5} />
      <defs><linearGradient id="f2t-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#1C2634" /><stop offset="55%" stopColor="#0E1218" /><stop offset="100%" stopColor="#182030" /></linearGradient></defs><rect x={80} y={240} width={920} height={760} rx={16} fill="url(#f2t-scr)" stroke="#3A4250" strokeWidth={10} />{Array.from({ length: 46 }, (_, k) => <path key={`sl${k}`} d={`M90 ${256 + k * 16} H990`} stroke="#2C3A4E" strokeWidth={2} opacity={0.9} />)}{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${140 + k * 104} 380 V940`} stroke="#1A222E" strokeWidth={3} />)}<g transform="translate(680 318)"><rect x={0} y={-22} width={26} height={26} rx={4} fill={CORAL} /><text x={36} y={0} fill="#9AA4B4" style={IN(20, 700)}>AUTO-RENEW</text><rect x={196} y={-22} width={26} height={26} rx={4} fill={TEAL} /><text x={232} y={0} fill="#9AA4B4" style={IN(20, 700)}>KEEN</text></g>
      <text x={130} y={330} fill="#9AA4B4" style={BB(48, 6)}>MINUTES READ PER READER</text>
      {Array.from({ length: 16 }, (_, k) => { const h = (k % 7 === 0 ? 320 : 18 + rnd(k) * 40) * (0.65 + 0.35 * easeInOut(span(f, many - 4 + k, read + 10 + k)))
        return <rect key={k} x={140 + k * 52} y={940 - h} width={36} height={h} rx={4} fill={k % 7 === 0 ? TEAL : CORAL} /> })}
      <path d="M130 940 H970" stroke="#3A4250" strokeWidth={4} />{Array.from({ length: 16 }, (_, k) => <g key={`rd${k}`} transform={`translate(${158 + k * 52} 966)`}><circle cy={-6} r={7} fill="#5A6474" /><path d="M-10 12 Q0 -2 10 12 Z" fill="#5A6474" /></g>)}{[0, 1, 2, 3].map((k) => <path key={k} d={`M130 ${860 - k * 120} H970`} stroke="#1E2632" strokeWidth={3} strokeDasharray="10 8" />)}
      <g opacity={on(f, read, 8)} transform="translate(640 560)"><rect x={-200} y={-46} width={400} height={92} rx={14} fill={CORAL} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(56, 4)}>BARELY READ IT</text></g>
      <Cast who="resFT" pose={act(f, [[many, 'point', 'thinking'], [read, 'shrug', 'thinking']])} at={P(540, 1720, 1.0)} f={f} />
      <Grade id="f2t-g" tint="#BFE4FF" tintO={0.05} vig={0.55} />
    </Shot>
  }
  if (shot === 'lastday') {
    // # the last day of your trial: your phone's calendar on the coffee table, DAY 30 circled, evening light
    return <Shot cam={still()}>
      <Living id="f2l" night />
<SofaSeat />
      <Cast who="hero" pose={act(f, [[s8, sit('read'), 'neutral']])} at={{ x: 330, y: 1440, scale: 1.0 }} f={f} />
      <SofaFront />
      <g transform="translate(760 1100)"><rect x={-190} y={-190} width={380} height={380} rx={20} fill="#FFFDF6" stroke={INK} strokeWidth={5} /><rect x={-190} y={-190} width={380} height={80} rx={20} fill={CORAL} /><text y={-134} textAnchor="middle" fill="#FFFFFF" style={BB(48, 6)}>TRIAL</text>
        {Array.from({ length: 30 }, (_, k) => <text key={k} x={-150 + (k % 6) * 60} y={-60 + Math.floor(k / 6) * 52} textAnchor="middle" fill={k === 29 ? '#C8202E' : '#8A929E'} style={BB(30)}>{k + 1}</text>)}
        <ellipse cx={150} cy={148} rx={34} ry={28} fill="none" stroke="#C8202E" strokeWidth={6} opacity={on(f, last - 2, 6)} /></g>
      <Grade id="f2l-g" tint="#5A4A8A" tintO={0.1} vig={0.5} />
    </Shot>
  }
  if (shot === 'nocard') {
    // # WITHOUT your card: your wallet stays shut; the trial ticket fades out at an empty gate — nothing happens
    return <Shot cam={still()}>
      <Mall id="f2n" />
      <g transform="translate(540 340)"><rect x={-300} y={-50} width={600} height={100} rx={14} fill={TEAL} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(60, 6)}>WITHOUT YOUR CARD</text></g>
      <g transform="translate(540 1000)"><rect x={-300} y={-300} width={40} height={600} fill="#8A929E" /><rect x={260} y={-300} width={40} height={600} fill="#8A929E" /><rect x={-300} y={-330} width={600} height={40} fill="#6A727E" />
        <g opacity={1 - on(f, nothing9, 14)}><rect x={-110} y={-60} width={220} height={120} rx={12} fill={TEAL} /><text y={20} textAnchor="middle" fill="#FFFFFF" style={BB(48, 3)}>TRIAL</text></g>
        <g opacity={on(f, nothing9 + 6, 8)}><text y={20} textAnchor="middle" fill="#8A929E" style={BB(60, 4)}>ENDED · $0</text></g></g>
      <g transform="translate(820 1600)"><rect x={-110} y={-70} width={220} height={140} rx={20} fill="#5A3A24" /><rect x={-110} y={-70} width={220} height={60} rx={20} fill="#6A4A30" /><circle cx={80} cy={-40} r={10} fill="#C8A04A" /></g>
      <Cast who="hero" pose={act(f, [[s9, 'pockets', 'neutral'], [nothing9, 'shrug', 'smiling']])} at={P(250, 1720, 1.0)} f={f} />
      <Grade id="f2n-g" tint="#FFFFFF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'choosepay') {
    // # to keep going, YOU must choose: you reach out and press a big PAY button yourself
    return <Shot cam={still()}>
      <Mall id="f2c" />
      <g transform="translate(680 980)"><rect x={-200} y={-380} width={400} height={640} rx={30} fill="#3A4250" /><rect x={-170} y={-350} width={340} height={260} rx={16} fill="#1A2030" />
        <text y={-250} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>KEEP WATCHING?</text><text y={-180} textAnchor="middle" fill="#9AA4B4" style={BB(34, 3)}>$14.99 / MONTH</text>
        <circle cy={60} r={110} fill={on(f, pay9 - 2, 4) > 0.5 ? '#1E7A6E' : TEAL} stroke="#1A1A20" strokeWidth={10} /><text y={80} textAnchor="middle" fill="#FFFFFF" style={BB(64, 4)}>PAY</text></g>
      <Cast who="hero" pose={act(f, [[and9, 'think', 'thinking'], [pay9 - 8, 'point', 'neutral']])} at={P(300, 1720, 1.0)} f={f} />
      <Tag f={f} at={and9 + 4} x={300} y={980} text="YOUR CHOICE" />
      <Grade id="f2c-g" tint="#FFFFFF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'withcard') {
    // # WITH your card it flips: the card sits inside a machine that prints a receipt all by itself
    const pr = easeInOut(span(f, flips, and10))
    return <Shot cam={still()}>
      <Mall id="f2w" />
      <g transform="translate(540 340)"><rect x={-260} y={-50} width={520} height={100} rx={14} fill={CORAL} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(60, 6)}>WITH YOUR CARD</text></g>
      <g transform="translate(540 950)"><rect x={-260} y={-260} width={520} height={420} rx={30} fill="#3A4250" /><rect x={-220} y={-220} width={440} height={140} rx={14} fill="#1A2030" />
        <text y={-136} textAnchor="middle" fill="#6AF2A8" style={BB(48, 4)}>AUTO-PAY · ON</text><rect x={-180} y={-40} width={360} height={30} rx={8} fill="#1A1A20" />
        <Card x={0} y={-60} s={0.6} />
        <path d={`M-120 160 L120 160 L120 ${160 + pr * 360} L-120 ${160 + pr * 360} Z`} fill="#FFFFFF" stroke="#C8CED8" strokeWidth={3} />
        {Array.from({ length: Math.floor(pr * 6) }, (_, k) => <rect key={k} x={-100} y={190 + k * 56} width={160 - (k % 2) * 40} height={12} rx={6} fill="#9AA4B4" />)}
        {pr > 0.7 && <text x={0} y={160 + pr * 360 - 30} textAnchor="middle" fill="#C8202E" style={BB(40)}>−$14.99</text>}</g>
      <Cast who="hero" pose={act(f, [[s10, 'lookFar', 'neutral'], [flips, 'shock', 'shocked']])} at={P(200, 1720, 0.95)} f={f} />
      <Grade id="f2w-g" tint="#FFF0E0" tintO={0.05} vig={0.38} />
    </Shot>
  }
  if (shot === 'maze') {
    // # to stop it, YOU must choose to cancel: a phone screen of a maze of menus, a tiny CANCEL link at the end
    return <Shot cam={still()}>
      <Living id="f2m" night />
<SofaSeat />
      <Cast who="hero" pose={act(f, [[and10, sit('phone'), 'worried'], [cancel10, sit('scratchHead'), 'worried']])} at={{ x: 350, y: 1440, scale: 1.0 }} f={f} />
      <SofaFront />
      <Phone x={760} y={980} s={0.78} r={4}><rect x={-150} y={-290} width={300} height={70} fill={TEAL} /><text y={-244} textAnchor="middle" fill="#FFFFFF" style={BB(36, 3)}>ACCOUNT</text>
        {['Profile', 'Plans', 'Offers', 'Help', 'More…'].map((t, k) => <g key={t}><rect x={-130} y={-200 + k * 76} width={260} height={60} rx={10} fill="#F2F4F6" /><circle cx={-104} cy={-170 + k * 76} r={10} fill={['#8AA8E8', TEAL, GOLD, CORAL, '#B8C0CA'][k]} /><text x={-86} y={-162 + k * 76} fill={INK} style={IN(22, 700)}>{t}</text><text x={110} y={-162 + k * 76} textAnchor="end" fill="#9AA0A8" style={IN(22, 700)}>›</text></g>)}
        <text y={230} textAnchor="middle" fill="#B8BEC6" style={IN(14, 600)} opacity={on(f, cancel10 - 4, 6)}>cancel membership</text></Phone>
      <Grade id="f2m-g" tint="#5A4A8A" tintO={0.1} vig={0.5} />
    </Shot>
  }
  if (shot === 'split') {
    // # same trial, same price: two identical STREAMFLIX trial cards side by side, $14.99 each
    return <Shot cam={still()}>
      <Mall id="f2p" />
      {[[270, TEAL, 'NO CARD'], [810, CORAL, 'CARD ON FILE']].map(([x, cc, l], k) => <g key={k} transform={`translate(${x} 760)`}>
        <rect x={-220} y={-300} width={440} height={600} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-220} y={-300} width={440} height={110} rx={24} fill={TEAL} />
        <text y={-228} textAnchor="middle" fill="#FFFFFF" style={BB(48, 4)}>STREAMFLIX</text><text y={-90} textAnchor="middle" fill={INK} style={BB(70)}>30 DAYS FREE</text>
        <text y={20} textAnchor="middle" fill={INK} style={BB(56)}>THEN $14.99</text>
        <g opacity={on(f, s11 + 10 + k * 4, 6)}><rect x={-150} y={120} width={300} height={70} rx={10} fill={cc as string} /><text y={168} textAnchor="middle" fill="#FFFFFF" style={BB(40, 3)}>{l as string}</text></g></g>)}
      <Cast who="hero" pose={act(f, [[s11, 'shrug', 'thinking']])} at={P(540, 1720, 0.9)} f={f} />
      <Grade id="f2p-g" tint="#FFFFFF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  // # what happens when you do nothing: you asleep on the sofa, the phone face-down, the clock ticking past midnight
  return <Shot cam={still()}>
    <Living id="f2z" night />
<SofaSeat />
    <Cast who="hero" pose={act(f, [[the11, { ...getPose('sit'), ...SIT_LEGS, head: -10, lean: -6 }, 'neutral'], [nothing11, { ...getPose('sit'), ...SIT_LEGS, head: 14, bob: 6 }, 'neutral']])} at={{ x: 540, y: 1440, scale: 1.0 }} f={f} />
    <SofaFront />
    <g transform="translate(860 520)"><circle r={90} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -64 M0 0 L${Math.cos(-Math.PI / 2 + span(f, the11, nothing11 + 20) * 1.2) * 50} ${Math.sin(-Math.PI / 2 + span(f, the11, nothing11 + 20) * 1.2) * 50}`} stroke={INK} strokeWidth={8} strokeLinecap="round" /><circle r={8} fill={INK} /></g>
    {[0, 1, 2].map((k) => <g key={k} opacity={on(f, nothing11 - 6 + k * 6, 8)}><circle cx={694 + k * 40} cy={1024 - k * 50} r={28 + k * 4} fill="#3A3A7A" opacity={0.4} /><text x={680 + k * 40} y={1040 - k * 50} fill="#FFFFFF" style={BB(48 + k * 10)}>z</text></g>)}
    <Grade id="f2z-g" tint="#3A3A7A" tintO={0.14} vig={0.55} />
  </Shot>
}

// ============================================================ F3 — doing nothing; 72%; charged monthly; hard to cancel; Amazon (s12–s16)
const FtHard: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), easiest = c('s12:easiest')
  const s13 = c('s13'), d72 = c('s13:72'), month13 = c('s13:month')
  const s14 = c('s14'), charged = c('s14:charged')
  const s15 = c('s15'), hard = c('s15:hard')
  const s16 = c('s16'), y2025 = c('s16:twenty'), settle = c('s16:settle'), and16 = c('s16:and#2'), amazon2 = c('s16:amazon#2'), admit = c('s16:admit')
  const shot = cut(f, [[s12, 'hammock'], [s13, 'donut'], [s14, 'months'], [s15, 'stairs'], [s16, 'ftc'], [settle, 'headline'], [and16, 'longway'], [amazon2, 'statement']])
  if (shot === 'hammock') {
    // # doing nothing is easy: you in a hammock in the garden, phone on your chest, eyes closed
    return <Shot cam={still()}>
      <Sky id="f3h" top="#8CCEF2" bottom="#FFF0D8" />
      <path d="M0 1000 Q300 900 540 960 Q800 900 1080 980 L1080 1340 L0 1340 Z" fill="#9AC07A" />
      <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#7AB06A" />
      {[140, 940].map((tx) => <g key={tx}><rect x={tx - 20} y={700} width={40} height={600} fill="#6A4A2A" /><circle cx={tx} cy={640} r={180} fill="#3E8A4A" /><circle cx={tx - 80} cy={720} r={120} fill="#4FA86A" /></g>)}
      <path d="M160 1000 Q540 1260 920 1000" stroke="#E8685A" strokeWidth={40} fill="none" />
      <Cast who="hero" pose={act(f, [[s12, { ...getPose('sit'), ...SIT_LEGS, head: -18, lean: -30, expression: 'smiling' }]])} at={{ x: 540, y: 1260, scale: 0.9 }} f={f} shadow={false} />
      <g opacity={on(f, easiest - 4, 8)} transform="translate(540 520)"><rect x={-250} y={-50} width={500} height={100} rx={14} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(60, 6)}>EASIEST THING EVER</text></g>
      {[[300, 1500], [760, 1560], [520, 1700]].map(([fx, fy], k) => <g key={k} transform={`translate(${fx} ${fy})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-14} rx={8} ry={14} fill={['#FFFFFF', GOLD, CORAL][k]} transform={`rotate(${a})`} />)}<circle r={7} fill={GOLD} /></g>)}
      <Grade id="f3h-g" tint="#FFF0D8" tintO={0.08} vig={0.38} />
    </Shot>
  }
  if (shot === 'donut') {
    // # the study's number: a big donut — 72% of auto-renew readers don't cancel in a given month
    const t = easeInOut(span(f, d72 - 8, d72 + 16))
    const a = t * 0.72 * Math.PI * 2
    return <Shot cam={still()}>
      <Office id="f3d" c="#F2EEE6" />
      <rect x={140} y={250} width={800} height={760} rx={14} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={6} />
      <g transform="translate(540 640)"><circle r={240} fill="none" stroke="#E8ECF0" strokeWidth={90} />
        <path d={`M0 -240 A240 240 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * 240} ${-Math.cos(a) * 240}`} stroke={CORAL} strokeWidth={90} fill="none" />
        <text y={36} textAnchor="middle" fill={INK} style={BB(130)}>{`${Math.round(t * 72)}%`}</text></g>
      <text x={540} y={960} textAnchor="middle" fill="#6A7280" style={BB(40, 6)}>DON'T CANCEL · EACH MONTH</text>
      <Cast who="resFT" pose={act(f, [[s13, 'present', 'neutral'], [month13, 'point', 'neutral']])} at={P(220, 1720, 0.95)} f={f} />
      <Grade id="f3d-g" tint="#FFFFFF" tintO={0.05} vig={0.4} />
    </Shot>
  }
  if (shot === 'months') {
    // # month after month: a row of calendar pages JAN, FEB, MAR, APR, each one stamped −$14.99 in turn
    return <Shot cam={still()}>
      <Study id="f3m-s" />
      <Floor y={1340} a="#B88A5A" b="#A07448" />
      {['JAN', 'FEB', 'MAR', 'APR'].map((m, k) => <g key={m} transform={`translate(${170 + k * 250} 760) rotate(${(k - 1.5) * 3})`}>
        <rect x={-110} y={-140} width={220} height={260} rx={12} fill="#FFFDF6" stroke={INK} strokeWidth={4} /><rect x={-110} y={-140} width={220} height={66} rx={12} fill="#2A4A8A" />{[-60, 60].map((d) => <circle key={d} cx={d} cy={-150} r={10} fill="#9AA0A8" />)}
        <text y={-92} textAnchor="middle" fill="#FFFFFF" style={BB(44, 6)}>{m}</text>
        <g opacity={on(f, s14 + 6 + k * 10, 4)} transform="rotate(-10)"><rect x={-90} y={-10} width={180} height={70} rx={8} fill="none" stroke="#C8202E" strokeWidth={6} /><text y={42} textAnchor="middle" fill="#C8202E" style={BB(46)}>−$14.99</text></g></g>)}
      <Card x={540} y={1180} s={0.9} />
      <Cast who="hero" pose={act(f, [[s14, 'lookFar', 'neutral'], [charged, 'facepalm', 'worried']])} at={P(880, 1720, 0.95)} f={f} flip />
      <Grade id="f3m-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'stairs') {
    // # cancelling made hard on purpose: a long, winding staircase of screens up to a tiny CANCEL door
    return <Shot cam={still()}>
      <Sky id="f3s" top="#5A4A8A" bottom="#E8A0A0" />{Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(k * 137) % 1080} cy={(k * 89) % 900} r={2 + (k % 3)} fill="#FFFFFF" opacity={0.6} />)}
      <City y={1920} c={['#4A3A6A', '#3E3060']} win="#FFD98A" lit={0.4} seed={31} h={1.6} /><rect x={0} y={1700} width={SW} height={220} fill="#3A2E58" />
      {Array.from({ length: 9 }, (_, k) => { const x = 140 + (k % 2 ? 700 : 0) + (k % 2 ? -k * 20 : k * 20), y = 1600 - k * 150
        return <g key={k}><rect x={Math.min(x, 840) - 140} y={y} width={340} height={44} rx={8} fill="#E8ECF0" stroke={INK} strokeWidth={4} /><rect x={Math.min(x, 840) - 130} y={y - 104} width={230} height={100} rx={12} fill="#FFFFFF" stroke="#C8D0D8" strokeWidth={4} /><circle cx={Math.min(x, 840) - 100} cy={y - 54} r={14} fill={k % 2 ? CORAL : TEAL} />
          <text x={Math.min(x, 840) + 0} y={y - 44} textAnchor="middle" fill="#3A4250" style={IN(26, 800)}>{['Are you sure?', 'Offer!', 'Survey', 'Discount', 'Wait!', 'Pause?', 'Chat', 'Confirm', 'Really?'][k]}</text></g> })}
      <g transform="translate(560 220)"><rect x={-50} y={-70} width={100} height={110} rx={6} fill="#8A5A34" /><text y={64} textAnchor="middle" fill="#FFFFFF" style={IN(16, 800)}>cancel</text></g>
      <Cast who="hero" pose={act(f, [[s15, 'walkA', 'worried', 'walkB', 14], [hard, 'despair', 'worried']])} at={P(240, 1620, 0.75)} f={f} />
      <Grade id="f3s-g" tint="#E8A0A0" tintO={0.1} vig={0.5} />
    </Shot>
  }
  if (shot === 'ftc') {
    // # 2025: the Federal Trade Commission building in Washington, the case file AMAZON PRIME
    return <Shot cam={still()}>
      <Sky id="f3f" top="#8CCEF2" bottom="#FFF0D8" />
      <rect x={60} y={500} width={960} height={780} fill="#E8E0D0" />{Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={100 + k * 115} y={620} width={60} height={620} fill="#F4EEE2" /></g>)}
      <path d="M40 500 L540 320 L1040 500 Z" fill="#F4EEE2" stroke="#D8CCB8" strokeWidth={6} />
      <g transform="translate(540 570)"><rect x={-380} y={-36} width={760} height={72} fill="#FFFFFF" /><text y={18} textAnchor="middle" fill={INK} style={BB(44, 8)}>FEDERAL TRADE COMMISSION</text></g>
      <DCStreet />
      {[0, 1, 2].map((k) => <rect key={`st${k}`} x={160 - k * 40} y={1240 + k * 14} width={760 + k * 80} height={14} fill="#F4EEE2" stroke="#D8CCB8" strokeWidth={3} />)}
      <Cast who="ftcL" pose={act(f, [[s16, 'carry', 'neutral'], [y2025, 'present', 'neutral']])} at={P(780, 1720, 1.0)} f={f} flip />
      <g transform="translate(560 1450) rotate(-4)"><rect x={-110} y={-70} width={220} height={140} rx={8} fill="#C8A46A" /><text y={-10} textAnchor="middle" fill="#3A2A10" style={BB(34, 4)}>CASE FILE</text><text y={34} textAnchor="middle" fill="#3A2A10" style={BB(40, 4)}>AMAZON PRIME</text></g>
      <Tag f={f} at={y2025} x={240} y={1100} text="2025" />
      <Grade id="f3f-g" tint="#FFF0D8" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'headline') {
    // # the settlement: a newspaper front page — AMAZON TO PAY $2.5 BILLION — on a kitchen table, your coffee beside it
    return <Shot cam={still()}>
      <Kitchen id="f3n-k" /><rect x={0} y={900} width={SW} height={SH - 900} fill="#8A5A34" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={940 + k * 170} width={SW} height={5} fill="#7A4A2A" />)}
      <g transform="translate(150 1000)"><ellipse cx={0} cy={0} rx={90} ry={24} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><rect x={-50} y={-30} width={100} height={30} rx={8} fill="#E8B060" stroke={INK} strokeWidth={3} /></g>
      <g transform="translate(540 1300) rotate(-3)"><rect x={-400} y={-480} width={800} height={960} rx={6} fill="#F8F6F0" />
        <text y={-390} textAnchor="middle" fill={INK} style={BB(64, 10)}>THE DAILY HERALD</text><path d="M-360 -360 H360" stroke={INK} strokeWidth={4} />
        <text y={-260} textAnchor="middle" fill={INK} style={BB(86)}>AMAZON TO PAY</text><text y={-150} textAnchor="middle" fill="#C8202E" style={BB(120)}>$2.5 BILLION</text>
        <text y={-80} textAnchor="middle" fill="#6A7280" style={IN(24, 700)}>Prime sign-ups and cancelling at the heart of FTC case</text>
        {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k % 2 ? 20 : -360} y={-30 + Math.floor(k / 2) * 44} width={340} height={14} rx={6} fill="#C8CED8" />)}</g>
      <g transform="translate(940 1000)"><rect x={-50} y={-110} width={100} height={110} rx={10} fill="#FFFFFF" /><path d="M50 -80 q34 0 34 30 q0 30 -34 30" stroke="#FFFFFF" strokeWidth={12} fill="none" /></g>
      <Tag f={f} at={settle} x={540} y={720} text="US CHARGES" />
      <Grade id="f3n-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'longway') {
    // # "made cancelling difficult": you clicking through screen after screen, the progress bar barely moving
    return <Shot cam={still()}>
      <NightOffice id="f3l" /><LightPool id="f3l-l" x={540} y={900} rx={560} ry={560} color="#BFE4FF" o={0.3} />
      {[0, 1, 2, 3].map((k) => <g key={k} opacity={k === 0 ? 1 : on(f, and16 + k * 6, 4)} transform={`translate(${300 + k * 160} ${560 + k * 120}) rotate(${(k - 1.5) * 4})`}><rect x={-200} y={-140} width={400} height={280} rx={16} fill="#FFFFFF" stroke="#C8D0D8" strokeWidth={4} /><circle cx={0} cy={-100} r={18} fill={GOLD} />
        <text y={-70} textAnchor="middle" fill={INK} style={BB(40, 3)}>{['ARE YOU SURE?', 'SPECIAL OFFER', 'TELL US WHY', 'ONE MORE STEP'][k]}</text><rect x={-150} y={20} width={300} height={60} rx={30} fill={k === 3 ? '#C8D0D8' : TEAL} /><text y={60} textAnchor="middle" fill="#FFFFFF" style={BB(30, 3)}>KEEP MY PLAN</text></g>)}
      <rect x={140} y={1240} width={800} height={30} rx={15} fill="#4A5260" /><rect x={140} y={1240} width={60 + 40 * span(f, and16, amazon2)} height={30} rx={15} fill={CORAL} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#1E2230" />
      <Cast who="hero" pose={act(f, [[and16, 'type', 'worried'], [and16 + 30, 'facepalm', 'worried']])} at={P(880, 1720, 0.95)} f={f} flip />
      <Grade id="f3l-g" tint="#BFE4FF" tintO={0.05} vig={0.55} />
    </Shot>
  }
  // # "Amazon did not admit wrongdoing": a company spokesperson at a podium, cameras, a NO ADMISSION line in the statement
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#E8ECF0" />
    {Array.from({ length: 5 * 6 }, (_, k) => <text key={k} x={110 + (k % 5) * 215} y={300 + Math.floor(k / 5) * 150} textAnchor="middle" fill="#B8C0CA" style={BB(46, 8)} opacity={0.6}>STATEMENT</text>)}
    {[100, 980].map((fx) => <g key={fx}><rect x={fx - 4} y={300} width={8} height={1020} fill="#9AA4B0" /><path d={`M${fx} 310 q60 30 0 300 q-60 -30 0 -300`} fill={fx < 540 ? '#3A5AA8' : '#E8685A'} opacity={0.85} /></g>)}
    {[[180, 1260], [900, 1250]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy})`}><path d="M0 0 L-50 180 M0 0 L50 180 M0 0 L0 190" stroke="#3A3A42" strokeWidth={6} /><rect x={-60} y={-70} width={120} height={70} rx={8} fill="#2A2A30" /><circle cx={k ? -60 : 60} cy={-36} r={26} fill="#3A3E48" stroke="#5A6270" strokeWidth={4} /></g>)}
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#3A3E48" />
    <Cast who="nwC" pose={act(f, [[amazon2, 'talk', 'neutral', 'explain', 22], [admit, 'stop', 'neutral']])} at={P(540, 1420, 1.0)} f={f} shadow={false} />
    <g transform="translate(540 1440)"><path d="M-130 0 L130 0 L110 -330 L-110 -330 Z" fill="#2A2E38" /><rect x={-150} y={-360} width={300} height={40} rx={8} fill="#3A3E48" />
      {[-50, 0, 50].map((mx, k) => <g key={k}><path d={`M${mx} -360 L${mx * 1.4} -440`} stroke="#2A2A30" strokeWidth={6} /><rect x={mx * 1.4 - 12} y={-470} width={24} height={36} rx={10} fill={['#D9473A', '#2E6AB8', '#3A3A42'][k]} /></g>)}</g>
    <g opacity={on(f, admit - 2, 8)} transform="translate(540 760)"><rect x={-280} y={-50} width={560} height={100} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" fill={INK} style={BB(52, 4)}>NO ADMISSION OF WRONGDOING</text></g>
    <People n={7} x0={60} x1={1020} y={1900} s={0.6} o={0.85} />
    <Grade id="f3t-g" tint="#FFFFFF" tintO={0.05} vig={0.45} />
  </Shot>
}

// ============================================================ F4 — the Iliad; 42%; the twist; careful readers; payoff (s17–s23)
const FtTwist: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), iliad = c('s17:iliad'), after = c('s17:after'), war = c('s17:war')
  const s18 = c('s18'), d42 = c('s18:42'), said = c('s18:said'), used = c('s18:used')
  const s19 = c('s19'), twist = c('s19:twist')
  const s20 = c('s20'), ten = c('s20:ten'), fewer = c('s20:fewer')
  const s21 = c('s21'), catch21 = c('s21:catch'), never = c('s21:never')
  const s22 = c('s22'), wins = c('s22:wins'), then = c('s22:then'), away = c('s22:away')
  const s23 = c('s23'), card23 = c('s23:card'), pay = c('s23:pay'), betting = c('s23:betting'), forget = c('s23:forget')
  const shot = cut(f, [[s17, 'iliad'], [after, 'troy'], [s18, 'survey'], [said, 'statement'], [s19, 'twist'], [s20, 'chart'], [s21, 'careful'], [s22, 'scale'], [then, 'leave'], [s23, 'final']])
  if (shot === 'iliad') {
    // # the regulator reads from the complaint: the cancel process's internal name — "ILIAD" — highlighted
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A3048" />
      {[0, 1].map((side) => <g key={side} transform={`translate(${side ? 820 : 0} 120)`}><rect x={0} y={0} width={260} height={1220} fill="#4A3424" />{Array.from({ length: 7 }, (_, r) => <g key={r}><rect x={10} y={r * 170 + 150} width={240} height={14} fill="#3A2A1A" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={16 + k * 33} y={r * 170 + 150 - 120 + (k % 3) * 10} width={28} height={120 - (k % 3) * 10} rx={2} fill={['#7A2A2A', '#2A4A6A', '#5A4A2A', '#3A5A3A'][(k + r) % 4]} />)}</g>)}</g>)}
      <LightPool id="f4i-l" x={540} y={900} rx={560} ry={560} color="#FFE6B0" o={0.45} />
      <g transform="translate(540 820) rotate(-3)"><rect x={-360} y={-420} width={720} height={840} rx={6} fill="#FFFDF8" />
        <text y={-340} textAnchor="middle" fill={INK} style={BB(46, 6)}>FTC COMPLAINT · AMAZON</text>
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-300} y={-280 + k * 50} width={560 - (k % 3) * 60} height={14} rx={7} fill="#C8CED8" />)}
        <g opacity={on(f, iliad - 4, 6)}><rect x={-310} y={60} width={620} height={70} rx={8} fill="#FFE07A" /><text x={-290} y={108} fill={INK} style={IN(30, 800)}>cancellation process: “ILIAD”</text></g></g>
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#1E2236" />
      <Cast who="ftcL" pose={act(f, [[s17, 'read', 'neutral'], [iliad, 'point', 'neutral']])} at={P(880, 1720, 0.95)} f={f} flip />
      <Grade id="f4i-g" tint="#FFE6B0" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'troy') {
    // # "a very long poem about a ten-year war": an endless scroll unrolling across a stone floor, Troy's walls and the wooden horse painted on it
    const un = 0.4 + 0.6 * easeInOut(span(f, after, war + 20))
    return <Shot cam={still()}>
      {/* # v2 (2026-12-03): a stone reading hall — columns, scroll shelves, torches, a reading table, you reading on and on */}
      <rect width={SW} height={SH} fill="#5A4632" />{Array.from({ length: 16 }, (_, r) => Array.from({ length: 8 }, (_, k) => <rect key={`${r}-${k}`} x={k * 140 + (r % 2) * 70 - 70} y={r * 76} width={132} height={70} rx={6} fill={(r + k) % 3 ? '#6A5440' : '#64503C'} />))}
      {[60, 1020].map((cx) => <g key={cx}><rect x={cx - 56} y={80} width={112} height={1120} fill="#D8C8A8" stroke="#8A6A3A" strokeWidth={6} />{[-30, 0, 30].map((fx) => <rect key={fx} x={cx + fx - 6} y={100} width={12} height={1080} fill="#BCA884" />)}<rect x={cx - 80} y={50} width={160} height={50} fill="#C8B896" stroke="#8A6A3A" strokeWidth={5} /><rect x={cx - 80} y={1180} width={160} height={40} fill="#C8B896" stroke="#8A6A3A" strokeWidth={5} /></g>)}
      {[[170, 420], [910, 420]].map(([tx, ty], k) => <g key={k}><rect x={tx - 10} y={ty} width={20} height={90} fill="#5A3A1A" /><path d={`M${tx - 26} ${ty} L${tx + 26} ${ty} L${tx + 16} ${ty - 30} L${tx - 16} ${ty - 30} Z`} fill="#8A5A2A" /><path d={`M${tx} ${ty - 100} Q${tx + 30} ${ty - 50} ${tx} ${ty - 30} Q${tx - 30} ${ty - 50} ${tx} ${ty - 100} Z`} fill="#FFB547" /><circle cx={tx} cy={ty - 50} r={110} fill="#FFC870" opacity={0.18} /></g>)}
      <g transform="translate(540 120)">{[0, 1, 2].map((r) => <g key={r}><rect x={-330} y={r * 130} width={660} height={16} fill="#7A5A3A" stroke="#4A3220" strokeWidth={3} />{Array.from({ length: 11 }, (_, k) => <g key={k}><rect x={-310 + k * 58} y={r * 130 - 70} width={44} height={70} rx={20} fill={(k + r) % 3 ? '#F2E2B8' : '#E2C890'} stroke="#8A6A3A" strokeWidth={3} /><circle cx={-288 + k * 58} cy={r * 130 - 35} r={10} fill="#C8A878" /></g>)}</g>)}</g>
      <LightPool id="f4t-l" x={540} y={1100} rx={600} ry={500} color="#FFD8A0" o={0.45} />
      <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#6A5A48" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1240 + k * 110} H1080`} stroke="#5A4A3A" strokeWidth={4} />)}{Array.from({ length: 9 }, (_, k) => <path key={`v${k}`} d={`M${k * 135} 1200 L${k * 135 - 120 + k * 30} 1920`} stroke="#5A4A3A" strokeWidth={4} />)}
      <g transform="translate(540 1450)"><rect x={-420} y={-30} width={840} height={36} rx={6} fill="#8A5A2A" stroke="#4A3220" strokeWidth={5} /><rect x={-390} y={6} width={30} height={260} fill="#6A4220" /><rect x={360} y={6} width={30} height={260} fill="#6A4220" />
        {[[-300, -60], [-230, -50], [260, -60]].map(([sx, sy], k) => <g key={k}><rect x={sx - 34} y={sy} width={68} height={30} rx={14} fill="#F2E2B8" stroke="#8A6A3A" strokeWidth={3} /></g>)}<rect x={-60} y={-80} width={60} height={50} rx={6} fill="#3A2A1A" /><path d="M-30 -80 Q-10 -140 10 -170" stroke="#F2E2B8" strokeWidth={6} fill="none" /></g>
      <Cast who="hero" pose={act(f, [[after, 'read', 'worried'], [war - 6, 'facepalm', 'worried']])} at={P(860, 1760, 0.85)} f={f} flip />
      <g transform="translate(100 900)"><rect x={0} y={-260} width={Math.max(40, 880 * un)} height={520} fill="#F2E2B8" stroke="#B89A6A" strokeWidth={6} />
        <g opacity={un > 0.3 ? 1 : 0}><path d="M60 140 L60 -40 L160 -40 L160 -100 L220 -100 L220 -40 L300 -40 L300 140 Z" fill="#C8A878" stroke="#8A6A3A" strokeWidth={4} />
          {[80, 140, 200, 260].map((tx) => <rect key={tx} x={tx} y={-60} width={20} height={20} fill="#8A6A3A" />)}</g>
        <g opacity={un > 0.6 ? 1 : 0} transform="translate(560 120)"><rect x={-110} y={-90} width={220} height={90} rx={10} fill="#8A5A2A" stroke="#5A3A1A" strokeWidth={4} /><path d="M90 -90 L130 -190 L170 -160 L140 -80 Z" fill="#8A5A2A" stroke="#5A3A1A" strokeWidth={4} />
          {[-80, -30, 30, 80].map((lx) => <rect key={lx} x={lx - 8} y={0} width={16} height={60} fill="#5A3A1A" />)}{[-90, 90].map((wx) => <circle key={wx} cx={wx} cy={70} r={14} fill="#3A2A1A" />)}</g>
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={40} y={-220 + k * 20} width={Math.max(0, 860 * un - 120)} height={6} rx={3} fill="#C8B080" opacity={k > 1 && k < 6 ? 0 : 0.8} />)}
        <circle cx={Math.max(40, 880 * un)} cy={0} r={50} fill="#E2CE9E" stroke="#B89A6A" strokeWidth={6} /></g>
      <g opacity={on(f, war - 2, 8)} transform="translate(540 420)"><rect x={-240} y={-50} width={480} height={100} rx={14} fill="#F2E2B8" stroke="#8A6A3A" strokeWidth={5} /><text y={22} textAnchor="middle" fill="#5A3A1A" style={BB(60, 6)}>THE ILIAD · 10 YEARS</text></g>
      <Grade id="f4t-g" tint="#FFD8A0" tintO={0.1} vig={0.6} />
    </Shot>
  }
  if (shot === 'survey') {
    // # 42%: a row of ten people in a survey hall; four of them light up with a forgotten-subscription question mark
    return <Shot cam={still()}>
      <Office id="f4s" c="#F4F0EA" />
      <g transform="translate(540 420)"><rect x={-300} y={-60} width={600} height={120} rx={14} fill="#2A4A8A" /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BB(64, 6)}>SURVEY · US ADULTS</text></g>
      {Array.from({ length: 10 }, (_, k) => { const hi = k < 4 && on(f, d42 - 4 + k * 3, 6) > 0.5, x = 100 + k * 98
        return <g key={k}><circle cx={x} cy={760} r={36} fill={hi ? CORAL : '#B8C0CA'} /><rect x={x - 34} y={800} width={68} height={130} rx={26} fill={hi ? CORAL : '#B8C0CA'} />
          {hi && <text x={x} y={700} textAnchor="middle" fill={CORAL} style={BB(56)}>?</text>}</g> })}
      <g opacity={on(f, d42 + 8, 8)} transform="translate(540 1100)"><rect x={-130} y={-60} width={260} height={120} rx={16} fill={CORAL} /><text y={30} textAnchor="middle" fill="#FFFFFF" style={BB(96)}>42%</text></g>
      <Cast who="rdA" pose={act(f, [[s18, 'idle', 'neutral'], [d42, 'scratchHead', 'thinking']])} at={P(540, 1720, 0.95)} f={f} />
      <Grade id="f4s-g" tint="#FFFFFF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'statement') {
    // # "forgotten they were still paying": a bank statement with three old subscriptions highlighted in yellow
    return <Shot cam={still()}>
      <Kitchen id="f4b-k" /><rect x={0} y={1000} width={SW} height={SH - 1000} fill="#8A5A34" />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={0} y={1040 + k * 170} width={SW} height={5} fill="#7A4A2A" />)}
      <g transform="translate(960 1060)"><rect x={-40} y={-90} width={80} height={90} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><path d="M40 -66 q28 0 28 24 q0 24 -28 24" stroke="#FFFFFF" strokeWidth={10} fill="none" /></g>
      <g transform="translate(610 1180) rotate(-2) scale(0.88)"><rect x={-380} y={-460} width={760} height={920} rx={6} fill="#FFFFFF" />
        <rect x={-380} y={-460} width={760} height={90} fill="#2A4A8A" /><text x={-340} y={-402} fill="#FFFFFF" style={BB(44, 6)}>BANK STATEMENT</text>
        {['GROCERY', 'STREAMFLIX', 'FUEL', 'FITPRO APP', 'COFFEE', 'CLOUDBOX', 'RENT', 'PHARMACY'].map((t, k) => { const sub = [1, 3, 5].includes(k)
          return <g key={t}>{sub && <rect x={-350} y={-340 + k * 90} width={700} height={70} rx={8} fill="#FFE07A" opacity={on(f, said + k * 2, 6)} />}
            <circle cx={-334} cy={-302 + k * 90} r={8} fill={sub ? CORAL : '#B8C0CA'} /><text x={-320} y={-294 + k * 90} fill={INK} style={IN(26, sub ? 800 : 600)}>{t}</text><text x={320} y={-294 + k * 90} textAnchor="end" fill={INK} style={IN(26, 700)}>{['−$64.20', '−$14.99', '−$41.00', '−$9.99', '−$4.50', '−$11.99', '−$1,200', '−$18.40'][k]}</text></g> })}</g>
      <Cast who="hero" pose={act(f, [[said, 'read', 'thinking'], [used, 'shock', 'shocked']])} at={P(110, 1720, 0.85)} f={f} />
      <Grade id="f4b-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'twist') {
    // # the twist: the newspaper researchers look at the long-run results and freeze
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8E2D8" /><rect x={0} y={160} width={SW} height={520} fill="#D8D0C2" />
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 5 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${110 + k * 215} ${280 + r * 130})`}><rect x={-80} y={-40} width={160} height={70} rx={6} fill="#2A2E36" /><rect x={-70} y={-32} width={140} height={54} fill={(r + k) % 3 ? '#3A4A5E' : '#5A6A4E'} /></g>))}
      <rect x={0} y={680} width={SW} height={660} fill="#E2DCD0" />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${180 + k * 360} 1200)`}><rect x={-140} y={0} width={280} height={18} fill="#8A6A4A" /><rect x={-60} y={-80} width={120} height={78} rx={6} fill="#2A2E36" /><rect x={-52} y={-72} width={104} height={62} fill="#5A6A7E" />{[0, 1, 2].map((j) => <rect key={j} x={60 + j * 8} y={-30 - j * 10} width={60} height={8} fill="#F4F0E6" stroke="#B8B0A0" strokeWidth={2} />)}</g>)}
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#8A8E98" />
      <g transform="translate(540 1000)"><rect x={-240} y={-160} width={480} height={300} rx={16} fill="#1A1A20" /><rect x={-224} y={-144} width={448} height={268} rx={8} fill="#FFFFFF" />
        <text y={-60} textAnchor="middle" fill={INK} style={BB(44, 4)}>RESULTS · 2 YEARS</text><text y={40} textAnchor="middle" fill="#C8202E" style={BB(90)} opacity={on(f, twist - 2, 6)}>?!</text></g>
      {(['resFT', 'rdB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s19, 'lookFar', 'thinking'], [twist, 'shock', 'shocked']])} at={P(k ? 880 : 200, 1720, 0.95)} f={f} flip={k === 1} seed={k + 2} />)}
      <Grade id="f4w-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'chart') {
    // # over two years: the auto-renew line rises first, then sinks below the plain trial — 10% fewer subscribers
    const t = easeInOut(span(f, s20, fewer + 10))
    const A = [0.2, 0.42, 0.52, 0.56, 0.58, 0.6, 0.62, 0.63], B = [0.2, 0.5, 0.6, 0.6, 0.57, 0.55, 0.54, 0.53]
    const pts = (arr: number[]) => arr.slice(0, Math.max(2, Math.round(t * arr.length))).map((v, k) => `${k ? 'L' : 'M'}${180 + k * 110} ${1000 - v * 700}`).join(' ')
    return <Shot cam={still()}>
      <Office id="f4c-o" c="#F2EEE6" /><rect x={120} y={220} width={840} height={880} rx={14} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={6} />
      <text x={540} y={300} textAnchor="middle" fill={INK} style={BB(50, 6)}>SUBSCRIBERS · 24 MONTHS</text>
      <path d="M170 1000 H940 M170 1000 V360" stroke="#8A929E" strokeWidth={4} />
      <path d={pts(A)} stroke={TEAL} strokeWidth={12} fill="none" strokeLinejoin="round" /><path d={pts(B)} stroke={CORAL} strokeWidth={12} fill="none" strokeLinejoin="round" />
      <g transform="translate(260 1060)"><rect x={-20} y={-14} width={40} height={14} fill={TEAL} /><text x={36} y={0} fill={INK} style={BB(30, 3)}>TRIAL ENDS</text></g>
      <g transform="translate(620 1060)"><rect x={-20} y={-14} width={40} height={14} fill={CORAL} /><text x={36} y={0} fill={INK} style={BB(30, 3)}>AUTO-RENEW</text></g>
      <g opacity={on(f, ten - 2, 8)} transform="translate(780 560)"><rect x={-150} y={-46} width={300} height={92} rx={14} fill={CORAL} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(56, 3)}>10% FEWER</text></g>
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#C8C0B0" />
      <Cast who="resFT" pose={act(f, [[s20, 'point', 'thinking'], [fewer, 'shrug', 'shocked']])} at={P(540, 1720, 0.95)} f={f} />
      <Grade id="f4c-g" tint="#FFFFFF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'careful') {
    // # careful readers saw the catch: one reads the fine print with a magnifier at the sign-up stand, then walks away
    const w = walking(f, never - 6, never + 40, 460, 920, 'smiling')
    return <Shot cam={still()}>
      <Sky id="f4k" top="#8CCEF2" bottom="#FFF0D8" />
      <City y={1100} seed={14} h={1.1} />
      <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#D8D0C2" />
      <g transform="translate(260 1380)"><rect x={-170} y={-500} width={340} height={500} rx={16} fill={TEAL} /><rect x={-140} y={-460} width={280} height={260} rx={10} fill="#FFFFFF" />
        <text y={-390} textAnchor="middle" fill={INK} style={BB(44)}>FREE TRIAL!</text><text y={-230} textAnchor="middle" fill="#9AA0A8" style={IN(12, 600)}>auto-renews at $14.99/mo · card required</text>
        <rect x={-110} y={-170} width={220} height={60} rx={30} fill={CORAL} /><text y={-130} textAnchor="middle" fill="#FFFFFF" style={BB(34, 3)}>SIGN UP</text></g>
      {f < never - 6 && <g transform="translate(380 1150) rotate(-30)"><rect x={-14} y={60} width={28} height={130} rx={10} fill="#6A4224" /><circle r={66} fill="#DFF2FA" opacity={0.4} /><circle r={66} fill="none" stroke="#C8A04A" strokeWidth={14} /></g>}
      <Cast who="rdB" pose={w.pose ?? act(f, [[s21, 'read', 'thinking'], [catch21, 'crossNoA', 'smug']])} at={P(w.x, 1720, 1.0)} f={f} flip={!w.flip && f < never - 6} />
      <People n={6} x0={560} x1={1040} y={1340} s={0.5} o={0.6} />
      <Grade id="f4k-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'scale') {
    // # the card wins the first months: a trophy for MONTHS 1-4 on the scoreboard, the card on a podium
    return <Shot cam={still()}>
      <Mall id="f4z" />
      <g transform="translate(540 900)"><rect x={-160} y={0} width={320} height={260} fill="#C8A04A" stroke={INK} strokeWidth={5} /><text y={160} textAnchor="middle" fill="#FFFFFF" style={BB(80)}>1</text>
        <Card x={0} y={-130} s={0.9} />
        <g opacity={on(f, wins - 2, 6)} transform="translate(0 -360)"><path d="M-80 -60 L80 -60 L60 40 Q0 80 -60 40 Z" fill={GOLD} stroke={INK} strokeWidth={5} /><rect x={-20} y={60} width={40} height={50} fill={GOLD} /><rect x={-60} y={110} width={120} height={20} fill={GOLD} /></g></g>
      <g transform="translate(540 1270)"><rect x={-180} y={-40} width={360} height={80} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" fill={INK} style={BB(46, 4)}>MONTHS 1–4</text></g>
      <Grade id="f4z-g" tint="#FFFFFF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'leave') {
    // # then it scares the careful people away: a queue at the sign-up stand turns and walks off, leaving it empty
    return <Shot cam={still()}>
      <Mall id="f4l" />
      <g transform="translate(220 1380)"><rect x={-150} y={-460} width={300} height={460} rx={16} fill={TEAL} /><rect x={-120} y={-420} width={240} height={220} rx={10} fill="#FFFFFF" /><text y={-320} textAnchor="middle" fill={INK} style={BB(40)}>FREE TRIAL!</text></g>
      {(['rdA', 'rdB', 'pubA', 'pubB'] as const).map((who, k) => { const w = walking(f, then + k * 4, then + 50 + k * 4, 420 + k * 130, 900 + k * 120, 'neutral')
        return <Cast key={who} who={who} pose={w.pose ?? act(f, [[s22, 'idle', 'neutral']])} at={P(w.x, 1720 - (k % 2) * 30, 0.85)} f={f} flip={w.flip} seed={k + 1} /> })}
      <Grade id="f4l-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  // # callback (new ending, owner 2026-11-24): you on the sofa, the trial asks for your card — it isn't asking how you'll pay,
  // # it's betting you'll forget: the CANCEL TRIAL! sticky note on the phone peels off and fades on "forget"
  const peel = span(f, forget, forget + 24)
  return <Shot cam={still()}>
    <Living id="f4f" />
    <SofaSeat />
    <Cast who="hero" pose={act(f, [[s23, sit('phone'), 'thinking'], [betting, sit('phone'), 'neutral'], [forget, sit('think'), 'worried']])} at={{ x: 330, y: 1440, scale: 1.05 }} f={f} />
    <SofaFront />
    <Phone x={760} y={1000} s={0.62} r={8}><rect x={-150} y={-290} width={300} height={120} fill={TEAL} /><text y={-220} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>STREAMFLIX</text>
      <text y={-110} textAnchor="middle" fill={INK} style={BB(56)}>30 DAYS FREE</text>
      <g opacity={on(f, card23 - 4, 6)}><text x={-120} y={-40} fill="#5A5A66" style={IN(20, 700)}>CARD NUMBER (REQUIRED)</text><rect x={-120} y={-26} width={240} height={56} rx={10} fill="#F2F4F6" stroke={INK} strokeWidth={3} /><text x={-104} y={10} fill={INK} style={IN(24, 700)}>•••• 4821</text></g>
      <g opacity={on(f, pay - 4, 6)}><rect x={-120} y={60} width={240} height={76} rx={38} fill={TEAL} /><text y={108} textAnchor="middle" fill="#FFFFFF" style={BB(30, 2)}>START FREE TRIAL</text></g></Phone>
    {/* # the sticky note beside the phone: appears on "betting", peels off and fades on "forget" */}
    <g opacity={on(f, betting - 2, 6) * (1 - peel)} transform={`translate(${560 + peel * 40} ${720 + peel * 260}) rotate(${-8 + peel * 50})`}>
      <rect x={-110} y={-90} width={220} height={180} fill="#FFE27A" /><rect x={-110} y={-90} width={220} height={26} fill="#F2CC4A" />
      <text y={-8} textAnchor="middle" fill={INK} style={BB(50, 2)}>CANCEL</text><text y={46} textAnchor="middle" fill={CORAL} style={BB(50, 2)}>TRIAL!</text></g>
    <Grade id="f4f-g" tint="#FFE2B0" tintO={0.1} vig={0.42} />
  </Shot>
}

const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
export const FTRIAL2 = [
  makePiece('ft-open', 'Story Short (redo, "you" story): you on your sofa tapping START FREE TRIAL; a CANCEL TRIAL! note on the fridge you walk past; the bank alert -$14.99; the company\'s GROWTH PLAN whiteboard FREE TRIAL → YOUR CARD → AUTO-RENEW; the sign-up form with CARD NUMBER (REQUIRED); a newspaper newsroom and press hall; a city of 2 million readers lighting up; door GROUP 1 · TRIAL swinging shut; GROUP 2 machine turning TRIAL into PAID', {
    canvas: 'tall', mood: 'light', Component: FtOpen,
    beats: [...beat('s1', ['', 'free', 'you#2', 'cancel', 'then', 'charge']), ...beat('s2', ['', 'luck', 'plan', 'and', 'card']), ...beat('s3', ['', 'newspaper', 'tested', 'more', 'readers']), ...beat('s4', ['', 'trial', 'ended']), ...beat('s5', ['', 'turned', 'subscription', 'unless'])],
    scenes: [S('s1', 'your sofa', ['living room', 'you on the sofa', 'phone with START FREE TRIAL', 'lamp', 'window']), S('s1:you#2', 'kitchen fridge', ['fridge with CANCEL TRIAL note', 'kitchen counter', 'window', 'you walking past']),
      S('s1:then', 'bank alert', ['living room', 'phone bank alert -$14.99', 'you shocked']), S('s2', 'growth plan', ['office', 'whiteboard flow', 'three staff', 'city window']), S('s2:and', 'sign-up form', ['laptop sign-up form', 'card field highlighted', 'bank card']),
      S('s3', 'newsroom', ['newsroom desks', 'newspaper banner', 'press rollers', 'researcher', 'reader']), S('s3:more', 'reader city', ['dusk apartment blocks', 'lit windows with readers', '2 MILLION+ label']),
      S('s4', 'trial door', ['door swinging shut', 'GROUP 1 sign', 'TRIAL ENDED card', 'reader', 'plant']), S('s5', 'renew machine', ['subscription machine', 'TRIAL and PAID tickets', 'CANCEL? card', 'reader'])],
    sfx: [['s1:charge', 'thud', 0.35]],
  }),
  makePiece('ft-how', 'Story Short (redo): scoreboard AUTO-RENEW +20%; a tablet with 41 unread issues; a reading-time dashboard BARELY READ IT; your trial calendar DAY 30 circled; WITHOUT YOUR CARD the trial ends at a gate ($0); you pressing PAY yourself; WITH YOUR CARD a machine prints a receipt by itself; a phone maze of menus hiding cancel; two identical trial cards NO CARD / CARD ON FILE; you asleep on the sofa', {
    canvas: 'tall', mood: 'light', Component: FtHow,
    beats: [...beat('s6', ['', 'four', 'won', 'twenty', 'paying']), ...beat('s7', ['', 'half', 'want', 'many', 'read']), ...beat('s8', ['', 'last', 'trial']), ...beat('s9', ['', 'card', 'nothing', 'ends', 'and', 'choose', 'pay']),
      ...beat('s10', ['', 'card', 'flips', 'payment', 'and', 'stop', 'cancel']), ...beat('s11', ['', 'price', 'the', 'difference', 'nothing'])],
    scenes: [S('s6', 'scoreboard', ['bar chart board', 'AUTO-RENEW +20%', 'two researchers', 'office']), S('s7', 'unread tablet', ['tablet with 41 unread', 'table', 'reader on her phone', 'window']), S('s7:many', 'reading dashboard', ['reading-time bars', 'BARELY READ IT', 'researcher']),
      S('s8', 'last day', ['night living room', 'trial calendar day 30 circled', 'you reading']), S('s9', 'no-card gate', ['gate', 'trial ticket fading', 'closed wallet', 'you shrugging']), S('s9:and', 'pay button', ['kiosk with PAY button', 'YOUR CHOICE tag', 'you pointing']),
      S('s10', 'auto-pay machine', ['AUTO-PAY machine', 'card inside', 'receipt printing', 'you shocked']), S('s10:and', 'cancel maze', ['night living room', 'phone menu maze', 'tiny cancel link', 'you worried']),
      S('s11', 'two trials', ['two identical trial cards', 'NO CARD and CARD ON FILE tags', 'you shrugging']), S('s11:the', 'asleep', ['night living room', 'you asleep', 'clock', 'zzz'])],
    sfx: [],
  }),
  makePiece('ft-hard', 'Story Short (redo): you napping in a garden hammock (EASIEST THING EVER); a 72% donut chart; JAN–APR calendar pages each stamped -$14.99; a winding staircase of "Are you sure?" screens up to a tiny cancel door; the FTC building with an AMAZON PRIME case file; a front page AMAZON TO PAY $2.5 BILLION; you clicking through screen after screen; a spokesperson at a podium: NO ADMISSION OF WRONGDOING', {
    canvas: 'tall', mood: 'light', Component: FtHard,
    beats: [...beat('s12', ['', 'nothing', 'easiest', 'world']), ...beat('s13', ['', 'study', 'reader', '72', 'cancelling', 'month']), ...beat('s14', ['', 'month', 'card', 'charged']), ...beat('s15', ['', 'further', 'hard', 'purpose']),
      ...beat('s16', ['', 'pay', 'billion', 'twenty', 'settle', 'charges', 'signed', 'prime', 'consent', 'and#2', 'difficult', 'amazon#2', 'admit'])],
    scenes: [S('s12', 'garden hammock', ['garden', 'trees', 'hammock', 'you napping', 'flowers']), S('s13', 'donut chart', ['72% donut chart', 'researcher', 'office']), S('s14', 'monthly charges', ['JAN-APR calendar pages', '-$14.99 stamps', 'bank card', 'you']),
      S('s15', 'cancel stairs', ['winding staircase of screens', 'tiny cancel door', 'you climbing', 'dusk sky']), S('s16', 'ftc building', ['FTC building', 'columns', 'lawyer with case file', '2025 tag']),
      S('s16:settle', 'front page', ['newspaper front page $2.5 BILLION', 'kitchen table', 'coffee']), S('s16:and#2', 'click-through', ['stack of cancel screens', 'progress bar', 'you frustrated']), S('s16:amazon#2', 'podium', ['statement wall', 'podium with mics', 'spokesperson', 'NO ADMISSION banner', 'crowd'])],
    sfx: [],
  }),
  makePiece('ft-twist', 'Story Short (redo): the FTC complaint with "ILIAD" highlighted; an endless scroll painted with Troy and the wooden horse (THE ILIAD · 10 YEARS); a survey row of ten people, four lit up (42%); a bank statement with three forgotten subscriptions highlighted; researchers stunned by RESULTS · 2 YEARS; a 24-month chart where auto-renew sinks below (10% FEWER); a careful reader reading the fine print with a magnifier, walking away; the card on a podium with a trophy (MONTHS 1–4); a queue leaving the sign-up stand; you on the sofa: DOING NOTHING = $', {
    canvas: 'tall', mood: 'light', Component: FtTwist,
    beats: [...beat('s17', ['', 'regulator', 'name', 'process', 'iliad', 'after', 'poem', 'war']), ...beat('s18', ['', 'rare', 'survey', '42', 'said', 'forgotten', 'paying', 'subscription', 'used']), ...beat('s19', ['', 'twist']), ...beat('s20', ['', 'years', 'ten', 'fewer', 'more']),
      ...beat('s21', ['', 'catch', 'never']), ...beat('s22', ['', 'wins', 'then', 'scares', 'away']), ...beat('s23', ['', 'card', 'pay', 'betting', 'forget'])],
    scenes: [S('s17', 'ftc complaint', ['complaint document', 'ILIAD highlighted', 'lawyer reading', 'desk light']), S('s17:after', 'iliad scroll', ['endless scroll', 'Troy walls', 'wooden horse', 'stone hall']),
      S('s18', 'survey row', ['ten people', 'four highlighted', '42% badge', 'office']), S('s18:said', 'bank statement', ['bank statement', 'three subscriptions highlighted', 'you reading']),
      S('s19', 'stunned researchers', ['newsroom screens', 'results laptop ?!', 'two researchers shocked']), S('s20', 'two-year chart', ['24-month line chart', '10% FEWER badge', 'researcher']),
      S('s21', 'fine print', ['sign-up stand', 'magnifier', 'careful reader walking away', 'city']), S('s22', 'card trophy', ['podium with card', 'trophy', 'MONTHS 1-4 label']), S('s22:then', 'queue leaves', ['sign-up stand', 'four people walking off', 'city']),
      S('s23', 'sofa callback', ['living room', 'you on the sofa', 'phone asks CARD NUMBER', 'CANCEL TRIAL! note peels away'])],
    sfx: [['s20:fewer', 'ding', 0.35]],
  }),
]
