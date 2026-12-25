// ---------------------------------------------------------------- s76–s79: back to your $1,000 — splits and today's value
// A) s76     a rising lime price line on paper with your jar on its tip, filling as it climbs.
// B) s77–s78 one share certificate splits again and again on the words: ×2 ×2 ×2 ×1.5 ×4 ×10 → a block of 480 tiny
//            shares; then 83 of those blocks line up into one big wall: ≈ 40,000 SHARES.
// C) s79     a price tag ≈ $174 A SHARE stamps onto the wall; the wall pours into your jar: ≈ $7 MILLION, glowing.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Jar, Line, Mark, Room, Share, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  profits76: 's76:profits', pushed76: 's76:pushed', price76: 's76:price', thousand76: 's76:thousand',
  split77: 's77:split', six77: 's77:six', eightythree77: 's77:eightythree', became77: 's77:became', eighty77: 's77:eighty',
  forty78: 's78:forty', shares78: 's78:shares',
  seventyfour79: 's79:seventyfour', share79: 's79:share', november79: 's79:november', seven79: 's79:seven', million79: 's79:million',
}
const Split: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s77') - 4, BC = c('s79') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = fadeIn(f, BC)
  const PTS: [number, number][] = [[200, 860], [500, 840], [800, 780], [1100, 640], [1400, 430], [1650, 380]]
  const rise = span(f, t.profits76 - 4, t.thousand76 + 10)
  const n = (PTS.length - 1) * rise, i = Math.min(PTS.length - 2, Math.floor(n)), u = n - i
  const tip = [lerp(PTS[i][0], PTS[i + 1][0], u), lerp(PTS[i][1], PTS[i + 1][1], u)]
  const steps = [2, 2, 2, 1.5, 4, 10]
  const k = Math.min(6, Math.floor(span(f, t.split77, t.eighty77 + 4) * 6.999))
  const count = steps.slice(0, k).reduce((a, b) => a * b, 1)
  const wall = easeInOut(span(f, t.forty78 - 8, t.shares78 + 8))
  const pour = easeInOut(span(f, t.seven79 - 6, t.million79 + 8))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) profits push the price up ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room />
        <Line pts={PTS} p={rise} color={X.limeD} w={12} />
        <Jar x={tip[0]} y={tip[1] - 24} s={0.55} fill={0.2 + rise * 0.8} glow={rise * 0.5} />
        <Tag x={500} y={420} text="PROFITS ↑ → SHARE PRICE ↑" size={44} bg={X.ink} o={on(f, t.pushed76, 8)} />
      </g>}

      {/* ---------------- B) six splits, then 40,000 shares ---------------- */}
      {B > 0 && <g opacity={B}>
        <Room />
        <g opacity={1 - wall}>
          {count === 1 ? <Share x={960} y={560} s={1.6} /> : <g>{Array.from({ length: Math.min(480, count) }, (_, j) => { const cols = count >= 96 ? 24 : count >= 16 ? 8 : 4, cw = 760 / cols, ch = cw * 0.64
            return <rect key={j} x={580 + (j % cols) * cw} y={300 + Math.floor(j / cols) * ch} width={cw - 4} height={ch - 4} rx={3} fill="#FFF9E8" stroke={X.limeD} strokeWidth={count > 100 ? 1 : 3} /> })}</g>}
          <Tag x={1600} y={420} text={`${steps.slice(0, k).map((s) => '×' + s).join(' ') || 'ONE SHARE'}`} size={40} bg={X.ink} o={on(f, t.split77 - 2, 8)} />
          <Tag x={1600} y={520} text={`= ${count} SHARES`} size={52} bg={X.limeD} o={on(f, t.split77 + 6, 8)} />
          <Tag x={300} y={420} text="EACH OF YOUR 83" size={40} bg={X.inkL} o={on(f, t.eightythree77, 8)} />
        </g>
        <g opacity={wall}>
          {Array.from({ length: 83 }, (_, j) => <rect key={j} x={330 + (j % 14) * 92} y={300 + Math.floor(j / 14) * 92} width={84} height={84} rx={6} fill="#FFF9E8" stroke={X.limeD} strokeWidth={3} opacity={on(f, t.forty78 - 8 + (j % 14), 6)} />)}
          <Tag x={960} y={920} text="83 × 480 ≈ 40,000 SHARES" size={56} bg={X.limeD} o={on(f, t.forty78, 8)} />
        </g>
      </g>}

      {/* ---------------- C) × $174 = your jar today ---------------- */}
      {C > 0 && <g opacity={C}>
        <Room />
        <g opacity={1 - pour}>
          {Array.from({ length: 83 }, (_, j) => <rect key={j} x={180 + (j % 14) * 60} y={360 + Math.floor(j / 14) * 60} width={54} height={54} rx={5} fill="#FFF9E8" stroke={X.limeD} strokeWidth={3} />)}
          <g transform="translate(560 300) rotate(-5)" opacity={on(f, t.seventyfour79 - 2, 8)}><rect x={-200} y={-50} width={400} height={100} rx={14} fill={X.butter} stroke={X.butterD} strokeWidth={5} /><text y={22} textAnchor="middle" fill={X.charD} style={BB(56)}>≈ $174 A SHARE</text></g>
          <Tag x={560} y={800} text="NOVEMBER 11, 2026" size={38} bg={X.ink} o={on(f, t.november79, 8)} />
        </g>
        <Person f={f} who="investor" beats={[[0, 'idle', 'thinking'], [t.seven79, 'celebrate', 'shocked'], [t.million79 + 10, 'confident', 'smiling']]} x={1060} y={1060} s={0.8} />
        <Jar x={1480} y={G} s={lerp(0.9, 1.3, pour)} fill={pour} glow={pour} label={pour > 0.4 ? '≈ $7 MILLION' : '$1,000'} />
      </g>}

      <Headline f={f} lines={[[c('s76'), 'BACK TO YOUR $1,000', X.ink, 110], [t.six77, 'SIX SHARE SPLITS', X.ink, 110], [c('s79'), 'TODAY', X.ink, 120]]} />
      <Mark f={f} at={(EXTRA['gx-split'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_SPLIT = makePiece('gx-split', 'Your $1,000 today: profits push the share price line up with your jar on its tip; one share certificate splits again and again (×2 ×2 ×2 ×1.5 ×4 ×10 = 480 shares), then 83 of those blocks form one wall, 83 × 480 ≈ 40,000 SHARES; a ≈ $174 A SHARE tag (November 11, 2026) stamps onto the wall, which pours into your glowing jar: ≈ $7 MILLION, and you celebrate', {
  mood: 'light', Component: Split, beats: [...Object.values(K), ...(EXTRA['gx-split'] ?? [])],
  sfx: [['s79:million', 'riser', 0.06]] })
