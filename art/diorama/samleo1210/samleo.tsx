// ============================================================
// "Same Paycheck, One Bought a Truck" (job 20261210-2012), 9:16 reel, ~69 s. Sam (look 'buyer') vs Leo (look 'hero').
// Built like owner ref4 (research/references/viral_short/owner_refs/ref4/NOTES.md): a few BUSY, detailed sets that
// come back; the life comes from acting on every phrase + a background that never stops (traffic, walkers,
// birds, window people); things pop on the spoken word. Cinematic: camera pushes, low angles, warm grade.
// ============================================================
import React from 'react'
import { clamp01, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, LightPool } from '../story/kit'
import { Sparkle } from '../goals25/props'
import { P, beat, S, pop, spring } from '../goals25/kit'
import { BB, INK, GOLD, GREEN, Confetti } from '../invest1208/props'
import { Showroom, Truck } from '../truck1209/truck'

const FL = 1500            // # feet line on the street sets
const RED = '#E5484D', SKY = '#8FD3FF'
const ease = (f: number, a: number, d: number) => clamp01((f - a) / d)
const wrap = (v: number, w: number) => ((v % w) + w) % w
// # walk cycle counted from the moment the walk starts (a cued walk, not endless background motion)
const walkStep = (t: number) => (Math.floor(t / 8) % 2 ? 'walkA' : 'walkB')


// # alive acting (ref4): between the cued poses, calm poses keep moving with small gestures every ~0.7 s,
// # all timed from the cue keys (never from an endless clock), so nobody freezes on screen
const CALM = new Set(['idle', 'present', 'talk', 'confident', 'relax', 'lookFar', 'offer', 'read', 'thumbsUp', 'stop'])
const GEST = ['talk', 'nodA', 'explain', 'present', 'nodB', 'point', 'confident']
type K = [number, string, string]
const act2 = (f: number, keys: K[], seed = 0, every = 21) => {
  const out: K[] = []
  keys.forEach((k, i) => {
    out.push(k)
    if (!CALM.has(k[1])) return
    const next = keys[i + 1]?.[0] ?? k[0] + 120
    let j = 0
    for (let t = k[0] + every; t < next - 10; t += every, j++) out.push([t, j % 2 ? k[1] : GEST[(i + j + seed) % GEST.length], k[2]])
  })
  return act(f, out as Parameters<typeof act>[1])
}

// ------------------------------------------------------------ background life (linear, never-ending, no sway)
// # a small car driving across the street; dir 1 = left→right
const Car: React.FC<{ x: number; y: number; col: string; s?: number; dir?: number }> = ({ x, y, col, s = 1, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <path d="M-150 -30 L-150 -80 Q-140 -100 -110 -100 L-70 -150 H60 L110 -100 H140 Q160 -98 160 -70 V-30 Z" fill={col} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-60 -140 H50 L90 -102 H-90 Z" fill={SKY} stroke={INK} strokeWidth={4} />
    <path d="M-10 -140 V-102" stroke={INK} strokeWidth={4} />
    <rect x={140} y={-88} width={18} height={14} rx={4} fill="#FFE07A" stroke={INK} strokeWidth={3} />
    {[-90, 100].map((wx) => <g key={wx}><circle cx={wx} cy={-28} r={30} fill="#22252D" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-28} r={13} fill="#C8D0DA" /></g>)}
  </g>
)
const Traffic: React.FC<{ f: number; y: number; s?: number }> = ({ f, y, s = 1 }) => <g>
  <Car x={wrap(f * 14, 1600) - 260} y={y} col="#F2B33D" s={s} />
  <Car x={wrap(f * 11 + 800, 1600) - 260} y={y} col="#5DA9E9" s={s} />
  <Car x={1340 - wrap(f * 16 + 300, 1600)} y={y + 70} col="#7BC67E" s={s * 1.05} dir={-1} />
</g>
// # a few birds crossing the sky
const Birds: React.FC<{ f: number; y: number }> = ({ f, y }) => <g>{[0, 1, 2].map((i) => {
  const x = wrap(f * 4 + i * 70, 1500) - 200, flap = Math.floor((f + i * 3) / 5) % 2
  return <path key={i} d={`M${x - 16} ${y + i * 18} q8 ${flap ? -10 : 6} 16 0 q8 ${flap ? -10 : 6} 16 0`} stroke={INK} strokeWidth={4} fill="none" />
})}</g>
// # a walking extra: steps between walkA/walkB as they cross
const Walker: React.FC<{ f: number; who: string; x0: number; speed: number; y: number; s: number; seed: number }> = ({ f, who, x0, speed, y, s, seed }) => {
  const x = wrap(x0 + f * speed, 1500) - 210
  const pose = act(0, [[0, Math.floor((f + seed) / 9) % 2 ? 'walkA' : 'walkB', 'smiling']])
  return <Cast who={who} pose={pose} at={P(x, y, s)} f={f} flip={speed < 0} seed={seed} />
}

