// ============================================================
// STORY SHORT — "The Two Shares That Control Anthropic" (2026-11-23, job 20261123-2254)
// True-story style like the pizza Short: rich lit sets, full-body acting, NEW characters (rig looks fdA–fdG founders,
// pubA/pubB buyers, trustee/tr2/tr3 trust), camera moves on beats, ≤ 3 SFX, no music, no top text (small captions).
// One shot per phrase (≥ 1.2 s), each line shown literally. Script (22 lines, 117 s):
// IPO rush → record $81B → two shares not for sale → earn nothing → 2021 → seven walk out → Dario on safety → Claude
// took off, $33B → AI costs a fortune → stock market, a catch → shares carry votes → votes pick the board, board
// hires/fires → new owners steer → founders rewrite the rules → Class F (no profit, 50.1% vote) → Class T (trust with
// no money, picks most of the board) → public ~7% → $83, $111, a $1T+ company → money yes, votes no → Zuckerberg did it
// too → the reason: safety mission ahead of profit → a piece of the money, not always the say.
// ============================================================
import React from 'react'
import { on, span, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, camAt, Shot, walking, FLOOR, LightPool, Rays, Grade, Crowd, Tag, type At } from '../story/kit'
import { getPose } from '../../rig/pose'
import { Famous } from '../../covers/v2/famous'
import { Queue, Subway, Bell, VaultPlus, GroupPhoto, SafetyClose, Counting, Costs, Wheel, Filing, Pockets, FirstTrade, OldTrick, Mission, HandClose } from './extra'
import { Cert, Ballot, Coin, CalPage, Sky, Skyline, Floor, Plant, BoxC, Laptop, ArmChair, StudioLight, Rack, BoardTable, BallotBox, Sign, Bus, Scale, INK, GOLD, BEBAS } from './sets'

const SW = 1080, SH = 1920
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const P = (x: number, y = FLOOR, s = 1.1): At => ({ x, y, scale: s })
const pop = (f: number, at: number) => 0.6 + 0.4 * easeInOut(span(f, at, at + 10))
// # the seven founders' looks, left → right
const FOUNDERS = ['fdC', 'fdB', 'fdF', 'fdA', 'fdD', 'fdE', 'fdG']

// ============================================================ shared sets
// # the morning plaza: towers, a huge screen on the middle tower, banners, trees, a crowd on the square
const Plaza: React.FC<{ id: string; screen: React.ReactNode }> = ({ id, screen }) => (
  <g>
    <Sky id={id} top="#7CC4F2" bottom="#FFE2B8" />
    <Skyline y={1000} c={['#E6B08A', '#D49A74']} lit={0.2} h={1.3} seed={3} />
    {/* # the big tower with the giant screen */}
    <rect x={250} y={140} width={580} height={900} fill="#C8846A" /><rect x={250} y={140} width={580} height={40} fill="#A86A52" />
    <rect x={280} y={200} width={520} height={560} rx={14} fill="#1E1A24" />
    <g transform="translate(540 480)">{screen}</g>
    {Array.from({ length: 4 }, (_, k) => <rect key={k} x={290 + k * 130} y={800} width={100} height={200} rx={6} fill="#FFE8C0" opacity={0.6} />)}
    {/* # banners on lamp posts */}
    {[110, 970].map((bx) => <g key={bx}><rect x={bx - 6} y={760} width={12} height={560} fill="#4A4A52" /><rect x={bx - 4} y={800} width={80} height={160} rx={6} fill="#D97757" /><text x={bx + 36} y={900} textAnchor="middle" fill="#FFFFFF" style={BEBAS(54)}>ANT</text></g>)}
    {/* # trees in planters */}
    {[180, 900].map((tx) => <g key={tx}><circle cx={tx} cy={1080} r={110} fill="#4FA86A" /><circle cx={tx - 50} cy={1120} r={80} fill="#3E9A5A" /><rect x={tx - 70} y={1180} width={140} height={90} rx={10} fill="#B87A52" /></g>)}
    <rect x={0} y={1240} width={SW} height={SH - 1240} fill="#E8D2B4" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-200 + k * 200} ${SH} L${360 + k * 60} 1240`} stroke="#D8BE9A" strokeWidth={4} />)}
    {[1300, 1400, 1530, 1690].map((y) => <rect key={y} x={0} y={y} width={SW} height={4} fill="#D8BE9A" />)}
    <Crowd n={11} x0={20} x1={1060} y={1330} s={0.62} colors={['#C86A4A', '#4A7AB8', '#E8A23A', '#6A9A5A', '#9A5A8A']} o={0.95} />
  </g>
)
// # the marble vault hall with a glass case on a pedestal holding the two special shares
const Vault: React.FC<{ id: string; f: number; glow: number; rope?: boolean; children?: React.ReactNode }> = ({ id, glow, rope = true, children }) => (
  <g>
    <rect width={SW} height={SH} fill="#F2E6D4" />
    {/* # columns and arches */}
    {[60, 340, 740, 1020].map((cx) => <g key={cx}><rect x={cx - 50} y={200} width={100} height={1140} fill="#FFF8EC" /><rect x={cx - 64} y={180} width={128} height={40} fill="#E8D8C0" /><rect x={cx - 64} y={1320} width={128} height={40} fill="#E8D8C0" />
      {[0, 1, 2].map((k) => <rect key={k} x={cx - 30 + k * 24} y={230} width={10} height={1080} fill="#EFE2CC" />)}</g>)}
    <path d="M110 200 Q200 40 290 200 Z M790 200 Q880 40 970 200 Z" fill="#E8D8C0" />
    <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#D8C4A8" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${k * 180 - 80} ${SH} L${300 + k * 80} 1340`} stroke="#C8B090" strokeWidth={4} />)}
    <LightPool id={`${id}-sun`} x={540} y={700} rx={520} ry={700} color="#FFF2D0" o={0.5} />
    <Rays id={`${id}-r`} x={540} y={0} angle={0} len={1500} color="#FFF6DC" o={0.14} />
    {/* # the pedestal and glass case */}
    <rect x={300} y={1120} width={480} height={240} rx={10} fill="#5A2A3A" /><rect x={280} y={1100} width={520} height={40} rx={8} fill="#7A3A4A" />
    <rect x={290} y={620} width={500} height={480} rx={10} fill="#DFF2FA" opacity={0.35} stroke="#FFFFFF" strokeWidth={6} />
    <rect x={300} y={1040} width={480} height={60} fill="#8A2E3E" />
    <LightPool id={`${id}-case`} x={540} y={860} rx={330} ry={300} color="#FFE6A0" o={0.6 * glow} />
    {children}
    <path d="M320 640 L360 1080 M700 650 L740 1060" stroke="#FFFFFF" strokeWidth={10} opacity={0.35} />
    {/* # the red velvet rope with a NOT FOR SALE card */}
    {rope && <g>
      {[150, 930].map((px) => <g key={px}><rect x={px - 12} y={1220} width={24} height={260} fill="#C8A04A" /><circle cx={px} cy={1214} r={22} fill="#E8C060" /></g>)}
      <path d="M150 1240 Q540 1340 930 1240" stroke="#B8202E" strokeWidth={22} fill="none" />
      <g transform="translate(540 1330) rotate(-3)"><rect x={-170} y={-40} width={340} height={80} rx={10} fill="#FFFDF6" stroke="#B8202E" strokeWidth={6} />
        <text y={20} textAnchor="middle" fill="#B8202E" style={BEBAS(58, 400, 5)}>NOT FOR SALE</text></g>
    </g>}
  </g>
)
// # a glass-and-steel AI lab lobby, 2021 (where the seven worked)
const Lobby: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Sky id={id} top="#9AD6F2" bottom="#E8F4FA" h={1300} />
    <Skyline y={1000} c={['#B8C8D8', '#A8B8CA']} lit={0.1} seed={7} />
    {/* # the glass facade, mullions, the door */}
    <rect x={0} y={300} width={SW} height={1040} fill="#DCEFF6" opacity={0.55} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={k * 180 - 10} y={300} width={20} height={1040} fill="#8A9AAA" />)}
    <rect x={0} y={290} width={SW} height={30} fill="#6A7A8A" /><rect x={0} y={760} width={SW} height={16} fill="#8A9AAA" />
    <rect x={360} y={340} width={360} height={110} rx={10} fill="#FFFFFF" /><text x={540} y={420} textAnchor="middle" fill="#2A2A30" style={BEBAS(80, 400, 10)}>OPENAI</text>
    <rect x={400} y={820} width={280} height={520} fill="#B8DCEA" stroke="#6A7A8A" strokeWidth={10} /><path d="M540 820 V1340" stroke="#6A7A8A" strokeWidth={8} />
    <Plant x={120} y={1340} s={1.1} /><Plant x={960} y={1340} s={1.1} />
    <Floor y={1340} a="#D8DCE2" b="#C4CAD2" />
    <LightPool id={`${id}-l`} x={540} y={1100} rx={600} ry={400} color="#FFFFFF" o={0.3} />
  </g>
)
// # their first small office: brick wall, a window, desks, a door with a fresh ANTHROPIC sign
const FirstOffice: React.FC<{ id: string; sign: number }> = ({ id, sign }) => (
  <g>
    <rect width={SW} height={1340} fill="#C8704E" />
    {Array.from({ length: 26 * 10 }, (_, k) => <rect key={k} x={(k % 10) * 110 + (Math.floor(k / 10) % 2) * 55 - 30} y={Math.floor(k / 10) * 52} width={104} height={46} rx={4} fill="#D27C58" />)}
    <rect x={620} y={260} width={380} height={440} rx={8} fill="#FFFFFF" /><rect x={640} y={280} width={340} height={400} fill="#9AD6F2" />
    <Skyline y={680} c={['#E8C8B0', '#D8B49A']} lit={0} h={0.8} seed={4} o={0.9} />
    <rect x={640} y={680} width={340} height={20} fill="#FFFFFF" />
    <Rays id={`${id}-r`} x={640} y={280} angle={-24} len={1300} color="#FFF4D8" o={0.16} />
    {/* # the door with the sign being hung */}
    <rect x={120} y={520} width={330} height={820} fill="#8A5A3A" /><rect x={140} y={540} width={290} height={780} fill="#A8704A" />
    <circle cx={400} cy={960} r={14} fill="#E8C060" />
    <g opacity={sign} transform={`translate(285 ${lerp(560, 680, sign)})`}><rect x={-150} y={-46} width={300} height={92} rx={10} fill="#F4EAD8" stroke="#5A3A22" strokeWidth={6} />
      <text y={22} textAnchor="middle" fill="#D97757" style={BEBAS(66, 400, 8)}>ANTHROPIC</text></g>
    <Floor y={1340} a="#B8865A" b="#A0704A" />
    {/* # two simple desks with laptops, a whiteboard */}
    <g transform="translate(780 1340)"><rect x={-200} y={-170} width={400} height={30} rx={6} fill="#E8D8C0" /><rect x={-190} y={-140} width={20} height={140} fill="#9A8A70" /><rect x={170} y={-140} width={20} height={140} fill="#9A8A70" />
      <Laptop x={-80} y={-170} s={0.6} /><Laptop x={90} y={-170} s={0.6} /></g>
    <Plant x={1010} y={1340} s={0.8} />
  </g>
)
// # the interview studio: a warm backdrop, two arm chairs, a coffee table with a mic, studio lights
const Studio: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect width={SW} height={SH} fill="#2E3A4E" />
    <rect x={60} y={300} width={960} height={1060} rx={30} fill="#3E4E66" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={100 + k * 115} y={340} width={80} height={980} rx={10} fill="#46587A" />)}
    {/* # a bookshelf wall behind the chairs */}
    <rect x={200} y={480} width={680} height={700} rx={10} fill="#6A4A34" />
    {[0, 1, 2, 3].map((r) => <g key={r}><rect x={220} y={520 + r * 160} width={640} height={14} fill="#4A3020" />
      {Array.from({ length: 14 }, (_, k) => <rect key={k} x={230 + k * 45} y={420 + r * 160 + ((k * 17) % 30)} width={34} height={100 - ((k * 17) % 30)} rx={3} fill={['#D97757', '#5AC8FF', '#F2B83A', '#6AD89A', '#C8A0E8', '#F4EAD8'][(k + r) % 6]} />)}</g>)}
    <Plant x={150} y={1360} s={1.2} /><Plant x={940} y={1360} s={1.0} />
    <LightPool id={`${id}-bk`} x={540} y={760} rx={480} ry={500} color="#FFB86B" o={0.35} />
    <StudioLight x={110} y={1180} /><StudioLight x={970} y={1180} flip />
    <Floor y={1360} a="#5A4A44" b="#4A3C38" />
    <ellipse cx={540} cy={1560} rx={460} ry={80} fill="#C8603A" opacity={0.5} />
  </g>
)

