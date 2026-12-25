// ============================================================
// STORY SHORT (the $120 steak, owner script 2026-12-05) — the video's own sets + props.
// Palette: warm candlelit bistro — terracotta walls, cream linen, brass + gold, olive greens, wine red accents.
// Every set is layered (far / mid / near) and dense: diners, lamps, shelves, plants, art, signs, little details.
// Utilities (Grad, Glow, BB, IN, rnd) come from the hotel props; every scene drawing here is new.
// ============================================================
import React from 'react'
import { Grad, Glow, BB, IN, rnd } from '../storyhotel/props'
export { Grad, Glow, BB, IN, rnd }

export const SW = 1080, SH = 1920
export const INK = '#2A1A22'
export const TERRA = '#E0805A', TERRA2 = '#C8643E', CREAM = '#FFF4E2', LINEN = '#FFFBF2', BRASS = '#E8B84A', OLIVE = '#7AA04A', WINE = '#A8303E'
export const RED = '#E8443A', GREEN = '#3EBE6A', GOLD = '#F2B544', TEAL = '#2EB8B0', SKYB = '#8FD3FF', PINK = '#FF9AB8', LILAC = '#B8A0E8', SALMON = '#FF9A7A'

// ---------------------------------------------------------------- small shared bits
// # a warm pendant lamp: cord, brass shade, bulb glow
export const Pendant: React.FC<{ x: number; y: number; len?: number; s?: number; c?: string }> = ({ x, y, len = 160, s = 1, c = BRASS }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 0 V${len}`} stroke={INK} strokeWidth={4} />
    <path d={`M-60 ${len + 60} Q-50 ${len} 0 ${len} Q50 ${len} 60 ${len + 60} Z`} fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={len + 64} rx={26} ry={12} fill="#FFF6C8" />
  </g>
)
// # a potted plant: terracotta pot + leafy fan
export const Plant: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#3E9A5A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-60, -30, 0, 30, 60].map((a, k) => <path key={k} d={`M0 -70 Q${a * 1.4} -170 ${a * 2.2} -${200 + (k % 2) * 40}`} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />)}
    <path d="M-50 -80 L50 -80 L38 0 L-38 0 Z" fill={TERRA2} stroke={INK} strokeWidth={5} />
    <rect x={-56} y={-92} width={112} height={18} rx={6} fill={TERRA} stroke={INK} strokeWidth={5} />
  </g>
)
// # a framed painting on the wall (simple landscape / still life)
export const Frame: React.FC<{ x: number; y: number; w: number; h: number; kind?: 'hills' | 'fruit' | 'sea' }> = ({ x, y, w, h, kind = 'hills' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} fill={BRASS} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={kind === 'sea' ? '#9AD8F0' : '#FFE8C0'} stroke={INK} strokeWidth={3} />
    {kind === 'hills' && <g><path d={`M${-w / 2} ${h / 2} Q${-w / 4} ${-h / 6} 0 ${h / 6} Q${w / 4} ${-h / 3} ${w / 2} ${h / 8} V${h / 2} Z`} fill={OLIVE} /><circle cx={w / 4} cy={-h / 4} r={h / 8} fill={GOLD} /></g>}
    {kind === 'fruit' && <g><ellipse cx={0} cy={h / 4} rx={w / 3} ry={h / 8} fill="#C87A4A" />{[-1, 0, 1].map((k) => <circle key={k} cx={k * w / 6} cy={h / 8 - (k === 0 ? 10 : 0)} r={h / 7} fill={[RED, GOLD, OLIVE][k + 1]} stroke={INK} strokeWidth={2} />)}</g>}
    {kind === 'sea' && <g><path d={`M${-w / 2} ${h / 6} H${w / 2} V${h / 2} H${-w / 2} Z`} fill="#3A9AC8" /><path d={`M${-w / 8} ${h / 6} L0 ${-h / 4} L${w / 8} ${h / 6} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={2} /></g>}
  </g>
)
// # a little background diner pair at a side table (flat, simple, soft) — life in the room without stealing focus
export const SideTable: React.FC<{ x: number; y: number; s?: number; a?: string; b?: string; o?: number }> = ({ x, y, s = 1, a = TEAL, b = LILAC, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[[-80, a, '#E8B48E'], [80, b, '#A06A44']].map(([dx, c, sk], k) => <g key={k} transform={`translate(${dx} 0)`}>
      <path d="M-40 0 Q-44 -90 0 -96 Q44 -90 40 0 Z" fill={c as string} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-124} r={30} fill={sk as string} stroke={INK} strokeWidth={4} />
      <path d={`M-30 -134 Q0 -170 30 -134`} fill={k ? '#2A1810' : '#8A5A2A'} />
    </g>)}
    <rect x={-130} y={-20} width={260} height={24} rx={6} fill={LINEN} stroke={INK} strokeWidth={4} />
    <path d="M-110 4 L-110 80 M110 4 L110 80" stroke={INK} strokeWidth={6} />
    <path d="M-120 4 H120 L110 50 H-110 Z" fill={LINEN} stroke={INK} strokeWidth={4} />
    <ellipse cx={-40} cy={-24} rx={30} ry={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><ellipse cx={40} cy={-24} rx={30} ry={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    <rect x={-6} y={-60} width={12} height={36} fill="#FFF6E0" stroke={INK} strokeWidth={2} /><ellipse cx={0} cy={-66} rx={5} ry={9} fill="#FFC040" />
  </g>
)

// ---------------------------------------------------------------- the restaurant
// # the bistro dining room: terracotta wall + wainscot, arched windows onto an evening street with string lights,
// # wine wall, framed art, pendants, plants, a bar at the back, side tables of diners. night = darker, bluer windows
export const DiningRoom: React.FC<{ id: string; diners?: boolean; tone?: 'warm' | 'quiet' | 'bistro' }> = ({ id, diners = true, tone = 'warm' }) => {
  const wall = tone === 'quiet' ? ['#6A7AA8', '#8A96C0'] : tone === 'bistro' ? ['#3E7A6A', '#5E9A88'] : [TERRA, '#F0A27A']
  return <g>
    <Grad id={id} top={wall[0]} bottom={wall[1]} h={1300} />
    {/* # arched windows onto the evening street */}
    {[200, 540, 880].map((wx, k) => <g key={wx}>
      <path d={`M${wx - 120} 1000 V520 Q${wx - 120} 380 ${wx} 380 Q${wx + 120} 380 ${wx + 120} 520 V1000 Z`} fill={tone === 'quiet' ? '#2A3A6A' : '#4A5AA0'} stroke={INK} strokeWidth={8} />
      <path d={`M${wx - 120} 860 H${wx + 120}`} fill="none" />
      {/* # far street: buildings with lit windows */}
      <rect x={wx - 110} y={700} width={90} height={300} fill="#5E6AB0" /><rect x={wx - 10} y={640} width={120} height={360} fill="#6A78C0" />
      {[0, 1, 2, 3].map((r) => [0, 1].map((cc) => <rect key={`${r}${cc}`} x={wx - 96 + cc * 40} y={720 + r * 60} width={22} height={30} fill="#FFE08A" opacity={(r + cc + k) % 3 ? 0.9 : 0.3} />))}
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((cc) => <rect key={`b${r}${cc}`} x={wx + 4 + cc * 36} y={670 + r * 70} width={20} height={34} fill="#FFE08A" opacity={(r * 2 + cc + k) % 4 ? 0.85 : 0.25} />))}
      {/* # string lights across the window */}
      <path d={`M${wx - 120} 560 Q${wx} 640 ${wx + 120} 560`} stroke="#2A2030" strokeWidth={3} fill="none" />
      {[0, 1, 2, 3, 4, 5, 6].map((b) => { const t = b / 6, bx = wx - 120 + t * 240, by = 560 + Math.sin(t * Math.PI) * 60; return <circle key={b} cx={bx} cy={by + 8} r={8} fill="#FFE6A0" /> })}
      <path d={`M${wx} 380 V1000 M${wx - 120} 700 H${wx + 120}`} stroke={INK} strokeWidth={6} />
      <rect x={wx - 136} y={996} width={272} height={22} rx={6} fill={CREAM} stroke={INK} strokeWidth={5} />
      <Plant x={wx - 70} y={996} s={0.35} /><Plant x={wx + 70} y={996} s={0.3} c={OLIVE} />
    </g>)}
    {/* # wine wall slivers between windows + framed art above */}
    {[370, 710].map((x) => <g key={x}><rect x={x - 30} y={420} width={60} height={560} fill="#6A3A2A" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, r) => <circle key={r} cx={x} cy={450 + r * 60} r={16} fill={r % 3 ? WINE : '#3E6A3A'} stroke={INK} strokeWidth={3} />)}</g>)}
    <Frame x={370} y={300} w={90} h={70} kind="fruit" /><Frame x={710} y={300} w={90} h={70} kind="sea" />
    {/* # crown moulding + wainscot */}
    <rect x={0} y={220} width={SW} height={26} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={0} y={1040} width={SW} height={260} fill={tone === 'bistro' ? '#2E5A4E' : TERRA2} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={20 + k * 135} y={1070} width={110} height={190} rx={8} fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />)}
    {/* # pendants */}
    {[200, 540, 880].map((x) => <Pendant key={x} x={x} y={0} len={140} s={0.9} />)}
    <Glow id={`${id}-l1`} x={200} y={260} r={260} c="#FFE6A0" o={0.35} /><Glow id={`${id}-l2`} x={540} y={260} r={260} c="#FFE6A0" o={0.35} /><Glow id={`${id}-l3`} x={880} y={260} r={260} c="#FFE6A0" o={0.35} />
    {/* # floor: warm herringbone boards */}
    <rect x={0} y={1300} width={SW} height={620} fill="#B8784A" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${1320 + k * 52} H1080`} stroke="#9A5E36" strokeWidth={3} />)}
    {Array.from({ length: 60 }, (_, k) => <path key={`v${k}`} d={`M${(k % 10) * 120 + (Math.floor(k / 10) % 2) * 60} ${1300 + Math.floor(k / 10) * 104} v52`} stroke="#9A5E36" strokeWidth={3} />)}
    {/* # side tables of diners in the back */}
    {diners && <g><SideTable x={150} y={1230} s={0.62} a={TEAL} b={PINK} /><SideTable x={930} y={1230} s={0.62} a={GOLD} b={LILAC} /></g>}
  </g>
}

// # our table: linen cloth, candles, glasses, bread basket, optional birthday balloons, cake, steak/salmon plates
export const Table: React.FC<{ x: number; y: number; w?: number; balloons?: boolean; cake?: number; plates?: ('salmon' | 'steak' | 'empty')[] }> = ({ x, y, w = 760, balloons, cake = 0, plates = [] }) => (
  <g transform={`translate(${x} ${y})`}>
    {balloons && <g>{[[-w / 2 + 40, -560, PINK], [-w / 2 + 110, -620, GOLD], [-w / 2 + 170, -540, TEAL]].map(([bx, by, c], k) => <g key={k}>
      <path d={`M${-w / 2 + 100} -20 Q${(bx as number) - 10} ${(by as number) + 200} ${bx} ${(by as number) + 70}`} stroke={INK} strokeWidth={3} fill="none" />
      <ellipse cx={bx as number} cy={by as number} rx={56} ry={68} fill={c as string} stroke={INK} strokeWidth={5} /><ellipse cx={(bx as number) - 18} cy={(by as number) - 24} rx={12} ry={18} fill="#FFFFFF" opacity={0.5} />
      <path d={`M${(bx as number) - 8} ${(by as number) + 66} h16 l-8 10 Z`} fill={c as string} stroke={INK} strokeWidth={3} /></g>)}</g>}
    <path d={`M${-w / 2} 0 H${w / 2} L${w / 2 + 30} 330 H${-w / 2 - 30} Z`} fill={LINEN} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${-w / 2 + 40 + k * (w - 80) / 6} 10 L${-w / 2 + 20 + k * (w - 40) / 6} 330`} stroke="#E8DCC8" strokeWidth={4} />)}
    <rect x={-w / 2 - 10} y={-24} width={w + 20} height={28} rx={8} fill={LINEN} stroke={INK} strokeWidth={6} />
    {/* # candles + glasses + bread */}
    {[-60, 60].map((cx) => <g key={cx}><rect x={cx - 10} y={-110} width={20} height={86} fill="#FFF6E0" stroke={INK} strokeWidth={3} /><ellipse cx={cx} cy={-120} rx={8} ry={14} fill="#FFC040" /><ellipse cx={cx} cy={-120} rx={4} ry={8} fill="#FFF6C8" /></g>)}
    {[-w / 2 + 90, w / 2 - 90].map((gx, k) => <g key={k}><path d={`M${gx - 22} -110 Q${gx} -50 ${gx + 22} -110 Z`} fill={k ? '#F8E0A0' : WINE} stroke={INK} strokeWidth={3} opacity={0.9} /><path d={`M${gx} -60 V-26 M${gx - 16} -24 H${gx + 16}`} stroke={INK} strokeWidth={4} /></g>)}
    <path d="M-30 -24 Q0 -70 30 -24 Z" fill="#C87A3A" stroke={INK} strokeWidth={3} />
    {plates.map((p, k) => <Dish key={k} kind={p} x={(k ? 1 : -1) * w * 0.26} y={-30} s={0.7} />)}
    {cake > 0 && <g transform={`translate(0 ${-30 - (1 - cake) * 60})`} opacity={cake}>
      <rect x={-90} y={-120} width={180} height={110} rx={14} fill={PINK} stroke={INK} strokeWidth={5} /><path d="M-90 -90 Q-60 -70 -30 -90 Q0 -70 30 -90 Q60 -70 90 -90" stroke="#FFFFFF" strokeWidth={10} fill="none" />
      {[-50, -17, 17, 50].map((cx) => <g key={cx}><rect x={cx - 5} y={-170} width={10} height={50} fill={[TEAL, GOLD, LILAC, RED][Math.abs(cx) % 4]} /><ellipse cx={cx} cy={-180} rx={6} ry={11} fill="#FFC040" /></g>)}
      <ellipse cx={0} cy={-8} rx={120} ry={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    </g>}
  </g>
)
// # a plated dish: steak (with grill marks + herbs) or salmon (with lemon + greens) or empty plate
export const Dish: React.FC<{ kind: 'salmon' | 'steak' | 'empty'; x: number; y: number; s?: number; steam?: number }> = ({ kind, x, y, s = 1, steam = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={150} ry={46} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-2} rx={110} ry={30} fill="#F4F0E8" />
    {kind === 'steak' && <g><path d="M-90 -10 Q-100 -60 -20 -66 Q70 -74 92 -30 Q100 0 40 6 Q-60 14 -90 -10 Z" fill="#8A3A22" stroke={INK} strokeWidth={5} />
      {[-50, -10, 30].map((gx) => <path key={gx} d={`M${gx} -58 L${gx + 30} -2`} stroke="#4A1A10" strokeWidth={7} strokeLinecap="round" />)}
      <path d="M-60 -50 Q-40 -64 0 -60" stroke="#E8A070" strokeWidth={5} fill="none" /><circle cx={70} cy={-50} r={10} fill={OLIVE} /><circle cx={84} cy={-38} r={8} fill="#5A8A3A" /></g>}
    {kind === 'salmon' && <g><path d="M-80 -10 Q-70 -56 10 -56 Q80 -54 80 -20 Q60 4 -10 2 Q-70 4 -80 -10 Z" fill={SALMON} stroke={INK} strokeWidth={5} />
      {[-40, -10, 20, 50].map((gx) => <path key={gx} d={`M${gx} -50 Q${gx + 10} -28 ${gx} -6`} stroke="#FFFFFF" strokeWidth={4} fill="none" />)}
      <path d="M60 -16 a26 26 0 0 1 52 0 Z" fill="#FFE04A" stroke={INK} strokeWidth={4} /><ellipse cx={-90} cy={-14} rx={26} ry={12} fill="#5A9A3A" stroke={INK} strokeWidth={3} /></g>}
    {steam > 0 && [-40, 0, 40].map((sx) => <path key={sx} d={`M${sx} -80 q-14 -30 0 -60 q14 -30 0 -60`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6 * steam} strokeLinecap="round" />)}
  </g>
)

