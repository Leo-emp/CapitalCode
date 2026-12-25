// ============================================================
// "Is the 9-to-5 Keeping You Poor?" (2026-12-22) — HOOK, s1–s6. Owner-written script, used verbatim.
// Shot per phrase, hard cuts, glossy toy-box city. Feeling arc: you sprint toward a sunny hill house, a chain yanks
// you back and the ball on the chain is your own SALARY envelope (surprise) → you wonder → the 40-hour week at the
// desk → one payday at the end of a long month → the salary arrives and grumpy bills march it straight out the door
// (sting, played funny) → a crowd hurries past a tiny glowing coin-seed in the pavement and only you stop (open
// question: the seed is the "asset" paid off later).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, Steam } from '../story/kit'
import {
  INK, TEAL, TEAL_D, TEAL_L, AMB, AMB_D, AMB_L, COR, COR_D, COR_L, PLUM, PLUM_D, PLUM_L, MINT, MINT_D, MINT_L, CREAM, CREAM_D, STEEL, STEEL_D, WOOD, WOOD_D, NAVY, BB,
  pop, spring, fin, push, wob, arc, P, beat, S, Block, Shadow, Label, Note, Coin, Pay, Bill, Clock, Phone, Plant, Room, CityWin, Desk,
} from './kit'
import { Birds, Fence, Flowers, Windmill, Mailbox, Butterfly, Shelf, HangLamp, Bunting, Espresso, PastryCase, ChalkBoard, Bookcase, Cabinet, DeskLamp, Mug, Tray, Stickies, Rug, CoatRack, Mirror, Console, UmbrellaStand, Cat, Sofa, StreetLamp, BusStop, Hydrant, Planter, Shopfront, Pigeon } from './sets'

// ------------------------------------------------------------ sky + rolling hills (outdoor shots)
const Hills: React.FC<{ id: string; top?: string; bot?: string }> = ({ id, top = '#7CC8FF', bot = '#FFF0D0' }) => (
  <g>
    <defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#${id}-s)`} />
    {[[170, 230, 1], [760, 170, 1.3], [520, 360, 0.8]].map(([cx, cy, s], i) => <g key={i} fill="#FFFFFF" opacity={0.92} transform={`translate(${cx} ${cy}) scale(${s})`}><ellipse rx={110} ry={32} /><ellipse cx={44} cy={-22} rx={64} ry={30} /><ellipse cx={-40} cy={-12} rx={50} ry={24} /></g>)}
    <path d="M0 980 Q260 820 560 940 T1080 900 V1920 H0Z" fill="#9AD6A8" />
    <path d="M0 1120 Q300 1010 620 1100 T1080 1060 V1920 H0Z" fill="#6FC08A" />
    <path d="M0 1300 Q400 1220 1080 1290 V1920 H0Z" fill="#4FA874" />
  </g>
)

// # tiny round tree
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = MINT }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-8} y={-60} width={16} height={60} fill={WOOD_D} stroke={INK} strokeWidth={4} /><circle cy={-96} r={50} fill={c} stroke={INK} strokeWidth={5} /><path d="M-26 -120 q14 -16 32 -10" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
)

