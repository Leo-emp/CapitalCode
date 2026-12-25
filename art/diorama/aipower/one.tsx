// ---------------------------------------------------------------- s5–s9: step one — the power for one answer.
// A) the town: a big battery gauge for ONE ANSWER; a thin sliver fills: CHATGPT ≈ 0.34 Wh, then a thinner one: GEMINI ≈ 0.24 Wh.
// B) a TV with a timer counting to 9 seconds: ≈ 9 SECONDS OF TV. C) a swarm of chat bubbles multiplies across the sky —
//    a counter: 2.5 BILLION A DAY, then a fast ticker ≈ 29,000 EVERY SECOND. D) the slivers pour into one big meter:
//    ≈ 850,000 kWh A DAY; then a neighbourhood of house icons lights up: ≈ 30,000 US HOMES FOR A YEAR.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Town, Vig, Headline, Tag, Bolt, TV, House, Glint, win, CX, FLOOR, WHITE, VOLT, VOLT2, CYAN, CYAN2, CORAL, INK, INK2, CHAR, CHAR2, GREEN, MINT, TXT } from './kit'

const One: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), power = c('s5:power'), answer = c('s5:answer')
  const boss = c('s6:boss'), average = c('s6:average'), chatgpt = c('s6:chatgpt'), n034 = c('s6:034'), wh = c('s6:watthours'), google = c('s6:google'), gemini = c('s6:gemini'), n024 = c('s6:024')
  const same = c('s7:same'), watching = c('s7:watching'), tv = c('s7:tv'), nine = c('s7:nine'), seconds = c('s7:seconds')
  const tiny = c('s8:tiny'), chatgpt8 = c('s8:chatgpt'), n25 = c('s8:25'), billion = c('s8:billion'), day = c('s8:day')
  const almost = c('s8b:almost'), n29 = c('s8b:29000'), every = c('s8b:every'), second = c('s8b:second')
  const multiply = c('s9:multiply'), n850 = c('s9:850000'), kwh = c('s9:kilowatthours'), year = c('s9:year'), enough = c('s9:enough'), n30 = c('s9:30000'), homes = c('s9:homes')

  const A = win(f, s5 - 2, c('s7') - 4), B = win(f, c('s7') - 4, c('s8') - 4), Cc = win(f, c('s8') - 4, c('s9') - 4), D = on(f, c('s9') - 4, 8)
  const bub = Math.min(60, Math.max(0, Math.floor((f - chatgpt8) * 1.2)))
  const tick = Math.round(29000 * span(f, n29 - 6, n29 + 10))
  const meter = on(f, n850 - 4, 18)
  const lit = Math.min(48, Math.max(0, Math.floor((f - enough + 4) * 1.6)))
  return (
    <g>
      <Town f={f} id="ae-one" />
      {/* # A) the energy of one answer */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(${CX} 800) scale(${0.8 * pop(f, s5 - 2)})`}>
          <rect x={-170} y={-300} width={340} height={560} rx={30} fill={WHITE} stroke={CHAR} strokeWidth={12} />
          <rect x={-60} y={-340} width={120} height={50} rx={12} fill={CHAR} />
          <rect x={-140} y={230 - lerp(0, 26, on(f, n034 - 2, 12))} width={130} height={lerp(0, 26, on(f, n034 - 2, 12))} fill={VOLT} />
          <rect x={10} y={230 - lerp(0, 18, on(f, n024 - 2, 12))} width={130} height={lerp(0, 18, on(f, n024 - 2, 12))} fill={CYAN} />
          <text y={-180} textAnchor="middle" fill={INK2} style={TXT(48, 3)}>ONE ANSWER</text>
        </g>
        <g opacity={on(f, n034, 6)}><Tag x={260} y={470} t="CHATGPT ≈ 0.34 Wh" size={40} s={pop(f, n034)} /></g>
        <g opacity={on(f, n024, 6)}><Tag x={740} y={470} t="GEMINI ≈ 0.24 Wh" col={CYAN} size={40} s={pop(f, n024)} /></g>
        <g opacity={on(f, boss, 6) * (1 - on(f, google, 6))}><Tag x={CX} y={1080} t="OPENAI'S BOSS SAYS" col={INK} tc={WHITE} size={36} /></g>
        <g opacity={on(f, google, 6)}><Tag x={CX} y={1080} t="GOOGLE SAYS" col={INK} tc={WHITE} size={36} /></g>
        <Glint f={f} at={power} x={CX + 200} y={600} col={VOLT} />
        <Glint f={f} at={answer} x={CX - 200} y={700} col={WHITE} />
        <Glint f={f} at={average} x={260} y={640} col={VOLT} />
        <Glint f={f} at={chatgpt} x={420} y={980} col={WHITE} />
        <Glint f={f} at={wh} x={360} y={1000} col={VOLT} />
        <Glint f={f} at={gemini} x={580} y={1000} col={CYAN} />
      </g>}
      {/* # B) about nine seconds of TV */}
      {B > 0.001 && <g opacity={B}>
        <TV x={CX} y={880} s={1.3 * pop(f, c('s7') - 4)} t={span(f, watching - 4, seconds + 10)} />
        <g opacity={on(f, nine, 6)}><Tag x={CX} y={1160} t="≈ 9 SECONDS OF TV" size={56} s={pop(f, nine)} /></g>
        <Glint f={f} at={same} x={CX + 260} y={620} col={VOLT} />
        <Glint f={f} at={tv} x={CX - 260} y={700} col={CYAN} />
      </g>}
      {/* # C) 2.5 billion a day — 29,000 a second */}
      {Cc > 0.001 && <g opacity={Cc}>
        {Array.from({ length: bub }, (_, i) => { const x = 90 + ((i * 137) % 820), y = 460 + ((i * 89) % 640)
          return <g key={i} transform={`translate(${x} ${y}) scale(${0.5 * pop(f, chatgpt8 + i / 1.2)})`}><rect x={-60} y={-30} width={120} height={60} rx={20} fill={i % 3 ? WHITE : VOLT} stroke={CHAR2} strokeWidth={3} /><text y={12} textAnchor="middle" fill={INK} style={TXT(34)}>?</text></g> })}
        <g opacity={on(f, n25, 6)} transform="translate(500 760)"><rect x={-300} y={-80} width={600} height={160} rx={20} fill={CHAR} /><text y={30} textAnchor="middle" fill={VOLT} style={TXT(96)}>{f >= billion ? '2.5 BILLION / DAY' : '2.5…'}</text></g>
        <g opacity={on(f, n29 - 4, 6)} transform="translate(500 960)"><rect x={-260} y={-60} width={520} height={120} rx={16} fill={WHITE} stroke={CHAR} strokeWidth={6} /><text y={24} textAnchor="middle" fill={INK} style={TXT(70)}>{`≈ ${tick.toLocaleString('en-US')} / SEC`}</text></g>
        <Glint f={f} at={tiny} x={CX} y={560} col={VOLT} />
        <Glint f={f} at={day} x={CX + 260} y={700} col={WHITE} />
        <Glint f={f} at={almost} x={CX - 260} y={900} col={VOLT} />
        <Glint f={f} at={every} x={CX + 200} y={1020} col={CYAN} />
        <Glint f={f} at={second} x={CX - 200} y={1020} col={WHITE} />
      </g>}
      {/* # D) 850,000 kWh a day → ~30,000 homes a year */}
      {D > 0.001 && <g opacity={D}>
        <g transform={`translate(${CX} 600)`} opacity={1 - on(f, enough - 4, 10) * 0.0}>
          <rect x={-300} y={-90} width={600} height={180} rx={22} fill={CHAR} />
          <rect x={-270} y={-60} width={lerp(0, 540, meter)} height={40} rx={10} fill={VOLT} />
          <text y={60} textAnchor="middle" fill={WHITE} style={TXT(54)}>{f >= kwh ? '≈ 850,000 kWh A DAY' : '850,000…'}</text>
        </g>
        {Array.from({ length: 48 }, (_, i) => <House key={i} x={120 + (i % 8) * 108} y={900 + Math.floor(i / 8) * 54} s={0.55} lit={i < lit ? 1 : 0} o={on(f, year - 6 + (i % 8), 6)} />)}
        <g opacity={on(f, n30, 6)}><Tag x={CX} y={780} t="≈ 30,000 US HOMES, A YEAR" col={GREEN} tc={WHITE} size={44} s={pop(f, n30)} /></g>
        <Glint f={f} at={multiply} x={CX + 300} y={560} col={VOLT} />
        <Glint f={f} at={homes} x={CX} y={1100} col={VOLT} />
      </g>}
      <Vig id="ae-one" k={0.15} />
      <Headline f={f} lines={[[s5, 'STEP 1: ONE ANSWER', CHAR, 104], [c('s7'), 'ABOUT THE SAME AS…', INK, 104], [tiny, 'TINY. BUT…', INK, 120], [multiply, 'MULTIPLY IT OUT', INK, 110]]} />
    </g>
  )
}

export const AE_ONE = makePiece('ae-one', 'Step one in the sunny electric town: a big white battery gauge (ONE ANSWER) fills only a thin yellow sliver (CHATGPT ≈ 0.34 Wh, OPENAI\'S BOSS SAYS) and a thinner cyan one (GEMINI ≈ 0.24 Wh, GOOGLE SAYS); a charcoal TV counts up to 9s (≈ 9 SECONDS OF TV); chat bubbles with question marks multiply across the sky (2.5 BILLION / DAY) with a ticker counting to ≈ 29,000 / SEC; last a charcoal meter bar fills (≈ 850,000 kWh A DAY) and a neighbourhood of little red-roofed houses lights its windows (≈ 30,000 US HOMES, A YEAR).', {
  canvas: 'tall', mood: 'light', Component: One,
  beats: ["s5", "s5:power", "s5:answer", "s6:boss", "s6:average", "s6:chatgpt", "s6:034", "s6:watthours", "s6:google", "s6:gemini", "s6:024", "s7:same", "s7:watching", "s7:tv", "s7:nine", "s7:seconds", "s8:tiny", "s8:chatgpt", "s8:25", "s8:billion", "s8:day", "s8b:almost", "s8b:29000", "s8b:every", "s8b:second", "s9:multiply", "s9:850000", "s9:kilowatthours", "s9:year", "s9:enough", "s9:30000", "s9:homes", "s7", "s8", "s9"],
  sfx: [['s6:034', 'pop', 0.2], ['s6:024', 'pop', 0.2], ['s7:nine', 'tick', 0.2], ['s8:billion', 'whoosh', 0.2], ['s9:850000', 'riser', 0.15], ['s9:homes', 'ding', 0.2]] })
