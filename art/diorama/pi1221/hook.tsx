// ============================================================
// "7 Realistic Ways to Earn Passive Income" (2026-12-21) — HOOK, s1–s5. Owner-written script, used verbatim.
// Shot per phrase (rule r165), hard cuts, every shot a full dressed set. Feeling arc: the dread of income that
// stops with you (tension) → the idea of a machine that keeps paying (turn) → seven doors to try (curiosity).
// Open loop: the MONEY MACHINE you start building at s3 is finished and humming at the payoff (end.tsx, s35).
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, Rays, LightPool, Steam, handOf, type At } from '../story/kit'
import {
  INK, GOLD, GOLD_D, GOLD_L, MINT, MINT_D, TEAL, TEAL_D, PEACH, CORAL, CREAM, PLUM, NAVY, WOOD, WOOD_D, BB,
  pop, spring, fin, push, wob, arc, Shadow, Label, Coin, Jar, Phone, Laptop, Calendar, Plant, Picture, Window, Room,
  FloorLamp, Shelf, Rug, Clock, Mug, Desk, MoneyMachine, NumDoor, Hallway,
} from './props'

const P = (x: number, y: number, s = 1.3): At => ({ x, y, scale: s })
export const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// ------------------------------------------------------------ shot A: you at work, coins hop from the laptop into your jar
const Work: React.FC<{ f: number; s1: number; stop: number; tomorrow: number; next: number }> = ({ f, s1, stop, tomorrow, next }) => {
  const hero = P(330, 1400, 1.25)
  // # typing until "stop", then you throw your hands off the keyboard and lean back
  const pose = act(f, [[s1, 'typeSit', 'neutral'], [stop, 'leanBack', 'smiling']])
  // # coins hop out of the laptop into the jar every 4 frames — only while you are still typing
  const coins = [0, 1].map((k) => s1 + k * 4 - 2).filter((a) => a < stop)
  return <Shot cam={push(f, s1, next, 560, 1000, 1.16, 1.22)}>
    <Room id="hA" wall={['#7FC4C8', '#D8F0EA']} floor={['#C49470', '#A87652']} floorY={1240} wains="#5FA8AC">
      <Window id="hAw" x={760} y={470} w={340} h={380} kind="day" />
      <Picture x={200} y={420} w={180} h={140} art="hills" />
      <Shelf x={250} y={700} w={300} />
      <Calendar x={500} y={430} s={0.95} page={f >= tomorrow ? 'TUE' : 'MON'} head={f >= tomorrow ? 'TOMORROW' : 'TODAY'} prev="MON" flip={pop(f, tomorrow, 10)} />
      <Clock x={980} y={180} s={0.7} h={9} m={5} />
    </Room>
    <Plant x={980} y={1250} s={1.3} />
    <FloorLamp x={90} y={1250} s={1.1} />
    {/* office chair behind you */}
    <rect x={240} y={1060} width={180} height={200} rx={30} fill={NAVY} stroke={INK} strokeWidth={6} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Desk x={610} y={1180} w={560} />
    <Laptop x={560} y={1176} s={0.9} glow={f < stop ? 1 : 0.4}>
      <rect x={-130} y={-80} width={260} height={30} rx={6} fill={TEAL} /><text x={0} y={-58} textAnchor="middle" fill="#FFF" style={BB(26)}>WORK</text>
      {[-30, 0, 30, 60].map((y, i) => <rect key={i} x={-120} y={y - 10} width={i % 2 ? 180 : 230} height={14} rx={7} fill="#C8D8E4" />)}
    </Laptop>
    <Mug x={380} y={1172} s={0.75} c={CORAL} />
    <Steam f={f} at={s1} x={380} y={1110} s={0.6} />
    {/* the PAY jar fills a little with each hop; after "stop" nothing more comes */}
    <Jar x={780} y={1176} s={0.75} fill={0.35 + 0.08 * coins.filter((a) => f >= a + 10).length} label="PAY" />
    {coins.map((a, k) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Coin key={k} {...arc({ x: 600, y: 1030 }, { x: 780, y: 1040 }, t, 120)} s={0.8} spin={t * 6} /> : null })}
    {/* on "stop": a tiny OFF switch flips on the laptop lid area */}
    <Label x={600} y={880} text="STOP" bg={CORAL} ink="#FFF" o={pop(f, stop, 6) * (1 - pop(f, tomorrow, 8))} s={0.7 * spring(f, stop, 10)} />
    <Grade id="hA-g" tint="#FFD8A0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ------------------------------------------------------------ shot B: phone on the kitchen table, your income line drops to flat
