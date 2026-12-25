// ============================================================
// "Why One Share of Buffett's Company Costs More Than a House" (job 20261209-0200), 9:16, ~46 s.
// Viral short format (owner ref: Zuckerberg reel): ONE stage, a bright gallery hall under hanging lamps;
// the golden Class A share sits in a glass case under Buffett's portrait; every line pops its props in
// place on the word. Famous head = the owner-approved Buffett (art/covers/v2/famous.tsx).
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade } from '../story/kit'
import { Check, XMark, Sparkle } from '../goals25/props'
import { P, beat, S, pop, spring } from '../goals25/kit'
import { Famous } from '../../covers/v2/famous'
import { BB, INK, GOLD, GREEN } from '../invest1208/props'

const FL = 1440, H = 1.4
const RED = '#E5484D', SEPIA = '#B88A4A', BLUE = '#4A7BF0'
const ease = (f: number, a: number, d: number) => clamp01((f - a) / d)
const fin = (f: number, a: number, b: number, pad = 10) => clamp01((f - a) / Math.max(6, b - pad - a))
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US')

// ------------------------------------------------------------ stage: a gallery hall
export const Hall: React.FC<{ sepia?: number }> = ({ sepia = 0 }) => (
  <g>
    <defs><linearGradient id="bf-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F1EA" /><stop offset="1" stopColor="#E6E0D4" /></linearGradient>
      <radialGradient id="bf-spot" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#FFF6D8" stopOpacity={0.7} /><stop offset="1" stopColor="#FFF6D8" stopOpacity={0} /></radialGradient></defs>
    <rect x={0} y={0} width={1080} height={FL} fill="url(#bf-wall)" />
    {/* # wall panels */}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 255} y={420} width={235} height={900} rx={8} fill="none" stroke="#D8D0C0" strokeWidth={6} />)}
    {/* # hanging lamps with soft light cones */}
    {[180, 540, 900].map((x) => <g key={x}>
      <rect x={x - 2} y={0} width={4} height={130} fill="#6A6A6A" />
      <path d={`M${x - 60} 170 L${x - 30} 130 H${x + 30} L${x + 60} 170 Z`} fill="#3A3A3A" stroke={INK} strokeWidth={4} />
      <path d={`M${x - 60} 170 L${x - 260} ${FL} H${x + 260} L${x + 60} 170 Z`} fill="url(#bf-spot)" opacity={0.55} />
    </g>)}
    {/* # polished floor */}
    <rect x={0} y={FL} width={1080} height={1920 - FL} fill="#CFC2AC" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 170 - 40} y={FL} width={6} height={480} fill="#B8AA92" transform={`skewX(${(i - 3) * 8})`} />)}
    <rect x={0} y={FL - 8} width={1080} height={16} fill="#A8987E" stroke={INK} strokeWidth={4} />
    <rect x={0} y={0} width={1080} height={1920} fill={SEPIA} opacity={sepia * 0.35} />
  </g>
)
// # Buffett's portrait in a gold frame
export const Portrait: React.FC<{ x: number; y: number; s?: number; mood?: 'auto' | 'smiling' | 'calm' | 'shocked' | 'smirk' | 'blank' }> = ({ x, y, s = 1, mood = 'auto' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-250} width={380} height={420} rx={10} fill={GOLD} stroke={INK} strokeWidth={8} />
    <rect x={-160} y={-220} width={320} height={360} fill="#BFE0F4" />
    <clipPath id="bf-pc"><rect x={-160} y={-220} width={320} height={360} /></clipPath>
    <g clipPath="url(#bf-pc)"><Famous who="buffett" mood={mood} x={0} y={110} s={0.5} /></g>
    <rect x={-110} y={190} width={220} height={44} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={0} y={222} textAnchor="middle" fill={INK} style={BB(30)}>WARREN BUFFETT</text>
  </g>
)
// # a share certificate (Class A gold or Class B blue)
export const Cert: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string; col?: string; o?: number }> = ({ x, y, s = 1, r = 0, label = '1 SHARE', col = GOLD, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-160} y={-110} width={320} height={220} rx={12} fill="#FFFBEA" stroke={INK} strokeWidth={7} />
    <rect x={-144} y={-94} width={288} height={188} rx={8} fill="none" stroke={col} strokeWidth={8} />
    <text y={-26} textAnchor="middle" fill={INK} style={BB(44)}>BERKSHIRE</text>
    <text y={34} textAnchor="middle" fill={col === GOLD ? '#B07A10' : BLUE} style={BB(48)}>{label}</text>
    <circle cx={110} cy={66} r={26} fill={RED} stroke={INK} strokeWidth={4} />
  </g>
)
const PriceTag: React.FC<{ x: number; y: number; t: string; k: number; col?: string; size?: number; r?: number }> = ({ x, y, t, k, col = '#FFFFFF', size = 70, r = -4 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${0.7 + 0.3 * Math.min(1, k)})`} opacity={Math.min(1, k)}>
    <path d={`M${-(t.length * size * 0.28 + 50)} 0 L${-(t.length * size * 0.28 + 20)} ${-size * 0.75} H${t.length * size * 0.28 + 30} V${size * 0.75} H${-(t.length * size * 0.28 + 20)} Z`} fill={col} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-(t.length * size * 0.28 + 14)} cy={0} r={10} fill="#E6E0D4" stroke={INK} strokeWidth={4} />
    <text x={6} y={size * 0.36} textAnchor="middle" fill={INK} style={BB(size)}>{t}</text>
  </g>
)
export const House: React.FC<{ x: number; y: number; s?: number; col?: string; o?: number }> = ({ x, y, s = 1, col = '#FF8A6A', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-150} width={220} height={150} fill="#FFF3DE" stroke={INK} strokeWidth={7} />
    <path d="M-140 -140 L0 -260 L140 -140 Z" fill={col} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-30} y={-90} width={60} height={90} fill="#8A5A2A" stroke={INK} strokeWidth={5} />
    <rect x={-90} y={-120} width={44} height={40} fill="#BFE3FF" stroke={INK} strokeWidth={5} /><rect x={46} y={-120} width={44} height={40} fill="#BFE3FF" stroke={INK} strokeWidth={5} />
  </g>
)
// # glass case on a pedestal (lock = padlock + chain)
export const Case: React.FC<{ x: number; y: number; lock?: number; children?: React.ReactNode }> = ({ x, y, lock = 0, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={0} width={300} height={FL - y} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <rect x={-170} y={-16} width={340} height={30} rx={6} fill="#EDE6D8" stroke={INK} strokeWidth={6} />
    <g transform="translate(0 -170)">{children}</g>
    <rect x={-190} y={-360} width={380} height={344} rx={10} fill="#DFF3FF" opacity={0.35} stroke={INK} strokeWidth={6} />
    <path d="M-160 -330 L-110 -330 L-180 -60" fill="#FFFFFF" opacity={0.5} />
    {lock > 0 && <g opacity={Math.min(1, lock)}>
      <path d={`M-190 -200 Q0 ${-140 + 20 * lock} 190 -200`} fill="none" stroke="#7A7A7A" strokeWidth={14} strokeDasharray="24 10" />
      <g transform={`translate(0 ${-150 - (1 - Math.min(1, lock)) * 80})`}><path d="M-34 -30 V-60 Q-34 -96 0 -96 Q34 -96 34 -60 V-30" fill="none" stroke="#6A6A6A" strokeWidth={14} />
        <rect x={-52} y={-34} width={104} height={84} rx={14} fill={GOLD} stroke={INK} strokeWidth={6} /><circle cx={0} cy={6} r={10} fill={INK} /></g>
    </g>}
  </g>
)
const Rope: React.FC<{ x0: number; x1: number; y: number; k: number }> = ({ x0, x1, y, k }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k)}>
    {[x0, x1].map((x) => <g key={x}><rect x={x - 10} y={y - 150} width={20} height={150} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={x} cy={y - 156} r={18} fill={GOLD} stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={y} rx={40} ry={12} fill={GOLD} stroke={INK} strokeWidth={5} /></g>)}
    <path d={`M${x0} ${y - 140} Q${(x0 + x1) / 2} ${y - 60} ${x1} ${y - 140}`} fill="none" stroke={RED} strokeWidth={16} />
  </g>
)
const Scissors: React.FC<{ x: number; y: number; open: number; s?: number }> = ({ x, y, open, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * (8 + 22 * open)})`}><path d="M0 0 L150 -10 L150 10 Z" fill="#C8D0DA" stroke={INK} strokeWidth={5} /><circle cx={-40} cy={d * 26} r={26} fill="none" stroke={RED} strokeWidth={12} /></g>)}
  </g>
)
const Cake: React.FC<{ x: number; y: number; cutA: number; cutB: number }> = ({ x, y, cutA, cutB }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={40} rx={260} ry={50} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <path d="M-220 -120 V20 Q0 80 220 20 V-120 Z" fill="#F7C9A0" stroke={INK} strokeWidth={7} />
    <ellipse cx={0} cy={-120} rx={220} ry={56} fill="#FFE7F0" stroke={INK} strokeWidth={7} />
    <text y={-40} textAnchor="middle" fill={INK} style={BB(52)}>BERKSHIRE</text>
    {/* # Class A = the big gold wedge pulled out; Class B = a sliver */}
    <g transform={`translate(${160 * cutA} ${-40 * cutA})`} opacity={cutA > 0 ? 1 : 0}><path d="M0 -120 L200 -150 L220 -120 V20 L0 0 Z" fill={GOLD} stroke={INK} strokeWidth={6} /><text x={120} y={-50} textAnchor="middle" fill={INK} style={BB(44)}>A</text></g>
    <g transform={`translate(${-120 * cutB} ${-40 * cutB})`} opacity={cutB > 0 ? 1 : 0}><path d="M0 -120 L-40 -170 L-30 -10 L0 0 Z" fill={BLUE} stroke={INK} strokeWidth={5} /><text x={-24} y={-110} textAnchor="middle" fill="#FFFFFF" style={BB(30)}>B</text></g>
  </g>
)
const Phone: React.FC<{ x: number; y: number; s?: number; up: boolean }> = ({ x, y, s = 1, up }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-40} y={-70} width={80} height={140} rx={14} fill="#2A2F3A" stroke={INK} strokeWidth={5} /><rect x={-30} y={-56} width={60} height={110} fill={up ? '#2EC27E' : RED} />
    <path d={up ? 'M-20 20 L0 -20 L20 20 Z' : 'M-20 -20 L0 20 L20 -20 Z'} fill="#FFFFFF" /></g>
)

