// ============================================================
// STORY SHORT — "Why the Buffet Manager Smiles When You Walk In", parts 6–9
// (s22 → cta): the calm kitchen, bulk buying, the room + the 1-in-20 twist,
// and the ending (one dark beat, then the loop back to the entrance).
// Same rules as storybuffet.tsx / storybuffet2.tsx.
// ============================================================
import React from 'react'
import { on, span, easeOut, easeInOut, lerp, clamp01 } from '../kit'
import { getPose } from '../../rig/pose'
import { makePiece, type PieceProps } from '../registry'
import {
  act, BigHand, camAt, Cast, Chair, Cone, Crowd, Cup, cut, Diner, DinerTable, FLOOR, Grade, handOf, Frame, Planks, Wallpaper, HERO_S, LightPool, pileN, Pill, Plate, POSE_X, Rays, seatAt, Shot, Soft, Steam, SW, SH, Tag, walking, type FoodKind,
} from '../story/kit'
// # owner 2026-12-01: polished real-looking buffet food (bfood.tsx) instead of the kit's simple shapes
import { Food, Pile } from './bfood'
import { HandsPlate, HERO, LINE_HERO, LineSet, Money, Palm, Pendant, Tiles, Wainscot, Wall } from './storybuffet'

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))

// ------------------------------------------------------------ sets
// # the buffet kitchen: tangerine tiles, steel, a heat lamp, giant hotel pans on a rack
const KITCHEN_TOP = 1250
const BuffetKitchen: React.FC<{ id: string; f: number; trays?: number; steamAt?: number }> = ({ id, f, trays = 4, steamAt }) => (
  <g>
    <rect width={SW} height={SH} fill="#FF9E50" />
    {Array.from({ length: 14 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}-${c}`} x={c * 124 + 4} y={r * 96 + 4} width={116} height={88} rx={6} fill="#FFB774" />))}
    <Rays id={id} x={-60} y={200} angle={-30} n={4} color="#FFF4D0" o={0.2} />
    {/* # extractor hood + heat lamp over the range */}
    <path d="M80 360 L620 360 L560 520 L140 520 Z" fill="#C9D3DE" /><rect x={140} y={520} width={420} height={20} fill="#AEB9C6" />
    <Cone id={`${id}-h`} x={350} y0={540} y1={KITCHEN_TOP} w0={380} w1={620} color="#FFE2A8" o={0.32} />
    {/* # rack of huge trays on the right */}
    <rect x={700} y={520} width={16} height={1040} fill="#8A96A6" /><rect x={1020} y={520} width={16} height={1040} fill="#8A96A6" />
    {Array.from({ length: trays }, (_, k) => <g key={k}><rect x={700} y={620 + k * 150} width={336} height={14} fill="#AEB9C6" />
      <rect x={712} y={560 + k * 150} width={312} height={60} rx={8} fill="#DDE6EE" />
      {[0, 1, 2].map((i) => <Food key={i} kind={(['chicken', 'pasta', 'rice', 'potato'] as FoodKind[])[k % 4]} x={770 + i * 100} y={604 + k * 150} s={0.9} />)}</g>)}
    {/* # the range + one giant pot */}
    <rect x={0} y={KITCHEN_TOP} width={680} height={36} fill="#DDE6EE" /><rect x={0} y={KITCHEN_TOP + 36} width={680} height={SH} fill="#7E8C9C" />
    <rect x={160} y={KITCHEN_TOP - 200} width={300} height={200} rx={20} fill="#AEB9C6" /><rect x={140} y={KITCHEN_TOP - 220} width={340} height={30} rx={12} fill="#C9D3DE" />
    {steamAt !== undefined && <><Steam f={f} at={steamAt} x={260} y={KITCHEN_TOP - 240} s={1.4} /><Steam f={f} at={steamAt + 14} x={370} y={KITCHEN_TOP - 240} s={1.2} /></>}
    <Tiles a="#F4EBDD" b="#E2D3BC" y={1560} />
  </g>
)
// # the manager's office, evening version (warm amber) with a board slot
const SmallOffice: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <Wall id={id} top="#FFB86B" bottom="#FFE3B8" stripe="#FFFFFF" />
    <rect x={60} y={300} width={600} height={500} rx={14} fill="#B5763A" /><rect x={80} y={320} width={560} height={460} fill="#E4B47E" />
    {children}
    <g transform="translate(870 560)"><circle r={110} fill="#FFFFFF" stroke="#3A2416" strokeWidth={12} /><path d="M0 0 L0 -70 M0 0 L50 20" stroke="#3A2416" strokeWidth={10} strokeLinecap="round" /></g>
    <Wainscot y={1200} wood="#8E4A2A" />
    <Tiles a="#F6EEDF" b="#E6D6BE" />
    <LightPool id={`${id}-p`} x={540} y={1500} rx={560} ry={140} color="#FFF0C8" o={0.45} />
  </g>
)

// ============================================================ part 6: the calm kitchen (s22–s27)
const SbKitchen: React.FC<PieceProps> = ({ f, c }) => {
  const s22 = c('s22'), two = c('s22:two'), door = c('s22:door'), notice = c('s22:notice')
  const s23 = c('s23'), calm = c('s23:calm'), cook = c('s23:cook'), huge = c('s23:huge')
  const s24 = c('s24'), normal = c('s24:normal'), n25 = c('s24:25'), hour = c('s24:hour'), s25 = c('s25'), cook25 = c('s25:cook'), n200 = c('s25:200')
  const s26 = c('s26'), waiters = c('s26:waiters'), hands = c('s26:hands'), serving = c('s26:serving'), s27 = c('s27'), fewer = c('s27:fewer'), lower = c('s27:lower')
  const shot = cut(f, [[s22, 'hall'], [s23, 'peek'], [cook, 'kitchen'], [s24, 'normal'], [s25, 'big'], [s26, 'station'], [hands, 'hands'], [s27, 'staff']])

  if (shot === 'hall') {
    // # plate two: you walk down the peach hallway past the kitchen door — and stop at its round window
    const w = walking(f, s22, notice - 6, 170, 400, 'smiling')
    const pose = w.pose ? { ...w.pose, r: getPose('hold').r } : act(f, [[notice - 6, 'hold', 'neutral'], [notice, { ...getPose('hold'), head: -10 }, 'thinking']])
    const at = HERO(w.x), hp = handOf(pose, at)
    return (
      <g>
        <Wall id="sbk-h" top="#FFA98A" bottom="#FFDCC4" stripe="#FFFFFF" />
        {/* # the swinging kitchen door with a porthole glowing orange */}
        <rect x={560} y={500} width={420} height={1060} rx={10} fill="#C2552E" /><rect x={580} y={520} width={380} height={1040} rx={6} fill="#E07A4A" />
        <circle cx={770} cy={800} r={110} fill="#5A2A18" /><circle cx={770} cy={800} r={92} fill="#FFC27A" />
        <LightPool id="sbk-h" x={770} y={800} rx={260} ry={220} color="#FFE2A8" o={0.45 * on(f, door, 10)} />
        <rect x={600} y={1040} width={340} height={40} rx={10} fill="#C9D3DE" />
        <text x={770} y={640} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 56px "Bebas Neue"', letterSpacing: 4 }}>KITCHEN</text>
        {/* # wall sconce + framed picture */}
        <Cone id="sbk-hs" x={200} y0={520} y1={900} w0={60} w1={280} color="#FFF0C8" o={0.4} /><rect x={170} y={480} width={60} height={50} rx={10} fill="#FFE7A6" />
        <rect x={110} y={620} width={180} height={140} rx={6} fill="#FFFFFF" stroke="#C98A4A" strokeWidth={8} /><Food kind="cake" x={200} y={730} s={1.1} />
        <Wainscot y={1200} wood="#B5503A" trim="#FFD9A0" />
        <Tiles a="#FFF0DC" b="#F2CFA8" />
        <Cast who="hero" pose={pose} at={at} f={f} flip={false} />
        <Pile x={hp.x} y={hp.y} items={['bread', 'rice', 'potato']} n={2} s={0.85} />
        <Pill f={f} at={two} text="PLATE 2" />
        <Grade id="sbk-h" tint="#FF9A6A" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'peek' || shot === 'kitchen' || shot === 'big') {
    // # through the porthole: it opens up into the calm kitchen — ONE cook, huge trays (a reveal, so the frame grows)
    const r = shot === 'peek' ? lerp(300, 1300, easeInOut(span(f, calm, cook))) : 2000
    const pose = shot === 'big' ? act(f, [[s25, 'push', 'neutral'], [cook25, 'present', 'smiling']]) : act(f, [[s23, 'push', 'neutral', 'pull', 22]])
    const trays = shot === 'peek' ? 2 : shot === 'kitchen' ? 2 + Math.round(pileN(f, [huge, huge + 5])) : 4
    return (
      <g>
        <rect width={SW} height={SH} fill="#E07A4A" />
        <defs><clipPath id="sbk-port"><circle cx={540} cy={860} r={r} /></clipPath></defs>
        <g clipPath="url(#sbk-port)">
          <BuffetKitchen id="sbk-k" f={f} trays={trays} steamAt={calm} />
          <Cast who="worker" pose={pose} at={HERO(330, FLOOR, 1.15)} f={f} seed={4} />
          <rect x={0} y={KITCHEN_TOP + 36} width={680} height={SH} fill="#7E8C9C" opacity={0.95} />
          {shot === 'big' && <g>
            <rect x={60} y={150} width={960} height={330} rx={24} fill="#FFFFFF" opacity={0.92} />
            {Array.from({ length: 200 }, (_, k) => <circle key={k} cx={100 + (k % 25) * 36} cy={190 + Math.floor(k / 25) * 36} r={13} fill="#2B8FE0" opacity={on(f, n200 + (k % 25) * 0.6, 4)} />)}
          </g>}
        </g>
        {shot === 'peek' && <circle cx={540} cy={860} r={r} fill="none" stroke="#5A2A18" strokeWidth={40} />}
        {shot === 'kitchen' && <Pill f={f} at={cook} text="ONE COOK" />}
        {shot === 'big' && <Pill f={f} at={n200} text="≈200 PEOPLE AN HOUR" y={560} color="#FFFFFF" bg="#E5484D" />}
        <Grade id="sbk-k" tint="#FFB04A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'normal') {
    // # a normal restaurant kitchen: tickets on the rail, one cook plating plate after plate (≈25 people an hour)
    const pose = act(f, [[s24, 'offer', 'worried', 'hold', 18]])
    return (
      <g>
        <rect width={SW} height={SH} fill="#FFFFFF" />
        {Array.from({ length: 14 }, (_, r) => Array.from({ length: 9 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}-${c}`} x={c * 124} y={r * 96} width={124} height={96} fill="#E5484D" opacity={0.85} />))}
        <rect x={0} y={0} width={SW} height={SH} fill="#FFF4E6" opacity={0.35} />
        {/* # the ticket rail: one order at a time */}
        <rect x={60} y={300} width={960} height={14} fill="#AEB9C6" />
        {Array.from({ length: 6 }, (_, k) => <g key={k} opacity={on(f, normal + k * 3, 5)} transform={`translate(${110 + k * 160} 314) rotate(${(k % 3) - 1})`}><rect x={0} y={0} width={110} height={150} fill="#FFFDF2" />{[0, 1, 2, 3].map((l) => <rect key={l} x={14} y={24 + l * 28} width={80 - l * 10} height={8} fill="#9AA9B8" />)}</g>)}
        <rect x={60} y={520} width={960} height={320} rx={20} fill="#FFFFFF" opacity={0.95} />
        {Array.from({ length: 25 }, (_, k) => <Diner key={k} x={140 + (k % 13) * 66} y={620 + Math.floor(k / 13) * 130} s={0.7} c="#2B8FE0" o={on(f, n25 + k * 1.5, 4)} />)}
        <Cone id="sbk-n" x={540} y0={860} y1={KITCHEN_TOP} w0={300} w1={800} color="#FFF4D8" o={0.4} />
        <rect x={0} y={KITCHEN_TOP} width={SW} height={36} fill="#DDE6EE" /><rect x={0} y={KITCHEN_TOP + 36} width={SW} height={SH} fill="#8A96A6" />
        <Cast who="worker" pose={pose} at={HERO(520, FLOOR, 1.15)} f={f} seed={4} />
        <rect x={0} y={KITCHEN_TOP + 36} width={SW} height={SH} fill="#8A96A6" />
        {[260, 520, 780].map((x, k) => <g key={x} opacity={on(f, s24 + k * 12, 6)}><Plate x={x} y={KITCHEN_TOP - 4} s={1} /><Food kind="steak" x={x} y={KITCHEN_TOP - 10} s={0.8} /></g>)}
        <Pill f={f} at={hour} text="≈25 PEOPLE AN HOUR" y={470} />
        <Grade id="sbk-n" tint="#FFB04A" tintO={0.08} />
      </g>
    )
  }
  if (shot === 'station') {
    // # no waiters: the waiter station stands empty, apron on the hook, a sign: serve yourself
    return (
      <g>
        <Wall id="sbk-w" top="#FFD25A" bottom="#FFEFB8" stripe="#FFFFFF" />
        <Soft id="sbk-w-bg" blur={8}><Crowd n={5} x0={600} x1={1060} y={1260} s={0.8} colors={['#C2552E', '#2FA38A', '#7A4AD8', '#E5484D']} o={0.85} /></Soft>
        <rect x={80} y={860} width={460} height={700} rx={14} fill="#A85A32" /><rect x={80} y={860} width={460} height={30} rx={10} fill="#E9B871" />
        {[0, 1].map((k) => <rect key={k} x={110} y={940 + k * 260} width={400} height={220} rx={10} fill="#000" opacity={0.1} />)}
        <circle cx={300} cy={560} r={14} fill="#3A2416" />
        <path d="M250 570 L350 570 L380 820 L220 820 Z" fill="#FFFFFF" opacity={on(f, waiters, 10) * 0.6 + 0.4} /><path d="M260 570 Q300 520 340 570" stroke="#FFFFFF" strokeWidth={8} fill="none" />
        <g transform="translate(780 640)" opacity={on(f, waiters, 8)}><rect x={-220} y={-110} width={440} height={220} rx={20} fill="#2FA38A" stroke="#FFFFFF" strokeWidth={10} />
          <text y={-14} textAnchor="middle" fill="#FFFFFF" style={{ font: '400 74px "Bebas Neue"', letterSpacing: 4 }}>PLEASE</text>
          <text y={60} textAnchor="middle" fill="#FFF3B0" style={{ font: '400 74px "Bebas Neue"', letterSpacing: 4 }}>SERVE YOURSELF</text></g>
        <Tiles a="#FFF4DE" b="#F3D7AC" y={1560} />
        <Pill f={f} at={waiters} text="NO WAITERS" color="#FFFFFF" bg="#E5484D" />
        <Grade id="sbk-w" tint="#FFB04A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'hands') {
    // # look at your hands: YOU hold the plate and the tongs
    const n = 2 + pileN(f, [serving, serving + 10])
    return <g><HandsPlate id="sbk-hp" f={f} items={['bread', 'rice', 'chicken', 'potato']} n={n} tongs /><Pill f={f} at={serving} text="YOU'RE THE WAITER" /><Grade id="sbk-hp" tint="#FFC060" tintO={0.12} /></g>
  }
  // # 'staff': the roster board — twelve hooks, only three badges; coins stack up on the desk
  const pose = act(f, [[s27, 'idle', 'smug'], [lower, 'thumbsUp', 'smiling']])
  const coins = pileN(f, Array.from({ length: 8 }, (_, k) => lower + k * 2))
  return (
    <g>
      <SmallOffice id="sbk-s">
        <text x={360} y={390} textAnchor="middle" fill="#3A2416" style={{ font: '400 56px "Bebas Neue"', letterSpacing: 4 }}>STAFF ON SHIFT</text>
        {Array.from({ length: 12 }, (_, k) => {
          const x = 140 + (k % 4) * 140, y = 470 + Math.floor(k / 4) * 100, has = k < 3
          return <g key={k}><circle cx={x} cy={y} r={8} fill="#3A2416" />{has ? <rect x={x - 40} y={y + 8} width={80} height={60} rx={8} fill="#FFFFFF" />
            : <rect x={x - 40} y={y + 8} width={80} height={60} rx={8} fill="#FFFFFF" opacity={0.6 * (1 - on(f, fewer, 10))} />}</g>
        })}
      </SmallOffice>
      <Cast who="owner" pose={pose} at={HERO(760, FLOOR, 1.2)} f={f} seed={7} />
      <rect x={0} y={1300} width={620} height={30} rx={8} fill="#C9884A" /><rect x={14} y={1330} width={592} height={SH} fill="#9A5A2E" />
      {Array.from({ length: Math.ceil(coins) }, (_, k) => <ellipse key={k} cx={300} cy={1294 - k * 16 - (k + 1 > coins ? (1 - (coins - k)) * 160 : 0)} rx={60} ry={14} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} />)}
      <Pill f={f} at={fewer} text="FEWER WORKERS" y={1120} until={lower} />
      <Pill f={f} at={lower} text="LOWER COSTS" y={1120} color="#FFFFFF" bg="#2FA38A" />
      <Grade id="sbk-s" tint="#FFB04A" tintO={0.1} />
    </g>
  )
}

