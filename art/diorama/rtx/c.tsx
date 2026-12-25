// ============================================================
// RTX part c — Retirement accounts alive redraw, s37–s52.
// rtr-flavors (s37–s39): step 4: 401k and IRA both come in two flavours: traditional and Roth; traditional = no tax
//   now, tax later (money in before income tax, pay when you take it out); Roth = tax now, no tax later (qualified
//   withdrawals come out tax-free).
// rtr-test (s40–s44): test: Jordan sets aside $1,000, tax rate 22%; traditional: all $1,000 in; Roth: 22% off first →
//   $780 in; grow 7%/yr for 30 years, ~7.6× bigger; traditional → ~$7,612, minus 22% → ~$5,937; Roth $780 → ~$5,937,
//   no tax left.
// rtr-equal (s45–s50): exactly the same when the rate is the same now and later; the 22% isn't a cost of one box —
//   both pay it at different times; difference only when the rate changes; drops to 12% → traditional leaves ~$6,699,
//   traditional wins; rises to 32% → ~$5,176, Roth wins; one question: is your tax rate lower now or later?
// rtr-split (s51–s52): many plans offer both versions → Jordan could split; Roth IRAs are for people below an income
//   line: 2026 singles start getting phased out at $153,000.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Confetti, Burst,
  Calendar, Board, Lamp, Window, Phone, Laptop, Plant, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, RBox, Snip, Office, BOX, BOX2, TAXR } from './a'

const TRAD = '#3A7AD8'
const ROTH = '#E8913A'

