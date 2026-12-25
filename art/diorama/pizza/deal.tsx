// ---------------------------------------------------------------- s5–s8: step one — the deal.
// A) the green-black 2010 screen world: a beige CRT shows an early forum page; a post card from LASZLO types itself under
//    a MAY 18, 2010 date; a FLORIDA pin tag. B) the post's text types out: "bring me 2 pizzas → I send 10,000 BTC".
// C) the screen splits into a little map strip: a CALIFORNIA fan on the left, a FLORIDA house on the right; a calendar flips
//    18 → 22 (4 DAYS LATER); the fan pays a pizza shop in green dollar bills; a delivery scooter rides the boxes across to the
//    house; then a stream of orange coins flies back from Florida to the fan (GOT 10,000 BTC).
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Screen, Vig, Headline, Tag, CRT, PizzaBox, BCoin, Bill, Glint, win, flyTo, CX, FLOOR, WHITE, PHOS, PHOS2, BTC, BTC2, INK, CREAM0, TOMATO, BASIL, BEIGE, CASH, TXT, MONO } from './kit'

const typed = (t: string, f: number, a: number, rate = 1.4) => t.slice(0, Math.max(0, Math.min(t.length, Math.floor((f - a) / rate))))

const Deal: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), deal = c('s5:deal')
  const may = c('s6:may'), programmer = c('s6:programmer'), florida = c('s6:florida'), laszlo = c('s6:laszlo'), posted = c('s6:posted'), early = c('s6:early'), forum = c('s6:forum')
  const offer = c('s7:offer'), simple = c('s7:simple'), bring = c('s7:bring'), pizzas = c('s7:pizzas'), send = c('s7:send'), n10k = c('s7:10000'), bitcoin = c('s7:bitcoin')
  const four = c('s8:four'), later = c('s8:later'), fan = c('s8:fan'), california = c('s8:california'), took = c('s8:took'), paid = c('s8:paid'), papa = c('s8:papa'), normal = c('s8:normal'), dollars = c('s8:dollars'), delivered = c('s8:delivered'), got = c('s8:got'), n10k8 = c('s8:10000')

  const A = win(f, s5 - 2, four - 4), B = on(f, four - 4, 8)
  const day = Math.min(22, 18 + Math.max(0, Math.floor((f - four) / 3)))
  const scoot = span(f, delivered - 20, delivered + 14)
  const fanB: Beat[] = [[four - 4, 'idle', 'smiling'], [took, 'thumbsUp', 'smiling'], [paid, 'offer', 'smiling'], [got, 'celebrate', 'smiling']]
  return (
    <g>
      <Screen f={f} id="pz-deal" />
      {/* # A) the forum post */}
      {A > 0.001 && <g opacity={A}>
        <CRT x={CX} y={FLOOR} s={1.05 * pop(f, s5 - 2)}>
          <rect x={-240} y={-200} width={480} height={36} fill={PHOS2} opacity={0.4} />
          <text x={-224} y={-174} fill={PHOS} style={MONO(24)}>{f >= early ? 'early bitcoin forum' : 'forum'}</text>
          <g opacity={on(f, may - 2, 6)}><text x={224} y={-174} textAnchor="end" fill={PHOS} style={MONO(22)}>MAY 18, 2010</text></g>
          <g opacity={on(f, laszlo - 6, 6)}>
            <rect x={-230} y={-150} width={460} height={250} rx={8} fill="none" stroke={PHOS2} strokeWidth={3} />
            <text x={-210} y={-116} fill={PHOS} style={MONO(34)}>{typed('laszlo:', f, laszlo - 6, 2)}</text>
            <text x={-210} y={-70} fill={PHOS} style={MONO(34)}>{typed('bring me 2 pizzas', f, bring - 4, 1.2)}</text>
            <text x={-210} y={-30} fill={PHOS} style={MONO(34)}>{typed('-> I send you', f, send - 6, 1.2)}</text>
            <text x={-210} y={16} fill={BTC} style={MONO(48)}>{typed('10,000 BTC', f, n10k - 4, 1.2)}</text>
            {f >= posted && f < offer && Math.floor(f / 10) % 2 === 0 && <rect x={-210} y={-60} width={14} height={26} fill={PHOS} />}
          </g>
        </CRT>
        <g opacity={on(f, programmer, 6)}><Tag x={260} y={500} t="A PROGRAMMER" col={PHOS2} tc={INK} size={40} s={pop(f, programmer)} /></g>
        <g opacity={on(f, florida, 6)}><Tag x={760} y={500} t="FLORIDA" col={TOMATO} size={44} s={pop(f, florida)} /></g>
        <Glint f={f} at={deal} x={CX} y={500} col={PHOS} />
        <Glint f={f} at={forum} x={CX + 260} y={700} col={PHOS} />
        <Glint f={f} at={simple} x={CX - 250} y={700} col={WHITE} />
        <Glint f={f} at={pizzas} x={CX + 150} y={830} col={BTC} />
        <Glint f={f} at={bitcoin} x={CX + 50} y={930} col={BTC} />
        <Glint f={f} at={c('s6:hanyecz')} x={CX - 100} y={760} col={PHOS} />
      </g>}
      {/* # B) four days later: California pays, Florida eats, coins fly back */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(${CX} 500) scale(${pop(f, four - 4)})`}>
          <rect x={-110} y={-90} width={220} height={180} rx={16} fill={BEIGE} />
          <rect x={-110} y={-90} width={220} height={50} rx={16} fill={TOMATO} /><text y={-54} textAnchor="middle" fill={WHITE} style={TXT(38, 3)}>MAY 2010</text>
          <text y={70} textAnchor="middle" fill={INK} style={TXT(110)}>{day}</text>
        </g>
        <g opacity={on(f, later, 6) * (1 - on(f, fan, 6))}><Tag x={CX} y={650} t="4 DAYS LATER" col={PHOS2} tc={INK} size={44} /></g>
        {/* # California fan + pizza shop on the left */}
        <Person f={f} who="buyer" beats={fanB} x={170} y={FLOOR} s={0.66} o={on(f, fan - 4, 6)} />
        <g opacity={on(f, california, 6)}><Tag x={170} y={760} t="CALIFORNIA" col={BTC} tc={INK} size={40} /></g>
        <g opacity={on(f, papa - 6, 6)} transform={`translate(400 ${FLOOR})`}>
          <rect x={-90} y={-200} width={180} height={200} rx={8} fill={CREAM0} />
          <rect x={-104} y={-250} width={208} height={60} rx={8} fill={TOMATO} /><text y={-208} textAnchor="middle" fill={WHITE} style={TXT(38, 4)}>PIZZA</text>
          <rect x={-30} y={-90} width={60} height={90} fill={BASIL} />
        </g>
        {[0, 1, 2].map((k) => { const [x, y, t] = flyTo(f, normal - 4 + k * 5, [220, 960], [400, FLOOR - 120], 16, 80); return f >= normal - 4 + k * 5 && t < 1 ? <Bill key={k} x={x} y={y} s={0.5} r={k * 20} /> : null })}
        <g opacity={on(f, dollars, 6)}><Tag x={400} y={880} t="PAID IN $" col={CASH} tc={INK} size={40} s={pop(f, dollars)} /></g>
        {/* # Florida house on the right */}
        <g transform={`translate(840 ${FLOOR})`} opacity={on(f, california, 6)}>
          <rect x={-90} y={-170} width={180} height={170} fill={BEIGE} /><path d="M-110 -166 L0 -260 L110 -166 Z" fill={TOMATO} />
          <rect x={-24} y={-90} width={48} height={90} fill={INK} />
          <g transform="translate(0 -300)"><Tag x={0} y={0} t="FLORIDA" col={TOMATO} size={36} /></g>
        </g>
        {/* # delivery scooter */}
        {f >= delivered - 20 && <g transform={`translate(${lerp(430, 760, scoot)} ${FLOOR - 40})`} opacity={1 - on(f, got + 10, 6)}>
          <circle cx={-50} cy={20} r={22} fill={INK} /><circle cx={50} cy={20} r={22} fill={INK} />
          <path d="M-70 10 L60 10 L70 -30 L-20 -30 Z" fill={TOMATO} />
          <g transform="translate(-10 -40)"><PizzaBox x={0} y={0} s={0.3} /></g>
        </g>}
        {/* # coins fly back */}
        {Array.from({ length: 6 }, (_, k) => { const [x, y, t] = flyTo(f, got - 2 + k * 4, [840, FLOOR - 220], [200, 900], 22, 220); return f >= got - 2 + k * 4 && t < 1 ? <BCoin key={k} x={x} y={y} s={0.55} /> : null })}
        <g opacity={on(f, n10k8, 6)}><Tag x={CX} y={760} t="GOT 10,000 BTC" col={BTC} tc={INK} size={52} s={pop(f, n10k8)} /></g>
        <Glint f={f} at={took} x={170} y={800} col={PHOS} />
      </g>}
      <Vig id="pz-deal" k={0.3} />
      <Headline f={f} ink={PHOS} lines={[[s5, 'STEP 1: THE DEAL', PHOS, 104], [offer, 'THE OFFER', WHITE, 120], [four, 'SOMEONE TOOK IT', WHITE, 112]]} />
    </g>
  )
}

export const PZ_DEAL = makePiece('pz-deal', 'Step one in a 2010 green-black screen world with faint scanlines: a big beige CRT shows an early bitcoin forum dated MAY 18, 2010 where a post from laszlo: types itself, bring me 2 pizzas -> I send you 10,000 BTC (A PROGRAMMER, FLORIDA); then a MAY 2010 calendar flips from 18 to 22 (4 DAYS LATER), a CALIFORNIA fan pays a red PIZZA shop in flying green dollar bills (PAID IN $), a red delivery scooter carries a pizza box across to a little FLORIDA house, and a stream of orange B coins flies back to the fan (GOT 10,000 BTC).', {
  canvas: 'tall', mood: 'dark', Component: Deal,
  beats: ["s5", "s5:deal", "s6:may", "s6:programmer", "s6:florida", "s6:laszlo", "s6:posted", "s6:early", "s6:forum", "s7:offer", "s7:simple", "s7:bring", "s7:pizzas", "s7:send", "s7:10000", "s7:bitcoin", "s8:four", "s8:later", "s8:fan", "s8:california", "s8:took", "s8:paid", "s8:papa", "s8:normal", "s8:dollars", "s8:delivered", "s8:got", "s8:10000", "s6:hanyecz"],
  sfx: [['s6:posted', 'click', 0.2], ['s7:10000', 'ding', 0.2], ['s8:dollars', 'cash', 0.2], ['s8:delivered', 'whoosh', 0.2], ['s8:got', 'coin', 0.25]] })
