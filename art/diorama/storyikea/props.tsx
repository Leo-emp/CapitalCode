// ============================================================
// IKEA STORY SHORT — props drawn fresh for this video (2026-12-02).
// Warm Scandinavian-flat palette: sage walls, birch wood, kraft cardboard, teal + mustard accents.
// Every prop is outlined (toy-diorama cartoon look) and takes x/y/s so shots can place it.
// ============================================================
import React from 'react'
import { lerp, clamp01 } from '../kit'

export const SW = 1080, SH = 1920
export const INK = '#2A2026'
export const BIRCH = ['#F2D7A8', '#E2BF86', '#C79E62'] as const   // # light, base, edge
export const KRAFT = ['#D8A866', '#C08E4C', '#9C6E34'] as const
export const TEAL = '#3EAE9E', MUST = '#F2B83A', CORAL = '#E8735A', SAGE = '#9CC0A2', NAVY = '#2E3A5E'
export const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
export const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })

// # a soft vertical gradient fill for walls / skies
export const Grad: React.FC<{ id: string; top: string; bottom: string; y?: number; h?: number; x?: number; w?: number }> = ({ id, top, bottom, y = 0, h = SH, x = 0, w = SW }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-g)`} /></g>
)

// # wooden floor in perspective-ish planks (rows get taller toward the viewer)
export const WoodFloor: React.FC<{ y: number; a?: string; b?: string }> = ({ y, a = '#D9A86C', b = '#C08E52' }) => {
  const rows: number[] = []; let yy = y; let h = 34
  while (yy < SH) { rows.push(yy); yy += h; h *= 1.16 }
  return <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />
    {rows.map((r, k) => <g key={k}><rect x={0} y={r} width={SW} height={4} fill={b} />
      {[0, 1, 2, 3].map((j) => <rect key={j} x={((k * 230 + j * 290) % 1160) - 40} y={r} width={4} height={Math.min(SH - r, 34 * Math.pow(1.16, k))} fill={b} />)}</g>)}</g>
}

// # the living room you build in: sage wall, wainscot, window with afternoon light, lamp, plant, rug
// # (2026-12-02 v2, owner: "details dense scene, beautiful and polished") — patterned wall, crown moulding, curtained
// # window with a street view, framed pictures, a wall shelf, lamp glow, sunbeam on the floor, striped fringed rug,
// # a basket with a blanket, a stack of books, a sleeping cat on the sill, soft contact shadows along the skirting.
export const Room: React.FC<{ id: string; floorY?: number; light?: number; sky?: string }> = ({ id, floorY = 1320, light = 1, sky = '#FFD9A0' }) => (
  <g>
    <Grad id={`${id}-w`} top="#A8C8AC" bottom="#8DB394" h={floorY} />
    {/* # wallpaper: tiny leaf sprigs in a staggered grid */}
    {Array.from({ length: 11 }, (_, r) => Array.from({ length: 9 }, (_, k) => <g key={`${r}-${k}`} transform={`translate(${k * 130 + (r % 2) * 65 + 20} ${r * 90 + 70})`} opacity={0.35}>
      <path d="M0 0 q-10 -16 0 -30 q10 14 0 30 Z" fill="#7FA886" /><path d="M0 0 q14 -8 22 -22" stroke="#7FA886" strokeWidth={3} fill="none" /></g>))}
    <rect x={0} y={0} width={SW} height={34} fill="#F4EEDF" /><rect x={0} y={34} width={SW} height={10} fill="#D8CEB6" />
    {/* # wainscot with raised panels + skirting board + soft shadow on the floor */}
    <rect x={0} y={floorY - 300} width={SW} height={300} fill="#F4EEDF" /><rect x={0} y={floorY - 316} width={SW} height={22} fill="#FFFFFF" stroke="#D8CEB6" strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><rect x={40 + k * 180} y={floorY - 270} width={140} height={226} rx={6} fill="#EFE7D4" stroke="#DCD0B6" strokeWidth={5} /><rect x={52 + k * 180} y={floorY - 258} width={116} height={8} rx={4} fill="#FFFFFF" opacity={0.7} /></g>)}
    <rect x={0} y={floorY - 34} width={SW} height={34} fill="#FFFFFF" stroke="#D8CEB6" strokeWidth={3} />
    {/* # the window: view of trees + a house, sun, curtains with folds, a sill with a cat and a little pot */}
    <g transform="translate(600 210)">
      <rect width={380} height={480} rx={10} fill={sky} />
      <circle cx={290} cy={110} r={46} fill="#FFF2C8" opacity={0.95} /><ellipse cx={110} cy={90} rx={70} ry={22} fill="#FFFFFF" opacity={0.8} />
      <path d="M0 360 q80 -70 160 -40 t220 -30 V480 H0 Z" fill="#9CC48C" /><rect x={230} y={290} width={110} height={90} fill="#F4D8B8" /><path d="M220 290 L285 240 L350 290 Z" fill="#D8735A" />
      {[40, 120, 180].map((tx, k) => <g key={k}><rect x={tx - 5} y={330 - k * 10} width={10} height={60} fill="#7A5A3A" /><circle cx={tx} cy={310 - k * 10} r={38 - k * 6} fill={k % 2 ? '#5EAE68' : '#4E9A5A'} /></g>)}
      <path d="M0 420 H380 V480 H0 Z" fill="#8AB27A" />
      <rect width={380} height={480} rx={10} fill="none" stroke="#FFFFFF" strokeWidth={18} /><path d="M190 0 V480 M0 240 H380" stroke="#FFFFFF" strokeWidth={10} />
      <rect x={-30} y={478} width={440} height={26} rx={6} fill="#FFFFFF" stroke="#D8CEB6" strokeWidth={4} />
      <g transform="translate(70 478)"><ellipse cx={0} cy={-26} rx={52} ry={28} fill="#5A5A66" stroke={INK} strokeWidth={4} /><circle cx={40} cy={-40} r={22} fill="#5A5A66" stroke={INK} strokeWidth={4} /><path d="M28 -56 l6 -16 l8 14 M46 -58 l8 -14 l4 16" fill="#5A5A66" stroke={INK} strokeWidth={3} /><path d="M34 -40 q4 3 8 0 M44 -40 q4 3 8 0" stroke={INK} strokeWidth={2.5} fill="none" /><path d="M-50 -14 q-30 6 -24 -22" stroke="#5A5A66" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(320 478)"><path d="M-26 0 L26 0 L20 -40 L-20 -40 Z" fill="#E8735A" stroke={INK} strokeWidth={4} /><path d="M0 -40 q-24 -30 -10 -60 M0 -40 q20 -26 14 -56" stroke="#4E9A5A" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      <path d="M-70 -30 H450" stroke="#8A6A4A" strokeWidth={12} strokeLinecap="round" />
      <path d="M-80 -24 Q-40 200 -90 520 L-10 520 Q20 220 -10 -24 Z" fill="#F2B83A" stroke={INK} strokeWidth={5} />{[0, 1].map((k) => <path key={k} d={`M${-60 + k * 26} -20 Q${-40 + k * 26} 240 ${-62 + k * 26} 516`} stroke="#D8962A" strokeWidth={6} fill="none" />)}
      <path d="M460 -24 Q420 200 470 520 L390 520 Q360 220 390 -24 Z" fill="#F2B83A" stroke={INK} strokeWidth={5} />{[0, 1].map((k) => <path key={k} d={`M${420 + k * 24} -20 Q${400 + k * 24} 240 ${422 + k * 24} 516`} stroke="#D8962A" strokeWidth={6} fill="none" />)}
    </g>
    {/* # framed pictures + a small wall shelf on the left wall */}
    <g transform="translate(280 250)"><rect x={-90} y={-70} width={180} height={140} fill="#FFF6E4" stroke="#8A6A4A" strokeWidth={10} /><path d="M-76 50 L-30 -10 L10 30 L40 0 L76 50 Z" fill="#7AB4C8" /><circle cx={40} cy={-30} r={14} fill="#F2B83A" /></g>
    <g transform="translate(420 300)"><rect x={-44} y={-60} width={88} height={120} fill="#FFF6E4" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={0} rx={24} ry={34} fill="#E8735A" opacity={0.8} /></g>
    <g transform="translate(320 790)"><rect x={-130} y={0} width={260} height={16} fill="#8A6A4A" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-120 + k * 26} y={-70 - (k % 2) * 10} width={22} height={70 + (k % 2) * 10} rx={3} fill={['#E8735A', '#3EAE9E', '#F2B83A', '#5A6ACC', '#9CC0A2'][k]} stroke={INK} strokeWidth={3} />)}
      <path d="M40 0 q-6 -50 20 -60 q26 10 20 60 Z" fill="#F4EEDF" stroke={INK} strokeWidth={4} /><path d="M60 -60 q-10 -30 6 -50 M60 -60 q14 -24 4 -44" stroke="#4E9A5A" strokeWidth={6} fill="none" /></g>
    {/* # sunbeam from the window across the floor */}
    <path d={`M600 ${700} L300 ${floorY + 600} L1000 ${floorY + 600} L980 700 Z`} fill="#FFE6B0" opacity={0.14 * light} />
    {/* # floor lamp with a warm glow */}
    <g transform="translate(130 300)"><circle cx={0} cy={50} r={150} fill="#FFE6A0" opacity={0.18 * light} /><rect x={-7} y={60} width={14} height={floorY - 360} fill="#4A3E36" /><path d="M-80 0 L80 0 L58 86 L-58 86 Z" fill="#F7E6B8" stroke={INK} strokeWidth={5} /><rect x={-60} y={floorY - 312} width={120} height={14} rx={7} fill="#4A3E36" /></g>
    <WoodFloor y={floorY} />
    <rect x={0} y={floorY} width={SW} height={26} fill="#000" opacity={0.08} />
    {/* # striped rug with fringe */}
    <ellipse cx={540} cy={floorY + 336} rx={530} ry={156} fill="#000" opacity={0.08} />
    <ellipse cx={540} cy={floorY + 330} rx={520} ry={150} fill="#E8735A" />
    <ellipse cx={540} cy={floorY + 330} rx={460} ry={124} fill="none" stroke="#F4EEDF" strokeWidth={12} strokeDasharray="30 22" />
    <ellipse cx={540} cy={floorY + 330} rx={380} ry={96} fill="none" stroke="#C25640" strokeWidth={14} />
    <ellipse cx={540} cy={floorY + 330} rx={300} ry={70} fill="none" stroke="#F2B83A" strokeWidth={8} />
    {/* # basket with a blanket, a stack of books on the floor */}
    <g transform="translate(70 1520)"><path d="M-70 -110 L70 -110 L56 0 L-56 0 Z" fill="#C8A06A" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-66 ${-90 + k * 24} H66`} stroke="#A8804A" strokeWidth={5} />)}<path d="M-60 -110 q30 -40 70 -10 q20 -30 50 0 Z" fill="#3EAE9E" stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(1000 1560)">{[0, 1, 2].map((k) => <rect key={k} x={-60 + k * 6} y={-30 - k * 28} width={120 - k * 10} height={28} rx={4} fill={['#5A6ACC', '#E8735A', '#F4EEDF'][k]} stroke={INK} strokeWidth={4} />)}</g>
    <Plant x={990} y={floorY + 10} s={0.95} />
  </g>
)

