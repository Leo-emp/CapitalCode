// ============================================================
// STORY SHORT — "Nvidia Lost Its Founder. 11 Days Later, He Was Back" (2026-11-24, job 20261124-0229)
// True-story style (like the pizza Short), owner: "maximum quality, beautiful and details dense scenes".
// New cast: jensen (black leather jacket — an outfit cue, no face likeness), kress, chair (board chair), emA/emB staff,
// trA/trB traders. ~30 shots, one per phrase, camera moves on beats, 3 SFX, no music, no top text.
// Lines: resigned 12 Nov → 1993, 33 yrs → 11 days later back → what one man was worth → scandal email → spy reports →
// out, Kress → investors ran, almost half → strange part → $116B, double, beat → fell anyway → who steers → board
// no (17 Nov) → honored to return → pressure, Trump post → 23 Nov unanimous → board's reasons → +30% → same chips →
// name on the door → key person risk → investigation + Congress → trillions hang on one man.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, camAt, Shot, walking, FLOOR, LightPool, Rays, Grade, Tag, type At } from '../story/kit'
import { getPose } from '../../rig/pose'
import { HookHQ, HookJacket, HookName } from './hook'
import { Wire, DoorShut, Office1993, DayBridge, SpyStreet, RunStreet, Quarter, Trucks, Analysts, ChipTable, BoardDoors, Inbox, Customers, Sunrise, Meeting, GovCall, TickerStreet, CustomerDC, Showroom, WallSt, Aerial } from './extra'
import { G, INK, BB, IN, Sky, City, Tree, Lamp, HQ, Van, PressCam, TradeDesk, WallChart, Crates, Chip, Factory, Boardroom, BoardTable, BigChair, Cal, Phone, Paper, StampMark, Podium, ValueTower, People } from './sets'

const SW = 1080, SH = 1920
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y = FLOOR, s = 1.05): At => ({ x, y, scale: s })
const sit = (id: string, extra: object = {}) => ({ ...getPose(id), rl: getPose('sit').rl, ll: getPose('sit').ll, ...extra })
const BOARD = ['chair', 'trA', 'kress', 'emA', 'trB', 'emB', 'nwB']

// # the night street in front of HQ (shared by the opening and the walk-out)
const NightCampus: React.FC<{ id: string; screen?: React.ReactNode; glow?: number }> = ({ id, screen, glow = 1 }) => (
  <g>
    <Sky id={id} top="#0E1A34" bottom="#2E4A7A" stars={40} />
    <City y={760} lit={0.45} h={0.9} seed={2} />
    <HQ id={id} screen={screen} glow={glow} />
    <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#2A3444" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 200 - 100} ${SH} L${360 + k * 60} 1240`} stroke="#343E50" strokeWidth={4} />)}
    <path d="M0 1300 H1080" stroke="#4A5468" strokeWidth={6} />
    <Tree x={80} y={1290} s={0.9} c={['#2E5A3A', '#24482E']} /><Tree x={1000} y={1300} s={0.95} c={['#2E5A3A', '#24482E']} />
    <Lamp x={220} y={1320} s={0.9} /><Lamp x={880} y={1320} s={0.9} />
  </g>
)

// ============================================================ N1 — the opening (s1–s4)
const NbOpen: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), resigned = c('s1:resigned'), immediately = c('s1:immediately')
  const s2 = c('s2'), y1993 = c('s2:1993'), run = c('s2:run'), y33 = c('s2:33')
  const s3 = c('s3'), later = c('s3:later'), board = c('s3:board'), back = c('s3:back')
  const s4 = c('s4'), worth = c('s4:worth'), man = c('s4:man')
  const shot = cut(f, [[s1, 'hq'], [c('s1:jensen'), 'wire'], [c('s1:effective'), 'shut'], [s2, 'o93'], [run, 'wall'], [s3, 'cal'], [back - 6, 'doors'], [c('s4:between'), 'bridge'], [c('s4:one'), 'scale']])
  if (shot === 'hq') return <HookHQ f={f} c={c} />
  if (shot === 'wire') return <HookJacket f={f} c={c} />
  if (shot === 'shut') return <HookName f={f} c={c} />
  if (shot === 'o93') return <Office1993 f={f} c={c} />
  if (shot === 'bridge') return <DayBridge f={f} c={c} />
  if ((shot as string) === 'hq-old') {
    // # (replaced by HookHQ in hook.tsx) HQ at night: news vans, reporters and camera flashes; the lobby screen flips to CEO RESIGNS on "resigned"
    const cam = camAt(f, [[s1, 540, 1040, 1]], 50)
    const flash = (k: number) => Math.max(0, on(f, resigned + k * 5, 2) - on(f, resigned + k * 5 + 3, 6))
    return <Shot cam={cam}>
      <NightCampus id="n1h" glow={on(f, resigned - 4, 8)} screen={f < resigned - 2
        ? <g><text y={-20} textAnchor="middle" fill={G[1]} style={BB(110, 12)}>NVIDIA</text><text y={70} textAnchor="middle" fill="#6A7A8A" style={BB(46, 8)}>SANTA CLARA</text></g>
        : <g><text y={-50} textAnchor="middle" fill="#FFFFFF" style={BB(84, 6)}>CEO RESIGNS</text><rect x={-200} y={-10} width={400} height={6} fill={G[1]} />
          <text y={70} textAnchor="middle" fill={G[0]} style={BB(56, 6)}>EFFECTIVE IMMEDIATELY</text></g>} />
      <Van x={180} y={1470} s={0.9} /><Van x={900} y={1490} s={0.9} flip label="LIVE" c="#E8EEF6" />
      {[[380, 1640, 0], [700, 1650, 1]].map(([px, py, k]) => <PressCam key={k} x={px} y={py} s={0.9} flash={flash(k)} flip={k === 1} />)}
      <Cast who="trB" pose={act(f, [[s1, 'talk', 'neutral'], [resigned, 'shock', 'shocked']])} at={P(540, 1700, 0.85)} f={f} />
      <People n={8} x0={40} x1={1040} y={1420} s={0.45} o={0.7} />
      <Grade id="n1h-g" tint="#3A6AAA" tintO={0.12} vig={0.55} />
    </Shot>
  }
  if (shot === 'wall') {
    // # the milestone corridor: framed moments 1993 → 2026; the camera glides along them; a 33 YEARS plaque
    const pan = easeInOut(span(f, run, y33 + 10))
    const cam = camAt(f, [[s2, 360, 1000, 1]], 30)
    const cx = lerp(380, 1500, pan)
    const frames: [string, React.ReactNode][] = [
      ['1993', <g><rect x={-110} y={-60} width={220} height={120} fill="#E8D8C0" /><rect x={-90} y={-20} width={70} height={50} fill="#8A6A4A" /><circle cx={30} cy={-10} r={18} fill="#C8946C" /><circle cx={70} cy={-6} r={16} fill="#E8BC94" /><rect x={10} y={10} width={80} height={40} rx={10} fill="#3A4A6A" /></g>],
      ['1999', <g><rect x={-60} y={-70} width={120} height={140} fill={G[1]} /><Chip x={0} y={-10} s={0.5} /></g>],
      ['2006', <g><rect x={-110} y={-60} width={220} height={120} fill="#14181E" /><text y={14} textAnchor="middle" fill={G[0]} style={BB(56, 6)}>CUDA</text></g>],
      ['2023', <g><rect x={-110} y={-60} width={220} height={120} fill="#2A3444" />{[0, 1, 2, 3].map((k) => <rect key={k} x={-90 + k * 48} y={-40} width={36} height={80} fill="#3A4A5A" stroke={G[1]} strokeWidth={3} />)}</g>],
      ['2026', <g><rect x={-110} y={-60} width={220} height={120} fill="#9ACDE8" /><path d="M-90 60 L-30 -40 L30 60 Z M10 60 L60 -20 L100 60 Z" fill="#3A6A8A" /></g>],
    ]
    return <Shot cam={{ x: cx, y: cam.y, z: cam.z }} ww={1900}>
      <rect width={1900} height={SH} fill="#2A2E36" />
      <rect x={0} y={300} width={1900} height={1040} fill="#F2EEE6" />
      {Array.from({ length: 19 }, (_, k) => <rect key={k} x={k * 100} y={300} width={4} height={1040} fill="#E6E0D4" />)}
      <rect x={0} y={1300} width={1900} height={40} fill="#D8D0C2" />
      {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={80 + k * 320} y={320} width={160} height={24} rx={6} fill="#FFFFFF" /><LightPool id={`n1w-sp${k}`} x={160 + k * 320} y={700} rx={180} ry={360} color="#FFF4D8" o={0.5} /></g>)}
      {frames.map(([yr, pic], k) => <g key={yr} transform={`translate(${240 + k * 330} 760)`}>
        <rect x={-140} y={-130} width={280} height={240} rx={6} fill="#2A2E36" /><rect x={-124} y={-114} width={248} height={208} fill="#FFFFFF" />
        <g transform="translate(0 -10)">{pic}</g>
        <rect x={-70} y={140} width={140} height={56} rx={8} fill={k === 0 && f >= y1993 - 2 ? G[1] : '#2A2E36'} /><text y={182} textAnchor="middle" fill="#FFFFFF" style={BB(48, 4)}>{yr}</text>
      </g>)}
      <g opacity={on(f, y33 - 4, 8)} transform="translate(1800 760)"><rect x={-90} y={-160} width={180} height={300} rx={10} fill="#C8A04A" /><rect x={-76} y={-146} width={152} height={272} rx={6} fill="#E8C870" />
        <text y={10} textAnchor="middle" fill="#5A3E10" style={BB(150)}>33</text><text y={80} textAnchor="middle" fill="#5A3E10" style={BB(44, 6)}>YEARS</text></g>
      <rect x={0} y={1340} width={1900} height={SH - 1340} fill="#8A6A4A" />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={0} y={1360 + k * 56} width={1900} height={5} fill="#7A5A3A" />)}
      <Cast who="jensen" pose={act(f, [[s2, 'lookFar', 'thinking'], [run, 'pockets', 'smiling']])} at={{ x: cx - 220, y: 1640, scale: 1.0 }} f={f} />
      <Grade id="n1w-g" tint="#FFE2B0" tintO={0.1} vig={0.5} />
    </Shot>
  }
  if (shot === 'cal') {
    // # the lobby security desk: the desk calendar flips day by day, 12 → 23 (eleven days)
    const day = Math.min(23, 12 + Math.floor(span(f, s3, board) * 11.99))
    const cam = camAt(f, [[s3, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#1E2A3A" />
      <rect x={0} y={240} width={SW} height={1080} fill="#3A5A7A" opacity={0.6} />
      {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 170} y={240} width={14} height={1080} fill="#2A3A50" />)}
      <City y={1100} lit={0.5} h={1.2} seed={8} />
      <rect x={0} y={1100} width={SW} height={30} fill="#2A3A50" />
      <LightPool id="n1c-l" x={540} y={1000} rx={520} ry={420} color="#FFE6A0" o={0.4} />
      <rect x={60} y={1260} width={960} height={60} rx={10} fill="#D8D0C0" /><rect x={80} y={1320} width={920} height={600} fill="#B8A88E" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={110 + k * 230} y={1360} width={200} height={300} rx={10} fill="#C8B89E" />)}
      <g transform="translate(860 1180)"><rect x={-90} y={-120} width={180} height={120} rx={8} fill="#14181E" /><rect x={-80} y={-110} width={160} height={100} fill="#2A3A4A" /><rect x={-10} y={0} width={20} height={60} fill="#3A3A42" /></g>
      <g transform="translate(200 1250)"><rect x={-40} y={-90} width={80} height={90} rx={8} fill="#FFFFFF" /><rect x={-34} y={-80} width={68} height={20} fill="#6A4224" opacity={0.6} /></g>
      <Cal x={500} y={1060} s={1.25} top="NOVEMBER" big={`${day}`} c={G[2]} />
      <Grade id="n1c-g" tint="#FFE6A0" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if (shot === 'doors') {
    // # day: Jensen walks back in through the glass doors, the lobby staff look up
    const w = walking(f, back - 6, back + 40, 900, 560, 'smiling')
    const cam = camAt(f, [[back - 6, 600, 1000, 1]], 40)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#E8F2F6" />
      <rect x={0} y={200} width={SW} height={1120} fill="#CDE8F4" />
      {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 170} y={200} width={16} height={1120} fill="#9AB0C0" />)}
      <path d="M0 200 H1080" stroke={G[1]} strokeWidth={16} />
      <rect x={640} y={600} width={420} height={720} fill="#B8DCEA" stroke="#7A90A0" strokeWidth={10} /><path d="M850 600 V1320" stroke="#7A90A0" strokeWidth={8} />
      <Tree x={100} y={1320} s={0.7} /><Tree x={420} y={1320} s={0.55} />
      <LightPool id="n1d-l" x={700} y={900} rx={520} ry={500} color="#FFFFFF" o={0.5} />
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#E0E4E8" />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220 - 60} ${SH} L${360 + k * 70} 1320`} stroke="#D0D6DC" strokeWidth={4} />)}
      <Cast who="emB" pose={act(f, [[back - 6, 'idle', 'neutral'], [back + 6, 'shock', 'shocked']])} at={P(180, 1660, 0.9)} f={f} />
      <Cast who="emA" pose={act(f, [[back - 6, 'phone', 'neutral'], [back + 10, 'clapA', 'smiling', 'clapB', 10]])} at={P(330, 1640, 0.85)} f={f} />
      <Cast who="jensen" pose={w.pose ?? act(f, [[back - 6, 'waveA', 'smiling']])} at={P(w.x, 1700, 1.05)} f={f} flip={w.flip} />
      <Grade id="n1d-g" tint="#FFFFFF" tintO={0.08} vig={0.4} />
    </Shot>
  }
  // # a giant brass balance at dusk on the HQ plaza: Jensen on one pan, a mountain of gold coins on the other, level
  const tilt = lerp(-0.6, 0, easeInOut(span(f, s4, worth)))
  const a = tilt * 12, dy = Math.sin((a * Math.PI) / 180) * 300
  const cam = camAt(f, [[s4, 540, 1000, 1]], 40)
  return <Shot cam={cam}>
    <Sky id="n1s" top="#3A2E6A" bottom="#FF9E6A" />
    <circle cx={840} cy={1000} r={120} fill="#FFE07A" opacity={0.9} />
    <City y={1180} c={['#5A3E6A', '#4A3460']} win="#FFD8A0" lit={0.35} seed={6} h={0.9} />
    <rect x={0} y={1180} width={SW} height={SH - 1180} fill="#C8A47A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1220 + k * 80} width={SW} height={4} fill="#B08A60" />)}
    <g transform="translate(540 1500)">
      <path d="M-120 0 L120 0 L80 -50 L-80 -50 Z" fill="#8A6420" /><rect x={-16} y={-760} width={32} height={710} fill="#C8A04A" /><circle cy={-770} r={30} fill="#E8C060" />
      <g transform={`translate(0 -760) rotate(${a})`}><rect x={-330} y={-12} width={660} height={24} rx={12} fill="#E8C060" /></g>
      {[[-310, -dy], [310, dy]].map(([px, py], k) => <g key={k} transform={`translate(${px} ${-760 + py})`}>
        <path d="M0 0 L-130 280 M0 0 L130 280" stroke="#8A6420" strokeWidth={6} /><path d="M-170 280 Q0 350 170 280 Z" fill="#E8C060" />
        {k === 1 && <g transform="translate(0 276)">{Array.from({ length: 15 }, (_, n) => { const row = n < 5 ? 0 : n < 9 ? 1 : n < 12 ? 2 : n < 14 ? 3 : 4, i = n - [0, 5, 9, 12, 14][row]
          return <g key={n} transform={`translate(${(i - ([5, 4, 3, 2, 1][row] - 1) / 2) * 56} ${-24 - row * 44})`}><circle r={28} fill="#B8801A" transform="translate(0 5)" /><circle r={28} fill="#F2B83A" /><text y={11} textAnchor="middle" fill="#8A5A10" style={BB(30)}>$</text></g> })}</g>}
      </g>)}
    </g>
    <Cast who="jensen" pose={act(f, [[s4, 'armsCrossed', 'neutral'], [worth, 'confident', 'smug']])} at={{ x: 230, y: 1500 - 760 - dy + 276 + 4, scale: 0.85 }} f={f} shadow={false} />
    <Tag f={f} at={s4 + 4} x={230} y={1560} text="JENSEN HUANG" />
    <Grade id="n1s-g" tint="#FF9E6A" tintO={0.12} vig={0.5} />
  </Shot>
}

