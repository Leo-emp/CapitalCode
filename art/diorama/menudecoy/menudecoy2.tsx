// ============================================================
// SHORT v2 — "Why Restaurants Put One Very Expensive Dish on the Menu"
// (rebuilt 2026-11-18 under the owner's HARD RULES)
//   • never one scene: 9 illustrated settings, each fitted to its story beat —
//     dining room → harbour → café counter → camera-shop window → camera-shop counter →
//     table close-up → cooking-school kitchen → research library → candlelit table → casino floor
//   • never plain backgrounds: every setting is a detailed place (bricks, planks, shelves, windows, props)
//   • backgrounds stay STILL — nothing loops; things move only on a cue, then settle
//   • every line gets its own drawing; it leaves when its line ends and the next line brings new things in
//   • text is a small label at most — never the illustration, never a list
// Sourced: Simonson & Tversky 1992 (JMR); Yang, Kimes & Sessarego 2009 (Cornell); Attwood et al. 2020.
// ============================================================
import React from 'react'
import { lerp, on, pop } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Headline, Person, win } from '../shorts/hooks1117'

export const INK = '#2A1E17', CREAM = '#F7EBD7', GOLD = '#E8B954', WINE = '#9E2B3A', SAGE = '#7FB59A', WHITE = '#FFFFFF', NAVY = '#1F2E4A'

