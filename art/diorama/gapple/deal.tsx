// ---------------------------------------------------------------- s10–s15: step two — how the deal works.
// A) the giant phone again: "running shoes" types into the bar, results slide in, the top three turn into gold AD cards
//    from shoe shops, a finger taps the first one. B) the phone gives way to a striped shoe shop and the GOOGLE tower; a
//    coin hops from the shop into the tower ("the shop pays Google"). C) the tower hands coins along the cable to the APPLE
//    pavilion; a witness stand rises in between with an expert whose speech bubble reads 36%. D) 100 coins in a 10×10 grid;
//    36 slide right under APPLE ($36), 64 slide left under GOOGLE ($64). E) the APPLE pavilion alone: a search engine gear
//    gets a cross, an AD card gets a cross, and a big switch on its wall flips to DEFAULT: GOOGLE.
import React from 'react'
import { lerp, on, pop, easeOut, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { DayWorld, Vig, Headline, Pill, BigPhone, GTower, APavilion, ShoeShop, Coin, Cross, Glint, win, flyTo, CX, FLOOR, WHITE, COBALT, HONEY, HONEY2, INKD, INK2, MINT, CORAL, TXT } from './kit'

const QS = 'running shoes'

const Deal: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), deal = c('s10:deal'), works = c('s10:works')
  const search = c('s11:search'), shoes = c('s11:shoes'), safari = c('s11:safari'), results = c('s11:results'), shows = c('s11:shows'), ads = c('s11:ads'), shops = c('s11:shops')
  const tap = c('s12:tap'), shop = c('s12:shop'), pays = c('s12:pays'), google12 = c('s12:google')
  const hands = c('s13:hands'), money13 = c('s13:money'), apple13 = c('s13:apple'), trial = c('s13:trial'), expert = c('s13:expert'), share = c('s13:share'), n36 = c('s13:36')
  const round = c('s14:round'), safari14 = c('s14:safari'), n100 = c('s14:100'), gets = c('s14:gets'), a36 = c('s14:36'), keeps = c('s14:keeps'), n64 = c('s14:64')
  const s15 = c('s15'), run = c('s15:run'), engine = c('s15:engine'), sell = c('s15:sell'), ads15 = c('s15:ads'), box = c('s15:box'), set = c('s15:set')

  const A = win(f, s10 - 2, shop - 4), B = win(f, shop - 4, hands - 4), Cc = win(f, hands - 4, round - 2), Dd = win(f, round - 2, s15 - 2), E = on(f, s15 - 2, 8)
  const typed = QS.slice(0, Math.max(0, Math.min(QS.length, Math.floor((f - search) / 2.2))))
  const [cx1, cy1, ct1] = flyTo(f, pays - 4, [300, FLOOR - 230], [700, FLOOR - 560], 18, 140)
  const coinsTo = (k: number) => { const t0 = hands + k * 8, [x, y, t] = flyTo(f, t0, [230, FLOOR - 470], [820, FLOOR - 200], 22, 200); return { x, y, t, show: f >= t0 && t < 1 } }
  const witness: Beat[] = [[trial - 4, 'idle', 'neutral'], [expert, 'explain', 'neutral'], [n36, 'countOne', 'smiling']]
  // # the 10×10 coin grid: index < 36 goes to Apple (right), the rest to Google (left)
  const g = Array.from({ length: 100 }, (_, i) => {
    const col = i % 10, row = Math.floor(i / 10), x0 = 320 + col * 40, y0 = 560 + row * 40
    const toApple = i < 36, t = easeOut(span(f, toApple ? a36 - 6 : n64 - 10, (toApple ? a36 : n64) + 10))
    const k = toApple ? i : i - 36, per = toApple ? 6 : 8
    const x1 = toApple ? 640 + (k % per) * 40 : 100 + (k % per) * 40, y1 = 1060 - Math.floor(k / per) * 40
    return { x: lerp(x0, x1, t), y: lerp(y0, y1, t), toApple }
  })
  return (
    <g>
      <DayWorld f={f} id="ga-deal" />
      {/* # A) the search with ads */}
      {A > 0.001 && <g opacity={A}>
        <BigPhone x={CX} y={760} s={0.86 * pop(f, s10 - 2)} f={f} typed={typed} caret={f < results} go={span(f, safari, safari + 10)} results={on(f, results, 16)} ads={on(f, ads - 4, 6)} tap={span(f, tap - 10, tap + 6)} label="GOOGLE" />
        <Glint f={f} at={deal} x={760} y={380} col={HONEY} />
        <Glint f={f} at={works} x={240} y={500} col={COBALT} />
        <Glint f={f} at={shoes} x={700} y={430} col={CORAL} />
        <Glint f={f} at={shows} x={300} y={600} col={HONEY} />
        <Glint f={f} at={shops} x={720} y={760} col={CORAL} />
      </g>}
      {/* # B) the shop pays Google */}
      {B > 0.001 && <g opacity={B}>
        <ShoeShop x={300} y={FLOOR} s={1.0 * pop(f, shop - 4)} />
        <GTower x={720} y={FLOOR} s={0.75 * pop(f, shop)} lit={on(f, google12, 30)} />
        {f >= pays - 4 && ct1 < 1 && <Coin x={cx1} y={cy1} s={0.9} />}
        <g opacity={on(f, pays + 14, 6)}><Pill x={720} y={FLOOR - 640} t="+ $" col={MINT} size={56} s={pop(f, pays + 14)} /></g>
      </g>}
      {/* # C) Google hands part to Apple; the expert at the trial */}
      {Cc > 0.001 && <g opacity={Cc}>
        <GTower x={190} y={FLOOR} s={0.62} lit={on(f, money13, 30)} />
        <APavilion x={820} y={FLOOR} s={0.5 * pop(f, apple13 - 4)} o={on(f, apple13 - 6, 6)} />
        <path d="M230 770 Q520 600 820 1040" fill="none" stroke={INKD} strokeWidth={5} strokeDasharray="14 10" opacity={on(f, hands, 8) * (1 - on(f, trial, 10) * 0.6)} />
        {Array.from({ length: 6 }, (_, k) => { const r = coinsTo(k); return r.show ? <Coin key={k} x={r.x} y={r.y} s={0.6} /> : null })}
        {/* # the witness stand rises between them */}
        <g opacity={on(f, trial, 8)} transform={`translate(${CX} ${lerp(FLOOR + 200, FLOOR, on(f, trial, 14))})`}>
          <Person f={f} who="investor" beats={witness} x={0} y={-150} s={0.55} />
          <rect x={-150} y={-180} width={300} height={180} rx={14} fill="#7A4E2D" /><rect x={-160} y={-196} width={320} height={26} rx={8} fill="#94603A" />
          <text y={-80} textAnchor="middle" fill="#F5E3C8" style={TXT(40, 3)}>{f >= expert ? 'EXPERT' : 'TRIAL'}</text>
        </g>
        <g opacity={on(f, share, 6)} transform={`translate(${CX} 560) scale(${pop(f, n36 - 4)})`}>
          <rect x={-150} y={-90} width={300} height={170} rx={40} fill={WHITE} stroke={INKD} strokeWidth={6} />
          <path d="M-20 78 L0 124 L30 78" fill={WHITE} stroke={INKD} strokeWidth={6} strokeLinejoin="round" />
          <rect x={-24} y={70} width={60} height={14} fill={WHITE} />
          <text y={42} textAnchor="middle" fill={COBALT} style={TXT(120)}>{f >= n36 ? '36%' : '?'}</text>
        </g>
      </g>}
      {/* # D) 100 dollars split 36 / 64 */}
      {Dd > 0.001 && <g opacity={Dd}>
        <g opacity={on(f, safari14 - 4, 8)}>
          {g.map((p, i) => <g key={i} opacity={on(f, round + (i % 10) * 1.5, 6)}>
            <circle cx={p.x} cy={p.y + 3} r={17} fill={HONEY2} /><circle cx={p.x} cy={p.y} r={17} fill={p.toApple && f >= a36 - 6 ? '#FFD36E' : HONEY} />
          </g>)}
        </g>
        <g opacity={on(f, round, 6) * (1 - on(f, a36 - 6, 8))}><Pill x={CX} y={480} t={f >= n100 ? "EXAMPLE: $100 OF AD MONEY" : "AN EXAMPLE"} col={HONEY} tc={INKD} size={52} s={pop(f, n100)} /></g>
        <g opacity={on(f, gets - 2, 6)}><Pill x={760} y={1150} t="APPLE  $36" col={INKD} size={50} s={pop(f, a36)} /></g>
        <g opacity={on(f, keeps - 2, 6)}><Pill x={240} y={1150} t="GOOGLE  $64" col={COBALT} size={50} s={pop(f, n64)} /></g>
      </g>}
      {/* # E) Apple doesn't run search or sell the ads — it just sets the switch */}
      {E > 0.001 && <g opacity={E}>
        <APavilion x={CX} y={FLOOR} s={1.05 * pop(f, s15 - 2)} />
        <g opacity={on(f, run - 2, 6)} transform={`translate(230 480) scale(${pop(f, run - 2)}) rotate(${(f - run) * 2})`}>
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-16} y={-82} width={32} height={34} rx={6} fill={INK2} transform={`rotate(${k * 45})`} />)}
          <circle r={58} fill={INK2} /><circle r={22} fill="#FBF1DE" />
        </g>
        <g opacity={on(f, engine, 6)}><Cross x={230} y={480} s={0.9} /></g>
        <g opacity={on(f, sell - 2, 6)} transform={`translate(770 480) scale(${pop(f, sell - 2)})`}><rect x={-80} y={-50} width={160} height={100} rx={16} fill={HONEY} /><text y={26} textAnchor="middle" fill={INKD} style={TXT(76)}>AD</text></g>
        <g opacity={on(f, ads15, 6)}><Cross x={770} y={480} s={0.9} /></g>
        {/* # the switch */}
        <g opacity={on(f, box - 4, 6)} transform={`translate(${CX} 700) scale(${pop(f, box - 4)})`}>
          <rect x={-220} y={-70} width={440} height={140} rx={70} fill={WHITE} stroke={INKD} strokeWidth={6} />
          <rect x={-200} y={-50} width={400} height={100} rx={50} fill={f >= set ? COBALT : '#D6D9E6'} />
          <circle cx={lerp(-150, 150, on(f, set, 10))} cy={0} r={44} fill={WHITE} />
          <text x={lerp(60, -60, on(f, set, 10))} y={16} textAnchor="middle" fill={WHITE} style={TXT(44, 3)} opacity={on(f, set, 8)}>GOOGLE</text>
        </g>
        <g opacity={on(f, set, 8)}><Pill x={CX} y={590} t="DEFAULT" col={INKD} size={42} /></g>
      </g>}
      <Vig id="ga-deal" k={0.18} />
      <Headline f={f} lines={[[s10, 'STEP 2', COBALT, 120], [results, 'ADS NEXT TO RESULTS', INKD, 96], [shop, 'THE SHOP PAYS GOOGLE', INKD, 96], [hands, 'GOOGLE PAYS APPLE', INKD, 100], [round, '$100 SPLIT', INKD, 112], [s15, 'APPLE JUST…', INKD, 112], [box, 'KEEPS THE BOX', INKD, 112]]} />
    </g>
  )
}

