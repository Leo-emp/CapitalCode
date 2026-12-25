// ============================================================
// STORY SHORT — "Why Money Shrinks Even When Nobody Touches It"
// (2026-11-21, job 20261121-0547_why-money-shrinks-even-when-nobody-touches-it).
// Style: FABLE with our fable pair Leo (teal) + Mia (red) (owner 2026-11-21:
// fables = Leo + Mia, no repeated opening shot — this one opens in Leo's bedroom).
// Own art direction: a warm autumn market town — honey-gold sky, brick and
// mustard shop fronts, plum shadows, a cosy bakery with copper ovens.
// Time is shown by light (night bedroom, morning bakery, dusk ending).
// No top labels; numbers only on real objects (price tags, the calendar);
// 1–3 SFX (owner 2026-11-21).
// Sourced: US CPI-U (BLS via FRED, CPIAUCSL) Jan 2000 169.3 → Oct 2026 337.476
// = ×1.99 (prices about doubled; 100 dollars buys about half).
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { camAt, cut, Grade, LightPool, Rays, Shot, SW, SH, Tag, Wallpaper } from '../story/kit'
import { Kid, KID_HANDS, RICH_C, type Arms, type Face } from '../storyrich/storyrich'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))

// ------------------------------------------------------------ palette
const P = {
  skyTop: '#F3B45A', skyBot: '#FFE3A8', brick: '#B5533A', brickL: '#C96A4A', mustard: '#E2A93A', plum: '#6A3A5A', plumD: '#4A2440',
  cream: '#FFF4DE', wood: '#8A5232', woodL: '#B07444', woodD: '#5E3620', copper: '#C8743A', bread: '#D99A4A', breadD: '#A8692E', crust: '#E9B86A',
  glass: '#CFEFF5', ink: '#3A2430', green: '#6E9A4A', night: '#2A2450', nightL: '#4A3F7A', note: '#7BC47F', noteD: '#3E8A4A',
}
const leo = (p: { x: number; y: number; s?: number; arms?: Arms; face?: Face; flip?: boolean; sweat?: boolean; bob?: number }) => <Kid c={RICH_C.leo} cd={RICH_C.leoD} {...p} />
const mia = (p: { x: number; y: number; s?: number; arms?: Arms; face?: Face; flip?: boolean; sweat?: boolean; bob?: number }) => <Kid c={RICH_C.mia} cd={RICH_C.miaD} {...p} />
// # where a kid's mittens are (right hand, or both centre for 'hold'/'hug')
const kidHand = (x: number, y: number, s: number, arms: Arms, flip = false, which: 0 | 1 = 1) => {
  const [hx, hy] = KID_HANDS[arms][which]
  return { x: x + (flip ? -hx : hx) * s, y: y + hy * s }
}

