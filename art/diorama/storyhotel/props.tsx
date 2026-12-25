// ============================================================
// HOTEL RESORT-FEE STORY SHORT — props drawn fresh for this video (2026-12-05).
// Art direction: a bright desert resort city. Peach-coral sunset skies with resort towers and palms, a gold + cream marble
// lobby with a chandelier, a turquoise pool deck, a mint/white booking app (generic, no brand), a warm morning taxi.
// Warm, saturated, sunny; dark only for one short "bad news" beat. Everything outlined (toy-diorama cartoon), depth layers,
// motivated light (sun, chandelier, lamps). Backgrounds are STILL; things move only on cue words.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'

export const SW = 1080, SH = 1920
export const INK = '#2A1A22'
export const CORAL = '#FF7A5C', PEACH = '#FFC79A', GOLD = '#F2B544', TURQ = '#22C8C0', MINT = '#7FE0C4', CREAM = '#FFF4E2', RED = '#E8443A', GREEN = '#2EB872', GREY = '#9A93A3'
export const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })

// ---------------------------------------------------------------- helpers
export const Grad: React.FC<{ id: string; top: string; bottom: string; mid?: string; x?: number; y?: number; w?: number; h?: number; horiz?: boolean }> = ({ id, top, bottom, mid, x = 0, y = 0, w = SW, h = SH, horiz }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2={horiz ? 1 : 0} y2={horiz ? 0 : 1}><stop offset="0%" stopColor={top} />{mid && <stop offset="55%" stopColor={mid} />}<stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-g)`} /></g>
)
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; c: string; o?: number }> = ({ id, x, y, r, c, o = 0.5 }) => (
  <g><defs><radialGradient id={`${id}-r`}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-r)`} /></g>
)
// # deterministic pseudo-random 0..1
export const rnd = (k: number, s = 1) => { const q = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return q - Math.floor(q) }

