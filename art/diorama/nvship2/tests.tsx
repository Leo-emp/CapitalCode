// ============================================================ 2) TESTS 1 + 2 — results, then Washington (s6–s9)
// UPDATE 2026-11-23 (job 20261123-2130_nvidia-after-jensen-update) — new lines after the 17 Nov results + SEC report:
// s6 "Number one: the results. Last week, Nvidia reported its first numbers since he left."
// s7 "In three months, it sold almost one hundred and sixteen billion dollars' worth of products, more than Wall Street
//     expected. But the stock still fell."
// s8 "Number two: Washington. Reports say the SEC, America's stock market watchdog, is looking at Nvidia's accounting,
//     and on Friday the stock dropped fourteen percent. And on December 1st, Jensen has to answer lawmakers' questions in Congress."
// s9 "An investigation doesn't mean anyone did anything wrong. But until it's over, investors are nervous."
// A) The lighthouse on night rocks; its lantern holds a glowing sealed RESULTS envelope; a NOV 17 calendar page pins up on
//    "week"; on "numbers" the envelope flies out and opens.
// B) The harbour at night: three month cards AUG SEP OCT fan out; on "sixteen" a tall green crate stack rises to $116B; on
//    "expected" a dotted outline beside it shows what Wall Street EXPECTED ($109B) — the real stack is taller (beat);
//    on "fell" a red ticker board on the pier flips to an arrow down.
// C) The floodlit Capitol on the shore: on "accounting" a giant NVIDIA ACCOUNTS ledger opens on the lawn and a brass SEC
//    magnifier glides across its pages; on "fourteen" a red −14% pennant drops on the ticker post.
// D) The hearing room: Jensen at a table with two microphones and a MR. HUANG plate; a DEC 1 calendar pins up; red
//    question marks fly at him on "questions".
// E) Back on the lawn, close on the ledger under the magnifier: the page shows a big "?" (not proven); on "nervous"
//    three investors at the rail clutch their share certificates, worried.
// All motion is on cues (owner rule: backgrounds stay still).
import React from 'react'
import { Famous } from '../../covers/v2/famous'
import { arc, easeInOut, lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, win, type Beat } from '../shorts/hooks1117'
import { Prop } from '../shorts/tall'
import { BRASS, BRASSD, CREAM, FrontSea, INK, NightSea, NV, NVD, NVL, RED, ShareCert, Ship, TXT, WARM, WOOD, WOODD } from './kit'

