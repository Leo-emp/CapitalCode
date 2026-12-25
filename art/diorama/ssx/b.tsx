// ============================================================
// SSX part b — Social Security alive redraw, s19–s34.
// ssr-ida (s19–s22): from the very start: first monthly check January 1940 → Ida May Fuller, $22.54; she paid in ~3 years,
//   lived to 100, collected ~$22,889; her checks were paid by the workers after her; not a savings account — a promise
//   between generations: today's workers pay today's retirees; Rosa's checks will be paid by those after her.
// ssr-trust (s23–s25): for decades more came in than went out; the extra was lent to the government, saved in trust
//   funds; end of 2025: ~$2.56 trillion; not cash in a vault — special government bonds the Treasury pays back.
// ssr-gap (s26–s29): 2025: paid out $1,609.5B, took in $1,449.3B → ~$160B gap paid from the trust funds; why: fewer
//   workers per retiree: 2025 ~2.6 → 2075 ~1.9.
// ssr-formula (s30–s34): step 3: what will Rosa get back? takes her 35 highest-earning years, adjusts each for wage
//   growth → average monthly income; keep it simple: $52,000/yr ≈ $4,333/month; a formula with three slices.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Confetti, Burst,
  Calendar, Board, Lamp, Window, Phone, Laptop, Plant, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, Stub, Hall, Street, SSB, SSB2, RED, GRN } from './a'

// # sepia filter look for the 1940 shots
const Sepia: React.FC<{ id: string }> = ({ id }) => (
  <g><rect width={W} height={H} fill="#E8D8B8" /><rect width={W} height={H} fill="#7A5A2A" opacity={0.06} />{Array.from({ length: 18 }, (_, k) => <path key={k} d={`M${(k * 113) % 1920} 0 V1080`} stroke="#A88A5A" strokeWidth={1} opacity={0.15} />)}</g>
)

