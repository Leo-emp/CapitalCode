// ============================================================
// INK SHORT — "The ATM Cheat Code" (owner script 2026-12-14, verbatim; ref5 ink style, our usual cast).
// Job: temp/jobs/20261214-1436_the-atm-cheat-code
// Voice: Andrew HD, ink payday settings (−14.2 LUFS, slow limiter, smoothing), owner: "go with this".
// Story: broke on the 25th → one $3,000 ATM in a busy bar → $3 fee, bar keeps 50¢, you keep $2.50 →
//   300 withdrawals = $750/month → packed Friday night, line out the door → nightclub, laundromat, county fair →
//   20 machines, $15,000/month → "your employees are metal boxes". Hero = "you" (every "you" line).
// Every shot is cued to the frame its words are spoken: at('s8', 3) = 4th word of sentence s8.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, NoSign, popS, slamS, shake, keyed, clamp01, hash } from '../kit'
import { poseAt, walkPose, POSES } from '../you'
// # owner 2026-12-12: our exact usual cast (HD rig)
import { Actor } from '../cast'
import { Sky, Hills, Ground, GROUND, Tree, Calendar, PovHands } from '../props'
import { Phone, AppRow, PhoneHand, Confetti, MoneyRain } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
// # start frame of word k of sentence sid
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const ATM_FRAMES = DATA.frames
const FEET = 1585
const HERO_SKIN = '#2B4470', HERO_SLEEVE = '#2AA8F2'
const GREEN = '#2E9A4E'

