// ============================================================
// SHORT — "Why Casinos Have No Clocks or Windows" (2026-11-18)
// Own world: a casino floor — deep crimson carpet, gold trim, rows of
// glowing slot machines; outside the door the sky changes from day to
// night.
// Visual hook (r100/r110): frame 0 = an open casino door with bright
// daylight behind you; on "walk out after dark" the same door shows a
// moon and stars. Then a big wall clock gets crossed out and a window
// is bricked up.
// Story (r118): Friedman (80 casinos, 600-page book) → keep your eyes on
// the games (gaze line; looking at the ceiling = coins leaking away) →
// low ceilings + maze (top-down path to EXIT past machines) → glare →
// twist: Friedman called the clock trick a MYTH, serious players asked,
// phones have clocks → new trick: playground design (Wynn, Roger
// Thomas: high ceilings, art, flowers, daylight) → lab study (bright =
// pleasant, maze = eager) → "have fun" → payoff.
// Sourced: Mental Floss; Wikipedia (Bill Friedman); Finlay et al. 2006.
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { lerp, on, pop, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Flash, Headline, Person, Sky, win } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const RED0 = '#5A0F1E', RED1 = '#1E0409', GOLD = '#F2C14E', CREAM = '#FFF4DC', WHITE = '#FFFFFF', TEAL = '#3FD0C9', PINK = '#FF5C8A', SKYD = '#8FD3FF'

