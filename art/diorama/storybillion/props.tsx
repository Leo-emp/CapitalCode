// ============================================================
// STORY SHORT — "How to Build a Billion-Dollar Business in 8 Steps" (owner script 2026-12-06,
// job 20261206-1926_how-to-build-a-billion-dollar-business-in-8-steps). The video's own sets + props, drawn fresh.
// Palette: bright, warm, saturated (owner r: story Shorts not navy) — sky blue, sunny yellow, coral, mint, warm wood,
// with "Dropbox blue" (#2E7BF0) as the story's accent. Every set is layered far / mid / near and dense.
// Utilities (Grad, Glow, BB, IN) come from the hotel props; every drawing here is new.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN } from '../storyhotel/props'
export { Grad, Glow, BB, IN }

export const SW = 1080, SH = 1920
export const INK = '#22202E'
export const BLUE = '#2E7BF0', BLUE2 = '#1E5CC8', SKY = '#8ED2FF', SKY2 = '#CDEBFF', SUN = '#FFD25A', CORAL = '#FF7A5C', MINT = '#7FE0C4',
  CREAM = '#FFF6E6', WOOD = '#C98A52', WOOD2 = '#A86A38', GOLD = '#F2B544', RED = '#E8443A', GREEN = '#36B868', PINK = '#FF9AB8', LILAC = '#B8A0E8', TEAL = '#22B8B0'

// ---------------------------------------------------------------- tiny helpers
// # deterministic pseudo-random for scattering detail (same every frame)
export const rr = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

// # a puffy cartoon cloud
export const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-150 30 Q-170 -20 -110 -30 Q-100 -90 -30 -80 Q10 -130 70 -90 Q140 -100 140 -30 Q190 -10 160 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d="M-120 20 Q-40 34 130 20" stroke="#D8ECFA" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
)
// # a street tree: trunk, layered round canopy with highlight
export const Tree: React.FC<{ x: number; y: number; s?: number; c?: [string, string] }> = ({ x, y, s = 1, c = ['#4CB86A', '#2E9450'] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-14 0 L-10 -150 Q-40 -190 -30 -200 M10 -150 L14 0 M0 -150 Q30 -190 40 -200" stroke={WOOD2} strokeWidth={10} fill="none" />
    <rect x={-14} y={-160} width={28} height={160} fill={WOOD2} stroke={INK} strokeWidth={5} />
    {[[-70, -230, 80], [60, -240, 84], [0, -300, 96], [-40, -330, 70], [50, -330, 66]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k % 2 ? c[1] : c[0]} stroke={INK} strokeWidth={5} />)}
    {[[-30, -330], [20, -300], [70, -250], [-80, -250]].map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r={16} fill="#8FE09A" opacity={0.7} />)}
  </g>
)
// # a potted indoor plant (monstera-ish)
export const PotPlant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({ x, y, s = 1, pot = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-70, -35, 0, 35, 70].map((a, k) => <g key={k}>
      <path d={`M0 -80 Q${a} -150 ${a * 1.8} ${-200 - (k % 2) * 40}`} stroke="#2E8A4E" strokeWidth={8} fill="none" />
      <ellipse cx={a * 1.8} cy={-210 - (k % 2) * 40} rx={42} ry={26} transform={`rotate(${a * 0.8} ${a * 1.8} ${-210 - (k % 2) * 40})`} fill={k % 2 ? '#3EAA5E' : '#52C474'} stroke={INK} strokeWidth={4} />
    </g>)}
    <path d="M-56 -86 L56 -86 L44 0 L-44 0 Z" fill={pot} stroke={INK} strokeWidth={5} />
    <rect x={-62} y={-98} width={124} height={18} rx={6} fill={pot} stroke={INK} strokeWidth={5} />
  </g>
)

