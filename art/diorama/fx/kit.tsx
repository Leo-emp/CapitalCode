// ============================================================
// LONG VIDEO — "Why Currencies Have Different Values: The Deep Dive"
// Art direction: "THE TRAVELLER'S MAP" — the world of money drawn like an old
// travel map and the places you pass through on a trip: a paper-cream map
// world (main), deep ink blue for risk, vermilion for the yen / Japan, jade for
// gains, mustard for coins and price tags. Settings change by chapter: the
// airport money counter, a market stall that sells money, a vintage 1949 desk,
// a harbour with a car ship, two greenhouses of savings, a burger counter,
// Venezuela's growing banknote, a Hong Kong canal with two lock gates, and back
// to the counter. Depth: map creases, soft shadows, paper grain + vignette.
// Owner rules: cream main (r57), one picture group at a time (scenes dip, never
// two at once), no zooms, labels stuck to their part, nothing overlapping.
// Only engine helpers are shared (Person, Headline from aimoney/common).
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'

// # palette
export const X = {
  ink: '#22304A', inkSoft: '#56637B', inkL: '#98A3B6',
  paper: '#F5EDDC', paperL: '#FFF9EE', paperD: '#E7DAC0', paperDD: '#CDBB98', crease: '#E0D1B3',
  navy: '#1F2C47', navyL: '#34466B', night: '#17213A',
  red: '#D9483B', redD: '#9E2F25', redL: '#F4C2B8',
  jade: '#2F9A7A', jadeD: '#1F6B55', jadeL: '#C5E8DA',
  mustard: '#E7B440', mustardD: '#A77C1E', mustardL: '#F7DF9F',
  sea: '#5EA9C9', seaD: '#2F7397', seaL: '#CDE6F0',
  plum: '#7A4E8C', sand: '#E9D2A6', brown: '#8A5A36', brownL: '#B7835A',
  white: '#FFFFFF',
}
export const FONT = { big: '"Bebas Neue"', body: 'Inter' }

export const cues = <T extends Record<string, string>>(c: (k: string) => number, K: T) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof T]: number }
// # scenes dip (old gone by b, next starts at b) — never two pictures at once
export const fadeIn = (f: number, a: number, d = 8) => (a <= 0 ? 1 : clamp01((f - a) / d))
export const scene = (f: number, a: number, b: number, d = 8) => (f >= b ? 0 : fadeIn(f, a, d) * (1 - clamp01((f - (b - d)) / d)))
export const FLOOR = 900

export const XDefs: React.FC = () => (
  <>
    <rect width={1920} height={1080} fill={X.paper} />
    <defs>
      <linearGradient id="fx-paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={X.paperL} /><stop offset="1" stopColor={X.paper} /></linearGradient>
      <linearGradient id="fx-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBF3E2" /><stop offset="1" stopColor="#EADCC0" /></linearGradient>
      <linearGradient id="fx-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9B48C" /><stop offset="1" stopColor="#A48F68" /></linearGradient>
      <linearGradient id="fx-navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={X.night} /><stop offset="1" stopColor={X.navyL} /></linearGradient>
      <linearGradient id="fx-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A8D0E3" /><stop offset="1" stopColor="#F6E8CF" /></linearGradient>
      <linearGradient id="fx-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2B98A" /><stop offset="1" stopColor="#F7E6CC" /></linearGradient>
      <linearGradient id="fx-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7DBAD5" /><stop offset="1" stopColor={X.seaD} /></linearGradient>
      <linearGradient id="fx-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.12" /><stop offset="1" stopColor="#fff" stopOpacity="0.35" /></linearGradient>
      <linearGradient id="fx-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={X.mustardL} /><stop offset="1" stopColor={X.mustardD} /></linearGradient>
      <linearGradient id="fx-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={X.brownL} /><stop offset="1" stopColor={X.brown} /></linearGradient>
      <radialGradient id="fx-vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#2A1E0E" stopOpacity="0.22" /></radialGradient>
      <radialGradient id="fx-sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF3C8" /><stop offset="1" stopColor="#FFF3C8" stopOpacity="0" /></radialGradient>
      <filter id="fx-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" /><feColorMatrix values="0 0 0 0 0.26  0 0 0 0 0.22  0 0 0 0 0.16  0 0 0 0.07 0" /></filter>
    </defs>
  </>
)
export const XGrain: React.FC = () => <><rect width={1920} height={1080} filter="url(#fx-grain)" pointerEvents="none" /><rect width={1920} height={1080} fill="url(#fx-vig)" pointerEvents="none" /></>