// ============================================================ A1 — the IPO rush (s1–s4)
const AnHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), buy = c('s1:buy'), claude = c('s1:claude')
  const s2 = c('s2'), eighty = c('s2:eightyone'), deal = c('s2:deal')
  const s3 = c('s3'), two = c('s3:two'), never = c('s3:never')
  const s4 = c('s4'), cent = c('s4:cent')
  const shot = cut(f, [[s1, 'queue'], [c('s1:millions'), 'subway'], [c('s1:anthropic'), 'plaza'], [s2, 'bell'], [eighty, 'screen'], [s3, 'vault'], [s4, 'close']])
  if (shot === 'queue') return <Queue f={f} c={c} />
  if (shot === 'subway') return <Subway f={f} c={c} />
  if (shot === 'bell') return <Bell f={f} c={c} />
  if (shot === 'vault') return <VaultPlus f={f} c={c} />
  if (shot === 'plaza') {
    // # the plaza at morning: a giant ANTHROPIC screen; two buyers in front tap BUY on their phones; camera eases up to the screen
    const cam = camAt(f, [[s1, 540, 1000, 1], [claude, 540, 820, 1.12]], 60)
    const tap = (k: number) => act(f, [[s1, 'phone', 'smiling'], [buy + k * 6, 'fistPump', 'smiling'], [buy + 24 + k * 6, 'phone', 'smiling']])
    return <Shot cam={cam}>
      <Plaza id="a1p" screen={<g>
        <text y={-110} textAnchor="middle" fill="#FFFFFF" style={BEBAS(104, 400, 8)}>ANTHROPIC</text>
        <text y={-10} textAnchor="middle" fill="#D97757" style={BEBAS(64, 400, 5)}>NOW TRADING · ANT</text>
        <g opacity={on(f, claude - 4, 8)}><rect x={-220} y={50} width={440} height={100} rx={50} fill="#F4EAD8" /><text y={120} textAnchor="middle" fill="#2A1A10" style={BEBAS(70, 400, 4)}>MAKER OF CLAUDE</text></g>
      </g>} />
      <Cast who="pubA" pose={tap(0)} at={P(330, 1600, 1.05)} f={f} />
      <Cast who="pubB" pose={tap(1)} at={P(760, 1600, 1.05)} f={f} flip />
      {/* # BUY bursts from the phones */}
      {[[400, 1180, 0], [690, 1180, 1]].map(([bx, by, k]) => <g key={k} opacity={on(f, buy + k * 6, 6) * (1 - on(f, buy + 30 + k * 6, 10))} transform={`translate(${bx} ${by - 40 * span(f, buy + k * 6, buy + 30 + k * 6)})`}>
        <rect x={-70} y={-34} width={140} height={68} rx={34} fill="#2E9A5A" /><text y={20} textAnchor="middle" fill="#FFFFFF" style={BEBAS(52, 400, 4)}>BUY</text></g>)}
      <Grade id="a1p-g" tint="#FFD8A0" tintO={0.12} vig={0.4} />
    </Shot>
  }
  if (shot === 'screen') {
    // # the giant screen fills the frame: $81.3 BILLION counts up, RECORD ribbon, confetti falls on "deal"
    const n = lerp(0, 81.3, easeInOut(span(f, s2, eighty + 20)))
    const cam = camAt(f, [[s2, 540, 900, 1]], 40)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#C8846A" />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={180 + k * 300} width={SW} height={10} fill="#B07058" />)}
      <rect x={60} y={420} width={960} height={900} rx={24} fill="#1E1A24" stroke="#3A3440" strokeWidth={16} />
      <LightPool id="a1s-gl" x={540} y={870} rx={520} ry={460} color="#FFB86B" o={0.25} />
      <text x={540} y={600} textAnchor="middle" fill="#F4EAD8" style={BEBAS(90, 400, 10)}>BIGGEST DEBUT EVER</text>
      <text x={540} y={900} textAnchor="middle" fill="#FFD06A" style={BEBAS(300)}>{`$${n.toFixed(1)}B`}</text>
      <text x={540} y={1010} textAnchor="middle" fill="#F4EAD8" style={BEBAS(70, 400, 8)}>RAISED · ONE DEAL</text>
      {/* # a RECORD ribbon */}
      <g opacity={on(f, s2 + 6, 8)} transform="translate(540 1180) rotate(-4)"><path d="M-260 -50 L260 -50 L230 0 L260 50 L-260 50 L-230 0 Z" fill="#D9473A" />
        <text y={22} textAnchor="middle" fill="#FFFFFF" style={BEBAS(70, 400, 8)}>RECORD</text></g>
      {/* # confetti falls on "deal" (each piece falls once) */}
      {Array.from({ length: 36 }, (_, k) => {
        const t = span(f, deal - 4 + (k % 6) * 2, deal + 50 + (k % 6) * 2)
        if (t <= 0 || t >= 1) return null
        return <rect key={k} x={40 + ((k * 97) % 1000)} y={lerp(-40, 1500, t) + (k % 5) * 30} width={24} height={14} rx={3} fill={['#FFD06A', '#D97757', '#5AC8FF', '#6AF2A8', '#FFFFFF'][k % 5]} transform={`rotate(${k * 40 + t * 200} ${40 + ((k * 97) % 1000)} ${lerp(-40, 1500, t)})`} />
      })}
      <Grade id="a1s-g" tint="#FFB86B" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if ((shot as string) === 'vault-old') {
    // # the marble hall: the two special shares glow in a glass case; a buyer peers in from behind the rope
    const cam = camAt(f, [[s3, 540, 1000, 1]], 50)
    return <Shot cam={cam}>
      <Vault id="a1v" f={f} glow={on(f, two - 4, 10)}>
        <Cert x={420} y={850} s={0.72} r={-6} kind="F" glow={on(f, two, 10)} />
        <Cert x={660} y={880} s={0.72} r={5} kind="T" glow={on(f, two + 6, 10)} />
      </Vault>
      <Cast who="pubA" pose={act(f, [[s3, 'lookFar', 'thinking'], [never, 'shrug', 'worried']])} at={P(880, 1640, 1.0)} f={f} flip />
      <Grade id="a1v-g" tint="#FFE2B0" tintO={0.1} vig={0.42} />
    </Shot>
  }
  // # close on the two shares: a coin drops toward each and bounces away — they earn nothing; a 0¢ tag on each
  const cam = camAt(f, [[s4, 540, 900, 1]], 40)
  const drop = (k: number) => {
    const t = span(f, s4 + 6 + k * 8, s4 + 40 + k * 8)
    const y = t < 0.5 ? lerp(380, 700, t * 2) : lerp(700, 520, (t - 0.5) * 2)
    return <g opacity={1 - span(f, s4 + 34 + k * 8, s4 + 44 + k * 8)}><Coin x={lerp(430 + k * 220, 300 + k * 480, Math.max(0, t - 0.5) * 2)} y={y} s={0.9} /></g>
  }
  return <Shot cam={cam}>
    <Vault id="a1c" f={f} glow={1} rope={false}>
      <Cert x={430} y={860} s={0.62} r={-6} kind="F" glow={1} />
      <Cert x={650} y={880} s={0.62} r={5} kind="T" glow={1} />
    </Vault>
    {drop(0)}{drop(1)}
    <Tag f={f} at={cent - 4} x={400} y={1080} text="0¢" />
    <Tag f={f} at={cent} x={680} y={1090} text="0¢" />
    <Grade id="a1c-g" tint="#FFE2B0" tintO={0.1} vig={0.5} />
  </Shot>
}

