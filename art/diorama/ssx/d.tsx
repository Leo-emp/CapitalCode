// ============================================================
// SSX part d — Social Security alive redraw, s54–s77.
// ssr-earnings (s54–s56): one more trap: start before 67 and keep working → $1 held back for every $2 earned above
//   $25,560; Rosa earning $35,560 → $5,000 of benefits held back that year; not lost forever — at full retirement age her
//   check is raised to make up for it; a surprise many don't expect.
// ssr-2034 (s57–s63): step 5: will the money be there? trust funds run out at this pace; retirees+survivors fund late 2032,
//   combined with disability fund lasts until 2034; running out of savings ≠ Social Security stops; payroll money alone
//   pays ~83% in 2034; $2,000 → ~$1,660 unless Congress acts; a real cut, would hurt — but not zero, not the end.
// ssr-fix (s64–s69): a few ways: collect more taxes, raise the pay limit, raise the retirement age, pay out less; taxes
//   alone for 75 years → +4.25 points payroll tax; 1983 Congress fixed a shortfall partly by raising FRA 65 → 67; that's
//   why Rosa's is 67; Rosa is 30, reaches 67 in 2063 — decades for changes; which way decides what workers pay and get.
// ssr-end (s70–s77): recap Rosa's money: 6.2% + 6.2% → straight to today's retirees, not an account; best 35 years, formula
//   kinder to lower earners; claim age: ~$1,515 at 62, ~$2,164 at 67, ~$2,683 at 70; 2034 → ~83%, not zero; not a piggy
//   bank; "going broke" → savings running low but paychecks keep coming in; a promise paid by the next workers — how will
//   we keep it?
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Confetti, Burst,
  Calendar, Board, Lamp, Window, Phone, Laptop, Plant, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, Stub, Hall, Street, SSB, SSB2, RED, GRN } from './a'