const Flat: React.FC<{ f: number; does: number; stop2: number; too: number; next: number }> = ({ f, does, stop2, too, next }) => {
  // # income chart: a rising line that falls on "stop" and flatlines on "too"
  const drop = fin(f, stop2, too + 12)
  const pts = [[-50, 40], [-30, 18], [-10, 6], [10, -14], [30, -30]].map(([x, y], i) => [x, i < 3 ? y : lerp(y, 60, drop)])
  const flat = pop(f, too, 8)
  return <Shot cam={push(f, does, next, 540, 900, 1.0, 1.07)}>
    {/* kitchen: tiled wall, window over the sink, shelf with jars, hanging pans */}
    <rect x={0} y={0} width={1080} height={1100} fill="#F4E6D2" />
    {Array.from({ length: 14 }, (_, r) => Array.from({ length: 10 }, (_, k) => <rect key={`${r}-${k}`} x={k * 110 + (r % 2) * 55 - 55} y={r * 80} width={104} height={74} rx={6} fill="#FFFFFF" opacity={0.45} />))}
    <Window id="hBw" x={760} y={330} w={320} h={300} kind="dusk" curtain={TEAL} />
    <rect x={60} y={230} width={360} height={16} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    {[100, 180, 260, 340].map((jx, i) => <g key={jx}><rect x={jx - 26} y={150} width={52} height={80} rx={10} fill={['#F6C453', '#F0675A', '#7FD3A8', '#8FD8D2'][i]} stroke={INK} strokeWidth={4} opacity={0.9} /><rect x={jx - 30} y={140} width={60} height={16} rx={4} fill={WOOD} stroke={INK} strokeWidth={3} /></g>)}
    {[140, 260].map((px) => <g key={px}><line x1={px} y1={330} x2={px} y2={380} stroke={INK} strokeWidth={4} /><circle cx={px} cy={430} r={50} fill="#3A3A48" stroke={INK} strokeWidth={5} /><rect x={px - 8} y={360} width={16} height={30} fill={WOOD_D} /></g>)}
    {/* table top (wood) filling the lower frame */}
    <path d="M-40 1000 L1120 1000 L1120 1920 L-40 1920Z" fill={WOOD} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M-40 ${1060 + i * 120} Q540 ${1040 + i * 120} 1120 ${1070 + i * 120}`} stroke={WOOD_D} strokeWidth={4} opacity={0.5} fill="none" />)}
    <rect x={-40} y={990} width={1160} height={20} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    {/* cold coffee, keys, a bill under a fridge-magnet, a pen */}
    <Mug x={190} y={1240} s={1.1} c={TEAL} />
    <g transform="translate(860 1220) rotate(10)"><rect x={-90} y={-60} width={180} height={120} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><rect x={-70} y={-40} width={100} height={12} fill="#C8C8D0" /><rect x={-70} y={-16} width={140} height={10} fill="#E0E0E6" /><rect x={-70} y={4} width={120} height={10} fill="#E0E0E6" /><text x={40} y={44} fill={CORAL} style={BB(30)}>DUE</text></g>
    <g transform="translate(280 1400) rotate(-20)"><circle r={24} fill="none" stroke={GOLD_D} strokeWidth={8} /><rect x={14} y={-8} width={70} height={16} rx={6} fill={GOLD} stroke={INK} strokeWidth={3} /></g>
    {/* the phone, big, centred: INCOME app */}
    <Phone x={540} y={1060} s={2.3} rot={-4} glow={1}>
      <rect x={-62} y={-116} width={124} height={40} fill={flat > 0.5 ? CORAL : MINT_D} />
      <text y={-88} textAnchor="middle" fill="#FFF" style={BB(24)}>INCOME</text>
      <path d={`M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`} fill="none" stroke={flat > 0.5 ? CORAL : MINT_D} strokeWidth={5} strokeLinejoin="round" />
      {flat > 0 && <path d={`M30 60 L52 60`} stroke={CORAL} strokeWidth={5} opacity={flat} />}
      <text y={-36} textAnchor="middle" fill={flat > 0.5 ? CORAL : INK} style={BB(40)}>{flat > 0.5 ? '$0' : f >= stop2 ? '$...' : '+$'}</text>
      <rect x={-50} y={80} width={100} height={12} rx={6} fill="#DDE4EE" />
    </Phone>
    <Grade id="hB-g" tint="#FFB890" tintO={0.06} vig={0.4} />
  </Shot>
}

// ------------------------------------------------------------ shot C: your whole house balanced on ONE wooden stilt
const Stilt: React.FC<{ f: number; s2: number; relying: number; next: number }> = ({ f, s2, relying, next }) => {
  const sway = wob(f, relying, 5, 40) + wob(f, s2, 2, 20)
  const hero = P(735, 808, 0.62)
  return <Shot cam={push(f, s2, next, 560, 860, 1.3, 1.38)}>
    {/* sky, far mountains, clouds, birds */}
    <defs><linearGradient id="hC-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0F2" /><stop offset="1" stopColor="#FFE4C8" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#hC-sky)" />
    <circle cx={880} cy={260} r={80} fill="#FFF2B0" opacity={0.9} />
    {[[180, 240], [700, 380]].map(([cx, cy], i) => <g key={i} fill="#FFFFFF" opacity={0.92}><ellipse cx={cx} cy={cy} rx={110} ry={34} /><ellipse cx={cx + 50} cy={cy - 22} rx={70} ry={30} /><ellipse cx={cx - 50} cy={cy - 10} rx={50} ry={24} /></g>)}
    {[[300, 330], [340, 350], [380, 325]].map(([bx, by], i) => <path key={i} d={`M${bx - 14} ${by} q14 -12 14 0 q0 -12 14 0`} stroke={INK} strokeWidth={4} fill="none" />)}
    {/* far detail: hot-air balloons, extra cloud bands, a kite */}
    {[[160, 560, CORAL], [900, 640, TEAL]].map(([bx, by, c], i) => <g key={i} transform={`translate(${bx} ${Number(by) + wob(f, s2, 6, 60)})`}><ellipse rx={70} ry={84} fill={String(c)} stroke={INK} strokeWidth={5} /><path d="M-70 0 Q0 30 70 0 M-40 -76 Q-30 0 -20 70 M40 -76 Q30 0 20 70" stroke={INK} strokeWidth={3} fill="none" opacity={0.4} /><path d="M-20 76 L-16 120 M20 76 L16 120" stroke={INK} strokeWidth={3} /><rect x={-22} y={118} width={44} height={34} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} /></g>)}
    {[[60, 470, 160], [420, 520, 220], [1000, 470, 150], [260, 700, 130], [800, 760, 170]].map(([cx, cy, w], i) => <g key={i} fill="#FFFFFF" opacity={0.75}><ellipse cx={cx} cy={cy} rx={w} ry={w * 0.22} /><ellipse cx={Number(cx) + w * 0.35} cy={Number(cy) - w * 0.15} rx={w * 0.5} ry={w * 0.22} /></g>)}
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${120 + i * 110} H1080`} stroke="#FFFFFF" strokeWidth={14} opacity={0.08} />)}
    <path d="M0 1100 L180 820 L340 1000 L520 760 L760 1040 L920 840 L1080 980 V1500 H0Z" fill="#B8A8D8" />
    <path d="M140 880 L180 820 L220 880 Q180 860 140 880Z M480 820 L520 760 L560 820 Q520 800 480 820Z M880 900 L920 840 L960 900 Q920 880 880 900Z" fill="#FFFFFF" />
    {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${30 + i * 78} ${1215 + (i % 3) * 18})`}><rect x={-4} y={0} width={8} height={30} fill={WOOD_D} /><circle cy={-10} r={24} fill={i % 2 ? '#5FA06E' : '#6FB07E'} stroke={INK} strokeWidth={3} /></g>)}
    <path d="M0 1240 Q300 1100 560 1220 Q820 1320 1080 1180 V1920 H0Z" fill="#7FBF8E" />
    {/* the deep valley below (river) */}
    <path d="M300 1920 Q420 1500 540 1440 Q660 1500 780 1920Z" fill="#5AA0C8" />
    <path d="M380 1920 Q470 1560 540 1500" stroke="#BFE6F6" strokeWidth={8} fill="none" opacity={0.7} />
    {/* the one stilt and the wobbling house on top */}
    <g transform={`rotate(${sway} 540 1440)`}>
      <rect x={520} y={830} width={40} height={620} fill={WOOD} stroke={INK} strokeWidth={6} />
      {[960, 1120, 1280].map((ty) => <path key={ty} d={`M524 ${ty} l32 -8`} stroke={WOOD_D} strokeWidth={4} />)}
      <Label x={540} y={1150} text="JOB" bg={GOLD} s={0.8} />
      {/* platform + house */}
      <rect x={330} y={810} width={480} height={30} rx={6} fill={WOOD_D} stroke={INK} strokeWidth={6} />
      {[350, 790].map((px) => <g key={px}><rect x={px - 5} y={740} width={10} height={72} fill={WOOD_D} /></g>)}<rect x={340} y={736} width={460} height={10} rx={4} fill={WOOD} stroke={INK} strokeWidth={3} />
      <rect x={380} y={560} width={320} height={250} fill={PEACH} stroke={INK} strokeWidth={6} />
      <path d="M350 566 L540 420 L730 566Z" fill={CORAL} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={430} y={620} width={80} height={80} rx={6} fill="#FFE39A" stroke={INK} strokeWidth={4} />
      <rect x={600} y={660} width={70} height={150} rx={6} fill={TEAL} stroke={INK} strokeWidth={5} />
      <rect x={640} y={430} width={34} height={80} fill={WOOD_D} stroke={INK} strokeWidth={4} />
      <Cast who="hero" pose={act(f, [[s2, 'nervous', 'worried'], [relying, 'shock', 'shocked']])} at={hero} f={f} shadow={false} />
    </g>
    <Grade id="hC-g" tint="#FFE0B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ------------------------------------------------------------ shot D: ONE tap labelled JOB fills your bucket, then sputters
const Tap: React.FC<{ f: number; just: number; income: number; next: number }> = ({ f, just, income, next }) => {
  const hero = P(760, 1420, 1.3)
  const pose = act(f, [[just, 'point', 'neutral'], [income, 'shock', 'worried']])
  // # coins drip from the tap every 6 frames until "income", then one last dribble
  const drips = Array.from({ length: 4 }, (_, k) => just + k * 6).filter((a) => a < income)
  return <Shot cam={push(f, just, next, 560, 1000, 1.1, 1.16)}>
    {/* garden wall of warm bricks with ivy, sky above, flower beds */}
    <rect x={0} y={0} width={1080} height={500} fill="#BFE6F6" />
    <ellipse cx={240} cy={200} rx={120} ry={34} fill="#FFFFFF" /><ellipse cx={290} cy={176} rx={70} ry={30} fill="#FFFFFF" />
    <rect x={0} y={360} width={1080} height={960} fill="#D98A62" />
    {Array.from({ length: 16 }, (_, r) => Array.from({ length: 9 }, (_, k) => <rect key={`${r}-${k}`} x={k * 130 + (r % 2) * 65 - 65} y={360 + r * 60} width={124} height={54} rx={4} fill={(r + k) % 3 ? '#E09A72' : '#C87850'} stroke="#000" strokeOpacity={0.08} strokeWidth={3} />))}
    <rect x={0} y={340} width={1080} height={30} fill="#B86A48" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M${60 + i * 26} 370 q${(i % 2 ? 20 : -20)} ${60 + i * 12} 0 ${120 + i * 20}`} stroke={MINT_D} strokeWidth={6} fill="none" /><ellipse cx={60 + i * 26} cy={420 + i * 22} rx={16} ry={10} fill={MINT_D} /></g>)}
    <path d="M0 1320 H1080 V1920 H0Z" fill="#8FC48E" />
    {[[120, 1330], [900, 1330], [1000, 1360]].map(([bx, by], i) => <g key={i} transform={`translate(${bx} ${by})`}><ellipse rx={90} ry={44} fill={MINT_D} stroke={INK} strokeWidth={4} />{[-40, 0, 40].map((dx) => <circle key={dx} cx={dx} cy={-30} r={14} fill={[CORAL, GOLD, '#E27FB0'][i]} stroke={INK} strokeWidth={3} />)}</g>)}
    {/* the one gold tap on the wall */}
    <g transform="translate(330 760)">
      <rect x={-40} y={-70} width={80} height={60} rx={10} fill={GOLD_D} stroke={INK} strokeWidth={6} />
      <path d="M-20 -20 L-20 40 Q-20 70 10 70 L60 70 L60 110 L20 110" fill="none" stroke={GOLD} strokeWidth={36} strokeLinecap="round" />
      <path d="M-20 -20 L-20 40 Q-20 70 10 70 L60 70 L60 110" fill="none" stroke={INK} strokeWidth={4} opacity={0.4} />
      <rect x={-56} y={-110} width={112} height={26} rx={12} fill={CORAL} stroke={INK} strokeWidth={5} transform={`rotate(${f >= income ? 40 * pop(f, income, 8) : 0})`} />
      <Label x={0} y={-180} text="JOB" bg={GOLD} s={0.85} />
    </g>
    {/* bucket in your hands, with coins inside */}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <g transform={`translate(390 1400) rotate(${wob(f, income, 4, 30)})`}>
      <Shadow x={0} y={4} rx={90} />
      <path d="M-80 -90 L80 -90 L64 0 L-64 0Z" fill="#9AA8B8" stroke={INK} strokeWidth={6} />
      <path d="M-76 -90 Q0 -180 76 -90" fill="none" stroke={INK} strokeWidth={5} />
      {[-36, 0, 36].map((cx) => <g key={cx} transform={`translate(${cx} -96) scale(1 0.42)`}><circle r={22} fill={GOLD_D} stroke={INK} strokeWidth={5} /><circle r={16} fill={GOLD} /></g>)}
    </g>
    {drips.map((a, k) => { const t = clamp01((f - a) / 9); return t > 0 && t < 1 ? <Coin key={k} x={390} y={lerp(880, 1300, t * t)} s={0.7} spin={t * 4} /> : null })}
    {/* after "income": one sad drop of water instead of coins */}
    {f >= income && <ellipse cx={390} cy={lerp(880, 940, pop(f, income + 4, 14))} rx={8} ry={12} fill="#8FD0F2" stroke={INK} strokeWidth={3} opacity={1 - pop(f, income + 18, 6)} />}
    <Grade id="hD-g" tint="#FFE0B0" tintO={0.05} vig={0.3} />
  </Shot>
}

