// ============================================================
// BUFFET FOOD — polished, real-looking versions of every buffet dish
// (owner 2026-12-01: "other food, pasta, potato, etc should look more
// polished and look like them"; every steak = the new seared steak).
//
// Same props and footprint as the shared story-kit Food / Pile (origin =
// bottom centre, about 110 px wide at s = 1) so every buffet scene keeps its
// layout. Only the buffet Short imports this; other videos keep the kit.
// ============================================================
import React from 'react'
import { Plate, type FoodKind } from '../story/kit'
import { Shrimp, SteakCut } from './luxfood'

// # gradients shared by every dish (same id everywhere = same definition, so duplicates are harmless)
const Defs: React.FC = () => (
  <defs>
    <radialGradient id="bf-bun" cx="0.4" cy="0.25" r="0.8"><stop offset="0" stopColor="#F2B865" /><stop offset="0.55" stopColor="#C77A2E" /><stop offset="1" stopColor="#8E4E18" /></radialGradient>
    <radialGradient id="bf-mash" cx="0.4" cy="0.2" r="0.85"><stop offset="0" stopColor="#FFFBEA" /><stop offset="0.6" stopColor="#F4E2B0" /><stop offset="1" stopColor="#D9BE80" /></radialGradient>
    <radialGradient id="bf-rice" cx="0.4" cy="0.2" r="0.85"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.7" stopColor="#F1EEE6" /><stop offset="1" stopColor="#D6D0C2" /></radialGradient>
    <radialGradient id="bf-fry" cx="0.35" cy="0.25" r="0.85"><stop offset="0" stopColor="#F6B24A" /><stop offset="0.6" stopColor="#C8701E" /><stop offset="1" stopColor="#8A4410" /></radialGradient>
    <linearGradient id="bf-chip" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F2C14A" /><stop offset="0.5" stopColor="#FFE08A" /><stop offset="1" stopColor="#E0A834" /></linearGradient>
    <linearGradient id="bf-box" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C8262C" /><stop offset="0.45" stopColor="#F04A4E" /><stop offset="1" stopColor="#B01E24" /></linearGradient>
    <radialGradient id="bf-sauce" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#F0503A" /><stop offset="0.7" stopColor="#C8281C" /><stop offset="1" stopColor="#961810" /></radialGradient>
  </defs>
)

// ------------------------------------------------------------ BREAD: two glossy golden dinner rolls with a scored top + flour dust
const Bread: React.FC = () => (
  <g>
    {[[-22, -4, 0.9], [18, 0, 1]].map(([dx, dy, k], i) => (
      <g key={i} transform={`translate(${dx} ${dy}) scale(${k})`}>
        <path d="M-40 0 C-44 -30 -24 -50 0 -50 C24 -50 44 -30 40 0 Z" fill="url(#bf-bun)" />
        <path d="M-40 0 C-30 6 30 6 40 0 C36 -6 -36 -6 -40 0 Z" fill="#7A3E10" opacity={0.5} />
        <path d="M-20 -40 C-8 -30 8 -30 20 -40" stroke="#7A3E10" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d="M-26 -36 C-18 -46 -6 -48 4 -46" stroke="#FFE2A8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        {[[-10, -22], [12, -18], [2, -10], [-22, -14]].map(([fx, fy], j) => <circle key={j} cx={fx} cy={fy} r={2.2} fill="#FFF6E2" opacity={0.85} />)}
      </g>
    ))}
  </g>
)

