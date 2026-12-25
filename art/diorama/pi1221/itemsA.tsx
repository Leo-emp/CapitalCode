// ============================================================
// "7 Realistic Ways to Earn Passive Income" (2026-12-21) — WAY 1 (dividend stocks, s6–s9) and WAY 2 (savings, s10–s13).
// Shot per phrase, hard cuts, every shot its own dressed set. NO PILE-UPS: coins travel one at a time and land in
// neat rows / trays / jars. Surprise beats: the profit pie lifts a glowing slice; the lazy cash on the sofa snores;
// lightning bounces off the shield over your savings.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam, handOf, type At } from '../story/kit'
import {
  INK, GOLD, GOLD_D, GOLD_L, MINT, MINT_D, MINT_L, TEAL, TEAL_D, TEAL_L, PEACH, PEACH_D, CORAL, CREAM, PLUM, NAVY, SKY, WOOD, WOOD_D, BB,
  pop, spring, fin, push, wob, arc, Shadow, Label, Coin, Cash, Jar, Phone, Calendar, Plant, Picture, Window, Room,
  FloorLamp, Shelf, Rug, Clock, Mug, Sofa,
} from './props'
import { Card } from './cards'
import { beat, S } from './hook'

const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })

// ------------------------------------------------------------ small shared bits
// # a city tower with a simple made-up company logo on top (no real brands)
const Tower: React.FC<{ x: number; base: number; w: number; h: number; c: string; logo: 'leaf' | 'bolt' | 'cup' | 'star'; lit?: number }> = ({ x, base, w, h, c, logo, lit = 0 }) => (
  <g transform={`translate(${x} ${base})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-h} width={w * 0.22} height={h} fill="#FFFFFF" opacity={0.12} />
    {Array.from({ length: Math.floor((h - 160) / 70) }, (_, r) => Array.from({ length: Math.floor((w - 30) / 50) }, (_, k) => (
      <rect key={`${r}-${k}`} x={-w / 2 + 22 + k * 50} y={-h + 130 + r * 70} width={30} height={40} rx={4} fill={(r + k) % 3 ? '#FFE9A8' : '#BFE6F2'} stroke={INK} strokeWidth={2} opacity={0.9} />
    )))}
    <g transform={`translate(0 ${-h + 62})`}>
      <circle r={44} fill={CREAM} stroke={INK} strokeWidth={5} />
      {lit > 0 && <circle r={70} fill={GOLD_L} opacity={0.35 * lit} />}
      {logo === 'leaf' && <path d="M-20 18 Q-24 -24 22 -22 Q20 20 -20 18Z M-20 18 L10 -10" fill={MINT_D} stroke={INK} strokeWidth={4} />}
      {logo === 'bolt' && <path d="M6 -28 L-16 4 L0 4 L-6 28 L18 -6 L2 -6Z" fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {logo === 'cup' && <><path d="M-20 -14 L16 -14 L12 20 L-16 20Z" fill={CORAL} stroke={INK} strokeWidth={4} /><path d="M16 -6 q14 0 14 10 q0 10 -16 10" fill="none" stroke={INK} strokeWidth={4} /></>}
      {logo === 'star' && <path d="M0 -26 L8 -8 L26 -8 L12 4 L18 24 L0 12 L-18 24 L-12 4 L-26 -8 L-8 -8Z" fill={TEAL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
    </g>
    <rect x={-w / 2 - 10} y={-12} width={w + 20} height={16} fill="#8A7A9A" stroke={INK} strokeWidth={4} />
  </g>
)

// # a bank-envelope (opened or shut) with a coin peeking out
const Envelope: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number; text?: string; o?: number }> = ({ x, y, s = 1, rot = 0, open = 0, text, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {open > 0 && <g transform={`translate(0 ${-40 * open})`}><Coin x={20} y={-10} s={0.9} /></g>}
    <rect x={-80} y={-50} width={160} height={100} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
    <path d={`M-80 -50 L0 ${open > 0.5 ? -100 : 10} L80 -50`} fill={open > 0.5 ? '#F4E6D2' : 'none'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {text && <text y={36} textAnchor="middle" fill={MINT_D} style={BB(26)}>{text}</text>}
  </g>
)

// ============================================================ WAY 1 — DIVIDEND STOCKS
// # shot 1b: a company plaza; the HQ's gold PROFITS pie lifts out one glowing slice ("a portion")
const Plaza: React.FC<{ f: number; s8: number; share: number; portion: number; profits: number; next: number }> = ({ f, s8, share, portion, profits, next }) => {
  const ceo = P(830, 1430, 1.15)
  const pose = act(f, [[s8, 'explain', 'smiling'], [share, 'present', 'smiling'], [portion, 'pointUp', 'smug']])
  const lift = fin(f, portion, next)
  const glow = pop(f, profits, 8)
  return <Shot cam={push(f, s8, next, 520, 980, 1.02, 1.08)}>
    <defs><linearGradient id="a1-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC8F0" /><stop offset="1" stopColor="#FFE6C8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1320} fill="url(#a1-sky)" />
    {[[180, 200], [820, 150]].map(([cx, cy], i) => <g key={i} fill="#FFFFFF" opacity={0.9}><ellipse cx={cx} cy={cy} rx={100} ry={30} /><ellipse cx={cx + 40} cy={cy - 20} rx={60} ry={28} /></g>)}
    {/* back skyline silhouettes */}
    {[[0, 900, 120], [110, 820, 100], [900, 860, 110], [990, 780, 100]].map(([bx, by, bw], i) => <rect key={i} x={bx} y={by} width={bw} height={1320 - by} fill="#A8B8D8" />)}
    {/* three company towers; the middle one is the HQ */}
    <Tower x={190} base={1240} w={230} h={760} c="#E89A7A" logo="leaf" />
    <Tower x={890} base={1240} w={230} h={700} c="#8FB8D8" logo="bolt" />
    <Tower x={540} base={1240} w={300} h={980} c={TEAL_L} logo="star" lit={glow} />
    {/* plaza paving, planters, a fountain line */}
    <rect x={0} y={1230} width={1080} height={690} fill="#E8D6C0" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${1260 + i * 80} H1080`} stroke="#000" strokeOpacity={0.06} strokeWidth={4} />)}
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-300 + i * 190} 1920 L${400 + i * 30} 1230`} stroke="#000" strokeOpacity={0.06} strokeWidth={4} />)}
    <Plant x={70} y={1300} s={1.1} pot={TEAL} /><Plant x={1010} y={1300} s={1.1} />
    {/* the PROFITS pie on a brass stand */}
    <g transform="translate(470 1110)">
      <rect x={-12} y={20} width={24} height={300} fill={GOLD_D} stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={320} rx={90} ry={20} fill={GOLD_D} stroke={INK} strokeWidth={5} />
      <circle r={200} fill={GOLD} stroke={INK} strokeWidth={7} />
      {[0, 60, 120, 180, 240].map((a) => <line key={a} x1={0} y1={0} x2={200 * Math.cos(((a - 90) * Math.PI) / 180)} y2={200 * Math.sin(((a - 90) * Math.PI) / 180)} stroke={GOLD_D} strokeWidth={5} />)}
      <circle r={200} fill="none" stroke={INK} strokeWidth={7} />
      {/* the slice that lifts out toward the shareholders (top-right, 300°→360°) */}
      <g transform={`translate(${70 * lift} ${-110 * lift})`}>
        {lift > 0 && <circle cx={50} cy={-90} r={110} fill={GOLD_L} opacity={0.4 * lift} />}
        <path d="M0 0 L0 -200 A200 200 0 0 1 173.2 -100Z" fill={GOLD_L} stroke={INK} strokeWidth={6} />
      </g>
      <text y={90} textAnchor="middle" fill={GOLD_D} style={BB(64)}>PROFITS</text>
    </g>
    <Cast who="investor" pose={pose} at={ceo} f={f} flip />
    <Grade id="a1-g" tint="#FFE0B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 1c: a long boardroom table, the shareholders in a neat row; one coin slides to each in turn
const Board: React.FC<{ f: number; at: number; next: number }> = ({ f, at, next }) => {
  const who = ['guest', 'roomie2', 'buyer', 'guest2']
  const xs = [190, 420, 650, 880]
  return <Shot cam={push(f, at, next, 540, 960, 1.0, 1.04)}>
    <Room id="a1b" wall={['#4A5A8A', '#8A9AC8']} floor={['#5A4A6A', '#3A2E4A']} floorY={1200} stripes={false}>
      <Window id="a1b-w" x={540} y={470} w={620} h={420} kind="day" curtain={PLUM} />
      <Picture x={130} y={520} w={150} h={190} art="abstract" /><Picture x={950} y={520} w={150} h={190} art="sun" />
    </Room>
    {/* shareholders seated behind the table (table hides their legs) */}
    {who.map((w, i) => <Cast key={w} who={w} pose={act(f, [[at, 'sit', 'neutral'], [at + 4 + i * 5, 'receive', 'smiling']])} at={P(xs[i], 1420, 1.0)} f={f} shadow={false} />)}
    {/* polished table top in perspective */}
    <path d="M40 1220 L1040 1220 L1080 1440 L0 1440Z" fill={WOOD} stroke={INK} strokeWidth={6} />
    <path d="M60 1236 L1020 1236" stroke="#FFFFFF" strokeWidth={6} opacity={0.3} />
    <rect x={0} y={1440} width={1080} height={50} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    {/* name plates + one coin sliding to each, landing on a little dish */}
    {xs.map((x, i) => { const t = clamp01((f - (at + 2 + i * 5)) / 8); return <g key={i}>
      <ellipse cx={x} cy={1330} rx={60} ry={16} fill={CREAM} stroke={INK} strokeWidth={4} />
      {t > 0 && <Coin x={lerp(540, x, easeInOut(t))} y={lerp(1270, 1318, t)} s={0.8} spin={t * 5} />}
      <rect x={x - 50} y={1380} width={100} height={36} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} />
    </g> })}
    <Grade id="a1b-g" tint="#B0C8FF" tintO={0.04} vig={0.34} />
  </Shot>
}

// # shot 1d: you hold up your framed SHARE certificate; an OWNER stamp thumps on it
const Own: React.FC<{ f: number; s9: number; own: number; shares: number; next: number }> = ({ f, s9, own, shares, next }) => {
  const hero = P(300, 1440, 1.25)
  const pose = act(f, [[s9, 'present', 'smiling'], [own, 'thumbsUp', 'smug']])
  const stamp = pop(f, shares, 6)
  return <Shot cam={push(f, s9, next, 560, 980, 1.06, 1.12)}>
    <Room id="a1c" wall={['#F6C9A8', '#FFE8D4']} floor={['#C4875A', '#A86C44']} floorY={1270} wains="#E8A888">
      <Window id="a1c-w" x={880} y={470} w={260} h={340} kind="day" curtain={TEAL} />
      <Shelf x={200} y={560} w={280} />
      <Clock x={560} y={200} s={0.7} h={10} m={40} />
    </Room>
    <FloorLamp x={1000} y={1280} s={1.0} />
    <Rug x={560} y={1450} rx={420} c={CORAL} c2={GOLD} />
    {/* the certificate on an easel next to you */}
    <g transform={`translate(650 ${1100 - 10 * spring(f, s9, 12)})`}>
      <path d="M-140 280 L-40 -40 M140 280 L40 -40 M0 300 L0 -40" stroke={WOOD_D} strokeWidth={14} strokeLinecap="round" />
      <rect x={-240} y={-330} width={480} height={340} rx={10} fill={GOLD_D} stroke={INK} strokeWidth={7} />
      <rect x={-222} y={-312} width={444} height={304} fill={CREAM} />
      <rect x={-204} y={-294} width={408} height={268} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="14 8" />
      <text y={-228} textAnchor="middle" fill={NAVY} style={BB(54)}>SHARE CERTIFICATE</text>
      <g transform="translate(-120 -120)"><circle r={50} fill={TEAL_L} stroke={INK} strokeWidth={4} /><path d="M0 -30 L9 -10 L30 -10 L14 4 L20 26 L0 12 L-20 26 L-14 4 L-30 -10 L-9 -10Z" fill={TEAL} stroke={INK} strokeWidth={3} /></g>
      {[-150, -110, -70].map((ly) => <rect key={ly} x={-40} y={ly} width={200} height={14} rx={7} fill="#D8CCB8" />)}
      {/* OWNER stamp */}
      {stamp > 0 && <g transform={`translate(90 -70) rotate(-14) scale(${lerp(1.8, 1, stamp)})`} opacity={stamp}>
        <rect x={-100} y={-38} width={200} height={76} rx={10} fill="none" stroke={CORAL} strokeWidth={9} />
        <text y={22} textAnchor="middle" fill={CORAL} style={BB(64)}>OWNER</text>
      </g>}
    </g>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Plant x={90} y={1290} s={1.2} />
    <Grade id="a1c-g" tint="#FFD8A0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 1e: your front porch; every few beats the calendar jumps a quarter and a DIVIDEND envelope arrives
const Mail: React.FC<{ f: number; at: number; regular: number; payments: number; next: number }> = ({ f, at, regular, payments, next }) => {
  const hero = P(330, 1440, 1.25)
  const pays = [at + 2, at + 14, regular + 4, payments + 4].map((a) => Math.min(a, next - 12))
  const months = ['MAR', 'JUN', 'SEP', 'DEC']
  const k = pays.filter((a) => f >= a).length
  const pose = act(f, [[at, 'idle', 'smiling'], ...pays.map((a, i) => [a + 6, i % 2 ? 'receive' : 'celebrate', 'smiling'] as [number, string, 'smiling'])])
  return <Shot cam={push(f, at, next, 560, 1000, 1.08, 1.14)}>
    {/* house front: siding, door, porch light, window boxes */}
    <rect x={0} y={0} width={1080} height={1300} fill="#9ED8F0" />
    <rect x={0} y={180} width={1080} height={1120} fill={PEACH} />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M0 ${200 + i * 50} H1080`} stroke={PEACH_D} strokeWidth={4} opacity={0.5} />)}
    <path d="M-40 200 L540 40 L1120 200Z" fill={CORAL} stroke={INK} strokeWidth={6} />
    <Window id="a1d-w" x={850} y={620} w={240} h={280} kind="day" city={false} curtain={MINT_D} />
    <g transform="translate(850 800)"><rect x={-150} y={0} width={300} height={60} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} />{[-110, -50, 10, 70, 120].map((fx, i) => <circle key={fx} cx={fx} cy={-6} r={20} fill={[CORAL, GOLD, '#E27FB0', CORAL, GOLD][i]} stroke={INK} strokeWidth={3} />)}</g>
    <rect x={480} y={600} width={220} height={700} rx={8} fill={TEAL} stroke={INK} strokeWidth={6} />
    <rect x={510} y={640} width={160} height={250} rx={6} fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={5} />
    <circle cx={670} cy={960} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
    <g transform="translate(760 620)"><rect x={-20} y={0} width={40} height={60} rx={8} fill={GOLD_L} stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={30} rx={70} ry={60} fill={GOLD_L} opacity={0.25} /></g>
    {/* calendar by the door shows the quarter */}
    <Calendar x={200} y={560} s={1.0} page={months[Math.max(0, k - 1)]} head="PAYDAY" headC={MINT_D} prev={k > 1 ? months[k - 2] : undefined} flip={k > 1 ? pop(f, pays[k - 1], 8) : 1} />
    {/* porch floor + steps */}
    <rect x={0} y={1290} width={1080} height={630} fill="#B88A6A" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${1320 + i * 90} H1080`} stroke={WOOD_D} strokeWidth={4} opacity={0.5} />)}
    <rect x={0} y={1280} width={1080} height={22} fill={CREAM} stroke={INK} strokeWidth={4} />
    {/* mailbox on a post; envelopes fly into your hand and then file neatly into the tray */}
    <g transform="translate(830 1440)"><Shadow x={0} y={4} rx={70} /><rect x={-10} y={-260} width={20} height={260} fill={WOOD_D} stroke={INK} strokeWidth={4} />
      <path d="M-90 -260 L90 -260 L90 -350 Q90 -390 0 -390 Q-90 -390 -90 -350Z" fill={NAVY} stroke={INK} strokeWidth={6} />
      <rect x={70} y={-380} width={14} height={60} fill={CORAL} stroke={INK} strokeWidth={3} transform={`rotate(${k > 0 ? -70 * pop(f, pays[0], 8) : 0} 77 -320)`} /></g>
    {/* the neat tray of opened envelopes on a side table */}
    <g transform="translate(560 1420)"><rect x={-120} y={-90} width={240} height={14} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-10} y={-76} width={20} height={76} fill={WOOD_D} />
      <rect x={-100} y={-140} width={200} height={54} rx={6} fill={TEAL_D} stroke={INK} strokeWidth={4} />
      {Array.from({ length: k }, (_, i) => <rect key={i} x={-84} y={-146 - i * 10} width={168} height={14} rx={3} fill={CREAM} stroke={INK} strokeWidth={3} opacity={pop(f, pays[i] + 9, 4)} />)}</g>
    {pays.map((a, i) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Envelope key={i} {...arc({ x: 830, y: 1100 }, { x: 560, y: 1290 }, t, 140)} s={0.7} rot={t * 20} text="DIVIDEND" /> : null })}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="a1d-g" tint="#FFE0A8" tintO={0.05} vig={0.3} />
  </Shot>
}

// # what's behind door 1: a tiny stock skyline with a rising line
const In1: React.FC = () => <g>
  <rect x={-110} y={-400} width={220} height={400} fill="#BFE6F6" />
  {[[-100, 140], [-50, 220], [10, 180], [60, 260]].map(([bx, h], i) => <rect key={i} x={bx} y={-h} width={46} height={h} fill={[TEAL, CORAL, GOLD_D, MINT_D][i]} stroke={INK} strokeWidth={3} />)}
  <path d="M-100 -200 L-40 -250 L10 -230 L80 -330" stroke={MINT_D} strokeWidth={10} fill="none" strokeLinecap="round" />
  <Coin x={60} y={-350} s={1.1} />
</g>

const PiI1: React.FC<PieceProps> = ({ f, c }) => {
  const s6 = c('s6'), s7 = c('s7'), s8 = c('s8'), share = c('s8:share'), portion = c('s8:portion'), profits = c('s8:profits'), holders = c('s8:shareholders')
  const s9 = c('s9'), own = c('s9:own'), shares = c('s9:shares'), you2 = c('s9:you#2'), regular = c('s9:regular'), payments = c('s9:payments'), end = c('s10')
  const shot = cut(f, [[s6, 'card'], [s8, 'plaza'], [holders, 'board'], [s9, 'own'], [you2, 'mail']] as [number, string][])
  if (shot === 'card') return <Card f={f} n={1} num={s6} title={s7} next={s8} name="DIVIDEND STOCKS" c={CORAL} tint="#F6A98A" side="L" inside={<In1 />} id="c1" />
  if (shot === 'plaza') return <Plaza f={f} s8={s8} share={share} portion={portion} profits={profits} next={holders} />
  if (shot === 'board') return <Board f={f} at={holders} next={s9} />
  if (shot === 'own') return <Own f={f} s9={s9} own={own} shares={shares} next={you2} />
  return <Mail f={f} at={you2} regular={regular} payments={payments} next={end} />
}

// ============================================================ WAY 2 — HIGH-INTEREST SAVINGS
// # shot 2b: your cash lounges on the sofa watching TV, doing nothing; it starts to snore
const Lazy: React.FC<{ f: number; s12: number; sit: number; nothing: number; next: number }> = ({ f, s12, sit, nothing, next }) => {
  const zz = [nothing, nothing + 8, nothing + 16]
  return <Shot cam={push(f, s12, next, 540, 1060, 1.06, 1.14)}>
    <Room id="a2" wall={['#5A6AA8', '#9AA8D8']} floor={['#8A6A5A', '#6A4E42']} floorY={1240} wains="#4A5890">
      <Window id="a2-w" x={820} y={470} w={300} h={340} kind="night" curtain={GOLD_D} />
      <Picture x={260} y={420} w={200} h={150} art="boat" />
      <Clock x={540} y={240} s={0.7} h={2} m={10} />
    </Room>
    <FloorLamp x={90} y={1250} s={1.1} on={1} />
    <Rug x={540} y={1470} rx={440} c={GOLD_D} c2={CORAL} />
    <Sofa x={540} y={1240} w={620} c={CORAL} c2="#C84A40" />
    {/* the cash bundle lying on the sofa with a face, a remote and popcorn beside it */}
    <g transform={`translate(520 ${1218 + wob(f, sit, 3, 20)}) rotate(-6)`}>
      <Cash x={0} y={-10} s={2.1} n={4} face={1} />
      {/* closed sleepy eyes after "nothing" */}
      
    </g>
    <g transform="translate(760 1200)"><path d="M-40 -60 L40 -60 L30 0 L-30 0Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />{[-20, 0, 20, -10, 10].map((px, i) => <circle key={i} cx={px} cy={-66 - (i > 2 ? 14 : 0)} r={13} fill="#FFF6D8" stroke={INK} strokeWidth={2} />)}{[-24, 0, 24].map((sx) => <rect key={sx} x={sx - 6} y={-58} width={12} height={56} fill={CORAL} opacity={0.7} />)}</g>
    <rect x={290} y={1196} width={70} height={26} rx={8} fill="#3A3A48" stroke={INK} strokeWidth={3} transform="rotate(-10 325 1209)" />
    {/* the TV in the foreground corner glowing back at it */}
    <g transform="translate(940 1660)"><rect x={-190} y={-240} width={380} height={240} rx={14} fill="#22283A" stroke={INK} strokeWidth={6} /><rect x={-170} y={-222} width={340} height={200} fill="#8FD8F2" opacity={0.7} /><rect x={-30} y={0} width={60} height={60} fill="#22283A" /></g>
    <ellipse cx={540} cy={1100} rx={260} ry={160} fill="#8FD8F2" opacity={0.12} />
    {/* Zzz drifting up after "doing nothing" */}
    {zz.map((a, i) => { const t = clamp01((f - a) / 24); const k = 1.6 - i * 0.25; return t > 0 && t < 1 ? <path key={i} d="M-20 -20 H20 L-20 20 H20" transform={`translate(${660 + i * 50 + t * 70} ${1060 - t * 260}) scale(${k})`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinejoin="round" opacity={1 - t * 0.7} /> : null })}
    <Grade id="a2-g" tint="#7A8AFF" tintO={0.05} vig={0.4} />
  </Shot>
}

// # shot 2c: a bright bank hall; you drop the cash into a SAVINGS vault-box and interest coins pop out one by one
const Deposit: React.FC<{ f: number; put: number; account: number; interest: number; next: number }> = ({ f, put, account, interest, next }) => {
  const hero = P(260, 1440, 1.25)
  const pose = act(f, [[put, 'offer', 'smiling'], [account + 4, 'present', 'smiling'], [interest, 'celebrate', 'smiling']])
  const fly = clamp01((f - put - 4) / 12)
  const pops = Array.from({ length: 5 }, (_, k) => interest + k * 5).filter((a) => a < next - 10)
  const landed = pops.filter((a) => f >= a + 9).length
  return <Shot cam={push(f, put, next, 560, 1000, 1.06, 1.12)}>
    <Room id="a2b" wall={['#E6EEF6', '#FFFFFF']} floor={['#D8C8B0', '#BFAE96']} floorY={1290} stripes={false}>
      {/* marble columns, BANK frieze, teller windows */}
      <rect x={0} y={230} width={1080} height={90} fill={TEAL} stroke={INK} strokeWidth={5} />
      <text x={540} y={300} textAnchor="middle" fill={CREAM} style={BB(76)}>SAVINGS BANK</text>
      {[90, 990].map((cx) => <g key={cx}><rect x={cx - 50} y={190} width={100} height={1100} fill="#F4F0E8" stroke={INK} strokeWidth={5} />{[-25, 0, 25].map((dx) => <line key={dx} x1={cx + dx} y1={200} x2={cx + dx} y2={1280} stroke="#D8D0C4" strokeWidth={5} />)}</g>)}
      {[330, 750].map((wx) => <g key={wx}><rect x={wx - 130} y={460} width={260} height={330} rx={12} fill="#BFE6F2" stroke={INK} strokeWidth={6} /><path d={`M${wx - 130} 540 H${wx + 130}`} stroke={INK} strokeWidth={4} /><rect x={wx - 150} y={790} width={300} height={30} fill={WOOD} stroke={INK} strokeWidth={5} /></g>)}
      <Clock x={540} y={400} s={0.6} h={11} m={0} />
    </Room>
    {/* the SAVINGS box with an interest dial */}
    <g transform="translate(660 1300)">
      <Shadow x={0} y={4} rx={200} />
      <rect x={-180} y={-380} width={360} height={380} rx={26} fill={TEAL} stroke={INK} strokeWidth={7} />
      <rect x={-160} y={-360} width={50} height={340} rx={14} fill="#FFFFFF" opacity={0.14} />
      <rect x={-80} y={-350} width={160} height={22} rx={11} fill={INK} />
      <circle cx={0} cy={-190} r={80} fill={CREAM} stroke={INK} strokeWidth={6} />
      <text y={-170} textAnchor="middle" fill={MINT_D} style={BB(72)}>%</text>
      <rect x={-3} y={-262} width={6} height={30} fill={CORAL} transform={`rotate(${-60 + 120 * fin(f, interest, next)} 0 -190)`} />
      <text y={-50} textAnchor="middle" fill={CREAM} style={BB(46)}>SAVINGS</text>
    </g>
    {/* cash arcs from your hand into the slot */}
    {fly > 0 && fly < 1 && <Cash {...arc({ x: 380, y: 1060 }, { x: 660, y: 920 }, fly, 160)} s={0.8} n={3} rot={fly * 30} />}
    {/* interest coins hop out and line up neatly on the counter-tray, one row */}
    <rect x={480} y={1360} width={420} height={22} rx={8} fill={GOLD_D} stroke={INK} strokeWidth={4} />
    {pops.map((a, i) => { const t = clamp01((f - a) / 9); const to = { x: 520 + i * 80, y: 1330 }; return t > 0 ? <Coin key={i} {...(t < 1 ? arc({ x: 660, y: 930 }, to, t, 120) : to)} s={0.85} spin={t * 6} /> : null })}
    <Label x={700} y={830} text="+ INTEREST" bg={MINT} s={0.8 * clamp01(spring(f, interest, 10))} o={pop(f, interest, 6) * (landed > 0 ? 1 : 1)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="a2b-g" tint="#FFF0D0" tintO={0.04} vig={0.26} />
  </Shot>
}

// # shot 2d: your phone at a café table; the balance ticks up with each month's interest line
const Balance: React.FC<{ f: number; s13: number; earn: number; savings: number; next: number }> = ({ f, s13, earn, savings, next }) => {
  const rows = [earn, earn + 10, savings, savings + 10].map((a) => Math.min(a, next - 10))
  const n = rows.filter((a) => f >= a).length
  const bal = Math.round(lerp(10000, 10164, fin(f, earn, next)))
  return <Shot cam={push(f, s13, next, 540, 960, 1.0, 1.06)}>
    {/* café: window wall with awning outside, hanging lamps, plants, chalk menu */}
    <rect x={0} y={0} width={1080} height={1100} fill="#F2D6B8" />
    <Window id="a2c-w" x={300} y={420} w={420} h={480} kind="day" curtain={CORAL} />
    <g transform="translate(820 400)"><rect x={-150} y={-200} width={300} height={400} rx={10} fill="#2E3A3A" stroke={WOOD_D} strokeWidth={14} />{[-120, -60, 0, 60, 120].map((ly, i) => <rect key={ly} x={-110} y={ly - 6} width={i % 2 ? 160 : 210} height={12} rx={6} fill="#E8F0E8" opacity={0.7} />)}<Mug x={80} y={150} s={0.5} c={GOLD} /></g>
    {[200, 540, 880].map((lx) => <g key={lx}><line x1={lx} y1={0} x2={lx} y2={90} stroke={INK} strokeWidth={4} /><path d={`M${lx - 50} 130 L${lx + 50} 130 L${lx + 30} 90 L${lx - 30} 90Z`} fill={TEAL} stroke={INK} strokeWidth={4} /><ellipse cx={lx} cy={150} rx={70} ry={22} fill={GOLD_L} opacity={0.5} /></g>)}
    <Plant x={960} y={1060} s={1.3} pot={TEAL} />
    {/* marble table top */}
    <rect x={0} y={1040} width={1080} height={880} fill="#EFE8E0" />
    {[[200, 1200, 300], [700, 1500, 260]].map(([vx, vy, l], i) => <path key={i} d={`M${vx} ${vy} q${l / 2} -40 ${l} 10`} stroke="#C8BEB4" strokeWidth={4} fill="none" />)}
    <rect x={0} y={1030} width={1080} height={20} fill="#D8CFC4" stroke={INK} strokeWidth={4} />
    <Mug x={170} y={1300} s={1.3} c={CREAM} /><Steam f={f} at={s13} x={170} y={1200} s={0.9} />
    <g transform="translate(900 1330)"><ellipse rx={110} ry={30} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-60 -10 Q-50 -60 0 -60 Q50 -60 60 -10Z" fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M-40 -30 Q0 -50 40 -30" stroke={GOLD_D} strokeWidth={5} fill="none" /></g>
    {/* the phone held big in the middle */}
    <Phone x={540} y={1080} s={2.6} rot={-3} glow={1}>
      <rect x={-62} y={-116} width={124} height={40} fill={MINT_D} />
      <text y={-88} textAnchor="middle" fill="#FFF" style={BB(22)}>SAVINGS</text>
      <text y={-40} textAnchor="middle" fill={INK} style={BB(36)}>${bal.toLocaleString('en-US')}</text>
      {/* interest as a little rising bar chart, one taller bar per month */}
      <line x1={-50} y1={100} x2={54} y2={100} stroke="#C8D0DC" strokeWidth={3} />
      {rows.map((a, i) => { const h = 30 + i * 18; return <rect key={i} x={-46 + i * 26} y={100 - h * pop(f, a, 8)} width={18} height={h * pop(f, a, 8)} rx={3} fill={MINT_D} /> })}
      {rows.map((a, i) => <Coin key={`c${i}`} x={-37 + i * 26} y={100 - (30 + i * 18) - 14} s={0.3} o={pop(f, a + 4, 6)} />)}
      {n > 0 && <circle cx={52} cy={-98} r={7} fill={CORAL} />}
    </Phone>
    <Grade id="a2c-g" tint="#FFE0B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 2e: a stormy night; your savings vault sits under a glowing shield; lightning bounces off, PROTECTED
const ShieldShot: React.FC<{ f: number; at: number; risk: number; protectedAt: number; next: number }> = ({ f, at, risk, protectedAt, next }) => {
  const strikes = [risk, risk + 10, protectedAt - 4]
  const shield = pop(f, at + 2, 10)
  const badge = pop(f, protectedAt, 8)
  return <Shot cam={push(f, at, next, 540, 980, 1.0, 1.06)}>
    <defs><linearGradient id="a2d-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2040" /><stop offset="1" stopColor="#4A4A78" /></linearGradient>
      <radialGradient id="a2d-sh" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stopColor={TEAL_L} stopOpacity={0.05} /><stop offset="0.85" stopColor={TEAL_L} stopOpacity={0.28} /><stop offset="1" stopColor="#FFFFFF" stopOpacity={0.6} /></radialGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#a2d-sky)" />
    {/* dark clouds */}
    {[[160, 200], [540, 150], [900, 230], [340, 330], [760, 340]].map(([cx, cy], i) => <g key={i} fill="#2E3458"><ellipse cx={cx} cy={cy} rx={190} ry={70} /><ellipse cx={cx + 70} cy={cy - 40} rx={110} ry={60} /></g>)}
    {/* rain streaks (cue-relative offset) */}
    {Array.from({ length: 40 }, (_, i) => { const y = ((i * 197 + (f - at) * 38) % 1500) + 300; const x = (i * 131) % 1080; return <line key={i} x1={x} y1={y} x2={x - 16} y2={y + 60} stroke="#9AB0E0" strokeWidth={4} opacity={0.5} /> })}
    {/* ground + city edge */}
    {[[0, 1060, 160], [150, 980, 120], [880, 1000, 200]].map(([bx, by, bw], i) => <rect key={i} x={bx} y={by} width={bw} height={400} fill="#2A2E50" />)}
    <rect x={0} y={1320} width={1080} height={600} fill="#3A3A5A" />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={150 + i * 170} cy={1500 + (i % 2) * 60} rx={70} ry={10} fill="#6A7AB0" opacity={0.4} />)}
    {/* the vault building: columns, round steel door */}
    <g transform="translate(540 1330)">
      <path d="M-300 -460 L0 -580 L300 -460Z" fill="#C8CCD8" stroke={INK} strokeWidth={6} />
      <rect x={-300} y={-460} width={600} height={460} fill="#DADDE6" stroke={INK} strokeWidth={6} />
      {[-240, 240].map((cx) => <rect key={cx} x={cx - 30} y={-440} width={60} height={440} fill="#F0F2F6" stroke={INK} strokeWidth={4} />)}
      <circle cx={0} cy={-220} r={150} fill="#9AA2B4" stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-220} r={110} fill="#B8BECC" stroke={INK} strokeWidth={5} />
      {[0, 60, 120].map((a) => <rect key={a} x={-8} y={-310} width={16} height={180} rx={8} fill={GOLD_D} stroke={INK} strokeWidth={3} transform={`rotate(${a} 0 -220)`} />)}
      <circle cx={0} cy={-220} r={26} fill={GOLD} stroke={INK} strokeWidth={4} />
      <rect x={-340} y={-20} width={680} height={24} fill="#B8BECC" stroke={INK} strokeWidth={5} />
    </g>
    {/* the dome shield */}
    <g opacity={shield}>
      <path d="M90 1340 Q90 520 540 520 Q990 520 990 1340Z" fill="url(#a2d-sh)" stroke={TEAL_L} strokeWidth={8} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${170 + i * 148} 1340 Q${300 + i * 96} ${640 + Math.abs(2.5 - i) * 40} 540 540`} stroke="#FFFFFF" strokeWidth={2} opacity={0.25} fill="none" />)}
    </g>
    {/* lightning bolts hit the dome and spark off */}
    {strikes.map((a, i) => { const t = clamp01((f - a) / 8); const x = [380, 720, 520][i]; return t > 0 && t < 1 ? <g key={i} opacity={1 - t}>
      <path d={`M${x + 40} 380 L${x - 10} 470 L${x + 20} 470 L${x - 20} ${540 + 30 * (i % 2)}`} stroke="#FFF6B0" strokeWidth={14} fill="none" strokeLinejoin="round" />
      {[0, 60, 120, 180].map((r) => <rect key={r} x={-3} y={-30 - t * 40} width={6} height={22} fill="#FFF6B0" transform={`translate(${x - 20} ${560 + 30 * (i % 2)}) rotate(${r - 90})`} />)}
      <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={0.15 * (1 - t)} />
    </g> : null })}
    {/* PROTECTED badge on the dome */}
    <g transform={`translate(540 700) scale(${clamp01(spring(f, protectedAt, 10))})`} opacity={badge}>
      <path d="M0 -110 L90 -76 L90 10 Q90 80 0 120 Q-90 80 -90 10 L-90 -76Z" fill={MINT} stroke={INK} strokeWidth={7} />
      <path d="M-40 0 L-10 34 L46 -36" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <Label x={540} y={880} text="INSURED" bg={MINT} o={badge} s={0.85 * clamp01(spring(f, protectedAt + 3, 10))} />
    <Grade id="a2d-g" tint="#6A7AFF" tintO={0.05} vig={0.45} />
  </Shot>
}