// ------------------------------------------------------------ workshop set (shots E + F): pegboard, workbench, window
const Workshop: React.FC<{ id: string; kind: 'day' | 'dawn' }> = ({ id, kind }) => (
  <Room id={id} wall={kind === 'dawn' ? ['#F6B890', '#FFE6CC'] : ['#9AC8B8', '#E2F2E8']} floor={['#9A7A60', '#7A5E48']} floorY={1260} stripes={false}>
    {/* wooden plank wall + pegboard with outlined tools */}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92} y={0} width={88} height={1260} fill="#000" opacity={i % 2 ? 0.035 : 0} />)}
    <rect x={60} y={300} width={520} height={360} rx={10} fill="#D8B48A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 14 }, (_, k) => <circle key={`${r}${k}`} cx={86 + k * 36} cy={326 + r * 42} r={4} fill="#8A6A4A" />))}
    <g stroke={INK} strokeWidth={5}>
      <rect x={110} y={350} width={24} height={150} rx={6} fill={CORAL} /><rect x={92} y={340} width={60} height={34} rx={8} fill="#8A93A6" />
      <path d="M200 360 l0 200" stroke="#8A93A6" strokeWidth={14} /><rect x={188} y={540} width={24} height={60} rx={6} fill={GOLD} />
      <circle cx={300} cy={420} r={50} fill="none" stroke={TEAL} strokeWidth={12} />
      <path d="M390 350 L470 350 L470 380 L420 380 L420 560 L390 560Z" fill="#8A93A6" />
      <rect x={490} y={360} width={50} height={190} rx={10} fill={TEAL} />
    </g>
    <Window id={`${id}-w`} x={830} y={430} w={300} h={340} kind={kind} city={false} curtain={MINT_D} />
    <Calendar x={830} y={820} s={1.05} page={kind === 'dawn' ? 'TUE' : 'MON'} head={kind === 'dawn' ? 'TOMORROW' : 'TODAY'} />
    {/* hanging work light */}
    <line x1={360} y1={0} x2={360} y2={150} stroke={INK} strokeWidth={4} /><path d="M310 150 L410 150 L390 110 L330 110Z" fill={TEAL_D} stroke={INK} strokeWidth={4} />
    <ellipse cx={360} cy={170} rx={60} ry={18} fill={GOLD_L} opacity={0.6} />
  </Room>
)
// # workbench along the floor with a vice, wood offcuts and a toolbox
const Bench: React.FC = () => (
  <g>
    <rect x={40} y={1180} width={1000} height={40} rx={6} fill={WOOD} stroke={INK} strokeWidth={6} />
    {[80, 980].map((lx) => <rect key={lx} x={lx} y={1220} width={30} height={200} fill={WOOD_D} stroke={INK} strokeWidth={5} />)}
    <rect x={100} y={1330} width={880} height={20} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    <g transform="translate(900 1180)"><rect x={-70} y={-70} width={140} height={70} rx={8} fill={CORAL} stroke={INK} strokeWidth={5} /><rect x={-30} y={-96} width={60} height={30} rx={8} fill="none" stroke={INK} strokeWidth={6} /></g>
    <g transform="translate(150 1330)">{[0, 1, 2].map((i) => <rect key={i} x={i * 40} y={-30 - i * 6} width={160} height={24} rx={4} fill={i % 2 ? '#E8C08A' : '#D8A870'} stroke={INK} strokeWidth={3} transform={`rotate(${-4 + i * 3})`} />)}</g>
  </g>
)