export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -170 Q-150 -300 -90 -380 Q-40 -300 -20 -170 Z" fill="#4E9A5A" stroke={INK} strokeWidth={5} />
    <path d="M10 -170 Q40 -340 120 -360 Q110 -260 40 -170 Z" fill="#5EAE68" stroke={INK} strokeWidth={5} />
    <path d="M-20 -170 Q-10 -380 30 -420 Q50 -330 20 -170 Z" fill="#3E8A4A" stroke={INK} strokeWidth={5} />
    <path d="M-64 0 L64 0 L52 -170 L-52 -170 Z" fill="#F4EEDF" stroke={INK} strokeWidth={6} /><rect x={-58} y={-150} width={116} height={20} fill="#3EAE9E" />
  </g>
)

// # one flat-pack board (a shelf or side panel) with pre-drilled holes
export const Board: React.FC<{ x: number; y: number; w: number; h: number; r?: number; holes?: boolean }> = ({ x, y, w, h, r = 0, holes = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={BIRCH[1]} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 6} y={-h / 2 + 6} width={w - 12} height={Math.max(4, h * 0.18)} rx={3} fill={BIRCH[0]} />
    {holes && (w > h ? [0.12, 0.88] : [0.1, 0.9]).map((t, k) => <circle key={k} cx={w > h ? -w / 2 + w * t : 0} cy={w > h ? 0 : -h / 2 + h * t} r={5} fill={BIRCH[2]} />)}
  </g>
)

