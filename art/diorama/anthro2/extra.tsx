// ============================================================
// EXTRA SCENES + NEW HOOK — "The Two Shares That Control Anthropic" (owner 2026-11-24: "make the first scenes
// interesting with max quality", "we would need more scenes", "zoom ins only where they naturally fit").
// Each export is one fully drawn set; still camera unless a beat calls for a move. Motion on cues only.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { act, Cast, camAt, Shot, walking, LightPool, Rays, Grade, Tag, Crowd, type At } from '../story/kit'
import { getPose } from '../../rig/pose'
import { Cert, Ballot, Coin, CalPage, Sky, Skyline, Floor, Plant, BoxC, Laptop, Rack, BoardTable, Bus, INK, GOLD, BEBAS, INTER } from './sets'

type C = (k: string) => number
const SW = 1080, SH = 1920
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = (x = 540, y = 960, z = 1) => ({ x, y, z })
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const FOUNDERS = ['fdC', 'fdB', 'fdF', 'fdA', 'fdD', 'fdE', 'fdG']
const crowdC = ['#C86A4A', '#4A7AB8', '#E8A23A', '#6A9A5A', '#9A5A8A', '#5A6A8A']

// ------------------------------------------------------------ HOOK 1 — pre-dawn queue outside the exchange (s1 → "millions")
export const Queue: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s1')
  return <Shot cam={still()}>
    <Sky id="aq" top="#1A2448" bottom="#F2A27A" />
    <circle cx={880} cy={1010} r={90} fill="#FFD88A" opacity={0.6} />
    <Skyline y={1040} c={['#3A3460', '#2E2A52']} win="#FFD8A0" lit={0.45} seed={21} h={1.6} />
    {/* # the exchange facade with a giant ANTHROPIC · TODAY banner and lit columns */}
    <rect x={120} y={420} width={840} height={130} fill="#E8DCC8" /><path d="M100 420 L540 220 L980 420 Z" fill="#F2E8D6" stroke="#C8B89E" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={160 + k * 140} y={550} width={70} height={560} fill="#F2E8D6" />{[0, 1, 2].map((d) => <rect key={d} x={170 + k * 140 + d * 18} y={570} width={8} height={520} fill="#E2D6C0" />)}</g>)}
    <rect x={160} y={600} width={760} height={510} fill="#2A2440" opacity={0.6} />
    <g transform="translate(540 760)"><rect x={-280} y={-150} width={560} height={300} fill="#D97757" /><text y={-30} textAnchor="middle" fill="#FFFFFF" style={BEBAS(100, 400, 10)}>ANTHROPIC</text>
      <text y={70} textAnchor="middle" fill="#FFF0DC" style={BEBAS(64, 400, 10)}>TRADING TODAY</text></g>
    <LightPool id="aq-f" x={540} y={760} rx={460} ry={360} color="#FFD8A0" o={0.35} />
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={60 - k * 12} y={1110 + k * 34} width={960 + k * 24} height={34} fill={k % 2 ? '#B8AC98' : '#C8BCA8'} />)}
    <rect x={0} y={1280} width={SW} height={SH - 1280} fill="#6A6474" />
    {/* # the long line snaking toward the doors: people in coats with coffee, breath in the cold */}
    <Crowd n={14} x0={20} x1={1060} y={1360} s={0.5} colors={crowdC} o={0.85} />
    {(['pubA', 'pubB', 'nwC', 'emA', 'trB'] as const).map((who, k) => <g key={who}>
      <Cast who={who} pose={act(f, [[at - 20, k % 2 ? 'phone' : 'pockets', 'smiling']])} at={P(130 + k * 205, 1660 - (k % 2) * 30, 0.82)} f={f} flip={k % 2 === 1} seed={k + 2} />
      <g opacity={0.5}>{[0, 1].map((d) => <circle key={d} cx={160 + k * 205 + d * 14} cy={1170 - (k % 2) * 30 - d * 20} r={12 + d * 6} fill="#FFFFFF" opacity={0.5} />)}</g></g>)}
    {[[60, 1460], [1020, 1460]].map(([lx, ly], k) => <g key={k}><rect x={lx - 6} y={ly - 420} width={12} height={420} fill="#3A3E48" /><circle cx={lx} cy={ly - 430} r={20} fill="#FFE6A0" /><LightPool id={`aq-l${k}`} x={lx} y={ly - 300} rx={140} ry={260} color="#FFE6A0" o={0.35} /></g>)}
    <Grade id="aq-g" tint="#F2A27A" tintO={0.12} vig={0.55} />
  </Shot>
}
// ------------------------------------------------------------ HOOK 2 — a packed subway car, every phone tapping BUY ("millions… rushed to buy")
export const Subway: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s1:millions'), buy = c('s1:buy')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#C8D0D8" />
    {/* # the car: curved ceiling with lights, windows with the tunnel, grab poles, seats */}
    <path d="M0 140 Q540 40 1080 140 L1080 220 Q540 120 0 220 Z" fill="#E8ECF0" />
    {[200, 540, 880].map((lx) => <rect key={lx} x={lx - 120} y={150} width={240} height={30} rx={14} fill="#FFFDF0" />)}
    <LightPool id="sw-l" x={540} y={500} rx={600} ry={400} color="#FFFFFF" o={0.4} />
    {[0, 1, 2].map((k) => <g key={k}><rect x={40 + k * 350} y={330} width={300} height={340} rx={30} fill="#1A1E28" /><rect x={60 + k * 350} y={350} width={260} height={300} rx={22} fill="#2A3042" />
      {[0, 1, 2].map((d) => <rect key={d} x={70 + k * 350 + d * 90} y={480 + (d % 2) * 20} width={60} height={8} rx={4} fill="#FFE6A0" opacity={0.6} />)}</g>)}
    <rect x={0} y={700} width={SW} height={30} fill="#D97757" /><text x={540} y={724} textAnchor="middle" fill="#FFFFFF" style={BEBAS(26, 400, 8)}>LINE 4 · WALL ST</text>
    {[160, 920].map((px) => <rect key={px} x={px - 8} y={200} width={16} height={1500} fill="#B8C0C8" />)}
    <rect x={0} y={1180} width={SW} height={120} fill="#5A7AA8" /><rect x={0} y={1300} width={SW} height={SH - 1300} fill="#8A929E" />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 140 - 60} ${SH} L${300 + k * 60} 1300`} stroke="#7A828E" strokeWidth={3} />)}
    {/* # riders, seated and standing, all on phones; BUY bubbles pop over them on "buy" */}
    {(['emB', 'pubB', 'trA', 'nwB', 'pubA', 'fdF'] as const).map((who, k) => { const x = [130, 300, 470, 640, 800, 960][k], seated = k % 2 === 0
      return <g key={who}><Cast who={who} pose={act(f, [[at - 10, seated ? { ...getPose('phone'), rl: getPose('sit').rl, ll: getPose('sit').ll } : 'phone', 'neutral'], [buy + k * 3, seated ? { ...getPose('phone'), rl: getPose('sit').rl, ll: getPose('sit').ll } : 'phone', 'smiling']])} at={P(x, seated ? 1520 : 1700, seated ? 0.8 : 0.85)} f={f} flip={k % 3 === 1} seed={k + 1} />
        <g opacity={on(f, buy + k * 3, 5) * (1 - on(f, buy + k * 3 + 26, 8))} transform={`translate(${x} ${(seated ? 1520 : 1700) - 520 - 30 * span(f, buy + k * 3, buy + k * 3 + 26)})`}><rect x={-56} y={-26} width={112} height={52} rx={26} fill="#2E9A5A" /><text y={16} textAnchor="middle" fill="#FFFFFF" style={BEBAS(40, 400, 4)}>BUY</text></g></g> })}
    <Grade id="sw-g" tint="#FFFFFF" tintO={0.06} vig={0.45} />
  </Shot>
}
// ------------------------------------------------------------ HOOK 3 — the opening bell: founders on the balcony, confetti ("biggest debut in history")
export const Bell: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s2'), biggest = c('s2:biggest')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#1E2A44" />
    {/* # the exchange hall: huge windows, flags, screens, the floor crowd below */}
    {Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={40 + k * 210} y={120} width={160} height={520} rx={80} fill="#3A5A8A" /><rect x={56 + k * 210} y={140} width={128} height={480} rx={64} fill="#8AB8E0" opacity={0.7} /></g>)}
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${70 + k * 115} 660 l50 0 l-25 70 Z`} fill={['#D9473A', '#FFFFFF', '#2E6AB8'][k % 3]} />)}
    <rect x={120} y={760} width={840} height={200} rx={10} fill="#0E1218" /><text x={540} y={860} textAnchor="middle" fill="#D97757" style={BEBAS(90, 400, 10)}>ANT · DEBUT</text>
    <text x={540} y={930} textAnchor="middle" fill="#9AA4B4" style={BEBAS(44, 400, 8)}>NASDAQ · NOV 19</text>
    {/* # the balcony with the bell */}
    <rect x={60} y={1060} width={960} height={40} fill="#C8A04A" /><rect x={60} y={1100} width={960} height={160} fill="#8A2E3E" />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={80 + k * 80} y={1110} width={16} height={140} fill="#A84050" />)}
    <g transform="translate(860 980)"><path d="M-60 0 Q-60 -90 0 -100 Q60 -90 60 0 Z" fill={GOLD[1]} stroke={GOLD[2]} strokeWidth={5} /><rect x={-70} y={0} width={140} height={14} rx={6} fill={GOLD[2]} /><circle cy={20} r={12} fill={GOLD[2]} />
      {on(f, at + 4, 4) > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${70 + k * 24} ${-60 - k * 10} q20 -20 40 0`} stroke="#FFE6A0" strokeWidth={6} fill="none" opacity={1 - span(f, at + 4, at + 30)} />)}</g>
    {FOUNDERS.slice(0, 5).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at - 10, 'clapA', 'smiling', 'clapB', 10 + k], [biggest, k === 3 ? 'celebrate' : 'clapA', 'smiling', k === 3 ? undefined : 'clapB', 10 + k]])} at={P(160 + k * 150, 1080, 0.62)} f={f} shadow={false} seed={k + 1} />)}
    <rect x={0} y={1260} width={SW} height={SH - 1260} fill="#2A3450" />
    <Crowd n={16} x0={20} x1={1060} y={1700} s={0.7} colors={['#3A4A6A', '#4A5A7A', '#5A4A6A', '#3A5A5A']} o={0.95} />
    {Array.from({ length: 50 }, (_, k) => { const t = span(f, at + (k % 10) * 2, at + 70 + (k % 10) * 2)
      if (t <= 0 || t >= 1) return null
      const x = 30 + rnd(k) * 1020, y = lerp(60, 1700, t) + rnd(k + 9) * 100
      return <rect key={k} x={x} y={y} width={22} height={12} rx={3} fill={['#FFD06A', '#D97757', '#5AC8FF', '#6AF2A8', '#FFFFFF'][k % 5]} transform={`rotate(${k * 40 + t * 300} ${x} ${y})`} /> })}
    <Grade id="bl-g" tint="#FFD8A0" tintO={0.1} vig={0.5} />
  </Shot>
}
// ------------------------------------------------------------ the vault, upgraded: a guard, red laser beams, a steel door ajar
export const VaultPlus: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s3'), two = c('s3:two'), never = c('s3:never')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#2A2228" />
    {/* # the round steel vault door, open, at the back; marble floor; brass rails */}
    <g transform="translate(540 640)"><circle r={420} fill="#5A5E66" /><circle r={380} fill="#8A929E" /><circle r={300} fill="#2A2E36" />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-14} y={-400} width={28} height={60} rx={8} fill="#B8C0CA" transform={`rotate(${k * 30})`} />)}</g>
    <LightPool id="vp-in" x={540} y={760} rx={420} ry={460} color="#FFE6A0" o={0.55} />
    <rect x={0} y={1180} width={SW} height={SH - 1180} fill="#E8DCC8" />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 180 - 80} ${SH} L${300 + k * 80} 1180`} stroke="#D0C2AA" strokeWidth={4} />)}
    {/* # the pedestal + glass case in the centre */}
    <rect x={330} y={1000} width={420} height={220} rx={10} fill="#5A2A3A" /><rect x={310} y={980} width={460} height={40} rx={8} fill="#7A3A4A" />
    <rect x={320} y={560} width={440} height={420} rx={10} fill="#DFF2FA" opacity={0.3} stroke="#FFFFFF" strokeWidth={6} />
    <Cert x={445} y={780} s={0.62} r={-6} kind="F" glow={on(f, two, 10)} /><Cert x={640} y={800} s={0.62} r={5} kind="T" glow={on(f, two + 6, 10)} />
    {/* # red laser beams across the room */}
    {[1080, 1140, 1200, 1260].map((ly, k) => <path key={k} d={`M0 ${ly + k * 6} L1080 ${ly - 40 + k * 12}`} stroke="#FF3A3A" strokeWidth={3} opacity={0.75} />)}
    {/* # velvet rope, a guard */}
    {[150, 930].map((px) => <g key={px}><rect x={px - 12} y={1300} width={24} height={240} fill="#C8A04A" /><circle cx={px} cy={1294} r={22} fill="#E8C060" /></g>)}
    <path d="M150 1320 Q540 1420 930 1320" stroke="#B8202E" strokeWidth={22} fill="none" />
    <g transform="translate(540 1420) rotate(-3)"><rect x={-170} y={-40} width={340} height={80} rx={10} fill="#FFFDF6" stroke="#B8202E" strokeWidth={6} /><text y={20} textAnchor="middle" fill="#B8202E" style={BEBAS(58, 400, 5)}>NOT FOR SALE</text></g>
    <Cast who="nwB" pose={act(f, [[at, 'armsCrossed', 'neutral'], [never, 'stop', 'neutral']])} at={P(150, 1700, 1.0)} f={f} />
    <Cast who="pubA" pose={act(f, [[at, 'lookFar', 'thinking'], [never, 'shrug', 'worried']])} at={P(900, 1720, 0.95)} f={f} flip />
    <Grade id="vp-g" tint="#FFE2B0" tintO={0.1} vig={0.6} />
  </Shot>
}
// ------------------------------------------------------------ "One of them": the seven founders' group photo, one lit up
export const GroupPhoto: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s7')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#3A2E28" />
    <rect x={0} y={200} width={SW} height={1140} fill="#5A4436" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125} y={200} width={6} height={1140} fill="#4E3A2E" />)}
    <LightPool id="gp-l" x={540} y={760} rx={520} ry={460} color="#FFE6B0" o={0.45} />
    <rect x={90} y={380} width={900} height={700} rx={10} fill="#C8A04A" /><rect x={120} y={410} width={840} height={640} fill="#FFF4E2" />
    <rect x={120} y={410} width={840} height={360} fill="#BFE4F4" /><Skyline y={770} c={['#E8C8B0', '#D8B49A']} lit={0} seed={3} h={0.8} />
    <rect x={120} y={770} width={840} height={280} fill="#D8C0A0" />
    {FOUNDERS.map((who, k) => <Cast key={who} who={who} pose={act(f, [[at - 10, k === 3 ? 'pointUp' : 'idle', 'smiling']])} at={P(190 + k * 117, 1040, 0.5)} f={f} shadow={false} seed={k + 1} o={k === 3 ? 1 : 1 - 0.55 * on(f, at + 4, 10)} />)}
    <g opacity={on(f, at + 4, 10)}><circle cx={190 + 3 * 117} cy={880} r={150} fill="none" stroke="#F2B83A" strokeWidth={10} /></g>
    <text x={540} y={1130} textAnchor="middle" fill="#FFE6B0" style={BEBAS(46, 400, 8)}>THE SEVEN · 2021</text>
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#4A3426" />
    <Plant x={100} y={1340} s={1.0} /><Plant x={980} y={1340} s={0.9} />
    <Grade id="gp-g" tint="#FFD8A0" tintO={0.1} vig={0.55} />
  </Shot>
}
// ------------------------------------------------------------ a closer, still frame of the lonely SAFETY scaffold ("without enough work on safety")
export const SafetyClose: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s7:without')
  return <Shot cam={still()}>
    <Sky id="sc" top="#4A3A8A" bottom="#FF9A6A" />
    <rect x={-60} y={0} width={420} height={1400} fill="#3A3A52" />{Array.from({ length: 20 }, (_, k) => <rect key={k} x={-40} y={20 + k * 66} width={380} height={40} rx={4} fill="#8AE0FF" opacity={0.8} />)}
    <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#C89A6A" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1440 + k * 76} width={SW} height={4} fill="#B08458" />)}
    <g transform="translate(720 1400)"><rect x={-220} y={-260} width={440} height={260} fill="#E8D8C0" stroke="#8A7A62" strokeWidth={8} />
      <path d="M-220 -260 L220 0 M220 -260 L-220 0 M-220 -130 H220" stroke="#8A7A62" strokeWidth={7} />
      <g transform="translate(0 -360)"><rect x={-170} y={-50} width={340} height={100} rx={12} fill="#6AD89A" /><text y={26} textAnchor="middle" fill="#1A3A2A" style={BEBAS(74, 400, 8)}>SAFETY</text></g>
      {[[-260, 0], [250, 0]].map(([cx, cy], k) => <path key={k} d={`M${cx - 40} ${cy} L${cx} ${cy - 90} L${cx + 40} ${cy} Z`} fill="#F28C2A" />)}</g>
    <Cast who="fdB" pose={act(f, [[at, 'carryHeavy', 'worried']])} at={P(880, 1700, 0.95)} f={f} flip />
    <BoxC x={880} y={1450} s={0.8} />
    <Grade id="sc-g" tint="#FF9A6A" tintO={0.12} vig={0.5} />
  </Shot>
}
// ------------------------------------------------------------ the counting room: bill counters whir, the stack hits $33B+ ("brought in")
export const Counting: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s8:brought'), th = c('s8:thirtythree')
  const h = easeInOut(span(f, at - 6, th + 14)) * 700
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#2E3A2E" />
    <rect x={0} y={160} width={SW} height={1180} fill="#3E4E3E" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={160} width={110} height={1180} rx={6} fill="#465846" />)}
    <LightPool id="cr-l" x={540} y={700} rx={560} ry={520} color="#FFF4C8" o={0.5} />
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#2A3226" />
    {/* # two bill counting machines on a long table, notes fanning out */}
    <path d="M40 1280 L1040 1280 L1070 1340 L10 1340 Z" fill="#6A4A2A" /><rect x={10} y={1340} width={1060} height={60} fill="#4A3218" />
    {[220, 860].map((mx, k) => <g key={mx} transform={`translate(${mx} 1280)`}><rect x={-110} y={-130} width={220} height={130} rx={14} fill="#E8ECF0" /><rect x={-90} y={-110} width={120} height={30} rx={6} fill="#1A2030" />
      <text x={-30} y={-88} textAnchor="middle" fill="#6AF2A8" style={BEBAS(24, 400, 2)}>{Math.round(easeInOut(span(f, at, th + 10)) * 9999)}</text>
      {Array.from({ length: 6 }, (_, n) => <rect key={n} x={-60 + n * 4} y={-170 - n * 8 * on(f, at + k * 4, 8)} width={120} height={30} rx={3} fill="#7AC88A" stroke="#4A9A5A" strokeWidth={2} transform={`rotate(${(n - 3) * 6} 0 -150)`} />)}</g>)}
    {/* # the growing stack in the middle */}
    <g transform="translate(540 1280)">{Array.from({ length: Math.floor(h / 36) }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 6 - 3} ${-36 - k * 36})`}><rect x={-130} y={0} width={260} height={32} rx={4} fill="#7AC88A" stroke="#4A9A5A" strokeWidth={3} /><rect x={-30} y={0} width={60} height={32} fill="#F4EAD8" /></g>)}
      <g opacity={on(f, th - 2, 8)} transform={`translate(0 ${-h - 100})`}><rect x={-150} y={-50} width={300} height={100} rx={14} fill="#2E9A5A" /><text y={28} textAnchor="middle" fill="#FFFFFF" style={BEBAS(84, 400, 3)}>$33B+</text></g></g>
    <Cast who="fdD" pose={act(f, [[at, 'shock', 'shocked'], [th, 'celebrate', 'smiling']])} at={P(110, 1720, 0.9)} f={f} />
    <Cast who="fdE" pose={act(f, [[at, 'lookFar', 'smiling'], [th + 6, 'thumbsUp', 'smiling']])} at={P(970, 1720, 0.9)} f={f} flip />
    <Grade id="cr-g" tint="#FFF4C8" tintO={0.08} vig={0.5} />
  </Shot>
}
// ------------------------------------------------------------ the cost meeting: founders around a laptop whose cost chart shoots up ("needed more money than ever")
export const Costs: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s9:needed')
  const t = easeInOut(span(f, at - 4, at + 26))
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#E8E2D8" />
    <rect x={80} y={200} width={920} height={600} rx={10} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={6} />
    <path d="M140 740 H960 M140 740 V260" stroke="#8A929E" strokeWidth={5} />
    <path d={`M160 700 L320 660 L480 600 L640 ${lerp(560, 420, t)} L800 ${lerp(500, 300, t)} L940 ${lerp(460, 220, t)}`} stroke="#D9473A" strokeWidth={12} fill="none" strokeLinejoin="round" />
    <text x={180} y={300} fill={INK} style={BEBAS(54, 400, 6)}>COMPUTE COSTS</text>
    <g opacity={on(f, at + 10, 8)} transform="translate(860 320) rotate(-6)"><rect x={-120} y={-40} width={240} height={80} rx={12} fill="#D9473A" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BEBAS(52, 400, 4)}>$$$ NEEDED</text></g>
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#B8A88E" />
    {(['fdA', 'fdB', 'fdC', 'fdG'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at - 10, k % 2 ? 'think' : 'lookFar', 'worried'], [at + 10 + k * 3, k === 1 ? 'facepalm' : 'scratchHead', 'worried']])} at={P(170 + k * 245, 1480, 0.85)} f={f} flip={k > 1} seed={k + 1} />)}
    <path d="M60 1360 L1020 1360 L1060 1440 L20 1440 Z" fill="#8A5A34" /><rect x={20} y={1440} width={1040} height={480} fill="#6A4224" />
    <Laptop x={540} y={1380} s={0.9} />{[[220, 1380], [860, 1380]].map(([mx, my], k) => <g key={k} transform={`translate(${mx} ${my})`}><rect x={-40} y={-90} width={80} height={90} rx={8} fill="#FFFFFF" /></g>)}
    <Grade id="co-g" tint="#FFF4D8" tintO={0.06} vig={0.42} />
  </Shot>
}
// ------------------------------------------------------------ hands on the wheel: suited hands grab the steering wheel and turn it toward $$$
export const Wheel: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s13:steer'), money = c('s13:money')
  const turn = easeInOut(span(f, at - 2, money + 6)) * 70
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#2A2E36" />
    {/* # the windscreen: the road splitting to MISSION (left) and $$$ (right) */}
    <rect x={40} y={180} width={1000} height={620} rx={40} fill="#8CCEF2" />
    <path d="M40 620 Q300 560 540 600 Q780 560 1040 620 L1040 800 L40 800 Z" fill="#8AC07A" />
    <path d="M420 800 L520 620 L560 620 L660 800 Z" fill="#6A6A74" /><path d="M520 620 L380 560 L420 556 L540 620 Z M560 620 L700 556 L740 560 L560 630 Z" fill="#7A7A84" />
    <g transform="translate(250 520)"><rect x={-90} y={-36} width={180} height={64} rx={8} fill="#2E9A5A" /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BEBAS(40, 400, 4)}>MISSION</text></g>
    <g transform="translate(830 520)"><rect x={-70} y={-36} width={140} height={64} rx={8} fill="#D9A02A" /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BEBAS(40, 400, 4)}>$$$</text></g>
    <rect x={0} y={800} width={SW} height={SH - 800} fill="#3A3E48" /><rect x={0} y={800} width={SW} height={30} fill="#D97757" />
    {/* # the dashboard and the big wheel, turning on "steer" */}
    <path d="M0 1000 Q540 900 1080 1000 L1080 1200 L0 1200 Z" fill="#2A2E36" />
    <g transform={`translate(540 1300) rotate(${turn})`}><circle r={300} fill="none" stroke="#1A1A20" strokeWidth={50} /><circle r={300} fill="none" stroke="#3A3A44" strokeWidth={10} />
      <path d="M-300 0 H300 M0 0 V300" stroke="#1A1A20" strokeWidth={40} /><circle r={70} fill="#D97757" /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BEBAS(36, 400, 2)}>ANT</text>
      {/* # three suited hands with gold cuffs gripping the rim */}
      {[[-250, -170], [-30, -300], [230, -190]].map(([hx, hy], k) => <g key={k} transform={`translate(${hx} ${hy}) rotate(${[-40, 0, 40][k]})`}>
        <rect x={-34} y={-10} width={68} height={170} rx={20} fill={['#3E3E4A', '#6A4E34', '#2A3652'][k]} /><rect x={-36} y={-10} width={72} height={20} fill="#C8A04A" />
        <ellipse cx={0} cy={-30} rx={44} ry={36} fill={['#F0C6A2', '#C48C66', '#F2CCAA'][k]} /></g>)}
    </g>
    <Grade id="wh-g" tint="#FFE2B0" tintO={0.06} vig={0.55} />
  </Shot>
}
// ------------------------------------------------------------ "before they sold a single share": the unsigned IPO filing on a night desk, pen hovering
export const Filing: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s14')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#2A2238" />
    <rect x={100} y={180} width={880} height={560} rx={8} fill="#1E1A30" /><Skyline y={740} c={['#3A3054', '#30284A']} win="#FFD8A0" lit={0.55} seed={23} h={1.1} />
    <rect x={100} y={180} width={880} height={560} rx={8} fill="none" stroke="#4A3E6A" strokeWidth={14} />
    <rect x={0} y={900} width={SW} height={SH - 900} fill="#5A3E2E" /><rect x={0} y={900} width={SW} height={20} fill="#6A4A36" />
    <g transform="translate(200 980)"><rect x={-10} y={-300} width={20} height={300} fill="#3A3A42" /><path d="M-90 -360 L90 -360 L50 -280 L-50 -280 Z" fill="#2E9A5A" /><LightPool id="fl-lamp" x={300} y={260} rx={560} ry={380} color="#FFE6A0" o={0.6} /></g>
    <g transform="translate(560 1300) rotate(-3)"><rect x={-300} y={-400} width={600} height={800} rx={8} fill="#000" opacity={0.2} transform="translate(10 12)" /><rect x={-300} y={-400} width={600} height={800} rx={8} fill="#FFFDF8" />
      <text x={-250} y={-320} fill={INK} style={BEBAS(56, 400, 4)}>FORM S-1</text><text x={-250} y={-266} fill="#6A7280" style={INTER(24, 700)}>Registration statement · Anthropic, PBC</text>
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={-250} y={-220 + k * 44} width={420 + ((k * 53) % 80)} height={12} rx={6} fill="#C8CED8" />)}
      <path d="M-250 300 H100" stroke={INK} strokeWidth={3} /><text x={-250} y={340} fill="#8A929E" style={INTER(22, 700)}>SIGNATURE</text></g>
    <g transform={`translate(${lerp(760, 700, span(f, at, at + 40))} 1560) rotate(-30)`}><rect x={-12} y={-180} width={24} height={220} rx={10} fill="#1A1A20" /><path d="M-12 40 L0 80 L12 40 Z" fill="#C8A04A" /></g>
    <g transform="translate(900 1060)"><rect x={-50} y={-110} width={100} height={110} rx={10} fill="#FFFFFF" /><path d="M50 -80 q34 0 34 30 q0 30 -34 30" stroke="#FFFFFF" strokeWidth={12} fill="none" /></g>
    <Grade id="fl-g" tint="#FFC88A" tintO={0.1} vig={0.6} />
  </Shot>
}
// ------------------------------------------------------------ "people with no money in the company": a close-up of empty pockets turned out
export const Pockets: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s16:people')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#5A3A2A" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140 - 10} y={0} width={120} height={SH} rx={60} fill="#6A4632" />)}
    <LightPool id="pk-l" x={540} y={900} rx={560} ry={620} color="#FFE6B0" o={0.45} />
    {(['trustee', 'tr2', 'tr3'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at - 6, 'idle', 'neutral'], [at + k * 4, 'emptyPockets', 'smiling']])} at={P(200 + k * 340, 1700 + (k === 1 ? 30 : 0), 1.15)} f={f} flip={k === 2} seed={k + 3} />)}
    {/* # a moth flutters out of one pocket — empty */}
    <g opacity={on(f, at + 8, 6) * (1 - on(f, at + 50, 8))} transform={`translate(${lerp(540, 640, span(f, at + 8, at + 50))} ${lerp(1240, 980, span(f, at + 8, at + 50))})`}><path d="M0 0 q-30 -30 -50 0 q20 20 50 0 q30 -30 50 0 q-20 20 -50 0" fill="#D8C8A8" /></g>
    <g transform="translate(540 520)"><rect x={-230} y={-50} width={460} height={100} rx={14} fill="#FFFDF6" stroke="#8A5A34" strokeWidth={5} /><text y={20} textAnchor="middle" fill="#5A3A2A" style={BEBAS(54, 400, 6)}>NO STAKE · NO SHARES</text></g>
    <Grade id="pk-g" tint="#FFD8A0" tintO={0.1} vig={0.55} />
  </Shot>
}
// ------------------------------------------------------------ the first trade: the trading floor erupts as the price board hits $111.50 ("then over a hundred")
export const FirstTrade: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s18:hundred')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#1E2436" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + k * 130} y={100} width={80} height={20} rx={6} fill="#FFF4D8" opacity={0.7} />)}
    <rect x={80} y={200} width={920} height={560} rx={16} fill="#0E1218" stroke="#3A4250" strokeWidth={12} />
    <text x={540} y={320} textAnchor="middle" fill="#9AA4B4" style={BEBAS(54, 400, 10)}>ANT · FIRST TRADE</text>
    <text x={540} y={580} textAnchor="middle" fill="#6AF2A8" style={BEBAS(240)}>$111.50</text>
    <g opacity={on(f, at, 6)}><text x={540} y={700} textAnchor="middle" fill="#6AF2A8" style={BEBAS(60, 400, 6)}>▲ 34% ABOVE $83</text></g>
    <LightPool id="ft-l" x={540} y={480} rx={560} ry={360} color="#6AF2A8" o={0.25 * on(f, at, 8)} />
    <rect x={0} y={860} width={SW} height={SH - 860} fill="#2A3244" />
    {[0, 1].map((r) => Array.from({ length: 3 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${200 + k * 340} ${1060 + r * 360}) scale(${0.7 + r * 0.3})`}>
      {[-110, 0, 110].map((mx, d) => <g key={d}><rect x={mx - 50} y={-170} width={100} height={70} rx={6} fill="#14181E" stroke="#3A4250" strokeWidth={4} /><path d={`M${mx - 40} -110 L${mx - 10} -126 L${mx + 10} -134 L${mx + 40} -160`} stroke="#6AF2A8" strokeWidth={5} fill="none" /></g>)}
      <rect x={-190} y={-80} width={380} height={20} rx={6} fill="#4A5260" /><rect x={-180} y={-60} width={360} height={60} fill="#3A4250" /></g>))}
    {(['trA', 'trB', 'emB'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at - 10, 'type', 'neutral'], [at + k * 3, k === 1 ? 'fistPump' : 'celebrate', 'smiling']])} at={P(200 + k * 340, 1420, 0.75)} f={f} flip={k === 2} seed={k + 1} />)}
    {Array.from({ length: 30 }, (_, k) => { const t = span(f, at + (k % 6) * 2, at + 60 + (k % 6) * 2)
      if (t <= 0 || t >= 1) return null
      const x = 40 + rnd(k + 5) * 1000, y = lerp(860, 1700, t)
      return <rect key={k} x={x} y={y} width={30} height={20} fill="#FFFFFF" opacity={0.9} transform={`rotate(${k * 33 + t * 200} ${x} ${y})`} /> })}
    <Grade id="ft-g" tint="#6AF2A8" tintO={0.05} vig={0.55} />
  </Shot>
}
// ------------------------------------------------------------ "That trick isn't new": an old share certificate in a museum frame, CLASS B · 10 VOTES
export const OldTrick: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s20')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#3A3A44" />
    <rect x={0} y={160} width={SW} height={1180} fill="#5A5A68" />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125} y={160} width={6} height={1180} fill="#52525E" />)}
    <path d="M440 0 L640 0 L800 1340 L280 1340 Z" fill="#FFF4D8" opacity={0.1} />
    <g transform="translate(540 760)"><rect x={-330} y={-250} width={660} height={500} rx={10} fill="#8A6A3A" /><rect x={-300} y={-220} width={600} height={440} fill="#F2E6C8" />
      <rect x={-270} y={-190} width={540} height={380} fill="none" stroke="#B89A6A" strokeWidth={8} /><rect x={-250} y={-170} width={500} height={340} fill="none" stroke="#C8AE7A" strokeWidth={3} strokeDasharray="8 6" />
      <text y={-90} textAnchor="middle" fill="#6A4A1A" style={BEBAS(54, 400, 8)}>SPECIAL SHARE</text><text y={30} textAnchor="middle" fill="#8A3A2A" style={BEBAS(130)}>B</text>
      <text y={110} textAnchor="middle" fill="#6A4A1A" style={BEBAS(48, 400, 6)}>10 VOTES EACH</text>
      <circle cx={200} cy={90} r={50} fill="#C8352B" opacity={0.85} /></g>
    {[220, 860].map((px) => <g key={px}><rect x={px - 10} y={1100} width={20} height={240} fill="#C8A04A" /><circle cx={px} cy={1094} r={20} fill="#E8C060" /></g>)}
    <path d="M220 1120 Q540 1200 860 1120" stroke="#2E6AB8" strokeWidth={18} fill="none" />
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#2A2A32" />
    <Cast who="pubB" pose={act(f, [[at - 6, 'lookFar', 'thinking'], [at + 20, 'nodA', 'smiling']])} at={P(860, 1720, 0.95)} f={f} flip />
    <Grade id="ot-g" tint="#FFE6C0" tintO={0.08} vig={0.6} />
  </Shot>
}
// ------------------------------------------------------------ "What's new is the reason": the founders under the mission wall in their office
export const Mission: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s21')
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#F2E6D4" />
    <rect x={0} y={180} width={SW} height={1160} fill="#EADCC6" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={180} width={4} height={1160} fill="#E0D0B8" />)}
    <g transform="translate(540 600)"><rect x={-380} y={-230} width={760} height={460} rx={14} fill="#D97757" /><rect x={-350} y={-200} width={700} height={400} rx={10} fill="#FFF6EC" />
      <text y={-100} textAnchor="middle" fill="#D97757" style={BEBAS(70, 400, 12)}>OUR MISSION</text>
      {[0, 1, 2].map((k) => <rect key={k} x={-280} y={-30 + k * 56} width={560 - k * 80} height={22} rx={11} fill="#C8B8A8" />)}
      <g opacity={on(f, at + 20, 8)}><rect x={-160} y={140} width={320} height={50} rx={10} fill="#2E9A5A" /><text y={176} textAnchor="middle" fill="#FFFFFF" style={BEBAS(40, 400, 6)}>SAFETY FIRST</text></g></g>
    <Plant x={110} y={1340} s={1.1} /><Plant x={970} y={1340} s={1.0} />
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#B88A5A" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={0} y={1360 + k * 76} width={SW} height={4} fill="#A07448" />)}
    {(['fdA', 'fdB', 'fdC', 'fdD'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at - 6, 'lookFar', 'thinking'], [at + 16 + k * 4, k === 0 ? 'point' : 'nodA', 'smiling']])} at={P(200 + k * 230, 1700, 0.9)} f={f} flip={k > 1} seed={k + 1} />)}
    <Rays id="ms-r" x={0} y={180} angle={-18} len={1600} color="#FFF4D8" o={0.12} />
    <Grade id="ms-g" tint="#FFE2B0" tintO={0.08} vig={0.42} />
  </Shot>
}
// ------------------------------------------------------------ the final close-up: her hand holds the share; the coin stays, the VOTE card slips away ("not always a piece of the say")
export const HandClose: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s22:not'), say = c('s22:say')
  const away = easeInOut(span(f, at, say + 20))
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#F2C8A0" />
    <defs><clipPath id="hc-win"><rect x={580} y={180} width={440} height={560} /></clipPath></defs>
    <rect x={560} y={160} width={480} height={600} rx={8} fill="#FFFFFF" /><rect x={580} y={180} width={440} height={560} fill="#9AD6F2" />
    <g clipPath="url(#hc-win)"><Skyline y={740} c={['#E8C8B0', '#D8B49A']} lit={0} seed={3} h={0.7} /></g>
    {[0, 1].map((k) => <g key={k}><rect x={60 + k * 230} y={260 + k * 120} width={180} height={140} rx={6} fill="#C8A04A" /><rect x={72 + k * 230} y={272 + k * 120} width={156} height={116} fill={k ? '#F2B88A' : '#7AB8D8'} /></g>)}
    <Rays id="hc-r" x={580} y={180} angle={-22} len={1400} color="#FFF4D8" o={0.16} />
    <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#5A8AA8" />
    {/* # the sofa back and a cushion, out of focus, so the hand sits in her living room */}
    <rect x={0} y={1150} width={SW} height={300} rx={60} fill="#6A9AB8" /><rect x={60} y={1180} width={260} height={180} rx={40} fill="#F2B88A" opacity={0.9} />
    {/* # the share held up, the coin resting on it (the money) — drawn first so her fingers grip its lower edge */}
    <Cert x={490} y={1270} s={1.0} kind="A" r={-12} />
    <Coin x={705} y={1105} s={1.1} />
    {/* # her hand (natural skin, blue sleeve) holding the share up from below */}
    <g transform="translate(470 1500) rotate(-12)">
      <path d="M-90 420 L-70 60 L90 60 L110 420 Z" fill="#4AA2D8" /><path d="M30 60 L50 420 L110 420 L90 60 Z" fill="#2E7EB4" />
      <rect x={-84} y={40} width={176} height={40} rx={14} fill="#FFFFFF" />
      <path d="M-70 60 Q-90 -40 -40 -70 L60 -70 Q100 -40 90 60 Z" fill="#F2CBA8" />
      {[-48, -14, 20, 54].map((dx, k) => <g key={k}><rect x={dx - 16} y={-150 + Math.abs(k - 1.5) * 10} width={32} height={100} rx={16} fill={k % 2 ? '#EBC09C' : '#F2CBA8'} /><path d={`M${dx - 10} ${-138 + Math.abs(k - 1.5) * 10} h20`} stroke="#D8A682" strokeWidth={3} /></g>)}
      <rect x={-110} y={-60} width={34} height={110} rx={17} fill="#F2CBA8" transform="rotate(-40 -93 -5)" />
      <path d="M-40 -20 Q10 -6 60 -20" stroke="#D8A682" strokeWidth={4} fill="none" />
    </g>
    {/* # the VOTE card drifts up and away, out of reach */}
    <Ballot x={lerp(700, 940, away)} y={lerp(900, 380, away)} s={lerp(0.9, 0.6, away)} r={lerp(-6, 20, away)} o={1 - 0.4 * away} />
    <Grade id="hc-g" tint="#FFC88A" tintO={0.1} vig={0.45} />
  </Shot>
}
export { walking, Rack, BoardTable, Bus, Floor, CalPage }