// # what's behind door 2: a piggy-bank vault with a % sign
const In2: React.FC = () => <g>
  <rect x={-110} y={-400} width={220} height={400} fill={MINT_L} />
  <circle cx={0} cy={-200} r={80} fill="#9AA2B4" stroke={INK} strokeWidth={6} />
  <circle cx={0} cy={-200} r={56} fill="#B8BECC" stroke={INK} strokeWidth={4} />
  <text x={0} y={-176} textAnchor="middle" fill={MINT_D} style={BB(70)}>%</text>
  {[-70, 0, 70].map((cx) => <Coin key={cx} x={cx} y={-50} s={0.8} />)}
</g>

const PiI2: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), s11 = c('s11'), s12 = c('s12'), sit = c('s12:sit'), nothing = c('s12:nothing'), put = c('s12:put'), account = c('s12:account'), interest = c('s12:interest')
  const s13 = c('s13'), earn = c('s13:earn'), savings = c('s13:savings'), withC = c('s13:with'), risk = c('s13:risk'), prot = c('s13:protected'), end = c('s14')
  const shot = cut(f, [[s10, 'card'], [s12, 'lazy'], [put, 'deposit'], [s13, 'balance'], [withC, 'shield']] as [number, string][])
  if (shot === 'card') return <Card f={f} n={2} num={s10} title={s11} next={s12} name="HIGH-INTEREST SAVINGS" c={TEAL} tint="#8FC8C0" side="R" inside={<In2 />} id="c2" nameBg={MINT} />
  if (shot === 'lazy') return <Lazy f={f} s12={s12} sit={sit} nothing={nothing} next={put} />
  if (shot === 'deposit') return <Deposit f={f} put={put} account={account} interest={interest} next={s13} />
  if (shot === 'balance') return <Balance f={f} s13={s13} earn={earn} savings={savings} next={withC} />
  return <ShieldShot f={f} at={withC} risk={risk} protectedAt={prot} next={end} />
}

