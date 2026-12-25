// ---------------------------------------------------------------- the scenes of the Short (tall, bs- prefix)
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person } from '../aimoney/common'
import { Bar, BarStack, CX, CoinStack, Cross, FLOOR, FollowButton, Headline, Paddle, Podium, PriceColumn, RazorBox, S, SDefs, SGrain, SaleRoom, Sack, Tag, Tick, pop, win } from './kit'

const cues = <K extends Record<string, string>>(c: (k: string) => number, K: K) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as { [P in keyof K]: number }
const sceneW = (f: number, a: number, b: number, d = 7) => (f >= b ? 0 : Math.min(1, Math.max(0, (f - a) / d)) * (1 - Math.min(1, Math.max(0, (f - (b - d)) / d))))

// ================================================================ bs-hook  s1–s5
const KH = {
  think1: "s1:you'd", billion1: 's1:billiondollar', makes1: 's1:makes', profit1: 's1:profit', most1: 's1:most', close1: 's1:close',
  sixteen2: 's2:sixteen', club2: 's2:club', two2: 's2:two', sales2: 's2:sales',
  unilever3: 's3:unilever', bought3: 's3:bought', billion3: 's3:billion',
  why4: 's4:why', five4: 's4:five', sells4: 's4:sells', year4: 's4:year',
  answer5: 's5:answer', hidden5: 's5:hidden', number5: 's5:number', see5: 's5:see', price5: "s5:company's", way5: 's5:way',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KH)
  const AB = t.sixteen2 - 5, BC = t.why4 - 5
  const A = sceneW(f, -20, AB), Bs = sceneW(f, AB, BC), Cs = on(f, BC, 7)
  // # A — the visual hook: a towering stack of gold bars (a billion of profit) beside the full price column; on
  // # "most don't even come close" the stack tumbles down to a single small bar
  const fallP = easeInOut(span(f, t.most1, t.close1 + 10))
  const tall = Math.round(lerp(18, 1, fallP))
  const slam = Math.sin(span(f, t.bought3 - 3, t.bought3 + 6) * Math.PI)
  return (
    <g>
      <SDefs />
      {A > 0 && <g opacity={A}>
        <SaleRoom f={f} />
        <PriceColumn x={760} y={FLOOR} h={600} fill={on(f, -10, 12)} f={f} />
        <Tag x={760} y={FLOOR - 680} t="$1 BILLION COMPANY" size={44} dy={-50} bg={S.ink} ink={S.goldL} o={on(f, t.billion1, 8)} />
        <g transform={`translate(0 ${fallP > 0 && fallP < 1 ? Math.sin(f * 2.1) * 6 : 0})`}><BarStack x={420} y={FLOOR - 6} n={tall} per={2} s={1.0} /></g>
        <Tag x={400} y={FLOOR - 40 - 62 * Math.ceil(tall / 2)} t={fallP < 0.5 ? 'A BILLION OF PROFIT?' : 'FAR LESS'} size={40} dy={-60} o={on(f, t.profit1, 8)} bg={fallP < 0.5 ? S.white : S.red} ink={fallP < 0.5 ? S.ink : S.white} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.profit1, 'pointUp', 'smiling'], [t.most1, 'shock', 'shocked'], [t.close1, 'facepalm', 'shocked']]} x={170} y={FLOOR} s={0.72} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <SaleRoom f={f} />
        <RazorBox x={300} y={FLOOR} s={1.0} o={on(f, AB + 2, 8)} />
        <CoinStack x={300} y={FLOOR - 220} h={lerp(0, 190, easeOut(span(f, t.two2, t.sales2 + 8)))} w={110} o={on(f, t.two2 - 2, 8)} />
        <Tag x={300} y={FLOOR - 430} t="SALES: ~$200 MILLION" size={40} dy={-50} o={on(f, t.sales2, 8)} />
        <Podium x={760} y={FLOOR} s={0.9} gavel={slam} covered={1} f={f} />
        <Paddle x={600} y={FLOOR - 40} n="1" up={on(f, t.unilever3, 10)} s={0.8} />
        <Sack x={760} y={FLOOR - 390} s={0.8 * pop(f, t.billion3 - 2, 12)} label="$1B" o={on(f, t.billion3 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <SaleRoom f={f} />
        {/* # five copies of the yearly sales line up beside the $1B sack (five times), then the covered dial */}
        <g opacity={1 - on(f, t.answer5 - 4, 8)}>
          {[0, 1, 2, 3, 4].map((k) => <CoinStack key={k} x={140 + k * 110} y={FLOOR} h={190} w={90} o={on(f, t.five4 + k * 3, 6)} />)}
          <Sack x={820} y={FLOOR} s={0.8} label="$1B" />
          <Tag x={360} y={FLOOR - 230} t="5 × A YEAR'S SALES" size={40} dy={-60} o={on(f, t.sells4, 8)} />
        </g>
        <g opacity={on(f, t.answer5 - 2, 8)}>
          <Podium x={CX} y={FLOOR} s={1.0} dial={0.3} covered={1 - 0.15 * Math.sin(span(f, t.see5, t.see5 + 10) * Math.PI)} f={f} />
          <Person f={f} who="hero" beats={[[0, 'scratchHead', 'thinking'], [t.hidden5, 'point', 'thinking'], [t.see5, 'pointUp', 'smiling']]} x={150} y={FLOOR} s={0.6} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.think1, 'A BILLION-DOLLAR COMPANY…', S.ink, 84], [t.most1, '…MAKES FAR LESS', S.red, 96], [t.sixteen2, 'SOLD FOR $1 BILLION', S.ink, 92], [t.why4, 'WHY 5 TIMES?', S.ink, 110], [t.answer5, 'ONE HIDDEN NUMBER', S.ink, 96]]} />
      <SGrain />
    </g>
  )
}
export const BS_HOOK = makePiece('bs-hook', 'Tall: in a mint-teal auction room a full glass price column ($1 billion company) stands beside a towering stack of gold bars (a billion of profit?) that tumbles down to one small bar on "most don\'t even come close" as you go from pointing to shock; then a razor box with a ~$200 million coin stack of sales, a buyer raises paddle 1, the gavel slams and a $1B sack pops; five copies of the sales stack line up beside the sack (5× a year\'s sales); then the podium\'s dial hidden under a red cloth that twitches as you point', {
  canvas: 'tall', mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s1:most', 'thud', 0.08], ['s3:bought', 'impact', 0.08], ['s3:billion', 'cash', 0.07]] })

// ================================================================ bs-years  s6–s12
const KY = {
  buy6: 's6:buy', business6: 's6:business', sales6: 's6:sales', profit6: 's6:profit', years6: 's6:years', ahead6: 's6:ahead',
  find7: 's7:find', money7: 's7:money', product7: 's7:product', staff7: 's7:staff', else7: 's7:else',
  guess8: 's8:guess', many8: 's8:many', years8: 's8:years', coming8: 's8:coming',
  three9: 's9:three', pay9: 's9:pay', front9: 's9:front',
  picture10: 's10:picture', small10: 's10:small', million10: 's10:million', profit10: 's10:profit',
  buyer11: 's11:buyer', eighteen11: 's11:eighteen', eighteen11b: 's11:eighteen#2', years11: 's11:years', go11: 's11:go',
  crazy12: 's12:crazy', normal12: 's12:normal',
}
const Years: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KY)
  const AB = t.picture10 - 5
  const A = sceneW(f, -20, AB), Bs = on(f, AB, 7)
  const salesH = f < t.product7 ? 220 : f < t.staff7 ? lerp(220, 150, on(f, t.product7, 10)) : f < t.else7 ? lerp(150, 90, on(f, t.staff7, 10)) : lerp(90, 0, on(f, t.else7, 10))
  const future = f < t.guess8 ? lerp(0, 3, span(f, t.years6, t.ahead6 + 10)) : lerp(1, 8, span(f, t.many8, t.coming8 + 10))
  const n18 = lerp(0, 18, span(f, t.eighteen11b, t.go11 + 6))
  const hand = easeInOut(span(f, t.pay9, t.front9 + 10))
  return (
    <g>
      <SDefs />
      {A > 0 && <g opacity={A}>
        <SaleRoom f={f} />
        {/* # this year's sales (coins) → costs taken away → one gold bar of profit; future bars stack up above it */}
        <g opacity={on(f, t.sales6 - 2, 8) * (1 - on(f, t.profit6 - 2, 8)) + on(f, t.find7 - 2, 8) * (1 - on(f, t.guess8 - 2, 8))}>
          <CoinStack x={300} y={FLOOR} h={salesH} w={130} />
          <Tag x={300} y={FLOOR - Math.max(40, salesH) - 30} t={f < t.product7 ? 'SALES' : f < t.else7 + 8 ? 'MINUS COSTS' : 'PROFIT'} size={40} dy={-60} o={1} />
          <Bar x={300} y={FLOOR} s={1.1} o={on(f, t.else7 + 6, 8)} />
        </g>
        <g opacity={on(f, t.profit6 - 2, 8) * (1 - on(f, t.find7 - 4, 8)) + on(f, t.guess8 - 2, 8)}><BarStack x={300} y={FLOOR - 6} n={future} per={1} s={1.0} /></g>
        <Tag x={300} y={FLOOR - 70 * Math.max(1, Math.floor(future)) - 30} t={f < t.guess8 ? 'YEARS AHEAD' : 'HOW MANY YEARS?'} size={40} dy={-50} o={on(f, t.years6, 8) * (1 - on(f, t.find7 - 4, 8)) + on(f, t.years8, 8) * (1 - on(f, t.pay9, 8))} />
        <Person f={f} who="investor" beats={[[0, 'idle', 'thinking'], [t.buy6, 'point', 'thinking'], [t.profit6, 'pointUp', 'smiling'], [t.find7, 'measure', 'thinking'], [t.guess8, 'think', 'thinking'], [t.pay9, 'offer', 'smiling']]} x={780} y={FLOOR} s={0.72} flip />
        <Sack x={lerp(820, 380, hand)} y={FLOOR} s={0.55} label="$" o={on(f, t.pay9, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <SaleRoom f={f} />
        <Bar x={230} y={FLOOR} s={1.2} o={on(f, t.small10, 8)} />
        <Tag x={230} y={FLOOR - 70} t="$1M PROFIT A YEAR" size={36} dy={-80} o={on(f, t.million10, 8)} />
        <Paddle x={820} y={FLOOR - 40} n="18M" up={on(f, t.eighteen11, 10)} s={0.8} />
        <BarStack x={540} y={FLOOR - 6} n={n18} per={3} s={0.62} />
        <Tag x={540} y={FLOOR - 6 * 62 * 0.62 - 40} t="18 YEARS OF PROFIT" size={40} dy={-60} o={on(f, t.years11, 8)} bg={S.ink} ink={S.goldL} />
        <Person f={f} who="investor" beats={[[0, 'idle', 'thinking'], [t.crazy12, 'shock', 'shocked'], [t.normal12, 'thumbsUp', 'smiling']]} x={150} y={FLOOR} s={0.55} o={on(f, t.crazy12 - 6, 8)} />
      </g>}
      <Headline f={f} lines={[[t.buy6, 'YOU BUY THE FUTURE', S.ink, 96], [t.find7, '1. FIND THE PROFIT', S.ink, 96], [t.guess8, '2. HOW MANY YEARS?', S.ink, 96], [t.three9, '3. PAY UP FRONT', S.ink, 96], [t.picture10, 'A SMALL EXAMPLE', S.ink, 96], [t.crazy12, "IT'S NORMAL", S.ink, 110]]} />
      <SGrain />
    </g>
  )
}
export const BS_YEARS = makePiece('bs-years', 'Tall: in the auction room a buyer points at this year\'s sales (a coin stack), then future years appear as gold bars stacking up; the coin stack shrinks as product, staff and other costs are named until one gold bar of profit is left; bars stack up year by year (how many years?) and the buyer slides a money sack over (pay up front); then one gold bar of $1M profit a year, a paddle raised for 18M, and eighteen bars stacking in rows of three (18 years of profit) as you go from shocked to thumbs up', {
  canvas: 'tall', mood: 'light', Component: Years, beats: Object.values(KY), sfx: [['s7:else', 'pop', 0.06], ['s9:front', 'cash', 0.06], ['s11:years', 'tick', 0.06]] })

// ================================================================ bs-mult  s13–s16
const KM = {
  now13: 's13:right', investors13: 's13:investors', biggest13: 's13:biggest', sp13: 's13:sp', seventeen13: 's13:seventeen', seven13: 's13:seven', times13: 's13:times', next13: 's13:next', profit13: 's13:profit', expected13: 's13:expected',
  multiplier14: 's14:multiplier',
  flip15: 's15:flip', price15: 's15:price', billion15: 's15:billion', fiftysix15: 's15:fiftysix', half15: 's15:half', million15: 's15:million', year15: 's15:year',
  not16: 's16:not', billion16: 's16:billion', fiftysix16: 's16:fiftysix', half16: 's16:half',
}
const Mult: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KM)
  const AB = t.flip15 - 5
  const A = sceneW(f, -20, AB), Bs = on(f, AB, 7)
  const dial = lerp(0.3, 17.7 / 25, easeInOut(span(f, t.seventeen13, t.times13)))
  const fillP = easeInOut(span(f, t.fiftysix15, t.year15 + 10))
  const slide = easeInOut(span(f, t.fiftysix15 - 6, t.fiftysix15 + 8))
  return (
    <g>
      <SDefs />
      {A > 0 && <g opacity={A}>
        <SaleRoom f={f} />
        <Podium x={CX} y={FLOOR} s={1.05} dial={dial} label={f >= t.seven13 ? '×17.7' : undefined} covered={1 - on(f, t.now13, 12)} f={f} />
        {[0, 1, 2, 3, 4].map((k) => <Paddle key={k} x={120 + k * 190} y={FLOOR + 10} n={String(k + 1)} up={on(f, t.investors13 + k * 3, 10) * (k === 2 ? 0 : 1)} s={0.6} />)}
        <Tag x={CX} y={FLOOR - 450} t="S&P 500 BUYERS" size={40} dy={-60} o={on(f, t.sp13, 8) * (1 - on(f, t.seventeen13, 8))} />
        <Bar x={CX} y={lerp(FLOOR - 620, FLOOR - 430, easeInOut(span(f, t.profit13, t.expected13)))} s={0.7} o={win(f, t.profit13 - 2, t.next13 + 4)} />
        <circle cx={CX} cy={FLOOR - 210} r={190} fill="url(#bs-glow)" opacity={Math.max(win(f, t.expected13, t.next13 + 10) * 0.5, on(f, t.multiplier14, 8) * 0.7)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <SaleRoom f={f} />
        <Podium x={390} y={FLOOR} s={0.78} dial={17.7 / 25} label="×17.7" f={f} />
        <Bar x={lerp(110, 300, slide)} y={FLOOR - 330} s={0.8} o={on(f, t.fiftysix15 - 8, 8) * (1 - span(f, t.fiftysix15 + 6, t.fiftysix15 + 12))} />
        <PriceColumn x={790} y={FLOOR} h={600} fill={fillP} f={f} o={on(f, t.price15 - 2, 8)} />
        <Tag x={790} y={FLOOR - 700} t="$1 BILLION" size={46} dy={-40} bg={S.ink} ink={S.goldL} o={on(f, t.billion15, 8)} />
        <circle cx={790} cy={FLOOR - 420} r={260} fill="url(#bs-glow)" opacity={win(f, t.half16 - 2, t.half16 + 30) * 0.6} />
        <Tag x={300} y={FLOOR - 400} t="ABOUT $56.5M A YEAR" size={38} dy={-110} o={on(f, t.half15, 8) * (1 - on(f, t.not16 - 4, 6)) + on(f, t.fiftysix16, 8)} />
        {/* # NOT a billion of profit: a giant ghost bar crossed out */}
        <g opacity={win(f, t.not16 - 2, t.fiftysix16 - 2)}><Bar x={300} y={FLOOR - 470} s={2.2} /><Cross x={300} y={FLOOR - 530} r={90} p={span(f, t.billion16 - 2, t.billion16 + 10)} /></g>
      </g>}
      <Headline f={f} lines={[[t.now13, 'THE REAL MARKET', S.ink, 100], [t.multiplier14, 'THE MULTIPLIER', S.ink, 110], [t.flip15, 'FLIP IT AROUND', S.ink, 104], [t.not16, 'NOT A BILLION', S.red, 110]]} />
      <SGrain />
    </g>
  )
}
export const BS_MULT = makePiece('bs-mult', 'Tall: the red cloth slides off the auction podium\'s brass dial as buyers raise numbered paddles; the needle swings to ×17.7 and the dial glows (the multiplier); then a gold bar of about $56.5M a year slides into the ×17.7 podium and the tall glass price column fills with liquid gold to $1 billion, while a giant ghost bar (a billion of profit) is crossed out', {
  canvas: 'tall', mood: 'light', Component: Mult, beats: Object.values(KM), sfx: [['s13:right', 'swish', 0.07], ['s13:seven', 'ding', 0.07], ['s15:fiftysix', 'riser', 0.06]] })

// ================================================================ bs-grow  s17–s19
const KG = {
  growing17: 's17:growing', company17: 's17:company', fast17: 's17:fast', more17: 's17:more', expect17: 's17:expect', bigger17: 's17:bigger',
  club18: "s18:club's", grown18: 's18:grown', four18: 's18:four', two18: 's18:two', four18b: 's18:four#2', fifty18: 's18:fifty', bigger18: 's18:bigger',
  unilever19: 's19:unilever', razors19: 's19:razors', betting19: 's19:betting', come19: 's19:come',
}
const Grow: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KG)
  const AB = t.club18 - 5, BC = t.unilever19 - 5
  const A = sceneW(f, -20, AB), Bs = sceneW(f, AB, BC), Cs = on(f, BC, 7)
  const dial = lerp(17.7 / 25, 0.9, easeInOut(span(f, t.more17, t.more17 + 16)))
  const g50 = easeInOut(span(f, t.two18, t.fifty18 + 6))
  return (
    <g>
      <SDefs />
      {A > 0 && <g opacity={A}>
        <SaleRoom f={f} />
        <Podium x={720} y={FLOOR} s={0.75} dial={dial} f={f} />
        {[0, 1, 2].map((k) => <Bar key={k} x={160 + k * 150} y={FLOOR} s={0.6 + k * 0.28 * (k === 2 ? 1 + 0.2 * on(f, t.bigger17, 10) : 1)} o={k === 0 ? on(f, t.company17, 8) : on(f, t.expect17 + k * 5, 8)} />)}
        <Person f={f} who="investor" beats={[[0, 'idle', 'smiling'], [t.more17, 'pointUp', 'smiling'], [t.bigger17, 'celebrate', 'smiling']]} x={940} y={FLOOR} s={0.5} flip />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <SaleRoom f={f} />
        <RazorBox x={250} y={FLOOR} s={0.8} />
        <CoinStack x={620} y={FLOOR} h={lerp(16, 50 * 16, g50) * 0.72} w={150} o={on(f, t.four18 - 2, 8)} />
        <Tag x={620} y={FLOOR - lerp(16, 800, g50) * 0.72 - 20} t={f < t.two18 ? '$4M' : f < t.fifty18 ? '$200M' : '50× BIGGER'} size={44} dy={-60} o={on(f, t.four18, 8)} bg={f >= t.fifty18 ? S.ink : S.white} ink={f >= t.fifty18 ? S.goldL : S.ink} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <SaleRoom f={f} />
        {/* # this year's razors crossed out; the bet is on the bars of years still to come, stacking up */}
        <RazorBox x={250} y={FLOOR} s={0.8} />
        <Cross x={250} y={FLOOR - 110} r={80} p={span(f, t.razors19 - 2, t.razors19 + 10)} />
        <BarStack x={700} y={FLOOR - 6} n={lerp(0, 10, span(f, t.betting19, t.come19 + 12))} per={2} s={0.8} />
        <Tick x={700} y={FLOOR - 450} r={44} p={span(f, t.come19, t.come19 + 10)} />
      </g>}
      <Headline f={f} lines={[[t.growing17, 'GROWING FAST? PAY MORE', S.ink, 92], [t.club18, '$4M → $200M', S.ink, 110], [t.unilever19, 'A BET ON THE FUTURE', S.ink, 96]]} />
      <SGrain />
    </g>
  )
}
export const BS_GROW = makePiece('bs-grow', 'Tall: three gold bars, each bigger than the last (next year\'s profit bigger), appear while the podium needle climbs and the buyer celebrates; then beside the razor box a $4M coin stack grows fifty times into a $200M tower (50× bigger); then this year\'s razors are crossed out and gold bars for the years still to come stack up and get a tick', {
  canvas: 'tall', mood: 'light', Component: Grow, beats: Object.values(KG), sfx: [['s17:more', 'swish', 0.06], ['s18:fifty', 'cash', 0.07], ['s19:razors', 'thud', 0.06]] })

