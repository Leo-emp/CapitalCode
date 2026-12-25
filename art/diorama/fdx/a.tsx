// ============================================================
// FDX part a — Federal Reserve alive redraw (16:9), s1–s21.
// Art direction (fresh for this video): marble + dollar-green + brass gold; Washington interiors, a big
//   committee table, a "rate dial" motif that appears all through; Sam (buyer) is the made-up person we follow.
// fdr-hook (s1–s7): a price set by 12 people; inside your card rate, savings rate, loan costs; September vote
//   12–0 to raise one rate by a quarter percent; "who cares?"; one small move travels to your wallet; no
//   economics degree; today's 5 steps.
// fdr-what (s8–s10): the Fed = America's central bank, created by Congress 1913; not a bank you walk into, the bank
//   for banks and the government; set up after bank panics to keep the system steady.
// fdr-parts (s11–s16): three parts: Board of 7 governors (President picks, Senate approves, 14 years); 12 regional
//   banks Boston → San Francisco; the FOMC: 12 votes (7 governors + NY Fed head + 4 rotating); 8 meetings a year,
//   one decision: where to set a single interest rate.
// fdr-jobs (s17–s21): what they aim for: two jobs from Congress — maximum employment, stable prices; target 2% a year.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Burst,
  Calendar, Board, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_ } from '../ssx/a'

export { q_ }
// # palette for this video
export const FG = '#1F6A4E'      // dollar green
export const FG2 = '#0F3A2C'     // deep green (night rooms)
export const MARB = '#EEE7DA'    // marble
export const BRASS = '#C9A447'   // brass / gold trim
export const RUST = '#D0563A'    // "higher rate" red

// # the Federal Reserve building: wide marble facade, 8 columns, pediment, steps, brass name band
export const FedHall: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = 'FEDERAL RESERVE' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-40} width={660} height={40} fill="#D8CFBE" stroke={INK} strokeWidth={5} />
    <rect x={-300} y={-70} width={600} height={30} fill="#E2DACB" stroke={INK} strokeWidth={5} />
    <rect x={-280} y={-360} width={560} height={290} fill={MARB} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-258 + k * 70} y={-340} width={34} height={262} fill="#FFFFFF" stroke={INK} strokeWidth={3} />{[0, 1, 2].map((j) => <path key={j} d={`M${-250 + k * 70 + j * 9} -334 V-84`} stroke="#D8D0C0" strokeWidth={2} />)}</g>)}
    <rect x={-300} y={-400} width={600} height={44} fill="#E2DACB" stroke={INK} strokeWidth={6} />
    <path d="M-320 -400 L0 -520 L320 -400 Z" fill={MARB} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-448} r={26} fill={BRASS} stroke={INK} strokeWidth={4} />
    <rect x={-190} y={-396} width={380} height={36} fill={FG} />
    <text y={-370} textAnchor="middle" style={BB(28)} fill="#FFF4D0">{label}</text>
  </g>
)

// # a long committee table seen from the front, chairs, papers and water glasses on it
export const Table: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 1400 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={40} rx={10} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 20} y={40} width={w - 40} height={110} fill="#5E3820" stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 116) }, (_, k) => <g key={k} transform={`translate(${-w / 2 + 70 + k * 116} -6)`}><rect x={-22} y={-8} width={44} height={10} fill="#FFFFFF" stroke={INK} strokeWidth={2} /><rect x={30} y={-26} width={12} height={24} rx={3} fill="#BFE4F4" stroke={INK} strokeWidth={2} /></g>)}
  </g>
)

// # a credit card with a rate printed on it
export const CCard: React.FC<{ x: number; y: number; s?: number; r?: number; rate?: string; col?: string }> = ({ x, y, s = 1, r = 0, rate = '22%', col = '#2B4C8C' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-105} width={340} height={210} rx={20} fill={col} stroke={INK} strokeWidth={5} />
    <rect x={-130} y={-50} width={60} height={44} rx={6} fill={BRASS} stroke={INK} strokeWidth={3} />
    <text x={-130} y={50} style={BB(26)} fill="#FFFFFF">4821 •••• •••• 0042</text>
    <text x={140} y={-60} textAnchor="end" style={BB(40)} fill="#FFE14A">{rate}</text>
  </g>
)

// # the recurring "rate dial": a brass gauge whose needle shows a rate value between lo and hi
export const Dial: React.FC<{ x: number; y: number; s?: number; v: number; lo?: number; hi?: number; label?: string }> = ({ x, y, s = 1, v, lo = 0, hi = 6, label = 'THE RATE' }) => {
  const a = lerp(-120, 120, clamp01((v - lo) / (hi - lo)))
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={150} fill="#F8F2E2" stroke={BRASS} strokeWidth={16} /><circle r={150} fill="none" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 13 }, (_, k) => <path key={k} d="M0 -128 V-108" stroke={INK} strokeWidth={4} transform={`rotate(${-120 + k * 20})`} />)}
    <path d="M0 0 L0 -112" stroke={RUST} strokeWidth={10} strokeLinecap="round" transform={`rotate(${a})`} /><circle r={16} fill={INK} />
    <text y={70} textAnchor="middle" style={BB(40)} fill={INK}>{v.toFixed(2)}%</text>
    <text y={-170} textAnchor="middle" style={BB(30)} fill={INK}>{label}</text>
  </g>
}