// ---------------------------------------------------------------- props
// # the USB stick: metal plug, blue body, keyring loop; glint 0→1 flashes a highlight
export const USB: React.FC<{ x: number; y: number; s?: number; r?: number; glint?: number }> = ({ x, y, s = 1, r = 0, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-24} width={46} height={48} fill="#D8DEE8" stroke={INK} strokeWidth={5} />
    <rect x={-62} y={-12} width={12} height={10} fill={INK} /><rect x={-42} y={-12} width={12} height={10} fill={INK} />
    <rect x={-26} y={-34} width={120} height={68} rx={16} fill={BLUE} stroke={INK} strokeWidth={6} />
    <rect x={-14} y={-24} width={84} height={14} rx={7} fill="#7AB4FF" />
    <circle cx={80} cy={0} r={12} fill="none" stroke={INK} strokeWidth={5} />
    <circle cx={118} cy={0} r={26} fill="none" stroke="#B8C0CC" strokeWidth={7} />
    {glint > 0 && <path d="M10 -60 L18 -40 L38 -32 L18 -24 L10 -4 L2 -24 L-18 -32 L2 -40 Z" fill="#FFFFFF" opacity={glint} stroke={INK} strokeWidth={2} />}
  </g>
)
// # a laptop seen 3/4 from the front: screen content passed as children (drawn in a 300×190 screen box at 0,0 top-left)
export const Laptop: React.FC<{ x: number; y: number; s?: number; c?: string; children?: React.ReactNode; back?: boolean }> = ({ x, y, s = 1, c = '#C8D0DC', children, back }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {back ? <g>
      <path d="M-170 -230 H170 L160 0 H-160 Z" fill={c} stroke={INK} strokeWidth={6} />
      <path d="M-34 -132 L0 -150 L34 -132 L0 -114 Z M-34 -122 L0 -104 L34 -122" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />
    </g> : <g>
      <rect x={-170} y={-230} width={340} height={230} rx={12} fill="#2A2C38" stroke={INK} strokeWidth={6} />
      <svg x={-150} y={-212} width={300} height={190} viewBox="0 0 300 190"><rect width={300} height={190} fill="#F4F8FF" />{children}</svg>
    </g>}
    <path d="M-200 0 H200 L230 34 H-230 Z" fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-50} y={10} width={100} height={12} rx={6} fill="#A8B0BC" />
  </g>
)
// # a file folder icon (on screens)
export const Folder: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; empty?: boolean }> = ({ x, y, s = 1, c = SUN, o = 1, empty }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-40 -26 H-12 L-4 -34 H40 V26 H-40 Z" fill={empty ? 'none' : c} stroke={empty ? '#9AA4B4' : INK} strokeWidth={3} strokeDasharray={empty ? '6 5' : undefined} />
    {!empty && <rect x={-40} y={-18} width={80} height={44} fill={c} stroke={INK} strokeWidth={3} />}
  </g>
)
// # the open blue box (our drawn take on "a box for your files", not a copied logo)
export const OpenBox: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number }> = ({ x, y, s = 1, o = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-120 -40 L0 10 L120 -40 L120 90 L0 140 L-120 90 Z" fill={BLUE} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M0 10 V140" stroke={INK} strokeWidth={6} />
    <path d="M-120 -40 L0 10 L120 -40" fill="none" stroke={BLUE2} strokeWidth={4} />
    {/* # flaps fold open */}
    <path d={`M-120 -40 L0 10 L${-60 - 40 * open} ${-90 - 30 * open} L${-180 + 20 * (1 - open)} ${-130 * open + 10 * (1 - open)} Z`} fill="#5A9CFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M120 -40 L0 10 L${60 + 40 * open} ${-90 - 30 * open} L${180 - 20 * (1 - open)} ${-130 * open + 10 * (1 - open)} Z`} fill="#5A9CFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-90 40 L-30 64 M-90 70 L-30 94" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
  </g>
)
// # a banded stack of cash (front view) and a pile of stacks
export const Cash: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-80} y={-20 - k * 12} width={160} height={20} rx={3} fill={k % 2 ? '#7ED08A' : '#68C078'} stroke={INK} strokeWidth={3} />)}
    <rect x={-80} y={-60} width={160} height={36} rx={4} fill="#8EDC98" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-42} r={13} fill="none" stroke="#2E7A3E" strokeWidth={4} /><text x={0} y={-35} textAnchor="middle" fill="#2E7A3E" style={BB(22)}>$</text>
    <rect x={-14} y={-64} width={28} height={64} fill={GOLD} stroke={INK} strokeWidth={3} />
  </g>
)
export const CashPile: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, k) => { const row = k < 4 ? 0 : k < 7 ? 1 : k < 9 ? 2 : 3, i = k - [0, 4, 7, 9][row], cnt = [4, 3, 2, 1][row]
      return <Cash key={k} x={(i - (cnt - 1) / 2) * 150} y={-row * 62} s={0.9} /> })}
  </g>
)
// # a glowing light bulb (idea)
export const Bulb: React.FC<{ x: number; y: number; s?: number; on?: number; o?: number }> = ({ x, y, s = 1, on = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {on > 0 && <g opacity={on}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return <path key={k} d={`M${Math.cos(a) * 110} ${-40 + Math.sin(a) * 110} L${Math.cos(a) * 150} ${-40 + Math.sin(a) * 150}`} stroke={SUN} strokeWidth={10} strokeLinecap="round" /> })}
      <circle cx={0} cy={-40} r={100} fill="#FFF3B0" opacity={0.6} /></g>}
    <path d="M-60 -40 A62 62 0 1 1 60 -40 Q50 0 30 30 H-30 Q-50 0 -60 -40 Z" fill={on > 0.5 ? '#FFE680' : '#F4F4F0'} stroke={INK} strokeWidth={6} />
    <path d="M-16 20 L-6 -30 L6 -10 L16 -40" stroke="#E8A020" strokeWidth={5} fill="none" />
    <rect x={-32} y={30} width={64} height={18} rx={4} fill="#B8C0CC" stroke={INK} strokeWidth={4} /><rect x={-28} y={48} width={56} height={16} rx={4} fill="#9AA2AE" stroke={INK} strokeWidth={4} />
    <path d="M-12 64 H12 L6 76 H-6 Z" fill={INK} />
  </g>
)
// # a big red "no" cross over something
export const NoCross: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={t > 0 ? 1 : 0}>
    <path d={`M-110 -110 L${-110 + 220 * Math.min(1, t * 2)} ${-110 + 220 * Math.min(1, t * 2)}`} stroke={RED} strokeWidth={34} strokeLinecap="round" />
    {t > 0.5 && <path d={`M110 -110 L${110 - 220 * Math.min(1, (t - 0.5) * 2)} ${-110 + 220 * Math.min(1, (t - 0.5) * 2)}`} stroke={RED} strokeWidth={34} strokeLinecap="round" />}
  </g>
)
// # a spiral notebook (open), with n written lines and optional little doodles
export const Notebook: React.FC<{ x: number; y: number; s?: number; r?: number; lines?: number; items?: string[] }> = ({ x, y, s = 1, r = 0, lines = 0, items = [] }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-120} width={340} height={240} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M0 -120 V120" stroke="#C8D0DC" strokeWidth={4} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M-150 ${-84 + k * 30} H-14 M14 ${-84 + k * 30} H150`} stroke="#CFE2F8" strokeWidth={3} />)}
    {Array.from({ length: 9 }, (_, k) => <circle key={k} cx={0} cy={-104 + k * 26} r={6} fill="none" stroke={INK} strokeWidth={3} />)}
    {items.slice(0, Math.ceil(lines)).map((t, k) => <text key={k} x={k < 6 ? -150 : 20} y={-90 + (k % 6) * 30} fill={BLUE2} style={IN(20, 700)} opacity={Math.min(1, lines - k)}>{t}</text>)}
  </g>
)
// # a wall calendar strip of 7 days; done = how many days are crossed off
export const WeekStrip: React.FC<{ x: number; y: number; s?: number; done?: number }> = ({ x, y, s = 1, done = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-90} width={500} height={180} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-250} y={-90} width={500} height={48} rx={14} fill={CORAL} stroke={INK} strokeWidth={6} />
    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, k) => { const cx = -210 + k * 70
      return <g key={k}><text x={cx} y={-56} textAnchor="middle" fill="#FFFFFF" style={BB(30)}>{d}</text>
        <rect x={cx - 28} y={-30} width={56} height={100} rx={8} fill="#FFF6E6" stroke={INK} strokeWidth={3} />
        <text x={cx} y={30} textAnchor="middle" fill={INK} style={BB(34)}>{k + 1}</text>
        {done > k && <path d={`M${cx - 20} ${-16} L${cx + 20} ${54} M${cx + 20} ${-16} L${cx - 20} ${54}`} stroke={RED} strokeWidth={7} strokeLinecap="round" opacity={Math.min(1, done - k)} />}</g> })}
  </g>
)
// # a speech bubble with a drawn icon inside (no words) — kind picks the icon
export const IconBubble: React.FC<{ x: number; y: number; s?: number; o?: number; kind: 'q' | 'yes' | 'no' | 'wifi' | 'queue' | 'traffic' | 'usb' | 'files'; flip?: boolean }> = ({ x, y, s = 1, o = 1, kind, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`} opacity={o}>
    <path d="M-90 -70 H90 Q110 -70 110 -50 V40 Q110 60 90 60 H-10 L-50 100 L-40 60 H-90 Q-110 60 -110 40 V-50 Q-110 -70 -90 -70 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <g transform={`scale(${flip ? -1 : 1} 1)`}>
      {kind === 'q' && <text x={0} y={30} textAnchor="middle" fill={BLUE} style={BB(110)}>?</text>}
      {kind === 'yes' && <path d="M-44 0 L-10 34 L50 -34" stroke={GREEN} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'no' && <path d="M-36 -36 L36 36 M36 -36 L-36 36" stroke={RED} strokeWidth={18} strokeLinecap="round" />}
      {kind === 'wifi' && <g>{[60, 40, 20].map((r, k) => <path key={k} d={`M${-r} ${10 - r * 0.2} A${r} ${r} 0 0 1 ${r} ${10 - r * 0.2}`} stroke={k ? '#B8C0CC' : '#B8C0CC'} strokeWidth={10} fill="none" strokeLinecap="round" />)}<circle cx={0} cy={22} r={9} fill={INK} /><path d="M40 -40 L60 -10 M60 -40 L40 -10" stroke={RED} strokeWidth={8} strokeLinecap="round" /></g>}
      {kind === 'queue' && <g>{[-60, -20, 20, 60].map((qx, k) => <g key={k}><circle cx={qx} cy={-22} r={13} fill={[CORAL, TEAL, GOLD, LILAC][k]} stroke={INK} strokeWidth={3} /><rect x={qx - 14} y={-8} width={28} height={40} rx={10} fill={[CORAL, TEAL, GOLD, LILAC][k]} stroke={INK} strokeWidth={3} /></g>)}</g>}
      {kind === 'traffic' && <g>{[-50, 10].map((cx, k) => <g key={k}><rect x={cx - 40} y={-14} width={80} height={34} rx={10} fill={[RED, BLUE][k]} stroke={INK} strokeWidth={3} /><circle cx={cx - 22} cy={22} r={9} fill={INK} /><circle cx={cx + 22} cy={22} r={9} fill={INK} /></g>)}<rect x={58} y={-40} width={24} height={60} rx={6} fill={INK} /><circle cx={70} cy={-28} r={7} fill={RED} /></g>}
      {kind === 'usb' && <USB x={-20} y={0} s={0.6} />}
      {kind === 'files' && <g><Folder x={-40} y={0} s={0.8} /><Folder x={40} y={0} s={0.8} c={CORAL} /></g>}
    </g>
  </g>
)
// # a gold coin
export const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={6} rx={30} ry={30} fill="#C8901E" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={0} rx={30} ry={30} fill={GOLD} stroke={INK} strokeWidth={4} /><text x={0} y={12} textAnchor="middle" fill="#B07A10" style={BB(36)}>$</text></g>
)

// ---------------------------------------------------------------- sets
// # daytime city sky with sun, clouds, far skyline (soft blue silhouettes) — used under street sets
export const DaySky: React.FC<{ id: string; h?: number; warm?: boolean }> = ({ id, h = 1200, warm }) => (
  <g>
    <Grad id={id} top={warm ? '#FFB88A' : '#5EB8F8'} mid={warm ? '#FFD8A0' : SKY} bottom={warm ? '#FFF0C8' : SKY2} h={h} />
    <circle cx={860} cy={260} r={90} fill="#FFF2B0" /><circle cx={860} cy={260} r={66} fill={SUN} />
    <Glow id={`${id}-sun`} x={860} y={260} r={320} c="#FFF6C8" o={0.45} />
    <Cloud x={220} y={240} s={0.9} /><Cloud x={640} y={380} s={0.6} /><Cloud x={980} y={520} s={0.5} o={0.85} />
    {/* # far skyline */}
    {[[0, 760, 120], [110, 700, 90], [190, 820, 140], [330, 660, 100], [430, 740, 130], [560, 690, 110], [670, 780, 150], [820, 640, 100], [920, 730, 160]].map(([x, top, w], k) =>
      <g key={k}><rect x={x} y={top} width={w} height={h - top} fill={k % 2 ? '#A8CDEB' : '#B8D8F2'} />
        {Array.from({ length: Math.floor((h - top) / 46) }, (_, r) => <rect key={r} x={x + 14} y={top + 20 + r * 46} width={w - 28} height={10} fill="#D6EAFA" opacity={0.8} />)}</g>)}
  </g>
)
// # the glass HQ tower with the open box on top + gold glow; lit 0→1 brightens windows
export const HQ: React.FC<{ x: number; y: number; s?: number; lit?: number; coins?: number }> = ({ x, y, s = 1, lit = 1, coins = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 0 V-980 L-120 -1040 H120 L170 -980 V0 Z" fill="#4A9AF0" stroke={INK} strokeWidth={8} />
    <path d="M0 -1040 V0" stroke="#2E7BD0" strokeWidth={6} />
    {Array.from({ length: 22 }, (_, r) => [0, 1, 2, 3, 4, 5].map((cI) => <rect key={`${r}${cI}`} x={-150 + cI * 52} y={-960 + r * 43} width={40} height={30} rx={3}
      fill={(r * 3 + cI) % 5 === 0 ? '#FFE9A0' : '#A8D8FF'} opacity={0.55 + 0.45 * lit} />))}
    <path d="M-170 -980 L-60 -1040 M60 -1040 L170 -980" stroke="#CDEBFF" strokeWidth={6} opacity={0.7} />
    <rect x={-200} y={-30} width={400} height={30} fill="#3A5A8A" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-110} width={120} height={80} fill="#CDEBFF" stroke={INK} strokeWidth={6} /><path d="M0 -110 V-30" stroke={INK} strokeWidth={5} />
    <OpenBox x={0} y={-1150} s={0.7} />
    <Glow id={`hq-${x}`} x={0} y={-1120} r={260} c="#FFE08A" o={0.35 * lit} />
    {coins > 0 && Array.from({ length: 8 }, (_, k) => <Coin key={k} x={-230 + (k % 4) * 150 + (k > 3 ? 70 : 0)} y={-1200 - (k > 3 ? 120 : 0) - coins * 40 * rr(k)} s={0.9} />).map((el, k) => <g key={k} opacity={Math.min(1, coins * 2 - k * 0.15)}>{el}</g>)}
  </g>
)
// # a bright city street: sidewalk, kerb, road with lane marks, trees, benches, lamp posts, shopfronts left/right
export const CityStreet: React.FC<{ id: string; walkY?: number; tower?: { x: number; y: number; s: number; lit?: number; coins?: number }; warm?: boolean }> = ({ id, walkY = 1560, tower, warm }) => (
  <g>
    <DaySky id={`${id}-sky`} h={1300} warm={warm} />
    {tower && <HQ x={tower.x} y={tower.y} s={tower.s} lit={tower.lit} coins={tower.coins} />}
    {/* # mid buildings: shopfronts with awnings, signs, windows */}
    {[[-20, 860, 260, CORAL, 'BAKERY'], [240, 960, 200, MINT, 'BOOKS'], [820, 900, 280, '#FFB65C', 'CAFE']].map(([bx, top, w, c, sign], k) => <g key={k}>
      <rect x={bx as number} y={top as number} width={w as number} height={1300 - (top as number)} fill={k === 1 ? '#F4E4CC' : '#FFE8D0'} stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((r) => [0, 1].map((cc) => <rect key={`${r}${cc}`} x={(bx as number) + 30 + cc * ((w as number) / 2)} y={(top as number) + 40 + r * 90} width={(w as number) / 2 - 60} height={60} rx={6} fill="#A8D8FF" stroke={INK} strokeWidth={4} />))}
      <path d={`M${bx} 1130 H${(bx as number) + (w as number)} L${(bx as number) + (w as number) - 10} 1180 H${(bx as number) + 10} Z`} fill={c as string} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, s2) => <path key={s2} d={`M${(bx as number) + 10 + s2 * ((w as number) - 20) / 6} 1130 V1180`} stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />)}
      <rect x={(bx as number) + 20} y={1180} width={(w as number) - 40} height={120} fill="#CDEBFF" stroke={INK} strokeWidth={5} />
      <rect x={(bx as number) + (w as number) / 2 - 70} y={1084} width={140} height={40} rx={8} fill={INK} /><text x={(bx as number) + (w as number) / 2} y={1115} textAnchor="middle" fill="#FFFFFF" style={BB(30)}>{sign}</text>
    </g>)}
    {/* # sidewalk + kerb + road */}
    <rect x={0} y={1300} width={SW} height={walkY - 1300 + 80} fill="#E8DCC8" />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1300 L${k * 120 - 60} ${walkY + 80}`} stroke="#D2C4AC" strokeWidth={4} />)}
    <path d={`M0 1380 H${SW} M0 1480 H${SW}`} stroke="#D2C4AC" strokeWidth={4} />
    <rect x={0} y={walkY + 80} width={SW} height={24} fill="#C8BCA8" stroke={INK} strokeWidth={5} />
    <rect x={0} y={walkY + 104} width={SW} height={SH - walkY - 104} fill="#5A6070" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 + 30} y={walkY + 210} width={110} height={16} rx={6} fill="#F4F0E0" />)}
    {/* # trees in planters, a lamp post, a bench, a bike rack, a hydrant — near-mid life */}
    <Tree x={120} y={1320} s={0.85} /><Tree x={960} y={1330} s={0.8} c={['#5AC878', '#36A058']} />
    <g><rect x={700} y={940} width={14} height={380} fill="#3A4050" stroke={INK} strokeWidth={4} /><path d="M707 950 Q707 900 760 900" stroke="#3A4050" strokeWidth={12} fill="none" /><ellipse cx={770} cy={912} rx={30} ry={14} fill="#FFF2B0" stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(470 1330)"><rect x={-90} y={-60} width={180} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-90} y={-30} width={180} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><path d="M-80 -12 V20 M80 -12 V20" stroke={INK} strokeWidth={8} /></g>
    <g transform="translate(330 1330)"><rect x={-18} y={-58} width={36} height={58} rx={8} fill={RED} stroke={INK} strokeWidth={4} /><rect x={-26} y={-44} width={52} height={12} rx={6} fill={RED} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-62} r={12} fill={RED} stroke={INK} strokeWidth={4} /></g>
  </g>
)
// # your small bright home office: window onto the city, shelves with books + plants, pinboard, desk lamp, rug, desk with laptop.
// # deskY = desk top line; the desk itself is drawn separately (HomeDesk) so the cast can stand behind it
export const HomeOffice: React.FC<{ id: string; night?: boolean }> = ({ id, night }) => (
  <g>
    <Grad id={id} top={night ? '#5A6AB8' : '#FFE2B8'} bottom={night ? '#7A88C8' : '#FFF2DA'} h={1340} />
    {/* # wallpaper dots */}
    {Array.from({ length: 140 }, (_, k) => <circle key={k} cx={(k % 14) * 80 + ((Math.floor(k / 14) % 2) * 40)} cy={260 + Math.floor(k / 14) * 100} r={6} fill="#FFFFFF" opacity={0.35} />)}
    {/* # big window with city view */}
    <rect x={560} y={330} width={440} height={560} rx={14} fill={night ? '#2E3A7A' : SKY} stroke={INK} strokeWidth={8} />
    <svg x={566} y={336} width={428} height={548}><circle cx={330} cy={110} r={night ? 34 : 48} fill={night ? '#FFF6D0' : SUN} />
      {!night && <Cloud x={120} y={110} s={0.5} />}
      {[[0, 260, 90], [80, 200, 70], [150, 300, 110], [260, 180, 80], [330, 260, 100]].map(([x, top, w], k) => <g key={k}><rect x={x} y={top} width={w} height={548 - top} fill={night ? '#3E4A8A' : '#A8CDEB'} stroke={INK} strokeWidth={3} />
        {Array.from({ length: 8 }, (_, r) => <rect key={r} x={x + 12} y={top + 16 + r * 36} width={w - 24} height={12} fill={night ? '#FFE08A' : '#E2F2FF'} opacity={night ? ((r + k) % 3 ? 0.9 : 0.25) : 0.9} />)}</g>)}</svg>
    <path d="M780 330 V890 M560 610 H1000" stroke={INK} strokeWidth={8} />
    <rect x={540} y={886} width={480} height={26} rx={8} fill={CREAM} stroke={INK} strokeWidth={6} />
    <PotPlant x={620} y={886} s={0.42} /><g transform="translate(940 886)"><rect x={-36} y={-70} width={72} height={70} rx={10} fill={MINT} stroke={INK} strokeWidth={4} /><path d="M-20 -70 Q-30 -130 0 -150 Q30 -130 20 -70" fill="#3EAA5E" stroke={INK} strokeWidth={4} /></g>
    {/* # shelves with books, a trophy, a frame */}
    {[420, 620].map((sy, k) => <g key={sy}><rect x={60} y={sy} width={420} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={5} />
      {Array.from({ length: k ? 6 : 8 }, (_, b) => <rect key={b} x={80 + b * 32} y={sy - 90 + (b % 3) * 10} width={26} height={90 - (b % 3) * 10} fill={[CORAL, BLUE, SUN, MINT, LILAC, TEAL, PINK, GOLD][b]} stroke={INK} strokeWidth={3} />)}
      {k === 0 ? <PotPlant x={420} y={sy} s={0.34} pot={TEAL} /> : <g><rect x={300} y={sy - 100} width={90} height={100} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={312} y={sy - 88} width={66} height={76} fill="#A8D8FF" /></g>}</g>)}
    {/* # pinboard with sticky notes */}
    <rect x={80} y={700} width={300} height={190} rx={8} fill="#D8A878" stroke={INK} strokeWidth={6} />
    {[[110, 720, SUN], [190, 730, PINK], [270, 718, MINT], [130, 800, '#A8D8FF'], [230, 805, SUN], [310, 790, CORAL]].map(([nx, ny, c], k) => <g key={k}><rect x={nx as number} y={ny as number} width={60} height={56} fill={c as string} stroke={INK} strokeWidth={3} transform={`rotate(${(k % 3 - 1) * 5} ${nx} ${ny})`} /><circle cx={(nx as number) + 30} cy={(ny as number) + 6} r={5} fill={RED} /></g>)}
    {/* # ceiling lamp + glow */}
    <path d="M300 0 V160" stroke={INK} strokeWidth={4} /><path d="M240 220 Q250 160 300 160 Q350 160 360 220 Z" fill={CORAL} stroke={INK} strokeWidth={5} />
    <Glow id={`${id}-lamp`} x={300} y={240} r={300} c="#FFF0C0" o={night ? 0.5 : 0.3} />
    {/* # skirting + wooden floor + rug */}
    <rect x={0} y={1320} width={SW} height={30} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1350} width={SW} height={SH - 1350} fill={WOOD} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${1390 + k * 48} H${SW}`} stroke={WOOD2} strokeWidth={4} />)}
    {Array.from({ length: 40 }, (_, k) => <path key={`v${k}`} d={`M${(k % 8) * 140 + (Math.floor(k / 8) % 2) * 70} ${1350 + Math.floor(k / 8) * 96} v48`} stroke={WOOD2} strokeWidth={4} />)}
    <ellipse cx={540} cy={1690} rx={460} ry={120} fill={TEAL} stroke={INK} strokeWidth={6} /><ellipse cx={540} cy={1690} rx={380} ry={90} fill="none" stroke="#7FE0D8" strokeWidth={10} />
    {/* # density: wainscot panels, wall clock, fairy lights, framed prints, a floor lamp, tall plant, sleeping cat, slippers, a stack of books */}
    <rect x={0} y={1060} width={540} height={260} fill="#FFFFFF" opacity={0.35} />
    {Array.from({ length: 4 }, (_, k) => <rect key={k} x={24 + k * 130} y={1084} width={108} height={210} rx={10} fill="none" stroke={INK} strokeWidth={4} opacity={0.35} />)}
    <rect x={0} y={1056} width={540} height={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <WallClock x={460} y={290} s={0.9} />
    <Fairy x0={0} x1={540} y={250} sag={36} n={10} />
    {[[120, 960, 90, 70, CORAL], [250, 980, 70, 90, MINT], [370, 955, 90, 64, SUN]].map(([fx, fy, w, h, c], k) => <g key={k}><rect x={(fx as number) - (w as number) / 2 - 8} y={(fy as number) - (h as number) / 2 - 8} width={(w as number) + 16} height={(h as number) + 16} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={(fx as number) - (w as number) / 2} y={(fy as number) - (h as number) / 2} width={w as number} height={h as number} fill={c as string} /><circle cx={fx as number} cy={fy as number} r={14} fill="#FFFFFF" opacity={0.6} /></g>)}
    <g transform="translate(1020 1350)"><path d="M0 0 V-420" stroke={INK} strokeWidth={8} /><path d="M-56 -400 L56 -400 L36 -470 L-36 -470 Z" fill={SUN} stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={0} rx={40} ry={10} fill={INK} /></g>
    <PotPlant x={70} y={1400} s={0.9} pot={TEAL} />
    <Cat x={870} y={1790} s={0.9} />
    <g transform="translate(160 1830)"><ellipse cx={-30} cy={0} rx={40} ry={16} fill={PINK} stroke={INK} strokeWidth={4} /><ellipse cx={30} cy={6} rx={40} ry={16} fill={PINK} stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(990 1560)">{[0, 1, 2].map((k) => <rect key={k} x={-60 + k * 4} y={-24 - k * 24} width={120} height={24} rx={4} fill={[BLUE, CORAL, SUN][k]} stroke={INK} strokeWidth={4} />)}</g>
  </g>
)
// # a wooden desk (front) with lamp, mug, pen pot; its top at y
export const HomeDesk: React.FC<{ x: number; y: number; w?: number; lamp?: boolean }> = ({ x, y, w = 620, lamp = true }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={34} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 20} y={34} width={w - 40} height={200} fill={WOOD2} stroke={INK} strokeWidth={6} />
    <rect x={w / 2 - 200} y={50} width={160} height={70} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><circle cx={w / 2 - 120} cy={85} r={8} fill={INK} />
    <rect x={w / 2 - 200} y={130} width={160} height={70} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /><circle cx={w / 2 - 120} cy={165} r={8} fill={INK} />
    {lamp && <g transform={`translate(${-w / 2 + 70} 0)`}><ellipse cx={0} cy={-6} rx={40} ry={10} fill={INK} /><path d="M0 -6 L30 -110 L-10 -170" stroke={INK} strokeWidth={8} fill="none" /><path d="M-60 -150 L10 -200 L30 -150 Z" fill={SUN} stroke={INK} strokeWidth={5} /></g>}
    <g transform={`translate(${w / 2 - 70} 0)`}><rect x={-26} y={-56} width={52} height={56} rx={8} fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M26 -44 Q46 -36 26 -18" stroke={INK} strokeWidth={5} fill="none" /></g>
    <g transform={`translate(${w / 2 - 140} 0)`}><rect x={-20} y={-46} width={40} height={46} rx={6} fill={MINT} stroke={INK} strokeWidth={4} /><path d="M-8 -46 L-14 -80 M4 -46 L8 -84 M12 -46 L20 -76" stroke={INK} strokeWidth={5} /></g>
  </g>
)
// # the programmer's room (Houston): dark-teal walls, two monitors with code, whiteboard with diagrams, posters,
// # bookshelf of manuals, bean bag, pizza box, coat rack by the door; the front door at doorX
export const DevRoom: React.FC<{ id: string; doorOpen?: number }> = ({ id, doorOpen = 0 }) => (
  <g>
    <Grad id={id} top="#3E9A9A" bottom="#6ABAB4" h={1340} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={220} width={46} height={1100} fill="#FFFFFF" opacity={0.05} />)}
    {/* # front door (left) with a hook rack + coat */}
    <rect x={40} y={560} width={260} height={760} fill="#2A6A6A" stroke={INK} strokeWidth={8} />
    <g transform={`translate(52 572)`}><path d={`M0 0 H${236 * (1 - doorOpen * 0.7)} V736 H0 Z`} fill={WOOD} stroke={INK} strokeWidth={6} />
      {doorOpen < 0.5 && <g><rect x={30} y={60} width={176} height={240} rx={6} fill="none" stroke={WOOD2} strokeWidth={6} /><rect x={30} y={360} width={176} height={300} rx={6} fill="none" stroke={WOOD2} strokeWidth={6} /><circle cx={200} cy={400} r={14} fill={GOLD} stroke={INK} strokeWidth={4} /></g>}
      {doorOpen > 0 && <rect x={236 * (1 - doorOpen * 0.7)} y={0} width={236 * doorOpen * 0.7} height={736} fill="#FFF2C0" opacity={0.9} />}</g>
    <rect x={330} y={560} width={150} height={16} rx={6} fill={WOOD2} stroke={INK} strokeWidth={4} />
    {[360, 410, 450].map((hx) => <circle key={hx} cx={hx} cy={590} r={8} fill={INK} />)}
    <path d="M400 590 Q370 640 380 760 L440 760 Q450 640 420 590 Z" fill={CORAL} stroke={INK} strokeWidth={5} />
    {/* # whiteboard with boxes + arrows (system sketch) */}
    <rect x={520} y={300} width={500} height={330} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    {[[580, 360], [760, 360], [670, 500]].map(([bx, by], k) => <rect key={k} x={bx} y={by} width={130} height={80} rx={10} fill="none" stroke={[BLUE, GREEN, CORAL][k]} strokeWidth={6} />)}
    <path d="M710 400 H760 M640 440 L700 500 M830 440 L770 500" stroke={INK} strokeWidth={5} />
    <path d="M940 380 Q980 420 940 470 Q900 520 950 560" stroke={BLUE} strokeWidth={5} fill="none" />
    <rect x={520} y={630} width={500} height={20} fill="#C8D0DC" stroke={INK} strokeWidth={5} />
    {/* # posters */}
    <g transform="translate(400 330) rotate(-3)"><rect x={-70} y={-90} width={140} height={180} fill={SUN} stroke={INK} strokeWidth={5} /><path d="M-40 40 L0 -50 L40 40 Z" fill={CORAL} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-58} r={12} fill="#FFFFFF" /></g>
    {/* # shelf with manuals + a robot toy */}
    <rect x={540} y={780} width={460} height={18} rx={6} fill={WOOD2} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, b) => <rect key={b} x={560 + b * 36} y={700 + (b % 2) * 10} width={30} height={80 - (b % 2) * 10} fill={['#E8604A', '#4A8AE0', '#F2C94A', '#5AC07A', '#9A7AE0'][b % 5]} stroke={INK} strokeWidth={3} />)}
    <g transform="translate(940 780)"><rect x={-26} y={-60} width={52} height={44} rx={8} fill="#C8D0DC" stroke={INK} strokeWidth={4} /><circle cx={-10} cy={-40} r={6} fill={BLUE} /><circle cx={10} cy={-40} r={6} fill={BLUE} /><rect x={-20} y={-16} width={40} height={16} fill="#A8B0BC" stroke={INK} strokeWidth={3} /><path d="M0 -60 V-76" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-80} r={6} fill={RED} /></g>
    {/* # floor: grey-blue carpet + bean bag + pizza box */}
    <rect x={0} y={1320} width={SW} height={30} fill="#2A6A6A" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1350} width={SW} height={SH - 1350} fill="#8A9AB8" />
    {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={rr(k) * SW} cy={1370 + rr(k + 99) * 520} r={4} fill="#7A8AA8" />)}
    <path d="M820 1500 Q780 1380 900 1360 Q1040 1350 1060 1450 Q1070 1520 960 1530 Q860 1536 820 1500 Z" fill={CORAL} stroke={INK} strokeWidth={6} />
    <g transform="translate(700 1520) rotate(-6)"><rect x={-90} y={-20} width={180} height={30} fill="#E8C898" stroke={INK} strokeWidth={5} /><text x={0} y={2} textAnchor="middle" fill={RED} style={BB(22)}>PIZZA</text></g>
    {/* # density: fairy lights, clock, second poster, sticky notes on the whiteboard, rug, desk chair, mini fridge, cables, backpack, plant */}
    <Fairy x0={330} x1={1080} y={240} sag={30} n={12} />
    <WallClock x={420} y={480} s={0.75} />
    {[[530, 300, SUN], [560, 330, PINK], [990, 300, MINT]].map(([nx, ny, c], k) => <rect key={k} x={nx as number} y={ny as number} width={44} height={40} fill={c as string} stroke={INK} strokeWidth={3} transform={`rotate(${(k - 1) * 6} ${nx} ${ny})`} />)}
    <ellipse cx={560} cy={1700} rx={420} ry={110} fill="#E8B84A" stroke={INK} strokeWidth={6} /><ellipse cx={560} cy={1700} rx={340} ry={80} fill="none" stroke="#FFE08A" strokeWidth={10} />
    <g transform="translate(1000 1320)"><rect x={-70} y={-200} width={140} height={200} rx={12} fill="#E8EEF6" stroke={INK} strokeWidth={5} /><path d="M-70 -120 H70" stroke={INK} strokeWidth={4} /><rect x={44} y={-190} width={10} height={50} rx={4} fill={INK} /><rect x={44} y={-110} width={10} height={70} rx={4} fill={INK} /><rect x={-50} y={-240} width={36} height={40} rx={6} fill={RED} stroke={INK} strokeWidth={3} /><rect x={0} y={-236} width={30} height={36} rx={6} fill={GREEN} stroke={INK} strokeWidth={3} /></g>
    <path d="M760 1400 Q800 1460 900 1440 Q980 1430 1000 1480" stroke={INK} strokeWidth={5} fill="none" />
    <Backpack x={1010} y={1640} s={0.9} c={BLUE} />
    <PotPlant x={330} y={1360} s={0.75} pot={SUN} />
  </g>
)
// # a programmer's desk with two monitors (code lines) + keyboard; its top at y
export const DevDesk: React.FC<{ x: number; y: number; err?: number; files?: number }> = ({ x, y, err = 0, files = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    {[-150, 150].map((mx, k) => <g key={k}>
      <rect x={mx - 130} y={-250} width={260} height={170} rx={10} fill="#1E2230" stroke={INK} strokeWidth={6} />
      <rect x={mx - 116} y={-236} width={232} height={142} fill={k === 0 ? '#1A2A3A' : '#F4F8FF'} />
      {k === 0 ? Array.from({ length: 8 }, (_, l) => <rect key={l} x={mx - 104 + (l % 3) * 14} y={-226 + l * 16} width={60 + rr(l + 3) * 120} height={7} rx={3} fill={['#5AE0A0', '#7AB4FF', '#FFD25A', '#FF8AB0'][l % 4]} />)
        : <g>{[0, 1, 2].map((fi) => <Folder key={fi} x={mx - 70 + fi * 70} y={-170} s={0.7} o={files} c={[SUN, CORAL, MINT][fi]} />)}
          {files < 1 && [0, 1, 2].map((fi) => <Folder key={`e${fi}`} x={mx - 70 + fi * 70} y={-170} s={0.7} empty o={1 - files} />)}
          {err > 0 && <g opacity={err}><rect x={mx - 100} y={-210} width={200} height={90} rx={8} fill="#FFFFFF" stroke={RED} strokeWidth={5} /><circle cx={mx - 60} cy={-165} r={22} fill={RED} /><text x={mx - 60} y={-154} textAnchor="middle" fill="#FFFFFF" style={BB(34)}>!</text>
            <rect x={mx - 26} y={-182} width={100} height={10} rx={5} fill="#C8D0DC" /><rect x={mx - 26} y={-160} width={70} height={10} rx={5} fill="#C8D0DC" /></g>}</g>}
      <rect x={mx - 14} y={-80} width={28} height={70} fill="#3A3E4C" stroke={INK} strokeWidth={4} /><rect x={mx - 60} y={-14} width={120} height={14} rx={6} fill="#3A3E4C" stroke={INK} strokeWidth={4} />
    </g>)}
    <rect x={-120} y={-20} width={240} height={22} rx={6} fill="#D8DEE8" stroke={INK} strokeWidth={4} />
    <rect x={-380} y={0} width={760} height={34} rx={8} fill="#E8EEF6" stroke={INK} strokeWidth={6} />
    <rect x={-360} y={34} width={30} height={220} fill="#A8B0BC" stroke={INK} strokeWidth={5} /><rect x={330} y={34} width={30} height={220} fill="#A8B0BC" stroke={INK} strokeWidth={5} />
    <g transform="translate(300 0)"><rect x={-22} y={-50} width={44} height={50} rx={6} fill={BLUE} stroke={INK} strokeWidth={4} /><path d="M22 -40 Q40 -32 22 -16" stroke={INK} strokeWidth={5} fill="none" /></g>
  </g>
)
// # a sunny café interior: tiled counter + espresso machine, chalk menu board, hanging plants, round tables
export const Cafe: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#FFD9A8" bottom="#FFEED2" h={1340} />
    {/* # big arched windows with street + trees */}
    {[180, 900].map((wx) => <g key={wx}><path d={`M${wx - 140} 1000 V480 Q${wx - 140} 340 ${wx} 340 Q${wx + 140} 340 ${wx + 140} 480 V1000 Z`} fill={SKY} stroke={INK} strokeWidth={8} />
      <Tree x={wx - 40} y={1000} s={0.7} /><rect x={wx - 140} y={900} width={280} height={100} fill="#E8DCC8" />
      <path d={`M${wx} 340 V1000 M${wx - 140} 640 H${wx + 140}`} stroke={INK} strokeWidth={6} /></g>)}
    {/* # chalk menu board (pictures, no words) */}
    <rect x={400} y={300} width={280} height={340} rx={10} fill="#2E3A36" stroke={WOOD} strokeWidth={14} />
    {[0, 1, 2, 3].map((k) => <g key={k}><circle cx={450} cy={360 + k * 70} r={20} fill="none" stroke="#FFFFFF" strokeWidth={4} /><path d={`M490 ${360 + k * 70} H620`} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="10 8" /><text x={650} y={370 + k * 70} textAnchor="middle" fill={SUN} style={BB(30)}>{[3, 4, 5, 3][k]}</text></g>)}
    {/* # hanging plants */}
    {[330, 750].map((px) => <g key={px}><path d={`M${px} 0 V200`} stroke={INK} strokeWidth={4} /><path d={`M${px - 40} 200 H${px + 40} L${px + 30} 260 H${px - 30} Z`} fill={CORAL} stroke={INK} strokeWidth={4} />
      {[-40, -20, 0, 20, 40].map((d, k) => <path key={k} d={`M${px + d * 0.6} 230 Q${px + d} 300 ${px + d * 1.4} ${330 + (k % 2) * 40}`} stroke="#3EAA5E" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>)}
    {/* # counter with espresso machine, cake stand, cups */}
    <rect x={0} y={1040} width={SW} height={60} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={0} y={1100} width={SW} height={240} fill={MINT} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 27 }, (_, k) => <rect key={k} x={(k % 9) * 120} y={1100 + Math.floor(k / 9) * 80} width={120} height={80} fill="none" stroke="#5AC0A8" strokeWidth={3} />)}
    <g transform="translate(540 1040)"><rect x={-110} y={-150} width={220} height={150} rx={12} fill="#C8D0DC" stroke={INK} strokeWidth={6} /><rect x={-90} y={-130} width={180} height={40} rx={6} fill="#5A6070" /><circle cx={-40} cy={-110} r={10} fill={RED} /><circle cx={0} cy={-110} r={10} fill={GREEN} />
      <rect x={-50} y={-70} width={30} height={40} fill={INK} /><rect x={20} y={-70} width={30} height={40} fill={INK} /></g>
    <g transform="translate(830 1040)"><ellipse cx={0} cy={-6} rx={90} ry={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-70 -6 Q-70 -90 0 -96 Q70 -90 70 -6 Z" fill="#E8F4FF" stroke={INK} strokeWidth={4} opacity={0.8} /><path d="M-50 -10 V-50 H50 V-10" fill={PINK} stroke={INK} strokeWidth={4} /></g>
    {[220, 280].map((cx) => <g key={cx} transform={`translate(${cx} 1040)`}><rect x={-20} y={-40} width={40} height={40} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M20 -30 Q34 -24 20 -12" stroke={INK} strokeWidth={4} fill="none" /></g>)}
    {/* # floor tiles */}
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#F4E8D4" />
    {Array.from({ length: 70 }, (_, k) => <rect key={k} x={(k % 10) * 108} y={1340 + Math.floor(k / 10) * 84} width={108} height={84} fill={(k + Math.floor(k / 10)) % 2 ? '#E8D8BE' : '#F4E8D4'} />)}
    {/* # density: shelves of jars + mugs either side of the board, globe pendants, framed prints, a wall clock, an OPEN sign, plants */}
    {[[330, 680], [690, 680]].map(([x0, sy], k) => <g key={k}>{[0, 1].map((r) => <g key={r}><rect x={x0} y={sy + r * 120} width={60} height={12} rx={4} fill={WOOD} stroke={INK} strokeWidth={4} />
      {[0, 1].map((j) => <g key={j}><rect x={x0 + 4 + j * 28} y={sy + r * 120 - 44} width={24} height={44} rx={6} fill={[SUN, CORAL, MINT, PINK][(r * 2 + j + k) % 4]} stroke={INK} strokeWidth={3} /><rect x={x0 + 4 + j * 28} y={sy + r * 120 - 50} width={24} height={10} rx={3} fill={WOOD2} stroke={INK} strokeWidth={2} /></g>)}</g>)}</g>)}
    {[440, 640].map((gx) => <g key={gx}><path d={`M${gx} 0 V110`} stroke={INK} strokeWidth={4} /><circle cx={gx} cy={140} r={34} fill="#FFF6D0" stroke={INK} strokeWidth={5} /><circle cx={gx} cy={140} r={80} fill="#FFF6C8" opacity={0.3} /></g>)}
    <WallClock x={540} y={760} s={0.8} />
    <g transform="translate(540 900)"><rect x={-80} y={-34} width={160} height={68} rx={34} fill={CORAL} stroke={INK} strokeWidth={5} /><text x={0} y={14} textAnchor="middle" fill="#FFFFFF" style={BB(44)}>OPEN</text></g>
    <PotPlant x={60} y={1340} s={0.7} pot={SUN} /><PotPlant x={1030} y={1340} s={0.7} pot={TEAL} />
  </g>
)
// # a round café table with cups
export const CafeTable: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={150} ry={34} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M0 34 V220 M-70 220 H70" stroke={INK} strokeWidth={10} />
    <g transform="translate(-50 -10)"><rect x={-18} y={-34} width={36} height={34} rx={6} fill={CORAL} stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(50 -10)"><rect x={-18} y={-34} width={36} height={34} rx={6} fill={TEAL} stroke={INK} strokeWidth={4} /></g>
  </g>
)
// # a sunny town plaza: fountain, flags, colourful facades — the stage for "thousands"
export const Plaza: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <DaySky id={`${id}-sky`} h={1000} />
    {[[0, 600, 200, CORAL], [190, 660, 180, SUN], [360, 560, 220, MINT], [570, 640, 180, PINK], [740, 580, 200, '#A8C8FF'], [930, 650, 160, '#FFB65C']].map(([x, top, w, c], k) => <g key={k}>
      <rect x={x as number} y={top as number} width={w as number} height={1000 - (top as number)} fill={c as string} stroke={INK} strokeWidth={6} />
      <path d={`M${x} ${top} L${(x as number) + (w as number) / 2} ${(top as number) - 60} L${(x as number) + (w as number)} ${top} Z`} fill={WOOD2} stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((r) => [0, 1].map((cc) => <rect key={`${r}${cc}`} x={(x as number) + 24 + cc * ((w as number) / 2)} y={(top as number) + 30 + r * 90} width={(w as number) / 2 - 48} height={56} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />))}
    </g>)}
    {/* # bunting */}
    <path d="M0 520 Q540 640 1080 520" stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({ length: 14 }, (_, k) => { const t = (k + 0.5) / 14, bx = t * 1080, by = 520 + Math.sin(t * Math.PI) * 120
      return <path key={k} d={`M${bx - 22} ${by - 4} L${bx + 22} ${by - 4} L${bx} ${by + 40} Z`} fill={[CORAL, SUN, BLUE, MINT, PINK][k % 5]} stroke={INK} strokeWidth={3} /> })}
    {/* # paving */}
    <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#EADCC4" />
    {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M${540 + (k - 8) * 70} 1000 L${540 + (k - 8) * 200} ${SH}`} stroke="#D8C8AC" strokeWidth={4} />)}
    {Array.from({ length: 10 }, (_, k) => <path key={`h${k}`} d={`M0 ${1040 + k * k * 10} H${SW}`} stroke="#D8C8AC" strokeWidth={4} />)}
    {/* # fountain */}
    <g transform="translate(540 1060)"><ellipse cx={0} cy={0} rx={200} ry={40} fill="#A8D8F0" stroke={INK} strokeWidth={6} /><rect x={-200} y={0} width={400} height={40} fill="#E8E0D0" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={-120} width={40} height={120} fill="#E8E0D0" stroke={INK} strokeWidth={5} /><path d="M0 -130 Q-60 -180 -110 -40 M0 -130 Q60 -180 110 -40" stroke="#7AC8F0" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
  </g>
)

