// ============================================================
// "Why the Rich Keep Getting Richer": four extra sets added 2026-12-19 when the owner asked for a new
// shot per phrase (rule r165) instead of 8 long pieces. Same house style as sets.tsx: far / mid / near
// layers, ink outlines, still backgrounds (motion only from story events). Caption band y 1450–1650 stays plain.
//   BusStop     — dusk street, bus shelter, timetable, lamp, bins (hook: "everyone else struggles to keep up")
//   PayDesk     — home desk by a window at dusk: lamp, mug, calculator, plant (hook: "not just because they earn more")
//   ShopStreet  — bright shopping street: boutique, electronics shop, cafe sign, planters (A buys things / B walks past)
//   TradeScreen — a trader's desk with a big stock-chart screen, keyboard, mug, notebook (B buys stocks)
// ============================================================
import React from 'react'
import {
  SW, SH, INK, GOLD, GOLD2, GOLDL, TEAL, TEAL2, ORANGE, ORANGE2, CREAM, PAPER, HONEY, HONEY2, PEACH, ROSE, VIOLET, VIOLET2, NIGHT,
  RED, GREEN, GREEN2, SKY, SKY2, STEEL, STEEL2, LEAF, LEAF2, BRICK, BRICK2, Grad, Glow, BB, rnd,
} from './kit'
import { Skyline } from './sets'

// # ground line of each new set (where feet / props stand)
export const BUS_FL = 1260, PAY_DESK = 1120, SHOP_FL = 1300, TRADE_DESK = 1180

