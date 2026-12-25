// ---------------------------------------------------------------- s20–s21: the real rescue — and the loop.
// A) the keynote stage: the cheque slides off the giant screen (NOT THE CHEQUE) and the screen fills with a big pledge:
//    "WE'RE STAYING ON THE MAC" signed MICROSOFT, the audience rows lighting up. B) the candy world: the little candy APPLE
//    building beside a 90 DAYS counter grows into a soaring tower — WORTH TRILLIONS; at its base the small $150M cheque is
//    pinned like a foundation stone: A LITTLE HELP FROM ITS BIGGEST RIVAL.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Stage, Candy, Crowd, Vig, Headline, Chip, Cheque, Cross, Glint, win, CX, FLOOR, WHITE, BONDI, BONDI2, TANG, GRAPE, INK, RED, GREEN, GOLD, MSBLUE, SCREEN, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), rescue = c('s20:rescue'), check = c('s20:check'), biggest = c('s20:biggest'), software = c('s20:software'), saying = c('s20:saying'), loud = c('s20:loud'), staying = c('s20:staying'), mac = c('s20:mac')
  const today = c('s21:today'), company = c('s21:company'), n90 = c('s21:90'), money = c('s21:money'), worth = c('s21:worth'), trillions = c('s21:trillions'), help = c('s21:help'), n150 = c('s21:150'), check21 = c('s21:check'), rival = c('s21:rival')

  const A = win(f, s20 - 2, today - 4), B = on(f, today - 4, 8)
  const grow = on(f, worth - 6, 40)
  const h = lerp(180, 560, grow)
  return (
    <g>
      {A > 0.001 ? <Stage f={f} id="ms-end" /> : <Candy f={f} id="ms-end2" />}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(${CX} 640)`}>
          <rect x={-380} y={-230} width={760} height={460} rx={10} fill="#0A1230" stroke={SCREEN} strokeWidth={6} />
          <g transform={`translate(${lerp(0, -900, on(f, check, 16))} 0)`}><Cheque x={0} y={0} s={0.9} r={-3} /></g>
          <g opacity={on(f, check - 2, 6) * (1 - on(f, software, 6))}><Chip x={0} y={170} t="NOT THE CHEQUE" col={RED} size={44} /></g>
          <g opacity={on(f, saying - 4, 8)}>
            <text y={-60} textAnchor="middle" fill={WHITE} style={TXT(86, 4)}>"WE'RE STAYING</text>
            <text y={40} textAnchor="middle" fill={WHITE} style={TXT(86, 4)} opacity={on(f, staying, 6)}>ON THE MAC"</text>
            <text y={140} textAnchor="middle" fill={SCREEN} style={TXT(44, 6)} opacity={on(f, mac, 6)}>— MICROSOFT</text>
          </g>
        </g>
        <Crowd f={f} o={on(f, rescue, 8)} bob={on(f, loud, 10) * 0.6} />
        {f >= mac && [0, 1, 2, 3].map((k) => <circle key={k} cx={160 + k * 240} cy={FLOOR - 140 - ((f - mac + k * 7) % 30) * 6} r={10} fill={GOLD} opacity={1 - ((f - mac + k * 7) % 30) / 30} />)}
        <Glint f={f} at={biggest} x={CX + 300} y={460} col={SCREEN} />
        <Glint f={f} at={software} x={CX - 300} y={820} col={WHITE} />
      </g>}
      {B > 0.001 && <g opacity={B}>
        {/* # the Apple building grows into a tower */}
        <g transform={`translate(${CX} ${FLOOR})`}>
          <ellipse cx={0} cy={6} rx={220} ry={20} fill="rgba(10,40,50,0.25)" />
          <path d={`M-150 0 L-150 ${-h + 60} Q0 ${-h - 40} 150 ${-h + 60} L150 0 Z`} fill={BONDI} opacity={0.9} />
          <path d={`M-110 -20 L-110 ${-h + 80} Q0 ${-h} 110 ${-h + 80} L110 -20 Z`} fill={WHITE} opacity={0.25} />
          {Array.from({ length: Math.floor(h / 90) }, (_, r) => <rect key={r} x={-90} y={-80 - r * 90} width={180} height={40} rx={8} fill={WHITE} opacity={0.35} />)}
          <rect x={-120} y={-h - 110} width={240} height={64} rx={12} fill={INK} /><text y={-h - 64} textAnchor="middle" fill={WHITE} style={TXT(48, 6)}>APPLE</text>
        </g>
        <g opacity={on(f, n90, 6) * (1 - on(f, worth, 8))}><Chip x={CX} y={700} t="90 DAYS FROM EMPTY" col={RED} size={48} s={pop(f, n90)} /></g>
        <g opacity={on(f, trillions, 6)}><Chip x={CX} y={460 + (1 - grow) * 200} t="WORTH TRILLIONS" col={GREEN} size={60} s={pop(f, trillions)} /></g>
        <g opacity={on(f, help - 2, 6)}><Cheque x={790} y={1100} s={0.42 * pop(f, help - 2)} r={-8} /></g>
        <g opacity={on(f, rival, 6)}><Chip x={760} y={950} t="FROM ITS BIGGEST RIVAL" col={MSBLUE} size={36} s={pop(f, rival)} /></g>
        <Glint f={f} at={company} x={CX} y={FLOOR - 220} col={WHITE} />
        <Glint f={f} at={money} x={CX - 160} y={760} col={GOLD} />
        <Glint f={f} at={n150} x={790} y={1080} col={GOLD} />
        <Glint f={f} at={check21} x={840} y={1120} col={WHITE} />
      </g>}
      <Vig id="ms-end" k={0.25} />
      <Headline f={f} ink={A > 0.5 ? WHITE : INK} lines={[[s20, 'THE REAL RESCUE', A > 0.5 ? WHITE : INK, 116], [today, 'TODAY', INK, 130]]} />
    </g>
  )
}

export const MS_END = makePiece('ms-end', 'The ending: on the violet keynote stage the $150M cheque slides off the giant screen (NOT THE CHEQUE) and the screen fills with "WE\'RE STAYING ON THE MAC" — MICROSOFT as the audience rows bob and gold sparks rise; then in the candy world a small bondi-blue APPLE building (90 DAYS FROM EMPTY) grows into a soaring translucent tower (WORTH TRILLIONS) with the small $150M cheque pinned at its base (FROM ITS BIGGEST RIVAL).', {
  canvas: 'tall', mood: 'dark', Component: End,
  beats: ["s20", "s20:rescue", "s20:check", "s20:biggest", "s20:software", "s20:saying", "s20:loud", "s20:staying", "s20:mac", "s21:today", "s21:company", "s21:90", "s21:money", "s21:worth", "s21:trillions", "s21:help", "s21:150", "s21:check", "s21:rival"],
  sfx: [['s20:check', 'whoosh', 0.2], ['s20:mac', 'chime', 0.25], ['s21:trillions', 'riser', 0.15], ['s21:rival', 'pop', 0.2]] })