// # the bookcase, drawn as far as it is built (p 0 → 1) — v2 2026-12-02 (owner couldn't tell the half-built one was a
// # bookcase): the frame (sides + top + bottom) goes up first, the back panel fills in from the bottom, the 3 middle
// # shelves click in one at a time with screws showing, and the shelves still to fit lean against its side on the floor.
export const Bookcase: React.FC<{ x: number; y: number; s?: number; p?: number; books?: number; tilt?: number }> = ({ x, y, s = 1, p = 1, books = 0, tilt = 0 }) => {
  const W = 360, H = 720, gap = (H - 40) / 4
  const frame = clamp01(p / 0.15), back = clamp01((p - 0.2) / 0.6), fitted = Math.floor(clamp01((p - 0.3) / 0.65) * 3.999)
  const shelfY = (k: number) => -H + 14 + k * gap
  const Shelf = ({ yy }: { yy: number }) => <g><rect x={-W / 2 + 18} y={yy} width={W - 36} height={22} fill={BIRCH[1]} stroke={INK} strokeWidth={4} /><rect x={-W / 2 + 20} y={yy + 3} width={W - 40} height={5} fill={BIRCH[0]} />
    {[-W / 2 + 30, W / 2 - 30].map((sx) => <circle key={sx} cx={sx} cy={yy + 11} r={4.5} fill="#8A929E" stroke={INK} strokeWidth={1.5} />)}</g>
  return <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    {/* # back panel, filling upward as it is nailed on */}
    <rect x={-W / 2 + 14} y={-H + (H - 14) * (1 - back)} width={W - 28} height={(H - 14) * back} fill="#E8D2A6" stroke="#C8AA78" strokeWidth={3} />
    {back > 0 && back < 1 && <path d={`M${-W / 2 + 14} ${-H + (H - 14) * (1 - back)} H${W / 2 - 14}`} stroke="#B8945E" strokeWidth={4} strokeDasharray="10 8" />}
    {/* # top + bottom boards with the frame */}
    <g opacity={frame}><Shelf yy={shelfY(0) - 14} /><Shelf yy={shelfY(4)} /></g>
    {/* # the middle shelves fitted so far */}
    {[1, 2, 3].map((k) => (k <= fitted || p >= 0.98) && <Shelf key={k} yy={shelfY(k)} />)}
    {books > 0 && [0, 1, 2].map((row) => Array.from({ length: 6 }, (_, k) => {
      const show = clamp01(books * 18 - (row * 6 + k)), yy = shelfY(row + 1), hh = 88 + ((k * 37 + row * 11) % 40)
      const cols = ['#E8735A', '#3EAE9E', '#F2B83A', '#5A6ACC', '#9CC0A2', '#C25640']
      return <rect key={`${row}-${k}`} x={-W / 2 + 34 + k * 48} y={yy - hh} width={38} height={hh} rx={4} fill={cols[(k + row * 2) % 6]} stroke={INK} strokeWidth={3} opacity={show} />
    }))}
    <g opacity={frame}><rect x={-W / 2} y={-H} width={22} height={H} fill={BIRCH[1]} stroke={INK} strokeWidth={5} /><rect x={-W / 2 + 4} y={-H + 4} width={6} height={H - 8} fill={BIRCH[0]} />
      <rect x={W / 2 - 22} y={-H} width={22} height={H} fill={BIRCH[1]} stroke={INK} strokeWidth={5} /><rect x={W / 2 - 18} y={-H + 4} width={6} height={H - 8} fill={BIRCH[0]} />
      <rect x={-W / 2} y={-H - 10} width={W} height={24} rx={3} fill={BIRCH[1]} stroke={INK} strokeWidth={5} /></g>
    {/* # shelves still to fit, leaning against the right side */}
    {p < 0.98 && [0, 1, 2].filter((k) => k >= fitted).map((k, i) => <g key={`l${k}`} transform={`translate(${W / 2 + 40 + i * 30} 0) rotate(${-14 + i * 4})`}>
      <rect x={-11} y={-(W - 36)} width={22} height={W - 36} fill={BIRCH[1]} stroke={INK} strokeWidth={4} /><rect x={-8} y={-(W - 40)} width={5} height={W - 44} fill={BIRCH[0]} /></g>)}
  </g>
}