// # an ice-cream style two-scoop "flavour" badge
const Flavor: React.FC<{ x: number; y: number; s?: number; col: string; label: string; o?: number }> = ({ x, y, s = 1, col, label, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-80 0 L0 220 L80 0 Z" fill="#E8C088" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-60 + k * 40} 10 L${-20 + k * 40} 110`} stroke="#C89A5A" strokeWidth={4} />)}
    <circle cy={-40} r={100} fill={col} stroke={INK} strokeWidth={6} />
    <text y={-20} textAnchor="middle" style={BB(44)} fill="#FFFFFF">{label}</text>
  </g>
)

// ------------------------------------------------------------ rtr-flavors (s37–s39)
const KF = {
  s37: 's37', step: 's37:step', four: 's37:four', both: 's37:both', ira: 's37:ira', two: 's37:two', flavours: 's37:flavours', traditional: 's37:traditional', roth: 's37:roth',
  s38: 's38', means: 's38:means', tax: 's38:tax', now: 's38:now', later: 's38:later', money: 's38:money', goes: 's38:goes', before: 's38:before', income: 's38:income', take: 's38:take', retirement: 's38:retirement',
  s39: 's39', roth39: 's39:roth', tax39: 's39:tax', now39: 's39:now', later39: 's39:later', pay: 's39:pay', first: 's39:first', qualified: 's39:qualified', withdrawals: 's39:withdrawals', taxfree: 's39:taxfree',
}
const Flavors: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KF)
  const shot = cut(f, [[0, 'shop'], [q.s38 - 4, 'trad'], [q.s39 - 4, 'roth']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'shop' && (() => {
        // # STEP 4: an ice-cream counter: both the 401(k) and IRA boxes on the counter, two flavour cones pop up — TRADITIONAL (blue) and ROTH (orange)
        return <g>
          <Grad id="rtf-s" top="#FFE4EC" bottom="#FFF8F0" />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 240} y={0} width={120} height={300} fill="#FFD0DC" opacity={0.5} />)}
          <rect x={0} y={FL - 200} width={W} height={200} fill="#F4E0C8" stroke={INK} strokeWidth={6} /><rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 4 · TRADITIONAL vs ROTH</text></Board>
          <RBox x={300} y={FL - 200} s={0.6} label="401(k)" /><RBox x={560} y={FL - 200} s={0.6} label="IRA" col="#9A78C8" />
          <Flavor x={1100} y={lerp(700, 460, on(f, q.traditional, 14))} s={1.2} col={TRAD} label="TRAD." o={0.3 + 0.7 * on(f, q.traditional, 8)} />
          <Flavor x={1520} y={lerp(700, 460, on(f, q.roth, 14))} s={1.2} col={ROTH} label="ROTH" o={0.3 + 0.7 * on(f, q.roth, 8)} />
          <Tag x={1310} y={240} t="TWO FLAVOURS" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.flavours, 8)} />
        </g>
      })()}
      {shot === 'trad' && (() => {
        // # TRADITIONAL: a paycheck drops into the blue box with no bite now (scissors asleep, "Zzz"); later, at an old-age bench, scissors snip on the way out
        const later = on(f, q.take, 16)
        return <g>
          <rect width={W} height={H} fill="#EAF2FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8DC" />
          <rect x={940} y={160} width={40} height={780} fill="#B8C8DC" />
          <text x={470} y={240} textAnchor="middle" style={BB(70)} fill={TRAD}>NOW</text><text x={1450} y={240} textAnchor="middle" style={BB(70)} fill={TRAD}>LATER</text>
          <g transform={`translate(470 ${lerp(360, 760, on(f, q.goes, 16))})`}><Bill x={0} y={0} s={1.6} /></g>
          <RBox x={470} y={FL - 10} s={1} label="TRADITIONAL" col={TRAD} />
          <g transform="translate(700 420)" opacity={0.4 + 0.6 * on(f, q.now, 8)}><Snip x={0} y={0} s={0.9} f={0} /><text x={70} y={-70} style={BB(50)} fill={INK}>Zzz</text><Tag x={20} y={120} t="NO TAX NOW" s={0.55} fill="#D8F4D0" /></g>
          <Cast who="rtRetired" pose={act(f, [[q.s38, 'idle', 'neutral'], [q.take, 'receive', 'neutral']])} at={P(1600, FL + 70, 0.8)} f={f} seed={3} />
          <g transform={`translate(${lerp(1200, 1480, later)} 600)`} opacity={0.3 + 0.7 * later}><Bill x={0} y={0} s={1.4} /><Snip x={-60} y={-80} s={1} f={f} /></g>
          <Tag x={1400} y={360} t="TAX LATER — WHEN YOU TAKE IT OUT" s={0.5} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.later, 8)} />
        </g>
      })()}
      {shot === 'roth' && (() => {
        // # ROTH: mirror — scissors snip the paycheck BEFORE it goes in; later, the retiree gets a gift-wrapped bundle stamped TAX-FREE
        const later = on(f, q.qualified, 16)
        return <g>
          <rect width={W} height={H} fill="#FDF2E6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#DCC4A8" />
          <rect x={940} y={160} width={40} height={780} fill="#DCC4A8" />
          <text x={470} y={240} textAnchor="middle" style={BB(70)} fill={ROTH}>NOW</text><text x={1450} y={240} textAnchor="middle" style={BB(70)} fill={ROTH}>LATER</text>
          <Snip x={360} y={440} s={1.2} f={f} o={0.4 + 0.6 * on(f, q.tax39, 8)} />
          <g transform={`translate(470 ${lerp(380, 760, on(f, q.first, 16))})`}><Bill x={0} y={0} s={1.3} /></g>
          <RBox x={470} y={FL - 10} s={1} label="ROTH" col={ROTH} />
          <Tag x={600} y={330} t="TAX NOW — PAID FIRST" s={0.55} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.now39, 8)} />
          <Cast who="rtRetired" pose={act(f, [[q.s39, 'idle', 'neutral'], [q.qualified, 'celebrate', 'smiling']])} at={P(1600, FL + 70, 0.8)} f={f} seed={3} />
          <g transform={`translate(1300 ${lerp(820, 600, later)}) scale(${0.6 + 0.4 * later})`}><rect x={-110} y={-80} width={220} height={160} rx={10} fill="#9AD08A" stroke={INK} strokeWidth={5} /><path d="M0 -80 V80 M-110 0 H110" stroke={TAXR} strokeWidth={14} /><g transform={`translate(0 -150) rotate(-8) scale(${pop(f, q.taxfree)})`}><rect x={-140} y={-40} width={280} height={80} rx={10} fill="#FFFFFF" stroke="#2A8A4A" strokeWidth={8} /><text y={18} textAnchor="middle" style={BB(50)} fill="#2A8A4A">TAX-FREE</text></g></g>
          <Confetti f={f} at={q.taxfree} x0={1100} x1={1800} n={24} />
        </g>
      })()}
      <WGrade id="rtf" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s38 - 4} /><Flash f={f} at={q.s39 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-test (s40–s44)
const KT = {
  s40: 's40', which: 's40:which', gives: 's40:gives', more: 's40:more', test: 's40:test', jordan: 's40:jordan', sets: 's40:sets', aside: 's40:aside', pay: 's40:pay', tax: 's40:tax', rate: 's40:rate', percent: 's40:percent',
  s41: 's41', traditional: 's41:traditional', goes: 's41:goes', box: 's41:box', roth: 's41:roth', comes: 's41:comes', off: 's41:off', first: 's41:first', goes2: 's41:goes#2',
  s42: 's42', grow: 's42:grow', percent42: 's42:percent', years: 's42:years', ends: 's42:ends', times: 's42:times', bigger: 's42:bigger',
  s43: 's43', n7612: 's43:7612', n5937: 's43:5937', leaving43: 's43:leaving', dollars43b: 's43:dollars#2', to43: 's43:to', about43: 's43:about', then43: 's43:then', grows: 's43:grows', dollars: 's43:dollars', off43: 's43:off', leaving: 's43:leaving',
  s44: 's44', n5937b: 's44:5937', from44: 's44:from', about44: 's44:about', roth44: 's44:roth', grows44: 's44:grows', theres: "s44:there's", left: 's44:left',
}
const Test: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'lab'], [q.s41 - 4, 'in'], [q.s42 - 4, 'grow'], [q.s43 - 4, 'out']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'lab' && (() => {
        // # a test bench: Jordan in a lab coat sets a $1,000 brick on a scale; tax-rate dial at 22%
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={100 + k * 300} y={120} width={200} height={14} fill="#D8DEE8" />)}
          <Cast who="worker" pose={act(f, [[q.s40, 'think', 'neutral'], [q.test, 'present', 'smiling'], [q.sets, 'carry', 'neutral'], [q.rate, 'point', 'neutral']])} at={P(420, FL + 70, 0.85)} f={f} seed={2} />
          <g transform="translate(940 700)"><rect x={-260} y={60} width={520} height={40} fill="#8A94A8" stroke={INK} strokeWidth={5} /><rect x={-30} y={100} width={60} height={140} fill="#8A94A8" /><g transform={`translate(0 ${lerp(-300, 0, on(f, q.aside, 14))})`} opacity={0.35 + 0.65 * on(f, q.aside, 8)}><rect x={-180} y={-60} width={360} height={120} rx={10} fill="#9AD08A" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(70)} fill={INK}>$1,000</text></g></g>
          <g transform="translate(1520 520)"><circle r={200} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><path d="M-160 0 A160 160 0 0 1 160 0" stroke="#E0E4EA" strokeWidth={30} fill="none" /><path d="M0 0 L0 -150" stroke={TAXR} strokeWidth={14} transform={`rotate(${lerp(-80, -30, on(f, q.rate, 16))})`} /><circle r={22} fill={INK} /><text y={110} textAnchor="middle" style={BB(80)} fill={TAXR}>22%</text><text y={-230} textAnchor="middle" style={BB(36)} fill={INK}>JORDAN'S TAX RATE</text></g>
          <Tag x={960} y={240} t="WHICH ONE GIVES YOU MORE? LET'S TEST IT" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.which, 8)} />
        </g>
      })()}
      {shot === 'in' && (() => {
        // # two chutes: TRADITIONAL — all $1,000 slides in; ROTH — scissors trim 22% off first, $780 slides in
        const r = on(f, q.roth, 16)
        return <g>
          <rect width={W} height={H} fill="#F6F4EE" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <g transform="translate(540 0)"><text y={150} textAnchor="middle" style={BB(56)} fill={TRAD}>TRADITIONAL</text><g transform={`translate(0 ${lerp(300, 640, on(f, q.goes, 16))})`}><rect x={-170} y={-50} width={340} height={100} rx={10} fill="#9AD08A" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>$1,000</text></g><RBox x={0} y={FL - 10} s={0.9} label="TRADITIONAL" col={TRAD} /></g>
          <g transform="translate(1380 0)"><text y={150} textAnchor="middle" style={BB(56)} fill={ROTH}>ROTH</text>
            <g transform={`translate(0 ${lerp(300, 640, on(f, q.goes2, 16))})`} opacity={0.35 + 0.65 * r}><rect x={-170} y={-50} width={340 * (1 - 0.22 * on(f, q.off, 10))} height={100} rx={10} fill="#9AD08A" stroke={INK} strokeWidth={5} /><text x={-170 + 170 * (1 - 0.22 * on(f, q.off, 10))} y={20} textAnchor="middle" style={BB(56)} fill={INK}>{f >= q.first ? '$780' : '$1,000'}</text></g>
            <g transform={`translate(${170 + 60 * on(f, q.off, 10)} ${300 + 300 * on(f, q.off, 10)}) rotate(${on(f, q.off, 10) * 40})`} opacity={on(f, q.off, 6)}><rect x={-75} y={-50} width={75} height={100} fill="#E0A098" stroke={TAXR} strokeWidth={4} /><text x={-38} y={14} textAnchor="middle" style={BB(30)} fill={TAXR}>22%</text></g>
            <Snip x={150} y={260} s={1} f={f} o={on(f, q.comes, 8)} />
            <RBox x={0} y={FL - 10} s={0.9} label="ROTH" col={ROTH} /></g>
        </g>
      })()}
      {shot === 'grow' && (() => {
        // # 30 calendar pages fly; both boxes swell; a 7%/yr counter and "≈ 7.6× BIGGER"
        const t = span(f, q.grow, q.bigger + 10)
        const yrs = Math.round(t * 30)
        const m = Math.pow(1.07, yrs)
        return <g>
          <Grad id="rtt-g" top="#D8F0E8" bottom="#F6FBF8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8D4C8" />
          <Calendar x={960} y={260} top="YEAR" big={`${yrs}`} c={C.red} s={1} />
          {Array.from({ length: 5 }, (_, k) => { const u = ((f / 20) + k / 5) % 1; return <rect key={k} x={960 + u * 400} y={160 - u * 200} width={80} height={90} fill="#FFFFFF" stroke={INK} strokeWidth={3} opacity={(1 - u) * on(f, q.years, 8)} transform={`rotate(${u * 60} ${960 + u * 400} ${160 - u * 200})`} /> })}
          <g transform={`translate(480 ${FL - 10}) scale(${0.7 + 0.15 * Math.log(m)})`}><RBox x={0} y={0} s={1} label="TRADITIONAL" col={TRAD} /></g>
          <g transform={`translate(1440 ${FL - 10}) scale(${0.62 + 0.15 * Math.log(m)})`}><RBox x={0} y={0} s={1} label="ROTH" col={ROTH} /></g>
          <Board x={960} y={560} w={460} h={150} c="#1E2A2A"><text x={0} y={-10} textAnchor="middle" style={BB(36)} fill="#BFF4E8">7% A YEAR</text><text x={0} y={50} textAnchor="middle" style={BB(56)} fill={C.gold}>× {m.toFixed(1)}</text></Board>
          <Tag x={960} y={720} t="EACH ONE ENDS UP ≈ 7.6× BIGGER" s={0.6} fill={C.paper} o={on(f, q.times, 8)} />
        </g>
      })()}
      {shot === 'out' && (() => {
        // # traditional: $7,612 tower, scissors cut 22% → $5,937; roth: $780 → $5,937, NO TAX LEFT; equal-height towers
        const tc = on(f, q.off43, 14)
        const r = f >= q.s44
        return <g>
          <rect width={W} height={H} fill="#F6F4EE" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <g transform={`translate(560 ${FL})`}><rect x={-170} y={-600} width={340} height={600} fill={TRAD} stroke={INK} strokeWidth={6} /><rect x={-170} y={-600} width={340} height={132} fill="#E0A098" opacity={tc} stroke={TAXR} strokeWidth={5} transform={`translate(${tc * 260} ${tc * 80}) rotate(${tc * 12})`} /><text y={-640} textAnchor="middle" style={BB(56)} fill={INK} opacity={1 - tc}>≈ $7,612</text><text y={-280} textAnchor="middle" style={BB(60)} fill="#FFFFFF" opacity={tc}>$5,937</text><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>TRADITIONAL</text></g>
          <Snip x={760} y={360} s={1.1} f={f} o={on(f, q.s43 + 30, 8) * (1 - (r ? 1 : 0))} />
          <g transform={`translate(1360 ${FL})`} opacity={r ? 1 : 0.25}><rect x={-170} y={-468 * (0.2 + 0.8 * on(f, q.grows44, 30))} width={340} height={468 * (0.2 + 0.8 * on(f, q.grows44, 30))} fill={ROTH} stroke={INK} strokeWidth={6} /><text y={-280} textAnchor="middle" style={BB(60)} fill="#FFFFFF">{on(f, q.grows44, 30) > 0.9 ? '$5,937' : '$780 →'}</text><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>ROTH</text></g>
          {r && <Tag x={1360} y={300} t="NO TAX LEFT TO PAY" s={0.6} fill="#D8F4D0" o={on(f, q.left, 8)} />}
          <Tag x={560} y={150} t="THEN 22% TAX COMES OFF" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.off43, 8)} />
        </g>
      })()}
      <WGrade id="rtt" tint="#7AE0C8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s42 - 4} /><Flash f={f} at={q.s43 - 4} /><Flash f={f} at={q.s44} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-equal (s45–s50)