// ============================================================ the reel
const Buf: React.FC<PieceProps> = ({ f, c, to }) => {
  const s1 = c('s1'), costs = c('s1:costs'), house = c('s1:house')
  const s2 = c('s2'), eight = c('s2:eight'), dollars = c('s2:dollars')
  const s3 = c('s3'), two = c('s3:two'), homes = c('s3:homes')
  const s4 = c('s4'), nineteen = c('s4:nineteen'), under = c('s4:under')
  const s5 = c('s5'), split = c('s5:split'), price = c('s5:price'), people = c('s5:people'), afford = c('s5:afford')
  const s6 = c('s6'), refused = c('s6:refused'), sixty = c('s6:sixty')
  const s7 = c('s7'), cheap = c('s7:cheap'), quick = c('s7:quick'), owners = c('s7:owners'), stay = c('s7:stay')
  const s8 = c('s8'), shut = c('s8:shut'), regular = c('s8:regular')
  const s9 = c('s9'), created = c('s9:created'), klass = c('s9:class'), ninety = c('s9:nineteen')
  const s10 = c('s10'), under6 = c('s10:under'), s11 = c('s11'), same = c('s11:same'), smaller = c('s11:smaller')
  const s12 = c('s12'), rather = c('s12:rather'), aclass = c('s12:class'), ahouse = c('s12:house'), s13 = c('s13')
  const part = cut(f, [[s1, 'hook'], [s4, 'past'], [s5, 'split'], [s6, 'refuse'], [s7, 'owners'], [s8, 'shut'], [s9, 'classb'], [s11, 'cake'], [s12, 'ask']])
  const sepia = part === 'past' ? ease(f, s4, 10) : 0

  if (part === 'hook') {
    // # frame 0: Buffett's portrait + the golden share in its case + a house with a price tag; then the price
    // # counts up to $860,000 and two houses land on a see-saw that tips toward the single share
    const n = lerp(0, 860000, fin(f, eight, dollars + 6, 0))
    // # the plank wobbles when the homes land, then settles level: one share ≈ two homes
    const land = ease(f, two, 14), plank = land >= 1 ? 6 * Math.sin((f - two - 14) / 3) * Math.max(0, 1 - (f - two - 14) / 30) : -8 * (1 - land)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall />
      <Portrait x={540} y={460} s={1.0} />
      {f < s3 ? <>
        <g transform="translate(260 1440) scale(1.1) translate(-260 -1440)"><Case x={260} y={1100}><Cert x={0} y={40} s={0.8} /></Case></g>
        <g opacity={pop(f, house, 8)} transform={`translate(800 ${FL}) scale(${spring(f, house) || 1}) translate(-800 ${-FL})`}><House x={800} y={FL} s={1.45} /></g>
        <PriceTag x={800} y={980} t={f >= eight ? money(n) : '$?'} k={pop(f, f >= eight ? eight : costs, 8)} col="#FFF6D8" size={f >= eight ? 54 : 70} />
      </> : <>
        {/* # see-saw: one share on the left, two homes on the right */}
        <g transform={`translate(540 1360) rotate(${plank})`}>
          <rect x={-470} y={-20} width={940} height={36} rx={14} fill="#C98A54" stroke={INK} strokeWidth={7} />
          <g transform="translate(-320 -20)"><Cert x={0} y={-110} s={0.75} /></g>
          <g transform={`translate(0 ${-(1 - ease(f, two, 14)) * 500})`} opacity={pop(f, two, 6)}><House x={200} y={-20} s={0.7} /><House x={380} y={-20} s={0.7} col="#6AB4F4" /></g>
        </g>
        <path d="M480 1440 L540 1370 L600 1440 Z" fill="#8A5A2A" stroke={INK} strokeWidth={6} />
        <PriceTag x={220} y={1020} t="$860,000" k={1} col="#FFF6D8" size={50} />
        <PriceTag x={830} y={1020} t="2 HOMES" k={pop(f, homes, 8)} col="#E2F7EA" size={50} r={4} />
      </>}
      <Grade id="bf-h" tint="#FFD08A" tintO={0.04} vig={0.22} />
    </Shot>
  }
  if (part === 'past') {
    // # sepia flashback: the same case, an old certificate, a tag "UNDER $20" and a 1960s calendar
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall sepia={sepia} />
      <Portrait x={540} y={520} s={0.9} mood="smirk" />
      <Case x={540} y={1100}><Cert x={0} y={40} s={0.8} r={-3} /></Case>
      <PriceTag x={830} y={1000} t="1960s" k={pop(f, nineteen, 8)} col="#F2DDB8" size={60} r={6} />
      <PriceTag x={250} y={1000} t="UNDER $20" k={pop(f, under, 8)} col="#FFF6D8" size={56} />
      <Grade id="bf-p" tint="#C8A060" tintO={0.12} vig={0.35} />
    </Shot>
  }
  if (part === 'split') {
    // # another company's big share card gets cut by scissors into four small cards; people take one each
    const snip = ease(f, split, 16), apart = fin(f, split + 10, people)
    const who = ['rtStudent', 'rtNurse', 'rtBarista']
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall />
      <g transform="translate(540 620)">
        {[0, 1, 2, 3].map((i) => { const dx = (i % 2 ? 1 : -1) * 90 * apart, dy = (i < 2 ? -1 : 1) * 60 * apart
          return <g key={i} transform={`translate(${(i % 2 ? 80 : -80) + dx} ${(i < 2 ? -55 : 55) + dy})`}>
            <rect x={-80} y={-55} width={160} height={110} rx={8} fill="#E8F1FF" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fill={BLUE} style={BB(34)}>SHARE</text></g> })}
        {snip < 1 && <Scissors x={lerp(-260, 200, snip)} y={0} open={Math.abs(Math.sin(snip * Math.PI * 3))} />}
      </g>
      <PriceTag x={540} y={920} t="CHEAPER" k={pop(f, price, 8)} col="#E2F7EA" size={50} />
      {who.map((w, i) => pop(f, people + i * 3, 8) > 0 && <Cast key={w} who={w} pose={act(f, [[people, 'idle', 'neutral'], [afford, 'holdUp', 'smiling']])} at={P(220 + i * 320, FL, 1.15)} f={f} seed={i + 1} />)}
      {[0, 1, 2].map((i) => <g key={i} opacity={pop(f, afford + i * 2, 6)}><rect x={150 + i * 320} y={900} width={140} height={96} rx={8} fill="#E8F1FF" stroke={INK} strokeWidth={5} /></g>)}
      <Grade id="bf-s" tint="#FFD08A" tintO={0.04} vig={0.22} />
    </Shot>
  }
  if (part === 'refuse') {
    // # Buffett refuses: a padlock and chain lock the case; a year counter rolls 1965 → 2025
    const yr = Math.round(lerp(1965, 2025, fin(f, refused + 6, s7, 6)))
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall />
      <Portrait x={540} y={520} s={0.9} mood="smirk" />
      <Case x={540} y={1100} lock={ease(f, refused, 12)}><Cert x={0} y={40} s={0.8} /></Case>
      <XMark x={260} y={1000} s={1.2} k={pop(f, refused, 8)} />
      <g opacity={pop(f, sixty, 8)} transform="translate(860 1000)">
        <rect x={-120} y={-110} width={240} height={220} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-120} y={-110} width={240} height={60} rx={16} fill={RED} />
        <text y={60} textAnchor="middle" fill={INK} style={BB(86)}>{yr}</text></g>
      <Grade id="bf-r" tint="#FFD08A" tintO={0.04} vig={0.22} />
    </Shot>
  }
  if (part === 'owners') {
    // # left: two jittery traders bouncing with phones (crossed out); right: a calm owner relaxing for years (check)
    const bounce = (k: number) => Math.abs(Math.sin((f - quick + k * 7) / 4)) * 30
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall />
      <PriceTag x={270} y={420} t="QUICK TRADES" k={pop(f, quick, 8)} col="#FFD3D3" size={44} />
      {['fdA', 'fdB'].map((w, i) => pop(f, cheap + i * 4, 8) > 0 && <g key={w} transform={`translate(0 ${f >= quick ? -bounce(i) : 0})`}>
        <Cast who={w} pose={act(f, [[cheap, 'phone', 'shocked'], [quick, 'phone', 'shocked']])} at={P(150 + i * 230, FL, 1.1)} f={f} seed={i + 4} />
        {f >= quick && <Phone x={210 + i * 230} y={760} s={0.9} up={Math.floor((f - quick) / 9 + i) % 2 === 0} />}
      </g>)}
      <g opacity={pop(f, cheap, 8)}><Cert x={270} y={600} s={0.5} r={-6} /><PriceTag x={420} y={520} t="$5" k={pop(f, cheap, 8)} col="#FFF6D8" size={44} /></g>
      <XMark x={270} y={600} s={1.1} k={pop(f, owners, 8)} />
      <g opacity={pop(f, owners, 8)}>
        <Cast who="rtRetired" pose={act(f, [[owners, 'relax', 'smiling']])} at={P(820, FL, 1.15)} f={f} seed={7} />
        <PriceTag x={820} y={420} t="OWNERS" k={1} col="#E2F7EA" size={50} />
        <Cert x={820} y={640} s={0.5} />
      </g>
      <Check x={980} y={760} s={1.1} k={pop(f, stay, 8)} />
      <Grade id="bf-o" tint="#FFD08A" tintO={0.04} vig={0.22} />
    </Shot>
  }
  if (part === 'shut') {
    // # a red velvet rope closes in front of the case; regular people outside it, out of luck
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall />
      <Portrait x={540} y={520} s={0.9} />
      <Case x={540} y={1100}><Cert x={0} y={40} s={0.8} /></Case>
      <Rope x0={200} x1={880} y={FL} k={ease(f, shut, 12)} />
      {['rtStudent', 'rtNurse'].map((w, i) => pop(f, regular + i * 4, 8) > 0 && <Cast key={w} who={w} pose={act(f, [[regular, 'emptyPockets', 'worried']])} at={P(i ? 960 : 120, FL, 1.15)} f={f} seed={i + 2} flip={i === 1} />)}
      <PriceTag x={830} y={760} t="$860,000" k={1} col="#FFF6D8" size={48} r={6} />
      <Grade id="bf-sh" tint="#FFD08A" tintO={0.04} vig={0.22} />
    </Shot>
  }
  if (part === 'classb') {
    // # a smaller blue Class B certificate slides out under the gold one (1996); price tag "UNDER $600";
    // # a regular person picks it up happily
    const out = ease(f, klass, 16)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall />
      <Portrait x={540} y={520} s={0.9} mood="smiling" />
      <Case x={300} y={1100}><Cert x={0} y={40} s={0.8} /></Case>
      <PriceTag x={540} y={860} t="1996" k={pop(f, ninety, 8)} col="#F2DDB8" size={56} />
      {f >= created && <g transform={`translate(${lerp(300, 760, out)} ${lerp(940, 1040, out)})`}><Cert x={0} y={0} s={0.75 * (spring(f, created) || 1)} label="CLASS B" col={BLUE} /></g>}
      <PriceTag x={760} y={1210} t="UNDER $600" k={pop(f, under6, 8)} col="#E2F7EA" size={48} />
      {f >= s10 && <Cast who="rtStudent" pose={act(f, [[s10, 'idle', 'neutral'], [under6, 'celebrate', 'smiling']])} at={P(980, FL, 1.1)} f={f} seed={3} flip />}
      <Grade id="bf-b" tint="#FFD08A" tintO={0.04} vig={0.22} />
    </Shot>
  }
  if (part === 'cake') {
    // # one Berkshire cake: Class A is a big slice, Class B a thin sliver of the same cake
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Hall />
      <Portrait x={540} y={520} s={0.9} />
      <g transform="translate(0 0)"><rect x={290} y={1240} width={500} height={FL - 1240} fill="#FFFFFF" stroke={INK} strokeWidth={7} /></g>
      <Cake x={540} y={1150} cutA={ease(f, same, 14)} cutB={ease(f, smaller, 14)} />
      <PriceTag x={880} y={880} t="SAME COMPANY" k={pop(f, same, 8)} col="#FFF6D8" size={40} r={4} />
      <Grade id="bf-c" tint="#FFD08A" tintO={0.04} vig={0.22} />
    </Shot>
  }
  // # the question: one Class A share or a house? You stand between them, thinking; then you wave
  const pose = f >= s13 ? act(f, [[s13, Math.floor((f - s13) / 10) % 2 ? 'waveB' : 'waveA', 'smiling']]) : act(f, [[s12, 'shrug', 'thinking'], [rather, 'scratchHead', 'thinking'], [ahouse, 'point', 'smiling']])
  return <Shot cam={{ x: 540, y: 960, z: 1 }}>
    <Hall />
    <Case x={200} y={1100}><Cert x={0} y={40} s={0.7 * (f >= aclass ? spring(f, aclass) : 1)} /></Case>
    <Sparkle x={200} y={900} k={ease(f, aclass, 20)} r={140} />
    <House x={880} y={FL} s={0.95} o={pop(f, ahouse, 8) || (f >= ahouse ? 1 : 0.35)} />
    <Cast who="hero" pose={pose} at={P(540, FL, H)} f={f} />
    <g opacity={pop(f, rather, 8)} transform="translate(540 520)"><circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={56} textAnchor="middle" fill={INK} style={BB(170)}>?</text></g>
    <Sparkle x={200} y={760} k={ease(f, rather + 6, 22)} r={120} />
    <Grade id="bf-a" tint="#FFD08A" tintO={0.04} vig={0.22} />
  </Shot>
}