// ============================================================ props drawn for this video
// # THE ATM: steel cabinet, blue header "ATM", screen (smile face when happy), keypad, card slot, cash slot.
// # face: 'smile' | 'wink' | 'none'; cash 0..1 = bills sliding out of the slot
const Atm: React.FC<{ x: number; y: number; s?: number; face?: 'smile' | 'wink' | 'none'; cash?: number; screen?: string; tie?: boolean; open?: number }> = ({ x, y, s = 1, face = 'smile', cash = 0, screen, tie, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={150} ry={16} fill="#00000026" />
    {/* # cabinet */}
    <rect x={-120} y={-560} width={240} height={560} rx={18} fill="#C9D2DE" {...ink()} />
    <rect x={40} y={-560} width={80} height={560} rx={0} fill="url(#ht)" opacity={0.14} />
    {/* # header */}
    <rect x={-120} y={-560} width={240} height={90} rx={18} fill="#2F6FD6" {...ink()} />
    <text x={0} y={-497} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 58, letterSpacing: 6 }}>ATM</text>
    {/* # screen */}
    <rect x={-88} y={-450} width={176} height={130} rx={12} fill="#2B3440" {...ink(5)} />
    <rect x={-76} y={-438} width={152} height={106} rx={8} fill="#BFF5EE" />
    {screen ? <text x={0} y={-372} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: screen.length > 5 ? 30 : 44 }}>{screen}</text>
      : face !== 'none' && <g>
        <circle cx={-28} cy={-398} r={9} fill={INK} />
        {face === 'wink' ? <path d="M18 -398 h22" stroke={INK} strokeWidth={6} strokeLinecap="round" /> : <circle cx={28} cy={-398} r={9} fill={INK} />}
        <path d="M-30 -368 Q0 -346 30 -368" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </g>}
    {/* # keypad + card slot */}
    <rect x={-80} y={-300} width={110} height={100} rx={8} fill="#E8ECF2" {...ink(4)} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-72 + (i % 3) * 34} y={-292 + Math.floor(i / 3) * 31} width={26} height={24} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />)}
    <rect x={44} y={-290} width={56} height={14} rx={4} fill={INK} />
    <rect x={44} y={-270} width={56} height={6} rx={2} fill="#3EB489" />
    {/* # cash slot + bills */}
    <rect x={-70} y={-170} width={140} height={22} rx={6} fill={INK} />
    {cash > 0 && <g transform={`translate(0 ${-160 + cash * 70})`}>
      <rect x={-56} y={0} width={112} height={cash * 90} rx={4} fill={C.money} {...ink(4)} />
    </g>}
    {/* # back door open for refills */}
    {open > 0 && <g transform={`translate(120 -540) scale(${1 - open * 0.85} 1)`}>
      <rect x={0} y={0} width={-240} height={520} rx={14} fill="#B4BFCC" {...ink()} transform="scale(-1 1)" />
    </g>}
    {tie && <g transform="translate(0 -470)"><path d="M-16 0 H16 L8 14 L20 90 L0 110 L-20 90 L-8 14Z" fill={RED} {...ink(4)} /></g>}
  </g>
)
// # cup of instant noodles with steam
const Noodles: React.FC<{ x: number; y: number; s?: number; f: number; empty?: boolean }> = ({ x, y, s = 1, f, empty }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-80 -150 H80 L62 0 H-62Z" fill="#FFF7E0" {...ink()} />
    <rect x={-80} y={-110} width={160} height={46} fill={RED} {...ink(4)} />
    <text x={0} y={-76} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 30, letterSpacing: 2 }}>NOODLES</text>
    {!empty && <g>
      <ellipse cx={0} cy={-150} rx={80} ry={18} fill="#F2C94C" {...ink(4)} />
      {[-30, 0, 30].map((dx, i) => <path key={i} d={`M${dx} -160 q-14 -40 0 -80`} fill="none" stroke="#C9A43A" strokeWidth={6} />)}
      {Array.from({ length: 3 }, (_, i) => { const t = ((f + i * 14) % 42) / 42
        return <path key={i} d={`M${-24 + i * 24} ${-180 - t * 90} q14 -16 0 -32 q-14 -16 0 -32`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.9 * (1 - t)} /> })}
    </g>}
    {empty && <ellipse cx={0} cy={-150} rx={80} ry={18} fill="#E8D6B0" {...ink(4)} />}
  </g>
)
// # a dollar bill (simple, readable small)
const Note: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-36} width={140} height={72} rx={8} fill={C.money} {...ink(4)} />
    <circle r={20} fill="#C9E8B5" stroke={INK} strokeWidth={3} />
    <text x={0} y={9} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 26 }}>$</text>
  </g>
)
// # coin
const Coin: React.FC<{ x: number; y: number; r?: number; t?: string }> = ({ x, y, r = 40, t = '$' }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={C.gold} {...ink(4)} />
    <circle r={r * 0.72} fill="none" stroke={C.goldD} strokeWidth={4} />
    <text x={0} y={r * 0.32} textAnchor="middle" fill={C.goldD} style={{ fontFamily: 'Anton', fontSize: r * 0.9 }}>{t}</text>
  </g>
)
// # glass tip jar with a label
const Jar: React.FC<{ x: number; y: number; s?: number; label: string; fill?: number }> = ({ x, y, s = 1, label, fill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 -200 H80 V-10 Q80 0 70 0 H-70 Q-80 0 -80 -10Z" fill="#E6F4FB" {...ink()} />
    {fill > 0 && <rect x={-74} y={-6 - 180 * fill} width={148} height={180 * fill} rx={6} fill={C.gold} opacity={0.9} />}
    <rect x={-90} y={-224} width={180} height={30} rx={8} fill="#B4BFCC" {...ink(4)} />
    <rect x={-60} y={-130} width={120} height={56} rx={8} fill="#FFFFFF" {...ink(4)} />
    <text x={0} y={-90} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 34 }}>{label}</text>
  </g>
)
// # speech bubble
const Bubble: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tail?: number; children?: React.ReactNode }> = ({ x, y, k, w = 320, h = 150, tail = -1, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${tail * 40} ${h / 2 - 6} L${tail * 90} ${h / 2 + 60} L${tail * 100} ${h / 2 - 6}Z`} fill="#FFFFFF" {...ink(5)} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.4} fill="#FFFFFF" {...ink()} />
    {children}
  </g>
)
// # thought bubble
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x, y, k, w = 320, h = 220, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={-w * 0.42} cy={h * 0.62} r={16} fill="#FFFFFF" {...ink(4)} />
    <circle cx={-w * 0.3} cy={h * 0.48} r={26} fill="#FFFFFF" {...ink(4)} />
    <ellipse rx={w / 2} ry={h / 2} fill="#FFFFFF" {...ink()} />
    {children}
  </g>
)
// # card reader on the bar counter (sparks + ERROR when broken)
const CardReader: React.FC<{ x: number; y: number; s?: number; f: number; broken?: number }> = ({ x, y, s = 1, f, broken = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-200} width={140} height={200} rx={16} fill="#3A3F4A" {...ink()} />
    <rect x={-52} y={-180} width={104} height={64} rx={6} fill={broken > 0 ? '#FFB3B3' : '#BFF5EE'} {...ink(3)} />
    {broken > 0 && <text x={0} y={-136} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 30 }}>ERROR</text>}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-44 + (i % 3) * 32} y={-96 + Math.floor(i / 3) * 34} width={24} height={24} rx={4} fill="#5A606C" />)}
    {broken > 0 && Array.from({ length: 5 }, (_, i) => { const a = i * 72 + f * 12, l = 30 + 20 * Math.abs(Math.sin(f / 3 + i))
      return <path key={i} transform={`rotate(${a} 0 -150)`} d={`M0 -230 l8 -${l * 0.5} l-12 6 l8 -${l * 0.5}`} fill="none" stroke="#FFD447" strokeWidth={6} strokeLinecap="round" opacity={broken} /> })}
  </g>
)
// # empty office chair (for "no staff")
const Chair: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-70} y={-300} width={140} height={150} rx={30} fill="#5E8BEA" {...ink()} />
    <rect x={-80} y={-160} width={160} height={40} rx={14} fill="#3E63B5" {...ink()} />
    <path d="M0 -120 V-40 M-70 0 L0 -40 L70 0" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </g>
)
// # empty shelf (for "no stock")
const EmptyShelf: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-420} width={340} height={420} fill="#D9B98A" {...ink()} />
    {[-300, -170].map((sy) => <rect key={sy} x={-170} y={sy} width={340} height={18} fill="#B9844F" {...ink(4)} />)}
    <Cobweb x={-168} y={-418} s={0.6} k={1} />
  </g>
)
const Cobweb: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={0.85}>
    {[0, 22, 45, 68, 90].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 H130" stroke="#FFFFFF" strokeWidth={3} />)}
    {[40, 80, 120].map((r) => <path key={r} d={`M${r} 0 Q${r * 0.8} ${r * 0.35} ${r * 0.7} ${r * 0.7} Q${r * 0.35} ${r * 0.8} 0 ${r}`} fill="none" stroke="#FFFFFF" strokeWidth={3} />)}
  </g>
)
// # thermometer (sick)
const Thermo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-200} width={44} height={180} rx={22} fill="#FFFFFF" {...ink()} />
    <circle cx={0} cy={-10} r={36} fill={RED} {...ink()} />
    <rect x={-8} y={-170} width={16} height={150} rx={8} fill={RED} />
  </g>
)

// ============================================================ sets
// # tiny night apartment (the 25th): window with moon, wall calendar, small table
const Apartment: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <rect x={-400} y={0} width={2000} height={2200} fill="#E7DCC8" />
  {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-400 + i * 130} y={0} width={64} height={1500} fill="#E0D3BC" />)}
  <rect x={-400} y={1500} width={2000} height={700} fill="#A98A6B" {...ink()} />
  <rect x={640} y={560} width={360} height={420} rx={10} fill="#22305C" {...ink()} />
  <circle cx={900} cy={660} r={42} fill="#FFF3B5" {...ink(4)} /><circle cx={920} cy={646} r={36} fill="#22305C" />
  {[[690, 700], [780, 620], [740, 880], [950, 840]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 6 + i)} />)}
  <path d="M820 560 V980 M640 770 H1000" stroke={INK} strokeWidth={8} />
  {children}
</g>
// # the bar: brick wall, neon "THE TIPSY OWL", bottles, counter; night 0..1 makes it a packed Friday
const Bar: React.FC<{ f: number; packed?: boolean; children?: React.ReactNode }> = ({ f, packed, children }) => <g>
  <rect x={-400} y={0} width={2400} height={2200} fill={packed ? '#5B3B5E' : '#C27A5A'} />
  {Array.from({ length: 40 }, (_, r) => <path key={r} d={`M-400 ${r * 60} H2000`} stroke={packed ? '#4A2F4D' : '#A9654A'} strokeWidth={4} />)}
  {Array.from({ length: 40 }, (_, r) => Array.from({ length: 14 }, (_, c) => <path key={`${r}-${c}`} d={`M${-400 + c * 180 + (r % 2) * 90} ${r * 60} v60`} stroke={packed ? '#4A2F4D' : '#A9654A'} strokeWidth={4} />))}
  {/* # neon sign */}
  <g transform="translate(560 640)">
    <rect x={-300} y={-80} width={600} height={130} rx={20} fill="#2A1F33" {...ink()} />
    <text x={0} y={22} textAnchor="middle" fill="#FFD447" style={{ fontFamily: 'Anton', fontSize: 74, letterSpacing: 6, filter: 'drop-shadow(0 0 10px #FFB800)' }}>THE TIPSY OWL</text>
  </g>
  {/* # shelf of bottles */}
  <rect x={-200} y={960} width={1500} height={20} fill="#8C5E33" {...ink(4)} />
  {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${-150 + i * 105} 960)`}>
    <rect x={-20} y={-110} width={40} height={110} rx={10} fill={['#3EB489', '#B07CE8', '#F28A3C', '#5E8BEA'][i % 4]} {...ink(3)} />
    <rect x={-8} y={-140} width={16} height={34} fill={['#2E8A69', '#8659B8', '#C96A22', '#3E63B5'][i % 4]} {...ink(3)} />
  </g>)}
  {/* # counter */}
  <rect x={-400} y={1320} width={2400} height={260} fill="#8C5E33" {...ink()} />
  <rect x={-400} y={1300} width={2400} height={36} fill="#B9844F" {...ink()} />
  <rect x={-400} y={1580} width={2400} height={700} fill="#6B4A33" {...ink()} />
  {packed && Array.from({ length: 10 }, (_, i) => { const t = ((f * 1.2 + i * 40) % 400) / 400
    return <text key={i} x={-200 + i * 180 + Math.sin(f / 10 + i) * 30} y={1100 - t * 500} fill={['#FFD447', '#F29AC2', '#8AE8DC'][i % 3]} opacity={1 - t} style={{ fontFamily: 'Anton', fontSize: 60 }}>♪</text> })}
  {children}