// ------------------------------------------------------------ SET: the office street (morning)
export const Office: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="sl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC4F4" /><stop offset="1" stopColor="#FFE6C2" /></linearGradient>
      <linearGradient id="sl-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#BFE6FF" /><stop offset="1" stopColor="#6FA8D8" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#sl-sky)" />
    <circle cx={880} cy={240} r={90} fill="#FFE9A0" opacity={0.9} />
    {/* # far skyline */}
    {[[0, 520, 140], [130, 440, 120], [240, 560, 160], [790, 470, 130], [910, 400, 170]].map(([x, y, w], i) =>
      <rect key={i} x={x} y={y} width={w} height={900} fill="#A9C6E2" opacity={0.7} />)}
    <Birds f={f} y={330} />
    {/* # far road BEHIND the building: cars are small because they are far away (seen in the gaps beside it) */}
    <rect x={0} y={1330} width={1080} height={130} fill="#7A8090" />
    <rect x={0} y={1392} width={1080} height={6} fill="#F2D36B" opacity={0.8} />
    <Traffic f={f} y={1385} s={0.3} />
    {/* # the office building */}
    <rect x={170} y={430} width={740} height={1080} fill="#F1E3CF" stroke={INK} strokeWidth={8} />
    <rect x={170} y={430} width={740} height={40} fill="#D9C2A2" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, k) => {
      const x = 210 + k * 140, y = 510 + r * 170
      const lit = (r * 5 + k) % 3 === 0
      // # tiny office workers pass behind some windows (they slide across, then wrap)
      const px = wrap(f * (1 + ((r + k) % 3)) + k * 40, 160) - 20
      return <g key={`${r}-${k}`}>
        <rect x={x} y={y} width={110} height={130} fill="url(#sl-glass)" stroke={INK} strokeWidth={5} />
        {lit && <g clipPath={undefined}><circle cx={x + Math.min(100, Math.max(10, px))} cy={y + 70} r={14} fill="#2D3A55" opacity={0.55} /><rect x={x + Math.min(100, Math.max(10, px)) - 14} y={y + 84} width={28} height={46} rx={10} fill="#2D3A55" opacity={0.55} /></g>}
        <path d={`M${x + 12} ${y + 14} L${x + 40} ${y + 14} L${x + 12} ${y + 50} Z`} fill="#FFFFFF" opacity={0.5} />
      </g>
    }))}
    {/* # entrance + awning + sign */}
    <rect x={410} y={1210} width={260} height={300} fill="#5A6E86" stroke={INK} strokeWidth={7} />
    <rect x={430} y={1240} width={105} height={270} fill="url(#sl-glass)" stroke={INK} strokeWidth={5} />
    <rect x={545} y={1240} width={105} height={270} fill="url(#sl-glass)" stroke={INK} strokeWidth={5} />
    <path d="M370 1210 H710 L680 1150 H400 Z" fill={RED} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={404 + i * 50} y={1152} width={25} height={56} fill="#FFFFFF" opacity={0.5} />)}
    <rect x={430} y={1080} width={220} height={60} rx={10} fill="#24365E" stroke={INK} strokeWidth={5} />
    <text x={540} y={1124} textAnchor="middle" fill="#FFE27A" style={BB(40, 3)}>MAPLE & CO.</text>
    {/* # planters with round trees */}
    {[260, 820].map((x) => <g key={x}>
      <rect x={x - 50} y={1420} width={100} height={80} fill="#C98A54" stroke={INK} strokeWidth={6} />
      <rect x={x - 8} y={1300} width={16} height={130} fill="#8A5A2A" />
      <circle cx={x} cy={1280} r={90} fill="#6CC26A" stroke={INK} strokeWidth={6} /><circle cx={x - 30} cy={1250} r={36} fill="#8DDB7E" />
    </g>)}
    {/* # a paved plaza in front of the building (no road in front: cars never cover people) */}
    <rect x={0} y={1500} width={1080} height={420} fill="#E4DDD2" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={1560 + i * 70} width={1080} height={4} fill="#CFC6B8" />)}
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${540 + (i - 4.5) * 90} 1500 L${540 + (i - 4.5) * 260} 1920`} stroke="#CFC6B8" strokeWidth={4} />)}
    {[150, 930].map((x) => <g key={x}><rect x={x - 14} y={1600} width={28} height={70} rx={10} fill="#5B6270" stroke={INK} strokeWidth={4} /></g>)}
    {/* # street lamp + bench */}
    <rect x={60} y={1080} width={14} height={420} fill="#3B4252" /><circle cx={67} cy={1074} r={26} fill="#FFE9A0" stroke={INK} strokeWidth={5} />
    <rect x={930} y={1440} width={130} height={18} rx={6} fill="#C98A54" stroke={INK} strokeWidth={4} /><rect x={940} y={1458} width={10} height={42} fill={INK} /><rect x={1040} y={1458} width={10} height={42} fill={INK} />
  </g>
)

// # a "$40,000 / YEAR" badge that pops over a head
const Badge: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-150} y={-56} width={300} height={112} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <text x={0} y={2} textAnchor="middle" fill={GREEN} style={BB(62, 1)}>$40,000</text>
    <text x={0} y={42} textAnchor="middle" fill={INK} style={BB(30, 3)}>A YEAR</text>
  </g>
)
// # a pay envelope
const Envelope: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-44} width={140} height={88} rx={8} fill="#FFF6DD" stroke={INK} strokeWidth={5} />
    <path d="M-70 -44 L0 8 L70 -44" fill="none" stroke={INK} strokeWidth={5} />
    <rect x={-30} y={14} width={60} height={22} rx={4} fill={GREEN} stroke={INK} strokeWidth={3} />
    <text x={0} y={32} textAnchor="middle" fill="#FFFFFF" style={BB(18, 1)}>PAY</text>
  </g>
)

// ============================================================ HOOK (s1–s3)
const SlHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), same = c('s1:same'), forty = c('s1:forty'), year = c('s1:year')
  const s2 = c('s2'), nothing = c('s2:nothing'), other = c('s2:other'), hundred = c('s2:hundred')
  const s3 = c('s3'), came = c('s3:came'), first = c('s3:first'), payday = c('s3:payday')
  const shot = cut(f, [[s1, 'office'], [s2, 'later'], [s3, 'pay']])

  if (shot === 'later') {
    // # SEVEN YEARS LATER: dusk, two backlit figures, faces hidden behind "?" — which one is rich?
    const k1 = pop(f, nothing, 12), k2 = spring(f, hundred, 16)
    return <Shot cam={{ x: 540, y: lerp(1000, 960, ease(f, s2, 60)), z: lerp(1.0, 1.08, ease(f, s2, 80)) }}>
      <defs><linearGradient id="sl-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2B2F6B" /><stop offset="0.6" stopColor="#E0705A" /><stop offset="1" stopColor="#FFC27A" /></linearGradient></defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#sl-dusk)" />
      {/* # calendar pages flying off (seven years pass) */}
      {Array.from({ length: 7 }, (_, i) => { const u = ease(f, s2 + i * 3, 18); return u > 0 && u < 1 && <g key={i} transform={`translate(${540 + u * (i % 2 ? 600 : -600)} ${420 - u * 300}) rotate(${u * (i % 2 ? 60 : -60)})`} opacity={1 - u}>
        <rect x={-80} y={-90} width={160} height={180} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-80} y={-90} width={160} height={46} fill={RED} stroke={INK} strokeWidth={5} />
        <text x={0} y={60} textAnchor="middle" fill={INK} style={BB(70)}>{2027 + i}</text></g> })}
      <rect x={0} y={1440} width={1080} height={480} fill="#2A2342" />
      <Rays id="sl-lr" x={760} y={200} angle={20} n={5} color="#FFE7A8" o={0.25} />
      {/* # left: nothing saved — grey cloud, empty wallet */}
      <g opacity={0.92}><Cast who="buyer" pose={act2(f, [[s2, 'idle', 'neutral'], [nothing, 'emptyPockets', 'worried']])} at={P(300, 1460, 1.0)} f={f} seed={5} shadow={false} /></g>
      {k1 > 0 && <g transform={`translate(250 600) scale(${1.15 * k1})`}>
        <ellipse cx={0} cy={0} rx={150} ry={70} fill="#8D95A8" stroke={INK} strokeWidth={6} /><ellipse cx={-70} cy={-30} rx={80} ry={60} fill="#8D95A8" stroke={INK} strokeWidth={6} /><ellipse cx={70} cy={-36} rx={90} ry={64} fill="#8D95A8" stroke={INK} strokeWidth={6} />
        {[-80, -30, 20, 70].map((d, i) => <path key={i} d={`M${d} ${80 + wrap(f * 4 + i * 13, 50)} l-8 22`} stroke="#9CC8F0" strokeWidth={7} strokeLinecap="round" />)}
        <text x={0} y={-150} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(70)}>$0 SAVED</text>
      </g>}
      {/* # right: over $100,000 — gold glow, cash tower */}
      <LightPool id="sl-gl" x={780} y={1100} rx={360} ry={520} color="#FFD76A" o={0.5 * ease(f, hundred, 14)} />
      <Cast who="hero" pose={act2(f, [[s2, 'idle', 'neutral'], [other, 'lookFar', 'neutral'], [hundred, 'celebrate', 'smiling']])} at={P(780, 1460, 1.0)} f={f} seed={8} shadow={false} />
      {k2 > 0 && <g transform={`translate(800 640) scale(${0.85 * k2})`}>
        <rect x={-230} y={-70} width={460} height={140} rx={28} fill={GOLD} stroke={INK} strokeWidth={8} />
        <text x={0} y={34} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={8} paintOrder="stroke" style={BB(96)}>$100,000+</text>
      </g>}
      <Sparkle x={780} y={900} k={ease(f, hundred, 20)} r={200} />
      {/* # "?" over both heads: we don't say who */}
      {[300, 780].map((x, i) => <text key={x} x={x} y={800} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={9} paintOrder="stroke" style={BB(150)} opacity={pop(f, s2 + 6, 10)} transform={`rotate(${i ? 8 : -8} ${x} 820) translate(0 0)`}>?</text>)}
      <Grade id="sl-g2" tint="#FF9A5A" tintO={0.08} vig={0.45} />
    </Shot>
  }

  // # office street: s1 wide, s3 pushes in on the two for payday
  const push = ease(f, s3, 40)
  const cam = shot === 'pay' ? { x: 540, y: lerp(1100, 1180, push), z: lerp(1.0, 1.15, push) } : { x: 540, y: lerp(980, 1060, ease(f, s1, 90)), z: lerp(1.0, 1.06, ease(f, s1, 120)) }
  // # Sam walks in from the left, Leo from the right, both stop at the boss; handshake on "same"
  const inA = ease(f, s1, 26)
  const samX = shot === 'pay' ? 300 : lerp(-120, 250, inA), leoX = shot === 'pay' ? 780 : lerp(1200, 830, inA)
  const samPose = shot === 'pay'
    ? act2(f, [[s3, 'idle', 'smiling'], [payday, 'receive', 'smiling'], [payday + 14, 'celebrate', 'smiling']])
    : act2(f, [[s1, walkStep(f - s1), 'smiling'], [s1 + 26, 'handshake', 'smiling'], [forty, 'thumbsUp', 'smiling']])
  const leoPose = shot === 'pay'
    ? act2(f, [[s3, 'idle', 'smiling'], [payday, 'receive', 'smiling'], [payday + 14, 'fistPump', 'smiling']])
    : act2(f, [[s1, walkStep(f - s1), 'smiling'], [same, 'handshake', 'smiling'], [forty, 'thumbsUp', 'smiling']])
  const bossPose = act2(f, [[s1, 'waveA', 'smiling'], [s1 + 26, 'handshake', 'smiling'], [same, 'present', 'smiling'], [s3, 'offer', 'smiling']])
  return <Shot cam={cam}>
    <Office f={f} />
    <Walker f={f} who="worker" x0={100} speed={3.2} y={1470} s={0.7} seed={2} />
    <Walker f={f} who="investor" x0={900} speed={-2.6} y={1480} s={0.72} seed={4} />
    <Rays id="sl-r1" x={880} y={200} angle={24} n={4} o={0.18} />
    <Cast who="owner" pose={bossPose} at={P(540, 1490, 0.9)} f={f} seed={1} />
    <Cast who="buyer" pose={samPose} at={P(samX, FL + 20, 0.95)} f={f} seed={5} />
    <Cast who="hero" pose={leoPose} at={P(leoX, FL + 20, 0.95)} f={f} flip seed={8} />
    {/* # name tags fly in with the names */}
    {shot === 'office' && <g>
      {[[samX, 'SAM', c('s1:sam')], [leoX, 'LEO', c('s1:leo')]].map(([x, n, at]) => { const k = pop(f, at as number, 8)
        return k > 0 && <g key={n as string} transform={`translate(${x as number} 900) scale(${k})`}><rect x={-80} y={-40} width={160} height={80} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={0} y={20} textAnchor="middle" fill={INK} style={BB(56, 2)}>{n as string}</text></g> })}
      <Badge x={samX} y={770} k={spring(f, forty, 14)} /><Badge x={leoX} y={770} k={spring(f, forty + 4, 14)} />
    </g>}
    {/* # payday: envelopes drop from the boss into both hands, coins sparkle */}
    {shot === 'pay' && <g>
      {[[samX + 90, 0], [leoX - 90, 4]].map(([x, d], i) => { const u = ease(f, payday + d, 14)
        return u > 0 && <Envelope key={i} x={lerp(540, x, u)} y={lerp(1000, 1160, u) - Math.sin(u * Math.PI) * 120} s={1} r={lerp(-20, 0, u)} /> })}
      <Sparkle x={540} y={1060} k={ease(f, payday + 10, 20)} r={170} />
      {/* # a "DAY 1" desk calendar on "first" */}
      {pop(f, first, 10) > 0 && <g transform={`translate(540 740) scale(${spring(f, first, 14)})`}>
        <rect x={-110} y={-100} width={220} height={200} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><rect x={-110} y={-100} width={220} height={60} fill={RED} stroke={INK} strokeWidth={7} />
        <text x={0} y={-56} textAnchor="middle" fill="#FFFFFF" style={BB(42, 2)}>PAYDAY</text><text x={0} y={70} textAnchor="middle" fill={INK} style={BB(110)}>1</text></g>}
    </g>}
    <Grade id="sl-g1" tint="#FFB86A" tintO={0.06} vig={0.3} />
  </Shot>
}

// ------------------------------------------------------------ shared props for the main story
// # a big red stamp-style number that slams in
const Slam: React.FC<{ x: number; y: number; k: number; t: string; sub?: string; col?: string; size?: number; r?: number }> = ({ x, y, k, t, sub, col = RED, size = 120, r = -4 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <text x={0} y={0} textAnchor="middle" fill={col} stroke="#FFFFFF" strokeWidth={14} paintOrder="stroke" style={BB(size)}>{t}</text>
    {sub && <text x={0} y={size * 0.5} textAnchor="middle" fill={INK} stroke="#FFFFFF" strokeWidth={8} paintOrder="stroke" style={BB(size * 0.38, 2)}>{sub}</text>}
  </g>
)
// # Leo's beat-up little car (dent, rust, mismatched door), optional sticky note on the windshield
export const OldCar: React.FC<{ x: number; y: number; s?: number; note?: number }> = ({ x, y, s = 1, note = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260 -60 L-260 -150 Q-250 -180 -200 -184 L-130 -290 H120 L200 -184 H240 Q280 -180 280 -130 V-60 Z" fill="#B9A36A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-110 -270 H100 L160 -190 H-170 Z" fill={SKY} stroke={INK} strokeWidth={6} />
    <path d="M-10 -270 V-190" stroke={INK} strokeWidth={6} />
    <rect x={-10} y={-184} width={170} height={120} fill="#8FB0C8" stroke={INK} strokeWidth={6} />
    {[[-200, -110, 26], [210, -100, 20], [-60, -90, 16]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#A0612E" opacity={0.7} />)}
    <path d="M60 -150 q20 16 0 34" stroke={INK} strokeWidth={5} fill="none" />
    <rect x={250} y={-150} width={26} height={22} rx={5} fill="#FFE07A" stroke={INK} strokeWidth={4} />
    {[-160, 170].map((wx) => <g key={wx}><circle cx={wx} cy={-50} r={62} fill="#22252D" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-50} r={26} fill="#8C949E" /></g>)}
    {note > 0 && <g transform={`translate(40 -232) rotate(-8) scale(${note})`}>
      <rect x={-64} y={-50} width={128} height={100} fill="#FFE96A" stroke={INK} strokeWidth={4} />
      <text x={0} y={-8} textAnchor="middle" fill={INK} style={BB(24, 1)}>NICE CAR,</text><text x={0} y={28} textAnchor="middle" fill={INK} style={BB(28, 1)}>GRANDPA</text></g>}
  </g>
)
// # the index fund jar: a glass jar full of tiny company buildings, fill 0..1
const FundJar: React.FC<{ id: string; x: number; y: number; s?: number; fill: number; glow?: number }> = ({ id, x, y, s = 1, fill, glow = 0 }) => {
  const top = lerp(150, -180, clamp01(fill))
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <LightPool id={`${id}-g`} x={0} y={0} rx={300} ry={300} color="#FFE27A" o={0.5 * glow} />
    <rect x={-170} y={-240} width={340} height={420} rx={60} fill="#E8F6FF" opacity={0.55} stroke={INK} strokeWidth={8} />
    <clipPath id={`${id}-c`}><rect x={-160} y={-230} width={320} height={400} rx={54} /></clipPath>
    <g clipPath={`url(#${id}-c)`}>
      <rect x={-170} y={top} width={340} height={420} fill="#BFE7C4" />
      {Array.from({ length: 14 }, (_, i) => { const bx = -140 + (i % 7) * 42, h = 40 + ((i * 37) % 60), by = i < 7 ? 170 : 100
        return by - h > top - 20 && <g key={i}><rect x={bx} y={by - h} width={34} height={h} fill={['#5DA9E9', '#F2B33D', '#7BC67E', '#E5484D', '#8A5AD8'][i % 5]} stroke={INK} strokeWidth={3} />
          <rect x={bx + 8} y={by - h + 8} width={8} height={8} fill="#FFFFFF" opacity={0.7} /></g> })}
    </g>
    <rect x={-130} y={-290} width={260} height={56} rx={14} fill="#C98A54" stroke={INK} strokeWidth={7} />
    <rect x={-120} y={-60} width={240} height={64} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text x={0} y={-16} textAnchor="middle" fill={INK} style={BB(40, 2)}>INDEX FUND</text>
  </g>
}
// # a dollar bill
const Bill: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-30} width={120} height={60} rx={6} fill="#8FD49A" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={0} r={18} fill="#BDE8C2" stroke={INK} strokeWidth={3} />
    <text x={0} y={9} textAnchor="middle" fill="#2E7A44" style={BB(26)}>$</text>
  </g>
)
// # a kitchen (warm = Leo, cold = Sam) for the split screen and the reveal
const Kitchen: React.FC<{ x: number; w: number; warm: boolean; id: string }> = ({ x, w, warm, id }) => (
  <g>
    <rect x={x} y={0} width={w} height={1920} fill={warm ? '#FFE3BF' : '#B8BED0'} />
    <rect x={x + 60} y={420} width={w - 120} height={300} rx={10} fill={warm ? '#7CC8FF' : '#2B3358'} stroke={INK} strokeWidth={7} />
    {!warm && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x + 90 + (i * 53) % (w - 180)} cy={450 + (i * 29) % 160} r={3} fill="#FFFFFF" />)}
    {warm && <circle cx={x + w - 130} cy={500} r={40} fill="#FFE07A" />}
    <path d={`M${x + w / 2} 420 V720 M${x + 60} 570 H${x + w - 60}`} stroke={INK} strokeWidth={6} />
    {/* # shelf with jars + hanging lamp */}
    <rect x={x + 70} y={820} width={w - 140} height={16} fill={warm ? '#B9763A' : '#5C5F70'} stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((i) => <rect key={i} x={x + 100 + i * 70} y={760} width={46} height={60} rx={8} fill={['#F2B33D', '#7BC67E', '#E5484D'][i]} stroke={INK} strokeWidth={4} opacity={warm ? 1 : 0.5} />)}
    <path d={`M${x + w - 160} 0 V230`} stroke={INK} strokeWidth={4} /><path d={`M${x + w - 210} 270 Q${x + w - 160} 200 ${x + w - 110} 270 Z`} fill={warm ? '#FFC94D' : '#8D95A8'} stroke={INK} strokeWidth={5} />
    <rect x={x} y={1180} width={w} height={740} fill={warm ? '#D9A066' : '#7C7F92'} />
    <rect x={x + 40} y={1150} width={w - 80} height={40} rx={8} fill={warm ? '#B9763A' : '#5C5F70'} stroke={INK} strokeWidth={6} />
    <LightPool id={id} x={x + w / 2} y={900} rx={w * 0.6} ry={500} color={warm ? '#FFD98A' : '#9FB2FF'} o={warm ? 0.45 : 0.2} />
  </g>
)

