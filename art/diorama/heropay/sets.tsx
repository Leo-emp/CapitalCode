// ============================================================
// HERO EXPLAINS "Never Broke Before Payday": the sets and props for steps 1-3, the "most important part" row and the
// ending. Same palette family as props.tsx (warm honey / apricot / rose, wood, one cool accent per set).
// Every set is layered (far wall detail / mid furniture / near props) so no shot is an empty backdrop (rule r136).
// Floors sit at y 1440 so feet stay ABOVE the caption band (y 1450+; owner 2026-12-06 "the text covers the feet").
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd, INK, SW, WOOD, WOOD2, CREAM, BUTTER, ROSE, RED, GREEN, STEEL, COIN, COIN2, BLUEBOX, BLUEBOX2, JAR, JARD, WALLETY, WALLETY2 } from './props'

export const FL = 1440 // # floor line: where feet stand in every set of this video

// # wooden planks from y down to the bottom of the frame
const Floor: React.FC<{ y?: number; a?: string; b?: string; tiles?: boolean }> = ({ y = FL, a = WOOD, b = WOOD2, tiles }) => (
  <g>
    <rect x={0} y={y} width={SW} height={1920 - y} fill={a} />
    {tiles
      ? Array.from({ length: 8 }, (_, r) => Array.from({ length: 7 }, (_, c) => (r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 160 - (r % 2) * 80} y={y + r * 70} width={160} height={70} fill={b} opacity={0.35} /> : null))
      : <>
        {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 ${y + 30 + k * 64} H${SW}`} stroke={b} strokeWidth={4} opacity={0.6} />)}
        {Array.from({ length: 14 }, (_, k) => <path key={`v${k}`} d={`M${(k * 173 + (k % 2) * 60) % SW} ${y + (k % 8) * 64} v64`} stroke={b} strokeWidth={4} opacity={0.5} />)}
      </>}
    <rect x={0} y={y - 8} width={SW} height={14} fill="#7A4A2A" />
  </g>
)

// # a potted plant (big leaves)
export const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({ x, y, s = 1, pot = ROSE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -200, -30], [50, -230, 25], [-10, -260, 0], [-80, -130, -50], [70, -150, 45]].map(([lx, ly, r], k) => (
      <g key={k}>
        <path d={`M0 -60 Q${lx * 0.4} ${ly * 0.6} ${lx} ${ly}`} stroke="#2E7A44" strokeWidth={8} fill="none" />
        <ellipse cx={lx} cy={ly} rx={46} ry={22} fill={k % 2 ? '#3FAA5E' : '#4CC06C'} stroke={INK} strokeWidth={5} transform={`rotate(${r} ${lx} ${ly})`} />
      </g>
    ))}
    <path d="M-56 -70 H56 L44 0 H-44 Z" fill={pot} stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-82} width={124} height={20} rx={6} fill={pot} stroke={INK} strokeWidth={6} />
  </g>
)

// # a wall clock (hands move with t)
const Clock: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 60, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${-r + 10} v12`} stroke={INK} strokeWidth={4} transform={`rotate(${k * 30})`} />)}
    <path d={`M0 0 L0 ${-r * 0.5}`} stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 0.5})`} />
    <path d={`M0 0 L0 ${-r * 0.75}`} stroke={RED} strokeWidth={4} strokeLinecap="round" transform={`rotate(${t * 6})`} />
    <circle r={6} fill={INK} />
  </g>
)

// # a sunny window (day sky, clouds drift with t, optional trees)
const DayWindow: React.FC<{ id: string; x: number; y: number; w: number; h: number; t: number; trees?: boolean }> = ({ id, x, y, w, h, t, trees = true }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#9AD6F4" stroke={INK} strokeWidth={9} />
    <Grad id={`${id}-sky`} top="#7CC4F0" bottom="#DDF2FF" x={x + 4} y={y + 4} w={w - 8} h={h - 8} />
    <circle cx={x + w * 0.78} cy={y + h * 0.2} r={40} fill="#FFF2A8" />
    <Glow id={`${id}-sun`} x={x + w * 0.78} y={y + h * 0.2} r={140} c="#FFF6C8" o={0.6} />
    {[0, 1].map((k) => {
      const cx = x + ((k * 0.5 * w + t * 0.6) % (w + 120)) - 60, cy = y + h * (0.32 + k * 0.14)
      return <g key={k} opacity={0.95}><ellipse cx={cx} cy={cy} rx={50} ry={18} fill="#FFFFFF" /><ellipse cx={cx + 30} cy={cy - 12} rx={30} ry={18} fill="#FFFFFF" /></g>
    })}
    {trees && [0.15, 0.45, 0.8].map((k, i) => <g key={i}>
      <rect x={x + w * k - 8} y={y + h - 120} width={16} height={116} fill="#7A5A3A" />
      <circle cx={x + w * k} cy={y + h - 150} r={60 + i * 8} fill={i % 2 ? '#5CC07A' : '#4AAE68'} />
    </g>)}
    <rect x={x + 4} y={y + h - 40} width={w - 8} height={36} fill="#8ACB6A" />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={INK} strokeWidth={9} />
    <rect x={x - 20} y={y + h - 6} width={w + 40} height={30} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
  </g>
)

// ---------------------------------------------------------------- title card (each step's chapter break)
// # a bold coloured card with "STEP ONE" and that step's container growing in, light rays turning behind it
export const TitleCard: React.FC<{ id: string; t: number; k: number; label: string; bg: [string, string]; children: React.ReactNode }> = ({ id, t, k, label, bg, children }) => (
  <g>
    <Grad id={`${id}-bg`} top={bg[0]} bottom={bg[1]} />
    <g transform={`translate(540 860) rotate(${t * 0.4})`} opacity={0.18}>
      {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 0 L-90 -1400 L90 -1400 Z" fill="#FFFFFF" transform={`rotate(${i * 22.5})`} />)}
    </g>
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={rnd(i, 1) * SW} cy={(rnd(i, 2) * 1500 + t * (1 + rnd(i, 3) * 2)) % 1500 + 100} r={6 + rnd(i, 4) * 10} fill="#FFFFFF" opacity={0.25} />)}
    <Glow id={`${id}-gl`} x={540} y={900} r={520} c="#FFFFFF" o={0.35} />
    <g transform={`translate(540 520) scale(${0.7 + 0.3 * k})`} opacity={k}>
      <text y={0} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={14} paintOrder="stroke" style={BB(190, 4)}>{label}</text>
    </g>
    <g transform={`translate(540 1180) scale(${k})`}>{children}</g>
  </g>
)

// ---------------------------------------------------------------- bank branch (step one)
export const BankHall: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#F6E7D2" mid="#F2DCC0" bottom="#E8C8A4" h={FL} />
    {/* columns */}
    {[60, 1020].map((x) => <g key={x}>
      <rect x={x - 44} y={120} width={88} height={FL - 120} fill="#FFF8EC" stroke={INK} strokeWidth={7} />
      {[-24, 0, 24].map((d) => <path key={d} d={`M${x + d} 150 V${FL - 40}`} stroke="#E8D6BC" strokeWidth={6} />)}
      <rect x={x - 60} y={96} width={120} height={34} rx={6} fill="#FFF8EC" stroke={INK} strokeWidth={7} />
      <rect x={x - 60} y={FL - 40} width={120} height={40} rx={6} fill="#FFF8EC" stroke={INK} strokeWidth={7} />
    </g>)}
    {/* tall arched window with daylight */}
    <path d="M300 760 V300 Q300 160 540 160 Q780 160 780 300 V760 Z" fill="#9AD6F4" stroke={INK} strokeWidth={9} />
    <Grad id={`${id}-sky`} top="#86CBF2" bottom="#E4F4FF" x={306} y={166} w={468} h={590} />
    {[[400, 620, 120], [560, 600, 150], [700, 640, 110]].map(([x, y, h], k) => <rect key={k} x={x - 40} y={y - h + 140} width={80} height={h} fill={['#C8D8EA', '#B8C8E0', '#D0DCEC'][k]} />)}
    <path d="M540 166 V760 M306 460 H774" stroke={INK} strokeWidth={8} />
    <Glow id={`${id}-win`} x={540} y={460} r={420} c="#FFFFFF" o={0.35} />
    {/* bank name board + clock */}
    <rect x={330} y={70} width={420} height={70} rx={12} fill="#2A5A8A" stroke={INK} strokeWidth={7} />
    <text x={540} y={124} textAnchor="middle" fill="#FFE29A" style={BB(54, 6)}>BANK</text>
    <Clock x={180} y={300} r={56} t={t} />
    {/* poster: a card on the wall */}
    <rect x={850} y={250} width={130} height={170} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={866} y={290} width={98} height={62} rx={8} fill={BLUEBOX} stroke={INK} strokeWidth={4} />
    <rect x={866} y={370} width={98} height={10} rx={4} fill="#C8D2DE" /><rect x={866} y={390} width={70} height={10} rx={4} fill="#C8D2DE" />
    {/* teller counter with glass + window */}
    <rect x={0} y={900} width={SW} height={30} fill="#7A4A2A" />
    <rect x={120} y={760} width={840} height={150} fill="#DCEFFA" opacity={0.45} stroke={INK} strokeWidth={6} />
    {[400, 680].map((x) => <path key={x} d={`M${x} 760 V900`} stroke={INK} strokeWidth={6} />)}
    <Floor a="#E8DCCB" b="#C8B8A2" tiles />
  </g>
)
// # the counter front: drawn AFTER the teller so the teller stands behind it
export const BankFront: React.FC = () => (
  <g>
    <rect x={0} y={930} width={SW} height={FL - 930} fill="#8E5634" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={30 + k * 180} y={980} width={150} height={FL - 1030} rx={10} fill="#A8683E" stroke={INK} strokeWidth={5} />)}
    <rect x={-10} y={900} width={SW + 20} height={34} rx={8} fill="#C88A58" stroke={INK} strokeWidth={7} />
  </g>
)

// # a bank card (blue = the new second checking account)
export const BankCard: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; col?: string; label?: string }> = ({ x, y, s = 1, r = 0, o = 1, col = BLUEBOX, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-70} width={220} height={140} rx={16} fill={col} stroke={INK} strokeWidth={6} />
    <rect x={-84} y={-36} width={44} height={34} rx={6} fill={BUTTER} stroke={INK} strokeWidth={4} />
    <rect x={-84} y={22} width={150} height={10} rx={5} fill="#FFFFFF" opacity={0.7} />
    <rect x={-84} y={40} width={90} height={10} rx={5} fill="#FFFFFF" opacity={0.5} />
    {label && <text x={60} y={-14} textAnchor="middle" fill="#FFFFFF" style={BB(34)}>{label}</text>}
  </g>
)

// ---------------------------------------------------------------- home desk (bills added up, step one)
export const HomeDesk: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#CDE8E0" mid="#BFE0D6" bottom="#A8D2C6" h={FL} />
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={60 + (k % 6) * 190} cy={120 + Math.floor(k / 6) * 1100} r={6} fill="#FFFFFF" opacity={0.3} />)}
    <DayWindow id={`${id}-w`} x={90} y={220} w={420} h={520} t={t} />
    {/* pinboard with notes */}
    <rect x={620} y={240} width={360} height={300} rx={10} fill="#D8A86A" stroke={INK} strokeWidth={7} />
    {[[660, 270, '#FFE29A', -6], [790, 280, '#FFC2C8', 4], [700, 400, '#C8E8FF', 3], [850, 410, '#D8F2C0', -4]].map(([x, y, c, r], k) => <g key={k} transform={`rotate(${r} ${x} ${y})`}>
      <rect x={x as number} y={y as number} width={100} height={90} fill={c as string} stroke={INK} strokeWidth={4} />
      <circle cx={(x as number) + 50} cy={(y as number) + 8} r={7} fill={RED} />
      <rect x={(x as number) + 14} y={(y as number) + 36} width={70} height={8} rx={4} fill="#00000025" /><rect x={(x as number) + 14} y={(y as number) + 56} width={50} height={8} rx={4} fill="#00000025" />
    </g>)}
    {/* shelf with plant + books */}
    <rect x={620} y={640} width={360} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {['#E8443A', '#FFC23A', '#3A8BE8', '#9A6AC8'].map((c, k) => <rect key={k} x={640 + k * 34} y={540} width={28} height={100} rx={4} fill={c} stroke={INK} strokeWidth={5} />)}
    <Plant x={880} y={640} s={0.55} />
    {/* desk lamp */}
    <path d="M140 1010 L190 860 L260 900" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M230 870 L320 880 L280 960 Z" fill="#FFC23A" stroke={INK} strokeWidth={6} />
    <ellipse cx={140} cy={1012} rx={50} ry={12} fill={INK} />
    <Floor />
  </g>
)

// # the desk top (drawn in front of the hero's legs): wide wooden top + drawers
export const DeskTop: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={34} rx={10} fill="#A8683E" stroke={INK} strokeWidth={7} />
    <rect x={x - w / 2 + 20} y={y + 34} width={200} height={FL - y - 34} fill="#8E5634" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((k) => <g key={k}><rect x={x - w / 2 + 36} y={y + 52 + k * ((FL - y - 70) / 3)} width={168} height={(FL - y - 90) / 3} rx={6} fill="#A8683E" stroke={INK} strokeWidth={5} />
      <rect x={x - w / 2 + 100} y={y + 52 + k * ((FL - y - 70) / 3) + 20} width={40} height={8} rx={4} fill={INK} /></g>)}
    <rect x={x + w / 2 - 40} y={y + 34} width={22} height={FL - y - 34} fill="#8E5634" stroke={INK} strokeWidth={6} />
  </g>
)

// # a bill envelope with an icon (rent = house, phone, internet = wifi, car) — pictures, not words (rule r143: plain names)
export type BillKind = 'rent' | 'phone' | 'internet' | 'car'
export const BillCard: React.FC<{ kind: BillKind; x: number; y: number; s?: number; r?: number; o?: number }> = ({ kind, x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-100} width={160} height={200} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-100} width={160} height={36} rx={10} fill={{ rent: '#E8735A', phone: '#9A6AC8', internet: '#3A8BE8', car: '#2EB872' }[kind]} stroke={INK} strokeWidth={6} />
    <text x={0} y={-72} textAnchor="middle" fill="#FFFFFF" style={BB(30, 2)}>{kind.toUpperCase()}</text>
    <g transform="translate(0 0)">
      {kind === 'rent' && <g><path d="M-40 10 L0 -30 L40 10 V44 H-40 Z" fill="#FFD3B0" stroke={INK} strokeWidth={5} /><rect x={-10} y={18} width={20} height={26} fill={WOOD} stroke={INK} strokeWidth={3} /></g>}
      {kind === 'phone' && <g><rect x={-22} y={-30} width={44} height={76} rx={8} fill="#3A3A50" stroke={INK} strokeWidth={5} /><rect x={-16} y={-22} width={32} height={52} rx={4} fill="#8AD0FF" /></g>}
      {kind === 'internet' && <g fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round"><path d="M-42 -6 Q0 -42 42 -6" /><path d="M-28 10 Q0 -14 28 10" /><path d="M-14 26 Q0 16 14 26" /><circle cx={0} cy={40} r={6} fill={INK} /></g>}
      {kind === 'car' && <g><path d="M-48 30 V12 L-30 -10 H30 L48 12 V30 Z" fill="#FF8A6A" stroke={INK} strokeWidth={5} /><circle cx={-26} cy={32} r={10} fill={INK} /><circle cx={26} cy={32} r={10} fill={INK} /><rect x={-24} y={-4} width={48} height={14} fill="#CFEFFF" /></g>}
    </g>
    <rect x={-56} y={62} width={112} height={10} rx={5} fill="#D8D8E0" /><rect x={-56} y={80} width={70} height={8} rx={4} fill="#D8D8E0" />
  </g>
)

// # a calculator (total shows `shown` 0..1 as a filling bar of digits, no made-up number)
export const Calculator: React.FC<{ x: number; y: number; s?: number; r?: number; on?: number }> = ({ x, y, s = 1, r = 0, on = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-100} width={140} height={200} rx={16} fill="#3A3A50" stroke={INK} strokeWidth={6} />
    <rect x={-54} y={-84} width={108} height={46} rx={6} fill={on > 0 ? '#C8F2B0' : '#9AB0A0'} />
    {on > 0 && <text x={46} y={-50} textAnchor="end" fill="#2A4A2A" style={BB(36)}>{'TOTAL'.slice(0, Math.ceil(on * 5))}</text>}
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-54 + (k % 3) * 38} y={-26 + Math.floor(k / 3) * 30} width={30} height={22} rx={5} fill={k === 11 ? '#FFB04D' : '#E8E8F0'} />)}
  </g>
)

// # a phone with a screen (children drawn in screen space: 0..200 × 0..380)
export const Phone: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, o = 1, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-112} y={-210} width={224} height={420} rx={30} fill="#2A2A3A" stroke={INK} strokeWidth={7} />
    <rect x={-100} y={-190} width={200} height={380} rx={18} fill="#FFFFFF" />
    <rect x={-30} y={-202} width={60} height={8} rx={4} fill="#55556A" />
    <g transform="translate(-100 -190)">{children}</g>
  </g>
)

// ---------------------------------------------------------------- shop street (no matter what you spend)
export const ShopStreet: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-sky`} top="#8ED0F6" bottom="#FFE8C8" h={700} />
    <circle cx={880} cy={150} r={60} fill="#FFF2A8" /><Glow id={`${id}-sun`} x={880} y={150} r={220} c="#FFF6C8" o={0.6} />
    {/* shop fronts */}
    {[[0, '#F2A07A', '#E8443A', 'BAKERY'], [360, '#A8D8C8', '#2EB872', 'BOOKS'], [720, '#F7C77E', '#3A8BE8', 'SHOES']].map(([x, wall, aw, name], k) => (
      <g key={k}>
        <rect x={x as number} y={260 - (k % 2) * 60} width={360} height={FL - 260 + (k % 2) * 60} fill={wall as string} stroke={INK} strokeWidth={7} />
        {[0, 1].map((w) => <rect key={w} x={(x as number) + 50 + w * 150} y={330 - (k % 2) * 60} width={110} height={130} rx={6} fill="#CFEFFF" stroke={INK} strokeWidth={6} />)}
        <rect x={(x as number) + 30} y={540} width={300} height={70} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        <text x={(x as number) + 180} y={594} textAnchor="middle" fill={aw as string} style={BB(52, 4)}>{name as string}</text>
        {/* awning stripes */}
        <path d={`M${x} 640 H${(x as number) + 360} L${(x as number) + 340} 740 H${(x as number) + 20} Z`} fill={aw as string} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 6 }, (_, s) => s % 2 ? <path key={s} d={`M${(x as number) + s * 60} 640 h60 l-4 100 h-56 Z`} fill="#FFFFFF" opacity={0.85} /> : null)}
        {Array.from({ length: 6 }, (_, s) => <path key={`sc${s}`} d={`M${(x as number) + 20 + s * 54} 740 q27 30 54 0`} fill={aw as string} stroke={INK} strokeWidth={5} />)}
        {/* shop window with goods */}
        <rect x={(x as number) + 40} y={800} width={280} height={330} rx={8} fill="#E8F6FF" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 3 }, (_, g) => <g key={g}>
          <rect x={(x as number) + 60 + g * 86} y={1010 - g * 20} width={66} height={120 + g * 20} rx={8} fill={['#FFC23A', '#E98A7A', '#7FE0B4', '#9A6AC8'][(g + k) % 4]} stroke={INK} strokeWidth={4} />
        </g>)}
        <rect x={(x as number) + 40} y={1130} width={280} height={24} fill={WOOD} stroke={INK} strokeWidth={5} />
        <rect x={(x as number) + 120} y={1180} width={120} height={FL - 1180} fill="#7A4A2A" stroke={INK} strokeWidth={6} />
      </g>
    ))}
    {/* street lamp + tree */}
    <rect x={346} y={700} width={14} height={FL - 700} fill="#3A3A4A" />
    <circle cx={353} cy={690} r={26} fill="#FFF2B0" stroke={INK} strokeWidth={5} />
    {/* sidewalk */}
    <rect x={0} y={FL} width={SW} height={1920 - FL} fill="#D8CEC0" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 180} ${FL} V1920`} stroke="#B8AC9C" strokeWidth={5} />)}
    {Array.from({ length: 4 }, (_, k) => <path key={`h${k}`} d={`M0 ${FL + 90 + k * 120} H${SW}`} stroke="#B8AC9C" strokeWidth={5} />)}
    <rect x={0} y={FL - 8} width={SW} height={14} fill="#9A8E80" />
  </g>
)

// # a paper shopping bag
export const ShopBag: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = '#E8443A', r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30 -10 Q-30 -60 0 -60 Q30 -60 30 -10" stroke={INK} strokeWidth={6} fill="none" />
    <rect x={-60} y={-10} width={120} height={140} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-60} y={30} width={120} height={20} fill="#FFFFFF" opacity={0.5} />
  </g>
)

// ---------------------------------------------------------------- sunny living room (step two)
export const SunRoom: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFE9C8" mid="#FFDDB0" bottom="#F7C99A" h={FL} />
    {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120 + 40} 0 V${FL}`} stroke="#FFFFFF" strokeWidth={22} opacity={0.12} />)}
    <DayWindow id={`${id}-w`} x={560} y={200} w={440} h={560} t={t} />
    {/* sunbeam across the room */}
    <path d={`M560 260 L1000 260 L700 ${FL} L120 ${FL} Z`} fill="#FFF6D0" opacity={0.18} />
    {/* framed pictures */}
    {[[90, 240, '#9AD6F4'], [280, 300, '#FFC2C8']].map(([x, y, c], k) => <g key={k}>
      <rect x={x as number} y={y as number} width={150} height={190} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <rect x={(x as number) + 14} y={(y as number) + 14} width={122} height={162} fill={c as string} />
      <circle cx={(x as number) + 75} cy={(y as number) + 70} r={24} fill="#FFE29A" />
      <path d={`M${(x as number) + 14} ${(y as number) + 176} L${(x as number) + 60} ${(y as number) + 110} L${(x as number) + 136} ${(y as number) + 176} Z`} fill="#4AAE68" />
    </g>)}
    {/* sofa behind */}
    <rect x={540} y={1080} width={520} height={250} rx={40} fill="#5AA8C8" stroke={INK} strokeWidth={7} />
    <rect x={570} y={1000} width={460} height={140} rx={36} fill="#6CBAD8" stroke={INK} strokeWidth={7} />
    {[620, 810].map((x) => <rect key={x} x={x} y={1150} width={170} height={90} rx={24} fill="#7CC8E4" stroke={INK} strokeWidth={6} />)}
    <rect x={640} y={1030} width={110} height={90} rx={20} fill="#FFC23A" stroke={INK} strokeWidth={6} transform="rotate(-8 695 1075)" />
    {[560, 1020].map((x) => <rect key={x} x={x} y={1330} width={26} height={FL - 1330} fill={WOOD2} />)}
    <Plant x={120} y={FL} s={1.2} />
    <Floor a="#D49A68" />
    <ellipse cx={540} cy={FL + 120} rx={460} ry={80} fill="#FFFFFF" opacity={0.25} />
  </g>
)

