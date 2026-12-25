// ============================================================ 5) NO. 3 — THE NEW BOSS (s21–s25)
// s21 "Which brings us to number three, the one that decides everything: the new boss."
// s22 "Right now, Nvidia's finance chief, Colette Kress, is running the company, but only until a permanent CEO is found."
// s23 "Analysts are already naming insiders, like Ian Buck, who runs a big part of Nvidia's data centre business. And the board says it will look outside too."
// s24 "And the next boss can matter a lot. Here's one famous example."
// s25 "When Steve Jobs handed Apple to Tim Cook in 2011, Apple grew about fourteen times bigger over the next fifteen years."
// A) The chart: the little ship reaches the big gold buoy 3.
// B) The bridge: the captain's cap rests on the helm. Colette Kress takes the wheel's side with her ledger; an hourglass
//    on the console runs (only until…); a ? over the cap. Ian Buck climbs up through the deck hatch; through the window
//    the lights of outside ships appear on the horizon, each with a ?.
// C) Dawn, another harbour: Jobs hands the captain's cap to Cook on the pier; then the white APPLE liner grows from a
//    small boat into a giant ship (×14).
import React from 'react'
import { arc, easeInOut, lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, Sky, hand, win, type Beat } from '../shorts/hooks1117'
import { Prop } from '../shorts/tall'
import { Label } from '../charts'
import { BRASS, BRASSD, BridgeRoom, CaptainCap, Console, CREAM, FrontSea, Helm, INK, NV, NVL, RED, SeaChart, Ship, TXT, WARM, WOOD, WOODD, wave } from './kit'

// # an hourglass whose sand runs from top to bottom (t 0..1)
const Hourglass: React.FC<{ x: number; y: number; t: number; f: number }> = ({ x, y, t, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-170} width={92} height={14} rx={4} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-46} y={-6} width={92} height={14} rx={4} fill={WOOD} stroke={INK} strokeWidth={4} />
    <path d="M-36 -156 Q-36 -100 0 -84 Q36 -100 36 -156 Z" fill="#DDEFF5" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
    <path d="M-36 -6 Q-36 -62 0 -78 Q36 -62 36 -6 Z" fill="#DDEFF5" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
    <path d={`M${-30 * (1 - t)} ${-150 + 50 * t} Q0 ${-90} ${30 * (1 - t)} ${-150 + 50 * t} L0 -88 Z`} fill={WARM} />
    <path d={`M-30 -8 Q0 ${-8 - 50 * t} 30 -8 Z`} fill={WARM} />
    <path d="M0 -86 V-10" stroke={WARM} strokeWidth={3} strokeDasharray={`4 ${4 + Math.sin(f / 2)}`} />
  </g>
)

