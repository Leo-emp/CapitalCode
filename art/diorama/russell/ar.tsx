// ============================================================
// STORY SHORT — "He Was the Youngest Billionaire on Earth. Then His Shares Hit Zero." (2026-11-24, job 20261124-0837)
// True story of Austin Russell / Luminar. New characters: arTeen (Russell at 17), arCeo (Russell at 25+), arMom, arDad,
// fbSell (the Forbes seller), brdA + brdB (board), lawyer. Fresh sets: a listing-day stage, an empty dark hall, a night
// garage lab, a lidar point-cloud road, a sandstone campus, the Luminar factory, a trading floor, a closing-bell desk,
// a bank counter, a share auction, a Manhattan office, a deadline desk, a car factory dock, a boardroom, a locked gate,
// a bankruptcy court, a wall of cancelled shares, an empty vault, a price screen, a windy rooftop.
// Still camera except two beats. 2 SFX. Motion on cues only. Nothing covers anything.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, camAt, Shot, LightPool, Rays, Grade, Tag, Crowd, type At } from '../story/kit'

const SW = 1080, SH = 1920
const INK = '#1E1A22'
const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const RED = '#D9473A', GRN = '#2E9A5A', TEAL = '#21B6C8', GOLD = ['#FFE08A', '#F2B83A', '#B8801A']

