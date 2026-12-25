// ---------------------------------------------------------------- s80–s85: the answer — BACK ON THE EMPTY STAGE.
// The keynote theatre from the hook (callback): plum hall, velvet curtains, gold spots, the empty stool.
// A) The question: the spotlight on the empty stool, the leather jacket on a stand beside it.
// B) The business doesn't need him tomorrow: centre stage, Nvidia's machine hums — gears turning around the glowing
//    chip, fed by three lit inputs (customers, CUDA code, the chip plan).
// C) What it needs: a mystery box with a ? rises through a stage trap in its own spotlight — the next CUDA.
// D) The first test: a giant sealed envelope, RESULTS · TUESDAY, lowers from the flies on two ropes.
// E) You stand with your $239 share; above the stool hangs a puzzle frame missing one glowing piece: CERTAINTY.
// F) The leather jacket fades from its stand; the machine keeps humming; the curtains slowly close.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, hand, win, type Beat } from '../aimoney/common'
import { Chip, CREAM, GOLD, GOLDD, GREEN, Hall, INK, RED, Spot, Stool, TXT, VELVET, WHITE } from './kit'
import { JacketStand, SignPanel } from './props'

const K = {
  survive: 's80:survive', without: 's80:without', jensen80: 's80:jensen',
  business: 's81:business', need81: 's81:need', tomorrow: 's81:tomorrow', chips: 's81:chips', customers: 's81:customers', plan: 's81:plan', running: 's81:running',
  needs: 's82:needs', find: 's82:find', next: 's82:next', cuda: 's82:cuda', bet: 's82:bet', nobody: 's82:nobody', sees: 's82:sees',
  test: 's83:test', tuesday: 's83:tuesday', reports: 's83:reports', results: 's83:results', left: 's83:left',
  permanent: 's84:permanent', share: 's84:share', bought: 's84:bought', thirtynine: 's84:thirtynine', discount: 's84:discount', missing: 's84:missing', certainty: 's84:certainty',
  jacket: 's85:jacket', gone: 's85:gone', machine: 's85:machine', keeps: 's85:keeps', story: 's85:story', watch: 's85:watch',
}
type Key = keyof typeof K

// # Nvidia's machine: a brass frame with turning gears around the glowing chip; inputs 0..1 light the three feeds
const Machine: React.FC<{ x: number; y: number; f: number; run: number; inputs: number[] }> = ({ x, y, f, run, inputs }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={10} rx={300} ry={30} fill="#000" opacity={0.4} />
    <rect x={-240} y={-330} width={480} height={330} rx={26} fill="#2A1E30" stroke={GOLDD} strokeWidth={8} />
    {[[-130, -200, 70, 1], [130, -210, 84, -1], [0, -90, 50, 1]].map(([gx, gy, r, d], k) => <g key={k} transform={`rotate(${(d as number) * f * 2.4 * run} ${gx} ${gy})`}>
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={(gx as number) - 11} y={(gy as number) - (r as number) - 14} width={22} height={28} fill={GOLD} transform={`rotate(${i * 36} ${gx} ${gy})`} />)}
      <circle cx={gx} cy={gy} r={r} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={gx} cy={gy} r={(r as number) * 0.35} fill="#2A1E30" stroke={INK} strokeWidth={4} /></g>)}
    <g transform="translate(0 -230) scale(0.6)"><Chip x={0} y={0} glow={0.5 + 0.5 * run} /></g>
    {/* # three feeds into the machine */}
    {[['CUSTOMERS', -190], ['CUDA', 0], ['CHIP PLAN', 190]].map(([t, dx], k) => <g key={k} opacity={0.3 + 0.7 * inputs[k]}>
      <path d={`M${dx} -440 L${(dx as number) * 0.7} -330`} stroke={GREEN} strokeWidth={10} strokeDasharray="18 12" strokeDashoffset={-f * 3 * inputs[k]} />
      <g transform={`translate(${dx} -490)`}><circle r={50} fill="#1C2420" stroke={GREEN} strokeWidth={5} />
        {k === 0 && [-18, 0, 18].map((d) => <g key={d}><circle cx={d} cy={-10} r={8} fill={WHITE} /><path d={`M${d - 10} 20 L${d - 8} 2 L${d + 8} 2 L${d + 10} 20 Z`} fill={WHITE} /></g>)}
        {k === 1 && <text y={14} textAnchor="middle" fill={GREEN} style={TXT(40)}>{'</>'}</text>}
        {k === 2 && <g transform="scale(0.24)"><Chip x={0} y={0} glow={1} /></g>}
        <Label x={0} y={-66} text={t as string} size={30} font="Bebas Neue" color={WHITE} /></g>
    </g>)}
  </g>
)