// ============================================================ A2 — the founders (s5–s9)
const AnFound: React.FC<PieceProps> = ({ f, c }) => {
  const s5 = c('s5'), y21 = c('s5:2021')
  const s6 = c('s6'), walked = c('s6:walked'), started = c('s6:started'), anth = c('s6:anthropic')
  const s7 = c('s7'), dario = c('s7:dario'), racing = c('s7:racing'), powerful = c('s7:powerful'), safety = c('s7:safety')
  const s8 = c('s8'), off = c('s8:off'), nine = c('s8:nine'), thirty = c('s8:thirtythree')
  const s9 = c('s9'), fortune = c('s9:fortune'), needed = c('s9:needed')
  const shot = cut(f, [[s5, 'cal'], [s6, 'walk'], [started, 'office'], [s7, 'group'], [dario, 'studio'], [racing, 'race'], [c('s7:without'), 'safety'], [s8, 'city'], [nine, 'revenue'], [c('s8:brought'), 'count'], [s9, 'servers'], [needed, 'costs']])
  if (shot === 'group') return <GroupPhoto f={f} c={c} />
  if (shot === 'safety') return <SafetyClose f={f} c={c} />
  if (shot === 'count') return <Counting f={f} c={c} />
  if (shot === 'costs') return <Costs f={f} c={c} />
  if (shot === 'cal') {
    // # the lab lobby, a wall calendar flips to 2021
    const cam = camAt(f, [[s5, 540, 960, 1]], 40)
    return <Shot cam={cam}>
      <Lobby id="a2l" />
      <CalPage x={540} y={1000} s={1.1} top="YEAR" big={f >= y21 - 2 ? '2021' : '2020'} r={-2} />
      <Grade id="a2l-g" tint="#CFEFFF" tintO={0.1} vig={0.4} />
    </Shot>
  }
  if (shot === 'walk') {
    // # seven people walk out of the lab door, each carrying a box
    const cam = camAt(f, [[s6, 540, 1000, 1]], 60)
    return <Shot cam={cam}>
      <Lobby id="a2w" />
      {FOUNDERS.map((who, k) => {
        const x0 = 330 + k * 112, w = walking(f, s6, s6 + 90, x0, x0 - 200, 'neutral')
        const ps = w.pose ?? act(f, [[s6, 'carry', 'neutral']])
        const at = P(w.x, 1600 - (k % 2) * 30, 0.78)
        return <g key={who}><Cast who={who} pose={{ ...ps, r: getPose('carry').r, l: getPose('carry').l }} at={at} f={f} flip={true} /><BoxC x={w.x - 6} y={at.y - 205} s={0.72} /></g>
      })}
      <Grade id="a2w-g" tint="#CFEFFF" tintO={0.1} vig={0.4} />
    </Shot>
  }
  if (shot === 'office') {
    // # their first small office: two of them hang the ANTHROPIC sign on the door; the others unpack
    const cam = camAt(f, [[started, 540, 980, 1]], 40)
    const sign = easeInOut(span(f, started, anth + 4))
    return <Shot cam={cam}>
      <FirstOffice id="a2o" sign={sign} />
      <Cast who="fdB" pose={act(f, [[started, 'reachUp', 'smiling'], [anth + 6, 'celebrate', 'smiling']])} at={P(170, 1600, 0.95)} f={f} />
      <Cast who="fdA" pose={act(f, [[started, 'reachUp', 'smiling'], [anth + 6, 'thumbsUp', 'smiling']])} at={P(420, 1600, 0.95)} f={f} flip />
      <Cast who="fdC" pose={act(f, [[started, 'carry', 'smiling']])} at={P(640, 1610, 0.88)} f={f} /><BoxC x={646} y={1380} s={0.8} />
      <Cast who="fdF" pose={act(f, [[started, 'typeSit', 'thinking']])} at={P(880, 1640, 0.88)} f={f} />
      <Grade id="a2o-g" tint="#FFC88A" tintO={0.1} vig={0.42} />
    </Shot>
  }
  if (shot === 'studio') {
    // # an interview: one of them (Dario Amodei, a generic drawing — no likeness) talks in an arm chair under studio lights
    const cam = camAt(f, [[s7, 540, 1000, 1]], 50)
    return <Shot cam={cam}>
      <Studio id="a2s" />
      <ArmChair x={560} y={1560} s={1.1} />
      <Cast who="fdA" pose={act(f, [[s7, { ...getPose('sit'), head: 4 }, 'neutral'], [dario, { ...getPose('explain'), rl: getPose('sit').rl, ll: getPose('sit').ll }, 'thinking', { ...getPose('talk'), rl: getPose('sit').rl, ll: getPose('sit').ll }, 22]])} at={{ x: 560, y: 1500, scale: 1.05 }} f={f} />
      <g transform="translate(860 1560)"><rect x={-110} y={-120} width={220} height={20} rx={8} fill="#8A5A34" /><rect x={-10} y={-100} width={20} height={100} fill="#6A4224" />
        <rect x={-30} y={-210} width={20} height={90} fill="#3A3A42" /><rect x={-40} y={-250} width={40} height={60} rx={18} fill="#2A2A30" /></g>
      <Tag f={f} at={dario - 2} x={800} y={900} text="DARIO AMODEI" />
      <Grade id="a2s-g" tint="#FFB86B" tintO={0.12} vig={0.5} />
    </Shot>
  }
  if (shot === 'race') {
    // # a construction site at sunset: cranes race a tall glowing POWER tower up, beside it a tiny SAFETY scaffold
    const h = easeInOut(span(f, racing - 4, powerful + 20)) * 760
    const cam = camAt(f, [[racing, 540, 1000, 1], [safety, 680, 1240, 1.2]], 30)
    return <Shot cam={cam}>
      <Sky id="a2r" top="#4A3A8A" bottom="#FF9A6A" />
      <circle cx={180} cy={1000} r={110} fill="#FFE07A" opacity={0.9} />
      <Skyline y={1260} c={['#7A4A6A', '#6A3E5E']} lit={0.3} seed={9} h={0.8} />
      <rect x={0} y={1260} width={SW} height={SH - 1260} fill="#C89A6A" />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1300 + k * 70} width={SW} height={4} fill="#B08458" />)}
      {/* # the POWER tower, floor by floor */}
      <g transform="translate(400 1300)">
        <rect x={-150} y={-h} width={300} height={h} fill="#3A3A52" />
        {Array.from({ length: Math.floor(h / 60) }, (_, k) => <rect key={k} x={-130} y={-h + 14 + k * 60} width={260} height={34} rx={4} fill="#8AE0FF" opacity={0.85} />)}
        <rect x={-170} y={-h - 30} width={340} height={30} fill="#5AC8FF" />
        <g transform={`translate(0 ${-h - 90})`}><rect x={-140} y={-40} width={280} height={80} rx={10} fill="#5AC8FF" /><text y={22} textAnchor="middle" fill="#1A2A3A" style={BEBAS(60, 400, 6)}>POWER</text></g>
      </g>
      {/* # two cranes lifting floors */}
      {[[170, 1], [640, -1]].map(([cx, d]) => <g key={cx}><rect x={cx - 10} y={300} width={20} height={1000} fill="#F2B83A" /><path d={`M${cx} 320 L${cx + 260 * d} 320`} stroke="#F2B83A" strokeWidth={18} />
        <path d={`M${cx + 200 * d} 320 V${lerp(600, 380, span(f, racing, powerful + 10))}`} stroke="#3A3A42" strokeWidth={4} /></g>)}
      {/* # the small SAFETY scaffold, barely started */}
      <g transform="translate(820 1300)">
        <rect x={-110} y={-130} width={220} height={130} fill="#E8D8C0" stroke="#8A7A62" strokeWidth={6} />
        <path d="M-110 -130 L110 0 M110 -130 L-110 0 M-110 -65 H110" stroke="#8A7A62" strokeWidth={5} />
        <g opacity={on(f, safety - 4, 8)} transform="translate(0 -200)"><rect x={-130} y={-40} width={260} height={80} rx={10} fill="#6AD89A" /><text y={22} textAnchor="middle" fill="#1A3A2A" style={BEBAS(60, 400, 6)}>SAFETY</text></g>
      </g>
      <Grade id="a2r-g" tint="#FF9A6A" tintO={0.12} vig={0.5} />
    </Shot>
  }
  if (shot === 'city') {
    // # dusk city: window after window lights up with a Claude chat on laptops and phones (Claude took off)
    const lit = span(f, s8, off + 20)
    const cam = camAt(f, [[s8, 540, 1000, 1]], 40)
    return <Shot cam={cam}>
      <Sky id="a2c" top="#5A4A9A" bottom="#FFB07A" />
      <Skyline y={1340} c={['#6A4A7A', '#5A3E6E']} win="#FFD8B0" lit={0.15 + 0.75 * lit} seed={5} h={1.9} />
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#3A2E48" />
      {/* # a close apartment window with a person at a laptop, the chat glowing */}
      <g transform="translate(540 1500)"><rect x={-330} y={-560} width={660} height={500} rx={10} fill="#FFF0DC" /><rect x={-310} y={-540} width={620} height={460} fill="#FFE2C0" />
        <LightPool id="a2c-l" x={0} y={-300} rx={300} ry={220} color="#FFD8A0" o={0.6} />
        <rect x={-310} y={-110} width={620} height={30} fill="#C8A07A" />
        <Laptop x={0} y={-110} s={1.2} lit={on(f, off - 6, 10)} /></g>
      {/* # chat bubbles rise from windows across the city on "off" */}
      {Array.from({ length: 9 }, (_, k) => {
        const t = span(f, off - 4 + k * 3, off + 26 + k * 3)
        if (t <= 0) return null
        const x = 90 + ((k * 113) % 900), y = 700 + ((k * 71) % 300) - 80 * Math.min(1, t)
        return <g key={k} opacity={Math.min(1, t * 3)} transform={`translate(${x} ${y})`}><rect x={-46} y={-28} width={92} height={56} rx={22} fill="#D97757" /><path d="M-20 26 L-30 44 L0 26 Z" fill="#D97757" />
          {[-18, 0, 18].map((d) => <circle key={d} cx={d} cy={0} r={5} fill="#FFFFFF" />)}</g>
      })}
      <Grade id="a2c-g" tint="#FFB07A" tintO={0.1} vig={0.45} />
    </Shot>
  }
  if (shot === 'revenue') {
    // # nine month pages (JAN–SEP) pin up one by one beside a stack of money that rises to $33B
    const h = easeInOut(span(f, nine, thirty + 14)) * 640
    const cam = camAt(f, [[nine, 540, 1000, 1]], 40)
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP']
    return <Shot cam={cam}>
      <rect width={SW} height={1340} fill="#F4D8B8" />
      {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={0} width={40} height={1340} fill="#F8E2C6" />)}
      <Floor y={1340} a="#C88A5A" b="#B07648" />
      <rect x={640} y={160} width={380} height={300} rx={8} fill="#FFFFFF" /><rect x={656} y={176} width={348} height={268} fill="#9AD6F2" /><Skyline y={444} c={['#E8C8B0', '#D8B49A']} lit={0} seed={13} h={0.45} o={0.9} />
      <g transform="translate(330 1340)"><rect x={-260} y={-150} width={520} height={26} rx={6} fill="#8A5A34" /><rect x={-250} y={-124} width={20} height={124} fill="#6A4224" /><rect x={230} y={-124} width={20} height={124} fill="#6A4224" />
        <Laptop x={-60} y={-150} s={0.7} /><g transform="translate(150 -150)"><rect x={-30} y={-60} width={60} height={60} rx={8} fill="#FFFFFF" /><rect x={-24} y={-54} width={48} height={14} fill="#6A4224" opacity={0.6} /></g></g>
      <Plant x={560} y={1340} s={0.7} />
      {months.map((m, k) => <g key={m} opacity={on(f, nine - 6 + k * 4, 6)}><CalPage x={150 + (k % 3) * 190} y={420 + Math.floor(k / 3) * 290} s={0.5} top={m} big={`${k + 1}`} r={((k * 5) % 9) - 4} /></g>)}
      {/* # the money stack: bundles of notes */}
      <g transform="translate(850 1460)">
        {Array.from({ length: Math.floor(h / 40) }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 6 - 3} ${-40 - k * 40})`}><rect x={-120} y={0} width={240} height={36} rx={4} fill="#7AC88A" stroke="#4A9A5A" strokeWidth={3} /><rect x={-30} y={0} width={60} height={36} fill="#F4EAD8" /></g>)}
        <g opacity={on(f, thirty - 2, 8)} transform={`translate(0 ${-h - 110})`}><rect x={-140} y={-46} width={280} height={92} rx={14} fill="#2E9A5A" /><text y={24} textAnchor="middle" fill="#FFFFFF" style={BEBAS(76, 400, 3)}>$33B+</text></g>
      </g>
      <Grade id="a2v-g" tint="#FFD8A0" tintO={0.1} vig={0.4} />
    </Shot>
  }
  // # the server hall: endless racks, cables, and an electric bill that prints longer and longer; the founders look on
  const bill = easeInOut(span(f, fortune - 6, needed + 30)) * 900
  const cam = camAt(f, [[s9, 540, 980, 1]], 40)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#1E2636" />
    <LightPool id="a2d-c" x={540} y={700} rx={600} ry={500} color="#5AC8FF" o={0.18} />
    {[0, 1, 2].map((r) => Array.from({ length: 8 }, (_, k) => <Rack key={`${r}-${k}`} x={70 + k * 135 + r * 20} y={900 + r * 160} s={0.55 + r * 0.22} lit={1} />))}
    <rect x={0} y={1360} width={SW} height={SH - 1360} fill="#2A3244" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={0} y={1380 + k * 60} width={SW} height={3} fill="#3A4458" />)}
    {/* # the bill printer on a stand, the receipt curling down to the floor */}
    <g transform="translate(780 1180)"><rect x={-90} y={-80} width={180} height={90} rx={10} fill="#E8ECF2" /><rect x={-70} y={0} width={140} height={14} fill="#3A3A42" />
      <path d={`M-60 10 L60 10 L60 ${10 + Math.min(bill, 420)} ${bill > 420 ? `Q60 ${450} ${-20 - (bill - 420) * 0.3} 470` : ''} L-60 ${10 + Math.min(bill, 420)} Z`} fill="#FFFFFF" />
      {Array.from({ length: Math.floor(Math.min(bill, 420) / 36) }, (_, k) => <rect key={k} x={-46} y={30 + k * 36} width={70 + (k % 3) * 10} height={8} rx={3} fill="#9AA4B4" />)}
      <g opacity={on(f, fortune - 2, 8)} transform="translate(0 -130)"><rect x={-120} y={-40} width={240} height={80} rx={12} fill="#D9473A" /><text y={22} textAnchor="middle" fill="#FFFFFF" style={BEBAS(60, 400, 4)}>POWER BILL</text></g></g>
    <Cast who="fdB" pose={act(f, [[s9, 'lookFar', 'worried'], [needed, 'scratchHead', 'worried']])} at={P(250, 1660, 0.95)} f={f} />
    <Cast who="fdA" pose={act(f, [[s9, 'think', 'worried'], [needed + 6, 'facepalm', 'worried']])} at={P(470, 1680, 0.95)} f={f} />
    <Grade id="a2d-g" tint="#5AC8FF" tintO={0.08} vig={0.55} />
  </Shot>
}

// ============================================================ A3 — the catch (s10–s13)
const AnCatch: React.FC<PieceProps> = ({ f, c }) => {
  const s10 = c('s10'), market = c('s10:market'), catchW = c('s10:catch')
  const s11 = c('s11'), votes11 = c('s11:votes')
  const s12 = c('s12'), board = c('s12:board'), hire = c('s12:hire'), fire = c('s12:fire')
  const s13 = c('s13'), owners = c('s13:owners'), steer = c('s13:steer'), money = c('s13:money')
  const shot = cut(f, [[s10, 'exchange'], [c('s10:and'), 'catch'], [s11, 'sell'], [s12, 'vote'], [board + 6, 'boardroom'], [s13, 'bus'], [steer, 'wheel']])
  if (shot === 'wheel') return <Wheel f={f} c={c} />
  if (shot === 'exchange') {
    // # the stock exchange: columns, a huge flag, the founders climbing the steps
    const cam = camAt(f, [[s10, 540, 980, 1]], 50)
    return <Shot cam={cam}>
      <Sky id="a3e" top="#7CC4F2" bottom="#FFF0D8" />
      <rect x={60} y={420} width={960} height={120} fill="#F4EEE2" /><path d="M40 420 L540 200 L1040 420 Z" fill="#FFF8EC" stroke="#D8CCB8" strokeWidth={6} />
      <text x={540} y={505} textAnchor="middle" fill="#6A5A4A" style={BEBAS(70, 400, 14)}>STOCK EXCHANGE</text>
      {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={110 + k * 160} y={540} width={80} height={620} fill="#FFF8EC" />{[0, 1, 2].map((d) => <rect key={d} x={122 + k * 160 + d * 20} y={560} width={8} height={580} fill="#EDE4D2" />)}</g>)}
      <rect x={110} y={600} width={880} height={560} fill="#8A7A6A" opacity={0.25} />
      {[180, 900].map((fx) => <g key={fx}><rect x={fx - 4} y={600} width={8} height={240} fill="#6A6A72" /><path d={`M${fx + 4} 610 L${fx + 120} 640 L${fx + 4} 680 Z`} fill="#D9473A" /></g>)}
      <Crowd n={8} x0={80} x1={1000} y={1300} s={0.45} colors={['#C86A4A', '#4A7AB8', '#E8A23A', '#6A9A5A']} o={0.75} />
      <g transform="translate(540 760)"><rect x={-300} y={-120} width={600} height={240} fill="#D97757" /><text y={30} textAnchor="middle" fill="#FFFFFF" style={BEBAS(110, 400, 10)}>ANT</text></g>
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 - k * 10} y={1160 + k * 50} width={1000 + k * 20} height={50} fill={k % 2 ? '#E8DCC8' : '#F2E8D6'} />)}
      <rect x={0} y={1460} width={SW} height={SH - 1460} fill="#D8CCB8" />
      {FOUNDERS.slice(0, 4).map((who, k) => <Cast key={who} who={who} pose={act(f, [[s10, k % 2 ? 'walkA' : 'walkB', 'smiling'], [market, 'idle', 'smiling']])} at={P(250 + k * 190, 1560 - k * 6, 0.85)} f={f} />)}
      <Grade id="a3e-g" tint="#FFE2B0" tintO={0.1} vig={0.42} />
    </Shot>
  }
  if (shot === 'catch') {
    // # close: an ordinary share with a VOTE card tied to it by a red string
    const cam = camAt(f, [[catchW, 540, 960, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#F4E0C4" /><LightPool id="a3c-l" x={540} y={900} rx={500} ry={500} color="#FFF6DC" o={0.7} />
      {Array.from({ length: 10 }, (_, k) => <rect key={k} x={0} y={k * 200} width={SW} height={100} fill="#F8E8D0" />)}
      <rect x={140} y={1240} width={800} height={30} rx={10} fill="#C8A47A" />
      {/* # behind: a window onto the city, a bookshelf strip; on the desk: lamp, mug, pen, paper stacks, a framed photo */}
      <rect x={120} y={140} width={520} height={420} rx={10} fill="#FFFFFF" /><rect x={140} y={160} width={480} height={380} fill="#9AD6F2" />
      <Skyline y={540} c={['#E8C8B0', '#D8B49A']} lit={0} seed={11} h={0.7} o={0.9} /><rect x={140} y={520} width={480} height={20} fill="#FFFFFF" />
      <rect x={720} y={160} width={260} height={620} rx={8} fill="#8A5A3A" />
      {[0, 1, 2].map((r) => <g key={r}><rect x={734} y={300 + r * 160} width={232} height={12} fill="#6A4224" />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={742 + k * 37} y={210 + r * 160 + ((k * 13) % 24)} width={28} height={90 - ((k * 13) % 24)} rx={3} fill={['#D97757', '#5AC8FF', '#F2B83A', '#6AD89A', '#C8A0E8', '#F4EAD8'][(k + r) % 6]} />)}</g>)}
      <rect x={140} y={1270} width={800} height={650} fill="#A8805A" /><rect x={140} y={1270} width={800} height={14} fill="#8A6440" />
      <g transform="translate(220 1240)"><rect x={-10} y={-200} width={20} height={200} fill="#5A5A62" /><path d="M-70 -260 L70 -260 L40 -190 L-40 -190 Z" fill="#2E9A5A" /><LightPool id="a3c-lamp" x={0} y={-60} rx={260} ry={160} color="#FFE6A0" o={0.5} /></g>
      <g transform="translate(880 1240)"><rect x={-44} y={-110} width={88} height={110} rx={10} fill="#FFFFFF" /><path d="M44 -80 q34 0 34 30 q0 30 -34 30" stroke="#FFFFFF" strokeWidth={12} fill="none" /><rect x={-36} y={-100} width={72} height={20} fill="#6A4224" opacity={0.6} /></g>
      {[0, 1, 2, 3].map((k) => <rect key={k} x={260 + k * 6} y={1180 - k * 14} width={160} height={16} rx={2} fill={k % 2 ? '#FFFFFF' : '#F2EEE6'} stroke="#D8D0C0" strokeWidth={2} />)}
      <path d="M640 1226 L780 1196" stroke="#2A4A8A" strokeWidth={12} strokeLinecap="round" />
      <Cert x={420} y={900} s={1.1} r={-4} kind="A" />
      <path d={`M560 880 Q${lerp(620, 680, on(f, catchW, 10))} 760 760 820`} stroke="#C8202E" strokeWidth={8} fill="none" />
      <Ballot x={790} y={880} s={1.3} r={8} o={on(f, catchW - 2, 6)} />
      <Grade id="a3c-g" tint="#FFE2B0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'sell') {
    // # a ticket booth: a founder hands shares to a queue; each share flies off with its VOTE card attached
    const cam = camAt(f, [[s11, 540, 1000, 1]], 40)
    return <Shot cam={cam}>
      <Sky id="a3s" top="#9AD6F2" bottom="#FFF0D8" />
      <Skyline y={1100} c={['#E8C8A8', '#D8B494']} lit={0} seed={2} h={0.9} />
      <rect x={0} y={1100} width={SW} height={SH - 1100} fill="#E8D2B4" />
      {/* # the booth */}
      <g transform="translate(220 1340)"><rect x={-180} y={-520} width={360} height={520} fill="#D97757" /><rect x={-150} y={-440} width={300} height={220} fill="#FFF0DC" />
        <rect x={-200} y={-560} width={400} height={60} rx={10} fill="#B85A3E" /><text y={-516} textAnchor="middle" fill="#FFFFFF" style={BEBAS(52, 400, 6)}>SHARES</text>
        <rect x={-200} y={-220} width={400} height={30} fill="#B85A3E" /></g>
      <Cast who="fdC" pose={act(f, [[s11, 'offer', 'smiling'], [votes11, 'present', 'smiling']])} at={P(220, 1330, 0.75)} f={f} shadow={false} />
      {['pubA', 'pubB', 'fdD', 'tr3'].map((who, k) => <Cast key={who} who={who === 'fdD' ? 'pubA' : who === 'tr3' ? 'pubB' : who} pose={act(f, [[s11, 'idle', 'smiling'], [s11 + 10 + k * 8, 'receive', 'smiling']])} at={P(500 + k * 150, 1620 - (k % 2) * 20, 0.8 - k * 0.03)} f={f} flip seed={k + 1} />)}
      {/* # shares fly from the booth to the queue, a VOTE card riding on each */}
      {[0, 1, 2, 3].map((k) => {
        const t = easeInOut(span(f, s11 + 6 + k * 8, s11 + 28 + k * 8))
        if (t <= 0) return null
        const x = lerp(260, 520 + k * 150, t), y = lerp(1060, 1180, t) - Math.sin(t * Math.PI) * 220
        return <g key={k}><Cert x={x} y={y} s={0.28} kind="A" /><Ballot x={x + 52} y={y - 46} s={0.36} r={10} o={on(f, votes11 - 4, 6)} /></g>
      })}
      <Grade id="a3s-g" tint="#FFE2B0" tintO={0.1} vig={0.4} />
    </Shot>
  }
  if (shot === 'vote') {
    // # shareholders drop their VOTE cards into a ballot box
    const cam = camAt(f, [[s12, 540, 1000, 1]], 40)
    return <Shot cam={cam}>
      <rect width={SW} height={1340} fill="#DCE8F4" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140} y={0} width={70} height={1340} fill="#E6F0FA" />)}
      <rect x={0} y={260} width={SW} height={24} fill="#B8C8DC" />
      {/* # flags of bunting, two curtained voting booths and a line of voters waiting their turn */}
      <path d="M0 300 Q270 380 540 300 Q810 380 1080 300" stroke="#8A9AB0" strokeWidth={4} fill="none" />
      {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${k * 80 + 10} ${300 + Math.sin((k / 13) * Math.PI * 2) * 0 + (k % 7 < 4 ? (k % 7) * 18 : (7 - (k % 7)) * 18)} l40 0 l-20 46 Z`} fill={['#D9473A', '#FFFFFF', '#3A6AB8'][k % 3]} />)}
      {[160, 920].map((bx) => <g key={bx}><rect x={bx - 110} y={600} width={220} height={740} fill="#3A6AB8" /><rect x={bx - 100} y={640} width={200} height={700} fill="#E8EEF6" />
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={bx - 100 + k * 40} y={640} width={20} height={700} fill="#D4DEEA" />)}<rect x={bx - 120} y={580} width={240} height={30} rx={6} fill="#2A4E8A" /></g>)}
      <Crowd n={6} x0={300} x1={780} y={1330} s={0.5} colors={['#C86A4A', '#4A7AB8', '#E8A23A', '#6A9A5A', '#9A5A8A']} o={0.7} />
      <Floor y={1340} a="#A8B8CC" b="#98A8BC" />
      <BallotBox x={540} y={1420} s={1.4} />
      {['pubA', 'pubB'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[s12, 'holdUp', 'smiling'], [s12 + 14 + k * 10, 'reachDown', 'smiling']])} at={P(k ? 860 : 220, 1620, 1.0)} f={f} flip={k === 1} />)}
      {Array.from({ length: 6 }, (_, k) => {
        const t = easeInOut(span(f, s12 + 6 + k * 5, s12 + 26 + k * 5))
        if (t <= 0 || t >= 1) return null
        const x0 = k % 2 ? 800 : 280
        return <Ballot key={k} x={lerp(x0, 560, t)} y={lerp(1100, 1180, t) - Math.sin(t * Math.PI) * 260} s={0.5} r={lerp(-20, 0, t)} />
      })}
      <Grade id="a3v-g" tint="#DCEBFF" tintO={0.1} vig={0.4} />
    </Shot>
  }
  if (shot === 'boardroom') {
    // # the boardroom: seven members at the long table; a CEO is welcomed in (hire), then pointed to the door (fire)
    const ceo = walking(f, fire + 4, fire + 40, 760, 1020, 'worried')
    const cam = camAt(f, [[board + 6, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={1300} fill="#7A4A34" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130 - 20} y={200} width={100} height={900} rx={8} fill="#8A5A40" />)}
      <rect x={340} y={240} width={400} height={300} rx={8} fill="#E8C890" /><rect x={360} y={260} width={360} height={260} fill="#9AD6F2" /><Skyline y={520} c={['#C8D8E8', '#B8C8DA']} lit={0} seed={6} h={0.5} o={0.9} />
      <rect x={0} y={1300} width={SW} height={SH - 1300} fill="#5A3828" />
      <BoardTable x={420} y={1380} s={0.72} />
      {/* # the door on the right */}
      <rect x={920} y={760} width={170} height={560} fill="#4A2A1C" /><rect x={936} y={776} width={140} height={530} fill="#6A3E28" /><circle cx={950} cy={1060} r={10} fill="#E8C060" />
      <Cast who="nwB" pose={act(f, [[board + 6, 'idle', 'neutral'], [hire, 'handshake', 'smiling'], [fire, 'point', 'angry']])} at={P(560, 1600, 0.85)} f={f} flip />
      <Cast who="nwA" pose={ceo.pose ?? act(f, [[board + 6, 'idle', 'smiling'], [hire, 'handshake', 'smiling'], [fire, 'shock', 'shocked']])} at={P(ceo.x, 1620, 0.85)} f={f} flip={ceo.flip} />
      <g opacity={on(f, hire - 2, 8) * (1 - on(f, fire + 30, 8))} transform={`translate(${ceo.x} 1660)`}><rect x={-60} y={-24} width={120} height={48} rx={8} fill="#FFFDF6" stroke="#5A3A22" strokeWidth={4} /><text y={16} textAnchor="middle" fill={INK} style={BEBAS(40, 400, 6)}>CEO</text></g>
      <Grade id="a3b-g" tint="#FFB86B" tintO={0.12} vig={0.5} />
    </Shot>
  }
  // # the company bus on a road that forks: MISSION one way, $$$ the other; new owners crowd the driver and turn the wheel
  const turn = easeInOut(span(f, steer - 4, money + 10))
  const cam = camAt(f, [[s13, 540, 1000, 1]], 34)
  return <Shot cam={cam}>
    <Sky id="a3r" top="#8CCEF2" bottom="#FFEAC8" />
    {[[200, 300, 1], [760, 220, 1.3], [980, 420, 0.8]].map(([cx, cy, cs], k) => <g key={k} transform={`translate(${cx} ${cy}) scale(${cs})`}><ellipse cx={0} cy={0} rx={110} ry={46} fill="#FFFFFF" /><ellipse cx={-50} cy={-26} rx={60} ry={40} fill="#FFFFFF" /><ellipse cx={50} cy={-20} rx={50} ry={34} fill="#FFFFFF" /></g>)}
    <path d="M0 900 Q200 760 420 880 Q640 740 860 860 Q980 800 1080 850 L1080 1000 L0 1000 Z" fill="#A8D088" />
    <path d="M0 980 Q300 900 540 950 Q800 900 1080 960 L1080 1100 L0 1100 Z" fill="#8AC07A" />
    {[[70, 1060], [140, 1090], [960, 1070], [1030, 1100], [350, 1020], [720, 1010]].map(([tx, ty], k) => <g key={k}><rect x={tx - 8} y={ty - 20} width={16} height={60} fill="#7A5A3A" /><circle cx={tx} cy={ty - 50} r={44} fill={k % 2 ? '#4FA86A' : '#3E9A5A'} /></g>)}
    <rect x={0} y={1060} width={SW} height={SH - 1060} fill="#7AB06A" />
    {/* # the fork: the road splits up-left (MISSION) and up-right ($$$) */}
    <path d="M200 1920 L460 1100 L500 1100 L880 1920 Z" fill="#6A6A74" />
    <path d="M460 1100 L240 980 L300 970 L500 1100 Z" fill="#7A7A84" /><path d="M500 1100 L860 970 L920 990 L520 1110 Z" fill="#7A7A84" />
    {[1200, 1400, 1640].map((y, k) => <rect key={y} x={470 + k * 14} y={y} width={20 + k * 6} height={90} fill="#F2E6C8" />)}
    <Sign x={200} y={900} text="MISSION" c="#2E9A5A" dir={-1} s={0.9} />
    <Sign x={900} y={900} text="$$$" c="#D9A02A" s={0.9} />
    <g transform={`translate(${lerp(380, 410, turn)} 1500) rotate(${lerp(0, 5, turn)})`}><Bus x={0} y={0} s={1.0} wheel={lerp(0, 120, turn)} /></g>
    {/* # new owners pile in at the front, reaching for the wheel */}
    {['nwA', 'nwB', 'nwC'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[s13, 'idle', 'smug'], [owners + k * 4, 'point', 'smug'], [steer + k * 3, 'pull', 'smug']])} at={P(lerp(1140, 860 + k * 80, on(f, owners + k * 4, 14)), 1690 - k * 10, 0.62)} f={f} flip seed={k + 2} />)}
    <Grade id="a3r-g" tint="#FFE2B0" tintO={0.1} vig={0.4} />
  </Shot>
}

