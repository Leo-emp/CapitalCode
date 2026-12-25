// ============================================================
// STORY SHORT — "How to Build a Billion-Dollar Business in 8 Steps": sets + props for steps two to eight.
// Every step gets its own fresh location (owner rule: new setting per story section), drawn layered
// far / mid / near and dense: walls dressed, floors textured, life in the background.
// Palette and small helpers come from props.tsx (same video, same look).
// ============================================================
import React from 'react'
import {
  SW, SH, INK, BLUE, BLUE2, SKY, SKY2, SUN, CORAL, MINT, WOOD, WOOD2, GOLD, RED, GREEN, PINK, LILAC, TEAL,
  Grad, Glow, BB, rr, Cloud, Tree, PotPlant, OpenBox, WallClock, Fairy, BackDiner, DaySky, Cat,
} from './props'

// ---------------------------------------------------------------- small props
// # a smartphone (front); children drawn in a 120×220 screen box at 0,0
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, c = '#2A2C38', children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-130} width={140} height={260} rx={22} fill={c} stroke={INK} strokeWidth={5} />
    <svg x={-60} y={-110} width={120} height={220} viewBox="0 0 120 220"><rect width={120} height={220} fill="#F4F8FF" />{children}</svg>
    <rect x={-20} y={-124} width={40} height={8} rx={4} fill="#4A4C58" />
  </g>
)
// # a "sign up" page: a box picture + one green button (pictures, no words but the button's tick)
export const SignupPage: React.FC<{ w?: number; h?: number; press?: number }> = ({ w = 300, h = 190, press = 0 }) => (
  <g>
    <rect width={w} height={h} fill="#F4F8FF" />
    <rect width={w} height={h * 0.13} fill="#DDE8F8" />
    {[0, 1, 2].map((k) => <circle key={k} cx={12 + k * 14} cy={h * 0.065} r={4} fill={[RED, SUN, GREEN][k]} />)}
    <g transform={`translate(${w / 2} ${h * 0.42}) scale(${h / 520})`}><OpenBox x={0} y={0} s={1} /></g>
    <rect x={w * 0.25} y={h * 0.72} width={w * 0.5} height={h * 0.16} rx={h * 0.08} fill={press > 0.5 ? '#2E9A50' : GREEN} stroke={INK} strokeWidth={2} />
    <path d={`M${w * 0.45} ${h * 0.8} l${h * 0.03} ${h * 0.03} l${h * 0.06} ${-h * 0.06}`} stroke="#FFFFFF" strokeWidth={Math.max(3, h * 0.02)} fill="none" strokeLinecap="round" />
  </g>
)
// # a sign-up list on a screen: rows of little avatars that fill in (n of rows filled 0..rows)
export const SignupList: React.FC<{ w?: number; h?: number; n?: number; rows?: number }> = ({ w = 300, h = 190, n = 0, rows = 6 }) => (
  <g>
    <rect width={w} height={h} fill="#F4F8FF" />
    <rect width={w} height={h * 0.14} fill={BLUE} />
    <g transform={`translate(${w * 0.08} ${h * 0.07}) scale(${h / 1400})`}><OpenBox x={0} y={0} s={1} /></g>
    {Array.from({ length: rows }, (_, k) => { const y = h * 0.2 + k * ((h * 0.78) / rows), on = Math.max(0, Math.min(1, n - k))
      return <g key={k} opacity={0.25 + 0.75 * on}><circle cx={w * 0.1} cy={y + h * 0.05} r={h * 0.04} fill={[CORAL, TEAL, SUN, LILAC, PINK, MINT][k % 6]} stroke={INK} strokeWidth={1.5} />
        <rect x={w * 0.18} y={y + h * 0.03} width={w * (0.4 + rr(k) * 0.3) * on} height={h * 0.04} rx={h * 0.02} fill="#9AB4D8" />
        {on > 0.9 && <path d={`M${w * 0.86} ${y + h * 0.05} l${h * 0.02} ${h * 0.02} l${h * 0.04} ${-h * 0.04}`} stroke={GREEN} strokeWidth={3} fill="none" strokeLinecap="round" />}</g> })}
  </g>
)
// # a video camera on a tripod (side view); rec 0→1 lights the red dot
export const Tripod: React.FC<{ x: number; y: number; s?: number; rec?: number }> = ({ x, y, s = 1, rec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -300 L-90 0 M0 -300 L90 0 M0 -300 L0 0" stroke="#3A3E4C" strokeWidth={10} strokeLinecap="round" />
    <rect x={-80} y={-380} width={150} height={90} rx={14} fill="#2A2C38" stroke={INK} strokeWidth={6} />
    <path d="M-80 -360 L-130 -380 V-290 L-80 -310 Z" fill="#3A3E4C" stroke={INK} strokeWidth={5} />
    <circle cx={-130} cy={-335} r={22} fill="#5A9CFF" stroke={INK} strokeWidth={4} />
    <circle cx={50} cy={-366} r={9} fill={rec > 0 ? RED : '#5A2A2A'} />
    {rec > 0 && <circle cx={50} cy={-366} r={20} fill={RED} opacity={0.25 * rec} />}
  </g>
)
// # a play-button video card (a thumbnail with the box + a triangle)
export const VideoCard: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-80} width={240} height={160} rx={14} fill="#1E2230" stroke={INK} strokeWidth={6} />
    <OpenBox x={-40} y={-10} s={0.32} />
    <circle cx={50} cy={0} r={34} fill={RED} stroke={INK} strokeWidth={4} /><path d="M40 -16 L66 0 L40 16 Z" fill="#FFFFFF" />
    <rect x={-100} y={56} width={200} height={8} rx={4} fill="#4A4E5C" /><rect x={-100} y={56} width={120} height={8} rx={4} fill={RED} />
  </g>
)
// # a cardboard prototype box: taped, rough — the "simple test version"
export const ProtoBox: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-110 -30 L0 10 L110 -30 L110 80 L0 120 L-110 80 Z" fill="#D8A868" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-110 -30 L0 -70 L110 -30 L0 10 Z" fill="#E8C088" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M0 10 V120" stroke={INK} strokeWidth={5} />
    <path d="M-55 -50 L55 -10" stroke="#C8D8E8" strokeWidth={22} opacity={0.85} />
    <path d="M-80 30 L-30 48" stroke={BLUE} strokeWidth={10} strokeLinecap="round" />
    <path d="M40 40 q10 -10 20 0 q10 10 20 0" stroke={INK} strokeWidth={4} fill="none" />
  </g>
)
// # a gift box with a bow
export const GiftBox: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = CORAL, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-80} width={120} height={80} rx={6} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-104} width={140} height={28} rx={6} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-10} y={-104} width={20} height={104} fill={SUN} stroke={INK} strokeWidth={4} />
    <path d="M0 -104 Q-40 -150 -50 -120 Q-50 -100 0 -104 Q40 -150 50 -120 Q50 -100 0 -104" fill={SUN} stroke={INK} strokeWidth={4} />
  </g>
)
// # an envelope (invite) flying
export const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-40} width={120} height={80} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d="M-60 -40 L0 8 L60 -40" stroke={INK} strokeWidth={5} fill="none" />
    <circle cx={0} cy={8} r={12} fill={BLUE} stroke={INK} strokeWidth={3} />
  </g>
)
// # a storage meter: a rounded bar that fills (free space)
export const SpaceBar: React.FC<{ x: number; y: number; s?: number; v?: number; o?: number }> = ({ x, y, s = 1, v = 0.3, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-130} y={-60} width={260} height={120} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <OpenBox x={-80} y={-6} s={0.22} />
    <rect x={-40} y={-16} width={150} height={32} rx={16} fill="#E2E8F2" stroke={INK} strokeWidth={4} />
    <rect x={-38} y={-14} width={146 * Math.min(1, v)} height={28} rx={14} fill={BLUE} />
    {v > 0.5 && <text x={36} y={50} textAnchor="middle" fill={GREEN} style={BB(34)}>+</text>}
  </g>
)
// # a three-ring binder: the written-down system, numbered steps with little pictures
export const Binder: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-190} y={-130} width={380} height={260} rx={12} fill={BLUE} stroke={INK} strokeWidth={6} />
    <rect x={-176} y={-118} width={170} height={236} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <rect x={6} y={-118} width={170} height={236} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    {[-80, 0, 80].map((ry) => <circle key={ry} cx={0} cy={ry} r={10} fill="#C8D0DC" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 6 }, (_, k) => { const px = k < 3 ? -160 : 22, py = -96 + (k % 3) * 76, on = Math.max(0, Math.min(1, n - k))
      return <g key={k} opacity={on}><circle cx={px + 18} cy={py + 18} r={17} fill={[CORAL, SUN, MINT, TEAL, PINK, LILAC][k]} stroke={INK} strokeWidth={3} />
        <text x={px + 18} y={py + 28} textAnchor="middle" fill={INK} style={BB(28)}>{k + 1}</text>
        <rect x={px + 46} y={py + 6} width={92} height={10} rx={5} fill="#B8C4D8" /><rect x={px + 46} y={py + 26} width={64} height={10} rx={5} fill="#B8C4D8" />
        <path d={`M${px + 4} ${py + 54} H${px + 138}`} stroke="#E2E8F2" strokeWidth={3} /></g> })}
  </g>
)
// # a cash bag with a $
export const CashBag: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-30 -120 Q0 -100 30 -120 L20 -90 Q90 -60 90 10 Q90 70 0 70 Q-90 70 -90 10 Q-90 -60 -20 -90 Z" fill="#C8A060" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-26 -90 H26" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <text x={0} y={36} textAnchor="middle" fill="#5A3E10" style={BB(90)}>$</text>
  </g>
)
// # a hammer
export const Hammer: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-8} y={-10} width={16} height={130} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><path d="M-50 -40 H40 L50 -20 H-50 Z" fill="#8A929E" stroke={INK} strokeWidth={4} /><rect x={-14} y={-46} width={28} height={36} fill="#6A727E" stroke={INK} strokeWidth={4} /></g>
)
// # a big overcomplicated machine (gears, dials, pipes) vs the simple one-button box
export const BigMachine: React.FC<{ x: number; y: number; s?: number; o?: number; spin?: number }> = ({ x, y, s = 1, o = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-180} y={-300} width={360} height={300} rx={18} fill="#A8B0C0" stroke={INK} strokeWidth={6} />
    {[[-110, -210, 54], [10, -180, 40], [110, -230, 46]].map(([gx, gy, gr], k) => <g key={k} transform={`translate(${gx} ${gy}) rotate(${spin * (k % 2 ? -1 : 1)})`}>
      {Array.from({ length: 8 }, (_, t) => <rect key={t} x={-10} y={-gr - 14} width={20} height={20} fill={[GOLD, CORAL, TEAL][k]} stroke={INK} strokeWidth={3} transform={`rotate(${t * 45})`} />)}
      <circle r={gr} fill={[GOLD, CORAL, TEAL][k]} stroke={INK} strokeWidth={5} /><circle r={gr * 0.35} fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>)}
    {[-130, -60, 10, 80, 150].map((dx, k) => <g key={k}><circle cx={dx} cy={-70} r={16} fill={[RED, GREEN, SUN, BLUE, PINK][k]} stroke={INK} strokeWidth={4} /></g>)}
    <path d="M-180 -120 H-230 V-360 H-60 V-300 M180 -140 H240 V-380 H100 V-300" stroke="#6A727E" strokeWidth={18} fill="none" />
    <path d="M-150 -20 H150" stroke="#6A727E" strokeWidth={8} strokeDasharray="20 12" />
  </g>
)
export const SimpleBox: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-110} width={160} height={110} rx={20} fill={BLUE} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-56} r={30} fill={on > 0.5 ? GREEN : '#FFFFFF'} stroke={INK} strokeWidth={5} />
    {on > 0.5 && <circle cx={0} cy={-56} r={54} fill={GREEN} opacity={0.25} />}
  </g>
)
// # a gear (system running)
export const Gear: React.FC<{ x: number; y: number; r?: number; c?: string; a?: number }> = ({ x, y, r = 60, c = GOLD, a = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    {Array.from({ length: 10 }, (_, t) => <rect key={t} x={-r * 0.18} y={-r - r * 0.25} width={r * 0.36} height={r * 0.4} rx={4} fill={c} stroke={INK} strokeWidth={4} transform={`rotate(${t * 36})`} />)}
    <circle r={r} fill={c} stroke={INK} strokeWidth={5} /><circle r={r * 0.32} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
  </g>
)
// # a rising bar chart on a board
export const BarChart: React.FC<{ x: number; y: number; s?: number; v?: number }> = ({ x, y, s = 1, v = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={220} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((k) => { const h = (30 + k * 34) * Math.min(1, Math.max(0, v * 5 - k))
      return <rect key={k} x={-120 + k * 52} y={0 - h} width={38} height={h} rx={4} fill={[MINT, TEAL, BLUE, BLUE2, GREEN][k]} stroke={INK} strokeWidth={4} /> })}
    <path d={`M-110 -40 L-60 -70 L-10 -100 L40 -130 L100 ${-130 - 40 * v}`} stroke={CORAL} strokeWidth={8} fill="none" strokeLinecap="round" opacity={v} />
  </g>
)
// # a velvet-rope post
export const Stanchion: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={36} ry={10} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={-7} y={-150} width={14} height={150} fill={GOLD} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-156} r={14} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
)
// # a little shop sign-board with the open box
export const BoxSign: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-90} width={240} height={180} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><OpenBox x={0} y={-20} s={0.55} /></g>
)

