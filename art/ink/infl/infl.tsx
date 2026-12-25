// ============================================================
// INK SHORT — "Your Savings Are Quietly Shrinking" (owner-written script 2026-12-17: inflation → investing beats saving; no CTA).
// Job: temp/jobs/20261217-0813_your-savings-are-quietly-shrinking
//
// Recurring object: YOUR $10,000 = "Stacky", a fat banded cash stack with a little face. It is deposited in 2015,
// sits in the vault, gets quietly robbed by a sneaky thief (unmasked: INFLATION), loses its spot on the price
// escalator, and in the end lounges on your couch ("how much of your money is just sitting there?").
// Worlds (each dense, revisited):
//   STREET 2015 (bank facade, café, shoe shop, lamp posts, trees, road)   BANK (teller windows, vault, clock, calendar)
//   PHONE (your banking app, 2025)   STORE (checkout: shelves, conveyor, register display, cashier, your cart)
//   APARTMENTS (brick block, FOR RENT sign, landlord)   PRICE WALL (coffee, gas, movie, burger tags flipping up)
//   ESCALATOR (price tags riding up the years, Stacky stuck on a bench)   MAIN STREET (store, landlord, companies)
//   INDEX BASKET (500 tiny companies, your slice)   COASTER (market line ride)   HOME (couch, lamp, night window)
// Every cue is word-timed: at('s7', 4) = 5th word of sentence s7.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, ht, Slam, Stamp, Burst, Pill, Sparkles, Mark, NoSign, popS, slamS, shake, keyed, clamp01, hash, lerp } from '../kit'
import { POSES, walkPose } from '../you'
import { Actor } from '../cast'
import { Cloud, Tree, FlyPage, Calendar, Bill } from '../props'
import { PhoneHand, MoneyRain, Confetti } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const INFL_FRAMES = DATA.frames

const FEET = 1585
const SKIN = '#2B4470', SLEEVE = '#2AA8F2'
const GREEN = '#2E9A4E', BLUE = '#2B7BE5', GOLD = '#F2B33D'
const ease3 = (t: number) => 1 - (1 - clamp01(t)) ** 3
const T = (x: number, y: number, txt: string, size: number, col = INK, anchor: 'start' | 'middle' | 'end' = 'middle', font = 'Anton') =>
  <text x={x} y={y} textAnchor={anchor} fill={col} style={{ fontFamily: font, fontSize: size, fontWeight: font === 'Manrope' ? 800 : undefined }}>{txt}</text>
const money = (v: number) => '$' + Math.round(v).toLocaleString('en-US')

