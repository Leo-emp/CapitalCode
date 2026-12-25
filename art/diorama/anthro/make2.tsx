// ---------------------------------------------------------------- s34–s38: step two (people rate) and step three (Constitutional AI)
// A) s34      a rating room: two answer cards A and B on easels; three raters hold up a thumbs-up card for A and a
//             thumbs-down for B on "rate"; on "trained" the good card flies into the lantern, which glows; gold stars
//             on "highly".
// B) s35–s37  the twist: a big rulebook CLAUDE'S CONSTITUTION opens on "rulebook", principles written on "principles";
//             the lantern writes an answer page; a magnifier slides from the rulebook to the page on "checks"/"against";
//             one line turns red ("fall short") and is rewritten green on "rewrites".
// C) s38      four tabs come out of the book, each a drawn badge on its word: SAFE (shield), ETHICAL (balance),
//             GUIDELINES (clipboard), HELPFUL (helping hand).
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Check, Cross, Cut, Day, Defs, G, Grain, IN, K, Lantern, Mark, Room, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  step34: 's34:step', two34: 's34:two', people34: 's34:people', rate34: 's34:rate', answers34: 's34:answers', trained34: 's34:trained', more34: 's34:more', rated34: 's34:rated', highly34: 's34:highly',
  three35: 's35:three', twist35: 's35:twist', constitutional35: 's35:constitutional',
  writes36: 's36:writes', principles36: 's36:principles', rulebook36: 's36:rulebook', constitution36: 's36:constitution',
  model37: 's37:model', checks37: 's37:checks', answers37: 's37:answers', against37: 's37:against', rewrites37: 's37:rewrites', fall37: 's37:fall', short37: 's37:short',
  rulebook38: 's38:rulebook', four38: 's38:four', safe38: 's38:safe', ethical38: 's38:ethical', guidelines38: 's38:guidelines', helpful38: 's38:helpful',
}
const EXTRA: string[] = ["s36:set","s36:down"]

