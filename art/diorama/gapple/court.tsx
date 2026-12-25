// ---------------------------------------------------------------- s18–s21: step three — is that even allowed?
// A) a deep plum courthouse: columns and a pediment rise; a US GOVERNMENT pill leads the little GOOGLE tower in; the
//    judge appears behind the bench, the gavel strikes on "ruled" and a coral MONOPOLIST stamp lands on the tower; a
//    stack of DEFAULT DEALS contracts slides under the tower and lifts it ("helped keep it on top"). B) 2025: the gavel
//    again — then the coin cable from GOOGLE to APPLE starts flowing again, a mint ALLOWED tick. C) a big contract: the
//    word EXCLUSIVE on it gets crossed out, a 1 YEAR calendar clips on, and after it a fresh contract slides in — one year
//    at a time.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { NightWorld, Vig, Headline, Pill, GTower, APavilion, Bench, Contract, Coin, Glint, win, flyTo, CX, FLOOR, WHITE, COBALT, HONEY, LILAC, INKD, MINT, CORAL, PLUM, TXT } from './kit'

const Court: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), allowed = c('s18:allowed')
  const gov = c('s19:government'), took = c('s19:took'), court = c('s19:court'), federal = c('s19:federal'), judge = c('s19:judge'), ruled = c('s19:ruled'), mono = c('s19:monopolist'), def = c('s19:default'), deals = c('s19:deals'), helped = c('s19:helped'), top = c('s19:top')
  const s20 = c('s20'), judge20 = c('s20:judge'), decided = c('s20:decided'), keep = c('s20:keep'), paying = c('s20:paying'), spot = c('s20:spot')
  const s21 = c('s21'), limits = c('s21:limits'), no = c('s21:no'), exclusive = c('s21:exclusive'), contract = c('s21:contract'), year = c('s21:year'), time = c('s21:time')

  const A = win(f, s18 - 2, s20 - 2), B = win(f, s20 - 2, s21 - 2), Cc = on(f, s21 - 2, 8)
  const judgeB: Beat[] = [[judge - 6, 'idle', 'neutral'], [ruled, 'point', 'angry'], [top, 'armsCrossed', 'neutral']]
  const judge2: Beat[] = [[s20 - 2, 'idle', 'neutral'], [decided, 'explain', 'neutral'], [keep, 'thumbsUp', 'smiling']]
  const gx = lerp(-120, 190, on(f, took, 24)), lift = lerp(0, -70, on(f, helped, 14))
  const hit = (a: number) => (f >= a - 6 && f < a + 10 ? Math.sin((Math.PI * (f - a + 6)) / 16) : 0)
  const coin = (k: number) => { const t0 = paying + k * 8, [x, y, t] = flyTo(f, t0, [280, FLOOR - 470], [760, FLOOR - 220], 22, 140); return f >= t0 && t < 1 ? { x, y } : null }
  return (
    <g>
      <NightWorld f={f} id="ga-court" />
      {/* # A) the court case */}
      {A > 0.001 && <g opacity={A}>
        <g opacity={on(f, court - 6, 10)}>
          <Bench x={640} y={FLOOR} s={0.72 * pop(f, court - 6)} hit={hit(ruled)} />
          <Person f={f} who="owner" beats={judgeB} x={640} y={FLOOR - 70} s={0.5} o={on(f, judge - 6, 8)} />
          <rect x={640 - 230} y={FLOOR - 163} width={460} height={163} rx={8} fill="#7A4E2D" />
          <rect x={640 - 216} y={FLOOR - 148} width={432} height={22} rx={5} fill="#94603A" />
          <text x={640} y={FLOOR - 60} textAnchor="middle" fill="#F5E3C8" style={TXT(44, 4)}>{f >= federal ? 'FEDERAL COURT' : 'COURT'}</text>
        </g>
        <g opacity={on(f, s18, 6) * (1 - on(f, court - 6, 8))}><text x={CX} y={820} textAnchor="middle" fill={LILAC} style={TXT(260)}>?</text></g>
        <g transform={`translate(${gx} ${lift})`} opacity={on(f, gov - 4, 6)}>
          {/* # DEFAULT DEALS contracts slide under the tower */}
          {[0, 1, 2].map((k) => <g key={k} opacity={on(f, deals + k * 3, 6)}><rect x={-110} y={FLOOR - 24 - k * 26 + 70 - 70} width={220} height={24} rx={4} fill={WHITE} stroke={INKD} strokeWidth={3} /></g>)}
          <GTower x={0} y={FLOOR} s={0.75} stamp={on(f, mono, 6)} />
        </g>
        <g opacity={on(f, gov, 6) * (1 - on(f, judge, 8))}><Pill x={320} y={600} t="US GOVERNMENT" col={PLUM} size={46} s={pop(f, gov)} /></g>
        <g opacity={on(f, deals, 6)}><Pill x={260} y={600} t="DEFAULT DEALS" col={HONEY} tc={INKD} size={44} s={pop(f, deals)} /></g>
        <Glint f={f} at={allowed} x={700} y={520} col={LILAC} />
        <Glint f={f} at={def} x={200} y={FLOOR - 40} col={HONEY} />
      </g>}
      {/* # B) 2025 — keep paying, coins flow again */}
      {B > 0.001 && <g opacity={B}>
        <GTower x={250} y={FLOOR} s={0.7} />
        <APavilion x={780} y={FLOOR} s={0.7} />
        <path d="M280 770 Q520 620 760 1020" fill="none" stroke={HONEY} strokeWidth={5} strokeDasharray="14 10" opacity={on(f, keep, 8)} />
        {Array.from({ length: 8 }, (_, k) => { const p = coin(k); return p ? <Coin key={k} x={p.x} y={p.y} s={0.6} /> : null })}
        <Person f={f} who="owner" beats={judge2} x={CX} y={FLOOR + 30} s={0.42} />
        <g opacity={on(f, judge20 - 4, 6)} transform={`translate(${CX} 560) rotate(${-30 + 40 * hit(decided)})`}>
          <rect x={-6} y={-6} width={120} height={16} rx={8} fill="#5A3820" /><rect x={100} y={-28} width={44} height={60} rx={10} fill="#5A3820" />
        </g>
        <g opacity={on(f, keep, 6)} transform={`translate(${CX} 760) scale(${pop(f, keep)})`}><circle r={70} fill={MINT} /><path d="M-32 0 L-8 24 L34 -24" fill="none" stroke={WHITE} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>
        <g opacity={on(f, spot, 6)}><Pill x={CX} y={890} t="PAYMENTS ALLOWED" col={MINT} tc={INKD} size={44} /></g>
      </g>}
      {/* # C) new limits */}
      {Cc > 0.001 && <g opacity={Cc}>
        <g transform={`translate(${lerp(0, -900, on(f, time, 16))} 0)`}>
          <Contract x={CX} y={760} s={1.25 * pop(f, s21 - 2)} title="DEFAULT DEAL" lines={4} />
          <g opacity={on(f, exclusive - 4, 6)} transform="translate(500 700)">
            <rect x={-150} y={-36} width={300} height={72} rx={10} fill={HONEY} /><text y={18} textAnchor="middle" fill={INKD} style={TXT(52, 3)}>EXCLUSIVE</text>
            <line x1={-170} y1={0} x2={lerp(-170, 170, on(f, exclusive + 4, 10))} y2={0} stroke={CORAL} strokeWidth={14} strokeLinecap="round" />
          </g>
          <g opacity={on(f, year - 4, 6)} transform={`translate(690 1000) rotate(8) scale(${pop(f, year - 4)})`}>
            <rect x={-80} y={-70} width={160} height={150} rx={14} fill={WHITE} stroke="#D8CDB6" strokeWidth={4} />
            <rect x={-80} y={-70} width={160} height={42} rx={14} fill={CORAL} />
            <text y={50} textAnchor="middle" fill={INKD} style={TXT(70)}>1 YEAR</text>
          </g>
        </g>
        <g transform={`translate(${lerp(900, 0, on(f, time, 16))} 0)`} opacity={on(f, time - 2, 4)}>
          <Contract x={CX} y={760} s={1.25} title="NEXT YEAR" lines={4} />
        </g>
        <Glint f={f} at={limits} x={300} y={520} col={HONEY} />
        <Glint f={f} at={no} x={720} y={760} col={CORAL} />
        <Glint f={f} at={contract} x={340} y={980} col={WHITE} />
      </g>}
      <Vig id="ga-court" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s18, 'STEP 3', LILAC, 120], [allowed, 'IS IT ALLOWED?', WHITE, 110], [mono, '2024: MONOPOLIST', CORAL, 100], [s20, '2025: KEEP PAYING', MINT, 100], [s21, 'NEW LIMITS', WHITE, 116]]} />
    </g>
  )
}

