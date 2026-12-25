// ---------------------------------------------------------------- s124–s135: the fights (authors, the US government)
// A) s124–s127 an author holds a book; the lantern sits behind a tall wall of books on "books"; a LAWSUIT paper flies on
//             "sued"; a laptop downloads books under a pirate flag on "pirated"; a courthouse: two signs, TRAINING ON BOOKS:
//             FAIR USE (tick) on "fair use" and PIRATED COPIES: TO TRIAL on "trial"; a $1.5B bag on "one point five".
// B) s128–s130 night: a paper Pentagon; a contract paper UP TO $200M · 2 YEARS on "two hundred"; two limit cards with
//             drawings: an eye over little houses (MASS SURVEILLANCE OF AMERICANS) and a drone (FULLY AUTONOMOUS WEAPONS),
//             each crossed on its word.
// C) s131–s132 February 2026: a letter DROP THE LIMITS slides in on "demanded"; Dario makes a firm no on "no"; plugs are
//             pulled out of three federal buildings on "stop using"; a SUPPLY-CHAIN RISK stamp on "risk".
// D) s133–s135 two courthouses: one gets a tick (LARGELY SIDED WITH ANTHROPIC), the APPEALS COURT gets a cross (UPHELD
//             ONE LABEL); an hourglass ASKED THE FULL COURT TO LOOK AGAIN; a road leads to a far stock exchange on "step".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bag, Board, Book, Building, Cal, Check, Court, Cross, Cut, Day, Defs, G, Gavel, Grain, K, Lantern, Laptop, Mark, Night, Room, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  first124: 's124:first', authors124: 's124:authors',
  train125: 's125:train', huge125: 's125:huge', books125: 's125:books', sued125: 's125:sued', copies125: 's125:copies', downloaded125: 's125:downloaded', pirated125: 's125:pirated',
  t25: 's126:twentyfive', judge126: 's126:judge', ruled126: 's126:ruled', fair126: 's126:fair', claims126: 's126:claims', pirated126: 's126:pirated', trial126: 's126:trial',
  chose127: 's127:chose', settle127: 's127:settle', pay127: 's127:pay', five127: 's127:five', billion127: 's127:billion',
  second128: 's128:second', government128: 's128:government',
  won129: 's129:won', pentagon129: 's129:pentagon', contract129: 's129:contract', hundred129: 's129:hundred', million129: 's129:million',
  kept130: 's130:kept', limits130: 's130:limits', mass130: 's130:mass', surveillance130: 's130:surveillance', americans130: 's130:americans', autonomous130: 's130:autonomous', weapons130: 's130:weapons',
  february131: 's131:february', demanded131: 's131:demanded', drop131: 's131:drop', said131: 's131:said', no131: 's131:no',
  president132: 's132:president', ordered132: 's132:ordered', federal132: 's132:federal', stop132: 's132:stop', pentagon132: 's132:pentagon', labelled132: 's132:labelled', risk132: 's132:risk', chain132: 's132:chain',
  took133: 's133:took', court133: 's133:court',
  largely134: 's134:largely', sided134: 's134:sided', appeals134: 's134:appeals', upheld134: 's134:upheld', labels134: 's134:labels', asked134: 's134:asked', again134: 's134:again',
  still135: 's135:still', going135: 's135:going', ready135: 's135:ready', biggest135: 's135:biggest', step135: 's135:step',
}
const EXTRA: string[] = ["s129:twentyfive","s130:claude","s132:technology"]

