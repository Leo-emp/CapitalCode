// ============================================================
// STORY SHORT (hotel resort fee) — NEW SETTINGS (owner 2026-12-05: "i dont want similar scenes … the setting has to change").
// Every shot that used to repeat a set (phone over the flat, 6 back-seat shots in a row, 11 gold-lobby shots) now has its OWN place:
// bedroom, kitchen, home desk, balcony, office, marble café table, cutting mat, hotel bed, marble desk, beach towel (backgrounds),
// and full shots: podium stage, sign pylon, manager's office, hotel entrance, pool-view desk, taxi on the boulevard, the dashboard,
// a calculator billboard, the red light between two hotel signs, a magic stage, a boardroom, a desert welcome sign, a newsstand,
// a rooftop, a plane cabin and the baggage carousel. Same palette + cast; full bodies; nothing covers a face.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { act, Cast, Shot, LightPool, Grade, Crowd, headTopOf, type At } from '../story/kit'
import {
  SW, SH, INK, CORAL, GOLD, TURQ, MINT, CREAM, RED, GREEN, GREY, BB, IN, Grad, Glow, rnd, SunsetSky, Mountains, Palm, Tower, ResortSkyline,
  AppCard, Phone, PotPalm, Cab, PriceTag, CashStack, CalcScreen, type HotelCard,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const ONE: HotelCard = { name: 'Sunset Palms', price: 129, fee: true, star: 4, pic: 'pool' }
const TWO: HotelCard = { name: 'Desert Rose', price: 159, star: 4, pic: 'tower' }
const MORE: HotelCard[] = [{ name: 'Golden Mirage', price: 189, fee: true, star: 5, pic: 'gold' }, { name: 'Palm Court', price: 205, star: 4, pic: 'palm' }]

const Label: React.FC<{ x: number; y: number; text: string; o?: number; c?: string; bg?: string; size?: number }> = ({ x, y, text, o = 1, c = INK, bg = '#FFFFFF', size = 40 }) => (
  <g opacity={o} transform={`translate(${x} ${y})`}><rect x={-text.length * size * 0.27 - 24} y={-size * 0.85} width={text.length * size * 0.54 + 48} height={size * 1.3} rx={size * 0.65} fill={bg} stroke={INK} strokeWidth={4} />
    <text y={size * 0.2} textAnchor="middle" fill={c} style={BB(size, 2)}>{text}</text></g>
)
const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; r?: number }> = ({ x, y, t, c = GOLD, r = 140 }) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2, d = lerp(r * 0.3, r, t)
    return <path key={k} d={`M${x + Math.cos(a) * d * 0.6} ${y + Math.sin(a) * d * 0.6} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d}`} stroke={c} strokeWidth={10} strokeLinecap="round" /> })}</g>
)
const Suitcase: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = CORAL, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-60} y={-170} width={120} height={160} rx={18} fill={c} stroke={INK} strokeWidth={5} /><path d="M-30 -170 V-230 H30 V-170" stroke={INK} strokeWidth={8} fill="none" />
    <path d="M-60 -120 H60 M-60 -70 H60" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} /><circle cx={-40} cy={-4} r={10} fill={INK} /><circle cx={40} cy={-4} r={10} fill={INK} /></g>
)
const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 0 L50 0 L40 -110 L-40 -110 Z" fill="#E8735A" stroke={INK} strokeWidth={5} />{[-60, -20, 20, 60].map((a, k) => <path key={k} transform={`translate(0 -110) rotate(${a})`} d="M0 0 Q30 -120 0 -220 Q-30 -120 0 0 Z" fill={k % 2 ? '#3EB07A' : '#2E9A6A'} stroke={INK} strokeWidth={4} />)}</g>
)
// # a window onto a city at night/dusk (clip-safe: clip in outer space)
const CityWindow: React.FC<{ id: string; x: number; y: number; w: number; h: number; tone?: 'dusk' | 'sunset' | 'day' | 'morning'; frame?: string }> = ({ id, x, y, w, h, tone = 'dusk', frame = '#FFFFFF' }) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={10} fill={frame} stroke={INK} strokeWidth={6} />
    <defs><clipPath id={`${id}-cw`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id}-cw)`}>
      <g transform={`translate(${x} ${y}) scale(${w / 1080} ${h / 900})`}><SunsetSky id={`${id}-cs`} h={900} sunX={760} sunY={560} tone={tone} /><Mountains y={620} c1="#A86A8A" c2="#8A5A7A" />
        <g transform="translate(540 900) scale(0.8) translate(-540 -900)"><ResortSkyline y={900} lit={tone === 'day' ? 0.15 : 0.85} signs /></g></g>
    </g>
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={frame} strokeWidth={10} />
  </g>
)
// # floor with planks / tiles
const Floor: React.FC<{ y: number; c?: string; c2?: string; tiles?: boolean }> = ({ y, c = '#B8744A', c2 = '#9A5E3A', tiles }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={c} />
    {tiles ? Array.from({ length: 13 }, (_, k) => <path key={k} d={`M${540 + (k - 6) * 70} ${y} L${540 + (k - 6) * 240} ${SH}`} stroke={c2} strokeWidth={3} />)
      : Array.from({ length: 7 }, (_, k) => <rect key={k} x={0} y={y + 30 + k * k * 10 + k * 30} width={SW} height={4} fill={c2} />)}</g>
)

// ============================================================ BACKGROUNDS for the phone shots (the phone + hand stay in ht.tsx)

// # your bedroom at night: navy wall, moon window, headboard + pillows + blanket, bedside lamp glow, alarm clock 1:12, plant
export const Bedroom: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#2E2A5A" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={0} width={46} height={1300} fill="#34306A" />)}
    <g transform="translate(540 120)"><rect x={-300} y={0} width={600} height={420} rx={14} fill="#1E1A40" stroke="#C8B8E8" strokeWidth={10} />
      {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={-280 + rnd(k, 2) * 560} cy={20 + rnd(k, 5) * 240} r={2 + (k % 3)} fill="#FFFFFF" opacity={0.8} />)}
      <circle cx={170} cy={110} r={60} fill="#FFF4C8" /><circle cx={195} cy={95} r={52} fill="#1E1A40" />
      <g transform="translate(-540 -120)"><g transform="translate(540 540) scale(0.55) translate(-540 -900)"><ResortSkyline y={900} lit={0.9} signs={false} /></g></g>
      <path d="M0 0 V420 M-300 210 H300" stroke="#C8B8E8" strokeWidth={8} /></g>
    {/* # headboard + bed */}
    <rect x={60} y={1080} width={960} height={260} rx={40} fill="#6A4AA0" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={100 + k * 230} y={1110} width={190} height={200} rx={24} fill="#7A5AB0" stroke="#5A3A90" strokeWidth={4} />)}
    <rect x={20} y={1300} width={1040} height={620} rx={30} fill="#F2EEF6" stroke={INK} strokeWidth={6} />
    <path d="M20 1500 Q300 1440 540 1520 T1060 1480 V1920 H20 Z" fill="#9A80CC" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${60 + k * 170} 1560 l60 360`} stroke="#B8A0E0" strokeWidth={8} opacity={0.6} />)}
    {/* # bedside table + lamp + alarm clock */}
    <g transform="translate(140 1080)"><Glow id={`${id}-lamp`} x={0} y={-120} r={360} c="#FFD88A" o={0.55} />
      <path d="M-60 -160 L60 -160 L40 -260 L-40 -260 Z" fill="#FFE2A0" stroke={INK} strokeWidth={5} /><rect x={-8} y={-160} width={16} height={100} fill={INK} />
      <rect x={-90} y={-60} width={180} height={60} rx={10} fill="#8A5A34" stroke={INK} strokeWidth={5} /></g>
    <g transform="translate(930 1050)"><rect x={-80} y={-50} width={160} height={70} rx={14} fill="#2A2E36" stroke={INK} strokeWidth={5} /><text y={8} textAnchor="middle" fill={RED} style={BB(52, 4)}>1:12</text></g>
    <Plant x={1010} y={1080} s={0.7} />
    <Glow id={`${id}-ph`} x={540} y={900} r={620} c="#9ADCF6" o={0.25} />
  </g>
)

