// ============================================================
// SSX part c — Social Security alive redraw, s35–s53.
// ssr-slices (s35–s39): first eligible 2027: 90% of first $1,340 = $1,206; 32% of $1,340–$8,077 → ~$958 more; 15% above
//   $8,077 — Rosa doesn't reach it; total ≈ $2,164/month at full retirement age in today's terms; her pay and the formula
//   both grow with wages, so the real check is a bigger dollar number, in step with wages.
// ssr-compare (s40–s44): someone on $150,000 (almost 3× Rosa) gets ~$4,025/month — less than twice Rosa's; on purpose:
//   bigger share back to lower earners; checks rise with prices: 2027 +3.6%; Rosa can check her online statement.
// ssr-claim (s45–s50): step 4 — one big choice: when she starts; born 1960+: full retirement age 67; start at 62 → cut 30%
//   for life → ~$1,515; wait: +8% per year after 67 up to 70 → ~$2,683, 24% more than at 67.
// ssr-which (s51–s53): 62 gives 8 extra years of checks, waiting gives bigger checks; live past ~80 → waiting pays more in
//   total, if not → starting early does; no single right age: health, other savings, wanting to work.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Confetti, Burst,
  Calendar, Board, Lamp, Window, Phone, Laptop, Plant, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, Stub, Hall, Street, SSB, SSB2, RED, GRN } from './a'

