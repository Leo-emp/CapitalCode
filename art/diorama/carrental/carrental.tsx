// ============================================================
// SHORT — "Why Car Rental Companies Push Insurance at the Counter"
// (2026-11-18)
// Own world: an airport car-hire hall — cool concrete grey, a big
// arrivals window with a plane, safety-orange signs, a long rental desk.
// Visual hook (r100/r110): frame 0 = you drag a suitcase to the desk; on
// "everything" a giant red WARNING sign slams down over the desk and a
// FEAR meter shoots up.
// Story (r118): the excess (a dented car + "YOU PAY £___") → Which? 2024
// undercover in Spain → one week: desk £177 vs broker £38 vs insurer £23
// (three price columns) → trick 1 timing (queue behind you, keys) →
// trick 2 fear (false "no protection" bubble with a ✗ BASIC COVER
// INCLUDED stamp; €760 scratch vs ≈ €250 repair) → trick 3 commission
// (coins to the agent; 95% quote) → deposit up to 30 days → 1 in 6 felt
// pressure → twist: upselling legal, misleading/aggressive selling not
// (UK) → payoff: your own cover; fear meter drops.
// Sourced: Which? 6 Aug 2024; Autoblog 2014.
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
const G0 = '#DDE3EA', G1 = '#AEB8C4', INK = '#1F2A36', ORANGE = '#FF8A1F', RED = '#E5484D', WHITE = '#FFFFFF', GREEN = '#2FB58E', BLUE = '#3A6EA5', DESK = '#3B4A5C'