// ============================================================ markup kit
const Label: React.FC<{ x: number; y: number; text: string; k: number; tx?: number; ty?: number; r?: number; size?: number; col?: string }> = ({ x, y, text, k, tx, ty, r = -3, size = 40, col = INK }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.5 + 44
  return <g>
    {tx !== undefined && ty !== undefined && <path d={`M${x} ${y} L${lerp(x, tx, k)} ${lerp(y, ty, k)}`} stroke={INK} strokeWidth={3.5} />}
    {tx !== undefined && ty !== undefined && k >= 1 && <circle cx={tx} cy={ty} r={7} fill={INK} />}
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
      <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.56} rx={9} fill="#FFFFFF" {...ink(4)} />
      {T(0, size * 0.36, text, size, col)}
    </g>
  </g>
}
const Tag: React.FC<{ x: number; y: number; text: string; k: number; r?: number; col?: string; w?: number; size?: number }> = ({ x, y, text, k, r = -8, col = RED, w = 220, size = 50 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <path d={`M${-w / 2} -40 H${w / 2 - 10} L${w / 2 + 28} 0 L${w / 2 - 10} 40 H${-w / 2}Z`} fill={col} {...ink()} />
    <circle cx={w / 2 - 6} cy={0} r={8} fill="#FFFFFF" {...ink(3)} />
    {T(-12, size * 0.36, text, size, '#FFFFFF')}
  </g>
)
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tx?: number; children?: React.ReactNode }> = ({ x, y, k, w = 380, h = 230, tx = -0.35, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={w * tx} cy={h * 0.74} r={14} fill="#FFFFFF" {...ink(4)} />
    <circle cx={w * tx * 0.7} cy={h * 0.57} r={22} fill="#FFFFFF" {...ink(4)} />
    {[[-w * 0.3, -h * 0.05, h * 0.42], [-w * 0.05, -h * 0.25, h * 0.45], [w * 0.26, -h * 0.08, h * 0.42], [0, h * 0.14, h * 0.42]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" {...ink()} />)}
    {[[-w * 0.3, -h * 0.05, h * 0.42 - 6], [-w * 0.05, -h * 0.25, h * 0.45 - 6], [w * 0.26, -h * 0.08, h * 0.42 - 6], [0, h * 0.14, h * 0.42 - 6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" />)}
    {children}
  </g>
)
// # speech bubble (white, tail toward tx)
const Say: React.FC<{ x: number; y: number; k: number; text: string; size?: number; tail?: number }> = ({ x, y, k, text, size = 40, tail = -1 }) => {
  if (k <= 0) return null
  const w = text.length * size * 0.5 + 60, h = size * 1.9
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H${tail * 20 + 30} L${tail * 60} ${h / 2 + 46} L${tail * 20 - 20} ${h / 2} H${-w / 2}Z`} fill="#FFFFFF" {...ink()} />
    {T(0, size * 0.36, text, size)}
  </g>
}

// ============================================================ STACKY — your $10,000 (recurring hero object)
// # n bricks tall; ghost = how many of the top bricks have faded to an empty outline (lost buying power); face mood
const Stacky: React.FC<{ x: number; y: number; s?: number; n?: number; ghost?: number; mood?: 'happy' | 'sad' | 'shock' | 'sleep' | 'cool' | 'none'; f?: number; label?: string; r?: number }> = ({ x, y, s = 1, n = 6, ghost = 0, mood = 'happy', f = 0, label, r = 0 }) => {
  const bh = 34
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={104} ry={14} fill={INK} opacity={0.18} />
    {Array.from({ length: n }, (_, i) => {
      const yy = -(i + 1) * bh, g = clamp01(ghost - (n - 1 - i))
      const wob = Math.sin(f / 9 + i) * 2
      return <g key={i} transform={`translate(${wob} ${yy})`} opacity={1 - g * 0.82}>
        <rect x={-92} y={0} width={184} height={bh} rx={5} fill={g > 0.5 ? '#FFFFFF' : C.money} {...ink(4)} strokeDasharray={g > 0.5 ? '10 8' : undefined} />
        {g <= 0.5 && <rect x={-20} y={0} width={40} height={bh} fill="#F5E6B8" {...ink(3)} />}
        {g <= 0.5 && <path d={`M-80 ${bh - 8} H-30 M30 ${bh - 8} H80`} stroke={C.moneyD} strokeWidth={3} />}
      </g>
    })}
    {mood !== 'none' && (() => {
      const fy = -n * bh * 0.45
      const blink = (f % 90) < 4 || mood === 'sleep'
      return <g transform={`translate(0 ${fy})`}>
        <rect x={-58} y={-26} width={116} height={62} rx={26} fill="#FFFFFF" opacity={0.9} {...ink(3)} />
        {blink ? <path d="M-30 -2 q10 8 20 0 M10 -2 q10 8 20 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          : <g><circle cx={-20} cy={-2} r={mood === 'shock' ? 9 : 7} fill={INK} /><circle cx={20} cy={-2} r={mood === 'shock' ? 9 : 7} fill={INK} /></g>}
        {mood === 'cool' && <path d="M-40 -12 H40 L34 6 H6 L0 -4 L-6 6 H-34Z" fill={INK} />}
        {mood === 'happy' && <path d="M-14 16 q14 14 28 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
        {mood === 'cool' && <path d="M-12 18 q14 8 26 -4" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
        {mood === 'sad' && <path d="M-14 24 q14 -12 28 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
        {mood === 'shock' && <ellipse cx={0} cy={20} rx={9} ry={11} fill={INK} />}
        {mood === 'sleep' && <path d="M-10 18 H10" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
      </g>
    })()}
    {label && <g transform={`translate(0 ${-n * bh - 40})`}><rect x={-label.length * 13 - 20} y={-30} width={label.length * 26 + 40} height={56} rx={10} fill={INK} />{T(0, 12, label, 38, '#FFFFFF')}</g>}
  </g>
}
// # a single bill-stack brick (for flows)
const Coin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={22} fill={GOLD} {...ink(4)} /><circle r={14} fill="none" stroke={C.goldD} strokeWidth={3} />{T(0, 9, '$', 22, C.goldD)}
  </g>
)

// ============================================================ grocery items
const Milk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 0 V-110 L-14 -140 H14 L30 -110 V0Z" fill="#FFFFFF" {...ink(4)} />
    <path d="M-30 -110 H30" stroke={INK} strokeWidth={3} /><rect x={-30} y={-80} width={60} height={34} fill={BLUE} />{T(0, -55, 'MILK', 20, '#FFFFFF')}
  </g>
)
const Eggs: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-45, -15, 15, 45].map((ex) => <ellipse key={ex} cx={ex} cy={-36} rx={16} ry={20} fill="#FFF6E5" {...ink(3)} />)}
    <path d="M-66 -30 H66 L58 0 H-58Z" fill="#D9C7A4" {...ink(4)} />
  </g>
)
const Bread: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 V-50 Q-60 -86 -24 -86 H24 Q60 -86 60 -50 V0Z" fill="#E0A458" {...ink(4)} />
    {[-24, 0, 24].map((bx) => <path key={bx} d={`M${bx - 8} -74 l14 16`} stroke="#B87B32" strokeWidth={5} strokeLinecap="round" />)}
  </g>
)
const Chicken: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-46} width={120} height={46} rx={8} fill="#E8E2D6" {...ink(4)} />
    <ellipse cx={0} cy={-34} rx={44} ry={20} fill="#F2B9A4" {...ink(3)} /><rect x={-56} y={-14} width={112} height={10} fill="#FFFFFF" opacity={0.6} />
  </g>
)
const Cereal: React.FC<{ x: number; y: number; col: string; s?: number }> = ({ x, y, col, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-90} width={52} height={90} rx={4} fill={col} {...ink(3)} /><circle cx={0} cy={-50} r={14} fill="#FFFFFF" opacity={0.8} />
  </g>
)

// ============================================================ WORLD: STREET 2015 (bank facade between a café and a shoe shop)
const Street: React.FC<{ f: number; children?: React.ReactNode; year?: string }> = ({ f, children, year = '2015' }) => <g>
  <rect x={-600} y={-200} width={2400} height={2400} fill={C.sky} />
  <Cloud x={160 + (f * 0.3) % 200} y={520} s={1.1} /><Cloud x={900 - (f * 0.2) % 160} y={460} s={0.8} />
  {/* # far skyline */}
  {Array.from({ length: 12 }, (_, i) => { const h = 260 + hash(i) * 300; return <rect key={i} x={-500 + i * 190} y={1100 - h} width={150} height={h} fill="#B8D3E0" /> })}
  {/* # café (left) */}
  <rect x={-420} y={860} width={560} height={725} fill={C.brick} {...ink()} />
  {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-420 + i * 80} 960 h80 l-10 70 h-60z`} fill={i % 2 ? '#FFFFFF' : RED} {...ink(3)} />)}
  <rect x={-380} y={1090} width={250} height={280} fill={C.glass} {...ink(4)} /><rect x={-80} y={1180} width={140} height={405} fill={C.woodD} {...ink(4)} />
  {T(-140, 930, 'CAFÉ', 54, '#FFFFFF')}
  {/* # bank (centre) */}
  <rect x={200} y={760} width={680} height={825} fill={C.cream} {...ink()} />
  <path d="M170 760 L540 560 L910 760Z" fill="#EFE3C6" {...ink()} />
  <rect x={180} y={740} width={720} height={40} fill="#E6D6B2" {...ink(4)} />
  {T(540, 724, 'CITY SAVINGS BANK', 50)}
  <circle cx={540} cy={660} r={44} fill={GOLD} {...ink(4)} />{T(540, 680, '$', 54, C.goldD)}
  {[250, 410, 610, 770].map((cx) => <g key={cx}><rect x={cx} y={800} width={60} height={690} fill="#F8F1E0" {...ink(4)} />{[14, 30, 46].map((d) => <path key={d} d={`M${cx + d} 820 V1470`} stroke="#E0D2B2" strokeWidth={4} />)}</g>)}
  <rect x={470} y={1200} width={140} height={290} fill={C.woodD} {...ink(4)} /><path d="M540 1200 V1490" stroke={INK} strokeWidth={4} />
  {[0, 1, 2].map((i) => <rect key={i} x={200 - i * 20} y={1490 + i * 32} width={680 + i * 40} height={32} fill="#E8E3D6" {...ink(3)} />)}
  {/* # banner on the bank */}
  <g transform="translate(540 1000)"><rect x={-120} y={-60} width={240} height={160} fill={BLUE} {...ink(4)} />{T(0, -10, 'SAVINGS', 36, '#FFFFFF')}{T(0, 50, 'ACCOUNTS', 36, '#FFFFFF')}</g>
  {/* # shoe shop (right) */}
  <rect x={940} y={900} width={560} height={685} fill="#7FB7A8" {...ink()} />
  <rect x={980} y={1080} width={300} height={300} fill={C.glass} {...ink(4)} />{T(1160, 980, 'SHOES', 54, '#FFFFFF')}
  {/* # sidewalk, road, lamp posts, trees */}
  <rect x={-600} y={FEET} width={2400} height={110} fill={C.walk} {...ink()} />
  {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-560 + i * 180} ${FEET} v110`} stroke={C.walk2} strokeWidth={4} />)}
  <rect x={-600} y={FEET + 110} width={2400} height={500} fill={C.road} />
  {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-560 + i * 260 - (f * 4) % 260} y={FEET + 210} width={130} height={14} fill={C.roadLine} />)}
  {[100, 990].map((lx) => <g key={lx}><rect x={lx - 8} y={1180} width={16} height={405} fill="#3C4650" {...ink(3)} /><rect x={lx - 30} y={1140} width={60} height={46} rx={10} fill="#FFE9A0" {...ink(4)} />
    <g transform={`translate(${lx + 8} 1230)`}><rect x={0} y={0} width={90} height={120} fill={RED} {...ink(3)} />{T(45, 75, year, 34, '#FFFFFF')}</g></g>)}
  <Tree x={-280} y={FEET} s={0.9} f={f} /><Tree x={1330} y={FEET} s={0.9} f={f} />
  {children}
</g>

// ============================================================ WORLD: BANK INTERIOR (teller windows, vault, clock, calendar)
const Vault: React.FC<{ x: number; y: number; open: number; f: number; inside?: React.ReactNode }> = ({ x, y, open, inside }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={210} fill="#6F7682" {...ink()} />
    <circle r={180} fill="#3A3F4A" {...ink(4)} />
    <circle r={168} fill="#FFE9A8" />
    {[-60, 0, 60].map((sy) => <rect key={sy} x={-150} y={sy + 40} width={300} height={10} fill="#8A5A3B" {...ink(3)} />)}
    {inside}
    {/* # the door swings: scaleX from 1 (closed) to ~0.18 (open, seen edge-on at the right) */}
    <g transform={`translate(${lerp(0, 210, open)} 0) scale(${lerp(1, 0.2, open)} 1)`}>
      <circle r={180} fill="#A4ABB8" {...ink()} />
      <circle r={140} fill="none" stroke="#7E8592" strokeWidth={10} />
      {[0, 60, 120].map((a) => <path key={a} d="M0 -70 V70" stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${a})`} />)}
      <circle r={26} fill={GOLD} {...ink(4)} />
      {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={160 * Math.cos(k * 0.628)} cy={160 * Math.sin(k * 0.628)} r={9} fill="#D5D9E0" {...ink(2)} />)}
    </g>
  </g>
)
const BankIn: React.FC<{ f: number; vault?: number; vaultInside?: React.ReactNode; night?: number; children?: React.ReactNode; front?: React.ReactNode; year?: string }> = ({ f, vault = 0, vaultInside, night = 0, children, front, year = '2015' }) => <g>
  <rect x={-600} y={-200} width={2400} height={2400} fill="#EBDDBE" />
  {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-600 + i * 110} y={0} width={50} height={1300} fill="#E3D3B0" />)}
  <rect x={-600} y={1240} width={2400} height={60} fill={C.woodD} {...ink(4)} />
  {/* # clock + calendar + sign */}
  <g transform="translate(140 640)"><circle r={78} fill="#FFFFFF" {...ink()} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-3} y={-68} width={6} height={14} fill={INK} transform={`rotate(${k * 30})`} />)}
    <path d={`M0 0 L${Math.sin(f / 40) * 44} ${-Math.cos(f / 40) * 44} M0 0 L${Math.sin(f / 480) * 30} ${-Math.cos(f / 480) * 30}`} stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
  <Calendar x={-200} y={720} s={0.7} top="JAN" big={year} />
  <g transform="translate(540 560)"><rect x={-200} y={-50} width={400} height={100} rx={12} fill={BLUE} {...ink()} />{T(0, 18, 'SAVINGS · 0.06%', 46, '#FFFFFF')}</g>
  <Vault x={920} y={900} open={vault} f={f} inside={vaultInside} />
  {/* # plants */}
  {[-330, 1380].map((px) => <g key={px}><path d={`M${px - 50} ${FEET - 120} H${px + 50} L${px + 36} ${FEET} H${px - 36}Z`} fill={GOLD} {...ink(4)} />
    {[-40, -14, 14, 40].map((d) => <ellipse key={d} cx={px + d} cy={FEET - 190 - Math.abs(d)} rx={24} ry={64} fill={C.grassD} {...ink(4)} transform={`rotate(${d * 0.8} ${px + d} ${FEET - 190})`} />)}</g>)}
  <rect x={-600} y={FEET} width={2400} height={500} fill="#D9C9A6" {...ink()} />
  {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-600 + i * 160} ${FEET} L${-700 + i * 200} 2100`} stroke="#C7B58E" strokeWidth={4} />)}
  {children}
  {/* # teller counter with brass bars (drawn after the people behind it) */}
  <rect x={-120} y={1270} width={900} height={FEET - 1270} fill={C.wood} {...ink()} />
  {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-90 + i * 145} y={1300} width={120} height={240} rx={8} fill="none" stroke={C.woodD} strokeWidth={5} />)}
  <rect x={-140} y={1250} width={940} height={36} fill="#8A5A3B" {...ink(4)} />
  {front}
  {night > 0 && <rect x={-600} y={-200} width={2400} height={2400} fill="#141B3A" opacity={0.62 * night} />}
</g>

// ============================================================ WORLD: STORE CHECKOUT
const Store: React.FC<{ f: number; display: string; hot?: number; children?: React.ReactNode; items?: number; year: string }> = ({ f, display, hot = 0, children, items = 1, year }) => <g>
  <rect x={-600} y={-200} width={2400} height={2400} fill="#F3EEDF" />
  {/* # shelves of products */}
  {[620, 820, 1020].map((sy, r) => <g key={sy}>
    <rect x={-500} y={sy + 150} width={2100} height={22} fill={C.woodD} {...ink(3)} />
    {Array.from({ length: 22 }, (_, i) => <Cereal key={i} x={-470 + i * 96} y={sy + 150} col={['#E8553A', '#F2B33D', '#5FBF6A', '#B17BD8', '#2AA8F2', '#F29A9A'][(i + r * 2) % 6]} s={0.9 + hash(i + r) * 0.2} />)}
  </g>)}
  <g transform="translate(540 520)"><rect x={-180} y={-46} width={360} height={92} rx={12} fill={GREEN} {...ink()} />{T(0, 20, 'FRESH MART', 52, '#FFFFFF')}</g>
  <g transform="translate(-140 520)"><rect x={-90} y={-60} width={180} height={120} fill={RED} {...ink(4)} />{T(0, 18, year, 52, '#FFFFFF')}</g>
  {/* # floor */}
  <rect x={-600} y={FEET} width={2400} height={500} fill="#DCD6C4" {...ink()} />
  {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-600 + i * 180} ${FEET} V2100`} stroke="#C8C1AB" strokeWidth={4} />)}
  {children}
  {/* # checkout: conveyor + register */}
  <rect x={360} y={1300} width={760} height={FEET - 1300} fill="#7A8796" {...ink()} />
  <rect x={360} y={1290} width={760} height={46} rx={8} fill="#3A3F4A" {...ink(4)} />
  {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${370 + ((i * 64 + f * 3) % 740)} 1296 v34`} stroke="#5A6070" strokeWidth={5} />)}
  {items > 0 && <g transform={`translate(${-(1 - items) * 300} 0)`}>
    <Milk x={470} y={1292} /><Eggs x={600} y={1292} /><Bread x={740} y={1292} /><Chicken x={880} y={1292} />
  </g>}
  <g transform="translate(1000 1170)">
    <rect x={-80} y={0} width={160} height={120} rx={10} fill="#4A505E" {...ink(4)} />
    <rect x={-120} y={-150} width={240} height={130} rx={14} fill="#23262E" {...ink()} />
    <rect x={-104} y={-136} width={208} height={100} rx={8} fill={hot > 0 ? '#3A1010' : '#0F2A1A'} />
    {T(0, -62, display, 64, hot > 0 ? '#FF6B5A' : '#7CFF9A')}
  </g>
</g>

// ============================================================ WORLD: APARTMENTS (brick block, FOR RENT sign)
const Apartments: React.FC<{ f: number; price: string; flip?: number; children?: React.ReactNode; year: string }> = ({ f, price, flip = 0, children, year }) => <g>
  <rect x={-600} y={-200} width={2400} height={2400} fill="#F6D9B8" />
  <circle cx={880} cy={560} r={90} fill="#FFE29A" {...ink(4)} />
  <Cloud x={200} y={520} s={0.9} />
  <rect x={120} y={600} width={840} height={985} fill={C.brick} {...ink()} />
  {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M120 ${620 + i * 24} H960`} stroke={C.brickD} strokeWidth={2} opacity={0.5} />)}
  <rect x={100} y={580} width={880} height={40} fill="#8C4E3E" {...ink(4)} />
  {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => {
    const lit = hash(r * 4 + c + Math.floor(f / 60)) > 0.5
    return <g key={`${r}${c}`}><rect x={170 + c * 200} y={660 + r * 200} width={130} height={140} fill={lit ? '#FFE9A0' : C.glass} {...ink(4)} /><path d={`M${235 + c * 200} ${660 + r * 200} V${800 + r * 200} M${170 + c * 200} ${730 + r * 200} H${300 + c * 200}`} stroke={INK} strokeWidth={3} />
      <rect x={160 + c * 200} y={800 + r * 200} width={150} height={14} fill="#E8E3D6" {...ink(3)} /></g>
  }))}
  <rect x={470} y={1420} width={140} height={165} fill={C.woodD} {...ink(4)} />
  <rect x={-600} y={FEET} width={2400} height={500} fill={C.walk} {...ink()} />
  <Tree x={-60} y={FEET} s={0.9} f={f} /><Tree x={1160} y={FEET} s={0.9} f={f} />
  {/* # FOR RENT sign on a post */}
  <g transform="translate(860 1240)">
    <rect x={-8} y={0} width={16} height={345} fill={C.woodD} {...ink(3)} />
    <g transform={`scale(1 ${Math.abs(Math.cos(flip * Math.PI))})`}>
      <rect x={-170} y={-170} width={340} height={200} rx={12} fill="#FFFFFF" {...ink()} />
      <rect x={-170} y={-170} width={340} height={54} rx={12} fill={RED} {...ink(4)} />
      {T(0, -128, 'FOR RENT', 38, '#FFFFFF')}
      {T(0, -30, price, 78)}{T(0, 14, 'A MONTH', 28, '#6B6A64')}
    </g>
  </g>
  <g transform="translate(220 1350)"><rect x={-60} y={-40} width={120} height={80} fill={RED} {...ink(4)} />{T(0, 16, year, 40, '#FFFFFF')}</g>
  {children}
