// ============================================================
// STORY SHORT — "6 Billionaires Fled California to Dodge a Tax. Then It Lost." (2026-11-24, job 20261124-0751)
// True story. New characters: page, brin, thiel (outfit cues only), mover, camp (campaign staffer), parent; jensen look
// reused for the same real person. Fresh sets: a hillside mansion street on New Year's Eve, a packed mansion, a tech
// campus, an art-filled office, a desert freeway, a beach, a print shop, the Capitol in Sacramento, a gold vault, a
// calendar wall, two bedrooms at dawn, Miami waterfront, a Nevada lake border, a US map, a magazine, a Santa Clara
// street, a campaign war room, a TV studio, a rally, a balance, a polling place, a newsroom, a family kitchen.
// Still camera except two beats. 2 SFX. Motion on cues only. Nothing covers anything.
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
const sit = (id: string, extra: object = {}) => ({ ...getPose(id), rl: getPose('sit').rl, ll: getPose('sit').ll, ...extra })
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const GOLD = ['#FFE08A', '#F2B83A', '#B8801A']
const CA = '#2E5AA8', NO = '#D9473A', YES = '#2E9A5A'

// ------------------------------------------------------------ shared sets + props
const Sky: React.FC<{ id: string; top: string; bottom: string; h?: number; stars?: number }> = ({ id, top, bottom, h = SH, stars = 0 }) => (
  <g><defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs><rect width={SW} height={h} fill={`url(#${id}-sky)`} />
    {Array.from({ length: stars }, (_, k) => <circle key={k} cx={rnd(k) * SW} cy={rnd(k + 50) * h * 0.5} r={1.5 + rnd(k + 9) * 2} fill="#FFFFFF" opacity={0.5} />)}</g>
)
const City: React.FC<{ y: number; c?: [string, string]; win?: string; lit?: number; h?: number; seed?: number }> = ({ y, c = ['#C8D8E8', '#B8CADC'], win = '#FFFFFF', lit = 0.1, h = 1, seed = 0 }) => (
  <g>{Array.from({ length: 12 }, (_, k) => { const bw = 80 + Math.floor(rnd(k + seed) * 60), bh = (160 + rnd(k * 3 + seed) * 300) * h, bx = k * 92 - 20
    return <g key={k}><rect x={bx} y={y - bh} width={bw} height={bh} fill={c[k % 2]} />{Array.from({ length: Math.floor(bh / 40) * 3 }, (_, w) => rnd(w * 7 + k * 13 + seed) < lit && <rect key={w} x={bx + 10 + (w % 3) * (bw - 20) / 3} y={y - bh + 14 + Math.floor(w / 3) * 40} width={(bw - 20) / 3 - 8} height={20} rx={2} fill={win} opacity={0.85} />)}</g> })}</g>
)
const Palm: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#2E5A3A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 Q-10 -380 30 -700" stroke={c} strokeWidth={26} fill="none" />
    {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M30 -700 q${Math.cos((a * Math.PI) / 180) * 130} ${-40 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 240} 70`} stroke={c} strokeWidth={20} fill="none" strokeLinecap="round" />)}</g>
)
const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" /><rect x={-56} y={-108} width={112} height={18} rx={6} fill="#D8683E" />
    {[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill={rr % 2 ? '#3FA06A' : '#2E8A56'} transform={`rotate(${rr} 0 -96)`} />)}</g>
)
const Floor: React.FC<{ y: number; a?: string; b?: string }> = ({ y, a = '#C88A5A', b = '#B07648' }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={0} y={y + 12 + k * 46 * (1 + k * 0.12)} width={SW} height={5} fill={b} />)}</g>
)
const BoxC: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 -60 L70 -60 L70 50 L-70 50 Z" fill="#D8A86A" stroke="#A87A3E" strokeWidth={4} /><path d="M-70 -60 L-50 -80 L90 -80 L70 -60 Z" fill="#E8BC80" stroke="#A87A3E" strokeWidth={4} />
    <path d="M70 -60 L90 -80 L90 30 L70 50 Z" fill="#B88A50" />{label && <text y={8} textAnchor="middle" fill="#6A4A20" style={BB(30, 3)}>{label}</text>}</g>
)
const Truck: React.FC<{ x: number; y: number; s?: number; flip?: boolean; label?: string }> = ({ x, y, s = 1, flip, label = 'MOVERS' }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><rect x={-260} y={-300} width={380} height={260} rx={10} fill="#F4F4F6" stroke="#B8C0C8" strokeWidth={5} />
    <text x={-70} y={-150} textAnchor="middle" fill="#F28C2A" style={BB(64, 6)} transform={flip ? 'scale(-1 1) translate(140 0)' : undefined}>{label}</text>
    <path d="M120 -220 L210 -220 L250 -140 L250 -40 L120 -40 Z" fill="#F28C2A" stroke="#A8520E" strokeWidth={5} /><path d="M140 -200 L200 -200 L230 -140 L140 -140 Z" fill="#9ACDE8" />
    {[-180, 0, 190].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={40} fill="#2A2A30" /><circle cx={wx} cy={-30} r={16} fill="#9A9AA2" /></g>)}</g>
)
const Mansion: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-300} y={-380} width={600} height={380} fill="#F2E8D8" stroke="#C8B89E" strokeWidth={6} />
    <path d="M-330 -380 L0 -520 L330 -380 Z" fill="#B85A3E" stroke="#8A3E2A" strokeWidth={6} />
    {[-220, -110, 110, 220].map((wx) => <rect key={wx} x={wx - 36} y={-320} width={72} height={100} rx={4} fill={lit > 0.5 ? '#FFE6A0' : '#9AB8D0'} />)}
    {[-220, 220].map((wx) => <rect key={wx} x={wx - 36} y={-170} width={72} height={100} rx={4} fill={lit > 0.5 ? '#FFE6A0' : '#9AB8D0'} />)}
    <rect x={-50} y={-180} width={100} height={180} rx={6} fill="#6A3A22" /><circle cx={30} cy={-90} r={6} fill="#E8C060" /></g>
)
const Firework: React.FC<{ x: number; y: number; t: number; c: string }> = ({ x, y, t, c }) => t > 0 && t < 1 ? (
  <g opacity={1 - t}>{Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2, r = 30 + 140 * t
    return <path key={k} d={`M${x + Math.cos(a) * r * 0.6} ${y + Math.sin(a) * r * 0.6} L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`} stroke={c} strokeWidth={6} strokeLinecap="round" /> })}</g>
) : null
const Cal: React.FC<{ x: number; y: number; s?: number; top: string; big: string; r?: number; o?: number; c?: string }> = ({ x, y, s = 1, top, big, r = 0, o = 1, c = '#D9473A' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-150} y={-170} width={300} height={330} rx={14} fill="#000" opacity={0.18} transform="translate(8 10)" />
    <rect x={-150} y={-170} width={300} height={330} rx={14} fill="#FFFDF6" /><rect x={-150} y={-170} width={300} height={90} rx={14} fill={c} /><rect x={-150} y={-100} width={300} height={20} fill={c} />
    <text y={-108} textAnchor="middle" fill="#FFFFFF" style={BB(56, 6)}>{top}</text><text y={110} textAnchor="middle" fill={INK} style={BB(big.length > 2 ? 140 : 200)}>{big}</text>
    {[-80, 80].map((d) => <rect key={d} x={d - 10} y={-196} width={20} height={50} rx={10} fill="#9AA0A8" />)}</g>
)
const Bills: React.FC<{ x: number; y: number; n: number; w?: number }> = ({ x, y, n, w = 200 }) => (
  <g>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, k) => <g key={k} transform={`translate(${x + ((k % 2) - 0.5) * 6} ${y - 34 * (k + 1)})`}><rect x={-w / 2} y={0} width={w} height={30} rx={4} fill="#7AC88A" stroke="#4A9A5A" strokeWidth={3} /><rect x={-24} y={0} width={48} height={30} fill="#F4EAD8" /></g>)}</g>
)
const People: React.FC<{ n: number; x0: number; x1: number; y: number; s?: number; o?: number }> = ({ n, x0, x1, y, s = 1, o = 0.9 }) => (
  <Crowd n={n} x0={x0} x1={x1} y={y} s={s} colors={['#5A6A8A', '#8A5A4A', '#4A7A5A', '#7A6A9A', '#9A7A4A']} o={o} />
)
// # the outline of California (simplified)
const CAshape = 'M120 60 L300 40 L310 300 L520 520 L600 640 L640 780 L560 800 L470 720 L360 660 L300 560 L200 470 L150 330 L110 200 Z'

// # wall dressing for interiors: shelves of binders, two frames, a clock, a plant (keeps every interior a real room)
const Dress: React.FC<{ id: string; dark?: boolean }> = ({ id, dark }) => (
  <g>
    <rect x={40} y={180} width={300} height={420} rx={8} fill={dark ? '#4A3E36' : '#8A6A4A'} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={50} y={300 + r * 130} width={280} height={12} fill={dark ? '#2E2620' : '#6A4A30'} />
      {Array.from({ length: 7 }, (_, k) => <rect key={k} x={60 + k * 38} y={200 + r * 130 + ((k * 13) % 20)} width={30} height={100 - ((k * 13) % 20)} rx={3} fill={['#D9473A', '#2E5AA8', '#F2B83A', '#2E9A5A', '#8A6AA8'][(k + r) % 5]} />)}</g>)}
    {[[760, 260], [900, 300]].map(([fx, fy], k) => <g key={k}><rect x={fx - 60} y={fy - 70} width={120} height={140} rx={4} fill="#C8A04A" /><rect x={fx - 48} y={fy - 58} width={96} height={116} fill={k ? '#E8E0D0' : '#9ACDE8'} /></g>)}
    <g transform="translate(560 260)"><circle r={60} fill="#FFFDF6" stroke={dark ? '#8A8A92' : '#5A3E2A'} strokeWidth={8} /><path d="M0 0 L0 -40 M0 0 L28 10" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
    <LightPool id={`${id}-dl`} x={540} y={400} rx={520} ry={300} color="#FFF4D8" o={dark ? 0.15 : 0.25} />
  </g>
)
// ============================================================ C1 — packing on New Year's Eve; who left; the tax (s1–s6)
const CtOpen: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), some = c('s1:some'), packing = c('s1:packing')
  const s2 = c('s2'), larry = c('s2:larry'), the2 = c('s2:the'), all2 = c('s2:all'), california2 = c('s2:california')
  const s3 = c('s3'), they2 = c('s3:they#2'), exist = c('s3:exist')
  const s4 = c('s4'), forty = c('s4:40'), ballot = c('s4:ballot')
  const s5 = c('s5'), five = c('s5:five'), owned = c('s5:owned')
  const s6 = c('s6'), bill = c('s6:bill'), billion6 = c('s6:billion#2')
  const shot = cut(f, [[s1, 'street'], [some, 'packing'], [s2, 'campus'], [the2, 'thiel'], [all2, 'freeway'], [s3, 'beach'], [they2, 'print'], [s4, 'capitol'], [s5, 'notice'], [s6, 'vault']])
  if (shot === 'street') {
    // # New Year's Eve 2025 on a hillside mansion street: fireworks over the hills, moving trucks parked in every driveway (camera eases in)
    const cam = camAt(f, [[s1, 540, 1000, 1], [s1 + 6, 540, 960, 1.08]], 50)
    return <Shot cam={cam}>
      <Sky id="c1s" top="#0E1430" bottom="#4A3A6A" stars={40} />
      <path d="M0 900 Q300 760 600 860 Q860 780 1080 860 L1080 1100 L0 1100 Z" fill="#2A2440" />
      <City y={1000} c={['#2A2848', '#24223E']} win="#FFD8A0" lit={0.5} seed={3} h={0.6} />
      {[[200, 300, '#FFD06A', 0], [760, 240, '#E8685A', 8], [520, 380, '#6AF2A8', 16], [920, 420, '#8AB8FF', 24]].map(([fx, fy, fc, d], k) => <Firework key={k} x={fx as number} y={fy as number} t={span(f, s1 + (d as number), s1 + (d as number) + 40)} c={fc as string} />)}
      <g transform="translate(300 1260)"><Mansion x={0} y={0} s={0.9} /></g><g transform="translate(860 1220)"><Mansion x={0} y={0} s={0.75} /></g>
      <rect x={0} y={1260} width={SW} height={SH - 1260} fill="#3A3A44" /><path d="M0 1300 H1080" stroke="#5A5A64" strokeWidth={6} />
      <Truck x={300} y={1560} s={0.8} /><Truck x={860} y={1520} s={0.62} flip />
      <Palm x={60} y={1300} s={0.7} c="#1E2A2E" /><Palm x={1040} y={1280} s={0.6} c="#1E2A2E" />
      <g transform="translate(540 380)"><rect x={-180} y={-44} width={360} height={88} rx={12} fill="#FFFFFF" opacity={0.92} /><text y={20} textAnchor="middle" fill={INK} style={BB(56, 6)}>DEC 31 · 2025</text></g>
      <Grade id="c1s-g" tint="#4A3A8A" tintO={0.14} vig={0.55} />
    </Shot>
  }
  if (shot === 'packing') {
    // # inside a mansion: movers wrap a grand piano and carry paintings and boxes past a chandelier
    return <Shot cam={still()}>
      <rect width={SW} height={1340} fill="#F2E6D4" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190 + 20} y={180} width={150} height={1100} rx={8} fill="#F6ECDC" />)}
      <g transform="translate(540 200)"><path d="M0 -100 V0" stroke="#C8A04A" strokeWidth={6} /><path d="M-200 40 Q0 130 200 40" stroke="#C8A04A" strokeWidth={10} fill="none" />{[-200, -100, 0, 100, 200].map((cx) => <circle key={cx} cx={cx} cy={cx === 0 ? 80 : 50} r={14} fill="#FFE07A" />)}<LightPool id="c1p-ch" x={0} y={80} rx={340} ry={180} color="#FFE6A0" o={0.5} /></g>
      <rect x={640} y={300} width={360} height={440} rx={8} fill="#FFFFFF" /><rect x={656} y={316} width={328} height={408} fill="#1E2A4A" /><City y={724} c={['#2A3A5A', '#24324E']} win="#FFD8A0" lit={0.5} seed={6} h={0.6} />
      <rect x={80} y={340} width={260} height={200} rx={6} fill="#C8A04A" /><rect x={92} y={352} width={236} height={176} fill="#7AB8D8" opacity={0.25} /><text x={210} y={460} textAnchor="middle" fill="#8A7A6A" style={BB(30, 4)}>(PAINTING GONE)</text>
      <Floor y={1340} a="#8A5A34" b="#7A4E2C" />
      {/* # the piano under a moving blanket */}
      <g transform="translate(700 1340)"><path d="M-260 -40 Q-260 -260 -40 -280 L240 -280 L240 -40 Z" fill="#5A6A8A" /><path d="M-240 -60 Q-240 -240 -40 -260 L220 -260" stroke="#7A8AAA" strokeWidth={6} fill="none" />{[-200, 0, 200].map((lx) => <rect key={lx} x={lx - 10} y={-40} width={20} height={60} fill="#2A2A30" />)}</g>
      <Cast who="mover" pose={act(f, [[some, 'carry', 'neutral']])} at={P(220, 1720, 0.95)} f={f} /><BoxC x={226} y={1440} s={0.9} label="ART" />
      <Cast who="mover" pose={act(f, [[some, 'hold', 'neutral'], [packing, 'carryHeavy', 'worried']])} at={P(460, 1700, 0.9)} f={f} seed={4} />
      <g transform="translate(470 1380) rotate(-8)"><rect x={-90} y={-120} width={180} height={150} rx={4} fill="#C8A04A" /><rect x={-78} y={-108} width={156} height={126} fill="#8AB8D8" /></g>
      <Grade id="c1p-g" tint="#FFE2B0" tintO={0.08} vig={0.45} />
    </Shot>
  }
  if (shot === 'campus') {
    // # a bright tech campus: Page and Brin walk out with boxes past bikes and a fountain (TAGS: LARRY PAGE, SERGEY BRIN)
    return <Shot cam={still()}>
      <Sky id="c1c" top="#8CCEF2" bottom="#FFF0D8" />
      <rect x={60} y={560} width={960} height={600} fill="#E8ECF0" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={90 + k * 160} y={620} width={130} height={480} fill="#9ACDE8" opacity={0.8} />)}
      {[['#4285F4', 120], ['#EA4335', 300], ['#FBBC05', 480], ['#34A853', 660]].map(([cc, x], k) => <rect key={k} x={x as number} y={540} width={180} height={30} fill={cc as string} />)}
      <rect x={0} y={1160} width={SW} height={SH - 1160} fill="#9AC07A" /><path d="M300 1920 L460 1160 L620 1160 L780 1920 Z" fill="#D8D0C2" />
      <g transform="translate(860 1300)"><ellipse rx={150} ry={40} fill="#5AA8D8" /><rect x={-14} y={-120} width={28} height={120} fill="#9AA4B0" /></g>
      {[[120, 1300], [190, 1300]].map(([bx, by], k) => <g key={k} transform={`translate(${bx} ${by})`}><circle cx={-30} cy={0} r={28} fill="none" stroke="#3A3A42" strokeWidth={6} /><circle cx={34} cy={0} r={28} fill="none" stroke="#3A3A42" strokeWidth={6} /><path d="M-30 0 L0 -40 L34 0 M0 -40 L20 -40" stroke={['#4285F4', '#EA4335'][k]} strokeWidth={6} fill="none" /></g>)}
      <Cast who="page" pose={act(f, [[s2, 'carry', 'neutral']])} at={P(380, 1720, 1.0)} f={f} /><BoxC x={386} y={1430} s={0.9} />
      <Cast who="brin" pose={act(f, [[s2, 'carry', 'neutral']])} at={P(680, 1720, 1.0)} f={f} flip /><BoxC x={674} y={1430} s={0.9} />
      <Tag f={f} at={larry - 2} x={300} y={1120} text="LARRY PAGE" /><Tag f={f} at={larry + 20} x={760} y={1120} text="SERGEY BRIN" />
      <Grade id="c1c-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'thiel') {
    // # Peter Thiel's office: art crates, an empty bookcase, a globe — he tapes the last box (TAG)
    return <Shot cam={still()}>
      <rect width={SW} height={1340} fill="#3A3A44" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={160} width={110} height={1100} rx={6} fill="#44444E" />)}
      <rect x={560} y={240} width={460} height={500} rx={8} fill="#2A2A34" /><City y={740} c={['#C8D8E8', '#B8CADC']} seed={11} h={1.0} /><rect x={560} y={240} width={460} height={500} rx={8} fill="none" stroke="#5A5A64" strokeWidth={14} />
      <g transform="translate(260 760)"><rect x={-180} y={-460} width={360} height={600} fill="#5A3E2A" />{[0, 1, 2, 3].map((r) => <rect key={r} x={-170} y={-350 + r * 140} width={340} height={12} fill="#3A2818" />)}<rect x={-120} y={-80} width={60} height={70} fill="#8A3A2A" /></g>
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#2A2A30" />
      <g transform="translate(860 1340)"><rect x={-10} y={-200} width={20} height={200} fill="#8A6A4A" /><circle cy={-260} r={70} fill="#4A8AC8" stroke="#C8A04A" strokeWidth={8} /><path d="M-50 -280 Q0 -310 50 -250" stroke="#4FA86A" strokeWidth={14} fill="none" /></g>
      <BoxC x={620} y={1640} s={1.1} label="FRAGILE" />
      <Cast who="thiel" pose={act(f, [[the2, 'reachDown', 'neutral'], [all2 - 10, 'idle', 'neutral']])} at={P(360, 1720, 1.0)} f={f} />
      <Tag f={f} at={the2 + 4} x={420} y={1080} text="PETER THIEL" />
      <Grade id="c1t-g" tint="#BFD8FF" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'freeway') {
    // # the desert freeway at dawn: a convoy of moving trucks passes the LEAVING CALIFORNIA sign
    const t = span(f, all2, california2 + 30)
    return <Shot cam={still()}>
      <Sky id="c1f" top="#F2A27A" bottom="#FFE6C0" />
      <circle cx={820} cy={760} r={110} fill="#FFE07A" opacity={0.9} />
      <path d="M0 900 L200 760 L360 860 L560 700 L760 860 L940 740 L1080 840 L1080 1000 L0 1000 Z" fill="#C88A5A" />
      <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#E8C89A" />
      <path d="M380 1920 L520 1000 L560 1000 L700 1920 Z" fill="#5A5A64" />{[1100, 1300, 1560].map((y, k) => <rect key={y} x={530 + k * 6} y={y} width={16 + k * 6} height={80} fill="#F2E6C8" />)}
      {[[160, 1240, 0.9], [900, 1260, 0.8]].map(([cx, cy, cs], k) => <g key={k} transform={`translate(${cx} ${cy}) scale(${cs})`}><rect x={-14} y={-160} width={28} height={160} fill="#4A7A4A" /><rect x={-60} y={-120} width={30} height={20} fill="#4A7A4A" /><rect x={30} y={-100} width={30} height={20} fill="#4A7A4A" /></g>)}
      <g transform="translate(250 1150)"><rect x={-10} y={0} width={20} height={240} fill="#6A6A72" /><rect x={260} y={0} width={20} height={240} fill="#6A6A72" /><rect x={-40} y={-140} width={360} height={150} rx={10} fill="#2E7A4A" stroke="#FFFFFF" strokeWidth={6} />
        <text x={140} y={-80} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>NOW LEAVING</text><text x={140} y={-24} textAnchor="middle" fill="#FFFFFF" style={BB(54, 6)}>CALIFORNIA</text></g>
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${lerp(620, 640, t)} ${lerp(1700 - k * 220, 1100 - k * 220, t)}) scale(${0.6 - k * 0.15})`}><Truck x={0} y={0} s={1} /></g>)}
      <Grade id="c1f-g" tint="#F2A27A" tintO={0.12} vig={0.45} />
    </Shot>
  }
  if (shot === 'beach') {
    // # not the weather: a perfect California beach — sun, palms, surfers — and nobody's moving because of it
    return <Shot cam={still()}>
      <Sky id="c1b" top="#6AB8EE" bottom="#FFE6C0" />
      <circle cx={820} cy={420} r={110} fill="#FFE07A" /><LightPool id="c1b-sun" x={820} y={420} rx={380} ry={300} color="#FFF0B0" o={0.5} />
      <rect x={0} y={900} width={SW} height={300} fill="#3A8AC8" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${940 + k * 44} Q270 ${920 + k * 44} 540 ${940 + k * 44} T1080 ${940 + k * 44}`} stroke="#8AC8F2" strokeWidth={4} fill="none" opacity={0.7} />)}
      <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#F2DCAA" />
      <Palm x={140} y={1300} s={1.0} c="#2E6A3A" /><Palm x={960} y={1280} s={0.85} c="#2E6A3A" />
      <g transform="translate(560 1500)"><path d="M-160 0 L0 -260 L160 0 Z" fill="#E8685A" /><path d="M0 -260 L0 40" stroke="#6A6A72" strokeWidth={8} /><rect x={-140} y={20} width={280} height={60} rx={10} fill="#4FA8D8" /></g>
      <g transform="translate(400 980) rotate(-10)"><ellipse rx={90} ry={16} fill="#F2B83A" /></g>
      <g opacity={on(f, s3 + 6, 8)} transform="translate(540 660)"><rect x={-300} y={-50} width={600} height={100} rx={14} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(56, 6)}>NOT THE WEATHER</text></g>
      <Grade id="c1b-g" tint="#FFE6C0" tintO={0.08} vig={0.35} />
    </Shot>
  }
  if (shot === 'print') {
    // # a tax that didn't exist yet: a print shop runs the first ballot proofs — PROPOSITION 40 · DRAFT
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#3A3E48" /><Dress id="c1r" dark /><rect x={0} y={1340} width={SW} height={SH - 1340} fill="#2A2E36" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + k * 130} y={100} width={80} height={20} rx={6} fill="#FFF4D8" opacity={0.6} />)}
      {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${720 + k * 80} 760)`}><rect x={-30} y={-60} width={60} height={60} rx={6} fill={['#2E5AA8', '#D9473A', '#F2B83A', '#1A1A20'][k]} /><rect x={-34} y={-66} width={68} height={10} rx={4} fill="#8A929E" /></g>)}
      <rect x={680} y={760} width={360} height={14} fill="#5A5A64" />
      <g transform="translate(540 1100)"><rect x={-420} y={-260} width={840} height={360} rx={20} fill="#5A6070" stroke="#2A2E36" strokeWidth={8} />{[-280, 0, 280].map((rx) => <circle key={rx} cx={rx} cy={-80} r={90} fill="#3A3E48" stroke="#2A2E36" strokeWidth={8} />)}
        <rect x={-460} y={100} width={920} height={40} fill="#4A5060" /></g>
      <g transform={`translate(540 ${lerp(1020, 640, easeInOut(span(f, they2, exist + 10)))}) rotate(-3)`}><rect x={-280} y={-200} width={560} height={400} rx={6} fill="#FFFDF8" />
        <text y={-120} textAnchor="middle" fill={INK} style={BB(70, 8)}>PROPOSITION 40</text><text y={-60} textAnchor="middle" fill="#9AA0A8" style={BB(40, 10)}>DRAFT</text>
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-220} y={-10 + k * 40} width={440 - (k % 2) * 80} height={12} rx={6} fill="#C8CED8" />)}</g>
      <Cast who="camp" pose={act(f, [[they2, 'lookFar', 'thinking'], [exist, 'point', 'neutral']])} at={P(160, 1720, 0.95)} f={f} />
      <Grade id="c1r-g" tint="#FFE2B0" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'capitol') {
    // # Sacramento: the California Capitol dome, palm trees, a giant PROP 40 ballot banner on the lawn
    return <Shot cam={still()}>
      <Sky id="c1k" top="#8CCEF2" bottom="#FFF0D8" />
      <g transform="translate(540 1120)"><rect x={-420} y={-200} width={840} height={200} fill="#F2EEE6" stroke="#C8C0B0" strokeWidth={6} />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-390 + k * 80} y={-180} width={30} height={170} fill="#E2DACA" />)}
        <rect x={-160} y={-330} width={320} height={130} fill="#F2EEE6" stroke="#C8C0B0" strokeWidth={6} /><path d="M-170 -330 Q-170 -560 0 -580 Q170 -560 170 -330 Z" fill="#F4F0E6" stroke="#C8C0B0" strokeWidth={6} />
        <rect x={-24} y={-640} width={48} height={64} fill="#E8C060" /><circle cy={-650} r={20} fill="#E8C060" /></g>
      <Palm x={120} y={1240} s={0.85} /><Palm x={960} y={1240} s={0.8} />
      <rect x={0} y={1120} width={SW} height={SH - 1120} fill="#7AB06A" /><path d="M420 1920 L500 1120 L580 1120 L660 1920 Z" fill="#D8D0C2" />
      <g opacity={on(f, forty - 4, 8)} transform="translate(540 1420)"><rect x={-300} y={-110} width={600} height={220} rx={16} fill="#FFFFFF" stroke={CA} strokeWidth={8} /><text y={-20} textAnchor="middle" fill={CA} style={BB(84, 6)}>PROP 40</text>
        <text y={60} textAnchor="middle" fill={INK} style={BB(44, 6)}>ON THE NOV 3 BALLOT</text></g>
      <People n={8} x0={40} x1={1040} y={1700} s={0.5} o={0.7} />
      <Grade id="c1k-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'notice') {
    // # the ask: a tax notice on a marble desk — ONE PAYMENT: 5% OF EVERYTHING YOU OWN — beside a pie of a fortune with a 5% slice
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2A34" /><Dress id="c1n" dark /><LightPool id="c1n-l" x={540} y={900} rx={560} ry={560} color="#FFE6B0" o={0.45} />
      <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#E8E4DC" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 200} 1000 Q${k * 200 + 100} 1300 ${k * 200 + 40} 1920`} stroke="#D8D2C6" strokeWidth={6} fill="none" />)}
      <g transform="translate(400 1300) rotate(-4)"><rect x={-300} y={-260} width={600} height={520} rx={6} fill="#FFFDF8" /><rect x={-300} y={-260} width={600} height={80} fill={CA} />
        <text x={-270} y={-206} fill="#FFFFFF" style={BB(40, 6)}>STATE OF CALIFORNIA · TAX NOTICE</text><text y={-100} textAnchor="middle" fill={INK} style={BB(60, 4)}>ONE PAYMENT</text>
        <text y={20} textAnchor="middle" fill={NO} style={BB(110)}>5%</text><text y={90} textAnchor="middle" fill={INK} style={BB(44, 4)}>OF EVERYTHING YOU OWN</text></g>
      <g transform="translate(830 680)"><circle r={170} fill={GOLD[1]} stroke={INK} strokeWidth={6} />
        <path d={`M0 0 L0 -170 A170 170 0 0 1 ${Math.sin(0.05 * Math.PI * 2) * 170} ${-Math.cos(0.05 * Math.PI * 2) * 170} Z`} fill={NO} stroke={INK} strokeWidth={4} transform={`translate(${10 * on(f, five, 8)} ${-14 * on(f, five, 8)})`} />
        <text y={240} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>A FORTUNE</text></g>
      <Grade id="c1n-g" tint="#FFE6B0" tintO={0.06} vig={0.5} />
    </Shot>
  }
  // # $100B = 100 gold bars in a vault grid; on "bill" five bars slide out — a $5 BILLION bill
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#2A2E36" />
    <g transform="translate(540 760)"><circle r={520} fill="#5A5E66" /><circle r={480} fill="#8A929E" /><circle r={420} fill="#3A3E46" /></g>
    <LightPool id="c1v-in" x={540} y={760} rx={440} ry={440} color="#FFE6A0" o={0.5} />
    {Array.from({ length: 100 }, (_, k) => { const col = k % 10, row = Math.floor(k / 10), out = k >= 95 ? easeInOut(span(f, bill - 6 + (k - 95) * 3, bill + 14 + (k - 95) * 3)) : 0
      return <g key={k} transform={`translate(${250 + col * 58 + out * (k - 95) * 40} ${470 + row * 58 + out * (720 - row * 58)})`}><path d="M-24 14 L24 14 L18 -10 L-18 -10 Z" fill={GOLD[1]} stroke={GOLD[2]} strokeWidth={2} /><rect x={-14} y={-8} width={28} height={6} fill={GOLD[0]} /></g> })}
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#E8DCC8" />
    <g transform="translate(540 330)"><rect x={-220} y={-46} width={440} height={92} rx={12} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(56, 4)}>A $100B FORTUNE</text></g>
    <g opacity={on(f, billion6 - 4, 8)} transform="translate(540 1420)"><rect x={-240} y={-50} width={480} height={100} rx={14} fill={NO} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(62, 4)}>BILL: $5 BILLION</text></g>
    <Grade id="c1v-g" tint="#FFE6A0" tintO={0.06} vig={0.55} />
  </Shot>
}