// ---------------------------------------------------------------- floors + walls helpers
const Planks: React.FC<{ y: number; c?: string; d?: string }> = ({ y, c = WOOD, d = WOOD2 }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={c} />
    {Array.from({ length: Math.ceil((SH - y) / 48) }, (_, k) => <path key={k} d={`M0 ${y + 40 + k * 48} H${SW}`} stroke={d} strokeWidth={4} />)}
    {Array.from({ length: 48 }, (_, k) => <path key={`v${k}`} d={`M${(k % 8) * 140 + (Math.floor(k / 8) % 2) * 70} ${y + Math.floor(k / 8) * 96} v48`} stroke={d} strokeWidth={4} />)}</g>
)
const Tiles: React.FC<{ y: number; a: string; b: string; w?: number; h?: number }> = ({ y, a, b, w = 108, h = 84 }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />
    {Array.from({ length: Math.ceil(SW / w) * Math.ceil((SH - y) / h) }, (_, k) => { const cols = Math.ceil(SW / w)
      return (k + Math.floor(k / cols)) % 2 ? <rect key={k} x={(k % cols) * w} y={y + Math.floor(k / cols) * h} width={w} height={h} fill={b} /> : null })}</g>
)
const Skirting: React.FC<{ y: number; c?: string }> = ({ y, c = '#FFFFFF' }) => <rect x={0} y={y - 30} width={SW} height={30} fill={c} stroke={INK} strokeWidth={5} />
const Window: React.FC<{ x: number; y: number; w: number; h: number; sky?: string; children?: React.ReactNode; frame?: string }> = ({ x, y, w, h, sky = SKY, children, frame = '#FFFFFF' }) => (
  <g><rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={10} fill={frame} stroke={INK} strokeWidth={6} />
    <svg x={x} y={y} width={w} height={h}><rect width={w} height={h} fill={sky} />{children}</svg>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={5} />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={frame} strokeWidth={12} /><path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={INK} strokeWidth={3} />
    <rect x={x - 24} y={y + h + 8} width={w + 48} height={22} rx={6} fill={frame} stroke={INK} strokeWidth={5} /></g>
)
// # a soft row of far buildings inside a window box
const FarTown: React.FC<{ w: number; h: number; night?: boolean }> = ({ w, h, night }) => (
  <g>{Array.from({ length: Math.ceil(w / 80) }, (_, k) => { const top = h * (0.35 + rr(k + 7) * 0.35), bw = 60 + rr(k) * 50
    return <g key={k}><rect x={k * 80 - 10} y={top} width={bw} height={h - top} fill={night ? '#3E4A8A' : ['#A8CDEB', '#B8D8F2', '#C4DCF0'][k % 3]} stroke={INK} strokeWidth={2} />
      {Array.from({ length: Math.floor((h - top) / 30) }, (_, r) => <rect key={r} x={k * 80} y={top + 12 + r * 30} width={bw - 20} height={8} fill={night ? '#FFE08A' : '#E2F2FF'} opacity={night ? ((r + k) % 3 ? 0.9 : 0.2) : 0.9} />)}</g> })}</g>
)

// ---------------------------------------------------------------- sets
// # STEP 2 "talk to the people": a warm community hall — panelled walls, arched windows, bunting, noticeboard of flyers,
// # tea table with urn + cups, stacked folding chairs, wall clock, parquet floor; meetup life at the back
export const Hall: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#FFD8B0" bottom="#FFEBD0" h={1340} />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={1000} width={96} height={310} rx={8} fill="#E8B888" stroke={INK} strokeWidth={4} opacity={0.6} />)}
    <rect x={0} y={990} width={SW} height={14} fill={WOOD} stroke={INK} strokeWidth={4} />
    {[170, 540, 910].map((wx) => <g key={wx}><path d={`M${wx - 120} 900 V420 Q${wx - 120} 300 ${wx} 300 Q${wx + 120} 300 ${wx + 120} 420 V900 Z`} fill={SKY} stroke={INK} strokeWidth={8} />
      <svg x={wx - 120} y={300} width={240} height={600}><FarTown w={240} h={600} /><Cloud x={70} y={190} s={0.4} /></svg>
      <path d={`M${wx - 120} 900 V420 Q${wx - 120} 300 ${wx} 300 Q${wx + 120} 300 ${wx + 120} 420 V900 Z`} fill="none" stroke={INK} strokeWidth={8} />
      <path d={`M${wx} 300 V900 M${wx - 120} 600 H${wx + 120}`} stroke="#FFFFFF" strokeWidth={10} /><rect x={wx - 140} y={896} width={280} height={20} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} /></g>)}
    {/* # bunting across the hall */}
    {[[0, 230, 540], [540, 230, 1080]].map(([x0, y0, x1], j) => <g key={j}><path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 + 100} ${x1} ${y0}`} stroke={INK} strokeWidth={4} fill="none" />
      {Array.from({ length: 8 }, (_, k) => { const t = (k + 0.5) / 8, bx = x0 + (x1 - x0) * t, by = y0 + Math.sin(t * Math.PI) * 50
        return <path key={k} d={`M${bx - 22} ${by} L${bx + 22} ${by} L${bx} ${by + 44} Z`} fill={[CORAL, SUN, BLUE, MINT, PINK][(k + j) % 5]} stroke={INK} strokeWidth={3} /> })}</g>)}
    {/* # noticeboard with flyers (pictures) between windows */}
    <rect x={318} y={640} width={110} height={200} rx={6} fill="#D8A878" stroke={INK} strokeWidth={5} />
    {[[330, 652, SUN], [372, 660, PINK], [334, 730, MINT], [376, 744, '#A8D8FF']].map(([nx, ny, c], k) => <rect key={k} x={nx as number} y={ny as number} width={40} height={60} fill={c as string} stroke={INK} strokeWidth={3} transform={`rotate(${(k % 2 ? 4 : -4)} ${nx} ${ny})`} />)}
    <WallClock x={720} y={700} s={0.8} />
    {/* # parquet */}
    <rect x={0} y={1310} width={SW} height={SH - 1310} fill="#D89A5E" />
    {Array.from({ length: 80 }, (_, k) => { const cx = (k % 10) * 108, cy = 1310 + Math.floor(k / 10) * 80
      return <path key={k} d={Math.floor(k / 10) % 2 === (k % 2) ? `M${cx} ${cy} h108 M${cx} ${cy + 40} h108` : `M${cx} ${cy} v80 M${cx + 54} ${cy} v80`} stroke="#B87A42" strokeWidth={4} /> })}
    <Skirting y={1340} c="#E8B888" />
    {/* # tea table with urn + cups (left), stacked chairs (right), plants */}
    <g transform="translate(160 1300)"><rect x={-130} y={-12} width={260} height={20} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-110 8 V140 M110 8 V140" stroke={INK} strokeWidth={8} />
      <rect x={-100} y={-110} width={70} height={98} rx={14} fill="#C8D0DC" stroke={INK} strokeWidth={5} /><rect x={-74} y={-128} width={18} height={18} rx={4} fill={INK} />
      {[10, 50, 90].map((cx) => <g key={cx}><rect x={cx - 14} y={-40} width={28} height={28} rx={5} fill={[CORAL, SUN, TEAL][cx % 3]} stroke={INK} strokeWidth={3} /></g>)}
      <ellipse cx={60} cy={-58} rx={40} ry={10} fill={PINK} stroke={INK} strokeWidth={3} /></g>
    <g transform="translate(980 1330)">{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(0 ${-k * 26})`}><path d="M-50 0 L-40 -120 M50 0 L40 -120 M-46 -60 H46" stroke="#4A5266" strokeWidth={8} /><rect x={-56} y={-130} width={112} height={18} rx={6} fill={TEAL} stroke={INK} strokeWidth={4} /></g>)}</g>
    <PotPlant x={460} y={1330} s={0.6} pot={SUN} /><PotPlant x={630} y={1330} s={0.55} pot={TEAL} />
    <BackDiner x={300} y={1290} s={0.62} c={SUN} /><BackDiner x={820} y={1290} s={0.6} c={LILAC} skin="#A06A44" hair="#1A1210" flip />
  </g>
)
// # a big round rug + folding chairs in the hall foreground
export const HallFront: React.FC = () => (
  <g><ellipse cx={540} cy={1700} rx={500} ry={120} fill={CORAL} stroke={INK} strokeWidth={6} opacity={0.9} /><ellipse cx={540} cy={1700} rx={420} ry={90} fill="none" stroke={SUN} strokeWidth={10} /></g>
)

