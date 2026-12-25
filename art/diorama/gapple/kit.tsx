// # Fresh drawings for the Short "Google Paid Apple 20 Billion Dollars in One Year" (owner rules r82/r83).
// # The world: A WARM PAPER CITY OF SEARCH — a sunny cream sky with soft paper clouds for the explaining parts, and a
// # deep plum-navy evening with a lilac glow for the money and the court. Two plain company buildings (a tall glass
// # tower marked GOOGLE, a round white pavilion marked APPLE — plain words, no logos), a giant phone whose search bar
// # is the prize, gold bars that travel on a little cable car between the two, a courthouse with a bench and gavel.
// # Tall canvas 1080×1920; content inside x 60–940, y 220–1270.
import React from 'react'
import { easeOut, lerp, on, span } from '../kit'

export const W = 1080, H = 1920, CX = 500, FLOOR = 1240
export const TXT = (size: number, ls = 2): React.CSSProperties => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })

// # palette: day = warm cream + butter sun; night = plum navy + lilac; money = honey gold; Google = cobalt; Apple = silver-white
export const DAY0 = '#FBF1DE', DAY1 = '#EBD6B2', SUN = '#FFD36E', INKD = '#1E2442', INK2 = '#5E6587'
export const NITE0 = '#151236', NITE1 = '#2E2366', LILAC = '#B9A6FF', PLUM = '#6A4FD6'
export const HONEY = '#F4B63F', HONEY2 = '#C98516', COBALT = '#3D6BF0', COBALT2 = '#2747B0', SILVER = '#F3F4F8', SILVER2 = '#C9CCDA'
export const CORAL = '#F0644F', MINT = '#2FBF86', WHITE = '#FFFFFF', SHADE = 'rgba(40,24,10,0.22)', SHADEN = 'rgba(0,0,0,0.35)'

// # fades in from a, and out only AFTER b (so the next beat, starting at b, cross-fades over it — no empty frame)
export const win = (f: number, a: number, b: number, d = 7) => on(f, a, d) * (1 - easeOut(span(f, b, b + d)))

// ================================================================== WORLDS
// # day: cream sky, a butter sun, paper clouds drifting, a sand ground with a soft horizon
export const DayWorld: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF7E8" /><stop offset="100%" stopColor={DAY0} /></linearGradient>
      <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={SUN} stopOpacity={0.9} /><stop offset="100%" stopColor={SUN} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-sky)`} />
    <circle cx={860} cy={420} r={300} fill={`url(#${id}-sun)`} />
    {[0, 1, 2].map((i) => { const x = ((i * 380 + f * (0.4 + i * 0.15)) % 1400) - 200, y = 300 + i * 190
      return <g key={i} transform={`translate(${x} ${y})`} opacity={0.75}>
        <ellipse cx={0} cy={0} rx={110} ry={34} fill={WHITE} /><ellipse cx={-40} cy={-22} rx={56} ry={36} fill={WHITE} /><ellipse cx={40} cy={-16} rx={46} ry={30} fill={WHITE} />
      </g> })}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill={DAY1} />
    <rect x={-40} y={FLOOR} width={W + 80} height={8} fill="#D9BF92" />
  </g>
)
// # night: plum-navy evening, a lilac glow, a few stars, a dark ground
export const NightWorld: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={NITE1} /><stop offset="100%" stopColor={NITE0} /></linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor={PLUM} stopOpacity={0.55} /><stop offset="100%" stopColor={PLUM} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-bg)`} />
    <ellipse cx={500 + 40 * Math.sin(f / 100)} cy={820} rx={620} ry={520} fill={`url(#${id}-glow)`} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={240 + ((i * 137) % 900)} r={2 + (i % 3)} fill={LILAC} opacity={0.3 + 0.25 * Math.sin(f / 20 + i)} />)}
    <rect x={-40} y={FLOOR} width={W + 80} height={H} fill="#0E0B26" />
    <rect x={-40} y={FLOOR} width={W + 80} height={5} fill={PLUM} opacity={0.7} />
  </g>
)
export const Vig: React.FC<{ id: string; k?: number }> = ({ id, k = 0.25 }) => (
  <g pointerEvents="none">
    <defs><radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.8"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#120A00" stopOpacity={k} /></radialGradient></defs>
    <rect x={-40} y={-40} width={W + 80} height={H + 80} fill={`url(#${id}-vig)`} />
  </g>
)