// ------------------------------------------------------------ SET: premium showroom (dim = the trade-in visit, years later)
const Showroom2: React.FC<{ f: number; dim?: number }> = ({ f, dim = 0 }) => (
  <g>
    <defs>
      <linearGradient id="ps-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E222C" /><stop offset="1" stopColor="#353B4A" /></linearGradient>
      <linearGradient id="ps-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4B5262" /><stop offset="1" stopColor="#1B1E26" /></linearGradient>
      <linearGradient id="ps-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3D0" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF3D0" stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1140} fill="url(#ps-wall)" />
    {/* # wood slat feature wall + glowing brand sign */}
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={i * 50} y={180} width={34} height={560} fill="#6A4A32" opacity={0.55} />)}
    <LightPool id="ps-sg" x={540} y={330} rx={480} ry={160} color="#FFD57A" o={0.5 * (1 - dim)} />
    <text x={540} y={360} textAnchor="middle" fill="#FFD57A" stroke="#7A5A20" strokeWidth={4} paintOrder="stroke" style={BB(96, 8)}>PREMIER MOTORS</text>
    <rect x={260} y={400} width={560} height={6} rx={3} fill="#FFD57A" opacity={0.8} />
    {/* # back row: two more cars on lit platforms (further back = smaller) */}
    {[[230, '#2E6FD6'], [850, '#F2F2F2']].map(([x, col], i) => <g key={i}>
      <ellipse cx={x as number} cy={1110} rx={240} ry={34} fill="#5A6172" stroke={INK} strokeWidth={4} />
      <Car x={x as number} y={1100} col={col as string} s={1.25} dir={i ? -1 : 1} />
    </g>)}
    {/* # reception desk + plants */}
    <rect x={470} y={960} width={150} height={140} rx={10} fill="#E9E4DC" stroke={INK} strokeWidth={5} />
    <rect x={460} y={950} width={170} height={20} rx={6} fill="#C9A06A" stroke={INK} strokeWidth={4} />
    {[40, 1040].map((x) => <g key={x}><rect x={x - 30} y={1040} width={60} height={70} fill="#2B2F3A" stroke={INK} strokeWidth={4} />
      {[-30, 0, 30].map((d, i) => <ellipse key={i} cx={x + d} cy={1000 - (i % 2) * 30} rx={26} ry={56} fill="#3E9A52" stroke={INK} strokeWidth={4} transform={`rotate(${d} ${x + d} 1040)`} />)}</g>)}
    {/* # glossy floor with reflections */}
    <rect x={0} y={1140} width={1080} height={780} fill="url(#ps-floor)" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={1180 + i * i * 16} width={1080} height={3} fill="#FFFFFF" opacity={0.08} />)}
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${540 + (i - 4) * 120} 1140 L${540 + (i - 4) * 420} 1920`} stroke="#FFFFFF" strokeOpacity={0.07} strokeWidth={3} />)}
    {/* # ceiling spotlights + light cones */}
    {[200, 540, 880].map((x) => <g key={x}>
      <rect x={x - 40} y={60} width={80} height={36} rx={10} fill="#11141A" stroke={INK} strokeWidth={4} />
      <path d={`M${x - 30} 96 L${x - 260} 1640 H${x + 260} L${x + 30} 96 Z`} fill="url(#ps-cone)" opacity={0.55 * (1 - dim)} />
    </g>)}
    {/* # the display turntable for the hero truck */}
    <ellipse cx={600} cy={1585} rx={520} ry={70} fill="#2A2E38" stroke="#FFD57A" strokeWidth={6} strokeOpacity={0.7 * (1 - dim)} />
    <LightPool id="ps-tt" x={600} y={1560} rx={560} ry={120} color="#FFE7A8" o={0.35 * (1 - dim)} />
    {dim > 0 && <rect x={0} y={0} width={1080} height={1920} fill="#1A2030" opacity={0.25 * dim} />}
  </g>
)

// ============================================================ MAIN STORY (s4–s19)
const SlMain: React.FC<PieceProps> = ({ f, c }) => {
  const s4 = c('s4'), dealership = c('s4:dealership')
  const s5 = c('s5'), brand = c('s5:brand'), ninety = c('s5:ninety'), truck = c('s5:truck'), no = c('s5:no'), down = c('s5:down')
  const s6 = c('s6'), almost = c('s6:almost'), seven6 = c('s6:seven')
  const s7 = c('s7'), bought7 = c('s7:bought'), three = c('s7:three')
  const s8 = c('s8')
  const payday9 = c('s9:payday'), thousand9 = c('s9:thousand'), index = c('s9:index'), never = c('s9:never')
  const s10 = c('s10'), everyone = c('s10:everyone'), loved = c('s10:loved')
  const s11 = c('s11'), note = c('s11:note'), nice = c('s11:nice'), grandpa = c('s11:grandpa')
  const s12 = c('s12'), end = c('s12:end'), noodles = c('s12:noodles'), waiting = c('s12:waiting')
  const s13 = c('s13'), rich = c('s13:rich'), stressed = c('s13:stressed')
  const s14 = c('s14'), last = c('s14:last'), payment14 = c('s14:payment')
  const s15 = c('s15'), paid = c('s15:paid'), fourteen = c('s15:fourteen'), today = c('s15:today'), forty = c('s15:forty')
  const s16 = c('s16'), opens = c('s16:opens'), account = c('s16:account')
  const s17 = c('s17'), hundred17 = c('s17:hundred'), eight = c('s17:eight'), dollars17 = c('s17:dollars')
  const s18 = c('s18'), paycheck18 = c('s18:paycheck'), bought18 = c('s18:bought'), other = c('s18:other'), freedom = c('s18:freedom')
  const s19 = c('s19'), honest = c('s19:honest'), sam19 = c('s19:sam'), leo19 = c('s19:leo')
  const shot = cut(f, [[s4, 'deal'], [s6, 'contract'], [s7, 'used'], [s8, 'jar'], [s10, 'lot'], [s11, 'note'], [s12, 'split'], [s14, 'trade'], [s16, 'reveal'], [s18, 'end']])

  // ---------------------------------------------------------- dealership: Sam walks in, the truck rolls out
  if (shot === 'deal') {
    const roll = ease(f, truck, 30)
    return <Shot cam={{ x: lerp(540, 600, ease(f, s5, 60)), y: lerp(1000, 1080, ease(f, s5, 60)), z: lerp(1.0, 1.1, ease(f, s5, 90)) }}>
      <Showroom2 f={f} />
      <Walker f={f} who="investor" x0={200} speed={1.6} y={1150} s={0.6} seed={6} />
      <Truck x={lerp(1600, 600, roll)} y={1580 - 44} s={1.05} shine={ease(f, brand, 20)} />
      <Cast who="worker" pose={act2(f, [[s4, 'waveA', 'smiling'], [dealership, 'present', 'smiling'], [ninety, 'offer', 'smiling'], [no, 'thumbsUp', 'smiling']])} at={P(130, 1660, 0.95)} f={f} seed={3} />
      <Cast who="buyer" pose={act2(f, [[s4, walkStep(f - s4), 'smiling'], [dealership, 'shock', 'shocked'], [brand, 'celebrate', 'smiling'], [down, 'fistPump', 'smiling']])} at={P(lerp(-100, 330, ease(f, s4, 30)), 1680, 0.98)} f={f} seed={5} />
      <Slam x={620} y={920} k={spring(f, ninety, 14)} t="$90,000" size={140} />
      <Slam x={540} y={560} k={spring(f, no, 12)} t="NO MONEY DOWN" size={92} col={GREEN} r={3} />
      <Confetti x={700} y={900} k={ease(f, down, 30)} n={30} spread={500} />
      <Grade id="sl-gd" tint="#FFB86A" tintO={0.06} vig={0.3} />
    </Shot>
  }

  // ---------------------------------------------------------- the loan contract: $1,400 a month, 84 boxes fill red
  if (shot === 'contract') {
    const filled = Math.floor(84 * ease(f, seven6, 22))
    return <Shot cam={{ x: 540, y: lerp(980, 940, ease(f, s6, 80)), z: lerp(1.0, 1.06, ease(f, s6, 80)) }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#F6E2C6" />
      <rect x={0} y={1200} width={1080} height={720} fill="#B9763A" />
      <rect x={0} y={1190} width={1080} height={20} fill="#8A5A2A" />
      <LightPool id="sl-lc" x={540} y={1000} rx={600} ry={600} o={0.4} />
      <g transform="translate(540 820) rotate(-3)">
        <rect x={-330} y={-380} width={660} height={760} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <text x={0} y={-300} textAnchor="middle" fill={INK} style={BB(54, 3)}>TRUCK LOAN</text>
        {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-260} y={-260 + i * 34} width={520 - i * 60} height={12} rx={6} fill="#D6D0C4" />)}
        {Array.from({ length: 84 }, (_, i) => <rect key={i} x={-276 + (i % 12) * 46} y={-100 + Math.floor(i / 12) * 46} width={38} height={38} rx={6} fill={i < filled ? RED : '#F2EDE4'} stroke={INK} strokeWidth={3} />)}
        <text x={0} y={270} textAnchor="middle" fill={INK} style={BB(44, 2)} opacity={pop(f, seven6, 10)}>84 PAYMENTS</text>
      </g>
      <Slam x={540} y={330} k={spring(f, almost, 14)} t="$1,400" sub="EVERY MONTH" size={150} />
      <Cast who="buyer" pose={act2(f, [[s6, 'read', 'neutral'], [almost, 'shock', 'shocked'], [seven6, 'facepalm', 'worried']])} at={P(880, 1560, 0.9)} f={f} seed={5} />
      <Grade id="sl-gc" tint="#FFB86A" tintO={0.05} vig={0.4} />
    </Shot>
  }

  // ---------------------------------------------------------- Leo's used car in a sunny driveway
  if (shot === 'used') {
    return <Shot cam={{ x: lerp(560, 520, ease(f, s7, 70)), y: 1060, z: lerp(1.08, 1.0, ease(f, s7, 70)) }}>
      <defs><linearGradient id="sl-sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC4F4" /><stop offset="1" stopColor="#FFE6C2" /></linearGradient></defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#sl-sky2)" />
      <circle cx={900} cy={260} r={80} fill="#FFE9A0" />
      <Birds f={f} y={300} />
      {[[40, '#F2B8A0'], [380, '#A8D8C8'], [720, '#F6D58E']].map(([x, col], i) => <g key={i}>
        <rect x={x as number} y={820} width={320} height={420} fill={col as string} stroke={INK} strokeWidth={7} />
        <path d={`M${(x as number) - 30} 830 L${(x as number) + 160} 640 L${(x as number) + 350} 830 Z`} fill="#B0513C" stroke={INK} strokeWidth={7} />
        <rect x={(x as number) + 40} y={920} width={90} height={90} fill={SKY} stroke={INK} strokeWidth={5} /><rect x={(x as number) + 190} y={1060} width={80} height={180} fill="#8A5A2A" stroke={INK} strokeWidth={5} /></g>)}
      <rect x={0} y={1240} width={1080} height={680} fill="#8ED17A" />
      <path d="M300 1920 L420 1240 H700 L820 1920 Z" fill="#D9D2C4" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={20 + i * 90} y={1180} width={14} height={70} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
      <rect x={0} y={1196} width={1080} height={12} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <OldCar x={650} y={1590} s={1.35} />
      <Cast who="hero" pose={act2(f, [[s7, 'idle', 'smiling'], [bought7, 'present', 'smiling'], [three, 'thumbsUp', 'smiling']])} at={P(210, 1580, 0.98)} f={f} seed={8} />
      <Slam x={650} y={900} k={spring(f, three, 14)} t="$300" sub="A MONTH" size={140} col={GREEN} />
      <Grade id="sl-gu" tint="#FFB86A" tintO={0.05} vig={0.3} />
    </Shot>
  }

  // ---------------------------------------------------------- every payday: $1,000 flies into the fund jar
  if (shot === 'jar') {
    const fill = 0.15 + 0.5 * ease(f, thousand9, 70)
    return <Shot cam={{ x: 540, y: lerp(1000, 960, ease(f, s8, 120)), z: lerp(1.0, 1.08, ease(f, s8, 150)) }}>
      <defs><linearGradient id="sl-eve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2B3A6B" /><stop offset="1" stopColor="#6A5A8A" /></linearGradient></defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#sl-eve)" />
      <rect x={80} y={300} width={460} height={380} rx={10} fill="#1C2448" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={110 + (i * 67) % 400} cy={330 + (i * 41) % 320} r={3} fill="#FFFFFF" />)}
      <circle cx={450} cy={400} r={40} fill="#FFF3C4" />
      <rect x={0} y={1300} width={1080} height={620} fill="#5A4A6A" />
      <rect x={140} y={1240} width={800} height={50} rx={10} fill="#C98A54" stroke={INK} strokeWidth={7} />
      <LightPool id="sl-lamp" x={300} y={1000} rx={500} ry={500} color="#FFD98A" o={0.45} />
      <g transform="translate(840 520)"><rect x={-130} y={-130} width={260} height={260} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-130} y={-130} width={260} height={56} fill={RED} stroke={INK} strokeWidth={6} />
        <text x={0} y={-88} textAnchor="middle" fill="#FFFFFF" style={BB(34, 2)}>PAYDAYS</text>
        {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={-112 + (i % 4) * 58} y={-60 + Math.floor(i / 4) * 58} width={48} height={48} rx={6} fill="#F2EDE4" stroke={INK} strokeWidth={3} />
          {f >= payday9 + i * 3 && <path d={`M${-102 + (i % 4) * 58} ${-36 + Math.floor(i / 4) * 58} l10 10 l18 -20`} stroke={GREEN} strokeWidth={6} fill="none" />}</g>)}</g>
      <FundJar id="sl-j1" x={740} y={1060} s={0.9} fill={fill} glow={ease(f, index, 20)} />
      {f >= thousand9 && Array.from({ length: 6 }, (_, i) => { const u = ease(f, thousand9 + i * 6, 18)
        return u > 0 && u < 1 && <Bill key={i} x={lerp(360, 740, u)} y={lerp(1050, 860, u) - Math.sin(u * Math.PI) * 260} r={u * 360} s={0.8} /> })}
      <Cast who="hero" pose={act2(f, [[s8, 'phone', 'smug'], [payday9, 'phone', 'smiling'], [never, 'stop', 'smiling']])} at={P(300, 1560, 1.0)} f={f} seed={8} />
      <Slam x={540} y={240} k={spring(f, thousand9, 14)} t="$1,000" sub="EVERY PAYDAY" size={130} col={GREEN} />
      {pop(f, never, 8) > 0 && <g transform={`translate(740 770) scale(${spring(f, never, 12)})`}><path d="M-34 0 V-30 Q-34 -66 0 -66 Q34 -66 34 -30 V0" stroke={INK} strokeWidth={12} fill="none" /><rect x={-50} y={-6} width={100} height={80} rx={12} fill={GOLD} stroke={INK} strokeWidth={6} /></g>}
      <Grade id="sl-gj" tint="#FFB86A" tintO={0.05} vig={0.45} />
    </Shot>
  }

  // ---------------------------------------------------------- work parking lot: crowd at Sam's truck, then the sticky note
  if (shot === 'lot' || shot === 'note') {
    const close = shot === 'note'
    const cam = close ? { x: lerp(560, 640, ease(f, note, 20)), y: lerp(1100, 1380, ease(f, note, 20)), z: lerp(1.0, 1.6, ease(f, note, 20)) } : { x: 540, y: 1100, z: lerp(1.0, 1.06, ease(f, s10, 60)) }
    return <Shot cam={cam}>
      <Office f={f} />
      <rect x={0} y={1500} width={1080} height={420} fill="#6B7280" />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={20 + i * 260} y={1520} width={10} height={400} fill="#FFFFFF" opacity={0.8} />)}
      {!close && <g>
        <Truck x={560} y={1640 - 44} s={1.05} shine={ease(f, s10, 20)} />
        {[[110, 'worker', 'phone'], [290, 'investor', 'thumbsUp'], [960, 'owner', 'celebrate']].map(([x, who, pose], i) =>
          <Cast key={i} who={who as string} pose={act2(f, [[s10, 'idle', 'smiling'], [everyone + i * 4, pose as string, 'smiling']])} at={P(x as number, 1720, 0.92)} f={f} flip={i === 2} seed={i + 2} />)}
        <Cast who="buyer" pose={act2(f, [[s10, 'idle', 'smiling'], [loved, 'confident', 'smug']])} at={P(720, 1740, 0.95)} f={f} seed={5} />
      </g>}
      {close && <g>
        <OldCar x={640} y={1640} s={1.25} note={pop(f, note, 8)} />
        <Cast who="hero" pose={act2(f, [[s11, 'idle', 'neutral'], [nice, 'read', 'neutral'], [grandpa, 'shrug', 'smiling']])} at={P(150, 1690, 0.95)} f={f} seed={8} />
      </g>}
      {!close && [0, 1, 2].map((i) => pop(f, everyone + i * 5, 8) > 0 && <path key={i} d="M0 -20 C-30 -60 -70 -10 0 40 C70 -10 30 -60 0 -20 Z" fill={RED} stroke={INK} strokeWidth={4} transform={`translate(${130 + i * 150} ${1180 - i * 30}) scale(${spring(f, everyone + i * 5, 12)})`} />)}
      <Grade id="sl-gl2" tint="#FFB86A" tintO={0.05} vig={close ? 0.45 : 0.3} />
    </Shot>
  }

  // ---------------------------------------------------------- split screen: Sam's noodles vs calm Leo
  if (shot === 'split') {
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Kitchen x={0} w={540} warm={false} id="sl-k1" />
      <Kitchen x={540} w={540} warm id="sl-k2" />
      <rect x={532} y={0} width={16} height={1920} fill={INK} />
      {Array.from({ length: 6 }, (_, i) => pop(f, end + i * 4, 6) > 0 && <rect key={i} x={50 + i * 28} y={1090 - i * 12} width={120} height={70} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} transform={`rotate(${(i % 3 - 1) * 8} ${110 + i * 28} ${1120 - i * 12})`} />)}
      {pop(f, noodles, 8) > 0 && <g transform={`translate(400 1090) scale(${spring(f, noodles, 12)})`}><path d="M-60 -40 H60 L46 60 H-46 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-60} y={-50} width={120} height={20} fill={RED} stroke={INK} strokeWidth={5} />
        <path d="M-20 -50 q-10 -40 10 -80 M10 -50 q10 -40 -10 -80" stroke="#E8C66A" strokeWidth={8} fill="none" /></g>}
      <Cast who="buyer" pose={act2(f, [[s12, 'slump', 'worried'], [noodles, 'hold', 'worried'], [waiting, 'despair', 'worried']])} at={P(250, 1600, 0.95)} f={f} seed={5} />
      <Slam x={270} y={300} k={spring(f, waiting, 12)} t="PAYDAY?" size={90} />
      <FundJar id="sl-j2" x={930} y={1020} s={0.5} fill={0.4 + 0.2 * ease(f, s12, 120)} glow={0.5} />
      <Cast who="hero" pose={act2(f, [[s12, 'relax', 'smiling'], [rich, 'shrug', 'neutral'], [stressed, 'leanBack', 'smiling']])} at={P(720, 1600, 0.95)} f={f} seed={8} />
      <Slam x={810} y={300} k={spring(f, stressed, 12)} t="NO STRESS" size={84} col={GREEN} />
      <Grade id="sl-gs" tint="#FFB86A" tintO={0.04} vig={0.35} />
    </Shot>
  }

  // ---------------------------------------------------------- trade-in: last payment, old truck worth $40K
  if (shot === 'trade') {
    return <Shot cam={{ x: 540, y: lerp(1040, 1000, ease(f, s15, 60)), z: lerp(1.0, 1.08, ease(f, s15, 80)) }}>
      <Showroom2 f={f} dim={0.6} />
      <Truck x={600} y={1580 - 44} s={1.05} age={ease(f, s14, 40)} />
      {f < s15 && <g transform="translate(540 600) rotate(-4)"><rect x={-200} y={-130} width={400} height={260} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <text x={0} y={-60} textAnchor="middle" fill={INK} style={BB(44, 2)}>PAYMENT 84 OF 84</text>
        {pop(f, last, 8) > 0 && <g transform={`rotate(-10) scale(${spring(f, last, 12)})`}><rect x={-140} y={-10} width={280} height={100} rx={12} fill="none" stroke={RED} strokeWidth={10} /><text x={0} y={70} textAnchor="middle" fill={RED} style={BB(80, 4)}>PAID</text></g>}</g>}
      <Slam x={540} y={520} k={spring(f, fourteen, 14)} t="$114,000" sub="PAID IN TOTAL" size={130} />
      <Cast who="worker" pose={act2(f, [[s14, 'idle', 'neutral'], [today, 'holdUp', 'smug']])} at={P(130, 1660, 0.95)} f={f} seed={3} />
      {pop(f, forty, 8) > 0 && <g transform={`translate(230 1000) scale(${spring(f, forty, 12)})`}><rect x={-130} y={-60} width={260} height={120} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <text x={0} y={-12} textAnchor="middle" fill={INK} style={BB(28, 2)}>TRADE-IN</text><text x={0} y={40} textAnchor="middle" fill={RED} style={BB(64)}>$40,000</text></g>}
      <Cast who="buyer" pose={act2(f, [[s14, 'idle', 'neutral'], [payment14, 'relief', 'smiling'], [paid, 'scratchHead', 'worried'], [forty, 'despair', 'shocked']])} at={P(360, 1680, 0.98)} f={f} seed={5} />
      <Grade id="sl-gt" tint="#C9A07A" tintO={0.08} vig={0.4} />
    </Shot>
  }

  // ---------------------------------------------------------- the reveal: Leo's phone counts up to $108,000
  if (shot === 'reveal') {
    const n = Math.round(108000 * ease(f, hundred17, eight - hundred17 + 18) / 1000) * 1000
    return <Shot cam={{ x: 540, y: lerp(1060, 960, ease(f, s16, 60)), z: lerp(1.0, 1.12, ease(f, s17, 40)) }}>
      <Kitchen x={0} w={1080} warm id="sl-kr" />
      <Rays id="sl-rr" x={540} y={300} angle={0} n={6} color="#FFE7A8" o={0.25 * ease(f, hundred17, 20)} />
      <Cast who="hero" pose={act2(f, [[s16, 'phone', 'neutral'], [account, 'phone', 'thinking'], [hundred17, 'shock', 'shocked'], [dollars17, 'celebrate', 'smiling']])} at={P(280, 1660, 1.0)} f={f} seed={8} />
      <g transform={`translate(730 980) scale(${lerp(0.8, 1, ease(f, opens, 14))})`} opacity={ease(f, opens, 10)}>
        <rect x={-200} y={-380} width={400} height={760} rx={50} fill="#1C2333" stroke={INK} strokeWidth={8} />
        <rect x={-176} y={-340} width={352} height={680} rx={30} fill="#FFFFFF" />
        <text x={0} y={-260} textAnchor="middle" fill={INK} style={BB(36, 2)}>INDEX FUND</text>
        <path d="M-150 220 L-90 170 L-40 190 L20 100 L80 70 L150 -10" stroke={GREEN} strokeWidth={10} fill="none" strokeLinejoin="round" strokeDasharray="600" strokeDashoffset={600 * (1 - ease(f, account, 30))} />
        <text x={0} y={-150} textAnchor="middle" fill={GREEN} style={BB(70)}>{f >= hundred17 ? `$${n.toLocaleString('en-US')}` : '$ ? ? ?'}</text>
      </g>
      <Slam x={540} y={420} k={spring(f, dollars17, 14)} t="$108,000" size={170} col={GREEN} />
      <Confetti x={540} y={700} k={ease(f, dollars17, 40)} n={40} spread={600} />
      <Grade id="sl-gr" tint="#FFB86A" tintO={0.06} vig={0.3} />
    </Shot>
  }

  // ---------------------------------------------------------- ending: a truck vs freedom, then both ask you
  const beach = ease(f, other, 16)
  return <Shot cam={{ x: 540, y: 960, z: lerp(1.0, 1.05, ease(f, s18, 120)) }}>
    <Office f={f} />
    <g opacity={beach}>
      <rect x={540} y={0} width={540} height={1920} fill="#8FD3FF" />
      <circle cx={850} cy={420} r={110} fill="#FFE07A" />
      <rect x={540} y={1100} width={540} height={260} fill="#3FA7D6" />
      <rect x={540} y={1360} width={540} height={560} fill="#F6DDA0" />
      <path d="M980 1380 Q1000 1100 940 900" stroke="#8A5A2A" strokeWidth={22} fill="none" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M940 900 q${-120 + i * 80} ${-40 + (i % 2) * 30} ${-200 + i * 130} 60`} stroke="#3E9A52" strokeWidth={26} fill="none" strokeLinecap="round" />)}
    </g>
    <rect x={532} y={0} width={16} height={1920} fill={INK} opacity={beach} />
    <clipPath id="sl-half"><rect x={0} y={0} width={532} height={1920} /></clipPath>
    <g clipPath="url(#sl-half)"><Truck x={380} y={1600 - 44} s={0.95} age={1} /></g>
    <Cast who="buyer" pose={act2(f, [[s18, 'idle', 'neutral'], [bought18, 'shrug', 'worried'], [s19, 'idle', 'neutral'], [sam19, 'point', 'neutral']])} at={P(270, 1660, 0.95)} f={f} seed={5} />
    <Cast who="hero" pose={act2(f, [[s18, 'idle', 'smiling'], [freedom, 'relax', 'smiling'], [s19, 'idle', 'smiling'], [leo19, 'point', 'smiling']])} at={P(810, 1660, 0.95)} f={f} flip seed={8} />
    {f < bought18 && [270, 810].map((x, i) => pop(f, s18 + i * 4, 8) > 0 && <Envelope key={x} x={x} y={560} s={1.6 * spring(f, s18 + i * 4, 12)} />)}
    {f < bought18 && <Slam x={540} y={380} k={spring(f, paycheck18, 12)} t="SAME PAYCHECK" size={90} col={GOLD} r={0} />}
    <Slam x={270} y={420} k={spring(f, bought18, 12)} t="A TRUCK" size={100} />
    <Slam x={810} y={420} k={spring(f, freedom, 12)} t="FREEDOM" size={100} col={GREEN} />
    {pop(f, honest, 10) > 0 && <g transform={`translate(540 760) scale(${spring(f, honest, 14)})`}>
      <rect x={-300} y={-80} width={600} height={160} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <text x={0} y={30} textAnchor="middle" fill={INK} style={BB(84, 2)}>SAM OR LEO?</text></g>}
    <Grade id="sl-ge" tint="#FFB86A" tintO={0.05} vig={0.3} />
  </Shot>
}