// # STEP 2/3/4 "build": your garage workshop — corrugated wall, pegboard with tool shapes, shelves of labelled bins (colours),
// # roller door half up onto the street, hanging bike, work lamp, paint cans, extension reel; concrete floor
export const Workshop: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#9ACBE0" bottom="#C8E4EE" h={1340} />
    {Array.from({ length: 28 }, (_, k) => <rect key={k} x={k * 40} y={0} width={20} height={1340} fill="#FFFFFF" opacity={0.12} />)}
    {/* # roller door half up (right) onto the sunny street */}
    <rect x={640} y={420} width={420} height={900} fill="#5A6070" stroke={INK} strokeWidth={8} />
    <svg x={646} y={760} width={408} height={556}><rect width={408} height={556} fill={SKY} /><FarTown w={408} h={400} /><rect y={380} width={408} height={176} fill="#E8DCC8" /><Tree x={300} y={400} s={0.6} /><rect x={20} y={300} width={140} height={100} rx={20} fill={CORAL} stroke={INK} strokeWidth={4} /><circle cx={50} cy={400} r={18} fill={INK} /><circle cx={130} cy={400} r={18} fill={INK} /></svg>
    <rect x={646} y={426} width={408} height={334} fill="#B8C0CC" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M646 ${466 + k * 40} H1054`} stroke="#8A929E" strokeWidth={5} />)}
    <rect x={820} y={740} width={60} height={14} rx={6} fill={INK} />
    {/* # pegboard with tools */}
    <rect x={40} y={300} width={540} height={420} rx={10} fill="#D8B888" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 108 }, (_, k) => <circle key={k} cx={70 + (k % 12) * 42} cy={330 + Math.floor(k / 12) * 42} r={4} fill="#A88858" />)}
    <g transform="translate(120 420) rotate(20)"><rect x={-8} y={-10} width={16} height={110} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><path d="M-40 -34 H34 L42 -16 H-40 Z" fill="#8A929E" stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(230 400)"><path d="M0 0 L-20 120 M0 0 L20 120" stroke="#6A727E" strokeWidth={10} strokeLinecap="round" /><circle cx={0} cy={0} r={14} fill={RED} stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(330 380)"><rect x={-14} y={0} width={28} height={70} rx={6} fill={SUN} stroke={INK} strokeWidth={4} /><rect x={-4} y={70} width={8} height={70} fill="#8A929E" stroke={INK} strokeWidth={3} /></g>
    <g transform="translate(440 410)"><path d="M-50 0 H50 V20 H-50 Z" fill="#8A929E" stroke={INK} strokeWidth={4} />{Array.from({ length: 9 }, (_, t) => <path key={t} d={`M${-45 + t * 11} 20 l5 10 l5 -10`} stroke={INK} strokeWidth={2} fill="none" />)}<rect x={50} y={-10} width={40} height={40} rx={8} fill={CORAL} stroke={INK} strokeWidth={4} /></g>
    <circle cx={150} cy={600} r={50} fill="none" stroke="#E8604A" strokeWidth={14} /><circle cx={150} cy={600} r={20} fill={INK} />
    {[260, 300, 340, 380].map((wx, k) => <rect key={wx} x={wx} y={560} width={18} height={90 + k * 8} rx={6} fill="#8A929E" stroke={INK} strokeWidth={3} />)}
    <g transform="translate(490 590)"><circle r={60} fill="#B8C0CC" stroke={INK} strokeWidth={5} /><circle r={18} fill={INK} />{Array.from({ length: 16 }, (_, t) => <path key={t} d={`M0 -60 l6 -10 l6 10`} fill="#B8C0CC" stroke={INK} strokeWidth={2} transform={`rotate(${t * 22.5})`} />)}</g>
    {/* # shelf of coloured bins */}
    {[820, 980].map((sy, r) => <g key={sy}><rect x={40} y={sy} width={540} height={16} rx={6} fill={WOOD2} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, k) => <g key={k}><path d={`M${54 + k * 88} ${sy} V${sy - 70} H${126 + k * 88} V${sy}`} fill={[CORAL, SUN, BLUE, MINT, LILAC, TEAL][(k + r) % 6]} stroke={INK} strokeWidth={4} /><rect x={74 + k * 88} y={sy - 50} width={32} height={14} rx={4} fill="#FFFFFF" /></g>)}</g>)}
    {/* # hanging bike on the wall above the door frame */}
    <g transform="translate(850 300)"><circle cx={-110} cy={0} r={70} fill="none" stroke={INK} strokeWidth={8} /><circle cx={110} cy={0} r={70} fill="none" stroke={INK} strokeWidth={8} /><path d="M-110 0 L-20 -80 L60 -80 L110 0 M-20 -80 L10 0 L60 -80 M10 0 L-110 0" stroke={TEAL} strokeWidth={10} fill="none" strokeLinejoin="round" /><path d="M60 -80 L70 -110 H100" stroke={INK} strokeWidth={8} fill="none" /></g>
    {/* # concrete floor with stains + cables, paint cans, extension reel */}
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#B8BCC4" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1420 + k * 90} H${SW}`} stroke="#A4A8B0" strokeWidth={4} />)}
    {Array.from({ length: 30 }, (_, k) => <ellipse key={`s${k}`} cx={rr(k) * SW} cy={1360 + rr(k + 40) * 540} rx={10 + rr(k + 3) * 30} ry={5 + rr(k + 5) * 10} fill="#A4A8B0" opacity={0.6} />)}
    <rect x={0} y={1310} width={SW} height={14} fill="#8A929E" stroke={INK} strokeWidth={4} />
    {[[700, 1420, CORAL], [770, 1440, BLUE], [990, 1700, SUN]].map(([px, py, c], k) => <g key={k} transform={`translate(${px} ${py})`}><rect x={-34} y={-70} width={68} height={70} rx={6} fill="#C8D0DC" stroke={INK} strokeWidth={4} /><rect x={-34} y={-50} width={68} height={30} fill={c as string} /><path d="M-30 -70 Q0 -100 30 -70" stroke={INK} strokeWidth={4} fill="none" /></g>)}
    <g transform="translate(90 1760)"><circle r={60} fill={SUN} stroke={INK} strokeWidth={5} /><circle r={36} fill="#3A3E4C" stroke={INK} strokeWidth={4} /><circle r={12} fill={SUN} stroke={INK} strokeWidth={3} /></g>
    <path d="M150 1760 Q300 1820 420 1780 Q560 1740 640 1800" stroke="#3A3E4C" strokeWidth={8} fill="none" />
    {/* # hanging work lamp */}
    <path d="M330 0 V170" stroke={INK} strokeWidth={4} /><path d="M270 230 L300 170 H360 L390 230 Z" fill="#3A3E4C" stroke={INK} strokeWidth={5} /><Glow id={`${id}-lamp`} x={330} y={260} r={320} c="#FFF2C0" o={0.35} />
  </g>
)
// # a sturdy workbench (front) with vice and clamp; top at y
export const WorkBench: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 640 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={40} fill={WOOD} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-w / 2} ${8 + k * 7} H${w / 2}`} stroke={WOOD2} strokeWidth={2} opacity={0.6} />)}
    <rect x={-w / 2 + 20} y={40} width={36} height={240} fill={WOOD2} stroke={INK} strokeWidth={5} /><rect x={w / 2 - 56} y={40} width={36} height={240} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 20} y={180} width={w - 40} height={22} fill={WOOD2} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((k) => <rect key={k} x={-w / 2 + 70 + k * 70} y={130} width={60} height={50} rx={6} fill={[CORAL, BLUE, SUN][k]} stroke={INK} strokeWidth={4} />)}
    <g transform={`translate(${w / 2 - 60} 0)`}><rect x={-40} y={-40} width={80} height={40} fill="#6A727E" stroke={INK} strokeWidth={4} /><rect x={-50} y={-50} width={20} height={50} fill="#8A929E" stroke={INK} strokeWidth={4} /><path d="M40 -20 H80" stroke={INK} strokeWidth={8} /></g>
  </g>
)

// # STEP 3 "overnight": Houston's loft bedroom — big window whose sky goes from night (t=0) to sunrise (t=1),
// # bed with patterned quilt, bedside lamp, posters, laundry chair, guitar, rug, plant, string lights
export const Loft: React.FC<{ id: string; t?: number }> = ({ id, t = 0 }) => {
  const mixC = (a: string, b: string) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16)
    const ch = (sh: number) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t)
    return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}` }
  return <g>
    <Grad id={id} top={mixC('#3A4A8A', '#FFC8A0')} bottom={mixC('#5A6AA8', '#FFE6C8')} h={1340} />
    {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${k * 80} 0 V1340`} stroke="#FFFFFF" strokeWidth={3} opacity={0.08} />)}
    {/* # big window: stars + moon fade out, the sun rises over the skyline */}
    <rect x={520} y={260} width={500} height={620} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <svg x={532} y={272} width={476} height={596}>
      <rect width={476} height={596} fill={mixC('#1E2A6A', '#FFB070')} />
      <rect y={300} width={476} height={296} fill={mixC('#2E3A7A', '#FFD8A0')} opacity={0.8} />
      <g opacity={1 - t}>{Array.from({ length: 24 }, (_, k) => <circle key={k} cx={rr(k) * 476} cy={rr(k + 30) * 300} r={2 + rr(k + 9) * 3} fill="#FFF6D0" />)}<circle cx={360} cy={110} r={44} fill="#FFF6D0" /><circle cx={378} cy={98} r={40} fill={mixC('#1E2A6A', '#FFB070')} /></g>
      <g opacity={t}><circle cx={240} cy={470 - 200 * t} r={64} fill={SUN} /><circle cx={240} cy={470 - 200 * t} r={110} fill="#FFF2B0" opacity={0.4} /></g>
      <FarTown w={476} h={596} night={t < 0.5} />
    </svg>
    <path d="M770 260 V880 M520 570 H1020" stroke="#FFFFFF" strokeWidth={14} /><path d="M770 260 V880 M520 570 H1020" stroke={INK} strokeWidth={3} />
    <rect x={500} y={876} width={540} height={24} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {/* # posters + string lights + clock */}
    <g transform="translate(120 420) rotate(-4)"><rect x={-80} y={-110} width={160} height={220} fill={CORAL} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-20} r={44} fill={SUN} stroke={INK} strokeWidth={4} /><path d="M-60 80 L-20 20 L10 60 L30 40 L60 80 Z" fill={TEAL} stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(330 400) rotate(3)"><rect x={-70} y={-90} width={140} height={180} fill={LILAC} stroke={INK} strokeWidth={5} /><path d="M-40 50 L0 -50 L40 50 Z" fill={SUN} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-56} r={10} fill="#FFFFFF" /></g>
    <Fairy x0={0} x1={500} y={220} sag={40} n={10} />
    <WallClock x={420} y={640} s={0.7} />
    {/* # wardrobe left */}
    <rect x={20} y={640} width={260} height={680} rx={10} fill="#E8C898" stroke={INK} strokeWidth={6} /><path d="M150 640 V1320" stroke={INK} strokeWidth={5} /><circle cx={135} cy={980} r={8} fill={INK} /><circle cx={165} cy={980} r={8} fill={INK} />
    {/* # floor + rug */}
    <Planks y={1340} c="#C89060" d="#A87040" /><Skirting y={1340} />
    <ellipse cx={500} cy={1720} rx={460} ry={110} fill={LILAC} stroke={INK} strokeWidth={6} /><ellipse cx={500} cy={1720} rx={380} ry={80} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
    {/* # guitar against the wall, laundry, plant */}
    <g transform="translate(330 1330) rotate(-8)"><rect x={-8} y={-300} width={16} height={180} fill={WOOD2} stroke={INK} strokeWidth={4} /><path d="M0 -130 Q-60 -130 -56 -70 Q-70 -20 -40 0 Q0 20 40 0 Q70 -20 56 -70 Q60 -130 0 -130 Z" fill={CORAL} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-60} r={16} fill={INK} /></g>
    <PotPlant x={1020} y={1360} s={0.7} pot={SUN} />
    <g transform="translate(900 1820)"><path d="M-80 0 Q-60 -40 0 -30 Q60 -50 90 0 Z" fill={BLUE} stroke={INK} strokeWidth={4} /><path d="M-40 -10 Q0 -40 40 -10" fill={SUN} stroke={INK} strokeWidth={4} /></g>
  </g>
}
// # a bed (side, foot towards camera-right) with quilt + pillow; mattress top at y
export const Bed: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-260} width={40} height={340} rx={10} fill={WOOD2} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={-10} width={620} height={90} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={-290} y={-60} width={600} height={60} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d="M-120 -66 Q100 -90 310 -60 L310 20 L-120 20 Z" fill={BLUE} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-60 + k * 64} cy={-30 + (k % 2) * 20} r={10} fill="#FFFFFF" opacity={0.6} />)}
    <ellipse cx={-210} cy={-80} rx={80} ry={34} fill="#FFF6E6" stroke={INK} strokeWidth={5} />
    <path d="M-280 80 V110 M300 80 V110" stroke={INK} strokeWidth={10} />
  </g>
)

// # STEP 3 "your move": your bright kitchen — tiled splashback, cabinets, fridge with magnets, window with herbs,
// # hanging pans, kettle, fruit bowl, chequered floor
export const Kitchen: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#CDEFE4" bottom="#E8FAF2" h={1340} />
    {/* # upper cabinets */}
    {Array.from({ length: 4 }, (_, k) => <g key={k}><rect x={360 + k * 175} y={220} width={165} height={260} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={378 + k * 175} y={240} width={129} height={220} rx={6} fill="none" stroke="#C8D8E0" strokeWidth={4} /><rect x={430 + k * 175} y={440} width={30} height={10} rx={4} fill={INK} /></g>)}
    {/* # splashback tiles */}
    <rect x={340} y={480} width={740} height={380} fill="#FFFFFF" />
    {Array.from({ length: 70 }, (_, k) => <rect key={k} x={340 + (k % 14) * 54 + (Math.floor(k / 14) % 2) * 27} y={480 + Math.floor(k / 14) * 76} width={52} height={74} rx={4} fill={k % 7 === 3 ? '#FFD8A0' : '#E8F6FA'} stroke="#C8DCE6" strokeWidth={2} />)}
    {/* # window over the sink with herbs */}
    <Window x={600} y={520} w={300} h={260} sky={SKY}><FarTown w={300} h={260} /><Cloud x={210} y={60} s={0.35} /></Window>
    {[640, 720, 800].map((px, k) => <g key={px}><rect x={px - 24} y={760} width={48} height={40} rx={6} fill={[CORAL, SUN, TEAL][k]} stroke={INK} strokeWidth={4} /><path d={`M${px} 760 Q${px - 20} 720 ${px - 10} 700 M${px} 760 Q${px + 16} 716 ${px + 20} 704`} stroke="#3EAA5E" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
    {/* # hanging pans rail */}
    <path d="M380 520 H560" stroke={INK} strokeWidth={6} />
    {[400, 460, 520].map((px, k) => <g key={px}><path d={`M${px} 520 V550`} stroke={INK} strokeWidth={4} /><circle cx={px} cy={590 + k * 6} r={30 + k * 4} fill={['#E8604A', '#3A3E4C', '#F2C94A'][k]} stroke={INK} strokeWidth={4} /></g>)}
    {/* # counter */}
    <rect x={340} y={860} width={740} height={36} fill="#F4E8D4" stroke={INK} strokeWidth={6} />
    <rect x={350} y={896} width={720} height={420} fill={TEAL} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 4 }, (_, k) => <g key={k}><rect x={366 + k * 178} y={916} width={160} height={380} rx={8} fill="none" stroke="#7FE0D8" strokeWidth={5} /><rect x={430 + k * 178} y={940} width={30} height={10} rx={4} fill={INK} /></g>)}
    <g transform="translate(440 860)"><path d="M-40 0 Q-46 -80 0 -84 Q46 -80 40 0 Z" fill={CORAL} stroke={INK} strokeWidth={5} /><path d="M40 -60 Q70 -60 60 -20" stroke={INK} strokeWidth={6} fill="none" /><rect x={-20} y={-96} width={40} height={14} rx={6} fill={INK} /></g>
    <g transform="translate(980 860)"><ellipse cx={0} cy={-10} rx={70} ry={20} fill="#FFFFFF" stroke={INK} strokeWidth={4} />{[[-30, -40, RED], [10, -46, SUN], [40, -34, GREEN], [-6, -60, CORAL]].map(([fx, fy, c], k) => <circle key={k} cx={fx as number} cy={fy as number} r={22} fill={c as string} stroke={INK} strokeWidth={4} />)}</g>
    {/* # fridge (left) with magnets + a drawing */}
    <rect x={30} y={360} width={290} height={960} rx={22} fill="#E8EEF6" stroke={INK} strokeWidth={6} />
    <path d="M30 720 H320" stroke={INK} strokeWidth={5} /><rect x={280} y={420} width={14} height={240} rx={6} fill="#A8B0BC" /><rect x={280} y={780} width={14} height={300} rx={6} fill="#A8B0BC" />
    <rect x={80} y={420} width={110} height={130} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform="rotate(-5 80 420)" /><circle cx={130} cy={470} r={24} fill={SUN} /><path d="M90 530 L130 500 L170 530" stroke={GREEN} strokeWidth={6} fill="none" />
    {[[90, 800, RED], [200, 840, BLUE], [120, 900, SUN], [230, 600, MINT]].map(([mx, my, c], k) => <circle key={k} cx={mx as number} cy={my as number} r={16} fill={c as string} stroke={INK} strokeWidth={4} />)}
    <rect x={150} y={760} width={90} height={60} fill={PINK} stroke={INK} strokeWidth={3} transform="rotate(6 150 760)" />
    {/* # chequered floor */}
    <Tiles y={1320} a="#FFF6E6" b="#FFD8A8" />
    <rect x={0} y={1310} width={SW} height={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <WallClock x={200} y={250} s={0.8} />
    <PotPlant x={1030} y={1400} s={0.7} pot={CORAL} />
    <Cat x={160} y={1820} s={0.85} c="#8A8A92" />
  </g>
)
// # a round kitchen table (front) with a cloth; top at y
export const KitchenTable: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 600 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={30} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} />
    <path d={`M${-w / 2 + 10} 30 H${w / 2 - 10} L${w / 2 - 30} 130 H${-w / 2 + 30} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-w / 2 + 30 + k * ((w - 60) / 8)} y={36} width={(w - 60) / 16} height={90} fill={CORAL} opacity={0.6} />)}
    <path d={`M${-w / 2 + 50} 130 V320 M${w / 2 - 50} 130 V320`} stroke={WOOD2} strokeWidth={18} />
  </g>
)