// # the flat cardboard box: kraft board, tape, a printed picture of what is inside, a small barcode
export const FlatBox: React.FC<{ x: number; y: number; s?: number; r?: number; w?: number; h?: number; d?: number; pic?: 'bookcase' | 'table' | 'box'; open?: number }> = ({ x, y, s = 1, r = 0, w = 300, h = 520, d = 40, pic = 'bookcase', open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M${-w / 2} ${-h / 2} l${d} ${-d * 0.6} h${w} v${h} l${-d} ${d * 0.6} Z`} fill={KRAFT[2]} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={KRAFT[1]} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h * 0.08} fill={KRAFT[0]} opacity={0.6} />
    <rect x={-14} y={-h / 2} width={28} height={h} fill="#E8C88A" opacity={0.75} />
    <g transform={`translate(0 ${-h * 0.04})`}>
      <rect x={-w * 0.32} y={-h * 0.26} width={w * 0.64} height={h * 0.44} rx={8} fill="#FFF6E4" stroke={INK} strokeWidth={4} />
      {pic === 'bookcase' && <g transform={`translate(0 ${h * 0.14}) scale(${(w * 0.5) / 360 * 0.62})`}><Bookcase x={0} y={0} p={1} books={1} /></g>}
      {pic === 'table' && <g transform={`translate(0 ${h * 0.06})`}><rect x={-w * 0.24} y={-h * 0.1} width={w * 0.48} height={12} fill={BIRCH[1]} stroke={INK} strokeWidth={3} /><rect x={-w * 0.2} y={-h * 0.1 + 12} width={8} height={h * 0.12} fill={BIRCH[2]} /><rect x={w * 0.2 - 8} y={-h * 0.1 + 12} width={8} height={h * 0.12} fill={BIRCH[2]} /></g>}
      {pic === 'box' && <g><path d={`M${-w * 0.16} ${-h * 0.02} h${w * 0.32} v${h * 0.12} h${-w * 0.32} Z`} fill={BIRCH[1]} stroke={INK} strokeWidth={3} /></g>}
    </g>
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={w / 2 - 80 + k * 9} y={h / 2 - 60} width={k % 2 ? 3 : 6} height={36} fill={INK} />)}
    {open > 0 && <path d={`M${-w / 2} ${-h / 2} L${-w / 2 + w * 0.1} ${-h / 2 - h * 0.18 * open} L${w / 2 + w * 0.1} ${-h / 2 - h * 0.18 * open} L${w / 2} ${-h / 2} Z`} fill={KRAFT[0]} stroke={INK} strokeWidth={5} />}
  </g>
)

// # a clear plastic bag of tiny screws and dowels (count = how many are still inside)
export const ScrewBag: React.FC<{ x: number; y: number; s?: number; r?: number; torn?: number }> = ({ x, y, s = 1, r = 0, torn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80 -100 L80 -100 L90 100 L-90 100 Z" fill="#EAF4FA" opacity={0.75} stroke="#9AB8C8" strokeWidth={4} />
    <rect x={-82} y={-112} width={164} height={18} rx={4} fill="#C8DCE8" stroke="#9AB8C8" strokeWidth={3} opacity={1 - torn} />
    {Array.from({ length: 16 }, (_, k) => { const sx = -60 + ((k * 37) % 120), sy = -50 + ((k * 53) % 130), rr = (k * 47) % 180
      return k % 3 === 0 ? <rect key={k} x={sx - 5} y={sy - 18} width={10} height={36} rx={5} fill={BIRCH[1]} stroke={INK} strokeWidth={2} transform={`rotate(${rr} ${sx} ${sy})`} />
        : <Screw key={k} x={sx} y={sy} r={rr} s={0.8} /> })}
  </g>
)
export const Screw: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={9} fill="#B8C0C8" stroke={INK} strokeWidth={2.5} /><path d="M-4 0 H4 M0 -4 V4" stroke={INK} strokeWidth={2} />
    <path d="M-4 8 L4 8 L2 34 L0 38 L-2 34 Z" fill="#9AA4AE" stroke={INK} strokeWidth={2} />{[14, 21, 28].map((yy) => <path key={yy} d={`M-5 ${yy} L5 ${yy + 3}`} stroke={INK} strokeWidth={1.6} />)}</g>
)
// # the little L-shaped hex key
export const HexKey: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0 L0 -90 L-34 -90" stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 0 L0 -90 L-34 -90" stroke="#9AA4B0" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
)
// # the wordless instruction booklet: a big step number + a little stick-figure diagram
export const Manual: React.FC<{ x: number; y: number; s?: number; r?: number; step?: number; mess?: boolean }> = ({ x, y, s = 1, r = 0, step = 1, mess = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-210} y={-150} width={420} height={300} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M0 -150 V150" stroke="#D8D8DE" strokeWidth={4} />
    <text x={-180} y={-80} fill={INK} style={BB(70)}>{step}</text>
    <g transform="translate(-100 40)" stroke={INK} strokeWidth={4} fill="none"><circle cx={0} cy={-70} r={16} /><path d="M0 -54 V0 M0 -36 L30 -20 M0 -36 L-26 -12 M0 0 L-20 46 M0 0 L22 46" /></g>
    <g transform="translate(110 20)" stroke={INK} strokeWidth={4} fill="none">
      <rect x={-70} y={-80} width={24} height={150} fill={BIRCH[1]} /><rect x={-46} y={-20} width={110} height={18} fill={BIRCH[1]} />
      <path d={mess ? 'M-10 -60 l40 30 M20 -70 l-30 40 M0 40 l30 -30' : 'M30 -60 L0 -20 M18 -20 L0 -20 L6 -38'} stroke={mess ? '#E0483C' : INK} />
      <circle cx={70} cy={40} r={18} /><text x={92} y={58} stroke="none" fill={INK} style={BB(34)}>×8</text></g>
  </g>
)

// # a round wall clock, hands at hour h (fractional)
export const Clock: React.FC<{ x: number; y: number; s?: number; h: number }> = ({ x, y, s = 1, h }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={110} fill="#FFFFFF" stroke={INK} strokeWidth={10} /><circle r={96} fill="none" stroke="#E8E2D6" strokeWidth={6} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-4} y={-92} width={8} height={k % 3 ? 12 : 22} fill={INK} transform={`rotate(${k * 30})`} />)}
    <rect x={-6} y={-56} width={12} height={62} rx={6} fill={INK} transform={`rotate(${h * 30})`} />
    <rect x={-4} y={-84} width={8} height={90} rx={4} fill={CORAL} transform={`rotate(${h * 360})`} /><circle r={10} fill={INK} />
  </g>
)

// # a price tag on a string
export const Tag: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; c?: string; ink?: string }> = ({ x, y, s = 1, r = 0, text, c = MUST, ink = INK }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120 -60 L90 -60 L140 0 L90 60 L-120 60 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cx={98} cy={0} r={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <text x={-14} y={24} textAnchor="middle" fill={ink} style={BB(76)}>{text}</text>
  </g>
)

// # a stack of coins (n coins), and one big coin
export const Coins: React.FC<{ x: number; y: number; n: number; s?: number; c?: [string, string] }> = ({ x, y, n, s = 1, c = ['#F7CC4A', '#C8961E'] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 3 - 1} ${-k * 16})`}>
    <ellipse cx={0} cy={6} rx={60} ry={18} fill={c[1]} stroke={INK} strokeWidth={4} /><rect x={-60} y={-6} width={120} height={12} fill={c[1]} /><ellipse cx={0} cy={-6} rx={60} ry={18} fill={c[0]} stroke={INK} strokeWidth={4} /></g>)}</g>
)

