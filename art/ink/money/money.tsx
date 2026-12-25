// ============================================================
// INK SHORT — "Why Chasing Money Keeps You From Getting Rich" (owner script 2026-12-14, verbatim; ref9 script model,
// ref5 ink look). Job: temp/jobs/20261214-1550_making-money-vs-getting-rich
// Voice: full re-take (Andrew HD, ink payday settings) + last sentence re-read 8% slower (owner approved).
// Cast: "you" = hero; "he / someone" = roomie (red shirt). Owner: "max quality drawing… make it alive… fully detailed scenes".
// Every shot is cued to the frame its words are spoken: at('s7', 12) = 13th word of sentence s7.
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, NoSign, popS, slamS, shake, keyed, clamp01, hash } from '../kit'
import { poseAt, walkPose, mixPose, POSES } from '../you'
import { Actor } from '../cast'
import { Sky, Hills, Ground, GROUND, Tree, Cloud, PassingCar, Calendar, PovHands } from '../props'
import { Phone, AppRow, PhoneHand, Confetti, MoneyRain, Bunting } from '../devices'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const MONEY_FRAMES = DATA.frames
const FEET = 1585
const HERO_SKIN = '#2B4470', HERO_SLEEVE = '#2AA8F2'
const GREEN = '#2E9A4E', GREEND = '#1F5E31'
const HE = 'roomie'
// # a real run: big arm pump, wide stride, body leaning forward
const RUN_A = { la: [-35, 95], ra: [40, 100], legL: -34, legR: 30, lean: 12, bob: -12 } as const
const RUN_B = { la: [40, 100], ra: [-35, 95], legL: 30, legR: -34, lean: 12, bob: 0 } as const
const runPose = (f: number) => mixPose(RUN_A as any, RUN_B as any, (Math.sin((f / 5) * Math.PI) + 1) / 2)
const ease3 = (t: number) => 1 - (1 - clamp01(t)) ** 3