const NvBoss: React.FC<PieceProps> = ({ f, c, from }) => {
  const three = c('s21:three'), decides = c('s21:decides'), boss21 = c('s21:boss')
  const s22 = c('s22'), finance = c('s22:finance'), kress = c('s22:kress'), running = c('s22:running'), permanent = c('s22:permanent'), found = c('s22:found')
  const analysts = c('s23:analysts'), ian = c('s23:ian'), buck = c('s23:buck'), runs = c('s23:runs'), data = c('s23:data'), business = c('s23:business'), board = c('s23:board'), outside = c('s23:outside')
  const s24 = c('s24'), matter = c('s24:matter'), example = c('s24:example')
  const s25 = c('s25'), steve = c('s25:steve'), handed = c('s25:handed'), cook = c('s25:cook'), grew = c('s25:grew'), fourteen = c('s25:fourteen'), fifteen = c('s25:fifteen')
  const A = win(f, from - 10, s22 - 2, 8), B = win(f, s22 - 10, s24 - 2, 8), C = on(f, s24 - 10, 8)
  // # B: Colette at the helm's side, Ian rises from the hatch
  const col: Beat[] = [[s22 - 10, 'walkA', 'smiling', 'walkB', 10], [finance, 'holdUp', 'smiling'], [running, 'confident', 'smiling'], [permanent, 'present', 'thinking'], [ian, 'idle', 'neutral']]
  const colX = lerp(1100, 790, easeInOut(span(f, s22 - 10, finance + 6)))
  const chp = hand(f, col, colX, 1265, 0.8)
  const rise = easeInOut(span(f, ian - 10, buck + 8))
  const ianB: Beat[] = [[ian - 10, 'reachUp', 'smiling'], [buck + 4, 'waveA', 'smiling', 'waveB', 12], [runs, 'present', 'smiling'], [business, 'thumbsUp', 'smiling'], [board, 'idle', 'neutral'], [outside, 'lookFar', 'thinking']]
  const glass = span(f, permanent, s24)
  // # C: Jobs hands the cap to Cook, then the Apple ship grows
  const jobs: Beat[] = [[s24 - 10, 'idle', 'smiling'], [steve, 'present', 'smiling'], [handed, 'offer', 'smiling'], [cook + 10, 'idle', 'smiling']]
  const cookB: Beat[] = [[s24 - 10, 'idle', 'neutral'], [handed + 6, 'receive', 'smiling'], [cook + 10, 'celebrate', 'smiling']]
  const jh = hand(f, jobs, 260, 1265, 0.7)
  const capT = easeInOut(span(f, handed, handed + 22))
  const capP = arc({ x: jh.x, y: jh.y - 20 }, { x: 470, y: 1265 - 0.7 * 640 }, capT, 140)
  const people = 1 - on(f, grew, 12)
  const grow = easeInOut(span(f, grew, fifteen + 20))
  return (
    <g>
      {A > 0.001 && <g opacity={A}><SeaChart f={f} at={lerp(2, 2.98, easeInOut(span(f, from, decides + 10)))} big3={on(f, three, 10)} /></g>}
      {B > 0.001 && <g opacity={B}>
        <BridgeRoom id="nvb" f={f} />
        {/* # outside ships' lights on the horizon, each with a ? */}
        {[[200, 700], [640, 690], [880, 705]].map(([x, y], k) => <g key={k} opacity={on(f, outside - 4 + k * 4, 8)}>
          <path d={`M${x - 50} ${y} L${x + 50} ${y} L${x + 36} ${y + 18} L${x - 40} ${y + 18} Z`} fill="#1C2A38" stroke={CREAM} strokeWidth={2} />
          <rect x={x - 30} y={y - 20} width={24} height={20} fill="#1C2A38" stroke={CREAM} strokeWidth={2} /><circle cx={x + 10} cy={y - 10} r={6} fill={WARM} />
          <text x={x} y={y - 34} textAnchor="middle" fill={WARM} style={TXT(60)}>?</text></g>)}
        <Console f={f} />
        <Hourglass x={110} y={990} t={glass} f={f} />
        <g opacity={on(f, permanent, 8)}><Label x={110} y={790} text="UNTIL…" size={32} font="Bebas Neue" color={WARM} /></g>
        <Helm x={500} y={890} r={96} spin={Math.sin(f / 30) * 6} />
        <CaptainCap x={500} y={760 + Math.sin(f / 14) * 2} s={0.62} />
        <g opacity={on(f, found - 4, 8)} transform={`translate(500 ${lerp(670, 640, on(f, found, 12))}) scale(${pop(f, found - 4)})`}><Prop id="question" x={0} y={0} size={100} f={f} /></g>
        {/* # Colette Kress with her ledger */}
        <Person f={f} who="investorF" beats={col} x={colX} y={1265} s={0.8} />
        <g transform={`translate(${chp.x + 6} ${chp.y - 44}) rotate(-6)`}><rect x={-48} y={-60} width={96} height={120} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((k) => <rect key={k} x={-30 + k * 22} y={30 - (k + 1) * 22} width={16} height={(k + 1) * 22} fill={NV} />)}</g>
        <g opacity={on(f, kress - 4, 8)}><rect x={colX - 140} y={1300} width={280} height={56} rx={10} fill={INK} stroke={BRASS} strokeWidth={4} /><text x={colX} y={1342} textAnchor="middle" fill={WARM} style={TXT(42, 2)}>COLETTE KRESS</text></g>
        {/* # Ian Buck climbs up through the deck hatch (the hatch lip hides his legs while he climbs) */}
        {rise > 0.001 && <g>
          <ellipse cx={270} cy={1272} rx={110} ry={20} fill="#120A04" />
          <Person f={f} who="coder" beats={ianB} x={270} y={lerp(1640, 1265, rise)} s={0.75} />
          <rect x={150} y={1280} width={240} height={400} fill="#4A2E18" />
          <rect x={150} y={1276} width={240} height={12} rx={4} fill={BRASSD} />
          {/* # his data-centre server rack: pops on "data", lights blink on "business" */}
          <g opacity={on(f, runs - 2, 8)} transform={`translate(410 1180) scale(${pop(f, runs - 2)})`}><rect x={-34} y={-130} width={68} height={130} rx={6} fill="#1C2430" stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={-26} y={-120 + r * 24} width={52} height={18} rx={3} fill="#2C3644" /><circle cx={16} cy={-111 + r * 24} r={4} fill={f >= data && Math.sin(f / 3 + r * 1.3) > 0 ? NVL : '#3A4A3A'} /></g>)}</g>
          <g opacity={on(f, buck - 2, 8)}><rect x={150} y={1300} width={240} height={56} rx={10} fill={INK} stroke={NVL} strokeWidth={4} /><text x={270} y={1342} textAnchor="middle" fill={NVL} style={TXT(42, 2)}>IAN BUCK</text></g>
        </g>}
      </g>}
      {C > 0.001 && <g opacity={C}>
        <Sky id="nvb-dawn" top="#3B2A6A" bottom="#FF9E7A" />
        <circle cx={800} cy={760} r={90} fill="#FFE0A8" opacity={0.9} />
        <rect x={0} y={800} width={1080} height={1120} fill="#2F5470" />
        {Array.from({ length: 5 }, (_, r) => <path key={r} d={wave(830 + r * r * 14, 8 + r * 3, f * (0.6 + r * 0.2) + r * 30)} stroke="#6FA2C0" strokeWidth={3 + r} fill="none" opacity={0.55} />)}
        <Ship x={lerp(700, 520, grow)} y={lerp(930, 1060, grow)} s={lerp(0.3, 0.92, grow)} f={f} tone="apple" />
        {/* # the apple flag on the mast */}
        {(() => { const s = lerp(0.3, 0.92, grow), mx = lerp(700, 520, grow) + 360 * s, my = lerp(930, 1060, grow) - 236 * s
          return <g transform={`translate(${mx} ${my}) scale(${s})`}><path d="M0 0 L0 -60" stroke={INK} strokeWidth={6} /><path d="M0 -60 L80 -46 L0 -30 Z" fill={CREAM} stroke={INK} strokeWidth={4} /><circle cx={34} cy={-44} r={9} fill={RED} /></g> })()}
        <FrontSea id="nvb-apl" f={f} y={lerp(980, 1120, grow)} />
        {/* # the pier with Jobs and Cook */}
        <g opacity={people}>
          <rect x={0} y={1250} width={680} height={670} fill={WOODD} /><rect x={0} y={1250} width={680} height={18} fill={WOOD} stroke={INK} strokeWidth={4} />
          <Person f={f} who="investor" beats={jobs} x={260} y={1265} s={0.7} />
          <Person f={f} who="buyer" beats={cookB} x={470} y={1265} s={0.7} flip />
          <Label x={260} y={1330} text="JOBS" size={48} font="Bebas Neue" color={CREAM} o={on(f, steve, 8)} />
          <Label x={470} y={1330} text="COOK" size={48} font="Bebas Neue" color={CREAM} o={on(f, cook - 2, 8)} />
        </g>
        {people > 0.001 && <g opacity={people}><CaptainCap x={capT > 0 ? capP.x : jh.x} y={capT > 0 ? capP.y : jh.y - 20} s={0.5} r={capT * 8} /></g>}
        <g opacity={on(f, fifteen - 4, 8)}><rect x={300} y={1300} width={400} height={70} rx={12} fill={INK} /><text x={500} y={1350} textAnchor="middle" fill={WARM} style={TXT(54, 3)}>2011 → 2026</text></g>
      </g>}
      <Headline f={f} y={300} lines={[[from, 'NO. 3: THE NEW BOSS', BRASS, 106], [s22, 'FOR NOW: THE FINANCE CHIEF', CREAM, 86], [permanent, 'ONLY UNTIL A NEW CEO', WARM, 96], [analysts, 'INSIDER… OR OUTSIDER?', NVL, 96],
        [s24, 'THE BOSS MATTERS', CREAM, 110], [s25, 'JOBS → COOK, 2011', CREAM, 104], [fourteen, 'APPLE GREW ×14', NVL, 120]]} />
      {void boss21}{void matter}{void example}{void NVL}{void RED}{void BRASSD}
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NV_BOSS = makePiece('nv-boss', 'Short: the sea chart, the little ship reaches the big glowing gold buoy 3 (NO. 3: THE NEW BOSS); back on the bridge the captain\'s cap rests on the helm while Colette Kress walks in with her ledger (COLETTE KRESS plate), an hourglass runs on the console (UNTIL…) and a ? hangs over the cap; Ian Buck climbs up through the deck hatch and waves (IAN BUCK) as the lights of outside ships appear on the horizon, each with a ? (INSIDER… OR OUTSIDER?); a dawn harbour where Jobs hands the captain\'s cap to Cook on the pier, then a small white APPLE boat grows into a giant liner (2011 → 2026, APPLE GREW ×14)', {
  canvas: 'tall', mood: 'dark', Component: NvBoss,
  beats: [...beat('s21', ['', 'three', 'decides', 'boss']), ...beat('s22', ['', 'finance', 'kress', 'running', 'permanent', 'found']), ...beat('s23', ['', 'analysts', 'ian', 'buck', 'runs', 'data', 'business', 'board', 'outside']),
    ...beat('s24', ['', 'matter', 'example']), ...beat('s25', ['', 'steve', 'handed', 'cook', 'grew', 'fourteen', 'fifteen'])],
  sfx: [['s21:three', 'chime', 0.4], ['s22:kress', 'pop', 0.3], ['s22:permanent', 'tick', 0.3], ['s23:buck', 'pop', 0.3], ['s23:outside', 'whoosh', 0.3], ['s25:handed', 'swish', 0.3], ['s25:fourteen', 'riser', 0.3]] })
