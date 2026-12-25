// ============================================================
// SHORT — "Why Casinos Make You Play With Chips Instead of Cash"
// (2026-11-18)
// Own world: a bright casino cashier cage — mint-teal walls, cream
// counter, brass bars — so this casino video looks nothing like the dark
// clocks / drinks ones. Hero object: one big chip.
// Visual hook (r100/r110): frame 0 = your green banknotes slide under the
// brass bars; on "chips" they come back as a tall colourful stack; on
// "gone" the stack vanishes chip by chip and a big chip spins with no "$"
// on it at all.
// Story (r118): pain of paying (notes counted out, a little "ouch" heart
// meter) → play money: $50 cash vs $50 gift card (gift card spends more;
// same list) → gambling with plastic tokens: more and riskier bets →
// trick 2 speed (identical chips, scale weighs a stack; more bets per
// hour) → chips only work inside (a "no" sign at a shop) → twist: RFID
// tags inside chips (Wynn) track bets → payoff: count dollars, not
// colours.
// Sourced: Raghubir & Srivastava 2008; ACR gambling-token experiment;
// Wikipedia casino token (speed, weigh, redeem, unique sets, RFID Wynn).
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const BG0 = '#DFF5EF', BG1 = '#A9E1D3', INK = '#16323A', BRASS = '#C89B3C', CREAM = '#FFF7E6', NOTE = '#7FB59A', WHITE = '#FFFFFF', RED = '#E5484D'
const CHIPS = ['#E5484D', '#3FA9F5', '#F2C230', '#8E5BD8', '#2FB58E']