// ------------------------------------------------------------ textures (all still)
export const Bricks: React.FC<{ x: number; y: number; w: number; h: number; a: string; b: string; bw?: number; bh?: number }> = ({ x, y, w, h, a, b, bw = 90, bh = 40 }) => {
  const rows = Math.ceil(h / bh), cols = Math.ceil(w / bw) + 1
  return <g><rect x={x} y={y} width={w} height={h} fill={b} />{Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, k) => <rect key={`${r}-${k}`} x={x + k * bw - (r % 2) * bw / 2} y={y + r * bh} width={bw - 6} height={bh - 6} rx={3} fill={a} opacity={0.75 + ((r * 7 + k * 3) % 5) * 0.06} />))}</g>
}
export const Planks: React.FC<{ x: number; y: number; w: number; h: number; a: string; line: string; pw?: number }> = ({ x, y, w, h, a, line, pw = 70 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={a} />{Array.from({ length: Math.ceil(w / pw) }, (_, k) => <g key={k}><path d={`M${x + k * pw} ${y} V${y + h}`} stroke={line} strokeWidth={4} />{[0.3, 0.7].map((t, j) => <path key={j} d={`M${x + k * pw + 10} ${y + h * t + ((k * 13) % 30)} q${pw / 3} 8 ${pw - 20} 0`} stroke={line} strokeWidth={2} fill="none" opacity={0.5} />)}</g>)}</g>
)
export const Tiles: React.FC<{ x: number; y: number; w: number; h: number; a: string; b: string; s?: number }> = ({ x, y, w, h, a, b, s = 60 }) => (
  <g>{Array.from({ length: Math.ceil(h / s) }, (_, r) => Array.from({ length: Math.ceil(w / s) }, (_, k) => <rect key={`${r}-${k}`} x={x + k * s} y={y + r * s} width={s - 3} height={s - 3} fill={(r + k) % 2 ? a : b} />))}</g>
)
export const Shelf: React.FC<{ x: number; y: number; w: number; items: string[] }> = ({ x, y, w, items }) => (
  <g><rect x={x} y={y} width={w} height={12} fill="#6B4528" />{items.map((c, k) => <rect key={k} x={x + 12 + k * ((w - 24) / items.length)} y={y - 40 - (k % 3) * 12} width={(w - 24) / items.length - 10} height={40 + (k % 3) * 12} rx={4} fill={c} />)}</g>
)

// ------------------------------------------------------------ the settings
// # 1) DINING ROOM — brick wall, framed paintings, pendant lamps, wine shelf, booths, a table with the menu
export const DiningRoom: React.FC = () => (
  <g>
    <Bricks x={0} y={0} w={W} h={1180} a="#8C4A35" b="#5E2E22" />
    {[[200, 470], [880, 470]].map(([x, y], k) => <g key={k}><rect x={x - 110} y={y - 90} width={220} height={170} fill={GOLD} /><rect x={x - 96} y={y - 76} width={192} height={142} fill={k ? '#3E6E8E' : '#5E7E4A'} /><path d={`M${x - 96} ${y + 40} L${x - 30} ${y - 20} L${x + 20} ${y + 20} L${x + 60} ${y - 10} L${x + 96} ${y + 40} Z`} fill={k ? '#2A4E6A' : '#3E5E2A'} /><circle cx={x + 50} cy={y - 40} r={18} fill="#F2D18A" /></g>)}
    {[320, 540, 760].map((x) => <g key={x}><path d={`M${x} 0 V360`} stroke={INK} strokeWidth={4} /><path d={`M${x - 60} 410 Q${x} 340 ${x + 60} 410 Z`} fill={GOLD} /><circle cx={x} cy={440} r={60} fill="#FFE6A8" opacity={0.25} /></g>)}
    <rect x={380} y={560} width={320} height={200} fill="#4A2A1E" /><Shelf x={390} y={620} w={300} items={['#5A1A2A', '#2A4A2A', '#5A1A2A', '#C9A45C', '#2A4A2A', '#5A1A2A', '#2A4A2A']} /><Shelf x={390} y={720} w={300} items={['#2A4A2A', '#5A1A2A', '#5A1A2A', '#2A4A2A', '#C9A45C', '#5A1A2A']} />
    <Planks x={0} y={1180} w={W} h={H - 1180} a="#6B4528" line="#4A2E1A" />
    {[60, 820].map((x) => <g key={x}><rect x={x} y={860} width={200} height={300} rx={20} fill={WINE} /><rect x={x + 10} y={880} width={180} height={140} rx={14} fill="#B8404F" /></g>)}
    <rect x={300} y={1060} width={480} height={22} fill={CREAM} /><path d="M300 1082 L330 1180 M780 1082 L750 1180" stroke="#4A2E1A" strokeWidth={14} />
    {[380, 700].map((x) => <g key={x}><ellipse cx={x} cy={1050} rx={50} ry={12} fill={WHITE} /><path d={`M${x + 70} 1000 V1050 M${x + 60} 1000 H${x + 80}`} stroke="#C9CED6" strokeWidth={4} /></g>)}
  </g>
)
// # 2) HARBOUR — sea, pier planks, moored boats, crates, ropes, gulls (still)
export const Harbour: React.FC<{ boats?: boolean }> = ({ boats = true }) => (
  <g>
    <rect x={0} y={0} width={W} height={700} fill="#9EC9E6" />{[[160, 200], [480, 140], [820, 230]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={110} ry={34} fill={WHITE} opacity={0.85} /><ellipse cx={x + 60} cy={y - 18} rx={70} ry={30} fill={WHITE} opacity={0.85} /></g>)}
    <path d="M0 520 L180 420 L320 500 L520 380 L720 480 L900 400 L1080 470 V700 H0 Z" fill="#6E8C7A" />
    <rect x={0} y={700} width={W} height={560} fill="#2F6E8E" />{Array.from({ length: 14 }, (_, r) => Array.from({ length: 8 }, (_, k) => <path key={`${r}-${k}`} d={`M${k * 150 + (r % 2) * 70} ${720 + r * 38} q30 -10 60 0`} stroke="#9EC9E6" strokeWidth={3} fill="none" opacity={0.6} />))}
    {boats && [[200, 760, '#C0392B'], [860, 820, '#F2C14E']].map(([x, y, c], k) => <g key={k}><path d={`M${x as number - 120} ${y} H${x as number + 120} L${x as number + 90} ${y as number + 60} H${x as number - 90} Z`} fill={c as string} stroke={INK} strokeWidth={4} /><path d={`M${x} ${y} V${y as number - 200}`} stroke={INK} strokeWidth={6} /><path d={`M${x} ${y as number - 190} L${x as number + 100} ${y as number - 30} H${x} Z`} fill={CREAM} stroke={INK} strokeWidth={3} /></g>)}
    <Planks x={0} y={1220} w={W} h={H - 1220} a="#8A6A48" line="#5A4028" pw={90} />
    {[100, 260].map((x) => <g key={x}><rect x={x} y={1120} width={130} height={100} fill="#A9784A" stroke="#5A4028" strokeWidth={5} /><path d={`M${x} ${1120} L${x + 130} 1220 M${x + 130} 1120 L${x} 1220`} stroke="#5A4028" strokeWidth={4} /></g>)}
    <path d="M760 1220 V1090 M960 1220 V1090" stroke="#5A4028" strokeWidth={22} /><path d="M760 1110 Q860 1160 960 1110" stroke="#C9A45C" strokeWidth={8} fill="none" />
  </g>
)
// # 3) CAFÉ COUNTER — tiled wall, chalk menu board (pictures only), espresso machine, pastry case
export const CafeCounter: React.FC = () => (
  <g>
    <Tiles x={0} y={0} w={W} h={1000} a="#E9E2D2" b="#D9D0BC" s={54} />
    <rect x={120} y={430} width={840} height={260} rx={12} fill="#2E3A32" stroke="#6B4528" strokeWidth={14} />
    {[[260, 'cup'], [540, 'croissant'], [820, 'cake']].map(([x, k], i) => <g key={i} transform={`translate(${x} 560)`}>{k === 'cup' ? <g><path d="M-40 -30 H40 L30 40 H-30 Z" fill="none" stroke={CREAM} strokeWidth={5} /><path d="M40 -10 Q70 0 40 20" stroke={CREAM} strokeWidth={5} fill="none" /></g> : k === 'croissant' ? <path d="M-60 20 Q0 -60 60 20 Q0 0 -60 20 Z" fill="none" stroke={CREAM} strokeWidth={5} /> : <g><path d="M-50 30 H50 V-10 H-50 Z" fill="none" stroke={CREAM} strokeWidth={5} /><path d="M-50 -10 L0 -40 L50 -10" stroke={CREAM} strokeWidth={5} fill="none" /></g>}</g>)}
    <Tiles x={0} y={1300} w={W} h={620} a="#B5876A" b="#9E7257" s={90} /><rect x={0} y={1000} width={W} height={300} fill="#7A4E2E" /><Planks x={0} y={1000} w={W} h={60} a="#9A6A42" line="#5E3B22" pw={110} />
    <g transform="translate(860 920)"><rect x={-110} y={-140} width={220} height={140} rx={14} fill="#B8BEC6" stroke={INK} strokeWidth={4} /><rect x={-70} y={-110} width={140} height={40} rx={6} fill="#6E7680" /><path d="M-40 0 V30 M40 0 V30" stroke={INK} strokeWidth={10} /></g>
    <g transform="translate(220 940)"><rect x={-150} y={-90} width={300} height={90} rx={10} fill="#DCEAF2" opacity={0.7} stroke={INK} strokeWidth={4} />{[-100, -30, 40, 110].map((x, k) => <ellipse key={k} cx={x} cy={-30} rx={28} ry={16} fill={['#E3A857', '#C0392B', '#F2D18A', '#8E5BD8'][k]} />)}</g>
  </g>
)
// # 4) CAMERA-SHOP WINDOW — a street shopfront: awning, window display, door, pavement
export const CameraWindow: React.FC = () => (
  <g>
    <Bricks x={0} y={0} w={W} h={1240} a="#7E8A9A" b="#5A6474" bw={110} bh={44} />
    <path d="M60 300 H1020 L980 400 H100 Z" fill={WINE} />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${100 + k * 76} 400 V300`} stroke={CREAM} strokeWidth={20} opacity={0.5} />)}
    <text x={540} y={290} textAnchor="middle" fill={CREAM} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 10 }}>CAMERAS</text>
    <rect x={90} y={420} width={900} height={560} fill="#1E2A38" stroke="#C9A45C" strokeWidth={14} />
    {[[0, 0], [1, 0], [2, 0]].map(([k]) => <rect key={k} x={110 + k * 290} y={880} width={270} height={20} fill="#C9A45C" opacity={0.6} />)}
    <rect x={0} y={1240} width={W} height={60} fill="#9A9EA6" /><Tiles x={0} y={1300} w={W} h={620} a="#8C9098" b="#7E828A" s={90} />
  </g>
)
// # 5) CAMERA-SHOP COUNTER — inside: glass counter, shelves of lenses & boxes, poster, spotlights
export const CameraCounter: React.FC = () => (
  <g>
    <rect x={0} y={0} width={W} height={1100} fill="#3E4A5A" /><Planks x={0} y={0} w={W} h={1100} a="#46536A" line="#38445A" pw={120} />
    {[480, 640, 800].map((y, r) => <Shelf key={r} x={80} y={y} w={920} items={['#222', '#555', '#C9A45C', '#222', '#8E5BD8', '#555', '#222', '#3FA9F5', '#555']} />)}
    {[200, 540, 880].map((x) => <g key={x}><path d={`M${x} 0 V120`} stroke="#222" strokeWidth={6} /><path d={`M${x - 40} 150 L${x} 110 L${x + 40} 150 Z`} fill="#222" /></g>)}
    <rect x={0} y={1100} width={W} height={200} fill="#2A3240" /><rect x={60} y={940} width={960} height={200} rx={10} fill="#DCEAF2" opacity={0.35} stroke="#C9CED6" strokeWidth={6} />
    <Tiles x={0} y={1300} w={W} h={620} a="#2A3240" b="#323B4A" s={100} />
  </g>
)
// # 6) TABLE CLOSE-UP — white tablecloth, cutlery, glasses, bread basket, the menu in the middle
export const TableClose: React.FC = () => (
  <g>
    <Bricks x={0} y={0} w={W} h={560} a="#8C4A35" b="#5E2E22" />
    <rect x={0} y={560} width={W} height={1360} fill="#F3EEE4" />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 100} 560 V1920`} stroke="#E4DCCB" strokeWidth={3} />)}{Array.from({ length: 14 }, (_, r) => <path key={r} d={`M0 ${600 + r * 100} H1080`} stroke="#E4DCCB" strokeWidth={3} />)}
    <g transform="translate(150 1150)"><ellipse rx={110} ry={40} fill={WHITE} stroke="#D9CFBC" strokeWidth={5} /><ellipse rx={70} ry={24} fill="#F3EEE4" /></g>
    <path d="M60 1040 V1260 M50 1040 V1100 M70 1040 V1100" stroke="#B9BEC6" strokeWidth={6} />
    {/* # gingham cloth, candles, salt & pepper, a vase of flowers, napkins, a chair back — a laid, lived-in table */}
    {Array.from({ length: 14 }, (_, k) => <rect key={`v${k}`} x={k * 80} y={560} width={40} height={1360} fill="#C0392B" opacity={0.12} />)}
    {Array.from({ length: 17 }, (_, k) => <rect key={`h${k}`} x={0} y={580 + k * 80} width={W} height={40} fill="#C0392B" opacity={0.12} />)}
    {[110, 220].map((x) => <g key={x} transform={`translate(${x} 760)`}><rect x={-16} y={-110} width={32} height={110} fill={CREAM} stroke="#C9A45C" strokeWidth={3} /><path d="M0 -150 Q14 -128 0 -110 Q-14 -128 0 -150 Z" fill={GOLD} /><circle cy={-128} r={46} fill={GOLD} opacity={0.18} /><ellipse cy={2} rx={34} ry={10} fill="#C9A45C" /></g>)}
    <g transform="translate(960 780)"><path d="M-40 0 Q-54 -80 -24 -120 H24 Q54 -80 40 0 Z" fill="#3E6E8E" stroke={INK} strokeWidth={4} />{[[-46, -170, '#C0392B'], [0, -196, '#F2C14E'], [46, -166, '#E58FA8'], [-20, -150, '#8E5BD8']].map(([x, y, c], k) => <g key={k}><path d={`M0 -120 L${x} ${y}`} stroke="#3E5E2A" strokeWidth={6} /><circle cx={x as number} cy={y as number} r={24} fill={c as string} stroke={INK} strokeWidth={3} /></g>)}</g>
    {[[420, '#F7F7F7'], [480, '#3A3A3A']].map(([x, c]) => <g key={x as number} transform={`translate(${x} 1620)`}><path d="M-18 0 V-60 Q0 -84 18 -60 V0 Z" fill={c as string} stroke={INK} strokeWidth={4} /></g>)}
    {[200, 880].map((x) => <path key={x} d={`M${x - 70} 1700 L${x} 1640 L${x + 70} 1700 Z`} fill={WINE} stroke={INK} strokeWidth={3} />)}
    <g transform="translate(540 1860)"><path d="M-260 60 V-40 Q-260 -90 -200 -90 H200 Q260 -90 260 -40 V60" fill="#6B4528" stroke="#3E2616" strokeWidth={8} />{[-150, -50, 50, 150].map((x) => <path key={x} d={`M${x} -80 V60`} stroke="#3E2616" strokeWidth={10} />)}</g>
    <g transform="translate(930 1110)"><path d="M-40 -110 H40 L30 0 H-30 Z" fill="#DCEAF2" opacity={0.7} stroke="#B9BEC6" strokeWidth={4} /><path d="M0 0 V70 M-30 70 H30" stroke="#B9BEC6" strokeWidth={6} /></g>
    <g transform="translate(900 1400)"><path d="M-90 0 Q0 -60 90 0 L70 60 H-70 Z" fill="#C9A45C" stroke="#8A6A3A" strokeWidth={4} />{[-40, 0, 40].map((x) => <ellipse key={x} cx={x} cy={-12} rx={34} ry={18} fill="#E3A857" />)}</g>
  </g>
)
// # 7) COOKING-SCHOOL KITCHEN — steel counters, pots on a rack, chefs' hats, tiled wall, pass window
export const Kitchen: React.FC = () => (
  <g>
    <Tiles x={0} y={0} w={W} h={1080} a="#F1F4F6" b="#E2E8EC" s={60} />
    <rect x={0} y={360} width={W} height={16} fill="#9AA6B0" />{[150, 290, 430, 640, 800, 940].map((x, k) => <g key={x}><path d={`M${x} 376 V430`} stroke="#6E7680" strokeWidth={4} /><path d={`M${x - 40} 430 H${x + 40} V${470 + (k % 2) * 30} Q${x} ${500 + (k % 2) * 30} ${x - 40} ${470 + (k % 2) * 30} Z`} fill={['#C0392B', '#B9BEC6', '#E3A857'][k % 3]} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={260} y={520} width={560} height={260} fill="#2A3238" stroke="#9AA6B0" strokeWidth={10} /><text x={540} y={500} textAnchor="middle" fill="#6E7680" style={{ font: '400 34px "Bebas Neue"', letterSpacing: 6 }}>COOKING SCHOOL</text>
    <rect x={0} y={1080} width={W} height={240} fill="#B9C2CA" /><rect x={0} y={1080} width={W} height={20} fill="#DCE3E8" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 175} y={1140} width={150} height={150} rx={6} fill="#A6B0B8" stroke="#8C969E" strokeWidth={3} />)}
    <Tiles x={0} y={1320} w={W} h={600} a="#C9CFD4" b="#BCC3C9" s={90} />
    {/* # the kitchen floor: a steel range with pots, a prep table with vegetables, a crate of produce */}
    <g transform="translate(200 1870)"><rect x={-180} y={-200} width={360} height={300} rx={10} fill="#5E6870" stroke={INK} strokeWidth={5} /><rect x={-160} y={-70} width={320} height={150} rx={8} fill="#2A3238" />{[-90, 90].map((x) => <g key={x}><ellipse cx={x} cy={-200} rx={66} ry={14} fill="#1A1E22" /><path d={`M${x - 70} -210 H${x + 70} V-300 Q${x} -320 ${x - 70} -300 Z`} fill={x < 0 ? '#C0392B' : '#B9BEC6'} stroke={INK} strokeWidth={4} /><path d={`M${x - 20} -330 q-10 -30 6 -56 M${x + 16} -330 q10 -30 -6 -60`} stroke="#E8ECEF" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" /></g>)}{[-110, -40, 40, 110].map((x) => <circle key={x} cx={x} cy={-130} r={14} fill="#C9A45C" stroke={INK} strokeWidth={3} />)}</g>
    <g transform="translate(830 1810)"><rect x={-220} y={-120} width={440} height={30} fill="#DCE3E8" stroke="#8C969E" strokeWidth={4} /><path d="M-200 -90 V200 M200 -90 V200 M-200 100 H200" stroke="#8C969E" strokeWidth={12} /><rect x={-160} y={-170} width={200} height={50} rx={8} fill="#C9A06A" stroke="#8A6A3A" strokeWidth={4} />{[[-130, '#E67E22'], [-90, '#E67E22'], [-40, '#2ECC71']].map(([x, c], k) => <path key={k} d={`M${x} -150 l40 -10 l-36 22 Z`} fill={c as string} stroke={INK} strokeWidth={2} />)}{[90, 150].map((x) => <circle key={x} cx={x} cy={-150} r={30} fill="#E74C3C" stroke={INK} strokeWidth={3} />)}<path d="M20 -176 L120 -200" stroke="#B9BEC6" strokeWidth={10} strokeLinecap="round" /><path d="M-30 50 h140 v-30 h-140 Z M-10 20 q10 -40 30 0 M40 20 q10 -40 30 0" fill="#7FB59A" stroke={INK} strokeWidth={3} /></g>
    <g transform="translate(520 1880)"><rect x={-110} y={-80} width={220} height={120} fill="#A9784A" stroke="#5A4028" strokeWidth={5} /><path d="M-110 -40 H110" stroke="#5A4028" strokeWidth={4} />{[-70, -20, 30, 80].map((x, k) => <circle key={x} cx={x} cy={-90} r={26} fill={['#E74C3C', '#F1C40F', '#2ECC71', '#E67E22'][k]} stroke={INK} strokeWidth={3} />)}</g>
  </g>
)
// # 8) RESEARCH LIBRARY — tall bookshelves, reading lamp, desk with papers, ladder
export const Library: React.FC = () => (
  <g>
    <rect x={0} y={0} width={W} height={1300} fill="#4A3426" />
    {Array.from({ length: 7 }, (_, r) => <Shelf key={r} x={40} y={300 + r * 140} w={1000} items={Array.from({ length: 16 }, (_, k) => ['#7A2A2A', '#2A4A6A', '#3E5E2A', '#C9A45C', '#5A3A6A', '#8A5A2A'][(r * 5 + k * 3) % 6])} />)}
    <path d="M820 280 L900 1300 M900 280 L980 1300" stroke="#8A5A34" strokeWidth={12} />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${830 + k * 10} ${400 + k * 120} H${910 + k * 10}`} stroke="#8A5A34" strokeWidth={8} />)}
    <Planks x={0} y={1300} w={W} h={620} a="#6B4528" line="#4A2E1A" pw={100} />
  </g>
)
// # 9) CANDLELIT TABLE — night: dark-green wainscot, window with city lights, candle, plates
export const CandleTable: React.FC = () => (
  <g>
    <rect x={0} y={0} width={W} height={900} fill="#1F3A2E" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110 + 10} y={600} width={90} height={300} rx={6} fill="#264537" stroke="#16291F" strokeWidth={4} />)}
    <rect x={620} y={120} width={360} height={420} fill="#0E1A2A" stroke="#C9A45C" strokeWidth={12} />{Array.from({ length: 30 }, (_, k) => <rect key={k} x={640 + (k % 6) * 56} y={300 + Math.floor(k / 6) * 44} width={22} height={18} fill={k % 4 ? '#F2D18A' : '#3E5A7A'} opacity={0.8} />)}<path d="M800 120 V540 M620 330 H980" stroke="#C9A45C" strokeWidth={8} />
    <rect x={0} y={900} width={W} height={1020} fill="#E9E0CF" />{Array.from({ length: 11 }, (_, k) => <path key={k} d={`M${k * 100} 900 V1920`} stroke="#DCD2BE" strokeWidth={3} />)}
    {/* # the laid table: lace-edged cloth, a flower vase, wine glasses, folded napkins, side plates, a bread basket */}
    {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={k * 50 + 25} cy={912} r={16} fill="#F7F1E4" stroke="#DCD2BE" strokeWidth={3} />)}
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 11 }, (_, k) => <circle key={`${r}-${k}`} cx={k * 100 + 50} cy={980 + r * 100} r={10} fill="none" stroke="#DCD2BE" strokeWidth={3} />))}
    <g transform="translate(940 1060)"><path d="M-34 0 Q-44 -60 -20 -90 H20 Q44 -60 34 0 Z" fill="#3E6E8E" stroke={INK} strokeWidth={4} />{[[-30, -130, '#C0392B'], [0, -150, '#F2C14E'], [30, -128, '#E58FA8']].map(([x, y, c], k) => <g key={k}><path d={`M0 -90 L${x} ${y}`} stroke="#3E5E2A" strokeWidth={5} /><circle cx={x as number} cy={y as number} r={18} fill={c as string} /></g>)}</g>
    {[300, 780].map((x) => <g key={x} transform={`translate(${x} 1000)`}><path d="M-26 -70 H26 Q26 -20 0 -10 Q-26 -20 -26 -70 Z" fill="#7A1E2E" opacity={0.85} stroke="#B9BEC6" strokeWidth={3} /><path d="M0 -10 V30 M-20 30 H20" stroke="#B9BEC6" strokeWidth={5} /></g>)}
    {[120, 960].map((x) => <g key={x} transform={`translate(${x} 1480)`}><ellipse rx={80} ry={26} fill={WHITE} stroke="#D9CFBC" strokeWidth={4} /><path d="M-30 -6 L0 -30 L30 -6 Z" fill={WINE} /></g>)}
    <g transform="translate(560 1520)"><path d="M-110 0 Q0 -70 110 0 L90 60 H-90 Z" fill="#C9A45C" stroke="#8A6A3A" strokeWidth={4} />{[-50, 0, 50].map((x) => <ellipse key={x} cx={x} cy={-14} rx={40} ry={20} fill="#E3A857" stroke="#B07A3A" strokeWidth={3} />)}</g>
    <g transform="translate(160 1080)"><rect x={-14} y={-90} width={28} height={90} fill={CREAM} /><path d="M0 -130 Q12 -110 0 -90 Q-12 -110 0 -130 Z" fill={GOLD} /><circle cy={-110} r={60} fill={GOLD} opacity={0.15} /></g>
  </g>
)
// # 10) CASINO FLOOR (CTA) — patterned carpet, slot machines, chandeliers
export const CasinoFloor: React.FC = () => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#3A0D1A" />
    {Array.from({ length: 20 }, (_, r) => Array.from({ length: 12 }, (_, k) => <path key={`${r}-${k}`} d={`M${k * 95 + (r % 2) * 47} ${1100 + r * 44} l24 -18 l24 18 l-24 18 Z`} fill={(r + k) % 3 ? '#6A1A2A' : '#C9A45C'} opacity={0.7} />))}
    {[180, 540, 900].map((x) => <g key={x}><path d={`M${x} 0 V160`} stroke="#C9A45C" strokeWidth={4} /><path d={`M${x - 80} 200 Q${x} 140 ${x + 80} 200 L${x + 50} 240 H${x - 50} Z`} fill="#C9A45C" />{[-60, -20, 20, 60].map((d) => <circle key={d} cx={x + d} cy={250} r={8} fill="#FFE6A8" />)}</g>)}
    {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${130 + k * 205} 1050)`}><rect x={-80} y={-300} width={160} height={300} rx={18} fill="#2A0A12" stroke="#C9A45C" strokeWidth={5} /><rect x={-60} y={-270} width={120} height={80} rx={8} fill={['#FF5C8A', '#3FD0C9', '#F2C14E'][k % 3]} /></g>)}
  </g>
)