// # your kitchen in the evening: tiled splash, upper cabinets, fridge with magnets, window, hanging lamps, bar table with laptop
export const Kitchen: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={1500} fill="#FFF2DC" />
    {Array.from({ length: 10 }, (_, r) => Array.from({ length: 14 }, (_, k) => <rect key={`${r}-${k}`} x={k * 80 + (r % 2) * 40 - 40} y={600 + r * 50} width={76} height={46} rx={4} fill={r % 3 === 0 && k % 4 === 1 ? MINT : '#FFFFFF'} stroke="#E8D8C0" strokeWidth={2} />))}
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={30 + k * 210} y={140} width={190} height={330} rx={10} fill="#5ABFB0" stroke={INK} strokeWidth={5} /><rect x={110 + k * 210} y={420} width={30} height={10} rx={5} fill={GOLD} /></g>)}
    <CityWindow id={`${id}-w`} x={500} y={560} w={330} h={260} tone="dusk" />
    {/* # fridge with magnets + a Vegas postcard */}
    <g transform="translate(990 1500)"><rect x={-110} y={-1120} width={220} height={1120} rx={20} fill="#E8EEF2" stroke={INK} strokeWidth={6} /><path d="M-110 -720 H110" stroke={INK} strokeWidth={5} /><rect x={-90} y={-860} width={14} height={110} rx={6} fill="#9AA4AE" /><rect x={-90} y={-660} width={14} height={160} rx={6} fill="#9AA4AE" />
      <g transform="translate(20 -980) rotate(-6)"><rect x={-60} y={-44} width={120} height={88} fill={CORAL} stroke={INK} strokeWidth={3} /><text y={10} textAnchor="middle" fill="#FFFFFF" style={BB(30, 2)}>VEGAS</text></g>
      {[[-40, -560, TURQ], [40, -520, GOLD], [0, -440, RED]].map(([x, y, c], k) => <circle key={k} cx={x as number} cy={y as number} r={16} fill={c as string} stroke={INK} strokeWidth={3} />)}</g>
    {/* # hanging lamps */}
    {[260, 680].map((x, k) => <g key={k}><path d={`M${x} 0 V180`} stroke={INK} strokeWidth={4} /><path d={`M${x - 70} 250 Q${x} 150 ${x + 70} 250 Z`} fill={GOLD} stroke={INK} strokeWidth={5} /><Glow id={`${id}-hl${k}`} x={x} y={300} r={260} c="#FFE8A8" o={0.5} /></g>)}
    {/* # counter along the back wall with a kettle, fruit bowl, toaster */}
    <rect x={0} y={1080} width={880} height={50} fill="#F2E2C8" stroke={INK} strokeWidth={5} /><rect x={0} y={1130} width={880} height={370} fill="#4AAFA0" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={20 + k * 215} y={1160} width={195} height={310} rx={8} fill="#5ABFB0" stroke="#3A8F80" strokeWidth={3} />)}
    <g transform="translate(120 1080)"><path d="M-50 0 Q-60 -90 0 -100 Q60 -90 50 0 Z" fill={CORAL} stroke={INK} strokeWidth={5} /><path d="M50 -60 q30 0 30 30" stroke={INK} strokeWidth={6} fill="none" /></g>
    <g transform="translate(380 1080)"><path d="M-80 0 Q0 60 80 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />{[[-40, -20, RED], [0, -34, GOLD], [36, -18, GREEN]].map(([x, y, c], k) => <circle key={k} cx={x as number} cy={y as number} r={24} fill={c as string} stroke={INK} strokeWidth={3} />)}</g>
    <Floor y={1500} c="#E8C89A" c2="#D8B482" tiles />
  </g>
)

// # your home desk at night: big window, desk lamp, monitor, cork board with Vegas photos, books, mug
export const HomeDesk: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#3A4A6A" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={0} width={4} height={1300} fill="#34425E" />)}
    <CityWindow id={`${id}-w`} x={80} y={110} w={560} h={480} tone="dusk" frame="#E8E2EE" />
    {/* # cork board with pinned photos + notes */}
    <g transform="translate(870 360)"><rect x={-160} y={-230} width={320} height={460} rx={10} fill="#C8925A" stroke={INK} strokeWidth={6} />
      {[[-80, -140, '#9ADCF6', -6], [70, -120, '#FFB8A0', 8], [-60, 40, '#FFE07A', 4], [70, 110, '#BFE8C8', -8]].map(([x, y, c, r], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-60} y={-60} width={120} height={120} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><rect x={-50} y={-50} width={100} height={80} fill={c as string} />{k === 0 && <Palm x={0} y={30} s={0.18} />}<circle cy={-58} r={8} fill={RED} /></g>)}</g>
    {/* # shelf with books */}
    <g transform="translate(360 760)"><rect x={-300} y={0} width={600} height={18} fill="#9A6234" stroke={INK} strokeWidth={4} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-290 + k * 44} y={-100 + (k % 3) * 12} width={38} height={100 - (k % 3) * 12} rx={4} fill={[CORAL, TURQ, GOLD, MINT, '#9A80CC'][k % 5]} stroke={INK} strokeWidth={3} />)}</g>
    {/* # desk + lamp + mug + keyboard */}
    <rect x={0} y={1300} width={SW} height={620} fill="#9A6234" /><rect x={0} y={1300} width={SW} height={30} fill="#B8804A" stroke={INK} strokeWidth={5} />
    <g transform="translate(140 1300)"><path d="M0 0 L-40 -200 L60 -300" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M30 -340 L140 -300 L90 -250 Z" fill={GOLD} stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={4} rx={60} ry={14} fill={INK} /><Glow id={`${id}-dl`} x={140} y={-220} r={300} c="#FFE2A0" o={0.5} /></g>
    <g transform="translate(980 1300)"><path d="M-50 0 L-50 -110 H50 V0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M50 -90 q36 0 36 36 t-36 36" stroke={INK} strokeWidth={6} fill="none" /><path d="M-20 -130 q10 -20 0 -40 M10 -130 q10 -20 0 -40" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.6} /></g>
  </g>
)

// # the balcony at dusk: railing, string lights, potted plants, folding chair, the city behind
export const Balcony: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <SunsetSky id={`${id}-s`} h={1400} sunX={800} sunY={900} tone="dusk" />
    <Mountains y={1000} c1="#A86A8A" c2="#8A5A7A" />
    <ResortSkyline y={1280} lit={0.85} />
    {/* # string lights swagging across the top */}
    {[0, 1].map((r) => <g key={r}><path d={`M-20 ${120 + r * 160} Q540 ${300 + r * 160} 1100 ${120 + r * 160}`} stroke={INK} strokeWidth={3} fill="none" />
      {Array.from({ length: 14 }, (_, k) => { const t = k / 13, x = lerp(-20, 1100, t), y = 120 + r * 160 + Math.sin(t * Math.PI) * 180
        return <g key={k}><circle cx={x} cy={y + 18} r={14} fill="#FFE8A0" /><Glow id={`${id}-b${r}-${k}`} x={x} y={y + 18} r={44} c="#FFE8A0" o={0.5} /></g> })}</g>)}
    {/* # floor tiles + railing */}
    <rect x={0} y={1280} width={SW} height={640} fill="#D8B8A0" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 160 - 100} 1280 L${k * 220 - 320} 1920`} stroke="#C8A088" strokeWidth={4} />)}
    <rect x={0} y={1100} width={SW} height={24} fill="#5A4A60" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 22 }, (_, k) => <rect key={k} x={k * 50 + 10} y={1124} width={10} height={160} fill="#5A4A60" />)}
    <rect x={0} y={1270} width={SW} height={20} fill="#5A4A60" />
    <Plant x={80} y={1500} s={1.0} /><Plant x={1000} y={1520} s={0.9} />
    <g transform="translate(860 1700)"><path d="M-80 0 L-40 -160 H60 L90 0 M-60 -80 H70" stroke="#C86A4A" strokeWidth={14} fill="none" strokeLinecap="round" /><rect x={-70} y={-170} width={150} height={30} rx={10} fill={TURQ} stroke={INK} strokeWidth={4} /></g>
  </g>
)

// # your office at lunch: monitors, sticky notes, a sandwich, a colleague's plant, window with day skyline
export const Office: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#E8F0F4" />
    <CityWindow id={`${id}-w`} x={40} y={80} w={1000} h={560} tone="day" frame="#C8D4DC" />
    <rect x={0} y={700} width={SW} height={30} fill="#C8D4DC" />
    {/* # two monitors with spreadsheets */}
    {[220, 860].map((x, k) => <g key={k} transform={`translate(${x} 980)`}><rect x={-190} y={-200} width={380} height={240} rx={12} fill="#2A2E36" stroke={INK} strokeWidth={5} /><rect x={-176} y={-186} width={352} height={212} rx={4} fill="#F6F8FA" />
      {Array.from({ length: 6 }, (_, r) => <rect key={r} x={-160} y={-170 + r * 32} width={320} height={22} fill={r === 0 ? '#9ADCF6' : r % 2 ? '#FFFFFF' : '#EEF2F4'} stroke="#D8E0E4" strokeWidth={2} />)}
      <rect x={-20} y={40} width={40} height={80} fill="#5A6672" /><rect x={-80} y={116} width={160} height={16} rx={6} fill="#5A6672" />
      {k === 1 && [[-150, -230, GOLD], [-60, -236, MINT], [40, -230, '#FFB8C8']].map(([sx, sy, c], j) => <rect key={j} x={sx as number} y={sy as number} width={70} height={60} fill={c as string} stroke={INK} strokeWidth={2} transform={`rotate(${j * 4 - 4} ${sx} ${sy})`} />)}</g>)}
    <rect x={0} y={1120} width={SW} height={800} fill="#C8A57A" /><rect x={0} y={1120} width={SW} height={30} fill="#D8B88A" stroke={INK} strokeWidth={5} />
    {/* # lunch: sandwich on a plate + juice */}
    <g transform="translate(150 1700)"><ellipse rx={130} ry={50} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-80 -10 L60 -40 L80 0 L-60 20 Z" fill="#F2D29A" stroke={INK} strokeWidth={4} /><path d="M-70 -2 L66 -30" stroke={GREEN} strokeWidth={8} /></g>
    <g transform="translate(940 1700)"><rect x={-40} y={-140} width={80} height={140} rx={10} fill="#FFB060" stroke={INK} strokeWidth={5} /><path d="M10 -140 L40 -210" stroke={RED} strokeWidth={8} /></g>
    <Plant x={1020} y={1120} s={0.8} />
  </g>
)

// # a white marble café table (top-down): espresso, croissant on a plate, sugar packets, a city map, sunglasses
export const MarbleTable: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#F4F2F0" />
    {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${rnd(k, 1) * 1080} ${rnd(k, 2) * 1920} q${80 + rnd(k, 3) * 120} ${40 - rnd(k, 4) * 80} ${200 + rnd(k, 5) * 160} ${rnd(k, 6) * 100 - 50} t${120} ${60}`} stroke="#D8D2D8" strokeWidth={3 + (k % 3)} fill="none" />)}
    <LightPool id={`${id}-l`} x={540} y={900} rx={620} ry={760} color="#FFFFFF" o={0.5} />
    <g transform="translate(150 260)"><circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle r={44} fill="#5A3020" /><path d="M14 -10 q10 -6 18 0" stroke="#C89A6A" strokeWidth={4} fill="none" /></g>
    <g transform="translate(920 300) rotate(20)"><ellipse rx={150} ry={100} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-100 10 Q-60 -70 0 -60 Q60 -70 100 10 Q60 40 0 30 Q-60 40 -100 10 Z" fill="#E8A850" stroke={INK} strokeWidth={4} />{[-50, 0, 50].map((x) => <path key={x} d={`M${x} -60 Q${x + 10} -10 ${x} 30`} stroke="#C8863A" strokeWidth={4} fill="none" />)}</g>
    {[[60, 1100, CORAL], [100, 1180, '#FFFFFF'], [40, 1260, GOLD]].map(([x, y, c], k) => <rect key={k} x={x as number} y={y as number} width={110} height={50} rx={6} fill={c as string} stroke={INK} strokeWidth={3} transform={`rotate(${k * 12 - 10} ${x} ${y})`} />)}
    <g transform="translate(920 1720) rotate(-8)"><rect x={-170} y={-130} width={340} height={260} fill="#F6E8C8" stroke={INK} strokeWidth={4} /><path d="M-150 -20 Q-50 -60 40 -10 T160 10" stroke="#9ADCF6" strokeWidth={12} fill="none" /><path d="M-70 -130 V130 M60 -130 V130" stroke="#E0C8A0" strokeWidth={5} /></g>
    <g transform="translate(170 1760) rotate(16)"><circle cx={-50} r={40} fill="#2A2E36" stroke={INK} strokeWidth={5} /><circle cx={50} r={40} fill="#2A2E36" stroke={INK} strokeWidth={5} /><path d="M-12 -6 Q0 -16 12 -6 M-90 -10 L-150 -40 M90 -10 L150 -40" stroke={INK} strokeWidth={6} fill="none" /></g>
  </g>
)

