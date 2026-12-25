// ============================================================
// INK SHORT — "Same Jacket, Different Sacrifice" (owner script, verbatim; ref5 ink style, our usual cast).
// Job: temp/jobs/20261211-2039_same-jacket-different-sacrifice-price-in-hours-of-your-life
// Voice: owner-approved 11-Dec Andrew HD take (24 kHz), −13 LUFS, slow limiter, smoothing, s22 re-read 2026-12-12.
// Cast: A = "worker" (earns $25/h, buys without thinking), B = "buyer" (earns $50/h, walks away),
//       "hero" = you (every "you" line). Every shot is cued to the frame its words are spoken
//       (at('s3', 7) = 8th word of sentence s3). Picture changes ~every 0.7 s; hard cuts ~every 3 s.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, NoSign, popS, slamS, shake, keyed, prog, lerp, clamp01, hash } from '../kit'
import { poseAt, walkPose, POSES } from '../you'
// # owner 2026-12-12: our exact usual cast (HD rig) instead of the ink redraws
import { Actor } from '../cast'
import { Sky, Hills, Ground, GROUND, Tree, Cloud, PassingCar, Calendar, PovHands, RainCloud } from '../props'
import { Phone, AppRow, PhoneHand, Confetti, MoneyRain } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
// # first word index of every sentence → at(sid, k) = start frame of word k of that sentence
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const JACKET_FRAMES = DATA.frames
const FEET = 1585
const HERO_SKIN = '#2B4470', HERO_SLEEVE = '#2AA8F2'
const JACKET = '#C2683F', JACKET_D = '#9A4E2C'     // # the jacket: warm rust bomber (reads well on every set)
const NIGHT = '#1D2A55'
const easeStep = (t: number) => 1 - (1 - clamp01(t)) ** 4

// ============================================================ props drawn for this video
// # the jacket: rust bomber, collar, zip, pockets, ribbed hem + cuffs, halftone on the right side
const Jacket: React.FC<{ x: number; y: number; s?: number; r?: number; col?: string; colD?: string }> = ({ x, y, s = 1, r = 0, col = JACKET, colD = JACKET_D }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {/* # sleeves */}
    <path d="M-95 -120 L-160 -40 L-150 90 L-108 92 L-100 -20Z" fill={col} {...ink()} />
    <path d="M95 -120 L160 -40 L150 90 L108 92 L100 -20Z" fill={col} {...ink()} />
    <rect x={-158} y={70} width={52} height={26} rx={8} fill={colD} {...ink(4)} />
    <rect x={106} y={70} width={52} height={26} rx={8} fill={colD} {...ink(4)} />
    {/* # body */}
    <path d="M-100 -130 Q0 -150 100 -130 L104 110 H-104Z" fill={col} {...ink()} />
    <rect x={-104} y={92} width={208} height={30} rx={8} fill={colD} {...ink(4)} />
    {/* # collar */}
    <path d="M-60 -140 L0 -90 L60 -140 L40 -158 L0 -122 L-40 -158Z" fill={colD} {...ink(4)} />
    {/* # zip + pockets */}
    <path d="M0 -100 V100" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-6 ${-90 + i * 21} H6`} stroke="#E8D6B0" strokeWidth={4} />)}
    <path d="M-80 20 L-40 10 M80 20 L40 10" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M30 -130 L100 -130 L104 110 H40Z" fill="url(#ht)" opacity={0.16} />
  </g>
)
// # paper price tag on a string, rotated; text = the price
const PriceTag: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; col?: string; sub?: string }> = ({ x, y, s = 1, r = 0, text, col = RED, sub }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120 -60 H90 L140 0 L90 60 H-120Z" fill="#FFF7E0" {...ink()} />
    <circle cx={100} cy={0} r={11} fill="#FFFFFF" {...ink(4)} />
    <path d="M111 0 Q170 -40 200 -110" fill="none" stroke={INK} strokeWidth={4} />
    <text x={-16} y={sub ? 6 : 22} textAnchor="middle" fill={col} style={{ fontFamily: 'Anton', fontSize: sub ? 64 : 76 }}>{text}</text>
    {sub && <text x={-16} y={42} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 22 }}>{sub}</text>}
    <path d="M40 -60 H90 L140 0 L90 60 H40Z" fill="url(#ht)" opacity={0.12} />
  </g>
)
// # a round wall clock; spin = how many turns the minute hand has made (time passing)
const Clock: React.FC<{ x: number; y: number; r?: number; spin?: number; face?: string }> = ({ x, y, r = 70, spin = 0, face = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={face} {...ink()} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 ${-r * 0.82} V${-r * 0.7}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />)}
    <path transform={`rotate(${spin * 360})`} d={`M0 0 V${-r * 0.72}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path transform={`rotate(${spin * 30 + 60})`} d={`M0 0 V${-r * 0.45}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
    <circle r={6} fill={INK} />
    <path d={`M${r * 0.2} ${-r} A${r} ${r} 0 0 1 ${r} 0 L${r * 0.6} 0Z`} fill="url(#ht)" opacity={0.1} />
  </g>
)
// # hourglass; t 0..1 = how much sand has fallen
const Hourglass: React.FC<{ x: number; y: number; s?: number; t: number; f: number }> = ({ x, y, s = 1, t, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-170} width={180} height={24} rx={8} fill={C.wood} {...ink()} />
    <rect x={-90} y={146} width={180} height={24} rx={8} fill={C.wood} {...ink()} />
    <path d="M-70 -146 H70 Q70 -40 8 0 Q70 40 70 146 H-70 Q-70 40 -8 0 Q-70 -40 -70 -146Z" fill="#E6F4FB" {...ink()} />
    {/* # top sand shrinks, bottom pile grows */}
    <path d={`M${-60 * (1 - t)} ${-140 + 120 * t} H${60 * (1 - t)} Q${50 * (1 - t)} -40 6 -6 H-6 Q${-50 * (1 - t)} -40 ${-60 * (1 - t)} ${-140 + 120 * t}Z`} fill={C.gold} />
    <path d={`M-62 140 Q0 ${140 - 110 * t} 62 140Z`} fill={C.gold} stroke={INK} strokeWidth={3} />
    {t < 1 && <path d={`M0 0 V${130 - 100 * t}`} stroke={C.goldD} strokeWidth={4} strokeDasharray="6 8" strokeDashoffset={-f * 3} />}
  </g>
)
// # a cash bill flying (simple, readable at small size)
const Note: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-36} width={140} height={72} rx={8} fill={C.money} {...ink(4)} />
    <circle r={20} fill="#C9E8B5" stroke={INK} strokeWidth={3} />
    <text x={0} y={9} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 26 }}>$</text>
  </g>
)
// # sneakers (the $80 shoes)
const Shoes: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-80, 70].map((dx, i) => <g key={i} transform={`translate(${dx} ${i * 10})`}>
      <path d="M-70 0 Q-74 -50 -40 -60 L0 -64 Q30 -40 70 -30 Q90 -20 86 0Z" fill="#F2F1EC" {...ink()} />
      <path d="M-74 0 H88 V14 H-74Z" fill={RED} {...ink(4)} />
      <path d="M-30 -56 L10 -36 M-22 -62 L16 -44" stroke={INK} strokeWidth={4} />
      <path d="M20 -40 Q50 -30 80 -26 L84 0 H20Z" fill="url(#ht)" opacity={0.12} />
    </g>)}
  </g>
)
// # VR headset (the $300 gadget)
const Gadget: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -130 V-170" stroke="#FFD447" strokeWidth={10} strokeLinecap="round" opacity={glow} />)}
    <path d="M-150 -30 Q-150 -80 -100 -80 H100 Q150 -80 150 -30 V30 Q150 70 100 70 H40 Q20 40 0 40 Q-20 40 -40 70 H-100 Q-150 70 -150 30Z" fill="#3B3F4A" {...ink()} />
    <rect x={-120} y={-56} width={240} height={70} rx={20} fill="#5E8BEA" {...ink(4)} />
    <path d="M-100 -40 L-40 -40 L-70 4Z" fill="#FFFFFF" opacity={0.35} />
    <path d="M-150 -10 Q-210 -10 -210 40 M150 -10 Q210 -10 210 40" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
  </g>
)
// # dust puffs + cobweb for "barely wear / lost its excitement"
const Dust: React.FC<{ x: number; y: number; f: number; k: number; w?: number }> = ({ x, y, f, k, w = 220 }) => k <= 0 ? null : (
  <g opacity={k}>{Array.from({ length: 7 }, (_, i) => {
    const t = ((f + i * 9) % 60) / 60
    return <circle key={i} cx={x - w / 2 + hash(i) * w + Math.sin(t * 6 + i) * 10} cy={y - t * 60} r={6 + hash(i + 3) * 8} fill="#CFC8B6" opacity={0.8 * (1 - t)} />
  })}</g>
)
const Cobweb: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={0.85}>
    {[0, 22, 45, 68, 90].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 H130" stroke="#FFFFFF" strokeWidth={3} />)}
    {[40, 80, 120].map((r) => <path key={r} d={`M${r} 0 Q${r * 0.8} ${r * 0.35} ${r * 0.7} ${r * 0.7} Q${r * 0.35} ${r * 0.8} 0 ${r}`} fill="none" stroke="#FFFFFF" strokeWidth={3} />)}
  </g>
)
// # thought bubble with any content inside
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x, y, k, w = 320, h = 220, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={-w * 0.42} cy={h * 0.62} r={16} fill="#FFFFFF" {...ink(4)} />
    <circle cx={-w * 0.3} cy={h * 0.48} r={26} fill="#FFFFFF" {...ink(4)} />
    <ellipse rx={w / 2} ry={h / 2} fill="#FFFFFF" {...ink()} />
    {children}
  </g>
)

// ============================================================ sets
// # the street with the clothing store "THREADS" (window shows the jacket on a mannequin)
const Street: React.FC<{ f: number }> = ({ f }) => <g>
  <Sky w={1400} h={1300} f={f} sunX={980} sunY={560} />
  <Hills w={1400} y={1120} />
  <Ground w={1400} f={f} cars />
  {/* # store building */}
  <g transform="translate(560 1500)">
    <rect x={-380} y={-760} width={760} height={760} fill="#EFD9B8" {...ink()} />
    <rect x={-400} y={-800} width={800} height={60} fill="#8C5E33" {...ink()} />
    <text x={0} y={-756} textAnchor="middle" fill="#FFF3D6" style={{ fontFamily: 'Anton', fontSize: 44, letterSpacing: 10 }}>THREADS</text>
    {/* # awning stripes */}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-380 + i * 95} -620 h95 l-10 70 h-75Z`} fill={i % 2 ? '#FFFFFF' : RED} {...ink(4)} />)}
    {/* # shop window with the jacket on a mannequin */}
    <rect x={-330} y={-520} width={360} height={400} rx={6} fill={C.glass} {...ink()} />
    <path d="M-150 -520 L-110 -520 L-260 -120 L-300 -120Z" fill="#FFFFFF" opacity={0.3} />
    <rect x={-160} y={-260} width={20} height={140} fill={C.greyD} {...ink(3)} />
    <circle cx={-150} cy={-420} r={30} fill="#F2E3C8" {...ink(4)} />
    <Jacket x={-150} y={-300} s={0.62} />
    <PriceTag x={-50} y={-200} s={0.38} r={-12} text="$200" />
    {/* # door */}
    <rect x={90} y={-460} width={220} height={460} rx={8} fill={C.wood} {...ink()} />
    <rect x={120} y={-430} width={160} height={260} rx={6} fill={C.glass} {...ink(4)} />
    <circle cx={280} cy={-200} r={10} fill={C.gold} {...ink(3)} />
    <rect x={180} y={-760} width={200} height={760} fill="url(#ht)" opacity={0.1} />
  </g>
  <Tree x={1180} y={GROUND.walk + 4} s={0.95} f={f} />
  <Tree x={-60} y={GROUND.walk + 4} s={0.8} f={f} />
