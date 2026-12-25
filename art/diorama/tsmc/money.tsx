// ---------------------------------------------------------------- s11–s14: step two — the factories cost a fortune.
// A) the clean-room night: the white TSMC fab; two rivals walk up with question marks, and a dashed empty outline of a
//    second fab appears beside it ("build them too?"). B) a golden chute pours coins into the fab; a counter climbs to
//    $41 BILLION · 2025; a huge chip-making machine rolls in on the word. C) a year sign flips 2025 → 2026 → 2027 with a
//    fresh pour each year, and the chip in front shrinks smaller and glows faster; a rival fab grabs it if the pour stops.
// D) a rival on a running treadmill with a small coin bag (TENS OF BILLIONS, EVERY YEAR); then a row of six would-be
//    rivals — five fade away: VERY FEW CAN TRY.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { CleanRoom, Vig, Headline, Label, Fab, Chip, Coin, Glint, win, CX, FLOOR, WHITE, MINT, VIOLET, GOLD, GOLD2, CORAL, NAVYI, SILVER, SILVER2, LIME, TXT } from './kit'

const Money: React.FC<PieceProps> = ({ f, c }) => {
  const s11 = c('s11'), why = c('s11:why'), anyone = c('s11:anyone'), build = c('s11:build'), too = c('s11:too')
  const factories = c('s12:factories'), cost = c('s12:cost'), fortune = c('s12:fortune'), alone = c('s12:alone'), spent = c('s12:spent'), n41 = c('s12:41'), machines = c('s12:machines')
  const keep = c('s13:keep'), every = c('s13:every'), year = c('s13:year'), next = c('s13:next'), smaller = c('s13:smaller'), faster = c('s13:faster'), built = c('s13:built'), someone = c('s13:someone')
  const rival = c('s14:rival'), need = c('s14:need'), tens = c('s14:tens'), every14 = c('s14:every'), year14 = c('s14:year'), keep14 = c('s14:keep'), very = c('s14:very'), few = c('s14:few'), tryy = c('s14:try')

  const A = win(f, s11 - 2, factories - 4), B = win(f, factories - 4, keep - 4), Cc = win(f, keep - 4, rival - 4), D = on(f, rival - 4, 8)
  const rivals: Beat[] = [[s11 - 2, 'walkA', 'thinking', 'walkB', 10], [anyone, 'think', 'thinking'], [build, 'scratchHead', 'thinking']]
  const rx = lerp(-100, 160, on(f, s11 - 2, 30))
  const count = Math.min(41, Math.max(0, Math.round(41 * span(f, spent - 10, n41 + 4))))
  const pour = (a: number, b: number) => f >= a && f < b
  const yr = f < every ? 2025 : f < next ? 2026 : 2027
  const shrink = lerp(1.1, 0.55, on(f, smaller - 4, 16))
  const runner: Beat[] = [[rival - 4, 'runA', 'worried', 'runB', 8], [very, 'despair', 'worried']]
  const belt = (f * 8) % 60
  return (
    <g>
      <CleanRoom f={f} id="ts-money" />
      {/* # A) why doesn't anyone else build them? */}
      {A > 0.001 && <g opacity={A}>
        <Fab x={620} y={FLOOR} s={0.62} f={f} />
        <g opacity={on(f, too - 4, 8)}><rect x={60} y={FLOOR - 190} width={340} height={190} rx={12} fill="none" stroke={MINT} strokeWidth={5} strokeDasharray="16 12" /><text x={230} y={FLOOR - 80} textAnchor="middle" fill={MINT} style={TXT(80)}>?</text></g>
        <g transform={`translate(${rx} 0)`} opacity={1 - on(f, too - 6, 8)}>
          <Person f={f} who="buyer" beats={rivals} x={0} y={FLOOR} s={0.62} />
          <Person f={f} who="worker" beats={rivals} x={150} y={FLOOR} s={0.62} />
          <g opacity={on(f, anyone, 6)}><text x={75} y={FLOOR - 400} textAnchor="middle" fill={WHITE} style={TXT(90)}>??</text></g>
        </g>
        <Glint f={f} at={why} x={620} y={FLOOR - 340} col={MINT} />
      </g>}
      {/* # B) $41 billion in one year */}
      {B > 0.001 && <g opacity={B}>
        <Fab x={CX} y={FLOOR} s={0.85} f={f} lit={on(f, spent, 20)} />
        {/* # the coin chute */}
        <g opacity={on(f, cost - 4, 6)}>
          <path d={`M${CX - 70} 420 L${CX + 70} 420 L${CX + 40} 640 L${CX - 40} 640 Z`} fill={GOLD2} stroke={GOLD} strokeWidth={5} />
          {pour(cost, keep) && Array.from({ length: 8 }, (_, i) => { const t = ((f - cost) / 22 + i / 8) % 1; return <Coin key={i} x={CX + 20 * Math.sin(i * 2)} y={lerp(620, FLOOR - 330, t)} s={0.5} /> })}
        </g>
        <g opacity={on(f, spent - 10, 6)} transform={`translate(240 520)`}><rect x={-190} y={-56} width={380} height={112} rx={20} fill={NAVYI} stroke={GOLD} strokeWidth={5} />
          <text y={30} textAnchor="middle" fill={GOLD} style={TXT(80)}>{`$${count} BILLION`}</text></g>
        <g opacity={on(f, alone - 4, 6)}><Label x={240} y={630} t="IN 2025 ALONE" col={VIOLET} size={40} /></g>
        {/* # a big machine rolls in */}
        <g opacity={on(f, machines - 6, 6)} transform={`translate(${lerp(1200, 820, on(f, machines - 6, 18))} ${FLOOR})`}>
          <rect x={-110} y={-260} width={220} height={260} rx={14} fill={SILVER} stroke={SILVER2} strokeWidth={5} />
          <rect x={-80} y={-220} width={160} height={70} rx={8} fill={NAVYI} /><circle cx={0} cy={-185} r={22} fill={VIOLET} opacity={0.6 + 0.4 * Math.sin(f / 4)} />
          <rect x={-90} y={-120} width={180} height={20} rx={6} fill={SILVER2} /><text y={-50} textAnchor="middle" fill={NAVYI} style={TXT(36, 2)}>MACHINE</text>
        </g>
        <Glint f={f} at={fortune} x={CX + 80} y={440} col={GOLD} />
        <Glint f={f} at={factories} x={CX - 200} y={FLOOR - 300} col={MINT} />
      </g>}
      {/* # C) every year again — smaller, faster */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Fab x={640} y={FLOOR} s={0.62} f={f} />
        <g opacity={on(f, keep - 4, 6)} transform="translate(640 560)">
          <rect x={-150} y={-60} width={300} height={120} rx={16} fill={NAVYI} stroke={MINT} strokeWidth={5} />
          <text y={34} textAnchor="middle" fill={MINT} style={TXT(96)}>{yr}</text>
        </g>
        {[keep, every, next].map((a, k) => pour(a, a + 26) && Array.from({ length: 5 }, (_, i) => { const t = ((f - a) / 18 + i / 5) % 1; return <Coin key={`${k}${i}`} x={640 + 40 * Math.sin(i * 3)} y={lerp(640, FLOOR - 230, t)} s={0.45} /> }))}
        <Chip x={260} y={820} s={shrink * pop(f, next - 4)} o={on(f, next - 4, 6)} glow={on(f, faster, 8)} f={f} />
        <g opacity={on(f, smaller, 6)}><Label x={260} y={1060} t="SMALLER" col={MINT} tc={NAVYI} size={44} /></g>
        <g opacity={on(f, faster, 6)}><Label x={260} y={600} t="FASTER" col={LIME} tc={NAVYI} size={44} s={pop(f, faster)} /></g>
        <g opacity={on(f, someone - 4, 6)}><Label x={260} y={1150} t="…OR SOMEONE ELSE BUILDS IT" col={CORAL} size={36} s={pop(f, someone - 4)} /></g>
        <Glint f={f} at={spentGlint(c)} x={640} y={900} col={GOLD} />
        <Glint f={f} at={year} x={760} y={520} col={MINT} />
        <Glint f={f} at={built} x={260} y={820} col={WHITE} />
      </g>}
      {/* # D) a rival needs tens of billions a year — very few can try */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={1 - on(f, very, 8)}>
          <rect x={120} y={FLOOR - 40} width={500} height={40} rx={20} fill="#2C336A" />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={130 + ((i * 60 + belt) % 480)} y={FLOOR - 34} width={20} height={28} rx={4} fill="#4A5292" />)}
          <Person f={f} who="buyer" beats={runner} x={370} y={FLOOR - 40} s={0.66} />
          <g opacity={on(f, need, 6)}><Coin x={520} y={FLOOR - 330} s={0.8 * pop(f, need)} /></g>
          <g opacity={on(f, tens, 6)}><Label x={680} y={600} t="TENS OF BILLIONS" col={GOLD} tc={NAVYI} size={52} s={pop(f, tens)} /></g>
          <g opacity={on(f, every14, 6)}><Label x={680} y={700} t="EVERY YEAR" col={VIOLET} size={46} s={pop(f, every14)} /></g>
          <g opacity={on(f, keep14, 6)}><Label x={680} y={800} t="JUST TO KEEP UP" col={CORAL} size={42} s={pop(f, keep14)} /></g>
        </g>
        <g opacity={on(f, very - 4, 8)}>
          {Array.from({ length: 6 }, (_, k) => <g key={k} opacity={k === 2 ? 1 : 1 - on(f, few + k * 3, 10)}>
            <Person f={f} who={['buyer', 'worker', 'investor', 'hero', 'owner', 'investorF'][k]} beats={[[very - 4, 'idle', 'neutral'], [tryy, k === 2 ? 'confident' : 'idle', 'neutral']]} x={130 + k * 150} y={FLOOR} s={0.5} />
          </g>)}
          <g opacity={on(f, few, 6)}><Label x={CX} y={720} t="VERY FEW CAN TRY" col={CORAL} size={60} s={pop(f, few)} /></g>
        </g>
        <Glint f={f} at={year14} x={680} y={650} col={WHITE} />
        <Glint f={f} at={companies(c)} x={CX} y={900} col={MINT} />
      </g>}
      <Vig id="ts-money" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s11, 'STEP 2', MINT, 120], [build, 'WHY NOT BUILD THEM TOO?', WHITE, 90], [factories, 'A FORTUNE', GOLD, 130], [keep, 'EVERY. SINGLE. YEAR.', WHITE, 104], [rival, 'TO KEEP UP…', WHITE, 116]]} />
    </g>
  )
}
const spentGlint = (c: (k: string) => number) => c('s13:spending')
const companies = (c: (k: string) => number) => c('s14:companies')