// ---------------------------------------------------------------- BUS STOP at dusk
export const BusStop: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-sky`} top="#3E3484" mid="#B05A8E" bottom="#FFB48A" h={1100} />
    <Skyline y={900} c="#5A4A92" win={0.4} seed={21} o={0.85} />
    {/* back row of shops: shutters half down, one lit window */}
    <rect x={0} y={760} width={SW} height={340} fill="#7A5A8E" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <g key={k}>
      <rect x={30 + k * 265} y={820} width={220} height={220} rx={8} fill={k === 2 ? '#FFD98A' : '#4A3E6E'} stroke={INK} strokeWidth={5} />
      {k !== 2 && Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${30 + k * 265} ${840 + j * 28} H${250 + k * 265}`} stroke="#6A5A8E" strokeWidth={4} />)}
      <rect x={20 + k * 265} y={790} width={240} height={30} rx={6} fill={[ROSE, TEAL2, ORANGE, VIOLET][k]} stroke={INK} strokeWidth={4} />
    </g>)}
    {/* sidewalk */}
    <rect x={0} y={1100} width={SW} height={BUS_FL - 1100} fill="#9A90BC" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} 1100 V${BUS_FL}`} stroke="#7E74A2" strokeWidth={4} />)}
    {/* bus shelter: glass, roof, bench, timetable */}
    <g transform="translate(250 0)">
      <rect x={-170} y={880} width={340} height={26} rx={6} fill={STEEL2} stroke={INK} strokeWidth={5} />
      {[-160, 150].map((px) => <rect key={px} x={px} y={906} width={14} height={BUS_FL - 906} fill={STEEL2} stroke={INK} strokeWidth={4} />)}
      <rect x={-146} y={910} width={296} height={250} fill="#BFE6FF" opacity={0.35} stroke={INK} strokeWidth={4} />
      <rect x={-120} y={1150} width={240} height={20} rx={6} fill={HONEY} stroke={INK} strokeWidth={4} />
      <rect x={-104} y={1170} width={12} height={BUS_FL - 1170} fill={INK} /><rect x={92} y={1170} width={12} height={BUS_FL - 1170} fill={INK} />
      <rect x={40} y={930} width={90} height={120} rx={6} fill={PAPER} stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={52} y={946 + k * 24} width={66 - (k % 2) * 18} height={10} rx={5} fill={STEEL} />)}
    </g>
    {/* bus stop pole + lamp + bin */}
    <path d={`M560 ${BUS_FL} V860`} stroke={INK} strokeWidth={10} />
    <circle cx={560} cy={850} r={40} fill={RED} stroke={INK} strokeWidth={6} /><rect x={530} y={842} width={60} height={16} rx={4} fill={PAPER} />
    <path d={`M1000 ${BUS_FL} V820`} stroke={INK} strokeWidth={10} /><rect x={974} y={800} width={52} height={26} rx={8} fill={INK} /><circle cx={1000} cy={832} r={14} fill="#FFE8A0" />
    <Glow id={`${id}-lamp`} x={1000} y={840} r={200} c="#FFE0A0" o={0.5} />
    <rect x={860} y={BUS_FL - 90} width={64} height={90} rx={8} fill={GREEN2} stroke={INK} strokeWidth={5} />
    {/* kerb + road (caption band is plain road) */}
    <rect x={0} y={BUS_FL} width={SW} height={22} fill="#D8D0EC" stroke={INK} strokeWidth={5} />
    <rect x={0} y={BUS_FL + 22} width={SW} height={SH - BUS_FL - 22} fill="#3A345E" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 190} y={1420} width={110} height={14} rx={7} fill="#E8E0A0" opacity={0.7} />)}
  </g>
)

// ---------------------------------------------------------------- PAY DESK at home, dusk window
export const PayDesk: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-wall`} top="#FFD9B8" bottom="#F4B68C" h={1300} />
    {/* window to a dusk city with the mansion hill */}
    <rect x={120} y={240} width={560} height={600} rx={12} fill={INK} />
    <Grad id={`${id}-win`} top="#5A4A9E" mid="#D07AA0" bottom="#FFC69A" x={136} y={256} w={528} h={568} />
    <Skyline y={820} c="#6A5AA8" win={0.4} seed={9} o={0.9} />
    <rect x={0} y={240} width={120} height={620} fill="#F4B68C" /><rect x={680} y={240} width={400} height={620} fill="#FFD0AC" />
    <path d="M400 256 V824 M136 540 H664" stroke={INK} strokeWidth={8} />
    {/* curtains */}
    <path d="M90 220 Q140 520 100 870 H150 Q190 520 150 220Z" fill={TEAL} stroke={INK} strokeWidth={5} />
    <path d="M710 220 Q660 520 700 870 H650 Q610 520 650 220Z" fill={TEAL} stroke={INK} strokeWidth={5} />
    {/* shelf with books and a framed photo */}
    <rect x={740} y={420} width={280} height={18} rx={4} fill={HONEY2} stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={756 + k * 34} y={330 - (k % 2) * 16} width={28} height={90 + (k % 2) * 16} rx={3} fill={[RED, GOLD, TEAL2, VIOLET, ORANGE][k]} stroke={INK} strokeWidth={3} />)}
    <rect x={940} y={334} width={66} height={86} rx={4} fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={950} y={344} width={46} height={66} fill={SKY} />
    {/* desk */}
    <rect x={40} y={PAY_DESK} width={1000} height={40} rx={8} fill={HONEY} stroke={INK} strokeWidth={6} />
    <rect x={80} y={PAY_DESK + 40} width={44} height={300} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={956} y={PAY_DESK + 40} width={44} height={300} fill={HONEY2} stroke={INK} strokeWidth={5} />
    {/* desk lamp, mug, calculator, plant */}
    <path d={`M180 ${PAY_DESK} V${PAY_DESK - 40} L240 ${PAY_DESK - 200} L330 ${PAY_DESK - 230}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d={`M300 ${PAY_DESK - 270} L380 ${PAY_DESK - 200} L330 ${PAY_DESK - 170}Z`} fill={ORANGE} stroke={INK} strokeWidth={5} />
    <Glow id={`${id}-lamp`} x={380} y={PAY_DESK - 80} r={340} c="#FFE8A0" o={0.45} />
    <rect x={150} y={PAY_DESK - 16} width={70} height={16} rx={4} fill={INK} />
    <rect x={820} y={PAY_DESK - 90} width={70} height={90} rx={10} fill={PAPER} stroke={INK} strokeWidth={5} /><path d={`M890 ${PAY_DESK - 70} q30 0 30 25 q0 25 -30 25`} stroke={INK} strokeWidth={5} fill="none" />
    <rect x={680} y={PAY_DESK - 120} width={100} height={120} rx={10} fill={STEEL2} stroke={INK} strokeWidth={5} />
    <rect x={692} y={PAY_DESK - 108} width={76} height={28} rx={4} fill="#BFF0C8" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={694 + (k % 3) * 26} y={PAY_DESK - 70 + Math.floor(k / 3) * 22} width={18} height={14} rx={3} fill={PAPER} />)}
    <path d={`M960 ${PAY_DESK} L950 ${PAY_DESK - 60} H1010 L1000 ${PAY_DESK}Z`} fill={BRICK} stroke={INK} strokeWidth={4} />
    {[-30, 0, 30].map((a, k) => <ellipse key={k} cx={980 + a * 0.8} cy={PAY_DESK - 100 + Math.abs(a)} rx={18} ry={44} fill={LEAF} stroke={INK} strokeWidth={4} transform={`rotate(${a} ${980} ${PAY_DESK - 60})`} />)}
    {/* floor (caption band) */}
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#C88A5E" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 140} 1300 V${SH}`} stroke="#AE7448" strokeWidth={4} />)}
  </g>
)

