// ============================================================
// STORY SHORT v5 — "The Man Who Paid 10000 Bitcoin for Two Pizzas"
// (2026-11-22, job 20261121-2332). Our normal story style (story kit + HD rig,
// full-body acting, warm lit places) with NEW characters: laszlo, teen, driver.
// This video only: no presenter — people appear only in their own lines; the
// mechanism is explained with big, literal objects. ~45 shots, each 1.5–4 s,
// every cut on its word. Rich detailed sets, no piles, nothing covering.
// Script (21 lines, 110 s): pizza deal → $41 / hundreds of millions → he made
// them → batch (block) → guessing game → scrambled code with zeros → winner
// saves the batch, gets new coins → no bank → his graphics card → 50 a win →
// dinner → 3.125 today, warehouses → no regret → your choice.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, camAt, Shot, seatAt, handOf, FLOOR, HERO_S, Wallpaper, POSE_X, type At } from '../story/kit'
import { getPose } from '../../rig/pose'
import {
  Coin, CoinColumn, Slip, PizzaBox, CRT, ForumPost, DenWall, DenDesk, DenChair, FloridaNight, TeenRoom, Porch, Workshop, Machine, CodeCard,
  SunsetPainting, Grade, LightPool, Rays, Soft, SW, SH,
} from './sets'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y = FLOOR, s = HERO_S): At => ({ x, y, scale: s })
const pose = (id: string, face: string) => ({ ...getPose(id), expression: face as never })
const seated = (id: string, extra: object = {}) => ({ ...getPose(id), rl: getPose('sit').rl, ll: getPose('sit').ll, ...extra })

// ============================================================ P1 — the post (s1–s2)
const PzPost: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), d18 = c('s1:18th'), y2010 = c('s1:2010'), programmer = c('s1:programmer'), posted = c('s1:posted'), pay = c('s1:pay'), ten = c('s1:ten'), pizzas = c('s1:pizzas')
  const s2 = c('s2'), nobody = c('s2:nobody')
  const shot = cut(f, [[s1, 'street'], [programmer, 'den'], [posted, 'type'], [pay, 'screen'], [s2, 'wait']])
  if (shot === 'street') {
    const cam0 = camAt(f, [[s1, 540, 960, 1], [s1 + 2, 520, 1000, 1.12]], 70)
    // # opening: a desk calendar close-up at night in Laszlo's den — the page flips 17 → 18 on "18th", the year glows on "2010";
    // # behind it, out of focus, the den wall and the green glow of his monitor
    const flip = span(f, d18 - 6, d18 + 6)
    const page = (n: number) => <g>
      <rect x={-250} y={-300} width={500} height={560} rx={18} fill="#FFFDF6" />
      <rect x={-250} y={-300} width={500} height={130} rx={18} fill="#D9473A" /><rect x={-250} y={-200} width={500} height={30} fill="#D9473A" />
      <text y={-212} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 100px "Bebas Neue"', letterSpacing: 8 }}>MAY</text>
      <text y={130} textAnchor="middle" fill="#2A1A10" style={{ font: '400 330px "Bebas Neue"' }}>{n}</text>
    </g>
    return (
      <Shot cam={cam0}>
        <Soft id="p1c-bg" blur={18}>
          <DenWall id="p1c" sky="night" />
          <rect x={0} y={1300} width={SW} height={620} fill="#A5683A" />
          <CRT x={860} y={1180} s={1.6}><ForumPost amt={0} pz={0} caret /></CRT>
        </Soft>
        <LightPool id="p1c-crt" x={860} y={860} rx={460} ry={420} color="#8CFFC4" o={0.25} />
        {/* # the hook: on the desk behind the calendar, two pizza boxes (left) and a gold coin tower that rises as the page turns (right) */}
        <g transform="translate(150 1330)"><PizzaBox x={0} y={0} s={0.85} /><PizzaBox x={0} y={-40} s={0.85} />
          <path d="M-30 -110 q-10 -30 4 -54 M30 -110 q10 -28 -3 -50" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" /></g>
        <CoinColumn x={930} y={1320} n={6 + easeInOut(span(f, 0, y2010 + 20)) * 30} w={150} />
        <LightPool id="p1c-gold" x={930} y={1320 - easeInOut(span(f, 0, y2010 + 20)) * 400} rx={260} ry={360} color="#FFD266" o={0.45} />
        <LightPool id="p1c-lamp" x={300} y={900} rx={520} ry={460} color="#FFC877" o={0.35} />
        {/* # the desk top in focus, with the flip calendar standing on it */}
        <rect x={0} y={1340} width={SW} height={580} fill="#B9763F" />
        {[1420, 1560, 1720, 1880].map((y) => <path key={y} d={`M0 ${y} Q270 ${y - 14} 540 ${y} T1080 ${y}`} stroke="#8A522A" strokeWidth={5} fill="none" />)}
        <g transform="translate(480 1010)">
          {/* # the stand: a wooden A-frame and two metal rings */}
          <path d="M-280 290 L280 290 L250 330 L-250 330 Z" fill="#7A4A2C" />
          <path d="M-260 -300 L-300 300 M260 -300 L300 300" stroke="#5A3420" strokeWidth={18} strokeLinecap="round" />
          {/* # the year strip under the pages lights up on "2010" */}
          <rect x={-250} y={270} width={500} height={70} rx={10} fill={f >= y2010 ? '#FFE07A' : '#E8DCC4'} />
          <text y={324} textAnchor="middle" fill="#2A1A10" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 10 }}>2010</text>
          {f >= y2010 && <LightPool id="p1c-yr" x={0} y={305} rx={340} ry={120} color="#FFE07A" o={0.5 * on(f, y2010, 8)} />}
          {page(18)}
          {/* # yesterday's page (17) flips up and over the rings on "18th" */}
          {flip < 1 && <g transform={`translate(0 -300) scale(1 ${Math.cos(flip * Math.PI)}) translate(0 300)`} opacity={flip < 0.5 ? 1 : 0}>{page(17)}</g>}
          {[-140, 140].map((x) => <g key={x}><rect x={x - 14} y={-330} width={28} height={60} rx={14} fill="none" stroke="#9AA0A8" strokeWidth={10} /></g>)}
        </g>
        {/* # a pen and a sticky note beside it, tidy */}
        <path d="M820 1500 L1000 1440" stroke="#2A4A8A" strokeWidth={18} strokeLinecap="round" /><path d="M1000 1440 L1020 1434" stroke="#C8C0B0" strokeWidth={8} strokeLinecap="round" />
        <Grade id="p1c-g" tint="#FF9E5A" tintO={0.1} vig={0.55} />
      </Shot>
    )
  }
  if (shot === 'screen') {
    // # the CRT fills the frame: the offer appears word by word
    return (
      <g>
        <DenWall id="p1s" sky="night" />
        <rect x={0} y={1300} width={SW} height={620} fill="#A5683A" />
        <CRT x={540} y={1420} s={2.6}><ForumPost amt={on(f, ten, 10)} pz={on(f, pizzas, 10)} /></CRT>
        <Grade id="p1s-g" tint="#3AE0A0" tintO={0.06} vig={0.55} />
      </g>
    )
  }
  const deskTop = 1200, at = seatAt(430, deskTop)
  if (shot === 'wait') {
    // # "For days, nobody…": his living room couch, laptop on his knees showing 0 replies; the wall calendar ticks 18 → 21;
    // # day by day he goes from hopeful (sits up checking) to chin-on-hand to slumped back, as the window turns from morning to evening
    const day = f < nobody ? 18 + Math.min(2, Math.floor(span(f, s2, nobody) * 3)) : 21
    const cam = camAt(f, [[s2, 540, 960, 1], [nobody, 520, 1020, 1.12]], 50)
    return <Shot cam={cam}><Couch f={f} sky={f < nobody ? 'morning' : 'evening'} day={day}
      ps={act(f, [[s2, seated('read', { head: 4 }), 'smiling'], [s2 + 20, seated('think', { head: 8 }), 'neutral'], [nobody, { ...getPose('sit'), head: 14, bob: 6 }, 'worried']])} /></Shot>
  }
  // # the den at night; on "posted" the camera eases a little closer as he types
  const forum = c('s1:forum')
  const cam = camAt(f, [[programmer, 540, 960, 1], [posted, 600, 1000, 1.18]], 40)
  const typing = shot === 'type'
  // # hungry: a hand on his stomach → types fast (rocking key taps) → on "forum" a little fist pump: posted!
  const ps = typing ? act(f, [[posted, 'typeSit', 'neutral', { ...getPose('typeSit'), head: 9 }, 8], [forum, seated('fistPump'), 'smiling']])
    : act(f, [[programmer, seated('holdChest', { head: 6 }), 'worried'], [programmer + 26, { ...POSE_X.belly, rl: getPose('sit').rl, ll: getPose('sit').ll }, 'worried']])
  return (
    <g>
      <Shot cam={cam}>
        <DenWall id="p1d" sky="night" />
        <DenChair x={at.x} />
        <Cast who="laszlo" pose={ps} at={at} f={f} />
        <DenDesk screen={<ForumPost amt={0} pz={0} caret />} />
      </Shot>
    </g>
  )
}

// ============================================================ Laszlo's living room (couch)
const Couch: React.FC<{ f: number; sky: 'morning' | 'evening'; day: number; ps: ReturnType<typeof act> }> = ({ f, sky, day, ps }) => {
  const at = P(540, 1500, 1.25)
  return (
    <g>
      <rect width={SW} height={1330} fill="#E8B48E" />
      <Wallpaper w={SW} h={1330} kind="diamond" c="#FFFFFF" o={0.14} />
      <defs><linearGradient id="cu-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky === 'morning' ? '#8CCEF2' : '#4A3A7A'} /><stop offset="100%" stopColor={sky === 'morning' ? '#FFE6B4' : '#F2906A'} /></linearGradient></defs>
      <rect x={90} y={220} width={380} height={460} rx={6} fill="#FFFFFF" /><rect x={108} y={238} width={344} height={424} fill="url(#cu-sky)" />
      <circle cx={360} cy={sky === 'morning' ? 330 : 560} r={40} fill="#FFE07A" />
      <path d="M108 560 Q220 520 330 560 Q400 540 452 560 L452 662 L108 662 Z" fill={sky === 'morning' ? '#7AB86A' : '#5A4A6A'} />
      <rect x={276} y={238} width={8} height={424} fill="#FFFFFF" /><rect x={70} y={680} width={420} height={22} rx={4} fill="#F4EAD6" />
      <Rays id="cu-r" x={108} y={238} angle={-26} len={1400} color="#FFF4D0" o={0.14} />
      {/* # wall calendar showing the day (18 → 21) */}
      <g transform="rotate(2 760 400)"><rect x={680} y={260} width={170} height={210} rx={4} fill="#FFF6E6" /><rect x={680} y={260} width={170} height={52} rx={4} fill="#D9473A" />
        <text x={765} y={298} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 40px "Bebas Neue"' }}>MAY</text>
        <text x={765} y={420} textAnchor="middle" fill="#2A1A10" style={{ font: '400 100px "Bebas Neue"' }}>{day}</text></g>
      <SunsetPainting x={880} y={520} id="cu" s={0.7} />
      {/* # side lamp, plant, the sofa */}
      <g transform="translate(150 1330)"><rect x={-50} y={-260} width={100} height={260} rx={8} fill="#8A5A3A" /><path d="M-90 -260 L90 -260 L60 -400 L-60 -400 Z" fill="#F4E0B0" /><LightPool id="cu-lamp" x={0} y={-330} rx={260} ry={220} color="#FFE6A0" o={0.45} /></g>
      <g transform="translate(960 1330)"><path d="M-50 0 L50 0 L38 -96 L-38 -96 Z" fill="#C2552E" />{[-60, -25, 10, 45].map((rr) => <path key={rr} d="M0 -96 C-34 -220 -8 -300 0 -320 C8 -300 34 -220 0 -96 Z" fill="#3FA06A" transform={`rotate(${rr} 0 -96)`} />)}</g>
      <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#B8864E" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={1330 + k * 76} width={SW} height={4} fill="#A0703E" />)}
      <ellipse cx={540} cy={1700} rx={460} ry={90} fill="#5A8AB0" opacity={0.8} />
      <rect x={200} y={1000} width={680} height={330} rx={60} fill="#3E7A8A" />
      <Cast who="laszlo" pose={ps} at={at} f={f} />
      <rect x={170} y={1260} width={740} height={200} rx={40} fill="#4A8A9A" /><rect x={140} y={1120} width={110} height={340} rx={40} fill="#3E7A8A" /><rect x={830} y={1120} width={110} height={340} rx={40} fill="#3E7A8A" />
      {/* # the laptop on his knees showing 0 replies */}
      <g transform="translate(540 1270)"><path d="M-120 0 L120 0 L136 16 L-136 16 Z" fill="#B8BCC4" /><path d="M-110 -6 L-96 -150 L96 -150 L110 -6 Z" fill="#C8CCD4" /><path d="M-100 -16 L-88 -140 L88 -140 L100 -16 Z" fill="#1E2A3E" />
        <text x={0} y={-62} textAnchor="middle" fill="#8CFFC4" style={{ font: '700 26px "Courier New"' }}>0 replies</text></g>
      <Grade id="cu-g" tint="#FFC877" tintO={0.06} vig={0.45} />
    </g>
  )
}

