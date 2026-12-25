// ---------------------------------------------------------------- s14–s19: he signs it away — and what 10% would be now.
// A) the workshop: Wayne signs the sheet with a pen; a stack of coins rises ($800), then a second stack ($1,500), and the
//    two slide together into one: $2,300 TOTAL. B) a brown dusk: a little wooden garage grows into a gleaming glass tower
//    marked APPLE. C) the 45/45/10 pie on cream: each time new investors put money in, a new olive slice is added and every
//    founder slice shrinks; Wayne's mustard slice is ringed and gets smaller. D) a tall range bar: $75B at the bottom,
//    filling up past $300B+ at the top.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Shop, Dusk, Vig, Headline, Tag, Agreement, Stack, Tower, Pie, Glint, win, CX, FLOOR, WHITE, MUSTARD, MUSTARD2, RUST, TEAL, INK, CREAM, WALNUT, OLIVE, AMBER, GREEN, TXT } from './kit'

const Sell: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), signed = c('s14:signed'), share = c('s14:share'), away = c('s14:away'), n800 = c('s14:800'), later = c('s14:later'), took = c('s14:took'), n1500 = c('s14:1500'), give = c('s14:give'), claim = c('s14:claim')
  const n2300 = c('s15:2300'), total = c('s15:total')
  const course = c('s16:course'), apple = c('s16:apple'), fail = c('s16:fail'), grew = c('s16:grew'), valuable = c('s16:valuable'), earth = c('s16:earth')
  const s17 = c('s17'), worth = c('s17:worth'), simple = c('s17:simple'), stayed = c('s17:stayed')
  const s18 = c('s18'), investors = c('s18:investors'), money = c('s18:money'), shares = c('s18:shares'), slice = c('s18:slice'), smaller = c('s18:smaller')
  const estimates = c('s19:estimates'), today = c('s19:today'), n75 = c('s19:75'), more = c('s19:more'), n300 = c('s19:300'), billion = c('s19:billion')

  const A = win(f, s14 - 2, course - 4), B = win(f, course - 4, s17 - 2), Cc = win(f, s17 - 2, estimates - 4), D = on(f, estimates - 4, 8)
  const wayne: Beat[] = [[s14 - 2, 'idle', 'neutral'], [signed, 'type', 'neutral'], [n800, 'receive', 'neutral'], [claim, 'relief', 'smiling']]
  const merge = on(f, n2300 - 4, 14)
  // # dilution: new olive slices join one per word; founders' slices shrink as a share of the whole
  const adds = [s18, investors, money, shares].map((a) => on(f, a, 10))
  const newV = adds.reduce((p, q) => p + q * 22, 0)
  const parts = [{ v: 45, col: TEAL }, { v: 45, col: RUST }, { v: 10, col: MUSTARD }, ...adds.map((a) => ({ v: Math.max(0.0001, a * 22), col: OLIVE }))]
  const fill = on(f, n75 - 2, 10) * 0.25 + on(f, more, 30) * 0.75
  return (
    <g>
      {B > 0.001 ? <Dusk f={f} id="rw-sell" spot={CX} /> : null}
      <g opacity={1 - B}><Shop f={f} id="rw-sell2" /></g>
      {/* # A) signed away: $800 + $1,500 = $2,300 */}
      {A > 0.001 && <g opacity={A}>
        <Agreement x={420} y={720} s={0.9 * pop(f, s14 - 2)} r={-6} pie={1} stamp="SIGNED AWAY" stampO={on(f, away, 8)} />
        <Person f={f} who="owner" beats={wayne} x={180} y={FLOOR} s={0.72} />
        <g transform={`translate(${lerp(720, 800, merge)} 0)`}><Stack x={0} y={FLOOR} n={lerp(4, 0, merge)} s={1} o={on(f, n800 - 4, 6) * (1 - merge)} /></g>
        <g transform={`translate(${lerp(880, 800, merge)} 0)`}><Stack x={0} y={FLOOR} n={7} s={1} o={on(f, n1500 - 4, 6) * (1 - merge)} /></g>
        <Stack x={800} y={FLOOR} n={11} s={1} o={merge} />
        <g opacity={on(f, n800, 6) * (1 - merge)}><Tag x={720} y={1000} t="$800" col={MUSTARD} tc={INK} size={52} s={pop(f, n800)} /></g>
        <g opacity={on(f, n1500, 6) * (1 - merge)}><Tag x={880} y={860} t="+$1,500" col={MUSTARD} tc={INK} size={52} s={pop(f, n1500)} /></g>
        <g opacity={on(f, total - 4, 6)}><Tag x={800} y={980} t="$2,300 TOTAL" col={RUST} size={56} s={pop(f, total - 4)} /></g>
        <g opacity={on(f, give, 6) * (1 - merge)}><Tag x={470} y={990} t="NO CLAIM ON APPLE" col={WALNUT} size={42} s={pop(f, give)} /></g>
        <Glint f={f} at={share} x={420} y={800} col={MUSTARD} />
        <Glint f={f} at={later} x={880} y={900} col={WHITE} />
        <Glint f={f} at={took} x={300} y={700} col={MUSTARD} />
      </g>}
      {/* # B) Apple grows from a garage into a glass tower */}
      {B > 0.001 && <g opacity={B}>
        <Tower x={CX} y={FLOOR} grow={on(f, grew - 6, 50)} s={0.95} f={f} />
        <g opacity={on(f, fail, 6) * (1 - on(f, grew, 8))}><Tag x={CX} y={760} t="DIDN'T FAIL" col={GREEN} size={56} s={pop(f, fail)} /></g>
        <g opacity={on(f, valuable, 6)}><Tag x={CX} y={1170} t="ONE OF THE MOST VALUABLE" col={AMBER} tc={INK} size={42} s={pop(f, valuable)} /></g>
        <Glint f={f} at={apple} x={CX} y={FLOOR - 200} col={AMBER} />
        <Glint f={f} at={earth} x={CX + 140} y={FLOOR - 900} col={WHITE} />
      </g>}
      {/* # C) 10% wouldn't have stayed 10% */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Pie x={CX} y={760} r={260 * pop(f, s17 - 2)} parts={parts} hi={2} />
        <g opacity={on(f, worth, 6)}><Tag x={CX} y={1120} t={f >= s18 ? "WAYNE: LESS THAN 10%" : "WAYNE: 10%"} col={MUSTARD} tc={INK} size={60} s={pop(f, worth)} /></g>
        {adds.map((a, k) => <g key={k} opacity={a * (1 - on(f, slice, 8))}><Tag x={[200, 800, 200, 800][k]} y={[480, 480, 1040, 1040][k]} t="NEW INVESTOR" col={OLIVE} size={36} s={pop(f, [s18, investors, money, shares][k])} /></g>)}
        <g opacity={on(f, smaller, 6)}><Tag x={CX} y={450} t="EVERY SLICE SHRINKS" col={RUST} size={50} s={pop(f, smaller)} /></g>
        <Glint f={f} at={simple} x={760} y={560} col={MUSTARD} />
        <Glint f={f} at={stayed} x={CX + 120} y={560} col={MUSTARD} />
      </g>}
      {/* # D) estimates today: $75B → $300B+ */}
      {D > 0.001 && <g opacity={D}>
        <g transform={`translate(${CX} 0)`}>
          <rect x={-90} y={440} width={180} height={720} rx={90} fill={CREAM} stroke={WALNUT} strokeWidth={8} />
          <rect x={-66} y={lerp(1136, 464, fill)} width={132} height={lerp(0, 672, fill)} rx={66} fill={MUSTARD} />
          {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={-90} y1={1136 - 672 * k} x2={-60} y2={1136 - 672 * k} stroke={WALNUT} strokeWidth={6} />)}
        </g>
        <g opacity={on(f, n75, 6)}><Tag x={260} y={970} t="$75 BILLION" col={MUSTARD} tc={INK} size={50} s={pop(f, n75)} /></g>
        <g opacity={on(f, n300, 6)}><Tag x={760} y={500} t="$300 BILLION+" col={RUST} size={50} s={pop(f, n300)} /></g>
        <g opacity={on(f, today, 6)}><Tag x={790} y={1080} t="ESTIMATES TODAY" col={WALNUT} size={40} s={pop(f, today)} /></g>
        <Glint f={f} at={billion} x={CX} y={460} col={WHITE} />
      </g>}
      <Vig id="rw-sell" k={0.22} />
      <Headline f={f} ink={B > 0.5 ? CREAM : INK} lines={[[s14, 'APRIL 12, 1976', INK, 116], [n2300, '$2,300. THAT\'S IT.', RUST, 108], [course, 'APPLE GREW', CREAM, 120], [s17, 'WORTH IT NOW?', INK, 116], [s18, 'THE SLICE SHRINKS', INK, 108], [estimates, 'STILL HUGE', INK, 120]]} />
    </g>
  )
}

