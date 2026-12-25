// ---------------------------------------------------------------- s68–s75: how the money works
// A) s68–s70  a workbench: a 3-MONTH page to JULY 26, 2026; a tower of crates rises to ≈ $96 BILLION; its top 89 crates
//             turn lime — DATA CENTERS ≈ $89B — the rest stays paper.
// B) s71–s72  one $100 note on the bench splits on the words: $25 slides to a little factory (MAKING IT), $13 to a desk
//             (RESEARCH, STAFF, TAX), and $62 drops into a vault: PROFIT.
// C) s73–s74  two crate stacks side by side: the WHOLE YEAR to Jan 2023 (≈ $27B) and ONE QUARTER now (≈ $96B) — a ×3.5 tag.
// D) s75      a chip counter with an empty shelf and a long queue of buyers, a SOLD OUT card, and a CUDA lock on the door.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Cal, Chip, Mark, Room, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  quarter68: 's68:quarter', three68: 's68:three', july68: 's68:july',
  sold69: 's69:sold', ninetysix69: 's69:ninetysix', billion69: 's69:billion', products69: 's69:products',
  eightynine70: 's70:eightynine', data70: 's70:data', side70: 's70:side',
  step71: 's71:step', hundred71: 's71:hundred', making71: 's71:making', twentyfive71: 's71:twentyfive',
  research72: 's72:research', tax72: 's72:tax', sixtytwo72: 's72:sixtytwo', profit72: 's72:profit',
  compare73: 's73:compare', whole73: 's73:whole', january73: 's73:january', sold73: 's73:sold', twentyseven73: 's73:twentyseven', billion73: 's73:billion',
  three74: 's74:three', single74: 's74:single', quarter74: 's74:quarter',
  earn75: 's75:earn', buyers75: 's75:buyers', make75: 's75:make', cuda75: 's75:cuda', hard75: 's75:hard',
}
const Crates: React.FC<{ x: number; y: number; n: number; lime?: number; cols?: number; s?: number; o?: number }> = ({ x, y, n, lime = 0, cols = 8, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: Math.round(n) }, (_, k) => { const i = k % cols, j = Math.floor(k / cols)
    return <rect key={k} x={(i - cols / 2) * 30} y={-28 - j * 30} width={26} height={26} rx={4} fill={k < lime ? X.lime : '#D9B98E'} stroke={k < lime ? X.limeD : '#A8865A'} strokeWidth={2} /> })}</g>
)
const Note: React.FC<{ x: number; y: number; w: number; label: string; o?: number; col?: string }> = ({ x, y, w, label, o = 1, col = '#7DBE8C' }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-70} width={w} height={140} rx={10} fill={col} stroke="#2E7A4A" strokeWidth={5} />
    <rect x={-w / 2 + 14} y={-56} width={w - 28} height={112} rx={6} fill="none" stroke="#2E7A4A" strokeWidth={2} opacity={0.6} />
    <text y={22} textAnchor="middle" fill="#1F4F31" style={BB(64)}>{label}</text>
  </g>
)