// # the lighthouse: white tower with red bands on rocks; lantern room at the top holds `inside`
const Lighthouse: React.FC<{ x: number; y: number; children?: React.ReactNode }> = ({ x, y, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-220 40 Q-200 -40 -110 -50 Q0 -80 120 -46 Q220 -30 240 40 Z" fill="#2B333D" stroke={INK} strokeWidth={6} />
    <path d="M-120 -40 L-80 -520 L80 -520 L120 -40 Z" fill="#F4F1EA" stroke={INK} strokeWidth={6} />
    {[-380, -240, -110].map((by, k) => <path key={k} d={`M-95 ${by} L95 ${by} L100 ${by + 60} L-100 ${by + 60} Z`} fill={RED} opacity={0.95} />)}
    <rect x={-22} y={-110} width={44} height={70} rx={20} fill="#3A2414" stroke={INK} strokeWidth={4} />
    <rect x={-110} y={-540} width={220} height={26} rx={6} fill="#2B333D" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-680} width={160} height={140} rx={8} fill="#1D2A38" stroke={INK} strokeWidth={6} />
    <path d="M-100 -680 L0 -760 L100 -680 Z" fill={RED} stroke={INK} strokeWidth={6} />
    <g transform="translate(0 -610)">{children}</g>
    <rect x={-80} y={-680} width={160} height={140} rx={8} fill="none" stroke={BRASS} strokeWidth={5} />
    <path d="M-27 -680 V-540 M27 -680 V-540" stroke={BRASS} strokeWidth={3} opacity={0.6} />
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
// # a tear-off calendar page
const CalPage: React.FC<{ x: number; y: number; top: string; big: string; o: number; s?: number; r?: number }> = ({ x, y, top, big, o, s = 1, r = 0 }) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-120} width={240} height={220} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-120} width={240} height={64} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
    <text y={-74} textAnchor="middle" fill={CREAM} style={TXT(48, 3)}>{top}</text>
    <text y={60} textAnchor="middle" fill={INK} style={TXT(120)}>{big}</text>
    {[-70, 70].map((d) => <rect key={d} x={d - 8} y={-138} width={16} height={36} rx={6} fill={BRASSD} />)}
  </g>
)
// # a month card with three small sales bars
const Month: React.FC<{ x: number; y: number; label: string; o: number; r?: number }> = ({ x, y, label, o, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <rect x={-80} y={-100} width={160} height={190} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-100} width={160} height={46} rx={12} fill={RED} stroke={INK} strokeWidth={5} />
    <text y={-66} textAnchor="middle" fill={CREAM} style={TXT(36, 2)}>{label}</text>
    {[0, 1, 2].map((k) => <rect key={k} x={-56 + k * 40} y={40 - k * 30} width={30} height={30 + k * 30} rx={4} fill={NVL} stroke={INK} strokeWidth={3} />)}
  </g>
)
// # a stack of green NVIDIA crates `h` px tall (grows from the pier up), each crate with a chip mark
const CrateStack: React.FC<{ x: number; y: number; h: number; w?: number }> = ({ x, y, h, w = 170 }) => {
  const n = Math.max(0, Math.floor(h / 62))
  return (
    <g>
      {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${x} ${y - 62 * (k + 1)})`}>
        <rect x={-w / 2} y={0} width={w} height={60} rx={5} fill={k % 2 ? '#5E9300' : NV} stroke={INK} strokeWidth={5} />
        <rect x={-18} y={14} width={36} height={32} rx={4} fill={NVD} stroke={INK} strokeWidth={3} />
        <path d={`M${-w / 2 + 16} 8 V52 M${w / 2 - 16} 8 V52`} stroke={INK} strokeWidth={3} opacity={0.4} />
      </g>)}
    </g>
  )
}
// # the pier ticker board: a lamp-post sign that flips to an arrow (dir -1 down / 0 blank)
const Ticker: React.FC<{ x: number; y: number; down: number; label?: string }> = ({ x, y, down, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-8} y={0} width={16} height={260} fill={INK} />
    <rect x={-110} y={-150} width={220} height={150} rx={14} fill="#10202E" stroke={INK} strokeWidth={6} />
    <rect x={-96} y={-136} width={192} height={122} rx={8} fill="#0A1620" stroke={BRASS} strokeWidth={3} />
    <text y={-104} textAnchor="middle" fill={CREAM} style={TXT(30, 3)}>NVDA</text>
    {down > 0.01 && <g opacity={down} transform={`translate(0 ${-54 + 10 * down})`}>
      <path d="M-20 -34 H20 V0 H44 L0 40 L-44 0 H-20 Z" fill={RED} stroke={INK} strokeWidth={4} />
    </g>}
    {label && down > 0.01 && <g opacity={down} transform="translate(0 -230) rotate(-4)">
      <path d="M-60 -40 H70 L90 0 L70 40 H-60 Z" fill={RED} stroke={INK} strokeWidth={5} />
      <text x={8} y={18} textAnchor="middle" fill={CREAM} style={TXT(54)}>{label}</text>
    </g>}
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
// # the big open account book: two pages of ruled lines and number columns; `mark` shows a big ? on the right page
const Ledger: React.FC<{ x: number; y: number; s?: number; open: number; mark?: number }> = ({ x, y, s = 1, open, mark = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-330 40 L330 40 L310 70 L-310 70 Z" fill="#3A1E10" opacity={0.5} />
    <rect x={-320} y={-250} width={640} height={290} rx={14} fill="#6B2E1E" stroke={INK} strokeWidth={6} />
    <g transform={`translate(0 30) scale(1 ${lerp(0.1, 1, open)}) translate(0 -30)`}>
      <path d="M-300 -230 Q-150 -250 0 -226 L0 24 Q-150 4 -300 24 Z" fill="#FBF4E2" stroke={INK} strokeWidth={5} />
      <path d="M300 -230 Q150 -250 0 -226 L0 24 Q150 4 300 24 Z" fill="#F6EED8" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, r) => <g key={r}>
        <path d={`M-280 ${-196 + r * 30} H-20 M20 ${-196 + r * 30} H280`} stroke="#B9C7D6" strokeWidth={2} />
        <rect x={-270} y={-206 + r * 30} width={90 + ((r * 37) % 70)} height={10} rx={3} fill="#9AA3AE" />
        <rect x={-110} y={-206 + r * 30} width={70} height={10} rx={3} fill={NVD} opacity={0.7} />
        <rect x={40} y={-206 + r * 30} width={80 + ((r * 53) % 60)} height={10} rx={3} fill="#9AA3AE" />
        <rect x={200} y={-206 + r * 30} width={60} height={10} rx={3} fill={NVD} opacity={0.7} />
      </g>)}
      <text x={-150} y={-208 - 18} textAnchor="middle" fill={INK} style={TXT(30, 3)}>NVIDIA ACCOUNTS</text>
      {mark > 0.01 && <g opacity={mark} transform={`translate(150 -90) scale(${0.6 + 0.4 * mark})`}>
        <circle r={86} fill={WARM} opacity={0.5} />
        <text y={52} textAnchor="middle" fill={RED} style={TXT(170)}>?</text>
      </g>}
    </g>
  </g>
)
// # a brass magnifying glass with an SEC tag on the handle
const Magnifier: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -30 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-20} y={110} width={40} height={190} rx={16} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={-26} y={96} width={52} height={30} rx={8} fill={BRASSD} stroke={INK} strokeWidth={5} />
    <circle r={110} fill="#CFE7F2" opacity={0.35} />
    <circle r={110} fill="none" stroke={BRASS} strokeWidth={22} />
    <circle r={110} fill="none" stroke={INK} strokeWidth={5} />
    <circle r={88} fill="none" stroke={INK} strokeWidth={4} />
    <path d="M-60 -50 Q-40 -80 -8 -88" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
    <g transform="translate(0 220) rotate(30)"><rect x={-54} y={-26} width={108} height={52} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} />
      <text y={16} textAnchor="middle" fill={INK} style={TXT(42, 4)}>SEC</text></g>
  </g>
)
// # the night lawn in front of the Capitol: embankment, lamps, rail
const Shore: React.FC<{ id: string; f: number }> = ({ id, f }) => (
  <g>
    <NightSea id={id} f={f} hz={980} moonX={820} moonY={460} />
    <path d="M0 990 Q540 960 1080 990 L1080 1250 L0 1250 Z" fill="#1F3A2A" />
    <rect x={0} y={1180} width={1080} height={70} fill="#4A5260" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1180 V1250`} stroke="#2E3440" strokeWidth={4} />)}
    {[80, 500, 960].map((lx) => <g key={lx}><rect x={lx - 5} y={1060} width={10} height={120} fill={INK} /><circle cx={lx} cy={1056} r={16} fill={WARM} /><circle cx={lx} cy={1056} r={40} fill={WARM} opacity={0.2} /></g>)}
  </g>
)