// # shot 1: you sprint for the sunny house on the hill; a chain yanks you back; the ball is your SALARY envelope
const Chain: React.FC<{ f: number; s1: number; limitation: number; paid: number; next: number }> = ({ f, s1, limitation, paid, next }) => {
  const run = clamp01((f - s1) / Math.max(1, limitation - s1))
  const yank = clamp01((f - limitation) / 6)
  const hx = lerp(380, 600, easeInOut(run)) - 70 * yank
  const hero = P(hx, 1500, 1.25)
  const pose = act(f, [[s1, 'runA', 'smiling'], [s1 + 6, 'runB', 'smiling'], [s1 + 12, 'runA', 'smiling'], [s1 + 18, 'runB', 'smiling'], [s1 + 24, 'runA', 'smiling'], [limitation, 'oops', 'shocked'], [paid, 'facepalm', 'worried']])
  const anchor = { x: 190, y: 1420 }
  const ankle = { x: hx - 20, y: 1490 }
  const sag = lerp(90, 0, yank)
  const reveal = pop(f, paid, 8)
  return <Shot cam={push(f, s1, next, 520, 1060, 1.05, 1.12)}>
    <Hills id="na" />
    <Rays id="na-r" x={900} y={420} angle={-34} len={1500} n={5} color="#FFF6C8" o={0.22} />
    <circle cx={900} cy={420} r={110} fill="#FFF1A8" />
    {/* the dream: a sunny house on the far hill with a coin tree */}
    <g transform="translate(860 930)"><ellipse cx={0} cy={-80} rx={190} ry={150} fill={AMB_L} opacity={0.55} />
      <Block x={-100} y={-150} w={200} h={150} c={CREAM} r={10} /><path d="M-124 -146 L0 -240 L124 -146Z" fill={COR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-26} y={-80} width={52} height={80} rx={6} fill={TEAL} stroke={INK} strokeWidth={4} /><rect x={42} y={-120} width={40} height={40} rx={6} fill={AMB_L} stroke={INK} strokeWidth={4} /></g>
    <Windmill x={1010} y={890} s={0.55} f={f} at={s1} />
    <Fence x={700} y={950} w={330} s={0.6} />
    <Tree x={680} y={940} s={0.8} /><Tree x={740} y={960} s={0.6} c={MINT_D} />
    <Birds f={f} at={s1} y={300} n={3} speed={7} />
    {/* a little road leading to it */}
    <path d="M300 1920 Q520 1300 820 940" stroke={CREAM_D} strokeWidth={90} fill="none" strokeLinecap="round" opacity={0.8} />
    <Tree x={120} y={1180} s={1.1} c={MINT_D} /><Mailbox x={900} y={1330} s={1.1} />
    <Flowers x={60} y={1640} s={1.3} /><Flowers x={1000} y={1620} s={1.3} seed={2} /><Flowers x={760} y={1250} s={0.9} seed={1} /><Flowers x={330} y={1240} s={0.8} seed={3} />
    <Butterfly f={f} at={s1} x={640} y={1120} />
    {/* the chain: sagging links from the stake to your ankle, tight on the yank */}
    {Array.from({ length: 12 }, (_, i) => { const t = i / 11; const x = lerp(anchor.x + 60, ankle.x, t), y = lerp(anchor.y - 30, ankle.y, t) + Math.sin(t * Math.PI) * sag
      return <ellipse key={i} cx={x} cy={y} rx={22} ry={13} fill="none" stroke={STEEL_D} strokeWidth={9} transform={`rotate(${i % 2 ? 90 : 0} ${x} ${y})`} /> })}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the ball at the end of the chain: a heavy iron ball that turns into the teal SALARY envelope */}
    <g transform={`translate(${anchor.x} ${anchor.y - 60}) scale(1.5)`}>
      <Shadow x={0} y={70} rx={120} o={0.3} />
      <g opacity={1 - reveal}><circle r={80} fill={STEEL_D} stroke={INK} strokeWidth={7} /><path d="M-40 -46 q20 -20 50 -14" stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <g transform={`scale(${lerp(0.6, 1.05, reveal) * clamp01(spring(f, paid, 12) || 0.0001)})`} opacity={reveal}><Pay x={0} y={0} s={1.1} rot={-8} /></g>
    </g>
    {/* motion streaks while running, a jolt burst on the yank */}
    {run < 1 && run > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${hx - 140 - i * 30} ${1080 + i * 60} h-80`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
    {yank > 0 && yank < 1 && <g transform={`translate(${ankle.x} ${ankle.y})`} opacity={1 - yank}>{[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M0 -30 V-70" stroke={AMB} strokeWidth={8} strokeLinecap="round" transform={`rotate(${r})`} />)}</g>}
    <Grade id="na-g" tint="#FFE8A0" tintO={0.05} vig={0.26} />
  </Shot>
}

// # shot 2: think about it — you at a café window with a coffee, a thought cloud shows a clock and a coin on a see-saw
const Think: React.FC<{ f: number; s2: number; next: number }> = ({ f, s2, next }) => {
  const tilt = wob(f, s2 + 6, 14, 30)
  return <Shot cam={push(f, s2, next, 540, 1000, 1.08, 1.14)}>
    <Room id="nb" wall={['#FFD9C2', '#FFF3E8']} floor={['#9A6A8A', '#6A4A66']} fy={1320}>
      <CityWin id="nb-w" x={760} y={600} w={420} h={480} kind="dusk" />
      <Bunting y={120} />
      <ChalkBoard x={220} y={470} />
      <Shelf x={60} y={760} w={360} kind="cups" /><Shelf x={60} y={930} w={360} kind="jars" />
      <HangLamp x={420} len={150} f={f} at={s2} c={COR} />
    </Room>
    {/* counter + stool */}
    <Block x={60} y={1150} w={960} h={50} c={WOOD} r={12} />
    <rect x={90} y={1200} width={900} height={120} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    <Espresso x={180} y={1150} f={f} at={s2} /><PastryCase x={830} y={1150} />
    <Cast who="hero" pose={act(f, [[s2, 'think', 'thinking'], [s2 + 10, 'scratchHead', 'thinking']])} at={P(380, 1460, 1.25)} f={f} />
    <g transform="translate(560 1130)"><rect x={-34} y={-70} width={68} height={70} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M34 -50 q30 0 30 22 q0 22 -30 22" stroke={INK} strokeWidth={6} fill="none" /><Steam f={f} at={s2} x={0} y={-80} s={0.6} /></g>
    {/* thought cloud: a see-saw with a big clock on one side and a small coin on the other */}
    <g opacity={pop(f, s2, 8)} transform={`translate(560 520) scale(${clamp01(spring(f, s2, 12))})`}>
      {[[-230, 120, 18], [-200, 190, 12]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy + 200} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}
      <path d="M-260 60 Q-300 -60 -180 -100 Q-120 -190 0 -160 Q120 -200 190 -110 Q300 -80 270 40 Q300 150 160 160 Q60 210 -60 170 Q-200 200 -260 60Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${-12 + tilt})`}>
        <rect x={-200} y={40} width={400} height={18} rx={8} fill={WOOD} stroke={INK} strokeWidth={5} />
        <Clock x={-130} y={-30} s={0.7} t={fin(f, s2, next) * 0.4} />
        <Coin x={140} y={20} s={1.1} />
      </g>
      <path d="M-30 140 L0 70 L30 140Z" fill={STEEL} stroke={INK} strokeWidth={5} />
    </g>
    <Grade id="nb-g" tint="#FFC8A0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 3: forty hours a week at the desk: the wall clock whirls, five day-bars fill, a coin drops into a tiny jar
