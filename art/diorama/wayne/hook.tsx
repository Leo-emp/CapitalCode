// ---------------------------------------------------------------- s1–s4: the hook — a piece of paper worth 10% of Apple.
// A) the warm workshop: a cream sheet floats in on the lamp light; a mustard $800 price tag swings from it; you shrug
//    "sure". B) the sheet turns: a 45/45/10 pie grows on it and the 10% slice lifts out, labelled 10% OF APPLE.
// C) a desk calendar flips from APRIL 1 to APRIL 12 (twelve days) and the sheet slides back across the bench to two
//    waiting hands ("gave it back"). D) you, facepalming then thinking; a curtain-covered easel with a ??? price — what
//    did that paper sell for?
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Shop, Vig, Headline, Tag, Agreement, Glint, win, CX, FLOOR, WHITE, MUSTARD, RUST, TEAL, INK, CREAM, WALNUT, WALNUT2, RED, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const sell = c('s1:sell'), paper = c('s1:paper'), n800 = c('s1:800'), right = c('s1:right'), paper2 = c('s1:paper#2'), n10 = c('s1:10'), apple = c('s1:apple')
  const april = c('s2:april'), man = c('s2:man'), owned = c('s2:owned'), twelve = c('s2:twelve'), days = c('s2:days'), gave = c('s2:gave'), back = c('s2:back')
  const thinking = c('s3:thinking'), mistake = c('s3:mistake'), stay = c('s3:stay'), reason = c('s3:reason'), sense = c('s3:sense')
  const end = c('s4:end'), see = c('s4:see'), piece = c('s4:piece'), sold = c('s4:sold')

  const A = win(f, 0, april - 4), B = win(f, april - 4, thinking - 2), Cc = on(f, thinking - 2, 8)
  const you: Beat[] = [[0, 'idle', 'smiling'], [n800, 'shrug', 'smiling'], [right, 'thumbsUp', 'smiling'], [n10, 'shock', 'shocked']]
  const day = Math.min(12, 1 + Math.max(0, Math.floor((f - twelve) / 2.4)))
  const slide = on(f, gave, 18)
  const me: Beat[] = [[thinking - 2, 'facepalm', 'worried'], [stay, 'think', 'thinking'], [sense, 'explain', 'smiling'], [see, 'point', 'smiling']]
  return (
    <g>
      <Shop f={f} id="rw-hook" />
      {/* # A) a piece of paper for $800 */}
      {A > 0.001 && <g opacity={A}>
        <Agreement x={620} y={lerp(560, 760, on(f, paper - 10, 20))} r={lerp(-14, -4, on(f, paper, 20))} s={1.05 * pop(f, paper - 10)} o={on(f, paper - 10, 8)} typed={1} pie={on(f, n10 - 4, 14)} price="$800" priceO={on(f, n800, 8)} f={f} />
        <Person f={f} who="investorF" beats={you} x={200} y={FLOOR} s={0.8} />
        <g opacity={on(f, n10, 6)}><Tag x={620} y={1060} t="10% OF APPLE" col={MUSTARD} tc={INK} size={56} s={pop(f, n10)} /></g>
        <Glint f={f} at={sell} x={300} y={560} col={MUSTARD} />
        <Glint f={f} at={paper2} x={480} y={560} col={WHITE} />
        <Glint f={f} at={apple} x={760} y={900} col={MUSTARD} />
      </g>}
      {/* # B) April 1976: one man owned it — twelve days later he gave it back */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(${lerp(0, -420, slide)} ${lerp(0, 120, slide)}) rotate(${lerp(0, -12, slide)} 620 760)`}>
          <Agreement x={620} y={760} s={1.05} pie={1} />
        </g>
        <g opacity={on(f, man, 6) * (1 - on(f, twelve, 6))}><Tag x={620} y={1060} t="ONE MAN · 10%" col={MUSTARD} tc={INK} size={52} s={pop(f, man)} /></g>
        {/* # the desk calendar */}
        <g opacity={on(f, april - 2, 6)} transform={`translate(240 620) scale(${pop(f, april - 2)})`}>
          <rect x={-120} y={-110} width={240} height={220} rx={18} fill={CREAM} stroke={WALNUT} strokeWidth={5} />
          <rect x={-120} y={-110} width={240} height={64} rx={18} fill={RUST} />
          <text y={-62} textAnchor="middle" fill={CREAM} style={TXT(48, 4)}>APRIL 1976</text>
          <text y={86} textAnchor="middle" fill={INK} style={TXT(150)}>{day}</text>
          {f > twelve && f < twelve + 28 && <rect x={-120} y={-46} width={240} height={156} fill={CREAM} opacity={1 - ((f - twelve) % 2.4) / 2.4} />}
        </g>
        <g opacity={on(f, days, 6) * (1 - on(f, gave, 6))}><Tag x={240} y={810} t="12 DAYS" col={RUST} size={52} s={pop(f, days)} /></g>
        {/* # two waiting hands take it back */}
        <g opacity={on(f, gave - 6, 8)} transform={`translate(${lerp(-60, 170, on(f, gave - 6, 14))} 940)`}>
          {[-60, 60].map((d) => <path key={d} d={`M${d - 40} 30 L${d - 40} -20 Q${d - 40} -40 ${d - 20} -40 L${d + 40} -40 L${d + 40} 30 Z`} fill="#E8B98F" stroke="#A9764E" strokeWidth={4} />)}
          <rect x={-120} y={30} width={240} height={40} rx={8} fill={TEAL} />
        </g>
        <g opacity={on(f, back, 6)}><Tag x={620} y={560} t="GAVE IT BACK" col={RED} size={56} s={pop(f, back)} /></g>
        <Glint f={f} at={owned} x={760} y={600} col={MUSTARD} />
      </g>}
      {/* # C) a mistake? — and a covered easel: what did the paper sell for? */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="investorF" beats={me} x={220} y={FLOOR} s={0.8} />
        <g opacity={on(f, mistake, 6) * (1 - on(f, reason, 8))}><text x={250} y={600} textAnchor="middle" fill={RED} style={TXT(130)}>?!</text></g>
        <g opacity={on(f, reason, 6) * (1 - on(f, end, 8))} transform={`translate(680 700) scale(${pop(f, reason)})`}>
          <circle r={130} fill={MUSTARD} /><path d="M-50 0 L-12 40 L56 -40" fill="none" stroke={WHITE} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          <text y={200} textAnchor="middle" fill={INK} style={TXT(56, 3)}>A REAL REASON</text>
        </g>
        {/* # the covered easel */}
        <g opacity={on(f, end - 4, 8)} transform={`translate(680 ${FLOOR}) scale(${pop(f, end - 4)})`}>
          <line x1={-120} y1={0} x2={-40} y2={-600} stroke={WALNUT2} strokeWidth={14} /><line x1={120} y1={0} x2={40} y2={-600} stroke={WALNUT2} strokeWidth={14} />
          <rect x={-170} y={-560} width={340} height={420} rx={10} fill={CREAM} />
          <path d={`M-190 -580 Q0 ${-600 + 20 * Math.sin(f / 10)} 190 -580 L180 -120 Q0 -100 -180 -120 Z`} fill={RUST} opacity={1 - on(f, sold, 30) * 0.15} />
          {[-120, -60, 0, 60, 120].map((d) => <line key={d} x1={d} y1={-575} x2={d * 0.95} y2={-125} stroke={RED} strokeWidth={4} opacity={0.5} />)}
          <g opacity={on(f, piece, 6)}><rect x={-120} y={-70} width={240} height={70} rx={10} fill={MUSTARD} /><text y={-18} textAnchor="middle" fill={INK} style={TXT(56)}>{f >= sold ? 'SOLD: $???' : '$???'}</text></g>
        </g>
      </g>}
      <Vig id="rw-hook" k={0.2} />
      <Headline f={f} lines={[[n800, '$800 FOR A PAPER?', INK, 100], [n10, '10% OF APPLE', RUST, 116], [april, 'APRIL 1976', INK, 116], [back, 'HE GAVE IT BACK', RED, 106], [mistake, 'A MISTAKE?', INK, 120], [end, 'WAIT FOR THE END', INK, 104]]} />
    </g>
  )
}

export const RW_HOOK = makePiece('rw-hook', 'Hook in a warm 1970s workshop (toasted-cream wall with mustard, rust and walnut stripes, pegboard, lamp glow, walnut bench): a cream AGREEMENT APRIL 1, 1976 sheet floats in and a mustard $800 tag swings from it while you shrug and give a thumbs up; a 45/45/10 pie grows on the sheet (10% OF APPLE); a rust desk calendar APRIL 1976 flips from 1 to 12 (12 DAYS) and the sheet slides back across to two waiting hands (GAVE IT BACK); you facepalm, then think, a mustard tick A REAL REASON; a rust-curtained easel with a mustard $??? plaque (SOLD: $???).', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:sell", "s1:paper", "s1:800", "s1:right", "s1:paper#2", "s1:10", "s1:apple", "s2:april", "s2:man", "s2:owned", "s2:twelve", "s2:days", "s2:gave", "s2:back", "s3:thinking", "s3:mistake", "s3:stay", "s3:reason", "s3:sense", "s4:end", "s4:see", "s4:piece", "s4:sold"],
  sfx: [['s1:800', 'pop', 0.25], ['s1:10', 'ding', 0.2], ['s2:back', 'whoosh', 0.2], ['s4:sold', 'tick', 0.2]] })