// ------------------------------------------------------------ backdrops
// # an old map: paper with fold creases, faint coastlines and a compass rose
export const MapWall: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <g>
    <rect width={1920} height={1080} fill={dark ? 'url(#fx-navy)' : 'url(#fx-paper)'} />
    {[480, 960, 1440].map((x) => <rect key={x} x={x - 1} y={0} width={2} height={1080} fill={dark ? '#fff' : X.crease} opacity={dark ? 0.06 : 0.9} />)}
    <rect x={0} y={539} width={1920} height={2} fill={dark ? '#fff' : X.crease} opacity={dark ? 0.06 : 0.9} />
    <g opacity={dark ? 0.1 : 0.32} fill="none" stroke={dark ? '#fff' : X.paperDD} strokeWidth={4}>
      <path d="M60 760 Q180 640 320 700 T560 660 Q640 720 600 820 T420 960" />
      <path d="M1380 160 Q1500 120 1600 200 T1820 240 Q1880 320 1790 380 T1560 360" />
      <path d="M1500 820 Q1600 760 1700 820 T1880 900" />
    </g>
    <g transform="translate(1790 960)" opacity={dark ? 0.12 : 0.35}><circle r={60} fill="none" stroke={dark ? '#fff' : X.paperDD} strokeWidth={4} /><path d="M0 -80 L12 0 L0 80 L-12 0 Z" fill={dark ? '#fff' : X.paperDD} /><path d="M-80 0 L0 -12 L80 0 L0 12 Z" fill={dark ? '#fff' : X.paperDD} /></g>
  </g>
)
// # an airport hall: tall windows with planes, a tiled floor
export const Airport: React.FC<{ city?: string; tone?: 'day' | 'dusk' }> = ({ city = 'TOKYO', tone = 'day' }) => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#fx-wall)" />
    <rect x={120} y={120} width={1680} height={470} rx={14} fill={tone === 'day' ? 'url(#fx-sky)' : 'url(#fx-dusk)'} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={120 + k * 240 - 7} y={120} width={14} height={470} fill={X.paperDD} />)}
    <rect x={120} y={340} width={1680} height={10} fill={X.paperDD} />
    <g transform="translate(1320 260) rotate(-8)" opacity={0.85}><path d="M-120 0 L120 -10 L150 0 L120 10 Z" fill="#fff" /><path d="M-10 -4 L-60 -70 L-30 -70 L40 -4 Z" fill="#fff" /><path d="M-10 4 L-60 60 L-30 60 L40 4 Z" fill="#E9EEF2" /><path d="M-110 -2 L-140 -40 L-120 -40 L-90 -2 Z" fill="#fff" /></g>
    {city && <><rect x={160} y={480} width={420} height={70} rx={10} fill={X.navy} />
    <text x={370} y={530} textAnchor="middle" fill={X.mustardL} style={{ font: `400 46px ${FONT.big}`, letterSpacing: 8 }}>{city} AIRPORT</text></>}
    <rect y={FLOOR - 30} width={1920} height={30} fill={X.paperDD} />
    <rect y={FLOOR} width={1920} height={180} fill="url(#fx-floor)" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={FLOOR} width={84} height={180} fill="#fff" opacity={0.07} />)}
  </g>
)
// # a sunny harbour: sky, sea, a quay
export const Harbour: React.FC = () => (
  <g>
    <rect width={1920} height={640} fill="url(#fx-sky)" />
    <circle cx={1660} cy={170} r={150} fill="url(#fx-sun)" />
    <path d="M0 520 Q240 470 480 510 T960 500 T1440 515 T1920 495 L1920 640 L0 640 Z" fill="#B9CFC6" opacity={0.7} />
    <rect y={600} width={1920} height={300} fill="url(#fx-sea)" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 340 + 60} ${680 + (k % 3) * 60} q30 -12 60 0 t60 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} />)}
    <rect y={FLOOR - 10} width={1920} height={190} fill="#B9A585" /><rect y={FLOOR - 10} width={1920} height={18} fill="#9B8766" />
  </g>
)
// # a glass greenhouse garden (the savings chapter)
export const Garden: React.FC = () => (
  <g>
    <rect width={1920} height={FLOOR} fill="url(#fx-sky)" />
    <path d="M0 700 Q400 620 900 680 T1920 650 L1920 900 L0 900 Z" fill="#BFD9B4" />
    <rect y={FLOOR} width={1920} height={180} fill="#8DB07F" /><rect y={FLOOR} width={1920} height={14} fill="#6E9262" />
  </g>
)
// # a warm diner counter (the burger test)
export const Diner: React.FC = () => (
  <g>
    <rect width={1920} height={FLOOR} fill="#F6E3C9" />
    {Array.from({ length: 16 }, (_, k) => <rect key={k} x={k * 120} y={0} width={60} height={FLOOR} fill="#fff" opacity={0.18} />)}
    <rect x={0} y={FLOOR - 120} width={1920} height={30} fill={X.red} /><rect x={0} y={FLOOR - 90} width={1920} height={90} fill="#E9D4B4" />
    <rect y={FLOOR} width={1920} height={180} fill="#B98E64" />
  </g>
)
// # a canal between city walls (the Hong Kong band)
export const Canal: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="url(#fx-dusk)" />
    {[[60, 380, 220], [300, 300, 160], [480, 420, 200], [1260, 340, 180], [1460, 260, 220], [1700, 400, 180]].map(([x, h, w], k) => (
      <g key={k}><rect x={x} y={560 - h} width={w} height={h} fill={k % 2 ? '#C9B4A6' : '#B9A8B4'} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={x + 24 + (j % 2) * (w / 2)} y={560 - h + 30 + Math.floor(j / 2) * 70} width={w / 2 - 48} height={36} rx={4} fill="#FFF1D6" opacity={0.7} />)}</g>))}
    <rect y={560} width={1920} height={520} fill="url(#fx-sea)" />
  </g>
)