// ------------------------------------------------------------ foreground objects
export const Menu: React.FC<{ x: number; y: number; s?: number; glow?: number; hi?: number; rows?: [string, string][]; dollar?: boolean; o?: number }> = ({ x, y, s = 1, glow = 0, hi = -1, rows = [['LOBSTER', '$120'], ['STEAK', '$38'], ['SALMON', '$29'], ['PASTA', '$22']], dollar = true, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-200} y={-270} width={400} height={540} rx={16} fill={CREAM} stroke={GOLD} strokeWidth={8} />
    <path d="M-120 -220 Q0 -250 120 -220" stroke={WINE} strokeWidth={6} fill="none" /><circle cy={-200} r={16} fill={WINE} />
    {rows.map(([n, p], k) => { const y0 = -130 + k * 100, top = k === 0
      return <g key={k}>
        {top && <rect x={-180} y={y0 - 50} width={360} height={84} rx={10} fill={GOLD} opacity={0.3 + 0.6 * glow} />}
        {k === hi && <rect x={-180} y={y0 - 50} width={360} height={84} rx={10} fill="none" stroke={WINE} strokeWidth={6} />}
        {/* # a tiny dish drawing on each line, so the menu is pictures, not a word list */}
        <g transform={`translate(-140 ${y0 - 8})`}>{k === 0 ? <path d="M-24 6 Q0 -26 24 6 L14 14 L0 4 L-14 14 Z" fill="#E5484D" /> : k === 1 ? <ellipse rx={24} ry={14} fill="#8A4A2A" /> : k === 2 ? <path d="M-26 0 Q0 -16 26 0 Q0 16 -26 0 Z" fill="#F28C6A" /> : <path d="M-22 8 Q0 -20 22 8 Z" fill="#E3B857" />}</g>
        <text x={-100} y={y0 + 6} fill={INK} style={{ font: `400 ${top ? 46 : 40}px "Bebas Neue"` }}>{n}</text>
        <text x={170} y={y0 + 6} textAnchor="end" fill={top ? WINE : INK} style={{ font: `400 ${top ? 54 : 44}px "Bebas Neue"` }}>{dollar ? p : p.replace('$', '')}</text>
      </g> })}
  </g>
)
export const Lobster: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse rx={150} ry={40} fill={WHITE} stroke="#D9CFBC" strokeWidth={5} />
    <path d="M-90 -10 Q-20 -70 60 -30 Q90 -20 110 -40 L100 0 Q60 20 -80 10 Z" fill="#E5484D" stroke="#8A1E2A" strokeWidth={4} />
    <path d="M110 -40 L150 -80 M110 -40 L160 -30" stroke="#E5484D" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={-40} cy={10} rx={30} ry={10} fill="#7FB59A" />
  </g>
)
export const PriceTag: React.FC<{ x: number; y: number; t: string; col?: string; s?: number; rot?: number; o?: number }> = ({ x, y, t, col = GOLD, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}><path d="M-90 -40 H70 L110 0 L70 40 H-90 Z" fill={col} stroke={INK} strokeWidth={4} /><circle cx={76} cy={0} r={8} fill={INK} /><text x={-12} y={18} textAnchor="middle" fill={INK} style={{ font: '400 52px "Bebas Neue"' }}>{t}</text></g>
)
export const Cam: React.FC<{ x: number; y: number; s?: number; col?: string; o?: number }> = ({ x, y, s = 1, col = '#333', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-80} y={-50} width={160} height={100} rx={14} fill={col} stroke={CREAM} strokeWidth={4} /><rect x={-40} y={-72} width={60} height={26} rx={6} fill={col} stroke={CREAM} strokeWidth={4} /><circle r={34} fill="#111" stroke={CREAM} strokeWidth={5} /><circle r={14} fill="#4A6FA5" /><circle cx={56} cy={-30} r={8} fill={GOLD} /></g>
)
export const Cup: React.FC<{ x: number; y: number; s: number; col: string; hi?: number }> = ({ x, y, s, col, hi = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 -110 H50 L38 0 H-38 Z" fill={col} stroke={INK} strokeWidth={5} /><rect x={-56} y={-126} width={112} height={20} rx={8} fill={WHITE} stroke={INK} strokeWidth={4} /><rect x={-50} y={-70} width={100} height={30} fill={CREAM} opacity={0.6} />{hi > 0 && <ellipse cy={-50} rx={90} ry={110} fill="none" stroke={GOLD} strokeWidth={8} opacity={hi} />}</g>
)
// # layout (owner: drawings big and filling the frame, no bare floor): every piece lays its drawings 1.25× and lower
// # (a fixed layout, never animated — no zoom); the settings themselves stay put via the inverse transform
const Fg: React.FC<{ children: React.ReactNode }> = ({ children }) => <g transform="translate(540 20) scale(1.25) translate(-540 -20)">{children}</g>
const Bg: React.FC<{ children: React.ReactNode }> = ({ children }) => <g transform="translate(540 20) scale(0.8) translate(-540 -20)">{children}</g>
// # a line's window: in when the line starts, out when the next one starts
const Ln = (f: number, a: number, b: number) => win(f, a, b, 6)

// ============================================================ PIECE 1 — HOOK in the DINING ROOM (s1–s4)
const MnHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), menu = c('s1:menu'), crazy = c('s1:crazy'), order = c('s1:order'), smart = c('s1:smart')
  const s2 = c('s2'), huge2 = c('s2:huge'), price2 = c('s2:price'), s3 = c('s3'), sell = c('s3:sell'), everything = c('s3:everything'), cheap = c('s3:cheap'), s4 = c('s4'), end = c('s5')
  return (
    <g>
<Fg>
      <Bg><TallStage id="mh2" f={f} /></Bg><Bg><DiningRoom /></Bg>
      {/* # s1: the menu opens on the table, the lobster price glows, then you point at the steak */}
      <g opacity={Ln(f, s1, s2)}>
        <Menu x={560} y={760} s={0.9} glow={on(f, crazy, 10)} hi={f >= order ? 1 : -1} />
        <g opacity={on(f, smart, 6)} transform={`translate(860 560) scale(${pop(f, smart)})`}><circle r={46} fill={SAGE} /><path d="M-18 0 l12 14 l26 -30" stroke={WHITE} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      </g>
      {/* # s2: the lobster plate itself arrives with its huge price tag */}
      <g opacity={Ln(f, s2, s3)}><Lobster x={540} y={1020} s={lerp(1.0, 1.3, on(f, huge2, 10))} /><g opacity={on(f, price2, 6)}><PriceTag x={560} y={760} t="$120" col={WINE} s={1.4 * pop(f, price2)} rot={-6} /></g></g>
      {/* # s3: nobody orders it — it sits untouched while the cheaper plates fly out */}
      <g opacity={Ln(f, s3, s4)}>
        <Lobster x={540} y={1030} s={1.1} o={1 - 0.4 * on(f, sell, 8)} />
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, everything + k * 4, 6)} transform={`translate(${lerp(540, 200 + k * 340, on(f, everything + k * 4, 12))} ${lerp(1030, 720, on(f, everything + k * 4, 12))})`}><ellipse rx={80} ry={24} fill={WHITE} stroke="#D9CFBC" strokeWidth={4} /><ellipse cx={0} cy={-8} rx={40} ry={14} fill={['#8A4A2A', '#F28C6A', '#E3B857'][k]} /></g>)}
        <g opacity={on(f, cheap, 6)}><PriceTag x={540} y={600} t="LOOKS CHEAP" col={SAGE} s={0.8} /></g>
      </g>
      {/* # s4: a waiter leans in with a little secret card */}
      <g opacity={Ln(f, s4, end + 6)}><g transform={`translate(700 880) scale(${pop(f, s4)})`}><rect x={-90} y={-60} width={180} height={120} rx={10} fill={CREAM} stroke={GOLD} strokeWidth={5} /><path d="M-90 -60 L0 10 L90 -60" stroke={GOLD} strokeWidth={5} fill="none" /><circle cy={10} r={14} fill={WINE} /></g></g>
      <Person f={f} who="buyer" beats={[[s1, 'read', 'neutral'], [crazy, 'shock', 'shocked'], [order, 'point', 'smiling'], [smart, 'confident', 'smug'], [s2, 'think', 'thinking'], [s4, 'lookFar', 'thinking']]} x={250} y={1290} s={0.86} />
      </Fg>
      <Headline f={f} y={300} lines={[[crazy, 'ONE CRAZY PRICE', GOLD, 140], [s2, 'WHY IS IT THERE?', WHITE, 130], [sell, 'NOT THERE TO SELL', GOLD, 120], [s4, 'THE SECRET', WHITE, 140]]} />
    </g>
  )
}