// # 12 committee members around the table: alternate suits, optional raised hands (vote)
const WHO = ['investor', 'lawyer', 'investorF', 'owner', 'guest', 'investor', 'lawyer', 'investorF', 'owner', 'guest', 'investor', 'lawyer']
export const Committee: React.FC<{ f: number; y: number; vote?: number; s?: number; x0?: number; dx?: number }> = ({ f, y, vote = -1, s = 0.42, x0 = 330, dx = 115 }) => (
  <g>{WHO.map((w, k) => <Cast key={k} who={w} pose={act(f, vote >= 0 ? [[0, 'idle', 'neutral'], [vote + k * 2, 'pointUp', 'smiling']] : [[0, 'idle', 'neutral']])} at={P(x0 + k * dx, y, s)} f={f + k * 7} seed={k + 1} />)}</g>
)

// ------------------------------------------------------------ fdr-hook (s1–s7)
const KH = {
  s1: 's1', pay: 's1:pay', price: 's1:price', set: 's1:set', twelve: 's1:twelve', people: 's1:people', probably: 's1:probably', never: 's1:never', seen: 's1:seen',
  s2: 's2', inside: 's2:inside', interest: 's2:interest', credit: 's2:credit', card: 's2:card', rate: 's2:rate', savings: 's2:savings', account: 's2:account', cost: 's2:cost', loan: 's2:loan',
  s3: 's3', september: 's3:september', sat: 's3:sat', room: 's3:room', washington: 's3:washington', voted: 's3:voted', twelve3: 's3:twelve#2', zero: 's3:zero', raise: 's3:raise', quarter: 's3:quarter', percent: 's3:percent',
  s4: 's4', thinking: 's4:thinking', quarter4: 's4:quarter', percent4: 's4:percent', who: 's4:who', cares: 's4:cares',
  s5: 's5', small: 's5:small', move: 's5:move', travels: 's5:travels', wallet: 's5:wallet',
  s6: 's6', need: 's6:need', economics: 's6:economics', degree: 's6:degree', follow: 's6:follow', how: 's6:how',
  s7: 's7', today: 's7:today', step: 's7:step', federal: 's7:federal', trying: 's7:trying', moves: 's7:moves', reaches: 's7:reaches', really: 's7:really', prints: 's7:prints', money: 's7:money',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'tag'], [q.s2 - 4, 'inside'], [q.s3 - 4, 'vote'], [q.s4 - 4, 'cares'], [q.s5 - 4, 'travel'], [q.s7 - 4, 'map']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'tag' && (() => {
        // # you at a checkout; behind a frosted glass wall twelve silhouettes at a long table — the price tag on your bag is stamped by them
        return <g>
          <Grad id="fh-t" top="#DCE8E2" bottom="#F6F3EC" />
          <rect x={160} y={120} width={1600} height={560} rx={12} fill="#C8D8D0" opacity={0.7} stroke={INK} strokeWidth={4} />
          {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${290 + k * 122} 520)`} opacity={0.35 + 0.65 * on(f, q.twelve + k * 2, 8)}><circle cy={-120} r={34} fill="#3A4A44" /><rect x={-42} y={-84} width={84} height={130} rx={30} fill="#3A4A44" /></g>)}
          <rect x={160} y={560} width={1600} height={40} fill="#7A4A2A" stroke={INK} strokeWidth={4} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#BFB4A0" />
          <rect x={1100} y={760} width={520} height={200} fill="#8A94A0" stroke={INK} strokeWidth={5} />
          <Cast who="hero" pose={act(f, [[q.s1, 'hold', 'neutral'], [q.twelve, 'lookFar', 'worried']])} at={P(800, FL + 60, 0.85)} f={f} />
          <g transform={`translate(1340 ${700}) rotate(-6) scale(${0.6 + 0.4 * pop(f, q.price)})`}><rect x={-120} y={-60} width={240} height={120} rx={12} fill="#FFE14A" stroke={INK} strokeWidth={5} /><circle cx={-90} cy={-30} r={10} fill={INK} /><text y={22} textAnchor="middle" style={BB(56)} fill={INK}>PRICE</text></g>
          <Tag x={960} y={70} t="A PRICE SET BY 12 PEOPLE YOU'VE NEVER SEEN" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.people, 8)} />
        </g>
      })()}
      {shot === 'inside' && (() => {
        // # three of your things each open a little % hatch: CREDIT CARD · SAVINGS · LOANS
        const items = [[q.card, 'CARD RATE', 'credit'], [q.savings, 'SAVINGS RATE', 'save'], [q.loan, 'LOAN COSTS', 'loan']] as [number, string, string][]
        return <g>
          <rect width={W} height={H} fill="#F4F1EA" />
          {items.map(([at, t, k], i) => <g key={k} transform={`translate(${380 + i * 580} 500) scale(${0.75 + 0.25 * on(f, at, 12)})`} opacity={0.4 + 0.6 * on(f, at, 8)}>
            {k === 'credit' && <CCard x={0} y={0} s={1.1} r={-6} rate="%" />}
            {k === 'save' && <g><rect x={-150} y={-190} width={300} height={380} rx={14} fill="#2E7A5A" stroke={INK} strokeWidth={6} /><rect x={-110} y={-140} width={220} height={60} fill="#FFF4D0" /><text y={-96} textAnchor="middle" style={BB(30)} fill={INK}>SAVINGS</text><text y={60} textAnchor="middle" style={BB(110)} fill="#FFE14A">%</text></g>}
            {k === 'loan' && <g><rect x={-150} y={-190} width={300} height={380} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{Array.from({ length: 7 }, (_, j) => <path key={j} d={`M-110 ${-140 + j * 36} H110`} stroke="#C8C4B8" strokeWidth={10} />)}<text y={150} textAnchor="middle" style={BB(80)} fill={RUST}>%</text><path d="M-100 170 Q-40 140 10 170" stroke={INK} strokeWidth={4} fill="none" /></g>}
            <text y={260} textAnchor="middle" style={BB(50)} fill={INK}>{t}</text>
          </g>)}
          <Tag x={960} y={110} t="IT'S INSIDE THE INTEREST YOU PAY — AND EARN" s={0.65} fill="#D8F0E4" o={0.4 + 0.6 * on(f, q.inside, 8)} />
        </g>
      })()}
      {shot === 'vote' && (() => {
        // # September, Washington: the 12 at the long table raise hands one by one; tally 12–0; the dial ticks up a quarter
        return <g>
          <Grad id="fh-v" top="#2A4A3E" bottom="#466A5C" />
          <Window id="fh-w1" x={200} y={90} w={260} h={300} /><Window id="fh-w2" x={1460} y={90} w={260} h={300} />
          <Calendar x={960} y={150} top="IN" big="SEPT" c={RUST} s={0.7} />
          <Committee f={f} y={780} vote={q.voted} />
          <Table x={960} y={730} w={1500} />
          <Board x={420} y={500} w={300} h={140} c="#10261E"><text x={0} y={28} textAnchor="middle" style={BB(80)} fill={BRASS}>{f < q.voted ? 'VOTE' : `${Math.min(12, Math.floor((f - q.voted) / 2) + 1)}–0`}</text></Board>
          <Dial x={1540} y={480} s={0.75} v={f >= q.quarter ? lerp(3.5, 3.75, on(f, q.quarter, 14)) : 3.5} lo={0} hi={6} label="ONE RATE" />
          <Tag x={1540} y={300} t="+ A QUARTER OF A PERCENT" s={0.5} fill="#FFE8A8" o={on(f, q.quarter, 8)} />
        </g>
      })()}
      {shot === 'cares' && (() => {
        // # you shrug at a tiny 0.25% coin — "WHO CARES?"; then (s6) a crossed-out ECONOMICS DEGREE: you don't need it
        const s6 = f >= q.s6
        return <g>
          <rect width={W} height={H} fill="#F6F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B898" />
          <Cast who="hero" pose={act(f, [[q.s4, 'think', 'neutral'], [q.who, 'shrug', 'neutral'], [q.s6, 'thumbsUp', 'smiling']])} at={P(560, FL + 60, 0.9)} f={f} />
          {!s6 && <g transform={`translate(1200 600) scale(${0.6 + 0.4 * pop(f, q.quarter4)})`}><circle r={60} fill={BRASS} stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(36)} fill={INK}>0.25%</text></g>}
          {!s6 && <Tag x={1200} y={400} t="WHO CARES?" s={0.8} fill={C.paper} o={on(f, q.who, 8)} />}
          {s6 && <g transform="translate(1260 560) rotate(-4)"><rect x={-260} y={-180} width={520} height={360} fill="#FFF8E6" stroke={BRASS} strokeWidth={10} /><text y={-90} textAnchor="middle" style={BB(40)} fill={INK}>ECONOMICS</text><text y={-30} textAnchor="middle" style={BB(40)} fill={INK}>DEGREE</text><circle cy={90} r={50} fill={RUST} opacity={0.8} /><path d="M-280 -200 L280 200" stroke={RUST} strokeWidth={16} opacity={on(f, q.need, 10)} /></g>}
          {s6 && <Tag x={1260} y={850} t="NOT NEEDED — STEP BY STEP" s={0.6} fill="#D8F0E4" o={on(f, q.follow, 8)} />}
        </g>
      })()}
      {shot === 'travel' && (() => {
        // # the small move travels: a coin rolls from the Fed building down a long winding road, through a bank, to your wallet
        const t = span(f, q.small, q.wallet + 6)
        const px = lerp(260, 1660, t), py = 720 + Math.sin(t * Math.PI * 2) * 90
        return <g>
          <Grad id="fh-r" top="#BFE0EE" bottom="#F2F6EE" />
          <rect x={0} y={760} width={W} height={320} fill="#A8C890" />
          <path d={`M260 720 ${Array.from({ length: 21 }, (_, k) => `L${260 + k * 70} ${720 + Math.sin((k / 20) * Math.PI * 2) * 90}`).join(' ')}`} stroke="#E8D8B0" strokeWidth={60} fill="none" />
          <FedHall x={220} y={700} s={0.5} />
          <g transform="translate(960 760)"><rect x={-110} y={-200} width={220} height={200} fill="#E8E0D0" stroke={INK} strokeWidth={5} /><path d="M-130 -200 L0 -270 L130 -200 Z" fill="#D8CDB8" stroke={INK} strokeWidth={5} /><text y={-150} textAnchor="middle" style={BB(30)} fill={INK}>BANK</text></g>
          <g transform="translate(1720 700)"><rect x={-110} y={-70} width={220} height={140} rx={18} fill="#6A3A24" stroke={INK} strokeWidth={5} /><rect x={-110} y={-70} width={220} height={60} rx={18} fill="#8A5234" stroke={INK} strokeWidth={5} /><text y={50} textAnchor="middle" style={BB(30)} fill="#FFE8C8">YOUR WALLET</text></g>
          <g transform={`translate(${px} ${py - 40}) rotate(${t * 1440})`}><circle r={30} fill={BRASS} stroke={INK} strokeWidth={4} /><path d="M-20 0 H20" stroke={INK} strokeWidth={4} /></g>
          <Burst f={f} at={q.wallet} x={1720} y={640} c={BRASS} />
          <Tag x={960} y={110} t="ONE SMALL MOVE TRAVELS ALL THE WAY TO YOUR WALLET" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.travels, 8)} />
        </g>
      })()}
      {shot === 'map' && (() => {
        // # a brass-railed staircase of five steps, each lights up as named
        const st = [['WHAT THE FED IS', q.federal], ["WHAT IT'S TRYING TO DO", q.trying], ['HOW IT MOVES RATES', q.moves], ['HOW THAT REACHES YOU', q.reaches], ['DOES IT PRINT MONEY?', q.prints]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill={FG2} />
          {st.map(([t, at], k) => <g key={t} transform={`translate(${260 + k * 330} ${900 - k * 130})`} opacity={0.35 + 0.65 * on(f, at, 10)}><rect x={-150} y={0} width={300} height={130 + k * 130} fill={k === 4 ? BRASS : '#2E7A5A'} stroke={INK} strokeWidth={5} /><circle cy={-60} r={40} fill="#FFF4D0" stroke={INK} strokeWidth={4} /><text y={-46} textAnchor="middle" style={BB(44)} fill={INK}>{k + 1}</text><Tag x={0} y={-150} t={t} s={0.42} fill={C.paper} /></g>)}
          <Cast who="hero" pose={act(f, [[q.s7, 'present', 'smiling'], [q.prints, 'think', 'neutral']])} at={P(lerp(260, 1580, span(f, q.s7, q.money)), lerp(900, 380, span(f, q.s7, q.money)), 0.4)} f={f} />
          <Tag x={960} y={80} t="TODAY, STEP BY STEP" s={0.7} fill={BRASS} o={0.4 + 0.6 * on(f, q.today, 8)} />
        </g>
      })()}
      <WGrade id="fh" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s2 - 4} /><Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5 - 4} /><Flash f={f} at={q.s7 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-what (s8–s10)
const KW = {
  s8: 's8', federal: 's8:federal', reserve: 's8:reserve', fed: 's8:fed', americas: "s8:america's", central: 's8:central', bank: 's8:bank', created: 's8:created', congress: 's8:congress', nineteen: 's8:nineteen', thirteen: 's8:thirteen',
  s9: 's9', walk: 's9:walk', into: 's9:into', bank9: 's9:bank#2', banks: 's9:banks', government: 's9:government',
  s10: 's10', set: 's10:set', after: 's10:after', run: 's10:run', panics: 's10:panics', country: 's10:country', system: 's10:system', steady: 's10:steady', trouble: 's10:trouble',
}
const What: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KW)
  const shot = cut(f, [[0, 'hall'], [q.s9 - 4, 'door'], [q.s10 - 4, 'panic']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'hall' && (() => {
        // # the marble Fed rises in Washington; a 1913 calendar; Congress (a dome) hands over a charter scroll
        return <g>
          <Grad id="fw-h" top="#BFD8EE" bottom="#F4F0E6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <g transform={`translate(0 ${lerp(200, 0, on(f, q.s8, 24))})`}><FedHall x={960} y={FL} s={1.15} label="AMERICA'S CENTRAL BANK" /></g>
          <Calendar x={220} y={200} top="CREATED" big="1913" c={RUST} s={0.8} />
          <g transform={`translate(1640 ${FL})`} opacity={0.4 + 0.6 * on(f, q.congress, 10)}><rect x={-140} y={-160} width={280} height={160} fill="#F4EEE4" stroke={INK} strokeWidth={5} /><ellipse cy={-160} rx={90} ry={86} fill="#F4EEE4" stroke={INK} strokeWidth={5} /><text y={-60} textAnchor="middle" style={BB(30)} fill={INK}>CONGRESS</text></g>
          <g transform={`translate(${lerp(1560, 1240, on(f, q.created, 20))} ${FL - 260}) rotate(-8)`} opacity={on(f, q.created, 8)}><rect x={-70} y={-40} width={140} height={80} rx={10} fill="#FFF4D0" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" style={BB(22)} fill={INK}>CHARTER</text></g>
          <Tag x={960} y={90} t="THE FED · AMERICA'S CENTRAL BANK" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.central, 8)} />
        </g>
      })()}
      {shot === 'door' && (() => {
        // # you try the door: CLOSED TO THE PUBLIC; behind it, bank trucks and a government limo are the customers
        return <g>
          <rect width={W} height={H} fill="#EDE6D8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <g transform={`translate(560 ${FL})`}><rect x={-200} y={-520} width={400} height={520} fill="#7A4A2A" stroke={INK} strokeWidth={8} /><rect x={-200} y={-560} width={400} height={40} fill={MARB} stroke={INK} strokeWidth={5} /><circle cx={140} cy={-260} r={16} fill={BRASS} /><g transform={`translate(0 -340) rotate(${Math.sin(f / 6) * 3})`}><rect x={-150} y={-40} width={300} height={80} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill={RUST}>NOT FOR THE PUBLIC</text></g></g>
          <Cast who="hero" pose={act(f, [[q.s9, 'pull', 'neutral'], [q.walk, 'scratchHead', 'neutral']])} at={P(880, FL + 60, 0.8)} f={f} />
          {[['BANKS', q.banks, '#2E7A5A'], ['GOVERNMENT', q.government, '#2B4C8C']].map(([t, at, col], k) => <g key={t as string} transform={`translate(${lerp(2100, 1360 + k * 260, on(f, at as number, 20))} ${FL - 20})`}><rect x={-120} y={-150} width={240} height={130} rx={16} fill={col as string} stroke={INK} strokeWidth={5} /><circle cx={-70} cy={-10} r={26} fill={INK} /><circle cx={70} cy={-10} r={26} fill={INK} /><text y={-70} textAnchor="middle" style={BB(30)} fill="#FFFFFF">{t as string}</text></g>)}
          <Tag x={1440} y={200} t="THE BANK FOR BANKS — AND FOR THE GOVERNMENT" s={0.55} fill="#D8F0E4" o={0.4 + 0.6 * on(f, q.bank9, 8)} />
        </g>
      })()}
      {shot === 'panic' && (() => {
        // # sepia: a crowd runs on a bank (BANK PANIC), then a steel safety net labelled THE FED steadies a wobbling bank building
        const t = on(f, q.system, 20)
        return <g>
          <rect width={W} height={H} fill="#E8D8B8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0A880" />
          <g transform={`translate(1200 ${FL}) rotate(${(1 - t) * Math.sin(f / 4) * 4})`}><rect x={-200} y={-360} width={400} height={360} fill="#E8DCC4" stroke={INK} strokeWidth={6} /><path d="M-230 -360 L0 -460 L230 -360 Z" fill="#D8C8A8" stroke={INK} strokeWidth={6} /><text y={-300} textAnchor="middle" style={BB(36)} fill={INK}>BANK</text>{[0, 1, 2].map((k) => <rect key={k} x={-150 + k * 110} y={-240} width={70} height={240} fill="#B8A888" stroke={INK} strokeWidth={3} />)}</g>
          {['worker', 'guest', 'roomie', 'buyer', 'owner'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[0, 'walkA', 'worried', 'walkB', 10]])} at={P(lerp(160, 860, ((f / 90) + k / 5) % 1), FL + 60, 0.55)} f={f + k * 5} seed={k + 2} o={1 - t * 0.5} />)}
          <Tag x={560} y={240} t="BANK PANICS" s={0.8} fill="#F8E0C8" o={0.4 + 0.6 * on(f, q.panics, 8)} />
          <g opacity={t}><path d={`M900 ${FL - 30} Q1200 ${FL + 50} 1500 ${FL - 30}`} stroke={FG} strokeWidth={14} fill="none" />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${940 + k * 85} ${FL - 20} V${FL + 30}`} stroke={FG} strokeWidth={6} />)}<Tag x={1200} y={FL + 60} t="A SYSTEM THAT STAYS STEADY" s={0.5} fill="#D8F0E4" /></g>
        </g>
      })()}
      <WGrade id="fw" tint="#FFC88A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s9 - 4} /><Flash f={f} at={q.s10 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-parts (s11–s16)
