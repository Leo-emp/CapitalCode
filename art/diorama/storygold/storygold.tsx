// ============================================================
// STORY SHORT — "Gold Lost a Third of Its Value This Year"
// (2026-11-21, job 20261121-0749_gold-lost-a-third-of-its-value-this-year).
// Storytelling device: TOLD BACKWARDS — open on the November low in the rain, REWIND to the January
// record in the snow, then explain the "why" as a tale of two vaults (owner 2026-11-21: every video
// its own storytelling).
// Own art direction: emerald + antique gold + ivory; a jeweller's window on a rainy night (blue) vs a
// snowy festive January (warm), a marble vault hall, a central-bank square, an hourglass finale.
// No top labels; numbers only on price tags/screens when spoken; 1–3 SFX.
// Sourced: GoldSilver.com Gold Price Outlook Nov 2026 (CBS: $5,589.38 Jan 28; Reuters: $3,513.54 Nov 20;
// FRED 10-yr real yield 2.88%; CME FedWatch ~99% Dec 9 hike; WGC central banks 675 t in 2026).
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, camAt, Cast, cut, FLOOR, Grade, LightPool, Rays, Shot, SW, SH, Tag, walking, type At } from '../story/kit'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const AT = (x: number, y = FLOOR, scale = 1.2): At => ({ x, y, scale })

// ------------------------------------------------------------ palette
const P = {
  emerald: '#1F6A52', emeraldD: '#144A3A', emeraldL: '#3F9A78', gold: '#F2C14E', goldD: '#B8862A', goldL: '#FFE29A', ivory: '#FBF5E6', ivoryD: '#E8DCC0',
  rain: '#2A3A5A', rainL: '#4A5A80', snow: '#FFFFFF', marble: '#D8CBB0', marbleD: '#B8A888', ink: '#22261F', red: '#D9473A', green: '#3FB06A', wood: '#7A4A2A',
}