export const BUFFETT1209 = [
  makePiece('buf-main', 'Why one Berkshire share costs more than a house: one gallery hall under hanging lamps, Buffett\'s framed portrait, the golden share in a glass case; price counts to $860,000, two homes on a see-saw, sepia 1960s "under $20", scissors split another share for cheaper buyers, padlock and year counter 1965-2025, jittery traders vs a calm owner, a velvet rope keeps regular people out, a blue Class B share under $600, a Berkshire cake with a big A slice and a thin B sliver, then "share or house?"',
    { canvas: 'tall', mood: 'light', Component: Buf,
      beats: [...beat('s1', ['', 'costs', 'house']), ...beat('s2', ['', 'eight', 'dollars']), ...beat('s3', ['', 'two', 'homes']), ...beat('s4', ['', 'nineteen', 'under']),
        ...beat('s5', ['', 'split', 'price', 'people', 'afford']), ...beat('s6', ['', 'refused', 'sixty']), ...beat('s7', ['', 'cheap', 'quick', 'owners', 'stay']),
        ...beat('s8', ['', 'shut', 'regular']), ...beat('s9', ['', 'created', 'class', 'nineteen']), ...beat('s10', ['', 'under']), ...beat('s11', ['', 'same', 'smaller']),
        ...beat('s12', ['', 'rather', 'class', 'house']), ...beat('s13', [''])],
      scenes: [S('s1', 'share vs house', ['gallery hall', 'Buffett portrait', 'glass case', 'gold share', 'house', 'price tag']),
        S('s3', 'two homes', ['gallery hall', 'see-saw', 'gold share', 'two houses', 'tags']),
        S('s4', '1960s', ['sepia gallery', 'Buffett portrait', 'old share', 'UNDER $20 tag', '1960s tag']),
        S('s5', 'split', ['gallery hall', 'big share card', 'scissors', 'four small cards', 'three buyers']),
        S('s6', 'refused', ['gallery hall', 'padlock and chain', 'case', 'year counter', 'X']),
        S('s7', 'traders vs owners', ['gallery hall', 'two jittery traders', 'phones', 'calm owner', 'check']),
        S('s8', 'shut out', ['gallery hall', 'velvet rope', 'case', 'two regular people', 'price tag']),
        S('s9', 'class B', ['gallery hall', 'blue Class B share', '1996 tag', 'UNDER $600 tag', 'happy buyer']),
        S('s11', 'same cake', ['gallery hall', 'Berkshire cake', 'big A slice', 'thin B sliver', 'pedestal']),
        S('s12', 'share or house', ['gallery hall', 'hero thinking', 'share in case', 'house', 'question mark'])], sfx: [] }),
]