// # a modern little hatchback, side view, boot open (o 0 → 1)
export const Car: React.FC<{ x: number; y: number; s?: number; c?: string; open?: number; flip?: boolean }> = ({ x, y, s = 1, c = '#E8735A', open = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={330} ry={22} fill="#000" opacity={0.2} />
    <path d="M-320 -40 Q-330 -130 -240 -140 L-150 -150 L-70 -250 Q-40 -275 30 -275 L190 -275 Q240 -275 270 -220 L310 -140 Q336 -120 330 -40 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-130 -150 L-60 -236 Q-40 -252 0 -252 L60 -252 L60 -150 Z" fill="#BFE2F2" stroke={INK} strokeWidth={5} />
    <path d="M84 -150 L84 -252 L180 -252 Q220 -252 240 -210 L262 -150 Z" fill="#BFE2F2" stroke={INK} strokeWidth={5} />
    <rect x={-320} y={-60} width={650} height={22} fill="#000" opacity={0.12} />
    {open > 0 && <path d={`M262 -150 L310 -140 L${310 + 120 * open} ${-140 - 160 * open} L${262 + 60 * open} ${-252 - 60 * open} Z`} fill={c} stroke={INK} strokeWidth={6} />}
    {[-200, 200].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={62} fill="#2A2A30" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-30} r={28} fill="#C8CED6" /></g>)}
  </g>
)

