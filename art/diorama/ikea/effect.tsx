// ---------------------------------------------------------------- s13–s18: step three — the IKEA effect.
// A) a bright lab room: a 2012 STUDY clipboard; left group BUILT IT (a person assembling a small storage box), right group
//    HANDED IT (a person receiving the same box, already built). B) an auction: both raise paddles; two price bars grow —
//    BUILDERS 78¢, OTHERS 48¢ — and a red ≈ +63% badge pops between them over the SAME BOX. C) THE IKEA EFFECT: a heart grows
//    on the built box (WE VALUE WHAT WE MAKE). D) a half-built box falls apart; the heart cracks and fades: ONLY IF YOU FINISH.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Home, Vig, Headline, Label, Heart, Cross, Glint, win, CX, FLOOR, WHITE, BLUE, BLUE2, SUN, SUN2, INK, INK2, RED, GREEN, SAGE, BIRCH, BIRCH2, BOX, BOX2, TXT } from './kit'

// # a small storage box (bottom centre) — built to k 0..1 (flat sheet → walls up)
const SBox: React.FC<{ x: number; y: number; s?: number; k?: number; o?: number; broken?: number }> = ({ x, y, s = 1, k = 1, o = 1, broken = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={130} ry={12} fill="rgba(0,0,0,0.18)" />
    <rect x={-110} y={-14} width={220} height={14} fill={BOX2} />
    <g transform={`rotate(${lerp(-90, 0, k) - broken * 40} -110 -14)`}><rect x={-110} y={-174} width={14} height={160} fill={BOX} stroke={BOX2} strokeWidth={3} /></g>
    <g transform={`rotate(${lerp(90, 0, k) + broken * 50} 110 -14)`}><rect x={96} y={-174} width={14} height={160} fill={BOX} stroke={BOX2} strokeWidth={3} /></g>
    <rect x={-96} y={-174 + (1 - k) * 160 + broken * 120} width={192} height={160 * k} fill={BOX} stroke={BOX2} strokeWidth={3} opacity={k} transform={`rotate(${broken * 18})`} />
    <rect x={-40} y={-120 + (1 - k) * 100} width={80} height={24} rx={12} fill={BOX2} opacity={k * (1 - broken)} />
  </g>
)

const Effect: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), part = c('s13:part'), nobody = c('s13:nobody'), expects = c('s13:expects')
  const researchers = c('s14:researchers'), test = c('s14:test'), built = c('s14:built'), simple = c('s14:simple'), storage = c('s14:storage'), others = c('s14:others'), handed = c('s14:handed'), same = c('s14:same'), already = c('s14:already')
  const groups = c('s15:groups'), bid = c('s15:bid'), real = c('s15:real'), money = c('s15:money')
  const builders = c('s16:builders'), n78 = c('s16:78'), others16 = c('s16:others'), n48 = c('s16:48'), n63 = c('s16:63'), exact = c('s16:exact'), same16 = c('s16:same')
  const called = c('s17:called'), effect = c('s17:effect'), value = c('s17:value'), made = c('s17:made'), ourselves = c('s17:ourselves')
  const finish = c('s18:finish'), couldnt = c("s18:couldn't"), complete = c('s18:complete'), love = c('s18:love'), disappeared = c('s18:disappeared')

  const A = win(f, s13 - 2, c('s15') - 4), B = win(f, c('s15') - 4, c('s17') - 4), Cc = win(f, c('s17') - 4, c('s18') - 4), D = on(f, c('s18') - 4, 8)
  const b1: Beat[] = [[s13 - 2, 'idle', 'neutral'], [built, 'type', 'thinking'], [storage + 10, 'celebrate', 'smiling'], [bid, 'holdUp', 'smiling']]
  const b2: Beat[] = [[s13 - 2, 'idle', 'neutral'], [handed, 'receive', 'neutral'], [bid, 'holdUp', 'neutral']]
  const bar = (v: number, at: number) => lerp(0, v * 560, on(f, at - 4, 16))
  const broke = on(f, couldnt, 14)
  return (
    <g>
      <Home f={f} id="ik-eff" />
      {/* # A) the experiment */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={on(f, s13 - 2, 6) * (1 - on(f, built - 4, 8))} transform={`translate(${CX} 760) rotate(-3) scale(${pop(f, s13 - 2)})`}>
          <rect x={-170} y={-220} width={340} height={440} rx={14} fill={WHITE} stroke={INK2} strokeWidth={5} />
          <rect x={-60} y={-240} width={120} height={40} rx={8} fill={STEELISH} />
          <text y={-120} textAnchor="middle" fill={INK} style={TXT(60, 4)}>STUDY · 2012</text>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-120} y={-60 + k * 50} width={240} height={14} rx={7} fill={INK2} opacity={0.3} />)}
        </g>
        <line x1={CX} y1={460} x2={CX} y2={FLOOR} stroke={INK2} strokeWidth={4} strokeDasharray="14 12" opacity={on(f, built - 4, 6)} />
        <g opacity={on(f, built - 4, 6)}>
          <Person f={f} who="hero" beats={b1} x={160} y={FLOOR} s={0.62} />
          <SBox x={340} y={FLOOR} s={0.7} k={span(f, built, storage + 10)} />
          <Label x={250} y={620} t="BUILT IT" col={BLUE} size={50} s={pop(f, built)} />
        </g>
        <g opacity={on(f, others - 4, 6)}>
          <Person f={f} who="investorF" beats={b2} x={840} y={FLOOR} s={0.62} />
          <SBox x={lerp(1100, 660, on(f, handed - 4, 14))} y={FLOOR} s={0.7} k={1} />
          <Label x={750} y={620} t="HANDED IT" col={SAGE} size={50} s={pop(f, handed)} />
        </g>
        <g opacity={on(f, same, 6)}><Label x={CX} y={1170} t="THE SAME BOX" col={INK} size={40} /></g>
        <Glint f={f} at={part} x={CX} y={560} col={SUN} />
        <Glint f={f} at={nobody} x={CX + 200} y={700} col={WHITE} />
        <Glint f={f} at={expects} x={CX - 200} y={700} col={SUN} />
        <Glint f={f} at={test} x={CX + 140} y={600} col={BLUE} />
        <Glint f={f} at={simple} x={340} y={FLOOR - 180} col={WHITE} />
        <Glint f={f} at={already} x={660} y={FLOOR - 180} col={WHITE} />
      </g>}
      {/* # B) real-money bids: 78c vs 48c */}
      {B > 0.001 && <g opacity={B}>
        <rect x={120} y={1160} width={760} height={8} rx={4} fill={INK} />
        <rect x={200} y={1160 - bar(1, n78)} width={220} height={bar(1, n78)} rx={10} fill={BLUE} />
        <rect x={580} y={1160 - bar(0.48 / 0.78, n48)} width={220} height={bar(0.48 / 0.78, n48)} rx={10} fill={SAGE} />
        <g opacity={on(f, n78, 6)}><Label x={310} y={1160 - 560 - 50} t="78¢" col={BLUE} size={64} s={pop(f, n78)} /></g>
        <g opacity={on(f, n48, 6)}><Label x={690} y={1160 - 345 - 50} t="48¢" col={SAGE} size={64} s={pop(f, n48)} /></g>
        <g opacity={on(f, builders - 2, 6)}><Label x={310} y={1210} t="BUILDERS" col={INK} size={34} /></g>
        <g opacity={on(f, others16 - 2, 6)}><Label x={690} y={1210} t="OTHERS" col={INK} size={34} /></g>
        <g opacity={on(f, n63, 6)} transform={`translate(${CX} 480) scale(${0.8 * pop(f, n63)})`}><circle r={100} fill={RED} /><text y={26} textAnchor="middle" fill={WHITE} style={TXT(72)}>+63%</text></g>
        <g opacity={on(f, groups - 2, 6) * (1 - on(f, builders, 6))}>
          {[[310, BLUE], [690, SAGE]].map(([x, col], k) => <g key={k} transform={`translate(${x} ${lerp(1100, 900, on(f, bid + k * 4, 12))})`}><rect x={-6} y={0} width={12} height={160} fill={INK2} /><circle r={60} fill={col as string} /><text y={18} textAnchor="middle" fill={WHITE} style={TXT(52)}>$</text></g>)}
        </g>
        <Glint f={f} at={exact} x={310} y={640} col={SUN} />
        <Glint f={f} at={same16} x={690} y={840} col={SUN} />
        <Glint f={f} at={real} x={CX} y={760} col={SUN} />
        <Glint f={f} at={money} x={CX + 200} y={800} col={SUN} />
      </g>}
      {/* # C) the IKEA effect */}
      {Cc > 0.001 && <g opacity={Cc}>
        <SBox x={CX} y={FLOOR} s={1.3} k={1} />
        <Heart x={CX} y={760} s={2.2 * pop(f, value - 4) * (1 + 0.05 * Math.sin(f / 4))} o={on(f, value - 4, 6)} />
        <g opacity={on(f, called, 6)}><Label x={CX} y={540} t="THE IKEA EFFECT" col={BLUE} size={64} s={pop(f, effect)} /></g>
        <g opacity={on(f, made, 6)}><Label x={CX} y={1060} t="WE VALUE WHAT WE MAKE" col={RED} size={46} s={pop(f, ourselves)} /></g>
      </g>}
      {/* # D) only if you finish */}
      {D > 0.001 && <g opacity={D}>
        <SBox x={CX} y={FLOOR} s={1.3} k={lerp(1, 0.55, broke)} broken={broke} />
        <Heart x={CX} y={760} s={2.2} o={1 - on(f, disappeared - 4, 14)} />
        <g opacity={on(f, love, 6)}><path d={`M${CX} 690 L${CX - 20} 740 L${CX + 14} 780 L${CX - 6} 830`} fill="none" stroke={WHITE} strokeWidth={10} strokeLinecap="round" /></g>
        <g opacity={on(f, finish - 2, 6)}><Label x={CX} y={540} t="ONLY IF YOU FINISH" col={SUN} tc={INK} size={56} s={pop(f, finish - 2)} /></g>
        <g opacity={on(f, complete, 6)}><Label x={CX} y={1060} t="UNFINISHED = NO EXTRA LOVE" col={INK} size={40} s={pop(f, complete)} /></g>
      </g>}
      <Vig id="ik-eff" k={0.15} />
      <Headline f={f} lines={[[s13, 'STEP 3: THE SURPRISE', BLUE2, 104], [c('s15'), 'THEN THEY BID', INK, 116], [c('s17'), 'A NAME FOR IT', INK, 116], [c('s18'), 'ONE CATCH', RED, 120]]} />
    </g>
  )
}
const STEELISH = '#AEB6C2'

