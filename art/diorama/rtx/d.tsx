// ============================================================
// RTX part d — Retirement accounts alive redraw, s53–s74.
// rtr-strings (s53–s56): step 5: the tax break comes with strings attached, mostly about timing; take money out before
//   59½ → usually an extra 10% tax unless an exception; Jordan pulls $5,000 early → $500 extra + regular income tax on a
//   traditional; exceptions like disability, or up to $5,000 after birth/adoption of a child.
// rtr-rothrules (s57–s61): Roth growth tax-free: generally 59½ and account at least five years old; but money you put into
//   a Roth IRA yourself can come back out any time without tax or penalty; traditional accounts make you start taking
//   money out at 73, Roth accounts don't while you're alive; some 401k plans let you borrow from your own balance and pay
//   yourself back (rules depend on the plan); why the strings: the government gives a tax break in exchange for keeping
//   the money for later.
// rtr-side (s62–s68): step 6: Jordan's boxes side by side; 401k from work, up to $24,500/yr, only one with a match;
//   IRA you open yourself, up to $7,500/yr, more investments; each can be traditional or Roth — traditional helps more if
//   your rate will be lower later, Roth if higher; the match changes the numbers fastest: $2,760 → $4,140 a year before
//   any growth; 50¢ extra on every dollar on day one; no 401k at all → the IRA is the main box, same choice.
// rtr-end (s69–s74): put it together: a retirement account is a box with tax rules, what's inside is your investments;
//   who gives you the box decides limits and match; traditional or Roth decides when you pay tax; the withdrawal rules are
//   the price of the tax break; that form at work isn't alphabet soup anymore — a choice about who pays the tax and when.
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

