// ============================================================
// EXTRA SCENES — owner 2026-11-24 "i think we would need more scenes": the long holds are split so a new, fully
// drawn setting arrives every 2–3 s. Each export is one shot (a whole set), given the frame and the cue lookup.
// Same rules: dense layered sets, real props, background people, motivated light, motion only on cues.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { act, Cast, camAt, Shot, walking, LightPool, Rays, Grade, Tag, type At } from '../story/kit'
import { getPose } from '../../rig/pose'
import { G, INK, BB, IN, Sky, City, Tree, Lamp, HQ, Van, TradeDesk, WallChart, Crates, Chip, Boardroom, BoardTable, BigChair, Cal, Phone, Paper, StampMark, ValueTower, People, rnd } from './sets'

type C = (k: string) => number
const SW = 1080, SH = 1920
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const sit = (id: string, extra: object = {}) => ({ ...getPose(id), rl: getPose('sit').rl, ll: getPose('sit').ll, ...extra })

// # a newsroom at night: rows of desks with screens, a giant wire screen flashing the 8-K alert
export const Wire: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s1:jensen'), res = c('s1:resigned')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#141C2C" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={40 + k * 120} y={110} width={70} height={18} rx={6} fill="#FFF4D8" opacity={0.6} />)}
    <rect x={60} y={220} width={960} height={620} rx={16} fill="#0A0E16" stroke="#2A3448" strokeWidth={10} />
    <rect x={60} y={220} width={960} height={80} rx={16} fill="#D9473A" /><text x={540} y={278} textAnchor="middle" fill="#FFFFFF" style={BB(56, 10)}>NEWS WIRE · ALERT</text>
    <text x={110} y={400} fill="#9AA4B4" style={IN(30, 700)}>SEC FILING · FORM 8-K · NVIDIA CORP</text>
    <text x={110} y={520} fill="#FFFFFF" style={BB(96, 3)}>JENSEN HUANG</text>
    <text x={110} y={630} fill={on(f, res - 2, 6) > 0.5 ? G[0] : '#3A4458'} style={BB(110, 3)}>RESIGNS AS CEO</text>
    <text x={110} y={730} fill="#9AA4B4" style={IN(34, 800)}>effective immediately</text>
    <LightPool id="wr-l" x={540} y={560} rx={560} ry={360} color={G[0]} o={0.18 * on(f, res, 8)} />
    <rect x={0} y={900} width={SW} height={SH - 900} fill="#1E2636" />
    {[0, 1].map((r) => Array.from({ length: 4 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${140 + k * 270} ${1080 + r * 300}) scale(${0.7 + r * 0.25})`}>
      <rect x={-110} y={-150} width={220} height={130} rx={8} fill="#10141C" stroke="#3A4458" strokeWidth={5} /><rect x={-96} y={-136} width={192} height={102} fill={(r + k) % 2 ? '#2A3A50' : '#3A2A30'} />
      <rect x={-90} y={-124} width={120} height={14} rx={5} fill="#D9473A" opacity={on(f, res + k * 3 + r * 6, 6)} />
      <rect x={-12} y={-20} width={24} height={40} fill="#3A4458" /><rect x={-150} y={20} width={300} height={24} rx={6} fill="#4A5468" /></g>))}
    <Cast who="trB" pose={act(f, [[at, 'type', 'neutral'], [res, 'shock', 'shocked']])} at={P(300, 1720, 0.95)} f={f} />
    <Cast who="emA" pose={act(f, [[at, 'phone', 'neutral'], [res + 6, 'pointUp', 'shocked']])} at={P(790, 1720, 0.95)} f={f} flip />
    <Grade id="wr-g" tint="#3A5AAA" tintO={0.1} vig={0.55} />
  </Shot>
}
// # the CEO office door at night: the lights go off inside as the door swings shut
export const DoorShut: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s1:effective'), imm = c('s1:immediately')
  const shut = easeInOut(span(f, at, imm + 16))
  const cam = camAt(f, [[at, 540, 980, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#1A1C24" />
    <rect x={0} y={180} width={SW} height={1160} fill="#3A3A44" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={180} width={4} height={1160} fill="#34343E" />)}
    <rect x={0} y={1000} width={SW} height={340} fill="#30303A" />
    {[110, 970].map((sx) => <g key={sx}><rect x={sx - 10} y={720} width={20} height={60} fill="#8A7A5A" /><path d={`M${sx - 30} 720 L${sx + 30} 720 L${sx + 20} 680 L${sx - 20} 680 Z`} fill="#FFE6A0" opacity={0.7} /><LightPool id={`ds-${sx}`} x={sx} y={720} rx={140} ry={180} color="#FFE6A0" o={0.3} /></g>)}
    {/* # the open doorway: inside, the office lamp glows, then dims */}
    <rect x={300} y={380} width={480} height={960} fill="#2A2018" />
    <g opacity={1 - shut * 0.85}><rect x={320} y={400} width={440} height={920} fill="#5A4A3A" /><LightPool id="ds-in" x={540} y={900} rx={300} ry={460} color="#FFD8A0" o={0.6} />
      <rect x={380} y={1060} width={320} height={40} fill="#6A4224" /><rect x={600} y={960} width={20} height={100} fill="#3A3A42" /><path d="M560 960 L660 960 L640 900 L580 900 Z" fill="#F4E0B0" />
      <rect x={420} y={760} width={240} height={180} fill="#1E2A4A" /><circle cx={600} cy={810} r={20} fill="#FFF2D0" /></g>
    {/* # the door panel swinging closed (perspective squeeze) */}
    <g transform={`translate(300 380) scale(${lerp(0.12, 1, shut)} 1)`}><rect x={0} y={0} width={480} height={960} fill="#5A3820" /><rect x={30} y={30} width={420} height={420} rx={8} fill="#6A4428" /><rect x={30} y={500} width={420} height={420} rx={8} fill="#6A4428" />
      <circle cx={430} cy={500} r={16} fill="#E8C060" /><rect x={130} y={240} width={220} height={70} rx={6} fill="#2A2A30" /><text x={240} y={288} textAnchor="middle" fill="#E8C870" style={BB(40, 6)}>CEO</text></g>
    {[[150, 500], [930, 500]].map(([px, py], k) => <g key={k}><rect x={px - 90} y={py - 110} width={180} height={220} rx={6} fill="#C8A04A" /><rect x={px - 76} y={py - 96} width={152} height={192} fill={k ? '#3A5A4A' : '#4A3A5A'} />
      <path d={`M${px - 76} ${py + 60} Q${px} ${py - 20} ${px + 76} ${py + 40} L${px + 76} ${py + 96} L${px - 76} ${py + 96} Z`} fill={k ? '#5A8A6A' : '#7A6A9A'} /><circle cx={px + 30} cy={py - 40} r={20} fill="#FFE07A" opacity={0.8} /></g>)}
    {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100 + 12} y={1030} width={76} height={280} rx={6} fill="#383842" />)}
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#5A2A2A" />
    <path d="M300 1920 L420 1356 L660 1356 L780 1920 Z" fill="#7A3A3A" /><path d="M330 1920 L436 1370 L644 1370 L750 1920" stroke="#C8A04A" strokeWidth={6} fill="none" opacity={0.7} />
    <g transform="translate(120 1340)"><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#8A3A2A" />{[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill="#2E6A4A" transform={`rotate(${rr} 0 -96)`} />)}</g>
    <g transform="translate(940 1340)"><rect x={-110} y={-110} width={220} height={30} rx={8} fill="#4A2E1E" /><rect x={-100} y={-80} width={16} height={80} fill="#3A2214" /><rect x={84} y={-80} width={16} height={80} fill="#3A2214" /></g>
    <Grade id="ds-g" tint="#3A3A5A" tintO={0.12} vig={0.6} />
  </Shot>
}
// # 1993: a small rented office — boxes, a CRT, a whiteboard of chip sketches, three young founders around a desk
export const Office1993: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s2'), y93 = c('s2:1993')
  const cam = camAt(f, [[at, 540, 1000, 1]], 40)
  return <Shot cam={cam}>
    <rect width={SW} height={1340} fill="#D8C8A8" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 90} y={0} width={45} height={1340} fill="#DCCCAE" />)}
    <rect x={620} y={220} width={380} height={420} rx={6} fill="#FFFFFF" /><rect x={636} y={236} width={348} height={388} fill="#9ACDE8" />
    <City y={624} c={['#C8B8A0', '#B8A890']} win="#FFFFFF" lit={0} seed={7} h={0.6} /><path d="M810 236 V624" stroke="#FFFFFF" strokeWidth={8} />
    <Rays id="o93-r" x={636} y={236} angle={-26} len={1300} color="#FFF4D8" o={0.16} />
    <rect x={80} y={240} width={460} height={320} rx={8} fill="#FFFFFF" stroke="#9A9A9A" strokeWidth={6} />
    <path d="M120 300 h120 v80 h-120 Z M280 320 h80 M280 350 h120 M280 380 h60 M120 430 L200 500 L300 440 L400 480 L480 400" stroke="#2A4A8A" strokeWidth={5} fill="none" />
    <rect x={120} y={300} width={60} height={60} fill="none" stroke="#D9473A" strokeWidth={5} />
    <g transform="translate(300 220)"><rect x={-90} y={-40} width={180} height={50} rx={6} fill="#F2B83A" /><text y={-4} textAnchor="middle" fill="#2A1A10" style={BB(40, 6)}>1993</text></g>
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#8A7A62" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={1360 + k * 70} width={SW} height={4} fill="#7A6A52" />)}
    {/* # boxes stacked by the wall, a beige CRT computer on the desk */}
    {[[920, 1340, 1.0], [920, 1240, 0.9], [1010, 1340, 0.8]].map(([bx, by, bs], k) => <g key={k} transform={`translate(${bx} ${by}) scale(${bs})`}><path d="M-70 0 L70 0 L70 -100 L-70 -100 Z" fill="#C8A06A" stroke="#9A7A4A" strokeWidth={4} /><path d="M-70 -50 H70" stroke="#B08A58" strokeWidth={6} /></g>)}
    <Cast who="emA" pose={act(f, [[at, sit('typeSit'), 'thinking']])} at={{ x: 300, y: 1440, scale: 0.85 }} f={f} />
    <Cast who="jensen" pose={act(f, [[at, 'explain', 'smiling', 'point', 20]])} at={P(560, 1600, 0.9)} f={f} />
    <Cast who="trB" pose={act(f, [[at, 'think', 'thinking'], [y93, 'nodA', 'smiling']])} at={P(760, 1610, 0.88)} f={f} flip />
    <path d="M120 1300 L520 1300 L540 1340 L100 1340 Z" fill="#9A6A3A" /><rect x={110} y={1340} width={420} height={200} fill="#7A5230" />
    <g transform="translate(250 1300)"><rect x={-80} y={-150} width={160} height={130} rx={10} fill="#E8E0CC" stroke="#B8AE98" strokeWidth={4} /><rect x={-64} y={-136} width={128} height={96} rx={6} fill="#2A4A3A" /><rect x={-56} y={-124} width={70} height={10} fill={G[0]} opacity={0.8} /><rect x={-90} y={-20} width={180} height={20} rx={4} fill="#D8D0BC" /></g>
    <Grade id="o93-g" tint="#FFD8A0" tintO={0.12} vig={0.45} />
  </Shot>
}
// # a calendar bridge: eleven day-tiles 12 → 23 laid across a river at dusk, lighting up one after another
export const DayBridge: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s4:between'), between = c('s4:found')
  const cam = camAt(f, [[at, 540, 1000, 1]], 40)
  return <Shot cam={cam}>
    <Sky id="db" top="#3A3A7A" bottom="#FFA47A" />
    <City y={1020} c={['#5A4A7A', '#4A3E6A']} win="#FFD8A0" lit={0.4} seed={10} h={1.1} />
    <rect x={0} y={1020} width={SW} height={SH - 1020} fill="#3A5A7A" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 ${1080 + k * 90} Q270 ${1060 + k * 90} 540 ${1080 + k * 90} T1080 ${1080 + k * 90}`} stroke="#5A7A9A" strokeWidth={4} fill="none" opacity={0.6} />)}
    <rect x={460} y={1080} width={160} height={600} fill="#FFD8A0" opacity={0.15} />
    {/* # the bridge deck made of day tiles */}
    <path d="M-40 1340 Q540 1140 1120 1340" stroke="#6A4A3A" strokeWidth={30} fill="none" />
    {Array.from({ length: 12 }, (_, k) => { const t = k / 11, x = lerp(30, 1050, t), y = 1340 - Math.sin(t * Math.PI) * 200 - 40, l = on(f, at + k * 3, 6)
      return <g key={k} transform={`translate(${x} ${y})`}><rect x={-42} y={-60} width={84} height={100} rx={8} fill={l > 0.5 ? '#FFFDF6' : '#C8C0B0'} stroke="#6A4A3A" strokeWidth={4} />
        <rect x={-42} y={-60} width={84} height={26} rx={8} fill={k === 0 ? '#D9473A' : k === 11 ? G[1] : '#8A8A92'} /><text y={30} textAnchor="middle" fill={INK} style={BB(46)}>{12 + k}</text></g> })}
    {[[30, 1320], [1050, 1320]].map(([px, py], k) => <rect key={k} x={px - 20} y={py} width={40} height={360} fill="#5A3E2E" />)}
    <Tag f={f} at={at + 6} x={160} y={1500} text="RESIGNED" /><Tag f={f} at={at + 36} x={900} y={1500} text="BACK" />
    <Grade id="db-g" tint="#FFA47A" tintO={0.12} vig={0.5} />
  </Shot>
}
// # a dark rainy street at night: a newspaper on a wet bench, a shadowy figure under a streetlight, SPY? headline
export const SpyStreet: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s6:suspected'), china = c('s6:china')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <Sky id="ss" top="#0A1020" bottom="#1E2A44" />
    <City y={1000} c={['#1E2A40', '#18223A']} win="#FFD98A" lit={0.35} seed={14} h={1.4} />
    {Array.from({ length: 60 }, (_, k) => <path key={k} d={`M${rnd(k) * SW} ${rnd(k + 70) * 1300} l-8 40`} stroke="#9AB0D0" strokeWidth={2} opacity={0.35} />)}
    <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#1A2030" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1060 + k * 120} H1080`} stroke="#2A3248" strokeWidth={3} />)}
    <g transform="translate(780 1300)"><rect x={-8} y={-620} width={16} height={620} fill="#2A2E38" /><path d="M-8 -620 Q-8 -660 40 -660 L70 -660" stroke="#2A2E38" strokeWidth={10} fill="none" />
      <path d="M50 -670 L100 -670 L90 -646 L60 -646 Z" fill="#1A1E28" /><path d="M75 -646 L-120 0 L260 0 Z" fill="#FFE6A0" opacity={0.12} /><LightPool id="ss-l" x={75} y={-60} rx={260} ry={80} color="#FFE6A0" o={0.5} /></g>
    {/* # the shadowy figure in a long coat */}
    <g transform="translate(820 1300)" opacity={0.95}><ellipse cx={0} cy={0} rx={70} ry={14} fill="#000" opacity={0.5} /><path d="M-60 0 L-46 -300 Q0 -330 46 -300 L60 0 Z" fill="#0A0C12" /><circle cx={0} cy={-340} r={40} fill="#0A0C12" /><path d="M-70 -350 L70 -350 L40 -380 L-40 -380 Z" fill="#0A0C12" /></g>
    {/* # bench with the newspaper */}
    <g transform="translate(330 1500)"><rect x={-260} y={-90} width={520} height={30} rx={6} fill="#5A3E2E" /><rect x={-260} y={-160} width={520} height={30} rx={6} fill="#5A3E2E" /><rect x={-240} y={-60} width={20} height={80} fill="#2A2A30" /><rect x={220} y={-60} width={20} height={80} fill="#2A2A30" />
      <g transform="translate(0 -140) rotate(-6)"><rect x={-200} y={-150} width={400} height={170} fill="#E8E4DA" /><rect x={-180} y={-136} width={360} height={60} fill="#2A2E36" /><text y={-90} textAnchor="middle" fill="#FFFFFF" style={BB(52, 4)}>SPY SCANDAL?</text>
        {[0, 1, 2].map((k) => <rect key={k} x={-180} y={-60 + k * 22} width={300 - k * 40} height={10} rx={5} fill="#9AA0A8" />)}</g></g>
    <Grade id="ss-g" tint="#3A5AAA" tintO={0.12} vig={0.65} />
  </Shot>
}
// # Wall Street at morning: investors rushing out with briefcases and phones past the columns
export const RunStreet: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s8'), ran = c('s8:ran')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <Sky id="rs" top="#9ACDE8" bottom="#FFF0D8" />
    <rect x={0} y={300} width={SW} height={1000} fill="#E8E0D0" />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={60 + k * 175} y={520} width={90} height={760} fill="#F4EEE2" />{[0, 1, 2].map((d) => <rect key={d} x={72 + k * 175 + d * 24} y={540} width={10} height={720} fill="#E6DECE" />)}</g>)}
    <path d="M20 520 L540 300 L1060 520 Z" fill="#F4EEE2" stroke="#D8CCB8" strokeWidth={6} /><rect x={20} y={500} width={1040} height={40} fill="#E0D6C4" />
    <rect x={380} y={380} width={320} height={80} fill="#FFFFFF" /><text x={540} y={440} textAnchor="middle" fill="#6A5A4A" style={BB(54, 10)}>WALL ST</text>
    {[220, 860].map((fx) => <g key={fx}><rect x={fx - 4} y={560} width={8} height={300} fill="#6A6A72" /><path d={`M${fx + 4} 570 L${fx + 150} 600 L${fx + 4} 650 Z`} fill={fx < 540 ? '#2A4A8A' : '#C8302E'} /></g>)}
    {Array.from({ length: 5 }, (_, k) => <rect key={k} x={20 - k * 10} y={1280 + k * 30} width={1040 + k * 20} height={30} fill={k % 2 ? '#D8CCB8' : '#E6DCC8'} />)}
    <rect x={0} y={1430} width={SW} height={SH - 1430} fill="#C8C0B0" />
    {(['trA', 'trB', 'nwA', 'emB', 'nwC'] as const).map((who, k) => { const w = walking(f, at + k * 3, at + 70 + k * 3, 300 + k * 110, -200 + k * 140, 'worried')
      return <Cast key={who} who={who} pose={{ ...(w.pose ?? getPose('runA')), expression: 'worried' }} at={P(w.x, 1640 - (k % 2) * 40, 0.8)} f={f} flip seed={k + 1} /> })}
    <People n={8} x0={40} x1={1040} y={1420} s={0.5} o={0.6} />
    <Grade id="rs-g" tint="#FFF0D8" tintO={0.08} vig={0.42} />
  </Shot>
}
// # the HQ lobby wall calendar: AUG · SEP · OCT pages (the quarter), with a glowing results sheet beside them
export const Quarter: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s10'), months = c('s10:months')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#EEF2F4" /><rect x={0} y={200} width={SW} height={1140} fill="#E4EAEE" />
    {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={200} width={4} height={1140} fill="#D8E0E6" />)}
    <path d="M0 200 H1080" stroke={G[1]} strokeWidth={16} />
    {['AUG', 'SEP', 'OCT'].map((m, k) => <g key={m} opacity={on(f, at - 4 + k * 5, 6)}><Cal x={220 + k * 320} y={700} s={0.85} top={m} big="2026" r={(k - 1) * 3} c={G[2]} /></g>)}
    <g opacity={on(f, months, 8)} transform="translate(540 1100)"><rect x={-300} y={-70} width={600} height={140} rx={16} fill="#14181E" /><text y={-6} textAnchor="middle" fill={G[0]} style={BB(64, 6)}>THREE MONTHS</text><text y={46} textAnchor="middle" fill="#9AA4B4" style={BB(38, 6)}>TO 25 OCTOBER</text></g>
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#D8DEE4" />
    <Tree x={100} y={1340} s={0.7} /><Tree x={980} y={1340} s={0.7} />
    <Cast who="emB" pose={act(f, [[at, 'present', 'smiling']])} at={P(540, 1660, 0.9)} f={f} />
    <Grade id="qt-g" tint="#FFFFFF" tintO={0.06} vig={0.38} />
  </Shot>
}
// # the trucks: a line of green NVIDIA trucks loading crates at the dock (sold)
export const Trucks: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s10:nvidia')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <Sky id="tk" top="#8CCEF2" bottom="#FFF0D8" />
    <rect x={0} y={700} width={SW} height={360} fill="#9AA6B2" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={30 + k * 180} y={760} width={150} height={300} rx={6} fill="#7A8692" />)}
    <rect x={0} y={1060} width={SW} height={SH - 1060} fill="#C8CED6" /><path d="M0 1080 H1080" stroke="#F2B83A" strokeWidth={14} />
    {[0, 1, 2].map((k) => { const x = 180 + k * 360 - 30 * span(f, at + k * 6, at + 60)
      return <g key={k} transform={`translate(${x} ${1380 + k * 40}) scale(${0.85 + k * 0.08})`}><rect x={-200} y={-280} width={300} height={240} rx={10} fill="#F4F4F6" stroke="#B8C0C8" strokeWidth={4} /><text x={-50} y={-150} textAnchor="middle" fill={G[1]} style={BB(56, 8)}>NVIDIA</text>
        <rect x={100} y={-200} width={110} height={160} rx={14} fill={G[1]} /><rect x={140} y={-180} width={56} height={50} rx={6} fill="#9ACDE8" />
        {[-140, 150].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={34} fill="#2A2A30" /><circle cx={wx} cy={-30} r={14} fill="#9A9AA2" /></g>)}</g> })}
    <Crates x={900} y={1180} n={3} w={140} /><Crates x={1020} y={1180} n={2} w={120} />
    <Cast who="emA" pose={act(f, [[at, 'carry', 'smiling']])} at={P(880, 1720, 0.9)} f={f} flip />
    <Grade id="tk-g" tint="#FFF0D8" tintO={0.08} vig={0.38} />
  </Shot>
}
// # the analysts' office: a forecast board EXPECTED $109B gets a big BEAT stamp next to the real $116B
export const Analysts: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s10:more'), exp = c('s10:expected')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#2A3444" />
    <rect x={0} y={180} width={SW} height={1160} fill="#3A4658" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 180} y={1000} width={150} height={240} rx={6} fill="#445266" />)}
    <rect x={80} y={240} width={920} height={620} rx={14} fill="#F4F6F8" stroke="#9AA6B2" strokeWidth={8} />
    <text x={540} y={330} textAnchor="middle" fill={INK} style={BB(60, 8)}>Q3 REVENUE</text>
    <g transform="translate(320 560)"><rect x={-180} y={-150} width={360} height={260} rx={10} fill="#E8ECF0" stroke="#3A4250" strokeWidth={4} strokeDasharray="14 10" /><text y={-70} textAnchor="middle" fill="#6A7280" style={BB(44, 6)}>EXPECTED</text><text y={40} textAnchor="middle" fill="#3A4250" style={BB(110)}>$109B</text></g>
    <g transform="translate(760 560)"><rect x={-180} y={-150} width={360} height={260} rx={10} fill={G[0]} stroke={INK} strokeWidth={5} /><text y={-70} textAnchor="middle" fill={INK} style={BB(44, 6)}>ACTUAL</text><text y={40} textAnchor="middle" fill={INK} style={BB(110)}>$116B</text></g>
    <StampMark x={560} y={760} text="BEAT" o={on(f, exp - 2, 6)} c="#2E7A4A" />
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#20283A" />
    <TradeDesk x={260} y={1500} s={0.8} trend={1} /><TradeDesk x={820} y={1500} s={0.8} trend={1} />
    <Cast who="trA" pose={act(f, [[at, 'point', 'thinking'], [exp, 'thumbsUp', 'smiling']])} at={P(540, 1700, 0.95)} f={f} />
    <Grade id="an-g" tint="#FFFFFF" tintO={0.05} vig={0.5} />
  </Shot>
}
// # investors at a meeting table: a GPU on a velvet cloth in the middle, nobody even looks at it
export const ChipTable: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s12'), chips = c('s12:chips')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#2A2228" />
    <rect x={0} y={160} width={SW} height={1000} fill="#3A2E34" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={160} width={100} height={1000} rx={6} fill="#44363C" />)}
    <g transform="translate(540 380)"><path d="M-40 0 L40 0 L60 70 L-60 70 Z" fill="#F2D49A" /><LightPool id="ct-lamp" x={0} y={760} rx={560} ry={420} color="#FFD8A0" o={0.55} /></g>
    {(['trA', 'nwB', 'trB', 'nwC'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at, k % 2 ? 'armsCrossed' : 'think', 'worried']])} at={P([180, 380, 700, 900][k], 1380, 0.85)} f={f} flip={k > 1} seed={k + 3} />)}
    <path d="M60 1200 L1020 1200 L1060 1300 L20 1300 Z" fill="#6A4224" /><rect x={20} y={1300} width={1040} height={620} fill="#4A2E1A" />
    <ellipse cx={540} cy={1250} rx={200} ry={40} fill="#7A1E2E" /><Chip x={540} y={1230} s={0.9} glow={0.6} />
    {[[200, 1240], [880, 1240]].map(([px, py], k) => <rect key={k} x={px - 60} y={py - 14} width={120} height={28} rx={4} fill="#FFFDF6" />)}
    <Tag f={f} at={chips - 2} x={760} y={1120} text="CHIPS: FINE" />
    <Grade id="ct-g" tint="#FFB86B" tintO={0.1} vig={0.6} />
  </Shot>
}
// # the boardroom doors closing on a long corridor: a guard, a DO NOT DISTURB sign
export const BoardDoors: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s13'), firm = c('s13:firm')
  const shut = easeInOut(span(f, at, firm + 10))
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#E8E2D8" />
    <rect x={0} y={200} width={SW} height={1140} fill="#DDD6CA" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={200} width={4} height={1140} fill="#D2CABE" />)}
    <rect x={180} y={320} width={720} height={1020} fill="#4A2A1A" />
    <g opacity={1 - shut * 0.9}><rect x={200} y={340} width={680} height={1000} fill="#8A6A4A" /><LightPool id="bd-in" x={540} y={800} rx={300} ry={400} color="#FFE6A0" o={0.5} />
      <rect x={260} y={980} width={560} height={60} fill="#6A4224" />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={290 + k * 110} y={880} width={70} height={100} rx={14} fill="#3A2218" />)}</g>
    {[0, 1].map((k) => <g key={k} transform={`translate(${k ? 880 : 200} 340) scale(${(k ? -1 : 1) * lerp(0.1, 1, shut)} 1)`}><rect x={0} y={0} width={340} height={1000} fill="#5A3820" /><rect x={30} y={40} width={280} height={420} rx={8} fill="#6A4428" /><rect x={30} y={520} width={280} height={420} rx={8} fill="#6A4428" /><rect x={300} y={480} width={20} height={80} rx={6} fill="#E8C060" /></g>)}
    <g opacity={on(f, firm - 4, 8)} transform="translate(540 700)"><rect x={-180} y={-46} width={360} height={92} rx={10} fill="#FFFDF6" stroke="#C8202E" strokeWidth={6} /><text y={18} textAnchor="middle" fill="#C8202E" style={BB(52, 4)}>BOARD IN SESSION</text></g>
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#7A3A3A" />
    <Cast who="nwA" pose={act(f, [[at, 'armsCrossed', 'neutral']])} at={P(940, 1660, 0.9)} f={f} flip />
    <Grade id="bd-g" tint="#FFE2B0" tintO={0.08} vig={0.45} />
  </Shot>
}
// # the board office: laptops and phones lighting up with messages — the inbox flooding with BRING HIM BACK emails
export const Inbox: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s15'), pressure = c('s15:pressure')
  const n = Math.floor(easeInOut(span(f, at, pressure + 50)) * 9)
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#E8EEF2" />
    <rect x={0} y={200} width={SW} height={1100} fill="#DCE4EA" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 160} y={200} width={8} height={1100} fill="#CDD6DE" />)}
    <rect x={120} y={260} width={840} height={760} rx={16} fill="#1A1A20" /><rect x={140} y={280} width={800} height={720} rx={8} fill="#FFFFFF" />
    <rect x={140} y={280} width={800} height={70} fill="#EEF2F6" /><text x={180} y={328} fill={INK} style={IN(32, 800)}>Inbox · board@nvidia</text>
    <g opacity={on(f, at, 8)}><rect x={760} y={296} width={160} height={40} rx={20} fill="#D9473A" /><text x={840} y={326} textAnchor="middle" fill="#FFFFFF" style={IN(26, 800)}>{`${n * 1240}+`}</text></g>
    {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(160 ${370 + k * 68})`}><rect x={0} y={0} width={760} height={58} rx={6} fill={k % 2 ? '#F6F8FA' : '#FFFFFF'} /><circle cx={30} cy={29} r={18} fill={['#76B900', '#2E6AB8', '#D9473A', '#F2B83A'][k % 4]} />
      <text x={64} y={38} fill={INK} style={IN(24, 800)}>{['Bring Jensen back', 'Please reconsider', 'We need Jensen', 'Customer feedback'][k % 4]}</text><rect x={420} y={22} width={300} height={12} rx={6} fill="#D4D8E0" /></g>)}
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#B8A88E" /><rect x={0} y={1300} width={SW} height={20} fill="#C8B89E" />
    {[[200, 1420, -12], [880, 1440, 10]].map(([px, py, r], k) => <g key={k} transform={`translate(${px} ${py}) rotate(${r})`}><rect x={-70} y={-130} width={140} height={260} rx={20} fill="#1A1A20" /><rect x={-60} y={-116} width={120} height={232} rx={12} fill="#2A3A4A" />
      <g opacity={on(f, at + 10 + k * 8, 6)}><rect x={-50} y={-90} width={100} height={40} rx={8} fill={G[1]} /><rect x={-50} y={-40} width={100} height={40} rx={8} fill="#2E6AB8" /></g></g>)}
    <Grade id="ib-g" tint="#FFFFFF" tintO={0.05} vig={0.4} />
  </Shot>
}
// # customers calling: a data-centre operations room, an engineer on the phone in front of racks of green-lit servers
export const Customers: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s15:customers')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#141C26" />
    {[0, 1, 2].map((r) => Array.from({ length: 7 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${80 + k * 150 + r * 20} ${820 + r * 170}) scale(${0.6 + r * 0.2})`}>
      <rect x={-60} y={-420} width={120} height={420} rx={6} fill="#2A3242" /><rect x={-52} y={-410} width={104} height={400} rx={4} fill="#1A2030" />
      {Array.from({ length: 12 }, (_, d) => <circle key={d} cx={-30 + (d % 3) * 30} cy={-390 + Math.floor(d / 3) * 100} r={5} fill={G[0]} opacity={0.8} />)}</g>))}
    <LightPool id="cu-l" x={540} y={800} rx={600} ry={500} color={G[0]} o={0.15} />
    <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#20283A" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={1400} width={4} height={520} fill="#2A3448" />)}
    <Cast who="nwC" pose={act(f, [[at, 'phone', 'neutral'], [at + 20, 'phone', 'smiling']])} at={P(540, 1700, 1.0)} f={f} />
    <g opacity={on(f, at + 6, 8)} transform="translate(780 1100)"><rect x={-170} y={-60} width={340} height={120} rx={24} fill="#FFFFFF" /><path d="M-120 60 L-150 100 L-80 60 Z" fill="#FFFFFF" />
      <text y={-6} textAnchor="middle" fill={INK} style={IN(30, 800)}>“We want Jensen</text><text y={36} textAnchor="middle" fill={INK} style={IN(30, 800)}>leading Nvidia.”</text></g>
    <Tag f={f} at={at + 2} x={250} y={1200} text="BIG CUSTOMER" />
    <Grade id="cu-g" tint={G[0]} tintO={0.05} vig={0.6} />
  </Shot>
}
// # Monday sunrise over the HQ campus, a calendar page MON 23 NOV on the lobby glass
export const Sunrise: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s16'), mon = c('s16:monday')
  const cam = camAt(f, [[at, 540, 1060, 1]], 40)
  return <Shot cam={cam}>
    <Sky id="sr" top="#6A7AC8" bottom="#FFC88A" />
    <circle cx={540} cy={760} r={lerp(120, 150, span(f, at, at + 60))} fill="#FFE07A" opacity={0.9} /><LightPool id="sr-sun" x={540} y={760} rx={520} ry={360} color="#FFF0B0" o={0.5} />
    <City y={780} c={['#7A6A9A', '#6A5A8A']} win="#FFE6C0" lit={0.2} seed={16} h={0.8} />
    <HQ id="sr" night={false} glow={0.4} screen={<g><text y={-30} textAnchor="middle" fill="#FFFFFF" style={BB(70, 8)}>MONDAY</text><text y={60} textAnchor="middle" fill={G[0]} style={BB(80, 8)}>NOV 23</text></g>} />
    <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#C8B49A" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220 - 80} ${SH} L${360 + k * 70} 1240`} stroke="#B8A48A" strokeWidth={4} />)}
    <Tree x={80} y={1290} s={0.9} /><Tree x={1000} y={1300} s={0.95} /><Lamp x={220} y={1320} s={0.9} on={0.2} /><Lamp x={880} y={1320} s={0.9} on={0.2} />
    <Van x={200} y={1560} s={0.8} /><People n={6} x0={420} x1={1000} y={1560} s={0.5} o={0.7} />
    <Grade id="sr-g" tint="#FFC88A" tintO={0.12} vig={0.45} />
  </Shot>
}
// # Jensen meets the board: a conference room, he talks openly across the table, members listen and nod
export const Meeting: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s17:honesty'), lead = c('s17:lead')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <Boardroom id="mt" />
    <Cast who="jensen" pose={act(f, [[at, 'explain', 'neutral', 'talk', 20], [lead, 'holdChest', 'smiling']])} at={P(220, 1560, 0.95)} f={f} />
    {(['chair', 'kress', 'trA'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at, 'idle', 'neutral'], [at + 20 + k * 6, 'nodA', 'smiling', 'nodB', 18]])} at={P(620 + k * 160, 1540, 0.85)} f={f} flip seed={k + 4} />)}
    <BoardTable x={560} y={1440} s={0.9} />
    <Grade id="mt-g" tint="#FFE2B0" tintO={0.1} vig={0.5} />
  </Shot>
}
// # senior US officials: a government building's video call — a big screen in the boardroom with the dome behind the officials
export const GovCall: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s17:senior'), told = c('s17:told')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#2A2E38" />
    <rect x={60} y={240} width={960} height={720} rx={16} fill="#0E1218" stroke="#3A4250" strokeWidth={12} />
    <rect x={80} y={260} width={920} height={680} fill="#C8D8E8" />
    <g transform="translate(540 800) scale(0.9)"><rect x={-210} y={-60} width={420} height={60} fill="#E7E1D2" /><rect x={-180} y={-150} width={360} height={90} fill="#EFEADF" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-168 + k * 40} y={-144} width={16} height={80} fill="#D6CFBD" />)}
      <rect x={-110} y={-260} width={220} height={70} fill="#EFEADF" /><path d="M-120 -260 Q-120 -420 0 -430 Q120 -420 120 -260 Z" fill="#F4F0E6" stroke="#CFC7B4" strokeWidth={4} /><rect x={-14} y={-470} width={28} height={42} fill="#EFEADF" /></g>
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${260 + k * 280} 900)`}><circle cy={-210} r={56} fill={['#E8BC94', '#C48C66', '#F0C8A4'][k]} /><path d="M-100 0 Q-100 -150 0 -150 Q100 -150 100 0 Z" fill={['#2A3A5A', '#3A3A44', '#2A4A3A'][k]} /><path d="M-20 -150 L0 -100 L20 -150" fill="#FFFFFF" /></g>)}
    <rect x={80} y={260} width={920} height={60} fill="#1A2A44" opacity={0.85} /><text x={110} y={302} fill="#FFFFFF" style={IN(28, 800)}>● LIVE · SENIOR US OFFICIALS</text>
    <rect x={0} y={1040} width={SW} height={SH - 1040} fill="#4A2E20" />
    <BoardTable x={540} y={1460} s={0.9} />
    {(['chair', 'kress'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at, 'lookFar', 'neutral'], [told + k * 6, 'nodA', 'smiling']])} at={P(k ? 760 : 320, 1420, 0.82)} f={f} flip={k === 1} seed={k + 6} />)}
    <Grade id="gc-g" tint="#BFD8FF" tintO={0.08} vig={0.5} />
  </Shot>
}
// # a Times-Square-style street at dusk: the giant ticker wraps the building, NVDA flashing green, people looking up
export const TickerStreet: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s18'), hours = c('s18:hours')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <Sky id="ts" top="#2A2A5A" bottom="#C86A8A" />
    <City y={1100} c={['#3A2E5A', '#30264E']} win="#FFD8A0" lit={0.6} seed={18} h={1.8} />
    <rect x={260} y={200} width={560} height={900} fill="#2A2440" />
    {[0, 1, 2].map((k) => <g key={k}><rect x={300} y={260 + k * 260} width={480} height={200} rx={8} fill={['#D9473A', '#2E6AB8', '#F2B83A'][k]} opacity={0.9} />
      {k === 0 && <g><text x={540} y={380} textAnchor="middle" fill="#FFFFFF" style={BB(80, 8)}>MARKETS LIVE</text><rect x={360} y={410} width={360} height={14} rx={7} fill="#FFFFFF" opacity={0.6} /></g>}
      {k === 1 && <g><path d="M330 690 L420 640 L500 660 L600 580 L740 540" stroke="#FFFFFF" strokeWidth={10} fill="none" /><circle cx={740} cy={540} r={14} fill={G[0]} /></g>}
      {k === 2 && <g><Chip x={420} y={880} s={0.7} /><text x={620} y={900} textAnchor="middle" fill="#2A1A10" style={BB(70, 6)}>AI CHIPS</text></g>}</g>)}
    <rect x={0} y={880} width={SW} height={110} fill="#0E1218" />
    <g opacity={on(f, at, 6)}><text x={lerp(1100, 80, span(f, at, at + 80))} y={960} fill={G[0]} style={BB(84, 6)}>NVDA ▲ 30%   NVDA ▲ 30%</text></g>
    <LightPool id="ts-l" x={540} y={940} rx={600} ry={200} color={G[0]} o={0.35 * on(f, hours, 8)} />
    <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#2A2A34" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 200 - 40} y={1400} width={120} height={14} fill="#F2E6C8" opacity={0.6} />)}
    {(['pubA', 'emB', 'trB', 'nwC'] as const).map((who, k) => <Cast key={who} who={who} pose={act(f, [[at, 'lookFar', 'neutral'], [hours + k * 4, 'pointUp', 'smiling']])} at={P(150 + k * 260, 1680 - (k % 2) * 30, 0.85)} f={f} flip={k > 1} seed={k + 1} />)}
    <People n={9} x0={40} x1={1040} y={1440} s={0.5} o={0.6} />
    <Grade id="ts-g" tint="#C86A8A" tintO={0.1} vig={0.5} />
  </Shot>
}
// # a customer's data centre: long aisles of racks with green NVIDIA panels — same customers, still buying
export const CustomerDC: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s19:customers')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#E8EEF2" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190} y={120} width={120} height={20} rx={6} fill="#FFFFFF" />)}
    {[-1, 1].map((side) => Array.from({ length: 6 }, (_, k) => { const d = k / 6, x = 540 + side * lerp(480, 90, d), w = lerp(170, 50, d), h = lerp(900, 260, d), y = lerp(1500, 980, d)
      return <g key={`${side}-${k}`}><rect x={x - w / 2} y={y - h} width={w} height={h} fill="#2A3242" /><rect x={x - w / 2 + 6} y={y - h + 6} width={w - 12} height={h - 12} fill="#1A2030" />
        {Array.from({ length: 8 }, (_, r) => <rect key={r} x={x - w / 2 + 10} y={y - h + 14 + r * (h - 20) / 8} width={w - 20} height={(h - 20) / 8 - 8} rx={2} fill={r % 3 === 0 ? G[1] : '#2A3448'} opacity={0.9} />)}</g> }))}
    <path d="M60 1920 L500 980 L580 980 L1020 1920 Z" fill="#D0D8E0" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${lerp(100, 520, k / 8)} ${lerp(1920, 1000, k / 8)} H${lerp(980, 560, k / 8)}`} stroke="#C0C8D0" strokeWidth={3} />)}
    <Cast who="nwC" pose={act(f, [[at, 'present', 'smiling']])} at={P(540, 1680, 0.95)} f={f} />
    <Tag f={f} at={at} x={540} y={1180} text="SAME CUSTOMERS" />
    <Grade id="dc-g" tint="#FFFFFF" tintO={0.05} vig={0.4} />
  </Shot>
}
// # the product close-up: one GPU on a lit plinth in a showroom, spec cards around it — same products
export const Showroom: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s19:products')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#141820" />
    <LightPool id="sh-sp" x={540} y={900} rx={480} ry={620} color={G[0]} o={0.25} />
    <path d="M440 0 L640 0 L760 1300 L320 1300 Z" fill="#FFFFFF" opacity={0.06} />
    {[[180, 700], [900, 700], [180, 1100], [900, 1100]].map(([sx, sy], k) => <g key={k} transform={`translate(${sx} ${sy})`}><rect x={-120} y={-80} width={240} height={160} rx={10} fill="#1E2430" stroke="#3A4458" strokeWidth={4} />
      <rect x={-100} y={-60} width={120} height={16} rx={6} fill={G[1]} />{[0, 1, 2].map((l) => <rect key={l} x={-100} y={-24 + l * 28} width={190 - l * 30} height={10} rx={5} fill="#5A6478" />)}</g>)}
    <rect x={380} y={1100} width={320} height={260} fill="#2A303C" /><rect x={360} y={1080} width={360} height={30} rx={6} fill="#3A4250" />
    <g transform={`translate(540 ${lerp(960, 900, easeInOut(span(f, at, at + 30)))}) rotate(${lerp(-8, 4, easeInOut(span(f, at, at + 40)))})`}><Chip x={0} y={0} s={2.2} glow={1} /></g>
    <rect x={0} y={1360} width={SW} height={SH - 1360} fill="#0E1218" />
    <Tag f={f} at={at} x={540} y={1260} text="SAME PRODUCTS" />
    <Grade id="sh-g" tint={G[0]} tintO={0.05} vig={0.6} />
  </Shot>
}
// # the Wall Street facade with the bronze bull out front; a WALL STREET SAYS banner
export const WallSt: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s21')
  const cam = camAt(f, [[at, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <Sky id="ws" top="#8CCEF2" bottom="#FFF0D8" />
    <rect x={0} y={460} width={SW} height={860} fill="#E8E0D0" />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={60 + k * 175} y={640} width={90} height={640} fill="#F4EEE2" />{[0, 1, 2].map((d) => <rect key={d} x={72 + k * 175 + d * 24} y={660} width={10} height={600} fill="#E6DECE" />)}</g>)}
    <path d="M20 640 L540 400 L1060 640 Z" fill="#F4EEE2" stroke="#D8CCB8" strokeWidth={6} /><rect x={20} y={620} width={1040} height={40} fill="#E0D6C4" />
    <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#C8C0B0" />
    {/* # the green WALL ST street sign on its pole, a cart and a taxi */}
    <g transform="translate(220 1640)"><rect x={-8} y={-560} width={16} height={560} fill="#3A3E48" /><rect x={-150} y={-560} width={300} height={70} rx={8} fill="#2E7A4A" stroke="#FFFFFF" strokeWidth={5} /><text y={-510} textAnchor="middle" fill="#FFFFFF" style={BB(50, 6)}>WALL ST</text>
      <rect x={-110} y={-470} width={220} height={56} rx={8} fill="#2E7A4A" stroke="#FFFFFF" strokeWidth={4} /><text y={-430} textAnchor="middle" fill="#FFFFFF" style={BB(40, 6)}>BROAD ST</text></g>
    <g transform="translate(800 1640)"><rect x={-180} y={-160} width={360} height={120} rx={20} fill="#F2C83A" /><path d="M-120 -160 L-80 -220 L90 -220 L140 -160 Z" fill="#F2C83A" /><rect x={-70} y={-210} width={140} height={46} fill="#9ACDE8" />
      <rect x={-40} y={-250} width={80} height={30} rx={6} fill="#2A2A30" /><text y={-228} textAnchor="middle" fill="#F2C83A" style={BB(24, 3)}>TAXI</text>{[-110, 110].map((wx) => <circle key={wx} cx={wx} cy={-40} r={34} fill="#2A2A30" />)}</g>
    <People n={7} x0={40} x1={1040} y={1440} s={0.5} o={0.7} />
    <Grade id="ws-g" tint="#FFF0D8" tintO={0.08} vig={0.42} />
  </Shot>
}
// # the final aerial: night city from above, HQ glowing green at the centre, the value tower rising over it
export const Aerial: React.FC<{ f: number; c: C }> = ({ f, c }) => {
  const at = c('s23:but'), tr = c('s23:trillions')
  const h = easeInOut(span(f, at, tr + 20)) * 900
  const cam = camAt(f, [[at, 540, 1100, 1], [tr, 540, 900, 1.06]], 40)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#0E1426" />
    {Array.from({ length: 140 }, (_, k) => <rect key={k} x={rnd(k) * SW} y={900 + rnd(k + 300) * 1000} width={30 + rnd(k + 9) * 60} height={20 + rnd(k + 19) * 40} fill={rnd(k + 40) < 0.5 ? '#1E2A44' : '#26324E'} />)}
    {Array.from({ length: 220 }, (_, k) => <circle key={k} cx={rnd(k + 500) * SW} cy={900 + rnd(k + 800) * 1000} r={2 + rnd(k) * 2} fill="#FFD98A" opacity={0.6} />)}
    {[0, 1, 2].map((k) => <path key={k} d={`M0 ${1100 + k * 260} Q540 ${1000 + k * 260} 1080 ${1150 + k * 260}`} stroke="#FFB86B" strokeWidth={6} opacity={0.5} fill="none" />)}
    <g transform="translate(540 1500)"><path d="M-220 0 L0 -110 L220 0 L0 110 Z" fill="#1E3048" stroke={G[1]} strokeWidth={8} /><path d="M-150 0 L0 -74 L150 0 L0 74 Z" fill="#2A4A6A" /><LightPool id="ae-hq" x={0} y={0} rx={360} ry={200} color={G[0]} o={0.6} /></g>
    <ValueTower x={540} y={1460} h={h} w={260} />
    <Grade id="ae-g" tint="#3A5AAA" tintO={0.1} vig={0.55} />
  </Shot>
}
export const EXTRA_USED = [Wire, DoorShut, Office1993, DayBridge, SpyStreet, RunStreet, Quarter, Trucks, Analysts, ChipTable, BoardDoors, Inbox, Customers, Sunrise, Meeting, GovCall, TickerStreet, CustomerDC, Showroom, WallSt, Aerial]
export { lerp, Crates, WallChart, BigChair, Phone, Paper }
