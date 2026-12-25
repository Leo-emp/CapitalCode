// ============================================================
// INK SHORT — "Why Your Raise Doesn't Make You Richer" (owner-written script 2026-12-14, verbatim; family C in
// taste/script_playbook.md). Job: temp/jobs/20261214-1807_why-your-raise-doesn-t-make-you-richer
// Quality bar = owner ref10 (pressure washing, @strangeshifts ink): a prop/reaction on nearly every word, detailed sets,
// HUD tracker chip (ref10 "PRICE $20"), REWIND glitch, top-down shot, phone POV with real-looking app UI, split screen,
// polaroid labels, halftone wipe on the big turn. Cast: "you" = hero (real HD cast), boss = buyer look.
// Every cue is word-timed: at('s8', 7) = 8th word of sentence s8.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, NoSign, popS, slamS, shake, keyed, clamp01, hash, lerp } from '../kit'
import { poseAt, walkPose, POSES } from '../you'
import { Actor } from '../cast'
import { Sky, Hills, Ground, GROUND, Tree, House, Calendar, Wallet, PovHands } from '../props'
import { Phone, AppRow, PhoneHand, Confetti, MoneyRain, Bunting } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const RAISE_FRAMES = DATA.frames
const FEET = 1585
const SKIN = '#2B4470', SLEEVE = '#2AA8F2'            // # hero's own hands for POV shots
const GREEN = '#2E9A4E'
const ease3 = (t: number) => 1 - (1 - clamp01(t)) ** 3
const T = (x: number, y: number, txt: string, size: number, col = INK, anchor: 'start' | 'middle' | 'end' = 'middle', font = 'Anton') =>
  <text x={x} y={y} textAnchor={anchor} fill={col} style={{ fontFamily: font, fontSize: size, fontWeight: font === 'Manrope' ? 800 : undefined }}>{txt}</text>

// ============================================================ HUD tracker chip (ref10 top-right "PRICE $20"), screen space
// # shows how much of the +$500 raise is still free: RAISE +$500 → LEFT $500 … $0
const hudAt = (f: number): [string, string, string] | null => {
  if (f < at('s2', 5)) return null
  if (f < at('s7')) return ['RAISE', '+$500', GREEN]
  const steps: [number, number][] = [[at('s8', 7), 200], [at('s9', 3), 140], [at('s10', 6), 15], [at('s11', 4), 0]]
  let left = 500
  for (const [fr, v] of steps) if (f >= fr) left = v
  return ['LEFT', `$${left}`, left > 0 ? GREEN : RED]
}
const Hud: React.FC<{ f: number }> = ({ f }) => {
  const h = hudAt(f)
  if (!h || f >= at('s14')) return null
  const flip = [at('s8', 7), at('s9', 3), at('s10', 6), at('s11', 4)].some((fr) => f >= fr && f < fr + 8)
  return <g transform={`translate(1040 480) scale(${flip ? 2.0 : 1.7})`}>
    <rect x={-150} y={-24} width={160} height={40} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    {T(-140, 4, h[0], 18, '#6B6A64', 'start', 'Manrope')}
    {T(0, 6, h[1], 24, h[2], 'end', 'Manrope')}
  </g>
}

// ============================================================ props drawn for this video
const Coin: React.FC<{ x: number; y: number; r?: number; label?: string }> = ({ x, y, r = 34, label = '$' }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={C.gold} {...ink(4)} />
    <circle r={r * 0.74} fill="none" stroke={C.goldD} strokeWidth={Math.max(2, r * 0.08)} />
    <text x={0} y={r * 0.3} textAnchor="middle" fill={C.goldD} style={{ fontFamily: 'Anton', fontSize: label.length > 2 ? r * 0.55 : r * 0.9 }}>{label}</text>
    <path d={`M${-r * 0.5} ${-r * 0.52} A${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.2} ${-r * 0.75}`} stroke="#FFF3B5" strokeWidth={Math.max(2, r * 0.12)} fill="none" strokeLinecap="round" />
  </g>
)
// # price tag hanging on a string (ref10 "$20" tag)
const Tag: React.FC<{ x: number; y: number; text: string; k: number; r?: number; col?: string; w?: number }> = ({ x, y, text, k, r = -8, col = RED, w = 220 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <path d={`M${-w / 2} -44 H${w / 2 - 10} L${w / 2 + 30} 0 L${w / 2 - 10} 44 H${-w / 2}Z`} fill={col} {...ink()} />
    <circle cx={w / 2 - 6} cy={0} r={9} fill="#FFFFFF" {...ink(3)} />
    {T(-14, 20, text, 56, '#FFFFFF')}
  </g>
)
// # polaroid snapshot with a caption (ref10 "DARK GRAY" / "ALMOST WHITE")
const Polaroid: React.FC<{ x: number; y: number; k: number; r?: number; cap: string; children?: React.ReactNode }> = ({ x, y, k, r = 6, cap, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <rect x={-110} y={-120} width={220} height={250} rx={6} fill="#FFFFFF" stroke={RED} strokeWidth={6} />
    <rect x={-110} y={-120} width={220} height={250} rx={6} fill="none" {...ink(4)} />
    <rect x={-92} y={-102} width={184} height={170} fill="#DDE6EE" />
    <g transform="translate(0 -17)">{children}</g>
    {T(0, 108, cap, 30)}
  </g>
)
const Bubble: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tail?: number; children?: React.ReactNode }> = ({ x, y, k, w = 300, h = 110, tail = -1, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${tail * 40} ${h / 2 - 4} L${tail * 80} ${h / 2 + 50} L${tail * 90} ${h / 2 - 4}Z`} fill="#FFFFFF" {...ink(4)} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#FFFFFF" {...ink()} />
    {children}
  </g>
)
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x, y, k, w = 360, h = 230, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={-w * 0.3} cy={h * 0.68} r={14} fill="#FFFFFF" {...ink(4)} />
    <circle cx={-w * 0.2} cy={h * 0.55} r={22} fill="#FFFFFF" {...ink(4)} />
    {[[-w * 0.3, -h * 0.1, h * 0.4], [-w * 0.05, -h * 0.28, h * 0.42], [w * 0.25, -h * 0.12, h * 0.4], [0, h * 0.12, h * 0.42]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" {...ink()} />)}
    {[[-w * 0.3, -h * 0.1, h * 0.4 - 6], [-w * 0.05, -h * 0.28, h * 0.42 - 6], [w * 0.25, -h * 0.12, h * 0.4 - 6], [0, h * 0.12, h * 0.42 - 6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" />)}
    {children}
  </g>
)
// # paycheck envelope with window
const Paycheck: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string }> = ({ x, y, s = 1, r = 0, label = 'PAY' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-110} y={-66} width={220} height={132} rx={8} fill="#FFF7E0" {...ink()} />
    <path d="M-110 -66 L0 10 L110 -66" fill="none" stroke={INK} strokeWidth={4} />
    <rect x={-80} y={20} width={110} height={32} rx={4} fill="#E6F4FB" stroke={INK} strokeWidth={3} />
    {T(-25, 46, label, 24)}
    <circle cx={74} cy={36} r={18} fill={RED} {...ink(3)} />
  </g>
)
// # a little chomping money-eater (one per expense), mouth opens/closes
const Muncher: React.FC<{ x: number; y: number; f: number; col: string; label: string; k: number; s?: number; dir?: 1 | -1 }> = ({ x, y, f, col, label, k, s = 1, dir = 1 }) => {
  if (k <= 0) return null
  const m = 0.35 + 0.35 * Math.abs(Math.sin(f / 3.2))
  return <g transform={`translate(${x} ${y}) scale(${k * s * dir} ${k * s})`}>
    <ellipse cx={0} cy={66} rx={70} ry={12} fill="#00000022" />
    <path d={`M0 0 L${80 * Math.cos(m)} ${-80 * Math.sin(m)} A80 80 0 1 0 ${80 * Math.cos(m)} ${80 * Math.sin(m)}Z`} fill={col} {...ink()} />
    <circle cx={-6} cy={-40} r={14} fill="#FFFFFF" {...ink(3)} /><circle cx={-2} cy={-40} r={6} fill={INK} />
    <path d="M-50 58 V78 M-20 62 V80" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <g transform={`scale(${dir} 1)`}><rect x={-60} y={96} width={120} height={36} rx={8} fill="#FFFFFF" {...ink(3)} />{T(0, 124, label, 26)}</g>
  </g>
}
// # takeout bag with handles + logo
const Takeout: React.FC<{ x: number; y: number; k: number; col?: string; s?: number }> = ({ x, y, k, col = '#E8D6B0', s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y + (1 - clamp01(k)) * -120}) scale(${s})`}>
    <path d="M-30 -130 Q0 -170 30 -130" fill="none" stroke={INK} strokeWidth={8} />
    <rect x={-70} y={-130} width={140} height={130} rx={6} fill={col} {...ink()} />
    <circle cx={0} cy={-64} r={26} fill={RED} {...ink(3)} />
    <path d="M-12 -70 Q0 -50 12 -70" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
)
// # smartphone (old cracked / new shiny), top-down
const Handset: React.FC<{ x: number; y: number; s?: number; r?: number; cracked?: boolean; glow?: number }> = ({ x, y, s = 1, r = 0, cracked, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <rect x={-110} y={-200} width={220} height={400} rx={50} fill="#FFF3B5" opacity={0.6 * glow} />}
    <rect x={-90} y={-180} width={180} height={360} rx={32} fill={cracked ? '#4A4F5A' : '#23262E'} {...ink()} />
    <rect x={-76} y={-160} width={152} height={320} rx={20} fill={cracked ? '#6E7F91' : '#7FC4F2'} />
    {!cracked && <path d="M30 -160 L76 -110 V-40 L-20 -160Z" fill="#FFFFFF" opacity={0.3} />}
    {cracked && <path d="M-60 -120 L0 -40 L-30 20 L40 90 M0 -40 L60 -80 M-30 20 L-70 60" stroke="#FFFFFF" strokeWidth={4} fill="none" />}
    <rect x={-24} y={-172} width={48} height={10} rx={5} fill={INK} />
  </g>
)
// # escalator stair band
const Escalator: React.FC<{ x: number; y: number; f: number; label: string; col: string }> = ({ x, y, f, label, col }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-160 0 L160 -560 H230 L230 -500 L-80 40 H-160Z" fill="#B4BFCC" {...ink()} />
    {Array.from({ length: 9 }, (_, i) => { const t = ((i + f / 12) % 9) / 9
      return <path key={i} d={`M${-150 + t * 320} ${-t * 560 - 6} h60`} stroke="#6E7F91" strokeWidth={8} strokeLinecap="round" /> })}
    <path d="M-170 -60 L150 -620" stroke={col} strokeWidth={20} strokeLinecap="round" />
    <rect x={-150} y={40} width={300} height={70} rx={14} fill={col} {...ink()} />
    {T(0, 92, label, 46, '#FFFFFF')}
  </g>
)

// ============================================================ sets
// # open-plan office with windows on the city, cubicles, plant, clock
const OfficeSet: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <rect x={-500} y={0} width={2200} height={1500} fill="#E9EEF2" />
  {[-260, 260, 780].map((wx) => <g key={wx}>
    <rect x={wx} y={560} width={420} height={460} rx={8} fill="#BFE3F5" {...ink()} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={wx + 30 + i * 96} y={760 - (i % 2) * 90} width={70} height={260 + (i % 2) * 90} fill={['#9AB8D0', '#86A6C0', '#A9C6DB', '#8EAEC8'][i]} />)}
    <path d={`M${wx + 210} 560 V1020 M${wx} 790 H${wx + 420}`} stroke="#FFFFFF" strokeWidth={10} />
  </g>)}
  <g transform="translate(540 470)"><circle r={50} fill="#FFFFFF" {...ink(4)} /><path transform={`rotate(${f * 3})`} d="M0 0 V-34" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M0 0 L22 8" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
  <rect x={-500} y={1500} width={2200} height={800} fill="#B9C4CF" {...ink()} />
  {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-500 + i * 200} 1500 L${-560 + i * 200} 2300`} stroke="#A7B3BF" strokeWidth={4} />)}
  {/* # cubicle partitions in the back */}
  {[-200, 380, 960].map((cx) => <g key={cx}><rect x={cx - 220} y={1180} width={440} height={170} rx={10} fill="#8FA3B8" {...ink()} /><rect x={cx - 200} y={1200} width={400} height={20} fill="#A9BACB" /></g>)}
  <g transform="translate(1180 1500)"><path d="M-50 0 L-60 -110 H60 L50 0Z" fill="#C9935A" {...ink()} />{[-40, 0, 40].map((lx, i) => <ellipse key={i} cx={lx} cy={-170 - (i % 2) * 30} rx={34} ry={70} fill="#5FBF6A" transform={`rotate(${lx / 2 + Math.sin(f / 30 + i) * 3} ${lx} -110)`} {...ink(4)} />)}</g>
  {children}
</g>
// # a desk with monitor in the foreground of the office
const Desk: React.FC<{ x: number; y: number; f: number; screen?: React.ReactNode }> = ({ x, y, f, screen }) => <g transform={`translate(${x} ${y})`}>
  <rect x={-260} y={-30} width={520} height={34} rx={8} fill={C.wood} {...ink()} />
  <path d="M-230 4 V200 M230 4 V200" stroke={INK} strokeWidth={12} />
  <rect x={-120} y={-250} width={240} height={160} rx={12} fill="#2F3B46" {...ink()} />
  <rect x={-106} y={-236} width={212} height={132} rx={6} fill="#CFE8F2" />
  {screen}
  <path d="M0 -90 V-34 M-50 -34 H50" stroke={INK} strokeWidth={10} />
  <g transform="translate(180 -60)"><rect x={-26} y={-34} width={52} height={60} rx={8} fill="#FFFFFF" {...ink(4)} /><path d="M26 -20 q22 10 0 26" fill="none" stroke={INK} strokeWidth={6} />
    {[0, 1].map((i) => <path key={i} d={`M${-8 + i * 14} -44 q-8 -${14 + ((f / 2 + i * 7) % 10)} 0 -${30 + ((f / 2 + i * 7) % 10)}`} stroke="#B4BFCC" strokeWidth={4} fill="none" opacity={0.7} />)}</g>
</g>
// # cosy room interior (wall, window, floor) — night or day
const Room: React.FC<{ f: number; wall?: string; night?: boolean; children?: React.ReactNode }> = ({ f, wall = '#F3E2C7', night, children }) => <g>
  <rect x={-500} y={0} width={2200} height={1500} fill={wall} />
  {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-500 + i * 130} y={0} width={60} height={1500} fill="#00000008" />)}
  <rect x={600} y={600} width={380} height={420} rx={10} fill={night ? '#22305C' : '#BFE6FF'} {...ink()} />
  {night ? <g><circle cx={880} cy={690} r={36} fill="#FFF3B5" {...ink(4)} />{[[680, 680], [760, 820], [930, 900]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={4 + (Math.sin(f / 8 + i) + 1) * 2} fill="#FFF3B5" />)}</g>
    : <g><circle cx={700} cy={700} r={40} fill="#FFE27A" {...ink(4)} /><path d="M600 940 Q700 860 800 920 T980 900 V1020 H600Z" fill="#9BD27F" /></g>}
  <path d="M790 600 V1020 M600 810 H980" stroke={INK} strokeWidth={8} />
  <path d="M580 590 Q640 800 600 1040 H560 V590Z M1000 590 Q940 800 980 1040 H1020 V590Z" fill="#E88A9A" {...ink(4)} />
  <rect x={-500} y={1500} width={2200} height={800} fill="#B48A64" {...ink()} />
  {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-500 + i * 200} 1500 L${-600 + i * 200} 2300`} stroke="#9E7652" strokeWidth={5} />)}
  {children}