// ============================================================ props drawn for this video
// # a dollar bill
const Note: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-36} width={140} height={72} rx={8} fill={C.money} {...ink(4)} />
    <rect x={-60} y={-26} width={120} height={52} rx={5} fill="none" stroke="#5A9E52" strokeWidth={3} />
    <circle r={20} fill="#C9E8B5" stroke={INK} strokeWidth={3} />
    <text x={0} y={9} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 26 }}>$</text>
  </g>
)
// # gold coin
const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 34 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={C.gold} {...ink(4)} />
    <circle r={r * 0.72} fill="none" stroke={C.goldD} strokeWidth={4} />
    <text x={0} y={r * 0.32} textAnchor="middle" fill={C.goldD} style={{ fontFamily: 'Anton', fontSize: r * 0.9 }}>$</text>
    <path d={`M${-r * 0.5} ${-r * 0.5} A${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.2} ${-r * 0.75}`} stroke="#FFF3B5" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
)
// # the MONEY TREE ("something that keeps paying you"): grows 0..1, coins hang and drop
const MoneyTree: React.FC<{ x: number; y: number; s?: number; grow: number; f: number; drop?: number }> = ({ x, y, s = 1, grow, f, drop = 0 }) => {
  const g = clamp01(grow)
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170 * Math.max(0.3, g)} ry={18} fill="#00000022" />
    {/* # trunk */}
    <path d={`M-22 0 Q-14 ${-160 * g} -30 ${-300 * g} H30 Q14 ${-160 * g} 22 0Z`} fill="#8A5A3A" {...ink()} />
    {g > 0.35 && <path d={`M-10 ${-200 * g} L-90 ${-280 * g} M12 ${-230 * g} L90 ${-300 * g}`} stroke="#8A5A3A" strokeWidth={18} strokeLinecap="round" />}
    {/* # crown: 3 blobs that grow */}
    {g > 0.15 && [[-90, -330, 120], [90, -350, 125], [0, -440, 150]].map(([cx, cy, r], i) =>
      <circle key={i} cx={cx * g} cy={cy * g} r={r * g} fill={['#5FBF6A', '#4FAE5C', '#6ACB74'][i]} {...ink()} />)}
    {g > 0.15 && <path d={`M${60 * g} ${-480 * g} A${150 * g} ${150 * g} 0 0 1 ${150 * g} ${-360 * g}`} fill="none" stroke="#9BE39F" strokeWidth={8} strokeLinecap="round" />}
    {/* # coins hanging like fruit, gently swinging */}
    {g > 0.6 && Array.from({ length: 9 }, (_, i) => { const cx = (-150 + (i % 3) * 150 + (Math.floor(i / 3) - 1) * 30) * g, cy = (-300 - Math.floor(i / 3) * 90) * g
      return <g key={i} transform={`rotate(${Math.sin(f / 14 + i) * 6} ${cx} ${cy - 30})`}><path d={`M${cx} ${cy - 30} V${cy - 18}`} stroke={INK} strokeWidth={3} /><Coin x={cx} y={cy} r={24 * g} /></g> })}
    {/* # coins dropping (keeps paying) */}
    {drop > 0 && Array.from({ length: 6 }, (_, i) => { const t = ((f * 1.1 + i * 23) % 70) / 70
      return <g key={i} opacity={drop * (1 - Math.max(0, t - 0.8) * 5)}><Coin x={(-120 + i * 50) * g} y={(-300 + t * 300) * g} r={20} /></g> })}
  </g>
}
// # sapling / seed sprout (could grow), with dashed "potential" outline
const Sprout: React.FC<{ x: number; y: number; s?: number; k?: number; ghost?: number }> = ({ x, y, s = 1, k = 1, ghost = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    {ghost > 0 && <g opacity={ghost}><circle cx={0} cy={-260} r={150} fill="none" stroke={GREEN} strokeWidth={6} strokeDasharray="16 14" /><path d="M0 0 V-160" stroke={GREEN} strokeWidth={6} strokeDasharray="16 14" /></g>}
    <path d="M-60 0 Q0 -30 60 0Z" fill="#8A5A3A" {...ink(4)} />
    <path d="M0 -4 Q-4 -50 4 -90" stroke="#4FAE5C" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M2 -70 Q-50 -100 -60 -60 Q-20 -50 2 -70Z" fill="#6ACB74" {...ink(4)} />
    <path d="M4 -86 Q50 -120 64 -80 Q24 -70 4 -86Z" fill="#5FBF6A" {...ink(4)} />
  </g>
)
// # alarm clock (rings: shakes + lines)
const Alarm: React.FC<{ x: number; y: number; s?: number; f: number; ring?: number }> = ({ x, y, s = 1, f, ring = 0 }) => {
  const wob = ring > 0 ? Math.sin(f * 2.2) * 8 * ring : 0
  return <g transform={`translate(${x} ${y}) rotate(${wob}) scale(${s})`}>
    {[-1, 1].map((d) => <circle key={d} cx={d * 60} cy={-100} r={30} fill={RED} {...ink(4)} />)}
    <path d="M-70 60 L-90 100 M70 60 L90 100" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <circle r={90} fill={RED} {...ink()} />
    <circle r={70} fill="#FFFFFF" {...ink(4)} />
    <path d="M0 0 V-48 M0 0 L30 12" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    {ring > 0 && [[-140, -40, -20], [140, -40, 20], [-130, 40, -10], [130, 40, 10]].map(([lx, ly, r], i) => <path key={i} transform={`rotate(${r} ${lx} ${ly})`} d={`M${lx - 20} ${ly} h40`} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={ring * (0.5 + 0.5 * Math.sin(f + i))} />)}
  </g>
}
// # an envelope paycheck
const Paycheck: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-38} width={120} height={76} rx={6} fill="#FFF7E0" {...ink(4)} />
    <path d="M-60 -38 L0 6 L60 -38" fill="none" stroke={INK} strokeWidth={4} />
    <rect x={-20} y={10} width={40} height={18} rx={3} fill={C.money} stroke={INK} strokeWidth={2} />
  </g>
)
// # delivery bike with food box (his gig)
const GigBike: React.FC<{ x: number; y: number; s?: number; f: number; moving?: boolean }> = ({ x, y, s = 1, f, moving }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-110, 110].map((wx) => <g key={wx} transform={`translate(${wx} -50)`}><circle r={50} fill="none" stroke={INK} strokeWidth={10} />
      <g transform={`rotate(${moving ? f * 20 : 0})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-44 0 H44" stroke={INK} strokeWidth={3} />)}</g></g>)}
    <path d="M-110 -50 L-30 -50 L20 -130 L110 -50 M-30 -50 L-50 -140 M20 -130 L40 -170 H80" fill="none" stroke="#E5484D" strokeWidth={12} strokeLinecap="round" />
    <rect x={-170} y={-250} width={130} height={110} rx={12} fill="#F2C94C" {...ink()} />
    <text x={-105} y={-185} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 28 }}>FAST</text>
    <text x={-105} y={-155} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 22 }}>FOOD</text>
  </g>
)
// # passive-income project desks he never touches (dust k 0..1)
const Project: React.FC<{ x: number; y: number; kind: 'machine' | 'course' | 'camera'; dust: number; f: number; label: string }> = ({ x, y, kind, dust, f, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-170} y={-150} width={340} height={26} fill={C.wood} {...ink(4)} />
    <path d="M-150 -124 V0 M150 -124 V0" stroke={INK} strokeWidth={10} />
    {kind === 'machine' && <g transform="translate(0 -150)">
      <rect x={-90} y={-170} width={180} height={170} rx={16} fill="#8FC9A8" {...ink()} />
      <rect x={-60} y={-140} width={120} height={60} rx={8} fill="#BFF5EE" {...ink(3)} />
      <text x={0} y={-98} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 34 }}>$ 0</text>
      <circle cx={-40} cy={-40} r={18} fill="#F2C94C" {...ink(3)} /><rect x={10} y={-50} width={50} height={20} rx={4} fill={INK} />
    </g>}
    {kind === 'course' && <g transform="translate(0 -150)">
      <rect x={-120} y={-160} width={240} height={150} rx={10} fill="#2F3B46" {...ink()} />
      <rect x={-104} y={-146} width={208} height={120} rx={6} fill="#FFFFFF" />
      <text x={0} y={-100} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 30 }}>MY COURSE</text>
      <rect x={-80} y={-76} width={160} height={18} rx={9} fill="#E4E8EE" stroke={INK} strokeWidth={2} />
      <rect x={-80} y={-76} width={12} height={18} rx={9} fill={RED} />
      <path d="M-140 -10 H140 L120 6 H-120Z" fill="#B4BFCC" {...ink(4)} />
    </g>}
    {kind === 'camera' && <g transform="translate(0 -150)">
      <path d="M0 0 L-50 -10 M0 0 L50 -10 M0 -10 V-110" stroke={INK} strokeWidth={6} />
      <rect x={-70} y={-180} width={140} height={80} rx={12} fill="#3A3F4A" {...ink()} />
      <circle cx={0} cy={-140} r={28} fill="#5E8BEA" {...ink(4)} />
      <circle cx={52} cy={-166} r={8} fill={RED} opacity={0.4 + 0.4 * Math.sin(f / 5)} />
      <text x={0} y={-200} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 24 }}>0 FOLLOWERS</text>
    </g>}
    <text x={0} y={60} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 62 }}>{label}</text>
    {dust > 0 && <g opacity={dust}>
      <rect x={-170} y={-420} width={340} height={300} fill="#CFC8B6" opacity={0.35} />
      {[0, 22, 45, 68, 90].map((a) => <path key={a} transform={`translate(-168 -418) rotate(${a})`} d="M0 0 H110" stroke="#FFFFFF" strokeWidth={3} />)}
      {Array.from({ length: 5 }, (_, i) => { const t = ((f + i * 11) % 50) / 50
        return <circle key={i} cx={-100 + i * 50 + Math.sin(t * 6 + i) * 8} cy={-330 - t * 60} r={6 + hash(i) * 6} fill="#CFC8B6" opacity={0.8 * (1 - t)} /> })}
    </g>}
  </g>
)
// # big comfy armchair, drawn in two layers so the sitter sits INSIDE it (back behind him, arms + seat in front)
const ArmChairBack: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={8} rx={250} ry={22} fill="#00000026" />
    <path d="M-200 -250 Q-210 -560 0 -570 Q210 -560 200 -250Z" fill="#E8775A" {...ink()} />
    <path d="M-150 -300 Q-150 -500 0 -510 Q150 -500 150 -300Z" fill="#F29A7E" stroke="#C95A40" strokeWidth={4} />
    {[-70, 0, 70].map((bx) => <circle key={bx} cx={bx} cy={-430} r={7} fill="#C95A40" />)}
  </g>
)
const ArmChairFront: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-190} y={-250} width={380} height={120} rx={30} fill="#F29A7E" {...ink()} />
    <rect x={-230} y={-140} width={460} height={110} rx={24} fill="#E8775A" {...ink()} />
    {[-1, 1].map((d) => <g key={d}>
      <rect x={d === -1 ? -270 : 170} y={-340} width={100} height={300} rx={46} fill="#E8775A" {...ink()} />
      <path d={`M${d * 220 - 26} -320 Q${d * 220} -334 ${d * 220 + 26} -320`} fill="none" stroke="#FFC2AE" strokeWidth={6} strokeLinecap="round" />
    </g>)}
    {[-190, 190].map((lx) => <rect key={lx} x={lx - 14} y={-30} width={28} height={30} rx={6} fill="#8C5E33" {...ink(4)} />)}
  </g>
)
// # speech/thought bubble
const Thought: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x, y, k, w = 320, h = 200, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={-w * 0.36} cy={h * 0.64} r={14} fill="#FFFFFF" {...ink(4)} />
    <circle cx={-w * 0.26} cy={h * 0.5} r={22} fill="#FFFFFF" {...ink(4)} />
    <ellipse rx={w / 2} ry={h / 2} fill="#FFFFFF" {...ink()} />
    {children}
  </g>
)
// # a big sign card
const Card: React.FC<{ x: number; y: number; k: number; w: number; h: number; fill?: string; r?: number; children?: React.ReactNode }> = ({ x, y, k, w, h, fill = '#FFFFFF', r = 0, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} {...ink()} />
    {children}
  </g>
)

// ============================================================ sets
// # downtown street: shops, lamp posts, traffic (busy "now" world)
const Street: React.FC<{ f: number; w?: number; children?: React.ReactNode }> = ({ f, w = 2600, children }) => <g>
  <Sky w={w} h={1300} f={f} sunX={900} sunY={520} />
  <Hills w={w} y={1120} />
  <Ground w={w} f={f} cars />
  {Array.from({ length: 6 }, (_, i) => { const bx = -300 + i * 460, h = 480 + (i % 3) * 120
    return <g key={i}>
      <rect x={bx} y={1500 - h} width={400} height={h} fill={['#F2C9A0', '#C9DDF0', '#F4E3B8', '#D8C9F0', '#F2B8A0', '#BFE3D0'][i]} {...ink()} />
      {Array.from({ length: Math.floor((h - 200) / 110) }, (_, r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={bx + 40 + c * 120} y={1500 - h + 50 + r * 110} width={80} height={70} rx={6} fill="#CFE8F2" {...ink(3)} />))}
      <rect x={bx + 20} y={1350} width={360} height={30} fill={['#E5484D', '#3E8FE0', '#3EB489', '#F28A3C', '#B07CE8', '#F2C94C'][i]} {...ink(4)} />
      <rect x={bx + 150} y={1390} width={100} height={110} fill="#5A3A28" {...ink(4)} />
      <rect x={bx + 300} y={1500 - h} width={100} height={h} fill="url(#ht)" opacity={0.1} />
    </g> })}
  {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${-80 + i * 600} ${GROUND.walk})`}>
    <rect x={-6} y={-330} width={12} height={330} fill="#4A4F5A" /><rect x={-28} y={-350} width={56} height={28} rx={8} fill="#FFF3B5" {...ink(4)} /></g>)}
  {children}