// ============================================================ part 7: bulk buying (s28–s32)
const Box: React.FC<{ x: number; y: number; s?: number; label: string; c?: string }> = ({ x, y, s = 1, label, c = '#D8A25A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-70} y={-110} width={140} height={110} rx={6} fill={c} /><rect x={-70} y={-110} width={140} height={20} fill="#000" opacity={0.12} />
    <text y={-40} textAnchor="middle" fill="#5A3A1A" style={{ font: '800 22px "Inter"' }}>{label}</text></g>
)
const SbBulk: React.FC<PieceProps> = ({ f, c }) => {
  const s28 = c('s28'), chicken = c('s28:chicken'), wonder = c('s28:wonder'), afford = c('s28:afford')
  const s29 = c('s29'), buy = c('s29:buy'), s30 = c('s30'), biggest = c('s30:biggest'), n85 = c('s30:85'), million = c('s30:million'), rolls = c('s30:rolls')
  const s31 = c('s31'), n47 = c('s31:47'), pounds = c('s31:pounds'), s32 = c('s32'), every = c('s32:every'), less = c('s32:less')
  const shot = cut(f, [[s28, 'tongs'], [wonder, 'wonder'], [s29, 'shop'], [s30, 'dock'], [s31, 'cold'], [s32, 'tags']])

  if (shot === 'tongs') {
    const n = 1 + pileN(f, [chicken, chicken + 8, chicken + 16])
    return <g><HandsPlate id="sbb-t" f={f} items={['rice', 'chicken', 'chicken', 'chicken']} n={n} tongs /><Grade id="sbb-t" tint="#FFC060" tintO={0.12} /></g>
  }
  if (shot === 'wonder') {
    // # on the line, chicken piled high — you wonder how they can afford it (thought bubble: their wallet)
    const pose = act(f, [[wonder - 4, 'hold', 'smiling'], [wonder + 4, 'think', 'thinking']])
    const hold = handOf(getPose('hold'), LINE_HERO)
    return (
      <g>
        <LineSet id="sbb-w" f={f} />
        <Cast who="hero" pose={pose} at={LINE_HERO} f={f} />
        {f < wonder + 4 && <Pile x={hold.x} y={hold.y} items={['rice', 'chicken', 'chicken', 'chicken']} n={4} s={0.9} />}
        <g opacity={on(f, afford, 8)}>
          <ellipse cx={760} cy={820} rx={220} ry={160} fill="#FFFFFF" /><circle cx={600} cy={980} r={26} fill="#FFFFFF" /><circle cx={560} cy={1030} r={14} fill="#FFFFFF" />
          {Array.from({ length: 6 }, (_, k) => <Food key={k} kind="chicken" x={680 + (k % 3) * 70} y={860 - Math.floor(k / 3) * 50} s={0.8} />)}
          <text x={760} y={760} textAnchor="middle" fill="#E5484D" style={{ font: '400 90px "Bebas Neue"' }}>$ ?</text>
        </g>
        <Soft id="sbb-w-fg" blur={12}><rect x={-40} y={1700} width={1160} height={260} rx={40} fill="#1A7F6B" /></Soft>
        <Grade id="sbb-w" tint="#FFB84A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'shop') {
    // # you, at a bright supermarket, buying ONE small pack of chicken
    const pose = act(f, [[s29, 'hold', 'neutral'], [buy, 'holdUp', 'smiling']])
    const at = HERO(380), hp = handOf(pose, at)
    return (
      <g>
        <Wall id="sbb-s" top="#8FE3D0" bottom="#E4FFF6" stripe="#FFFFFF" />
        {[0, 1, 2, 3].map((r) => <g key={r}><rect x={540} y={360 + r * 230} width={520} height={18} fill="#2FA38A" />
          {Array.from({ length: 5 }, (_, k) => <rect key={k} x={560 + k * 100} y={290 + r * 230} width={80} height={70} rx={8} fill={['#FFD25A', '#FF9E7A', '#FFFFFF', '#A98CFF', '#FFB86B'][(k + r) % 5]} />)}</g>)}
        <rect x={520} y={280} width={20} height={1280} fill="#2FA38A" />
        {[200, 800].map((x) => <rect key={x} x={x - 120} y={140} width={240} height={30} rx={14} fill="#FFFFFF" opacity={0.9} />)}
        <Tiles a="#F4FFFB" b="#D8F5EC" y={1330} />
        <Cast who="hero" pose={pose} at={at} f={f} />
        <g transform={`translate(${hp.x} ${hp.y})`}><rect x={-50} y={-40} width={100} height={60} rx={10} fill="#FFFFFF" /><rect x={-40} y={-30} width={80} height={40} rx={8} fill="#FFC2B0" /><Food kind="chicken" x={0} y={6} s={0.5} /></g>
        <Pill f={f} at={buy} text="YOU BUY: ONE PACK" />
        <Grade id="sbb-s" tint="#7AE0C8" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'dock') {
    // # the loading dock of a big buffet company: truck after truck of dinner rolls (camera pulls back to reveal the scale)
    const z = lerp(1.25, 1, easeInOut(span(f, million, million + 36)))
    const boxes = Math.round(lerp(4, 18, clamp01((f - n85) / 60)))
    const pose = act(f, [[s30, 'carry', 'neutral']])
    return (
      <g>
        <Shot cam={{ x: 540, y: 1100 - (z - 1) * 200, z }}>
          <rect width={SW} height={SH} fill="#8ED8FF" /><circle cx={880} cy={260} r={90} fill="#FFF1B0" />
          <rect x={0} y={480} width={SW} height={850} fill="#D8704A" />
          {Array.from({ length: 12 }, (_, r) => Array.from({ length: 9 }, (_, c2) => <rect key={`${r}-${c2}`} x={c2 * 124 + (r % 2) * 62} y={490 + r * 70} width={116} height={62} fill="#E58A5E" />))}
          {[0, 1, 2].map((k) => <g key={k} transform={`translate(${60 + k * 340} 640)`}><rect x={0} y={0} width={300} height={600} rx={8} fill="#5A3A2A" /><rect x={10} y={10} width={280} height={580} fill="#FFF3DC" />
            {Array.from({ length: k === 0 ? boxes : 18 }, (_, i) => <Box key={i} x={60 + (i % 3) * 90} y={580 - Math.floor(i / 3) * 96} s={0.6} label="ROLLS" />)}</g>)}
          <rect x={0} y={1240} width={SW} height={60} fill="#9AA9B8" /><rect x={0} y={1300} width={SW} height={SH} fill="#6A7686" />
          <Cast who="worker" pose={pose} at={HERO(700, FLOOR, 1.1)} f={f} seed={4} />
          <Box x={handOf(pose, HERO(700, FLOOR, 1.1)).x} y={handOf(pose, HERO(700, FLOOR, 1.1)).y + 40} s={0.9} label="ROLLS" />
        </Shot>
        <Pill f={f} at={biggest} text="A BIG BUFFET CHAIN" until={rolls - 4} />
        <Pill f={f} at={rolls} text="85 MILLION ROLLS A YEAR" color="#FFFFFF" bg="#E5484D" />
        <Grade id="sbb-d" tint="#FFB04A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'cold') {
    // # the cold room: crates of chicken stacking floor to ceiling
    // # 10 crates already stacked (stills gate 2026-11-20: the room was empty before the drop)
    const n = 10 + pileN(f, Array.from({ length: 15 }, (_, k) => n47 + k * 1.5))
    return (
      <g>
        <rect width={SW} height={SH} fill="#CFF4FF" />
        <Wallpaper h={1330} kind="diamond" o={0.35} />
        {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 110} y={0} width={8} height={1330} fill="#FFFFFF" opacity={0.6} />)}
        {[0, 1, 2].map((k) => <rect key={k} x={0} y={120 + k * 40} width={SW} height={16} rx={8} fill="#9FC8D8" />)}
        {[40, 1000].map((x) => <g key={x}><rect x={x} y={300} width={20} height={1260} fill="#7FA8B8" /><rect x={x + 20 > SW / 2 ? x - 40 : x + 20} y={300} width={40} height={1260} fill="#9FC8D8" opacity={0.6} />
          {[0, 1, 2, 3, 4].map((r) => <rect key={r} x={x > SW / 2 ? x - 60 : x} y={400 + r * 230} width={80} height={14} fill="#7FA8B8" />)}</g>)}
        {[300, 780].map((x) => <g key={x}><rect x={x - 90} y={60} width={180} height={30} rx={10} fill="#FFFFFF" /><ellipse cx={x} cy={100} rx={110} ry={20} fill="#FFFFFF" opacity={0.7} /></g>)}
        <Cone id="sbb-c" x={540} y0={0} y1={1560} w0={300} w1={1100} color="#FFFFFF" o={0.45} />
        <rect x={0} y={1330} width={SW} height={SH} fill="#A8DCEA" />
        {Array.from({ length: Math.ceil(n) }, (_, k) => <Box key={k} x={170 + (k % 5) * 185} y={1540 - Math.floor(k / 5) * 160 - (k + 1 > n ? (1 - (n - k)) * 300 : 0)} s={1.25} label="CHICKEN" c="#FFC2B0" />)}
        <Pill f={f} at={pounds} text="47 MILLION LB OF CHICKEN" color="#FFFFFF" bg="#2B8FE0" />
        <Grade id="sbb-c" tint="#BFEFFF" tintO={0.12} vig={0.4} />
      </g>
    )
  }
  // # 'tags': one roll and one piece of chicken, each price tag shrinks as the order grows
  const shrink = 1 - 0.45 * easeInOut(span(f, every, less + 10))
  return (
    <Pass2 id="sbb-g">
      <Plate x={330} y={1180} s={2.2} /><g transform="translate(330 1160) scale(2.6)"><Food kind="bread" x={0} y={0} /></g>
      <Plate x={760} y={1180} s={2.2} /><g transform="translate(760 1160) scale(2.6)"><Food kind="chicken" x={0} y={0} /></g>
      {[330, 760].map((x) => <g key={x} transform={`translate(${x} 760) scale(${shrink})`}><Tag f={f} at={s32} x={0} y={0} text="$" s={1.8} /></g>)}
      <g opacity={on(f, less, 8)}><path d="M540 520 L540 700 M490 650 L540 710 L590 650" stroke="#E5484D" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      <Pill f={f} at={less} text="BUY MORE, PAY LESS EACH" color="#FFFFFF" bg="#2FA38A" />
      <Grade id="sbb-g" tint="#FFCF80" tintO={0.1} />
    </Pass2>
  )
}
// # a bright counter close-up (warm lamp, blurred pink tiles)
const Pass2: React.FC<{ id: string; children?: React.ReactNode }> = ({ id, children }) => (
  <g>
    <Soft id={`${id}-bg`} blur={14}><rect width={SW} height={SH} fill="#FF9EB8" />
      {Array.from({ length: 12 }, (_, r) => Array.from({ length: 8 }, (_, c) => <rect key={`${r}-${c}`} x={c * 140 + (r % 2) * 70} y={r * 110} width={130} height={100} rx={6} fill="#FFC2D2" opacity={0.6} />))}</Soft>
    <Cone id={`${id}-c`} x={540} y0={0} y1={1220} w0={260} w1={1000} color="#FFF0D0" o={0.4} />
    <rect x={0} y={1180} width={SW} height={40} fill="#F1E3C8" /><rect x={0} y={1220} width={SW} height={SH} fill="#C27A3E" />
    {/* # panelled counter front (stills gate 2026-11-20: the counter was one flat colour) */}
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={k * 180 + 20} y={1260} width={140} height={420} rx={10} fill="#B06A32" /><rect x={k * 180 + 36} y={1276} width={108} height={388} rx={8} fill="#CB8546" /></g>)}
    <rect x={0} y={1700} width={SW} height={24} fill="#8A5226" />
    {[90, 990].map((x) => <g key={x}>{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={x} cy={1170 - k * 14} rx={70} ry={14} fill={k % 2 ? '#FFFFFF' : '#EDE6DA'} />)}</g>)}
    {children}
  </g>
)