const KP = {
  s11: 's11', three: 's11:three', parts: 's11:parts',
  s12: 's12', washington: 's12:washington', board: 's12:board', seven: 's12:seven', governors: 's12:governors', picked: 's12:picked', president: 's12:president', approved: 's12:approved', senate: 's12:senate', fourteen: 's12:fourteen', years: 's12:years',
  s13: 's13', around: 's13:around', twelve: 's13:twelve', regional: 's13:regional', banks: 's13:banks', boston: 's13:boston', san: 's13:san', francisco: 's13:francisco',
  s14: 's14', group: 's14:group', big: 's14:big', decision: 's14:decision', open: 's14:open', market: 's14:market', committee: 's14:committee',
  s15: 's15', votes: 's15:votes', seven15: 's15:seven', head: 's15:head', york: 's15:york', four: 's15:four', other: 's15:other', turns: 's15:turns',
  s16: 's16', meet: 's16:meet', eight: 's16:eight', times: 's16:times', year: 's16:year', each: 's16:each', meeting: 's16:meeting', decide: 's16:decide', single: 's16:single', interest: 's16:interest', rate: 's16:rate',
}
const CITIES = [['BOSTON', 1660, 300], ['NEW YORK', 1600, 380], ['PHILADELPHIA', 1560, 430], ['CLEVELAND', 1400, 390], ['RICHMOND', 1520, 520], ['ATLANTA', 1390, 690], ['CHICAGO', 1210, 380], ['ST. LOUIS', 1150, 520], ['MINNEAPOLIS', 1000, 270], ['KANSAS CITY', 960, 500], ['DALLAS', 860, 720], ['SAN FRANCISCO', 300, 470]] as [string, number, number][]
const Parts: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'board'], [q.s13 - 4, 'map'], [q.s14 - 4, 'fomc'], [q.s16 - 4, 'meet']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'board' && (() => {
        // # part 1: seven governors step onto a marble stage one by one; the President points, the Senate stamps APPROVED; a 14-YEAR timer
        return <g>
          <Grad id="fp-b" top="#DDE7E0" bottom="#F6F2E8" />
          <Board x={960} y={90} w={720} h={90} c={FG}><text x={0} y={28} textAnchor="middle" style={BB(40)} fill="#FFF4D0">3 PARTS · 1. THE BOARD</text></Board>
          <rect x={300} y={780} width={1320} height={60} fill={MARB} stroke={INK} strokeWidth={5} />
          {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={0.3 + 0.7 * on(f, q.seven + k * 3, 8)}><Cast who={WHO[k]} pose={act(f, [[0, 'idle', 'smiling'], [q.approved + k * 2, 'thumbsUp', 'smiling']])} at={P(420 + k * 180, 790, 0.5)} f={f + k * 6} seed={k + 1} /></g>)}
          <g transform={`translate(320 330) scale(${pop(f, q.president)})`}><rect x={-130} y={-40} width={260} height={80} rx={12} fill="#2B4C8C" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill="#FFFFFF">PRESIDENT PICKS</text></g>
          <g transform={`translate(960 330) rotate(-6) scale(${pop(f, q.approved)})`}><rect x={-160} y={-46} width={320} height={92} rx={12} fill="none" stroke={FG} strokeWidth={8} /><text y={16} textAnchor="middle" style={BB(40)} fill={FG}>SENATE APPROVES</text></g>
          <Board x={1560} y={330} w={300} h={130} c="#10261E"><text x={0} y={-12} textAnchor="middle" style={BB(28)} fill="#BFE0D0">TERM</text><text x={0} y={42} textAnchor="middle" style={BB(56)} fill={BRASS}>{Math.round(lerp(6, 14, on(f, q.fourteen, 20)))} YRS</text></Board>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
        </g>
      })()}
      {shot === 'map' && (() => {
        // # part 2: a US silhouette, 12 brass pins drop in from Boston to San Francisco
        return <g>
          <rect width={W} height={H} fill="#E8F0EA" />
          <path d="M240 360 L520 260 L1000 240 L1260 300 L1500 260 L1720 240 L1680 420 L1560 560 L1460 760 L1300 720 L1060 800 L900 820 L760 700 L520 640 L320 560 Z" fill="#CFE0D4" stroke={INK} strokeWidth={6} />
          {CITIES.map(([n, x, y], k) => { const o = on(f, q.around + k * 3, 8); return <g key={n} transform={`translate(${x} ${y - (1 - o) * 120})`} opacity={0.25 + 0.75 * o}><path d="M0 0 L-16 -36 A20 20 0 1 1 16 -36 Z" fill={RUST} stroke={INK} strokeWidth={3} /><circle cy={-44} r={8} fill="#FFF4D0" />{(n === 'BOSTON' || n === 'SAN FRANCISCO' || n === 'NEW YORK') && <text x={n === 'SAN FRANCISCO' ? -20 : 24} y={-10} textAnchor={n === 'SAN FRANCISCO' ? 'end' : 'start'} style={BB(28)} fill={INK}>{n}</text>}</g> })}
          <Board x={960} y={90} w={820} h={90} c={FG}><text x={0} y={28} textAnchor="middle" style={BB(40)} fill="#FFF4D0">2. TWELVE REGIONAL FED BANKS</text></Board>
          <g transform="translate(1080 960)"><text textAnchor="middle" style={BB(40)} fill={INK}>{Math.min(12, Math.max(1, Math.floor((f - q.around) / 3) + 1))} / 12</text></g>
        </g>
      })()}
      {shot === 'fomc' && (() => {
        // # part 3: the FOMC — 12 ballot slots fill: 7 GOVERNORS (green) + NY FED (brass) + 4 ROTATING (blue, cycling names)
        const n = (k: number, at: number) => on(f, at + k * 2, 8)
        return <g>
          <Grad id="fp-f" top="#24443A" bottom="#3E6457" />
          <Board x={960} y={90} w={1000} h={90} c="#0B2219"><text x={0} y={28} textAnchor="middle" style={BB(38)} fill={BRASS}>3. FEDERAL OPEN MARKET COMMITTEE</text></Board>
          <Committee f={f} y={820} s={0.44} />
          <Table x={960} y={770} w={1500} />
          {Array.from({ length: 12 }, (_, k) => { const g = k < 7, ny = k === 7, at = g ? q.seven15 : ny ? q.york : q.four; return <g key={k} transform={`translate(${330 + k * 115} 360)`} opacity={0.3 + 0.7 * n(g ? k : ny ? 0 : k - 8, at)}><rect x={-46} y={-70} width={92} height={140} rx={10} fill={g ? '#2E7A5A' : ny ? BRASS : '#3A6AAA'} stroke={INK} strokeWidth={4} /><path d="M-24 0 L-6 20 L26 -20" stroke="#FFFFFF" strokeWidth={8} fill="none" /></g> })}
          <text x={330 + 3 * 115} y={480} textAnchor="middle" style={BB(30)} fill="#FFF4D0" opacity={on(f, q.seven15, 8)}>7 GOVERNORS</text>
          <text x={330 + 7 * 115} y={480} textAnchor="middle" style={BB(30)} fill={BRASS} opacity={on(f, q.york, 8)}>NY FED</text>
          <text x={330 + 9.5 * 115} y={480} textAnchor="middle" style={BB(30)} fill="#BFD8FF" opacity={on(f, q.four, 8)}>4 TAKING TURNS</text>
          <Tag x={960} y={220} t="12 VOTES" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.votes, 8)} />
        </g>
      })()}
      {shot === 'meet' && (() => {
        // # a year calendar with 8 meeting dots lighting; at each, the big rate dial is the one control they turn
        const lit = Math.min(8, Math.max(0, Math.floor(span(f, q.eight, q.decide) * 8) + (f >= q.eight ? 1 : 0)))
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          <g transform="translate(560 520)"><rect x={-420} y={-300} width={840} height={600} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-420} y={-300} width={840} height={80} rx={20} fill={FG} /><text y={-245} textAnchor="middle" style={BB(40)} fill="#FFF4D0">ONE YEAR · 8 MEETINGS</text>{Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${-330 + (k % 4) * 220} ${-130 + Math.floor(k / 4) * 140})`}><rect x={-90} y={-50} width={180} height={100} rx={10} fill="#F4F0E6" stroke={INK} strokeWidth={3} /><text y={-16} textAnchor="middle" style={BB(24)} fill={INK}>{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][k]}</text>{[0, 2, 4, 5, 6, 8, 9, 11].indexOf(k) >= 0 && <circle cy={22} r={18} fill={[0, 2, 4, 5, 6, 8, 9, 11].indexOf(k) < lit ? RUST : '#E0DCD0'} />}</g>)}</g>
          <Dial x={1460} y={540} s={1.1} v={lerp(3.5, 3.75, on(f, q.rate, 16))} label="ONE SINGLE RATE" />
          <Tag x={1460} y={900} t="EACH MEETING: WHERE TO SET IT" s={0.55} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.decide, 8)} />
        </g>
      })()}
      <WGrade id="fp" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s13 - 4} /><Flash f={f} at={q.s14 - 4} /><Flash f={f} at={q.s16 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-jobs (s17–s21)
const KJ = {
  s17: 's17', why: 's17:why', move: 's17:move', up: 's17:up', down: 's17:down', know: 's17:know', aiming: "s17:they're",
  s18: 's18', congress: 's18:congress', gave: 's18:gave', two: 's18:two', jobs: 's18:jobs',
  s19: 's19', first: 's19:first', maximum: 's19:maximum', employment: 's19:employment', many: 's19:many', working: 's19:working', economy: 's19:economy',
  s20: 's20', second: 's20:second', stable: 's20:stable', prices: 's20:prices', rise: 's20:rise', slowly: 's20:slowly', worry: 's20:worry',
  s21: 's21', number: 's21:number', inflation: 's21:inflation', two21: 's21:two', percent: 's21:percent', year: 's21:year',
}
const Jobs: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KJ)
  const shot = cut(f, [[0, 'target'], [q.s19 - 4, 'work'], [q.s20 - 4, 'prices'], [q.s21 - 4, 'two']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'target' && (() => {
        // # an archer's target in a marble hall; the dial wobbles UP/DOWN; Congress hands down an envelope "2 JOBS"
        return <g>
          <Grad id="fj-t" top="#DDE7E0" bottom="#F6F2E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <g transform="translate(560 500)">{[200, 150, 100, 50].map((r, k) => <circle key={r} r={r} fill={k % 2 ? '#FFFFFF' : RUST} stroke={INK} strokeWidth={4} />)}<path d={`M${-400 + 400 * on(f, q.know, 14)} 0 L-460 0`} stroke={INK} strokeWidth={8} /></g>
          <Dial x={1180} y={420} s={0.6} v={3.5 + Math.sin(f / 10) * 0.6} label="UP? DOWN?" />
          <g transform={`translate(${lerp(1900, 1560, on(f, q.gave, 16))} 620) rotate(-6)`}><rect x={-170} y={-100} width={340} height={200} fill="#FFF8E6" stroke={INK} strokeWidth={5} /><path d="M-170 -100 L0 20 L170 -100" stroke={INK} strokeWidth={4} fill="none" /><text y={80} textAnchor="middle" style={BB(40)} fill={FG}>2 JOBS</text></g>
          <Tag x={960} y={100} t="FIRST: WHAT ARE THEY AIMING FOR?" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.s17 + 10, 8)} />
          <Tag x={1560} y={360} t="FROM CONGRESS" s={0.5} fill="#D8F0E4" o={on(f, q.congress, 8)} />
        </g>
      })()}
      {shot === 'work' && (() => {
        // # job 1: a busy street of workplaces whose windows light up as people clock in — MAXIMUM EMPLOYMENT
        const t = on(f, q.employment, 30)
        return <g>
          <Grad id="fj-w" top="#BFE0EE" bottom="#F2F6EE" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8B0A0" />
          {[[260, 380, '#E8C8A0', 'CAFÉ'], [700, 520, '#C8D8E8', 'OFFICE'], [1160, 440, '#D8E8C8', 'FACTORY'], [1600, 360, '#F0D0C8', 'SHOP']].map(([x, h, col, n], k) => <g key={n as string} transform={`translate(${x} ${FL})`}><rect x={-170} y={-(h as number)} width={340} height={h as number} fill={col as string} stroke={INK} strokeWidth={5} />{Array.from({ length: Math.floor((h as number) / 90) * 3 }, (_, j) => <rect key={j} x={-140 + (j % 3) * 100} y={-(h as number) + 30 + Math.floor(j / 3) * 90} width={70} height={54} fill={(j * 7 + k * 3) % 12 < t * 12 ? '#FFE08A' : '#5A6478'} stroke={INK} strokeWidth={2} />)}<text y={-(h as number) - 16} textAnchor="middle" style={BB(30)} fill={INK}>{n as string}</text></g>)}
          {['worker', 'buyer', 'roomie', 'guest'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[0, k % 2 ? 'walkA' : 'walkB', 'smiling', k % 2 ? 'walkB' : 'walkA', 12]])} at={P(lerp(-100 + k * 140, 1900, ((f / 260) + k * 0.22) % 1), FL + 70, 0.5)} f={f + k * 7} seed={k + 2} />)}
          <Board x={960} y={100} w={860} h={110} c={FG}><text x={0} y={-6} textAnchor="middle" style={BB(30)} fill="#BFE0D0">JOB 1</text><text x={0} y={38} textAnchor="middle" style={BB(44)} fill="#FFF4D0">MAXIMUM EMPLOYMENT</text></Board>
          <Tag x={960} y={240} t="AS MANY PEOPLE WORKING AS THE ECONOMY CAN KEEP UP" s={0.5} fill={C.paper} o={on(f, q.many, 8)} />
        </g>
      })()}
      {shot === 'prices' && (() => {
        // # job 2: a grocery shelf whose price tags creep up slowly and calmly; a shopper relaxed — STABLE PRICES
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8C8A8" />
          {[0, 1, 2].map((r) => <g key={r} transform={`translate(0 ${320 + r * 200})`}><rect x={180} y={0} width={1100} height={24} fill="#8A5A34" stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${260 + k * 180} 0)`}><rect x={-50} y={-120} width={100} height={120} rx={10} fill={['#E86A4A', '#F4C04A', '#6AC86A', '#5A9AE8', '#E8A0C0', '#C8A0E8'][(k + r) % 6]} stroke={INK} strokeWidth={4} /><rect x={-40} y={30} width={80} height={44} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><text y={62} textAnchor="middle" style={BB(26)} fill={INK}>${(2 + k * 0.5 + r + 0.1 * on(f, q.slowly, 40)).toFixed(2)}</text></g>)}</g>)}
          <Cast who="buyer" pose={act(f, [[q.s20, 'idle', 'neutral'], [q.worry, 'relax', 'smiling']])} at={P(1560, FL + 70, 0.85)} f={f} seed={3} />
          <Board x={1560} y={160} w={560} h={110} c={FG}><text x={0} y={-6} textAnchor="middle" style={BB(30)} fill="#BFE0D0">JOB 2</text><text x={0} y={38} textAnchor="middle" style={BB(44)} fill="#FFF4D0">STABLE PRICES</text></Board>
          <Tag x={1560} y={300} t="RISING SLOWLY — NOTHING TO WORRY ABOUT" s={0.45} fill={C.paper} o={on(f, q.slowly, 8)} />
        </g>
      })()}
      {shot === 'two' && (() => {
        // # a brass thermostat set to 2% — INFLATION TARGET; a little flame of prices steady under glass
        return <g>
          <Grad id="fj-2" top="#24443A" bottom="#3E6457" />
          <g transform="translate(760 540)"><circle r={300} fill="#F8F2E2" stroke={BRASS} strokeWidth={24} /><circle r={300} fill="none" stroke={INK} strokeWidth={5} />{Array.from({ length: 11 }, (_, k) => <g key={k} transform={`rotate(${-135 + k * 27})`}><path d="M0 -270 V-240" stroke={INK} strokeWidth={5} /><text y={-200} textAnchor="middle" style={BB(28)} fill={INK} transform={`rotate(${135 - k * 27} 0 -210)`}>{k}%</text></g>)}<path d="M0 0 L0 -230" stroke={RUST} strokeWidth={14} strokeLinecap="round" transform={`rotate(${lerp(-135 + 27 * 6, -135 + 27 * 2, on(f, q.two21, 20))})`} /><circle r={24} fill={INK} /><text y={130} textAnchor="middle" style={BB(110)} fill={FG}>2%</text></g>
          <Board x={1440} y={420} w={520} h={220} c="#0B2219"><text x={0} y={-40} textAnchor="middle" style={BB(34)} fill="#BFE0D0">INFLATION TARGET</text><text x={0} y={50} textAnchor="middle" style={BB(70)} fill={BRASS}>2% A YEAR</text></Board>
          <Tag x={1440} y={680} t="A NUMBER ON JOB 2" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.number, 8)} />
        </g>
      })()}
      <WGrade id="fj" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s19 - 4} /><Flash f={f} at={q.s20 - 4} /><Flash f={f} at={q.s21 - 4} />
    </g>
  )
}