// ============================================================ P2 — the deal (s3–s4)
const PizzaShop: React.FC<{ f: number; out: number }> = ({ out }) => (
  // # a California pizza shop at night: brick oven glowing, menu board, counter; two boxes slide onto the counter
  <g>
    <rect width={SW} height={1330} fill="#8A2E2A" />
    {Array.from({ length: 24 * 10 }, (_, k) => <rect key={k} x={(k % 10) * 110 + (Math.floor(k / 10) % 2) * 55 - 20} y={Math.floor(k / 10) * 56} width={104} height={50} rx={4} fill="#9A3A32" />)}
    <path d="M140 1000 Q140 600 540 580 Q940 600 940 1000 Z" fill="#5A3A2A" /><path d="M260 1000 Q260 720 540 700 Q820 720 820 1000 Z" fill="#1A0E08" />
    <LightPool id="ps-fire" x={540} y={920} rx={360} ry={180} color="#FF8A3A" o={0.7} />
    {[[440, 960], [540, 940], [640, 960]].map(([fx, fy], k) => <path key={k} d={`M${fx - 40} ${fy + 40} Q${fx} ${fy - 80} ${fx + 40} ${fy + 40} Z`} fill={['#FFB43A', '#FF7A2A', '#FFD06A'][k]} />)}
    <rect x={180} y={160} width={720} height={300} rx={16} fill="#1A1A1A" stroke="#C8A060" strokeWidth={10} />
    <text x={540} y={250} textAnchor="middle" fill="#FFE6A8" style={{ font: '400 90px "Bebas Neue"' }}>PIZZA</text>
    {[0, 1, 2].map((k) => <g key={k}><rect x={240} y={290 + k * 52} width={300} height={14} rx={6} fill="#EEE" opacity={0.7} /><rect x={720} y={290 + k * 52} width={110} height={14} rx={6} fill="#FFD06A" opacity={0.8} /></g>)}
    <rect x={0} y={1060} width={SW} height={270} fill="#E8D8B8" /><rect x={0} y={1040} width={SW} height={30} fill="#C8352B" />
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#3A2A22" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 10 }, (_, cc) => (r + cc) % 2 === 0 && <rect key={`${r}-${cc}`} x={cc * 120} y={1330 + r * 100} width={120} height={100} fill="#F2EADC" opacity={0.9} />))}
    {/* # the two boxes slide out onto the counter, one on the other (a neat pair) */}
    <g transform={`translate(${lerp(-200, 540, easeInOut(out))} 1040)`}><PizzaBox x={0} y={0} s={1.1} /><PizzaBox x={0} y={-46} s={1.1} /></g>
    <Grade id="ps-g" tint="#FF9E5A" tintO={0.1} vig={0.5} />
  </g>
)
const DeliveryDrive: React.FC<{ f: number; t: number }> = ({ t }) => (
  // # sunset Florida road: the little delivery car with a red roof sign drives across, two boxes on the passenger seat
  <g>
    <defs><linearGradient id="dd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4A3A8A" /><stop offset="60%" stopColor="#F2806A" /><stop offset="100%" stopColor="#FFC27A" /></linearGradient></defs>
    <rect width={SW} height={SH} fill="url(#dd-sky)" />
    <circle cx={760} cy={860} r={120} fill="#FFE07A" /><LightPool id="dd-sun" x={760} y={860} rx={420} ry={300} color="#FFF0B0" o={0.45} />
    <path d="M0 960 Q300 900 540 940 Q800 900 1080 950 L1080 1100 L0 1100 Z" fill="#7A4A6A" />
    {[[100, 1180, 0.9], [420, 1170, 0.7], [980, 1180, 1.0]].map(([px, py, s], k) => <g key={k} transform={`translate(${px} ${py}) scale(${s})`}><path d="M0 0 Q-10 -380 30 -720" stroke="#3A2448" strokeWidth={24} fill="none" />
      {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M30 -720 q${Math.cos((a * Math.PI) / 180) * 130} ${-40 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 240} 70`} stroke="#3A2448" strokeWidth={18} fill="none" strokeLinecap="round" />)}</g>)}
    <rect x={0} y={1100} width={SW} height={110} fill="#4A7A4A" />
    <rect x={0} y={1210} width={SW} height={360} fill="#4A4A58" />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 260 - 40} y={1380} width={150} height={16} fill="#F2E6C8" />)}
    <rect x={0} y={1570} width={SW} height={350} fill="#C8B89A" />
    <g transform={`translate(${lerp(-260, 1340, t)} 1420)`}>
      {/* # an orange compact hatchback — clearly a pizza delivery car: pizza-slice roof sign, the driver in a red cap, boxes on the back seat */}
      <path d="M-220 0 L-214 -80 Q-200 -120 -150 -130 L-90 -190 Q-70 -206 -30 -206 L120 -206 Q160 -206 180 -170 L214 -110 Q236 -100 236 -60 L240 0 Z" fill="#F28C2A" />
      <path d="M-220 0 L-214 -40 L240 -40 L240 0 Z" fill="#D86E14" />
      <path d="M-70 -120 L-40 -186 L40 -186 L40 -120 Z" fill="#9AD0EE" /><path d="M60 -186 L120 -186 Q150 -186 166 -150 L182 -120 L60 -120 Z" fill="#9AD0EE" />
      {/* # the driver at the wheel (red cap) and two boxes on the back seat */}
      <circle cx={108} cy={-150} r={22} fill="#C48A60" /><path d="M86 -160 Q108 -186 130 -160 Z" fill="#D9473A" /><path d="M120 -164 L144 -160" stroke="#D9473A" strokeWidth={6} strokeLinecap="round" />
      <path d="M-56 -126 L24 -126 L28 -140 L-52 -140 Z" fill="#D4C3A2" /><path d="M-56 -140 L24 -140 L28 -154 L-52 -154 Z" fill="#F4EAD6" />
      {/* # roof sign shaped like a pizza slice */}
      <rect x={-6} y={-226} width={60} height={20} rx={4} fill="#3A2A20" />
      <path d="M-20 -226 L80 -226 L30 -300 Z" fill="#F2B24A" stroke="#C8901A" strokeWidth={5} strokeLinejoin="round" />
      <path d="M-14 -232 Q30 -244 74 -232" stroke="#D9A04A" strokeWidth={8} fill="none" />
      {[[16, -246], [42, -244], [30, -268]].map(([px, py], k) => <circle key={k} cx={px} cy={py} r={7} fill="#D9473A" />)}
      {/* # wheels, headlight, a little pizza logo on the door */}
      <circle cx={-130} cy={0} r={44} fill="#16161E" /><circle cx={150} cy={0} r={44} fill="#16161E" /><circle cx={-130} cy={0} r={16} fill="#B8B8C4" /><circle cx={150} cy={0} r={16} fill="#B8B8C4" />
      <ellipse cx={232} cy={-70} rx={10} ry={12} fill="#FFF6D0" /><LightPool id="dd-hl" x={300} y={-60} rx={120} ry={40} color="#FFF6D0" o={0.5} />
      <circle cx={-10} cy={-80} r={26} fill="#FFF2DC" /><path d="M-10 -100 L8 -66 Q-10 -60 -28 -66 Z" fill="#F2B24A" /><circle cx={-12} cy={-78} r={4} fill="#D9473A" />
    </g>
    <Grade id="dd-g" tint="#FF8A5A" tintO={0.08} vig={0.45} />
  </g>
)
const PriceTable: React.FC<{ f: number; tag: number }> = ({ tag }) => (
  // # Laszlo's kitchen table: the two open pizzas and the bill — about $41 worth of bitcoin
  <g>
    <rect width={SW} height={1100} fill="#F2D29A" />
    <Wallpaper w={SW} h={1100} kind="diamond" c="#FFFFFF" o={0.2} />
    <rect x={120} y={200} width={360} height={420} rx={8} fill="#FFFFFF" /><rect x={140} y={220} width={320} height={380} fill="#8AD0F0" />
    <path d="M140 520 Q260 470 380 520 L460 500 L460 600 L140 600 Z" fill="#F2D29A" />
    <SunsetPainting x={640} y={260} id="pt" s={1.2} />
    <rect x={0} y={1100} width={SW} height={820} fill="#C8803A" />
    {[1160, 1300, 1460, 1640, 1820].map((y) => <path key={y} d={`M0 ${y} Q270 ${y - 14} 540 ${y} T1080 ${y}`} stroke="#A8622A" strokeWidth={5} fill="none" />)}
    <ellipse cx={540} cy={1360} rx={470} ry={150} fill="#F4F0E6" opacity={0.95} />
    <PizzaBox x={330} y={1360} s={1.15} open />
    <PizzaBox x={760} y={1360} s={1.15} open />
    {/* # the price tag hanging between the boxes on "forty-one" */}
    {tag > 0 && <g transform={`translate(540 ${1010}) scale(${tag}) rotate(-6)`}>
      <path d="M0 -120 L0 -60" stroke="#5A3A2A" strokeWidth={4} />
      <path d="M-120 -60 L120 -60 L150 0 L120 60 L-120 60 Z" fill="#FFF2C8" stroke="#C89A3A" strokeWidth={6} /><circle cx={124} cy={0} r={10} fill="#C89A3A" />
      <text x={-10} y={30} textAnchor="middle" fill="#2A1A10" style={{ font: '900 84px "Inter"' }}>$41</text></g>}
    <Grade id="pt-g" tint="#FFC877" tintO={0.06} vig={0.4} />
  </g>
)
const PzDeal: React.FC<PieceProps> = ({ f, c }) => {
  const s3 = c('s3'), paid = c('s3:paid'), papa = c('s3:papa'), had = c('s3:had'), door = c('s3:door')
  const s4 = c('s4'), got = c('s4:got'), btc4 = c('s4:bitcoins'), time = c('s4:time'), fortyone = c('s4:fortyone')
  const shot = cut(f, [[s3, 'teen'], [paid, 'phone'], [papa, 'shop'], [had, 'drive'], [door - 8, 'porch'], [s4, 'paid'], [time, 'price']])
  const tAt = seatAt(400, 1200)
  if (shot === 'teen' || shot === 'phone' || shot === 'paid') {
    const ps = shot === 'teen' ? act(f, [[s3, 'typeSit', 'neutral'], [s3 + 14, { ...getPose('typeSit'), head: -2 }, 'smiling']])
      : shot === 'phone' ? act(f, [[paid - 4, { ...getPose('phone'), rl: getPose('sit').rl, ll: getPose('sit').ll }, 'smiling']])
      : act(f, [[s4, 'typeSit', 'smiling'], [got, { ...getPose('celebrate'), rl: getPose('sit').rl, ll: getPose('sit').ll }, 'smiling']])
    const screen = shot === 'paid'
      ? <g><rect width={268} height={194} fill="#EEF4FA" /><rect x={10} y={10} width={248} height={24} fill="#3A78C0" />
          <text x={134} y={110} textAnchor="middle" fill="#1E7A3A" opacity={on(f, got, 10)} style={{ font: '900 40px "Courier New"' }}>+10,000</text>
          <text x={134} y={150} textAnchor="middle" fill="#1E7A3A" opacity={on(f, got, 10)} style={{ font: '900 30px "Courier New"' }}>BTC</text>
          {f >= btc4 && [[40, 70], [228, 70], [40, 160], [228, 160]].map(([cx, cy], k) => <g key={k} transform={`translate(${cx} ${cy}) scale(${on(f, btc4 + k * 3, 8)})`}><circle r={18} fill="#F7B53A" /><text y={8} textAnchor="middle" fill="#8A5A10" style={{ font: '900 22px "Inter"' }}>₿</text></g>)}</g>
      : <g><rect width={268} height={194} fill="#EEF4FA" /><rect x={10} y={10} width={248} height={24} fill="#3A78C0" /><rect x={16} y={46} width={236} height={136} rx={8} fill="#FFFFFF" stroke="#3A78C0" strokeWidth={3} />
          <text x={110} y={124} textAnchor="middle" fill="#1A2A4A" style={{ font: '700 30px "Courier New"' }}>10,000 BTC</text><path d="M226 92 L246 136 Q226 142 206 136 Z" fill="#F2B24A" /></g>
    const camT = camAt(f, [[s3, 540, 960, 1], [s3 + 2, 500, 1040, 1.12]], 90)
    return (
      <Shot cam={camT}>
        <TeenRoom id={`p2${shot}`} screen={screen}>
          <rect x={tAt.x - 100} y={1200 - 230} width={200} height={240} rx={30} fill="#3A3A44" />
          <Cast who="teen" pose={ps} at={tAt} f={f} />
        </TeenRoom>
      </Shot>
    )
  }
  // # the shop: tilt down from the menu board to the counter as the boxes slide out
  if (shot === 'shop') return <Shot cam={camAt(f, [[papa, 540, 700, 1.25], [papa + 4, 540, 1100, 1.25]], 40)}><PizzaShop f={f} out={span(f, papa, papa + 30)} /></Shot>
  if (shot === 'drive') return <DeliveryDrive f={f} t={span(f, had - 4, door - 8)} />
  if (shot === 'porch') {
    // # the driver hands the two boxes to Laszlo at his door
    const drv = P(330), las = P(760)
    const pOffer = pose('offer', 'smiling')
    const hand = handOf(pOffer, drv)
    const give = easeInOut(span(f, door - 8, door + 16))
    return (
      <Shot cam={camAt(f, [[door - 8, 540, 960, 1], [door - 6, 560, 1000, 1.15]], 40)}><Porch id="p2po">
        <Cast who="driver" pose={act(f, [[door - 8, 'offer', 'smiling']])} at={drv} f={f} />
        <Cast who="laszlo" pose={act(f, [[door - 8, 'shock', 'shocked'], [door + 4, 'receive', 'smiling']])} at={las} f={f} flip />
        {[0, 1].map((k) => <g key={k} transform={`translate(${hand.x + 70 + give * 120} ${hand.y - 10 - k * 34})`}>
          <path d="M-110 0 L110 0 L120 30 L-100 30 Z" fill="#D4C3A2" /><path d="M-110 0 L110 0 L96 -22 L-96 -22 Z" fill="#F4EAD6" /><path d="M-40 -11 L40 -11" stroke="#C8352B" strokeWidth={7} strokeLinecap="round" /></g>)}
      </Porch></Shot>
    )
  }
  // # push in on the $41 tag as it swings in
  return <Shot cam={camAt(f, [[time, 540, 1100, 1], [fortyone - 4, 540, 1080, 1.2]], 30)}><PriceTable f={f} tag={on(f, fortyone, 10)} /></Shot>
}

// ============================================================ P3 — then vs now, how did he have them (s5–s7)
const NightTower: React.FC<{ f: number; grow: number }> = ({ grow }) => (
  // # today: a modern city at night through tall glass; a single neat column of gold coins rises to the ceiling
  <g>
    <defs><linearGradient id="nt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E1430" /><stop offset="100%" stopColor="#2A3A6A" /></linearGradient></defs>
    <rect width={SW} height={SH} fill="url(#nt-sky)" />
    {[[40, 600, 140], [200, 420, 120], [340, 700, 160], [520, 360, 130], [680, 560, 150], [860, 440, 180]].map(([x, top, w], k) => <g key={k}>
      <rect x={x} y={top} width={w} height={1330 - top} fill="#1A2448" />
      {Array.from({ length: Math.floor((1330 - top) / 60) * 3 }, (_, j) => <rect key={j} x={x + 16 + (j % 3) * (w / 3 - 4)} y={top + 20 + Math.floor(j / 3) * 60} width={w / 3 - 24} height={30} fill={(j * 7 + k) % 4 === 0 ? '#FFE6A0' : '#2E3A66'} />)}</g>)}
    {[0, 360, 720].map((x) => <rect key={x} x={x} y={0} width={10} height={1330} fill="#4A5A7A" />)}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#2A2A3A" /><rect x={0} y={1330} width={SW} height={12} fill="#6A7A9A" />
    <ellipse cx={540} cy={1560} rx={260} ry={40} fill="#000" opacity={0.3} />
    <rect x={380} y={1450} width={320} height={110} rx={10} fill="#3A3A4A" /><rect x={380} y={1450} width={320} height={20} rx={6} fill="#5A5A6A" />
    <CoinColumn x={540} y={1440} n={4 + grow * 70} w={190} />
    <LightPool id="nt-gold" x={540} y={1440 - grow * 600} rx={360} ry={600} color="#FFD266" o={0.35 * grow} />
    <Grade id="nt-g" tint="#5A7AFF" tintO={0.06} vig={0.5} />
  </g>
)
const PzValue: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), hundreds = c('s5:hundreds'), s6 = c('s6'), man = c('s6:man'), spare = c('s6:spare'), s7 = c('s7'), computer = c('s7:computer')
  const shot = cut(f, [[s5, 'tower'], [s6, 'think'], [s7, 'pc']])
  // # the camera tilts up with the rising coin column
  if (shot === 'tower') return <Shot cam={camAt(f, [[s5, 540, 1300, 1.25], [s5 + 6, 540, 820, 1.25]], Math.max(30, hundreds + 30 - s5))}><NightTower f={f} grow={easeInOut(span(f, s5 + 6, hundreds + 30))} /></Shot>
  const deskTop = 1200, at = seatAt(430, deskTop)
  if (shot === 'think') {
    // # Laszlo looks at his wallet on screen — 10,000 BTC — and wonders how he had so many to spare
    // # closer on him (a new angle on his room): he leans in at the screen, then scratches his head
    return (
      <Shot cam={camAt(f, [[s6, 600, 1060, 1.22], [man, 640, 1040, 1.28]], 50)}>
        <DenWall id="p3t" sky="night" />
        <DenChair x={at.x} />
        <Cast who="laszlo" pose={act(f, [[s6, seated('typeSit', { head: 10, lean: 3 }), 'shocked'], [man, seated('think'), 'thinking'], [spare, seated('facepalm', { head: -4 }), 'smiling']])} at={at} f={f} />
        <DenDesk screen={<g><rect width={276} height={208} fill="#0F3A2C" /><rect x={8} y={8} width={260} height={22} fill="#3FAE80" /><text x={138} y={92} textAnchor="middle" fill="#8CFFC4" style={{ font: '700 22px "Courier New"' }}>WALLET</text><text x={138} y={150} textAnchor="middle" fill="#8CFFC4" style={{ font: '700 40px "Courier New"' }}>10,000 BTC</text></g>} />
      </Shot>
    )
  }
  // # "He made them, on the computer in his home": the beige tower beside the desk, close; its LED lights, coins appear in a jar
  const lit = f >= computer
  // # push in on the PC tower as its light comes on
  return (
    <Shot cam={camAt(f, [[s7, 540, 1100, 1], [computer - 4, 600, 1180, 1.2]], 30)}>
      <DenWall id="p3p" sky="night" />
      <rect x={0} y={1300} width={SW} height={620} fill="#7A4628" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={0} y={1330 + k * 76} width={SW} height={4} fill="#5A3420" />)}
      {/* # the beige PC tower, big: drive bays, power LED, vents, a fan glow */}
      <g transform="translate(380 0)">
        <rect x={0} y={760} width={360} height={820} rx={14} fill="#E6DCC2" /><rect x={0} y={760} width={40} height={820} fill="#C8BB9C" />
        <rect x={70} y={820} width={250} height={60} rx={6} fill="#C8BB9C" /><rect x={70} y={900} width={250} height={60} rx={6} fill="#C8BB9C" /><rect x={140} y={990} width={110} height={16} rx={4} fill="#A89A7A" />
        <circle cx={195} cy={1110} r={36} fill="#D8CCAE" stroke="#A89A7A" strokeWidth={6} />
        <circle cx={110} cy={1200} r={12} fill={lit ? '#7DFFB8' : '#3A5A4A'} />{lit && <LightPool id="p3-led" x={110} y={1200} rx={90} ry={90} color="#7DFFB8" o={0.8} />}
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={90} y={1290 + k * 30} width={200} height={10} rx={5} fill="#A89A7A" opacity={0.6} />)}
      </g>
      {/* # a glass jar beside it: coins drop in one by one, a neat column */}
      <g transform="translate(860 1580)"><rect x={-90} y={-300} width={180} height={300} rx={30} fill="#BFE8FF" opacity={0.3} stroke="#8AB0C8" strokeWidth={6} />
        <CoinColumn x={0} y={-20} n={span(f, computer, computer + 50) * 12} w={140} /></g>
      <Grade id="p3p-g" tint="#FF9E5A" tintO={0.08} vig={0.5} />
    </Shot>
  )
}

// ============================================================ P4 — the batch and the puzzle (s8–s9), objects only
const SortRoom: React.FC<{ f: number; clock: number; slips: number; lid: number; glow?: number }> = ({ clock, slips, lid, glow = 0 }) => (
  // # a sorting room: a big clock, a world map on the wall, payment slips sliding down chutes into one wooden crate
  <g>
    <rect width={SW} height={1330} fill="#E8D8B8" />
    <Wallpaper w={SW} h={1330} kind="diamond" c="#C8A878" o={0.15} />
    <rect x={80} y={120} width={540} height={330} rx={10} fill="#5A8AB0" />
    {[[140, 180, 130, 100], [300, 160, 90, 150], [420, 200, 140, 110], [180, 320, 80, 90], [470, 330, 100, 80]].map(([x, y, w, h], k) => <ellipse key={k} cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill="#9AD08A" />)}
    {[[190, 210], [340, 220], [480, 250], [220, 360], [520, 360]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={9} fill="#FFE07A" stroke="#C8901A" strokeWidth={3} />)}
    <rect x={80} y={120} width={540} height={330} rx={10} fill="none" stroke="#5A3A22" strokeWidth={10} />
    {/* # the clock: a ten-minute sector fills on "ten minutes" */}
    <g transform="translate(850 290)">
      <circle r={170} fill="#FFFFFF" stroke="#5A3A22" strokeWidth={14} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-4} y={-156} width={8} height={24} fill="#5A3A22" transform={`rotate(${k * 30})`} />)}
      {clock > 0 && <path d={`M0 0 L0 -150 A150 150 0 0 1 ${Math.sin(clock * Math.PI / 3) * 150} ${-Math.cos(clock * Math.PI / 3) * 150} Z`} fill="#3FC07A" opacity={0.5} />}
      <path d={`M0 0 L${Math.sin(clock * Math.PI / 3) * 120} ${-Math.cos(clock * Math.PI / 3) * 120}`} stroke="#D9473A" strokeWidth={10} strokeLinecap="round" />
      <path d="M0 0 L0 -90" stroke="#2A1A10" strokeWidth={14} strokeLinecap="round" /><circle r={14} fill="#2A1A10" />
    </g>
    {/* # three chutes from the map down to the crate */}
    {[200, 540, 880].map((x) => <path key={x} d={`M${x} 560 L${x} 760 Q${x} 860 ${540 + (x - 540) * 0.35} 940`} stroke="#9AA8B4" strokeWidth={40} fill="none" strokeLinecap="round" />)}
    <rect x={0} y={1300} width={SW} height={30} fill="#7A5A3A" /><rect x={0} y={1330} width={SW} height={SH - 1330} fill="#8A6A4A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1400 + k * 90} width={SW} height={4} fill="#7A5A3A" />)}
    {/* # slips slide down the chutes into the crate one by one (never a pile: each one disappears into the crate) */}
    {Array.from({ length: 9 }, (_, k) => { const t = clamp01(slips * 1.6 - k * 0.1); if (t <= 0 || t >= 1) return null
      const x0 = [200, 540, 880][k % 3]; const x = lerp(x0, 540, t), y = lerp(580, 1000, t)
      return <Slip key={k} x={x} y={y} r={(k % 3 - 1) * 14} s={0.9} /> })}
    {/* # the crate (the block) on a stand; its lid swings shut on "block" */}
    <rect x={300} y={1240} width={480} height={30} fill="#5A3A22" /><rect x={330} y={1270} width={30} height={290} fill="#5A3A22" /><rect x={720} y={1270} width={30} height={290} fill="#5A3A22" />
    <g transform="translate(540 1240)">
      {glow > 0 && <LightPool id="sr-crate" x={0} y={-140} rx={360} ry={220} color="#FFE07A" o={0.55 * glow} />}
      <path d="M-200 -200 L200 -200 L186 0 L-186 0 Z" fill="#B9763F" /><path d="M-200 -200 L200 -200 L190 -160 L-190 -160 Z" fill="#D18D52" />
      {[-110, 0, 110].map((sx) => <path key={sx} d={`M${sx} -160 L${sx * 0.95} 0`} stroke="#7A4A2C" strokeWidth={8} />)}
      <g transform={`translate(-200 -200) rotate(${-110 + lid * 110})`}><rect x={0} y={-14} width={400} height={28} rx={6} fill="#D18D52" stroke="#7A4A2C" strokeWidth={4} /></g>
      {lid > 0.9 && <g><rect x={-120} y={-130} width={240} height={70} rx={10} fill="#2A1A10" opacity={0.85} /><text y={-80} textAnchor="middle" fill="#F7B53A" style={{ font: '400 64px "Bebas Neue"' }}>BLOCK</text></g>}
    </g>
    <Grade id="sr-g" tint="#FFE0A0" tintO={0.05} vig={0.4} />
  </g>
)
const RecordShelf: React.FC<{ f: number; glow: number }> = ({ glow }) => (
  // # the record: a long library shelf of sealed crates (past blocks) with one empty slot waiting
  <g>
    <rect width={SW} height={SH} fill="#3A2A3A" />
    <rect x={0} y={0} width={SW} height={1330} fill="#4A3A4A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190 - 40} y={0} width={14} height={1330} fill="#3A2A3A" />)}
    {[460, 860, 1260].map((y, row) => <g key={y}>
      <rect x={40} y={y} width={1000} height={34} rx={6} fill="#9A6238" />
      {Array.from({ length: 5 }, (_, k) => { const empty = row === 1 && k === 4; const x = 90 + k * 192
        return empty ? <g key={k}><rect x={x} y={y - 200} width={170} height={190} rx={10} fill="none" stroke="#FFE07A" strokeWidth={8} strokeDasharray="22 14" opacity={0.6 + glow * 0.4} />
          {glow > 0 && <LightPool id="rs-slot" x={x + 85} y={y - 100} rx={170} ry={150} color="#FFE07A" o={0.5 * glow} />}</g>
          : <g key={k}><rect x={x} y={y - 200} width={170} height={190} rx={8} fill="#B9763F" /><rect x={x} y={y - 200} width={170} height={36} rx={8} fill="#D18D52" />
            <path d={`M${x + 56} ${y - 160} L${x + 50} ${y - 10} M${x + 114} ${y - 160} L${x + 120} ${y - 10}`} stroke="#7A4A2C" strokeWidth={6} />
            <circle cx={x + 85} cy={y - 90} r={18} fill="#C8A060" stroke="#7A5A2A" strokeWidth={4} /></g> })}
    </g>)}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#2A1E2A" />
    {[300, 780].map((x) => <g key={x}><path d={`M${x} 0 L${x} 120`} stroke="#1A1A20" strokeWidth={4} /><path d={`M${x - 60} 120 L${x + 60} 120 L${x + 40} 170 L${x - 40} 170 Z`} fill="#2A2A34" />
      <LightPool id={`rs-l${x}`} x={x} y={400} rx={340} ry={460} color="#FFD58A" o={0.35} /></g>)}
    <Grade id="rs-g" tint="#E8B84A" tintO={0.06} vig={0.55} />
  </g>
)
const WorldHomes: React.FC<{ f: number; lit: number; puzzle: number }> = ({ lit, puzzle }) => (
  // # computers all over the world: four windows of four homes (day, dusk, night, dawn), each with a computer on a desk
  <g>
    <rect width={SW} height={SH} fill="#2A2238" />
    {[[0, 0, '#8CCEF2', '#F2D29A'], [540, 0, '#F2906A', '#C8A8D8'], [0, 960, '#1C2456', '#6A8AB0'], [540, 960, '#FFC27A', '#B8D8A0']].map(([x, y, sky, wall], k) => <g key={k} transform={`translate(${x} ${y})`}>
      <rect x={10} y={10} width={520} height={940} rx={14} fill={wall as string} />
      <rect x={60} y={80} width={420} height={340} rx={8} fill="#5A3A22" /><rect x={76} y={96} width={388} height={308} fill={sky as string} />
      {k === 2 && <circle cx={380} cy={170} r={30} fill="#FFF3D0" />}{k !== 2 && <circle cx={380} cy={180} r={36} fill="#FFE07A" opacity={0.9} />}
      <path d={`M76 ${[340, 330, 350, 320][k]} L${[180, 220, 160, 240][k]} ${[290, 280, 300, 270][k]} L${[300, 330, 280, 340][k]} ${[320, 300, 330, 310][k]} L464 ${[300, 310, 290, 300][k]} L464 404 L76 404 Z`} fill={['#7AB86A', '#8A5A7A', '#2A2A4A', '#9AB86A'][k]} />
      <rect x={40} y={700} width={460} height={26} rx={4} fill="#9A6238" />
      <g transform="translate(270 700)"><rect x={-110} y={-210} width={220} height={190} rx={14} fill="#E6DCC2" /><rect x={-94} y={-196} width={188} height={150} rx={8} fill={lit > k * 0.25 ? '#1E6A50' : '#2A2A24'} />
        {puzzle > 0 && <g opacity={puzzle}><rect x={-60} y={-176} width={50} height={50} rx={6} fill="#F7B53A" /><rect x={-6} y={-176} width={50} height={50} rx={6} fill="#5AC0D0" /><rect x={-60} y={-122} width={50} height={50} rx={6} fill="#E8685A" /><text x={20} y={-82} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 50px "Inter"' }}>?</text></g>}
        <path d="M-40 -20 L40 -20 L50 0 L-50 0 Z" fill="#C8BB9C" /></g>
      <rect x={40} y={726} width={460} height={224} fill="#000" opacity={0.08} />
    </g>)}
    <path d="M540 0 L540 1920 M0 960 L1080 960" stroke="#2A2238" strokeWidth={20} />
    <Grade id="wh-g" tint="#FFE0A0" tintO={0.04} vig={0.4} />
  </g>
)
const NotClever: React.FC<{ f: number; cross: number; dial: number; mode: 'clever' | 'guess' }> = ({ cross, dial, mode }) => (
  // # "not a clever puzzle": a chessboard and a crossword get crossed out; "a guessing game": a big number dial spins
  <g>
    <rect width={SW} height={SH} fill="#F2E6C8" />
    <Wallpaper w={SW} h={SH} kind="dot" c="#C8A878" o={0.15} />
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#B8864E" />
    {mode === 'clever' ? <g>
      <g transform="translate(300 860)">{Array.from({ length: 36 }, (_, k) => <rect key={k} x={-180 + (k % 6) * 60} y={-180 + Math.floor(k / 6) * 60} width={60} height={60} fill={(k + Math.floor(k / 6)) % 2 ? '#2A1A10' : '#F4EAD6'} />)}
        <rect x={-180} y={-180} width={360} height={360} fill="none" stroke="#7A4A2C" strokeWidth={14} />
        <path d="M-30 30 Q-40 -40 0 -60 Q40 -40 30 30 Z M-44 40 L44 40 L44 60 L-44 60 Z" fill="#FFFFFF" stroke="#2A1A10" strokeWidth={6} /></g>
      <g transform="translate(790 860)">{Array.from({ length: 25 }, (_, k) => <rect key={k} x={-150 + (k % 5) * 60} y={-150 + Math.floor(k / 5) * 60} width={56} height={56} fill={[3, 7, 11, 17, 21].includes(k) ? '#2A1A10' : '#FFFFFF'} stroke="#2A1A10" strokeWidth={3} />)}
        <text x={-122} y={-108} textAnchor="middle" fill="#2A1A10" style={{ font: '800 34px "Inter"' }}>B</text>
        <text x={-62} y={-108} textAnchor="middle" fill="#2A1A10" style={{ font: '800 34px "Inter"' }}>T</text>
        <text x={-2} y={-108} textAnchor="middle" fill="#2A1A10" style={{ font: '800 34px "Inter"' }}>C</text></g>
      {cross > 0 && <g opacity={cross}><path d="M120 680 L480 1040 M480 680 L120 1040" stroke="#E8503A" strokeWidth={24} strokeLinecap="round" /><path d="M630 700 L950 1020 M950 700 L630 1020" stroke="#E8503A" strokeWidth={24} strokeLinecap="round" /></g>}
    </g> : <g>
      {/* # the number dial: digits whirl past a window */}
      <g transform="translate(540 900)">
        <circle r={360} fill="#D9473A" /><circle r={330} fill="#F4EAD6" />
        {Array.from({ length: 10 }, (_, k) => <text key={k} x={Math.sin((k / 10) * Math.PI * 2 + dial * 9) * 260} y={-Math.cos((k / 10) * Math.PI * 2 + dial * 9) * 260 + 30} textAnchor="middle" fill="#2A1A10" style={{ font: '900 90px "Inter"' }}>{k}</text>)}
        <circle r={60} fill="#2A1A10" /><path d="M0 -360 L-30 -420 L30 -420 Z" fill="#2A1A10" />
      </g>
      <LightPool id="nc-dial" x={540} y={900} rx={520} ry={520} color="#FFFFFF" o={0.25} />
    </g>}
    <Grade id="nc-g" tint="#FFE0A0" tintO={0.05} vig={0.4} />
  </g>
)
const PzBatch: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), minutes = c('s8:minutes'), payments = c('s8:payments'), packed = c('s8:packed'), block = c('s8:block')
  const s9 = c('s9'), computers = c('s9:computers'), puzzle = c('s9:puzzle'), not = c('s9:not'), clever = c('s9:clever'), guessing = c('s9:guessing')
  const shot = cut(f, [[s8, 'sort'], [s9, 'shelf'], [computers, 'world'], [not, 'clever'], [guessing - 6, 'guess']])
  // # start on the clock, tilt down to the crate as the payments fall in
  if (shot === 'sort') return <Shot cam={camAt(f, [[s8, 640, 700, 1.25], [payments - 6, 540, 1160, 1.25]], 36)}><SortRoom f={f} clock={span(f, minutes, block)} slips={span(f, payments - 10, block - 6)} lid={easeInOut(span(f, block - 4, block + 10))} glow={on(f, packed, 10)} /></Shot>
  // # pan along the shelf to the one empty slot
  if (shot === 'shelf') return <Shot cam={camAt(f, [[s9, 380, 900, 1.25], [s9 + 10, 700, 760, 1.28]], 40)}><RecordShelf f={f} glow={on(f, s9 + 20, 14)} /></Shot>
  if (shot === 'world') return <WorldHomes f={f} lit={span(f, computers, computers + 30)} puzzle={on(f, puzzle, 10)} />
  if (shot === 'clever') return <NotClever f={f} cross={on(f, clever, 10)} dial={0} mode="clever" />
  return <NotClever f={f} cross={0} dial={span(f, guessing - 6, guessing + 60)} mode="guess" />
}

// ============================================================ P5 — the guessing game (s10–s13)
const Blackboard: React.FC<{ f: number; cross: number }> = ({ cross }) => (
  // # "no way to work it out": a chalkboard full of maths, crossed out
  <g>
    <rect width={SW} height={SH} fill="#C8B89A" />
    <rect x={60} y={300} width={960} height={900} rx={16} fill="#6A4A2C" /><rect x={90} y={330} width={900} height={840} fill="#2E4A3A" />
    <text x={150} y={470} fill="#F4F0E6" opacity={0.9} style={{ font: '400 64px "Comic Sans MS", "Inter"' }}>x + 7 = ?</text>
    <path d="M560 420 Q640 360 720 420 T880 420" stroke="#F4F0E6" strokeWidth={6} fill="none" opacity={0.8} />
    <text x={170} y={790} fill="#F4F0E6" opacity={0.9} style={{ font: '400 64px "Comic Sans MS", "Inter"' }}>f(n) → ?</text>
    <circle cx={760} cy={760} r={90} fill="none" stroke="#F4F0E6" strokeWidth={6} opacity={0.8} /><path d="M760 670 L760 850 M670 760 L850 760" stroke="#F4F0E6" strokeWidth={4} opacity={0.6} />
    <text x={540} y={1060} textAnchor="middle" fill="#F4F0E6" opacity={0.9} style={{ font: '400 72px "Comic Sans MS", "Inter"' }}>? = 0000000…</text>
    {cross > 0 && <g opacity={cross}><path d="M140 380 L940 1120 M940 380 L140 1120" stroke="#E8503A" strokeWidth={30} strokeLinecap="round" /></g>}
    <rect x={60} y={1200} width={960} height={40} rx={8} fill="#8A6A4A" /><rect x={200} y={1196} width={90} height={18} rx={4} fill="#FFFFFF" />
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#8A6A4A" />
    <Grade id="bb-g" tint="#FFE0A0" tintO={0.05} vig={0.45} />
  </g>
)
const PzGuess: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), adds = c('s10:adds'), scrambles = c('s10:scrambles'), code10 = c('s10:code')
  const s11 = c('s11'), starts = c('s11:starts'), zeros = c('s11:zeros')
  const s12 = c('s12'), guess = c('s12:guess'), newN = c('s12:new'), newC = c('s12:new#2'), again = c('s12:again')
  const s13 = c('s13'), millions = c('s13:millions')
  const shot = cut(f, [[s10, 'hopper'], [adds, 'counter'], [scrambles, 'print'], [s11, 'target'], [s12, 'board'], [guess, 'tick'], [s13, 'den']])
  if (shot === 'board') return <Blackboard f={f} cross={on(f, c('s12:out'), 10)} />
  if (shot === 'den') {
    // # Laszlo's own computer, night: he watches the guess counter race on his CRT
    const deskTop = 1200, at = seatAt(430, deskTop)
    const n = Math.round(4183920 + span(f, s13, millions) * 2000 + Math.max(0, f - millions) * 127000)
    // # a new angle on his room: the camera sits right by the screen as the counter races
    return (
      <Shot cam={camAt(f, [[s13, 760, 1000, 1.25], [millions, 800, 980, 1.3]], 40)}>
        <DenWall id="p5d" sky="night" />
        <DenChair x={at.x} />
        <Cast who="laszlo" pose={act(f, [[s13, seated('typeSit', { head: 8 }), 'neutral'], [millions, seated('fistPump'), 'smiling']])} at={at} f={f} />
        <DenDesk screen={<g><rect width={276} height={208} fill="#0F3A2C" /><rect x={8} y={8} width={260} height={22} fill="#3FAE80" />
          <text x={138} y={90} textAnchor="middle" fill="#8CFFC4" style={{ font: '700 22px "Courier New"' }}>GUESSES</text>
          <text x={138} y={150} textAnchor="middle" fill="#8CFFC4" style={{ font: '700 36px "Courier New"' }}>{String(n).slice(-9)}</text></g>} />
      </Shot>
    )
  }
  // # the guessing machine in the workshop: crate in, a number added, scrambled into a printed code
  const counterDigits = (k: number) => String(4183920 + k).padStart(7, '0').slice(-7)
  const steps = shot === 'tick' ? 1 + Math.floor(span(f, guess, s13) * 40) + (f >= again ? Math.floor((f - again) * 3) : 0) : f >= adds ? 1 : 0
  const crate = shot === 'hopper' ? easeInOut(span(f, s10, s10 + 24)) : 1
  const turn = shot === 'print' ? span(f, scrambles, scrambles + 60) * 240 : shot === 'tick' ? span(f, guess, s13) * 900 : 0
  if (shot === 'counter') {
    // # close on the counter: the new number clicks in
    return (
      <Workshop id="p5c"><Shot cam={{ x: 540, y: 820, z: 1.3 }}><Machine digits={counterDigits(steps)} crate={1} /></Shot></Workshop>
    )
  }
  if (shot === 'target') {
    // # the goal: a gold target card on the wall — the zeros light one by one; a wrong cream card beside it
    const lit = Math.min(7, Math.round(span(f, starts, zeros + 6) * 7))
    return (
      <Shot cam={camAt(f, [[s11, 540, 960, 1], [starts, 540, 600, 1.28]], 40)}><Workshop id="p5t">
        <rect x={140} y={360} width={800} height={540} rx={20} fill="#3A2A22" /><rect x={160} y={380} width={760} height={500} fill="#2E4A3A" />
        <CodeCard x={540} y={560} s={1.4} win zerosLit={lit} />
        <CodeCard x={540} y={760} s={1.0} code="8f3a91c7e2b4" o={0.9} />
        <path d="M770 720 L830 800 M830 720 L770 800" stroke="#E8503A" strokeWidth={12} strokeLinecap="round" />
        <rect x={360} y={1000} width={360} height={30} rx={8} fill="#7A5A3A" /><path d="M540 900 L540 1000" stroke="#7A5A3A" strokeWidth={8} />
      </Workshop></Shot>
    )
  }
  // # one printed card comes out of the slot after "scrambles"; on "new number, new code" each card is replaced by the next (never piled)
  const cards = ['8f3a91c7e2b4', 'c41d0e9a77f2', '5b2e8810d4ac', 'e09f3c6b1a58', '1a7cc4f09e3d', '6d02b9e4c71f']
  const showCard = shot === 'print' ? f >= code10 - 6 : shot === 'tick'
  const which = shot === 'tick' ? (f < newC ? 1 : f < again ? 2 : 2 + Math.floor((f - again) / 5)) % cards.length : 0
  const cardIn = shot === 'print' ? easeInOut(span(f, code10 - 6, code10 + 10)) : 1
  // # hopper: push in as the crate drops; print: tilt down to the card coming out
  const camG = shot === 'hopper' ? camAt(f, [[s10, 540, 900, 1], [s10 + 2, 540, 760, 1.2]], 30) : shot === 'print' ? camAt(f, [[scrambles, 540, 960, 1.15], [code10 - 8, 540, 1200, 1.2]], 24) : { x: 540, y: 960, z: 1 }
  return (
    <Shot cam={camG}><Workshop id={`p5${shot}`}>
      <Machine digits={counterDigits(steps)} crate={crate} turn={turn} />
      {showCard && <CodeCard x={540} y={1300 + cardIn * 220} r={-3} s={1.15} code={cards[which]} />}
    </Workshop></Shot>
  )
}

// ============================================================ museum hall (rich backdrop for the pedestal shots)
const MuseumHall: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <rect width={SW} height={1330} fill="#5A3A4A" />
    <rect x={0} y={0} width={SW} height={160} fill="#4A2E3C" />
    {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><rect x={k * 200 - 20} y={160} width={60} height={1170} fill="#E8DCC8" /><rect x={k * 200 - 34} y={160} width={88} height={40} fill="#F4EAD6" /><rect x={k * 200 - 34} y={1290} width={88} height={40} fill="#F4EAD6" />
      {[0.2, 0.5, 0.8].map((t) => <rect key={t} x={k * 200 - 10} y={160 + 1170 * t} width={40} height={6} fill="#D0C2AA" />)}</g>)}
    {[[90, 420, '#3A6A9A', '#F2D29A'], [690, 420, '#8A3A4A', '#F2B24A']].map(([x, y, a, b], k) => <g key={k}>
      <rect x={x as number} y={y as number} width={300} height={360} rx={6} fill="#C8A060" /><rect x={(x as number) + 16} y={(y as number) + 16} width={268} height={328} fill={a as string} />
      <circle cx={(x as number) + 150} cy={(y as number) + 150} r={60} fill={b as string} /><path d={`M${(x as number) + 16} ${(y as number) + 270} Q${(x as number) + 150} ${(y as number) + 220} ${(x as number) + 284} ${(y as number) + 270} L${(x as number) + 284} ${(y as number) + 344} L${(x as number) + 16} ${(y as number) + 344} Z`} fill="#2A3A2A" opacity={0.6} />
      <LightPool id={`${id}-p${k}`} x={(x as number) + 150} y={(y as number) + 180} rx={220} ry={240} color="#FFE6B0" o={0.25} /></g>)}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#E8E0D4" />
    {Array.from({ length: 5 }, (_, r2) => Array.from({ length: 6 }, (_, c2) => (r2 + c2) % 2 === 0 && <rect key={`${r2}-${c2}`} x={c2 * 180} y={1330 + r2 * 120} width={180} height={120} fill="#C8BCAC" opacity={0.7} />))}
    {[160, 920].map((x) => <g key={x}><rect x={x - 8} y={1420} width={16} height={180} fill="#C8A060" /><circle cx={x} cy={1416} r={18} fill="#E8C070" /></g>)}
    <path d="M160 1450 Q540 1560 920 1450" stroke="#9A2A3A" strokeWidth={18} fill="none" />
    <path d="M540 0 L200 1500 L880 1500 Z" fill="#FFF4D0" opacity={0.08} />
    {children}
    <Grade id={`${id}-g`} tint="#FFD266" tintO={0.05} vig={0.5} />
  </g>
)

// ============================================================ P6 — the winner, new coins, no bank (s14–s15)
const BankClosed: React.FC<{ f: number; shut: number }> = ({ shut }) => (
  // # a grand bank with its steel shutter down, and next door a money-printing press, stopped and dusty
  <g>
    <defs><linearGradient id="bc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6AB8EE" /><stop offset="100%" stopColor="#FFE8C0" /></linearGradient></defs>
    <rect width={SW} height={SH} fill="url(#bc-sky)" />
    <path d="M60 520 L540 300 L1020 520 Z" fill="#E8E2D4" /><rect x={60} y={520} width={960} height={60} fill="#F4F0E6" />
    <text x={540} y={500} textAnchor="middle" fill="#7A7A8A" style={{ font: '400 86px "Bebas Neue"', letterSpacing: 10 }}>BANK</text>
    {[120, 300, 700, 880].map((x) => <g key={x}><rect x={x} y={580} width={80} height={700} fill="#F4F0E6" /><rect x={x - 10} y={580} width={100} height={30} fill="#E0DACC" /><rect x={x - 10} y={1250} width={100} height={30} fill="#E0DACC" /></g>)}
    <rect x={400} y={600} width={280} height={680} fill="#3A3A4A" />
    <rect x={400} y={600} width={280} height={680 * shut} fill="#8A96A0" />
    {Array.from({ length: Math.floor(shut * 17) }, (_, k) => <rect key={k} x={400} y={600 + k * 40} width={280} height={6} fill="#6A7680" />)}
    <rect x={0} y={1280} width={SW} height={50} fill="#D8D0C4" /><rect x={0} y={1330} width={SW} height={SH - 1330} fill="#B8B0A4" />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={0} y={1400 + k * 120} width={SW} height={6} fill="#A8A094" />)}
    <Grade id="bc-g" tint="#FFE0A0" tintO={0.05} vig={0.4} />
  </g>
)
const PrintPress: React.FC<{ f: number }> = () => (
  // # an old money press with a CLOSED sign and cobwebs: nobody prints bitcoin
  <g>
    <rect width={SW} height={1330} fill="#5A4A3A" />
    {Array.from({ length: 7 }, (_, k) => <rect key={k} x={k * 160} y={0} width={8} height={1330} fill="#4A3A2E" />)}
    {/* # framed banknotes on the wall, a hanging lamp, racked paper rolls, floor tiles */}
    {[[90, 200], [350, 160], [610, 200], [870, 170]].map(([x, y], k) => <g key={k}><rect x={x} y={y} width={150} height={100} rx={4} fill="#C8A060" /><rect x={x + 10} y={y + 10} width={130} height={80} fill="#7CC67A" /><circle cx={x + 75} cy={y + 50} r={22} fill="#A8E0A0" /><text x={x + 75} y={y + 60} textAnchor="middle" fill="#2F6B37" style={{ font: '800 26px "Inter"' }}>$</text></g>)}
    <path d="M540 0 L540 300" stroke="#2A2018" strokeWidth={5} /><path d="M440 300 L640 300 L600 370 L480 370 Z" fill="#3A3A44" /><LightPool id="pp-hang" x={540} y={620} rx={460} ry={420} color="#FFE6A0" o={0.4} />
    {[0, 1].map((k) => <g key={k} transform={`translate(${k ? 930 : 40} 900)`}><rect x={0} y={0} width={110} height={430} fill="#5A4030" />{[0, 1, 2].map((j) => <g key={j}><circle cx={55} cy={70 + j * 130} r={48} fill="#F4EEDC" /><circle cx={55} cy={70 + j * 130} r={16} fill="#C8BCA4" /></g>)}</g>)}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#3A2E24" />
    {Array.from({ length: 6 }, (_, r2) => Array.from({ length: 9 }, (_, c2) => (r2 + c2) % 2 === 0 && <rect key={`${r2}-${c2}`} x={c2 * 120} y={1330 + r2 * 100} width={120} height={100} fill="#4A3C30" />))}
    <g transform="translate(540 1330)">
      <rect x={-380} y={-500} width={760} height={500} rx={20} fill="#6A7680" /><rect x={-340} y={-460} width={680} height={140} rx={10} fill="#4A5660" />
      {[-200, 0, 200].map((x) => <circle key={x} cx={x} cy={-390} r={56} fill="#8A96A0" stroke="#3A4650" strokeWidth={10} />)}
      <rect x={-300} y={-260} width={600} height={60} rx={8} fill="#C8D8C0" /><rect x={-280} y={-252} width={180} height={44} rx={4} fill="#7CC67A" /><rect x={-80} y={-252} width={180} height={44} rx={4} fill="#7CC67A" opacity={0.5} />
      <rect x={-200} y={-640} width={400} height={110} rx={14} fill="#E8503A" /><text y={-562} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 86px "Bebas Neue"' }}>CLOSED</text>
      <path d="M-200 -530 L-260 -500 M200 -530 L260 -500" stroke="#3A2A20" strokeWidth={4} />
    </g>
    <path d="M60 60 Q120 120 60 180 M60 60 Q140 80 200 60 M60 60 L160 160" stroke="#C8C0B0" strokeWidth={2} fill="none" opacity={0.6} />
    <LightPool id="pp-l" x={540} y={600} rx={520} ry={500} color="#FFD58A" o={0.3} />
    <Grade id="pp-g" tint="#FFC877" tintO={0.06} vig={0.55} />
  </g>
)
const PzReward: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), winning = c('s14:winning'), saves = c('s14:saves'), reward = c('s14:reward'), brandnew = c('s14:brandnew')
  const s15 = c('s15'), onlyW = c('s15:only'), madeW = c('s15:made'), no = c('s15:no'), prints = c('s15:prints'), computersE = c('s15:computers')
  const shot = cut(f, [[s14, 'win'], [saves, 'shelf'], [reward, 'coins'], [s15, 'only'], [no, 'bank'], [prints, 'press'], [computersE, 'earn']])
  if (shot === 'win') return <Shot cam={camAt(f, [[s14, 540, 960, 1], [winning, 540, 1260, 1.25]], 24)}><Workshop id="p6w"><Machine digits="7731059" crate={1} turn={60} /><CodeCard x={540} y={1300 + on(f, winning - 4, 16) * 220} r={-3} s={1.3} win /></Workshop></Shot>
  if (shot === 'shelf') return <RecordShelf f={f} glow={1 - on(f, saves + 16, 10)} />
  if (shot === 'coins') {
    // # brand-new coins drop from the machine's slot into a jar, a neat growing column
    return (
      <Workshop id="p6c">
        <Machine digits="7731059" crate={0} slot />
        <g transform="translate(540 1720)"><rect x={-120} y={-300} width={240} height={300} rx={36} fill="#BFE8FF" opacity={0.3} stroke="#8AB0C8" strokeWidth={6} />
          <CoinColumn x={0} y={-24} n={span(f, brandnew - 10, brandnew + 40) * 14} w={180} /></g>
        {f >= reward && f < brandnew + 40 && <Coin x={540} y={lerp(1240, 1440, ((f - reward) % 12) / 12)} r={46} />}
      </Workshop>
    )
  }
  if (shot === 'only') {
    // # "the only way new bitcoins are made": one shining new coin on a velvet pedestal under a spotlight
    return (
      <Shot cam={camAt(f, [[s15, 540, 1000, 1], [s15 + 2, 540, 1000, 1.18]], 80)}><MuseumHall id="p6o">
        <rect x={340} y={1200} width={400} height={400} rx={10} fill="#7A2A3A" /><rect x={300} y={1180} width={480} height={40} rx={10} fill="#9A3A4A" />
        <Coin x={540} y={1000} r={150 + on(f, onlyW, 12) * 40} />
        {f >= madeW && Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2, t = on(f, madeW, 14); return <path key={k} d={`M${540 + Math.cos(a) * 220} ${1000 + Math.sin(a) * 220} L${540 + Math.cos(a) * (220 + t * 120)} ${1000 + Math.sin(a) * (220 + t * 120)}`} stroke="#FFE6A0" strokeWidth={10} strokeLinecap="round" opacity={t} /> })}
        <LightPool id="p6o" x={540} y={1000} rx={420} ry={420} color="#FFD266" o={0.5} />
      </MuseumHall></Shot>
    )
  }
  if (shot === 'bank') return <BankClosed f={f} shut={easeInOut(span(f, no - 4, prints))} />
  if (shot === 'press') return <PrintPress f={f} />
  // # "computers earn them by guessing": the four homes again, each computer screen now shows a coin
  return <WorldHomes f={f} lit={1} puzzle={0} />
}

// ============================================================ P7 — Laszlo's trick (s16–s18)
const FewWindows: React.FC<{ f: number; one: number }> = ({ one }) => (
  // # a night town in 2010: almost every window dark — only a few computers glowing; one of them is Laszlo's
  <g>
    <defs><linearGradient id="fw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E1430" /><stop offset="100%" stopColor="#3A2E5A" /></linearGradient></defs>
    <rect width={SW} height={SH} fill="url(#fw-sky)" />
    {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 211) % SW} cy={(k * 97) % 600} r={2} fill="#FFFFFF" opacity={0.6} />)}
    {[[0, 760, 260], [260, 640, 220], [480, 820, 240], [720, 700, 360]].map(([x, top, w], k) => <g key={k}>
      <path d={`M${x} ${top} L${x + w / 2} ${top - 80} L${x + w} ${top} Z`} fill="#2A1E3A" /><rect x={x} y={top} width={w} height={1330 - top} fill="#1E1630" />
      {Array.from({ length: 6 }, (_, j) => { const glow = (k === 1 && j === 2) || (k === 3 && j === 4) || (k === 0 && j === 5); const laszlo = k === 2 && j === 1
        return <g key={j}><rect x={x + 30 + (j % 2) * (w / 2 - 20)} y={top + 60 + Math.floor(j / 2) * 170} width={w / 2 - 60} height={110} fill={laszlo ? (one > 0 ? '#7DFFB8' : '#2A2A40') : glow ? '#5AC0A0' : '#2A2A40'} />
          {laszlo && one > 0 && <LightPool id="fw-l" x={x + 30 + (w / 2 - 60) / 2} y={top + 60 + 170 + 55} rx={160} ry={120} color="#7DFFB8" o={0.6 * one} />}</g> })}</g>)}
    <circle cx={880} cy={260} r={56} fill="#FFF3D0" /><LightPool id="fw-moon" x={880} y={260} rx={220} ry={220} color="#FFF3D0" o={0.25} />
    {[[140, 1330], [980, 1330]].map(([px, py], k) => <g key={k}><path d={`M${px} ${py} Q${px - 10} ${py - 360} ${px + 30} ${py - 640}`} stroke="#0E0C22" strokeWidth={20} fill="none" />
      {[-70, -30, 10, 50, 90, 130].map((a) => <path key={a} d={`M${px + 30} ${py - 640} q${Math.cos((a * Math.PI) / 180) * 110} ${-36 + Math.abs(a - 30)} ${Math.cos((a * Math.PI) / 180) * 200} 60`} stroke="#0E0C22" strokeWidth={15} fill="none" strokeLinecap="round" />)}</g>)}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#14101E" />
    {/* # picket fences and hedges in front of the houses, TV antennas on the roofs */}
    {Array.from({ length: 27 }, (_, k) => <path key={k} d={`M${k * 40 + 10} 1420 L${k * 40 + 10} 1350 L${k * 40 + 20} 1336 L${k * 40 + 30} 1350 L${k * 40 + 30} 1420 Z`} fill="#3A3450" />)}
    <rect x={0} y={1376} width={SW} height={10} fill="#3A3450" />
    {[60, 330, 600, 880].map((x) => <ellipse key={x} cx={x} cy={1410} rx={110} ry={46} fill="#1E2E24" />)}
    {[[130, 680], [370, 560], [600, 740], [900, 620]].map(([x, y], k) => <path key={k} d={`M${x} ${y} L${x} ${y - 90} M${x - 40} ${y - 70} L${x + 40} ${y - 70} M${x - 26} ${y - 50} L${x + 26} ${y - 50}`} stroke="#3A3450" strokeWidth={6} />)}
    <rect x={0} y={1420} width={SW} height={300} fill="#2A2A38" />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 260 - 40} y={1560} width={150} height={14} fill="#C8C0A0" opacity={0.7} />)}
    {[300, 780].map((x) => <g key={x}><rect x={x - 6} y={1080} width={12} height={340} fill="#3A3A48" /><path d={`M${x} 1080 L${x + 60} 1070`} stroke="#3A3A48" strokeWidth={10} /><circle cx={x + 64} cy={1080} r={14} fill="#FFE6A0" />
      <LightPool id={`fw-st${x}`} x={x + 64} y={1300} rx={200} ry={260} color="#FFD58A" o={0.35} /></g>)}
    <g transform="translate(560 1500)"><path d="M-170 0 L-160 -60 Q-130 -110 -60 -110 L70 -110 Q130 -110 160 -60 L170 0 Z" fill="#5A6A8A" /><circle cx={-100} cy={0} r={30} fill="#14141C" /><circle cx={100} cy={0} r={30} fill="#14141C" /></g>
    <Grade id="fw-g" tint="#5A5AC0" tintO={0.06} vig={0.5} />
  </g>
)
const CardHero: React.FC<{ f: number; glow: number }> = ({ glow }) => (
  // # the graphics card itself, big on a desk mat under the lamp: green board, two fans, gold contacts
  <g>
    <rect width={SW} height={SH} fill="#2E5A5A" />
    <Wallpaper w={SW} h={1100} kind="leaf" c="#FFFFFF" o={0.06} />
    <rect x={80} y={160} width={380} height={460} rx={6} fill="#5A3420" /><rect x={100} y={180} width={340} height={420} fill="#1C2456" />
    <circle cx={360} cy={260} r={30} fill="#FFF3D0" /><path d="M100 520 L200 480 L300 500 L440 470 L440 600 L100 600 Z" fill="#1A1636" />
    <SunsetPainting x={600} y={240} id="chp" s={1.3} />
    <rect x={0} y={1100} width={SW} height={820} fill="#8A522A" />
    {[1180, 1360, 1560, 1760].map((y) => <path key={y} d={`M0 ${y} Q270 ${y - 14} 540 ${y} T1080 ${y}`} stroke="#6A3A1A" strokeWidth={5} fill="none" />)}
    <ellipse cx={540} cy={1240} rx={480} ry={170} fill="#2A3A5A" />
    <path d="M60 1560 L80 1500 L120 1500 L130 1560 Z" fill="#C8352B" /><path d="M900 1560 L1040 1500" stroke="#D9473A" strokeWidth={22} strokeLinecap="round" /><path d="M1040 1500 L1070 1488" stroke="#9AA8B4" strokeWidth={8} />
    <rect x={180} y={1580} width={720} height={120} rx={10} fill="#D8CCAE" />{Array.from({ length: 3 }, (_, r2) => Array.from({ length: 14 }, (_, k) => <rect key={`${r2}-${k}`} x={200 + k * 49} y={1596 + r2 * 34} width={40} height={26} rx={4} fill="#C8BB9C" />))}
    <g transform="translate(540 1150) rotate(-4)">
      <rect x={-380} y={-170} width={760} height={340} rx={20} fill="#2E8A4A" /><rect x={-380} y={-170} width={760} height={340} rx={20} fill="none" stroke="#1E5A30" strokeWidth={10} />
      {[-180, 140].map((x) => <g key={x}><circle cx={x} cy={0} r={120} fill="#1A1A20" />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${x} 0 Q${x + 50} -40 ${x + 100} -10 Q${x + 50} 10 ${x} 0`} fill="#3A3A44" transform={`rotate(${k * 51} ${x} 0)`} />)}<circle cx={x} cy={0} r={26} fill="#5A5A66" /></g>)}
      <rect x={-300} y={170} width={560} height={34} fill="#F2B53A" />{Array.from({ length: 28 }, (_, k) => <rect key={k} x={-296 + k * 20} y={172} width={8} height={30} fill="#C8901A" />)}
    </g>
    <LightPool id="ch-l" x={540} y={1100} rx={560} ry={380} color="#FFE6A0" o={0.45} />
    <LightPool id="ch-g" x={540} y={1150} rx={420} ry={220} color="#7DFFB8" o={0.4 * glow} />
    <path d="M940 200 L800 420 L700 400" stroke="#3A3A44" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M640 360 L760 430 L700 470 Z" fill="#3E7A58" />
    <Grade id="chr-g" tint="#FFC877" tintO={0.06} vig={0.5} />
  </g>
)
const Race2: React.FC<{ f: number; t: number; lead?: number }> = ({ t, lead = 0 }) => (
  // # two counters side by side: a normal computer vs the graphics card (about twice as many guesses)
  <g>
    <rect width={SW} height={SH} fill="#1E2A2E" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={80 + k * 40} width={SW} height={2} fill="#2E3A3E" />)}
    <rect x={60} y={60} width={960} height={200} rx={12} fill="#2A3A3E" />
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={90 + k * 118} y={90} width={90} height={140} rx={8} fill={k % 2 ? '#3A4A4E' : '#E6DCC2'} /><circle cx={135 + k * 118} cy={200} r={8} fill={k % 3 ? '#3FD08A' : '#FFB04A'} /></g>)}
    <path d="M0 270 Q270 300 540 280 T1080 290" stroke="#C83A2E" strokeWidth={10} fill="none" /><path d="M0 284 Q270 314 540 294 T1080 304" stroke="#3A78C0" strokeWidth={8} fill="none" />
    {[[0, 'NORMAL', 1.8, '#E6DCC2'], [540, 'GRAPHICS CARD', 3.8, '#2E8A4A']].map(([x, label, rate, col], k) => <g key={k} transform={`translate(${x} 0)`}>
      <rect x={30} y={300} width={480} height={1000} rx={20} fill="#2A3A3E" />
      <rect x={90} y={380} width={360} height={260} rx={16} fill={col as string} />
      <text x={270} y={720} textAnchor="middle" fill="#F4F0E6" style={{ font: '400 56px "Bebas Neue"' }}>{label}</text>
      <rect x={70} y={780} width={400} height={130} rx={14} fill="#0E1418" />
      <text x={270} y={870} textAnchor="middle" fill="#7DFFB8" style={{ font: '700 64px "Courier New"' }}>{String(Math.round(t * (rate as number) * 1000000)).padStart(7, '0')}</text>
      <rect x={70} y={960} width={400} height={50} rx={25} fill="#0E1418" /><rect x={70} y={960} width={400 * Math.min(1, t * (rate as number) / 3.8)} height={50} rx={25} fill="#3FC07A" />
    </g>)}
    {lead > 0 && <LightPool id="r2-lead" x={810} y={800} rx={340} ry={520} color="#7DFFB8" o={0.4 * lead} />}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#14181A" />
    <Grade id="r2-g" tint="#3AE0A0" tintO={0.05} vig={0.5} />
  </g>
)
const ShelfStacks: React.FC<{ f: number; n: number; grow: number }> = ({ n, grow }) => (
  // # each win: a neat stack of 50 coins on Laszlo's bookshelf; "again and again": more stacks join the row
  <g>
    <rect width={SW} height={SH} fill="#2E5A5A" />
    <Wallpaper w={SW} h={SH} kind="leaf" c="#FFFFFF" o={0.06} />
    <rect x={40} y={240} width={1000} height={960} rx={10} fill="#5A3420" /><rect x={60} y={260} width={960} height={920} fill="#3A2216" />
    {[700, 1150].map((y) => <rect key={y} x={60} y={y} width={960} height={30} rx={6} fill="#9A6238" />)}
    {[[80, 0], [120, 1], [150, 2], [930, 3], [966, 4], [1000, 0]].map(([x, k2]) => <g key={x}><rect x={x - 16} y={700 - [180, 150, 200, 170, 190][k2]} width={30} height={[180, 150, 200, 170, 190][k2]} rx={3} fill={['#D9573F', '#4A7AB0', '#E8B84A', '#6A9A5A', '#9A6AB8'][k2]} />
      <rect x={x - 16} y={1150 - [160, 190, 140, 200, 170][k2]} width={30} height={[160, 190, 140, 200, 170][k2]} rx={3} fill={['#3A6A8A', '#E07A4A', '#F0D08A', '#C9B998', '#D9573F'][k2]} /></g>)}
    <g transform="translate(960 430)"><path d="M-40 0 L40 0 L30 -70 L-30 -70 Z" fill="#C2552E" />{[-50, -15, 20, 55].map((rr) => <path key={rr} d="M0 -70 C-26 -170 -6 -230 0 -250 C6 -230 26 -170 0 -70 Z" fill="#3FA06A" transform={`rotate(${rr} 0 -70)`} />)}</g>
    {Array.from({ length: Math.max(1, n) }, (_, k) => { const row = k < 4 ? 0 : 1; const x = 180 + (k % 4) * 240; const y = row === 0 ? 700 : 1150
      const last = k === n - 1
      return <g key={k}><CoinColumn x={x} y={y - 18} n={last ? 4 + grow * 16 : 20} w={140} />
        <g transform={`translate(${x} ${y + 70})`}><rect x={-50} y={-24} width={100} height={48} rx={10} fill="#FFF6E6" /><text y={14} textAnchor="middle" fill="#2A1A10" style={{ font: '900 34px "Inter"' }}>50</text></g></g> })}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#7A4628" />
    <LightPool id="ss-l" x={540} y={800} rx={600} ry={500} color="#FFD58A" o={0.3} />
    <Grade id="ss-g" tint="#FF9E5A" tintO={0.06} vig={0.45} />
  </g>
)
const Dinner: React.FC<{ f: number; bite: number }> = ({ f, bite }) => {
  // # dinner: Laszlo at his kitchen table with the two open pizzas, a slice in hand
  const at = seatAt(540, 1180)
  return (
    <g>
      <rect width={SW} height={1330} fill="#F2D29A" />
      <Wallpaper w={SW} h={1330} kind="diamond" c="#FFFFFF" o={0.2} />
      <SunsetPainting x={420} y={240} id="dn" s={1.1} />
      <rect x={60} y={300} width={260} height={360} rx={8} fill="#FFFFFF" /><rect x={76} y={316} width={228} height={328} fill="#2E2A5E" /><circle cx={240} cy={380} r={22} fill="#FFF3D0" />
      <path d="M840 0 L840 260" stroke="#3A2A20" strokeWidth={4} /><path d="M760 260 L920 260 L880 330 L800 330 Z" fill="#D9A04A" /><LightPool id="dn-l" x={840} y={600} rx={420} ry={420} color="#FFE6A0" o={0.45} />
      <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#B8864E" />
      <Cast who="laszlo" pose={act(f, [[0, POSE_X.sitBiteDown, 'smiling', POSE_X.sitBiteUp, 26]])} at={at} f={f} />
      <rect x={60} y={1180} width={960} height={40} rx={8} fill="#C8352B" />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={60 + k * 80} y={1180} width={40} height={40} fill="#F4F0E6" />)}
      <rect x={60} y={1220} width={960} height={340} fill="#A5683A" />
      <PizzaBox x={260} y={1180} s={0.9} open /><PizzaBox x={820} y={1180} s={0.9} open />
      <Grade id="dn-g" tint="#FFC877" tintO={0.06} vig={0.4} />
    </g>
  )
}
const PzTrick: React.FC<PieceProps> = ({ f, c }) => {
  const s16 = c('s16'), y2010 = c('s16:2010'), and = c('s16:and'), graphics = c('s16:graphics'), which = c('s16:which'), faster = c('s16:faster')
  const s17 = c('s17'), fifty = c('s17:fifty'), won = c('s17:won'), again = c('s17:again')
  const s18 = c('s18'), spent = c('s18:spent')
  const shot = cut(f, [[s16, 'town'], [and, 'grin'], [graphics, 'card'], [which, 'race'], [s17, 'stack'], [won, 'stacks'], [s18, 'idea'], [spent, 'dinner']])
  // # push toward the one window that lights up (Laszlo's)
  if (shot === 'town') return <Shot cam={camAt(f, [[s16, 540, 960, 1], [y2010 - 10, 600, 1040, 1.22]], 40)}><FewWindows f={f} one={on(f, y2010 - 10, 12)} /></Shot>
  const deskTop = 1200, at = seatAt(430, deskTop)
  if (shot === 'idea') {
    // # his idea, at the kitchen table: he looks at his coins, then at the pizza menu on the fridge — and grins
    const atK = seatAt(540, 1180)
    return (
      <Shot cam={camAt(f, [[s18, 540, 960, 1], [s18 + 4, 560, 1000, 1.15]], 50)}>
        <rect width={SW} height={1330} fill="#F2D29A" />
        <Wallpaper w={SW} h={1330} kind="diamond" c="#FFFFFF" o={0.2} />
        <SunsetPainting x={420} y={240} id="ki" s={1.1} />
        <g><rect x={760} y={360} width={260} height={940} rx={20} fill="#F4F4F0" /><rect x={760} y={760} width={260} height={10} fill="#D8D8D0" /><rect x={990} y={460} width={12} height={180} rx={6} fill="#B8B8B0" /><rect x={990} y={860} width={12} height={240} rx={6} fill="#B8B8B0" />
          <g transform="rotate(-4 860 560)"><rect x={800} y={480} width={130} height={170} fill="#FFFFFF" /><rect x={800} y={480} width={130} height={36} fill="#C8352B" /><path d="M865 540 L895 610 Q865 620 835 610 Z" fill="#F2B24A" /><circle cx={865} cy={580} r={6} fill="#D9473A" /></g></g>
        <rect x={60} y={300} width={260} height={360} rx={8} fill="#FFFFFF" /><rect x={76} y={316} width={228} height={328} fill="#2E2A5E" /><circle cx={240} cy={380} r={22} fill="#FFF3D0" />
        <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#B8864E" />
        <Cast who="laszlo" pose={act(f, [[s18, seated('think'), 'thinking'], [s18 + 22, seated('point'), 'smiling']])} at={atK} f={f} />
        <rect x={60} y={1180} width={960} height={40} rx={8} fill="#C8352B" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={60 + k * 80} y={1180} width={40} height={40} fill="#F4F0E6" />)}
        <rect x={60} y={1220} width={960} height={340} fill="#A5683A" />
        <CoinColumn x={300} y={1170} n={18} w={140} />
        <Grade id="ki-g" tint="#FFC877" tintO={0.06} vig={0.4} />
      </Shot>
    )
  }
  if (shot === 'grin') {
    // # Laszlo grins — he has a trick (a graphics card box on the desk); later, the idea: spend them
    return (
      <Shot cam={camAt(f, [[and, 540, 960, 1.1], [and + 6, 520, 1000, 1.22]], 30)}>
        <DenWall id={`p7${shot}`} sky="night" />
        <DenChair x={at.x} />
        {/* # he holds the graphics card up in his hand with a sly grin */}
        <Cast who="laszlo" pose={act(f, [[and, 'typeSit', 'neutral'], [and + 6, seated('present', { head: -4 }), 'smug']])} at={at} f={f} />
        <DenDesk screen={<ForumPost amt={0} pz={0} />} />
        {f >= and + 6 && (() => { const h = handOf(seated('present'), at); return <g transform={`translate(${h.x + 20} ${h.y - 50}) rotate(-12) scale(${on(f, and + 6, 8)})`}>
          <rect x={-110} y={-50} width={220} height={100} rx={8} fill="#2E8A4A" /><rect x={-110} y={-50} width={220} height={16} fill="#1E5A30" />
          <circle cx={-46} cy={4} r={30} fill="#1A1A20" /><circle cx={46} cy={4} r={30} fill="#1A1A20" /><rect x={-80} y={50} width={160} height={14} fill="#F2B53A" /></g> })()}
      </Shot>
    )
  }
  if (shot === 'card') return <Shot cam={camAt(f, [[graphics, 540, 1100, 1], [graphics + 2, 540, 1150, 1.15]], 40)}><CardHero f={f} glow={on(f, graphics + 6, 12)} /></Shot>
  if (shot === 'race') return <Race2 f={f} t={span(f, which, s17)} lead={on(f, faster, 10)} />
  if (shot === 'stack') return <ShelfStacks f={f} n={1} grow={span(f, fifty - 6, fifty + 16)} />
  // # pan along the row as more stacks join
  if (shot === 'stacks') return <Shot cam={camAt(f, [[won, 420, 800, 1.2], [won + 4, 700, 1000, 1.2]], 50)}><ShelfStacks f={f} n={1 + Math.min(7, Math.floor(span(f, won, again + 20) * 7))} grow={1} /></Shot>
  return <Shot cam={camAt(f, [[spent, 540, 960, 1], [spent + 2, 540, 1000, 1.12]], 40)}><Dinner f={f} bite={on(f, spent + 10, 12)} /></Shot>
}