// ------------------------------------------------------------ shot E: you build the money machine TODAY
const Build: React.FC<{ f: number; s3: number; build: number; today: number; next: number }> = ({ f, s3, build, today, next }) => {
  const hero = P(300, 1400, 1.25)
  // # hammer swings: alternate pose keys every 5 frames from "build" (a finite list, so no endless loop)
  const swings = Array.from({ length: 6 }, (_, k) => [build + k * 5, k % 2 ? 'signB' : 'signA', 'smiling'] as [number, string, 'smiling'])
  const pose = act(f, [[s3, 'think', 'thinking'], ...swings])
  const hand = handOf(pose, hero)
  const b = fin(f, build, next)
  return <Shot cam={push(f, s3, next, 560, 1000, 1.12, 1.18)}>
    <Workshop id="hE" kind="day" />
    <Bench />
    <MoneyMachine x={660} y={1180} s={0.9} build={0.15 + 0.85 * b} />
    {/* sparks on each hammer hit */}
    {swings.map(([a], k) => { const t = clamp01((f - a) / 6); return t > 0 && t < 1 ? <g key={k} transform={`translate(560 ${1000 - k * 30})`} opacity={1 - t}>{[0, 72, 144, 216, 288].map((r) => <rect key={r} x={-3} y={-20 - t * 30} width={6} height={16} fill={GOLD} transform={`rotate(${r + k * 20})`} />)}</g> : null })}
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the hammer in your hand */}
    {f >= build && <g transform={`translate(${hand.x} ${hand.y}) rotate(${pose === undefined ? 0 : -30})`}><rect x={-6} y={-90} width={12} height={100} rx={5} fill={WOOD_D} stroke={INK} strokeWidth={3} /><rect x={-34} y={-110} width={68} height={30} rx={6} fill="#8A93A6" stroke={INK} strokeWidth={4} /></g>}
    <Grade id="hE-g" tint="#FFE0A0" tintO={0.05} vig={0.32} />
  </Shot>
}

