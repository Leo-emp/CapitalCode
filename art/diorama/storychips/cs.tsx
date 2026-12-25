// ============================================================
// STORY SHORT — "Why Casinos Make You Play With Chips Instead of Cash" (2026-12-05, job 20261205-0048_why-casinos-make-you-play-with-chips-instead-of-cash)
// "You" story. Hook by the owner: "Why does losing $100 in a casino feel less painful than losing $30 in real life? The answer
// is sitting right in front of you." Friday night: $100 → 20 red $5 chips; you lose them without feeling it; the chips are the
// answer (pain of paying); a chip only works inside; some chips carry a tag that reports bets; the $32 taxi fare hurts more.
// Cast: our usual hero as YOU, csCashier (cage), csDealer (blackjack), rtBarista (café), csLabA/B (researchers),
// csPlayA/B (test players), csShop (24h shop), csGuard (surveillance), csTaxi (taxi driver).
// Fresh sets (props.tsx): split casino/café hook, your seat at the table (POV), the LUCKY STAR front, your wallet + pocket,
// the brass cashier cage, a chip stack in your hand, the blackjack table, a board game, the casino floor, a sunny café, a lab
// with a pain gauge, two test tables, the 24h shop across the street, the long aisle to the cage, an x-ray chip, Las Vegas,
// the felt with antennas, the surveillance room, the casino doors at night, the cab + meter, a balance scale, a walk home.
// Still cameras (small slow pushes only); motion on cues. Nothing covers a face or a label.
// ============================================================
import React from 'react'
import { on, span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, BigHand, walking, handOf, Crowd, type At } from '../story/kit'
import {
  SW, SH, INK, GOLD, FELT, WINE, NEON, CHIP, RED, TEAL, BB, IN, Grad, Glow, CasinoWall, Chandelier, Carpet, SlotRow, FarFloor, Chip, ChipStack, Bill, Wallet,
  Cage, BJTable, ChipTray, Card, NightCity, Facade, Palm, Kerb, CornerShop, Cafe, Gauge, GameBoard, Pawn, Cross, Lab, BetMonitor, Pulse, VegasNight, Cab, Meter, Scale,
} from './props'

const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const push = (f: number, a: number, b: number, z0 = 1, z1 = 1.05, y = 960) => ({ x: 540, y, z: lerp(z0, z1, easeInOut(span(f, a, b))) })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// # a small label chip (short text only, next to its drawing — never a sentence)
const Label: React.FC<{ x: number; y: number; text: string; o?: number; c?: string; bg?: string; size?: number }> = ({ x, y, text, o = 1, c = INK, bg = '#FFF6E2', size = 50 }) => {
  const w = text.length * size * 0.5 + 44
  return <g opacity={o} transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.2} rx={size * 0.4} fill={bg} stroke={INK} strokeWidth={4} />
    <text y={size * 0.22} textAnchor="middle" fill={c} style={BB(size, 2)}>{text}</text></g>
}
// # a red sting burst (the "hurts" moment) around a point
const Sting: React.FC<{ x: number; y: number; o: number; s?: number }> = ({ x, y, o, s = 1 }) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: 8 }, (_, k) => <path key={k} d="M0 -70 L10 -120 L-6 -120 Z" fill={RED} stroke={INK} strokeWidth={3} transform={`rotate(${k * 45})`} />)}</g>
)
// # the casino interior used behind table shots: wall, chandeliers, slot rows, far tables, carpet
const Floor: React.FC<{ id: string; wall?: number; dim?: number }> = ({ id, wall = 1000, dim = 0 }) => (
  <g>
    <CasinoWall id={id} h={wall} />
    <SlotRow y={wall - 10} s={0.62} x0={80} n={7} gap={153} />
    <Carpet y={wall} />
    <FarFloor y={wall + 120} n={4} s={0.75} />
    <Chandelier id={`${id}-c1`} x={250} y={170} s={0.7} /><Chandelier id={`${id}-c2`} x={830} y={190} s={0.65} />
    {dim > 0 && <rect width={SW} height={SH} fill="#10060C" opacity={dim} />}
  </g>
)

// # your flat at night (for the payoff objects): warm wallpaper, a window onto the city, a shelf, a floor lamp, wood floor
const Flat: React.FC<{ id: string; floor?: number }> = ({ id, floor = 1500 }) => (
  <g>
    <Grad id={id} top="#FFE9CC" bottom="#F2D2A8" h={floor} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 92} y={0} width={46} height={floor} fill="#FFFFFF" opacity={0.16} />)}
    <g transform="translate(540 120)"><rect x={-260} y={0} width={520} height={360} rx={10} fill="#22305A" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={-240 + k * 54} y={360 - (100 + (k * 37) % 160)} width={44} height={100 + (k * 37) % 160} fill="#2E3A6A" />)}
      {Array.from({ length: 14 }, (_, k) => <rect key={`w${k}`} x={-232 + (k * 71) % 470} y={210 + (k * 43) % 130} width={10} height={14} fill="#FFD88A" opacity={0.8} />)}
      <path d="M0 0 V360 M-260 180 H260" stroke="#C8925A" strokeWidth={10} /><rect x={-280} y={350} width={560} height={26} fill="#C8925A" stroke={INK} strokeWidth={4} /></g>
    <g transform="translate(110 900)"><rect x={-60} y={-330} width={14} height={330} fill="#3A2A20" /><path d="M-110 -330 h112 l-26 -100 h-60 Z" fill="#FFE2A0" stroke={INK} strokeWidth={4} /><Glow id={`${id}-lp`} x={-53} y={-300} r={220} c="#FFE2A0" o={0.45} /></g>
    <g transform="translate(940 820)"><rect x={-100} y={-12} width={200} height={20} fill="#B8864A" stroke={INK} strokeWidth={3} />{[-70, -35, 0, 35, 70].map((dx, k) => <rect key={k} x={dx - 14} y={-100 + (k % 2) * 12} width={28} height={88 - (k % 2) * 12} fill={['#E8735A', '#5AB0E8', '#F2C24A', '#7ED39A', '#C89AE8'][k]} stroke={INK} strokeWidth={2.5} />)}</g>
    {[[150, 300, '#7ED39A'], [930, 300, '#F2A07A'], [150, 560, '#9AC8F2']].map(([fx, fy, c], k) => <g key={`fr${k}`}><rect x={(fx as number) - 70} y={fy as number} width={140} height={170} rx={6} fill="#B8864A" stroke={INK} strokeWidth={4} />
      <rect x={(fx as number) - 56} y={(fy as number) + 14} width={112} height={142} fill={c as string} /><path d={`M${(fx as number) - 56} ${(fy as number) + 156} l40 -60 l30 40 l20 -24 l22 44 Z`} fill="#FFFFFF" opacity={0.5} /></g>)}
    <rect x={0} y={floor} width={SW} height={SH - floor} fill="#C8925A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={floor + 20 + k * k * 12} width={SW} height={4} fill="#A8754A" />)}
    {Array.from({ length: 8 }, (_, k) => <rect key={`v${k}`} x={k * 150 + (k % 2) * 60} y={floor} width={4} height={SH - floor} fill="#A8754A" opacity={0.6} />)}
    <ellipse cx={540} cy={floor + 230} rx={470} ry={120} fill="#B8486A" stroke={INK} strokeWidth={5} /><ellipse cx={540} cy={floor + 230} rx={400} ry={92} fill="none" stroke="#F2C14E" strokeWidth={6} strokeDasharray="20 14" />
    {[[60, floor + 20, 1.1], [1020, floor + 20, 1.2]].map(([px, py, ps], k) => <g key={`pl${k}`} transform={`translate(${px} ${py}) scale(${ps})`}>
      <path d="M-50 0 L-40 -110 H40 L50 0 Z" fill="#E8735A" stroke={INK} strokeWidth={4} />
      {[-60, -25, 10, 45].map((a, j) => { const cx = Math.sin(a * Math.PI / 180) * 70, cy = -170 - Math.cos(a * Math.PI / 180) * 50
        return <ellipse key={j} cx={cx} cy={cy} rx={30} ry={70} fill={j % 2 ? '#3E9A5A' : '#5AB07A'} stroke={INK} strokeWidth={3} transform={`rotate(${a} ${cx} ${cy})`} /> })}</g>)}
  </g>
)
// # a sofa (front view) standing on the floor at y
const Sofa: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#4A7AB8' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-300} width={520} height={190} rx={40} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-240} y={-140} width={480} height={90} rx={24} fill={c} stroke={INK} strokeWidth={5} /><path d="M0 -140 V-50" stroke={INK} strokeWidth={4} />
    {[-300, 230].map((ax) => <rect key={ax} x={ax} y={-200} width={70} height={170} rx={30} fill={c} stroke={INK} strokeWidth={6} />)}
    <rect x={-230} y={-280} width={110} height={90} rx={20} fill="#F2C14E" stroke={INK} strokeWidth={4} transform="rotate(-10 -175 -235)" />
    {[-230, 230].map((lx) => <rect key={lx} x={lx - 10} y={-40} width={20} height={40} fill="#3A2A20" />)}
  </g>
)
// # a felt table top with a gold rim and a faint diamond weave (close-ups on the table)
const FeltTop: React.FC<{ y: number; id: string }> = ({ y, id }) => (
  <g>
    <Grad id={id} top={FELT[1]} bottom={FELT[2]} y={y} h={SH - y} />
    {Array.from({ length: 10 }, (_, r) => Array.from({ length: 8 }, (_, k) => <path key={`${r}${k}`} d={`M${k * 140 + (r % 2) * 70} ${y + 40 + r * 90} l20 -20 l20 20 l-20 20 Z`} fill="none" stroke="#3EBE84" strokeWidth={2} opacity={0.35} />))}
    <rect x={0} y={y - 40} width={SW} height={50} fill={GOLD[1]} stroke={INK} strokeWidth={5} /><rect x={0} y={y - 36} width={SW} height={12} fill={GOLD[0]} opacity={0.6} />
  </g>
)

