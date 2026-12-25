// ============================================================ 3) THE ENGINE STILL RUNS (s10–s15)
// UPDATE 2026-11-23: ids shifted +1; s12 is now "Its sales are double what they were a year ago." ($57B -> $116B sign, 2× badge, no SOLD OUT);
// s13 is now "...use Nvidia's free tool, called CUDA, to write their code, and that code is built to run on Nvidia chips."
// s9 "Now you're thinking: with all that going on, will people stop buying Nvidia chips?"
// s10 "Here's the part most people miss. The business itself hasn't changed."
// s11 "In the three months to July, Nvidia sold about $96 billion worth of products, and buyers still wanted more chips than it could make."
// s12 "About six million programmers write code for its free software, called CUDA, which runs on Nvidia chips."
// s13 "Switching to a rival can mean rewriting much of that code, so most customers have little reason to leave in a hurry."
// s14 "And its next chips are already planned through 2028."
// A) The dock at night: you on the pier, a thought bubble: a chip with a worried ?.
// B) Cutaway: inside the hull, the big green engine pumps its pistons around a glowing chip core; the gauge stays at FULL.
// C) The dock again: a crane swings crates of chips onto the ship; a $96B sign counts up; buyers queue on the pier with
//    order slips; the crate pile empties and a red SOLD OUT stamp lands.
// D) The deck becomes rows of tiny programmers at glowing laptops; </> sparks rise and forge a giant green anchor: CUDA (FREE tag).
// E) A grey RIVAL ship pulls alongside; a programmer on the gangplank tries to carry the code across, the stack grows
//    taller and taller, he wobbles and walks back.
// F) The navigator's chart: chip pins light up along the route — 2026, 2027, 2028.
import React from 'react'
import { easeInOut, lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person, hand, win, type Beat } from '../shorts/hooks1117'
import { Prop } from '../shorts/tall'
import { BRASS, BRASSD, Chip, CREAM, FrontSea, HULL, HULL2, INK, NightSea, NV, NVD, NVL, RED, Ship, TXT, WARM, WOOD, WOODD } from './kit'