// # the menu card: parchment, gold border, restaurant crest, five dishes; hi = index of glowing line; dollars toggles "$";
// # popOff 0→1 lifts the dollar signs off and away; cover 0→1 slides a hand-shaped card over the top line
export type MenuLine = { name: string; price: number; desc?: string }
export const MENU: MenuLine[] = [{ name: 'Wagyu Tomahawk Steak', price: 120, desc: 'dry-aged, bone-in, for one' }, { name: 'Lobster Linguine', price: 54, desc: 'fresh pasta, bisque' }, { name: 'Roast Salmon', price: 38, desc: 'lemon butter, greens' }, { name: 'Chicken Supreme', price: 32, desc: 'herb jus, potatoes' }, { name: 'Wild Mushroom Risotto', price: 28, desc: 'parmesan, truffle oil' }]
export const MenuCard: React.FC<{ x: number; y: number; s?: number; r?: number; hi?: number; hiO?: number; dollars?: boolean; popOff?: number; cover?: number; lines?: MenuLine[] }> = ({ x, y, s = 1, r = 0, hi = -1, hiO = 0, dollars = true, popOff = 0, cover = 0, lines = MENU }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-300} y={-420} width={600} height={840} rx={18} fill="#FFF6E0" stroke={INK} strokeWidth={7} />
    <rect x={-272} y={-392} width={544} height={784} rx={10} fill="none" stroke={BRASS} strokeWidth={6} />
    <circle cx={0} cy={-320} r={40} fill={WINE} stroke={INK} strokeWidth={5} /><text y={-306} textAnchor="middle" fill={BRASS} style={BB(46)}>L</text>
    <text y={-238} textAnchor="middle" fill={INK} style={BB(54, 6)}>LA BRASSERIE</text>
    <path d="M-120 -214 H120" stroke={BRASS} strokeWidth={4} />
    {lines.map((l, k) => <g key={k} transform={`translate(0 ${-140 + k * 116})`}>
      {k === hi && <rect x={-266} y={-48} width={532} height={86} rx={12} fill="#FFE08A" opacity={hiO} />}
      <text x={-240} y={4} fill={INK} style={IN(30, 700)}>{l.name}</text>
      <text x={-240} y={30} fill="#9A7A5A" style={IN(18, 500)}>{l.desc}</text>
      {dollars && popOff < 1 && <text x={170 + popOff * 160} y={8 - popOff * 200} textAnchor="end" fill={k === 0 ? RED : INK} opacity={1 - popOff} style={BB(46)}>$</text>}
      <text x={240} y={8} textAnchor="end" fill={k === 0 ? RED : INK} style={BB(46)}>{l.price}</text>
      <path d="M-240 44 H240" stroke="#E8D8B8" strokeWidth={3} strokeDasharray="6 8" />
    </g>)}
    {cover > 0 && <g transform="translate(0 -142)"><StickyNote t={cover} /></g>}
  </g>
)
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t