// ============================================================ props
// # a gold bar (trapezoid ingot with a stamped face), optional `cut` = fraction sliced off the right end
const Bar: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number }> = ({ x, y, s = 1, r = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-20} rx={220} ry={120} fill={P.goldL} opacity={0.35 * glow} />}
    <path d="M-150 30 L150 30 L110 -50 L-110 -50 Z" fill={P.goldD} />
    <path d="M-110 -50 L110 -50 L90 -80 L-90 -80 Z" fill={P.goldL} />
    <path d="M-150 30 L-110 -50 L-90 -80 L-130 0 Z" fill={P.gold} opacity={0.6} />
    <rect x={-70} y={-40} width={140} height={50} rx={6} fill="none" stroke={P.goldL} strokeWidth={4} opacity={0.7} />
    <path d="M-120 -70 L-40 -70" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
  </g>
)
const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={6} rx={36} ry={12} fill={P.goldD} /><ellipse rx={36} ry={12} fill={P.gold} /><ellipse rx={22} ry={6} fill="none" stroke={P.goldD} strokeWidth={3} /></g>
)
// # a price tag card on a little brass stand
const Price: React.FC<{ x: number; y: number; text: string; s?: number; pop?: number; red?: boolean }> = ({ x, y, text, s = 1, pop = 1, red }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * pop)})`} opacity={pop}>
    <rect x={-6} y={0} width={12} height={70} fill={P.goldD} /><rect x={-50} y={66} width={100} height={12} rx={4} fill={P.goldD} />
    <rect x={-150} y={-90} width={300} height={100} rx={12} fill={P.ivory} stroke={P.goldD} strokeWidth={6} />
    <text x={0} y={-16} textAnchor="middle" fill={red ? P.red : P.ink} style={{ font: '900 76px "Bebas Neue", "Inter"' }}>{text}</text>
  </g>
)

// ------------------------------------------------------------ sets
// # the jeweller's shop window from the street: dark green shopfront, brass lettering-free sign (a drawn ingot),
// # a velvet display inside; `season` = rainy November night or snowy January evening
const Shop: React.FC<{ id: string; season: 'nov' | 'jan'; f: number; t0?: number; children?: React.ReactNode }> = ({ id, season, f, t0 = 0, children }) => {
  const jan = season === 'jan'
  return (
    <g>
      <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={jan ? '#2A3A6A' : '#141C30'} /><stop offset="1" stopColor={jan ? '#6A5A8A' : P.rain} /></linearGradient></defs>
      <rect width={SW} height={SH} fill={`url(#${id}-s)`} />
      {/* # neighbouring buildings with lit windows */}
      {[[-40, 200, 240], [860, 160, 260]].map(([x, y, w], k) => <g key={k}><rect x={x} y={y} width={w} height={1400} fill={jan ? '#5A4A6A' : '#2A3248'} />{Array.from({ length: 14 }, (_, j) => <rect key={j} x={x + 30 + (j % 2) * (w / 2)} y={y + 50 + Math.floor(j / 2) * 170} width={w / 3} height={100} rx={4} fill="#FFD9A0" opacity={jan ? 0.75 : 0.35} />)}</g>)}
      {/* # the shopfront */}
      <rect x={160} y={300} width={760} height={1300} fill={P.emerald} />
      <rect x={200} y={360} width={680} height={130} rx={10} fill={P.emeraldD} stroke={P.goldD} strokeWidth={6} />
      <g transform="translate(540 425) scale(0.4)"><Bar x={0} y={0} /></g>
      <rect x={220} y={560} width={640} height={720} rx={10} fill={P.goldD} />
      <rect x={240} y={580} width={600} height={680} fill={jan ? '#FFE7C0' : '#E8D8B0'} />
      <LightPool id={`${id}-in`} x={540} y={900} rx={300} ry={340} color="#FFFFFF" o={0.4} />
      {/* # velvet display steps */}
      <rect x={300} y={1060} width={480} height={200} fill="#7A1A2A" /><rect x={360} y={960} width={360} height={110} fill="#9A2A3A" />
      {/* # pavement */}
      <rect y={1600} width={SW} height={SH - 1600} fill={jan ? '#E8EEF4' : '#3A4458'} />
      {!jan && <ellipse cx={540} cy={1720} rx={380} ry={50} fill="#FFE7C0" opacity={0.18} />}
      {/* # weather: rain streaks in November, snow + a garland in January */}
      {!jan && Array.from({ length: 40 }, (_, k) => { const y = (((f - t0) * 26 + k * 211) % 2000) - 80; return <path key={k} d={`M${(k * 53) % 1080} ${y} l-14 50`} stroke="#9AB0D0" strokeWidth={3} opacity={0.5} /> })}
      {jan && Array.from({ length: 36 }, (_, k) => { const y = (((f - t0) * 3 + k * 157) % 1960) - 20; return <circle key={k} cx={(k * 67 + Math.floor(y / 400) * 13) % 1080} cy={y} r={5 + (k % 3) * 2} fill={P.snow} opacity={0.85} /> })}
      {jan && <path d="M160 300 Q540 380 920 300" stroke={P.emeraldL} strokeWidth={22} fill="none" />}
      {jan && Array.from({ length: 9 }, (_, k) => <circle key={k} cx={200 + k * 85} cy={318 + 40 * Math.sin((k / 8) * Math.PI)} r={12} fill={[P.red, P.gold, '#FFFFFF'][k % 3]} />)}
      {children}
    </g>
  )
}
// # the marble vault hall: columns, a big round vault door open, shelves of gold bars, brass rails
const VaultHall: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={SH} fill={P.marble} />
    {/* # recessed emerald wall panels with gold trim between the columns */}
    {Array.from({ length: 4 }, (_, k) => <g key={k}><rect x={120 + k * 250} y={260} width={160} height={980} rx={8} fill={P.emeraldD} opacity={0.85} /><rect x={132 + k * 250} y={272} width={136} height={956} rx={6} fill="none" stroke={P.goldD} strokeWidth={4} /><circle cx={200 + k * 250} cy={420} r={34} fill="none" stroke={P.goldD} strokeWidth={4} /></g>)}
    <rect y={1240} width={SW} height={16} fill={P.goldD} />
    {Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={30 + k * 250} y={200} width={70} height={1120} fill={P.ivoryD} /><rect x={20 + k * 250} y={180} width={90} height={30} fill={P.marbleD} /><rect x={20 + k * 250} y={1310} width={90} height={30} fill={P.marbleD} /></g>)}
    <rect y={0} width={SW} height={180} fill={P.marbleD} />
    <rect y={1340} width={SW} height={SH - 1340} fill="#C9BFAA" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}${c}`} x={c * 180} y={1340 + r * 100} width={180} height={100} fill="#B8AE98" />))}
    <LightPool id={`${id}-l`} x={540} y={1360} rx={560} ry={90} color="#FFFFFF" o={0.4} />
    {children}
  </g>
)

// ============================================================ 1: backwards (s1–s4)
const GdHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), gold = c('s1:gold'), drops = c('s1:drops'), p3500 = c('s1:3500')
  const s2 = c('s2'), rewind = c('s2:rewind'), january = c('s2:january'), record = c('s2:record'), p5600 = c('s2:5600')
  const s3 = c('s3'), third = c('s3:third'), gone = c('s3:gone'), months = c('s3:months')
  const s4 = c('s4'), safest = c('s4:safest'), fall = c('s4:fall'), hard = c('s4:hard')
  const shot = cut(f, [[s1, 'nov'], [january, 'jan'], [s3, 'slice'], [s4, 'you']])
  if (shot === 'nov' ) {
    // # a rainy November night at the jeweller's window: one gold bar on velvet, its price tag drops to $3,500;
    // # on "rewind" the picture shakes with tape lines and the rain runs back up the screen
    const rw = on(f, rewind, 4)
    const cam = camAt(f, [[s1, 540, 1000, 1], [p3500, 540, 960, 1.12]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Shop id="gdn" season="nov" f={rw > 0 ? 2 * rewind - f : f} t0={s1}>
            <Bar x={540} y={1010} s={1.1} glow={0.4} />
            {f >= gold && <Price x={540} y={830} text={f >= p3500 ? '$3,500' : '$3,800'} pop={on(f, gold, 8)} red={f >= p3500} />}
          </Shop>
          {f >= drops && f < p3500 + 6 && <path d={`M540 ${700 + (f - drops) * 6} l0 40 l-16 -16 M540 ${740 + (f - drops) * 6} l16 -16`} stroke={P.red} strokeWidth={8} fill="none" />}
        </Shot>
        {rw > 0 && <g>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={0} y={((k * 173 + (f - rewind) * 40) % 1920)} width={SW} height={10} fill="#FFFFFF" opacity={0.18} />)}<rect width={SW} height={SH} fill="#9AB0FF" opacity={0.12} />
          <g transform="translate(900 200)" opacity={0.85}><path d="M0 -30 L-40 0 L0 30 Z M44 -30 L4 0 L44 30 Z" fill="#FFFFFF" /></g></g>}
        <Grade id="gdn" tint="#7A9AE0" tintO={0.08} vig={0.55} />
      </g>
    )
  }
  if (shot === 'jan') {
    // # snowy January evening, same window: a crowd presses to the glass, the tag reads $5,600, fireworks over the roofs
    const cam = camAt(f, [[january, 540, 960, 1.12], [record, 540, 1050, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <Shop id="gdj" season="jan" f={f} t0={january}>
            <Bar x={540} y={1010} s={1.1} glow={1} />
            <Price x={540} y={830} text={f >= p5600 ? '$5,600' : '$5,400'} pop={1} />
            {f >= record && Array.from({ length: 3 }, (_, k) => { const t = Math.min(1, (f - record - k * 8) / 20); return t > 0 && <g key={k} transform={`translate(${200 + k * 340} ${200 + (k % 2) * 80})`} opacity={1 - t}>{Array.from({ length: 12 }, (_, j) => <path key={j} d={`M0 0 L${Math.cos(j * 0.52) * 120 * t} ${Math.sin(j * 0.52) * 120 * t}`} stroke={[P.gold, P.red, '#FFFFFF'][k]} strokeWidth={6} />)}</g> })}
            {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${70 + k * 118} ${1760 + (k % 2) * 40})`}><circle cy={-160} r={34} fill={['#F2C9A0', '#8A5A3A', '#E0B088'][k % 3]} /><path d="M-48 0 Q-48 -120 0 -120 Q48 -120 48 0 Z" fill={[P.red, P.emeraldL, '#3A6AD0', P.wood][k % 4]} />
              {f >= record && k % 2 === 0 && <path d={`M-30 -120 L-50 ${-210 - 10 * on(f, record + k, 6)}`} stroke={['#F2C9A0', '#8A5A3A', '#E0B088'][k % 3]} strokeWidth={14} strokeLinecap="round" />}</g>)}
          </Shop>
        </Shot>
        <Grade id="gdj" tint="#FFC890" tintO={0.08} vig={0.45} />
      </g>
    )
  }
  if (shot === 'slice') {
    // # close on the bar on velvet: a crack runs down it and one third of the bar slides off and drops away
    const drop = easeIn2(span(f, third, gone + 10))
    const cam = camAt(f, [[s3, 540, 1000, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <rect width={SW} height={SH} fill="#5A1A24" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={0} y={k * 200} width={SW} height={90} fill="#6A2230" opacity={0.6} />)}
          <LightPool id="gds-l" x={540} y={1000} rx={480} ry={420} color={P.goldL} o={0.22} />
          {/* # velvet folds, a jeweller's loupe, tweezers, scattered gems and a scale */}
          {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 170 - 40} 1300 Q${k * 170 + 40} 1500 ${k * 170 - 20} 1920`} stroke="#3A0E16" strokeWidth={18} fill="none" opacity={0.6} />)}
          <g transform="translate(220 1520)"><circle r={70} fill="#BFE6F5" opacity={0.6} stroke={P.goldD} strokeWidth={14} /><rect x={50} y={40} width={120} height={26} rx={10} fill={P.ink} transform="rotate(35 50 40)" /></g>
          <path d="M760 1560 L960 1480 M760 1560 L960 1510" stroke="#C8CDD2" strokeWidth={10} strokeLinecap="round" />
          {[[420, 1620, '#E0503A'], [520, 1700, '#3FB06A'], [640, 1640, '#5AA8E0'], [860, 1700, '#F2C14E']].map(([x, y, col], k) => <path key={k} d={`M${x} ${+y - 20} L${+x + 20} ${y} L${x} ${+y + 22} L${+x - 20} ${y} Z`} fill={String(col)} stroke="#FFFFFF" strokeWidth={3} />)}
          <g transform="translate(860 420)"><rect x={-6} y={0} width={12} height={220} fill={P.goldD} /><rect x={-140} y={-6} width={280} height={12} fill={P.goldD} /><path d="M-140 0 L-180 90 L-100 90 Z M140 0 L100 90 L180 90 Z" fill="none" stroke={P.goldD} strokeWidth={5} /><rect x={-60} y={220} width={120} height={20} rx={6} fill={P.goldD} /></g>
          <defs><clipPath id="gds-a"><rect x={0} y={0} width={640} height={SH} /></clipPath><clipPath id="gds-b"><rect x={640} y={0} width={440} height={SH} /></clipPath></defs>
          <g clipPath="url(#gds-a)"><Bar x={540} y={1000} s={2.6} glow={0.6} /></g>
          <g clipPath="url(#gds-b)"><g transform={`translate(${60 * drop} ${700 * drop}) rotate(${25 * drop} 760 1000)`}><Bar x={540} y={1000} s={2.6} /></g></g>
          {f >= third - 4 && <path d={`M640 ${780} L620 ${860} L655 ${930} L630 ${1010} L650 ${1090}`} stroke={P.ink} strokeWidth={6} fill="none" opacity={on(f, third - 4, 6)} />}
          {f >= months && <g transform="translate(540 520)" opacity={on(f, months, 8)}>{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-250 + k * 52} y={-30} width={40} height={60} rx={6} fill={P.ivory} opacity={on(f, months + k * 1.5, 4)} />)}</g>}
        </Shot>
        <Grade id="gds" tint="#FFC890" tintO={0.06} vig={0.55} />
      </g>
    )
  }
  // # 'you': at home you hold a gold bar like a treasure — then gasp as the question lands
  const cam = camAt(f, [[s4, 540, 1050, 1.05], [fall, 540, 950, 1.15]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <rect width={SW} height={SH} fill="#E9D8B8" />
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 9 }, (_, k) => <path key={`${r}${k}`} d={`M${k * 130 + (r % 2) * 65} ${r * 110 + 30} l14 -24 l14 24 l-14 24 Z`} fill="#FFFFFF" opacity={0.3} />))}
        {[[160, 420], [400, 380]].map(([x, y], k) => <g key={k}><rect x={x - 90} y={y - 110} width={180} height={220} rx={8} fill={P.wood} /><rect x={x - 74} y={y - 94} width={148} height={188} fill={k ? '#9AD0A0' : '#F2C9A0'} /><circle cx={x} cy={y - 10} r={34} fill={k ? P.emeraldL : P.red} opacity={0.7} /></g>)}
        <rect x={60} y={760} width={500} height={16} fill={P.wood} />{[100, 170, 240, 330, 420, 490].map((x, k) => <rect key={x} x={x} y={660 + (k % 2) * 20} width={50} height={100 - (k % 2) * 20} rx={4} fill={[P.red, P.emeraldL, P.gold, '#5AA8E0'][k % 4]} />)}
        <ellipse cx={560} cy={1560} rx={420} ry={90} fill={P.red} opacity={0.35} />
        <rect x={680} y={300} width={300} height={380} rx={10} fill={P.wood} /><rect x={696} y={316} width={268} height={348} fill="#9AB0D0" />
        {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${700 + (k * 37) % 260} ${320 + (((f - s4) * 20 + k * 90) % 340)} l-6 22`} stroke="#E8F0FF" strokeWidth={3} opacity={0.6} />)}
        <rect y={1300} width={SW} height={SH - 1300} fill="#8A5A3A" />
        <g transform="translate(220 1300)"><rect x={-90} y={-220} width={180} height={220} rx={10} fill={P.wood} /><rect x={-6} y={-330} width={12} height={110} fill={P.ink} /><path d="M-60 -330 L60 -330 L40 -400 L-40 -400 Z" fill="#FFE2A8" /></g>
        <Cast who="hero" pose={act(f, [[s4, 'hold', 'smiling'], [safest, 'holdChest', 'smiling'], [fall, 'shock', 'shocked']])} at={AT(560, 1640, 1.3)} f={f} />
        <Bar x={600} y={1160} s={0.45} glow={0.5} />
        {f >= hard && f < hard - 1 && null}
      </Shot>
      <Grade id="gdy" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}