// ============================================================ N2 — the fall (s5–s8)
const NbFall: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), scandal = c('s5:scandal'), admitted = c('s5:admitted'), unfaithful = c('s5:unfaithful')
  const s6 = c('s6'), reports = c('s6:reports'), suspected = c('s6:suspected'), china = c('s6:china')
  const s7 = c('s7'), out = c('s7:out'), kressW = c('s7:kress'), took = c('s7:took')
  const s8 = c('s8'), ran = c('s8:ran'), friday = c('s8:friday'), half = c('s8:half'), high = c('s8:high')
  const shot = cut(f, [[s5, 'stand'], [admitted, 'email'], [s6, 'tv'], [suspected, 'spy'], [s7, 'leave'], [kressW - 6, 'office'], [s8, 'run'], [c('s8:by'), 'floor']])
  if (shot === 'spy') return <SpyStreet f={f} c={c} />
  if (shot === 'run') return <RunStreet f={f} c={c} />
  if (shot === 'stand') {
    // # a night newsstand on a busy street: racks of papers and magazines, all with NVIDIA SCANDAL headlines
    const cam = camAt(f, [[s5, 540, 1000, 1]], 40)
    return <Shot cam={cam}>
      <Sky id="n2s" top="#141E36" bottom="#3A4A6A" stars={20} />
      <City y={900} lit={0.55} h={1.3} seed={11} />
      <rect x={0} y={900} width={SW} height={420} fill="#3A3240" />
      {/* # the kiosk with an awning and lit sign */}
      <g transform="translate(540 1320)">
        <rect x={-420} y={-760} width={840} height={760} fill="#5A2E2A" /><rect x={-440} y={-800} width={880} height={70} rx={10} fill="#D9473A" />
        {Array.from({ length: 11 }, (_, k) => <path key={k} d={`M${-440 + k * 80} -730 l40 50 l40 -50 Z`} fill={k % 2 ? '#F4EAD8' : '#D9473A'} />)}
        <text y={-748} textAnchor="middle" fill="#FFFFFF" style={BB(52, 10)}>NEWS · MAGAZINES</text>
        <LightPool id="n2s-k" x={0} y={-380} rx={460} ry={360} color="#FFE6A0" o={0.55} />
        {[0, 1, 2].map((r) => Array.from({ length: 5 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${-330 + k * 165} ${-560 + r * 190}) rotate(${((k + r) % 3) - 1})`}>
          <rect x={-70} y={-80} width={140} height={170} rx={4} fill="#FFFDF8" /><path d="M-70 90 L70 90" stroke="#C8C0B0" strokeWidth={4} />
          <rect x={-60} y={-70} width={120} height={36} fill={r === 1 && k === 2 ? '#D9473A' : '#2A2E36'} />
          <text y={-44} textAnchor="middle" fill="#FFFFFF" style={BB(24, 2)}>{(k + r) % 2 ? 'NVIDIA SCANDAL' : 'HUANG OUT?'}</text>
          <rect x={-60} y={-24} width={120} height={60} fill={['#9ACDE8', '#C8B8A8', '#A8C8A0'][(k + r) % 3]} />
          {[0, 1, 2].map((l) => <rect key={l} x={-60} y={44 + l * 14} width={110 - l * 18} height={6} rx={3} fill="#C8CED8" />)}</g>))}
        <rect x={-420} y={-40} width={840} height={40} fill="#3A1E1A" />
      </g>
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#4A4A54" />
      {[1400, 1560, 1760].map((y) => <rect key={y} x={0} y={y} width={SW} height={4} fill="#5A5A64" />)}
      <Cast who="emA" pose={act(f, [[s5, 'read', 'neutral'], [scandal, 'read', 'shocked']])} at={P(250, 1660, 0.9)} f={f} />
      <Cast who="trA" pose={act(f, [[s5, 'phone', 'neutral'], [scandal + 6, 'shock', 'shocked']])} at={P(830, 1680, 0.92)} f={f} flip />
      <Lamp x={80} y={1400} s={0.9} /><Lamp x={1000} y={1400} s={0.9} />
      <Grade id="n2s-g" tint="#3A5AAA" tintO={0.12} vig={0.55} />
    </Shot>
  }
  if (shot === 'email') {
    // # a staff member's laptop at night in an open-plan office: the email from Jensen, one line highlighted
    const cam = camAt(f, [[admitted, 540, 1000, 1.05], [unfaithful, 540, 900, 1.2]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#1E2430" />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, k) => <g key={`${r}-${k}`} opacity={0.5}><rect x={40 + k * 210} y={300 + r * 150} width={150} height={90} rx={6} fill="#2A3444" /><rect x={50 + k * 210} y={310 + r * 150} width={130} height={70} fill={(r + k) % 3 ? '#3A4A5E' : '#4A6A5A'} /></g>))}
      <LightPool id="n2e-l" x={540} y={1100} rx={560} ry={460} color="#BFE4FF" o={0.35} />
      <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#3A3A44" />
      <g transform="translate(540 1400)">
        <path d="M-420 0 L420 0 L470 50 L-470 50 Z" fill="#B8BCC4" />
        <path d="M-400 -10 L-370 -640 L370 -640 L400 -10 Z" fill="#C8CCD4" /><path d="M-380 -30 L-352 -620 L352 -620 L380 -30 Z" fill="#FFFFFF" />
        <rect x={-352} y={-620} width={704} height={60} fill="#EEF2F6" /><circle cx={-320} cy={-590} r={10} fill="#D9473A" /><circle cx={-290} cy={-590} r={10} fill="#F2B83A" /><circle cx={-260} cy={-590} r={10} fill="#6AC86A" />
        <text x={-320} y={-500} fill={INK} style={IN(30, 800)}>From: Jensen Huang</text>
        <text x={-320} y={-456} fill="#6A7280" style={IN(26, 600)}>To: All NVIDIA employees</text>
        <path d="M-320 -430 H320" stroke="#E0E4EA" strokeWidth={3} />
        {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-320} y={-400 + k * 40} width={560 - ((k * 61) % 160)} height={14} rx={7} fill="#D4D8E0" />)}
        <g opacity={on(f, unfaithful - 4, 8)}><rect x={-330} y={-190} width={660} height={60} rx={8} fill="#FFE07A" /><text x={-310} y={-148} fill={INK} style={IN(32, 800)}>“…unfaithful to my wife.”</text></g>
        {Array.from({ length: 2 }, (_, k) => <rect key={k} x={-320} y={-100 + k * 40} width={420 - k * 100} height={14} rx={7} fill="#D4D8E0" />)}
      </g>
      <g transform="translate(900 1380)"><rect x={-44} y={-110} width={88} height={110} rx={10} fill="#F4F4F6" /><path d="M44 -80 q34 0 34 30 q0 30 -34 30" stroke="#F4F4F6" strokeWidth={12} fill="none" /></g>
      <Grade id="n2e-g" tint="#BFE4FF" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'tv') {
    // # a TV news studio: an anchor at the desk, behind her a big screen with a shadowy figure, a ? and a CLASSIFIED file
    const cam = camAt(f, [[s6, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#14223E" />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={60} height={1400} fill="#1A2A4A" />)}
      <rect x={80} y={260} width={920} height={620} rx={16} fill="#0E1418" stroke="#2A4A7A" strokeWidth={10} />
      <g opacity={on(f, reports - 4, 8)}>
        <rect x={110} y={290} width={860} height={560} fill="#1E2A40" />
        <g transform="translate(380 620)"><circle cy={-150} r={80} fill="#0A0E14" /><path d="M-130 120 Q-130 -60 0 -60 Q130 -60 130 120 Z" fill="#0A0E14" /><text y={-120} textAnchor="middle" fill="#FFFFFF" style={BB(110)} opacity={on(f, suspected - 2, 8)}>?</text></g>
        <g opacity={on(f, suspected, 8)} transform="translate(760 600) rotate(6)"><rect x={-150} y={-190} width={300} height={380} rx={8} fill="#D8C49A" /><rect x={-150} y={-190} width={120} height={40} rx={6} fill="#C8B080" />
          <text y={-60} textAnchor="middle" fill="#3A2A10" style={BB(40, 4)}>US INTELLIGENCE</text>
          <g transform="rotate(-12)"><rect x={-130} y={-20} width={260} height={70} rx={8} fill="none" stroke="#C8202E" strokeWidth={7} /><text y={34} textAnchor="middle" fill="#C8202E" style={BB(52, 6)}>CLASSIFIED</text></g></g>
      </g>
      <rect x={80} y={880} width={920} height={70} fill="#D9473A" /><text x={540} y={930} textAnchor="middle" fill="#FFFFFF" style={BB(48, 6)}>BREAKING · NVIDIA</text>
      <LightPool id="n2t-l" x={540} y={1200} rx={560} ry={420} color="#BFD8FF" o={0.35} />
      <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#0E1830" />
      <Cast who="emB" pose={act(f, [[s6, 'talk', 'neutral', 'explain', 20]])} at={P(540, 1560, 0.9)} f={f} shadow={false} />
      <path d="M140 1340 L940 1340 L1000 1460 L80 1460 Z" fill="#2A4A7A" /><rect x={80} y={1460} width={920} height={260} fill="#1E3A64" /><path d="M80 1400 H1000" stroke={G[1]} strokeWidth={6} />
      <Grade id="n2t-g" tint="#3A6AAA" tintO={0.1} vig={0.55} />
    </Shot>
  }
  if (shot === 'leave') {
    // # HQ at night: Jensen walks down the steps carrying a box, a guard holds the door, the lobby screen goes dark
    const w = walking(f, s7, s7 + 70, 560, 200, 'worried')
    const cam = camAt(f, [[s7, 560, 1040, 1]], 40)
    return <Shot cam={cam}>
      <NightCampus id="n2l" glow={0.3} screen={<text y={20} textAnchor="middle" fill="#3A4A5A" style={BB(90, 12)}>NVIDIA</text>} />
      {Array.from({ length: 4 }, (_, k) => <rect key={k} x={300 - k * 30} y={1240 + k * 40} width={480 + k * 60} height={40} fill={k % 2 ? '#3A4458' : '#444E62'} />)}
      <Cast who="nwA" pose={act(f, [[s7, 'idle', 'neutral']])} at={P(720, 1420, 0.8)} f={f} />
      <Cast who="jensen" pose={{ ...(w.pose ?? getPose('carry')), r: getPose('carry').r, l: getPose('carry').l, expression: 'worried' }} at={P(w.x, 1660, 1.0)} f={f} flip={w.flip} />
      <g transform={`translate(${w.x - 8} ${1660 - 250})`}><path d="M-64 -50 L64 -50 L64 44 L-64 44 Z" fill="#D8A86A" stroke="#A87A3E" strokeWidth={4} /><path d="M-64 -50 L-44 -70 L84 -70 L64 -50 Z" fill="#E8BC80" stroke="#A87A3E" strokeWidth={4} />
        <rect x={-30} y={-90} width={40} height={50} rx={4} fill="#F4F0E6" /><rect x={20} y={-100} width={20} height={60} fill={G[1]} /></g>
      <Grade id="n2l-g" tint="#3A5AAA" tintO={0.14} vig={0.6} />
    </Shot>
  }
  if (shot === 'office') {
    // # the CEO office: Kress sits down behind the big desk; a nameplate INTERIM CEO; window on the campus
    const cam = camAt(f, [[kressW - 6, 540, 1000, 1]], 40)
    return <Shot cam={cam}>
      <rect width={SW} height={1320} fill="#E8E2D8" />
      <rect x={120} y={200} width={840} height={560} rx={10} fill="#FFFFFF" /><rect x={140} y={220} width={800} height={520} fill="#9ACDE8" />
      <City y={740} c={['#BFD4E4', '#AFC4D8']} win="#FFFFFF" lit={0.1} seed={4} h={0.9} /><path d="M540 220 V740 M140 480 H940" stroke="#FFFFFF" strokeWidth={10} />
      <Rays id="n2o-r" x={140} y={220} angle={-24} len={1400} color="#FFF4D8" o={0.14} />
      <rect x={40} y={260} width={60} height={1060} fill="#C8BCA8" /><rect x={980} y={260} width={60} height={1060} fill="#C8BCA8" />
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#5A4636" /><ellipse cx={540} cy={1680} rx={500} ry={140} fill="#7A3A3A" opacity={0.6} />
      <g transform="translate(900 1320)"><rect x={-30} y={-180} width={60} height={180} fill="#8A6A4A" /><path d="M-80 -180 L80 -180 L60 -290 L-60 -290 Z" fill={G[1]} opacity={0.8} /></g>
      <BigChair x={540} y={1330} s={1.05} />
      <Cast who="kress" pose={act(f, [[kressW - 6, sit('idle'), 'neutral'], [took, sit('confident'), 'smiling']])} at={{ x: 540, y: 1300, scale: 0.95 }} f={f} />
      <path d="M100 1260 L980 1260 L1020 1320 L60 1320 Z" fill="#6A4224" /><rect x={60} y={1320} width={960} height={300} fill="#5A3820" />
      {[0, 1, 2].map((k) => <rect key={k} x={110 + k * 310} y={1360} width={260} height={220} rx={10} fill="#6A4630" />)}
      <g transform="translate(540 1250)"><rect x={-160} y={-40} width={320} height={60} rx={8} fill="#2A2A30" /><text y={4} textAnchor="middle" fill="#E8C870" style={BB(40, 6)}>INTERIM CEO</text></g>
      <Tag f={f} at={kressW} x={760} y={1120} text="COLETTE KRESS" />
      <Grade id="n2o-g" tint="#FFF4D8" tintO={0.08} vig={0.45} />
    </Shot>
  }
  // # the trading floor: rows of desks and traders, the giant wall screen falling from $239 to almost half
  const t = easeInOut(span(f, ran - 4, half + 10))
  const pts = [1, 0.97, 0.9, 0.82, 0.78, 0.7, 0.66, 0.6, 0.52, 0.5, 0.47]
  const price = Math.round(lerp(239, 126, t))
  const cam = camAt(f, [[s8, 540, 1000, 1]], 34)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#1A2030" />
    <rect x={0} y={0} width={SW} height={200} fill="#141A26" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + k * 130} y={120} width={80} height={20} rx={6} fill="#FFF4D8" opacity={0.7} />)}
    <WallChart x={70} y={260} w={940} h={560} t={t} pts={pts} color="#FF5A4E" label="NVDA" big={`$${price}`} />
    <g opacity={on(f, high - 2, 8)}><rect x={110} y={760} width={300} height={44} rx={8} fill="#2A3440" /><text x={260} y={792} textAnchor="middle" fill="#9AA4B4" style={BB(34, 4)}>OCT HIGH $239</text></g>
    <LightPool id="n2f-l" x={540} y={600} rx={560} ry={400} color="#FF7A6A" o={0.2 * on(f, ran, 10)} />
    <rect x={0} y={900} width={SW} height={SH - 900} fill="#262E3E" />
    <TradeDesk x={220} y={1100} s={0.75} /><TradeDesk x={860} y={1100} s={0.75} />
    <Cast who="trA" pose={act(f, [[s8, 'phone', 'neutral'], [ran, 'shock', 'shocked'], [half, 'despair', 'worried']])} at={P(290, 1560, 0.9)} f={f} />
    <Cast who="trB" pose={act(f, [[s8, 'type', 'neutral'], [ran + 6, 'facepalm', 'worried']])} at={P(780, 1580, 0.9)} f={f} flip />
    <TradeDesk x={300} y={1700} s={1.0} /><TradeDesk x={800} y={1720} s={1.0} />
    <Grade id="n2f-g" tint="#FF7A6A" tintO={0.08} vig={0.55} />
  </Shot>
}

// ============================================================ N3 — the strange part (s9–s12)
const NbStrong: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), strange = c('s9:strange'), stronger = c('s9:stronger')
  const s10 = c('s10'), months = c('s10:months'), sixteen = c('s10:sixteen'), double = c('s10:double'), expected = c('s10:expected')
  const s11 = c('s11'), fell = c('s11:fell')
  const s12 = c('s12'), chips = c('s12:chips'), steer = c('s12:steer'), him = c('s12:him')
  const shot = cut(f, [[s9, 'factory'], [s10, 'quarter'], [c('s10:nvidia'), 'trucks'], [c('s10:hundred'), 'stacks'], [c('s10:more'), 'analysts'], [s11, 'fell'], [s12, 'chiptable'], [c('s12:they'), 'empty']])
  if (shot === 'quarter') return <Quarter f={f} c={c} />
  if (shot === 'trucks') return <Trucks f={f} c={c} />
  if (shot === 'analysts') return <Analysts f={f} c={c} />
  if (shot === 'chiptable') return <ChipTable f={f} c={c} />
  if (shot === 'factory') {
    // # the bright chip factory working flat out: belt of chips, robot arms, crates, forklift, workers
    const run = span(f, s9, s10 + 60)
    const cam = camAt(f, [[s9, 540, 1000, 1]], 40)
    return <Shot cam={cam}>
      <Factory id="n3f" f={f} run={run} />
      <Cast who="emA" pose={act(f, [[s9, 'measure', 'thinking'], [stronger, 'thumbsUp', 'smiling']])} at={P(560, 1640, 0.9)} f={f} />
      <Cast who="emB" pose={act(f, [[s9, 'carry', 'smiling']])} at={P(440, 1600, 0.8)} f={f} flip />
      <Grade id="n3f-g" tint="#FFFFFF" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'stacks') {
    // # the loading dock: three crate stacks — a year ago, what Wall Street expected (dotted), and the real $116B
    const grow = easeInOut(span(f, sixteen - 14, sixteen + 12))
    const cam = camAt(f, [[s10, 540, 1000, 1]], 34)
    const H = 15, Hy = 7.4, He = 14.1
    return <Shot cam={cam}>
      <Sky id="n3s" top="#8CCEF2" bottom="#FFF0D8" />
      <City y={760} c={['#C8D8E8', '#B8CADC']} win="#FFFFFF" lit={0.05} seed={3} h={0.8} />
      <rect x={0} y={760} width={SW} height={260} fill="#9AA6B2" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 180} y={800} width={150} height={220} rx={6} fill="#7A8692" />)}
      <rect x={0} y={1020} width={SW} height={SH - 1020} fill="#C8CED6" /><path d="M0 1040 H1080" stroke="#F2B83A" strokeWidth={14} />
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={0} y={1100 + k * 90} width={SW} height={4} fill="#B8C0C8" />)}
      {/* # a truck at the dock */}
      <g transform="translate(980 1060)"><rect x={-200} y={-300} width={300} height={260} rx={10} fill="#F4F4F6" /><rect x={100} y={-220} width={110} height={180} rx={14} fill={G[1]} /><circle cx={-130} cy={-30} r={34} fill="#2A2A30" /><circle cx={150} cy={-30} r={34} fill="#2A2A30" /></g>
      {/* # a year ago */}
      <g opacity={on(f, double - 4, 8)}><Crates x={200} y={1560} n={Hy} w={160} o={0.7} />
        <g transform={`translate(200 ${1560 - Hy * 64 - 70})`}><rect x={-110} y={-36} width={220} height={64} rx={10} fill="#5A6A7A" /><text y={12} textAnchor="middle" fill="#FFFFFF" style={BB(42, 3)}>A YEAR AGO</text></g></g>
      {/* # what Wall Street expected: a dotted outline */}
      <g opacity={on(f, expected - 6, 8)}><rect x={760 - 85} y={1560 - He * 64} width={170} height={He * 64} rx={8} fill="none" stroke="#3A4250" strokeWidth={6} strokeDasharray="18 12" />
        <g transform={`translate(760 ${1560 - He * 64 - 60})`}><rect x={-120} y={-36} width={240} height={64} rx={10} fill="#FFFFFF" stroke="#3A4250" strokeWidth={4} /><text y={12} textAnchor="middle" fill={INK} style={BB(42, 3)}>EXPECTED $109B</text></g></g>
      {/* # the real sales */}
      <Crates x={480} y={1560} n={H * grow} w={180} />
      <g opacity={on(f, sixteen - 2, 8)} transform={`translate(480 ${1560 - H * 64 * grow - 70})`}><rect x={-120} y={-44} width={240} height={80} rx={12} fill={G[0]} stroke={INK} strokeWidth={4} /><text y={18} textAnchor="middle" fill={INK} style={BB(64, 3)}>$116B</text></g>
      <g opacity={on(f, double + 4, 8)} transform={`translate(${480 - 160} ${1560 - 470})`}><circle r={56} fill={G[1]} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BB(64)}>2×</text></g>
      <Cast who="emB" pose={act(f, [[s10, 'present', 'smiling'], [expected, 'thumbsUp', 'smiling']])} at={P(940, 1700, 0.85)} f={f} flip />
      <Grade id="n3s-g" tint="#FFF0D8" tintO={0.08} vig={0.38} />
    </Shot>
  }
  if (shot === 'fell') {
    // # back on the trading floor: the screen ticks DOWN anyway; a trader stares, mouth open
    const cam = camAt(f, [[s11, 540, 1000, 1]], 24)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#1A2030" />
      <rect x={0} y={0} width={SW} height={200} fill="#141A26" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + k * 130} y={120} width={80} height={20} rx={6} fill="#FFF4D8" opacity={0.7} />)}
      <WallChart x={70} y={260} w={940} h={560} t={1} pts={[0.5, 0.56, 0.62, 0.58, 0.5, 0.44]} color="#FF5A4E" label="NVDA · AFTER RESULTS" />
      <g opacity={on(f, fell - 2, 6)} transform="translate(880 640)"><path d="M-40 -60 H40 V0 H80 L0 80 L-80 0 H-40 Z" fill="#FF5A4E" /></g>
      <rect x={0} y={900} width={SW} height={SH - 900} fill="#262E3E" />
      <TradeDesk x={220} y={1100} s={0.75} trend={-1} /><TradeDesk x={860} y={1100} s={0.75} trend={-1} /><TradeDesk x={540} y={1060} s={0.6} trend={-1} />
      <Cast who="trB" pose={act(f, [[s11, 'type', 'neutral'], [fell + 4, 'facepalm', 'worried']])} at={P(180, 1460, 0.7)} f={f} />
      <Cast who="emB" pose={act(f, [[s11, 'phone', 'neutral'], [fell + 8, 'shock', 'shocked']])} at={P(900, 1460, 0.7)} f={f} flip />
      <TradeDesk x={180} y={1520} s={0.8} trend={-1} /><TradeDesk x={900} y={1520} s={0.8} trend={-1} />
      <Cast who="trA" pose={act(f, [[s11, 'lookFar', 'thinking'], [fell, 'shock', 'shocked']])} at={P(540, 1640, 1.0)} f={f} />
      <TradeDesk x={540} y={1780} s={1.1} trend={-1} />
      <Grade id="n3x-g" tint="#FF7A6A" tintO={0.08} vig={0.55} />
    </Shot>
  }
  // # the boardroom: investors around the table; a crate of chips pushed aside; a spotlight on the empty CEO chair
  const cam = camAt(f, [[s12, 540, 1000, 1]], 34)
  return <Shot cam={cam}>
    <Boardroom id="n3e" />
    <path d="M440 0 L640 0 L760 1400 L320 1400 Z" fill="#FFF4D8" opacity={0.12 * on(f, steer - 6, 10)} />
    <BigChair x={540} y={1300} s={1.0} />
    {['trA', 'nwC', 'trB', 'nwB'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[s12, k % 2 ? 'armsCrossed' : 'think', 'worried'], [steer + k * 3, 'lookFar', 'worried']])} at={P([150, 300, 780, 930][k], 1560, 0.85)} f={f} flip={k > 1} seed={k + 2} />)}
    <BoardTable x={540} y={1400} s={0.9} />
    <g opacity={on(f, chips - 6, 8)} transform={`translate(${lerp(540, 300, easeInOut(span(f, chips, chips + 16)))} 1354)`}><rect x={-80} y={-50} width={160} height={50} rx={6} fill={G[1]} stroke={INK} strokeWidth={4} /><Chip x={0} y={-25} s={0.3} /></g>
    <Grade id="n3e-g" tint="#FFE2B0" tintO={0.1} vig={0.55} />
  </Shot>
}

// ============================================================ N4 — the board says no; the pressure (s13–s15)
const NbPress: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), firm = c('s13:firm'), not = c('s13:not'), back = c('s13:back')
  const s14 = c('s14'), jensen = c('s14:jensen'), honored = c('s14:honored')
  const s15 = c('s15'), pressure = c('s15:pressure'), employees = c('s15:employees'), customers = c('s15:customers'), sunday = c('s15:sunday'), rehire = c('s15:rehire')
  const shot = cut(f, [[s13, 'doors'], [c('s13:on'), 'podium'], [s14, 'study'], [s15, 'inbox'], [employees, 'rally'], [customers, 'customers'], [sunday, 'post']])
  if (shot === 'doors') return <BoardDoors f={f} c={c} />
  if (shot === 'inbox') return <Inbox f={f} c={c} />
  if (shot === 'customers') return <Customers f={f} c={c} />
  if (shot === 'podium') {
    // # the press room: the board chair at the podium, a wall of NVIDIA logos, reporters and flashing cameras; NO RETURN
    const flash = (k: number) => Math.max(0, on(f, not + k * 6, 2) - on(f, not + k * 6 + 3, 6))
    const cam = camAt(f, [[s13, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#E8ECF0" />
      {Array.from({ length: 5 * 7 }, (_, k) => <text key={k} x={110 + (k % 5) * 215} y={300 + Math.floor(k / 5) * 150} textAnchor="middle" fill={k % 2 ? G[1] : '#9AA4B0'} style={BB(54, 8)} opacity={0.5}>NVIDIA</text>)}
      <LightPool id="n4p-l" x={540} y={900} rx={520} ry={600} color="#FFFFFF" o={0.5} />
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#3A3E48" />
      <Cast who="chair" pose={act(f, [[s13, 'talk', 'neutral', 'explain', 22], [not, 'stop', 'neutral']])} at={P(540, 1420, 1.0)} f={f} shadow={false} />
      <Podium x={540} y={1440} s={1.0} />
      <Tag f={f} at={s13 + 6} x={800} y={1000} text="BOARD CHAIR" />
      <StampMark x={540} y={720} text="NO RETURN" o={on(f, back - 4, 6)} c="#C8202E" />
      {[[130, 1820, 0], [380, 1860, 1], [700, 1860, 2], [950, 1820, 3]].map(([px, py, k]) => <PressCam key={k} x={px} y={py} s={1.0} flash={flash(k)} flip={k > 1} />)}
      <People n={7} x0={60} x1={1020} y={1900} s={0.6} o={0.85} />
      <Grade id="n4p-g" tint="#FFFFFF" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'study') {
    // # the same evening: Jensen at home in his study, reading his own statement on his phone: honored to return
    const cam = camAt(f, [[s14, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <rect width={SW} height={1340} fill="#3A2A22" />
      {[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={40} y={200 + r * 220} width={420} height={16} fill="#5A3E2A" />
        {Array.from({ length: 10 }, (_, k) => <rect key={k} x={50 + k * 40} y={90 + r * 220 + ((k * 17) % 40)} width={32} height={110 - ((k * 17) % 40)} rx={3} fill={['#8A3A2A', '#2A4A6A', '#C8A04A', '#3A6A4A', '#6A4A7A'][(k + r) % 5]} />)}</g>)}
      <rect x={560} y={200} width={460} height={560} rx={8} fill="#5A3E2A" /><rect x={580} y={220} width={420} height={520} fill="#1E2A4A" />
      <City y={740} lit={0.5} h={0.8} seed={9} /><path d="M790 220 V740" stroke="#5A3E2A" strokeWidth={12} /><circle cx={920} cy={300} r={36} fill="#FFF2D0" />
      <g transform="translate(900 1340)"><rect x={-8} y={-420} width={16} height={420} fill="#2A2A30" /><path d="M-70 -480 L70 -480 L50 -400 L-50 -400 Z" fill="#F4E0B0" /><LightPool id="n4s-lamp" x={0} y={-360} rx={300} ry={300} color="#FFD8A0" o={0.6} /></g>
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#5A3A2A" /><ellipse cx={500} cy={1680} rx={480} ry={140} fill="#7A3A2A" opacity={0.7} />
      <g transform="translate(470 1580)"><rect x={-200} y={-420} width={400} height={330} rx={70} fill="#5A2A1E" /><rect x={-230} y={-160} width={460} height={140} rx={40} fill="#6A3424" />
        <rect x={-260} y={-260} width={80} height={240} rx={30} fill="#6A3424" /><rect x={180} y={-260} width={80} height={240} rx={30} fill="#6A3424" /></g>
      <Cast who="jensen" pose={act(f, [[s14, sit('phone'), 'neutral'], [honored, sit('holdChest'), 'smiling']])} at={{ x: 470, y: 1500, scale: 1.0 }} f={f} />
      <g opacity={on(f, honored - 4, 8)} transform="translate(780 1010)"><rect x={-190} y={-60} width={380} height={120} rx={24} fill="#FFFFFF" /><path d="M-120 60 L-150 100 L-80 60 Z" fill="#FFFFFF" />
        <text y={-6} textAnchor="middle" fill={INK} style={IN(30, 800)}>“I would be honored</text><text y={36} textAnchor="middle" fill={INK} style={IN(30, 800)}>to return.”</text></g>
      <Grade id="n4s-g" tint="#FFB86B" tintO={0.12} vig={0.55} />
    </Shot>
  }
  if (shot === 'rally') {
    // # the HQ campus by day: employees hold BRING JENSEN BACK signs; customers on phones; laptops with chat bubbles
    const cam = camAt(f, [[s15, 540, 1000, 1]], 34)
    const signs = ['BRING JENSEN BACK', 'WE ❤ JENSEN', 'BRING HIM BACK']
    return <Shot cam={cam}>
      <Sky id="n4r" top="#8CCEF2" bottom="#FFF0D8" />
      <HQ id="n4r" night={false} glow={0} screen={<text y={20} textAnchor="middle" fill={G[1]} style={BB(100, 12)}>NVIDIA</text>} />
      <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#D8D0C2" />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220 - 80} ${SH} L${360 + k * 70} 1240`} stroke="#C8BEAE" strokeWidth={4} />)}
      <Tree x={70} y={1290} s={0.9} /><Tree x={1010} y={1290} s={0.9} />
      <People n={10} x0={40} x1={1040} y={1420} s={0.5} o={0.75} />
      {[['emA', 220], ['emB', 520], ['trB', 820]].map(([who, x], k) => <g key={who as string}>
        <Cast who={who as string} pose={act(f, [[s15, 'idle', 'neutral'], [employees + k * 4, 'holdUp', 'smiling']])} at={P(x as number, 1680, 0.85)} f={f} flip={k === 2} seed={k + 3} />
        <g opacity={on(f, employees + k * 4, 8)} transform={`translate(${x as number} ${1680 - 560}) rotate(${(k - 1) * 4})`}><rect x={-6} y={0} width={12} height={170} fill="#8A6A4A" />
          <rect x={-150} y={-90} width={300} height={100} rx={8} fill="#FFFFFF" stroke={G[1]} strokeWidth={6} /><text y={-26} textAnchor="middle" fill={G[2]} style={BB(signs[k].length > 14 ? 36 : 44, 2)}>{signs[k]}</text></g></g>)}
      <Grade id="n4r-g" tint="#FFF0D8" tintO={0.08} vig={0.38} />
    </Shot>
  }
  // # Sunday: a phone on a breakfast table shows the President's post: "I hope the Board of Nvidia rehires Jensen Huang"
  const cam = camAt(f, [[sunday, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#F2E2C8" />
    <rect x={0} y={200} width={SW} height={700} fill="#FFFFFF" /><rect x={40} y={240} width={1000} height={620} fill="#BFE4F4" />
    <path d="M540 240 V860 M40 560 H1040" stroke="#FFFFFF" strokeWidth={14} />
    <Tree x={200} y={860} s={0.9} /><Tree x={880} y={860} s={1.1} />
    <Rays id="n4t-r" x={40} y={240} angle={-24} len={1400} color="#FFF4D8" o={0.16} />
    <rect x={0} y={1000} width={SW} height={SH - 1000} fill="#C8935E" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={1040 + k * 110} width={SW} height={5} fill="#B07D4C" />)}
    <g transform="translate(170 1100)"><circle r={110} fill="#FFFFFF" /><circle r={86} fill="#F4F0E6" /><ellipse cx={-20} cy={0} rx={40} ry={26} fill="#F2B83A" /><path d="M20 -30 Q50 0 20 30" stroke="#C88A4A" strokeWidth={12} fill="none" /></g>
    <g transform="translate(920 1060)"><rect x={-50} y={-120} width={100} height={120} rx={12} fill="#FFFFFF" /><path d="M50 -90 q36 0 36 34 q0 34 -36 34" stroke="#FFFFFF" strokeWidth={12} fill="none" /><rect x={-42} y={-110} width={84} height={22} fill="#6A4224" opacity={0.6} /></g>
    <Phone x={540} y={1300} s={1.15} r={-4}>
      <rect x={-150} y={-290} width={300} height={70} fill="#F4F6F8" /><text x={-130} y={-246} fill={INK} style={IN(24, 800)}>Social</text>
      <circle cx={-110} cy={-170} r={30} fill="#9AA4B0" /><text x={-66} y={-176} fill={INK} style={IN(24, 800)}>President Trump</text><text x={-66} y={-146} fill="#8A929E" style={IN(18, 600)}>Sunday</text>
      <g opacity={on(f, sunday + 6, 8)}><text x={-130} y={-80} fill={INK} style={IN(28, 700)}>“I hope the Board</text><text x={-130} y={-40} fill={INK} style={IN(28, 700)}>of Nvidia rehires</text><text x={-130} y={0} fill={INK} style={IN(28, 700)}>Jensen Huang”</text></g>
      {[0, 1, 2].map((k) => <rect key={k} x={-130 + k * 90} y={60} width={60} height={24} rx={12} fill="#E8ECF0" />)}
    </Phone>
    <Grade id="n4t-g" tint="#FFE2B0" tintO={0.08} vig={0.4} />
  </Shot>
}