const KE = {
  s45: 's45', exactly: 's45:exactly', same: 's45:same', tax: 's45:tax', rate: 's45:rate', now: 's45:now', later: 's45:later', traditional: 's45:traditional', roth: 's45:roth', equal: 's45:equal',
  s46: 's46', notice: 's46:notice', means: 's46:means', isnt: "s46:isn't", cost: 's46:cost', box: 's46:box', both: 's46:both', boxes: 's46:boxes', different: 's46:different', times: 's46:times',
  s47: 's47', difference: 's47:difference', only: 's47:only', shows: 's47:shows', rate47: 's47:rate', changes: 's47:changes',
  s48: 's48', n12: 's48:12', n6699: 's48:6699', about48: 's48:about', dollars48: 's48:dollars', retirement: 's48:retirement', drops: 's48:drops', leaves: 's48:leaves', wins: 's48:wins',
  s49: 's49', only49: 's49:only', about49: 's49:about', dollars49: 's49:dollars', rises: 's49:rises', leaves49: 's49:leaves', roth49: 's49:roth', wins49: 's49:wins',
  s50: 's50', whole: 's50:whole', choice: 's50:choice', question: 's50:question', lower: 's50:lower', now50: 's50:now', later50: 's50:later',
}
const Equal: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'scale'], [q.s46 - 4, 'times'], [q.s47 - 4, 'seesaw'], [q.s50 - 4, 'question']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'scale' && (() => {
        // # a perfectly level balance: TRADITIONAL $5,937 on one pan, ROTH $5,937 on the other — EQUAL
        return <g>
          <rect width={W} height={H} fill="#F2F4F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0C4D0" />
          <g transform="translate(960 420)"><path d="M0 0 V520 M-200 520 H200" stroke={INK} strokeWidth={14} /><path d="M-560 0 H560" stroke={INK} strokeWidth={12} /><circle r={24} fill={C.gold} stroke={INK} strokeWidth={5} />
            {[[-560, TRAD, 'TRADITIONAL'], [560, ROTH, 'ROTH']].map(([x, col, t]) => <g key={t as string} transform={`translate(${x} 0)`}><path d="M-120 0 L-160 200 H160 L120 0" stroke={INK} strokeWidth={4} fill="none" /><rect x={-170} y={140} width={340} height={120} rx={14} fill={col as string} stroke={INK} strokeWidth={5} /><text y={196} textAnchor="middle" style={BB(50)} fill="#FFFFFF">$5,937</text><text y={300} textAnchor="middle" style={BB(36)} fill={INK}>{t as string}</text></g>)}</g>
          <g transform={`translate(960 300) scale(${pop(f, q.equal)})`}><rect x={-160} y={-60} width={320} height={120} rx={14} fill="#FFFFFF" stroke="#2A8A4A" strokeWidth={10} /><text y={24} textAnchor="middle" style={BB(80)} fill="#2A8A4A">EQUAL</text></g>
          <Tag x={960} y={100} t="SAME TAX RATE NOW AND LATER → EXACTLY THE SAME" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.same, 8)} />
        </g>
      })()}
      {shot === 'times' && (() => {
        // # a timeline from NOW to LATER: a single 22% ticket stamped on the Roth at NOW and on the Traditional at LATER
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          <path d="M200 540 H1720" stroke={INK} strokeWidth={10} /><path d="M1700 510 L1740 540 L1700 570" stroke={INK} strokeWidth={10} fill="none" />
          <text x={260} y={620} textAnchor="middle" style={BB(56)} fill={INK}>NOW</text><text x={1660} y={620} textAnchor="middle" style={BB(56)} fill={INK}>LATER</text>
          <g transform="translate(260 380)"><RBox x={0} y={0} s={0.55} label="ROTH" col={ROTH} /><g transform={`translate(0 -160) scale(${0.5 + 0.5 * pop(f, q.both)})`}><rect x={-80} y={-40} width={160} height={80} rx={10} fill="#FFFFFF" stroke={TAXR} strokeWidth={6} /><text y={16} textAnchor="middle" style={BB(46)} fill={TAXR}>22%</text></g></g>
          <g transform="translate(1660 380)"><RBox x={0} y={0} s={0.55} label="TRADITIONAL" col={TRAD} /><g transform={`translate(0 -160) scale(${0.5 + 0.5 * pop(f, q.different)})`}><rect x={-80} y={-40} width={160} height={80} rx={10} fill="#FFFFFF" stroke={TAXR} strokeWidth={6} /><text y={16} textAnchor="middle" style={BB(46)} fill={TAXR}>22%</text></g></g>
          <g transform={`translate(960 800)`} opacity={0.4 + 0.6 * on(f, q.isnt, 8)}><rect x={-300} y={-60} width={600} height={120} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(40)} fill={INK}>NOT A COST OF ONE BOX</text><path d="M-310 -70 L310 70" stroke={TAXR} strokeWidth={10} opacity={on(f, q.both, 8)} /></g>
          <Tag x={960} y={160} t="BOTH BOXES PAY IT — JUST AT DIFFERENT TIMES" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.boxes, 8)} />
        </g>
      })()}
      {shot === 'seesaw' && (() => {
        // # a seesaw: rate dial in retirement drops to 12% → TRADITIONAL side wins ($6,699); rises to 32% → ROTH side wins ($5,937 vs $5,176)
        const s49 = f >= q.s49
        const tilt = s49 ? lerp(0, -10, on(f, q.rises, 16)) : f >= q.s48 ? lerp(0, 10, on(f, q.drops, 16)) : 0
        const rate = s49 ? '32%' : f >= q.s48 ? '12%' : '22%'
        const trad = s49 ? '$5,176' : f >= q.s48 ? '$6,699' : '$5,937'
        return <g>
          <Grad id="rte-s" top="#D8E8F8" bottom="#F8FAFC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8D890" />
          <g transform={`translate(960 ${FL - 160})`}><path d="M-60 160 L0 0 L60 160 Z" fill="#8A94A8" stroke={INK} strokeWidth={5} /><g transform={`rotate(${tilt})`}><rect x={-640} y={-24} width={1280} height={48} rx={14} fill="#C88A4A" stroke={INK} strokeWidth={5} />
            <g transform="translate(-520 -24)"><rect x={-150} y={-160} width={300} height={160} rx={14} fill={TRAD} stroke={INK} strokeWidth={5} /><text y={-90} textAnchor="middle" style={BB(30)} fill="#FFFFFF">TRADITIONAL</text><text y={-36} textAnchor="middle" style={BB(50)} fill="#FFFFFF">{trad}</text></g>
            <g transform="translate(520 -24)"><rect x={-150} y={-160} width={300} height={160} rx={14} fill={ROTH} stroke={INK} strokeWidth={5} /><text y={-90} textAnchor="middle" style={BB(30)} fill="#FFFFFF">ROTH</text><text y={-36} textAnchor="middle" style={BB(50)} fill="#FFFFFF">$5,937</text></g></g></g>
          <g transform="translate(960 260)"><circle r={130} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" style={BB(90)} fill={TAXR}>{rate}</text><text y={-160} textAnchor="middle" style={BB(32)} fill={INK}>TAX RATE IN RETIREMENT</text></g>
          {f >= q.s48 && !s49 && <Tag x={440} y={300} t="TRADITIONAL WINS" s={0.7} fill="#CFE0FF" o={on(f, q.wins, 8)} />}
          {s49 && <Tag x={1480} y={300} t="ROTH WINS" s={0.7} fill="#FFE0C0" o={on(f, q.wins49, 8)} />}
          {f < q.s48 && <Tag x={960} y={520} t="THE DIFFERENCE ONLY SHOWS UP WHEN THE RATE CHANGES" s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, q.difference, 8)} />}
        </g>
      })()}
      {shot === 'question' && (() => {
        // # one big question: an arrow NOW vs LATER under a magnifier — IS YOUR TAX RATE LOWER NOW, OR LATER?
        return <g>
          <rect width={W} height={H} fill="#1E2A30" />
          {[['NOW', 560, q.now50], ['LATER', 1360, q.later50]].map(([t, x, at]) => <g key={t as string} transform={`translate(${x} 560) scale(${0.8 + 0.2 * pop(f, at as number)})`}><circle r={220} fill="#FFFFFF" stroke={C.gold} strokeWidth={10} /><text y={-40} textAnchor="middle" style={BB(80)} fill={INK}>{t as string}</text><text y={60} textAnchor="middle" style={BB(56)} fill={TAXR}>TAX RATE ?</text></g>)}
          <text x={960} y={590} textAnchor="middle" style={BB(110)} fill={C.gold}>vs</text>
          <Tag x={960} y={130} t="IS YOUR TAX RATE LOWER NOW — OR LATER?" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.question, 8)} />
        </g>
      })()}
      <WGrade id="rte" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s46 - 4} /><Flash f={f} at={q.s47 - 4} /><Flash f={f} at={q.s48} /><Flash f={f} at={q.s49} /><Flash f={f} at={q.s50 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-split (s51–s52)
const KS = {
  s51: 's51', many: 's51:many', workplace: 's51:workplace', plans: 's51:plans', offer: 's51:offer', both: 's51:both', versions: 's51:versions', jordan: 's51:jordan', split: 's51:split', money: 's51:money', two: 's51:two',
  s52: 's52', n153: 's52:153000', at52: 's52:at', limit: 's52:limit', know: 's52:know', roth: 's52:roth', iras: 's52:iras', people: 's52:people', below: 's52:below', income: 's52:income', line: 's52:line', single: 's52:single', phased: 's52:phased', out: 's52:out',
}
const Split: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'split'], [q.s52 - 4, 'line']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'split' && (() => {
        // # Jordan pours a stream of coins that forks into a blue TRADITIONAL box and an orange ROTH box
        const sp = on(f, q.split, 14)
        return <g>
          <Office id="rts-s" FL={FL} f={f} />
          <Cast who="worker" pose={act(f, [[q.s51, 'explain', 'smiling'], [q.split, 'nozzle', 'smiling']])} at={P(420, FL + 70, 0.82)} f={f} seed={2} />
          <path d={`M620 500 Q900 480 960 600 M960 600 Q1000 760 ${lerp(1000, 1160, sp)} 840 M960 600 Q1100 640 ${lerp(1000, 1600, sp)} 840`} stroke="#E8C070" strokeWidth={14} fill="none" strokeDasharray="10 14" strokeDashoffset={-f * 4} />
          {Array.from({ length: 8 }, (_, k) => { const u = ((f / 30) + k / 8) % 1; const right = k % 2 === 1; return <Coin key={k} x={u < 0.5 ? lerp(620, 960, u * 2) : lerp(960, right ? lerp(1000, 1600, sp) : lerp(1000, 1160, sp), (u - 0.5) * 2)} y={u < 0.5 ? lerp(500, 600, u * 2) : lerp(600, 840, (u - 0.5) * 2)} s={0.5} /> })}
          <RBox x={1160} y={FL - 10} s={0.7} label="TRADITIONAL" col={TRAD} /><RBox x={1600} y={FL - 10} s={0.7 * (0.4 + 0.6 * sp)} label="ROTH" col={ROTH} />
          <Tag x={1300} y={300} t="MANY WORKPLACE PLANS NOW OFFER BOTH" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.many, 8)} />
          <Tag x={1300} y={420} t="JORDAN COULD EVEN SPLIT THE MONEY" s={0.55} fill="#FFE8A8" o={on(f, q.split, 8)} />
        </g>
      })()}
      {shot === 'line' && (() => {
        // # an income ruler; a Roth IRA door is open below the line and slides shut past $153,000 (singles, 2026)
        const t = on(f, q.phased, 20)
        return <g>
          <rect width={W} height={H} fill="#FDF2E6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#DCC4A8" />
          <Calendar x={200} y={180} top="IN" big="2026" c={C.red} s={0.7} />
          <rect x={200} y={760} width={1520} height={60} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} />{Array.from({ length: 16 }, (_, k) => <path key={k} d={`M${240 + k * 96} 760 V${k % 4 ? 790 : 810}`} stroke={INK} strokeWidth={4} />)}
          <path d="M1260 700 V880" stroke={TAXR} strokeWidth={10} /><text x={1260} y={680} textAnchor="middle" style={BB(56)} fill={TAXR}>$153,000</text>
          <rect x={200} y={760} width={1060} height={60} fill="#9AD08A" opacity={0.6} /><rect x={1260} y={760} width={460} height={60} fill={TAXR} opacity={0.25 + 0.4 * t} />
          <g transform="translate(700 520)"><rect x={-140} y={-200} width={280} height={260} rx={10} fill={ROTH} stroke={INK} strokeWidth={6} /><text y={-90} textAnchor="middle" style={BB(44)} fill="#FFFFFF">ROTH IRA</text><text y={-30} textAnchor="middle" style={BB(30)} fill="#FFFFFF">OPEN</text></g>
          <g transform="translate(1500 520)"><rect x={-140} y={-200} width={280} height={260} rx={10} fill="#E8DCD0" stroke={INK} strokeWidth={6} /><rect x={-140} y={-200} width={280 * t} height={260} rx={10} fill="#8A7A6A" stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(30)} fill={INK}>PHASED OUT</text></g>
          {[['worker', 640], ['investorF', 1500]].map(([w, x], k) => <Cast key={w as string} who={w as string} pose={act(f, [[q.s52, k ? 'shrug' : 'thumbsUp', k ? 'worried' : 'smiling']])} at={P(x as number, FL + 70, 0.5)} f={f} seed={k + 2} />)}
          <Tag x={960} y={100} t="ROTH IRAs ARE FOR PEOPLE BELOW AN INCOME LINE" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.roth, 8)} />
          <Tag x={1500} y={240} t="SINGLE PEOPLE START GETTING PHASED OUT" s={0.45} fill="#FFD0C8" o={on(f, q.single, 8)} />
        </g>
      })()}
      <WGrade id="rts" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s52 - 4} />
    </g>
  )
}