const easeIn2 = (t: number) => t * t

// ============================================================ 2: gold pays nothing (s5–s8)
const GdNothing: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), secret = c('s5:secret'), pays = c('s5:pays'), nothing = c('s5:nothing')
  const s6 = c('s6'), interest = c('s6:interest'), rent = c('s6:rent'), sits = c('s6:sits'), vault = c('s6:vault')
  const s7 = c('s7'), hold = c('s7:hold'), giving = c('s7:giving'), earn = c('s7:earn'), elsewhere = c('s7:else')
  const s8 = c('s8'), better = c('s8:better')
  const shot = cut(f, [[s5, 'vault'], [s7, 'tree']])
  if (shot === 'vault') {
    // # the marble vault: shelves of bars; a payment slot under the shelf stays empty — no interest coin, no rent coin;
    // # a spider spins a web across the bars ("it just sits")
    const cam = camAt(f, [[s5, 540, 1000, 1], [nothing, 540, 1100, 1.08], [vault, 540, 1000, 1]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <VaultHall id="gdv">
            <g transform="translate(540 900)"><circle r={360} fill="#9AA4AC" stroke="#7A8690" strokeWidth={20} /><circle r={300} fill="#3A3A3A" />
              {[0, 1, 2].map((r) => <g key={r}><rect x={-240} y={-160 + r * 150} width={480} height={14} fill="#9AA4AC" />{Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${-160 + k * 106} ${-170 + r * 150}) scale(0.32)`}><Bar x={0} y={0} /></g>)}</g>)}</g>
            {/* # two empty trays: interest (left) and rent (right), with a little drawn house + coin icon above each */}
            {[[300, interest, 'coin'], [780, rent, 'house']].map(([x, at, kind], k) => f >= +at - 4 && <g key={k} transform={`translate(${x} 1420)`} opacity={on(f, +at - 4, 8)}>
              <rect x={-120} y={-30} width={240} height={60} rx={12} fill={P.ivoryD} stroke={P.goldD} strokeWidth={5} />
              {kind === 'coin' ? <Coin x={0} y={-110} s={1.2} /> : <g transform="translate(0 -110)"><rect x={-50} y={-30} width={100} height={70} fill={P.ivory} /><path d="M-64 -30 L0 -84 L64 -30 Z" fill={P.red} /></g>}
              <path d="M-80 -170 L80 -50 M80 -170 L-80 -50" stroke={P.red} strokeWidth={14} strokeLinecap="round" opacity={on(f, +at + 4, 6)} />
            </g>)}
            {f >= sits && <g opacity={on(f, sits, 12)}><path d="M300 640 L780 640 M300 640 L540 900 M780 640 L540 900 M420 640 L540 900 M660 640 L540 900" stroke="#FFFFFF" strokeWidth={2} opacity={0.7} />{[0.3, 0.55, 0.8].map((t) => <path key={t} d={`M${540 - 240 * (1 - t)} ${900 - 260 * (1 - t)} Q540 ${900 - 230 * (1 - t)} ${540 + 240 * (1 - t)} ${900 - 260 * (1 - t)}`} stroke="#FFFFFF" strokeWidth={2} fill="none" opacity={0.6} />)}</g>}
            {f >= secret && f < secret - 1 && null}{f >= pays && f < pays - 1 && null}
          </VaultHall>
        </Shot>
        <Grade id="gdv" tint="#FFE7B0" tintO={0.05} vig={0.45} />
      </g>
    )
  }
  // # 'tree': you hold your gold bar on a path; beside you a money tree in a sunny garden grows coins every year
  // # (what the money could earn elsewhere) — and on "a lot better" it shoots up, heavy with coins
  const grow = easeOut(span(f, earn - 6, earn + 20)) * 0.6 + 0.4 * easeOut(span(f, better - 10, better + 14))
  const cam = camAt(f, [[s7, 540, 1000, 1], [earn, 640, 950, 1.06], [s8, 540, 900, 1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="gdt-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9AD8F0" /><stop offset="1" stopColor="#E6F6FF" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#gdt-s)" />
        {[[180, 280], [620, 200], [900, 420]].map(([x, y], k) => <g key={k} opacity={0.95}><ellipse cx={x} cy={y} rx={130} ry={46} fill="#FFFFFF" /><ellipse cx={x - 70} cy={y + 16} rx={74} ry={34} fill="#FFFFFF" /><ellipse cx={x + 80} cy={y + 12} rx={84} ry={36} fill="#FFFFFF" /></g>)}
        {[[60, 940], [260, 900], [980, 930]].map(([x, y], k) => <g key={k}><rect x={x - 60} y={y} width={120} height={110} fill={P.ivory} /><path d={`M${x - 74} ${y} L${x} ${y - 70} L${x + 74} ${y} Z`} fill={P.red} /><rect x={x - 20} y={y + 40} width={40} height={50} fill={P.wood} /></g>)}
        <path d="M0 1100 Q300 1000 600 1080 T1080 1040 L1080 1920 L0 1920 Z" fill="#8ACB7A" />
        {Array.from({ length: 14 }, (_, k) => <g key={k}><rect x={k * 80} y={1150} width={16} height={110} fill={P.ivory} /></g>)}<rect x={0} y={1180} width={SW} height={12} fill={P.ivory} /><rect x={0} y={1220} width={SW} height={12} fill={P.ivory} />
        {Array.from({ length: 22 }, (_, k) => <g key={k} transform={`translate(${(k * 97) % 1080} ${1380 + (k % 5) * 100})`}><rect x={-2} y={0} width={4} height={30} fill={P.emerald} /><circle cy={-4} r={12} fill={['#F2C14E', '#E0503A', '#FFFFFF', '#C080E0'][k % 4]} /></g>)}
        {[[620, 1240], [1000, 1260]].map(([x, y], k) => <g key={k}><circle cx={x} cy={y} r={70} fill={P.emeraldL} /><circle cx={x + 60} cy={y + 20} r={56} fill={P.emerald} /></g>)}
        <path d="M0 1240 Q540 1160 1080 1260 L1080 1920 L0 1920 Z" fill="#6FB86A" />
        <path d="M120 1920 Q300 1500 420 1300 L520 1300 Q480 1500 480 1920 Z" fill="#E9D8B0" />
        {/* # the money tree */}
        <g transform="translate(800 1420)">
          <rect x={-24} y={-520 * grow} width={48} height={520 * grow} fill={P.wood} />
          <circle cx={0} cy={-560 * grow} r={230 * grow} fill={P.emeraldL} /><circle cx={-150 * grow} cy={-470 * grow} r={150 * grow} fill={P.emerald} /><circle cx={150 * grow} cy={-470 * grow} r={160 * grow} fill={P.emerald} />
          {Array.from({ length: Math.floor(14 * grow) }, (_, k) => <Coin key={k} x={Math.cos(k * 1.7) * 180 * grow} y={-560 * grow + Math.sin(k * 1.3) * 160 * grow} s={0.7} />)}
        </g>
        <Cast who="hero" pose={act(f, [[s7, 'hold', 'neutral'], [giving, 'hold', 'thinking'], [better, 'shrug', 'worried']])} at={AT(330, 1700, 1.25)} f={f} />
        <Bar x={370} y={1240} s={0.4} />
        {f >= hold && f < hold - 1 && null}{f >= elsewhere && f < elsewhere - 1 && null}
      </Shot>
      <Grade id="gdt" tint="#FFE7B0" tintO={0.05} vig={0.35} />
    </g>
  )
}

// ============================================================ 3: the Fed (s9–s10)
const GdFed: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), prices = c('s9:prices'), rising = c('s9:rising'), fed = c('s9:fed'), raise = c('s9:raise'), rates = c('s9:rates')
  const s10 = c('s10'), traders = c('s10:traders'), chance = c('s10:chance'), december = c('s10:december'), p99 = c('s10:99')
  const shot = cut(f, [[s9, 'bank'], [s10, 'desk']])
  if (shot === 'bank') {
    // # the central bank's marble square: a price thermometer climbs on the left; then a giant interest-rate dial on the
    // # facade is turned up by a big hand
    const temp = easeOut(span(f, prices, rising + 16))
    const dial = lerp(-60, 30, easeInOut(span(f, raise - 6, rates + 14)))
    const cam = camAt(f, [[s9, 540, 1000, 1], [fed, 600, 900, 1.05]], 30)
    return (
      <g>
        <Shot cam={cam}>
          <defs><linearGradient id="gdf-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B8D8EA" /><stop offset="1" stopColor="#EEF6FA" /></linearGradient></defs>
          <rect width={SW} height={SH} fill="url(#gdf-s)" />
          {/* # the classical building */}
          <rect x={200} y={620} width={820} height={800} fill={P.marble} />
          <path d="M170 620 L610 430 L1050 620 Z" fill={P.marbleD} stroke="#BFB290" strokeWidth={6} />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={250 + k * 130} y={700} width={60} height={640} fill={P.ivory} />)}
          {[0, 1, 2, 3].map((k) => <rect key={k} x={170 - k * 20} y={1420 + k * 30} width={880 + k * 40} height={30} fill={k % 2 ? P.marbleD : P.marble} />)}
          {/* # the rate dial on the pediment */}
          <g transform="translate(610 560)" opacity={on(f, fed - 4, 8)}><circle r={90} fill={P.ivory} stroke={P.goldD} strokeWidth={10} /><path d="M-70 0 A70 70 0 0 1 70 0" stroke={P.red} strokeWidth={14} fill="none" opacity={0.6} /><rect x={-6} y={-70} width={12} height={74} rx={6} fill={P.ink} transform={`rotate(${dial})`} /></g>
          {f >= raise - 8 && <g transform={`translate(${720 + 20 * Math.max(0, dial / 30)} 470) rotate(-30)`} opacity={on(f, raise - 8, 8)}><rect x={-30} y={-60} width={60} height={110} rx={20} fill="#E0B088" /><rect x={-40} y={40} width={80} height={140} fill="#2A3A6A" /></g>}
          {/* # the price thermometer */}
          <g transform="translate(110 1400)">
            <rect x={-30} y={-760} width={60} height={760} rx={30} fill="#FFFFFF" stroke={P.ink} strokeWidth={6} />
            <rect x={-18} y={-740 * (0.25 + 0.6 * temp)} width={36} height={740 * (0.25 + 0.6 * temp)} rx={18} fill={P.red} />
            <circle cx={0} cy={20} r={56} fill={P.red} stroke={P.ink} strokeWidth={6} />
          </g>
          <rect y={1540} width={SW} height={SH - 1540} fill="#C9C2B0" />
        </Shot>
        <Grade id="gdf" tint="#FFE7B0" tintO={0.04} vig={0.35} />
      </g>
    )
  }
  // # 'desk': a trading floor at dawn — traders stare at screens; a wall calendar flips to DEC 9 and a big gauge fills to 99%
  const fill = easeOut(span(f, p99 - 8, p99 + 10))
  const cam = camAt(f, [[s10, 540, 1000, 1], [december, 540, 800, 1.1]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <rect width={SW} height={SH} fill="#20343A" />
        {Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, k) => <g key={`${r}${k}`}><rect x={60 + k * 250} y={200 + r * 220} width={210} height={170} rx={10} fill="#0E1A1E" stroke="#3A5A60" strokeWidth={4} />
          <path d={`M${80 + k * 250} ${330 + r * 220} ${Array.from({ length: 8 }, (_, j) => `L${80 + k * 250 + j * 24} ${330 + r * 220 - ((j * 37 + k * 11 + r * 7) % 70)}`).join(' ')}`} stroke={(k + r) % 2 ? P.red : P.green} strokeWidth={4} fill="none" /></g>))}
        {/* # DEC 9 calendar + 99% gauge */}
        <g transform="translate(300 980)" opacity={on(f, december - 4, 8)}><rect x={-120} y={-110} width={240} height={220} rx={10} fill={P.ivory} /><rect x={-120} y={-110} width={240} height={60} rx={10} fill={P.red} />
          <text x={0} y={70} textAnchor="middle" fill={P.ink} style={{ font: '900 110px "Bebas Neue", "Inter"' }}>9</text></g>
        <g transform="translate(760 1000)" opacity={on(f, chance - 4, 8)}><circle r={140} fill="none" stroke="#3A5A60" strokeWidth={36} />
          <circle r={140} fill="none" stroke={P.gold} strokeWidth={36} strokeDasharray={`${2 * Math.PI * 140 * 0.99 * fill} 1000`} transform="rotate(-90)" /></g>
        {f >= p99 && <Tag f={f} at={p99} x={760} y={1000} text="99%" color={P.gold} ink={P.ink} s={1.3} />}
        <rect y={1300} width={SW} height={SH - 1300} fill="#2A3A40" />
        <rect x={40} y={1300} width={1000} height={40} rx={8} fill="#4A5A60" />
        {['coder', 'investorF', 'buyer'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[s10, 'typeSit', 'thinking'], [p99, 'point', 'shocked']])} at={AT(220 + k * 320, 1760, 0.95)} f={f} flip={k === 2} />)}
        {f >= traders && f < traders - 1 && null}
      </Shot>
      <Grade id="gdd" tint="#9AE0D0" tintO={0.04} vig={0.5} />
    </g>
  )
}

// ============================================================ 4: two vaults (s11–s13)
const GdVaults: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), bonds = c('s11:bonds'), p3 = c('s11:3'), inflation = c('s11:inflation')
  const s12 = c('s12'), two = c('s12:two'), nothing = c('s12:nothing'), other = c('s12:other'), almost = c('s12:almost'), year = c('s12:year')
  const s13 = c('s13'), investors = c('s13:investors'), pick = c('s13:pick'), more = c('s13:more'), gold = c('s13:gold')
  // # two vaults side by side in the marble hall: GOLD (left, still), BONDS (right) — every "year" the bond vault
  // # drops a coin into its tray; then a line of investors walks from the left vault to the right one
  const coins = f < p3 ? 0 : Math.min(9, Math.floor((f - p3) / 12) + 1)
  const cam = camAt(f, [[s11, 760, 1000, 1.05], [s12, 540, 1000, 1], [investors, 540, 1100, 1.02]], 30)
  const Vault: React.FC<{ x: number; kind: 'gold' | 'bond' }> = ({ x, kind }) => (
    <g transform={`translate(${x} 1000)`}>
      <rect x={-210} y={-330} width={420} height={560} rx={20} fill="#7A8690" />
      <circle cx={0} cy={-60} r={170} fill="#9AA4AC" stroke="#5A6670" strokeWidth={12} />
      {kind === 'gold' ? <g transform="translate(0 -60) scale(0.7)"><Bar x={0} y={0} glow={0.5} /></g> : <g transform="translate(0 -60)"><rect x={-90} y={-60} width={180} height={120} rx={8} fill={P.ivory} stroke={P.goldD} strokeWidth={5} />{[-30, 0, 30].map((y) => <rect key={y} x={-66} y={y - 6} width={132} height={8} fill={P.ivoryD} />)}</g>}
      <rect x={-150} y={170} width={300} height={40} rx={10} fill="#5A6670" />
    </g>
  )
  return (
    <g>
      <Shot cam={cam}>
        <VaultHall id="gdw">
          <Vault x={290} kind="gold" />
          {f >= bonds - 6 && <g opacity={on(f, bonds - 6, 10)}><Vault x={790} kind="bond" />
            {Array.from({ length: coins }, (_, k) => <Coin key={k} x={700 + (k % 5) * 44} y={1186 - Math.floor(k / 5) * 14} s={0.6} />)}
            {f >= p3 && <Coin x={790} y={lerp(1000, 1186 - Math.floor(coins / 5) * 14, span(f, p3 + (coins - 1) * 12, p3 + (coins - 1) * 12 + 10))} s={0.6} />}</g>}
          {f >= p3 && <Tag f={f} at={p3} x={790} y={560} text="~3%" color={P.gold} ink={P.ink} s={1.15} />}
          {f >= nothing && <g transform="translate(290 560)" opacity={on(f, nothing, 8)}><circle r={50} fill={P.ivory} stroke={P.ink} strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fill={P.ink} style={{ font: '900 64px "Bebas Neue", "Inter"' }}>0</text></g>}
          {/* # investors walk from gold to bonds */}
          {f >= investors - 10 && ['guest', 'buyer', 'roomie', 'coder', 'investorF'].map((who, k) => {
            const w = walking(f, investors + k * 6, investors + k * 6 + 60, 160 + k * 40, 640 + k * 70, 'thinking')
            return <Cast key={who} who={who} pose={w.pose ?? act(f, [[investors + k * 6 + 60, 'idle', 'smiling']])} at={AT(w.x, 1720 + (k % 2) * 40, 0.8)} f={f} />
          })}
          {[inflation, two, other, almost, year, pick, more, gold].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
        </VaultHall>
      </Shot>
      <Grade id="gdw" tint="#FFE7B0" tintO={0.05} vig={0.4} />
    </g>
  )
}

// ============================================================ 5: central banks still buy (s14)
const GdBanks: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), central = c('s14:central'), buying = c('s14:buying'), t675 = c('s14:675'), tonnes = c('s14:tonnes'), year = c('s14:year')
  // # a grand square of central-bank buildings with plain coloured flags; armoured trucks back up and forklifts carry
  // # pallets of gold bars inside
  const cam = camAt(f, [[s14, 540, 1000, 1], [t675, 540, 1100, 1.06]], 30)
  return (
    <g>
      <Shot cam={cam}>
        <defs><linearGradient id="gdb-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C98A" /><stop offset="1" stopColor="#FFF0D0" /></linearGradient></defs>
        <rect width={SW} height={SH} fill="url(#gdb-s)" />
        {[[0, 640, 360, '#2A6AB0'], [360, 560, 360, P.red], [720, 640, 360, P.emerald]].map(([x, y, w, flag], k) => <g key={k}>
          <rect x={+x + 20} y={+y} width={+w - 40} height={1400 - +y} fill={P.marble} />
          <path d={`M${+x} ${+y} L${+x + +w / 2} ${+y - 120} L${+x + +w} ${+y} Z`} fill={P.marbleD} />
          {Array.from({ length: 4 }, (_, j) => <rect key={j} x={+x + 50 + j * 74} y={+y + 60} width={34} height={1280 - +y} fill={P.ivory} />)}
          <rect x={+x + +w / 2 - 4} y={+y - 300} width={8} height={190} fill="#7A8690" /><rect x={+x + +w / 2 + 4} y={+y - 300} width={100} height={60} fill={String(flag)} />
        </g>)}
        <rect y={1400} width={SW} height={SH - 1400} fill="#D8CDB4" />
        {/* # armoured truck with open doors */}
        <g transform="translate(250 1640)"><rect x={-220} y={-220} width={360} height={220} rx={14} fill="#5A6670" /><rect x={140} y={-160} width={130} height={160} rx={14} fill="#4A5660" /><rect x={160} y={-140} width={80} height={60} rx={6} fill="#BFE6F5" />
          <circle cx={-140} cy={10} r={40} fill="#22261F" /><circle cx={190} cy={10} r={40} fill="#22261F" />
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${-170 + (k % 3) * 100} ${-80 - Math.floor(k / 3) * 60}) scale(0.32)`}><Bar x={0} y={0} /></g>)}</g>
        {/* # forklift carrying a pallet of bars into the middle bank */}
        {f >= buying - 10 && (() => { const x = lerp(1200, 640, easeInOut(span(f, buying - 10, t675 + 20))); return <g transform={`translate(${x} 1680)`}>
          <rect x={-90} y={-160} width={150} height={150} rx={12} fill={P.gold} /><rect x={-70} y={-240} width={8} height={90} fill="#22261F" /><rect x={30} y={-240} width={8} height={90} fill="#22261F" /><rect x={-80} y={-250} width={130} height={14} fill="#22261F" />
          <rect x={-200} y={-300} width={14} height={300} fill="#5A6670" /><rect x={-260} y={-30} width={120} height={12} fill="#5A6670" />
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${-220 + (k % 3) * 0} ${-60 - k * 30}) scale(0.28)`}><Bar x={-120} y={0} /></g>)}
          <circle cx={-60} cy={0} r={30} fill="#22261F" /><circle cx={40} cy={0} r={30} fill="#22261F" /></g> })()}
        {f >= t675 && <Tag f={f} at={t675} x={540} y={1260} text="675 t" color={P.gold} ink={P.ink} s={1.25} />}
        {[central, tonnes, year].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
      </Shot>
      <Grade id="gdb" tint="#FFC890" tintO={0.06} vig={0.4} />
    </g>
  )
}

// ============================================================ 6: the twist — the price of waiting (s15–s16)
const GdEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), twist = c('s15:twist'), s16 = c('s16'), change = c('s16:change'), metal = c('s16:metal'), vaults = c('s16:vaults'), price = c('s16:price'), waiting = c('s16:waiting')
  // # the same bar on a marble pedestal under a huge hourglass; as the sand falls, each grain turns into a coin that
  // # tumbles away past the bar — the cost of waiting
  const cam = camAt(f, [[s15, 540, 1000, 1], [price, 540, 900, 1.08]], 34)
  const sand = span(f, s16, waiting + 40)
  return (
    <g>
      <Shot cam={cam}>
        <VaultHall id="gde">
          <g transform="translate(540 1380)"><rect x={-180} y={-260} width={360} height={260} fill={P.ivory} /><rect x={-210} y={-290} width={420} height={40} fill={P.marbleD} /></g>
          <Bar x={540} y={1060} s={1.1} glow={on(f, twist, 10)} />
          {/* # hourglass */}
          <g transform="translate(540 560)" opacity={on(f, s15, 10)}>
            <rect x={-230} y={-330} width={460} height={30} rx={10} fill={P.wood} /><rect x={-230} y={300} width={460} height={30} rx={10} fill={P.wood} />
            <path d="M-190 -300 L190 -300 L20 0 L190 300 L-190 300 L-20 0 Z" fill="#FFFFFF" opacity={0.3} stroke="#FFFFFF" strokeWidth={6} />
            <path d={`M${-170 * (1 - sand)} ${-280 + 260 * sand} L${170 * (1 - sand)} ${-280 + 260 * sand} L10 -10 L-10 -10 Z`} fill={P.goldL} />
            <path d={`M-170 290 L170 290 L${170 * (1 - sand * 0.7)} ${290 - 240 * sand} L${-170 * (1 - sand * 0.7)} ${290 - 240 * sand} Z`} fill={P.goldL} />
            <rect x={-3} y={-10} width={6} height={300} fill={P.goldL} opacity={f >= change ? 1 : 0} />
          </g>
          {f >= price && Array.from({ length: 10 }, (_, k) => { const t = ((f - price) / 30 + k / 10) % 1; return <Coin key={k} x={lerp(560, 120 + (k % 2) * 840, t)} y={lerp(860, 1700, t * t)} s={0.6} /> })}
          {[metal, vaults].map((q, k) => f >= q && f < q - 1 && <g key={k} />)}
        </VaultHall>
      </Shot>
      <Grade id="gde" tint="#FFE7B0" tintO={0.06} vig={0.5} />
    </g>
  )
}

export const STORYGOLD = [
  makePiece('gd-hook', 'Gold hook told backwards: a rainy November night at a jeweller\'s window, the gold bar\'s tag drops to $3,500; REWIND tape lines run the rain backwards to a snowy January evening, the crowd cheers a $5,600 record under fireworks; a third of the bar cracks off and drops; you at home clutching a gold bar, shocked', {
    canvas: 'tall', mood: 'light', Component: GdHook,
    beats: [...beat('s1', ['', 'gold', 'drops', '3500']), ...beat('s2', ['', 'rewind', 'january', 'record', '5600']), ...beat('s3', ['', 'third', 'gone', 'months']), ...beat('s4', ['', 'safest', 'fall', 'hard'])],
    scenes: [
      { at: 's1', name: 'jeweller window on a rainy November night', drawn: ['emerald shopfront', 'velvet display', 'gold bar', 'price tag', 'rain', 'neighbouring buildings'] },
      { at: 's2:january', name: 'jeweller window on a snowy January evening', drawn: ['shopfront with garland', 'gold bar', 'price tag', 'snow', 'crowd', 'fireworks'] },
      { at: 's3', name: 'gold bar close-up on velvet', drawn: ['gold bar', 'crack', 'falling third', 'velvet', 'month cards'] },
      { at: 's4', name: 'your living room', drawn: ['rainy window', 'lamp', 'you with a gold bar'] },
    ],
    sfx: [] }),
  makePiece('gd-nothing', 'Gold pays nothing: a marble vault hall with a round vault of gold bars; an interest tray and a rent tray stay empty (crossed out), a cobweb spreads over the bars; then you on a garden path holding a gold bar while a money tree beside you grows coins — and shoots up', {
    canvas: 'tall', mood: 'light', Component: GdNothing,
    beats: [...beat('s5', ['', 'secret', 'pays', 'nothing']), ...beat('s6', ['', 'interest', 'rent', 'sits', 'vault']), ...beat('s7', ['', 'hold', 'giving', 'earn', 'else']), ...beat('s8', ['', 'better'])],
    scenes: [
      { at: 's5', name: 'marble vault hall', drawn: ['columns', 'round vault with gold bars', 'empty interest tray', 'empty rent tray', 'cobweb'] },
      { at: 's7', name: 'garden with a money tree', drawn: ['hills', 'path', 'money tree with coins', 'you with a gold bar', 'sky'] },
    ],
    sfx: [] }),
  makePiece('gd-fed', 'Gold and the Fed: a central bank\'s marble building, a price thermometer climbs and a big hand turns up the rate dial on the pediment; then a trading floor at dawn, traders at screens, a calendar shows December 9 and a gauge fills to 99%', {
    canvas: 'tall', mood: 'light', Component: GdFed,
    beats: [...beat('s9', ['', 'prices', 'rising', 'fed', 'raise', 'rates']), ...beat('s10', ['', 'traders', 'chance', 'december', '99'])],
    scenes: [
      { at: 's9', name: 'central bank building', drawn: ['marble columns', 'pediment', 'rate dial', 'hand', 'price thermometer', 'steps'] },
      { at: 's10', name: 'trading floor at dawn', drawn: ['wall of screens', 'December 9 calendar', '99% gauge', 'traders', 'desk'] },
    ],
    sfx: [] }),
  makePiece('gd-vaults', 'Gold vs bonds: two vaults side by side in the marble hall — the gold vault pays 0, the bond vault drops a coin into its tray every year (~3%); a line of investors walks from the gold vault to the bond vault', {
    canvas: 'tall', mood: 'light', Component: GdVaults,
    beats: [...beat('s11', ['', 'bonds', '3', 'inflation']), ...beat('s12', ['', 'two', 'nothing', 'other', 'almost', 'year']), ...beat('s13', ['', 'investors', 'pick', 'more', 'gold'])],
    scenes: [{ at: 's11', name: 'two vaults in the marble hall', drawn: ['gold vault', 'bond vault', 'coin tray', 'columns', 'investors walking'] }],
    sfx: [] }),
  makePiece('gd-banks', 'Central banks buying: a sunny square of three marble central banks with coloured flags; an armoured truck full of gold bars, a forklift carries a pallet of bars inside — 675 tonnes this year', {
    canvas: 'tall', mood: 'light', Component: GdBanks,
    beats: beat('s14', ['', 'central', 'buying', '675', 'tonnes', 'year']),
    scenes: [{ at: 's14', name: 'square of central banks', drawn: ['three marble banks', 'flags', 'armoured truck of gold bars', 'forklift with pallet', 'paving'] }],
    sfx: [] }),
  makePiece('gd-end', 'Gold twist: the same bar on a marble pedestal under a huge hourglass; as the sand runs, coins tumble away past it — the price of waiting', {
    canvas: 'tall', mood: 'light', Component: GdEnd,
    beats: [...beat('s15', ['', 'twist']), ...beat('s16', ['', 'change', 'metal', 'vaults', 'price', 'waiting'])],
    scenes: [{ at: 's15', name: 'pedestal under an hourglass', drawn: ['marble pedestal', 'gold bar', 'giant hourglass', 'falling coins', 'columns'] }],
    sfx: [['s16:price', 'ding', 0.25]] }),
]
