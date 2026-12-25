// ---------------------------------------------------------------- s15–s19: step three — why it keeps growing.
// A) the night: two tall power bars — 2024: 415 TWh, then 2030: ≈ 945 TWh more than doubling (×2+), an IEA FORECAST tag and an
//    AI chip badge marked BIGGEST REASON; a coral JAPAN TODAY bar slides in just below the 2030 bar. B) the sunny town: one big
//    bolt for a single prompt shrinks to a tiny one — ÷33 IN ONE YEAR (Google). C) but question bubbles multiply faster and
//    faster around the tiny bolt — CHEAPER ANSWERS → FAR MORE QUESTIONS.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Town, DCNight, Vig, Headline, Tag, Bolt, Glint, win, CX, FLOOR, WHITE, VOLT, VOLT2, CYAN, CYAN2, CORAL, INK, INK2, CHAR, CHAR2, GREEN, TXT } from './kit'

const Grow: React.FC<PieceProps> = ({ f, c }) => {
  const s15 = c('s15'), keeps = c('s15:keeps'), growing = c('s15:growing')
  const intl = c('s16:international'), agency = c('s16:agency'), expects = c('s16:expects'), double = c('s16:double'), n945 = c('s16:945'), twh = c('s16:terawatthours'), ai = c('s16:ai'), reason = c('s16:reason')
  const slightly = c('s17:slightly'), japan = c('s17:japan'), today = c('s17:today')
  const good = c('s18:good'), news = c('s18:news'), efficient = c('s18:efficient'), google = c('s18:google'), prompt = c('s18:prompt'), fell = c('s18:fell'), n33 = c('s18:33'), year = c('s18:year')
  const answers = c('s19:answers'), cheaper = c('s19:cheaper'), people = c('s19:people'), ask = c('s19:ask'), far = c('s19:far'), them = c('s19:them')

  const A = win(f, s15 - 2, c('s18') - 4), B = win(f, c('s18') - 4, c('s19') - 4), Cc = on(f, c('s19') - 4, 8)
  const b24 = on(f, s15 - 2, 14) * 330
  const b30 = on(f, double - 6, 24) * 640
  const jp = on(f, japan - 6, 16) * 615
  const shrink = lerp(2.4, 2.4 / 33 * 4, on(f, fell - 2, 24))
  const bubbles = Math.min(70, Math.max(0, Math.floor(Math.pow(Math.max(0, f - people + 6), 1.35) / 3)))
  return (
    <g>
      {(A > 0.001) && <DCNight f={f} id="ae-grow" />}
      {(B > 0.001 || Cc > 0.001) && <g opacity={Math.max(B, Cc)}><Town f={f} id="ae-grow2" /></g>}
      {/* # A) 415 → 945 TWh, more than Japan */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(0 ${FLOOR - 30})`}>
          <rect x={140} y={-b24} width={200} height={b24} rx={12} fill={CYAN2} />
          <text x={240} y={44} textAnchor="middle" fill={WHITE} style={TXT(40)}>2024</text>
          <text x={240} y={-b24 - 20} textAnchor="middle" fill={WHITE} style={TXT(48)}>415 TWh</text>
          <rect x={420} y={-b30} width={200} height={b30} rx={12} fill={CYAN} opacity={on(f, double - 6, 6)} />
          <text x={520} y={44} textAnchor="middle" fill={WHITE} style={TXT(40)} opacity={on(f, double - 6, 6)}>2030</text>
          <g opacity={on(f, n945, 6)}><text x={520} y={-b30 - 20} textAnchor="middle" fill={VOLT} style={TXT(52)}>≈ 945 TWh</text></g>
          <rect x={700} y={-jp} width={200} height={jp} rx={12} fill={CORAL} opacity={on(f, japan - 6, 6)} />
          <g opacity={on(f, japan, 6)}><text x={800} y={44} textAnchor="middle" fill={CORAL} style={TXT(40)}>JAPAN TODAY</text></g>
        </g>
        <g opacity={on(f, double, 6) * (1 - on(f, slightly, 6))}><Tag x={330} y={760} t="×2+" size={70} s={pop(f, double)} /></g>
        <g opacity={on(f, agency - 2, 6) * (1 - on(f, n945, 6))}><Tag x={CX} y={480} t="IEA FORECAST" col={CYAN} size={44} s={pop(f, agency - 2)} /></g>
        <g opacity={on(f, ai - 2, 6) * (1 - on(f, slightly, 6))}><Tag x={260} y={600} t="AI = BIGGEST REASON" col={VOLT} size={40} s={pop(f, ai - 2)} /></g>
        <g opacity={on(f, slightly, 6)}><Tag x={660} y={420} t="SLIGHTLY MORE THAN JAPAN" col={CORAL} tc={WHITE} size={40} s={pop(f, slightly)} /></g>
        <Glint f={f} at={keeps} x={240} y={FLOOR - 400} col={CYAN} />
        <Glint f={f} at={growing} x={520} y={FLOOR - 300} col={WHITE} />
        <Glint f={f} at={intl} x={CX - 220} y={520} col={CYAN} />
        <Glint f={f} at={expects} x={CX + 220} y={520} col={WHITE} />
        <Glint f={f} at={twh} x={520} y={FLOOR - 500} col={VOLT} />
        <g opacity={on(f, c('s16:by'), 6) * (1 - on(f, ai - 2, 6))}><Tag x={520} y={1180} t="BY 2030" col={CYAN} size={40} s={pop(f, c('s16:by'))} /></g>
        <Glint f={f} at={reason} x={260} y={640} col={VOLT} />
        <Glint f={f} at={today} x={800} y={FLOOR - 400} col={CORAL} />
      </g>}
      {/* # B) each prompt ÷33 in one year */}
      {B > 0.001 && <g opacity={B}>
        <Bolt x={CX} y={800} s={shrink * pop(f, c('s18') - 4)} />
        <g opacity={on(f, good, 6) * (1 - on(f, fell, 6))}><Tag x={CX} y={1120} t="GOOD NEWS" col={GREEN} tc={WHITE} size={56} s={pop(f, news)} /></g>
        <g opacity={on(f, n33, 6)}><Tag x={CX} y={1120} t="33× LESS IN ONE YEAR" size={60} s={pop(f, n33)} /></g>
        <g opacity={on(f, google, 6)}><Tag x={CX} y={500} t="GOOGLE: ENERGY PER PROMPT" col={CHAR} tc={WHITE} size={38} /></g>
        <Glint f={f} at={efficient} x={CX + 200} y={700} col={VOLT} />
        <Glint f={f} at={prompt} x={CX - 200} y={700} col={WHITE} />
        <Glint f={f} at={year} x={CX} y={1000} col={VOLT} />
      </g>}
      {/* # C) but people ask far more */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Bolt x={CX} y={800} s={0.3} />
        {Array.from({ length: bubbles }, (_, i) => { const ang = i * 2.4, r = 120 + (i % 10) * 40
          return <g key={i} transform={`translate(${CX + Math.cos(ang) * r} ${800 + Math.sin(ang) * r * 0.9}) scale(0.45)`}><rect x={-60} y={-30} width={120} height={60} rx={20} fill={i % 3 ? WHITE : VOLT} stroke={CHAR2} strokeWidth={3} /><text y={12} textAnchor="middle" fill={INK} style={TXT(34)}>?</text></g> })}
        <g opacity={on(f, cheaper, 6) * (1 - on(f, ask, 6))}><Tag x={CX} y={1150} t="CHEAPER, BETTER ANSWERS" col={GREEN} tc={WHITE} size={44} s={pop(f, cheaper)} /></g>
        <g opacity={on(f, ask, 6)}><Tag x={CX} y={1150} t="→ FAR MORE QUESTIONS" col={CORAL} tc={WHITE} size={48} s={pop(f, far)} /></g>
        <Glint f={f} at={answers} x={CX + 250} y={600} col={VOLT} />
        <Glint f={f} at={them} x={CX - 250} y={1000} col={WHITE} />
      </g>}
      <Vig id="ae-grow" k={0.25} />
      <Headline f={f} ink={A > 0.5 ? WHITE : INK} lines={[[s15, 'STEP 3: WHY IT GROWS', CYAN, 104], [c('s18'), 'THE GOOD NEWS?', INK, 116], [c('s19'), 'BUT…', CORAL, 140]]} />
    </g>
  )
}

export const AE_GROW = makePiece('ae-grow', 'Step three: in the navy night three tall power bars rise, 2024 at 415 TWh, a much taller cyan 2030 bar at ≈ 945 TWh (×2+, IEA FORECAST, AI = BIGGEST REASON) and a coral JAPAN TODAY bar just below it (SLIGHTLY MORE THAN JAPAN); in the sunny town one big yellow lightning bolt for a single prompt shrinks to a tiny one (GOOD NEWS, GOOGLE: ENERGY PER PROMPT, ÷33 IN ONE YEAR); then question bubbles multiply faster and faster around the tiny bolt (CHEAPER, BETTER ANSWERS → FAR MORE QUESTIONS).', {
  canvas: 'tall', mood: 'dark', Component: Grow,
  beats: ["s15", "s15:keeps", "s15:growing", "s16:international", "s16:agency", "s16:expects", "s16:double", "s16:945", "s16:terawatthours", "s16:ai", "s16:reason", "s17:slightly", "s17:japan", "s17:today", "s18:good", "s18:news", "s18:efficient", "s18:google", "s18:prompt", "s18:fell", "s18:33", "s18:year", "s19:answers", "s19:cheaper", "s19:people", "s19:ask", "s19:far", "s19:them", "s18", "s19", "s16:by"],
  sfx: [['s16:945', 'riser', 0.15], ['s17:japan', 'thud', 0.2], ['s18:33', 'ding', 0.25], ['s19:far', 'whoosh', 0.2]] })