// ============================================================ N5 — the vote and the jump (s16–s18)
const NbBack: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), voted = c('s16:voted'), unanimously = c('s16:unanimously'), ceo = c('s16:ceo')
  const s17 = c('s17'), honesty = c('s17:honesty'), lead = c('s17:lead'), officials = c('s17:officials'), security = c('s17:security')
  const s18 = c('s18'), hours = c('s18:hours'), jumped = c('s18:jumped'), thirty = c('s18:thirty'), hundreds = c('s18:hundreds'), back = c('s18:back')
  const shot = cut(f, [[s16, 'sunrise'], [c('s16:board'), 'vote'], [ceo - 8, 'cheer'], [s17, 'statement'], [honesty, 'meeting'], [c('s17:senior'), 'gov'], [c('s17:no'), 'statement'], [s18, 'ticker'], [c("s18:nvidia's"), 'floor'], [hundreds, 'jar']])
  if (shot === 'sunrise') return <Sunrise f={f} c={c} />
  if (shot === 'meeting') return <Meeting f={f} c={c} />
  if (shot === 'gov') return <GovCall f={f} c={c} />
  if (shot === 'ticker') return <TickerStreet f={f} c={c} />
  if (shot === 'vote') {
    // # the boardroom, evening: seven members raise their hands one after another — all seven: unanimous
    const cam = camAt(f, [[s16, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <Boardroom id="n5v" night />
      {BOARD.map((who, k) => <Cast key={who} who={who} pose={act(f, [[s16, 'idle', 'neutral'], [voted - 6 + k * 5, 'pointUp', 'neutral'], [unanimously + 6, 'pointUp', 'smiling']])} at={P(90 + k * 150, 1500 - Math.abs(k - 3) * 12, 0.78)} f={f} flip={k > 3} seed={k + 1} />)}
      <BoardTable x={540} y={1460} s={0.95} />
      <g opacity={on(f, unanimously - 2, 8)} transform="translate(540 380)"><rect x={-260} y={-60} width={520} height={110} rx={14} fill={G[1]} /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BB(76, 6)}>7 OF 7 · YES</text></g>
      <Grade id="n5v-g" tint="#8AB8FF" tintO={0.1} vig={0.55} />
    </Shot>
  }
  if (shot === 'cheer') {
    // # the lobby: staff cheer and clap as Jensen, back in his jacket, waves; confetti of sticky notes
    const cam = camAt(f, [[ceo - 8, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#E8F2F6" />
      <rect x={0} y={200} width={SW} height={1120} fill="#CDE8F4" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 170} y={200} width={16} height={1120} fill="#9AB0C0" />)}
      <path d="M0 200 H1080" stroke={G[1]} strokeWidth={16} />
      <rect x={260} y={300} width={560} height={240} rx={10} fill="#14181E" /><text x={540} y={410} textAnchor="middle" fill={G[0]} style={BB(84, 8)}>WELCOME BACK</text><text x={540} y={490} textAnchor="middle" fill="#9AA4B4" style={BB(44, 8)}>JENSEN</text>
      <rect x={0} y={1320} width={SW} height={SH - 1320} fill="#E0E4E8" />
      <People n={9} x0={40} x1={1040} y={1380} s={0.55} o={0.6} />
      {['emA', 'emB', 'trA', 'trB'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[ceo - 8, 'clapA', 'smiling', 'clapB', 10 + k]])} at={P([120, 300, 790, 960][k], 1620, 0.8)} f={f} flip={k > 1} seed={k + 2} />)}
      <Cast who="jensen" pose={act(f, [[ceo - 8, 'waveA', 'smiling', 'waveB', 14]])} at={P(540, 1720, 1.05)} f={f} />
      {Array.from({ length: 24 }, (_, k) => { const t = span(f, ceo - 6 + (k % 6) * 3, ceo + 50 + (k % 6) * 3)
        if (t <= 0 || t >= 1) return null
        return <rect key={k} x={40 + ((k * 89) % 1000)} y={lerp(180, 1500, t)} width={34} height={34} rx={3} fill={[G[0], '#FFE07A', '#FFFFFF', '#9ACDE8'][k % 4]} transform={`rotate(${k * 30 + t * 160} ${40 + ((k * 89) % 1000)} ${lerp(180, 1500, t)})`} /> })}
      <Grade id="n5c-g" tint="#FFFFFF" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'statement') {
    // # the board's statement on a desk, the Capitol dome in the window; a NO NATIONAL SECURITY RISK seal on "security"
    const cam = camAt(f, [[s17, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#E8DCC8" />
      <rect x={160} y={160} width={760} height={520} rx={8} fill="#FFFFFF" /><rect x={180} y={180} width={720} height={480} fill="#BFE4F4" />
      <g transform="translate(540 640) scale(0.8)"><rect x={-210} y={-60} width={420} height={60} fill="#E7E1D2" /><rect x={-180} y={-150} width={360} height={90} fill="#EFEADF" />
        {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-168 + k * 40} y={-144} width={16} height={80} fill="#D6CFBD" />)}
        <rect x={-110} y={-260} width={220} height={70} fill="#EFEADF" /><path d="M-120 -260 Q-120 -420 0 -430 Q120 -420 120 -260 Z" fill="#F4F0E6" stroke="#CFC7B4" strokeWidth={4} /><rect x={-14} y={-470} width={28} height={42} fill="#EFEADF" /></g>
      <path d="M540 180 V660" stroke="#FFFFFF" strokeWidth={10} />
      <rect x={0} y={900} width={SW} height={SH - 900} fill="#6A4224" /><rect x={0} y={900} width={SW} height={20} fill="#8A5A34" />
      <Paper x={520} y={1260} s={1.05} r={-3} title="BOARD STATEMENT" lines={7} hi="satisfied with his candor" hiO={on(f, honesty - 4, 8)} />
      <g transform="translate(860 1520)"><path d="M-120 -10 L120 30" stroke="#2A2A30" strokeWidth={14} strokeLinecap="round" /><path d="M120 30 L140 34" stroke="#C8A04A" strokeWidth={8} /></g>
      <g transform="translate(180 1600)"><circle r={60} fill="#C8202E" /><rect x={-20} y={-140} width={40} height={80} rx={10} fill="#6A4224" /></g>
      <g transform="translate(160 1020)"><rect x={-110} y={-30} width={220} height={60} rx={6} fill="#2E6AB8" /><rect x={-100} y={-24} width={200} height={10} fill="#FFFFFF" opacity={0.5} /><rect x={-120} y={-70} width={240} height={40} rx={6} fill="#C8A46A" /></g>
      <g transform="translate(920 1000)"><rect x={-44} y={-100} width={88} height={100} rx={10} fill="#FFFFFF" /><path d="M44 -74 q30 0 30 28 q0 28 -30 28" stroke="#FFFFFF" strokeWidth={10} fill="none" /></g>
      <g transform="translate(900 1220) rotate(10)"><rect x={-70} y={-130} width={140} height={260} rx={20} fill="#1A1A20" /><rect x={-60} y={-116} width={120} height={232} rx={12} fill="#2A3A4A" /></g>
      <g transform="translate(300 1760)"><circle cx={-40} cy={0} r={30} fill="none" stroke="#2A2A30" strokeWidth={6} /><circle cx={40} cy={0} r={30} fill="none" stroke="#2A2A30" strokeWidth={6} /><path d="M-10 0 H10" stroke="#2A2A30" strokeWidth={6} /></g>
      <g transform="translate(780 1780)"><rect x={-150} y={-40} width={300} height={70} rx={8} fill="#2A2A30" /><text y={8} textAnchor="middle" fill="#E8C870" style={BB(36, 6)}>BOARD OF DIRECTORS</text></g>
      <StampMark x={560} y={1440} text="NO NATIONAL SECURITY RISK" o={on(f, security - 2, 6)} s={0.62} c="#2E7A4A" r={-6} />
      {lead > 0 && null}
      <Grade id="n5s-g" tint="#FFE2B0" tintO={0.08} vig={0.45} />
    </Shot>
  }
  if (shot === 'floor') {
    // # the trading floor turns green: the wall screen leaps up ~30%, traders throw their arms up
    const t = easeInOut(span(f, jumped - 6, thirty + 16))
    const pts = [0.3, 0.28, 0.29, 0.5, 0.64, 0.7, 0.74, 0.78]
    const cam = camAt(f, [[s18, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#1A2030" />
      <rect x={0} y={0} width={SW} height={200} fill="#141A26" />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + k * 130} y={120} width={80} height={20} rx={6} fill="#FFF4D8" opacity={0.7} />)}
      <WallChart x={70} y={260} w={940} h={560} t={t} pts={pts} color={G[0]} label="NVDA · MONDAY" big={on(f, thirty - 2, 6) > 0.5 ? '+30%' : undefined} />
      <LightPool id="n5f-l" x={540} y={600} rx={560} ry={400} color={G[0]} o={0.25 * on(f, jumped, 10)} />
      <rect x={0} y={900} width={SW} height={SH - 900} fill="#262E3E" />
      <TradeDesk x={220} y={1100} s={0.75} trend={1} /><TradeDesk x={860} y={1100} s={0.75} trend={1} />
      <Cast who="trA" pose={act(f, [[s18, 'lookFar', 'thinking'], [jumped, 'celebrate', 'smiling']])} at={P(290, 1560, 0.9)} f={f} />
      <Cast who="trB" pose={act(f, [[s18, 'type', 'neutral'], [jumped + 6, 'fistPump', 'smiling']])} at={P(780, 1580, 0.9)} f={f} flip />
      <TradeDesk x={300} y={1700} s={1.0} trend={1} /><TradeDesk x={800} y={1720} s={1.0} trend={1} />
      <Grade id="n5f-g" tint={G[0]} tintO={0.06} vig={0.55} />
    </Shot>
  }
  // # a giant glass jar labelled NVDA on a pedestal under the trading floor lights: gold coins pour back in
  const fill = 0.5 + 0.38 * easeInOut(span(f, hundreds - 4, back + 20))
  const cam = camAt(f, [[hundreds, 540, 1000, 1]], 30)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#1E2636" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={60 + k * 130} y={120} width={80} height={20} rx={6} fill="#FFF4D8" opacity={0.7} />)}
    <LightPool id="n5j-l" x={540} y={900} rx={520} ry={700} color="#FFE6A0" o={0.45} />
    <rect x={0} y={1460} width={SW} height={SH - 1460} fill="#2A3244" />
    <TradeDesk x={140} y={1460} s={0.6} trend={1} /><TradeDesk x={940} y={1460} s={0.6} trend={1} />
    <g transform="translate(540 1460)">
      <rect x={-230} y={0} width={460} height={80} rx={10} fill="#3A4250" />
      <rect x={-200} y={-900} width={400} height={900} rx={60} fill="#DFF2FA" opacity={0.25} stroke="#FFFFFF" strokeWidth={8} />
      {Array.from({ length: Math.floor(fill * 60) }, (_, k) => <g key={k} transform={`translate(${-150 + (k % 6) * 60 + (Math.floor(k / 6) % 2) * 26} ${-40 - Math.floor(k / 6) * 52})`}><circle r={28} fill="#B8801A" transform="translate(0 5)" /><circle r={28} fill="#F2B83A" /></g>)}
      <rect x={-130} y={-500} width={260} height={90} rx={12} fill="#14181E" /><text y={-438} textAnchor="middle" fill={G[0]} style={BB(70, 8)}>NVDA</text>
    </g>
    {Array.from({ length: 14 }, (_, k) => { const t = span(f, hundreds - 4 + (k % 7) * 3, hundreds + 18 + (k % 7) * 3)
      if (t <= 0 || t >= 1) return null
      return <g key={k} transform={`translate(${440 + (k % 5) * 50} ${lerp(200, 700, t)})`}><circle r={26} fill="#F2B83A" /></g> })}
    <Grade id="n5j-g" tint="#FFE6A0" tintO={0.08} vig={0.5} />
  </Shot>
}