</g>

// ============================================================ WORLD: PRICE WALL (everyday prices flipping up)
const PriceItem: React.FC<{ x: number; y: number; kind: number; old: string; nw: string; p: number }> = ({ x, y, kind, old, nw, p }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-190} width={300} height={360} rx={22} fill="#FFFFFF" {...ink()} />
    {kind === 0 && <g><path d="M-50 -130 H50 L40 0 H-40Z" fill="#FFFFFF" {...ink(4)} /><rect x={-54} y={-150} width={108} height={22} rx={6} fill={C.woodD} {...ink(3)} /><rect x={-44} y={-90} width={88} height={44} fill={C.wood} /><path d="M-10 -170 q10 -20 0 -40 M14 -170 q10 -20 0 -40" stroke="#B9BDB5" strokeWidth={4} fill="none" /></g>}
    {kind === 1 && <g><rect x={-50} y={-150} width={90} height={150} rx={10} fill={RED} {...ink(4)} /><rect x={-36} y={-134} width={62} height={44} fill="#FFFFFF" {...ink(3)} /><path d="M40 -120 h24 v80 q0 14 -14 14" stroke={INK} strokeWidth={8} fill="none" /></g>}
    {kind === 2 && <g><rect x={-70} y={-120} width={140} height={90} rx={8} fill={GOLD} {...ink(4)} />{T(0, -62, 'MOVIE', 30)}<circle cx={-70} cy={-75} r={14} fill="#FFFFFF" {...ink(3)} /><circle cx={70} cy={-75} r={14} fill="#FFFFFF" {...ink(3)} /></g>}
    {kind === 3 && <g><path d="M-64 -70 Q-64 -140 0 -140 Q64 -140 64 -70Z" fill="#E0A458" {...ink(4)} /><rect x={-70} y={-70} width={140} height={20} fill="#5FBF6A" {...ink(3)} /><rect x={-70} y={-50} width={140} height={24} fill="#8A4A2A" {...ink(3)} /><path d="M-64 -26 H64 Q64 -6 44 -6 H-44 Q-64 -6 -64 -26Z" fill="#E0A458" {...ink(4)} /></g>}
    {T(0, 70, p < 0.5 ? old : nw, 64, p < 0.5 ? INK : RED)}
    {p >= 0.5 && <path d={`M-80 ${42} L80 ${42}`} stroke="transparent" />}
    {p > 0 && <g transform={`translate(0 ${-230 - ease3(p) * 40}) scale(${popS(p * 30, 0, 8)})`}><path d="M0 -40 L34 0 H14 V30 H-14 V0 H-34Z" fill={RED} {...ink(4)} /></g>}
  </g>
)

