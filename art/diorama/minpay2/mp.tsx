// ============================================================
// STORY SHORT — "Your Credit Card's Minimum Payment Is a Trap" (2026-11-25, job 20261125-0220_your-credit-card…)
// "You" story. New characters: ccYou (you), ccYouOld (you, 15 years later), ccBank (the card company's agent).
// Fresh sets: an apartment mailbox hall, a sofa with the bill, a giant bill page, a laptop pay screen, a kitchen fridge,
// a money pipe from your account, a split pipe into an INTEREST furnace, a debt mountain, the card company tower, a
// pie cut 1% + interest, a bank counter queue, a snail road, a month calendar, a rate sign, a 15-year ageing walk, a
// cash counter pile, a balance scale, the bill flipping over, the Capitol with the 2009 law, a magnifier on the box,
// two roads (3 vs 15 years), two interest piles, a recycling bin of unread bills, a mountain of cards over a city,
// a hamster wheel made of a credit card. Still camera. 2 SFX. Motion on cues only. Nothing covers anything.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, LightPool, Grade, Crowd, type At } from '../story/kit'

const SW = 1080, SH = 1920
const INK = '#1E1A22'
const BB = (size: number, ls = 1) => ({ font: `400 ${size}px "Bebas Neue"`, letterSpacing: ls })
const IN = (size: number, w = 700) => ({ font: `${w} ${size}px "Inter"` })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const rnd = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const RED = '#E0483C', GRN = '#2EB06A', GOLD = '#F2B83A', CARD = '#3A5ABA', PLUM = '#6A3A8A'

// ------------------------------------------------------------ props drawn for this video
const Grad: React.FC<{ id: string; top: string; bottom: string; h?: number; y?: number }> = ({ id, top, bottom, h = SH, y = 0 }) => (
  <g><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="100%" stopColor={bottom} /></linearGradient></defs><rect y={y} width={SW} height={h} fill={`url(#${id}-g)`} /></g>
)
const Floor: React.FC<{ y: number; a: string; b: string; n?: number }> = ({ y, a, b, n = 8 }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={a} />{Array.from({ length: n }, (_, k) => <rect key={k} x={0} y={y + 18 + k * 48 * (1 + k * 0.12)} width={SW} height={5} fill={b} />)}</g>
)
const Wall: React.FC<{ c: string; d: string; h?: number }> = ({ c, d, h = 1300 }) => (
  <g><rect width={SW} height={h} fill={c} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 90} y={0} width={45} height={h} fill={d} />)}</g>
)
const Window: React.FC<{ x: number; y: number; w?: number; h?: number; sky?: string }> = ({ x, y, w = 360, h = 300, sky = '#9ACDE8' }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={8} fill={sky} stroke="#FFFFFF" strokeWidth={16} /><path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke="#FFFFFF" strokeWidth={10} />
    <path d={`M${x + 20} ${y + h - 30} q${w * 0.2} -60 ${w * 0.4} -20 t${w * 0.5} -10 V${y + h - 8} H${x + 8} Z`} fill="#7AB86A" opacity={0.8} /></g>
)
const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-46 0 L46 0 L36 -90 L-36 -90 Z" fill="#C8643A" /><path d="M0 -90 Q-70 -200 -30 -280 M0 -90 Q60 -210 30 -270 M0 -90 Q-10 -230 0 -300" stroke="#3E8A4A" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
)
// # the credit card bill (a page) — big MINIMUM box, balance, the small warning box at the bottom
const Bill: React.FC<{ x: number; y: number; s?: number; r?: number; hi?: number; box?: number }> = ({ x, y, s = 1, r = 0, hi = 0, box = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-300} y={-400} width={600} height={800} rx={12} fill="#000" opacity={0.16} transform="translate(10 12)" />
    <rect x={-300} y={-400} width={600} height={800} rx={12} fill="#FFFFFF" stroke="#C8CED6" strokeWidth={4} />
    <rect x={-300} y={-400} width={600} height={110} rx={12} fill={CARD} /><rect x={-300} y={-320} width={600} height={30} fill={CARD} />
    <text x={-260} y={-330} fill="#FFFFFF" style={BB(52, 6)}>CARD STATEMENT</text>
    <text x={-260} y={-220} fill="#6A6A74" style={IN(26, 700)}>NEW BALANCE</text><text x={260} y={-220} textAnchor="end" fill={INK} style={IN(40, 800)}>$5,000.00</text>
    <g transform={`scale(${1 + 0.06 * hi})`}><rect x={-260} y={-170} width={520} height={190} rx={14} fill={hi > 0.5 ? '#FFF2C8' : '#F2F6FA'} stroke={hi > 0.5 ? GOLD : '#C8CED6'} strokeWidth={hi > 0.5 ? 8 : 4} />
      <text x={0} y={-110} textAnchor="middle" fill="#6A6A74" style={BB(40, 6)}>MINIMUM PAYMENT DUE</text><text x={0} y={-10} textAnchor="middle" fill={INK} style={BB(110)}>$141.67</text></g>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-260} y={60 + k * 40} width={520 - k * 70} height={14} rx={7} fill="#E2E6EC" />)}
    <rect x={-260} y={250} width={520} height={110} rx={8} fill={box > 0.5 ? '#FFF6D6' : '#F8F8FA'} stroke={box > 0.5 ? RED : '#D8DCE2'} strokeWidth={box > 0.5 ? 6 : 2} />
    {[0, 1, 2].map((k) => <rect key={k} x={-240} y={270 + k * 26} width={480 - k * 90} height={10} rx={5} fill="#D8DCE2" />)}
  </g>
)
// # a cash bundle with a tag
const Cash: React.FC<{ x: number; y: number; s?: number; r?: number; label?: string }> = ({ x, y, s = 1, r = 0, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-90} y={-40} width={180} height={80} rx={8} fill="#5AA86A" stroke="#2E7A44" strokeWidth={4} /><circle r={20} fill="#8ACB8A" /><rect x={-18} y={-44} width={36} height={88} fill="#E8C86A" />
    {label && <g transform="translate(0 -84)"><rect x={-90} y={-30} width={180} height={56} rx={10} fill="#FFFDF6" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fill={INK} style={BB(40)}>{label}</text></g>}</g>
)
const Couch: React.FC<{ y?: number; c?: [string, string] }> = ({ y = 1440, c = ['#C8643A', '#AE5430'] }) => (
  <g><rect x={150} y={y - 410} width={780} height={330} rx={60} fill={c[0]} /><rect x={130} y={y - 190} width={820} height={190} rx={40} fill={c[1]} /><rect x={110} y={y - 310} width={110} height={330} rx={40} fill={c[0]} /><rect x={860} y={y - 310} width={110} height={330} rx={40} fill={c[0]} /></g>
)