// ---------------------------------------------------------------- sky + city
// # sunset sky: coral → peach → butter, a low sun with glow, a few long flat clouds
export const SunsetSky: React.FC<{ id: string; h?: number; sunX?: number; sunY?: number; tone?: 'sunset' | 'day' | 'morning' | 'dusk' }> = ({ id, h = 1100, sunX = 760, sunY, tone = 'sunset' }) => {
  const T = { sunset: ['#FF8E6E', '#FFB48A', '#FFE2A8'], day: ['#5EC4F0', '#9ADCF6', '#E4F6FA'], morning: ['#9AD0F2', '#FFD9B8', '#FFF0D8'], dusk: ['#5A4A9A', '#C86A8A', '#FFB07A'] }[tone]
  const sy = sunY ?? h - 220
  return <g><Grad id={id} top={T[0]} mid={T[1]} bottom={T[2]} h={h} />
    <Glow id={`${id}-sg`} x={sunX} y={sy} r={420} c={tone === 'day' ? '#FFFFFF' : '#FFF2C0'} o={0.7} />
    <circle cx={sunX} cy={sy} r={tone === 'day' ? 70 : 110} fill={tone === 'day' ? '#FFF6D0' : '#FFE9A8'} />
    {[[180, 240, 1.2], [620, 150, 1], [940, 330, 0.9], [360, 420, 0.8]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.75}>
      <ellipse rx={190} ry={22} fill="#FFFFFF" opacity={0.55} /><ellipse cx={-60} cy={-14} rx={110} ry={20} fill="#FFFFFF" opacity={0.5} /></g>)}
  </g>
}
// # far desert mountains (two layers, hazy)
export const Mountains: React.FC<{ y: number; c1?: string; c2?: string }> = ({ y, c1 = '#E89A8A', c2 = '#D07A7A' }) => (
  <g><path d={`M0 ${y} L120 ${y - 150} L260 ${y - 60} L420 ${y - 210} L600 ${y - 80} L760 ${y - 190} L920 ${y - 70} L1080 ${y - 160} V${y + 40} H0 Z`} fill={c1} opacity={0.7} />
    <path d={`M0 ${y + 20} L180 ${y - 70} L330 ${y} L520 ${y - 110} L700 ${y + 10} L880 ${y - 90} L1080 ${y - 20} V${y + 60} H0 Z`} fill={c2} opacity={0.8} /></g>
)
// # palm tree (outlined), x = trunk base
export const Palm: React.FC<{ x: number; y: number; s?: number; lean?: number; c?: string }> = ({ x, y, s = 1, lean = 8, c = '#2E9A6A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-10 0 Q${lean * 2} -200 ${lean * 4} -380 L${lean * 4 + 16} -380 Q${lean * 2 + 18} -200 10 0 Z`} fill="#B07A4A" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d={`M${lean * 4 + 8} -380 l0 -40 l${-26 + k * 4} 18 Z`} fill="#8A5A34" opacity={0} />)}
    {Array.from({ length: 9 }, (_, k) => <path key={`r${k}`} d={`M${lean * 4 + 4} ${-372 + k * 40} q8 -6 16 0`} stroke="#8A5A34" strokeWidth={3} fill="none" />)}
    {[-150, -105, -60, -15, 30, 75, 120, 165].map((a, k) => <g key={k} transform={`translate(${lean * 4 + 8} -384) rotate(${a})`}>
      <path d="M0 0 Q70 -40 150 10 Q80 -10 0 8 Z" fill={k % 2 ? c : '#3EB07A'} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>)}
    <circle cx={lean * 4 + 2} cy={-376} r={12} fill="#7A4A24" stroke={INK} strokeWidth={3} /><circle cx={lean * 4 + 18} cy={-372} r={11} fill="#7A4A24" stroke={INK} strokeWidth={3} />
  </g>
)
// # a resort tower: body colour, lit window grid, crown + roof sign shape (no real names)
export const Tower: React.FC<{ x: number; y: number; w: number; h: number; c: string; c2?: string; win?: string; crown?: 'arch' | 'flat' | 'spire' | 'curve'; lit?: number; sign?: string; signC?: string }> = ({ x, y, w, h, c, c2, win = '#FFE7A8', crown = 'flat', lit = 0.7, sign, signC = CORAL }) => (
  <g>
    {crown === 'arch' && <path d={`M${x} ${y - h} Q${x + w / 2} ${y - h - w * 0.5} ${x + w} ${y - h} Z`} fill={c2 ?? c} stroke={INK} strokeWidth={4} />}
    {crown === 'spire' && <path d={`M${x + w * 0.3} ${y - h} L${x + w / 2} ${y - h - 140} L${x + w * 0.7} ${y - h} Z`} fill={c2 ?? c} stroke={INK} strokeWidth={4} />}
    {crown === 'curve' && <path d={`M${x} ${y - h} Q${x + w} ${y - h - 60} ${x + w} ${y - h + 40} Z`} fill={c2 ?? c} stroke={INK} strokeWidth={4} />}
    <rect x={x} y={y - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={x + w * 0.62} y={y - h} width={w * 0.38} height={h} fill={c2 ?? '#000000'} opacity={c2 ? 0.6 : 0.12} />
    {Array.from({ length: Math.floor((h - 40) / 38) }, (_, r) => Array.from({ length: Math.max(2, Math.floor((w - 20) / 30)) }, (_, k) => {
      const on = rnd(r * 31 + k * 7, x) < lit
      return <rect key={`${r}-${k}`} x={x + 12 + k * 30} y={y - h + 30 + r * 38} width={18} height={22} rx={2} fill={on ? win : '#000000'} opacity={on ? 0.85 : 0.18} />
    }))}
    {sign && <g transform={`translate(${x + w / 2} ${y - h + 6})`}><rect x={-w * 0.42} y={-56} width={w * 0.84} height={50} rx={10} fill={INK} /><text y={-18} textAnchor="middle" fill={signC} style={BB(Math.min(44, w * 0.16), 2)}>{sign}</text></g>}
  </g>
)
// # the desert resort skyline: a row of colourful towers + palms in front (still)
export const ResortSkyline: React.FC<{ y: number; lit?: number; signs?: boolean }> = ({ y, lit = 0.5, signs = true }) => (
  <g>
    <Tower x={-20} y={y} w={170} h={520} c="#F2D2A8" c2="#D8B08A" crown="arch" lit={lit} />
    <Tower x={170} y={y} w={140} h={700} c="#9AD8E0" c2="#6AB8C8" crown="spire" lit={lit} sign={signs ? 'RESORT' : undefined} signC={GOLD} />
    <Tower x={330} y={y} w={210} h={430} c="#FFB8A0" c2="#E8907A" crown="curve" lit={lit} />
    <Tower x={560} y={y} w={160} h={820} c="#F6E2B8" c2="#E0C08A" crown="arch" lit={lit} sign={signs ? 'PALACE' : undefined} signC={CORAL} />
    <Tower x={740} y={y} w={190} h={560} c="#C8A8E8" c2="#A888CC" crown="flat" lit={lit} />
    <Tower x={950} y={y} w={150} h={680} c="#A8E0B8" c2="#80C098" crown="spire" lit={lit} sign={signs ? 'OASIS' : undefined} signC={TURQ} />
  </g>
)

// ---------------------------------------------------------------- the phone + booking app
export type HotelCard = { name: string; price: number; fee?: boolean; star?: number; pic: 'pool' | 'tower' | 'palm' | 'gold'; hi?: number; total?: number }
// # one hotel card in the app list: photo, name, stars, big price "/night", optional small grey "+ fees" line
export const AppCard: React.FC<{ x: number; y: number; w: number; card: HotelCard; feeO?: number; hi?: number; tap?: number; strike?: number }> = ({ x, y, w, card, feeO = 1, hi = 0, tap = 0, strike = 0 }) => {
  const h = 230
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-8} y={-8} width={w + 16} height={h + 16} rx={34} fill={GOLD} opacity={hi} />
    <rect width={w} height={h} rx={28} fill="#FFFFFF" stroke="#E2DCE6" strokeWidth={4} />
    <g><defs><clipPath id={`ac-${x}-${y}`}><rect x={14} y={14} width={200} height={h - 28} rx={20} /></clipPath></defs>
      <g clipPath={`url(#ac-${x}-${y})`}>
        <rect x={14} y={14} width={200} height={h - 28} fill={card.pic === 'pool' ? '#9ADCF6' : card.pic === 'gold' ? '#FFD9A0' : '#FFC8A8'} />
        {card.pic === 'pool' && <g><rect x={14} y={130} width={200} height={90} fill={TURQ} /><path d="M20 160 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0" stroke="#FFFFFF" strokeWidth={4} fill="none" /><Palm x={180} y={150} s={0.3} /></g>}
        {card.pic === 'tower' && <g><Tower x={70} y={230} w={80} h={170} c="#F6E2B8" crown="arch" lit={0.6} /></g>}
        {card.pic === 'palm' && <g><rect x={14} y={150} width={200} height={70} fill="#F2D2A8" /><Palm x={110} y={190} s={0.36} /></g>}
        {card.pic === 'gold' && <g><Tower x={60} y={230} w={100} h={160} c="#F2B544" c2="#D89A2A" crown="spire" lit={0.5} /></g>}
      </g></g>
    <text x={236} y={62} fill={INK} style={IN(34, 800)}>{card.name}</text>
    <g>{Array.from({ length: card.star ?? 4 }, (_, k) => <path key={k} transform={`translate(${248 + k * 30} 92) scale(0.55)`} d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7 Z" fill={GOLD} />)}</g>
    <text x={w - 26} y={168} textAnchor="end" fill={INK} style={BB(92, 1)}>${card.price}</text>
    <text x={w - 26} y={202} textAnchor="end" fill={GREY} style={IN(22, 600)}>per night</text>
    {strike > 0 && <path d={`M${w - 200} 140 L${lerp(w - 200, w - 20, strike)} ${lerp(140, 128, strike)}`} stroke={RED} strokeWidth={9} strokeLinecap="round" />}
    {card.fee && <text x={236} y={202} fill="#B8B0C0" style={IN(22, 500)} opacity={feeO}>+ fees</text>}
    {tap > 0 && <circle cx={w / 2} cy={h / 2} r={lerp(20, 160, tap)} fill={TURQ} opacity={0.35 * (1 - tap)} />}
  </g>
}
// # the phone: body, notch, status bar; children are drawn into the 0..W, 0..H screen
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode; dark?: boolean }> = ({ x, y, s = 1, r = 0, children, dark }) => {
  const W = 560, H = 1060
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(${-W / 2} ${-H / 2})`}>
    <rect x={-26} y={-26} width={W + 52} height={H + 52} rx={86} fill="#2A2430" stroke={INK} strokeWidth={6} />
    <rect x={-14} y={-14} width={W + 28} height={H + 28} rx={76} fill="#4A4250" />
    <defs><clipPath id={`ph-${x}-${y}`}><rect width={W} height={H} rx={64} /></clipPath></defs>
    <g clipPath={`url(#ph-${x}-${y})`}><rect width={W} height={H} fill={dark ? '#1E1A24' : '#F6F2F8'} />{children}</g>
    <rect x={W / 2 - 80} y={14} width={160} height={36} rx={18} fill="#1A161E" />
    <text x={48} y={44} fill={dark ? '#FFFFFF' : INK} style={IN(24, 700)}>9:41</text>
    <rect x={W - 92} y={26} width={44} height={20} rx={5} fill="none" stroke={dark ? '#FFFFFF' : INK} strokeWidth={3} /><rect x={W - 88} y={30} width={30} height={12} rx={2} fill={dark ? '#FFFFFF' : INK} />
    <path d={`M18 ${H * 0.18} Q40 ${H * 0.1} 120 ${H * 0.06}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.18} fill="none" strokeLinecap="round" />
  </g>
}
// # the booking app screen (inside Phone): search header "VEGAS · 4 NIGHTS", sort chip, list of hotel cards
export const AppList: React.FC<{ cards: HotelCard[]; scroll?: number; feeO?: number; hi?: (number | undefined)[]; tap?: number[]; sorted?: number; strike?: number[] }> = ({ cards, scroll = 0, feeO = 1, hi = [], tap = [], sorted = 0, strike = [] }) => (
  <g>
    <rect width={560} height={210} fill={TURQ} />
    <text x={40} y={118} fill="#FFFFFF" style={BB(58, 2)}>VEGAS · 4 NIGHTS</text>
    <rect x={40} y={140} width={300} height={50} rx={25} fill="#FFFFFF" opacity={0.25} /><text x={64} y={175} fill="#FFFFFF" style={IN(24, 700)}>2 guests · 1 room</text>
    <g transform="translate(0 228)"><rect x={40} y={0} width={sorted ? 270 : 200} height={52} rx={26} fill={sorted ? INK : '#FFFFFF'} stroke={INK} strokeWidth={3} />
      <text x={66} y={35} fill={sorted ? '#FFFFFF' : INK} style={IN(24, 700)}>{sorted ? 'Price: low → high' : 'Sort'}</text></g>
    <g transform={`translate(0 ${310 - scroll})`}>{cards.map((cd, k) => <AppCard key={k} x={24} y={k * 254} w={512} card={cd} feeO={feeO} hi={hi[k] ?? 0} tap={tap[k] ?? 0} strike={strike[k] ?? 0} />)}</g>
  </g>
)
// # a thumb/hand holding the phone from below (skin from the hero)
export const Thumb: React.FC<{ x: number; y: number; s?: number; r?: number; skin?: [string, string]; sleeve?: string }> = ({ x, y, s = 1, r = 0, skin = ['#E8B48E', '#C8906A'], sleeve = '#2B8FE0' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 Q-70 -60 -40 -110 Q-20 -140 10 -120 Q30 -100 20 -60 L30 40 L-60 60 Z" fill={skin[0]} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-34 -104 Q-20 -126 4 -116" stroke={skin[1]} strokeWidth={5} fill="none" />
    <rect x={-90} y={30} width={150} height={260} rx={30} fill={sleeve} stroke={INK} strokeWidth={5} />
  </g>
)
// # chat bubble on a phone
export const Bubble: React.FC<{ x: number; y: number; text: string; mine?: boolean; o?: number; w?: number }> = ({ x, y, text, mine = true, o = 1, w = 380 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}><rect x={mine ? -w : 0} y={-50} width={w} height={96} rx={44} fill={mine ? TURQ : '#FFFFFF'} stroke={INK} strokeWidth={4} />
    <path d={mine ? 'M-10 30 L26 52 L-30 40 Z' : 'M10 30 L-26 52 L30 40 Z'} fill={mine ? TURQ : '#FFFFFF'} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <text x={mine ? -w / 2 : w / 2} y={12} textAnchor="middle" fill={mine ? '#FFFFFF' : INK} style={IN(36, 800)}>{text}</text></g>
)

// ---------------------------------------------------------------- rooms + places
// # your flat at evening: window with the city, wallpaper, lamp pool, plants, sofa, coffee table with snacks + laptop
export const Flat: React.FC<{ id: string; sofaY?: number }> = ({ id, sofaY = 1500 }) => (
  <g>
    <rect width={SW} height={sofaY + 60} fill="#F6C9A8" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={0} width={46} height={sofaY + 60} fill="#F0BC98" opacity={0.6} />)}
    <g transform="translate(540 300)"><rect x={-380} y={0} width={760} height={560} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <defs><clipPath id={`${id}-w`}><rect x={-366} y={14} width={732} height={532} /></clipPath></defs>
      <g clipPath={`url(#${id}-w)`}><g transform="translate(-540 -300)"><SunsetSky id={`${id}-s`} h={860} sunX={720} sunY={620} tone="dusk" /><Mountains y={700} c1="#A86A8A" c2="#8A5A7A" /><g transform="translate(540 850) scale(0.7) translate(-540 -870)"><ResortSkyline y={870} lit={0.8} signs /></g></g></g>
      <rect x={-6} y={0} width={12} height={560} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-380} y={274} width={760} height={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <path d="M-420 -20 Q-440 300 -400 600 L-330 600 Q-370 300 -350 -20 Z" fill="#2EA89A" stroke={INK} strokeWidth={5} /><path d="M420 -20 Q440 300 400 600 L330 600 Q370 300 350 -20 Z" fill="#2EA89A" stroke={INK} strokeWidth={5} />
      <rect x={-440} y={-40} width={880} height={26} rx={13} fill="#B07A4A" stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(110 1120)"><path d="M-30 0 L30 0 L50 -150 L-50 -150 Z" fill="#FFE6B0" stroke={INK} strokeWidth={5} /><rect x={-6} y={0} width={12} height={380} fill="#5A3A28" /><ellipse cx={0} cy={384} rx={60} ry={14} fill="#5A3A28" /></g>
    <Glow id={`${id}-lamp`} x={110} y={1060} r={340} c="#FFE2A0" o={0.55} />
    <g transform="translate(990 1500)"><path d="M-50 0 L50 0 L40 -110 L-40 -110 Z" fill="#E8735A" stroke={INK} strokeWidth={5} />{[-60, -20, 20, 60].map((a, k) => <path key={k} transform={`translate(0 -110) rotate(${a})`} d="M0 0 Q30 -120 0 -220 Q-30 -120 0 0 Z" fill={k % 2 ? '#3EB07A' : '#2E9A6A'} stroke={INK} strokeWidth={4} />)}</g>
    <Frames />
    <rect x={0} y={sofaY + 60} width={SW} height={SH - sofaY - 60} fill="#B8744A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={sofaY + 100 + k * 60} width={SW} height={4} fill="#9A5E3A" />)}
    <ellipse cx={540} cy={sofaY + 230} rx={480} ry={90} fill="#E8C878" stroke={INK} strokeWidth={4} opacity={0.9} />
    <ellipse cx={540} cy={sofaY + 230} rx={400} ry={66} fill="none" stroke="#C8A050" strokeWidth={6} strokeDasharray="20 14" />
  </g>
)
const Frames: React.FC = () => (
  <g>{[[170, 980, 120, 150, '#9ADCF6'], [900, 940, 110, 130, '#FFB8A0']].map(([x, y, w, h, c], k) => <g key={k}><rect x={(x as number) - (w as number) / 2} y={y as number} width={w as number} height={h as number} fill="#FFFFFF" stroke="#B07A4A" strokeWidth={10} />
    <rect x={(x as number) - (w as number) / 2 + 14} y={(y as number) + 14} width={(w as number) - 28} height={(h as number) - 28} fill={c as string} /><Palm x={x as number} y={(y as number) + (h as number) - 18} s={0.22} /></g>)}</g>
)
// # sofa (front view), seat top at y
export const Sofa: React.FC<{ x: number; y: number; w?: number; c?: [string, string] }> = ({ x, y, w = 700, c = ['#3E7AC8', '#2E5EA0'] }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-250} width={w} height={220} rx={50} fill={c[0]} stroke={INK} strokeWidth={6} />
    {[-1, 0, 1].map((k) => <rect key={k} x={k * (w / 3.2) - w / 7} y={-230} width={w / 3.5} height={170} rx={34} fill={c[0]} stroke={c[1]} strokeWidth={5} />)}
    <rect x={-w / 2 - 40} y={-120} width={90} height={230} rx={40} fill={c[1]} stroke={INK} strokeWidth={6} /><rect x={w / 2 - 50} y={-120} width={90} height={230} rx={40} fill={c[1]} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 20} y={-40} width={w - 40} height={110} rx={30} fill={c[0]} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 10} y={70} width={w - 20} height={50} rx={14} fill={c[1]} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 30} y={120} width={22} height={40} fill="#5A3A28" /><rect x={w / 2 - 52} y={120} width={22} height={40} fill="#5A3A28" />
    <rect x={-w / 2 + 60} y={-210} width={110} height={100} rx={24} fill="#FFD25A" stroke={INK} strokeWidth={5} transform="rotate(-10)" />
  </g>
)
// # coffee table with laptop (map of the city), popcorn bowl, two mugs, a guide book
export const CoffeeTable: React.FC<{ x: number; y: number; screen?: boolean }> = ({ x, y, screen = true }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={110} rx={330} ry={26} fill="#000000" opacity={0.15} />
    <rect x={-300} y={0} width={600} height={34} rx={12} fill="#C8884A" stroke={INK} strokeWidth={5} /><rect x={-270} y={34} width={24} height={80} fill="#9A6234" stroke={INK} strokeWidth={4} /><rect x={246} y={34} width={24} height={80} fill="#9A6234" stroke={INK} strokeWidth={4} />
    {screen && <g transform="translate(-90 0)"><path d="M-110 0 L110 0 L130 -10 L-130 -10 Z" fill="#B8B8C8" stroke={INK} strokeWidth={4} /><rect x={-104} y={-150} width={208} height={140} rx={10} fill="#3A3448" stroke={INK} strokeWidth={4} />
      <rect x={-94} y={-140} width={188} height={120} fill="#9ADCF6" /><rect x={-94} y={-140} width={188} height={30} fill={TURQ} /><rect x={-84} y={-100} width={80} height={60} rx={6} fill="#FFFFFF" /><rect x={4} y={-100} width={80} height={60} rx={6} fill="#FFFFFF" /></g>}
    <g transform="translate(140 -10)"><path d="M-60 0 L60 0 L50 -40 L-50 -40 Z" fill="#E8443A" stroke={INK} strokeWidth={4} />{Array.from({ length: 9 }, (_, k) => <circle key={k} cx={-44 + k * 11} cy={-46 - (k % 3) * 8} r={12} fill="#FFF4D8" stroke={INK} strokeWidth={2} />)}</g>
    <g transform="translate(240 -10)"><rect x={-22} y={-50} width={44} height={50} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M22 -38 q20 4 0 24" stroke={INK} strokeWidth={4} fill="none" /></g>
    <g transform="translate(-250 -6) rotate(-8)"><rect x={-50} y={-14} width={100} height={18} fill="#FFD25A" stroke={INK} strokeWidth={3} /><rect x={-50} y={-30} width={100} height={18} fill="#22C8C0" stroke={INK} strokeWidth={3} /></g>
  </g>
)
// # the hotel lobby: marble floor, gold columns, chandelier, front desk with bell + key rack, palms in pots, luggage cart, light pools
export const Lobby: React.FC<{ id: string; desk?: boolean; deskY?: number; morning?: boolean }> = ({ id, desk = true, deskY = 1420, morning = false }) => (
  <g>
    <Grad id={`${id}-w`} top={morning ? '#FFF2DC' : '#FFE6C0'} bottom={morning ? '#F6D8B0' : '#F2C890'} h={deskY + 80} />
    {/* # back wall panels + gold trim + arched windows with the desert outside */}
    {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${135 + k * 270} 300)`}>
      <path d="M-90 600 V60 Q-90 -40 0 -40 Q90 -40 90 60 V600 Z" fill="#FFFFFF" stroke="#C8963A" strokeWidth={10} />
      <defs><clipPath id={`${id}-a${k}`}><path d="M-80 590 V60 Q-80 -30 0 -30 Q80 -30 80 60 V590 Z" /></clipPath></defs>
      <g clipPath={`url(#${id}-a${k})`}><rect x={-90} y={-40} width={180} height={640} fill={morning ? '#BFE4F6' : '#FFC8A0'} /><circle cx={40} cy={300} r={46} fill="#FFF0C0" opacity={0.9} />
        <path d="M-90 470 L-30 400 L20 450 L90 380 V600 H-90 Z" fill="#E8A88A" /><Palm x={-30} y={600} s={0.42} /></g>
      <path d="M0 -40 V590 M-80 300 H80" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} /></g>)}
    {[0, 1, 2, 3, 4].map((k) => <g key={`c${k}`}><rect x={k * 270 - 30} y={180} width={60} height={deskY - 100} fill="#F2C060" stroke={INK} strokeWidth={5} /><rect x={k * 270 - 44} y={160} width={88} height={40} rx={6} fill="#E0A840" stroke={INK} strokeWidth={4} />
      <rect x={k * 270 - 14} y={200} width={10} height={deskY - 140} fill="#FFE8A8" opacity={0.7} /></g>)}
    <rect x={0} y={140} width={SW} height={40} fill="#E0A840" stroke={INK} strokeWidth={4} />
    {/* # chandelier */}
    <g transform="translate(540 230)"><path d="M0 -230 V0" stroke="#C8963A" strokeWidth={6} />
      <ellipse cx={0} cy={20} rx={190} ry={40} fill="#F2C060" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 11 }, (_, k) => <g key={k} transform={`translate(${-170 + k * 34} ${40 + (k % 2) * 18})`}><path d="M0 0 L-10 40 L0 60 L10 40 Z" fill="#FFFFFF" stroke="#C8963A" strokeWidth={3} /><circle cx={0} cy={62} r={6} fill="#FFF8D8" /></g>)}
      {[-130, -60, 0, 60, 130].map((dx, k) => <g key={`b${k}`}><rect x={dx - 8} y={-24} width={16} height={34} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><ellipse cx={dx} cy={-34} rx={8} ry={14} fill="#FFD25A" /></g>)}</g>
    <Glow id={`${id}-ch`} x={540} y={300} r={520} c="#FFF2C0" o={0.55} />
    {/* # marble floor: big tiles in perspective + veins + reflections */}
    <rect x={0} y={deskY + 80} width={SW} height={SH - deskY - 80} fill="#FFF6EA" />
    {Array.from({ length: 7 }, (_, r) => { const y0 = deskY + 80 + r * r * 14 + r * 40
      return <rect key={r} x={0} y={y0} width={SW} height={3} fill="#E8D2B0" /> })}
    {Array.from({ length: 13 }, (_, k) => <path key={k} d={`M${540 + (k - 6) * 60} ${deskY + 80} L${540 + (k - 6) * 220} ${SH}`} stroke="#E8D2B0" strokeWidth={3} />)}
    {Array.from({ length: 10 }, (_, k) => <path key={`v${k}`} d={`M${rnd(k, 3) * 1080} ${deskY + 140 + rnd(k, 5) * 380} q40 -20 80 10 t90 -14`} stroke="#E0C8A8" strokeWidth={3} fill="none" opacity={0.8} />)}
    <ellipse cx={540} cy={deskY + 330} rx={300} ry={70} fill="#FFF2C0" opacity={0.5} />
    {desk && <FrontDesk x={540} y={deskY} />}
    <PotPalm x={60} y={deskY + 200} /><PotPalm x={1020} y={deskY + 200} />
  </g>
)
export const PotPalm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Palm x={0} y={-90} s={0.55} lean={4} /><path d="M-60 -100 L60 -100 L44 0 L-44 0 Z" fill="#E0A840" stroke={INK} strokeWidth={5} /><rect x={-66} y={-112} width={132} height={22} rx={8} fill="#F2C060" stroke={INK} strokeWidth={4} /></g>
)
// # the front desk: wood + gold top, a bell, a small sign, key rack behind
export const FrontDesk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 760 }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`translate(${Math.min(w / 2 - 150, 330)} -520)`}><rect x={-130} y={-20} width={260} height={270} rx={12} fill="#9A5A34" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${-80 + (k % 3) * 80} ${0 + Math.floor(k / 3) * 80})`}><rect x={-30} y={0} width={60} height={60} rx={6} fill="#7A4424" stroke={INK} strokeWidth={3} /><path d="M0 14 v24" stroke={GOLD} strokeWidth={5} /><circle cx={0} cy={12} r={7} fill="none" stroke={GOLD} strokeWidth={4} /><rect x={-8} y={40} width={16} height={12} rx={2} fill={k % 3 ? CORAL : TURQ} /></g>)}</g>
    <rect x={-w / 2} y={-110} width={w} height={300} rx={14} fill="#B8703E" stroke={INK} strokeWidth={6} />
    {[-2, -1, 0, 1, 2].map((k) => <rect key={k} x={k * (w / 5) - w / 12} y={-80} width={w / 6} height={240} rx={10} fill="#A8622E" stroke="#8A4E22" strokeWidth={4} />)}
    <rect x={-w / 2 - 20} y={-140} width={w + 40} height={40} rx={10} fill="#F2C060" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 - 20} y={-140} width={w + 40} height={10} rx={5} fill="#FFF2B8" opacity={0.8} />
    <g transform={`translate(${w / 2 - 110} -140)`}><ellipse cx={0} cy={0} rx={44} ry={10} fill="#C8963A" stroke={INK} strokeWidth={3} /><path d="M-36 0 Q-36 -50 0 -50 Q36 -50 36 0 Z" fill="#F2C060" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-56} r={8} fill="#F2C060" stroke={INK} strokeWidth={3} /></g>
    <g transform={`translate(${-w / 2 + 130} -140)`}><rect x={-70} y={-70} width={140} height={70} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} /><text y={-24} textAnchor="middle" fill="#9A5A34" style={BB(36, 2)}>RECEPTION</text></g>
  </g>
)
// # turquoise pool deck: water with ripples + light lines, loungers, umbrellas, towels, palms, a slide, the resort behind
export const PoolDeck: React.FC<{ id: string; deckY?: number; empty?: boolean }> = ({ id, deckY = 1100 }) => (
  <g>
    <SunsetSky id={`${id}-s`} h={deckY} sunX={880} sunY={300} tone="day" />
    <Mountains y={deckY - 330} c1="#E8B8A0" c2="#D8A08A" />
    <g transform="translate(0 0)"><Tower x={140} y={deckY} w={320} h={620} c="#FFE2C0" c2="#F2C8A0" crown="arch" lit={0.25} win="#9ADCF6" /><Tower x={500} y={deckY} w={420} h={540} c="#FFD2B8" c2="#F0B098" crown="curve" lit={0.25} win="#9ADCF6" /></g>
    <rect x={0} y={deckY} width={SW} height={SH - deckY} fill="#F6DDB8" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={0} y={deckY + 30 + k * k * 9} width={SW} height={3} fill="#E8C898" />)}
    <path d={`M120 ${deckY + 160} H960 L1040 ${deckY + 640} H40 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d={`M150 ${deckY + 180} H930 L1004 ${deckY + 620} H76 Z`} fill={TURQ} />
    <path d={`M150 ${deckY + 180} H930 L950 ${deckY + 300} H130 Z`} fill="#5EE0D8" opacity={0.7} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${160 + rnd(k, 9) * 600} ${deckY + 260 + k * 52} q30 -12 60 0 t60 0 t60 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />)}
    {[0, 1, 2].map((k) => <path key={`p${k}`} d={`M${300 + k * 220} ${deckY + 200} L${280 + k * 250} ${deckY + 610}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.25} />)}
    <g transform={`translate(880 ${deckY + 160})`}><path d="M0 0 V-90 M40 0 V-90 M0 -70 H40 M0 -40 H40" stroke="#D8D8E0" strokeWidth={8} /></g>
    {[[90, deckY + 760, CORAL], [330, deckY + 790, GOLD], [600, deckY + 790, CORAL], [860, deckY + 760, GOLD]].map(([x, y, c], k) => <Lounger key={k} x={x as number} y={y as number} c={c as string} />)}
    <Umbrella x={210} y={deckY + 720} c={CORAL} /><Umbrella x={730} y={deckY + 720} c={GOLD} />
    <Palm x={40} y={deckY + 200} s={1.1} /><Palm x={1040} y={deckY + 220} s={1.0} lean={-6} />
    <Glow id={`${id}-sun`} x={880} y={300} r={600} c="#FFFFFF" o={0.25} />
  </g>
)
export const Lounger: React.FC<{ x: number; y: number; c?: string; s?: number }> = ({ x, y, c = CORAL, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={30} rx={120} ry={16} fill="#000000" opacity={0.12} />
    <path d="M-110 0 H60 L110 -70" stroke="#FFFFFF" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M-110 0 H60 L110 -70" stroke={c} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M-100 0 V30 M50 0 V30" stroke="#9A9AA8" strokeWidth={8} />
    <rect x={-60} y={-20} width={70} height={18} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>
)
export const Umbrella: React.FC<{ x: number; y: number; c?: string; s?: number }> = ({ x, y, c = CORAL, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-300" stroke="#9A9AA8" strokeWidth={10} />
    <path d="M-200 -280 Q0 -400 200 -280 Z" fill={c} stroke={INK} strokeWidth={5} />
    {[-120, -40, 40, 120].map((dx, k) => <path key={k} d={`M0 -360 Q${dx * 0.7} -330 ${dx * 1.4} -284`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={k % 2 ? 0 : 0.8} />)}
    {Array.from({ length: 8 }, (_, k) => <path key={`f${k}`} d={`M${-200 + k * 50} -280 q25 22 50 0`} fill={c} stroke={INK} strokeWidth={3} />)}</g>
)
// # hotel gym: rubber floor, mirror wall, treadmills, dumbbell rack, a towel; empty
export const Gym: React.FC<{ id: string; floorY?: number }> = ({ id, floorY = 1400 }) => (
  <g>
    <Grad id={`${id}-w`} top="#D8F4EE" bottom="#B8E4DC" h={floorY} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={0} width={46} height={floorY} fill="#C8ECE4" opacity={0.5} />)}
    {/* # long window band onto the sunny pool deck (3 panes) */}
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${60 + k * 330} 150)`}><rect width={300} height={330} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <defs><clipPath id={`${id}-gw${k}`}><rect x={12} y={12} width={276} height={306} /></clipPath></defs>
      <g clipPath={`url(#${id}-gw${k})`}><rect width={300} height={330} fill="#9ADCF6" /><circle cx={240 - k * 60} cy={70} r={36} fill="#FFF0B0" /><rect y={200} width={300} height={130} fill="#F2D2A8" /><rect x={20} y={232} width={260} height={70} rx={12} fill={TURQ} />
        <path d="M30 262 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#FFFFFF" strokeWidth={4} fill="none" /><Palm x={k === 1 ? 60 : 230} y={220} s={0.42} /><path d={`M${100 + k * 30} 200 l40 -50 l40 50`} fill={k % 2 ? CORAL : GOLD} stroke={INK} strokeWidth={3} /></g>
      <path d="M150 12 V318" stroke="#FFFFFF" strokeWidth={8} /></g>)}
    {/* # FITNESS letters + a clock */}
    <text x={540} y={560} textAnchor="middle" fill="#2E9A8A" style={BB(76, 18)}>FITNESS</text>
    <g transform="translate(960 560)"><circle r={44} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M0 0 V-28 M0 0 L20 10" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>
    {/* # mirror panels (narrow) with light streaks */}
    {[0, 1, 2, 3].map((k) => <g key={`m${k}`}><rect x={60 + k * 250} y={620} width={210} height={floorY - 640} rx={8} fill="#EAF8FA" stroke={INK} strokeWidth={5} />
      <path d={`M${80 + k * 250} ${640} l90 ${floorY - 680}`} stroke="#FFFFFF" strokeWidth={22} opacity={0.6} /><path d={`M${150 + k * 250} ${640} l60 ${(floorY - 680) * 0.6}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.5} /></g>)}
    {/* # wall TV with a running graph, towel shelf, water cooler */}
    <g transform="translate(540 700)"><rect x={-150} y={0} width={300} height={170} rx={12} fill="#2A2E36" stroke={INK} strokeWidth={5} /><rect x={-136} y={14} width={272} height={142} rx={6} fill="#1E5A6A" />
      <path d="M-120 130 L-70 90 L-20 110 L40 50 L110 70" stroke="#5EF0D8" strokeWidth={6} fill="none" /><text x={-120} y={50} fill="#FFFFFF" style={IN(24, 800)}>KCAL 0</text></g>
    <g transform="translate(150 1000)"><rect x={-110} y={0} width={220} height={18} rx={6} fill="#C8925A" stroke={INK} strokeWidth={4} /><rect x={-110} y={110} width={220} height={18} rx={6} fill="#C8925A" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((k) => <g key={k}><rect x={-96 + k * 66} y={-50} width={58} height={50} rx={10} fill={[TURQ, "#FFFFFF", CORAL][k]} stroke={INK} strokeWidth={3} /><rect x={-96 + k * 66} y={60} width={58} height={50} rx={10} fill={["#FFFFFF", CORAL, TURQ][k]} stroke={INK} strokeWidth={3} /></g>)}</g>
    <g transform={`translate(940 ${floorY})`}><rect x={-50} y={-190} width={100} height={190} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-38 -190 Q-40 -300 0 -300 Q40 -300 38 -190 Z" fill="#9ADCF6" stroke={INK} strokeWidth={5} /><rect x={-20} y={-140} width={40} height={14} rx={4} fill={RED} /></g>
    <rect x={0} y={floorY} width={SW} height={SH - floorY} fill="#3A4652" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={floorY} width={4} height={SH - floorY} fill="#2E3842" />)}
    <ellipse cx={540} cy={floorY + 260} rx={460} ry={60} fill="#FFFFFF" opacity={0.06} />
    {[160, 540, 920].map((x, k) => <Treadmill key={k} x={x} y={floorY + 120} />)}
    {/* # gym balls + kettlebells + a plant */}
    <circle cx={90} cy={floorY + 250} r={70} fill={CORAL} stroke={INK} strokeWidth={5} /><path d="M40 1610 q50 -30 100 0" transform={`translate(0 ${floorY + 250 - 1610})`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />
    <circle cx={1000} cy={floorY + 260} r={60} fill={TURQ} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((k) => <g key={`kb${k}`} transform={`translate(${840 + k * 60} ${floorY + 380})`}><path d="M-14 -40 Q0 -64 14 -40" stroke={INK} strokeWidth={8} fill="none" /><circle r={30 - k * 4} fill="#2A2E36" stroke={INK} strokeWidth={4} /></g>)}
    <g transform={`translate(540 ${floorY + 420})`}><rect x={-360} y={-20} width={720} height={24} rx={8} fill="#5A6672" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${-310 + k * 88} -40)`}><rect x={-30} y={-6} width={60} height={12} fill="#9AA4AE" /><rect x={-38} y={-18} width={16} height={36} rx={5} fill={k % 2 ? CORAL : "#2A2E36"} stroke={INK} strokeWidth={3} /><rect x={22} y={-18} width={16} height={36} rx={5} fill={k % 2 ? CORAL : "#2A2E36"} stroke={INK} strokeWidth={3} /></g>)}
      <rect x={-340} y={4} width={16} height={120} fill="#5A6672" /><rect x={324} y={4} width={16} height={120} fill="#5A6672" /></g>
    <Glow id={`${id}-l`} x={540} y={300} r={600} c="#FFFFFF" o={0.3} />
  </g>
)
export const Treadmill: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={20} rx={150} ry={20} fill="#000000" opacity={0.2} />
    <path d="M-140 0 H120 L140 -30 H-120 Z" fill="#2A2E36" stroke={INK} strokeWidth={4} /><path d="M-130 -10 H120" stroke="#5A6672" strokeWidth={8} />
    <path d="M90 -30 L120 -300" stroke="#5A6672" strokeWidth={14} strokeLinecap="round" /><path d="M-60 -30 L-20 -260" stroke="#5A6672" strokeWidth={10} opacity={0} />
    <rect x={50} y={-360} width={150} height={90} rx={14} fill="#2A2E36" stroke={INK} strokeWidth={4} /><rect x={66} y={-346} width={118} height={50} rx={6} fill="#5ED8C8" opacity={0.8} />
    <path d="M40 -270 H-40" stroke="#9AA4AE" strokeWidth={10} strokeLinecap="round" /></g>
)
// # big wifi symbol sign on a little stand
export const WifiSign: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = TURQ }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-160} width={240} height={200} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {[90, 60, 30].map((r, k) => <path key={k} d={`M${-r} ${-30 - r * 0.2} Q0 ${-30 - r * 1.3} ${r} ${-30 - r * 0.2}`} stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />)}
    <circle cx={0} cy={-10} r={14} fill={c} /><text y={28} textAnchor="middle" fill={INK} style={BB(34, 2)}>FREE WIFI</text></g>
)