// ------------------------------------------------------------ ssr-ida (s19–s22)
const KI = {
  s19: 's19', worked: 's19:worked', start: 's19:start', first: 's19:first', monthly: 's19:monthly', check: 's19:check', january: 's19:january', went: 's19:went', ida: 's19:ida', may: 's19:may', fuller: 's19:fuller', cents: 's19:cents',
  s20: 's20', n22889: 's20:22889', paid: 's20:paid', only: 's20:only', three: 's20:three', years: 's20:years', lived: 's20:lived', collected: 's20:collected', dollars: 's20:dollars',
  s21: 's21', checks: 's21:checks', paid21: 's21:paid', workers: 's21:workers', came: 's21:came', after: 's21:after', exactly: 's21:exactly', today: 's21:today',
  s22: 's22', savings: 's22:savings', account: 's22:account', promise: 's22:promise', generations: 's22:generations', todays: "s22:today's", workers22: 's22:workers', pay: 's22:pay', retirees: "s22:retirees", later: 's22:later', rosas: "s22:rosa's", come: 's22:come',
}
const Ida: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KI)
  const shot = cut(f, [[0, 'check'], [q.s20 - 4, 'lived'], [q.s21 - 4, 'workers'], [q.s22 - 4, 'chain']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'check' && (() => {
        // # sepia 1940: a mailman hands Ida May Fuller (a retiree) check No. 00-000-001 for $22.54 at her porch
        return <g>
          <Sepia id="ssi-c" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B89A6A" />
          <g transform={`translate(1500 ${FL})`}><rect x={-260} y={-400} width={520} height={400} fill="#D8C098" stroke={INK} strokeWidth={6} /><path d="M-300 -400 L0 -560 L300 -400 Z" fill="#9A6A3A" stroke={INK} strokeWidth={6} /><rect x={-60} y={-220} width={120} height={220} fill="#7A4A2A" /><rect x={-300} y={-60} width={600} height={60} fill="#C8A878" stroke={INK} strokeWidth={4} /></g>
          <Calendar x={220} y={190} top="JANUARY" big="1940" c={C.red} s={0.8} />
          <Cast who="rtRetired" pose={act(f, [[q.s19, 'idle', 'neutral'], [q.ida, 'receive', 'smiling'], [q.cents, 'holdChest', 'smiling']])} at={P(1240, FL + 70, 0.82)} f={f} seed={7} />
          <Cast who="worker" pose={act(f, [[q.s19, 'walkA', 'smiling'], [q.s19 + 8, 'walkB', 'smiling'], [q.went, 'offer', 'smiling']])} at={P(lerp(500, 900, span(f, q.s19, q.went)), FL + 70, 0.8)} f={f} seed={2} />
          <g transform={`translate(860 400) rotate(-4) scale(${0.85 + 0.15 * pop(f, q.check)})`}><rect x={-300} y={-130} width={600} height={260} rx={8} fill="#F4ECD8" stroke={INK} strokeWidth={6} /><text x={-270} y={-80} style={BB(26)} fill={SSB2}>TREASURY OF THE UNITED STATES</text><text x={-270} y={-20} style={BB(34)} fill={INK} opacity={0.4 + 0.6 * on(f, q.ida, 8)}>PAY TO: IDA MAY FULLER</text><text x={270} y={70} textAnchor="end" style={BB(70)} fill={GRN} opacity={0.4 + 0.6 * on(f, q.cents, 8)}>$22.54</text><text x={-270} y={90} style={BB(22)} fill={C.grey}>CHECK No. 00-000-001</text></g>
          <Tag x={860} y={150} t="THE FIRST MONTHLY CHECK" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.first, 8)} />
        </g>
      })()}
      {shot === 'lived' && (() => {
        // # two jars side by side: PAID IN (a thin layer, ~3 years) vs COLLECTED (a tall column to ~$22,889); a birthday cake with "100"
        const t = 0.25 + 0.75 * span(f, q.collected, q.dollars + 20)
        return <g>
          <Sepia id="ssi-l" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B89A6A" />
          {[['PAID IN · ~3 YEARS', 560, 0.04, q.three], ['COLLECTED', 1060, 0.85 * t, q.collected]].map(([n, x, h, at]) => <g key={n as string} transform={`translate(${x} ${FL})`}><path d="M-150 -640 V-20 Q-150 0 -130 0 H130 Q150 0 150 -20 V-640" fill="#F4ECD8" opacity={0.6} stroke={INK} strokeWidth={6} /><rect x={-146} y={-620 * (h as number) - 4} width={292} height={620 * (h as number) + 4} fill={GRN} opacity={0.85} /><Tag x={0} y={-700} t={n as string} s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, at as number, 8)} /></g>)}
          <Board x={1060} y={160} w={440} h={120} c="#3A2A1A"><text x={0} y={22} textAnchor="middle" style={BB(56)} fill={C.gold}>≈ ${Math.round(t * 22889).toLocaleString('en-US')}</text></Board>
          <g transform={`translate(1560 ${FL - 80}) scale(${0.6 + 0.4 * on(f, q.lived, 12)})`}><rect x={-140} y={-60} width={280} height={140} rx={10} fill="#F4C0D0" stroke={INK} strokeWidth={5} /><rect x={-140} y={-60} width={280} height={30} fill="#FFFFFF" /><text y={50} textAnchor="middle" style={BB(70)} fill={INK}>100</text>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${-60 + k * 60} -60)`}><rect x={-6} y={-50} width={12} height={50} fill="#7AC8E8" /><path d="M0 -54 q-10 -20 0 -34 q10 14 0 34" fill="#FFB020" /></g>)}</g>
          <Tag x={1560} y={600} t="SHE LIVED TO 100" s={0.6} fill="#FFE8A8" o={on(f, q.lived, 8)} />
        </g>
      })()}
      {shot === 'workers' && (() => {
        // # a 1940s factory line of young workers each dropping a coin into a chute that runs to Ida's mailbox
        return <g>
          <Sepia id="ssi-w" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B89A6A" />
          {Array.from({ length: 5 }, (_, k) => <Cast key={k} who={['worker', 'buyer', 'guest', 'roomie', 'worker'][k]} pose={act(f, [[q.s21, 'offer', 'neutral']])} at={P(160 + k * 220, FL + 70, 0.55)} f={f + k * 6} seed={k + 1} />)}
          <path d="M100 520 H1300 Q1500 520 1560 700" stroke="#8A6A3A" strokeWidth={30} fill="none" />
          {Array.from({ length: 8 }, (_, k) => { const u = ((f / 40) + k / 8) % 1; return <Coin key={k} x={lerp(160, 1540, u)} y={520 + (u > 0.85 ? (u - 0.85) * 1200 : 0) - 20} s={0.45} o={0.4 + 0.6 * on(f, q.workers, 8)} /> })}
          <g transform={`translate(1640 ${FL})`}><rect x={-8} y={-200} width={16} height={200} fill="#5A3A1A" /><rect x={-90} y={-300} width={180} height={110} rx={40} fill="#3A6A9A" stroke={INK} strokeWidth={5} /><text y={-230} textAnchor="middle" style={BB(26)} fill="#FFFFFF">I. M. FULLER</text></g>
          <Tag x={760} y={240} t="PAID BY THE WORKERS WHO CAME AFTER HER" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.workers, 8)} />
          <Tag x={760} y={360} t="EXACTLY LIKE TODAY" s={0.6} fill="#FFE8A8" o={on(f, q.exactly, 8)} />
        </g>
      })()}
      {shot === 'chain' && (() => {
        // # a relay across generations: a crossed-out PIGGY BANK, then hands passing a coin baton: today's workers → today's retirees;
        //   later, Rosa (older) receives from future workers
        const s = on(f, q.promise, 14)
        return <g>
          <Grad id="ssi-ch" top="#FFE0C0" bottom="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A880" />
          <g transform={`translate(960 400) scale(${1 - s * 0.5})`} opacity={1 - s * 0.85}><ellipse rx={180} ry={130} fill="#F4A8B8" stroke={INK} strokeWidth={6} /><path d="M-260 -180 L260 180" stroke={RED} strokeWidth={18} opacity={on(f, q.savings, 8)} /><text y={20} textAnchor="middle" style={BB(40)} fill={INK}>SAVINGS ACCOUNT</text></g>
          <g opacity={s}>{[['TODAY\'S WORKERS', 300, 'worker'], ['TODAY\'S RETIREES', 820, 'rtRetired'], ['FUTURE WORKERS', 1240, 'buyer'], ['ROSA, LATER', 1720, 'rtRetired']].map(([t, x, w], k) => <g key={t as string} opacity={k < 2 ? 1 : 0.3 + 0.7 * on(f, q.later, 10)}><Cast who={w as string} pose={act(f, [[q.s22, k % 2 ? 'receive' : 'offer', 'smiling']])} at={P(x as number, FL + 70, 0.6)} f={f + k * 7} seed={k + 3} /><Tag x={x as number} y={400} t={t as string} s={0.45} fill={k % 2 ? '#D8F4D0' : C.paper} />{k % 2 === 0 && <path d={`M${(x as number) + 80} 560 Q${(x as number) + 230} 480 ${(x as number) + 400} 560`} stroke={SSB} strokeWidth={10} fill="none" strokeDasharray="16 10" strokeDashoffset={-f * 2} />}</g>)}</g>
          <Tag x={960} y={110} t="A PROMISE BETWEEN GENERATIONS" s={0.8} fill={C.gold} o={on(f, q.promise, 8)} />
        </g>
      })()}
      <WGrade id="ssi" tint="#FFB86B" tintO={0.06} vig={0.36} />
      <Flash f={f} at={q.s20 - 4} /><Flash f={f} at={q.s21 - 4} /><Flash f={f} at={q.s22 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-trust (s23–s25)
const KT = {
  s23: 's23', decades: 's23:decades', more: 's23:more', came: 's23:came', went: 's23:went', extra: 's23:extra', lent: 's23:lent', government: 's23:government', saved: 's23:saved', trust: 's23:trust', funds: 's23:funds',
  s24: 's24', n256: 's24:256', about24: 's24:about', end: 's24:end', funds24: 's24:funds', held: 's24:held', trillion: 's24:trillion', dollars: 's24:dollars',
  s25: 's25', pile: 's25:pile', cash: 's25:cash', vault: 's25:vault', special: 's25:special', bonds: 's25:bonds', needs: 's25:needs', treasury: 's25:treasury', back: 's25:back',
}
const Trust: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'surplus'], [q.s24 - 4, 'total'], [q.s25 - 4, 'bonds']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'surplus' && (() => {
        // # decades flip: IN bar taller than OUT bar; the extra spills sideways into a vault door marked TRUST FUNDS, lent to the government
        const yrs = 1985 + Math.round(span(f, q.decades, q.funds) * 35)
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0C4D0" />
          <Calendar x={200} y={180} top="YEAR" big={`${yrs}`} c={C.red} s={0.7} />
          <g transform={`translate(560 ${FL})`}><rect x={-170} y={-560} width={150} height={560} fill={GRN} stroke={INK} strokeWidth={5} /><text x={-95} y={50} textAnchor="middle" style={BB(36)} fill={INK}>IN</text><rect x={20} y={-420} width={150} height={420} fill={RED} stroke={INK} strokeWidth={5} /><text x={95} y={50} textAnchor="middle" style={BB(36)} fill={INK}>OUT</text><rect x={-170} y={-560} width={150} height={140} fill="#FFE14A" opacity={0.4 + 0.6 * on(f, q.extra, 8)} stroke={INK} strokeWidth={4} /><text x={-95} y={-480} textAnchor="middle" style={BB(30)} fill={INK}>EXTRA</text></g>
          {Array.from({ length: 6 }, (_, k) => { const u = ((f / 36) + k / 6) % 1; return <Coin key={k} x={lerp(500, 1260, u)} y={400 - Math.sin(u * Math.PI) * 120} s={0.6} o={on(f, q.lent, 8)} /> })}
          <g transform={`translate(1400 ${FL})`}><Hall x={0} y={0} s={0.8} label="U.S. GOVERNMENT" /><g transform="translate(0 -140)"><circle r={90} fill="#8A94A8" stroke={INK} strokeWidth={8} />{Array.from({ length: 6 }, (_, k) => <path key={k} d="M0 0 L0 -70" stroke={INK} strokeWidth={8} transform={`rotate(${k * 60 + f})`} />)}</g><Tag x={0} y={-500} t="SAVED IN TRUST FUNDS" s={0.55} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.trust, 8)} /></g>
          <Tag x={760} y={100} t="FOR DECADES, MORE CAME IN THAN WENT OUT" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.decades, 8)} />
        </g>
      })()}
      {shot === 'total' && (() => {
        // # a mountain of bond certificates under a board counting to $2.56 TRILLION, end of 2025
        const t = 0.25 + 0.75 * span(f, q.held, q.dollars + 10)
        return <g>
          <Grad id="sst-t" top="#1E2A40" bottom="#3A4A6A" />
          <Calendar x={220} y={190} top="END OF" big="2025" c={C.red} s={0.7} />
          {Array.from({ length: 30 }, (_, k) => k / 30 < t ? <rect key={k} x={560 + (k % 6) * 140 - Math.floor(k / 6) * 0} y={900 - Math.floor(k / 6) * 90} width={130} height={80} rx={6} fill="#F4ECD8" stroke={INK} strokeWidth={3} transform={`rotate(${(k % 3) - 1} ${620 + (k % 6) * 140} ${940 - Math.floor(k / 6) * 90})`} /> : null)}
          <Board x={1500} y={300} w={600} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#BFE0FF">THE TRUST FUNDS HELD</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>${(t * 2.56).toFixed(2)} TRILLION</text></Board>
        </g>
      })()}
      {shot === 'bonds' && (() => {
        // # a vault opens: no cash pile — just neat folders of SPECIAL GOVERNMENT BONDS; the Treasury hands cash back when needed
        const o = on(f, q.vault, 12)
        return <g>
          <rect width={W} height={H} fill="#2A3038" />
          <g transform="translate(700 540)"><rect x={-360} y={-380} width={720} height={760} rx={20} fill="#5A6470" stroke={INK} strokeWidth={8} /><rect x={-320} y={-340} width={640} height={680} fill="#3A424C" />
            <g opacity={1 - o * 0.85}>{Array.from({ length: 10 }, (_, k) => <Bill key={k} x={-220 + (k % 5) * 110} y={200 - Math.floor(k / 5) * 60} s={1} r={(k % 3) * 6 - 6} />)}<path d="M-340 -360 L340 360" stroke={RED} strokeWidth={16} opacity={on(f, q.cash, 8)} /></g>
            <g opacity={on(f, q.special, 10)}>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-260 + (k % 4) * 130} y={-260 + Math.floor(k / 4) * 170} width={110} height={140} rx={6} fill="#F4ECD8" stroke={INK} strokeWidth={3} />)}</g></g>
          <Tag x={700} y={70} t="NOT A PILE OF CASH IN A VAULT" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.pile, 8)} />
          <Tag x={700} y={1010} t="SPECIAL GOVERNMENT BONDS" s={0.6} fill="#FFE8A8" o={on(f, q.bonds, 8)} />
          <g transform="translate(1480 560)" opacity={0.3 + 0.7 * on(f, q.treasury, 10)}><Hall x={0} y={160} s={0.6} label="TREASURY" />{Array.from({ length: 4 }, (_, k) => { const u = ((f / 30) + k / 4) % 1; return <Bill key={k} x={-80 - u * 300} y={0 - u * 80} s={0.8} /> })}<Tag x={0} y={-300} t="PAYS THOSE BONDS BACK" s={0.5} fill="#D8F4D0" /></g>
        </g>
      })()}
      <WGrade id="sst" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s24 - 4} /><Flash f={f} at={q.s25 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-gap (s26–s29)
const KGp = {
  s26: 's26', n1609: 's26:16095', n1449: 's26:14493', billion26b: 's26:billion#2', program: 's26:program', paid: 's26:paid', out: 's26:out', billion: 's26:billion', took: 's26:took', only: 's26:only',
  s27: 's27', n160: 's27:160', billion27: 's27:billion', about: 's27:about', going: 's27:going', coming: 's27:coming', gap: 's27:gap', paid27: 's27:paid', trust: 's27:trust', funds: 's27:funds',
  s28: 's28', n2025: 's28:2025', were28: 's28:were', n26: 's28:26', why: 's28:why', mostly: 's28:mostly', fewer: 's28:fewer', workers: 's28:workers', retiree: 's28:retiree', workers2: 's28:workers#2', person: 's28:person', benefits: 's28:benefits',
  s29: 's29', expected: 's29:expected', fall: 's29:fall', fewer29: 's29:fewer', paying: 's29:paying', drawing: 's29:drawing',
}
const Gap: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KGp)
  const shot = cut(f, [[0, 'bars'], [q.s27 - 4, 'bucket'], [q.s28 - 4, 'ratio']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'bars' && (() => {
        // # 2025: OUT bar $1,609.5B towers over IN bar $1,449.3B
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8CCD4" />
          <Calendar x={200} y={180} top="IN" big="2025" c={C.red} s={0.7} />
          {[['PAID OUT', 760, 1609.5, RED, q.out], ['TOOK IN', 1160, 1449.3, GRN, q.took]].map(([n, x, v, col, at]) => <g key={n as string} transform={`translate(${x} ${FL})`}><rect x={-140} y={-(v as number) * 0.42 * (0.3 + 0.7 * on(f, at as number, 16))} width={280} height={(v as number) * 0.42 * (0.3 + 0.7 * on(f, at as number, 16))} fill={col as string} stroke={INK} strokeWidth={6} /><text y={-(v as number) * 0.42 - 30} textAnchor="middle" style={BB(46)} fill={INK} opacity={0.4 + 0.6 * on(f, at as number, 8)}>${(v as number).toLocaleString('en-US')}B</text><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>{n as string}</text></g>)}
        </g>
      })()}
      {shot === 'bucket' && (() => {
        // # a leaky bucket: water out the bottom ($160B more out), topped up by a hose from the TRUST FUNDS tank
        return <g>
          <Grad id="ssgp-b" top="#D8E8F8" bottom="#F4F8FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0A8" />
          <g transform="translate(860 640)"><path d="M-220 -240 L-180 220 H180 L220 -240 Z" fill="#B8C0CC" stroke={INK} strokeWidth={6} /><rect x={-200} y={-160} width={400} height={360} fill={SSB} opacity={0.6} /><text y={0} textAnchor="middle" style={BB(40)} fill="#FFFFFF">SOCIAL SECURITY</text>{Array.from({ length: 8 }, (_, k) => { const u = ((f / 20) + k / 8) % 1; return <circle key={k} cx={(k % 3 - 1) * 60} cy={230 + u * 200} r={14} fill={SSB} opacity={1 - u} /> })}</g>
          <g transform={`translate(1540 ${FL})`}><rect x={-180} y={-480} width={360} height={480} rx={30} fill="#8A94A8" stroke={INK} strokeWidth={6} /><rect x={-160} y={-200} width={320} height={190} rx={20} fill={C.gold} opacity={0.8} /><text y={-380} textAnchor="middle" style={BB(40)} fill="#FFFFFF">TRUST FUNDS</text></g>
          <path d="M1360 700 Q1200 300 1060 420" stroke="#5A6A7A" strokeWidth={24} fill="none" opacity={0.4 + 0.6 * on(f, q.paid27, 8)} />
          <Board x={600} y={200} w={620} h={180} c="#3A1A1A"><text x={0} y={-20} textAnchor="middle" style={BB(32)} fill="#FFD0C8">MORE GOING OUT THAN COMING IN</text><text x={0} y={56} textAnchor="middle" style={BB(66)} fill={C.gold}>≈ $160 BILLION</text></Board>
        </g>
      })()}
      {shot === 'ratio' && (() => {
        // # a teeter: 2025 — 2.6 workers holding up one retiree on a platform; by 2075 one worker steps off → 1.9
        const s29 = f >= q.s29
        const n = s29 ? lerp(2.6, 1.9, on(f, q.fall, 20)) : 2.6
        const full = Math.floor(n), part = n - full
        return <g>
          <Street id="ssgp-r" FL={FL} />
          <Calendar x={200} y={180} top="IN" big={s29 ? '2075' : '2025'} c={C.red} s={0.7} />
          <rect x={560} y={540} width={800} height={40} rx={10} fill="#8A5A34" stroke={INK} strokeWidth={5} transform={`rotate(${s29 ? 4 * on(f, q.fall, 20) : 0} 960 560)`} />
          <Cast who="rtRetired" pose={act(f, [[q.s28, 'idle', 'neutral'], [q.fewer29, 'nervous', 'worried']])} at={P(960, 560, 0.6)} f={f} seed={3} />
          {Array.from({ length: 3 }, (_, k) => <g key={k} opacity={k < full ? 1 : k === full ? part : 0.08}><Cast who={['worker', 'investorF', 'buyer'][k]} pose={act(f, [[q.s28, 'reachUp', 'neutral']])} at={P(700 + k * 260, FL + 70, 0.6)} f={f + k * 7} seed={k + 2} /></g>)}
          <Board x={1560} y={300} w={480} h={200} c="#1E2A3A"><text x={0} y={-30} textAnchor="middle" style={BB(30)} fill="#BFE0FF">WORKERS PER RETIREE</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={s29 ? RED : C.gold}>{n.toFixed(1)}</text></Board>
          <Tag x={960} y={100} t={s29 ? 'FEWER PEOPLE PAYING IN FOR EVERY PERSON DRAWING OUT' : 'WHY? FEWER WORKERS FOR EVERY RETIREE'} s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, s29 ? q.paying : q.why, 8)} />
        </g>
      })()}
      <WGrade id="ssgp" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s27 - 4} /><Flash f={f} at={q.s28 - 4} /><Flash f={f} at={q.s29} />
    </g>
  )
}

// ------------------------------------------------------------ ssr-formula (s30–s34)
const KF = {
  s30: 's30', rosa: 's30:rosa', get: 's30:get', back: 's30:back', turn: 's30:turn', step: 's30:step', three: 's30:three',
  s31: 's31', takes: 's31:takes', years: 's31:years', earned: 's31:earned', most: 's31:most', adjusts: 's31:adjusts', wages: 's31:wages', grown: 's31:grown',
  s32: 's32', turns: 's32:turns', average: 's32:average', monthly: 's32:monthly', income: 's32:income', simple: 's32:simple', same: 's32:same', adjusting: 's32:adjusting',
  s33: 's33', n4333: 's33:4333', year: 's33:year', about: 's33:about', month: 's33:month',
  s34: 's34', comes: 's34:comes', formula: 's34:formula', three34: 's34:three', slices: 's34:slices',
}
const Formula: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KF)
  const shot = cut(f, [[0, 'step'], [q.s31 - 4, 'years'], [q.s32 - 4, 'avg'], [q.s34 - 4, 'pie']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'step' && (() => {
        // # STEP 3: older Rosa at a mailbox, waiting — a question card WHAT WILL ROSA GET BACK?
        return <g>
          <Street id="ssf-s" FL={FL} warm />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 3 · HOW HER CHECK IS WORKED OUT</text></Board>
          <Cast who="investorF" pose={act(f, [[q.s30, 'think', 'neutral'], [q.back, 'lookFar', 'neutral']])} at={P(760, FL + 70, 0.85)} f={f} seed={4} />
          <g transform={`translate(1200 ${FL})`}><rect x={-8} y={-220} width={16} height={220} fill="#5A3A1A" /><rect x={-100} y={-320} width={200} height={120} rx={44} fill={SSB} stroke={INK} strokeWidth={5} /><path d={`M100 -300 V${-360 + 60 * on(f, q.turn, 10)}`} stroke={RED} strokeWidth={10} /></g>
          <Tag x={1200} y={400} t="WHAT WILL ROSA GET BACK?" s={0.7} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.get, 8)} />
        </g>
      })()}
      {shot === 'years' && (() => {
        // # Rosa's career as ~45 bars; the 35 tallest light up and each is lifted by a "WAGE GROWTH" arrow
        const pick = on(f, q.most, 14), adj = on(f, q.adjusts, 16)
        return <g>
          <rect width={W} height={H} fill="#F4F6F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8CCD4" />
          {Array.from({ length: 44 }, (_, k) => { const h = 120 + Math.sin(k / 6) * 60 + k * 6 - (k > 38 ? (k - 38) * 40 : 0) - (k < 4 ? (4 - k) * 30 : 0); const top = k >= 5 && k < 40; return <rect key={k} x={180 + k * 36} y={FL - h * (1 + (top ? adj * 0.35 : 0))} width={28} height={h * (1 + (top ? adj * 0.35 : 0))} fill={top && pick > 0.5 ? SSB : '#C8CCD4'} stroke={INK} strokeWidth={2} /> })}
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${420 + k * 200} ${FL - 420} v-60 m-20 20 l20 -20 l20 20`} stroke={GRN} strokeWidth={8} fill="none" opacity={adj} />)}
          <Tag x={960} y={150} t="HER 35 HIGHEST-EARNING YEARS" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.years, 8)} />
          <Tag x={960} y={260} t="EACH ADJUSTED FOR HOW MUCH WAGES HAVE GROWN" s={0.55} fill="#D8F4D0" o={adj} />
        </g>
      })()}
      {shot === 'avg' && (() => {
        // # the 35 bars melt into one flat line; $52,000 / YEAR splits into 12 envelopes of $4,333
        const s33 = f >= q.s33
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          {!s33 && <g><path d={`M200 ${640 - 80 * (1 - on(f, q.average, 20))} ${Array.from({ length: 12 }, (_, k) => `L${280 + k * 120} ${640 + Math.sin(k) * 80 * (1 - on(f, q.average, 20))}`).join(' ')}`} stroke={SSB} strokeWidth={12} fill="none" />{Array.from({ length: 12 }, (_, k) => <g key={"m"+k} transform={`translate(${280 + k * 120} 760)`}><rect x={-44} y={-20} width={88} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><text y={20} textAnchor="middle" style={BB(22)} fill={SSB2}>{["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][k]}</text></g>)}<Cast who="investorF" pose={act(f, [[q.s32, "think", "neutral"], [q.average, "explain", "smiling"]])} at={P(1720, 1010, 0.6)} f={f} seed={4} /><Tag x={960} y={300} t="AN AVERAGE MONTHLY INCOME" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.turns, 8)} /><Tag x={960} y={860} t="KEEP IT SIMPLE: ABOUT THE SAME EVERY YEAR" s={0.55} fill="#FFE8A8" o={on(f, q.simple, 8)} /></g>}
          {s33 && <g><g transform="translate(400 540)"><rect x={-220} y={-120} width={440} height={240} rx={20} fill="#9AD08A" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(70)} fill={INK}>$52,000</text><text y={50} textAnchor="middle" style={BB(36)} fill={INK}>A YEAR</text></g><text x={720} y={570} style={BB(80)} fill={INK}>÷ 12 =</text>{Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${1080 + (k % 4) * 180} ${360 + Math.floor(k / 4) * 170})`} opacity={on(f, q.s33 + k * 3, 6)}><rect x={-76} y={-56} width={152} height={112} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-76 -56 L0 0 L76 -56" stroke={INK} strokeWidth={4} fill="none" /><text y={40} textAnchor="middle" style={BB(28)} fill={GRN}>$4,333</text></g>)}<Tag x={1340} y={920} t="≈ $4,333 A MONTH" s={0.7} fill="#D8F4D0" o={on(f, q.month, 8)} /></g>}
        </g>
      })()}
      {shot === 'pie' && (() => {
        // # a formula machine with three slots/slices labeled 1 · 2 · 3
        return <g>
          <rect width={W} height={H} fill="#22303C" />
          <g transform="translate(960 560)"><rect x={-500} y={-260} width={1000} height={520} rx={30} fill="#5A6878" stroke={INK} strokeWidth={8} />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${-320 + k * 320} 0)`} opacity={0.35 + 0.65 * on(f, q.slices + k * 6, 8)}><rect x={-130} y={-180} width={260} height={360} rx={20} fill={['#5AC88A', '#5A9AE8', '#C8A0E8'][k]} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(140)} fill="#FFFFFF">{k + 1}</text></g>)}<circle cx={460} cy={-220} r={20} fill={on(f, q.formula, 6) > 0.5 ? '#5AE08A' : '#8A94A8'} /></g>
          <Tag x={960} y={120} t="A FORMULA WITH THREE SLICES" s={0.8} fill={C.gold} o={0.4 + 0.6 * on(f, q.formula, 8)} />
        </g>
      })()}
      <WGrade id="ssf" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s31 - 4} /><Flash f={f} at={q.s32 - 4} /><Flash f={f} at={q.s33} /><Flash f={f} at={q.s34 - 4} />
    </g>
  )
}