// # owner 2026-12-05: the drawn hand was rejected twice ("the hand looked even worse. no") → a yellow sticky note with a
// # big marker "?" flies in from the top right, spins down and slaps flat over the whole $120 line (name + price).
// # t 0→1: flight (0–0.8) then a little squash-and-settle on landing (0.8–1). Stays on (t = 1) in the next shot.
const StickyNote: React.FC<{ t: number }> = ({ t }) => {
  const fly = Math.min(1, t / 0.8), e = 1 - Math.pow(1 - fly, 3)
  const land = t <= 0.8 ? 0 : (t - 0.8) / 0.2, squash = Math.sin(land * Math.PI) * 0.06
  const x = lerpN(520, 0, e), y = lerpN(-560, 0, e), r = lerpN(28, -2.5, e), sc = lerpN(1.35, 1, e)
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${sc * (1 + squash)} ${sc * (1 - squash)})`}>
    {/* # drop shadow grows as it lands */}
    <rect x={-282 + 10} y={-62 + 14} width={566} height={124} rx={4} fill="#000" opacity={0.08 + 0.12 * e} />
    {/* # the note: lemon paper, darker glue band at the top, peeled bottom-right corner */}
    <path d="M-282 -62 H284 V36 L254 62 H-282 Z" fill="#FFE56A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-279} y={-59} width={560} height={22} fill="#F5D24A" />
    <path d="M254 62 L284 36 Q262 40 254 62 Z" fill="#E8C23A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-262 -26 H262" stroke="#FFF4B0" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    {/* # faint ruled lines + marker "?" + a hand-drawn underline */}
    {[14, 40].map((ly) => <path key={ly} d={`M-250 ${ly} H236`} stroke="#E9CF5A" strokeWidth={2.5} />)}
    <text x={0} y={44} textAnchor="middle" fill={RED} stroke={RED} strokeWidth={3} style={BB(112)} transform="rotate(-4)">?</text>
  </g>
}

// # the kitchen pass: steel counter under heat lamps, order tickets on a rail, pans + shelves, chef's station
export const Kitchen: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#DCE4E8" bottom="#F2F4F2" h={1300} />
    {/* # white tile wall */}
    {Array.from({ length: 22 }, (_, r) => <path key={r} d={`M0 ${80 + r * 56} H1080`} stroke="#C8D0D4" strokeWidth={2} />)}
    {Array.from({ length: 22 * 10 }, (_, k) => <path key={`t${k}`} d={`M${(k % 10) * 112 + (Math.floor(k / 10) % 2) * 56} ${80 + Math.floor(k / 10) * 56} v56`} stroke="#C8D0D4" strokeWidth={2} />)}
    {/* # shelves with pots, jars */}
    {[360, 560].map((sy, k) => <g key={sy}><rect x={60} y={sy} width={960} height={18} fill="#9AA4AC" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, j) => <g key={j} transform={`translate(${110 + j * 120} ${sy})`}>{(j + k) % 2 ? <g><rect x={-36} y={-70} width={72} height={70} rx={8} fill="#B8C0C8" stroke={INK} strokeWidth={4} /><rect x={-44} y={-78} width={88} height={12} rx={4} fill="#8A949C" stroke={INK} strokeWidth={3} /></g>
        : <g><rect x={-22} y={-80} width={44} height={80} rx={8} fill={[GOLD, OLIVE, RED, TERRA][(j + k) % 4]} stroke={INK} strokeWidth={4} /><rect x={-24} y={-90} width={48} height={14} rx={4} fill="#6A4A2A" stroke={INK} strokeWidth={3} /></g>}</g>)}</g>)}
    {/* # hanging pans */}
    {[200, 320, 760, 880].map((px, k) => <g key={px}><path d={`M${px} 640 V700`} stroke={INK} strokeWidth={4} /><circle cx={px} cy={760} r={56 - k * 4} fill="#3A3A44" stroke={INK} strokeWidth={5} /><rect x={px - 6} y={680} width={12} height={40} fill="#3A3A44" /></g>)}
    {/* # ticket rail with order slips */}
    <rect x={120} y={880} width={840} height={14} fill="#9AA4AC" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${170 + k * 104} 894) rotate(${(k % 3 - 1) * 3})`}><rect x={-40} y={0} width={80} height={110} fill="#FFFFFF" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((l) => <path key={l} d={`M-28 ${22 + l * 20} H${18 - (l % 2) * 20}`} stroke="#8A8A8A" strokeWidth={4} />)}</g>)}
    {/* # heat lamps + pass counter */}
    {[300, 540, 780].map((lx) => <g key={lx}><path d={`M${lx} 0 V1040`} stroke={INK} strokeWidth={3} /><path d={`M${lx - 70} 1100 L${lx - 50} 1050 H${lx + 50} L${lx + 70} 1100 Z`} fill={RED} stroke={INK} strokeWidth={5} /><Glow id={`${id}-h${lx}`} x={lx} y={1180} r={160} c="#FF9A5A" o={0.35} /></g>)}
    <rect x={0} y={1260} width={SW} height={60} fill="#C8D0D8" stroke={INK} strokeWidth={6} />
    <rect x={0} y={1320} width={SW} height={600} fill="#8A949C" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={30 + k * 180} y={1360} width={150} height={240} rx={10} fill="#9AA4AC" stroke={INK} strokeWidth={4} />)}
  </g>
)