// ============================================================ A4 — the new rules (s14–s16)
const AnRules: React.FC<PieceProps> = ({ f, c }) => {
  const s14 = c('s14'), founders = c('s14:founders'), rewrote = c('s14:rewrote')
  const s15 = c('s15'), seven = c('s15:seven'), none = c('s15:none'), profits = c('s15:profits'), half = c('s15:half'), votes = c('s15:votes')
  const s16 = c('s16'), trust = c('s16:trust'), money16 = c('s16:money'), picks = c('s16:picks'), board = c('s16:board')
  const shot = cut(f, [[s14, 'filing'], [founders, 'rules'], [s15, 'classF'], [none, 'profit'], [half - 10, 'meter'], [s16, 'trust'], [c('s16:people'), 'pockets'], [picks, 'board']])
  if (shot === 'filing') return <Filing f={f} c={c} />
  if (shot === 'pockets') return <Pockets f={f} c={c} />
  // # the founders' night office (shared by the rules and Class F shots)
  const Night = ({ id }: { id: string }) => <g>
    <rect width={SW} height={1340} fill="#3A3054" />
    <rect x={80} y={220} width={920} height={520} rx={8} fill="#2A2440" /><Skyline y={740} c={['#4A3E6A', '#3E345C']} win="#FFD8A0" lit={0.5} seed={8} h={1.2} />
    <rect x={80} y={220} width={920} height={520} rx={8} fill="none" stroke="#5A4E7A" strokeWidth={14} /><path d="M540 220 V740" stroke="#5A4E7A" strokeWidth={10} />
    <circle cx={860} cy={330} r={40} fill="#FFF2D0" />
    <Floor y={1340} a="#6A4A3A" b="#5A3E30" />
    <g transform="translate(540 420)"><path d="M-40 0 L40 0 L60 70 L-60 70 Z" fill="#F2D49A" /><LightPool id={`${id}-lamp`} x={0} y={700} rx={560} ry={460} color="#FFD8A0" o={0.5} /></g>
  </g>
  if (shot === 'rules') {
    // # around a table at night the founders lean over a big COMPANY RULES book; on "rewrote" a pen crosses lines and pages flip
    const cam = camAt(f, [[s14, 540, 1000, 1]], 40)
    const flip = span(f, rewrote, rewrote + 14)
    return <Shot cam={cam}>
      <Night id="a4r" />
      {FOUNDERS.map((who, k) => <Cast key={who} who={who} pose={act(f, [[s14, k % 3 === 0 ? 'think' : 'lookFar', 'thinking'], [founders + k * 2, k === 3 ? 'point' : 'nodA', 'smiling']])} at={P(110 + k * 143, 1450 - Math.abs(k - 3) * 8, 0.78)} f={f} flip={k > 3} seed={k + 1} />)}
      <rect x={60} y={1300} width={960} height={40} rx={10} fill="#8A5A34" /><rect x={80} y={1340} width={920} height={260} fill="#6A4224" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={110 + k * 225} y={1370} width={190} height={200} rx={10} fill="#7A5030" />)}
      <g transform="translate(540 1270)">
        <path d="M-300 0 L0 20 L300 0 L300 -40 L0 -20 L-300 -40 Z" fill="#7A2E2E" />
        <path d="M-290 -40 Q-150 -70 0 -24 L0 -10 Q-150 -50 -290 -26 Z" fill="#FFF8EC" /><path d="M290 -40 Q150 -70 0 -24 L0 -10 Q150 -50 290 -26 Z" fill="#FFF4E2" />
        <text x={-150} y={-58} textAnchor="middle" fill="#7A2E2E" style={BEBAS(30, 400, 4)}>COMPANY RULES</text>
        {[0, 1, 2].map((k) => <g key={k}><rect x={40} y={-60 + k * 0} width={0} height={0} />
          <path d={`M${60 + k * 70} -50 L${110 + k * 70} -44`} stroke="#C8202E" strokeWidth={5} opacity={on(f, rewrote + k * 4, 4)} /></g>)}
        {flip > 0 && flip < 1 && <path d={`M0 -24 Q${150 * Math.cos(flip * Math.PI)} -80 ${290 * Math.cos(flip * Math.PI)} -40`} stroke="#E8DCC8" strokeWidth={6} fill="none" />}
      </g>
      <Grade id="a4r-g" tint="#FFC88A" tintO={0.1} vig={0.55} />
    </Shot>
  }
  if (shot === 'classF') {
    // # the gold CLASS F share rises over the table; seven hands reach up to hold it together
    const up = easeInOut(span(f, s15, seven + 6))
    const cam = camAt(f, [[s15, 540, 1000, 1]], 40)
    return <Shot cam={cam}>
      <Night id="a4f" />
      <rect x={60} y={1300} width={960} height={40} rx={10} fill="#8A5A34" />
      {FOUNDERS.map((who, k) => <Cast key={who} who={who} pose={act(f, [[s15, 'idle', 'smiling'], [seven - 4 + k * 2, 'reachUp', 'smiling']])} at={P(110 + k * 143, 1580 - Math.abs(k - 3) * 10, 0.82)} f={f} flip={k > 3} seed={k + 1} />)}
      <Cert x={540} y={lerp(940, 760, up)} s={0.95} kind="F" glow={on(f, s15 + 6, 10)} />
      <Grade id="a4f-g" tint="#FFD88A" tintO={0.12} vig={0.5} />
    </Shot>
  }
  if (shot === 'profit') {
    // # the profit pipe: coins pour from a COMPANY PROFITS tank into the ordinary shareholders' jars — the gold F share's slot stays shut
    const cam = camAt(f, [[none, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#F2E2C8" /><LightPool id="a4p-l" x={540} y={800} rx={600} ry={600} color="#FFF6DC" o={0.6} />
      {Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={40 + k * 210} y={160} width={160} height={200} rx={8} fill="#FFFFFF" /><rect x={50 + k * 210} y={170} width={140} height={180} fill="#BFE4F2" /><path d={`M${120 + k * 210} 170 V350 M${50 + k * 210} 260 H${190 + k * 210}`} stroke="#FFFFFF" strokeWidth={6} /></g>)}
      {Array.from({ length: 20 }, (_, k) => <circle key={k} cx={30 + k * 54} cy={400} r={6} fill="#D8C4A4" />)}
      {[[90, 600], [990, 600]].map(([gx, gy], k) => <g key={k} transform={`translate(${gx} ${gy})`}><circle r={56} fill="#FFFFFF" stroke="#8A929E" strokeWidth={10} /><path d="M0 0 L30 -28" stroke="#D9473A" strokeWidth={6} strokeLinecap="round" /><circle r={8} fill="#2A2A30" /></g>)}
      <rect x={0} y={1380} width={SW} height={40} fill="#B89A70" />
      <Floor y={1420} a="#C8A07A" b="#B08A64" />
      <g transform="translate(540 420)"><rect x={-220} y={-160} width={440} height={300} rx={30} fill="#F2B83A" stroke="#B8801A" strokeWidth={8} />
        <text y={10} textAnchor="middle" fill="#7A4A10" style={BEBAS(70, 400, 6)}>PROFITS</text></g>
      <path d="M540 560 V720 M200 720 H880 M200 720 V900 M420 720 V900 M660 720 V900 M880 720 V900" stroke="#8A929E" strokeWidth={34} fill="none" strokeLinecap="round" />
      {/* # three ordinary jars fill, one gold box stays empty with a stop plate */}
      {[200, 420, 660].map((jx, k) => <g key={jx} transform={`translate(${jx} 1180)`}>
        <rect x={-90} y={-240} width={180} height={260} rx={30} fill="#DFF2FA" opacity={0.6} stroke="#FFFFFF" strokeWidth={6} />
        {Array.from({ length: Math.floor(easeInOut(span(f, none + k * 3, profits + 30)) * 6) }, (_, n) => <Coin key={n} x={((n % 2) - 0.5) * 50} y={-20 - n * 34} s={0.9} />)}
        <Cert x={0} y={110} s={0.32} kind="A" /></g>)}
      <g transform="translate(880 1180)">
        <rect x={-90} y={-240} width={180} height={260} rx={30} fill="#DFF2FA" opacity={0.5} stroke="#FFFFFF" strokeWidth={6} />
        <g transform="translate(0 -280)"><rect x={-60} y={-30} width={120} height={60} rx={10} fill="#C8202E" /><text y={20} textAnchor="middle" fill="#FFFFFF" style={BEBAS(48, 400, 4)}>NONE</text></g>
        <Cert x={0} y={110} s={0.32} kind="F" glow={0.6} /></g>
      <Cast who="nwC" pose={act(f, [[none - 10, 'measure', 'thinking'], [profits, 'pointUp', 'smiling']])} at={P(80, 1700, 0.72)} f={f} />
      {/* # falling coins in the open pipes */}
      {Array.from({ length: 12 }, (_, k) => {
        const t = span(f, none + (k % 6) * 4, none + 22 + (k % 6) * 4)
        if (t <= 0 || t >= 1) return null
        return <Coin key={k} x={[200, 420, 660][k % 3]} y={lerp(740, 960, t)} s={0.6} />
      })}
      <Grade id="a4p-g" tint="#FFE2B0" tintO={0.08} vig={0.4} />
    </Shot>
  }
  if (shot === 'meter') {
    // # the vote jar: VOTE cards pour in and fill it past the HALF line, the gold F share on its front
    const fill = 0.15 + easeInOut(span(f, half - 10, votes + 6)) * 0.351
    const cam = camAt(f, [[half - 10, 540, 980, 1]], 30)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#DCE8F4" />
      {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={k * 200 - 20} y={160} width={90} height={1320} fill="#E8F0FA" /><rect x={k * 200 - 34} y={140} width={118} height={30} fill="#C8D4E4" /><rect x={k * 200 + 10} y={180} width={10} height={1280} fill="#D4E0EE" /></g>)}
      <rect x={0} y={120} width={SW} height={30} fill="#B8C8DC" />
      <LightPool id="a4m-l" x={540} y={900} rx={600} ry={600} color="#FFFFFF" o={0.6} />
      <Floor y={1480} a="#A8B8CC" b="#98A8BC" />
      <Cast who="fdB" pose={act(f, [[half - 10, 'idle', 'smiling'], [votes, 'celebrate', 'smiling']])} at={P(150, 1640, 0.85)} f={f} />
      <Cast who="fdA" pose={act(f, [[half - 10, 'think', 'thinking'], [votes + 4, 'thumbsUp', 'smiling']])} at={P(930, 1640, 0.85)} f={f} flip />
      <g transform="translate(540 1440)">
        <rect x={-260} y={-1000} width={520} height={1000} rx={60} fill="#FFFFFF" opacity={0.5} stroke="#FFFFFF" strokeWidth={10} />
        <rect x={-240} y={-980 * fill} width={480} height={980 * fill} rx={40} fill="#3A6AB8" opacity={0.85} />
        {Array.from({ length: Math.floor(fill * 18) }, (_, k) => <Ballot key={k} x={-150 + (k % 4) * 100} y={-60 - Math.floor(k / 4) * 110} s={0.55} r={((k * 23) % 30) - 15} />)}
        <path d="M-290 -490 H290" stroke="#D9473A" strokeWidth={8} strokeDasharray="20 14" />
        <g transform="translate(0 -560)"><rect x={-90} y={-36} width={180} height={64} rx={10} fill="#D9473A" /><text y={14} textAnchor="middle" fill="#FFFFFF" style={BEBAS(52, 400, 6)}>HALF</text></g>
        <Cert x={0} y={-240} s={0.6} kind="F" glow={on(f, votes - 4, 8)} />
      </g>
      <Grade id="a4m-g" tint="#DCEBFF" tintO={0.08} vig={0.4} />
    </Shot>
  }
  // # the trust: a round wood-panelled room; trustees turn out empty pockets; the silver CLASS T share on a lectern
  const TrustRoom = ({ id }: { id: string }) => <g>
    <rect width={SW} height={1340} fill="#5A3A2A" />
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140 - 10} y={160} width={120} height={1100} rx={60} fill="#6A4632" />)}
    <path d="M0 160 Q540 -40 1080 160 Z" fill="#4A2E20" />
    <rect x={0} y={1260} width={SW} height={80} fill="#4A2E20" />
    <ellipse cx={540} cy={1640} rx={620} ry={300} fill="#7A2E3A" /><ellipse cx={540} cy={1640} rx={540} ry={250} fill="#8A3A46" />
    <rect x={0} y={1340} width={SW} height={300} fill="#6A4A3A" opacity={0} />
    {/* # portraits on the panels, a brass chandelier, bookshelves left and right */}
    {[[200, 420], [880, 420]].map(([px, py], k) => <g key={k}><rect x={px - 90} y={py - 120} width={180} height={240} rx={6} fill="#C8A04A" /><rect x={px - 74} y={py - 104} width={148} height={208} fill={k ? '#6A8AA8' : '#8A6A5A'} />
      <circle cx={px} cy={py - 30} r={34} fill="#E8C8A8" /><rect x={px - 50} y={py + 10} width={100} height={90} rx={30} fill="#3A3A4A" /></g>)}
    <g transform="translate(540 260)"><path d="M0 -100 V0" stroke="#C8A04A" strokeWidth={6} /><path d="M-160 40 Q0 120 160 40" stroke="#C8A04A" strokeWidth={10} fill="none" />
      {[-160, -80, 0, 80, 160].map((cx) => <g key={cx}><rect x={cx - 6} y={cx === 0 ? 70 : Math.abs(cx) === 80 ? 60 : 30} width={12} height={30} fill="#FFF6DC" /><circle cx={cx} cy={cx === 0 ? 62 : Math.abs(cx) === 80 ? 52 : 22} r={12} fill="#FFE07A" /></g>)}
      <LightPool id={`${id}-ch`} x={0} y={60} rx={300} ry={160} color="#FFE6A0" o={0.5} /></g>
    {[0, 980].map((bx) => <g key={bx}><rect x={bx} y={640} width={100} height={620} fill="#4A2E20" />{[0, 1, 2, 3].map((r) => <g key={r}><rect x={bx + 6} y={760 + r * 140} width={88} height={10} fill="#3A2218" />
      {Array.from({ length: 3 }, (_, k) => <rect key={k} x={bx + 12 + k * 26} y={680 + r * 140 + (k % 2) * 10} width={20} height={80 - (k % 2) * 10} rx={2} fill={['#D97757', '#F2B83A', '#5AC8FF'][(k + r) % 3]} />)}</g>)}</g>)}
    <LightPool id={`${id}-l`} x={540} y={900} rx={520} ry={600} color="#FFE6B0" o={0.45} />
  </g>
  if (shot === 'trust') {
    const cam = camAt(f, [[s16, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <TrustRoom id="a4t" />
      <g transform="translate(540 1300)"><path d="M-80 0 L80 0 L60 -300 L-60 -300 Z" fill="#8A5A3A" /><rect x={-110} y={-340} width={220} height={50} rx={8} fill="#A8704A" /></g>
      <Cert x={540} y={lerp(1180, 900, easeInOut(span(f, s16, trust)))} s={0.7} kind="T" glow={on(f, s16 + 4, 10)} />
      {['trustee', 'tr2', 'tr3'].map((who, k) => {
        const xs = [200, 860, 380][k]
        return <Cast key={who} who={who} pose={act(f, [[s16, 'idle', 'neutral'], [trust + k * 3, 'nodA', 'smiling'], [money16 - 4 + k * 3, 'emptyPockets', 'smiling']])} at={P(xs, 1600, 0.88)} f={f} flip={xs > 540} seed={k + 3} />
      })}
      <Grade id="a4t-g" tint="#FFD8A0" tintO={0.1} vig={0.5} />
    </Shot>
  }
  // # the board table: the T share's silver light switches on four of the seven chairs (most of the board)
  const cam = camAt(f, [[picks, 540, 1000, 1]], 30)
  const lit = [0, 1, 2, 3, 4, 5, 6].map((k) => (k === 0 || k === 2 || k === 4 || k === 6 ? on(f, picks + 2 + k * 3, 6) : 0))
  return <Shot cam={cam}>
    <TrustRoom id="a4b" />
    <Cert x={540} y={620} s={0.6} kind="T" glow={1} />
    {[0, 2, 4, 6].map((k) => <path key={k} d={`M540 720 L${540 + (k - 3) * 130 * 0.9} 1180`} stroke="#E0F0FF" strokeWidth={6} strokeDasharray="12 10" opacity={lit[k] * 0.8} />)}
    <BoardTable x={540} y={1460} s={0.9} lit={lit} />
    <Grade id="a4b-g" tint="#E0F0FF" tintO={0.08} vig={0.5} />
  </Shot>
}

// ============================================================ A5 — the public (s17–s19)
const AnPublic: React.FC<PieceProps> = ({ f, c }) => {
  const s17 = c('s17'), seven = c('s17:seven')
  const s18 = c('s18'), eighty = c('s18:eightythree'), hundred = c('s18:hundred'), trillion = c('s18:trillion')
  const s19 = c('s19'), money = c('s19:money'), stayed = c('s19:stayed'), founders = c('s19:founders')
  const shot = cut(f, [[s17, 'tower'], [s18, 'ticker'], [hundred, 'first'], [trillion - 10, 'skyline'], [s19, 'split']])
  if (shot === 'first') return <FirstTrade f={f} c={c} />
  if (shot === 'tower') {
    // # the ANTHROPIC tower with 100 windows; on "seven" 7 windows light up with waving buyers inside
    const cam = camAt(f, [[s17, 540, 1000, 1]], 40)
    const litIdx = [12, 27, 33, 48, 61, 75, 88]
    return <Shot cam={cam}>
      <Sky id="a5t" top="#6AB8EE" bottom="#FFE6C0" />
      <Skyline y={1340} c={['#E8C0A0', '#D8AC8A']} lit={0.1} seed={12} h={1.1} />
      <rect x={190} y={240} width={700} height={1100} fill="#E8D8C4" stroke="#C8B094" strokeWidth={8} />
      <rect x={160} y={200} width={760} height={60} fill="#D97757" /><text x={540} y={248} textAnchor="middle" fill="#FFFFFF" style={BEBAS(52, 400, 12)}>ANTHROPIC</text>
      {Array.from({ length: 100 }, (_, k) => {
        const col = k % 10, row = Math.floor(k / 10), li = litIdx.indexOf(k), l = li >= 0 ? on(f, seven - 6 + li * 3, 6) : 0
        const wx = 220 + col * 66, wy = 290 + row * 104
        return <g key={k}><rect x={wx} y={wy} width={50} height={80} rx={4} fill={l > 0.5 ? '#FFE07A' : '#8AA4BE'} />
          {l > 0.01 && <g opacity={l}><circle cx={wx + 25} cy={wy + 34} r={12} fill={['#C86A4A', '#4A7AB8', '#E8A23A', '#6A9A5A'][li % 4]} /><rect x={wx + 13} y={wy + 46} width={24} height={30} rx={8} fill={['#C86A4A', '#4A7AB8', '#E8A23A', '#6A9A5A'][li % 4]} /></g>}</g>
      })}
      <rect x={0} y={1340} width={SW} height={SH - 1340} fill="#E8D2B4" />
      <Cast who="pubB" pose={act(f, [[s17, 'lookFar', 'thinking'], [seven, 'point', 'smiling']])} at={P(870, 1640, 0.95)} f={f} flip />
      <Grade id="a5t-g" tint="#FFE2B0" tintO={0.1} vig={0.4} />
    </Shot>
  }
  if (shot === 'ticker') {
    // # the trading screen on the plaza: the price board ticks $83 → $111.50; a buyer pays cash at a kiosk
    const p = f < hundred - 6 ? 83 : lerp(83, 111.5, easeInOut(span(f, hundred - 6, hundred + 10)))
    const cam = camAt(f, [[s18, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <Sky id="a5k" top="#7CC4F2" bottom="#FFE6C8" />
      <Skyline y={1200} c={['#E6B08A', '#D49A74']} lit={0.1} seed={1} />
      <rect x={140} y={300} width={800} height={600} rx={20} fill="#1E1A24" stroke="#4A4250" strokeWidth={14} />
      <text x={540} y={420} textAnchor="middle" fill="#F4EAD8" style={BEBAS(70, 400, 10)}>ANT · PRICE PER SHARE</text>
      <text x={540} y={700} textAnchor="middle" fill={p > 90 ? '#6AF2A8' : '#FFD06A'} style={BEBAS(260)}>{`$${p.toFixed(2)}`}</text>
      <g opacity={on(f, hundred, 8)}><path d="M800 760 L860 680 L920 760 Z" fill="#6AF2A8" /></g>
      <text x={540} y={830} textAnchor="middle" fill="#9AA4B4" style={BEBAS(50, 400, 8)}>{f >= hundred - 6 ? 'FIRST TRADE' : 'IPO PRICE'}</text>
      <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#E8D2B4" />
      <Crowd n={9} x0={60} x1={1020} y={1330} s={0.55} colors={['#C86A4A', '#4A7AB8', '#E8A23A', '#6A9A5A', '#9A5A8A']} o={0.8} />
      {[120, 960].map((tx) => <g key={tx}><circle cx={tx} cy={1110} r={90} fill="#4FA86A" /><rect x={tx - 60} y={1180} width={120} height={70} rx={10} fill="#B87A52" /></g>)}
      {/* # the kiosk */}
      <g transform="translate(300 1560)"><rect x={-150} y={-360} width={300} height={360} rx={16} fill="#D97757" /><rect x={-120} y={-320} width={240} height={140} rx={10} fill="#FFF0DC" />
        <text y={-232} textAnchor="middle" fill="#2E9A5A" style={BEBAS(70, 400, 4)}>BUY ANT</text></g>
      <Cast who="pubA" pose={act(f, [[s18, 'offer', 'smiling'], [eighty + 10, 'receive', 'smiling'], [hundred, 'shock', 'shocked']])} at={P(640, 1620, 1.05)} f={f} flip />
      <g opacity={on(f, s18 + 4, 6) * (1 - on(f, eighty + 10, 8))}><rect x={460} y={1150} width={110} height={56} rx={6} fill="#7AC88A" stroke="#4A9A5A" strokeWidth={4} /><rect x={500} y={1150} width={30} height={56} fill="#F4EAD8" /></g>
      <Grade id="a5k-g" tint="#FFE2B0" tintO={0.1} vig={0.42} />
    </Shot>
  }
  if (shot === 'skyline') {
    // # dawn over the city: the ANTHROPIC tower is among the biggest; a $1 TRILLION+ ribbon wraps it
    const cam = camAt(f, [[trillion - 10, 540, 1000, 1]], 30)
    return <Shot cam={cam}>
      <Sky id="a5s" top="#5A6AB8" bottom="#FFB88A" />
      <circle cx={820} cy={1100} r={150} fill="#FFE07A" opacity={0.8} />
      <Skyline y={1400} c={['#6A5A8A', '#5A4A7A']} win="#FFD8A0" lit={0.4} seed={14} h={1.6} />
      <rect x={400} y={300} width={280} height={1100} fill="#D97757" /><path d="M400 300 L540 160 L680 300 Z" fill="#B85A3E" />
      {Array.from({ length: 20 }, (_, k) => <rect key={k} x={430 + (k % 2) * 120} y={340 + Math.floor(k / 2) * 100} width={100} height={60} rx={4} fill="#FFE6C0" opacity={0.8} />)}
      <g opacity={on(f, trillion - 2, 8)} transform="translate(540 820) rotate(-4)"><path d="M-330 -60 L330 -60 L300 0 L330 60 L-330 60 L-300 0 Z" fill="#2E9A5A" />
        <text y={24} textAnchor="middle" fill="#FFFFFF" style={BEBAS(76, 400, 6)}>$1 TRILLION+</text></g>
      <rect x={0} y={1400} width={SW} height={SH - 1400} fill="#3A2E48" />
      <Grade id="a5s-g" tint="#FFB88A" tintO={0.12} vig={0.45} />
    </Shot>
  }
  // # the split: a buyer's share sends coins into her purse (the money) — but its VOTE card flies off to the founders' vault
  const cam = camAt(f, [[s19, 540, 1000, 1]], 34)
  return <Shot cam={cam}>
    <rect width={SW} height={SH} fill="#F4E2C8" />
    <rect x={0} y={1360} width={SW} height={SH - 1360} fill="#C8A07A" />
    {/* # left: the buyer's home corner; right: the vault door with the F and T shares */}
    <rect x={40} y={300} width={420} height={1060} rx={10} fill="#FFE8C8" /><rect x={80} y={360} width={340} height={300} fill="#9AD6F2" />
    <Plant x={380} y={1360} s={0.8} />
    <g transform="translate(800 820)"><circle r={260} fill="#8A929E" /><circle r={220} fill="#B8C0CA" /><circle r={60} fill="#6A727E" />
      {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={-8} y={-210} width={16} height={60} fill="#6A727E" transform={`rotate(${a})`} />)}
      <Cert x={-70} y={330} s={0.36} kind="F" glow={0.8} /><Cert x={80} y={330} s={0.36} kind="T" glow={0.8} /></g>
    <Cast who="pubB" pose={act(f, [[s19, 'holdUp', 'smiling'], [money, 'celebrate', 'smiling'], [stayed, 'shrug', 'thinking']])} at={P(250, 1640, 1.0)} f={f} />
    <Cert x={250} y={940} s={0.4} kind="A" />
    {Array.from({ length: 6 }, (_, k) => {
      const t = span(f, s19 + 4 + k * 4, s19 + 20 + k * 4)
      if (t <= 0 || t >= 1) return null
      return <Coin key={k} x={250 + Math.sin(k) * 40} y={lerp(1000, 1300, t)} s={0.7} />
    })}
    {(() => { const t = easeInOut(span(f, stayed - 4, founders + 10)); return <Ballot x={lerp(310, 760, t)} y={lerp(900, 1130, t) - Math.sin(t * Math.PI) * 300} s={0.6} r={lerp(0, 20, t)} o={1 - on(f, founders + 10, 8) * 0.5} /> })()}
    <Grade id="a5x-g" tint="#FFE2B0" tintO={0.08} vig={0.42} />
  </Shot>
}

// ============================================================ A6 — not new, but a new reason; the takeaway (s20–s22)
const AnEnd: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), mark = c('s20:mark'), votes = c('s20:votes'), special = c('s20:special')
  const s21 = c('s21'), reason = c('s21:reason'), safety = c('s21:safety'), profit = c('s21:profit')
  const s22 = c('s22'), money = c('s22:money'), not = c('s22:not'), say = c('s22:say')
  const shot = cut(f, [[s20, 'old'], [mark, 'meta'], [s21, 'mission'], [safety, 'reason'], [s22, 'home'], [not, 'hand']])
  if (shot === 'old') return <OldTrick f={f} c={c} />
  if (shot === 'mission') return <Mission f={f} c={c} />
  if (shot === 'hand') return <HandClose f={f} c={c} />
  if (shot === 'meta') {
    // # a keynote stage: Zuckerberg (approved famous drawing) beside a tall stack of gold VOTE cards marked ×10
    const stack = easeInOut(span(f, votes - 8, special + 10))
    const cam = camAt(f, [[s20, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <rect width={SW} height={SH} fill="#2E4A7A" />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={k * 130 - 30} y={0} width={70} height={1400} fill="#35558A" />)}
      <LightPool id="a6m-sp" x={420} y={900} rx={420} ry={600} color="#FFE6B0" o={0.45} />
      <rect x={80} y={260} width={920} height={160} rx={20} fill="#1E3460" /><text x={540} y={370} textAnchor="middle" fill="#9ACCFF" style={BEBAS(90, 400, 16)}>META</text>
      <rect x={0} y={1360} width={SW} height={SH - 1360} fill="#1E2E4E" /><rect x={0} y={1340} width={SW} height={30} fill="#4A6AA8" />
      <Famous who="zuck" mood="calm" x={380} y={1340} s={0.75} />
      <g transform="translate(780 1340)">
        {Array.from({ length: Math.floor(stack * 14) }, (_, k) => <g key={k} transform={`translate(${(k % 2) * 8 - 4} ${-40 - k * 46})`}><rect x={-110} y={-20} width={220} height={40} rx={6} fill={GOLD[1]} stroke={GOLD[2]} strokeWidth={3} /><text y={12} textAnchor="middle" fill="#6A4A10" style={BEBAS(32, 400, 4)}>VOTE ×10</text></g>)}
      </g>
      {[160, 920].map((lx) => <g key={lx}><path d={`M${lx} 0 L${lx - 120} 1340 L${lx + 120} 1340 Z`} fill="#FFFFFF" opacity={0.06} /><rect x={lx - 30} y={0} width={60} height={50} rx={10} fill="#1A2A44" /></g>)}
      <Crowd n={9} x0={20} x1={1060} y={1900} s={0.75} colors={['#14203A', '#18264A', '#101A30']} o={1} />
      <Tag f={f} at={mark} x={380} y={1450} text="ZUCKERBERG" />
      <Grade id="a6m-g" tint="#9ACCFF" tintO={0.08} vig={0.5} />
    </Shot>
  }
  if (shot === 'reason') {
    // # the trust room again: a balance — the green SAFETY weight outweighs a pile of gold coins (profit)
    const tilt = lerp(0.6, -0.8, easeInOut(span(f, safety - 4, profit + 10)))
    const cam = camAt(f, [[s21, 540, 1000, 1]], 34)
    return <Shot cam={cam}>
      <rect width={SW} height={1340} fill="#5A3A2A" />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 140 - 10} y={160} width={120} height={1100} rx={60} fill="#6A4632" />)}
      <rect x={0} y={1260} width={SW} height={SH - 1260} fill="#4A2E20" /><ellipse cx={540} cy={1640} rx={620} ry={260} fill="#7A2E3A" />
      <LightPool id="a6r-l" x={540} y={900} rx={520} ry={600} color="#FFE6B0" o={0.5} />
      <Scale x={540} y={1380} s={1.0} tilt={tilt}
        left={<g opacity={on(f, safety - 6, 8)}><rect x={-100} y={-150} width={200} height={150} rx={16} fill="#2E9A5A" /><text y={-56} textAnchor="middle" fill="#FFFFFF" style={BEBAS(54, 400, 4)}>SAFETY</text></g>}
        right={<g>{[[-50, -36], [0, -36], [50, -36], [-25, -76], [25, -76], [0, -116]].map(([cx, cy], k) => <Coin key={k} x={cx} y={cy} s={0.8} />)}</g>} />
      <Cast who="trustee" pose={act(f, [[s21, 'idle', 'neutral'], [safety, 'point', 'smiling']])} at={P(150, 1640, 0.9)} f={f} />
      <Cast who="tr2" pose={act(f, [[s21, 'armsCrossed', 'neutral'], [profit, 'nodA', 'smiling']])} at={P(940, 1640, 0.9)} f={f} flip />
      <Grade id="a6r-g" tint="#FFD8A0" tintO={0.1} vig={0.5} />
    </Shot>
  }
  // # home: the buyer on her sofa holding her share — coins drop into her jar (the money), the VOTE card floats just out of reach
  const away = easeInOut(span(f, not, say + 16))
  const cam = camAt(f, [[s22, 540, 1000, 1]], 34)
  return <Shot cam={cam}>
    <rect width={SW} height={1340} fill="#F2C8A0" />
    {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={80 + (k % 4) * 280} cy={140 + Math.floor(k / 4) * 300} r={18} fill="#FFFFFF" opacity={0.2} />)}
    <rect x={620} y={240} width={360} height={440} rx={8} fill="#FFFFFF" /><rect x={640} y={260} width={320} height={400} fill="#9AD6F2" /><Skyline y={660} c={['#E8C8B0', '#D8B49A']} lit={0} seed={3} h={0.6} o={0.9} />
    <Rays id="a6h-r" x={640} y={260} angle={-22} len={1300} color="#FFF4D8" o={0.14} />
    <rect x={60} y={260} width={240} height={180} rx={6} fill="#C8A04A" /><rect x={74} y={274} width={212} height={152} fill="#7AB8D8" /><path d="M74 400 Q160 330 230 380 Q260 360 286 380 L286 426 L74 426 Z" fill="#5A9A6A" />
    <rect x={340} y={320} width={140} height={120} rx={6} fill="#C8A04A" /><rect x={352} y={332} width={116} height={96} fill="#F2B88A" /><circle cx={410} cy={370} r={22} fill="#FFE07A" />
    <g transform="translate(70 1340)"><rect x={-8} y={-560} width={16} height={560} fill="#4A4A52" /><path d="M-70 -620 L70 -620 L50 -540 L-50 -540 Z" fill="#F4E0B0" /><LightPool id="a6h-lamp" x={0} y={-500} rx={260} ry={220} color="#FFE6A0" o={0.45} /></g>
    <g transform="translate(300 1780)"><ellipse cx={0} cy={0} rx={70} ry={30} fill="#E8A25A" /><circle cx={58} cy={-22} r={26} fill="#E8A25A" /><path d="M44 -44 l8 -22 l10 20 Z M66 -44 l10 -20 l6 22 Z" fill="#E8A25A" /><path d="M-70 0 q-40 -10 -30 -50" stroke="#E8A25A" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
    <Floor y={1340} a="#C8935E" b="#B07D4C" />
    <ellipse cx={500} cy={1700} rx={440} ry={80} fill="#D97757" opacity={0.6} />
    <rect x={140} y={1020} width={720} height={320} rx={60} fill="#5A8AA8" />
    <Cast who="pubB" pose={act(f, [[s22, { ...getPose('holdUp'), rl: getPose('sit').rl, ll: getPose('sit').ll }, 'smiling'], [not, { ...getPose('reachUp'), rl: getPose('sit').rl, ll: getPose('sit').ll }, 'thinking']])} at={{ x: 440, y: 1450, scale: 1.05 }} f={f} />
    <rect x={110} y={1270} width={780} height={190} rx={40} fill="#6A9AB8" /><rect x={90} y={1130} width={110} height={330} rx={40} fill="#5A8AA8" /><rect x={800} y={1130} width={110} height={330} rx={40} fill="#5A8AA8" />
    {/* # the jar on the side table */}
    <g transform="translate(990 1340)"><rect x={-70} y={-200} width={140} height={30} rx={6} fill="#8A5A34" /><rect x={-50} y={-170} width={100} height={170} fill="#6A4224" />
      <rect x={-50} y={-330} width={100} height={130} rx={20} fill="#DFF2FA" opacity={0.6} stroke="#FFFFFF" strokeWidth={5} />
      {Array.from({ length: Math.floor(easeInOut(span(f, s22 + 6, money + 10)) * 4) }, (_, k) => <Coin key={k} x={0} y={-220 - k * 26} s={0.6} />)}</g>
    <Ballot x={lerp(560, 760, away)} y={lerp(860, 520, away)} s={0.55} r={lerp(0, 18, away)} o={1 - 0.3 * away} />
    <Cert x={560} y={980} s={0.34} kind="A" r={-6} />
    <Grade id="a6h-g" tint="#FFC88A" tintO={0.1} vig={0.42} />
  </Shot>
}

