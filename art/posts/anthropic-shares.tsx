// ============================================================
// POST — "The two shares that control Anthropic" (spin-off of the story Short
// 20261123-2254, owner-requested 2026-12-04). Scenes composed for the post
// from that video's own art (art/diorama/anthro2/sets: share certificates
// A/F/T, ballots, coins, board table, ballot box, sky + skyline, floor,
// plant, laptop, armchair), its founders cast (fdA–fdG), the usual hero as
// "you", and its sky-blue + Anthropic terracotta palette.
// Story: record $81.3B debut, two shares not for sale → a share is usually
// money + a vote → share 1: the 7 founders, no profits, 50.1% of the votes →
// share 2: a trust with no stake picks most of the board → twist: the public
// got about 7%, the votes stayed put → takeaway: check who holds the votes.
// Facts: the Short's own facts.json (424B4 filing, Nov 2026).
// ============================================================
import React from 'react'
import { getPose } from '../rig/pose'
import { act, Cast, Grade, handOf, LightPool, type At } from '../diorama/story/kit'
import { Cert, Ballot, Coin, Sky, Skyline, Floor, Plant, Laptop, ArmChair, BoardTable, BallotBox, GOLD, SILVER } from '../diorama/anthro2/sets'
import { makePost } from './registry'

const P = (x: number, y: number, s = 1.25): At => ({ x, y, scale: s })
const F = 200
const pose = (p: string, face: string) => act(F, [[0, p, face as never]])
const FEET = 1830
const INK = '#2A1A10', TERRA = '#D97757', SKYB = '#BFE4F2'
const BB = '"Bebas Neue"', IN = '"Inter"'

// # a phone gripped in the hand point, green BUY on screen
const HeldPhone: React.FC<{ p: string; at: At }> = ({ p, at }) => {
  const h = handOf(getPose(p as never), at)
  return (
    <g transform={`translate(${h.x + 6} ${h.y - 34}) rotate(-8)`}>
      <rect x={-34} y={-62} width={68} height={124} rx={12} fill="#1A1A22" /><rect x={-28} y={-52} width={56} height={100} rx={6} fill="#F4F8FC" />
      <path d="M-20 10 L-6 -6 L6 2 L20 -20" stroke="#2E9A5A" strokeWidth={5} fill="none" /><rect x={-22} y={20} width={44} height={20} rx={6} fill="#2E9A5A" />
    </g>
  )
}
// # a small crowd of silhouettes for depth
const Crowd: React.FC<{ y: number; n: number; s?: number }> = ({ y, n, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, k) => { const x = 40 + (k * 1000) / n + ((k * 37) % 30), c = ['#6A7A9A', '#9A6A7A', '#7A9A8A', '#8A7AA8', '#B08A6A'][k % 5]
    return <g key={k} transform={`translate(${x} ${y + (k % 3) * 10}) scale(${s})`}><circle cy={-120} r={22} fill={c} /><rect x={-24} y={-96} width={48} height={96} rx={20} fill={c} /></g> })}</g>
)