// ============================================================ HOOK — the question + "right in front of you" (s1–s2)
const CsHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), hundred = c('s1:hundred'), casino = c('s1:casino'), painful = c('s1:painful'), thirty = c('s1:thirty'), life = c('s1:life')
  const s2 = c('s2'), answer = c('s2:answer'), front = c('s2:front')
  const shot = cut(f, [[s1, 'split'], [s2, 'seat']])

  if (shot === 'split') {
    // # TOP: the casino — your 20 chips already sliding across the felt to the dealer, you shrug and smile.
    // # BOTTOM: a sunny café — three $10 bills leave your hand at the till and you wince. A slanted brass seam splits them.
    const sweep = easeInOut(span(f, 0, hundred + 10)), gone = on(f, hundred + 6, 10)
    const pay = easeInOut(span(f, thirty - 6, thirty + 14))
    const topClip = 'M0 0 H1080 V900 L0 1010 Z', botClip = 'M0 1010 L1080 900 V1920 H0 Z'
    return <Shot cam={still()}>
      <defs><clipPath id="hk-t"><path d={topClip} /></clipPath><clipPath id="hk-b"><path d={botClip} /></clipPath></defs>
      <g clipPath="url(#hk-t)">
        <CasinoWall id="hk-w" h={560} />
        <SlotRow y={552} s={0.46} x0={60} n={9} gap={122} />
        <Carpet y={560} h={460} />
        <Chandelier id="hk-ch" x={300} y={90} s={0.5} /><Chandelier id="hk-ch2" x={800} y={100} s={0.45} />
        <Crowd n={6} x0={40} x1={1040} y={640} s={0.42} colors={['#5A2A44', '#3A2A4A', '#6A3A2A', '#2A3A4A']} o={0.75} />
        <Cast who="csPlayA" pose={act(f, [[0, 'clapA', 'smiling', 'clapB', 12]])} at={P(90, 860, 0.62)} f={f} />
        <Cast who="csDealer" pose={act(f, [[0, 'reachDown', 'smiling'], [hundred, 'pull', 'smug']])} at={P(460, 820, 0.78)} f={f} />
        <BJTable y={640} x={460} s={0.72} spots={[-300, 0, 300]} />
        <ChipTray x={460} y={658} s={0.66} />
        <Card x={400} y={760} face="A" rot={-6} s={0.7} /><Card x={460} y={762} face="K" red rot={5} s={0.7} />
        <Glow id="hk-cg" x={lerp(330, 460, sweep)} y={lerp(880, 720, sweep)} r={200} c="#FFE07A" o={0.4 * (1 - gone)} />
        {[0, 1, 2, 3].map((k) => <ChipStack key={k} x={lerp(330 + k * 80, 460, sweep)} y={lerp(890, 720, sweep)} n={5} w={70} o={1 - gone} />)}
        <Label x={460} y={545} text="−$100" o={on(f, hundred, 8)} c={TEAL} />
        <Cast who="hero" pose={act(f, [[0, 'idle', 'smiling'], [hundred, 'shrug', 'smiling'], [casino, 'relax', 'smiling']])} at={P(880, 895, 0.72)} f={f} />
        <Grade id="hk-g1" tint="#FFB86B" tintO={0.08} vig={0.35} />
      </g>
      <g clipPath="url(#hk-b)">
        <g transform="translate(0 660)"><Cafe id="hk-cf" counterY={940} /></g>
        <Cast who="pdShopB" pose={act(f, [[0, 'phone', 'neutral']])} at={P(560, 1640, 0.5)} f={f} />
        <Cast who="pdShopA" pose={act(f, [[0, 'idle', 'smiling']])} at={P(660, 1645, 0.5)} f={f} flip />
        <Cast who="rtBarista" pose={act(f, [[0, 'idle', 'smiling'], [thirty, 'receive', 'smiling']])} at={P(850, 1660, 0.75)} f={f} flip />
        <rect x={0} y={1600} width={SW} height={50} fill="#C8925A" stroke={INK} strokeWidth={6} />
        <rect x={0} y={1650} width={SW} height={270} fill="#E8D8C0" stroke={INK} strokeWidth={6} />
        <Cast who="hero" pose={act(f, [[0, 'hold', 'neutral'], [thirty - 4, 'offer', 'worried'], [life, 'despair', 'worried']])} at={P(330, 1905, 0.78)} f={f} />
        {[0, 1, 2].map((k) => <Bill key={k} x={lerp(470, 690 + k * 26, pay)} y={lerp(1560 - k * 10, 1585 - k * 4, pay)} v="10" w={170} rot={lerp(-12, -4 + k * 6, pay)} o={on(f, thirty - 8, 6)} />)}
        <Label x={640} y={1300} text="−$30" o={on(f, thirty + 4, 8)} c={RED} />
        <Sting x={330} y={1480} o={on(f, life, 8) * (1 - on(f, s2 - 6, 6))} s={0.7} />
      </g>
      <path d="M0 1010 L1080 900" stroke={GOLD[1]} strokeWidth={16} /><path d="M0 1010 L1080 900" stroke={INK} strokeWidth={3} opacity={0.5} />
    </Shot>
  }
  // # your seat at the blackjack table (POV): the dealer facing you, cards, the felt, and right in front of you a stack of chips
  // # glowing softly — the answer, not named yet
  const glow = 0.35 + 0.25 * Math.sin((f - s2) / 6) * on(f, front, 6)
  return <Shot cam={push(f, s2, s2 + 70, 1, 1.05, 980)}>
    <Floor id="hk2" wall={980} />
    <Cast who="csDealer" pose={act(f, [[s2, 'idle', 'smiling'], [answer, 'present', 'smiling'], [front, 'point', 'smug']])} at={P(540, 1290, 1.0)} f={f} />
    <BJTable y={1180} s={1.05} spots={[-330, 0, 330]} />
    <ChipTray x={540} y={1205} s={0.8} />
    <Card x={460} y={1400} face="K" rot={-6} /><Card x={560} y={1404} face="7" red rot={5} />
    <Glow id="hk2-gl" x={760} y={1660} r={260} c="#FFE07A" o={glow} />
    <ChipStack x={760} y={1760} n={8} w={170} />
    <BigHand x={250} y={1740} rot={14} s={1.1} />
    <Grade id="hk2-g" tint="#FFB86B" tintO={0.08} vig={0.45} />
  </Shot>
}