// ------------------------------------------------------------ props drawn for this video
const Grad: React.FC<{ id: string; top: string; bottom: string; h?: number; y?: number }> = ({ id, top, bottom, h = SH, y = 0 }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs><rect y={y} width={SW} height={h} fill={`url(#${id}-g)`} /></g>
)
const Boards: React.FC<{ y: number; a?: string; b?: string }> = ({ y, a = '#B88A5A', b = '#A07448' }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={0} y={y + 14 + k * 44 * (1 + k * 0.1)} width={SW} height={5} fill={b} />)}</g>
)
const Panels: React.FC<{ y0?: number; y1: number; c: string; d: string; n?: number }> = ({ y0 = 0, y1, c, d, n = 8 }) => (
  <g><rect y={y0} width={SW} height={y1 - y0} fill={c} />{Array.from({ length: n }, (_, k) => <rect key={k} x={k * (SW / n) + 14} y={y0 + 40} width={SW / n - 28} height={y1 - y0 - 80} rx={6} fill={d} />)}</g>
)
// # a share certificate (the paper the fortune was made of)
const Cert: React.FC<{ x: number; y: number; s?: number; r?: number; name?: string; stamp?: number; o?: number }> = ({ x, y, s = 1, r = 0, name = 'LUMINAR', stamp = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-210} y={-140} width={420} height={280} rx={8} fill="#000" opacity={0.18} transform="translate(8 10)" />
    <rect x={-210} y={-140} width={420} height={280} rx={8} fill="#F6EED8" stroke="#8A7A4A" strokeWidth={5} /><rect x={-190} y={-120} width={380} height={240} rx={4} fill="none" stroke="#B8A46A" strokeWidth={3} strokeDasharray="10 6" />
    <text y={-62} textAnchor="middle" fill="#5A4A20" style={BB(40, 6)}>SHARE CERTIFICATE</text><text y={-10} textAnchor="middle" fill={INK} style={BB(54, 4)}>{name}</text>
    {[0, 1].map((k) => <rect key={k} x={-150} y={26 + k * 26} width={300 - k * 80} height={10} rx={5} fill="#C8BC94" />)}
    <circle cx={150} cy={80} r={34} fill="#C8A04A" stroke="#8A6A2A" strokeWidth={4} />
    {stamp > 0 && <g opacity={stamp} transform={`translate(0 70) rotate(-10) scale(${(1.4 - 0.4 * stamp) * 0.8})`}><rect x={-200} y={-50} width={400} height={100} rx={10} fill="none" stroke={RED} strokeWidth={10} /><text y={26} textAnchor="middle" fill={RED} style={BB(80, 8)}>CANCELLED</text></g>}
  </g>
)
// # a price screen with a line chart
const Screen: React.FC<{ x: number; y: number; w: number; h: number; label: string; value: string; pts: number[]; t?: number; col?: string }> = ({ x, y, w, h, label, value, pts, t = 1, col = GRN }) => {
  const n = Math.max(2, Math.ceil(pts.length * t)), path = pts.slice(0, n).map((v, k) => `${k ? 'L' : 'M'}${x + 30 + (k / (pts.length - 1)) * (w - 60)} ${y + h - 40 - v * (h - 200)}`).join(' ')
  return <g><rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={18} fill="#14181E" /><rect x={x} y={y} width={w} height={h} rx={8} fill="#0E1A24" />
    {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${x + 20} ${y + 150 + k * (h - 190) / 4} H${x + w - 20}`} stroke="#1E3444" strokeWidth={2} />)}
    <text x={x + 30} y={y + 64} fill="#9ACDE8" style={BB(48, 6)}>{label}</text><text x={x + w - 30} y={y + 120} textAnchor="end" fill={col} style={BB(96)}>{value}</text>
    <path d={path} stroke={col} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>
}
const Car: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#E8ECF0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-200 0 L-190 -80 L-120 -96 L-70 -160 L90 -160 L140 -96 L200 -84 L210 0 Z" fill={c} stroke={INK} strokeWidth={6} />
    <path d="M-56 -148 L-24 -104 L70 -104 L80 -148 Z" fill="#9ACDE8" /><rect x={-20} y={-196} width={40} height={36} rx={8} fill="#2A2A30" /><circle cy={-178} r={10} fill={TEAL} />
    {[-120, 130].map((wx) => <g key={wx}><circle cx={wx} cy={0} r={42} fill="#2A2A30" /><circle cx={wx} cy={0} r={16} fill="#9A9AA2" /></g>)}</g>
)
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#3E8A4E' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-14} y={-200} width={28} height={200} fill="#6A4A30" /><circle cy={-260} r={110} fill={c} /><circle cx={-70} cy={-210} r={70} fill={c} /><circle cx={70} cy={-210} r={70} fill={c} /></g>
)
const Bulb: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = '#FFE6A0' }) => (
  <g><path d={`M${x} 0 V${y - 30}`} stroke="#3A3A40" strokeWidth={4} /><circle cx={x} cy={y} r={26} fill={c} /><LightPool id={`bulb-${x}-${y}`} x={x} y={y + 60} rx={260} ry={200} color={c} o={0.4} /></g>
)

// ============================================================ C1 — the hook, the garage, listing day, paper (s1–s8)
const ArRise: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), bil = c('s1:billionaire'), five = c('s1:five'), nothing = c('s1:nothing')
  const s2 = c('s2'), garage = c('s2:garage')
  const s3 = c('s3'), laser = c('s3:laser'), see = c('s3:see')
  const s4 = c('s4'), the4 = c('s4:the'), lum4 = c('s4:luminar')
  const s5 = c('s5'), pub = c('s5:public')
  const s6 = c('s6'), worth6 = c('s6:worth'), d24 = c('s6:24')
  const s7 = c('s7'), bank = c('s7:bank'), he7 = c('s7:he#2'), shares7 = c('s7:shares')
  const s8 = c('s8'), pay = c('s8:pay'), today = c('s8:today')
  const shot = cut(f, [[s1, 'stage'], [five, 'hall'], [s2, 'garage'], [s3, 'lidar'], [s4, 'campus'], [the4, 'factory'], [s5, 'floor'], [s6, 'bell'], [s7, 'bank'], [he7, 'certs'], [s8, 'auction']])
  if (shot === 'stage') {
    // # HOOK — listing-day stage: confetti, a giant screen $2.4 BILLION, Russell at 25 raising his arms (camera eases in)
    const cam = camAt(f, [[s1, 540, 1000, 1], [s1 + 120, 540, 960, 1.08]], 60)
    return <Shot cam={cam}>
      <Grad id="a1s" top="#141A3A" bottom="#2E2A5A" />
      {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${80 + k * 150} 0 L${40 + k * 150} 1300 L${120 + k * 150} 1300 Z`} fill="#8AB8FF" opacity={0.05 + (k % 2) * 0.04} />)}
      <Screen x={140} y={240} w={800} h={560} label="LAZR · LISTING DAY" value="$2.4B" pts={[0.05, 0.1, 0.2, 0.32, 0.5, 0.62, 0.8, 0.95]} t={0.3 + 0.7 * easeInOut(span(f, s1, bil))} />
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#1E1A30" /><path d="M0 1300 H1080" stroke={GOLD[1]} strokeWidth={8} />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={1320} width={90} height={30} fill="#FFFFFF" opacity={0.08} />)}
      {Array.from({ length: 60 }, (_, k) => { const fy = ((f * (2 + rnd(k) * 3) + rnd(k + 3) * 1300) % 1300)
        return <rect key={k} x={rnd(k + 11) * SW} y={fy} width={14} height={22} rx={3} fill={[GOLD[1], RED, TEAL, '#FFFFFF', GRN][k % 5]} transform={`rotate(${rnd(k) * 360 + f * 3} ${rnd(k + 11) * SW + 7} ${fy + 11})`} /> })}
      <Crowd n={11} x0={30} x1={1050} y={1840} s={0.62} colors={['#3A4A6A', '#5A3A4A', '#2E4A3E', '#4A3A6A']} o={0.85} />
      <Cast who="arCeo" pose={act(f, [[s1, 'fistPump', 'smiling'], [bil - 4, 'holdUp', 'smiling']])} at={P(540, 1560, 1.0)} f={f} />
      <Tag f={f} at={s1 + 34} x={540} y={1000} text="AUSTIN RUSSELL · 25" />
      <Grade id="a1s-gr" tint="#6A5AFF" tintO={0.1} vig={0.55} />
    </Shot>
  }
  if (shot === 'hall') {
    // # five years later: the same hall, empty and dark; the screen line has crashed to $0 and Russell stands alone
    const t = easeInOut(span(f, five, nothing + 10))
    return <Shot cam={still()}>
      <Grad id="a1h" top="#0E1018" bottom="#1E1E2A" />
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 120} 0 Q${k * 120 + 60} 600 ${k * 120} 1300 L${k * 120 + 110} 1300 Q${k * 120 + 50} 600 ${k * 120 + 110} 0 Z`} fill={k % 2 ? '#2A1E2E' : '#24182A'} />)}
      <rect x={0} y={100} width={SW} height={24} fill="#3A3A44" />{Array.from({ length: 7 }, (_, k) => <g key={k} transform={`translate(${90 + k * 150} 124)`}><rect x={-22} y={0} width={44} height={50} rx={8} fill="#2A2A32" /><circle cy={50} r={12} fill="#4A4A54" /></g>)}
      <Screen x={140} y={240} w={800} h={560} label="LAZR · 2026" value={t > 0.9 ? '$0' : '...'} col={RED} pts={[0.95, 0.8, 0.7, 0.45, 0.35, 0.2, 0.1, 0.02]} t={t} />
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#16141E" /><path d="M0 1300 H1080" stroke="#4A4A54" strokeWidth={8} />
      {Array.from({ length: 3 }, (_, r) => <g key={r}>{Array.from({ length: 11 }, (_, k) => <g key={k}><rect x={20 + k * 96} y={1340 + r * 170} width={76} height={90} rx={10} fill="#3A3448" stroke="#5A5468" strokeWidth={4} /><rect x={28 + k * 96} y={1420 + r * 170} width={60} height={30} rx={6} fill="#4A4258" /></g>)}</g>)}
      {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${70 + k * 86} ${1700 + (k % 2) * 60})`}><rect x={-30} y={-60} width={60} height={60} rx={6} fill="#2A2834" /><rect x={-26} y={-110} width={52} height={50} rx={6} fill="#24222E" /></g>)}
      {Array.from({ length: 30 }, (_, k) => <rect key={k} x={rnd(k + 40) * SW} y={1320 + rnd(k + 70) * 560} width={14} height={8} rx={2} fill={[GOLD[2], '#6A3A3A', '#2E5A6A'][k % 3]} opacity={0.6} transform={`rotate(${rnd(k) * 180} ${rnd(k + 40) * SW} ${1320 + rnd(k + 70) * 560})`} />)}
      <LightPool id="a1h-l" x={540} y={1560} rx={300} ry={160} color="#BFD8FF" o={0.3} />
      <Cast who="arCeo" pose={act(f, [[five, 'idle', 'worried'], [nothing - 4, 'facepalm', 'worried']])} at={P(540, 1560, 1.0)} f={f} />
      <Grade id="a1h-gr" tint="#3A4A8A" tintO={0.14} vig={0.7} />
    </Shot>
  }
  if (shot === 'garage') {
    // # age 17: his parents' garage at night — workbench of lenses and wires, a laser beam across the room, Mom and Dad in the doorway
    return <Shot cam={still()}>
      <Panels y1={1340} c="#4A4E5A" d="#545866" n={6} />
      <Bulb x={300} y={220} /><Bulb x={780} y={220} />
      {/* # pegboard of tools */}
      <rect x={60} y={360} width={520} height={360} rx={8} fill="#C8A878" />{Array.from({ length: 48 }, (_, k) => <circle key={k} cx={84 + (k % 12) * 42} cy={384 + Math.floor(k / 12) * 84} r={5} fill="#8A6A3E" />)}
      {[[120, 440, 'M0 0 L0 120 M-20 0 L20 0'], [220, 430, 'M-20 0 Q0 -30 20 0 L10 120 L-10 120 Z'], [330, 440, 'M0 0 L0 130 M-24 130 L24 130'], [450, 420, 'M-30 0 L30 0 L20 60 L-20 60 Z']].map(([tx, ty, d], k) => <path key={k} d={d as string} transform={`translate(${tx} ${ty})`} stroke="#3A3A40" strokeWidth={10} fill={k === 1 || k === 3 ? '#D9473A' : 'none'} />)}
      {/* # the garage door (half up) with the night street */}
      <rect x={640} y={300} width={400} height={500} fill="#2A3A5A" /><rect x={640} y={300} width={400} height={260} fill="#C8CCD4" />{[0, 1, 2].map((k) => <rect key={k} x={640} y={340 + k * 70} width={400} height={6} fill="#9AA0AA" />)}
      <circle cx={940} cy={650} r={20} fill="#FFE6A0" /><path d="M640 800 L1040 800" stroke="#1A2234" strokeWidth={6} />
      <Boards y={1340} a="#7A7A80" b="#6A6A70" />
      {/* # the workbench with lasers */}
      <rect x={60} y={1180} width={640} height={40} fill="#8A5A34" /><rect x={80} y={1220} width={30} height={240} fill="#6A4224" /><rect x={650} y={1220} width={30} height={240} fill="#6A4224" />
      {[[140, 1130], [260, 1110], [380, 1140]].map(([lx, ly], k) => <g key={k}><rect x={lx - 30} y={ly} width={60} height={70} rx={6} fill={['#2A2A30', '#3A4A6A', '#5A5A64'][k]} /><circle cx={lx} cy={ly + 20} r={14} fill={TEAL} /></g>)}
      <path d={`M380 1160 L${lerp(380, 1040, on(f, s2 + 8, 10))} 1160`} stroke={RED} strokeWidth={5} opacity={0.9} />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${480 + k * 30} 1180 q10 -40 30 -10`} stroke={['#D9473A', '#2E5AA8', '#F2B83A'][k % 3]} strokeWidth={5} fill="none" />)}
      <Cast who="arTeen" pose={act(f, [[s2, 'reachDown', 'thinking'], [garage - 4, 'point', 'smiling']])} at={P(300, 1720, 1.0)} f={f} />
      <Cast who="arMom" pose={act(f, [[s2, 'idle', 'smiling']])} at={P(780, 1720, 0.85)} f={f} flip seed={2} />
      <Cast who="arDad" pose={act(f, [[s2, 'armsCrossed', 'smiling']])} at={P(940, 1730, 0.88)} f={f} flip seed={3} />
      <Tag f={f} at={s2 + 18} x={300} y={1040} text="AGE 17" />
      <Grade id="a1g-gr" tint="#FFD8A0" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if (shot === 'lidar') {
    // # laser eyes: a self-driving car at night sweeps a fan of laser beams; trees, a cyclist and a pedestrian appear as dots
    const sweep = span(f, laser - 6, see + 20)
    return <Shot cam={still()}>
      <Grad id="a1l" top="#060A18" bottom="#14203A" />
      {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={rnd(k) * SW} cy={rnd(k + 5) * 600} r={2} fill="#FFFFFF" opacity={0.5} />)}
      {Array.from({ length: 7 }, (_, k) => <g key={k} transform={`translate(${k * 170} 1100)`}><rect x={0} y={-140 - (k % 3) * 40} width={150} height={140 + (k % 3) * 40} fill="#111A2E" /><path d={`M-10 ${-140 - (k % 3) * 40} L75 ${-210 - (k % 3) * 40} L160 ${-140 - (k % 3) * 40} Z`} fill="#111A2E" /><rect x={50} y={-100} width={30} height={30} fill="#FFD98A" opacity={0.5} /></g>)}
      <path d="M0 1100 L1080 1100 L1080 1920 L0 1920 Z" fill="#0E1626" />
      {[120, 960].map((lx) => <g key={lx}><rect x={lx - 6} y={1100} width={12} height={500} fill="#2A3450" /><circle cx={lx} cy={1100} r={20} fill="#FFE6A0" opacity={0.8} /><LightPool id={`a1l-lamp${lx}`} x={lx} y={1600} rx={200} ry={60} color="#FFE6A0" o={0.25} /></g>)}<path d="M300 1920 L500 1100 L580 1100 L780 1920 Z" fill="#1A2236" />
      {[1240, 1440, 1700].map((y, k) => <rect key={y} x={530 - k * 6} y={y} width={18 + k * 10} height={80} fill="#3A4A6A" />)}
      {/* # objects drawn as lidar point clouds */}
      {[[200, 1100, 'tree'], [880, 1100, 'tree'], [760, 1260, 'bike'], [330, 1300, 'walker']].map(([ox, oy, kind], k) => { const pts = kind === 'tree' ? 70 : 40
        return <g key={k} opacity={on(f, s3 + 4 + k * 8, 8)}>{Array.from({ length: pts }, (_, j) => { const a = rnd(j + k * 100), b = rnd(j + k * 100 + 7)
          const px = kind === 'tree' ? (a - 0.5) * 220 : kind === 'bike' ? (a - 0.5) * 160 : (a - 0.5) * 60, py = kind === 'tree' ? -b * 420 : kind === 'bike' ? -b * 120 : -b * 200
          return <circle key={j} cx={(ox as number) + px} cy={(oy as number) + py} r={5} fill={kind === 'walker' ? '#FFD06A' : kind === 'bike' ? '#FF8A6A' : '#6AF2C8'} /> })}</g> })}
      {Array.from({ length: 16 }, (_, k) => { const a = -150 + k * 7 + Math.floor(sweep * 40) % 7
        return <path key={k} d={`M540 1560 L${540 + Math.cos((a * Math.PI) / 180) * 900} ${1560 + Math.sin((a * Math.PI) / 180) * 900}`} stroke={TEAL} strokeWidth={3} opacity={0.35} /> })}
      <Car x={540} y={1700} s={1.1} />
      <g opacity={on(f, s3 + 10, 8)} transform="translate(540 260)"><rect x={-260} y={-50} width={520} height={100} rx={14} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(64, 6)}>LIDAR · LASER EYES</text></g>
      <Grade id="a1l-gr" tint="#2AE8FF" tintO={0.06} vig={0.6} />
    </Shot>
  }
  if (shot === 'campus') {
    // # he left Stanford for it: sandstone arches, palm trees, students — he walks out the gate with a laser box
    return <Shot cam={still()}>
      <Grad id="a1c" top="#8CCEF2" bottom="#FFF0D8" />
      <rect x={0} y={560} width={SW} height={620} fill="#E8C898" />{Array.from({ length: 6 }, (_, k) => <g key={k}><path d={`M${40 + k * 180} 1180 L${40 + k * 180} 820 Q${130 + k * 180} 700 ${220 + k * 180} 820 L${220 + k * 180} 1180 Z`} fill="#C89A68" /><path d={`M${60 + k * 180} 1180 L${60 + k * 180} 830 Q${130 + k * 180} 730 ${200 + k * 180} 830 L${200 + k * 180} 1180 Z`} fill="#8A6A4A" opacity={0.5} /></g>)}
      <path d="M0 560 L1080 560 L1080 520 L0 520 Z" fill="#B8402E" /><path d="M380 520 L540 400 L700 520 Z" fill="#B8402E" />
      <text x={540} y={640} textAnchor="middle" fill="#6A3A1E" style={BB(56, 14)}>STANFORD</text>
      {[60, 1020].map((px) => <g key={px}><path d={`M${px} 1200 Q${px - 10} 900 ${px + 20} 700`} stroke="#5A4A2E" strokeWidth={22} fill="none" />{[-60, -20, 20, 60, 100].map((a) => <path key={a} d={`M${px + 20} 700 q${a * 1.6} ${-30 + Math.abs(a) * 0.5} ${a * 3} 60`} stroke="#3E7A3E" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>)}
      <rect x={0} y={1180} width={SW} height={SH - 1180} fill="#D8CCB4" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 ${1220 + k * 90} H1080`} stroke="#C8BCA2" strokeWidth={4} />)}
      <Crowd n={7} x0={160} x1={940} y={1260} s={0.42} colors={['#8A2A2A', '#2E4A6A', '#4A6A3A', '#6A5A8A']} o={0.85} />
      <Cast who="arTeen" pose={act(f, [[s4, 'walkA', 'neutral', 'walkB', 14]])} at={P(lerp(400, 640, easeInOut(span(f, s4, the4 + 10))), 1720, 1.0)} f={f} />
      <Grade id="a1c-gr" tint="#FFF0D8" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'factory') {
    // # the company: a clean factory hall with a LUMINAR sign, robot arms building sensors, staff in lab coats
    return <Shot cam={still()}>
      <Panels y1={1300} c="#DCE4EC" d="#E8EEF4" n={7} />
      {Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={60 + k * 210} y={140} width={150} height={16} rx={6} fill="#FFFFFF" /><LightPool id={`a1f-${k}`} x={135 + k * 210} y={300} rx={180} ry={150} color="#FFFFFF" o={0.35} /></g>)}
      <g transform="translate(540 380)"><rect x={-300} y={-70} width={600} height={140} rx={16} fill="#14181E" /><text y={34} textAnchor="middle" fill="#FFFFFF" style={BB(100, 18)} opacity={on(f, lum4 - 4, 8)}>LUMINAR</text></g>
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#B8C4CE" /><path d="M0 1300 H1080" stroke="#8A96A2" strokeWidth={6} />
      <rect x={60} y={1080} width={960} height={60} fill="#5A6470" />{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${130 + k * 160} 1060)`}><rect x={-34} y={-50} width={68} height={50} rx={8} fill="#2A2A30" /><circle cy={-28} r={12} fill={TEAL} /></g>)}
      {[220, 860].map((rx, k) => <g key={k} transform={`translate(${rx} 1080)`}><rect x={-40} y={-30} width={80} height={30} fill="#F28C2A" /><path d={`M0 -30 L${k ? -60 : 60} -200 L${k ? -140 : 140} -150`} stroke="#F28C2A" strokeWidth={26} fill="none" strokeLinejoin="round" /><circle cx={k ? -140 : 140} cy={-150} r={18} fill="#3A3A40" /></g>)}
      <Cast who="arTeen" pose={act(f, [[the4, 'present', 'smiling']])} at={P(540, 1720, 1.0)} f={f} />
      {(['emA', 'trA'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[the4, k ? 'read' : 'idle', 'neutral']])} at={P(180 + k * 720, 1740, 0.82)} f={f} flip={k === 1} seed={k + 4} />)}
      <Grade id="a1f-gr" tint="#DFF6FF" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'floor') {
    // # December 2020: a trading floor — banks of screens, the ticker LAZR · NOW PUBLIC rolls across, traders on phones
    return <Shot cam={still()}>
      <Grad id="a1t" top="#0E1A2E" bottom="#1E3050" />
      <rect x={0} y={200} width={SW} height={120} fill="#0A1018" /><g transform={`translate(${lerp(1080, -900, span(f, s5, pub + 60))} 0)`}><text x={0} y={282} fill="#6AF2A8" style={BB(72, 6)}>LAZR ▲ NOW PUBLIC · DEC 2020 · LAZR ▲ NOW PUBLIC · LIDAR</text></g>
      {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${70 + (k % 4) * 260} ${420 + Math.floor(k / 4) * 260})`}><rect x={0} y={0} width={220} height={200} rx={8} fill="#0A121C" stroke="#2A3A54" strokeWidth={5} /><path d={`M16 ${160 - rnd(k) * 40} ${Array.from({ length: 6 }, (_, j) => `L${16 + (j + 1) * 32} ${150 - rnd(k * 9 + j) * 110}`).join(' ')}`} stroke={k % 3 ? GRN : TEAL} strokeWidth={6} fill="none" /></g>)}
      <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#1A2436" /><path d="M0 1000 H1080" stroke="#3A4A6A" strokeWidth={6} />
      {Array.from({ length: 3 }, (_, r) => <rect key={r} x={20} y={1260 + r * 220} width={1040} height={30} rx={6} fill="#2A3A54" />)}
      {(['trA', 'trB', 'emA', 'emB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s5, k % 2 ? 'phone' : 'point', k % 2 ? 'neutral' : 'smiling'], [pub, k % 2 ? 'fistPump' : 'holdUp', 'smiling']])} at={P(160 + k * 250, 1740 - (k % 2) * 40, 0.85)} f={f} flip={k > 1} seed={k + 1} />)}
      <Grade id="a1t-gr" tint="#3A6AAA" tintO={0.1} vig={0.5} />
    </Shot>
  }
  if (shot === 'bell') {
    // # end of day one: a clock at 4:00 PM, a desk statement HIS SHARES · $2.4 BILLION, a tall stack of certificates beside it
    return <Shot cam={still()}>
      <Panels y1={1320} c="#2E2A3E" d="#38344A" n={6} />
      <g transform="translate(220 360)"><circle r={130} fill="#FFFDF6" stroke={GOLD[2]} strokeWidth={14} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-4} y={-118} width={8} height={20} fill={INK} transform={`rotate(${k * 30})`} />)}<path d="M0 0 L0 -90 M0 0 L56 34" stroke={INK} strokeWidth={10} strokeLinecap="round" /><text y={190} textAnchor="middle" fill="#FFFFFF" style={BB(48, 6)}>4:00 PM · DAY ONE</text></g>
      <rect x={480} y={180} width={540} height={420} rx={8} fill="#1A2A44" /><path d="M480 520 L560 470 L640 490 L720 400 L800 420 L880 300 L1020 240" stroke={GRN} strokeWidth={10} fill="none" />
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#5A3E2A" /><path d="M0 1140 L1080 1140 L1080 1320 L0 1320 Z" fill="#7A5236" /><rect x={0} y={1130} width={SW} height={20} fill="#9A6A44" />
      <g transform="translate(560 960) rotate(-3)"><rect x={-280} y={-220} width={560} height={360} rx={8} fill="#FFFDF8" /><rect x={-280} y={-220} width={560} height={70} fill="#2E5AA8" /><text y={-172} textAnchor="middle" fill="#FFFFFF" style={BB(40, 8)}>STATEMENT · DEC 2020</text>
        <text y={-80} textAnchor="middle" fill="#6A7280" style={BB(44, 6)}>HIS SHARES</text><text y={40} textAnchor="middle" fill={GRN} style={BB(130)} opacity={on(f, worth6, 8)}>{`$${(2.4 * easeInOut(span(f, worth6, d24 + 14))).toFixed(1)}B`}</text></g>
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={870 + (k % 2) * 6} y={1120 - k * 20} width={170} height={16} rx={3} fill="#F6EED8" stroke="#B8A46A" strokeWidth={2} />)}
      <Cast who="arCeo" pose={act(f, [[s6, 'read', 'smiling'], [d24, 'shock', 'shocked']])} at={P(200, 1760, 0.95)} f={f} />
      <Grade id="a1b-gr" tint="#FFE2B0" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'bank') {
    // # but not in a bank: a marble bank hall; the teller's screen shows CASH BALANCE — nowhere near $2.4B
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8E2D6" />{Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={60 + k * 220} y={160} width={80} height={1000} fill="#F4F0E8" /><rect x={50 + k * 220} y={140} width={100} height={30} fill="#D8D0C2" /><rect x={50 + k * 220} y={1150} width={100} height={30} fill="#D8D0C2" /></g>)}
      <g transform="translate(540 300)"><rect x={-200} y={-50} width={400} height={100} rx={10} fill="#2E4A6A" /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BB(72, 18)}>BANK</text></g>
      <rect x={0} y={1180} width={SW} height={SH - 1180} fill="#C8BCA8" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1240 + k * 110} H1080`} stroke="#B8AC98" strokeWidth={4} />)}
      <Cast who="emB" pose={act(f, [[s7, 'talk', 'neutral', 'explain', 20]])} at={P(580, 1100, 0.75)} f={f} flip shadow={false} />
      <rect x={480} y={900} width={600} height={300} fill="#8A5A34" /><rect x={480} y={880} width={600} height={30} fill="#A87448" />{[0, 1, 2].map((k) => <rect key={k} x={520 + k * 180} y={500} width={8} height={380} fill="#C8A04A" />)}
      <g transform="translate(880 700)"><rect x={-150} y={-110} width={300} height={200} rx={10} fill="#14181E" /><rect x={-136} y={-96} width={272} height={172} rx={6} fill="#EEF6FA" />
        <text y={-40} textAnchor="middle" fill="#6A7280" style={BB(34, 4)}>CASH BALANCE</text><text y={40} textAnchor="middle" fill={RED} style={BB(80)} opacity={on(f, bank - 6, 8)}>NOT $2.4B</text></g>
      <Cast who="arCeo" pose={act(f, [[s7, 'think', 'thinking'], [bank - 4, 'shrug', 'worried']])} at={P(260, 1760, 1.0)} f={f} />
      <Grade id="a1k-gr" tint="#FFF4E0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'certs') {
    // # he had shares: Russell holds a fan of share certificates on the bank steps, more spilling from his briefcase
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#E8E2D6" />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={100 + k * 260} y={120} width={110} height={1080} fill="#F4F0E8" />)}
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 - k * 10} y={1200 + k * 60} width={1000 + k * 20} height={60} fill={k % 2 ? '#D8D0C2' : '#E2DACC'} />)}
      <Cert x={290} y={1000} s={0.8} r={-12} o={on(f, shares7 - 4, 8)} /><Cert x={530} y={900} s={0.8} r={0} o={on(f, shares7, 8)} /><Cert x={770} y={1000} s={0.8} r={12} o={on(f, shares7 + 4, 8)} />
      <g transform="translate(820 1680)"><rect x={-130} y={-120} width={260} height={150} rx={14} fill="#3A2A1E" stroke={INK} strokeWidth={5} /><rect x={-40} y={-150} width={80} height={36} rx={8} fill="none" stroke={INK} strokeWidth={8} />{[0, 1, 2].map((k) => <rect key={k} x={-100 + k * 40} y={-150 - k * 14} width={120} height={70} rx={4} fill="#F6EED8" stroke="#B8A46A" strokeWidth={3} transform={`rotate(${-10 + k * 8})`} />)}</g>
      <Cast who="arCeo" pose={act(f, [[he7, 'holdUp', 'neutral']])} at={P(420, 1760, 1.0)} f={f} />
      <Grade id="a1e-gr" tint="#FFF4E0" tintO={0.06} vig={0.42} />
    </Shot>
  }
  // # a share is worth what someone pays TODAY: an auction room — one certificate on a stand, bidders raising paddles, a TODAY price board
  return <Shot cam={still()}>
    <Panels y1={1300} c="#6A2E2E" d="#7A3838" n={6} />
    {Array.from({ length: 3 }, (_, k) => <g key={k}><rect x={90 + k * 330} y={180} width={240} height={180} rx={6} fill="#C8A04A" /><rect x={104 + k * 330} y={194} width={212} height={152} fill={['#5A7A9A', '#9A7A5A', '#5A8A6A'][k]} /></g>)}
    <g transform="translate(540 520)"><rect x={-240} y={-80} width={480} height={160} rx={12} fill="#14181E" /><text y={-20} textAnchor="middle" fill="#9ACDE8" style={BB(40, 8)}>PRICE TODAY</text>
      <text y={56} textAnchor="middle" fill="#FFE07A" style={BB(70)}>{pay > 0 && f >= pay ? 'WHAT THEY PAY' : '?'}</text></g>
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#4A2A22" />
    <g transform="translate(540 980)"><rect x={-24} y={0} width={48} height={320} fill="#8A5A34" /><rect x={-140} y={300} width={280} height={30} rx={8} fill="#6A4224" /></g>
    <Cert x={540} y={880} s={0.8} />
    <LightPool id="a1a-l" x={540} y={900} rx={360} ry={260} color="#FFE6A0" o={0.45} />
    {(['trA', 'fdF', 'nwA', 'trB'] as const).map((who, k) => <g key={who}><Cast who={who} pose={act(f, [[s8, 'idle', 'thinking'], [pay - 8 + k * 6, 'holdUp', 'smiling']])} at={P(140 + k * 266, 1780, 0.8)} f={f} flip={k > 1} seed={k + 7} />
      <g opacity={on(f, pay - 8 + k * 6, 6)} transform={`translate(${140 + k * 266 + (k > 1 ? -60 : 60)} 1330)`}><rect x={-6} y={0} width={12} height={90} fill="#5A3E2A" /><circle r={44} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" fill={INK} style={BB(44)}>{k + 1}</text></g></g>)}
    <Tag f={f} at={today - 6} x={540} y={1150} text="TODAY" />
    <Grade id="a1a-gr" tint="#FFD8A0" tintO={0.06} vig={0.55} />
  </Shot>
}

// ============================================================ C2 — Forbes, customers, the board, the buy-back (s9–s13)
const ArFall: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), forbes = c('s9:forbes'), d800 = c('s9:800')
  const s10 = c('s10'), cash = c('s10:cash'), he10 = c('s10:he#2'), died = c('s10:died')
  const s11 = c('s11'), volvo = c('s11:volvo'), dropped = c('s11:dropped')
  const s12 = c('s12'), ethics = c('s12:ethics'), quit = c('s12:quit')
  const s13 = c('s13'), tried = c('s13:tried'), no13 = c('s13:no')
  const shot = cut(f, [[s9, 'forbes'], [d800 - 6, 'contract'], [s10, 'deadline'], [he10, 'dealoff'], [s11, 'dock'], [s12, 'board'], [quit - 4, 'walkout'], [s13, 'gate']])
  if (shot === 'forbes') {
    // # 2023: a Manhattan office high above the city — FORBES on the glass, Russell shakes hands with the seller
    return <Shot cam={still()}>
      <Grad id="a2f" top="#8CC4EE" bottom="#E8F2FA" y={0} h={1200} />
      {Array.from({ length: 14 }, (_, k) => { const bw = 70 + rnd(k) * 50, bh = 300 + rnd(k + 4) * 600
        return <g key={k}><rect x={k * 80 - 20} y={1200 - bh} width={bw} height={bh} fill={k % 2 ? '#9AB0C8' : '#B0C2D6'} />{Array.from({ length: Math.floor(bh / 50) }, (_, w) => <rect key={w} x={k * 80 - 10} y={1200 - bh + 16 + w * 50} width={bw - 20} height={14} fill="#E8F2FA" opacity={0.6} />)}</g> })}
      {[0, 360, 720].map((wx) => <rect key={wx} x={wx} y={0} width={18} height={1200} fill="#2A2E38" />)}<rect x={0} y={1180} width={SW} height={30} fill="#2A2E38" />
      <text x={540} y={300} textAnchor="middle" fill="#FFFFFF" opacity={0.85} style={{ font: '700 120px "Georgia"', letterSpacing: 10 }}>Forbes</text>
      <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#5A4A3E" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1260 + k * 110} width={SW} height={6} fill="#4A3C32" />)}
      <g opacity={on(f, forbes - 4, 8)} transform="translate(540 1000)"><rect x={-220} y={-46} width={440} height={92} rx={12} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(52, 4)}>DEAL: BUY FORBES</text></g>
      <Cast who="arCeo" pose={act(f, [[s9, 'present', 'smiling'], [forbes, 'point', 'smiling']])} at={P(380, 1760, 1.0)} f={f} />
      <Cast who="fbSell" pose={act(f, [[s9, 'idle', 'neutral'], [forbes, 'thumbsUp', 'smiling']])} at={P(720, 1760, 1.0)} f={f} flip seed={3} />
      <Grade id="a2f-gr" tint="#EAF6FF" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'contract') {
    // # the contract on a leather desk: 82% OF FORBES · ABOUT $800 MILLION, a fountain pen, a coffee cup
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#3A2A20" />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M0 ${200 + k * 180} Q540 ${170 + k * 180} 1080 ${210 + k * 180}`} stroke="#4A3628" strokeWidth={10} fill="none" />)}
      <rect x={80} y={260} width={920} height={1360} rx={30} fill="#5A3A26" stroke="#3A2416" strokeWidth={10} />
      <g transform="translate(540 900) rotate(-2)"><rect x={-340} y={-460} width={680} height={920} rx={8} fill="#FFFDF8" /><text y={-360} textAnchor="middle" fill={INK} style={{ font: '700 70px "Georgia"' }}>Forbes</text>
        <text y={-270} textAnchor="middle" fill="#6A7280" style={BB(44, 8)}>PURCHASE AGREEMENT</text>{Array.from({ length: 5 }, (_, k) => <rect key={k} x={-280} y={-210 + k * 44} width={560 - (k % 2) * 120} height={14} rx={7} fill="#D8DCE2" />)}
        <text y={110} textAnchor="middle" fill={INK} style={BB(70, 4)}>82% OF FORBES</text><text y={240} textAnchor="middle" fill={GRN} style={BB(130)} opacity={on(f, d800 - 2, 8)}>~$800M</text>
        <path d="M-260 380 H40" stroke={INK} strokeWidth={3} /><text x={-260} y={420} fill="#6A7280" style={BB(30, 4)}>BUYER · A. RUSSELL</text></g>
      <g transform="translate(860 1560) rotate(-30)"><rect x={-14} y={-160} width={28} height={200} rx={10} fill="#14181E" /><path d="M-14 40 L0 90 L14 40 Z" fill={GOLD[1]} /></g>
      <g transform="translate(200 1520)"><ellipse rx={80} ry={24} fill="#E8E0D0" /><rect x={-60} y={-90} width={120} height={90} rx={14} fill="#FFFFFF" /><ellipse cy={-90} rx={60} ry={14} fill="#6A4224" /></g>
      <Grade id="a2c-gr" tint="#FFE2B0" tintO={0.08} vig={0.55} />
    </Shot>
  }
  if (shot === 'deadline') {
    // # real cash needed: Russell on the phone at night, an empty open briefcase, a wall calendar with DEADLINE circled
    return <Shot cam={still()}>
      <Panels y1={1320} c="#1E2436" d="#262E44" n={5} />
      <rect x={560} y={200} width={460} height={520} rx={8} fill="#0E1426" /><g opacity={0.9}>{Array.from({ length: 24 }, (_, k) => <rect key={k} x={590 + (k % 6) * 70} y={260 + Math.floor(k / 6) * 110} width={40} height={60} fill={rnd(k) > 0.5 ? '#FFD98A' : '#2A3450'} />)}</g>
      <g transform="translate(260 460)"><rect x={-170} y={-200} width={340} height={380} rx={10} fill="#FFFDF6" /><rect x={-170} y={-200} width={340} height={70} fill={RED} /><text y={-150} textAnchor="middle" fill="#FFFFFF" style={BB(44, 8)}>NOVEMBER</text>
        {Array.from({ length: 28 }, (_, k) => <rect key={k} x={-150 + (k % 7) * 44} y={-110 + Math.floor(k / 7) * 64} width={34} height={50} rx={4} fill="#E8E4DA" />)}
        <circle cx={-150 + 4 * 44 + 17} cy={-110 + 2 * 64 + 25} r={34} fill="none" stroke={RED} strokeWidth={7} /><text y={220} textAnchor="middle" fill={RED} style={BB(50, 6)}>DEADLINE</text></g>
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#2A2228" /><path d="M40 1220 L1040 1220 L1060 1290 L20 1290 Z" fill="#5A3A26" /><rect x={20} y={1290} width={1040} height={50} fill="#3E2818" />
      <g transform="translate(780 1210)"><path d="M-170 0 L170 0 L150 -110 L-150 -110 Z" fill="#3A2A1E" stroke={INK} strokeWidth={5} /><path d="M-150 -110 L-130 -260 L130 -260 L150 -110" fill="#4A3628" stroke={INK} strokeWidth={5} /><rect x={-130} y={-100} width={260} height={90} fill="#1E1612" />
        <text y={60} textAnchor="middle" fill="#FFFFFF" style={BB(40, 6)} opacity={on(f, cash - 4, 8)}>EMPTY</text></g>
      <LightPool id="a2d-l" x={400} y={1200} rx={360} ry={200} color="#FFE6A0" o={0.35} />
      <Cast who="arCeo" pose={act(f, [[s10, 'phone', 'worried']])} at={P(320, 1760, 1.0)} f={f} />
      <Grade id="a2d-gr" tint="#3A4A8A" tintO={0.12} vig={0.6} />
    </Shot>
  }
  if (shot === 'dealoff') {
    // # he couldn't raise it: the contract rips in two, a big DEAL OFF stamp
    const t = easeInOut(span(f, died - 8, died + 10))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#3A2A20" />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M0 ${200 + k * 180} Q540 ${170 + k * 180} 1080 ${210 + k * 180}`} stroke="#4A3628" strokeWidth={10} fill="none" />)}
      <rect x={80} y={260} width={920} height={1360} rx={30} fill="#5A3A26" stroke="#3A2416" strokeWidth={10} />
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * 60 * t} ${900 + 40 * t}) rotate(${sd * 8 * t})`}><clipPath id={`a2o-${sd}`}><path d={sd < 0 ? 'M-400 -500 L10 -500 L-20 -200 L20 100 L-10 500 L-400 500 Z' : 'M10 -500 L400 -500 L400 500 L-10 500 L20 100 L-20 -200 Z'} /></clipPath>
        <g clipPath={`url(#a2o-${sd})`}><rect x={-340} y={-460} width={680} height={920} rx={8} fill="#FFFDF8" /><text y={-360} textAnchor="middle" fill={INK} style={{ font: '700 70px "Georgia"' }}>Forbes</text>
          {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-280} y={-210 + k * 44} width={560 - (k % 2) * 120} height={14} rx={7} fill="#D8DCE2" />)}<text y={110} textAnchor="middle" fill={INK} style={BB(70, 4)}>82% OF FORBES</text><text y={240} textAnchor="middle" fill={GRN} style={BB(130)}>~$800M</text></g></g>)}
      <g opacity={on(f, died, 6)} transform={`translate(540 900) rotate(-12) scale(${1.3 - 0.3 * on(f, died, 6)})`}><rect x={-300} y={-80} width={600} height={160} rx={16} fill="none" stroke={RED} strokeWidth={14} /><text y={44} textAnchor="middle" fill={RED} style={BB(130, 10)}>DEAL OFF</text></g>
      <Grade id="a2o-gr" tint="#FFE2B0" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'dock') {
    // # car makers pull back: a car-factory loading dock — crates of LUMINAR sensors loaded back onto a truck marked RETURN
    return <Shot cam={still()}>
      <Grad id="a2k" top="#9AB4CC" bottom="#DCE4EC" h={1100} />
      <rect x={0} y={300} width={SW} height={800} fill="#B8C0C8" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={300} width={6} height={800} fill="#A0A8B2" />)}
      <g transform="translate(540 420)" opacity={on(f, volvo - 6, 8)}><rect x={-300} y={-60} width={600} height={120} rx={10} fill="#1E2A44" /><text y={26} textAnchor="middle" fill="#FFFFFF" style={BB(66, 14)}>VOLVO · CAR PLANT</text></g>
      {[160, 920].map((dx) => <g key={dx}><rect x={dx - 120} y={600} width={240} height={500} fill="#3A4250" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={dx - 120} y={610 + k * 60} width={240} height={8} fill="#4A5262" />)}</g>)}
      <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#8A929E" /><rect x={0} y={1100} width={SW} height={30} fill="#F2C83A" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={1100} width={46} height={30} fill="#1E1E24" />)}
      <g transform="translate(780 1580)"><rect x={-300} y={-380} width={420} height={330} rx={10} fill="#F4F4F6" stroke="#9AA0AA" strokeWidth={6} /><text x={-90} y={-200} textAnchor="middle" fill={RED} style={BB(80, 8)}>RETURN</text>
        <path d="M120 -260 L220 -260 L270 -160 L270 -50 L120 -50 Z" fill="#5A6A8A" stroke={INK} strokeWidth={5} />{[-220, -20, 200].map((wx) => <circle key={wx} cx={wx} cy={-40} r={44} fill="#2A2A30" />)}</g>
      {Array.from({ length: 5 }, (_, k) => { const t = easeInOut(span(f, dropped - 10 + k * 4, dropped + 16 + k * 4))
        return <g key={k} transform={`translate(${lerp(200 + (k % 3) * 90, 540 + k * 64, t)} ${lerp(1560 - Math.floor(k / 3) * 110, 1480, t)}) scale(${lerp(1, 0.55, t)})`}><rect x={-60} y={-50} width={120} height={100} rx={6} fill="#D8A86A" stroke="#A87A3E" strokeWidth={4} /><text y={10} textAnchor="middle" fill="#6A4A20" style={BB(28, 3)}>LIDAR</text></g> })}
      <Cast who="mover" pose={act(f, [[s11, 'carry', 'neutral']])} at={P(160, 1760, 0.95)} f={f} />
      <Grade id="a2k-gr" tint="#EAF2FA" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'board') {
    // # May 2025: the boardroom — a long table, two directors with a folder ETHICS INQUIRY, Russell at the head of the table
    return <Shot cam={still()}>
      <Panels y1={1300} c="#3A3A48" d="#44445A" n={6} />
      <rect x={140} y={200} width={800} height={460} rx={8} fill="#14181E" /><rect x={156} y={216} width={768} height={428} fill="#2A3A5A" /><text x={540} y={460} textAnchor="middle" fill="#FFFFFF" opacity={0.7} style={BB(90, 18)}>LUMINAR</text>
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#2A2228" />
      <Cast who="arCeo" pose={act(f, [[s12, 'think', 'worried']])} at={P(540, 1420, 0.75)} f={f} shadow={false} />
      <path d="M100 1180 L980 1180 L1060 1380 L20 1380 Z" fill="#6A4224" /><rect x={20} y={1380} width={1040} height={50} fill="#4A2E18" />
      {[200, 400, 680, 880].map((cx, k) => <rect key={k} x={cx - 50} y={1100} width={100} height={100} rx={20} fill="#1E1E26" />)}
      <g transform="translate(540 1310) rotate(-3)" opacity={on(f, ethics - 6, 8)}><rect x={-200} y={-60} width={400} height={120} rx={8} fill="#F2E6C8" stroke="#A88A4A" strokeWidth={4} /><text y={16} textAnchor="middle" fill={RED} style={BB(50, 6)}>ETHICS INQUIRY</text></g>
      <Cast who="brdA" pose={act(f, [[s12, 'read', 'neutral'], [ethics, 'point', 'neutral']])} at={P(150, 1760, 0.9)} f={f} seed={2} />
      <Cast who="brdB" pose={act(f, [[s12, 'armsCrossed', 'neutral']])} at={P(930, 1760, 0.9)} f={f} flip seed={3} />
      <Grade id="a2b-gr" tint="#BFD0FF" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'walkout') {
    // # he quits as boss: an office door with a CEO nameplate being unscrewed; Russell walks out with a box
    return <Shot cam={still()}>
      <Panels y1={1340} c="#D8DCE2" d="#E4E8EE" n={6} />
      <g transform="translate(700 760)"><rect x={-200} y={-460} width={400} height={920} fill="#6A4A30" stroke="#4A3220" strokeWidth={10} /><rect x={-170} y={-430} width={340} height={400} fill="#7A5638" /><rect x={-170} y={20} width={340} height={400} fill="#7A5638" /><circle cx={150} cy={20} r={18} fill={GOLD[1]} />
        <g transform={`translate(0 ${-120 + 400 * easeInOut(span(f, quit, quit + 30))}) rotate(${30 * easeInOut(span(f, quit, quit + 30))})`}><rect x={-140} y={-40} width={280} height={80} rx={6} fill={GOLD[1]} stroke={GOLD[2]} strokeWidth={4} /><text y={18} textAnchor="middle" fill={INK} style={BB(50, 10)}>CEO</text></g></g>
      <Boards y={1340} a="#9AA4AE" b="#8A94A0" />
      <Tree x={1020} y={1340} s={0.5} c="#4FA86A" />
      <Cast who="arCeo" pose={act(f, [[quit - 4, 'carry', 'worried']])} at={P(300, 1760, 1.0)} f={f} />
      <g transform="translate(306 1460)"><rect x={-90} y={-60} width={180} height={110} rx={6} fill="#D8A86A" stroke="#A87A3E" strokeWidth={4} /><rect x={-60} y={-100} width={30} height={50} fill="#4FA86A" /><rect x={10} y={-90} width={60} height={40} fill="#C8A04A" /></g>
      <Grade id="a2w-gr" tint="#FFFFFF" tintO={0.04} vig={0.42} />
    </Shot>
  }
  // # October: outside the Luminar gate with an OFFER TO BUY letter — the gate stays shut: NO DEAL
  return <Shot cam={still()}>
    <Grad id="a2g" top="#C88A6A" bottom="#F2D2A8" h={1200} />
    <g transform="translate(540 900)"><rect x={-460} y={-420} width={920} height={420} fill="#DCE4EC" /><rect x={-460} y={-440} width={920} height={30} fill="#9AA4B0" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-430 + k * 112} y={-380} width={90} height={320} fill="#9ACDE8" opacity={0.8} />)}<text y={-460} textAnchor="middle" fill={INK} style={BB(70, 16)}>LUMINAR</text></g>
    {Array.from({ length: 6 }, (_, k) => <g key={k}><Tree x={60 + k * 192} y={1200} s={0.45} c={['#C86A3A', '#D8923A', '#B8582A'][k % 3]} /></g>)}
    <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#8A8A92" />
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={60 + k * 70} y={980} width={14} height={420} fill="#3A3A42" />)}<rect x={40} y={980} width={1000} height={20} fill="#3A3A42" /><rect x={40} y={1180} width={1000} height={16} fill="#3A3A42" />
    <g transform="translate(540 1100)"><rect x={-26} y={-26} width={52} height={52} rx={6} fill="#5A5A62" /><path d="M-14 -26 Q0 -60 14 -26" stroke="#5A5A62" strokeWidth={8} fill="none" /></g>
    <g transform="translate(700 1450) rotate(6)"><rect x={-120} y={-80} width={240} height={160} rx={6} fill="#FFFDF8" stroke="#C8C0B0" strokeWidth={4} /><text y={-20} textAnchor="middle" fill={INK} style={BB(36, 4)}>OFFER TO BUY</text><text y={30} textAnchor="middle" fill="#6A7280" style={BB(28, 4)}>FROM A. RUSSELL</text></g>
    <Cast who="arCeo" pose={act(f, [[s13, 'holdUp', 'neutral'], [no13, 'shrug', 'worried']])} at={P(540, 1780, 1.0)} f={f} />
    <g opacity={on(f, no13, 6)} transform="translate(540 1000)"><circle r={90} fill={RED} /><path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke="#FFFFFF" strokeWidth={18} strokeLinecap="round" /></g>
    <Tag f={f} at={tried} x={240} y={1260} text="OCT 2025" />
    <Grade id="a2g-gr" tint="#FFD8B0" tintO={0.08} vig={0.42} />
  </Shot>
}