// ------------------------------------------------------------ the world
// # one slot machine with a glowing screen; spin = reels flicker
const Slot: React.FC<{ x: number; y: number; s?: number; f: number; k?: number; o?: number; glare?: number }> = ({ x, y, s = 1, f, k = 0, o = 1, glare = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-200} width={140} height={200} rx={16} fill="#2A0A12" stroke={GOLD} strokeWidth={5} />
    <rect x={-56} y={-180} width={112} height={70} rx={8} fill={[PINK, TEAL, GOLD][k % 3]} opacity={0.7 + 0.3 * Math.sin(f / 4 + k)} />
    {[-34, 0, 34].map((xx, j) => <text key={j} x={xx} y={-130} textAnchor="middle" fill={WHITE} style={{ font: '400 40px "Bebas Neue"' }}>{['7', '★', '$'][(Math.floor(f / 6) + j + k) % 3]}</text>)}
    {glare > 0 && <path d="M-56 -180 L20 -180 L-56 -110 Z" fill={WHITE} opacity={0.85 * glare} />}
    <rect x={-50} y={-90} width={100} height={60} rx={8} fill="#3A1018" /><circle cx={80} cy={-150} r={10} fill={GOLD} /><path d="M80 -150 V-100" stroke={GOLD} strokeWidth={6} />
  </g>
)
const Row: React.FC<{ f: number; y: number; s?: number; o?: number; glare?: number }> = ({ f, y, s = 0.8, o = 1, glare = 0 }) => (
  <g opacity={o}>{[0, 1, 2, 3, 4].map((k) => <Slot key={k} x={140 + k * 180} y={y} s={s} f={f} k={k} glare={glare} />)}</g>
)
// # the casino door: day or night behind it (night 0..1)
const Door: React.FC<{ x: number; y: number; s?: number; night: number; o?: number }> = ({ x, y, s = 1, night, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-380} width={300} height={380} rx={10} fill={lerp(0, 1, night) > 0.5 ? '#0B1430' : SKYD} />
    <circle cx={60} cy={-290} r={46} fill={night > 0.5 ? CREAM : '#FFE066'} />
    {night > 0.5 && <circle cx={80} cy={-302} r={40} fill="#0B1430" />}
    {night > 0.5 && Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-120 + (k * 37) % 240} cy={-350 + (k * 53) % 200} r={4} fill={WHITE} />)}
    <rect x={-170} y={-400} width={340} height={400} rx={14} fill="none" stroke={GOLD} strokeWidth={14} />
    <text y={-420} textAnchor="middle" fill={GOLD} style={{ font: '400 48px "Bebas Neue"', letterSpacing: 6 }}>CASINO</text>
  </g>
)
const NoClock: React.FC<{ x: number; y: number; s?: number; f: number; cross: number; o?: number }> = ({ x, y, s = 1, f, cross, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={110} fill={CREAM} stroke={GOLD} strokeWidth={10} />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${Math.cos(k * Math.PI / 6) * 86} ${Math.sin(k * Math.PI / 6) * 86} L${Math.cos(k * Math.PI / 6) * 98} ${Math.sin(k * Math.PI / 6) * 98}`} stroke="#3A1018" strokeWidth={6} />)}
    <path d={`M0 0 L${Math.cos(f / 20) * 70} ${Math.sin(f / 20) * 70}`} stroke="#3A1018" strokeWidth={10} strokeLinecap="round" /><path d="M0 0 V-50" stroke="#3A1018" strokeWidth={12} strokeLinecap="round" />
    <path d={`M-120 -120 L${lerp(-120, 120, cross)} ${lerp(-120, 120, cross)}`} stroke={PINK} strokeWidth={22} strokeLinecap="round" />
  </g>
)
const Bricked: React.FC<{ x: number; y: number; s?: number; brick: number; o?: number }> = ({ x, y, s = 1, brick, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-110} width={220} height={220} fill={SKYD} /><circle cx={40} cy={-40} r={30} fill="#FFE066" />
    {Array.from({ length: 6 }, (_, r) => <g key={r} opacity={on(brick * 30, r * 4, 4)}>{[0, 1, 2].map((c) => <rect key={c} x={-110 + c * 74 - (r % 2) * 37} y={74 - r * 37} width={72} height={35} fill="#8A3A2A" stroke="#3A1010" strokeWidth={3} />)}</g>)}
    <rect x={-120} y={-120} width={240} height={240} fill="none" stroke={GOLD} strokeWidth={12} />
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const CzHook: React.FC<PieceProps> = ({ f, c }) => {
  const casino = c('s1:casino'), quick = c('s1:quick'), game = c('s1:game'), out = c('s1:out'), dark = c('s1:dark')
  const s2 = c('s2'), clocks = c('s2:clocks'), windows = c('s2:windows')
  const most = c('s3:most'), trick = c('s3:trick'), time = c('s3:time'), real = c('s3:real'), sneakier = c('s3:sneakier')
  const secret = c('s4:secret')
  const P1 = 1 - on(f, s2 - 2, 8), P2 = on(f, s2 - 2, 8)
  return (
    <g>
      <TallStage id="czh" f={f} />
      <Sky id="czh" top={RED0} bottom={RED1} />
      <g opacity={P1}>
        <Door x={CX + 150} y={1060} s={1} night={on(f, dark, 6)} />
        <Flash f={f} at={dark} col="#0B1430" k={0.25} />
        <g opacity={on(f, quick, 6)} transform={`translate(${CX + 150} 520) scale(${pop(f, quick)})`}><rect x={-160} y={-44} width={320} height={88} rx={44} fill={GOLD} /><text y={20} textAnchor="middle" fill={RED1} style={{ font: '400 58px "Bebas Neue"' }}>"JUST ONE GAME"</text></g>
        <Person f={f} who="buyer" beats={[[0, 'walkA', 'smiling', 'walkB', 10], [game, 'idle', 'smiling'], [dark, 'shock', 'shocked']]} x={lerp(170, 200, on(f, game, 20))} y={1270} s={0.85} />
      </g>
      <g opacity={P2}>
        <NoClock x={300} y={720} s={1} f={f} cross={on(f, clocks, 10)} />
        <Bricked x={720} y={720} s={1} brick={on(f, windows, 14)} />
        <g opacity={on(f, trick, 6)}><Row f={f} y={1200} s={0.75} /></g>
        <g opacity={on(f, real, 6)}><Label x={CX} y={930} text={f >= sneakier ? 'THE REAL STORY IS SNEAKIER' : 'THE REAL STORY…'} size={58} font="Bebas Neue" color={GOLD} /></g>
      </g>
      <Headline f={f} y={300} lines={[[casino, 'ONE QUICK GAME', GOLD, 140], [dark, '…OUT AFTER DARK', CREAM, 130], [s2, 'NO CLOCKS. NO WINDOWS.', GOLD, 100], [most, 'TO LOSE TRACK OF TIME?', CREAM, 100], [secret, 'THE SECRET', GOLD, 140]]} />
      <Vignette id="czh" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) THE CLASSIC DESIGN (s5–s11)
const CzClassic: React.FC<PieceProps> = ({ f, c }) => {
  const classic = c('s5:classic'), designed = c('s5:designed'), friedman = c('s5:friedman'), run = c('s5:run'), vegas = c('s5:vegas')
  const studied = c('s6:studied'), n80 = c('s6:80'), nevada = c('s6:nevada'), book = c('s6:book'), n600 = c('s6:600')
  const idea = c('s7:idea'), eyes = c('s7:eyes'), games = c('s7:games')
  const second = c('s8:second'), walls = c('s8:walls'), ceiling = c('s8:ceiling'), money = c('s8:money'), making = c('s8:making')
  const low = c('s9:low'), windows9 = c('s9:windows'), maze = c('s9:maze')
  const straight = c('s10:straight'), door = c('s10:door'), past = c('s10:past'), machines = c('s10:machines')
  const windows11 = c('s11:windows'), problem11 = c('s11:problem'), sunlight = c('s11:sunlight'), glare = c('s11:glare'), cards = c('s11:cards'), screens = c('s11:screens')
  const P1 = 1 - on(f, idea - 2, 8), P2 = on(f, idea - 2, 8) * (1 - on(f, low - 2, 8)), P3 = on(f, low - 2, 8) * (1 - on(f, windows11 - 2, 8)), P4 = on(f, windows11 - 2, 8)
  // # maze path points (top-down), the walker follows it
  const path: [number, number][] = [[160, 560], [160, 760], [440, 760], [440, 600], [720, 600], [720, 900], [300, 900], [300, 1080], [840, 1080]]
  const prog = on(f, straight, 70) * (path.length - 1)
  const seg = Math.min(path.length - 2, Math.floor(prog)), tt = prog - seg
  const wx = lerp(path[seg][0], path[seg + 1][0], tt), wy = lerp(path[seg][1], path[seg + 1][1], tt)
  const look = on(f, walls, 6) * (1 - on(f, low - 2, 6))
  return (
    <g>
      <TallStage id="czc" f={f} />
      <Sky id="czc" top={RED0} bottom={RED1} />
      {/* # P1: Friedman — a Vegas sign, Nevada map dots (80), a thick book */}
      <g opacity={P1}>
        <g opacity={on(f, designed, 6) * (1 - on(f, vegas, 6))} transform={`translate(${CX + 150} 720) scale(${pop(f, designed)})`}><rect x={-180} y={-130} width={360} height={260} rx={10} fill="#1B3A6B" stroke={CREAM} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-150 ${-90 + k * 60} H150`} stroke={CREAM} strokeWidth={2} opacity={0.5} />)}<rect x={-100} y={-60} width={200} height={120} fill="none" stroke={CREAM} strokeWidth={4} /><text y={180} textAnchor="middle" fill={CREAM} style={{ font: '400 44px "Bebas Neue"' }}>THE BLUEPRINT</text></g>
        <g opacity={on(f, vegas, 6) * (1 - on(f, studied, 6))} transform={`translate(${CX + 150} 720) scale(${pop(f, vegas)})`}><path d="M0 -170 L140 -40 L0 90 L-140 -40 Z" fill={CREAM} stroke={GOLD} strokeWidth={8} /><text y={-56} textAnchor="middle" fill={PINK} style={{ font: '400 44px "Bebas Neue"' }}>WELCOME TO</text><text y={0} textAnchor="middle" fill={RED0} style={{ font: '400 58px "Bebas Neue"' }}>LAS VEGAS</text></g>
        <g opacity={on(f, studied, 6)}>{Array.from({ length: 80 }, (_, k) => <circle key={k} cx={440 + (k % 10) * 46} cy={520 + Math.floor(k / 10) * 46} r={on(f, studied + k * 0.3, 3) * 14} fill={GOLD} />)}<text x={650} y={930} textAnchor="middle" fill={CREAM} style={{ font: '400 50px "Bebas Neue"' }}>{f >= nevada ? '80 NEVADA CASINOS' : '80 CASINOS'}</text></g>
        <g opacity={on(f, book, 6)} transform={`translate(${CX + 150} 1130) scale(${pop(f, book)})`}><rect x={-160} y={-60} width={320} height={120} rx={10} fill={GOLD} /><rect x={-160} y={-60} width={30} height={120} fill="#B8862E" /><text x={16} y={18} textAnchor="middle" fill={RED1} style={{ font: '400 56px "Bebas Neue"' }}>{f >= n600 ? '600+ PAGES' : 'HIS BOOK'}</text></g>
        <Person f={f} who="investor" beats={[[classic, 'idle', 'neutral'], [friedman, 'explain', 'smug'], [book, 'present', 'smug']]} x={170} y={1270} s={0.85} />
      </g>
      {/* # P2: eyes on the games — gaze line; looking up = coins leak away */}
      <g opacity={P2}>
        <Row f={f} y={1100} s={0.8} />
        <g transform={`translate(${CX} 640)`}>
          <path d="M-120 0 Q0 -80 120 0 Q0 80 -120 0 Z" fill={WHITE} stroke={GOLD} strokeWidth={6} />
          <circle cx={0} cy={lerp(20, -26, look)} r={36} fill={RED1} /><circle cx={10} cy={lerp(10, -36, look)} r={10} fill={WHITE} />
        </g>
        <path d={`M${CX} 700 L${CX} 900`} stroke={GOLD} strokeWidth={8} strokeDasharray="16 12" opacity={on(f, eyes, 6) * (1 - look)} />
        {/* # coins leak from a jar while you look away */}
        <g opacity={on(f, money, 6)}>{Array.from({ length: 6 }, (_, k) => { const t = ((f - money) / 20 + k / 6) % 1; return <circle key={k} cx={820} cy={lerp(560, 860, t)} r={22} fill={GOLD} opacity={1 - t} /> })}<Label x={820} y={930} text="MONEY NOT MADE" size={44} font="Bebas Neue" color={GOLD} /></g>
      </g>
      {/* # P3: top-down maze from the floor to EXIT, lined with machines */}
      <g opacity={P3}>
        <g opacity={on(f, low, 6)}><rect x={80} y={480} width={840} height={30} fill={GOLD} opacity={0.6} /><Label x={CX} y={470} text="LOW CEILINGS" size={44} font="Bebas Neue" color={GOLD} /></g>
        <polyline points={path.map((p) => p.join(',')).join(' ')} fill="none" stroke={CREAM} strokeWidth={40} strokeLinejoin="round" opacity={0.18 * on(f, maze, 6)} />
        {path.slice(1, -1).map(([x, y], k) => <g key={k} opacity={on(f, maze + k, 4)}><rect x={x - 26} y={y - 70} width={52} height={50} rx={8} fill={[PINK, TEAL, GOLD][k % 3]} /></g>)}
        <g opacity={on(f, straight, 6)}><circle cx={wx} cy={wy} r={24} fill={WHITE} stroke={RED1} strokeWidth={5} /></g>
        <g opacity={on(f, door, 6)} transform="translate(860 1080)"><rect x={-60} y={-40} width={120} height={80} rx={10} fill="#2FB58E" /><text y={16} textAnchor="middle" fill={WHITE} style={{ font: '400 44px "Bebas Neue"' }}>EXIT</text></g>
        <g opacity={on(f, machines, 6)}><Label x={CX} y={1210} text="PAST MORE MACHINES" size={56} font="Bebas Neue" color={GOLD} /></g>
      </g>
      {/* # P4: glare — a window's sun rays wash out the screens */}
      <g opacity={P4}>
        <g transform="translate(220 640)"><rect x={-110} y={-130} width={220} height={260} fill={SKYD} stroke={GOLD} strokeWidth={10} /><circle cx={30} cy={-40} r={40} fill="#FFE066" /></g>
        <g opacity={on(f, glare, 8)}>{[0, 1, 2].map((k) => <path key={k} d={`M${300} ${560 + k * 60} L${940} ${900 + k * 120}`} stroke="#FFE066" strokeWidth={40} opacity={0.25} />)}</g>
        <Row f={f} y={1180} s={0.8} glare={on(f, glare, 8)} />
        <g opacity={on(f, problem11, 6) * (1 - on(f, glare, 6))}><Label x={660} y={640} text="ANOTHER PROBLEM…" size={56} font="Bebas Neue" color={PINK} /></g>
        <g opacity={on(f, cards, 6)}><Label x={700} y={700} text="CAN'T SEE THE SCREEN" size={50} font="Bebas Neue" color={CREAM} /></g>
      </g>
      <Headline f={f} y={300} lines={[[classic, 'THE CLASSIC CASINO', GOLD, 120], [friedman, 'BILL FRIEDMAN', CREAM, 140], [idea, 'EYES ON THE GAMES', GOLD, 130], [walls, 'LOOK AWAY = LOST MONEY', PINK, 104], [low, 'NO WINDOWS. A MAZE.', GOLD, 116], [straight, 'NO STRAIGHT PATH OUT', CREAM, 110], [sunlight, 'SUNLIGHT = GLARE', GOLD, 130]]} />
      <Vignette id="czc" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) TWIST + THE NEW TRICK (s12–s20)