// ------------------------------------------------------------ rtr-strings (s53–s56)
const KS = {
  s53: 's53', step: 's53:step', five: 's53:five', tax: 's53:tax', break: 's53:break', strings: 's53:strings', attached: 's53:attached', mostly: 's53:mostly', timing: 's53:timing',
  s54: 's54', take: 's54:take', money: 's54:money', before: 's54:before', age: 's54:age', half: 's54:half', usually: 's54:usually', extra: 's54:extra', percent: 's54:percent', top: 's54:top', unless: 's54:unless', exception: 's54:exception',
  s55: 's55', jordan: 's55:jordan', pulled: 's55:pulled', early: 's55:early', would: 's55:would', extra55: 's55:extra', plus: 's55:plus', regular: 's55:regular', income: 's55:income', traditional: 's55:traditional',
  s56: 's56', n5000: 's56:5000', exceptions: 's56:exceptions', disability: 's56:disability', birth: 's56:birth', adoption: 's56:adoption', child: 's56:child',
}
const Strings: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'gift'], [q.s54 - 4, 'gate'], [q.s55 - 4, 'pull'], [q.s56 - 4, 'except']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'gift' && (() => {
        // # STEP 5: the TAX BREAK is a gift box — strings run from it to a big clock on the wall
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 5 · THE STRINGS</text></Board>
          <g transform={`translate(560 ${FL - 160}) scale(${0.8 + 0.2 * pop(f, q.break)})`}><rect x={-200} y={-160} width={400} height={320} fill="#2A8A4A" stroke={INK} strokeWidth={6} /><rect x={-30} y={-160} width={60} height={320} fill={C.gold} /><rect x={-220} y={-200} width={440} height={60} fill="#3AA85A" stroke={INK} strokeWidth={6} /><text y={60} textAnchor="middle" style={BB(46)} fill="#FFFFFF">TAX BREAK</text></g>
          {[0, 1, 2].map((k) => <path key={k} d={`M${600 + k * 20} ${FL - 360} Q${900 + k * 40} ${200 + k * 60} 1360 ${380 + k * 20}`} stroke={TAXR} strokeWidth={6} fill="none" strokeDasharray="1200" strokeDashoffset={1200 - 1200 * on(f, q.strings + k * 4, 20)} />)}
          <g transform="translate(1400 420)"><circle r={200} fill="#FFFFFF" stroke={INK} strokeWidth={10} />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 -180 V-160`} stroke={INK} strokeWidth={6} transform={`rotate(${k * 30})`} />)}<path d={`M0 0 L0 -120`} stroke={INK} strokeWidth={10} transform={`rotate(${f * 2})`} /><path d={`M0 0 L0 -80`} stroke={INK} strokeWidth={14} transform={`rotate(${f / 6})`} /><circle r={16} fill={TAXR} /></g>
          <Tag x={1400} y={700} t="MOSTLY ABOUT TIMING" s={0.7} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.timing, 8)} />
        </g>
      })()}
      {shot === 'gate' && (() => {
        // # a road with a gate at the AGE 59½ milestone; before it, a toll booth charges +10% unless an EXCEPTION pass
        return <g>
          <Grad id="rtst-g" top="#BFE4F4" bottom="#F4FAEA" />
          <rect x={0} y={700} width={W} height={380} fill="#B8D890" />
          <path d="M0 820 H1920" stroke="#8A8A96" strokeWidth={120} /><path d="M0 820 H1920" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="40 30" />
          <g transform="translate(1300 820)"><rect x={-10} y={-360} width={20} height={300} fill="#6A4424" /><rect x={-120} y={-420} width={240} height={90} rx={10} fill="#3A8A4A" stroke={INK} strokeWidth={4} /><text y={-360} textAnchor="middle" style={BB(56)} fill="#FFFFFF">AGE 59½</text></g>
          <g transform="translate(760 820)"><rect x={-80} y={-260} width={160} height={200} fill="#F4E0C8" stroke={INK} strokeWidth={5} /><path d="M80 -120 L400 -120" stroke={TAXR} strokeWidth={16} transform={`rotate(${-70 * on(f, q.exception, 14)} 80 -120)`} /><Tag x={0} y={-320} t="+10% EXTRA TAX" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.extra, 8)} /></g>
          <Mini x={lerp(200, 680, span(f, q.s54, q.extra))} y={790} s={4} c={C.blue} bob={f} />
          <g transform={`translate(560 360) rotate(-6) scale(${pop(f, q.exception)})`}><rect x={-170} y={-50} width={340} height={100} rx={12} fill="#FFFFFF" stroke="#2A8A4A" strokeWidth={8} /><text y={18} textAnchor="middle" style={BB(44)} fill="#2A8A4A">EXCEPTION?</text></g>
          <Tag x={960} y={100} t="TAKE IT OUT BEFORE 59½ → USUALLY AN EXTRA 10% TAX" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.before, 8)} />
        </g>
      })()}
      {shot === 'pull' && (() => {
        // # Jordan yanks $5,000 out of the blue box; two bites fly off: $500 (10% extra) and a REGULAR INCOME TAX slice
        const p = on(f, q.pulled, 16)
        return <g>
          <Office id="rtst-p" FL={FL} f={f} />
          <RBox x={560} y={FL - 10} s={1.1} label="TRADITIONAL" col={TRAD} />
          <Cast who="worker" pose={act(f, [[q.s55, 'pull', 'neutral'], [q.would, 'shock', 'worried'], [q.plus, 'facepalm', 'worried']])} at={P(1000, FL + 70, 0.82)} f={f} seed={2} />
          <g transform={`translate(${lerp(560, 1300, p)} ${lerp(760, 460, p)})`}><rect x={-160} y={-70} width={320} height={140} rx={10} fill="#9AD08A" stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(60)} fill={INK}>$5,000</text></g>
          <g transform={`translate(${1300 + 260 * on(f, q.extra55, 14)} ${460 - 200 * on(f, q.extra55, 14)})`} opacity={on(f, q.would, 6)}><rect x={-90} y={-46} width={180} height={92} rx={10} fill="#E0A098" stroke={TAXR} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={TAXR}>−$500</text></g>
          <g transform={`translate(${1300 + 300 * on(f, q.regular, 14)} ${460 + 200 * on(f, q.regular, 14)})`} opacity={on(f, q.plus, 6)}><rect x={-150} y={-46} width={300} height={92} rx={10} fill="#E0A098" stroke={TAXR} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(32)} fill={TAXR}>+ INCOME TAX</text></g>
          <Tag x={960} y={120} t="JORDAN PULLS OUT $5,000 EARLY" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.pulled, 8)} />
        </g>
      })()}
      {shot === 'except' && (() => {
        // # three exception passes slide out: DISABILITY · UP TO $5,000 AFTER A BIRTH · OR ADOPTION — with a baby stroller
        const cards = [['DISABILITY', q.disability, '#9AC8E8'], ['UP TO $5,000 AFTER A BIRTH', q.birth, '#F4C0D0'], ['…OR AN ADOPTION', q.adoption, '#C8E8B0']] as [string, number, string][]
        return <g>
          <Grad id="rtst-e" top="#FFF0E0" bottom="#FFF8F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8C0A0" />
          {cards.map(([t, at, col], k) => <g key={t} transform={`translate(${lerp(-400, 400 + k * 560, 0.3 + 0.7 * on(f, at, 14))} 480) rotate(${-4 + k * 4})`}><rect x={-240} y={-160} width={480} height={320} rx={20} fill={col} stroke={INK} strokeWidth={6} /><rect x={-240} y={-160} width={480} height={60} rx={20} fill="#2A8A4A" /><text y={-118} textAnchor="middle" style={BB(32)} fill="#FFFFFF">EXCEPTION PASS</text><text y={40} textAnchor="middle" style={BB(t.length > 16 ? 34 : 48)} fill={INK}>{t}</text></g>)}
          <g transform="translate(1600 900)" opacity={on(f, q.child, 8)}><rect x={-80} y={-120} width={160} height={80} rx={30} fill="#F4C0D0" stroke={INK} strokeWidth={5} /><path d="M-80 -120 Q-80 -200 0 -200 V-120" fill="#E890A8" stroke={INK} strokeWidth={5} /><circle cx={-50} cy={-20} r={22} fill={INK} /><circle cx={50} cy={-20} r={22} fill={INK} /></g>
          <Tag x={960} y={100} t="THERE ARE EXCEPTIONS" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.exceptions, 8)} />
        </g>
      })()}
      <WGrade id="rtst" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s54 - 4} /><Flash f={f} at={q.s55 - 4} /><Flash f={f} at={q.s56 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-rothrules (s57–s61)
const KR = {
  s57: 's57', roth: 's57:roth', own: 's57:own', rule: 's57:rule', growth: 's57:growth', taxfree: 's57:taxfree', generally: 's57:generally', half: 's57:half', account: 's57:account', least: 's57:least', five: 's57:five', years: 's57:years', old: 's57:old',
  s58: 's58', money: 's58:money', put: 's58:put', roth58: 's58:roth', yourself: 's58:yourself', back: 's58:back', any: 's58:any', time: 's58:time', without: 's58:without', penalty: 's58:penalty',
  s59: 's59', other: 's59:other', end: 's59:end', traditional: 's59:traditional', start: 's59:start', taking: 's59:taking', roth59: 's59:roth', dont: "s59:don't", long: 's59:long', alive: 's59:alive',
  s60: 's60', plans: 's60:plans', borrow: 's60:borrow', balance: 's60:balance', pay: 's60:pay', back60: 's60:back', rules: 's60:rules', depend: 's60:depend', plan: 's60:plan',
  s61: 's61', why: 's61:why', strings: 's61:strings', government: 's61:government', giving: 's61:giving', break: 's61:break', exchange: 's61:exchange', keeping: 's61:keeping', later: 's61:later',
}
const RothRules: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'two'], [q.s58 - 4, 'back'], [q.s59 - 4, 'rmd'], [q.s60 - 4, 'loan'], [q.s61 - 4, 'deal']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'two' && (() => {
        // # the orange Roth box with two locks: AGE 59½ and a 5-candle birthday cake (ACCOUNT ≥ 5 YEARS OLD)
        const cake = on(f, q.five, 12)
        return <g>
          <rect width={W} height={H} fill="#FDF2E6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#DCC4A8" />
          <RBox x={960} y={FL - 10} s={1.5} label="ROTH · GROWTH" col={ROTH} />
          <g transform={`translate(620 380) scale(${0.6 + 0.4 * on(f, q.half, 10)})`}><path d="M-50 -30 V-70 A50 50 0 0 1 50 -70 V-30" stroke="#8A8A96" strokeWidth={16} fill="none" /><rect x={-80} y={-40} width={160} height={130} rx={14} fill={C.gold} stroke={INK} strokeWidth={5} /><text y={50} textAnchor="middle" style={BB(44)} fill={INK}>59½</text></g>
          <g transform={`translate(1300 420) scale(${0.6 + 0.4 * cake})`} opacity={0.35 + 0.65 * cake}><rect x={-140} y={-40} width={280} height={120} rx={10} fill="#F4C0D0" stroke={INK} strokeWidth={5} /><rect x={-140} y={-40} width={280} height={30} fill="#FFFFFF" />{Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${-100 + k * 50} -40)`}><rect x={-6} y={-60} width={12} height={60} fill="#7AC8E8" /><path d={`M0 -64 q-10 -20 0 -34 q10 14 0 34`} fill="#FFB020" transform={`scale(1 ${0.9 + 0.1 * Math.sin(f / 3 + k)})`} /></g>)}<text y={140} textAnchor="middle" style={BB(36)} fill={INK}>≥ 5 YEARS OLD</text></g>
          <Tag x={960} y={100} t="ROTH'S OWN RULE FOR TAX-FREE GROWTH" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.rule, 8)} />
        </g>
      })()}
      {shot === 'back' && (() => {
        // # Jordan opens a Roth IRA side door and takes out exactly what they put in — a NO TAX · NO PENALTY green door sign
        return <g>
          <Grad id="rtr-b" top="#FFE4C8" bottom="#FFF8EE" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#DCC4A8" />
          <RBox x={760} y={FL - 10} s={1.5} label="ROTH IRA" col={ROTH}>{Array.from({ length: 6 }, (_, k) => <CoinStack key={k} x={-150 + k * 60} y={-20} n={4} s={0.5} />)}</RBox>
          <g transform="translate(1080 760)"><rect x={-60} y={-120} width={120} height={160} rx={8} fill="#2A8A4A" stroke={INK} strokeWidth={5} transform={`rotate(${-30 * on(f, q.back, 10)})`} /></g>
          <Cast who="worker" pose={act(f, [[q.s58, 'reachDown', 'neutral'], [q.back, 'receive', 'smiling'], [q.time, 'thumbsUp', 'smiling']])} at={P(1400, FL + 70, 0.82)} f={f} seed={2} />
          <g transform={`translate(${lerp(1080, 1300, on(f, q.back, 16))} 700)`} opacity={on(f, q.back, 6)}><CoinStack x={0} y={0} n={5} s={0.9} /><Tag x={0} y={-160} t="WHAT JORDAN PUT IN" s={0.45} fill={C.paper} /></g>
          <Board x={1400} y={260} w={600} h={180} c="#16504A"><text x={0} y={-20} textAnchor="middle" style={BB(40)} fill="#BFF4E8">ANY TIME</text><text x={0} y={50} textAnchor="middle" style={BB(40)} fill={C.gold}>NO TAX · NO PENALTY</text></Board>
        </g>
      })()}
      {shot === 'rmd' && (() => {
        // # at 73 an alarm rings on the blue Traditional box — coins forced out; the orange Roth box sleeps peacefully
        return <g>
          <rect width={W} height={H} fill="#F2F4F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0C4D0" />
          <Calendar x={960} y={220} top="AGE" big="73" c={C.red} s={1} />
          <g transform={`translate(${520 + Math.sin(f * 1.4) * 6 * on(f, q.start, 8)} 0)`}><RBox x={0} y={FL - 10} s={1.2} label="TRADITIONAL" col={TRAD} /><g transform={`translate(0 ${FL - 340})`}><circle r={60} fill={C.gold} stroke={INK} strokeWidth={5} /><path d="M-60 -50 L-90 -80 M60 -50 L90 -80" stroke={INK} strokeWidth={8} /></g></g>
          {Array.from({ length: 5 }, (_, k) => { const u = ((f / 30) + k / 5) % 1; return <Coin key={k} x={680 + u * 200} y={FL - 200 + u * 150} s={0.6} o={on(f, q.taking, 8) * (1 - u)} /> })}
          <Tag x={520} y={420} t="MUST START TAKING MONEY OUT" s={0.55} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.start, 8)} />
          <g transform="translate(1400 0)"><RBox x={0} y={FL - 10} s={1.2} label="ROTH" col={ROTH} /><text x={120} y={FL - 320 - (f % 40)} style={BB(56)} fill={INK} opacity={on(f, q.roth59, 8)}>Zzz</text></g>
          <Tag x={1400} y={420} t="ROTH: NOT WHILE YOU'RE ALIVE" s={0.55} fill="#D8F4D0" o={on(f, q.dont, 8)} />
        </g>
      })()}
      {shot === 'loan' && (() => {
        // # Jordan borrows a stack from their own 401(k) and repays it in small coins on a looping arrow; a RULES DEPEND ON THE PLAN booklet
        return <g>
          <Office id="rtr-l" FL={FL} f={f} />
          <RBox x={560} y={FL - 10} s={1.1} label="401(k)" />
          <path d="M760 700 Q1000 500 1240 700" stroke="#2A8A4A" strokeWidth={14} fill="none" opacity={on(f, q.borrow, 8)} /><path d="M1240 760 Q1000 960 760 760" stroke={C.gold} strokeWidth={14} fill="none" strokeDasharray="20 14" strokeDashoffset={f * 3} opacity={on(f, q.pay, 8)} />
          <Cast who="worker" pose={act(f, [[q.s60, 'idle', 'neutral'], [q.borrow, 'carryHeavy', 'neutral'], [q.pay, 'offer', 'smiling']])} at={P(1400, FL + 70, 0.82)} f={f} seed={2} />
          <g transform="translate(1700 380)" opacity={0.35 + 0.65 * on(f, q.rules, 8)}><rect x={-140} y={-170} width={280} height={340} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-110} textAnchor="middle" style={BB(32)} fill={INK}>PLAN RULES</text>{[0, 1, 2, 3].map((k) => <path key={k} d={`M-100 ${-50 + k * 50} H100`} stroke="#C8CCD4" strokeWidth={8} />)}</g>
          <Tag x={960} y={100} t="SOME 401(k)s LET YOU BORROW FROM YOURSELF" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.borrow, 8)} />
        </g>
      })()}
      {shot === 'deal' && (() => {
        // # handshake: the government (Capitol-style building) hands over a TAX BREAK; you hand over a box marked FOR LATER
        return <g>
          <Grad id="rtr-d" top="#D8E8F8" bottom="#F8FAFC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8A8" />
          <g transform={`translate(420 ${FL})`}><path d="M-240 -360 L0 -480 L240 -360 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} /><rect x={-220} y={-360} width={440} height={360} fill="#F4EEE4" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={-180 + k * 80} y={-330} width={36} height={300} fill="#D8D0C0" />)}<text y={-400} textAnchor="middle" style={BB(32)} fill={INK}>GOVERNMENT</text></g>
          <g transform={`translate(${lerp(640, 900, on(f, q.giving, 16))} 560)`}><rect x={-120} y={-80} width={240} height={160} fill="#2A8A4A" stroke={INK} strokeWidth={5} /><rect x={-20} y={-80} width={40} height={160} fill={C.gold} /><text y={14} textAnchor="middle" style={BB(30)} fill="#FFFFFF">TAX BREAK</text></g>
          <Cast who="hero" pose={act(f, [[q.s61, 'think', 'neutral'], [q.exchange, 'handshake', 'smiling']])} at={P(1300, FL + 70, 0.82)} f={f} />
          <RBox x={1600} y={FL - 10} s={0.7} label="FOR LATER" />
          <Tag x={960} y={100} t="WHY ALL THE STRINGS? A TAX BREAK — IN EXCHANGE FOR KEEPING IT FOR LATER" s={0.45} fill={C.paper} o={0.4 + 0.6 * on(f, q.why, 8)} />
        </g>
      })()}
      <WGrade id="rtrr" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s58 - 4} /><Flash f={f} at={q.s59 - 4} /><Flash f={f} at={q.s60 - 4} /><Flash f={f} at={q.s61 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-side (s62–s68)
const KD = {
  s62: 's62', step: 's62:step', six: 's62:six', jordans: "s62:jordan's", boxes: 's62:boxes', side: 's62:side',
  s63: 's63', n24500: 's63:24500', comes: 's63:comes', work: 's63:work', holds: 's63:holds', year: 's63:year', only: 's63:only', match: 's63:match',
  s64: 's64', n7500: 's64:7500', year64: 's64:year', ira: 's64:ira', open: 's64:open', yourself: 's64:yourself', holds64: 's64:holds', usually: 's64:usually', more: 's64:more', investments: 's64:investments', choose: 's64:choose',
  s65: 's65', if65: 's65:if', rate65: 's65:rate', will65: 's65:will', each: 's65:each', box: 's65:box', traditional: 's65:traditional', roth: 's65:roth', helps: 's65:helps', lower: 's65:lower', higher: 's65:higher',
  s66: 's66', n2760: 's66:2760', n4140: 's66:4140', dollars66b: 's66:dollars#2', dollars66: 's66:dollars', year66: 's66:year', before66: 's66:before', match66: 's66:match', piece: 's66:piece', changes: 's66:changes', numbers: 's66:numbers', fastest: 's66:fastest', becomes: 's66:becomes', growth: 's66:growth',
  s67: 's67', cents: 's67:cents', extra: 's67:extra', every: 's67:every', dollar: 's67:dollar', very: 's67:very', first: 's67:first', day: 's67:day',
  s68: 's68', job: 's68:job', had: 's68:had', ira68: 's68:ira', main: 's68:main', box68: 's68:box', same: 's68:same', choice: 's68:choice',
}
const Side: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KD)
  const shot = cut(f, [[0, 'two'], [q.s65 - 4, 'flavor'], [q.s66 - 4, 'boost'], [q.s68 - 4, 'noplan']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'two' && (() => {
        // # STEP 6: two spec cards side by side: 401(k) (FROM WORK · $24,500 · MATCH ✓) and IRA (OPEN YOURSELF · $7,500 · MORE CHOICES)
        const rows = [['FROM WORK', 'OPEN IT YOURSELF', q.work, q.yourself], ['UP TO $24,500 / YR', 'UP TO $7,500 / YR', q.holds, q.holds64], ['✓ CAN HAVE A MATCH', 'MORE INVESTMENTS', q.match, q.investments]] as [string, string, number, number][]
        return <g>
          <rect width={W} height={H} fill="#F2F6F4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D4CC" />
          <Board x={960} y={80} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 6 · SIDE BY SIDE</text></Board>
          {[[540, '401(k)', BOX], [1380, 'IRA', '#9A78C8']].map(([x, t, col], k) => <g key={t as string} transform={`translate(${x} 560)`}><rect x={-360} y={-370} width={720} height={720} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-360} y={-370} width={720} height={110} rx={24} fill={col as string} /><text y={-296} textAnchor="middle" style={BB(64)} fill="#FFFFFF">{t as string}</text>
            {rows.map((r, j) => <g key={j} transform={`translate(0 ${-160 + j * 160})`} opacity={0.3 + 0.7 * on(f, k ? r[3] : r[2], 8)}><rect x={-310} y={-56} width={620} height={112} rx={14} fill={k ? '#F4EEFA' : '#E0F4EE'} /><text y={16} textAnchor="middle" style={BB(42)} fill={j === 2 && !k ? '#2A8A4A' : INK}>{k ? r[1] : r[0]}</text></g>)}</g>)}
        </g>
      })()}
      {shot === 'flavor' && (() => {
        // # each box gets two flavour flags; a rate arrow: LOWER LATER → TRADITIONAL glows, HIGHER LATER → ROTH glows
        const hi = on(f, q.higher, 12)
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <RBox x={560} y={FL - 10} s={1} label="401(k)" /><RBox x={1360} y={FL - 10} s={1} label="IRA" col="#9A78C8" />
          {[560, 1360].map((x) => <g key={x}>{[[TRAD, 'TRAD.', -110], [ROTH, 'ROTH', 110]].map(([col, t, dx], k) => <g key={t as string} transform={`translate(${x + (dx as number)} ${FL - 330})`}><rect x={-6} y={0} width={12} height={130} fill="#6A4424" /><path d="M6 0 H150 L120 40 L150 80 H6 Z" fill={col as string} stroke={INK} strokeWidth={4} opacity={k ? 0.4 + 0.6 * hi : 1 - 0.6 * hi} /><text x={70} y={52} textAnchor="middle" style={BB(28)} fill="#FFFFFF">{t as string}</text></g>)}</g>)}
          <g transform="translate(960 300)"><rect x={-380} y={-90} width={760} height={180} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>YOUR TAX RATE LATER WILL BE…</text><text y={50} textAnchor="middle" style={BB(50)} fill={hi > 0.5 ? ROTH : TRAD}>{hi > 0.5 ? 'HIGHER → ROTH HELPS MORE' : 'LOWER → TRADITIONAL HELPS MORE'}</text></g>
          <Tag x={960} y={90} t="EACH BOX CAN BE TRADITIONAL OR ROTH" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.each, 8)} />
        </g>
      })()}
      {shot === 'boost' && (() => {
        // # rocket: $2,760 block gets a gold booster → $4,140 a year before any growth; then "50¢ ON EVERY $1 — DAY ONE" with a coin pair
        const s67 = f >= q.s67
        const v = Math.round(lerp(2760, 4140, on(f, q.becomes, 20)))
        return <g>
          <Grad id="rtd-b" top="#1E2A40" bottom="#3A4A6A" />
          {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 137) % 1920} cy={(k * 71) % 700} r={3} fill="#FFFFFF" opacity={0.5} />)}
          <g transform={`translate(700 ${lerp(760, 560, on(f, q.becomes, 20))})`}><rect x={-140} y={-220} width={280} height={300} rx={20} fill="#9AD08A" stroke={INK} strokeWidth={6} /><path d="M-140 -220 L0 -360 L140 -220 Z" fill={TAXR} stroke={INK} strokeWidth={6} /><rect x={-140} y={80} width={280} height={120} fill={C.gold} stroke={INK} strokeWidth={6} opacity={0.35 + 0.65 * on(f, q.match66, 8)} /><text y={160} textAnchor="middle" style={BB(32)} fill={INK}>MATCH</text><text y={-60} textAnchor="middle" style={BB(56)} fill={INK}>${v.toLocaleString('en-US')}</text>{[0, 1, 2].map((k) => <path key={k} d={`M${-80 + k * 80} 210 q${10 * Math.sin(f / 2 + k)} 60 0 ${100 + 30 * Math.sin(f / 3 + k)}`} stroke="#FFB020" strokeWidth={30} strokeLinecap="round" opacity={on(f, q.fastest, 8)} />)}</g>
          <Board x={1360} y={300} w={640} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#9AF0E0">JORDAN'S $2,760 BECOMES</text><text x={0} y={60} textAnchor="middle" style={BB(76)} fill={C.gold}>${v.toLocaleString('en-US')} / YR</text></Board>
          <Tag x={1360} y={480} t="BEFORE ANY GROWTH" s={0.55} fill={C.paper} o={on(f, q.growth, 8)} />
          {s67 && <g transform={`translate(1360 760) scale(${pop(f, q.s67)})`}><Coin x={-60} y={0} s={1.5} /><Coin x={60} y={-20} s={1} c="#9AD0F0" /><Tag x={0} y={140} t="+50¢ ON EVERY $1 — ON DAY ONE" s={0.55} fill="#FFE8A8" /></g>}
          <Tag x={700} y={100} t="THE MATCH CHANGES THE NUMBERS FASTEST" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.match66, 8)} />
        </g>
      })()}
      {shot === 'noplan' && (() => {
        // # a café job with NO 401(k): the IRA box moves to center stage under a spotlight, flavour flags TRAD/ROTH on it
        return <g>
          <Grad id="rtd-n" top="#FFE8D0" bottom="#FFF8F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <g transform={`translate(360 ${FL})`}><rect x={-200} y={-420} width={400} height={420} fill="#E89A6A" stroke={INK} strokeWidth={6} /><rect x={-120} y={-200} width={240} height={200} fill="#2A3444" /><rect x={-220} y={-470} width={440} height={60} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-428} textAnchor="middle" style={BB(36)} fill={INK}>JORDAN'S JOB</text><g transform="translate(0 -320) rotate(-8)"><rect x={-120} y={-30} width={240} height={60} rx={8} fill="#FFFFFF" stroke={TAXR} strokeWidth={5} /><text y={12} textAnchor="middle" style={BB(32)} fill={TAXR}>NO 401(k)</text></g></g>
          <path d="M1100 0 L860 940 H1460 Z" fill="#FFF4C8" opacity={0.3 * on(f, q.main, 8)} />
          <RBox x={1160} y={FL - 10} s={lerp(0.8, 1.3, on(f, q.main, 16))} label="IRA = MAIN BOX" col="#9A78C8" />
          {[[TRAD, 'TRAD.', 1000], [ROTH, 'ROTH', 1320]].map(([col, t, x]) => <g key={t as string} transform={`translate(${x} ${FL - 400})`} opacity={0.35 + 0.65 * on(f, q.choice, 8)}><rect x={-80} y={-36} width={160} height={72} rx={10} fill={col as string} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(32)} fill="#FFFFFF">{t as string}</text></g>)}
          <Cast who="worker" pose={act(f, [[q.s68, 'think', 'neutral'], [q.main, 'present', 'smiling']])} at={P(1640, FL + 70, 0.78)} f={f} seed={2} />
          <Tag x={1160} y={110} t="SAME TRADITIONAL OR ROTH CHOICE" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.same, 8)} />
        </g>
      })()}
      <WGrade id="rtd" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s65 - 4} /><Flash f={f} at={q.s66 - 4} /><Flash f={f} at={q.s68 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-end (s69–s74)
const KN = {
  s69: 's69', put: 's69:put', together: 's69:together',
  s70: 's70', retirement: 's70:retirement', box: 's70:box', tax: 's70:tax', rules: 's70:rules', inside: 's70:inside', investments: 's70:investments', only: 's70:only', changes: 's70:changes',
  s71: 's71', who: 's71:who', gives: 's71:gives', decides: 's71:decides', limits: 's71:limits', match: 's71:match',
  s72: 's72', traditional: 's72:traditional', roth: 's72:roth', decides72: 's72:decides', when: 's72:when', pay: 's72:pay', now: 's72:now', later: 's72:later',
  s73: 's73', rules73: 's73:rules', taking: 's73:taking', money: 's73:money', price: 's73:price', break: 's73:break',
  s74: 's74', form: 's74:form', work: 's74:work', isnt: "s74:isn't", alphabet: 's74:alphabet', soup: 's74:soup', anymore: 's74:anymore', choice: 's74:choice', pays: 's74:pays', tax74: 's74:tax', when74: 's74:when',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'build'], [q.s74 - 4, 'form']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'build' && (() => {
        // # the whole machine assembles piece by piece: BOX + investments inside; WHO GIVES IT → limits & match; TRAD/ROTH dial → now/later;
        //   a padlock → RULES = PRICE OF THE TAX BREAK
        const parts = [['A BOX WITH TAX RULES — YOUR INVESTMENTS INSIDE', q.s70, 960, 560], ['WHO GIVES IT → LIMITS + MATCH', q.s71, 400, 300], ['TRADITIONAL OR ROTH → WHEN YOU PAY TAX', q.s72, 1520, 300], ['RULES = THE PRICE OF THE TAX BREAK', q.s73, 960, 880]] as [string, number, number, number][]
        return <g>
          <rect width={W} height={H} fill="#1E2A30" />
          {Array.from({ length: 12 }, (_, k) => <circle key={k} cx={(k * 173) % 1920} cy={(k * 97) % 1080} r={60} fill="#2A3A44" />)}
          <g transform="translate(960 640)"><RBox x={0} y={0} s={1.2} open={0}>{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-170 + k * 44} y={-50} width={36} height={40} rx={4} fill={k % 2 ? '#3A6EC8' : '#2A8A4A'} />)}</RBox></g>
          {parts.map(([t, at, x, y], k) => <g key={t} opacity={0.3 + 0.7 * on(f, at, 10)}>{k > 0 && <path d={`M${x} ${y + (k === 3 ? -50 : 50)} L960 ${k === 3 ? 680 : 470}`} stroke={C.gold} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-f * 2} />}<Tag x={x} y={k === 0 ? 260 : y} t={t} s={0.5} fill={['#E0F4EE', '#F4EEFA', '#FFF4C8', '#FFD0C8'][k]} /></g>)}
          <g transform="translate(400 420)" opacity={0.3 + 0.7 * on(f, q.s71, 10)}><Cast who="owner" pose={act(f, [[q.s71, 'offer', 'smiling']])} at={P(0, 420, 0.45)} f={f} seed={5} /></g>
          <g transform="translate(1520 470)" opacity={0.3 + 0.7 * on(f, q.s72, 10)}><circle r={90} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M0 0 L0 -70" stroke={TAXR} strokeWidth={10} transform={`rotate(${Math.sin(f / 15) * 60})`} /><text x={-130} y={12} textAnchor="middle" style={BB(30)} fill="#FFFFFF">NOW</text><text x={140} y={12} textAnchor="middle" style={BB(30)} fill="#FFFFFF">LATER</text></g>
          <Tag x={960} y={80} t="PUT IT ALL TOGETHER" s={0.75} fill={C.gold} o={0.4 + 0.6 * on(f, q.together, 8)} />
        </g>
      })()}
      {shot === 'form' && (() => {
        // # finale back at the desk: you fill in the form confidently; alphabet letters fall away, the form reads WHO PAYS THE TAX — AND WHEN?
        const t = on(f, q.choice, 16)
        return <g>
          <Office id="rtn-f" FL={FL} f={f} />
          <rect x={300} y={700} width={1000} height={40} fill="#8A5A34" stroke={INK} strokeWidth={5} /><rect x={340} y={740} width={30} height={200} fill="#6A4424" /><rect x={1230} y={740} width={30} height={200} fill="#6A4424" />
          {['4', '0', '1', 'K', 'I', 'R', 'A', 'R', 'O', 'T', 'H'].map((l, k) => <text key={k} x={560 + k * 70} y={360 + on(f, q.isnt, 30) * (400 + k * 30)} textAnchor="middle" style={BB(70)} fill="#F0B460" stroke={INK} strokeWidth={2} opacity={1 - on(f, q.anymore, 20)} transform={`rotate(${on(f, q.isnt, 30) * (k % 2 ? 40 : -40)} ${560 + k * 70} 360)`}>{l}</text>)}
          <g transform={`translate(800 430) rotate(-3) scale(${0.8 + 0.2 * t})`} opacity={0.3 + 0.7 * t}><rect x={-300} y={-200} width={600} height={400} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-300} y={-200} width={600} height={70} fill={BOX} /><text y={-152} textAnchor="middle" style={BB(36)} fill="#FFFFFF">YOUR CHOICE</text><text y={-20} textAnchor="middle" style={BB(50)} fill={INK}>WHO PAYS THE TAX?</text><text y={80} textAnchor="middle" style={BB(50)} fill={INK}>AND WHEN?</text><path d="M-200 150 L-150 180 L-80 120" stroke="#2A8A4A" strokeWidth={12} fill="none" opacity={on(f, q.when74, 8)} /></g>
          <Cast who="hero" pose={act(f, [[q.s74, 'read', 'neutral'], [q.choice, 'confident', 'smiling'], [q.when74, 'thumbsUp', 'smiling']])} at={P(1480, FL + 70, 0.85)} f={f} />
          <Sparkle x={1100} y={260} s={1} o={on(f, q.when74, 8)} c={C.gold} />
        </g>
      })()}
      <WGrade id="rtn" tint="#FFB86B" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s74 - 4} />
    </g>
  )
}

