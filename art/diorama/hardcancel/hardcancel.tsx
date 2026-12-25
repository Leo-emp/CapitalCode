// ============================================================
// SHORT — "Why Some Subscriptions Make It So Hard to Cancel" (2026-11-18)
// Own world: a garden hedge maze seen from above — deep green hedges,
// warm gravel paths, a bright day sky band at the top. The hero objects:
// a big friendly JOIN button at the entrance, and a tiny CANCEL door
// hidden at the far end of the maze.
// Visual hook (r100/r110): frame 0 = a phone with a glowing JOIN button
// (one tap = ✓); on "maze" the phone screen opens into a giant top-down
// hedge maze and a tiny you-dot starts wandering.
// Story (r118): friction (easy in, slow out) → FTC v. Amazon 2023: 1–2
// clicks to join vs 4 pages · 6 clicks · 15 options to cancel (page
// cards stack up) → the "Iliad" (an ancient scroll, 10 YEARS) → each
// step = a chance to quit (dots drop out of the maze) → forgetting:
// guessed $86 vs real $219 (+$133), 42% forgot one, 74% easy to forget →
// auto-pay 72% (money flies out of a wallet on its own) → twist: $2.5B
// settlement ($1B + $1.5B), rule struck down 2025, state laws → payoff:
// check your statement.
// Sourced: TechCrunch/Tom's Guide (FTC complaint); Goodwin (settlement);
// C+R Research via CNBC/NBC; Fenwick, Greenberg Traurig.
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
const S0 = '#CFEFE0', S1 = '#F7E9C8', HEDGE = '#2E7D4F', HEDGE2 = '#1F5C39', PATH = '#E8D3A2', INK = '#1E2B26', WHITE = '#FFFFFF', RED = '#E5484D', GOLD = '#F2B53A', BLUE = '#3A7BD5'