// ------------------------------------------------------------ PASTA: a twirl of spaghetti in red tomato sauce, basil leaf, parmesan
const Pasta: React.FC = () => (
  <g>
    {/* # the noodle nest: a pale-gold mound, then lots of looping strands over it */}
    <path d="M-54 0 C-56 -30 -30 -50 0 -50 C30 -50 56 -30 54 0 Z" fill="#E8C060" />
    {[[-40, -8, 34], [-20, -20, 30], [6, -14, 34], [28, -6, 26], [-8, -34, 24], [22, -30, 22]].map(([cx, cy, r], k) =>
      <path key={k} d={`M${cx - r} ${cy} C${cx - r} ${cy - r * 0.8} ${cx + r} ${cy - r * 0.8} ${cx + r} ${cy} C${cx + r * 0.6} ${cy + r * 0.4} ${cx - r * 0.4} ${cy + r * 0.3} ${cx - r * 0.2} ${cy - r * 0.2}`}
        stroke={k % 2 ? '#F6D47A' : '#D9A83E'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    {/* # tomato sauce on top with chunks + shine */}
    <path d="M-30 -30 C-34 -48 -10 -58 8 -54 C30 -52 36 -36 26 -26 C14 -18 -20 -18 -30 -30 Z" fill="url(#bf-sauce)" />
    {[[-14, -40], [10, -42], [0, -30]].map(([tx, ty], k) => <rect key={k} x={tx - 4} y={ty - 4} width={8} height={7} rx={2} fill="#E8402E" stroke="#A8200E" strokeWidth={1.5} />)}
    <path d="M-16 -48 C-8 -52 2 -52 8 -50" stroke="#FF9A84" strokeWidth={4} fill="none" strokeLinecap="round" />
    {/* # basil leaf + grated parmesan */}
    <path d="M14 -56 C26 -70 42 -66 44 -56 C34 -50 22 -50 14 -56 Z" fill="#3F9A3A" /><path d="M16 -56 L40 -60" stroke="#2A7228" strokeWidth={2} />
    {[[-22, -24], [-6, -22], [16, -24], [-28, -36], [24, -38]].map(([px, py], k) => <rect key={k} x={px} y={py} width={5} height={3} fill="#FFF7D6" />)}
  </g>
)

// ------------------------------------------------------------ RICE: a soft dome of steamed white rice, grains visible, a sprig of parsley
const Rice: React.FC = () => (
  <g>
    <path d="M-50 0 C-52 -34 -28 -52 0 -52 C28 -52 52 -34 50 0 Z" fill="url(#bf-rice)" />
    {/* # individual grains: little tilted ovals with a faint shadow edge */}
    {Array.from({ length: 26 }, (_, k) => {
      const a = (k * 137.5) % 360, r = 8 + (k * 7) % 34, gx = Math.cos(a * Math.PI / 180) * r * 1.1, gy = -24 + Math.sin(a * Math.PI / 180) * r * 0.55
      return <ellipse key={k} cx={gx} cy={gy} rx={6} ry={2.6} fill="#FFFFFF" stroke="#CFC8B8" strokeWidth={1.2} transform={`rotate(${a} ${gx} ${gy})`} />
    })}
    <path d="M-50 0 C-30 6 30 6 50 0" stroke="#BDB5A2" strokeWidth={3} fill="none" />
    <g transform="translate(26 -46)">{[[0, 0], [8, -6], [-6, -6]].map(([px, py], k) => <circle key={k} cx={px} cy={py} r={6} fill={k ? '#4FA03E' : '#3E8A30'} />)}</g>
  </g>
)

// ------------------------------------------------------------ POTATO: a creamy scoop of mashed potatoes, swirl ridges, melting butter, chives
const Potato: React.FC = () => (
  <g>
    <path d="M-52 0 C-56 -26 -38 -52 -6 -56 C26 -58 54 -34 52 0 Z" fill="url(#bf-mash)" />
    {/* # scoop ridges */}
    {[[-34, -18, -6, -38], [-20, -6, 22, -30], [4, -8, 40, -18], [-10, -40, 18, -46]].map(([a, b, c, d], k) =>
      <path key={k} d={`M${a} ${b} Q${(a + c) / 2} ${Math.min(b, d) - 10} ${c} ${d}`} stroke="#D8BE84" strokeWidth={4} fill="none" strokeLinecap="round" />)}
    <path d="M-30 -36 C-20 -48 -4 -52 8 -50" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
    {/* # butter pat melting down the side */}
    <path d="M-4 -54 L18 -58 L22 -44 L0 -40 Z" fill="#FFE07A" stroke="#E8B830" strokeWidth={2} />
    <path d="M6 -42 C8 -32 4 -26 8 -18 C12 -26 16 -34 16 -44 Z" fill="#FFD95A" opacity={0.85} />
    {/* # chopped chives */}
    {[[-26, -28], [-12, -46], [26, -30], [34, -12], [-38, -10], [14, -14]].map(([cx, cy], k) => <rect key={k} x={cx} y={cy} width={6} height={3} rx={1} fill="#3E9A34" transform={`rotate(${k * 40} ${cx} ${cy})`} />)}
  </g>
)

// ------------------------------------------------------------ CHICKEN: two crispy fried drumsticks — craggy golden crust, white bone knob
const Chicken: React.FC = () => (
  <g>
    {[[-14, -10, -12], [14, -2, 10]].map(([dx, dy, r], i) => (
      <g key={i} transform={`translate(${dx} ${dy}) rotate(${r})`}>
        {/* # bone sticking out, with the knuckle end */}
        <rect x={20} y={-34} width={26} height={11} rx={5} fill="#F6EEDC" stroke="#D8CBB0" strokeWidth={2} />
        <circle cx={48} cy={-34} r={7} fill="#F6EEDC" stroke="#D8CBB0" strokeWidth={2} /><circle cx={48} cy={-23} r={7} fill="#F6EEDC" stroke="#D8CBB0" strokeWidth={2} />
        {/* # the meaty drumstick with a bumpy crust edge */}
        <path d="M-42 -14 C-46 -34 -30 -48 -8 -46 C10 -44 22 -38 26 -30 C28 -24 24 -20 18 -16 C6 -4 -10 0 -24 -2 C-34 -4 -40 -8 -42 -14 Z" fill="url(#bf-fry)" />
        {Array.from({ length: 11 }, (_, k) => {
          const t = k / 10, bx = -40 + t * 62, by = -40 + Math.sin(t * Math.PI) * -6 + t * 8
          return <circle key={k} cx={bx} cy={by} r={5 + (k % 3)} fill={k % 2 ? '#D8822A' : '#B8641C'} />
        })}
        {[[-26, -24], [-12, -30], [2, -22], [-18, -12], [8, -32]].map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r={3.5} fill="#F4B860" opacity={0.85} />)}
        <path d="M-32 -34 C-24 -42 -12 -44 -2 -42" stroke="#FFD58A" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
    ))}
  </g>
)

// ------------------------------------------------------------ SALAD: a fresh heap of crisp leaves, cherry tomato halves, cucumber, carrot
const Salad: React.FC = () => (
  <g>
    {[[-30, -12, -30, '#4CA43A'], [26, -12, 30, '#3E9230'], [-10, -26, -10, '#6CC24C'], [14, -30, 16, '#58B240'], [0, -10, 0, '#8AD460'], [-30, -30, -50, '#79C855']].map(([lx, ly, r, c], k) => (
      <g key={k} transform={`translate(${lx} ${ly}) rotate(${r})`}>
        <path d="M-28 0 C-24 -18 -8 -24 0 -24 C10 -24 26 -18 28 0 C18 8 -18 8 -28 0 Z" fill={c as string} />
        <path d="M-22 -2 L22 -10" stroke="#C8F0A0" strokeWidth={2.5} opacity={0.8} />
        <path d="M-28 0 C-24 -6 -20 -2 -16 -8 C-12 -2 -6 -10 0 -6" stroke="#2E7A24" strokeWidth={2} fill="none" opacity={0.5} />
      </g>
    ))}
    {/* # cucumber slices */}
    {[[-26, -22], [30, -26]].map(([cx, cy], k) => <g key={k}><circle cx={cx} cy={cy} r={11} fill="#2E7A2A" /><circle cx={cx} cy={cy} r={9} fill="#D6F2B0" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={cx + Math.cos(a * Math.PI / 180) * 4} cy={cy + Math.sin(a * Math.PI / 180) * 4} r={1.4} fill="#A8D07A" />)}</g>)}
    {/* # cherry tomato halves */}
    {[[6, -40], [-14, -10], [26, -8]].map(([cx, cy], k) => <g key={k}><circle cx={cx} cy={cy} r={10} fill="#E0302A" /><circle cx={cx} cy={cy} r={7} fill="#FF6A52" />{[-3, 3].map((sx) => <ellipse key={sx} cx={cx + sx} cy={cy + 1} rx={1.6} ry={2.6} fill="#FFE08A" />)}<circle cx={cx - 4} cy={cy - 5} r={2} fill="#FFFFFF" opacity={0.7} /></g>)}
    {/* # carrot shreds */}
    {[[-6, -34, 30], [14, -18, -20], [-34, -6, 50]].map(([cx, cy, r], k) => <rect key={k} x={cx} y={cy} width={16} height={3.5} rx={1.5} fill="#F28A24" transform={`rotate(${r} ${cx} ${cy})`} />)}
  </g>
)

