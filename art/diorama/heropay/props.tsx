// ============================================================
// HERO EXPLAINS: "Never Broke Before Payday" (2026-12-06), this video's own sets and props.
// Palette: cosy warm-lamp apartment evenings and bright mornings. Honey, apricot and rose walls, warm wood floors,
// a deep blue-violet night outside the window as the one cool accent. Navy only in small amounts.
// The three money containers come back in every step (owner-approved visual plan):
//   BLUE lockbox = the second checking account (bills) · GREEN jar with a coin plant = high-yield savings · YELLOW wallet = spending.
// Every set is layered (far / mid / near) and dense: curtains, city windows, calendar, shelves, counter, fridge, rug.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#2A1A22'
export const HONEY = '#F7C77E', APRICOT = '#FFB27A', ROSE = '#E98A7A', CREAM = '#FFF4E2', BUTTER = '#FFE29A'
export const WOOD = '#B8774A', WOOD2 = '#8E5634', NIGHT = '#2E2A6A', VIOLET = '#5A4AA0'
export const BLUEBOX = '#3A8BE8', BLUEBOX2 = '#1F5FB8', JAR = '#7FE0B4', JARD = '#2EB872', WALLETY = '#FFC23A', WALLETY2 = '#D99A10'
export const RED = '#E8443A', GREEN = '#2EB872', STEEL = '#A8B2BE', COIN = '#FFD34A', COIN2 = '#E0A820'