</g>
// # a park with people (most people)
const Park: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <Sky w={1800} h={1300} f={f} sunX={860} sunY={560} />
  <Hills w={1800} y={1100} />
  <rect x={-400} y={1300} width={2200} height={1000} fill="#7CC86A" {...ink()} />
  <path d="M-400 1500 Q540 1380 1600 1540 V1620 Q540 1460 -400 1590Z" fill="#E8D6B0" {...ink(4)} />
  <Tree x={-60} y={1320} s={1.0} f={f} /><Tree x={1120} y={1320} s={1.1} f={f + 20} />
  <g transform="translate(900 1320)"><rect x={-110} y={-60} width={220} height={20} rx={6} fill={C.wood} {...ink(4)} /><path d="M-90 -40 V0 M90 -40 V0" stroke={INK} strokeWidth={8} /></g>
  {children}
</g>
// # split background: left warm "making money", right green "getting rich"
const Split: React.FC<{ f: number; mid?: number; children?: React.ReactNode }> = ({ f, mid = 540, children }) => <g>
  <rect x={-400} y={0} width={mid + 400} height={2400} fill="#FCE3CF" />
  <rect x={mid} y={0} width={1600} height={2400} fill="#DDF1DC" />
  <rect x={-400} y={0} width={mid + 400} height={2400} fill="url(#ht)" opacity={0.05} />
  <rect x={-400} y={1500} width={mid + 400} height={900} fill="#E8B98F" {...ink()} />
  <rect x={mid} y={1500} width={1600} height={900} fill="#9FD58E" {...ink()} />
  <rect x={mid - 10} y={0} width={20} height={2400} fill="#FFFFFF" {...ink(4)} />
  {children}
</g>
// # his small apartment
const Room: React.FC<{ f: number; dawn?: number; children?: React.ReactNode }> = ({ f, dawn = 0, children }) => <g>
  <rect x={-400} y={0} width={2000} height={2200} fill="#E7DCC8" />
  {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-400 + i * 130} y={0} width={64} height={1500} fill="#E0D3BC" />)}
  <rect x={-400} y={1500} width={2000} height={700} fill="#A98A6B" {...ink()} />
  {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-400 + i * 220} 1500 L${-500 + i * 220} 2200`} stroke="#93755A" strokeWidth={5} />)}
  <rect x={620} y={560} width={380} height={420} rx={10} fill={dawn > 0 ? '#FFC98A' : '#22305C'} {...ink()} />
  {dawn > 0 ? <circle cx={810} cy={900} r={70} fill="#FFE27A" {...ink(4)} /> : <circle cx={900} cy={660} r={40} fill="#FFF3B5" {...ink(4)} />}
  <path d="M810 560 V980 M620 770 H1000" stroke={INK} strokeWidth={8} />
  {/* # bed */}
  <rect x={-120} y={1330} width={640} height={130} rx={20} fill="#7FB3D5" {...ink()} />
  <rect x={-140} y={1240} width={60} height={260} rx={14} fill={C.wood} {...ink()} />
  <rect x={-60} y={1290} width={170} height={70} rx={30} fill="#FFFFFF" {...ink(4)} />
  <path d="M-120 1460 V1520 M500 1460 V1520" stroke={INK} strokeWidth={12} />
  {children}
</g>
// # graph board (pays once vs pays forever)
const GraphBoard: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g>
  <rect x={-300} y={0} width={1700} height={2400} fill="#F1EDE3" />
  <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.04} />
  <rect x={60} y={560} width={960} height={900} rx={24} fill="#FFFFFF" {...ink()} />
  {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M120 ${640 + i * 100} H980`} stroke="#E4E8EE" strokeWidth={3} />)}
  <path d="M120 600 V1380 H990" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
  <text x={980} y={1430} textAnchor="end" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 30 }}>YEARS →</text>
  <text x={130} y={590} fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 30 }}>TOTAL PAID</text>
  <rect x={-300} y={1500} width={1700} height={900} fill="#D9CBB0" {...ink()} />
  {children}
</g>