const Answer: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const run = on(f, q.running, 20) + (f < q.running ? 0.2 : 0)
  const inputs = [q.customers, q.chips, q.plan].map((a) => on(f, a, 10))
  const box = on(f, q.next, 20), envelope = on(f, q.test, 24) * (1 - on(f, q.permanent, 14))
  const you: Beat[] = [[q.permanent - 20, 'walkA', 'smiling', 'walkB', 10], [q.share, 'present', 'smiling'], [q.missing, 'present', 'thinking'], [q.certainty, 'point', 'thinking'], [q.gone, 'idle', 'neutral']]
  const youO = on(f, q.permanent - 20, 10), yx = lerp(-100, 250, on(f, q.permanent - 20, 40))
  const hp = hand(f, you, yx, 1010, 0.82)
  const gone = on(f, q.gone, 30), close = lerp(0, 0.55, span(f, q.story, q.watch + 40))
  return (
    <g>
      <Hall id="jx-ans" f={f} close={close} warm={1} screenGlow={0} />
      <Spot id="jx-ans1" f={f} x={1400} y={990} o={1} />
      <Stool x={1400} y={975} s={0.9} glow={on(f, q.certainty, 10)} />
      <g opacity={1 - gone}><JacketStand x={1580} y={990} leave={gone} s={0.85} /></g>
      {/* # B) the machine keeps running */}
      <g opacity={on(f, q.business - 6, 14)}><Machine x={760} y={980} f={f} run={Math.min(1, run)} inputs={inputs} /></g>
      {/* # C) the next CUDA: a mystery box rising through a trap */}
      {box > 0.001 && <g opacity={box * (1 - on(f, q.test, 12))}>
        <Spot id="jx-ans2" f={f} x={1150} y={990} w={140} o={box} col={GREEN} />
        <g transform={`translate(1150 ${lerp(1200, 960, box)}) scale(0.85)`}><rect x={-80} y={-160} width={160} height={160} rx={12} fill={VELVET} stroke={GOLD} strokeWidth={6} /><path d="M-80 -110 L80 -110" stroke={GOLD} strokeWidth={6} />
          <text y={-30} textAnchor="middle" fill={GOLD} style={TXT(110)}>?</text><circle cy={-80} r={130} fill={GREEN} opacity={0.12} /></g>
        <g opacity={on(f, q.cuda, 8)}><Label x={1150} y={760} text="THE NEXT CUDA" size={44} font="Bebas Neue" color={GREEN} /></g>
      </g>}
      {/* # D) Tuesday's results envelope */}
      {envelope > 0.001 && <g opacity={envelope} transform={`translate(1270 ${lerp(-300, 430, envelope)}) scale(0.9)`}>
        <path d="M-150 -560 L-150 -170 M150 -560 L150 -170" stroke={GOLDD} strokeWidth={5} />
        <rect x={-200} y={-170} width={400} height={260} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} /><path d="M-200 -170 L0 -30 L200 -170" stroke={INK} strokeWidth={5} fill="none" />
        <circle cx={0} cy={-30} r={30} fill={RED} stroke={INK} strokeWidth={4} />
        <text y={46} textAnchor="middle" fill={INK} style={TXT(46, 3)}>RESULTS · TUESDAY</text>
      </g>}
      {/* # E) your $239 share and the missing piece */}
      {youO > 0.001 && <g opacity={youO}>
        <Person f={f} who="investorF" beats={you} x={yx} y={1010} s={0.82} />
        <g transform={`translate(${hp.x + 20} ${hp.y + 30}) rotate(-6) scale(0.6)`}><rect x={-120} y={-150} width={240} height={170} rx={10} fill={CREAM} stroke={INK} strokeWidth={6} /><text y={-90} textAnchor="middle" fill={INK} style={TXT(44)}>1 SHARE</text><text y={-40} textAnchor="middle" fill="#3E9A1E" style={TXT(48)}>$239</text></g>
        <g opacity={on(f, q.discount, 10)} transform="translate(1400 400) scale(0.9)">
          <rect x={-170} y={-120} width={340} height={240} rx={10} fill="none" stroke={GOLD} strokeWidth={6} />
          {[[-85, -60], [85, -60], [-85, 60]].map(([x, y], k) => <rect key={k} x={x - 80} y={y - 55} width={160} height={110} rx={8} fill="#5A3A6A" stroke={INK} strokeWidth={4} />)}
          <rect x={5} y={5} width={160} height={110} rx={8} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="12 8" />
          <g opacity={on(f, q.certainty, 8)} transform={`translate(${lerp(260, 85, on(f, q.certainty + 30, 30))} ${60 - 20 * Math.sin(f / 10)})`}><rect x={-80} y={-55} width={160} height={110} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fill={INK} style={TXT(36)}>CERTAINTY</text></g>
        </g>
      </g>}
      <SignPanel o={on(f, from - 6, 8)} />
      <Headline f={f} y={124} lines={[[from, 'CAN NVIDIA SURVIVE WITHOUT JENSEN?', WHITE, 84], [q.business, 'THE MACHINE KEEPS RUNNING', GREEN, 92], [q.needs, 'IT NEEDS THE NEXT BIG BET', GOLD, 92],
        [q.test, 'FIRST TEST: TUESDAY', WHITE, 100], [q.permanent, 'ONE THING MISSING: CERTAINTY', GOLD, 88], [q.jacket, 'THE JACKET IS GONE', WHITE, 100], [q.machine, 'WATCH THE MACHINE', GREEN, 100]]} />
    </g>
  )
}

export const JX_ANSWER = makePiece('jx-answer', 'The answer, back on the hook\'s keynote stage (plum hall, velvet curtains, gold spotlights): the empty stool spotlit beside the leather jacket on its stand; centre stage Nvidia\'s brass machine hums with turning gold gears around a glowing chip, fed by three lit inputs (CUSTOMERS, CUDA, CHIP PLAN); a velvet mystery box with a ? rises through a stage trap in a green spotlight (THE NEXT CUDA); a giant sealed envelope RESULTS · TUESDAY lowers on ropes; you walk on holding your 1 SHARE $239 certificate while above the stool a puzzle frame waits for one glowing gold piece, CERTAINTY; the leather jacket fades from its stand, the machine keeps humming and the curtains slowly close.', {
  mood: 'dark', Component: Answer, beats: Object.values(K),
  sfx: [['s81:running', 'riser', 0.15], ['s82:next', 'whoosh', 0.15], ['s83:tuesday', 'thump', 0.2], ['s84:certainty', 'chime', 0.2], ['s85:gone', 'softpop', 0.15]] })