</g>
// # two-storey apartment buildings: small/old (800) and shiny new (1,100)
const Building: React.FC<{ x: number; y: number; fancy?: boolean; f: number }> = ({ x, y, fancy, f }) => <g transform={`translate(${x} ${y})`}>
  <ellipse cx={0} cy={6} rx={300} ry={20} fill="#00000022" />
  <rect x={-260} y={fancy ? -900 : -620} width={520} height={fancy ? 900 : 620} fill={fancy ? '#DDE6F5' : '#E8B98F'} {...ink()} />
  {fancy && <rect x={-260} y={-900} width={520} height={900} fill="url(#ht)" opacity={0.05} />}
  {Array.from({ length: fancy ? 5 : 3 }, (_, r) => [0, 1, 2].map((c) => <g key={`${r}${c}`}>
    <rect x={-210 + c * 160} y={(fancy ? -860 : -580) + r * 160} width={110} height={110} rx={fancy ? 4 : 8} fill={fancy ? '#7FC4F2' : '#CFE8F2'} {...ink(4)} />
    {fancy && <path d={`M${-210 + c * 160} ${(-860) + r * 160 + 110} h110`} stroke="#FFFFFF" strokeWidth={6} />}
    {fancy && r < 4 && <rect x={-220 + c * 160} y={-860 + r * 160 + 112} width={130} height={14} fill="#9AA5B2" {...ink(3)} />}
  </g>))}
  <rect x={-50} y={-150} width={100} height={150} fill={fancy ? '#2F3B46' : '#7A4E2D'} {...ink(4)} />
  {fancy && <g><rect x={-110} y={-190} width={220} height={36} rx={6} fill={C.gold} {...ink(4)} />{T(0, -163, 'THE SKYLINE', 26)}</g>}
  {!fancy && <g><path d="M-80 -260 Q-60 -240 -80 -220" stroke="#8C5E33" strokeWidth={4} fill="none" /><path d="M140 -460 l20 30 l-14 10" stroke="#8C5E33" strokeWidth={4} fill="none" /></g>}
  {fancy && [[-160, -320], [160, -480]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={6 + Math.sin(f / 9 + i) * 2} fill="#FFF3B5" opacity={0.8} />)}
</g>
// # neutral studio backdrop with halftone for concept shots
const Studio: React.FC<{ col: string; floor: string; children?: React.ReactNode }> = ({ col, floor, children }) => <g>
  <rect x={-500} y={0} width={2200} height={2400} fill={col} />
  <rect x={-500} y={0} width={2200} height={2400} fill="url(#ht)" opacity={0.05} />
  <rect x={-500} y={1520} width={2200} height={900} fill={floor} {...ink()} />
  {children}
</g>