// ============================================================ part 8: the room + the twist (s33–s40)
const BOOTH_TOP = 1330
const Booth: React.FC<{ id: string; dim?: number }> = ({ id }) => (
  <g>
    <Wall id={id} top="#F2A23E" bottom="#FFD98A" stripe="#FFFFFF" />
    {[220, 780].map((x) => <Pendant key={x} id={id} x={x} y={380} to={BOOTH_TOP + 20} spread={460} color="#FFD27A" />)}
    <rect x={60} y={560} width={300} height={220} rx={10} fill="#FFFFFF" stroke="#8E3E26" strokeWidth={10} /><Food kind="pasta" x={210} y={710} s={1.4} />
    {/* # plum booth seat back */}
    <rect x={0} y={900} width={SW} height={440} rx={40} fill="#8E2A5A" /><rect x={30} y={930} width={SW - 60} height={380} rx={30} fill="#B23A72" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 + k * 170} y={950} width={10} height={340} fill="#8E2A5A" opacity={0.6} />)}
  </g>
)
const DW = 2700 // # the dining room is wide: the camera looks around it
const DiningRoom: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs><linearGradient id={`${id}-dr`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFC25A" /><stop offset="50%" stopColor="#FF9E7A" /><stop offset="100%" stopColor="#FFB8D0" /></linearGradient></defs>
    <rect width={DW} height={1330} fill={`url(#${id}-dr)`} />
    {Array.from({ length: Math.ceil(DW / 70) }, (_, k) => <rect key={k} x={k * 70} y={0} width={26} height={1330} fill="#FFFFFF" opacity={0.06} />)}
    {/* # the big window by the man with the coffee */}
    <rect x={1120} y={260} width={520} height={760} rx={14} fill="#7A3A22" /><rect x={1140} y={280} width={480} height={720} fill="#BDE8FF" /><rect x={1140} y={760} width={480} height={240} fill="#9FD48A" />
    <rect x={1372} y={280} width={16} height={720} fill="#7A3A22" /><Rays id={id} x={1120} y={300} angle={-30} n={5} color="#FFF4D0" o={0.22} />
    {[400, 2160].map((x) => <Pendant key={x} id={id} x={x} y={380} to={1350} spread={480} />)}
    <rect x={1900} y={420} width={520} height={180} rx={20} fill="#FFFFFF" opacity={0.9} /><text x={2160} y={540} textAnchor="middle" fill="#E5484D" style={{ font: '400 100px "Bebas Neue"', letterSpacing: 6 }}>DESSERTS</text>
    <Wainscot y={1150} wood="#A85A32" w={DW} />
    <Tiles a="#FFF0DC" b="#F2CFA8" w={DW} />
  </g>
)
const SbRoom: React.FC<PieceProps> = ({ f, c }) => {
  const s33 = c('s33'), three = c('s33:three'), belt = c('s33:belt'), tight = c('s33:tight')
  const s34 = c('s34'), around = c('s34:around'), s35 = c('s35'), small = c('s35:small'), left = c('s35:left')
  const s36 = c('s36'), coffee = c('s36:coffee'), s37 = c('s37'), fries = c('s37:fries'), dessert = c('s37:dessert')
  const s38 = c('s38'), twist = c('s38:twist'), owners = c('s38:owners'), one = c('s38:1'), n20 = c('s38:20'), loses = c('s38:loses')
  const s39 = c('s39'), everyone = c('s39:everyone'), paidW = c('s39:paid'), less = c('s39:less'), s40 = c('s40'), tonight = c('s40:tonight'), nineteen = c('s40:nineteen'), plates = c('s40:plates')
  const shot = cut(f, [[s33, 'slow'], [belt, 'belt'], [s34, 'room'], [s38, 'card']])

  if (shot === 'slow') {
    // # plate three, in a plum booth: you slow down, two empty plates stacked beside you
    const seat = seatAt(420, BOOTH_TOP)
    const pose = act(f, [[s33, POSE_X.sitBiteDown, 'smiling', POSE_X.sitBiteUp, 30], [three + 30, POSE_X.sitFull, 'worried']])
    return <g><Booth id="sbr-b" /><Cast who="hero" pose={pose} at={seat} f={f} shadow={false} />
      <DinerTable x={540} top={BOOTH_TOP} w={900} cloth="#FFFFFF" stripe="#E5484D" />
      {[0, 1].map((k) => <Plate key={k} x={820} y={BOOTH_TOP - k * 14} s={0.95} />)}
      <Pile x={480} y={BOOTH_TOP + 4} items={['chicken', 'potato', 'bread']} n={3} s={0.95} />
      <Pill f={f} at={three} text="PLATE 3" />
      <Soft id="sbr-b-fg" blur={14}><Cup x={120} y={1960} s={2.2} /></Soft>
      <Grade id="sbr-b" tint="#FFA050" tintO={0.12} /></g>
  }
  if (shot === 'belt') {
    // # hands-only: your belt, straining — you let it out a notch
    const t = easeInOut(span(f, tight, tight + 18))
    return (
      <g>
        <rect width={SW} height={SH} fill="#1A62B0" /><rect x={0} y={0} width={SW} height={SH} fill="#2B8FE0" opacity={0.6} />
        <rect x={0} y={1060} width={SW} height={SH} fill="#2F3A55" />
        <path d="M0 900 Q540 860 1080 900 L1080 1080 Q540 1040 0 1080 Z" fill="#6A3A1E" />
        {[300, 400, 500, 600].map((x) => <circle key={x} cx={x + t * 100} cy={980} r={12} fill="#3A1E0E" />)}
        <rect x={680 - 20 + t * 100} y={880} width={170} height={200} rx={20} fill="none" stroke="#F2C14E" strokeWidth={22} />
        <rect x={740 + t * 100} y={970} width={80} height={20} rx={8} fill="#F2C14E" />
        <BigHand x={300 + t * 80} y={1180} rot={20} s={1.2} grip /><BigHand x={880 + t * 100} y={1200} rot={-20} s={1.2} grip />
        <Pill f={f} at={belt} text="BELT: TIGHT" color="#FFFFFF" bg="#E5484D" />
        <Grade id="sbr-t" tint="#7FD0FF" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'room') {
    // # you look around the room: the camera turns with your eyes — the woman, the man at the window, the kids
    const cam = camAt(f, [[s34, 900, 1000, 1], [around, 1500, 1000, 1], [s35, 560, 1000, 1], [s36, 1380, 1000, 1], [s37, 2170, 1000, 1]], 26)
    // # the woman: one small plate, then she stands and leaves
    const wSeat = seatAt(520, 1330, 1.15)
    const wGone = walking(f, left, left + 70, 520, -260, 'smiling')
    const wPose = f < left ? act(f, [[s34, POSE_X.sitBiteDown, 'neutral']]) : wGone.pose ?? getPose('idle')
    const wAt = f < left ? wSeat : HERO(wGone.x, FLOOR, 1.15)
    // # the man by the window: coffee, sip after sip
    const mSeat = seatAt(1380, 1330, 1.2)
    const mPose = act(f, [[s34, POSE_X.sitSip, 'neutral', getPose('sit'), 40]])
    const mHand = handOf(mPose, mSeat)
    // # the kids: fries, then cake
    const kids: [string, number, number][] = [['roomie', 2020, 5], ['roomie2', 2320, 9]]
    return (
      <g>
        <Shot cam={cam} ww={DW}>
          <DiningRoom id="sbr-d" />
          {f < left && <Chair x={520} top={1330} s={0.9} />}
          <Cast who="investorF" pose={wPose} at={wAt} f={f} flip={f >= left} seed={6} shadow={f >= left} />
          <DinerTable x={560} top={1330} w={420} cloth="#2FA38A" />
          <Plate x={620} y={1330} s={0.6} /><g opacity={1 - on(f, small, 30) * 0.4}><Food kind="salad" x={620} y={1326} s={0.5} /></g>
          <Chair x={1380} top={1330} s={0.9} />
          <Cast who="buyer" pose={mPose} at={mSeat} f={f} seed={9} shadow={false} />
          <DinerTable x={1420} top={1330} w={420} cloth="#E5484D" />
          <Cup x={mHand.x} y={mHand.y + 30} s={0.6} kind="coffee" />
          {kids.map(([who, x, seed]) => {
            const at = seatAt(x, 1330, 0.95)
            return <g key={who}><Chair x={x} top={1330} s={0.8} /><Cast who={who} pose={act(f, [[s37, POSE_X.sitBiteDown, 'smiling', POSE_X.sitBiteUp, 22 + seed]])} at={at} f={f} seed={seed} shadow={false} /></g>
          })}
          <DinerTable x={2170} top={1330} w={720} cloth="#FFD25A" stripe="#FFFFFF" />
          {[2040, 2200].map((x) => <g key={x} opacity={on(f, fries, 6)}><Food kind="fries" x={x} y={1330} s={0.9} /></g>)}
          {[2340, 2440].map((x) => <g key={x} opacity={on(f, dessert, 6)}><Food kind="cake" x={x} y={1330} s={0.9} /></g>)}
        </Shot>
        <Pill f={f} at={small} text="ONE SMALL PLATE" until={s36} />
        <Pill f={f} at={coffee} text="MOSTLY COFFEE" until={s37} />
        <Pill f={f} at={fries} text="FRIES + DESSERT" />
        <Grade id="sbr-d" tint="#FFB04A" tintO={0.1} />
      </g>
    )
  }
  // # 'card': the twist, as an idea card in this Short's own warm palette — 20 diners, only ONE beats the buffet
  const YOU = 7
  const pos = (k: number) => ({ x: 190 + (k % 5) * 175, y: 520 + Math.floor(k / 5) * 190 })
  const flow = easeInOut(span(f, nineteen, nineteen + 40))
  const shown = (k: number) => on(f, s38 + 8 + k * 1.5, 5)
  return (
    <g>
      <Wall id="sbr-c" top="#FFD25A" bottom="#FF9E50" stripe="#FFFFFF" h={1500} paper="dot" />
      <Planks y={1500} a="#C86A3A" b="#A8552E" />
      <LightPool id="sbr-c" x={540} y={860} rx={600} ry={620} color="#FFFFFF" o={0.45} />
      <rect x={70} y={400} width={940} height={820} rx={40} fill="#FFFFFF" opacity={0.92} />
      {Array.from({ length: 20 }, (_, k) => {
        const p = pos(k), you = k === YOU && f >= one
        return <g key={k}>
          <Diner x={p.x} y={p.y} s={you ? 1.25 : 1} c={you ? '#E5484D' : '#2B8FE0'} o={shown(k) * (you || f < one ? 1 : 0.85)} />
          {f >= everyone && k !== YOU && <g opacity={on(f, everyone + k, 5)}><ellipse cx={p.x} cy={p.y + 62} rx={50} ry={12} fill="#E4EAF2" />
            <circle cx={p.x} cy={p.y + 56} r={lerp(14, 9, on(f, less, 10))} fill="#E8B04A" /></g>}
          {f >= nineteen && k !== YOU && flow < 1 && <circle cx={lerp(p.x, pos(YOU).x, flow)} cy={lerp(p.y, pos(YOU).y, flow) - Math.sin(flow * Math.PI) * 120} r={14} fill="#F2C14E" stroke="#B8862E" strokeWidth={3} />}
        </g>
      })}
      {f >= plates && Array.from({ length: 3 }, (_, k) => <g key={k} opacity={on(f, plates + k * 4, 5)}><Plate x={pos(YOU).x} y={pos(YOU).y + 64 - k * 16} s={0.7} /></g>)}
      <Pill f={f} at={twist} text="THE TWIST" until={owners - 2} />
      <Pill f={f} at={owners} text="BUFFET OWNERS SAY…" until={one - 2} />
      <Tag f={f} at={paidW} x={540} y={1300} text="$20 EACH" s={1.2} />
      <Pill f={f} at={one} text="ONLY 1 IN 20 BEATS IT" color="#FFFFFF" bg="#E5484D" until={s39} />
      <Pill f={f} at={s39} text="THE REST: PAID OR LESS" until={s40} />
      <Pill f={f} at={nineteen} text="19 PAY FOR YOUR PLATES" color="#FFFFFF" bg="#2FA38A" />
      {f < paidW && <Tag f={f} at={n20} x={540} y={1300} text="20 DINERS" s={1.2} />}
      {f >= tonight && <circle cx={pos(YOU).x} cy={pos(YOU).y - 10} r={lerp(60, 90, on(f, tonight, 10))} fill="none" stroke="#E5484D" strokeWidth={8} opacity={on(f, tonight, 8)} />}
      {f >= loses && f < s39 && <g opacity={on(f, loses, 6)}><Money x={pos(YOU).x + 120} y={pos(YOU).y - 40} s={0.6} r={-12} /></g>}
      <Grade id="sbr-c" tint="#FF9A4A" tintO={0.1} vig={0.4} />
    </g>
  )
}

// ============================================================ part 9: the ending (s41 → cta)
const SbEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s41 = c('s41'), full = c('s41:full'), lot = c('s41:lot'), lost = c('s41:lost')
  const s42 = c('s42'), never = c('s42:never'), lessW = c('s42:less'), justW = c('s42:just'), everyone = c('s42:everyone'), s43 = c('s43'), won = c('s43:won'), buffet = c('s43:buffet')
  const cta = c('cta'), free = c('cta:free'), card = c('cta:card'), follow = c('cta:follow')
  const shot = cut(f, [[s41, 'lean'], [s42, 'till'], [everyone, 'crowd'], [s43, 'night'], [cta, 'phone'], [follow, 'loop']])

  if (shot === 'lean') {
    // # you lean back, completely full, three plates high — then the lights go down: you still lost (the one dark beat)
    const seat = seatAt(420, BOOTH_TOP)
    const pose = act(f, [[s41, POSE_X.sitFull, 'smiling'], [lost - 6, POSE_X.sitFull, 'shocked']])
    const dark = on(f, lost - 4, 12)
    return <g><Booth id="sbe-b" /><Cast who="hero" pose={pose} at={seat} f={f} shadow={false} />
      <DinerTable x={540} top={BOOTH_TOP} w={900} cloth="#FFFFFF" stripe="#E5484D" />
      {Array.from({ length: 3 }, (_, k) => <g key={k} opacity={on(f, lot + k * 3, 4)}><Plate x={800} y={BOOTH_TOP - k * 14} s={0.95} /></g>)}
      <Pill f={f} at={full} text="COMPLETELY FULL" until={lost - 4} />
      <rect width={SW} height={SH} fill="#2A0E3A" opacity={0.7 * dark} />
      <Cone id="sbe-spot" x={460} y0={0} y1={1500} w0={200} w1={900} color="#FFE2A8" o={0.35 * dark} />
      <Pill f={f} at={lost} text="YOU STILL LOST" color="#FFFFFF" bg="#E5484D" />
      <Grade id="sbe-b" tint="#FFA050" tintO={0.12} vig={0.55 + 0.2 * dark} /></g>
  }
  if (shot === 'till') {
    // # the manager at the till, counting the night's cash — the same smile as the start
    const pose = act(f, [[s42, 'countA', 'smug', 'countB', 14], [justW, 'armsCrossed', 'smug']])
    const at = HERO(540, FLOOR, 1.25)
    return (
      <g>
        <Wall id="sbe-t" top="#C84A3E" bottom="#FF9E6E" />
        <Rays id="sbe-t" x={900} y={100} angle={30} n={4} color="#FFE2A8" o={0.18} />
        {[220, 860].map((x) => <Pendant key={x} id="sbe-t" x={x} y={360} to={1300} spread={420} />)}
        <Cast who="owner" pose={pose} at={at} f={f} seed={7} />
        <rect x={60} y={1300} width={960} height={40} rx={10} fill="#E9B871" /><rect x={80} y={1340} width={920} height={SH} fill="#7A3A22" />
        <rect x={640} y={1180} width={300} height={130} rx={12} fill="#3A3F4A" /><rect x={660} y={1196} width={260} height={50} rx={6} fill="#9FE3B0" />
        {Array.from({ length: 6 }, (_, k) => <g key={k} opacity={on(f, s42 + 10 + k * 10, 6)}><Money x={240 + (k % 3) * 40} y={1290 - k * 10} s={0.9} r={(k % 2) * 8 - 4} /></g>)}
        <Pill f={f} at={never} text="NEVER NEEDED YOU" size={48} until={lessW} />
        <Pill f={f} at={lessW} text="TO EAT LESS" size={48} until={justW + 20} />
        <Grade id="sbe-t" tint="#FF8A50" tintO={0.12} />
      </g>
    )
  }
  if (shot === 'crowd') {
    // # it just needed you to eat like everyone else: wide on the full dining room, you among them
    const seats: [string, number, number][] = [['guest', 180, 11], ['hero', 540, 3], ['guest2', 900, 5]]
    return (
      <g>
        <DiningRoomFront id="sbe-c" />
        <Soft id="sbe-c-bg" blur={6}><Crowd n={7} x0={40} x1={1040} y={1250} s={0.75} colors={['#C2552E', '#2FA38A', '#7A4AD8', '#E5484D', '#2B8FE0']} o={0.9} /></Soft>
        {seats.map(([who, x, seed]) => {
          const at = seatAt(x, 1420, 1.05)
          return <g key={who}><Chair x={x} top={1420} s={0.85} /><Cast who={who} pose={act(f, [[everyone, POSE_X.sitBiteDown, 'smiling', POSE_X.sitBiteUp, 20 + seed]])} at={at} f={f} seed={seed} shadow={false} /></g>
        })}
        <DinerTable x={540} top={1420} w={1100} cloth="#2FA38A" />
        {[180, 540, 900].map((x) => <Pile key={x} x={x + 30} y={1424} items={['chicken', 'potato']} n={2} s={0.8} />)}
        <Pill f={f} at={everyone} text="JUST LIKE EVERYONE ELSE" />
        <Grade id="sbe-c" tint="#FFB04A" tintO={0.1} />
      </g>
    )
  }
  if (shot === 'night') {
    // # night outside: the glowing marquee; you walk out holding your belly, the manager waves from the door
    const w = walking(f, s43, s43 + 80, 480, 860, 'neutral')
    const hero = w.pose ?? act(f, [[s43 + 80, POSE_X.belly, 'thinking']])
    return (
      <g>
        <rect width={SW} height={SH} fill="#5A2A7A" /><rect width={SW} height={700} fill="#3A1A5A" />
        {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 173) % SW} cy={60 + ((k * 97) % 300)} r={4} fill="#FFFFFF" opacity={0.7} />)}
        <g transform="translate(540 520)">
          <rect x={-420} y={-150} width={840} height={300} rx={30} fill="#7A1E2A" stroke="#F4C15A" strokeWidth={10} />
          {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={-400 + k * 38} cy={-136} r={9} fill="#FFE7A0" />)}
          {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={-400 + k * 38} cy={136} r={9} fill="#FFE7A0" />)}
          <text y={-14} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 120px "Bebas Neue"', letterSpacing: 6 }}>ALL YOU CAN EAT</text>
          <text y={104} textAnchor="middle" fill="#FFD36B" style={{ font: '400 110px "Bebas Neue"' }}>$20</text>
        </g>
        <LightPool id="sbe-n" x={540} y={700} rx={600} ry={260} color="#FFB86B" o={0.35} />
        <rect x={0} y={760} width={SW} height={800} fill="#8E3E5A" />
        <rect x={80} y={820} width={360} height={740} fill="#FFD98A" /><rect x={100} y={840} width={320} height={720} fill="#FFE9B8" />
        <LightPool id="sbe-d" x={260} y={1560} rx={360} ry={90} color="#FFD98A" o={0.6} />
        <Cast who="owner" pose={act(f, [[s43, 'waveA', 'smiling', 'waveB', 16]])} at={HERO(260, FLOOR, 1.05)} f={f} seed={7} />
        <rect x={0} y={1560} width={SW} height={SH} fill="#3A2448" />
        <Cast who="hero" pose={hero} at={HERO(w.x)} f={f} flip={false} />
        <Pill f={f} at={won} text="WHO REALLY WON?" color="#FFFFFF" bg="#E5484D" />
        <g opacity={on(f, buffet, 8)}><Money x={300} y={1180} s={0.8} r={-10} /></g>
        <Grade id="sbe-n" tint="#FF7AB8" tintO={0.12} vig={0.5} />
      </g>
    )
  }
  if (shot === 'phone') {
    // # next time: you on the couch, a free trial asking for your card
    const pose = act(f, [[cta, 'phone', 'thinking']])
    const at = HERO(330, FLOOR, 1.2)
    return (
      <g>
        <Wall id="sbe-p" top="#7AD7F0" bottom="#E4F8FF" stripe="#FFFFFF" paper="leaf" />
        <rect x={60} y={300} width={380} height={460} rx={12} fill="#FFFFFF" /><rect x={80} y={320} width={340} height={420} fill="#FFD9A0" /><circle cx={330} cy={460} r={60} fill="#FFF1B0" />
        <rect x={246} y={320} width={8} height={420} fill="#FFFFFF" /><Frame x={600} y={470} w={140} h={170} art="#FFB8D0" />
        <g transform="translate(980 1060)"><rect x={-8} y={-360} width={16} height={360} fill="#3A2416" /><path d="M-70 -360 L70 -360 L46 -460 L-46 -460 Z" fill="#FFD25A" /></g>
        <Cone id="sbe-pl" x={980} y0={-360 + 1060} y1={1320} w0={120} w1={360} color="#FFE7A6" o={0.35} />
        <rect x={0} y={1060} width={SW} height={280} rx={60} fill="#E5484D" /><rect x={0} y={1180} width={SW} height={200} fill="#C23A40" />
        <Tiles a="#FFF4DE" b="#F3D7AC" />
        <Cast who="hero" pose={pose} at={at} f={f} />
        <g transform={`translate(760 760) scale(${0.6 + 0.4 * easeOut(span(f, free - 4, free + 10))})`} opacity={on(f, free - 4, 8)}>
          <rect x={-170} y={-320} width={340} height={640} rx={44} fill="#1E2230" /><rect x={-150} y={-290} width={300} height={580} rx={30} fill="#FFFFFF" />
          <text y={-180} textAnchor="middle" fill="#E5484D" style={{ font: '400 64px "Bebas Neue"', letterSpacing: 3 }}>FREE TRIAL</text>
          <text y={-120} textAnchor="middle" fill="#2A1A10" style={{ font: '800 26px "Inter"' }}>7 days, $0</text>
          <g opacity={on(f, card, 8)}><rect x={-110} y={-60} width={220} height={140} rx={16} fill="#2B8FE0" /><rect x={-110} y={-30} width={220} height={26} fill="#1A62B0" />
            <rect x={-90} y={30} width={90} height={14} rx={6} fill="#FFFFFF" opacity={0.8} />
            <text y={160} textAnchor="middle" fill="#2A1A10" style={{ font: '800 26px "Inter"' }}>Enter your card</text></g>
        </g>
        <Pill f={f} at={cta} text="NEXT: FREE TRIALS" />
        <Grade id="sbe-p" tint="#7AD7F0" tintO={0.1} />
      </g>
    )
  }
  // # 'loop': back to the sunny entrance, the $20 bill on the counter — the first frame again
  return (
    <g>
      <Wall id="sbe-l" top="#FF8E6E" bottom="#FFC7A0" />
      <Rays id="sbe-l" x={-80} y={600} angle={-32} color="#FFF4D0" o={0.2} />
      <g transform="translate(540 430)">
        <rect x={-420} y={-150} width={840} height={300} rx={30} fill="#7A1E2A" stroke="#F4C15A" strokeWidth={10} />
        <text y={-14} textAnchor="middle" fill="#FFF3DC" style={{ font: '400 120px "Bebas Neue"', letterSpacing: 6 }}>ALL YOU CAN EAT</text>
        <text y={104} textAnchor="middle" fill="#FFD36B" style={{ font: '400 110px "Bebas Neue"' }}>$20</text>
      </g>
      <Wainscot y={1160} />
      <Tiles />
      <rect x={620} y={1150} width={360} height={420} rx={10} fill="#E9A45A" /><rect x={620} y={1150} width={360} height={26} rx={8} fill="#F6CB86" />
      <Money x={760} y={1136} s={0.8} r={4} />
      <Cast who="hero" pose={act(f, [[follow, 'idle', 'smiling']])} at={HERO(400)} f={f} />
      <Soft id="sbe-l-fg" blur={12}><Palm x={1000} y={1980} s={1.5} /></Soft>
      <Grade id="sbe-l" tint="#FFB070" tintO={0.12} />
    </g>
  )
}
// # the dining room seen straight on (for the crowd shot)
const DiningRoomFront: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Wall id={id} top="#FF9E7A" bottom="#FFD9B0" stripe="#FFFFFF" />
    {[200, 540, 880].map((x) => <Pendant key={x} id={id} x={x} y={360} to={1420} spread={420} />)}
    <rect x={300} y={520} width={480} height={300} rx={14} fill="#7A3A22" /><rect x={320} y={540} width={440} height={260} fill="#BDE8FF" /><rect x={320} y={700} width={440} height={100} fill="#9FD48A" />
    <Wainscot y={1120} wood="#B5503A" trim="#FFD9A0" />
    <Tiles a="#FFF0DC" b="#F2CFA8" />
  </g>
)

