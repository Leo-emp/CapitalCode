// ---------------------------------------------------------------- s1–s5: the hook — the search box has a price.
// A) a sunny cream day: you stand beside a giant phone; a question types itself into the search bar and GO is pressed;
//    the bar's small label reads GOOGLE and glows ("you never chose it"). B) on "wasn't free" a honey price tag swings
//    from the bar; the phone slides away and two buildings rise — the cobalt GOOGLE tower and the white APPLE pavilion —
//    with a cable line between them; gold bars ride the line to Apple and pile up: $20 BILLION, a 2022 calendar page.
// C) you hold a tiny search box up against the huge gold pile, scratching your head. D) the APPLE pavilion gets a
//    question mark, then a nod tick; coins roll along a path into three numbered stepping stones.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { DayWorld, Vig, Headline, Pill, BigPhone, GTower, APavilion, GoldBar, BarPile, Coin, Glint, win, flyTo, CX, FLOOR, WHITE, COBALT, HONEY, HONEY2, INKD, MINT, CORAL, TXT } from './kit'

const Q = 'how far is the moon'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const iphone = c('s1:iphone'), type = c('s1:type'), search = c('s1:search'), hit = c('s1:hit'), go = c('s1:go')
  const never = c('s2:never'), chose = c('s2:chose'), google2 = c('s2:google'), there = c('s2:there'), waiting = c('s2:waiting')
  const spot = c('s3:spot'), free = c('s3:free'), paid = c('s3:paid'), apple = c('s3:apple'), d20 = c('s3:20'), single = c('s3:single'), keep = c('s3:keep')
  const thinking = c('s4:thinking'), pays = c('s4:pays'), much = c('s4:much'), box = c('s4:box')
  const why = c('s5:why'), yes = c('s5:yes'), follow = c('s5:follow'), money = c('s5:money'), three = c('s5:three'), steps = c('s5:steps')

  const A = win(f, 0, paid - 4), B = win(f, paid - 4, thinking - 2), Cc = win(f, thinking - 2, why - 2), D = on(f, why - 2, 8)
  const typed = Q.slice(0, Math.max(0, Math.min(Q.length, Math.floor((f - type) / 2.6))))
  const you: Beat[] = [[0, 'phone', 'smiling'], [hit, 'point', 'smiling'], [never, 'shrug', 'thinking'], [waiting, 'idle', 'neutral'], [free, 'shock', 'shocked']]
  // # gold bars that ride the cable from the tower to the pavilion, one every few frames after "paid"
  const ride = (k: number) => { const t0 = paid + k * 7; const [x, y, t] = flyTo(f, t0, [300, 640], [740, 860], 26, 120); return { x, y, t, o: f >= t0 ? 1 - on(f, t0 + 26, 4) : 0 } }
  const piled = Math.min(9, Math.max(0, Math.floor((f - paid - 26) / 7) + 1))
  const me: Beat[] = [[thinking - 2, 'holdUp', 'thinking'], [much, 'scratchHead', 'thinking'], [box, 'holdUp', 'shocked']]
  const hp = hand(f, me, 240, FLOOR, 0.8)
  return (
    <g>
      <DayWorld f={f} id="ga-hook" />
      {/* # A) the question typed into the bar */}
      {A > 0.001 && <g opacity={A}>
        <BigPhone x={620} y={780} s={0.82 * pop(f, iphone - 4)} o={on(f, iphone - 4, 6)} f={f} typed={typed} caret={f < go} go={span01(f, hit, go + 8)} results={on(f, go + 4, 18) * (1 - on(f, free, 10))}
          label={f >= google2 ? 'GOOGLE' : 'SEARCH'} tag={on(f, free, 8)} tagText="NOT FREE" />
        <Person f={f} who="investorF" beats={you} x={210} y={FLOOR} s={0.78} />
        <g opacity={on(f, chose, 6) * (1 - on(f, there, 6))}><Pill x={210} y={560} t="NEVER CHOSE IT" col={CORAL} size={40} s={pop(f, chose)} /></g>
        <Glint f={f} at={search} x={460} y={440} col={HONEY} />
        <Glint f={f} at={there} x={800} y={420} col={COBALT} />
        <Glint f={f} at={spot} x={620} y={500} col={HONEY} />
      </g>}
      {/* # B) the money rides from Google to Apple */}
      {B > 0.001 && <g opacity={B}>
        <GTower x={250} y={FLOOR} s={0.78 * pop(f, paid - 4)} lit={on(f, paid, 40)} />
        <APavilion x={760} y={FLOOR} s={0.86 * pop(f, apple - 2)} o={on(f, apple - 4, 6)} open={on(f, d20, 20)} />
        <path d="M300 640 Q520 560 740 860" fill="none" stroke={INKD} strokeWidth={5} strokeDasharray="14 10" opacity={on(f, paid, 8)} />
        {Array.from({ length: 9 }, (_, k) => { const r = ride(k); return r.o > 0 && r.t < 1 ? <GoldBar key={k} x={r.x} y={r.y} s={0.7} o={r.o} r={-12} /> : null })}
        <BarPile x={760} y={FLOOR - 4} n={piled} s={0.62} o={on(f, paid + 26, 6)} />
        <g opacity={on(f, d20, 6)}><Pill x={760} y={720} t="$20 BILLION" col={HONEY} tc={INKD} size={62} s={pop(f, d20)} /></g>
        {/* # a calendar page: one year */}
        <g opacity={on(f, single, 6)} transform={`translate(560 ${470}) scale(${pop(f, single)}) rotate(-6)`}>
          <rect x={-90} y={-80} width={180} height={170} rx={16} fill={WHITE} stroke="#D8CDB6" strokeWidth={4} />
          <rect x={-90} y={-80} width={180} height={50} rx={16} fill={CORAL} />
          <text y={64} textAnchor="middle" fill={INKD} style={TXT(80)}>2022</text>
          <text y={-42} textAnchor="middle" fill={WHITE} style={TXT(34, 3)}>ONE YEAR</text>
        </g>
        <Glint f={f} at={keep} x={760} y={FLOOR - 160} col={WHITE} />
      </g>}
      {/* # C) a tiny search box against a huge gold pile */}
      {Cc > 0.001 && <g opacity={Cc}>
        <BarPile x={700} y={FLOOR - 4} n={15} s={0.95 * pop(f, thinking - 2)} />
        <Person f={f} who="investorF" beats={me} x={240} y={FLOOR} s={0.8} />
        <g transform={`translate(${hp.x} ${hp.y - 70}) scale(${0.9 * pop(f, pays)})`} opacity={on(f, pays, 6)}>
          <rect x={-100} y={-30} width={200} height={60} rx={30} fill={WHITE} stroke="#D6D9E6" strokeWidth={5} />
          <circle cx={-66} cy={-2} r={11} fill="none" stroke={INKD} strokeWidth={5} />
        </g>
        <g opacity={on(f, much, 6)}><Pill x={700} y={720} t="$20,000,000,000" col={HONEY} tc={INKD} size={50} s={pop(f, much)} /></g>
        <g opacity={on(f, box, 6)}><text x={hp.x + 10} y={hp.y - 160} textAnchor="middle" fill={CORAL} style={TXT(110)}>?</text></g>
      </g>}
      {/* # D) why does Apple say yes — then three steps */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={1 - on(f, follow, 10)}>
          <APavilion x={CX} y={FLOOR - 120} s={1.0 * pop(f, why - 2)} />
          <g opacity={on(f, why, 6) * (1 - on(f, yes, 6))}><text x={CX} y={560} textAnchor="middle" fill={CORAL} style={TXT(200)}>?</text></g>
          <g opacity={on(f, yes, 6)} transform={`translate(${CX} 520) scale(${pop(f, yes)})`}><circle r={80} fill={MINT} /><path d="M-36 0 L-8 28 L40 -28" fill="none" stroke={WHITE} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>
        </g>
        <g opacity={on(f, follow, 8)}>
          <path d="M120 1120 Q300 980 500 1060 T880 900" fill="none" stroke={HONEY2} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
          {Array.from({ length: 5 }, (_, i) => { const t = ((f - follow) / 40 + i / 5) % 1, x = lerp(120, 880, t), y = 1120 - 220 * t + 60 * Math.sin(t * Math.PI * 2)
            return <Coin key={i} x={x} y={y} s={0.55} o={on(f, money, 6)} /> })}
          {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${220 + k * 280} ${820 - k * 120}) scale(${pop(f, three + k * 4)})`}>
            <ellipse cx={0} cy={60} rx={120} ry={30} fill="rgba(40,24,10,0.2)" />
            <circle r={110} fill={[COBALT, HONEY, CORAL][k]} />
            <text y={50} textAnchor="middle" fill={WHITE} style={TXT(150)}>{k + 1}</text>
            <Glint f={f} at={steps + k * 3} x={70} y={-80} />
          </g>)}
        </g>
      </g>}
      <Vig id="ga-hook" k={0.18} />
      <Headline f={f} lines={[[never, 'YOU NEVER CHOSE IT', INKD, 100], [free, "IT WASN'T FREE", CORAL, 112], [d20, '$20 BILLION. ONE YEAR.', INKD, 92], [pays, 'FOR A SEARCH BOX?', INKD, 104], [why, 'WHY SAY YES?', INKD, 112], [three, 'FOLLOW THE MONEY', HONEY2, 104]]} />
    </g>
  )
}
// # 0..1 progress between a and b (for the GO press)
const span01 = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)))

export const GA_HOOK = makePiece('ga-hook', 'Hook on a sunny cream day with paper clouds: you stand beside a giant phone while a question types itself into the search bar and GO is pressed, results slide in, the bar label reads GOOGLE; a honey NOT FREE price tag swings from the bar; a cobalt GOOGLE glass tower and a round white APPLE pavilion rise with a dashed cable between them and gold bars ride it to Apple and pile up ($20 BILLION, a 2022 ONE YEAR calendar page); you hold up a tiny search box against a huge gold pile, scratching your head; the APPLE pavilion gets a question mark then a green tick; coins roll along a dotted path past three numbered stepping stones.', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:iphone", "s1:type", "s1:search", "s1:hit", "s1:go", "s2:never", "s2:chose", "s2:google", "s2:there", "s2:waiting", "s3:spot", "s3:free", "s3:paid", "s3:apple", "s3:20", "s3:single", "s3:keep", "s4:thinking", "s4:pays", "s4:much", "s4:box", "s5:why", "s5:yes", "s5:follow", "s5:money", "s5:three", "s5:steps"],
  sfx: [['s1:go', 'click', 0.25], ['s3:free', 'thud', 0.2], ['s3:20', 'pop', 0.25], ['s5:yes', 'pop', 0.2], ['s5:three', 'pop', 0.25]] })