// ---------------------------------------------------------------- the evening apartment (hook + ending)
// # back wall in lamp light, a big window with the night city, curtains, a wall calendar, shelf, counter, fridge,
// # floor lamp, wooden floor and a rug. `t` (frames) drives the small living motion: twinkling windows, curtain sway.
export const Apartment: React.FC<{ id: string; t: number; morning?: number }> = ({ id, t, morning = 0 }) => {
  const m = morning
  const sway = Math.sin(t / 26) * 6
  return (
    <g>
      {/* wall: warm honey in lamp light (morning: brighter cream) */}
      <Grad id={`${id}-wall`} top={m ? '#FFE9C8' : '#E7A77A'} mid={m ? '#FFDDB0' : '#F2BC86'} bottom={m ? '#F7C99A' : '#D99064'} h={1460} />
      {/* wallpaper stripes */}
      {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={0} width={34} height={1460} fill="#FFFFFF" opacity={0.06} />)}
      {/* window: night city (or morning sky) */}
      <g>
        <rect x={70} y={250} width={470} height={640} rx={10} fill={m ? '#9AD6F4' : NIGHT} stroke={INK} strokeWidth={9} />
        {!m && <Grad id={`${id}-nsky`} top="#1E1A50" bottom={VIOLET} x={74} y={254} w={462} h={632} />}
        {m && <Grad id={`${id}-msky`} top="#8CCBF2" bottom="#FFE6C0" x={74} y={254} w={462} h={632} />}
        <circle cx={430} cy={350} r={m ? 54 : 40} fill={m ? '#FFF2B0' : '#FFF6DA'} />
        <Glow id={`${id}-moon`} x={430} y={350} r={150} c={m ? '#FFF2B0' : '#FFF6DA'} o={0.45} />
        {/* skyline */}
        {Array.from({ length: 8 }, (_, k) => {
          const bx = 80 + k * 58, bh = 160 + rnd(k, 3) * 300, by = 886 - bh
          return <g key={k}>
            <rect x={bx} y={by} width={54} height={bh} fill={m ? ['#C8A0B8', '#B8C0D8', '#D8B0A0'][k % 3] : ['#3A3478', '#2A2A62', '#463C86'][k % 3]} />
            {Array.from({ length: Math.floor(bh / 34) }, (_, r) => [0, 1].map((cI) => {
              const on = !m && rnd(k * 31 + r * 7 + cI, 5) > 0.45
              const tw = on ? 0.75 + 0.25 * Math.sin(t / 9 + k + r) : 0
              return <rect key={`${r}-${cI}`} x={bx + 10 + cI * 22} y={by + 12 + r * 34} width={12} height={16} fill={m ? '#FFFFFF' : '#FFD98A'} opacity={m ? 0.35 : tw} />
            }))}
          </g>
        })}
        {/* frame bars + sill */}
        <path d="M305 254 V886 M74 570 H536" stroke={INK} strokeWidth={10} />
        <rect x={50} y={880} width={510} height={34} rx={8} fill={WOOD} stroke={INK} strokeWidth={7} />
        {/* plant on the sill */}
        <path d="M120 880 Q110 800 150 760 M140 880 Q170 800 210 790 M130 880 Q120 830 90 810" stroke="#2E8A4A" strokeWidth={14} strokeLinecap="round" fill="none" />
        <ellipse cx={150} cy={760} rx={26} ry={14} fill="#3FAA5E" stroke={INK} strokeWidth={4} />
        <ellipse cx={210} cy={790} rx={26} ry={14} fill="#3FAA5E" stroke={INK} strokeWidth={4} />
        <ellipse cx={90} cy={810} rx={22} ry={12} fill="#3FAA5E" stroke={INK} strokeWidth={4} />
        <path d="M110 880 L120 846 H180 L190 880 Z" fill={ROSE} stroke={INK} strokeWidth={5} />
      </g>
      {/* curtains (sway a little) */}
      <path d={`M40 220 H140 Q${130 + sway} 600 ${150 + sway} 940 H${40} Z`} fill="#C8506A" stroke={INK} strokeWidth={7} />
      <path d={`M470 220 H570 V940 H${460 - sway} Q${480 - sway} 600 470 220 Z`} fill="#C8506A" stroke={INK} strokeWidth={7} />
      {[70, 100, 500, 530].map((x) => <path key={x} d={`M${x} 230 Q${x + sway * 0.5} 600 ${x + sway} 930`} stroke="#A8384E" strokeWidth={6} fill="none" opacity={0.7} />)}
      <rect x={20} y={206} width={570} height={22} rx={11} fill={WOOD2} stroke={INK} strokeWidth={6} />
      {/* shelf with books + a framed photo, above the counter */}
      <rect x={640} y={900} width={420} height={22} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
      {[['#E8443A', 30], ['#3A8BE8', 26], ['#FFC23A', 34], ['#2EB872', 24], ['#9A6AC8', 30]].map(([c, w], k, arr) => {
        const x = 660 + arr.slice(0, k).reduce((s, a) => s + (a[1] as number) + 6, 0)
        return <rect key={k} x={x} y={900 - 96 - (k % 2) * 14} width={w as number} height={96 + (k % 2) * 14} rx={4} fill={c as string} stroke={INK} strokeWidth={5} />
      })}
      <rect x={880} y={790} width={110} height={110} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <rect x={894} y={804} width={82} height={82} fill="#9AD6F4" />
      <path d="M894 886 L930 840 L950 860 L976 830 V886 Z" fill="#3FAA5E" />
      {/* kitchen counter behind the hero (right) */}
      <rect x={600} y={1150} width={480} height={330} fill="#F4E2C8" stroke={INK} strokeWidth={7} />
      {[640, 800, 960].map((x) => <g key={x}><rect x={x} y={1190} width={130} height={250} rx={8} fill="#EAD2B0" stroke={INK} strokeWidth={5} /><rect x={x + 54} y={1290} width={22} height={8} rx={4} fill={WOOD2} /></g>)}
      <rect x={590} y={1124} width={500} height={34} rx={8} fill="#7A5A4A" stroke={INK} strokeWidth={7} />
      {/* fridge at the far right */}
      <rect x={950} y={600} width={140} height={880} rx={18} fill="#F2F4F6" stroke={INK} strokeWidth={8} />
      <path d="M950 900 H1090" stroke={INK} strokeWidth={6} />
      <rect x={966} y={700} width={12} height={120} rx={6} fill={STEEL} /><rect x={966} y={940} width={12} height={150} rx={6} fill={STEEL} />
      <rect x={1000} y={660} width={60} height={46} rx={4} fill="#FFE29A" stroke={INK} strokeWidth={4} transform="rotate(6 1030 683)" />
      {/* floor: warm wood planks + rug */}
      {/* # floor runs 700 px down so a scene can lift the whole room (keeping feet above the caption band) with no gap */}
      <rect x={0} y={1460} width={SW} height={700} fill={m ? '#C88A58' : WOOD} />
      {Array.from({ length: 11 }, (_, k) => <path key={k} d={`M0 ${1490 + k * 64} H${SW}`} stroke={WOOD2} strokeWidth={4} opacity={0.6} />)}
      {Array.from({ length: 16 }, (_, k) => <path key={`v${k}`} d={`M${(k * 173 + (k % 2) * 60) % SW} ${1460 + (k % 11) * 64} v64`} stroke={WOOD2} strokeWidth={4} opacity={0.5} />)}
      <rect x={0} y={1452} width={SW} height={14} fill="#7A4A2A" />
      <ellipse cx={500} cy={1600} rx={430} ry={110} fill="#C8506A" stroke={INK} strokeWidth={7} />
      <ellipse cx={500} cy={1600} rx={360} ry={84} fill="none" stroke="#FFD98A" strokeWidth={8} strokeDasharray="22 14" />
      {/* warm lamp light over everything (morning: soft daylight) */}
      <Glow id={`${id}-lamp`} x={m ? 300 : 160} y={m ? 500 : 980} r={m ? 900 : 760} c={m ? '#FFF6D8' : '#FFD08A'} o={m ? 0.35 : 0.45 + 0.03 * Math.sin(t / 7)} />
    </g>
  )
}