// ---------------------------------------------------------------- density layers (2026-12-06 pass: fill every wall + floor)
// # a sleeping cat curled on a rug
export const Cat: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#F2A65A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={34} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M60 -6 Q100 10 70 30 Q40 40 -40 30" stroke={INK} strokeWidth={5} fill={c} />
    <circle cx={-56} cy={-14} r={26} fill={c} stroke={INK} strokeWidth={5} /><path d="M-76 -30 L-72 -54 L-60 -36 M-48 -36 L-38 -54 L-34 -30" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M-66 -14 q5 4 10 0 M-50 -14 q5 4 10 0" stroke={INK} strokeWidth={3} fill="none" />
    {[-20, 10, 40].map((k) => <path key={k} d={`M${k} -26 q6 10 0 20`} stroke="#D07A2A" strokeWidth={5} fill="none" />)}
  </g>
)
// # a wall clock
export const WallClock: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={46} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={Math.cos(k / 6 * Math.PI) * 34} cy={Math.sin(k / 6 * Math.PI) * 34} r={3} fill={INK} />)}<path d="M0 0 V-26 M0 0 L18 8" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>
)
// # a garland of fairy lights between two points
export const Fairy: React.FC<{ x0: number; x1: number; y: number; sag?: number; n?: number }> = ({ x0, x1, y, sag = 50, n = 12 }) => (
  <g><path d={`M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: n }, (_, k) => { const t = (k + 0.5) / n, bx = x0 + (x1 - x0) * t, by = y + Math.sin(t * Math.PI) * sag
      return <g key={k}><circle cx={bx} cy={by + 8} r={9} fill={[SUN, PINK, MINT, '#A8D8FF'][k % 4]} stroke={INK} strokeWidth={2} /><circle cx={bx} cy={by + 8} r={18} fill="#FFF6C8" opacity={0.25} /></g> })}</g>
)
// # a seated customer at a little back table (simple, soft) — life in the room
export const BackDiner: React.FC<{ x: number; y: number; s?: number; c?: string; skin?: string; hair?: string; flip?: boolean }> = ({ x, y, s = 1, c = TEAL, skin = '#E8B48E', hair = '#5A3420', flip }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
    <path d="M-40 0 Q-44 -90 0 -96 Q44 -90 40 0 Z" fill={c} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-124} r={30} fill={skin} stroke={INK} strokeWidth={4} /><path d="M-30 -134 Q0 -170 30 -134" fill={hair} stroke={INK} strokeWidth={3} />
    <circle cx={10} cy={-126} r={3} fill={INK} /><path d="M4 -112 q8 5 14 0" stroke={INK} strokeWidth={3} fill="none" />
    <path d="M30 -60 L70 -40" stroke={c} strokeWidth={16} strokeLinecap="round" />
  </g>
)
export const BackTable: React.FC<{ x: number; y: number; s?: number; a?: string; b?: string }> = ({ x, y, s = 1, a = CORAL, b = LILAC }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <BackDiner x={-90} y={0} c={a} /><BackDiner x={90} y={0} c={b} skin="#A06A44" hair="#1A1210" flip />
    <ellipse cx={0} cy={-14} rx={110} ry={20} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M0 6 V90 M-40 90 H40" stroke={INK} strokeWidth={7} />
    <rect x={-50} y={-44} width={28} height={30} rx={5} fill={SUN} stroke={INK} strokeWidth={3} /><rect x={24} y={-44} width={28} height={30} rx={5} fill={MINT} stroke={INK} strokeWidth={3} />
  </g>
)
// # a café chair (side view, bentwood)
export const CafeChair: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
    <path d="M-40 -110 Q-50 -220 -20 -240 M-40 -110 H50 M-34 -110 L-44 0 M40 -110 L50 0 M-30 -60 H40" stroke={WOOD2} strokeWidth={12} fill="none" strokeLinecap="round" />
    <ellipse cx={4} cy={-112} rx={54} ry={12} fill={WOOD} stroke={INK} strokeWidth={4} />
  </g>
)
// # a tall office swivel chair
export const DeskChair: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#3A3E4C' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-330} width={120} height={170} rx={30} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-170} width={140} height={34} rx={14} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M0 -136 V-50 M-70 -10 L0 -50 L70 -10 M0 -50 V-6" stroke={INK} strokeWidth={9} fill="none" />
    {[-70, 0, 70].map((wx) => <circle key={wx} cx={wx} cy={-4} r={9} fill={INK} />)}
  </g>
)
// # a backpack on the floor
export const Backpack: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-46 0 V-90 Q-46 -130 0 -130 Q46 -130 46 -90 V0 Z" fill={c} stroke={INK} strokeWidth={5} /><rect x={-30} y={-60} width={60} height={40} rx={8} fill="#FFFFFF" opacity={0.3} stroke={INK} strokeWidth={3} /><path d="M-20 -130 Q0 -160 20 -130" stroke={INK} strokeWidth={5} fill="none" /></g>
)