export const STORYBUFFET3 = [
  makePiece('sb-kitchen', 'Story Short kitchen: plate 2 — you walk down a peach hallway and stop at the kitchen door, the porthole opens into a calm tangerine kitchen with ONE cook and huge trays, a normal red-tiled restaurant kitchen with a ticket rail serves ≈25 people an hour, the buffet kitchen feeds ≈200, the waiter station stands empty (PLEASE SERVE YOURSELF), your own hands hold the tongs, and the staff board shows three badges as coins stack up', {
    canvas: 'tall', mood: 'light', Component: SbKitchen,
    beats: [...beat('s22', ['', 'two', 'door', 'notice']), ...beat('s23', ['', 'calm', 'cook', 'huge']), ...beat('s24', ['', 'normal', '25', 'hour']), ...beat('s25', ['', 'cook', '200']),
      ...beat('s26', ['', 'waiters', 'hands', 'serving']), ...beat('s27', ['', 'fewer', 'lower'])],
    scenes: [
      { at: 's22', name: 'hallway by the kitchen door', drawn: ['swinging kitchen door with a porthole', 'wall sconce', 'framed picture', 'wainscot', 'tiled floor'] },
      { at: 's23', name: 'the calm buffet kitchen', drawn: ['extractor hood and heat lamp', 'giant pot on the range', 'rack of huge trays', 'one cook', 'tangerine tiles'] },
      { at: 's24', name: 'a normal restaurant kitchen', drawn: ['red and white tiles', 'ticket rail with orders', 'plated steaks', 'cook', 'board of 25 diners'] },
      { at: 's25', name: 'buffet kitchen at full speed', drawn: ['giant pot', 'rack of huge trays', 'one cook', 'board of 200 diners'] },
      { at: 's26', name: 'empty waiter station', drawn: ['waiter station', 'apron on a hook', 'PLEASE SERVE YOURSELF sign', 'diners at the buffet behind'] },
      { at: 's27', name: "manager's office at night", drawn: ['staff board with three badges', 'wall clock', 'desk with coins', 'manager'] },
    ],
    sfx: [['s22:two', 'softpop', 0.3], ['s22:notice', 'tick', 0.3], ['s23:calm', 'whoosh', 0.3], ['s23:huge', 'thud', 0.3], ['s24:25', 'tick', 0.25], ['s25:200', 'riser', 0.3], ['s26:waiters', 'pop', 0.3], ['s26:serving', 'softpop', 0.3], ['s27:lower', 'coin', 0.35]] }),
  makePiece('sb-bulk', 'Story Short bulk buying: you pile chicken on with tongs, wonder how they afford it (thought bubble), buy ONE pack at a mint supermarket, a loading dock full of trucks of dinner rolls pulls back to show the scale (85 MILLION ROLLS A YEAR), crates of chicken stack floor to ceiling in the cold room (47 MILLION LB), and price tags on a roll and chicken shrink (BUY MORE, PAY LESS EACH)', {
    canvas: 'tall', mood: 'light', Component: SbBulk,
    beats: [...beat('s28', ['', 'chicken', 'wonder', 'afford']), ...beat('s29', ['', 'buy']), ...beat('s30', ['', 'biggest', 'companies', '85', 'million', 'rolls']), ...beat('s31', ['', '47', 'pounds']), ...beat('s32', ['', 'every', 'less'])],
    scenes: [
      { at: 's28', name: 'chicken on your plate', drawn: ['your two hands', 'tongs', 'chicken landing', 'blurred buffet line'] },
      { at: 's29', name: 'supermarket aisle', drawn: ['shelves of packs', 'mint walls', 'one pack of chicken in your hand', 'tiled floor'] },
      { at: 's30', name: 'loading dock', drawn: ['three open trucks full of roll boxes', 'brick wall', 'sky and sun', 'worker carrying a box'] },
      { at: 's31', name: 'cold room', drawn: ['crates of chicken stacking up', 'icy walls', 'cold light'] },
      { at: 's32', name: 'price tags', drawn: ['dinner roll on a plate', 'chicken on a plate', 'shrinking price tags', 'down arrow'] },
    ],
    sfx: [['s28:chicken', 'softpop', 0.3], ['s28:afford', 'pop', 0.3], ['s29:buy', 'click', 0.3], ['s30:million', 'whoosh', 0.3], ['s30:rolls', 'ding', 0.3], ['s31:47', 'thump', 0.3], ['s32:less', 'swish', 0.3]] }),
  makePiece('sb-room', 'Story Short room + twist: plate 3 in a plum booth, your belt strains (hands-only, let it out a notch), the camera looks around the dining room — the woman with one small plate leaves, the man by the window sips coffee, the kids eat fries and dessert — then the twist card: 20 diners, only 1 in 20 beats the buffet, the rest eat what they paid or less, and coins flow from the 19 to your plates', {
    canvas: 'tall', mood: 'light', Component: SbRoom,
    beats: [...beat('s33', ['', 'three', 'belt', 'tight']), ...beat('s34', ['', 'around']), ...beat('s35', ['', 'small', 'left']), ...beat('s36', ['', 'coffee']), ...beat('s37', ['', 'fries', 'dessert']),
      ...beat('s38', ['', 'twist', 'owners', '1', '20', 'loses']), ...beat('s39', ['', 'everyone', 'paid', 'less']), ...beat('s40', ['', 'tonight', '1', 'nineteen', 'plates'])],
    scenes: [
      { at: 's33', name: 'plum booth', drawn: ['plum booth seat', 'pendant lamps', 'table with plates', 'framed picture'] },
      { at: 's33:belt', name: 'your belt up close', drawn: ['belt and buckle', 'your two hands', 'blue shirt'] },
      { at: 's34', name: 'the dining room', drawn: ['big sunny window', 'three tables of diners', 'DESSERTS sign', 'pendant lamps', 'tiled floor'] },
      { at: 's38', name: '1 in 20 card', drawn: ['twenty diner icons', 'plates under them', 'coins flowing', 'spotlight'] },
    ],
    sfx: [['s33:three', 'softpop', 0.3], ['s33:tight', 'click', 0.3], ['s34:around', 'whoosh', 0.25], ['s35:left', 'swish', 0.25], ['s37:fries', 'softpop', 0.25], ['s38:twist', 'riser', 0.35], ['s38:1', 'ding', 0.35], ['s39:everyone', 'tick', 0.25], ['s40:nineteen', 'coin', 0.35], ['s40:plates', 'softpop', 0.3]] }),
  makePiece('sb-end', 'Story Short ending: you lean back three plates high, completely full — the lights drop (YOU STILL LOST), the manager counts the cash at the till with the same smile, a wide of the full dining room with you eating like everyone else, night outside under the glowing marquee as she waves you off (WHO REALLY WON?), a teaser on the couch (a free trial asking for your card), then back to the sunny entrance and the $20 bill', {
    canvas: 'tall', mood: 'light', Component: SbEnd,
    beats: [...beat('s41', ['', 'full', 'lot', 'lost']), ...beat('s42', ['', 'never', 'less', 'just', 'everyone']), ...beat('s43', ['', 'won', 'buffet']), ...beat('cta', ['', 'free', 'card', 'follow'])],
    scenes: [
      { at: 's41', name: 'plum booth, lights down', drawn: ['plum booth', 'three plates stacked', 'table', 'spotlight'] },
      { at: 's42', name: 'the till', drawn: ['cash register', 'stack of bills', 'counter', 'pendant lamps', 'manager'] },
      { at: 's42:everyone', name: 'full dining room', drawn: ['long table of diners eating', 'background diners', 'window', 'pendant lamps'] },
      { at: 's43', name: 'outside at night', drawn: ['glowing marquee', 'lit doorway', 'stars', 'manager waving'] },
      { at: 'cta', name: 'living room couch', drawn: ['red couch', 'phone with a free trial', 'card on screen'] },
    ],
    sfx: [['s41:lot', 'softpop', 0.3], ['s41:lost', 'thud', 0.4], ['s42', 'cash', 0.35], ['s43:won', 'chime', 0.3], ['cta:free', 'pop', 0.3], ['cta:card', 'click', 0.3], ['cta:follow', 'whoosh', 0.3]] }),
]