const Money: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s71') - 4, BC = c('s73') - 4, CD = c('s75') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = scene(f, BC, CD), D = fadeIn(f, CD)
  const tower = lerp(0, 96, span(f, t.sold69 - 2, t.billion69 + 8))
  const lime = lerp(0, 89, span(f, t.eightynine70 - 2, t.data70 + 8))
  const a = easeInOut(span(f, t.making71 - 2, t.twentyfive71 + 8)), b = easeInOut(span(f, t.research72 - 2, t.tax72 + 8)), p = easeInOut(span(f, t.sixtytwo72 - 2, t.profit72 + 8))
  const year = lerp(0, 27, span(f, t.sold73 - 2, t.twentyseven73 + 8)), q = lerp(0, 96, span(f, t.three74 - 4, t.quarter74 + 8))
  const queue = Math.min(9, Math.floor(span(f, t.buyers75 - 4, t.make75 + 10) * 10))
  return (
    <g>
      <XDefs />
      {/* ---------------- A) one quarter of sales ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room />
        <Cal x={330} y={460} top="3 MONTHS TO" big="JUL 26" color={X.limeD} s={0.85} o={on(f, t.quarter68 - 2, 8)} />
        <Tag x={330} y={700} text="2026" size={40} bg={X.ink} o={on(f, t.july68, 8)} />
        <Crates x={1100} y={G} n={tower} lime={lime} cols={12} s={1.4} />
        <Tag x={1100} y={300} text="≈ $96 BILLION OF SALES" size={50} bg={X.ink} o={on(f, t.ninetysix69, 8)} />
        <Tag x={1660} y={560} text="DATA CENTERS ≈ $89B" size={40} bg={X.limeD} o={on(f, t.eightynine70, 8)} />
      </g>}

      {/* ---------------- B) where each $100 goes ---------------- */}
      {B > 0 && <g opacity={B}>
        <Room />
        <rect x={180} y={720} width={1560} height={30} rx={8} fill="#8A6A44" />
        <Note x={960} y={560} w={420} label="$100 OF SALES" o={on(f, t.hundred71 - 4, 8) * (1 - on(f, t.making71 - 2, 6))} />
        {/* the three parts */}
        <Note x={lerp(820, 380, a)} y={lerp(560, 600, a)} w={180} label="$25" col="#F4CF5D" o={on(f, t.making71 - 2, 6)} />
        <Note x={lerp(940, 960, b)} y={lerp(560, 600, b)} w={160} label="$13" col="#F8C9BC" o={on(f, t.research72 - 2, 6)} />
        <Note x={lerp(1080, 1540, p)} y={lerp(560, 620, p)} w={300} label="$62" col="#9CD58C" o={on(f, t.sixtytwo72 - 2, 6)} />
        <g opacity={on(f, t.making71, 8)}><rect x={290} y={300} width={180} height={140} fill="#8D9AA8" /><path d="M300 300 L340 240 L380 300 Z" fill="#6E7B88" /><Tag x={380} y={500} text="MAKING THE CHIPS" size={34} bg={X.butterD} /></g>
        <g opacity={on(f, t.research72, 8)}><rect x={880} y={380} width={160} height={14} rx={4} fill="#8A6A44" /><rect x={930} y={330} width={60} height={50} rx={6} fill={X.char} /><Tag x={960} y={500} text="RESEARCH, STAFF, TAX" size={34} bg={X.coralD} /></g>
        <g opacity={on(f, t.profit72 - 4, 8)}><rect x={1400} y={260} width={280} height={260} rx={20} fill={X.char} /><circle cx={1540} cy={390} r={70} fill="none" stroke={X.butter} strokeWidth={12} /><Tag x={1540} y={500 + 40} text="PROFIT" size={44} bg={X.limeD} /></g>
      </g>}

      {/* ---------------- C) one quarter vs a whole year ---------------- */}
      {C > 0 && <g opacity={C}>
        <Room />
        <Crates x={560} y={G} n={year} cols={6} s={2} />
        <Crates x={1340} y={G} n={q} lime={q} cols={14} s={2} />
        <Tag x={560} y={380} text="WHOLE YEAR TO JAN 2023" size={38} bg={X.ink} o={on(f, t.january73, 8)} />
        <Tag x={560} y={460} text="≈ $27B" size={52} bg={X.inkL} o={on(f, t.twentyseven73, 8)} />
        <Tag x={1340} y={300} text="ONE QUARTER, 2026" size={38} bg={X.limeD} o={on(f, t.single74, 8)} />
        <Tag x={1340} y={380} text="≈ $96B · MORE THAN 3×" size={46} bg={X.limeD} o={on(f, t.quarter74, 8)} />
      </g>}

      {/* ---------------- D) more buyers than chips ---------------- */}
      {D > 0 && <g opacity={D}>
        <Room />
        <rect x={1180} y={380} width={560} height={520} fill={X.paperL} stroke={X.paperDD} strokeWidth={6} />
        <rect x={1220} y={520} width={480} height={20} fill="#8A6A44" /><rect x={1220} y={680} width={480} height={20} fill="#8A6A44" />
        <Chip x={1300} y={470} s={0.2} lit={1} />
        <g transform="translate(1460 600) rotate(-6)" opacity={on(f, t.make75, 8)}><rect x={-150} y={-46} width={300} height={92} rx={10} fill={X.red} /><text y={20} textAnchor="middle" fill="#fff" style={BB(58)}>SOLD OUT</text></g>
        {Array.from({ length: queue }, (_, k) => <Mini key={k} look={['worker', 'buyer', 'owner', 'hero', 'investor'][k % 5]} x={1080 - k * 110} y={G} scale={1} frame={f} seed={k + 100} mood="neutral" />)}
        <g opacity={on(f, t.cuda75 - 2, 8)}><rect x={1400} y={760} width={120} height={100} rx={14} fill={X.limeD} /><path d="M1425 760 v-40 q35 -50 70 0 v40" stroke={X.limeD} strokeWidth={16} fill="none" /><text x={1460} y={825} textAnchor="middle" fill="#fff" style={BB(30)}>CUDA</text></g>
        <Tag x={560} y={340} text="MORE BUYERS THAN CHIPS" size={46} bg={X.ink} o={on(f, t.buyers75, 8)} />
      </g>}

      <Headline f={f} lines={[[c('s68'), 'ONE QUARTER', X.ink, 120], [c('s71'), 'STEP BY STEP: EVERY $100', X.ink, 104], [c('s73'), 'TO COMPARE', X.ink, 120], [c('s75'), 'WHY SO MUCH?', X.ink, 120]]} />
      <Mark f={f} at={(EXTRA['gx-money'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_MONEY = makePiece('gx-money', 'How the money works: a 3 MONTHS TO JUL 26 2026 page beside a tower of crates rising to ≈ $96 BILLION OF SALES whose 89 crates turn lime (DATA CENTERS ≈ $89B); one $100 note on a workbench splits into $25 sliding to a little factory (making the chips), $13 to a desk (research, staff, tax) and $62 into a vault (profit); two crate stacks, the whole year to Jan 2023 (≈ $27B) next to one quarter in 2026 (≈ $96B, more than 3×); a chip shop with an empty shelf, a SOLD OUT card, a long queue of buyers and a CUDA lock on the door', {
  mood: 'light', Component: Money, beats: [...Object.values(K), ...(EXTRA['gx-money'] ?? [])],
  sfx: [['s72:profit', 'cash', 0.08]] })
