// ============================================================
// STORY SHORT TEST STILLS — "The Man Who Bought 12,150 Pudding Cups" (2026-12-02, job 20261202-0818_the-man-who-bought-12-150-pudding-cups)
// Character-con style (loophole story): cartoon acting, big readable faces (smug vs shocked), toy-diorama sets with
// outlines, warm bright 1999 supermarket palette (mint, butter yellow, cherry red, chocolate brown — little navy).
// Four example stills for the owner BEFORE voicing/drawing the whole video:
//   aisle     s5–s8  frozen-food aisle: David reads the miles offer on a freezer door while other shoppers walk past
//   pudding   s13    discount store: a wall of 25¢ chocolate pudding cups, David's "found it" moment
//   checkout  s16–17 the till: a conveyor mountain of pudding, two overflowing trolleys, a shocked cashier, smug David
//   cutting   s22–23 the charity hall: volunteers at long tables snipping barcodes, piles of paper squares, David with mail sacks
// No real logos (generic "CHOC PUDDING" packs, "FROZEN MEALS"); a label is only ever on an object, never a caption.
// ============================================================
import React from 'react'
import { Cast, act, handOf, LightPool, Cone, Grade, type At } from '../story/kit'
import { SW, SH, INK, BB, IN, Grad } from '../storyikea/props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const F = 200 // # a late frame so every pose has settled
const CHOC = ['#7A4A2E', '#5A3420', '#9A6440'] as const
const MINT = '#8EDCC0', CHERRY = '#E0483C', BUTTER = '#FFE08A'