// # a green money arrow / pipe flow: coins slide from a to b along an arc (p 0..1 loops)
export const CoinFlow: React.FC<{ x0: number; y0: number; x1: number; y1: number; p: number; n?: number; o?: number; lift?: number }> = ({ x0, y0, x1, y1, p, n = 4, o = 1, lift = 160 }) => (
  <g opacity={o}>
    <path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.min(y0, y1) - lift} ${x1} ${y1}`} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" opacity={0.8} />
    {Array.from({ length: n }, (_, k) => {
      const u = (p + k / n) % 1, cx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * (x0 + x1) / 2 + u * u * x1
      const cy = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (Math.min(y0, y1) - lift) + u * u * y1
      return <g key={k} transform={`translate(${cx} ${cy})`} opacity={Math.sin(u * Math.PI)}><circle r={22} fill={COIN} stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" fill={COIN2} style={BB(24)}>$</text></g>
    })}
  </g>
)

// ---------------------------------------------------------------- vet clinic (surprise bill)
export const VetClinic: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#E4F4F0" mid="#D2EEE8" bottom="#B8E2D8" h={FL} />
    <rect x={0} y={900} width={SW} height={FL - 900} fill="#9AD2C4" />
    <path d={`M0 900 H${SW}`} stroke={INK} strokeWidth={6} />
    {/* paw sign */}
    <rect x={300} y={90} width={480} height={110} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <g transform="translate(370 145)" fill="#E8735A"><ellipse cx={0} cy={10} rx={22} ry={18} /><circle cx={-20} cy={-16} r={9} /><circle cx={0} cy={-24} r={9} /><circle cx={20} cy={-16} r={9} /></g>
    <text x={570} y={170} textAnchor="middle" fill="#2E7A6A" style={BB(68, 6)}>PET CLINIC</text>
    <Clock x={920} y={300} r={56} t={t} />
    {/* posters: dog + cat */}
    {[[90, 280, '#FFE29A'], [880, 420, '#FFC2C8']].map(([x, y, c], k) => <g key={k}>
      <rect x={x as number} y={y as number} width={130} height={170} rx={10} fill={c as string} stroke={INK} strokeWidth={6} />
      <circle cx={(x as number) + 65} cy={(y as number) + 70} r={34} fill="#C8925A" stroke={INK} strokeWidth={4} />
      <rect x={(x as number) + 24} y={(y as number) + 124} width={82} height={10} rx={5} fill="#00000025" />
    </g>)}
    {/* waiting chairs */}
    {[60, 220].map((x) => <g key={x}><rect x={x} y={1200} width={140} height={30} rx={8} fill="#E8735A" stroke={INK} strokeWidth={5} />
      <rect x={x + 10} y={1080} width={120} height={120} rx={12} fill="#F28A72" stroke={INK} strokeWidth={5} />
      {[x + 14, x + 112].map((l) => <rect key={l} x={l} y={1230} width={12} height={FL - 1230} fill={INK} />)}</g>)}
    <Plant x={460} y={FL} s={0.9} pot="#5AB8A4" />
    <Floor a="#EDE6DA" b="#CFC4B2" tiles />
  </g>
)

// # the reception desk + computer: drawn AFTER the vet so the vet stands behind it
export const VetDesk: React.FC = () => (
  <g>
    {/* reception desk with computer */}
    <rect x={560} y={980} width={520} height={FL - 980} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={540} y={950} width={560} height={40} rx={10} fill="#5AB8A4" stroke={INK} strokeWidth={7} />
    <rect x={620} y={1040} width={420} height={18} rx={6} fill="#5AB8A4" opacity={0.6} />
    <rect x={820} y={810} width={180} height={130} rx={10} fill="#2A2A3A" stroke={INK} strokeWidth={6} />
    <rect x={834} y={824} width={152} height={100} rx={4} fill="#8AD0FF" />
    <rect x={896} y={940} width={28} height={14} fill="#2A2A3A" />
  </g>
)

// # a friendly dog (sits; `wag` drives the tail, `cone` adds a vet cone)
export const Dog: React.FC<{ x: number; y: number; s?: number; t: number; cone?: boolean; flip?: boolean }> = ({ x, y, s = 1, t, cone, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={16} fill="#000" opacity={0.18} />
    <path d={`M70 -60 Q${120 + Math.sin(t / 3) * 20} -110 ${110 + Math.sin(t / 3) * 30} -150`} stroke="#C8925A" strokeWidth={22} strokeLinecap="round" fill="none" />
    <path d={`M70 -60 Q${120 + Math.sin(t / 3) * 20} -110 ${110 + Math.sin(t / 3) * 30} -150`} stroke={INK} strokeWidth={5} fill="none" opacity={0.4} />
    <ellipse cx={20} cy={-80} rx={80} ry={84} fill="#D8A26A" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-60} rx={40} ry={56} fill="#F4D8B0" />
    {[-30, 40].map((lx) => <rect key={lx} x={lx - 16} y={-40} width={32} height={42} rx={14} fill="#D8A26A" stroke={INK} strokeWidth={5} />)}
    {/* head */}
    <g transform="translate(-20 -190)">
      <ellipse cx={-56} cy={6} rx={26} ry={52} fill="#9A6A3A" stroke={INK} strokeWidth={5} transform="rotate(18 -56 6)" />
      <ellipse cx={56} cy={6} rx={26} ry={52} fill="#9A6A3A" stroke={INK} strokeWidth={5} transform="rotate(-18 56 6)" />
      <circle r={66} fill="#D8A26A" stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={28} rx={38} ry={28} fill="#F4D8B0" />
      <ellipse cx={0} cy={14} rx={14} ry={10} fill={INK} />
      <circle cx={-24} cy={-12} r={8} fill={INK} /><circle cx={24} cy={-12} r={8} fill={INK} />
      <circle cx={-21} cy={-15} r={3} fill="#FFFFFF" /><circle cx={27} cy={-15} r={3} fill="#FFFFFF" />
      <path d="M-12 36 Q0 46 12 36" stroke={INK} strokeWidth={4} fill="none" />
      {cone && <path d="M-80 30 L-120 -70 Q0 -120 120 -70 L80 30 Q0 60 -80 30 Z" fill="#FFFFFF" fillOpacity={0.55} stroke={INK} strokeWidth={5} />}
    </g>
    <rect x={-60} y={-130} width={120} height={18} rx={9} fill={RED} stroke={INK} strokeWidth={4} />
  </g>
)

// # a printed bill / invoice ("VET BILL"), no made-up amount
export const VetBill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-110 -150 H110 V140 l-18 12 -18 -12 -18 12 -18 -12 -18 12 -18 -12 -18 12 -18 -12 -18 12 -18 -12 -18 12 -12 -8 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <text x={0} y={-96} textAnchor="middle" fill={RED} style={BB(52, 3)}>VET BILL</text>
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={-84} y={-60 + k * 38} width={100} height={12} rx={6} fill="#D0D4DC" /><rect x={40} y={-60 + k * 38} width={44} height={12} rx={6} fill="#D0D4DC" /></g>)}
    <path d="M-84 100 H84" stroke={INK} strokeWidth={4} />
    <rect x={20} y={110} width={64} height={16} rx={6} fill={RED} />
  </g>
)

// # a credit card with a red "no" ring over it (`no` 0..1 draws the ring + slash)
export const NoCard: React.FC<{ x: number; y: number; s?: number; no?: number; o?: number }> = ({ x, y, s = 1, no = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-76} width={240} height={152} rx={16} fill="#3A3A50" stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-40} width={240} height={30} fill="#1A1A28" />
    <rect x={-90} y={10} width={44} height={34} rx={6} fill={BUTTER} stroke={INK} strokeWidth={4} />
    <text x={84} y={54} textAnchor="end" fill="#FFFFFF" style={BB(28, 2)}>CREDIT</text>
    <circle r={150} fill="none" stroke={RED} strokeWidth={22} strokeDasharray={`${no * 943} 943`} transform="rotate(-90)" />
    {no > 0.6 && <path d="M-106 -106 L106 106" stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={(no - 0.6) / 0.4} />}
  </g>
)

// ---------------------------------------------------------------- kitchen table (step three, weekly allowance)
export const Kitchen: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFF2DA" mid="#FFE6C2" bottom="#F6D2A2" h={FL} />
    {/* tiles behind the counter */}
    <rect x={0} y={560} width={SW} height={380} fill="#FFFFFF" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 14 }, (_, c) => <rect key={`${r}-${c}`} x={c * 80 - (r % 2) * 40} y={560 + r * 64} width={76} height={60} rx={4} fill={(r + c) % 5 ? '#E4F2F6' : '#BFE4EE'} />))}
    {/* upper cabinets */}
    {[40, 300, 820].map((x) => <g key={x}><rect x={x} y={140} width={220} height={340} rx={10} fill="#F28A72" stroke={INK} strokeWidth={7} />
      <rect x={x + 20} y={160} width={180} height={300} rx={8} fill="#F69C86" stroke={INK} strokeWidth={4} /><rect x={x + 96} y={420} width={28} height={10} rx={5} fill={INK} /></g>)}
    {/* window over sink */}
    <DayWindow id={`${id}-w`} x={560} y={170} w={220} h={300} t={t} trees={false} />
    {/* counter */}
    <rect x={0} y={940} width={SW} height={FL - 940} fill="#F28A72" stroke={INK} strokeWidth={7} />
    {[30, 290, 550, 810].map((x) => <g key={x}><rect x={x} y={990} width={230} height={FL - 1030} rx={10} fill="#F69C86" stroke={INK} strokeWidth={5} /><rect x={x + 100} y={1020} width={30} height={10} rx={5} fill={INK} /></g>)}
    <rect x={-10} y={920} width={SW + 20} height={34} rx={8} fill="#F4F0E6" stroke={INK} strokeWidth={7} />
    {/* things on the counter */}
    <path d="M140 920 V860 Q140 820 180 820 H220" stroke={STEEL} strokeWidth={14} fill="none" />
    <rect x={860} y={830} width={90} height={90} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <path d="M870 830 Q905 760 940 830" fill="#E8443A" stroke={INK} strokeWidth={4} />
    {[700, 760].map((x, k) => <circle key={x} cx={x} cy={890} r={30} fill={k ? '#FFC23A' : '#E8443A'} stroke={INK} strokeWidth={5} />)}
    <Floor tiles a="#E8D8C0" b="#C8B090" />
  </g>
)

// # the table top in front (a round-cornered wooden table with a cloth runner)
export const KitchenTable: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    {[x - w / 2 + 40, x + w / 2 - 60].map((lx) => <rect key={lx} x={lx} y={y + 30} width={22} height={FL + 60 - y} rx={6} fill="#6A3A22" stroke={INK} strokeWidth={6} />)}
    <rect x={x - w / 2} y={y} width={w} height={36} rx={14} fill="#A8683E" stroke={INK} strokeWidth={7} />
    <rect x={x - w / 2 + 60} y={y - 4} width={w - 120} height={16} rx={6} fill="#FFF4E2" stroke={INK} strokeWidth={4} />
  </g>
)

// # a week envelope: "WEEK 1".."WEEK 4", `cash` 0..1 shows bills poking out of the top
export const WeekEnvelope: React.FC<{ x: number; y: number; n: number; s?: number; cash?: number; o?: number; r?: number; hi?: number }> = ({ x, y, n, s = 1, cash = 0, o = 1, r = 0, hi = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + hi * 0.08)})`} opacity={o}>
    {cash > 0 && <g transform={`translate(0 ${-40 * cash})`}><rect x={-62} y={-80} width={124} height={60} rx={6} fill="#8FD49A" stroke={INK} strokeWidth={4} /><rect x={-54} y={-92} width={124} height={60} rx={6} fill="#A8E0B0" stroke={INK} strokeWidth={4} /></g>}
    <rect x={-80} y={-60} width={160} height={120} rx={10} fill={hi ? BUTTER : '#FFF4E2'} stroke={INK} strokeWidth={6} />
    <path d="M-80 -60 L0 4 L80 -60" fill="none" stroke={INK} strokeWidth={5} />
    <text x={0} y={46} textAnchor="middle" fill={INK} style={BB(34, 2)}>{`WEEK ${n}`}</text>
  </g>
)