// ------------------------------------------------------------ banknotes and coins
// # a banknote: colour, a big value word and an emblem circle
export const Note: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; color?: string; value?: string; sym?: string; w?: number }> = ({ x, y, s = 1, r = 0, o = 1, color = X.jade, value = '100', sym = '$', w = 360 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-w / 2 + 8} y={-82} width={w} height={170} rx={14} fill="#000" opacity={0.16} />
    <rect x={-w / 2} y={-90} width={w} height={170} rx={14} fill={color} />
    <rect x={-w / 2 + 14} y={-76} width={w - 28} height={142} rx={8} fill="none" stroke="#fff" strokeWidth={4} opacity={0.55} />
    <circle cx={-w / 2 + 80} cy={-5} r={46} fill="#fff" opacity={0.3} />
    <text x={-w / 2 + 80} y={14} textAnchor="middle" fill="#fff" style={{ font: `400 56px ${FONT.big}` }}>{sym}</text>
    <text x={w / 2 - 28} y={34} textAnchor="end" fill="#fff" style={{ font: `400 ${value.length > 9 ? 44 : value.length > 6 ? 58 : 76}px ${FONT.big}`, letterSpacing: 2 }}>{value}</text>
  </g>
)
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; label?: string; color?: string }> = ({ x, y, r = 40, o = 1, label = '¥', color = X.mustard }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <ellipse cy={r * 0.95} rx={r * 0.9} ry={r * 0.18} fill="#000" opacity={0.12} />
    <circle r={r} fill={color} stroke={X.mustardD} strokeWidth={r * 0.12} /><circle r={r * 0.7} fill="none" stroke={X.mustardD} strokeWidth={r * 0.05} opacity={0.6} />
    <text y={r * 0.32} textAnchor="middle" fill={X.mustardD} style={{ font: `400 ${r * (label.length > 3 ? 0.5 : label.length > 1 ? 0.75 : 0.95)}px ${FONT.big}` }}>{label}</text>
  </g>
)
// # a neat stack of notes seen from the side (n layers)
export const NoteStack: React.FC<{ x: number; y: number; n: number; color?: string; o?: number; w?: number }> = ({ x, y, n, color = X.red, o = 1, w = 220 }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <ellipse cx={x} cy={y + 6} rx={w * 0.6} ry={12} fill="#000" opacity={0.14} />
    {Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k}><rect x={x - w / 2} y={y - (k + 1) * 9} width={w} height={9} rx={3} fill={k % 2 ? color : '#fff'} opacity={k % 2 ? 1 : 0.85} /></g>)}
    {n >= 1 && <rect x={x - w / 2} y={y - Math.round(n) * 9 - 2} width={w} height={14} rx={4} fill={color} />}
  </g>
)