// ============================================================ WORLD: HOME (couch, lamp, night window)
const Home: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <rect x={-600} y={-200} width={2400} height={2400} fill="#DCC9E8" />
  {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={-560 + (i % 12) * 200} cy={420 + Math.floor(i / 12) * 420} r={10} fill="#CDB7DD" />)}
  <rect x={620} y={600} width={380} height={460} fill="#1E2A54" {...ink()} />
  {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={650 + hash(i) * 330} cy={630 + hash(i + 5) * 200} r={3} fill="#FFFFFF" />)}
  <circle cx={900} cy={700} r={46} fill="#FFF3C2" {...ink(3)} />
  {Array.from({ length: 7 }, (_, i) => { const h = 80 + hash(i) * 140; return <rect key={i} x={630 + i * 54} y={1060 - h} width={44} height={h} fill="#2E3D70" /> })}
  <path d="M810 600 V1060 M620 830 H1000" stroke={INK} strokeWidth={8} />
  {/* # lamp */}
  <g transform={`translate(-60 ${FEET})`}><rect x={-6} y={-560} width={12} height={560} fill="#3C4650" {...ink(3)} /><path d="M-90 -560 L-50 -680 H50 L90 -560Z" fill="#FFE29A" {...ink(4)} /><circle cx={0} cy={-500} r={140} fill="#FFE9A0" opacity={0.25} /></g>
  <rect x={-600} y={FEET} width={2400} height={500} fill="#B38A64" {...ink()} />
  {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-600 + i * 220} ${FEET} V2100`} stroke="#9C7652" strokeWidth={4} />)}
  <ellipse cx={540} cy={FEET + 80} rx={560} ry={70} fill="#E5484D" opacity={0.6} {...ink(4)} />
  {/* # couch */}
  <g transform={`translate(540 ${FEET})`}>
    <rect x={-470} y={-420} width={940} height={260} rx={50} fill="#4F7CC9" {...ink()} />
    <rect x={-500} y={-250} width={1000} height={170} rx={40} fill="#5E8BD8" {...ink()} />
    <rect x={-540} y={-330} width={110} height={300} rx={40} fill="#4F7CC9" {...ink()} /><rect x={430} y={-330} width={110} height={300} rx={40} fill="#4F7CC9" {...ink()} />
    {[-300, 0, 300].map((cx) => <rect key={cx} x={cx - 140} y={-240} width={280} height={60} rx={22} fill="#6E9AE6" {...ink(3)} />)}
    <rect x={-460} y={-80} width={24} height={80} fill={INK} /><rect x={436} y={-80} width={24} height={80} fill={INK} />
  </g>
  {children}
</g>

// ============================================================ SHOTS
// s1 a — "Back in twenty fifteen": the street in 2015; you walk up to the bank hugging Stacky
const S1a: InkShot = ({ f }) => {
  const p = clamp01(f / at('s1', 4))
  const hx = lerp(-180, 380, p)
  return <Cam x={keyed(f, [[0, 520], [at('s1', 4), 560]])} y={keyed(f, [[0, 1060], [at('s1', 4), 1150]])} z={keyed(f, [[0, 0.82], [at('s1', 4), 0.98]])}>
    <Street f={f}>
      <Actor look="hero" pose={p < 1 ? POSES.hold : POSES.hold} face="smile" x={hx} y={FEET + 40} s={0.95} f={f} seed={1}
        held={(h) => <Stacky x={(h.l[0] + h.r[0]) / 2} y={Math.max(h.l[1], h.r[1]) + 40} s={0.55} n={6} f={f} />} />
    </Street>
    <Slam x={830} y={700} text="2015" k={slamS(f, at('s1', 2))} size={150} />
  </Cam>
}
// s1 b — "you put ten thousand dollars in a savings account": at the teller window, you set Stacky on the counter
const S1b: InkShot = ({ f }) => {
  const t0 = at('s1', 4), ten = at('s1', 6), sav = at('s1', 11)
  const drop = ease3((f - t0) / 14)
  return <Cam x={keyed(f, [[t0, 400], [sav, 420]])} y={keyed(f, [[t0, 1150], [sav, 1120]])} z={keyed(f, [[t0, 1.05], [sav, 1.14]])}>
    <BankIn f={f}
      children={<Actor look="suit" pose={POSES.present} face="smile" x={180} y={FEET} s={0.92} f={f} seed={3} />}
      front={<g>
        <Stacky x={lerp(600, 420, drop)} y={lerp(1150, 1250, drop)} s={0.75} n={6} f={f} label={f >= ten ? '$10,000' : undefined} />
        <Actor look="hero" pose={f < t0 + 14 ? POSES.hold : POSES.present} face="smile" x={720} y={FEET + 200} s={1.05} f={f} seed={1} flip />
      </g>} />
    <Label x={150} y={880} text="SAVINGS ACCOUNT" k={popS(f, sav)} tx={360} ty={1130} size={44} />
    <Sparkles x={420} y={1150} f={f} at={ten} spread={150} n={6} />
  </Cam>
}
// s2 — "Perfectly safe, says the bank.": the banker carries Stacky into the vault, the door swings shut, thumbs up
const S2: InkShot = ({ f }) => {
  const t0 = at('s2'), says = at('s2', 2)
  const close = ease3((f - says) / 16)
  return <Cam x={keyed(f, [[t0, 760], [says + 20, 720]])} y={keyed(f, [[t0, 1050], [says + 20, 1080]])} z={keyed(f, [[t0, 1.0], [says + 20, 1.06]])} sx={shake(f, says + 16, 6).x} sy={shake(f, says + 16, 6).y}>
    <BankIn f={f} vault={1 - close} vaultInside={<Stacky x={920} y={980} s={0.6} n={6} f={f} mood={close > 0.6 ? 'happy' : 'happy'} />}
      children={<Actor look="suit" pose={f >= says ? POSES.thumbs : POSES.present} face="smile" x={600} y={FEET} s={0.95} f={f} seed={3} />} />
    <Say x={400} y={760} k={popS(f, t0 + 2)} text="PERFECTLY SAFE!" size={48} tail={1} />
    <Burst x={1000} y={700} w={240} text="CLANK!" k={popS(f, says + 16)} />
  </Cam>
}
// s3 a — "Now it's twenty twenty-five": calendar pages tear off and fly, the year counts 2015 → 2025
const S3a: InkShot = ({ f }) => {
  const t0 = at('s3'), y25 = at('s3', 3)
  const yr = Math.min(2025, 2015 + Math.floor(clamp01((f - t0) / Math.max(1, y25 - t0 + 6)) * 10))
  return <Cam x={540} y={1060} z={keyed(f, [[t0, 0.95], [y25 + 10, 1.05]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#CFE8F2" />
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M540 1060 L${540 + Math.cos(i * 0.35) * 1400} ${1060 + Math.sin(i * 0.35) * 1400}`} stroke="#B9DCEA" strokeWidth={60} />)}
    <BankIn f={f} night={0} year={String(yr)} />
    <rect x={-600} y={-200} width={2400} height={2400} fill="#FFFFFF" opacity={0.55} />
    {Array.from({ length: 10 }, (_, i) => { const t = (f - t0 - i * 4) / 26; return t > 0 && t < 1.2 ? <FlyPage key={i} x={540 + (hash(i) - 0.5) * 300 + t * (hash(i + 3) - 0.3) * 900} y={1060 - t * 700} r={t * 200 * (hash(i) - 0.5)} s={0.9} /> : null })}
    <Calendar x={540} y={1100} s={1.6} top="JAN" big={String(yr)} />
    <Sparkles x={540} y={1100} f={f} at={y25} spread={260} n={8} />
  </Cam>
}
// s3 b — "Every dollar is still there, plus a little interest": your banking app — $10,000 … + $170
const BankApp: React.FC<{ f: number; bal: number; interest?: number }> = ({ f, bal, interest = 0 }) => (
  <g>
    <rect x={-170} y={-330} width={340} height={660} rx={46} fill="#23262E" {...ink()} />
    <rect x={-150} y={-300} width={300} height={600} rx={30} fill="#F4F7FB" />
    <rect x={-150} y={-300} width={300} height={170} rx={30} fill={BLUE} />
    {T(-120, -250, 'City Savings', 22, '#FFFFFF', 'start', 'Manrope')}
    {T(-120, -200, 'SAVINGS ACCOUNT', 18, '#CFE2FF', 'start', 'Manrope')}
    {T(0, -40, money(bal), 64, INK)}
    {T(0, 0, 'Available balance', 18, '#6B6A64', 'middle', 'Manrope')}
    {interest > 0 && <g transform={`translate(0 80) scale(${interest})`}><rect x={-120} y={-34} width={240} height={68} rx={16} fill="#E6F7EA" {...ink(3)} />{T(0, 12, '+$170 interest', 26, GREEN, 'middle', 'Manrope')}</g>}
    {[150, 190, 230].map((ly, i) => <rect key={ly} x={-120} y={ly} width={[220, 180, 140][i]} height={14} rx={7} fill="#D5DCE3" />)}
    {T(118, -262, '2025', 18, '#FFFFFF', 'end', 'Manrope')}
    <path d="M100 -300 L150 -250 V-170 L40 -300Z" fill="#FFFFFF" opacity={0.16} />
  </g>
)
const S3b: InkShot = ({ f }) => {
  const t0 = at('s3', 4), still = at('s3', 7), plus = at('s3', 9)
  const bal = 10000 + 170 * ease3((f - plus) / 24)
  return <Cam x={540} y={keyed(f, [[t0, 1110], [plus + 30, 1080]])} z={keyed(f, [[t0, 1.0], [plus + 30, 1.06]])}>
    <Street f={f} year="2025" />
    <rect x={-900} y={-500} width={3000} height={3200} fill="#FFFFFF" opacity={0.5} />
    <PhoneHand x={480} y={1215} sleeve={SLEEVE} skin={SKIN}>
      <g transform="translate(540 1080) scale(1.3)"><BankApp f={f} bal={bal} interest={popS(f, plus + 6)} /></g>
    </PhoneHand>
    <Stamp x={260} y={700} text="STILL THERE" k={popS(f, still)} r={-8} size={52} col={GREEN} />
    <Sparkles x={540} y={1030} f={f} at={plus + 6} spread={220} n={6} />
  </Cam>
}
// s4 — "But somehow, you're poorer.": 2025 street; Stacky in your arms quietly fades from the top; you look down, shocked
const S4: InkShot = ({ f }) => {
  const t0 = at('s4'), poor = at('s4', 3)
  const fade = clamp01((f - at('s4', 1)) / 30) * 1.6
  return <Cam x={keyed(f, [[t0, 480], [poor + 10, 470]])} y={keyed(f, [[t0, 1150], [poor + 10, 1130]])} z={keyed(f, [[t0, 1.0], [poor + 10, 1.22]])} sx={shake(f, poor, 7).x} sy={shake(f, poor, 7).y}>
    <Street f={f} year="2025">
      <Actor look="hero" pose={POSES.hold} face={f >= poor ? 'shock' : 'neutral'} x={480} y={FEET + 40} s={1.0} f={f} seed={1}
        held={(h) => <Stacky x={(h.l[0] + h.r[0]) / 2} y={Math.max(h.l[1], h.r[1]) + 40} s={0.6} n={6} ghost={fade} f={f} mood={f >= poor ? 'shock' : 'happy'} />} />
    </Street>
    <Mark x={640} y={820} k={popS(f, poor)} ch="?" />
    <Label x={700} y={830} text="POORER?" k={popS(f, poor + 2)} tx={540} ty={1060} col={RED} size={56} />
  </Cam>
}
// s5 — "In twenty fifteen, your weekly groceries cost about a hundred dollars": checkout 2015, register rolls to $100
const S5: InkShot = ({ f }) => {
  const t0 = at('s5'), grc = at('s5', 7), hun = at('s5', 11)
  const v = 100 * ease3((f - at('s5', 8)) / Math.max(10, hun - at('s5', 8) + 6))
  return <Cam x={keyed(f, [[t0, 620], [hun + 10, 760]])} y={keyed(f, [[t0, 1120], [hun + 10, 1080]])} z={keyed(f, [[t0, 0.92], [hun + 10, 1.06]])}>
    <Store f={f} display={'$' + v.toFixed(2)} year="2015" items={ease3((f - t0) / 20)}>
      <Actor look="roomie" pose={POSES.present} face="smile" x={1160} y={FEET - 40} s={0.85} f={f} seed={4} flip />
      <Actor look="hero" pose={POSES.idle} face="smile" x={220} y={FEET + 30} s={0.95} f={f} seed={1} />
      <g transform={`translate(20 ${FEET})`}><rect x={-110} y={-190} width={220} height={140} fill="none" stroke={INK} strokeWidth={6} /><path d="M-110 -150 H110 M-110 -110 H110 M-60 -190 V-50 M0 -190 V-50 M60 -190 V-50" stroke={INK} strokeWidth={3} /><circle cx={-80} cy={-20} r={18} fill={INK} /><circle cx={80} cy={-20} r={18} fill={INK} /></g>
    </Store>
    <Label x={470} y={820} text="WEEKLY GROCERIES" k={popS(f, grc)} tx={680} ty={1230} size={44} />
    <Pill x={1000} y={780} text="2015" k={popS(f, t0 + 4)} />
  </Cam>
}
// s6 — "Today, the exact same groceries cost about a hundred and thirty": same checkout, 2025, the display rolls 100 → 130
const S6: InkShot = ({ f }) => {
  const t0 = at('s6'), same = at('s6', 2), thirty = at('s6', 10)
  const v = 100 + 30 * ease3((f - at('s6', 6)) / Math.max(10, thirty - at('s6', 6) + 6))
  return <Cam x={keyed(f, [[t0, 760], [thirty, 900]])} y={keyed(f, [[t0, 1080], [thirty, 1050]])} z={keyed(f, [[t0, 1.06], [thirty, 1.22]])} sx={shake(f, thirty, 8).x} sy={shake(f, thirty, 8).y}>
    <Store f={f} display={'$' + v.toFixed(2)} year="2025" hot={f >= thirty ? 1 : 0}>
      <Actor look="roomie" pose={POSES.present} face="smile" x={1160} y={FEET - 40} s={0.85} f={f} seed={4} flip />
      <Actor look="hero" pose={f >= thirty ? POSES.shock : POSES.idle} face={f >= thirty ? 'shock' : 'neutral'} x={220} y={FEET + 30} s={0.95} f={f} seed={1} />
    </Store>
    <Label x={640} y={880} text="EXACT SAME" k={popS(f, same)} tx={680} ty={1230} size={44} />
    <Slam x={900} y={820} text="$130" k={slamS(f, thirty)} size={150} />
    <Pill x={1000} y={1460} text="2025" k={popS(f, t0 + 4)} />
  </Cam>
}
// s7 — "Your rent was about a thousand dollars a month.": the brick block, FOR RENT $1,000 (2015)
const S7: InkShot = ({ f }) => {
  const t0 = at('s7'), th = at('s7', 6)
  return <Cam x={keyed(f, [[t0, 540], [th + 10, 700]])} y={keyed(f, [[t0, 1050], [th + 10, 1150]])} z={keyed(f, [[t0, 0.82], [th + 10, 1.05]])}>
    <Apartments f={f} price="$1,000" year="2015">
      <Actor look="hero" pose={POSES.point} face="smile" x={420} y={FEET + 60} s={0.9} f={f} seed={1} />
    </Apartments>
    <Sparkles x={860} y={1160} f={f} at={th} spread={200} n={6} />
    <Label x={300} y={800} text="YOUR RENT" k={popS(f, at('s7', 2))} tx={420} ty={1100} />
  </Cam>
}
// s8 — "Today, the same apartment costs about fifteen hundred.": the landlord flips the sign: $1,500
const S8: InkShot = ({ f }) => {
  const t0 = at('s8'), fif = at('s8', 5)
  const flip = clamp01((f - (fif - 10)) / 12)
  return <Cam x={keyed(f, [[t0, 760], [fif + 10, 800]])} y={keyed(f, [[t0, 1150], [fif + 10, 1120]])} z={keyed(f, [[t0, 1.05], [fif + 10, 1.2]])} sx={shake(f, fif + 2, 8).x} sy={shake(f, fif + 2, 8).y}>
    <Apartments f={f} price={flip < 0.5 ? '$1,000' : '$1,500'} flip={flip} year="2025">
      <Actor look="buyer" pose={POSES.present} face="smug" x={1080} y={FEET + 40} s={0.9} f={f} seed={2} flip />
      <Actor look="hero" pose={f >= fif ? POSES.shock : POSES.idle} face={f >= fif ? 'shock' : 'neutral'} x={460} y={FEET + 60} s={0.9} f={f} seed={1} />
    </Apartments>
    <Label x={1120} y={760} text="LANDLORD" k={popS(f, t0 + 6)} tx={1080} ty={1040} />
    <Slam x={760} y={900} text="$1,500" k={slamS(f, fif + 2)} size={140} />
  </Cam>
}
// s9 a — "Almost everything you buy went up by about a third.": the price wall — coffee, gas, movie, burger tags flip up
const S9a: InkShot = ({ f }) => {
  const t0 = at('s9'), third = at('s9', 9)
  const items: [number, string, string][] = [[0, '$3.00', '$4.00'], [1, '$45', '$60'], [2, '$12', '$16'], [3, '$6', '$8']]
  return <Cam x={540} y={keyed(f, [[t0, 1100], [third + 10, 1060]])} z={keyed(f, [[t0, 0.92], [third + 10, 1.0]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#FCE7B6" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i % 6) * 220 - 40} cy={400 + Math.floor(i / 6) * 330} r={60} fill="#F7DB9C" />)}
    {items.map(([k, o, n], i) => <PriceItem key={k} x={i % 2 ? 790 : 290} y={i < 2 ? 880 : 1380} kind={k} old={o} nw={n} p={clamp01((f - (t0 + 8 + i * 12)) / 16)} />)}
    <Slam x={540} y={1760} text="+ ABOUT 1/3" k={slamS(f, third)} size={120} />
  </Cam>
}
// s9 b — "Rent went up by half.": the FOR RENT sign alone, a giant red +50%
const S9b: InkShot = ({ f }) => {
  const t0 = at('s9', 10), half = at('s9', 12)
  return <Cam x={keyed(f, [[t0, 860], [half, 860]])} y={keyed(f, [[t0, 1150], [half, 1100]])} z={keyed(f, [[t0, 1.3], [half, 1.5]])} sx={shake(f, half, 9).x} sy={shake(f, half, 9).y}>
    <Apartments f={f} price="$1,500" year="2025" />
    <Slam x={860} y={860} text="+ HALF" k={slamS(f, half)} size={130} />
  </Cam>
}
// s10 — "But in ten years, your savings earned less than two hundred dollars.": the vault jar under a slow, tiny drip
const S10: InkShot = ({ f }) => {
  const t0 = at('s10'), ten = at('s10', 2), less = at('s10', 8)
  const drip = (f - t0) % 40
  const coins = Math.min(6, Math.floor((f - t0) / 18))
  return <Cam x={540} y={keyed(f, [[t0, 1080], [less + 10, 1120]])} z={keyed(f, [[t0, 0.95], [less + 10, 1.08]])}>
    <BankIn f={f} year="2025" />
    <rect x={-600} y={-200} width={2400} height={2400} fill="#FFFFFF" opacity={0.55} />
    {/* # big tap + glass jar with a few coins */}
    <g transform="translate(540 1150)">
      <path d="M-200 -440 H40 Q80 -440 80 -400 V-350" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M-200 -440 H40 Q80 -440 80 -400 V-350" stroke="#B9BDB5" strokeWidth={36} fill="none" strokeLinecap="round" />
      <rect x={30} y={-520} width={70} height={40} rx={10} fill={RED} {...ink(4)} />
      {drip < 30 && <Coin x={80} y={-330 + drip * 12} s={0.5} />}
      <path d="M-180 -260 H180 V180 Q180 240 120 240 H-120 Q-180 240 -180 180Z" fill="#E6F4F8" opacity={0.85} {...ink()} />
      <rect x={-190} y={-290} width={380} height={40} rx={12} fill="#9AA3AE" {...ink(4)} />
      {Array.from({ length: coins }, (_, i) => <Coin key={i} x={-90 + (i % 4) * 60} y={210 - Math.floor(i / 4) * 30} s={0.8} />)}
      <rect x={-120} y={-120} width={240} height={90} rx={12} fill="#FFFFFF" {...ink(4)} />{T(0, -60, 'INTEREST', 40)}
    </g>
    <Pill x={540} y={600} text="10 YEARS" k={popS(f, ten)} />
    <Slam x={540} y={1640} text="UNDER $200" k={slamS(f, less)} size={120} />
    {/* # a snail on the jar */}
    <g transform={`translate(${760 - (f - t0) * 0.4} 1380)`}><ellipse cx={0} cy={0} rx={50} ry={16} fill="#C9D86F" {...ink(3)} /><circle cx={-6} cy={-30} r={32} fill="#D9A05B" {...ink(4)} /><path d="M-6 -30 m-16 0 a16 16 0 1 1 16 16" stroke={INK} strokeWidth={3} fill="none" /><path d="M40 -10 l10 -30 M30 -10 l4 -30" stroke={INK} strokeWidth={4} /></g>
  </Cam>
}
// s11 — "So your ten thousand dollars now buys what seventy-four hundred did in twenty fifteen.": the top of Stacky goes ghost
const S11: InkShot = ({ f }) => {
  const t0 = at('s11'), buys = at('s11', 6), sev = at('s11', 8)
  const ghost = 2.6 * ease3((f - buys) / 30)
  return <Cam x={540} y={keyed(f, [[t0, 1080], [sev + 20, 1060]])} z={keyed(f, [[t0, 1.0], [sev + 20, 1.05]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#DDEFE0" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-600 + i * 220} y={0} width={110} height={2400} fill="#D2E8D6" />)}
    <rect x={-600} y={1540} width={2400} height={600} fill="#BFD9C4" {...ink()} />
    <Stacky x={540} y={1540} s={1.55} n={10} ghost={ghost} f={f} mood={ghost > 1 ? 'sad' : 'happy'} />
    <Label x={540} y={640} text="$10,000 TODAY" k={popS(f, t0 + 4)} size={50} />
    {f >= sev && <g>
      <path d="M220 1000 H860" stroke={RED} strokeWidth={8} strokeDasharray="22 14" />
      <Tag x={880} y={1000} text="BUYS $7,400" k={popS(f, sev)} r={-4} w={360} size={48} />
      <Pill x={220} y={1100} text="IN 2015 MONEY" k={popS(f, sev + 8)} cal={false} />
    </g>}
  </Cam>
}
// s12 — "It's like someone quietly took twenty-six hundred dollars out of your account.": night in the bank; a masked thief
//       tiptoes out of the vault with a sack marked $2,600 while the guard snoozes
const S12: InkShot = ({ f }) => {
  const t0 = at('s12'), quiet = at('s12', 3), tw = at('s12', 5)
  const p = clamp01((f - t0) / 80)
  const tx = lerp(860, 220, p)
  return <Cam x={keyed(f, [[t0, 760], [tw + 30, 600]])} y={keyed(f, [[t0, 1080], [tw + 30, 1120]])} z={keyed(f, [[t0, 1.05], [tw + 30, 1.12]])}>
    <BankIn f={f} vault={0.8} vaultInside={<Stacky x={920} y={980} s={0.55} n={6} ghost={1.6} f={f} mood="sleep" />} night={0.9} year="2025" />
    {/* # flashlight cone */}
    <path d={`M${tx + 40} 1240 L${tx + 380} 1500 L${tx + 160} 1600Z`} fill="#FFF3B0" opacity={0.35} />
    {/* # the thief: tiptoe, striped jumper, mask, sack */}
    <g transform={`translate(${tx} ${FEET + 20 - Math.abs(Math.sin(f / 5)) * 16})`}>
      <path d="M-40 0 L-20 -160 M40 0 L20 -160" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M-70 -160 Q-80 -380 0 -390 Q80 -380 70 -160Z" fill="#FFFFFF" {...ink()} />
      {[-330, -290, -250, -210].map((sy) => <path key={sy} d={`M-74 ${sy} H74`} stroke={INK} strokeWidth={16} />)}
      <circle cx={0} cy={-450} r={62} fill="#2A2A2A" {...ink()} />
      <rect x={-56} y={-474} width={112} height={30} rx={12} fill={INK} /><circle cx={-22} cy={-460} r={9} fill="#FFFFFF" /><circle cx={22} cy={-460} r={9} fill="#FFFFFF" />
      <g transform="translate(110 -330) rotate(16)">
        <path d="M-80 -20 Q-110 140 0 150 Q110 140 80 -20 Q0 -60 -80 -20Z" fill="#C9A26A" {...ink()} />
        <path d="M-40 -40 Q0 -80 40 -40" stroke={INK} strokeWidth={8} fill="none" />
        {T(0, 80, '$2,600', 46, INK)}
      </g>
    </g>
    {/* # tiptoe sound marks */}
    {[0, 1, 2].map((i) => <text key={i} x={tx - 120 - i * 60} y={FEET - 40 - i * 30} fill="#FFFFFF" opacity={0.7} style={{ fontFamily: 'Anton', fontSize: 34 }}>{f % 30 < 15 ? 'tip' : 'toe'}</text>)}
    <Label x={300} y={700} text="QUIETLY..." k={popS(f, quiet)} size={50} />
    <Slam x={760} y={820} text="-$2,600" k={slamS(f, tw)} size={130} />
  </Cam>
}
// s13 a — "That's inflation.": lights on — the thief's mask comes off; his jumper reads INFLATION
const S13a: InkShot = ({ f }) => {
  const t0 = at('s13'), inf = at('s13', 1)
  return <Cam x={540} y={keyed(f, [[t0, 1150], [inf + 20, 1100]])} z={keyed(f, [[t0, 1.15], [inf + 20, 1.05]])} sx={shake(f, inf, 9).x} sy={shake(f, inf, 9).y}>
    <BankIn f={f} year="2025" />
    <rect x={-600} y={-200} width={2400} height={2400} fill="#FFF3B0" opacity={0.25} />
    <g transform={`translate(540 ${FEET + 40})`}>
      <path d="M-40 0 L-30 -160 M40 0 L30 -160" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M-90 -160 Q-100 -400 0 -410 Q100 -400 90 -160Z" fill="#FFFFFF" {...ink()} />
      {[-350, -310, -270, -230, -190].map((sy) => <path key={sy} d={`M-94 ${sy} H94`} stroke={INK} strokeWidth={14} opacity={0.25} />)}
      <circle cx={0} cy={-480} r={72} fill="#F0C7A4" {...ink()} />
      <path d="M-30 -490 q8 -10 16 0 M14 -490 q8 -10 16 0" stroke={INK} strokeWidth={5} fill="none" />
      <path d="M-24 -446 q24 -16 48 0" stroke={INK} strokeWidth={5} fill="none" />
      <path d="M-90 -260 L-170 -200 M90 -260 L170 -330" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <g transform="translate(170 -360)"><path d="M-80 -20 Q-110 140 0 150 Q110 140 80 -20 Q0 -60 -80 -20Z" fill="#C9A26A" {...ink()} />{T(0, 80, '$2,600', 40)}</g>
    </g>
    <Stamp x={540} y={1300} text="INFLATION" k={slamS(f, inf)} r={-6} size={80} />
    <Burst x={280} y={760} w={260} text="GOTCHA!" k={popS(f, inf + 4)} />
  </Cam>
}
// s13 b — "Prices go up a little every year, and money sitting still falls behind.": the price escalator; years on the steps,
//         price tags riding up; Stacky sits on a bench at the bottom and slides out of frame behind
const S13b: InkShot = ({ f }) => {
  const t0 = at('s13', 2), sit = at('s13', 10), fall = at('s13', 13)
  const ride = (f - t0) * 2.4
  return <Cam x={keyed(f, [[t0, 520], [fall + 20, 420]])} y={keyed(f, [[t0, 1080], [fall + 20, 1120]])} z={keyed(f, [[t0, 0.9], [fall + 20, 0.86]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#E3F0FA" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-600 + i * 320} y={300} width={160} height={1300} fill="#D6E8F5" />)}
    <rect x={-600} y={FEET} width={2400} height={500} fill="#C6D4DE" {...ink()} />
    {/* # escalator: band from bottom-left to top-right */}
    <path d={`M60 ${FEET} L900 560 L1040 560 L200 ${FEET}Z`} fill="#8E9AA8" {...ink()} />
    <path d={`M40 ${FEET - 120} L880 440`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M40 ${FEET - 120} L880 440`} stroke="#3A3F4A" strokeWidth={20} strokeLinecap="round" />
    {Array.from({ length: 11 }, (_, i) => { const u = i / 10; const x = lerp(130, 970, u), y = lerp(FEET, 560, u); return <g key={i}><path d={`M${x - 70} ${y} H${x + 70}`} stroke={INK} strokeWidth={5} />{T(x + 110, y + 10, String(2015 + i), 30, '#4A5563')}</g> })}
    {Array.from({ length: 6 }, (_, i) => {
      const u = ((ride + i * 170) % 1000) / 1000
      const x = lerp(130, 970, u), y = lerp(FEET, 560, u)
      return <Tag key={i} x={x} y={y - 60} text={['$4', '$60', '$16', '$8', '$130', '$1,500'][i]} k={1} r={-6} w={150} size={40} />
    })}
    <Label x={760} y={400} text="PRICES GO UP" k={popS(f, t0 + 2)} r={-4} size={46} />
    {/* # bench + Stacky sitting still, sliding back */}
    <g transform={`translate(${lerp(60, -90, clamp01((f - fall) / 30))} 0)`}>
      <rect x={-120} y={FEET - 120} width={360} height={30} fill={C.wood} {...ink(4)} />
      <rect x={-100} y={FEET - 90} width={16} height={90} fill={INK} /><rect x={200} y={FEET - 90} width={16} height={90} fill={INK} />
      <Stacky x={60} y={FEET - 120} s={0.85} n={6} ghost={clamp01((f - sit) / 20) * 2} f={f} mood={f >= fall ? 'sad' : 'happy'} />
    </g>
    <Label x={300} y={1080} text="MONEY SITTING STILL" k={popS(f, sit)} tx={120} ty={FEET - 260} size={40} />
    <Stamp x={260} y={1740} text="FALLS BEHIND" k={popS(f, fall)} size={56} />
  </Cam>
}
// s14 — "So what should you have done instead?": you on the street at dusk, thinking, a big ? over Stacky
const S14: InkShot = ({ f }) => {
  const t0 = at('s14'), inst = at('s14', 6)
  return <Cam x={keyed(f, [[t0, 480], [inst + 10, 500]])} y={keyed(f, [[t0, 1150], [inst + 10, 1100]])} z={keyed(f, [[t0, 1.1], [inst + 10, 1.0]])}>
    <Street f={f} year="2025" />
    <rect x={-600} y={-200} width={2400} height={2400} fill="#F08A5D" opacity={0.18} />
    <Actor look="hero" pose={POSES.hold} face="worried" x={480} y={FEET + 40} s={1.0} f={f} seed={1}
      held={(h) => <Stacky x={(h.l[0] + h.r[0]) / 2} y={Math.max(h.l[1], h.r[1]) + 40} s={0.6} n={6} ghost={1.6} f={f} mood="sad" />} />
    <Thought x={760} y={720} k={popS(f, t0 + 4)} w={340} h={210} tx={-0.4}>
      {T(0, 40, '?', 150, RED)}
    </Thought>
  </Cam>
}
// s15 — "Think about who's charging you those higher prices.": the receipt unrolls; a big WHO? with arrows out of frame
const S15: InkShot = ({ f }) => {
  const t0 = at('s15'), who = at('s15', 2), hi = at('s15', 6)
  const roll = ease3((f - t0) / 30)
  return <Cam x={540} y={1080} z={keyed(f, [[t0, 1.05], [hi + 20, 0.98]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#FCE7B6" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M540 1080 L${540 + Math.cos(i * 0.39) * 1500} ${1080 + Math.sin(i * 0.39) * 1500}`} stroke="#F8DA98" strokeWidth={70} />)}
    {/* # receipt */}
    <g transform="translate(540 560)">
      <path d={`M-200 0 H200 V${roll * 900} l-25 24 l-25 -24 l-25 24 l-25 -24 l-25 24 l-25 -24 l-25 24 l-25 -24 l-25 24 l-25 -24 l-25 24 l-25 -24 l-25 24 l-25 -24 l-25 24 l-25 -24 Z`} fill="#FFFFFF" {...ink()} />
      {['GROCERIES  $130', 'RENT  $1,500', 'COFFEE  $4', 'GAS  $60', 'MOVIE  $16'].map((r, i) => roll * 900 > 120 + i * 120 && <g key={i}>{T(-170, 110 + i * 120, r.split('  ')[0], 40, INK, 'start')}{T(170, 110 + i * 120, r.split('  ')[1], 40, RED, 'end')}</g>)}
    </g>
    <Burst x={540} y={1640} w={420} text="WHO GETS THIS?" k={popS(f, who)} size={50} />
    {f >= hi && [[-1, 1], [1, 1]].map(([sx], i) => <path key={i} d={`M${540 + sx * 260} 1640 L${540 + sx * 480} 1640`} stroke={RED} strokeWidth={16} strokeLinecap="round" />)}
  </Cam>
}
// s16 — "The grocery store. The landlord. The companies behind every product you buy.": Main Street pans across all three
const S16: InkShot = ({ f }) => {
  const t0 = at('s16'), gs = at('s16', 1), ll = at('s16', 4), co = at('s16', 6)
  const cx = keyed(f, [[t0, 300], [ll - 4, 300], [ll + 8, 860], [co - 4, 860], [co + 10, 1420]])
  return <Cam x={cx} y={1120} z={1.0}>
    <rect x={-600} y={-200} width={2800} height={2400} fill={C.sky} />
    <Cloud x={300} y={520} /><Cloud x={1200} y={480} s={0.8} />
    {/* # grocery store */}
    <rect x={20} y={920} width={560} height={665} fill="#F3E9D2" {...ink()} />
    <rect x={0} y={900} width={600} height={90} fill={GREEN} {...ink()} />{T(300, 966, 'FRESH MART', 56, '#FFFFFF')}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${20 + i * 93} 990 h93 l-8 60 h-77z`} fill={i % 2 ? '#FFFFFF' : GREEN} {...ink(3)} />)}
    <rect x={60} y={1120} width={480} height={300} fill={C.glass} {...ink(4)} />
    {Array.from({ length: 8 }, (_, i) => <Cereal key={i} x={110 + i * 56} y={1300} col={['#E8553A', '#F2B33D', '#5FBF6A', '#B17BD8'][i % 4]} s={0.8} />)}
    {/* # apartment + landlord */}
    <rect x={640} y={780} width={460} height={805} fill={C.brick} {...ink()} />
    {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={700 + c * 210} y={840 + r * 200} width={130} height={140} fill="#FFE9A0" {...ink(4)} />))}
    <Actor look="buyer" pose={POSES.cash} face="smug" x={900} y={FEET + 40} s={0.8} f={f} seed={2}
      held={(h) => <Bill x={h.r[0]} y={h.r[1] - 20} s={0.6} r={-12} />} />
    {/* # companies: office tower + factory */}
    <rect x={1180} y={560} width={300} height={1025} fill="#7FA6D8" {...ink()} />
    {Array.from({ length: 9 }, (_, r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={1206 + c * 92} y={600 + r * 104} width={66} height={70} fill={C.glass} {...ink(3)} />))}
    <rect x={1500} y={1060} width={500} height={525} fill="#C9B79A" {...ink()} />
    <path d="M1500 1060 l100 -100 v100 l100 -100 v100 l100 -100 v100 l100 -100 v100" fill="#B8A586" {...ink(4)} />
    <rect x={1880} y={760} width={60} height={300} fill="#9C8B70" {...ink(4)} />
    {[0, 1, 2].map((i) => <circle key={i} cx={1910 + i * 30} cy={720 - i * 70 - ((f * 2) % 70)} r={30 + i * 10} fill="#E8E3D6" opacity={0.8} />)}
    {[[1260, 760, BLUE], [1360, 760, RED], [1620, 1180, GOLD], [1760, 1180, GREEN]].map(([lx, ly, col], i) => <circle key={i} cx={lx as number} cy={ly as number} r={32} fill={col as string} {...ink(4)} />)}
    <rect x={-600} y={FEET} width={2800} height={500} fill={C.walk} {...ink()} />
    <Stamp x={300} y={1720} text="GROCERY STORE" k={popS(f, gs)} r={-4} size={56} col={GREEN} />
    <Stamp x={870} y={1720} text="LANDLORD" k={popS(f, ll)} r={3} size={56} />
    <Stamp x={1430} y={1720} text="COMPANIES" k={popS(f, co)} r={-3} size={56} col={BLUE} />
  </Cam>
}
// s17 — "When prices go up, they make more money too.": price arrows up → a cash river into the three buildings, their
//       profit bars climb, owners cheer
const S17: InkShot = ({ f }) => {
  const t0 = at('s17'), more = at('s17', 5)
  const rise = ease3((f - more) / 30)
  return <Cam x={540} y={1080} z={keyed(f, [[t0, 0.9], [more + 30, 0.95]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#E8F6EA" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-600 + i * 260} y={0} width={130} height={2400} fill="#DCF0DF" />)}
    <rect x={-600} y={FEET} width={2400} height={500} fill="#BFD9C4" {...ink()} />
    {[['STORE', GREEN, 180], ['LANDLORD', RED, 540], ['COMPANIES', BLUE, 900]].map(([lab, col, x], i) => {
      const h = 220 + rise * (200 + i * 60)
      return <g key={i}>
        <rect x={(x as number) - 100} y={FEET - h} width={200} height={h} fill={col as string} {...ink()} />
        <path d={`M${(x as number) - 100} ${FEET - h} h200`} stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />
        {T(x as number, FEET + 70, lab as string, 40)}
        {rise > 0.3 && <path d={`M${x} ${FEET - h - 40} l-34 40 h22 v40 h24 v-40 h22z`} fill="#FFFFFF" {...ink(4)} transform={`translate(0 ${-Math.sin(f / 6) * 6})`} />}
      </g>
    })}
    {/* # coins flying in from the left (your money) */}
    {Array.from({ length: 14 }, (_, i) => { const t = ((f - t0) * 1.6 + i * 40) % 600 / 600; const tgt = [180, 540, 900][i % 3]; return <Coin key={i} x={lerp(-200, tgt, t)} y={lerp(700, FEET - 420 - (i % 3) * 60, t) - Math.sin(t * Math.PI) * 220} s={0.8} /> })}
    <Actor look="suit" pose={POSES.cheer} face="grin" x={720} y={FEET - 10} s={0.6} f={f} seed={3} />
    <Label x={540} y={620} text="PRICES UP" k={popS(f, at('s17', 1))} size={50} />
    <Slam x={540} y={820} text="PROFITS UP" k={slamS(f, more)} size={120} col={GREEN} colD="#1E6B35" />
  </Cam>
}
// s18 a — "And an S&P 500 index fund": a huge basket of hundreds of tiny company buildings, the S&P 500 sign slams on
const Basket: React.FC<{ f: number; fill: number }> = ({ f, fill }) => {
  const n = Math.round(fill * 100)
  return <g transform="translate(540 1300)">
    <path d="M-420 -120 H420 L340 300 H-340Z" fill="#C98A4B" {...ink()} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-400 + i * 114} -120 L${-330 + i * 96} 300`} stroke="#A86F37" strokeWidth={6} />)}
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${-410 + i * 18} ${-20 + i * 100} H${410 - i * 18}`} stroke="#A86F37" strokeWidth={6} />)}
    {Array.from({ length: n }, (_, i) => {
      const c = i % 14, r = Math.floor(i / 14)
      const x = -390 + c * 60, y = -150 - r * 52 - (r % 2) * 6
      return <g key={i} transform={`translate(${x} ${y})`}><rect x={-24} y={-48} width={48} height={48} fill={['#E8553A', '#F2B33D', '#5FBF6A', '#B17BD8', '#2AA8F2', '#F29A9A', '#7FA6D8'][i % 7]} {...ink(3)} />
        <rect x={-12} y={-38} width={10} height={10} fill="#FFFFFF" opacity={0.8} /><rect x={4} y={-38} width={10} height={10} fill="#FFFFFF" opacity={0.8} /></g>
    })}
    <path d="M-420 -120 Q0 -620 420 -120" stroke={INK} strokeWidth={30} fill="none" /><path d="M-420 -120 Q0 -620 420 -120" stroke="#A86F37" strokeWidth={20} fill="none" />
  </g>
}
const S18a: InkShot = ({ f }) => {
  const t0 = at('s18'), sp = at('s18', 2), fund = at('s18', 5)
  return <Cam x={540} y={keyed(f, [[t0, 1150], [fund + 10, 1080]])} z={keyed(f, [[t0, 1.1], [fund + 10, 0.95]])} sx={shake(f, sp, 8).x} sy={shake(f, sp, 8).y}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#1E2A54" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={hash(i) * 1600 - 260} cy={hash(i + 9) * 1900} r={3 + hash(i + 2) * 3} fill="#FFFFFF" opacity={0.6} />)}
    <circle cx={540} cy={1150} r={620} fill="#2E3F7A" />
    <Basket f={f} fill={ease3((f - t0) / 40)} />
    <Slam x={540} y={700} text="S&P 500" k={slamS(f, sp)} size={170} col={GOLD} colD={C.goldD} />
    <Pill x={540} y={850} text="INDEX FUND" k={popS(f, fund)} cal={false} />
  </Cam>
}
// s18 b — "lets you own a small piece of five hundred of the biggest companies in America, all at once": you lift one slice
const S18b: InkShot = ({ f }) => {
  const t0 = at('s18', 6), piece = at('s18', 11), five = at('s18', 13), am = at('s18', 20), once = at('s18', 22)
  return <Cam x={540} y={keyed(f, [[t0, 1120], [once, 1060]])} z={keyed(f, [[t0, 0.92], [once, 0.88]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#1E2A54" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={hash(i) * 1600 - 260} cy={hash(i + 9) * 1900} r={3 + hash(i + 2) * 3} fill="#FFFFFF" opacity={0.6} />)}
    {/* # stars-and-stripes ribbon behind */}
    {f >= am && <g opacity={clamp01((f - am) / 10)}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-600} y={480 + i * 40} width={2400} height={40} fill={i % 2 ? '#FFFFFF' : RED} opacity={0.35} />)}</g>}
    <Basket f={f} fill={1} />
    <Actor look="hero" pose={f >= piece ? POSES.holdUp : POSES.idle} face="grin" x={880} y={FEET + 200} s={0.95} f={f} seed={1} flip
      held={(h) => f >= piece ? <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 50})`}><rect x={-26} y={-52} width={52} height={52} fill="#5FBF6A" {...ink(3)} /><rect x={-12} y={-40} width={10} height={10} fill="#FFFFFF" /><rect x={4} y={-40} width={10} height={10} fill="#FFFFFF" /></g> : null} />
    <Label x={880} y={700} text="YOUR PIECE" k={popS(f, piece + 4)} tx={860} ty={1050} size={44} />
    <Slam x={300} y={760} text="500" k={slamS(f, five)} size={180} col={GOLD} colD={C.goldD} />
    <Pill x={300} y={900} text="COMPANIES" k={popS(f, five + 6)} cal={false} />
    <Stamp x={540} y={1760} text="ALL AT ONCE" k={popS(f, once)} size={60} col={GREEN} />
  </Cam>
}
// s19 — "Yes, it goes up and down along the way.": you ride the market line like a roller coaster; it dips, then climbs
const MKT = [0, 0.08, 0.05, 0.16, 0.12, 0.26, 0.2, 0.08, 0.22, 0.36, 0.3, 0.46, 0.42, 0.58, 0.7]
const mk = (u: number) => { const i = Math.min(MKT.length - 2, Math.floor(u * (MKT.length - 1))); const t = u * (MKT.length - 1) - i; return lerp(MKT[i], MKT[i + 1], t) }
const S19: InkShot = ({ f }) => {
  const t0 = at('s19'), up = at('s19', 2), down = at('s19', 5)
  const u = clamp01((f - t0) / Math.max(30, at('s20') - t0))
  const X = (v: number) => lerp(-60, 1140, v), Y = (v: number) => lerp(1500, 600, v)
  const pts = Array.from({ length: 80 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 79)} ${Y(mk(i / 79))}`).join(' ')
  const cx = X(u), cy = Y(mk(u))
  return <Cam x={keyed(f, [[t0, 420], [at('s20'), 760]])} y={keyed(f, [[t0, 1250], [at('s20'), 900]])} z={1.05}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#EAF4FF" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-600 ${500 + i * 140} H1800`} stroke="#D3E3F3" strokeWidth={4} />)}
    {/* # coaster supports */}
    {Array.from({ length: 16 }, (_, i) => { const v = i / 15; return <path key={i} d={`M${X(v)} ${Y(mk(v))} V1700`} stroke="#9AA3AE" strokeWidth={10} /> })}
    <path d={pts} stroke={INK} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d={pts} stroke={GREEN} strokeWidth={22} fill="none" strokeLinejoin="round" />
    <rect x={-600} y={1700} width={2400} height={500} fill="#C6D4DE" {...ink()} />
    <g transform={`translate(${cx} ${cy - 30})`}>
      <Actor look="hero" pose={POSES.cheer} face={f >= down && f < down + 20 ? 'shock' : 'grin'} x={0} y={0} s={0.5} f={f} seed={1} />
      <rect x={-80} y={-110} width={160} height={90} rx={20} fill={RED} {...ink()} /><circle cx={-50} cy={-14} r={16} fill={INK} /><circle cx={50} cy={-14} r={16} fill={INK} />
    </g>
    <Label x={X(0.35)} y={Y(0.55)} text="UP" k={popS(f, up)} col={GREEN} size={50} />
    <Label x={X(0.5)} y={Y(0.0) + 40} text="DOWN" k={popS(f, down)} col={RED} size={50} />
  </Cam>
}
// s20 — "But if you'd put that same ten thousand dollars there in twenty fifteen, today it would be worth about thirty-three
//       thousand.": Stacky goes into the basket in 2015 and comes out three times taller in 2025
const S20: InkShot = ({ f }) => {
  const t0 = at('s20'), y15 = at('s20', 11), tod = at('s20', 13), th = at('s20', 19)
  const g = ease3((f - tod) / Math.max(12, th - tod))
  const n = Math.round(lerp(6, 18, g))
  return <Cam x={540} y={keyed(f, [[t0, 1150], [th, 1000]])} z={keyed(f, [[t0, 1.0], [th, 0.86]])} sx={shake(f, th, 10).x} sy={shake(f, th, 10).y}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#E8F6EA" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M540 1300 L${540 + Math.cos(i * 0.45) * 1500} ${1300 + Math.sin(i * 0.45) * 1500}`} stroke="#D6EED9" strokeWidth={80} />)}
    <rect x={-600} y={FEET} width={2400} height={600} fill="#BFD9C4" {...ink()} />
    <Calendar x={180} y={760} s={0.8} top="JAN" big={f >= tod ? '2025' : '2015'} />
    <Stacky x={560} y={FEET} s={1.1} n={n} f={f} mood={g > 0.5 ? 'cool' : 'happy'} />
    {g > 0 && <MoneyRain f={f} at={tod + 6} x={560} w={700} top={300} bottom={FEET} n={14} s={0.6} />}
    <Label x={880} y={1360} text="SAME $10,000" k={popS(f, at('s20', 4))} size={40} />
    <Slam x={560} y={560} text="$33,000" k={slamS(f, th)} size={170} col={GREEN} colD="#1E6B35" />
    <Pill x={180} y={980} text={f >= tod ? 'TODAY' : 'IN 2015'} k={popS(f, y15)} cal={false} />
  </Cam>
}
// s21 — "Same ten thousand. Same ten years.": split screen — SAVINGS (left, $10,170, faded) vs INDEX FUND (right, $33,000)
const Split: React.FC<{ f: number; lRun?: number; rRun?: number }> = ({ f, lRun = 0, rRun = 0 }) => <g>
  <rect x={-600} y={-200} width={1140} height={2400} fill="#F3E3E3" />
  <rect x={540} y={-200} width={1200} height={2400} fill="#E1F3E4" />
  <path d="M540 -200 V2200" stroke={INK} strokeWidth={10} />
  <rect x={-600} y={FEET} width={2400} height={500} fill="#D8D2C2" {...ink()} />
  <g transform="translate(270 520)"><rect x={-180} y={-50} width={360} height={100} rx={14} fill={RED} {...ink()} />{T(0, 20, 'SAVINGS', 56, '#FFFFFF')}</g>
  <g transform="translate(810 520)"><rect x={-200} y={-50} width={400} height={100} rx={14} fill={GREEN} {...ink()} />{T(0, 20, 'INDEX FUND', 56, '#FFFFFF')}</g>
  <g transform={`translate(${-lRun * 60} 0)`}><Stacky x={270} y={FEET} s={0.9} n={6} ghost={1.6} f={f} mood="sad" label="$10,170" /></g>
  <g transform={`translate(${rRun * 40} 0)`}><Stacky x={810} y={FEET} s={0.9} n={18} f={f} mood="cool" label="$33,000" /></g>
