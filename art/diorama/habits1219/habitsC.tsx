// ============================================================
// "10 Money Habits That Keep You Broke" (2026-12-19) — habit 6 (never investing), 7 (keeping up with others),
// 8 (not tracking your money). Shot per phrase (owner rule r165): each phrase cuts to its own fully dressed set.
// Backgrounds stay still; motion only from story events on cue words (scene gate).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf, type At } from '../story/kit'
import { NumberCard, beat, S } from './habitsA'
import { Room, Window, Plant } from './habitsB'
import { INK, GOLD, GOLD_D, RED, GREEN, BB, pop, spring, Shadow, Label, Coin, Cash, Phone, BalanceScreen, Wallet, Car, Jar, CreditCard, Sparkle, arc } from './props'

const P = (x: number, y: number, s = 1.3): At => ({ x, y, scale: s })
// # a calm push-in per shot (cuts are hard; each shot gets its own gentle move)
const push = (f: number, a: number, b: number, x = 540, y = 960, z0 = 1, z1 = 1.05) => ({ x, y, z: lerp(z0, z1, easeInOut(clamp01((f - a) / Math.max(1, b - a)))) })

// ------------------------------------------------------------ shared scenery bits
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#4FA86A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={90} />
    <rect x={-16} y={-200} width={32} height={204} fill="#6A4A2A" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-260} r={110} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={-60} cy={-300} r={64} fill="#5FB87A" stroke={INK} strokeWidth={4} />
    <circle cx={56} cy={-310} r={56} fill="#5FB87A" stroke={INK} strokeWidth={4} />
  </g>
)
const House: React.FC<{ x: number; y: number; s?: number; wall?: string; roof?: string; big?: boolean }> = ({ x, y, s = 1, wall = '#F4E2C8', roof = '#C8604A', big }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={big ? 300 : 200} />
    <rect x={big ? -280 : -180} y={big ? -420 : -260} width={big ? 560 : 360} height={big ? 420 : 260} fill={wall} stroke={INK} strokeWidth={6} />
    <path d={big ? 'M-320 -416 L0 -620 L320 -416Z' : 'M-210 -256 L0 -400 L210 -256Z'} fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {(big ? [-200, -70, 70, 200] : [-110, 110]).map((wx) => <g key={wx}><rect x={wx - 40} y={big ? -380 : -220} width={80} height={90} rx={6} fill="#FFE39A" stroke={INK} strokeWidth={4} />{big && <rect x={wx - 40} y={-240} width={80} height={90} rx={6} fill="#FFE39A" stroke={INK} strokeWidth={4} />}</g>)}
    <rect x={-40} y={-130} width={80} height={130} rx={6} fill="#7A4A2A" stroke={INK} strokeWidth={5} /><circle cx={24} cy={-64} r={6} fill={GOLD} />
    {big && <><rect x={-300} y={-24} width={600} height={24} fill="#E8E0D0" stroke={INK} strokeWidth={4} />{[-250, 250].map((px) => <rect key={px} x={px - 14} y={-416} width={28} height={392} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}</>}
  </g>
)
const Fence: React.FC<{ x0: number; x1: number; y: number; c?: string }> = ({ x0, x1, y, c = '#FFFDF4' }) => (
  <g>{Array.from({ length: Math.floor((x1 - x0) / 46) + 1 }, (_, i) => <path key={i} d={`M${x0 + i * 46 - 16} ${y} V${y - 120} L${x0 + i * 46} ${y - 140} L${x0 + i * 46 + 16} ${y - 120} V${y}Z`} fill={c} stroke={INK} strokeWidth={4} />)}
    <rect x={x0 - 20} y={y - 96} width={x1 - x0 + 40} height={16} fill={c} stroke={INK} strokeWidth={4} /><rect x={x0 - 20} y={y - 44} width={x1 - x0 + 40} height={16} fill={c} stroke={INK} strokeWidth={4} /></g>
)
// # a banknote with flapping wings (money flying away) — the flap is driven by the shot's own clock, not a loop on f
const WingBill: React.FC<{ x: number; y: number; s?: number; flap: number; rot?: number; o?: number }> = ({ x, y, s = 1, flap, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d={`M-20 -20 Q-90 ${-70 - 40 * flap} -130 ${-20 - 50 * flap} Q-80 0 -20 10Z`} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <path d={`M20 -20 Q90 ${-70 - 40 * flap} 130 ${-20 - 50 * flap} Q80 0 20 10Z`} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <Cash x={0} y={0} s={0.7} n={1} />
  </g>
)
// # a flap phase that advances only while the shot runs (eased steps from the cue, so no endless loop on f)
const flapOf = (f: number, a: number, k = 0) => 0.5 - 0.5 * Math.cos(clamp01((f - a) / 90) * Math.PI * 14 + k)

// ============================================================ HABIT 6: never investing
// # bedroom (s22 → "missing"): you stuff your cash under the mattress and into a CASH shoebox
// # backyard ("missing out"): over the fence your neighbour's money tree drops coins; you stand holding your shoebox
// # snowy hill ("compound growth"): a coin snowball rolls downhill and grows bigger and bigger
const H6: React.FC<PieceProps> = ({ f, c }) => {
  const n6 = c('s21'), s22 = c('s22'), investing = c('s22:investing'), s23 = c('s23'), cash = c('s23:cash'), missing = c('s23:missing'), potential = c('s23:potential'), compound = c('s23:compound'), growth = c('s23:growth'), end = c('s24')
  const shot = cut(f, [[n6, 'card'], [s22, 'bed'], [missing, 'yard'], [compound, 'snow']] as [number, string][])
  if (shot === 'card') return <Shot cam={{ x: 540, y: 960, z: 1 }}><NumberCard f={f} at={n6} n={6} /><Grade id="h6n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  if (shot === 'bed') {
    // # owner 2026-12-20: "what was the bed?" — make it read: you stand at the FOOT of the bed, the mattress lifts up on
    // # your side (hinged at the headboard) and shows bundles of cash hidden underneath; you push one more stack in
    const hero = P(900, 1440, 1.3)
    const pose = act(f, [[s22, 'reachDown', 'smug'], [s23, 'reachDown', 'smiling'], [cash, 'holdUp', 'smug']])
    const hand = handOf(pose, hero)
    const lift = pop(f, s22, 12)
    const stacks = Math.min(6, 2 + Math.floor(clamp01((f - s22) / 50) * 4))
    return <Shot cam={push(f, s22, missing, 540, 990, 1.0, 1.05)}>
      <Room id="h6a" wall={['#3E4A78', '#5A6494']} floor={['#7A5A44', '#5A4232']}>
        <Window x={600} y={180} w={360} h={400} sky={['#141C38', '#2E3A66']} id="h6a-sky" night />
        <circle cx={880} cy={260} r={34} fill="#FFF2C8" />
        <rect x={110} y={240} width={220} height={170} fill="#C8902A" stroke={INK} strokeWidth={5} /><rect x={124} y={254} width={192} height={142} fill="#7AB8E0" /><circle cx={220} cy={330} r={34} fill="#FFE39A" />
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={80 + i * 52} cy={140 + Math.sin(i * 0.6) * 14} r={9} fill={['#FFD66A', '#FF8AB0', '#8AE0FF'][i % 3]} />)}
        <rect x={380} y={420} width={170} height={12} fill="#7A4A2A" />{[0, 1, 2, 3].map((i) => <rect key={i} x={390 + i * 38} y={350 - (i % 2) * 14} width={30} height={70 + (i % 2) * 14} fill={['#C8443A', '#3A6A9A', '#E8B04A', '#4F9A5A'][i]} stroke={INK} strokeWidth={2} />)}
      </Room>
      {/* bed: headboard on the LEFT, foot towards you on the right */}
      <rect x={40} y={900} width={70} height={400} rx={12} fill="#8A5A3A" stroke={INK} strokeWidth={6} />
      <rect x={60} y={1180} width={700} height={120} rx={14} fill="#8A5A3A" stroke={INK} strokeWidth={6} />
      {/* bed base (box spring) with the cash bundles lying on it, revealed when the mattress lifts */}
      <rect x={110} y={1140} width={640} height={44} rx={10} fill="#D8D0C0" stroke={INK} strokeWidth={4} />
      {Array.from({ length: stacks }, (_, i) => <Cash key={i} x={260 + i * 80} y={1124} s={0.55} n={3} o={pop(f, s22 + 6 + i * 8, 6)} />)}
      {/* the mattress, hinged at the headboard, lifts at the foot end */}
      <g transform={`rotate(${-14 * lift} 110 1140)`}>
        <rect x={110} y={1060} width={650} height={80} rx={20} fill="#F4F0E8" stroke={INK} strokeWidth={6} />
        <rect x={130} y={1010} width={180} height={60} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <path d="M330 1060 Q540 1040 760 1070 V1140 H330Z" fill="#6A8AD0" stroke={INK} strokeWidth={5} />
      </g>
      {/* the stack in your hand going under the mattress */}
      {f < cash && <Cash x={2 * hero.x - hand.x - 10} y={hand.y + 10} s={0.55} n={3} />}
      {/* the CASH shoebox on the floor, filling up on "cash" */}
      <g transform="translate(470 1400)"><Shadow x={0} y={6} rx={120} /><rect x={-110} y={-90} width={220} height={90} fill="#E8D8B8" stroke={INK} strokeWidth={5} /><rect x={-116} y={-104} width={232} height={22} fill="#D8C49A" stroke={INK} strokeWidth={4} /><text y={-30} textAnchor="middle" fill={INK} style={BB(40)}>CASH</text>
        {f >= cash && <Cash x={0} y={-110} s={0.55 * spring(f, cash, 10)} n={3} />}</g>
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {f >= cash && <Cash x={hand.x - 10} y={hand.y - 10} s={0.5} n={2} rot={-10} />}
      <Grade id="h6a-g" tint="#8A9AFF" tintO={0.06} vig={0.42} />
    </Shot>
  }
  if (shot === 'yard') {
    // # over the fence: the neighbour's money tree drops coins into a basket that keeps filling; you hold your box
    const hero = P(250, 1440, 1.3)
    const pose = act(f, [[missing, 'hold', 'thinking'], [potential, 'lookFar', 'worried']])
    const hand = handOf(pose, hero)
    return <Shot cam={push(f, missing, compound, 560, 980, 1.0, 1.05)}>
      <Room id="h6b" wall={['#8AC8F0', '#FFF0D0']} floor={['#7CC48A', '#5AA46A']} floorY={1300}>
        {[[200, 260], [760, 200]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx} ${cy})`}><ellipse rx={120} ry={34} fill="#FFFFFF" /><ellipse cx={50} cy={-22} rx={80} ry={30} fill="#FFFFFF" /></g>)}
        <circle cx={940} cy={200} r={70} fill="#FFF3B0" />
        <House x={820} y={1000} s={0.9} wall="#D8E8FF" roof="#2E8A7A" />
        <path d="M0 900 Q300 820 600 900 Q850 960 1080 880 V1000 H0Z" fill="#9FD8A8" />
      </Room>
      {/* neighbour's money tree: coins drop into a basket on "missing out", more on "potential benefits" */}
      <g transform="translate(700 1290)">
        <Shadow x={0} y={4} rx={150} />
        <rect x={-24} y={-330} width={48} height={334} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={-430} r={170} fill="#4FA86A" stroke={INK} strokeWidth={6} />
        <circle cx={-100} cy={-470} r={100} fill="#5FB87A" stroke={INK} strokeWidth={5} /><circle cx={100} cy={-480} r={90} fill="#5FB87A" stroke={INK} strokeWidth={5} />
        {[[-110, -430], [-30, -520], [60, -440], [120, -380], [-60, -360], [20, -400]].map(([cx, cy], i) => <Coin key={i} x={cx} y={cy} s={0.9} o={pop(f, missing + i * 3, 6)} />)}
        {Array.from({ length: 5 }, (_, k) => { const a = missing + 10 + k * 8, t = clamp01((f - a) / 14); return f >= a ? <Coin key={k} x={-40 + k * 20} y={lerp(-360, -50, t * t)} s={0.7} spin={t * 6} /> : null })}
        <path d="M120 -10 H280 L260 0 H140Z" fill="#C8904A" /><g transform="translate(200 0)"><path d="M-90 -70 H90 L70 0 H-70Z" fill="#C8904A" stroke={INK} strokeWidth={5} />{Array.from({ length: Math.min(6, Math.floor(clamp01((f - missing) / 50) * 6)) }, (_, k) => <Coin key={k} x={-50 + (k % 3) * 50} y={-80 - Math.floor(k / 3) * 22} s={0.6} />)}</g>
      </g>
      <Label x={700} y={700} text="INVESTED" bg={GREEN} ink="#FFFFFF" o={pop(f, potential, 8)} s={0.8} />
      <Fence x0={20} x1={520} y={1310} />
      {/* you, behind the fence, holding the CASH box: it stays the same */}
      <Cast who="hero" pose={pose} at={hero} f={f} />
      <g transform={`translate(${hand.x + 20} ${hand.y + 20})`}><rect x={-70} y={-50} width={140} height={60} fill="#E8D8B8" stroke={INK} strokeWidth={4} /><text y={-8} textAnchor="middle" fill={INK} style={BB(30)}>CASH</text></g>
      <Grade id="h6b-g" tint="#FFE0A0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  // # snowy hill: a coin snowball rolls down and grows on "compound growth"
  const t = clamp01((f - compound) / Math.max(1, end - compound))
  const bx = lerp(180, 860, easeInOut(t)), by = lerp(700, 1300, easeInOut(t))
  const r = lerp(40, 200, t * t)
  return <Shot cam={push(f, compound, end, 540, 980, 1.0, 1.04)}>
    <Room id="h6c" wall={['#9AC8F0', '#E8F4FF']} floor={['#F4F8FF', '#D8E4F4']} floorY={1340}>
      {/* mountains, pines, a cabin with smoke */}
      <path d="M-40 900 L240 420 L520 900Z" fill="#B8CCE8" stroke={INK} strokeWidth={5} /><path d="M170 540 L240 420 L310 540 L270 520 L240 560 L210 520Z" fill="#FFFFFF" />
      <path d="M420 900 L760 360 L1120 900Z" fill="#A8BCE0" stroke={INK} strokeWidth={5} /><path d="M680 490 L760 360 L840 490 L800 470 L760 510 L720 470Z" fill="#FFFFFF" />
      {[[80, 980], [980, 960], [900, 1040]].map(([px, py], i) => <g key={i} transform={`translate(${px} ${py})`}><path d="M0 -180 L70 0 H-70Z" fill="#2E7A54" stroke={INK} strokeWidth={4} /><path d="M0 -240 L50 -110 H-50Z" fill="#3A8A60" stroke={INK} strokeWidth={4} /><rect x={-10} y={0} width={20} height={30} fill="#6A4A2A" /></g>)}
      <g transform="translate(960 1260)"><rect x={-90} y={-120} width={180} height={120} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><path d="M-110 -116 L0 -190 L110 -116Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-24} y={-80} width={48} height={60} fill="#FFE39A" stroke={INK} strokeWidth={4} /></g>
    </Room>
    {/* the slope */}
    <path d="M0 640 Q400 760 700 1060 Q860 1220 1080 1300 V1340 H0Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    {/* dressing on the slope (stills check 2026-12-20: the snow read as blank): pines, a fence line, a sled, footprints */}
    {[[90, 760, 0.7], [330, 850, 0.8], [560, 1010, 0.9], [120, 1260, 1.1], [380, 1330, 1.0]].map(([px, py, sc], i) => <g key={i} transform={`translate(${px} ${py}) scale(${sc})`}><path d="M0 -150 L60 0 H-60Z" fill="#2E7A54" stroke={INK} strokeWidth={4} /><path d="M0 -200 L44 -90 H-44Z" fill="#3A8A60" stroke={INK} strokeWidth={4} /><path d="M-30 -110 L30 -110" stroke="#FFFFFF" strokeWidth={8} /><rect x={-8} y={0} width={16} height={22} fill="#6A4A2A" /></g>)}
    {Array.from({ length: 7 }, (_, k) => <g key={k}><rect x={600 + k * 70} y={1380 + k * 6} width={12} height={70} fill="#8A5A3A" stroke={INK} strokeWidth={3} /></g>)}
    <path d="M600 1400 L1080 1440 M600 1425 L1080 1465" stroke="#8A5A3A" strokeWidth={6} />
    <g transform="translate(250 1500)"><path d="M-80 0 H70 q20 0 20 -20" stroke="#C8443A" strokeWidth={10} fill="none" /><rect x={-70} y={-30} width={130} height={24} rx={8} fill="#E8556A" stroke={INK} strokeWidth={4} /></g>
    {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={460 + k * 40} cy={1540 - k * 16} rx={10} ry={6} fill="#C8D8F0" />)}
    {/* the track it leaves */}
    <path d={`M180 ${700 + 40} Q${(180 + bx) / 2} ${(740 + by) / 2 + 40} ${bx} ${by + r * 0.6}`} stroke="#C8D8F0" strokeWidth={lerp(10, 40, t)} fill="none" strokeLinecap="round" />
    {/* the snowball, studded with coins, grows as it rolls */}
    <g transform={`translate(${bx} ${by - r * 0.4}) rotate(${t * 720})`}>
      <circle r={r} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 3 + Math.floor(t * 9) }, (_, k) => { const a = k * 2.4, rr = r * (0.3 + (k % 3) * 0.22); return <Coin key={k} x={Math.cos(a) * rr} y={Math.sin(a) * rr} s={lerp(0.5, 1.2, t)} /> })}
    </g>
    <Label x={540} y={520} text="COMPOUND GROWTH" bg={GOLD} o={pop(f, growth, 8)} s={0.8} />
    <Grade id="h6c-g" tint="#CFE4FF" tintO={0.05} vig={0.28} />
  </Shot>
}

// ============================================================ HABIT 7: keeping up with others
const H7: React.FC<PieceProps> = ({ f, c }) => {
  const n7 = c('s24'), s25 = c('s25'), lifestyles = c('s25:lifestyles'), s26 = c('s26'), afford = c('s26:afford'), car = c('s26:car'), luxury = c('s26:luxury'), or = c('s26:or'), latest = c('s26:latest'), mean = c('s26:mean'), too = c('s26:too')
  const s27 = c('s27'), match = c('s27:match'), drain = c('s27:drain'), account = c('s27:account'), s28 = c('s28'), building = c('s28:building'), own = c('s28:own'), not = c('s28:not'), wealthy = c('s28:wealthy'), end = c('s29')
  const shot = cut(f, [[n7, 'card'], [s25, 'fence'], [s26, 'car'], [luxury, 'beach'], [or, 'phone'], [mean, 'you'], [s27, 'dealer'], [drain, 'drain'], [s28, 'build']] as [number, string][])
  if (shot === 'card') return <Shot cam={{ x: 540, y: 960, z: 1 }}><NumberCard f={f} at={n7} n={7} /><Grade id="h7n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  // # a sunny suburban street used by the fence shot (wide) and the driveway shot (closer, from the neighbour's side)
  const Suburb = ({ id }: { id: string }) => <Room id={id} wall={['#8AC8F0', '#FFF0D8']} floor={['#9A9AA2', '#7A7A84']} floorY={1320}>
    {[[160, 220], [820, 280]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx} ${cy})`}><ellipse rx={110} ry={30} fill="#FFFFFF" /><ellipse cx={46} cy={-20} rx={72} ry={28} fill="#FFFFFF" /></g>)}
    <path d="M0 960 Q300 880 640 950 Q880 1000 1080 930 V1100 H0Z" fill="#9FD8A8" />
    <rect x={0} y={1100} width={1080} height={220} fill="#7CC48A" />
  </Room>
  if (shot === 'fence') {
    // # your small house and the neighbour's big house side by side; you peek over the fence at their new car
    const pose = act(f, [[s25, 'lookFar', 'thinking'], [lifestyles, 'scratchHead', 'worried']])
    return <Shot cam={push(f, s25, s26, 540, 980, 1.0, 1.05)}>
      <Suburb id="h7a" />
      <House x={230} y={1110} s={0.8} wall="#F4E2C8" roof="#C8604A" />
      <House x={780} y={1110} s={0.72} wall="#FFFFFF" roof="#3A3E58" big />
      <Tree x={480} y={1110} s={0.75} />
      <Car x={780} y={1290} s={0.75} c="#D03A3A" sport f={f} />
      {[0, 1, 2].map((i) => <Sparkle key={i} x={680 + i * 100} y={1150 - (i % 2) * 40} s={0.6} o={pop(f, lifestyles + i * 3, 6)} />)}
      <Fence x0={20} x1={500} y={1320} />
      <Cast who="hero" pose={pose} at={P(330, 1440, 1.25)} f={f} flip />
      <Grade id="h7a-g" tint="#FFE0A0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'car') {
    // # the neighbour polishes the shiny sports car in the driveway ("expensive car")
    return <Shot cam={push(f, s26, luxury, 600, 1060, 1.12, 1.2)}>
      <Suburb id="h7b" />
      <House x={560} y={1110} s={0.85} wall="#FFFFFF" roof="#3A3E58" big />
      <Plant x={160} y={1310} s={0.9} /><Plant x={980} y={1310} s={0.9} />
      <rect x={200} y={1300} width={700} height={40} fill="#C8C4CC" stroke={INK} strokeWidth={4} />
      <Car x={600} y={1400} s={1.1 * (f >= car ? 1 : 0.98)} c="#D03A3A" sport f={f} />
      {[0, 1, 2, 3].map((i) => <Sparkle key={i} x={440 + i * 110} y={1240 - (i % 2) * 50} s={0.8} o={pop(f, car + i * 3, 6)} />)}
      <Cast who="rrRich" pose={act(f, [[s26, 'confident', 'smug'], [afford, 'present', 'smug'], [car, 'thumbsUp', 'smug']])} at={P(220, 1450, 1.2)} f={f} />
      <Grade id="h7b-g" tint="#FFE0A0" tintO={0.05} vig={0.28} />
    </Shot>
  }
  if (shot === 'beach') {
    // # luxury holidays: a sunny resort beach; the neighbour lounges with a drink under a palm
    return <Shot cam={push(f, luxury, or, 540, 980, 1.0, 1.06)}>
      <Room id="h7c" wall={['#5AC8F8', '#BDEBFF']} floor={['#F8E0A8', '#E8C880']} floorY={1240}>
        <circle cx={860} cy={240} r={90} fill="#FFF3B0" />
        <rect x={0} y={900} width={1080} height={340} fill="#3AA8D8" /><path d="M0 960 H1080 M0 1040 H1080" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} />
        {/* resort hotel + yacht on the horizon */}
        <rect x={60} y={620} width={340} height={280} fill="#FFFFFF" stroke={INK} strokeWidth={5} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={84 + (k % 4) * 80} y={644 + Math.floor(k / 4) * 84} width={56} height={56} rx={4} fill="#9AD8F0" stroke={INK} strokeWidth={3} />)}
        <g transform="translate(760 900)"><path d="M-120 0 L120 0 L90 40 H-90Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-50} y={-40} width={100} height={40} fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>
      </Room>
      {/* palm tree */}
      <g transform="translate(860 1300)"><path d="M0 0 Q-30 -300 30 -560" stroke="#8A5A3A" strokeWidth={34} fill="none" />{[-60, -20, 20, 60, 100].map((a, i) => <path key={i} d={`M30 -560 q${a * 2} ${-40 + Math.abs(a)} ${a * 4} ${60 + Math.abs(a)}`} stroke="#2E8A4A" strokeWidth={30} fill="none" strokeLinecap="round" />)}</g>
      {/* parasol + deck chair + drink */}
      <path d="M320 1300 V880" stroke={INK} strokeWidth={8} /><path d="M120 900 Q320 760 520 900Z" fill={RED} stroke={INK} strokeWidth={5} /><path d="M220 860 L320 900 L420 860" stroke="#FFFFFF" strokeWidth={10} fill="none" />
      <path d="M180 1310 L260 1180 L520 1180 L560 1310" stroke={INK} strokeWidth={8} fill="none" /><rect x={250} y={1160} width={280} height={30} rx={10} fill="#4AB8D8" stroke={INK} strokeWidth={4} />
      <g transform="translate(640 1260)"><rect x={-40} y={0} width={80} height={60} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><path d="M-20 0 L-24 -60 H24 L20 0Z" fill="#FF8A5A" stroke={INK} strokeWidth={4} /><path d="M10 -60 L30 -100" stroke={INK} strokeWidth={4} /></g>
      <Cast who="rrRich" pose={act(f, [[luxury, 'relax', 'smug'], [luxury + 20, 'waveA', 'smiling']])} at={P(400, 1420, 1.15)} f={f} />
      <Grade id="h7c-g" tint="#FFE6A8" tintO={0.06} vig={0.25} />
    </Shot>
  }
  if (shot === 'phone') {
    // # "the latest phone": close on the neighbour at a cafe table, showing off a shiny new phone
    const pose = act(f, [[or, 'holdUp', 'smug']])
    const hero = P(540, 1500, 1.5)
    const hand = handOf(pose, hero)
    return <Shot cam={{ x: 540, y: 960, z: 1 }}>
      <Room id="h7d" wall={['#F4D8B8', '#E8B88A']} floor={['#8A5A3A', '#6A4228']}>
        {/* cafe: menu board, pendant lamps, shelves of cups, plants */}
        <rect x={120} y={200} width={420} height={260} rx={12} fill="#2E4A3E" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <rect key={k} x={160} y={250 + k * 50} width={240 - k * 30} height={14} rx={7} fill="#F4F1E6" opacity={0.8} />)}
        {[640, 860].map((lx) => <g key={lx}><path d={`M${lx} 0 V180`} stroke={INK} strokeWidth={4} /><path d={`M${lx - 60} 230 Q${lx} 160 ${lx + 60} 230Z`} fill={GOLD_D} stroke={INK} strokeWidth={4} /><circle cx={lx} cy={300} r={120} fill="#FFE6B0" opacity={0.18} /></g>)}
        <rect x={600} y={480} width={400} height={14} fill="#7A4A2A" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${620 + k * 76} 480 v-46 h50 v46`} fill="#FFFDF4" stroke={INK} strokeWidth={3} />)}
      </Room>
      <Plant x={140} y={1300} s={1.0} />
      <Cast who="rrRich" pose={pose} at={hero} f={f} />
      <Phone x={hand.x} y={hand.y - 80} s={1.0 * spring(f, latest, 10) || 1} glow={pop(f, latest, 8)}><rect x={-62} y={-116} width={124} height={232} rx={12} fill="#8A4AD8" /><circle cx={0} cy={-20} r={44} fill="#FFFFFF" opacity={0.3} /><rect x={-40} y={50} width={80} height={14} rx={7} fill="#FFFFFF" opacity={0.6} /></Phone>
      {[0, 1, 2].map((i) => <Sparkle key={i} x={hand.x - 120 + i * 120} y={hand.y - 300 - (i % 2) * 40} s={0.8} o={pop(f, latest + i * 3, 6)} />)}
      <Label x={hand.x} y={hand.y - 330} text="NEW" bg={GOLD} o={pop(f, latest, 8)} s={0.8} />
      <Grade id="h7d-g" tint="#FFD8A0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'you') {
    // # "doesn't mean you need them too": you at home on your sofa, shaking your head, your old car outside the window
    return <Shot cam={push(f, mean, s27, 540, 1000, 1.05, 1.1)}>
      <Room id="h7e" wall={['#E8DCC8', '#D4C0A0']} floor={['#B88A5A', '#94683E']}>
        <Window x={560} y={180} w={420} h={440} sky={['#9AD0F0', '#FFE8C0']} id="h7e-sky" />
        <rect x={120} y={260} width={220} height={160} fill="#C8902A" stroke={INK} strokeWidth={4} /><rect x={132} y={272} width={196} height={136} fill="#8AC4A0" /><path d="M140 400 L210 330 L260 370 L320 300" stroke="#FFFFFF" strokeWidth={6} fill="none" />
      </Room>
      <Plant x={980} y={1300} s={0.9} />
      <g transform="translate(260 1300) scale(0.9)"><rect x={-220} y={-200} width={440} height={130} rx={40} fill="#4A7AB0" stroke={INK} strokeWidth={6} /><rect x={-240} y={-110} width={480} height={90} rx={30} fill="#4A7AB0" stroke={INK} strokeWidth={6} /></g>
      <Cast who="hero" pose={act(f, [[mean, 'crossNoA', 'smiling', 'crossNoB', 8], [too, 'confident', 'smiling']])} at={P(560, 1440, 1.3)} f={f} />
      <Grade id="h7e-g" tint="#FFE0A0" tintO={0.05} vig={0.3} />
    </Shot>
  }
  if (shot === 'dealer') {
    // # "trying to match": you at the car showroom, tapping your card for a sports car like the neighbour's
    const hero = P(300, 1440, 1.3)
    const pose = act(f, [[s27, 'point', 'smiling'], [match, 'offer', 'smiling']])
    const hand = handOf(pose, hero)
    return <Shot cam={push(f, s27, drain, 560, 980, 1.0, 1.05)}>
      <Room id="h7f" wall={['#E8EEF4', '#C8D4E0']} floor={['#F4F6FA', '#D8DCE4']}>
        {/* big showroom windows, SALE banner, spotlights */}
        {[0, 1, 2].map((k) => <rect key={k} x={60 + k * 330} y={160} width={300} height={560} fill="#BFE4FF" stroke={INK} strokeWidth={6} />)}
        {[0, 1, 2].map((k) => <path key={k} d={`M${120 + k * 330} 180 l80 80 M${120 + k * 330} 260 l40 40`} stroke="#FFFFFF" strokeWidth={10} opacity={0.7} />)}
        {[220, 540, 860].map((lx) => <g key={lx}><rect x={lx - 30} y={90} width={60} height={30} rx={8} fill={INK} /><path d={`M${lx - 30} 120 L${lx - 160} 1300 H${lx + 160} L${lx + 30} 120Z`} fill="#FFFFFF" opacity={0.12} /></g>)}
        <rect x={0} y={760} width={1080} height={20} fill="#8A98A6" />
      </Room>
      <g transform="translate(660 1240)"><ellipse rx={360} ry={50} fill="#D8DCE4" stroke={INK} strokeWidth={5} /></g>
      <Car x={660} y={1300} s={1.0} c="#E8B04A" sport f={f} />
      {[0, 1, 2].map((i) => <Sparkle key={i} x={520 + i * 140} y={1110 - (i % 2) * 40} s={0.8} o={pop(f, match + i * 3, 6)} />)}
      <Cast who="csCashier" pose={act(f, [[s27, 'present', 'smiling'], [match + 10, 'thumbsUp', 'smiling']])} at={P(960, 1430, 1.1)} f={f} flip />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {f >= match && <CreditCard x={hand.x + 20} y={hand.y - 10} s={0.55} rot={-14} />}
      <Grade id="h7f-g" tint="#FFF0D0" tintO={0.04} vig={0.28} />
    </Shot>
  }
  if (shot === 'drain') {
    // # "drain your bank account": a bathtub labelled BANK of gold coins swirls down the plughole
    const t = clamp01((f - drain) / Math.max(1, s28 - drain))
    return <Shot cam={push(f, drain, s28, 540, 1000, 1.05, 1.12)}>
      <Room id="h7g" wall={['#CFE8F0', '#A8D0DC']} floor={['#E8EEF2', '#C8D4DC']}>
        {Array.from({ length: 48 }, (_, k) => <rect key={k} x={(k % 8) * 140} y={Math.floor(k / 8) * 140 + 80} width={136} height={136} fill="#FFFFFF" opacity={0.25} />)}
        <rect x={700} y={240} width={260} height={320} rx={20} fill="#BFE4FF" stroke="#E8E8E8" strokeWidth={14} />
        <path d="M200 300 V420" stroke="#C8C8D0" strokeWidth={14} /><circle cx={200} cy={280} r={40} fill="#D8D8E0" stroke={INK} strokeWidth={5} />
        <rect x={60} y={640} width={200} height={14} fill="#8A98A6" />{[0, 1, 2].map((k) => <rect key={k} x={80 + k * 60} y={590} width={40} height={50} rx={6} fill={['#FF8AB0', '#8AE0FF', GOLD][k]} stroke={INK} strokeWidth={3} />)}
      </Room>
      {/* the tub */}
      <g transform="translate(540 1260)">
        <path d="M-420 -300 H420 Q420 0 300 40 H-300 Q-420 0 -420 -300Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <rect x={-440} y={-320} width={880} height={40} rx={20} fill="#F4F4F8" stroke={INK} strokeWidth={6} />
        {/* coin level drops and swirls into the drain */}
        <clipPath id="h7g-clip"><path d="M-400 -290 H400 Q400 -10 290 24 H-290 Q-400 -10 -400 -290Z" /></clipPath>
        <g clipPath="url(#h7g-clip)">
          <rect x={-420} y={lerp(-280, -20, t)} width={840} height={320} fill={GOLD} />
          {Array.from({ length: Math.round(lerp(22, 3, t)) }, (_, k) => { const a = k * 1.7 + t * 9, rr = lerp(380, 40, t) * ((k % 5) + 1) / 5; return <Coin key={k} x={Math.cos(a) * rr} y={lerp(-250, -10, t) + Math.sin(a) * 30} s={0.7} spin={a} /> })}
        </g>
        <ellipse cx={0} cy={0} rx={40} ry={12} fill={INK} />
        {[-300, 300].map((lx) => <path key={lx} d={`M${lx} 40 v40`} stroke={GOLD_D} strokeWidth={16} strokeLinecap="round" />)}
      </g>
      <Label x={540} y={880} text="BANK ACCOUNT" bg={RED} ink="#FFFFFF" o={pop(f, account - 4, 8)} s={0.85} />
      <Grade id="h7g-g" tint="#D0F0FF" tintO={0.04} vig={0.3} />
    </Shot>
  }
  // # build: "focus on building your own wealth": you lay gold bricks into your own little house; on "not looking
  // # wealthy" a fake gold crown drops off your head into the dust
  const bricks = Math.floor(clamp01((f - building) / Math.max(1, not - building)) * 12)
  const hero = P(260, 1440, 1.3)
  return <Shot cam={push(f, s28, end, 560, 1000, 1.02, 1.08)}>
    <Room id="h7h" wall={['#FFC890', '#FFF0D0']} floor={['#C8A070', '#A88050']} floorY={1300}>
      <circle cx={820} cy={300} r={110} fill="#FFF0B0" />
      <path d="M0 900 Q300 820 600 880 Q860 940 1080 860 V1300 H0Z" fill="#E8C890" />
      {/* scaffolding + crane in the back */}
      <g transform="translate(860 1300)"><path d="M0 0 V-700 M0 -680 H-300 M-260 -680 V-560" stroke="#E8B04A" strokeWidth={18} fill="none" /><rect x={-290} y={-560} width={60} height={40} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
      {[0, 1, 2].map((k) => <rect key={k} x={60 + k * 50} y={1240 - k * 20} width={44} height={20} fill="#C8904A" stroke={INK} strokeWidth={3} />)}
    </Room>
    {/* your house of gold bricks, rising row by row */}
    <g transform="translate(640 1300)">
      <Shadow x={0} y={4} rx={260} />
      {Array.from({ length: bricks }, (_, k) => { const row = Math.floor(k / 3), col = k % 3; return <rect key={k} x={-210 + col * 140 + (row % 2) * 30} y={-60 - row * 60} width={130} height={56} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /> })}
      {bricks >= 12 && <path d="M-250 -244 L0 -400 L250 -244Z" fill={GOLD_D} stroke={INK} strokeWidth={6} opacity={pop(f, not - 4, 8)} />}
    </g>
    <Label x={640} y={760} text="YOUR WEALTH" bg={GREEN} ink="#FFFFFF" o={pop(f, own, 8)} s={0.8} />
    <Cast who="hero" pose={act(f, [[s28, 'carry', 'smiling'], [building, 'reachDown', 'smiling'], [not, 'shrug', 'smiling'], [wealthy, 'confident', 'smug']])} at={hero} f={f} />
    {/* the fake crown falls off on "not looking wealthy" */}
    {(() => { const t = clamp01((f - not) / 14); return <g transform={`translate(${hero.x + lerp(0, 60, t)} ${lerp(hero.y - 360, 1420, t * t)}) rotate(${t * 80})`} opacity={1 - clamp01((f - wealthy - 10) / 10)}><path d="M-50 0 L-50 -50 L-25 -20 L0 -60 L25 -20 L50 -50 L50 0Z" fill={GOLD} stroke={INK} strokeWidth={4} /></g> })()}
    <Grade id="h7h-g" tint="#FFD08A" tintO={0.06} vig={0.28} />
  </Shot>
}

// ============================================================ HABIT 8: not tracking your money
const H8: React.FC<PieceProps> = ({ f, c }) => {
  const n8 = c('s29'), s30 = c('s30'), tracking = c('s30:tracking'), s31 = c('s31'), goes = c('s31:goes'), how = c('s31:how'), control = c('s31:control'), end = c('s32')
  const shot = cut(f, [[n8, 'card'], [s30, 'street'], [how, 'net']] as [number, string][])
  if (shot === 'card') return <Shot cam={{ x: 540, y: 960, z: 1 }}><NumberCard f={f} at={n8} n={8} /><Grade id="h8n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  if (shot === 'street') {
    // # night street: you walk along staring at your phone while banknotes sprout wings from your back pocket and fly off
    const hero = P(lerp(380, 520, clamp01((f - s30) / 90)), 1440, 1.3)
    const pose = act(f, [[s30, 'phone', 'neutral'], [goes, 'phone', 'smiling']])
    const pocket = { x: hero.x - 40, y: hero.y - 300 }
    return <Shot cam={push(f, s30, how, 560, 960, 1.0, 1.05)}>
      <Room id="h8a" wall={['#141C38', '#3A3A70']} floor={['#4A4A66', '#33334A']} floorY={1320}>
        {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 137) % 1080} cy={(k * 53) % 520 + 60} r={2 + (k % 3)} fill="#FFFFFF" opacity={0.5} />)}
        <circle cx={860} cy={220} r={60} fill="#FFF4D0" />
        {/* shops with lit windows + a lamp post */}
        {[[0, 560, '#5A4A8A'], [360, 500, '#4A5A8A'], [720, 600, '#6A4A7A']].map(([x, top, cc], i) => <g key={i}><rect x={x as number} y={top as number} width={360} height={1320 - (top as number)} fill={cc as string} stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={(x as number) + 40 + (k % 3) * 100} y={(top as number) + 60 + Math.floor(k / 3) * 150} width={70} height={100} rx={4} fill={(k + i) % 3 ? '#FFE39A' : '#2E2A5A'} stroke={INK} strokeWidth={3} />)}<rect x={(x as number) + 30} y={1000} width={300} height={40} fill={['#C8443A', '#2E8A7A', '#E8B04A'][i]} stroke={INK} strokeWidth={4} /></g>)}
        <g transform="translate(940 1320)"><path d="M0 0 V-560" stroke={INK} strokeWidth={12} /><rect x={-30} y={-590} width={60} height={34} rx={10} fill={INK} /><circle cx={0} cy={-550} r={16} fill="#FFE8A0" /><circle cx={0} cy={-500} r={180} fill="#FFE8A0" opacity={0.15} /></g>
      </Room>
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {/* the flying money: one note every few frames from your back pocket, up into the night */}
      {Array.from({ length: 7 }, (_, k) => { const a = tracking + k * 9, t = clamp01((f - a) / 50); return f >= a ? <WingBill key={k} x={pocket.x - t * (220 + k * 40)} y={pocket.y - t * (620 + k * 50)} s={lerp(0.5, 0.8, t)} flap={flapOf(f, a, k)} rot={-14 + k * 5} o={1 - clamp01((t - 0.85) / 0.15)} /> : null })}
      <Label x={540} y={420} text="WHERE DID IT GO?" bg={GOLD} o={pop(f, goes, 8)} s={0.75} />
      <Grade id="h8a-g" tint="#8A9AFF" tintO={0.06} vig={0.42} />
    </Shot>
  }
  // # park at dusk: you chase the flying notes with a butterfly net, swinging and missing ("how can you control it")
  const hero = P(lerp(260, 460, clamp01((f - how) / 40)), 1440, 1.3)
  const pose = act(f, [[how, 'runA', 'worried', 'runB', 8], [control, 'reachUp', 'shocked']])
  const hand = handOf(pose, hero)
  return <Shot cam={push(f, how, end, 560, 980, 1.0, 1.04)}>
    <Room id="h8b" wall={['#F4A07A', '#FFE0B0']} floor={['#7CC48A', '#5AA46A']} floorY={1320}>
      <circle cx={300} cy={760} r={110} fill="#FFE0A0" />
      <path d="M0 980 Q300 900 640 960 Q880 1000 1080 940 V1320 H0Z" fill="#9FD8A8" />
      <Tree x={120} y={1180} s={0.9} /><Tree x={980} y={1160} s={1.0} c="#3E8A56" />
      <g transform="translate(700 1250)"><rect x={-130} y={-30} width={260} height={20} rx={6} fill="#8A5A3A" stroke={INK} strokeWidth={4} /><rect x={-130} y={-80} width={260} height={16} rx={6} fill="#8A5A3A" stroke={INK} strokeWidth={4} />{[-110, 110].map((lx) => <rect key={lx} x={lx - 6} y={-10} width={12} height={60} fill={INK} />)}</g>
    </Room>
    {Array.from({ length: 5 }, (_, k) => { const t = clamp01((f - how + k * 6) / 50); return <WingBill key={k} x={lerp(560 + k * 70, 760 + k * 60, t)} y={lerp(760 - k * 60, 480 - k * 70, t)} s={0.7} flap={flapOf(f, how, k)} rot={-10 + k * 6} /> })}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the butterfly net in your hand, swinging at "control" */}
    <g transform={`translate(${hand.x} ${hand.y}) rotate(${lerp(-30, 40, pop(f, control, 8))})`}><path d="M0 0 L120 -220" stroke="#8A5A3A" strokeWidth={10} /><ellipse cx={140} cy={-260} rx={60} ry={44} fill="#FFFFFF" opacity={0.6} stroke={INK} strokeWidth={5} /></g>
    <Grade id="h8b-g" tint="#FFB07A" tintO={0.06} vig={0.32} />
  </Shot>
}

export const HABITS_C = [
  makePiece('hb-h6', 'Habit 6 (never investing): NUMBER 6; night bedroom — you lift the mattress and stack cash under it, a CASH shoebox fills; sunny backyard — over the fence the neighbour\'s money tree drops coins into a basket (INVESTED) while you hold your CASH box; snowy mountain — a coin snowball rolls downhill and grows (COMPOUND GROWTH)',
    { canvas: 'tall', mood: 'light', Component: H6,
      beats: [...beat('s21', ['']), ...beat('s22', ['', 'investing']), ...beat('s23', ['', 'cash', 'missing', 'potential', 'compound', 'growth'])],
      scenes: [S('s21', 'number six', ['hallway', 'chain', 'weight six']), S('s22', 'night bedroom', ['night window', 'moon', 'string lights', 'framed photo', 'bookshelf', 'bed', 'lamp', 'cash stacks', 'cash shoebox']),
        S('s23:missing', 'backyard fence', ['clouds', 'sun', 'neighbour house', 'money tree', 'falling coins', 'basket', 'picket fence', 'cash box']),
        S('s23:compound', 'snowy mountain', ['mountains', 'pine trees', 'cabin', 'snow slope', 'coin snowball', 'track'])],
      sfx: [] }),
  makePiece('hb-h7', 'Habit 7 (keeping up with others): NUMBER 7; suburb — you peek over the fence at the neighbour\'s big house and red sports car; driveway — the neighbour shows off the car; resort beach — luxury holiday under a palm; cafe — a shiny NEW phone; your living room — you shake your head; car showroom — you tap your card for a sports car; bathroom — a BANK ACCOUNT tub of coins swirls down the drain; building site — you lay gold bricks into YOUR WEALTH and a fake crown falls off',
    { canvas: 'tall', mood: 'light', Component: H7,
      beats: [...beat('s24', ['']), ...beat('s25', ['', 'lifestyles']), ...beat('s26', ['', 'afford', 'car', 'luxury', 'or', 'latest', 'mean', 'too']), ...beat('s27', ['', 'match', 'drain', 'account']), ...beat('s28', ['', 'building', 'own', 'not', 'wealthy'])],
      scenes: [S('s24', 'number seven', ['hallway', 'chain', 'weight seven']), S('s25', 'suburb fence', ['clouds', 'hills', 'your house', 'big house', 'tree', 'sports car', 'picket fence']),
        S('s26', 'neighbour driveway', ['big house', 'columns', 'plants', 'driveway', 'sports car', 'neighbour']),
        S('s26:luxury', 'resort beach', ['sun', 'sea', 'resort hotel', 'yacht', 'palm tree', 'parasol', 'deck chair', 'drink']),
        S('s26:or', 'cafe', ['menu board', 'pendant lamps', 'cup shelf', 'plant', 'new phone']),
        S('s26:mean', 'your living room', ['window', 'old car outside', 'wall art', 'sofa', 'plant']),
        S('s27', 'car showroom', ['showroom windows', 'spotlights', 'turntable', 'sports car', 'salesperson', 'credit card']),
        S('s27:drain', 'bathroom', ['tiles', 'mirror', 'shower', 'shelf of bottles', 'bathtub', 'coins', 'drain']),
        S('s28', 'building site', ['sunset', 'hills', 'crane', 'brick pile', 'gold brick house', 'crown'])],
      sfx: [] }),
  makePiece('hb-h8', 'Habit 8 (not tracking your money): NUMBER 8; night high street — you walk staring at your phone while winged banknotes fly out of your back pocket (WHERE DID IT GO?); dusk park — you chase the flying notes with a butterfly net and miss',
    { canvas: 'tall', mood: 'dark', Component: H8,
      beats: [...beat('s29', ['']), ...beat('s30', ['', 'tracking']), ...beat('s31', ['', 'goes', 'how', 'control'])],
      scenes: [S('s29', 'number eight', ['hallway', 'chain', 'weight eight']), S('s30', 'night high street', ['stars', 'moon', 'shops', 'lit windows', 'awnings', 'lamp post', 'flying money']),
        S('s31:how', 'dusk park', ['sunset', 'hills', 'trees', 'bench', 'flying money', 'butterfly net'])],
      sfx: [] }),
]
