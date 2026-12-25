// ============================================================ 2) TESTS 1 + 2 — the lighthouse and the Capitol (s6–s8)
// s6 "Number one: this Tuesday, Nvidia reports its first results since he left."
// s7 "Those numbers cover months when he was still in charge, so the real test is what the company says about the year ahead."
// s8 "Number two: Washington. Jensen is expected to answer lawmakers' questions in Congress, so the headlines won't stop soon."
// A) A lighthouse on the rocks; in its lantern room, instead of a lamp, a glowing sealed RESULTS envelope. A TUESDAY
//    calendar page pins up. On "numbers" the envelope opens and three month cards fan out, each wearing the captain's
//    cap ("still in charge"); on "test" the beam swings out over the dark sea and lights a fog bank: 2027?
// B) The Capitol dome glows on the shore; Jensen sits at a hearing table with microphones; question marks fly at him
//    from the dome, then newspapers flap up like gulls and keep circling.
import React from 'react'
import { Famous } from '../../covers/v2/famous'
import { arc, easeInOut, lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, win } from '../shorts/hooks1117'
import { BRASS, BRASSD, CaptainCap, CREAM, FOG, FrontSea, INK, NightSea, NVL, Paper, RED, Ship, TXT, WARM } from './kit'

// # the lighthouse: white tower with red bands on rocks; lantern room at the top holds `inside`
const Lighthouse: React.FC<{ x: number; y: number; f: number; beam: number; beamOn: number; children?: React.ReactNode }> = ({ x, y, f, beam, beamOn, children }) => (
  <g transform={`translate(${x} ${y})`}>
    {/* # the beam (drawn first so it sits behind the lantern) */}
    {beamOn > 0.001 && <g opacity={beamOn} transform={`translate(0 -600) rotate(${beam})`}><path d="M0 -40 L900 -170 L900 170 L0 40 Z" fill={WARM} opacity={0.28} /></g>}
    <path d="M-220 40 Q-200 -40 -110 -50 Q0 -80 120 -46 Q220 -30 240 40 Z" fill="#2B333D" stroke={INK} strokeWidth={6} />
    <path d="M-120 -40 L-80 -520 L80 -520 L120 -40 Z" fill="#F4F1EA" stroke={INK} strokeWidth={6} />
    {[-380, -240, -110].map((by, k) => <path key={k} d={`M${-95 + (by + 520) * -0.0} ${by} L${95} ${by} L${100} ${by + 60} L${-100} ${by + 60} Z`} fill={RED} opacity={0.95} />)}
    <rect x={-22} y={-110} width={44} height={70} rx={20} fill="#3A2414" stroke={INK} strokeWidth={4} />
    <rect x={-110} y={-540} width={220} height={26} rx={6} fill="#2B333D" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-680} width={160} height={140} rx={8} fill="#1D2A38" stroke={INK} strokeWidth={6} />
    <path d="M-100 -680 L0 -760 L100 -680 Z" fill={RED} stroke={INK} strokeWidth={6} />
    <g transform="translate(0 -610)">{children}</g>
    <rect x={-80} y={-680} width={160} height={140} rx={8} fill="none" stroke={BRASS} strokeWidth={5} />
    <path d="M-27 -680 V-540 M27 -680 V-540" stroke={BRASS} strokeWidth={3} opacity={0.6} />
    <path d="M-60 40 q30 -20 60 0 q30 20 60 0" stroke="#8FD3E2" strokeWidth={4} fill="none" opacity={0.6 + 0.3 * Math.sin(f / 7)} />
  </g>
)
// # a sealed envelope (open 0..1 lifts the flap)
const Envelope: React.FC<{ x: number; y: number; s?: number; open?: number; glow?: number }> = ({ x, y, s = 1, open = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r={110} fill={WARM} opacity={0.4 * glow} />}
    <rect x={-80} y={-50} width={160} height={100} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
    <path d={`M-80 -50 L0 ${lerp(10, -110, open)} L80 -50`} fill={open > 0.5 ? '#E9DFC6' : 'none'} stroke={INK} strokeWidth={5} />
    {open < 0.5 && <circle cx={0} cy={6} r={16} fill={RED} stroke={INK} strokeWidth={3} />}
    <text y={42} textAnchor="middle" fill={INK} style={TXT(26, 2)}>RESULTS</text>
  </g>
)
// # a month card with a little captain's cap on top (he was still in charge)
const Month: React.FC<{ x: number; y: number; label: string; cap: number; o: number; r?: number }> = ({ x, y, label, cap, o, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <rect x={-80} y={-100} width={160} height={190} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-100} width={160} height={46} rx={12} fill={RED} stroke={INK} strokeWidth={5} />
    <text y={-66} textAnchor="middle" fill={CREAM} style={TXT(36, 2)}>{label}</text>
    {[0, 1, 2].map((k) => <rect key={k} x={-56 + k * 40} y={40 - k * 30} width={30} height={30 + k * 30} rx={4} fill={NVL} stroke={INK} strokeWidth={3} />)}
    <g opacity={cap}><CaptainCap x={0} y={-112} s={0.42 * (0.6 + 0.4 * cap)} /></g>
  </g>
)
// # the Capitol: steps, colonnade, drum and ribbed dome, warmly floodlit at night
const Capitol: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-200} rx={300} ry={260} fill={WARM} opacity={0.12 * lit} />
    <rect x={-210} y={-60} width={420} height={60} fill="#E7E1D2" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-200 + k * 8} y={-8 - k * 10} width={400 - k * 16} height={10} fill="#D9D2C0" />)}
    <rect x={-180} y={-150} width={360} height={90} fill="#EFEADF" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-168 + k * 40} y={-144} width={16} height={80} fill="#D6CFBD" />)}
    <path d="M-200 -150 L0 -200 L200 -150 Z" fill="#E7E1D2" stroke={INK} strokeWidth={5} />
    <rect x={-110} y={-260} width={220} height={70} fill="#EFEADF" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-100 + k * 30} y={-254} width={12} height={58} fill="#D6CFBD" />)}
    <path d="M-120 -260 Q-120 -420 0 -430 Q120 -420 120 -260 Z" fill="#F4F0E6" stroke={INK} strokeWidth={6} />
    {[-80, -40, 0, 40, 80].map((d) => <path key={d} d={`M${d} -262 Q${d * 0.6} -400 0 -428`} stroke="#CFC7B4" strokeWidth={4} fill="none" />)}
    <rect x={-22} y={-470} width={44} height={42} fill="#EFEADF" stroke={INK} strokeWidth={4} />
    <path d="M-8 -470 L0 -500 L8 -470 Z" fill="#B8AE98" stroke={INK} strokeWidth={3} />
    {[-130, -70, 70, 130].map((wx) => <rect key={wx} x={wx - 10} y={-120} width={20} height={30} fill={WARM} opacity={0.8 * lit} />)}
  </g>
)

