// ---------------------------------------------------------------- s12–s26: two friends and a kit computer (1975)
// A) s12–s14 1975 calendar; a MITS shop box opens and the kit computer (ALTAIR) sits on the desk; on "switches" its
//            row of switches flips and on "lights" the red lights blink; on "nothing" an empty program tray is crossed.
// B) s15–s18 two friends (BILL GATES, PAUL ALLEN tags) walk up; a paper strip of BASIC lines prints out of the box on
//            "BASIC" and "words"; an 8-week tear-off calendar flips eight pages on "eight weeks"; on "worked" the lights
//            dance and a MITS crate ships a box with the BASIC tape on "sell".
// C) s19–s20 a little garage-office sign MICROSOFT on April 4, 1975 and a map pin ALBUQUERQUE, NEW MEXICO; the word
//            MICRO-COMPUTER + SOFT-WARE slide together into MICROSOFT on "microcomputer software".
// D) s21–s26 the idea: a kit box (MADE BY MITS) and a glowing tape (MADE BY MICROSOFT) — the tape plugs in and the box
//            lights up on "useful"; by 1976 a small coin pile ABOUT $16,000 IN TOTAL; on "not small" a giant shadow of a
//            big blue building leans over the desk.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Block, Cal, Coin, Cross, Defs, Desk, G, Grain, K, KitBox, MONO, Mark, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  seventyfive12: 's12:seventyfive',
  company13: 's13:company', mits13: 's13:mits', together13: 's13:together', altair13: 's13:altair',
  metal14: 's14:metal', switches14: 's14:switches', lights14: 's14:lights', nothing14: 's14:nothing',
  friends15: 's15:friends', bill15: 's15:bill', paul15: 's15:paul', chance15: 's15:chance',
  program16: 's16:program', basic16: 's16:basic', instructions16: 's16:instructions', words16: 's16:words',
  eight17: 's17:eight', weeks17: 's17:weeks', showing17: 's17:showing',
  worked18: 's18:worked', agreed18: 's18:agreed', sell18: 's18:sell', computers18: 's18:computers',
  april19: 's19:april', started19: 's19:started', microsoft19: 's19:microsoft', albuquerque19: 's19:albuquerque',
  name20: 's20:name', microcomputer20: 's20:microcomputer', software20: 's20:software',
  idea21: 's21:idea', story21: 's21:story',
  make22: 's22:make', computer22: 's22:computer',
  software23: 's23:software', useful23: 's23:useful',
  seventysix24: 's24:seventysix', sixteen24: 's24:sixteen', thousand24: 's24:thousand', total24: 's24:total',
  small25: 's25:small', company25: 's25:company',
  deal26: 's26:deal', small26: 's26:small',
}
const EXTRA: string[] = ["s15:box","s19:seventyfive"]

// # a paper strip of BASIC lines printing out (our own text, typical BASIC)
const Strip: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => {
  if (p <= 0.01) return null
  const lines = ['10 PRINT "HELLO"', '20 LET A = 2 + 2', '30 PRINT A', '40 END']
  return <g transform={`translate(${x} ${y})`}><rect x={-190} y={0} width={380} height={300 * p} fill="#FFFDF5" stroke={K.beigeD} strokeWidth={3} />
    {lines.map((l, k) => clamp01(p * 4 - k) > 0 && <text key={k} x={-160} y={52 + k * 66} fill={K.ink} style={MONO(30)} opacity={clamp01(p * 4 - k)}>{l}</text>)}</g>
}