// ================================================================ bs-end  s20–s25
const KE = {
  both20: 's20:both', ways20: 's20:ways',
  buyers21: 's21:buyers', nine21: 's21:nine', eighteen21: 's21:eighteen', drops21: 's21:drops', eighteen21b: 's21:eighteen#2', nine21b: 's21:nine#2',
  same22: 's22:same', same21: 's21:same', business21: 's21:business', profit22: 's22:profit', half22: 's22:half', price22: 's22:price',
  next23: 's23:next', billion23: 's23:billion', makes23: 's23:makes', think23: 's23:think', multiplied23: 's23:multiplied',
  two24: 's24:two', sales24: 's24:sales', became24: 's24:became', price24: 's24:price',
  follow25: 's25:follow', money25: 's25:money', works25: 's25:works',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, KE)
  const AB = t.next23 - 5, BC = t.follow25 - 5
  const A = sceneW(f, -20, AB), Bs = sceneW(f, AB, BC), Cs = on(f, BC, 7)
  const dial = f < t.nine21 ? 18 / 25 : lerp(18 / 25, 9 / 25, easeInOut(span(f, t.nine21, t.eighteen21 + 8)))
  const fill = f < t.drops21 ? 1 : lerp(1, 0.5, easeInOut(span(f, t.drops21, t.nine21b + 8)))
  const into = easeInOut(span(f, t.became24, t.price24 + 6))
  const press = span(f, t.follow25, t.follow25 + 8)
  return (
    <g>
      <SDefs />
      {A > 0 && <g opacity={A}>
        <SaleRoom f={f} dark />
        <Podium x={330} y={FLOOR} s={0.72} dial={dial} label={f >= t.nine21b ? '×9' : '×18'} f={f} />
        <PriceColumn x={790} y={FLOOR} h={600} fill={fill} ghost={on(f, t.drops21, 8)} f={f} dark />
        <Tag x={790} y={FLOOR - 56 - 600 * fill} t={f < t.drops21 ? '$18M' : '$9M'} size={46} dy={-50} bg={S.plum} ink={S.goldL} o={on(f, t.eighteen21, 8)} />
        <Bar x={330} y={FLOOR - 340} s={0.7 * (1 + 0.15 * Math.sin(span(f, t.business21, t.business21 + 10) * Math.PI))} o={on(f, t.same21 - 2, 8)} />
        <Tag x={790} y={FLOOR - 700} t="HALF THE PRICE" size={44} dy={-30} bg={S.red} ink={S.white} o={on(f, t.half22, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <SaleRoom f={f} />
        {/* # the loop back to the start: the $200M sales stack pours into the column, which fills to a billion */}
        <CoinStack x={lerp(280, 560, into)} y={FLOOR} h={lerp(190, 40, into)} w={110} o={on(f, t.two24 - 2, 8) * (1 - span(f, t.price24, t.price24 + 8))} />
        <Tag x={280} y={FLOOR - 230} t="~$200M OF SALES" size={38} dy={-60} o={on(f, t.sales24, 8) * (1 - on(f, t.became24, 6))} />
        <Podium x={330} y={FLOOR} s={0.6} dial={17.7 / 25} label="×" f={f} />
        <PriceColumn x={790} y={FLOOR} h={600} fill={f < t.two24 ? lerp(0.3, 1, on(f, t.multiplied23, 14)) : lerp(0.3, 1, into)} f={f} o={on(f, t.billion23, 8)} />
        <Tag x={790} y={FLOOR - 700} t="$1 BILLION PRICE" size={44} dy={-40} bg={S.ink} ink={S.goldL} o={on(f, t.price24, 8)} />
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.makes23, 'crossNoA', 'smiling', 'crossNoB', 10], [t.think23, 'pointUp', 'smiling'], [t.became24, 'taDa', 'smiling']]} x={150} y={FLOOR} s={0.5} o={on(f, t.next23, 8) * (1 - on(f, t.two24 - 4, 8))} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <SaleRoom f={f} />
        <FollowButton x={430} y={640} press={press} ring={on(f, t.money25, 6)} f={f} />
        <Person f={f} who="hero" beats={[[0, 'present', 'smiling'], [t.follow25, 'push', 'smiling'], [t.works25, 'thumbsUp', 'smiling']]} x={CX} y={FLOOR} s={0.95} />
      </g>}
      <Headline f={f} lines={[[t.both20, 'IT WORKS BOTH WAYS', S.goldL, 96], [t.same22, 'SAME PROFIT, HALF THE PRICE', S.goldL, 80], [t.next23, 'VALUE = PROFIT × MULTIPLIER', S.ink, 78], [t.two24, '$200M → $1 BILLION', S.ink, 100]]} until={t.follow25} />
      <SGrain />
    </g>
  )
}
export const BS_END = makePiece('bs-end', 'Tall: the auction room at night: the podium needle drops from ×18 to ×9 and the glass price column drains from $18M to $9M (a line marks the old level) while the same gold bar of profit sits beside it (half the price); then by day you cross your arms ("not what it makes") and point up as the column fills (multiplied); the ~$200M sales stack pours into the ×17.7 podium and the column fills to a $1 billion price as you go ta-da; then you press a big red FOLLOW button whose bell rings', {
  canvas: 'tall', mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s21:drops', 'thud', 0.07], ['s24:price', 'ding', 0.08], ['s25:follow', 'tick', 0.08]] })