// # a green craft cutting mat with a grid (top-down): ruler, tape roll, pencil
export const CuttingMat: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#C8A57A" />
    <rect x={40} y={120} width={1000} height={1680} rx={20} fill="#2E8A6A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 21 }, (_, k) => <path key={k} d={`M${40 + k * 50} 120 V1800`} stroke="#5AB08A" strokeWidth={k % 5 === 0 ? 4 : 2} opacity={0.7} />)}
    {Array.from({ length: 34 }, (_, k) => <path key={`h${k}`} d={`M40 ${120 + k * 50} H1040`} stroke="#5AB08A" strokeWidth={k % 5 === 0 ? 4 : 2} opacity={0.7} />)}
    <LightPool id={`${id}-l`} x={540} y={900} rx={620} ry={700} color="#FFF4D0" o={0.3} />
    <g transform="translate(200 1600) rotate(-20)"><rect x={-260} y={-30} width={520} height={60} rx={6} fill="#E8EEF2" stroke={INK} strokeWidth={4} />{Array.from({ length: 26 }, (_, k) => <path key={k} d={`M${-250 + k * 20} -30 v${k % 5 ? 14 : 26}`} stroke={INK} strokeWidth={2} />)}</g>
    <g transform="translate(900 1640)"><circle r={80} fill={GOLD} stroke={INK} strokeWidth={5} /><circle r={40} fill="#C8A57A" stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(150 300) rotate(30)"><rect x={-12} y={-150} width={24} height={260} rx={6} fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M-12 110 L0 150 L12 110 Z" fill="#F2D29A" stroke={INK} strokeWidth={3} /></g>
  </g>
)

// # the hotel bed seen from above: white sheets, two pillows, a towel swan, a chocolate on the pillow
export const BedTop: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#8A5A3A" />
    <rect x={40} y={60} width={1000} height={1800} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M60 ${300 + k * 180} Q540 ${260 + k * 180 + (k % 2) * 40} 1020 ${310 + k * 180}`} stroke="#E8E2EE" strokeWidth={6} fill="none" />)}
    <rect x={40} y={1300} width={1000} height={560} rx={30} fill={TURQ} stroke={INK} strokeWidth={5} opacity={0.9} /><path d="M40 1360 H1040" stroke="#FFFFFF" strokeWidth={10} />
    {[290, 790].map((x) => <rect key={x} x={x - 200} y={100} width={400} height={200} rx={60} fill="#F6F2FA" stroke={INK} strokeWidth={5} />)}
    <g transform="translate(790 200)"><rect x={-40} y={-20} width={80} height={40} rx={8} fill="#6A3A22" stroke={INK} strokeWidth={3} /><rect x={-40} y={-20} width={80} height={14} fill={GOLD} /></g>
    {/* # towel swan */}
    <g transform="translate(220 1600)"><path d="M-100 40 Q-110 -40 0 -30 Q110 -40 100 40 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M20 -30 Q60 -120 20 -160 Q0 -170 -10 -150" fill="none" stroke={INK} strokeWidth={22} /><path d="M20 -30 Q60 -120 20 -160 Q0 -170 -10 -150" fill="none" stroke="#FFFFFF" strokeWidth={14} /><path d="M-14 -152 l-20 8" stroke={CORAL} strokeWidth={8} /></g>
    <LightPool id={`${id}-l`} x={540} y={900} rx={600} ry={700} color="#FFF4D0" o={0.3} />
  </g>
)

// # white-and-grey marble desk (top-down) for "not quite": a hotel notepad, pen, a plant leaf
export const MarbleDesk: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#E4E2E8" />
    {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M${rnd(k, 7) * 1080} ${rnd(k, 8) * 1920} q${60 + rnd(k, 9) * 140} ${50 - rnd(k, 3) * 100} ${180 + rnd(k, 1) * 200} ${rnd(k, 2) * 120 - 60} t${140} ${70}`} stroke="#B8B4C0" strokeWidth={2 + (k % 4)} fill="none" />)}
    <LightPool id={`${id}-l`} x={540} y={900} rx={620} ry={700} color="#FFFFFF" o={0.5} />
    <g transform="translate(980 180) rotate(30)"><path d="M0 0 Q80 -60 160 0 Q80 60 0 0 Z" fill="#3EA86A" stroke={INK} strokeWidth={4} /><path d="M0 0 H160" stroke="#2E8A5A" strokeWidth={4} /></g>
  </g>
)

// # a striped beach towel on sand (top-down): sunscreen, flip-flops, sunglasses, a shell
export const TowelTop: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#F2D8A8" />
    {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={rnd(k, 4) * 1080} cy={rnd(k, 6) * 1920} r={3} fill="#D8B880" />)}
    <g transform="rotate(-4 540 960)"><rect x={90} y={80} width={900} height={1760} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={90} y={80 + k * 160} width={900} height={80} fill={[CORAL, TURQ, GOLD][k % 3]} />)}
      {Array.from({ length: 18 }, (_, k) => <path key={`f${k}`} d={`M${100 + k * 50} 1840 v30`} stroke={INK} strokeWidth={4} />)}</g>
    <g transform="translate(70 600) rotate(-20)"><rect x={-40} y={-120} width={80} height={240} rx={30} fill="#FFE07A" stroke={INK} strokeWidth={5} /><rect x={-24} y={-150} width={48} height={40} rx={8} fill={CORAL} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fill={CORAL} style={BB(30, 2)} transform="rotate(-90)">SPF 50</text></g>
    {[[960, 1500, 10], [1020, 1620, -14]].map(([x, y, r], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={50} ry={110} fill={TURQ} stroke={INK} strokeWidth={5} /><path d="M-30 -60 Q0 -20 30 -60" stroke={INK} strokeWidth={6} fill="none" /></g>)}
    <g transform="translate(1010 420) rotate(70)"><path d="M-60 0 Q0 -90 60 0 Q0 30 -60 0 Z" fill="#FFB8C8" stroke={INK} strokeWidth={4} />{[-30, 0, 30].map((x) => <path key={x} d={`M${x} 10 L${x * 0.3} -60`} stroke={INK} strokeWidth={3} />)}</g>
    <LightPool id={`${id}-l`} x={540} y={900} rx={620} ry={700} color="#FFFFFF" o={0.35} />
  </g>
)

// ============================================================ FULL SHOTS