// ------------------------------------------------------------ shot F: next morning the machine runs on its own, coins into a jar
const Tomorrow: React.FC<{ f: number; that: number; making: number; money: number; tomorrow: number; next: number }> = ({ f, that, making, money, tomorrow, next }) => {
  const drops = Array.from({ length: 6 }, (_, k) => making + k * 6)
  const landed = drops.filter((a) => f >= a + 10).length
  return <Shot cam={push(f, that, next, 620, 1000, 1.14, 1.2)}>
    <Workshop id="hF" kind="dawn" />
    <Rays id="hF-r" x={830} y={300} angle={34} len={1300} n={4} color="#FFE6B0" o={0.18} />
    <Bench />
    <MoneyMachine x={560} y={1180} s={0.95} build={1} run={pop(f, that, 10)} gauge={fin(f, making, next)} crank={fin(f, making, next) * 3} />
    {/* coins roll down the chute into the jar, one after another */}
    {drops.map((a, k) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Coin key={k} {...arc({ x: 560, y: 1070 }, { x: 830, y: 1090 }, t, 90)} s={0.75} spin={t * 6} /> : null })}
    <Jar x={830} y={1180} s={0.8} fill={0.1 + landed * 0.14} />
    <Mug x={200} y={1176} s={0.8} c={GOLD} />
    <Grade id="hF-g" tint="#FFB880" tintO={0.07} vig={0.3} />
  </Shot>
}