// ------------------------------------------------------------ 1 · hook: the plaza on debut day; the two special shares sit behind a rope
const Display: React.FC = () => (
  <g transform="translate(640 1230) scale(0.72)">
    <rect x={-330} y={-250} width={660} height={360} rx={18} fill="#1E1E26" stroke="#5A5A66" strokeWidth={12} />
    <text y={-170} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 76px ${BB}`, letterSpacing: 8 }}>ANTHROPIC</text>
    <text y={-118} textAnchor="middle" fill={TERRA} style={{ font: `400 40px ${BB}`, letterSpacing: 6 }}>NOW TRADING · ANT</text>
    <text y={20} textAnchor="middle" fill="#7CF0A8" style={{ font: `400 150px ${BB}` }}>$81.3B</text>
    <text y={80} textAnchor="middle" fill="#FFFFFF" style={{ font: `700 30px ${IN}` }}>RAISED · BIGGEST DEBUT EVER</text>
    <rect x={-20} y={110} width={40} height={160} fill="#5A5A66" />
  </g>
)
const Case: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <LightPool id="an-case" x={0} y={-200} rx={220} ry={160} color="#FFE6A0" o={0.5} />
    <rect x={-150} y={-60} width={300} height={260} fill="#7A2A3A" stroke={INK} strokeWidth={5} /><rect x={-170} y={-80} width={340} height={30} fill="#9A3A4A" stroke={INK} strokeWidth={5} />
    <rect x={-160} y={-330} width={320} height={250} fill="#E8F6FF" opacity={0.35} stroke="#FFFFFF" strokeWidth={6} />
    <Cert x={-62} y={-200} s={0.4} r={-8} kind="F" glow={0.6} /><Cert x={66} y={-196} s={0.4} r={7} kind="T" glow={0.4} />
    {[-250, 250].map((dx) => <g key={dx}><rect x={dx - 8} y={-40} width={16} height={240} fill={GOLD[1]} /><circle cx={dx} cy={-44} r={16} fill={GOLD[0]} /></g>)}
    <path d="M-250 -10 Q-125 60 0 -10 Q125 60 250 -10" stroke="#B8202E" strokeWidth={14} fill="none" />
    <g transform="translate(0 40) rotate(-5)"><rect x={-110} y={-30} width={220} height={60} rx={8} fill="#FFFFFF" stroke="#B8202E" strokeWidth={5} />
      <text y={14} textAnchor="middle" fill="#B8202E" style={{ font: `400 40px ${BB}`, letterSpacing: 4 }}>NOT FOR SALE</text></g>
  </g>
)
const ScenePlaza: React.FC = () => (
  <g>
    <Sky id="a1" top="#9ED6F0" bottom="#FFE8D2" />
    <Skyline y={1330} seed={3} />
    <Display />
    <Floor y={1330} a="#E8D2B8" b="#D8BEA0" />
    <Crowd y={1440} n={14} s={0.8} />
    {[90, 990].map((x) => <g key={x}><rect x={x - 10} y={1300} width={20} height={160} fill="#6A4028" /><circle cx={x} cy={1260} r={90} fill="#4FA86A" /><circle cx={x - 40} cy={1300} r={60} fill="#3E9058" /></g>)}
    <Case x={810} y={1640} />
    <Cast who="pubA" pose={pose('celebrate', 'smiling')} at={P(110, FEET, 1.05)} f={F} />
    <Cast who="hero" pose={pose('phone', 'smiling')} at={P(370, FEET)} f={F} />
    <HeldPhone p="phone" at={P(370, FEET)} />
    <Grade id="a1-g" tint="#FFE8D2" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 2 · how shares usually work: owners vote, votes pick the board
const Room: React.FC<{ id: string; wall: [string, string] }> = ({ id, wall }) => (
  <g>
    <Sky id={id} top={wall[0]} bottom={wall[1]} />
    {[0, 1, 2].map((k) => <g key={k}><rect x={70 + k * 330} y={720} width={280} height={500} fill={SKYB} stroke="#FFFFFF" strokeWidth={14} />
      <g opacity={0.8}><rect x={80 + k * 330} y={1000} width={70} height={210} fill="#C8D8E4" /><rect x={160 + k * 330} y={920} width={80} height={290} fill="#B0C4D4" /><rect x={250 + k * 330} y={1040} width={90} height={170} fill="#C8D8E4" /></g>
      <rect x={202 + k * 330} y={720} width={14} height={500} fill="#FFFFFF" /></g>)}
    <rect x={0} y={1250} width={1080} height={20} fill="#8A5A34" />
  </g>
)
const SceneVote: React.FC = () => (
  <g>
    <Room id="a2" wall={['#F4E6D4', '#EAD4BC']} />
    <Floor y={1270} />
    <g transform="translate(780 1180)"><rect x={-150} y={-40} width={300} height={70} rx={10} fill={INK} /><text y={10} textAnchor="middle" fill="#FFFFFF" style={{ font: `400 46px ${BB}`, letterSpacing: 6 }}>THE BOARD</text></g>
    <BoardTable x={540} y={1540} s={0.9} lit={[1, 1, 1, 1, 1, 1, 1]} litColor="#FFE6A0" />
    <Crowd y={1600} n={0} />
    <BallotBox x={800} y={1820} s={1.05} />
    {[[700, 1590, -14], [770, 1560, 8], [860, 1580, 18]].map(([x, y, r], k) => <Ballot key={k} x={x} y={y} s={0.45} r={r} />)}
    <Cast who="pubB" pose={pose('idle', 'smiling')} at={P(170, FEET, 1.1)} f={F} />
    <Cast who="hero" pose={pose('offer', 'smiling')} at={P(380, FEET)} f={F} />
    <Ballot x={handOf(getPose('offer'), P(380, FEET)).x + 12} y={handOf(getPose('offer'), P(380, FEET)).y - 40} s={0.62} r={-6} />
    <Grade id="a2-g" tint="#FFE6C8" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 3 · share 1: the seven founders and their gold F share — no money, half the votes
const Pill: React.FC<{ x: number; y: number; t: string; c: string; ink?: string }> = ({ x, y, t, c, ink = '#FFFFFF' }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-120} y={-34} width={240} height={68} rx={34} fill={c} stroke={INK} strokeWidth={4} />
    <text y={14} textAnchor="middle" fill={ink} style={{ font: `400 44px ${BB}`, letterSpacing: 3 }}>{t}</text></g>
)
const SceneFounders: React.FC = () => (
  <g>
    <Sky id="a3" top="#3A2E4A" bottom="#6A4A5A" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={60 + k * 170} y={640} width={90} height={760} fill="#FFFFFF" opacity={0.06} />)}
    <LightPool id="a3-l" x={540} y={1260} rx={480} ry={300} color="#FFE6A0" o={0.35} />
    <Floor y={1460} a="#5A3A3A" b="#4A2E2E" />
    <Cert x={540} y={1210} s={0.82} kind="F" glow={1} />
    {/* # left: the money side — an empty tray; right: the votes, stacked high */}
    <g transform="translate(150 1240)"><ellipse cx={0} cy={30} rx={90} ry={24} fill="#8A929E" /><ellipse cx={0} cy={24} rx={80} ry={18} fill="#C8CED8" /><Coin x={0} y={-30} s={0.8} o={0.22} /></g>
    <Pill x={150} y={1130} t="PROFITS: $0" c="#8A929E" />
    {[0, 1, 2, 3, 4].map((k) => <Ballot key={k} x={930 + (k % 2) * 30 - 15} y={1270 - k * 26} s={0.55} r={(k % 2 ? 6 : -6)} />)}
    <Pill x={930} y={1110} t="50.1% VOTES" c="#3A6AB8" />
    {['fdA', 'fdB', 'fdC', 'fdD', 'fdE', 'fdF', 'fdG'].map((w, k) => <Cast key={w} who={w} pose={pose(k === 3 ? 'present' : k % 2 ? 'armsCrossed' : 'idle', 'smiling')} at={P(90 + k * 150, FEET - (k % 2) * 20, 0.92)} f={F} />)}
    <Grade id="a3-g" tint="#FFD8A0" tintO={0.05} vig={0.45} />
  </g>
)

// ------------------------------------------------------------ 4 · share 2: a trust with no stake holds the silver T share and fills most board seats
const SceneTrust: React.FC = () => (
  <g>
    <Room id="a4" wall={['#DCEAF2', '#C8DCE8']} />
    <Floor y={1270} a="#B8A48A" b="#A08C72" />
    <BoardTable x={600} y={1560} s={0.88} lit={[1, 1, 1, 1, 0, 0, 0]} litColor="#E0F0FF" />
    {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${600 + (-390 + k * 130) * 0.88} 1265)`}><circle r={16} fill={SILVER[1]} stroke={SILVER[2]} strokeWidth={3} /><path d="M-7 0 L-2 6 L8 -6" stroke={INK} strokeWidth={3} fill="none" /></g>)}
    <Cert x={850} y={1200} s={0.5} r={6} kind="T" glow={0.9} />
    <Cast who="nwB" pose={pose('emptyPockets', 'smiling')} at={P(140, FEET, 1.05)} f={F} />
    <Cast who="lawyer" pose={pose('present', 'smiling')} at={P(340, FEET, 1.1)} f={F} />
    <Cast who="buyer" pose={pose('idle', 'smiling')} at={P(540, FEET - 30, 1.0)} f={F} />
    <Plant x={1000} y={1800} s={1.1} />
    <Grade id="a4-g" tint="#E0F0FF" tintO={0.05} vig={0.38} />
  </g>
)