// ============================================================ shared props
// # the 100-dollar note (green, a portrait circle); `k` shrinks it to show lost buying power
const Note: React.FC<{ x: number; y: number; s?: number; r?: number; fade?: number }> = ({ x, y, s = 1, r = 0, fade = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={1 - 0.45 * fade}>
    <rect x={-90} y={-44} width={180} height={88} rx={8} fill={P.note} stroke={P.noteD} strokeWidth={4} />
    <rect x={-78} y={-32} width={156} height={64} rx={6} fill="none" stroke={P.noteD} strokeWidth={2} opacity={0.7} />
    <circle cx={0} cy={0} r={22} fill="#A8DCA8" stroke={P.noteD} strokeWidth={3} />
    <text x={-62} y={-10} fill={P.noteD} style={{ font: '800 20px "Inter"' }}>100</text>
    <text x={30} y={30} fill={P.noteD} style={{ font: '800 20px "Inter"' }}>100</text>
  </g>
)
// # Leo's glass jar with a cork lid; `note` = scale of the note inside (1 = full), `coins` = n coins at the bottom
const Jar: React.FC<{ x: number; y: number; s?: number; note?: number; fade?: number; coins?: number; dull?: number; open?: number; glow?: number }> = ({ x, y, s = 1, note = 1, fade = 0, coins = 0, dull = 0, open = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-120} r={190} fill="#FFE7A0" opacity={0.4 * glow} />}
    <ellipse cx={0} cy={4} rx={110} ry={18} fill="#000" opacity={0.16} />
    {/* # coins at the bottom (grey + smaller as they get "weaker") */}
    {Array.from({ length: coins }, (_, k) => <g key={k} transform={`translate(${-50 + (k % 4) * 33} ${-20 - Math.floor(k / 4) * 18}) scale(${1 - 0.35 * dull})`}>
      <ellipse rx={18} ry={7} cy={3} fill={dull > 0.5 ? '#9A9A8A' : '#C9922A'} /><ellipse rx={18} ry={7} fill={dull > 0.5 ? '#C4C2B4' : '#F4C24A'} /></g>)}
    {note > 0 && <Note x={0} y={-110} s={0.75 * note} r={-8} fade={fade} />}
    <path d="M-90 -250 Q-100 -240 -100 -200 L-100 -30 Q-100 0 -70 0 L70 0 Q100 0 100 -30 L100 -200 Q100 -240 90 -250 Z" fill={P.glass} opacity={0.45} stroke="#FFFFFF" strokeWidth={6} />
    <path d="M-70 -220 L-70 -50" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    <g transform={`translate(${-40 * open} ${-60 * open}) rotate(${-25 * open})`}><rect x={-80} y={-290} width={160} height={46} rx={10} fill={P.woodL} /><rect x={-80} y={-290} width={160} height={12} rx={6} fill={P.wood} /></g>
  </g>
)
// # a loaf of bread (scored crust)
const Loaf: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 Q-66 -46 -20 -54 Q30 -62 58 -34 Q70 -14 60 0 Z" fill={P.bread} />
    <path d="M-60 0 Q-66 -46 -20 -54 Q30 -62 58 -34" fill="none" stroke={P.crust} strokeWidth={6} opacity={0.7} />
    {[-30, -4, 22].map((d) => <path key={d} d={`M${d} -44 q12 10 20 26`} stroke={P.breadD} strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g>
)
// # a hanging price tag on a string: brown card, a number
const PriceTag: React.FC<{ x: number; y: number; text: string; s?: number; r?: number; pop?: number }> = ({ x, y, text, s = 1, r = 0, pop = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (0.6 + 0.4 * pop)})`} opacity={pop}>
    <path d="M0 -60 L0 -14" stroke={P.woodD} strokeWidth={4} />
    <path d="M-70 -14 L50 -14 L80 26 L50 66 L-70 66 Z" fill={P.cream} stroke={P.woodD} strokeWidth={5} />
    <circle cx={56} cy={26} r={8} fill={P.woodD} />
    <text x={-10} y={44} textAnchor="middle" fill={P.ink} style={{ font: '900 50px "Bebas Neue", "Inter"' }}>{text}</text>
  </g>
)
// # a copper cent coin
const Cent: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={5} rx={34} ry={11} fill="#8A4A22" /><ellipse rx={34} ry={11} fill={P.copper} /><ellipse rx={22} ry={6} fill="none" stroke="#8A4A22" strokeWidth={3} /></g>
)

// ------------------------------------------------------------ sets
// # Leo's bedroom: plum night wall, a window with stars and a moon, a wooden bed with a quilt, a wall calendar, a rug
const BED_Y = 1500
const Bedroom: React.FC<{ id: string; light?: 'night' | 'dusk'; year?: string; yearPop?: number; children?: React.ReactNode }> = ({ id, light = 'night', year, yearPop = 1, children }) => {
  const wall = light === 'night' ? [P.nightL, P.night] : ['#E08A6A', '#9A4A5A']
  return (
    <g>
      <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient></defs>
      <rect width={SW} height={SH} fill={`url(#${id}-w)`} />
      <Wallpaper h={BED_Y - 40} c="#FFFFFF" o={0.16} step={90} kind="leaf" />
      <rect x={0} y={BED_Y - 220} width={SW} height={18} fill={P.woodD} opacity={0.5} />
      {/* # pennant garland */}
      <path d="M0 160 Q540 240 1080 160" stroke={P.cream} strokeWidth={3} fill="none" />
      {Array.from({ length: 12 }, (_, k) => { const x = 40 + k * 90, y = 170 + 36 * Math.sin((k / 11) * Math.PI); return <path key={k} d={`M${x - 22} ${y} L${x + 22} ${y} L${x} ${y + 38} Z`} fill={[P.mustard, P.brickL, P.cream, P.green][k % 4]} /> })}
      {/* # a bookshelf with books, a globe and a toy rocket */}
      <g transform="translate(60 700)">{[0, 150, 300].map((y) => <g key={y}><rect x={0} y={y + 120} width={300} height={16} fill={P.woodD} />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={10 + k * 40} y={y + 40 + (k % 3) * 10} width={32} height={80 - (k % 3) * 10} rx={4} fill={[P.brickL, P.mustard, P.green, P.cream, '#5AA8E0', P.plum, P.copper][(k + y / 150) % 7]} />)}</g>)}
        <circle cx={250} cy={-20} r={40} fill="#5AA8E0" /><path d="M220 -30 q30 -20 60 10" stroke={P.green} strokeWidth={10} fill="none" /><rect x={244} y={20} width={12} height={30} fill={P.woodD} /><rect x={210} y={50} width={80} height={14} rx={6} fill={P.woodD} /></g>
      {/* # framed picture of a sailboat */}
      <g transform="translate(480 300)"><rect x={-80} y={-70} width={160} height={140} rx={8} fill={P.woodL} /><rect x={-66} y={-56} width={132} height={112} fill="#BFE6F5" /><path d="M-40 30 L40 30 L30 46 L-30 46 Z" fill={P.brick} /><path d="M0 28 L0 -40 L34 20 Z" fill={P.cream} /><rect x={-66} y={42} width={132} height={14} fill="#5AA8E0" /></g>
      {/* # bedside table with a lamp under the window */}
      <g transform={`translate(960 ${BED_Y})`}><rect x={-80} y={-200} width={160} height={200} rx={10} fill={P.wood} /><rect x={-66} y={-170} width={132} height={60} rx={6} fill={P.woodL} /><rect x={-6} y={-300} width={12} height={100} fill={P.woodD} /><path d="M-56 -300 L56 -300 L38 -370 L-38 -370 Z" fill="#FFE2A8" /></g>
      <LightPool id={`${id}-lamp`} x={960} y={1200} rx={220} ry={260} color="#FFE2A8" o={0.22} />
      {/* # window */}
      <rect x={620} y={260} width={360} height={460} rx={18} fill={P.woodD} />
      <rect x={640} y={280} width={320} height={420} fill={light === 'night' ? '#1A1840' : '#F7A05A'} />
      {light === 'night' ? <><circle cx={880} cy={370} r={46} fill="#FFF1B8" /><circle cx={900} cy={356} r={40} fill="#1A1840" />
        {[[690, 340], [760, 460], [700, 600], [900, 560], [820, 300]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={5} fill="#FFFFFF" />)}</>
        : <><circle cx={800} cy={600} r={70} fill="#FFE0A0" /><path d="M640 640 L720 560 L790 620 L880 540 L960 620 L960 700 L640 700 Z" fill="#7A3A4A" /></>}
      <rect x={796} y={280} width={8} height={420} fill={P.woodD} /><rect x={640} y={486} width={320} height={8} fill={P.woodD} />
      {/* # wall calendar showing the year (the number pops only when it's said) */}
      <g transform="translate(260 420)">
        <rect x={-130} y={-120} width={260} height={250} rx={10} fill={P.cream} stroke={P.woodD} strokeWidth={5} />
        <rect x={-130} y={-120} width={260} height={60} rx={10} fill={P.brick} />
        {[-90, 90].map((x) => <rect key={x} x={x - 6} y={-136} width={12} height={34} rx={6} fill={P.woodD} />)}
        {year && <text x={0} y={60} textAnchor="middle" fill={P.ink} opacity={yearPop} style={{ font: '900 96px "Bebas Neue", "Inter"' }}>{year}</text>}
      </g>
      {/* # floor + rug */}
      <rect y={BED_Y - 40} width={SW} height={SH - BED_Y + 40} fill={P.woodL} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={BED_Y - 10 + k * 80} width={SW} height={5} fill={P.wood} opacity={0.5} />)}
      <ellipse cx={540} cy={1720} rx={420} ry={90} fill={P.mustard} opacity={0.7} />
      {/* # the bed: headboard, mattress, quilt, legs — a dark gap under it where the jar hides */}
      <g transform={`translate(560 ${BED_Y})`}>
        <rect x={-430} y={-560} width={60} height={560} rx={16} fill={P.wood} />
        <rect x={-400} y={-300} width={820} height={120} rx={20} fill="#F4EFE6" />
        <path d="M-300 -310 L420 -310 L430 -180 L-300 -180 Z" fill={P.brickL} />
        {[-200, -40, 120, 280].map((x) => <rect key={x} x={x} y={-306} width={100} height={122} fill={P.mustard} opacity={0.35} />)}
        <ellipse cx={-320} cy={-330} rx={80} ry={36} fill="#FFFFFF" />
        <rect x={-400} y={-180} width={820} height={34} fill={P.woodD} />
        <rect x={-400} y={-146} width={820} height={146} fill="#1E1428" opacity={0.85} />
        {[-390, 400].map((x) => <rect key={x} x={x} y={-150} width={24} height={150} fill={P.woodD} />)}
      </g>
      {children}
    </g>
  )
}
// # the market town street: honey sky, brick + mustard shop fronts with awnings, cobbles, lamp posts, bunting
const Town: React.FC<{ id: string; children?: React.ReactNode; sky?: [string, string] }> = ({ id, children, sky = [P.skyTop, P.skyBot] }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
    <circle cx={820} cy={300} r={90} fill="#FFF1C8" opacity={0.9} />
    {/* # far rooftops */}
    {[[0, 700, 200], [180, 640, 220], [380, 720, 180], [540, 660, 240], [760, 700, 200], [940, 650, 180]].map(([x, y, w], k) => <g key={k}><rect x={x} y={y} width={w} height={400} fill={P.plum} opacity={0.35} /><path d={`M${x - 10} ${y} L${x + w / 2} ${y - 80} L${x + w + 10} ${y} Z`} fill={P.plum} opacity={0.35} /></g>)}
    {/* # shop fronts */}
    {[[0, P.brick, P.mustard], [370, P.mustard, P.brick], [740, P.plum, P.mustard]].map(([x, wall, aw], k) => <g key={k} transform={`translate(${x} 820)`}>
      <rect x={0} y={0} width={360} height={620} fill={String(wall)} />
      {[0, 1].map((j) => <rect key={j} x={50 + j * 150} y={60} width={110} height={140} rx={8} fill={P.cream} opacity={0.85} />)}
      <path d="M-10 270 L370 270 L350 340 L10 340 Z" fill={String(aw)} />
      {Array.from({ length: 5 }, (_, j) => <path key={j} d={`M${10 + j * 68} 340 q34 30 68 0`} fill={String(aw)} />)}
      <rect x={40} y={380} width={180} height={200} rx={8} fill="#FFE2A8" opacity={0.9} /><rect x={250} y={370} width={80} height={250} rx={6} fill={P.woodD} />
    </g>)}
    {/* # bunting */}
    <path d="M0 780 Q540 860 1080 780" stroke={P.woodD} strokeWidth={3} fill="none" />
    {Array.from({ length: 12 }, (_, k) => { const x = 40 + k * 90, y = 790 + 40 * Math.sin((k / 11) * Math.PI); return <path key={k} d={`M${x - 24} ${y} L${x + 24} ${y} L${x} ${y + 40} Z`} fill={[P.brick, P.mustard, P.cream, P.green][k % 4]} /> })}
    {/* # cobbled street */}
    <rect y={1440} width={SW} height={SH - 1440} fill="#C9A27A" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 10 }, (_, c) => <ellipse key={`${r}${c}`} cx={c * 120 + (r % 2) * 60} cy={1480 + r * 80} rx={52} ry={22} fill="#B58E68" />))}
    {[90, 990].map((x) => <g key={x}><rect x={x - 8} y={1000} width={16} height={460} fill={P.woodD} /><rect x={x - 30} y={960} width={60} height={60} rx={10} fill="#FFE2A8" stroke={P.woodD} strokeWidth={6} /></g>)}
    {children}
  </g>
)
// # Mia's bakery inside: warm cream walls, wooden shelves of loaves, a copper oven, a counter, a chalk price board
const COUNTER_Y = 1360
const Bakery: React.FC<{ id: string; loaves?: number; children?: React.ReactNode; board?: React.ReactNode }> = ({ id, loaves = 0, children, board }) => (
  <g>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7D9A8" /><stop offset="1" stopColor="#F2C48A" /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-w)`} />
    {Array.from({ length: 14 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={c * 190 + (r % 2) * 95 - 40} y={r * 70 + 20} width={180} height={60} rx={6} fill="#FFFFFF" opacity={0.2} />))}
    {/* # hanging copper pans */}
    {[420, 520, 620].map((x, k) => <g key={x}><path d={`M${x} 120 L${x} ${180 + k * 10}`} stroke={P.woodD} strokeWidth={4} /><circle cx={x} cy={220 + k * 10} r={40 - k * 5} fill={P.copper} /><rect x={x - 6} y={170 + k * 10} width={12} height={20} fill={P.woodD} /></g>)}
    {/* # copper oven with a glowing mouth */}
    <g transform="translate(860 980)">
      <path d="M-170 0 L-170 -300 Q0 -420 170 -300 L170 0 Z" fill={P.copper} /><path d="M-90 -40 L-90 -170 Q0 -230 90 -170 L90 -40 Z" fill="#2A1410" />
      <path d="M-70 -50 L-70 -150 Q0 -200 70 -150 L70 -50 Z" fill="#FF9A3A" opacity={0.8} /><rect x={-40} y={-470} width={80} height={110} fill={P.copper} />
    </g>
    <LightPool id={`${id}-ov`} x={860} y={900} rx={240} ry={160} color="#FFB060" o={0.3} />
    {/* # loaf shelves (fill up to `loaves` of 30 drawn spots — each stands for some of Leo's 100) */}
    {[420, 600, 780].map((y, r) => <g key={y}><rect x={40} y={y} width={600} height={20} rx={6} fill={P.wood} /><rect x={40} y={y + 20} width={600} height={8} fill="#000" opacity={0.12} />
      {Array.from({ length: 10 }, (_, k) => r * 10 + k < loaves && <Loaf key={k} x={80 + k * 56} y={y} s={0.55} />)}</g>)}
    {board}
    {/* # the shop counter */}
    <rect x={0} y={COUNTER_Y} width={SW} height={30} rx={6} fill={P.woodD} />
    <rect x={0} y={COUNTER_Y + 30} width={SW} height={600} fill={P.woodL} />
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={k * 216 + 20} y={COUNTER_Y + 70} width={176} height={360} rx={10} fill={P.wood} opacity={0.45} />)}
    {children}
  </g>
)