// ------------------------------------------------------------ props
// # one chocolate pudding cup: foil lid with a pull tab, a ribbed plastic cup, a peek of pudding at the rim
const Cup: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30 -60 L30 -60 L22 0 L-22 0 Z" fill="#FFF6E8" stroke={INK} strokeWidth={4} />
    <path d="M-27 -44 L27 -44 L25 -30 L-25 -30 Z" fill={CHOC[0]} />
    {[-12, 0, 12].map((k) => <path key={k} d={`M${k} -26 L${k * 0.8} -4`} stroke="#E8DCC8" strokeWidth={3} />)}
    <ellipse cx={0} cy={-60} rx={32} ry={8} fill="#D8DCE4" stroke={INK} strokeWidth={4} />
    <path d="M24 -62 q16 -6 14 -18" stroke={INK} strokeWidth={3} fill="#C8CCD4" />
  </g>
)
// # a 4-pack: cardboard sleeve with the brown CHOC PUDDING band, a printed barcode on the side, four cups on top
const Pack: React.FC<{ x: number; y: number; s?: number; r?: number; code?: boolean }> = ({ x, y, s = 1, r = 0, code = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-48, -16, 16, 48].map((cx) => <Cup key={cx} x={cx} y={-34} s={0.62} />)}
    <rect x={-74} y={-40} width={148} height={40} rx={4} fill={BUTTER} stroke={INK} strokeWidth={4} />
    <rect x={-74} y={-30} width={148} height={16} fill={CHOC[1]} />
    <text x={-30} y={-17} textAnchor="middle" fill="#FFF2DC" style={BB(14)}>CHOC PUDDING</text>
    {code && <g transform="translate(40 -36)"><rect x={0} y={0} width={30} height={22} fill="#FFFFFF" stroke={INK} strokeWidth={2} />{[3, 6, 8, 12, 15, 17, 21, 24, 26].map((b) => <rect key={b} x={b} y={3} width={b % 3 ? 1.5 : 2.5} height={14} fill={INK} />)}</g>}
  </g>
)
// # scissors held at a hand point (blades pointing down-forward into the pack)
const Scissors: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle cx={-12} cy={-10} r={11} fill="none" stroke={CHERRY} strokeWidth={6} /><circle cx={12} cy={-10} r={11} fill="none" stroke={CHERRY} strokeWidth={6} /><path d="M-6 0 L14 56 M6 0 L-14 56" stroke="#A8B0BC" strokeWidth={7} strokeLinecap="round" /></g>
)
// # one volunteer bent over the table snipping: reachDown pose, scissors in the near hand, a pack under the blades
const Snipper: React.FC<{ who: string; x: number; y: number; s: number; flip?: boolean; face?: 'smiling' | 'thinking' }> = ({ who, x, y, s, flip, face = 'smiling' }) => {
  const pose = act(F, [[0, 'reachDown', face]]), at = P(x, y, s), h = handOf(pose, at, flip)
  return <g><Cast who={who} pose={pose} at={at} f={F} flip={flip} /><Scissors x={h.x} y={h.y} r={flip ? 20 : -20} s={s * 1.1} /></g>
}
// # a neat stack of packs (rows × cols) — the "pudding wall" building block
const PackStack: React.FC<{ x: number; y: number; rows: number; cols: number; s?: number; jitter?: number }> = ({ x, y, rows, cols, s = 1, jitter = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => <Pack key={`${r}-${c}`} x={c * 152 + (r % 2) * jitter} y={-r * 66} r={jitter ? ((r * 7 + c * 13) % 9) - 4 : 0} code={false} />))}
  </g>
)
// # a shopping trolley; `load` 0..1 heaps pudding packs above the basket
const Trolley: React.FC<{ x: number; y: number; s?: number; load?: number; flip?: boolean }> = ({ x, y, s = 1, load = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {load > 0 && <g>{Array.from({ length: Math.round(load * 14) }, (_, k) => <Pack key={k} x={-150 + (k % 4) * 80 + ((k >> 2) % 2) * 30} y={-200 - Math.floor(k / 4) * 46} s={0.62} r={((k * 11) % 15) - 7} code={false} />)}</g>}
    <path d="M-190 -230 L170 -230 L140 -70 L-160 -70 Z" fill="#DDE4EC" fillOpacity={0.55} stroke="#8A96A4" strokeWidth={7} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${-180 + k * 40} -230 L${-156 + k * 36} -70`} stroke="#8A96A4" strokeWidth={3} />)}
    {[0, 1, 2].map((k) => <path key={`h${k}`} d={`M${-186 + k * 8} ${-180 + k * 50} H${162 - k * 8}`} stroke="#8A96A4" strokeWidth={3} />)}
    <path d="M170 -230 L230 -290 H270" stroke={CHERRY} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M-160 -70 L-150 -20 H140" stroke="#8A96A4" strokeWidth={7} fill="none" />
    {[-130, 110].map((wx) => <circle key={wx} cx={wx} cy={-10} r={16} fill="#2A2A30" stroke={INK} strokeWidth={4} />)}
  </g>
)
// # supermarket hall: ceiling tiles + fluorescent strips, hanging aisle signs, checkered lino floor in perspective
const Hall: React.FC<{ id: string; floorY: number; wall?: string; signs?: string[] }> = ({ id, floorY, wall = '#F4EEDC', signs = [] }) => (
  <g>
    <Grad id={id} top="#E8EEF2" bottom={wall} h={floorY} />
    {Array.from({ length: 5 }, (_, r) => <rect key={r} x={0} y={r * 44} width={SW} height={3} fill="#C8D0D8" />)}
    {Array.from({ length: 12 }, (_, c) => <rect key={`c${c}`} x={c * 96} y={0} width={3} height={200} fill="#C8D0D8" />)}
    {[180, 540, 900].map((lx) => <g key={lx}><rect x={lx - 120} y={60} width={240} height={20} rx={8} fill="#FFFFF4" stroke="#A8B4C2" strokeWidth={3} /><path d={`M${lx - 120} 80 L${lx - 240} 520 L${lx + 240} 520 L${lx + 120} 80 Z`} fill="#FFFFF0" opacity={0.1} /></g>)}
    {signs.map((t, k) => { const sx = 220 + k * 640
      return <g key={t}><path d={`M${sx - 60} 80 V140 M${sx + 60} 80 V140`} stroke="#8A929E" strokeWidth={3} /><rect x={sx - 150} y={140} width={300} height={66} rx={10} fill={k ? CHERRY : '#3E9C80'} stroke={INK} strokeWidth={4} /><text x={sx} y={190} textAnchor="middle" fill="#FFFFFF" style={BB(48)}>{t}</text></g> })}
    <rect x={0} y={floorY} width={SW} height={SH - floorY} fill="#E8E2D2" />
    {Array.from({ length: 9 }, (_, r) => { const y0 = floorY + r * r * 9 + r * 26, h = 10 + r * 9
      return Array.from({ length: 14 }, (_, c) => ((r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 80 - (r % 2) * 40} y={y0} width={80} height={h} fill="#CFC6B2" /> : null)) })}
    <path d={`M180 ${floorY + 4} L90 ${SH} L260 ${SH} L320 ${floorY + 4} Z`} fill="#FFFFFF" opacity={0.18} />
    <path d={`M740 ${floorY + 4} L700 ${SH} L880 ${SH} L860 ${floorY + 4} Z`} fill="#FFFFFF" opacity={0.18} />
  </g>
)
// # glass-door freezer bank: frosted doors, handles, shelves of boxed frozen meals glowing cold-blue inside
const Freezers: React.FC<{ x: number; y: number; doors: number; w?: number; h?: number }> = ({ x, y, doors, w = 220, h = 760 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-h - 70} width={doors * w + 20} height={60} fill={MINT} stroke={INK} strokeWidth={5} />
    <text x={(doors * w) / 2} y={-h - 24} textAnchor="middle" fill={INK} style={BB(44)}>FROZEN MEALS</text>
    {Array.from({ length: doors }, (_, d) => <g key={d} transform={`translate(${d * w} 0)`}>
      <rect x={0} y={-h} width={w} height={h} fill="#CFE8F4" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((sh) => <g key={sh}><rect x={8} y={-h + 40 + sh * 180 + 130} width={w - 16} height={8} fill="#9AB8C8" />
        {[0, 1, 2].map((b) => <g key={b}><rect x={18 + b * 66} y={-h + 40 + sh * 180 + 40} width={58} height={90} rx={4} fill={[CHERRY, '#3E9C80', '#F2A83A', '#7A6ACC'][(d + sh + b) % 4]} stroke={INK} strokeWidth={3} /><rect x={24 + b * 66} y={-h + 40 + sh * 180 + 60} width={46} height={26} fill="#FFF6E8" /></g>)}</g>)}
      <path d={`M${w * 0.14} ${-h + 30} L${w * 0.5} ${-h * 0.45}`} stroke="#FFFFFF" strokeWidth={16} opacity={0.4} />
      <rect x={w - 26} y={-h * 0.62} width={10} height={160} rx={5} fill="#C8D0D8" stroke={INK} strokeWidth={3} />
    </g>)}
    <rect x={-10} y={0} width={doors * w + 20} height={36} fill="#7A8A98" stroke={INK} strokeWidth={4} />
  </g>
)

// ------------------------------------------------------------ shots
const Aisle: React.FC = () => (
  // # s5–s8: the offer card stuck on a freezer door; David leans in reading it (pointUp, smug — the idea lands), basket on
  // # his arm; behind him two shoppers walk past without a glance ("most shoppers kept walking"); cold light from the doors
  <g>
    <Hall id="a-hall" floorY={1240} signs={['AISLE 7', 'DAIRY']} />
    <Freezers x={-30} y={1240} doors={5} />
    <Cone id="a-c1" x={300} y0={420} y1={1240} w0={300} w1={700} color="#DFF4FF" o={0.28} />
    {/* # the promotion card on door 2 — big and readable, it IS the story object */}
    <g transform="translate(520 660) rotate(-3)">
      <rect x={-170} y={-150} width={340} height={300} rx={18} fill={BUTTER} stroke={INK} strokeWidth={7} />
      <rect x={-170} y={-150} width={340} height={70} rx={18} fill={CHERRY} stroke={INK} strokeWidth={7} />
      <text y={-98} textAnchor="middle" fill="#FFFFFF" style={BB(52)}>FLY FREE!</text>
      <text y={-14} textAnchor="middle" fill={INK} style={BB(64)}>BUY 10</text>
      <text y={58} textAnchor="middle" fill={INK} style={BB(64)}>= 500 MILES</text>
      <path d="M-70 96 l40 -18 l40 18 l40 -18" stroke={INK} strokeWidth={5} fill="none" />
      <g transform="translate(110 104) rotate(-14)"><path d="M-44 0 L44 0 L28 -10 L-16 -10 Z M-6 -10 L-26 -40 L-10 -40 L18 -10" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>
    </g>
    {/* # shoppers walking past (mid layer, smaller) */}
    <Cast who="pdShopA" pose={act(F, [[0, 'walkA', 'neutral']])} at={P(900, 1330, 0.62)} f={F} flip />
    <Trolley x={790} y={1330} s={0.5} flip />
    <Cast who="pdShopB" pose={act(F, [[0, 'phone', 'neutral']])} at={P(160, 1300, 0.55)} f={F} />
    {/* # David, foreground hero */}
    <LightPool id="a-lp" x={600} y={1650} rx={380} ry={80} color="#FFF4D8" o={0.35} />
    <Cast who="pdDavid" pose={act(F, [[0, 'pointUp', 'smug']])} at={P(640, 1660, 1.15)} f={F} />
    <ellipse cx={300} cy={1656} rx={110} ry={16} fill="#000" opacity={0.2} /><g transform="translate(300 1650)"><rect x={-90} y={-120} width={180} height={120} rx={10} fill={CHERRY} stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-70 + k * 46} -110 V-10`} stroke="#B8302A" strokeWidth={6} />)}<path d="M-70 -120 Q0 -220 70 -120" stroke={INK} strokeWidth={8} fill="none" /></g>
    <Grade id="a-g" tint="#DFF4FF" tintO={0.05} vig={0.38} />
  </g>
)