</g>
// # street with the bar front + door (for "put it by the door" / "line out the door")
const BarFront: React.FC<{ f: number; night?: boolean; children?: React.ReactNode }> = ({ f, night, children }) => <g>
  <Sky w={2400} h={1300} f={f} sunX={1200} sunY={500} />
  {night && <rect x={-400} y={0} width={2800} height={1300} fill="#1D2A55" opacity={0.85} />}
  <Hills w={2400} y={1120} />
  <Ground w={2400} f={f} cars={!night} />
  {night && <rect x={-400} y={1100} width={2800} height={1200} fill="#1D2A55" opacity={0.35} />}
  <g transform="translate(540 1500)">
    <rect x={-480} y={-760} width={960} height={760} fill="#B5654A" {...ink()} />
    {Array.from({ length: 12 }, (_, r) => <path key={r} d={`M-480 ${-760 + r * 64} H480`} stroke="#9A513A" strokeWidth={4} />)}
    <rect x={-300} y={-720} width={600} height={110} rx={18} fill="#2A1F33" {...ink()} />
    <text x={0} y={-645} textAnchor="middle" fill="#FFD447" style={{ fontFamily: 'Anton', fontSize: 62, letterSpacing: 6, filter: night ? 'drop-shadow(0 0 12px #FFB800)' : undefined }}>THE TIPSY OWL</text>
    <rect x={-420} y={-540} width={300} height={300} rx={8} fill={night ? '#FFE08A' : C.glass} {...ink()} />
    <rect x={-80} y={-480} width={220} height={480} rx={8} fill="#5A3A28" {...ink()} />
    <circle cx={110} cy={-230} r={10} fill={C.gold} {...ink(3)} />
    <rect x={180} y={-540} width={260} height={300} rx={8} fill={night ? '#FFE08A' : C.glass} {...ink()} />
    <rect x={240} y={-760} width={240} height={760} fill="url(#ht)" opacity={0.1} />
  </g>
  {children}
</g>
// # an office desk by a window (the day job)
const OfficeDesk: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <rect x={-400} y={0} width={2000} height={2200} fill="#E4E8EE" />
  <rect x={-400} y={1450} width={2000} height={800} fill="#9AA5B2" {...ink()} />
  <rect x={560} y={500} width={460} height={520} rx={10} fill="#CFE8F2" {...ink()} />
  {[[600, 760, 100, 260], [720, 700, 90, 320], [830, 790, 120, 230], [960, 740, 60, 280]].map(([bx, by, bw, bh], i) => <rect key={i} x={bx} y={by} width={bw} height={bh} fill="#9CCBE0" {...ink(3)} />)}
  <path d="M790 500 V1020 M560 760 H1020" stroke={INK} strokeWidth={8} />
  <rect x={-120} y={1220} width={1100} height={40} fill={C.wood} {...ink()} />
  <path d="M-80 1260 V1520 M940 1260 V1520" stroke={INK} strokeWidth={14} />
  <rect x={300} y={1000} width={300} height={200} rx={12} fill="#2F3B46" {...ink()} />
  <rect x={318} y={1018} width={264} height={150} rx={6} fill="#BFF5EE" />
  <path d="M440 1200 V1222 M400 1222 H480" stroke={INK} strokeWidth={10} />
  {children}
</g>