// ============================================================ ACT 1 — Friday night, the swap, the table (s3–s8)
const CsArrive: React.FC<PieceProps> = ({ f, c }) => {
  const s3 = c('s3'), walk = c('s3:walk'), casino3 = c('s3:casino'), hundred3 = c('s3:hundred'), play = c('s3:play'), spare = c('s3:spare'), fifty = c('s3:fifty'), pocket = c('s3:pocket'), taxi = c('s3:taxi')
  const s4 = c('s4'), slide = c('s4:slide'), cashier = c('s4:cashier'), drawer = c('s4:drawer'), twenty = c('s4:twenty'), back = c('s4:back'), five = c('s4:five')
  const s5 = c('s5'), hand5 = c('s5:hand'), colourful = c('s5:colourful'), clicks = c('s5:clicks')
  const s6 = c('s6'), table6 = c('s6:table'), push6 = c('s6:push'), lose6 = c('s6:lose'), push62 = c('s6:push#2'), more6 = c('s6:more')
  const s7 = c('s7'), moving = c('s7:moving'), pieces = c('s7:pieces'), not7 = c('s7:not'), spending = c('s7:spending'), dollars7 = c('s7:dollars')
  const s8 = c('s8'), not8 = c('s8:not'), accident = c('s8:accident')
  const shot = cut(f, [[s3, 'front'], [hundred3, 'wallet'], [s4, 'cage'], [s5, 'gone'], [hand5, 'hand'], [s6, 'table'], [s7, 'board'], [s8, 'floor']])

  if (shot === 'front') {
    // # the LUCKY STAR casino at night: chasing marquee bulbs, palms; you walk across the red carpet towards the gold doors
    const w = walking(f, walk, casino3 + 14, 170, 520, 'smiling')
    return <Shot cam={still()}>
      <NightCity id="fr" h={1000} />
      <Facade id="fr-f" f={f} doors={on(f, casino3, 12)} />
      <Palm x={90} y={1470} s={1.1} /><Palm x={1000} y={1470} s={1.05} flip />
      <Kerb y={1460} road={200} />
      <path d="M360 1460 H720 L820 1660 H260 Z" fill={WINE[1]} stroke={INK} strokeWidth={4} /><path d="M380 1470 H700" stroke={GOLD[1]} strokeWidth={4} />
      <Cast who="hero" pose={w.pose ?? act(f, [[s3, 'idle', 'smiling'], [casino3 + 14, 'waveA', 'smiling']])} at={P(w.x, 1640, 0.88)} f={f} />
      <Grade id="fr-g" tint="#FF8AD0" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'wallet') {
    // # your hand opens your wallet: the $100 to play rises up; the spare $50 slides into your jeans pocket for the taxi home
    const up = on(f, hundred3, 12), tuck = easeInOut(span(f, fifty, pocket + 8))
    return <Shot cam={still()}>
      <NightCity id="wl" h={1000} />
      <Facade id="wl-f" f={f} doors={1} />
      <Kerb y={1460} road={200} />
      <Cast who="ubCoupleA" pose={act(f, [[s3, 'walkA', 'smiling', 'walkB', 14]])} at={P(560, 1470, 0.62)} f={f} />
      <Cast who="ubCoupleB" pose={act(f, [[s3, 'walkB', 'smiling', 'walkA', 14]])} at={P(640, 1475, 0.62)} f={f} />
      <Cast who="pubB" pose={act(f, [[s3, 'phone', 'smiling']])} at={P(980, 1500, 0.66)} f={f} flip />
      <rect width={SW} height={SH} fill="#24101C" opacity={0.42} />
      {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={200 + ((k * 331) % 1500)} r={50 + ((k * 37) % 90)} fill={[NEON.pink, NEON.gold, '#FFFFFF', NEON.teal][k % 4]} opacity={0.12} />)}
      {/* # jeans pocket on the right */}
      <g transform="translate(800 1320)"><path d="M-200 -160 H200 V160 Q0 230 -200 160 Z" fill="#3A5A9A" stroke={INK} strokeWidth={6} /><path d="M-170 -160 Q0 -60 170 -160" stroke="#E8B84A" strokeWidth={5} fill="none" strokeDasharray="12 9" />
        <path d="M-200 -160 H200" stroke={INK} strokeWidth={6} /></g>
      <g opacity={on(f, spare - 4, 8)}><Bill x={lerp(420, 800, tuck)} y={lerp(860, 1180, tuck)} v="50" w={260} rot={lerp(-14, 80, tuck)} /></g>
      {/* # front of the pocket drawn over the tucked bill */}
      <g transform="translate(800 1320)"><path d="M-200 -110 Q0 -20 200 -110 V160 Q0 230 -200 160 Z" fill="#3A5A9A" stroke={INK} strokeWidth={6} /><path d="M-180 -90 Q0 0 180 -90" stroke="#E8B84A" strokeWidth={4} fill="none" strokeDasharray="12 9" /></g>
      <Label x={800} y={1610} text="TAXI HOME" o={on(f, taxi, 8)} />
      <Wallet x={330} y={1330} s={0.9} />
      <BigHand x={330} y={1500} rot={-4} s={1.3} grip />
      <Bill x={330} y={lerp(1270, 1000, up)} v="100" w={330} rot={-4} o={up} />
      <Label x={330} y={780} text="TO PLAY" o={on(f, play, 8)} />
      <Grade id="wl-g" tint="#FF8AD0" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'cage') {
    // # the brass cashier cage: you slide the $100 across; the cashier drops it in the drawer; twenty red chips slide back
    const sl = easeInOut(span(f, slide - 4, cashier + 10)), dr = on(f, drawer - 4, 10) * (1 - on(f, twenty - 6, 10)), sink = on(f, drawer + 2, 10)
    const chipsOut = easeOut(span(f, twenty, back + 8))
    return <Shot cam={still()}>
      <Grad id="cg" top="#2A1220" bottom="#561426" />
      <Cage y={1180} drawer={dr} inside={<Cast who="csCashier" pose={act(f, [[s4, 'idle', 'smiling'], [drawer - 6, 'reachDown', 'neutral'], [twenty - 4, 'push', 'smiling'], [five, 'present', 'smiling']])} at={P(0, -40, 0.95)} f={f} />} />
      {/* # your $100 bill slides over the counter, then sinks into the drawer */}
      <g opacity={1 - sink}><Bill x={lerp(330, 540, sl)} y={lerp(1170, 1130, sl) + sink * 80} v="100" w={240} rot={lerp(-10, 0, sl)} /></g>
      {/* # 4 stacks of 5 chips slide out to you; the $5 chip shows its value */}
      {[0, 1, 2, 3].map((k) => <ChipStack key={k} x={lerp(540, 330 + k * 80, chipsOut)} y={1140} n={5} w={70} o={on(f, twenty, 6)} />)}
      <Chip x={820} y={900} r={74} v="5" o={on(f, five, 8)} />
      <Label x={820} y={1030} text="$5 EACH" o={on(f, five + 4, 8)} />
      <Cast who="hero" pose={act(f, [[s4, 'offer', 'smiling'], [drawer, 'idle', 'neutral'], [twenty, 'receive', 'smiling']])} at={P(220, 1820, 1.0)} f={f} />
      <Grade id="cg-g" tint="#FFB86B" tintO={0.07} vig={0.45} />
    </Shot>
  }
  if (shot === 'gone') {
    // # your cash is gone: the drawer slides shut, the counter is empty
    const shut = 1 - on(f, s5, 12)
    return <Shot cam={{ x: 540, y: 1150, z: 1.2 }}>
      <Grad id="gn" top="#2A1220" bottom="#561426" />
      <Cage y={1180} drawer={shut} inside={<Cast who="csCashier" pose={act(f, [[s5, 'idle', 'neutral']])} at={P(0, -40, 0.95)} f={f} />} />
      <Bill x={540} y={1330 + 40 * (1 - shut)} v="100" w={200} o={shut * 0.9} />
      <Grade id="gn-g" tint="#FFB86B" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'hand') {
    // # in your hand: a tall stack of red chips; the top chips lift and click down
    const clk = (k: number) => Math.max(0, Math.sin(Math.min(Math.PI, Math.max(0, (f - clicks - k * 3) / 4)))) * 26
    return <Shot cam={still()}>
      <Floor id="hd-f" wall={760} />
      <FeltTop y={1100} id="hd-ft" />
      <ChipTray x={540} y={1150} s={1.0} />
      <Card x={200} y={1400} face="J" rot={-12} /><Card x={285} y={1410} face="6" red rot={6} /><Card x={830} y={1420} face="3" rot={10} />
      <ChipStack x={160} y={1700} n={4} w={110} c="#2E7AD8" /><ChipStack x={920} y={1690} n={6} w={110} c="#2FA06E" />
      <rect width={SW} height={SH} fill="#1E0C16" opacity={0.25} />
      <Glow id="hd-g" x={540} y={1000} r={520} c="#FFD27A" o={0.35} />
      <BigHand x={540} y={1430} rot={0} s={1.9} />
      <ChipStack x={540} y={1340} n={16} w={250} />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(0 ${-clk(k)})`}><ChipStack x={540} y={1340 - (16 + k) * 42.5} n={1} w={250} /></g>)}
      {f > clicks && f < clicks + 20 && [[-1, 0], [1, 0]].map(([d], k) => <path key={k} d={`M${540 + d * 170} ${560} l${d * 50} -30 M${540 + d * 175} ${600} l${d * 60} 0`} stroke="#FFF2C8" strokeWidth={8} strokeLinecap="round" />)}
      <Glow id="hd-c" x={540} y={640} r={200} c="#FFFFFF" o={0.3 * on(f, colourful, 8)} />
      <Grade id="hd-gr" tint="#FFB86B" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'table') {
    // # the blackjack table: you stand at the end; push two chips onto the spot; the dealer wins and sweeps them; two more
    const b1 = easeInOut(span(f, push6, push6 + 12)), sw1 = easeInOut(span(f, lose6, lose6 + 12)), b2 = easeInOut(span(f, push62, push62 + 12))
    const left = 16 - (f > push6 ? 2 : 0) - (f > push62 ? 2 : 0)
    return <Shot cam={still()}>
      <Floor id="tb" wall={960} />
      <Cast who="csDealer" pose={act(f, [[s6, 'idle', 'smiling'], [lose6 - 4, 'pull', 'smug'], [push62 + 10, 'idle', 'smiling']])} at={P(560, 1270, 1.0)} f={f} />
      <BJTable y={1170} x={560} s={0.95} spots={[-280, 0, 280]} />
      <ChipTray x={560} y={1190} s={0.75} />
      <Card x={520} y={1330} face={f > lose6 - 6 ? '10' : undefined} rot={-5} /><Card x={610} y={1330} face={f > lose6 - 6 ? '9' : undefined} red rot={6} />
      <Card x={300} y={1420} face="8" rot={-4} /><Card x={370} y={1424} face="7" red rot={5} />
      <ChipStack x={230} y={1530} n={left} w={92} />
      {/* # bet 1 slides onto the spot, then is swept to the dealer */}
      <ChipStack x={lerp(lerp(230, 290, b1), 560, sw1)} y={lerp(lerp(1530, 1500, b1), 1250, sw1)} n={2} w={92} o={on(f, push6 - 2, 4) * (1 - on(f, lose6 + 8, 6))} />
      <ChipStack x={lerp(230, 290, b2)} y={lerp(1530, 1500, b2)} n={2} w={92} o={on(f, push62 - 2, 4)} />
      <Cast who="hero" pose={act(f, [[s6, 'idle', 'neutral'], [push6 - 4, 'push', 'smiling'], [lose6, 'shrug', 'neutral'], [push62 - 4, 'push', 'smiling']])} at={P(110, 1860, 0.95)} f={f} />
      <Grade id="tb-g" tint="#FFB86B" tintO={0.07} vig={0.45} />
    </Shot>
  }
  if (shot === 'board') {
    // # two chips on the felt turn into two game pawns hopping along a board game; then a $10 bill — crossed out
    const morph = on(f, moving - 2, 10), hop = (k: number) => span(f, pieces + k * 6, pieces + 40 + k * 6)
    return <Shot cam={still()}>
      <Floor id="bd-f" wall={620} dim={0.15} />
      <FeltTop y={820} id="bd-ft" />
      <Glow id="bd-g" x={540} y={1100} r={600} c="#9AF0C0" o={0.18} />
      <GameBoard x={540} y={1000} s={1.0} />
      <ChipStack x={120} y={960} n={6} w={90} /><ChipStack x={960} y={980} n={4} w={90} c="#2E7AD8" />
      <Card x={150} y={1420} face="Q" rot={-14} /><Card x={235} y={1430} face="5" red rot={8} />
      {[0, 1].map((k) => { const t = hop(k), x = lerp(-300 + k * 90, 140 + k * 90, t) + 540, y = 1060 - Math.abs(Math.sin(t * Math.PI * 3)) * 70
        return <g key={k}><g opacity={1 - morph}><Chip x={x} y={1050} r={56} v="5" tilt={0.55} /></g><g opacity={morph}><Pawn x={x} y={y} s={0.85} c={k ? '#E8423A' : '#F2C14E'} /></g></g> })}
      <g opacity={on(f, spending, 8)}><Bill x={540} y={1560} v="10" w={420} rot={-4} /></g>
      <Cross x={540} y={1560} s={1.0} o={on(f, dollars7 + 4, 8)} />
      <Cast who="hero" pose={act(f, [[s7, 'think', 'thinking'], [moving, 'point', 'smiling'], [not7, 'crossNoA', 'neutral']])} at={P(900, 1840, 0.62)} f={f} />
      <Grade id="bd-gr" tint="#FFFFFF" tintO={0.02} vig={0.4} />
    </Shot>
  }
  // # the whole casino floor — slots, tables, chandeliers — and the dealer wagging a finger: no, not an accident
  return <Shot cam={push(f, s8, s8 + 60, 1.0, 1.04)}>
    <CasinoWall id="fl" h={860} />
    <SlotRow y={850} s={0.66} x0={70} n={8} gap={135} />
    <Carpet y={860} />
    <FarFloor y={1020} n={5} s={0.85} />
    <FarFloor y={1220} n={4} s={1.05} />
    <Chandelier id="fl-c1" x={200} y={160} s={0.7} /><Chandelier id="fl-c2" x={540} y={120} s={0.8} /><Chandelier id="fl-c3" x={880} y={160} s={0.7} />
    <Cast who="csDealer" pose={act(f, [[s8, 'idle', 'smug'], [not8, 'crossNoA', 'smug', 'crossNoB', 10], [accident + 10, 'confident', 'smug']])} at={P(540, 1800, 1.0)} f={f} />
    <Grade id="fl-g" tint="#FFB86B" tintO={0.08} vig={0.42} />
  </Shot>
}

// ============================================================ ACT 2 — the pain of paying: the answer is the chips (s9–s12)
const CsPain: React.FC<PieceProps> = ({ f, c }) => {
  const s9 = c('s9'), cash9 = c('s9:cash'), see = c('s9:see'), bills9 = c('s9:bills'), count = c('s9:count'), hurts9 = c('s9:hurts'), go9 = c('s9:go')
  const s10 = c('s10'), researchers = c('s10:researchers'), pain10 = c('s10:pain'), paying = c('s10:paying'), cash10 = c('s10:cash'), most = c('s10:most'), see10 = c('s10:see'), losing = c("s10:losing")
  const s11 = c('s11'), hides = c('s11:hides'), experiments = c('s11:experiments'), plastic = c('s11:plastic'), cash11 = c('s11:cash'), more11 = c('s11:more'), bigger = c('s11:bigger'), risks = c('s11:risks')
  const s12 = c('s12'), front12 = c('s12:front'), whole = c('s12:whole'), chips12 = c('s12:chips')
  const shot = cut(f, [[s9, 'cafe'], [s10, 'lab'], [cash10, 'bills'], [s11, 'hide'], [experiments, 'test'], [s12, 'reveal']])

  if (shot === 'cafe') {
    // # real life, a sunny café: you count the bills out of your hand at the till, and let them go — it stings a little
    const hp = act(f, [[s9, 'hold', 'neutral'], [count - 2, 'countA', 'neutral', 'countB', 10], [hurts9 - 2, 'offer', 'worried']])
    const at = P(380, 1820, 1.05), h = handOf(hp, at)
    const give = easeInOut(span(f, go9 - 4, go9 + 14))
    return <Shot cam={still()}>
      <Cafe id="cf" counterY={1260} />
      <Cast who="rtBarista" pose={act(f, [[s9, 'idle', 'smiling'], [go9, 'receive', 'smiling']])} at={P(800, 1330, 0.95)} f={f} flip />
      <Cast who="pdShopA" pose={act(f, [[s9, 'phone', 'neutral']])} at={P(960, 1820, 0.85)} f={f} flip />
      <rect x={0} y={1260} width={SW} height={50} fill="#C8925A" stroke={INK} strokeWidth={6} />
      <Cast who="hero" pose={hp} at={at} f={f} />
      {[0, 1, 2].map((k) => <Bill key={k} x={lerp(h.x + 40 + k * 16, 720 + k * 30, give)} y={lerp(h.y - 40 - k * 22, 1240, give)} v="10" w={190} rot={lerp(-20 + k * 14, -3 + k * 4, give)}
        o={on(f, see - 4, 6) * (k === 0 || f > count ? 1 : 0.0)} />)}
      <Sting x={faceX(hp, at)} y={1360} o={on(f, hurts9, 8) * (1 - on(f, s10 - 4, 4))} s={0.6} />
      <Grade id="cf-g" tint="#FFF2C8" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'lab') {
    // # a research lab: two researchers; between them a big gauge labelled PAIN OF PAYING swings up as a bill lands on its tray
    const v = lerp(0.15, 0.62, easeInOut(span(f, pain10, paying + 14)))
    return <Shot cam={still()}>
      <Lab id="lb" floor={1300} />
      <Cast who="csLabA" pose={act(f, [[s10, 'idle', 'smiling'], [researchers, 'present', 'smiling']])} at={P(170, 1760, 0.9)} f={f} />
      <Cast who="csLabB" pose={act(f, [[s10, 'think', 'thinking'], [pain10, 'point', 'neutral']])} at={P(910, 1760, 0.9)} f={f} flip />
      <rect x={340} y={1180} width={400} height={30} rx={10} fill="#8A7AB0" stroke={INK} strokeWidth={4} /><rect x={520} y={1210} width={40} height={300} fill="#8A7AB0" stroke={INK} strokeWidth={4} />
      <Gauge x={540} y={1150} s={1.0} v={v} />
      <Label x={540} y={1290} text="PAIN OF PAYING" o={on(f, pain10, 8)} size={46} />
      <Grade id="lb-g" tint="#FFFFFF" tintO={0.02} vig={0.3} />
    </Shot>
  }
  if (shot === 'bills') {
    // # cash hurts the most: a hand of bills you can see — they peel off one by one as you lose them; the gauge sits in the red
    const left = 5 - Math.floor(clamp01(span(f, see10, losing + 10)) * 4)
    return <Shot cam={still()}>
      <Lab id="lb2" floor={1500} />
      <rect width={SW} height={SH} fill="#FFFFFF" opacity={0.2} />
      <Gauge x={540} y={760} s={1.15} v={lerp(0.62, 0.93, on(f, most, 14))} />
      {Array.from({ length: 5 }, (_, k) => { const gone = k >= left, t = gone ? on(f, see10 + (4 - k) * 8, 10) : 0
        return <Bill key={k} x={420 + k * 34 + t * 500} y={1300 - k * 14 - t * 300} v="20" w={300} rot={-20 + k * 10 + t * 40} o={1 - t} /> })}
      <BigHand x={460} y={1560} rot={-10} s={1.5} grip />
      <Grade id="lb2-g" tint="#FFFFFF" tintO={0.02} vig={0.35} />
    </Shot>
  }
  if (shot === 'hide') {
    // # a chip hides that: the bills in your hand fold into one red chip; the gauge needle falls back to green
    const m = on(f, hides - 2, 12)
    return <Shot cam={still()}>
      <Grad id="hi" top="#1E0C16" mid="#3A1424" bottom="#145C3E" />
      <Glow id="hi-g" x={540} y={1200} r={420} c="#FFD27A" o={0.3} />
      <Gauge x={540} y={760} s={1.15} v={lerp(0.93, 0.12, on(f, hides + 6, 18))} />
      <g opacity={1 - m}>{[0, 1, 2].map((k) => <Bill key={k} x={480 + k * 34} y={1290 - k * 14} v="20" w={300} rot={-14 + k * 12} />)}</g>
      <Chip x={540} y={1260} r={lerp(40, 130, m)} v="5" o={m} tilt={0.85} />
      <BigHand x={500} y={1560} rot={-6} s={1.5} grip />
      <Grade id="hi-gr" tint="#FFB86B" tintO={0.05} vig={0.45} />
    </Shot>
  }
  if (shot === 'test') {
    // # the experiment: two test tables. Left, a player with cash puts down a small bet. Right, a player with plastic tokens
    // # pushes a much bigger stack — then moves it to the riskiest spot on the board (the thin red slice of the wheel)
    const bigPush = easeInOut(span(f, more11 - 4, more11 + 12)), risky = easeInOut(span(f, bigger, risks + 10))
    return <Shot cam={still()}>
      <Lab id="ts" floor={1250} />
      <rect x={538} y={600} width={4} height={1320} fill={INK} opacity={0.3} />
      {[270, 810].map((tx, k) => <g key={k}><rect x={tx - 220} y={1240} width={440} height={36} rx={12} fill={FELT[1]} stroke={INK} strokeWidth={4} /><rect x={tx - 200} y={1276} width={400} height={220} fill={FELT[2]} stroke={INK} strokeWidth={4} /></g>)}
      {/* # the odds wheel on each wall: a fat green slice (safe) and a thin red slice (risky) */}
      {[270, 810].map((wx, k) => <g key={`w${k}`} transform={`translate(${wx} 880)`}><circle r={130} fill="#5AC87A" stroke={INK} strokeWidth={5} /><path d="M0 0 L130 0 A130 130 0 0 0 112 -65 Z" fill={RED} stroke={INK} strokeWidth={4} /><circle r={14} fill={INK} /></g>)}
      <Label x={270} y={680} text="CASH" o={on(f, cash11, 8)} c={'#2E7A3A'} />
      <Label x={810} y={680} text="TOKENS" o={on(f, plastic, 8)} c={RED} />
      {/* # left: one small bill bet */}
      <Bill x={270} y={1255} v="10" w={170} rot={-4} o={on(f, cash11 + 2, 8)} />
      {/* # right: a big stack of tokens slides in, then moves up to the red slice */}
      <g opacity={on(f, plastic + 2, 8)}><ChipStack x={lerp(700, lerp(810, 920, risky), bigPush)} y={lerp(1258, lerp(1258, 870, risky), bigPush)} n={lerp(2, 8, bigPush)} w={lerp(80, 60, risky)} /></g>
      <Cast who="csPlayA" pose={act(f, [[s11, 'idle', 'neutral'], [cash11, 'offer', 'worried']])} at={P(150, 1800, 0.85)} f={f} />
      <Cast who="csPlayB" pose={act(f, [[s11, 'idle', 'smiling'], [more11 - 4, 'push', 'smiling'], [risks, 'fistPump', 'smiling']])} at={P(940, 1800, 0.85)} f={f} flip />
      <Grade id="ts-g" tint="#FFFFFF" tintO={0.02} vig={0.3} />
    </Shot>
  }
  // # back at your seat: the glowing stack right in front of you — a big red chip rises out of it, turning in the light
  const rise = easeOut(span(f, chips12 - 6, chips12 + 16)), spin = Math.cos((f - chips12) / 7)
  return <Shot cam={push(f, s12, chips12 + 30, 1.05, 1.12, 1100)}>
    <Floor id="rv" wall={980} />
    <Cast who="csDealer" pose={act(f, [[s12, 'idle', 'smiling'], [chips12, 'present', 'smug']])} at={P(540, 1290, 1.0)} f={f} />
    <BJTable y={1180} s={1.05} spots={[-330, 0, 330]} />
    <ChipTray x={540} y={1205} s={0.8} />
    <Glow id="rv-gl" x={760} y={1600} r={lerp(260, 420, on(f, front12, 20))} c="#FFE07A" o={lerp(0.4, 0.75, on(f, whole, 14))} />
    <ChipStack x={760} y={1760} n={8} w={170} />
    <BigHand x={250} y={1740} rot={14} s={1.1} />
    <g opacity={on(f, chips12 - 6, 8)}><Chip x={lerp(760, 600, rise)} y={lerp(1560, 1230, rise)} r={lerp(60, 150, rise)} v="5" tilt={f > chips12 ? Math.max(0.15, Math.abs(spin)) : 1} /></g>
    <Grade id="rv-g" tint="#FFB86B" tintO={0.08} vig={0.45} />
  </Shot>
}
// # x of a cast member's face (for a sting burst beside the face)
const faceX = (_p: unknown, at: At) => at.x + 170 * at.scale

// ============================================================ ACT 3 — midnight: worthless outside, the hidden tag (s13–s18)
const CsNight: React.FC<PieceProps> = ({ f, c }) => {
  const s13 = c('s13'), midnight = c('s13:midnight'), last13 = c('s13:last')
  const s14 = c('s14'), inside = c('s14:inside'), building = c('s14:building'), shop = c('s14:shop'), street = c('s14:street'), take = c('s14:take')
  const s15 = c('s15'), money15 = c('s15:money'), walk15 = c('s15:walk'), way = c('s15:way'), cashier15 = c('s15:cashier')
  const s16 = c('s16'), know = c('s16:know'), chips16 = c('s16:chips'), tiny = c('s16:tiny'), tag16 = c('s16:tag'), hidden = c('s16:hidden')
  const s17 = c('s17'), vegas = c('s17:vegas'), wynn = c('s17:wynn'), tags17 = c('s17:tags'), track = c('s17:track'), chips17 = c('s17:chips'), much = c('s17:much'), bet17 = c('s17:bet')
  const s18 = c('s18'), money18 = c('s18:money'), telling = c('s18:telling'), play18 = c('s18:play')
  const shot = cut(f, [[s13, 'midnight'], [s14, 'shop'], [s15, 'aisle'], [s16, 'xray'], [s17, 'vegas'], [tags17, 'felt'], [s18, 'room']])

  if (shot === 'midnight') {
    // # midnight at the same table: the crowd gone, lights lower, your phone on the felt says 12:00, one chip left in front of you
    return <Shot cam={still()}>
      <Floor id="md" wall={960} dim={0.25} />
      <Cast who="csDealer" pose={act(f, [[s13, 'idle', 'neutral'], [last13, 'present', 'smug']])} at={P(560, 1270, 1.0)} f={f} />
      <BJTable y={1170} x={560} s={0.95} spots={[-280, 0, 280]} />
      <ChipTray x={560} y={1190} s={0.75} />
      <g transform="translate(720 1420) rotate(-8)" opacity={on(f, midnight - 2, 8)}><rect x={-80} y={-130} width={160} height={260} rx={22} fill="#1E2230" stroke={INK} strokeWidth={5} /><rect x={-66} y={-112} width={132} height={210} rx={10} fill="#2A3A6A" />
        <text x={0} y={-10} textAnchor="middle" fill="#FFFFFF" style={BB(64, 2)}>12:00</text><text x={0} y={40} textAnchor="middle" fill="#BFD4FF" style={IN(22, 600)}>Friday</text></g>
      <ChipStack x={320} y={1500} n={1} w={110} />
      <Glow id="md-g" x={320} y={1480} r={120} c="#FFE07A" o={0.4 * on(f, last13, 8)} />
      <Cast who="hero" pose={act(f, [[s13, 'slump', 'worried'], [last13, 'pointDown', 'worried']])} at={P(110, 1860, 0.95)} f={f} />
      <Grade id="md-gr" tint="#9A8AFF" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'shop') {
    // # outside: you hold your last chip up; across the street the 24h shop owner shakes his head — it's worth nothing here
    const hp = act(f, [[s14, 'holdUp', 'neutral'], [take, 'shrug', 'worried']]), at = P(270, 1780, 0.95), h = handOf(hp, at)
    return <Shot cam={still()}>
      <NightCity id="sh" h={900} />
      <CornerShop x={700} y={1320} s={0.85} />
      <Cast who="csShop" pose={act(f, [[s14, 'idle', 'neutral'], [take - 4, 'crossNoA', 'neutral', 'crossNoB', 10]])} at={P(805, 1330, 0.6)} f={f} />
      <Cast who="pdShopB" pose={act(f, [[s14, 'walkA', 'neutral', 'walkB', 14]])} at={P(lerp(1000, 940, span(f, s14, s15)), 1335, 0.55)} f={f} flip />
      <Kerb y={1320} road={120} glow={NEON.teal} />
      {/* # the casino doors' glow at the left edge (the building you just left) */}
      <rect x={0} y={560} width={150} height={760} fill="#3A2A52" stroke={INK} strokeWidth={5} /><rect x={20} y={1000} width={110} height={320} fill="#FFD27A" stroke={INK} strokeWidth={4} />
      <Glow id="sh-dg" x={80} y={1180} r={240} c="#FFE2A0" o={0.45 * on(f, building - 4, 8)} />
      <rect x={0} y={1440} width={SW} height={480} fill="#3A3650" /><rect x={0} y={1440} width={SW} height={14} fill="#7A7690" />
      <Cast who="hero" pose={hp} at={at} f={f} />
      <Chip x={h.x + 10} y={h.y - 30} r={48} v="5" tilt={0.9} />
      <Cross x={h.x + 10} y={h.y - 30} s={0.42} o={on(f, take + 4, 8)} />
      <Grade id="sh-g" tint="#33E6D2" tintO={0.04} vig={0.45} />
    </Shot>
  }
  if (shot === 'aisle') {
    // # the long aisle back through the casino: slot rows on both sides shrinking into the distance, the cage tiny at the end;
    // # you look back at it and point — a dotted path draws out all the way there
    const path = span(f, way - 6, cashier15 + 10)
    return <Shot cam={still()}>
      <CasinoWall id="al" h={760} />
      <Carpet y={760} />
      <g transform="translate(540 760)"><rect x={-90} y={-170} width={180} height={150} fill="#3A1A26" stroke={INK} strokeWidth={4} /><rect x={-70} y={-120} width={140} height={90} fill="#FFE6B0" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-66 + k * 26} y={-120} width={5} height={90} fill={GOLD[1]} />)}<text x={0} y={-135} textAnchor="middle" fill={GOLD[0]} style={BB(26, 4)}>CASHIER</text></g>
      {[0, 1, 2, 3, 4].map((r) => { const t = r / 4, y = lerp(780, 1450, t * t), s = lerp(0.25, 0.85, t), dx = lerp(150, 470, t)
        return <g key={r}><Slot2 x={540 - dx} y={y} s={s} k={r} /><Slot2 x={540 + dx} y={y} s={s} k={r + 2} /></g> })}
      <defs><clipPath id="al-p"><rect x={0} y={lerp(1720, 760, path)} width={SW} height={1000} /></clipPath></defs>
      <path d="M540 1700 C 560 1400 520 1100 540 780" stroke="#FFF2C8" strokeWidth={10} strokeDasharray="22 22" fill="none" opacity={0.9} clipPath="url(#al-p)" />
      <Cast who="hero" pose={act(f, [[s15, 'holdUp', 'neutral'], [walk15 - 4, 'lookFar', 'worried'], [way, 'point', 'worried']])} at={P(300, 1860, 0.95)} f={f} />
      <Grade id="al-g" tint="#FFB86B" tintO={0.07} vig={0.5} />
    </Shot>
  }
  if (shot === 'xray') {
    // # an x-ray of your chip: a scan band sweeps across it and lights up a tiny tag hidden inside (a coil and a little square)
    const scan = span(f, chips16, hidden + 6), lit = on(f, tag16, 10)
    return <Shot cam={still()}>
      <Floor id="xr-f" wall={900} />
      <FeltTop y={1300} id="xr-ft" />
      <Card x={160} y={1560} face="9" rot={-10} /><Card x={250} y={1570} face="2" red rot={7} /><ChipStack x={900} y={1640} n={5} w={110} /><ChipStack x={780} y={1700} n={3} w={110} c="#2E7AD8" />
      <rect width={SW} height={SH} fill="#06222A" opacity={0.6} />
      {Array.from({ length: 24 }, (_, k) => <rect key={k} x={0} y={k * 80} width={SW} height={2} fill={TEAL} opacity={0.08} />)}
      <g transform={`translate(540 960) scale(${lerp(0.55, 1, easeOut(span(f, know - 4, chips16 + 6)))}) rotate(${lerp(-30, 0, easeOut(span(f, know - 4, chips16 + 6)))}) translate(-540 -960)`}>
      <Chip x={540} y={960} r={340} v="5" />
      <g opacity={0.15 + 0.85 * lit}>
        <circle cx={540} cy={960} r={300} fill="#0E2A30" opacity={0.7 * lit} />
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={540} cy={960} r={150 + k * 22} fill="none" stroke="#E8A23A" strokeWidth={6} />)}
        <rect x={505} y={925} width={70} height={70} rx={8} fill="#1E2A30" stroke={NEON.teal} strokeWidth={6} /><rect x={523} y={943} width={34} height={34} fill={NEON.teal} />
        <Glow id="xr-t" x={540} y={960} r={220} c={NEON.teal} o={0.5 * lit} />
      </g></g>
      <rect x={lerp(-160, 1080, scan)} y={560} width={160} height={800} fill={NEON.teal} opacity={0.22 * (scan > 0 && scan < 1 ? 1 : 0)} />
      <BigHand x={300} y={1480} rot={30} s={1.3} grip />
      <Label x={540} y={1460} text="TAG" o={on(f, tag16 + 6, 8)} c={TEAL} />
      <Grade id="xr-g" tint="#33E6D2" tintO={0.04} vig={0.5} />
    </Shot>
  }
  if (shot === 'vegas') {
    // # Las Vegas at night; on "the Wynn" the bronze curved tower glows
    return <Shot cam={push(f, s17, tags17, 1, 1.04, 1000)}>
      <VegasNight id="vg" h={1700} />
      <Glow id="vg-w" x={540} y={1100} r={460} c="#FFC870" o={0.5 * on(f, wynn - 2, 10)} />
      <rect x={0} y={1700} width={SW} height={220} fill="#1E1828" />
      <Grade id="vg-g" tint="#FF8AD0" tintO={0.04} vig={0.4} />
    </Shot>
  }
  if (shot === 'felt') {
    // # under the felt (x-ray lines): antenna loops under each betting spot; the chips on the spots ping; the signal runs up a
    // # cable to a screen that builds a picture chart of how much players usually bet
    const p = ((f - track) / 24) % 1, grow = easeOut(span(f, much - 4, bet17 + 20))
    return <Shot cam={still()}>
      <CasinoWall id="ft-w" h={520} />
      <FeltTop y={560} id="ft-ft" />
      <ChipTray x={540} y={600} s={1.0} />
      <text x={540} y={1180} textAnchor="middle" fill={GOLD[0]} opacity={0.5} style={BB(44, 10)}>BLACKJACK PAYS 3 TO 2</text>
      {[[380, 1560, 'J'], [700, 1570, '4']].map(([x, y, fc], k) => <Card key={k} x={x as number} y={y as number} face={fc as string} red={k === 1} rot={k ? 9 : -8} />)}
      <BetMonitor x={540} y={1060} s={0.95} grow={grow} />
      {[220, 540, 860].map((x, k) => <g key={k}>
        <ellipse cx={x} cy={1400} rx={150} ry={64} fill="none" stroke="#E8F6EA" strokeWidth={5} opacity={0.6} />
        <ellipse cx={x} cy={1400} rx={170} ry={78} fill="none" stroke={NEON.teal} strokeWidth={4} strokeDasharray="14 10" opacity={0.7 * on(f, tags17, 10)} />
        <ChipStack x={x} y={1420} n={2 + k * 2} w={110} />
        {f > track && <Pulse x={x} y={1300 - k * 0} p={(p + k * 0.2) % 1} s={0.9} />}
        <path d={`M${x} 1480 V1640 H540 V1110`} stroke={NEON.teal} strokeWidth={4} fill="none" opacity={0.35 * on(f, track, 10)} strokeDasharray="10 10" />
      </g>)}
      <Grade id="ft-g" tint="#33E6D2" tintO={0.03} vig={0.45} />
    </Shot>
  }
  // # the surveillance room: a wall of screens; one shows YOU and your bet sizes; the officer taps it as the signal arrives
  const p = ((f - s18) / 24) % 1
  return <Shot cam={still()}>
    <Grad id="rm" top="#10142A" mid="#1A2040" bottom="#0E1020" />
    {/* # wall panels + blue screen glow behind everything */}
    {Array.from({ length: 6 }, (_, k) => <rect key={`wp${k}`} x={k * 180 + 6} y={400} width={168} height={890} rx={6} fill="#20284A" stroke="#151A30" strokeWidth={4} />)}
    <Glow id="rm-gl" x={540} y={850} r={560} c="#3A7AFF" o={0.22} />
    {/* # server racks on both sides with blinking lights */}
    {[0, 980].map((rx, k) => <g key={`rk${k}`}><rect x={rx} y={420} width={100} height={880} fill="#151A2C" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 18 }, (_, j) => <g key={j}><rect x={rx + 10} y={440 + j * 47} width={80} height={36} rx={4} fill="#262E48" />
        <circle cx={rx + 24} cy={458 + j * 47} r={5} fill={[NEON.teal, NEON.gold, RED, '#5AE87A'][(j * 3 + k) % 4]} /><rect x={rx + 38} y={454 + j * 47} width={44} height={6} rx={2} fill="#4A5478" /></g>)}</g>)}
    {/* # a third row of small screens between the big monitors */}
    {[[540, 470], [140, 1210], [940, 1210]].map(([sx, sy], k) => <g key={`ss${k}`} transform={`translate(${sx} ${sy})`}><rect x={-110} y={-60} width={220} height={120} rx={8} fill="#1E2230" stroke={INK} strokeWidth={4} />
      <rect x={-98} y={-48} width={196} height={96} rx={4} fill={['#1E4A3A', '#2A1E4A', '#1E3A5A'][k]} />
      {Array.from({ length: 6 }, (_, j) => <rect key={j} x={-84 + j * 30} y={30 - ((j * 37 + k * 11) % 60)} width={20} height={((j * 37 + k * 11) % 60) + 10} fill={[NEON.teal, NEON.gold, CHIP.red][j % 3]} opacity={0.85} />)}</g>)}
    {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${130 + (k % 5) * 205} ${170 + Math.floor(k / 5) * 150})`}><rect x={-90} y={-70} width={180} height={130} rx={10} fill="#1E2230" stroke={INK} strokeWidth={4} />
      <rect x={-78} y={-58} width={156} height={106} rx={4} fill={['#1E3A5A', '#2A1E4A', '#1E4A3A', '#3A2A1E', '#1E3A5A', '#3A1E2A'][k % 6]} />
      <ellipse cx={0} cy={20} rx={60} ry={16} fill={FELT[1]} opacity={0.8} />{[-30, 0, 30].map((dx, j) => <circle key={j} cx={dx} cy={-20} r={10} fill="#C8A080" opacity={0.7} />)}</g>)}
    {[[260, 760, 0.58, -1], [820, 760, 0.58, 2], [540, 1120, 0.9, 3]].map(([x, y, s, hi], k) => <BetMonitor key={k} x={x} y={y} s={s} grow={k === 2 ? on(f, s18 + 4, 20) : 1} hi={k === 2 ? (f > play18 ? 3 : -1) : hi} face={k === 2 && f > telling} />)}
    <rect x={0} y={1300} width={SW} height={60} fill="#2A3048" stroke={INK} strokeWidth={4} /><rect x={0} y={1360} width={SW} height={560} fill="#1A1E30" />
    {[160, 420].map((kx, k) => <g key={k} transform={`translate(${kx} 1330)`}><rect x={-110} y={-20} width={220} height={36} rx={6} fill="#3A4060" stroke={INK} strokeWidth={3} />{Array.from({ length: 10 }, (_, j) => <rect key={j} x={-100 + j * 20} y={-14} width={16} height={10} rx={2} fill="#9AA4C8" />)}</g>)}
    {Array.from({ length: 12 }, (_, k) => <circle key={`l${k}`} cx={80 + k * 80} cy={1400} r={8} fill={[NEON.teal, RED, NEON.gold][k % 3]} opacity={0.8} />)}
    <rect x={0} y={1440} width={SW} height={20} fill="#2A3048" />
    {/* # the desk top in front of the officers: papers, a mug, a phone, chair backs */}
    {Array.from({ length: 6 }, (_, k) => <rect key={`fl${k}`} x={0} y={1480 + k * k * 14} width={SW} height={3} fill="#2A3048" opacity={0.7} />)}
    {[[420, 1520], [660, 1530]].map(([cx, cy], k) => <g key={`ch${k}`}><rect x={cx - 70} y={cy} width={140} height={200} rx={30} fill="#2A2A3A" stroke={INK} strokeWidth={5} /><rect x={cx - 10} y={cy + 200} width={20} height={120} fill="#1A1A24" /></g>)}
    <rect x={480} y={1350} width={110} height={70} rx={4} fill="#F4F0E4" stroke={INK} strokeWidth={3} transform="rotate(-6 535 1385)" />
    <rect x={620} y={1340} width={44} height={56} rx={8} fill="#E8735A" stroke={INK} strokeWidth={3} /><path d="M664 1352 q20 0 20 16 q0 16 -20 16" fill="none" stroke={INK} strokeWidth={4} />
    <Pulse x={540} y={760} p={p} s={0.8} />
    <Cast who="csGuard2" pose={act(f, [[s18, 'idle', 'neutral'], [telling, 'pointUp', 'smug']])} at={P(230, 1850, 0.9)} f={f} />
    <Cast who="csGuard" pose={act(f, [[s18, 'idle', 'neutral'], [money18, 'think', 'thinking'], [telling, 'point', 'smug']])} at={P(840, 1850, 0.95)} f={f} flip />
    <Grade id="rm-g" tint="#7FD0FF" tintO={0.04} vig={0.5} />
  </Shot>
}
// # a smaller slot machine for the receding aisle (k picks the colour)
const Slot2: React.FC<{ x: number; y: number; s: number; k: number }> = ({ x, y, s, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-360} width={180} height={360} rx={16} fill="#2A2234" stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-360} width={180} height={70} rx={16} fill={[NEON.violet, NEON.pink, NEON.teal, NEON.gold][k % 4]} stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-270} width={132} height={90} rx={8} fill="#FFF8EA" stroke={INK} strokeWidth={4} />
    {[-40, 0, 40].map((cx, j) => <text key={j} x={cx} y={-208} textAnchor="middle" fill={RED} style={BB(52)}>7</text>)}
    <rect x={-70} y={-150} width={140} height={44} rx={6} fill="#141018" />
  </g>
)

