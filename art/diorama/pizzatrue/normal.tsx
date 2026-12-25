// ============================================================
// BITCOIN PIZZA — OUR NORMAL STORY STYLE, NEW CHARACTERS (2026-11-22, test stills)
// Owner: "too close up. just build in our normal style. but without our usual
// casts. just new characters." So: the story kit + HD rig exactly as in the
// buffet Short (full-body acting in real lit places, warm palettes), with three
// NEW looks on the rig — laszlo, teen, driver (rig/hd/CharacterHD.tsx).
// Rules: rich detailed sets, no piles, nothing covering faces/hands/props.
// Render: npx remotion still art/index.tsx PizzaNormal out.png --props='{"shot":"den"}'
// ============================================================
import React from 'react'
import { getPose } from '../../rig/pose'
import { Cast, Chair, FLOOR, Grade, HERO_S, LightPool, Rays, Soft, SW, SH, Wallpaper, Planks, handOf, seatAt, type At } from '../story/kit'

const HERO = (x: number, y = FLOOR, scale = HERO_S): At => ({ x, y, scale })

// ------------------------------------------------------------ SHOT 1 — the night den: Laszlo types the offer
const DenStill: React.FC = () => {
  const deskTop = 1200
  const at = seatAt(430, deskTop)
  return (
    <g>
      {/* # wall: deep teal with a leaf wallpaper, wood skirting */}
      <rect width={SW} height={1330} fill="#2E5A5A" />
      <Wallpaper w={SW} h={1330} kind="leaf" c="#FFFFFF" o={0.08} />
      {/* # window: Florida night, palm, moon, a neighbour's lit window */}
      <g>
        <rect x={80} y={200} width={420} height={520} rx={6} fill="#5A3420" />
        <defs><linearGradient id="nd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1C2456" /><stop offset="100%" stopColor="#6A4A86" /></linearGradient></defs>
        <rect x={100} y={220} width={380} height={480} fill="url(#nd-sky)" />
        <circle cx={400} cy={300} r={36} fill="#FFF3D0" /><LightPool id="nd-moon" x={400} y={300} rx={110} ry={110} color="#FFF3D0" o={0.3} />
        <path d="M100 600 L170 566 L250 586 L330 552 L480 580 L480 700 L100 700 Z" fill="#1A1636" />
        <rect x={160} y={610} width={26} height={26} fill="#FFC86A" />
        <path d="M250 700 Q256 520 288 420" stroke="#120F24" strokeWidth={14} fill="none" />
        {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M288 420 q${Math.cos((a * Math.PI) / 180) * 70} ${-26 + Math.abs(a - 30) * 0.6} ${Math.cos((a * Math.PI) / 180) * 130} 34`} stroke="#120F24" strokeWidth={11} fill="none" strokeLinecap="round" />)}
        <rect x={286} y={220} width={8} height={480} fill="#5A3420" /><rect x={100} y={456} width={380} height={8} fill="#5A3420" />
        <rect x={70} y={700} width={440} height={24} rx={4} fill="#7A4A2C" />
      </g>
      {/* # shelf with books, a 2010 wall calendar, a rocket poster */}
      <rect x={600} y={360} width={380} height={18} rx={4} fill="#7A4A2C" />
      {[['#D9573F', 70], ['#E8B84A', 84], ['#4A7AB0', 64], ['#6A9A5A', 90], ['#9A6AB8', 72]].map(([c, h], k) => <rect key={k} x={620 + k * 40} y={360 - (h as number)} width={32} height={h as number} rx={3} fill={c as string} />)}
      <rect x={850} y={316} width={100} height={44} rx={6} fill="#2A2A30" /><circle cx={870} cy={338} r={5} fill="#7DFFB8" /><circle cx={888} cy={338} r={5} fill="#FFB04A" />
      <g transform="rotate(3 700 560)"><rect x={620} y={440} width={170} height={210} rx={4} fill="#FFF6E6" /><rect x={620} y={440} width={170} height={52} rx={4} fill="#D9473A" />
        <text x={705} y={478} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"' }}>MAY</text>
        <text x={705} y={600} textAnchor="middle" fill="#2A1A10" style={{ font: '400 86px "Bebas Neue"' }}>2010</text></g>
      {/* # a framed painting: a Florida beach at sunset (carved wood frame, cream mat, gallery light above) */}
      <g>
        <defs>
          <linearGradient id="nd-art-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A4A9A" /><stop offset="45%" stopColor="#E8708A" /><stop offset="100%" stopColor="#FFC27A" /></linearGradient>
          <linearGradient id="nd-art-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E89A7A" /><stop offset="100%" stopColor="#3A6A9A" /></linearGradient>
          <clipPath id="nd-art"><rect x={852} y={472} width={156} height={196} /></clipPath>
        </defs>
        <rect x={826} y={446} width={208} height={248} rx={6} fill="#8A5A2E" />
        <rect x={834} y={454} width={192} height={232} rx={4} fill="#B07A3E" />
        <rect x={842} y={462} width={176} height={216} fill="#F4EAD6" />
        <g clipPath="url(#nd-art)">
          <rect x={852} y={472} width={156} height={120} fill="url(#nd-art-sky)" />
          <circle cx={930} cy={584} r={30} fill="#FFE07A" /><circle cx={930} cy={584} r={44} fill="#FFE07A" opacity={0.3} />
          <rect x={852} y={584} width={156} height={50} fill="url(#nd-art-sea)" />
          {[598, 610, 622].map((y, k) => <path key={y} d={`M${900 - k * 6} ${y} L${960 + k * 6} ${y}`} stroke="#FFE6A0" strokeWidth={3} opacity={0.7 - k * 0.15} />)}
          <path d="M852 634 Q930 618 1008 634 L1008 668 L852 668 Z" fill="#F2D29A" />
          {/* # a small sailboat on the sunset path */}
          <path d="M944 606 L958 606 L951 586 Z" fill="#FFFFFF" /><path d="M951 586 L951 606" stroke="#3A2A2A" strokeWidth={1.5} /><path d="M940 607 L962 607 L958 612 L944 612 Z" fill="#3A2A2A" />
          {/* # two palms with full drooping fronds framing the scene */}
          <path d="M870 668 Q864 612 880 562" stroke="#2A1E2A" strokeWidth={6} fill="none" strokeLinecap="round" />
          {[[-150, 46], [-120, 52], [-80, 44], [-40, 50], [-10, 42], [20, 38]].map(([g, L], k) => { const r = (g * Math.PI) / 180
            return <path key={k} d={`M880 562 Q${880 + Math.cos(r) * L * 0.6} ${562 + Math.sin(r) * L * 0.6 - 10} ${880 + Math.cos(r) * L} ${562 + Math.sin(r) * L + 14}`} stroke="#2A1E2A" strokeWidth={7} fill="none" strokeLinecap="round" /> })}
          <path d="M998 668 Q1004 624 994 592" stroke="#2A1E2A" strokeWidth={5} fill="none" strokeLinecap="round" />
          {[[-160, 34], [-130, 40], [-95, 34], [-60, 38], [-25, 30]].map(([g, L], k) => { const r = (g * Math.PI) / 180
            return <path key={k} d={`M994 592 Q${994 + Math.cos(r) * L * 0.6} ${592 + Math.sin(r) * L * 0.6 - 8} ${994 + Math.cos(r) * L} ${592 + Math.sin(r) * L + 12}`} stroke="#2A1E2A" strokeWidth={6} fill="none" strokeLinecap="round" /> })}
          {/* # birds over the sea */}
          <path d="M900 520 q6 -6 12 0 q6 -6 12 0 M940 540 q5 -5 10 0 q5 -5 10 0" stroke="#3A2A4A" strokeWidth={2.5} fill="none" />
        </g>
        <rect x={842} y={462} width={176} height={216} fill="none" stroke="#D8C8A8" strokeWidth={2} />
        <path d="M900 430 L960 430 L950 440 L910 440 Z" fill="#3A3A44" /><LightPool id="nd-art-light" x={930} y={520} rx={150} ry={130} color="#FFE6B0" o={0.35} />
      </g>
      {/* # warm lamp light and the cool screen glow */}
      <LightPool id="nd-lamp" x={960} y={900} rx={520} ry={420} color="#FFC877" o={0.35} />
      <rect x={0} y={1300} width={SW} height={30} fill="#5A3420" />
      <Planks y={1330} a="#8A5232" b="#7A4628" />
      {/* # round rug under the chair */}
      <ellipse cx={420} cy={1700} rx={420} ry={90} fill="#B0463A" /><ellipse cx={420} cy={1700} rx={360} ry={70} fill="none" stroke="#E8B25A" strokeWidth={6} />
      {/* # behind him: the office chair back */}
      <Chair x={at.x} top={deskTop - 215} c={['#2A2A32', '#3E3E48']} />
      {/* # Laszlo faces us at his desk, typing (front-facing sit, legs hidden by the desk like the buffet table) */}
      <Cast who="laszlo" pose={{ ...getPose('typeSit'), expression: 'neutral' }} at={at} f={0} />
      {/* # the desk across the frame: top, front panel with drawers */}
      <rect x={60} y={deskTop} width={960} height={36} rx={6} fill="#B9763F" />
      <rect x={60} y={deskTop + 36} width={960} height={FLOOR - deskTop - 36} fill="#A5683A" />
      {[0, 1].map((k) => <g key={k}><rect x={110 + k * 520} y={deskTop + 70} width={340} height={120} rx={8} fill="#B9763F" /><rect x={250 + k * 520} y={deskTop + 122} width={60} height={14} rx={7} fill="#E8C070" /></g>)}
      <rect x={110} y={deskTop + 220} width={860} height={FLOOR - deskTop - 250} rx={8} fill="#000" opacity={0.08} />
      {/* # keyboard in front of him, a red mug on the left */}
      <path d={`M${at.x - 150} ${deskTop - 4} L${at.x + 150} ${deskTop - 4} L${at.x + 170} ${deskTop + 20} L${at.x - 170} ${deskTop + 20} Z`} fill="#D8CCAE" />
      <path d={`M610 ${deskTop - 70} L660 ${deskTop - 70} L655 ${deskTop} L615 ${deskTop} Z`} fill="#C8352B" />
      {/* # the beige CRT on the right of the desk, turned toward him: its screen shows the offer */}
      <g transform={`translate(820 ${deskTop})`}>
        <path d="M-90 0 L-60 -36 L80 -36 L110 0 Z" fill="#C8BB9C" />
        <path d="M-150 -310 L80 -340 L80 -40 L-150 -60 Z" fill="#E6DCC2" />
        <path d="M80 -340 L170 -300 L170 -70 L80 -40 Z" fill="#C8BB9C" />
        <path d="M-130 -290 L62 -314 L62 -68 L-130 -82 Z" fill="#0F3A2C" />
        <path d="M-118 -278 L52 -300 L52 -280 L-118 -260 Z" fill="#3FAE80" />
        <g transform="translate(-34 -170) skewY(-7)"><rect x={-80} y={-60} width={162} height={110} rx={6} fill="#1E5A44" stroke="#8CFFC4" strokeWidth={3} />
          <text x={0} y={-12} textAnchor="middle" fill="#8CFFC4" style={{ font: '700 23px "Courier New"' }}>10,000 BTC</text>
          <path d="M0 0 L22 40 Q0 48 -22 40 Z" fill="#F2B24A" stroke="#8CFFC4" strokeWidth={2} /></g>
        <LightPool id="nd-crt" x={-80} y={-180} rx={300} ry={220} color="#8CFFC4" o={0.25} />
      </g>
      {/* # beige tower on the floor at the right, beside the desk */}
      <rect x={1010} y={1260} width={70} height={300} fill="#E6DCC2" /><circle cx={1030} cy={1320} r={6} fill="#7DFFB8" />
      {/* # the desk lamp on the far right of the desk, bent toward the keyboard */}
      <g transform={`translate(230 ${deskTop}) scale(-1 1)`}><ellipse cx={0} cy={0} rx={40} ry={10} fill="#3A3A44" /><path d="M0 0 L-20 -200 L-110 -250" stroke="#3A3A44" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-150 -250 L-80 -280 L-70 -220 Z" fill="#3E7A58" /></g>
      <Soft id="nd-fg" blur={14}><path d="M-40 1960 Q60 1760 260 1780 L300 1960 Z" fill="#3A8A5A" /></Soft>
      <Grade id="nd-grade" tint="#FF9E5A" tintO={0.1} vig={0.45} />
    </g>
  )
}

// ------------------------------------------------------------ SHOT 2 — the porch at sunset: the driver hands over two pizzas
const PorchStill: React.FC = () => {
  const drv = HERO(330), las = HERO(760)
  const pOffer = getPose('offer'), pRecv = getPose('receive')
  const hand = handOf(pOffer, drv)
  return (
    <g>
      <defs><linearGradient id="np-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A2E72" /><stop offset="55%" stopColor="#C2608A" /><stop offset="100%" stopColor="#FFB070" /></linearGradient>
        <linearGradient id="np-hall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE6B0" /><stop offset="100%" stopColor="#F2A462" /></linearGradient></defs>
      <rect width={SW} height={SH} fill="url(#np-sky)" />
      {/* # far street: rooftops, palms, power line */}
      <path d="M0 980 L110 920 L230 950 L340 900 L440 940 L440 1330 L0 1330 Z" fill="#5A3A6A" />
      {[[90, 1330], [350, 1330]].map(([px, py], k) => <g key={k}><path d={`M${px} ${py} Q${px - 10} ${py - 360} ${px + 30} ${py - 700}`} stroke="#3A2448" strokeWidth={22} fill="none" />
        {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M${px + 30} ${py - 700} q${Math.cos((a * Math.PI) / 180) * 120} ${-40 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 220} 60`} stroke="#3A2448" strokeWidth={17} fill="none" strokeLinecap="round" />)}</g>)}
      <path d="M0 320 Q260 380 480 340" stroke="#22162E" strokeWidth={4} fill="none" />
      {/* # the house: peach stucco, terracotta roof edge, the open door with a warm hall, porch light */}
      <rect x={440} y={240} width={640} height={1090} fill="#F0B88E" />
      <path d="M420 200 L1100 200 L1100 260 L420 260 Z" fill="#B0483A" />
      {Array.from({ length: 18 }, (_, k) => <path key={k} d={`M${430 + k * 38} 260 q19 26 38 0`} fill="#8A3A2E" />)}
      <rect x={600} y={560} width={360} height={770} fill="#F6EAD6" />
      <rect x={624} y={584} width={312} height={746} fill="url(#np-hall)" />
      <rect x={700} y={680} width={130} height={160} rx={4} fill="#B0703A" /><rect x={712} y={692} width={106} height={136} fill="#6A8AB0" />
      <LightPool id="np-hall" x={860} y={800} rx={260} ry={300} color="#FFF4D0" o={0.55} />
      <path d="M936 584 L1000 600 L1000 1316 L936 1330 Z" fill="#8A3E30" /><circle cx={950} cy={960} r={9} fill="#E8C070" />
      <rect x={520} y={620} width={44} height={70} rx={8} fill="#2A1E1A" /><rect x={528} y={630} width={28} height={48} rx={6} fill="#FFF1C0" />
      <LightPool id="np-bulb" x={542} y={660} rx={380} ry={380} color="#FFD58A" o={0.45} />
      {/* # potted palm by the door, a doormat */}
      <g transform="translate(1020 1330)"><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" />{[-60, -25, 10, 45].map((r) => <path key={r} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill="#3FA06A" transform={`rotate(${r} 0 -96)`} />)}</g>
      {/* # porch floor tiles + steps */}
      <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#D9B48E" />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 10 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}-${c}`} x={c * 120 - (r % 2) * 40} y={1330 + r * 70} width={120} height={70} fill="#C89E76" opacity={0.6} />))}
      <ellipse cx={780} cy={1580} rx={200} ry={30} fill="#7A4A2C" opacity={0.7} />
      {/* # the driver (left) offers two boxes; Laszlo (right, in the doorway) reaches to take them */}
      <Cast who="driver" pose={pOffer} at={drv} f={0} />
      <Cast who="laszlo" pose={{ ...pRecv, expression: 'smiling' }} at={las} f={0} flip />
      {/* # two pizza boxes resting on the driver's hand, steam rising */}
      {[0, 1].map((k) => <g key={k} transform={`translate(${hand.x + 70} ${hand.y - 10 - k * 34})`}>
        <path d="M-110 0 L110 0 L120 30 L-100 30 Z" fill="#D4C3A2" /><path d="M-110 0 L110 0 L96 -22 L-96 -22 Z" fill="#F4EAD6" /><path d="M-40 -11 L40 -11" stroke="#C8352B" strokeWidth={7} strokeLinecap="round" /></g>)}
      <path d={`M${hand.x + 30} ${hand.y - 66} q-8 -22 4 -40 M${hand.x + 110} ${hand.y - 66} q8 -20 -3 -38`} stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.5} strokeLinecap="round" />
      <Soft id="np-fg" blur={14}><path d="M-60 1960 Q-40 1760 120 1740 Q250 1730 290 1880 L280 1960 Z" fill="#2E5434" />{[[40, 1800], [160, 1770]].map(([fx, fy], k) => <circle key={k} cx={fx} cy={fy} r={34} fill="#EC4A64" />)}</Soft>
      <Grade id="np-grade" tint="#FF8A5A" tintO={0.08} vig={0.45} top="#5A3A8A" />
    </g>
  )
}