// ============================================================ the shots
// s1 a — "the harder you chase money": you sprint down the street after a flying bill that keeps escaping
const S1a: InkShot = ({ f }) => {
  const t = f / 30
  const hx = 200 + f * 9, bx = hx + 360 + Math.sin(f / 7) * 40
  return <Cam x={hx + 200} y={keyed(f, [[0, 1200], [at('s1', 4), 1160]])} z={keyed(f, [[0, 0.92], [at('s1', 4), 1.0]])}>
    <Street f={f} w={3200} />
    <Actor look="hero" pose={runPose(f)} face={f < at('s1', 3) ? 'grin' : 'worried'} x={hx} y={FEET} s={0.92} f={f} seed={1} />
    <SpeedLines x={hx - 150} y={1250} h={320} o={1} dir={1} f={f} />
    <g transform={`translate(${bx} ${1040 + Math.sin(t * 5) * 50})`}><Note x={0} y={0} r={Math.sin(t * 4) * 30} s={1.2} /></g>
    <g opacity={popS(f, at('s1', 4))}>{[0, 1, 2].map((i) => <Note key={i} x={bx + 110 + i * 90} y={1050 + Math.sin(t * 4 + i) * 50 - i * 30} r={i * 25 - 20} s={0.8} />)}</g>
    <Mark x={hx + 60} y={900} k={popS(f, at('s1', 3))} ch="!" />
  </Cam>
}
// s1 b — "…the harder it gets to become rich": the RICH mansion on the hill pulls away as you run, exhausted
const S1b: InkShot = ({ f }) => {
  const t0 = at('s1', 5)
  const far = ease3((f - t0) / 50)
  return <Cam x={540} y={keyed(f, [[t0, 1160], [at('s1', 11) + 10, 1120]])} z={keyed(f, [[t0, 1.06], [at('s1', 11) + 10, 0.94]])}>
    <Sky w={1800} h={1400} f={f} sunX={540} sunY={700 + far * 120} />
    <g transform={`translate(540 ${1060 + far * 60}) scale(${1 - far * 0.45})`}>
      <path d="M-700 120 Q0 -200 700 120Z" fill="#9BD27F" {...ink()} />
      <g transform="translate(0 -60)">
        <rect x={-180} y={-220} width={360} height={220} fill="#F4F2EA" {...ink()} />
        <path d="M-210 -210 L0 -350 L210 -210Z" fill="#8E7CC3" {...ink()} />
        {[-120, -40, 40, 120].map((cx) => <rect key={cx} x={cx - 12} y={-200} width={24} height={200} fill="#FFFFFF" {...ink(3)} />)}
        <rect x={-36} y={-110} width={72} height={110} fill="#5A3A28" {...ink(4)} />
        <path d="M0 -350 V-450" stroke={INK} strokeWidth={6} />
        <path d={`M0 -450 L${100 + Math.sin(f / 5) * 8} -425 L0 -400Z`} fill={C.gold} {...ink(4)} />
        <text x={40} y={-416} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 26 }}>RICH</text>
      </g>
    </g>
    <rect x={-400} y={1300} width={1900} height={1000} fill="#B9A58B" {...ink()} />
    <path d="M540 1300 L200 2000 H880Z" fill="#E8D6B0" {...ink(4)} />
    <Actor look="hero" pose={walkPose(f * 1.2)} face="sad" x={780} y={1760} s={0.9} f={f} seed={1} />
    {Array.from({ length: 3 }, (_, i) => { const tt = ((f + i * 10) % 30) / 30
      return <circle key={i} cx={850 + i * 20} cy={1180 - tt * 60} r={10} fill="#7FC4F2" opacity={1 - tt} {...ink(2)} /> })}
    <Pill x={540} y={760} text="HARDER" k={popS(f, at('s1', 6))} />
  </Cam>
}
// s2 — most people (park crowd) think MAKING MONEY = GETTING RICH; on "different goals" the = cracks into ≠
const S2: InkShot = ({ f }) => {
  const crack = at('s2', 16)
  const pp = ['fanA', 'htGuestB', 'pubA', 'blFriendA', 'csPlayA', 'fanB', 'blFriendC']
  return <Cam x={540} y={keyed(f, [[at('s2'), 1200], [crack, 1140]])} z={keyed(f, [[at('s2'), 0.9], [at('s2', 12), 1.0], [crack, 1.0], [crack + 3, 1.1]], (t) => t)} sx={shake(f, crack, 7).x}>
    <Park f={f}>
      {pp.map((lk, i) => <Actor key={i} look={lk} pose={i % 3 === 0 ? POSES.point : POSES.idle} face={f < crack ? 'smile' : 'shock'} x={60 + i * 160} y={1580 + (i % 2) * 40} s={0.68} f={f + i * 6} seed={10 + i} flip={i % 2 === 1} />)}
    </Park>
    <Card x={540} y={860} k={popS(f, at('s2', 3))} w={900} h={250}>
      <text x={-230} y={-20} textAnchor="middle" fill="#C96A22" style={{ fontFamily: 'Anton', fontSize: 64 }}>MAKING</text>
      <text x={-230} y={56} textAnchor="middle" fill="#C96A22" style={{ fontFamily: 'Anton', fontSize: 64 }}>MONEY</text>
      <text x={230} y={-20} textAnchor="middle" fill={GREEN} style={{ fontFamily: 'Anton', fontSize: 64 }}>GETTING</text>
      <text x={230} y={56} textAnchor="middle" fill={GREEN} style={{ fontFamily: 'Anton', fontSize: 64 }}>RICH</text>
      <text x={0} y={36} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 120 }}>=</text>
      {f >= crack && <g><path d="M30 -60 L-30 90" stroke={RED} strokeWidth={16} strokeLinecap="round" /><path d="M-6 -40 l14 20 l-12 14 l14 22" stroke={INK} strokeWidth={4} fill="none" /></g>}
    </Card>
    <Stamp x={540} y={1100} text="DIFFERENT GOALS" k={popS(f, crack + 4)} r={-5} size={62} />
  </Cam>
}
// s3 a — "making money = getting paid as fast as you can": a register dings, cash slaps into a hand, stopwatch
const S3a: InkShot = ({ f }) => {
  const fast = at('s3', 6)
  return <Cam x={keyed(f, [[at('s3'), 300], [at('s3', 9), 360]])} y={1160} z={keyed(f, [[at('s3'), 1.06], [fast, 1.1], [fast + 3, 1.2]], (t) => t)}>
    <Split f={f} mid={keyed(f, [[at('s3'), 1100], [at('s3', 9), 820]])}>
      <g transform="translate(0 0)">
        <rect x={-200} y={1220} width={760} height={280} fill="#B9844F" {...ink()} />
        <rect x={-220} y={1200} width={800} height={30} fill="#8C5E33" {...ink()} />
        <g transform="translate(380 1200)"><rect x={-110} y={-150} width={220} height={150} rx={12} fill="#6E7F91" {...ink()} /><rect x={-80} y={-130} width={160} height={50} rx={6} fill="#BFF5EE" {...ink(3)} />
          <rect x={-120} y={-14} width={240} height={30} rx={6} fill="#4A5566" {...ink(4)} transform={`translate(0 ${f >= at('s3', 4) ? 18 : 0})`} /></g>
      </g>
      <Actor look={HE} pose={f < at('s3', 4) ? POSES.idle : POSES.holdUp} face="grin" x={60} y={FEET} s={0.92} f={f} seed={20}
        held={(h) => f >= at('s3', 4) ? <Note x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 20} s={1.1} /> : null} />
      <g transform={`translate(330 800) scale(${popS(f, fast)})`}>
        <circle r={90} fill="#FFFFFF" {...ink()} /><rect x={-16} y={-120} width={32} height={30} rx={6} fill={INK} />
        <path transform={`rotate(${(f - fast) * 24})`} d="M0 0 V-66" stroke={RED} strokeWidth={8} strokeLinecap="round" />
        <circle r={8} fill={INK} />
      </g>
    </Split>
    <Burst x={160} y={760} w={220} text="DING!" k={popS(f, at('s3', 4))} size={54} />
    <Pill x={300} y={1680} text="MAKING MONEY" k={popS(f, at('s3'))} />
  </Cam>
}
// s3 b — "getting rich = building something that keeps paying… long after you stop": you plant, the tree grows,
//        then you nap in a hammock while it drops coins
const S3b: InkShot = ({ f }) => {
  const t0 = at('s3', 10), build = at('s3', 14), stop = at('s3', 22)
  const grow = clamp01((f - build) / 70)
  return <Cam x={keyed(f, [[t0, 760], [stop, 620]])} y={keyed(f, [[t0, 1180], [stop, 1100]])} z={keyed(f, [[t0, 1.08], [stop, 0.94]])}>
    <Split f={f} mid={keyed(f, [[t0, 820], [t0 + 10, 120]], ease3)}>
      <Sky w={1800} h={0} f={f} sunX={1000} sunY={600} />
      <MoneyTree x={740} y={1520} s={1.0} grow={0.15 + grow * 0.85} f={f} drop={f > stop ? 1 : 0} />
      {f < stop
        ? <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [build, 'hold'], [at('s3', 17), 'cheer']])} face="smile" x={420} y={FEET} s={0.92} f={f} seed={21} />
        : <g>
          {/* # chilling in a comfy armchair beside the tree while it keeps dropping coins into a basket (owner 2026-12-14) */}
          <ArmChairBack x={330} y={1560} />
          <Actor look="hero" pose={{ la: [28, 34], ra: [28, 34], lh: 'rest' as any, rh: 'rest' as any, head: -3 + Math.sin(f / 30) * 2, sit: true }} face="cool" x={330} y={1560} s={0.9} f={f} seed={22} />
          <ArmChairFront x={330} y={1560} />
          {/* # side table + cold drink */}
          <g transform="translate(110 1560)">
            <rect x={-60} y={-190} width={120} height={18} rx={6} fill={C.wood} {...ink(4)} />
            <path d="M0 -172 V0 M-40 0 H40" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d="M-24 -290 L-18 -192 H18 L24 -290Z" fill="#FFE27A" {...ink(4)} />
            <rect x={-20} y={-280} width={40} height={18} fill="#FFF3B5" opacity={0.8} />
            <path d="M8 -290 L22 -340" stroke={RED} strokeWidth={6} strokeLinecap="round" />
            <circle cx={-26} cy={-290} r={12} fill="#7CD67A" {...ink(3)} />
          </g>
          {/* # wicker basket filling with coins */}
          <g transform="translate(820 1560)">
            <path d="M-80 -110 H80 L64 0 H-64Z" fill="#C9935A" {...ink()} />
            {[-50, -20, 10, 40].map((bx) => <path key={bx} d={`M${bx} -104 V-6`} stroke="#8C5E33" strokeWidth={4} />)}
            {Array.from({ length: Math.min(7, Math.floor((f - stop) / 8) + 1) }, (_, i) => <Coin key={i} x={-48 + (i % 4) * 32} y={-112 - Math.floor(i / 4) * 22} r={18} />)}
          </g>
        </g>}
    </Split>
    <Pill x={420} y={1680} text="GETTING RICH" k={popS(f, at('s3', 11))} />
    <Burst x={900} y={1000} w={260} text="KEEPS PAYING" k={popS(f, at('s3', 17))} size={40} />
  </Cam>
}
// s4 — the catch: you're pulled by two ropes, NOW (cash) and LATER (tree); you can't hold both
const S4: InkShot = ({ f }) => {
    const tug = Math.sin(f / 4) * (f > at('s4', 5) ? 16 : 6)
  return <Cam x={540} y={1160} z={keyed(f, [[at('s4'), 1.0], [at('s4', 3), 1.06], [at('s4', 3) + 3, 1.16], [at('s4', 11), 1.12]], (t) => t)} sx={shake(f, at('s4', 3), 6).x}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#EFE6F7" />
    <rect x={-300} y={0} width={1700} height={2400} fill="url(#ht)" opacity={0.05} />
    <rect x={-300} y={1520} width={1700} height={900} fill="#D4C4E6" {...ink()} />
    {/* # left: cash pile labelled NOW; right: sapling labelled LATER */}
    <g transform="translate(120 1500)">{[0, 1, 2, 3].map((i) => <Note key={i} x={(i % 2) * 40 - 20} y={-30 - i * 30} r={i * 7} s={0.9} />)}</g>
    <Sprout x={980} y={1520} s={1.3} />
    <path d={`M${240 + tug} 1215 Q${170 + tug / 2} 1330 140 1400`} fill="none" stroke="#B9844F" strokeWidth={14} strokeLinecap="round" />
    <path d={`M${845 + tug} 1210 Q${930 + tug / 2} 1330 960 1430`} fill="none" stroke="#B9844F" strokeWidth={14} strokeLinecap="round" />
    <g transform={`translate(${tug} 0)`}><Actor look="hero" pose={{ la: [70, 10], ra: [70, 10], lh: 'fist', rh: 'fist', lean: 0, head: 0 } as any} face="worried" x={545} y={FEET} s={0.95} f={f} seed={30}
 /></g>
    <Card x={200} y={1160} k={popS(f, at('s4', 4))} w={200} h={90} fill="#FCE3CF"><text x={0} y={22} textAnchor="middle" fill="#C96A22" style={{ fontFamily: 'Anton', fontSize: 58 }}>NOW</text></Card>
    <Card x={900} y={1160} k={popS(f, at('s4', 4) + 4)} w={210} h={90} fill="#DDF1DC"><text x={0} y={22} textAnchor="middle" fill={GREEN} style={{ fontFamily: 'Anton', fontSize: 58 }}>LATER</text></Card>
    <Burst x={545} y={880} w={260} text="THE CATCH" k={popS(f, at('s4', 3))} size={50} />
  </Cam>
}
// s5 — picture someone (him) hit by an emergency: his car breaks down smoking, an URGENT bill, phone ringing
const S5: InkShot = ({ f }) => {
  const em = at('s5', 9)
  return <Cam x={keyed(f, [[at('s5'), 600], [em, 520]])} y={keyed(f, [[at('s5'), 1180], [em, 1160]])} z={keyed(f, [[at('s5'), 0.94], [em, 1.04], [em + 3, 1.14]], (t) => t)} sx={shake(f, em, 7).x}>
    <Street f={f} w={1800}>
      {/* # broken car with smoke */}
      <g transform="translate(760 1600)">
        <ellipse cx={0} cy={6} rx={230} ry={18} fill="#00000033" />
        <path d="M-220 -30 Q-224 -110 -160 -116 L-90 -122 Q-50 -200 40 -200 Q120 -200 160 -122 L200 -116 Q230 -104 226 -30Z" fill="#5E8BEA" {...ink()} />
        <path d="M-74 -124 Q-36 -182 30 -182 L32 -124Z M56 -124 L54 -182 Q114 -180 140 -124Z" fill="#BFE6FF" {...ink(5)} />
        {[-130, 130].map((wx) => <g key={wx}><circle cx={wx} cy={-28} r={44} fill="#2A2E38" {...ink()} /><circle cx={wx} cy={-28} r={17} fill="#C9CED8" /></g>)}
        <path d="M170 -140 L250 -200" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 6 }, (_, i) => { const t = ((f + i * 9) % 54) / 54
          return <circle key={i} cx={200 + Math.sin(t * 5 + i) * 30} cy={-160 - t * 280} r={30 + t * 40} fill="#8A8F99" opacity={0.7 * (1 - t)} {...ink(3)} /> })}
      </g>
      <Actor look={HE} pose={poseAt(f, [[0, 'idle'], [at('s5', 3), 'shock']])} face={f < at('s5', 3) ? 'neutral' : 'shock'} x={320} y={FEET} s={0.92} f={f} seed={40} />
    </Street>
    <Card x={300} y={860} k={popS(f, em)} w={300} h={200} r={-6} fill="#FFF7E0">
      <text x={0} y={-30} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 40 }}>REPAIR BILL</text>
      <text x={0} y={50} textAnchor="middle" fill={RED} style={{ fontFamily: 'Anton', fontSize: 70 }}>URGENT</text>
    </Card>
    <Burst x={820} y={900} w={240} text="CLUNK!" k={popS(f, at('s5', 6))} size={52} />
  </Cam>
}
// s6 — he grabs whatever puts cash in his hand today: delivery gig, a bill slapped into his palm
const S6: InkShot = ({ f }) => {
  const cash = at('s6', 4)
  const bx = keyed(f, [[at('s6'), -200], [cash - 6, 420]], ease3)
  return <Cam x={keyed(f, [[at('s6'), 380], [cash, 520]])} y={1160} z={keyed(f, [[at('s6'), 0.96], [cash, 1.02], [cash + 3, 1.12]], (t) => t)}>
    <Street f={f} w={1800}>
      <Actor look={HE} pose={f < cash ? POSES.idle : POSES.holdUp} face="grin" x={bx} y={FEET} s={0.9} f={f} seed={41}
        held={(h) => f >= cash ? <Note x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) - 20} s={1.0} /> : null} />
      <GigBike x={bx - 260} y={GROUND.walk + 10} s={0.8} f={f} moving={f < cash} />
      <Actor look="htGuestA" pose={POSES.present} face="smile" x={780} y={FEET} s={0.9} f={f} seed={42} flip />
    </Street>
    {f < cash && <SpeedLines x={bx - 300} y={1260} h={300} o={1} dir={1} f={f} />}
    <Card x={540} y={840} k={popS(f, at('s6', 8))} w={300} h={110} fill="#FCE3CF"><text x={0} y={30} textAnchor="middle" fill="#C96A22" style={{ fontFamily: 'Anton', fontSize: 80 }}>TODAY</text></Card>
    <Sparkles x={bx} y={1100} f={f} at={cash} spread={120} n={5} />
  </Cam>
}
// s7 a — he never makes time to build: rushing past three dusty projects (passive income, digital product, audience)
const S7a: InkShot = ({ f }) => {
  const t0 = at('s7'), t1 = at('s7', 18)
  const hx = keyed(f, [[t0, -150], [t1, 1250]])
  return <Cam x={keyed(f, [[t0, 520], [t1, 580]])} y={1240} z={keyed(f, [[t0, 0.98], [t1, 1.02]])}>
    <rect x={-400} y={0} width={2600} height={2400} fill="#E4E8EE" />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-400 + i * 140} y={0} width={70} height={1500} fill="#DCE1E8" />)}
    <rect x={-400} y={1500} width={2600} height={900} fill="#9AA5B2" {...ink()} />
    <g transform="translate(0 0) scale(0.62)"><Project x={300} y={2420} kind="machine" dust={clamp01((f - at('s7', 8)) / 10)} f={f} label="PASSIVE INCOME" />
    <Project x={880} y={2420} kind="course" dust={clamp01((f - at('s7', 12)) / 10)} f={f} label="DIGITAL PRODUCT" />
    <Project x={1460} y={2420} kind="camera" dust={clamp01((f - at('s7', 16)) / 10)} f={f} label="AUDIENCE" /></g>
    <Actor look={HE} pose={runPose(f)} face="worried" x={hx} y={1760} s={0.8} f={f} seed={43}
      held={(h) => <g transform={`translate(${h.r[0]} ${h.r[1]})`}><rect x={-60} y={-20} width={120} height={100} rx={10} fill="#F2C94C" {...ink(4)} /></g>} />
    {[[186, at('s7', 9)], [546, at('s7', 13)], [905, at('s7', 17)]].map(([px, ta], i) => <NoSign key={i} x={px} y={1300} r={80} k={popS(f, ta)} />)}
    <Mark x={hx} y={1150} k={popS(f, at('s7', 2))} ch="!" />
  </Cam>
}
// s7 b — "none of that pays him by the end of the week": a week calendar, only FRIDAY payday circled
const S7b: InkShot = ({ f }) => {
  const fri = at('s7', 29)
  return <Cam x={540} y={1150} z={keyed(f, [[at('s7', 18), 1.0], [fri, 1.06], [fri + 3, 1.16]], (t) => t)}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#FFF1D6" />
    <rect x={-300} y={1520} width={1700} height={900} fill="#E3C99A" {...ink()} />
    <g transform="translate(540 1060)">
      <rect x={-460} y={-260} width={920} height={520} rx={26} fill="#FFFFFF" {...ink()} />
      <rect x={-460} y={-260} width={920} height={90} rx={26} fill={RED} {...ink()} />
      <text x={0} y={-200} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 50, letterSpacing: 6 }}>THIS WEEK</text>
      {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d, i) => <g key={d} transform={`translate(${-390 + i * 130} 30)`}>
        <rect x={-55} y={-120} width={110} height={260} rx={12} fill={d === 'FRI' ? '#FFF3B5' : '#F2F1EC'} stroke={INK} strokeWidth={4} />
        <text x={0} y={-80} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 32 }}>{d}</text>
        {d === 'FRI' && <g transform={`scale(${popS(f, fri)})`}><Note x={0} y={20} s={0.6} /><circle r={80} cx={0} cy={0} fill="none" stroke={RED} strokeWidth={8} /></g>}
        {d !== 'FRI' && i < 4 && <path transform={`scale(${popS(f, at('s7', 19) + i * 4, 5)})`} d="M-22 -10 L22 50 M22 -10 L-22 50" stroke="#B4BFCC" strokeWidth={8} strokeLinecap="round" />}
      </g>)}
    </g>
    <Actor look={HE} pose={POSES.point} face="neutral" x={170} y={FEET + 40} s={0.7} f={f} seed={44} />
    <Pill x={540} y={1400} text="PAYS BY FRIDAY?" k={popS(f, at('s7', 22))} />
  </Cam>
}
// s8 — YEARS GO BY: calendar pages fly off, seasons change on a tree, a clock spins (halftone wipe lands here)
const S8: InkShot = ({ f }) => {
  const t0 = at('s8'), p = clamp01((f - t0) / 20)
  const season = Math.floor(((f - t0) / 5) % 4)
  return <Cam x={540} y={1150} z={keyed(f, [[t0, 1.1], [t0 + 20, 1.0]])}>
    <rect x={-300} y={0} width={1700} height={2400} fill={['#DDF1DC', '#FFE9B8', '#F6D2B0', '#E1F0FF'][season]} />
    <rect x={-300} y={1520} width={1700} height={900} fill={['#9FD58E', '#C9DB7A', '#D9A86C', '#F2F6FA'][season]} {...ink()} />
    <g transform="translate(300 1520)">
      <path d="M-24 0 Q-14 -160 -30 -300 H30 Q14 -160 24 0Z" fill="#8A5A3A" {...ink()} />
      {season !== 3 && [[-90, -330, 110], [90, -350, 115], [0, -430, 140]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={['#5FBF6A', '#E8D24C', '#E88A3C'][season]} {...ink()} />)}
      {season === 3 && [[-60, -320], [60, -340], [0, -400]].map(([cx, cy], i) => <path key={i} d={`M0 -280 L${cx} ${cy}`} stroke="#8A5A3A" strokeWidth={14} strokeLinecap="round" />)}
    </g>
    {Array.from({ length: 8 }, (_, i) => { const t = clamp01((f - t0 - i * 3) / 18)
      return t > 0 && t < 1 ? <g key={i} transform={`translate(${760 + t * 500} ${900 - t * 300}) rotate(${t * 200})`} opacity={1 - t}><rect x={-80} y={-90} width={160} height={180} rx={10} fill="#FFFFFF" {...ink(4)} /><text x={0} y={30} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 64 }}>{2026 + i}</text></g> : null })}
    <g transform="translate(760 1220)">
      <circle r={110} fill="#FFFFFF" {...ink()} />
      <path transform={`rotate(${(f - t0) * 40})`} d="M0 0 V-80" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path transform={`rotate(${(f - t0) * 4})`} d="M0 0 V-50" stroke={RED} strokeWidth={10} strokeLinecap="round" />
    </g>
    <Slam x={540} y={930} text="YEARS" k={slamS(f, t0)} size={200} />
    <g opacity={p}><Pill x={540} y={1050} text="GO BY" k={popS(f, at('s8', 1))} /></g>
  </Cam>
}
// s9 a — he has been paid a thousand times: a counter rolls up to 1,000 as paycheck envelopes rain into a pile
const S9a: InkShot = ({ f }) => {
  const t0 = at('s9'), n = Math.round(1000 * clamp01((f - t0) / (at('s9', 6) - t0 + 4)))
  return <Cam x={540} y={1150} z={keyed(f, [[t0, 0.98], [at('s9', 6), 1.06]])} sx={shake(f, at('s9', 5), 6).x}>
    <rect x={-300} y={0} width={1700} height={2400} fill="#FCE3CF" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + f * 0.3} 540 1150)`} d="M540 1150 L510 300 H570Z" fill="#FFFFFF" opacity={0.35} />)}
    <rect x={-300} y={1520} width={1700} height={900} fill="#E8B98F" {...ink()} />
    {Array.from({ length: 16 }, (_, i) => { const t = clamp01((f - t0 - i * 2) / 14), x = 200 + hash(i) * 700, y = 700 + t * (780 + (i % 4) * 20)
      return t > 0 ? <Paycheck key={i} x={x} y={y} r={hash(i + 3) * 60 - 30} s={0.9} /> : null })}
    <Actor look={HE} pose={POSES.cash} face="neutral" x={180} y={FEET} s={0.9} f={f} seed={45} />
    <g transform="translate(700 1150)">
      <rect x={-220} y={-110} width={440} height={180} rx={20} fill="#2B3440" {...ink()} />
      <text x={0} y={36} textAnchor="middle" fill="#BFF5EE" style={{ fontFamily: 'Anton', fontSize: 120 }}>{n.toLocaleString('en-US')}</text>
      <text x={0} y={120} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 30 }}>TIMES PAID</text>
    </g>
  </Cam>
}
// s9 b — every single morning he still starts from zero: alarm rings at dawn, he sits up, empty jar "0"
const S9b: InkShot = ({ f }) => {
  const zero = at('s9', 16)
  return <Cam x={keyed(f, [[at('s9', 7), 380], [zero, 480]])} y={1180} z={keyed(f, [[at('s9', 7), 1.04], [zero, 1.06], [zero + 3, 1.18]], (t) => t)}>
    <Room f={f} dawn={1}>
      <Actor look={HE} pose={POSES.shrug} face={f < zero ? 'sleep' : 'sad'} x={200} y={1470} s={0.75} f={f} seed={46} />
      <g transform="translate(640 1430)"><rect x={-80} y={-110} width={160} height={110} rx={8} fill={C.wood} {...ink()} /></g>
      <Alarm x={640} y={1230} s={0.8} f={f} ring={f < zero ? 1 : 0.3} />
      <g transform={`translate(860 1500) scale(${popS(f, at('s9', 13))})`}>
        <path d="M-80 -200 H80 V-10 Q80 0 70 0 H-70 Q-80 0 -80 -10Z" fill="#E6F4FB" {...ink()} />
        <rect x={-90} y={-224} width={180} height={30} rx={8} fill="#B4BFCC" {...ink(4)} />
      </g>
    </Room>
    <Slam x={560} y={980} text="$0" k={slamS(f, zero)} size={220} />
    <Pill x={560} y={1080} text="EVERY MORNING" k={popS(f, at('s9', 10))} />
  </Cam>
}
// s10 a — things that pay instantly usually pay ONCE: a gig card "PAYS ONCE", one spike on the graph that drops back
const spikes = (f: number, t0: number, n: number) => Array.from({ length: n }, (_, i) => {
  const x = 170 + i * 95, k = clamp01((f - t0 - i * 6) / 6)
  return k > 0 ? `M${x} 1380 L${x + 20} ${1380 - 240 * k} L${x + 40} 1380` : ''
}).join(' ')
const S10a: InkShot = ({ f }) => {
  const t0 = at('s10'), once = at('s10', 11)
  return <Cam x={540} y={1100} z={keyed(f, [[t0, 0.98], [once, 1.04], [once + 3, 1.12]], (t) => t)}>
    <GraphBoard>
      <path d={spikes(f, at('s10', 5), 9)} fill="none" stroke="#C96A22" strokeWidth={10} strokeLinejoin="round" />
      <Actor look={HE} pose={POSES.cash} face="worried" x={200} y={FEET + 60} s={0.62} f={f} seed={47} />
    </GraphBoard>
    <Card x={760} y={880} k={popS(f, at('s10', 7))} w={300} h={220} fill="#FCE3CF" r={4}>
      <text x={0} y={-50} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 26 }}>PAYS: INSTANTLY</text>
      <text x={0} y={30} textAnchor="middle" fill="#C96A22" style={{ fontFamily: 'Anton', fontSize: 80 }}>GIG</text>
      <text x={0} y={86} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 26 }}>PAYOUTS: 1</text>
    </Card>
    <Stamp x={540} y={1250} text="ONCE" k={popS(f, once)} r={-8} size={90} />
  </Cam>
}
// s10 b — things that make people rich pay NOTHING for a long time, then never stop: flat line, then the curve climbs
const S10b: InkShot = ({ f }) => {
  const t0 = at('s10', 12), nothing = at('s10', 21), never = at('s10', 28)
  const flat = clamp01((f - t0) / (never - t0)), up = clamp01((f - never) / 40)
  const xEnd = 120 + 560 * flat + 300 * up
  const path = `M120 1370 H${120 + 560 * flat}` + (up > 0 ? ` Q${680 + 200 * up} 1370 ${680 + 300 * up} ${1370 - 700 * up * up}` : '')
  return <Cam x={keyed(f, [[t0, 500], [never + 30, 600]])} y={keyed(f, [[t0, 1150], [never + 30, 1060]])} z={keyed(f, [[t0, 1.0], [never + 30, 1.04]])}>
    <GraphBoard>
      <path d={spikes(f, -999, 9)} fill="none" stroke="#C96A22" strokeWidth={8} strokeLinejoin="round" opacity={0.35} />
      <path d={path} fill="none" stroke={GREEN} strokeWidth={14} strokeLinecap="round" />
      <g transform={`translate(${up > 0 ? 680 + 300 * up : xEnd} ${up > 0 ? 1370 - 700 * up * up - 80 : 1290})`}><Actor look="hero" pose={up > 0.3 ? POSES.cheer : POSES.idle} face={up > 0.3 ? 'grin' : 'neutral'} x={0} y={80} s={0.4} f={f} seed={48} /></g>
      {up > 0.5 && Array.from({ length: 5 }, (_, i) => { const t = ((f + i * 12) % 50) / 50; return <Coin key={i} x={880 + i * 20 - 40} y={700 + t * 300} r={20} /> })}
    </GraphBoard>
    <Card x={430} y={1250} k={popS(f, nothing)} w={300} h={90} fill="#FFFFFF"><text x={0} y={28} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 64 }}>$0 … $0 …</text></Card>
    <Burst x={760} y={780} w={320} text="NEVER STOPS" k={popS(f, never)} size={46} />
  </Cam>
}
// s11 — the rule: you stare at a glowing TODAY phone while seeds of everything that could grow sprout behind you, unseen
const S11: InkShot = ({ f }) => {
  const today = at('s11', 9), grow = at('s11', 17)
  return <Cam x={keyed(f, [[at('s11'), 400], [grow, 620]])} y={1170} z={keyed(f, [[at('s11'), 1.04], [grow, 0.96]])}>
    <rect x={-300} y={0} width={1800} height={2400} fill="#E8F4E4" />
    <rect x={-300} y={1500} width={1800} height={900} fill="#8FCB7E" {...ink()} />
    {[700, 880, 1060, 1240].map((sx, i) => <Sprout key={i} x={sx} y={1500} s={0.9} k={popS(f, at('s11', 13) + i * 4)} ghost={clamp01((f - grow) / 15)} />)}
    <Actor look="hero" pose={POSES.hold} face="neutral" x={300} y={FEET} s={0.95} f={f} seed={49}
      held={(h) => <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 10})`}><rect x={-34} y={-60} width={68} height={110} rx={12} fill="#2B3440" {...ink(4)} /><rect x={-26} y={-50} width={52} height={86} rx={6} fill="#FFF3B5" /></g>} />
    <path d="M300 1000 L180 1150 H420Z" fill="#FFF3B5" opacity={0.35} />
    <Card x={300} y={840} k={popS(f, today)} w={260} h={100} fill="#FCE3CF"><text x={0} y={28} textAnchor="middle" fill="#C96A22" style={{ fontFamily: 'Anton', fontSize: 70 }}>TODAY</text></Card>
    <Burst x={980} y={900} w={300} text="COULD GROW" k={popS(f, grow)} size={44} />
    <Mark x={560} y={980} k={popS(f, at('s11', 13))} ch="?" />
  </Cam>
}
// s12 — of course, everyone has bills: an overflowing mailbox (RENT, POWER, FOOD), you nod
const S12: InkShot = ({ f }) => {
  const bills = at('s12', 4)
  return <Cam x={540} y={1170} z={keyed(f, [[at('s12'), 1.0], [bills + 20, 1.06]])}>
    <Park f={f}>
      <g transform="translate(700 1560)">
        <rect x={-10} y={-300} width={20} height={300} fill="#4A4F5A" {...ink(3)} />
        <path d="M-120 -300 V-420 Q-120 -480 0 -480 Q120 -480 120 -420 V-300Z" fill="#3E8FE0" {...ink()} />
        <rect x={110} y={-470} width={14} height={80} fill={RED} {...ink(3)} />
      </g>
      {['RENT', 'POWER', 'FOOD', 'PHONE'].map((b, i) => { const k = popS(f, bills + i * 4, 6)
        return <g key={b} transform={`translate(${560 + i * 90} ${1060 - i * 40 + (1 - k) * 100}) rotate(${(i - 1.5) * 12}) scale(${k})`}>
          <rect x={-80} y={-60} width={160} height={120} rx={8} fill="#FFF7E0" {...ink(4)} />
          <text x={0} y={-10} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 34 }}>{b}</text>
          <rect x={-50} y={14} width={100} height={10} rx={4} fill="#D9D2C2" /><rect x={-50} y={32} width={70} height={10} rx={4} fill="#D9D2C2" />
        </g> })}
      <Actor look="hero" pose={POSES.shrug} face="neutral" x={300} y={FEET} s={0.95} f={f} seed={50} />
    </Park>
    <Pill x={540} y={760} text="BILLS ARE REAL" k={popS(f, bills)} />
  </Cam>
}
// s13 a — "don't let what you need this month stop you from building": one hand pays THIS MONTH's bill,
//         the other plants the money tree
const S13a: InkShot = ({ f }) => {
  const t0 = at('s13'), build = at('s13', 11)
  return <Cam x={keyed(f, [[t0, 420], [build + 10, 600]])} y={1170} z={keyed(f, [[t0, 1.06], [build + 10, 0.98]])}>
    <Split f={f} mid={540}>
      <Calendar x={260} y={820} s={0.8 * popS(f, at('s13', 6))} top="THIS" big="MONTH" />
      <g transform="translate(240 1500)"><rect x={-90} y={-120} width={180} height={120} rx={8} fill="#FFF7E0" {...ink(4)} />
        <text x={0} y={-50} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 36 }}>PAID ✓</text></g>
      <Sprout x={860} y={1500} s={1.3} k={popS(f, build)} />
      <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [at('s13', 4), 'present'], [build, 'hold']])} face="smile" x={560} y={FEET} s={0.95} f={f} seed={51} />
    </Split>
    <NoSign x={540} y={1000} r={0} k={0} />
    <Burst x={860} y={1000} w={240} text="BUILD" k={popS(f, build)} size={56} />
  </Cam>
}
// s13 b — "…what could pay you for the rest of your life": years later the tree is huge, coins rain, you (older)
//         relax under it at sunset
const S13b: InkShot = ({ f }) => {
  const t0 = at('s13', 12), life = at('s13', 18)
  return <Cam x={540} y={keyed(f, [[t0, 1200], [life + 30, 1120]])} z={keyed(f, [[t0, 0.92], [life + 30, 1.0]])}>
    <Sky w={1800} h={1400} f={f} sunX={860} sunY={980} />
    <rect x={-400} y={0} width={1900} height={1400} fill="#FF9E5E" opacity={0.25} />
    <Hills w={1800} y={1200} />
    <rect x={-400} y={1480} width={1900} height={900} fill="#9FD58E" {...ink()} />
    <MoneyTree x={600} y={1500} s={1.25} grow={1} f={f} drop={1} />
    <Actor look="heroOld" pose={POSES.relax} face="smile" x={300} y={FEET} s={0.92} f={f} seed={52} />
    <MoneyRain f={f} at={life} x={600} w={700} top={500} bottom={1500} n={10} s={0.5} />
    <Pill x={540} y={760} text="FOR LIFE" k={popS(f, at('s13', 18))} />
    <Sparkles x={600} y={1000} f={f} at={life} spread={260} n={7} />
  </Cam>
}