export const RTX_D = [
  makePiece('rtr-strings', 'Alive redraw, s53–s56: STEP 5 · THE STRINGS — a green TAX BREAK gift box with red strings drawing out to a big wall clock, MOSTLY ABOUT TIMING; a road with an AGE 59½ signpost and a toll booth +10% EXTRA TAX whose barrier lifts for an EXCEPTION? pass; Jordan yanks $5,000 out of a blue TRADITIONAL box and two red bites fly off −$500 and + INCOME TAX as Jordan facepalms; three EXCEPTION PASS cards slide in DISABILITY · UP TO $5,000 AFTER A BIRTH · …OR AN ADOPTION beside a pink baby stroller', {
    mood: 'light', Component: Strings, beats: Object.values(KS), sfx: [['s54:extra', 'tick', 0.05], ['s55:would', 'pop', 0.05]] }),
  makePiece('rtr-rothrules', 'Alive redraw, s57–s61: an orange ROTH · GROWTH box locked with a 59½ padlock and a five-candle birthday cake ≥ 5 YEARS OLD; Jordan opens a green side door in the ROTH IRA and takes out WHAT JORDAN PUT IN, ANY TIME · NO TAX · NO PENALTY; AGE 73 — the blue Traditional box rattles under an alarm and spits coins, MUST START TAKING MONEY OUT, while the Roth box sleeps Zzz, ROTH: NOT WHILE YOU\'RE ALIVE; Jordan borrows a heavy stack from their 401(k) and pays it back along a gold looping arrow beside a PLAN RULES booklet; a GOVERNMENT building hands over a TAX BREAK gift as you shake on it and hand back a box FOR LATER', {
    mood: 'light', Component: RothRules, beats: Object.values(KR), sfx: [['s58:back', 'pop', 0.05], ['s59:start', 'tick', 0.05]] }),
  makePiece('rtr-side', 'Alive redraw, s62–s68: STEP 6 · SIDE BY SIDE — two spec cards 401(k) (FROM WORK · UP TO $24,500 / YR · ✓ CAN HAVE A MATCH) and IRA (OPEN IT YOURSELF · UP TO $7,500 / YR · MORE INVESTMENTS); both boxes sprout blue TRAD. and orange ROTH flags as a panel flips LOWER → TRADITIONAL HELPS MORE to HIGHER → ROTH HELPS MORE; a night-sky rocket made of Jordan\'s $2,760 block fires a gold MATCH booster to $4,140 / YR, BEFORE ANY GROWTH, then +50¢ ON EVERY $1 — ON DAY ONE coins; a café JORDAN\'S JOB stamped NO 401(k) while a spotlit purple IRA = MAIN BOX grows with TRAD./ROTH tags, SAME TRADITIONAL OR ROTH CHOICE', {
    mood: 'light', Component: Side, beats: Object.values(KD), sfx: [['s66:becomes', 'pop', 0.06], ['s68:main', 'pop', 0.05]] }),
  makePiece('rtr-end', 'Alive redraw, s69–s74: PUT IT ALL TOGETHER — on a dark board the teal box with investment tiles inside links by gold dashed lines to WHO GIVES IT → LIMITS + MATCH (the boss), TRADITIONAL OR ROTH → WHEN YOU PAY TAX (a NOW/LATER dial) and RULES = THE PRICE OF THE TAX BREAK; back at the office desk the alphabet-soup letters 4 0 1 K I R A R O T H tumble away as a clean YOUR CHOICE form reads WHO PAYS THE TAX? AND WHEN? with a green tick and you give a confident thumbs-up', {
    mood: 'light', Component: End, beats: Object.values(KN), sfx: [['s73:price', 'pop', 0.05], ['s74:when', 'pop', 0.06]] }),
]