// ================================================================== TEXT
export type Head = [at: number, text: string, color?: string, size?: number]
export const Headline: React.FC<{ f: number; lines: Head[]; until?: number; y?: number; ink?: string }> = ({ f, lines: raw, until = 9e9, y = 300, ink = INKD }) => {
  const lines = [...raw].sort((p, q) => p[0] - q[0])
  return <g>{lines.map(([a, text, color, size], k) => {
    const b = k + 1 < lines.length ? lines[k + 1][0] : until
    const o = on(f, a, 6) * (1 - easeOut(span(f, b - 6, b)))
    if (o < 0.001) return null
    const s = size ?? 96
    return <g key={k} transform={`translate(${CX} ${y}) scale(${0.95 + 0.05 * on(f, a, 8)})`} opacity={o}>
      <text y={s * 0.36} textAnchor="middle" fill={color ?? ink} style={TXT(s, 3)}>{text}</text>
    </g>
  })}</g>
}
export const Pill: React.FC<{ x: number; y: number; t: string; o?: number; size?: number; col?: string; tc?: string; s?: number }> = ({ x, y, t, o = 1, size = 46, col = COBALT, tc = WHITE, s = 1 }) => {
  const w = Math.max(110, t.length * size * 0.47 + 56), h = size + 26
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={h / 2} fill={SHADE} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={col} />
    <text y={size * 0.36} textAnchor="middle" fill={tc} style={TXT(size)}>{t}</text>
  </g>
}
export const Glint: React.FC<{ f: number; at: number; x: number; y: number; col?: string }> = ({ f, at, x, y, col = WHITE }) => {
  const t = (f - at) / 18
  if (t < 0 || t > 1) return null
  const k = Math.sin(Math.PI * t)
  return <g transform={`translate(${x} ${y}) rotate(${30 * t}) scale(${k})`}><path d="M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z" fill={col} /></g>
}
export const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={WHITE} strokeWidth={28} strokeLinecap="round" />
    <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={CORAL} strokeWidth={16} strokeLinecap="round" />
  </g>
)