export const RTX_C = [
  makePiece('rtr-flavors', 'Alive redraw, s37–s39: STEP 4 · TRADITIONAL vs ROTH — a pink-striped ice-cream counter with the teal 401(k) and purple IRA boxes while a blue TRAD. cone and an orange ROTH cone rise up, TWO FLAVOURS; NOW | LATER split: a bill drops into a blue TRADITIONAL box past sleeping Zzz scissors (NO TAX NOW), later a retiree receives money as the scissors snip, TAX LATER — WHEN YOU TAKE IT OUT; mirror for ROTH: scissors snip the bill before it drops in (TAX NOW — PAID FIRST), later the retiree cheers over a gift bundle stamped TAX-FREE with confetti', {
    mood: 'light', Component: Flavors, beats: Object.values(KF), sfx: [['s37:roth', 'pop', 0.05], ['s39:taxfree', 'pop', 0.06]] }),
  makePiece('rtr-test', 'Alive redraw, s40–s44: a test bench where Jordan sets a green $1,000 brick on a scale beside a JORDAN\'S TAX RATE dial at 22%, WHICH ONE GIVES YOU MORE? LET\'S TEST IT; two chutes — all $1,000 slides into TRADITIONAL while scissors trim a 22% slice off the Roth brick to $780; YEAR calendar counts to 30 as pages fly, both boxes swell, a board 7% A YEAR × 7.6, EACH ONE ENDS UP ≈ 7.6× BIGGER; a tall blue ≈ $7,612 tower loses a red 22% slab to $5,937 while the orange Roth tower rises from $780 to $5,937, NO TAX LEFT TO PAY', {
    mood: 'light', Component: Test, beats: Object.values(KT), sfx: [['s41:off', 'tick', 0.05], ['s44:left', 'pop', 0.06]] }),
  makePiece('rtr-equal', 'Alive redraw, s45–s50: a perfectly level balance TRADITIONAL $5,937 vs ROTH $5,937 under a green EQUAL stamp; a NOW → LATER timeline where the same 22% ticket lands on the Roth box at NOW and the Traditional box at LATER, NOT A COST OF ONE BOX crossed out, BOTH BOXES PAY IT — JUST AT DIFFERENT TIMES; a playground seesaw under a TAX RATE IN RETIREMENT dial — 12% tips it to TRADITIONAL $6,699 (TRADITIONAL WINS), 32% tips it to ROTH $5,937 vs $5,176 (ROTH WINS); two glowing circles NOW vs LATER each TAX RATE ?, IS YOUR TAX RATE LOWER NOW — OR LATER?', {
    mood: 'light', Component: Equal, beats: Object.values(KE), sfx: [['s45:equal', 'pop', 0.05], ['s48:wins', 'pop', 0.05], ['s49:wins', 'pop', 0.05]] }),
  makePiece('rtr-split', 'Alive redraw, s51–s52: Jordan in the office pours a dashed stream of coins that forks into a blue TRADITIONAL box and an orange ROTH box, MANY WORKPLACE PLANS NOW OFFER BOTH, JORDAN COULD EVEN SPLIT THE MONEY; IN 2026 an income ruler with a red $153,000 line — an open orange ROTH IRA door below it and a door sliding shut PHASED OUT above it, a worker thumbs-up on the left and another shrugging on the right, SINGLE PEOPLE START GETTING PHASED OUT', {
    mood: 'light', Component: Split, beats: Object.values(KS), sfx: [['s51:split', 'pop', 0.05], ['s52:phased', 'tick', 0.05]] }),
]