// # "it was at the top": a stage with three podiums; the $129 hotel card stands on #1 under a spotlight with a crown, $159 on #2
export const Podium: React.FC<{ f: number; t: { at: number; top: number } }> = ({ f, t }) => {
  const rise = easeOut(span(f, t.at, t.at + 18)), crown = on(f, t.top - 4, 8)
  const card = (cd: HotelCard, x: number, y: number, s: number, hi: number) => <g transform={`translate(${x} ${y}) scale(${s}) translate(-256 -115)`}><AppCard x={0} y={0} w={512} card={cd} hi={hi} feeO={0.9} /></g>
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, t.at, t.top + 20))) }}>
    <rect width={SW} height={SH} fill="#3A1A4A" />
    {/* # red curtains + pelmet */}
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 95} 0 Q${k * 95 + 48} 700 ${k * 95} 1400 H${k * 95 + 95} Q${k * 95 + 48} 700 ${k * 95 + 95} 0 Z`} fill={k % 2 ? '#B8283A' : '#A0202E'} />)}
    <path d="M0 0 H1080 V140 Q810 220 540 140 Q270 220 0 140 Z" fill="#8A1A2A" stroke={GOLD} strokeWidth={8} />
    {/* # spotlight cones */}
    <path d="M540 0 L300 1400 H780 Z" fill="#FFF4C8" opacity={0.22} /><path d="M120 0 L60 1400 H360 Z" fill="#FFF4C8" opacity={0.1} /><path d="M960 0 L720 1400 H1020 Z" fill="#FFF4C8" opacity={0.1} />
    {/* # stage floor */}
    <rect y={1400} width={SW} height={520} fill="#6A3A22" />{Array.from({ length: 8 }, (_, k) => <rect key={k} y={1430 + k * 60} width={SW} height={4} fill="#5A2E1A" />)}
    <rect y={1380} width={SW} height={30} fill={GOLD} stroke={INK} strokeWidth={4} />
    {/* # podiums */}
    {[[540, 1400, 360, '1', GOLD], [200, 1400, 240, '2', '#D8D8E0'], [880, 1400, 170, '3', '#E8A878']].map(([x, y, h, n, c], k) => <g key={k} transform={`translate(${x} ${y})`}>
      <rect x={-150} y={-(h as number) * rise} width={300} height={(h as number) * rise} fill={c as string} stroke={INK} strokeWidth={6} /><text y={-(h as number) * rise + 120} textAnchor="middle" fill={INK} style={BB(110)}>{n as string}</text></g>)}
    {card(ONE, 540, 1400 - 360 * rise - 110, 0.75, crown)}
    {card(TWO, 180, 1400 - 240 * rise - 90, 0.55, 0)}
    {card(MORE[0], 900, 1400 - 170 * rise - 90, 0.55, 0)}
    <g opacity={crown} transform={`translate(540 ${1400 - 360 * rise - 250 - 20 * (1 - crown)})`}><path d="M-90 40 L-104 -60 L-46 -14 L0 -90 L46 -14 L104 -60 L90 40 Z" fill={GOLD} stroke={INK} strokeWidth={6} />{[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={20} r={10} fill={RED} />)}</g>
    <Sparkle x={540} y={800} t={clamp01((f - t.top) / 14)} r={260} />
    <Crowd n={9} x0={60} x1={1020} y={1930} s={1.15} />
    <Label x={540} y={1800} text="TOP OF THE LIST" o={on(f, t.top, 8)} bg={GOLD} size={52} />
    <Grade id="ps-g" tint="#FFC880" tintO={0.05} vig={0.45} />
  </Shot>
}


// # "so it was lower down": a tall roadside pylon of hotel signs at dusk; Sunset Palms $129 on top, Desert Rose $159 lower down
export const Pylon: React.FC<{ f: number; t: { at: number; lower: number } }> = ({ f, t }) => {
  const signs: [string, string, string][] = [['SUNSET PALMS', '$129', CORAL], ['DESERT ROSE', '$159', GREEN], ['GOLDEN MIRAGE', '$189', GOLD], ['PALM COURT', '$205', '#9A80CC']]
  return <Shot cam={{ x: 540, y: lerp(700, 860, easeInOut(span(f, t.at, t.lower + 10))), z: 1.12 }}>
    <SunsetSky id="py" h={1500} sunX={860} sunY={1250} tone="dusk" />
    <Mountains y={1300} c1="#A86A8A" c2="#8A5A7A" />
    <g transform="translate(540 1500) scale(0.6) translate(-540 -1500)"><ResortSkyline y={1500} lit={0.8} signs={false} /></g>
    <rect x={0} y={1400} width={SW} height={150} fill="#E8B88A" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={1440} width={110} height={70} rx={8} fill="#F6D2A8" stroke="#D8A878" strokeWidth={3} />)}
    <rect x={500} y={300} width={80} height={1260} fill="#9A90A0" stroke={INK} strokeWidth={5} />
    {signs.map(([n, p, c], k) => <g key={k} transform={`translate(540 ${360 + k * 270})`}>
      <rect x={-330} y={-100} width={660} height={200} rx={24} fill={INK} stroke={c} strokeWidth={10} />
      {Array.from({ length: 18 }, (_, j) => <circle key={j} cx={-310 + j * 36.5} cy={-84} r={6} fill={j % 2 ? c : '#FFFFFF'} />)}
      <text x={-290} y={10} fill={c} style={BB(54, 3)}>{n}</text><text x={300} y={60} textAnchor="end" fill="#FFFFFF" style={BB(120)}>{p}</text>
      <text x={-290} y={70} fill="#FFFFFF" style={BB(40, 2)} opacity={0.7}>{`#${k + 1}`}</text></g>)}
    {/* # Desert Rose is really #2 cheapest but shows lower: a red down-arrow pulses beside it */}
    <g opacity={on(f, t.lower - 4, 8)} transform={`translate(950 ${630 + Math.sin((f - t.lower) / 5) * 10})`}><path d="M0 -90 V60 M-50 10 L0 60 L50 10" stroke={RED} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    <rect y={1540} width={SW} height={380} fill="#4A3E56" /><rect y={1540} width={SW} height={30} fill="#E8B88A" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 240 + 40} y={1760} width={130} height={14} rx={7} fill="#FFE6A8" opacity={0.8} />)}
    <Palm x={120} y={1560} s={1.1} /><Palm x={980} y={1560} s={1.0} lean={-6} />
    <Cab x={300} y={1680} s={0.9} />
    <Grade id="py-g" tint="#FF9AC0" tintO={0.04} vig={0.42} />
  </Shot>
}

// # "Hotels know it": the manager's office at night — the clerk at a big desk, a revenue chart, the city behind, a safe
export const ManagerOffice: React.FC<{ f: number; t: { at: number; know: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: lerp(1000, 960, easeInOut(span(f, t.at, t.at + 50))), z: 1.04 }}>
    <rect width={SW} height={SH} fill="#5A2E3A" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130} y={0} width={60} height={1400} fill="#64343F" />)}
    <CityWindow id="mo" x={110} y={100} w={860} h={620} tone="dusk" frame="#C8963A" />
    {/* # framed chart + safe + bookcase */}
    <g transform="translate(170 900)"><rect x={-120} y={-90} width={240} height={180} fill="#FFFFFF" stroke={GOLD} strokeWidth={10} /><path d="M-90 60 L-40 20 L10 30 L60 -30 L90 -60" stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" /><text x={-100} y={-50} fill={INK} style={BB(28, 2)}>FEES</text></g>
    <g transform="translate(920 1080)"><rect x={-110} y={-180} width={220} height={260} rx={12} fill="#5A6672" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-50} r={50} fill="#9AA4AE" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 -50 L${Math.cos(k * 0.785) * 40} ${-50 + Math.sin(k * 0.785) * 40}`} stroke={INK} strokeWidth={3} />)}<rect x={60} y={-80} width={16} height={60} rx={6} fill={GOLD} /></g>
    <Cast who="htClerk" pose={act(f, [[t.at, 'phone', 'smiling'], [t.know, 'pointUp', 'smug']])} at={P(540, 1480, 1.0)} f={f} />
    {/* # big desk in front: green lamp, cash stack, name plate, papers */}
    <rect x={120} y={1420} width={840} height={60} rx={10} fill="#7A4424" stroke={INK} strokeWidth={6} /><rect x={160} y={1480} width={760} height={440} fill="#6A3A1E" stroke={INK} strokeWidth={6} />
    {[0, 1].map((k) => <rect key={k} x={200 + k * 400} y={1520} width={300} height={360} rx={10} fill="#7A4424" stroke="#5A2E14" strokeWidth={4} />)}
    <g transform="translate(240 1420)"><path d="M-60 0 L-30 -80 H30 L60 0 Z" fill="#2E8A5A" stroke={INK} strokeWidth={4} /><rect x={-6} y={-130} width={12} height={50} fill={GOLD} /><Glow id="mo-lamp" x={0} y={-20} r={160} c="#FFE8A0" o={0.5} /></g>
    <CashStack x={820} y={1410} n={6} s={0.8} />
    <g transform="translate(560 1440)"><rect x={-110} y={-26} width={220} height={40} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={2} textAnchor="middle" fill={INK} style={BB(28, 2)}>MANAGER</text></g>
    <Grade id="mo-g" tint="#FFC870" tintO={0.05} vig={0.45} />
  </Shot>
)

// # "Last morning. Checkout.": outside the hotel — revolving door, valet stand, luggage cart, palms; you two walk out with suitcases
export const Entrance: React.FC<{ f: number; t: { at: number; checkout: number } }> = ({ f, t }) => {
  const walk = easeInOut(span(f, t.at, t.at + 60))
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <SunsetSky id="en" h={1300} sunX={220} sunY={420} tone="morning" />
    <Tower x={60} y={1340} w={960} h={1100} c="#FFE2C0" c2="#F2C8A0" crown="arch" lit={0.1} win="#9ADCF6" sign="SUNSET PALMS" signC={CORAL} />
    {/* # porte-cochère + revolving door */}
    <g transform="translate(540 1340)"><rect x={-420} y={-520} width={840} height={70} rx={14} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={-472} textAnchor="middle" fill={INK} style={BB(48, 8)}>SUNSET PALMS</text>
      {[-380, 380].map((x) => <rect key={x} x={x - 20} y={-450} width={40} height={450} fill="#F2C060" stroke={INK} strokeWidth={5} />)}
      <rect x={-150} y={-360} width={300} height={360} fill="#BFE4F6" stroke={INK} strokeWidth={6} /><path d="M0 -360 V0 M-150 -180 H150" stroke={INK} strokeWidth={5} />
      <path d="M-120 -330 L-20 -30" stroke="#FFFFFF" strokeWidth={20} opacity={0.5} /></g>
    {/* # red carpet + valet stand + luggage cart */}
    <rect y={1340} width={SW} height={580} fill="#E8E2EE" /><path d="M420 1340 H660 L760 1920 H320 Z" fill="#C8283A" />
    <g transform="translate(150 1560)"><rect x={-60} y={-160} width={120} height={160} rx={8} fill="#8A5A34" stroke={INK} strokeWidth={5} /><rect x={-70} y={-180} width={140} height={30} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={-80} textAnchor="middle" fill="#FFFFFF" style={BB(30, 2)}>VALET</text></g>
    <g transform="translate(920 1640)"><rect x={-100} y={-10} width={200} height={20} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M-90 -10 V-260 Q0 -320 90 -260 V-10" stroke={GOLD} strokeWidth={10} fill="none" /><Suitcase x={-30} y={-14} s={0.7} c="#9A80CC" /><Suitcase x={50} y={-14} s={0.6} c={GOLD} /><circle cx={-80} cy={24} r={16} fill={INK} /><circle cx={80} cy={24} r={16} fill={INK} /></g>
    <PotPalm x={40} y={1400} s={1.2} /><PotPalm x={1040} y={1400} s={1.2} />
    <Cast who="htFriend" pose={act(f, [[t.at, 'walkA', 'neutral', 'walkB', 14]])} at={P(lerp(380, 300, walk), lerp(1720, 1860, walk), 1.0)} f={f} />
    <Suitcase x={lerp(260, 180, walk)} y={lerp(1730, 1870, walk)} c={CORAL} />
    <Cast who="hero" pose={act(f, [[t.at, 'walkA', 'smiling', 'walkB', 14], [t.checkout + 10, 'idle', 'smiling']])} at={P(lerp(640, 680, walk), lerp(1740, 1890, walk), 1.05)} f={f} flip />
    <Suitcase x={lerp(780, 820, walk)} y={lerp(1750, 1900, walk)} c={TURQ} />
    <Label x={540} y={130} text="LAST MORNING" o={on(f, t.at, 8)} bg={CREAM} size={48} />
    <Grade id="en-g" tint="#FFE8C0" tintO={0.04} vig={0.34} />
  </Shot>
}

// # "But we never used the pool.": the side of the front desk in front of a glass wall onto the sunny pool
export const PoolWall: React.FC<{ f: number; t: { at: number; never: number; pool: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 1000, z: 1.06 }}>
    <rect width={SW} height={SH} fill="#FFF2DC" />
    {/* # glass wall: the pool deck outside */}
    <rect x={40} y={140} width={1000} height={1120} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <defs><clipPath id="pw-c"><rect x={56} y={156} width={968} height={1088} /></clipPath></defs>
    <g clipPath="url(#pw-c)">
      <SunsetSky id="pw-s" h={700} sunX={840} sunY={300} tone="day" />
      <rect y={620} width={SW} height={700} fill="#F6E2C0" />
      <path d="M100 760 H980 L1040 1100 H40 Z" fill={TURQ} stroke="#FFFFFF" strokeWidth={14} />
      {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${120 + (k % 2) * 40} ${800 + k * 60} q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />)}
      <Palm x={120} y={700} s={1.0} /><Palm x={960} y={700} s={0.9} lean={-6} />
      {[200, 520, 840].map((x, k) => <g key={k}><path d={`M${x} 1160 l-90 0 l40 -40 l120 0 Z`} fill={[CORAL, GOLD, MINT][k]} stroke={INK} strokeWidth={3} /></g>)}
    </g>
    {[380, 700].map((x) => <rect key={x} x={x - 8} y={140} width={16} height={1120} fill="#E8E2EE" stroke={INK} strokeWidth={3} />)}
    <text x={540} y={250} textAnchor="middle" fill={INK} style={BB(46, 10)} opacity={0.35}>POOL</text>
    {/* # the pool, never used: a red cross on the glass on "never" */}
    <g opacity={on(f, t.never, 10)}><path d="M260 640 L820 1060 M820 640 L260 1060" stroke={RED} strokeWidth={30} strokeLinecap="round" /></g>
    {/* # desk end + clerk */}
    <Cast who="htClerk" pose={act(f, [[t.at, 'idle', 'neutral'], [t.pool, 'armsCrossed', 'neutral']])} at={P(880, 1380, 0.9)} f={f} flip />
    <rect x={700} y={1260} width={380} height={60} rx={10} fill="#F2C060" stroke={INK} strokeWidth={6} /><rect x={720} y={1320} width={360} height={600} fill="#B8703E" stroke={INK} strokeWidth={6} />
    <rect y={1260} width={700} height={660} fill="#FFF6EA" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 140} 1260 L${k * 160 - 100} 1920`} stroke="#E8D2B0" strokeWidth={3} />)}
    <Cast who="htFriend" pose={act(f, [[t.at, 'nodA', 'worried', 'nodB', 14]])} at={P(140, 1880, 0.98)} f={f} />
    <Cast who="hero" pose={act(f, [[t.at, 'explain', 'angry'], [t.never, 'stop', 'angry'], [t.pool, 'point', 'angry']])} at={P(460, 1900, 1.08)} f={f} />
    <Grade id="pw-g" tint="#FFE8C0" tintO={0.04} vig={0.38} />
  </Shot>
)