// ============================================================ C3 — bankruptcy, cancelled, the screen, paper (s14–s18)
const ArZero: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), bk = c('s14:bankruptcy')
  const s15 = c('s15'), every = c('s15:every'), cancelled = c('s15:cancelled'), worth15 = c('s15:worth')
  const s17 = c('s17'), vault = c('s17:vault'), they = c('s17:they'), screen = c('s17:screen')
  const s18 = c('s18'), paper = c('s18:paper'), isnt = c('s18:isn\'t')
  const shot = cut(f, [[s14, 'court'], [s15, 'wall'], [worth15, 'his'], [s17, 'vault'], [they, 'price'], [s18, 'paper']])
  if (shot === 'court') {
    // # December: the bankruptcy court — columns, CHAPTER 11 on the docket board, a lawyer wheeling boxes of files
    return <Shot cam={still()}>
      <Grad id="a3c" top="#8AA4C0" bottom="#DCE4EC" h={1240} />
      <g transform="translate(540 1240)"><path d="M-480 -700 L0 -900 L480 -700 Z" fill="#E8E4DC" stroke="#B8B0A0" strokeWidth={6} /><rect x={-460} y={-700} width={920} height={60} fill="#D8D2C6" />
        {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={-420 + k * 134} y={-640} width={60} height={600} fill="#F2EEE6" /><rect x={-430 + k * 134} y={-60} width={80} height={60} fill="#D8D2C6" /></g>)}
        <text y={-660} textAnchor="middle" fill="#5A5248" style={BB(46, 10)}>U.S. BANKRUPTCY COURT</text></g>
      <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#C8C0B0" />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={0} y={1240 + k * 40} width={SW} height={40} fill={k % 2 ? '#D8D0C2' : '#C8C0B0'} />)}
      <g opacity={on(f, bk - 6, 8)} transform="translate(780 1500)"><rect x={-8} y={0} width={16} height={180} fill="#5A5A62" /><rect x={-200} y={-160} width={400} height={170} rx={12} fill="#14181E" />
        <text y={-104} textAnchor="middle" fill="#9ACDE8" style={BB(36, 6)}>DOCKET · DEC 2025</text><text y={-36} textAnchor="middle" fill="#FFFFFF" style={BB(60, 6)}>LUMINAR · CH. 11</text></g>
      <Cast who="lawyer" pose={act(f, [[s14, 'walkA', 'neutral', 'walkB', 14]])} at={P(300, 1780, 1.0)} f={f} />
      <g transform="translate(440 1780)">{[0, 1, 2].map((k) => <rect key={k} x={-10} y={-120 - k * 90} width={160} height={86} rx={4} fill="#D8A86A" stroke="#A87A3E" strokeWidth={4} />)}<rect x={-20} y={-10} width={180} height={14} fill="#5A5A62" /><circle cx={0} cy={14} r={16} fill="#2A2A30" /><circle cx={140} cy={14} r={16} fill="#2A2A30" /></g>
      <Grade id="a3c-gr" tint="#EAF2FA" tintO={0.06} vig={0.4} />
    </Shot>
  }
  if (shot === 'wall') {
    // # April 2026: a wall of Luminar share certificates — CANCELLED stamps slam onto them one by one
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2E2A30" /><LightPool id="a3w-l" x={540} y={900} rx={620} ry={700} color="#FFE6B0" o={0.3} />
      {Array.from({ length: 12 }, (_, k) => { const col = k % 3, row = Math.floor(k / 3), st = on(f, cancelled - 12 + k * 2, 5)
        return <Cert key={k} x={200 + col * 340} y={360 + row * 330} s={0.68} r={(rnd(k) - 0.5) * 6} stamp={st} /> })}
      <g opacity={on(f, every - 4, 8)} transform="translate(540 190)"><rect x={-240} y={-46} width={480} height={92} rx={12} fill="#FFFFFF" /><text y={22} textAnchor="middle" fill={INK} style={BB(56, 6)}>APRIL 2026</text></g>
      <rect x={0} y={1700} width={SW} height={SH - 1700} fill="#1E1A20" />
      <Grade id="a3w-gr" tint="#FFE6B0" tintO={0.06} vig={0.6} />
    </Shot>
  }
  if (shot === 'his') {
    // # worth zero, including his: Russell holds his own certificate, A. RUSSELL, stamped CANCELLED; a $0.00 price board behind
    return <Shot cam={still()}>
      <Grad id="a3h" top="#1A1A26" bottom="#2E2A3A" />
      {Array.from({ length: 4 }, (_, r) => <g key={r}>{Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={30 + k * 172} y={720 + r * 150} width={156} height={130} rx={6} fill="#2E2A3C" stroke="#3E3A4E" strokeWidth={4} /><rect x={88 + k * 172} y={778 + r * 150} width={40} height={12} rx={6} fill="#6A6478" /></g>)}</g>)}
      <Screen x={140} y={200} w={800} h={460} label="LAZR · VALUE" value="$0.00" col={RED} pts={[0.9, 0.7, 0.5, 0.3, 0.15, 0.05, 0]} />
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#1E1A24" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1360 + k * 90} width={SW} height={4} fill="#2A2632" />)}
      <Cert x={560} y={1000} s={0.95} r={-4} name="A. RUSSELL" stamp={on(f, worth15 + 30, 6)} />
      <LightPool id="a3h-l" x={560} y={1000} rx={380} ry={260} color="#FFE6B0" o={0.35} />
      <Cast who="arCeo" pose={act(f, [[worth15, 'hold', 'worried'], [worth15 + 30, 'facepalm', 'worried']])} at={P(220, 1780, 1.0)} f={f} />
      <Grade id="a3h-gr" tint="#6A5AAA" tintO={0.1} vig={0.6} />
    </Shot>
  }
  if (shot === 'vault') {
    // # never sat in a vault: a great round vault door swings open on empty shelves
    const t = easeInOut(span(f, s17, vault + 6))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2E36" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={0} width={110} height={1340} rx={6} fill="#323640" />)}
      <g transform="translate(540 760)"><circle r={460} fill="#4A4E56" /><circle r={420} fill="#1A1C22" />
        {[0, 1, 2, 3].map((r) => <rect key={r} x={-300} y={-260 + r * 160} width={600} height={14} fill="#5A5E66" />)}<text y={30} textAnchor="middle" fill="#6A6E76" style={BB(70, 14)} opacity={on(f, vault - 4, 8)}>EMPTY</text>
        <g transform={`translate(${-420 * t} 0) scale(${1 - 0.75 * t} 1)`}><circle r={420} fill="#8A929E" stroke="#5A5E66" strokeWidth={14} /><circle r={300} fill="none" stroke="#6A7280" strokeWidth={8} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-8} y={-160} width={16} height={160} fill="#5A5E66" transform={`rotate(${k * 60})`} />)}<circle r={60} fill="#5A5E66" /></g></g>
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#E8DCC8" />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={0} y={1380 + k * 110} width={SW} height={6} fill="#D8CCB4" />)}
      <Rays id="a3v-r" x={540} y={760} angle={90} len={1100} color="#FFF4D8" o={0.08} />
      <Grade id="a3v-gr" tint="#FFE6A0" tintO={0.06} vig={0.6} />
    </Shot>
  }
  if (shot === 'price') {
    // # a price on a screen: one phone in a dark room, the $2.4B number flickers and falls apart into $0
    const t = span(f, they, screen + 20)
    return <Shot cam={still()}>
      <Grad id="a3p" top="#0A0C14" bottom="#161A26" />
      {/* # a dark bedroom at night: a wide window on the city, a wall shelf, a desk with a lamp, a mug and papers */}
      <rect x={40} y={90} width={1000} height={300} rx={10} fill="#0E1626" stroke="#2A3446" strokeWidth={10} />
      {Array.from({ length: 12 }, (_, k) => { const bw = 70 + rnd(k) * 40, bh = 90 + rnd(k + 9) * 180, bx = 50 + k * 82
        return <g key={k}><rect x={bx} y={385 - bh} width={bw} height={bh} fill={k % 2 ? '#1A2438' : '#202C44'} />{Array.from({ length: 8 }, (_, j) => rnd(k * 9 + j) > 0.55 && <rect key={j} x={bx + 10 + (j % 2) * 30} y={395 - bh + Math.floor(j / 2) * 34} width={14} height={18} fill="#E8C86A" opacity={0.75} />)}</g> })}
      <path d="M540 90 V390 M40 240 H1040" stroke="#2A3446" strokeWidth={8} />
      <circle cx={900} cy={150} r={34} fill="#E8E2C8" opacity={0.85} />
      <rect x={0} y={1400} width={SW} height={520} fill="#2A1E18" /><rect x={0} y={1400} width={SW} height={26} fill="#3A2A20" />
      {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M0 ${1480 + k * 90} H1080`} stroke="#22180F" strokeWidth={4} />)}
      <g transform="translate(110 1400)"><rect x={-8} y={-260} width={16} height={260} fill="#4A4A52" /><path d="M-70 -320 L70 -320 L50 -250 L-50 -250 Z" fill="#E8C86A" /></g>
      <LightPool id="a3p-lamp" x={110} y={1300} rx={260} ry={200} color="#FFD890" o={0.35} />
      <g transform="translate(990 1440) scale(0.8)"><rect x={-40} y={-70} width={80} height={90} rx={10} fill="#C8D0DA" /><path d="M40 -50 Q70 -30 40 -5" stroke="#C8D0DA" strokeWidth={10} fill="none" /></g>
      <g transform="translate(900 1500) rotate(8) scale(0.75)"><rect x={-110} y={-70} width={220} height={140} fill="#E8E2D0" />{[0, 1, 2, 3].map((k) => <rect key={k} x={-90} y={-50 + k * 28} width={150 - k * 20} height={8} fill="#A8A290" />)}</g>
      <g transform="translate(540 900)"><rect x={-260} y={-500} width={520} height={1000} rx={60} fill="#14141A" stroke="#3A3A44" strokeWidth={8} /><rect x={-230} y={-460} width={460} height={920} rx={36} fill="#0E1A24" />
        <text y={-340} textAnchor="middle" fill="#9ACDE8" style={BB(50, 8)}>LAZR</text>
        <text y={-60} textAnchor="middle" fill={t < 0.6 ? GRN : RED} style={BB(170)}>{t < 0.6 ? '$2.4B' : '$0'}</text>
        <path d={`M-200 300 ${Array.from({ length: 10 }, (_, j) => `L${-200 + (j + 1) * 40} ${300 - (j < 4 ? j * 50 : (9 - j) * 40) * (1 - t * 0.6)}`).join(' ')}`} stroke={t < 0.6 ? GRN : RED} strokeWidth={10} fill="none" /></g>
      <LightPool id="a3p-l" x={540} y={900} rx={520} ry={700} color="#5AB8FF" o={0.2} />
      <Grade id="a3p-gr" tint="#2A5AAA" tintO={0.1} vig={0.7} />
    </Shot>
  }
  // # a billion on paper: on a windy rooftop at dusk, Russell holds a giant paper $1,000,000,000 — on "isn't" the wind takes it away
  const fly = easeInOut(span(f, isnt, isnt + 40))
  return <Shot cam={still()}>
    <Grad id="a3r" top="#3A3A7A" bottom="#F2A27A" h={1300} />
    {Array.from({ length: 14 }, (_, k) => { const bw = 70 + rnd(k + 20) * 50, bh = 200 + rnd(k + 24) * 500
      return <g key={k}><rect x={k * 80 - 20} y={1300 - bh} width={bw} height={bh} fill={k % 2 ? '#2A2A4A' : '#34345A'} />{Array.from({ length: Math.floor(bh / 60) }, (_, w) => <rect key={w} x={k * 80 - 6} y={1300 - bh + 20 + w * 60} width={bw - 28} height={16} fill="#FFD98A" opacity={rnd(w + k * 7) > 0.5 ? 0.7 : 0.1} />)}</g> })}
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#5A5A64" /><rect x={0} y={1300} width={SW} height={30} fill="#7A7A84" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110 + 20} y={1250} width={12} height={60} fill="#7A7A84" />)}
    <rect x={20} y={1250} width={1040} height={10} fill="#7A7A84" />
    <g transform="translate(860 1520)"><rect x={-70} y={-120} width={140} height={120} fill="#8A929E" /><circle cy={-140} r={50} fill="#9AA4B0" /></g>
    <g transform={`translate(${540 + 520 * fly} ${980 - 700 * fly}) rotate(${-4 + 220 * fly}) scale(${1 - 0.6 * fly})`}><rect x={-300} y={-120} width={600} height={240} rx={8} fill="#F6EED8" stroke="#8A7A4A" strokeWidth={6} />
      <text y={-40} textAnchor="middle" fill="#6A5A2A" style={BB(40, 8)}>ON PAPER</text><text y={60} textAnchor="middle" fill={INK} style={BB(100, 2)}>$1,000,000,000</text></g>
    {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-100 + ((f * 6 + k * 260) % 1300)} ${700 + k * 120} q60 -20 120 0 t120 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.35} />)}
    <Cast who="arCeo" pose={act(f, [[s18, 'holdUp', 'neutral'], [isnt + 6, 'shrug', 'worried']])} at={P(540, 1780, 1.0)} f={f} />
    <Tag f={f} at={paper} x={240} y={1400} text="PAPER" />
    <Grade id="a3r-gr" tint="#F2A27A" tintO={0.1} vig={0.45} />
  </Shot>
}

const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
export const RUSSELL = [
  makePiece('ar-rise', 'Story Short: listing-day stage with confetti and a giant $2.4B screen (Russell at 25 cheering); the same hall dark and empty with the line crashed to $0; his parents\' garage at night (age 17, lasers, pegboard, Mom and Dad); a lidar car sweeping lasers over point-cloud trees and people; walking out of Stanford\'s sandstone arches; the LUMINAR factory with robot arms; a trading floor ticker LAZR NOW PUBLIC; a day-one statement $2.4B under a 4 PM clock; a bank teller screen NOT $2.4B; a fan of share certificates; an auction room where bidders set the price TODAY', {
    canvas: 'tall', mood: 'light', Component: ArRise,
    beats: [...beat('s1', ['', 'russell', 'billionaire', 'five', 'shares', 'nothing']), ...beat('s2', ['', '17', 'garage']), ...beat('s3', ['', 'lidar', 'laser', 'see']), ...beat('s4', ['', 'stanford', 'the', 'luminar']),
      ...beat('s5', ['', '2020', 'public', 'market']), ...beat('s6', ['', 'day', 'worth', '24', 'dollars']), ...beat('s7', ['', 'have', '24', 'dollars', 'in', 'bank', 'he#2', 'shares']), ...beat('s8', ['', 'only', 'pay', 'today'])],
    scenes: [S('s1', 'listing stage', ['giant price screen $2.4B', 'confetti', 'crowd', 'Russell cheering', 'AUSTIN RUSSELL 25 tag']), S('s1:five', 'empty hall', ['crashed screen $0', 'empty chairs', 'litter', 'Russell alone']),
      S('s2', 'garage lab', ['pegboard tools', 'workbench lasers', 'half-open garage door', 'teen Russell', 'Mom and Dad']), S('s3', 'lidar road', ['night road', 'car with lidar', 'laser fan', 'point-cloud trees and people', 'LIDAR label']),
      S('s4', 'campus', ['sandstone arches', 'red roof', 'palms', 'students', 'Russell walking out']), S('s4:the', 'factory', ['LUMINAR sign', 'robot arms', 'sensor line', 'staff']),
      S('s5', 'trading floor', ['ticker LAZR NOW PUBLIC', 'screens of charts', 'traders cheering']), S('s6', 'day one desk', ['4 PM clock', 'statement $2.4B', 'certificate stack', 'chart']),
      S('s7', 'bank', ['marble columns', 'BANK sign', 'teller screen NOT $2.4B', 'teller', 'Russell']), S('s7:he', 'certificates', ['three share certificates', 'briefcase of certificates', 'steps', 'Russell']),
      S('s8', 'auction', ['certificate on a stand', 'PRICE TODAY board', 'bidders with paddles', 'paintings'])],
    sfx: [],
  }),
  makePiece('ar-fall', 'Story Short: a Manhattan office with Forbes on the glass (Russell shakes hands with the seller); the contract 82% OF FORBES ~$800M; Russell on the phone at night beside an empty briefcase and a DEADLINE calendar; the contract torn — DEAL OFF; a Volvo car-plant dock with LIDAR crates going back onto a RETURN truck; the boardroom with an ETHICS INQUIRY folder; the CEO nameplate coming off as he leaves with a box; outside the Luminar gate with an OFFER TO BUY letter — NO DEAL', {
    canvas: 'tall', mood: 'light', Component: ArFall,
    beats: [...beat('s9', ['', '2023', 'buy', 'forbes', 'deal', '800']), ...beat('s10', ['', 'cash', 'he#2', 'time', 'died']), ...beat('s11', ['', 'pulled', 'volvo', 'customer', 'dropped']),
      ...beat('s12', ['', '2025', 'ethics', 'board', 'quit']), ...beat('s13', ['', 'october', 'tried', 'back', 'no'])],
    scenes: [S('s9', 'forbes office', ['skyline window', 'Forbes on glass', 'Russell and seller', 'DEAL tag']), S('s9:800', 'contract', ['leather desk', 'agreement 82% ~$800M', 'pen', 'coffee']),
      S('s10', 'deadline night', ['night city window', 'DEADLINE calendar', 'empty briefcase', 'Russell on phone']), S('s10:he', 'deal off', ['torn contract', 'DEAL OFF stamp', 'desk']),
      S('s11', 'car plant dock', ['VOLVO CAR PLANT sign', 'dock doors', 'RETURN truck', 'LIDAR crates', 'worker']), S('s12', 'boardroom', ['long table', 'LUMINAR screen', 'ETHICS INQUIRY folder', 'two directors', 'Russell']),
      S('s12:quit', 'walk out', ['office door', 'CEO nameplate falling', 'Russell with box', 'plant']), S('s13', 'locked gate', ['Luminar building', 'autumn trees', 'locked gate', 'OFFER TO BUY letter', 'NO DEAL'])],
    sfx: [['s10:died', 'crack', 0.3]],
  }),
  makePiece('ar-zero', 'Story Short: the U.S. Bankruptcy Court with a LUMINAR CH. 11 docket and a lawyer wheeling file boxes; a wall of Luminar share certificates stamped CANCELLED one by one (APRIL 2026); Russell holding his own A. RUSSELL certificate stamped CANCELLED under a $0.00 screen; a vault door swinging open on empty shelves; a phone where $2.4B flickers to $0; a dusk rooftop where the wind blows away a paper $1,000,000,000', {
    canvas: 'tall', mood: 'light', Component: ArZero,
    beats: [...beat('s14', ['', 'luminar', 'bankruptcy']), ...beat('s15', ['', '2026', 'every', 'cancelled', 'worth', 'zero']), ...beat('s16', ['']), ...beat('s17', ['', '24', 'never', 'vault', 'they', 'price', 'screen']), ...beat('s18', ['', 'paper', "isn't", 'billion#2'])],
    scenes: [S('s14', 'bankruptcy court', ['court columns', 'U.S. BANKRUPTCY COURT', 'CH. 11 docket', 'lawyer with boxes']), S('s15', 'cancelled wall', ['12 share certificates', 'CANCELLED stamps', 'APRIL 2026']),
      S('s15:worth', 'his certificate', ['$0.00 screen', 'A. RUSSELL certificate', 'CANCELLED', 'Russell']), S('s17', 'empty vault', ['vault door opening', 'empty shelves', 'EMPTY']),
      S('s17:they', 'price screen', ['phone', '$2.4B to $0', 'falling line', 'floating numbers']), S('s18', 'windy rooftop', ['dusk skyline', 'rooftop rail', 'paper $1,000,000,000 blowing away', 'Russell', 'PAPER tag'])],
    sfx: [['s15:cancelled', 'impact', 0.35]],
  }),
]