</g>
// # inside the store: wall, shelves of folded clothes, a rack, the mannequin, counter + register
const Store: React.FC<{ f: number; tagFlip?: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <rect x={-400} y={0} width={2400} height={2200} fill="#F3E3C6" />
  {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-400 + i * 110} y={0} width={50} height={1500} fill="#EED8B4" />)}
  <rect x={-400} y={1500} width={2400} height={700} fill="#C99A6B" {...ink()} />
  {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-400 + i * 180} 1500 L${-500 + i * 180} 2200`} stroke="#B3865A" strokeWidth={6} />)}
  {/* # shelves with folded clothes */}
  {[760, 1000].map((sy, r) => <g key={r}>
    <rect x={-300} y={sy} width={620} height={22} fill={C.wood} {...ink(4)} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-280 + i * 100} y={sy - 60} width={84} height={60} rx={8} fill={['#7FB3D5', '#F2C9A0', '#9BD27F', '#E6BF52', '#F29AC2', '#B9CBA6'][(i + r * 2) % 6]} {...ink(4)} />)}
  </g>)}
  {/* # clothes rack */}
  <path d="M1180 760 H1640 M1200 760 V1500 M1620 760 V1500" stroke={INK} strokeWidth={10} />
  {Array.from({ length: 5 }, (_, i) => <g key={i}><path d={`M${1250 + i * 85} 760 v24`} stroke={INK} strokeWidth={4} />
    <Jacket x={1250 + i * 85} y={900} s={0.5} col={['#5E8BEA', '#7FB3A0', JACKET, '#E6BF52', '#8E7CC3'][i]} colD={['#3E63B5', '#5A8C7A', JACKET_D, '#B9932D', '#6A59A0'][i]} /></g>)}
  {/* # counter + register */}
  <g transform="translate(1900 1500)">
    <rect x={-220} y={-240} width={440} height={240} fill="#B9844F" {...ink()} />
    <rect x={-240} y={-262} width={480} height={30} fill="#8C5E33" {...ink()} />
    <rect x={40} y={-380} width={150} height={120} rx={10} fill="#6E7F91" {...ink()} />
    <rect x={56} y={-366} width={118} height={44} rx={6} fill="#BFF5EE" {...ink(3)} />
  </g>
  {children}
</g>
// # the mannequin with THE jacket and its $200 tag (world coords)
const Mannequin: React.FC<{ x: number; y: number; jacket?: number; tag?: number; tagScale?: number }> = ({ x, y, jacket = 1, tag = 1, tagScale = 0.55 }) => <g>
  <rect x={x - 10} y={y - 330} width={20} height={330} fill={C.greyD} {...ink(4)} />
  <ellipse cx={x} cy={y} rx={80} ry={16} fill={C.greyD} {...ink(4)} />
  <circle cx={x} cy={y - 560} r={46} fill="#F2E3C8" {...ink()} />
  <path d={`M${x - 70} ${y - 500} H${x + 70} L${x + 60} ${y - 330} H${x - 60}Z`} fill="#F2E3C8" {...ink()} />
  {jacket > 0 && <Jacket x={x} y={y - 420} s={0.95 * jacket} />}
  {tag > 0 && <PriceTag x={x + 150} y={y - 330} s={tagScale * tag} r={-10} text="$200" />}
</g>
// # a café counter (person A's job, $25 an hour)
const Cafe: React.FC<{ f: number; spin?: number; children?: React.ReactNode }> = ({ f, spin = 0, children }) => <g>
  <rect x={-400} y={0} width={2000} height={2200} fill="#D9EEF0" />
  {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-400 + i * 150} y={0} width={70} height={1400} fill="#CBE6E9" />)}
  <rect x={-400} y={1400} width={2000} height={800} fill="#9C6B45" {...ink()} />
  {/* # menu board */}
  <rect x={120} y={560} width={420} height={300} rx={14} fill="#2F3B33" {...ink()} />
  {['LATTE  4', 'MOCHA  5', 'TEA    3'].map((t, i) => <text key={i} x={150} y={640 + i * 70} fill="#F2F1EC" style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 40 }}>{t}</text>)}
  <Clock x={800} y={680} r={90} spin={spin} />
  {/* # counter + coffee machine */}
  <rect x={-200} y={1300} width={1500} height={300} fill="#F2F1EC" {...ink()} />
  <rect x={-200} y={1280} width={1500} height={36} fill="#8C5E33" {...ink()} />
  <g transform="translate(820 1280)">
    <rect x={-110} y={-230} width={220} height={230} rx={14} fill="#B9BDB5" {...ink()} />
    <rect x={-70} y={-120} width={140} height={20} fill={INK} />
    <rect x={-30} y={-80} width={60} height={70} rx={6} fill="#FFFFFF" {...ink(4)} />
    {Array.from({ length: 3 }, (_, i) => { const t = ((f + i * 12) % 36) / 36
      return <path key={i} d={`M${-10 + i * 10} ${-90 - t * 70} q10 -10 0 -20`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={1 - t} /> })}
  </g>
  {children}
</g>
// # an office desk by a window (person B's job / your hard work); night 0..1 turns the window dark
const OfficeDesk: React.FC<{ f: number; night?: number; spin?: number; papers?: number; children?: React.ReactNode }> = ({ f, night = 0, spin = 0, papers = 0, children }) => <g>
  <rect x={-400} y={0} width={2000} height={2200} fill="#E4E8EE" />
  <rect x={-400} y={1450} width={2000} height={800} fill="#9AA5B2" {...ink()} />
  {/* # window: city by day, moon by night */}
  <rect x={560} y={500} width={460} height={520} rx={10} fill={night > 0.5 ? '#1B2547' : '#CFE8F2'} {...ink()} />
  {night <= 0.5 ? <g>
    <circle cx={900} cy={600} r={40} fill="#FFD447" {...ink(4)} />
    {[[600, 760, 100, 260], [720, 700, 90, 320], [830, 790, 120, 230], [960, 740, 60, 280]].map(([bx, by, bw, bh], i) => <rect key={i} x={bx} y={by} width={bw} height={bh} fill="#9CCBE0" {...ink(3)} />)}
  </g> : <g>
    <circle cx={900} cy={610} r={44} fill="#FFF3B5" {...ink(4)} /><circle cx={920} cy={596} r={38} fill="#1B2547" />
    {[[620, 640], [700, 900], [980, 860], [760, 560]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 6 + i)} />)}
  </g>}
  <path d="M790 500 V1020 M560 760 H1020" stroke={INK} strokeWidth={8} />
  <Clock x={200} y={640} r={80} spin={spin} />
  {/* # desk + monitor + paper stacks */}
  <rect x={-120} y={1220} width={1100} height={40} fill={C.wood} {...ink()} />
  <path d="M-80 1260 V1520 M940 1260 V1520" stroke={INK} strokeWidth={14} />
  <rect x={300} y={1000} width={300} height={200} rx={12} fill="#2F3B46" {...ink()} />
  <rect x={318} y={1018} width={264} height={150} rx={6} fill="#BFF5EE" />
  <path d="M440 1200 V1222 M400 1222 H480" stroke={INK} strokeWidth={10} />
  {Array.from({ length: Math.round(papers) }, (_, i) => <rect key={i} x={680 + (i % 2) * 8} y={1196 - i * 22} width={200} height={20} rx={3} fill="#FFFFFF" {...ink(3)} />)}
  {night > 0 && <rect x={-400} y={0} width={2000} height={2200} fill={NIGHT} opacity={0.3 * night} />}
  {children}
</g>

// ============================================================ the shots
// s1 — the street: two people walk toward the store from both sides
const S1: InkShot = ({ f }) => {
  const ax = keyed(f, [[0, -120], [at('s1', 6), 500]]), bx = keyed(f, [[0, 1260], [at('s1', 6), 760]])
  const walking = f < at('s1', 6)
  return <Cam x={keyed(f, [[0, 600], [at('s1', 7), 640]])} y={keyed(f, [[0, 1200], [at('s1', 7), 1160]])} z={keyed(f, [[0, 0.86], [at('s1', 7), 0.96]])}>
    <Street f={f} />
    <Actor look="worker" pose={walking ? walkPose(f) : POSES.idle} face="smile" x={ax} y={FEET} s={0.75} f={f} seed={1} />
    <Actor look="buyer" pose={walking ? walkPose(f + 6) : POSES.idle} face="neutral" x={bx} y={FEET} s={0.75} f={f} seed={2} flip />
    <Sparkles x={700} y={760} f={f} at={at('s1', 7)} spread={200} n={5} />
  </Cam>
}
// s2 — A grabs the jacket off the mannequin, pays at once: $200, no thinking twice
const S2: InkShot = ({ f }) => {
  const grab = at('s2', 1), pay = at('s2', 7)
  return <Cam x={keyed(f, [[at('s2'), 500], [pay, 500], [pay + 8, 1500]], easeStep)} y={1150} z={keyed(f, [[at('s2'), 0.95], [at('s2', 6), 1.05], [pay, 1.05], [pay + 8, 1.0]])}>
    <Store f={f}>
      <Mannequin x={560} y={1500} jacket={f < grab ? 1 : 0} />
      {/* # A holds the jacket up, then at the till */}
      <Actor look="worker" pose={f < grab ? POSES.idle : POSES.holdUp} face="grin" x={f < pay ? 340 : 1640} y={FEET} s={0.9} f={f} seed={3}
        held={f >= grab ? (h) => <Jacket x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) + 60} s={0.5} /> : undefined} />
      <Actor look="pdCashier" pose={f >= pay ? POSES.present : POSES.idle} face="smile" x={2080} y={FEET} s={0.85} f={f} seed={4} flip />
      {f >= pay && <Burst x={1900} y={1000} w={260} text="BEEP!" k={popS(f, pay + 4)} size={52} />}
    </Store>
    <Slam x={f < pay ? 500 : 1500} y={820} text="$200" k={slamS(f, at('s2', 3))} size={200} />
    <Stamp x={1700} y={1240} text="NO THINKING" k={popS(f, at('s2', 9))} r={-8} size={52} />
  </Cam>
}
// s3 a — B looks at the same jacket; punch-in to the tag on "price"
const S3a: InkShot = ({ f }) => {
  const price = at('s3', 10)
  return <Cam x={keyed(f, [[at('s3'), 520], [price - 2, 560], [price + 3, 700]], (t) => t)} y={keyed(f, [[at('s3'), 1150], [price - 2, 1150], [price + 3, 1170]], (t) => t)} z={keyed(f, [[at('s3'), 1.0], [at('s3', 7), 1.06], [price - 2, 1.06], [price + 3, 1.8]], (t) => t)} sx={shake(f, price + 3, 6).x}>
    <Store f={f}>
      <Mannequin x={560} y={1500} tagScale={0.55} />
      <Actor look="buyer" pose={poseAt(f, [[0, 'idle'], [at('s3', 2), 'point'], [price, 'thumbs']])} face={f < price ? 'neutral' : 'worried'} x={250} y={FEET} s={0.9} f={f} seed={5} lookDir={1} />
    </Store>
    <Mark x={760} y={1080} k={popS(f, price + 4)} ch="?" />
  </Cam>
}
// s3 b — and walks away (out the door, speed lines), the jacket stays
const S3b: InkShot = ({ f }) => {
  const go = at('s3', 12)
  const bx = keyed(f, [[go, 300], [go + 70, -40]])
  return <Cam x={keyed(f, [[go - 6, 520], [go + 40, 440]])} y={1160} z={keyed(f, [[go - 6, 1.02], [go + 40, 0.96]])}>
    <Store f={f}>
      <Mannequin x={560} y={1500} />
      <Actor look="buyer" pose={walkPose(f)} face="smile" x={bx} y={FEET} s={0.9} f={f} seed={5} flip />
    </Store>
    <SpeedLines x={bx + 160} y={1250} h={300} o={f > go ? 1 : 0} dir={-1} f={f} />
  </Cam>
}
// s4 — side by side outside: A with a big shopping bag, B empty-handed; "RICHER?" crown over A
const S4: InkShot = ({ f }) => (
  <Cam x={560} y={keyed(f, [[at('s4'), 1180], [at('s4', 8), 1140]])} z={keyed(f, [[at('s4'), 0.96], [at('s4', 8), 1.04]])}>
    <Street f={f} />
    <rect x={-300} y={0} width={2000} height={2400} fill="#F4F2EA" opacity={0.18} />
    <Actor look="worker" pose={POSES.cash} face="grin" x={330} y={FEET} s={0.9} f={f} seed={6}
      held={(h) => <g transform={`translate(${h.r[0]} ${h.r[1]})`}><rect x={-70} y={-10} width={140} height={150} rx={10} fill={RED} {...ink()} /><path d="M-36 -10 Q0 -60 36 -10" fill="none" stroke={INK} strokeWidth={8} /><text x={0} y={90} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 30 }}>THREADS</text></g>} />
    <Actor look="buyer" pose={POSES.idle} face="neutral" x={800} y={FEET} s={0.9} f={f} seed={7} flip />
    {/* # the crown over A on "richer" */}
    <g transform={`translate(330 ${880 + Math.sin(f / 8) * 8}) scale(${popS(f, at('s4', 5))})`}>
      <path d="M-80 40 L-90 -40 L-40 0 L0 -60 L40 0 L90 -40 L80 40Z" fill={C.gold} {...ink()} />
      <circle cx={0} cy={-60} r={12} fill={RED} {...ink(3)} />
    </g>
    <Mark x={450} y={900} k={popS(f, at('s4', 6))} ch="?" />
    <Mark x={900} y={960} k={popS(f, at('s4', 8))} ch="?" r={-12} />
  </Cam>
)
// s5 — "something you don't know": a locked box with "?" — cut to a dark curtain reveal setup
const S5: InkShot = ({ f }) => (
  <Cam x={540} y={1150} z={keyed(f, [[at('s5'), 1.0], [at('s5', 5), 1.12]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#3A2E5C" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.12} />
    {/* # stage curtains + spotlight */}
    <path d="M-300 400 Q100 900 0 1700 H-300Z" fill={RED} {...ink()} />
    <path d="M1380 400 Q980 900 1080 1700 H1380Z" fill={RED} {...ink()} />
    <path d="M540 380 L240 1640 H840Z" fill="#FFF3B5" opacity={0.25} />
    <g transform={`translate(540 1300) scale(${popS(f, at('s5', 2))})`}>
      <rect x={-200} y={-200} width={400} height={300} rx={20} fill={C.wood} {...ink()} />
      <rect x={-200} y={-240} width={400} height={70} rx={14} fill={C.woodD} {...ink()} />
      <rect x={-40} y={-160} width={80} height={100} rx={12} fill={C.gold} {...ink(4)} />
      <text x={0} y={60} textAnchor="middle" fill="#FFF3D6" style={{ fontFamily: 'Anton', fontSize: 120 }}>?</text>
    </g>
    <Sparkles x={540} y={1150} f={f} at={at('s5', 5)} spread={260} n={6} />
  </Cam>
)
// s6 — A at the café counter: $25 an hour, the clock ticks
const S6: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at('s6'), 500], [at('s6', 7), 560]])} y={1120} z={keyed(f, [[at('s6'), 0.96], [at('s6', 4), 1.04]])}>
    <Cafe f={f} spin={(f - at('s6')) / 90}>
      <Actor look="worker" pose={poseAt(f, [[0, 'hold'], [at('s6', 3), 'present']])} face="smile" x={360} y={1640} s={1.0} f={f} seed={8} />
    </Cafe>
    <Slam x={580} y={880} text="$25" k={slamS(f, at('s6', 4))} size={220} />
    <Pill x={580} y={990} text="AN HOUR" k={popS(f, at('s6', 6))} />
  </Cam>
)
// s7 — B at the office desk: $50
const S7: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at('s7'), 460], [at('s7', 3), 500]])} y={1130} z={keyed(f, [[at('s7'), 1.06], [at('s7', 3), 1.0]])}>
    <OfficeDesk f={f} spin={(f - at('s7')) / 90}>
      <Actor look="buyer" pose={poseAt(f, [[0, 'idle'], [at('s7', 3), 'thumbs']])} face="smug" x={170} y={FEET} s={0.95} f={f} seed={9} />
    </OfficeDesk>
    <Slam x={560} y={880} text="$50" k={slamS(f, at('s7', 3))} size={230} col="#3E9A55" colD="#1F5E31" />
    <Pill x={560} y={995} text="AN HOUR" k={popS(f, at('s7', 3) + 6)} />
  </Cam>
)
// s8 — the jacket on a scale against 8 clocks (A's hours)
const ScaleSet: React.FC<{ f: number; n: number; nAt: number; tilt: number; who: 'worker' | 'buyer' }> = ({ f, n, nAt, tilt, who }) => <g>
  <rect x={-300} y={0} width={1700} height={2400} fill="#F1E9D6" />
  <rect x={-300} y={1500} width={1700} height={900} fill="#D9CBB0" {...ink()} />
  {/* # balance scale */}
  <rect x={520} y={900} width={40} height={600} fill={C.woodD} {...ink()} />
  <path d="M400 1500 H680 L640 1460 H440Z" fill={C.wood} {...ink()} />
  <g transform={`rotate(${tilt} 540 900)`}>
    <rect x={140} y={884} width={800} height={30} rx={12} fill={C.wood} {...ink()} />
    {[180, 900].map((px, i) => <g key={i}><path d={`M${px} 900 L${px - 90} 1080 M${px} 900 L${px + 90} 1080`} stroke={INK} strokeWidth={5} />
      <path d={`M${px - 130} 1080 H${px + 130} Q${px} 1150 ${px - 130} 1080Z`} fill={C.gold} {...ink()} /></g>)}
    <g transform={`rotate(${-tilt} 180 1060)`}><Jacket x={180} y={980} s={0.55} /></g>
    {Array.from({ length: n }, (_, i) => { const c = i % 4, r = Math.floor(i / 4)
      return <g key={i} transform={`rotate(${-tilt} 900 1060)`}><g transform={`translate(${900 - 105 + c * 70} ${1040 - r * 70}) scale(${popS(f, nAt + i * 3, 6)})`}><Clock x={0} y={0} r={32} spin={i * 0.13} /></g></g> })}
  </g>
  <Actor look={who} pose={POSES.present} face={who === 'worker' ? 'worried' : 'smile'} x={who === 'worker' ? 120 : 960} y={FEET + 20} s={0.62} f={f} seed={who === 'worker' ? 10 : 11} flip={who === 'buyer'} />
</g>
const S8: InkShot = ({ f }) => {
  const nAt = at('s8', 7)
  return <Cam x={keyed(f, [[at('s8'), 540], [nAt + 30, 560]])} y={keyed(f, [[at('s8'), 1160], [nAt + 30, 1120]])} z={keyed(f, [[at('s8'), 0.92], [nAt, 0.96], [nAt + 30, 1.0]])}>
    <ScaleSet f={f} n={f >= nAt ? 8 : 0} nAt={nAt} tilt={keyed(f, [[nAt, -8], [nAt + 30, 4]])} who="worker" />
    <Slam x={560} y={780} text="8 HOURS" k={slamS(f, nAt)} size={150} />
  </Cam>
}
// s9 — for the second, just 4 clocks
const S9: InkShot = ({ f }) => {
  const nAt = at('s9', 4)
  return <Cam x={keyed(f, [[at('s9'), 560], [nAt, 540]])} y={1120} z={keyed(f, [[at('s9'), 1.0], [nAt, 0.96]])}>
    <ScaleSet f={f} n={4} nAt={at('s9') - 12} tilt={keyed(f, [[at('s9'), 4], [nAt, -1]])} who="buyer" />
    <Slam x={560} y={780} text="4 HOURS" k={slamS(f, nAt)} size={150} col="#3E9A55" colD="#1F5E31" />
  </Cam>
}
// s10 — split panels: same jacket, same price, different sacrifice (8 vs 4 hour bars)
const S10: InkShot = ({ f }) => {
  const sac = at('s10', 8)
  return <Cam x={540} y={1120} z={keyed(f, [[at('s10'), 0.98], [sac, 1.04]])} sx={shake(f, sac, 7).x}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F4F2EA" />
    {[0, 1].map((i) => { const px = 280 + i * 520, col = i ? '#DCEFD6' : '#F8DCD6'
      return <g key={i}>
        <rect x={px - 240} y={520} width={480} height={1080} rx={24} fill={col} {...ink()} />
        <Jacket x={px} y={780} s={popS(f, i ? at('s10', 1) + 4 : at('s10', 1))} />
        <PriceTag x={px} y={1010} s={0.6 * popS(f, at('s10', 3) + i * 4)} r={i ? 6 : -6} text="$200" />
        {/* # sacrifice bar: hours stacked */}
        {f >= sac && Array.from({ length: i ? 4 : 8 }, (_, k) => <g key={k} transform={`translate(${px - 150 + (k % 4) * 100} ${1260 + Math.floor(k / 4) * 110}) scale(${popS(f, sac + k * 2, 6)})`}><Clock x={0} y={0} r={40} spin={k * 0.1} /></g>)}
        <Actor look={i ? 'buyer' : 'worker'} pose={POSES.idle} face={i ? 'smile' : 'worried'} x={px + (i ? 150 : -150)} y={1590} s={0.42} f={f} seed={12 + i} />
      </g> })}
    <text x={540} y={1050} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 110, opacity: popS(f, at('s10', 2)) }}>=</text>
    <Stamp x={540} y={1460} text="SACRIFICE" k={popS(f, sac + 10)} r={-8} size={70} />
  </Cam>
}
// s11 — you, leaning in: "here's the part most people never think about" (lightbulb)
const S11: InkShot = ({ f }) => (
  <Cam x={540} y={keyed(f, [[at('s11'), 1180], [at('s11', 8), 1080]])} z={keyed(f, [[at('s11'), 1.0], [at('s11', 6), 1.1], [at('s11', 6) + 3, 1.3]], (t) => t)}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F6E7C1" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36 + f * 0.4} 540 1000)`} d="M540 1000 L500 200 H580Z" fill="#FFFFFF" opacity={0.35} />)}
    <rect x={-300} y={1520} width={1700} height={900} fill="#E3CFA0" {...ink()} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at('s11', 3), 'pointUp']])} face={f < at('s11', 6) ? 'smile' : 'shock'} x={540} y={FEET} s={1.0} f={f} seed={14} />
    <g transform={`translate(700 ${780 + Math.sin(f / 7) * 6}) scale(${popS(f, at('s11', 3))})`}>
      <circle r={60} fill="#FFE27A" {...ink()} /><rect x={-26} y={50} width={52} height={40} rx={6} fill={C.grey} {...ink(4)} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} transform={`rotate(${i * 60 + 30})`} d="M0 -80 V-110" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    </g>
    <NoSign x={300} y={900} r={90} k={popS(f, at('s11', 6))} />
  </Cam>
)
// s12 — POV wallet: $200 flies out ... "you're not just giving up $200"
const S12: InkShot = ({ f }) => {
  const out = at('s12', 3)
  return <Cam x={540} y={1150} z={keyed(f, [[at('s12'), 1.0], [at('s12', 11), 1.08]])}>
    <Store f={f}><Mannequin x={1580} y={1500} /></Store>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F4F2EA" opacity={0.35} />
    <PovHands hx={540} hy={1300} spread={150} sleeve={HERO_SLEEVE} skin={HERO_SKIN}>
      <g transform="translate(540 1290) scale(1.5)">
        <path d="M-120 -70 H120 Q132 -70 132 -58 V70 Q132 82 120 82 H-120 Q-132 82 -132 70 V-58 Q-132 -70 -120 -70Z" fill="#8A5A3A" {...ink()} />
        <path d="M-132 -70 L-80 -110 H90 L132 -70" fill="#6B4329" {...ink(4)} />
      </g>
    </PovHands>
    {f >= out && Array.from({ length: 6 }, (_, i) => { const t = clamp01((f - out - i * 4) / 26)
      return t > 0 ? <Note key={i} x={540 + (i - 2.5) * 120 * t} y={1150 - t * 420 + i * 10} r={(i - 2.5) * 18 * t} s={0.9} /> : null })}
    <Slam x={540} y={880} text="$200" k={slamS(f, at('s12', 3))} size={200} />
    <Stamp x={800} y={950} text="NOT JUST" k={popS(f, at('s12', 7))} r={8} size={54} col={INK} />
  </Cam>
}
// s13 — the bills turn into clocks: you're giving up TIME (hourglass)
const S13: InkShot = ({ f }) => {
  const time = at('s13', 4)
  return <Cam x={540} y={keyed(f, [[at('s13'), 1150], [at('s13', 10), 1120]])} z={keyed(f, [[at('s13'), 1.04], [time, 1.0], [at('s13', 10), 1.06]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#EFE6F7" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.05} />
    {Array.from({ length: 6 }, (_, i) => { const t = clamp01((f - at('s13') - i * 3) / 30), x = 160 + i * 150, y = 1300 - t * 380
      return f < time ? <Note key={i} x={x} y={y} r={i * 9} s={0.8} /> : <g key={i} transform={`translate(${x} ${y}) scale(${popS(f, time + i * 2, 6)})`}><Clock x={0} y={0} r={50} spin={(f - time) / 40 + i * 0.2} /></g> })}
    <Hourglass x={540} y={1250} s={1.2 * popS(f, time + 6)} t={clamp01((f - time) / 90)} f={f} />
    <Burst x={830} y={840} w={260} text="TIME" k={popS(f, time)} size={62} />
  </Cam>
}
// s14 — you at the desk: hours of hard work, day turns to night (stack of papers grows)
const S14: InkShot = ({ f }) => {
  const night = clamp01((f - at('s14', 6)) / 12)
  return <Cam x={keyed(f, [[at('s14'), 480], [at('s14', 7), 560]])} y={1150} z={keyed(f, [[at('s14'), 1.0], [at('s14', 7), 1.08]])}>
    <OfficeDesk f={f} night={night} spin={(f - at('s14')) / 6} papers={clamp01((f - at('s14')) / 60) * 12}>
      <Actor look="hero" pose={poseAt(f, [[0, 'hold'], [at('s14', 3), 'shrug'], [at('s14', 6), 'hold']])} face={f < at('s14', 6) ? 'neutral' : 'sad'} x={130} y={FEET} s={0.95} f={f} seed={15} />
    </OfficeDesk>
    <Slam x={540} y={860} text="HOURS" k={slamS(f, at('s14'))} size={170} />
  </Cam>
}
// s15 — commuting: you on a packed bus, the city streams past the window
const S15: InkShot = ({ f }) => {
  const scroll = (f * 18) % 600
  return <Cam x={540} y={1150} z={keyed(f, [[at('s15'), 1.08], [at('s15', 2) + 20, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F2C94C" />
    {/* # windows with city scrolling */}
    <rect x={-100} y={560} width={1280} height={420} fill="#CFE8F2" {...ink()} />
    <g clipPath="url(#busWin)">
      <defs><clipPath id="busWin"><rect x={-100} y={560} width={1280} height={420} /></clipPath></defs>
      <g transform={`translate(${-scroll} 0)`}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-100 + i * 200} y={700 + hash(i) * 120} width={150} height={400} fill={['#9CCBE0', '#B2C5D3', '#8FB8D6'][i % 3]} {...ink(3)} />)}</g>
    </g>
    {[300, 700].map((wx) => <path key={wx} d={`M${wx} 560 V980`} stroke={INK} strokeWidth={14} />)}
    <rect x={-300} y={980} width={1700} height={1400} fill="#E8B83A" {...ink()} />
    <path d="M-100 520 H1180" stroke={C.greyD} strokeWidth={16} />
    {/* # crowd of commuters + you holding the strap */}
    {(['worker', 'guest2', 'roomie'] as const).map((lk, i) => <Actor key={lk} look={lk} pose={POSES.idle} face="neutral" x={[160, 860, 1010][i]} y={1640} s={0.85} f={f + i * 7} seed={20 + i} flip={i === 1} />)}
    <Actor look="hero" pose={POSES.pointUp} face="sad" x={520 + Math.sin(f / 6) * 8} y={1640} s={0.95} f={f} seed={16} />
    <SpeedLines x={1180} y={760} h={360} o={1} dir={-1} f={f} />
    <Clock x={900} y={420} r={60} spin={f / 20} />
  </Cam>
}
// s16 — the job you might not even enjoy: boss points at a pile, rain cloud over you
const S16: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at('s16'), 560], [at('s16', 9), 480]])} y={1150} z={keyed(f, [[at('s16'), 0.96], [at('s16', 9), 1.06]])}>
    <OfficeDesk f={f} papers={14} spin={f / 40}>
      <Actor look="investor" pose={poseAt(f, [[0, 'idle'], [at('s16', 3), 'point']])} face="smug" x={900} y={FEET} s={0.95} f={f} seed={17} flip />
      <Actor look="hero" pose={POSES.sad} face="sad" x={260} y={FEET} s={0.95} f={f} seed={18} />
    </OfficeDesk>
    <RainCloud x={260} y={760} f={f} k={popS(f, at('s16', 9))} />
    <g transform={`translate(560 800) scale(${popS(f, at('s16', 9))})`}>
      <circle r={70} fill="#FFFFFF" {...ink()} /><circle cx={-22} cy={-12} r={8} fill={INK} /><circle cx={22} cy={-12} r={8} fill={INK} />
      <path d="M-28 34 Q0 10 28 34" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  </Cam>
)
// s17 — POV phone: buy, buy, buy without a second thought
const S17: InkShot = ({ f }) => {
  const taps = [at('s17', 5), at('s17', 7), at('s17', 9), at('s17', 11)]
  return <Cam x={540} y={1100} z={keyed(f, [[at('s17'), 1.0], [at('s17', 11), 1.08]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#DDE9F5" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.05} />
    <PhoneHand x={540} y={1060} sleeve={HERO_SLEEVE} skin={HERO_SKIN} />
    <Phone x={540} y={1250} s={1.4} title="Shop">
      {['Sneakers', 'Phone case', 'Headphones', 'Hoodie'].map((t, i) => <AppRow key={t} y={-170 + i * 80} label={t} value="BUY ✓" k={popS(f, taps[i])} col={RED} />)}
    </Phone>
    {taps.map((ta, i) => <Burst key={i} x={260 + (i % 2) * 560} y={760 + i * 60} w={180} text="TAP!" k={f >= ta && f < ta + 14 ? popS(f, ta) : 0} size={40} />)}
    <Stamp x={540} y={720} text="NO SECOND THOUGHT" k={popS(f, at('s17', 11))} r={-6} size={48} />
  </Cam>
}
// s18 — the $80 shoes in the closet, barely worn: dust + cobweb
const S18: InkShot = ({ f }) => (
  <Cam x={540} y={keyed(f, [[at('s18'), 1180], [at('s18', 6), 1210]])} z={keyed(f, [[at('s18'), 1.0], [at('s18', 6), 1.08]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#C9B79A" />
    <rect x={40} y={500} width={1000} height={1200} rx={20} fill="#8C5E33" {...ink()} />
    <rect x={80} y={540} width={920} height={1120} rx={10} fill="#5E4330" {...ink(4)} />
    {[900, 1250].map((sy) => <rect key={sy} x={80} y={sy} width={920} height={24} fill="#B9844F" {...ink(4)} />)}
    {[180, 360, 640, 860].map((hx, i) => <path key={i} d={`M${hx} 560 V620 Q${hx - 40} 640 ${hx - 60} 680 H${hx + 60} Q${hx + 40} 640 ${hx} 620`} fill="none" stroke={C.grey} strokeWidth={6} />)}
    <Shoes x={540} y={1246} s={1.3 * popS(f, at('s18', 1))} />
    <Dust x={540} y={1170} f={f} k={clamp01((f - at('s18', 5)) / 10)} w={360} />
    <Cobweb x={82} y={542} s={1.2} k={popS(f, at('s18', 6))} />
    <Slam x={540} y={940} text="$80" k={slamS(f, at('s18', 1))} size={200} />
  </Cam>
)
// s19 — POV phone: the $15 subscription you forgot to cancel
const S19: InkShot = ({ f }) => (
  <Cam x={540} y={1100} z={keyed(f, [[at('s19'), 1.06], [at('s19', 7), 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F3E1EA" />
    <PhoneHand x={540} y={1060} sleeve={HERO_SLEEVE} skin={HERO_SKIN} />
    <Phone x={540} y={1250} s={1.4} title="Subscriptions">
      <AppRow y={-170} label="StreamMax" value="$15/mo" k={1} col={RED} />
      <AppRow y={-90} label="Used" value="4 mo ago" k={popS(f, at('s19', 5))} />
      <g transform={`translate(0 30) scale(${popS(f, at('s19', 7))})`}>
        <rect x={-120} y={-34} width={240} height={68} rx={34} fill={RED} {...ink(4)} />
        <text x={0} y={12} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 34, letterSpacing: 2 }}>CANCEL?</text>
      </g>
    </Phone>
    <Slam x={540} y={820} text="$15" k={slamS(f, at('s19', 1))} size={210} />
    <Mark x={830} y={940} k={popS(f, at('s19', 5))} ch="?" />
  </Cam>
)
// s20 — the $300 gadget: shiny day 1, dusty on the shelf a week later (calendar flips)
const S20: InkShot = ({ f }) => {
  const dull = at('s20', 8)
  return <Cam x={keyed(f, [[at('s20'), 520], [dull, 520], [at('s20', 11), 600]])} y={1180} z={keyed(f, [[at('s20'), 1.04], [dull, 1.04], [at('s20', 11), 0.98]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#E3EEF2" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#B9A58B" {...ink()} />
    <rect x={100} y={1180} width={700} height={26} fill={C.wood} {...ink(4)} />
    <Gadget x={450} y={1110} s={popS(f, at('s20', 4))} glow={f < dull ? 0.9 : 0} />
    <Dust x={450} y={1060} f={f} k={clamp01((f - dull) / 12)} w={300} />
    <Cobweb x={102} y={1182} s={-0.9} k={popS(f, at('s20', 10))} />
    <Calendar x={880} y={860} s={0.8 * popS(f, at('s20', 9))} top="LATER" big={f < at('s20', 11) ? 'DAY 1' : '1 WEEK'} />
    <Actor look="hero" pose={f < dull ? POSES.cheer : POSES.shrug} face={f < dull ? 'grin' : 'neutral'} x={keyed(f, [[at('s20'), 200], [at('s20', 4), 200]])} y={FEET} s={0.8} f={f} seed={19} />
    <Slam x={520} y={900} text="$300" k={slamS(f, at('s20', 1))} size={200} />
  </Cam>
}
// s21 — individually small: three things shrink on a table, you shrug
const S21: InkShot = ({ f }) => {
  const shrink = 1 - 0.5 * clamp01((f - at('s21', 3)) / 12)
  return <Cam x={540} y={1180} z={keyed(f, [[at('s21'), 1.0], [at('s21', 5), 1.06]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#EAF2E0" />
    <rect x={-300} y={1400} width={1700} height={1000} fill="#CFC0A3" {...ink()} />
    <rect x={120} y={1300} width={840} height={36} fill={C.wood} {...ink()} />
    <path d="M180 1336 V1560 M900 1336 V1560" stroke={INK} strokeWidth={14} />
    <g transform={`translate(300 1290) scale(${shrink * popS(f, at('s21'))})`}><Shoes x={0} y={0} s={0.6} /></g>
    <g transform={`translate(540 1290) scale(${shrink * popS(f, at('s21') + 3)})`}><rect x={-46} y={-120} width={92} height={120} rx={12} fill="#23262E" {...ink()} /><text x={0} y={-50} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 34 }}>$15</text></g>
    <g transform={`translate(780 1290) scale(${shrink * popS(f, at('s21') + 6)})`}><Gadget x={0} y={-60} s={0.5} /></g>
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at('s21', 3), 'shrug']])} face="neutral" x={900} y={FEET} s={0.8} f={f} seed={21} flip />
    <Burst x={780} y={900} w={240} text="SMALL" k={popS(f, at('s21', 5))} size={50} />
  </Cam>
}
// s22 a — add them together: the things stack into a tower, calendar days X out
const S22a: InkShot = ({ f }) => {
  const t0 = at('s22', 1)
  return <Cam x={540} y={keyed(f, [[at('s22'), 1200], [at('s22', 8), 1080]])} z={keyed(f, [[at('s22'), 1.0], [at('s22', 8), 0.92]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#EAF2E0" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#CFC0A3" {...ink()} />
    {Array.from({ length: 9 }, (_, i) => { const k = popS(f, t0 + i * 3, 6), y = 1490 - i * 104
      return k > 0 ? <g key={i} transform={`translate(${540 + Math.sin(i * 2.1) * 26} ${y}) scale(${k})`}>
        <rect x={-150} y={-100} width={300} height={100} rx={10} fill={['#E6BF52', '#7FB3D5', '#F29AC2', '#9BD27F', '#F2C9A0'][i % 5]} {...ink()} />
        <text x={0} y={-36} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 40 }}>{['$80', '$15', '$300', '$45', '$60', '$25', '$120', '$15', '$90'][i]}</text>
      </g> : null })}
    <Burst x={840} y={760} w={280} text="+ + +" k={popS(f, at('s22', 3))} size={56} />
  </Cam>
}
// s22 b — working entire days just to pay for it: calendar of days crossed out, you at the desk
const S22b: InkShot = ({ f }) => {
  const d0 = at('s22', 9)
  return <Cam x={keyed(f, [[at('s22', 8), 540], [at('s22', 15), 600]])} y={1140} z={keyed(f, [[at('s22', 8), 1.02], [at('s22', 15), 1.08]])}>
    <OfficeDesk f={f} spin={f / 8} papers={8}>
      <Actor look="hero" pose={POSES.hold} face="sad" x={130} y={FEET} s={0.9} f={f} seed={22} />
    </OfficeDesk>
    <g transform={`translate(700 880) scale(${popS(f, at('s22', 8))})`}>
      <rect x={-260} y={-200} width={520} height={400} rx={18} fill="#FFFFFF" {...ink()} />
      <rect x={-260} y={-200} width={520} height={70} rx={18} fill={RED} {...ink()} />
      <text x={0} y={-150} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 40, letterSpacing: 4 }}>WORK DAYS</text>
      {Array.from({ length: 14 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7), k = popS(f, d0 + i * 2, 5)
        return <g key={i} transform={`translate(${-210 + c * 70} ${-80 + r * 120})`}>
          <rect x={-28} y={-40} width={56} height={90} rx={6} fill="#F2F1EC" stroke={INK} strokeWidth={3} />
          {k > 0 && <path transform={`scale(${k})`} d="M-20 -26 L20 34 M20 -26 L-20 34" stroke={RED} strokeWidth={8} strokeLinecap="round" />}
        </g> })}
    </g>
  </Cam>
}
// s22 c — "things you barely remember buying": a pile of boxes, thought bubble with "?"
const S22c: InkShot = ({ f }) => (
  <Cam x={540} y={1180} z={keyed(f, [[at('s22', 15), 1.06], [at('s22', 19), 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F1E3C8" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#C99A6B" {...ink()} />
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${620 + (i % 4) * 110 - Math.floor(i / 4) * 50} ${1500 - Math.floor(i / 4) * 96}) scale(${popS(f, at('s22', 15) + i * 2, 6)})`}>
      <rect x={-52} y={-96} width={104} height={96} rx={6} fill="#D9B98A" {...ink(4)} /><path d="M-52 -60 H52" stroke="#B89664" strokeWidth={6} />
      <path d="M0 -96 V-60" stroke="#B89664" strokeWidth={10} /></g>)}
    <Actor look="hero" pose={POSES.shrug} face="worried" x={260} y={FEET} s={0.95} f={f} seed={23} />
    <Thought x={420} y={760} k={popS(f, at('s22', 18))}><text x={0} y={36} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 110 }}>???</text></Thought>
  </Cam>
)
// s23 — the real cost: a price tag flips over → the back shows a clock
const S23: InkShot = ({ f }) => {
  const flip = clamp01((f - at('s23', 3)) / 8)
  const sx = Math.cos(flip * Math.PI)
  return <Cam x={540} y={1150} z={keyed(f, [[at('s23'), 1.0], [at('s23', 7), 1.1]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F6EBD3" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + f * 0.3} 540 1150)`} d="M540 1150 L510 300 H570Z" fill="#FFFFFF" opacity={0.4} />)}
    <g transform={`translate(540 1150) scale(${Math.abs(sx) * 2} 2)`}>
      {sx >= 0 ? <PriceTag x={0} y={0} text="$200" /> : <g>
        <path d="M-120 -60 H90 L140 0 L90 60 H-120Z" fill="#FFF7E0" {...ink()} />
        <Clock x={-14} y={0} r={46} spin={f / 30} />
      </g>}
    </g>
    <Stamp x={540} y={1460} text="REAL COST" k={popS(f, at('s23', 4))} r={-6} size={80} />
  </Cam>
}
// s24 — "not what the price tag says": the $200 tag gets a big NO sign
const S24: InkShot = ({ f }) => (
  <Cam x={540} y={1150} z={keyed(f, [[at('s24'), 1.08], [at('s24', 6), 1.0]])} sx={shake(f, at('s24', 1), 8).x}>
    <Store f={f}><Mannequin x={1580} y={1500} /></Store>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F4F2EA" opacity={0.5} />
    <PriceTag x={540} y={1150} s={1.9} r={-6} text="$200" />
    <NoSign x={530} y={1150} r={250} k={popS(f, at('s24', 1))} />
  </Cam>
)
// s25 — your life for it: hourglass on one side of the scale, the jacket on the other
const S25: InkShot = ({ f }) => {
  const life = at('s25', 5), ex = at('s25', 9)
  return <Cam x={540} y={keyed(f, [[at('s25'), 1150], [ex, 1100]])} z={keyed(f, [[at('s25'), 0.96], [ex, 1.04]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#EDE3F2" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#CDBFD8" {...ink()} />
    <Hourglass x={300} y={1180} s={1.1 * popS(f, life)} t={clamp01((f - life) / 60)} f={f} />
    {/* # an arrow loop between them = exchange */}
    <g opacity={popS(f, ex)}>
      <path d="M440 960 Q540 860 640 960" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M620 930 L650 970 L600 975Z" fill={INK} />
      <path d="M640 1400 Q540 1500 440 1400" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M460 1430 L430 1390 L480 1385Z" fill={INK} />
    </g>
    <Jacket x={790} y={1190} s={0.9 * popS(f, ex + 4)} />
    <Burst x={300} y={830} w={220} text="LIFE" k={popS(f, life)} size={58} />
  </Cam>
}
// s26 — next time: you see something you want (a shiny watch in a window), "can I afford it?" ✓
const S26: InkShot = ({ f }) => {
  const want = at('s26', 7), afford = at('s26', 15)
  return <Cam x={keyed(f, [[at('s26'), 600], [want, 640]])} y={keyed(f, [[at('s26'), 1180], [afford, 1140]])} z={keyed(f, [[at('s26'), 0.92], [want, 1.0], [afford, 1.06]])}>
    <Street f={f} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [want, 'point'], [at('s26', 10), 'idle']])} face={f < want ? 'smile' : 'grin'} x={keyed(f, [[at('s26'), 900], [at('s26', 4), 800]])} y={FEET} s={0.9} f={f} seed={24} flip />
    <Sparkles x={410} y={1150} f={f} at={want} spread={160} n={6} />
    <Thought x={760} y={820} k={popS(f, at('s26', 10))} w={360} h={240}>
      <text x={-20} y={-10} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 40 }}>AFFORD IT?</text>
      <path d="M-40 40 L-6 76 L60 10" fill="none" stroke="#3E9A55" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={popS(f, afford)} />
    </Thought>
  </Cam>
}
// s27 a — "would I still buy this": you hold the jacket, the tag turns into hours
const S27a: InkShot = ({ f }) => {
  const hrs = at('s27', 15)
  return <Cam x={540} y={keyed(f, [[at('s27'), 1160], [hrs, 1100]])} z={keyed(f, [[at('s27'), 1.0], [at('s27', 5), 1.06], [hrs, 1.16]])}>
    <Store f={f}><Mannequin x={1580} y={1500} jacket={0} /></Store>
    <Actor look="hero" pose={POSES.holdUp} face={f < hrs ? 'neutral' : 'worried'} x={420} y={FEET} s={1.0} f={f} seed={25}
      held={(h) => <Jacket x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) + 70} s={0.62} />} />
    <PriceTag x={760} y={1080} s={1.1 * popS(f, at('s27', 5))} r={-8} text={f < hrs ? '$200' : '8 HRS'} col={f < hrs ? RED : INK} />
    <Sparkles x={760} y={1080} f={f} at={hrs} spread={140} n={5} />
    <Mark x={560} y={760} k={popS(f, at('s27', 2))} ch="?" />
  </Cam>
}
// s27 b — "with hours of my life": the hourglass drains into the jacket (stays until the CTA)
const S27b: InkShot = ({ f }) => {
  const life = at('s27', 18)
  return <Cam x={540} y={1150} z={keyed(f, [[at('s27', 15), 1.12], [life + 20, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#2E2A4A" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.1} />
    <Hourglass x={540} y={1150} s={1.6} t={clamp01((f - at('s27', 15)) / 50)} f={f} />
    <Slam x={540} y={860} text="HOURS" k={slamS(f, at('s27', 15))} size={160} />
    <Burst x={540} y={1560} w={300} text="MY LIFE" k={popS(f, life)} size={60} />
  </Cam>
}
// s28 — Follow: you wave, sparkles (owner's closing line)
const S28: InkShot = ({ f }) => (
  <Cam x={560} y={1160} z={keyed(f, [[at('s28'), 0.96], [at('s28', 3) + 20, 1.02]])}>
    <Street f={f} />
    <Actor look="hero" pose={poseAt(f, [[0, 'wave']])} face="grin" x={560} y={FEET} s={0.95} f={f} seed={26} />
    <Confetti f={f} at={at('s28')} x={560} w={1100} top={500} n={50} />
    <Sparkles x={560} y={950} f={f} at={at('s28', 3)} spread={260} n={6} />
  </Cam>
)

// ============================================================ the cut list + sound
const SHOTS: [number, InkShot][] = [
  [0, S1], [at('s2'), S2], [at('s3'), S3a], [at('s3', 11), S3b], [at('s4'), S4], [at('s5'), S5],
  [at('s6'), S6], [at('s7'), S7], [at('s8'), S8], [at('s9'), S9], [at('s10'), S10], [at('s11'), S11],
  [at('s12'), S12], [at('s13'), S13], [at('s14'), S14], [at('s15'), S15], [at('s16'), S16], [at('s17'), S17],
  [at('s18'), S18], [at('s19'), S19], [at('s20'), S20], [at('s21'), S21], [at('s22'), S22a], [at('s22', 8), S22b],
  [at('s22', 15), S22c], [at('s23'), S23], [at('s24'), S24], [at('s25'), S25], [at('s26'), S26], [at('s27'), S27a],
  [at('s27', 15), S27b], [at('s28'), S28],
]
type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [at('s1', 7), 'pop', 0.4],
  [at('s2', 1), 'swish', 0.35], [at('s2', 3), 'impact', 0.5], [at('s2', 7) + 4, 'ding', 0.45], [at('s2', 9), 'thud', 0.45],
  [at('s3', 2), 'pop', 0.35], [at('s3', 10) + 3, 'impact', 0.45], [at('s3', 12), 'whoosh', 0.35],
  [at('s4'), 'swish', 0.3], [at('s4', 5), 'chime', 0.45], [at('s4', 6), 'pop', 0.35], [at('s4', 8), 'pop', 0.35],
  [at('s5', 2), 'thud', 0.45], [at('s5', 5), 'softpop', 0.4],
  [at('s6'), 'swish', 0.3], [at('s6', 4), 'impact', 0.5], [at('s6', 6), 'pop', 0.4],
  [at('s7'), 'swish', 0.3], [at('s7', 3), 'impact', 0.5], [at('s7', 3) + 6, 'pop', 0.4],
  [at('s8'), 'whoosh', 0.3], ...Array.from({ length: 8 }, (_, i): Sfx => [at('s8', 7) + i * 3, 'tick', 0.25]), [at('s8', 7), 'impact', 0.5],
  [at('s9'), 'swish', 0.3], [at('s9', 4), 'impact', 0.5],
  [at('s10'), 'whoosh', 0.3], [at('s10', 1), 'pop', 0.35], [at('s10', 3), 'pop', 0.35], [at('s10', 8), 'thud', 0.5], [at('s10', 8) + 10, 'impact', 0.45],
  [at('s11'), 'swish', 0.3], [at('s11', 3), 'ding', 0.45], [at('s11', 6), 'thud', 0.45],
  [at('s12'), 'whoosh', 0.3], [at('s12', 3), 'cash', 0.5], [at('s12', 7), 'thud', 0.4],
  [at('s13'), 'swish', 0.3], [at('s13', 4), 'chime', 0.5], [at('s13', 4) + 6, 'softpop', 0.4],
  [at('s14'), 'impact', 0.45], [at('s14', 6), 'whoosh', 0.3],
  [at('s15'), 'whoosh', 0.4], [at('s15', 2), 'swish', 0.3],
  [at('s16'), 'swish', 0.3], [at('s16', 3), 'pop', 0.35], [at('s16', 9), 'thud', 0.45],
  [at('s17'), 'swish', 0.3], [at('s17', 5), 'click', 0.4], [at('s17', 7), 'click', 0.4], [at('s17', 9), 'click', 0.4], [at('s17', 11), 'click', 0.4], [at('s17', 11) + 4, 'thud', 0.4],
  [at('s18'), 'whoosh', 0.3], [at('s18', 1), 'impact', 0.5], [at('s18', 6), 'softpop', 0.35],
  [at('s19'), 'swish', 0.3], [at('s19', 1), 'impact', 0.5], [at('s19', 7), 'pop', 0.4],
  [at('s20'), 'whoosh', 0.3], [at('s20', 1), 'impact', 0.5], [at('s20', 4), 'chime', 0.4], [at('s20', 9), 'pop', 0.35], [at('s20', 11), 'thud', 0.4],
  [at('s21'), 'pop', 0.35], [at('s21') + 3, 'pop', 0.3], [at('s21') + 6, 'pop', 0.3], [at('s21', 5), 'softpop', 0.4],
  [at('s22'), 'swish', 0.3], ...Array.from({ length: 9 }, (_, i): Sfx => [at('s22', 1) + i * 3, 'thump', 0.25]),
  [at('s22', 8), 'whoosh', 0.3], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s22', 9) + i * 4, 'tick', 0.25]),
  [at('s22', 15), 'swish', 0.3], [at('s22', 18), 'pop', 0.4],
  [at('s23'), 'whoosh', 0.3], [at('s23', 3), 'flutter', 0.4], [at('s23', 4), 'impact', 0.5],
  [at('s24'), 'swish', 0.3], [at('s24', 1), 'crack', 0.45],
  [at('s25'), 'whoosh', 0.3], [at('s25', 5), 'chime', 0.45], [at('s25', 9), 'swish', 0.35],
  [at('s26'), 'whoosh', 0.3], [at('s26', 7), 'ding', 0.4], [at('s26', 10), 'pop', 0.4], [at('s26', 15), 'softpop', 0.4],
  [at('s27'), 'swish', 0.3], [at('s27', 2), 'pop', 0.35], [at('s27', 5), 'pop', 0.35], [at('s27', 15), 'impact', 0.5], [at('s27', 18), 'thud', 0.45],
  [at('s28'), 'chime', 0.45], [at('s28', 3), 'softpop', 0.4],
]

export const InkJacket = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at('s23')],
})
void prog; void lerp; void Cloud; void PassingCar; void MoneyRain; void C; void FEET