export const PI_ITEMS_A = [
  makePiece('pi-i1', 'Way 1 dividend stocks: you open door 1 of the atrium; a company plaza where the HQ gold PROFITS pie lifts out one glowing slice; a boardroom where one coin slides to each shareholder in a neat row; you beside your SHARE CERTIFICATE as an OWNER stamp thumps on it; your porch where the calendar jumps a quarter and a DIVIDEND envelope arrives each time and files into a tray',
    { canvas: 'tall', mood: 'light', Component: PiI1,
      beats: [...beat('s6', ['']), ...beat('s7', ['']), ...beat('s8', ['', 'share', 'portion', 'profits', 'shareholders']), ...beat('s9', ['', 'own', 'shares', 'you#2', 'regular', 'payments'])],
      scenes: [
        S('s6', 'door one', ['numbered door', 'atrium wall', 'sconces', 'runner', 'stock skyline inside']),
        S('s8', 'company plaza', ['three company towers', 'profits pie', 'plaza paving', 'planters', 'clouds']),
        S('s8:shareholders', 'boardroom', ['boardroom table', 'shareholders', 'coins', 'name plates', 'window']),
        S('s9', 'share certificate', ['share certificate', 'easel', 'owner stamp', 'bookshelf', 'rug']),
        S('s9:you#2', 'porch mailbox', ['mailbox', 'front door', 'dividend envelopes', 'calendar', 'flower box']),
      ], sfx: [] }),
  makePiece('pi-i2', 'Way 2 high-interest savings: door 2 opens on a vault; your cash lounges on the sofa watching TV and starts to snore; in a bright bank you drop it into a SAVINGS box and interest coins hop out into a neat row; at a café your phone balance ticks up with each month of interest; on a stormy night lightning bounces off a shield over your vault, INSURED',
    { canvas: 'tall', mood: 'light', Component: PiI2,
      beats: [...beat('s10', ['']), ...beat('s11', ['']), ...beat('s12', ['', 'sit', 'nothing', 'put', 'account', 'interest']), ...beat('s13', ['', 'earn', 'savings', 'with', 'risk', 'protected'])],
      scenes: [
        S('s10', 'door two', ['numbered door', 'atrium wall', 'neighbour doors', 'vault inside']),
        S('s12', 'lazy cash sofa', ['sofa', 'cash with face', 'tv', 'popcorn', 'night window', 'floor lamp']),
        S('s12:put', 'bank hall', ['savings box', 'marble columns', 'teller windows', 'interest coins', 'clock']),
        S('s13', 'cafe phone', ['phone savings app', 'coffee cup', 'croissant', 'chalk menu', 'hanging lamps']),
        S('s13:with', 'storm shield vault', ['vault building', 'dome shield', 'lightning', 'rain', 'protected badge']),
      ], sfx: [] }),
]