// ============================================================ ACT 4 — the last chip, the taxi, the payoff (s19–s25)
const CsEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), bet19 = c('s19:bet'), last19 = c('s19:last'), lose19 = c('s19:lose')
  const s20 = c('s20'), gone20 = c('s20:gone'), barely = c('s20:barely'), anything = c('s20:anything')
  const s21 = c('s21'), taxi21 = c('s21:taxi'), tonight = c('s21:tonight'), thirty21 = c('s21:thirty'), usual = c('s21:usual')
  const s22 = c('s22'), driver = c('s22:driver'), thirty22 = c('s22:thirty'), spare22 = c('s22:spare'), fifty22 = c('s22:fifty'), hurts22 = c('s22:hurts')
  const s23 = c('s23'), cash23 = c('s23:cash'), hurt23 = c('s23:hurt'), more23 = c('s23:more'), hundred23 = c('s23:hundred'), chips23 = c('s23:chips')
  const s24 = c('s24'), change = c("s24:change"), lose24 = c('s24:lose'), changes = c('s24:changes'), hurts24 = c('s24:hurts')
  const s25 = c('s25'), follow = c('s25:follow')
  const shot = cut(f, [[s19, 'last'], [s20, 'out'], [s21, 'cab'], [tonight, 'meter'], [s22, 'pay'], [s23, 'scale'], [s24, 'equal'], [s25, 'home']])

  if (shot === 'last') {
    // # you push your last chip; the dealer turns her card — 21 — and sweeps it away; you put a hand to your face
    const b = easeInOut(span(f, bet19 - 2, bet19 + 12)), sw = easeInOut(span(f, lose19, lose19 + 12))
    return <Shot cam={still()}>
      <Floor id="ls" wall={960} dim={0.25} />
      <Cast who="csDealer" pose={act(f, [[s19, 'idle', 'neutral'], [lose19 - 4, 'pull', 'smug']])} at={P(560, 1270, 1.0)} f={f} />
      <BJTable y={1170} x={560} s={0.95} spots={[-280, 0, 280]} />
      <ChipTray x={560} y={1190} s={0.75} />
      <Card x={520} y={1330} face="A" rot={-5} /><Card x={610} y={1330} face={f > lose19 - 8 ? 'K' : undefined} red rot={6} />
      <Card x={300} y={1420} face="9" rot={-4} /><Card x={370} y={1424} face="8" red rot={5} />
      <ChipStack x={lerp(lerp(230, 290, b), 560, sw)} y={lerp(lerp(1530, 1500, b), 1250, sw)} n={1} w={92} o={1 - on(f, lose19 + 8, 6)} />
      <Cast who="hero" pose={act(f, [[s19, 'idle', 'neutral'], [bet19 - 4, 'push', 'neutral'], [lose19 + 2, 'facepalm', 'worried']])} at={P(110, 1860, 0.95)} f={f} />
      <Grade id="ls-g" tint="#9A8AFF" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'out') {
    // # out through the gold doors into the night: a hundred dollars gone — you turn your empty pockets out and just shrug
    return <Shot cam={still()}>
      <NightCity id="ot" h={1000} />
      <Facade id="ot-f" f={f} doors={0.6} />
      <Palm x={90} y={1470} s={1.1} /><Palm x={1000} y={1470} s={1.05} flip />
      <Kerb y={1460} road={200} />
      <path d="M360 1460 H720 L820 1660 H260 Z" fill={WINE[1]} stroke={INK} strokeWidth={4} />
      <Cast who="hero" pose={act(f, [[s20, 'emptyPockets', 'neutral'], [barely, 'shrug', 'smiling'], [anything, 'relax', 'smiling']])} at={P(540, 1680, 0.9)} f={f} />
      <Label x={540} y={1120} text="−$100" o={on(f, gone20 - 2, 8) * (1 - on(f, barely, 8))} c={TEAL} />
      <Grade id="ot-g" tint="#FF8AD0" tintO={0.05} vig={0.42} />
    </Shot>
  }
  if (shot === 'cab') {
    // # a taxi pulls up at the kerb; you wave it down
    const x = lerp(1500, 620, easeOut(span(f, s21, taxi21 + 16)))
    return <Shot cam={still()}>
      <NightCity id="cb" h={1100} />
      <rect x={0} y={700} width={SW} height={500} fill="#2E2A48" />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 180} y={820} width={120} height={300} fill={k % 2 ? '#FFD88A' : '#5A4A7A'} stroke={INK} strokeWidth={4} opacity={0.8} />)}
      <Kerb y={1200} road={180} glow={NEON.gold} />
      <Crowd n={5} x0={420} x1={1040} y={1200} s={0.5} colors={['#5A4A7A', '#3A5A6A', '#7A4A5A', '#4A5A3A']} o={0.8} />
      <Cab x={x} y={1640} s={1.9} dir={1} />
      <Cast who="hero" pose={act(f, [[s21, 'idle', 'neutral'], [taxi21 - 6, 'waveA', 'smiling', 'waveB', 12]])} at={P(150, 1380, 0.95)} f={f} />
      <Grade id="cb-g" tint="#FFC94A" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'meter') {
    // # the taxi meter: the red fare climbs to $32.00 — more than usual; you stare at it from the back seat window
    const fare = lerp(8, 32, easeInOut(span(f, tonight, thirty21 + 20)))
    return <Shot cam={still()}>
      <NightCity id="mt" h={1100} />
      {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 211) % 1080} cy={500 + ((k * 277) % 500)} r={30 + ((k * 31) % 50)} fill={[NEON.gold, NEON.pink, NEON.teal][k % 3]} opacity={0.18} />)}
      <path d="M0 0 H1080 V140 Q540 60 0 140 Z" fill="#1A1A22" stroke={INK} strokeWidth={5} />
      <rect x={0} y={0} width={60} height={1100} fill="#1A1A22" /><rect x={1020} y={0} width={60} height={1100} fill="#1A1A22" />
      <rect x={540} y={140} width={10} height={40} fill="#1A1A22" /><rect x={410} y={176} width={270} height={84} rx={20} fill="#2A2A34" stroke={INK} strokeWidth={5} />
      <rect x={424} y={188} width={242} height={60} rx={14} fill="#D8A47E" /><rect x={424} y={188} width={242} height={18} rx={8} fill="#5A5048" />
      {[500, 590].map((ex) => <g key={ex}><ellipse cx={ex} cy={226} rx={20} ry={12} fill="#FFFFFF" /><circle cx={ex + 4} cy={226} r={8} fill={INK} /></g>)}
      <path d="M545 260 V330" stroke="#3A3A44" strokeWidth={3} /><path d="M520 330 l25 -10 l25 10 l-25 60 Z" fill="#5AC87A" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 26 }, (_, k) => <circle key={`d${k}`} cx={80 + (k * 137) % 920} cy={180 + (k * 211) % 700} r={6 + (k % 4) * 3} fill="#FFFFFF" opacity={0.3} />)}
      <path d="M0 1000 Q540 900 1080 1000 V1920 H0 Z" fill="#2A2A34" stroke={INK} strokeWidth={6} /><path d="M0 1000 Q540 900 1080 1000" stroke="#4A4A58" strokeWidth={10} fill="none" />
      <g transform="translate(900 1260)" opacity={0}><circle r={190} fill="none" stroke="#1A1A22" strokeWidth={40} /><circle r={190} fill="none" stroke={INK} strokeWidth={4} /><path d="M-180 0 H180 M0 0 V180" stroke="#1A1A22" strokeWidth={30} /><circle r={50} fill="#1A1A22" stroke={INK} strokeWidth={4} /></g>
      {[200, 330].map((vx, k) => <rect key={k} x={vx - 50} y={1090} width={100} height={36} rx={10} fill="#3A3A48" stroke={INK} strokeWidth={3} />)}
      {[240, 840].map((sx, k) => <g key={`st${k}`}><rect x={sx - 150} y={1260} width={300} height={700} rx={60} fill="#5A3A2A" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((r) => <path key={r} d={`M${sx - 130} ${1340 + r * 110} H${sx + 130}`} stroke="#4A2E20" strokeWidth={6} />)}
        <rect x={sx - 90} y={1120} width={180} height={150} rx={40} fill="#6A4632" stroke={INK} strokeWidth={6} /><rect x={sx - 14} y={1250} width={10} height={30} fill="#9A9AA8" /><rect x={sx + 8} y={1250} width={10} height={30} fill="#9A9AA8" /></g>)}
      <Meter x={540} y={760} s={1.25} fare={fare} />
      <Label x={540} y={1040} text="MORE THAN USUAL" o={on(f, usual - 2, 8)} c={RED} size={46} />
      <Grade id="mt-g" tint="#FF4A3A" tintO={0.04} vig={0.5} />
    </Shot>
  }
  if (shot === 'pay') {
    // # by the cab you count $32 from your spare $50 into the driver's hand — a twenty, a ten, two ones — and it hurts
    const hp = act(f, [[s22, 'hold', 'neutral'], [thirty22 - 4, 'offer', 'worried'], [hurts22, 'despair', 'worried']]), at = P(300, 1780, 0.95), h = handOf(hp, at)
    const give = (k: number) => easeInOut(span(f, thirty22 - 2 + k * 5, thirty22 + 12 + k * 5))
    const notes: [string, number][] = [['20', 200], ['10', 180], ['1', 150], ['1', 150]]
    return <Shot cam={still()}>
      <NightCity id="py" h={1100} />
      <rect x={0} y={700} width={SW} height={500} fill="#2E2A48" />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 180} y={820} width={120} height={300} fill={k % 2 ? '#FFD88A' : '#5A4A7A'} stroke={INK} strokeWidth={4} opacity={0.8} />)}
      <Kerb y={1200} road={180} glow={NEON.gold} />
      <Crowd n={6} x0={20} x1={1060} y={1200} s={0.5} colors={['#5A4A7A', '#3A5A6A', '#7A4A5A', '#4A5A3A']} o={0.8} />
      <Cab x={600} y={1520} s={1.7} dir={1} lights={false} />
      <Cast who="csTaxi" pose={act(f, [[s22, 'idle', 'neutral'], [driver, 'receive', 'neutral']])} at={P(800, 1800, 0.95)} f={f} flip />
      <Cast who="hero" pose={hp} at={at} f={f} />
      {notes.map(([v, w], k) => <Bill key={k} x={lerp(h.x + 30, 700 - k * 10, give(k))} y={lerp(h.y - 30, h.y - 70 - k * 18, give(k))} v={v} w={w} rot={lerp(-10, 6 - k * 4, give(k))} o={on(f, thirty22 - 4 + k * 5, 4)} />)}
      <Label x={300} y={1080} text="$50 → $18" o={on(f, fifty22, 8)} size={46} />
      <Sting x={faceX(hp, at)} y={1360} o={on(f, hurts22, 8)} s={0.7} />
      <Grade id="py-g" tint="#FFC94A" tintO={0.04} vig={0.42} />
    </Shot>
  }
  if (shot === 'scale') {
    // # the pain scale: $32 of cash on one pan, $100 of chips on the other — the small pile of cash sinks lower
    const tilt = lerp(0, -1, easeInOut(span(f, hurt23, more23 + 14)))
    return <Shot cam={still()}>
      <Flat id="sc" floor={1500} />
      <Scale x={540} y={800} s={1.0} tilt={tilt}
        left={<g opacity={on(f, s23, 8)}>{[0, 1, 2, 3].map((k) => <Bill key={k} x={-30 + k * 18} y={-20 - k * 14} v={['20', '10', '1', '1'][k]} w={180} rot={-8 + k * 5} />)}</g>}
        right={<g opacity={on(f, hundred23 - 2, 8)}>{[0, 1, 2, 3].map((k) => <ChipStack key={k} x={-105 + k * 70} y={-4} n={5} w={62} />)}</g>} />
      <Sofa x={540} y={1840} s={0.9} c="#4A7AB8" />
      <Cast who="hero" pose={act(f, [[s23, 'sit', 'thinking'], [hurt23, 'sit', 'worried']])} at={P(540, 1820, 0.78)} f={f} />
      <Label x={230} y={1420} text="$32 CASH" o={on(f, cash23, 8)} c={RED} />
      <Label x={850} y={1420} text="$100 CHIPS" o={on(f, chips23, 8)} c={TEAL} />
      <Grade id="sc-g" tint="#FFFFFF" tintO={0.02} vig={0.25} />
    </Shot>
  }
  if (shot === 'equal') {
    // # same money: a $5 bill and a $5 chip on two pedestals, equal; then each gets its pain gauge — bill red, chip green
    const g = on(f, changes, 12)
    return <Shot cam={still()}>
      <Flat id="eq" floor={1500} />
      {[270, 810].map((x, k) => <g key={k}><path d={`M${x - 150} 1500 L${x - 120} 1240 H${x + 120} L${x + 150} 1500 Z`} fill={k ? '#2FA06E' : '#C8925A'} stroke={INK} strokeWidth={6} /><rect x={x - 130} y={1220} width={260} height={30} rx={10} fill={GOLD[1]} stroke={INK} strokeWidth={4} /></g>)}
      <Bill x={270} y={1130} v="5" w={300} rot={-4} />
      <Chip x={810} y={1130} r={110} v="5" tilt={0.8} />
      <g opacity={on(f, lose24 - 4, 8) * (1 - g)}><circle cx={540} cy={1140} r={56} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={540} y={1166} textAnchor="middle" fill={TEAL} style={BB(80)}>=</text></g>
      <g opacity={g}><Gauge x={270} y={860} s={0.8} v={lerp(0.2, 0.9, on(f, hurts24 - 4, 16))} /><Gauge x={810} y={860} s={0.8} v={lerp(0.2, 0.15, on(f, hurts24 - 4, 16))} /></g>
      <Cast who="hero" pose={act(f, [[s24, 'explain', 'neutral'], [change, 'crossNoA', 'neutral'], [changes, 'point', 'smiling']])} at={P(540, 1890, 0.82)} f={f} />
      <Grade id="eq-g" tint="#FFFFFF" tintO={0.02} vig={0.25} />
    </Shot>
  }
  // # walking home under the lamps, the LUCKY STAR glowing behind you; you wave goodbye
  return <Shot cam={still()}>
    <NightCity id="hm" h={1200} />
    <g transform="translate(540 300) scale(0.55)" opacity={0.85}><Facade id="hm-f" f={f} /></g>
    <rect x={0} y={1180} width={SW} height={740} fill="#2E2A44" />
    <Kerb y={1380} road={160} glow={NEON.pink} />
    {[120, 960].map((lx, k) => <g key={k}><rect x={lx - 8} y={700} width={16} height={700} fill="#2E2A3A" stroke={INK} strokeWidth={3} /><ellipse cx={lx} cy={700} rx={36} ry={16} fill="#FFF0C0" /><Glow id={`hm-l${k}`} x={lx} y={720} r={260} c="#FFE2A0" o={0.35} /></g>)}
    <Crowd n={5} x0={60} x1={1020} y={1370} s={0.45} colors={['#5A4A7A', '#3A5A6A', '#7A4A5A', '#4A5A3A']} o={0.7} />
    <Cab x={lerp(1400, -400, span(f, s25, s25 + 90))} y={1720} s={1.5} dir={1} />
    <Cast who="hero" pose={act(f, [[s25, 'waveA', 'smiling', 'waveB', 12], [follow + 30, 'relax', 'smiling']])} at={P(540, 1520, 0.9)} f={f} />
    <Grade id="hm-g" tint="#FF8AD0" tintO={0.05} vig={0.45} />
  </Shot>
}