const Pudding: React.FC = () => (
  // # s13: a discount store shelf unit FULL of pudding 4-packs, one giant 25¢ shelf tag, David arms up (taDa, shocked joy)
  <g>
    <Hall id="p-hall" floorY={1300} wall="#FFF2D0" signs={['BARGAINS', 'SNACKS']} />
    {/* # shelf unit: 5 shelves packed with packs */}
    <rect x={30} y={300} width={1020} height={1000} fill="#F4D8A8" stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4].map((r) => <g key={r}>
      <PackStack x={110} y={490 + r * 190} rows={2} cols={7} s={0.92} />
      <rect x={30} y={496 + r * 190} width={1020} height={22} fill="#C89A5A" stroke={INK} strokeWidth={4} />
      {r % 2 === 0 && <g transform={`translate(${170 + r * 160} 532)`}><rect x={-34} y={r * 190 - 40} width={68} height={34} rx={4} fill={BUTTER} stroke={INK} strokeWidth={3} /><text y={r * 190 - 12} textAnchor="middle" fill={CHERRY} style={BB(30)}>25¢</text></g>}
    </g>)}
    {/* # the giant price sign the camera "finds" */}
    <g transform="translate(790 300) rotate(6)">
      <path d="M0 -40 V20" stroke="#8A929E" strokeWidth={5} />
      <circle r={150} cy={150} fill={BUTTER} stroke={INK} strokeWidth={8} />
      <circle r={124} cy={150} fill="none" stroke={CHERRY} strokeWidth={6} strokeDasharray="14 10" />
      <text y={200} textAnchor="middle" fill={CHERRY} style={BB(170)}>25¢</text>
      <text y={92} textAnchor="middle" fill={INK} style={BB(40)}>EACH</text>
    </g>
    <LightPool id="p-lp" x={460} y={1660} rx={420} ry={90} color="#FFF0C8" o={0.4} />
    <Trolley x={830} y={1720} s={0.85} load={0} flip />
    <Cast who="pdDavid" pose={act(F, [[0, 'taDa', 'shocked']])} at={P(420, 1700, 1.2)} f={F} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 120} 640 l${-20 + k * 20} -60`} stroke={BUTTER} strokeWidth={0} />)}
    <Grade id="p-g" tint="#FFE2A8" tintO={0.05} vig={0.36} />
  </g>
)

const Checkout: React.FC = () => (
  // # s16–17: the till — a conveyor heaped with pudding, two trolleys overflowing behind David, cashier frozen mid-scan
  // # (shocked, scanner in hand), David relaxed and smug; a 1999 wall calendar + "Y2K?" newspaper rack sells the excuse
  <g>
    <Hall id="c-hall" floorY={1260} wall="#FFEAD8" signs={['CHECKOUT 3', 'EXIT']} />
    {/* # back wall details: big windows to the car park at dusk-ish noon, a 1999 calendar, a newspaper rack */}
    {[0, 1, 2].map((k) => <g key={k}><rect x={60 + k * 340} y={330} width={300} height={360} fill="#BFE2F2" stroke={INK} strokeWidth={6} /><path d={`M${210 + k * 340} 330 V690`} stroke={INK} strokeWidth={4} /><path d={`M${90 + k * 340} 660 L${170 + k * 340} 360`} stroke="#FFFFFF" strokeWidth={12} opacity={0.5} /><rect x={80 + k * 340} y={600} width={120} height={56} rx={14} fill={['#E8735A', '#3E9C80', '#F2A83A'][k]} /></g>)}
    <g transform="translate(940 820)"><rect x={-90} y={-70} width={180} height={150} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-90} y={-70} width={180} height={40} fill={CHERRY} /><text y={-40} textAnchor="middle" fill="#FFFFFF" style={BB(34)}>MAY 1999</text>{Array.from({ length: 15 }, (_, k) => <rect key={k} x={-76 + (k % 5) * 32} y={-18 + Math.floor(k / 5) * 28} width={24} height={20} fill="#EDE6D8" />)}</g>
    <g transform="translate(130 1250)"><rect x={-80} y={-260} width={160} height={260} fill="#9A6440" stroke={INK} strokeWidth={5} />{[0, 1].map((k) => <g key={k}><rect x={-66} y={-240 + k * 120} width={132} height={100} fill="#F4F0E6" stroke={INK} strokeWidth={3} /><text y={-200 + k * 120} textAnchor="middle" fill={INK} style={BB(36)}>{k ? 'STOCK UP!' : 'Y2K?'}</text>{[0, 1, 2].map((l) => <rect key={l} x={-54} y={-186 + k * 120 + l * 12} width={108} height={5} fill="#B8B0A0" />)}</g>)}</g>
    {/* # cashier behind the counter (mid) */}
    <Cast who="pdCashier" pose={act(F, [[0, 'shock', 'shocked']])} at={P(820, 1480, 0.95)} f={F} flip />
    {/* # counter + conveyor in front of her, heaped with pudding */}
    <path d="M300 1330 L1080 1330 L1080 1480 L270 1480 Z" fill="#C84A3C" stroke={INK} strokeWidth={6} />
    <rect x={300} y={1300} width={780} height={34} fill="#3A3A40" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 22 }, (_, k) => <Pack key={k} x={360 + (k % 7) * 88 + (Math.floor(k / 7) % 2) * 40} y={1300 - Math.floor(k / 7) * 44} s={0.66} r={((k * 13) % 11) - 5} code={false} />)}
    <g transform="translate(980 1290)"><rect x={-50} y={-90} width={100} height={90} rx={8} fill="#5A6270" stroke={INK} strokeWidth={4} /><rect x={-38} y={-80} width={76} height={36} fill="#7AE8A0" stroke={INK} strokeWidth={3} /><text y={-52} textAnchor="middle" fill="#1E4A2A" style={BB(26)}>$3,000</text></g>
    {/* # trolleys + David (front) */}
    <Trolley x={225} y={1780} s={0.85} load={1} />
    <Cast who="pdDavid" pose={act(F, [[0, 'confident', 'smug']])} at={P(470, 1760, 1.15)} f={F} />
    <LightPool id="c-lp" x={540} y={1760} rx={460} ry={80} color="#FFF0D8" o={0.3} />
    <Grade id="c-g" tint="#FFD8B0" tintO={0.05} vig={0.38} />
  </g>
)

const Cutting: React.FC = () => (
  // # s22–23: a charity hall with bunting and a stage, three long folding tables; orange-vest volunteers snip barcodes off
  // # packs (scissors in hand), paper-square piles and stacked crates of pudding; David at the front with bulging mail sacks
  <g>
    <rect width={SW} height={1180} fill="#F2DCB8" />
    {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 108} y={0} width={54} height={1180} fill="#EBD2A8" />)}
    <rect x={0} y={150} width={SW} height={360} fill="#B8402E" stroke={INK} strokeWidth={6} /><rect x={140} y={170} width={800} height={340} fill="#F6E6C6" stroke={INK} strokeWidth={6} />
    <path d="M140 170 Q300 300 140 510 Z M940 170 Q780 300 940 510 Z" fill="#9A2E22" stroke={INK} strokeWidth={4} />
    <text x={540} y={300} textAnchor="middle" fill={INK} style={BB(64)}>COMMUNITY HALL</text>
    <text x={540} y={380} textAnchor="middle" fill="#9A2E22" style={IN(34, 800)}>VOLUNTEERS WELCOME</text>
    <path d="M0 110 Q135 170 270 110 T540 110 T810 110 T1080 110" stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 16 }, (_, k) => <path key={`b${k}`} d={`M${k * 68 + 10} ${112 + Math.sin(k) * 10} l30 0 l-15 40 Z`} fill={[CHERRY, BUTTER, MINT, '#7AB8E8'][k % 4]} stroke={INK} strokeWidth={2} />)}
    {/* # stacked crates of pudding at the back */}
    <PackStack x={40} y={1170} rows={8} cols={2} s={0.8} jitter={8} />
    <PackStack x={830} y={1170} rows={8} cols={2} s={0.8} jitter={8} />
    <rect x={0} y={1180} width={SW} height={SH - 1180} fill="#C89A62" />
    {Array.from({ length: 10 }, (_, k) => <rect key={`f${k}`} x={0} y={1180 + k * k * 8 + k * 20} width={SW} height={3} fill="#B08450" />)}
    {/* # back table row: three volunteers bent over a table, snipping (smaller = further away) */}
    {[[250, 'pdVolC', false], [540, 'pdVolA', false], [830, 'pdVolB', true]].map(([x, who, fl], k) => <Snipper key={k} who={who as string} x={x as number} y={1290} s={0.55} flip={fl as boolean} />)}
    <rect x={120} y={1200} width={840} height={26} fill="#F4F0E6" stroke={INK} strokeWidth={4} /><rect x={140} y={1226} width={800} height={14} fill="#D8D0C0" stroke={INK} strokeWidth={3} />
    {[200, 330, 470, 610, 750, 880].map((x, k) => <Pack key={k} x={x} y={1204} s={0.5} code={false} />)}
    {[[290, 1196, -24], [585, 1196, 20], [790, 1196, -18]].map(([x, y, r], k) => <g key={`bs${k}`}><Scissors x={x} y={y - 40} r={r} s={0.75} /><rect x={x + 26} y={y - 18} width={16} height={11} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} transform={`rotate(${r} ${x + 34} ${y - 12})`} /></g>)}
    {/* # front table: two bigger volunteers snipping, packs, paper-square piles */}
    <Snipper who="pdVolB" x={250} y={1620} s={0.85} />
    <Snipper who="pdVolA" x={830} y={1620} s={0.85} flip face="thinking" />
    <path d="M80 1420 H1000 L1020 1470 H60 Z" fill="#F4F0E6" stroke={INK} strokeWidth={6} />
    <rect x={60} y={1470} width={960} height={30} fill="#D8D0C0" stroke={INK} strokeWidth={4} />
    {[[200, 1430], [330, 1440], [700, 1430], [860, 1440]].map(([x, y], k) => <Pack key={k} x={x} y={y} s={0.8} r={(k * 7) % 9 - 4} />)}
    {[[450, 1440], [610, 1445]].map(([x, y], k) => <g key={`pile${k}`}>{Array.from({ length: 18 }, (_, j) => <g key={j} transform={`translate(${x + ((j * 37) % 70) - 35} ${y - Math.floor(j / 4) * 8}) rotate(${(j * 29) % 40 - 20})`}><rect x={-14} y={-10} width={28} height={20} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />{[-9, -5, -1, 3, 7].map((b) => <rect key={b} x={b} y={-6} width={2} height={12} fill={INK} />)}</g>)}</g>)}
    {[[310, 1418, -28], [770, 1418, 26]].map(([x, y, r], k) => <g key={`fs${k}`}><Scissors x={x} y={y - 70} r={r} s={1.3} /><g transform={`translate(${x + (k ? -60 : 60)} ${y - 40}) rotate(${r})`}><rect x={-20} y={-14} width={40} height={28} fill="#FFFFFF" stroke={INK} strokeWidth={2} />{[-12, -7, -2, 3, 8, 12].map((b) => <rect key={b} x={b} y={-9} width={2.5} height={18} fill={INK} />)}</g></g>)}
    {/* # David front centre with two bulging mail sacks of barcodes */}
    {[[300, 1880], [780, 1880]].map(([x, y], k) => <g key={`sack${k}`} transform={`translate(${x} ${y})`}><path d="M-110 0 Q-140 -160 -60 -210 L60 -210 Q140 -160 110 0 Z" fill="#C8B490" stroke={INK} strokeWidth={6} /><path d="M-60 -210 Q0 -240 60 -210" stroke={INK} strokeWidth={6} fill="#E8D8B0" /><text y={-90} textAnchor="middle" fill="#5A4A30" style={BB(44)}>MAIL</text>{Array.from({ length: 6 }, (_, j) => <rect key={j} x={-50 + j * 18} y={-238 - (j % 2) * 10} width={22} height={16} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} transform={`rotate(${j * 9 - 20} ${-40 + j * 18} -230)`} />)}</g>)}
    <Cast who="pdDavid" pose={act(F, [[0, 'thumbsUp', 'smiling']])} at={P(540, 1890, 1.0)} f={F} />
    <Grade id="h-g" tint="#FFD8A0" tintO={0.06} vig={0.4} />
  </g>
)

export const PuddingTest: React.FC<{ shot: string }> = ({ shot }) => (
  <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
    {shot === 'pudding' ? <Pudding /> : shot === 'checkout' ? <Checkout /> : shot === 'cutting' ? <Cutting /> : <Aisle />}
  </svg>
)