// # "In the taxi, your friend does the maths": outside — the yellow cab glides down the palm boulevard; you two in the back window
export const TaxiStreet: React.FC<{ f: number; t: { at: number } }> = ({ f, t }) => {
  const sc = (f - t.at) * 9
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <SunsetSky id="ts" h={1300} sunX={820} sunY={380} tone="morning" />
    <Mountains y={1000} c1="#F2C0A8" c2="#E8A890" />
    <g transform={`translate(${-(sc % 1080)} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * 1080} 0)`}><ResortSkyline y={1240} lit={0.1} signs /></g>)}</g>
    <rect y={1240} width={SW} height={80} fill="#E8D2B0" stroke={INK} strokeWidth={4} />
    <g transform={`translate(${-((sc * 1.6) % 360)} 0)`}>{Array.from({ length: 5 }, (_, k) => <Palm key={k} x={k * 360} y={1260} s={1.0} />)}</g>
    <rect y={1320} width={SW} height={600} fill="#7A7088" />
    <g transform={`translate(${-((sc * 2.5) % 240)} 0)`}>{Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 240} y={1560} width={130} height={16} rx={8} fill="#FFFFFF" opacity={0.8} />)}</g>
    {/* # the cab, big; two heads in the back window (your blue jacket + friend's coral) */}
    <g transform="translate(540 1780) scale(2.0)">
      <ellipse cx={0} cy={6} rx={250} ry={22} fill="#000000" opacity={0.18} />
      <path d="M-240 -40 Q-240 -90 -190 -96 L-110 -100 L-60 -170 H90 L150 -100 L220 -92 Q250 -86 250 -40 V-20 H-240 Z" fill="#FFC83A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-50 -160 H20 V-104 H-96 Z" fill="#BFE4F6" stroke={INK} strokeWidth={3} /><path d="M36 -160 H84 L134 -104 H36 Z" fill="#BFE4F6" stroke={INK} strokeWidth={3} />
      <g><circle cx={-40} cy={-126} r={16} fill="#C8906A" stroke={INK} strokeWidth={2} /><path d="M-56 -132 Q-40 -150 -24 -132" fill="#3A2A20" /><rect x={-54} y={-112} width={28} height={10} fill="#F06A4A" /></g>
      <g><circle cx={-2} cy={-126} r={16} fill="#7A5A44" stroke={INK} strokeWidth={2} /><path d="M-18 -134 Q-2 -152 14 -134" fill="#1E3A8A" /><rect x={-16} y={-112} width={28} height={10} fill="#2B8FE0" /></g>
      <g><circle cx={70} cy={-126} r={15} fill="#5A3A28" stroke={INK} strokeWidth={2} /><rect x={60} y={-145} width={22} height={8} fill={INK} /></g>
      <rect x={-30} y={-200} width={80} height={30} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><text x={10} y={-177} textAnchor="middle" fill={INK} style={BB(24, 2)}>TAXI</text>
      <path d="M-240 -56 H250" stroke={INK} strokeWidth={2} strokeDasharray="14 10" opacity={0.5} />
      {[-150, 150].map((wx) => <g key={wx} transform={`translate(${wx} -16) rotate(${(f - t.at) * 20})`}><circle r={50} fill="#2A2430" stroke={INK} strokeWidth={4} /><circle r={22} fill="#C8C8D0" /><path d="M-22 0 H22" stroke={INK} strokeWidth={4} /></g>)}
    </g>
    {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${30 + k * 30} ${1500 + k * 40} h${-80 - k * 20}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
    <Grade id="ts-g" tint="#FFE0B0" tintO={0.04} vig={0.34} />
  </Shot>
}