// s14 — CTA (owner 2026-12-14: its own scene): golden-hour garden, the money tree behind, you get up from the armchair,
//        turn to camera and point at a big FOLLOW button that gets tapped → coins burst
const S14: InkShot = ({ f }) => {
  const t0 = at('s14'), tap = at('s14', 3)
  const tapped = f >= tap + 6
  return <Cam x={540} y={keyed(f, [[t0, 1180], [tap + 30, 1140]])} z={keyed(f, [[t0, 1.02], [tap + 30, 1.08]])}>
    <Sky w={1800} h={1400} f={f} sunX={200} sunY={1000} />
    <rect x={-400} y={0} width={1900} height={1400} fill="#FFB27A" opacity={0.3} />
    <Hills w={1800} y={1220} />
    <rect x={-400} y={1480} width={1900} height={900} fill="#9FD58E" {...ink()} />
    <MoneyTree x={830} y={1500} s={0.9} grow={1} f={f} drop={0.6} />
    <Actor look="hero" pose={poseAt(f, [[t0, 'wave'], [at('s14', 2), 'point']])} face="grin" x={240} y={FEET + 40} s={1.0} f={f} seed={60} />
    {/* # the FOLLOW button, big, pops in, gets pressed by a finger, turns to FOLLOWING ✓ */}
    <g transform={`translate(640 ${1250}) scale(${popS(f, at('s14', 1)) * (f >= tap && f < tap + 6 ? 0.92 : 1)})`}>
      <rect x={-230} y={-80} width={460} height={160} rx={80} fill={tapped ? '#FFFFFF' : RED} {...ink()} />
      <text x={0} y={28} textAnchor="middle" fill={tapped ? INK : '#FFFFFF'} style={{ fontFamily: 'Anton', fontSize: tapped ? 66 : 84, letterSpacing: 4 }}>{tapped ? 'FOLLOWING ✓' : 'FOLLOW'}</text>
    </g>
    {f >= tap - 8 && f < tap + 16 && <g transform={`translate(${720 + clamp01((tap - f) / 8) * 120} ${1340 + clamp01((tap - f) / 8) * 160})`}>
      <path d="M0 0 C-10 -40 -4 -90 10 -96 C24 -100 30 -80 30 -60 L30 20 Q30 60 0 70 Q-40 70 -50 30Z" fill="#F6D3B3" {...ink(5)} />
    </g>}
    <Sparkles x={640} y={1250} f={f} at={tap + 6} spread={240} n={8} />
    {tapped && Array.from({ length: 8 }, (_, i) => { const t = clamp01((f - tap - 6) / 22), a = (i / 8) * Math.PI * 2
      return <g key={i} opacity={1 - t}><Coin x={640 + Math.cos(a) * 320 * t} y={1250 + Math.sin(a) * 220 * t - 60 * t} r={24} /></g> })}
  </Cam>
}

