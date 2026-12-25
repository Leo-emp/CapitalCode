// ---------------------------------------------------------------- s22–s24: the trade — and the loop back to the opening.
// A) the sunny day: you in the middle with a free search box in your hand; the APPLE pavilion on the right fills with
//    coins; your question bubbles float left into the GOOGLE tower. B) the search box in your hand gets a soft cross ("never
//    about the box"); one question bubble races straight into the tower and a gold 1ST ribbon pins on it. C) the giant phone
//    from the opening returns: the same question types into the bar, a honey $20 BILLION tag swings from it, GO is pressed.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { DayWorld, Vig, Headline, Pill, BigPhone, GTower, APavilion, Coin, Cross, Glint, win, flyTo, CX, FLOOR, WHITE, COBALT, HONEY, HONEY2, INKD, MINT, CORAL, TXT } from './kit'

const Q = 'how far is the moon'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), trade = c('s22:trade'), get = c('s22:get'), free = c('s22:free'), box = c('s22:box'), apple = c('s22:apple'), paid = c('s22:paid'), google = c('s22:google'), gets = c('s22:gets'), questions = c('s22:questions')
  const s23 = c('s23'), never = c('s23:never'), box23 = c('s23:box'), first = c('s23:first'), place = c('s23:place'), goes = c('s23:goes')
  const s24 = c('s24'), next = c('s24:next'), type = c('s24:type'), bar = c('s24:bar'), remember = c('s24:remember'), paid24 = c('s24:paid'), n20 = c('s24:20'), there = c('s24:there'), hit = c('s24:hit'), go = c('s24:go')

  const A = win(f, s22 - 2, s24 - 2), Cc = on(f, s24 - 2, 8)
  const you: Beat[] = [[s22 - 2, 'idle', 'smiling'], [get, 'holdUp', 'smiling'], [questions, 'think', 'thinking'], [never, 'shrug', 'thinking'], [first, 'point', 'shocked']]
  const hp = hand(f, you, CX, FLOOR, 0.72)
  const bubble = (k: number) => { const t0 = questions + k * 9, [x, y, t] = flyTo(f, t0, [CX, FLOOR - 470], [200, FLOOR - 520], 26, 120); return f >= t0 && t < 1 ? { x, y } : null }
  const coinIn = (k: number) => { const t0 = paid - 6 + k * 6, y = lerp(380, FLOOR - 200, span(f, t0, t0 + 16)); return f >= t0 && f < t0 + 16 ? y : null }
  const typed = Q.slice(0, Math.max(0, Math.min(Q.length, Math.floor((f - type) / 2.6))))
  const me: Beat[] = [[s24 - 2, 'phone', 'neutral'], [remember, 'think', 'thinking'], [n20, 'shock', 'shocked'], [hit, 'point', 'smiling']]
  const [bx, by, bt] = flyTo(f, first - 4, [CX, FLOOR - 470], [190, FLOOR - 650], 14, 60)
  return (
    <g>
      <DayWorld f={f} id="ga-end" />
      {A > 0.001 && <g opacity={A}>
        <GTower x={190} y={FLOOR} s={0.66 * pop(f, trade - 2)} o={on(f, trade - 4, 6)} lit={on(f, gets, 30)} />
        <APavilion x={800} y={FLOOR} s={0.62 * pop(f, trade + 4)} o={on(f, trade + 2, 6)} open={on(f, paid, 16)} />
        {Array.from({ length: 6 }, (_, k) => { const y = coinIn(k); return y !== null ? <Coin key={k} x={800} y={y} s={0.6} /> : null })}
        <Person f={f} who="investorF" beats={you} x={CX} y={FLOOR} s={0.72 * pop(f, s22 - 2)} />
        {/* # the free search box in your hand */}
        <g transform={`translate(${hp.x} ${hp.y - 60}) scale(${0.85 * pop(f, free)})`} opacity={on(f, free, 6)}>
          <rect x={-100} y={-30} width={200} height={60} rx={30} fill={WHITE} stroke="#D6D9E6" strokeWidth={5} />
          <circle cx={-66} cy={-2} r={11} fill="none" stroke={INKD} strokeWidth={5} />
          <g opacity={on(f, box23, 6)}><Cross x={0} y={0} s={0.45} /></g>
        </g>
        <g opacity={on(f, box, 6) * (1 - on(f, apple, 6))}><Pill x={CX} y={520} t="YOU: A FREE BOX" col={COBALT} size={46} s={pop(f, box)} /></g>
        <g opacity={on(f, paid, 6) * (1 - on(f, google, 6))}><Pill x={760} y={520} t="APPLE: PAID" col={INKD} size={46} s={pop(f, paid)} /></g>
        <g opacity={on(f, questions, 6) * (1 - on(f, s23, 6))}><Pill x={300} y={520} t="GOOGLE: YOUR QUESTIONS" col={COBALT} size={42} s={pop(f, questions)} /></g>
        {Array.from({ length: 5 }, (_, k) => { const p = bubble(k); return p && f < first - 4 ? <g key={k} transform={`translate(${p.x} ${p.y})`}><circle r={40} fill={WHITE} stroke={COBALT} strokeWidth={5} /><text y={22} textAnchor="middle" fill={COBALT} style={TXT(60)}>?</text></g> : null })}
        {/* # the first place your question goes */}
        {f >= first - 4 && bt < 1 && <g transform={`translate(${bx} ${by})`}><circle r={46} fill={WHITE} stroke={HONEY} strokeWidth={6} /><text y={24} textAnchor="middle" fill={HONEY2} style={TXT(66)}>?</text></g>}
        <g opacity={on(f, place, 6)} transform={`translate(190 ${FLOOR - 650}) scale(${pop(f, place)})`}>
          <circle r={64} fill={HONEY} stroke={HONEY2} strokeWidth={6} />
          <path d="M-30 50 L-46 120 L-10 100 L0 130 L10 100 L46 120 L30 50 Z" fill={CORAL} />
          <text y={22} textAnchor="middle" fill={INKD} style={TXT(60)}>1ST</text>
        </g>
        <Glint f={f} at={google} x={190} y={FLOOR - 480} col={COBALT} />
        <Glint f={f} at={apple} x={800} y={FLOOR - 260} col={HONEY} />
        <Glint f={f} at={goes} x={200} y={FLOOR - 700} col={HONEY} />
      </g>}
      {/* # C) the loop: the same search, now with its price */}
      {Cc > 0.001 && <g opacity={Cc}>
        <BigPhone x={620} y={780} s={0.82 * pop(f, s24 - 2)} f={f} typed={typed} caret={f < hit} go={span(f, hit, go + 8)} label="GOOGLE" tag={on(f, n20 - 2, 8)} tagText="$20 BILLION" />
        <Person f={f} who="investorF" beats={me} x={210} y={FLOOR} s={0.78} />
        <Glint f={f} at={next} x={300} y={500} col={HONEY} />
        <Glint f={f} at={bar} x={460} y={440} col={COBALT} />
        <Glint f={f} at={paid24} x={780} y={560} col={HONEY} />
        <Glint f={f} at={there} x={620} y={420} col={MINT} />
      </g>}
      <Vig id="ga-end" k={0.18} />
      <Headline f={f} lines={[[trade, 'THE TRADE', INKD, 120], [never, 'NOT ABOUT THE BOX', INKD, 104], [first, 'BEING FIRST', HONEY2, 120], [remember, '$20 BILLION…', INKD, 112], [there, '…TO BE THERE', INKD, 112]]} />
    </g>
  )
}

export const GA_END = makePiece('ga-end', 'The trade and the loop, on the sunny cream day: you stand in the middle holding a small free search box (YOU: A FREE BOX), coins drop into the white APPLE pavilion on the right (APPLE: PAID) while your question bubbles float into the cobalt GOOGLE tower on the left (GOOGLE: YOUR QUESTIONS); the box in your hand gets a soft coral cross, one golden question bubble races into the tower and a gold 1ST rosette pins on it; then the giant phone from the opening returns, the same question types into the bar, a honey $20 BILLION tag swings from it and GO is pressed.', {
  canvas: 'tall', mood: 'light', Component: End,
  beats: ["s22", "s22:trade", "s22:get", "s22:free", "s22:box", "s22:apple", "s22:paid", "s22:google", "s22:gets", "s22:questions", "s23", "s23:never", "s23:box", "s23:first", "s23:place", "s23:goes", "s24", "s24:next", "s24:type", "s24:bar", "s24:remember", "s24:paid", "s24:20", "s24:there", "s24:hit", "s24:go"],
  sfx: [['s22:paid', 'coin', 0.2], ['s23:first', 'pop', 0.25], ['s24:20', 'thud', 0.2], ['s24:go', 'click', 0.25]] })
