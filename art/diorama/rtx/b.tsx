// ============================================================
// RTX part b — Retirement accounts alive redraw, s21–s36.
// rtr-match (s21–s24): if Jordan only puts in 3% → $1,380, company adds $690; the other $690 of match left behind
//   every year; the match is part of Jordan's pay but only if Jordan puts money in first; money comes straight out of
//   each paycheck before Jordan sees it → saving on autopilot.
// rtr-vest (s25–s28): catch: vesting — leave the job too early and some company money stays behind; Jordan's own
//   contributions always belong to Jordan; ceiling: in 2026 at most $24,500/yr from own pay, $32,500 from age 50;
//   not every job offers a 401k — what if yours doesn't, or you want a second box?
// rtr-ira (s29–s36): step 3: an IRA (individual retirement account) is a box you open yourself at a bank or brokerage;
//   no employer; anyone with work income can put in up to $7,500 in 2026 or $8,600 from 50; wider range of
//   investments; not locked to one company, can move it; no match; can have a 401k and an IRA at the same time; but
//   then the upfront tax break on a traditional IRA starts shrinking for singles above $81,000; now: who hands you the
//   box — the bigger choice is the second question: when do you pay the tax.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Confetti, Burst,
  Calendar, Board, Lamp, Window, Phone, Laptop, Plant, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, RBox, Snip, Office, BOX, BOX2, TAXR } from './a'