export const GA_COURT = makePiece('ga-court', 'Step three in a plum night courthouse: a lilac question mark gives way to pale columns, a pediment and a wooden FEDERAL COURT bench; a US GOVERNMENT pill leads the small cobalt GOOGLE tower in, the judge behind the bench points as the gavel strikes and a coral MONOPOLIST stamp lands on the tower, then three DEFAULT DEALS contracts slide under it and lift it; next the GOOGLE tower and APPLE pavilion with the judge between them giving a thumbs up, the coin cable flowing again and a mint tick (PAYMENTS ALLOWED); last a big DEFAULT DEAL contract whose gold EXCLUSIVE label is struck through, a 1 YEAR calendar clipped on, then it slides away and a NEXT YEAR contract slides in.', {
  canvas: 'tall', mood: 'dark', Component: Court,
  beats: ["s18", "s18:allowed", "s19:government", "s19:took", "s19:court", "s19:federal", "s19:judge", "s19:ruled", "s19:monopolist", "s19:default", "s19:deals", "s19:helped", "s19:top", "s20", "s20:judge", "s20:decided", "s20:keep", "s20:paying", "s20:spot", "s21", "s21:limits", "s21:no", "s21:exclusive", "s21:contract", "s21:year", "s21:time"],
  sfx: [['s19:ruled', 'thud', 0.3], ['s19:monopolist', 'pop', 0.2], ['s20:keep', 'pop', 0.2], ['s21:exclusive', 'whoosh', 0.15], ['s21:time', 'whoosh', 0.15]] })