// # "That's one seventy one a night": from the front seat — dashboard, meter, the road ahead; your friend's hand holds the phone out between the seats
export const Dashboard: React.FC<{ f: number; t: { at: number; night: number } }> = ({ f, t }) => {
  const sc = (f - t.at) * 6
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    {/* # windshield view */}
    <SunsetSky id="db" h={1100} sunX={540} sunY={420} tone="morning" />
    <Mountains y={760} c1="#F2C0A8" c2="#E8A890" />
    <path d="M540 760 L-200 1300 H1280 Z" fill="#8A7E94" /><path d="M540 760 L-200 1300" stroke="#E8D2B0" strokeWidth={10} /><path d="M540 760 L1280 1300" stroke="#E8D2B0" strokeWidth={10} />
    {Array.from({ length: 5 }, (_, k) => { const d = ((k * 0.2 + (sc / 600)) % 1), y = 770 + d * d * 540; return <rect key={k} x={540 - 4 - d * 20} y={y} width={8 + d * 40} height={10 + d * 50} fill="#FFFFFF" opacity={0.9} /> })}
    <g transform="translate(540 760) scale(0.3) translate(-540 -900)"><ResortSkyline y={900} lit={0.1} signs={false} /></g>
    {/* # car frame: roof, pillars, rear-view mirror with a hanging palm tree */}
    <path d="M0 0 H1080 V180 Q540 120 0 180 Z" fill="#3A3040" /><path d="M0 0 L120 1300 H0 Z M1080 0 L960 1300 H1080 Z" fill="#3A3040" />
    <g transform="translate(540 200)"><rect x={-130} y={-20} width={260} height={70} rx={20} fill="#2A2430" stroke={INK} strokeWidth={4} /><rect x={-116} y={-8} width={232} height={46} rx={14} fill="#9AB8D0" /><path d="M0 50 V140" stroke={INK} strokeWidth={4} />
      <g transform={`translate(0 170) rotate(${Math.sin((f - t.at) / 6) * 10})`}><path d="M0 -30 L-30 30 H30 Z" fill={GREEN} stroke={INK} strokeWidth={3} /></g></g>
    {/* # dashboard + meter */}
    <path d="M0 1240 Q540 1160 1080 1240 V1920 H0 Z" fill="#2A2430" stroke={INK} strokeWidth={6} />
    <g transform="translate(830 1330)"><rect x={-150} y={-60} width={300} height={110} rx={14} fill="#1A161E" stroke={GOLD} strokeWidth={5} /><text x={130} y={20} textAnchor="end" fill={RED} style={BB(80)}>{`$${(14 + Math.floor((f - t.at) / 10) * 0.5).toFixed(2)}`}</text><text x={-130} y={-24} fill={GOLD} style={BB(24, 2)}>FARE</text></g>
    <g transform="translate(220 1360)"><circle r={90} fill="#1A161E" stroke="#5A5060" strokeWidth={6} /><path d="M0 0 L50 -50" stroke={RED} strokeWidth={8} strokeLinecap="round" />{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${Math.cos(Math.PI + k * 0.39) * 70} ${Math.sin(Math.PI + k * 0.39) * 70} L${Math.cos(Math.PI + k * 0.39) * 84} ${Math.sin(Math.PI + k * 0.39) * 84}`} stroke="#FFFFFF" strokeWidth={4} />)}</g>
    {/* # friend's arm + phone from the back */}
    <g transform={`translate(${lerp(760, 560, easeOut(span(f, t.at, t.at + 14)))} 980) rotate(-8)`}>
      <rect x={-40} y={60} width={110} height={900} rx={40} fill="#F06A4A" stroke={INK} strokeWidth={5} />
      <Phone x={20} y={-120} s={0.62} dark><CalcScreen lines={[['129', '#FFFFFF', 1], ['+ 42', CORAL, 1], ['= 171', GOLD, 1]]} /></Phone>
      <ellipse cx={20} cy={240} rx={70} ry={50} fill="#C8906A" stroke={INK} strokeWidth={5} />
    </g>
    <g transform={`translate(380 640) scale(${lerp(0.7, 1, easeOut(span(f, t.night - 6, t.night + 6)))})`} opacity={on(f, t.night - 6, 6)}><PriceTag x={0} y={0} s={1.0} text="$171" sub="A NIGHT" c="#FFE2DC" ink={RED} /></g>
    <Grade id="db-g" tint="#FFD0A0" tintO={0.04} vig={0.4} />
  </Shot>
}

// # "The other hotel? One fifty nine, nothing added.": a giant calculator billboard by the desert highway, the cab drives past
export const CalcBillboard: React.FC<{ f: number; t: { at: number; fifty: number; nothing: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <SunsetSky id="cb" h={1400} sunX={180} sunY={700} tone="day" />
    <Mountains y={1200} c1="#E8B898" c2="#D89A80" />
    <g transform="translate(540 1100)"><rect x={-30} y={0} width={60} height={300} fill="#9A90A0" stroke={INK} strokeWidth={5} /><rect x={-360} y={0} width={30} height={300} fill="#9A90A0" stroke={INK} strokeWidth={4} /><rect x={330} y={0} width={30} height={300} fill="#9A90A0" stroke={INK} strokeWidth={4} />
      <rect x={-460} y={-820} width={920} height={820} rx={30} fill="#2A2E36" stroke={INK} strokeWidth={8} />
      <rect x={-420} y={-780} width={840} height={130} rx={14} fill={GREEN} /><text y={-692} textAnchor="middle" fill="#FFFFFF" style={BB(70, 6)}>DESERT ROSE</text>
      <rect x={-420} y={-620} width={840} height={420} rx={14} fill="#BFE8C8" />
      <text x={390} y={-520} textAnchor="end" fill={INK} style={BB(110)} opacity={on(f, t.fifty - 4, 6)}>159</text>
      <text x={390} y={-410} textAnchor="end" fill={GREEN} style={BB(100)} opacity={on(f, t.nothing, 6)}>+ 0</text>
      <text x={390} y={-260} textAnchor="end" fill={INK} style={BB(130)} opacity={on(f, t.nothing + 10, 6)}>= 159</text>
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-400 + (k % 4) * 205} y={-170 + Math.floor(k / 4) * 80} width={180} height={64} rx={10} fill={k === 7 ? CORAL : '#5A6672'} />)}
      <Label x={0} y={-860} text="NOTHING ADDED" o={on(f, t.nothing, 8)} bg={MINT} size={46} />
    </g>
    <rect y={1400} width={SW} height={520} fill="#E8D2B0" /><rect y={1500} width={SW} height={260} fill="#7A7088" />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 240 + 40} y={1620} width={130} height={14} rx={7} fill="#FFFFFF" opacity={0.8} />)}
    <g transform="translate(160 1440)"><rect x={-24} y={-180} width={48} height={180} rx={24} fill="#3EA86A" stroke={INK} strokeWidth={5} /><path d="M-24 -90 H-60 V-140" stroke="#3EA86A" strokeWidth={30} fill="none" strokeLinecap="round" /></g>
    <Cab x={lerp(1300, 600, easeOut(span(f, t.at, t.at + 60)))} y={1740} s={1.1} dir={-1} />
    <Grade id="cb-g" tint="#FFE0B0" tintO={0.04} vig={0.34} />
  </Shot>
)

// # "Your deal cost us twelve dollars more every night.": the cab waits at a red light between the two hotels' signs — $171 vs $159, +$12
export const RedLight: React.FC<{ f: number; t: { at: number; twelve: number } }> = ({ f, t }) => {
  const up = easeOut(span(f, t.at, t.twelve + 6))
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <SunsetSky id="rl" h={1400} sunX={540} sunY={1100} tone="sunset" />
    <Tower x={-40} y={1400} w={420} h={1100} c="#FFE2C0" c2="#F2C8A0" crown="arch" lit={0.3} sign="SUNSET PALMS" signC={CORAL} />
    <Tower x={700} y={1400} w={420} h={1000} c="#FFD8D0" c2="#F0B8B0" crown="curve" lit={0.3} sign="DESERT ROSE" signC={GREEN} />
    {/* # the two price signs */}
    {[[220, '$171', CORAL, 'OURS', lerp(0.6, 1, up)], [860, '$159', GREEN, 'OTHER', 1]].map(([x, p, c, l, s], k) => <g key={k} transform={`translate(${x} 760) scale(${s})`}>
      <rect x={-170} y={-120} width={340} height={240} rx={24} fill={INK} stroke={c as string} strokeWidth={10} /><text y={40} textAnchor="middle" fill="#FFFFFF" style={BB(140)}>{p as string}</text><text y={-70} textAnchor="middle" fill={c as string} style={BB(40, 4)}>{l as string}</text></g>)}
    <g opacity={on(f, t.twelve, 8)} transform={`translate(540 ${lerp(640, 560, on(f, t.twelve, 10))})`}><rect x={-140} y={-60} width={280} height={110} rx={55} fill={RED} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(80, 2)}>+$12</text></g>
    {/* # traffic light */}
    <g transform="translate(540 1000)"><rect x={-12} y={0} width={24} height={420} fill="#5A5060" /><rect x={-60} y={-260} width={120} height={270} rx={20} fill="#2A2430" stroke={INK} strokeWidth={5} />
      <circle cy={-200} r={36} fill={RED} /><Glow id="rl-red" x={0} y={-200} r={120} c={RED} o={0.6} /><circle cy={-120} r={36} fill="#5A4030" /><circle cy={-40} r={36} fill="#304A30" /></g>
    <rect y={1400} width={SW} height={520} fill="#7A7088" /><rect y={1400} width={SW} height={30} fill="#E8D2B0" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={60 + k * 110} y={1480} width={70} height={140} fill="#FFFFFF" opacity={0.85} />)}
    <Cab x={540} y={1820} s={1.6} />
    <Palm x={60} y={1420} s={1.0} /><Palm x={1020} y={1420} s={0.95} lean={-6} />
    <Grade id="rl-g" tint="#FFB86B" tintO={0.04} vig={0.38} />
  </Shot>
}

// # "That's the whole trick.": the clerk as a magician on a little stage — top hat, wand, a $129 card, a hidden $42 under the cup
export const MagicStage: React.FC<{ f: number; t: { at: number; trick: number } }> = ({ f, t }) => {
  const pose = act(f, [[t.at, 'present', 'smug'], [t.trick, 'taDa', 'smug']]), at = P(380, 1700, 1.05), hat = headTopOf(pose, at)
  const lift = easeOut(span(f, t.trick, t.trick + 14))
  return <Shot cam={{ x: 540, y: 1000, z: 1.04 }}>
    <rect width={SW} height={SH} fill="#2A1A3A" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 95} 0 Q${k * 95 + 48} 700 ${k * 95} 1500 H${k * 95 + 95} Q${k * 95 + 48} 700 ${k * 95 + 95} 0 Z`} fill={k % 2 ? '#5A2A8A' : '#4A2278'} />)}
    <path d="M0 0 H1080 V160 Q810 240 540 160 Q270 240 0 160 Z" fill="#3A1A5A" stroke={GOLD} strokeWidth={8} />
    {Array.from({ length: 24 }, (_, k) => <path key={`s${k}`} transform={`translate(${rnd(k, 3) * 1080} ${200 + rnd(k, 5) * 900}) scale(${0.4 + rnd(k, 7) * 0.6})`} d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#FFE8A0" opacity={0.7} />)}
    <path d="M380 0 L140 1500 H620 Z" fill="#FFF4C8" opacity={0.2} />
    <rect y={1500} width={SW} height={420} fill="#6A3A22" /><rect y={1480} width={SW} height={30} fill={GOLD} stroke={INK} strokeWidth={4} />
    <Cast who="htClerk" pose={pose} at={at} f={f} />
    {/* # top hat on the clerk's head */}
    <g transform={`translate(${hat.x} ${hat.y + 14})`}><rect x={-70} y={-12} width={140} height={20} rx={8} fill={INK} /><rect x={-46} y={-110} width={92} height={100} rx={6} fill={INK} /><rect x={-46} y={-40} width={92} height={16} fill={RED} /></g>
    {/* # magician's table: $129 card stands, the cup lifts to show the hidden $42 */}
    <g transform="translate(780 1500)"><rect x={-200} y={-300} width={400} height={30} rx={8} fill="#8A1A2A" stroke={INK} strokeWidth={5} /><path d="M-180 -270 L-120 0 M180 -270 L120 0" stroke={GOLD} strokeWidth={14} />
      <path d="M-200 -270 H200 V-200 Q0 -150 -200 -200 Z" fill="#8A1A2A" stroke={GOLD} strokeWidth={4} />
      <g transform="translate(-90 -390)"><rect x={-70} y={-90} width={140} height={180} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" fill={INK} style={BB(64)}>$129</text></g>
      <g transform="translate(100 -330)"><PriceTag x={0} y={0} s={0.5} text="$42" c="#FFE0D8" ink={RED} /></g>
      <g transform={`translate(100 ${-310 - lift * 170}) rotate(${-lift * 14})`}><path d="M-80 0 L-56 -150 H56 L80 0 Z" fill="#C8C8D0" stroke={INK} strokeWidth={5} /><path d="M-56 -150 H56" stroke="#FFFFFF" strokeWidth={6} /></g>
    </g>
    <Sparkle x={880} y={1100} t={clamp01((f - t.trick) / 14)} r={180} />
    <Label x={540} y={1760} text="THE TRICK" o={on(f, t.trick, 8)} bg={GOLD} size={56} />
    <Grade id="ms-g" tint="#C8A0FF" tintO={0.04} vig={0.45} />
  </Shot>
}

// # "And it worked.": the hotel boardroom — a long table, executives clapping, the clerk presenting a fees chart shooting up
export const Boardroom: React.FC<{ f: number; t: { at: number; worked: number } }> = ({ f, t }) => {
  const up = easeOut(span(f, t.at, t.worked + 30))
  return <Shot cam={{ x: 540, y: 980, z: 1.04 }}>
    <rect width={SW} height={SH} fill="#E8E2EE" />
    <CityWindow id="br" x={60} y={80} w={960} h={380} tone="day" frame="#C8D4DC" />
    {/* # screen with the chart */}
    <g transform="translate(540 760)"><rect x={-330} y={-220} width={660} height={400} rx={14} fill="#2A2E36" stroke={INK} strokeWidth={6} /><rect x={-310} y={-200} width={620} height={360} rx={6} fill="#FFFFFF" />
      <text x={-290} y={-150} fill={INK} style={BB(44, 3)}>RESORT FEES</text>
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-260 + k * 90} y={140 - (40 + k * k * 9) * up} width={60} height={(40 + k * k * 9) * up} fill={k === 5 ? GREEN : MINT} stroke={INK} strokeWidth={3} />)}
      <path d={`M-230 ${100 - 20 * up} L-140 ${80 - 40 * up} L-50 ${60 - 70 * up} L40 ${40 - 110 * up} L130 ${20 - 150 * up} L220 ${-20 - 160 * up}`} stroke={RED} strokeWidth={8} fill="none" /></g>
    <Cast who="htClerk" pose={act(f, [[t.at, 'present', 'smug'], [t.worked, 'pointUp', 'smiling']])} at={P(940, 1420, 0.95)} f={f} flip />
    {/* # long table in perspective with executives on both ends */}
    <Cast who="htGuestA" pose={act(f, [[t.at, 'idle', 'smiling'], [t.worked + 6, 'clapA', 'smiling', 'clapB', 8]])} at={P(150, 1560, 0.95)} f={f} />
    <Cast who="htGuestB" pose={act(f, [[t.at, 'idle', 'smiling'], [t.worked + 10, 'thumbsUp', 'smiling']])} at={P(340, 1600, 0.95)} f={f} />
    <path d="M360 1500 H880 L1000 1800 H120 Z" fill="#7A4424" stroke={INK} strokeWidth={6} /><path d="M120 1800 H1000 V1840 H120 Z" fill="#5A2E14" />
    {[[300, 1640], [520, 1620], [760, 1640]].map(([x, y], k) => <g key={k}><rect x={x - 50} y={y - 30} width={100} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><circle cx={x + 80} cy={y} r={22} fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>)}
    <CashStack x={620} y={1560} n={Math.round(lerp(2, 8, up))} s={0.7} />
    <rect y={1840} width={SW} height={80} fill="#9A90A0" />
    <Grade id="br-g" tint="#FFFFFF" tintO={0.02} vig={0.34} />
  </Shot>
}