// ------------------------------------------------------------ SHRIMP: three pink curled shrimp (the same shrimp as the far-end cocktail)
const ShrimpFood: React.FC = () => (
  <g>
    <Shrimp x={-24} y={-22} r={-10} s={0.42} />
    <Shrimp x={22} y={-20} r={8} s={0.42} flip />
    <Shrimp x={0} y={-38} r={0} s={0.4} />
  </g>
)

// ------------------------------------------------------------ FRIES: a red carton of golden fries, different lengths, crisp tips
const Fries: React.FC = () => (
  <g>
    {Array.from({ length: 11 }, (_, k) => {
      const fx = -30 + k * 6, h = 34 + ((k * 13) % 22), r = (k - 5) * 2.4
      return <g key={k} transform={`rotate(${r} ${fx} -40)`}>
        <rect x={fx - 4.5} y={-40 - h} width={9} height={h + 4} rx={2} fill="url(#bf-chip)" stroke="#C8901E" strokeWidth={1.2} />
        <rect x={fx - 4.5} y={-40 - h} width={9} height={5} rx={2} fill="#D08A24" opacity={0.7} />
      </g>
    })}
    {/* # the carton: flared red cup with a white band + a gold logo dot */}
    <path d="M-36 0 L-42 -46 Q0 -36 42 -46 L36 0 Z" fill="url(#bf-box)" />
    <path d="M-40 -34 Q0 -26 40 -34 L39 -26 Q0 -18 -39 -26 Z" fill="#FFFFFF" opacity={0.85} />
    <circle cx={0} cy={-12} r={7} fill="#F6C83A" />
    <path d="M-30 -6 L-34 -40" stroke="#FF8A8A" strokeWidth={3} opacity={0.6} />
  </g>
)