// ------------------------------------------------------------ 5 · why: the trust keeps safety heavier than quick profit — the investor can't tip it
const Balance: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  // # beam tilted: the profit pan (left) rides up, the safety pan (right) sits down
  const L = { x: x - 230, y: y - 40 }, R = { x: x + 230, y: y + 40 }
  const pan = (c: { x: number; y: number }) => <g><path d={`M${c.x} ${c.y} L${c.x - 110} ${c.y + 170} M${c.x} ${c.y} L${c.x + 110} ${c.y + 170}`} stroke="#8A6A3A" strokeWidth={4} />
    <path d={`M${c.x - 130} ${c.y + 170} Q${c.x} ${c.y + 240} ${c.x + 130} ${c.y + 170} Z`} fill={GOLD[1]} stroke={INK} strokeWidth={5} /></g>
  return (
    <g>
      <ellipse cx={x} cy={y + 520} rx={170} ry={34} fill="#000000" opacity={0.18} />
      <path d={`M${x - 120} ${y + 520} L${x + 120} ${y + 520} L${x + 70} ${y + 470} L${x - 70} ${y + 470} Z`} fill="#6A4A2E" stroke={INK} strokeWidth={5} />
      <rect x={x - 16} y={y - 20} width={32} height={500} fill="#8A6A3A" stroke={INK} strokeWidth={5} />
      <path d={`M${L.x} ${L.y} L${R.x} ${R.y}`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M${L.x} ${L.y} L${R.x} ${R.y}`} stroke={GOLD[0]} strokeWidth={12} strokeLinecap="round" />
      <circle cx={x} cy={y} r={26} fill={GOLD[0]} stroke={INK} strokeWidth={5} />
      {pan(L)}{pan(R)}
      {/* # profit pan: a small pile of coins */}
      {[[-50, 0], [0, -6], [50, 0], [-25, -40], [25, -44]].map(([dx, dy], k) => <Coin key={k} x={L.x + dx} y={L.y + 150 + dy} s={0.62} />)}
      {/* # safety pan: a shield with the trust's silver T share leaning on it */}
      <g transform={`translate(${R.x - 30} ${R.y + 70})`}><path d="M0 -110 L80 -80 Q80 20 0 70 Q-80 20 -80 -80 Z" fill="#4A8ACB" stroke={INK} strokeWidth={6} /><path d="M-30 -20 L-6 6 L34 -40" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
      <Cert x={R.x + 72} y={R.y + 110} s={0.3} r={10} kind="T" glow={0.7} />
      <Pill x={L.x} y={L.y + 290} t="QUICK PROFIT" c="#C8A040" ink={INK} />
      <Pill x={R.x} y={R.y + 290} t="AI SAFETY" c="#3A6AB8" />
    </g>
  )
}
const SceneWhy: React.FC = () => (
  <g>
    <Room id="a7" wall={['#EEE4F4', '#DCCDE8']} />
    <Floor y={1270} a="#C8B0A0" b="#B49C8A" />
    <LightPool id="a7-l" x={540} y={1300} rx={420} ry={240} color="#FFF0C8" o={0.4} />
    <Balance x={540} y={1180} />
    <Cast who="investor" pose={pose('armsCrossed', 'angry')} at={P(95, FEET, 1.0)} f={F} />
    <Cast who="nwB" pose={pose('stop', 'smiling')} at={P(985, FEET, 1.0)} f={F} />
    <Grade id="a7-g" tint="#EEE4F4" tintO={0.05} vig={0.4} />
  </g>
)

// ------------------------------------------------------------ 6 · twist: at home you own a plain Class A share — the price is up, the votes are elsewhere
const SceneHome: React.FC = () => (
  <g>
    <Sky id="a5" top="#FFE0C2" bottom="#FFD0A8" />
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 80} y={0} width={30} height={1400} fill="#FFFFFF" opacity={0.05} />)}
    {/* # wall TV with the ticker */}
    <g transform="translate(770 1190) scale(0.68)"><rect x={-300} y={-190} width={600} height={360} rx={16} fill="#1E1E26" stroke="#3A3A44" strokeWidth={10} />
      <text x={-260} y={-120} fill="#FFFFFF" style={{ font: `400 46px ${BB}`, letterSpacing: 6 }}>ANT · FIRST TRADE</text>
      <text x={-260} y={10} fill="#7CF0A8" style={{ font: `400 130px ${BB}` }}>$111.50</text>
      <text x={-260} y={80} fill="#C8CED8" style={{ font: `700 30px ${IN}` }}>IPO PRICE: $83</text>
      <path d="M120 60 L170 20 L210 40 L270 -40" stroke="#7CF0A8" strokeWidth={8} fill="none" /></g>
    <rect x={0} y={1400} width={1080} height={20} fill="#C88A5A" />
    <Floor y={1420} />
    <ellipse cx={540} cy={1790} rx={460} ry={80} fill={TERRA} opacity={0.4} />
    <ArmChair x={190} y={1700} s={1.1} />
    <Plant x={1000} y={1780} s={1.1} />
    <g transform="translate(900 1700)"><rect x={-70} y={-120} width={140} height={120} rx={8} fill="#A8724A" stroke={INK} strokeWidth={4} /><Laptop x={0} y={-120} s={0.5} /></g>
    <Cast who="hero" pose={pose('offer', 'thinking')} at={P(330, FEET)} f={F} />
    <Cert x={handOf(getPose('offer'), P(330, FEET)).x + 40} y={handOf(getPose('offer'), P(330, FEET)).y - 30} s={0.48} r={-6} kind="A" />
    <Grade id="a5-g" tint="#FFD0A8" tintO={0.05} vig={0.4} />
  </g>
)

// ------------------------------------------------------------ 7 · takeaway: before you buy, you read who holds the votes
const Filing: React.FC<{ at: { x: number; y: number } }> = ({ at }) => (
  <g transform={`translate(${at.x + 60} ${at.y + 70}) rotate(-4) scale(0.72)`}>
    <rect x={-180} y={-170} width={360} height={340} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <text y={-122} textAnchor="middle" fill={INK} style={{ font: `400 40px ${BB}`, letterSpacing: 4 }}>SHARE CLASSES</text>
    <path d="M-160 -104 H160" stroke={INK} strokeWidth={3} />
    {[['A', 'MONEY', '#F2E6C8'], ['F', 'VOTES', GOLD[0]], ['T', 'BOARD', SILVER[0]]].map(([k, t, c], i) => <g key={k} transform={`translate(0 ${-60 + i * 74})`}>
      <rect x={-160} y={-30} width={320} height={60} rx={8} fill={c} stroke="#C8B8A0" strokeWidth={2} />
      <text x={-140} y={14} fill={INK} style={{ font: `400 44px ${BB}` }}>{`CLASS ${k}`}</text>
      <text x={146} y={12} textAnchor="end" fill={i === 0 ? '#8A6A3A' : '#3A6AB8'} style={{ font: `800 26px ${IN}` }}>{t}</text></g>)}
  </g>
)
const SceneCheck: React.FC = () => (
  <g>
    <Sky id="a6" top="#9ED6F0" bottom="#E8F4FA" h={1380} />
    <Skyline y={1380} seed={7} c={['#C8D8E4', '#B0C4D4']} win="#FFFFFF" />
    {/* # a café terrace: awning, table, coffee */}
    <path d="M0 860 L1080 860 L1080 980 L0 980 Z" fill={TERRA} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 120} 980 q60 50 120 0`} fill={k % 2 ? TERRA : '#FFF4E8'} />)}
    {Array.from({ length: 9 }, (_, k) => k % 2 === 0 && <rect key={k} x={k * 120} y={860} width={120} height={120} fill="#FFF4E8" />)}
    <Floor y={1380} a="#E8D2B8" b="#D8BEA0" />
    <g transform="translate(860 1640)"><ellipse cx={0} cy={-10} rx={170} ry={36} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-10} y={20} width={20} height={170} fill="#5A5A66" />
      <rect x={-90} y={-60} width={50} height={50} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-40 -48 q22 0 22 16 t-22 16" stroke={INK} strokeWidth={4} fill="none" />
      <Laptop x={60} y={-30} s={0.55} /></g>
    {[[960, 1500], [740, 1540]].map(([x, y], k) => <g key={k}><rect x={x - 6} y={y} width={12} height={260} fill="#5A5A66" /></g>)}
    <Plant x={80} y={1790} s={1.1} />
    <Cast who="hero" pose={pose('read', 'thinking')} at={P(400, FEET)} f={F} />
    <Filing at={handOf(getPose('read'), P(400, FEET))} />
    <Grade id="a6-g" tint="#E8F4FA" tintO={0.04} vig={0.38} />
  </g>
)