// ============================================================ C2 — the one rule; where you live; who left (s7–s11)
const CtRule: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), it7 = c('s7:it'), january = c('s7:january')
  const s8 = c('s8'), it8 = c('s8:it'), morning = c('s8:morning')
  const s9 = c('s9'), d170 = c('s9:170'), thiel = c('s9:thiel'), brin = c('s9:brin'), nevada = c('s9:nevada')
  const s10 = c('s10'), six = c('s10:six'), and10 = c('s10:and'), d27 = c('s10:27')
  const s11 = c('s11'), nvidia = c('s11:nvidia\'s'), even = c('s11:even'), d8 = c('s11:8')
  const shot = cut(f, [[s7, 'rule'], [it7, 'jan1'], [s8, 'afford'], [it8, 'bedrooms'], [s9, 'miami'], [thiel, 'thielmiami'], [brin, 'tahoe'], [s10, 'map'], [and10, 'fortune'], [s11, 'jensen'], [even, 'envelope']])
  if (shot === 'rule') {
    // # the rule book under a spotlight: RULE 1 — the one line that changed everything
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2228" /><path d="M440 0 L640 0 L760 1300 L320 1300 Z" fill="#FFF6D8" opacity={0.1} /><LightPool id="c2r-l" x={540} y={1100} rx={460} ry={360} color="#FFE6B0" o={0.55} />
      <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#4A2E1E" />
      <g transform="translate(540 1180)"><path d="M-400 0 L0 30 L400 0 L400 -60 L0 -30 L-400 -60 Z" fill="#6A2E2E" /><path d="M-390 -60 Q-200 -110 0 -34 L0 -14 Q-200 -86 -390 -40 Z" fill="#FFF8EC" /><path d="M390 -60 Q200 -110 0 -34 L0 -14 Q200 -86 390 -40 Z" fill="#FFF4E2" /></g>
      <g transform="translate(540 760)"><rect x={-360} y={-200} width={720} height={400} rx={12} fill="#FFFDF6" stroke="#8A6A3A" strokeWidth={6} /><text y={-110} textAnchor="middle" fill="#8A6A3A" style={BB(50, 10)}>PROPOSITION 40 · RULE 1</text>
        <rect x={-300} y={-60} width={600} height={160} rx={10} fill="#FFE07A" opacity={on(f, s7 + 10, 8)} /><text y={10} textAnchor="middle" fill={INK} style={BB(58, 2)}>ONLY BILLIONAIRES WHO LIVE</text><text y={74} textAnchor="middle" fill={INK} style={BB(58, 2)}>IN CALIFORNIA ON JAN 1</text></g>
      <Grade id="c2r-g" tint="#FFE6B0" tintO={0.06} vig={0.62} />
    </Shot>
  }
  if (shot === 'jan1') {
    // # the date that mattered: a JANUARY 1 · 2026 calendar pinned to a California map with a red pin
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8DCC8" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1340} fill="#DCD0BC" />)}
      <rect x={60} y={240} width={560} height={860} rx={8} fill="#FFFDF6" stroke="#C8B89E" strokeWidth={6} /><rect x={60} y={240} width={560} height={60} fill="#2E5AA8" /><text x={340} y={284} textAnchor="middle" fill="#FFFFFF" style={BB(40, 8)}>STATE MAP</text>
      <g transform="translate(90 320) scale(0.75)"><path d={CAshape} fill="#F2B83A" stroke={INK} strokeWidth={6} /><text x={330} y={420} textAnchor="middle" fill="#6A4A10" style={BB(56, 8)}>CALIFORNIA</text>
        <g transform="translate(250 300)"><path d="M0 0 L-20 -60 A26 26 0 1 1 20 -60 Z" fill={NO} stroke={INK} strokeWidth={4} /><circle cy={-70} r={10} fill="#FFFFFF" /></g></g>
      <g opacity={on(f, january - 6, 8)}><Cal x={830} y={700} s={1.0} top="JANUARY" big="1" c={CA} r={4} /><g transform="translate(830 960)"><rect x={-110} y={-44} width={220} height={88} rx={12} fill={CA} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(64, 8)}>2026</text></g></g>
      <Plant x={960} y={1340} s={0.9} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#B88A5A" />
      <Grade id="c2j-g" tint="#FFE2B0" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'afford') {
    // # not "can you afford it" — a billionaire beside an overflowing private vault simply shrugs
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2E36" />
      <g transform="translate(700 760)"><rect x={-320} y={-420} width={640} height={760} rx={20} fill="#5A5E66" stroke="#3A3E46" strokeWidth={10} /><rect x={-280} y={-380} width={560} height={680} rx={12} fill="#3A3E46" />
        {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-260} y={-340 + r * 160} width={520} height={14} fill="#8A929E" />{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${-210 + k * 84} ${-350 + r * 160})`}><path d="M-30 0 L30 0 L22 -30 L-22 -30 Z" fill={GOLD[1]} stroke={GOLD[2]} strokeWidth={2} /></g>)}</g>)}</g>
      <LightPool id="c2a-l" x={700} y={760} rx={420} ry={460} color="#FFE6A0" o={0.45} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#E8DCC8" />
      <Cast who="thiel" pose={act(f, [[s8, 'shrug', 'smug']])} at={P(220, 1720, 1.0)} f={f} />
      <g opacity={on(f, s8 + 6, 8)} transform="translate(260 900)"><rect x={-180} y={-46} width={360} height={92} rx={12} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(50, 4)}>AFFORD IT? EASILY</text></g>
      <Grade id="c2a-g" tint="#FFE6A0" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'bedrooms') {
    // # where you wake up on Jan 1: two bedrooms side by side at dawn — one in California (crossed red), one in Miami (green tick)
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D4" /><rect x={538} y={0} width={4} height={SH} fill={INK} />
      {[[0, '#9AD6F2', 'CALIFORNIA', NO], [540, '#FFB88A', 'MIAMI', YES]].map(([x, sky, l, cc], k) => <g key={k} transform={`translate(${x} 0)`}>
        <rect x={40} y={260} width={460} height={1080} fill={k ? '#FFE8D0' : '#E8F0F6'} />
        <rect x={110} y={340} width={320} height={360} rx={8} fill="#FFFFFF" /><rect x={126} y={356} width={288} height={328} fill={sky as string} />
        {k ? <g><circle cx={330} cy={560} r={50} fill="#FFE07A" /><Palm x={180} y={700} s={0.4} /></g> : <g><path d="M126 640 L220 520 L300 600 L414 500 L414 684 L126 684 Z" fill="#8AA87A" /></g>}
        <rect x={80} y={1120} width={380} height={160} rx={20} fill={k ? '#E8685A' : '#5A8AA8'} /><rect x={80} y={1060} width={120} height={80} rx={20} fill="#FFFFFF" />
        <text x={270} y={240} textAnchor="middle" fill={INK} style={BB(52, 6)}>{l as string}</text>
        <g opacity={on(f, morning - 4 + k * 4, 6)} transform="translate(270 860)"><circle r={70} fill={cc as string} />{k ? <path d="M-30 0 L-8 24 L32 -24" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" /> : <path d="M-28 -28 L28 28 M28 -28 L-28 28" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" />}</g>
        <text x={270} y={1040} textAnchor="middle" fill={INK} style={BB(40, 4)}>{k ? 'TAX: $0' : 'TAX: 5%'}</text></g>)}
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#B88A5A" />
      <g transform="translate(540 160)"><rect x={-220} y={-44} width={440} height={88} rx={12} fill={INK} /><text y={20} textAnchor="middle" fill="#FFFFFF" style={BB(52, 6)}>JAN 1 · 2026 · DAWN</text></g>
      <Grade id="c2b-g" tint="#FFE2B0" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'miami') {
    // # Miami waterfront: Page stands on the dock of a new bayfront home, SOLD signs and a $170M+ tag
    return <Shot cam={still()}>
      <Sky id="c2m" top="#6AB8EE" bottom="#FFE6C0" />
      <City y={760} c={['#E8E0D8', '#D8D0C8']} win="#9ACDE8" lit={0.4} seed={18} h={1.3} />
      <rect x={0} y={760} width={SW} height={360} fill="#3AA8C8" />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M0 ${800 + k * 60} Q270 ${780 + k * 60} 540 ${800 + k * 60} T1080 ${800 + k * 60}`} stroke="#8AD8F2" strokeWidth={4} fill="none" opacity={0.7} />)}
      {[[260, 1260, 0.8], [800, 1240, 0.7]].map(([mx, my, ms], k) => <g key={k} transform={`translate(${mx} ${my}) scale(${ms})`}><rect x={-280} y={-260} width={560} height={260} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={6} /><rect x={-300} y={-280} width={600} height={30} fill="#E8E0D0" />
        {[-200, -60, 80, 200].map((wx) => <rect key={wx} x={wx - 40} y={-220} width={80} height={180} fill="#9ACDE8" />)}
        <g transform="translate(220 -340)"><rect x={-4} y={0} width={8} height={80} fill="#5A5A62" /><rect x={-70} y={-40} width={140} height={60} rx={6} fill={NO} /><text y={0} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>SOLD</text></g></g>)}
      <Palm x={540} y={1260} s={0.8} />
      <rect x={0} y={1260} width={SW} height={SH - 1260} fill="#D8C8A8" /><rect x={0} y={1260} width={SW} height={40} fill="#B8A888" />
      <Cast who="page" pose={act(f, [[s9, 'present', 'smiling']])} at={P(540, 1720, 1.0)} f={f} />
      <Tag f={f} at={d170 - 2} x={820} y={1420} text="$170M+" />
      <Grade id="c2m-g" tint="#FFE6C0" tintO={0.08} vig={0.38} />
    </Shot>
  }
  if (shot === 'thielmiami') {
    // # Thiel arrives at Miami's airport too: a private jet on the tarmac, palm trees, his suitcase
    return <Shot cam={still()}>
      <Sky id="c2t" top="#7AC8F2" bottom="#FFF0D8" />
      <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#9A9AA2" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 - 40} y={1300} width={120} height={14} fill="#F2E6C8" />)}
      <Palm x={100} y={1020} s={0.7} /><Palm x={980} y={1020} s={0.7} />
      <g transform="translate(560 1120)"><path d="M-380 0 Q-380 -80 -300 -90 L300 -90 Q400 -80 420 -40 L420 0 Z" fill="#F4F6F8" stroke="#B8C0C8" strokeWidth={6} />
        {[-240, -160, -80, 0, 80, 160].map((wx) => <circle key={wx} cx={wx} cy={-50} r={14} fill="#9ACDE8" />)}<path d="M-100 -60 L60 -260 L140 -260 L60 -60 Z" fill="#E8ECF0" stroke="#B8C0C8" strokeWidth={5} /><path d="M-380 -40 L-460 -200 L-400 -200 L-320 -80 Z" fill="#E8ECF0" stroke="#B8C0C8" strokeWidth={5} />
        <rect x={300} y={-20} width={40} height={60} fill="#3A3A42" /></g>
      <Cast who="thiel" pose={act(f, [[thiel, 'walkA', 'neutral', 'walkB', 14]])} at={P(300, 1720, 0.95)} f={f} />
      <g transform="translate(400 1660)"><rect x={-40} y={-90} width={80} height={90} rx={8} fill="#2A2A30" /><rect x={-10} y={-120} width={20} height={30} fill="#3A3A42" /></g>
      <Tag f={f} at={thiel + 2} x={760} y={1500} text="THIEL · MIAMI" />
      <Grade id="c2t-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'tahoe') {
    // # Brin drives across the line at Lake Tahoe: WELCOME TO NEVADA, pine trees, the blue lake
    return <Shot cam={still()}>
      <Sky id="c2h" top="#8CCEF2" bottom="#E8F4FA" />
      <path d="M0 720 L180 520 L320 660 L500 460 L700 660 L880 500 L1080 640 L1080 820 L0 820 Z" fill="#8A9AAA" /><path d="M500 460 L560 520 L440 520 Z M180 520 L230 570 L130 570 Z" fill="#FFFFFF" />
      <rect x={0} y={820} width={SW} height={260} fill="#2E7AB8" />{Array.from({ length: 4 }, (_, k) => <path key={k} d={`M0 ${860 + k * 50} Q270 ${840 + k * 50} 540 ${860 + k * 50} T1080 ${860 + k * 50}`} stroke="#6AB0E0" strokeWidth={4} fill="none" />)}
      {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${40 + k * 128} ${1180 + (k % 2) * 30})`}><path d="M0 -220 L70 0 L-70 0 Z" fill={k % 2 ? '#2E6A3A' : '#3A7A4A'} /><rect x={-10} y={0} width={20} height={40} fill="#5A3E2A" /></g>)}
      <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#5A5A64" /><path d="M0 1500 H1080" stroke="#F2E6C8" strokeWidth={10} strokeDasharray="60 40" />
      <g transform="translate(820 1200)"><rect x={-10} y={0} width={20} height={200} fill="#6A6A72" /><rect x={-170} y={-150} width={340} height={160} rx={12} fill={CA} stroke="#FFFFFF" strokeWidth={6} />
        <text y={-90} textAnchor="middle" fill="#FFFFFF" style={BB(40, 4)}>WELCOME TO</text><text y={-30} textAnchor="middle" fill="#FFFFFF" style={BB(64, 8)}>NEVADA</text></g>
      <g transform={`translate(${lerp(120, 560, easeInOut(span(f, brin, nevada + 10)))} 1540)`}><path d="M-170 0 L-160 -70 L-100 -80 L-60 -130 L80 -130 L120 -80 L170 -70 L180 0 Z" fill="#3A3A44" stroke={INK} strokeWidth={5} />
        <path d="M-50 -120 L-20 -86 L60 -86 L70 -120 Z" fill="#9ACDE8" /><circle cx={30} cy={-104} r={16} fill="#EFC4A0" /><circle cx={-110} cy={0} r={34} fill="#2A2A30" /><circle cx={120} cy={0} r={34} fill="#2A2A30" /></g>
      <Tag f={f} at={brin + 2} x={300} y={1340} text="BRIN · NEVADA" />
      <Grade id="c2h-g" tint="#E8F4FA" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'map') {
    // # six arrows leave the California map for other states, one per billionaire
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#9ACDE8" /><path d="M300 0 L1080 0 L1080 1600 L700 1600 Q560 1300 520 1100 Q420 800 300 500 Z" fill="#E8DCC0" />
      {[[640, 200, 1080, 200, 1080, 700, 760, 700], [700, 700, 1080, 700, 1080, 1200, 820, 1200], [760, 1200, 1080, 1200, 1080, 1600, 860, 1600]].map((q, k) => <path key={k} d={`M${q[0]} ${q[1]} L${q[2]} ${q[3]} L${q[4]} ${q[5]} L${q[6]} ${q[7]} Z`} fill={['#D8CCA8', '#E2D6B4', '#D4C8A2'][k]} stroke="#B8AA88" strokeWidth={4} />)}
      {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${200 + k * 100} H1080 M${k * 100} 0 V1340`} stroke="#FFFFFF" strokeWidth={1.5} opacity={0.35} />)}
      <g transform="translate(140 1500)"><circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M0 -60 L16 0 L0 60 L-16 0 Z" fill={NO} /><text y={-74} textAnchor="middle" fill={INK} style={BB(30)}>N</text></g>
      <g transform="translate(140 340) scale(1.2)"><path d={CAshape} fill="#F2B83A" stroke={INK} strokeWidth={6} /></g>
      {[[400, 700, 960, 300, 'NEVADA'], [480, 800, 1000, 900, 'MIAMI'], [520, 860, 980, 1180, 'MIAMI'], [420, 620, 880, 160, ''], [560, 960, 900, 1300, ''], [460, 760, 1020, 620, '']].map(([x1, y1, x2, y2, l], k) => { const t = easeInOut(span(f, six - 6 + k * 4, six + 14 + k * 4))
        const xe = lerp(x1 as number, x2 as number, t), ye = lerp(y1 as number, y2 as number, t)
        return <g key={k}><path d={`M${x1} ${y1} L${xe} ${ye}`} stroke={NO} strokeWidth={10} strokeLinecap="round" /><circle cx={xe} cy={ye} r={20} fill={NO} />{t > 0.9 && l && <text x={xe} y={(ye as number) - 30} textAnchor="middle" fill={INK} style={BB(36, 3)}>{l as string}</text>}</g> })}
      <g opacity={on(f, six + 30, 8)} transform="translate(540 1460)"><rect x={-240} y={-50} width={480} height={100} rx={14} fill={NO} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(60, 6)}>6 BILLIONAIRES LEFT</text></g>
      <Grade id="c2p-g" tint="#FFFFFF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'fortune') {
    // # the estimate: a business magazine spread — $27 BILLION of potential tax walked out the door
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8DCC8" /><rect x={0} y={1000} width={SW} height={SH - 1000} fill="#8A5A34" />
      <g transform="translate(540 1200) rotate(-2)"><rect x={-420} y={-440} width={840} height={880} rx={8} fill="#FFFDF8" /><rect x={-420} y={-440} width={840} height={110} fill="#C8202E" /><text y={-366} textAnchor="middle" fill="#FFFFFF" style={BB(70, 14)}>BUSINESS WEEKLY</text>
        <text y={-240} textAnchor="middle" fill={INK} style={BB(54, 4)}>THE BILLIONAIRES WHO LEFT</text>
        <text y={-90} textAnchor="middle" fill={NO} style={BB(170)} opacity={on(f, d27 - 2, 8)}>$27B</text><text y={-10} textAnchor="middle" fill="#6A7280" style={BB(40, 6)}>OF POTENTIAL TAX · GONE</text>
        {Array.from({ length: 6 }, (_, k) => <g key={k}><circle cx={-300 + k * 120} cy={140} r={44} fill="#C8CED8" /><rect x={-340 + k * 120} y={196} width={80} height={14} rx={7} fill="#C8CED8" /></g>)}</g>
      <Grade id="c2f-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'jensen') {
    // # not everyone ran: Jensen in his leather jacket waves off a moving truck from his Santa Clara driveway
    return <Shot cam={still()}>
      <Sky id="c2j" top="#8CCEF2" bottom="#FFF0D8" />
      <g transform="translate(560 1240)"><Mansion x={0} y={0} s={1.0} lit={0} /></g>
      <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#9AC07A" /><path d="M560 1240 L700 1920 L420 1920 Z" fill="#C8C0B0" />
      <Palm x={100} y={1260} s={0.8} /><Plant x={980} y={1260} s={1.0} />
      <Truck x={900} y={1640} s={0.6} flip />
      <Cast who="jensen" pose={act(f, [[s11, 'stop', 'smiling'], [nvidia, 'waveA', 'smiling', 'waveB', 14]])} at={P(360, 1720, 1.0)} f={f} />
      <Tag f={f} at={nvidia} x={360} y={1120} text="JENSEN HUANG · STAYED" />
      <Grade id="c2s-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  // # his possible bill: an envelope on his kitchen counter — ESTIMATED: ~$8 BILLION
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#E8F0F2" />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={40 + k * 140} y={160} width={120} height={300} rx={8} fill="#F4F6F8" stroke="#C8D0D8" strokeWidth={4} />)}
    <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#B8C4CC" /><rect x={0} y={980} width={SW} height={40} fill="#D8E0E6" />
    <g transform="translate(880 980)"><ellipse cx={0} cy={-20} rx={90} ry={30} fill="#E8E0D0" />{[[-40, -40, '#E8685A'], [0, -50, '#F2B83A'], [40, -40, '#7AB06A']].map(([fx, fy, fc], k) => <circle key={k} cx={fx as number} cy={fy as number} r={26} fill={fc as string} />)}</g>
    <Plant x={1020} y={980} s={0.7} />
    <rect x={620} y={240} width={400} height={460} rx={8} fill="#FFFFFF" /><rect x={636} y={256} width={368} height={428} fill="#9AD6F2" />
    <g transform="translate(540 1300) rotate(-4)"><rect x={-340} y={-220} width={680} height={440} rx={10} fill="#FFFDF8" stroke="#C8C0B0" strokeWidth={4} /><path d="M-340 -220 L0 40 L340 -220" stroke="#C8C0B0" strokeWidth={4} fill="none" />
      <text y={100} textAnchor="middle" fill="#6A7280" style={BB(40, 6)}>ESTIMATED BILL</text><text y={190} textAnchor="middle" fill={NO} style={BB(110)} opacity={on(f, d8 - 2, 8)}>~$8 BILLION</text></g>
    <g transform="translate(220 960)"><rect x={-44} y={-110} width={88} height={110} rx={10} fill="#FFFFFF" /><rect x={-36} y={-100} width={72} height={20} fill="#6A4224" opacity={0.6} /></g>
    <Grade id="c2e-g" tint="#FFFFFF" tintO={0.04} vig={0.4} />
  </Shot>
}