// ============================================================ M1 — the bill, the minimum, where your $141.67 goes (s1–s7)
const MpBill: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), owe = c('s1:owe')
  const s2 = c('s2'), letters = c('s2:letters'), min2 = c('s2:minimum'), n141 = c('s2:141'), cents = c('s2:cents')
  const s3 = c('s3'), pay3 = c('s3:pay'), resp = c('s3:responsible')
  const s4 = c('s4'), n141b = c('s4:141'), leaves = c('s4:leaves')
  const s5 = c('s5'), interest5 = c('s5:interest'), only5 = c('s5:only'), owe5 = c('s5:owe')
  const s6 = c('s6'), comp6 = c('s6:companies'), one6 = c('s6:1'), plus6 = c('s6:plus')
  const s7 = c('s7'), first7 = c('s7:first'), debt7 = c('s7:debt'), barely = c('s7:barely')
  const shot = cut(f, [[s1, 'mailbox'], [owe, 'balance'], [s2, 'sofa'], [letters, 'minimum'], [s3, 'phew'], [pay3, 'paid'], [resp, 'fridge'],
    [s4, 'pipe'], [interest5, 'split'], [only5, 'mountain'], [s6, 'tower'], [one6, 'pie'], [s7, 'counter'], [debt7, 'snail']])

  if (shot === 'mailbox') {
    // # your bill just came: the apartment mailbox hall, you pull a blue envelope from your box
    return <Shot cam={still()}>
      <Wall c="#E8DCC8" d="#E0D2BC" />
      <rect x={140} y={300} width={800} height={720} rx={10} fill="#B8A070" stroke="#8A7448" strokeWidth={8} />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, k) => <g key={`${r}-${k}`}><rect x={170 + k * 152} y={330 + r * 170} width={136} height={150} rx={6} fill={r === 2 && k === 1 ? '#D8C090' : '#C8B080'} stroke="#8A7448" strokeWidth={4} /><circle cx={290 + k * 152} cy={410 + r * 170} r={8} fill="#6A5A3A" /><rect x={186 + k * 152} y={344 + r * 170} width={50} height={14} rx={3} fill="#FFFDF6" /></g>))}
      <Floor y={1300} a="#9A8A7A" b="#8A7A6A" />
      <Plant x={980} y={1300} s={0.9} />
      <Cast who="ccYou" pose={act(f, [[s1, 'reachUp', 'neutral'], [s1 + 18, 'hold', 'thinking']])} at={P(420, 1600, 1.0)} f={f} />
      <g transform={`translate(${lerp(360, 600, on(f, s1 + 14, 10))} ${lerp(820, 1140, on(f, s1 + 14, 10))}) rotate(-6)`}><rect x={-110} y={-70} width={220} height={140} rx={8} fill="#E8F0FA" stroke={CARD} strokeWidth={5} /><path d="M-110 -70 L0 10 L110 -70" stroke={CARD} strokeWidth={5} fill="none" /><rect x={-90} y={30} width={80} height={20} fill={CARD} /></g>
      <Grade id="m1m-g" tint="#FFE8C0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'balance') {
    // # you owe $5,000: the statement held up big; the NEW BALANCE line circled in red
    return <Shot cam={still()}>
      <Wall c="#F2E6D0" d="#EADCC2" h={SH} />
      <Bill x={540} y={860} s={1.35} />
      <ellipse cx={720} cy={562} rx={230} ry={70} fill="none" stroke={RED} strokeWidth={10} opacity={on(f, owe, 6)} transform="rotate(-3 720 562)" />
      <Cast who="ccYou" pose={act(f, [[owe, 'shock', 'shocked']])} at={P(880, 1760, 0.7)} f={f} flip />
      <Grade id="m1b-g" tint="#FFE8C0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'sofa') {
    // # "but right there…": you on your sofa reading the bill, lamp on, coffee on the table
    return <Shot cam={still()}>
      <Wall c="#5A7A8A" d="#527282" />
      <Window x={620} y={220} sky="#F2B88A" />
      <g transform="translate(160 260)"><rect x={-8} y={60} width={16} height={1040} fill="#3A3A42" /><path d="M-70 0 L70 0 L50 80 L-50 80 Z" fill="#F4E0B0" /></g><LightPool id="m1s-l" x={160} y={420} rx={300} ry={260} color="#FFE6A0" o={0.45} />
      <Floor y={1340} a="#B88A5A" b="#A07448" />
      <Couch />
      <Cast who="ccYou" pose={act(f, [[s2, { ...sitP(), expression: 'thinking' }]])} at={P(470, 1440, 1.0)} f={f} />
      <g transform="translate(650 1100) rotate(8) scale(0.36)"><Bill x={0} y={0} /></g>
      <g transform="translate(860 1560)"><rect x={-150} y={-20} width={300} height={24} fill="#6A4A30" /><rect x={-130} y={4} width={16} height={120} fill="#6A4A30" /><rect x={114} y={4} width={16} height={120} fill="#6A4A30" /><rect x={-40} y={-80} width={60} height={60} rx={8} fill="#FFFFFF" /></g>
      <Grade id="m1s-g" tint="#FFD8A0" tintO={0.08} vig={0.42} />
    </Shot>
  }
  if (shot === 'minimum') {
    // # in big letters: MINIMUM PAYMENT $141.67 — the box glows and a magnifier slides over it
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A3A5A" /><LightPool id="m1n-l" x={540} y={800} rx={600} ry={600} color="#FFE6A0" o={0.3} />
      <Bill x={540} y={900} s={1.4} hi={on(f, n141 - 2, 6)} />
      <g opacity={on(f, min2 - 2, 8)} transform={`translate(${lerp(1100, 860, easeInOut(span(f, min2 - 2, min2 + 16)))} 1280)`}><circle r={120} fill="#BFE4FF" opacity={0.25} stroke="#5A4A3A" strokeWidth={18} /><rect x={70} y={70} width={40} height={170} rx={14} fill="#5A4A3A" transform="rotate(-40 90 155)" /></g>
      <Grade id="m1n-g" tint="#FFE6A0" tintO={0.05} vig={0.5} />
    </Shot>
  }
  if (shot === 'phew') {
    // # phew: you sink back into the sofa, relieved, the bill on your chest
    return <Shot cam={still()}>
      <Wall c="#5A7A8A" d="#527282" />
      <Window x={620} y={220} sky="#F2B88A" />
      <Floor y={1340} a="#B88A5A" b="#A07448" />
      <Couch />
      <g transform="translate(160 260)"><rect x={-8} y={60} width={16} height={1040} fill="#3A3A42" /><path d="M-70 0 L70 0 L50 80 L-50 80 Z" fill="#F4E0B0" /></g><LightPool id="m1p-l" x={160} y={420} rx={300} ry={260} color="#FFE6A0" o={0.45} /><ellipse cx={540} cy={1700} rx={460} ry={90} fill="#E8A07A" opacity={0.6} />{[0, 1, 2].map((k) => <ellipse key={k} cx={540} cy={1700} rx={400 - k * 110} ry={70 - k * 20} fill="none" stroke="#C87A5A" strokeWidth={4} />)}<rect x={250} y={1080} width={120} height={110} rx={30} fill="#F2C25A" /><rect x={720} y={1080} width={120} height={110} rx={30} fill="#5AA8A0" /><g transform="translate(860 1560)"><rect x={-150} y={-20} width={300} height={24} fill="#6A4A30" /><rect x={-130} y={4} width={16} height={120} fill="#6A4A30" /><rect x={114} y={4} width={16} height={120} fill="#6A4A30" /><rect x={-40} y={-80} width={60} height={60} rx={8} fill="#FFFFFF" /><g transform="translate(60 -40) rotate(10) scale(0.18)"><Bill x={0} y={0} /></g></g>
      <Cast who="ccYou" pose={act(f, [[s3, { ...sitP(), head: -14, lean: -24, expression: 'smiling' }]])} at={P(540, 1440, 1.0)} f={f} />
      <g opacity={1 - on(f, s3 + 20, 10)}>{[0, 1, 2].map((k) => <path key={k} d={`M${640 + k * 30} ${1000 - k * 30} q20 -20 40 0`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} />)}</g>
      <Plant x={990} y={1340} s={0.9} />
      <Grade id="m1p-g" tint="#FFD8A0" tintO={0.08} vig={0.42} />
    </Shot>
  }
  if (shot === 'paid') {
    // # you pay that: a laptop on your desk, PAY $141.67, the button pressed, a green tick
    return <Shot cam={still()}>
      <Wall c="#E8EEF4" d="#DEE6EE" />
      <Window x={80} y={200} w={300} h={260} />
      <rect x={0} y={1240} width={SW} height={680} fill="#8A6A4A" /><rect x={0} y={1240} width={SW} height={30} fill="#A07E5A" />
      <g transform="translate(560 960)"><rect x={-360} y={-300} width={720} height={460} rx={20} fill="#2A2E36" /><rect x={-330} y={-270} width={660} height={400} rx={8} fill="#FFFFFF" />
        <rect x={-330} y={-270} width={660} height={70} fill={CARD} /><text x={-300} y={-222} fill="#FFFFFF" style={BB(40, 4)}>MY CARD · PAY BILL</text>
        <text x={0} y={-110} textAnchor="middle" fill="#6A6A74" style={BB(36, 4)}>PAYMENT AMOUNT</text><text x={0} y={-30} textAnchor="middle" fill={INK} style={BB(90)}>$141.67</text>
        <rect x={-150} y={20} width={300} height={80} rx={40} fill={on(f, pay3 + 4, 3) > 0.5 ? '#1E7A4A' : GRN} /><text y={74} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>PAY</text>
        <path d="M-420 160 H420 L460 220 H-460 Z" fill="#3A3E46" /></g>
      <g opacity={on(f, pay3 + 8, 6)} transform="translate(860 720)"><circle r={70} fill={GRN} /><path d="M-30 0 L-8 24 L34 -24" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(180 1240)"><rect x={-40} y={-90} width={80} height={90} rx={10} fill="#FFFFFF" /><path d="M40 -70 Q70 -50 40 -30" stroke="#FFFFFF" strokeWidth={8} fill="none" /></g>
      <Cast who="ccYou" pose={act(f, [[pay3, 'typeSit', 'neutral']])} at={P(920, 1700, 0.75)} f={f} flip />
      <Grade id="m1d-g" tint="#E8F4FF" tintO={0.05} vig={0.35} />
    </Shot>
  }
  if (shot === 'fridge') {
    // # it feels responsible: you pin the paid bill to the fridge under a magnet, a little proud nod
    return <Shot cam={still()}>
      <Wall c="#F2EADA" d="#EAE0CC" />
      <rect x={560} y={300} width={400} height={1040} rx={30} fill="#E8ECF0" stroke="#B8C0C8" strokeWidth={6} /><path d="M560 700 H960" stroke="#B8C0C8" strokeWidth={6} /><rect x={600} y={560} width={20} height={110} rx={8} fill="#9AA4B0" /><rect x={600} y={740} width={20} height={160} rx={8} fill="#9AA4B0" />
      <g transform="translate(760 500) rotate(-4) scale(0.32)"><Bill x={0} y={0} /></g><circle cx={760} cy={380} r={22} fill={RED} />
      <g transform={`translate(800 ${lerp(720, 600, on(f, resp, 8))})`} opacity={on(f, resp, 8)}><rect x={-60} y={-20} width={120} height={40} rx={10} fill={GRN} /><text y={12} textAnchor="middle" fill="#FFFFFF" style={BB(30, 3)}>PAID</text></g>
      <rect x={60} y={900} width={440} height={440} rx={10} fill="#B88A5A" /><rect x={40} y={880} width={480} height={40} rx={8} fill="#E8E0D0" />
      <Floor y={1340} a="#C8B8A0" b="#B8A890" />
      <Cast who="ccYou" pose={act(f, [[s3 + 1, 'point', 'smiling'], [resp, 'thumbsUp', 'smug']])} at={P(330, 1600, 0.95)} f={f} />
      <Grade id="m1f-g" tint="#FFF0D0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'pipe') {
    // # follow that $141.67 after it leaves your account: the bundle drops out of YOUR ACCOUNT into a long clear pipe
    const t = easeInOut(span(f, leaves - 4, leaves + 26))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#1E2A3E" />{Array.from({ length: 24 }, (_, r) => Array.from({ length: 7 }, (_, k) => <rect key={`br${r}-${k}`} x={k * 160 + (r % 2) * 80 - 80} y={r * 80} width={150} height={70} rx={4} fill="#243250" />))}{[260, 1000, 1500].map((py) => <g key={py}><rect x={0} y={py} width={SW} height={36} fill="#3A4A6A" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={60 + k * 160} y={py - 8} width={24} height={52} rx={4} fill="#5A6A8A" />)}</g>)}{[[960, 640], [120, 1180], [960, 1300]].map(([gx, gy], k) => <g key={k} transform={`translate(${gx} ${gy})`}><circle r={54} fill="#E8ECF0" stroke="#5A6A8A" strokeWidth={10} /><path d={`M0 0 L${30 * Math.cos(-0.6 - k)} ${30 * Math.sin(-0.6 - k)}`} stroke={RED} strokeWidth={6} strokeLinecap="round" /></g>)}<rect x={0} y={1640} width={SW} height={280} fill="#141C2E" />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={1640} width={6} height={80} fill="#3A4A6A" />)}<rect x={0} y={1640} width={SW} height={12} fill="#5A6A8A" />
      <g transform="translate(250 330)"><rect x={-180} y={-150} width={360} height={300} rx={20} fill="#3A4A6A" stroke="#8AA0C8" strokeWidth={6} /><circle r={90} fill="#2A3450" stroke="#8AA0C8" strokeWidth={8} /><circle r={24} fill="#8AA0C8" />
        <rect x={-150} y={-200} width={300} height={60} rx={10} fill="#FFFDF6" /><text y={-158} textAnchor="middle" fill={INK} style={BB(40, 4)}>YOUR ACCOUNT</text></g>
      <path d="M250 480 V700 Q250 820 380 820 H700 Q830 820 830 950 V1500" stroke="#BFE4FF" strokeWidth={130} fill="none" opacity={0.25} />
      <path d="M250 480 V700 Q250 820 380 820 H700 Q830 820 830 950 V1500" stroke="#BFE4FF" strokeWidth={8} fill="none" opacity={0.6} />
      {(() => { const L = [[250, 520], [250, 760], [420, 820], [700, 820], [830, 1000], [830, 1400]] as [number, number][]; const u = t * (L.length - 1), i = Math.min(L.length - 2, Math.floor(u)), r = u - i
        return <Cash x={lerp(L[i][0], L[i + 1][0], r)} y={lerp(L[i][1], L[i + 1][1], r)} s={0.9 + 0.1 * on(f, n141b, 6)} label={f >= n141b - 2 ? '$141.67' : undefined} /> })()}
      <Cast who="ccYou" pose={act(f, [[s4, 'point', 'thinking']])} at={P(380, 1700, 0.85)} f={f} />
      <Grade id="m1i-g" tint="#8AC8FF" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'split') {
    // # $92 goes straight to interest: the pipe splits — a fat stream pours into the card company's INTEREST furnace,
    // # a thin one trickles off to the right
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#1E2A3E" />{Array.from({ length: 24 }, (_, r) => Array.from({ length: 7 }, (_, k) => <rect key={`br${r}-${k}`} x={k * 160 + (r % 2) * 80 - 80} y={r * 80} width={150} height={70} rx={4} fill="#243250" />))}{[260, 1000, 1500].map((py) => <g key={py}><rect x={0} y={py} width={SW} height={36} fill="#3A4A6A" />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={60 + k * 160} y={py - 8} width={24} height={52} rx={4} fill="#5A6A8A" />)}</g>)}{[[960, 640], [120, 1180], [960, 1300]].map(([gx, gy], k) => <g key={k} transform={`translate(${gx} ${gy})`}><circle r={54} fill="#E8ECF0" stroke="#5A6A8A" strokeWidth={10} /><path d={`M0 0 L${30 * Math.cos(-0.6 - k)} ${30 * Math.sin(-0.6 - k)}`} stroke={RED} strokeWidth={6} strokeLinecap="round" /></g>)}<rect x={0} y={1640} width={SW} height={280} fill="#141C2E" />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={1640} width={6} height={80} fill="#3A4A6A" />)}<rect x={0} y={1640} width={SW} height={12} fill="#5A6A8A" />
      <path d="M540 200 V560" stroke="#BFE4FF" strokeWidth={130} opacity={0.25} /><path d="M540 560 Q540 700 330 760 V1000" stroke="#BFE4FF" strokeWidth={130} fill="none" opacity={0.25} /><path d="M540 560 Q540 700 800 760 V1000" stroke="#BFE4FF" strokeWidth={50} fill="none" opacity={0.25} />
      <g transform="translate(330 1240)"><rect x={-230} y={-220} width={460} height={420} rx={20} fill="#3A2A2A" stroke="#8A5A4A" strokeWidth={8} /><rect x={-150} y={-120} width={300} height={200} rx={100} fill="#FF8A3A" opacity={0.85} /><LightPool id="m1x-f" x={0} y={-20} rx={260} ry={200} color="#FF8A3A" o={0.5} />
        <rect x={-180} y={120} width={360} height={70} rx={10} fill={PLUM} /><text y={170} textAnchor="middle" fill="#FFFFFF" style={BB(48, 6)}>INTEREST</text></g>
      {Array.from({ length: 6 }, (_, k) => <Cash key={k} x={330 + (rnd(k) - 0.5) * 80} y={lerp(600, 1000, Math.min(1, Math.max(0, (f - interest5 + 4 - k * 4) / 18)))} s={0.6} r={(rnd(k) - 0.5) * 30} />)}
      <g opacity={on(f, interest5, 6)} transform="translate(330 560)"><rect x={-110} y={-40} width={220} height={80} rx={14} fill="#FFFDF6" stroke={INK} strokeWidth={4} /><text y={18} textAnchor="middle" fill={RED} style={BB(56)}>$91.67</text></g>
      <Cash x={800} y={lerp(700, 1000, span(f, interest5 + 6, interest5 + 30))} s={0.45} />
      <g opacity={on(f, interest5 + 10, 6)} transform="translate(800 560)"><rect x={-90} y={-40} width={180} height={80} rx={14} fill="#FFFDF6" stroke={INK} strokeWidth={4} /><text y={18} textAnchor="middle" fill={GRN} style={BB(56)}>$50</text></g>
      <Cast who="ccBank" pose={act(f, [[interest5, 'present', 'smiling']])} at={P(760, 1720, 0.8)} f={f} flip />
      <Grade id="m1x-g" tint="#FF9A5A" tintO={0.05} vig={0.55} />
    </Shot>
  }
  if (shot === 'mountain') {
    // # only $50 pays off what you owe: a mountain labelled $5,000; the little $50 chips one pebble off — $4,950
    const chip = on(f, owe5 - 2, 8)
    return <Shot cam={still()}>
      <Grad id="m1o" top="#8CCEF2" bottom="#E8F6FF" h={1300} />
      <path d="M60 1300 L420 380 L560 520 L700 300 L1020 1300 Z" fill="#8A7A6A" stroke="#5A4A3A" strokeWidth={8} /><path d="M420 380 L480 470 L560 520 L620 420 L700 300 L640 520 L500 560 Z" fill="#FFFFFF" opacity={0.7} />
      <g transform="translate(540 900)"><rect x={-220} y={-60} width={440} height={120} rx={14} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" fill={INK} style={BB(80, 4)}>{chip > 0.5 ? '$4,950' : '$5,000'}</text></g>
      <Floor y={1300} a="#9AB87A" b="#8AA86A" />
      <circle cx={lerp(860, 940, chip)} cy={lerp(1240, 1500, chip)} r={18} fill="#8A7A6A" stroke="#5A4A3A" strokeWidth={4} />
      <Cast who="ccYou" pose={act(f, [[only5, 'push', 'worried'], [owe5, 'shrug', 'worried']])} at={P(220, 1620, 0.85)} f={f} />
      <Grade id="m1o-g" tint="#FFF6D0" tintO={0.04} vig={0.32} />
    </Shot>
  }
  if (shot === 'tower') {
    // # most card companies: the card company tower downtown, a giant card logo on the roof, a queue of customers outside
    return <Shot cam={still()}>
      <Grad id="m1t" top="#7AA8D8" bottom="#D8E8F4" h={1300} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 190 - 20} y={700 + (k % 3) * 60} width={150} height={600} fill={k % 2 ? '#9AB0C8' : '#8AA0B8'} />)}
      <path d="M300 1300 L330 340 L750 340 L780 1300 Z" fill="#3A4A6A" stroke="#2A3450" strokeWidth={8} />
      {Array.from({ length: 7 }, (_, r) => Array.from({ length: 4 }, (_, k) => <rect key={`${r}-${k}`} x={360 + k * 95} y={400 + r * 120} width={70} height={84} fill="#BFE4FF" opacity={0.7} />))}
      <LightPool id="m1t-glow" x={540} y={230} rx={360} ry={220} color="#FFF0B0" o={0.5 * on(f, comp6 - 2, 6)} /><g transform={`translate(540 230) scale(${1 + 0.08 * on(f, comp6 - 2, 6)})`}><rect x={-200} y={-110} width={400} height={220} rx={24} fill={CARD} stroke="#FFFFFF" strokeWidth={8} /><rect x={-150} y={-50} width={70} height={52} rx={8} fill={GOLD} /><text x={150} y={70} textAnchor="end" fill="#FFFFFF" style={BB(44, 4)}>•••• 4821</text></g>
      <Floor y={1300} a="#A8A8B0" b="#98989F" />
      <Crowd n={6} x0={120} x1={960} y={1640} s={0.7} colors={['#3A6ABA', '#E8A07A', '#5A8A5A', '#8A5AA8', '#D8A030']} />
      <Grade id="m1t-g" tint="#E8F0FF" tintO={0.04} vig={0.38} />
    </Shot>
  }
  if (shot === 'pie') {
    // # 1% of what you owe plus that month's interest: a $5,000 pie; a thin 1% slice ($50) lifts out, then an interest slice ($91.67) joins it
    const a1 = on(f, one6 - 2, 8), a2 = on(f, plus6 - 2, 8)
    const slice = (a0: number, a1_: number, r: number) => `M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 0 1 ${r * Math.cos(a1_)} ${r * Math.sin(a1_)} Z`
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D0" /><rect x={0} y={1160} width={SW} height={760} fill="#C8A47A" /><rect x={0} y={1160} width={SW} height={30} fill="#D8B48A" />
      <g transform="translate(540 760)"><circle r={380} fill="#E8C88A" stroke="#B8904A" strokeWidth={10} /><circle r={330} fill="#F2D8A0" />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 0 L${380 * Math.cos(k * Math.PI / 6)} ${380 * Math.sin(k * Math.PI / 6)}`} stroke="#D8B880" strokeWidth={3} />)}
        <text y={20} textAnchor="middle" fill="#8A6A3A" style={BB(90, 4)}>$5,000</text>
        <path d={slice(-Math.PI / 2 - 0.063, -Math.PI / 2, 380)} fill={GRN} stroke="#14141A" strokeWidth={4} transform={`translate(0 ${-a1 * 130})`} opacity={a1} />
        <path d={slice(-Math.PI / 2, -Math.PI / 2 + 0.115, 380)} fill={RED} stroke="#14141A" strokeWidth={4} transform={`translate(${a2 * 30} ${-a2 * 130})`} opacity={a2} /></g>
      <g opacity={a1} transform="translate(300 260)"><rect x={-120} y={-44} width={240} height={88} rx={14} fill="#FFFDF6" stroke={GRN} strokeWidth={5} /><text y={18} textAnchor="middle" fill={GRN} style={BB(52)}>1% = $50</text></g>
      <g opacity={a2} transform="translate(800 260)"><rect x={-160} y={-44} width={320} height={88} rx={14} fill="#FFFDF6" stroke={RED} strokeWidth={5} /><text y={18} textAnchor="middle" fill={RED} style={BB(48)}>+ INTEREST $91.67</text></g>
      <Cast who="ccBank" pose={act(f, [[s6, 'present', 'smiling'], [plus6, 'explain', 'smug']])} at={P(220, 1720, 0.85)} f={f} />
      <Grade id="m1q-g" tint="#FFE8C0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'counter') {
    // # the minimum pays them first: at the card company counter the agent scoops your cash into the INTEREST drawer before anything else
    return <Shot cam={still()}>
      <Wall c="#D8E0EC" d="#CED8E6" />
      <rect x={300} y={160} width={480} height={90} rx={10} fill={CARD} /><text x={540} y={222} textAnchor="middle" fill="#FFFFFF" style={BB(56, 10)}>PAYMENTS</text>
      <rect x={60} y={300} width={300} height={400} rx={10} fill="#9ACDE8" stroke="#FFFFFF" strokeWidth={14} /><rect x={720} y={300} width={300} height={400} rx={10} fill="#9ACDE8" stroke="#FFFFFF" strokeWidth={14} />
      <Cast who="ccBank" pose={act(f, [[s7, 'receive', 'smiling'], [first7, 'carry', 'smug']])} at={P(540, 1230, 0.9)} f={f} />
      <rect x={60} y={1060} width={960} height={60} rx={10} fill="#8A6A4A" /><rect x={80} y={1120} width={920} height={300} fill="#A07E5A" />
      <g transform="translate(300 1200)"><rect x={-120} y={-50} width={240} height={100} rx={8} fill="#6A4A30" /><rect x={-100} y={-34} width={200} height={40} rx={6} fill={PLUM} /><text y={-6} textAnchor="middle" fill="#FFFFFF" style={BB(30, 4)}>INTEREST</text>
        {Array.from({ length: Math.round(on(f, first7, 10) * 4) }, (_, k) => <rect key={k} x={-80 + k * 44} y={14} width={36} height={22} rx={4} fill="#5AA86A" />)}</g>
      <Cash x={lerp(800, 560, on(f, s7 + 4, 10))} y={1030} s={0.6} />
      <Floor y={1420} a="#B8C0C8" b="#A8B0B8" />
      <Cast who="ccYou" pose={act(f, [[s7, 'offer', 'neutral']])} at={P(880, 1760, 0.8)} f={f} flip />
      <Grade id="m1c-g" tint="#E8F0FF" tintO={0.04} vig={0.35} />
    </Shot>
  }
  // # your debt barely moves: a long road to a DEBT FREE flag on a far hill; a snail drags the $5,000 boulder an inch
  return <Shot cam={still()}>
    <Grad id="m1r" top="#F2C89A" bottom="#FFF0D8" h={1100} /><circle cx={240} cy={300} r={80} fill="#FFE8B0" />{[[600, 260], [860, 400], [300, 520]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={130} ry={42} fill="#FFFFFF" opacity={0.85} /><ellipse cx={x + 60} cy={y - 22} rx={80} ry={36} fill="#FFFFFF" opacity={0.85} /></g>)}<path d="M0 1060 L160 820 L300 980 L460 760 L640 1000 L820 780 L1080 1020 L1080 1100 L0 1100 Z" fill="#C8A890" />{[[90, 1240, 0.9], [990, 1300, 1.0], [330, 1150, 0.6], [740, 1120, 0.6]].map(([x, y, sc], k) => <g key={`t${k}`} transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-12} y={-160} width={24} height={160} fill="#6A4A30" /><circle cy={-210} r={90} fill="#5E9A54" /><circle cx={-56} cy={-170} r={56} fill="#7AB86A" /><circle cx={56} cy={-170} r={56} fill="#7AB86A" /></g>)}
    <path d="M0 1100 Q300 1000 540 1060 Q800 980 1080 1040 L1080 1920 L0 1920 Z" fill="#A8C07A" />
    <path d="M540 1920 Q480 1500 600 1250 Q700 1100 860 1060" stroke="#D8C8A8" strokeWidth={120} fill="none" />
    <g transform="translate(870 1000)"><rect x={-4} y={-140} width={8} height={140} fill="#5A4A3A" /><path d="M4 -140 L90 -110 L4 -80 Z" fill={GRN} /><text x={10} y={30} textAnchor="middle" fill="#3A5A2A" style={BB(32, 4)}>DEBT FREE</text></g>
    <g transform={`translate(${lerp(500, 516, span(f, barely - 4, barely + 30))} 1600)`}><circle cx={-60} cy={-120} r={130} fill="#8A7A6A" stroke="#5A4A3A" strokeWidth={8} /><text x={-60} y={-104} textAnchor="middle" fill="#FFFDF6" style={BB(64)}>$5,000</text>
      <path d="M60 0 Q60 -40 100 -40 L180 -40 Q210 -40 210 -10 L210 0 Z" fill="#C8A86A" /><circle cx={130} cy={-70} r={46} fill="#D8B87A" stroke="#8A6A3A" strokeWidth={5} /><path d="M200 -40 l20 -50 M210 -40 l36 -40" stroke="#8A6A3A" strokeWidth={5} /></g>
    <Cast who="ccYou" pose={act(f, [[debt7, 'scratchHead', 'worried']])} at={P(200, 1720, 0.85)} f={f} />
    <Grade id="m1r-g" tint="#FFE0B0" tintO={0.06} vig={0.35} />
  </Shot>
}
// # a seated pose (legs bent forward over a seat)
function sitP() { return { head: 2, lean: 0, bob: 0, expression: 'neutral' as const, r: { sh: 20, el: -70, up: 0.9, fo: 0.8, hand: 'hold' as const }, l: { sh: -10, el: 60, up: 0.9, fo: 0.8, hand: 'hold' as const }, rl: { hip: -24, knee: 26, up: 0.42, lo: 0.96 }, ll: { hip: 24, knee: -26, up: 0.42, lo: 0.96 } } }

// ============================================================ M2 — 15 years, $7,460, the twist: the law and the box (s8–s11)
const MpYears: React.FC<PieceProps> = ({ f, c }) => {
  const s8 = c('s8'), min8 = c('s8:minimum'), rate8 = c('s8:22'), takes8 = c('s8:takes'), fifteen8 = c('s8:15')
  const s9 = c('s9'), hand9 = c('s9:hand'), n7460 = c('s9:7460'), int9 = c('s9:interest'), more9 = c('s9:more')
  const s10 = c('s10'), hidden10 = c('s10:hidden'), y2009 = c('s10:2009'), show10 = c('s10:show')
  const s11 = c('s11'), stmt11 = c('s11:statement'), long11 = c('s11:long'), pay11 = c('s11:pay'), three11 = c('s11:3')
  const shot = cut(f, [[s8, 'calendar'], [rate8, 'rate'], [takes8, 'ageing'], [s9, 'pile'], [more9, 'scale'], [s10, 'flip'], [y2009, 'capitol'], [s11, 'magnifier'], [long11, 'boxzoom']])

  if (shot === 'calendar') {
    // # keep paying only the minimum: a wall calendar's pages tear off month after month; each time you drop $ in the slot
    const n = Math.floor(Math.max(0, f - s8) / 5)
    return <Shot cam={still()}>
      <Wall c="#E8DCC8" d="#E0D2BC" />
      <g transform="translate(540 600)"><rect x={-260} y={-300} width={520} height={600} rx={16} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><rect x={-260} y={-300} width={520} height={130} rx={16} fill={CARD} /><rect x={-260} y={-200} width={520} height={30} fill={CARD} />
        <text y={-210} textAnchor="middle" fill="#FFFFFF" style={BB(80, 10)}>{['DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'][Math.min(7, n)]}</text>
        {Array.from({ length: 28 }, (_, k) => <rect key={k} x={-230 + (k % 7) * 66} y={-140 + Math.floor(k / 7) * 100} width={56} height={84} rx={6} fill={k === 14 ? '#FFF2C8' : '#F2EEE4'} stroke={k === 14 ? GOLD : '#E0D8C8'} strokeWidth={k === 14 ? 5 : 2} />)}</g>
      {Array.from({ length: Math.min(6, n) }, (_, k) => <rect key={k} x={140 + k * 40} y={1000 + k * 30} width={160} height={100} rx={8} fill="#FFFDF6" stroke="#C8C0B0" strokeWidth={3} transform={`rotate(${-30 + k * 12} ${220 + k * 40} ${1050 + k * 30})`} />)}
      <Floor y={1300} a="#B88A5A" b="#A07448" />
      <g transform="translate(560 1240)"><rect x={-140} y={-120} width={280} height={240} rx={14} fill="#3A5ABA" stroke="#1E3A8A" strokeWidth={6} /><rect x={-90} y={-110} width={180} height={16} rx={8} fill="#14141A" /></g>
      <g opacity={on(f, min8 - 2, 4)} transform={`translate(560 ${lerp(1000, 1130, span(f, min8, min8 + 12))})`}><rect x={-70} y={-44} width={140} height={88} rx={6} fill="#FFFDF6" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fill={INK} style={BB(40, 4)}>MIN</text></g>
      <Cast who="ccYou" pose={act(f, [[s8, 'offer', 'neutral', 'idle', 10]])} at={P(860, 1620, 0.85)} f={f} flip />
      <Grade id="m2c-g" tint="#FFE8C0" tintO={0.06} vig={0.35} />
    </Shot>
  }
  if (shot === 'rate') {
    // # a typical rate of about 22%: a tall roadside price sign like a gas station's — CARD APR 22%
    return <Shot cam={still()}>
      <Grad id="m2r" top="#F2A27A" bottom="#FFE0B8" h={1300} />
      <path d="M0 1100 Q540 1000 1080 1100 L1080 1300 L0 1300 Z" fill="#C88A6A" />
      <rect x={520} y={700} width={40} height={600} fill="#4A4A54" />
      <g transform="translate(540 500)"><rect x={-280} y={-260} width={560} height={480} rx={20} fill="#2A2A30" stroke={GOLD} strokeWidth={10} /><rect x={-250} y={-230} width={500} height={110} rx={10} fill={CARD} /><text y={-152} textAnchor="middle" fill="#FFFFFF" style={BB(70, 10)}>CARD APR</text>
        <rect x={-250} y={-100} width={500} height={290} rx={10} fill="#141418" /><text y={140} textAnchor="middle" fill="#FF6A4A" style={BB(260)}>22%</text></g>
      <Floor y={1300} a="#7A7A82" b="#6E6E76" /><rect x={0} y={1420} width={SW} height={16} fill="#F2E6C0" />
      <g transform="translate(240 1560)"><path d="M-160 0 L-150 -80 L-90 -96 L-50 -150 L80 -150 L120 -96 L170 -84 L180 0 Z" fill="#5A8AB8" stroke={INK} strokeWidth={5} /><path d="M-40 -140 L-14 -100 L60 -100 L70 -140 Z" fill="#BFE4FF" />{[-100, 110].map((wx) => <circle key={wx} cx={wx} cy={0} r={36} fill="#2A2A30" />)}</g>
      <Cast who="ccYou" pose={act(f, [[rate8, 'shock', 'shocked']])} at={P(820, 1640, 0.85)} f={f} flip />
      <Grade id="m2r-g" tint="#FFC890" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'ageing') {
    // # it takes over 15 years: you walk across a long timeline floor 2026 → 2041 and come out the other side grey-haired
    const t = easeInOut(span(f, takes8, fifteen8 + 30))
    return <Shot cam={still()}>
      <Grad id="m2a" top="#3A4A6A" bottom="#8A9ABA" h={1300} />
      {Array.from({ length: 16 }, (_, k) => <g key={k} opacity={on(f, takes8 + k * 2, 3)}><rect x={40 + k * 63} y={1180} width={8} height={120} fill="#FFFDF6" opacity={0.6} /></g>)}
      <text x={60} y={1150} fill="#FFFDF6" style={BB(60, 4)}>2026</text><text x={1020} y={1150} textAnchor="end" fill={GOLD} style={BB(60, 4)} opacity={on(f, fifteen8 - 4, 8)}>2041</text>
      {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={rnd(k) * SW} cy={rnd(k + 5) * 800} r={2 + rnd(k) * 3} fill="#FFFFFF" opacity={0.5} />)}
      {Array.from({ length: 11 }, (_, k) => <rect key={`b${k}`} x={k * 100 - 10} y={1180 - (180 + rnd(k + 30) * 360)} width={90} height={180 + rnd(k + 30) * 360} fill="#2A3450" />)}{Array.from({ length: 40 }, (_, k) => <rect key={`w${k}`} x={rnd(k + 50) * SW} y={700 + rnd(k + 60) * 420} width={12} height={18} fill="#FFD88A" opacity={0.6} />)}
      <g transform="translate(540 300)"><circle r={90} fill="#FFFDF6" stroke={INK} strokeWidth={8} /><path d={`M0 0 L${50 * Math.cos(-1.6 + 6 * t)} ${50 * Math.sin(-1.6 + 6 * t)} M0 0 L${74 * Math.cos(-1.6 + 40 * t)} ${74 * Math.sin(-1.6 + 40 * t)}`} stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
      <Floor y={1300} a="#5A6478" b="#4E586C" />{[160, 540, 920].map((lx) => <g key={lx}><rect x={lx - 6} y={1320} width={12} height={260} fill="#2A2A30" /><circle cx={lx} cy={1316} r={22} fill="#FFF0B0" /></g>)}
      <path d={`M40 1300 H${40 + 980 * t}`} stroke={GOLD} strokeWidth={12} />
      <Cast who={t < 0.55 ? 'ccYou' : 'ccYouOld'} pose={act(f, [[takes8, 'walkA', t < 0.55 ? 'neutral' : 'worried', 'walkB', 12]])} at={P(140 + 780 * t, 1640, 0.85)} f={f} />
      <Grade id="m2a-g" tint="#C8D8FF" tintO={0.06} vig={0.45} />
    </Shot>
  }
  if (shot === 'pile') {
    // # you'd hand over about $7,460 in interest: across the counter you hand cash, month after month; behind the agent the pile grows to $7,460
    const g = easeInOut(span(f, hand9 - 6, more9))
    return <Shot cam={still()}>
      <Wall c="#D8E0EC" d="#CED8E6" />
      <rect x={300} y={160} width={480} height={90} rx={10} fill={CARD} /><text x={540} y={222} textAnchor="middle" fill="#FFFFFF" style={BB(56, 10)}>PAYMENTS</text>
      {Array.from({ length: Math.round(4 + g * 30) }, (_, k) => <rect key={k} x={140 + (k % 6) * 66} y={1040 - Math.floor(k / 6) * 44} width={60} height={36} rx={5} fill="#5AA86A" stroke="#2E7A44" strokeWidth={3} />)}
      <g opacity={on(f, n7460 - 4, 6)} transform={`translate(270 560) scale(${1 + 0.12 * on(f, int9, 4) * (1 - on(f, int9 + 10, 6))})`}><rect x={-150} y={-60} width={300} height={120} rx={14} fill={on(f, int9, 4) > 0.5 ? '#FDECEA' : '#FFFDF6'} stroke={RED} strokeWidth={6} /><text y={-14} textAnchor="middle" fill="#6A6A74" style={BB(32, 4)}>INTEREST PAID</text><text y={44} textAnchor="middle" fill={RED} style={BB(64)}>{`$${(Math.round(7460 * g / 10) * 10).toLocaleString('en-US')}`}</text></g>
      <Cast who="ccBank" pose={act(f, [[s9, 'receive', 'smiling']])} at={P(640, 1230, 0.85)} f={f} />
      <rect x={60} y={1060} width={960} height={60} rx={10} fill="#8A6A4A" /><rect x={80} y={1120} width={920} height={300} fill="#A07E5A" />
      <Floor y={1420} a="#B8C0C8" b="#A8B0B8" />
      <Cast who="ccYouOld" pose={act(f, [[s9, 'offer', 'worried']])} at={P(880, 1760, 0.8)} f={f} flip />
      <Grade id="m2p-g" tint="#E8F0FF" tintO={0.04} vig={0.35} />
    </Shot>
  }
  if (shot === 'scale') {
    // # more than you borrowed: a brass balance — BORROWED $5,000 on one pan, INTEREST $7,460 on the other, which sinks
    const tip = easeInOut(span(f, more9 - 4, more9 + 20)) * 12
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#2A2438" /><LightPool id="m2s-l" x={540} y={760} rx={560} ry={560} color="#FFE6A0" o={0.3} />
      <rect x={520} y={480} width={40} height={900} fill="#B8904A" /><path d="M380 1380 H700 L660 1320 H420 Z" fill="#B8904A" />
      <g transform={`translate(540 500) rotate(${tip})`}><rect x={-400} y={-10} width={800} height={20} rx={10} fill="#C8A05A" />
        {[[-380, 'BORROWED', '$5,000', GRN], [380, 'INTEREST', '$7,460', RED]].map(([x, l, v, col], k) => <g key={k} transform={`translate(${x} 0) rotate(${-tip})`}><path d="M0 0 L-120 260 M0 0 L120 260" stroke="#B8904A" strokeWidth={6} /><path d="M-160 260 Q0 330 160 260 Z" fill="#C8A05A" />
          <g transform="translate(0 200)"><rect x={-120} y={-80} width={240} height={110} rx={10} fill="#FFFDF6" stroke={col as string} strokeWidth={5} /><text y={-40} textAnchor="middle" fill="#6A6A74" style={BB(30, 4)}>{l}</text><text y={16} textAnchor="middle" fill={col as string} style={BB(56)}>{v}</text></g></g>)}</g>
      <rect x={0} y={1380} width={SW} height={540} fill="#1E1A2A" />
      <Cast who="ccYouOld" pose={act(f, [[more9, 'facepalm', 'worried']])} at={P(860, 1720, 0.8)} f={f} flip />
      <Grade id="m2s-g" tint="#FFD890" tintO={0.06} vig={0.55} />
    </Shot>
  }
  if (shot === 'flip') {
    // # here's the twist, this isn't hidden: the bill turns over in the light; the small box at the bottom starts to glow
    const t = easeInOut(span(f, s10, s10 + 18))
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#1E2A3E" /><LightPool id="m2f-l" x={540} y={860} rx={600} ry={600} color="#FFE6A0" o={0.35} />
      <g transform={`translate(540 880) scale(${Math.abs(Math.cos(t * Math.PI)) * 0.95 + 0.05} 1)`}><Bill x={0} y={0} s={1.4} box={on(f, hidden10, 8)} /></g>
      <g opacity={on(f, hidden10, 8)}><circle cx={540} cy={1320} r={260} fill="#FFE6A0" opacity={0.15} /></g>
      <Grade id="m2f-g" tint="#FFE6A0" tintO={0.05} vig={0.55} />
    </Shot>
  }
  if (shot === 'capitol') {
    // # since 2009 the law says your bill has to show you: the Capitol dome; a scroll CREDIT CARD ACT · 2009 unrolls
    const u = easeInOut(span(f, y2009 - 4, show10 + 10))
    return <Shot cam={still()}>
      <Grad id="m2k" top="#8CB8E8" bottom="#E8F2FF" h={1300} />
      <g transform="translate(540 760)"><rect x={-420} y={180} width={840} height={60} fill="#E8E4DC" /><rect x={-380} y={20} width={760} height={160} fill="#F2EEE6" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-360 + k * 64} y={30} width={26} height={150} fill="#D8D2C6" />)}
        <path d="M-220 20 Q-220 -260 0 -300 Q220 -260 220 20 Z" fill="#F2EEE6" stroke="#C8C0B0" strokeWidth={6} /><rect x={-20} y={-380} width={40} height={90} fill="#E8E4DC" /><circle cy={-390} r={22} fill="#E8E4DC" />
        {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-190 + k * 60} y={-140} width={20} height={150} fill="#D8D2C6" />)}</g>
      {[[180, 260], [800, 200]].map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx={130} ry={42} fill="#FFFFFF" /><ellipse cx={x + 60} cy={y - 22} rx={80} ry={36} fill="#FFFFFF" /></g>)}<rect x={0} y={1000} width={SW} height={300} fill="#9AB87A" /><g transform="translate(80 1120) scale(0.9)"><rect x={-12} y={-160} width={24} height={160} fill="#6A4A30" /><circle cy={-210} r={90} fill="#3E8A4E" /><circle cx={-56} cy={-170} r={56} fill="#4FA86A" /><circle cx={56} cy={-170} r={56} fill="#4FA86A" /></g><g transform="translate(1000 1120) scale(0.9)"><rect x={-12} y={-160} width={24} height={160} fill="#6A4A30" /><circle cy={-210} r={90} fill="#3E8A4E" /><circle cx={-56} cy={-170} r={56} fill="#4FA86A" /><circle cx={56} cy={-170} r={56} fill="#4FA86A" /></g><g transform="translate(200 1160) scale(0.7)"><rect x={-12} y={-160} width={24} height={160} fill="#6A4A30" /><circle cy={-210} r={90} fill="#3E8A4E" /><circle cx={-56} cy={-170} r={56} fill="#4FA86A" /><circle cx={56} cy={-170} r={56} fill="#4FA86A" /></g><g transform="translate(880 1160) scale(0.7)"><rect x={-12} y={-160} width={24} height={160} fill="#6A4A30" /><circle cy={-210} r={90} fill="#3E8A4E" /><circle cx={-56} cy={-170} r={56} fill="#4FA86A" /><circle cx={56} cy={-170} r={56} fill="#4FA86A" /></g>{[300, 780].map((fx) => <g key={fx}><rect x={fx} y={760} width={6} height={260} fill="#9A9A9A" /><rect x={fx + 6} y={760} width={70} height={44} fill={RED} /><rect x={fx + 6} y={760} width={30} height={22} fill={CARD} /></g>)}<Floor y={1300} a="#D8D2C6" b="#C8C2B6" />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={300 - k * 30} y={1300 + k * 30} width={480 + k * 60} height={30} fill="#E8E4DC" stroke="#C8C2B6" strokeWidth={2} />)}
      <g transform="translate(540 1460)"><rect x={-360} y={-30} width={720} height={60} rx={30} fill="#C8A86A" /><rect x={-340} y={0} width={680} height={Math.max(10, 300 * u)} fill="#F6EED8" stroke="#C8A86A" strokeWidth={4} />
        <g opacity={u > 0.3 ? 1 : 0}><text y={90} textAnchor="middle" fill={INK} style={BB(56, 6)}>CREDIT CARD ACT</text><text y={170} textAnchor="middle" fill={CARD} style={BB(90, 8)}>2009</text></g></g>
      <Grade id="m2k-g" tint="#FFF6E0" tintO={0.05} vig={0.35} />
    </Shot>
  }
  if (shot === 'magnifier') {
    // # a small box on every statement: a hand-held magnifier slides down the bill to the box at the bottom
    return <Shot cam={still()}>
      <rect width={SW} height={SH} fill="#F2E6D0" />
      <Bill x={540} y={820} s={1.4} box={on(f, stmt11 - 2, 8)} />
      <g transform={`translate(${lerp(820, 560, easeInOut(span(f, s11, s11 + 24)))} ${lerp(600, 1280, easeInOut(span(f, s11, s11 + 24)))})`}><circle r={150} fill="#BFE4FF" opacity={0.25} stroke="#5A4A3A" strokeWidth={20} /><rect x={100} y={100} width={46} height={200} rx={16} fill="#5A4A3A" transform="rotate(-40 120 200)" /></g>
      <Cast who="ccYou" pose={act(f, [[s11, 'think', 'thinking']])} at={P(160, 1780, 0.7)} f={f} />
      <Grade id="m2g-g" tint="#FFE8C0" tintO={0.05} vig={0.35} />
    </Shot>
  }
  // # the box, enlarged: on the left a snail beside an hourglass — MINIMUM ONLY · 15+ YEARS; on the right a runner and a 3-year calendar — $191 A MONTH · 3 YEARS
  const r = on(f, pay11 - 2, 8)
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#FFF6D6" />
    <rect x={40} y={320} width={1000} height={1060} rx={24} fill="#FFFFFF" stroke={RED} strokeWidth={10} />
    <rect x={40} y={320} width={1000} height={120} rx={24} fill={RED} /><rect x={40} y={400} width={1000} height={40} fill={RED} /><text x={540} y={404} textAnchor="middle" fill="#FFFFFF" style={BB(64, 8)}>MINIMUM PAYMENT WARNING</text>
    <path d="M540 470 V1340" stroke="#E2E6EC" strokeWidth={6} />
    <g opacity={0.25 + 0.75 * on(f, long11 - 2, 8)}><g transform="translate(290 820)"><path d="M-70 -160 H70 L10 -10 L70 160 H-70 L-10 -10 Z" fill="#E8D8B0" stroke="#8A6A3A" strokeWidth={8} /><path d="M-40 -130 H40 L0 -30 Z" fill="#D8B060" /><path d="M-50 140 H50 L0 60 Z" fill="#D8B060" /></g>
      <g transform="translate(290 1090)"><path d="M-80 30 Q-80 -10 -40 -10 L40 -10 Q70 -10 70 20 L70 30 Z" fill="#C8A86A" /><circle cx={-10} cy={-40} r={36} fill="#D8B87A" stroke="#8A6A3A" strokeWidth={5} /></g>
      <text x={290} y={1230} textAnchor="middle" fill="#6A6A74" style={BB(40, 4)}>MINIMUM ONLY</text><text x={290} y={1300} textAnchor="middle" fill={RED} style={BB(70)}>15+ YEARS</text></g>
    <g opacity={0.25 + 0.75 * r}><g transform="translate(790 780)"><rect x={-130} y={-150} width={260} height={280} rx={14} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><rect x={-130} y={-150} width={260} height={70} rx={14} fill={GRN} /><text y={70} textAnchor="middle" fill={on(f, three11 - 2, 4) > 0.5 ? GRN : INK} style={BB(130 + 30 * on(f, three11 - 2, 4))}>3</text><text y={118} textAnchor="middle" fill="#6A6A74" style={BB(30, 6)}>YEARS</text></g>
      <text x={790} y={1230} textAnchor="middle" fill="#6A6A74" style={BB(40, 4)}>PAY EACH MONTH</text><text x={790} y={1300} textAnchor="middle" fill={GRN} style={BB(70)}>$191</text></g>
    <Cast who="ccYou" pose={act(f, [[three11, 'pointUp', 'shocked']])} at={P(540, 1800, 0.6)} f={f} />
    <Grade id="m2b-g" tint="#FFF6D6" tintO={0.04} vig={0.3} />
  </Shot>
}

// ============================================================ M3 — $49 more, 3 vs 15 years, the unread box, $1.28T, the wheel (s12–s15)
const MpWay: React.FC<PieceProps> = ({ f, c }) => {
  const s12 = c('s12'), n191 = c('s12:191'), just12 = c('s12:just')
  const s13 = c('s13'), under13 = c('s13:under'), int13 = c('s13:interest'), n7460b = c('s13:7460')
  const s14 = c('s14'), box14 = c('s14:box'), americans = c('s14:americans'), trillion = c('s14:trillion'), credit14 = c('s14:credit')
  const s15 = c('s15'), help15 = c('s15:help'), keep15 = c('s15:keep')
  const shot = cut(f, [[s12, 'newpay'], [just12, 'bag'], [s13, 'roads'], [under13, 'piles'], [s14, 'bin'], [americans, 'cards'], [s15, 'mailbox2'], [keep15, 'wheel']])

  if (shot === 'newpay') {
    // # for you, about $191 a month: the same laptop pay screen — you type 191 over the minimum, the button glows
    return <Shot cam={still()}>
      <Wall c="#E8EEF4" d="#DEE6EE" />
      <Window x={80} y={200} w={300} h={260} />
      <rect x={0} y={1240} width={SW} height={680} fill="#8A6A4A" /><rect x={0} y={1240} width={SW} height={30} fill="#A07E5A" />
      <g transform="translate(560 960)"><rect x={-360} y={-300} width={720} height={460} rx={20} fill="#2A2E36" /><rect x={-330} y={-270} width={660} height={400} rx={8} fill="#FFFFFF" />
        <rect x={-330} y={-270} width={660} height={70} fill={CARD} /><text x={-300} y={-222} fill="#FFFFFF" style={BB(40, 4)}>MY CARD · PAY BILL</text>
        <text x={0} y={-110} textAnchor="middle" fill="#6A6A74" style={BB(36, 4)}>PAYMENT AMOUNT</text>
        <text x={0} y={-30} textAnchor="middle" fill={on(f, n191 - 2, 6) > 0.5 ? GRN : INK} style={BB(90)}>{on(f, n191 - 2, 6) > 0.5 ? '$191.00' : '$141.67'}</text>
        <rect x={-150} y={20} width={300} height={80} rx={40} fill={GRN} /><text y={74} textAnchor="middle" fill="#FFFFFF" style={BB(44, 4)}>PAY</text><path d="M-420 160 H420 L460 220 H-460 Z" fill="#3A3E46" /></g>
      <Plant x={960} y={1240} s={0.8} />
      <Cast who="ccYou" pose={act(f, [[s12, 'typeSit', 'thinking'], [n191, 'nodA', 'smiling']])} at={P(200, 1720, 0.75)} f={f} />
      <Grade id="m3n-g" tint="#E8F4FF" tintO={0.05} vig={0.35} />
    </Shot>
  }
  if (shot === 'bag') {
    // # just $49 more: you hold up one small coin purse marked +$49 — the whole difference
    return <Shot cam={still()}>
      <Grad id="m3g" top="#FFE0A8" bottom="#FFF6E0" /><Window x={680} y={220} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={110 + k * 40} y={360 - (k % 2) * 16} width={28} height={70 + (k % 2) * 16} rx={3} fill={[RED, GRN, GOLD, CARD][k % 4]} />)}<rect x={90} y={430} width={280} height={14} fill="#8A5A34" />
      <LightPool id="m3g-l" x={540} y={800} rx={500} ry={400} color="#FFFFFF" o={0.5} />
      <Floor y={1340} a="#E0C8A0" b="#D0B890" />
      <Cast who="ccYou" pose={act(f, [[just12, 'holdUp', 'smiling']])} at={P(540, 1640, 1.05)} f={f} />
      <g transform={`translate(540 ${lerp(860, 760, on(f, just12, 8))})`}><path d="M-110 -60 Q-130 100 0 110 Q130 100 110 -60 Z" fill="#C8643A" stroke="#8A3A1A" strokeWidth={6} /><path d="M-90 -60 Q0 -120 90 -60" stroke="#8A3A1A" strokeWidth={10} fill="none" />
        <text y={50} textAnchor="middle" fill="#FFFFFF" style={BB(70)}>+$49</text></g>
      <g transform="translate(880 1340)"><rect x={-130} y={-20} width={260} height={24} fill="#8A5A34" /><rect x={-110} y={4} width={16} height={180} fill="#8A5A34" /><rect x={94} y={4} width={16} height={180} fill="#8A5A34" />{Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={0} cy={-30 - k * 14} rx={40} ry={14} fill={GOLD} stroke="#8A6A1A" strokeWidth={3} opacity={on(f, just12 + 4 + k * 2, 4)} />)}</g><Plant x={160} y={1340} s={0.9} />
      <Grade id="m3g-g" tint="#FFE8C0" tintO={0.06} vig={0.3} />
    </Shot>
  }
  if (shot === 'roads') {
    // # three years instead of fifteen: two roads from your door — a short straight one to a DEBT FREE flag 3 YEARS away,
    // # and a huge winding one over the hills marked 15 YEARS
    return <Shot cam={still()}>
      <Grad id="m3r" top="#8CCEF2" bottom="#E8F6FF" h={1000} />
      <path d="M0 900 Q300 780 540 860 Q800 760 1080 840 L1080 1920 L0 1920 Z" fill="#9AC07A" />
      <path d="M540 1760 Q300 1500 200 1300 Q120 1100 400 1000 Q700 900 600 800 Q520 700 760 640" stroke="#C8B8A0" strokeWidth={50} fill="none" />
      <path d="M540 1760 L880 1300" stroke="#E8D8B8" strokeWidth={90} fill="none" />
      <g transform="translate(880 1240)"><rect x={-5} y={-170} width={10} height={170} fill="#5A4A3A" /><path d="M5 -170 L110 -130 L5 -90 Z" fill={GRN} /></g>
      <g transform="translate(900 1380)"><rect x={-90} y={-36} width={180} height={72} rx={12} fill="#FFFDF6" stroke={GRN} strokeWidth={5} /><text y={20} textAnchor="middle" fill={GRN} style={BB(54)}>3 YEARS</text></g>
      <g transform="translate(760 580)"><rect x={-5} y={-130} width={10} height={130} fill="#5A4A3A" /><path d="M5 -130 L80 -100 L5 -70 Z" fill={RED} /></g>
      <g transform="translate(380 1180)"><rect x={-100} y={-36} width={200} height={72} rx={12} fill="#FFFDF6" stroke={RED} strokeWidth={5} /><text y={20} textAnchor="middle" fill={RED} style={BB(54)}>15 YEARS</text></g>
      <g transform="translate(540 1580) scale(0.85)"><rect x={-110} y={-200} width={220} height={200} fill="#E8C8A0" /><path d="M-130 -200 L0 -300 L130 -200 Z" fill={RED} /><rect x={-30} y={-110} width={60} height={110} fill="#6A4A30" /></g>
      <Cast who="ccYou" pose={act(f, [[s13, 'point', 'smiling']])} at={P(250, 1580, 0.65)} f={f} />
      <Grade id="m3r-g" tint="#FFF6D0" tintO={0.04} vig={0.3} />
    </Shot>
  }
  if (shot === 'piles') {
    // # under $2,000 of interest instead of about $7,460: two cash piles side by side on a table
    return <Shot cam={still()}>
      <Wall c="#2A3A54" d="#26344C" h={1240} /><Window x={360} y={160} sky="#1E2A44" />{[[120, 300], [820, 280]].map(([x, y], k) => <g key={k}><rect x={x} y={y} width={160} height={200} rx={6} fill="#C8A04A" /><rect x={x + 14} y={y + 14} width={132} height={172} fill={k ? "#8AB0C8" : "#C88A6A"} /></g>)}<g transform="translate(540 1240)"><rect x={-8} y={-300} width={16} height={300} fill="#3A3A42" /><path d="M-70 -360 L70 -360 L50 -290 L-50 -290 Z" fill="#F4E0B0" /></g><LightPool id="m3p-l" x={540} y={900} rx={600} ry={400} color="#FFE6A0" o={0.3} />
      <rect x={0} y={1240} width={SW} height={680} fill="#6A4A34" /><rect x={0} y={1240} width={SW} height={30} fill="#8A6244" />
      {[[300, 7, '3 YEARS', '$1,874', GRN], [780, 28, '15 YEARS', '$7,460', RED]].map(([x, n, l, v, col], k) => <g key={k} opacity={k ? on(f, n7460b - 4, 6) : on(f, under13 - 2, 6)}>
        {Array.from({ length: n as number }, (_, j) => <rect key={j} x={(x as number) - 120 + (j % 4) * 62} y={1190 - Math.floor(j / 4) * 40} width={56} height={34} rx={5} fill="#5AA86A" stroke="#2E7A44" strokeWidth={3} />)}
        <g opacity={on(f, int13 - 2, 6)} transform={`translate(${x} ${(k ? 820 : 1020)})`}><rect x={-140} y={-70} width={280} height={130} rx={14} fill="#FFFDF6" stroke={col as string} strokeWidth={6} /><text y={-20} textAnchor="middle" fill="#6A6A74" style={BB(34, 4)}>{l}</text><text y={40} textAnchor="middle" fill={col as string} style={BB(64)}>{v}</text></g></g>)}
      <Grade id="m3p-g" tint="#FFD890" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'bin') {
    // # most people never read that box: a recycling bin by the door, stuffed with unopened card statements
    return <Shot cam={still()}>
      <Wall c="#E8DCC8" d="#E0D2BC" />
      <rect x={560} y={300} width={360} height={1000} rx={10} fill="#8A5A3A" stroke="#6A4228" strokeWidth={8} /><circle cx={870} cy={820} r={16} fill={GOLD} />
      <Floor y={1300} a="#9A8A7A" b="#8A7A6A" />
      <g transform="translate(320 1480)"><path d="M-170 -300 L170 -300 L140 0 L-140 0 Z" fill="#2E7AB8" stroke="#1E5A8A" strokeWidth={8} /><path d="M-30 -170 l30 -40 l30 40 M-30 -120 h60" stroke="#FFFFFF" strokeWidth={8} fill="none" />
        {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${-110 + (k % 5) * 55} ${-320 - Math.floor(k / 5) * 50}) rotate(${(rnd(k) - 0.5) * 50})`}><rect x={-70} y={-44} width={140} height={88} rx={6} fill="#E8F0FA" stroke={CARD} strokeWidth={4} /><path d="M-70 -44 L0 6 L70 -44" stroke={CARD} strokeWidth={4} fill="none" /></g>)}</g>
      <g opacity={on(f, box14 - 2, 4)} transform={`translate(${lerp(640, 330, easeInOut(span(f, box14 - 2, box14 + 14)))} ${lerp(1100, 1180, easeInOut(span(f, box14 - 2, box14 + 14)))}) rotate(${-30 + 50 * span(f, box14 - 2, box14 + 14)})`}><rect x={-70} y={-44} width={140} height={88} rx={6} fill="#E8F0FA" stroke={CARD} strokeWidth={4} /><path d="M-70 -44 L0 6 L70 -44" stroke={CARD} strokeWidth={4} fill="none" /></g>
      <Cast who="ccYou" pose={act(f, [[s14, 'walkA', 'neutral', 'walkB', 10], [box14 - 4, 'offer', 'neutral'], [box14 + 10, 'walkA', 'neutral', 'walkB', 10]])} at={P(760 + Math.max(0, f - s14) * 2, 1640, 0.85)} f={f} />
      <Grade id="m3b-g" tint="#FFE8C0" tintO={0.06} vig={0.38} />
    </Shot>
  }
  if (shot === 'cards') {
    // # Americans owe $1.28 trillion: a mountain of credit cards towers over a city skyline at dusk
    const t = easeInOut(span(f, americans - 4, trillion + 10))
    return <Shot cam={still()}>
      <Grad id="m3c" top="#3A2A5A" bottom="#C87A6A" h={1400} />{Array.from({ length: 60 }, (_, k) => <circle key={`s${k}`} cx={rnd(k) * SW} cy={rnd(k + 9) * 700} r={2 + rnd(k + 3) * 2} fill="#FFFFFF" opacity={0.6} />)}<circle cx={900} cy={180} r={60} fill="#F2E8D0" />{[[160, 420], [700, 560]].map(([x, y], k) => <g key={k} opacity={0.5}><ellipse cx={x} cy={y} rx={150} ry={40} fill="#C89AB0" /><ellipse cx={x + 70} cy={y - 20} rx={90} ry={34} fill="#C89AB0" /></g>)}
      {Array.from({ length: Math.round(45 + 45 * t) }, (_, k) => { const row = Math.floor(k / 9), x = 140 + (k % 9) * 95 + (row % 2) * 40 + (rnd(k) - 0.5) * 30, y = 1250 - row * 70
        return x > 120 + row * 40 && x < 960 - row * 40 ? <rect key={k} x={x - 60} y={y - 38} width={120} height={76} rx={10} fill={[CARD, GOLD, '#2A2A30', PLUM, '#C8C8D0'][k % 5]} stroke="#14141A" strokeWidth={3} transform={`rotate(${(rnd(k + 2) - 0.5) * 30} ${x} ${y})`} /> : null })}
      <g transform={`translate(540 ${lerp(-120, 640, easeInOut(span(f, credit14 - 2, credit14 + 14)))}) rotate(${-40 + 40 * span(f, credit14 - 2, credit14 + 14)})`}><rect x={-80} y={-50} width={160} height={100} rx={12} fill={GOLD} stroke="#14141A" strokeWidth={4} /><rect x={-60} y={-20} width={36} height={28} rx={4} fill="#C8A04A" /></g>
      <g opacity={on(f, trillion - 4, 8)} transform="translate(540 320)"><rect x={-330} y={-80} width={660} height={160} rx={18} fill="#FFFDF6" stroke={INK} strokeWidth={6} /><text y={36} textAnchor="middle" fill={RED} style={BB(110, 4)}>$1.28 TRILLION</text></g>
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 100 - 10} y={1300 - (100 + rnd(k) * 200)} width={90} height={100 + rnd(k) * 200} fill="#2A2040" />)}{Array.from({ length: 36 }, (_, k) => <rect key={`lw${k}`} x={rnd(k + 80) * SW} y={1140 + rnd(k + 90) * 140} width={12} height={18} fill="#FFD88A" opacity={0.75} />)}
      <Floor y={1300} a="#3A3048" b="#30283E" />
      <Crowd n={8} x0={100} x1={980} y={1660} s={0.65} colors={['#3A6ABA', '#E8A07A', '#5A8A5A', '#8A5AA8', '#D8A030']} />
      <Grade id="m3c-g" tint="#FF9A7A" tintO={0.06} vig={0.5} />
    </Shot>
  }
  if (shot === 'mailbox2') {
    // # "isn't there to help you pay it off": back at the mailbox — next month's envelope is already waiting
    return <Shot cam={still()}>
      <Wall c="#E8DCC8" d="#E0D2BC" />
      <rect x={140} y={300} width={800} height={720} rx={10} fill="#B8A070" stroke="#8A7448" strokeWidth={8} />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, k) => <g key={`${r}-${k}`}><rect x={170 + k * 152} y={330 + r * 170} width={136} height={150} rx={6} fill="#C8B080" stroke="#8A7448" strokeWidth={4} /><circle cx={290 + k * 152} cy={410 + r * 170} r={8} fill="#6A5A3A" /></g>))}
      <g transform={`translate(${lerp(398, 560, on(f, help15, 10))} ${lerp(740, 1060, on(f, help15, 10))}) rotate(-8)`}><rect x={-70} y={-46} width={140} height={92} rx={6} fill="#E8F0FA" stroke={CARD} strokeWidth={5} /><path d="M-70 -46 L0 6 L70 -46" stroke={CARD} strokeWidth={5} fill="none" /></g>
      <Floor y={1300} a="#9A8A7A" b="#8A7A6A" />
      <Plant x={980} y={1300} s={0.9} />
      <Cast who="ccYou" pose={act(f, [[s15, 'idle', 'worried'], [help15, 'hold', 'worried'], [help15 + 20, 'facepalm', 'worried']])} at={P(560, 1600, 1.0)} f={f} />
      <Grade id="m3m-g" tint="#FFE8C0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  // # it's there to keep you paying: you running inside a hamster wheel shaped like a credit card; the agent watches, smiling
  const spin = span(f, keep15, keep15 + 80) * 540
  return <Shot cam={still()}>
    <rect width={SW} height={SH} fill="#2A3A5A" /><LightPool id="m3w-l" x={540} y={900} rx={600} ry={600} color="#FFE6A0" o={0.3} />
    <rect x={500} y={1100} width={80} height={420} fill="#5A6478" /><path d="M360 1520 H720 L680 1460 H400 Z" fill="#5A6478" />
    <g transform="translate(540 900)"><circle r={420} fill="none" stroke={CARD} strokeWidth={60} /><circle r={420} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="30 30" transform={`rotate(${spin})`} />
      {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M0 0 L${400 * Math.cos(k * Math.PI / 8 + spin / 57.3)} ${400 * Math.sin(k * Math.PI / 8 + spin / 57.3)}`} stroke="#5A7AB8" strokeWidth={6} opacity={0.6} />)}
      <circle r={50} fill={GOLD} /><g transform="translate(-80 -330)"><rect x={-60} y={-40} width={120} height={80} rx={10} fill={GOLD} /></g></g>
    <Cast who="ccYou" pose={act(f, [[keep15, 'runA', 'worried', 'runB', 8]])} at={P(540, 1300, 0.85)} f={f} />
    <Cast who="ccBank" pose={act(f, [[keep15, 'armsCrossed', 'smug']])} at={P(900, 1740, 0.75)} f={f} flip />
    <rect x={0} y={1520} width={SW} height={400} fill="#1E2840" />
    <Grade id="m3w-g" tint="#FFD890" tintO={0.06} vig={0.5} />
  </Shot>
}

const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
export const MINPAY2 = [
  makePiece('mp-bill', 'Story Short: you take your card bill from the apartment mailbox; the statement NEW BALANCE $5,000 circled; you on your sofa reading it; MINIMUM PAYMENT DUE $141.67 under a magnifier; relief on the sofa; a laptop PAY $141.67 with a green tick; the PAID bill on the fridge; your $141.67 leaving YOUR ACCOUNT down a clear pipe; the pipe splitting $91.67 into an INTEREST furnace and $50 off to the side; a $5,000 mountain chipped to $4,950; the card company tower; a $5,000 pie cut 1% + interest; the PAYMENTS counter filling the INTEREST drawer first; a snail dragging a $5,000 boulder toward a far DEBT FREE flag',
    { canvas: 'tall', mood: 'light', Component: MpBill,
      beats: [...beat('s1', ['', 'owe']), ...beat('s2', ['', 'letters', 'minimum', '141', 'cents']), ...beat('s3', ['', 'pay', 'responsible']), ...beat('s4', ['', '141', 'leaves']), ...beat('s5', ['', 'interest', 'only', 'owe']),
        ...beat('s6', ['', 'companies', '1', 'plus']), ...beat('s7', ['', 'first', 'debt', 'barely'])],
      scenes: [S('s1', 'mailbox hall', ['wall of mailboxes', 'you pulling an envelope', 'plant']), S('s1:owe', 'statement', ['bill page', 'NEW BALANCE $5,000 circled', 'you shocked']),
        S('s2', 'sofa', ['sofa', 'lamp', 'window', 'you reading the bill', 'coffee table']), S('s2:letters', 'minimum box', ['bill', 'MINIMUM PAYMENT DUE $141.67', 'magnifier']),
        S('s3', 'relief', ['sofa', 'you relaxing', 'window', 'plant']), S('s3:pay', 'pay screen', ['laptop PAY $141.67', 'green tick', 'mug', 'window']),
        S('s3:responsible', 'fridge', ['fridge', 'bill under a magnet', 'PAID note', 'counter', 'you thumbs up']), S('s4', 'money pipe', ['YOUR ACCOUNT vault', 'clear pipe', '$141.67 bundle']),
        S('s5:interest', 'split pipe', ['INTEREST furnace $91.67', 'thin pipe $50', 'falling cash', 'agent']), S('s5:only', 'debt mountain', ['mountain $5,000 → $4,950', 'pebble', 'you pushing']),
        S('s6', 'card tower', ['card company tower', 'giant card on the roof', 'queue']), S('s6:1', 'pie', ['$5,000 pie', '1% = $50 slice', '+ INTEREST $91.67 slice', 'agent']),
        S('s7', 'payments counter', ['PAYMENTS sign', 'agent', 'INTEREST drawer filling', 'you paying']), S('s7:debt', 'snail road', ['long road', 'DEBT FREE flag', 'snail with $5,000 boulder', 'you'])],
      sfx: [['s5:interest', 'cash', 0.3]] }),
  makePiece('mp-years', 'Story Short: a wall calendar tearing off month after month as you pay; a roadside CARD APR 22% price sign; you walking a timeline 2026 → 2041 and coming out grey-haired; the PAYMENTS counter pile growing to INTEREST PAID $7,460; a balance BORROWED $5,000 vs INTEREST $7,460 tipping; the bill turning over with its small box glowing; the Capitol and a CREDIT CARD ACT 2009 scroll; a magnifier sliding to the small box; the MINIMUM PAYMENT WARNING box enlarged — hourglass + snail 15+ YEARS vs a 3-year calendar $191',
    { canvas: 'tall', mood: 'light', Component: MpYears,
      beats: [...beat('s8', ['', 'minimum', '22', 'takes', '15']), ...beat('s9', ['', 'hand', '7460', 'interest', 'more']), ...beat('s10', ['', 'hidden', '2009', 'show']), ...beat('s11', ['', 'statement', 'long', 'pay', '3'])],
      scenes: [S('s8', 'calendar', ['tearing calendar', 'torn pages', 'you paying']), S('s8:22', 'rate sign', ['CARD APR 22% sign', 'road', 'car', 'you shocked']),
        S('s8:takes', 'timeline walk', ['2026 → 2041 floor', 'year ticks', 'you ageing', 'stars']), S('s9', 'interest pile', ['PAYMENTS counter', 'pile of cash', 'INTEREST PAID $7,460', 'agent', 'older you']),
        S('s9:more', 'balance', ['brass balance', 'BORROWED $5,000', 'INTEREST $7,460', 'older you']), S('s10', 'bill flip', ['bill turning', 'glowing box', 'spotlight']),
        S('s10:2009', 'capitol', ['Capitol dome', 'lawn', 'CREDIT CARD ACT 2009 scroll']), S('s11', 'magnifier', ['bill', 'magnifier on the small box', 'you thinking']),
        S('s11:long', 'warning box', ['MINIMUM PAYMENT WARNING', 'hourglass + snail 15+ YEARS', '3-year calendar $191', 'you'])],
      sfx: [] }),
  makePiece('mp-way', 'Story Short: the pay screen switching to $191.00; you holding up a little purse +$49; two roads from your house — 3 YEARS straight to DEBT FREE vs 15 YEARS winding over hills; two cash piles $1,874 vs $7,460; a recycling bin stuffed with unopened statements; a mountain of credit cards over a dusk city $1.28 TRILLION; next month\'s envelope already in the mailbox; you running in a credit-card hamster wheel while the agent smiles',
    { canvas: 'tall', mood: 'light', Component: MpWay,
      beats: [...beat('s12', ['', '191', 'just']), ...beat('s13', ['', 'under', 'interest', '7460']), ...beat('s14', ['', 'box', 'americans', 'trillion', 'credit']), ...beat('s15', ['', 'help', 'keep'])],
      scenes: [S('s12', 'new payment', ['laptop $191.00', 'window', 'plant', 'you nodding']), S('s12:just', 'purse', ['+$49 purse', 'coins', 'you smiling']),
        S('s13', 'two roads', ['short road 3 YEARS', 'winding road 15 YEARS', 'flags', 'your house']), S('s13:under', 'two piles', ['$1,874 pile', '$7,460 pile', 'table', 'lamp light']),
        S('s14', 'recycling bin', ['bin of unopened bills', 'door', 'you walking past']), S('s14:americans', 'card mountain', ['mountain of cards', 'dusk city', '$1.28 TRILLION', 'crowd']),
        S('s15', 'mailbox again', ['mailboxes', 'next envelope', 'you facepalm']), S('s15:keep', 'hamster wheel', ['credit-card wheel', 'you running', 'agent smug'])],
      sfx: [['s15:keep', 'click', 0.2]] }),
]