export const STORYCHIPS = [
  makePiece('cs-hook', 'Story Short (casino chips): split hook — top, your 20 red chips sliding across the felt to a smiling dealer while you shrug (−$100); bottom, three $10 bills leaving your hand at a sunny café till as you wince (−$30); then your seat at the blackjack table with a stack of chips glowing right in front of you',
    { canvas: 'tall', mood: 'dark', Component: CsHook,
      beats: [...beat('s1', ['', 'hundred', 'casino', 'painful', 'thirty', 'life']), ...beat('s2', ['', 'answer', 'front'])],
      scenes: [S('s1', 'casino vs café', ['casino table', 'dealer', 'sliding chips', 'you shrugging', 'café till', 'barista', 'three $10 bills', 'you wincing']),
        S('s2', 'your seat', ['casino wall', 'chandeliers', 'dealer', 'blackjack table', 'cards', 'glowing chip stack', 'your hand'])],
      sfx: [] }),
  makePiece('cs-arrive', 'Story Short (casino chips): the LUCKY STAR casino at night, you walking in; your wallet with $100 to play and $50 tucked in your pocket for the taxi; the brass cashier cage (bill slides in, drawer, 20 chips out, $5 each); the drawer shutting; a stack of red chips clicking in your hand; the blackjack table (two chips pushed, swept, two more); chips turning into board-game pawns, a $10 bill crossed out; the casino floor and the dealer wagging a finger',
    { canvas: 'tall', mood: 'dark', Component: CsArrive,
      beats: [...beat('s3', ['', 'walk', 'casino', 'hundred', 'play', 'spare', 'fifty', 'pocket', 'taxi']), ...beat('s4', ['', 'slide', 'cashier', 'drawer', 'twenty', 'back', 'five']),
        ...beat('s5', ['', 'hand', 'colourful', 'clicks']), ...beat('s6', ['', 'push', 'lose', 'push#2']), ...beat('s7', ['', 'moving', 'pieces', 'not', 'spending', 'dollars']), ...beat('s8', ['', 'not', 'accident'])],
      scenes: [S('s3', 'casino front', ['night skyline', 'LUCKY STAR sign', 'marquee bulbs', 'gold doors', 'palms', 'red carpet', 'you walking']),
        S('s3:hundred', 'wallet + pocket', ['your hand', 'wallet', '$100 bill', '$50 bill', 'jeans pocket']),
        S('s4', 'cashier cage', ['brass bars', 'chip racks', 'cashier', 'counter', 'drawer', '$100 bill', '20 chips', 'you']),
        S('s5', 'drawer shuts', ['cage counter', 'drawer', 'cashier']), S('s5:hand', 'chips in hand', ['your hand', 'tall chip stack', 'clicking top chips']),
        S('s6', 'blackjack table', ['slots', 'chandeliers', 'dealer', 'table', 'cards', 'your chips', 'you']),
        S('s7', 'board game', ['board', 'chips → pawns', '$10 bill', 'cross', 'you']), S('s8', 'casino floor', ['slot rows', 'far tables', 'chandeliers', 'dealer'])],
      sfx: [] }),
  makePiece('cs-pain', 'Story Short (casino chips): a sunny café where you count bills out and wince; a lab with two researchers and a PAIN OF PAYING gauge; a hand of $20 bills peeling away as the gauge goes red; the bills folding into one chip as the gauge drops; two test tables (cash: small bet; tokens: big stack moved to the risky red slice); back at your seat a big chip rising from the glowing stack',
    { canvas: 'tall', mood: 'dark', Component: CsPain,
      beats: [...beat('s9', ['', 'cash', 'see', 'count', 'hurts', 'go']), ...beat('s10', ['', 'researchers', 'pain', 'cash', 'most', 'see', 'losing']),
        ...beat('s11', ['', 'hides', 'experiments', 'plastic', 'cash', 'more', 'bigger', 'risks']), ...beat('s12', ['', 'front', 'whole', 'chips'])],
      scenes: [S('s9', 'café till', ['menu boards', 'plants', 'pastry case', 'register', 'barista', 'you', '$10 bills']),
        S('s10', 'lab', ['binder shelves', 'two researchers', 'gauge', 'stand']), S('s10:cash', 'bills you can see', ['gauge in the red', 'hand of $20 bills', 'bills leaving']),
        S('s11', 'chip hides it', ['bills → chip', 'gauge drops', 'your hand']), S('s11:experiments', 'two test tables', ['odds wheels', 'cash bet', 'token stack', 'two players']),
        S('s12', 'it’s the chips', ['your seat', 'dealer', 'glowing stack', 'big rising chip'])],
      sfx: [] }),
  makePiece('cs-night', 'Story Short (casino chips): midnight at the table, your phone at 12:00, one chip left; outside, the 24h shop owner shaking his head at your chip; the long aisle to the tiny cashier cage with a dotted path; an x-ray of the chip lighting a hidden tag; Las Vegas at night with the bronze tower glowing; antennas under the felt pinging to a bet-size screen; the surveillance room screen showing you and your bets',
    { canvas: 'tall', mood: 'dark', Component: CsNight,
      beats: [...beat('s13', ['', 'midnight', 'last']), ...beat('s14', ['', 'building', 'shop', 'take']), ...beat('s15', ['', 'walk', 'way', 'cashier']),
        ...beat('s16', ['', 'know', 'chips', 'tiny', 'tag', 'hidden']), ...beat('s17', ['', 'wynn', 'tags', 'track', 'much', 'bet']), ...beat('s18', ['', 'money', 'telling', 'play'])],
      scenes: [S('s13', 'midnight table', ['dim casino', 'dealer', 'table', 'phone 12:00', 'last chip', 'you']),
        S('s14', 'shop across the street', ['night skyline', '24H MARKET', 'shop owner', 'street', 'casino doors', 'you + chip', 'cross']),
        S('s15', 'long aisle', ['receding slot rows', 'tiny cashier cage', 'carpet', 'dotted path', 'you']),
        S('s16', 'x-ray chip', ['giant chip', 'scan band', 'hidden tag', 'your hand']), S('s17', 'las vegas', ['night boulevard', 'resort towers', 'bronze tower glow', 'palms']),
        S('s17:tags', 'under the felt', ['felt', 'antenna loops', 'chips pinging', 'cables', 'bet-size screen']), S('s18', 'surveillance room', ['wall of screens', 'your face', 'your bets', 'officer'])],
      sfx: [] }),
  makePiece('cs-end', 'Story Short (casino chips): your last chip pushed and swept, hand to face; out through the gold doors with empty pockets, shrugging; a taxi pulling up; the meter climbing to $32.00; paying the driver $32 from your $50 and wincing; a balance scale where $32 cash sinks lower than $100 in chips; a $5 bill and a $5 chip equal, then their pain gauges; walking home under the lamps, waving',
    { canvas: 'tall', mood: 'dark', Component: CsEnd,
      beats: [...beat('s19', ['', 'bet', 'lose']), ...beat('s20', ['', 'gone', 'barely']), ...beat('s21', ['', 'taxi', 'tonight', 'thirty', 'usual']),
        ...beat('s22', ['', 'driver', 'thirty', 'fifty', 'hurts']), ...beat('s23', ['', 'cash', 'hurt', 'hundred', 'chips']), ...beat('s24', ['', 'change', 'lose', 'changes', 'hurts']), ...beat('s25', ['', 'follow'])],
      scenes: [S('s19', 'last chip', ['dim table', 'dealer', 'cards', 'last chip', 'you']), S('s20', 'out the doors', ['casino front', 'gold doors', 'you, empty pockets']),
        S('s21', 'taxi arrives', ['night street', 'cab', 'you waving']), S('s21:tonight', 'meter', ['meter $32.00', 'back seat', 'you shocked']),
        S('s22', 'paying the driver', ['cab', 'driver', 'you', '$20 $10 $1 $1']), S('s23', 'pain scale', ['balance scale', '$32 cash pan', '$100 chips pan']),
        S('s24', 'same money, different pain', ['$5 bill', '$5 chip', 'pedestals', 'gauges', 'you']), S('s25', 'walk home', ['night street', 'lamps', 'casino sign', 'you waving'])],
      sfx: [] }),
]