// ============================================================ 1: the hook (s1–s2)
const RmHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), y2000 = c('s1:2000'), leoW = c('s1:leo'), jar = c('s1:jar'), hides = c('s1:hides'), bed = c('s1:bed')
  const s2 = c('s2'), never = c('s2:never'), nobody = c('s2:nobody'), steals = c('s2:steals')
  const shot = cut(f, [[s1, 'room'], [s2, 'under']])
  if (shot === 'room') {
    // # night, year 2000 on the calendar: Leo drops a 100-dollar note into his jar, kneels and slides it under the bed
    const drop = easeOut(span(f, leoW + 6, jar))
    const slide = easeInOut(span(f, hides, bed + 8))
    const jx = lerp(330, 560, slide), jy = lerp(1500, 1490, slide)
    const cam = camAt(f, [[s1, 540, 960, 1], [leoW, 460, 1150, 1.12], [hides, 540, 1200, 1.08]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Bedroom id="rmh" year="2000" yearPop={on(f, y2000, 8)}>
            <Jar x={jx} y={jy} s={0.7} note={f >= jar ? 1 : 0} />
            {f < jar && f >= leoW && <Note x={330} y={lerp(1080, 1340, drop)} s={0.6} r={-10} />}
            {leo({ x: f < hides ? 200 : 200 + 60 * slide, y: 1620, s: 1.15, arms: f < hides ? 'hold' : 'work', face: 'happy' })}
          </Bedroom>
        </Shot>
        <Grade id="rmh" tint="#8A7AE0" tintO={0.06} vig={0.5} />
      </g>
    )
  }
  // # 'under': low close under the bed — the jar sits safe in the dark; Leo's cat strolls past and ignores it
  const cat = lerp(1240, -200, span(f, nobody - 6, steals + 40))
  return (
    <g>
      <rect width={SW} height={SH} fill="#1E1428" />
      <rect y={0} width={SW} height={360} fill={P.woodD} />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={300} width={120} height={60} fill={P.wood} opacity={0.6} />)}
      {/* # the quilt hanging over the bed edge, and the bed's springs + slats seen from below */}
      <path d={`M0 360 ${Array.from({ length: 10 }, (_, k) => `Q${k * 108 + 54} 470 ${(k + 1) * 108} 360`).join(' ')} Z`} fill={P.brickL} />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 108 + 30} y={380} width={48} height={50} fill={P.mustard} opacity={0.4} />)}
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c2) => <circle key={`${r}${c2}`} cx={60 + c2 * 120} cy={560 + r * 120} r={30} fill="none" stroke="#4A3A5A" strokeWidth={6} />))}
      {[520, 760, 1000, 1240].map((y) => <rect key={y} x={0} y={y} width={SW} height={22} fill="#3A2A44" />)}
      {[60, 1020].map((x) => <rect key={x} x={x - 30} y={360} width={60} height={1080} fill={P.woodD} />)}
      <rect y={1440} width={SW} height={SH - 1440} fill={P.woodL} />
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={0} y={1480 + k * 90} width={SW} height={5} fill={P.wood} opacity={0.5} />)}
      <LightPool id="rmu-l" x={540} y={1300} rx={420} ry={360} color="#FFE7A0" o={0.18} />
      <Jar x={540} y={1460} s={1.6} glow={on(f, never, 10) * 0.6} />
      {/* # things kept under the bed: a storage box, a sneaker, a toy car, a ball */}
      <g transform="translate(170 1450)"><rect x={-120} y={-170} width={240} height={170} rx={10} fill="#E8C58E" stroke={P.woodD} strokeWidth={5} /><rect x={-120} y={-170} width={240} height={36} fill={P.woodD} opacity={0.3} /><rect x={-30} y={-110} width={60} height={30} rx={6} fill={P.cream} /></g>
      <g transform="translate(900 1450)"><path d="M-90 0 L-90 -50 Q-60 -90 0 -80 L60 -40 Q100 -30 100 0 Z" fill="#D9473A" /><rect x={-92} y={-12} width={194} height={14} rx={6} fill="#FFFFFF" /></g>
      <g transform="translate(780 1450)"><rect x={-50} y={-44} width={100} height={36} rx={10} fill="#5AA8E0" /><rect x={-26} y={-66} width={52} height={26} rx={6} fill="#9AD8FF" /><circle cx={-28} cy={-6} r={12} fill={P.ink} /><circle cx={28} cy={-6} r={12} fill={P.ink} /></g>
      <circle cx={330} cy={1400} r={44} fill={P.mustard} /><path d="M290 1400 Q330 1380 370 1400" stroke="#FFFFFF" strokeWidth={6} fill="none" />
      {/* # dust bunnies */}
      {[[180, 1450], [880, 1460], [300, 1470]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={34} ry={14} fill="#8A7A8A" opacity={0.6} />)}
      {/* # the cat walks by */}
      {f >= nobody - 6 && <g transform={`translate(${cat} 1440)`}>
        <ellipse cx={0} cy={-70} rx={110} ry={56} fill="#F2A65A" /><circle cx={-110} cy={-110} r={46} fill="#F2A65A" />
        <path d="M-140 -146 L-130 -186 L-108 -152 M-96 -150 L-80 -186 L-74 -146" fill="#F2A65A" />
        <circle cx={-124} cy={-112} r={6} fill={P.ink} /><circle cx={-100} cy={-112} r={6} fill={P.ink} />
        <path d="M110 -90 Q170 -150 150 -210" stroke="#F2A65A" strokeWidth={20} fill="none" strokeLinecap="round" />
        {[-70, -30, 40, 80].map((x) => <rect key={x} x={x - 10} y={-30} width={20} height={34} rx={8} fill="#E08A3A" />)}
      </g>}
      <Grade id="rmu" tint="#8A7AE0" tintO={0.05} vig={0.6} />
    </g>
  )
}