// ============================================================ the shots
// s1 — night apartment: the wall calendar flips to 25, you stare at it
const S1: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[0, 520], [at('s1', 2), 560]])} y={keyed(f, [[0, 1180], [at('s1', 2) + 10, 1120]])} z={keyed(f, [[0, 0.98], [at('s1', 2), 1.04], [at('s1', 2) + 4, 1.16]], (t) => t)}>
    <Apartment f={f}>
      <Calendar x={360} y={880} s={1.2 * popS(f, 2)} top="THIS MONTH" big={f < at('s1', 2) ? '24' : '25'} />
      <Actor look="hero" pose={POSES.idle} face={f < at('s1', 2) ? 'neutral' : 'worried'} x={780} y={FEET + 20} s={0.95} f={f} seed={1} flip />
    </Apartment>
    <Mark x={620} y={860} k={popS(f, at('s1', 2) + 4)} ch="!" />
  </Cam>
)
// s2 — POV phone: banking app, payday in 5 days, balance $11
const S2: InkShot = ({ f }) => (
  <Cam x={540} y={1100} z={keyed(f, [[at('s2'), 1.06], [at('s2', 10), 1.0], [at('s2', 10) + 3, 1.12]], (t) => t)} sx={shake(f, at('s2', 10), 6).x}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#DCE6F2" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.05} />
    <PhoneHand x={540} y={1060} sleeve={HERO_SLEEVE} skin={HERO_SKIN} />
    <Phone x={540} y={1250} s={1.4} title="My Bank">
      <AppRow y={-170} label="Payday in" value="5 days" k={popS(f, at('s2'))} />
      <AppRow y={-90} label="Rent" value="paid ✓" k={popS(f, at('s2', 3))} />
      <g transform={`translate(0 40) scale(${popS(f, at('s2', 9))})`}>
        <text x={0} y={-10} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 24 }}>BALANCE</text>
        <text x={0} y={60} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 80 }}>$11.00</text>
      </g>
    </Phone>
    <Slam x={540} y={870} text="$11" k={slamS(f, at('s2', 10))} size={220} />
  </Cam>
)
// s3 — noodles for dinner; s4 "Again." the empty cups pile up beside you
const S3: InkShot = ({ f }) => {
  const again = at('s4')
  return <Cam x={keyed(f, [[at('s3'), 520], [again, 560]])} y={keyed(f, [[at('s3'), 1180], [again, 1180], [again + 4, 1220]], (t) => t)} z={keyed(f, [[at('s3'), 0.98], [again, 1.04], [again + 4, 1.14]], (t) => t)}>
    <Apartment f={f}>
      <rect x={100} y={1260} width={860} height={36} fill={C.wood} {...ink()} />
      <path d="M150 1296 V1540 M910 1296 V1540" stroke={INK} strokeWidth={14} />
      <Actor look="hero" pose={POSES.hold} face={f < again ? 'sad' : 'worried'} x={300} y={FEET + 20} s={0.95} f={f} seed={2} />
      <Noodles x={540} y={1262} s={1.0 * popS(f, at('s3', 2))} f={f} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${720 + (i % 3) * 90} ${1262 - Math.floor(i / 3) * 140}) scale(${popS(f, again + i * 3, 6)})`}><Noodles x={0} y={0} s={0.55} f={f} empty /></g>)}
    </Apartment>
    <Burst x={820} y={900} w={260} text="AGAIN." k={popS(f, again)} size={56} />
  </Cam>
}
// s5 — idea: lightbulb, "side income" thought bubble with a coin
const S5: InkShot = ({ f }) => (
  <Cam x={540} y={keyed(f, [[at('s5'), 1180], [at('s5', 7), 1100]])} z={keyed(f, [[at('s5'), 1.0], [at('s5', 7), 1.1]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F6E7C1" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36 + f * 0.4} 540 1000)`} d="M540 1000 L500 200 H580Z" fill="#FFFFFF" opacity={0.35} />)}
    <rect x={-300} y={1520} width={1700} height={900} fill="#E3CFA0" {...ink()} />
    <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at('s5', 2), 'pointUp']])} face={f < at('s5', 6) ? 'neutral' : 'grin'} x={360} y={FEET} s={1.0} f={f} seed={3} />
    <Thought x={720} y={820} k={popS(f, at('s5', 6))} w={380} h={240}>
      <Coin x={-90} y={0} r={56} />
      <text x={50} y={-6} textAnchor="middle" fill={GREEN} style={{ fontFamily: 'Anton', fontSize: 52 }}>SIDE</text>
      <text x={50} y={52} textAnchor="middle" fill={GREEN} style={{ fontFamily: 'Anton', fontSize: 52 }}>INCOME</text>
    </Thought>
  </Cam>
)
// s6 — what you DON'T want: second boss, a shift, customers yelling — each pops then gets a NO sign
const S6: InkShot = ({ f }) => {
  const b = at('s6', 2), sh = at('s6', 8), y = at('s6', 10)
  return <Cam x={540} y={1150} z={keyed(f, [[at('s6'), 1.0], [at('s6', 14), 1.06]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#F1E6F5" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.05} />
    {/* # boss pointing */}
    <g transform={`translate(270 1080) scale(${popS(f, b)})`}>
      <rect x={-210} y={-330} width={420} height={480} rx={22} fill="#E4E8EE" {...ink()} />
      <Actor look="pdManager" pose={POSES.point} face="smug" x={0} y={130} s={0.5} f={f} seed={4} />
      <NoSign x={0} y={-90} r={170} k={popS(f, at('s6', 6))} />
    </g>
    {/* # shift: punch clock */}
    <g transform={`translate(810 1080) scale(${popS(f, sh)})`}>
      <rect x={-210} y={-330} width={420} height={480} rx={22} fill="#E9F2E0" {...ink()} />
      <rect x={-90} y={-230} width={180} height={240} rx={16} fill="#B9BDB5" {...ink()} />
      <circle cx={0} cy={-150} r={58} fill="#FFFFFF" {...ink(4)} />
      <path transform={`rotate(${f * 8} 0 -150)`} d="M0 -150 V-196" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <rect x={-50} y={-60} width={100} height={50} rx={6} fill="#FFF7E0" {...ink(3)} />
      <text x={0} y={110} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 52 }}>9 TO 5</text>
      <NoSign x={0} y={-90} r={170} k={popS(f, sh + 8)} />
    </g>
    {/* # customer yelling */}
    <g transform={`translate(540 1560) scale(${popS(f, y)})`}>
      <rect x={-240} y={-250} width={480} height={300} rx={22} fill="#FCE3D9" {...ink()} />
      <Actor look="ubWet" pose={POSES.point} face="shock" x={-90} y={200} s={0.46} f={f} seed={5} flip />
      <Burst x={110} y={-120} w={200} text="#@%!" k={popS(f, at('s6', 11))} size={44} />
      <NoSign x={0} y={-100} r={150} k={popS(f, at('s6', 14))} />
    </g>
  </Cam>
}
// s7 — "so you do something boring": grey room, you yawn next to a plain box
const S7: InkShot = ({ f }) => (
  <Cam x={540} y={1170} z={keyed(f, [[at('s7'), 1.06], [at('s7', 4) + 10, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#D9DCE2" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#B9BDC6" {...ink()} />
    <Actor look="hero" pose={POSES.shrug} face={f < at('s7', 4) ? 'neutral' : 'cool'} x={420} y={FEET} s={1.0} f={f} seed={6} />
    <Burst x={760} y={920} w={260} text="BORING." k={popS(f, at('s7', 4))} size={56} />
    <g opacity={0.7}>{['z', 'z', 'z'].map((t, i) => <text key={i} x={560 + i * 40} y={1000 - i * 50 - ((f / 3) % 20)} fill={INK} style={{ fontFamily: 'Anton', fontSize: 40 + i * 10 }}>{t}</text>)}</g>
  </Cam>
)
// s8 — the ATM arrives on a hand truck: $3,000
const S8: InkShot = ({ f }) => {
  const atm = at('s8', 3)
  const ax = keyed(f, [[at('s8'), 1300], [atm, 640]], (t) => 1 - (1 - t) ** 3)
  return <Cam x={keyed(f, [[at('s8'), 600], [atm, 560]])} y={1150} z={keyed(f, [[at('s8'), 0.96], [atm, 1.0], [at('s8', 8), 1.06]])} sx={shake(f, at('s8', 6), 6).x}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#E3EEF2" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#B9A58B" {...ink()} />
    <Atm x={ax} y={1560} s={1.05} face={f < atm ? 'none' : 'smile'} />
    {f < atm && <SpeedLines x={ax + 160} y={1200} h={300} o={1} dir={-1} f={f} />}
    <Actor look="hero" pose={f < atm ? POSES.idle : POSES.thumbs} face="grin" x={260} y={FEET} s={0.95} f={f} seed={7} />
    <Slam x={540} y={820} text="$3,000" k={slamS(f, at('s8', 6))} size={190} />
  </Cam>
}
// s9 + s10 — NO STAFF (empty chair) / NO STOCK (empty shelf), the ATM between them
const S9: InkShot = ({ f }) => (
  <Cam x={540} y={1160} z={keyed(f, [[at('s9'), 1.0], [at('s10', 1) + 10, 1.06]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#EDE6DA" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#C9B79A" {...ink()} />
    <Atm x={540} y={1560} s={0.9} face="smile" />
    <g opacity={popS(f, at('s9'))}><Chair x={180} y={1560} s={1.0} /></g>
    <NoSign x={180} y={1390} r={140} k={popS(f, at('s9', 1))} />
    <g opacity={popS(f, at('s10'))}><EmptyShelf x={900} y={1560} s={0.8} /></g>
    <NoSign x={900} y={1390} r={150} k={popS(f, at('s10', 1))} />
    <Stamp x={180} y={1100} text="STAFF" k={popS(f, at('s9', 1))} r={-6} size={54} col={INK} />
    <Stamp x={900} y={1100} text="STOCK" k={popS(f, at('s10', 1))} r={6} size={54} col={INK} />
  </Cam>
)
// s11 — just a metal box that hands out cash: bills slide out, money flutters
const S11: InkShot = ({ f }) => {
  const cash = at('s11', 7)
  return <Cam x={540} y={keyed(f, [[at('s11'), 1150], [cash, 1220]])} z={keyed(f, [[at('s11'), 1.0], [at('s11', 3), 1.1], [cash, 1.18]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#E3F1E6" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + f * 0.3} 540 1200)`} d="M540 1200 L510 300 H570Z" fill="#FFFFFF" opacity={0.4} />)}
    <rect x={-300} y={1500} width={1700} height={900} fill="#B8D3BD" {...ink()} />
    <Atm x={540} y={1560} s={1.1} face="wink" cash={clamp01((f - cash) / 10)} />
    {f > cash && Array.from({ length: 5 }, (_, i) => { const t = clamp01((f - cash - 6 - i * 3) / 30)
      return t > 0 ? <Note key={i} x={540 + (i - 2) * 140 * t} y={1380 - 300 * t + 60 * t * t} r={(i - 2) * 20 * t} s={0.8} /> : null })}
    <Burst x={830} y={880} w={220} text="CASH" k={popS(f, cash)} size={56} />
  </Cam>
}
// s12 + s13 — it never calls in sick (thermometer NO) / never asks for a raise (bubble NO)
const S12: InkShot = ({ f }) => (
  <Cam x={540} y={1160} z={keyed(f, [[at('s12'), 1.04], [at('s13', 5) + 10, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#FFF1D6" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#E3C99A" {...ink()} />
    <Atm x={540} y={1560} s={1.0} face="smile" />
    <g transform={`translate(220 1240) scale(${popS(f, at('s12', 4))})`}><Thermo x={0} y={0} s={1.1} /></g>
    <NoSign x={220} y={1130} r={130} k={popS(f, at('s12', 4) + 6)} />
    <Bubble x={830} y={900} k={popS(f, at('s13', 5))} w={300} h={140} tail={-1}>
      <text x={0} y={20} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 56 }}>RAISE?</text>
    </Bubble>
    <NoSign x={830} y={900} r={120} k={popS(f, at('s13', 5) + 6)} />
  </Cam>
)
// s14 — you wheel the ATM to the busiest bar downtown, point at the spot by the door
const S14: InkShot = ({ f }) => {
  const door = at('s14', 13)
  const hx = keyed(f, [[at('s14'), -200], [at('s14', 4), 140]])
  return <Cam x={keyed(f, [[at('s14'), 460], [door, 600]])} y={keyed(f, [[at('s14'), 1180], [door, 1160]])} z={keyed(f, [[at('s14'), 0.9], [door, 1.0]])}>
    <BarFront f={f}>
      <Actor look="hero" pose={f < at('s14', 4) ? walkPose(f) : poseAt(f, [[at('s14', 4), 'idle'], [at('s14', 9), 'point']])} face="smile" x={hx} y={FEET} s={0.85} f={f} seed={8} />
      <Atm x={hx + 200} y={GROUND.walk + 10} s={0.62} face="smile" />
      <Actor look="stWaiter" pose={POSES.idle} face="neutral" x={1000} y={FEET} s={0.85} f={f} seed={9} flip />
      <Mark x={1000} y={980} k={popS(f, at('s14', 11))} ch="?" />
    </BarFront>
  </Cam>
}
// s15 — "yes!" because their card reader is always broken (sparks, ERROR)
const S15: InkShot = ({ f }) => {
  const brk = at('s15', 9)
  return <Cam x={keyed(f, [[at('s15'), 560], [at('s15', 5), 620]])} y={keyed(f, [[at('s15'), 1160], [brk, 1180]])} z={keyed(f, [[at('s15'), 1.0], [at('s15', 5), 1.04], [brk, 1.14]])} sx={shake(f, brk, 6).x}>
    <Bar f={f}>
      <Actor look="stWaiter" pose={poseAt(f, [[0, 'thumbs'], [at('s15', 3), 'point']])} face={f < at('s15', 3) ? 'grin' : 'worried'} x={280} y={1580} s={0.9} f={f} seed={9} />
      <CardReader x={720} y={1300} s={1.3} f={f} broken={clamp01((f - at('s15', 5)) / 6)} />
    </Bar>
    <Burst x={300} y={820} w={220} text="YES!" k={popS(f, at('s15', 2))} size={64} />
    <Stamp x={720} y={1460} text="BROKEN" k={popS(f, brk)} r={-8} size={64} />
  </Cam>
}
// s16 — POV at the ATM screen: "FEE $3.00 — ACCEPT?" a hand taps YES
const S16: InkShot = ({ f }) => {
  const fee = at('s16', 9)
  return <Cam x={540} y={1150} z={keyed(f, [[at('s16'), 1.0], [fee, 1.06], [fee + 3, 1.16]], (t) => t)}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#C27A5A" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.08} />
    {/* # giant ATM face */}
    <rect x={80} y={520} width={920} height={1500} rx={40} fill="#C9D2DE" {...ink()} />
    <rect x={80} y={520} width={920} height={160} rx={40} fill="#2F6FD6" {...ink()} />
    <text x={540} y={630} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 90, letterSpacing: 10 }}>ATM</text>
    <rect x={180} y={740} width={720} height={520} rx={24} fill="#2B3440" {...ink()} />
    <rect x={210} y={770} width={660} height={460} rx={14} fill="#BFF5EE" />
    <text x={540} y={860} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 44 }}>WITHDRAW $20</text>
    <g opacity={popS(f, fee - 6)}>
      <text x={540} y={960} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 40 }}>This ATM charges a fee of</text>
      <text x={540} y={1060} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 96 }}>$3.00</text>
    </g>
    <g transform={`translate(700 1170) scale(${popS(f, at('s16', 7))})`}>
      <rect x={-130} y={-40} width={260} height={80} rx={40} fill={GREEN} {...ink(4)} />
      <text x={0} y={18} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 44 }}>ACCEPT</text>
    </g>
    {/* # customer's finger taps ACCEPT */}
    <g transform={`translate(${keyed(f, [[at('s16'), 1100], [at('s16', 7), 760]])} ${keyed(f, [[at('s16'), 1700], [at('s16', 7), 1230]])})`}>
      <path d="M0 0 Q-10 -60 10 -70 Q30 -60 26 0 L60 240 H-40Z" fill="#E8B98F" {...ink()} />
      <path d="M-40 240 H60 L80 500 H-60Z" fill="#B07CE8" {...ink()} />
    </g>
    <Slam x={540} y={1460} text="$3" k={slamS(f, fee)} size={230} />
  </Cam>
}
// s17 + s18 — the split: $3 coin stack → 50¢ into the bar's jar, $2.50 into YOUR jar
const S17: InkShot = ({ f }) => {
  const bar = at('s17', 3), you = at('s18', 2)
  const fly = (t0: number, x0: number, x1: number, i: number) => { const t = clamp01((f - t0 - i * 3) / 14); return { x: lerp2(x0, x1, t), y: 1000 - Math.sin(t * Math.PI) * 220 + t * 200, k: t } }
  return <Cam x={540} y={1160} z={keyed(f, [[at('s17'), 1.0], [you, 1.06]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#FFF4DC" />
    <rect x={-300} y={1420} width={1700} height={900} fill="#B9844F" {...ink()} />
    <Jar x={230} y={1420} s={1.1} label="BAR" fill={clamp01((f - bar) / 20) * 0.15} />
    <Jar x={850} y={1420} s={1.3} label="YOU" fill={clamp01((f - you) / 20) * 0.75} />
    {f >= bar && (() => { const c = fly(bar, 540, 230, 0); return c.k < 1 ? <Coin x={c.x} y={c.y} r={34} t="¢" /> : null })()}
    {f >= you && [0, 1, 2, 3, 4].map((i) => { const c = fly(you, 540, 850, i); return c.k < 1 && c.k > 0 ? <Coin key={i} x={c.x} y={c.y} r={40} /> : null })}
    <Coin x={540} y={960} r={70 * popS(f, at('s17'))} />
    <Slam x={230} y={820} text="50¢" k={slamS(f, at('s17', 3))} size={150} />
    <Slam x={800} y={820} text="$2.50" k={slamS(f, at('s18', 2))} size={170} col={GREEN} colD="#1F5E31" />
  </Cam>
}
const lerp2 = (a: number, b: number, t: number) => a + (b - a) * t
// s19 — people literally pay you to get their own money: a customer pays, you grin, "OWN MONEY" stamp
const S19: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at('s19'), 520], [at('s19', 8), 600]])} y={1170} z={keyed(f, [[at('s19'), 1.0], [at('s19', 1), 1.06], [at('s19', 1) + 3, 1.16]], (t) => t)}>
    <Bar f={f}>
      <Atm x={560} y={1580} s={0.95} face="wink" cash={clamp01((f - at('s19', 2)) / 10)} />
      <Actor look="htGuestA" pose={POSES.holdUp} face="shock" x={260} y={1580} s={0.9} f={f} seed={10} />
      <Actor look="hero" pose={POSES.thumbs} face="grin" x={880} y={1580} s={0.9} f={f} seed={11} flip />
    </Bar>
    <Stamp x={560} y={900} text="THEIR OWN MONEY" k={popS(f, at('s19', 7))} r={-6} size={60} />
    <Mark x={260} y={880} k={popS(f, at('s19', 1))} ch="?" />
  </Cam>
)
// s20 — once a week you refill it with your own cash; the money comes right back (loop arrow)
const S20: InkShot = ({ f }) => {
  const back = at('s20', 13)
  return <Cam x={keyed(f, [[at('s20'), 540], [back, 600]])} y={1160} z={keyed(f, [[at('s20'), 1.04], [back, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#E6F0FA" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#B8C8DA" {...ink()} />
    <Calendar x={860} y={760} s={0.75 * popS(f, at('s20', 2))} top="EVERY" big="MON" />
    <Atm x={600} y={1560} s={1.0} face="smile" open={clamp01((f - at('s20', 4)) / 8)} />
    <Actor look="hero" pose={POSES.holdUp} face="smile" x={260} y={FEET} s={0.95} f={f} seed={12}
      held={(h) => <g>{[0, 1, 2].map((i) => <rect key={i} x={(h.l[0] + h.r[0]) / 2 - 60} y={Math.min(h.l[1], h.r[1]) - 20 - i * 26} width={120} height={26} rx={4} fill={C.money} {...ink(3)} />)}</g>} />
    {/* # the loop: money goes in, comes back */}
    <g opacity={popS(f, back)}>
      <path d="M380 1000 Q600 760 820 1000" fill="none" stroke={GREEN} strokeWidth={14} strokeLinecap="round" />
      <path d="M800 960 L840 1010 L780 1016Z" fill={GREEN} />
      <path d="M820 1120 Q600 1340 380 1120" fill="none" stroke={GREEN} strokeWidth={14} strokeLinecap="round" />
      <path d="M400 1160 L360 1110 L420 1104Z" fill={GREEN} />
    </g>
    <Burst x={600} y={880} w={280} text="COMES BACK" k={popS(f, back)} size={46} />
  </Cam>
}
// s21 — 300 withdrawals a month: a tally counter races to 300, slam $750 A MONTH, no staff chair
const S21: InkShot = ({ f }) => {
  const n = Math.round(300 * clamp01((f - at('s21')) / (at('s21', 5) - at('s21'))))
  return <Cam x={540} y={1140} z={keyed(f, [[at('s21'), 0.98], [at('s21', 10), 1.04]])} sx={shake(f, at('s21', 6), 7).x}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#E8F5E4" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + f * 0.3} 540 1150)`} d="M540 1150 L510 300 H570Z" fill="#FFFFFF" opacity={0.4} />)}
    <rect x={-300} y={1500} width={1700} height={900} fill="#BCD6B4" {...ink()} />
    <Atm x={260} y={1560} s={0.8} face="smile" cash={(f % 20) / 20} />
    <g transform="translate(760 1160)">
      <rect x={-200} y={-110} width={400} height={180} rx={20} fill="#2B3440" {...ink()} />
      <text x={0} y={40} textAnchor="middle" fill="#BFF5EE" style={{ fontFamily: 'Anton', fontSize: 120 }}>{n}</text>
      <text x={0} y={120} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 30 }}>WITHDRAWALS</text>
    </g>
    <g transform={`translate(800 1560) scale(${popS(f, at('s21', 11))})`}><Chair x={0} y={0} s={0.5} /><NoSign x={0} y={-100} r={90} k={popS(f, at('s21', 13))} /></g>
    <Slam x={540} y={760} text="$750" k={slamS(f, at('s21', 6))} size={220} col={GREEN} colD="#1F5E31" />
    <Pill x={540} y={880} text="A MONTH" k={popS(f, at('s21', 6) + 8)} />
  </Cam>
}
// s22 — Friday night, the bar is packed: dancing crowd, music notes
const CROWD = ['fanA', 'htGuestB', 'pubA', 'blFriendA', 'csPlayA', 'fanB', 'pubB', 'blFriendC', 'roomie']
const S22: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at('s22'), 420], [at('s22', 7), 640]])} y={1180} z={keyed(f, [[at('s22'), 0.9], [at('s22', 7), 0.98]])}>
    <Bar f={f} packed>
      {CROWD.map((lk, i) => <Actor key={i} look={lk} pose={i % 2 ? POSES.cheer : POSES.wave} face={i % 3 ? 'grin' : 'smile'} x={-100 + i * 150} y={1580 + (i % 2) * 30} s={0.72} f={f + i * 5} seed={20 + i} flip={i % 2 === 1} />)}
    </Bar>
    <Burst x={640} y={880} w={300} text="PACKED!" k={popS(f, at('s22', 7))} size={60} />
  </Cam>
)
// s23 — nobody carries cash; the bouncer's sign "COVER $10 · CASH ONLY"; empty pockets
const S23: InkShot = ({ f }) => (
  <Cam x={540} y={keyed(f, [[at('s23'), 1180], [at('s23', 9), 1140]])} z={keyed(f, [[at('s23'), 1.0], [at('s23', 8), 1.06], [at('s23', 8) + 3, 1.16]], (t) => t)}>
    <BarFront f={f} night>
      <Actor look="csGuard" pose={POSES.idle} face="smug" x={560} y={FEET} s={0.92} f={f} seed={30} />
      <g transform={`translate(800 1210) rotate(4) scale(${popS(f, at('s23', 5))})`}>
        <rect x={-130} y={-100} width={260} height={200} rx={14} fill="#FFF7E0" {...ink()} />
        <text x={0} y={-30} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 46 }}>COVER $10</text>
        <text x={0} y={50} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 52 }}>CASH ONLY</text>
      </g>
      <Actor look="htGuestA" pose={POSES.shrug} face="worried" x={200} y={FEET} s={0.92} f={f} seed={31} />
      {/* # inside-out pockets */}
      <g opacity={popS(f, at('s23', 1))}>{[150, 250].map((px) => <path key={px} d={`M${px} 1340 q20 50 0 70 q-20 -20 0 -70`} fill="#FFFFFF" {...ink(3)} />)}</g>
    </BarFront>
    <Mark x={200} y={920} k={popS(f, at('s23', 2))} ch="?" />
  </Cam>
)
// s24 — the line for your machine goes out the door: long follow-pan along the queue to your ATM
const LINE = ['fanA', 'blFriendB', 'pubA', 'htGuestB', 'csPlayB', 'fanB', 'blFriendD', 'pubB', 'guest2', 'roomie2']
const S24: InkShot = ({ f }) => {
  const t0 = at('s24'), t1 = at('s24', 8)
  return <Cam x={keyed(f, [[t0, 1500], [t1, 260]], (t) => 1 - (1 - t) ** 2)} y={1180} z={keyed(f, [[t0, 0.95], [t1, 1.0]])}>
    <BarFront f={f} night>
      <rect x={-500} y={900} width={500} height={700} fill="#B5654A" {...ink()} />
      <Atm x={-260} y={GROUND.walk + 10} s={0.75} face="smile" />
      {LINE.map((lk, i) => <Actor key={i} look={lk} pose={POSES.idle} face={i % 3 === 0 ? 'worried' : 'neutral'} x={-60 + i * 150} y={FEET + (i % 2) * 14} s={0.78} f={f + i * 7} seed={40 + i} flip />)}
      <Actor look="hero" pose={POSES.thumbs} face="cool" x={-420} y={FEET} s={0.85} f={f} seed={50} />
    </BarFront>
    <SpeedLines x={1100} y={1200} h={360} o={f < t1 ? 1 : 0} dir={1} f={f} />
    <Stamp x={keyed(f, [[t0, 1500], [t1, 260]], (t) => 1 - (1 - t) ** 2) + 180} y={900} text="OUT THE DOOR" k={popS(f, at('s24', 6))} r={-6} size={56} />
  </Cam>
}
// s25 — you've found a legal cheat code (cool face, game-style stamp, halftone climax)
const S25: InkShot = ({ f }) => (
  <Cam x={540} y={keyed(f, [[at('s25'), 1180], [at('s25', 5), 1120]])} z={keyed(f, [[at('s25'), 1.0], [at('s25', 4), 1.06], [at('s25', 4) + 3, 1.2]], (t) => t)}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#2E2A4A" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + f * 0.5} 540 1150)`} d="M540 1150 L500 200 H580Z" fill="#FFD447" opacity={0.18} />)}
    <rect x={-300} y={1520} width={1700} height={900} fill="#433D6B" {...ink()} />
    <Actor look="hero" pose={POSES.thumbs} face="cool" x={360} y={FEET} s={1.0} f={f} seed={51} />
    <Atm x={800} y={1560} s={0.85} face="wink" />
    <Stamp x={560} y={880} text="LEGAL CHEAT CODE" k={popS(f, at('s25', 4))} r={-6} size={70} />
    <Sparkles x={800} y={1100} f={f} at={at('s25', 4)} spread={220} n={6} />
  </Cam>
)
// s26 — a second machine in a nightclub: disco ball, purple lights
const S26: InkShot = ({ f }) => (
  <Cam x={540} y={1160} z={keyed(f, [[at('s26'), 1.06], [at('s26', 7) + 10, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#2A1840" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M540 420 L${100 + i * 180 + Math.sin(f / 12 + i) * 80} 1600 L${180 + i * 180 + Math.sin(f / 12 + i) * 80} 1600Z`} fill={['#F29AC2', '#8AE8DC', '#FFD447'][i % 3]} opacity={0.22} />)}
    <g transform="translate(540 440)">
      <path d="M0 -140 V-40" stroke={INK} strokeWidth={5} />
      <circle r={70} fill="#C9D2DE" {...ink()} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-60 + (i % 4) * 30} y={-60 + Math.floor(i / 4) * 30} width={26} height={26} fill={(i + Math.floor(f / 4)) % 3 ? '#FFFFFF' : '#8AE8DC'} opacity={0.8} />)}
    </g>
    <rect x={-300} y={1500} width={1700} height={900} fill="#1A0F2A" {...ink()} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-200 + i * 260} y={1500} width={250} height={90} fill={['#F29AC2', '#8AE8DC', '#FFD447'][(i + Math.floor(f / 10)) % 3]} opacity={0.4} />)}
    <Atm x={540} y={1560} s={1.0 * popS(f, at('s26', 3))} face="wink" />
    <Actor look="fanA" pose={POSES.cheer} face="grin" x={200} y={1580} s={0.8} f={f} seed={60} />
    <Actor look="fanB" pose={POSES.wave} face="grin" x={880} y={1580} s={0.8} f={f + 9} seed={61} flip />
    <Pill x={540} y={860} text="MACHINE #2" k={popS(f, at('s26', 3))} />
  </Cam>
)
// s27 a — laundromat (washers spinning), machine #3
const S27a: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at('s27'), 500], [at('s27', 5), 560]])} y={1160} z={keyed(f, [[at('s27'), 1.0], [at('s27', 5), 1.05]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#DDF1F2" />
    <rect x={-300} y={1500} width={1700} height={900} fill="#BFD6DA" {...ink()} />
    {Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 230} 1500)`}>
      <rect x={-100} y={-280} width={200} height={280} rx={16} fill="#F2F1EC" {...ink()} />
      <circle cx={0} cy={-130} r={70} fill="#9CCBE0" {...ink()} />
      <g transform={`rotate(${f * 14 + i * 40} 0 -130)`}>{[0, 120, 240].map((a) => <rect key={a} transform={`rotate(${a} 0 -130)`} x={-10} y={-190} width={20} height={40} rx={8} fill={['#F29AC2', '#E6BF52', '#7FB3D5'][(a / 120 + i) % 3]} />)}</g>
    </g>)}
    <Atm x={880} y={1560} s={0.9 * popS(f, at('s27', 4))} face="smile" />
    <Pill x={880} y={900} text="#3" k={popS(f, at('s27', 4))} />
  </Cam>
)
// s27 b — the county fair: ferris wheel, bunting, machine #4
const S27b: InkShot = ({ f }) => (
  <Cam x={keyed(f, [[at('s27', 6), 600], [at('s28'), 540]])} y={1160} z={keyed(f, [[at('s27', 6), 1.05], [at('s28'), 0.98]])}>
    <Sky w={1600} h={1300} f={f} sunX={900} sunY={560} />
    <Hills w={1600} y={1120} />
    <Ground w={1600} f={f} />
    <g transform="translate(300 1100)">
      <path d="M-120 420 L0 0 L120 420" fill="none" stroke={INK} strokeWidth={14} />
      <g transform={`rotate(${f * 0.8})`}>
        <circle r={300} fill="none" stroke={RED} strokeWidth={14} />
        {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 0 V-300" stroke={INK} strokeWidth={6} />
          <g transform={`translate(0 -300) rotate(${-i * 45 - f * 0.8})`}><rect x={-34} y={0} width={68} height={50} rx={10} fill={['#F2C94C', '#3EB489', '#5E8BEA', '#F28A3C'][i % 4]} {...ink(4)} /></g></g>)}
      </g>
      <circle r={26} fill={C.gold} {...ink()} />
    </g>
    <Atm x={800} y={GROUND.walk + 10} s={0.95 * popS(f, at('s27', 9))} face="wink" />
    <Pill x={800} y={900} text="#4" k={popS(f, at('s27', 9))} />
  </Cam>
)
// s28 — Congrats!: confetti, you cheer
const S28: InkShot = ({ f }) => (
  <Cam x={540} y={1160} z={keyed(f, [[at('s28'), 1.1], [at('s28') + 20, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#FFE9B8" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + f * 0.6} 540 1150)`} d="M540 1150 L500 200 H580Z" fill="#FFFFFF" opacity={0.45} />)}
    <rect x={-300} y={1520} width={1700} height={900} fill="#F2C97A" {...ink()} />
    <Actor look="hero" pose={POSES.cheer} face="grin" x={540} y={FEET} s={1.05} f={f} seed={70} />
    <Confetti f={f} at={at('s28')} x={540} w={1100} top={500} n={60} />
    <Burst x={540} y={860} w={340} text="CONGRATS!" k={popS(f, at('s28'))} size={64} />
  </Cam>
)
// s29 — twenty machines pop into a grid, $15,000 A MONTH, money rain
const S29: InkShot = ({ f }) => {
  const t0 = at('s29')
  return <Cam x={540} y={keyed(f, [[at('s29'), 1200], [at('s29', 8), 1140]])} z={keyed(f, [[at('s29'), 0.98], [at('s29', 8), 1.02]])} sx={shake(f, at('s29', 8), 7).x}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#E1F0FF" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.05} />
    {Array.from({ length: 20 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5)
      return <g key={i} transform={`translate(${130 + c * 205} ${1150 + r * 150}) scale(${popS(f, t0 + i * 1.5, 5)})`}><Atm x={0} y={0} s={0.26} face={i % 3 ? 'smile' : 'wink'} /></g> })}
    <MoneyRain f={f} at={at('s29', 8)} x={540} w={1000} top={400} bottom={1700} n={18} />
    <Slam x={540} y={860} text="$15,000" k={slamS(f, at('s29', 8))} size={190} col={GREEN} colD="#1F5E31" />
    <Pill x={540} y={975} text="A MONTH" k={popS(f, at('s29', 11))} />
  </Cam>
}
// s30 — your employees are metal boxes: ATMs lined up in tiny ties, you (the boss) with coffee;
//       "RAISE?" / "DAY OFF?" bubbles get NO signs
const S30: InkShot = ({ f }) => {
  const raise = at('s30', 15), off = at('s30', 18)
  return <Cam x={keyed(f, [[at('s30'), 540], [off, 600]])} y={1170} z={keyed(f, [[at('s30'), 0.96], [at('s30', 4), 1.0], [off, 1.06]])}>
    <OfficeDesk f={f}>
      {[0, 1, 2].map((i) => <Atm key={i} x={420 + i * 200} y={1560} s={0.62} face={i === 1 ? 'wink' : 'smile'} tie />)}
      <Actor look="hero" pose={POSES.relax} face="cool" x={230} y={FEET} s={0.95} f={f} seed={80} />
    </OfficeDesk>
    <Stamp x={620} y={900} text="EMPLOYEES" k={popS(f, at('s30', 1))} r={-5} size={60} col={INK} />
    <Bubble x={380} y={1080} k={popS(f, raise)} w={230} h={110}><text x={0} y={16} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 44 }}>RAISE?</text></Bubble>
    <NoSign x={380} y={1080} r={95} k={popS(f, raise + 5)} />
    <Bubble x={820} y={1080} k={popS(f, off)} w={260} h={110} tail={1}><text x={0} y={16} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 44 }}>DAY OFF?</text></Bubble>
    <NoSign x={820} y={1080} r={105} k={popS(f, off + 5)} />
  </Cam>
}
// s31 — owner's closing line: you wave in front of the bar, your ATM winks
const S31: InkShot = ({ f }) => (
  <Cam x={560} y={1160} z={keyed(f, [[at('s31'), 0.96], [at('s31', 4) + 20, 1.02]])}>
    <BarFront f={f}>
      <Actor look="hero" pose={POSES.wave} face="grin" x={360} y={FEET} s={0.95} f={f} seed={90} />
      <Atm x={760} y={GROUND.walk + 10} s={0.7} face="wink" />
    </BarFront>
    <Sparkles x={760} y={1060} f={f} at={at('s31')} spread={200} n={6} />
  </Cam>
)