// ------------------------------------------------------------ places and things
// # the exchange counter: a booth with a rate board on top
export const Booth: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string; color?: string; rows?: [string, string][]; lit?: number }> = ({ x, y, s = 1, o = 1, sign = 'CURRENCY EXCHANGE', color = X.red, rows = [], lit = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={430} ry={22} fill="#000" opacity={0.14} />
    <rect x={-400} y={-300} width={800} height={300} rx={18} fill={X.paperL} stroke={X.paperDD} strokeWidth={5} />
    <rect x={-400} y={-300} width={800} height={60} rx={18} fill={color} /><rect x={-400} y={-262} width={800} height={22} fill={color} />
    <text x={0} y={-256} textAnchor="middle" fill="#fff" style={{ font: `400 42px ${FONT.big}`, letterSpacing: 8 }}>{sign}</text>
    <rect x={-330} y={-200} width={660} height={120} rx={12} fill="#DCE9EE" /><rect x={-330} y={-200} width={660} height={120} rx={12} fill="url(#fx-glass)" />
    <rect x={-420} y={-80} width={840} height={36} rx={10} fill="url(#fx-wood)" />
    {/* the rate board above */}
    {rows.length > 0 && <g transform="translate(0 -360)">
      <rect x={-300} y={-60 - rows.length * 74} width={600} height={rows.length * 74 + 40} rx={14} fill={X.navy} />
      {rows.map(([a, b], k) => <g key={k} opacity={k < lit ? 1 : 0}><text x={-260} y={-38 - (rows.length - 1 - k) * 74} fill={X.mustardL} style={{ font: `400 52px ${FONT.big}`, letterSpacing: 4 }}>{a}</text><text x={260} y={-38 - (rows.length - 1 - k) * 74} textAnchor="end" fill="#fff" style={{ font: `400 52px ${FONT.big}`, letterSpacing: 3 }}>{b}</text></g>)}
      <rect x={-8} y={-20} width={16} height={60} fill={X.inkSoft} />
    </g>}
  </g>
)
// # a market stall with an awning
export const Stall: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string }> = ({ x, y, s = 1, o = 1, color = X.jade }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={520} ry={22} fill="#000" opacity={0.14} />
    <rect x={-470} y={-480} width={22} height={480} fill={X.brown} /><rect x={448} y={-480} width={22} height={480} fill={X.brown} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-500 + k * 125} -520 L${-375 + k * 125} -520 L${-375 + k * 125} -440 Q${-437 + k * 125} -400 ${-500 + k * 125} -440 Z`} fill={k % 2 ? '#fff' : color} />)}
    <rect x={-500} y={-560} width={1000} height={44} rx={8} fill={color} />
    <rect x={-480} y={-220} width={960} height={220} rx={12} fill="url(#fx-wood)" />
    <rect x={-500} y={-240} width={1000} height={34} rx={8} fill={X.brownL} />
  </g>
)
// # a price tag on a string
export const PriceTag: React.FC<{ x: number; y: number; text: string; o?: number; s?: number; r?: number; color?: string }> = ({ x, y, text, o = 1, s = 1, r = -6, color = X.mustard }) => {
  if (o <= 0.01) return null
  const w = text.length * 30 + 70
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <line x1={0} y1={-60} x2={20} y2={-20} stroke={X.ink} strokeWidth={3} />
    <path d={`M0 -20 L${w} -20 L${w} 50 L0 50 L-30 15 Z`} fill={color} stroke={X.mustardD} strokeWidth={3} />
    <circle cx={-6} cy={15} r={7} fill={X.paperL} />
    <text x={w / 2 + 6} y={32} textAnchor="middle" fill={X.ink} style={{ font: `400 52px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>
  </g>
}
// # a wooden table with a ruler lying on it
export const Table: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={420} ry={20} fill="#000" opacity={0.14} />
    <rect x={-380} y={-250} width={40} height={250} fill={X.brown} /><rect x={340} y={-250} width={40} height={250} fill={X.brown} />
    <rect x={-420} y={-290} width={840} height={50} rx={10} fill="url(#fx-wood)" />
  </g>
)
// # a measuring tape with tick marks along the length of a table
export const Tape: React.FC<{ x: number; y: number; w: number; p: number; ticks: number; label: string; color?: string; o?: number }> = ({ x, y, w, p, ticks, label, color = X.mustard, o = 1 }) => o <= 0.01 || p <= 0.01 ? null : (
  <g opacity={o}>
    <rect x={x} y={y} width={w * p} height={46} rx={6} fill={color} stroke={X.mustardD} strokeWidth={3} />
    {Array.from({ length: ticks + 1 }, (_, k) => k / ticks <= p + 0.001 && <rect key={k} x={x + (w * k) / ticks - 2} y={y} width={4} height={k % 5 === 0 ? 30 : 16} fill={X.ink} />)}
    <text x={x + w * p - 10} y={y - 22} textAnchor="end" fill={X.ink} style={{ font: `400 70px ${FONT.big}`, letterSpacing: 2 }}>{label}</text>
  </g>
)
// # a loaf of bread
export const Bread: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={190} ry={16} fill="#000" opacity={0.14} />
    <path d="M-180 0 Q-200 -150 -60 -170 Q0 -180 60 -170 Q200 -150 180 0 Z" fill="#D9A25A" /><path d="M-170 -10 Q-180 -130 -60 -150 Q0 -160 60 -150 Q180 -130 170 -10 Z" fill="#E9B56C" />
    {[-90, -20, 50, 120].map((d) => <path key={d} d={`M${d - 20} -130 Q${d} -100 ${d + 20} -70`} stroke="#B97E38" strokeWidth={8} fill="none" strokeLinecap="round" />)}
  </g>
)
// # a cargo ship carrying cars
export const Ship: React.FC<{ x: number; y: number; s?: number; o?: number; cars?: number; flag?: string }> = ({ x, y, s = 1, o = 1, cars = 6, flag = X.red }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-420 -120 L420 -120 L360 0 L-360 0 Z" fill={X.navy} /><rect x={-420} y={-140} width={840} height={24} fill={X.red} />
    {Array.from({ length: cars }, (_, k) => <g key={k} transform={`translate(${-330 + (k % 6) * 130} ${-150 - Math.floor(k / 6) * 70})`}><rect x={-50} y={-44} width={100} height={36} rx={10} fill={[X.sea, X.mustard, '#fff', X.jade, X.red, X.plum][k % 6]} /><rect x={-28} y={-64} width={56} height={26} rx={8} fill={[X.sea, X.mustard, '#fff', X.jade, X.red, X.plum][k % 6]} /><circle cx={-28} cy={-8} r={10} fill={X.ink} /><circle cx={28} cy={-8} r={10} fill={X.ink} /></g>)}
    <rect x={300} y={-300} width={90} height={160} fill="#fff" /><rect x={300} y={-300} width={90} height={30} fill={X.navy} />
    <line x1={-380} y1={-140} x2={-380} y2={-300} stroke={X.ink} strokeWidth={6} /><path d="M-380 -300 L-300 -280 L-380 -260 Z" fill={flag} />
  </g>
)
// # a factory with a sawtooth roof and a chimney
export const Factory: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string; smoke?: number }> = ({ x, y, s = 1, o = 1, sign = 'CAR FACTORY', smoke = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={360} ry={18} fill="#000" opacity={0.14} />
    <rect x={200} y={-460} width={60} height={300} fill={X.redD} />
    {[0, 1, 2].map((k) => <circle key={k} cx={230 + Math.sin(smoke * 6 + k) * 20} cy={-500 - k * 60 - ((smoke * 80) % 60)} r={34 + k * 10} fill="#fff" opacity={0.6 - k * 0.15} />)}
    <rect x={-330} y={-260} width={660} height={260} fill={X.paperL} stroke={X.paperDD} strokeWidth={5} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-330 + k * 165} -260 L${-330 + k * 165} -360 L${-165 + k * 165} -260 Z`} fill={X.sea} stroke={X.seaD} strokeWidth={4} />)}
    <rect x={-250} y={-170} width={180} height={170} fill={X.ink} /><rect x={-40} y={-200} width={300} height={60} rx={8} fill={X.red} />
    <text x={110} y={-158} textAnchor="middle" fill="#fff" style={{ font: `400 38px ${FONT.big}`, letterSpacing: 4 }}>{sign}</text>
  </g>
)
// # a glass greenhouse with plants whose height shows the money growing
export const Greenhouse: React.FC<{ x: number; y: number; s?: number; o?: number; grow: number; label: string; color?: string; lo?: number }> = ({ x, y, s = 1, o = 1, grow, label, color = X.jade, lo = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={330} ry={18} fill="#000" opacity={0.14} />
    <path d="M-300 0 L-300 -300 L0 -440 L300 -300 L300 0 Z" fill="#E8F4F0" stroke={X.jadeD} strokeWidth={8} strokeLinejoin="round" />
    {[-150, 0, 150].map((d) => <line key={d} x1={d} y1={0} x2={d} y2={d === 0 ? -440 : -370} stroke={X.jadeD} strokeWidth={5} />)}
    <line x1={-300} y1={-300} x2={300} y2={-300} stroke={X.jadeD} strokeWidth={5} />
    {[-210, -70, 70, 210].map((d, k) => { const h = 40 + grow * (180 + (k % 2) * 30); return <g key={d}><rect x={d - 6} y={-h} width={12} height={h} fill={X.jadeD} />
      {Array.from({ length: Math.max(1, Math.round(grow * 4)) }, (_, j) => <ellipse key={j} cx={d + (j % 2 ? 26 : -26)} cy={-30 - j * (h / 4.5)} rx={30} ry={14} fill={color} transform={`rotate(${j % 2 ? -25 : 25} ${d + (j % 2 ? 26 : -26)} ${-30 - j * (h / 4.5)})`} />)}
      <circle cx={d} cy={-h - 12} r={20} fill={X.mustard} stroke={X.mustardD} strokeWidth={3} /></g> })}
    <path d="M-300 0 L-300 -300 L0 -440 L300 -300 L300 0 Z" fill="url(#fx-glass)" />
    <g opacity={lo}><rect x={-150} y={20} width={300} height={70} rx={14} fill={X.jadeD} /><text x={0} y={70} textAnchor="middle" fill="#fff" style={{ font: `400 50px ${FONT.big}`, letterSpacing: 3 }}>{label}</text></g>
  </g>
)
// # a central bank building with a dial showing its rate
export const CentralBank: React.FC<{ x: number; y: number; s?: number; o?: number; name: string; rate: string; color?: string }> = ({ x, y, s = 1, o = 1, name, rate, color = X.navy }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={320} ry={18} fill="#000" opacity={0.14} />
    <rect x={-300} y={-50} width={600} height={50} fill={X.paperDD} />
    <rect x={-270} y={-330} width={540} height={280} fill={X.paperL} stroke={X.paperDD} strokeWidth={5} />
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-235 + k * 110} y={-310} width={40} height={260} fill={X.paperD} />)}
    <path d="M-300 -330 L0 -450 L300 -330 Z" fill={color} />
    <rect x={-250} y={-300} width={500} height={70} rx={10} fill={color} opacity={0.92} />
    <text x={0} y={-250} textAnchor="middle" fill="#fff" style={{ font: `400 46px ${FONT.big}`, letterSpacing: 5 }}>{name}</text>
    <rect x={-150} y={-190} width={300} height={110} rx={16} fill="#fff" stroke={color} strokeWidth={6} />
    <text x={0} y={-112} textAnchor="middle" fill={color} style={{ font: `400 84px ${FONT.big}`, letterSpacing: 2 }}>{rate}</text>
  </g>
)
// # a burger (the Big Mac stand-in, drawn generic: no logo)
export const Burger: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={140} ry={14} fill="#000" opacity={0.16} />
    <path d="M-120 -10 Q-120 10 0 10 Q120 10 120 -10 Z" fill="#D99A52" />
    <rect x={-128} y={-36} width={256} height={28} rx={12} fill="#6B3B22" />
    <path d="M-132 -40 L132 -40 L118 -54 L-118 -54 Z" fill="#F2C744" />
    <path d="M-136 -56 Q-100 -70 -60 -56 Q-20 -70 20 -56 Q60 -70 100 -56 Q130 -66 136 -56 L136 -64 L-136 -64 Z" fill="#7DBE5A" />
    <rect x={-128} y={-92} width={256} height={28} rx={12} fill="#6B3B22" />
    <path d="M-124 -96 Q-124 -200 0 -200 Q124 -200 124 -96 Z" fill="#E0A55C" />
    {[[-60, -150], [-10, -170], [40, -150], [80, -130], [-90, -120], [10, -130]].map(([a, b], k) => <ellipse key={k} cx={a} cy={b} rx={9} ry={5} fill="#FFF3D6" />)}
  </g>
)
// # a water bottle
export const Bottle: React.FC<{ x: number; y: number; s?: number; o?: number; fill?: number }> = ({ x, y, s = 1, o = 1, fill = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={70} ry={10} fill="#000" opacity={0.14} />
    <rect x={-22} y={-300} width={44} height={30} rx={6} fill={X.seaD} />
    <path d="M-30 -270 L30 -270 L60 -220 L60 -10 Q60 0 50 0 L-50 0 Q-60 0 -60 -10 L-60 -220 Z" fill="#E6F2F7" stroke={X.seaD} strokeWidth={5} />
    <rect x={-56} y={-210 * fill} width={112} height={210 * fill - 4} rx={8} fill={X.sea} opacity={0.8} />
    <path d="M-30 -270 L30 -270 L60 -220 L60 -10 Q60 0 50 0 L-50 0 Q-60 0 -60 -10 L-60 -220 Z" fill="url(#fx-glass)" />
  </g>
)
// # a two-pan balance scale
export const Scale: React.FC<{ x: number; y: number; s?: number; o?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, s = 1, o = 1, tilt = 0, left, right }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={200} ry={16} fill="#000" opacity={0.14} />
    <rect x={-14} y={-420} width={28} height={420} fill={X.brown} /><rect x={-120} y={-26} width={240} height={26} rx={8} fill={X.brown} />
    <g transform={`translate(0 -420) rotate(${tilt})`}><rect x={-330} y={-12} width={660} height={24} rx={12} fill="url(#fx-gold)" /><circle r={24} fill={X.mustardD} />
      {[-300, 300].map((d) => <g key={d} transform={`translate(${d} 0) rotate(${-tilt})`}>
        <line x1={0} y1={0} x2={-110} y2={150} stroke={X.mustardD} strokeWidth={4} /><line x1={0} y1={0} x2={110} y2={150} stroke={X.mustardD} strokeWidth={4} />
        <path d="M-140 150 L140 150 L110 190 L-110 190 Z" fill="url(#fx-gold)" />
        <g transform="translate(0 150)">{d < 0 ? left : right}</g>
      </g>)}
    </g>
  </g>
)
// # a vault door (reserves)
export const Vault: React.FC<{ x: number; y: number; s?: number; o?: number; open?: number; fillN?: number; color?: string }> = ({ x, y, s = 1, o = 1, open = 0, fillN = 6, color = X.jade }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={290} ry={18} fill="#000" opacity={0.16} />
    <rect x={-270} y={-500} width={540} height={500} rx={24} fill={X.inkSoft} />
    <rect x={-230} y={-460} width={460} height={420} rx={16} fill={X.night} />
    {Array.from({ length: fillN }, (_, k) => <g key={k} transform={`translate(${-150 + (k % 3) * 150} ${-90 - Math.floor(k / 3) * 110})`}><rect x={-60} y={-40} width={120} height={70} rx={8} fill={color} /><rect x={-60} y={-40} width={120} height={70} rx={8} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} /><text y={10} textAnchor="middle" fill="#fff" style={{ font: `400 40px ${FONT.big}` }}>US$</text></g>)}
    <g transform={`translate(-230 -250) scale(${1 - open * 0.85} 1)`}>
      <rect x={0} y={-210} width={460} height={420} rx={16} fill="#8D97A8" stroke="#5E687A" strokeWidth={8} />
      <circle cx={230} cy={0} r={110} fill="#A9B2C1" stroke="#5E687A" strokeWidth={8} />
      {[0, 60, 120].map((a) => <rect key={a} x={226} y={-100} width={8} height={200} fill="#5E687A" transform={`rotate(${a} 230 0)`} />)}
    </g>
  </g>
)

// ------------------------------------------------------------ labels and marks
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; size?: number; bg?: string; ink?: string }> = ({ x, y, text, o = 1, size = 40, bg = X.ink, ink = '#fff' }) => {
  if (o <= 0.01) return null
  const w = text.length * size * 0.5 + size * 1.1
  return <g opacity={o}><rect x={x - w / 2} y={y - size * 0.82} width={w} height={size * 1.28} rx={size * 0.64} fill={bg} /><text x={x} y={y + size * 0.22} textAnchor="middle" fill={ink} style={{ font: `400 ${size}px ${FONT.big}`, letterSpacing: 2 }}>{text}</text></g>
}
export const Big: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; o?: number }> = ({ x, y, text, size = 90, color = X.ink, o = 1 }) => o <= 0.01 ? null : (
  <text x={x} y={y} textAnchor="middle" fill={color} opacity={o} style={{ font: `400 ${size}px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>
)
export const Cross: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 100, p }) => {
  if (p <= 0.01) return null
  const a = clamp01(p * 2), b = clamp01(p * 2 - 1)
  return <g strokeLinecap="round" stroke={X.red} strokeWidth={r * 0.17}>
    <line x1={x - r} y1={y - r} x2={x - r + 2 * r * a} y2={y - r + 2 * r * a} />
    {b > 0 && <line x1={x + r} y1={y - r} x2={x + r - 2 * r * b} y2={y - r + 2 * r * b} />}
  </g>
}
export const Tick: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 50, p }) => p <= 0.01 ? null : (
  <g opacity={clamp01(p * 1.5)}><circle cx={x} cy={y} r={r} fill={X.jade} /><path d={`M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.35} L${x + r * 0.5} ${y - r * 0.35}`} stroke="#fff" strokeWidth={r * 0.18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
)
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dash?: boolean }> = ({ x1, y1, x2, y2, p = 1, color = X.ink, w = 12, dash }) => {
  if (p <= 0.01) return null
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1)
  return <g><line x1={x1} y1={y1} x2={x - Math.cos(a) * w * 1.6} y2={y - Math.sin(a) * w * 1.6} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 2} ${w * 1.6}` : undefined} />
    <path d={`M${x} ${y} L${x - Math.cos(a - 0.5) * w * 3.4} ${y - Math.sin(a - 0.5) * w * 3.4} L${x - Math.cos(a + 0.5) * w * 3.4} ${y - Math.sin(a + 0.5) * w * 3.4} Z`} fill={color} /></g>
}
// # a big rate dial: needle from min to max with a value read-out
export const Gauge: React.FC<{ x: number; y: number; v: number; s?: number; o?: number; text?: string; left?: string; right?: string }> = ({ x, y, v, s = 1, o = 1, text, left, right }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260 0 A260 260 0 0 1 260 0 Z" fill={X.paperL} stroke={X.paperDD} strokeWidth={6} />
    {Array.from({ length: 11 }, (_, k) => { const a = Math.PI * (1 - k / 10); return <line key={k} x1={Math.cos(a) * 220} y1={-Math.sin(a) * 220} x2={Math.cos(a) * 250} y2={-Math.sin(a) * 250} stroke={X.inkSoft} strokeWidth={k % 5 ? 4 : 8} /> })}
    <path d="M-250 0 A250 250 0 0 1 -77 -238" stroke={X.jade} strokeWidth={18} fill="none" /><path d="M77 -238 A250 250 0 0 1 250 0" stroke={X.red} strokeWidth={18} fill="none" />
    <g transform={`rotate(${-90 + 180 * clamp01(v)})`}><path d="M-12 0 L0 -210 L12 0 Z" fill={X.ink} /></g><circle r={26} fill={X.ink} />
    {left && <text x={-330} y={-6} textAnchor="middle" fill={X.inkSoft} style={{ font: `400 40px ${FONT.big}` }}>{left}</text>}
    {right && <text x={330} y={-6} textAnchor="middle" fill={X.inkSoft} style={{ font: `400 40px ${FONT.big}` }}>{right}</text>}
    {text && <text y={130} textAnchor="middle" fill={X.ink} style={{ font: `400 96px ${FONT.big}`, letterSpacing: 2 }}>{text}</text>}
  </g>
)
// # a mustard underline that marks a spoken key word (gap filler, this video's own)
export const Mark: React.FC<{ f: number; at: number[]; y?: number; w?: number }> = ({ f, at, y = 214, w = 420 }) => {
  const a = at.filter((t) => f >= t && f < t + 26).pop()
  if (a === undefined) return null
  const p = clamp01((f - a) / 10), o = 1 - clamp01((f - a - 14) / 12), x0 = 960 - w / 2
  return <g opacity={o}><rect x={x0} y={y - 4} width={w * p} height={8} rx={4} fill={X.mustard} /><circle cx={x0 + w * p} cy={y} r={10} fill={X.red} /></g>
}
