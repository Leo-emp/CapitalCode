// ---------------------------------------------------------------- s20–s24: the paper at auction — and the lesson.
// A) a brown dusk with an amber spotlight: the rust-curtained easel from the opening; the curtain lifts to show the
//    agreement; a walnut auction podium, the gavel strikes on "sold", three bidding paddles pop up: $1.59 MILLION.
// B) one tiny coin stack labelled $2,300 beside a wall of 700 tiny stacks filling the frame (nearly 700 times).
// C) Wayne, calm, smiling, with a thought cloud: THE BEST CHOICE WITH WHAT HE KNEW. D) a balance: NEVER SELL crossed out;
//    a heavy RISK YOU CARRY weight drops in one pan and lifts THE DEAL YOU TAKE in the other. E) the loop: the agreement
//    with its $800 tag and the 10% OF APPLE label, exactly as in the opening.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Shop, Dusk, Vig, Headline, Tag, Agreement, Podium, Stack, Cross, Glint, win, CX, FLOOR, WHITE, MUSTARD, MUSTARD2, RUST, TEAL, INK, CREAM, WALNUT, WALNUT2, AMBER, RED, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), paper = c('s20:paper'), agreement = c('s20:agreement'), typed = c('s20:typed'), sold = c('s20:sold'), auction = c('s20:auction'), m159 = c('s20:159')
  const nearly = c('s21:nearly'), n700 = c('s21:700'), times = c('s21:times'), got = c('s21:got'), share = c('s21:share')
  const wayne = c('s22:wayne'), said = c('s22:said'), best = c('s22:best'), choice = c('s22:choice'), knew = c('s22:knew'), time = c('s22:time')
  const lesson = c('s23:lesson'), never = c('s23:never'), sell = c('s23:sell'), risk = c('s23:risk'), carry = c('s23:carry'), decides = c('s23:decides'), deal = c('s23:deal'), take = c('s23:take')
  const ronald = c('s24:ronald'), risk24 = c('s24:risk'), worth = c('s24:worth'), n800 = c('s24:800'), n10 = c('s24:10'), apple = c('s24:apple')

  const A = win(f, s20 - 2, nearly - 4), B = win(f, nearly - 4, wayne - 4), Cc = win(f, wayne - 4, lesson - 2), D = win(f, lesson - 2, ronald - 6), E = on(f, ronald - 6, 8)
  const lift = on(f, paper, 18)
  const paddles: Beat[] = [[s20 - 2, 'idle', 'neutral'], [auction, 'holdUp', 'shocked']]
  const hit = f >= sold - 6 && f < sold + 10 ? Math.sin((Math.PI * (f - sold + 6)) / 16) : 0
  const calm: Beat[] = [[wayne - 4, 'relax', 'smiling'], [best, 'holdChest', 'smiling'], [time, 'nodA', 'smiling', 'nodB', 18]]
  const tilt = lerp(0, -16, on(f, carry, 16))
  const L = { x: CX - 250, y: 860 - Math.sin((tilt * Math.PI) / 180) * 250 }, R = { x: CX + 250, y: 860 + Math.sin((tilt * Math.PI) / 180) * 250 }
  const loopMe: Beat[] = [[ronald - 6, 'idle', 'neutral'], [worth, 'shrug', 'thinking'], [apple, 'point', 'smiling']]
  return (
    <g>
      <Dusk f={f} id="rw-end" spot={CX} />
      {(B > 0.001 || Cc > 0.001 || E > 0.001) && <g opacity={Math.max(B, Cc, E)}><Shop f={f} id="rw-end2" /></g>}
      {/* # A) the auction */}
      {A > 0.001 && <g opacity={A}>
        <g transform={`translate(640 ${FLOOR})`}>
          <line x1={-120} y1={0} x2={-40} y2={-640} stroke={WALNUT2} strokeWidth={14} /><line x1={120} y1={0} x2={40} y2={-640} stroke={WALNUT2} strokeWidth={14} />
          <Agreement x={0} y={-400} s={0.75} pie={1} />
          <path d={`M-190 ${-620 - lift * 330} Q0 ${-640 - lift * 330} 190 ${-620 - lift * 330} L180 ${-160 - lift * 460} Q0 ${-140 - lift * 460} -180 ${-160 - lift * 460} Z`} fill={RUST} opacity={1 - lift} />
        </g>
        <Podium x={220} y={FLOOR} s={0.85 * pop(f, sold - 10)} o={on(f, sold - 10, 6)} hit={hit} />
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, auction + k * 4, 6)}>
          <Person f={f} who={['investor', 'buyer', 'investorF'][k]} beats={paddles} x={[460, 640, 820][k]} y={FLOOR + 40} s={0.45} />
          <g transform={`translate(${[500, 680, 860][k]} ${lerp(1080, 960, on(f, auction + k * 4, 10))})`}><line x1={0} y1={0} x2={0} y2={80} stroke={WALNUT2} strokeWidth={8} /><circle r={36} fill={CREAM} stroke={WALNUT} strokeWidth={5} /><text y={14} textAnchor="middle" fill={INK} style={TXT(38)}>{k + 7}</text></g>
        </g>)}
        <g opacity={on(f, m159, 6)}><Tag x={640} y={480} t="$1.59 MILLION" col={MUSTARD} tc={INK} size={70} s={pop(f, m159)} /></g>
        <Glint f={f} at={agreement} x={640} y={FLOOR - 560} col={AMBER} />
        <Glint f={f} at={typed} x={560} y={FLOOR - 420} col={WHITE} />
      </g>}
      {/* # B) nearly 700 times */}
      {B > 0.001 && <g opacity={B}>
        <Stack x={160} y={FLOOR} n={3} s={0.7} />
        <g opacity={on(f, got, 6)}><Tag x={160} y={1090} t="$2,300" col={RUST} size={44} s={pop(f, got)} /></g>
        {Array.from({ length: 700 }, (_, i) => { const col = i % 25, row = Math.floor(i / 25), x = 330 + col * 24, y = 1180 - row * 24, t0 = n700 - 8 + row * 0.9
          return f >= t0 ? <circle key={i} cx={x} cy={y} r={9} fill={i % 3 ? MUSTARD : MUSTARD2} opacity={on(f, t0, 4)} /> : null })}
        <g opacity={on(f, times, 6)}><Tag x={630} y={460} t="≈ 700 × $2,300" col={MUSTARD} tc={INK} size={56} s={pop(f, times)} /></g>
        <Glint f={f} at={nearly} x={630} y={700} col={WHITE} />
        <Glint f={f} at={share} x={160} y={1000} col={MUSTARD} />
      </g>}
      {/* # C) the best choice with what he knew */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="owner" beats={calm} x={320} y={FLOOR} s={0.85} />
        <g opacity={on(f, said, 8)} transform={`translate(690 640) scale(${pop(f, said)})`}>
          {[[-150, 30, 110], [-30, -40, 130], [110, 10, 120], [20, 90, 110]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill={CREAM} stroke={WALNUT} strokeWidth={5} />)}
          {[[-150, 30, 104], [-30, -40, 124], [110, 10, 114], [20, 90, 104]].map(([x, y, r], k) => <circle key={`i${k}`} cx={x} cy={y} r={r} fill={CREAM} />)}
          <text y={-6} textAnchor="middle" fill={INK} style={TXT(54, 2)}>{f >= best ? 'BEST CHOICE' : '…'}</text>
          <text y={60} textAnchor="middle" fill={RUST} style={TXT(44, 2)} opacity={on(f, knew - 4, 6)}>WITH WHAT HE KNEW</text>
          <circle cx={-250} cy={240} r={22} fill={CREAM} stroke={WALNUT} strokeWidth={5} /><circle cx={-300} cy={300} r={14} fill={CREAM} stroke={WALNUT} strokeWidth={5} />
        </g>
        <Glint f={f} at={choice} x={690} y={520} col={MUSTARD} />
      </g>}
      {/* # D) the lesson: the risk you carry decides the deal you take */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={on(f, never - 2, 6) * (1 - on(f, risk, 8))} transform={`translate(${CX} 600) scale(${pop(f, never - 2)})`}>
          <rect x={-240} y={-70} width={480} height={140} rx={14} fill={CREAM} /><text y={30} textAnchor="middle" fill={INK} style={TXT(96, 6)}>NEVER SELL</text>
          <g opacity={on(f, sell + 6, 6)}><Cross x={0} y={0} s={1.2} /></g>
        </g>
        <g opacity={on(f, risk - 4, 8)}>
          <rect x={CX - 16} y={860} width={32} height={340} fill={MUSTARD2} />
          <path d={`M${CX - 140} ${FLOOR} L${CX + 140} ${FLOOR} L${CX + 80} ${FLOOR - 60} L${CX - 80} ${FLOOR - 60} Z`} fill={MUSTARD2} />
          <line x1={L.x} y1={L.y} x2={R.x} y2={R.y} stroke={MUSTARD} strokeWidth={22} strokeLinecap="round" />
          <circle cx={CX} cy={860} r={26} fill={MUSTARD} stroke={MUSTARD2} strokeWidth={6} />
          {[L, R].map((p, k) => <g key={k}><line x1={p.x - 80} y1={p.y + 160} x2={p.x} y2={p.y} stroke={AMBER} strokeWidth={4} /><line x1={p.x + 80} y1={p.y + 160} x2={p.x} y2={p.y} stroke={AMBER} strokeWidth={4} />
            <path d={`M${p.x - 130} ${p.y + 160} Q${p.x} ${p.y + 230} ${p.x + 130} ${p.y + 160} Z`} fill={MUSTARD} stroke={MUSTARD2} strokeWidth={5} /></g>)}
          <g opacity={on(f, carry - 4, 6)} transform={`translate(${R.x} ${lerp(R.y - 300, R.y + 100, on(f, carry - 4, 12))})`}>
            <path d="M-80 60 L-60 -40 L60 -40 L80 60 Z" fill={WALNUT} stroke={WALNUT2} strokeWidth={5} /><circle cy={-56} r={22} fill="none" stroke={WALNUT2} strokeWidth={8} />
            <text y={34} textAnchor="middle" fill={CREAM} style={TXT(40, 2)}>RISK</text>
          </g>
          <g opacity={on(f, carry, 6)}><Tag x={R.x} y={R.y + 300} t="THE RISK YOU CARRY" col={WALNUT} size={40} /></g>
          <g opacity={on(f, deal - 4, 6)} transform={`translate(${L.x} ${L.y + 120}) scale(${pop(f, deal - 4)})`}><rect x={-70} y={-40} width={140} height={80} rx={8} fill={CREAM} stroke={WALNUT} strokeWidth={4} /><text y={14} textAnchor="middle" fill={INK} style={TXT(40, 2)}>DEAL</text></g>
          <g opacity={on(f, take, 6)}><Tag x={L.x + 40} y={L.y - 70} t="THE DEAL YOU TAKE" col={RUST} size={40} s={pop(f, take)} /></g>
        </g>
        <Glint f={f} at={lesson} x={CX} y={500} col={AMBER} />
        <Glint f={f} at={decides} x={CX} y={840} col={WHITE} />
      </g>}
      {/* # E) the loop: $800 for 10% of Apple */}
      {E > 0.001 && <g opacity={E}>
        <Agreement x={620} y={760} r={-4} s={1.05 * pop(f, ronald - 6)} pie={1} price="$800" priceO={on(f, n800 - 2, 8)} f={f} />
        <Person f={f} who="investorF" beats={loopMe} x={200} y={FLOOR} s={0.8} />
        <g opacity={on(f, n10, 6)}><Tag x={620} y={1060} t="10% OF APPLE" col={MUSTARD} tc={INK} size={56} s={pop(f, n10)} /></g>
        <Glint f={f} at={risk24} x={420} y={560} col={MUSTARD} />
      </g>}
      <Vig id="rw-end" k={0.24} />
      <Headline f={f} ink={A > 0.5 || D > 0.5 ? CREAM : INK} lines={[[s20, 'AND THAT PAPER?', CREAM, 116], [sold, 'SOLD AT AUCTION', CREAM, 110], [nearly, 'NEARLY 700×', RUST, 130], [wayne, 'NO REGRETS?', INK, 120], [lesson, 'THE LESSON', CREAM, 120], [ronald, '$800 FOR 10%', INK, 120]]} />
    </g>
  )
}

