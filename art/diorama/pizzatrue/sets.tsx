// ============================================================
// BITCOIN PIZZA (v5) — SETS + PROPS, our normal story style
// Story kit + HD rig like the buffet Short, NEW characters (rig looks laszlo /
// teen / driver). Owner bar for this video: rich, detailed, beautiful scenes for
// every shot; no scene held too long; no piles; nothing covering faces, hands or
// key props; characters appear only in their own lines (objects explain the rest).
// Every set here is drawn fresh for this video.
// ============================================================
import React from 'react'
import { Chair, FLOOR, Grade, LightPool, Rays, Soft, SW, SH, Wallpaper, Planks } from '../story/kit'

export const INK = '#2A1A10'
// ------------------------------------------------------------ small shared props
// # a gold bitcoin coin (flat, front view)
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; label?: string }> = ({ x, y, r = 40, o = 1, label }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <circle r={r} cy={r * 0.12} fill="#B8771A" />
    <circle r={r} fill="#F7B53A" /><circle r={r * 0.78} fill="none" stroke="#D08A1E" strokeWidth={Math.max(2, r * 0.07)} />
    <text y={label ? r * 0.18 : r * 0.36} textAnchor="middle" fill="#8A5A10" style={{ font: `900 ${label ? r * 0.55 : r}px "Inter"` }}>{label ?? '₿'}</text>
  </g>
)
// # a neat column of coins seen from the side (never a heap)
export const CoinColumn: React.FC<{ x: number; y: number; n: number; w?: number }> = ({ x, y, n, w = 120 }) => (
  <g>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <g key={k} transform={`translate(${x} ${y - k * 16})`}>
    <ellipse cx={0} cy={6} rx={w / 2} ry={14} fill="#B8771A" /><ellipse cx={0} cy={0} rx={w / 2} ry={14} fill="#F7B53A" /><ellipse cx={0} cy={0} rx={w / 2 - 10} ry={9} fill="none" stroke="#D08A1E" strokeWidth={3} /></g>)}</g>
)
// # a payment slip (a small paper with a coin mark)
export const Slip: React.FC<{ x: number; y: number; r?: number; s?: number; o?: number }> = ({ x, y, r = 0, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-40} y={-52} width={80} height={104} rx={6} fill="#FBF6E8" stroke="#D8CFB8" strokeWidth={3} />
    <path d="M-24 -26 L24 -26 M-24 -8 L16 -8 M-24 10 L20 10" stroke="#9A9280" strokeWidth={5} strokeLinecap="round" />
    <circle cx={18} cy={32} r={11} fill="#F7B53A" />
  </g>
)
// # a pizza box seen from the front-top (closed), red stripe
export const PizzaBox: React.FC<{ x: number; y: number; s?: number; open?: boolean }> = ({ x, y, s = 1, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 L150 0 L162 40 L-138 40 Z" fill="#D4C3A2" />
    {!open && <path d="M-150 0 L150 0 L130 -30 L-130 -30 Z" fill="#F4EAD6" />}
    {!open && <path d="M-50 -15 L50 -15" stroke="#C8352B" strokeWidth={9} strokeLinecap="round" />}
    {open && <g><path d="M-150 0 L-130 -220 L130 -220 L150 0 Z" fill="#E8DCC4" /><path d="M-140 0 L140 0 L120 -24 L-120 -24 Z" fill="#F2B24A" />
      {[[-80, -10], [-20, -14], [50, -8], [100, -14], [10, -6]].map(([px, py], k) => <ellipse key={k} cx={px} cy={py} rx={14} ry={6} fill="#D9473A" />)}</g>}
  </g>
)
// # a beige 2010 CRT monitor (front view) with whatever is on its screen
export const CRT: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; glow?: boolean }> = ({ x, y, s = 1, children, glow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 0 L-80 -40 L80 -40 L110 0 Z" fill="#C8BB9C" />
    <rect x={-170} y={-330} width={340} height={290} rx={22} fill="#E6DCC2" />
    <rect x={-150} y={-312} width={300} height={232} rx={14} fill="#2A2A24" />
    <rect x={-138} y={-300} width={276} height={208} rx={12} fill="#0F3A2C" />
    <svg x={-138} y={-300} width={276} height={208} viewBox="0 0 276 208">{children}</svg>
    <path d="M-130 -294 Q-30 -302 70 -290 L70 -270 Q-30 -280 -130 -270 Z" fill="#FFFFFF" opacity={0.07} />
    <rect x={-30} y={-62} width={60} height={10} rx={5} fill="#C8BB9C" /><circle cx={140} cy={-56} r={6} fill="#7DFFB8" />
    {glow && <LightPool id={`crt${x}`} x={0} y={-200} rx={300} ry={230} color="#8CFFC4" o={0.22} />}
  </g>
)
// # the forum post as it looks on the CRT (276×208 screen space)
export const ForumPost: React.FC<{ amt?: number; pz?: number; replies?: number; caret?: boolean }> = ({ amt = 1, pz = 1, replies = -1, caret }) => (
  <g>
    <rect width={276} height={208} fill="#0F3A2C" />
    <rect x={8} y={8} width={260} height={22} fill="#3FAE80" /><rect x={16} y={14} width={90} height={10} rx={3} fill="#0F3A2C" opacity={0.6} />
    <rect x={10} y={38} width={256} height={162} rx={8} fill="#1E5A44" stroke="#8CFFC4" strokeWidth={2.5} />
    <circle cx={34} cy={62} r={14} fill="#3FAE80" /><rect x={56} y={52} width={110} height={9} rx={4} fill="#8CFFC4" /><rect x={56} y={68} width={70} height={7} rx={3} fill="#8CFFC4" opacity={0.5} />
    {amt > 0 && <text x={118} y={124} textAnchor="middle" fill="#8CFFC4" opacity={amt} style={{ font: '700 34px "Courier New"' }}>10,000 BTC</text>}
    {pz > 0 && <g transform={`translate(228 130) scale(${pz})`}><path d="M0 -30 L24 22 Q0 30 -24 22 Z" fill="#F2B24A" stroke="#8CFFC4" strokeWidth={2} /><circle cx={-5} cy={4} r={4} fill="#D9473A" /><circle cx={7} cy={12} r={4} fill="#D9473A" /></g>}
    {replies >= 0 && <text x={22} y={186} fill="#8CFFC4" style={{ font: '700 20px "Courier New"' }}>{`${replies} replies`}</text>}
    {caret && <rect x={22} y={140} width={10} height={18} fill="#8CFFC4" />}
  </g>
)

// ============================================================ LASZLO'S DEN (Florida, 2010)
export type Sky = 'night' | 'morning' | 'day' | 'evening'
const SKY: Record<Sky, [string, string]> = { night: ['#1C2456', '#6A4A86'], morning: ['#8CCEF2', '#FFE6B4'], day: ['#6AB8EE', '#CDEBFF'], evening: ['#4A3A7A', '#F2906A'] }
// # the wall: window with palm, shelf, MAY 2010 calendar (day number can change), framed sunset painting
export const DenWall: React.FC<{ sky?: Sky; day?: number; id?: string }> = ({ sky = 'night', day, id = 'dw' }) => (
  <g>
    <rect width={SW} height={1330} fill="#2E5A5A" />
    <Wallpaper w={SW} h={1330} kind="leaf" c="#FFFFFF" o={0.08} />
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SKY[sky][0]} /><stop offset="100%" stopColor={SKY[sky][1]} /></linearGradient></defs>
    <rect x={80} y={200} width={420} height={520} rx={6} fill="#5A3420" /><rect x={100} y={220} width={380} height={480} fill={`url(#${id}-sky)`} />
    {sky === 'night' ? <g><circle cx={400} cy={300} r={36} fill="#FFF3D0" /><LightPool id={`${id}-moon`} x={400} y={300} rx={110} ry={110} color="#FFF3D0" o={0.3} /></g>
      : <g><circle cx={sky === 'evening' ? 380 : 400} cy={sky === 'evening' ? 560 : 300} r={42} fill="#FFE07A" /><LightPool id={`${id}-sun`} x={400} y={sky === 'evening' ? 560 : 300} rx={160} ry={160} color="#FFF4C0" o={0.45} /></g>}
    <path d="M100 600 L170 566 L250 586 L330 552 L480 580 L480 700 L100 700 Z" fill={sky === 'night' ? '#1A1636' : '#6A7A9A'} />
    <rect x={160} y={610} width={26} height={26} fill="#FFC86A" opacity={sky === 'night' ? 1 : 0.25} />
    <path d="M250 700 Q256 520 288 420" stroke={sky === 'night' ? '#120F24' : '#2E5A34'} strokeWidth={14} fill="none" />
    {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M288 420 q${Math.cos((a * Math.PI) / 180) * 70} ${-26 + Math.abs(a - 30) * 0.6} ${Math.cos((a * Math.PI) / 180) * 130} 34`} stroke={sky === 'night' ? '#120F24' : '#2E5A34'} strokeWidth={11} fill="none" strokeLinecap="round" />)}
    <rect x={286} y={220} width={8} height={480} fill="#5A3420" /><rect x={100} y={456} width={380} height={8} fill="#5A3420" /><rect x={70} y={700} width={440} height={24} rx={4} fill="#7A4A2C" />
    {sky !== 'night' && <Rays id={`${id}-rays`} x={100} y={220} angle={-28} len={1400} color="#FFF4D0" o={0.14} />}
    <rect x={600} y={360} width={380} height={18} rx={4} fill="#7A4A2C" />
    {[['#D9573F', 70], ['#E8B84A', 84], ['#4A7AB0', 64], ['#6A9A5A', 90], ['#9A6AB8', 72]].map(([c, h], k) => <rect key={k} x={620 + k * 40} y={360 - (h as number)} width={32} height={h as number} rx={3} fill={c as string} />)}
    <rect x={850} y={316} width={100} height={44} rx={6} fill="#2A2A30" /><circle cx={870} cy={338} r={5} fill="#7DFFB8" /><circle cx={888} cy={338} r={5} fill="#FFB04A" />
    <g transform="rotate(3 700 560)"><rect x={620} y={440} width={170} height={210} rx={4} fill="#FFF6E6" /><rect x={620} y={440} width={170} height={52} rx={4} fill="#D9473A" />
      <text x={705} y={478} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"' }}>MAY</text>
      <text x={705} y={day ? 590 : 600} textAnchor="middle" fill="#2A1A10" style={{ font: `400 ${day ? 96 : 86}px "Bebas Neue"` }}>{day ?? 2010}</text>
      {day && <text x={705} y={636} textAnchor="middle" fill="#8A6A50" style={{ font: '400 30px "Bebas Neue"' }}>2010</text>}</g>
    <SunsetPainting x={826} y={446} id={id} />
  </g>
)
// # the framed Florida sunset painting (owner asked for a beautiful picture)
export const SunsetPainting: React.FC<{ x: number; y: number; id: string; s?: number }> = ({ x, y, id, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={`${id}-asky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A4A9A" /><stop offset="45%" stopColor="#E8708A" /><stop offset="100%" stopColor="#FFC27A" /></linearGradient>
      <linearGradient id={`${id}-asea`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E89A7A" /><stop offset="100%" stopColor="#3A6A9A" /></linearGradient>
      <clipPath id={`${id}-aclip`}><rect x={26} y={26} width={156} height={196} /></clipPath>
    </defs>
    <rect x={0} y={0} width={208} height={248} rx={6} fill="#8A5A2E" /><rect x={8} y={8} width={192} height={232} rx={4} fill="#B07A3E" /><rect x={16} y={16} width={176} height={216} fill="#F4EAD6" />
    <g clipPath={`url(#${id}-aclip)`}>
      <rect x={26} y={26} width={156} height={120} fill={`url(#${id}-asky)`} />
      <circle cx={104} cy={138} r={30} fill="#FFE07A" /><circle cx={104} cy={138} r={44} fill="#FFE07A" opacity={0.3} />
      <rect x={26} y={138} width={156} height={50} fill={`url(#${id}-asea)`} />
      {[152, 164, 176].map((yy, k) => <path key={yy} d={`M${74 - k * 6} ${yy} L${134 + k * 6} ${yy}`} stroke="#FFE6A0" strokeWidth={3} opacity={0.7 - k * 0.15} />)}
      <path d="M26 188 Q104 172 182 188 L182 222 L26 222 Z" fill="#F2D29A" />
      <path d="M118 160 L132 160 L125 140 Z" fill="#FFFFFF" /><path d="M114 161 L136 161 L132 166 L118 166 Z" fill="#3A2A2A" />
      <path d="M44 222 Q38 166 54 116" stroke="#2A1E2A" strokeWidth={6} fill="none" strokeLinecap="round" />
      {[[-150, 46], [-120, 52], [-80, 44], [-40, 50], [-10, 42], [20, 38]].map(([g, L], k) => { const r = (g * Math.PI) / 180; return <path key={k} d={`M54 116 Q${54 + Math.cos(r) * L * 0.6} ${116 + Math.sin(r) * L * 0.6 - 10} ${54 + Math.cos(r) * L} ${116 + Math.sin(r) * L + 14}`} stroke="#2A1E2A" strokeWidth={7} fill="none" strokeLinecap="round" /> })}
      <path d="M172 222 Q178 178 168 146" stroke="#2A1E2A" strokeWidth={5} fill="none" strokeLinecap="round" />
      {[[-160, 34], [-130, 40], [-95, 34], [-60, 38], [-25, 30]].map(([g, L], k) => { const r = (g * Math.PI) / 180; return <path key={k} d={`M168 146 Q${168 + Math.cos(r) * L * 0.6} ${146 + Math.sin(r) * L * 0.6 - 8} ${168 + Math.cos(r) * L} ${146 + Math.sin(r) * L + 12}`} stroke="#2A1E2A" strokeWidth={6} fill="none" strokeLinecap="round" /> })}
      <path d="M74 74 q6 -6 12 0 q6 -6 12 0 M114 94 q5 -5 10 0 q5 -5 10 0" stroke="#3A2A4A" strokeWidth={2.5} fill="none" />
    </g>
    <path d="M74 -16 L134 -16 L124 -6 L84 -6 Z" fill="#3A3A44" /><LightPool id={`${id}-alight`} x={104} y={74} rx={150} ry={130} color="#FFE6B0" o={0.3} />
  </g>
)
// # the den floor + desk across the frame (front view); the CRT sits right, the tower beside the desk
export const DenDesk: React.FC<{ deskTop?: number; screen?: React.ReactNode; lamp?: boolean; children?: React.ReactNode }> = ({ deskTop = 1200, screen, lamp = true, children }) => (
  <g>
    <rect x={0} y={1300} width={SW} height={30} fill="#5A3420" />
    <Planks y={1330} a="#8A5232" b="#7A4628" />
    <ellipse cx={420} cy={1760} rx={430} ry={90} fill="#B0463A" /><ellipse cx={420} cy={1760} rx={370} ry={70} fill="none" stroke="#E8B25A" strokeWidth={6} />
    {children}
    <rect x={60} y={deskTop} width={960} height={36} rx={6} fill="#B9763F" />
    <rect x={60} y={deskTop + 36} width={960} height={FLOOR - deskTop - 36} fill="#A5683A" />
    {[0, 1].map((k) => <g key={k}><rect x={110 + k * 520} y={deskTop + 70} width={340} height={120} rx={8} fill="#B9763F" /><rect x={250 + k * 520} y={deskTop + 122} width={60} height={14} rx={7} fill="#E8C070" /></g>)}
    <rect x={110} y={deskTop + 220} width={860} height={FLOOR - deskTop - 250} rx={8} fill="#000" opacity={0.08} />
    <path d={`M280 ${deskTop - 4} L580 ${deskTop - 4} L600 ${deskTop + 20} L260 ${deskTop + 20} Z`} fill="#D8CCAE" />
    <path d={`M610 ${deskTop - 70} L660 ${deskTop - 70} L655 ${deskTop} L615 ${deskTop} Z`} fill="#C8352B" />
    <CRT x={830} y={deskTop} s={0.92}>{screen}</CRT>
    <rect x={1010} y={1260} width={70} height={300} fill="#E6DCC2" /><circle cx={1030} cy={1320} r={6} fill="#7DFFB8" />
    {lamp && <g transform={`translate(230 ${deskTop}) scale(-1 1)`}><ellipse cx={0} cy={0} rx={40} ry={10} fill="#3A3A44" /><path d="M0 0 L-20 -200 L-110 -250" stroke="#3A3A44" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-150 -250 L-80 -280 L-70 -220 Z" fill="#3E7A58" />
      <LightPool id="lamp-pool" x={-110} y={-120} rx={260} ry={200} color="#FFD58A" o={0.35} /></g>}
  </g>
)
// # chair back behind a seated person at the den desk
export const DenChair: React.FC<{ x: number; deskTop?: number }> = ({ x, deskTop = 1200 }) => <Chair x={x} top={deskTop - 215} c={['#2A2A32', '#3E3E48']} />

// ============================================================ FLORIDA STREET AT NIGHT (outside Laszlo's house)
export const FloridaNight: React.FC<{ id?: string }> = ({ id = 'fn' }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#141C48" /><stop offset="70%" stopColor="#3A3A7A" /><stop offset="100%" stopColor="#8A5A8A" /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-sky)`} />
    {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(k * 197) % SW} cy={(k * 131) % 700} r={k % 5 === 0 ? 3 : 1.8} fill="#FFFFFF" opacity={0.7} />)}
    <circle cx={820} cy={300} r={60} fill="#FFF3D0" /><LightPool id={`${id}-moon`} x={820} y={300} rx={220} ry={220} color="#FFF3D0" o={0.25} />
    {/* # distant palms */}
    {[[120, 1180, 0.8], [960, 1150, 0.9]].map(([px, py, s], k) => <g key={k} transform={`translate(${px} ${py}) scale(${s})`}><path d="M0 0 Q-10 -380 30 -720" stroke="#0E0C22" strokeWidth={24} fill="none" />
      {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M30 -720 q${Math.cos((a * Math.PI) / 180) * 130} ${-40 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 240} 70`} stroke="#0E0C22" strokeWidth={18} fill="none" strokeLinecap="round" />)}</g>)}
    {/* # Laszlo's single-storey stucco house: roof, lit den window, porch light */}
    <path d="M120 900 L540 700 L960 900 Z" fill="#6A3A3A" />
    <rect x={160} y={900} width={760} height={440} fill="#C89A80" />
    <rect x={240} y={980} width={220} height={180} fill="#FFD48A" /><path d="M350 980 L350 1160 M240 1070 L460 1070" stroke="#7A4A3A" strokeWidth={8} />
    <LightPool id={`${id}-win`} x={350} y={1070} rx={260} ry={200} color="#FFD48A" o={0.45} />
    <rect x={600} y={1000} width={130} height={340} fill="#5A3A2E" /><circle cx={712} cy={1180} r={7} fill="#E8C070" />
    <rect x={760} y={990} width={30} height={46} rx={6} fill="#FFF1C0" /><LightPool id={`${id}-porch`} x={775} y={1010} rx={180} ry={180} color="#FFD58A" o={0.5} />
    <rect x={800} y={980} width={90} height={150} fill="#1E2244" />
    {/* # lawn, driveway, a 2000s sedan, a mailbox, the curb */}
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#24402E" />
    <path d="M720 1340 L860 1340 L1080 1920 L760 1920 Z" fill="#4A4A58" />
    <g transform="translate(860 1560)"><path d="M-200 0 L-190 -70 Q-150 -130 -60 -130 L90 -130 Q160 -130 200 -70 L210 0 Z" fill="#8A9AB0" /><path d="M-130 -80 Q-110 -116 -60 -116 L20 -116 L20 -80 Z M40 -116 L90 -116 Q140 -116 160 -80 L40 -80 Z" fill="#2A3048" />
      <circle cx={-120} cy={0} r={38} fill="#14141C" /><circle cx={120} cy={0} r={38} fill="#14141C" /><circle cx={-120} cy={0} r={14} fill="#8A8A9A" /><circle cx={120} cy={0} r={14} fill="#8A8A9A" /></g>
    <g transform="translate(200 1480)"><rect x={-6} y={0} width={12} height={110} fill="#6A4A2E" /><path d="M-50 -60 L50 -60 L50 0 L-50 0 Z" fill="#3A5AA0" /><rect x={40} y={-60} width={8} height={30} fill="#D9473A" /></g>
    <Soft id={`${id}-fg`} blur={14}><path d="M-60 1960 Q-40 1700 140 1680 Q280 1680 320 1860 L310 1960 Z" fill="#14281C" /></Soft>
    <Grade id={`${id}-g`} tint="#6A5AC0" tintO={0.08} vig={0.5} />
  </g>
)

// ============================================================ THE CALIFORNIA TEEN'S ROOM (sunny)
export const TeenRoom: React.FC<{ screen?: React.ReactNode; id?: string; children?: React.ReactNode }> = ({ screen, id = 'tr', children }) => (
  <g>
    <rect width={SW} height={1330} fill="#8FCFC8" />
    <Wallpaper w={SW} h={1330} kind="dot" c="#FFFFFF" o={0.12} />
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6CC0F2" /><stop offset="100%" stopColor="#FFE8BE" /></linearGradient></defs>
    {/* # big sunny window: Californian hills, the sun, a palm */}
    <rect x={540} y={180} width={460} height={520} rx={8} fill="#FFFFFF" /><rect x={560} y={200} width={420} height={480} fill={`url(#${id}-sky)`} />
    <circle cx={880} cy={300} r={46} fill="#FFE07A" /><LightPool id={`${id}-sun`} x={880} y={300} rx={170} ry={170} color="#FFF4C0" o={0.5} />
    <path d="M560 560 Q680 470 800 540 Q900 480 980 530 L980 680 L560 680 Z" fill="#D9A45A" /><path d="M560 620 Q700 570 820 620 Q920 590 980 610 L980 680 L560 680 Z" fill="#B8863E" />
    <path d="M640 680 Q646 560 672 470" stroke="#3A6A3A" strokeWidth={12} fill="none" />
    {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M672 470 q${Math.cos((a * Math.PI) / 180) * 60} ${-24 + Math.abs(a - 30) * 0.5} ${Math.cos((a * Math.PI) / 180) * 110} 30`} stroke="#3A8A4A" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    <rect x={766} y={200} width={8} height={480} fill="#FFFFFF" />
    <Rays id={`${id}-rays`} x={560} y={200} angle={28} len={1500} color="#FFF8D8" o={0.16} />
    {/* # surfboard against the wall, a band poster, a skateboard shelf, string lights */}
    <g transform="rotate(-6 150 900)"><ellipse cx={150} cy={880} rx={70} ry={460} fill="#F26A4A" /><path d="M150 430 L150 1330" stroke="#FFFFFF" strokeWidth={8} /><ellipse cx={150} cy={880} rx={70} ry={460} fill="none" stroke="#C8452A" strokeWidth={6} /></g>
    <rect x={260} y={240} width={220} height={300} rx={4} fill="#2E2E5A" /><circle cx={370} cy={360} r={70} fill="#F2B23A" /><path d="M300 470 L440 470 M320 500 L420 500" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
    <path d="M20 120 Q270 170 540 120 Q790 170 1060 120" stroke="#5A4A3A" strokeWidth={3} fill="none" />
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={40 + k * 88} cy={130 + Math.sin((k / 11) * Math.PI) * 24} r={9} fill={['#FFE07A', '#FF8A7A', '#8AE0FF'][k % 3]} />)}
    <rect x={0} y={1300} width={SW} height={30} fill="#E8D8B8" />
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#D8B88A" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={1330 + k * 74} width={SW} height={4} fill="#C4A276" />)}
    <ellipse cx={540} cy={1760} rx={420} ry={80} fill="#5AA0D0" opacity={0.85} />
    {children}
    {/* # white desk across the frame, a silver laptop facing him (screen toward us at an angle) */}
    <rect x={120} y={1200} width={840} height={30} rx={6} fill="#F4EEE4" /><rect x={120} y={1230} width={840} height={330} fill="#E4DCD0" />
    <rect x={160} y={1270} width={300} height={120} rx={8} fill="#F4EEE4" /><rect x={290} y={1322} width={50} height={12} rx={6} fill="#B8AE9E" />
    <g transform="translate(780 1200)">
      <path d="M-170 0 L170 0 L190 18 L-190 18 Z" fill="#B8BCC4" />
      <path d="M-160 -10 L-140 -240 L150 -240 L160 -10 Z" fill="#C8CCD4" />
      <path d="M-146 -24 L-130 -226 L140 -226 L148 -24 Z" fill="#1E2A3E" />
      <svg x={-130} y={-222} width={268} height={194} viewBox="0 0 268 194">{screen}</svg>
      <LightPool id={`${id}-lap`} x={0} y={-130} rx={240} ry={180} color="#BFE0FF" o={0.25} />
    </g>
    <path d="M220 1150 L270 1150 L266 1200 L224 1200 Z" fill="#3A8AC0" />
    <Grade id={`${id}-g`} tint="#FFE0A0" tintO={0.06} vig={0.4} />
  </g>
)

// ============================================================ PORCH AT SUNSET (the delivery)
export const Porch: React.FC<{ id?: string; children?: React.ReactNode }> = ({ id = 'po', children }) => (
  <g>
    <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A2E72" /><stop offset="55%" stopColor="#C2608A" /><stop offset="100%" stopColor="#FFB070" /></linearGradient>
      <linearGradient id={`${id}-hall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE6B0" /><stop offset="100%" stopColor="#F2A462" /></linearGradient></defs>
    <rect width={SW} height={SH} fill={`url(#${id}-sky)`} />
    <path d="M0 980 L110 920 L230 950 L340 900 L440 940 L440 1330 L0 1330 Z" fill="#5A3A6A" />
    {[[90, 1330], [350, 1330]].map(([px, py], k) => <g key={k}><path d={`M${px} ${py} Q${px - 10} ${py - 360} ${px + 30} ${py - 700}`} stroke="#3A2448" strokeWidth={22} fill="none" />
      {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M${px + 30} ${py - 700} q${Math.cos((a * Math.PI) / 180) * 120} ${-40 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 220} 60`} stroke="#3A2448" strokeWidth={17} fill="none" strokeLinecap="round" />)}</g>)}
    <path d="M0 320 Q260 380 480 340" stroke="#22162E" strokeWidth={4} fill="none" />
    <rect x={440} y={240} width={640} height={1090} fill="#F0B88E" />
    <path d="M420 200 L1100 200 L1100 260 L420 260 Z" fill="#B0483A" />
    {Array.from({ length: 18 }, (_, k) => <path key={k} d={`M${430 + k * 38} 260 q19 26 38 0`} fill="#8A3A2E" />)}
    <rect x={600} y={560} width={360} height={770} fill="#F6EAD6" /><rect x={624} y={584} width={312} height={746} fill={`url(#${id}-hall)`} />
    <rect x={700} y={680} width={130} height={160} rx={4} fill="#B0703A" /><rect x={712} y={692} width={106} height={136} fill="#6A8AB0" />
    <LightPool id={`${id}-hl`} x={860} y={800} rx={260} ry={300} color="#FFF4D0" o={0.55} />
    <path d="M936 584 L1000 600 L1000 1316 L936 1330 Z" fill="#8A3E30" /><circle cx={950} cy={960} r={9} fill="#E8C070" />
    <rect x={520} y={620} width={44} height={70} rx={8} fill="#2A1E1A" /><rect x={528} y={630} width={28} height={48} rx={6} fill="#FFF1C0" />
    <LightPool id={`${id}-bulb`} x={542} y={660} rx={380} ry={380} color="#FFD58A" o={0.45} />
    <g transform="translate(1020 1330)"><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" />{[-60, -25, 10, 45].map((r) => <path key={r} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill="#3FA06A" transform={`rotate(${r} 0 -96)`} />)}</g>
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#D9B48E" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 10 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}-${c}`} x={c * 120 - (r % 2) * 40} y={1330 + r * 70} width={120} height={70} fill="#C89E76" opacity={0.6} />))}
    <ellipse cx={780} cy={1580} rx={200} ry={30} fill="#7A4A2C" opacity={0.7} />
    {children}
    <Soft id={`${id}-fg`} blur={14}><path d="M-60 1960 Q-40 1760 120 1740 Q250 1730 290 1880 L280 1960 Z" fill="#2E5434" />{[[40, 1800], [160, 1770]].map(([fx, fy], k) => <circle key={k} cx={fx} cy={fy} r={34} fill="#EC4A64" />)}</Soft>
    <Grade id={`${id}-g`} tint="#FF8A5A" tintO={0.08} vig={0.45} top="#5A3A8A" />
  </g>
)

// ============================================================ THE GUESSING MACHINE (in a tidy workshop)
export const Workshop: React.FC<{ id?: string; children?: React.ReactNode }> = ({ id = 'ws', children }) => (
  <g>
    <rect width={SW} height={1330} fill="#C8A878" />
    {Array.from({ length: 22 * 26 }, (_, k) => <circle key={k} cx={20 + (k % 22) * 50} cy={20 + Math.floor(k / 22) * 50} r={4} fill="#A8885A" />)}
    {[[90, 300, '#7A8A96'], [170, 280, '#D9473A'], [960, 300, '#3A5A8A'], [1020, 280, '#E8B84A']].map(([tx, ty, c], k) => <g key={k} transform={`translate(${tx} ${ty})`}><rect x={-12} y={0} width={24} height={90} rx={8} fill={c as string} /><path d="M0 90 L0 200" stroke="#9AA8B4" strokeWidth={9} /></g>)}
    <rect x={300} y={60} width={480} height={22} rx={10} fill="#EAF6FF" /><LightPool id={`${id}-strip`} x={540} y={300} rx={640} ry={420} color="#FFFFFF" o={0.3} />
    <rect x={0} y={1300} width={SW} height={30} fill="#7A6A5A" />
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#8A847A" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M0 ${1400 + k * 90} L${SW} ${1400 + k * 90}`} stroke="#7A746A" strokeWidth={4} />)}
    {children}
    <Grade id={`${id}-g`} tint="#FFE0A0" tintO={0.06} vig={0.45} />
  </g>
)
// # the machine body (front), at (0,0) = centre of the front top. digits on the counter, crate drop 0..1, slot glow
export const Machine: React.FC<{ x?: number; y?: number; s?: number; digits?: string; crate?: number; turn?: number; slot?: boolean; id?: string }> = ({ x = 540, y = 0, s = 1, digits = '4183920', crate = 1, turn = 0, slot = true, id = 'mc' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(0 ${470 - (1 - crate) * 300})`} opacity={crate > 0 ? 1 : 0}>
      <path d="M-150 -60 L150 -60 L138 90 L-138 90 Z" fill="#B9763F" /><path d="M-150 -60 L150 -60 L142 -24 L-142 -24 Z" fill="#D18D52" />
      {[-80, 0, 80].map((sx) => <path key={sx} d={`M${sx} -24 L${sx * 0.95} 90`} stroke="#7A4A2C" strokeWidth={5} />)}
      {[-90, -30, 30, 90].map((sx, k) => <g key={sx} transform={`translate(${sx} -84) rotate(${[-6, 3, -2, 6][k]})`}><rect x={-24} y={-32} width={48} height={60} fill="#FBF6E8" /><path d="M-14 -16 L14 -16 M-14 -4 L10 -4 M-14 8 L12 8" stroke="#9A9280" strokeWidth={3} /></g>)}
    </g>
    <path d="M-200 560 L200 560 L140 680 L-140 680 Z" fill="#D9A04A" /><path d="M-200 560 L200 560 L192 580 L-192 580 Z" fill="#F4C870" />
    <rect x={-260} y={680} width={520} height={620} rx={26} fill="#9AAEB8" /><rect x={-260} y={680} width={70} height={620} rx={20} fill="#7A8E98" />
    {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={-220 + k * 48} cy={708} r={6} fill="#D8E4EA" />)}
    <rect x={-210} y={760} width={420} height={110} rx={14} fill="#1A2228" />
    {digits.split('').map((d, k) => <g key={k}><rect x={-196 + k * 58} y={772} width={50} height={86} rx={5} fill="#F2EAD4" /><text x={-171 + k * 58} y={834} textAnchor="middle" fill="#16110F" style={{ font: '700 56px "Courier New"' }}>{d}</text></g>)}
    {[[-140, 1010, 60, 10], [0, 980, 44, 8], [140, 1020, 64, 12]].map(([gx, gy, r, n], k) => <g key={k} transform={`translate(${gx} ${gy}) rotate(${k * 15 + turn * (k % 2 ? -1 : 1)})`}>
      {Array.from({ length: n }, (_, j) => <rect key={j} x={-r * 0.16} y={-r - 14} width={r * 0.32} height={26} fill="#D9A04A" transform={`rotate(${(360 / n) * j})`} />)}
      <circle r={r} fill="#D9A04A" /><circle r={r * 0.4} fill="#A87432" /></g>)}
    <rect x={-150} y={1180} width={300} height={40} rx={8} fill="#1A0E06" /><rect x={-136} y={1190} width={272} height={20} rx={6} fill={slot ? '#FFB43A' : '#5A3A1A'} />
    {slot && <LightPool id={`${id}-slot`} x={0} y={1200} rx={260} ry={80} color="#FFB43A" o={0.5} />}
  </g>
)
// # a printed code card (wrong = cream, winner = gold with leading zeros)
export const CodeCard: React.FC<{ x: number; y: number; r?: number; s?: number; code?: string; win?: boolean; zerosLit?: number; o?: number }> = ({ x, y, r = 0, s = 1, code = '8f3a91c7e2b4', win, zerosLit = 7, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {win && <LightPool id={`cc${Math.round(x)}${Math.round(y)}`} x={0} y={0} rx={360} ry={160} color="#FFE6A0" o={0.6} />}
    <rect x={-240} y={-50} width={480} height={100} rx={14} fill={win ? '#FFD45A' : '#F4EEDC'} stroke={win ? '#C8901A' : '#CFC6AE'} strokeWidth={4} />
    <text y={18} textAnchor="middle" style={{ font: '700 48px "Courier New"' }} fill={win ? '#3A2408' : '#5A4A3A'}>
      {win ? <><tspan fill="#B4280E">{'0'.repeat(zerosLit)}</tspan><tspan fill="#9A8A60">{'0'.repeat(7 - zerosLit)}</tspan>a3f9</> : code}</text>
  </g>
)

export { Grade, LightPool, Rays, Soft, SW, SH, FLOOR }