// ============================================================ 2: half (s3–s4)
const RmHalf: React.FC<PieceProps> = ({ f, c }) => {
  const s3 = c('s3'), today = c('s3:today'), buys = c('s3:buys'), half = c('s3:half')
  const s4 = c('s4'), other = c('s4:other'), go = c('s4:go')
  // # today, in the market street: Leo holds out the same note; the grocery basket at his feet fills with the
  // # same shopping it held in 2000 (ghost outline) — but only half of it really appears
  const items = ['apple', 'milk', 'bread', 'cheese', 'eggs', 'jam', 'carrot', 'honey']
  const filled = f < buys ? 0 : Math.min(8, Math.floor((f - buys) / 3) + 1)
  const real = 4
  const cam = camAt(f, [[s3, 540, 1000, 1], [half, 560, 1180, 1.12], [s4, 520, 1100, 1.08]], 30)
  const Item: React.FC<{ k: number; ghost?: boolean }> = ({ k, ghost }) => {
    const x = 620 + (k % 4) * 90, y = 1520 - Math.floor(k / 4) * 110
    const o = ghost ? 0.25 : 1
    const kind = items[k]
    return <g transform={`translate(${x} ${y})`} opacity={o}>
      {kind === 'apple' && <circle r={34} fill="#D9473A" />}
      {kind === 'milk' && <><rect x={-24} y={-70} width={48} height={90} rx={6} fill="#FFFFFF" /><rect x={-24} y={-40} width={48} height={22} fill="#5AA8E0" /></>}
      {kind === 'bread' && <Loaf x={0} y={20} s={0.6} />}
      {kind === 'cheese' && <path d="M-40 20 L40 20 L40 -16 L-40 -40 Z" fill="#F4C24A" />}
      {kind === 'eggs' && <><rect x={-44} y={-10} width={88} height={30} rx={6} fill="#C9A27A" />{[-24, 0, 24].map((d) => <ellipse key={d} cx={d} cy={-14} rx={12} ry={16} fill="#FFF4DE" />)}</>}
      {kind === 'jam' && <><rect x={-28} y={-50} width={56} height={70} rx={10} fill="#B23A5A" /><rect x={-30} y={-62} width={60} height={18} rx={4} fill={P.cream} /></>}
      {kind === 'carrot' && <><path d="M-10 -50 L10 -50 L0 30 Z" fill="#F28A2A" /><path d="M0 -50 l-14 -24 M0 -50 l14 -24" stroke={P.green} strokeWidth={8} /></>}
      {kind === 'honey' && <><rect x={-30} y={-56} width={60} height={76} rx={14} fill={P.mustard} /><rect x={-24} y={-66} width={48} height={14} rx={4} fill={P.woodD} /></>}
    </g>
  }
  return (
    <g>
      <Shot cam={cam}>
        <Town id="rmt">
          {/* # a wicker basket */}
          <g transform="translate(750 1580)"><path d="M-220 -80 L220 -80 L190 60 L-190 60 Z" fill={P.woodL} stroke={P.woodD} strokeWidth={6} />
            {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-200 + k * 80} -78 L${-180 + k * 76} 58`} stroke={P.wood} strokeWidth={5} />)}
            <path d="M-200 -80 Q0 -300 200 -80" stroke={P.woodD} strokeWidth={14} fill="none" /></g>
          {f >= buys && items.map((_, k) => k < filled && <Item key={k} k={k} ghost={k >= real || f < half} />)}
          {f >= half && items.slice(0, real).map((_, k) => <Item key={`r${k}`} k={k} />)}
          {leo({ x: 300, y: 1640, s: 1.2, arms: f >= other ? 'shrug' : 'offer', face: f >= half ? 'worried' : 'calm' })}
          {f < other && (() => { const h = kidHand(300, 1640, 1.2, 'offer'); return <Note x={h.x + 30} y={h.y - 20} s={0.55} r={-6} fade={on(f, half, 10) * 0.6} /> })()}
          {f >= go && <g opacity={on(f, go, 8)}><circle cx={300} cy={940} r={60} fill={P.cream} stroke={P.ink} strokeWidth={6} /><text x={300} y={968} textAnchor="middle" fill={P.ink} style={{ font: '900 84px "Bebas Neue", "Inter"' }}>?</text></g>}
        </Town>
      </Shot>
      {f >= today && f < today + 12 && <rect width={SW} height={SH} fill="#FFFFFF" opacity={0.3 * (1 - span(f, today, today + 12))} />}
      <Grade id="rmt" tint="#FFC070" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ 3: Mia's bakery (s5–s6)
const RmBakery: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), miaW = c('s5:mia'), bakery = c('s5:bakery')
  const s6 = c('s6'), back = c('s6:back'), y2000 = c('s6:2000'), bread = c('s6:bread'), one = c('s6:one'), jar = c("s6:leo's"), buy = c('s6:buy'), hundred = c('s6:100'), loaves = c('s6:loaves')
  const shot = cut(f, [[s5, 'front'], [s6, 'inside']])
  if (shot === 'front') {
    // # Mia's bakery on the market street: a bread-shaped sign, a window full of loaves; Mia steps out and waves
    const cam = camAt(f, [[s5, 540, 1000, 1.02], [bakery, 540, 1060, 1.1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Town id="rmb">
            <g transform="translate(370 820)">
              <rect x={60} y={140} width={240} height={110} rx={50} fill={P.bread} stroke={P.breadD} strokeWidth={6} />
              {[110, 160, 210].map((x) => <path key={x} d={`M${x} 160 q14 30 24 60`} stroke={P.breadD} strokeWidth={6} fill="none" />)}
              {[0, 1, 2].map((k) => <Loaf key={k} x={80 + k * 50} y={520} s={0.5} />)}
            </g>
            {mia({ x: 540, y: 1640, s: 1.15, arms: f >= miaW ? 'cheer' : 'stand', face: 'happy', bob: f >= miaW && f < miaW + 8 ? -10 : 0 })}
            {leo({ x: 230, y: 1660, s: 1.05, arms: 'stand', face: 'happy' })}
          </Town>
        </Shot>
        <Grade id="rmb" tint="#FFC070" tintO={0.06} vig={0.4} />
      </g>
    )
  }
  // # 'inside': morning in the bakery; a 1-dollar tag on a loaf; Leo empties his jar note on the counter and the
  // # shelves fill with loaves — 100 loaves (each shelf loaf stands for a few)
  const fill = f < buy ? 0 : Math.min(30, Math.floor((f - buy) / 0.9))
  const cam = camAt(f, [[s6, 540, 1000, 1], [bread, 560, 1100, 1.08], [buy, 400, 900, 1.05]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Bakery id="rmi" loaves={fill}>
          {mia({ x: 820, y: COUNTER_Y + 250, s: 1.1, arms: f >= bread ? 'offer' : 'stand', face: 'happy', flip: true })}
          <Loaf x={640} y={COUNTER_Y} s={1.3} />
          {f >= one && <PriceTag x={700} y={COUNTER_Y - 150} text="$1" pop={on(f, one, 8)} s={1.1} />}
          {leo({ x: 260, y: COUNTER_Y + 320, s: 1.2, arms: f >= jar ? 'hold' : 'stand', face: 'happy' })}
          {f >= jar && <Jar x={260} y={COUNTER_Y + 320 - 205 * 1.2 + 120} s={0.42} />}
          {f >= hundred && <Tag f={f} at={hundred} x={340} y={880} text="100" color={P.cream} ink={P.ink} s={1.3} />}
          {f >= back && f < y2000 - 1 && null}
          {f >= loaves && null}
        </Bakery>
      </Shot>
      <Grade id="rmi" tint="#FFB060" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ 4: Mia's costs (s7–s8)
const RmCosts: React.FC<PieceProps> = ({ f, c }) => {
  const s7 = c('s7'), pays = c('s7:pays'), flour = c('s7:flour'), rent = c('s7:rent'), helpers = c('s7:helpers')
  const s8 = c('s8'), costs = c('s8:costs'), more = c('s8:more'), just = c('s8:just'), cents = c('s8:cents')
  const shot = cut(f, [[s7, 'kitchen'], [s8, 'tag']])
  if (shot === 'kitchen') {
    // # the back kitchen: Mia hands coins to the miller for a flour sack, to the landlord at the door for rent,
    // # then a helper kid starts kneading — each one costs a little more every year
    const cam = camAt(f, [[s7, 540, 1000, 1], [flour, 380, 1050, 1.08], [rent, 700, 1050, 1.08], [helpers, 540, 1000, 1]], 26)
    const coin = (at: number, x1: number) => {
      if (f < at - 6) return null
      const t = easeInOut(span(f, at - 6, at + 6))
      return <g opacity={1 - span(f, at + 14, at + 22)}>{[0, 1, 2].map((k) => <Cent key={k} x={lerp(540, x1, t) + k * 16} y={lerp(1160, 1140, t) - 90 * Math.sin(t * Math.PI) - k * 10} s={0.6} />)}</g>
    }
    return (
      <g>
        <Shot cam={cam}>
          <Bakery id="rmk" loaves={14}>
            {/* # back-door on the right (the landlord) and flour sacks on the left */}
            <rect x={860} y={700} width={200} height={660} rx={8} fill={P.woodD} /><rect x={880} y={720} width={160} height={260} fill="#FFE2A8" opacity={0.7} />
            {f >= flour - 6 && <g opacity={on(f, flour - 6, 8)}>{[[150, 1360], [270, 1360], [210, 1250]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><path d="M-60 0 L-50 -120 Q0 -140 50 -120 L60 0 Z" fill="#F4EFE6" stroke="#C9BFAE" strokeWidth={4} /><path d="M-20 -70 l16 -20 l16 20 l-16 20 Z" fill={P.mustard} /></g>)}</g>}
            {f >= rent - 4 && <Kid x={960} y={COUNTER_Y + 10} s={1} c="#6A6A8A" cd="#4A4A6A" arms="offer" face="calm" flip />}
            {f >= helpers && <Kid x={420} y={COUNTER_Y + 250} s={0.9} c={P.mustard} cd="#B07A14" arms="work" face="happy" />}
            {mia({ x: 600, y: COUNTER_Y + 250, s: 1.1, arms: f >= pays ? 'offer' : 'stand', face: 'calm', flip: f >= rent && f < helpers })}
            {coin(flour, 230)}{coin(rent, 930)}{coin(helpers, 440)}
          </Bakery>
        </Shot>
        <Grade id="rmk" tint="#FFB060" tintO={0.07} vig={0.5} />
      </g>
    )
  }
  // # 'tag': close on the loaf's price tag — the number ticks up a few cents: $1.00 → $1.03
  const cents2 = f < more ? 0 : f < cents ? 1 + Math.floor(2 * span(f, more, cents)) : 3
  const cam = camAt(f, [[s8, 540, 1000, 1], [just, 600, 900, 1.2]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Bakery id="rmg" loaves={30}>
          <Loaf x={540} y={COUNTER_Y} s={2.4} />
          <PriceTag x={720} y={COUNTER_Y - 330} text={`$1.0${cents2}`} s={1.9} r={-6} />
          {f >= costs && mia({ x: 220, y: COUNTER_Y + 250, s: 1.0, arms: 'stand', face: 'calm' })}
        </Bakery>
      </Shot>
      <Grade id="rmg" tint="#FFB060" tintO={0.06} vig={0.5} />
    </g>
  )
}

// ============================================================ 5: a few cents (s9–s10)
const RmCents: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), notices = c('s9:notices'), s10 = c('s10'), year = c('s10:year'), after = c('s10:after'), stack = c('s10:stack'), up = c('s10:up')
  const shot = cut(f, [[s9, 'counter'], [s10, 'stack']])
  if (shot === 'counter') {
    // # town kids buy bread happily, hand over their coins, nobody even looks at the tag
    const cam = camAt(f, [[s9, 540, 1000, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Bakery id="rmc" loaves={24}>
            <PriceTag x={520} y={COUNTER_Y - 120} text="$1.03" s={0.9} />
            {mia({ x: 820, y: COUNTER_Y + 250, s: 1.05, arms: 'offer', face: 'happy', flip: true })}
            <Kid x={230} y={COUNTER_Y + 300} s={1.0} c="#6A9A4A" cd="#4A7A2A" arms={f >= notices ? 'hug' : 'offer'} face="happy" />
            <Kid x={430} y={COUNTER_Y + 330} s={0.95} c={P.mustard} cd="#B07A14" arms="stand" face="happy" />
            {f >= notices && <Loaf x={230} y={COUNTER_Y + 300 - 218} s={0.7} />}
          </Bakery>
        </Shot>
        <Grade id="rmc" tint="#FFB060" tintO={0.06} vig={0.45} />
      </g>
    )
  }
  // # 'stack': on the counter, one copper cent lands for each year — the stack climbs taller and taller
  const n = f < year ? 1 : Math.min(26, 1 + Math.floor((f - year) / 2.4))
  const cam = camAt(f, [[s10, 540, 1100, 1.1], [stack, 540, 900, 1]], 34)
  return (
    <g>
      <Shot cam={cam}>
        <Bakery id="rms" loaves={20}>
          <Loaf x={330} y={COUNTER_Y} s={1.6} />
          {Array.from({ length: n }, (_, k) => <Cent key={k} x={700 + (k % 2) * 4} y={COUNTER_Y - 6 - k * 22} s={1.3} />)}
          {/* # the newest cent drops in from above */}
          {f >= year && n < 26 && <Cent x={700} y={lerp(200, COUNTER_Y - 6 - n * 22, span(f, year + (n - 1) * 2.4, year + n * 2.4))} s={1.3} />}
          {f >= after && f < after - 1 && null}{f >= up && f < up - 1 && null}
        </Bakery>
      </Shot>
      <Grade id="rms" tint="#FFB060" tintO={0.06} vig={0.5} />
    </g>
  )
}

// ============================================================ 6: 26 years later (s11–s12)
const RmLater: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), years = c('s11:years'), loaf = c('s11:loaf'), two = c('s11:two')
  const s12 = c('s12'), opens = c('s12:opens'), still = c('s12:still'), now = c('s12:now'), fifty = c('s12:50'), loaves = c('s12:loaves')
  const shot = cut(f, [[s11, 'tag'], [s12, 'jar'], [now, 'shelf']])
  if (shot === 'tag') {
    // # the same bakery 26 years on: ivy on the walls, the oven older — the same loaf now wears a $2 tag
    const cam = camAt(f, [[s11, 540, 1000, 1], [loaf, 600, 1050, 1.12]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Bakery id="rml" loaves={30}>
            {/* # ivy creeping over the wall = time has passed */}
            {Array.from({ length: 14 }, (_, k) => <ellipse key={k} cx={30 + (k % 7) * 30} cy={200 + k * 60} rx={26} ry={16} fill={P.green} opacity={on(f, years, 12)} transform={`rotate(${k * 30} ${30 + (k % 7) * 30} ${200 + k * 60})`} />)}
            <Loaf x={540} y={COUNTER_Y} s={1.8} />
            <PriceTag x={720} y={COUNTER_Y - 240} text={f >= two ? '$2' : '$1.03'} s={1.6} pop={1} r={-4} />
            {mia({ x: 240, y: COUNTER_Y + 250, s: 1.05, arms: 'stand', face: 'calm' })}
          </Bakery>
        </Shot>
        {f >= s11 && f < s11 + 14 && <rect width={SW} height={SH} fill="#FFFFFF" opacity={0.35 * (1 - span(f, s11, s11 + 14))} />}
        <Grade id="rml" tint="#E0A070" tintO={0.08} vig={0.5} />
      </g>
    )
  }
  if (shot === 'jar') {
    // # back in the bedroom: Leo pulls the dusty jar from under the bed and pops the lid — still one 100-dollar note
    const cam = camAt(f, [[s12, 540, 1200, 1.05], [still, 520, 1250, 1.15]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Bedroom id="rmj" light="dusk" year="2026">
            <Jar x={560} y={1640} s={0.95} open={easeOut(span(f, opens, opens + 12))} glow={on(f, still, 10)} />
            {[[440, 1500], [690, 1520]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={30} ry={10} fill="#C9BFAE" opacity={0.7} />)}
            {leo({ x: 300, y: 1700, s: 1.15, arms: 'point', face: f >= still ? 'happy' : 'calm' })}
          </Bedroom>
        </Shot>
        <Grade id="rmj" tint="#FF9A6A" tintO={0.08} vig={0.5} />
      </g>
    )
  }
  // # 'shelf': at the bakery Leo lays down the note — only half the shelves fill: 50 loaves where 100 used to be
  const fill = Math.min(15, Math.floor((f - now) / 1.2))
  const cam = camAt(f, [[now, 400, 900, 1.05]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <Bakery id="rmf" loaves={fill}>
          {/* # ghost outlines of the other 15 shelf spots — the loaves he used to get */}
          {[420, 600, 780].map((y, r) => Array.from({ length: 10 }, (_, k) => r * 10 + k >= 15 && <g key={`${r}${k}`} opacity={0.22 * on(f, fifty, 10)}><Loaf x={80 + k * 56} y={y} s={0.55} /></g>))}
          {mia({ x: 840, y: COUNTER_Y + 250, s: 1.05, arms: 'offer', face: 'calm', flip: true })}
          {leo({ x: 280, y: COUNTER_Y + 320, s: 1.2, arms: 'shrug', face: 'worried' })}
          <Note x={560} y={COUNTER_Y - 20} s={0.8} r={-6} />
          {f >= fifty && <Tag f={f} at={fifty} x={300} y={880} text="50" color={P.cream} ink={P.ink} s={1.3} />}
          {f >= loaves && null}
        </Bakery>
      </Shot>
      <Grade id="rmf" tint="#E0A070" tintO={0.08} vig={0.5} />
    </g>
  )
}

// ============================================================ 7: that's inflation (s13)
const RmInflation: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), inflation = c('s13:inflation'), prices = c('s13:prices'), up = c('s13:up'), dollar = c('s13:dollar'), less = c('s13:less')
  // # over the market square every shop's price tag floats up on a balloon; down below, the note in Leo's mitten
  // # shrinks a little, smaller and smaller
  const rise = easeInOut(span(f, prices, up + 30))
  const shrink = easeInOut(span(f, dollar - 4, less + 10))
  const cam = camAt(f, [[s13, 540, 1100, 1], [prices, 540, 900, 1], [dollar, 400, 1250, 1.15]], 34)
  const tags = [['$1', 200, 900, P.brick], ['$3', 420, 820, P.mustard], ['$5', 650, 880, P.plum], ['$2', 880, 840, P.green]] as const
  return (
    <g>
      <Shot cam={cam}>
        <Town id="rmn">
          {tags.map(([t, x, y, col], k) => {
            const dy = -540 * rise - k * 30 * rise
            return <g key={k} opacity={on(f, inflation + k * 3, 8)}>
              <path d={`M${x} ${y + dy - 40} Q${x + 10} ${y + dy - 100} ${x} ${y + dy - 160}`} stroke={P.woodD} strokeWidth={3} fill="none" />
              <ellipse cx={x} cy={y + dy - 220} rx={64} ry={76} fill={col} /><path d={`M${x - 10} ${y + dy - 146} L${x + 10} ${y + dy - 146} L${x} ${y + dy - 134} Z`} fill={col} />
              <ellipse cx={x - 22} cy={y + dy - 246} rx={14} ry={22} fill="#FFFFFF" opacity={0.4} />
              <PriceTag x={x} y={y + dy} text={t} s={0.8} />
            </g>
          })}
          {leo({ x: 360, y: 1660, s: 1.15, arms: 'offer', face: f >= less ? 'sad' : 'calm' })}
          {(() => { const h = kidHand(360, 1660, 1.15, 'offer'); return <Note x={h.x + 30} y={h.y - 20} s={0.6 * (1 - 0.5 * shrink)} r={-6} /> })()}
        </Town>
      </Shot>
      <Grade id="rmn" tint="#FFC070" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ 8: it's real — America (s14)
const RmReal: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), story = c('s14:story'), america = c('s14:america'), doubled = c('s14:doubled'), since = c('s14:since')
  // # the fable's storybook page closes and we're on a real American main street: a flag, a diner and a grocery;
  // # in the grocery window the shopping basket's price board doubles
  const book = 1 - easeInOut(span(f, story - 6, story + 12))
  const twice = easeOut(span(f, doubled - 4, doubled + 12))
  return (
    <g>
      {/* # a real main street, cooler daylight palette (not the fable's honey tones) */}
      <defs><linearGradient id="rmr-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC0EA" /><stop offset="1" stopColor="#D8EEFA" /></linearGradient></defs>
      <rect width={SW} height={SH} fill="url(#rmr-s)" />
      {[[0, 520, 300, '#B85A44'], [300, 580, 260, '#E7E2D6'], [560, 500, 280, '#5A7A9A'], [840, 560, 260, '#C98A4A']].map(([x, y, w, col], k) => <g key={k}>
        <rect x={+x} y={+y} width={+w} height={1450 - +y} fill={String(col)} />
        {Array.from({ length: 6 }, (_, j) => <rect key={j} x={+x + 30 + (j % 2) * (+w / 2 - 10)} y={+y + 40 + Math.floor(j / 2) * 150} width={+w / 2 - 60} height={100} rx={6} fill="#EAF4FA" opacity={0.85} />)}</g>)}
      {/* # US flag */}
      <rect x={140} y={300} width={10} height={360} fill="#9AA4AC" />
      <g transform="translate(150 310)">{Array.from({ length: 7 }, (_, k) => <rect key={k} y={k * 20} width={240} height={10} fill="#C8102E" />)}<rect y={10} width={240} height={10} fill="#FFFFFF" opacity={0} /><rect width={100} height={80} fill="#1F3A7A" />
        {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={14 + (k % 4) * 24} cy={14 + Math.floor(k / 4) * 24} r={5} fill="#FFFFFF" />)}</g>
      {/* # grocery window with a basket and a price board */}
      <g transform="translate(540 1120)">
        <rect x={-300} y={-260} width={600} height={340} rx={14} fill="#FFF8E8" stroke="#3A4A5A" strokeWidth={10} />
        <path d="M-160 20 L160 20 L130 -80 L-130 -80 Z" fill={P.woodL} stroke={P.woodD} strokeWidth={5} />
        {[[-90, -110, '#D9473A'], [-20, -120, P.mustard], [60, -110, '#5AA8E0'], [110, -100, P.green]].map(([x, y, col], k) => <circle key={k} cx={+x} cy={+y} r={34} fill={String(col)} />)}
        <g transform="translate(200 -190)"><rect x={-90} y={-50} width={180} height={100} rx={10} fill="#2E2A26" stroke={P.woodL} strokeWidth={6} />
          <text x={0} y={22} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 64px "Bebas Neue", "Inter"' }}>{twice > 0.5 ? '×2' : '×1'}</text></g>
      </g>
      <rect y={1450} width={SW} height={SH - 1450} fill="#9AA4AC" /><rect y={1450} width={SW} height={30} fill="#C9CFD4" />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 + 60} y={1680} width={110} height={16} fill="#FFFFFF" opacity={0.7} />)}
      {/* # an American shopper with a full bag, reading the board */}
      <Kid x={820} y={1700} s={1.0} c="#2A5AB0" cd="#1A3A80" arms={f >= doubled ? 'shrug' : 'hug'} face={f >= doubled ? 'surprised' : 'calm'} flip />
      {f >= since && <PriceTag x={300} y={1260} text="2000" s={0.8} pop={on(f, since, 8)} />}
      {/* # the storybook pages fold away at the start */}
      {book > 0 && <g opacity={book}><rect width={SW} height={SH} fill="#FFE3A8" /><rect x={540 - 8} y={0} width={16} height={SH} fill="#D9A86A" /></g>}
      {f >= america && f < america - 1 && null}
      <Grade id="rmr" tint="#CFE8FF" tintO={0.05} vig={0.4} />
    </g>
  )
}

// ============================================================ 9: the twist (s15–s17)
const RmEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), lose = c('s15:lose'), coins = c('s15:coins'), weaker = c('s15:weaker'), year = c('s15:year')
  const s16 = c('s16'), twist = c('s16:twist'), s17 = c('s17'), spent = c('s17:spent'), shrink = c('s17:shrink'), sit = c('s17:sit'), still = c('s17:still')
  const shot = cut(f, [[s15, 'coins'], [s16, 'jar']])
  if (shot === 'coins') {
    // # dusk in the bedroom: Leo counts every coin in the jar — all still there — but each coin dulls and shrinks
    const dull = easeInOut(span(f, weaker - 4, year + 20))
    const cam = camAt(f, [[s15, 540, 1200, 1.05], [coins, 520, 1300, 1.18]], 34)
    return (
      <g>
        <Shot cam={cam}>
          <Bedroom id="rme" light="dusk" year="2026">
            <Jar x={620} y={1680} s={1.05} note={0} coins={12} dull={dull} />
            {leo({ x: 300, y: 1700, s: 1.15, arms: f >= lose ? 'point' : 'hold', face: f >= weaker ? 'sad' : 'calm' })}
          </Bedroom>
        </Shot>
        <Grade id="rme" tint="#FF9A6A" tintO={0.08} vig={0.5} />
      </g>
    )
  }
  // # 'jar': the twist — the camera settles on the jar alone on the floor under the window as night falls;
  // # the note inside slowly shrinks while nothing else moves: it just has to sit still
  const night = easeInOut(span(f, s17, still + 40))
  const small = easeInOut(span(f, shrink - 6, still + 30))
  const cam = camAt(f, [[s16, 540, 1200, 1], [spent, 560, 1300, 1.1]], 40)
  return (
    <g>
      <Shot cam={cam}>
        <Bedroom id="rmz" light="dusk">
          <Jar x={560} y={1660} s={1.1} note={1 - 0.5 * small} fade={small} glow={on(f, twist, 10) * (1 - night)} />
          {/* # Leo's cat curled up asleep on the rug beside the jar */}
          <g transform="translate(860 1730)"><ellipse cx={0} cy={-40} rx={110} ry={50} fill="#F2A65A" /><circle cx={-90} cy={-56} r={40} fill="#F2A65A" /><path d="M-116 -86 L-108 -120 L-90 -92 M-80 -92 L-66 -122 L-60 -88" fill="#F2A65A" /><path d="M-104 -58 q8 6 16 0 M-84 -58 q8 6 16 0" stroke="#3A2430" strokeWidth={4} fill="none" /><path d="M100 -30 Q150 -10 120 20 Q60 30 0 10" stroke="#E08A3A" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
        </Bedroom>
        <rect width={SW} height={SH} fill={P.night} opacity={0.25 * night} />
        <Rays id="rmz-r" x={800} y={300} angle={30} len={1500} n={3} color="#FFE2A8" o={0.1 * (1 - night)} />
        {f >= sit && null}
      </Shot>
      <Grade id="rmz" tint="#8A7AE0" tintO={0.06} vig={0.55} />
    </g>
  )
}

export const STORYJAR = [
  makePiece('rm-hook', 'Jar hook: night in Leo\'s bedroom, the wall calendar says 2000; Leo drops a 100-dollar note into a glass jar and slides it under his bed; then a low shot under the bed — the jar sits safe while his cat strolls past', {
    canvas: 'tall', mood: 'light', Component: RmHook,
    beats: [...beat('s1', ['', '2000', 'leo', 'jar', 'hides', 'bed']), ...beat('s2', ['', 'never', 'nobody', 'steals'])],
    scenes: [
      { at: 's1', name: 'Leo\'s bedroom at night', drawn: ['window with moon and stars', 'wall calendar 2000', 'wooden bed with quilt', 'rug', 'glass jar', '100-dollar note', 'Leo'] },
      { at: 's2', name: 'under the bed', drawn: ['jar in the dark', 'bed slats', 'floorboards', 'dust bunnies', 'cat walking past'] },
    ],
    sfx: [] }),
  makePiece('rm-half', 'Jar half: today on the market street Leo holds out the same note; the basket fills with the same shopping as in 2000 — but only half of it is really there, the rest just ghost outlines; Leo shrugs, puzzled', {
    canvas: 'tall', mood: 'light', Component: RmHalf,
    beats: [...beat('s3', ['', 'today', 'buys', 'half']), ...beat('s4', ['', 'other', 'go'])],
    scenes: [{ at: 's3', name: 'market town street', drawn: ['brick and mustard shop fronts', 'awnings', 'bunting', 'cobbles', 'lamp posts', 'wicker basket of groceries', 'Leo'] }],
    sfx: [] }),
  makePiece('rm-bakery', 'Jar bakery: Mia waves outside her bread-sign bakery; inside, a loaf wears a $1 tag and Leo\'s jar buys 100 loaves as the wooden shelves fill', {
    canvas: 'tall', mood: 'light', Component: RmBakery,
    beats: [...beat('s5', ['', 'mia', 'bakery']), ...beat('s6', ['', 'back', '2000', 'bread', 'one', "leo's", 'buy', '100', 'loaves'])],
    scenes: [
      { at: 's5', name: 'bakery front on the market street', drawn: ['bread-shaped sign', 'window of loaves', 'shop fronts', 'bunting', 'Mia', 'Leo'] },
      { at: 's6', name: 'inside the bakery', drawn: ['copper oven', 'shelves of loaves', 'wooden counter', '$1 price tag', 'Mia', 'Leo with jar'] },
    ],
    sfx: [] }),
  makePiece('rm-costs', 'Jar costs: in the bakery kitchen Mia pays coins for flour sacks, for rent to the landlord at the back door, for a helper who kneads; then close on the loaf\'s tag ticking $1.00 → $1.03', {
    canvas: 'tall', mood: 'light', Component: RmCosts,
    beats: [...beat('s7', ['', 'pays', 'flour', 'rent', 'helpers']), ...beat('s8', ['', 'costs', 'more', 'just', 'cents'])],
    scenes: [
      { at: 's7', name: 'bakery kitchen', drawn: ['copper oven', 'flour sacks', 'back door with landlord', 'helper kneading', 'Mia', 'copper coins'] },
      { at: 's8', name: 'price tag close-up', drawn: ['big loaf', 'price tag', 'shelves of loaves', 'oven glow'] },
    ],
    sfx: [] }),
  makePiece('rm-cents', 'Jar cents: town kids happily buy bread without looking at the $1.03 tag; then copper cents drop onto the counter one per year and stack up taller and taller', {
    canvas: 'tall', mood: 'light', Component: RmCents,
    beats: [...beat('s9', ['', 'notices']), ...beat('s10', ['', 'year', 'after', 'stack', 'up'])],
    scenes: [
      { at: 's9', name: 'bakery counter with customers', drawn: ['counter', 'shelves of loaves', 'price tag', 'Mia', 'two town kids'] },
      { at: 's10', name: 'stack of cents on the counter', drawn: ['tower of copper cents', 'loaf', 'shelves', 'oven'] },
    ],
    sfx: [] }),
  makePiece('rm-later', 'Jar later: 26 years on, ivy on the bakery wall and the same loaf wears a $2 tag; Leo pulls the dusty jar from under his bed — still 100 dollars; at the bakery only half the shelves fill: 50 loaves, ghost outlines where the rest used to be', {
    canvas: 'tall', mood: 'light', Component: RmLater,
    beats: [...beat('s11', ['', 'years', 'loaf', 'two']), ...beat('s12', ['', 'opens', 'still', 'now', '50', 'loaves'])],
    scenes: [
      { at: 's11', name: 'bakery 26 years later', drawn: ['ivy on the wall', 'big loaf', '$2 price tag', 'oven', 'Mia'] },
      { at: 's12', name: 'Leo\'s bedroom at dusk', drawn: ['bed', 'dusk window', 'calendar 2026', 'opened jar', 'Leo'] },
      { at: 's12:now', name: 'bakery half-filled shelves', drawn: ['half-filled shelves', 'ghost loaves', 'note on the counter', 'Mia', 'Leo'] },
    ],
    sfx: [] }),
  makePiece('rm-inflation', 'Jar inflation: over the market square every shop\'s price tag floats up on a coloured balloon, while the note in Leo\'s mitten shrinks smaller and smaller', {
    canvas: 'tall', mood: 'light', Component: RmInflation,
    beats: beat('s13', ['', 'inflation', 'prices', 'up', 'dollar', 'less']),
    scenes: [{ at: 's13', name: 'market square with price balloons', drawn: ['shop fronts', 'bunting', 'four balloons with price tags', 'cobbles', 'Leo with shrinking note'] }],
    sfx: [] }),
  makePiece('rm-real', 'Jar real: the storybook folds away onto a real American main street with a US flag; in a grocery window the price board for the same basket goes ×1 → ×2 since 2000, a shopper looks surprised', {
    canvas: 'tall', mood: 'light', Component: RmReal,
    beats: beat('s14', ['', 'story', 'america', 'doubled', 'since']),
    scenes: [{ at: 's14', name: 'American main street', drawn: ['US flag', 'shop buildings', 'grocery window', 'basket of groceries', 'price board', 'road', 'shopper'] }],
    sfx: [['s14:doubled', 'pop', 0.3]] }),
  makePiece('rm-end', 'Jar twist: at dusk Leo counts his coins — every one still there — but they dull and shrink; then the jar sits alone under the window as night falls and the note inside quietly shrinks: money just has to sit still', {
    canvas: 'tall', mood: 'light', Component: RmEnd,
    beats: [...beat('s15', ['', 'lose', 'coins', 'weaker', 'year']), ...beat('s16', ['', 'twist']), ...beat('s17', ['', 'spent', 'shrink', 'sit', 'still'])],
    scenes: [
      { at: 's15', name: 'bedroom at dusk with coins', drawn: ['dusk window', 'bed', 'calendar 2026', 'jar of coins', 'Leo'] },
      { at: 's16', name: 'jar alone at nightfall', drawn: ['jar with shrinking note', 'bed', 'window', 'rug', 'falling night light'] },
    ],
    sfx: [] }),
]