export const IK_EFFECT = makePiece('ik-effect', 'Step three in the bright Scandi home: a STUDY · 2012 clipboard, then a dashed split, on the left a person builds a small cardboard storage box (BUILT IT) and on the right a person is handed the same box already built (HANDED IT, THE SAME BOX); both raise bidding paddles and two bars grow, BUILDERS 78¢ in blue and OTHERS 48¢ in sage, with a red +63% badge (SAME BOX); a big red heart grows over the built box (THE IKEA EFFECT, WE VALUE WHAT WE MAKE); last a half-built box falls apart, the heart cracks and fades (ONLY IF YOU FINISH, UNFINISHED = NO EXTRA LOVE).', {
  canvas: 'tall', mood: 'light', Component: Effect,
  beats: ["s13", "s13:part", "s13:nobody", "s13:expects", "s14:researchers", "s14:test", "s14:built", "s14:simple", "s14:storage", "s14:others", "s14:handed", "s14:same", "s14:already", "s15:groups", "s15:bid", "s15:real", "s15:money", "s16:builders", "s16:78", "s16:others", "s16:48", "s16:63", "s16:exact", "s16:same", "s17:called", "s17:effect", "s17:value", "s17:made", "s17:ourselves", "s18:finish", "s18:couldn't", "s18:complete", "s18:love", "s18:disappeared", "s15", "s17", "s18"],
  sfx: [['s14:built', 'tick', 0.2], ['s15:bid', 'pop', 0.15], ['s16:78', 'ding', 0.2], ['s16:63', 'pop', 0.25], ['s17:effect', 'chime', 0.2], ['s18:couldn\'t', 'crack', 0.25]] })