// # a 1950s rounded car (Gillis's), side view
export const Car50: React.FC<{ x: number; y: number; s?: number; c?: string; open?: number }> = ({ x, y, s = 1, c = '#6A9A8A', open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={330} ry={22} fill="#000" opacity={0.2} />
    <path d="M-330 -40 Q-340 -120 -250 -130 Q-200 -140 -160 -150 Q-110 -250 0 -255 Q110 -258 160 -150 Q260 -140 310 -110 Q345 -80 330 -40 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-130 -152 Q-90 -230 -10 -232 L-10 -152 Z M10 -152 L10 -232 Q100 -228 136 -152 Z" fill="#D8E8E0" stroke={INK} strokeWidth={5} />
    <path d="M-330 -70 H330" stroke="#F4EEDF" strokeWidth={10} opacity={0.8} />
    {open > 0 && <path d={`M160 -150 L310 -110 L${300 + 40 * open} ${-110 - 150 * open} L${170 + 30 * open} ${-170 - 90 * open} Z`} fill={c} stroke={INK} strokeWidth={6} />}
    {[-210, 200].map((wx) => <g key={wx}><path d={`M${wx - 86} -40 Q${wx} -150 ${wx + 86} -40`} fill="#3A4A44" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-30} r={56} fill="#2A2A30" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-30} r={30} fill="#F4EEDF" /><circle cx={wx} cy={-30} r={14} fill="#C8CED6" /></g>)}
  </g>
)