export const GA_DEAL = makePiece('ga-deal', 'Step two on the sunny cream day: "running shoes" types into the giant phone bar, results slide in and the top three turn into gold AD cards with a coral shoe, a finger taps the first; a striped coral shoe shop and the cobalt GOOGLE tower, a coin hops from shop to tower (+ $); the tower sends coins along a dashed cable to the white APPLE pavilion and a wooden witness stand rises between them with an expert whose speech bubble reads 36%; a 10 by 10 grid of coins ($100 OF AD MONEY, an example) splits: 36 slide right under APPLE $36, 64 slide left under GOOGLE $64; the APPLE pavilion alone, a grey search-engine gear and a gold AD card each get a coral cross and a big switch flips to GOOGLE (DEFAULT).', {
  canvas: 'tall', mood: 'light', Component: Deal,
  beats: ["s10", "s10:deal", "s10:works", "s11:search", "s11:shoes", "s11:safari", "s11:results", "s11:shows", "s11:ads", "s11:shops", "s12:tap", "s12:shop", "s12:pays", "s12:google", "s13:hands", "s13:money", "s13:apple", "s13:trial", "s13:expert", "s13:share", "s13:36", "s14:round", "s14:safari", "s14:100", "s14:gets", "s14:36", "s14:keeps", "s14:64", "s15", "s15:run", "s15:engine", "s15:sell", "s15:ads", "s15:box", "s15:set"],
  sfx: [['s12:tap', 'click', 0.25], ['s12:pays', 'coin', 0.2], ['s13:36', 'pop', 0.25], ['s14:36', 'whoosh', 0.15], ['s15:set', 'click', 0.25]] })