// ---------------------------------------------------------------- SHOPPING STREET, bright day
export const ShopStreet: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Grad id={`${id}-sky`} top="#8AD0FF" bottom="#E8F6FF" h={700} />
    {/* three shopfronts */}
    {[
      { x: 0, w: 380, wall: '#FFB8C8', awn: ROSE, sign: 'BOUTIQUE' },
      { x: 380, w: 380, wall: '#BFE2FF', awn: SKY2, sign: 'TECH' },
      { x: 760, w: 320, wall: '#FFE2A8', awn: ORANGE, sign: 'SHOES' },
    ].map((s, k) => <g key={k}>
      <rect x={s.x} y={380} width={s.w} height={SHOP_FL - 380} fill={s.wall} stroke={INK} strokeWidth={6} />
      <rect x={s.x + 30} y={420} width={s.w - 60} height={70} rx={10} fill={PAPER} stroke={INK} strokeWidth={5} />
      <text x={s.x + s.w / 2} y={472} textAnchor="middle" fill={INK} style={BB(44, 3)}>{s.sign}</text>
      {/* striped awning */}
      {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${s.x + j * s.w / 6} 520 h${s.w / 6} l-8 70 h${-s.w / 6 + 16}Z`} fill={j % 2 ? PAPER : s.awn} stroke={INK} strokeWidth={4} />)}
      {/* big display window */}
      <rect x={s.x + 30} y={620} width={s.w - 60} height={420} rx={8} fill="#DFF3FF" stroke={INK} strokeWidth={6} />
      <path d={`M${s.x + 50} 640 l60 60 M${s.x + 50} 700 l30 30`} stroke="#FFFFFF" strokeWidth={8} opacity={0.8} />
      <rect x={s.x + 30} y={1040} width={s.w - 60} height={30} fill={s.awn} stroke={INK} strokeWidth={4} />
    </g>)}
    {/* window displays: dress forms, a TV wall, shoe shelves */}
    {[110, 250].map((dx, k) => <g key={dx}><path d={`M${dx} 1040 V980`} stroke={INK} strokeWidth={6} /><path d={`M${dx - 40} 980 Q${dx} 760 ${dx + 40} 980Z`} fill={k ? TEAL : RED} stroke={INK} strokeWidth={5} /><circle cx={dx} cy={760} r={22} fill={PAPER} stroke={INK} strokeWidth={4} /></g>)}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={440 + (k % 2) * 140} y={680 + Math.floor(k / 2) * 150} width={120} height={110} rx={8} fill="#22202E" stroke={INK} strokeWidth={5} />)}
    {[0, 1, 2, 3].map((k) => <rect key={`s${k}`} x={452 + (k % 2) * 140} y={692 + Math.floor(k / 2) * 150} width={96} height={86} rx={4} fill={[SKY, GOLDL, '#FFB0C8', '#B8F0C8'][k]} />)}
    {[0, 1, 2].map((k) => <g key={k}><rect x={800} y={720 + k * 100} width={240} height={14} fill={HONEY2} stroke={INK} strokeWidth={3} />{[0, 1].map((j) => <path key={j} d={`M${830 + j * 110} ${720 + k * 100} q0 -40 30 -40 h40 q20 0 20 26 v14Z`} fill={[RED, GOLD, TEAL][k]} stroke={INK} strokeWidth={4} />)}</g>)}
    {/* pavement, planters, lamp */}
    <rect x={0} y={SHOP_FL - 230} width={SW} height={230} fill="#EFE2CC" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 130} ${SHOP_FL - 230} V${SHOP_FL}`} stroke="#D6C6AA" strokeWidth={4} />)}
    {[60, 1010].map((px) => <g key={px}><rect x={px - 40} y={SHOP_FL - 80} width={80} height={60} rx={6} fill={BRICK} stroke={INK} strokeWidth={4} /><circle cx={px} cy={SHOP_FL - 110} r={46} fill={LEAF} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={0} y={SHOP_FL} width={SW} height={22} fill="#CFC2A8" stroke={INK} strokeWidth={5} />
    <rect x={0} y={SHOP_FL + 22} width={SW} height={SH - SHOP_FL - 22} fill="#6A6A80" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 190} y={1520} width={110} height={14} rx={7} fill="#F2E6A0" opacity={0.75} />)}
    <Glow id={`${id}-sun`} x={540} y={300} r={600} c="#FFFFFF" o={0.25} />
  </g>
)