// # STEP 3 "ask people to sign up": a sunny park by a bus shelter — trees, hedges, pond with ducks, benches,
// # ice-cream kiosk, lamp, winding path
export const Park: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <DaySky id={`${id}-sky`} h={1100} />
    <path d="M0 1000 Q270 900 540 980 Q810 1060 1080 950 V1100 H0 Z" fill="#7ACB7A" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1080} width={SW} height={SH - 1080} fill="#8ED88A" />
    {Array.from({ length: 80 }, (_, k) => <path key={k} d={`M${rr(k) * SW} ${1120 + rr(k + 50) * 780} l6 -16 l6 16`} stroke="#5AB45A" strokeWidth={4} fill="none" />)}
    <path d="M300 1920 Q420 1600 560 1400 Q680 1240 640 1080" stroke="#F0DEB8" strokeWidth={220} fill="none" strokeLinecap="round" />
    <path d="M300 1920 Q420 1600 560 1400 Q680 1240 640 1080" stroke="#E2CC9E" strokeWidth={6} fill="none" strokeDasharray="30 30" />
    {/* # trees + hedges */}
    <Tree x={100} y={1120} s={1.0} /><Tree x={980} y={1100} s={0.95} c={['#5AC878', '#36A058']} /><Tree x={820} y={1040} s={0.6} />
    {[[200, 1090], [380, 1060], [900, 1090]].map(([hx, hy], k) => <ellipse key={k} cx={hx} cy={hy} rx={90} ry={40} fill="#4CB86A" stroke={INK} strokeWidth={4} />)}
    {/* # pond with ducks */}
    <ellipse cx={880} cy={1300} rx={180} ry={60} fill="#7AC8F0" stroke={INK} strokeWidth={5} /><path d="M760 1300 Q880 1280 1000 1300" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} fill="none" />
    {[[840, 1290], [920, 1310]].map(([dx, dy], k) => <g key={k} transform={`translate(${dx} ${dy})`}><ellipse cx={0} cy={0} rx={22} ry={12} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><circle cx={16} cy={-12} r={9} fill={k ? '#FFFFFF' : '#3EAA5E'} stroke={INK} strokeWidth={3} /><path d="M24 -12 l10 2 l-10 3" fill={SUN} stroke={INK} strokeWidth={2} /></g>)}
    {/* # bus shelter (left) with an ad panel showing the box */}
    <g transform="translate(200 1260)"><rect x={-170} y={-320} width={340} height={30} rx={8} fill={BLUE} stroke={INK} strokeWidth={5} /><path d="M-150 -290 V0 M150 -290 V0" stroke="#4A5266" strokeWidth={10} />
      <rect x={-140} y={-280} width={130} height={220} fill="#CDEBFF" stroke={INK} strokeWidth={4} opacity={0.7} /><rect x={10} y={-280} width={130} height={220} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><OpenBox x={75} y={-180} s={0.3} />
      <rect x={-130} y={-60} width={260} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={160} y={-400} width={60} height={60} rx={30} fill={SUN} stroke={INK} strokeWidth={4} /><path d="M190 -340 V0" stroke="#4A5266" strokeWidth={8} /></g>
    {/* # ice-cream kiosk */}
    <g transform="translate(700 1080)"><rect x={-80} y={-140} width={160} height={140} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-100 -140 H100 L90 -190 H-90 Z" fill={PINK} stroke={INK} strokeWidth={5} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-90 + k * 45} -190 V-140`} stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />)}<path d="M0 -110 L-20 -60 L20 -60 Z" fill={SUN} stroke={INK} strokeWidth={3} /><circle cx={0} cy={-114} r={16} fill={CORAL} stroke={INK} strokeWidth={3} /></g>
    {/* # bench + lamp */}
    <g transform="translate(450 1250)"><rect x={-100} y={-70} width={200} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-100} y={-40} width={200} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><path d="M-86 -20 V20 M86 -20 V20" stroke={INK} strokeWidth={8} /></g>
    <g><rect x={1010} y={900} width={14} height={400} fill="#3A4050" stroke={INK} strokeWidth={4} /><circle cx={1017} cy={890} r={26} fill="#FFF2B0" stroke={INK} strokeWidth={4} /></g>
    {[[60, 1500], [1000, 1560], [180, 1880]].map(([fx, fy], k) => <g key={k}>{[0, 1, 2, 3, 4].map((p) => <circle key={p} cx={fx + Math.cos(p * 1.26) * 14} cy={fy + Math.sin(p * 1.26) * 14} r={10} fill={[SUN, PINK, '#FFFFFF'][k]} stroke={INK} strokeWidth={2} />)}<circle cx={fx} cy={fy} r={8} fill={CORAL} /></g>)}
  </g>
)