// ------------------------------------------------------------ the world
const Hall: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* # arrivals window with a plane drifting past */}
    <rect x={80} y={420} width={840} height={260} rx={10} fill="#CFE8FF" stroke={WHITE} strokeWidth={10} />
    {[0, 1, 2].map((k) => <rect key={k} x={80 + k * 280} y={420} width={8} height={260} fill={WHITE} />)}
    <g transform={`translate(${(f * 2) % 1200 - 200} 520)`} opacity={0.8}><path d="M-90 0 Q-90 -16 -60 -16 H70 Q100 -16 104 0 Q100 14 70 14 H-60 Q-90 14 -90 0 Z" fill={WHITE} /><path d="M-10 0 L30 -50 L46 -50 L26 0 Z" fill={WHITE} /></g>
    <rect x={0} y={1180} width={W} height={120} fill="#8E99A6" />
  </g>
)
const Desk: React.FC<{ x?: number; y?: number; o?: number }> = ({ x = 640, y = 1000, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-280} y={-20} width={560} height={200} rx={12} fill={DESK} />
    <rect x={-280} y={-40} width={560} height={30} rx={8} fill={ORANGE} />
    <text y={100} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 8 }}>CAR HIRE</text>
  </g>
)
// # the agent behind the desk (drawn, not a rig character, so the desk can sit in front naturally)
const Agent: React.FC<{ f: number; x?: number; y?: number; lean?: number }> = ({ f, x = 760, y = 980, lean = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${-6 * lean})`}>
    <rect x={-60} y={-200} width={120} height={200} rx={40} fill={ORANGE} />
    <circle cy={-250} r={50} fill="#C68A5E" /><path d="M-50 -262 Q0 -320 50 -262" fill={INK} />
    <circle cx={-16} cy={-252} r={5} fill={INK} /><circle cx={16} cy={-252} r={5} fill={INK} />
    <path d={lean > 0.5 ? 'M-14 -228 Q0 -220 14 -228' : 'M-14 -226 Q0 -216 14 -226'} stroke={INK} strokeWidth={4} fill="none" />
    <path d={`M-60 -160 L${-130 - 20 * Math.sin(f / 6) * lean} ${-120}`} stroke="#C68A5E" strokeWidth={22} strokeLinecap="round" />
  </g>
)
const Meter: React.FC<{ x: number; y: number; v: number; label?: string; o?: number }> = ({ x, y, v, label = 'FEAR', o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-34} y={-220} width={68} height={440} rx={34} fill={WHITE} stroke={INK} strokeWidth={4} />
    <rect x={-24} y={210 - 420 * v} width={48} height={420 * v} rx={24} fill={v > 0.6 ? RED : ORANGE} />
    <text y={270} textAnchor="middle" fill={RED} style={{ font: '400 46px "Bebas Neue"' }}>{label}</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const CrHook: React.FC<PieceProps> = ({ f, c }) => {
  const land = c('s1:land'), tired = c('s1:tired'), desk = c('s1:desk'), without = c('s1:without'), insurance = c('s1:insurance'), everything = c('s1:everything')
  const s2 = c('s2'), push = c('s2:push'), hard = c('s2:hard')
  const counter = c('s3:counter'), money = c('s3:money'), weakest = c('s3:weakest')
  const secret = c('s4:secret')
  const walk = on(f, 0, 30)
  const fear = lerp(0.15, 0.9, on(f, everything, 10))
  return (
    <g>
      <TallStage id="crh" f={f} />
      <Sky id="crh" top={G0} bottom={G1} />
      <Hall f={f} />
      <Agent f={f} lean={on(f, without, 8)} />
      <Desk />
      {/* # the warning sign slams down */}
      <g opacity={on(f, everything, 3)} transform={`translate(520 ${lerp(300, 740, Math.min(1, on(f, everything, 6)))}) scale(${pop(f, everything)})`}><path d="M0 -120 L130 100 H-130 Z" fill="#FFD23F" stroke={INK} strokeWidth={8} /><text y={70} textAnchor="middle" fill={INK} style={{ font: '400 140px "Bebas Neue"' }}>!</text></g>
      <Flash f={f} at={everything} col={RED} k={0.16} />
      <g opacity={on(f, tired, 6)}><Meter x={110} y={800} v={fear} /></g>
      <g opacity={on(f, money, 6)} transform={`translate(400 760) scale(${pop(f, money)})`}><rect x={-90} y={-46} width={180} height={92} rx={14} fill={GREEN} /><text y={22} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>£££</text></g>
      {/* # you with a suitcase */}
      <g transform={`translate(${lerp(120, 260, walk)} 0)`}>
        <g transform="translate(90 1230)"><rect x={-40} y={-120} width={80} height={120} rx={12} fill={BLUE} /><path d="M-14 -120 V-150 H14 V-120" stroke={INK} strokeWidth={6} fill="none" /><circle cx={-24} cy={6} r={8} fill={INK} /><circle cx={24} cy={6} r={8} fill={INK} /></g>
        <Person f={f} who="buyer" beats={[[0, 'walkA', 'neutral', 'walkB', 10], [tired, 'slump', 'worried'], [everything, 'shock', 'shocked'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={0} y={1270} s={0.85} />
      </g>
      <Headline f={f} y={300} lines={[[land, 'YOU JUST LANDED', INK, 140], [without, '"WITHOUT OUR INSURANCE…"', RED, 92], [everything, '"…YOU PAY FOR EVERYTHING"', RED, 92], [s2, 'WHY PUSH SO HARD?', INK, 130], [money, 'BIG MONEY', GREEN, 150], [weakest, 'YOU\'RE AT YOUR WEAKEST', ORANGE, 104], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="crh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE PRICE GAP (s5–s8)
const CrPrice: React.FC<PieceProps> = ({ f, c }) => {
  const selling = c('s5:selling'), excess = c('s5:excess'), amount = c('s5:amount'), damaged = c('s5:damaged')
  const consumer = c('s6:consumer'), which = c('s6:which'), undercover = c('s6:undercover'), shoppers = c('s6:shoppers'), airports = c('s6:airports'), spain = c('s6:spain')
  const week = c('s7:week'), malaga = c('s7:malaga'), desk = c('s7:desk'), n177 = c('s7:177')
  const similar = c('s8:similar'), before = c('s8:before'), n38 = c('s8:38'), broker = c('s8:broker'), n23 = c('s8:23'), insurer = c('s8:insurer')
  const P1 = 1 - on(f, consumer - 2, 8), P2 = on(f, consumer - 2, 8) * (1 - on(f, week - 2, 8)), P3 = on(f, week - 2, 8)
  const col = (at: number, h: number) => h * on(f, at, 16)
  return (
    <g>
      <TallStage id="crp" f={f} />
      <Sky id="crp" top={G0} bottom={G1} />
      {/* # P1: a dented car + the excess bill */}
      <g opacity={P1}>
        <g transform="translate(560 820)">
          <path d="M-280 40 V-30 Q-280 -70 -230 -80 L-150 -150 H130 L220 -80 Q280 -70 280 -30 V40 Z" fill={ORANGE} stroke={INK} strokeWidth={5} />
          <path d="M-130 -140 H-20 V-84 H-200 Z M10 -140 H120 L190 -84 H10 Z" fill="#CFE8FF" />
          <circle cx={-170} cy={50} r={50} fill={INK} /><circle cx={170} cy={50} r={50} fill={INK} />
          <g opacity={on(f, damaged, 6)}><path d="M120 -40 l20 30 l-30 10 l30 20 l-20 24" stroke={RED} strokeWidth={8} fill="none" /></g>
        </g>
        <g opacity={on(f, excess, 6)} transform={`translate(560 560) scale(${pop(f, excess)})`}><rect x={-220} y={-60} width={440} height={120} rx={16} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>THE EXCESS</text><text y={42} textAnchor="middle" fill={RED} style={{ font: '400 40px "Bebas Neue"' }}>{f >= amount ? '= WHAT YOU PAY IF DAMAGED' : '…'}</text></g>
        <Person f={f} who="investorF" beats={[[selling, 'explain', 'neutral'], [damaged, 'facepalm', 'worried']]} x={150} y={1270} s={0.8} />
      </g>
      {/* # P2: Which? undercover — a hidden camera + Spain map pins */}
      <g opacity={P2}>
        <g opacity={on(f, which, 6)} transform={`translate(${CX} 560) scale(${pop(f, which)})`}><rect x={-200} y={-60} width={400} height={120} rx={20} fill={RED} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 76px "Bebas Neue"' }}>WHICH?</text></g>
        <g opacity={on(f, undercover, 6)} transform="translate(300 860)"><rect x={-90} y={-60} width={180} height={120} rx={16} fill={INK} /><circle r={36} fill="#111" stroke={WHITE} strokeWidth={5} /><circle cx={60} cy={-40} r={10} fill={RED} opacity={Math.abs(Math.sin(f / 5))} /><text y={110} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>UNDERCOVER</text></g>
        <g opacity={on(f, airports, 6)} transform="translate(700 860)"><path d="M-150 -90 L130 -110 L160 60 L-120 100 Z" fill="#F3D9A4" stroke={INK} strokeWidth={4} />{[[60, 40, 'MALAGA'], [90, -50, 'ALICANTE']].map(([x, y, t], k) => <g key={k} opacity={on(f, airports + k * 4, 4)}><circle cx={x as number} cy={y as number} r={14} fill={RED} /><text x={(x as number) - 20} y={(y as number) + 46} textAnchor="middle" fill={INK} style={{ font: '400 30px "Bebas Neue"' }}>{t as string}</text></g>)}<g opacity={on(f, spain, 6)}><text y={150} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>SPAIN · 2024</text></g></g>
      </g>
      {/* # P3: three price columns for one week */}
      <g opacity={P3}>
        <path d="M120 1160 H880" stroke={INK} strokeWidth={5} />
        {[[n177, 250, 177, RED, 'AT THE DESK', '£177'], [n38, 500, 38, ORANGE, 'BROKER', '£38'], [n23, 750, 23, GREEN, 'INSURER', '£23']].map(([at, x, v, cl, t, p], k) => (
          <g key={k} opacity={on(f, at as number, 6)}>
            <rect x={(x as number) - 90} y={1160 - col(at as number, (v as number) * 3.2)} width={180} height={col(at as number, (v as number) * 3.2)} rx={10} fill={cl as string} />
            <text x={x as number} y={1160 - (v as number) * 3.2 - 24} textAnchor="middle" fill={cl as string} style={{ font: '400 76px "Bebas Neue"' }}>{p as string}</text>
            <text x={x as number} y={1215} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>{t as string}</text>
          </g>
        ))}
        <g opacity={on(f, before, 6) * (1 - on(f, n38, 6))}><Label x={620} y={900} text="BOUGHT BEFORE THE TRIP…" size={50} font="Bebas Neue" color={INK} /></g>
      </g>
      <Headline f={f} y={300} lines={[[selling, 'WHAT THEY SELL', INK, 140], [consumer, 'AN UNDERCOVER TEST', RED, 116], [week, 'ONE WEEK · MALAGA', INK, 116], [similar, 'SIMILAR COVER…', ORANGE, 130], [n23, '…FOR A LOT LESS', GREEN, 130]]} />
      <Vignette id="crp" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE THREE TRICKS (s9–s19)
const CrTricks: React.FC<PieceProps> = ({ f, c }) => {
  const still = c('s9:still'), much9 = c('s9:much'), desk9 = c('s9:desk'), first = c('s9:first'), timing = c('s9:timing')
  const landed = c('s10:landed'), queue = c('s10:queue'), keys = c('s10:keys')
  const moment = c('s11:moment'), compare = c('s11:compare')
  const second = c('s12:second'), fear = c('s12:fear')
  const agent = c('s13:agent'), protection = c('s13:protection'), everything = c('s13:everything'), basic = c('s13:basic'), included = c('s13:included')
  const another = c('s14:another'), scratch = c('s14:scratch'), n760 = c('s14:760'), repair = c('s14:repair'), n250 = c('s14:250')
  const third = c('s15:third'), staff = c('s15:staff')
  const insider = c('s16:insider'), desk16 = c('s16:desk'), commission = c('s16:commission')
  const former = c('s17:former'), n95 = c('s17:95'), money17 = c('s17:money')
  const no = c('s18:no'), deposit = c('s18:deposit'), n30 = c('s18:30'), back = c('s18:back')
  const wonder = c('s19:wonder'), six = c('s19:six'), pressure = c('s19:pressure')
  const P1 = 1 - on(f, second - 2, 8), P2 = on(f, second - 2, 8) * (1 - on(f, third - 2, 8)), P3 = on(f, third - 2, 8)
  return (
    <g>
      <TallStage id="crt" f={f} />
      <Sky id="crt" top={G0} bottom={G1} />
      <Hall f={f} />
      {/* # P1: timing — a long queue behind you, the keys dangling */}
      <g opacity={P1}>
        <Agent f={f} lean={0.3} />
        <Desk />
        <g opacity={on(f, queue, 6)}>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${-60 + k * 70} 1080)`} opacity={0.5 + 0.1 * k}><circle cy={-120} r={26} fill="#7A8696" /><rect x={-26} y={-96} width={52} height={96} rx={18} fill="#7A8696" /></g>)}</g>
        <g opacity={on(f, keys, 6)} transform={`translate(560 ${880 + 8 * Math.sin(f / 5)})`}><circle r={26} fill="none" stroke={ORANGE} strokeWidth={8} /><rect x={-10} y={20} width={20} height={70} rx={6} fill="#C0C6CF" /></g>
        <g opacity={on(f, much9, 6) * (1 - on(f, first, 6))} transform={`translate(640 720) scale(${pop(f, much9)})`}><rect x={-150} y={-56} width={300} height={112} rx={16} fill={RED} /><text y={24} textAnchor="middle" fill={WHITE} style={{ font: '400 70px "Bebas Neue"' }}>{f >= desk9 ? 'DESK: £177' : '£££'}</text></g>
        <g opacity={on(f, compare, 6)}><Label x={640} y={1245} text="NO TIME TO COMPARE" size={56} font="Bebas Neue" color={RED} /></g>
        <Person f={f} who="buyer" beats={[[still, 'think', 'thinking'], [landed, 'slump', 'worried'], [keys, 'reachUp', 'neutral']]} x={300} y={1270} s={0.85} />
      </g>
      {/* # P2: fear — the false claim bubble, the €760 scratch vs €250 */}
      <g opacity={P2}>
        <Agent f={f} lean={1} />
        <Desk />
        <g opacity={on(f, protection, 6) * (1 - on(f, another - 2, 6))} transform={`translate(470 560) scale(${pop(f, protection)})`}><rect x={-260} y={-70} width={520} height={140} rx={50} fill={WHITE} stroke={INK} strokeWidth={4} /><path d="M120 70 L160 120 L60 70" fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-8} textAnchor="middle" fill={RED} style={{ font: '400 44px "Bebas Neue"' }}>"NO PROTECTION AT ALL!</text><text y={40} textAnchor="middle" fill={RED} style={{ font: '400 44px "Bebas Neue"' }}>YOU PAY EVERYTHING!"</text></g>
        <g opacity={on(f, basic, 6) * (1 - on(f, another - 2, 6))} transform={`translate(400 760) rotate(-8) scale(${pop(f, basic) * 0.9})`}><rect x={-240} y={-40} width={480} height={80} rx={10} fill="none" stroke={GREEN} strokeWidth={8} /><text y={20} textAnchor="middle" fill={GREEN} style={{ font: '400 52px "Bebas Neue"' }}>✓ BASIC COVER INCLUDED</text></g>
        <g opacity={on(f, n760, 6)} transform={`translate(330 560) scale(${pop(f, n760)})`}><rect x={-140} y={-56} width={280} height={112} rx={16} fill={RED} /><text y={-4} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>"A SCRATCH ="</text><text y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>€760</text></g>
        <g opacity={on(f, n250, 6)} transform={`translate(660 560) scale(${pop(f, n250)})`}><rect x={-140} y={-56} width={280} height={112} rx={16} fill={GREEN} /><text y={-4} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>REAL REPAIR</text><text y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>≈ €250</text></g>
        <Meter x={110} y={800} v={lerp(0.3, 0.95, on(f, fear, 12))} />
      </g>
      {/* # P3: commission coins to the agent; 95%; deposit lock 30 days; 1 in 6 */}
      <g opacity={P3}>
        <Agent f={f} lean={0.6} />
        <Desk />
        <g opacity={on(f, commission, 6)}>{Array.from({ length: 6 }, (_, k) => { const t = ((f - commission) / 24 + k / 6) % 1; return <circle key={k} cx={lerp(460, 760, t)} cy={lerp(940, 720, t)} r={18} fill="#FFD23F" stroke={INK} strokeWidth={3} opacity={1 - t * 0.6} /> })}<Label x={460} y={1000} text="COMMISSION" size={44} font="Bebas Neue" color={INK} /></g>
        <g opacity={on(f, insider, 6) * (1 - on(f, commission, 6))} transform={`translate(400 640) scale(${pop(f, insider)})`}><circle cy={-60} r={50} fill={INK} /><rect x={-60} y={-14} width={120} height={120} rx={40} fill={INK} /><rect x={-40} y={-74} width={80} height={20} rx={6} fill="#3A4656" /><text y={160} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>{f >= desk16 ? 'INSIDER: DESK STAFF…' : 'AN INSIDER'}</text></g>
        <g opacity={on(f, money17, 6) * (1 - on(f, no, 6))} transform={`translate(700 560) scale(${pop(f, money17)})`}><circle r={46} fill="#FFD23F" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" fill={INK} style={{ font: '400 60px "Bebas Neue"' }}>$</text></g>
        <g opacity={on(f, n95, 6) * (1 - on(f, no, 6))} transform={`translate(400 600) scale(${pop(f, n95)})`}><rect x={-230} y={-60} width={460} height={120} rx={50} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-6} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>"95% OF MY PAY</text><text y={40} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>WAS COMMISSION"</text></g>
        <g opacity={on(f, deposit, 6) * (1 - on(f, wonder, 6))} transform={`translate(400 620) scale(${pop(f, deposit)})`}><rect x={-120} y={-60} width={240} height={150} rx={16} fill={INK} /><path d="M-60 -60 V-110 Q-60 -160 0 -160 Q60 -160 60 -110 V-60" stroke={INK} strokeWidth={22} fill="none" /><text y={20} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>DEPOSIT</text><g opacity={on(f, n30, 6)}><text y={70} textAnchor="middle" fill={ORANGE} style={{ font: '400 40px "Bebas Neue"' }}>UP TO 30 DAYS</text></g></g>
        <g opacity={on(f, six, 6)}>{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${170 + k * 90} 620)`}><circle cy={-40} r={22} fill={k === 0 ? RED : '#7A8696'} /><rect x={-22} y={-18} width={44} height={70} rx={16} fill={k === 0 ? RED : '#7A8696'} /></g>)}<Label x={400} y={740} text="1 IN 6: 'A LOT OF PRESSURE'" size={44} font="Bebas Neue" color={RED} /></g>
      </g>
      <Headline f={f} y={300} lines={[[first, 'TRICK 1: TIMING', ORANGE, 130], [landed, 'JUST LANDED · QUEUE', INK, 116], [second, 'TRICK 2: FEAR', RED, 140], [basic, 'IT WASN\'T TRUE', GREEN, 130], [another, 'SCARY PRICES', RED, 140], [third, 'TRICK 3: COMMISSION', ORANGE, 116], [no, 'SAY NO? BIG DEPOSIT', INK, 116], [wonder, 'NO WONDER', RED, 150]]} />
      <Vignette id="crt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s20–s23, cta)
const CrEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s20:twist'), selling = c('s20:selling'), law = c('s20:law')
  const uk = c('s21:uk'), misleading = c('s21:misleading'), aggressive = c('s21:aggressive'), believes = c('s21:believes'), crossed = c('s21:crossed'), line = c('s21:line')
  const check = c('s22:check'), included = c('s22:included'), sort = c('s22:sort'), own = c('s22:own'), fly = c('s22:fly')
  const counter = c('s23:counter'), buying = c('s23:buying'), paying = c('s23:paying'), fear = c('s23:fear'), away = c('s23:away')
  const cta = c('cta'), next = c('cta:next'), airlines = c('cta:airlines'), charge = c('cta:charge'), checked = c('cta:checked'), bags = c('cta:bags'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, check - 2, 8), P2 = on(f, check - 2, 8)
  return (
    <g>
      <TallStage id="cre" f={f} />
      <g opacity={A}>
        <Sky id="cre" top={G0} bottom={G1} />
        {/* # P1: a line on the floor — UPSELLING (legal) on one side, MISLEADING / AGGRESSIVE (illegal) on the other */}
        <g opacity={P1}>
          <path d="M500 480 V1180" stroke={RED} strokeWidth={10} strokeDasharray="30 18" opacity={on(f, line - 6, 6)} />
          <g opacity={on(f, selling, 6)} transform="translate(280 700)"><rect x={-170} y={-70} width={340} height={140} rx={16} fill={WHITE} stroke={GREEN} strokeWidth={6} /><text y={-10} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>SELLING EXTRAS</text><text y={40} textAnchor="middle" fill={GREEN} style={{ font: '400 46px "Bebas Neue"' }}>✓ LEGAL</text></g>
          <g opacity={on(f, misleading, 6)} transform="translate(720 700)"><rect x={-170} y={-70} width={340} height={140} rx={16} fill={WHITE} stroke={RED} strokeWidth={6} /><text y={-10} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>{f >= aggressive ? 'MISLEADING / AGGRESSIVE' : 'MISLEADING'}</text><text y={40} textAnchor="middle" fill={RED} style={{ font: '400 46px "Bebas Neue"' }}>✗ ILLEGAL (UK)</text></g>
          <g opacity={on(f, crossed, 6)}><Label x={720} y={880} text="MANY DESK CHATS CROSSED IT" size={44} font="Bebas Neue" color={RED} /></g>
          <Person f={f} who="investorF" beats={[[twist, 'think', 'thinking'], [uk, 'explain', 'neutral'], [crossed, 'crossNoA', 'smug', 'crossNoB', 10]]} x={160} y={1270} s={0.8} />
        </g>
        {/* # P2: your own cover, bought ahead; the fear meter drops */}
        <g opacity={P2}>
          <g opacity={on(f, included, 6)} transform="translate(400 600)"><rect x={-180} y={-90} width={360} height={180} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} />{['BASIC COVER', 'EXCESS: £___'].map((t, k) => <text key={k} x={-150} y={-20 + k * 60} fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>{'✓ ' + t}</text>)}</g>
          <g opacity={on(f, own, 6)} transform={`translate(660 860) scale(${pop(f, own)})`}><path d="M0 -110 L100 -70 V10 Q100 90 0 120 Q-100 90 -100 10 V-70 Z" fill={GREEN} /><path d="M-36 0 l26 28 l50 -56" stroke={WHITE} strokeWidth={14} fill="none" strokeLinecap="round" /><text y={170} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>YOUR OWN COVER</text></g>
          <Meter x={860} y={820} v={lerp(0.95, 0.1, on(f, fear, 16))} />
          <Person f={f} who="buyer" beats={[[check, 'read', 'thinking'], [own, 'thumbsUp', 'smiling'], [fear, 'relief', 'smiling']]} x={160} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: an airline check-in belt with a suitcase and a $ tag */}
        <Sky id="cre2" top="#EAF4FF" bottom="#C9DDF2" />
        <rect x={300} y={980} width={640} height={60} rx={10} fill="#4A5563" />
        <g opacity={on(f, checked, 6)} transform={`translate(${lerp(940, 640, on(f, checked, 16))} 900)`}><rect x={-80} y={-100} width={160} height={130} rx={16} fill={BLUE} /><path d="M-24 -100 V-130 H24 V-100" stroke={INK} strokeWidth={8} fill="none" /></g>
        <g opacity={on(f, bags, 6)} transform={`translate(640 720) rotate(8) scale(${pop(f, bags)})`}><path d="M-90 -40 H60 L100 0 L60 40 H-90 Z" fill="#FFD23F" stroke={INK} strokeWidth={4} /><text x={-10} y={18} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>BAG FEE</text></g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [bags, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={180} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', INK, 150], [selling, 'SELLING EXTRAS IS LEGAL', GREEN, 100], [misleading, 'BUT NOT MISLEADING', RED, 116], [check, 'CHECK WHAT\'S INCLUDED', INK, 110], [own, 'BUY COVER BEFORE YOU FLY', GREEN, 100], [counter, 'AT THE COUNTER…', INK, 130], [paying, 'YOU PAY TO STOP THE FEAR', RED, 96], [next, 'NEXT VIDEO', INK, 120], [checked, 'CHECKED BAG FEES', BLUE, 120]]} />
      <Vignette id="cre" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const CARRENTAL = [
  makePiece('cr-hook', 'Short hook (r100/r110): an airport car-hire hall with a plane drifting past the arrivals window; you drag a blue suitcase to the orange CAR HIRE desk, the agent leans in ("WITHOUT OUR INSURANCE…") and on "everything" a giant yellow WARNING sign slams down with a red flash while a FEAR meter shoots up (…YOU PAY FOR EVERYTHING); a green £££ badge (BIG MONEY, YOU\'RE AT YOUR WEAKEST)', {
    canvas: 'tall', mood: 'light', Component: CrHook,
    beats: [...beat('s1', ['', 'land', 'tired', 'desk', 'without', 'insurance', 'everything']), ...beat('s2', ['', 'push', 'hard']), ...beat('s3', ['', 'counter', 'money', 'weakest']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:without', 'swish', 0.3], ['s1:everything', 'impact', 0.5], ['s3:money', 'cash', 0.35], ['s4:secret', 'chime', 0.4]] }),
  makePiece('cr-price', 'Short: an orange hire car gets a red dent and a card THE EXCESS = WHAT YOU PAY IF DAMAGED; a red WHICH? badge, a hidden UNDERCOVER camera and a Spain map with MALAGA and ALICANTE pins (SPAIN · 2024); three price columns for one week — AT THE DESK £177 towering over BROKER £38 and INSURER £23 (…FOR A LOT LESS)', {
    canvas: 'tall', mood: 'light', Component: CrPrice,
    beats: [...beat('s5', ['', 'selling', 'excess', 'amount', 'damaged']), ...beat('s6', ['', 'consumer', 'which', 'undercover', 'shoppers', 'airports', 'spain']), ...beat('s7', ['', 'week', 'malaga', 'desk', '177']), ...beat('s8', ['', 'similar', 'before', '38', 'broker', '23', 'insurer'])],
    sfx: [['s5:damaged', 'thud', 0.4], ['s6:which', 'pop', 0.35], ['s7:177', 'thud', 0.45], ['s8:38', 'pop', 0.35], ['s8:23', 'ding', 0.4]] }),
  makePiece('cr-tricks', 'Short: TRICK 1 — a grey queue behind you and the car keys dangling (NO TIME TO COMPARE); TRICK 2 — the agent\'s bubble "NO PROTECTION AT ALL! YOU PAY EVERYTHING!" gets a green ✓ BASIC COVER INCLUDED stamp, "A SCRATCH = €760" vs REAL REPAIR ≈ €250, the FEAR meter high; TRICK 3 — gold coins flow to the agent (COMMISSION), a bubble "95% OF MY PAY WAS COMMISSION", a padlocked DEPOSIT UP TO 30 DAYS, six people with one red (1 IN 6: A LOT OF PRESSURE)', {
    canvas: 'tall', mood: 'light', Component: CrTricks,
    beats: [...beat('s9', ['', 'still', 'much', 'desk', 'first', 'timing']), ...beat('s10', ['', 'landed', 'queue', 'keys']), ...beat('s11', ['', 'moment', 'compare']), ...beat('s12', ['', 'second', 'fear']), ...beat('s13', ['', 'agent', 'protection', 'everything', 'basic', 'included']), ...beat('s14', ['', 'another', 'scratch', '760', 'repair', '250']), ...beat('s15', ['', 'third', 'staff']), ...beat('s16', ['', 'insider', 'desk', 'commission']), ...beat('s17', ['', 'former', '95', 'money']), ...beat('s18', ['', 'no', 'deposit', '30', 'back']), ...beat('s19', ['', 'wonder', 'six', 'pressure'])],
    sfx: [['s9:timing', 'tick', 0.3], ['s12:fear', 'thud', 0.4], ['s13:basic', 'ding', 0.35], ['s14:760', 'thud', 0.4], ['s14:250', 'pop', 0.35], ['s16:commission', 'cash', 0.4], ['s18:deposit', 'thud', 0.35]] }),
  makePiece('cr-end', 'Short twist + payoff + CTA: a dashed red line on the floor — SELLING EXTRAS ✓ LEGAL vs MISLEADING / AGGRESSIVE ✗ ILLEGAL (UK), MANY DESK CHATS CROSSED IT; then a checklist ✓ BASIC COVER ✓ EXCESS, a green YOUR OWN COVER shield, and the FEAR meter drops to the bottom (YOU PAY TO STOP THE FEAR); teaser — a suitcase slides onto an airline belt and a yellow BAG FEE tag pops', {
    canvas: 'tall', mood: 'light', Component: CrEnd,
    beats: [...beat('s20', ['', 'twist', 'selling', 'law']), ...beat('s21', ['', 'uk', 'misleading', 'aggressive', 'believes', 'crossed', 'line']), ...beat('s22', ['', 'check', 'included', 'sort', 'own', 'fly']), ...beat('s23', ['', 'counter', 'buying', 'paying', 'fear', 'away']), ...beat('cta', ['', 'next', 'airlines', 'charge', 'checked', 'bags', 'follow'])],
    sfx: [['s20:twist', 'chime', 0.4], ['s21:misleading', 'thud', 0.4], ['s22:own', 'ding', 0.4], ['s23:fear', 'swish', 0.35], ['cta:bags', 'pop', 0.35]] }),
]
