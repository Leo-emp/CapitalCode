// ---------------------------------------------------------------- s53–s59: one game — guess the next word
// A) s53–s55 wooden letterpress blocks on the bench spell MY GRANDMA LOVES HER TOMATO and an empty slot; two candidate
//            blocks hover above it: GARDEN (ticked, drops into the slot) and CAR (crossed, falls away).
// B) s56–s58 a mountain of text pours into the machine: web pages, books and code sheets slide in on their words;
//            its knobs nudge; then three glass jars on the bench fill up: GRAMMAR, FACTS, TONE (a little heart in TONE).
// C) s59     the machine's brass plate reads PRE-TRAINING.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Block, Cabinet, Cross, Mark, RDefs, RGrain, R, Tick, Workshop, blockW, cues, fadeIn, scene } from './kit'

const K = {
  surprising53: 's53:surprising', game53: 's53:game', guess53: 's53:guess', next53: 's53:next', word53: 's53:word',
  sentence54: 's54:sentence', grandma54: 's54:grandma', loves54: 's54:loves', tomato54: 's54:tomato', hide54: 's54:hide', last54: 's54:last',
  garden55: 's55:garden', good55: 's55:good', car55: 's55:car', bad55: 's55:bad',
  play56: 's56:play', enormous56: 's56:enormous', websites56: 's56:websites', books56: 's56:books', code56: 's56:code',
  wrong57: 's57:wrong', nudges57: 's57:nudges', tomato57: 's57:tomato',
  good58: 's58:good', grammar58: 's58:grammar', facts58: 's58:facts', tone58: 's58:tone', kind58: 's58:kind',
  first59: 's59:first', pretraining59: 's59:pretraining',
}
const WORDS = ['MY', 'GRANDMA', 'LOVES', 'HER', 'TOMATO']
const Jar: React.FC<{ x: number; label: string; fill: number; color: string; heart?: boolean }> = ({ x, label, fill, color, heart }) => (
  <g>
    <ellipse cx={x} cy={905} rx={120} ry={16} fill="#000" opacity={0.15} />
    <rect x={x - 100} y={560} width={200} height={340} rx={30} fill="#FFFFFF" opacity={0.45} stroke="#C9D7D6" strokeWidth={5} />
    <rect x={x - 90} y={890 - 320 * fill} width={180} height={320 * fill} rx={22} fill={color} opacity={0.85} />
    {heart && fill > 0.3 && <path d={`M${x} ${800} c-40 -30 -50 -70 -20 -80 c12 -4 20 4 20 14 c0 -10 8 -18 20 -14 c30 10 20 50 -20 80 Z`} fill="#FFFFFF" opacity={0.9} />}
    <rect x={x - 110} y={540} width={220} height={36} rx={10} fill={R.woodD} />
    <rect x={x - 100} y={930} width={200} height={56} rx={10} fill={R.ink} /><text x={x} y={970} textAnchor="middle" fill="#fff" style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>{label}</text>
  </g>
)
const Next: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s56') - 4, BC = c('s59') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const sizes = WORDS.map((w) => blockW(w, 60) + 20), total = sizes.reduce((a, b) => a + b, 0) + 260
  let x0 = 960 - total / 2
  const xs = sizes.map((w) => { const x = x0 + w / 2; x0 += w; return x }), slotX = x0 + 130
  const drop = easeInOut(span(f, t.good55 - 4, t.good55 + 10)), fall = easeInOut(span(f, t.bad55 - 4, t.bad55 + 16))
  const at = [t.sentence54 + 4, t.grandma54, t.loves54, t.loves54 + 8, t.tomato54]
  const feed: [string, number][] = [['web', t.websites56], ['book', t.books56], ['code', t.code56]]
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        {/* # before the sentence: one big block "NEXT WORD?" as the game is named */}
        <g opacity={on(f, t.surprising53 - 4, 8) * (1 - on(f, t.sentence54 - 6, 8))}><Block x={960} y={600} text="NEXT WORD?" size={110} color={R.brassL} /></g>
        {WORDS.map((w, k) => <Block key={w} x={xs[k]} y={760} text={w} size={60} o={on(f, at[k] - 4, 8)} lift={lerp(30, 0, on(f, at[k] - 4, 10))} />)}
        <g opacity={on(f, t.hide54 - 4, 8)}><rect x={slotX - 120} y={705} width={240} height={110} rx={12} fill="none" stroke={R.woodD} strokeWidth={6} strokeDasharray="18 12" /><text x={slotX} y={780} textAnchor="middle" fill={R.woodD} opacity={1 - drop} style={{ font: '400 70px "Bebas Neue"' }}>?</text></g>
        <g opacity={on(f, t.garden55 - 4, 8)} transform={`translate(${lerp(slotX - 200, slotX, drop)} ${lerp(470, 760, drop)})`}><Block x={0} y={0} text="GARDEN" size={60} color={R.leafL} /><Tick x={150} y={-60} r={34} p={span(f, t.good55 - 2, t.good55 + 10)} /></g>
        <g opacity={on(f, t.car55 - 4, 8) * (1 - fall)} transform={`translate(${slotX + 220} ${lerp(470, 820, fall)}) rotate(${fall * 40})`}><Block x={0} y={0} text="CAR" size={60} color="#F2C2B8" /><Cross x={0} y={0} r={50} p={span(f, t.bad55 - 4, t.bad55 + 6)} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Cabinet x={1400} y={920} s={0.95} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + (f >= t.nudges57 ? Math.sin((f - t.nudges57) / 4 + k) * 8 : 0))} meter={0.6} glow={on(f, t.enormous56, 10)} />
        {feed.map(([k, a], i) => { const p = easeInOut(span(f, a, a + 40)), loop = f > a + 40
          return <g key={k} opacity={on(f, a - 4, 8) * (loop ? 0 : 1)} transform={`translate(${lerp(420, 1400, p)} ${lerp(560 + i * 40, 560, p)}) scale(${lerp(1, 0.3, p)})`}>
            {k === 'web' && <g><rect x={-170} y={-130} width={340} height={260} rx={14} fill="#FFFFFF" stroke="#C9D2DA" strokeWidth={4} /><rect x={-170} y={-130} width={340} height={40} rx={14} fill={R.blueL} /><circle cx={-140} cy={-110} r={8} fill={R.tomato} /><circle cx={-116} cy={-110} r={8} fill={R.mustard} />{[0, 1, 2, 3, 4].map((q) => <rect key={q} x={-140} y={-60 + q * 36} width={q % 2 ? 200 : 270} height={14} rx={7} fill="#D5DCE3" />)}</g>}
            {k === 'book' && <g>{[0, 1, 2].map((q) => <rect key={q} x={-160} y={60 - q * 70} width={320} height={64} rx={8} fill={[R.tomato, R.teal, R.mustard][q]} stroke={R.woodDD} strokeWidth={3} />)}</g>}
            {k === 'code' && <g><rect x={-170} y={-130} width={340} height={260} rx={14} fill="#1F2433" />{[0, 1, 2, 3, 4].map((q) => <rect key={q} x={-140 + (q % 3) * 30} y={-90 + q * 40} width={150 + (q * 37) % 90} height={14} rx={7} fill={['#9FF0C4', '#FFB45C', '#9ED3CE'][q % 3]} />)}<text x={120} y={100} fill="#9FF0C4" style={{ font: '700 40px "JetBrains Mono"' }}>{'{}'}</text></g>}
          </g> })}
        {/* # a big stack of text that keeps feeding once all three kinds are in */}
        <g opacity={on(f, t.code56 + 30, 10) * (1 - on(f, t.good58 - 6, 8))}>{Array.from({ length: 9 }, (_, q) => <rect key={q} x={260 + (q % 3) * 14} y={860 - q * 34} width={360} height={30} rx={6} fill={[R.paper, R.blueL, R.tealLL][q % 3]} stroke={R.wallD} strokeWidth={3} />)}</g>
        {f >= t.good58 - 6 && ([['GRAMMAR', 380, t.grammar58, R.blue], ['FACTS', 640, t.facts58, R.mustard], ['TONE', 900, t.tone58, R.tomato]] as [string, number, number, string][]).map(([n, x, a, col]) => <g key={n} opacity={on(f, t.good58 - 4, 8)}><Jar x={x} label={n} fill={lerp(0.05, 0.85, easeInOut(span(f, a - 4, a + 24)))} color={col} heart={n === 'TONE' && f >= t.kind58 - 6} /></g>)}
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Cabinet x={960} y={920} s={1.05} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.6} name="PRE-TRAINING" />
        <g opacity={0.9}>{[0, 1, 2, 3].map((q) => <Block key={q} x={330 + (q % 2) * 40} y={880 - q * 110} text={['THE', 'AND', 'OF', 'TO'][q]} size={50} />)}{[0, 1, 2].map((q) => <Block key={q} x={1600 - (q % 2) * 40} y={880 - q * 110} text={['WORD', 'NEXT', 'GUESS'][q]} size={50} />)}</g>
      </g>}
      <Headline f={f} lines={[[t.surprising53, 'ONE SIMPLE GAME', R.ink, 100], [t.play56, 'PLAY IT ON A MOUNTAIN OF TEXT', R.ink, 96], [t.good58, 'WHAT THE KNOBS END UP HOLDING', R.ink, 92], [t.first59, 'STAGE ONE: PRE-TRAINING', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-nextword'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_NEXTWORD = makePiece('rk-nextword', 'Guess the next word: a big wooden letterpress block NEXT WORD?; then blocks spell MY GRANDMA LOVES HER TOMATO beside an empty dashed slot; GARDEN is ticked and drops into the slot while CAR is crossed and falls away; then web pages, books and code sheets slide into the radio-machine on their words and its knobs nudge; three glass jars fill on the bench: GRAMMAR, FACTS, TONE (a heart in tone for kind); the machine plate reads PRE-TRAINING', {
  mood: 'light', Component: Next, beats: [...Object.values(K), ...(EXTRA['rk-nextword'] ?? [])],
  sfx: [['s55:good', 'ding', 0.07], ['s55:bad', 'thud', 0.06], ['s59:pretraining', 'chime', 0.07]] })