// ------------------------------------------------------------ the world
const Chip: React.FC<{ x: number; y: number; col: string; s?: number; o?: number; face?: boolean; label?: string; spin?: number }> = ({ x, y, col, s = 1, o = 1, face = false, label, spin = 0 }) => (
  face
    ? <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.08, Math.abs(Math.cos(spin)))} ${s})`} opacity={o}>
        <circle r={110} fill={col} stroke={WHITE} strokeWidth={8} />
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-14} y={-110} width={28} height={30} fill={WHITE} transform={`rotate(${k * 45})`} />)}
        <circle r={70} fill={WHITE} opacity={0.9} /><circle r={62} fill="none" stroke={col} strokeWidth={4} strokeDasharray="10 8" />
        {label && <text y={22} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>{label}</text>}
      </g>
    : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><ellipse rx={40} ry={15} fill={col} stroke={WHITE} strokeWidth={3} /><ellipse rx={22} ry={8} fill="none" stroke={WHITE} strokeWidth={3} strokeDasharray="6 5" /></g>
)
const Stack: React.FC<{ x: number; y: number; n: number; col?: string; s?: number; mixed?: boolean }> = ({ x, y, n, col = CHIPS[0], s = 1, mixed = false }) => (
  <g>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, k) => <Chip key={k} x={x} y={y - k * 13 * s} col={mixed ? CHIPS[k % 5] : col} s={s} />)}</g>
)
const Note: React.FC<{ x: number; y: number; s?: number; t?: string; rot?: number; o?: number }> = ({ x, y, s = 1, t = '$', rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-56} width={240} height={112} rx={10} fill={NOTE} stroke={INK} strokeWidth={4} />
    <rect x={-100} y={-40} width={200} height={80} rx={6} fill="none" stroke={CREAM} strokeWidth={3} />
    <circle r={28} fill={CREAM} opacity={0.8} /><text y={18} textAnchor="middle" fill={INK} style={{ font: '400 52px "Bebas Neue"' }}>{t}</text>
  </g>
)
// # the cashier window: brass bars + a counter slot
const Cage: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}>
    <rect x={320} y={440} width={600} height={520} rx={20} fill={CREAM} stroke={BRASS} strokeWidth={10} />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={360 + k * 74} y={440} width={14} height={440} fill={BRASS} />)}
    <rect x={320} y={880} width={600} height={80} fill="#E9D9B5" stroke={BRASS} strokeWidth={6} />
    <text x={620} y={500} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"', letterSpacing: 8 }}>CASHIER</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const CpHook: React.FC<PieceProps> = ({ f, c }) => {
  const cash = c('s1:cash'), colourful = c('s1:colourful'), chips = c('s1:chips'), hour = c('s1:hour'), gone = c('s1:gone')
  const s2 = c('s2'), play = c('s2:play'), chips2 = c('s2:chips')
  const chip3 = c('s3:chip'), feel = c('s3:feel'), money = c('s3:money'), point = c('s3:point')
  const secret = c('s4:secret')
  const slideIn = on(f, cash, 14)
  const n = f < chips ? 0 : lerp(14, 0, on(f, hour, 50))
  const big = on(f, s2 - 2, 8)
  return (
    <g>
      <TallStage id="cph" f={f} />
      <Sky id="cph" top={BG0} bottom={BG1} />
      <Cage o={1 - big} />
      <g opacity={1 - big}>
        {[0, 1, 2].map((k) => <Note key={k} x={lerp(440, 600, slideIn) + k * 14} y={920 - k * 10} s={0.9} rot={-6 + k * 5} o={1 - on(f, chips - 2, 6)} />)}
        <Stack x={640} y={930} n={n} mixed s={1.2} />
        <g opacity={on(f, gone, 6)}><Label x={640} y={720} text="ALL GONE" size={70} font="Bebas Neue" color={RED} /></g>
      </g>
      <Flash f={f} at={chips} col={CHIPS[2]} k={0.15} />
      {/* # the big spinning chip — no $ sign on it */}
      <g opacity={big}>
        <Chip x={CX + 140} y={760} col={CHIPS[0]} s={1.9} face spin={f / 9} label={f >= money ? '?' : ''} />
        <g opacity={on(f, money, 6)}><Note x={CX + 140} y={1080} s={0.8} o={1} /><path d={`M${CX + 30} 1020 L${CX + 250} 1140 M${CX + 250} 1020 L${CX + 30} 1140`} stroke={RED} strokeWidth={14} strokeLinecap="round" /></g>
      </g>
      <Person f={f} who="buyer" beats={[[0, 'offer', 'smiling'], [chips, 'celebrate', 'smiling'], [gone, 'shock', 'shocked'], [s2, 'think', 'thinking'], [point, 'explain', 'smug'], [secret, 'lookFar', 'thinking']]} x={150} y={1270} s={0.85} />
      <Headline f={f} y={300} lines={[[cash, 'CASH → CHIPS', INK, 150], [hour, 'AN HOUR LATER…', INK, 130], [s2, 'WHY CHIPS?', INK, 160], [feel, 'IT DOESN\'T FEEL LIKE MONEY', RED, 90], [point, 'THAT\'S THE POINT', INK, 130], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="cph" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) TRICK 1 — PLAY MONEY (s5–s12)
const CpPain: React.FC<PieceProps> = ({ f, c }) => {
  const handing = c('s5:handing'), real = c('s5:real'), notes = c('s5:notes'), count = c('s5:count'), hurts = c('s5:hurts'), go = c('s5:go')
  const pain = c('s6:pain'), paying = c('s6:paying'), most = c('s6:most'), see6 = c('s6:see'), losing = c('s6:losing')
  const isnt = c('s7:cash'), play = c('s7:play'), money7 = c('s7:money')
  const study = c('s8:study'), n50 = c('s8:50'), cash8 = c('s8:cash'), gift = c('s8:gift'), card = c('s8:card')
  const same = c('s9:same'), value9 = c('s9:value'), card9 = c('s9:card'), spent = c('s9:spent'), more = c('s9:more')
  const groups = c('s9b:groups'), list = c('s9b:list'), form = c('s9b:form'), different = c('s9b:different')
  const imagine = c('s10:imagine'), chips10 = c('s10:chips')
  const experiment = c('s11:experiment'), plastic = c('s11:plastic'), tokens = c('s11:tokens'), gambled = c('s11:gambled'), bigger = c('s11:bigger'), risks = c('s11:risks')
  const first = c('s12:first'), turn = c('s12:turn'), game = c('s12:game')
  const P1 = 1 - on(f, study - 2, 8), P2 = on(f, study - 2, 8) * (1 - on(f, imagine - 2, 8)), P3 = on(f, imagine - 2, 8)
  const ouch = on(f, hurts, 12) * (1 - on(f, play, 12))
  return (
    <g>
      <TallStage id="cpp" f={f} />
      <Sky id="cpp" top={BG0} bottom={BG1} />
      {/* # P1: counting notes out of a wallet; an OUCH meter rises; then the notes turn into play money */}
      <g opacity={P1}>
        {[0, 1, 2, 3].map((k) => <Note key={k} x={460 + k * 90} y={760 - k * 30} s={0.8} rot={-10 + k * 6} o={on(f, count + k * 3, 4)} t={f >= play ? '★' : '$'} />)}
        <g transform="translate(830 700)" opacity={on(f, hurts, 6)}>
          <rect x={-40} y={-200} width={80} height={400} rx={40} fill={WHITE} stroke={INK} strokeWidth={4} />
          <rect x={-30} y={190 - 380 * ouch} width={60} height={380 * ouch} rx={30} fill={RED} />
          <text y={260} textAnchor="middle" fill={RED} style={{ font: '400 50px "Bebas Neue"' }}>OUCH</text>
        </g>
        <g opacity={on(f, see6, 6) * (1 - on(f, play, 6))}><Label x={560} y={960} text={f >= losing ? 'YOU SEE WHAT YOU LOSE' : 'YOU SEE IT…'} size={52} font="Bebas Neue" color={INK} /></g>
        <g opacity={on(f, play, 6)}><Label x={560} y={960} text="PLAY MONEY: NO OUCH" size={56} font="Bebas Neue" color={CHIPS[4]} /></g>
        <Person f={f} who="investorF" beats={[[handing, 'offer', 'neutral'], [hurts, 'nervous', 'worried'], [play, 'celebrate', 'smiling']]} x={170} y={1270} s={0.85} />
      </g>
      {/* # P2: $50 cash vs $50 gift card — bags of shopping */}
      <g opacity={P2}>
        <path d="M500 480 V1240" stroke={INK} strokeWidth={4} strokeDasharray="14 12" opacity={0.3} />
        <g opacity={on(f, cash8, 6)}><Note x={280} y={640} s={0.9} t="$50" /><text x={280} y={760} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>CASH</text></g>
        <g opacity={on(f, card9, 4) * (1 - on(f, spent, 6))}><rect x={570} y={540} width={300} height={200} rx={24} fill="none" stroke={CHIPS[2]} strokeWidth={8} /></g>
        <g opacity={on(f, card, 6)} transform="translate(720 640)"><rect x={-130} y={-80} width={260} height={160} rx={18} fill={CHIPS[3]} stroke={INK} strokeWidth={4} /><text y={-10} textAnchor="middle" fill={WHITE} style={{ font: '400 52px "Bebas Neue"' }}>GIFT CARD</text><text y={50} textAnchor="middle" fill={WHITE} style={{ font: '400 52px "Bebas Neue"' }}>$50</text><text y={120} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}></text></g>
        <g opacity={on(f, value9, 6) * (1 - on(f, spent, 6))} transform={`translate(${CX} 640) scale(${pop(f, value9)})`}><circle r={56} fill={WHITE} stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" fill={INK} style={{ font: '400 90px "Bebas Neue"' }}>=</text></g>
        {/* # spend bars */}
        <path d="M140 1180 H860" stroke={INK} strokeWidth={5} />
        <g opacity={on(f, spent, 6)}><rect x={190} y={1180 - 180} width={180} height={180} rx={8} fill={NOTE} /><rect x={630} y={1180 - 180 - 120 * on(f, more, 14)} width={180} height={180 + 120 * on(f, more, 14)} rx={8} fill={CHIPS[3]} /><g opacity={1 - on(f, list, 6)}><text x={720} y={1180 - 320} textAnchor="middle" fill={CHIPS[3]} style={{ font: '400 60px "Bebas Neue"' }}>SPENT MORE</text></g></g>
        <g opacity={on(f, list, 6)}>{[280, 720].map((x, k) => <g key={k} transform={`translate(${x} 860)`}><rect x={-60} y={-50} width={120} height={100} rx={8} fill={WHITE} stroke={INK} strokeWidth={3} />{[0, 1, 2].map((r) => <path key={r} d={`M-40 ${-25 + r * 25} H40`} stroke={INK} strokeWidth={4} opacity={0.5} />)}</g>)}<Label x={CX} y={960} text="SAME LIST" size={48} font="Bebas Neue" color={INK} /></g>
      </g>
      {/* # P3: plastic tokens — the bets get bigger and riskier */}
      <g opacity={P3}>
        <g opacity={on(f, plastic, 6)}>{CHIPS.map((col, k) => <Chip key={k} x={200 + k * 150} y={620} col={col} s={1.4} />)}<text x={CX} y={720} textAnchor="middle" fill={INK} style={{ font: '400 48px "Bebas Neue"' }}>PLASTIC TOKENS</text></g>
        <g opacity={on(f, gambled, 6)}><Stack x={360} y={1150} n={3} col={NOTE} s={1.2} /><text x={360} y={1220} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>CASH BETS</text>
          <Stack x={640} y={1150} n={lerp(3, 10, on(f, gambled, 20))} mixed s={1.2} /><text x={640} y={1220} textAnchor="middle" fill={RED} style={{ font: '400 40px "Bebas Neue"' }}>TOKEN BETS</text></g>
        <g opacity={on(f, risks, 6)} transform={`translate(820 900) scale(${pop(f, risks)})`}><path d="M0 -70 L70 50 H-70 Z" fill={CHIPS[2]} stroke={INK} strokeWidth={5} /><text y={36} textAnchor="middle" fill={INK} style={{ font: '400 70px "Bebas Neue"' }}>!</text><text y={110} textAnchor="middle" fill={RED} style={{ font: '400 40px "Bebas Neue"' }}>RISKIER</text></g>
        <g opacity={on(f, turn, 6)}><Label x={CX} y={860} text="YOUR MONEY → A GAME" size={60} font="Bebas Neue" color={INK} /></g>
      </g>
      <Headline f={f} y={300} lines={[[handing, 'HANDING OVER CASH', INK, 116], [pain, 'THE PAIN OF PAYING', RED, 116], [play, 'IT FEELS LIKE PLAY MONEY', CHIPS[4], 96], [study, 'ONE STUDY', INK, 140], [same, 'SAME VALUE', INK, 140], [spent, 'GIFT CARD: SPENT MORE', CHIPS[3], 100], [groups, 'ONLY THE MONEY CHANGED', INK, 100], [imagine, 'NOW WITH CHIPS', INK, 140], [gambled, 'THEY GAMBLED MORE', RED, 120], [first, 'TRICK 1: PLAY MONEY', INK, 116]]} />
      <Vignette id="cpp" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) SPEED, INSIDE ONLY, TWIST (s13–s20)
const CpSpeed: React.FC<PieceProps> = ({ f, c }) => {
  const second = c('s13:second'), speed = c('s13:speed'), size = c('s13:size'), weight = c('s13:weight')
  const dealers = c('s14:dealers'), seconds = c('s14:seconds'), weigh = c('s14:weigh'), slow = c('s14:slow')
  const faster = c('s14b:faster'), bets = c('s14b:bets'), hour = c('s14b:hour'), edge = c('s14b:edge'), harder = c('s14b:harder')
  const worth = c('s15:worth'), inside = c('s15:inside'), spend = c('s15:spend'), anywhere = c('s15:anywhere')
  const grab = c('s16:grab'), run = c('s16:run'), own = c('s16:own'), special = c('s16:special')
  const twist = c('s17:twist'), watching = c('s17:watching')
  const tiny = c('s18:tiny'), tracking = c('s18:tracking'), tags = c('s18:tags')
  const vegas = c('s19:vegas'), wynn = c('s19:wynn'), track = c('s19:track'), much = c('s19:much'), bet19 = c('s19:bet')
  const hand = c('s20:hand'), token = c('s20:token'), data = c('s20:data')
  const P1 = 1 - on(f, worth - 2, 8), P2 = on(f, worth - 2, 8) * (1 - on(f, twist - 2, 8)), P3 = on(f, twist - 2, 8)
  const tilt = lerp(0, 0, 1)
  return (
    <g>
      <TallStage id="cps" f={f} />
      <Sky id="cps" top={BG0} bottom={BG1} />
      {/* # P1: identical chips, a scale weighing a stack, a speedometer */}
      <g opacity={P1}>
        <g opacity={on(f, size, 6) * (1 - on(f, dealers, 6))}>{[0, 1, 2, 3].map((k) => <Chip key={k} x={260 + k * 160} y={700} col={CHIPS[1]} s={1.5} />)}<Label x={CX} y={820} text="SAME SIZE · SAME WEIGHT" size={56} font="Bebas Neue" color={INK} /></g>
        <g opacity={on(f, dealers, 6)}>
          <Stack x={300} y={1000} n={on(f, seconds, 10) * 14} col={CHIPS[0]} s={1.2} />
          <g opacity={on(f, seconds, 6)}><text x={300} y={1080} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>COUNTED IN SECONDS</text></g>
          <g opacity={on(f, weigh, 6)} transform="translate(700 1000)"><rect x={-130} y={0} width={260} height={60} rx={10} fill={BRASS} /><rect x={-110} y={-20} width={220} height={24} rx={6} fill="#E9D9B5" /><Stack x={0} y={-36} n={10} col={CHIPS[2]} s={1.1} /><rect x={-70} y={14} width={140} height={34} rx={4} fill={INK} /><text y={42} textAnchor="middle" fill={CHIPS[4]} style={{ font: '400 32px "Bebas Neue"' }}>{f >= weigh + 10 ? '100 g' : '…'}</text></g>
        </g>
        <g opacity={on(f, faster, 6)} transform="translate(500 640)">
          <path d="M-170 0 A170 170 0 0 1 170 0" fill="none" stroke={INK} strokeWidth={16} opacity={0.2} />
          <path d="M0 0 L0 -150" stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${lerp(-70, 70, on(f, faster, 20))})`} />
          <circle r={16} fill={INK} />
          <g opacity={on(f, edge, 6)}><text y={80} textAnchor="middle" fill={RED} style={{ font: '400 50px "Bebas Neue"' }}>MORE BETS → MORE EDGE</text></g>
        </g>
      </g>
      {/* # P2: chips only work inside — a shop says NO; a hand grabbing a losing bet is stopped */}
      <g opacity={P2}>
        <g opacity={on(f, inside, 6)} transform="translate(300 720)"><rect x={-170} y={-130} width={340} height={260} rx={18} fill={CREAM} stroke={BRASS} strokeWidth={8} /><text y={-70} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>CASINO</text><Chip x={0} y={20} col={CHIPS[0]} s={0.85} face label="$25" /><g opacity={on(f, inside, 6)}><path d="M-40 110 l20 20 l40 -40" stroke={CHIPS[4]} strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>
        <g opacity={on(f, spend, 6)} transform="translate(720 720)"><rect x={-170} y={-130} width={340} height={260} rx={18} fill={WHITE} stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>SHOP</text><Chip x={0} y={20} col={CHIPS[0]} s={0.6} /><g opacity={on(f, anywhere, 6)}><circle cy={20} r={70} fill="none" stroke={RED} strokeWidth={10} /><path d="M-50 70 L50 -30" stroke={RED} strokeWidth={10} /></g></g>
        <g opacity={on(f, grab, 6)}><path d={`M${lerp(940, 700, on(f, grab, 10))} 1080 H${lerp(940, 820, on(f, grab, 10))}`} stroke="#8D5A3B" strokeWidth={30} strokeLinecap="round" /><Chip x={640} y={1080} col={CHIPS[3]} s={1.2} /><g opacity={on(f, run, 6)}><Label x={420} y={1080} text="NO GRAB & RUN" size={52} font="Bebas Neue" color={RED} /></g></g>
        <g opacity={on(f, own, 6)}><Label x={CX} y={1200} text="EVERY CASINO: ITS OWN CHIPS" size={48} font="Bebas Neue" color={INK} /></g>
      </g>
      {/* # P3: twist — X-ray of a chip with a tiny tracking tag inside, signal waves to a screen */}
      <g opacity={P3}>
        <Chip x={470} y={760} col={CHIPS[0]} s={1.4} face spin={0} label="" />
        <g opacity={on(f, tracking, 6)}><rect x={440} y={735} width={60} height={50} rx={6} fill={INK} /><path d="M450 760 H490 M470 745 V775" stroke={CHIPS[4]} strokeWidth={4} /></g>
        <g opacity={on(f, tags, 6)}>{[0, 1, 2].map((k) => <path key={k} d={`M${560 + k * 30} ${700 - k * 10} Q${585 + k * 30} 760 ${560 + k * 30} ${820 + k * 10}`} stroke={CHIPS[4]} strokeWidth={6} fill="none" opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 5 - k))} />)}</g>
        <g opacity={on(f, track, 6)} transform="translate(790 760)"><rect x={-130} y={-120} width={260} height={240} rx={16} fill={INK} /><text y={-60} textAnchor="middle" fill={CHIPS[4]} style={{ font: '400 36px "Bebas Neue"' }}>PLAYER 214</text><g opacity={on(f, bet19, 6)}><text y={10} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>AVG BET</text><text y={70} textAnchor="middle" fill={CHIPS[2]} style={{ font: '400 64px "Bebas Neue"' }}>$25</text></g></g>
        <g opacity={on(f, vegas, 6)}><Label x={CX} y={1010} text={f >= wynn ? 'LAS VEGAS · WYNN' : 'LAS VEGAS'} size={56} font="Bebas Neue" color={INK} /></g>
        <g opacity={on(f, data, 6)} transform={`translate(${CX + 180} 1160) scale(${pop(f, data)})`}><rect x={-150} y={-46} width={300} height={92} rx={46} fill={RED} /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 60px "Bebas Neue"' }}>= DATA</text></g>
        <Person f={f} who="investorF" beats={[[twist, 'shock', 'shocked'], [tracking, 'lookFar', 'thinking'], [hand, 'holdUp', 'thinking'], [data, 'shrug', 'worried']]} x={150} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[second, 'TRICK 2: SPEED', INK, 140], [dealers, 'COUNTED · WEIGHED', INK, 120], [faster, 'FASTER GAME', RED, 140], [worth, 'ONLY WORTH IT INSIDE', INK, 116], [grab, 'HARDER TO STEAL', RED, 120], [twist, 'THE TWIST', INK, 150], [watching, 'CHIPS THAT WATCH YOU', RED, 110], [tracking, 'TINY TRACKING TAGS', INK, 116], [hand, 'NOT JUST A TOKEN', INK, 120]]} />
      <Vignette id="cps" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) PAYOFF + CTA (s21–s22, cta)