// # a wooden 1950s table (legs attached, or 0 → legs off lying beside it)
export const Table50: React.FC<{ x: number; y: number; s?: number; legs?: number; r?: number }> = ({ x, y, s = 1, legs = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-150, 150].map((lx, k) => <g key={lx} transform={`translate(${lerp(lx, lx * 0.5 + (k ? 110 : -230), 1 - legs)} ${lerp(0, 180, 1 - legs)}) rotate(${lerp(0, k ? 84 : -84, 1 - legs)})`}>
      <path d="M-12 0 L12 0 L8 200 L-8 200 Z" fill="#A86A3A" stroke={INK} strokeWidth={5} /></g>)}
    <rect x={-200} y={-28} width={400} height={30} rx={6} fill="#C8844A" stroke={INK} strokeWidth={6} /><rect x={-194} y={-24} width={388} height={8} rx={3} fill="#E0A26A" />
  </g>
)

// # a lorry, side cutaway: its box shows the load (flat boxes packed tight, or a few built bookcases)
export const Truck: React.FC<{ x: number; y: number; s?: number; load?: 'flat' | 'built' | 'none'; fill?: number; c?: string }> = ({ x, y, s = 1, load = 'flat', fill = 1, c = '#3A6AC8' }) => {
  const n = load === 'flat' ? Math.round(30 * fill) : 0
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={470} ry={24} fill="#000" opacity={0.2} />
    <rect x={-460} y={-420} width={700} height={380} rx={10} fill="#F4F6FA" stroke={INK} strokeWidth={7} />
    <rect x={-444} y={-404} width={668} height={348} fill="#3A3E48" />
    {load === 'flat' && Array.from({ length: n }, (_, k) => { const col = k % 10, row = Math.floor(k / 10)
      return <rect key={k} x={-438 + col * 66} y={-170 - row * 112} width={62} height={108} rx={3} fill={KRAFT[(col + row) % 2]} stroke={INK} strokeWidth={3} /> })}
    {load === 'built' && [0, 1].map((k) => <g key={k} transform={`translate(${-330 + k * 300} -60) scale(0.44)`}><Bookcase x={0} y={0} p={1} /></g>)}
    <path d="M240 -300 L360 -300 Q400 -300 420 -250 L460 -150 L460 -40 L240 -40 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M270 -280 L350 -280 Q376 -280 390 -246 L414 -180 L270 -180 Z" fill="#BFE2F2" stroke={INK} strokeWidth={5} />
    {[-340, -200, 340].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={52} fill="#2A2A30" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-30} r={22} fill="#C8CED6" /></g>)}
  </g>
}