const NvTests: React.FC<PieceProps> = ({ f, c, from }) => {
  const results = c('s6:results'), week = c('s6:week'), numbers = c('s6:numbers')
  const s7 = c('s7'), months = c('s7:months'), sixteen = c('s7:sixteen'), expected = c('s7:expected'), fell = c('s7:fell')
  const s8 = c('s8'), washington = c('s8:washington'), sec = c('s8:sec'), accounting = c('s8:accounting'), fourteen = c('s8:fourteen'), december = c('s8:december'), questions = c('s8:questions')
  const s9 = c('s9'), investigation = c('s9:investigation'), wrong = c('s9:wrong'), nervous = c('s9:nervous')
  // # phase windows overlap by 8 frames so there is never a blank blink
  const A = win(f, from - 10, s7 - 2, 8), B = win(f, s7 - 10, s8 - 2, 8), C = win(f, s8 - 10, december - 2, 8), D = win(f, december - 10, s9 - 2, 8), E = on(f, s9 - 10, 8)
  // # A: the envelope lifts out and opens
  const lift = easeInOut(span(f, numbers - 8, numbers + 14)), open = on(f, numbers + 6, 10)
  // # B: the real crate stack grows to $116B; the dotted "expected" outline is a bit shorter
  const grow = easeInOut(span(f, sixteen - 16, sixteen + 14))
  const H116 = 620, H109 = Math.round(H116 * 109.15 / 115.8)
  // # C/E: the SEC magnifier glides across the ledger on "accounting"; in E it settles over the right page
  const glide = easeInOut(span(f, accounting - 6, accounting + 40))
  const you: Beat[] = [[s9 - 10, 'think', 'thinking'], [nervous, 'despair', 'worried']]
  return (
    <g>
      {/* ------------------------------------------------ A) the lighthouse with the RESULTS envelope */}
      {A > 0.001 && <g opacity={A}>
        <NightSea id="nv2t" f={f} hz={900} moonX={820} moonY={470} />
        <Lighthouse x={300} y={1200}>
          {lift < 0.05 && <Envelope x={0} y={0} s={0.85} glow={on(f, results, 8)} />}
        </Lighthouse>
        <Ship x={790} y={1150} s={0.32} f={f} />
        <FrontSea id="nv2t" f={f} y={1190} />
        {lift >= 0.05 && <Envelope x={lerp(300, 650, lift)} y={560} s={lerp(0.85, 1.3, lift)} open={open} glow={0.6} />}
        <CalPage x={760} y={860} top="LAST WEEK" big="NOV 17" o={win(f, week - 4, numbers + 4, 8)} s={pop(f, week - 4) * 0.9} r={4} />
      </g>}
      {/* ------------------------------------------------ B) the harbour: three months of sales, stacked as crates */}
      {B > 0.001 && <g opacity={B}>
        <NightSea id="nv2h" f={f} hz={900} moonX={780} moonY={440} />
        {/* # the pier deck */}
        <path d="M0 1130 L1080 1130 L1080 1250 L0 1250 Z" fill={WOOD} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 92} 1130 V1250`} stroke={WOODD} strokeWidth={4} />)}
        {[60, 1020].map((px) => <rect key={px} x={px - 16} y={1080} width={32} height={60} rx={6} fill={WOODD} stroke={INK} strokeWidth={4} />)}
        {/* # three months fan out above the pier */}
        {[[90, 1100], [170, 1100], [130, 1050]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy})`}><rect x={-38} y={-26} width={76} height={52} rx={4} fill={NV} stroke={INK} strokeWidth={4} /><rect x={-10} y={-10} width={20} height={20} rx={3} fill={NVD} /></g>)}
        {['AUG', 'SEP', 'OCT'].map((m, k) => <Month key={m} x={150 + k * 150} y={560 + Math.abs(k - 1) * 20} label={m} r={(k - 1) * 6} o={win(f, s7 - 6 + k * 5, sixteen + 10, 8)} />)}
        {/* # what Wall Street expected: a dotted outline stack, a little shorter */}
        <g opacity={on(f, expected - 4, 8)}>
          <rect x={300 - 85} y={1130 - H109} width={170} height={H109} rx={8} fill="none" stroke={CREAM} strokeWidth={5} strokeDasharray="16 12" />
          <rect x={300 - 120} y={1130 - H109 - 70} width={240} height={56} rx={10} fill={CREAM} stroke={INK} strokeWidth={4} />
          <text x={300} y={1130 - H109 - 28} textAnchor="middle" fill={INK} style={TXT(40, 2)}>EXPECTED $109B</text>
        </g>
        {/* # the real sales: green crates rise to $116B */}
        <CrateStack x={540} y={1130} h={H116 * grow} />
        <g opacity={on(f, sixteen, 8)} transform={`translate(540 ${1130 - H116 * grow - 46}) scale(${pop(f, sixteen)})`}>
          <rect x={-110} y={-40} width={220} height={70} rx={12} fill={NVL} stroke={INK} strokeWidth={5} />
          <text y={16} textAnchor="middle" fill={INK} style={TXT(56, 2)}>$116B</text>
        </g>
        {/* # a gold tick beside the taller stack on "expected" */}
        <g opacity={on(f, expected + 8, 8)} transform={`translate(680 ${1130 - H116 - 20}) scale(${pop(f, expected + 8)})`}>
          <circle r={44} fill={BRASS} stroke={INK} strokeWidth={5} /><path d="M-20 0 L-4 18 L24 -18" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {/* # the NVDA ticker post on the pier flips to an arrow down on "fell" */}
        <Ticker x={880} y={870} down={on(f, fell - 2, 8)} />
      </g>}
      {/* ------------------------------------------------ C) Washington: the Capitol, the ledger and the SEC magnifier */}
      {C > 0.001 && <g opacity={C}>
        <Shore id="nv2c" f={f} />
        <Capitol x={190} y={1000} s={0.6} lit={on(f, washington, 10)} />
        <g opacity={on(f, sec - 6, 8)}><Ledger x={570} y={1030} s={0.56} open={on(f, sec - 4, 14)} /></g>
        <g opacity={on(f, sec - 2, 8)}><Magnifier x={lerp(500, 660, glide)} y={910} s={0.5} r={-30} /></g>
        <Ticker x={920} y={940} down={on(f, fourteen - 2, 8)} label="−14%" />
      </g>}
      {/* ------------------------------------------------ D) the hearing room: December 1st, lawmakers' questions */}
      {D > 0.001 && <g opacity={D}>
        <Shore id="nv2d" f={f} />
        <Capitol x={260} y={1000} s={0.82} lit={1} />
        <Famous who="jensen" mood={f >= questions ? 'worried' : 'calm'} x={720} y={1030} s={0.46} />
        <path d="M540 1040 L920 1040 L940 1200 L520 1200 Z" fill="#5A2E1C" stroke={INK} strokeWidth={6} />
        <rect x={530} y={1030} width={400} height={22} rx={6} fill="#7A4428" stroke={INK} strokeWidth={4} />
        <rect x={620} y={1110} width={200} height={44} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} /><text x={720} y={1144} textAnchor="middle" fill={INK} style={TXT(34, 3)}>MR. HUANG</text>
        {[650, 790].map((mx) => <g key={mx}><path d={`M${mx} 1030 L${mx + (mx < 720 ? 20 : -20)} 960`} stroke={INK} strokeWidth={6} /><rect x={mx + (mx < 720 ? 10 : -30)} y={930} width={20} height={36} rx={9} fill="#2A2A2A" stroke={INK} strokeWidth={3} /></g>)}
        <CalPage x={800} y={560} top="DECEMBER" big="1" o={on(f, december - 2, 8)} s={pop(f, december - 2) * 0.85} r={5} />
        {[0, 1, 2].map((k) => {
          const t = easeInOut(span(f, questions + k * 6, questions + k * 6 + 22))
          if (t <= 0) return null
          const p = arc({ x: 260, y: 600 }, { x: 560 + k * 80, y: 700 + k * 40 }, Math.min(1, t), 120)
          return <g key={k}><Prop id="question" x={p.x} y={p.y - 30} size={90} f={f} /></g>
        })}
      </g>}
      {/* ------------------------------------------------ E) not proof of wrongdoing — but investors are nervous */}
      {E > 0.001 && <g opacity={E}>
        <Shore id="nv2e" f={f} />
        <Capitol x={170} y={990} s={0.5} lit={1} />
        <Ledger x={610} y={880} s={0.95} open={1} mark={on(f, investigation, 10) * (0.6 + 0.4 * on(f, wrong, 8))} />
        <Magnifier x={760} y={760} s={0.75} r={-24} />
        {/* # three investors at the rail clutch their shares */}
        <g opacity={on(f, s9 - 6, 8)}>
          <Person f={f} who="investorF" beats={you} x={160} y={1255} s={0.6} />
          <Person f={f} who="investor" beats={[[s9 - 10, 'idle', 'thinking'], [nervous + 4, 'shock', 'worried']]} x={330} y={1255} s={0.6} />
          <Person f={f} who="investorF" beats={[[s9 - 10, 'idle', 'thinking'], [nervous + 8, 'despair', 'worried']]} x={930} y={1255} s={0.6} flip />
          <g opacity={on(f, nervous, 8)}>{[[160, 1000], [330, 1000], [930, 1000]].map(([sx, sy], k) => <ShareCert key={k} x={sx + 50} y={sy} s={0.38} r={-8 + k * 6} />)}</g>
        </g>
      </g>}
      <Headline f={f} y={300} lines={[[from, 'NO. 1: THE RESULTS', CREAM, 110], [s7, '3 MONTHS OF SALES', CREAM, 104], [sixteen, '$116 BILLION', NVL, 120], [expected, 'MORE THAN EXPECTED', WARM, 104], [fell, 'BUT THE STOCK FELL', RED, 108],
        [s8, 'NO. 2: WASHINGTON', CREAM, 104], [accounting, 'THE SEC CHECKS THE BOOKS', WARM, 96], [fourteen, '−14% ON FRIDAY', RED, 112], [december, 'DEC 1: CONGRESS', CREAM, 110],
        [s9, 'NOT PROOF OF WRONGDOING', CREAM, 92], [nervous, 'INVESTORS ARE NERVOUS', WARM, 100]]} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NV2_TESTS = makePiece('nv2-tests', 'Short (update 23 Nov): a red-banded lighthouse whose lantern holds a glowing RESULTS envelope, a NOV 17 page pins up and the envelope flies out and opens; on a night pier AUG SEP OCT month cards fan out, green NVIDIA crates stack up to $116B beside a dotted EXPECTED $109B outline with a gold tick, and the NVDA ticker post flips to a red arrow down; the floodlit Capitol where a giant NVIDIA ACCOUNTS ledger opens and a brass SEC magnifier glides across it while the ticker shows −14%; Jensen at a hearing table (MR. HUANG) under a DECEMBER 1 page with question marks flying at him; the ledger under the magnifier with a big ? and three worried investors clutching share certificates', {
  canvas: 'tall', mood: 'dark', Component: NvTests,
  beats: [...beat('s6', ['', 'results', 'week', 'numbers']), ...beat('s7', ['', 'months', 'sixteen', 'products', 'expected', 'fell']), ...beat('s8', ['', 'washington', 'reports', 'sec', 'watchdog', 'accounting', 'friday', 'fourteen', 'december', 'jensen', 'questions', 'congress']), ...beat('s9', ['', 'investigation', 'wrong', 'until', 'investors', 'nervous'])],
  scenes: [
    { at: 's6', name: 'lighthouse', drawn: ['lighthouse on rocks', 'RESULTS envelope', 'NOV 17 calendar page', 'cargo ship', 'moonlit sea'] },
    { at: 's7', name: 'night pier', drawn: ['wooden pier', 'month cards', 'NVIDIA crate stack', 'expected outline', 'NVDA ticker post'] },
    { at: 's8', name: 'capitol lawn', drawn: ['Capitol dome', 'NVIDIA ACCOUNTS ledger', 'SEC magnifier', 'ticker with -14%', 'lamps and embankment'] },
    { at: 's8:december', name: 'hearing', drawn: ['Jensen at hearing table', 'microphones', 'MR. HUANG plate', 'DECEMBER 1 page', 'Capitol'] },
    { at: 's9', name: 'ledger close-up', drawn: ['open ledger with ?', 'SEC magnifier', 'three worried investors', 'share certificates'] },
  ],
  sfx: [['s6:week', 'pop', 0.4], ['s6:numbers', 'whoosh', 0.3], ['s7:expected', 'ding', 0.3], ['s7:fell', 'swish', 0.4], ['s8:fourteen', 'thump', 0.45], ['s8:questions', 'pop', 0.3]] })
