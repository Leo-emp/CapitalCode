// ---------------------------------------------------------------- s158–s165: the same trick, again and again
// A) s158–s163 the whole story as four little models along the desk, each on its words: the kit computer (1975), a PC
//              with its look-alikes (1981), an Office page turning into a monthly calendar (OFFICE), a data-center hall
//              under the AZURE cloud with a small lab beside it (TODAY); on "builds on" a cobalt slab slides under all
//              four: THE THING EVERYONE BUILDS ON.
// B) s164–s165 the payoff: the $100 bill with its thin $5 Windows part beside a tall coin tower ALMOST $4 TRILLION; then
//              a $75,000 receipt and an eight-week calendar glow on the empty desk in the sunlight.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Lab } from './openai'
import { BB, Cal, Cloud, Defs, Desk, Doc, G, Grain, Hall, K, KitBox, Mark, PC, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  back158: 's158:back', started158: 's158:started',
  seventyfive159: 's159:seventyfive', friends159: 's159:friends', software159: 's159:software', make159: "s159:didn't",
  eightyone160: 's160:eightyone', system160: 's160:system', ibm160: "s160:ibm's", lookalike160: 's160:lookalike',
  office161: 's161:office', desks161: 's161:desks', monthly161: 's161:monthly', bill161: 's161:bill',
  today162: 's162:today', rents162: 's162:rents', boom162: 's162:boom', openai162: "s162:openai's",
  time163: 's163:time', thing163: 's163:thing', builds163: 's163:builds',
  five164: 's164:five', hundred164: 's164:hundred', windows164: 's164:windows', worth164: 's164:worth', four164: 's164:four', trillion164: 's164:trillion',
  started165: 's165:started', seventyfive165: 's165:seventyfive', purchase165: 's165:purchase', program165: 's165:program', eight165: 's165:eight', weeks165: 's165:weeks',
}
const EXTRA: string[] = ["s160:after","s162:big","s164:why"]

const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s164') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const X = [300, 740, 1180, 1620]
  const slab = easeInOut(span(f, t.time163 - 2, t.thing163 + 6))
  const monthly = on(f, t.monthly161 - 2, 10)
  const tower = easeOut(span(f, t.worth164 - 4, t.trillion164 + 6))
  const fin = on(f, t.seventyfive165 - 4, 10)
  return (
    <g>
      <Defs />
      {/* ---------------- A) the same trick, four times ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <g transform={`translate(0 ${-110 * slab})`}>
          <g opacity={on(f, t.friends159 - 4, 8)}><KitBox x={X[0]} y={G} s={0.62} f={f} alive={1} /><Tag x={X[0]} y={G - 260} text="1975" size={46} bg={K.ink} /></g>
          <g opacity={on(f, t.system160 - 4, 8)}><PC x={X[1] - 40} y={G} s={0.6} f={f} screen="dos" /><PC x={X[1] + 110} y={G} s={0.42} f={f} screen="dos" tint="#D7D2C8" o={on(f, t.lookalike160 - 2, 8)} /><Tag x={X[1]} y={G - 330} text="1981" size={46} bg={K.ink} /></g>
          <g opacity={on(f, t.office161 - 4, 8)}><Doc x={X[2]} y={G - 160} s={0.9} kind="word" o={1 - monthly} /><Cal x={X[2]} y={G - 170} s={0.75} top="EVERY MONTH" big="365" color={K.cobalt} o={monthly} /><Tag x={X[2]} y={G - 360} text="OFFICE" size={46} bg={K.tomatoD} /></g>
          <g opacity={on(f, t.rents162 - 4, 8)}><Hall x={X[3]} y={G} s={0.42} f={f} /><Cloud x={X[3]} y={G - 300} s={0.5} label="AZURE" /><Lab x={X[3] + 215} y={G} s={0.32} sign="" o={on(f, t.openai162 - 2, 8)} /><Tag x={X[3]} y={G - 430} text="TODAY" size={46} bg={K.ink} /></g>
        </g>
        {slab > 0 && <g transform={`translate(${lerp(-1800, 0, slab)} 0)`}><rect x={100} y={G - 110} width={1720} height={96} rx={20} fill={K.cobalt} /><rect x={100} y={G - 110} width={1720} height={20} rx={10} fill="#fff" opacity={0.25} /><text x={960} y={G - 46} textAnchor="middle" fill="#fff" style={BB(52, 6)} opacity={on(f, t.thing163 - 2, 8)}>THE THING EVERYONE BUILDS ON</text></g>}
      </g>}

      {/* ---------------- B) $5 of $100, almost $4 trillion; $75,000 and eight weeks ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <g opacity={1 - fin}>
          <g transform="translate(700 600)" opacity={on(f, t.five164 - 4, 8)}><rect x={-380} y={-150} width={760 * 0.95} height={300} rx={18} fill={K.sage} /><rect x={-380 + 760 * 0.95 + 20} y={-150} width={760 * 0.05} height={300} rx={8} fill="#7EA2F0" /><text x={-30} y={50} textAnchor="middle" fill="#fff" style={BB(130)}>$100</text>
            <Tag x={300} y={-220} text="$5 FROM WINDOWS" size={44} bg={K.cobaltD} o={on(f, t.five164 - 2, 8)} /></g>
          {Array.from({ length: 12 }, (_, k) => { const q = clamp01(tower * 12 - k); return q > 0 && <g key={k} transform={`translate(1500 ${G - 30 - k * 44})`} opacity={q}><ellipse rx={140} ry={32} cy={8} fill={K.mustardD} /><ellipse rx={140} ry={32} fill="url(#mw-gold)" /></g> })}
          <Tag x={1500} y={300} text="ALMOST $4 TRILLION" size={56} bg={K.ink} o={on(f, t.trillion164 - 2, 8)} />
        </g>
        {fin > 0 && <g opacity={fin}>
          <circle cx={960} cy={560} r={520} fill="url(#mw-glow)" opacity={0.5} />
          <g transform="translate(760 560) rotate(-4)"><rect x={-190} y={-240} width={380} height={480} fill="#FFFDF5" /><path d="M-190 240 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 L190 240" fill="#FFFDF5" />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={-150} y={-180 + k * 50} width={k === 3 ? 160 : 300} height={14} rx={7} fill={K.inkL} />)}<text y={130} textAnchor="middle" fill={K.ink} style={BB(96)}>$75,000</text><text y={-200} textAnchor="middle" fill={K.ink2} style={BB(34, 4)}>PURCHASE</text></g>
          <Cal x={1260} y={560} s={0.95} top="A PROGRAM IN" big="8 WKS" o={on(f, t.eight165 - 2, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.back158, 'THE WHOLE STORY', K.ink, 110], [t.time163, 'THE SAME TRICK', K.ink, 110], [t.five164, 'WHY WINDOWS IS SMALL', K.ink, 104], [t.started165, 'WHERE IT STARTED', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_END = makePiece('mw-end', 'The same trick, again and again: four little models along the desk light on their words — the kit computer (1975), a PC with a look-alike PC (1981), an Office page that turns into an EVERY MONTH 365 calendar (OFFICE), a data-center hall under an AZURE cloud with a small lab beside it (TODAY); a cobalt slab slides under all four (THE THING EVERYONE BUILDS ON); the $100 bill with a thin $5 part ($5 FROM WINDOWS) beside a coin tower (ALMOST $4 TRILLION); finally a $75,000 PURCHASE receipt and an A PROGRAM IN 8 WKS calendar glow on the sunny desk', {
  mood: 'light', Component: End, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s163:builds', 'thud', 0.06], ['s165:seventyfive', 'chime', 0.08]] })