// # a cash register / till that fills with notes; fill 0..1, ring 0..1 pops the drawer
export const Till: React.FC<{ x: number; y: number; s?: number; fill?: number; ring?: number; amount?: string }> = ({ x, y, s = 1, fill = 0, ring = 0, amount = '' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 0 L-150 -170 H150 L170 0 Z" fill={BRASS} stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-260} width={240} height={90} rx={10} fill="#2A2A34" stroke={INK} strokeWidth={6} /><text y={-198} textAnchor="middle" fill="#7AF0A0" style={BB(56)}>{amount}</text>
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-110 + (k % 4) * 58} y={-150 + Math.floor(k / 4) * 44} width={44} height={32} rx={6} fill="#FFF6E0" stroke={INK} strokeWidth={3} />)}
    <g transform={`translate(0 ${ring * 70})`}><rect x={-180} y={0} width={360} height={80} rx={8} fill="#C89A2E" stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.round(fill * 10) }, (_, k) => <rect key={k} x={-160 + k * 32} y={-10 - (k % 3) * 8} width={60} height={34} rx={4} fill="#8ED08A" stroke={INK} strokeWidth={3} />)}</g>
  </g>
)
// # a ship's anchor, engraved with a price
export const Anchor: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string }> = ({ x, y, s = 1, r = 0, label = '$120' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle cx={0} cy={-260} r={40} fill="none" stroke="#5A6470" strokeWidth={22} />
    <rect x={-20} y={-220} width={40} height={300} fill="#6A7480" stroke={INK} strokeWidth={6} />
    <rect x={-110} y={-190} width={220} height={36} rx={14} fill="#6A7480" stroke={INK} strokeWidth={6} />
    <path d="M-170 0 Q-150 120 0 130 Q150 120 170 0 L200 30 L190 -40 L130 -20 L160 0 Q140 80 0 86 Q-140 80 -160 0 L-130 -20 L-190 -40 L-200 30 Z" fill="#6A7480" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-80} y={-130} width={160} height={70} rx={10} fill={RED} stroke={INK} strokeWidth={5} /><text y={-80} textAnchor="middle" fill="#FFFFFF" style={BB(56)}>{label}</text>
  </g>
)
// # a balance scale: tilt -1..1 (positive = right side down)
export const Scale: React.FC<{ x: number; y: number; s?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, s = 1, tilt = 0, left, right }) => {
  const a = tilt * 18, dy = Math.sin((a * Math.PI) / 180) * 300
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 0 H120 L80 -40 H-80 Z" fill={BRASS} stroke={INK} strokeWidth={6} /><rect x={-16} y={-560} width={32} height={520} fill={BRASS} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-570} r={30} fill={GOLD} stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${a} 0 -570)`}><rect x={-320} y={-584} width={640} height={28} rx={10} fill={GOLD} stroke={INK} strokeWidth={6} /></g>
    {[[-300, -dy, left], [300, dy, right]].map(([px, py, node], k) => <g key={k} transform={`translate(${px} ${-570 + (py as number)})`}>
      <path d="M0 0 L-110 220 M0 0 L110 220" stroke={INK} strokeWidth={4} /><path d="M-140 220 H140 Q120 280 0 280 Q-120 280 -140 220 Z" fill={BRASS} stroke={INK} strokeWidth={6} />
      <g transform="translate(0 214)">{node as React.ReactNode}</g></g>)}
  </g>
}
// # a price tag with a string
export const Tag: React.FC<{ x: number; y: number; s?: number; r?: number; text: string; c?: string; ink?: string; o?: number }> = ({ x, y, s = 1, r = 0, text, c = '#FFFFFF', ink = INK, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-110 -50 H70 L120 0 L70 50 H-110 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cx={80} cy={0} r={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <text x={-20} y={20} textAnchor="middle" fill={ink} style={BB(64)}>{text}</text>
  </g>
)

// ---------------------------------------------------------------- the 1992 camera study
// # a retro 1992 electronics shop: neon sign, CRT TVs stacked, posters, display shelves, carpet, wall calendar 1992
export const CameraShop: React.FC<{ id: string; floor?: number }> = ({ id, floor = 1320 }) => (
  <g>
    <Grad id={id} top="#2E7AA8" bottom="#5EB0D0" h={floor} />
    {/* # memphis-style wall pattern */}
    {Array.from({ length: 40 }, (_, k) => { const x = (k * 137) % 1080, y = 120 + ((k * 211) % 700)
      return k % 3 === 0 ? <circle key={k} cx={x} cy={y} r={10} fill="#FFD45A" opacity={0.6} /> : k % 3 === 1 ? <path key={k} d={`M${x - 14} ${y + 10} L${x} ${y - 12} L${x + 14} ${y + 10} Z`} fill={PINK} opacity={0.6} /> : <path key={k} d={`M${x - 16} ${y} q8 -12 16 0 t16 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} /> })}
    {/* # neon shop sign */}
    <rect x={240} y={150} width={600} height={130} rx={24} fill="#1E1A2E" stroke={INK} strokeWidth={7} />
    <text x={540} y={240} textAnchor="middle" fill="#FF6AC8" style={BB(76, 8)}>PHOTO WORLD</text>
    <Glow id={`${id}-neon`} x={540} y={215} r={360} c="#FF6AC8" o={0.25} />
    {/* # calendar 1992 */}
    <g transform="translate(940 420)"><rect x={-80} y={-90} width={160} height={190} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-80} y={-90} width={160} height={50} rx={8} fill={RED} stroke={INK} strokeWidth={5} /><text y={-52} textAnchor="middle" fill="#FFFFFF" style={BB(40)}>1992</text>
      {Array.from({ length: 15 }, (_, k) => <rect key={k} x={-62 + (k % 5) * 26} y={-28 + Math.floor(k / 5) * 34} width={18} height={22} fill="#E8E4DE" />)}</g>
    {/* # stacked CRT TVs showing test bars */}
    {[[130, 520], [130, 700], [300, 700]].map(([tx, ty], k) => <g key={k} transform={`translate(${tx} ${ty})`}><rect x={-80} y={-80} width={160} height={150} rx={14} fill="#5A5A64" stroke={INK} strokeWidth={5} /><rect x={-62} y={-62} width={110} height={100} rx={16} fill="#1E1A2E" />
      {[GOLD, TEAL, PINK, GREEN, RED].map((c, j) => <rect key={j} x={-56 + j * 20} y={-54} width={20} height={84} fill={c} opacity={0.8} />)}<circle cx={64} cy={-30} r={8} fill={INK} /><circle cx={64} cy={0} r={8} fill={INK} /></g>)}
    {/* # poster of a film roll */}
    <g transform="translate(760 500) rotate(4)"><rect x={-90} y={-120} width={180} height={240} fill="#FFE08A" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-20} r={56} fill="#2A2A34" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-20} r={20} fill="#FFE08A" /><text y={90} textAnchor="middle" fill={RED} style={BB(40)}>FILM 36</text></g>
    {/* # back wall shelf strip */}
    <rect x={0} y={880} width={SW} height={22} fill="#E8E4DE" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${60 + k * 108} 880)`}><rect x={-34} y={-60} width={68} height={60} rx={6} fill={[GOLD, PINK, TEAL, '#FFFFFF'][k % 4]} stroke={INK} strokeWidth={4} /><text y={-22} textAnchor="middle" fill={INK} style={BB(20)}>{['FILM', 'ROLL', 'FLASH', 'LENS'][k % 4]}</text></g>)}
    {/* # carpet floor */}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#6A4A9A" />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 173) % 1080} cy={floor + 40 + ((k * 97) % 560)} r={10} fill="#8A6ABE" />)}
    <rect x={0} y={floor - 14} width={SW} height={16} fill="#3A2A5A" />
  </g>
)
// # a display plinth with a camera on top: kind 0 basic compact, 1 mid SLR, 2 gold pro camera; spot glows on top
export const CameraStand: React.FC<{ x: number; y: number; s?: number; kind: 0 | 1 | 2; price: string; spot?: number; dust?: number; o?: number; c?: string }> = ({ x, y, s = 1, kind, price, spot = 0, dust = 0, o = 1, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {spot > 0 && <path d="M-40 -900 L40 -900 L170 -260 L-170 -260 Z" fill="#FFF6C8" opacity={0.35 * spot} />}
    <rect x={-120} y={-260} width={240} height={260} fill={c ?? ['#FFFFFF', '#FFFFFF', '#2A2A34'][kind]} stroke={INK} strokeWidth={6} />
    <rect x={-136} y={-280} width={272} height={28} rx={8} fill={['#E8E4DE', '#E8E4DE', BRASS][kind]} stroke={INK} strokeWidth={5} />
    <g transform="translate(0 -290)">
      {kind === 0 && <g><rect x={-80} y={-100} width={160} height={100} rx={16} fill="#B8C0C8" stroke={INK} strokeWidth={5} /><circle cx={10} cy={-50} r={34} fill="#3A3A44" stroke={INK} strokeWidth={5} /><circle cx={10} cy={-50} r={16} fill="#6A8AC8" /><rect x={-66} y={-90} width={30} height={18} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>}
      {kind === 1 && <g><path d="M-100 0 V-100 H-40 L-24 -130 H24 L40 -100 H100 V0 Z" fill="#2A2A34" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-46} r={44} fill="#5A5A64" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-46} r={24} fill="#4A7AC8" /><rect x={-90} y={-90} width={26} height={16} rx={4} fill={RED} /></g>}
      {kind === 2 && <g><path d="M-120 0 V-120 H-50 L-30 -156 H30 L50 -120 H120 V0 Z" fill={GOLD} stroke={INK} strokeWidth={5} /><rect x={-48} y={-80} width={96} height={130} rx={20} fill="#2A2A34" stroke={INK} strokeWidth={5} transform="translate(0 -10)" /><circle cx={0} cy={-30} r={32} fill="#4A7AC8" stroke={INK} strokeWidth={4} /><circle cx={-12} cy={-42} r={8} fill="#FFFFFF" opacity={0.7} /></g>}
    </g>
    <rect x={-90} y={-200} width={180} height={80} rx={12} fill={[GREEN, TEAL, RED][kind]} stroke={INK} strokeWidth={5} /><text y={-142} textAnchor="middle" fill="#FFFFFF" style={BB(56)}>{price}</text>
    {dust > 0 && <g opacity={dust}><path d="M80 -440 L150 -480 M80 -440 L140 -400 M80 -440 L100 -500 M80 -440 L160 -440" stroke="#FFFFFF" strokeWidth={3} /><path d="M110 -460 Q125 -440 120 -420" stroke="#FFFFFF" strokeWidth={2} fill="none" /></g>}
  </g>
)
// # a research lab with a one-way mirror, shelves of binders, clipboards, a whiteboard of tallies
export const Lab: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#E8F0F4" bottom="#F8FAFA" h={1320} />
    <rect x={80} y={300} width={600} height={520} rx={12} fill="#3A4A6A" stroke={INK} strokeWidth={8} /><rect x={80} y={300} width={600} height={520} rx={12} fill="#FFFFFF" opacity={0.12} />
    <path d="M140 760 L360 360 M260 780 L460 400" stroke="#FFFFFF" strokeWidth={14} opacity={0.2} />
    {/* # silhouettes of shoppers behind the mirror */}
    {[220, 380, 540].map((sx, k) => <g key={sx} opacity={0.5}><circle cx={sx} cy={560} r={34} fill="#6A7AA0" /><path d={`M${sx - 50} 820 Q${sx - 50} 620 ${sx} 610 Q${sx + 50} 620 ${sx + 50} 820 Z`} fill="#6A7AA0" /></g>)}
    <rect x={740} y={300} width={260} height={360} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((r) => <g key={r}>{Array.from({ length: 4 + r * 2 }, (_, k) => <path key={k} d={`M${770 + k * 18} ${360 + r * 100} v50`} stroke={[GREEN, TEAL, RED][r]} strokeWidth={6} />)}</g>)}
    <rect x={740} y={700} width={260} height={18} fill="#9AA4AC" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={752 + k * 34} y={620 + 20} width={28} height={60} fill={[GOLD, TEAL, RED, OLIVE][k % 4]} stroke={INK} strokeWidth={3} />)}
    <rect x={0} y={1320} width={SW} height={600} fill="#C8D0D4" />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${k * 120} 1320 L${k * 120 - 80} 1920`} stroke="#B0B8BC" strokeWidth={3} />)}
    <rect x={120} y={1080} width={840} height={30} rx={8} fill="#E8E4DE" stroke={INK} strokeWidth={5} /><path d="M160 1110 V1320 M920 1110 V1320" stroke={INK} strokeWidth={8} />
    {[260, 520, 780].map((cx, k) => <g key={cx} transform={`translate(${cx} 1080) rotate(${k * 4 - 4})`}><rect x={-50} y={-70} width={100} height={70} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-20} y={-80} width={40} height={16} rx={4} fill="#9AA4AC" stroke={INK} strokeWidth={3} /></g>)}
  </g>
)

// ---------------------------------------------------------------- money feel
// # a wallet: open 0..1 shows notes; hurt 0..1 adds a red sting glow + sweat; smile when calm
export const Wallet: React.FC<{ x: number; y: number; s?: number; hurt?: number; calm?: number }> = ({ x, y, s = 1, hurt = 0, calm = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {hurt > 0 && <circle r={260} fill={RED} opacity={0.18 * hurt} />}
    {calm > 0 && <circle r={260} fill={GREEN} opacity={0.16 * calm} />}
    {[0, 1, 2].map((k) => <rect key={k} x={-150 + k * 16} y={-150 - k * 10} width={260} height={120} rx={8} fill="#8ED08A" stroke={INK} strokeWidth={4} transform={`rotate(${-6 + k * 5})`} />)}
    <rect x={-200} y={-90} width={400} height={240} rx={30} fill="#8A4A2A" stroke={INK} strokeWidth={7} /><rect x={-200} y={-90} width={400} height={80} rx={30} fill="#A85E36" stroke={INK} strokeWidth={6} />
    <circle cx={150} cy={-50} r={18} fill={BRASS} stroke={INK} strokeWidth={4} />
    {/* # face on the wallet */}
    <circle cx={-60} cy={40} r={14} fill={INK} /><circle cx={40} cy={40} r={14} fill={INK} />
    <path d={hurt > 0.5 ? 'M-60 110 Q-10 70 40 110' : 'M-60 90 Q-10 130 40 90'} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    {hurt > 0.5 && <path d="M110 -20 q14 30 0 44 q-14 -14 0 -44 Z" fill="#8AD8FF" stroke={INK} strokeWidth={3} />}
  </g>
)
// # a big sharp dollar sign "bee" with wings and a stinger
export const DollarBee: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse cx={-50} cy={-90} rx={60} ry={34} fill="#FFFFFF" stroke={INK} strokeWidth={4} opacity={0.8} transform="rotate(-25 -50 -90)" />
    <ellipse cx={50} cy={-90} rx={60} ry={34} fill="#FFFFFF" stroke={INK} strokeWidth={4} opacity={0.8} transform="rotate(25 50 -90)" />
    <circle r={90} fill={RED} stroke={INK} strokeWidth={7} /><text y={46} textAnchor="middle" fill="#FFFFFF" style={BB(150)}>$</text>
    <path d="M0 90 L-14 120 L0 160 L14 120 Z" fill={INK} />
  </g>
)

// ---------------------------------------------------------------- endings
// # the restaurant from the street at night: brick facade, striped awning, big lit window, string lights, lamp post, cobbles
export const StreetFront: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={id} top="#2A2A6A" mid="#5A4A9A" bottom="#E88A7A" h={900} />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 157) % 1080} cy={40 + ((k * 89) % 300)} r={k % 4 ? 2 : 4} fill="#FFFFFF" opacity={0.7} />)}
    <circle cx={860} cy={170} r={60} fill="#FFF6D0" /><circle cx={884} cy={156} r={52} fill="#5A4A9A" opacity={0.5} />
    {/* # neighbour buildings */}
    <rect x={-20} y={380} width={220} height={900} fill="#C86A4A" stroke={INK} strokeWidth={6} /><rect x={880} y={340} width={220} height={940} fill="#6A9AC8" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((r) => <g key={r}><rect x={30} y={440 + r * 150} width={60} height={90} fill="#FFE08A" stroke={INK} strokeWidth={4} opacity={r % 2 ? 1 : 0.5} /><rect x={110} y={440 + r * 150} width={60} height={90} fill="#FFE08A" stroke={INK} strokeWidth={4} opacity={r % 2 ? 0.5 : 1} />
      <rect x={910} y={400 + r * 150} width={60} height={90} fill="#FFE08A" stroke={INK} strokeWidth={4} opacity={r % 2 ? 1 : 0.4} /><rect x={990} y={400 + r * 150} width={60} height={90} fill="#FFE08A" stroke={INK} strokeWidth={4} /></g>)}
    {/* # the restaurant */}
    <rect x={200} y={300} width={680} height={980} fill="#B84A3A" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 40 }, (_, k) => <rect key={k} x={210 + (k % 8) * 84 + (Math.floor(k / 8) % 2) * 40} y={320 + Math.floor(k / 8) * 50} width={70} height={36} fill="#A83E30" opacity={0.6} />)}
    <rect x={260} y={420} width={560} height={110} rx={14} fill="#1E1A2E" stroke={INK} strokeWidth={6} /><text x={540} y={500} textAnchor="middle" fill={BRASS} style={BB(70, 8)}>LA BRASSERIE</text>
    {/* # awning */}
    <path d="M220 640 H860 L900 760 H180 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${220 + k * 80} 640 H${260 + k * 80} L${180 + k * 90 + 45} 760 H${180 + k * 90} Z`} fill={WINE} />)}
    <path d="M180 760 Q210 800 240 760 Q270 800 300 760 Q330 800 360 760 Q390 800 420 760 Q450 800 480 760 Q510 800 540 760 Q570 800 600 760 Q630 800 660 760 Q690 800 720 760 Q750 800 780 760 Q810 800 840 760 Q870 800 900 760" stroke={INK} strokeWidth={5} fill={WINE} />
    {/* # big window with warm diners inside */}
    <rect x={250} y={820} width={580} height={360} rx={10} fill="#FFD08A" stroke={INK} strokeWidth={7} />
    <Glow id={`${id}-win`} x={540} y={1000} r={420} c="#FFC870" o={0.45} />
    <SideTable x={400} y={1110} s={0.6} a={TEAL} b={PINK} /><SideTable x={690} y={1110} s={0.6} a={GOLD} b={LILAC} />
    <path d="M540 820 V1180" stroke={INK} strokeWidth={6} />
    {/* # string lights across the street */}
    <path d="M0 260 Q540 380 1080 240" stroke="#2A2030" strokeWidth={3} fill="none" />
    {Array.from({ length: 16 }, (_, k) => { const t = k / 15; const bx = t * 1080, by = (1 - t) * (1 - t) * 260 + 2 * (1 - t) * t * 380 + t * t * 240; return <g key={k}><circle cx={bx} cy={by + 10} r={11} fill={['#FFE6A0', '#FFB0C8', '#A8F0E0'][k % 3]} /><Glow id={`${id}-b${k}`} x={bx} y={by + 10} r={40} c="#FFE6A0" o={0.4} /></g> })}
    {/* # lamp post */}
    <g transform="translate(1000 1300)"><rect x={-10} y={-560} width={20} height={560} fill="#2A2A34" /><path d="M-40 -560 H40 L30 -620 H-30 Z" fill="#2A2A34" /><circle cx={0} cy={-580} r={20} fill="#FFF0B0" /><Glow id={`${id}-lamp`} x={0} y={-580} r={200} c="#FFE6A0" o={0.5} /></g>
    {/* # pavement + cobbles */}
    <rect x={0} y={1280} width={SW} height={640} fill="#8A7A8A" />
    {Array.from({ length: 80 }, (_, k) => <rect key={k} x={(k % 10) * 110 + (Math.floor(k / 10) % 2) * 55 - 20} y={1300 + Math.floor(k / 10) * 74} width={96} height={60} rx={14} fill="#9A8A9A" stroke="#6A5A6A" strokeWidth={3} />)}
    <Plant x={190} y={1300} s={0.7} /><Plant x={890} y={1300} s={0.7} c={OLIVE} />
  </g>
)
// # a glass cloche over a dish under a spotlight on a pedestal
export const Cloche: React.FC<{ x: number; y: number; s?: number; lift?: number; children?: React.ReactNode }> = ({ x, y, s = 1, lift = 0, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 -1100 L60 -1100 L260 -60 L-260 -60 Z" fill="#FFF6C8" opacity={0.25} />
    <rect x={-200} y={0} width={400} height={320} fill={WINE} stroke={INK} strokeWidth={6} /><rect x={-230} y={-20} width={460} height={40} rx={10} fill={BRASS} stroke={INK} strokeWidth={6} />
    <g transform="translate(0 -30)">{children}</g>
    <g transform={`translate(0 ${-lift * 260})`}><path d="M-200 -20 Q-200 -300 0 -300 Q200 -300 200 -20 Z" fill="#DFF4FF" opacity={0.45} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-318} r={22} fill={BRASS} stroke={INK} strokeWidth={5} /><path d="M-130 -100 Q-140 -220 -60 -260" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.7} strokeLinecap="round" /></g>
  </g>
)