// ============================================================ C3 — the fight; the vote; the ending (s12–s19)
const CtFight: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), opponents = c('s12:opponents'), d316 = c('s12:316'), into12 = c('s12:into')
  const s13 = c('s13'), but13 = c('s13:but'), d100 = c('s13:100')
  const s14 = c('s14'), bargain = c('s14:bargain')
  const s15 = c('s15'), the15 = c('s15:the'), lost = c('s15:lost')
  const s16 = c('s16'), never16 = c('s16:never')
  const s17 = c('s17'), either = c('s17:either')
  const s18 = c('s18'), dodge = c('s18:dodge')
  const s19 = c('s19'), for2 = c('s19:for#2'), choice = c('s19:choice')
  const shot = cut(f, [[s12, 'warroom'], [opponents, 'ads'], [s13, 'stack'], [but13, 'rally'], [s14, 'balance'], [s15, 'polls'], [the15, 'results'], [s16, 'unpack'], [s17, 'stayed'], [s18, 'kitchen'], [s19, 'mailbox'], [for2, 'choice']])
  if (shot === 'warroom') {
    // # the fight back: a campaign war room — NO ON 40 posters, phones, laptops, a big map with pins
    return <Shot cam={still()}>
      <rect width={SW} height={1340} fill="#E8E4DA" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={0} width={4} height={1340} fill="#DCD6CA" />)}
      {[[160, 340], [920, 340]].map(([px, py], k) => <g key={k}><rect x={px - 110} y={py - 140} width={220} height={280} fill={NO} /><text x={px} y={py - 30} textAnchor="middle" fill="#FFFFFF" style={BB(80)}>NO</text><text x={px} y={py + 60} textAnchor="middle" fill="#FFFFFF" style={BB(70)}>ON 40</text></g>)}
      <g transform="translate(540 420)"><rect x={-200} y={-200} width={400} height={400} rx={10} fill="#FFFFFF" stroke="#9AA4B0" strokeWidth={6} /><g transform="translate(-140 -180) scale(0.6)"><path d={CAshape} fill="#F2B83A" stroke={INK} strokeWidth={6} /></g>
        {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-80 + rnd(k) * 160} cy={-60 + rnd(k + 9) * 200} r={10} fill={NO} />)}</g>
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#8A929E" />
      <path d="M40 1240 L1040 1240 L1060 1300 L20 1300 Z" fill="#8A5A34" /><rect x={20} y={1300} width={1040} height={60} fill="#6A4224" />
      {[[220, 1240], [540, 1240], [860, 1240]].map(([lx, ly], k) => <g key={k} transform={`translate(${lx} ${ly})`}><path d="M-80 0 L80 0 L94 14 L-94 14 Z" fill="#B8BCC4" /><path d="M-74 -4 L-64 -110 L64 -110 L74 -4 Z" fill="#2A3A50" /></g>)}
      {(['camp', 'nwA', 'trB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s12, k === 1 ? 'point' : 'phone', 'neutral']])} at={P(220 + k * 320, 1720, 0.9)} f={f} flip={k === 2} seed={k + 1} />)}
      <Grade id="c3w-g" tint="#FFFFFF" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'ads') {
    // # $316 million: TV ads, billboards and mailers — a TV studio shooting a NO ON 40 ad, the spend counter climbing
    const n = lerp(0, 316.7, easeInOut(span(f, opponents, d316 + 16))).toFixed(1)
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2E38" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125 - 10} y={0} width={90} height={1100} rx={6} fill="#323848" />)}
      <path d="M0 140 H1080" stroke="#4A5260" strokeWidth={14} />{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${100 + k * 176} 150)`}><rect x={-30} y={0} width={60} height={50} rx={8} fill="#1A1A20" /><path d="M-40 50 L40 50 L60 200 L-60 200 Z" fill="#FFF4D8" opacity={0.06} /></g>)}
      <rect x={60} y={980} width={960} height={120} rx={10} fill="#3A4250" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={90 + k * 118} y={1000} width={90} height={80} rx={6} fill="#4A5468" />)}
      <rect x={120} y={240} width={840} height={480} rx={14} fill="#0E1218" stroke="#3A4250" strokeWidth={10} /><rect x={140} y={260} width={800} height={440} fill={NO} />
      <text x={540} y={430} textAnchor="middle" fill="#FFFFFF" style={BB(130)}>NO ON 40</text><text x={540} y={540} textAnchor="middle" fill="#FFFFFF" style={BB(48, 8)}>IT'S BAD FOR CALIFORNIA</text>
      <g transform="translate(540 860)"><rect x={-300} y={-60} width={600} height={120} rx={14} fill="#FFFFFF" /><text y={30} textAnchor="middle" fill={INK} style={BB(90)}>{`$${n}M SPENT`}</text></g>
      <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#3A3E48" />
      {[[200, 1400], [880, 1400]].map(([lx, ly], k) => <g key={k} transform={`translate(${lx} ${ly})`}><rect x={-10} y={-300} width={20} height={300} fill="#6A6A72" /><path d="M-80 -360 L80 -360 L60 -280 L-60 -280 Z" fill="#2A2A30" transform="rotate(20)" /></g>)}
      <g transform="translate(540 1460)"><rect x={-80} y={-140} width={160} height={100} rx={10} fill="#2A2A30" /><rect x={60} y={-120} width={50} height={60} rx={6} fill="#3A3A42" /><circle cx={110} cy={-90} r={20} fill="#6A8AA8" /><path d="M0 -40 L-50 120 M0 -40 L50 120 M0 -40 L0 120" stroke="#3A3A42" strokeWidth={8} /></g>
      {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${100 + k * 200} 1920 Q${200 + k * 180} 1600 ${540} 1500`} stroke="#1A1A20" strokeWidth={8} fill="none" opacity={0.6} />)}
      <g transform="translate(860 1640)"><rect x={-110} y={-90} width={220} height={130} rx={8} fill="#14181E" stroke="#3A4250" strokeWidth={5} /><rect x={-96} y={-76} width={192} height={102} fill={NO} opacity={0.8} /><text y={-12} textAnchor="middle" fill="#FFFFFF" style={BB(36)}>NO ON 40</text></g>
      {/* # "into the campaign": a box of NO ON 40 mailers lands on the studio floor, flyers spilling out */}
      <g opacity={on(f, into12 - 2, 5)} transform={`translate(420 ${1600 - 120 * (1 - easeInOut(span(f, into12 - 2, into12 + 8)))})`}>
        <rect x={-90} y={-70} width={180} height={110} rx={6} fill="#C89A5A" stroke="#7A5A30" strokeWidth={4} /><path d="M-90 -70 L-60 -110 L60 -110 L90 -70" fill="#D8AA6A" stroke="#7A5A30" strokeWidth={4} />
        {[-60, -20, 20, 60].map((fx, k) => <g key={k} transform={`translate(${fx} ${-96 - (k % 2) * 10}) rotate(${(k - 1.5) * 12})`}><rect x={-30} y={-40} width={60} height={80} rx={4} fill={NO} stroke="#FFFFFF" strokeWidth={3} /><text y={6} textAnchor="middle" fill="#FFFFFF" style={BB(18)}>NO ON 40</text></g>)}</g>
      <Cast who="camp" pose={act(f, [[opponents, 'present', 'smiling'], [into12, 'point', 'smiling']])} at={P(220, 1720, 0.95)} f={f} />
      <Cast who="nwB" pose={act(f, [[opponents, 'armsCrossed', 'neutral']])} at={P(660, 1760, 0.8)} f={f} flip seed={5} />
      <Grade id="c3a-g" tint="#FFD8A0" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'stack') {
    // # "that sounds huge": $316 million as a tall stack of cash in a counting room
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2E3A2E" /><rect x={0} y={160} width={SW} height={1180} fill="#3E4E3E" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={160} width={110} height={1180} rx={6} fill="#465846" />)}
      <LightPool id="c3s-l" x={540} y={800} rx={560} ry={520} color="#FFF4C8" o={0.5} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#2A3226" />
      <Bills x={540} y={1340} n={30} w={260} />
      <g transform="translate(540 260)"><rect x={-200} y={-50} width={400} height={100} rx={14} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(64, 4)}>$316M</text></g>
      <Cast who="parent" pose={act(f, [[s13, 'shock', 'shocked']])} at={P(180, 1720, 0.95)} f={f} />
      <Grade id="c3s-g" tint="#FFF4C8" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'rally') {
    // # the supporters: a rally on the Capitol steps — YES ON 40 · $100 BILLION FOR CALIFORNIA
    return <Shot cam={still()}>
      <Sky id="c3r" top="#8CCEF2" bottom="#FFF0D8" />
      <g transform="translate(540 1000)"><rect x={-420} y={-200} width={840} height={200} fill="#F2EEE6" stroke="#C8C0B0" strokeWidth={6} />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-390 + k * 80} y={-180} width={30} height={170} fill="#E2DACA" />)}
        <path d="M-170 -200 Q-170 -430 0 -450 Q170 -430 170 -200 Z" fill="#F4F0E6" stroke="#C8C0B0" strokeWidth={6} /></g>
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={40 - k * 10} y={1000 + k * 40} width={1000 + k * 20} height={40} fill={k % 2 ? '#E2DACA' : '#EEE8DC'} />)}
      <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#C8C0B0" />
      <People n={12} x0={20} x1={1060} y={1380} s={0.5} o={0.8} />
      {[['YES ON 40', 220], ['$100B FOR CA', 540], ['TAX BILLIONAIRES', 860]].map(([t, x], k) => <g key={k} opacity={on(f, but13 + k * 4, 6)} transform={`translate(${x} 1160) rotate(${(k - 1) * 4})`}><rect x={-6} y={0} width={12} height={160} fill="#8A6A4A" />
        <rect x={-150} y={-90} width={300} height={100} rx={8} fill="#FFFFFF" stroke={YES} strokeWidth={6} /><text y={-26} textAnchor="middle" fill={YES} style={BB((t as string).length > 12 ? 36 : 46, 2)}>{t as string}</text></g>)}
      {(['parent', 'rdB', 'fdF'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[but13, 'holdUp', 'smiling'], [d100 + k * 4, 'fistPump', 'smiling']])} at={P(220 + k * 320, 1720, 0.9)} f={f} flip={k === 2} seed={k + 3} />)}
      <Grade id="c3r-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'balance') {
    // # a third of one percent: a brass balance — a tiny $316M bundle against a huge $100B vault door, on "bargain" a BARGAIN tag
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#3A2E28" /><Dress id="c3b" dark /><LightPool id="c3b-l" x={540} y={900} rx={560} ry={600} color="#FFE6B0" o={0.5} />
      <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#5A3A24" />
      <g transform="translate(540 1400)"><path d="M-100 0 L100 0 L70 -40 L-70 -40 Z" fill="#B8801A" /><rect x={-12} y={-760} width={24} height={720} fill="#D8A040" />
        <g transform="translate(0 -760) rotate(-12)"><rect x={-360} y={-12} width={720} height={24} rx={12} fill="#F2B83A" /></g>
        <g transform="translate(-340 -688)"><path d="M0 0 L-100 200 M0 0 L100 200" stroke="#B8801A" strokeWidth={5} /><path d="M-130 200 Q0 250 130 200 Z" fill="#F2B83A" /><Bills x={0} y={196} n={2} w={110} />
          <text y={290} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>$316M</text></g>
        <g transform="translate(340 -832)"><path d="M0 0 L-100 200 M0 0 L100 200" stroke="#B8801A" strokeWidth={5} /><path d="M-130 200 Q0 250 130 200 Z" fill="#F2B83A" />
          <g transform="translate(0 110)"><circle r={90} fill="#8A929E" stroke="#5A5E66" strokeWidth={10} /><circle r={30} fill="#5A5E66" /></g><text y={290} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>$100B</text></g></g>
      <g opacity={on(f, bargain - 4, 6)} transform="translate(540 380) rotate(-6)"><rect x={-220} y={-56} width={440} height={112} rx={14} fill={GOLD[1]} stroke={INK} strokeWidth={5} /><text y={24} textAnchor="middle" fill={INK} style={BB(80, 6)}>A BARGAIN</text></g>
      <Grade id="c3b-g" tint="#FFE6B0" tintO={0.06} vig={0.6} />
    </Shot>
  }
  if (shot === 'polls') {
    // # November 3rd: a polling place in a school gym — booths, flags, a line of voters
    return <Shot cam={still()}>
      <rect width={SW} height={1340} fill="#E8DCC8" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={200 + k * 180} width={SW} height={6} fill="#D8CCB8" />)}
      <path d="M0 300 Q270 380 540 300 Q810 380 1080 300" stroke="#8A9AB0" strokeWidth={4} fill="none" />{Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${k * 80 + 10} ${300 + (k % 7 < 4 ? (k % 7) * 18 : (7 - (k % 7)) * 18)} l40 0 l-20 46 Z`} fill={[NO, '#FFFFFF', CA][k % 3]} />)}
      {[200, 540, 880].map((bx) => <g key={bx}><rect x={bx - 110} y={600} width={220} height={740} fill={CA} /><rect x={bx - 100} y={640} width={200} height={700} fill="#E8EEF6" />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={bx - 100 + k * 40} y={640} width={20} height={700} fill="#D4DEEA" />)}<rect x={bx - 120} y={580} width={240} height={30} rx={6} fill="#2A4E8A" /></g>)}
      <g transform="translate(540 480)"><rect x={-180} y={-44} width={360} height={88} rx={12} fill="#FFFFFF" /><text y={20} textAnchor="middle" fill={INK} style={BB(56, 6)}>VOTE HERE · NOV 3</text></g>
      <Floor y={1340} a="#C8A070" b="#B08A5E" />
      {(['parent', 'rdA', 'shop97', 'camp'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s15, k % 2 ? 'read' : 'idle', 'neutral']])} at={P(140 + k * 260, 1720 - (k % 2) * 30, 0.85)} f={f} seed={k + 2} />)}
      <Grade id="c3p-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'results') {
    // # election night: a news desk — PROP 40 · NO 52.8% · YES 47.2% · FAILS
    const t = 0.3 + 0.7 * easeInOut(span(f, the15, lost + 12))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#14223E" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={60} height={1400} fill="#1A2A4A" />)}
      <rect x={80} y={260} width={920} height={640} rx={16} fill="#0E1418" stroke="#2A4A7A" strokeWidth={10} />
      <text x={540} y={360} textAnchor="middle" fill="#FFFFFF" style={BB(70, 10)}>PROP 40 · RESULTS</text>{[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${160 + k * 120} 420 V730`} stroke="#1A2430" strokeWidth={3} />)}<text x={920} y={890} textAnchor="end" fill="#6A7A8A" style={BB(30, 4)}>ALL COUNTIES REPORTING</text>{/* # studio rig: a lighting truss with spotlights, and a news ticker under the board */}
      <rect x={0} y={150} width={SW} height={22} fill="#2A3A5A" />{Array.from({ length: 7 }, (_, k) => <g key={`sp${k}`} transform={`translate(${80 + k * 153} 172)`}><rect x={-22} y={0} width={44} height={50} rx={8} fill="#0E1418" /><circle cy={50} r={16} fill="#FFF0C8" opacity={0.8} /><path d="M-30 60 L30 60 L70 220 L-70 220 Z" fill="#FFF0C8" opacity={0.05} /></g>)}
      <rect x={80} y={920} width={920} height={70} fill="#C8202E" /><text x={110} y={968} fill="#FFFFFF" style={BB(40, 4)}>BREAKING · CALIFORNIA VOTERS REJECT BILLIONAIRE TAX</text>
      {Array.from({ length: 12 }, (_, k) => <rect key={`mon${k}`} x={40 + k * 86} y={1010} width={70} height={46} rx={4} fill={k % 3 ? '#1E2E4E' : '#2A4A7A'} />)}
      <rect x={160} y={440} width={760 * 0.528 * t / 0.528 * 0.8} height={110} rx={8} fill={NO} /><text x={180} y={516} fill="#FFFFFF" style={BB(64, 4)}>{t > 0.75 ? 'NO 52.8%' : 'NO'}</text>
      <rect x={160} y={600} width={760 * 0.472 * t / 0.528 * 0.8} height={110} rx={8} fill={YES} /><text x={180} y={676} fill="#FFFFFF" style={BB(64, 4)}>{t > 0.75 ? 'YES 47.2%' : 'YES'}</text>
      <g opacity={on(f, lost, 6)}><rect x={340} y={760} width={400} height={100} rx={12} fill="#FFFFFF" /><text x={540} y={830} textAnchor="middle" fill={NO} style={BB(70, 8)}>FAILS</text></g>
      <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#0E1830" />
      <Cast who="emB" pose={act(f, [[s15, 'talk', 'neutral', 'explain', 20]])} at={P(540, 1560, 0.9)} f={f} shadow={false} />
      <path d="M140 1340 L940 1340 L1000 1460 L80 1460 Z" fill="#2A4A7A" /><rect x={80} y={1460} width={920} height={260} fill="#1E3A64" />
      <Grade id="c3t-g" tint="#3A6AAA" tintO={0.1} vig={0.55} />
    </Shot>
  }
  if (shot === 'unpack') {
    // # the ones who moved: Page on a Miami balcony at night, boxes still unopened inside, reading PROP 40 FAILS on his phone
    return <Shot cam={still()}>
      <Sky id="c3u" top="#0E1430" bottom="#3A4A7A" stars={30} />
      <City y={900} c={['#2A3448', '#24304A']} win="#FFD98A" lit={0.6} seed={19} h={1.5} />
      <rect x={0} y={900} width={SW} height={300} fill="#1E3A5A" />
      <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#D8D0C2" /><rect x={0} y={1180} width={SW} height={30} fill="#FFFFFF" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={1080} width={10} height={110} fill="#FFFFFF" />)}
      <rect x={0} y={1080} width={SW} height={12} fill="#FFFFFF" />
      {[[760, 1640], [900, 1640], [830, 1540]].map(([bx, by], k) => <BoxC key={k} x={bx} y={by} s={0.8} label={k === 2 ? 'ART' : ''} />)}
      <Cast who="page" pose={act(f, [[s16, 'phone', 'neutral'], [never16, 'facepalm', 'worried']])} at={P(360, 1720, 1.0)} f={f} />
      <g opacity={on(f, s16 + 6, 6)} transform="translate(440 1040)"><rect x={-130} y={-40} width={260} height={80} rx={12} fill="#FFFFFF" /><text y={18} textAnchor="middle" fill={NO} style={BB(44, 4)}>PROP 40 FAILS</text></g>
      <Grade id="c3u-g" tint="#3A5AAA" tintO={0.12} vig={0.55} />
    </Shot>
  }
  if (shot === 'stayed') {
    // # the ones who stayed: Jensen at home with a coffee, the tax envelope torn in two in the bin
    return <Shot cam={still()}>
      <rect width={SW} height={1340} fill="#F2E6D4" /><rect x={600} y={240} width={420} height={480} rx={8} fill="#FFFFFF" /><rect x={616} y={256} width={388} height={448} fill="#9AD6F2" /><Palm x={800} y={700} s={0.4} />
      <Rays id="c3y-r" x={616} y={256} angle={-22} len={1300} color="#FFF4D8" o={0.14} />
      <Floor y={1340} a="#C8935E" b="#B07D4C" />
      <g transform="translate(860 1340)"><path d="M-80 0 L80 0 L64 -180 L-64 -180 Z" fill="#8A929E" /><g transform="translate(-20 -200) rotate(-20)"><path d="M-60 -50 L0 -50 L-10 50 L-60 50 Z" fill="#FFFDF8" stroke="#C8C0B0" strokeWidth={3} /></g><g transform="translate(30 -210) rotate(25)"><path d="M0 -50 L60 -50 L60 50 L10 50 Z" fill="#FFFDF8" stroke="#C8C0B0" strokeWidth={3} /><text x={34} y={10} textAnchor="middle" fill={NO} style={BB(30)}>$8B</text></g></g>
      <rect x={40} y={260} width={420} height={260} rx={6} fill="#C8A04A" /><rect x={54} y={274} width={392} height={232} fill="#2E4A3A" /><path d="M54 460 Q250 360 446 440 L446 506 L54 506 Z" fill="#76B900" opacity={0.7} />
      <rect x={60} y={1020} width={560} height={330} rx={50} fill="#5A4A3A" /><rect x={40} y={1260} width={600} height={100} rx={30} fill="#6A5A48" />
      <ellipse cx={540} cy={1700} rx={460} ry={80} fill="#8A5A3A" opacity={0.6} />
      <Cast who="jensen" pose={act(f, [[s17, 'hold', 'smiling'], [either, 'thumbsUp', 'smiling']])} at={P(400, 1720, 1.0)} f={f} />
      <Grade id="c3y-g" tint="#FFE2B0" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'kitchen') {
    // # most of us can't move: a family kitchen table with the month's bills, a calculator — and no moving truck in sight
    return <Shot cam={still()}>
      <rect width={SW} height={1340} fill="#F2E2C8" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={55} height={1340} fill="#F6E8D2" />)}
      <rect x={620} y={240} width={400} height={440} rx={8} fill="#FFFFFF" /><rect x={636} y={256} width={368} height={408} fill="#9AD6F2" /><path d="M636 600 L740 520 L840 580 L1004 500 L1004 664 L636 664 Z" fill="#8AA87A" />
      <rect x={60} y={300} width={300} height={360} rx={6} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={4} />{[0, 1, 2, 3].map((k) => <rect key={k} x={80} y={330 + k * 80} width={260} height={50} rx={6} fill={['#FFE07A', '#BFE4FF', '#FFD0C8', '#D8F0D0'][k]} />)}
      <Floor y={1340} a="#B88A5A" b="#A07448" />
      {(['parent', 'rdA'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s18, k ? 'think' : 'read', 'thinking'], [dodge, 'shrug', 'worried']])} at={{ x: 300 + k * 480, y: 1580, scale: 0.95 }} f={f} flip={k === 1} seed={k + 5} />)}
      <path d="M100 1300 L980 1300 L1020 1360 L60 1360 Z" fill="#8A5A34" /><rect x={60} y={1360} width={960} height={560} fill="#6A4224" />
      {[[400, 1290, -6, 'RENT'], [560, 1286, 4, 'POWER'], [700, 1292, -3, 'TAX']].map(([bx, by, r, l], k) => <g key={k} transform={`translate(${bx} ${by}) rotate(${r})`}><rect x={-70} y={-20} width={140} height={40} rx={4} fill="#FFFDF8" stroke="#C8C0B0" strokeWidth={3} /><text y={10} textAnchor="middle" fill={INK} style={BB(26, 3)}>{l as string}</text></g>)}
      <Grade id="c3k-g" tint="#FFE2B0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'mailbox') {
    // # for most of us a tax is a bill: an ordinary street, a parent pulls a TAX BILL from the mailbox
    return <Shot cam={still()}>
      <Sky id="c3m" top="#8CCEF2" bottom="#FFF0D8" />
      {[[200, 1160], [880, 1140]].map(([hx, hy], k) => <g key={k} transform={`translate(${hx} ${hy}) scale(0.7)`}><rect x={-240} y={-300} width={480} height={300} fill={k ? '#E8D8C0' : '#D8E8E0'} stroke="#B8AE98" strokeWidth={6} /><path d="M-270 -300 L0 -440 L270 -300 Z" fill="#8A5A3A" />
        {[-140, 140].map((wx) => <rect key={wx} x={wx - 40} y={-240} width={80} height={90} fill="#9ACDE8" />)}<rect x={-40} y={-140} width={80} height={140} fill="#6A3A22" /></g>)}
      <rect x={0} y={1160} width={SW} height={SH - 1160} fill="#9AC07A" /><rect x={0} y={1400} width={SW} height={120} fill="#C8C0B0" />
      {[[60, 1160], [1020, 1160]].map(([tx, ty], k) => <g key={k}><rect x={tx - 12} y={ty - 200} width={24} height={200} fill="#5A3E2A" /><circle cx={tx} cy={ty - 260} r={110} fill="#4FA86A" /></g>)}
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={1320} width={14} height={80} fill="#FFFFFF" />)}<rect x={0} y={1330} width={SW} height={10} fill="#FFFFFF" />
      <g transform="translate(230 1600)"><path d="M-170 0 L-160 -70 L-100 -80 L-60 -130 L80 -130 L120 -80 L170 -70 L180 0 Z" fill="#7A9AB8" stroke={INK} strokeWidth={5} /><path d="M-50 -120 L-20 -86 L60 -86 L70 -120 Z" fill="#9ACDE8" /><circle cx={-110} cy={0} r={34} fill="#2A2A30" /><circle cx={120} cy={0} r={34} fill="#2A2A30" /></g>
      <g transform="translate(560 1420)"><rect x={-10} y={-200} width={20} height={200} fill="#5A3E2A" /><path d="M-90 -280 L60 -280 Q90 -280 90 -240 L90 -200 L-90 -200 Z" fill={CA} stroke={INK} strokeWidth={4} /><rect x={90} y={-280} width={10} height={50} fill={NO} /></g>
      <Cast who="parent" pose={act(f, [[s19, 'read', 'worried']])} at={P(780, 1720, 1.0)} f={f} flip />
      <g transform="translate(700 1120) rotate(6)"><rect x={-90} y={-56} width={180} height={112} rx={6} fill="#FFFDF8" stroke="#C8C0B0" strokeWidth={3} /><text y={10} textAnchor="middle" fill={NO} style={BB(36, 3)}>TAX BILL</text></g>
      <Grade id="c3m-g" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  // # for billionaires it's a choice: on a private airstrip, a billionaire chooses between two jets — CALIFORNIA or MIAMI
  return <Shot cam={still()}>
    <Sky id="c3c" top="#F2A27A" bottom="#FFE6C0" />
    <circle cx={540} cy={760} r={120} fill="#FFE07A" opacity={0.85} />
    <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#9A9AA2" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 - 40} y={1300} width={120} height={14} fill="#F2E6C8" />)}
    {[[230, 'CALIFORNIA', CA], [850, 'MIAMI', '#E8685A']].map(([x, l, cc], k) => <g key={k} transform={`translate(${x} 1120) scale(${k ? -0.55 : 0.55} 0.55)`}><path d="M-380 0 Q-380 -80 -300 -90 L300 -90 Q400 -80 420 -40 L420 0 Z" fill="#F4F6F8" stroke="#B8C0C8" strokeWidth={6} />
      <path d="M-100 -60 L60 -260 L140 -260 L60 -60 Z" fill="#E8ECF0" stroke="#B8C0C8" strokeWidth={5} /><path d="M-380 -40 L-460 -200 L-400 -200 L-320 -80 Z" fill={cc as string} /></g>)}
    {[[230, 'CALIFORNIA', CA], [850, 'MIAMI', '#E8685A']].map(([x, l, cc], k) => <g key={k} transform={`translate(${x} 900)`}><rect x={-150} y={-40} width={300} height={80} rx={12} fill={cc as string} /><text y={20} textAnchor="middle" fill="#FFFFFF" style={BB(50, 4)}>{l as string}</text></g>)}
    <Cast who="thiel" pose={act(f, [[for2, 'think', 'thinking'], [choice, 'point', 'smug']])} at={P(540, 1720, 1.05)} f={f} />
    <g opacity={on(f, choice, 8)} transform="translate(540 440)"><rect x={-260} y={-56} width={520} height={112} rx={14} fill="#FFFFFF" /><text y={24} textAnchor="middle" fill={INK} style={BB(70, 8)}>IT'S A CHOICE</text></g>
    <Grade id="c3c-g" tint="#F2A27A" tintO={0.1} vig={0.42} />
  </Shot>
}