// ------------------------------------------------------------ ssr-earnings (s54–s56)
const KE = {
  s54: 's54', n25560: 's54:25560', trap: 's54:trap', starts: 's54:starts', before: 's54:before', keeps: 's54:keeps', working: 's54:working', holds: 's54:holds', back: 's54:back', every: 's54:every', earns: 's54:earns', above: 's54:above',
  s55: 's55', n35560: 's55:35560', n5000: 's55:5000', of55: 's55:of', rosa: 's55:rosa', earned: 's55:earned', benefits: 's55:benefits', held: 's55:held', back55: 's55:back', year: 's55:year',
  s56: 's56', isnt: "s56:isn't", lost: 's56:lost', forever: 's56:forever', full: 's56:full', monthly: 's56:monthly', raised: 's56:raised', make: 's56:make', surprise: 's56:surprise', expect: 's56:expect',
}
const Earnings: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'rule'], [q.s55 - 4, 'math'], [q.s56 - 4, 'later']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'rule' && (() => {
        // # Rosa (early starter, still working at a café till) — above a $25,560 line, for every $2 she earns a hand holds back $1 of her check
        return <g>
          <Grad id="sse-r" top="#FFE8CC" bottom="#FFF6EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <rect x={160} y={640} width={600} height={60} fill="#8A5A34" stroke={INK} strokeWidth={5} /><rect x={260} y={520} width={200} height={120} rx={10} fill="#5A6478" stroke={INK} strokeWidth={4} />
          <Cast who="investorF" pose={act(f, [[q.s54, 'type', 'neutral'], [q.holds, 'shock', 'worried']])} at={P(620, FL + 70, 0.8)} f={f} seed={4} />
          <g transform="translate(1300 520)"><rect x={-360} y={-300} width={720} height={600} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-320 40 H320" stroke={RED} strokeWidth={8} strokeDasharray="20 10" /><text x={300} y={20} textAnchor="end" style={BB(36)} fill={RED}>$25,560</text>
            {Array.from({ length: 3 }, (_, k) => <g key={k} transform={`translate(${-200 + k * 200} -120)`} opacity={0.4 + 0.6 * on(f, q.every + k * 8, 8)}><Bill x={-30} y={0} s={0.8} /><Bill x={30} y={0} s={0.8} /><text y={80} textAnchor="middle" style={BB(30)} fill={INK}>$2 EARNED</text><g transform={`translate(0 ${-110 - 30 * on(f, q.every + k * 8 + 8, 10)})`}><rect x={-40} y={-24} width={80} height={48} fill="#F4C0B8" stroke={RED} strokeWidth={4} /><text y={10} textAnchor="middle" style={BB(28)} fill={RED}>−$1</text></g></g>)}
            <text y={200} textAnchor="middle" style={BB(36)} fill={INK}>STARTED BEFORE 67 · STILL WORKING</text></g>
          <Tag x={1300} y={110} t="ONE MORE TRAP: $1 HELD BACK FOR EVERY $2 ABOVE THE LINE" s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, q.trap, 8)} />
        </g>
      })()}
      {shot === 'math' && (() => {
        // # $35,560 earned − $25,560 = $10,000 over → half: $5,000 of benefits put in a HELD BACK box
        const t = on(f, q.held, 16)
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <g transform="translate(560 420)"><text textAnchor="middle" style={BB(60)} fill={INK}>$35,560 − $25,560</text><text y={100} textAnchor="middle" style={BB(70)} fill={RED}>= $10,000 OVER</text><text y={200} textAnchor="middle" style={BB(56)} fill={INK} opacity={0.35 + 0.65 * on(f, q.benefits, 8)}>÷ 2 = $5,000</text></g>
          <g transform={`translate(1400 ${FL})`}><rect x={-240} y={-360} width={480} height={360} rx={14} fill="#8A94A8" stroke={INK} strokeWidth={6} /><text y={-300} textAnchor="middle" style={BB(40)} fill="#FFFFFF">HELD BACK</text><g transform={`translate(0 ${lerp(-800, -180, 0.3 + 0.7 * t)})`}><rect x={-160} y={-80} width={320} height={160} rx={10} fill={GRN} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(60)} fill="#FFFFFF">$5,000</text></g></g>
          <Tag x={1400} y={120} t="BENEFITS HELD BACK THAT YEAR" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.year, 8)} />
        </g>
      })()}
      {shot === 'later' && (() => {
        // # at 67 the held-back box opens and her monthly check steps up — NOT LOST FOREVER
        return <g>
          <Grad id="sse-l" top="#D8F0E4" bottom="#F6FBF8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8D4C8" />
          <Calendar x={220} y={190} top="AGE" big="67" c={C.red} s={0.8} />
          <g transform={`translate(700 ${FL})`}><rect x={-240} y={-300} width={480} height={300} rx={14} fill="#8A94A8" stroke={INK} strokeWidth={6} /><g transform={`translate(-240 -300) rotate(${-60 * on(f, q.full, 14)})`}><rect x={0} y={-30} width={480} height={34} rx={10} fill="#6A7488" stroke={INK} strokeWidth={5} /></g>{Array.from({ length: 5 }, (_, k) => { const u = ((f / 30) + k / 5) % 1; return <Coin key={k} x={u * 500} y={-300 - Math.sin(u * Math.PI) * 200} s={0.6} o={on(f, q.raised, 8)} /> })}</g>
          <g transform="translate(1400 600)">{[0, 1, 2, 3].map((k) => <rect key={k} x={-200 + k * 110} y={-(140 + (k > 1 ? 70 * on(f, q.raised, 14) : 0))} width={90} height={140 + (k > 1 ? 70 * on(f, q.raised, 14) : 0)} fill={k > 1 ? C.gold : '#9AD08A'} stroke={INK} strokeWidth={4} />)}<text y={60} textAnchor="middle" style={BB(32)} fill={INK}>MONTHLY CHECK</text></g>
          <Cast who="investorF" pose={act(f, [[q.s56, 'relief', 'smiling'], [q.surprise, 'scratchHead', 'neutral']])} at={P(1720, FL + 70, 0.7)} f={f} seed={4} />
          <Tag x={960} y={100} t="IT ISN'T LOST FOREVER" s={0.8} fill="#D8F4D0" o={0.4 + 0.6 * on(f, q.lost, 8)} />
          <Tag x={960} y={210} t="…BUT A SURPRISE MANY PEOPLE DON'T EXPECT" s={0.55} fill={C.paper} o={on(f, q.surprise, 8)} />
        </g>
      })()}
      <WGrade id="sse" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s55 - 4} /><Flash f={f} at={q.s56 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-2034 (s57–s63)
const K34 = {
  s57: 's57', plan: 's57:plan', money: 's57:money', still: 's57:still', there: 's57:there', big: 's57:big', one: 's57:one',
  s58: 's58', remember: 's58:remember', trust: 's58:trust', funds: 's58:funds', gap: 's58:gap', pace: 's58:pace', run: 's58:run', out: 's58:out',
  s59: 's59', fund: 's59:fund', retirees: 's59:retirees', survivors: 's59:survivors', runs: 's59:runs', first: 's59:first', late: 's59:late', combined: 's59:combined', disability: 's59:disability', lasts: 's59:lasts', until: 's59:until',
  s60: 's60', headlines: 's60:headlines', wrong: 's60:wrong', running: 's60:running', savings: 's60:savings', mean: 's60:mean', stops: 's60:stops',
  s61: 's61', workers: 's61:workers', paying: 's61:paying', payday: 's61:payday', alone: 's61:alone', percent: 's61:percent', promised: 's61:promised', benefits: 's61:benefits',
  s62: 's62', retiree: 's62:retiree', expecting: 's62:expecting', month: 's62:month', about: 's62:about', unless: 's62:unless', congress: 's62:congress', acts: 's62:acts',
  s63: 's63', real: 's63:real', cut: 's63:cut', hurt: 's63:hurt', zero: 's63:zero', end: 's63:end',
}
const Y2034: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, K34)
  const shot = cut(f, [[0, 'tank'], [q.s59 - 4, 'dates'], [q.s60 - 4, 'myth'], [q.s61 - 4, 'pipe'], [q.s62 - 4, 'check'], [q.s63 - 4, 'notzero']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'tank' && (() => {
        // # STEP 5: the TRUST FUNDS tank drains down a gauge toward EMPTY as the gap hose keeps pulling
        const lvl = 1 - 0.85 * span(f, q.s57, q.out + 20)
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0C4D0" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 5 · WHAT REALLY HAPPENS IN 2034</text></Board>
          <g transform={`translate(760 ${FL})`}><rect x={-260} y={-600} width={520} height={600} rx={40} fill="#E8ECF2" stroke={INK} strokeWidth={8} /><rect x={-240} y={-580 * lvl - 10} width={480} height={580 * lvl} rx={30} fill={C.gold} opacity={0.85} /><text y={-640} textAnchor="middle" style={BB(44)} fill={INK}>TRUST FUNDS</text></g>
          <path d="M1020 860 Q1200 860 1260 700" stroke="#5A6A7A" strokeWidth={24} fill="none" />
          {Array.from({ length: 5 }, (_, k) => { const u = ((f / 24) + k / 5) % 1; return <Coin key={k} x={1020 + u * 240} y={860 - u * 160} s={0.5} /> })}
          <g transform="translate(1500 500)"><path d="M-200 0 A200 200 0 0 1 200 0" stroke="#E0E4EA" strokeWidth={40} fill="none" /><path d="M0 0 L0 -170" stroke={RED} strokeWidth={12} transform={`rotate(${lerp(60, -80, 1 - lvl)})`} /><circle r={20} fill={INK} /><text x={-230} y={50} style={BB(34)} fill={RED}>E</text><text x={200} y={50} style={BB(34)} fill={GRN}>F</text></g>
          <Tag x={1500} y={680} t="AT THIS PACE, THEY RUN OUT" s={0.55} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.run, 8)} />
          <Tag x={760} y={230} t="BUT WILL THE MONEY STILL BE THERE?" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.money, 8)} />
        </g>
      })()}
      {shot === 'dates' && (() => {
        // # a timeline: RETIREES & SURVIVORS FUND empty — LATE 2032; COMBINED WITH DISABILITY FUND — 2034
        const X = (y: number) => 260 + (y - 2026) * 170
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <path d={`M200 640 H1760`} stroke={INK} strokeWidth={10} />
          {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${X(2026 + k)} 640)`}><path d="M0 -20 V20" stroke={INK} strokeWidth={6} /><text y={70} textAnchor="middle" style={BB(32)} fill={INK}>{2026 + k}</text></g>)}
          <g transform={`translate(${X(2032.8)} 640)`} opacity={0.35 + 0.65 * on(f, q.late, 10)}><path d="M0 0 V-260" stroke={RED} strokeWidth={8} /><Tag x={0} y={-300} t="RETIREES & SURVIVORS FUND · LATE 2032" s={0.45} fill="#FFD0C8" /></g>
          <g transform={`translate(${X(2034)} 640)`} opacity={0.35 + 0.65 * on(f, q.combined, 10)}><path d="M0 0 V180" stroke={RED} strokeWidth={8} /><Tag x={0} y={230} t="COMBINED WITH DISABILITY FUND · 2034" s={0.45} fill="#FFE8A8" /></g>
          <g transform={`translate(${lerp(X(2026), X(2034), span(f, q.s59, q.until + 10))} 600)`}><rect x={-70} y={-200 * (1 - 0.9 * span(f, q.s59, q.until + 10)) - 20} width={140} height={200 * (1 - 0.9 * span(f, q.s59, q.until + 10))} fill={C.gold} stroke={INK} strokeWidth={4} /><rect x={-80} y={-240} width={160} height={240} rx={18} fill="none" stroke={INK} strokeWidth={6} /><text y={-260} textAnchor="middle" style={BB(28)} fill={INK}>TRUST FUNDS</text></g><Cast who="hero" pose={act(f, [[q.s59, "point", "neutral"], [q.combined, "explain", "neutral"]])} at={P(1700, 1010, 0.55)} f={f} />
        </g>
      })()}
      {shot === 'myth' && (() => {
        // # a headline "SOCIAL SECURITY STOPS!" gets a WRONG stamp; savings ≠ the paycheck stream
        return <g>
          <rect width={W} height={H} fill="#EDE8E0" />
          <g transform="translate(760 460) rotate(-3)"><rect x={-460} y={-260} width={920} height={520} fill="#F8F4EA" stroke={INK} strokeWidth={6} /><text y={-180} textAnchor="middle" style={BB(30)} fill={C.grey}>THE DAILY NEWS</text><text y={-60} textAnchor="middle" style={BB(80)} fill={INK}>SAVINGS RUN OUT…</text><text y={60} textAnchor="middle" style={BB(80)} fill={RED}>SOCIAL SECURITY STOPS!</text>{[0, 1, 2].map((k) => <path key={k} d={`M-400 ${140 + k * 34} H400`} stroke="#C8C4B8" strokeWidth={12} />)}</g>
          <g transform={`translate(1100 420) rotate(-12) scale(${pop(f, q.wrong)})`}><rect x={-220} y={-70} width={440} height={140} rx={14} fill="none" stroke={RED} strokeWidth={14} /><text y={30} textAnchor="middle" style={BB(100)} fill={RED}>WRONG</text></g>
          <Cast who="hero" pose={act(f, [[q.s60, 'idle', 'neutral'], [q.wrong, 'crossNoA', 'neutral'], [q.stops, 'crossNoB', 'neutral']])} at={P(1620, FL + 70, 0.8)} f={f} />
          <Tag x={760} y={880} t="RUNNING OUT OF SAVINGS ≠ SOCIAL SECURITY STOPS" s={0.55} fill="#D8F4D0" o={0.4 + 0.6 * on(f, q.mean, 8)} />
        </g>
      })()}
      {shot === 'pipe' && (() => {
        // # workers keep paying in every payday; that stream alone fills a 100-cell grid to 83 cells
        const n = Math.round((0.25 + 0.75 * on(f, q.percent, 24)) * 83)
        return <g>
          <Street id="ss34-p" FL={FL} />
          {['investorF', 'worker', 'buyer'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s61, 'offer', 'neutral']])} at={P(160 + k * 170, FL + 70, 0.55)} f={f + k * 6} seed={k + 2} />)}
          {Array.from({ length: 8 }, (_, k) => { const u = ((f / 36) + k / 8) % 1; return <Coin key={k} x={lerp(480, 1000, u)} y={720 - Math.sin(u * Math.PI) * 100} s={0.45} /> })}
          <g transform="translate(1380 520)"><rect x={-330} y={-330} width={660} height={660} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{Array.from({ length: 100 }, (_, k) => <rect key={k} x={-300 + (k % 10) * 60} y={-300 + Math.floor(k / 10) * 60} width={52} height={52} rx={6} fill={(99 - k) < n ? GRN : '#EEF0F4'} />)}</g>
          <Board x={1380} y={130} w={560} h={150} c="#1E2A3A"><text x={0} y={-10} textAnchor="middle" style={BB(30)} fill="#BFE0FF">PAYROLL MONEY ALONE · 2034</text><text x={0} y={50} textAnchor="middle" style={BB(60)} fill={C.gold}>≈ {n}% OF BENEFITS</text></Board>
          <Tag x={480} y={300} t="WORKERS STILL PAY IN EVERY PAYDAY" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.paying, 8)} />
        </g>
      })()}
      {shot === 'check' && (() => {
        // # a $2,000 check shrinks to $1,660 — UNLESS CONGRESS ACTS (Capitol dome in the back)
        const t = on(f, q.about, 16)
        return <g>
          <Grad id="ss34-c" top="#D8E4F4" bottom="#F6F8FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <g transform={`translate(1560 ${FL})`}><rect x={-260} y={-300} width={520} height={300} fill="#F4EEE4" stroke={INK} strokeWidth={6} /><ellipse cy={-300} rx={160} ry={150} fill="#F4EEE4" stroke={INK} strokeWidth={6} /><rect x={-10} y={-500} width={20} height={80} fill={INK} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-220 + k * 80} y={-260} width={30} height={240} fill="#E0D8C8" />)}<Tag x={0} y={-560} t="UNLESS CONGRESS ACTS" s={0.5} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.unless, 8)} /></g>
          <Cast who="rtRetired" pose={act(f, [[q.s62, 'hold', 'neutral'], [q.about, 'despair', 'worried']])} at={P(300, FL + 70, 0.85)} f={f} seed={3} />
          <g transform="translate(800 460)"><rect x={-320} y={-150} width={640 * (1 - 0.17 * t)} height={300} rx={12} fill="#F4ECD8" stroke={INK} strokeWidth={6} /><text x={-290} y={-80} style={BB(30)} fill={INK}>A RETIREE EXPECTING $2,000</text><text x={-290} y={60} style={BB(110)} fill={t > 0.5 ? RED : GRN}>${Math.round(lerp(2000, 1660, t)).toLocaleString('en-US')}</text><text x={-290} y={120} style={BB(28)} fill={INK}>A MONTH</text></g>
        </g>
      })()}
      {shot === 'notzero' && (() => {
        // # a gauge pointing at 83%, far from 0; "A REAL CUT — BUT NOT ZERO", the hall still standing
        return <g>
          <Street id="ss34-n" FL={FL} />
          <Hall x={1500} y={FL} s={0.9} />
          <g transform="translate(700 600)"><path d="M-320 0 A320 320 0 0 1 320 0" stroke="#E0E4EA" strokeWidth={60} fill="none" /><path d="M-320 0 A320 320 0 0 1 225 -227" stroke={GRN} strokeWidth={60} fill="none" opacity={0.85} /><path d="M0 0 L0 -260" stroke={INK} strokeWidth={14} transform={`rotate(${lerp(-90, 60, 0.3 + 0.7 * on(f, q.real, 16))})`} /><circle r={26} fill={INK} /><text x={-340} y={70} style={BB(40)} fill={RED}>0</text><text x={300} y={70} style={BB(40)} fill={INK}>100%</text><text y={120} textAnchor="middle" style={BB(80)} fill={GRN}>83%</text></g>
          <Tag x={700} y={160} t="A REAL CUT — IT WOULD HURT" s={0.65} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.real, 8)} />
          <Tag x={700} y={260} t="BUT NOT ZERO — AND NOT THE END" s={0.65} fill="#D8F4D0" o={on(f, q.zero, 8)} />
        </g>
      })()}
      <WGrade id="ss34" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s59 - 4} /><Flash f={f} at={q.s60 - 4} /><Flash f={f} at={q.s61 - 4} /><Flash f={f} at={q.s62 - 4} /><Flash f={f} at={q.s63 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-fix (s64–s69)
const KX = {
  s64: 's64', ways: 's64:ways', fix: 's64:fix', collect: 's64:collect', taxes: 's64:taxes', raise: 's64:raise', limit: 's64:limit', retirement: 's64:retirement', age: 's64:age', less: 's64:less',
  s65: 's65', next: 's65:next', years: 's65:years', alone: 's65:alone', payroll: 's65:payroll', rise: 's65:rise', points: 's65:points',
  s66: 's66', in66: 's66:in', n1983: 's66:1983', n65: 's66:65', n67b: 's66:67', happened: 's66:happened', before: 's66:before', congress: 's66:congress', fixed: 's66:fixed', shortfall: 's66:shortfall', slowly: 's66:slowly', raising: 's66:raising', full: 's66:full',
  s67: 's67', why: 's67:why', rosas: "s67:rosa's", today: 's67:today',
  s68: 's68', n67: 's68:67', n2063: 's68:2063', rosa: 's68:rosa', reaches: 's68:reaches', decades: 's68:decades', change: 's68:change', rules: 's68:rules', again: 's68:again', way: 's68:way',
  s69: 's69', which: 's69:which', goes: 's69:goes', decides: 's69:decides', workers: 's69:workers', pay: 's69:pay', back: 's69:back',
}
const Fix: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KX)
  const shot = cut(f, [[0, 'levers'], [q.s65 - 4, 'tax'], [q.s66 - 4, 'y1983'], [q.s68 - 4, 'future']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'levers' && (() => {
        // # a control panel with four big levers: MORE TAXES · RAISE THE PAY LIMIT · RAISE THE RETIREMENT AGE · PAY OUT LESS
        const ls = [['COLLECT MORE TAXES', q.collect], ['RAISE THE PAY LIMIT', q.limit], ['RAISE THE RETIREMENT AGE', q.age], ['PAY OUT LESS', q.less]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#22303C" />
          <rect x={160} y={300} width={1600} height={600} rx={30} fill="#3A4652" stroke={INK} strokeWidth={8} />
          {ls.map(([t, at], k) => <g key={t} transform={`translate(${360 + k * 400} 700)`}><rect x={-60} y={-20} width={120} height={60} rx={10} fill="#5A6878" /><g transform={`rotate(${lerp(-30, 30, on(f, at, 14))})`}><rect x={-10} y={-260} width={20} height={260} fill="#C8CCD4" /><circle cy={-270} r={40} fill={RED} stroke={INK} strokeWidth={5} /></g><Tag x={0} y={140} t={t} s={0.42} fill={C.paper} o={0.4 + 0.6 * on(f, at, 8)} /></g>)}
          <Tag x={960} y={160} t="ONLY A FEW WAYS TO FIX IT" s={0.8} fill={C.gold} o={0.4 + 0.6 * on(f, q.ways, 8)} />
        </g>
      })()}
      {shot === 'tax' && (() => {
        // # 75-year horizon; the 12.4% payroll bar grows by +4.25 points
        const t = on(f, q.rise, 18)
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8CCD4" />
          <g transform={`translate(760 ${FL})`}><rect x={-200} y={-12.4 * 40} width={400} height={12.4 * 40} fill={SSB} stroke={INK} strokeWidth={6} /><text y={-200} textAnchor="middle" style={BB(70)} fill="#FFFFFF">12.4%</text><rect x={-200} y={-12.4 * 40 - 4.25 * 40 * t} width={400} height={4.25 * 40 * t} fill={RED} stroke={INK} strokeWidth={6} /><text y={-12.4 * 40 - 4.25 * 20 * t + 20} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={t}>+4.25</text></g>
          {["worker","investorF","buyer"].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s65, "offer", "neutral"], [q.rise, k ? "nervous" : "shrug", "worried"]])} at={P(1180 + k * 200, 1010, 0.5)} f={f + k * 5} seed={k + 2} />)}<g transform="translate(1400 160)"><rect x={-280} y={-36} width={560} height={72} rx={36} fill="#FFE8A8" stroke={INK} strokeWidth={4} />{Array.from({ length: 4 }, (_, k) => <text key={k} x={-210 + k * 140} y={12} textAnchor="middle" style={BB(28)} fill={INK}>{2026 + k * 25}</text>)}</g><Board x={1400} y={520} w={560} h={220} c="#1E2A3A"><text x={0} y={-50} textAnchor="middle" style={BB(32)} fill="#BFE0FF">FIX THE NEXT 75 YEARS</text><text x={0} y={10} textAnchor="middle" style={BB(32)} fill="#BFE0FF">WITH TAXES ALONE</text><text x={0} y={80} textAnchor="middle" style={BB(56)} fill={C.gold}>+4.25 POINTS</text></Board>
        </g>
      })()}
      {shot === 'y1983' && (() => {
        // # 1983: Congress (sepia) slides the FULL RETIREMENT AGE marker from 65 to 67 — "THAT'S WHY ROSA'S IS 67"
        const t = on(f, q.raising, 30)
        return <g>
          <rect width={W} height={H} fill="#E8D8B8" />
          <Calendar x={220} y={190} top="IN" big="1983" c={C.red} s={0.8} />
          <rect x={300} y={640} width={1320} height={30} rx={15} fill="#C8B898" stroke={INK} strokeWidth={4} />
          {[62, 63, 64, 65, 66, 67, 68].map((a, k) => <g key={a} transform={`translate(${360 + k * 200} 655)`}><circle r={16} fill="#F4ECD8" stroke={INK} strokeWidth={4} /><text y={70} textAnchor="middle" style={BB(40)} fill={INK}>{a}</text></g>)}
          <g transform={`translate(${lerp(360 + 3 * 200, 360 + 5 * 200, t)} 560)`}><rect x={-150} y={-60} width={300} height={100} rx={14} fill={SSB} stroke={INK} strokeWidth={5} /><text y={8} textAnchor="middle" style={BB(30)} fill="#FFFFFF">FULL RET. AGE</text><path d="M0 40 V80" stroke={SSB} strokeWidth={8} /></g>
          <Cast who="lawyer" pose={act(f, [[q.s66, 'push', 'neutral']])} at={P(lerp(860, 1260, t), 940, 0.6)} f={f} seed={4} />
          <Tag x={960} y={110} t="CONGRESS FIXED A SHORTFALL BEFORE" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.happened, 8)} />
          {f >= q.s67 && <Tag x={1400} y={860} t="THAT'S WHY ROSA'S IS 67 TODAY" s={0.6} fill="#FFE8A8" o={on(f, q.s67, 8)} />}
        </g>
      })()}
      {shot === 'future' && (() => {
        // # Rosa at 30 walks a long road toward a 2063 signpost; along the way, rule boards get swapped by cranes — DECADES TO CHANGE THE RULES
        const t = span(f, q.s68, q.back + 20)
        return <g>
          <Grad id="ssx-f" top="#FFC89A" bottom="#FFF0DC" />
          <rect x={0} y={700} width={W} height={380} fill="#B8D890" />
          <path d="M0 860 Q960 700 1920 760" stroke="#E8D4A8" strokeWidth={100} fill="none" />
          <g transform="translate(1720 760)"><rect x={-8} y={-260} width={16} height={260} fill="#6A4424" /><rect x={-110} y={-320} width={220} height={90} rx={10} fill="#3A8A4A" stroke={INK} strokeWidth={4} /><text y={-260} textAnchor="middle" style={BB(56)} fill="#FFFFFF">2063</text><text y={-340} textAnchor="middle" style={BB(30)} fill={INK}>ROSA TURNS 67</text></g>
          {[600, 1100].map((x, k) => <g key={x} transform={`translate(${x} 700)`} opacity={0.35 + 0.65 * on(f, q.change + k * 10, 10)}><rect x={-6} y={-200} width={12} height={200} fill="#6A4424" /><g transform={`rotate(${Math.sin(f / 10 + k) * 6})`}><rect x={-120} y={-280} width={240} height={90} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-224} textAnchor="middle" style={BB(30)} fill={INK}>NEW RULES?</text></g></g>)}
          <Cast who="investorF" pose={act(f, [[q.s68, 'walkA', 'smiling'], [q.s68 + 8, 'walkB', 'smiling'], [q.s68 + 16, 'walkA', 'smiling'], [q.s68 + 24, 'walkB', 'smiling'], [q.which, 'think', 'neutral']])} at={P(lerp(200, 1400, t), 840, 0.6)} f={f} seed={4} />
          <Tag x={760} y={140} t="DECADES FOR CONGRESS TO CHANGE THE RULES" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.decades, 8)} />
          <Tag x={760} y={250} t="WHICH WAY IT GOES DECIDES WHAT WORKERS PAY — AND GET BACK" s={0.45} fill="#FFE8A8" o={on(f, q.decides, 8)} />
        </g>
      })()}
      <WGrade id="ssxf" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s65 - 4} /><Flash f={f} at={q.s66 - 4} /><Flash f={f} at={q.s68 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-end (s70–s77)
const KN = {
  s70: 's70', follow: 's70:follow', money: "s70:money", more: 's70:more', time: 's70:time',
  s71: 's71', n62b: 's71:62#2', percent71b: 's71:percent#2', pays: 's71:pays', boss: 's71:boss', goes: 's71:goes', straight: 's71:straight', retirees: "s71:retirees", account: 's71:account', name: 's71:name',
  s72: 's72', check: 's72:check', worked: 's72:worked', best: 's72:best', years: 's72:years', formula: 's72:formula', kinder: 's72:kinder', earners: 's72:earners',
  s73: 's73', n1515: 's73:1515', n62: 's73:62', n2164: 's73:2164', n67: 's73:67', n2683: 's73:2683', n70: 's73:70', claims: 's73:claims', changes: 's73:changes', life: 's73:life',
  s74: 's74', nothing: 's74:nothing', cut: 's74:cut', percent: 's74:percent', zero: 's74:zero',
  s75: 's75', isnt: "s75:isn't", piggy: 's75:piggy', bank: 's75:bank', name75: 's75:name',
  s76: 's76', next: 's76:next', someone: 's76:someone', broke: 's76:broke', savings: 's76:savings', low: 's76:low', paychecks: 's76:paychecks', keep: 's76:keep', coming: 's76:coming',
  s77: 's77', promise: 's77:promise', paid: 's77:paid', workers: 's77:workers', come: 's77:come', real: 's77:real', question: 's77:question', choose: 's77:choose', keep77: 's77:keep',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'map'], [q.s73 - 4, 'ages'], [q.s75 - 4, 'piggy'], [q.s76 - 4, 'river']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'map' && (() => {
        // # recap board: Rosa's coin path on one map — 6.2% + 6.2% → TODAY'S RETIREES (not her account) → BEST 35 YEARS formula
        const items = [['6.2% + 6.2%', q.s71, 300, '#FFE14A'], ['→ TODAY\'S RETIREES', q.straight, 860, '#D8F4D0'], ['BEST 35 YEARS', q.best, 1420, '#BFE0FF'], ['KINDER TO LOWER EARNERS', q.kinder, 1420, '#E8D8F8']] as [string, number, number, string][]
        return <g>
          <rect width={W} height={H} fill="#1E2A30" />
          {items.map(([t, at, x, col], k) => <g key={t} transform={`translate(${x} ${k === 3 ? 760 : 520})`} opacity={0.3 + 0.7 * on(f, at, 10)}><rect x={-240} y={-110} width={480} height={220} rx={20} fill={col} stroke={INK} strokeWidth={6} /><text y={18} textAnchor="middle" style={BB(t.length > 16 ? 34 : 54)} fill={INK}>{t}</text>{k < 2 && <path d="M250 0 H300" stroke={C.gold} strokeWidth={10} />}</g>)}
          <g transform="translate(860 800)" opacity={on(f, q.account, 8)}><rect x={-200} y={-70} width={400} height={140} rx={14} fill="#5A6878" /><text y={14} textAnchor="middle" style={BB(36)} fill="#FFFFFF">YOUR NAME</text><path d="M-220 -90 L220 90" stroke={RED} strokeWidth={14} /></g>
          <Tag x={960} y={110} t="FOLLOW ROSA'S MONEY ONE MORE TIME" s={0.7} fill={C.gold} o={0.4 + 0.6 * on(f, q.follow, 8)} />
        </g>
      })()}
      {shot === 'ages' && (() => {
        // # three checks side by side for 62 · 67 · 70; then a 2034 gauge 83% NOT ZERO slides in below
        const s74 = f >= q.s74
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          {[['62', '$1,515', 0.55], ['67', '$2,164', 0.8], ['70', '$2,683', 1]].map(([a, v, h], k) => <g key={a as string} transform={`translate(${520 + k * 440} 560)`} opacity={0.35 + 0.65 * on(f, q.s73 + k * 20, 10)}><rect x={-160} y={-300 * (h as number)} width={320} height={300 * (h as number)} rx={12} fill={k === 2 ? C.gold : '#9AD08A'} stroke={INK} strokeWidth={5} /><text y={-300 * (h as number) - 30} textAnchor="middle" style={BB(56)} fill={INK}>{v as string}</text><text y={60} textAnchor="middle" style={BB(50)} fill={INK}>AT {a as string}</text></g>)}
          <g transform={`translate(960 ${lerp(1300, 900, on(f, q.s74, 14))})`}><rect x={-420} y={-80} width={840} height={160} rx={20} fill="#1E2A3A" /><text y={20} textAnchor="middle" style={BB(50)} fill={C.gold}>2034 · ≈ 83% — NOT ZERO</text></g>
          {!s74 && <Tag x={960} y={110} t="WHEN SHE CLAIMS CHANGES IT FOR LIFE" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.claims, 8)} />}
        </g>
      })()}
      {shot === 'piggy' && (() => {
        // # a piggy bank with ROSA on it cracks open — inside, a tiny relay of people passing coins
        const t = on(f, q.piggy, 14)
        return <g>
          <Grad id="ssn-p" top="#FFE0C0" bottom="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A880" />
          <g transform="translate(960 560)"><g transform={`translate(${-t * 80} 0) rotate(${-t * 10})`}><path d="M0 -200 A260 200 0 0 0 0 200 Z" fill="#F4A8B8" stroke={INK} strokeWidth={6} /></g><g transform={`translate(${t * 80} 0) rotate(${t * 10})`}><path d="M0 -200 A260 200 0 0 1 0 200 Z" fill="#F4A8B8" stroke={INK} strokeWidth={6} /><circle cx={200} cy={-60} r={14} fill={INK} /></g><text y={-120} textAnchor="middle" style={BB(44)} fill={INK} opacity={1 - t}>ROSA</text>
            <g opacity={0.35 + 0.65 * t}>{Array.from({ length: 4 }, (_, k) => <Mini key={k} x={-120 + k * 80} y={80} s={5} c={MINI_C[k + 1]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={f + k * 5} />)}{Array.from({ length: 3 }, (_, k) => { const u = ((f / 20) + k / 3) % 1; return <Coin key={k} x={-120 + u * 240} y={20 - Math.sin(u * Math.PI) * 40} s={0.35} /> })}</g></g>
          <Tag x={960} y={120} t="NOT A PIGGY BANK WITH ROSA'S NAME ON IT" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.isnt, 8)} />
        </g>
      })()}
      {shot === 'river' && (() => {
        // # finale: a sunset street — the savings tank half-low on one side, but a river of paychecks keeps flowing from workers to retirees;
        //   you (hero) answer a friend: SAVINGS RUNNING LOW — PAYCHECKS KEEP COMING IN; final card A PROMISE PAID BY THE NEXT WORKERS
        const s77 = f >= q.s77
        return <g>
          <Grad id="ssn-r" top="#FFB88A" bottom="#FFE8CC" />
          <circle cx={1600} cy={300} r={140} fill="#FFE08A" opacity={0.8} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B89A7A" />
          <g transform={`translate(240 ${FL})`}><rect x={-120} y={-360} width={240} height={360} rx={30} fill="#E8ECF2" stroke={INK} strokeWidth={6} /><rect x={-104} y={-110} width={208} height={100} rx={20} fill={C.gold} /><text y={-380} textAnchor="middle" style={BB(30)} fill={INK}>SAVINGS</text></g>
          <path d="M420 820 Q960 700 1600 820" stroke={SSB} strokeWidth={30} fill="none" opacity={0.6} />
          {Array.from({ length: 10 }, (_, k) => { const u = ((f / 50) + k / 10) % 1; return <g key={k} transform={`translate(${lerp(420, 1600, u)} ${820 - Math.sin(u * Math.PI) * 120 - 20})`}><rect x={-34} y={-20} width={68} height={40} rx={4} fill="#E8F6E8" stroke={INK} strokeWidth={3} /></g> })}
          <Cast who="hero" pose={act(f, [[q.s76, 'talk', 'neutral'], [q.savings, 'explain', 'smiling'], [q.paychecks, 'present', 'smiling'], [q.s77, 'holdChest', 'smiling']])} at={P(760, FL + 70, 0.8)} f={f} />
          <Cast who="worker" pose={act(f, [[q.s76, 'talk', 'worried'], [q.paychecks, 'nodA', 'smiling']])} at={P(1180, FL + 70, 0.78)} f={f} seed={2} />
          {!s77 && <g><Tag x={960} y={150} t="“SOCIAL SECURITY IS GOING BROKE”" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.broke, 8)} /><Tag x={960} y={260} t="SAVINGS RUNNING LOW — PAYCHECKS KEEP COMING IN" s={0.55} fill="#D8F4D0" o={on(f, q.paychecks, 8)} /></g>}
          {s77 && <g><Tag x={960} y={150} t="A PROMISE PAID BY THE WORKERS WHO COME NEXT" s={0.6} fill={C.gold} o={0.4 + 0.6 * on(f, q.promise, 8)} /><Tag x={960} y={260} t="HOW WILL WE CHOOSE TO KEEP IT?" s={0.6} fill={C.paper} o={on(f, q.choose, 8)} /></g>}
        </g>
      })()}
      <WGrade id="ssn" tint="#FFB86B" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s73 - 4} /><Flash f={f} at={q.s75 - 4} /><Flash f={f} at={q.s76 - 4} />
    </g>
  )
}

export const SSX_D = [
  makePiece('ssr-earnings', 'Alive redraw, s54–s56: Rosa at a café till while a board STARTED BEFORE 67 · STILL WORKING shows three pairs of $2 EARNED bills above a red $25,560 line each losing a red −$1 tag, ONE MORE TRAP; $35,560 − $25,560 = $10,000 OVER ÷ 2 = $5,000 as a green $5,000 block drops into a grey HELD BACK box, BENEFITS HELD BACK THAT YEAR; AGE 67 the box lid swings open, coins arc out and her MONTHLY CHECK bars step up gold while Rosa sighs with relief, IT ISN\'T LOST FOREVER …BUT A SURPRISE MANY PEOPLE DON\'T EXPECT', {
    mood: 'light', Component: Earnings, beats: Object.values(KE), sfx: [['s55:held', 'tick', 0.05], ['s56:raised', 'pop', 0.05]] }),
  makePiece('ssr-2034', 'Alive redraw, s57–s63: STEP 5 · WHAT REALLY HAPPENS IN 2034 — a gold TRUST FUNDS tank drains while a fuel gauge swings to E, AT THIS PACE, THEY RUN OUT; a timeline 2026…2034 with markers RETIREES & SURVIVORS FUND · LATE 2032 and COMBINED WITH DISABILITY FUND · 2034; a newspaper SAVINGS RUN OUT… SOCIAL SECURITY STOPS! gets a red WRONG stamp; workers keep tossing coins into a 100-cell grid that fills green to ≈ 83% OF BENEFITS, PAYROLL MONEY ALONE · 2034; a retiree\'s $2,000 check shrinks red to $1,660 in front of a Capitol dome, UNLESS CONGRESS ACTS; a gauge resting at 83% beside the hall, A REAL CUT — IT WOULD HURT / BUT NOT ZERO — AND NOT THE END', {
    mood: 'light', Component: Y2034, beats: Object.values(K34), sfx: [['s60:wrong', 'pop', 0.06], ['s63:zero', 'pop', 0.05]] }),
  makePiece('ssr-fix', 'Alive redraw, s64–s69: a dark control panel with four red-knobbed levers COLLECT MORE TAXES · RAISE THE PAY LIMIT · RAISE THE RETIREMENT AGE · PAY OUT LESS, ONLY A FEW WAYS TO FIX IT; a blue 12.4% payroll bar topped by a red +4.25 block beside FIX THE NEXT 75 YEARS WITH TAXES ALONE; sepia IN 1983 a lawmaker pushes a FULL RET. AGE marker from 65 to 67 along an age track, THAT\'S WHY ROSA\'S IS 67 TODAY; Rosa walks a long sunset road past swaying NEW RULES? signs toward a green 2063 · ROSA TURNS 67 signpost, DECADES FOR CONGRESS TO CHANGE THE RULES', {
    mood: 'light', Component: Fix, beats: Object.values(KX), sfx: [['s64:less', 'tick', 0.05], ['s66:raising', 'pop', 0.05]] }),
  makePiece('ssr-end', 'Alive redraw, s70–s77: on a dark board recap cards 6.2% + 6.2% → TODAY\'S RETIREES → BEST 35 YEARS · KINDER TO LOWER EARNERS with a crossed-out YOUR NAME account; three checks AT 62 $1,515 · AT 67 $2,164 · AT 70 $2,683 then a banner 2034 · ≈ 83% — NOT ZERO; a pink ROSA piggy bank cracks open to reveal tiny people passing coins, NOT A PIGGY BANK WITH ROSA\'S NAME ON IT; a sunset street where a SAVINGS tank sits half-low but a river of paychecks keeps flowing as you explain to a worried friend, SAVINGS RUNNING LOW — PAYCHECKS KEEP COMING IN, A PROMISE PAID BY THE WORKERS WHO COME NEXT — HOW WILL WE CHOOSE TO KEEP IT?', {
    mood: 'light', Component: End, beats: Object.values(KN), sfx: [['s75:piggy', 'pop', 0.05], ['s77:promise', 'pop', 0.06]] }),
]
