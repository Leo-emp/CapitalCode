// ---------------------------------------------------------------- s16–s17: Apple wasn't the only one — and why it pays off.
// A) the plum evening: the GOOGLE tower stands left; the APPLE pavilion sits right, then more receivers pop up beside it —
//    an other phone, a laptop with a browser, a browser window — and gold cable lines run from the tower to each, bars
//    riding them; a pile builds: $26 BILLION, 2021. B) a big brass balance: the left pan holds the $26B cost pile and
//    sinks; on "146" a far bigger pile lands in the right pan ($146B SEARCH ADS) and the beam tips hard the other way.
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { NightWorld, Vig, Headline, Pill, GTower, APavilion, GoldBar, BarPile, Glint, win, flyTo, CX, FLOOR, WHITE, COBALT, HONEY, HONEY2, LILAC, INKD, MINT, CORAL, TXT } from './kit'

// # a generic other phone (no brand), a laptop with a browser, a browser window — small receivers
const Recv: React.FC<{ kind: 0 | 1 | 2; x: number; y: number; s?: number; o?: number }> = ({ kind, x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={110} ry={14} fill="rgba(0,0,0,0.35)" />
    {kind === 0 && <g><rect x={-60} y={-230} width={120} height={230} rx={22} fill="#2A2F4F" stroke={LILAC} strokeWidth={5} /><rect x={-46} y={-210} width={92} height={180} rx={10} fill="#E9ECFF" /><rect x={-36} y={-190} width={72} height={22} rx={11} fill={WHITE} stroke={COBALT} strokeWidth={3} /></g>}
    {kind === 1 && <g><rect x={-110} y={-170} width={220} height={140} rx={12} fill="#2A2F4F" stroke={LILAC} strokeWidth={5} /><rect x={-96} y={-156} width={192} height={112} rx={6} fill="#E9ECFF" /><rect x={-70} y={-120} width={140} height={22} rx={11} fill={WHITE} stroke={COBALT} strokeWidth={3} /><path d="M-140 -26 L140 -26 L120 0 L-120 0 Z" fill="#454B73" /></g>}
    {kind === 2 && <g><rect x={-100} y={-200} width={200} height={170} rx={14} fill="#E9ECFF" stroke={LILAC} strokeWidth={5} /><rect x={-100} y={-200} width={200} height={34} rx={14} fill="#454B73" />{[0, 1, 2].map((k) => <circle key={k} cx={-80 + k * 20} cy={-183} r={6} fill={[CORAL, HONEY, MINT][k]} />)}<rect x={-70} y={-140} width={140} height={22} rx={11} fill={WHITE} stroke={COBALT} strokeWidth={3} /></g>}
  </g>
)

const Scale: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), only = c('s16:only'), one = c('s16:one'), paid = c('s16:paid'), n26 = c('s16:26'), total = c('s16:total'), def = c('s16:default'), phones = c('s16:phones'), browsers = c('s16:browsers')
  const more = c('s17b:more'), five = c('s17b:five'), times = c('s17b:times'), paidOut = c('s17b:paid'), out = c('s17b:out')
  const s17 = c('s17'), biggest = c('s17:biggest'), costs = c('s17:costs'), same = c('s17:same'), ads = c('s17:ads'), brought = c('s17:brought'), n146 = c('s17:146')

  const A = win(f, s16 - 2, s17 - 2), B = on(f, s17 - 2, 8)
  const recv: [number, number, number, 0 | 1 | 2 | 3][] = [[800, 1180, only - 4, 3], [620, 960, one, 0], [860, 860, phones, 1], [640, 700, browsers, 2]]
  const bars = (k: number) => { const r = recv[k % 4], t0 = paid + k * 6, [x, y, t] = flyTo(f, t0, [260, FLOOR - 620], [r[0], r[1] - 160], 22, 120); return f >= t0 && t < 1 && f >= r[2] ? { x, y } : null }
  // # the balance: beam angle; + = left side down
  const tilt = lerp(0, 9, on(f, costs, 16)) + lerp(0, -22, on(f, n146, 18))
  const L = { x: CX - 270, y: 820 + Math.sin((tilt * Math.PI) / 180) * 270 }, R = { x: CX + 270, y: 820 - Math.sin((tilt * Math.PI) / 180) * 270 }
  return (
    <g>
      <NightWorld f={f} id="ga-scale" />
      {A > 0.001 && <g opacity={A}>
        <GTower x={260} y={FLOOR} s={0.85 * pop(f, s16 - 2)} lit={on(f, paid, 40)} />
        {recv.map(([x, y, at, k], i) => <g key={i} opacity={on(f, at, 6)}>
          <path d={`M300 ${FLOOR - 620} Q${(300 + x) / 2} ${Math.min(y, FLOOR - 620) - 120} ${x} ${y - 160}`} fill="none" stroke={HONEY} strokeWidth={4} strokeDasharray="12 10" opacity={on(f, paid, 8)} />
          {k === 3 ? <APavilion x={x} y={y} s={0.5 * pop(f, at)} /> : <Recv kind={k as 0 | 1 | 2} x={x} y={y} s={0.85 * pop(f, at)} />}
        </g>)}
        {Array.from({ length: 16 }, (_, k) => { const p = bars(k); return p ? <GoldBar key={k} x={p.x} y={p.y} s={0.5} r={-10} /> : null })}
        <g opacity={on(f, n26, 6)}><Pill x={CX} y={480} t="$26 BILLION" col={HONEY} tc={INKD} size={72} s={pop(f, n26)} /></g>
        <g opacity={on(f, total, 6)}><Pill x={CX} y={590} t="2021 · ALL PARTNERS" col="#454B73" size={40} /></g>
        <Glint f={f} at={def} x={640} y={640} col={HONEY} />
      </g>}
      {B > 0.001 && <g opacity={B}>
        {/* # the balance */}
        <g transform={`scale(${pop(f, s17 - 2)})`} style={{ transformOrigin: `${CX}px 820px` }}>
          <rect x={CX - 18} y={820} width={36} height={360} fill={HONEY2} />
          <path d={`M${CX - 150} ${FLOOR} L${CX + 150} ${FLOOR} L${CX + 90} ${FLOOR - 70} L${CX - 90} ${FLOOR - 70} Z`} fill={HONEY2} />
          <line x1={L.x} y1={L.y} x2={R.x} y2={R.y} stroke={HONEY} strokeWidth={22} strokeLinecap="round" />
          <circle cx={CX} cy={820} r={28} fill={HONEY} stroke={HONEY2} strokeWidth={6} />
          {[L, R].map((p, k) => <g key={k}>
            <line x1={p.x - 90} y1={p.y + 210} x2={p.x} y2={p.y} stroke={LILAC} strokeWidth={4} /><line x1={p.x + 90} y1={p.y + 210} x2={p.x} y2={p.y} stroke={LILAC} strokeWidth={4} />
            <path d={`M${p.x - 140} ${p.y + 210} Q${p.x} ${p.y + 290} ${p.x + 140} ${p.y + 210} Z`} fill={HONEY} stroke={HONEY2} strokeWidth={5} />
          </g>)}
          <BarPile x={L.x} y={L.y + 214} n={3} s={0.45} o={on(f, biggest, 6)} />
          <g opacity={on(f, costs, 6)}><Pill x={L.x} y={L.y - 70} t="COST $26B" col={CORAL} size={44} s={pop(f, costs)} /></g>
          <g transform={`translate(0 ${lerp(-500, 0, on(f, n146 - 6, 12))})`} opacity={on(f, n146 - 8, 4)}><BarPile x={R.x} y={R.y + 214} n={15} s={0.45} /></g>
          <g opacity={on(f, n146, 6)}><Pill x={R.x - 20} y={R.y - 160} t="$146B SEARCH ADS" col={MINT} size={44} s={pop(f, n146)} /></g>
        </g>
        {/* # more than five times: five small cost piles pop in a row under the beam, one per word */}
        {[more, five, times, paidOut, out].map((at, k) => <g key={k} opacity={on(f, at, 5)} transform={`translate(${CX - 320 + k * 160} 570) scale(${0.95 * pop(f, at)})`}><rect x={-60} y={-60} width={120} height={60} rx={10} fill={CORAL} /><text y={-14} textAnchor="middle" fill={WHITE} style={TXT(44)}>26B</text></g>)}
        <g opacity={on(f, out, 6)}><Pill x={CX} y={420} t="5× WHAT IT PAID" col={MINT} tc={INKD} size={48} s={pop(f, out)} /></g>
        <Glint f={f} at={same} x={760} y={560} col={WHITE} />
        <Glint f={f} at={ads} x={300} y={560} col={HONEY} />
        <Glint f={f} at={brought} x={R.x} y={R.y + 120} col={MINT} />
      </g>}
      <Vig id="ga-scale" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s16, 'NOT ONLY APPLE', WHITE, 110], [s17, 'A HUGE COST…', CORAL, 110], [n146, '…FOR A BIGGER PRIZE', MINT, 100]]} />
    </g>
  )
}

export const GA_SCALE = makePiece('ga-scale', 'Apple was not the only one, on the plum evening: the cobalt GOOGLE tower on the left sends dashed gold cable lines with riding gold bars to the white APPLE pavilion and then to an other phone, a laptop with a browser and a browser window popping up beside it ($26 BILLION, 2021 ALL PARTNERS); then a big brass balance: the left pan holds a small COST $26B bar pile and sinks, until a far bigger pile drops into the right pan ($146B SEARCH ADS) and the beam tips hard to that side.', {
  canvas: 'tall', mood: 'dark', Component: Scale,
  beats: ["s16", "s16:only", "s16:one", "s16:paid", "s16:26", "s16:total", "s16:default", "s16:phones", "s16:browsers", "s17b:more", "s17b:five", "s17b:times", "s17b:paid", "s17b:out", "s17", "s17:biggest", "s17:costs", "s17:same", "s17:ads", "s17:brought", "s17:146"],
  sfx: [['s16:26', 'pop', 0.25], ['s17:146', 'thud', 0.25]] })
