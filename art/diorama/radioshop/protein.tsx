// ---------------------------------------------------------------- s88–s96: far beyond chat — protein shapes
// A) s88–s90 a string of coloured beads (a protein) lies straight, then folds up into a compact knot on "fold";
//            then a lab bench with a microscope and tear-off pages flipping MONTHS… YEARS.
// B) s91–s92 the radio-machine with the plate ALPHAFOLD: folded example shapes slide in, a new bead string goes in and
//            comes out folded; then a long wall of shelves fills with little folded shapes: 200 MILLION+ (2022).
// C) s93     a gold medal 2024 CHEMISTRY with tags DEMIS HASSABIS and JOHN JUMPER (shared half).
// D) s94–s96 the same knob loop in the middle, a birthday card on one side and a folded protein on the other;
//            then coins pour into the machine and a price tag swings onto an answer: every answer has a cost.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Cabinet, CalPage, Coins, Mark, Medal, RDefs, RGrain, R, Tag, Tomato, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  trick88: 's88:trick', beyond88: 's88:beyond', chat88: 's88:chat',
  body89: 's89:body', proteins89: 's89:proteins', machines89: 's89:machines', shape89: 's89:shape', fold89: 's89:fold',
  working90: 's90:working', lab90: 's90:lab', months90: 's90:months', years90: 's90:years',
  alphafold91: 's91:alphafold', predict91: 's91:predict', shapes91: 's91:shapes', examples91: 's91:examples', measured91: 's91:measured',
  twentytwo92: 's92:twentytwo', released92: 's92:released', million92: 's92:million', proteins92: 's92:proteins', science92: 's92:science',
  creators93: 's93:creators', hassabis93: 's93:hassabis', jumper93: 's93:jumper', half93: 's93:half', nobel93: 's93:nobel', chemistry93: 's93:chemistry',
  same94: 's94:same', birthday94: 's94:birthday', card94: 's94:card', scientists94: 's94:scientists', life94: 's94:life',
  money95: 's95:money', pouring95: 's95:pouring', answers96: 's96:answers', cost96: 's96:cost',
}
const BEADS = 16, BC = [R.tomato, R.teal, R.mustard, R.blue, R.leaf, R.plum]
// # bead k position: straight line (fold 0) → compact knot (fold 1), centred at (cx, cy), scale s
const bead = (k: number, fold: number, cx: number, cy: number, s = 1) => {
  const sx = (k - (BEADS - 1) / 2) * 52, sy = Math.sin(k * 0.6) * 10
  const a = k * 0.9, r = 40 + (k % 5) * 22, kx = Math.cos(a) * r, ky = Math.sin(a * 1.3) * r * 0.8
  return { x: cx + lerp(sx, kx, fold) * s, y: cy + lerp(sy, ky, fold) * s }
}
const Chain: React.FC<{ cx: number; cy: number; fold: number; s?: number; o?: number }> = ({ cx, cy, fold, s = 1, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <path d={Array.from({ length: BEADS }, (_, k) => { const p = bead(k, fold, cx, cy, s); return `${k ? 'L' : 'M'}${p.x} ${p.y}` }).join(' ')} stroke={R.woodD} strokeWidth={8 * s} fill="none" strokeLinejoin="round" />
    {Array.from({ length: BEADS }, (_, k) => { const p = bead(k, fold, cx, cy, s); return <g key={k}><circle cx={p.x} cy={p.y + 3 * s} r={20 * s} fill="#000" opacity={0.15} /><circle cx={p.x} cy={p.y} r={20 * s} fill={BC[k % 6]} stroke="#FFFFFF" strokeWidth={3 * s} /></g> })}
  </g>
)
const Protein: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s91') - 4, BCc = c('s93') - 4, CD = c('s94') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BCc), Cs = scene(f, BCc, CD), Ds = fadeIn(f, CD)
  const fold = easeInOut(span(f, t.fold89 - 10, t.fold89 + 20))
  const lab = on(f, t.working90 - 4, 10)
  const pages = Math.floor(span(f, t.months90 - 4, t.years90 + 20) * 5)
  const thru = easeInOut(span(f, t.predict91 - 4, t.shapes91 + 20))
  const shelf = Math.round(lerp(0, 60, span(f, t.released92 - 4, t.science92)))
  const pour = on(f, t.money95 - 4, 10)
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <g opacity={1 - lab}><Chain cx={960} cy={580} fold={fold} s={1.4} o={lerp(0.35 * on(f, t.trick88 - 4, 10), 1, on(f, t.proteins89 - 4, 10))} /><Tag x={960} y={880} text="A PROTEIN" size={48} bg={R.ink} o={on(f, t.proteins89 - 2, 8)} /><Tag x={960} y={330} text="ITS SHAPE IS ITS JOB" size={46} bg={R.teal} o={on(f, t.shape89 - 2, 8)} /></g>
        {lab > 0 && <g opacity={lab}>
          <g transform="translate(560 900)"><ellipse cx={0} cy={0} rx={200} ry={20} fill="#000" opacity={0.15} /><rect x={-150} y={-30} width={300} height={30} rx={8} fill={R.steelD} /><rect x={40} y={-380} width={50} height={350} rx={20} fill={R.steel} />
            <rect x={-80} y={-420} width={70} height={240} rx={20} fill="#E9EDF1" stroke={R.steelD} strokeWidth={4} transform="rotate(-25 -45 -300)" /><rect x={-110} y={-180} width={200} height={20} rx={6} fill={R.steelD} /><circle cx={-60} cy={-470} r={30} fill={R.ink} /></g>
          <g transform="translate(1300 560)">{[4, 3, 2, 1, 0].map((k) => k >= pages ? <g key={k} transform={`translate(${k * 8} ${k * 8})`}><CalPage x={0} y={0} top={k >= 3 ? 'YEARS' : 'MONTHS'} big="…" s={1.2} color={k >= 3 ? R.tomato : R.teal} /></g> : null)}</g>
          <Tag x={1300} y={880} text={f >= t.years90 - 2 ? 'MONTHS, EVEN YEARS' : 'MONTHS'} size={48} bg={R.ink} o={on(f, t.months90 - 2, 8)} />
        </g>}
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g opacity={1 - on(f, t.twentytwo92 - 6, 8)}>
          <Cabinet x={960} y={960} s={0.95} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + Math.sin(f / 7 + k) * 6)} meter={0.7} name="ALPHAFOLD" />
          <Chain cx={lerp(340, 960, thru)} cy={lerp(520, 640, thru)} fold={0} s={0.55} o={1 - span(f, t.shapes91 + 6, t.shapes91 + 14)} />
          <Chain cx={lerp(960, 1560, span(f, t.shapes91 + 14, t.examples91 + 10))} cy={520} fold={1} s={0.9} o={on(f, t.shapes91 + 14, 8)} />
          <Tag x={1560} y={300} text="PREDICTED SHAPE" size={44} bg={R.teal} o={on(f, t.examples91 - 2, 8)} />
          <Tag x={360} y={300} text="LEARNED FROM MEASURED ONES" size={40} bg={R.inkSoft} o={on(f, t.measured91 - 2, 8)} />
        </g>
        <g opacity={on(f, t.twentytwo92 - 4, 8)}>
          {[0, 1, 2].map((r) => <rect key={r} x={260} y={460 + r * 160} width={1400} height={16} rx={6} fill={R.woodD} />)}
          {Array.from({ length: shelf }, (_, k) => { const col = k % 20, row = Math.floor(k / 20); return <Chain key={k} cx={300 + col * 70} cy={420 + row * 160} fold={1} s={0.22} /> })}
          <Tag x={960} y={330} text="2022: 200 MILLION+ SHAPES" size={56} bg={R.tomato} o={on(f, t.million92 - 2, 8)} />
          <Tag x={960} y={960} text="NEARLY EVERY KNOWN PROTEIN" size={46} bg={R.ink} o={on(f, t.science92 - 4, 8)} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Medal x={960} y={640} s={1.4} text="2024" sub="CHEMISTRY" o={on(f, t.creators93 - 4, 10)} />
        <Tag x={460} y={640} text="DEMIS HASSABIS" size={52} bg={R.teal} o={on(f, t.hassabis93 - 2, 8)} />
        <Tag x={1460} y={640} text="JOHN JUMPER" size={52} bg={R.tomato} o={on(f, t.jumper93 - 2, 8)} />
        <Tag x={960} y={960} text="SHARED HALF THE NOBEL PRIZE" size={48} bg={R.ink} o={on(f, t.half93 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Cabinet x={960} y={960} s={0.8} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + Math.sin(f / 7 + k) * 6)} meter={0.6} glow={pour} />
        <g opacity={on(f, t.birthday94 - 4, 10) * (1 - pour)} transform="translate(420 560)"><rect x={-220} y={-160} width={440} height={320} rx={16} fill="#FFF6EA" stroke={R.tomato} strokeWidth={7} /><text x={0} y={-40} textAnchor="middle" fill={R.tomatoD} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 3 }}>HAPPY BIRTHDAY</text><Tomato x={-120} y={80} r={36} /><Tomato x={120} y={80} r={36} kind="yellow" /></g>
        <g opacity={on(f, t.scientists94 - 4, 10) * (1 - pour)}><Chain cx={1500} cy={560} fold={1} s={1.1} /></g>
        {pour > 0 && Array.from({ length: 10 }, (_, k) => { const a = t.pouring95 + k * 4, p = span(f, a, a + 18); if (p <= 0 || p >= 1) return null
          return <ellipse key={k} cx={lerp(k % 2 ? 360 : 1560, 960, p)} cy={lerp(300, 560, p) - Math.sin(p * Math.PI) * 120} rx={36} ry={12} fill={R.brass} stroke={R.brassD} strokeWidth={4} /> })}
        <Coins x={1500} y={900} n={Math.round(lerp(0, 5, span(f, t.pouring95, t.answers96)))} rx={70} o={pour} />
        <g opacity={on(f, t.answers96 - 4, 8)} transform="translate(460 520)"><rect x={-200} y={-70} width={400} height={140} rx={30} fill="#FFFFFF" stroke={R.wallD} strokeWidth={4} />{[0, 1].map((q) => <rect key={q} x={-160} y={-30 + q * 40} width={q ? 200 : 320} height={14} rx={7} fill="#CFC6B4" />)}
          <g transform={`rotate(${Math.sin(f / 8) * 6} 200 -60)`}><path d="M200 -60 L250 -10 L330 -10 L330 70 L250 70 L200 20 Z" fill={R.mustard} stroke={R.mustardD} strokeWidth={4} /><text x={278} y={45} textAnchor="middle" fill={R.woodDD} style={{ font: '400 54px "Bebas Neue"' }}>$</text></g></g>
        <Tag x={960} y={330} text="SAME GUESS · CHECK · NUDGE" size={46} bg={R.ink} o={on(f, t.same94 - 2, 8) * (1 - on(f, t.money95 - 6, 8))} />
        <Tag x={960} y={330} text="EVERY ANSWER COSTS SOMETHING" size={46} bg={R.tomato} o={on(f, t.cost96 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.beyond88, 'FAR BEYOND CHAT', R.ink, 100], [t.alphafold91, 'ALPHAFOLD', R.ink, 100], [t.creators93, 'ANOTHER NOBEL', R.ink, 100], [t.same94, 'ONE IDEA, MANY JOBS', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-protein'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_PROTEIN = makePiece('rk-protein', 'Far beyond chat: a straight string of coloured beads (a protein) folds into a compact knot (its shape is its job); a lab microscope beside tear-off pages flipping months, even years; the ALPHAFOLD radio-machine takes a straight bead string in and the predicted folded shape comes out (learned from measured ones); shelves fill with little folded shapes (2022: 200 million+, nearly every known protein); a 2024 chemistry medal with Demis Hassabis and John Jumper (shared half); then a birthday card and a folded protein either side of the machine (same guess, check, nudge), coins pour into it and a price tag swings on an answer bubble: every answer costs something', {
  mood: 'light', Component: Protein, beats: [...Object.values(K), ...(EXTRA['rk-protein'] ?? [])],
  sfx: [['s89:fold', 'swish', 0.06], ['s92:million', 'pop', 0.06], ['s93:nobel', 'chime', 0.07], ['s95:pouring', 'coin', 0.07]] })