export const RW_SELL = makePiece('rw-sell', 'He signs it away: in the warm workshop Wayne signs the cream agreement (a red SIGNED AWAY stamp), a $800 coin stack and a +$1,500 coin stack slide together into one $2,300 TOTAL; in a brown dusk spotlight a small wooden garage grows into a gleaming glass APPLE tower (DIDN\'T FAIL, ONE OF THE MOST VALUABLE); back on cream the 45/45/10 pie takes on new olive NEW INVESTOR slices one by one and every founder slice shrinks, Wayne\'s mustard slice ringed with a live WAYNE % tag (EVERY SLICE SHRINKS); last a tall cream range bar fills with mustard from $75 BILLION to $300 BILLION+ (ESTIMATES TODAY).', {
  canvas: 'tall', mood: 'light', Component: Sell,
  beats: ["s14", "s14:signed", "s14:share", "s14:away", "s14:800", "s14:later", "s14:took", "s14:1500", "s14:give", "s14:claim", "s15:2300", "s15:total", "s16:course", "s16:apple", "s16:fail", "s16:grew", "s16:valuable", "s16:earth", "s17", "s17:worth", "s17:simple", "s17:stayed", "s18", "s18:investors", "s18:money", "s18:shares", "s18:slice", "s18:smaller", "s19:estimates", "s19:today", "s19:75", "s19:more", "s19:300", "s19:billion"],
  sfx: [['s14:away', 'thud', 0.2], ['s14:800', 'coin', 0.2], ['s14:1500', 'coin', 0.2], ['s15:2300', 'pop', 0.25], ['s16:grew', 'riser', 0.15], ['s19:300', 'pop', 0.25]] })