// ============================================================ PIECE 2 — the ANCHOR at the HARBOUR (s5–s7), the MIDDLE at the CAFÉ (s8)
const MnAnchor: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), anchor = c('s5:anchor'), s6 = c('s6'), big6 = c('s6:big'), brain6 = c('s6:brain'), num6 = c('s6:number'), compares = c('s6:compares'), s7 = c('s7'), cheap7 = c('s7:cheap'), high = c('s7:high'), normal = c('s7:normal'), fair = c('s7:fair')
  const s8 = c('s8'), second8 = c('s8:second'), sneak8 = c('s8:sneakier'), three = c('s8:three'), middle = c('s8:middle'), s9 = c('s9')
  const harbour = 1 - on(f, s8 - 4, 8), cafe = on(f, s8 - 4, 8)
  const drop = on(f, anchor, 16)
  return (
    <g>
<Fg>
      <Bg><TallStage id="ma2" f={f} /></Bg>
      <g opacity={harbour}>
        <Bg><Harbour /></Bg>
        {/* # s5: a huge anchor stamped $120 drops from a boat into the water */}
        <g opacity={Ln(f, s5, s6)} transform={`translate(560 ${lerp(380, 900, drop)})`}>
          <path d="M0 -160 V130 M-120 50 Q-110 160 0 160 Q110 160 120 50 M-70 -110 H70" stroke="#5A6474" strokeWidth={26} fill="none" strokeLinecap="round" /><circle cy={-185} r={30} fill="none" stroke="#5A6474" strokeWidth={14} />
          <PriceTag x={0} y={-40} t="$120" col={WINE} s={0.9} />
        </g>
        {/* # s6: the anchor holds the boat in place — every other price is measured from it (a rope + ruler) */}
        <g opacity={Ln(f, s6, s7)}>
          <path d="M560 760 V1000" stroke="#C9A45C" strokeWidth={8} /><g opacity={on(f, big6, 6)} transform="translate(560 1020)"><path d="M0 -60 V50 M-50 20 Q-45 70 0 70 Q45 70 50 20" stroke="#5A6474" strokeWidth={18} fill="none" /></g>
          <g opacity={on(f, num6, 6)} transform={`translate(560 820) scale(${pop(f, num6)})`}><PriceTag x={0} y={0} t="$120" col={WINE} s={0.7} /></g>
          <g opacity={on(f, brain6, 6)} transform={`translate(860 640) scale(${pop(f, brain6)})`}><path d="M-70 10 Q-80 -60 -20 -70 Q0 -100 40 -76 Q90 -70 80 -10 Q90 40 40 50 Q0 70 -30 50 Q-80 50 -70 10 Z" fill="#F2A7B5" stroke={INK} strokeWidth={5} /><path d="M0 -70 Q-10 -10 10 50 M-50 -20 Q-20 -10 -30 20 M40 -40 Q20 -10 50 20" stroke="#C9707F" strokeWidth={5} fill="none" /></g>
          <g opacity={on(f, compares, 6)}>{[0, 1, 2, 3, 4].map((k) => <g key={k}><path d={`M${360 + k * 100} 640 V${680}`} stroke={CREAM} strokeWidth={6} /></g>)}<path d="M360 660 H760" stroke={CREAM} strokeWidth={6} /><PriceTag x={360} y={590} t="$120" col={WINE} s={0.55} /></g>
        </g>
        {/* # s7: on a balance at the pier, $120 makes the $38 steak look light */}
        <g opacity={Ln(f, s7, s8)} transform="translate(600 900)">
          <path d="M0 300 V-10" stroke="#8A6A48" strokeWidth={16} />
          <g transform={`rotate(${-lerp(0, 14, on(f, high, 14))})`}><path d="M-200 -10 H200" stroke="#8A6A48" strokeWidth={14} /><g transform="translate(-190 -10)"><path d="M0 0 L-60 120 H60 Z" fill="none" stroke="#8A6A48" strokeWidth={5} /><Lobster x={0} y={150} s={0.5} /></g><g opacity={on(f, normal, 6)} transform="translate(190 -10)"><path d="M0 0 L-60 120 H60 Z" fill="none" stroke="#8A6A48" strokeWidth={5} /><ellipse cx={0} cy={150} rx={60} ry={18} fill={WHITE} /><ellipse cx={0} cy={140} rx={34} ry={12} fill="#8A4A2A" /></g></g>
          <g opacity={on(f, fair, 6)}><PriceTag x={150} y={-170} t="$38 = FAIR?" col={SAGE} s={0.7} /></g>
          <g opacity={on(f, cheap7, 6)}><PriceTag x={-200} y={-330} t="NOT CHEAP" col={WINE} s={0.65} rot={-8} /></g>
        </g>
      </g>
      <g opacity={cafe}>
        <Bg><CafeCounter /></Bg>
        {/* # s8: three coffee cups — small, medium, large — and the hand reaches for the middle */}
        <g opacity={Ln(f, s8, s9 + 6)}>
          <g opacity={on(f, sneak8, 6)} transform="translate(560 760)"><circle cy={-60} r={44} fill="#C68A5E" /><path d="M-20 -50 Q0 -36 20 -50" stroke={INK} strokeWidth={5} fill="none" /><circle cx={-14} cy={-68} r={5} fill={INK} /><circle cx={14} cy={-68} r={5} fill={INK} /><rect x={-60} y={-14} width={120} height={110} rx={30} fill="#2E3A32" /><rect x={-40} y={0} width={80} height={90} fill={CREAM} /></g>
          {[[300, 0.8, '#C9A45C'], [540, 1, '#8A5A34'], [800, 1.25, '#5A3A22']].map(([x, s, col], k) => <g key={k} opacity={on(f, k === 0 ? second8 : three + k * 3, 4)}><Cup x={x as number} y={980} s={s as number} col={col as string} hi={k === 1 ? on(f, middle, 8) : 0} /></g>)}
          <g opacity={on(f, middle, 6)} transform={`translate(540 ${lerp(1240, 1060, on(f, middle, 14))})`}><path d="M-30 80 V-10 Q-30 -40 0 -40 Q30 -40 30 -10 V80 Z" fill="#C68A5E" stroke={INK} strokeWidth={4} /></g>
        </g>
      </g>
      <Person f={f} who="investorF" beats={[[s5, 'idle', 'neutral'], [anchor, 'shock', 'shocked'], [s6, 'think', 'thinking'], [fair, 'nodA', 'smiling', 'nodB', 10], [s8, 'idle', 'thinking'], [middle, 'pointUp', 'smiling']]} x={250} y={1290} s={0.82} o={1 - 0.0 * cafe} />
      </Fg>
      <Headline f={f} y={300} lines={[[s5, 'TRICK 1: THE ANCHOR', GOLD, 116], [s6, 'YOU COMPARE TO IT', WHITE, 116], [s7, 'NEXT TO $120…', WHITE, 130], [s8, 'TRICK 2: THE MIDDLE', GOLD, 116]]} />
    </g>
  )
}