// ------------------------------------------------------------ SHOT 3 — the garage: Laszlo shows the SHA-256 machine
const MachineStill: React.FC = () => {
  const las = HERO(240)
  return (
    <g>
      {/* # garage workshop: pegboard with neatly hung tools, a window with daylight, a strip light */}
      <rect width={SW} height={1330} fill="#C8A878" />
      {Array.from({ length: 22 * 26 }, (_, k) => <circle key={k} cx={20 + (k % 22) * 50} cy={20 + Math.floor(k / 22) * 50} r={4} fill="#A8885A" />)}
      <rect x={60} y={260} width={300} height={260} rx={6} fill="#5A3A22" /><rect x={76} y={276} width={268} height={228} fill="#BFE6FF" />
      <rect x={206} y={276} width={8} height={228} fill="#5A3A22" /><Rays id="ng" x={60} y={260} angle={-24} color="#FFF8E0" o={0.18} />
      {[[460, 300, '#7A8A96'], [540, 280, '#D9473A'], [960, 300, '#3A5A8A'], [1020, 280, '#E8B84A']].map(([tx, ty, c], k) => <g key={k} transform={`translate(${tx} ${ty})`}><rect x={-12} y={0} width={24} height={90} rx={8} fill={c as string} /><path d="M0 90 L0 200" stroke="#9AA8B4" strokeWidth={9} /></g>)}
      <rect x={300} y={60} width={480} height={22} rx={10} fill="#EAF6FF" /><LightPool id="ng-strip" x={540} y={200} rx={600} ry={300} color="#FFFFFF" o={0.35} />
      <rect x={0} y={1300} width={SW} height={30} fill="#7A6A5A" />
      <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#9A9488" />
      {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1400 + k * 90} L${SW} ${1400 + k * 90}`} stroke="#8A8478" strokeWidth={4} />)}
      {/* # the machine on the right: brass hopper with the crate of payments, SHA-256 plate, counter, gears, slot */}
      <g transform="translate(720 0)">
        <g transform="translate(0 470)">
          <path d="M-150 -60 L150 -60 L138 90 L-138 90 Z" fill="#B9763F" /><path d="M-150 -60 L150 -60 L142 -24 L-142 -24 Z" fill="#D18D52" />
          {[-80, 0, 80].map((sx) => <path key={sx} d={`M${sx} -24 L${sx * 0.95} 90`} stroke="#7A4A2C" strokeWidth={5} />)}
          {[-90, -30, 30, 90].map((sx, k) => <g key={sx} transform={`translate(${sx} -84) rotate(${[-6, 3, -2, 6][k]})`}><rect x={-24} y={-32} width={48} height={60} fill="#FBF6E8" /><path d="M-14 -16 L14 -16 M-14 -4 L10 -4 M-14 8 L12 8" stroke="#9A9280" strokeWidth={3} /></g>)}
        </g>
        <path d="M-200 560 L200 560 L140 680 L-140 680 Z" fill="#D9A04A" />
        <rect x={-260} y={680} width={520} height={620} rx={26} fill="#9AAEB8" />
        <rect x={-260} y={680} width={70} height={620} rx={20} fill="#7A8E98" />
        {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={-220 + k * 48} cy={708} r={6} fill="#D8E4EA" />)}
        <rect x={-130} y={740} width={260} height={60} rx={10} fill="#F4C870" />
        <text x={0} y={784} textAnchor="middle" fill="#3A2408" style={{ font: '900 44px "Courier New"' }}>SHA-256</text>
        <rect x={-210} y={830} width={420} height={110} rx={14} fill="#1A2228" />
        {'4183920'.split('').map((d, k) => <g key={k}><rect x={-196 + k * 58} y={842} width={50} height={86} rx={5} fill="#F2EAD4" /><text x={-171 + k * 58} y={904} textAnchor="middle" fill="#16110F" style={{ font: '700 56px "Courier New"' }}>{d}</text></g>)}
        {[[-140, 1060, 60, 10], [0, 1030, 44, 8], [140, 1070, 64, 12]].map(([gx, gy, r, n], k) => <g key={k} transform={`translate(${gx} ${gy}) rotate(${k * 15})`}>
          {Array.from({ length: n }, (_, j) => <rect key={j} x={-r * 0.16} y={-r - 14} width={r * 0.32} height={26} fill="#D9A04A" transform={`rotate(${(360 / n) * j})`} />)}
          <circle r={r} fill="#D9A04A" /><circle r={r * 0.4} fill="#A87432" /></g>)}
        <rect x={-150} y={1200} width={300} height={40} rx={8} fill="#1A0E06" /><rect x={-136} y={1210} width={272} height={20} rx={6} fill="#FFB43A" />
        <LightPool id="ng-slot" x={0} y={1220} rx={260} ry={80} color="#FFB43A" o={0.5} />
      </g>
      {/* # one code card on the floor in front of the slot — a single object, nothing piled */}
      <g transform="translate(720 1420) rotate(-3)"><rect x={-230} y={-46} width={460} height={92} rx={12} fill="#F4EEDC" /><text x={0} y={16} textAnchor="middle" fill="#5A4A3A" style={{ font: '700 44px "Courier New"' }}>8f3a91c7e2b4</text></g>
      <Cast who="laszlo" pose={{ ...getPose('point'), expression: 'smiling' }} at={las} f={0} />
      <Grade id="ng-grade" tint="#FFE0A0" tintO={0.06} vig={0.4} />
    </g>
  )
}

export const PizzaNormal: React.FC<{ shot: string }> = ({ shot }) => (
  <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>{shot === 'porch' ? <PorchStill /> : shot === 'machine' ? <MachineStill /> : <DenStill />}</svg>
)