// ============================================================ N6 — the same company; the lesson; the ending (s19–s23)
const NbEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), factories = c('s19:factories'), customers = c('s19:customers'), products = c('s19:products')
  const s20 = c('s20'), name = c('s20:name'), door = c('s20:door')
  const s21 = c('s21'), key = c('s21:key'), risk = c('s21:risk'), depends = c('s21:depends'), share = c('s21:share')
  const s22 = c('s22'), investigation = c('s22:investigation'), december = c('s22:december'), congress = c('s22:congress')
  const s23 = c('s23'), eleven = c('s23:eleven'), trillions = c('s23:trillions'), man = c('s23:man')
  const shot = cut(f, [[s19, 'factory'], [customers, 'dc'], [products, 'show'], [s20, 'door'], [s21, 'wallst'], [key, 'atlas'], [s22, 'folder'], [december - 4, 'hearing'], [s23, 'dawn'], [c('s23:but'), 'aerial']])
  if (shot === 'dc') return <CustomerDC f={f} c={c} />
  if (shot === 'show') return <Showroom f={f} c={c} />
  if (shot === 'wallst') return <WallSt f={f} c={c} />
  if (shot === 'aerial') return <Aerial f={f} c={c} />
  if (shot === 'factory') {
    // # the same factory, untouched: the camera moves factory → trucks of customers → product crates
    const run = span(f, s19, s20 + 30)
    const cam = camAt(f, [[s19, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <Factory id="n6f" f={f} run={run} />
      <Cast who="emA" pose={act(f, [[s19, 'measure', 'thinking']])} at={P(560, 1640, 0.9)} f={f} />
      <Grade id="n6f-g" tint="#FFFFFF" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'door') {
    // # the executive corridor: the CEO door's name plate flips from INTERIM CEO · C. KRESS to CEO · JENSEN HUANG
    const flip = span(f, name - 4, name + 10)
    const cam = camAt(f, [[s20, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#2A2E36" />
      <rect x={0} y={200} width={SW} height={1140} fill="#E8E2D8" />
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100} y={200} width={4} height={1140} fill="#DDD6CA" />)}
      {[160, 920].map((px) => <g key={px}><rect x={px - 80} y={420} width={160} height={200} rx={6} fill="#C8A04A" /><rect x={px - 66} y={434} width={132} height={172} fill={px < 540 ? '#7AB8D8' : '#A8C890'} /><LightPool id={`n6d-${px}`} x={px} y={520} rx={140} ry={200} color="#FFF4D8" o={0.4} /></g>)}
      <rect x={340} y={400} width={400} height={940} fill="#5A3820" /><rect x={360} y={420} width={360} height={900} fill="#7A4E30" />
      {[0, 1].map((k) => <rect key={k} x={380} y={460 + k * 440} width={320} height={380} rx={8} fill="#6A4428" />)}
      <circle cx={690} cy={880} r={16} fill="#E8C060" />
      <g transform="translate(540 640)"><rect x={-180} y={-60} width={360} height={120} rx={10} fill="#2A2A30" stroke="#C8A04A" strokeWidth={6} />
        <g transform={`scale(1 ${Math.abs(Math.cos(flip * Math.PI))})`}>{flip < 0.5
          ? <g><text y={-6} textAnchor="middle" fill="#E8C870" style={BB(40, 6)}>INTERIM CEO</text><text y={40} textAnchor="middle" fill="#FFFFFF" style={BB(36, 6)}>C. KRESS</text></g>
          : <g><text y={-6} textAnchor="middle" fill={G[0]} style={BB(40, 6)}>CEO</text><text y={40} textAnchor="middle" fill="#FFFFFF" style={BB(40, 6)}>JENSEN HUANG</text></g>}</g></g>
      <rect x={0} y={1000} width={SW} height={340} fill="#D8CCB8" />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100 + 10} y={1030} width={80} height={280} rx={6} fill="#CFC2AC" />)}
      <rect x={0} y={990} width={SW} height={14} fill="#B8A88E" />
      {[90, 990].map((sx) => <g key={sx}><rect x={sx - 10} y={760} width={20} height={60} fill="#C8A04A" /><path d={`M${sx - 30} 760 L${sx + 30} 760 L${sx + 20} 720 L${sx - 20} 720 Z`} fill="#FFF0C8" /><LightPool id={`n6d-sc${sx}`} x={sx} y={760} rx={140} ry={180} color="#FFE6A0" o={0.5} /></g>)}
      <rect x={340} y={400} width={400} height={940} fill="none" />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#7A3A3A" /><rect x={0} y={1340} width={SW} height={16} fill="#5A2A2A" />
      <path d="M300 1920 L420 1356 L660 1356 L780 1920 Z" fill="#9A4A3A" /><path d="M330 1920 L436 1370 L644 1370 L750 1920" stroke="#C8A04A" strokeWidth={6} fill="none" />
      <g transform="translate(150 1340)"><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" />{[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill="#3FA06A" transform={`rotate(${rr} 0 -96)`} />)}</g>
      <g transform="translate(920 1340)"><rect x={-110} y={-110} width={220} height={30} rx={8} fill="#6A4224" /><rect x={-100} y={-80} width={16} height={80} fill="#5A3820" /><rect x={84} y={-80} width={16} height={80} fill="#5A3820" /></g>
      <Grade id="n6d-g" tint="#FFE2B0" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if (shot === 'atlas') {
    // # key person risk: the company's value tower — green blocks up into the clouds — balanced on one man's shoulders
    const h = easeInOut(span(f, key - 6, risk + 14)) * 1080
    const wob = on(f, depends, 10) * Math.sin(span(f, depends, depends + 40) * Math.PI * 3) * 3
    const cam = camAt(f, [[s21, 540, 1100, 1], [key, 540, 1000, 1.04], [share, 540, 900, 1.08]], 40)
    return <Shot cam={cam}>
      <Sky id="n6a" top="#6AA8E8" bottom="#FFE6C8" />
      {[[180, 380], [860, 300], [600, 520]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy})`}><ellipse rx={130} ry={50} fill="#FFFFFF" /><ellipse cx={-60} cy={-30} rx={70} ry={46} fill="#FFFFFF" /><ellipse cx={60} cy={-24} rx={60} ry={40} fill="#FFFFFF" /></g>)}
      <City y={1420} c={['#C8D8E8', '#B8CADC']} win="#FFFFFF" lit={0.05} seed={12} h={1.1} />
      <rect x={0} y={1420} width={SW} height={SH - 1420} fill="#C8B89A" />
      <g transform={`rotate(${wob} 540 1360)`}>
        <ValueTower x={540} y={1300} h={h} w={340} />
        <g opacity={on(f, share - 2, 8)} transform={`translate(780 ${1300 - h + 80})`}><path d="M0 -60 V-10" stroke="#8A6A3A" strokeWidth={4} /><path d="M-90 -10 L70 -10 L100 30 L70 70 L-90 70 Z" fill="#FFF6D6" stroke="#8A6A3A" strokeWidth={4} /><text x={-6} y={44} textAnchor="middle" fill={INK} style={BB(40, 3)}>SHARE PRICE</text></g>
      </g>
      <Cast who="jensen" pose={act(f, [[s21, { ...getPose('reachUp'), expression: 'worried' }], [risk, { ...getPose('carryHeavy'), expression: 'worried' }]])} at={{ x: 540, y: 1640, scale: 0.95 }} f={f} />
      <g opacity={on(f, key - 2, 8)} transform="translate(830 1380) rotate(-4)"><rect x={-210} y={-40} width={420} height={80} rx={14} fill="#D9473A" /><text y={20} textAnchor="middle" fill="#FFFFFF" style={BB(58, 6)}>KEY PERSON RISK</text></g>
      <Grade id="n6a-g" tint="#FFE6C8" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'folder') {
    // # the investigation is still running: a thick case file under a desk lamp, a magnifier sliding over its pages
    const glide = easeInOut(span(f, investigation - 4, december))
    const cam = camAt(f, [[s22, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#2A2018" />
      <rect x={0} y={200} width={SW} height={900} fill="#3A2C22" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 + k * 170} y={240} width={130} height={820} rx={6} fill="#44342A" />)}
      <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#5A3E2A" /><rect x={0} y={1100} width={SW} height={20} fill="#6A4A34" />
      <g transform="translate(160 1180)"><rect x={-10} y={-300} width={20} height={300} fill="#3A3A42" /><path d="M-90 -360 L90 -360 L50 -280 L-50 -280 Z" fill={G[2]} /><LightPool id="n6f-lamp" x={300} y={160} rx={520} ry={360} color="#FFE6A0" o={0.6} /></g>
      <g transform="translate(560 1420) rotate(-4)">
        <rect x={-330} y={-230} width={660} height={460} rx={10} fill="#C8A46A" /><rect x={-330} y={-270} width={220} height={60} rx={8} fill="#B8945A" />
        <rect x={-300} y={-200} width={600} height={400} fill="#FFFDF6" />
        {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-260} y={-160 + k * 40} width={420 + ((k * 53) % 100)} height={12} rx={6} fill="#C8CED8" />)}
        <text x={-110} y={-238} textAnchor="middle" fill="#5A3E10" style={BB(40, 6)}>INVESTIGATION</text>
        <g transform="rotate(-10) translate(160 120)"><rect x={-130} y={-36} width={260} height={72} rx={8} fill="none" stroke="#C8202E" strokeWidth={6} /><text y={16} textAnchor="middle" fill="#C8202E" style={BB(44, 6)}>ONGOING</text></g>
      </g>
      <g transform={`translate(${lerp(420, 700, glide)} ${lerp(1300, 1380, glide)}) rotate(-30)`}><rect x={-18} y={100} width={36} height={180} rx={14} fill="#6A4224" /><circle r={100} fill="#DFF2FA" opacity={0.35} /><circle r={100} fill="none" stroke="#C8A04A" strokeWidth={20} /></g>
      <Grade id="n6x-g" tint="#FFB86B" tintO={0.1} vig={0.6} />
    </Shot>
  }
  if (shot === 'hearing') {
    // # a congressional hearing room: the curved dais with nameplates and flags, a witness table, DEC 1 and DEC 3 pages
    const cam = camAt(f, [[december - 4, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#3A4A6A" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 125 - 10} y={160} width={90} height={760} rx={6} fill="#445678" />)}
      <rect x={300} y={200} width={480} height={300} rx={10} fill="#C8A04A" /><circle cx={540} cy={350} r={110} fill="#2A3A5A" stroke="#E8C870" strokeWidth={10} /><circle cx={540} cy={350} r={70} fill="none" stroke="#E8C870" strokeWidth={6} />
      {[140, 940].map((fx) => <g key={fx}><rect x={fx - 5} y={260} width={10} height={600} fill="#C8A04A" /><path d={`M${fx + 5} 280 Q${fx + 90} 300 ${fx + 5} 520 Z`} fill={fx < 540 ? '#2A4A8A' : '#C8302E'} /></g>)}
      <path d="M0 900 Q540 780 1080 900 L1080 1060 Q540 940 0 1060 Z" fill="#6A4224" /><path d="M0 1060 Q540 940 1080 1060 L1080 1110 Q540 990 0 1110 Z" fill="#4A2E18" />
      {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={70 + k * 140} y={890 - Math.sin((k / 6) * Math.PI) * 110} width={90} height={28} rx={4} fill="#FFFDF6" /><circle cx={115 + k * 140} cy={850 - Math.sin((k / 6) * Math.PI) * 110} r={22} fill="#8A6A5A" /></g>)}
      <rect x={0} y={1110} width={SW} height={SH - 1110} fill="#7A3A3A" />
      <g transform="translate(540 1560)"><rect x={-300} y={-60} width={600} height={60} rx={8} fill="#6A4224" /><rect x={-280} y={0} width={560} height={200} fill="#5A3820" />
        <rect x={-80} y={-52} width={160} height={36} rx={4} fill="#FFFDF6" /><text y={-26} textAnchor="middle" fill={INK} style={BB(28, 4)}>MR. HUANG</text>
        {[-60, 60].map((mx) => <g key={mx}><path d={`M${mx} -60 L${mx * 0.7} -140`} stroke="#2A2A30" strokeWidth={6} /><rect x={mx * 0.7 - 10} y={-170} width={20} height={34} rx={9} fill="#2A2A30" /></g>)}</g>
      <Cal x={210} y={1340} s={0.6} top="DEC" big="1" c="#2A4A8A" r={-5} o={on(f, december - 2, 8)} />
      <Cal x={870} y={1340} s={0.6} top="DEC" big="3" c="#C8302E" r={5} o={on(f, december + 4, 8)} />
      <Grade id="n6h-g" tint="#8AB8FF" tintO={0.08} vig={0.5} />
    </Shot>
  }
  // # dawn at HQ (callback to the opening): Jensen at the doors; the value tower rises from the building above him
  const cam = camAt(f, [[s23, 540, 1060, 1]], 40)
  const h = easeInOut(span(f, s23, trillions + 6)) * 600
  return <Shot cam={cam}>
    <Sky id="n6z" top="#4A5AA8" bottom="#FFB88A" />
    <circle cx={900} cy={760} r={130} fill="#FFE07A" opacity={0.85} />
    <City y={760} c={['#6A5A8A', '#5A4A7A']} win="#FFD8A0" lit={0.3} seed={15} h={0.9} />
    <g transform={`translate(540 ${480})`}>{Array.from({ length: Math.floor(h / 70) }, (_, k) => <rect key={k} x={-150 + (k % 2) * 10} y={-70 * (k + 1)} width={280} height={66} rx={6} fill={k % 2 ? G[2] : G[1]} stroke={INK} strokeWidth={4} opacity={0.92} />)}</g>
    <HQ id="n6z" night={false} glow={0.6} screen={<text y={20} textAnchor="middle" fill={G[1]} style={BB(100, 12)}>NVIDIA</text>} />
    <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#C8B49A" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 220 - 80} ${SH} L${360 + k * 70} 1240`} stroke="#B8A48A" strokeWidth={4} />)}
    <Tree x={80} y={1290} s={0.9} /><Tree x={1000} y={1300} s={0.95} />
    <Lamp x={220} y={1320} s={0.9} on={0.3} /><Lamp x={880} y={1320} s={0.9} on={0.3} />
    <Cast who="jensen" pose={act(f, [[s23, 'lookFar', 'thinking'], [man, 'pockets', 'neutral']])} at={P(540, 1640, 1.05)} f={f} />
    <Grade id="n6z-g" tint="#FFB88A" tintO={0.12} vig={0.5} />
  </Shot>
}