// # "Back in twenty fifteen alone": the desert road into town — a big retro welcome sign reading 2015, cars, palms
export const WelcomeSign: React.FC<{ f: number; t: { at: number; fifteen: number } }> = ({ f, t }) => {
  const flip = on(f, t.fifteen - 4, 10)
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.06, easeInOut(span(f, t.at, t.at + 50))) }}>
    <SunsetSky id="ws" h={1400} sunX={850} sunY={1100} tone="sunset" />
    <Mountains y={1200} />
    <g transform="translate(540 1400) scale(0.45) translate(-540 -1400)"><ResortSkyline y={1400} lit={0.6} signs={false} /></g>
    <g transform="translate(540 1300)"><rect x={-30} y={-200} width={60} height={240} fill="#9A90A0" stroke={INK} strokeWidth={5} />
      <path d="M-320 -760 Q0 -860 320 -760 L300 -260 Q0 -200 -300 -260 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 18 }, (_, k) => { const a = k / 17; return <circle key={k} cx={lerp(-290, 290, a)} cy={-770 + Math.sin(a * Math.PI) * -60 + 20} r={12} fill={k % 2 ? RED : GOLD} /> })}
      <text y={-640} textAnchor="middle" fill={RED} style={BB(80, 8)}>WELCOME</text>
      <text y={-560} textAnchor="middle" fill={TURQ} style={BB(44, 6)}>TO THE DESERT</text>
      <rect x={-200} y={-520} width={400} height={180} rx={20} fill={INK} /><text y={-382} textAnchor="middle" fill={GOLD} style={BB(170, 4)}>{flip > 0.5 ? '2015' : '2014'}</text>
      <path d="M0 -900 L20 -860 L60 -860 L28 -836 L40 -796 L0 -820 L-40 -796 L-28 -836 L-60 -860 L-20 -860 Z" fill={GOLD} stroke={INK} strokeWidth={4} /></g>
    <rect y={1400} width={SW} height={520} fill="#E8C8A0" /><path d="M420 1400 H660 L1000 1920 H80 Z" fill="#7A7088" />
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={530} y={1440 + k * 100} width={20 + k * 6} height={40 + k * 10} fill="#FFFFFF" opacity={0.85} />)}
    <Palm x={90} y={1420} s={1.15} /><Palm x={990} y={1430} s={1.05} lean={-6} />
    <g transform="translate(180 1600)"><rect x={-24} y={-180} width={48} height={180} rx={24} fill="#3EA86A" stroke={INK} strokeWidth={5} /><path d="M-24 -90 H-60 V-140" stroke="#3EA86A" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M24 -110 H56 V-150" stroke="#3EA86A" strokeWidth={30} fill="none" strokeLinecap="round" /></g>
    <Cab x={780} y={1820} s={1.0} c="#FF8A6A" />
    <Grade id="ws-g" tint="#FFB86B" tintO={0.05} vig={0.38} />
  </Shot>
}