// ------------------------------------------------------------ the world
// # a fixed top-down maze: walls as rects on a 6×7 grid inside a box
const MAZE: [number, number, number, number][] = [
  [0, 0, 6, 0.3], [0, 6.7, 6, 0.3], [0, 0, 0.3, 7], [5.7, 0, 0.3, 7],
  [1, 0, 0.3, 2], [2, 1, 0.3, 3], [3, 0, 0.3, 1.5], [4, 1, 0.3, 2.5], [1, 3, 2.3, 0.3], [3, 2.5, 1.3, 0.3], [0.3, 4.5, 2, 0.3],
  [3, 3.5, 0.3, 2.5], [4.5, 4, 1.2, 0.3], [1.5, 5.5, 1.8, 0.3], [4, 5.2, 0.3, 1.5], [2, 4.5, 0.3, 1],
]
const PATHPTS: [number, number][] = [[0.6, 0.4], [0.6, 2.4], [1.6, 2.4], [1.6, 0.6], [2.6, 0.6], [2.6, 2.2], [3.6, 2.2], [3.6, 0.6], [5.2, 0.6], [5.2, 3.6], [3.6, 3.6], [3.6, 6.2], [5.2, 6.2]]
const Maze: React.FC<{ x: number; y: number; cell?: number; f: number; walk?: number; o?: number; dots?: number; door?: number }> = ({ x, y, cell = 120, f, walk = 0, o = 1, dots = 0, door = 1 }) => {
  const prog = walk * (PATHPTS.length - 1), seg = Math.min(PATHPTS.length - 2, Math.floor(prog)), tt = prog - seg
  const px = lerp(PATHPTS[seg][0], PATHPTS[seg + 1][0], tt) * cell, py = lerp(PATHPTS[seg][1], PATHPTS[seg + 1][1], tt) * cell
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <rect x={0} y={0} width={6 * cell} height={7 * cell} rx={12} fill={PATH} />
      {MAZE.map(([a, b, w, h], k) => <rect key={k} x={a * cell} y={b * cell} width={w * cell} height={h * cell} rx={8} fill={HEDGE} stroke={HEDGE2} strokeWidth={4} />)}
      {/* # the tiny CANCEL door at the far corner */}
      <g opacity={door} transform={`translate(${5.2 * cell} ${6.45 * cell})`}><rect x={-34} y={-24} width={68} height={40} rx={6} fill={RED} /><text y={8} textAnchor="middle" fill={WHITE} style={{ font: '400 22px "Bebas Neue"' }}>CANCEL</text></g>
      {/* # other people who gave up: dots that stop and fade */}
      {dots > 0 && Array.from({ length: 6 }, (_, k) => { const stop = PATHPTS[2 + k]; return <circle key={k} cx={stop[0] * cell + 18} cy={stop[1] * cell + 18} r={14} fill="#7A8A80" opacity={dots * (1 - k * 0.12)} /> })}
      <circle cx={px} cy={py} r={20} fill={BLUE} stroke={WHITE} strokeWidth={5} />
    </g>
  )
}
const Phone: React.FC<{ x: number; y: number; s?: number; f: number; label?: string; col?: string; tick?: number; o?: number }> = ({ x, y, s = 1, f, label = 'JOIN', col = '#2FB58E', tick = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-220} width={240} height={440} rx={34} fill="#111" stroke="#333" strokeWidth={6} /><rect x={-104} y={-200} width={208} height={400} rx={22} fill="#F4FBF7" />
    <text y={-130} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"', letterSpacing: 4 }}>PREMIUM</text>
    <g transform={`scale(${1 + 0.05 * Math.sin(f / 4)})`}><rect x={-80} y={-36} width={160} height={72} rx={36} fill={col} /><text y={14} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>{label}</text></g>
    {tick > 0 && <g opacity={tick}><circle cy={110} r={40} fill={col} /><path d="M-18 110 l12 14 l26 -30" stroke={WHITE} strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const HcHook: React.FC<PieceProps> = ({ f, c }) => {
  const signing = c('s1:signing'), one = c('s1:one'), click = c('s1:click'), cancelling = c('s1:cancelling'), maze = c('s1:maze')
  const s2 = c('s2'), hard = c('s2:hard'), cancel = c('s2:cancel')
  const person = c('s3:person'), gives = c('s3:gives'), halfway = c('s3:halfway'), keeps = c('s3:keeps'), paying = c('s3:paying'), plan = c('s3:plan')
  const secret = c('s4:secret')
  const open = on(f, cancelling, 10)
  return (
    <g>
      <TallStage id="hch" f={f} />
      <Sky id="hch" top={S0} bottom={S1} />
      <Phone x={CX + 120} y={760} f={f} tick={on(f, click, 6)} o={1 - open} />
      <Flash f={f} at={cancelling} col={HEDGE} k={0.14} />
      <Maze x={290} y={440} cell={100} f={f} walk={on(f, maze, 120) * 0.55} o={open} dots={on(f, gives, 8)} />
      {/* # coins keep dripping while you wander (s3 "keeps paying") */}
      <g opacity={on(f, keeps, 6)}>{Array.from({ length: 4 }, (_, k) => { const t = ((f - keeps) / 18 + k / 4) % 1; return <circle key={k} cx={890} cy={lerp(470, 1180, t)} r={18} fill={GOLD} stroke={INK} strokeWidth={3} opacity={1 - t * 0.5} /> })}<Label x={830} y={1230} text="$ STILL PAYING" size={38} font="Bebas Neue" color={INK} /></g>
      <Person f={f} who="buyer" beats={[[0, 'phone', 'smiling'], [click, 'thumbsUp', 'smiling'], [cancelling, 'scratchHead', 'worried'], [s2, 'think', 'thinking'], [secret, 'lookFar', 'thinking']]} x={140} y={1270} s={0.8} o={1 - on(f, cancelling - 2, 6) * 0.0} />
      <Headline f={f} y={300} lines={[[signing, 'JOIN: ONE CLICK', '#2FB58E', 130], [cancelling, 'CANCEL: A MAZE', RED, 140], [s2, 'WHY SO HARD?', INK, 140], [gives, 'GIVE UP HALFWAY…', INK, 120], [paying, '…AND KEEP PAYING', RED, 120], [plan, 'THAT\'S THE PLAN', RED, 130], [secret, 'THE SECRET', INK, 140]]} />
      <Vignette id="hch" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) FRICTION — THE AMAZON CASE (s5–s10b)
const HcFriction: React.FC<PieceProps> = ({ f, c }) => {
  const first = c('s5:first'), friction = c('s5:friction'), easy = c('s5:easy'), slow = c('s5:slow'), purpose = c('s5:purpose')
  const n2023 = c('s6:2023'), regulators = c('s6:regulators'), sued = c('s6:sued'), amazon = c('s6:amazon'), prime = c('s6:prime')
  const joining = c('s7:joining'), one = c('s7:one'), two = c('s7:two'), clicks = c('s7:clicks')
  const cancelling = c('s8:cancelling'), n4 = c('s8:4'), pages = c('s8:pages'), n6 = c('s8:6'), clicks8 = c('s8:clicks'), n15 = c('s8:15'), options = c('s8:options')
  const inside = c('s9:inside'), company9 = c('s9:company'), process9 = c('s9:process'), nickname = c('s9:nickname'), iliad = c('s9:iliad'), poem = c('s9:poem'), war = c('s9:war'), ten = c('s9:ten'), years = c('s9:years')
  const step = c('s10:step'), chance = c('s10:chance'), give = c('s10:give'), keep = c('s10:keep')
  const longer = c('s10b:longer'), quit = c('s10b:quit'), last = c('s10b:last')
  const P1 = 1 - on(f, n2023 - 2, 8), P2 = on(f, n2023 - 2, 8) * (1 - on(f, inside - 2, 8)), P3 = on(f, inside - 2, 8) * (1 - on(f, step - 2, 8)), P4 = on(f, step - 2, 8)
  return (
    <g>
      <TallStage id="hcf" f={f} />
      <Sky id="hcf" top={S0} bottom={S1} />
      {/* # P1: a door marked IN swings open; a door marked OUT is chained and slow */}
      <g opacity={P1}>
        {[[easy, 320, 'IN', '#2FB58E', false], [slow, 680, 'OUT', RED, true]].map(([at, x, t, col, chain], k) => (
          <g key={k} opacity={on(f, at as number, 6)} transform={`translate(${x} 820)`}>
            <rect x={-110} y={-200} width={220} height={360} rx={12} fill={col as string} stroke={INK} strokeWidth={5} />
            <text y={-110} textAnchor="middle" fill={WHITE} style={{ font: '400 70px "Bebas Neue"' }}>{t as string}</text>
            {chain ? <g>{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={-80 + j * 54} cy={20 + (j % 2) * 10} rx={30} ry={16} fill="none" stroke="#9AA0A6" strokeWidth={8} />)}</g> : <circle cx={70} cy={20} r={12} fill={WHITE} />}
          </g>
        ))}
        <g opacity={on(f, purpose, 6)}><Label x={680} y={1050} text="SLOW ON PURPOSE" size={50} font="Bebas Neue" color={RED} /></g>
      </g>
      {/* # P2: the FTC case — JOIN in 1–2 clicks vs 4 pages · 6 clicks · 15 options */}
      <g opacity={P2}>
        <g opacity={on(f, sued, 6)} transform={`translate(${CX} 520) scale(${pop(f, sued)})`}><rect x={-230} y={-50} width={460} height={100} rx={16} fill={INK} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 50px "Bebas Neue"' }}>{f >= amazon ? 'US REGULATORS v. AMAZON' : 'US REGULATORS'}</text></g>
        <g opacity={on(f, joining, 6)} transform="translate(230 820)"><Phone x={0} y={0} s={0.6} f={f} tick={on(f, clicks, 6)} /><text y={170} textAnchor="middle" fill="#2FB58E" style={{ font: '400 44px "Bebas Neue"' }}>{f >= two ? 'JOIN: 1–2 CLICKS' : 'JOIN'}</text></g>
        <g opacity={on(f, cancelling, 6)}>
          {Array.from({ length: 4 }, (_, k) => <g key={k} opacity={on(f, n4 + k * 2, 3)} transform={`translate(${600 + k * 30} ${760 + k * 36})`}><rect x={-120} y={-150} width={240} height={300} rx={14} fill={WHITE} stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((j) => <rect key={j} x={-90} y={-110 + j * 50} width={180} height={30} rx={8} fill="#DDE7E1" />)}<text y={130} textAnchor="middle" fill={INK} style={{ font: '400 30px "Bebas Neue"' }}>{'PAGE ' + (k + 1)}</text></g>)}
          <g opacity={on(f, n6, 6)}><Label x={640} y={1210} text={f >= n15 ? '4 PAGES · 6 CLICKS · 15 OPTIONS' : f >= n6 ? '4 PAGES · 6 CLICKS' : '4 PAGES'} size={44} font="Bebas Neue" color={RED} /></g>
        </g>
      </g>
      {/* # P3: the Iliad — an ancient scroll, a war of ten years */}
      <g opacity={P3}>
        <g opacity={on(f, company9, 6) * (1 - on(f, nickname, 6))} transform={`translate(${CX + 90} 760) scale(${pop(f, company9)})`}><rect x={-200} y={-120} width={400} height={240} rx={16} fill={WHITE} stroke={INK} strokeWidth={5} /><text y={-40} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>INSIDE THE COMPANY</text><g opacity={on(f, process9, 6)}><rect x={-80} y={0} width={160} height={70} rx={10} fill={RED} /><text y={48} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>CANCEL</text></g></g>
        <g opacity={on(f, nickname, 6)} transform={`translate(${CX + 90} 760) scale(${pop(f, nickname) * 0.9})`}>
          <rect x={-260} y={-160} width={520} height={320} rx={12} fill="#F3E2B5" stroke="#B88A3A" strokeWidth={6} />
          <rect x={-290} y={-180} width={40} height={360} rx={18} fill="#B88A3A" /><rect x={250} y={-180} width={40} height={360} rx={18} fill="#B88A3A" />
          <g opacity={on(f, iliad, 6)}><text y={-40} textAnchor="middle" fill={INK} style={{ font: '400 110px "Bebas Neue"', letterSpacing: 10 }}>"THE ILIAD"</text></g>
          <g opacity={on(f, war, 6)}><text y={70} textAnchor="middle" fill={RED} style={{ font: '400 44px "Bebas Neue"' }}>{f >= ten ? 'A WAR THAT LASTED 10 YEARS' : 'AN ANCIENT WAR POEM'}</text></g>
        </g>
        <Person f={f} who="investorF" beats={[[inside, 'explain', 'neutral'], [iliad, 'shock', 'shocked'], [years, 'facepalm', 'worried']]} x={150} y={1270} s={0.8} />
      </g>
      {/* # P4: every step = a chance to quit — dots drop out along the maze */}
      <g opacity={P4}>
        <Maze x={200} y={440} cell={100} f={f} walk={on(f, step, 90) * 0.9} dots={on(f, give, 10)} />
        <g opacity={on(f, quit, 6)}><Label x={CX} y={1250} text="MOST QUIT BEFORE THE LAST CLICK" size={44} font="Bebas Neue" color={RED} /></g>
      </g>
      <Headline f={f} y={300} lines={[[first, 'TRICK 1: FRICTION', INK, 130], [easy, 'EASY IN · SLOW OUT', RED, 120], [n2023, 'THE AMAZON CASE · 2023', INK, 104], [cancelling, 'BUT TO CANCEL…', RED, 140], [inside, 'ITS NICKNAME', INK, 140], [step, 'EVERY STEP = A CHANCE TO QUIT', RED, 86], [longer, 'LONGER = MORE GIVE UP', INK, 110]]} />
      <Vignette id="hcf" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) FORGETTING + AUTO-PAY (s11–s15b)
const HcForget: React.FC<PieceProps> = ({ f, c }) => {
  const second = c('s11:second'), forgetting = c('s11:forgetting')
  const survey = c('s12:survey'), n1000 = c('s12:1000'), guessed = c('s12:guessed'), n86 = c('s12:86'), month = c('s12:month')
  const listed = c('s13:listed'), real = c('s13:real'), n219 = c('s13:219'), n133 = c('s13:133'), notice = c('s13:notice')
  const n42 = c('s14:42'), forgotten = c('s14:forgotten'), still = c('s14:still')
  const third = c('s15:third'), autopay = c('s15:autopay'), n72 = c('s15:72'), automatically = c('s15:automatically'), leaves = c('s15:leaves'), seeing = c('s15:seeing')
  const n74 = c('s15b:74'), easy = c('s15b:easy'), going = c('s15b:going')
  const P1 = 1 - on(f, third - 2, 8), P2 = on(f, third - 2, 8)
  return (
    <g>
      <TallStage id="hcg" f={f} />
      <Sky id="hcg" top={S0} bottom={S1} />
      <g opacity={P1}>
        <g opacity={on(f, n1000, 6)}>{Array.from({ length: 40 }, (_, k) => <circle key={k} cx={170 + (k % 20) * 34} cy={500 + Math.floor(k / 20) * 34} r={11} fill={k % 2 ? HEDGE : BLUE} opacity={0.8} />)}<Label x={CX} y={590} text="1,000 AMERICANS" size={44} font="Bebas Neue" color={INK} /></g>
        <path d="M160 1120 H840" stroke={INK} strokeWidth={5} opacity={on(f, n86, 6)} />
        <g opacity={on(f, n86, 6)}><rect x={230} y={1120 - 86 * 2} width={180} height={86 * 2} rx={8} fill="#9DB8A8" /><text x={320} y={1120 - 172 - 20} textAnchor="middle" fill={INK} style={{ font: '400 64px "Bebas Neue"' }}>$86</text><text x={320} y={1170} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>THEIR GUESS</text></g>
        <g opacity={on(f, n219, 6)}><rect x={590} y={1120 - 219 * 2 * on(f, n219, 14)} width={180} height={219 * 2 * on(f, n219, 14)} rx={8} fill={RED} /><text x={680} y={1120 - 438 - 20} textAnchor="middle" fill={RED} style={{ font: '400 64px "Bebas Neue"' }}>$219</text><text x={680} y={1170} textAnchor="middle" fill={INK} style={{ font: '400 40px "Bebas Neue"' }}>THE REAL NUMBER</text></g>
        <g opacity={on(f, n133, 6) * (1 - on(f, n42, 6))} transform={`translate(330 760) scale(${pop(f, n133)})`}><rect x={-150} y={-46} width={300} height={92} rx={20} fill={GOLD} /><text y={18} textAnchor="middle" fill={INK} style={{ font: '400 50px "Bebas Neue"' }}>+$133 UNNOTICED</text></g>
        <g opacity={on(f, n42, 6)} transform={`translate(330 760) scale(${pop(f, n42)})`}><rect x={-170} y={-50} width={340} height={100} rx={20} fill={INK} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 48px "Bebas Neue"' }}>42% FORGOT ONE</text></g>
      </g>
      <g opacity={P2}>
        {/* # auto-pay: a wallet that opens by itself, coins fly out on a calendar rhythm */}
        <g transform="translate(360 820)"><rect x={-150} y={-100} width={300} height={200} rx={24} fill="#8A5A2B" /><rect x={-150} y={-100} width={300} height={70} rx={24} fill="#A66E36" /><circle cx={110} cy={-10} r={16} fill={GOLD} /></g>
        <g opacity={on(f, automatically, 6)}>{Array.from({ length: 5 }, (_, k) => { const t = ((f - automatically) / 20 + k / 5) % 1; return <circle key={k} cx={lerp(400, 860, t)} cy={lerp(760, 520, t) - 80 * Math.sin(Math.PI * t)} r={18} fill={GOLD} stroke={INK} strokeWidth={3} /> })}</g>
        <g opacity={on(f, n72, 6)} transform={`translate(700 980) scale(${pop(f, n72)})`}><rect x={-170} y={-50} width={340} height={100} rx={20} fill={BLUE} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 50px "Bebas Neue"' }}>72% ON AUTO-PAY</text></g>
        <g opacity={on(f, seeing, 6)}><path d="M260 620 Q360 580 460 620 Q360 660 260 620 Z" fill={WHITE} stroke={INK} strokeWidth={4} /><path d="M250 590 L470 650" stroke={RED} strokeWidth={8} /></g>
        <g opacity={on(f, n74, 6)}><Label x={CX} y={1140} text="74%: EASY TO FORGET" size={56} font="Bebas Neue" color={RED} /></g>
        <Person f={f} who="buyer" beats={[[third, 'think', 'thinking'], [leaves, 'shrug', 'neutral'], [n74, 'facepalm', 'worried']]} x={140} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[second, 'TRICK 2: FORGETTING', BLUE, 116], [guessed, 'WHAT THEY GUESSED', INK, 120], [listed, 'WHAT IT REALLY WAS', RED, 120], [n42, 'STILL PAYING FOR IT', RED, 120], [third, 'TRICK 3: AUTO-PAY', BLUE, 120], [leaves, 'MONEY LEAVES BY ITSELF', INK, 104]]} />
      <Vignette id="hcg" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) TWIST, PAYOFF, CTA (s16–s21, cta)
const HcEnd: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s16:twist'), n2025 = c('s16:2025'), amazon = c('s16:amazon'), n25 = c('s16:25'), settle = c('s16:settle'), admitting = c('s16:admitting'), wrong = c('s16:wrong')
  const n1 = c('s17:1'), penalty = c('s17:penalty'), n15 = c('s17:15'), customers = c('s17:customers')
  const wider = c('s18:wider'), rule = c('s18:rule'), easy = c('s18:easy'), struck = c('s18:struck'), court = c('s18:court')
  const depends = c('s19:depends'), live = c('s19:live'), half = c('s19:half'), states = c('s19:states'), rules = c('s19:rules')
  const places = c('s19b:places'), maze = c('s19b:maze'), allowed = c('s19b:allowed')
  const month = c('s20:month'), check = c('s20:check'), statement = c('s20:statement'), cancel = c('s20:cancel'), use = c('s20:use')
  const hard = c('s21:hard'), never = c('s21:never'), mistake = c('s21:mistake'), companies = c('s21:companies'), design2 = c('s21:design#2')
  const cta = c('cta'), next = c('cta:next'), pay = c('cta:pay'), later = c('cta:later'), apps = c('cta:apps'), spend = c('cta:spend'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  const P1 = 1 - on(f, wider - 2, 8), P2 = on(f, wider - 2, 8) * (1 - on(f, month - 2, 8)), P3 = on(f, month - 2, 8)
  return (
    <g>
      <TallStage id="hce" f={f} />
      <g opacity={A}>
        <Sky id="hce" top={S0} bottom={S1} />
        {/* # P1: the $2.5B settlement split into $1B penalty + $1.5B refunds */}
        <g opacity={P1}>
          <g opacity={on(f, n25, 6)} transform={`translate(${CX} 620) scale(${pop(f, n25)})`}><rect x={-240} y={-70} width={480} height={140} rx={24} fill={INK} /><text y={-6} textAnchor="middle" fill={GOLD} style={{ font: '400 44px "Bebas Neue"' }}>AMAZON SETTLES · 2025</text><text y={50} textAnchor="middle" fill={WHITE} style={{ font: '400 70px "Bebas Neue"' }}>$2.5 BILLION</text></g>
          <g opacity={on(f, admitting, 6)}><Label x={CX} y={740} text="NO ADMISSION OF WRONGDOING" size={44} font="Bebas Neue" color={INK} /></g>
          <g opacity={on(f, n1, 6)} transform="translate(320 950)"><rect x={-150} y={-70} width={300} height={140} rx={20} fill={RED} /><text y={-6} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>$1B</text><text y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 38px "Bebas Neue"' }}>PENALTY</text></g>
          <g opacity={on(f, n15, 6)} transform="translate(680 950)"><rect x={-150} y={-70} width={300} height={140} rx={20} fill="#2FB58E" /><text y={-6} textAnchor="middle" fill={WHITE} style={{ font: '400 64px "Bebas Neue"' }}>$1.5B</text><text y={44} textAnchor="middle" fill={WHITE} style={{ font: '400 38px "Bebas Neue"' }}>BACK TO CUSTOMERS</text></g>
        </g>
        {/* # P2: the wider rule is struck down; a US map half-shaded with state rules; the maze stays */}
        <g opacity={P2}>
          <g opacity={on(f, rule, 6)} transform={`translate(${CX} 600)`}><rect x={-230} y={-90} width={460} height={180} rx={14} fill={WHITE} stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" fill={INK} style={{ font: '400 44px "Bebas Neue"' }}>"CLICK TO CANCEL" RULE</text><text y={40} textAnchor="middle" fill={'#2FB58E'} style={{ font: '400 40px "Bebas Neue"' }}>CANCEL AS EASY AS JOINING</text>
            <g opacity={on(f, struck, 4)} transform={`rotate(-12) scale(${pop(f, struck)})`}><rect x={-210} y={-50} width={420} height={100} rx={10} fill="none" stroke={RED} strokeWidth={10} /><text y={22} textAnchor="middle" fill={RED} style={{ font: '400 64px "Bebas Neue"' }}>STRUCK DOWN</text></g></g>
          <g opacity={on(f, half, 6)}>{Array.from({ length: 50 }, (_, k) => <rect key={k} x={210 + (k % 10) * 60} y={800 + Math.floor(k / 10) * 46} width={50} height={36} rx={6} fill={k % 9 < 5 ? BLUE : '#C9D3CE'} opacity={on(f, half + k * 0.3, 3)} />)}<text x={CX} y={1060} textAnchor="middle" fill={INK} style={{ font: '400 42px "Bebas Neue"' }}>{f >= states ? 'MORE THAN HALF OF STATES: OWN RULES' : ''}</text></g>
          <g opacity={on(f, allowed, 6)}><Label x={CX} y={1160} text="ELSEWHERE, THE MAZE IS ALLOWED" size={48} font="Bebas Neue" color={RED} /></g>
        </g>
        {/* # P3: bank statement with ticks and one big red CANCEL */}
        <g opacity={P3}>
          <g transform={`translate(${CX + 100} 760)`}><rect x={-230} y={-260} width={460} height={520} rx={16} fill={WHITE} stroke={INK} strokeWidth={4} /><text y={-200} textAnchor="middle" fill={INK} style={{ font: '400 46px "Bebas Neue"' }}>BANK STATEMENT</text>
            {[['MUSIC', true], ['GYM APP', false], ['CLOUD', true], ['VIDEO', false], ['NEWS', false]].map(([t, used], k) => <g key={k} opacity={on(f, statement + k * 3, 3)}><text x={-190} y={-120 + k * 70} fill={INK} style={{ font: '400 42px "Bebas Neue"' }}>{t as string}</text>{used ? <path d={`M140 ${-134 + k * 70} l14 14 l28 -28`} stroke="#2FB58E" strokeWidth={8} fill="none" /> : <g opacity={on(f, cancel, 6)}><rect x={90} y={-156 + k * 70} width={110} height={44} rx={22} fill={RED} /><text x={145} y={-125 + k * 70} textAnchor="middle" fill={WHITE} style={{ font: '400 30px "Bebas Neue"' }}>CANCEL</text></g>}</g>)}</g>
          <g opacity={on(f, companies, 6)}><Label x={CX + 100} y={1090} text="FOR SOME, THE MAZE IS THE DESIGN" size={44} font="Bebas Neue" color={RED} /></g>
          <Person f={f} who="buyer" beats={[[month, 'read', 'thinking'], [cancel, 'point', 'smiling'], [hard, 'explain', 'smug']]} x={140} y={1270} s={0.8} />
        </g>
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a checkout with a "PAY IN 4" button splitting a price into four small pieces */}
        <Sky id="hce2" top="#FFF0F5" bottom="#F5D6E3" />
        <g transform={`translate(${CX + 120} 780)`} opacity={on(f, pay, 6)}>
          <rect x={-240} y={-220} width={480} height={440} rx={26} fill={WHITE} stroke="#E7B7CB" strokeWidth={6} />
          <text y={-130} textAnchor="middle" fill={INK} style={{ font: '400 90px "Bebas Neue"' }}>$200</text>
          <g opacity={on(f, later, 6)}><rect x={-170} y={-60} width={340} height={80} rx={40} fill="#FF6FA3" /><text y={-6} textAnchor="middle" fill={WHITE} style={{ font: '400 46px "Bebas Neue"' }}>PAY LATER</text></g>
          {[0, 1, 2, 3].map((k) => <g key={k} opacity={on(f, apps + k * 3, 3)}><rect x={-200 + k * 102} y={70} width={92} height={70} rx={12} fill="#FFE1EC" /><text x={-154 + k * 102} y={118} textAnchor="middle" fill={INK} style={{ font: '400 36px "Bebas Neue"' }}>$50</text></g>)}
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [spend, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', INK, 150], [n25, 'A RECORD PAYOUT', GOLD, 130], [wider, 'BUT THE BIG RULE?', INK, 130], [depends, 'IT DEPENDS WHERE YOU LIVE', BLUE, 96], [month, 'ONCE A MONTH', INK, 140], [check, 'CHECK YOUR STATEMENT', BLUE, 116], [hard, 'NOT A MISTAKE', RED, 140], [next, 'NEXT VIDEO', INK, 120], [later, 'PAY-LATER APPS', '#FF6FA3', 130]]} />
      <Vignette id="hce" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const HARDCANCEL = [
  makePiece('hc-hook', 'Short hook (r100/r110): a mint garden scene; a phone with a glowing green JOIN button gets one tap and a tick (JOIN: ONE CLICK); on "cancelling" the screen opens into a giant top-down green hedge maze where a small blue you-dot wanders and grey dots of other people stop and give up (CANCEL: A MAZE); gold coins keep dripping down the side ($ STILL PAYING)', {
    canvas: 'tall', mood: 'light', Component: HcHook,
    beats: [...beat('s1', ['', 'signing', 'one', 'click', 'cancelling', 'maze']), ...beat('s2', ['', 'hard', 'cancel']), ...beat('s3', ['', 'person', 'gives', 'halfway', 'keeps', 'paying', 'plan']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:click', 'pop', 0.35], ['s1:cancelling', 'swish', 0.4], ['s3:keeps', 'cash', 0.3], ['s4:secret', 'chime', 0.4]] }),
  makePiece('hc-friction', 'Short: TRICK 1 — a green IN door swings easily, a red OUT door is wrapped in chains (SLOW ON PURPOSE); US REGULATORS v. AMAZON (2023): a small phone JOIN: 1–2 CLICKS vs a stack of four cancel pages (4 PAGES · 6 CLICKS · 15 OPTIONS); an ancient scroll reading "THE ILIAD" — A WAR THAT LASTED 10 YEARS; then the hedge maze where grey dots drop out at every turn (EVERY STEP = A CHANCE TO QUIT, MOST QUIT BEFORE THE LAST CLICK)', {
    canvas: 'tall', mood: 'light', Component: HcFriction,
    beats: [...beat('s5', ['', 'first', 'friction', 'easy', 'slow', 'purpose']), ...beat('s6', ['', '2023', 'regulators', 'sued', 'amazon', 'prime']), ...beat('s7', ['', 'joining', 'one', 'two', 'clicks']), ...beat('s8', ['', 'cancelling', '4', 'pages', '6', 'clicks', '15', 'options']), ...beat('s9', ['', 'inside', 'company', 'process', 'nickname', 'iliad', 'poem', 'war', 'ten', 'years']), ...beat('s10', ['', 'step', 'chance', 'give', 'keep']), ...beat('s10b', ['', 'longer', 'quit', 'last'])],
    sfx: [['s5:slow', 'thud', 0.35], ['s6:sued', 'impact', 0.4], ['s8:4', 'tick', 0.3], ['s8:15', 'thud', 0.4], ['s9:iliad', 'chime', 0.4], ['s10:give', 'pop', 0.3]] }),
  makePiece('hc-forget', 'Short: TRICK 2 — 1,000 AMERICANS as dots; a small grey $86 THEIR GUESS bar beside a red $219 THE REAL NUMBER bar that shoots up, a gold +$133 UNNOTICED badge, then 42% FORGOT ONE; TRICK 3 — a wallet that opens by itself as coins fly out, a crossed-out eye, a blue 72% ON AUTO-PAY badge and 74%: EASY TO FORGET', {
    canvas: 'tall', mood: 'light', Component: HcForget,
    beats: [...beat('s11', ['', 'second', 'forgetting']), ...beat('s12', ['', 'survey', '1000', 'guessed', '86', 'month']), ...beat('s13', ['', 'listed', 'real', '219', '133', 'notice']), ...beat('s14', ['', '42', 'forgotten', 'still']), ...beat('s15', ['', 'third', 'autopay', '72', 'automatically', 'leaves', 'seeing']), ...beat('s15b', ['', '74', 'easy', 'going'])],
    sfx: [['s11:forgetting', 'chime', 0.35], ['s12:86', 'pop', 0.3], ['s13:219', 'thud', 0.45], ['s14:42', 'pop', 0.35], ['s15:automatically', 'cash', 0.35], ['s15b:74', 'thud', 0.35]] }),
  makePiece('hc-end', 'Short twist + payoff + CTA: AMAZON SETTLES · 2025 — $2.5 BILLION, NO ADMISSION OF WRONGDOING, split into a red $1B PENALTY and a green $1.5B BACK TO CUSTOMERS; a "CLICK TO CANCEL" RULE card gets a red STRUCK DOWN stamp, a grid of states with more than half shaded (OWN RULES), ELSEWHERE, THE MAZE IS ALLOWED; a BANK STATEMENT with ticks and red CANCEL buttons on unused lines (FOR SOME, THE MAZE IS THE DESIGN); teaser — a $200 checkout with a pink PAY LATER button splitting into four $50 pieces', {
    canvas: 'tall', mood: 'light', Component: HcEnd,
    beats: [...beat('s16', ['', 'twist', '2025', 'amazon', '25', 'settle', 'admitting', 'wrong']), ...beat('s17', ['', '1', 'penalty', '15', 'customers']), ...beat('s18', ['', 'wider', 'rule', 'easy', 'struck', 'court']), ...beat('s19', ['', 'depends', 'live', 'half', 'states', 'rules']), ...beat('s19b', ['', 'places', 'maze', 'allowed']), ...beat('s20', ['', 'month', 'check', 'statement', 'cancel', 'use']), ...beat('s21', ['', 'hard', 'never', 'mistake', 'companies', 'design#2']), ...beat('cta', ['', 'next', 'pay', 'later', 'apps', 'spend', 'follow'])],
    sfx: [['s16:twist', 'chime', 0.4], ['s16:25', 'thud', 0.45], ['s17:15', 'cash', 0.35], ['s18:struck', 'impact', 0.4], ['s20:cancel', 'pop', 0.35], ['cta:apps', 'tick', 0.3]] }),
]