// ============================================================ register
export const NVBACK = [
  makePiece('nb-open', 'Story Short: Nvidia HQ at night with news vans and press cameras, the lobby screen flips to CEO RESIGNS · EFFECTIVE IMMEDIATELY; a milestone corridor 1993 → 2026 with a 33 YEARS plaque; a lobby desk calendar flipping 12 → 23; Jensen (leather jacket) walking back in through the glass doors; a giant brass balance at dusk with Jensen against a mountain of gold coins', {
    canvas: 'tall', mood: 'dark', Component: NbOpen,
    beats: [...beat('s1', ['', '12th', 'nvidia', 'announced', 'jensen', 'resigned', 'effective', 'immediately']), ...beat('s2', ['', 'started', '1993', 'run', '33']), ...beat('s3', ['', 'eleven', 'later', 'board', 'job', 'back']), ...beat('s4', ['', 'between', 'found', 'exactly', 'one', 'man', 'worth'])],
    scenes: [
      { at: 's1:jensen', name: 'empty office', drawn: ['rainy night window', 'leather jacket on the CEO chair', 'desk lamp', 'phone with BREAKING alert', 'framed photo'] },
      { at: 's1:effective', name: 'glass door', drawn: ['frosted glass door', 'name lettering peeling off', 'worker with scraper', 'corridor lights', 'painting and plant'] },
      { at: 's2', name: '1993 office', drawn: ['small office', 'whiteboard sketches', 'CRT computer', 'boxes', 'three founders', 'window'] },
      { at: 's1', name: 'hq in the rain', drawn: ['HQ at night', 'news helicopter searchlight', 'wet plaza reflections', 'reporters with umbrellas', 'news vans', 'rain'] },
      { at: 's2:run', name: 'milestone corridor', drawn: ['framed milestones 1993-2026', 'spotlights', '33 YEARS plaque', 'wood floor', 'Jensen'] },
      { at: 's3', name: 'lobby desk', drawn: ['glass wall city view', 'security desk', 'monitor', 'desk calendar', 'mug'] },
      { at: 's3:back', name: 'glass lobby', drawn: ['glass doors', 'indoor trees', 'staff', 'Jensen walking in'] },
      { at: 's4:between', name: 'day bridge', drawn: ['bridge of day tiles 12-23', 'river', 'dusk city', 'RESIGNED and BACK tags'] },
      { at: 's4', name: 'dusk balance', drawn: ['giant brass balance', 'gold coin mountain', 'Jensen on the pan', 'sunset city'] },
    ],
    sfx: [['s1:resigned', 'thump', 0.45]],
  }),
  makePiece('nb-fall', 'Story Short: a night newsstand covered in NVIDIA SCANDAL headlines; the staff email on a laptop with "...unfaithful to my wife." highlighted; a TV news studio with a shadowy figure, a ? and a CLASSIFIED US INTELLIGENCE file; Jensen walking down the HQ steps with a box; Colette Kress sitting down behind the CEO desk (INTERIM CEO); a trading floor whose wall chart falls from $239 to almost half', {
    canvas: 'tall', mood: 'dark', Component: NbFall,
    beats: [...beat('s5', ['', 'scandal', 'admitted', 'staff', 'unfaithful', 'wife']), ...beat('s6', ['', 'reports', 'women', 'suspected', 'intelligence', 'china']), ...beat('s7', ['', 'days', 'out', 'finance', 'kress', 'took']), ...beat('s8', ['', 'ran', 'by', 'friday', 'stock', 'half', 'high'])],
    scenes: [
      { at: 's5', name: 'newsstand', drawn: ['news kiosk with awning', 'racks of papers', 'night city', 'two readers', 'street lamps'] },
      { at: 's5:admitted', name: 'office laptop', drawn: ['open-plan office', 'laptop with email', 'highlighted line', 'mug'] },
      { at: 's6', name: 'tv studio', drawn: ['news screen', 'silhouette with ?', 'CLASSIFIED file', 'anchor desk', 'BREAKING ribbon'] },
      { at: 's6:suspected', name: 'rainy street', drawn: ['rainy night street', 'street lamp', 'shadowy figure', 'bench with SPY newspaper', 'city'] },
      { at: 's7', name: 'hq steps', drawn: ['HQ at night', 'steps', 'guard', 'Jensen with a box', 'trees and lamps'] },
      { at: 's7:kress', name: 'ceo office', drawn: ['big window', 'leather chair', 'desk', 'INTERIM CEO plate', 'lamp'] },
      { at: 's8', name: 'wall street rush', drawn: ['Wall St facade', 'flags', 'investors running', 'crowd', 'steps'] },
      { at: 's8', name: 'trading floor', drawn: ['wall chart falling', 'trading desks', 'monitors', 'two traders', 'ceiling lights'] },
    ],
    sfx: [],
  }),
  makePiece('nb-strong', 'Story Short: a bright chip factory with a belt of chips, robot arms, crates and a forklift; a loading dock where green crates stack to $116B beside A YEAR AGO (half) and a dotted EXPECTED $109B outline; the trading floor screen dropping anyway; a boardroom where investors stare at an empty CEO chair in a spotlight while a crate of chips is pushed aside', {
    canvas: 'tall', mood: 'light', Component: NbStrong,
    beats: [...beat('s9', ['', 'strange', 'business', 'stronger']), ...beat('s10', ['', 'months', 'sold', 'sixteen', 'billion', 'products', 'double', 'year', 'more', 'expected']), ...beat('s11', ['', 'fell']), ...beat('s12', ['', 'worried', 'chips', 'they', 'steer', 'him'])],
    scenes: [
      { at: 's9', name: 'chip factory', drawn: ['factory windows', 'conveyor of chips', 'robot arms', 'crates', 'forklift', 'workers'] },
      { at: 's10', name: 'quarter wall', drawn: ['AUG SEP OCT pages', 'lobby wall', 'THREE MONTHS board', 'indoor trees', 'staff member'] },
      { at: 's10:nvidia', name: 'truck dock', drawn: ['three NVIDIA trucks', 'warehouse', 'crates', 'worker'] },
      { at: 's10:more', name: 'analysts office', drawn: ['forecast board', 'EXPECTED vs ACTUAL cards', 'BEAT stamp', 'trading desks', 'analyst'] },
      { at: 's10', name: 'loading dock', drawn: ['dock', 'truck', 'crate stacks', 'expected outline', 'labels'] },
      { at: 's11', name: 'trading floor', drawn: ['wall chart', 'red arrow', 'trading desks', 'trader'] },
      { at: 's12', name: 'chip table', drawn: ['dark meeting room', 'lamp', 'table with GPU on velvet', 'four investors', 'name cards'] },
      { at: 's12', name: 'boardroom', drawn: ['wood panels', 'city window', 'empty CEO chair', 'investors', 'crate of chips'] },
    ],
    sfx: [],
  }),
  makePiece('nb-press', 'Story Short: a press room where the board chair says NO RETURN at the podium amid camera flashes; Jensen in his study reading "I would be honored to return."; employees outside HQ holding BRING JENSEN BACK signs; a Sunday breakfast table with a phone showing the President\'s post "I hope the Board of Nvidia rehires Jensen Huang"', {
    canvas: 'tall', mood: 'light', Component: NbPress,
    beats: [...beat('s13', ['', 'first', 'board', 'firm', '17th', 'not', 'back']), ...beat('s14', ['', 'same', 'jensen', 'honored', 'return']), ...beat('s15', ['', 'pressure', 'employees', 'customers', 'called', 'sunday', 'trump', 'rehire'])],
    scenes: [
      { at: 's13', name: 'board doors', drawn: ['corridor', 'double doors closing', 'BOARD IN SESSION sign', 'guard'] },
      { at: 's13', name: 'press room', drawn: ['logo wall', 'podium with microphones', 'board chair', 'press cameras', 'reporters'] },
      { at: 's14', name: 'study', drawn: ['bookshelves', 'night window', 'floor lamp', 'leather armchair', 'Jensen with phone'] },
      { at: 's15', name: 'board inbox', drawn: ['inbox screen', 'flood of emails', 'phones', 'office wall'] },
      { at: 's15:customers', name: 'customer ops', drawn: ['data centre racks', 'engineer on the phone', 'speech bubble', 'BIG CUSTOMER tag'] },
      { at: 's15', name: 'hq rally', drawn: ['HQ by day', 'employees with signs', 'crowd', 'trees'] },
      { at: 's15:sunday', name: 'breakfast table', drawn: ['sunny window', 'phone with post', 'breakfast plate', 'mug', 'wood table'] },
    ],
    sfx: [],
  }),
  makePiece('nb-back', 'Story Short: the boardroom at night where seven members raise their hands (7 OF 7 · YES); the lobby cheering WELCOME BACK JENSEN with paper confetti; the board statement on a desk with a Capitol view and a NO NATIONAL SECURITY RISK stamp; the trading floor turning green +30%; a giant NVDA jar refilling with gold coins', {
    canvas: 'tall', mood: 'light', Component: NbBack,
    beats: [...beat('s16', ['', 'monday', 'board', 'voted', 'unanimously', 'jensen', 'ceo']), ...beat('s17', ['', 'satisfied', 'honesty', 'lead', 'officials', 'told', 'return', 'security']), ...beat('s18', ['', 'market', 'hours', 'jumped', 'thirty', 'day', 'hundreds', 'back'])],
    scenes: [
      { at: 's16', name: 'hq sunrise', drawn: ['sunrise', 'HQ by day', 'MONDAY NOV 23 screen', 'news van', 'trees and lamps'] },
      { at: 's16', name: 'night boardroom vote', drawn: ['wood panels', 'night city window', 'seven members with hands up', 'long table', '7 OF 7 banner'] },
      { at: 's16:ceo', name: 'welcome lobby', drawn: ['glass lobby', 'WELCOME BACK screen', 'cheering staff', 'confetti', 'Jensen waving'] },
      { at: 's17:honesty', name: 'board meeting', drawn: ['boardroom', 'Jensen talking', 'board members nodding', 'long table'] },
      { at: 's17:senior', name: 'government call', drawn: ['video wall', 'officials', 'Capitol dome', 'board table', 'two members'] },
      { at: 's17', name: 'statement desk', drawn: ['window with Capitol dome', 'board statement', 'pen', 'stamp', 'desk'] },
      { at: 's18', name: 'ticker street', drawn: ['giant ticker', 'neon billboards', 'crowd looking up', 'dusk city'] },
      { at: 's18', name: 'green trading floor', drawn: ['wall chart rising', 'trading desks', 'celebrating traders', 'lights'] },
      { at: 's18:hundreds', name: 'coin jar', drawn: ['giant NVDA jar', 'gold coins', 'pedestal', 'desks'] },
    ],
    sfx: [['s16:unanimously', 'ding', 0.35]],
  }),
  makePiece('nb-end', 'Story Short: the same factory (SAME CUSTOMERS, SAME PRODUCTS); the CEO door plate flipping from INTERIM CEO · C. KRESS to CEO · JENSEN HUANG; KEY PERSON RISK — a towering green value stack balanced on Jensen\'s shoulders with a SHARE PRICE tag; an ONGOING investigation file under a magnifier; a congressional hearing room with MR. HUANG witness table and DEC 1 / DEC 3 pages; dawn at HQ with the value tower rising above Jensen at the door', {
    canvas: 'tall', mood: 'light', Component: NbEnd,
    beats: [...beat('s19', ['', 'changed', 'monday', 'factories', 'customers', 'products']), ...beat('s20', ['', 'only', 'name', 'door']), ...beat('s21', ['', 'key', 'risk', 'company', 'depends', 'person', 'part', 'share']),
      ...beat('s22', ['', 'over', 'investigation', 'running', 'december', 'questions', 'congress']), ...beat('s23', ['', 'founder', 'eleven', 'but', 'learned', 'trillions', 'hang', 'man'])],
    scenes: [
      { at: 's19', name: 'chip factory again', drawn: ['factory', 'conveyor', 'robot arms', 'crates', 'forklift'] },
      { at: 's19:customers', name: 'customer data centre', drawn: ['aisles of racks', 'green panels', 'engineer', 'SAME CUSTOMERS tag'] },
      { at: 's19:products', name: 'chip showroom', drawn: ['GPU on a plinth', 'spec cards', 'spotlight', 'SAME PRODUCTS tag'] },
      { at: 's20', name: 'ceo corridor', drawn: ['wood door', 'name plate', 'framed paintings', 'carpet'] },
      { at: 's21', name: 'wall street bull', drawn: ['Wall St facade', 'bronze bull', 'crowd', 'columns'] },
      { at: 's21:key', name: 'key person tower', drawn: ['value tower', 'Jensen carrying it', 'clouds', 'city', 'SHARE PRICE tag'] },
      { at: 's22', name: 'case file', drawn: ['investigation file', 'magnifier', 'desk lamp', 'wood panels'] },
      { at: 's22:december', name: 'hearing room', drawn: ['curved dais', 'seal', 'flags', 'witness table', 'DEC 1 and DEC 3 pages'] },
      { at: 's23:but', name: 'night aerial', drawn: ['night city from above', 'glowing HQ', 'value tower', 'roads'] },
      { at: 's23', name: 'hq dawn', drawn: ['HQ at dawn', 'rising value tower', 'Jensen at the door', 'trees and lamps'] },
    ],
    sfx: [],
  }),
]