// # STEP 4 "invited in small groups": the first office's front door on a sunny street — glass door with the box sign,
// # velvet ropes, a queue path, planters, brick facade with windows showing desks, awning, bike rack
export const Entrance: React.FC<{ id: string; open?: number }> = ({ id, open = 0 }) => (
  <g>
    <DaySky id={`${id}-sky`} h={700} />
    <rect x={0} y={260} width={SW} height={1080} fill="#E8906A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 36 }, (_, r) => Array.from({ length: 10 }, (_, k) => <rect key={`${r}${k}`} x={k * 110 + (r % 2) * 55 - 30} y={270 + r * 30} width={100} height={24} rx={3} fill={(r * 3 + k) % 7 === 0 ? '#D87A54' : '#F0A07A'} opacity={0.7} />))}
    {/* # windows with desks inside */}
    {[100, 790].map((wx) => <g key={wx}><Window x={wx} y={360} w={200} h={260} sky="#FFF2D8"><rect x={20} y={170} width={160} height={14} fill={WOOD} /><rect x={50} y={110} width={60} height={60} fill="#2A2C38" /><rect x={56} y={116} width={48} height={40} fill="#7AB4FF" /><PotPlant x={150} y={170} s={0.25} /></Window></g>)}
    {[100, 790].map((wx) => <g key={`b${wx}`}><Window x={wx} y={720} w={200} h={260} sky="#FFF2D8"><rect x={20} y={170} width={160} height={14} fill={WOOD} /><circle cx={100} cy={110} r={28} fill="#E8B48E" /><rect x={70} y={136} width={60} height={40} rx={16} fill={TEAL} /></Window></g>)}
    {/* # the door + awning + box sign */}
    <path d="M300 640 H780 L760 720 H320 Z" fill={BLUE} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${310 + k * 60} 640 L${320 + k * 58} 720`} stroke="#FFFFFF" strokeWidth={14} opacity={0.5} />)}
    <BoxSign x={540} y={520} s={0.8} />
    <rect x={360} y={720} width={360} height={600} fill="#3A3E4C" stroke={INK} strokeWidth={8} />
    <rect x={376} y={736} width={164 * (1 - open * 0.8)} height={570} fill="#A8D8FF" stroke={INK} strokeWidth={5} opacity={0.85} />
    <rect x={540 + 164 * open * 0.8} y={736} width={164 * (1 - open * 0.8)} height={570} fill="#A8D8FF" stroke={INK} strokeWidth={5} opacity={0.85} />
    <Glow id={`${id}-door`} x={540} y={1000} r={260 * (0.4 + open)} c="#FFF2C0" o={0.4 * open} />
    {/* # steps + pavement */}
    <rect x={330} y={1320} width={420} height={30} fill="#D8D0C4" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1350} width={SW} height={SH - 1350} fill="#E8DCC8" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1350 L${k * 120 - 80} ${SH}`} stroke="#D2C4AC" strokeWidth={4} />)}
    {Array.from({ length: 6 }, (_, k) => <path key={`h${k}`} d={`M0 ${1420 + k * 90} H${SW}`} stroke="#D2C4AC" strokeWidth={4} />)}
    {/* # planters + bike rack */}
    {[230, 850].map((px, k) => <g key={px}><rect x={px - 60} y={1250} width={120} height={90} rx={8} fill={[SUN, TEAL][k]} stroke={INK} strokeWidth={5} /><circle cx={px} cy={1180} r={80} fill="#4CB86A" stroke={INK} strokeWidth={5} /><circle cx={px - 20} cy={1160} r={20} fill="#8FE09A" opacity={0.7} /></g>)}
    <g transform="translate(990 1400)">{[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 34} 0 V-60 Q${-40 + k * 34} -80 ${-24 + k * 34} -80 Q${-8 + k * 34} -80 ${-8 + k * 34} -60 V0`} stroke="#4A5266" strokeWidth={8} fill="none" />)}</g>
  </g>
)

// # STEP 5 "online communities": a cosy hacker lounge drawn INSIDE a giant browser window (the internet as a room):
// # window chrome with tabs + dots, sofas, beanbags, people at laptops, chat bubbles + hearts floating
export const ForumRoom: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#5A6AB8" bottom="#8A9AE0" />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={rr(k) * SW} cy={rr(k + 20) * SH} r={3 + rr(k + 4) * 4} fill="#FFFFFF" opacity={0.25} />)}
    {/* # browser chrome */}
    <rect x={30} y={200} width={1020} height={1560} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <rect x={30} y={200} width={1020} height={110} rx={30} fill="#E2E8F4" stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((k) => <circle key={k} cx={84 + k * 40} cy={255} r={13} fill={[RED, SUN, GREEN][k]} stroke={INK} strokeWidth={3} />)}
    {[0, 1, 2].map((k) => <path key={`t${k}`} d={`M${230 + k * 200} 310 V250 Q${230 + k * 200} 230 ${250 + k * 200} 230 H${400 + k * 200} Q${420 + k * 200} 230 ${420 + k * 200} 250 V310`} fill={k === 0 ? '#FFFFFF' : '#CED6E6'} stroke={INK} strokeWidth={4} />)}
    {[0, 1, 2].map((k) => <rect key={`tl${k}`} x={260 + k * 200} y={262} width={110} height={12} rx={6} fill="#9AA4B8" />)}
    <svg x={38} y={310} width={1004} height={1442}>
      {/* # the lounge */}
      <rect width={1004} height={1442} fill="#FFE8C8" />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 90} y={0} width={45} height={900} fill="#FFFFFF" opacity={0.25} />)}
      <rect x={60} y={120} width={300} height={200} rx={10} fill="#2E3A36" stroke={WOOD} strokeWidth={10} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M90 ${160 + k * 40} H${200 + rr(k) * 120}`} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="12 8" />)}
      <g transform="translate(640 140)"><rect x={-160} y={-40} width={320} height={260} rx={14} fill="#1E2230" stroke={INK} strokeWidth={6} />{Array.from({ length: 9 }, (_, l) => <rect key={l} x={-140 + (l % 3) * 14} y={-20 + l * 24} width={80 + rr(l + 3) * 140} height={10} rx={4} fill={['#5AE0A0', '#7AB4FF', '#FFD25A', '#FF8AB0'][l % 4]} />)}</g>
      <Fairy x0={0} x1={1004} y={30} sag={40} n={14} />
      {[880].map((px) => <PotPlant key={px} x={px} y={880} s={0.8} pot={TEAL} />)}
      <rect x={0} y={880} width={1004} height={562} fill="#C8906A" />
      {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${920 + k * 48} H1004`} stroke="#A87048" strokeWidth={4} />)}
      <rect x={0} y={870} width={1004} height={16} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      {/* # sofa + beanbags with programmers on laptops */}
      <g transform="translate(260 880)"><rect x={-220} y={-170} width={440} height={110} rx={30} fill={CORAL} stroke={INK} strokeWidth={6} /><rect x={-240} y={-80} width={480} height={90} rx={24} fill="#FF9A7A" stroke={INK} strokeWidth={6} /></g>
      <BackDiner x={180} y={810} s={0.75} c={TEAL} /><BackDiner x={340} y={810} s={0.75} c={SUN} skin="#A06A44" hair="#1A1210" flip />
      <path d="M720 880 Q680 760 780 740 Q900 730 920 820 Q930 880 840 890 Q760 896 720 880 Z" fill={LILAC} stroke={INK} strokeWidth={6} />
      <BackDiner x={800} y={800} s={0.7} c={PINK} skin="#E8B48E" hair="#C8862A" />
      {[[220, 760], [360, 760], [800, 740]].map(([lx, ly], k) => <g key={k} transform={`translate(${lx} ${ly})`}><rect x={-34} y={-30} width={68} height={44} rx={4} fill="#C8D0DC" stroke={INK} strokeWidth={3} /><path d="M-24 -20 l20 10 l24 -14" stroke={BLUE} strokeWidth={3} fill="none" /></g>)}
    </svg>
  </g>
)

// # STEP 5 + 6 + 7 "your business": your bright little shop — shelves of your colourful product boxes, a counter with a till,
// # chalk price-pictures, pendant lamps, a big shop window onto the street with your awning, plants, a bell over the door
export const Shop: React.FC<{ id: string; dark?: number }> = ({ id, dark = 0 }) => (
  <g>
    <Grad id={id} top="#FFE0C0" bottom="#FFF2E0" h={1340} />
    {Array.from({ length: 18 }, (_, k) => <path key={k} d={`M${k * 60} 0 V1340`} stroke="#FFFFFF" strokeWidth={14} opacity={0.3} />)}
    {/* # shop window (left) onto the street, reversed awning stripes at its top */}
    <rect x={30} y={300} width={420} height={760} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <svg x={42} y={312} width={396} height={736}><rect width={396} height={736} fill={SKY} /><FarTown w={396} h={560} /><rect y={560} width={396} height={176} fill="#E8DCC8" /><Tree x={300} y={580} s={0.6} /><Cloud x={110} y={110} s={0.4} /></svg>
    <path d="M30 300 H450 L430 380 H50 Z" fill={CORAL} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${50 + k * 60} 300 L${60 + k * 56} 380`} stroke="#FFFFFF" strokeWidth={16} opacity={0.6} />)}
    <path d="M240 380 V1060 M30 720 H450" stroke="#FFFFFF" strokeWidth={12} /><path d="M240 380 V1060 M30 720 H450" stroke={INK} strokeWidth={3} />
    {/* # shelves of your product boxes (right wall) */}
    {[400, 600, 800].map((sy, r) => <g key={sy}><rect x={500} y={sy} width={540} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={516 + k * 86} y={sy - 90 + (k % 2) * 10} width={72} height={90 - (k % 2) * 10} rx={6} fill={[CORAL, SUN, BLUE, MINT, PINK, TEAL][(k + r) % 6]} stroke={INK} strokeWidth={4} /><circle cx={552 + k * 86} cy={sy - 46 + (k % 2) * 5} r={14} fill="#FFFFFF" opacity={0.7} /></g>)}</g>)}
    {/* # chalk board + bell + clock */}
    <rect x={560} y={880} width={260} height={150} rx={8} fill="#2E3A36" stroke={WOOD} strokeWidth={10} />
    {[0, 1, 2].map((k) => <g key={k}><rect x={590} y={904 + k * 40} width={30} height={24} rx={4} fill="none" stroke="#FFFFFF" strokeWidth={3} /><path d={`M640 ${916 + k * 40} H740`} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="8 6" /><text x={780} y={926 + k * 40} textAnchor="middle" fill={SUN} style={BB(28)}>{[5, 8, 12][k]}</text></g>)}
    <WallClock x={940} y={950} s={0.8} />
    {[300, 760].map((gx) => <g key={gx}><path d={`M${gx} 0 V140`} stroke={INK} strokeWidth={4} /><path d={`M${gx - 50} 200 Q${gx - 40} 140 ${gx} 140 Q${gx + 40} 140 ${gx + 50} 200 Z`} fill={TEAL} stroke={INK} strokeWidth={5} /><Glow id={`${id}-l${gx}`} x={gx} y={220} r={240} c="#FFF0C0" o={0.35 * (1 - dark)} /></g>)}
    <Fairy x0={500} x1={1080} y={260} sag={30} n={10} />
    {/* # floor */}
    <Tiles y={1320} a="#F4E8D4" b="#E8D2B0" />
    <rect x={0} y={1310} width={SW} height={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <PotPlant x={480} y={1360} s={0.65} pot={SUN} /><PotPlant x={1040} y={1380} s={0.7} pot={CORAL} />
    {dark > 0 && <rect x={0} y={0} width={SW} height={SH} fill="#1A1E3A" opacity={0.55 * dark} />}
  </g>
)
// # the shop counter (front) with till + card reader + a jar; top at y
export const ShopCounter: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 620 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={34} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 14} y={34} width={w - 28} height={260} fill={MINT} stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor((w - 28) / 60) }, (_, k) => <rect key={k} x={-w / 2 + 24 + k * 60} y={50} width={46} height={228} rx={6} fill="none" stroke="#5AC0A8" strokeWidth={4} />)}
    <g transform={`translate(${w / 2 - 110} 0)`}><rect x={-60} y={-80} width={120} height={80} rx={10} fill="#3A3E4C" stroke={INK} strokeWidth={5} /><rect x={-46} y={-70} width={92} height={36} rx={4} fill="#7AE0A8" /><rect x={-50} y={-26} width={100} height={18} rx={4} fill="#5A6070" /></g>
    <g transform={`translate(${-w / 2 + 90} 0)`}><rect x={-30} y={-70} width={60} height={70} rx={14} fill="#CDEBFF" stroke={INK} strokeWidth={4} opacity={0.9} />{[0, 1, 2].map((k) => <circle key={k} cx={-12 + k * 12} cy={-20 - (k % 2) * 16} r={9} fill={[CORAL, SUN, PINK][k]} stroke={INK} strokeWidth={2} />)}</g>
  </g>
)