// ------------------------------------------------------------ CAKE: a slice of layered strawberry cream cake on its side
const Cake: React.FC = () => (
  <g>
    {/* # the cut face (front): sponge / cream / jam layers */}
    <path d="M-44 0 L-44 -46 L30 -46 L30 0 Z" fill="#F7D79A" />
    <rect x={-44} y={-34} width={74} height={7} fill="#FFFFFF" /><rect x={-44} y={-30} width={74} height={3} fill="#E8455A" />
    <rect x={-44} y={-16} width={74} height={7} fill="#FFFFFF" /><rect x={-44} y={-12} width={74} height={3} fill="#E8455A" />
    {[[-30, -40], [-8, -22], [14, -40], [-20, -6], [20, -6]].map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r={1.8} fill="#D8B06A" />)}
    {/* # the side going back (pointed slice) */}
    <path d="M30 0 L30 -46 L50 -56 L50 -10 Z" fill="#F2C27E" />
    {/* # frosting top with a piped swirl + a strawberry */}
    <path d="M-48 -44 L-24 -62 L54 -60 L30 -44 Z" fill="#FFF3F6" stroke="#F4C8D2" strokeWidth={2} />
    <path d="M-48 -44 C-42 -38 -36 -46 -30 -40 C-24 -34 -18 -44 -12 -38 C-6 -32 0 -42 6 -36 C12 -30 18 -40 24 -36 L30 -44" stroke="#FFF3F6" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M2 -60 C-8 -66 -8 -80 4 -82 C16 -80 16 -66 6 -60 Z" fill="#E02A3A" />
    {[[-1, -72], [5, -66], [8, -74], [2, -78]].map(([sx, sy], k) => <ellipse key={k} cx={sx} cy={sy} rx={1} ry={1.6} fill="#FFE08A" />)}
    <path d="M0 -82 L-6 -88 M4 -82 L4 -90 M8 -82 L14 -88" stroke="#3E9A34" strokeWidth={3} strokeLinecap="round" />
  </g>
)

const DISH: Record<FoodKind, React.FC> = {
  bread: Bread, pasta: Pasta, rice: Rice, potato: Potato, chicken: Chicken, salad: Salad, shrimp: ShrimpFood,
  steak: () => <SteakCut x={0} y={0} s={1} />, fries: Fries, cake: Cake,
}

// # drop-in replacement for the kit Food (same props): origin = bottom centre, ~110 px wide at s = 1
export const Food: React.FC<{ kind: FoodKind; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => {
  const D = DISH[kind]
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Defs /><D /></g>
}

// # drop-in replacement for the kit Pile: a plate whose food stacks up as `n` grows (fractional n = next item dropping in)
export const Pile: React.FC<{ x: number; y: number; items: FoodKind[]; n: number; s?: number }> = ({ x, y, items, n, s = 1 }) => (
  <g>
    <Plate x={x} y={y} s={s} />
    {items.slice(0, Math.ceil(n)).map((k, i) => {
      const drop = i + 1 > n ? (1 - (n - i)) * 220 : 0 // # the newest item falls in
      return <Food key={i} kind={k} x={x + (i % 2 ? 16 : -14) * s} y={y - 6 * s - i * 34 * s - drop} s={1.15 * s} />
    })}
  </g>
)