// # a close tabletop that fills the lower frame: linen with a woven border, a full place setting, wine glass, bread, salt + pepper, candle
export const TableTop: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={0} y={y} width={SW} height={SH - y} fill={LINEN} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${k * 80} ${y} L${k * 80 - 60} ${SH}`} stroke="#EFE4D0" strokeWidth={6} />)}
    <rect x={0} y={y + 18} width={SW} height={16} fill={WINE} opacity={0.7} /><rect x={0} y={y + 40} width={SW} height={6} fill={BRASS} opacity={0.8} />
    {/* # left: plate + cutlery + napkin */}
    <g transform={`translate(110 ${y + 330})`}><ellipse rx={120} ry={44} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><ellipse rx={84} ry={28} fill="#F4F0E8" />
      <rect x={140} y={-60} width={12} height={130} rx={6} fill="#B8C0C8" stroke={INK} strokeWidth={3} /><path d="M-148 -60 v130 M-160 -60 v30 M-136 -60 v30" stroke="#B8C0C8" strokeWidth={8} strokeLinecap="round" />
      <path d="M-40 -14 L30 -40 L60 10 L-10 30 Z" fill={WINE} stroke={INK} strokeWidth={3} /></g>
    {/* # right: wine glass, bread basket, salt + pepper, little candle */}
    <g transform={`translate(950 ${y + 300})`}><path d="M-34 -120 Q0 -30 34 -120 Z" fill={WINE} stroke={INK} strokeWidth={4} opacity={0.9} /><path d="M0 -50 V20 M-24 22 H24" stroke={INK} strokeWidth={5} /></g>
    <g transform={`translate(840 ${y + 380})`}><path d="M-80 0 L80 0 L60 50 L-60 50 Z" fill="#C8863A" stroke={INK} strokeWidth={4} /><ellipse cx={-30} cy={-6} rx={36} ry={20} fill="#E8B060" stroke={INK} strokeWidth={3} /><ellipse cx={30} cy={-10} rx={36} ry={20} fill="#D89A48" stroke={INK} strokeWidth={3} /></g>
    {[[250, '#FFFFFF'], [290, '#3A3A44']].map(([x, cl]) => <g key={x as number} transform={`translate(${x} ${y + 460})`}><rect x={-14} y={-50} width={28} height={50} rx={8} fill={cl as string} stroke={INK} strokeWidth={3} /><rect x={-10} y={-62} width={20} height={14} rx={4} fill="#B8C0C8" stroke={INK} strokeWidth={2} /></g>)}
    <g transform={`translate(700 ${y + 470})`}><rect x={-26} y={-30} width={52} height={30} rx={6} fill={BRASS} stroke={INK} strokeWidth={3} /><rect x={-8} y={-70} width={16} height={40} fill="#FFF6E0" stroke={INK} strokeWidth={2} /><ellipse cx={0} cy={-80} rx={6} ry={11} fill="#FFC040" /></g>
  </g>
)