const CpEnd: React.FC<PieceProps> = ({ f, c }) => {
  const buy = c('s21:buy'), simple = c('s21:simple'), count = c('s21:count'), dollars = c('s21:dollars'), colours = c('s21:colours')
  const never = c('s22:never'), safer = c('s22:safer'), money = c('s22:money'), game = c('s22:game')
  const cta = c('cta'), next = c('cta:next'), slot = c('cta:slot'), celebrate = c('cta:celebrate'), lose = c('cta:lose'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const lab = on(f, dollars, 8)
  return (
    <g>
      <TallStage id="cpe" f={f} />
      <g opacity={A}>
        <Sky id="cpe" top={BG0} bottom={BG1} />
        {/* # a row of chips; each gets a dollar sticker as you count them */}
        {[['$5', CHIPS[0]], ['$25', CHIPS[4]], ['$100', INK], ['$5', CHIPS[0]], ['$25', CHIPS[4]]].map(([t, col], k) => (
          <g key={k} opacity={on(f, buy + k * 2, 4)}><Chip x={200 + k * 150} y={700} col={col} s={0.62} face label={lab > 0.5 && f >= count + k * 4 ? t : ''} /></g>
        ))}
        <g opacity={on(f, dollars, 6)}><Label x={CX} y={860} text={f >= colours ? 'DOLLARS — NOT COLOURS' : 'COUNT IN DOLLARS'} size={64} font="Bebas Neue" color={INK} /></g>
        <g opacity={on(f, never, 6)}><Stack x={720} y={1180} n={8} mixed s={1.2} /><Note x={720} y={1000} s={0.7} t="$" o={on(f, money, 6)} /></g>
        <g opacity={on(f, game, 6)}><Label x={720} y={1240} text="PART OF THE GAME" size={44} font="Bebas Neue" color={RED} /></g>
        <Person f={f} who="buyer" beats={[[buy, 'idle', 'thinking'], [count, 'countA', 'thinking', 'countB', 10], [never, 'explain', 'smug']]} x={160} y={1270} s={0.85} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a slot machine flashing YOU WIN! while the coins go DOWN */}
        <Sky id="cpe2" top="#2A0F45" bottom="#0E0518" />
        <g transform={`translate(${CX + 120} 900)`} opacity={on(f, slot - 4, 6)}>
          <rect x={-200} y={-420} width={400} height={520} rx={30} fill="#3A1058" stroke={CHIPS[2]} strokeWidth={8} />
          <rect x={-160} y={-370} width={320} height={160} rx={14} fill="#111" />
          {[-100, 0, 100].map((x, j) => <text key={j} x={x} y={-260} textAnchor="middle" fill={CHIPS[2]} style={{ font: '400 90px "Bebas Neue"' }}>{['7', '★', '7'][j]}</text>)}
          <g opacity={on(f, celebrate, 4) * (0.5 + 0.5 * Math.abs(Math.sin(f / 3)))}><text y={-140} textAnchor="middle" fill={CHIPS[0]} style={{ font: '400 76px "Bebas Neue"' }}>YOU WIN!</text></g>
          <g opacity={on(f, lose, 6)}><text y={-50} textAnchor="middle" fill={WHITE} style={{ font: '400 50px "Bebas Neue"' }}>BET $1 · WON $0.40</text></g>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [celebrate, 'celebrate', 'smiling'], [lose, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[buy, 'ONE SIMPLE TRICK', INK, 130], [never, 'NEVER JUST SAFER', RED, 130], [money, 'YOUR MONEY → THE GAME', INK, 106], [next, 'NEXT VIDEO', WHITE, 120], [celebrate, 'SLOTS CELEBRATE LOSSES', CHIPS[2], 100]]} />
      <Vignette id="cpe" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const CASINOCHIPS = [
  makePiece('cp-hook', 'Short hook (r100/r110): a bright mint casino cashier cage with brass bars; your green banknotes slide in (CASH → CHIPS) and a tall colourful chip stack comes back with a flash; AN HOUR LATER… the stack shrinks chip by chip to nothing (ALL GONE); then one giant red chip spins with a "?" and a crossed-out banknote below (IT DOESN\'T FEEL LIKE MONEY)', {
    canvas: 'tall', mood: 'light', Component: CpHook,
    beats: [...beat('s1', ['', 'cash', 'colourful', 'chips', 'hour', 'gone']), ...beat('s2', ['', 'play', 'chips']), ...beat('s3', ['', 'chip', 'feel', 'money', 'point']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:chips', 'pop', 0.4], ['s1:gone', 'thud', 0.45], ['s3:money', 'swish', 0.35], ['s4:secret', 'chime', 0.4]] }),
  makePiece('cp-pain', 'Short: TRICK 1 — banknotes counted out one by one while an OUCH meter fills (THE PAIN OF PAYING, YOU SEE WHAT YOU LOSE), then the notes turn into ★ play money and the meter drops (PLAY MONEY: NO OUCH); $50 CASH vs a purple $50 GIFT CARD, the gift-card spend bar grows (SPENT MORE, SAME LIST); colourful PLASTIC TOKENS — token bets stack higher than cash bets and a RISKIER warning sign (YOUR MONEY → A GAME)', {
    canvas: 'tall', mood: 'light', Component: CpPain,
    beats: [...beat('s5', ['', 'handing', 'real', 'notes', 'count', 'hurts', 'go']), ...beat('s6', ['', 'pain', 'paying', 'most', 'see', 'losing']), ...beat('s7', ['', 'cash', 'play', 'money']), ...beat('s8', ['', 'study', '50', 'cash', 'gift', 'card']), ...beat('s9', ['', 'same', 'value', 'card', 'spent', 'more']), ...beat('s9b', ['', 'groups', 'list', 'form', 'different']), ...beat('s10', ['', 'imagine', 'chips']), ...beat('s11', ['', 'experiment', 'plastic', 'tokens', 'gambled', 'bigger', 'risks']), ...beat('s12', ['', 'first', 'turn', 'game'])],
    sfx: [['s5:hurts', 'thud', 0.35], ['s7:play', 'pop', 0.35], ['s9:more', 'ding', 0.35], ['s11:gambled', 'cash', 0.35], ['s11:risks', 'thud', 0.4]] }),
  makePiece('cp-speed', 'Short: TRICK 2 — four identical blue chips (SAME SIZE · SAME WEIGHT); a stack counted in seconds and a brass scale weighing chips; a speedometer swings up (MORE BETS → MORE EDGE); a CASINO window accepts a $25 chip but a SHOP refuses it; a hand grabbing back a losing chip is stopped (NO GRAB & RUN); THE TWIST — a giant chip with a tiny tracking tag sending signals to a screen PLAYER 214 · AVG BET $25 (LAS VEGAS · WYNN, = DATA)', {
    canvas: 'tall', mood: 'light', Component: CpSpeed,
    beats: [...beat('s13', ['', 'second', 'speed', 'size', 'weight']), ...beat('s14', ['', 'dealers', 'seconds', 'weigh', 'slow']), ...beat('s14b', ['', 'faster', 'bets', 'hour', 'edge', 'harder']), ...beat('s15', ['', 'worth', 'inside', 'spend', 'anywhere']), ...beat('s16', ['', 'grab', 'run', 'own', 'special']), ...beat('s17', ['', 'twist', 'watching']), ...beat('s18', ['', 'tiny', 'tracking', 'tags']), ...beat('s19', ['', 'vegas', 'wynn', 'track', 'much', 'bet']), ...beat('s20', ['', 'hand', 'token', 'data'])],
    sfx: [['s13:speed', 'swish', 0.35], ['s14:weigh', 'ding', 0.3], ['s14b:faster', 'riser', 0.3], ['s15:anywhere', 'thud', 0.35], ['s17:twist', 'chime', 0.4], ['s18:tracking', 'tick', 0.35], ['s20:data', 'impact', 0.4]] }),
  makePiece('cp-end', 'Short payoff + CTA: a row of chips each gets a dollar label as you count them ($5, $25, $100 — DOLLARS, NOT COLOURS); a mixed chip stack under a banknote (PART OF THE GAME); teaser — a purple slot machine flashes YOU WIN! while the screen says BET $1 · WON $0.40 (SLOTS CELEBRATE LOSSES)', {
    canvas: 'tall', mood: 'light', Component: CpEnd,
    beats: [...beat('s21', ['', 'buy', 'simple', 'count', 'dollars', 'colours']), ...beat('s22', ['', 'never', 'safer', 'money', 'game']), ...beat('cta', ['', 'next', 'slot', 'celebrate', 'lose', 'follow'])],
    sfx: [['s21:dollars', 'ding', 0.35], ['s22:never', 'thud', 0.35], ['cta:celebrate', 'chime', 0.4]] }),
]