// ---------------------------------------------------------------- money + documents
// # a paper hotel bill (receipt). rows: [label, amount, highlight?]. reveal 0..1 per row. fee row gets a coral marker band
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; rows: [string, string, boolean?][]; reveal?: number[]; mark?: number; total?: string; totalO?: number }> = ({ x, y, s = 1, r = 0, rows, reveal = [], mark = 0, total, totalO = 0 }) => {
  const W = 520, H = 160 + rows.length * 86 + (total ? 120 : 0)
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(${-W / 2} 0)`}>
    <path d={`M0 0 H${W} V${H} ${Array.from({ length: 13 }, (_, k) => `L${W - (k + 0.5) * (W / 13)} ${H + 18} L${W - (k + 1) * (W / 13)} ${H}`).join(' ')} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={0} y={0} width={W} height={110} fill={GOLD} stroke={INK} strokeWidth={5} />
    <text x={W / 2} y={74} textAnchor="middle" fill={INK} style={BB(64, 4)}>YOUR BILL</text>
    {rows.map(([l, a, hi], k) => { const o = reveal[k] ?? 1, yy = 150 + k * 86
      return <g key={k} opacity={o}>
        {hi && <rect x={14} y={yy - 50} width={lerp(0, W - 28, clamp01(mark))} height={72} rx={12} fill={CORAL} opacity={0.35} />}
        <text x={34} y={yy} fill={hi ? RED : INK} style={IN(hi ? 38 : 34, hi ? 900 : 700)}>{l}</text>
        <text x={W - 34} y={yy} textAnchor="end" fill={hi ? RED : INK} style={IN(hi ? 38 : 34, 900)}>{a}</text>
        <path d={`M34 ${yy + 26} H${W - 34}`} stroke="#E8E0EA" strokeWidth={3} strokeDasharray="10 8" /></g> })}
    {total && <g opacity={totalO}><rect x={14} y={H - 120} width={W - 28} height={96} rx={14} fill={INK} /><text x={40} y={H - 56} fill="#FFFFFF" style={BB(52, 2)}>EXTRA</text><text x={W - 40} y={H - 52} textAnchor="end" fill={GOLD} style={BB(76, 1)}>{total}</text></g>}
  </g>
}
// # a price tag on a string (outlined), text big
export const PriceTag: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; sub?: string; c?: string; ink?: string; o?: number }> = ({ x, y, s = 1, r = 0, text, sub, c = '#FFFFFF', ink = INK, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-150 -90 H110 L170 0 L110 90 H-150 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={112} cy={0} r={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={-26} y={sub ? 24 : 38} textAnchor="middle" fill={ink} style={BB(sub ? 104 : 120, 1)}>{text}</text>
    {sub && <text x={-26} y={68} textAnchor="middle" fill={ink} style={IN(26, 800)}>{sub}</text>}
  </g>
)
// # stack of bank notes (outlined), h notes high
export const CashStack: React.FC<{ x: number; y: number; n?: number; s?: number; c?: string }> = ({ x, y, n = 6, s = 1, c = '#8ED08A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 6 - 3} ${-k * 16})`}>
    <rect x={-80} y={-14} width={160} height={28} rx={5} fill={c} stroke={INK} strokeWidth={3} /><rect x={-20} y={-14} width={40} height={28} fill="#FFFFFF" opacity={0.4} /><circle r={8} fill="#5AA858" /></g>)}</g>
)
// # flying banknote
export const Note: React.FC<{ x: number; y: number; r?: number; s?: number; o?: number }> = ({ x, y, r = 0, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-70} y={-34} width={140} height={68} rx={8} fill="#8ED08A" stroke={INK} strokeWidth={4} /><circle r={20} fill="#FFFFFF" opacity={0.5} stroke="#5AA858" strokeWidth={3} /><text y={12} textAnchor="middle" fill="#3A8A3A" style={BB(36)}>$</text></g>
)
// # a big magnifying glass (lens drawn as a ring; children inside lens are drawn by caller)
export const Magnifier: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 170, rot = 35 }) => (
  <g><circle cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.12} /><circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={22} /><circle cx={x} cy={y} r={r} fill="none" stroke={GOLD} strokeWidth={12} />
    <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-26} y={r + 6} width={52} height={220} rx={22} fill="#8A4E2A" stroke={INK} strokeWidth={6} /></g>
    <path d={`M${x - r * 0.6} ${y - r * 0.4} Q${x - r * 0.4} ${y - r * 0.75} ${x} ${y - r * 0.78}`} stroke="#FFFFFF" strokeWidth={12} fill="none" opacity={0.7} strokeLinecap="round" /></g>
)