// ============================================================ the shots
// s1 — "You finally get that raise": the boss walks to your desk with an envelope; coworkers peek over cubicles
const S1: InkShot = ({ f }) => {
  const raise = at('s1', 4)
  const bx = keyed(f, [[0, 1250], [at('s1', 3), 820]], ease3)
  return <Cam x={keyed(f, [[0, 620], [raise, 560]])} y={1170} z={keyed(f, [[0, 0.94], [raise, 1.0], [raise + 3, 1.08]], (t) => t)}>
    <OfficeSet f={f}>
      {/* # coworkers peeking */}
      {[[-60, 'fanA'], [460, 'htGuestB'], [1040, 'pubA']].map(([cx, lk], i) => <g key={i} transform={`translate(0 ${f >= raise ? -40 : 30})`}><Actor look={lk as string} pose={POSES.idle} face={f >= raise ? 'shock' : 'neutral'} x={cx as number} y={1560} s={0.62} f={f} seed={70 + i} /></g>)}
      {[-200, 380, 960].map((cx) => <rect key={cx} x={cx - 220} y={1180} width={440} height={170} rx={10} fill="#8FA3B8" {...ink()} />)}
      <Desk x={300} y={1520} f={f} />
      <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [raise, 'cheer']])} face={f >= raise ? 'grin' : 'neutral'} x={300} y={FEET + 120} s={0.95} f={f} seed={1} />
      <Actor look="buyer" pose={f < at('s1', 3) ? walkPose(f) : POSES.present} face="smile" x={bx} y={FEET + 120} s={0.95} f={f} seed={2} flip
        held={(h) => f < raise + 6 ? <Paycheck x={h.r[0]} y={h.r[1] - 10} s={0.55} label="RAISE" /> : null} />
    </OfficeSet>
    <Burst x={330} y={960} w={260} text="RAISE!" k={popS(f, raise)} size={60} />
    <Confetti f={f} at={raise + 2} x={400} w={900} top={700} n={40} />
    <Sparkles x={560} y={1150} f={f} at={raise} spread={160} n={5} />
  </Cam>
}
// s2 — phone POV: banking app, salary row ticks 3,000 → 3,500, green "+$500 / month" chip
const S2: InkShot = ({ f }) => {
  const up = at('s2', 5)
  const sal = f >= up + 18 ? 3500 : Math.round(lerp(3000, 3500, ease3((f - up) / 18)) / 10) * 10
  return <Cam x={540} y={1100} z={keyed(f, [[at('s2'), 1.0], [up, 1.06], [up + 3, 1.14]], (t) => t)}>
    <OfficeSet f={f} />
    <rect x={-500} y={0} width={2200} height={2400} fill="#FFFFFF" opacity={0.35} />
    <PhoneHand x={540} y={1100} sleeve={SLEEVE} skin={SKIN}>
      <Phone x={540} y={1100} s={1.25} title="MyBank">
        <rect x={-130} y={-200} width={260} height={150} rx={18} fill="#1F2F5C" />
        {T(-110, -160, 'MONTHLY SALARY', 18, '#BFD4FF', 'start', 'Manrope')}
        {T(-110, -96, `$${sal.toLocaleString('en-US')}`, 56, '#FFFFFF', 'start')}
        <AppRow y={10} label="Last month" value="$3,000" k={popS(f, at('s2', 1))} />
        <AppRow y={86} label="This month" value={`$${sal.toLocaleString('en-US')}`} k={popS(f, at('s2', 3))} col={f >= up ? GREEN : INK} />
        <g transform={`translate(0 190) scale(${popS(f, up + 4)})`}><rect x={-120} y={-36} width={240} height={72} rx={36} fill={GREEN} {...ink(4)} />{T(0, 14, '+$500 / MONTH', 34, '#FFFFFF')}</g>
      </Phone>
    </PhoneHand>
    <Sparkles x={540} y={1290} f={f} at={up + 4} spread={220} n={6} />
  </Cam>
}
// s3 — "You think, finally, I can breathe a little": you lean back in the chair, a heavy BILLS weight floats off your shoulders
const S3: InkShot = ({ f }) => {
  const br = at('s3', 5)
  const lift = ease3((f - at('s3', 2)) / 30)
  return <Cam x={keyed(f, [[at('s3'), 480], [br, 540]])} y={keyed(f, [[at('s3'), 1220], [br + 20, 1150]])} z={keyed(f, [[at('s3'), 1.12], [br + 20, 1.0]])}>
    <OfficeSet f={f}>
      <Desk x={760} y={1520} f={f} />
      <g transform="translate(0 0)"><rect x={250} y={1300} width={260} height={40} rx={16} fill="#3A3F4A" {...ink()} /><rect x={260} y={1020} width={240} height={290} rx={40} fill="#3A3F4A" {...ink()} /><path d="M380 1340 V1500 M300 1520 H460" stroke={INK} strokeWidth={12} /></g>
      <Actor look="hero" pose={{ ...POSES.relax, la: [150, 150], ra: [150, 150], lh: 'open', rh: 'open', head: -6, sit: true }} face={f >= br ? 'cool' : 'smile'} x={380} y={1500} s={0.9} f={f} seed={3} />
    </OfficeSet>
    {/* # the weight with a balloon floating up */}
    <g transform={`translate(${380 + lift * 120} ${980 - lift * 200})`}>
      <path d="M0 -30 V-130" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-190} rx={60} ry={70} fill={RED} {...ink(4)} />
      <path d="M-60 -30 H60 L80 60 H-80Z" fill="#6E7F91" {...ink()} />
      {T(0, 36, 'BILLS', 38, '#FFFFFF')}
    </g>
    <Thought x={760} y={880} k={popS(f, at('s3', 2))} w={340} h={200}>{T(0, 18, 'FINALLY…', 52)}</Thought>
    {f >= br && [0, 1, 2].map((i) => { const t = clamp01((f - br - i * 5) / 24); return <path key={i} d={`M${440 + t * 120} ${1010 - i * 30} q30 -12 60 0`} stroke="#9FC9E8" strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - t} /> })}
    <Pill x={540} y={1680} text="PHEW" k={popS(f, br)} />
  </Cam>
}
// s4 a — "But six months later": calendar pages fly JAN → JUN (after halftone wipe)
const S4a: InkShot = ({ f }) => {
  const t0 = at('s4')
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN']
  const n = Math.min(5, Math.floor((f - t0) / 5))
  return <Cam x={540} y={1150} z={1.0}>
    <Studio col="#FFE9B8" floor="#E8C98A">
      <Calendar x={540} y={1100} s={1.6} top="2026" big={months[n]} />
      {Array.from({ length: n }, (_, i) => { const t = clamp01((f - t0 - i * 5) / 14); return t < 1 ? <g key={i} opacity={1 - t} transform={`translate(${540 + t * 420} ${1100 - t * 380}) rotate(${t * 160}) scale(1.6)`}><rect x={-120} y={-140} width={240} height={250} rx={14} fill="#FFFFFF" {...ink()} />{T(0, 58, months[i], 90)}</g> : null })}
    </Studio>
    <Slam x={540} y={1560} text="6 MONTHS LATER" k={slamS(f, at('s4', 1))} size={110} />
  </Cam>
}
// s4 b — "somehow you're still just as broke as before": night, you shake an empty wallet, a moth flies out; app shows $12
const S4b: InkShot = ({ f }) => {
  const broke = at('s4', 9)
  return <Cam x={keyed(f, [[at('s4', 4), 440], [broke, 520]])} y={1170} z={keyed(f, [[at('s4', 4), 1.04], [broke, 1.06], [broke + 3, 1.16]], (t) => t)} sx={shake(f, broke, 6).x}>
    <Room f={f} night wall="#D9CFE8">
      <g transform="translate(900 1500)"><rect x={-130} y={-200} width={260} height={200} rx={8} fill={C.wood} {...ink()} /><rect x={-110} y={-260} width={50} height={60} rx={6} fill="#FFE27A" {...ink(3)} /></g>
      <Actor look="hero" pose={POSES.holdUp} face={f >= broke ? 'worried' : 'neutral'} x={380} y={FEET} s={0.95} f={f} seed={4}
        held={(h) => <g transform={`rotate(${f >= at('s4', 5) ? Math.sin(f * 1.3) * 14 : 0} ${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 30})`}><Wallet x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 40} s={0.8} f={f} at={at('s4', 6)} /></g>} />
    </Room>
    <Phone x={840} y={1280} s={0.5} r={6} title="MyBank"><AppRow y={-150} label="Balance" value="$12" col={RED} />{T(0, 0, '$12', 120, RED)}</Phone>
    <Slam x={520} y={900} text="BROKE" k={slamS(f, broke)} size={150} />
    <Mark x={560} y={1060} k={popS(f, at('s4', 4))} ch="?" />
  </Cam>
}
// s5 — "And the weirdest part? You're not even sure where the extra money went": detective wall, red strings to "?"
const S5: InkShot = ({ f }) => {
  const went = at('s5', 12)
  const pins: [number, number, string][] = [[220, 820, '?'], [820, 790, '?'], [160, 1180, '?'], [880, 1180, '?']]
  return <Cam x={540} y={keyed(f, [[at('s5'), 1150], [went, 1110]])} z={keyed(f, [[at('s5'), 1.0], [went, 1.06]])}>
    <Room f={f} wall="#E6DCCB">
      <rect x={80} y={640} width={920} height={700} rx={12} fill="#C9935A" {...ink()} />
      <rect x={100} y={660} width={880} height={660} fill="#D9AE7A" />
      <g transform="translate(540 980)"><Coin x={0} y={0} r={90} label="+500" /></g>
      {pins.map(([px, py, q], i) => { const k = popS(f, at('s5', 4) + i * 6); return <g key={i}>
        <path d={`M540 980 L${lerp(540, px, k)} ${lerp(980, py, k)}`} stroke={RED} strokeWidth={5} />
        <g transform={`translate(${px} ${py}) scale(${k})`}><rect x={-70} y={-60} width={140} height={120} fill="#FFF3B5" {...ink(4)} />{T(0, 34, q, 90, RED)}<circle cx={0} cy={-50} r={10} fill={RED} {...ink(2)} /></g>
      </g> })}
      <Actor look="hero" pose={POSES.shrug} face="worried" x={760} y={FEET + 60} s={0.9} f={f} seed={5} lookDir={-1} />
    </Room>
    <Burst x={300} y={1450} w={320} text="WHERE DID IT GO?" k={popS(f, at('s5', 8))} size={40} />
    <Mark x={760} y={1060} k={popS(f, at('s5', 2))} ch="?" />
  </Cam>
}
// s6 — "Think about it.": REWIND glitch back six months (ref10 "1 HOUR AGO" rewind chip + scanlines)
const S6: InkShot = ({ f }) => {
  const t0 = at('s6')
  const scan = (f - t0) % 12
  return <Cam x={540} y={1150} z={1.0}>
    <Studio col="#DDEBF5" floor="#B9C9D8">
      <g transform="translate(540 1100)"><circle r={200} fill="#FFFFFF" {...ink()} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -170 V-150" stroke={INK} strokeWidth={6} />)}
        <path transform={`rotate(${-(f - t0) * 36})`} d="M0 0 V-130" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <path transform={`rotate(${-(f - t0) * 6})`} d="M0 0 V-90" stroke={RED} strokeWidth={12} strokeLinecap="round" />
        <circle r={12} fill={INK} /></g>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-500} y={700 + ((scan * 40 + i * 260) % 1000)} width={2200} height={16 + (i % 2) * 10} fill="#2F3B46" opacity={0.35} />)}
    </Studio>
    <g transform={`translate(540 760) scale(${popS(f, t0)})`}><rect x={-200} y={-46} width={400} height={92} rx={14} fill={INK} />{T(0, 22, '◀◀ REWIND', 60, '#FFFFFF')}</g>
    <g transform={`translate(540 1420) scale(${popS(f, t0 + 6)})`}><rect x={-210} y={-40} width={420} height={80} rx={40} fill={RED} {...ink(4)} />{T(0, 20, '6 MONTHS AGO', 52, '#FFFFFF')}</g>
  </Cam>
}
// s7 — "Before your raise, that $800 apartment was perfectly fine": small cosy building, $800 tag, you give a thumbs up
const S7: InkShot = ({ f }) => {
  const tag = at('s7', 4), fine = at('s7', 9)
  return <Cam x={keyed(f, [[at('s7'), 640], [fine, 540]])} y={keyed(f, [[at('s7'), 1120], [fine, 1160]])} z={keyed(f, [[at('s7'), 0.92], [fine, 1.0]])}>
    <Sky w={2000} h={1400} f={f} sunX={900} sunY={560} />
    <Hills w={2000} y={1180} />
    <Ground w={2000} f={f} />
    <Tree x={-60} y={GROUND.walk} s={0.9} f={f} />
    <Building x={620} y={GROUND.walk} f={f} />
    <Actor look="hero" pose={f >= fine ? POSES.thumbs : POSES.idle} face="smile" x={240} y={FEET} s={0.9} f={f} seed={6} />
    <Tag x={760} y={860} text="$800" k={popS(f, tag)} />
    <Stamp x={560} y={1060} text="PERFECTLY FINE" k={popS(f, fine)} r={-6} size={56} col={GREEN} />
  </Cam>
}
// s8 — "But now that you're earning more, maybe $1,100 doesn't seem so unreasonable": you walk past to the shiny SKYLINE
//      tower, the tag flips $800 → $1,100, you shrug "unreasonable?"
const S8: InkShot = ({ f }) => {
  const flip = at('s8', 7)
  const camX = keyed(f, [[at('s8'), 560], [at('s8', 6), 1260]], ease3)
  const hx = keyed(f, [[at('s8'), 260], [at('s8', 6), 1040]])
  return <Cam x={camX} y={keyed(f, [[at('s8'), 1160], [flip, 1040]])} z={keyed(f, [[at('s8'), 1.0], [flip, 0.86]])}>
    <Sky w={2600} h={1400} f={f} sunX={1500} sunY={520} />
    <Hills w={2600} y={1180} />
    <Ground w={2600} f={f} cars />
    <Building x={620} y={GROUND.walk} f={f} />
    <Building x={1380} y={GROUND.walk} f={f} fancy />
    <Actor look="hero" pose={f < at('s8', 6) ? walkPose(f) : f >= at('s8', 10) ? POSES.shrug : POSES.idle} face={f >= at('s8', 10) ? 'smug' : 'smile'} x={hx} y={FEET} s={0.9} f={f} seed={7} />
    <Tag x={1440} y={620} text={f >= flip ? '$1,100' : '$800'} k={popS(f, at('s8', 5)) * (f >= flip && f < flip + 6 ? 1.2 : 1)} w={f >= flip ? 270 : 220} />
    <Bubble x={1180} y={920} k={popS(f, at('s8', 12))} w={330} h={100} tail={-1}>{T(0, 16, 'UNREASONABLE?', 40)}</Bubble>
    <SpeedLines x={hx - 140} y={1300} h={300} o={f < at('s8', 6) ? 1 : 0} dir={1} f={f} />
  </Cam>
}
// s9 — "That old phone? Suddenly feels outdated.": TOP-DOWN table (ref10 overhead trick): cracked old phone,
//      a glowing new phone box slides in, OUTDATED polaroid, your hand swipes the old one away
const S9: InkShot = ({ f }) => {
  const t0 = at('s9'), out = at('s9', 5)
  const boxX = keyed(f, [[at('s9', 3), 1400], [at('s9', 3) + 12, 760]], ease3)
  return <Cam x={540} y={1150} z={keyed(f, [[t0, 1.08], [out, 1.0]])} sx={shake(f, at('s9', 3), 4).x}>
    <rect x={-500} y={0} width={2200} height={2400} fill="#C9935A" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-500 ${300 + i * 190} Q540 ${280 + i * 190 + (i % 2) * 30} 1700 ${300 + i * 190}`} stroke="#B07D48" strokeWidth={6} fill="none" />)}
    <g transform="translate(160 1500)"><circle r={90} fill="#FFFFFF" {...ink()} /><circle r={66} fill="#6B4329" /></g>
    <Handset x={380} y={1140} s={1.4} r={-12} cracked />
    <g transform={`translate(${boxX} 1080) rotate(8)`}>
      <rect x={-170} y={-260} width={340} height={520} rx={26} fill="#FFFFFF" {...ink()} />
      <Handset x={0} y={-10} s={1.05} glow={0.5 + 0.5 * Math.sin(f / 6)} />
      {T(0, 220, 'NEW', 44)}
    </g>
    <Polaroid x={260} y={760} k={popS(f, out)} r={-8} cap="OUTDATED"><Handset x={0} y={0} s={0.38} r={-12} cracked /></Polaroid>
    <Polaroid x={820} y={1520} k={popS(f, at('s9', 3) + 10)} r={8} cap="+ $60 / MO"><Handset x={0} y={0} s={0.38} glow={1} /></Polaroid>
    <Mark x={380} y={860} k={popS(f, t0 + 4)} ch="?" />
  </Cam>
}
// s10 — "Eating out twice a week becomes four times": kitchen counter, takeout bags drop 1-2 then 3-4, week grid ticks
const S10: InkShot = ({ f }) => {
  const two = at('s10', 2), four = at('s10', 6)
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], eat2 = [1, 4], eat4 = [0, 2, 4, 6]
  return <Cam x={540} y={1160} z={keyed(f, [[at('s10'), 1.0], [four, 1.04], [four + 3, 1.12]], (t) => t)}>
    <Room f={f} wall="#DCEFE4">
      <rect x={-500} y={1300} width={2200} height={60} fill="#F2F1EC" {...ink()} />
      <rect x={-500} y={1360} width={2200} height={160} fill="#8FA3B8" {...ink()} />
      <g transform="translate(540 760)">
        <rect x={-430} y={-110} width={860} height={220} rx={20} fill="#FFFFFF" {...ink()} />
        {days.map((d, i) => { const x = -360 + i * 120, on2 = eat2.includes(i) && f >= two, on4 = eat4.includes(i) && f >= four
          return <g key={i}><rect x={x - 50} y={-90} width={100} height={180} rx={12} fill={on4 ? '#FCE3CF' : on2 && f < four ? '#FCE3CF' : '#F2F1EC'} stroke={INK} strokeWidth={4} />
            {T(x, -44, d, 40)}{(on4 || (on2 && f < four)) && <g transform={`translate(${x} 30) scale(${popS(f, on4 ? four + i * 2 : two + i * 3)})`}>{T(0, 20, '🍔', 60)}</g>}</g> })}
      </g>
      {[0, 1, 2, 3].map((i) => <Takeout key={i} x={300 + i * 170} y={1300} k={popS(f, (i < 2 ? two : four) + i * 3)} col={['#E8D6B0', '#F2C9A0', '#E8D6B0', '#D8C9F0'][i]} />)}
      <Actor look="hero" pose={f >= four ? POSES.shrug : POSES.idle} face={f >= four ? 'smug' : 'smile'} x={120} y={FEET + 80} s={0.85} f={f} seed={8} />
    </Room>
    <Tag x={860} y={1080} text="2×" k={popS(f, two)} col="#3E8FE0" w={150} />
    <Tag x={860} y={1080} text="4×" k={popS(f, four) } col={RED} w={150} />
  </Cam>
}
// s11 — "And that little monthly subscription? Why not?": phone POV, SUBSCRIBE $15/mo button, your thumb taps it
const S11: InkShot = ({ f }) => {
  const tap = at('s11', 5)
  const tapped = f >= tap + 4
  return <Cam x={540} y={1100} z={keyed(f, [[at('s11'), 1.0], [tap, 1.08]])}>
    <Room f={f} wall="#E8E0F5" />
    <rect x={-500} y={0} width={2200} height={2400} fill="#FFFFFF" opacity={0.3} />
    <PhoneHand x={540} y={1100} sleeve={SLEEVE} skin={SKIN}>
      <Phone x={540} y={1100} s={1.25} title="StreamMax">
        <rect x={-130} y={-210} width={260} height={170} rx={16} fill="#7A4FD6" />
        <path d="M-20 -160 L30 -125 L-20 -90Z" fill="#FFFFFF" />
        {T(0, 10, 'Premium plan', 30, INK, 'middle', 'Manrope')}
        {T(0, 70, '$15 / month', 48)}
        <g transform={`translate(0 170) scale(${f >= tap && f < tap + 4 ? 0.92 : 1})`}><rect x={-120} y={-40} width={240} height={80} rx={40} fill={tapped ? GREEN : RED} {...ink(4)} />{T(0, 16, tapped ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 34, '#FFFFFF')}</g>
      </Phone>
    </PhoneHand>
    {f >= tap - 6 && f < tap + 12 && <g transform={`translate(${700 + clamp01((tap - f) / 6) * 60} ${1360 + clamp01((tap - f) / 6) * 160})`}><ellipse rx={30} ry={44} fill={SKIN} {...ink(5)} /></g>}
    <Bubble x={330} y={760} k={popS(f, at('s11', 5))} w={280} h={100} tail={1}>{T(0, 16, 'WHY NOT?', 48)}</Bubble>
  </Cam>
}
// s12 — "Individually, none of these decisions feels like a big deal": SPLIT SCREEN 2×2 of the four upgrades, each tiny tag,
//       you shrug in the middle
const S12: InkShot = ({ f }) => {
  const t0 = at('s12')
  const panels: [string, string, React.ReactNode][] = [
    ['+$300', 'RENT', <Building x={0} y={150} f={f} fancy />],
    ['+$60', 'PHONE', <Handset x={0} y={-20} s={0.8} glow={1} />],
    ['+$125', 'FOOD', <g><Takeout x={-60} y={150} k={1} /><Takeout x={70} y={150} k={1} col="#D8C9F0" /></g>],
    ['+$15', 'SUBS', <g transform="scale(0.6)"><rect x={-150} y={-120} width={300} height={200} rx={20} fill="#7A4FD6" {...ink()} /><path d="M-30 -60 L40 -20 L-30 20Z" fill="#FFFFFF" /></g>],
  ]
  return <Cam x={540} y={1150} z={1.0}>
    <rect x={-500} y={0} width={2200} height={2400} fill="#FFF7E8" />
    {panels.map(([v, l, art], i) => { const px = i % 2 === 0 ? 290 : 790, py = i < 2 ? 880 : 1400, k = popS(f, t0 + i * 6)
      return <g key={i} transform={`translate(${px} ${py}) scale(${k})`}>
        <rect x={-230} y={-240} width={460} height={480} rx={18} fill={['#DDEBF5', '#E8E0F5', '#FCE3CF', '#DDF1DC'][i]} {...ink()} />
        <g transform="scale(0.55)">{art}</g>
        <rect x={-90} y={160} width={180} height={56} rx={10} fill="#FFFFFF" {...ink(4)} />{T(0, 200, l, 34)}
        <Tag x={100} y={-170} text={v} k={popS(f, t0 + i * 6 + 4)} w={150} col={RED} r={6} />
      </g> })}
    <Pill x={540} y={1140} text="NO BIG DEAL" k={popS(f, at('s12', 7))} />
  </Cam>
}
// s13 — "But together, they're quietly eating your raise": a giant +$500 coin, four munchers (RENT/PHONE/FOOD/SUBS) eat it to nothing
const S13: InkShot = ({ f }) => {
  const t0 = at('s13'), eat = at('s13', 4)
  const left = 1 - clamp01((f - eat) / 40)
  return <Cam x={540} y={keyed(f, [[t0, 1180], [eat + 40, 1140]])} z={keyed(f, [[t0, 0.96], [eat + 40, 1.04]])}>
    <Studio col="#FCE3CF" floor="#E8B98F">
      {left > 0.02 && <g transform={`translate(540 1160) scale(${0.3 + 0.7 * left})`}><Coin x={0} y={0} r={200} label="+500" /></g>}
      {left <= 0.02 && <g>{T(540, 1200, '$0', 160, RED)}</g>}
      {Array.from({ length: 10 }, (_, i) => { const t = ((f - eat + i * 7) % 30) / 30; return f > eat && left > 0.05 ? <circle key={i} cx={540 + Math.cos(i * 2.1) * (200 + t * 160)} cy={1160 + Math.sin(i * 2.1) * (160 + t * 120)} r={10} fill={C.gold} opacity={1 - t} {...ink(2)} /> : null })}
      {[[200, 900, '#E5484D', 'RENT', 1], [880, 900, '#3E8FE0', 'PHONE', -1], [200, 1420, '#F28A3C', 'FOOD', 1], [880, 1420, '#7A4FD6', 'SUBS', -1]].map(([mx, my, col, lab, d], i) => {
        const k = popS(f, at('s13', 1) + i * 3), toward = clamp01((f - eat) / 30) * 120
        return <Muncher key={i} x={(mx as number) + (d as number) * toward} y={(my as number) + (my as number < 1100 ? toward * 0.6 : -toward * 0.6)} f={f} col={col as string} label={lab as string} k={k} s={0.9} dir={d as 1 | -1} />
      })}
    </Studio>
    <Burst x={540} y={760} w={260} text="CHOMP!" k={popS(f, eat)} size={52} />
  </Cam>
}
// s14 — "And here's where it gets dangerous": the room lights flip to red alarm, warning tape slaps across
const S14: InkShot = ({ f }) => {
  const dz = at('s14', 5)
  const alarm = f >= dz ? (Math.sin(f / 3) + 1) / 2 : 0
  return <Cam x={540} y={1150} z={keyed(f, [[at('s14'), 1.0], [dz, 1.04], [dz + 3, 1.14]], (t) => t)} sx={shake(f, dz, 8).x}>
    <Studio col="#2F3B46" floor="#1F2730">
      <rect x={-500} y={0} width={2200} height={2400} fill={RED} opacity={0.15 + 0.25 * alarm} />
      <g transform="translate(540 700)"><rect x={-60} y={-20} width={120} height={50} rx={10} fill="#4A4F5A" {...ink(4)} /><path d="M-50 -20 Q0 -130 50 -20Z" fill={f >= dz ? '#FF6B5E' : '#8A8F99'} {...ink()} />
        {f >= dz && <path transform={`rotate(${f * 12})`} d="M0 -60 L300 -140 L300 20Z" fill="#FF6B5E" opacity={0.25} />}</g>
      <Actor look="hero" pose={f >= dz ? POSES.shock : POSES.idle} face={f >= dz ? 'shock' : 'neutral'} x={540} y={FEET} s={0.95} f={f} seed={9} />
      {[[-8, 1250, dz], [6, 1420, dz + 4]].map(([r, ty, ta], i) => { const k = clamp01((f - (ta as number)) / 6)
        return k > 0 ? <g key={i} transform={`translate(${-600 + k * 1140} ${ty}) rotate(${r})`}><rect x={-700} y={-40} width={1400} height={80} fill="#F2C94C" {...ink()} />
          {Array.from({ length: 8 }, (_, j) => <g key={j}><path d={`M${-650 + j * 180} -40 l40 80 h40 l-40 -80Z`} fill={INK} /></g>)}{T(0, 18, 'DANGER', 50)}</g> : null })}
    </Studio>
  </Cam>
}
// s15 — "Your expenses start growing at the same speed as your income": two escalators side by side, you on INCOME, a
//       shopping-bag-laden EXPENSES twin on the other, both rising at the same speed
const S15: InkShot = ({ f }) => {
  const t0 = at('s15'), rise = clamp01((f - t0) / 90)
  return <Cam x={540} y={keyed(f, [[t0, 1200], [at('s16'), 1020]])} z={0.9}>
    <Studio col="#E4ECF5" floor="#B9C4CF">
      <Escalator x={280} y={1560} f={f} label="INCOME" col={GREEN} />
      <Escalator x={800} y={1560} f={f} label="EXPENSES" col={RED} />
      <Actor look="hero" pose={POSES.idle} face="smile" x={200 + rise * 260} y={1500 - rise * 450} s={0.6} f={f} seed={10} />
      <Actor look="hero" pose={POSES.hold} face="smug" x={720 + rise * 260} y={1500 - rise * 450} s={0.6} f={f} seed={11}
        held={(h) => <g><Takeout x={h.l[0] - 10} y={h.l[1] + 60} k={1} s={0.5} /><rect x={h.r[0] - 20} y={h.r[1]} width={60} height={70} rx={6} fill="#D8C9F0" {...ink(3)} /></g>} />
    </Studio>
    <Burst x={540} y={720} w={300} text="SAME SPEED" k={popS(f, at('s15', 6))} size={46} />
  </Cam>
}
// s16 — "So every time you earn more, you need more just to maintain your lifestyle": treadmill labelled LIFESTYLE,
//       the speed dial clicks up with each "more", you run faster and stay in place
const S16: InkShot = ({ f }) => {
  const m1 = at('s16', 5), m2 = at('s16', 8)
  const speed = f >= m2 ? 3 : f >= m1 ? 2 : 1
  return <Cam x={540} y={1160} z={keyed(f, [[at('s16'), 1.0], [at('s16', 13), 1.08]])}>
    <Studio col="#F2EFE6" floor="#C8C2B4">
      <g transform="translate(540 1600)">
        <path d="M-400 -40 L380 -70 L420 0 H-420Z" fill="#3A3F4A" {...ink()} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-380 + ((i * 80 + f * 6 * speed) % 780)} -30 v20`} stroke="#6E7F91" strokeWidth={6} />)}
        <path d="M300 -70 L360 -380 H420" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <g transform="translate(380 -420)"><rect x={-90} y={-60} width={180} height={110} rx={14} fill="#2F3B46" {...ink()} />{T(0, 22, `SPEED ${speed}`, 42, '#7FF2A8')}</g>
        <rect x={-160} y={10} width={320} height={60} rx={12} fill={RED} {...ink(4)} />{T(0, 56, 'LIFESTYLE', 42, '#FFFFFF')}
      </g>
      <Actor look="hero" pose={walkPose(f * speed * 1.2)} face={speed > 2 ? 'worried' : 'neutral'} x={480} y={1560} s={0.95} f={f} seed={12} />
      {Array.from({ length: speed * 2 }, (_, i) => { const t = ((f + i * 9) % 26) / 26; return <circle key={i} cx={420 + i * 14} cy={1000 - t * 60} r={9} fill="#7FC4F2" opacity={1 - t} {...ink(2)} /> })}
    </Studio>
    <Pill x={540} y={760} text="MORE" k={popS(f, m1)} />
    <Pill x={540} y={860} text="MORE" k={popS(f, m2)} />
  </Cam>
}
// s17 — "You get a better job, a bigger salary, nicer things": three steps up a stair, each with a pop (tie, paycheck, shopping bags)
const S17: InkShot = ({ f }) => {
  const a = at('s17', 3), b = at('s17', 6), c = at('s17', 8)
  const step = f >= c ? 2 : f >= b ? 1 : 0
  const hx = keyed(f, [[a, 260], [b, 500], [c, 740]], ease3), hy = keyed(f, [[a, 1560], [b, 1400], [c, 1240]], ease3)
  return <Cam x={keyed(f, [[a, 420], [c, 640]])} y={keyed(f, [[a, 1180], [c, 1060]])} z={0.96}>
    <Studio col="#DDF1DC" floor="#A8D58E">
      {[0, 1, 2].map((i) => <rect key={i} x={140 + i * 240} y={1580 - i * 160} width={300} height={60 + i * 160} fill={['#F2F1EC', '#E4E8EE', '#D9D2C2'][i]} {...ink()} />)}
      <Actor look="hero" pose={step === 2 ? POSES.cheer : POSES.idle} face="grin" x={hx} y={hy} s={0.8} f={f} seed={13}
        held={(h) => step >= 1 ? <Paycheck x={h.r[0]} y={h.r[1]} s={0.4} label="$$$" /> : null} />
      <Polaroid x={260} y={1000} k={popS(f, a)} r={-6} cap="BETTER JOB"><rect x={-50} y={-60} width={100} height={110} fill="#3E4A5C" /><path d="M0 -60 L-14 -20 L0 40 L14 -20Z" fill={RED} /></Polaroid>
      <Polaroid x={540} y={840} k={popS(f, b)} r={4} cap="BIGGER SALARY"><Paycheck x={0} y={0} s={0.7} label="$$$" /></Polaroid>
      <Polaroid x={820} y={680} k={popS(f, c)} r={-4} cap="NICER THINGS">{[[-40, '#D8C9F0'], [30, '#F2C9A0']].map(([x, col], i) => <rect key={i} x={(x as number) - 30} y={-30} width={70} height={80} rx={6} fill={col as string} {...ink(3)} />)}</Polaroid>
    </Studio>
  </Cam>
}
// s18 — "But your financial position barely changes": bar chart by year: income bars climb, LEFT OVER stays a sliver
const S18: InkShot = ({ f }) => {
  const t0 = at('s18')
  return <Cam x={540} y={1100} z={keyed(f, [[t0, 1.0], [at('s18', 4), 1.05]])}>
    <Studio col="#F1EDE3" floor="#D9CBB0">
      <rect x={80} y={560} width={920} height={900} rx={24} fill="#FFFFFF" {...ink()} />
      <path d="M150 600 V1380 H970" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => { const k = clamp01((f - t0 - i * 6) / 12), h = (260 + i * 150) * k
        return <g key={i}>
          <rect x={200 + i * 190} y={1380 - h} width={80} height={h} fill={GREEN} {...ink(4)} />
          <rect x={285 + i * 190} y={1380 - 18 * k} width={60} height={18 * k} fill={RED} {...ink(3)} />
          {T(260 + i * 190, 1430, `YR ${i + 1}`, 30)}
        </g> })}
      <g transform="translate(220 640)"><rect width={30} height={30} fill={GREEN} {...ink(3)} />{T(44, 26, 'INCOME', 28, INK, 'start')}<rect x={230} width={30} height={30} fill={RED} {...ink(3)} />{T(274, 26, 'LEFT OVER', 28, INK, 'start')}</g>
    </Studio>
    <Stamp x={700} y={1180} text="BARELY CHANGES" k={popS(f, at('s18', 4))} r={-8} size={56} />
  </Cam>
}
// s19 — "There's actually a name for this. It's called lifestyle inflation.": a pump inflates a LIFESTYLE balloon as coins
//       go in; name slams
const S19: InkShot = ({ f }) => {
  const name = at('s19', 8)
  const g = 0.5 + 0.5 * clamp01((f - at('s19')) / 100)
  const pump = Math.abs(Math.sin(f / 6))
  return <Cam x={540} y={keyed(f, [[at('s19'), 1180], [name, 1120]])} z={keyed(f, [[at('s19'), 0.98], [name, 1.02], [name + 3, 1.1]], (t) => t)}>
    <Studio col="#FFF1F4" floor="#E8C2CC">
      <path d={`M600 ${1160 + 230 * g} Q620 1500 760 1520`} stroke={INK} strokeWidth={8} fill="none" />
      <g transform={`translate(600 ${1160})`}><ellipse rx={230 * g} ry={260 * g} fill="#E5484D" {...ink()} /><path d={`M${-120 * g} ${-150 * g} A${150 * g} ${150 * g} 0 0 1 ${20 * g} ${-210 * g}`} stroke="#FFB3B3" strokeWidth={12} fill="none" strokeLinecap="round" />{T(0, 20 * g, 'LIFESTYLE', 70 * g, '#FFFFFF')}</g>
      <g transform="translate(800 1560)"><rect x={-30} y={-200} width={60} height={200} rx={10} fill="#3E8FE0" {...ink()} /><path d={`M0 ${-200 - 100 * pump} V-200 M-60 ${-200 - 100 * pump} H60`} stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>
      <Actor look="hero" pose={POSES.cash} face="smile" x={240} y={FEET} s={0.9} f={f} seed={14} />
      {Array.from({ length: 5 }, (_, i) => { const t = ((f + i * 10) % 50) / 50; return <Coin key={i} x={lerp(300, 780, t)} y={lerp(1000, 1380, t) - Math.sin(t * Math.PI) * 160} r={22} /> })}
    </Studio>
    <Slam x={540} y={900} text="LIFESTYLE INFLATION" k={slamS(f, name)} size={90} />
  </Cam>
}
// s20 — "The trick isn't to stop enjoying your money.": you at a sunny café table enjoying a meal, a big green ✓ ENJOY
const S20: InkShot = ({ f }) => {
  const enj = at('s20', 5)
  return <Cam x={540} y={1170} z={keyed(f, [[at('s20'), 1.06], [enj + 20, 0.98]])}>
    <Sky w={1800} h={1400} f={f} sunX={860} sunY={600} />
    <rect x={-400} y={700} width={1900} height={800} fill="#F2C9A0" {...ink()} />
    <rect x={-400} y={700} width={1900} height={110} fill="#E5484D" {...ink()} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-400 + i * 190} 810 q95 60 190 0`} fill="#FFFFFF" {...ink(3)} />)}
    <rect x={-400} y={1500} width={1900} height={900} fill="#D9CBB0" {...ink()} />
    <g transform="translate(560 1520)"><rect x={-200} y={-200} width={400} height={26} rx={8} fill="#FFFFFF" {...ink()} /><path d="M0 -174 V0 M-70 0 H70" stroke={INK} strokeWidth={12} />
      <ellipse cx={-60} cy={-214} rx={70} ry={16} fill="#FFFFFF" {...ink(3)} /><circle cx={-60} cy={-226} r={30} fill="#F28A3C" {...ink(3)} /><rect x={60} y={-290} width={44} height={80} rx={8} fill="#FFE27A" {...ink(3)} /></g>
    <Actor look="hero" pose={{ ...POSES.cheer, sit: true }} face="grin" x={300} y={1560} s={0.9} f={f} seed={15} />
    <g transform={`translate(800 1000) scale(${popS(f, enj)})`}><circle r={90} fill={GREEN} {...ink()} /><path d="M-40 0 L-10 30 L45 -35" stroke="#FFFFFF" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    <NoSign x={800} y={1000} r={0} k={0} />
    <Pill x={800} y={1150} text="ENJOY IT" k={popS(f, enj + 4)} />
  </Cam>
}
// s21 — "It's to make sure your lifestyle doesn't consume every increase in your income": the +$500 coin rolls toward the
//       LIFESTYLE balloon's pump; a lock + LIMIT tag lets only part through (a slice goes in, the rest is kept)
const S21: InkShot = ({ f }) => {
  const t0 = at('s21'), lock = at('s21', 6)
  const g = 0.75
  return <Cam x={540} y={1160} z={keyed(f, [[t0, 0.98], [lock, 1.04]])}>
    <Studio col="#FFF1F4" floor="#E8C2CC">
      <g transform="translate(760 1100)"><ellipse rx={200 * g} ry={230 * g} fill="#E5484D" {...ink()} />{T(0, 16, 'LIFESTYLE', 48, '#FFFFFF')}</g>
      <path d="M760 1270 V1500" stroke={INK} strokeWidth={8} />
      <g transform={`translate(${keyed(f, [[t0, 120], [lock, 400]], ease3)} 1440)`}>
        {/* # the +$500 coin split: one slice keeps rolling, the rest stays */}
        <Coin x={0} y={0} r={90} label="+500" />
        {f >= lock && <path d="M0 0 L90 0 A90 90 0 0 0 45 -78Z" fill="#FFFFFF" opacity={0.6} />}
      </g>
      {f >= lock && <g transform={`translate(${keyed(f, [[lock, 420], [lock + 30, 700]])} ${keyed(f, [[lock, 1430], [lock + 30, 1320]])})`}><Coin x={0} y={0} r={36} label="$" /></g>}
      <g transform={`translate(600 1440) scale(${popS(f, lock)})`}><rect x={-46} y={-30} width={92} height={80} rx={12} fill={C.gold} {...ink()} /><path d="M-28 -30 V-60 Q0 -100 28 -60 V-30" stroke={INK} strokeWidth={12} fill="none" /></g>
      <Actor look="hero" pose={POSES.point} face="smile" x={160} y={FEET} s={0.85} f={f} seed={16} />
    </Studio>
    <Tag x={540} y={880} text="NOT ALL OF IT" k={popS(f, at('s21', 8))} w={420} col="#3E8FE0" r={-4} />
  </Cam>
}
// s22 a — "Next time you get a raise, decide where that extra money goes": the new paycheck arrives; you hold it up
// s22 b — "…before you get used to spending it": phone POV: AUTO-TRANSFER toggle flips on: $250 → INVEST on payday
const S22a: InkShot = ({ f }) => {
  const t0 = at('s22'), dec = at('s22', 6)
  return <Cam x={keyed(f, [[t0, 480], [dec, 560]])} y={1160} z={keyed(f, [[t0, 1.0], [dec, 1.06]])}>
    <OfficeSet f={f}>
      <Desk x={760} y={1520} f={f} />
      <Actor look="hero" pose={f >= at('s22', 3) ? POSES.holdUp : POSES.idle} face="smile" x={360} y={FEET + 120} s={0.95} f={f} seed={17}
        held={(h) => f >= at('s22', 3) ? <Paycheck x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 40} s={0.8} label="+500" /> : null} />
    </OfficeSet>
    <Thought x={760} y={880} k={popS(f, dec)} w={420} h={240}>
      <g transform="translate(-90 0)"><rect x={-60} y={-60} width={120} height={120} rx={12} fill="#DDF1DC" {...ink(4)} />{T(0, 12, 'INVEST', 30, GREEN)}</g>
      <g transform="translate(90 0)"><rect x={-60} y={-60} width={120} height={120} rx={12} fill="#FCE3CF" {...ink(4)} />{T(0, 12, 'ENJOY', 30, '#C96A22')}</g>
    </Thought>
    <Mark x={360} y={880} k={popS(f, at('s22', 7))} ch="?" />
  </Cam>
}
const S22b: InkShot = ({ f }) => {
  const on = at('s22', 13)
  const k = clamp01((f - on) / 6)
  return <Cam x={540} y={1100} z={keyed(f, [[at('s22', 12), 1.04], [on + 10, 1.1]])}>
    <OfficeSet f={f} />
    <rect x={-500} y={0} width={2200} height={2400} fill="#FFFFFF" opacity={0.35} />
    <PhoneHand x={540} y={1100} sleeve={SLEEVE} skin={SKIN}>
      <Phone x={540} y={1100} s={1.25} title="MyBank">
        {T(-120, -170, 'Auto-transfer', 30, INK, 'start', 'Manrope')}
        <AppRow y={-90} label="Every payday" value="$250" />
        <AppRow y={-14} label="To" value="Invest" col={GREEN} />
        <g transform="translate(0 90)"><rect x={-130} y={-36} width={260} height={72} rx={14} fill="#F2F1EC" />{T(-110, 10, 'ON', 30, INK, 'start', 'Manrope')}
          <rect x={30} y={-22} width={90} height={44} rx={22} fill={k > 0.5 ? GREEN : '#B4BFCC'} {...ink(3)} /><circle cx={52 + 46 * k} cy={0} r={18} fill="#FFFFFF" {...ink(3)} /></g>
        <g transform={`translate(0 200) scale(${popS(f, on + 6)})`}><rect x={-120} y={-34} width={240} height={68} rx={34} fill={GREEN} {...ink(4)} />{T(0, 14, 'BEFORE YOU SPEND', 28, '#FFFFFF')}</g>
      </Phone>
    </PhoneHand>
    <Sparkles x={600} y={1190} f={f} at={on} spread={160} n={5} />
  </Cam>
}
// s23 — "earning more money and building wealth are two completely different things": a fork in the road, two signposts
const S23: InkShot = ({ f }) => {
  const t0 = at('s23')
  return <Cam x={540} y={keyed(f, [[t0, 1200], [at('s23', 11), 1140]])} z={keyed(f, [[t0, 0.94], [at('s23', 11), 1.02]])}>
    <Sky w={1800} h={1400} f={f} sunX={900} sunY={620} />
    <Hills w={1800} y={1200} />
    <rect x={-400} y={1300} width={1900} height={1000} fill="#9FD58E" {...ink()} />
    <path d="M540 2200 L460 1500 Q440 1360 200 1300 L120 1300 Q380 1380 400 1500 L380 2200Z" fill="#E8D6B0" {...ink(4)} />
    <path d="M560 2200 L640 1500 Q660 1360 900 1300 L980 1300 Q720 1380 700 1500 L720 2200Z" fill="#E8D6B0" {...ink(4)} />
    <g transform="translate(540 1560)"><path d="M0 0 V-420" stroke="#8A5A3A" strokeWidth={18} />
      <g transform={`rotate(-8) scale(${popS(f, at('s23', 1))})`}><path d="M-20 -420 H-330 L-370 -370 L-330 -320 H-20Z" fill="#FCE3CF" {...ink()} />{T(-190, -356, 'EARNING MORE', 38, '#C96A22')}</g>
      <g transform={`rotate(8) scale(${popS(f, at('s23', 5))})`}><path d="M20 -300 H340 L380 -250 L340 -200 H20Z" fill="#DDF1DC" {...ink()} />{T(190, -236, 'BUILDING WEALTH', 36, GREEN)}</g>
    </g>
    <Actor look="hero" pose={POSES.idle} face="neutral" x={540} y={1900} s={0.85} f={f} seed={18} lookDir={1} />
    <g transform={`translate(540 800) scale(${popS(f, at('s23', 9))})`}><circle r={80} fill="#FFFFFF" {...ink()} /><path d="M-40 -18 H40 M-40 18 H40" stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d="M22 -50 L-22 50" stroke={RED} strokeWidth={12} strokeLinecap="round" /></g>
  </Cam>
}
// s24 — "the biggest obstacle … is not how little you earn": a brick wall labelled HOW LITTLE YOU EARN between you and a
//       FREEDOM flag; on "not" the wall crumbles away
const S24: InkShot = ({ f }) => {
  const not = at('s24', 11)
  const fall = clamp01((f - not) / 20)
  return <Cam x={540} y={1160} z={keyed(f, [[at('s24'), 0.96], [not, 1.0], [not + 3, 1.08]], (t) => t)} sx={shake(f, not, 6).x}>
    <Sky w={1800} h={1400} f={f} sunX={860} sunY={700} />
    <Hills w={1800} y={1200} />
    <rect x={-400} y={1500} width={1900} height={900} fill="#9FD58E" {...ink()} />
    <g transform="translate(860 1500)"><path d="M0 0 V-420" stroke={INK} strokeWidth={10} /><path d={`M0 -420 L${180 + Math.sin(f / 5) * 10} -370 L0 -320Z`} fill={C.gold} {...ink()} />{T(80, -358, 'FREEDOM', 30)}</g>
    {Array.from({ length: 24 }, (_, i) => { const col = i % 4, row = Math.floor(i / 4), d = hash(i)
      return <rect key={i} x={430 + col * 70 + (row % 2) * 35 + fall * (d - 0.5) * 300} y={1100 + row * 66 + fall * fall * (600 + d * 400)} width={66} height={62} rx={4} fill="#C96A4A" opacity={1 - fall * 0.6} transform={`rotate(${fall * (d - 0.5) * 120} ${460 + col * 70} ${1130 + row * 66})`} {...ink(3)} /> })}
    <g opacity={1 - fall} transform="translate(590 1060)"><rect x={-200} y={-40} width={400} height={80} rx={10} fill="#FFFFFF" {...ink(4)} />{T(0, 16, 'HOW LITTLE YOU EARN', 32)}</g>
    <Actor look="hero" pose={f >= not ? POSES.point : POSES.idle} face={f >= not ? 'smile' : 'worried'} x={200} y={FEET} s={0.9} f={f} seed={19} />
    <Pill x={540} y={1760} text="NOT THIS" k={popS(f, not + 4)} />
  </Cam>
}
// s25 — "It's what you decide to do with extra money every single month": a 12-month grid fills with ✓ INVEST as a jar grows
const S25: InkShot = ({ f }) => {
  const t0 = at('s25')
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  const n = Math.min(12, Math.floor((f - at('s25', 3)) / 5) + 1)
  return <Cam x={540} y={1140} z={keyed(f, [[t0, 0.96], [at('s25', 11), 1.02]])}>
    <Studio col="#E6F4EA" floor="#B5DDBE">
      {months.map((m, i) => { const x = 220 + (i % 4) * 160, y = 760 + Math.floor(i / 4) * 200, on = i < n && f >= at('s25', 3)
        return <g key={m} transform={`translate(${x} ${y})`}><rect x={-70} y={-80} width={140} height={160} rx={12} fill="#FFFFFF" {...ink(4)} /><rect x={-70} y={-80} width={140} height={40} rx={12} fill={RED} />{T(0, -50, m, 26, '#FFFFFF')}
          {on && <g transform={`scale(${popS(f, at('s25', 3) + i * 5)})`}><path d="M-28 20 L-6 42 L32 -6" stroke={GREEN} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}</g> })}
      <g transform="translate(900 1500)"><path d="M-90 -260 H90 V-10 Q90 0 80 0 H-80 Q-90 0 -90 -10Z" fill="#E6F4FB" {...ink()} /><rect x={-80} y={-20 - 220 * n / 12} width={160} height={220 * n / 12 + 10} fill={C.gold} opacity={0.85} /><rect x={-100} y={-290} width={200} height={36} rx={8} fill="#B4BFCC" {...ink(4)} />{T(0, -120, 'INVEST', 34, GREEN)}</g>
      <Actor look="hero" pose={POSES.thumbs} face="grin" x={200} y={FEET + 120} s={0.8} f={f} seed={20} />
    </Studio>
    <Pill x={540} y={1440} text="EVERY MONTH" k={popS(f, at('s25', 9))} />
  </Cam>
}
// s26 — CTA (own scene, like money video): sunset balcony of the cosy apartment, FOLLOW button tapped → FOLLOWING ✓
const S26: InkShot = ({ f }) => {
  const t0 = at('s26'), tap = at('s26', 3)
  const tapped = f >= tap + 6
  return <Cam x={540} y={keyed(f, [[t0, 1180], [tap + 30, 1140]])} z={keyed(f, [[t0, 1.02], [tap + 30, 1.08]])}>
    <Sky w={1800} h={1400} f={f} sunX={860} sunY={980} />
    <rect x={-400} y={0} width={1900} height={1400} fill="#FFB27A" opacity={0.3} />
    <Hills w={1800} y={1220} />
    <rect x={-400} y={1480} width={1900} height={900} fill="#9FD58E" {...ink()} />
    <Building x={880} y={1500} f={f} />
    <Bunting x1={-100} x2={1200} y={620} f={f} />
    <Actor look="hero" pose={poseAt(f, [[t0, 'wave'], [at('s26', 2), 'point']])} face="grin" x={240} y={FEET + 40} s={1.0} f={f} seed={21} />
    <g transform={`translate(640 1250) scale(${popS(f, at('s26', 1)) * (f >= tap && f < tap + 6 ? 0.92 : 1)})`}>
      <rect x={-230} y={-80} width={460} height={160} rx={80} fill={tapped ? '#FFFFFF' : RED} {...ink()} />
      {T(0, 28, tapped ? 'FOLLOWING ✓' : 'FOLLOW', tapped ? 66 : 84, tapped ? INK : '#FFFFFF')}
    </g>
    {f >= tap - 8 && f < tap + 16 && <g transform={`translate(${720 + clamp01((tap - f) / 8) * 120} ${1340 + clamp01((tap - f) / 8) * 160})`}><ellipse rx={40} ry={56} fill={SKIN} {...ink(5)} /></g>}
    <Sparkles x={640} y={1250} f={f} at={tap + 6} spread={240} n={8} />
    {tapped && Array.from({ length: 8 }, (_, i) => { const t = clamp01((f - tap - 6) / 22), a = (i / 8) * Math.PI * 2
      return <g key={i} opacity={1 - t}><Coin x={640 + Math.cos(a) * 320 * t} y={1250 + Math.sin(a) * 220 * t - 60 * t} r={24} /></g> })}
  </Cam>
}

// ============================================================ HUD overlay wrapper: every shot gets the tracker chip
const withHud = (S: InkShot): InkShot => (p) => <g><S {...p} /><Hud f={p.f} /></g>

// ============================================================ the cut list + sound
const SHOTS: [number, InkShot][] = ([
  [0, S1], [at('s2'), S2], [at('s3'), S3], [at('s4'), S4a], [at('s4', 4), S4b], [at('s5'), S5], [at('s6'), S6],
  [at('s7'), S7], [at('s8'), S8], [at('s9'), S9], [at('s10'), S10], [at('s11'), S11], [at('s12'), S12], [at('s13'), S13],
  [at('s14'), S14], [at('s15'), S15], [at('s16'), S16], [at('s17'), S17], [at('s18'), S18], [at('s19'), S19],
  [at('s20'), S20], [at('s21'), S21], [at('s22'), S22a], [at('s22', 12), S22b], [at('s23'), S23], [at('s24'), S24],
  [at('s25'), S25], [at('s26'), S26],
] as [number, InkShot][]).map(([fr, S]) => [fr, withHud(S)])
type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [at('s1', 3), 'swish', 0.3], [at('s1', 4), 'impact', 0.45], [at('s1', 4) + 2, 'chime', 0.45],
  [at('s2'), 'swish', 0.3], [at('s2', 1), 'pop', 0.3], [at('s2', 3), 'pop', 0.3], [at('s2', 5), 'tick', 0.3], [at('s2', 5) + 6, 'tick', 0.3], [at('s2', 5) + 10, 'ding', 0.45],
  [at('s3'), 'whoosh', 0.3], [at('s3', 2), 'softpop', 0.35], [at('s3', 5), 'swish', 0.35],
  [at('s4') - 2, 'whoosh', 0.45], ...Array.from({ length: 5 }, (_, i): Sfx => [at('s4') + i * 5, 'flutter', 0.25]), [at('s4', 1), 'impact', 0.4],
  [at('s4', 4), 'swish', 0.3], [at('s4', 5), 'coin', 0.25], [at('s4', 9), 'thud', 0.5],
  [at('s5'), 'swish', 0.3], [at('s5', 2), 'pop', 0.35], ...[0, 1, 2, 3].map((i): Sfx => [at('s5', 4) + i * 6, 'pop', 0.3]), [at('s5', 8), 'impact', 0.35],
  [at('s6'), 'glitch', 0.45], [at('s6') + 6, 'pop', 0.35],
  [at('s7'), 'whoosh', 0.3], [at('s7', 4), 'pop', 0.4], [at('s7', 9), 'thud', 0.4],
  [at('s8'), 'swish', 0.3], [at('s8', 5), 'pop', 0.35], [at('s8', 7), 'cash', 0.45], [at('s8', 12), 'softpop', 0.35],
  [at('s9'), 'whoosh', 0.3], [at('s9', 3), 'swish', 0.4], [at('s9', 3) + 10, 'pop', 0.3], [at('s9', 5), 'crack', 0.4],
  [at('s10'), 'swish', 0.3], [at('s10', 2), 'thump', 0.3], [at('s10', 2) + 3, 'thump', 0.3], [at('s10', 6), 'thump', 0.35], [at('s10', 6) + 3, 'thump', 0.35], [at('s10', 6) + 6, 'thump', 0.35], [at('s10', 6) + 9, 'thump', 0.35],
  [at('s11'), 'swish', 0.3], [at('s11', 5), 'click', 0.5], [at('s11', 5) + 4, 'ding', 0.4],
  [at('s12'), 'whoosh', 0.3], ...[0, 1, 2, 3].map((i): Sfx => [at('s12') + i * 6, 'pop', 0.3]), [at('s12', 7), 'softpop', 0.35],
  [at('s13'), 'swish', 0.3], ...[0, 1, 2, 3].map((i): Sfx => [at('s13', 1) + i * 3, 'pop', 0.3]), [at('s13', 4), 'impact', 0.4], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s13', 4) + i * 6, 'coin', 0.2]),
  [at('s14'), 'whoosh', 0.3], [at('s14', 5), 'impact', 0.5], [at('s14', 5) + 4, 'thud', 0.4],
  [at('s15'), 'swish', 0.3], [at('s15', 6), 'pop', 0.4],
  [at('s16'), 'swish', 0.3], [at('s16', 5), 'tick', 0.4], [at('s16', 8), 'tick', 0.4],
  [at('s17'), 'whoosh', 0.3], [at('s17', 3), 'pop', 0.35], [at('s17', 6), 'pop', 0.35], [at('s17', 8), 'pop', 0.35],
  [at('s18'), 'swish', 0.3], ...[0, 1, 2, 3].map((i): Sfx => [at('s18') + i * 6, 'tick', 0.25]), [at('s18', 4), 'thud', 0.45],
  [at('s19'), 'whoosh', 0.3], [at('s19', 8), 'impact', 0.5],
  [at('s20'), 'swish', 0.3], [at('s20', 5), 'chime', 0.45],
  [at('s21'), 'swish', 0.3], [at('s21', 6), 'click', 0.45], [at('s21', 8), 'pop', 0.35],
  [at('s22'), 'whoosh', 0.3], [at('s22', 3), 'swish', 0.3], [at('s22', 6), 'softpop', 0.35],
  [at('s22', 12), 'swish', 0.3], [at('s22', 13), 'click', 0.5], [at('s22', 13) + 6, 'ding', 0.45],
  [at('s23'), 'whoosh', 0.3], [at('s23', 1), 'pop', 0.35], [at('s23', 5), 'pop', 0.35], [at('s23', 9), 'impact', 0.4],
  [at('s24'), 'swish', 0.3], [at('s24', 11), 'crack', 0.5], [at('s24', 11) + 6, 'thud', 0.4],
  [at('s25'), 'whoosh', 0.3], ...Array.from({ length: 12 }, (_, i): Sfx => [at('s25', 3) + i * 5, 'tick', 0.2]), [at('s25', 9), 'pop', 0.35],
  [at('s26'), 'whoosh', 0.35], [at('s26', 1), 'pop', 0.45], [at('s26', 3), 'click', 0.5], [at('s26', 3) + 6, 'ding', 0.5], [at('s26', 3) + 8, 'cash', 0.4],
]

export const InkRaise = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at('s4'), at('s14')],
})
void Tree; void House; void PovHands; void MoneyRain; void NoSign; void SpeedLines; void hash; void Sparkles