const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
export const CATAX = [
  makePiece('ct-open', 'Story Short: New Year\'s Eve 2025 on a hillside mansion street with fireworks and moving trucks; movers wrapping a piano; Page and Brin carrying boxes out of a tech campus; Thiel taping crates in his office; a truck convoy passing NOW LEAVING CALIFORNIA; a sunny beach (NOT THE WEATHER); a print shop running PROPOSITION 40 · DRAFT; the Sacramento Capitol with a PROP 40 banner; a tax notice ONE PAYMENT 5% beside a pie with a 5% slice; a vault of 100 gold bars with five sliding out — BILL: $5 BILLION', {
    canvas: 'tall', mood: 'light', Component: CtOpen,
    beats: [...beat('s1', ['', '2025', 'some', 'richest', 'packing']), ...beat('s2', ['', 'founders', 'larry', 'sergey', 'the', 'thiel', 'all', 'california']), ...beat('s3', ['', 'weather', 'they#2', 'tax', 'exist']),
      ...beat('s4', ['', 'proposition', '40', 'ballot']), ...beat('s5', ['', 'billionaire', 'payment', 'five', 'owned']), ...beat('s6', ['', 'worth', '100', 'dollars', 'bill', 'billion#2'])],
    scenes: [S('s1', 'new years eve street', ['hillside mansions', 'fireworks', 'moving trucks', 'palms', 'DEC 31 2025 sign']), S('s1:some', 'packing mansion', ['chandelier', 'wrapped piano', 'movers with art and boxes', 'night window']),
      S('s2', 'tech campus', ['glass campus', 'coloured roof bands', 'fountain', 'bikes', 'Page and Brin with boxes']), S('s2:the', 'thiel office', ['empty bookcase', 'globe', 'city window', 'FRAGILE crate', 'Thiel']),
      S('s2:all', 'leaving freeway', ['desert hills', 'cacti', 'NOW LEAVING CALIFORNIA sign', 'truck convoy', 'dawn sun']), S('s3', 'beach', ['beach', 'palms', 'surf', 'umbrella', 'NOT THE WEATHER']),
      S('s3:they#2', 'print shop', ['printing press', 'PROPOSITION 40 DRAFT sheet', 'staffer', 'ceiling lights']), S('s4', 'capitol', ['Capitol dome', 'palms', 'PROP 40 banner', 'crowd', 'lawn']),
      S('s5', 'tax notice', ['marble desk', 'tax notice 5%', 'fortune pie with 5% slice', 'lamp light']), S('s6', 'gold vault', ['round vault', '100 gold bars', 'five bars sliding out', 'BILL $5 BILLION'])],
    sfx: [],
  }),
  makePiece('ct-rule', 'Story Short: PROPOSITION 40 · RULE 1 under a spotlight (ONLY BILLIONAIRES WHO LIVE IN CALIFORNIA ON JAN 1); a JANUARY 1 2026 calendar on a pinned California map; Thiel shrugging beside a full vault (AFFORD IT? EASILY); two bedrooms at dawn — California crossed, Miami ticked; Page on a Miami waterfront with SOLD signs ($170M+); Thiel landing in Miami by private jet; Brin\'s car crossing WELCOME TO NEVADA at Lake Tahoe; six arrows leaving the California map; a magazine spread $27B; Jensen staying in Santa Clara waving off a truck; an envelope ~$8 BILLION', {
    canvas: 'tall', mood: 'light', Component: CtRule,
    beats: [...beat('s7', ['', 'rule', 'everything', 'it', 'counted', 'california', 'january', '2026']), ...beat('s8', ['', 'question', 'afford', 'it', 'where', 'morning']),
      ...beat('s9', ['', 'page', 'miami', '170', 'thiel', 'brin', 'border', 'nevada']), ...beat('s10', ['', 'six', 'left', 'and', 'fortune', '27', 'potential']), ...beat('s11', ['', 'ran', "nvidia's", 'stayed', 'even', 'bill', '8'])],
    scenes: [S('s7', 'rule book', ['open rule book', 'RULE 1 highlighted', 'spotlight', 'desk']), S('s7:it', 'jan 1 map', ['California map', 'red pin', 'JANUARY 1 2026 calendar', 'wall']),
      S('s8', 'full vault', ['vault shelves of gold', 'Thiel shrugging', 'AFFORD IT? EASILY']), S('s8:it', 'two bedrooms', ['California bedroom', 'Miami bedroom', 'cross and tick', 'TAX 5% vs $0']),
      S('s9', 'miami waterfront', ['bay', 'two mansions with SOLD signs', 'palm', 'Page on the dock', '$170M+ tag']), S('s9:thiel', 'miami jet', ['private jet', 'tarmac', 'palms', 'Thiel with suitcase']),
      S('s9:brin', 'tahoe border', ['mountains', 'Lake Tahoe', 'pines', 'WELCOME TO NEVADA sign', 'car']), S('s10', 'leaving map', ['California map', 'six arrows', '6 BILLIONAIRES LEFT']),
      S('s10:and', 'magazine', ['magazine spread', '$27B', 'six portraits', 'table']), S('s11', 'jensen stays', ['Santa Clara house', 'palm', 'truck leaving', 'Jensen waving']), S('s11:even', 'bill envelope', ['kitchen counter', 'envelope ~$8 BILLION', 'mug', 'window'])],
    sfx: [],
  }),
  makePiece('ct-fight', 'Story Short: a NO ON 40 campaign war room; a TV ad studio with the spend counter to $316M; a tall $316M cash stack; a YES ON 40 rally on the Capitol steps ($100B FOR CA); a balance where $316M is tiny against $100B (A BARGAIN); a school-gym polling place on Nov 3; election-night desk PROP 40 NO 52.8% YES 47.2% FAILS; Page on a Miami balcony with unopened boxes reading PROP 40 FAILS; Jensen at home with the torn $8B envelope; a family kitchen table with bills; a parent at the mailbox with a TAX BILL; a billionaire choosing between two jets CALIFORNIA / MIAMI — IT\'S A CHOICE', {
    canvas: 'tall', mood: 'light', Component: CtFight,
    beats: [...beat('s12', ['', 'rest', 'back', 'opponents', '316', 'into', 'campaign']), ...beat('s13', ['', 'huge', 'but', 'supporters', '100']), ...beat('s14', ['', 'third', 'percent', 'stop', 'bargain']),
      ...beat('s15', ['', 'voted', 'the', 'lost', '53']), ...beat('s16', ['', 'moved', 'lives', 'never']), ...beat('s17', ['', 'stayed', 'pay', 'either']), ...beat('s18', ['', 'move', 'dodge']), ...beat('s19', ['', 'tax', 'bill', 'for#2', 'choice'])],
    scenes: [S('s12', 'war room', ['NO ON 40 posters', 'campaign map', 'laptops', 'three staffers']), S('s12:opponents', 'ad studio', ['TV ad NO ON 40', 'spend counter', 'camera', 'studio lights']),
      S('s13', 'cash stack', ['counting room', '$316M stack', 'shocked parent']), S('s13:but', 'yes rally', ['Capitol steps', 'YES ON 40 signs', 'crowd', 'supporters cheering']),
      S('s14', 'balance', ['brass balance', '$316M bundle', '$100B vault door', 'A BARGAIN tag']), S('s15', 'polling place', ['school gym', 'voting booths', 'bunting', 'voters in line']),
      S('s15:the', 'results desk', ['results screen NO 52.8% YES 47.2%', 'FAILS', 'anchor desk']), S('s16', 'miami balcony', ['night Miami skyline', 'balcony rail', 'unopened boxes', 'Page with phone']),
      S('s17', 'jensen home', ['sunny window', 'bin with torn $8B envelope', 'Jensen with coffee']), S('s18', 'family kitchen', ['kitchen table', 'bills', 'fridge notes', 'two parents']),
      S('s19', 'mailbox', ['street of homes', 'mailbox', 'parent with TAX BILL', 'lawn']), S('s19:for#2', 'two jets', ['airstrip', 'two private jets', 'CALIFORNIA and MIAMI tags', 'billionaire choosing'])],
    sfx: [['s15:lost', 'ding', 0.35]],
  }),
]