// ------------------------------------------------------------ ssr-slices (s35–s39)
const KS = {
  s35: 's35', n1340a: 's35:1340', n1206: 's35:1206', dollars35: 's35:dollars', people: 's35:people', eligible: 's35:eligible', pays: 's35:pays', percent: 's35:percent', first: 's35:first', thats: "s35:that's",
  s36: 's36', n1340: 's36:1340', n8077: 's36:8077', for36: 's36:for', percent36: 's36:percent', amount: 's36:amount', between: 's36:between', rosa: 's36:rosa', about: 's36:about', more: 's36:more',
  s37: 's37', just: 's37:just', anything: 's37:anything', above: 's37:above', rosa37: 's37:rosa', reach: 's37:reach', slice: 's37:slice',
  s38: 's38', n2164: 's38:2164', add: 's38:add', check: "s38:check", full: 's38:full', age: 's38:age', month: 's38:month', terms: 's38:terms',
  s39: 's39', why: 's39:why', because: 's39:because', formula: 's39:formula', grow: 's39:grow', wages: 's39:wages', real: 's39:real', bigger: 's39:bigger', step: 's39:step',
}
const Slices: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'tiers'], [q.s38 - 4, 'sum'], [q.s39 - 4, 'wages']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'tiers' && (() => {
        // # Rosa's $4,333 as a horizontal ruler; three slice zones: 0–1,340 (90%), 1,340–8,077 (32%), 8,077+ (15%);
        //   coins pour back from each zone into a growing check; Rosa's marker sits inside zone 2
        const z = [[q.s35, '#5AC88A', '90%', '$1,206', 0, 1340], [q.s36, '#5A9AE8', '32%', '+$958', 1340, 8077], [q.s37, '#C8A0E8', '15%', '—', 8077, 10000]] as [number, string, string, string, number, number][]
        const X = (v: number) => 160 + v / 10000 * 1600
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          <Calendar x={200} y={170} top="ELIGIBLE" big="2027" c={C.red} s={0.65} />
          {z.map(([at, col, p, got, a, b], k) => <g key={k} opacity={0.3 + 0.7 * on(f, at, 10)}><rect x={X(a)} y={420} width={X(b) - X(a)} height={140} fill={col} stroke={INK} strokeWidth={5} opacity={k === 2 ? 0.45 : 1} /><text x={(X(a) + X(b)) / 2} y={510} textAnchor="middle" style={BB(k === 0 ? 36 : 60)} fill="#FFFFFF">{p}</text><text x={(X(a) + X(b)) / 2} y={660} textAnchor="middle" style={BB(50)} fill={k === 2 ? C.grey : GRN}>{got}</text></g>)}
          {[1340, 8077].map((v) => <text key={v} x={X(v)} y={400} textAnchor="middle" style={BB(34)} fill={INK}>${v.toLocaleString('en-US')}</text>)}
          <g transform={`translate(${X(4333)} 420)`}><path d="M0 0 V-120" stroke={RED} strokeWidth={8} /><path d="M-20 -20 L0 0 L20 -20" stroke={RED} strokeWidth={8} fill="none" /><Tag x={0} y={-160} t="ROSA · $4,333" s={0.5} fill="#FFE8A8" /></g>
          <rect x={X(4333)} y={420} width={X(10000) - X(4333)} height={140} fill="#FFFFFF" opacity={0.55} />
          <Cast who="investorF" pose={act(f, [[q.s35, 'think', 'neutral'], [q.s36, 'nodA', 'smiling'], [q.reach, 'shrug', 'neutral']])} at={P(1660, FL + 70, 0.6)} f={f} seed={4} />
          <Tag x={1100} y={900} t="ROSA DOESN'T REACH THE THIRD SLICE" s={0.55} fill={C.paper} o={on(f, q.reach, 8)} />
        </g>
      })()}
      {shot === 'sum' && (() => {
        // # the two slices stack into one check: $1,206 + $958 ≈ $2,164 A MONTH at full retirement age, "IN TODAY'S TERMS" stamp
        const t = on(f, q.add, 16)
        return <g>
          <Grad id="sss-s" top="#FFE8CC" bottom="#FFF6EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <g transform={`translate(560 ${FL})`}><rect x={-150} y={-360} width={300} height={360} fill="#5AC88A" stroke={INK} strokeWidth={6} /><text y={-160} textAnchor="middle" style={BB(56)} fill="#FFFFFF">$1,206</text><g transform={`translate(0 ${lerp(-900, -360, 0.3 + 0.7 * t)})`}><rect x={-150} y={-290} width={300} height={290} fill="#5A9AE8" stroke={INK} strokeWidth={6} /><text y={-130} textAnchor="middle" style={BB(56)} fill="#FFFFFF">+$958</text></g></g>
          <g transform={`translate(1260 440) rotate(-3) scale(${0.85 + 0.15 * pop(f, q.month)})`}><rect x={-320} y={-150} width={640} height={300} rx={12} fill="#F4ECD8" stroke={INK} strokeWidth={6} /><text x={-290} y={-90} style={BB(28)} fill={SSB2}>SOCIAL SECURITY · FULL RETIREMENT AGE</text><text x={-290} y={-30} style={BB(34)} fill={INK}>PAY TO: ROSA</text><text x={290} y={80} textAnchor="end" style={BB(90)} fill={GRN}>$2,164</text><text x={290} y={124} textAnchor="end" style={BB(26)} fill={INK}>A MONTH</text></g>
          <g transform={`translate(1360 760) rotate(-8) scale(${pop(f, q.terms)})`}><rect x={-200} y={-46} width={400} height={92} rx={10} fill="none" stroke={RED} strokeWidth={8} /><text y={16} textAnchor="middle" style={BB(44)} fill={RED}>IN TODAY'S TERMS</text></g>
        </g>
      })()}
      {shot === 'wages' && (() => {
        // # two escalators side by side, PAY and the FORMULA, climbing together over the years; her check rides up with them
        const t = span(f, q.because, q.step + 10)
        return <g>
          <rect width={W} height={H} fill="#EEF4F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8BC" />
          {[0, 1].map((k) => <g key={k}><path d={`M${300 + k * 300} ${FL} L${1300 + k * 300} 260`} stroke="#8A94A8" strokeWidth={50} />{Array.from({ length: 10 }, (_, j) => { const u = ((j / 10) + t * 0.6 + f / 400) % 1; return <rect key={j} x={lerp(300 + k * 300, 1300 + k * 300, u) - 30} y={lerp(FL, 260, u) - 20} width={60} height={20} fill="#5A6478" /> })}<Tag x={1300 + k * 300} y={200} t={k ? 'THE FORMULA' : 'HER PAY'} s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, k ? q.formula : q.because, 8)} /></g>)}
          <g transform={`translate(${lerp(500, 1300, t)} ${lerp(820, 340, t)})`}><rect x={-120} y={-70} width={240} height={140} rx={10} fill="#F4ECD8" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(44)} fill={GRN}>${Math.round(lerp(2164, 4100, t)).toLocaleString('en-US')}</text></g>
          <Tag x={600} y={160} t="BOTH GROW WITH WAGES OVER THE YEARS" s={0.6} fill="#D8F4D0" o={0.4 + 0.6 * on(f, q.grow, 8)} />
        </g>
      })()}
      <WGrade id="sss" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s36} /><Flash f={f} at={q.s37} /><Flash f={f} at={q.s38 - 4} /><Flash f={f} at={q.s39 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-compare (s40–s44)
const KC = {
  s40: 's40', compare: 's40:compare', someone: 's40:someone', earned: 's40:earned', year: 's40:year', almost: 's40:almost', three: 's40:three', times: 's40:times', pay: "s40:pay",
  s41: 's41', n4025: 's41:4025', about41: 's41:about', same: 's41:same', formula: 's41:formula', gives: 's41:gives', month: 's41:month', less: 's41:less', twice: 's41:twice', check: 's41:check',
  s42: 's42', purpose: 's42:purpose', bigger: 's42:bigger', share: 's42:share', lower: 's42:lower', earners: 's42:earners',
  s43: 's43', each43: 's43:each', n2027: 's43:2027', once: 's43:once', checks: 's43:checks', start: 's43:start', rise: 's43:rise', prices: 's43:prices', benefits: 's43:benefits', percent: 's43:percent',
  s44: 's44', own: 's44:own', numbers: 's44:numbers', statement: 's44:statement', online: 's44:online', earnings: 's44:earnings', record: 's44:record', estimate: 's44:estimate',
}
const Compare: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'pay'], [q.s41 - 4, 'check'], [q.s42 - 4, 'share'], [q.s43 - 4, 'cola'], [q.s44 - 4, 'online']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'pay' && (() => {
        // # two salary towers: Rosa $52,000 vs a high earner $150,000 (almost 3×)
        return <g>
          <Street id="ssc-p" FL={FL} />
          {[['ROSA', 52000, 560, 'investorF', q.s40], ['HIGH EARNER', 150000, 1280, 'investor', q.earned]].map(([n, v, x, w, at], k) => <g key={n as string}><rect x={(x as number) - 110} y={FL - (v as number) / 240 * (k ? 0.3 + 0.7 * on(f, at as number, 16) : 1)} width={220} height={(v as number) / 240 * (k ? 0.3 + 0.7 * on(f, at as number, 16) : 1)} fill={k ? '#C8A0E8' : '#9AD08A'} stroke={INK} strokeWidth={5} /><text x={x as number} y={FL - (v as number) / 240 - 30} textAnchor="middle" style={BB(48)} fill={INK}>${(v as number).toLocaleString('en-US')}</text><Cast who={w as string} pose={act(f, [[q.s40, k ? 'confident' : 'idle', 'smiling']])} at={P((x as number) + 220, FL + 70, 0.6)} f={f} seed={k ? 6 : 4} /></g>)}
          <Tag x={960} y={100} t="ALMOST THREE TIMES ROSA'S PAY" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.almost, 8)} />
        </g>
      })()}
      {shot === 'check' && (() => {
        // # their checks: Rosa $2,164 vs $4,025 — a ×2 ruler shows the big check stops short of double
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8CCD4" />
          <g transform={`translate(600 ${FL})`}><rect x={-140} y={-300} width={280} height={300} fill="#9AD08A" stroke={INK} strokeWidth={5} /><text y={-140} textAnchor="middle" style={BB(50)} fill={INK}>$2,164</text><text y={50} textAnchor="middle" style={BB(32)} fill={INK}>ROSA</text></g>
          <g transform={`translate(1200 ${FL})`}><rect x={-140} y={-558 * (0.3 + 0.7 * on(f, q.gives, 16))} width={280} height={558 * (0.3 + 0.7 * on(f, q.gives, 16))} fill="#C8A0E8" stroke={INK} strokeWidth={5} /><text y={-280} textAnchor="middle" style={BB(50)} fill={INK}>$4,025</text><text y={50} textAnchor="middle" style={BB(32)} fill={INK}>HIGH EARNER</text></g>
          <path d={`M960 ${FL - 600} H1400`} stroke={RED} strokeWidth={6} strokeDasharray="20 10" opacity={on(f, q.twice, 8)} /><text x={1420} y={FL - 590} style={BB(40)} fill={RED} opacity={on(f, q.twice, 8)}>2× ROSA</text>
          <Tag x={960} y={110} t="LESS THAN TWICE ROSA'S CHECK" s={0.7} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.less, 8)} />
        </g>
      })()}
      {shot === 'share' && (() => {
        // # two pay pies: the low earner gets a big wedge back, the high earner a smaller wedge — ON PURPOSE stamp
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          {[['LOWER EARNER', 560, 0.42, '#9AD08A'], ['HIGHER EARNER', 1360, 0.27, '#C8A0E8']].map(([n, x, sh, col]) => <g key={n as string} transform={`translate(${x} 540)`}><circle r={260} fill="#E8E4DC" stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -260 A260 260 0 ${(sh as number) > 0.5 ? 1 : 0} 1 ${260 * Math.sin((sh as number) * Math.PI * 2 * (0.3 + 0.7 * on(f, q.share, 16)))} ${-260 * Math.cos((sh as number) * Math.PI * 2 * (0.3 + 0.7 * on(f, q.share, 16)))} Z`} fill={col as string} stroke={INK} strokeWidth={5} /><text y={330} textAnchor="middle" style={BB(40)} fill={INK}>{n as string}</text><text x={100} y={-80} textAnchor="middle" style={BB(50)} fill={INK}>{Math.round((sh as number) * 100)}%</text></g>)}
          <g transform={`translate(960 140) rotate(-6) scale(${pop(f, q.purpose)})`}><rect x={-200} y={-50} width={400} height={100} rx={12} fill="none" stroke={GRN} strokeWidth={10} /><text y={18} textAnchor="middle" style={BB(56)} fill={GRN}>ON PURPOSE</text></g>
          <Tag x={960} y={960} t="A BIGGER SHARE OF PAY BACK TO LOWER EARNERS" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.bigger, 8)} />
        </g>
      })()}
      {shot === 'cola' && (() => {
        // # a grocery cart's price tag rises; the check rides an elevator up alongside it: 2027 +3.6%
        const t = on(f, q.percent, 16)
        return <g>
          <Grad id="ssc-c" top="#FFE8CC" bottom="#FFF6EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8C0A0" />
          <Calendar x={200} y={180} top="FOR" big="2027" c={C.red} s={0.7} />
          <g transform={`translate(620 ${FL - 60})`}><path d="M-160 -200 H160 L130 0 H-130 Z" fill="#C8CCD4" stroke={INK} strokeWidth={6} />{['#E86A4A', '#F4C04A', '#6AC86A', '#E8A0C0'].map((col, k) => <circle key={k} cx={-90 + k * 60} cy={-230} r={40} fill={col} stroke={INK} strokeWidth={4} />)}<circle cx={-100} cy={40} r={24} fill={INK} /><circle cx={100} cy={40} r={24} fill={INK} /><g transform={`translate(200 ${-300 - t * 120})`}><rect x={-80} y={-40} width={160} height={80} rx={8} fill="#FFE14A" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(36)} fill={INK}>PRICES ↑</text></g></g>
          <g transform={`translate(1300 ${FL - 200 - t * 120})`}><rect x={-200} y={-100} width={400} height={200} rx={12} fill="#F4ECD8" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={GRN}>CHECK ↑</text></g>
          <Board x={1300} y={200} w={420} h={150} c="#1E2A3A"><text x={0} y={22} textAnchor="middle" style={BB(80)} fill={C.gold}>+3.6%</text></Board>
          <Tag x={960} y={100} t="ONCE CHECKS START, THEY RISE WITH PRICES" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.rise, 8)} />
        </g>
      })()}
      {shot === 'online' && (() => {
        // # Rosa on her laptop: a statement page with a bar per year of earnings and an estimate box
        return <g>
          <Grad id="ssc-o" top="#E8F0FA" bottom="#F8FAFC" />
          <Window id="ssc-w" x={1500} y={120} w={340} h={300} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0C0" />
          <g transform="translate(760 500)"><rect x={-460} y={-320} width={920} height={600} rx={20} fill="#2A2E3A" /><rect x={-430} y={-290} width={860} height={540} fill="#FFFFFF" /><rect x={-430} y={-290} width={860} height={60} fill={SSB} /><text x={-400} y={-248} style={BB(30)} fill="#FFFFFF">MY SOCIAL SECURITY · STATEMENT</text>{Array.from({ length: 14 }, (_, k) => <rect key={k} x={-400 + k * 40} y={160 - (40 + k * 12)} width={30} height={40 + k * 12} fill={SSB} opacity={0.3 + 0.7 * on(f, q.earnings + k * 2, 6)} />)}<text x={-400} y={210} style={BB(26)} fill={INK}>EARNINGS ON YOUR RECORD</text><g transform="translate(260 -60)" opacity={0.35 + 0.65 * on(f, q.estimate, 8)}><rect x={-140} y={-80} width={280} height={160} rx={10} fill="#E8F6E8" stroke={GRN} strokeWidth={4} /><text y={-20} textAnchor="middle" style={BB(28)} fill={INK}>YOUR ESTIMATE</text><text y={40} textAnchor="middle" style={BB(50)} fill={GRN}>$2,164/MO</text></g></g>
          <Cast who="investorF" pose={act(f, [[q.s44, 'typeSit', 'neutral'], [q.estimate, 'thumbsUp', 'smiling']])} at={P(1500, FL + 70, 0.85)} f={f} seed={4} />
          <Tag x={760} y={120} t="ROSA CAN CHECK HER OWN NUMBERS ANY TIME" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.own, 8)} />
        </g>
      })()}
      <WGrade id="ssco" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s42 - 4} /><Flash f={f} at={q.s43 - 4} /><Flash f={f} at={q.s44 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-claim (s45–s50)
const KL = {
  s45: 's45', much: 's45:much', actually: 's45:actually', depends: 's45:depends', big: 's45:big', choice: 's45:choice', starts: 's45:starts',
  s46: 's46', anyone: 's46:anyone', born: 's46:born', later: 's46:later', full: 's46:full', retirement: 's46:retirement', age: 's46:age',
  s47: 's47', start: 's47:start', early: 's47:early', check: 's47:check', cut: 's47:cut', percent: 's47:percent', life: 's47:life',
  s48: 's48', n2164b: 's48:2164', instead: 's48:instead', about: 's48:about', month: 's48:month',
  s49: 's49', wait: 's49:wait', each: 's49:each', after: 's49:after', grows: 's49:grows', percent49: 's49:percent', age49: 's49:age',
  s50: 's50', n2683: 's50:2683', about50: 's50:about', thats: "s50:that's", month50: 's50:month', percent50: 's50:percent', more: 's50:more',
}
const Claim: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'dial'], [q.s47 - 4, 'early'], [q.s49 - 4, 'wait']] as [number, string][])
  const FL = 940
  // # a horizontal age track 62 … 70 used by all three shots
  const X = (a: number) => 300 + (a - 62) * 165
  const Track: React.FC<{ hi: number }> = ({ hi }) => <g><rect x={240} y={820} width={1440} height={30} rx={15} fill="#C8CCD4" stroke={INK} strokeWidth={4} />{Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${X(62 + k)} 835)`}><circle r={k + 62 === hi ? 30 : 16} fill={k + 62 === 67 ? SSB : k + 62 === hi ? C.gold : '#FFFFFF'} stroke={INK} strokeWidth={4} /><text y={80} textAnchor="middle" style={BB(40)} fill={INK}>{62 + k}</text></g>)}</g>
  return (
    <g>
      {shot === 'dial' && (() => {
        // # STEP 4: Rosa at a big start button; age track with 67 highlighted: FULL RETIREMENT AGE (born 1960 or later)
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 4 · WHEN TO CLAIM</text></Board>
          <Track hi={67} />
          <Cast who="investorF" pose={act(f, [[q.s45, 'think', 'neutral'], [q.choice, 'point', 'neutral']])} at={P(lerp(X(62), X(67), on(f, q.age, 30)), 800, 0.6)} f={f} seed={4} />
          <g transform={`translate(${X(67)} 520) scale(${0.6 + 0.4 * on(f, q.full, 12)})`}><rect x={-230} y={-70} width={460} height={140} rx={14} fill={SSB} stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" style={BB(36)} fill="#FFFFFF">FULL RETIREMENT AGE</text><text y={46} textAnchor="middle" style={BB(30)} fill="#BFE0FF">BORN 1960 OR LATER</text></g>
          <Tag x={960} y={250} t="ONE BIG CHOICE: WHEN SHE STARTS" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.big, 8)} />
        </g>
      })()}
      {shot === 'early' && (() => {
        // # at 62: the check is snipped 30% — $2,164 shrinks to ~$1,515 a month, padlocked FOR LIFE
        const t = on(f, q.cut, 16)
        const v = Math.round(lerp(2164, 1515, f >= q.s48 ? 1 : t))
        return <g>
          <rect width={W} height={H} fill="#FBF2F0" />
          <Track hi={62} />
          <Cast who="investorF" pose={act(f, [[q.s47, 'idle', 'neutral'], [q.cut, 'shock', 'worried']])} at={P(X(62), 800, 0.6)} f={f} seed={4} />
          <g transform="translate(960 420)"><rect x={-320} y={-150} width={640 * (1 - 0.3 * t)} height={300} rx={12} fill="#F4ECD8" stroke={INK} strokeWidth={6} /><rect x={-320 + 640 * (1 - 0.3 * t)} y={-150} width={640 * 0.3 * t} height={300} fill="#F4C0B8" opacity={1 - on(f, q.life, 10)} stroke={RED} strokeWidth={4} strokeDasharray="12 8" /><text x={-290} y={-80} style={BB(30)} fill={INK}>ROSA · STARTS AT 62</text><text x={-290} y={60} style={BB(96)} fill={GRN}>${v.toLocaleString('en-US')}</text><text x={-290} y={120} style={BB(28)} fill={INK}>A MONTH</text></g>
          <g transform={`translate(1500 300) rotate(-8) scale(${pop(f, q.percent)})`}><rect x={-140} y={-50} width={280} height={100} rx={12} fill="none" stroke={RED} strokeWidth={10} /><text y={20} textAnchor="middle" style={BB(66)} fill={RED}>−30%</text></g>
          <Tag x={1500} y={460} t="CUT FOR LIFE" s={0.65} fill="#FFD0C8" o={on(f, q.life, 8)} />
        </g>
      })()}
      {shot === 'wait' && (() => {
        // # waiting: a check that grows 8% a step from 67 to 70 — $2,164 → ~$2,683, +24%
        const t = span(f, q.grows, q.age49 + 10)
        const s50 = f >= q.s50
        const yrs = s50 ? 3 : Math.min(3, Math.floor(t * 3.99))
        return <g>
          <rect width={W} height={H} fill="#F0F8F2" />
          <Track hi={67 + yrs} />
          <Cast who="investorF" pose={act(f, [[q.s49, 'relax', 'neutral'], [q.s50, 'celebrate', 'smiling']])} at={P(X(67 + yrs), 800, 0.6)} f={f} seed={4} />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${X(67 + k)} ${700})`} opacity={k <= yrs ? 1 : 0.2}><rect x={-60} y={-(200 + k * 50)} width={120} height={200 + k * 50} fill={k === 3 ? C.gold : '#9AD08A'} stroke={INK} strokeWidth={4} />{k > 0 && <text y={-(220 + k * 50)} textAnchor="middle" style={BB(32)} fill={GRN}>+8%</text>}</g>)}
          <Board x={600} y={300} w={560} h={200} c="#1E2A3A"><text x={0} y={-30} textAnchor="middle" style={BB(32)} fill="#BFE0FF">AT {67 + yrs}</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>${[2164, 2337, 2510, 2683][yrs].toLocaleString('en-US')}</text></Board>
          {s50 && <Tag x={600} y={480} t="24% MORE THAN AT 67" s={0.6} fill="#D8F4D0" o={on(f, q.more, 8)} />}
          {!s50 && <Tag x={600} y={480} t="WAIT: +8% FOR EACH YEAR AFTER 67" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.wait, 8)} />}
        </g>
      })()}
      <WGrade id="ssl" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s47 - 4} /><Flash f={f} at={q.s48} /><Flash f={f} at={q.s49 - 4} /><Flash f={f} at={q.s50} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-which (s51–s53)
const KW = {
  s51: 's51', which: 's51:which', better: 's51:better', starting: 's51:starting', gives: 's51:gives', eight: 's51:eight', extra: 's51:extra', years: 's51:years', waiting: 's51:waiting', bigger: 's51:bigger', checks: 's51:checks',
  s52: 's52', lives: 's52:lives', past: 's52:past', catch: 's52:catch', waiting52: 's52:waiting', more: 's52:more', total: 's52:total', starting52: 's52:starting', early: 's52:early',
  s53: 's53', single: 's53:single', right: 's53:right', age: 's53:age', everyone: 's53:everyone', health: 's53:health', savings: 's53:savings', work: 's53:work', matter: 's53:matter',
}
const Which: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KW)
  const shot = cut(f, [[0, 'race'], [q.s52 - 4, 'cross'], [q.s53 - 4, 'factors']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'race' && (() => {
        // # two runners: 62 — starts early with small coins (8 extra years of checks); 70 — starts late with big coin bags
        const t = span(f, q.s51, q.checks + 10)
        return <g>
          <Grad id="ssw-r" top="#BFE4F4" bottom="#F4FAEA" />
          <rect x={0} y={640} width={W} height={440} fill="#B8D890" />
          {[0, 1].map((k) => <path key={k} d={`M0 ${720 + k * 160} H1920`} stroke="#E8D4A8" strokeWidth={90} />)}
          <g transform={`translate(${lerp(240, 1400, t)} 0)`}><Cast who="investorF" pose={act(f, [[q.s51, 'runA', 'smiling'], [q.s51 + 6, 'runB', 'smiling'], [q.s51 + 12, 'runA', 'smiling'], [q.s51 + 18, 'runB', 'smiling']])} at={P(0, 760, 0.45)} f={f} seed={4} /><Tag x={0} y={460} t="START AT 62" s={0.45} fill="#FFE8A8" />{Array.from({ length: 4 }, (_, k) => <Coin key={k} x={-120 - k * 60} y={680} s={0.4} />)}</g>
          <g transform={`translate(${lerp(240, 1100, Math.max(0, t - 0.4) / 0.6)} 0)`}><Cast who="investorF" pose={act(f, [[q.s51, 'idle', 'neutral'], [q.waiting, 'carryHeavy', 'smiling']])} at={P(0, 920, 0.45)} f={f + 9} seed={4} /><Tag x={0} y={620} t="WAIT TO 70" s={0.45} fill="#D8F4D0" />{Array.from({ length: 2 }, (_, k) => <CoinStack key={k} x={-140 - k * 90} y={900} n={6} s={0.8} />)}</g>
          <Tag x={960} y={120} t="8 EXTRA YEARS OF CHECKS — OR BIGGER CHECKS?" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.eight, 8)} />
        </g>
      })()}
      {shot === 'cross' && (() => {
        // # running totals by age: two lines cross at about 80 — after that WAITING PAYS MORE
        const X = (a: number) => 240 + (a - 62) * 52, Y = (v: number) => 900 - v / 1100
        const t = span(f, q.lives, q.early + 10)
        const end = 62 + t * 30
        const pE = Array.from({ length: Math.max(2, Math.round(end - 61)) }, (_, k) => [X(62 + k), Y((k) * 1515 * 12)])
        const pW = Array.from({ length: Math.max(0, Math.round(end - 69)) }, (_, k) => [X(70 + k), Y(k * 2683 * 12)])
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          <path d="M240 900 H1840 M240 900 V140" stroke={INK} strokeWidth={6} />{[62, 67, 70, 80, 90].map((a) => <text key={a} x={X(a)} y={950} textAnchor="middle" style={BB(36)} fill={INK}>{a}</text>)}
          <path d={`M${pE.map((p) => p.join(' ')).join(' L')}`} stroke={RED} strokeWidth={10} fill="none" />
          {pW.length > 1 && <path d={`M${pW.map((p) => p.join(' ')).join(' L')}`} stroke={GRN} strokeWidth={10} fill="none" />}
          <g transform={`translate(${X(80.5)} ${Y(18.5 * 1515 * 12)})`} opacity={on(f, q.catch, 8)}><circle r={30} fill="none" stroke={C.gold} strokeWidth={8} /><Tag x={0} y={-90} t="≈ AGE 80" s={0.5} fill="#FFE8A8" /></g>
          <Tag x={1500} y={200} t="LIVE PAST ~80 → WAITING PAYS MORE IN TOTAL" s={0.45} fill="#D8F4D0" o={on(f, q.waiting52, 8)} />
          <Tag x={1500} y={300} t="IF NOT → STARTING EARLY DOES" s={0.45} fill="#FFD0C8" o={on(f, q.early, 8)} />
          <text x={X(68)} y={Y(7 * 1515 * 12) - 20} style={BB(30)} fill={RED}>START 62</text><text x={X(86)} y={Y(15 * 2683 * 12) - 20} style={BB(30)} fill={GRN} opacity={t > 0.75 ? 1 : 0}>WAIT TO 70</text>
        </g>
      })()}
      {shot === 'factors' && (() => {
        // # Rosa weighs three cards on a balance: HEALTH · OTHER SAVINGS · STILL WANT TO WORK?
        const cards = [['HEALTH', q.health, '#F4C0D0'], ['OTHER SAVINGS', q.savings, '#9AD08A'], ['STILL WANT TO WORK?', q.work, '#9AC8E8']] as [string, number, string][]
        return <g>
          <Grad id="ssw-f" top="#FFE8CC" bottom="#FFF6EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <Cast who="investorF" pose={act(f, [[q.s53, 'weighA', 'neutral'], [q.health, 'weighB', 'neutral'], [q.savings, 'weighA', 'neutral'], [q.work, 'weighB', 'neutral']])} at={P(400, FL + 70, 0.85)} f={f} seed={4} />
          {cards.map(([t, at, col], k) => <g key={t} transform={`translate(${900 + k * 330} ${lerp(260, 540, 0.35 + 0.65 * on(f, at, 14))}) rotate(${-4 + k * 4})`} opacity={0.4 + 0.6 * on(f, at, 8)}><rect x={-150} y={-110} width={300} height={220} rx={16} fill={col} stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(t.length > 14 ? 30 : 44)} fill={INK}>{t}</text></g>)}
          <Tag x={1230} y={120} t="NO SINGLE RIGHT AGE FOR EVERYONE" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.single, 8)} />
        </g>
      })()}
      <WGrade id="ssw" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s52 - 4} /><Flash f={f} at={q.s53 - 4} />
    </g>
  )
}

export const SSX_C = [
  makePiece('ssr-slices', 'Alive redraw, s35–s39: ELIGIBLE 2027 a ruler of three colored zones 90% (to $1,340) → $1,206, 32% (to $8,077) → +$958, 15% above → —, with a red ROSA · $4,333 arrow inside the second zone, ROSA DOESN\'T REACH THE THIRD SLICE; green $1,206 and blue +$958 blocks stack beside a check PAY TO: ROSA $2,164 A MONTH at FULL RETIREMENT AGE stamped IN TODAY\'S TERMS; two escalators HER PAY and THE FORMULA climb together while her check rides up, BOTH GROW WITH WAGES OVER THE YEARS', {
    mood: 'light', Component: Slices, beats: Object.values(KS), sfx: [['s38:month', 'pop', 0.06], ['s38:terms', 'tick', 0.05]] }),
  makePiece('ssr-compare', 'Alive redraw, s40–s44: on a street Rosa\'s $52,000 tower vs a high earner\'s $150,000 tower, ALMOST THREE TIMES ROSA\'S PAY; their checks $2,164 vs $4,025 under a red dashed 2× ROSA line, LESS THAN TWICE ROSA\'S CHECK; two pies LOWER EARNER 42% vs HIGHER EARNER 27% under a green ON PURPOSE stamp; FOR 2027 a grocery cart\'s PRICES ↑ tag and a CHECK ↑ rise together, +3.6%; Rosa at a laptop reading MY SOCIAL SECURITY · STATEMENT with yearly earnings bars and YOUR ESTIMATE $2,164/MO', {
    mood: 'light', Component: Compare, beats: Object.values(KC), sfx: [['s42:purpose', 'pop', 0.05], ['s43:percent', 'pop', 0.05]] }),
  makePiece('ssr-claim', 'Alive redraw, s45–s50: STEP 4 · WHEN TO CLAIM — an age track 62…70 as Rosa walks to a blue 67 node, FULL RETIREMENT AGE · BORN 1960 OR LATER, ONE BIG CHOICE: WHEN SHE STARTS; at 62 her check ROSA · STARTS AT 62 is snipped from $2,164 down to $1,515 a month under a red −30% stamp, CUT FOR LIFE; waiting, bars grow +8% per year from 67 to a gold 70 while a board counts $2,164 → $2,683, 24% MORE THAN AT 67, and Rosa cheers', {
    mood: 'light', Component: Claim, beats: Object.values(KL), sfx: [['s47:percent', 'tick', 0.05], ['s50:more', 'pop', 0.05]] }),
  makePiece('ssr-which', 'Alive redraw, s51–s53: a two-lane track — START AT 62 Rosa runs early with a trickle of coins, WAIT TO 70 Rosa sets off later hauling coin stacks, 8 EXTRA YEARS OF CHECKS — OR BIGGER CHECKS?; a running-total chart where the red START 62 line is crossed by the green WAIT TO 70 line at a gold ≈ AGE 80 ring, LIVE PAST ~80 → WAITING PAYS MORE IN TOTAL / IF NOT → STARTING EARLY DOES; Rosa weighs three cards HEALTH · OTHER SAVINGS · STILL WANT TO WORK?, NO SINGLE RIGHT AGE FOR EVERYONE', {
    mood: 'light', Component: Which, beats: Object.values(KW), sfx: [['s52:catch', 'pop', 0.05], ['s53:single', 'pop', 0.04]] }),
]