// ------------------------------------------------------------ shot G: you lounge on the patio; the machine keeps filling the jar
const Lounge: React.FC<{ f: number; without: number; work: number; next: number }> = ({ f, without, work, next }) => {
  const hero = P(700, 1300, 1.2)  // # sit pose: hips ~220 px above the feet, on the chair seat
  const pose = act(f, [[without, 'sit', 'smiling'], [work, 'sit', 'smug']])
  const drops = Array.from({ length: 4 }, (_, k) => without + 4 + k * 7)
  const landed = drops.filter((a) => f >= a + 10).length
  return <Shot cam={push(f, without, next, 560, 1000, 1.1, 1.15)}>
    {/* sunset sky, sea line, palm, string lights, deck boards, rail */}
    <defs><linearGradient id="hG-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A5AA8" /><stop offset="0.5" stopColor="#F49A7A" /><stop offset="1" stopColor="#FFD9A0" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1100} fill="url(#hG-sky)" />
    <circle cx={540} cy={900} r={140} fill="#FFE39A" opacity={0.95} />
    <rect x={0} y={900} width={1080} height={200} fill="#4A7AB0" />
    {[930, 970, 1010].map((ly, i) => <path key={ly} d={`M${300 + i * 40} ${ly} H${780 - i * 40}`} stroke="#FFE39A" strokeWidth={6} opacity={0.6 - i * 0.15} />)}
    <path d="M60 1100 Q40 700 120 480" stroke={WOOD_D} strokeWidth={30} fill="none" />
    {[-60, -20, 20, 60, 100].map((r, i) => <path key={i} d="M120 480 q90 -20 180 60" stroke={MINT_D} strokeWidth={26} fill="none" strokeLinecap="round" transform={`rotate(${r * 1.8} 120 480)`} />)}
    <path d="M0 300 Q540 420 1080 300" stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 11 }, (_, i) => { const x = i * 100 + 40, y = 300 + Math.sin((x / 1080) * Math.PI) * 110; return <circle key={i} cx={x} cy={y + 14} r={12} fill={[GOLD_L, '#FFB0A0', '#BFF0E0'][i % 3]} stroke={INK} strokeWidth={2} /> })}
    <rect x={0} y={1100} width={1080} height={820} fill="#C49470" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${1130 + i * 100} H1080`} stroke={WOOD_D} strokeWidth={4} opacity={0.5} />)}
    <rect x={0} y={1060} width={1080} height={16} fill={CREAM} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92 + 20} y={1076} width={14} height={60} fill={CREAM} stroke={INK} strokeWidth={3} />)}
    {/* deck chair */}
    {/* deck chair: tilted striped back behind you, seat at hip height, wooden legs */}
    <g>
      <path d="M560 1090 L590 790 L810 790 L840 1090Z" fill={CORAL} stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={598 + i * 70} y={800} width={34} height={286} fill="#FFFFFF" opacity={0.55} />)}
      <rect x={540} y={1080} width={320} height={40} rx={14} fill={CORAL} stroke={INK} strokeWidth={6} />
      {[560, 820].map((lx) => <path key={lx} d={`M${lx} 1120 L${lx + (lx < 700 ? -20 : 20)} 1310`} stroke={WOOD_D} strokeWidth={14} strokeLinecap="round" />)}
      <path d="M520 1040 L880 1040" stroke={WOOD} strokeWidth={16} strokeLinecap="round" />
    </g>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* side table with lemonade */}
    <g transform="translate(940 1300)"><rect x={-60} y={-110} width={120} height={14} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-6} y={-96} width={12} height={96} fill={WOOD_D} /><path d="M-24 -190 L24 -190 L18 -110 L-18 -110Z" fill="#FFF39A" stroke={INK} strokeWidth={4} opacity={0.9} /><circle cx={14} cy={-196} r={12} fill={GOLD} stroke={INK} strokeWidth={3} /></g>
    {/* the money machine working on the left, dropping coins into its jar */}
    <MoneyMachine x={250} y={1320} s={0.75} build={1} run={1} gauge={0.8} crank={fin(f, without, next) * 3} />
    {drops.map((a, k) => { const t = clamp01((f - a) / 10); return t > 0 && t < 1 ? <Coin key={k} {...arc({ x: 250, y: 1230 }, { x: 470, y: 1250 }, t, 80)} s={0.65} spin={t * 6} /> : null })}
    <Jar x={470} y={1330} s={0.7} fill={0.4 + landed * 0.12} />
    <Grade id="hG-g" tint="#FF9A70" tintO={0.06} vig={0.34} />
  </Shot>
}

// ------------------------------------------------------------ shot H: rooftop at dusk, the PASSIVE INCOME neon sign lights up
const Neon: React.FC<{ f: number; s4: number; passive: number; income: number; next: number }> = ({ f, s4, passive, income, next }) => {
  const hero = P(300, 1400, 1.25)
  const pose = act(f, [[s4, 'lookFar', 'smiling'], [passive, 'pointUp', 'smiling'], [income, 'taDa', 'smug']])
  const w1 = pop(f, passive, 6), w2 = pop(f, income, 6)
  return <Shot cam={push(f, s4, next, 540, 940, 1.0, 1.05)}>
    <defs><linearGradient id="hH-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2456" /><stop offset="0.6" stopColor="#7A4A8A" /><stop offset="1" stopColor="#F49A7A" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1300} fill="url(#hH-sky)" />
    {[[120, 120], [300, 200], [560, 90], [820, 160], [980, 260], [200, 340]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3} fill="#FFF" opacity={0.8} />)}
    {/* skyline */}
    {[[0, 820, 160], [150, 700, 140], [290, 880, 120], [420, 760, 170], [600, 640, 150], [760, 800, 130], [900, 720, 180]].map(([bx, by, bw], i) => (
      <g key={i}><rect x={bx} y={by} width={bw} height={1300 - by} fill={i % 2 ? '#3A3570' : '#4A4080'} />
        {Array.from({ length: 10 }, (_, k) => <rect key={k} x={bx + 18 + (k % 3) * 40} y={by + 30 + Math.floor(k / 3) * 60} width={18} height={26} fill={(k + i) % 4 ? '#FFD66A' : '#5A5490'} opacity={0.85} />)}</g>
    ))}
    {/* rooftop: parapet, water tower, plants, string of lights */}
    <rect x={0} y={1180} width={1080} height={740} fill="#7A6A8A" />
    <rect x={0} y={1160} width={1080} height={40} fill="#9A8AAA" stroke={INK} strokeWidth={5} />
    <g transform="translate(900 1160)"><rect x={-90} y={-330} width={180} height={220} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} /><path d="M-100 -330 L0 -400 L100 -330Z" fill={WOOD_D} stroke={INK} strokeWidth={6} />{[-60, 60].map((lx) => <rect key={lx} x={lx - 6} y={-110} width={12} height={110} fill={INK} />)}{[-290, -230, -170].map((by) => <line key={by} x1={-90} y1={by} x2={90} y2={by} stroke={WOOD_D} strokeWidth={5} />)}</g>
    <Plant x={120} y={1200} s={1.2} pot={TEAL} />
    {/* the neon sign on a steel frame */}
    <g transform="translate(560 560)">
      <rect x={-6} y={60} width={12} height={600} fill="#5A5A70" /><rect x={-300} y={60} width={12} height={600} fill="#5A5A70" /><rect x={290} y={60} width={12} height={600} fill="#5A5A70" />
      <rect x={-330} y={-170} width={660} height={240} rx={26} fill="#1E1A3A" stroke={INK} strokeWidth={8} />
      {w1 > 0 && <ellipse cx={0} cy={-90} rx={360} ry={110} fill={CORAL} opacity={0.25 * w1} />}
      {w2 > 0 && <ellipse cx={0} cy={20} rx={340} ry={90} fill={MINT} opacity={0.25 * w2} />}
      <text y={-60} textAnchor="middle" fill={w1 > 0.5 ? '#FFB0A6' : '#4A3A5A'} stroke={w1 > 0.5 ? CORAL : 'none'} strokeWidth={2} style={BB(110)}>PASSIVE</text>
      <text y={50} textAnchor="middle" fill={w2 > 0.5 ? '#C4F0D8' : '#4A3A5A'} stroke={w2 > 0.5 ? MINT_D : 'none'} strokeWidth={2} style={BB(110)}>INCOME</text>
    </g>
    <Cast who="hero" pose={pose} at={hero} f={f} />
    <Grade id="hH-g" tint="#B07AFF" tintO={0.05} vig={0.4} />
  </Shot>
}

// ------------------------------------------------------------ shot I: a hallway of seven numbered doors lights up one by one
const DOOR_C = [CORAL, TEAL, GOLD_D, '#7A6AC8', MINT_D, '#E27FB0', NAVY]
const Doors: React.FC<{ f: number; s5: number; seven: number; ways: number; incomes: number; next: number }> = ({ f, s5, seven, ways, incomes, next }) => {
  // # a two-level atrium: doors 1–4 on the upper gallery, 5–7 on the ground floor; each lights up in turn from "seven"
  const spots = [[165, 800], [395, 800], [625, 800], [855, 800], [250, 1330], [540, 1330], [830, 1330]]
  return <Shot cam={push(f, s5, next, 540, 960, 1.0, 1.05)}>
    <defs><linearGradient id="hI-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={PLUM} /><stop offset="0.5" stopColor="#F6A98A" /><stop offset="1" stopColor="#FFD9BE" /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#hI-w)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 96 + 30} 0 V1340`} stroke="#FFFFFF" strokeOpacity={0.06} strokeWidth={30} />)}
    {/* skylight + chandelier at the top */}
    <path d="M300 0 L780 0 L700 120 L380 120Z" fill="#BFE6F6" stroke={INK} strokeWidth={5} /><path d="M540 0 V120 M420 0 L460 120 M660 0 L620 120" stroke={INK} strokeWidth={4} />
    <g transform="translate(540 120)"><line x1={0} y1={0} x2={0} y2={110} stroke={INK} strokeWidth={4} /><path d="M-120 130 Q0 200 120 130" fill="none" stroke={GOLD_D} strokeWidth={10} />{[-110, -55, 0, 55, 110].map((cx) => <g key={cx}><rect x={cx - 6} y={100} width={12} height={34} fill={CREAM} /><ellipse cx={cx} cy={90} rx={10} ry={16} fill={GOLD_L} /></g>)}<ellipse cx={0} cy={140} rx={220} ry={90} fill={GOLD_L} opacity={0.18} /></g>
    {/* upper gallery floor slab + railing (in front of the doors' feet only) */}
    <rect x={0} y={800} width={1080} height={70} fill={CREAM} stroke={INK} strokeWidth={5} />
    <rect x={0} y={870} width={1080} height={20} fill="#000" opacity={0.12} />
    {/* ground floor: planks + runner */}
    <rect x={0} y={1330} width={1080} height={590} fill="#A86C44" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 170} 1920 L${380 + i * 40} 1330`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
    <rect x={0} y={1324} width={1080} height={20} fill={CREAM} stroke={INK} strokeWidth={4} />
    {DOOR_C.map((c, i) => {
      const [x, y] = spots[i], lit = pop(f, seven + i * 4, 6)
      return <NumDoor key={i} id={`hI-d${i}`} x={x} y={y} s={0.74} n={i + 1} c={c} glow={lit} open={0.3 * lit} />
    })}
    {/* gallery railing posts drawn over the slab edge */}
    <rect x={0} y={760} width={1080} height={12} rx={6} fill={GOLD_D} stroke={INK} strokeWidth={3} />
    {Array.from({ length: 23 }, (_, i) => <rect key={i} x={i * 48 + 8} y={768} width={6} height={34} fill={GOLD_D} />)}
    {/* sconces on the lower wall between doors, plants at the ends */}
    {[395, 685].map((sx) => <g key={sx} transform={`translate(${sx} 1060)`}><rect x={-8} y={0} width={16} height={34} fill={GOLD_D} stroke={INK} strokeWidth={3} /><path d="M-22 0 L22 0 L14 -30 L-14 -30Z" fill={GOLD_L} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-10} rx={60} ry={40} fill={GOLD_L} opacity={0.25} /></g>)}
    <Plant x={70} y={1400} s={1.2} pot={TEAL} />
    <Plant x={1010} y={1400} s={1.2} />
    <Label x={540} y={365} text="7 WAYS" bg={GOLD} o={pop(f, ways, 8)} s={1.0 * spring(f, ways, 12)} />
    <Grade id="hI-g" tint="#FFC890" tintO={0.05} vig={0.38} />
  </Shot>
}

// ============================================================ HOOK piece (s1–s5)
const PiHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), stop = c('s1:stop'), tomorrow = c('s1:tomorrow'), does = c('s1:does'), stop2 = c('s1:stop#2'), too = c('s1:too')
  const s2 = c('s2'), relying = c('s2:relying'), just = c('s2:just'), income2 = c('s2:income')
  const s3 = c('s3'), build = c('s3:build'), today = c('s3:today'), that = c('s3:that'), making = c('s3:making'), money = c('s3:money'), tomorrow3 = c('s3:tomorrow'), without = c('s3:without'), work = c('s3:work')
  const s4 = c('s4'), passive = c('s4:passive'), income4 = c('s4:income')
  const s5 = c('s5'), seven = c('s5:seven'), ways = c('s5:ways'), incomes = c('s5:incomes'), end = c('s6')
  const shot = cut(f, [[s1, 'work'], [does, 'flat'], [s2, 'stilt'], [just, 'tap'], [s3, 'build'], [that, 'tomorrow'], [without, 'lounge'], [s4, 'neon'], [s5, 'doors']] as [number, string][])
  if (shot === 'work') return <Work f={f} s1={s1} stop={stop} tomorrow={tomorrow} next={does} />
  if (shot === 'flat') return <Flat f={f} does={does} stop2={stop2} too={too} next={s2} />
  if (shot === 'stilt') return <Stilt f={f} s2={s2} relying={relying} next={just} />
  if (shot === 'tap') return <Tap f={f} just={just} income={income2} next={s3} />
  if (shot === 'build') return <Build f={f} s3={s3} build={build} today={today} next={that} />
  if (shot === 'tomorrow') return <Tomorrow f={f} that={that} making={making} money={money} tomorrow={tomorrow3} next={without} />
  if (shot === 'lounge') return <Lounge f={f} without={without} work={work} next={s4} />
  if (shot === 'neon') return <Neon f={f} s4={s4} passive={passive} income={income4} next={s5} />
  return <Doors f={f} s5={s5} seven={seven} ways={ways} incomes={incomes} next={end} />
}

export const PI_HOOK = [
  makePiece('pi-hook', "Passive income hook: you type at your desk and coins hop into your PAY jar until you STOP; your phone's income line drops to $0; your house wobbles on one stilt labelled JOB; one JOB tap fills your bucket then sputters; you hammer together a money machine TODAY; TOMORROW it runs on its own filling a jar; you lounge on a sunset patio while it keeps paying; a PASSIVE INCOME neon sign lights up; a hallway of seven numbered doors lights up one by one",
    { canvas: 'tall', mood: 'light', Component: PiHook,
      beats: [...beat('s1', ['', 'stop', 'tomorrow', 'does', 'too']), ...beat('s2', ['', 'relying', 'just', 'income']), ...beat('s3', ['', 'build', 'today', 'that', 'making', 'tomorrow', 'without']), ...beat('s4', ['', 'passive', 'income']), ...beat('s5', ['', 'seven', 'ways'])],
      scenes: [
        S('s1', 'home office desk', ['desk', 'laptop', 'pay jar', 'window', 'calendar', 'bookshelf', 'plant', 'floor lamp']),
        S('s1:does', 'kitchen table phone', ['phone income app', 'kitchen tiles', 'window', 'jars shelf', 'pans', 'coffee mug', 'bill']),
        S('s2', 'house on one stilt', ['house', 'stilt', 'mountains', 'valley river', 'clouds', 'birds']),
        S('s2:just', 'garden wall tap', ['brick wall', 'gold tap', 'ivy', 'bucket', 'flower beds']),
        S('s3', 'workshop build', ['pegboard tools', 'workbench', 'money machine', 'window', 'calendar', 'toolbox']),
        S('s3:that', 'workshop dawn', ['money machine running', 'coin jar', 'dawn window', 'workbench', 'sun rays']),
        S('s3:without', 'sunset patio', ['deck chair', 'palm', 'sea', 'string lights', 'money machine', 'jar', 'lemonade']),
        S('s4', 'rooftop neon sign', ['neon sign', 'skyline', 'water tower', 'parapet', 'plant']),
        S('s5', 'seven doors hallway', ['seven numbered doors', 'chandelier', 'sconces', 'runner rug']),
      ],
      sfx: [] }),
]