export const FDX_A = [
  makePiece('fdr-hook', 'Alive redraw, s1–s7: you at a checkout holding a bag with a yellow PRICE tag while behind frosted glass twelve silhouettes sit at a long table, A PRICE SET BY 12 PEOPLE YOU\'VE NEVER SEEN; a credit card, a green SAVINGS book and a loan paper each pop a % — CARD RATE · SAVINGS RATE · LOAN COSTS; IN SEPT in a green-paneled Washington room twelve members raise hands one by one, a tally counts to 12–0 and a brass ONE RATE dial ticks up, + A QUARTER OF A PERCENT; you shrug at a tiny 0.25% coin WHO CARES? then a red slash crosses an ECONOMICS DEGREE; a brass coin rolls from the marble Fed down a winding road past a BANK into YOUR WALLET; five lit steps WHAT THE FED IS → DOES IT PRINT MONEY? as you climb them', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s3:zero', 'pop', 0.05], ['s5:wallet', 'pop', 0.06]] }),
  makePiece('fdr-what', 'Alive redraw, s8–s10: the marble FEDERAL RESERVE facade rises labelled AMERICA\'S CENTRAL BANK while a CREATED 1913 calendar shows and a CONGRESS dome passes a CHARTER scroll; you tug a heavy wooden door marked NOT FOR THE PUBLIC as a green BANKS van and a blue GOVERNMENT car pull up, THE BANK FOR BANKS — AND FOR THE GOVERNMENT; sepia BANK PANICS — a crowd rushes a shaking bank until a green safety net steadies it, A SYSTEM THAT STAYS STEADY', {
    mood: 'light', Component: What, beats: Object.values(KW), sfx: [['s8:thirteen', 'pop', 0.05], ['s10:steady', 'pop', 0.04]] }),
  makePiece('fdr-parts', 'Alive redraw, s11–s16: 3 PARTS · 1. THE BOARD — seven governors step onto a marble stage under PRESIDENT PICKS and a green SENATE APPROVES stamp while a TERM board counts to 14 YRS; 2. TWELVE REGIONAL FED BANKS — red pins drop onto a US map from BOSTON to SAN FRANCISCO, 12 / 12; 3. FEDERAL OPEN MARKET COMMITTEE — twelve ballot cards light: 7 GOVERNORS green, NY FED brass, 4 TAKING TURNS blue, 12 VOTES; ONE YEAR · 8 MEETINGS calendar dots light red beside a brass ONE SINGLE RATE dial, EACH MEETING: WHERE TO SET IT', {
    mood: 'light', Component: Parts, beats: Object.values(KP), sfx: [['s12:approved', 'pop', 0.05], ['s15:votes', 'pop', 0.05]] }),
  makePiece('fdr-jobs', 'Alive redraw, s17–s21: an archery target and a wobbling UP? DOWN? dial as an envelope 2 JOBS slides in FROM CONGRESS; JOB 1 MAXIMUM EMPLOYMENT — a café, office, factory and shop whose windows light up as people stream along the street; JOB 2 STABLE PRICES — grocery shelf price tags creep up a few cents while a shopper relaxes, RISING SLOWLY — NOTHING TO WORRY ABOUT; a big brass thermostat swings to 2% — INFLATION TARGET 2% A YEAR', {
    mood: 'light', Component: Jobs, beats: Object.values(KJ), sfx: [['s18:jobs', 'pop', 0.05], ['s21:percent', 'pop', 0.05]] }),
]