// ---------------------------------------------------------------- TRADE SCREEN: a desk with a big stock chart
export const TradeScreen: React.FC<{ id: string; rise: number }> = ({ id, rise }) => {
  // # the chart line: fixed shape, drawn up to `rise` (0..1) — illustrative, no real figures on it
  const pts = [[0, 0.2], [0.12, 0.28], [0.22, 0.22], [0.34, 0.4], [0.46, 0.36], [0.58, 0.55], [0.7, 0.5], [0.82, 0.72], [1, 0.9]]
  const X = (u: number) => 200 + u * 680, Y = (v: number) => 920 - v * 420
  const n = Math.max(2, Math.ceil(rise * pts.length))
  const d = pts.slice(0, n).map(([u, v], k) => `${k ? 'L' : 'M'}${X(u)} ${Y(v)}`).join(' ')
  return <g>
    <Grad id={`${id}-wall`} top="#2E3A5E" bottom="#46557E" h={1300} />
    {/* side screens on the wall */}
    {[60, 900].map((sx, k) => <g key={sx}><rect x={sx} y={300} width={140} height={220} rx={8} fill="#1C2240" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={sx + 14} y={320 + j * 32} width={60 + rnd(j + k * 7) * 50} height={12} rx={6} fill={j % 2 ? GREEN : '#7AA0D8'} opacity={0.8} />)}</g>)}
    {/* big monitor */}
    <rect x={160} y={420} width={760} height={560} rx={16} fill="#14182E" stroke={INK} strokeWidth={8} />
    <rect x={180} y={440} width={720} height={520} rx={8} fill="#1E2546" />
    {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M200 ${500 + k * 100} H880`} stroke="#2E3864" strokeWidth={3} />)}
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={X(k / 8) + 20} y={Y(pts[k][1]) - 10} width={18} height={60} fill={k % 3 === 2 ? RED : GREEN} opacity={0.35} /></g>)}
    <path d={d} stroke={GREEN} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <Glow id={`${id}-scr`} x={540} y={700} r={520} c="#5AC8F0" o={0.18} />
    <rect x={500} y={980} width={80} height={110} fill="#22202E" /><rect x={400} y={1080} width={280} height={24} rx={8} fill="#22202E" stroke={INK} strokeWidth={4} />
    {/* desk: keyboard, mug, notebook */}
    <rect x={40} y={TRADE_DESK} width={1000} height={40} rx={8} fill={HONEY} stroke={INK} strokeWidth={6} />
    <rect x={80} y={TRADE_DESK + 40} width={44} height={300} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={956} y={TRADE_DESK + 40} width={44} height={300} fill={HONEY2} stroke={INK} strokeWidth={5} />
    <rect x={330} y={TRADE_DESK - 26} width={420} height={26} rx={6} fill={STEEL} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={342 + k * 29} y={TRADE_DESK - 20} width={22} height={14} rx={3} fill={PAPER} />)}
    <rect x={820} y={TRADE_DESK - 90} width={70} height={90} rx={10} fill={TEAL} stroke={INK} strokeWidth={5} />
    <rect x={130} y={TRADE_DESK - 16} width={140} height={16} rx={4} fill={GOLD} stroke={INK} strokeWidth={4} />
    <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#363E60" />
    <rect x={0} y={1296} width={SW} height={10} fill={INK} opacity={0.5} />
  </g>
}