// # STEP 6 "instead of ads": a busy street with a giant billboard on a rooftop + a bus stop poster; crossing, traffic
export const AdStreet: React.FC<{ id: string; ad?: React.ReactNode }> = ({ id, ad }) => (
  <g>
    <DaySky id={`${id}-sky`} h={1200} warm />
    {[[0, 640, 300, '#FFC8A0'], [280, 760, 260, '#C8E4FF'], [760, 600, 320, '#D8F0D0']].map(([bx, top, w, c], k) => <g key={k}><rect x={bx as number} y={top as number} width={w as number} height={1300 - (top as number)} fill={c as string} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 7 }, (_, r) => [0, 1, 2].map((cc) => <rect key={`${r}${cc}`} x={(bx as number) + 24 + cc * (((w as number) - 30) / 3)} y={(top as number) + 30 + r * 80} width={((w as number) - 90) / 3} height={50} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} />))}</g>)}
    {/* # the billboard on struts over the middle building */}
    <path d="M400 760 V640 M680 760 V640" stroke="#4A5266" strokeWidth={14} />
    <rect x={250} y={300} width={580} height={350} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <svg x={266} y={316} width={548} height={318}><rect width={548} height={318} fill={SUN} />{ad}</svg>
    <path d="M250 660 H830" stroke="#4A5266" strokeWidth={10} />
    {[330, 540, 750].map((lx) => <g key={lx}><path d={`M${lx} 660 V690`} stroke="#4A5266" strokeWidth={6} /><path d={`M${lx - 24} 690 H${lx + 24} L${lx} 720 Z`} fill="#FFF2B0" stroke={INK} strokeWidth={3} /></g>)}
    {/* # pavement + road + crossing */}
    <rect x={0} y={1300} width={SW} height={260} fill="#E8DCC8" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1300 L${k * 120 - 60} 1560`} stroke="#D2C4AC" strokeWidth={4} />)}
    <rect x={0} y={1560} width={SW} height={24} fill="#C8BCA8" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1584} width={SW} height={SH - 1584} fill="#5A6070" />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={60 + k * 140} y={1640} width={90} height={260} fill="#F4F0E0" opacity={0.85} />)}
    <Tree x={110} y={1320} s={0.8} /><Tree x={980} y={1320} s={0.75} c={['#5AC878', '#36A058']} />
    <g><rect x={860} y={980} width={14} height={340} fill="#3A4050" stroke={INK} strokeWidth={4} /><rect x={840} y={940} width={54} height={110} rx={10} fill="#3A4050" stroke={INK} strokeWidth={4} />{[RED, SUN, GREEN].map((c, k) => <circle key={k} cx={867} cy={962 + k * 32} r={12} fill={c} opacity={k === 2 ? 1 : 0.35} />)}</g>
  </g>
)

// # STEP 6 "grew to four million": an open-air stadium — tiers of seats filling with fans (fill 0..1), floodlights, flags, pitch
export const Stadium: React.FC<{ id: string; fill?: number }> = ({ id, fill = 0 }) => (
  <g>
    <DaySky id={`${id}-sky`} h={900} />
    {/* # floodlights */}
    {[120, 960].map((fx) => <g key={fx}><path d={`M${fx} 640 V180`} stroke="#4A5266" strokeWidth={14} /><rect x={fx - 70} y={120} width={140} height={80} rx={8} fill="#E8EEF6" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <circle key={k} cx={fx - 46 + (k % 3) * 46} cy={146 + Math.floor(k / 3) * 30} r={11} fill="#FFF2B0" stroke={INK} strokeWidth={2} />)}</g>)}
    {/* # tiers: back to front, each a band of seats; people fill row by row */}
    {Array.from({ length: 9 }, (_, r) => { const y = 620 + r * 110, sc = 0.18 + r * 0.035, n = Math.round(28 - r * 1.6), on = Math.max(0, Math.min(1, fill * 10 - (8 - r)))
      return <g key={r}>
        <rect x={0} y={y} width={SW} height={110} fill={r % 2 ? '#3A5A9A' : '#2E4A86'} stroke={INK} strokeWidth={4} />
        {Array.from({ length: n }, (_, k) => { const px = (k + 0.5) * (SW / n), c = [CORAL, SUN, MINT, PINK, LILAC, TEAL, '#FFFFFF', BLUE][(k * 3 + r) % 8], show = rr(k + r * 40) < on
          return show ? <g key={k} transform={`translate(${px} ${y + 100}) scale(${sc})`}><rect x={-40} y={-260} width={80} height={180} rx={34} fill={c} stroke={INK} strokeWidth={10} /><circle cx={0} cy={-310} r={46} fill={['#E8B48E', '#A06A44', '#F2CDB0', '#C88C62'][(k + r) % 4]} stroke={INK} strokeWidth={10} />
            {(k + r) % 3 === 0 && <path d="M30 -240 L80 -380" stroke={c} strokeWidth={30} strokeLinecap="round" />}</g>
            : <rect key={k} x={px - 30 * sc * 3} y={y + 60} width={60 * sc * 3} height={30} rx={6} fill="#5A7AC0" opacity={0.6} /> })}
      </g> })}
    {/* # flags along the roof line */}
    {Array.from({ length: 8 }, (_, k) => <g key={k}><path d={`M${70 + k * 135} 620 V520`} stroke={INK} strokeWidth={5} /><path d={`M${70 + k * 135} 520 h60 l-12 22 l12 22 h-60 Z`} fill={[CORAL, SUN, MINT, BLUE][k % 4]} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={0} y={1610} width={SW} height={SH - 1610} fill="#5AC070" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1610 + k * 52} width={SW} height={26} fill="#4CB060" />)}
    <path d="M0 1700 H1080" stroke="#FFFFFF" strokeWidth={8} opacity={0.8} />
  </g>
)

// # STEP 7 "build a system": the early startup office — brick wall, open desks with monitors, a whiteboard of tasks,
// # pendant lamps, plants, a ping-pong table, the box logo painted on the wall, big factory windows
export const StartupOffice: React.FC<{ id: string; busy?: boolean }> = ({ id, busy }) => (
  <g>
    <Grad id={id} top="#E8A07A" bottom="#F4C0A0" h={1340} />
    {Array.from({ length: 40 }, (_, r) => Array.from({ length: 10 }, (_, k) => <rect key={`${r}${k}`} x={k * 110 + (r % 2) * 55 - 30} y={r * 34} width={100} height={28} rx={3} fill={(r * 7 + k) % 9 === 0 ? '#D07A54' : '#F0A882'} opacity={0.7} />))}
    {/* # factory windows */}
    {[60, 760].map((wx) => <g key={wx}><rect x={wx} y={220} width={260} height={420} fill="#CDEBFF" stroke="#3A3E4C" strokeWidth={10} /><svg x={wx} y={220} width={260} height={420}><FarTown w={260} h={420} /></svg>
      {[1, 2].map((k) => <path key={k} d={`M${wx + k * 87} 220 V640`} stroke="#3A3E4C" strokeWidth={6} />)}{[1, 2, 3].map((k) => <path key={`h${k}`} d={`M${wx} ${220 + k * 105} H${wx + 260}`} stroke="#3A3E4C" strokeWidth={6} />)}</g>)}
    {/* # box logo painted big on the wall + whiteboard of tasks */}
    <circle cx={540} cy={360} r={140} fill="#FFFFFF" stroke={INK} strokeWidth={6} opacity={0.9} /><OpenBox x={540} y={340} s={0.75} />
    <rect x={380} y={560} width={320} height={210} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={400 + (k % 3) * 100} y={580 + Math.floor(k / 3) * 90} width={80} height={70} fill={[SUN, PINK, MINT, '#A8D8FF', CORAL, LILAC][k]} stroke={INK} strokeWidth={3} transform={`rotate(${(k % 3 - 1) * 4} ${400 + (k % 3) * 100} ${580 + Math.floor(k / 3) * 90})`} /></g>)}
    {[220, 860].map((gx) => <g key={gx}><path d={`M${gx} 0 V120`} stroke={INK} strokeWidth={4} /><path d={`M${gx - 50} 180 Q${gx - 40} 120 ${gx} 120 Q${gx + 40} 120 ${gx + 50} 180 Z`} fill={SUN} stroke={INK} strokeWidth={5} /><Glow id={`${id}-p${gx}`} x={gx} y={200} r={220} c="#FFF0C0" o={0.3} /></g>)}
    {/* # back row of desks with staff */}
    {[160, 920].map((dx, k) => <g key={dx}>
      {busy && <BackDiner x={dx} y={1090} s={0.7} c={[TEAL, LILAC][k]} skin={['#E8B48E', '#A06A44'][k]} hair={['#5A3420', '#1A1210'][k]} flip={k === 1} />}
      <rect x={dx - 150} y={1010} width={300} height={20} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d={`M${dx - 130} 1030 V1300 M${dx + 130} 1030 V1300`} stroke="#4A5266" strokeWidth={8} />
      <rect x={dx - 70} y={890} width={140} height={100} rx={8} fill="#1E2230" stroke={INK} strokeWidth={5} /><rect x={dx - 60} y={900} width={120} height={80} fill={['#7AB4FF', '#5AE0A0'][k]} /><rect x={dx - 8} y={990} width={16} height={20} fill="#3A3E4C" /></g>)}
    {/* # floor: polished concrete + rug, ping-pong table edge, plants */}
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#C8C4BC" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1400 + k * 90} H${SW}`} stroke="#B4B0A8" strokeWidth={4} />)}
    <rect x={0} y={1310} width={SW} height={14} fill="#4A5266" stroke={INK} strokeWidth={4} />
    <ellipse cx={540} cy={1720} rx={480} ry={110} fill={TEAL} stroke={INK} strokeWidth={6} /><ellipse cx={540} cy={1720} rx={400} ry={80} fill="none" stroke={MINT} strokeWidth={8} />
    <PotPlant x={420} y={1340} s={0.7} pot={CORAL} /><PotPlant x={680} y={1340} s={0.62} pot={SUN} />
  </g>
)