// ------------------------------------------------------------ rtr-match (s21–s24)
const KM = {
  s21: 's21', n1380: 's21:1380', thats21: "s21:that's", dollars21: 's21:dollars', compare: 's21:compare', jordan: 's21:jordan', only: 's21:only', put: 's21:put', percent: 's21:percent', company: 's21:company', add: 's21:add', half: 's21:half', just: 's21:just',
  s22: 's22', leave: 's22:leave', other: 's22:other', match: 's22:match', behind: 's22:behind', every: 's22:every', year: 's22:year',
  s23: 's23', called: 's23:called', match23: 's23:match', really: 's23:really', part: 's23:part', pay: 's23:pay', gets: 's23:gets', putting: 's23:putting', first: 's23:first',
  s24: 's24', money: 's24:money', straight: 's24:straight', paycheck: 's24:paycheck', before: 's24:before', sees: 's24:sees', saving: 's24:saving', autopilot: 's24:autopilot',
}
const Match: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM)
  const shot = cut(f, [[0, 'three'], [q.s22 - 4, 'behind'], [q.s23 - 4, 'pay'], [q.s24 - 4, 'auto']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'three' && (() => {
        // # side by side: 6% column (2,760 + 1,380) vs 3% column (1,380 + only 690)
        const t = 0.3 + 0.7 * on(f, q.only, 16)
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          {[[560, '6%', 2760, 1380, 1], [1360, '3%', 1380, 690, t]].map(([x, p, own, m, s], k) => <g key={k} transform={`translate(${x} ${FL})`}><rect x={-150} y={-(own as number) / 8} width={300} height={(own as number) / 8} fill="#9AD08A" stroke={INK} strokeWidth={5} /><text y={-(own as number) / 16 + 16} textAnchor="middle" style={BB(44)} fill={INK}>${(own as number).toLocaleString('en-US')}</text><rect x={-150} y={-(own as number) / 8 - (m as number) / 8} width={300} height={(m as number) / 8} fill={C.gold} stroke={INK} strokeWidth={5} opacity={k ? on(f, q.add, 8) * 0.7 + 0.3 : 1} /><text y={-(own as number) / 8 - (m as number) / 16 + 14} textAnchor="middle" style={BB(40)} fill={INK}>+${(m as number).toLocaleString('en-US')}</text><g transform={`translate(0 -${(own as number) / 8 + (m as number) / 8 + 80})`}><Tag x={0} y={0} t={`JORDAN PUTS IN ${p}`} s={0.55} fill={k ? '#FFD0C8' : '#D8F4D0'} o={k ? s as number : 1} /></g></g>)}
          <Cast who="worker" pose={act(f, [[q.s21, 'think', 'neutral'], [q.just, 'shrug', 'worried']])} at={P(960, FL + 70, 0.6)} f={f} seed={2} />
          <Tag x={960} y={90} t="NOW COMPARE" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.compare, 8)} />
        </g>
      })()}
      {shot === 'behind' && (() => {
        // # Jordan walks off while a pile of $690 sits on the office floor — a year calendar flips and another $690 pile appears each year
        const yrs = 1 + Math.floor(clamp01(span(f, q.every, q.year + 30)) * 4)
        return <g>
          <Office id="rtm-b" FL={FL} f={f} />
          {Array.from({ length: yrs }, (_, k) => <g key={k} transform={`translate(${380 + k * 220} ${FL - 20})`} opacity={k === yrs - 1 ? on(f, k ? q.every + k * 8 : q.s22, 8) * 0.7 + 0.3 : 1}><Bill x={0} y={-30} s={1.1} r={-6} /><Bill x={20} y={-60} s={1.1} r={8} /><Tag x={0} y={-150} t="$690" s={0.5} fill="#FFE8A8" /></g>)}
          <Cast who="worker" pose={act(f, [[q.s22, 'walkA', 'neutral'], [q.leave + 6, 'walkB', 'neutral'], [q.leave + 12, 'walkA', 'neutral'], [q.leave + 18, 'walkB', 'neutral']])} at={P(lerp(1400, 1760, span(f, q.s22, q.year)), FL + 70, 0.8)} f={f} seed={2} />
          <Calendar x={1500} y={260} top="YEAR" big={`${yrs}`} c={C.red} s={0.8} />
          <Tag x={760} y={360} t="$690 OF MATCH LEFT BEHIND — EVERY SINGLE YEAR" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.behind, 8)} />
        </g>
      })()}
      {shot === 'pay' && (() => {
        // # a paycheck stub with a MATCH line on it — locked behind a door; Jordan's coin goes in first and the door swings open
        const open = on(f, q.putting, 16)
        return <g>
          <rect width={W} height={H} fill="#F2F6F4" />
          <g transform="translate(560 540)"><rect x={-280} y={-320} width={560} height={640} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-250} textAnchor="middle" style={BB(44)} fill={INK}>JORDAN'S PAY</text>{[['SALARY', '$46,000'], ['BENEFITS', '✓'], ['THE MATCH', '$1,380']].map(([a, b], k) => <g key={a} transform={`translate(0 ${-140 + k * 110})`} opacity={k === 2 ? 0.35 + 0.65 * on(f, q.part, 8) : 1}><text x={-230} y={14} style={BB(40)} fill={k === 2 ? '#2A8A4A' : INK}>{a}</text><text x={230} y={14} textAnchor="end" style={BB(40)} fill={k === 2 ? '#2A8A4A' : INK}>{b}</text></g>)}</g>
          <g transform="translate(1320 600)"><rect x={-200} y={-300} width={400} height={500} rx={10} fill="#E8E0D0" stroke={INK} strokeWidth={6} /><CoinStack x={0} y={160} n={8} s={1.2} /><g transform={`translate(-200 -300) scale(${1 - open * 0.85} 1)`}><rect x={0} y={0} width={400} height={500} fill="#8A5A34" stroke={INK} strokeWidth={6} /><circle cx={360} cy={260} r={16} fill={C.gold} /></g></g>
          <g transform={`translate(${lerp(1700, 1320, on(f, q.putting, 14))} ${lerp(300, 560, on(f, q.putting, 14))})`} opacity={on(f, q.gets, 8)}><Coin x={0} y={0} s={1.4} /></g>
          <Tag x={1320} y={160} t="ONLY IF JORDAN PUTS MONEY IN FIRST" s={0.55} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.gets, 8)} />
          <Tag x={560} y={960} t="THE MATCH IS REALLY PART OF JORDAN'S PAY" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.part, 8)} />
        </g>
      })()}
      {shot === 'auto' && (() => {
        // # a payroll conveyor: each paycheck rolls past a robot arm that slices a slice off into the teal box before reaching Jordan
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <rect x={80} y={640} width={1400} height={40} rx={20} fill="#4A5468" />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={120 + k * 120} cy={660} r={14} fill="#8A94A8" />)}
          {Array.from({ length: 4 }, (_, k) => { const u = ((f / 90) + k / 4) % 1; const x = lerp(120, 1460, u); const cutDone = x > 700; return <g key={k} transform={`translate(${x} 600)`}><rect x={-80} y={-40} width={cutDone ? 130 : 160} height={80} rx={6} fill="#E8F6E8" stroke={INK} strokeWidth={4} /><text x={cutDone ? -15 : 0} y={12} textAnchor="middle" style={BB(28)} fill="#2A8A4A">PAY</text></g> })}
          <g transform="translate(700 380)"><rect x={-20} y={-200} width={40} height={200} fill="#8A94A8" /><path d={`M0 0 L${Math.sin(f / 10) * 40} 160`} stroke="#8A94A8" strokeWidth={30} /><text y={-220} textAnchor="middle" style={BB(30)} fill={INK}>PAYROLL</text></g>
          <path d="M700 700 Q700 820 760 860" stroke={BOX} strokeWidth={20} fill="none" strokeDasharray="20 16" strokeDashoffset={-f * 3} />
          <RBox x={760} y={FL} s={0.8} label="401(k)" />
          <Cast who="worker" pose={act(f, [[q.s24, 'relax', 'smiling'], [q.autopilot, 'leanBack', 'smiling']])} at={P(1680, FL + 70, 0.8)} f={f} seed={2} />
          <Tag x={760} y={140} t="STRAIGHT OUT OF EACH PAYCHECK — BEFORE JORDAN SEES IT" s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, q.straight, 8)} />
          <Tag x={1500} y={300} t="SAVING ON AUTOPILOT" s={0.65} fill="#D8F4D0" o={on(f, q.autopilot, 8)} />
        </g>
      })()}
      <WGrade id="rtm" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s22 - 4} /><Flash f={f} at={q.s23 - 4} /><Flash f={f} at={q.s24 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-vest (s25–s28)
const KV = {
  s25: 's25', catch: 's25:catch', part: 's25:part', waiting: 's25:waiting', period: 's25:period', vesting: 's25:vesting', leave: 's25:leave', job: 's25:job', early: 's25:early', money: 's25:money', stay: 's25:stay', behind: 's25:behind',
  s26: 's26', own: 's26:own', contributions: 's26:contributions', always: 's26:always', belong: 's26:belong',
  s27: 's27', n32500: 's27:32500', ceiling: 's27:ceiling', most: 's27:most', pay: 's27:pay', dollars: 's27:dollars', year: 's27:year', age: 's27:age',
  s28: 's28', every: 's28:every', job28: 's28:job', offers: 's28:offers', happens: 's28:happens', yours: 's28:yours', second: 's28:second', box: 's28:box',
}
const Vest: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KV)
  const shot = cut(f, [[0, 'vest'], [q.s26 - 4, 'own'], [q.s27 - 4, 'ceiling'], [q.s28 - 4, 'none']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'vest' && (() => {
        // # an hourglass beside the box: the company's coins sit behind a timed gate; Jordan walks out early with a cardboard box and only part follows
        const leave = on(f, q.leave, 20)
        return <g>
          <Office id="rtv-v" FL={FL} f={f} />
          <g transform="translate(400 520)"><path d="M-90 -200 H90 L10 0 L90 200 H-90 L-10 0 Z" fill="#FFF8E8" stroke={INK} strokeWidth={6} /><path d={`M-60 ${-180 + 120 * ((f / 200) % 1)} H60 L10 -10 H-10 Z`} fill="#E8C070" /><path d={`M-70 190 H70 L0 ${190 - 120 * ((f / 200) % 1)} Z`} fill="#E8C070" /><text y={260} textAnchor="middle" style={BB(40)} fill={INK}>VESTING</text></g>
          <RBox x={860} y={FL - 10} s={1.1} label="COMPANY'S PART">{Array.from({ length: 6 }, (_, k) => <CoinStack key={k} x={-150 + k * 60} y={-20} n={3} s={0.5} />)}</RBox>
          <path d="M680 640 V930 M1040 640 V930" stroke="#6A6A74" strokeWidth={10} opacity={on(f, q.waiting, 8)} />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${700 + k * 50} 640 V930`} stroke="#6A6A74" strokeWidth={6} opacity={on(f, q.period, 8)} />)}
          <Cast who="worker" pose={act(f, [[q.s25, 'idle', 'neutral'], [q.leave, 'carry', 'worried'], [q.leave + 8, 'walkA', 'worried'], [q.leave + 16, 'walkB', 'worried'], [q.money, 'despair', 'worried']])} at={P(lerp(1360, 1720, leave), FL + 70, 0.8)} f={f} seed={2} />
          <Tag x={1500} y={300} t="LEAVE TOO EARLY → SOME OF IT STAYS BEHIND" s={0.55} fill="#FFD0C8" o={on(f, q.early, 8)} />
          <Tag x={960} y={90} t="ONE CATCH: A WAITING PERIOD CALLED VESTING" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.catch, 8)} />
        </g>
      })()}
      {shot === 'own' && (() => {
        // # Jordan hugs their own coin jar labeled JORDAN'S OWN MONEY — a golden 100% ALWAYS YOURS seal
        return <g>
          <Grad id="rtv-o" top="#FFE8C8" bottom="#FFF8EE" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <Cast who="worker" pose={act(f, [[q.s26, 'hug', 'smiling'], [q.belong, 'holdChest', 'smiling']])} at={P(760, FL + 70, 0.9)} f={f} seed={2} />
          <g transform="translate(1260 720)"><path d="M-150 -220 H150 V200 Q150 240 110 240 H-110 Q-150 240 -150 200 Z" fill="#E8F4FF" opacity={0.8} stroke={INK} strokeWidth={6} /><rect x={-160} y={-260} width={320} height={50} rx={10} fill={BOX2} stroke={INK} strokeWidth={5} />{Array.from({ length: 10 }, (_, k) => <Coin key={k} x={-90 + (k % 4) * 60} y={190 - Math.floor(k / 4) * 60} s={0.8} />)}<text y={-120} textAnchor="middle" style={BB(32)} fill={INK}>JORDAN'S OWN</text></g>
          <g transform={`translate(1560 360) rotate(-10) scale(${pop(f, q.always)})`}><circle r={130} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" style={BB(56)} fill={INK}>100%</text><text y={44} textAnchor="middle" style={BB(30)} fill={INK}>ALWAYS YOURS</text></g>
          <Tag x={960} y={100} t="JORDAN'S OWN CONTRIBUTIONS ALWAYS BELONG TO JORDAN" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.contributions, 8)} />
        </g>
      })()}
      {shot === 'ceiling' && (() => {
        // # coins stack toward a glass ceiling line at $24,500; a taller line for 50+ at $32,500
        const t = 0.3 + 0.7 * span(f, q.most, q.dollars + 20)
        return <g>
          <rect width={W} height={H} fill="#F2F6F4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D4CC" />
          <Calendar x={200} y={180} top="IN" big="2026" c={C.red} s={0.7} />
          <path d="M300 420 H1300" stroke="#7AC8E8" strokeWidth={16} /><text x={1320} y={432} style={BB(44)} fill={INK}>$24,500 A YEAR</text>
          <path d="M300 260 H1300" stroke="#C8A0E8" strokeWidth={16} strokeDasharray="30 14" opacity={on(f, q.age, 8)} /><text x={1320} y={272} style={BB(40)} fill={INK} opacity={on(f, q.age, 8)}>$32,500 FROM AGE 50</text>
          {Array.from({ length: 8 }, (_, k) => <CoinStack key={k} x={400 + k * 110} y={FL} n={Math.round(t * 22)} s={0.9} />)}
          <Cast who="worker" pose={act(f, [[q.s27, 'reachUp', 'neutral'], [q.dollars, 'pointUp', 'neutral']])} at={P(1580, FL + 70, 0.78)} f={f} seed={2} />
          <Tag x={760} y={100} t="THERE'S ALSO A CEILING" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.ceiling, 8)} />
        </g>
      })()}
      {shot === 'none' && (() => {
        // # a row of job signs — café, delivery van, freelancer laptop — each with "NO 401(k)"; a second empty box with a "?"
        const jobs = [['CAFÉ', '#E89A6A'], ['DELIVERY', '#6AA8E8'], ['FREELANCE', '#9ACF8A']] as [string, string][]
        return <g>
          <Grad id="rtv-n" top="#C8E4F8" bottom="#F6FAF0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8A8" />
          {jobs.map(([t, col], k) => <g key={t} transform={`translate(${300 + k * 420} ${FL})`} opacity={0.35 + 0.65 * on(f, q.job28 + k * 6, 8)}><rect x={-160} y={-360} width={320} height={360} fill={col} stroke={INK} strokeWidth={6} /><rect x={-100} y={-140} width={200} height={140} fill="#2A3444" /><rect x={-180} y={-400} width={360} height={60} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-358} textAnchor="middle" style={BB(36)} fill={INK}>{t}</text><g transform="translate(0 -250) rotate(-8)"><rect x={-110} y={-30} width={220} height={60} rx={8} fill="#FFFFFF" stroke={TAXR} strokeWidth={5} /><text y={12} textAnchor="middle" style={BB(32)} fill={TAXR}>NO 401(k)</text></g></g>)}
          <g transform={`translate(1640 ${FL - 10}) scale(${0.5 + 0.5 * on(f, q.second, 12)})`}><RBox x={0} y={0} s={0.8} label="BOX #2?" col="#C8A0E8" /></g>
          <Tag x={960} y={100} t="NOT EVERY JOB OFFERS A 401(k)" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.every, 8)} />
        </g>
      })()}
      <WGrade id="rtv" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s26 - 4} /><Flash f={f} at={q.s27 - 4} /><Flash f={f} at={q.s28 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-ira (s29–s36)
const KI = {
  s29: 's29', step: 's29:step', three: 's29:three', ira: 's29:ira', short: 's29:short', individual: 's29:individual', box: 's29:box', open: 's29:open', yourself: 's29:yourself', bank: 's29:bank', brokerage: 's29:brokerage',
  s30: 's30', or30: 's30:or', up30: 's30:up', dollars30: 's30:dollars', employer: 's30:employer', involved: 's30:involved', anyone: 's30:anyone', income: 's30:income', work: 's30:work', money: 's30:money', age: 's30:age',
  s31: 's31', yourself31: 's31:yourself', usually31: 's31:usually', because: 's31:because', pick: 's31:pick', wider: 's31:wider', range: 's31:range', investments: 's31:investments', plan: 's31:plan', offers: 's31:offers',
  s32: 's32', locked: 's32:locked', company: 's32:company', move: 's32:move', different: 's32:different', later: 's32:later',
  s33: 's33', dont: "s33:don't", get: 's33:get', match: 's33:match', nobody: 's33:nobody', adds: 's33:adds', extra: 's33:extra',
  s34: 's34', have: 's34:have', work34: 's34:work', same: 's34:same', time: 's34:time',
  s35: 's35', upfront: 's35:upfront', tax: 's35:tax', break: 's35:break', traditional: 's35:traditional', starts: 's35:starts', shrinking: 's35:shrinking', single: 's35:single', earning: 's35:earning', above: 's35:above',
  s36: 's36', know: 's36:know', hands: 's36:hands', bigger: 's36:bigger', choice: 's36:choice', second: 's36:second', question: 's36:question', when: 's36:when', pay: 's36:pay',
}
const Ira: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KI)
  const shot = cut(f, [[0, 'bank'], [q.s30 - 4, 'limit'], [q.s31 - 4, 'menu'], [q.s32 - 4, 'move'], [q.s33 - 4, 'nomatch'], [q.s34 - 4, 'both'], [q.s36 - 4, 'second']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'bank' && (() => {
        // # STEP 3: you walk up to a brokerage counter and open your OWN purple box; I·R·A letters unfold into INDIVIDUAL RETIREMENT ACCOUNT
        return <g>
          <Grad id="rti-b" top="#EAE4F8" bottom="#F8F6FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A898B8" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 3 · THE IRA</text></Board>
          <g transform={`translate(1440 ${FL})`}><rect x={-340} y={-500} width={680} height={500} fill="#F4EEF8" stroke={INK} strokeWidth={6} /><path d="M-380 -500 L0 -620 L380 -500 Z" fill="#D8C8E8" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-300 + k * 160} y={-460} width={40} height={300} fill="#E0D4EC" />)}<rect x={-340} y={-160} width={680} height={160} fill="#C8B4DC" stroke={INK} strokeWidth={5} /><text y={-540} textAnchor="middle" style={BB(36)} fill={INK}>BANK · BROKERAGE</text></g>
          <Cast who="hero" pose={act(f, [[q.s29, 'walkA', 'neutral'], [q.s29 + 8, 'walkB', 'neutral'], [q.open, 'reachDown', 'smiling'], [q.yourself, 'holdChest', 'smiling']])} at={P(lerp(500, 820, span(f, q.s29, q.open)), FL + 70, 0.82)} f={f} />
          <RBox x={1180} y={FL - 170} s={0.7} label="IRA" col="#9A78C8" open={on(f, q.open, 12)} />
          <g transform="translate(560 340)">{['INDIVIDUAL', 'RETIREMENT', 'ACCOUNT'].map((w, k) => <g key={w} transform={`translate(0 ${k * 80})`} opacity={0.3 + 0.7 * on(f, q.individual + k * 6, 8)}><text x={-200} y={20} textAnchor="middle" style={BB(80)} fill="#9A78C8">{w[0]}</text><text x={-150} y={20} style={BB(56)} fill={INK}>{w.slice(1)}</text></g>)}</g>
        </g>
      })()}
      {shot === 'limit' && (() => {
        // # NO EMPLOYER (boss silhouette crossed) — anyone with work income; a jar fills to $7,500 in 2026, a taller line $8,600 from 50
        const t = 0.3 + 0.7 * span(f, q.money, q.age + 10)
        return <g>
          <rect width={W} height={H} fill="#F6F2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8D8" />
          <g transform="translate(320 480)" opacity={0.4 + 0.6 * on(f, q.employer, 8)}><circle cy={-80} r={70} fill="#8A8A96" /><path d="M-110 120 Q-110 -10 0 -10 Q110 -10 110 120 Z" fill="#8A8A96" /><path d="M-160 -170 L160 170" stroke={TAXR} strokeWidth={16} /><text y={220} textAnchor="middle" style={BB(36)} fill={INK}>NO EMPLOYER INVOLVED</text></g>
          {['worker', 'investorF', 'buyer'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.anyone, 'thumbsUp', 'smiling']])} at={P(720 + k * 150, FL + 70, 0.5)} f={f + k * 9} seed={k + 2} />)}
          <Tag x={870} y={420} t="ANYONE WITH INCOME FROM WORK" s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, q.anyone, 8)} />
          <g transform={`translate(1460 ${FL})`}><path d="M-180 -560 V-20 Q-180 0 -160 0 H160 Q180 0 180 -20 V-560" fill="#F4EEFA" opacity={0.7} stroke={INK} strokeWidth={6} /><rect x={-176} y={-420 * t} width={352} height={420 * t} fill="#9A78C8" opacity={0.85} /><path d="M-220 -420 H220" stroke={INK} strokeWidth={6} strokeDasharray="20 10" /><text x={-240} y={-410} textAnchor="end" style={BB(40)} fill={INK}>$7,500</text><path d="M-220 -482 H220" stroke="#C8A0E8" strokeWidth={6} strokeDasharray="20 10" opacity={on(f, q.age, 8)} /><text x={-240} y={-472} textAnchor="end" style={BB(34)} fill={INK} opacity={on(f, q.age, 8)}>$8,600 FROM 50</text></g>
          <Calendar x={1700} y={200} top="IN" big="2026" c={C.red} s={0.6} />
        </g>
      })()}
      {shot === 'menu' && (() => {
        // # a work plan's skinny menu (3 funds) vs the IRA's giant shelf of choices
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          <g transform="translate(420 540)"><rect x={-200} y={-300} width={400} height={600} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-230} textAnchor="middle" style={BB(36)} fill={INK}>WORK PLAN</text>{[0, 1, 2].map((k) => <rect key={k} x={-150} y={-160 + k * 110} width={300} height={80} rx={10} fill="#E8E0D0" stroke={INK} strokeWidth={3} />)}</g>
          <g transform="translate(1260 540)"><rect x={-520} y={-380} width={1040} height={760} rx={16} fill="#F4EEFA" stroke={INK} strokeWidth={6} /><text y={-310} textAnchor="middle" style={BB(40)} fill={INK}>YOUR IRA</text>{Array.from({ length: 30 }, (_, k) => <rect key={k} x={-470 + (k % 6) * 160} y={-250 + Math.floor(k / 6) * 120} width={140} height={90} rx={10} fill={['#9AD08A', '#7AC8E8', '#E8C070', '#E89A8A', '#C8A0E8'][k % 5]} stroke={INK} strokeWidth={3} opacity={0.25 + 0.75 * on(f, q.wider + k, 5)} />)}</g>
          <Tag x={960} y={70} t="USUALLY A MUCH WIDER RANGE OF INVESTMENTS" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.wider, 8)} />
        </g>
      })()}
      {shot === 'move' && (() => {
        // # the purple box rides a hand-cart from BANK A to BROKERAGE B — not chained to one company
        const u = span(f, q.move, q.later + 10)
        return <g>
          <Grad id="rti-m" top="#D8E8F8" bottom="#F8FAFC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8B8C8" />
          {[['BANK A', 300], ['BROKERAGE B', 1620]].map(([t, x]) => <g key={t as string} transform={`translate(${x} ${FL})`}><rect x={-220} y={-420} width={440} height={420} fill="#F4F0F8" stroke={INK} strokeWidth={6} /><rect x={-80} y={-200} width={160} height={200} fill="#5A4A6A" /><rect x={-240} y={-480} width={480} height={70} rx={10} fill={C.navy} /><text y={-432} textAnchor="middle" style={BB(36)} fill={C.gold}>{t as string}</text></g>)}
          <g transform={`translate(${lerp(560, 1360, u)} ${FL})`}><RBox x={0} y={-60} s={0.6} label="IRA" col="#9A78C8" /><rect x={-140} y={-60} width={280} height={30} fill="#6A6A74" /><circle cx={-100} cy={-20} r={20} fill={INK} /><circle cx={100} cy={-20} r={20} fill={INK} /></g>
          <g opacity={1 - on(f, q.move, 10)}><path d="M520 820 H700" stroke="#6A6A74" strokeWidth={14} strokeDasharray="24 10" /></g>
          <Tag x={960} y={120} t="NOT LOCKED TO ONE COMPANY — YOU CAN MOVE IT LATER" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.locked, 8)} />
        </g>
      })()}
      {shot === 'nomatch' && (() => {
        // # the IRA box with an empty spot where the gold match block would sit — a dotted outline and "NO MATCH"
        return <g>
          <rect width={W} height={H} fill="#F6F2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8D8" />
          <g transform={`translate(760 ${FL})`}><rect x={-160} y={-360} width={320} height={360} fill="#C8B4E8" stroke={INK} strokeWidth={6} /><text y={-170} textAnchor="middle" style={BB(44)} fill={INK}>YOUR MONEY</text><rect x={-160} y={-540} width={320} height={180} fill="none" stroke="#8A8A96" strokeWidth={6} strokeDasharray="20 12" /><text y={-440} textAnchor="middle" style={BB(44)} fill="#8A8A96">MATCH?</text></g>
          <Cast who="owner" pose={act(f, [[q.s33, 'shrug', 'neutral'], [q.nobody, 'crossNoA', 'neutral']])} at={P(1400, FL + 70, 0.78)} f={f} seed={5} />
          <g transform={`translate(760 280) rotate(-8) scale(${pop(f, q.nobody)})`}><rect x={-200} y={-60} width={400} height={120} rx={12} fill="none" stroke={TAXR} strokeWidth={10} /><text y={24} textAnchor="middle" style={BB(70)} fill={TAXR}>NO MATCH</text></g>
          <Tag x={960} y={90} t="NOBODY ADDS EXTRA MONEY TO AN IRA FOR YOU" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.nobody, 8)} />
        </g>
      })()}
      {shot === 'both' && (() => {
        // # you hold both boxes (401k teal + IRA purple) — then a tax-break gauge on the traditional IRA shrinks past $81,000 for singles
        const s35 = f >= q.s35
        const shrink = s35 ? on(f, q.shrinking, 24) : 0
        return <g>
          <rect width={W} height={H} fill="#F2F4F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0C4D0" />
          <Cast who="hero" pose={act(f, [[q.s34, 'carry', 'smiling'], [q.s35, 'think', 'worried']])} at={P(460, FL + 70, 0.82)} f={f} />
          <RBox x={320} y={560} s={0.5} label="401(k)" /><RBox x={600} y={560} s={0.5} label="IRA" col="#9A78C8" />
          <Tag x={460} y={300} t="A 401(k) AND AN IRA — AT THE SAME TIME" s={0.5} fill="#D8F4D0" o={0.4 + 0.6 * on(f, q.have, 8)} />
          <g opacity={s35 ? 1 : 0.25}><g transform="translate(1300 520)"><rect x={-400} y={-220} width={800} height={440} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-150} textAnchor="middle" style={BB(36)} fill={INK}>TRADITIONAL IRA · UPFRONT TAX BREAK</text><rect x={-340} y={-80} width={680 * (1 - shrink * 0.75)} height={100} rx={14} fill="#2A8A4A" /><text y={100} textAnchor="middle" style={BB(40)} fill={INK}>SINGLE · EARNING ABOVE</text><text y={170} textAnchor="middle" style={BB(60)} fill={TAXR}>$81,000</text></g></g>
          <Tag x={1300} y={200} t="…STARTS SHRINKING" s={0.65} fill="#FFD0C8" o={on(f, q.shrinking, 8)} />
        </g>
      })()}
      {shot === 'second' && (() => {
        // # question card 1 gets a big tick; card 2 — WHEN DO YOU PAY THE TAX? — slides to center and grows
        const t = on(f, q.bigger, 16)
        return <g>
          <rect width={W} height={H} fill="#1E2A30" />
          <g transform={`translate(${lerp(560, 260, t)} ${lerp(560, 300, t)}) scale(${lerp(1, 0.5, t)})`}><rect x={-320} y={-220} width={640} height={440} rx={26} fill="#E0F4EE" stroke={INK} strokeWidth={8} /><text y={-100} textAnchor="middle" style={BB(70)} fill={INK}>1</text><text y={20} textAnchor="middle" style={BB(40)} fill={INK}>WHO GIVES YOU THE BOX?</text><path d="M-100 100 L-20 170 L130 40" stroke="#2A8A4A" strokeWidth={24} fill="none" opacity={on(f, q.know, 8)} /></g>
          <g transform={`translate(${lerp(1360, 1060, t)} 560) scale(${lerp(0.8, 1.3, t)})`}><rect x={-320} y={-220} width={640} height={440} rx={26} fill="#FFF4C8" stroke={INK} strokeWidth={8} /><text y={-100} textAnchor="middle" style={BB(70)} fill={INK}>2</text><text y={20} textAnchor="middle" style={BB(40)} fill={INK}>WHEN DO YOU PAY THE TAX?</text><g transform="translate(0 120)"><circle r={60} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d={`M0 0 L0 -40 M0 0 L${Math.cos(f / 8) * 36} ${Math.sin(f / 8) * 36}`} stroke={INK} strokeWidth={6} /></g></g>
          <Tag x={1060} y={110} t="THE BIGGER CHOICE" s={0.75} fill={C.gold} o={on(f, q.bigger, 8)} />
        </g>
      })()}
      <WGrade id="rti" tint="#C8A0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s31 - 4} /><Flash f={f} at={q.s32 - 4} /><Flash f={f} at={q.s33 - 4} /><Flash f={f} at={q.s34 - 4} /><Flash f={f} at={q.s36 - 4} />
    </g>
  )
}

export const RTX_B = [
  makePiece('rtr-match', 'Alive redraw, s21–s24: two stacked columns JORDAN PUTS IN 6% ($2,760 + gold $1,380) vs JORDAN PUTS IN 3% ($1,380 + only $690) while Jordan shrugs, NOW COMPARE; Jordan walks out of the office as $690 bill piles appear on the floor year after year by a flipping calendar, $690 OF MATCH LEFT BEHIND — EVERY SINGLE YEAR; a JORDAN\'S PAY stub with a green THE MATCH $1,380 line beside a locked wooden door that swings open as Jordan\'s coin goes in first, ONLY IF JORDAN PUTS MONEY IN FIRST; a PAYROLL conveyor where a robot arm snips each PAY slip into a teal 401(k) box while Jordan leans back, SAVING ON AUTOPILOT', {
    mood: 'light', Component: Match, beats: Object.values(KM), sfx: [['s22:behind', 'tick', 0.05], ['s24:autopilot', 'pop', 0.05]] }),
  makePiece('rtr-vest', 'Alive redraw, s25–s28: a VESTING hourglass beside a COMPANY\'S PART box behind gate bars, Jordan leaves early carrying a cardboard box and slumps, LEAVE TOO EARLY → SOME OF IT STAYS BEHIND; Jordan hugs a jar JORDAN\'S OWN full of coins under a gold seal 100% ALWAYS YOURS; IN 2026 coin stacks rise toward a blue line $24,500 A YEAR and a dashed purple $32,500 FROM AGE 50 as Jordan reaches up, THERE\'S ALSO A CEILING; three workplaces CAFÉ · DELIVERY · FREELANCE each stamped NO 401(k) next to a purple BOX #2?', {
    mood: 'light', Component: Vest, beats: Object.values(KV), sfx: [['s26:always', 'pop', 0.05], ['s28:second', 'pop', 0.05]] }),
  makePiece('rtr-ira', 'Alive redraw, s29–s36: STEP 3 · THE IRA — you walk up to a BANK · BROKERAGE and open your own purple IRA box as INDIVIDUAL / RETIREMENT / ACCOUNT spell out; a crossed-out boss NO EMPLOYER INVOLVED, three workers thumbs-up ANYONE WITH INCOME FROM WORK, and a purple jar filling to $7,500 with a $8,600 FROM 50 line, IN 2026; a skinny WORK PLAN menu of 3 vs YOUR IRA shelf of 30 colorful choices; the IRA box on a hand-cart rolling from BANK A to BROKERAGE B; an empty dashed MATCH? slot over YOUR MONEY, boss shrugs, NO MATCH stamp; you carry both a teal 401(k) and a purple IRA box, then a TRADITIONAL IRA · UPFRONT TAX BREAK bar shrinks for SINGLE · EARNING ABOVE $81,000; card 1 WHO GIVES YOU THE BOX? gets a green tick and card 2 WHEN DO YOU PAY THE TAX? grows to center, THE BIGGER CHOICE', {
    mood: 'light', Component: Ira, beats: Object.values(KI), sfx: [['s33:nobody', 'tick', 0.05], ['s36:bigger', 'pop', 0.05]] }),
]