// ============================================================ PIECE 3 — the CAMERA TEST: shop WINDOW (s9–s11) then shop COUNTER (s12–s15)
const MnCameras: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), cams9 = c('s9:cameras'), s10 = c('s10'), people10 = c('s10:people'), two10 = c('s10:two'), n170 = c('s10:170'), n240 = c('s10:240'), s11 = c('s11'), split = c('s11:split'), s12 = c('s12'), added12 = c('s12:added'), exp12 = c('s12:expensive'), n470 = c('s12:470')
  const s13 = c('s13'), five13 = c('s13:five'), s14 = c('s14'), n57 = c('s14:57'), n22 = c('s14:22'), s15 = c('s15'), sell15 = c('s15:sell'), pushed = c('s15:pushed'), s16 = c('s16')
  const win1 = 1 - on(f, s12 - 4, 8), inside = on(f, s12 - 4, 8)
  // # shoppers: 10 people; before the 3rd camera they split 5/5, after it 2 / 6 / 2
  const B = on(f, n57 - 6, 18)
  const place = (k: number) => lerp(k < 5 ? 0 : 1, k < 2 ? 0 : k < 8 ? 1 : 2, B)
  const cx = (slot: number) => lerp(260, 820, slot / 2)
  return (
    <g>
<Fg>
      <Bg><TallStage id="mc2" f={f} /></Bg>
      <g opacity={win1}>
        <Bg><CameraWindow /></Bg>
        {/* # s9: two researchers with clipboards stand at the shop window */}
        <g opacity={Ln(f, s9, s10)}>{[380, 700].map((x, k) => <g key={k} transform={`translate(${x} 1150)`}><circle cy={-230} r={40} fill="#C68A5E" /><rect x={-50} y={-190} width={100} height={190} rx={30} fill={k ? NAVY : '#5E3B22'} /><rect x={40} y={-150} width={60} height={80} rx={6} fill={CREAM} stroke={INK} strokeWidth={3} /></g>)}<g opacity={on(f, cams9, 6)}><Cam x={540} y={lerp(1000, 880, on(f, cams9, 12))} s={0.8} col="#555" /></g></g>
        {/* # s10: two cameras sit in the window with $170 and $240 tags */}
        <g opacity={Ln(f, s10, s12 + 6)}>
          <g opacity={on(f, two10, 6)}>{[290, 790].map((x) => <rect key={x} x={x - 110} y={900} width={220} height={40} rx={8} fill="#E0BE78" stroke={INK} strokeWidth={3} />)}</g>
          <g opacity={on(f, n170, 6)}><Cam x={290} y={820} s={1.2} col="#555" /><PriceTag x={290} y={640} t="$170" s={0.8} /></g>
          <g opacity={on(f, n240, 6)}><Cam x={790} y={820} s={1.2} col="#3A5A8C" /><PriceTag x={790} y={640} t="$240" s={0.8} /></g>
          {/* # s11: shoppers line up in front, half under each camera */}
          <g opacity={on(f, people10, 6)}>{Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${lerp(400 + k * 30, (k < 5 ? 230 : 730) + (k % 5) * 30, on(f, split, 14))} ${1160 + (k % 2) * 20})`}><circle cy={-60} r={18} fill={['#C68A5E', '#8D5A3B', '#E0B090'][k % 3]} /><rect x={-18} y={-42} width={36} height={60} rx={12} fill={['#5E3B22', NAVY, WINE][k % 3]} /></g>)}</g>
        </g>
      </g>
      <g opacity={inside}>
        <Bg><CameraCounter /></Bg>
        {/* # s12: inside — a third, big expensive camera is placed on the counter */}
        <g opacity={Ln(f, s12, s16 + 6)}>
          <Cam x={cx(0)} y={880} s={0.9} col="#555" /><Cam x={cx(1)} y={880} s={0.9} col="#3A5A8C" />
          <g opacity={on(f, added12, 6) * (1 - on(f, n470, 6))} transform={`translate(${cx(2)} ${lerp(600, 880, on(f, added12, 12))})`}><rect x={-90} y={-70} width={180} height={140} rx={8} fill="#C9A45C" stroke={INK} strokeWidth={4} /><path d="M-90 -20 H90" stroke={INK} strokeWidth={4} /><g opacity={on(f, exp12, 6)} transform={`rotate(${lerp(0, -40, on(f, exp12, 10))} -90 -70)`}><rect x={-96} y={-90} width={192} height={24} rx={6} fill="#E0BE78" stroke={INK} strokeWidth={4} /></g></g>
          <g opacity={on(f, n470, 6)} transform={`translate(0 ${lerp(-200, 0, on(f, n470, 12))})`}><Cam x={cx(2)} y={870} s={1.25} col="#8C6A2A" /><PriceTag x={cx(2)} y={lerp(700, 740, on(f, sell15, 10))} t="$470" col={WINE} s={0.75} rot={lerp(0, 24, on(f, sell15, 10))} /></g>
          {/* # s13–s15: shoppers walk to their camera — the middle one wins */}
          <g opacity={on(f, five13, 6) * (1 - on(f, n57, 6))} transform={`translate(${cx(2)} 560) scale(${pop(f, five13)})`}>{[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${(k - 2) * 52} 0)`}><circle cy={-24} r={16} fill={k === 2 ? GOLD : '#6E7680'} /><rect x={-16} y={-8} width={32} height={44} rx={10} fill={k === 2 ? GOLD : '#6E7680'} /></g>)}</g>
          <g opacity={on(f, s13, 6)}>{Array.from({ length: 10 }, (_, k) => { const sl = place(k); return <g key={k} transform={`translate(${cx(sl) + ((k % 3) - 1) * 44} ${1180 + Math.floor(k / 3) * 26})`}><circle cy={-60} r={18} fill={['#C68A5E', '#8D5A3B', '#E0B090'][k % 3]} /><rect x={-18} y={-42} width={36} height={60} rx={12} fill={sl > 0.5 && sl < 1.5 ? SAGE : ['#5E3B22', NAVY, WINE][k % 3]} /></g> })}</g>
          <g opacity={on(f, n57, 6)} transform={`translate(${cx(1)} 700) scale(${pop(f, n57)})`}><circle r={70} fill={SAGE} stroke={WHITE} strokeWidth={6} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>57%</text></g>
          <g opacity={on(f, n22, 6)} transform={`translate(${cx(0)} 720)`}><circle r={48} fill="#6E7680" /><text y={14} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>22%</text></g>
          <g opacity={on(f, pushed, 6)}><path d={`M${cx(2) - 50} 1000 Q${cx(1) + 60} 960 ${cx(1) + 70} 1000`} stroke={GOLD} strokeWidth={10} fill="none" /><path d={`M${cx(1) + 70} 1000 l-24 -6 l10 -22`} stroke={GOLD} strokeWidth={10} fill="none" /></g>
        </g>
      </g>
      </Fg>
      <Headline f={f} y={300} lines={[[s9, 'THE CAMERA TEST', WHITE, 140], [s11, 'HALF AND HALF', WHITE, 140], [s12, '+ A VERY EXPENSIVE ONE', GOLD, 100], [s13, 'ONLY 1 IN 5 BOUGHT IT', WHITE, 104], [s14, 'THE MIDDLE WON', SAGE, 140], [s15, 'IT PUSHED PEOPLE TO THE MIDDLE', GOLD, 84]]} />
    </g>
  )
}

