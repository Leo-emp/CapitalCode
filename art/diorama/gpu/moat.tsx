// ---------------------------------------------------------------- s62–s67: why it's hard to replace, and who buys
// A) s62–s63  a CUDA slab in the middle; a crowd of developers at little laptops fills in around it (counter to
//             ≈ 6 MILLION), lime threads from their laptops to an Nvidia chip.
// B) s64      on the right a rival chip with a CHEAPER price tag; between them a tall stack of code papers: REWRITE.
// C) s65–s67  two giant buildings; a sales pie beside them — two slices (22% and 14%) slide out toward the buildings:
//             MORE THAN A THIRD; a pin drops on the pie: remember this.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Chip, Mark, Room, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  software62: 's62:software', reason62: 's62:reason', replace62: 's62:replace',
  six63: 's63:six', developers63: 's63:developers', programs63: 's63:programs', nvidia63: 's63:nvidia',
  rival64: 's64:rival', cheaper64: 's64:cheaper', rewriting64: 's64:rewriting', work64: 's64:work',
  buys65: 's65:buys', giant65: 's65:giant', data65: 's65:data',
  two66: 's66:two', customers66: 's66:customers', third66: 's66:third', sales66: 's66:sales',
  remember67: 's67:remember', later67: 's67:later',
}
const slice = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.cos(a - Math.PI / 2), cy + r * Math.sin(a - Math.PI / 2)]
  const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z`
}

const Moat: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s65') - 4
  const A = scene(f, -20, AB), B = fadeIn(f, AB)
  const crowd = span(f, t.six63 - 6, t.programs63 + 10)
  const rival = on(f, t.rival64 - 4, 10)
  const papers = Math.floor(lerp(0, 16, span(f, t.rewriting64 - 2, t.work64 + 8)))
  const out = easeInOut(span(f, t.customers66 - 2, t.third66 + 6))
  const TAU = Math.PI * 2
  return (
    <g>
      <XDefs />
      {/* ---------------- A+B) the CUDA crowd and the rival ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room />
        <g transform={`translate(${-260 * rival} 0)`}>
          <rect x={760} y={360} width={400} height={120} rx={16} fill={X.limeD} /><text x={960} y={440} textAnchor="middle" fill="#fff" style={BB(64, 6)}>CUDA</text>
          <Chip x={960} y={720} s={0.42} lit={1} />
          {Array.from({ length: 24 }, (_, k) => { const ring = Math.floor(k / 12), a = (k % 12) / 12 * Math.PI * 2, x = 960 + Math.cos(a) * (430 + ring * 170) * (1 - rival * 0.25), y = 720 + Math.sin(a) * (130 + ring * 60)
            const o = k / 24 < crowd ? 1 : 0
            return o > 0 && <g key={k}>
              <line x1={x} y1={y - 40} x2={960} y2={720} stroke={X.lime} strokeWidth={3} opacity={0.35 * on(f, t.programs63, 10)} />
              <Mini look={['worker', 'buyer', 'owner', 'hero', 'investor'][k % 5]} x={x} y={y + 50} scale={0.55} frame={f} seed={k + 80} mood="happy" />
              <rect x={x - 22} y={y + 8} width={44} height={26} rx={4} fill={X.char} /></g> })}
          <Tag x={960} y={1035} text="≈ 6 MILLION DEVELOPERS" size={46} bg={X.ink} o={on(f, t.developers63, 8)} />
        </g>
        <g opacity={rival}>
          <Chip x={1640} y={600} s={0.6} lit={0} />
          <g transform="translate(1640 400) rotate(6)"><rect x={-120} y={-40} width={240} height={80} rx={12} fill={X.butter} stroke={X.butterD} strokeWidth={4} /><text y={16} textAnchor="middle" fill={X.charD} style={BB(46)}>CHEAPER?</text></g>
          {Array.from({ length: papers }, (_, k) => <rect key={k} x={1240 + (k % 2) * 6} y={G - 20 - k * 26} width={150} height={22} rx={3} fill="#fff" stroke={X.paperDD} strokeWidth={3} />)}
          <Tag x={1320} y={G - 40 - papers * 26 - 30} text="REWRITE" size={40} bg={X.coral} o={on(f, t.rewriting64, 8)} />
        </g>
      </g>}

      {/* ---------------- C) two customers, a third of sales ---------------- */}
      {B > 0 && <g opacity={B}>
        <rect width={1920} height={G} fill="url(#gx-sky)" /><rect y={G} width={1920} height={180} fill="#B9A57E" />
        {[[300, 300, 620, '#8FB3CC'], [1620, 300, 560, '#C9B6D9']].map(([x, w, h, col], k) => <g key={k} opacity={on(f, t.giant65 - 4 + k * 4, 8)}>
          <rect x={(x as number) - (w as number) / 2} y={G - (h as number)} width={w as number} height={h as number} fill={col as string} />
          {Array.from({ length: 18 }, (_, j) => <rect key={j} x={(x as number) - 120 + (j % 3) * 85} y={G - (h as number) + 40 + Math.floor(j / 3) * 90} width={60} height={50} rx={4} fill="#fff" opacity={0.5} />)}
          <Tag x={x as number} y={G - (h as number) - 40} text={k === 0 ? 'CUSTOMER A' : 'CUSTOMER B'} size={36} bg={X.ink} o={on(f, t.two66, 8)} /></g>)}
        <g opacity={on(f, t.two66 - 4, 8)}>
          <path d={slice(960, 560, 240, 0.36 * TAU, TAU)} fill={X.paperDD} />
          <path d={slice(960 - 120 * out, 560, 240, 0, 0.22 * TAU)} fill={X.sky} stroke="#fff" strokeWidth={4} />
          <path d={slice(960 + 0, 560 - 40 * out, 240, 0.22 * TAU, 0.36 * TAU)} fill={X.plum} stroke="#fff" strokeWidth={4} />
          <text x={1055 - 120 * out} y={470} textAnchor="middle" fill="#fff" style={BB(56)} opacity={out}>22%</text>
          <text x={1080} y={625 - 40 * out} textAnchor="middle" fill="#fff" style={BB(50)} opacity={out}>14%</text>
          <text x={820} y={620} fill={X.ink2} style={BB(40)}>ALL OTHERS</text>
        </g>
        <Tag x={960} y={900} text="MORE THAN A THIRD OF SALES" size={46} bg={X.coral} o={on(f, t.third66, 8)} />
        <g opacity={on(f, t.remember67 - 2, 8)} transform={`translate(1180 ${lerp(250, 340, on(f, t.remember67, 8))})`}><circle r={30} fill={X.red} /><rect x={-5} y={20} width={10} height={60} fill={X.ink2} /></g>
      </g>}

      <Headline f={f} lines={[[c('s62'), 'WHY IT IS HARD TO REPLACE', X.ink, 104], [c('s65'), 'WHO BUYS IT', X.ink, 120], [t.two66, 'LAST FULL YEAR', X.ink, 110]]} />
      <Mark f={f} at={(EXTRA['gx-moat'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_MOAT = makePiece('gx-moat', 'Why it is hard to replace: a crowd of developers at little laptops fills in around a CUDA slab with lime threads to an Nvidia chip (≈ 6 MILLION DEVELOPERS); a rival chip with a CHEAPER? price tag slides in and a tall stack of code papers marked REWRITE grows between them; two giant customer buildings A and B beside a sales pie whose 22% and 14% slices slide out — more than a third of sales — and a red pin drops on it to remember', {
  mood: 'light', Component: Moat, beats: [...Object.values(K), ...(EXTRA['gx-moat'] ?? [])],
  sfx: [['s66:third', 'pop', 0.08]] })