export const SAMLEO1210 = [
  makePiece('sl-hook', 'Sam and Leo hook: a busy morning office street (traffic, walkers, birds, people behind windows); the boss shakes hands, name tags and $40,000 A YEAR badges pop; seven years later at dusk two figures with "?" over their heads, a grey rain cloud with $0 SAVED vs a gold glow with $100,000+; back on the street a PAYDAY 1 calendar and pay envelopes drop into both hands',
    { canvas: 'tall', mood: 'light', Component: SlHook,
      beats: [...beat('s1', ['', 'sam', 'leo', 'same', 'forty', 'year']), ...beat('s2', ['', 'nothing', 'other', 'hundred']), ...beat('s3', ['', 'came', 'first', 'payday'])],
      scenes: [S('s1', 'same job', ['office street', 'boss', 'Sam', 'Leo', 'name tags', '$40,000 badges', 'traffic', 'walkers']),
        S('s2', 'seven years later', ['dusk', 'flying calendar pages', 'Sam', 'Leo', 'rain cloud $0 SAVED', 'gold $100,000+', 'question marks']),
        S('s3', 'first payday', ['office street', 'PAYDAY 1 calendar', 'pay envelopes', 'boss', 'Sam', 'Leo'])], sfx: [['s1:forty', 'cash', 0.5], ['s2', 'whoosh', 0.45], ['s2:nothing', 'thud', 0.5], ['s2:hundred', 'chime', 0.6], ['s3', 'whoosh', 0.35], ['s3:first', 'pop', 0.4], ['s3:payday', 'coin', 0.55]] }),
  makePiece('sl-main', 'Sam vs Leo story: dealership with balloons and a $90,000 truck (NO MONEY DOWN), loan contract with 84 red boxes and $1,400 EVERY MONTH, Leo dented used car $300 A MONTH, $1,000 bills flying into an INDEX FUND jar every payday with a padlock, coworkers crowding Sam truck and a NICE CAR, GRANDPA sticky note, split kitchen (Sam noodles and bills vs calm Leo), trade-in with PAYMENT 84 OF 84 PAID, $114,000 paid and a $40,000 offer, Leo phone counting to $108,000, then A TRUCK vs FREEDOM (beach) and SAM OR LEO?',
    { canvas: 'tall', mood: 'light', Component: SlMain,
      beats: [...beat('s4', ['', 'dealership']), ...beat('s5', ['', 'brand', 'ninety', 'truck', 'no', 'down']), ...beat('s6', ['', 'almost', 'seven']),
        ...beat('s7', ['', 'bought', 'three']), ...beat('s8', ['']), ...beat('s9', ['', 'payday', 'thousand', 'index', 'never']),
        ...beat('s10', ['', 'everyone', 'loved']), ...beat('s11', ['', 'note', 'nice', 'grandpa']), ...beat('s12', ['', 'end', 'noodles', 'waiting']),
        ...beat('s13', ['', 'rich', 'stressed']), ...beat('s14', ['', 'last', 'payment']), ...beat('s15', ['', 'paid', 'fourteen', 'today', 'forty']),
        ...beat('s16', ['', 'opens', 'account']), ...beat('s17', ['', 'hundred', 'eight', 'dollars']), ...beat('s18', ['', 'paycheck', 'bought', 'other', 'freedom']),
        ...beat('s19', ['', 'honest', 'sam', 'leo'])],
      scenes: [S('s4', 'dealership', ['showroom', 'salesman', 'Sam', 'balloons', 'red truck', '$90,000', 'NO MONEY DOWN', 'confetti']),
        S('s6', 'the loan', ['loan contract', '84 month boxes', '$1,400 EVERY MONTH', 'Sam shocked']),
        S('s7', 'used car', ['houses', 'driveway', 'dented old car', 'Leo', '$300 A MONTH']),
        S('s8', 'payday jar', ['night room', 'Leo with phone', 'PAYDAYS calendar ticks', 'flying $1,000 bills', 'INDEX FUND jar', 'padlock']),
        S('s10', 'parking lot', ['office', 'Sam truck', 'coworkers with phones', 'hearts']),
        S('s11', 'sticky note', ['old car', 'NICE CAR, GRANDPA note', 'Leo shrugs']),
        S('s12', 'split kitchens', ['cold kitchen', 'Sam', 'bills', 'instant noodles', 'PAYDAY?', 'warm kitchen', 'Leo relaxed', 'fund jar', 'NO STRESS']),
        S('s14', 'trade in', ['showroom', 'PAYMENT 84 OF 84 PAID', '$114,000 PAID IN TOTAL', 'dusty truck', 'TRADE-IN $40,000', 'dealer']),
        S('s16', 'reveal', ['kitchen', 'Leo', 'phone with chart', '$108,000', 'confetti']),
        S('s18', 'same paycheck', ['office', 'two pay envelopes', 'SAME PAYCHECK']), S('s18:bought', 'truck or freedom', ['office', 'old truck', 'Sam', 'beach', 'Leo', 'A TRUCK', 'FREEDOM', 'SAM OR LEO?'])], sfx: [['s4', 'whoosh', 0.4], ['s4:dealership', 'chime', 0.35], ['s5:brand', 'riser', 0.35], ['s5:truck', 'swish', 0.5], ['s5:ninety', 'cash', 0.6], ['s5:no', 'impact', 0.5], ['s5:down', 'pop', 0.5], ['s6', 'swish', 0.4], ['s6:almost', 'thump', 0.6], ['s6:seven', 'tick', 0.5], ['s7', 'whoosh', 0.4], ['s7:three', 'ding', 0.5], ['s8', 'swish', 0.35], ['s9:thousand', 'flutter', 0.55], ['s9:index', 'coin', 0.5], ['s9:never', 'click', 0.6], ['s10', 'whoosh', 0.35], ['s10:everyone', 'pop', 0.4], ['s10:loved', 'softpop', 0.4], ['s11:note', 'softpop', 0.55], ['s11:grandpa', 'ding', 0.35], ['s12', 'whoosh', 0.35], ['s12:noodles', 'thud', 0.45], ['s12:waiting', 'tick', 0.4], ['s13:stressed', 'chime', 0.5], ['s14', 'whoosh', 0.4], ['s14:last', 'impact', 0.6], ['s15:paid', 'thump', 0.4], ['s15:fourteen', 'cash', 0.6], ['s15:forty', 'thud', 0.6], ['s16', 'swish', 0.35], ['s16:opens', 'click', 0.5], ['s17:hundred', 'riser', 0.45], ['s17:dollars', 'chime', 0.7], ['s18', 'whoosh', 0.35], ['s18:paycheck', 'ding', 0.4], ['s18:bought', 'thud', 0.5], ['s18:freedom', 'chime', 0.6], ['s19:honest', 'pop', 0.5]] }),
]