// ---------------------------------------------------------------- vehicles + streets
// # taxi (side view, generic, no logo): yellow body, roof light, windows; dir -1 faces left
export const Cab: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; c?: string }> = ({ x, y, s = 1, dir = 1, c = '#FFC83A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <ellipse cx={0} cy={6} rx={250} ry={22} fill="#000000" opacity={0.18} />
    <path d="M-240 -40 Q-240 -90 -190 -96 L-110 -100 L-60 -170 H90 L150 -100 L220 -92 Q250 -86 250 -40 V-20 H-240 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-50 -160 H20 V-104 H-96 Z" fill="#BFE4F6" stroke={INK} strokeWidth={4} /><path d="M36 -160 H84 L134 -104 H36 Z" fill="#BFE4F6" stroke={INK} strokeWidth={4} />
    <rect x={-30} y={-200} width={80} height={30} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text x={10} y={-177} textAnchor="middle" fill={INK} style={BB(24, 2)}>TAXI</text>
    <path d="M-240 -56 H250" stroke={INK} strokeWidth={3} strokeDasharray="14 10" opacity={0.5} />
    {[-150, 150].map((wx) => <g key={wx} transform={`translate(${wx} -16)`}><circle r={50} fill="#2A2430" stroke={INK} strokeWidth={5} /><circle r={22} fill="#C8C8D0" /></g>)}
    <rect x={226} y={-70} width={22} height={16} rx={4} fill="#FFF4C0" /><rect x={-244} y={-70} width={16} height={16} rx={4} fill={RED} />
  </g>
)
// # a glitzy evening street of the resort city: towers, neon signs (generic words), palms, road with light trails
export const NightCity: React.FC<{ id: string; roadY?: number }> = ({ id, roadY = 1380 }) => (
  <g>
    <SunsetSky id={`${id}-s`} h={roadY} sunX={540} sunY={roadY - 120} tone="dusk" />
    <ResortSkyline y={roadY - 60} lit={0.85} />
    {[[120, 760, 'SHOW', CORAL], [480, 640, 'LIGHTS', GOLD], [860, 720, 'FUN', TURQ]].map(([x, y, t, c], k) => <g key={k} transform={`translate(${x} ${y})`}>
      <Glow id={`${id}-n${k}`} x={0} y={0} r={200} c={c as string} o={0.45} /><rect x={-120} y={-60} width={240} height={110} rx={20} fill={INK} stroke={c as string} strokeWidth={8} />
      <text y={26} textAnchor="middle" fill={c as string} style={BB(80, 4)}>{t as string}</text></g>)}
    <rect x={0} y={roadY - 60} width={SW} height={80} fill="#E8B88A" stroke={INK} strokeWidth={4} />
    <rect x={0} y={roadY + 20} width={SW} height={SH - roadY - 20} fill="#4A3E56" />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 240 + 40} y={roadY + 300} width={130} height={16} rx={8} fill="#FFE6A8" opacity={0.8} />)}
    {[0, 1, 2].map((k) => <path key={`t${k}`} d={`M0 ${roadY + 140 + k * 40} H${SW}`} stroke={k === 1 ? CORAL : GOLD} strokeWidth={6} opacity={0.5} />)}
    <Palm x={60} y={roadY + 10} s={1.05} /><Palm x={1020} y={roadY + 10} s={1.0} lean={-6} />
  </g>
)
// # car back seat (inside view toward the side window): window shows the passing city, door panel, seat
export const BackSeat: React.FC<{ id: string; children?: React.ReactNode; scroll?: number }> = ({ id, children, scroll = 0 }) => (
  <g>
    <rect width={SW} height={SH} fill="#3A3040" />
    <g transform="translate(540 640)"><path d="M-470 -380 H420 Q470 -380 480 -330 L500 280 H-490 L-480 -340 Q-478 -380 -470 -380 Z" fill="#FFFFFF" stroke={INK} strokeWidth={10} />
      <defs><clipPath id={`${id}-w`}><path d="M-450 -360 H410 Q450 -360 460 -320 L478 260 H-470 L-462 -330 Z" /></clipPath></defs>
      <g clipPath={`url(#${id}-w)`}><g transform="translate(-540 -640)"><SunsetSky id={`${id}-s`} h={1000} sunX={300} sunY={420} tone="morning" />
        <g transform={`translate(${-scroll} 0)`}><Mountains y={640} c1="#F2C0A8" c2="#E8A890" /><ResortSkyline y={880} lit={0.1} signs /><g transform="translate(1100 0)"><ResortSkyline y={880} lit={0.1} signs={false} /></g>
          {Array.from({ length: 8 }, (_, k) => <Palm key={k} x={80 + k * 280} y={1000} s={0.7} />)}</g>
        <rect x={0} y={960} width={2200} height={100} fill="#8A7E94" /></g></g>
      <path d="M-440 -340 L-200 280" stroke="#FFFFFF" strokeWidth={50} opacity={0.12} /></g>
    <rect x={0} y={960} width={SW} height={380} fill="#5A4A60" stroke={INK} strokeWidth={6} />
    <rect x={60} y={1040} width={360} height={60} rx={20} fill="#4A3C50" stroke={INK} strokeWidth={4} /><rect x={680} y={1060} width={260} height={30} rx={15} fill="#2A2230" />
    <path d="M0 1340 Q540 1250 1080 1340 V1920 H0 Z" fill="#6A5470" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 200 - 40} 1400 Q${k * 200 + 60} 1370 ${k * 200 + 160} 1400 V1920`} stroke="#5A4660" strokeWidth={6} fill="none" />)}
    {children}
  </g>
)
// # a calculator display card on a phone (big numbers): lines of [text, colour]
export const CalcScreen: React.FC<{ lines: [string, string, number][] }> = ({ lines }) => (
  <g><rect width={560} height={1060} fill="#1E1A24" />
    {lines.map(([t, c, o], k) => <text key={k} x={510} y={300 + k * 150} textAnchor="end" fill={c} opacity={o} style={BB(k === lines.length - 1 ? 150 : 110, 2)}>{t}</text>)}
    {Array.from({ length: 12 }, (_, k) => <g key={`b${k}`} transform={`translate(${70 + (k % 4) * 140} ${820 + Math.floor(k / 4) * 90})`}><circle r={36} fill={k % 4 === 3 ? '#FF9A2E' : '#3A3444'} /></g>)}
  </g>
)
// # government building (rule-maker): columns, steps, dome, flag; generic (no seal)
export const Capitol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-160 -560 Q0 -760 160 -560 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-170} y={-570} width={340} height={30} fill="#F2EEF4" stroke={INK} strokeWidth={5} />
    <path d="M0 -740 V-840" stroke={INK} strokeWidth={6} /><path d="M0 -840 H90 V-790 H0 Z" fill={CORAL} stroke={INK} strokeWidth={4} />
    <path d="M-420 -420 L0 -540 L420 -420 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-400} y={-420} width={800} height={40} fill="#F2EEF4" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-370 + k * 104} y={-380} width={44} height={300} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d={`M${-360 + k * 104} -370 V-90 M${-338 + k * 104} -370 V-90`} stroke="#E0DCE6" strokeWidth={3} /></g>)}
    <rect x={-430} y={-80} width={860} height={30} fill="#F2EEF4" stroke={INK} strokeWidth={5} /><rect x={-470} y={-50} width={940} height={30} fill="#E8E2EE" stroke={INK} strokeWidth={5} /><rect x={-510} y={-20} width={1020} height={30} fill="#DED6E6" stroke={INK} strokeWidth={5} />
  </g>
)
// # a judge's gavel (head + handle), rot in degrees about the handle end
export const Gavel: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-14} y={-20} width={28} height={260} rx={12} fill="#9A5A34" stroke={INK} strokeWidth={5} />
    <rect x={-90} y={-80} width={180} height={70} rx={20} fill="#B8703E" stroke={INK} strokeWidth={6} /><rect x={-100} y={-86} width={30} height={82} rx={10} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={70} y={-86} width={30} height={82} rx={10} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
)