// # the pier: planks in front of the water
const Pier: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={0} y={y} width={1080} height={1920 - y} fill={WOODD} />
    <rect x={0} y={y} width={1080} height={26} fill={WOOD} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M0 ${y + 60 + k * 50} H1080`} stroke="#3A2210" strokeWidth={4} />)}
    {[90, 990].map((px) => <rect key={px} x={px - 16} y={y - 70} width={32} height={96} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} />)}
  </g>
)
// # a chip crate
const Crate: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-34} width={100} height={68} rx={5} fill={NV} stroke={INK} strokeWidth={5} />
    {[-30, -10, 10, 30].map((d) => <path key={d} d={`M${d} -28 V28`} stroke={NVD} strokeWidth={3} opacity={0.6} />)}
    <rect x={-12} y={-12} width={24} height={24} rx={3} fill={NVD} stroke={NVL} strokeWidth={3} />
  </g>
)
// # a tiny programmer at a glowing laptop (seen from behind-ish)
const Coder: React.FC<{ x: number; y: number; s?: number; k: number; f: number; glow: number }> = ({ x, y, s = 1, k, f, glow }) => {
  const hoodie = ['#AFC0D4', '#FF8A7A', '#FFD36B', '#C9A4FF', '#7FE3D6'][k % 5]
  return (
    <g transform={`translate(${x} ${y + (Math.sin(0 / 6 + k) > 0.6 ? -2 : 0)}) scale(${s})`}>
      <path d="M-30 0 Q-32 -46 0 -50 Q32 -46 30 0 Z" fill={hoodie} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-66} r={20} fill="#C98E66" stroke={INK} strokeWidth={4} /><path d="M-20 -70 Q0 -96 20 -70 Q10 -80 -20 -70 Z" fill="#1A1410" />
      <path d="M-36 -6 L36 -6 L30 -34 L-30 -34 Z" fill="#3A4452" stroke={INK} strokeWidth={4} />
      <rect x={-26} y={-32} width={52} height={22} rx={3} fill={NVL} opacity={0.35 + 0.65 * glow} />
    </g>
  )
}
// # a big ship's anchor
const Anchor: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cy={-20} r={200} fill={NVL} opacity={0.2 * glow} />}
    <circle cx={0} cy={-170} r={34} fill="none" stroke={NV} strokeWidth={18} />
    <rect x={-20} y={-140} width={40} height={250} rx={10} fill={NV} stroke={NVD} strokeWidth={5} />
    <rect x={-90} y={-110} width={180} height={30} rx={12} fill={NV} stroke={NVD} strokeWidth={5} />
    <path d="M-150 30 Q-140 140 0 150 Q140 140 150 30 L120 40 Q100 110 0 116 Q-100 110 -120 40 Z" fill={NV} stroke={NVD} strokeWidth={5} />
    <path d="M-150 30 L-170 -10 L-120 10 Z M150 30 L170 -10 L120 10 Z" fill={NV} stroke={NVD} strokeWidth={5} />
    <text x={0} y={60} textAnchor="middle" fill={INK} style={TXT(56, 2)} transform="rotate(-90 0 40)">CUDA</text>
  </g>
)

const NvEngine: React.FC<PieceProps> = ({ f, c, from }) => {
  const thinking = c('s10:thinking'), going = c('s10:going'), people = c('s10:people'), stop = c('s10:stop'), chips9 = c('s10:chips')
  const s10 = c('s11'), miss = c('s11:miss'), business = c('s11:business'), changed = c('s11:changed')
  const s11 = c('s12'), sold = c('s12:sales'), ninetysix = c('s12:double'), products = c('s12:year'), buyers = c('s12:sales'), wanted = c('s12:double'), more = c('s12:year')
  const s12 = c('s13'), six = c('s13:six'), programmers = c('s13:programmers'), code = c('s13:code'), free = c('s13:free'), cuda = c('s13:cuda'), runs = c('s13:run')
  const s13 = c('s14'), rival = c('s14:rival'), rewriting = c('s14:rewriting'), customers = c('s14:customers'), leave = c('s14:leave')
  const s14 = c('s15'), next = c('s15:next'), planned = c('s15:planned'), twentyeight = c('s15:twentyeight')
  const A = win(f, from - 10, business - 2, 8), B = win(f, business - 10, s11 - 2, 8), C = win(f, s11 - 10, s12 - 2, 8)
  const D = win(f, s12 - 10, s13 - 2, 8), E = win(f, s13 - 10, s14 - 2, 8), F = on(f, s14 - 10, 8)
  // # A: you think
  const you: Beat[] = [[from - 10, 'idle', 'neutral'], [thinking, 'think', 'thinking'], [going, 'shrug', 'worried'], [people, 'point', 'thinking'], [stop, 'scratchHead', 'worried']]
  // # C: crane cycle + counter + queue
  const sixty = Math.round(lerp(57, 116, easeInOut(span(f, ninetysix - 6, ninetysix + 16)))) // # Q3 a year ago ~$57B -> $116B now (f_q3: +103%)
  const pile = Math.max(0, 6 - Math.floor(Math.max(0, f - sold) / 14))
  const swing = Math.sin(Math.max(0, f - s11) / 10) * 0.5 + 0.5
  const queue = [['buyer', 120], ['guest', 260], ['roomie', 400], ['guest2', 540]] as const
  // # D: coders and sparks
  const crowd = on(f, s12 - 14, 6), anchor = on(f, cuda - 6, 14)
  // # E: the code stack grows, the programmer turns back
  const stack = Math.round(lerp(2, 11, easeInOut(span(f, rewriting - 4, rewriting + 30))))
  const back = easeInOut(span(f, leave - 6, leave + 30))
  const coderB: Beat[] = [[s13 - 10, 'carry', 'smiling'], [rewriting + 10, 'carry', 'worried', 'weighB', 8], [customers, 'carry', 'shocked'], [leave - 6, 'walkA', 'smiling', 'walkB', 10]]
  const cX = lerp(470, 560, back)
  const hp = hand(f, coderB, cX, 965, 0.5, back > 0.5)
  return (
    <g>
      {/* ------------------------------------------------ A) the dock: will people stop buying? */}
      {A > 0.001 && <g opacity={A}>
        <NightSea id="nve" f={f} hz={860} />
        <Ship x={660} y={1000} s={0.5} f={f} />
        <FrontSea id="nve" f={f} y={1040} />
        <Pier y={1150} />
        <Person f={f} who="investorF" beats={you} x={200} y={1260} s={0.8} />
        <g opacity={on(f, thinking, 10)} transform={`translate(380 600) scale(${pop(f, thinking)})`}>
          {[[-150, 250, 14], [-120, 205, 22]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill={CREAM} stroke={INK} strokeWidth={4} />)}
          <ellipse cx={0} cy={0} rx={190} ry={150} fill={CREAM} stroke={INK} strokeWidth={6} />
          <Chip x={-40} y={0} s={0.9} />
          {/* # on "people": tiny buyers walk away from the chip */}
          {[0, 1].map((k) => <g key={k} opacity={on(f, people + k * 4, 6)} transform={`translate(${lerp(10, 60, on(f, people + k * 4, 30)) + k * 34} ${60 + k * 4})`}><circle cy={-30} r={11} fill={INK} /><path d="M-12 0 L-8 -18 L8 -18 L12 0 Z" fill={INK} /></g>)}
          <g opacity={on(f, stop, 6)}><text x={90} y={40} textAnchor="middle" fill={RED} style={TXT(150)}>?</text></g>
        </g>
      </g>}
      {/* ------------------------------------------------ B) the engine room cutaway */}
      {B > 0.001 && <g opacity={B}>
        <rect x={0} y={0} width={1080} height={1920} fill="#0A1A14" />
        {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={60 + k * 90} cy={420} r={10} fill={BRASSD} />)}
        <rect x={40} y={400} width={1000} height={880} rx={30} fill={HULL} stroke={INK} strokeWidth={8} />
        {[0, 1, 2].map((k) => <path key={k} d={`M80 ${520 + k * 260} H1000`} stroke={HULL2} strokeWidth={6} />)}
        {/* # pipes */}
        <path d="M120 1220 V560 H340 M960 1220 V560 H740" stroke={BRASS} strokeWidth={22} fill="none" strokeLinejoin="round" />
        {/* # the engine block with three pumping pistons */}
        <rect x={240} y={820} width={600} height={360} rx={24} fill="#2E4A2A" stroke={INK} strokeWidth={8} />
        {[0, 1, 2].map((k) => {
          const up = Math.sin(0 / 4 + k * 2.1) * 60
          return <g key={k}><rect x={300 + k * 180} y={560} width={120} height={270} rx={12} fill="#3A3F48" stroke={INK} strokeWidth={6} />
            <rect x={318 + k * 180} y={640 + up} width={84} height={120} rx={8} fill={BRASS} stroke={BRASSD} strokeWidth={5} />
            <path d={`M360 ${1000} L${360 + k * 180} ${760 + up}`} stroke={BRASSD} strokeWidth={10} /></g>
        })}
        <Chip x={540} y={1010} s={1} glow={0.8 + 0.2 * Math.sin(0 / 3)} />
        {/* # the gauge: needle holds at FULL */}
        <g transform="translate(540 1140) scale(0.001)" />
        <g transform={`translate(880 640) scale(${pop(f, changed - 4)})`} opacity={on(f, changed - 4, 8)}>
          <circle r={84} fill={CREAM} stroke={BRASS} strokeWidth={12} />
          <path d="M-60 20 A64 64 0 0 1 60 20" stroke={NV} strokeWidth={14} fill="none" />
          <path d={`M0 0 L${Math.cos(-0.35 + Math.sin(0 / 9) * 0.04) * 58} ${-Math.abs(Math.sin(-0.35 + Math.sin(0 / 9) * 0.04)) * 58 - 6}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <circle r={10} fill={INK} /><text y={56} textAnchor="middle" fill={NVD} style={TXT(34, 2)}>FULL</text>
        </g>
      </g>}
      {/* ------------------------------------------------ C) loading the cargo */}
      {C > 0.001 && <g opacity={C}>
        <NightSea id="nvc" f={f} hz={760} moonX={230} moonY={440} />
        <Ship x={640} y={900} s={0.55} f={f} crates={Math.min(1, 0.4 + (6 - pile) * 0.1)} />
        <FrontSea id="nvc" f={f} y={950} />
        <Pier y={1020} />
        {/* # the crane on the pier, swinging a crate from the pile to the ship */}
        <g>
          <rect x={110} y={560} width={40} height={470} fill={RED} stroke={INK} strokeWidth={5} />
          <path d="M130 580 L640 520" stroke={RED} strokeWidth={22} strokeLinecap="round" />
          <path d="M130 580 L640 520" stroke={INK} strokeWidth={4} strokeDasharray="20 20" />
          {(() => { const hx = lerp(240, 560, swing), hy = lerp(560, 524, (hx - 130) / 510); const cy = lerp(940, 760, Math.abs(Math.cos(Math.max(0, f - s11) / 10)))
            return <g><path d={`M${hx} ${hy} L${hx} ${cy - 40}`} stroke={INK} strokeWidth={4} /><Crate x={hx} y={cy} s={0.8} /></g> })()}
        </g>
        {/* # the crate pile on the pier empties */}
        {Array.from({ length: pile }, (_, k) => <Crate key={k} x={250 + (k % 3) * 84} y={1000 - Math.floor(k / 3) * 58} s={0.8} />)}
        <g opacity={on(f, ninetysix + 10, 6)} transform={`translate(980 560) rotate(-8) scale(${pop(f, ninetysix + 10)})`}>
          <circle r={70} fill={NVL} stroke={INK} strokeWidth={6} />
          <text y={26} textAnchor="middle" fill={INK} style={TXT(80, 2)}>2×</text>
        </g>
        {/* # the "a year ago" / "now" tag under the sign */}
        <g opacity={on(f, sold - 4, 8)} transform="translate(760 560)">
          <rect x={-110} y={-24} width={220} height={48} rx={10} fill={CREAM} stroke={INK} strokeWidth={4} />
          <text y={14} textAnchor="middle" fill={INK} style={TXT(36, 3)}>{f >= ninetysix + 8 ? 'NOW' : 'A YEAR AGO'}</text>
        </g>
        {/* # the sales sign over the pier */}
        <g opacity={on(f, sold - 4, 8)} transform={`translate(760 450) scale(${1 + 0.08 * (on(f, products, 4) - on(f, products + 6, 8))})`}>
          {f >= products && <rect x={-186} y={-86} width={372} height={172} rx={22} fill="none" stroke={NVL} strokeWidth={4} opacity={1 - on(f, products + 4, 14)} />}
          <rect x={-170} y={-70} width={340} height={140} rx={16} fill={INK} stroke={NVL} strokeWidth={6} />
          <text y={38} textAnchor="middle" fill={NVL} style={TXT(110, 2)}>{`$${sixty}B`}</text>
        </g>
        {/* # buyers queue with order slips */}
        {queue.map(([who, x], k) => {
          const o = on(f, buyers - 4 + k * 5, 8)
          const bb: Beat[] = [[buyers + k * 5, 'holdUp', 'smiling'], [wanted + k * 2, 'point', 'smiling'], [more + k * 3, 'waveA', 'smiling', 'waveB', 12]]
          const p = hand(f, bb, x, 1270, 0.5)
          return o > 0.001 ? <g key={who} opacity={o}><Person f={f} who={who} beats={bb} x={x} y={1270} s={0.5} />
            <g transform={`translate(${p.x} ${p.y - 26})`}><rect x={-24} y={-32} width={48} height={60} rx={4} fill={CREAM} stroke={INK} strokeWidth={3} /><path d="M-14 -16 h28 M-14 -2 h28 M-14 12 h18" stroke={INK} strokeWidth={3} /></g></g> : null
        })}
      </g>}
      {/* ------------------------------------------------ D) six million programmers forge the CUDA anchor */}
      {D > 0.001 && <g opacity={D}>
        <NightSea id="nvd" f={f} hz={700} moonX={190} moonY={460} />
        {/* # stepped deck rows */}
        {[0, 1, 2, 3].map((r) => <rect key={r} x={60 + r * 10} y={780 + r * 120} width={960 - r * 20} height={120} fill={r % 2 ? '#1F2D25' : HULL} stroke={INK} strokeWidth={3} />)}
        <path d="M40 1260 L1040 1260 L1000 1360 L80 1360 Z" fill={HULL} stroke={INK} strokeWidth={6} /><rect x={44} y={1266} width={992} height={20} fill={NV} />
        {Array.from({ length: 4 * 6 }, (_, k) => {
          const r = Math.floor(k / 6), col = k % 6
          const o = on(f, s12 - 14 + (k % 9), 6) * crowd
          return o > 0.001 ? <g key={k} opacity={o}><Coder x={150 + col * 145 + (r % 2) * 40} y={890 + r * 120} s={0.95 + r * 0.06} k={k} f={f} glow={on(f, runs, 10)} /></g> : null
        })}
        {/* # </> sparks rise from the laptops into the anchor */}
        {Array.from({ length: 14 }, (_, k) => {
          const at = code + k * 3, t = easeInOut(span(f, at, at + 24))
          if (t <= 0 || t >= 1) return null
          const sx = 150 + (k * 61) % 760, sy = 860 + (k % 4) * 120
          return <text key={k} x={lerp(sx, 540, t)} y={lerp(sy, 600, t)} textAnchor="middle" fill={NVL} opacity={1 - t * 0.6} style={TXT(44)}>{'</>'}</text>
        })}
        <g opacity={anchor} transform={`translate(540 ${lerp(420, 590, anchor)})`}><Anchor x={0} y={0} s={0.85} glow={on(f, runs, 10)} /></g>
        <g opacity={on(f, free, 6)} transform={`translate(700 470) rotate(10) scale(${pop(f, free)})`}>
          <path d="M-70 -34 L50 -34 L84 0 L50 34 L-70 34 Z" fill={WARM} stroke={INK} strokeWidth={5} /><circle cx={52} cy={0} r={8} fill={INK} />
          <text x={-12} y={16} textAnchor="middle" fill={INK} style={TXT(46, 2)}>FREE</text>
        </g>
      </g>}
      {/* ------------------------------------------------ E) switching to a rival: rewrite all that code */}
      {E > 0.001 && <g opacity={E}>
        <NightSea id="nvr" f={f} hz={760} />
        <g transform={`translate(${lerp(-320, 0, easeInOut(span(f, s13 - 10, rival + 10)))} 0)`}><Ship x={220} y={1010} s={0.42} f={f} tone="rival" /></g>
        <Ship x={750} y={1010} s={0.42} f={f} />
        {/* # the CUDA anchor chain holds the Nvidia ship */}
        <path d={`M920 1000 Q940 1100 ${900 + Math.sin(0 / 12) * 6} 1240`} stroke={NV} strokeWidth={8} strokeDasharray="14 8" fill="none" />
        <FrontSea id="nvr" f={f} y={1040} />
        <rect x={400} y={962} width={190} height={14} rx={4} fill={WOOD} stroke={INK} strokeWidth={3} opacity={on(f, rival, 10)} />
        <g opacity={on(f, rival, 10)}>
          <Person f={f} who="coder" beats={coderB} x={cX} y={965} s={0.5} flip={back > 0.5} />
          {/* # the stack of code to rewrite grows taller */}
          {Array.from({ length: stack }, (_, k) => <g key={k} transform={`translate(${hp.x + Math.sin(0 / 5 + k * 0.4) * k * 0.9} ${hp.y - 20 - k * 30})`}>
            <rect x={-46} y={-14} width={92} height={28} rx={3} fill={CREAM} stroke={INK} strokeWidth={3} /><text y={8} textAnchor="middle" fill={NVD} style={TXT(20)}>{'</>'}</text></g>)}
        </g>
      </g>}
      {/* ------------------------------------------------ F) the plan: next chips pinned to 2028 */}
      {F > 0.001 && <g opacity={F}>
        <rect x={0} y={0} width={1080} height={1920} fill="#1A120A" />
        <rect x={50} y={390} width={900} height={880} rx={22} fill="#E9D7A8" stroke="#8A6A34" strokeWidth={10} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={500} cy={850} rx={200 + k * 110} ry={130 + k * 80} fill="none" stroke="#C8AE72" strokeWidth={3} />)}
        <path d="M160 1150 Q300 1000 420 960 T700 760 T860 520" stroke="#B0412E" strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" fill="none" />
        {[[300, 1010, '2026', next], [600, 840, '2027', planned], [840, 560, '2028', twentyeight]].map(([x, y, yr, at], k) => (
          <g key={k} opacity={on(f, (at as number) - 4, 8)} transform={`translate(${x} ${y}) scale(${pop(f, (at as number) - 4)})`}>
            <Chip x={0} y={-60} s={0.6} glow={1} />
            <rect x={-70} y={10} width={140} height={60} rx={10} fill={INK} /><text y={56} textAnchor="middle" fill={NVL} style={TXT(50, 2)}>{yr as string}</text>
          </g>))}
      </g>}
      <Headline f={f} y={300} lines={[[from, 'WILL BUYERS LEAVE?', CREAM, 110], [miss, 'MOST PEOPLE MISS THIS', WARM, 100], [business, 'THE BUSINESS HASN\'T CHANGED', NVL, 84],
        [s11, 'SALES DOUBLED IN A YEAR', NVL, 96], [s12, '6 MILLION PROGRAMMERS', CREAM, 96], [cuda, 'CUDA KEEPS THEM', NVL, 104],
        [s13, 'SWITCHING = REWRITING', CREAM, 100], [leave, 'LITTLE REASON TO LEAVE', NVL, 92], [s14, 'NEXT CHIPS PLANNED TO 2028', CREAM, 86]]} />
      {void chips9}{void RED}{void programmers}{void BRASS}{void Prop}
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const NV_ENGINE = makePiece('nv2-engine', 'Short: you on a night pier beside the docked green NVIDIA ship with a thought bubble — a chip and a red ? (WILL BUYERS LEAVE?); a cutaway of the engine room, three brass pistons pumping around a glowing chip core, gauge at FULL (THE BUSINESS HASN\'T CHANGED); a red crane swings chip crates onto the ship under a sales sign that counts from $57B (A YEAR AGO) to $116B (NOW) with a green 2× badge while four buyers queue with order slips; rows of tiny programmers at glowing laptops send </> sparks up into a giant green CUDA anchor with a FREE tag; a grey RIVAL ship pulls alongside, a programmer on the gangplank carries a code stack that grows taller until he wobbles and walks back; the chart with chip pins lighting 2026, 2027, 2028', {
  canvas: 'tall', mood: 'dark', Component: NvEngine,
  scenes: [
    { at: 's10', name: 'night dock', drawn: ['investor on the pier', 'docked NVIDIA ship', 'thought bubble with chip', 'moonlit sea'] },
    { at: 's11:business', name: 'engine room', drawn: ['hull cutaway', 'brass pistons', 'glowing chip core', 'FULL gauge', 'pipes'] },
    { at: 's12', name: 'loading pier', drawn: ['red crane', 'chip crates', 'sales sign $57B to $116B', 'queue of buyers', 'ship'] },
    { at: 's13', name: 'programmer deck', drawn: ['rows of programmers at laptops', 'code sparks', 'CUDA anchor', 'FREE tag'] },
    { at: 's14', name: 'rival ship', drawn: ['grey rival ship', 'NVIDIA ship', 'gangplank', 'programmer with code stack', 'anchor chain'] },
    { at: 's15', name: 'route chart', drawn: ['parchment chart', 'dotted route', 'chip pins 2026 2027 2028'] },
  ],
  beats: [...beat('s10', ['', 'thinking', 'going', 'people', 'stop', 'chips']), ...beat('s11', ['', 'miss', 'business', 'changed']), ...beat('s12', ['', 'sales', 'double', 'year']),
    ...beat('s13', ['', 'six', 'programmers', 'code', 'free', 'cuda', 'run']), ...beat('s14', ['', 'rival', 'rewriting', 'customers', 'leave']), ...beat('s15', ['', 'next', 'planned', 'twentyeight'])],
  sfx: [['s10:stop', 'ding', 0.3], ['s11:business', 'thump', 0.4], ['s12:double', 'cash', 0.5], ['s13:cuda', 'chime', 0.4], ['s14:rewriting', 'swish', 0.3], ['s15:twentyeight', 'pop', 0.4]] })