export const RW_END = makePiece('rw-end', 'The paper at auction and the lesson: in a brown dusk spotlight the rust curtain lifts off the easel to show the agreement, a walnut LOT 1 podium gavel strikes and three bidders raise numbered paddles ($1.59 MILLION); back in the workshop one tiny $2,300 coin stack beside a wall of 700 mustard coins filling the frame (≈ 700 × $2,300); Wayne relaxed and smiling, hand on chest, beside a cream thought cloud BEST CHOICE WITH WHAT HE KNEW; in the dusk a NEVER SELL card gets a red cross and a brass balance tips as a walnut RISK weight drops into one pan (THE RISK YOU CARRY) and lifts THE DEAL YOU TAKE in the other; last the opening shot returns, the agreement with its $800 tag and 10% OF APPLE.', {
  canvas: 'tall', mood: 'light', Component: End,
  beats: ["s20", "s20:paper", "s20:agreement", "s20:typed", "s20:sold", "s20:auction", "s20:159", "s21:nearly", "s21:700", "s21:times", "s21:got", "s21:share", "s22:wayne", "s22:said", "s22:best", "s22:choice", "s22:knew", "s22:time", "s23:lesson", "s23:never", "s23:sell", "s23:risk", "s23:carry", "s23:decides", "s23:deal", "s23:take", "s24:ronald", "s24:risk", "s24:worth", "s24:800", "s24:10", "s24:apple"],
  sfx: [['s20:paper', 'whoosh', 0.2], ['s20:sold', 'thud', 0.3], ['s20:159', 'cash', 0.25], ['s21:700', 'riser', 0.15], ['s23:sell', 'thud', 0.2], ['s23:carry', 'thump', 0.25], ['s24:800', 'pop', 0.25]] })