</g>
const S21: InkShot = ({ f }) => {
  const t0 = at('s21'), y10 = at('s21', 3)
  return <Cam x={540} y={1050} z={keyed(f, [[t0, 0.96], [at('s22'), 0.92]])}>
    <Split f={f} />
    <Pill x={540} y={1720} text="SAME $10,000" k={popS(f, t0 + 2)} cal={false} />
    <Pill x={540} y={1820} text="SAME 10 YEARS" k={popS(f, y10)} />
  </Cam>
}
// s22 — "One fell behind prices. The other ran ahead of them.": a red PRICES line climbs between them; savings drops under
//       it, the index fund rockets over it
const S22: InkShot = ({ f }) => {
  const t0 = at('s22'), fell = at('s22', 1), ran = at('s22', 6)
  const pl = ease3((f - t0) / 30)
  return <Cam x={540} y={1050} z={0.92}>
    <Split f={f} />
    <path d={`M-200 1500 L${lerp(-200, 1300, pl)} ${lerp(1500, 900, pl)}`} stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d={`M-200 1500 L${lerp(-200, 1300, pl)} ${lerp(1500, 900, pl)}`} stroke={RED} strokeWidth={16} strokeLinecap="round" strokeDasharray="40 20" />
    <Tag x={1000} y={820} text="PRICES" k={popS(f, t0 + 20)} r={-20} w={220} size={44} />
    <Stamp x={270} y={1720} text="BEHIND" k={popS(f, fell)} size={60} />
    <Stamp x={810} y={1720} text="AHEAD" k={popS(f, ran)} size={60} col={GREEN} />
    {f >= ran && <g transform={`translate(1000 ${660 - ease3((f - ran) / 20) * 60})`}><path d="M0 -60 L40 0 H18 V50 H-18 V0 H-40Z" fill={GREEN} {...ink(4)} /></g>}
    {f >= fell && <g transform={`translate(470 ${660 + ease3((f - fell) / 20) * 40})`}><path d="M0 60 L40 0 H18 V-50 H-18 V0 H-40Z" fill={RED} {...ink(4)} /></g>}
  </Cam>
}
// s23 a — "Savings are great for emergencies.": a glass IN CASE OF EMERGENCY box with Stacky inside, a flat tyre + broken
//         phone beside it
const S23a: InkShot = ({ f }) => {
  const t0 = at('s23'), em = at('s23', 4)
  return <Cam x={540} y={keyed(f, [[t0, 1120], [em + 10, 1080]])} z={keyed(f, [[t0, 1.0], [em + 10, 1.06]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill="#E8EEF5" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-600 + i * 240} y={0} width={120} height={2400} fill="#DEE6F0" />)}
    <rect x={-600} y={FEET} width={2400} height={500} fill="#C6D4DE" {...ink()} />
    <g transform="translate(540 1180)">
      <rect x={-260} y={-380} width={520} height={720} rx={20} fill={RED} {...ink()} />
      <rect x={-220} y={-300} width={440} height={560} fill="#DDF2FA" opacity={0.9} {...ink(4)} />
      {T(0, -320, 'IN CASE OF EMERGENCY', 36, '#FFFFFF')}
      <Stacky x={0} y={230} s={0.85} n={6} f={f} mood="happy" />
      <path d="M-200 -280 L-120 -200 M140 -270 L200 -210" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
    </g>
    {/* # emergencies: a flat tyre and a cracked phone */}
    <g transform={`translate(110 ${FEET - 90})`}><circle r={90} fill="#2A2A2A" {...ink()} /><circle r={40} fill="#9AA3AE" {...ink(4)} /><path d="M-90 40 Q0 110 90 40" fill="#2A2A2A" /></g>
    <g transform={`translate(970 ${FEET - 110}) rotate(12)`}><rect x={-50} y={-90} width={100} height={180} rx={14} fill="#23262E" {...ink()} /><path d="M-30 -60 L10 -10 L-20 30 L30 70" stroke="#FFFFFF" strokeWidth={4} fill="none" /></g>
    <Stamp x={540} y={700} text="EMERGENCIES" k={popS(f, em)} size={64} col={GREEN} />
  </Cam>
}
// s23 b — "But for money you won't touch for years, investing beats saving.": you plant Stacky; a money tree shoots up
const S23b: InkShot = ({ f }) => {
  const t0 = at('s23', 5), yrs = at('s23', 12), beats = at('s23', 14)
  const grow = ease3((f - yrs + 10) / 40)
  return <Cam x={540} y={keyed(f, [[t0, 1180], [beats, 1020]])} z={keyed(f, [[t0, 1.05], [beats, 0.9]])}>
    <rect x={-600} y={-200} width={2400} height={2400} fill={C.sky} />
    <Cloud x={200} y={500} /><Cloud x={900} y={430} s={0.8} />
    <rect x={-600} y={FEET} width={2400} height={500} fill={C.grass} {...ink()} />
    {/* # the money tree */}
    <g transform={`translate(640 ${FEET})`}>
      <path d={`M-30 0 Q-20 ${-400 * grow} 0 ${-760 * grow} Q20 ${-400 * grow} 30 0Z`} fill={C.woodD} {...ink()} />
      {grow > 0.2 && <ellipse cx={0} cy={-760 * grow} rx={250 * grow} ry={170 * grow} fill={C.grass} {...ink()} />}
      {grow > 0.2 && Array.from({ length: 16 }, (_, i) => { const a = i * 0.39, r = 260 * grow; return <ellipse key={i} cx={Math.cos(a) * r * (0.4 + hash(i) * 0.6)} cy={-760 * grow + Math.sin(a) * r * 0.6} rx={110 * grow} ry={80 * grow} fill={i % 2 ? C.grass : C.grassD} {...ink(4)} /> })}
      {grow > 0.5 && Array.from({ length: 12 }, (_, i) => <Bill key={i} x={Math.cos(i * 0.52) * 200 * grow} y={-760 * grow + Math.sin(i * 0.52) * 130 * grow} s={0.45} r={i * 20} />)}
    </g>
    <Actor look="hero" pose={f < yrs ? POSES.hold : POSES.thumbs} face="grin" x={260} y={FEET + 20} s={0.9} f={f} seed={1}
      held={(h) => f < yrs ? <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.max(h.l[1], h.r[1]) + 30})`}><path d="M-40 0 L-30 -60 H30 L40 0Z" fill={C.woodD} {...ink(4)} /></g> : null} />
    <Pill x={300} y={700} text="YEARS" k={popS(f, yrs)} />
    <Stamp x={540} y={1760} text="INVESTING BEATS SAVING" k={slamS(f, beats)} size={54} col={GREEN} />
  </Cam>
}
// s24 — "So be honest. How much of your money is just sitting there?": your couch at night; you with your phone, Stacky
//       lounging beside you in a sleep mask
const S24: InkShot = ({ f }) => {
  const t0 = at('s24'), how = at('s24', 3), sit = at('s24', 10)
  return <Cam x={keyed(f, [[t0, 540], [sit + 20, 640]])} y={keyed(f, [[t0, 1150], [sit + 20, 1250]])} z={keyed(f, [[t0, 0.95], [sit + 20, 1.2]])}>
    <Home f={f}>
      <Actor look="hero" pose={POSES.holdUp} face="neutral" x={330} y={FEET - 120} s={0.9} f={f} seed={1}
        held={(h) => <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 40})`}><rect x={-34} y={-60} width={68} height={120} rx={12} fill="#23262E" {...ink(4)} /><rect x={-27} y={-50} width={54} height={100} rx={7} fill="#E8FBFF" /></g>} />
      <Stacky x={760} y={FEET - 240} s={0.8} n={6} ghost={1.6} f={f} mood="sleep" r={-8} />
      {[0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <text key={i} x={840 + t * 60} y={1180 - t * 120} fill={INK} opacity={1 - t} style={{ fontFamily: 'Anton', fontSize: 40 + i * 8 }}>z</text> })}
    </Home>
    <Label x={760} y={820} text="JUST SITTING THERE" k={popS(f, sit)} tx={760} ty={1180} col={RED} size={46} />
    <Mark x={330} y={720} k={popS(f, how)} ch="?" />
  </Cam>
}