// ================================================================== THINGS
// # a giant phone (centre origin, 500×960 at s=1). `typed` = the text in the search bar so far, `go` 0..1 = the go button pressed,
// # `results` 0..1 = results slide in, `ads` 0..1 = the top results turn into gold AD cards, `tap` 0..1 = a finger taps the first ad
export const BigPhone: React.FC<{ x: number; y: number; s?: number; o?: number; f: number; typed: string; caret?: boolean; go?: number; results?: number; ads?: number; tap?: number; label?: string; tag?: number; tagText?: string }> = ({ x, y, s = 1, o = 1, f, typed, caret = true, go = 0, results = 0, ads = 0, tap = 0, label = 'GOOGLE', tag = 0, tagText = '$20 BILLION' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-262} y={-470} width={524} height={960} rx={76} fill={SHADE} />
    <rect x={-250} y={-480} width={500} height={960} rx={72} fill="#20243C" />
    <rect x={-228} y={-458} width={456} height={916} rx={54} fill="#FCFBF7" />
    <rect x={-56} y={-450} width={112} height={22} rx={11} fill="#20243C" />
    {/* # the search bar: the prize */}
    <g transform={`translate(0 ${-330 + 0 * go})`}>
      {tag > 0 && <rect x={-212} y={-50} width={424} height={100} rx={50} fill={HONEY} opacity={0.35 * tag * (0.8 + 0.2 * Math.sin(f / 5))} transform="scale(1.08)" />}
      <rect x={-200} y={-44} width={400} height={88} rx={44} fill={WHITE} stroke={tag > 0 ? HONEY : '#D6D9E6'} strokeWidth={6} />
      <circle cx={-158} cy={-4} r={16} fill="none" stroke={INK2} strokeWidth={6} /><path d="M-146 8 L-132 22" stroke={INK2} strokeWidth={6} strokeLinecap="round" />
      <text x={-118} y={14} fill={INKD} style={{ font: '600 34px Inter', letterSpacing: 0 }}>{typed}{caret && Math.floor(f / 15) % 2 === 0 ? '|' : ''}</text>
      <g transform={`translate(150 0) scale(${1 - 0.15 * Math.sin(Math.PI * go)})`}><circle r={34} fill={go > 0.5 ? MINT : COBALT} /><text y={13} textAnchor="middle" fill={WHITE} style={TXT(38)}>GO</text></g>
      <text x={-190} y={-62} fill={INK2} style={TXT(30, 3)}>{label}</text>
    </g>
    {/* # results */}
    {results > 0 && <g opacity={results}>
      {[0, 1, 2, 3, 4].map((k) => { const ad = k < 3 ? ads : 0, yy = -200 + k * 136 + (1 - easeOut(span(results, k * 0.15, k * 0.15 + 0.5))) * 60
        return <g key={k} transform={`translate(0 ${yy})`} opacity={easeOut(span(results, k * 0.15, k * 0.15 + 0.5))}>
          <rect x={-200} y={-52} width={400} height={110} rx={18} fill={ad > 0.5 ? '#FFF1D2' : '#F1F2F7'} stroke={ad > 0.5 ? HONEY : 'none'} strokeWidth={4} />
          {ad > 0.5 && <g><rect x={-184} y={-36} width={70} height={36} rx={8} fill={HONEY} /><text x={-149} y={-8} textAnchor="middle" fill={WHITE} style={TXT(30)}>AD</text>
            <g transform="translate(150 6) scale(0.42)"><path d="M-70 30 Q-70 -10 -30 -20 L10 -40 Q30 -10 70 0 L70 30 Z" fill={CORAL} /><rect x={-74} y={30} width={148} height={16} rx={8} fill={INKD} /></g></g>}
          <rect x={ad > 0.5 ? -100 : -184} y={-30} width={ad > 0.5 ? 170 : 260} height={18} rx={9} fill={COBALT} opacity={0.75} />
          <rect x={-184} y={14} width={300} height={14} rx={7} fill={INK2} opacity={0.35} />
        </g> })}
      {tap > 0 && <g transform={`translate(${60} ${-200 + 30 + (1 - tap) * 120})`} opacity={Math.min(1, tap * 3)}>
        <circle cx={0} cy={-26} r={30 + 26 * Math.sin(Math.PI * Math.min(1, tap * 1.4))} fill={HONEY} opacity={0.35} />
        <path d="M-18 60 L-18 -20 Q-18 -38 0 -38 Q18 -38 18 -20 L18 20 L46 24 Q60 30 56 50 L48 110 L-30 110 Z" fill="#F2C9A5" stroke="#B9875F" strokeWidth={4} />
      </g>}
    </g>}
    {/* # the price tag that hangs from the search bar */}
    {tag > 0 && <g opacity={tag} transform={`translate(160 ${-250}) rotate(${-10 + 6 * Math.sin(f / 9)})`}>
      <line x1={0} y1={-34} x2={0} y2={20} stroke={INKD} strokeWidth={4} />
      <g transform={`translate(0 92) scale(${tag})`}><rect x={-140} y={-70} width={280} height={140} rx={22} fill={HONEY} stroke={HONEY2} strokeWidth={6} /><circle cx={0} cy={-46} r={10} fill={WHITE} />
        <text y={30} textAnchor="middle" fill={INKD} style={TXT(62)}>{tagText}</text></g>
    </g>}
  </g>
)
// # a gold bar (centre)
export const GoldBar: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number }> = ({ x, y, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-60 20 L-44 -20 L44 -20 L60 20 Z" fill={HONEY} stroke={HONEY2} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-44 -20 L44 -20 L36 -10 L-36 -10 Z" fill="#FFE29A" />
  </g>
)
export const Coin: React.FC<{ x: number; y: number; s?: number; o?: number; t?: string }> = ({ x, y, s = 1, o = 1, t = '$' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={7} rx={40} ry={40} fill={HONEY2} /><circle r={40} fill={HONEY} /><circle r={29} fill="none" stroke={HONEY2} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={HONEY2} style={TXT(t.length > 2 ? 30 : 42)}>{t}</text>
  </g>
)
// # a pile of gold bars (bottom centre) with n bars in a pyramid
export const BarPile: React.FC<{ x: number; y: number; n: number; s?: number; o?: number }> = ({ x, y, n, s = 1, o = 1 }) => {
  const out: [number, number][] = []; let row = 0, left = Math.round(n)
  while (left > 0) { const k = Math.max(1, 5 - row); for (let i = 0; i < k && left > 0; i++, left--) out.push([(i - (k - 1) / 2) * 100, -20 - row * 38]); row++ }
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={280} ry={22} fill={SHADE} />
    {out.map(([bx, by], i) => <GoldBar key={i} x={bx} y={by} />)}
  </g>
}
// # the GOOGLE tower (bottom centre): tall cobalt glass with window rows and a plain name crown
export const GTower: React.FC<{ x: number; y: number; s?: number; o?: number; lit?: number; stamp?: number }> = ({ x, y, s = 1, o = 1, lit = 0, stamp = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={190} ry={20} fill={SHADE} />
    <rect x={-140} y={-640} width={280} height={640} rx={18} fill={COBALT2} />
    <rect x={-140} y={-640} width={140} height={640} rx={18} fill={COBALT} />
    {Array.from({ length: 9 }, (_, r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-108 + k * 76} y={-590 + r * 62} width={52} height={36} rx={6} fill={(r * 3 + k + Math.floor(lit * 9)) % 4 === 0 ? '#FFE9A8' : '#7FA2FF'} opacity={0.9} />))}
    <rect x={-160} y={-712} width={320} height={80} rx={16} fill={WHITE} />
    <text y={-654} textAnchor="middle" fill={COBALT2} style={TXT(60, 6)}>GOOGLE</text>
    {stamp > 0 && <g transform={`translate(0 -330) rotate(-10) scale(${0.8 + 0.2 * stamp})`} opacity={stamp}>
      <rect x={-170} y={-52} width={340} height={104} rx={12} fill="none" stroke={CORAL} strokeWidth={10} />
      <text y={22} textAnchor="middle" fill={CORAL} style={TXT(64, 3)}>MONOPOLIST</text>
    </g>}
  </g>
)
// # the APPLE pavilion (bottom centre): a round white ring building with glass, plain name sign, a vault door
export const APavilion: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number }> = ({ x, y, s = 1, o = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={230} ry={24} fill={SHADE} />
    <path d="M-210 0 L-210 -230 Q0 -330 210 -230 L210 0 Z" fill={SILVER} stroke={SILVER2} strokeWidth={6} />
    <path d="M-170 -40 L-170 -210 Q0 -290 170 -210 L170 -40 Z" fill="#CFE3FF" opacity={0.85} />
    {[-120, -60, 0, 60, 120].map((d) => <line key={d} x1={d} y1={-40} x2={d} y2={-260 + Math.abs(d) * 0.35} stroke={SILVER2} strokeWidth={4} />)}
    <g transform="translate(0 -90)"><circle r={62} fill={SILVER2} /><circle r={52} fill="#9EA3B8" />
      <g transform={`rotate(${open * 120})`}>{[0, 60, 120].map((a) => <rect key={a} x={-4} y={-46} width={8} height={92} rx={4} fill={SILVER} transform={`rotate(${a})`} />)}</g></g>
    <rect x={-130} y={-366} width={260} height={74} rx={16} fill={INKD} />
    <text y={-312} textAnchor="middle" fill={WHITE} style={TXT(56, 6)}>APPLE</text>
  </g>
)
// # a little shoe shop (bottom centre)
export const ShoeShop: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string }> = ({ x, y, s = 1, o = 1, col = CORAL }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={130} ry={14} fill={SHADE} />
    <rect x={-110} y={-210} width={220} height={210} rx={14} fill={WHITE} stroke="#E2D2B4" strokeWidth={5} />
    <path d="M-124 -210 L124 -210 L110 -262 L-110 -262 Z" fill={col} />
    {[-90, -45, 0, 45].map((d, i) => <path key={d} d={`M${d - 4} -262 L${d + 41} -262 L${d + 37} -210 L${d} -210 Z`} fill={i % 2 ? WHITE : col} opacity={0.6} />)}
    <rect x={-80} y={-170} width={160} height={90} rx={10} fill="#E9F1FF" />
    <g transform="translate(0 -120) scale(0.7)"><path d="M-70 30 Q-70 -10 -30 -20 L10 -40 Q30 -10 70 0 L70 30 Z" fill={col} /><rect x={-74} y={30} width={148} height={16} rx={8} fill={INKD} /></g>
    <rect x={-24} y={-70} width={48} height={70} rx={6} fill={col} />
  </g>
)
// # a crowd figure (tiny head + shoulders) for share charts
export const Dot: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string }> = ({ x, y, s = 1, o = 1, col = COBALT }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-26} r={12} fill={col} /><path d="M-18 6 Q-18 -12 0 -12 Q18 -12 18 6 Z" fill={col} />
  </g>
)
// # a courthouse bench (bottom centre) with columns and a gavel that can strike (`hit` 0..1)
export const Bench: React.FC<{ x: number; y: number; s?: number; o?: number; hit?: number }> = ({ x, y, s = 1, o = 1, hit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={330} ry={24} fill={SHADEN} />
    <path d="M-300 -560 L0 -680 L300 -560 Z" fill="#EDE3CF" stroke="#BFAE8A" strokeWidth={6} strokeLinejoin="round" />
    <rect x={-300} y={-560} width={600} height={30} fill="#D9CBAE" />
    {[-240, -120, 0, 120, 240].map((d) => <g key={d}><rect x={d - 24} y={-530} width={48} height={300} fill="#F4ECDC" /><rect x={d - 30} y={-240} width={60} height={14} fill="#D9CBAE" /></g>)}
    <rect x={-320} y={-226} width={640} height={226} rx={10} fill="#7A4E2D" />
    <rect x={-300} y={-206} width={600} height={30} rx={6} fill="#94603A" />
    <g transform={`translate(200 -246) rotate(${-40 + 50 * Math.sin(Math.PI * Math.min(1, hit))})`}>
      <rect x={-6} y={-6} width={110} height={14} rx={7} fill="#5A3820" />
      <rect x={92} y={-26} width={40} height={56} rx={10} fill="#5A3820" />
    </g>
    <rect x={160} y={-238} width={90} height={16} rx={6} fill="#5A3820" />
  </g>
)
// # a contract sheet (centre) with a title, lines and an optional stamp
export const Contract: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number; title: string; lines?: number }> = ({ x, y, s = 1, o = 1, r = 0, title, lines = 4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-190} width={300} height={380} rx={14} fill={SHADEN} transform="translate(8 10)" />
    <rect x={-150} y={-190} width={300} height={380} rx={14} fill={WHITE} stroke="#D8CDB6" strokeWidth={4} />
    <text y={-130} textAnchor="middle" fill={INKD} style={TXT(48, 3)}>{title}</text>
    {Array.from({ length: lines }, (_, i) => <rect key={i} x={-110} y={-90 + i * 48} width={i % 2 ? 180 : 220} height={14} rx={7} fill={INK2} opacity={0.35} />)}
    <path d="M-100 150 Q-60 120 -30 150 T40 140" fill="none" stroke={COBALT} strokeWidth={5} strokeLinecap="round" />
  </g>
)
export const flyTo = (f: number, t0: number, a: [number, number], b: [number, number], d = 20, h = 160): [number, number, number] => {
  const t = easeOut(span(f, t0, t0 + d))
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * h, t]
}