const Week: React.FC<{ f: number; s3: number; forty: number; week: number; money: number; next: number }> = ({ f, s3, forty, week, money, next }) => {
  const days = [0, 1, 2, 3, 4]
  const drop = clamp01((f - money) / 10)
  return <Shot cam={push(f, s3, next, 540, 1000, 1.04, 1.09)}>
    <Room id="nc" wall={['#BFE6E2', '#EAF7F4']} floor={['#8C97AD', '#5E6880']} fy={1310}>
      <Clock x={240} y={330} s={1.2} t={fin(f, s3, next)} />
      <Stickies x={180} y={600} />
      <Shelf x={60} y={860} w={320} kind="books" />
      <HangLamp x={560} len={90} f={f} at={s3} c={TEAL} />
      {/* the week planner board: five columns fill like progress bars (no day words, just bars + a 40 HRS label) */}
      <g transform="translate(700 420)">
        <Block x={-250} y={-170} w={500} h={340} c={CREAM} r={16} />
        <rect x={-250} y={-170} width={500} height={60} rx={16} fill={TEAL} stroke={INK} strokeWidth={5} />
        <text y={-126} textAnchor="middle" fill={CREAM} style={BB(42)}>THIS WEEK</text>
        {days.map((d) => { const fill = clamp01((f - (s3 + d * 6)) / 10); return <g key={d} transform={`translate(${-190 + d * 95} 140)`}>
          <rect x={-30} y={-220} width={60} height={220} rx={10} fill={CREAM_D} stroke={INK} strokeWidth={4} />
          <rect x={-30} y={-220 * fill} width={60} height={220 * fill} rx={10} fill={AMB} stroke={INK} strokeWidth={4} />
        </g> })}
      </g>
      <Label x={700} y={680} text="40 HOURS" bg={AMB} o={pop(f, forty, 6)} s={clamp01(spring(f, forty, 12))} />
    </Room>
    <Bookcase x={960} y={1310} s={0.85} /><Rug x={520} y={1560} rx={420} c={TEAL_L} />
    <Desk x={560} y={1150} w={700} screen={<g><rect x={-110} y={-60} width={220} height={20} rx={6} fill={TEAL} />{[0, 1, 2].map((r) => <rect key={r} x={-110} y={-24 + r * 30} width={160 + ((r * 37) % 60)} height={14} rx={6} fill={STEEL} />)}</g>} />
    <g transform="translate(300 1300)"><rect x={-90} y={-170} width={40} height={190} rx={14} fill={TEAL_D} stroke={INK} strokeWidth={5} /><Block x={-90} y={-30} w={190} h={40} c={TEAL} r={12} /><rect x={-6} y={10} width={12} height={110} fill={STEEL_D} /><path d="M-70 130 H80" stroke={STEEL_D} strokeWidth={12} strokeLinecap="round" /></g>
    <Cast who="hero" pose={act(f, [[s3, 'typeSit', 'neutral'], [week, 'typeSit', 'worried'], [money, 'typeSit', 'neutral']])} at={P(300, 1450, 1.2)} f={f} />
    {/* tiny jar on the desk, one coin drops in on "money" */}
    <g transform="translate(830 1144)"><path d="M-40 -90 L40 -90 L46 0 L-46 0Z" fill={TEAL_L} fillOpacity={0.6} stroke={INK} strokeWidth={5} /><rect x={-46} y={-104} width={92} height={18} rx={6} fill={COR} stroke={INK} strokeWidth={4} />
      {drop > 0 && <Coin x={0} y={lerp(-260, -24, Math.min(1, drop * 1.1))} s={0.9} spin={drop * 6} />}</g>
    <DeskLamp x={440} y={1144} s={0.9} /><Mug x={740} y={1144} f={f} at={s3} c={COR} />
    <Grade id="nc-g" tint="#E0FFF4" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 4: paid once a month: a giant month calendar; the days tick off one by one, only the last square is PAYDAY
const Month: React.FC<{ f: number; s4: number; once: number; month: number; next: number }> = ({ f, s4, once, month, next }) => {
  const cells = Array.from({ length: 30 }, (_, i) => i)
  const ticked = (i: number) => clamp01((f - (s4 + i * 0.9)) / 4)
  return <Shot cam={push(f, s4, next, 540, 980, 1.02, 1.08)}>
    <Room id="nd" wall={['#E3D6F5', '#F6F0FF']} floor={['#C88A58', '#94603A']} fy={1330}>
      <g transform="translate(540 700)">
        <Block x={-430} y={-420} w={860} h={760} c={CREAM} r={22} />
        <rect x={-430} y={-420} width={860} height={110} rx={22} fill={PLUM} stroke={INK} strokeWidth={6} />
        {[-300, 300].map((rx) => <g key={rx}><rect x={rx - 12} y={-450} width={24} height={60} rx={10} fill={STEEL} stroke={INK} strokeWidth={4} /></g>)}
        <text y={-342} textAnchor="middle" fill={CREAM} style={BB(70)}>ONE MONTH</text>
        {cells.map((i) => { const cx = -360 + (i % 6) * 144, cy = -250 + Math.floor(i / 6) * 120; const last = i === 29; const t = ticked(i)
          return <g key={i} transform={`translate(${cx} ${cy})`}>
            <rect x={-60} y={-48} width={120} height={100} rx={12} fill={last ? (f >= once ? AMB : CREAM_D) : CREAM_D} stroke={INK} strokeWidth={4} />
            {!last && t > 0 && <path d={`M-30 -22 L${-30 + 60 * t} ${-22 + 48 * t} M30 -22 L${30 - 60 * t} ${-22 + 48 * t}`} stroke={COR} strokeWidth={8} strokeLinecap="round" />}
          </g> })}
        {/* the payday envelope pops on the last square */}
        <g transform="translate(360 330)" opacity={pop(f, once, 6)}><g transform={`scale(${0.55 * clamp01(spring(f, once, 12))}) rotate(-8)`}><Pay x={0} y={0} /></g></g>
      </g>
    </Room>
    <Rug x={600} y={1600} rx={400} c={PLUM_L} />
    <Cat x={830} y={1500} s={1.1} f={f} at={s4} />
    <Cabinet x={1000} y={1340} s={0.7} />
    <Cast who="hero" pose={act(f, [[s4, 'armsCrossed', 'neutral'], [once, 'pointUp', 'shocked'], [month, 'shrug', 'worried']])} at={P(220, 1500, 1.15)} f={f} />
    <Label x={760} y={1250} text="ONCE A MONTH" bg={AMB} o={pop(f, month, 6)} s={0.9 * clamp01(spring(f, month, 10))} />
    <Grade id="nd-g" tint="#D8C8FF" tintO={0.04} vig={0.28} />
  </Shot>
}

// # shot 5: the salary arrives through the mail slot — grumpy bills are already waiting and march the notes out the door
const Arrive: React.FC<{ f: number; s5: number; salary: number; arrives: number; most: number; somewhere: number; go: number; next: number }> = ({ f, s5, salary, arrives, most, somewhere, go, next }) => {
  const slide = clamp01((f - salary) / 10)
  const words = ['RENT', 'CAR', 'CARD', 'PHONE']
  const bx = [540, 685, 830, 975]
  const leave = (i: number) => clamp01((f - (go - 8 + (3 - i) * 5)) / 12)
  return <Shot cam={push(f, s5, next, 540, 1000, 1.04, 1.1)}>
    <Room id="ne" wall={['#FFE2B0', '#FFF6E2']} floor={['#B9845A', '#8A5A3A']} fy={1320}>
      {/* the front door with a mail slot */}
      <g transform="translate(870 960)"><Block x={-150} y={-560} w={300} h={560} c={TEAL} r={14} />
        <rect x={-110} y={-500} width={220} height={190} rx={12} fill={TEAL_D} stroke={INK} strokeWidth={4} /><rect x={-110} y={-280} width={220} height={230} rx={12} fill={TEAL_D} stroke={INK} strokeWidth={4} />
        <rect x={-70} y={-330} width={140} height={22} rx={6} fill={AMB_D} stroke={INK} strokeWidth={4} /><circle cx={110} cy={-260} r={14} fill={AMB} stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(180 330)"><rect x={-100} y={-70} width={200} height={140} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} /><circle cx={30} cy={-10} r={24} fill={AMB} /><path d="M-80 50 L-20 -10 L30 40 L60 10 L90 50Z" fill={MINT} /></g>
      <Mirror x={540} y={560} />
      <Shelf x={380} y={300} w={300} kind="mixed" />
      {/* stairs going up on the far left */}
      <path d="M0 1310 V900 H60 V960 H120 V1020 H180 V1080 H240 V1140 H300 V1200 H360 V1310Z" fill={CREAM_D} stroke={INK} strokeWidth={4} opacity={0.6} />
    </Room>
    <Console x={560} y={1320} />
    <CoatRack x={1040} y={1330} s={0.8} /><UmbrellaStand x={690} y={1330} />
    {/* doormat */}
    <ellipse cx={870} cy={1380} rx={200} ry={40} fill={COR_L} stroke={INK} strokeWidth={5} />
    {/* the salary envelope slides through the slot and lands in your hands */}
    {slide > 0 && f < most + 6 && <Pay x={lerp(870, 420, slide)} y={arc({ x: 0, y: 640 }, { x: 0, y: 960 }, slide, 160).y} s={0.9} rot={lerp(30, -6, slide)} />}
    <Cast who="hero" pose={act(f, [[s5, 'idle', 'neutral'], [arrives, 'celebrate', 'smiling'], [most, 'shock', 'shocked'], [somewhere, 'despair', 'worried'], [go, 'emptyPockets', 'worried']])} at={P(300, 1520, 1.2)} f={f} />
    {/* the queue of grumpy bills: already there, they hop up on "most" */}
    {words.map((w, i) => { const up = pop(f, most + i * 3, 8); const l = leave(i)
      const x = lerp(bx[i], 900, l), y = lerp(1330, 1210, up) - Math.abs(Math.sin(l * Math.PI * 3)) * 40
      return <g key={w}>
        <Bill x={x} y={y} s={1.0} o={1 - clamp01((l - 0.8) * 5)} word={w} c={[COR, PLUM, COR_D, TEAL_D][i]} grab={pop(f, somewhere + i * 3, 6)} rot={wob(f, most + i * 3, 6, 20)} />
        {f >= somewhere + i * 3 && l < 0.85 && <Note x={x + 100} y={y - 140} s={0.6} rot={-16} legs={l * 20} />}
      </g> })}
    <Grade id="ne-g" tint="#FFD8A0" tintO={0.05} vig={0.3} />
  </Shot>
}

// # shot 6: the part most people overlook: a busy crowd hurries past a tiny glowing coin-seed in the pavement; only you stop
const Overlook: React.FC<{ f: number; s6: number; part: number; overlook: number; next: number }> = ({ f, s6, part, overlook, next }) => {
  const glow = pop(f, part, 10)
  const walkers = [['guest', 0], ['roomie', 1], ['guest2', 2]] as const
  return <Shot cam={push(f, s6, next, 600, 1180, 1.02, 1.12)}>
    <defs><linearGradient id="nf-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0F0" /><stop offset="1" stopColor="#EAF6FF" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1340} fill="url(#nf-s)" />
    {/* city blocks */}
    {[[0, 380, 260, TEAL], [250, 300, 230, PLUM_L], [470, 440, 250, AMB_L], [710, 340, 370, COR_L]].map(([x, y, w, c], i) => <g key={i}>
      <Block x={Number(x)} y={Number(y)} w={Number(w)} h={1340 - Number(y)} c={String(c)} r={6} />
      {Array.from({ length: 4 }, (_, r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={Number(x) + 22 + k * (Number(w) - 44) / 3} y={Number(y) + 50 + r * 150} width={(Number(w) - 44) / 3 - 16} height={100} rx={8} fill="#FFFFFF" opacity={0.55} stroke={INK} strokeWidth={3} />))}
    </g>)}
    {[[0, 260, COR], [250, 230, TEAL], [470, 250, PLUM], [710, 370, AMB]].map(([x, w, c], i) => <Shopfront key={i} x={Number(x)} y={1320} w={Number(w)} c={String(c)} />)}
    <Birds f={f} at={s6} y={200} n={4} dir={-1} speed={8} />
    <rect x={0} y={1330} width={1080} height={590} fill="#D8D2DE" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 150} 1340 l-60 580`} stroke="#BDB4C6" strokeWidth={5} />)}
    <rect x={0} y={1320} width={1080} height={22} fill={CREAM} stroke={INK} strokeWidth={4} />
    <StreetLamp x={60} y={1360} s={0.9} /><BusStop x={880} y={1350} s={0.8} /><Planter x={250} y={1350} s={0.8} /><Hydrant x={1010} y={1700} s={1.1} />
    {/* commuters marching past looking at phones */}
    {walkers.map(([w, i]) => { const x = lerp(1150 + i * 260, 600 + i * 260, clamp01((f - s6) / Math.max(1, next - s6 + 20)))
      return <Cast key={w} who={w} pose={act(f, [[s6, i % 2 ? 'walkA' : 'walkB', 'neutral'], [s6 + 7, i % 2 ? 'walkB' : 'walkA', 'neutral'], [s6 + 14, i % 2 ? 'walkA' : 'walkB', 'neutral'], [s6 + 21, i % 2 ? 'walkB' : 'walkA', 'neutral'], [s6 + 28, i % 2 ? 'walkA' : 'walkB', 'neutral'], [s6 + 35, i % 2 ? 'walkB' : 'walkA', 'neutral'], [s6 + 42, i % 2 ? 'walkA' : 'walkB', 'neutral'], [s6 + 49, i % 2 ? 'walkB' : 'walkA', 'neutral']])} at={P(x, 1400 + i * 14, 0.8)} f={f} flip /> })}
    {/* the glowing coin-seed in a pavement crack */}
    <g transform="translate(470 1440) scale(1.6)">
      <ellipse rx={180 * glow} ry={60 * glow} fill={AMB_L} opacity={0.55 * glow} />
      <path d="M-70 10 l30 -10 l20 14 l30 -12 l40 8" stroke={INK} strokeWidth={5} fill="none" />
      <g transform={`scale(${lerp(0.4, 1, glow)})`}><path d="M0 0 V-80" stroke={MINT_D} strokeWidth={9} strokeLinecap="round" />
        <path d="M0 -50 Q-50 -80 -70 -50 Q-40 -30 0 -50Z" fill={MINT} stroke={INK} strokeWidth={4} />
        <Coin x={24} y={-100} s={0.9} /></g>
    </g>
    <Pigeon x={840} y={1700} f={f} at={s6} /><Pigeon x={140} y={1730} f={f} at={s6 + 5} flip />
    <Cast who="hero" pose={act(f, [[s6, 'walkA', 'neutral'], [part, 'stop', 'thinking'], [overlook, 'reachDown', 'smiling']])} at={P(260, 1570, 1.3)} f={f} />
    <Grade id="nf-g" tint="#E0F4FF" tintO={0.04} vig={0.3} />
  </Shot>
}

// ============================================================ HOOK piece (s1–s6)
const NineHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), limitation = c('s1:limitation'), paid = c('s1:paid')
  const s2 = c('s2'), s3 = c('s3'), forty = c('s3:forty'), week = c('s3:week'), money = c('s3:money')
  const s4 = c('s4'), once = c('s4:once'), month = c('s4:month')
  const s5 = c('s5'), salary = c('s5:salary'), arrives = c('s5:arrives'), most = c('s5:most'), somewhere = c('s5:somewhere'), go = c('s5:go')
  const s6 = c('s6'), part = c('s6:part'), overlook = c('s6:overlook'), end = c('s7')
  const shot = cut(f, [[s1, 'chain'], [s2, 'think'], [s3, 'week'], [s4, 'month'], [s5, 'arrive'], [s6, 'overlook']] as [number, string][])
  if (shot === 'chain') return <Chain f={f} s1={s1} limitation={limitation} paid={paid} next={s2} />
  if (shot === 'think') return <Think f={f} s2={s2} next={s3} />
  if (shot === 'week') return <Week f={f} s3={s3} forty={forty} week={week} money={money} next={s4} />
  if (shot === 'month') return <Month f={f} s4={s4} once={once} month={month} next={s5} />
  if (shot === 'arrive') return <Arrive f={f} s5={s5} salary={salary} arrives={arrives} most={most} somewhere={somewhere} go={go} next={s6} />
  return <Overlook f={f} s6={s6} part={part} overlook={overlook} next={end} />
}

export const NINE_HOOK = [
  makePiece('nine-hook', '9-to-5 hook: you sprint toward a sunny house on a hill but a chain yanks you back, and the iron ball on the chain turns into your teal SALARY envelope; at a café window a thought cloud tips a see-saw with a big clock against a small coin; at the office desk the wall clock whirls, five day-bars fill, 40 HOURS pops and one coin drops in a tiny jar; a giant ONE MONTH calendar ticks off every day and only the last square holds the payday envelope; the salary slides through the mail slot into your hands but grumpy RENT, CAR, CARD and PHONE bills grab the notes and march them out; a crowd hurries past a tiny glowing coin-seed in a pavement crack and only you stop and reach for it',
    { canvas: 'tall', mood: 'light', Component: NineHook,
      beats: [...beat('s1', ['', 'limitation', 'paid']), ...beat('s2', ['']), ...beat('s3', ['', 'forty', 'week', 'money']), ...beat('s4', ['', 'once', 'month']), ...beat('s5', ['', 'salary', 'arrives', 'most', 'somewhere', 'go']), ...beat('s6', ['', 'part', 'overlook'])],
      scenes: [
        S('s1', 'chained run', ['hills', 'sunny house', 'road', 'trees', 'chain', 'salary ball', 'sun rays']),
        S('s2', 'cafe thought', ['cafe counter', 'coffee', 'dusk window', 'thought cloud', 'see-saw', 'clock', 'coin']),
        S('s3', 'forty-hour desk', ['wall clock', 'week board', 'desk', 'monitor', 'jar', 'coin', 'plant']),
        S('s4', 'one month calendar', ['month calendar', 'crossed days', 'payday envelope', 'plant']),
        S('s5', 'bills take the salary', ['front door', 'mail slot', 'salary envelope', 'grumpy bills', 'walking notes', 'doormat', 'picture']),
        S('s6', 'overlooked seed', ['city blocks', 'pavement', 'commuters', 'glowing coin seed', 'crack']),
      ], sfx: [] }),
]