// # the Pentagon (five-sided, two rings)
const Pentagon: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s}) scale(1 0.62)`}>
    <Cut d={10}><path d="M0 -300 L285 -93 L176 243 L-176 243 L-285 -93 Z" fill="#C9C2B4" /></Cut>
    <path d="M0 -200 L190 -62 L118 162 L-118 162 L-190 -62 Z" fill="#B3AB9C" /><path d="M0 -110 L105 -34 L65 89 L-65 89 L-105 -34 Z" fill={K.sageD} />
  </g>
)
// # a limit card: a drawing + a caption, crossed on p
const LimitCard: React.FC<{ x: number; y: number; o?: number; p: number; kind: 'eye' | 'drone'; f: number; label: string[] }> = ({ x, y, o = 1, p, kind, f, label }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <Cut d={8}><rect x={-260} y={-250} width={520} height={500} rx={30} fill={K.paperL} /></Cut>
    {kind === 'eye' ? <g transform="translate(0 -60)">
      {[-140, -50, 40, 130].map((d, k) => <g key={d} transform={`translate(${d} 90)`}><rect x={-34} y={-50} width={68} height={50} fill={[K.terraL, K.sageL, K.skyL, K.goldL][k]} /><path d="M-42 -50 L0 -86 L42 -50 Z" fill={[K.terra, K.sage, K.sky, K.gold][k]} /></g>)}
      <path d="M-130 -60 Q0 -150 130 -60 Q0 30 -130 -60 Z" fill="#fff" stroke={K.ink} strokeWidth={8} /><circle cx={20 * Math.sin(f / 14)} cy={-60} r={34} fill={K.navy} /><circle cx={20 * Math.sin(f / 14)} cy={-60} r={12} fill="#fff" />
    </g> : <g transform={`translate(0 ${-70 + 10 * Math.sin(f / 8)})`}>
      <rect x={-60} y={-20} width={120} height={40} rx={18} fill={K.ink2} />{[-110, 110].map((d) => <g key={d}><rect x={d < 0 ? -110 : 60} y={-8} width={50} height={14} rx={6} fill={K.ink2} /><ellipse cx={d} cy={-14} rx={50} ry={8} fill={K.inkL} opacity={0.6 + 0.4 * Math.sin(f)} /></g>)}
      <path d="M-20 20 L20 20 L10 50 L-10 50 Z" fill={K.ink} />
    </g>}
    {label.map((l, k) => <text key={k} y={120 + k * 54} textAnchor="middle" fill={K.ink} style={BB(46)}>{l}</text>)}
    <Cross x={0} y={-40} s={1.3} p={p} />
  </g>
)

const Fights: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s126') - 4, BC = c('s128') - 4, CD = c('s131') - 4, DE = c('s133') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const suit = easeInOut(span(f, t.sued125 - 4, t.sued125 + 14))
  const unplug = easeInOut(span(f, t.stop132 - 4, t.stop132 + 12))
  return (
    <g>
      <Defs />
      {/* # night → night change (C → D): dip through navy, never through the cream base (no flash) */}
      {Math.abs(f - CD) < 10 && <rect width={1920} height={1080} fill={K.navyD} />}
      {/* ---------------- A) the authors ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room wall="#EFE3CF" window={false} />
        <Person f={f} who="owner" beats={[[0, 'hold', 'neutral'], [t.authors124, 'hold', 'thinking'], [t.sued125, 'point', 'angry'], [t.pirated125, 'armsCrossed', 'angry']]} x={330} y={1045} s={0.7} o={on(f, t.authors124 - 6, 8)} />
        <Book x={420} y={640} w={60} h={160} color={K.terra} o={on(f, t.authors124 - 6, 8) * (1 - on(f, t.sued125 - 2, 6))} r={-10} />
        <g opacity={on(f, t.books125 - 10, 10)}>{Array.from({ length: 30 }, (_, k) => <Book key={k} x={880 + (k % 10) * 64} y={G - Math.floor(k / 10) * 210} w={56} h={190 + (k % 3) * 10} color={[K.terra, K.sage, K.sky, K.gold, K.plum, K.navyL][k % 6]} o={clamp01((f - (t.huge125 - 8) - k * 0.6) / 6)} />)}</g>
        <Lantern x={1610} y={480} s={0.5} f={f} o={on(f, t.train125 - 4, 8)} />
        <g transform={`translate(${lerp(420, 700, suit)} ${lerp(600, 420, suit)}) rotate(${lerp(-20, 6, suit)})`} opacity={on(f, t.sued125 - 4, 6)}><Cut d={6}><rect x={-150} y={-100} width={300} height={200} rx={10} fill={K.paperL} /></Cut><text y={-30} textAnchor="middle" fill={K.red} style={BB(60)}>LAWSUIT</text>{[0, 1].map((k) => <rect key={k} x={-110} y={10 + k * 34} width={220 - k * 60} height={12} rx={6} fill={K.inkL} />)}</g>
        <g opacity={on(f, t.downloaded125 - 4, 8)}>
          <Laptop x={600} y={G - 10} s={0.55}><g transform="translate(0 -10)"><rect x={-6} y={-90} width={8} height={160} fill={K.paperL} /><path d="M2 -90 L120 -60 L2 -30 Z" fill={K.ink} stroke={K.paperL} strokeWidth={4} /><circle cx={50} cy={-62} r={10} fill={K.paperL} /></g></Laptop>
          <Tag x={600} y={G + 80} text="PIRATED COPIES?" size={44} bg={K.red} o={on(f, t.pirated125 - 2, 8)} />
        </g>
      </g>}

      {/* ---------------- A2) the ruling and the settlement ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} />
        <Court x={960} y={G} s={0.95} o={on(f, AB, 8)} />
        <Gavel x={1210} y={470} s={0.7} r={lerp(-40, 10, pop(f, t.ruled126 - 2, 10))} o={on(f, t.judge126 - 4, 8) * (1 - on(f, t.chose127 - 4, 8))} />
        <g opacity={on(f, t.fair126 - 4, 8)}><Tag x={420} y={420} text="TRAINING ON BOOKS" size={46} bg={K.sageD} /><Tag x={420} y={500} text="FAIR USE" size={56} bg={K.green} /><Check x={420} y={640} s={0.8} p={on(f, t.fair126, 10)} /></g>
        <g opacity={on(f, t.pirated126 - 4, 8)}><Tag x={1500} y={420} text="PIRATED COPIES" size={46} bg={K.red} /><Tag x={1500} y={500} text="TO TRIAL" size={56} bg={K.ink} o={on(f, t.trial126 - 2, 8)} /></g>
        <g opacity={on(f, t.settle127 - 4, 8)}><Bag x={960} y={G + 30} s={1.1} text="$1.5B" color={K.terra} /><Tag x={960} y={G + 80} text="SETTLED" size={44} bg={K.ink} o={on(f, t.settle127, 8)} /></g>
      </g>}

      {/* ---------------- B) the Pentagon contract and the two limits ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.kept130 - 4, 8)}>
          <Pentagon x={760} y={640} s={1.2} o={on(f, t.government128 - 4, 10)} />
          <Tag x={760} y={880} text="THE PENTAGON" size={46} bg={K.navyL} o={on(f, t.pentagon129 - 2, 8)} />
          <g transform={`translate(1400 560) rotate(4)`} opacity={on(f, t.contract129 - 4, 8)}><Cut d={8}><rect x={-230} y={-200} width={460} height={400} rx={14} fill={K.paperL} /></Cut><text y={-120} textAnchor="middle" fill={K.ink} style={BB(60)}>CONTRACT</text><text y={-30} textAnchor="middle" fill={K.terra} style={BB(66)} opacity={on(f, t.hundred129 - 2, 6)}>UP TO $200M</text><text y={40} textAnchor="middle" fill={K.ink2} style={BB(50)}>2 YEARS</text><path d="M-150 130 q40 -40 80 0 t80 0 t80 0" stroke={K.ink} strokeWidth={5} fill="none" /></g>
        </g>
        {f >= t.kept130 - 8 && <g opacity={on(f, t.kept130 - 4, 8)}>
          <LimitCard x={600} y={560} kind="eye" f={f} p={on(f, t.surveillance130, 12)} label={['NO MASS SURVEILLANCE', 'OF AMERICANS']} o={on(f, t.mass130 - 6, 8)} />
          <LimitCard x={1320} y={560} kind="drone" f={f} p={on(f, t.weapons130, 12)} label={['NO FULLY AUTONOMOUS', 'WEAPONS']} o={on(f, t.autonomous130 - 6, 8)} />
          <Tag x={960} y={300} text="TWO LIMITS" size={56} bg={K.gold} color={K.ink} o={on(f, t.limits130 - 2, 8) * (1 - on(f, t.mass130 - 4, 8))} />
        </g>}
      </g>}

      {/* ---------------- C) drop them — no — cut off ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Night f={f} />
        <g opacity={1 - on(f, t.president132 - 4, 8)}>
          <Cal x={280} y={340} s={0.8} top="FEBRUARY" big="2026" color={K.navyL} />
          <g transform={`translate(${lerp(1900, 1250, easeInOut(span(f, t.demanded131 - 4, t.drop131 + 6)))} 520) rotate(-6)`}><Cut d={6}><rect x={-240} y={-130} width={480} height={260} rx={12} fill={K.paperL} /></Cut><text y={-20} textAnchor="middle" fill={K.ink} style={BB(64)}>DROP</text><text y={50} textAnchor="middle" fill={K.ink} style={BB(64)}>THE LIMITS</text></g>
          <Person f={f} who="investor" beats={[[0, 'idle', 'neutral'], [t.drop131, 'think', 'thinking'], [t.no131 - 4, 'crossNoA', 'angry', 'crossNoB', 14]]} x={700} y={1045} s={0.75} />
          <Tag x={700} y={360} text="NO" size={90} bg={K.red} o={on(f, t.no131 - 2, 8)} />
        </g>
        {f >= t.president132 - 8 && <g opacity={on(f, t.president132 - 4, 8)}>
          {[0, 1, 2].map((k) => <g key={k}>
            <Building x={360 + k * 420} y={G} w={300} h={300} sign="AGENCY" roof={K.navyL} color="#D8D6CF" lit={1 - unplug} />
            <path d={`M${360 + k * 420} ${G - 340} Q${380 + k * 420} 300 ${lerp(470, 560, unplug) + k * 420} ${lerp(260, 200, unplug)}`} stroke={K.gold} strokeWidth={8} fill="none" />
            <g transform={`translate(${lerp(470, 560, unplug) + k * 420} ${lerp(260, 200, unplug)}) rotate(-30)`}><rect x={-22} y={-14} width={44} height={28} rx={6} fill={K.gold} /><rect x={-14} y={-28} width={8} height={14} fill={K.goldD} /><rect x={6} y={-28} width={8} height={14} fill={K.goldD} /></g>
          </g>)}
          <Lantern x={1640} y={430} s={0.4} f={f} glow={0.4} />
          <g transform={`translate(1500 720) rotate(-10) scale(${lerp(1.6, 1, pop(f, t.risk132 - 4, 12))})`} opacity={on(f, t.risk132 - 4, 6)}><rect x={-260} y={-70} width={520} height={140} rx={16} fill="none" stroke={K.red} strokeWidth={12} /><text y={26} textAnchor="middle" fill={K.red} style={BB(70)}>SUPPLY-CHAIN RISK</text></g>
        </g>}
      </g>}

      {/* ---------------- D) the courts ---------------- */}
      {Es > 0 && <g opacity={Es}>
        <Day f={f} />
        <g opacity={1 - on(f, t.still135 - 6, 8)}>
          <Court x={560} y={G} s={0.7} sign="COURT" o={on(f, t.court133 - 4, 8)} />
          <Court x={1360} y={G} s={0.7} sign="APPEALS COURT" o={on(f, t.appeals134 - 4, 8)} />
          <Check x={560} y={300} s={0.9} p={on(f, t.sided134 - 2, 12)} />
          <Tag x={560} y={G + 80} text="LARGELY SIDED WITH ANTHROPIC" size={36} bg={K.green} o={on(f, t.sided134, 8)} />
          <Cross x={1360} y={300} s={0.55} p={on(f, t.upheld134 - 2, 12)} />
          <Tag x={1360} y={G + 80} text="UPHELD ONE RISK LABEL" size={36} bg={K.red} o={on(f, t.labels134 - 2, 8)} />
          <g transform={`translate(1700 300) rotate(${(f % 120 < 100 ? 0 : (f % 120 - 100) * 9)})`} opacity={on(f, t.asked134 - 2, 8)}><path d="M-50 -80 L50 -80 L0 0 L50 80 L-50 80 L0 0 Z" fill={K.goldL} stroke={K.goldD} strokeWidth={8} /></g>
          <Tag x={1360} y={470} text="ASKED THE FULL COURT TO LOOK AGAIN" size={40} bg={K.ink} o={on(f, t.again134 - 4, 8)} />
        </g>
        {f >= t.still135 - 10 && <g opacity={on(f, t.still135 - 6, 8)}>
          <path d="M200 1000 Q800 760 1500 560" stroke={K.paper3} strokeWidth={60} fill="none" />
          <Gavel x={420} y={720} s={0.6} r={-20 + 20 * Math.sin(f / 6)} />
          <g transform={`translate(1560 560) scale(${0.6 + 0.4 * on(f, t.step135 - 4, 14)})`} opacity={on(f, t.ready135 - 4, 8)}><Board x={0} y={-140} w={360} h={180}><text x={0} y={30} textAnchor="middle" fill={K.gold} style={BB(100, 12)}>ANT</text></Board></g>
          <Tag x={1560} y={720} text="THE BIGGEST STEP YET" size={46} bg={K.terra} o={on(f, t.step135 - 2, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.first124, 'FIGHT 1: THE AUTHORS', K.ink, 100], [t.t25, 'THE RULING', K.ink, 104], [t.second128, 'FIGHT 2: THE GOVERNMENT', K.paperL, 96], [t.february131, 'DROP THE LIMITS?', K.paperL, 104], [t.president132, 'CUT OFF', K.paperL, 110], [t.took133, 'TO COURT', K.ink, 110], [t.still135, 'STILL GOING ON', K.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_FIGHTS = makePiece('an-fights', 'The fights: an author holds a book while a tall wall of books rises behind the lantern; a LAWSUIT paper flies; a laptop downloads under a pirate flag (PIRATED COPIES?); a courthouse with a swinging gavel: TRAINING ON BOOKS · FAIR USE (tick) and PIRATED COPIES · TO TRIAL, then a $1.5B bag SETTLED; night: a paper Pentagon and a CONTRACT UP TO $200M · 2 YEARS; two limit cards, an eye over little houses (NO MASS SURVEILLANCE OF AMERICANS) and a drone (NO FULLY AUTONOMOUS WEAPONS); February 2026: a letter DROP THE LIMITS, Dario makes a firm NO; plugs pulled out of three AGENCY buildings and a SUPPLY-CHAIN RISK stamp; two courthouses: a tick LARGELY SIDED WITH ANTHROPIC, a cross UPHELD ONE RISK LABEL, an hourglass ASKED THE FULL COURT TO LOOK AGAIN; a road to a far ANT board, THE BIGGEST STEP YET', {
  mood: 'dark', Component: Fights, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s126:ruled', 'thump', 0.1], ['s131:no', 'impact', 0.08], ['s132:risk', 'thud', 0.1]] })
