// ============================================================
// COVER — "Payday to Broke - How to Break Free" (extended Payday Short, 2026-12-05)
// Owner: old cover "not good enough"; thumbnails must make people NEED the answer
// (refs: "WHY BILLIONAIRES NEVER SELL", "YOUR FREE TRIAL ISN'T FREE").
// MIX style: our hero jumps free as the red PAYDAY → BILLS → BROKE ring SHATTERS round
// him; cash flies in from the income streams in the video (COURSE, E-BOOK, TEMPLATES,
// YOUTUBE); a bank card shows the turnaround ($0 → $15,000, both from the video).
// Hook headline: "BROKE BY DAY 3? HERE'S THE WAY OUT" — the question everyone with a
// salary feels, the answer only in the video.
// Light mint/sky background (the video ends happy). Palette white-lime (palcheck 58, not RECENT).
// ============================================================
import React from 'react'
import { Glow } from '../kit'
import { Bg, Sign, Bill, INK, type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person, Ground } from './shorts1117'

const BB = (x: number, y: number, t: string, size: number, fill: string, r = 0) =>
  <text x={x} y={y} textAnchor="middle" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ font: `400 ${size}px "Bebas Neue"`, letterSpacing: 2 }} fill={fill}>{t}</text>

// # the paycheck ring breaking apart — owner 2026-12-05: "arrows not neat and tidy" →
// # 4 IDENTICAL arrow pieces (a clean cycle), evenly spaced, all pushed out the same distance, no random spin;
// # labels sit level; the same small crack marks in every gap.
const RING = { x: 540, y: 1120, r: 300, sx: 1.18 } // # sx: ring drawn a little wider than tall so the lower pieces clear your legs
const N = 4, PUSH = 46, THICK = 0.16                      // # pieces, outward push (px), band thickness (of r)
const WORDS: Record<number, string> = { 0: 'PAYDAY', 1: 'BILLS', 2: 'BROKE' } // # clockwise from top-right; the 4th arrow leads back to PAYDAY
const Shatter: React.FC = () => {
  const slot = (Math.PI * 2) / N, arc = slot * 0.6            // # each piece covers 60% of its slot
  const R = RING.r, ro = R * (1 + THICK / 2), ri = R * (1 - THICK / 2)
  return <g strokeLinejoin="round">
    {Array.from({ length: N }, (_, i) => {
      const am = -Math.PI / 2 + (i + 0.5) * slot              // # piece centre angle (gaps at top + bottom, so no piece under the feet)
      const a0 = am - arc / 2, a1 = am + arc / 2, tip = a1 + 0.16
      const ox = RING.x + Math.cos(am) * PUSH * RING.sx, oy = RING.y + Math.sin(am) * PUSH
      const p = (a: number, r: number) => `${(ox + Math.cos(a) * r * RING.sx).toFixed(1)} ${(oy + Math.sin(a) * r).toFixed(1)}`
      const body = `M${p(a0, ro)} A${ro * RING.sx} ${ro} 0 0 1 ${p(a1, ro)} L${p(a1, R * (1 + THICK * 1.25))} L${p(tip, R)} L${p(a1, R * (1 - THICK * 1.25))} L${p(a1, ri)} A${ri * RING.sx} ${ri} 0 0 0 ${p(a0, ri)} Z`
      return <g key={i}>
        <path d={body} fill="#FF3B3B" stroke={INK} strokeWidth={8} />
        <path d={`M${p(a0 + 0.06, R * 1.03)} A${R * 1.03 * RING.sx} ${R * 1.03} 0 0 1 ${p(a1 - 0.04, R * 1.03)}`} fill="none" stroke="#FF8A7A" strokeWidth={7} strokeLinecap="round" />
        {WORDS[i] && (() => { const w = WORDS[i].length * 30 + 48, lx = ox + Math.cos(am) * R * RING.sx, ly = oy + Math.sin(am) * R; return <g transform={`translate(${lx} ${ly})`}>
          <rect x={-w / 2} y={-34} width={w} height={68} rx={14} fill="#1A1424" stroke="#FF3B3B" strokeWidth={6} />
          {BB(0, 22, WORDS[i], 58, '#FFFFFF')}
        </g> })()}
      </g>
    })}
  </g>
}

const PAYFREE = pair3('Payday to Broke - How to Break Free', 'pd-free', 'Hero jumps for joy in the middle as the red PAYDAY → BILLS → BROKE paycheck ring shatters around him; cash flies in from COURSE / E-BOOK / TEMPLATES / YOUTUBE tags; bank card $0 → $15,000. Hook: "BROKE BY DAY 3? HERE\'S THE WAY OUT".', () => (
  <g>
    <Bg c="tall" id="pdf" top="#BFE8F5" bottom="#E4F7E8" spot={{ x: 540, color: '#FFFFFF', o: 0.45 }} vig={0.2} />
    {/* # sun burst behind the hero */}
    <g opacity={0.5}>{Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2; return <path key={k} d={`M540 1170 L${540 + Math.cos(a - 0.09) * 1200} ${1170 + Math.sin(a - 0.09) * 1200} L${540 + Math.cos(a + 0.09) * 1200} ${1170 + Math.sin(a + 0.09) * 1200} Z`} fill="#FFFFFF" /> })}</g>
    <Ground y={1560} c="#7CC98A" />
    <Glow id="pdfg" x={540} y={1170} r={340} color="#FFF6C8" opacity={0.75} />

    {/* # income streams on the ground row, cash flying up from them to the hero */}
    {[['COURSE', 140, 200, '#7A3FC8'], ['E-BOOK', 370, 200, '#E07A12'], ['TEMPLATES', 630, 260, '#1C8FC8'], ['YOUTUBE', 900, 220, '#D92B2B']].map(([t, x, w, c], k) =>
      <Sign key={t as string} x={x as number} y={1628} w={w as number} h={70} bg="#FFFFFF" t={t as string} fg={c as string} size={46} r={k % 2 ? 3 : -3} />)}
    {[[150, 1500, -18], [930, 1500, 18]].map(([x, y, r], k) => <Bill key={k} x={x} y={y} r={r} s={0.5} />)}

    {/* # the ring breaking + our hero jumping free */}
    <Shatter />
    <Person who="hero" pose="jump" face="smiling" x={540} y={1530} head={112} />

    {/* # the turnaround, from the video */}
    <g transform="rotate(-3 540 640)">
      <rect x={290} y={575} width={500} height={120} rx={22} fill="#14101C" stroke={INK} strokeWidth={8} />
      {BB(372, 663, '$0', 80, '#FF5A4E')}{BB(455, 659, '→', 70, '#FFFFFF')}{BB(635, 663, '$15,000', 80, '#57D27A')}
    </g>

    <Head p="white-lime" lines={[{ t: 'BROKE BY DAY 3?', size: 132 }, { t: "HERE'S THE WAY OUT", size: 112 }]} x={540} y={300} />
  </g>
))

export const PAYDAYFREE1205: V2[] = [...PAYFREE]