// ============================================================ PIECE 4 — the menu at the TABLE CLOSE-UP (s16–s17)
const MnTable: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), giant = c('s16:giant'), below = c('s16:below'), safe = c('s16:safe'), s17 = c('s17'), many = c('s17:many'), order17 = c('s17:order'), job = c('s17:job'), s18 = c('s18')
  return (
    <g>
<Fg>
      <Bg><TallStage id="mt2" f={f} /></Bg><Bg><TableClose /></Bg>
      <g opacity={Ln(f, s16, s17)}>
        <Menu x={540} y={1040} s={1} glow={on(f, giant, 10)} hi={f >= safe ? 1 : -1} />
        <g opacity={on(f, below, 6)}><path d="M720 820 Q800 900 740 1000" stroke={GOLD} strokeWidth={8} fill="none" /><path d="M740 1000 l-20 -10 l24 -16" stroke={GOLD} strokeWidth={8} fill="none" /></g>
      </g>
      {/* # s17: the lobster plate stays on the kitchen pass, untouched, with a JOB DONE tick; steaks go out */}
      <g opacity={Ln(f, s17, s18 + 6)}>
        <Lobster x={540} y={1000} s={1.2} />
        <g opacity={on(f, many, 6)}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${220 + k * 320} 1320)`}><ellipse rx={90} ry={26} fill={WHITE} stroke="#D9CFBC" strokeWidth={4} /><ellipse cy={-8} rx={46} ry={16} fill="#8A4A2A" /></g>)}</g>
        <g opacity={on(f, order17, 6)}>{[0, 1].map((k) => <g key={k} transform={`translate(${lerp(320 + k * 420, 160 + k * 760, on(f, order17, 30))} 1400)`}><rect x={-40} y={-160} width={80} height={160} rx={24} fill={INK} /><circle cy={-190} r={34} fill={['#C68A5E', '#8D5A3B'][k]} /><ellipse cx={60} cy={-120} rx={60} ry={16} fill={WHITE} /><ellipse cx={60} cy={-128} rx={30} ry={10} fill="#8A4A2A" /></g>)}</g>
        <g opacity={on(f, job, 6)} transform={`translate(780 820) scale(${pop(f, job)})`}><circle r={60} fill={SAGE} stroke={WHITE} strokeWidth={6} /><path d="M-24 0 l16 18 l34 -38" stroke={WHITE} strokeWidth={11} fill="none" strokeLinecap="round" /></g>
      </g>
      </Fg>
      <Headline f={f} y={300} lines={[[s16, 'A MENU WORKS THE SAME', WHITE, 100], [safe, 'THE SAFE CHOICE', SAGE, 130], [s17, 'JOB DONE', GOLD, 150]]} />
    </g>
  )
}

// ============================================================ PIECE 5 — the dollar-sign study in the COOKING-SCHOOL KITCHEN (s18–s21)
const MnKitchen: React.FC<PieceProps> = ({ f, c }) => {
  const s18 = c('s18'), hiding = c('s18:hiding'), sight18 = c('s18:sight'), dollar = c('s18:dollar'), sign = c('s18:sign'), s19 = c('s19'), n201 = c('s19:201'), rest19 = c('s19:restaurant'), cooking = c('s19:cooking'), s20 = c('s20'), without = c('s20:without'), n8 = c('s20:8')
  const s21 = c('s21'), reminds = c('s21:reminds'), paying = c('s21:paying'), s22 = c('s22')
  return (
    <g>
<Fg>
      <Bg><TallStage id="mk2b" f={f} /></Bg><Bg><Kitchen /></Bg>
      {/* # s18: on a menu card, the $ signs lift off the prices and fly away */}
      <g opacity={Ln(f, s18, s19)}>
        <Menu x={540} y={980} s={0.85} dollar={!(f >= sign + 10)} />
        <g opacity={on(f, sight18, 6) * (1 - on(f, sign, 6))} transform="translate(380 620)"><path d="M-80 0 Q0 -60 80 0 Q0 60 -80 0 Z" fill={WHITE} stroke={INK} strokeWidth={5} /><circle r={24} fill={NAVY} /></g>
        <g opacity={on(f, hiding, 6) * (1 - on(f, sign, 6))} transform={`translate(720 860) scale(${pop(f, hiding)})`}><Prop id="magnifier" x={0} y={0} size={160} f={f} /></g>
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, dollar, 4) * (1 - on(f, sign + 16, 8))} transform={`translate(${lerp(660, 900, on(f, sign, 20))} ${lerp(850 + k * 85, 540 + k * 30, on(f, sign, 20))})`}><circle r={26} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fill={WINE} style={{ font: '400 36px "Bebas Neue"' }}>$</text></g>)}
      </g>
      {/* # s19: student chefs in white hats serve 201 diners at the school's restaurant tables */}
      <g opacity={Ln(f, s19, s20)}>
        {[300, 540, 780].map((x, k) => <g key={k} opacity={on(f, cooking + k * 3, 4)} transform={`translate(${x} 1250)`}><path d="M-34 -250 Q-50 -300 -10 -300 Q0 -330 30 -300 Q60 -300 40 -250 Z" fill={WHITE} stroke="#B9BEC6" strokeWidth={4} /><circle cy={-215} r={34} fill={['#C68A5E', '#8D5A3B', '#E0B090'][k]} /><rect x={-48} y={-180} width={96} height={180} rx={26} fill={WHITE} stroke="#B9BEC6" strokeWidth={4} /></g>)}
        <g opacity={on(f, rest19, 6)} transform="translate(540 1000)"><path d="M-220 0 H220 L190 70 H-190 Z" fill={WINE} />{[-150, -50, 50, 150].map((x) => <path key={x} d={`M${x} 0 V70`} stroke={CREAM} strokeWidth={30} opacity={0.5} />)}<rect x={-200} y={70} width={400} height={30} fill="#6B4528" /></g>
        <g opacity={on(f, n201, 6)} transform={`translate(540 760) scale(${pop(f, n201)})`}><circle r={74} fill={NAVY} /><text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>201</text></g>
      </g>
      {/* # s20: two receipts side by side — the one with no $ is longer */}
      <g opacity={Ln(f, s20, s21)}>
        {[[360, false, 300], [720, true, 300 + 300 * 0.08 * 6]].map(([x, nod, h], k) => <g key={k} opacity={on(f, k ? without : s20, 6)} transform={`translate(${x} 700)`}><rect x={-120} y={0} width={240} height={(h as number) * on(f, k ? n8 : s20, 14) + 40} fill={WHITE} stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={-90} y={30 + j * 46} width={180} height={14} rx={6} fill="#DDD3C2" />)}<text y={-20} textAnchor="middle" fill={nod ? SAGE : INK} style={{ font: '400 50px "Bebas Neue"' }}>{nod ? '38' : '$38'}</text></g>)}
        <g opacity={on(f, n8, 6)}><PriceTag x={720} y={600} t="+8%" col={SAGE} s={0.8} /></g>
      </g>
      {/* # s21: a wallet flinches when the $ sign appears */}
      <g opacity={Ln(f, s21, s22 + 6)} transform="translate(540 900)">
        <rect x={-160} y={-100} width={320} height={200} rx={24} fill="#8A5A2B" stroke={INK} strokeWidth={5} /><rect x={-160} y={-100} width={320} height={70} rx={24} fill="#A66E36" />
        <g opacity={on(f, reminds, 6)}><text x={0} y={-140} textAnchor="middle" fill={WINE} style={{ font: '400 130px "Bebas Neue"' }}>$</text></g>
        <g opacity={on(f, paying, 6)}>{[-1, 1].map((d) => <path key={d} d={`M${d * 190} -40 l${d * 30} -20 M${d * 190} 0 h${d * 36} M${d * 190} 40 l${d * 30} 20`} stroke={WINE} strokeWidth={8} strokeLinecap="round" />)}</g>
      </g>
      </Fg>
      <Headline f={f} y={300} lines={[[s18, 'TRICK 3: NO DOLLAR SIGN', GOLD, 106], [s19, 'A COOKING SCHOOL STUDY', NAVY, 104], [s20, 'THEY SPENT MORE', SAGE, 130], [s21, 'THE $ HURTS', WINE, 140]]} />
    </g>
  )
}

// ============================================================ PIECE 6 — twist in the LIBRARY, payoff at the CANDLELIT TABLE, CTA on the CASINO FLOOR
const MnEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), twist = c('s22:twist'), every = c('s22:every'), works = c('s22:works'), s23 = c('s23'), nothing = c('s23:nothing'), experts = c('s23:experts')
  const s24 = c('s24'), crazy24 = c('s24:crazy'), question = c('s24:question'), me = c('s24:me'), below = c('s24:below'), s25 = c('s25'), never = c('s25:never'), sale25 = c('s25:sale'), feel25 = c('s25:feel'), saving = c('s25:saving')
  const cta = c('cta'), casinos = c('cta:casinos'), clocks = c('cta:clocks'), windows = c('cta:windows'), follow = c('cta:follow')
  const lib = 1 - on(f, s24 - 4, 8), table = on(f, s24 - 4, 8) * (1 - on(f, cta - 4, 8)), casino = on(f, cta - 4, 8)
  return (
    <g>
<Fg>
      <Bg><TallStage id="me2" f={f} /></Bg>
      <g opacity={lib}>
        <Bg><Library /></Bg>
        {/* # s22: three open study books on the desk — two say yes, one says no */}
        <g opacity={Ln(f, s22, s23)}>
          <rect x={120} y={1080} width={840} height={40} fill="#6B4528" />
          {[0, 1, 2].map((k) => <g key={k} opacity={on(f, every + k * 3, 4)} transform={`translate(${260 + k * 280} 1000)`}><path d="M-110 -60 L0 -40 L110 -60 V60 L0 80 L-110 60 Z" fill={CREAM} stroke={INK} strokeWidth={4} /><path d="M0 -40 V80" stroke={INK} strokeWidth={3} />{k === 2 ? <path d="M-60 -10 L-20 30 M-20 -10 L-60 30" stroke={WINE} strokeWidth={8} strokeLinecap="round" opacity={on(f, works, 6)} /> : <path d="M-70 10 l14 16 l28 -32" stroke={SAGE} strokeWidth={8} fill="none" strokeLinecap="round" />}</g>)}
        </g>
        {/* # s23: a price tag reading $0 next to a pen — trying it costs nothing */}
        <g opacity={Ln(f, s23, s24 + 6)}>
          <g opacity={on(f, nothing, 6)}><PriceTag x={540} y={880} t="COST: $0" col={GOLD} s={1.1} /></g>
          <g opacity={on(f, experts, 6)} transform="translate(540 1080)"><rect x={-180} y={-60} width={360} height={120} rx={10} fill={CREAM} stroke={INK} strokeWidth={4} /><path d="M-150 -20 H150 M-150 10 H120 M-150 40 H90" stroke="#B9AE98" strokeWidth={8} /><path d="M140 -50 L190 -110" stroke={NAVY} strokeWidth={12} strokeLinecap="round" /></g>
        </g>
      </g>
      <g opacity={table}>
        <Bg><CandleTable /></Bg>
        {/* # s24: the menu on the candlelit table; a question mark between the lobster and the steak */}
        <g opacity={Ln(f, s24, s25)}>
          <Menu x={560} y={1200} s={0.9} glow={on(f, crazy24, 10)} hi={f >= below ? 1 : -1} />
          <g opacity={on(f, question, 6)} transform={`translate(860 960) scale(${pop(f, question)})`}><Prop id="question" x={0} y={0} size={140} f={f} /></g>
        </g>
        {/* # s25: the lobster is wheeled back to the kitchen under a NOT FOR SALE dome; your plate gets a saving badge */}
        <g opacity={Ln(f, s25, cta)}>
          <g transform={`translate(${lerp(540, 860, on(f, never, 30))} 1120)`}><Lobster x={0} y={0} s={0.9} /><g opacity={on(f, sale25, 6)} transform={`translate(0 ${lerp(-120, 0, on(f, sale25, 10))})`}><path d="M-120 -10 Q0 -170 120 -10 Z" fill="#DCEAF2" opacity={0.55} stroke="#B9BEC6" strokeWidth={4} /></g></g>
          <g opacity={on(f, feel25, 6)} transform={`translate(360 1180) scale(${pop(f, feel25)})`}><circle r={60} fill={GOLD} stroke={INK} strokeWidth={5} /><circle cx={-20} cy={-14} r={7} fill={INK} /><circle cx={20} cy={-14} r={7} fill={INK} /><path d="M-28 14 Q0 40 28 14" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          <g opacity={on(f, saving, 6)} transform={`translate(360 1380) scale(${pop(f, saving)})`}><ellipse rx={110} ry={32} fill={WHITE} stroke="#D9CFBC" strokeWidth={4} /><ellipse cy={-10} rx={56} ry={18} fill="#8A4A2A" /><circle cx={110} cy={-60} r={40} fill={SAGE} /><text x={110} y={-46} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>✓</text></g>
        </g>
      </g>
      <g opacity={casino}>
        <Bg><CasinoFloor /></Bg>
        <g opacity={on(f, casinos, 6)} transform={`translate(540 ${lerp(1500, 1300, on(f, casinos, 12))})`}><Prop id="dice" x={0} y={0} size={200} f={f} /></g>
        <g opacity={on(f, clocks, 6)} transform={`translate(360 640) scale(${pop(f, clocks)})`}><circle r={100} fill={CREAM} stroke="#C9A45C" strokeWidth={8} /><path d="M0 0 V-60 M0 0 L44 20" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d="M-110 -110 L110 110" stroke={WINE} strokeWidth={18} strokeLinecap="round" /></g>
        <g opacity={on(f, windows, 6)} transform={`translate(720 640) scale(${pop(f, windows)})`}><rect x={-110} y={-110} width={220} height={220} fill="#6B3A2A" stroke="#C9A45C" strokeWidth={8} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M-110 ${-55 + r * 55} H110`} stroke="#3A1A10" strokeWidth={6} />)}<path d="M-110 -110 L110 110" stroke={WINE} strokeWidth={18} strokeLinecap="round" /></g>
      </g>
      <Person f={f} who="buyer" beats={[[s22, 'think', 'thinking'], [s23, 'explain', 'neutral'], [s24, 'read', 'thinking'], [me, 'point', 'thinking'], [s25, 'explain', 'smug'], [cta, 'idle', 'thinking'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={250} y={1290} s={0.82} />
      </Fg>
      <Headline f={f} y={300} lines={[[s22, 'NOT EVERY STUDY AGREES', WHITE, 100], [s23, 'BUT IT COSTS NOTHING', GOLD, 110], [s24, 'FOR ME — OR THE DISH BELOW?', WHITE, 90], [s25, 'NEVER REALLY FOR SALE', GOLD, 104], [cta, 'NEXT VIDEO', WHITE, 120], [clocks, 'NO CLOCKS. NO WINDOWS.', GOLD, 100]]} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const MENUDECOY2 = [
  makePiece('mn2-hook', 'v2 hook in a brick-walled dining room with paintings, pendant lamps, a wine shelf and booths: the menu opens on the table and the LOBSTER $120 line glows, you point at the steak; the lobster plate arrives with a giant $120 tag; nobody orders it while cheaper plates fly out (LOOKS CHEAP); a waiter slides over a secret envelope', {
    canvas: 'tall', mood: 'dark', Component: MnHook,
    scenes: [{ at: 's1', name: 'dining room', drawn: ['brick wall', 'framed paintings', 'pendant lamps', 'wine shelf', 'red booths', 'set table'] }],
    beats: [...beat('s1', ['', 'menu', 'crazy', 'order', 'smart']), ...beat('s2', ['', 'huge', 'price']), ...beat('s3', ['', 'sell', 'everything', 'cheap']), ...beat('s4', [''])],
    sfx: [['s1:crazy', 'impact', 0.45], ['s2', 'thud', 0.35], ['s3:everything', 'swish', 0.3], ['s4', 'chime', 0.4]] }),
  makePiece('mn2-anchor', 'v2: at a harbour (sea, hills, moored sailboats, crates, rope posts, pier planks) a huge $120 anchor drops into the water, a rope and ruler measure from it, and a pier balance with the lobster outweighs the steak ($38 = FAIR?); then at a tiled café counter (chalk board of drawings, espresso machine, pastry case) three cups — small, medium, large — and a hand picks the middle', {
    canvas: 'tall', mood: 'light', Component: MnAnchor,
    scenes: [{ at: 's5', name: 'harbour', drawn: ['sea with waves', 'hills', 'two sailboats', 'crates', 'rope posts', 'pier planks'] }, { at: 's8', name: 'cafe counter', drawn: ['tiled wall', 'chalk board drawings', 'espresso machine', 'pastry case', 'wood counter'] }],
    beats: [...beat('s5', ['', 'anchor']), ...beat('s6', ['', 'big', 'number', 'brain', 'compares']), ...beat('s7', ['', 'high', 'normal', 'fair', 'cheap']), ...beat('s8', ['', 'second', 'sneakier', 'three', 'middle'])],
    sfx: [['s5:anchor', 'thud', 0.5], ['s7:high', 'swish', 0.3], ['s7:fair', 'ding', 0.35], ['s8:middle', 'pop', 0.35]] }),
  makePiece('mn2-cameras', 'v2 camera test: outside a brick camera shop (striped awning, window display, pavement) two researchers stand at the window, a $170 and a $240 camera appear and ten shoppers line up half under each; inside the shop (shelves of lenses and boxes, spotlights, glass counter) a big $470 camera is set down and the shoppers walk to their pick — the middle one fills up (57%), the cheap one drops (22%), a gold arrow pushes towards the middle', {
    canvas: 'tall', mood: 'dark', Component: MnCameras,
    scenes: [{ at: 's9', name: 'camera shop window', drawn: ['brick shopfront', 'striped awning', 'window display', 'tiled pavement'] }, { at: 's12', name: 'camera shop counter', drawn: ['wood-panel wall', 'shelves of lenses and boxes', 'spotlights', 'glass counter', 'tiled floor'] }],
    beats: [...beat('s9', ['', 'cameras']), ...beat('s10', ['', 'people', 'two', '170', '240']), ...beat('s11', ['', 'split']), ...beat('s12', ['', 'added', 'expensive', '470']), ...beat('s13', ['', 'five']), ...beat('s14', ['', '57', '22']), ...beat('s15', ['', 'sell', 'pushed'])],
    sfx: [['s10:170', 'pop', 0.3], ['s10:240', 'pop', 0.3], ['s12:470', 'thud', 0.45], ['s14:57', 'ding', 0.4], ['s15:pushed', 'swish', 0.3]] }),
  makePiece('mn2-table', 'v2 at a white-tablecloth table close-up (brick wall, plate, cutlery, wine glass, bread basket): the menu with the glowing lobster line and an arrow down to the steak (THE SAFE CHOICE); then the lobster plate sits untouched while three steaks go out, a JOB DONE tick', {
    canvas: 'tall', mood: 'light', Component: MnTable,
    scenes: [{ at: 's16', name: 'table close-up', drawn: ['brick wall', 'linen tablecloth', 'plate', 'cutlery', 'wine glass', 'bread basket'] }],
    beats: [...beat('s16', ['', 'giant', 'below', 'safe']), ...beat('s17', ['', 'many', 'order', 'job'])],
    sfx: [['s16:giant', 'chime', 0.3], ['s16:safe', 'ding', 0.35], ['s17:job', 'ding', 0.35]] }),
  makePiece('mn2-kitchen', 'v2 in a cooking-school kitchen (white tiles, hanging pots, pass window, steel counters): the $ signs fly off a menu card; three student chefs in white hats and a 201 badge; two receipts — the one priced without $ grows longer (+8%); a wallet flinches when a big $ appears', {
    canvas: 'tall', mood: 'light', Component: MnKitchen,
    scenes: [{ at: 's18', name: 'cooking school kitchen', drawn: ['white tiles', 'hanging pots', 'pass window', 'steel counters', 'tiled floor'] }],
    beats: [...beat('s18', ['', 'hiding', 'sight', 'dollar', 'sign']), ...beat('s19', ['', '201', 'restaurant', 'cooking']), ...beat('s20', ['', 'without', '8']), ...beat('s21', ['', 'reminds', 'paying'])],
    sfx: [['s18:sign', 'swish', 0.35], ['s19:201', 'pop', 0.3], ['s20:8', 'cash', 0.4], ['s21:reminds', 'thud', 0.35]] }),
  makePiece('mn2-end', 'v2: in a research library (tall bookshelves, ladder, wood floor) three open study books — two ticks and one cross — then a COST: $0 tag and a note being written; at a candlelit table by a night window over the city, the menu with a question mark between lobster and steak; the lobster is wheeled away under a glass dome while your plate gets a tick; CTA on a casino floor (patterned carpet, slots, chandeliers): a crossed-out clock and a bricked-up window', {
    canvas: 'tall', mood: 'dark', Component: MnEnd,
    scenes: [{ at: 's22', name: 'research library', drawn: ['tall bookshelves', 'library ladder', 'wood floor', 'desk'] }, { at: 's24', name: 'candlelit table', drawn: ['green wainscot', 'night window with city lights', 'candle', 'tablecloth'] }, { at: 'cta', name: 'casino floor', drawn: ['patterned carpet', 'slot machines', 'chandeliers'] }],
    beats: [...beat('s22', ['', 'twist', 'every', 'works']), ...beat('s23', ['', 'nothing', 'experts']), ...beat('s24', ['', 'crazy', 'question', 'me', 'below']), ...beat('s25', ['', 'never', 'sale', 'feel', 'saving']), ...beat('cta', ['', 'casinos', 'clocks', 'windows', 'follow'])],
    sfx: [['s22:twist', 'chime', 0.4], ['s23:nothing', 'pop', 0.3], ['s24:question', 'pop', 0.3], ['s25:never', 'swish', 0.35], ['cta:clocks', 'tick', 0.35]] }),
]