const SHOTS: [number, InkShot][] = [
  [0, S1a], [at('s1', 4), S1b], [at('s2'), S2], [at('s3'), S3a], [at('s3', 4), S3b], [at('s4'), S4],
  [at('s5'), S5], [at('s6'), S6], [at('s7'), S7], [at('s8'), S8], [at('s9'), S9a], [at('s9', 10), S9b],
  [at('s10'), S10], [at('s11'), S11], [at('s12'), S12], [at('s13'), S13a], [at('s13', 2), S13b],
  [at('s14'), S14], [at('s15'), S15], [at('s16'), S16], [at('s17'), S17], [at('s18'), S18a], [at('s18', 6), S18b],
  [at('s19'), S19], [at('s20'), S20], [at('s21'), S21], [at('s22'), S22], [at('s23'), S23a], [at('s23', 5), S23b], [at('s24'), S24],
]

type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [at('s1', 2), 'impact', 0.4], [at('s1', 4), 'swish', 0.3], [at('s1', 4) + 12, 'thud', 0.35], [at('s1', 6), 'cash', 0.35], [at('s1', 11), 'pop', 0.3],
  [at('s2'), 'pop', 0.3], [at('s2', 2) + 14, 'thud', 0.5], [at('s2', 2) + 16, 'impact', 0.3],
  [at('s3'), 'whoosh', 0.35], ...Array.from({ length: 10 }, (_, i): Sfx => [at('s3') + i * 4, 'flutter', 0.2]), [at('s3', 3), 'chime', 0.35],
  [at('s3', 4), 'swish', 0.3], [at('s3', 7), 'pop', 0.35], [at('s3', 9), 'ding', 0.35],
  [at('s4'), 'riser', 0.3], [at('s4', 3), 'impact', 0.45],
  [at('s5'), 'swish', 0.3], [at('s5', 7), 'pop', 0.3], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s5', 8) + i * 4, 'tick', 0.2]), [at('s5', 11) + 4, 'ding', 0.35],
  [at('s6'), 'swish', 0.3], [at('s6', 2), 'pop', 0.3], ...Array.from({ length: 8 }, (_, i): Sfx => [at('s6', 6) + i * 4, 'tick', 0.22]), [at('s6', 10), 'impact', 0.5],
  [at('s7'), 'whoosh', 0.3], [at('s7', 2), 'pop', 0.3], [at('s7', 6), 'chime', 0.3],
  [at('s8'), 'swish', 0.3], [at('s8', 5) - 10, 'flutter', 0.35], [at('s8', 5) + 2, 'impact', 0.5],
  [at('s9'), 'swish', 0.3], ...[0, 1, 2, 3].map((i): Sfx => [at('s9') + 8 + i * 12, 'pop', 0.3]), [at('s9', 9), 'impact', 0.45],
  [at('s9', 10), 'whoosh', 0.3], [at('s9', 12), 'impact', 0.5],
  [at('s10'), 'swish', 0.3], [at('s10', 2), 'pop', 0.3], ...Array.from({ length: 4 }, (_, i): Sfx => [at('s10') + 30 + i * 40, 'softpop', 0.25]), [at('s10', 8), 'thud', 0.45],
  [at('s11'), 'swish', 0.3], [at('s11', 6), 'riser', 0.25], [at('s11', 8), 'impact', 0.4],
  [at('s12'), 'whoosh', 0.3], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s12') + 6 + i * 15, 'tick', 0.18]), [at('s12', 5), 'impact', 0.45],
  [at('s13'), 'swish', 0.3], [at('s13', 1), 'impact', 0.55], [at('s13', 1) + 4, 'crack', 0.3],
  [at('s13', 2), 'whoosh', 0.3], [at('s13', 10), 'pop', 0.3], [at('s13', 13), 'thud', 0.4],
  [at('s14'), 'swish', 0.3], [at('s14') + 4, 'softpop', 0.3],
  [at('s15'), 'swish', 0.3], ...Array.from({ length: 5 }, (_, i): Sfx => [at('s15') + 6 + i * 5, 'tick', 0.2]), [at('s15', 2), 'impact', 0.4],
  [at('s16', 1), 'pop', 0.35], [at('s16', 4), 'pop', 0.35], [at('s16', 6), 'pop', 0.35],
  [at('s17'), 'swish', 0.3], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s17') + i * 6, 'cash', 0.15]), [at('s17', 5), 'impact', 0.45],
  [at('s18'), 'whoosh', 0.3], [at('s18', 2), 'impact', 0.5], [at('s18', 5), 'pop', 0.3], [at('s18', 11), 'pop', 0.35], [at('s18', 13), 'impact', 0.45], [at('s18', 22), 'chime', 0.35],
  [at('s19'), 'riser', 0.3], [at('s19', 5), 'whoosh', 0.35],
  [at('s20'), 'swish', 0.3], [at('s20', 13), 'riser', 0.3], [at('s20', 19), 'impact', 0.35], [at('s21') - 6, 'cash', 0.35],
  [at('s21'), 'swish', 0.3], [at('s21') + 2, 'pop', 0.3], [at('s21', 3), 'pop', 0.3],
  [at('s22', 1), 'thud', 0.4], [at('s22', 6), 'impact', 0.45],
  [at('s23'), 'swish', 0.3], [at('s23', 4), 'pop', 0.35], [at('s23', 5), 'whoosh', 0.3], [at('s23', 12), 'riser', 0.3], [at('s23', 14), 'impact', 0.5],
  [at('s24'), 'swish', 0.3], [at('s24', 3), 'pop', 0.3], [at('s24', 10), 'pop', 0.35],
]

export const InkInfl = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX.filter(([, , v]) => v > 0), halftone: [at('s5'), at('s14'), at('s18')],
})
void ht; void NoSign; void walkPose; void Confetti