// # an answer card on a paper easel (lines of text, one optional bad line)
const Answer: React.FC<{ x: number; y: number; s?: number; o?: number; label: string; bad?: number; fix?: number; lines?: number }> = ({ x, y, s = 1, o = 1, label, bad = 0, fix = 0, lines = 4 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Cut d={8}><rect x={-170} y={-220} width={340} height={300} rx={18} fill={K.paperL} /></Cut>
    <text x={-140} y={-160} fill={K.ink} style={BB(56)}>{label}</text>
    {Array.from({ length: lines }, (_, k) => { const isBad = k === 2; const col = isBad && bad > 0 ? (fix > 0.5 ? K.green : K.red) : K.inkL
      return <rect key={k} x={-140} y={-110 + k * 46} width={isBad && fix > 0 ? lerp(240, 260, fix) : [260, 220, 240, 180][k]} height={16} rx={8} fill={col} opacity={isBad && fix > 0 && fix < 1 ? Math.abs(fix - 0.5) * 2 : 1} /> })}
  </g>
)
// # a hand-held rating card (thumb up or down)
const Thumb: React.FC<{ x: number; y: number; up: boolean; o?: number; s?: number }> = ({ x, y, up, o = 1, s = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={0} width={16} height={110} rx={6} fill="#8E5F37" />
    <Cut d={4}><circle r={70} fill={up ? K.green : K.red} /></Cut>
    <g transform={up ? '' : 'rotate(180)'}><path d="M-26 -6 L-26 34 L28 34 L28 -6 L8 -6 L8 -40 Q0 -50 -8 -40 L-8 -6 Z" fill="#fff" /></g>
  </g>
)
// # the constitution book
const Constitution: React.FC<{ x: number; y: number; s?: number; o?: number; open: number; write: number }> = ({ x, y, s = 1, o = 1, open, write }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Cut d={10}><path d={`M${-320 * open} -230 Q${-160 * open} -260 0 -230 Q160 -260 320 -230 L320 230 Q160 200 0 230 Q${-160 * open} 200 ${-320 * open} 230 Z`} fill={K.paperL} /></Cut>
    <rect x={0} y={-230} width={320} height={460} fill="none" />
    <path d="M0 -230 L0 230" stroke={K.paper3} strokeWidth={8} />
    <text x={160} y={-150} textAnchor="middle" fill={K.terra} style={BB(46)}>CLAUDE'S</text><text x={160} y={-100} textAnchor="middle" fill={K.terra} style={BB(46)}>CONSTITUTION</text>
    {open > 0.5 && Array.from({ length: 6 }, (_, k) => <rect key={k} x={-280} y={-170 + k * 56} width={240 * clamp01(write * 6 - k)} height={14} rx={7} fill={K.ink2} />)}
    {Array.from({ length: 4 }, (_, k) => <rect key={k} x={40} y={-40 + k * 56} width={240 * clamp01(write * 4 - k)} height={14} rx={7} fill={K.terraL} />)}
  </g>
)

const Make2: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s35') - 4, BC = c('s38') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const flyA = easeInOut(span(f, t.trained34, t.more34 + 16))
  const mag = easeInOut(span(f, t.checks37 - 4, t.against37 + 10))
  const tabs: [string, number, string][] = [['SAFE', t.safe38, K.sageD], ['ETHICAL', t.ethical38, K.plum], ['GUIDELINES', t.guidelines38, K.navyL], ['HELPFUL', t.helpful38, K.terra]]
  return (
    <g>
      <Defs />
      {/* ---------------- A) step two: people rate the answers ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room wall="#EAF0EC" />
        <Answer x={lerp(560, 1500, flyA)} y={lerp(620, 520, flyA)} s={lerp(1, 0.2, flyA)} label="A" o={on(f, t.step34 - 4, 8) * (1 - span(f, t.more34 + 10, t.more34 + 16))} />
        <Answer x={1000} y={620} label="B" o={on(f, t.step34, 8) * (1 - on(f, t.trained34, 10) * 0.6)} />
        <Lantern x={1520} y={520} s={lerp(0.55, 0.62, on(f, t.more34 + 10, 10))} f={f} glow={0.4 + 0.6 * on(f, t.more34 + 10, 12)} o={on(f, t.step34, 8)} />
        {[0, 1, 2].map((k) => <g key={k}>
          <Mini look={['zoe', 'max', 'worker'][k]} x={420 + k * 220} y={G + 120} scale={1.05} frame={f} seed={k + 90} mood="happy" />
          <Thumb x={420 + k * 220 + 50} y={lerp(G + 60, G - 120, on(f, t.rate34 + k * 3, 8))} up={k !== 1} s={0.62} o={on(f, t.rate34 + k * 3 - 2, 8) * (1 - on(f, t.trained34, 8))} />
        </g>)}
        {[0, 1, 2].map((k) => <path key={k} d="M0 -30 L9 -9 L30 -6 L14 9 L19 30 L0 19 L-19 30 L-14 9 L-30 -6 L-9 -9 Z" fill={K.gold} transform={`translate(${1440 + k * 80} ${300 - (k % 2) * 30}) scale(${pop(f, t.highly34 - 4 + k * 3, 10)})`} opacity={on(f, t.highly34 - 4 + k * 3, 6)} />)}
        <Tag x={1520} y={830} text="MORE OF WHAT PEOPLE LIKED" size={40} bg={K.sageD} o={on(f, t.rated34 - 2, 8)} />
      </g>}

      {/* ---------------- B) step three: a written rulebook it checks itself against ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#F3E4D6" window={false} />
        <Constitution x={620} y={560} s={0.95} open={easeInOut(span(f, t.twist35, t.constitutional35 + 10))} write={span(f, t.principles36 - 6, t.constitution36 + 20)} o={on(f, AB, 10)} />
        <Lantern x={1200} y={420} s={0.45} f={f} o={on(f, t.model37 - 6, 8)} />
        <Answer x={1500} y={690} label="ANSWER" lines={4} bad={on(f, t.fall37 - 30, 6)} fix={span(f, t.rewrites37, t.short37 + 10)} o={on(f, t.model37 - 4, 8)} />
        <g transform={`translate(${lerp(760, 1450, mag)} ${lerp(560, 690, mag)}) rotate(-25)`} opacity={on(f, t.checks37 - 6, 8) * (1 - on(f, t.rewrites37 + 6, 8))}><circle r={90} fill={K.skyL} opacity={0.45} stroke={K.ink} strokeWidth={16} /><rect x={-14} y={88} width={28} height={130} rx={12} fill={K.ink} /></g>
        <Cross x={1700} y={600} s={0.4} p={win2(f, t.fall37 - 6, t.rewrites37 + 4)} />
        <Check x={1700} y={600} s={0.6} p={on(f, t.short37, 10)} />
        <g transform={`translate(${1400 + 60 * Math.sin(f / 3)} 780) rotate(-30)`} opacity={win2(f, t.rewrites37 - 4, t.short37 + 16)}><rect x={-20} y={-90} width={40} height={140} rx={8} fill={K.goldD} /><path d="M-20 50 L0 90 L20 50 Z" fill={K.ink} /></g>
      </g>}

      {/* ---------------- C) four things first ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} hills={false} tint={K.paper2} />
        <Constitution x={960} y={520} s={0.6} open={1} write={1} o={1 - on(f, t.safe38 - 10, 10) * 0.0} />
        {tabs.map(([name, at, col], k) => { const p = easeInOut(span(f, at - 6, at + 10)), x = lerp(960, 300 + k * 440, p), y = lerp(520, 800, p)
          return p > 0 && <g key={k} transform={`translate(${x} ${y}) scale(${lerp(0.3, 1, p)})`}>
            <Cut d={8}><rect x={-170} y={-130} width={340} height={260} rx={28} fill={col} /></Cut>
            {k === 0 && <path d="M0 -90 L66 -64 Q66 10 0 50 Q-66 10 -66 -64 Z" fill="#fff" opacity={0.9} />}
            {k === 1 && <g fill="#fff"><rect x={-4} y={-90} width={8} height={120} /><rect x={-80} y={-84} width={160} height={10} rx={5} /><path d="M-90 -20 L-40 -20 L-65 -74 Z M40 -20 L90 -20 L65 -74 Z" /><rect x={-40} y={30} width={80} height={12} rx={6} /></g>}
            {k === 2 && <g><rect x={-60} y={-90} width={120} height={150} rx={10} fill="#fff" /><rect x={-26} y={-102} width={52} height={24} rx={8} fill={K.ink} />{[0, 1, 2].map((j) => <rect key={j} x={-40} y={-50 + j * 34} width={80} height={10} rx={5} fill={col} />)}</g>}
            {k === 3 && <g fill="#fff"><path d="M-80 20 Q-60 -40 0 -30 L40 -30 Q60 -30 60 -10 L10 -10 Q60 -10 90 -40 Q110 -40 100 -20 Q60 40 0 40 L-80 40 Z" /><circle cx={30} cy={-70} r={22} fill={K.gold} /></g>}
            <text y={100} textAnchor="middle" fill="#fff" style={BB(54)}>{name}</text>
          </g> })}
        <Tag x={960} y={300} text="FOUR THINGS FIRST" size={52} bg={K.ink} o={on(f, t.four38 - 2, 8) * (1 - on(f, t.safe38 - 2, 8))} />
      </g>}

      <Headline f={f} lines={[[t.step34, 'STEP 2: PEOPLE RATE ANSWERS', K.ink, 92], [t.three35, 'STEP 3: A WRITTEN RULEBOOK', K.ink, 92], [t.model37, 'IT CHECKS ITSELF', K.ink, 100], [t.rulebook38, 'WHAT COMES FIRST', K.ink, 100]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}
const win2 = (f: number, a: number, b: number, d = 8) => on(f, a, d) * (1 - clamp01((f - (b - d)) / d))

export const AN_MAKE2 = makePiece('an-make2', "Step two: in a rating room three people hold up thumbs-up and thumbs-down cards for answer cards A and B; the liked answer flies into the lantern, which glows, gold stars; step three: a big CLAUDE'S CONSTITUTION rulebook opens and principles are written in; the lantern writes an answer page; a magnifier slides from the book to the page, a red line gets a cross, a pencil rewrites it green and a tick lands; four badges fly out of the book: SAFE (shield), ETHICAL (balance), GUIDELINES (clipboard), HELPFUL (helping hand)", {
  mood: 'light', Component: Make2, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s37:rewrites', 'swish', 0.08], ['s38:helpful', 'ding', 0.08]] })