// ============================================================ the cut list + sound
const SHOTS: [number, InkShot][] = [
  [0, S1a], [at('s1', 5), S1b], [at('s2'), S2], [at('s3'), S3a], [at('s3', 10), S3b], [at('s4'), S4], [at('s5'), S5],
  [at('s6'), S6], [at('s7'), S7a], [at('s7', 18), S7b], [at('s8'), S8], [at('s9'), S9a], [at('s9', 7), S9b],
  [at('s10'), S10a], [at('s10', 12), S10b], [at('s11'), S11], [at('s12'), S12], [at('s13'), S13a], [at('s13', 12), S13b], [at('s14'), S14],
]
type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.35], [at('s1', 3), 'pop', 0.35], [at('s1', 4), 'flutter', 0.4],
  [at('s1', 5), 'swish', 0.3], [at('s1', 6), 'thud', 0.4], [at('s1', 11), 'softpop', 0.35],
  [at('s2'), 'whoosh', 0.3], [at('s2', 3), 'pop', 0.4], [at('s2', 16), 'crack', 0.5], [at('s2', 16) + 4, 'impact', 0.45],
  [at('s3'), 'swish', 0.3], [at('s3', 4), 'ding', 0.45], [at('s3', 4) + 2, 'cash', 0.4], [at('s3', 6), 'tick', 0.3], [at('s3', 6) + 6, 'tick', 0.3],
  [at('s3', 10), 'whoosh', 0.35], [at('s3', 14), 'pop', 0.35], [at('s3', 17), 'chime', 0.45], [at('s3', 22), 'softpop', 0.35],
  [at('s4'), 'swish', 0.3], [at('s4', 3), 'impact', 0.45], [at('s4', 4), 'pop', 0.35], [at('s4', 4) + 4, 'pop', 0.35], [at('s4', 11), 'thud', 0.4],
  [at('s5'), 'whoosh', 0.3], [at('s5', 6), 'thud', 0.5], [at('s5', 9), 'impact', 0.5],
  [at('s6'), 'whoosh', 0.4], [at('s6', 4), 'cash', 0.5], [at('s6', 8), 'pop', 0.4],
  [at('s7'), 'whoosh', 0.35], [at('s7', 2), 'pop', 0.3], [at('s7', 9), 'crack', 0.35], [at('s7', 13), 'crack', 0.35], [at('s7', 17), 'crack', 0.35],
  [at('s7', 18), 'swish', 0.3], ...[0, 1, 2, 3].map((i): Sfx => [at('s7', 19) + i * 4, 'tick', 0.25]), [at('s7', 22), 'pop', 0.35], [at('s7', 29), 'ding', 0.45],
  [at('s8'), 'whoosh', 0.5], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s8') + 3 + i * 3, 'flutter', 0.2]),
  [at('s9'), 'swish', 0.3], ...Array.from({ length: 8 }, (_, i): Sfx => [at('s9') + i * 3, 'thump', 0.2]), [at('s9', 5), 'impact', 0.45],
  [at('s9', 7), 'whoosh', 0.3], [at('s9', 8), 'ding', 0.35], [at('s9', 16), 'thud', 0.5],
  [at('s10'), 'swish', 0.3], [at('s10', 5), 'pop', 0.3], [at('s10', 7), 'pop', 0.4], [at('s10', 11), 'impact', 0.5],
  [at('s10', 12), 'whoosh', 0.3], [at('s10', 21), 'pop', 0.35], [at('s10', 28), 'chime', 0.5], [at('s10', 28) + 10, 'cash', 0.35],
  [at('s11'), 'swish', 0.3], [at('s11', 9), 'pop', 0.4], [at('s11', 13), 'softpop', 0.3], [at('s11', 17), 'chime', 0.4],
  [at('s12'), 'swish', 0.3], ...[0, 1, 2, 3].map((i): Sfx => [at('s12', 4) + i * 4, 'pop', 0.3]),
  [at('s13'), 'whoosh', 0.3], [at('s13', 6), 'pop', 0.35], [at('s13', 11), 'pop', 0.4],
  [at('s13', 12), 'whoosh', 0.35], [at('s13', 18), 'chime', 0.5], [at('s13', 18) + 8, 'cash', 0.35],
  [at('s14'), 'whoosh', 0.35], [at('s14', 1), 'pop', 0.45], [at('s14', 3), 'click', 0.5], [at('s14', 3) + 6, 'ding', 0.5], [at('s14', 3) + 8, 'cash', 0.4],
]

export const InkMoney = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at('s8')],
})
void Cloud; void PassingCar; void PovHands; void Phone; void AppRow; void PhoneHand; void Confetti; void Bunting; void Tree