// # the floor lamp (drawn in front of the wall, left of the hero)
export const FloorLamp: React.FC<{ id: string; x: number; y: number; on?: number }> = ({ id, x, y, on = 1 }) => (
  <g>
    <Glow id={`${id}-g`} x={x} y={y - 560} r={260} c="#FFE2A0" o={0.55 * on} />
    <rect x={x - 6} y={y - 520} width={12} height={520} fill={WOOD2} stroke={INK} strokeWidth={4} />
    <ellipse cx={x} cy={y} rx={60} ry={14} fill={WOOD2} stroke={INK} strokeWidth={5} />
    <path d={`M${x - 80} ${y - 520} L${x - 50} ${y - 640} H${x + 50} L${x + 80} ${y - 520} Z`} fill="#FFE8B8" stroke={INK} strokeWidth={6} />
    <path d={`M${x - 70} ${y - 540} H${x + 70}`} stroke="#E8C888" strokeWidth={6} />
  </g>
)

// # wall calendar: 5 rows × 7 days, days before `crossed` get a red X, `circle` day gets a red ring + PAYDAY label
export const Calendar: React.FC<{ x: number; y: number; s?: number; crossed: number; circle: number; pulse?: number; glowDays?: number; month?: string }> = ({ x, y, s = 1, crossed, circle, pulse = 0, glowDays = 0, month = 'THIS MONTH' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-30} width={12} height={30} rx={6} fill={STEEL} stroke={INK} strokeWidth={4} />
    <rect x={-170} y={0} width={340} height={380} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-170} y={0} width={340} height={70} rx={14} fill={RED} stroke={INK} strokeWidth={7} />
    <text x={0} y={52} textAnchor="middle" fill="#FFFFFF" style={BB(50)}>{month}</text>
    {Array.from({ length: 30 }, (_, i) => {
      const d = i + 1, cx = -138 + (i % 7) * 46, cy = 104 + Math.floor(i / 7) * 58
      const isCircle = d === circle, glow = glowDays && d > crossed && d < circle
      return <g key={d}>
        {glow ? <rect x={cx - 20} y={cy - 22} width={40} height={40} rx={8} fill="#FFE29A" opacity={glowDays} /> : null}
        <text x={cx} y={cy + 10} textAnchor="middle" fill={INK} style={IN(24, 800)}>{d}</text>
        {d <= crossed && <path d={`M${cx - 15} ${cy - 15} L${cx + 15} ${cy + 15} M${cx + 15} ${cy - 15} L${cx - 15} ${cy + 15}`} stroke={RED} strokeWidth={5} strokeLinecap="round" />}
        {isCircle && <circle cx={cx} cy={cy} r={24 + pulse * 6} fill="none" stroke={RED} strokeWidth={6 + pulse * 2} />}
      </g>
    })}
  </g>
)