// # "Hotels must now show the full price up front.": a street newsstand — headline FULL PRICE UP FRONT, a hotel ad $171 TOTAL
export const Newsstand: React.FC<{ f: number; t: { at: number; full: number; front: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 1000, z: lerp(1.0, 1.06, easeInOut(span(f, t.at, t.front + 20))) }}>
    <SunsetSky id="ns" h={1300} sunX={200} sunY={300} tone="day" />
    <Tower x={-60} y={1300} w={420} h={1200} c="#F6E2B8" crown="flat" lit={0.2} win="#9ADCF6" />
    <Tower x={760} y={1300} w={400} h={1100} c="#C8E0F0" crown="spire" lit={0.2} win="#FFFFFF" />
    {/* # kiosk */}
    <g transform="translate(540 1500)"><path d="M-420 -900 H420 L460 -800 H-460 Z" fill={GREEN} stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-460 + k * 115} -800 l57 50 l58 -50`} fill={k % 2 ? '#FFFFFF' : GREEN} stroke={INK} strokeWidth={3} />)}
      <rect x={-420} y={-800} width={840} height={800} fill="#2E6A4A" stroke={INK} strokeWidth={6} />
      {/* # the headline paper, big */}
      <g transform="translate(-170 -460)"><rect x={-210} y={-280} width={420} height={560} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-220} textAnchor="middle" fill={INK} style={BB(40, 6)}>THE DAILY NEWS</text><path d="M-190 -200 H190" stroke={INK} strokeWidth={4} />
        <text y={-120} textAnchor="middle" fill={RED} style={BB(76)} opacity={on(f, t.at, 6)}>NEW RULE:</text>
        <text y={-40} textAnchor="middle" fill={INK} style={BB(62)} opacity={on(f, t.full - 4, 6)}>FULL PRICE</text>
        <text y={30} textAnchor="middle" fill={INK} style={BB(62)} opacity={on(f, t.front - 4, 6)}>UP FRONT</text>
        {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M-180 ${80 + k * 30} H${k % 2 ? 120 : 180}`} stroke="#C8C0D0" strokeWidth={6} />)}</g>
      {/* # a hotel ad poster */}
      <g transform="translate(220 -480) rotate(4)"><rect x={-150} y={-230} width={300} height={460} rx={10} fill="#FFE2C0" stroke={INK} strokeWidth={5} /><rect x={-130} y={-210} width={260} height={180} fill="#9ADCF6" /><rect x={-130} y={-80} width={260} height={50} fill={TURQ} /><Palm x={80} y={-60} s={0.3} />
        <text y={20} textAnchor="middle" fill={INK} style={BB(38, 2)}>SUNSET PALMS</text><text y={130} textAnchor="middle" fill={INK} style={BB(110)}>$171</text>
        <rect x={-100} y={160} width={200} height={44} rx={22} fill={GREEN} opacity={on(f, t.full, 8)} /><text y={190} textAnchor="middle" fill="#FFFFFF" style={IN(24, 900)} opacity={on(f, t.full, 8)}>TOTAL · fees in</text></g>
      {/* # magazines on the counter */}
      {[-340, -200, -60, 80, 220, 340].map((x, k) => <rect key={k} x={x - 50} y={-170} width={100} height={130} fill={[CORAL, GOLD, TURQ, '#9A80CC', MINT, RED][k]} stroke={INK} strokeWidth={3} transform={`rotate(${k % 2 ? 4 : -4} ${x} -100)`} />)}
      <rect x={-440} y={-40} width={880} height={40} fill="#8A5A34" stroke={INK} strokeWidth={5} /></g>
    <rect y={1500} width={SW} height={420} fill="#D8D2C8" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150} 1500 L${k * 170 - 60} 1920`} stroke="#C8C0B4" strokeWidth={3} />)}
    <Cast who="htGuestA" pose={act(f, [[t.at, 'read', 'thinking'], [t.front, 'read', 'smiling']])} at={P(170, 1880, 0.95)} f={f} />
    <Cast who="htGuestB" pose={act(f, [[t.at, 'idle', 'neutral'], [t.full, 'point', 'smiling']])} at={P(910, 1880, 0.95)} f={f} flip />
    <Grade id="ns-g" tint="#FFFFFF" tintO={0.02} vig={0.32} />
  </Shot>
)

// # "Problem solved?": you two on the hotel rooftop at sunset, string lights, the skyline, confetti
export const Rooftop: React.FC<{ f: number; t: { at: number; solved: number } }> = ({ f, t }) => (
  <Shot cam={{ x: 540, y: 980, z: 1.04 }}>
    <SunsetSky id="rt" h={1500} sunX={540} sunY={1200} tone="sunset" />
    <Mountains y={1250} />
    <ResortSkyline y={1460} lit={0.6} />
    {[0].map((r) => <g key={r}><path d="M-20 200 Q540 420 1100 200" stroke={INK} strokeWidth={3} fill="none" />
      {Array.from({ length: 14 }, (_, k) => { const a = k / 13, x = lerp(-20, 1100, a), y = 200 + Math.sin(a * Math.PI) * 220
        return <g key={k}><circle cx={x} cy={y + 18} r={14} fill="#FFE8A0" /><Glow id={`rt-b${k}`} x={x} y={y + 18} r={44} c="#FFE8A0" o={0.5} /></g> })}</g>)}
    <rect y={1440} width={SW} height={480} fill="#C8A08A" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 160 - 100} 1440 L${k * 220 - 320} 1920`} stroke="#B08A78" strokeWidth={4} />)}
    <rect y={1300} width={SW} height={20} fill="#E8E2EE" stroke={INK} strokeWidth={3} />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80 + 20} y={1320} width={8} height={130} fill="#E8E2EE" />)}
    <Plant x={70} y={1560} s={0.9} /><Plant x={1010} y={1580} s={0.85} />
    <Cast who="htFriend" pose={act(f, [[t.at, 'idle', 'smiling'], [t.solved, 'clapA', 'smiling', 'clapB', 8]])} at={P(330, 1860, 1.1)} f={f} />
    <Cast who="hero" pose={act(f, [[t.at, 'relief', 'smiling'], [t.solved, 'celebrate', 'smiling']])} at={P(680, 1880, 1.15)} f={f} />
    {Array.from({ length: 30 }, (_, k) => { const tt = clamp01((f - t.solved - (k % 6) * 2) / 40), x = (k * 97) % 1000 + 40, y = 200 + tt * (700 + (k % 5) * 140)
      return <rect key={k} x={x} y={y} width={18} height={30} rx={4} fill={[CORAL, TURQ, GOLD, MINT, '#9A80CC'][k % 5]} transform={`rotate(${k * 37 + tt * 200} ${x + 9} ${y + 15})`} opacity={tt > 0 ? 1 : 0} /> })}
    <Grade id="rt-g" tint="#FFB86B" tintO={0.05} vig={0.38} />
  </Shot>
)

// # inside the plane home: oval windows with clouds, overhead bins, seat backs; you two in the aisle (background for the phone flip)
export const PlaneCabin: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#EEF0F4" />
    <path d="M0 0 H1080 V260 Q540 340 0 260 Z" fill="#D8DCE4" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((k) => <g key={k}><rect x={20 + k * 265} y={120} width={245} height={130} rx={20} fill="#E8ECF2" stroke={INK} strokeWidth={4} /><rect x={110 + k * 265} y={220} width={60} height={12} rx={6} fill="#9AA4AE" /></g>)}
    {/* # windows with clouds + wing */}
    {[90, 990].map((x, k) => <g key={k}><rect x={x - 60} y={420} width={120} height={180} rx={60} fill="#9ADCF6" stroke="#C8D0DA" strokeWidth={14} />
      <ellipse cx={x - 10} cy={540} rx={40} ry={16} fill="#FFFFFF" /><ellipse cx={x + 20} cy={480} rx={30} ry={12} fill="#FFFFFF" />{k === 1 && <path d={`M${x - 60} 580 L${x + 60} 540 V560 Z`} fill="#C8D0DA" />}</g>)}
    {/* # seat rows receding */}
    {[0, 1, 2].map((r) => <g key={r} opacity={1 - r * 0.15}>{[-1, 1].map((side) => <g key={side} transform={`translate(${540 + side * (330 - r * 60)} ${1250 - r * 160}) scale(${1 - r * 0.2})`}>
      <rect x={-140} y={-300} width={280} height={340} rx={40} fill={r % 2 ? '#2E5EA0' : '#3E7AC8'} stroke={INK} strokeWidth={5} /><rect x={-120} y={-290} width={240} height={70} rx={20} fill="#FFFFFF" opacity={0.9} /></g>)}</g>)}
    <path d="M420 1300 H660 L760 1920 H320 Z" fill="#5A6A8A" /><rect y={1300} width={SW} height={620} fill="#5A6A8A" opacity={0.3} />
    {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={460 + (k % 2) * 160} cy={1340 + k * 60} r={6} fill="#FFE07A" opacity={0.8} />)}
  </g>
)

// # "the price you see first … isn't always the price you pay": the airport baggage carousel, bags going round; $129 slides off to reveal $171
export const Carousel: React.FC<{ f: number; t: { at: number; isnt: number; pay: number } }> = ({ f, t }) => {
  const slide = easeInOut(span(f, t.isnt - 4, t.pay)), belt = (f - t.at) * 6
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <rect width={SW} height={SH} fill="#E8ECF2" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 - 20} y={0} width={20} height={1200} fill="#D8DCE4" />)}
    <rect x={0} y={80} width={SW} height={140} fill="#2A2E36" /><text x={60} y={180} fill={GOLD} style={BB(80, 8)}>ARRIVALS</text><text x={1020} y={180} textAnchor="end" fill="#FFFFFF" style={BB(60, 4)}>BELT 4</text>
    <CityWindow id="cr" x={140} y={300} w={800} h={340} tone="day" frame="#C8D0DA" />
    {/* # the carousel: steel slats moving, bags riding along */}
    <path d="M-40 1180 H1120 V1380 H-40 Z" fill="#9AA4AE" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={((k * 90 + belt) % 1260) - 90} y={1180} width={84} height={120} fill="#5A6672" stroke="#3A4652" strokeWidth={3} />)}
    {[[0, CORAL], [330, TURQ], [690, '#9A80CC'], [960, GOLD]].map(([x0, c], k) => <Suitcase key={k} x={(((x0 as number) + belt) % 1260) - 90} y={1290} s={0.8} c={c as string} r={-8} />)}
    <rect x={-40} y={1380} width={1160} height={60} fill="#5A6672" />
    <rect y={1440} width={SW} height={480} fill="#D8D2C8" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150} 1440 L${k * 170 - 60} 1920`} stroke="#C8C0B4" strokeWidth={3} />)}
    {/* # the two price tags: the one you see slides away, the one you pay stays */}
    <g transform="translate(540 820)">
      <g opacity={on(f, t.pay - 10, 8)}><PriceTag x={0} y={60} s={1.3} text="$171" sub="YOU PAY" c="#FFE2DC" ink={RED} /></g>
      <g transform={`translate(${lerp(0, -600, slide)} ${lerp(-60, -140, slide)}) rotate(${lerp(0, -18, slide)})`}><PriceTag x={0} y={0} s={1.3} text="$129" sub="YOU SEE" c="#FFFFFF" /></g>
    </g>
    <Cast who="hero" pose={act(f, [[t.at, 'point', 'thinking'], [t.pay, 'explain', 'smiling']])} at={P(240, 1880, 1.0)} f={f} />
    <Suitcase x={410} y={1890} c={TURQ} />
    <Cast who="htFriend" pose={act(f, [[t.at, 'idle', 'smiling'], [t.pay, 'thumbsUp', 'smiling']])} at={P(840, 1880, 1.0)} f={f} flip />
    <Suitcase x={680} y={1890} c={CORAL} />
    <Grade id="cr-g" tint="#FFFFFF" tintO={0.02} vig={0.34} />
  </Shot>
}
void LightPool; void GREY; void SH