export const ANTHROPIC_SHARES = makePost({
  id: 'anthropic-shares',
  title: 'The two shares that control Anthropic',
  job: '20261123-2254_the-two-shares-that-control-anthropic',
  art: 'anthro2',
  // # the video's palette: gold kicker (the F share), terracotta hot line, warm ink, terracotta save pill
  layout: 'top', // # made before the text-in-the-middle rule (r164)
  palette: { kicker: GOLD[1], hot: '#F6B48E', ink: INK, save: TERRA, note: '#9FD8F2' },
  slides: [
    { scene: ScenePlaza, crop45: 570, kicker: 'THE BIGGEST STOCK DEBUT EVER', head: ['YOU CAN BUY IT.', "YOU CAN'T STEER IT."], hot: 1, note: '$81.3 billion raised in one deal.', facts: ['f_raise'] },
    { scene: SceneVote, crop45: 570, kicker: 'NORMALLY', head: ['MORE SHARES,', 'MORE VOTES.'], hot: 1, note: 'Votes pick the board. It picks the boss.' },
    { scene: SceneFounders, crop45: 570, kicker: 'BUT THE 7 FOUNDERS KEPT 1 SHARE', head: ['1 SHARE.', 'HALF THE VOTES.'], hot: 1, note: 'It earns no profit. It holds 50.1% of all votes.', facts: ['f_seven', 'f_vote', 'f_classf'], examples: ['1'] },
    { scene: SceneTrust, crop45: 570, kicker: 'AND A 2ND SPECIAL SHARE', head: ['IT PICKS', 'MOST OF THE BOARD.'], hot: 1, note: 'A trust holds it. It owns none of the company.', facts: ['f_classt'], examples: ['2'] },
    { scene: SceneWhy, crop45: 570, kicker: 'WHY DO THIS?', head: ["SO MONEY CAN'T", 'OUTVOTE SAFETY.'], hot: 1, note: 'Anthropic: safety before quick profit.', facts: ['f_mission'] },
    { scene: SceneHome, crop45: 570, kicker: 'SO WHAT DID YOU BUY?', head: ['YOU GET PROFITS.', 'THEY GET VOTES.'], hot: 1, note: '$83 at the debut. $111.50 on the first trade.', facts: ['f_price', 'f_open'] },
    { scene: SceneCheck, crop45: 570, kicker: 'BEFORE YOU BUY ANY STOCK', head: ['CHECK WHO', 'HOLDS THE VOTES.'], hot: 1, note: 'Search the name + "voting control".' },
  ],
  save: 'Save before you buy a stock',
  caption: {
    ig: 'Buying Anthropic stock gets you a share of the profits, but the founders and a safety trust kept the votes that pick the board. Check who holds the votes before you buy any stock.',
    tiktok: 'You can own Anthropic stock and still have no say in how it is run.',
    tags: ['#money', '#personalfinance', '#investing', '#stocks', '#anthropic', '#ipo', '#ai', '#business'],
    tiktokTags: ['#moneytok', '#investing', '#anthropic', '#ipo'],
  },
})