// ---------------------------------------------------------------- café (spend your weekly money, happy)
export const Cafe: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#4A3A5A" mid="#5A4466" bottom="#6A4A5A" h={FL} />
    {/* chalk menu */}
    <rect x={560} y={160} width={460} height={380} rx={14} fill="#2A3A34" stroke="#8E5634" strokeWidth={16} />
    <text x={790} y={240} textAnchor="middle" fill="#FFF4E2" style={BB(64, 6)}>MENU</text>
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={600} y={280 + k * 58} width={220} height={12} rx={6} fill="#FFF4E2" opacity={0.6} /><rect x={900} y={280 + k * 58} width={80} height={12} rx={6} fill="#FFE29A" opacity={0.7} /></g>)}
    {/* pendant lights */}
    {[160, 400].map((x, k) => <g key={x}><path d={`M${x} 0 V${200 + k * 30}`} stroke={INK} strokeWidth={4} />
      <path d={`M${x - 60} ${260 + k * 30} Q${x} ${180 + k * 30} ${x + 60} ${260 + k * 30} Z`} fill="#FFC23A" stroke={INK} strokeWidth={5} />
      <Glow id={`${id}-p${k}`} x={x} y={300 + k * 30} r={300} c="#FFD98A" o={0.45 + 0.04 * Math.sin(t / 8 + k)} /></g>)}
    {/* shelves with cups and jars */}
    {[620, 760].map((y) => <g key={y}><rect x={60} y={y} width={420} height={18} rx={6} fill={WOOD} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={80 + k * 80} y={y - 60} width={50} height={60} rx={8} fill={['#FFF4E2', '#E98A7A', '#7FE0B4', '#FFC23A', '#9AD6F4'][(k + y / 20) % 5 | 0]} stroke={INK} strokeWidth={4} />)}</g>)}
    {/* counter with register + pastries */}
    <rect x={0} y={980} width={SW} height={FL - 980} fill="#8E5634" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130 + 40} 1000 V${FL - 10}`} stroke="#6A3A22" strokeWidth={6} />)}
    <rect x={-10} y={956} width={SW + 20} height={34} rx={8} fill="#E8D8C0" stroke={INK} strokeWidth={7} />
    <rect x={720} y={830} width={200} height={130} rx={14} fill="#E8F6FF" fillOpacity={0.6} stroke={INK} strokeWidth={6} />
    {[760, 820, 880].map((x, k) => <ellipse key={x} cx={x} cy={930} rx={26} ry={18} fill={['#E8A85A', '#C8723A', '#F2C27A'][k]} stroke={INK} strokeWidth={4} />)}
    <rect x={960} y={860} width={100} height={100} rx={10} fill="#3A3A50" stroke={INK} strokeWidth={5} />
    <rect x={972} y={872} width={76} height={36} rx={4} fill="#8AF0B0" />
    <Floor a="#A86A42" b="#7A4A2A" />
  </g>
)

// # a takeaway coffee cup with steam
export const Coffee: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1].map((k) => <path key={k} d={`M${-10 + k * 20} -80 q${10 + Math.sin(t / 6 + k) * 6} -20 0 -40 q-10 -20 0 -40`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />)}
    <path d="M-36 -64 L-28 40 H28 L36 -64 Z" fill="#FFF4E2" stroke={INK} strokeWidth={5} />
    <rect x={-42} y={-76} width={84} height={16} rx={6} fill="#8E5634" stroke={INK} strokeWidth={5} />
    <rect x={-34} y={-20} width={68} height={30} fill="#2EB872" />
  </g>
)

// ---------------------------------------------------------------- study wall (the most important part: the order)
export const Study: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <Grad id={`${id}-wall`} top="#3A4A7A" mid="#465A8E" bottom="#52669A" h={FL} />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={rnd(k, 7) * SW} cy={rnd(k, 8) * 600 + 60} r={2 + rnd(k, 9) * 4} fill="#FFFFFF" opacity={0.2 + 0.2 * Math.sin(t / 10 + k)} />)}
    {/* big bookshelf left + right */}
    {[0, 880].map((x) => <g key={x}>
      <rect x={x} y={240} width={200} height={FL - 240} fill="#6A3A22" stroke={INK} strokeWidth={7} />
      {[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={x + 10} y={420 + r * 200} width={180} height={16} fill="#8E5634" />
        {Array.from({ length: 5 }, (_, b) => <rect key={b} x={x + 18 + b * 34} y={420 + r * 200 - 110 - ((b + r) % 3) * 14} width={28} height={110 + ((b + r) % 3) * 14} rx={4} fill={['#E8443A', '#FFC23A', '#3A8BE8', '#2EB872', '#9A6AC8'][(b + r) % 5]} stroke={INK} strokeWidth={4} />)}</g>)}
    </g>)}
    {/* spotlight from above */}
    <path d="M440 0 H640 L940 1440 H140 Z" fill="#FFF2C8" opacity={0.12} />
    <Glow id={`${id}-spot`} x={540} y={900} r={520} c="#FFE8B0" o={0.3} />
    {/* long wooden shelf the containers stand on */}
    <rect x={190} y={1100} width={700} height={30} rx={8} fill="#C88A58" stroke={INK} strokeWidth={7} />
    {[230, 830].map((x) => <path key={x} d={`M${x} 1130 L${x + (x < 500 ? 40 : -40)} 1200`} stroke={INK} strokeWidth={8} />)}
    <Floor a="#8E5634" b="#6A3A22" />
    <ellipse cx={540} cy={FL + 60} rx={400} ry={70} fill="#FFE8B0" opacity={0.18} />
  </g>
)

// # a round number badge (1 / 2 / 3) above a container
export const NumBadge: React.FC<{ x: number; y: number; n: string; k: number; col?: string }> = ({ x, y, n, k, col = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k)}>
    <circle r={46} fill={col} stroke={INK} strokeWidth={7} />
    <text y={22} textAnchor="middle" fill={INK} style={BB(64)}>{n}</text>
  </g>
)

// # a thick arrow from x0 to x1 at y (drawn progressively, p 0..1)
export const Arrow: React.FC<{ x0: number; x1: number; y: number; p: number; col?: string }> = ({ x0, x1, y, p, col = '#FFE29A' }) => {
  const xe = x0 + (x1 - x0) * p
  return p <= 0 ? null : <g>
    <path d={`M${x0} ${y} H${xe}`} stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d={`M${x0} ${y} H${xe}`} stroke={col} strokeWidth={14} strokeLinecap="round" />
    {p > 0.8 && <path d={`M${xe - 24} ${y - 26} L${xe + 10} ${y} L${xe - 24} ${y + 26}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
  </g>
}

export { CREAM, GREEN, JAR, JARD, WALLETY, WALLETY2, BLUEBOX, BLUEBOX2, IN }