const Altair: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s15') - 4, BC = c('s19') - 4, CD = c('s21') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const open = easeInOut(span(f, t.mits13 - 4, t.altair13 + 4))
  const walk = easeInOut(span(f, t.friends15 - 6, t.chance15 + 6))
  const print = span(f, t.basic16 - 2, t.words16 + 14)
  const pages = Math.min(8, Math.max(0, Math.floor((f - t.eight17) / 3)))
  const ship = easeInOut(span(f, t.sell18 - 4, t.computers18 + 16))
  const merge = easeInOut(span(f, t.software20 - 2, t.software20 + 14))
  const plug = easeInOut(span(f, t.software23 - 4, t.useful23))
  return (
    <g>
      <Defs />
      {/* ---------------- A) 1975: a computer you build yourself ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <Cal x={260} y={360} s={0.8} top="THE YEAR" big="1975" o={on(f, t.seventyfive12 - 4, 8)} />
        <g opacity={on(f, t.company13 - 4, 8)}>
          <g transform={`translate(${lerp(1400, 1500, open)} ${G})`}><Shade x={0} y={0} w={360} /><rect x={-160} y={-220} width={320} height={220} fill="#C99B65" /><rect x={-160} y={-220} width={320} height={40} fill="#B3844F" /><path d={`M-160 -220 L${-160 - 120 * open} ${-300 * open - 220 * (1 - open)}`} stroke="#B3844F" strokeWidth={14} /><text y={-90} textAnchor="middle" fill="#7A5328" style={BB(60, 6)}>MITS</text></g>
        </g>
        <KitBox x={lerp(1400, 860, open)} y={G} s={lerp(0.3, 1.25, open)} f={f} alive={on(f, t.lights14, 10) * (1 - on(f, t.nothing14 - 2, 8)) + 0.2} o={on(f, t.together13 - 2, 10)} />
        <Tag x={860} y={480} text="ALTAIR" size={58} bg={K.cobaltD} o={on(f, t.altair13 - 2, 8) * (1 - on(f, t.nothing14 - 6, 6))} />
        {f >= t.nothing14 - 6 && <g opacity={on(f, t.nothing14 - 4, 8)}><g transform="translate(860 360)"><rect x={-120} y={-60} width={240} height={120} rx={14} fill="#fff" stroke={K.inkL} strokeWidth={6} strokeDasharray="16 12" /><text y={16} textAnchor="middle" fill={K.inkL} style={BB(44)}>PROGRAMS</text></g><Cross x={860} y={360} s={0.9} p={on(f, t.nothing14 + 4, 12)} /></g>}
      </g>}

      {/* ---------------- B) two friends write BASIC in eight weeks ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <KitBox x={960} y={G} s={1} f={f} alive={on(f, t.worked18 - 2, 8)} />
        <Mini look="max" x={lerp(-100, 470, walk)} y={G + 140} scale={1.25} frame={f} seed={201} />
        <Mini look="zoe" x={lerp(2020, 1460, walk)} y={G + 140} scale={1.25} frame={f} seed={202} />
        <Tag x={470} y={G - 270} text="BILL GATES" size={42} bg={K.ink} o={on(f, t.bill15 - 2, 8)} />
        <Tag x={1460} y={G - 270} text="PAUL ALLEN" size={42} bg={K.ink2} o={on(f, t.paul15 - 2, 8)} />
        <g opacity={1 - on(f, t.eight17 - 6, 8)}><Strip x={960} y={330} p={print} /><Tag x={960} y={300} text="BASIC" size={56} bg={K.tomato} o={on(f, t.basic16 - 2, 8)} /></g>
        {f >= t.eight17 - 8 && <g opacity={on(f, t.eight17 - 6, 8) * (1 - on(f, t.worked18 - 6, 8))} transform="translate(960 400)">
          {Array.from({ length: 8 - pages }, (_, k) => <rect key={k} x={-130 + k * 3} y={-130 - k * 3} width={260} height={260} rx={16} fill="#fff" stroke={K.inkL} strokeWidth={3} />)}
          <rect x={-130} y={-150} width={260} height={64} rx={16} fill={K.tomato} opacity={8 - pages > 0 ? 1 : 0} />
          <text y={70} textAnchor="middle" fill={K.ink} style={BB(84)}>{`WEEK ${Math.max(1, pages)}`}</text>
        </g>}
        {f >= t.worked18 - 8 && <g opacity={on(f, t.worked18 - 6, 8)}>
          <g transform={`translate(${lerp(960, 1700, ship)} ${lerp(420, G, ship)}) scale(${lerp(1, 0.6, ship)})`}><Shade x={0} y={0} w={260} o={ship} /><rect x={-120} y={-160} width={240} height={160} fill="#C99B65" /><text y={-70} textAnchor="middle" fill="#7A5328" style={BB(46, 4)}>MITS</text><rect x={-60} y={-210} width={120} height={50} rx={8} fill="#FFFDF5" stroke={K.beigeD} strokeWidth={3} /><text y={-176} textAnchor="middle" fill={K.ink} style={BB(30)}>BASIC</text></g>
        </g>}
      </g>}

      {/* ---------------- C) April 4, 1975: Microsoft, Albuquerque ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} />
        <Cal x={300} y={380} s={0.8} top="APRIL 4" big="1975" o={on(f, t.april19 - 2, 8)} />
        <Block x={960} y={G} w={420} h={300} color={K.beige} roof={K.tomatoD} o={on(f, t.started19 - 4, 10)} lit={0.6} />
        <g opacity={on(f, t.microsoft19 - 2, 8) * (1 - on(f, t.name20 - 6, 8))}><Tag x={960} y={G - 380} text="MICROSOFT" size={64} bg={K.cobaltD} /></g>
        <g opacity={on(f, t.albuquerque19 - 4, 8)} transform="translate(1560 560)"><rect x={-200} y={-150} width={400} height={300} rx={20} fill="#EFD9AE" /><path d="M-160 -100 L120 -120 L150 110 L-140 120 Z" fill="#E2C48E" stroke="#C9A66A" strokeWidth={4} /><g transform={`translate(-10 ${-10 - 30 * (1 - pop(f, t.albuquerque19 - 2, 12))})`}><path d="M0 0 Q-40 -50 0 -90 Q40 -50 0 0 Z" fill={K.tomato} /><circle cy={-60} r={14} fill="#fff" /></g>
          <Tag x={0} y={210} text="ALBUQUERQUE, NEW MEXICO" size={36} bg={K.ink} o={on(f, t.albuquerque19 + 12, 8)} /></g>
        {f >= t.name20 - 6 && <g opacity={on(f, t.name20 - 4, 8)}>
          <text x={lerp(640, 862, merge)} y={G - 400} textAnchor="end" fill={K.cobaltD} style={BB(100)} opacity={on(f, t.microcomputer20 - 2, 8)}>{merge > 0.95 ? 'MICRO' : 'MICRO-COMPUTER'}</text>
          <text x={lerp(1080, 860, merge)} y={G - 400} textAnchor="start" fill={K.tomatoD} style={BB(100)} opacity={on(f, t.software20 - 2, 8)}>{merge > 0.95 ? 'SOFT' : 'SOFT-WARE'}</text>
        </g>}
      </g>}

      {/* ---------------- D) the idea: Microsoft made the software, not the computer ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.seventysix24 - 6, 10)}>
          <KitBox x={700} y={G} s={1} f={f} alive={plug > 0.95 ? 1 : 0.1} o={on(f, t.make22 - 4, 8)} />
          <Tag x={700} y={G - 340} text="MADE BY MITS" size={44} bg={K.ink2} o={on(f, t.computer22 - 4, 8)} />
          <Cross x={1500} y={G - 520} s={0.01} p={0} />
          <g transform={`translate(${lerp(1460, 1010, plug)} ${lerp(G - 240, G - 150, plug)})`} opacity={on(f, t.software23 - 4, 8)}><rect x={-90} y={-60} width={180} height={120} rx={12} fill="#FFFDF5" stroke={K.beigeD} strokeWidth={4} /><text y={-8} textAnchor="middle" fill={K.ink} style={MONO(26)}>BASIC</text><rect x={-60} y={18} width={120} height={10} rx={5} fill={K.inkL} /></g>
          <Tag x={1460} y={G - 360} text="MADE BY MICROSOFT" size={44} bg={K.cobaltD} o={on(f, t.software23 - 2, 8) * (1 - on(f, t.useful23, 10))} />
          <circle cx={700} cy={G - 130} r={340} fill="url(#mw-glow)" opacity={on(f, t.useful23 - 2, 10) * 0.7} />
        </g>
        {f >= t.seventysix24 - 8 && <g opacity={on(f, t.seventysix24 - 6, 10)}>
          <Cal x={300} y={380} s={0.75} top="BY THE END OF" big="1976" />
          {Array.from({ length: 7 }, (_, k) => { const q = easeOut(span(f, t.sixteen24 - 4 + k * 2, t.sixteen24 + 8 + k * 2)); return q > 0 && <Coin key={k} x={900 + [0, 70, -70, 35, -35, 0, 105][k]} y={G - 30 - [0, 0, 0, 1, 1, 2, 0][k] * 56 - (1 - q) * 200} r={40} o={q} /> })}
          <Tag x={900} y={G - 260} text="ABOUT $16,000 IN TOTAL" size={50} bg={K.ink} o={on(f, t.thousand24 - 2, 8)} />
          <g transform={`translate(${lerp(2300, 1640, easeOut(span(f, t.small26 - 6, t.small26 + 16)))} 0)`}><Block x={0} y={G} w={420} h={700} color={K.cobalt} roof={K.cobaltD} lit={0.7} /></g>
        </g>}
      </g>}

      <Headline f={f} lines={[[t.seventyfive12, 'A COMPUTER FROM A KIT', K.ink, 100], [t.friends15, 'TWO FRIENDS, ONE PROGRAM', K.ink, 100], [t.microsoft19, 'MICROSOFT IS BORN', K.ink, 104], [t.idea21, 'THE BIG IDEA', K.ink, 110], [t.seventysix24, 'THE FIRST MONEY', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_ALTAIR = makePiece('mw-altair', 'Two friends and a kit computer (1975): a 1975 calendar; a MITS crate opens and a blue kit computer ALTAIR slides onto the desk, its switches flip and red lights blink, a dashed PROGRAMS tray is crossed; two friends walk up (BILL GATES, PAUL ALLEN); a paper strip of BASIC lines prints out (BASIC); an eight-page week calendar flips; the lights dance and a MITS crate ships a box with a BASIC tape; APRIL 4 1975, a small office with a MICROSOFT sign and a map pin ALBUQUERQUE, NEW MEXICO; MICRO-COMPUTER and SOFT-WARE slide together into MICROSOFT; the kit box MADE BY MITS lights up when a BASIC tape MADE BY MICROSOFT plugs in; by 1976 a small coin pile ABOUT $16,000 IN TOTAL; a big shadow leans over the desk', {
  mood: 'light', Component: Altair, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s14:lights', 'pop', 0.06], ['s23:useful', 'ding', 0.08]] })