const NvTests: React.FC<PieceProps> = ({ f, c, from }) => {
  const one = c('s6:one'), tuesday = c('s6:tuesday'), results = c('s6:results'), left = c('s6:left')
  const numbers = c('s7:numbers'), months = c('s7:months'), charge = c('s7:charge'), test = c('s7:test'), year = c('s7:year'), ahead = c('s7:ahead')
  const s8 = c('s8'), washington = c('s8:washington'), jensen = c('s8:jensen'), questions = c('s8:questions'), congress = c('s8:congress'), headlines = c('s8:headlines'), stop = c('s8:stop')
  const A = win(f, from - 10, s8 - 2, 8), B = on(f, s8 - 10, 8)
  // # A: the envelope lifts out and opens; months fan out; then the beam swings into the fog
  const lift = easeInOut(span(f, numbers - 8, numbers + 14)), open = on(f, numbers + 6, 10)
  const envP = { x: lerp(300, 650, lift), y: lerp(560, 560, lift) }
  const cards = win(f, months - 4, test + 6, 8)
  const beamOn = on(f, test - 4, 10), beam = lerp(-6, 8, easeInOut(span(f, test, year + 4)))
  const future = on(f, year, 10)
  return (
    <g>
      {A > 0.001 && <g opacity={A}>
        <NightSea id="nvt" f={f} hz={900} moonX={820} moonY={470} />
        {/* # the fog bank on the horizon that the beam lights up: 2027? */}
        <g opacity={0.35 + 0.65 * beamOn}>
          {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={560 + k * 110 + Math.sin(f / 30 + k) * 14} cy={880 + (k % 2) * 30} rx={170} ry={60} fill={FOG} opacity={0.25 + 0.35 * future} />)}
          <g opacity={future} transform={`translate(760 ${lerp(900, 870, future)}) scale(${pop(f, year)})`}><text textAnchor="middle" fill={INK} style={TXT(110, 4)}>NEXT YEAR?</text></g>
        </g>
        <Lighthouse x={300} y={1200} f={f} beam={beam} beamOn={beamOn}>
          {lift < 0.05 && <Envelope x={0} y={0} s={0.85} glow={on(f, results, 8) * (0.8 + 0.2 * Math.sin(f / 4))} />}
        </Lighthouse>
        <Ship x={790} y={1150} s={0.32} f={f} />
        <FrontSea id="nvt" f={f} y={1190} />
        {/* # the RESULTS envelope flies out of the lantern and opens */}
        {lift >= 0.05 && <g opacity={1 - on(f, test, 8)}><Envelope x={envP.x} y={envP.y} s={lerp(0.85, 1.2, lift)} open={open} glow={0.6} /></g>}
        {/* # the TUESDAY calendar page */}
        <g opacity={win(f, tuesday - 4, numbers, 8)} transform={`translate(720 640) rotate(4) scale(${pop(f, tuesday - 4)})`}>
          <rect x={-120} y={-120} width={240} height={220} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} />
          <rect x={-120} y={-120} width={240} height={64} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
          <text y={-74} textAnchor="middle" fill={CREAM} style={TXT(48, 3)}>TUESDAY</text>
          <text y={60} textAnchor="middle" fill={INK} style={TXT(120)}>17</text>
          {[-70, 70].map((d) => <rect key={d} x={d - 8} y={-138} width={16} height={36} rx={6} fill={BRASSD} />)}
        </g>
        {/* # three months, each still wearing his cap */}
        {['AUG', 'SEP', 'OCT'].map((m, k) => <Month key={m} x={520 + k * 190} y={760} label={m} r={(k - 1) * 5} o={cards * on(f, months - 4 + k * 4, 8)} cap={on(f, charge + k * 3, 8)} />)}
      </g>}
      {B > 0.001 && <g opacity={B}>
        <NightSea id="nvt2" f={f} hz={980} moonX={820} moonY={460} />
        {/* # the shore: a stone embankment with lawn and lamps */}
        <path d="M0 990 Q540 960 1080 990 L1080 1250 L0 1250 Z" fill="#1F3A2A" />
        <rect x={0} y={1180} width={1080} height={70} fill="#4A5260" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1180 V1250`} stroke="#2E3440" strokeWidth={4} />)}
        {[80, 500, 960].map((lx) => <g key={lx}><rect x={lx - 5} y={1060} width={10} height={120} fill={INK} /><circle cx={lx} cy={1056} r={16} fill={WARM} /><circle cx={lx} cy={1056} r={40} fill={WARM} opacity={0.2} /></g>)}
        <Capitol x={290} y={1000} s={0.82} lit={on(f, washington, 10)} />
        {/* # the hearing table: Jensen behind it, two microphones */}
        <Famous who="jensen" mood={f >= questions ? 'worried' : 'calm'} x={720} y={1030} s={0.46} />
        <path d="M540 1040 L920 1040 L940 1200 L520 1200 Z" fill="#5A2E1C" stroke={INK} strokeWidth={6} />
        <rect x={530} y={1030} width={400} height={22} rx={6} fill="#7A4428" stroke={INK} strokeWidth={4} />
        <rect x={620} y={1110} width={200} height={44} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} /><text x={720} y={1144} textAnchor="middle" fill={INK} style={TXT(34, 3)}>MR. HUANG</text>
        {[650, 790].map((mx) => <g key={mx}><path d={`M${mx} 1030 L${mx + (mx < 720 ? 20 : -20)} 960`} stroke={INK} strokeWidth={6} /><rect x={mx + (mx < 720 ? 10 : -30)} y={930} width={20} height={36} rx={9} fill="#2A2A2A" stroke={INK} strokeWidth={3} /></g>)}
        {/* # lawmakers' questions fly from the dome */}
        {[0, 1, 2].map((k) => {
          const t = easeInOut(span(f, questions + k * 6, questions + k * 6 + 22))
          if (t <= 0) return null
          const p = arc({ x: 300, y: 620 }, { x: 600 + k * 70, y: 640 + k * 30 }, Math.min(1, t), 120)
          return <text key={k} x={p.x} y={p.y} textAnchor="middle" fill={RED} opacity={1 - on(f, headlines, 8)} style={TXT(90)}>?</text>
        })}
        {/* # newspapers flap up like gulls and keep circling */}
        {Array.from({ length: 7 }, (_, k) => {
          const at = headlines + k * 4
          if (f < at) return null
          const t = (f - at) / 50 + k
          const x = 500 + Math.cos(t * 1.3) * (260 + (k % 3) * 60), y = 600 + Math.sin(t * 1.3) * 90 - (k % 2) * 60
          return <g key={k} opacity={on(f, at, 6)}><Paper x={x} y={y} s={0.75} f={f} k={k} /></g>
        })}
        <FrontSea id="nvt2" f={f} y={1250} />
      </g>}
      <Headline f={f} y={300} lines={[[from, 'NO. 1: RESULTS', CREAM, 110], [tuesday, 'THIS TUESDAY', WARM, 120], [numbers, 'MONTHS HE RAN', CREAM, 110], [test, 'THE REAL TEST: THE YEAR AHEAD', NVL, 92],
        [s8, 'NO. 2: WASHINGTON', CREAM, 104], [questions, 'QUESTIONS IN CONGRESS', WARM, 96], [headlines, 'HEADLINES WON\'T STOP', RED, 100]]} />
      {void one}{void left}{void ahead}{void jensen}{void congress}{void stop}{void BRASS}
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NV_TESTS = makePiece('nv-tests', 'Short: a red-banded lighthouse on night rocks whose lantern holds a glowing sealed RESULTS envelope while a TUESDAY 17 calendar page pins up; the envelope flies out and opens and three month cards AUG SEP OCT fan out, each wearing the captain\'s cap; the beam swings over the dark sea into a fog bank: 2027?; then the floodlit Capitol on the shore, Jensen at a hearing table with two microphones and a MR. HUANG plate, red question marks flying from the dome and newspapers flapping up like gulls and circling (HEADLINES WON\'T STOP)', {
  canvas: 'tall', mood: 'dark', Component: NvTests,
  beats: [...beat('s6', ['', 'one', 'tuesday', 'results', 'left']), ...beat('s7', ['', 'numbers', 'months', 'charge', 'test', 'year', 'ahead']), ...beat('s8', ['', 'washington', 'jensen', 'questions', 'congress', 'headlines', 'stop'])],
  sfx: [['s6:tuesday', 'pop', 0.4], ['s7:numbers', 'whoosh', 0.3], ['s7:test', 'riser', 0.25], ['s8:washington', 'thump', 0.4], ['s8:headlines', 'flutter', 0.4]] })