const CzTwist: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s12:twist'), clock12 = c('s12:clock'), myth = c('s12:myth')
  const serious = c('s13:serious'), players = c('s13:players'), go = c('s13:go'), escape = c('s13:escape'), world = c('s13:world')
  const today = c('s14:today'), matters = c('s14:matters'), manager = c('s14:manager'), everyone14 = c('s14:everyone'), phone = c('s14:phone')
  const found = c('s15:found'), newT = c('s15:new'), newest = c('s15:newest'), opposite = c('s15:opposite')
  const roger = c('s16:roger'), wynn = c('s16:wynn'), high = c('s16:high'), art = c('s16:art'), flowers = c('s16:flowers'), daylight = c('s16:daylight')
  const relax = c('s17:relax'), cave = c('s17:cave')
  const lab = c('s18:lab'), bright = c('s18:bright'), pleasant = c('s18:pleasant'), maze = c('s18:maze'), eager = c('s18:eager'), gamble = c('s18:gamble')
  const choose = c('s19:choose'), good = c('s19:good'), focused = c('s19:focused')
  const admitted = c('s20:admitted'), job = c('s20:job'), reminds = c('s20:reminds'), fun = c('s20:fun')
  const P1 = 1 - on(f, found - 2, 8), P2 = on(f, found - 2, 8) * (1 - on(f, lab - 2, 8)), P3 = on(f, lab - 2, 8)
  return (
    <g>
      <TallStage id="czt" f={f} />
      <Sky id="czt" top={RED0} bottom={RED1} />
      {/* # P1: MYTH stamp on the clock; players ask; phone clock */}
      <g opacity={P1}>
        <NoClock x={CX + 160} y={640} s={0.9} f={f} cross={1} o={1 - on(f, today - 2, 6)} />
        <g opacity={on(f, myth, 4) * (1 - on(f, today - 2, 6))} transform={`translate(${CX + 160} 640) rotate(-12) scale(${pop(f, myth)})`}><rect x={-150} y={-56} width={300} height={112} rx={10} fill="none" stroke={TEAL} strokeWidth={10} /><text y={32} textAnchor="middle" fill={TEAL} style={{ font: '400 100px "Bebas Neue"' }}>MYTH</text></g>
        <g opacity={on(f, players, 6) * (1 - on(f, today - 2, 6))} transform={`translate(${CX + 160} 900) scale(${pop(f, players)})`}><rect x={-200} y={-50} width={400} height={100} rx={40} fill={CREAM} /><path d="M-60 50 L-90 90 L-20 50" fill={CREAM} /><text y={18} textAnchor="middle" fill={RED1} style={{ font: '400 50px "Bebas Neue"' }}>"TAKE THE CLOCK AWAY!"</text></g>
        <g opacity={on(f, escape, 6) * (1 - on(f, today - 2, 6))}><Label x={CX + 160} y={1040} text="ESCAPE THE REAL WORLD" size={52} font="Bebas Neue" color={GOLD} /></g>
        {/* # today: a phone showing the time */}
        <g opacity={on(f, today, 6)} transform={`translate(${CX + 160} 760) scale(${pop(f, today)})`}>
          <rect x={-110} y={-200} width={220} height={400} rx={30} fill="#111" stroke="#444" strokeWidth={5} /><rect x={-96} y={-182} width={192} height={364} rx={18} fill="#1B2A4A" />
          <text y={-40} textAnchor="middle" fill={WHITE} style={{ font: '400 110px "Bebas Neue"' }}>2:47</text><g opacity={on(f, everyone14, 6)}><text y={120} textAnchor="middle" fill={GOLD} style={{ font: '400 40px "Bebas Neue"' }}>IN EVERY POCKET</text></g><text y={20} textAnchor="middle" fill={SKYD} style={{ font: '400 40px "Bebas Neue"' }}>AM</text>
        </g>
        <Person f={f} who="investor" beats={[[twist, 'think', 'thinking'], [myth, 'crossNoA', 'smug', 'crossNoB', 10], [players, 'shrug', 'neutral'], [today, 'phone', 'neutral'], [phone, 'point', 'smiling']]} x={170} y={1270} s={0.85} />
      </g>
      {/* # P2: the playground casino — high ceiling, art, flowers, daylight */}
      <g opacity={P2}>
        <g opacity={on(f, high, 6)}><path d="M120 1200 V560 Q500 360 880 560 V1200" fill="none" stroke={GOLD} strokeWidth={10} /></g>
        <g opacity={on(f, art, 6)}><rect x={380} y={560} width={240} height={160} fill={CREAM} stroke={GOLD} strokeWidth={10} /><path d="M400 700 L470 620 L530 680 L570 640 L600 700 Z" fill={TEAL} /><circle cx={560} cy={600} r={18} fill={PINK} /></g>
        <g opacity={on(f, flowers, 6)}>{[260, 740].map((x, k) => <g key={k} transform={`translate(${x} 1060)`}><path d="M-40 0 L40 0 L28 90 H-28 Z" fill={GOLD} />{[-30, 0, 30].map((dx, j) => <g key={j}><path d={`M${dx / 2} 0 L${dx} -90`} stroke="#2FB58E" strokeWidth={6} /><circle cx={dx} cy={-100} r={22} fill={[PINK, WHITE, PINK][j]} /></g>)}</g>)}</g>
        <g opacity={on(f, daylight, 8)}>{[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 200} 420 L${200 + k * 240} 1200`} stroke="#FFE066" strokeWidth={60} opacity={0.12} />)}</g>
        <g opacity={on(f, newest, 6) * (1 - on(f, roger, 6))}><Label x={CX} y={820} text="THE NEWEST CASINOS" size={56} font="Bebas Neue" color={CREAM} /></g>
        <g opacity={on(f, roger, 6)}><Label x={CX} y={820} text={f >= wynn ? 'ROGER THOMAS · WYNN' : 'ROGER THOMAS'} size={52} font="Bebas Neue" color={CREAM} /></g>
        <Person f={f} who="investorF" beats={[[found, 'idle', 'neutral'], [daylight, 'relax', 'smiling'], [relax, 'leanBack', 'smiling']]} x={CX} y={1270} s={0.8} />
      </g>
      {/* # P3: the lab study — two screens, two meters */}
      <g opacity={P3}>
        {[[0, bright, 'BRIGHT STYLE', SKYD, 'PLEASANT', pleasant, TEAL], [1, maze, 'DARK MAZE', '#2A0A12', 'EAGER TO GAMBLE', eager, PINK]].map(([k, at, t, bg, meter, mAt, mc]) => (
          <g key={k as number} opacity={on(f, at as number, 6)} transform={`translate(${(k as number) === 0 ? 290 : 710} 700)`}>
            <rect x={-170} y={-130} width={340} height={230} rx={14} fill={bg as string} stroke={GOLD} strokeWidth={6} />
            {(k as number) === 0 ? <circle cx={80} cy={-60} r={30} fill="#FFE066" /> : [0, 1, 2].map((j) => <rect key={j} x={-130 + j * 90} y={-60} width={60} height={110} rx={6} fill={[PINK, TEAL, GOLD][j]} opacity={0.7} />)}
            <text y={150} textAnchor="middle" fill={CREAM} style={{ font: '400 46px "Bebas Neue"' }}>{t as string}</text>
            <g opacity={on(f, mAt as number, 6)}><rect x={-150} y={190} width={300} height={40} rx={20} fill="#3A1018" /><rect x={-150} y={190} width={300 * 0.85 * on(f, mAt as number, 16)} height={40} rx={20} fill={mc as string} /><text y={290} textAnchor="middle" fill={mc as string} style={{ font: '400 44px "Bebas Neue"' }}>{meter as string}</text></g>
          </g>
        ))}
        <g opacity={on(f, choose, 6)}><Label x={CX} y={1130} text={f >= focused ? 'FEEL GOOD — OR STAY FOCUSED?' : 'THEY HAD TO CHOOSE'} size={52} font="Bebas Neue" color={GOLD} /></g>
        <g opacity={on(f, fun, 6)} transform={`translate(${CX} 1220) scale(${pop(f, fun)})`}><rect x={-200} y={-46} width={400} height={92} rx={46} fill={PINK} /><text y={18} textAnchor="middle" fill={WHITE} style={{ font: '400 56px "Bebas Neue"' }}>"HAVE FUN!"</text></g>
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', GOLD, 150], [myth, 'IT\'S A MYTH', TEAL, 140], [serious, 'PLAYERS ASKED FOR IT', CREAM, 110], [today, 'EVERY PHONE HAS A CLOCK', GOLD, 100], [found, 'A NEW TRICK', PINK, 140], [opposite, 'THE OPPOSITE', GOLD, 140], [relax, 'A PLACE TO RELAX', TEAL, 130], [lab, 'ONE LAB STUDY', CREAM, 130], [admitted, 'COMFORT HAS A JOB', PINK, 120]]} />
      <Vignette id="czt" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) PAYOFF + CTA (s21–s22, cta)
const CzEnd: React.FC<PieceProps> = ({ f, c }) => {
  const missing = c('s21:missing'), clock = c('s21:clock'), never = c('s21:never'), trick = c('s21:trick')
  const real = c('s22:real'), wherever = c('s22:wherever'), look = c('s22:look'), interesting = c('s22:interesting'), time = c('s22:time')
  const cta = c('cta'), next = c('cta:next'), casinos = c('cta:casinos'), free = c('cta:free'), drinks = c('cta:drinks'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  return (
    <g>
      <TallStage id="cze" f={f} />
      <g opacity={A}>
        <Sky id="cze" top={RED0} bottom={RED1} />
        <NoClock x={CX} y={640} s={0.8} f={f} cross={1} o={1 - on(f, real, 8)} />
        {/* # wherever you look: sparkles everywhere pull the eye; the clock is tiny in the corner */}
        <g opacity={on(f, real, 6)}>
          <Row f={f} y={1180} s={0.8} />
          {Array.from({ length: 10 }, (_, k) => { const x = 140 + (k * 97) % 720, y = 520 + (k * 131) % 420, tw = Math.abs(Math.sin(f / 5 + k)); return <g key={k} opacity={on(f, wherever + k, 4)} transform={`translate(${x} ${y}) scale(${0.6 + 0.5 * tw})`}><path d="M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8 Z" fill={[GOLD, PINK, TEAL][k % 3]} /></g> })}
          <g opacity={on(f, time, 6)}><NoClock x={880} y={480} s={0.25} f={f} cross={0} /><Label x={720} y={560} text="THE TIME →" size={36} font="Bebas Neue" color={CREAM} /></g>
        </g>
        <Person f={f} who="buyer" beats={[[missing, 'think', 'thinking'], [real, 'lookFar', 'thinking'], [interesting, 'celebrate', 'smiling']]} x={150} y={1270} s={0.8} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a waiter's tray with a free cocktail */}
        <Sky id="cze2" top="#1A0F2E" bottom="#07040D" />
        <g transform={`translate(${CX + 120} 820)`} opacity={on(f, drinks - 4, 6)}>
          <ellipse cy={120} rx={220} ry={30} fill="#C0C0C0" />
          <path d="M-70 -120 H70 L0 0 Z" fill={PINK} opacity={0.8} stroke={CREAM} strokeWidth={5} /><path d="M0 0 V100 M-50 110 H50" stroke={CREAM} strokeWidth={8} />
          <circle cx={40} cy={-120} r={16} fill="#2FB58E" />
        </g>
        <g opacity={on(f, free, 6)} transform={`translate(${CX + 120} 520) scale(${pop(f, free)})`}><rect x={-110} y={-50} width={220} height={100} rx={20} fill={GOLD} /><text y={22} textAnchor="middle" fill={RED1} style={{ font: '400 70px "Bebas Neue"' }}>FREE</text></g>
        <Person f={f} who="investorF" beats={[[cta, 'idle', 'thinking'], [free, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={160} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[missing, 'THE CLOCK WAS NEVER IT', CREAM, 100], [real, 'THE REAL TRICK', GOLD, 140], [wherever, 'WHEREVER YOU LOOK…', PINK, 120], [interesting, 'SOMETHING MORE FUN', GOLD, 116], [next, 'NEXT VIDEO', CREAM, 120], [drinks, 'FREE CASINO DRINKS', GOLD, 116]]} />
      <Vignette id="cze" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const CASINOCLOCK = [
  makePiece('cz-hook', 'Short hook (r100/r110): a crimson casino; you walk in through a gold CASINO door with bright daylight behind it ("JUST ONE GAME"); on "dark" the same doorway flips to a night sky with a moon and stars (…OUT AFTER DARK); then a big wall clock gets crossed out and a sunny window is bricked up row by row (NO CLOCKS. NO WINDOWS.), slot machines glow below (THE REAL STORY IS SNEAKIER)', {
    canvas: 'tall', mood: 'dark', Component: CzHook,
    beats: [...beat('s1', ['', 'casino', 'quick', 'game', 'out', 'dark']), ...beat('s2', ['', 'clocks', 'windows']), ...beat('s3', ['', 'most', 'trick', 'time', 'real', 'sneakier']), ...beat('s4', ['', 'secret'])],
    sfx: [['s1:dark', 'impact', 0.45], ['s2:clocks', 'swish', 0.35], ['s2:windows', 'thud', 0.35], ['s4:secret', 'chime', 0.4]] }),
  makePiece('cz-classic', 'Short: BILL FRIEDMAN — a WELCOME TO LAS VEGAS sign, 80 gold dots (80 NEVADA CASINOS), a gold book (600+ PAGES); a giant eye stares down at a row of slot machines (EYES ON THE GAMES), and when it looks up at the ceiling coins leak away (MONEY NOT MADE); a top-down maze lined with machines that a walker winds through to the EXIT (NO STRAIGHT PATH OUT); a sunny window throws glare rays across the slot screens (SUNLIGHT = GLARE)', {
    canvas: 'tall', mood: 'dark', Component: CzClassic,
    beats: [...beat('s5', ['', 'classic', 'designed', 'friedman', 'run', 'vegas']), ...beat('s6', ['', 'studied', '80', 'nevada', 'book', '600']), ...beat('s7', ['', 'idea', 'eyes', 'games']), ...beat('s8', ['', 'second', 'walls', 'ceiling', 'money', 'making']), ...beat('s9', ['', 'low', 'windows', 'maze']), ...beat('s10', ['', 'straight', 'door', 'past', 'machines']), ...beat('s11', ['', 'windows', 'problem', 'sunlight', 'glare', 'cards', 'screens'])],
    sfx: [['s5:friedman', 'pop', 0.35], ['s6:80', 'tick', 0.3], ['s6:600', 'thud', 0.4], ['s8:money', 'cash', 0.35], ['s9:maze', 'swish', 0.35], ['s11:glare', 'ding', 0.35]] }),
  makePiece('cz-twist', 'Short twist: a teal MYTH stamp on the crossed-out clock; a speech bubble "TAKE THE CLOCK AWAY!" (PLAYERS ASKED FOR IT, ESCAPE THE REAL WORLD); a phone showing 2:47 AM (EVERY PHONE HAS A CLOCK); then the playground casino — a high gold arch, art, pink flowers, beams of daylight (ROGER THOMAS · WYNN, A PLACE TO RELAX); the lab study — BRIGHT STYLE with a PLEASANT meter vs DARK MAZE with an EAGER TO GAMBLE meter; "HAVE FUN!"', {
    canvas: 'tall', mood: 'dark', Component: CzTwist,
    beats: [...beat('s12', ['', 'twist', 'clock', 'myth']), ...beat('s13', ['', 'serious', 'players', 'go', 'escape', 'world']), ...beat('s14', ['', 'today', 'matters', 'manager', 'everyone', 'phone']), ...beat('s15', ['', 'found', 'new', 'newest', 'opposite']), ...beat('s16', ['', 'roger', 'wynn', 'high', 'art', 'flowers', 'daylight']), ...beat('s17', ['', 'relax', 'cave']), ...beat('s18', ['', 'lab', 'bright', 'pleasant', 'maze', 'eager', 'gamble']), ...beat('s19', ['', 'choose', 'good', 'focused']), ...beat('s20', ['', 'admitted', 'job', 'reminds', 'fun'])],
    sfx: [['s12:twist', 'chime', 0.4], ['s12:myth', 'thud', 0.45], ['s14:phone', 'pop', 0.35], ['s16:daylight', 'riser', 0.3], ['s18:eager', 'ding', 0.35], ['s20:fun', 'pop', 0.35]] }),
  makePiece('cz-end', 'Short payoff + CTA: THE REAL TRICK — sparkles pop up all over the casino floor wherever you look, while a tiny clock sits far in the corner (SOMETHING MORE FUN); teaser — a silver tray with a pink cocktail and a gold FREE tag (FREE CASINO DRINKS)', {
    canvas: 'tall', mood: 'dark', Component: CzEnd,
    beats: [...beat('s21', ['', 'missing', 'clock', 'never', 'trick']), ...beat('s22', ['', 'real', 'wherever', 'look', 'interesting', 'time']), ...beat('cta', ['', 'next', 'casinos', 'free', 'drinks', 'follow'])],
    sfx: [['s22:wherever', 'ding', 0.35], ['cta:free', 'cash', 0.4]] }),
]