// ============================================================ register
export const AN2 = [
  makePiece('an2-hook', 'Story Short: a morning plaza where buyers tap BUY under a giant ANTHROPIC screen; the screen counts a record $81.3B; a marble vault hall where a gold F share and a silver T share glow behind a NOT FOR SALE rope; coins bounce off them (0¢)', {
    canvas: 'tall', mood: 'light', Component: AnHook,
    beats: [...beat('s1', ['', 'millions', 'buy', 'anthropic', 'claude']), ...beat('s2', ['', 'biggest', 'eightyone', 'billion', 'deal']), ...beat('s3', ['', 'two', 'powerful', 'never', 'sale']), ...beat('s4', ['', 'neither', 'earns', 'cent'])],
    scenes: [
      { at: 's1', name: 'dawn queue', drawn: ['exchange facade with banner', 'long queue in coats', 'breath steam', 'street lamps', 'dawn skyline'] },
      { at: 's1:millions', name: 'subway car', drawn: ['subway car', 'riders on phones', 'BUY bubbles', 'grab poles', 'tunnel windows'] },
      { at: 's1:anthropic', name: 'plaza', drawn: ['giant screen tower', 'city towers', 'lamp banners', 'trees in planters', 'crowd', 'two buyers with phones'] },
      { at: 's2', name: 'opening bell', drawn: ['exchange hall windows', 'flags', 'balcony with bell', 'founders clapping', 'crowd', 'confetti'] },
      { at: 's2:eightyone', name: 'giant screen', drawn: ['screen with counter', 'RECORD ribbon', 'confetti', 'brick tower face'] },
      { at: 's3', name: 'marble vault', drawn: ['marble columns', 'glass case on pedestal', 'gold F share', 'silver T share', 'velvet rope NOT FOR SALE'] },
    ],
    sfx: [['s2:deal', 'chime', 0.4]],
  }),
  makePiece('an2-found', 'Story Short: a 2021 lab lobby calendar; seven founders walk out carrying boxes; they hang an ANTHROPIC sign in a small brick office; Dario Amodei (generic drawing) in an interview chair; a POWER tower races up beside a small SAFETY scaffold; a dusk city lights up with Claude chats; nine month pages and a money stack to $33B+; a server hall with a long POWER BILL', {
    canvas: 'tall', mood: 'light', Component: AnFound,
    beats: [...beat('s5', ['', 'why', '2021']), ...beat('s6', ['', 'seven', 'walked', 'openai', 'started', 'anthropic']), ...beat('s7', ['', 'one', 'dario', 'said', 'racing', 'powerful', 'without', 'safety']),
      ...beat('s8', ['', 'claude', 'off', 'nine', 'year', 'brought', 'thirtythree', 'billion']), ...beat('s9', ['', 'building', 'fortune', 'needed', 'ever'])],
    scenes: [
      { at: 's5', name: 'lab lobby', drawn: ['glass facade', 'OPENAI sign', 'door', 'plants', 'calendar 2021'] },
      { at: 's6:started', name: 'first office', drawn: ['brick wall', 'window with skyline', 'door with ANTHROPIC sign', 'desks with laptops', 'founders unpacking'] },
      { at: 's7', name: 'group photo', drawn: ['framed group photo of seven', 'one circled', 'wood wall', 'plants'] },
      { at: 's7:dario', name: 'interview studio', drawn: ['studio backdrop', 'arm chair', 'studio lights', 'microphone table'] },
      { at: 's7:racing', name: 'construction site', drawn: ['POWER tower', 'cranes', 'SAFETY scaffold', 'sunset skyline'] },
      { at: 's7:without', name: 'safety scaffold', drawn: ['small SAFETY scaffold', 'cones', 'huge tower edge', 'founder carrying a box'] },
      { at: 's8', name: 'dusk city', drawn: ['city towers lighting up', 'apartment window', 'laptop with chat', 'chat bubbles'] },
      { at: 's8:nine', name: 'revenue wall', drawn: ['nine month pages', 'money stack', '$33B+ label', 'wood floor'] },
      { at: 's8:brought', name: 'counting room', drawn: ['bill counters', 'money stack $33B+', 'long table', 'two founders'] },
      { at: 's9:needed', name: 'cost meeting', drawn: ['cost chart rising', '$$$ NEEDED tag', 'table with laptop', 'four founders'] },
      { at: 's9', name: 'server hall', drawn: ['server racks', 'bill printer', 'long receipt', 'two founders'] },
    ],
    sfx: [],
  }),
  makePiece('an2-catch', 'Story Short: founders on the stock exchange steps (ANT banner); a share with a VOTE card tied on; a SHARES booth sending shares with VOTE cards to a queue; buyers dropping VOTE cards into a ballot box; a boardroom that welcomes a CEO then points him to the door; new owners grab the wheel of the ANTHROPIC bus toward $$$ at a fork (MISSION / $$$)', {
    canvas: 'tall', mood: 'light', Component: AnCatch,
    beats: [...beat('s10', ['', 'turned', 'market', 'and', 'catch']), ...beat('s11', ['', 'company', 'sells', 'shares', 'votes']), ...beat('s12', ['', 'vote', 'choose', 'board', 'hire', 'fire', 'boss']), ...beat('s13', ['', 'enough', 'day', 'owners', 'steer', 'money'])],
    scenes: [
      { at: 's10', name: 'stock exchange', drawn: ['columns', 'pediment', 'ANT banner', 'steps', 'founders'] },
      { at: 's10:catch', name: 'share close-up', drawn: ['ordinary share', 'red string', 'VOTE card', 'desk'] },
      { at: 's11', name: 'share booth', drawn: ['SHARES booth', 'queue of buyers', 'flying shares with VOTE cards', 'skyline'] },
      { at: 's12', name: 'polling hall', drawn: ['ballot box', 'two voters', 'VOTE cards flying', 'pillars'] },
      { at: 's12:hire', name: 'boardroom', drawn: ['long board table', 'seven chairs', 'window', 'door', 'CEO'] },
      { at: 's13:steer', name: 'steering wheel', drawn: ['windscreen with road fork', 'MISSION and $$$ signs', 'big steering wheel', 'three suited hands'] },
      { at: 's13', name: 'road fork', drawn: ['ANTHROPIC bus', 'MISSION sign', '$$$ sign', 'new owners', 'hills'] },
    ],
    sfx: [],
  }),
  makePiece('an2-rules', 'Story Short: founders at night around a COMPANY RULES book, crossing lines out; the gold CLASS F share rises and seven hands hold it; a PROFITS tank fills ordinary jars while the F jar stays empty (NONE); a vote jar fills past HALF; a round trust room where trustees turn out empty pockets beside the silver CLASS T share; its light switches on four of seven board chairs', {
    canvas: 'tall', mood: 'dark', Component: AnRules,
    beats: [...beat('s14', ['', 'before', 'sold', 'founders', 'rewrote', 'rules']), ...beat('s15', ['', 'one', 'special', 'seven', 'none', 'profits', 'half', 'votes']), ...beat('s16', ['', 'second', 'trust', 'people', 'money', 'picks', 'board'])],
    scenes: [
      { at: 's14', name: 'filing desk', drawn: ['night window skyline', 'desk lamp', 'unsigned FORM S-1', 'pen', 'mug'] },
      { at: 's14:founders', name: 'night office', drawn: ['night window skyline', 'desk lamp', 'table', 'COMPANY RULES book', 'seven founders'] },
      { at: 's15:none', name: 'profit pipes', drawn: ['PROFITS tank', 'pipes', 'coin jars', 'empty F jar with NONE plate'] },
      { at: 's15:half', name: 'vote jar', drawn: ['tall vote jar', 'VOTE cards', 'HALF line', 'gold F share'] },
      { at: 's16', name: 'trust room', drawn: ['wood panels', 'round rug', 'lectern', 'silver T share', 'trustees'] },
      { at: 's16:people', name: 'empty pockets', drawn: ['three trustees turning out pockets', 'wood panels', 'NO STAKE sign', 'moth'] },
      { at: 's16:picks', name: 'trust board', drawn: ['board table', 'seven chairs', 'four lit chairs', 'T share light beams'] },
    ],
    sfx: [['s15:half', 'ding', 0.35]],
  }),
  makePiece('an2-public', 'Story Short: an ANTHROPIC tower with 100 windows where 7 light up with buyers; a price board ticking $83 → $111.50 while a buyer pays at a BUY ANT kiosk; a dawn skyline with the tower and a $1 TRILLION+ ribbon; a buyer catching coins from her share while its VOTE card flies off into the vault with the F and T shares', {
    canvas: 'tall', mood: 'light', Component: AnPublic,
    beats: [...beat('s17', ['', 'public', 'bought', 'seven', 'company']), ...beat('s18', ['', 'paid', 'eightythree', 'hundred', 'trade', 'company', 'trillion']), ...beat('s19', ['', 'got', 'money', 'votes', 'stayed', 'founders'])],
    scenes: [
      { at: 's17', name: 'hundred windows', drawn: ['ANTHROPIC tower', '100 windows', '7 lit windows with buyers', 'skyline', 'pointing buyer'] },
      { at: 's18', name: 'price board', drawn: ['price screen', 'BUY ANT kiosk', 'buyer paying', 'skyline'] },
      { at: 's18:hundred', name: 'first trade floor', drawn: ['price board $111.50', 'trading desks', 'cheering traders', 'paper confetti'] },
      { at: 's18:trillion', name: 'dawn skyline', drawn: ['sunrise', 'city towers', 'ANTHROPIC tower', '$1 TRILLION+ ribbon'] },
      { at: 's19', name: 'money and votes', drawn: ['buyer corner with window', 'coins', 'vault door', 'F and T shares', 'flying VOTE card'] },
    ],
    sfx: [],
  }),
  makePiece('an2-end', 'Story Short: a META keynote stage with Zuckerberg (approved drawing) beside a rising stack of VOTE ×10 cards; the trust room balance where SAFETY outweighs a pile of coins; the buyer at home on her sofa, coins dropping into her jar while the VOTE card floats out of reach', {
    canvas: 'tall', mood: 'light', Component: AnEnd,
    beats: [...beat('s20', ['', 'trick', 'new', 'mark', 'holds', 'votes', 'meta', 'special']), ...beat('s21', ['', 'reason', 'anthropic', 'trust', 'safety', 'profit']), ...beat('s22', ['', 'buy', 'share', 'money', 'not', 'always', 'say'])],
    scenes: [
      { at: 's20', name: 'museum certificate', drawn: ['framed CLASS B share', 'museum spotlight', 'rope barrier', 'visitor'] },
      { at: 's20:mark', name: 'meta stage', drawn: ['META screen', 'stage lights', 'Zuckerberg', 'stack of VOTE x10 cards'] },
      { at: 's21', name: 'mission wall', drawn: ['OUR MISSION board', 'SAFETY FIRST banner', 'four founders', 'plants', 'wood floor'] },
      { at: 's21:safety', name: 'trust balance', drawn: ['wood panels', 'balance scale', 'SAFETY weight', 'coins', 'two trustees'] },
      { at: 's22:not', name: 'hand close-up', drawn: ['hand holding a share', 'coin on the share', 'VOTE card drifting away', 'window'] },
      { at: 's22', name: 'living room', drawn: ['sofa', 'window', 'coin jar on side table', 'floating VOTE card', 'rug'] },
    ],
    sfx: [],
  }),
]