// ============================================================ the cut list + sound
const SHOTS: [number, InkShot][] = [
  [0, S1], [at('s2'), S2], [at('s3'), S3], [at('s5'), S5], [at('s6'), S6], [at('s7'), S7], [at('s8'), S8],
  [at('s9'), S9], [at('s11'), S11], [at('s12'), S12], [at('s14'), S14], [at('s15'), S15], [at('s16'), S16],
  [at('s17'), S17], [at('s19'), S19], [at('s20'), S20], [at('s21'), S21], [at('s22'), S22], [at('s23'), S23],
  [at('s24'), S24], [at('s25'), S25], [at('s26'), S26], [at('s27'), S27a], [at('s27', 6), S27b], [at('s28'), S28],
  [at('s29'), S29], [at('s30'), S30], [at('s31'), S31],
]
type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], [at('s1', 2), 'flutter', 0.4], [at('s1', 2) + 4, 'pop', 0.35],
  [at('s2'), 'swish', 0.3], [at('s2', 2), 'pop', 0.3], [at('s2', 5), 'pop', 0.3], [at('s2', 10), 'impact', 0.5],
  [at('s3'), 'swish', 0.3], [at('s3', 2), 'pop', 0.35], ...[0, 1, 2, 3, 4].map((i): Sfx => [at('s4') + i * 3, 'thump', 0.25]), [at('s4'), 'thud', 0.4],
  [at('s5'), 'swish', 0.3], [at('s5', 2), 'ding', 0.45], [at('s5', 6), 'softpop', 0.4],
  [at('s6'), 'swish', 0.3], [at('s6', 5), 'pop', 0.35], [at('s6', 5) + 8, 'crack', 0.35], [at('s6', 8), 'pop', 0.35], [at('s6', 8) + 8, 'crack', 0.35], [at('s6', 10), 'pop', 0.35], [at('s6', 14), 'crack', 0.4],
  [at('s7'), 'whoosh', 0.3], [at('s7', 4), 'softpop', 0.4],
  [at('s8'), 'whoosh', 0.35], [at('s8', 3), 'thud', 0.45], [at('s8', 6), 'impact', 0.5],
  [at('s9'), 'pop', 0.3], [at('s9', 1), 'crack', 0.4], [at('s10'), 'pop', 0.3], [at('s10', 1), 'crack', 0.4],
  [at('s11'), 'swish', 0.3], [at('s11', 7), 'cash', 0.5], [at('s11', 7) + 6, 'flutter', 0.35],
  [at('s12'), 'swish', 0.3], [at('s12', 4), 'pop', 0.35], [at('s12', 4) + 6, 'crack', 0.4], [at('s13', 5), 'pop', 0.35], [at('s13', 5) + 6, 'crack', 0.4],
  [at('s14'), 'whoosh', 0.35], [at('s14', 9), 'pop', 0.3], [at('s14', 11), 'pop', 0.35],
  [at('s15'), 'swish', 0.3], [at('s15', 2), 'ding', 0.45], [at('s15', 5), 'click', 0.4], [at('s15', 9), 'impact', 0.45],
  [at('s16'), 'swish', 0.3], [at('s16', 7), 'click', 0.45], [at('s16', 9), 'impact', 0.5],
  [at('s17'), 'swish', 0.3], [at('s17', 3), 'chime', 0.4], [at('s17', 3) + 6, 'pop', 0.3],
  ...[0, 1, 2, 3, 4].map((i): Sfx => [at('s18', 2) + i * 3, 'pop', 0.25]), [at('s18', 2), 'impact', 0.5],
  [at('s19'), 'swish', 0.3], [at('s19', 1), 'pop', 0.35], [at('s19', 2), 'cash', 0.4], [at('s19', 7), 'thud', 0.45],
  [at('s20'), 'whoosh', 0.3], [at('s20', 2), 'pop', 0.35], [at('s20', 4), 'click', 0.4], [at('s20', 13), 'swish', 0.4],
  [at('s21'), 'swish', 0.3], ...Array.from({ length: 8 }, (_, i): Sfx => [at('s21') + i * 4, 'tick', 0.2]), [at('s21', 6), 'impact', 0.5], [at('s21', 6) + 8, 'pop', 0.35], [at('s21', 13), 'crack', 0.35],
  [at('s22'), 'whoosh', 0.35], [at('s22', 7), 'impact', 0.45],
  [at('s23'), 'swish', 0.3], [at('s23', 2), 'pop', 0.35], [at('s23', 5), 'thud', 0.4],
  [at('s24'), 'whoosh', 0.45], [at('s24', 6), 'impact', 0.45],
  [at('s25'), 'swish', 0.3], [at('s25', 4), 'chime', 0.5],
  [at('s26'), 'whoosh', 0.35], [at('s26', 3), 'pop', 0.4],
  [at('s27'), 'swish', 0.3], [at('s27', 4), 'pop', 0.4], [at('s27', 6), 'whoosh', 0.3], [at('s27', 9), 'pop', 0.4],
  [at('s28'), 'chime', 0.5], [at('s28') + 4, 'softpop', 0.35],
  [at('s29'), 'swish', 0.3], ...Array.from({ length: 10 }, (_, i): Sfx => [at('s29', 3) + i * 3, 'pop', 0.2]), [at('s29', 8), 'impact', 0.5], [at('s29', 11), 'cash', 0.4],
  [at('s30'), 'whoosh', 0.3], [at('s30', 1), 'thud', 0.4], [at('s30', 15), 'pop', 0.35], [at('s30', 15) + 5, 'crack', 0.4], [at('s30', 18), 'pop', 0.35], [at('s30', 18) + 5, 'crack', 0.4],
  [at('s31'), 'chime', 0.4], [at('s31', 3), 'softpop', 0.35],
]

export const InkAtm = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at('s25')],
})
void hash; void Tree