// # STEP 8 "raised from investors": a glass boardroom high in a tower — skyline through floor-to-ceiling glass,
// # a wall screen with a rising chart, credenza with awards, plants, pendant lights
export const Boardroom: React.FC<{ id: string; chart?: number }> = ({ id, chart = 0.4 }) => (
  <g>
    <Grad id={id} top="#5EB8F8" bottom={SKY2} h={1340} />
    <circle cx={880} cy={220} r={70} fill={SUN} /><Glow id={`${id}-sun`} x={880} y={220} r={260} c="#FFF6C8" o={0.4} />
    <Cloud x={250} y={210} s={0.6} /><Cloud x={700} y={340} s={0.45} o={0.8} />
    <svg x={0} y={400} width={SW} height={940}><FarTown w={SW} h={940} /></svg>
    {/* # glass mullions */}
    {[0, 270, 540, 810, 1080].map((mx) => <rect key={mx} x={mx - 10} y={0} width={20} height={1340} fill="#3A4050" stroke={INK} strokeWidth={4} />)}
    <rect x={0} y={0} width={SW} height={40} fill="#3A4050" />
    {/* # wall screen on a stand with a rising chart */}
    <rect x={360} y={480} width={360} height={240} rx={12} fill="#1E2230" stroke={INK} strokeWidth={6} />
    <svg x={372} y={492} width={336} height={216}><rect width={336} height={216} fill="#F4F8FF" />
      {[0, 1, 2, 3, 4].map((k) => { const h = (30 + k * 30) * Math.min(1, Math.max(0, chart * 5 - k)); return <rect key={k} x={30 + k * 60} y={196 - h} width={40} height={h} rx={4} fill={[MINT, TEAL, BLUE, BLUE2, GREEN][k]} /> })}</svg>
    <rect x={530} y={720} width={20} height={120} fill="#3A4050" />
    {/* # credenza with awards + plants */}
    <rect x={60} y={1160} width={960} height={40} rx={8} fill={WOOD2} stroke={INK} strokeWidth={5} /><rect x={80} y={1200} width={920} height={120} fill={WOOD} stroke={INK} strokeWidth={5} />
    {[[180, GOLD], [280, '#C8D0DC'], [800, GOLD]].map(([ax, c], k) => <g key={k} transform={`translate(${ax} 1160)`}><path d="M-24 0 H24 L16 -20 H-16 Z" fill={WOOD2} stroke={INK} strokeWidth={3} /><path d="M-30 -80 Q-30 -30 0 -24 Q30 -30 30 -80 Z" fill={c as string} stroke={INK} strokeWidth={4} /></g>)}
    <PotPlant x={940} y={1160} s={0.55} pot={TEAL} /><PotPlant x={420} y={1160} s={0.45} pot={CORAL} />
    {/* # carpet */}
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#5A6A8A" />
    {Array.from({ length: 50 }, (_, k) => <circle key={k} cx={rr(k) * SW} cy={1340 + rr(k + 60) * 560} r={4} fill="#4E5E7E" />)}
    <rect x={0} y={1310} width={SW} height={14} fill="#3A4050" />
  </g>
)
// # the long boardroom table (front edge) with glasses + notepads; top at y
export const BoardTable: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 900 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2} 0 H${w / 2} L${w / 2 + 40} 50 H${-w / 2 - 40} Z`} fill="#3A2E2A" stroke={INK} strokeWidth={6} />
    <path d={`M${-w / 2 + 40} 10 H${w / 2 - 40}`} stroke="#6A5448" strokeWidth={6} />
    <rect x={-w / 2 - 40} y={50} width={w + 80} height={24} fill="#2A201E" stroke={INK} strokeWidth={5} />
    <path d={`M${-w / 2 + 40} 74 V300 M${w / 2 - 40} 74 V300`} stroke="#2A201E" strokeWidth={22} />
    {[-300, -100, 100, 300].map((gx) => <g key={gx}><rect x={gx - 14} y={-40} width={28} height={40} rx={4} fill="#CDEBFF" stroke={INK} strokeWidth={3} opacity={0.85} /><rect x={gx + 26} y={-6} width={60} height={10} rx={2} fill="#FFFFFF" stroke={INK} strokeWidth={2} /></g>)}
  </g>
)

// # STEP 8 "a hundred million users": a night city where every lit window glows with the little blue box
export const NightCity: React.FC<{ id: string; lit?: number }> = ({ id, lit = 1 }) => (
  <g>
    <Grad id={id} top="#141C4A" mid="#2A3478" bottom="#4A4A9A" h={SH} />
    {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={rr(k) * SW} cy={rr(k + 7) * 700} r={2 + rr(k + 3) * 3} fill="#FFF6D0" opacity={0.8} />)}
    <circle cx={840} cy={240} r={70} fill="#FFF6D0" /><circle cx={866} cy={222} r={64} fill="#141C4A" />
    {[[0, 760, 200], [190, 620, 180], [360, 840, 160], [510, 560, 220], [720, 700, 170], [880, 600, 200]].map(([bx, top, w], b) => <g key={b}>
      <rect x={bx} y={top} width={w} height={SH - top} fill={['#2E3A7A', '#36428A', '#2A3470'][b % 3]} stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.floor((SH - top - 40) / 70) }, (_, r) => Array.from({ length: Math.floor((w - 20) / 50) }, (_, c) => { const k = b * 300 + r * 10 + c, on = rr(k) < lit * 0.95
        return <g key={`${r}${c}`}><rect x={bx + 16 + c * 50} y={top + 30 + r * 70} width={36} height={46} rx={4} fill={on ? '#FFE9A0' : '#1E2658'} />
          {on && rr(k + 1) < 0.55 && <path d={`M${bx + 24 + c * 50} ${top + 50 + r * 70} l10 4 l10 -4 v14 l-10 4 l-10 -4 Z`} fill={BLUE} />}</g> }))}
    </g>)}
  </g>
)

// # STEP 8 "expand into new markets": a map room — a big world map board with your pins spreading, a globe, shelves
export const MapRoom: React.FC<{ id: string; spread?: number }> = ({ id, spread = 0 }) => {
  const pins: [number, number][] = [[260, 560], [330, 610], [420, 500], [560, 520], [640, 640], [760, 560], [830, 700], [470, 760], [300, 760], [900, 520]]
  return <g>
    <Grad id={id} top="#D8EAF8" bottom="#EEF6FC" h={1340} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={0} width={46} height={1340} fill="#FFFFFF" opacity={0.25} />)}
    <rect x={120} y={300} width={840} height={600} rx={14} fill={WOOD} stroke={INK} strokeWidth={8} />
    <rect x={146} y={326} width={788} height={548} fill="#9AD4F0" stroke={INK} strokeWidth={4} />
    {/* # loose cartoon continents */}
    <path d="M200 420 Q260 360 360 380 Q420 420 400 500 Q360 560 380 640 Q340 700 300 640 Q240 600 260 540 Q200 500 200 420 Z" fill="#8ED88A" stroke={INK} strokeWidth={4} />
    <path d="M340 680 Q390 700 400 780 Q380 840 340 830 Q320 760 340 680 Z" fill="#8ED88A" stroke={INK} strokeWidth={4} />
    <path d="M500 420 Q560 380 640 400 Q720 380 800 420 Q880 440 900 500 Q860 560 780 560 Q720 620 660 600 Q600 640 560 600 Q520 560 540 500 Q490 470 500 420 Z" fill="#B8E0A0" stroke={INK} strokeWidth={4} />
    <path d="M560 640 Q620 640 640 700 Q630 790 590 800 Q550 760 560 640 Z" fill="#8ED88A" stroke={INK} strokeWidth={4} />
    <path d="M800 700 Q860 680 900 720 Q890 780 830 780 Q790 750 800 700 Z" fill="#B8E0A0" stroke={INK} strokeWidth={4} />
    {pins.map(([px, py], k) => { const on = Math.max(0, Math.min(1, spread * pins.length - k)); return on > 0 ? <g key={k} transform={`translate(${px} ${py}) scale(${0.6 + 0.4 * on})`} opacity={on}>
      <path d="M0 0 Q-24 -30 -24 -50 A24 24 0 1 1 24 -50 Q24 -30 0 0 Z" fill={k === 0 ? CORAL : BLUE} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-50} r={9} fill="#FFFFFF" /></g> : null })}
    {pins.slice(1).map(([px, py], k) => { const on = Math.max(0, Math.min(1, spread * pins.length - (k + 1))); return on > 0 ? <path key={`a${k}`} d={`M${pins[0][0]} ${pins[0][1] - 50} Q${(pins[0][0] + px) / 2} ${Math.min(pins[0][1], py) - 120} ${pins[0][0] + (px - pins[0][0]) * on} ${pins[0][1] - 50 + (py - pins[0][1]) * on}`} stroke={CORAL} strokeWidth={5} strokeDasharray="14 10" fill="none" opacity={0.8} /> : null })}
    {/* # globe + shelves */}
    <g transform="translate(980 1180)"><path d="M-40 140 H40 L20 120 H-20 Z" fill={WOOD2} stroke={INK} strokeWidth={4} /><path d="M0 120 V80" stroke={INK} strokeWidth={8} /><circle cx={0} cy={0} r={80} fill="#7AC8F0" stroke={INK} strokeWidth={6} /><path d="M-50 -30 Q-10 -60 30 -30 Q50 0 20 30 Q-20 20 -50 -30 Z" fill="#8ED88A" stroke={INK} strokeWidth={3} /><path d="M-90 0 A90 90 0 0 0 0 90" stroke={GOLD} strokeWidth={8} fill="none" /></g>
    {[1020, 1150].map((sy, r) => <g key={sy}><rect x={40} y={sy} width={380} height={16} rx={6} fill={WOOD2} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, b) => <rect key={b} x={56 + b * 40} y={sy - 80 + (b % 3) * 8} width={32} height={80 - (b % 3) * 8} fill={[CORAL, BLUE, SUN, MINT, LILAC, TEAL, PINK, GOLD][(b + r) % 8]} stroke={INK} strokeWidth={3} />)}</g>)}
    <WallClock x={1000} y={200} s={0.8} />
    <Planks y={1340} c="#C8A070" d="#A8804E" /><Skirting y={1340} />
    <ellipse cx={540} cy={1720} rx={470} ry={110} fill={CORAL} stroke={INK} strokeWidth={6} /><ellipse cx={540} cy={1720} rx={390} ry={80} fill="none" stroke={SUN} strokeWidth={8} />
    <PotPlant x={560} y={1360} s={0.6} pot={TEAL} />
  </g>
}