// # tall warehouse racking with flat boxes (cols × rows), orange uprights
export const Racks: React.FC<{ x: number; y: number; w: number; rows: number; cols: number; s?: number; full?: number }> = ({ x, y, w, rows, cols, s = 1, full = 1 }) => {
  const cw = w / cols, rh = 150
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={-rows * rh - 20} width={w} height={rows * rh + 20} fill="#2A3040" opacity={0.18} />
    {Array.from({ length: rows }, (_, r) => <g key={r}>
      {Array.from({ length: cols }, (_, k) => { const show = clamp01(full * rows * cols - (r * cols + k)), bw = (cw - 20) / 5 - 4
        return Array.from({ length: 5 }, (_, j) => { const bx = k * cw + 10 + j * ((cw - 20) / 5), hh = 120 - ((j * 7 + k * 3 + r) % 3) * 12, by = -r * rh - 14 - hh
          return <g key={`${k}-${j}`} opacity={show}><rect x={bx} y={by} width={bw} height={hh} rx={2} fill={KRAFT[(j + k + r) % 2]} stroke={INK} strokeWidth={2.5} />
            <rect x={bx + bw * 0.42} y={by} width={bw * 0.16} height={hh} fill="#E8C88A" opacity={0.6} /><rect x={bx + 3} y={by + 3} width={bw - 6} height={6} fill="#FFFFFF" opacity={0.25} />
            {j === 2 && <rect x={bx + 4} y={by + hh * 0.5} width={bw - 8} height={hh * 0.22} fill="#FFF6E4" opacity={0.85} />}</g> }) })}
      <rect x={0} y={-r * rh - 14} width={w} height={14} fill="#F2A83A" stroke={INK} strokeWidth={4} /><rect x={0} y={-r * rh} width={w} height={8} fill="#000" opacity={0.15} />
      {Array.from({ length: cols }, (_, k) => <rect key={`t${k}`} x={k * cw + cw / 2 - 18} y={-r * rh - 13} width={36} height={12} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />)}
    </g>)}
    {Array.from({ length: cols + 1 }, (_, k) => <rect key={k} x={k * cw - 6} y={-rows * rh - 20} width={12} height={rows * rh + 20} fill="#3A6AC8" stroke={INK} strokeWidth={3} />)}
  </g>
}

// # a heart glow (the "love" the study measured)
export const Heart: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = '#FF6A7A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={90} fill={c} opacity={0.18} /><path d="M0 40 C-70 -10 -60 -70 -20 -70 C-6 -70 0 -58 0 -50 C0 -58 6 -70 20 -70 C60 -70 70 -10 0 40 Z" fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-30 -52 q-14 6 -14 22" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /></g>
)

// # the small flat storage box from the 2012 test (built: b = 1; flat parts: b = 0)
export const StoreBox: React.FC<{ x: number; y: number; s?: number; b?: number; c?: string }> = ({ x, y, s = 1, b = 1, c = '#3E8AD8' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {b < 0.99 && <g opacity={1 - b}>{[[-110, 0, 0], [0, 6, 4], [110, -2, -3]].map(([dx, dy, r], k) => <rect key={k} x={dx - 48} y={dy - 10} width={96} height={20} rx={3} fill={c} stroke={INK} strokeWidth={4} transform={`rotate(${r} ${dx} ${dy})`} />)}</g>}
    <g opacity={b} transform={`translate(0 ${-50 * b}) scale(${0.6 + 0.4 * b})`}>
      <path d="M-80 -50 L-40 -80 L120 -80 L80 -50 Z" fill="#7AB4F0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M80 -50 L120 -80 L120 40 L80 70 Z" fill="#2A6AB0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-80} y={-50} width={160} height={120} fill={c} stroke={INK} strokeWidth={5} /><rect x={-26} y={-6} width={52} height={14} rx={7} fill="#1E4A86" />
    </g>
  </g>
)

// # a big close-up hand in YOUR skin tone (the kit's BigHand is the navy presenter's), teal knit sleeve
export const MyHand: React.FC<{ x: number; y: number; rot?: number; s?: number; grip?: boolean; skin?: [string, string]; sleeve?: [string, string] }> = ({ x, y, rot = 0, s = 1, grip = false, skin = ['#E2B08A', '#C48E68'], sleeve = ['#6ED2C2', '#3EAE9E'] }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-54 60 L-66 520 L66 520 L50 60 Z" fill={sleeve[0]} stroke={INK} strokeWidth={5} /><path d="M14 60 L22 520 L66 520 L50 60 Z" fill={sleeve[1]} />
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M-60 ${100 + k * 70} H62`} stroke={sleeve[1]} strokeWidth={6} opacity={0.6} />)}
    <rect x={-58} y={44} width={112} height={30} rx={10} fill={sleeve[1]} stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={10} rx={56} ry={50} fill={skin[0]} stroke={INK} strokeWidth={4} />
    {[-36, -12, 12, 36].map((dx, k) => <rect key={k} x={dx - 11} y={grip ? -58 : -78} width={22} height={grip ? 56 : 74} rx={11} fill={k % 2 ? skin[1] : skin[0]} stroke={INK} strokeWidth={3} />)}
    <rect x={-80} y={-20} width={22} height={62} rx={11} fill={skin[0]} stroke={INK} strokeWidth={3} transform="rotate(-38 -69 11)" />
    <path d="M-30 -10 Q0 4 30 -10" stroke={skin[1]} strokeWidth={4} fill="none" opacity={0.8} />
  </g>
)