export const SSX_B = [
  makePiece('ssr-ida', 'Alive redraw, s19–s22: sepia JANUARY 1940 — a mailman walks up to a porch and hands a smiling retiree the first check PAY TO: IDA MAY FULLER $22.54, CHECK No. 00-000-001; two jars PAID IN · ~3 YEARS (a thin layer) vs COLLECTED rising to ≈ $22,889 beside a 100 birthday cake, SHE LIVED TO 100; a line of 1940s workers drop coins down a chute to an I. M. FULLER mailbox, PAID BY THE WORKERS WHO CAME AFTER HER — EXACTLY LIKE TODAY; a crossed-out SAVINGS ACCOUNT piggy bank fades into a relay TODAY\'S WORKERS → TODAY\'S RETIREES, FUTURE WORKERS → ROSA, LATER, A PROMISE BETWEEN GENERATIONS', {
    mood: 'light', Component: Ida, beats: Object.values(KI), sfx: [['s19:cents', 'pop', 0.05], ['s22:promise', 'pop', 0.05]] }),
  makePiece('ssr-trust', 'Alive redraw, s23–s25: a YEAR calendar counts through decades as a green IN bar towers over a red OUT bar and the yellow EXTRA arcs as coins into a U.S. GOVERNMENT hall with a vault wheel, SAVED IN TRUST FUNDS; END OF 2025 a night-blue stack of bond certificates under a board THE TRUST FUNDS HELD $2.56 TRILLION; a vault where a pile of cash gets a red slash and neat SPECIAL GOVERNMENT BONDS folders appear while a TREASURY hall hands bills back, PAYS THOSE BONDS BACK', {
    mood: 'light', Component: Trust, beats: Object.values(KT), sfx: [['s24:trillion', 'pop', 0.05], ['s25:bonds', 'pop', 0.05]] }),
  makePiece('ssr-gap', 'Alive redraw, s26–s29: IN 2025 a red PAID OUT $1,609.5B bar towers over a green TOOK IN $1,449.3B bar; a leaky SOCIAL SECURITY bucket drips while a hose from a TRUST FUNDS tank tops it up, MORE GOING OUT THAN COMING IN ≈ $160 BILLION; on a street a retiree stands on a plank held up by workers, WORKERS PER RETIREE 2.6 — then IN 2075 the third worker fades and the plank tilts to 1.9, FEWER PEOPLE PAYING IN FOR EVERY PERSON DRAWING OUT', {
    mood: 'light', Component: Gap, beats: Object.values(KGp), sfx: [['s27:gap', 'tick', 0.05], ['s29:fall', 'tick', 0.05]] }),
  makePiece('ssr-formula', 'Alive redraw, s30–s34: STEP 3 · HOW HER CHECK IS WORKED OUT — Rosa waits by a blue mailbox whose flag rises, WHAT WILL ROSA GET BACK?; 44 career bars where the 35 tallest turn blue and grow under green WAGE GROWTH arrows, HER 35 HIGHEST-EARNING YEARS; the wavy line flattens into AN AVERAGE MONTHLY INCOME, then $52,000 A YEAR ÷ 12 = twelve envelopes of $4,333, ≈ $4,333 A MONTH; a steel formula machine with three glowing slots 1 · 2 · 3, A FORMULA WITH THREE SLICES', {
    mood: 'light', Component: Formula, beats: Object.values(KF), sfx: [['s33:month', 'pop', 0.05], ['s34:slices', 'pop', 0.05]] }),
]