// ============================================================ P8 — today, no regret, your choice (s19–s21)
const Shrink: React.FC<{ f: number; t: number }> = ({ t }) => {
  // # one coin on a museum pedestal shrinks: 50 → 25 → 12.5 → 6.25 → 3.125 (the reward halves over the years)
  const vals = ['50', '25', '12.5', '6.25', '3.125']
  const k = Math.min(4, Math.floor(t * 5)), r = 230 * Math.pow(0.72, k)
  return (
    <MuseumHall id="sh">
      <rect x={340} y={1220} width={400} height={380} rx={10} fill="#5A4A6A" /><rect x={300} y={1200} width={480} height={40} rx={10} fill="#7A6A8A" />
      {/* # the earlier, bigger rewards stand in a neat row on a low shelf behind, so the shrink reads at a glance */}
      {vals.slice(0, k).map((v, j) => <Coin key={v} x={160 + j * 110} y={1120} r={46 * Math.pow(0.85, j)} label={v} o={0.85} />)}
      <Coin x={540} y={1200 - r - 10} r={r} label={vals[k]} />
      <LightPool id="sh-l" x={540} y={1000} rx={420} ry={420} color="#FFD266" o={0.45} />
    </MuseumHall>
  )
}
// # a giant mining warehouse in true perspective: a long aisle between tall racks of mining machines (each with a fan and
// # status lights), cable trays and strip lights overhead, giant exhaust fans glowing at the far end, a polished floor
const WH_F = 900, WH_VX = 540, WH_VY = 760, CAM_H = 1.7
const whp = (X: number, Y: number, Z: number): [number, number] => [WH_VX + (X * WH_F) / Z, WH_VY + ((Y - (-CAM_H)) * WH_F) / Z - 0]
// # helper: polygon from world points
const whPoly = (pts: [number, number, number][]) => pts.map(([X, Y, Z]) => whp(X, Y, Z).join(',')).join(' ')
const Warehouse: React.FC<{ f: number; z: number }> = ({ z }) => {
  const AX = 1.6                 // # half-width of the aisle (rack faces at x = ±AX)
  const D = 1.4                  // # rack depth
  const TOP = -1.7 - 2.2         // # rack top height (y up is negative; floor at y = -CAM_H… see whp: floor Y = 0 → screen below horizon)
  const zs = Array.from({ length: 15 }, (_, k) => 2.2 + k * 2.0)   // # rack segment starts, near → far
  const Y0 = 0, Y1 = -3.4        // # floor (0) and rack top (-3.4); camera at 1.7 m
  const rows = 5
  return (
    <g>
      <defs>
        <linearGradient id="wh-ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E1420" /><stop offset="100%" stopColor="#1E2A3C" /></linearGradient>
        <linearGradient id="wh-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A4658" /><stop offset="100%" stopColor="#1E2632" /></linearGradient>
      </defs>
      {/* # ceiling and floor planes */}
      <rect width={SW} height={WH_VY} fill="url(#wh-ceil)" />
      <rect y={WH_VY} width={SW} height={SH - WH_VY} fill="url(#wh-floor)" />
      {/* # end wall far away with three giant exhaust fans glowing cool blue */}
      {(() => { const zE = 32, [x0, y0] = whp(-AX - D, Y1 - 1.2, zE), [x1, y1] = whp(AX + D, Y0, zE)
        return <g><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#243246" />
          {[-1, 0, 1].map((k) => { const [cx, cy] = whp(k * 1.1, -2.6, zE + 0.01); const r = (0.45 * WH_F) / zE
            return <g key={k}><circle cx={cx} cy={cy} r={r * 1.15} fill="#16202E" /><circle cx={cx} cy={cy} r={r} fill="#5AC0FF" opacity={0.35} />
              {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${cx} ${cy} q${r * 0.5} ${-r * 0.2} ${r * 0.9} ${r * 0.1}`} stroke="#1A2636" strokeWidth={Math.max(2, r * 0.18)} fill="none" transform={`rotate(${j * 60} ${cx} ${cy})`} />)}</g> })}
          <LightPool id="wh-end" x={(x0 + x1) / 2} y={(y0 + y1) / 2} rx={(x1 - x0)} ry={(y1 - y0)} color="#7ACFFF" o={0.5} /></g> })()}
      {/* # ceiling strip lights + cable trays above each rack row */}
      {zs.map((zz, k) => { const [a1, b1] = whp(-0.5, Y1 - 1.3, zz + 1), [a2] = whp(0.5, Y1 - 1.3, zz + 1)
        return <rect key={`l${k}`} x={a1} y={b1 - Math.max(2, 18 / (zz / 3))} width={a2 - a1} height={Math.max(3, 30 / (zz / 3))} rx={4} fill="#EAF6FF" opacity={0.95 - k * 0.04} /> })}
      {[-1, 1].map((sd) => <polygon key={`t${sd}`} points={whPoly([[sd * AX, Y1 - 0.5, 2.2], [sd * (AX + 0.8), Y1 - 0.5, 2.2], [sd * (AX + 0.8), Y1 - 0.5, 32], [sd * AX, Y1 - 0.5, 32]])} fill="#2E3A4E" />)}
      {[-1, 1].map((sd) => [0.15, 0.35, 0.55].map((o) => <polyline key={`c${sd}${o}`} points={whPoly([[sd * (AX + o), Y1 - 0.48, 2.2], [sd * (AX + o), Y1 - 0.48, 32]])} stroke={o === 0.35 ? '#C83A2E' : '#3A78C0'} strokeWidth={4} fill="none" />))}
      {/* # floor: polished panels, two yellow aisle lines, soft reflections of the strip lights */}
      {Array.from({ length: 16 }, (_, k) => <polyline key={`fz${k}`} points={whPoly([[-AX - D, Y0, 2 + k * 2], [AX + D, Y0, 2 + k * 2]])} stroke="#2A3444" strokeWidth={3} fill="none" />)}
      {[-AX + 0.15, AX - 0.15].map((x) => <polyline key={`y${x}`} points={whPoly([[x, Y0, 2], [x, Y0, 32]])} stroke="#E8C040" strokeWidth={6} fill="none" />)}
      {zs.map((zz, k) => { const [rx, ry] = whp(0, Y0, zz + 1); return <ellipse key={`r${k}`} cx={rx} cy={ry} rx={Math.max(6, 160 / (zz / 2.2))} ry={Math.max(2, 14 / (zz / 2.2))} fill="#EAF6FF" opacity={0.12} /> })}
      {/* # the two rack walls: far segments first so near ones overlap them; every machine has a fan and two lights */}
      {[...zs].reverse().map((zz, idx) => {
        const k = zs.length - 1 - idx
        return <g key={`seg${k}`}>{[-1, 1].map((sd) => {
          const X = sd * AX, z1 = zz + 1.85
          // # rack frame (front face toward the aisle) + the side end
          return <g key={sd}>
            <polygon points={whPoly([[X, Y1, zz], [X, Y1, z1], [X, Y0, z1], [X, Y0, zz]])} fill={k % 2 ? '#3A4456' : '#424D60'} />
            <polygon points={whPoly([[X, Y1, zz], [X + sd * D, Y1, zz], [X + sd * D, Y0, zz], [X, Y0, zz]])} fill="#2A3242" />
            {Array.from({ length: rows }, (_, r) => {
              const ya = Y1 + 0.12 + r * ((Y0 - Y1 - 0.2) / rows), yb = ya + ((Y0 - Y1 - 0.2) / rows) - 0.1
              return [0, 1, 2].map((u) => {
                const za = zz + 0.08 + u * 0.6, zb = za + 0.52
                const [fx, fy] = whp(X, (ya + yb) / 2, (za + zb) / 2)
                const fr = (0.17 * WH_F) / ((za + zb) / 2)
                const lit = (k + r + u) % 4 !== 0
                return <g key={`${r}-${u}`}>
                  <polygon points={whPoly([[X, ya, za], [X, ya, zb], [X, yb, zb], [X, yb, za]])} fill="#1E2634" />
                  <ellipse cx={fx} cy={fy} rx={fr * 0.55} ry={fr} fill="#2E3A4C" />
                  <ellipse cx={fx} cy={fy} rx={fr * 0.2} ry={fr * 0.36} fill="#4A5A70" />
                  {(() => { const [lx, ly] = whp(X, ya + 0.06, zb - 0.08); return <g><circle cx={lx} cy={ly} r={Math.max(1.5, fr * 0.14)} fill={lit ? '#3FE08A' : '#FFB04A'} />
                    {lit && k < 6 && <circle cx={lx} cy={ly} r={Math.max(4, fr * 0.4)} fill="#3FE08A" opacity={0.25} />}</g> })()}
                </g>
              })
            })}
          </g>
        })}</g>
      })}
      {/* # cool haze down the aisle */}
      <LightPool id="wh-haze" x={WH_VX} y={WH_VY} rx={420} ry={520} color="#9AD8FF" o={0.12 + z * 0.06} />
      <Grade id="wh2-g" tint="#5AC0FF" tintO={0.06} vig={0.5} />
    </g>
  )
}
// # the last line: a big brass balance scale on Laszlo's desk at sunset — two pizza boxes on one pan, a tall neat stack of
// # gold coins on the other. On "traded" the beam swings (weighing it up), and it settles level on "pizzas": the viewer decides
const Choice: React.FC<{ f: number; tilt: number; glowL: number; glowR: number }> = ({ tilt, glowL, glowR }) => {
  const cx = 540, pivotY = 930, half = 330
  const ang = tilt * 9                           // # beam angle in degrees (+ = coin side down)
  const rad = (ang * Math.PI) / 180
  const L = { x: cx - Math.cos(rad) * half, y: pivotY - Math.sin(rad) * half }
  const R = { x: cx + Math.cos(rad) * half, y: pivotY + Math.sin(rad) * half }
  const PAN = 300                                // # chain length down to each pan
  return (
    <g>
      <DenWall id="ce" sky="evening" />
      <rect x={0} y={1300} width={SW} height={30} fill="#5A3420" />
      {/* # the desk top fills the bottom, wood grain, a mug and the CRT edge at the right */}
      <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#A5683A" />
      <rect x={0} y={1330} width={SW} height={40} fill="#B9763F" />
      {[1430, 1560, 1700, 1840].map((y) => <path key={y} d={`M0 ${y} Q270 ${y - 14} 540 ${y} T1080 ${y}`} stroke="#8A522A" strokeWidth={5} fill="none" />)}
      <LightPool id="ce-sun" x={300} y={500} rx={700} ry={700} color="#FFC877" o={0.3} />
      {/* # the scale: a turned wooden base, a brass column, the beam, two chains + pans */}
      <ellipse cx={cx} cy={1380} rx={210} ry={34} fill="#5A3420" /><rect x={cx - 170} y={1330} width={340} height={50} rx={14} fill="#7A4A2C" />
      <path d={`M${cx - 26} 1330 L${cx - 16} ${pivotY + 20} L${cx + 16} ${pivotY + 20} L${cx + 26} 1330 Z`} fill="#D9A04A" />
      <rect x={cx - 34} y={1300} width={68} height={30} rx={8} fill="#C8901A" />
      <path d={`M${L.x} ${L.y} L${R.x} ${R.y}`} stroke="#C8901A" strokeWidth={22} strokeLinecap="round" />
      <path d={`M${L.x} ${L.y} L${R.x} ${R.y}`} stroke="#F4C870" strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={pivotY} r={30} fill="#F4C870" stroke="#C8901A" strokeWidth={8} />
      <path d={`M${cx} ${pivotY - 30} L${cx - 14} ${pivotY - 90} L${cx + 14} ${pivotY - 90} Z`} fill="#C8901A" />
      {[L, R].map((p, k) => <g key={k}>
        <path d={`M${p.x} ${p.y} L${p.x - 150} ${p.y + PAN} M${p.x} ${p.y} L${p.x + 150} ${p.y + PAN}`} stroke="#B88A2A" strokeWidth={5} />
        <path d={`M${p.x - 190} ${p.y + PAN} Q${p.x} ${p.y + PAN + 90} ${p.x + 190} ${p.y + PAN} Z`} fill="#D9A04A" stroke="#C8901A" strokeWidth={6} />
        <circle cx={p.x} cy={p.y} r={12} fill="#F4C870" />
      </g>)}
      {/* # left pan: two pizza boxes, steam rising; right pan: a tall neat stack of coins */}
      <g transform={`translate(${L.x} ${L.y + PAN - 6})`}>
        {glowL > 0 && <LightPool id="ce-gl" x={0} y={-120} rx={300} ry={260} color="#FFE6A0" o={0.5 * glowL} />}
        <g transform="scale(0.9)"><PizzaBox x={0} y={0} /><PizzaBox x={0} y={-46} /></g>
        <path d="M-50 -120 q-12 -36 6 -66 q14 -24 2 -52 M40 -120 q12 -32 -4 -60" stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.5} strokeLinecap="round" />
      </g>
      <g transform={`translate(${R.x} ${R.y + PAN - 6})`}>
        {glowR > 0 && <LightPool id="ce-gr" x={0} y={-200} rx={300} ry={360} color="#FFD266" o={0.5 * glowR} />}
        <CoinColumn x={0} y={-10} n={20} w={190} />
      </g>
      <Grade id="ce-g" tint="#FFB86B" tintO={0.08} vig={0.45} />
    </g>
  )
}
const PzToday: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), b3125 = c('s19:3125'), guessingT = c('s19:guessing'), warehouses = c('s19:warehouses')
  const s20 = c('s20'), regret = c('s20:regret'), s21 = c('s21'), laszlo = c('s21:laszlo'), traded = c('s21:traded'), pizzas = c('s21:pizzas')
  const shot = cut(f, [[s19, 'shrink'], [guessingT, 'warehouse'], [s20, 'porch'], [s21, 'choice']])
  if (shot === 'shrink') return <Shot cam={camAt(f, [[s19, 540, 1000, 1], [s19 + 2, 540, 1080, 1.2]], Math.max(30, b3125 - s19))}><Shrink f={f} t={span(f, s19, b3125 + 10)} /></Shot>
  if (shot === 'warehouse') {
    // # a slow push down the aisle: the scale of today's guessing (camera moves because the size is the point)
    const cam = camAt(f, [[guessingT, 540, 960, 1], [warehouses, 540, 900, 1.2]], 60)
    return <Shot cam={cam}><Warehouse f={f} z={span(f, guessingT, warehouses + 30)} /></Shot>
  }
  if (shot === 'porch') {
    // # Laszlo today, relaxed on his porch at sunset with a slice — no regret
    return (
      <Shot cam={camAt(f, [[s20, 540, 960, 1], [s20 + 2, 540, 1000, 1.15]], 40)}><Porch id="p8po">
        <Cast who="laszlo" pose={act(f, [[s20, pose('hold', 'smiling')], [regret - 6, 'shrug', 'smiling']])} at={P(540)} f={f} />
        {/* # a pizza slice in his hand */}
        {(() => { const h = handOf(f < regret - 6 ? getPose('hold') : getPose('shrug'), P(540)); return <path d={`M${h.x - 6} ${h.y - 10} L${h.x + 50} ${h.y - 40} L${h.x + 40} ${h.y + 24} Z`} fill="#F2B24A" stroke="#C8901A" strokeWidth={4} /> })()}
      </Porch></Shot>
    )
  }
  // # the beam rests level, swings coin-side down on "traded", back to the pizza side on "bitcoins", and settles level on "pizzas"
  const btc21 = c('s21:bitcoins')
  const tilt = f < traded ? 0 : f < btc21 ? Math.sin(span(f, traded, btc21) * Math.PI * 0.5) : f < pizzas ? 1 - 2 * span(f, btc21, pizzas) : -1 * (1 - easeInOut(span(f, pizzas, pizzas + 30)))
  return <Shot cam={camAt(f, [[s21, 540, 960, 1], [s21 + 2, 540, 1000, 1.12]], 120)}><Choice f={f} tilt={tilt} glowL={on(f, pizzas, 10)} glowR={on(f, traded, 10) * (1 - on(f, btc21 + 10, 10))} /></Shot>
}

export const PIZZA5 = [
  makePiece('pz5-post', 'Pizza v5 (normal style, new characters): night Florida street outside Laszlo\'s stucco house; Laszlo at his den desk at night, types; the CRT fills the frame as the offer appears (10,000 BTC, a pizza); morning then evening light, the calendar ticks 18 to 21, 0 replies, Laszlo slumps', {
    canvas: 'tall', mood: 'dark', Component: PzPost,
    beats: [...beat('s1', ['', '18th', '2010', 'programmer', 'posted', 'forum', 'pay', 'ten', 'pizzas']), ...beat('s2', ['', 'nobody'])],
    scenes: [
      { at: 's1', name: 'desk calendar close-up', drawn: ['flip calendar MAY 18', '2010 strip', 'wooden stand', 'blurred den', 'glowing monitor', 'pen', 'sticky note'] },
      { at: 's1:programmer', name: "Laszlo's den at night", drawn: ['window with palm and moon', 'MAY 2010 calendar', 'sunset painting', 'bookshelf', 'desk', 'CRT', 'lamp', 'Laszlo'] },
      { at: 's1:pay', name: 'the CRT close-up', drawn: ['CRT', 'forum post', '10,000 BTC', 'pizza drawing'] },
      { at: 's2', name: 'living room couch', drawn: ['sofa', 'side lamp', 'window', 'wall calendar 18-21', 'laptop with 0 replies', 'plant', 'Laszlo'] },
    ], sfx: [] }),
  makePiece('pz5-deal', 'Pizza v5: a sunny California bedroom (surfboard, poster, string lights, laptop with the offer), the teen grins and phones; a pizza shop with a glowing brick oven, two boxes slide onto the counter; the delivery car drives a sunset Florida road; the driver hands the boxes to Laszlo at his porch; the teen\'s laptop shows +10,000 BTC and he cheers; the kitchen table with two open pizzas and a $41 tag', {
    canvas: 'tall', mood: 'light', Component: PzDeal,
    beats: [...beat('s3', ['', 'paid', 'papa', 'had', 'door']), ...beat('s4', ['', 'got', 'bitcoins', 'time', 'fortyone'])],
    scenes: [
      { at: 's3', name: 'California bedroom', drawn: ['sunny window with hills', 'surfboard', 'band poster', 'string lights', 'laptop', 'teen'] },
      { at: 's3:papa', name: 'pizza shop', drawn: ['brick oven with fire', 'menu board', 'counter', 'two pizza boxes'] },
      { at: 's3:had', name: 'sunset road', drawn: ['palms', 'sun', 'delivery car', 'roof sign', 'road'] },
      { at: 's3:door', name: 'porch at sunset', drawn: ['stucco house', 'open door', 'porch light', 'driver', 'Laszlo', 'pizza boxes'] },
      { at: 's4:time', name: 'kitchen table', drawn: ['two open pizzas', '$41 tag', 'window', 'sunset painting'] },
    ], sfx: [['s3:door', 'chime', 0.45]] }),
  makePiece('pz5-value', 'Pizza v5: today — a modern city at night through tall glass, one neat column of gold coins rises to the ceiling; Laszlo looks at his 10,000 BTC wallet, thinking; his beige PC tower lights up and coins drop into a glass jar one by one', {
    canvas: 'tall', mood: 'dark', Component: PzValue,
    beats: [...beat('s5', ['', 'hundreds']), ...beat('s6', ['', 'man', 'spare']), ...beat('s7', ['', 'computer'])],
    scenes: [
      { at: 's5', name: 'city at night, coin column', drawn: ['skyscrapers with lit windows', 'glass wall', 'plinth', 'coin column'] },
      { at: 's6', name: 'den, wallet on screen', drawn: ['CRT with 10,000 BTC', 'desk', 'calendar', 'thinking Laszlo'] },
      { at: 's7', name: 'the PC tower', drawn: ['beige PC tower', 'power LED', 'drive bays', 'glass jar', 'coins'] },
    ], sfx: [] }),
  makePiece('pz5-batch', 'Pizza v5: a sorting room with a world map and a clock — payment slips slide down chutes into one wooden crate, its lid shuts and reads BLOCK; a library shelf of sealed crates with one empty slot; four homes around the world each with a computer and a puzzle; a chessboard and crossword crossed out; a big number dial spins', {
    canvas: 'tall', mood: 'light', Component: PzBatch,
    beats: [...beat('s8', ['', 'minutes', 'payments', 'packed', 'block']), ...beat('s9', ['', 'computers', 'puzzle', 'not', 'clever', 'guessing'])],
    scenes: [
      { at: 's8', name: 'sorting room', drawn: ['world map', 'wall clock', 'chutes', 'payment slips', 'wooden crate', 'BLOCK lid'] },
      { at: 's9', name: 'the record shelf', drawn: ['library shelves', 'sealed crates', 'empty slot', 'hanging lamps'] },
      { at: 's9:computers', name: 'four homes, four computers', drawn: ['four windows', 'four skies', 'four desks', 'four computers', 'puzzle icons'] },
      { at: 's9:not', name: 'not a clever puzzle', drawn: ['chessboard', 'crossword', 'red crosses'] },
      { at: 's9:guessing', name: 'the number dial', drawn: ['big dial', 'digits', 'pointer', 'spotlight'] },
    ], sfx: [] }),
  makePiece('pz5-guess', 'Pizza v5: the guessing machine in a tidy workshop — the crate drops into the hopper, close on the counter as a number is added, gears turn and a code card prints; the gold target card with zeros lighting one by one beside a wrong card; a chalkboard of maths crossed out; new number, new code, again and again; Laszlo watches his own guess counter race at night', {
    canvas: 'tall', mood: 'light', Component: PzGuess,
    beats: [...beat('s10', ['', 'adds', 'scrambles', 'code']), ...beat('s11', ['', 'starts', 'zeros']), ...beat('s12', ['', 'out', 'guess', 'new', 'new#2', 'again']), ...beat('s13', ['', 'millions'])],
    scenes: [
      { at: 's10', name: 'workshop machine', drawn: ['pegboard tools', 'strip light', 'crate of slips', 'brass hopper', 'counter', 'gears', 'slot'] },
      { at: 's11', name: 'the target', drawn: ['gold target card', 'zeros', 'wrong card', 'board'] },
      { at: 's12', name: 'chalkboard', drawn: ['chalkboard', 'maths', 'red cross', 'chalk tray'] },
      { at: 's12:guess', name: 'guessing', drawn: ['machine', 'counter', 'code card', 'gears'] },
      { at: 's13', name: "Laszlo's den, counter racing", drawn: ['CRT with guess counter', 'desk', 'Laszlo', 'night window'] },
    ], sfx: [] }),
  makePiece('pz5-reward', 'Pizza v5: the gold winning card pops out; the crate slides into the empty slot on the record shelf; new coins drop into a jar; one new coin on a velvet pedestal; a bank shutter slams down; an old money press with a CLOSED sign; the four homes again', {
    canvas: 'tall', mood: 'light', Component: PzReward,
    beats: [...beat('s14', ['', 'winning', 'saves', 'reward', 'brandnew']), ...beat('s15', ['', 'only', 'made', 'no', 'prints', 'computers'])],
    scenes: [
      { at: 's14', name: 'the winning card', drawn: ['machine', 'gold card with zeros', 'workshop'] },
      { at: 's14:saves', name: 'record shelf', drawn: ['shelves', 'crates', 'slot filled'] },
      { at: 's14:reward', name: 'new coins', drawn: ['machine', 'falling coin', 'glass jar', 'coin column'] },
      { at: 's15', name: 'coin on a pedestal', drawn: ['velvet pedestal', 'spotlight', 'big coin'] },
      { at: 's15:no', name: 'closed bank', drawn: ['bank columns', 'pediment', 'steel shutter', 'pavement'] },
      { at: 's15:prints', name: 'stopped money press', drawn: ['printing press', 'rollers', 'CLOSED sign', 'cobweb'] },
    ], sfx: [['s14:winning', 'ding', 0.45]] }),
  makePiece('pz5-trick', 'Pizza v5: a 2010 night town with almost every window dark, Laszlo\'s lights up green; Laszlo grins with a graphics card box; the graphics card big under the lamp; two counters, normal vs graphics card; a neat stack of 50 coins on his shelf, then a row of stacks; his idea; dinner at his kitchen table with the two pizzas', {
    canvas: 'tall', mood: 'dark', Component: PzTrick,
    beats: [...beat('s16', ['', '2010', 'and', 'graphics', 'which', 'faster']), ...beat('s17', ['', 'fifty', 'won', 'again']), ...beat('s18', ['', 'spent'])],
    scenes: [
      { at: 's16', name: 'dark town, few lit windows', drawn: ['houses', 'dark windows', 'few glowing windows', 'stars'] },
      { at: 's16:and', name: 'den, grinning Laszlo', drawn: ['desk', 'CRT', 'graphics card box', 'Laszlo'] },
      { at: 's16:graphics', name: 'the graphics card', drawn: ['graphics card', 'fans', 'gold contacts', 'desk mat', 'lamp'] },
      { at: 's16:which', name: 'normal vs graphics card', drawn: ['two panels', 'two counters', 'progress bars'] },
      { at: 's17', name: 'coin stacks on the shelf', drawn: ['bookshelf', 'coin stacks', '50 tags'] },
      { at: 's18', name: 'kitchen, the idea', drawn: ['kitchen table', 'fridge with pizza menu', 'coin stack', 'Laszlo'] },
      { at: 's18:spent', name: 'dinner', drawn: ['kitchen table', 'checked cloth', 'two open pizzas', 'pendant lamp', 'Laszlo'] },
    ], sfx: [['s17:fifty', 'coin', 0.5]] }),
  makePiece('pz5-today', 'Pizza v5: a coin on a museum pedestal shrinks 50 to 3.125; a slow push down the aisle of a giant warehouse of mining machines; Laszlo on his porch at sunset, no regret; split frame: two pizza boxes vs a tall tower of coins', {
    canvas: 'tall', mood: 'dark', Component: PzToday,
    beats: [...beat('s19', ['', '3125', 'guessing', 'warehouses']), ...beat('s20', ['', 'regret']), ...beat('s21', ['', 'laszlo', 'traded', 'bitcoins', 'pizzas'])],
    scenes: [
      { at: 's19', name: 'shrinking coin', drawn: ['pedestal', 'spotlight', 'coin', 'value label'] },
      { at: 's19:guessing', name: 'mining warehouse', drawn: ['racks of mining machines with fans', 'strip lights', 'cable trays', 'exhaust fans', 'polished aisle'] },
      { at: 's20', name: 'porch at sunset', drawn: ['house', 'open door', 'porch light', 'palms', 'Laszlo'] },
      { at: 's21', name: 'the balance scale', drawn: ['den at sunset', 'brass balance scale', 'two pizza boxes', 'coin stack', 'desk'] },
    ], sfx: [] }),
]