export const TS_MONEY = makePiece('ts-money', 'Step two in the indigo clean-room night: the white TSMC fab with two rivals walking up with ?? and a dashed empty fab outline beside it; a golden chute pours coins into the fab as a gold counter climbs to $41 BILLION (IN 2025 ALONE) and a silver MACHINE rolls in; a mint year sign flips 2025, 2026, 2027 with a fresh coin pour each year while a glowing chip shrinks SMALLER and glows FASTER (…OR SOMEONE ELSE BUILDS IT); a rival runs on a treadmill with one coin (TENS OF BILLIONS, EVERY YEAR, JUST TO KEEP UP); then a row of six would-be rivals, five fade away (VERY FEW CAN TRY).', {
  canvas: 'tall', mood: 'dark', Component: Money,
  beats: ["s11", "s11:why", "s11:anyone", "s11:build", "s11:too", "s12:factories", "s12:cost", "s12:fortune", "s12:alone", "s12:spent", "s12:41", "s12:machines", "s13:keep", "s13:every", "s13:year", "s13:next", "s13:smaller", "s13:faster", "s13:built", "s13:someone", "s14:rival", "s14:need", "s14:tens", "s14:every", "s14:year", "s14:keep", "s14:very", "s14:few", "s14:try", "s13:spending", "s14:companies"],
  sfx: [['s12:fortune', 'cash', 0.2], ['s12:41', 'pop', 0.25], ['s12:machines', 'thud', 0.2], ['s13:every', 'coin', 0.15], ['s13:next', 'coin', 0.15], ['s14:few', 'whoosh', 0.2]] })