// # a gold coin seen at an angle (spin 0..1 squashes it as it turns)
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number; o?: number }> = ({ x, y, s = 1, spin = 0, o = 1 }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(spin * Math.PI * 2)))
  return <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`} opacity={o}>
    <circle r={30} fill={COIN} stroke={INK} strokeWidth={5} /><circle r={20} fill="none" stroke={COIN2} strokeWidth={4} />
    <text y={11} textAnchor="middle" fill={COIN2} style={BB(34)}>$</text>
  </g>
}

// # a dollar bill
export const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; v?: string }> = ({ x, y, s = 1, r = 0, o = 1, v = '$' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-36} width={140} height={72} rx={8} fill="#8FD49A" stroke={INK} strokeWidth={5} />
    <rect x={-58} y={-26} width={116} height={52} rx={6} fill="none" stroke="#3E9A52" strokeWidth={3} />
    <circle r={18} fill="#BDE8C2" stroke="#3E9A52" strokeWidth={3} />
    <text y={10} textAnchor="middle" fill="#2E7A40" style={BB(28)}>{v}</text>
  </g>
)

// # the YELLOW wallet (spending). Closed: a fat yellow wallet (`cash` 0..1 shows bills poking out).
// # `open` 0..1 swings it open like a book so the viewer sees inside: card slots and an EMPTY cash pocket.
export const Wallet: React.FC<{ x: number; y: number; s?: number; open?: number; tilt?: number; cash?: number; o?: number }> = ({ x, y, s = 1, open = 0, tilt = 0, cash = 0, o = 1 }) => {
  const k = open
  return <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} opacity={o}>
    {k < 0.5 ? <g>
      {cash > 0 && Array.from({ length: Math.ceil(cash * 3) }, (_, i) => <rect key={i} x={-64 + i * 8} y={-74 - i * 5} width={128} height={56} rx={6} fill="#8FD49A" stroke={INK} strokeWidth={4} />)}
      <rect x={-80} y={-55} width={160} height={110} rx={18} fill={WALLETY} stroke={INK} strokeWidth={6} />
      <path d="M-70 -24 H70" stroke={WALLETY2} strokeWidth={5} strokeDasharray="10 8" />
      <circle cx={54} cy={8} r={13} fill={WALLETY2} stroke={INK} strokeWidth={4} />
    </g> : <g>
      {/* open like a book: left panel with card slots, right panel with the empty cash pocket */}
      <g transform={`scale(${(k - 0.5) * 2} 1)`}>
        <rect x={-170} y={-70} width={170} height={140} rx={16} fill={WALLETY2} stroke={INK} strokeWidth={6} />
        {[0, 1, 2].map((r) => <rect key={r} x={-152} y={-50 + r * 38} width={134} height={30} rx={6} fill={WALLETY} stroke={INK} strokeWidth={4} />)}
        <rect x={0} y={-70} width={170} height={140} rx={16} fill={WALLETY2} stroke={INK} strokeWidth={6} />
        <rect x={16} y={-54} width={138} height={108} rx={10} fill="#5A3A10" stroke={INK} strokeWidth={4} />
        <path d="M24 -20 H146" stroke="#3A240A" strokeWidth={4} opacity={0.7} />
        {/* # open with money (the ending): green bills standing up in the cash pocket */}
        {cash > 0 && Array.from({ length: Math.ceil(cash * 3) }, (_, i) => <rect key={i} x={22 + i * 10} y={-96 - i * 6} width={120} height={110} rx={6} fill={i % 2 ? '#A8E0B0' : '#8FD49A'} stroke={INK} strokeWidth={4} />)}
        <path d="M0 -70 V70" stroke={INK} strokeWidth={6} />
      </g>
    </g>}
  </g>
}

// # small wooden coffee table (stands on the floor; things rest on its top at y - 190)
export const CoffeeTable: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 440 }) => (
  <g>
    <ellipse cx={x} cy={y + 6} rx={w / 2 + 20} ry={18} fill="#00000030" />
    {[-w / 2 + 30, w / 2 - 44].map((lx) => <rect key={lx} x={x + lx} y={y - 180} width={16} height={180} rx={6} fill="#4A2614" stroke={INK} strokeWidth={5} />)}
    <rect x={x - w / 2} y={y - 206} width={w} height={30} rx={12} fill="#6A3A22" stroke={INK} strokeWidth={7} />
    <rect x={x - w / 2 + 40} y={y - 210} width={w - 80} height={14} rx={6} fill="#FFF4E2" stroke={INK} strokeWidth={4} />
    <path d={`M${x - w / 2 + 20} ${y - 196} H${x + w / 2 - 20}`} stroke="#D89A6A" strokeWidth={5} opacity={0.7} />
  </g>
)

// # the BLUE lockbox (second checking account = bills). `shut` 0..1 swings the lid closed and locks it.
export const BillsBox: React.FC<{ x: number; y: number; s?: number; shut?: number; label?: boolean; o?: number; id?: string; fill?: number }> = ({ x, y, s = 1, shut = 1, label = true, o = 1, id = 'bb', fill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={130} ry={16} fill="#00000030" />
    <rect x={-120} y={-150} width={240} height={150} rx={18} fill={BLUEBOX} stroke={INK} strokeWidth={7} />
    <rect x={-120} y={-150} width={240} height={30} fill={BLUEBOX2} opacity={0.5} />
    {fill > 0 && Array.from({ length: Math.ceil(fill * 4) }, (_, k) => <rect key={k} x={-96 + k * 10} y={-150 - 10 - k * 8} width={170} height={50} rx={6} fill="#8FD49A" stroke={INK} strokeWidth={4} opacity={1 - shut} />)}
    {/* lid (hinged at the back) */}
    <g transform={`translate(0 -150) scale(1 ${lerpN(-0.9, 1, shut)}) translate(0 150)`}>
      <rect x={-128} y={-196} width={256} height={50} rx={16} fill={BLUEBOX2} stroke={INK} strokeWidth={7} />
    </g>
    {/* lock */}
    <g opacity={shut}>
      <path d="M-22 -100 V-122 Q-22 -146 0 -146 Q22 -146 22 -122 V-100" fill="none" stroke={STEEL} strokeWidth={10} />
      <rect x={-34} y={-104} width={68} height={56} rx={10} fill={BUTTER} stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-80} r={8} fill={INK} />
    </g>
    {label && <text x={0} y={-16} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>BILLS</text>}
    <Glow id={`${id}-sh`} x={-60} y={-110} r={80} c="#FFFFFF" o={0.25} />
  </g>
)
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t

// # the GREEN savings jar with a little coin plant growing out of it (`grow` 0..1), `coins` 0..1 fills it
export const SavingsJar: React.FC<{ x: number; y: number; s?: number; grow?: number; coins?: number; o?: number; id?: string }> = ({ x, y, s = 1, grow = 0, coins = 0.3, o = 1, id = 'sj' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={110} ry={14} fill="#00000030" />
    {/* plant (grows up out of the jar mouth) */}
    <g transform={`translate(0 -230) scale(${grow}) translate(0 230)`}>
      <path d="M0 -230 Q-6 -300 4 -360" stroke="#2E8A4A" strokeWidth={10} fill="none" strokeLinecap="round" />
      <ellipse cx={-34} cy={-310} rx={34} ry={16} fill="#3FAA5E" stroke={INK} strokeWidth={4} transform="rotate(-24 -34 -310)" />
      <ellipse cx={36} cy={-336} rx={34} ry={16} fill="#3FAA5E" stroke={INK} strokeWidth={4} transform="rotate(24 36 -336)" />
      <circle cx={4} cy={-372} r={22} fill={COIN} stroke={INK} strokeWidth={4} />
      <text x={4} y={-363} textAnchor="middle" fill={COIN2} style={BB(26)}>$</text>
    </g>
    {/* glass */}
    <path d="M-80 -200 Q-100 -190 -100 -150 V-30 Q-100 0 -70 0 H70 Q100 0 100 -30 V-150 Q100 -190 80 -200 Z" fill={JAR} fillOpacity={0.35} stroke={INK} strokeWidth={7} />
    {/* coins inside */}
    {Array.from({ length: Math.round(coins * 14) }, (_, k) => <ellipse key={k} cx={-60 + (k % 5) * 30 + (Math.floor(k / 5) % 2) * 14} cy={-20 - Math.floor(k / 5) * 22} rx={22} ry={10} fill={COIN} stroke={INK} strokeWidth={3} />)}
    <rect x={-86} y={-232} width={172} height={36} rx={10} fill={JARD} stroke={INK} strokeWidth={6} />
    <path d="M-66 -170 Q-74 -110 -66 -50" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.6} fill="none" />
    <Glow id={`${id}-sh`} x={-40} y={-120} r={70} c="#FFFFFF" o={0.2} />
  </g>
)

// # a small moth fluttering out of an empty wallet (the classic "broke" gag); t 0..1 = flight progress
export const Moth: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  if (t <= 0 || t >= 1) return null
  const flap = Math.abs(Math.sin(t * 40))
  const px = x + Math.sin(t * 9) * 40 + t * 160, py = y - t * 280
  return <g transform={`translate(${px} ${py}) scale(${s})`} opacity={t < 0.85 ? 1 : (1 - t) / 0.15}>
    <ellipse cx={0} cy={0} rx={8} ry={20} fill="#9A8A7A" stroke={INK} strokeWidth={3} />
    <ellipse cx={-22} cy={-6} rx={22 * (0.4 + flap * 0.6)} ry={16} fill="#D8CCBA" stroke={INK} strokeWidth={3} />
    <ellipse cx={22} cy={-6} rx={22 * (0.4 + flap * 0.6)} ry={16} fill="#D8CCBA" stroke={INK} strokeWidth={3} />
  </g>
}
