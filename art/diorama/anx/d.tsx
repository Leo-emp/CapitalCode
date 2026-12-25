// ============================================================
// ANX part d — Anthropic full story redraw, s114–s154.
// anr-trust (s114–s122): who decides how the money is spent? most companies: shareholders choose a board, the board
//   chooses the boss; Anthropic added an extra layer: in 2023 the Long-Term Benefit Trust — a small group of trustees with
//   no money in the company, experts in AI safety, national security, public policy; it can choose and remove most board
//   members; so those who pick most of the board can't get richer from the share price; the mission keeps a seat at the
//   table; Oct 2026: 5% of its shares put into a fund it owns, set aside for the mission.
// anr-authors (s123–s127): a mission only matters when it costs you; two big fights; first with authors: Claude trained
//   on huge numbers of books, authors sued — many copies were pirated; 2025 a judge: training on books = fair use, but
//   pirated-copy claims go to trial; Anthropic settled, $1.5B.
// anr-pentagon (s128–s135): second fight: US government; 2025 a 2-year Pentagon contract worth up to $200M; but two
//   limits: no mass surveillance of Americans, no fully autonomous weapons; Feb 2026 the government demanded it drop them —
//   Anthropic said no; the president ordered federal agencies to stop using its tech, the Pentagon labelled it a supply-
//   chain risk; Anthropic took it to court; one court largely sided with it, an appeals court upheld one label, Anthropic
//   asked the full court to look again; still going on as it gets ready for its biggest step.
// anr-ipo (s136–s141): that step = an IPO, initial public offering; until now shares owned privately (founders, staff,
//   investors); in an IPO the company sells new shares on a stock exchange — anyone can buy and sell them; the plan:
//   ~825M shares at $70–$78 each on Nasdaq under ANT; most are new shares sold by Anthropic itself.
// anr-price (s142–s147): at the middle, $74 → ~$61B of shares; plus Google agreed to buy $10B more at the same price;
//   money meant for more computer power and staff; reports: final price set Nov 18, trading the next day; at $70–$78 a
//   share, counting all shares after the sale → whole company valued ~$916B to $1.02T; price isn't final, could change.
// anr-end (s148–s154): put it together: <6 years ago a small group left OpenAI to build AI with safety at the centre;
//   built Claude, trained it with a written rulebook, sold it mostly to businesses; sales from $41M a year to a pace of
//   ~$81B; for every $100 earned it now spends ~$104, down from ~$1,440; still fighting over limits it set for its own AI;
//   next week, for the first time, the public gets to decide what all of that is worth.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Asst, CLAY, Lab } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a board table seen from the front with N chairs; filled chairs get a mini person
const BoardTable: React.FC<{ x: number; y: number; n: number; filled: number; f: number; s?: number }> = ({ x, y, n, filled, f, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, k) => <g key={k}><rect x={-(n * 110) / 2 + k * 110 + 20} y={-120} width={70} height={90} rx={10} fill="#6A4A3A" stroke={INK} strokeWidth={4} />{k < filled && <Mini x={-(n * 110) / 2 + k * 110 + 55} y={-20} s={2.4} c={MINI_C[(k + 3) % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 6 + k)) * 4} />}</g>)}
    <rect x={-(n * 110) / 2 - 20} y={-30} width={n * 110 + 40} height={40} fill={C.wood} stroke={INK} strokeWidth={6} />
    <rect x={-(n * 110) / 2} y={10} width={20} height={120} fill={C.wood2} /><rect x={(n * 110) / 2 - 20} y={10} width={20} height={120} fill={C.wood2} />
  </g>
)

// ------------------------------------------------------------ anr-trust (s114–s122)
const KT = {
  s114: 's114', decides: 's114:decides', money: 's114:money', spent: 's114:spent',
  s115: 's115', companies: 's115:companies', owners: 's115:owners', shares: 's115:shares', choose: 's115:choose', board: 's115:board', chooses: 's115:chooses', boss: 's115:boss',
  s116: 's116', added: 's116:added', extra: 's116:extra', layer: 's116:layer',
  s117: 's117', twentythree: 's117:twentythree', set: 's117:set', longterm: 's117:longterm', benefit: 's117:benefit', trust: 's117:trust',
  s118: 's118', small: 's118:small', trustees: 's118:trustees', no: 's118:no', company: 's118:company', experience: 's118:experience', ai: 's118:ai', safety: 's118:safety', national: 's118:national', security: 's118:security', public: 's118:public', policy: 's118:policy',
  s119: 's119', trust119: 's119:trust', choose119: 's119:choose', remove: 's119:remove', most: 's119:most', members: 's119:members', board119: 's119:board',
  s120: 's120', people: 's120:people', pick: 's120:pick', richer: 's120:richer', share: 's120:share', price: 's120:price',
  s121: 's121', idea: 's121:idea', mission: 's121:mission', keeps: 's121:keeps', seat: 's121:seat', table: 's121:table', money121: 's121:money', line: 's121:line',
  s122: 's122', october: 's122:october', put: 's122:put', five: 's122:five', percent: 's122:percent', fund: 's122:fund', owns: 's122:owns', aside: 's122:aside', mission122: 's122:mission',
}
const Trust: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'chain'], [q.s116 - 4, 'trust'], [q.s119 - 4, 'power'], [q.s121 - 4, 'seat'], [q.s122 - 4, 'fund']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'chain' && (() => {
        // # a three-rung chain diagram drawn as people: SHAREHOLDERS (crowd) → BOARD (table) → BOSS (one chair)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <Tag x={960} y={80} t="WHO DECIDES HOW ALL THIS MONEY GETS SPENT?" s={0.65} fill={C.paper} o={on(f, q.decides, 8)} />
          <g opacity={0.35 + 0.65 * on(f, q.owners, 8)}>{Array.from({ length: 12 }, (_, k) => <Mini key={k} x={180 + (k % 6) * 80} y={720 + Math.floor(k / 6) * 90} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}<Tag x={380} y={940} t="SHARE OWNERS" s={0.55} fill={C.paper} /></g>
          <path d="M640 700 L780 620" stroke={INK} strokeWidth={8} opacity={on(f, q.choose, 8)} /><path d="M760 610 L790 616 L774 642" stroke={INK} strokeWidth={8} fill="none" opacity={on(f, q.choose, 8)} />
          <g opacity={on(f, q.board, 8)}><BoardTable x={1060} y={620} n={5} filled={5} f={f} s={0.9} /><Tag x={1060} y={400} t="THE BOARD" s={0.55} fill={C.paper} /></g>
          <path d="M1340 560 L1480 460" stroke={INK} strokeWidth={8} opacity={on(f, q.chooses, 8)} />
          <g transform={`translate(1620 420) scale(${pop(f, q.boss)})`}><rect x={-60} y={-100} width={120} height={140} rx={14} fill="#8A2A2A" stroke={INK} strokeWidth={5} /><Mini x={0} y={30} s={3} c="#2A3444" /><Tag x={0} y={-160} t="THE BOSS" s={0.55} fill={C.gold} /></g>
        </g>
      })()}
      {shot === 'trust' && (() => {
        // # an extra layer slides in above the chain: 2023 THE LONG-TERM BENEFIT TRUST — a small group with empty pockets
        //   (no money in the company); expertise badges AI SAFETY · NATIONAL SECURITY · PUBLIC POLICY
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Calendar x={220} y={200} top="IN" big="2023" c={C.red} s={0.7} />
          <g transform={`translate(960 ${lerp(-200, 220, on(f, q.layer, 18))})`}><rect x={-560} y={-70} width={1120} height={140} rx={20} fill={CLAY} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(60)} fill="#FFFFFF">THE LONG-TERM BENEFIT TRUST</text></g>
          {['lawyer', 'bbSara', 'msFounderA', 'plMum'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s118, 'idle', 'neutral'], [q.no, 'emptyPockets', 'smiling'], [q.experience, 'present', 'smiling']])} at={P(420 + k * 360, FL + 80, 0.55)} f={f} flip={k > 1} seed={k + 7} />)}
          {[['AI SAFETY', q.safety], ['NATIONAL SECURITY', q.security], ['PUBLIC POLICY', q.policy]].map(([t, at], k) => <Tag key={t as string} x={520 + k * 440} y={420} t={t as string} s={0.55} fill="#FFE8D8" o={on(f, at as number, 8)} />)}
          <Tag x={960} y={1010} t="TRUSTEES WITH NO MONEY IN THE COMPANY" s={0.6} fill={C.paper} o={on(f, q.no, 8)} />
        </g>
      })()}
      {shot === 'power' && (() => {
        // # trust members swap people in/out of board chairs; the share-price chart beside them has a red NO-LINK cable cut
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(560 200)"><rect x={-300} y={-60} width={600} height={120} rx={16} fill={CLAY} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(50)} fill="#FFFFFF">THE TRUST</text></g>
          <BoardTable x={560} y={700} n={5} filled={f < q.remove ? 5 : 4} f={f} />
          <path d="M560 270 V520" stroke={CLAY} strokeWidth={10} strokeDasharray="20 12" strokeDashoffset={-f * 2} />
          {f >= q.remove && <g transform={`translate(${lerp(780, 1000, on(f, q.remove, 14))} 640)`}><Mini x={0} y={0} s={2.4} c={MINI_C[2]} o={1 - on(f, q.remove + 14, 8)} /></g>}
          <Tag x={560} y={940} t="CAN CHOOSE AND REMOVE MOST OF THE BOARD" s={0.55} fill={C.paper} o={on(f, q.choose119, 8)} />
          {f >= q.s120 && <g><g transform="translate(1420 520)"><rect x={-260} y={-200} width={520} height={400} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-220 140 L-100 60 L0 100 L120 -40 L220 -120" stroke="#2A8A4A" strokeWidth={10} fill="none" /><text y={-150} textAnchor="middle" style={BB(40)} fill={INK}>SHARE PRICE</text></g>
            <path d="M840 300 Q1000 300 1160 420" stroke={C.gold} strokeWidth={10} fill="none" strokeDasharray="16 12" /><g transform={`translate(1000 340) scale(${pop(f, q.richer)})`}><circle r={50} fill="#FFFFFF" stroke={C.red} strokeWidth={10} /><path d="M-35 -35 L35 35" stroke={C.red} strokeWidth={10} /></g>
            <Tag x={1420} y={830} t="…CAN'T GET RICHER FROM THE SHARE PRICE" s={0.55} fill="#FFD0C8" o={on(f, q.richer, 8)} /></g>}
        </g>
      })()}
      {shot === 'seat' && (() => {
        // # around a long negotiating table piled with money bags, one chair carries a glowing MISSION placard
        return <g>
          <rect width={W} height={H} fill="#2A2238" />
          <Lamp x={960} y={0} />
          <ellipse cx={960} cy={700} rx={760} ry={200} fill="#FFE0A8" opacity={0.12} />
          <g transform="translate(960 720)"><rect x={-700} y={-40} width={1400} height={60} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-500 + k * 200} -40 q-50 -10 -40 -80 l10 -14 h60 l10 14 q10 70 -40 80 Z`} fill="#C8A060" stroke={INK} strokeWidth={4} opacity={on(f, q.money121, 8)} />)}</g>
          {[-600, -300, 300, 600].map((x, k) => <Mini key={x} x={960 + x} y={680} s={2.8} c={MINI_C[k + 1]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}
          <g transform={`translate(960 560) scale(${pop(f, q.seat)})`}><rect x={-70} y={-120} width={140} height={160} rx={14} fill={CLAY} stroke={INK} strokeWidth={6} /><g transform="translate(0 -180)"><rect x={-150} y={-44} width={300} height={88} rx={12} fill={C.gold} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill={INK}>MISSION</text></g></g>
          <Tag x={960} y={960} t="THE MISSION KEEPS A SEAT AT THE TABLE — EVEN WHEN MONEY IS ON THE LINE" s={0.5} fill={C.paper} o={on(f, q.keeps, 8)} />
        </g>
      })()}
      {shot === 'fund' && (() => {
        // # Oct 2026: a share pie; a 5% slice lifts into a vault labeled FOR THE MISSION
        const lift = on(f, q.put, 20)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <Calendar x={220} y={200} top="OCTOBER" big="2026" c={C.red} s={0.7} />
          <g transform="translate(700 560)"><circle r={300} fill="#F2E6DA" stroke={INK} strokeWidth={6} /><g transform={`translate(${lift * 560} ${lift * 120})`}><path d={`M0 0 L300 0 A300 300 0 0 0 ${300 * Math.cos(-0.314)} ${300 * Math.sin(-0.314)} Z`} fill={CLAY} stroke={INK} strokeWidth={5} /></g><text x={-60} y={30} textAnchor="middle" style={BB(80)} fill={INK}>SHARES</text></g>
          <g transform="translate(1440 760)"><rect x={-220} y={-260} width={440} height={420} rx={20} fill="#8A9AAA" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-50} r={90} fill="#AAB8C8" stroke={INK} strokeWidth={6} /><path d="M-60 -50 H60 M0 -110 V10" stroke={INK} strokeWidth={8} transform={`rotate(${f * 2} 0 -50)`} /><text y={110} textAnchor="middle" style={BB(40)} fill="#FFFFFF">FOR THE MISSION</text></g>
          <Tag x={1100} y={160} t="5% OF ITS SHARES — INTO A FUND IT OWNS" s={0.65} fill="#FFE8D8" o={on(f, q.five, 8)} />
        </g>
      })()}
      <WGrade id="adt" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s116 - 4} /><Flash f={f} at={q.s119 - 4} /><Flash f={f} at={q.s121 - 4} /><Flash f={f} at={q.s122 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-authors (s123–s127)
const KAU = {
  s123: 's123', mission: 's123:mission', only: 's123:only', matters: 's123:matters', costs: 's123:costs', something: 's123:something', two: 's123:two', big: 's123:big', fights: 's123:fights',
  s124: 's124', first: 's124:first', authors: 's124:authors',
  s125: 's125', train: 's125:train', claude: 's125:claude', huge: 's125:huge', books: 's125:books', authors125: 's125:authors', sued: 's125:sued', copies: 's125:copies', downloaded: 's125:downloaded', pirated: 's125:pirated',
  s126: 's126', judge: 's126:judge', ruled: 's126:ruled', training: 's126:training', fair: 's126:fair', use: 's126:use', claims: 's126:claims', pirated126: 's126:pirated', trial: 's126:trial',
  s127: 's127', chose: 's127:chose', settle: 's127:settle', agreed: 's127:agreed', pay: 's127:pay', one: 's127:one', five: 's127:five', billion: 's127:billion',
}
const Authors: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KAU)
  const shot = cut(f, [[0, 'ring'], [q.s125 - 4, 'books'], [q.s126 - 4, 'judge'], [q.s127 - 4, 'settle']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'ring' && (() => {
        // # a mission card on a price scale costs a heavy weight; then a boxing ring bell: FIGHT 1 — AUTHORS
        const s124 = f >= q.s124
        return <g>
          <rect width={W} height={H} fill={s124 ? '#2A2238' : '#F4F0E8'} />
          {!s124 && <g><g transform="translate(960 560)"><rect x={-340} y={-140} width={680} height={280} rx={20} fill={CLAY} stroke={INK} strokeWidth={6} /><text y={-30} textAnchor="middle" style={BB(56)} fill="#FFFFFF">A MISSION ONLY MATTERS</text><text y={50} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={on(f, q.costs, 8)}>WHEN IT COSTS YOU</text></g><g opacity={on(f, q.fights, 8)}><Tag x={960} y={860} t="TWO BIG FIGHTS" s={0.8} fill={C.gold} /></g></g>}
          {s124 && <g><path d="M200 900 L400 500 H1520 L1720 900 Z" fill="#3A5A8A" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <path key={k} d={`M${300 - k * 40} ${560 + k * 100} H${1620 + k * 40}`} stroke="#E85A5A" strokeWidth={8} />)}
            <g transform={`translate(960 240) rotate(${Math.sin(f / 2) * 8 * (1 - on(f, q.authors + 20, 10))})`}><circle r={70} fill={C.gold} stroke={INK} strokeWidth={6} /></g>
            <g transform={`translate(960 640) scale(${pop(f, q.authors)})`}><rect x={-380} y={-70} width={760} height={140} rx={18} fill={C.paper} stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" style={BB(70)} fill={INK}>FIGHT 1 · AUTHORS</text></g></g>}
        </g>
      })()}
      {shot === 'books' && (() => {
        // # a mountain of books funnels into Claude; authors raise a lawsuit; some books in the pile stamped PIRATED
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          {Array.from({ length: 40 }, (_, k) => <rect key={k} x={140 + (k % 10) * 60} y={FL - 40 - Math.floor(k / 10) * 44} width={54} height={40} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={2} />)}
          {[3, 11, 17, 24, 36].map((k, j) => <text key={k} x={167 + (k % 10) * 60} y={FL - 12 - Math.floor(k / 10) * 44} textAnchor="middle" style={BB(18)} fill={C.red} opacity={on(f, q.pirated + j * 3, 6)} transform={`rotate(-12 ${167 + (k % 10) * 60} ${FL - 20 - Math.floor(k / 10) * 44})`}>PIRATED</text>)}
          <Asst x={960} y={300} s={0.6} f={f} />
          {Array.from({ length: 5 }, (_, k) => { const t = ((f - q.s125) / 30 + k / 5) % 1; return <rect key={k} x={lerp(400, 900, t)} y={lerp(700, 360, t)} width={40} height={30} fill={MINI_C[k]} stroke={INK} strokeWidth={2} /> })}
          {['bbSara', 'plMum', 'lawyer'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s125, 'read', 'neutral'], [q.sued, 'angry', 'angry']])} at={P(1300 + k * 200, FL + 80, 0.5)} f={f} flip seed={k + 9} />)}
          <g transform={`translate(1500 360) rotate(6) scale(${pop(f, q.sued)})`}><rect x={-200} y={-80} width={400} height={160} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" style={BB(46)} fill={INK}>LAWSUIT</text><text y={40} textAnchor="middle" style={BB(30)} fill={C.red}>AUTHORS v. ANTHROPIC</text></g>
          <Tag x={600} y={90} t="TRAINED ON A HUGE NUMBER OF BOOKS" s={0.6} fill={C.paper} o={on(f, q.books, 8)} />
        </g>
      })()}
      {shot === 'judge' && (() => {
        // # a courtroom bench: gavel; left card FAIR USE ✓ (training), right card PIRATED COPIES → TRIAL
        return <g>
          <rect width={W} height={H} fill="#5A3A2A" />
          <rect x={300} y={360} width={1320} height={720} fill="#8A5A3A" stroke={INK} strokeWidth={8} />
          <Mini x={960} y={360} s={4} c="#1A1A20" />
          <g transform={`translate(1240 300) rotate(${-30 + 30 * on(f, q.ruled, 6) - 30 * on(f, q.ruled + 10, 6)})`}><rect x={-20} y={-10} width={160} height={20} fill="#6A3A20" stroke={INK} strokeWidth={4} /><rect x={120} y={-40} width={60} height={80} rx={10} fill="#6A3A20" stroke={INK} strokeWidth={4} /></g>
          <Calendar x={220} y={200} top="IN" big="2025" c={C.red} s={0.7} />
          <g transform="translate(640 700)" opacity={on(f, q.fair, 8)}><rect x={-280} y={-110} width={560} height={220} rx={16} fill="#E8FFE0" stroke={INK} strokeWidth={6} /><text y={-30} textAnchor="middle" style={BB(40)} fill={INK}>TRAINING ON BOOKS</text><text y={50} textAnchor="middle" style={BB(60)} fill="#2A8A4A">FAIR USE ✓</text></g>
          <g transform="translate(1280 700)" opacity={on(f, q.claims, 8)}><rect x={-280} y={-110} width={560} height={220} rx={16} fill="#FFE8E0" stroke={INK} strokeWidth={6} /><text y={-30} textAnchor="middle" style={BB(40)} fill={INK}>PIRATED COPIES</text><text y={50} textAnchor="middle" style={BB(60)} fill={C.red} opacity={on(f, q.trial, 8)}>→ TRIAL</text></g>
        </g>
      })()}
      {shot === 'settle' && (() => {
        // # a handshake over the table; a $1.5B cheque slides across
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={760} width={W} height={60} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Cast who="msFounderA" pose={act(f, [[q.s127, 'idle', 'neutral'], [q.settle, 'handshake', 'neutral']])} at={P(780, 1020, 0.75)} f={f} seed={2} />
          <Cast who="lawyer" pose={act(f, [[q.s127, 'idle', 'neutral'], [q.settle, 'handshake', 'neutral']])} at={P(1140, 1020, 0.75)} f={f} flip seed={4} />
          <g transform={`translate(${lerp(500, 960, on(f, q.pay, 20))} 300) rotate(-4)`}><rect x={-300} y={-100} width={600} height={200} rx={8} fill="#E8F8E0" stroke={INK} strokeWidth={5} /><text x={-260} y={-40} style={BB(30)} fill={C.grey}>PAY TO THE AUTHORS</text><text y={60} textAnchor="middle" style={BB(110)} fill="#2A8A4A" opacity={0.35 + 0.65 * on(f, q.one, 8)}>$1.5B</text></g>
          <Tag x={960} y={80} t="ANTHROPIC CHOSE TO SETTLE" s={0.8} fill={C.paper} o={on(f, q.chose, 8)} />
        </g>
      })()}
      <WGrade id="ada" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s124} /><Flash f={f} at={q.s125 - 4} /><Flash f={f} at={q.s126 - 4} /><Flash f={f} at={q.s127 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-pentagon (s128–s135)
const KPE = {
  s128: 's128', second: 's128:second', fight: 's128:fight', us: 's128:us', government: 's128:government',
  s129: 's129', won: 's129:won', twoyear: 's129:twoyear', pentagon: 's129:pentagon', contract: 's129:contract', worth: 's129:worth', two: 's129:two', hundred: 's129:hundred', million: 's129:million',
  s130: 's130', kept: 's130:kept', limits: 's130:limits', must: 's130:must', used: 's130:used', mass: 's130:mass', surveillance: 's130:surveillance', americans: 's130:americans', fully: 's130:fully', autonomous: 's130:autonomous', weapons: 's130:weapons',
  s131: 's131', february: 's131:february', government131: 's131:government', demanded: 's131:demanded', drop: 's131:drop', limits131: 's131:limits', said: 's131:said', no: 's131:no',
  s132: 's132', president: 's132:president', ordered: 's132:ordered', federal: 's132:federal', stop: 's132:stop', technology: 's132:technology', pentagon132: 's132:pentagon', labelled: 's132:labelled', risk: 's132:risk', supply: 's132:supply', chain: 's132:chain',
  s133: 's133', took: 's133:took', court: 's133:court',
  s134: 's134', largely: 's134:largely', sided: 's134:sided', appeals: 's134:appeals', upheld: 's134:upheld', labels: 's134:labels', asked: 's134:asked', full: 's134:full', again: 's134:again',
  s135: 's135', fight135: 's135:fight', still: 's135:still', going: 's135:going', ready: 's135:ready', biggest: 's135:biggest', step: 's135:step',
}
const Pentagon: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KPE)
  const shot = cut(f, [[0, 'contract'], [q.s130 - 4, 'limits'], [q.s131 - 4, 'demand'], [q.s132 - 4, 'ban'], [q.s133 - 4, 'court'], [q.s135 - 4, 'ongoing']] as [number, string][])
  const FL = 940
  const Pent = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -200 L190 -62 L118 162 H-118 L-190 -62 Z" fill="#B8B0A0" stroke={INK} strokeWidth={8} /><path d="M0 -100 L95 -31 L59 81 H-59 L-95 -31 Z" fill="#8A9A70" stroke={INK} strokeWidth={5} /></g>
  return (
    <g>
      {shot === 'contract' && (() => {
        // # a five-sided defence building; a contract scroll 2 YEARS · UP TO $200M signed; FIGHT 2 bell
        return <g>
          <Grad id="adp-sky" top="#9AB8D8" bottom="#E8EEF4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A9A70" />
          <Pent x={560} y={620} s={1.4} />
          <Calendar x={1700} y={200} top="IN" big="2025" c={C.red} s={0.7} />
          <g transform={`translate(1300 560) rotate(4) scale(${pop(f, q.contract)})`}><rect x={-260} y={-200} width={520} height={400} fill="#FFF8E4" stroke={INK} strokeWidth={6} /><text y={-130} textAnchor="middle" style={BB(46)} fill={INK}>PENTAGON CONTRACT</text><text y={-50} textAnchor="middle" style={BB(40)} fill={C.grey}>2 YEARS</text><text y={50} textAnchor="middle" style={BB(70)} fill="#2A8A4A" opacity={on(f, q.hundred, 8)}>UP TO $200M</text><path d={`M-160 140 Q-80 ${110 + Math.sin(f / 3) * 10} 0 140 T160 140`} stroke="#2A3A8A" strokeWidth={5} fill="none" opacity={on(f, q.won, 8)} /></g>
          <Tag x={960} y={90} t="FIGHT 2 · THE U.S. GOVERNMENT" s={0.8} fill={C.gold} o={on(f, q.second, 8)} />
        </g>
      })()}
      {shot === 'limits' && (() => {
        // # two red stop signs planted beside Claude: NO MASS SURVEILLANCE OF AMERICANS · NO FULLY AUTONOMOUS WEAPONS
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <Asst x={960} y={420} s={0.8} f={f} />
          {[['NO MASS SURVEILLANCE', 'OF AMERICANS', q.mass], ['NO FULLY AUTONOMOUS', 'WEAPONS', q.fully]].map(([a, b, at], k) => <g key={a as string} transform={`translate(${440 + k * 1040} ${FL})`}><path d="M0 0 V-340" stroke="#6A6A70" strokeWidth={14} /><g transform={`translate(0 -500) scale(${pop(f, at as number)})`}><path d="M-80 -194 H80 L194 -80 V80 L80 194 H-80 L-194 80 V-80 Z" fill={C.red} stroke="#FFFFFF" strokeWidth={12} /><text y={-10} textAnchor="middle" style={BB(32)} fill="#FFFFFF">{a as string}</text><text y={40} textAnchor="middle" style={BB(32)} fill="#FFFFFF">{b as string}</text></g></g>)}
          <Tag x={960} y={90} t="BUT IT KEPT TWO LIMITS" s={0.8} fill={C.paper} o={on(f, q.kept, 8)} />
        </g>
      })()}
      {shot === 'demand' && (() => {
        // # Feb 2026: a giant hand from the defence building reaches for the stop signs; the founder plants feet: NO
        return <g>
          <Grad id="add-sky" top="#5A4A6A" bottom="#C8A8A0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#6A6A60" />
          <Pent x={1500} y={500} s={1.1} />
          <g transform={`translate(${lerp(1300, 900, on(f, q.drop, 20))} 500)`}><rect x={-200} y={-40} width={200} height={80} rx={30} fill="#E8C8A8" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <rect key={k} x={-250} y={-36 + k * 26} width={60} height={22} rx={11} fill="#E8C8A8" stroke={INK} strokeWidth={4} />)}</g>
          <Calendar x={220} y={200} top="FEBRUARY" big="2026" c={C.red} s={0.7} />
          <g transform="translate(560 640) scale(0.6)"><path d="M-80 -194 H80 L194 -80 V80 L80 194 H-80 L-194 80 V-80 Z" fill={C.red} stroke="#FFFFFF" strokeWidth={12} /></g>
          <Cast who="msFounderA" pose={act(f, [[q.s131, 'idle', 'neutral'], [q.said, 'crossNoA', 'neutral', 'crossNoB', 8]])} at={P(360, FL + 80, 0.8)} f={f} seed={2} />
          <g transform={`translate(360 260) scale(${pop(f, q.no)})`}><rect x={-120} y={-70} width={240} height={140} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={34} textAnchor="middle" style={BB(110)} fill={C.red}>NO</text></g>
          <Tag x={1100} y={90} t="DROP THOSE LIMITS" s={0.7} fill={C.paper} o={on(f, q.demanded, 8)} />
        </g>
      })()}
      {shot === 'ban' && (() => {
        // # government building doors slam on the Claude card (STOP USING IT); a big red stamp SUPPLY-CHAIN RISK
        return <g>
          <rect width={W} height={H} fill="#EEE8E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A090" />
          {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${240 + k * 300} ${FL})`}><path d="M-120 -340 L0 -400 L120 -340 Z" fill="#D8D0C0" stroke={INK} strokeWidth={4} /><rect x={-110} y={-340} width={220} height={340} fill="#F4EEE4" stroke={INK} strokeWidth={4} /><rect x={-50} y={-160} width={100 * (1 - on(f, q.stop + k * 4, 8)) + 0} height={160} fill="#5A6070" /><rect x={-50} y={-160} width={100} height={160} fill="none" stroke={INK} strokeWidth={4} /><text y={-370} textAnchor="middle" style={BB(20)} fill={INK}>FEDERAL AGENCY</text></g>)}
          <Asst x={1560} y={460} s={0.6} f={f} />
          <g transform={`translate(1560 460) rotate(-14) scale(${pop(f, q.risk)})`}><rect x={-300} y={-70} width={600} height={140} rx={10} fill="none" stroke={C.red} strokeWidth={12} /><text y={-6} textAnchor="middle" style={BB(46)} fill={C.red}>SUPPLY-CHAIN</text><text y={50} textAnchor="middle" style={BB(46)} fill={C.red}>RISK</text></g>
          <Tag x={760} y={100} t="ORDER: FEDERAL AGENCIES STOP USING ANTHROPIC'S TECHNOLOGY" s={0.5} fill={C.paper} o={on(f, q.ordered, 8)} />
        </g>
      })()}
      {shot === 'court' && (() => {
        // # a courthouse with three steps: COURT 1 (largely sided ✓) → APPEALS (upheld one label ✗) → FULL COURT (?)
        const steps = [['A COURT', 'LARGELY SIDED WITH ANTHROPIC', q.largely, '#B8F0A0'], ['APPEALS COURT', 'UPHELD ONE RISK LABEL', q.upheld, '#FFD0C8'], ['FULL COURT', 'ASKED TO LOOK AGAIN', q.full, '#FFF0C8']] as [string, string, number, string][]
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <g transform="translate(960 380)"><path d="M-520 -140 L0 -280 L520 -140 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} /><rect x={-500} y={-140} width={1000} height={60} fill="#F4EEE4" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-450 + k * 180} y={-80} width={60} height={240} fill="#F4EEE4" stroke={INK} strokeWidth={4} />)}<text y={-120} textAnchor="middle" style={BB(40)} fill={INK} opacity={on(f, q.court, 8)}>COURT</text></g>
          {f >= q.s134 && steps.map(([a, b, at, col], k) => <g key={a} transform={`translate(${360 + k * 600} 780)`} opacity={0.3 + 0.7 * on(f, at, 8)}><rect x={-270} y={-110} width={540} height={220} rx={16} fill={col} stroke={INK} strokeWidth={6} /><text y={-30} textAnchor="middle" style={BB(46)} fill={INK}>{a}</text><text y={40} textAnchor="middle" style={BB(32)} fill={INK}>{b}</text>{k < 2 && <path d="M280 0 H320" stroke={INK} strokeWidth={8} />}</g>)}
          {f < q.s134 && <Tag x={960} y={800} t="ANTHROPIC TOOK IT TO COURT" s={0.8} fill={C.paper} o={on(f, q.took, 8)} />}
        </g>
      })()}
      {shot === 'ongoing' && (() => {
        // # an hourglass still running beside the fight, while far off a staircase leads up to a STOCK EXCHANGE door
        return <g>
          <Grad id="ado-sky" top="#FFC89A" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform="translate(460 600)"><path d="M-120 -220 H120 L10 0 L120 220 H-120 L-10 0 Z" fill="#BDE6FF" opacity={0.5} stroke={INK} strokeWidth={6} /><path d={`M-90 ${-200 + ((f / 3) % 120)} H90 L10 -10 H-10 Z`} fill={C.gold} /><path d="M-100 210 H100 L60 140 H-60 Z" fill={C.gold} /><rect x={-4} y={-10} width={8} height={160} fill={C.gold} /></g>
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={900 + k * 140} y={FL - (k + 1) * 70} width={140} height={(k + 1) * 70} fill="#E8D8C8" stroke={INK} strokeWidth={4} />)}
          <g transform="translate(1680 520)"><rect x={-100} y={-200} width={200} height={200} fill="#5A6070" stroke={INK} strokeWidth={6} /><text y={-230} textAnchor="middle" style={BB(36)} fill={INK}>STOCK EXCHANGE</text></g>
          <Asst x={lerp(980, 1500, span(f, q.ready, q.step + 20))} y={lerp(800, 400, span(f, q.ready, q.step + 20))} s={0.35} f={f} />
          <Tag x={760} y={100} t="THAT FIGHT IS STILL GOING ON…" s={0.65} fill={C.paper} o={on(f, q.still, 8)} />
          <Tag x={1300} y={200} t="…AS IT GETS READY FOR ITS BIGGEST STEP YET" s={0.55} fill={C.gold} o={on(f, q.biggest, 8)} />
        </g>
      })()}
      <WGrade id="adp" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s130 - 4} /><Flash f={f} at={q.s131 - 4} /><Flash f={f} at={q.s132 - 4} /><Flash f={f} at={q.s133 - 4} /><Flash f={f} at={q.s135 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-ipo (s136–s141)
const KI = {
  s136: 's136', step: 's136:step', called: 's136:called', ipo: 's136:ipo', initial: 's136:initial', public: 's136:public', offering: 's136:offering',
  s137: 's137', until: 's137:until', shares: 's137:shares', only: 's137:only', owned: 's137:owned', privately: 's137:privately', founders: 's137:founders', staff: 's137:staff', investors: 's137:investors', met: 's137:met',
  s138: 's138', ipo138: 's138:ipo', sells: 's138:sells', new: 's138:new', stock: 's138:stock', exchange: 's138:exchange', anyone: 's138:anyone', buy: 's138:buy', sell: 's138:sell', other: 's138:other',
  s139: 's139', plan: 's139:plan',
  s140: 's140', wants: 's140:wants', eight: 's140:eight', twentyfive: 's140:twentyfive', million: 's140:million', seventy: 's140:seventy', seventyeight: 's140:seventyeight', each: 's140:each', nasdaq: 's140:nasdaq', letters: 's140:letters', ant: 's140:ant',
  s141: 's141', most: 's141:most', new141: 's141:new', sold: 's141:sold', itself: 's141:itself',
}
const Ipo: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KI)
  const shot = cut(f, [[0, 'word'], [q.s137 - 4, 'private'], [q.s138 - 4, 'public'], [q.s139 - 4, 'board'], [q.s141 - 4, 'new']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'word' && (() => {
        // # three big letters I · P · O drop, each unfolding into its word
        const w = [['I', 'INITIAL', q.initial], ['P', 'PUBLIC', q.public], ['O', 'OFFERING', q.offering]] as [string, string, number][]
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          {w.map(([l, word, at], k) => <g key={l} transform={`translate(${420 + k * 540} ${lerp(-200, 480, on(f, q.ipo + k * 4, 14))})`}><rect x={-200} y={-200} width={400} height={400} rx={30} fill={[CLAY, C.gold, '#5AA8E8'][k]} stroke={INK} strokeWidth={8} /><text y={80} textAnchor="middle" style={BB(260)} fill="#FFFFFF">{l}</text><text y={300} textAnchor="middle" style={BB(60)} fill="#FFFFFF" opacity={on(f, at, 8)}>{word}</text></g>)}
        </g>
      })()}
      {shot === 'private' && (() => {
        // # a private room behind a velvet rope: founders, staff, investors hold share certificates; the public outside
        return <g>
          <rect width={W} height={H} fill="#F4EEE4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <rect x={80} y={160} width={1100} height={780} fill="#E8DCC8" stroke={INK} strokeWidth={8} /><text x={630} y={230} textAnchor="middle" style={BB(46)} fill={INK}>PRIVATE · UNTIL NOW</text>
          {[['msFounderA', q.founders, 'FOUNDERS'], ['coder', q.staff, 'STAFF'], ['lawyer', q.investors, 'INVESTORS']].map(([w, at, t], k) => <g key={t as string}><Cast who={w as string} pose={act(f, [[q.s137, 'hold', 'smiling']])} at={P(300 + k * 330, FL + 80, 0.6)} f={f} seed={k + 2} /><Tag x={300 + k * 330} y={330} t={t as string} s={0.5} fill={C.paper} o={0.3 + 0.7 * on(f, at as number, 8)} /></g>)}
          <path d="M1220 720 Q1300 760 1380 720 Q1460 760 1540 720" stroke="#8A2A2A" strokeWidth={14} fill="none" /><rect x={1210} y={700} width={20} height={240} fill={C.gold} /><rect x={1530} y={700} width={20} height={240} fill={C.gold} />
          {Array.from({ length: 4 }, (_, k) => <Mini key={k} x={1300 + k * 140} y={FL + 60} s={2.8} c={MINI_C[k + 3]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}
        </g>
      })()}
      {shot === 'public' && (() => {
        // # the rope drops; new shares flow onto an exchange board; anyone buys/sells — tickets hop between people
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Board x={960} y={260} w={1100} h={260} c="#0A1E2A"><text x={0} y={-60} textAnchor="middle" style={BB(46)} fill="#9AF0E0">STOCK EXCHANGE</text>{Array.from({ length: 6 }, (_, k) => <text key={k} x={-460 + k * 184} y={50} style={BB(40)} fill={k % 2 ? '#5AE08A' : '#FF8A7A'}>{['▲', '▼'][k % 2]} {((k * 37 + Math.floor(f / 10)) % 90 + 10).toFixed(0)}</text>)}</Board>
          {Array.from({ length: 10 }, (_, k) => <Mini key={k} x={160 + k * 180} y={FL + 50} s={3} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.anyone + k, 6) * 0.7 + 0.3} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} />)}
          {f > q.buy && Array.from({ length: 4 }, (_, k) => { const t = ((f - q.buy) / 28 + k / 4) % 1; const a = 160 + k * 360; return <rect key={k} x={lerp(a, a + 180, t) - 30} y={760 - Math.sin(t * Math.PI) * 140} width={60} height={40} rx={6} fill={CLAY} stroke={INK} strokeWidth={3} /> })}
          <Tag x={960} y={520} t="NEW SHARES — ANYONE CAN BUY AND SELL THEM" s={0.6} fill={C.paper} o={on(f, q.new, 8)} />
        </g>
      })()}
      {shot === 'board' && (() => {
        // # the plan as a ticker panel: ~825M SHARES · $70–$78 EACH · NASDAQ · ANT
        const rows = [['SHARES', '~825 MILLION', q.twentyfive], ['PRICE', '$70 – $78 EACH', q.seventyeight], ['EXCHANGE', 'NASDAQ', q.nasdaq], ['TICKER', 'ANT', q.ant]] as [string, string, number][]
        return <g>
          <rect width={W} height={H} fill="#141A28" />
          <Tag x={960} y={100} t="HERE'S ANTHROPIC'S PLAN" s={0.8} fill={C.paper} o={on(f, q.plan, 8)} />
          {rows.map(([a, b, at], k) => <g key={a} transform={`translate(960 ${300 + k * 170})`} opacity={0.25 + 0.75 * on(f, at, 8)}><rect x={-640} y={-64} width={1280} height={128} rx={14} fill="#0A1E2A" stroke="#5AE0C8" strokeWidth={4} /><text x={-600} y={18} style={BB(50)} fill="#9AF0E0">{a}</text><text x={600} y={22} textAnchor="end" style={BB(76)} fill={C.gold}>{b}</text></g>)}
        </g>
      })()}
      {shot === 'new' && (() => {
        // # a printing press stamps fresh share certificates out of the Anthropic building — most are NEW, sold by itself
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <Lab x={520} y={FL} s={0.7} sign="ANTHROPIC" col="#F2E6DA" />
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.s141) / 36 + k / 6) % 1; return <g key={k} transform={`translate(${lerp(820, 1700, t)} ${760 - Math.sin(t * Math.PI) * 120}) rotate(${t * 20})`}><rect x={-70} y={-46} width={140} height={92} rx={6} fill="#FFFDF0" stroke="#C8A040" strokeWidth={5} /><text y={10} textAnchor="middle" style={BB(28)} fill={CLAY}>NEW</text></g> })}
          <Tag x={1240} y={300} t="MOST ARE NEW SHARES — SOLD BY ANTHROPIC ITSELF" s={0.55} fill={C.paper} o={on(f, q.most, 8)} />
        </g>
      })()}
      <WGrade id="adi" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s137 - 4} /><Flash f={f} at={q.s138 - 4} /><Flash f={f} at={q.s139 - 4} /><Flash f={f} at={q.s141 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-price (s142–s147)
const KPR = {
  s142: 's142', sell: 's142:sell', middle: 's142:middle', range: 's142:range', seventyfour: 's142:seventyfour', about: 's142:about', sixtyone: 's142:sixtyone', billion: 's142:billion', shares: 's142:shares',
  s143: 's143', top: 's143:top', google: 's143:google', agreed: 's143:agreed', buy: 's143:buy', ten: 's143:ten', more: 's143:more', same: 's143:same', price: 's143:price',
  s144: 's144', money: 's144:money', meant: 's144:meant', computer: 's144:computer', power: 's144:power', staff: 's144:staff',
  s145: 's145', reports: 's145:reports', final: 's145:final', set: 's145:set', november: 's145:november', eighteenth: 's145:eighteenth', trading: 's145:trading', next: 's145:next', day: 's145:day',
  s146: 's146', seventy: 's146:seventy', seventyeight: 's146:seventyeight', counting: 's146:counting', exist: 's146:exist', sale: 's146:sale', whole: 's146:whole', valued: 's146:valued', nine: 's146:nine', sixteen: 's146:sixteen', one: 's146:one', trillion: 's146:trillion',
  s147: 's147', price147: 's147:price', isn: "s147:isn't", final147: 's147:final', could: 's147:could', change: 's147:change',
}
const Price: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KPR)
  const shot = cut(f, [[0, 'middle'], [q.s143 - 4, 'google'], [q.s144 - 4, 'use'], [q.s145 - 4, 'dates'], [q.s146 - 4, 'value'], [q.s147 - 4, 'pencil']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'middle' && (() => {
        // # a price slider $70 ——●—— $78 settles at $74; a money pile grows to ≈ $61B
        const t = span(f, q.middle, q.seventyfour + 10)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(960 300)"><path d="M-600 0 H600" stroke={INK} strokeWidth={14} strokeLinecap="round" /><text x={-640} y={80} style={BB(56)} fill={INK}>$70</text><text x={560} y={80} style={BB(56)} fill={INK}>$78</text><g transform={`translate(${lerp(-600, 0, t) + Math.sin(f / 4) * 6 * (1 - t)} 0)`}><circle r={44} fill={CLAY} stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(56)} fill={CLAY} opacity={on(f, q.seventyfour, 8)}>$74</text></g></g>
          <g transform="translate(960 940)">{Array.from({ length: Math.round(on(f, q.sixtyone, 30) * 24) }, (_, k) => <rect key={k} x={-300 + (k % 6) * 100} y={-40 - Math.floor(k / 6) * 44} width={96} height={40} rx={4} fill="#9ACF8A" stroke={INK} strokeWidth={2} />)}</g>
          <Tag x={960} y={600} t="≈ $61 BILLION OF SHARES" s={0.8} fill={C.gold} o={on(f, q.sixtyone, 8)} />
          <Tag x={960} y={120} t="SELL AT THE MIDDLE OF THAT RANGE" s={0.65} fill={C.paper} o={on(f, q.middle, 8)} />
        </g>
      })()}
      {shot === 'google' && (() => {
        // # on top of that, a GOOGLE tower adds a $10B block at the same $74
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <g transform="translate(1500 940)"><rect x={-180} y={-640} width={360} height={640} fill="#F4F4F8" stroke={INK} strokeWidth={6} /><text y={-560} textAnchor="middle" style={BB(50)} fill="#4A80E8">GOOGLE</text>{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-140 + (k % 2) * 160} y={-480 + Math.floor(k / 2) * 80} width={120} height={50} fill={['#E85A5A', '#E8C84A', '#5AC88A', '#5AA8E8'][k % 4]} opacity={0.5} />)}</g>
          <g transform="translate(700 940)">{Array.from({ length: 24 }, (_, k) => <rect key={k} x={-300 + (k % 6) * 100} y={-40 - Math.floor(k / 6) * 44} width={96} height={40} rx={4} fill="#9ACF8A" stroke={INK} strokeWidth={2} />)}<g transform={`translate(${lerp(800, 0, on(f, q.buy, 20))} ${-220})`}>{Array.from({ length: 4 }, (_, k) => <rect key={k} x={-300 + k * 150} y={-40} width={140} height={40} rx={4} fill={C.gold} stroke={INK} strokeWidth={2} />)}</g></g>
          <Tag x={700} y={460} t="$61B" s={0.7} fill={C.paper} /><Tag x={1100} y={300} t="+ $10B MORE · SAME PRICE" s={0.65} fill={C.gold} o={on(f, q.ten, 8)} />
        </g>
      })()}
      {shot === 'use' && (() => {
        // # the money splits two ways: a data-center rack wall and a row of new desks
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform="translate(960 220)"><circle r={90} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill={INK}>$</text></g>
          <path d="M900 300 Q700 420 520 520 M1020 300 Q1220 420 1400 520" stroke={C.gold} strokeWidth={16} fill="none" strokeDasharray="30 20" strokeDashoffset={-f * 3} />
          <g opacity={on(f, q.computer, 8)}>{Array.from({ length: 3 }, (_, k) => <g key={k} transform={`translate(${380 + k * 140} ${FL})`}><rect x={-60} y={-360} width={120} height={360} fill="#2A3444" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, j) => <circle key={j} cx={-30 + (j % 2) * 60} cy={-320 + Math.floor(j / 2) * 80} r={10} fill={(f / 5 + j + k) % 3 < 1 ? '#5AE08A' : '#9AF0E0'} />)}</g>)}<Tag x={520} y={480} t="MORE COMPUTER POWER" s={0.55} fill={C.paper} /></g>
          <g opacity={on(f, q.staff, 8)}>{Array.from({ length: 3 }, (_, k) => <g key={k}><rect x={1220 + k * 160} y={800} width={130} height={20} fill={C.wood} stroke={INK} strokeWidth={4} /><Mini x={1285 + k * 160} y={FL + 40} s={2.6} c={MINI_C[k + 2]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} /></g>)}<Tag x={1400} y={480} t="MORE STAFF" s={0.55} fill={C.paper} /></g>
        </g>
      })()}
      {shot === 'dates' && (() => {
        // # two calendar pages: NOV 18 PRICE SET → NOV 19 TRADING STARTS (a bell rings)
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <g transform={`translate(640 520) scale(${0.85 + 0.15 * pop(f, q.november)})`}><Calendar x={0} y={0} top="NOVEMBER" big="18" c={C.red} s={2.2} /><Tag x={0} y={300} t="FINAL PRICE SET" s={0.6} fill={C.paper} /></g>
          <path d="M880 520 H1040" stroke={INK} strokeWidth={10} /><path d="M1020 500 L1050 520 L1020 540" stroke={INK} strokeWidth={10} fill="none" />
          <g transform={`translate(1300 520) scale(${0.85 + 0.15 * pop(f, q.next)})`} opacity={0.4 + 0.6 * on(f, q.next, 8)}><Calendar x={0} y={0} top="NEXT DAY" big="19" c="#2A8A4A" s={2.2} /><Tag x={0} y={300} t="TRADING STARTS" s={0.6} fill="#B8F0A0" /><g transform={`translate(260 -220) rotate(${Math.sin(f / 2) * 14 * on(f, q.trading, 6)})`}><path d="M-50 40 Q-50 -50 0 -60 Q50 -50 50 40 Z" fill={C.gold} stroke={INK} strokeWidth={5} /></g></g>
          <Tag x={960} y={100} t="REPORTS SAY…" s={0.7} fill={C.paper} o={on(f, q.reports, 8)} />
        </g>
      })()}
      {shot === 'value' && (() => {
        // # share price × every share after the sale → a range bar ≈ $916B … $1.02 TRILLION
        const t = span(f, q.nine, q.trillion + 10)
        return <g>
          <rect width={W} height={H} fill="#1E1A2A" />
          <text x={960} y={260} textAnchor="middle" style={BB(80)} fill="#FFFFFF" opacity={on(f, q.counting, 8)}>$70–$78 × ALL SHARES AFTER THE SALE</text>
          <g transform="translate(960 600)"><rect x={-700} y={-60} width={1400} height={120} rx={60} fill="#2E2A3E" stroke="#5A5470" strokeWidth={6} /><rect x={-700 + 1400 * 0.15} y={-60} width={1400 * 0.7 * t} height={120} rx={60} fill={CLAY} /><text x={-700 + 1400 * 0.15} y={150} textAnchor="middle" style={BB(66)} fill={C.gold} opacity={on(f, q.sixteen, 8)}>≈ $916B</text><text x={-700 + 1400 * 0.85} y={150} textAnchor="middle" style={BB(66)} fill={C.gold} opacity={on(f, q.trillion, 8)}>$1.02 TRILLION</text></g>
          <Tag x={960} y={100} t="THE WHOLE COMPANY WOULD BE VALUED AT ABOUT…" s={0.6} fill={C.paper} o={on(f, q.whole, 8)} />
        </g>
      })()}
      {shot === 'pencil' && (() => {
        // # the range is written in pencil; an eraser wiggles over it — NOT FINAL, COULD STILL CHANGE
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(960 520)"><rect x={-640} y={-200} width={1280} height={400} fill="#FFFDF4" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(110)} fill="#8A8A90">$70 – $78 A SHARE</text></g>
          <g transform={`translate(${960 + Math.sin(f / 4) * 200 * on(f, q.change, 8)} 520) rotate(30)`}><rect x={-30} y={-260} width={60} height={300} fill="#F2C84A" stroke={INK} strokeWidth={5} /><rect x={-30} y={-300} width={60} height={50} fill="#F4A0A0" stroke={INK} strokeWidth={5} /><path d="M-30 40 L0 100 L30 40 Z" fill="#E8C8A0" stroke={INK} strokeWidth={5} /></g>
          <Tag x={960} y={880} t="THAT PRICE ISN'T FINAL — IT COULD STILL CHANGE" s={0.65} fill="#FFD0C8" o={on(f, q.final147, 8)} />
        </g>
      })()}
      <WGrade id="adr" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s143 - 4} /><Flash f={f} at={q.s144 - 4} /><Flash f={f} at={q.s145 - 4} /><Flash f={f} at={q.s146 - 4} /><Flash f={f} at={q.s147 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-end (s148–s154)
const KE = {
  s148: 's148', put: 's148:put', whole: 's148:whole', story: 's148:story', together: 's148:together',
  s149: 's149', less: 's149:less', six: 's149:six', small: 's149:small', group: 's149:group', researchers: 's149:researchers', left: 's149:left', openai: 's149:openai', build: 's149:build', safety: 's149:safety', center: 's149:center',
  s150: 's150', built: 's150:built', claude: 's150:claude', trained: 's150:trained', written: 's150:written', rulebook: 's150:rulebook', sold: 's150:sold', mostly: 's150:mostly', businesses: 's150:businesses',
  s151: 's151', sales: 's151:sales', fortyone: 's151:fortyone', million: 's151:million', pace: 's151:pace', eightyone: 's151:eightyone', billion: 's151:billion',
  s152: 's152', every: 's152:every', earns: 's152:earns', spends: 's152:spends', four: 's152:four', down: 's152:down', thousand: 's152:thousand', forty: 's152:forty',
  s153: 's153', still: 's153:still', fighting: 's153:fighting', limits: 's153:limits', own: 's153:own', ai: 's153:ai',
  s154: 's154', next: 's154:next', week: 's154:week', first: 's154:first', public: 's154:public', decide: 's154:decide', worth: 's154:worth',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'road'], [q.s151 - 4, 'nums'], [q.s153 - 4, 'signs'], [q.s154 - 4, 'crowd']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'road' && (() => {
        // # the 7-stop road from the hook again, now lit: the card travels past OLD LAB → SAFETY → CLAUDE + RULEBOOK → BUSINESSES
        const stops = [['LEFT OPENAI', q.left], ['SAFETY AT THE CENTRE', q.safety], ['BUILT CLAUDE', q.built], ['A WRITTEN RULEBOOK', q.rulebook], ['SOLD TO BUSINESSES', q.businesses]] as [string, number][]
        const pts = stops.map((_, k) => [220 + k * 370, 780 - Math.sin(k * 1.1) * 160])
        const t = clamp01(span(f, q.less, q.businesses + 20)) * 4
        const i = Math.min(3, Math.floor(t)); const u = t - i
        return <g>
          <Grad id="ade-sky" top="#FFB880" bottom="#FFF0DC" />
          <path d="M0 640 Q480 540 960 610 T1920 500 V1080 H0 Z" fill="#B8D890" />
          <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} stroke="#D8B080" strokeWidth={56} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {stops.map(([s, at], k) => <g key={s} transform={`translate(${pts[k][0]} ${pts[k][1] - 30})`} opacity={0.35 + 0.65 * on(f, at, 8)}><path d="M0 0 V-120" stroke={C.wood2} strokeWidth={8} /><g transform={`translate(0 ${-150 - (k % 2) * 80})`}><rect x={-160} y={-34} width={320} height={68} rx={10} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill={INK}>{s}</text></g></g>)}
          <Asst x={lerp(pts[i][0], pts[i + 1][0], u)} y={lerp(pts[i][1], pts[i + 1][1], u) - 70} s={0.25} f={f} />
          <Tag x={960} y={90} t={f >= q.s149 ? 'LESS THAN SIX YEARS AGO…' : "LET'S PUT THE WHOLE STORY TOGETHER"} s={0.7} fill={C.paper} o={on(f, f >= q.s149 ? q.less : q.put, 8)} />
        </g>
      })()}
      {shot === 'nums' && (() => {
        // # two big before/after cards flip: SALES $41M → ~$81B PACE; SPEND PER $100: $1,440 → $104
        const s152 = f >= q.s152
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          {[[s152 ? '$1,440' : '$41M', s152 ? 'SPENT PER $100 · 2023' : 'A YEAR · 2023', s152 ? q.thousand : q.fortyone, '#E85A5A'], [s152 ? '$104' : '~$81B', s152 ? 'SPENT PER $100 · NOW' : 'A YEAR · TODAY\'S PACE', s152 ? q.four : q.eightyone, s152 ? '#5AC88A' : C.gold]].map(([big, small, at, col], k) => <g key={k} transform={`translate(${520 + k * 880} 540) scale(${0.85 + 0.15 * pop(f, at as number)})`}><rect x={-340} y={-220} width={680} height={440} rx={24} fill="#2A3040" stroke={col as string} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(150)} fill={col as string}>{big as string}</text><text y={150} textAnchor="middle" style={BB(40)} fill="#FFFFFF">{small as string}</text></g>)}
          <path d="M890 540 H1030" stroke="#FFFFFF" strokeWidth={12} /><path d="M1010 510 L1050 540 L1010 570" stroke="#FFFFFF" strokeWidth={12} fill="none" />
          <Tag x={960} y={100} t={s152 ? 'FOR EVERY $100 IT EARNS' : 'ITS SALES'} s={0.75} fill={C.paper} />
        </g>
      })()}
      {shot === 'signs' && (() => {
        // # the two red stop signs still planted beside Claude, a storm cloud overhead — STILL FIGHTING
        return <g>
          <Grad id="ads-sky" top="#5A5A7A" bottom="#C8B8C8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A8A80" />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={760 + k * 200} cy={180 + (k % 2) * 30} rx={180} ry={80} fill="#4A4A60" />)}
          {(f / 20) % 3 < 0.3 && <path d="M940 240 L900 360 L960 360 L910 480" stroke="#FFE88A" strokeWidth={10} fill="none" />}
          <Asst x={960} y={620} s={0.7} f={f} />
          {[0, 1].map((k) => <g key={k} transform={`translate(${520 + k * 880} ${FL})`}><path d="M0 0 V-300" stroke="#6A6A70" strokeWidth={14} /><g transform="translate(0 -420)"><path d="M-70 -170 H70 L170 -70 V70 L70 170 H-70 L-170 70 V-70 Z" fill={C.red} stroke="#FFFFFF" strokeWidth={10} /><text y={14} textAnchor="middle" style={BB(40)} fill="#FFFFFF">LIMIT</text></g></g>)}
          <Tag x={960} y={1000} t="STILL FIGHTING OVER THE LIMITS IT SET FOR ITS OWN AI" s={0.6} fill={C.paper} o={on(f, q.still, 8)} />
        </g>
      })()}
      {shot === 'crowd' && (() => {
        // # finale: a huge crowd before the exchange; a giant price tag with "?" hangs over the Anthropic building; you hold a
        //   ticket and look up — NEXT WEEK, THE PUBLIC DECIDES
        return <g>
          <Grad id="adc-sky" top="#FFB070" bottom="#FFE8C8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <Lab x={960} y={FL - 140} s={0.7} sign="ANTHROPIC" col="#F2E6DA" />
          <g transform={`translate(960 ${200 + Math.sin(f / 12) * 10}) rotate(${Math.sin(f / 18) * 4}) scale(${pop(f, q.decide)})`}><path d="M-260 -90 H200 L270 0 L200 90 H-260 Z" fill={C.gold} stroke={INK} strokeWidth={7} /><circle cx={210} cy={0} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={-30} y={50} textAnchor="middle" style={BB(150)} fill={INK}>$ ?</text></g>
          {Array.from({ length: 18 }, (_, k) => <Mini key={k} x={60 + k * 105} y={1060} s={3.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 10 * on(f, q.public, 8)} />)}
          <Cast who="hero" pose={act(f, [[q.s154, 'lookFar', 'neutral'], [q.decide, 'holdUp', 'smiling']])} at={P(1600, FL + 80, 0.78)} f={f} flip />
          <Tag x={480} y={160} t="NEXT WEEK — FOR THE FIRST TIME" s={0.6} fill={C.paper} o={on(f, q.next, 8)} />
          <Tag x={960} y={420} t="THE PUBLIC DECIDES WHAT IT'S WORTH" s={0.65} fill="#FFE8D8" o={on(f, q.worth, 8)} />
        </g>
      })()}
      <WGrade id="ade" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s151 - 4} /><Flash f={f} at={q.s152} /><Flash f={f} at={q.s153 - 4} /><Flash f={f} at={q.s154 - 4} />
    </g>
  )
}

export const ANX_D = [
  makePiece('anr-trust', 'Alive redraw, s114–s122: WHO DECIDES HOW ALL THIS MONEY GETS SPENT? — a crowd of SHARE OWNERS arrow to THE BOARD table, which arrows to THE BOSS chair; 2023 an orange banner THE LONG-TERM BENEFIT TRUST slides down over four people turning out empty pockets, badges AI SAFETY · NATIONAL SECURITY · PUBLIC POLICY; THE TRUST wires down to the board table and lifts one member out, while a SHARE PRICE chart is cut off by a red no-sign, …CAN\'T GET RICHER FROM THE SHARE PRICE; a lamp-lit table of money bags where an orange chair rises with a gold MISSION placard; OCTOBER 2026 a 5% pie slice flies into a vault FOR THE MISSION', {
    mood: 'light', Component: Trust, beats: Object.values(KT), sfx: [['s117:trust', 'pop', 0.05], ['s122:five', 'pop', 0.05]] }),
  makePiece('anr-authors', 'Alive redraw, s123–s127: an orange card A MISSION ONLY MATTERS WHEN IT COSTS YOU, TWO BIG FIGHTS; a boxing ring with a ringing bell, FIGHT 1 · AUTHORS; a mountain of coloured books (some stamped PIRATED) streams into Claude while three angry authors wave a LAWSUIT; a courtroom bench and gavel, IN 2025: TRAINING ON BOOKS — FAIR USE ✓ / PIRATED COPIES → TRIAL; a handshake over a table as a $1.5B cheque slides across, ANTHROPIC CHOSE TO SETTLE', {
    mood: 'light', Component: Authors, beats: Object.values(KAU), sfx: [['s124:authors', 'pop', 0.05], ['s127:one', 'tick', 0.05]] }),
  makePiece('anr-pentagon', 'Alive redraw, s128–s135: a five-sided defence building and a PENTAGON CONTRACT scroll 2 YEARS · UP TO $200M being signed, FIGHT 2 · THE U.S. GOVERNMENT; two red stop signs beside Claude NO MASS SURVEILLANCE OF AMERICANS / NO FULLY AUTONOMOUS WEAPONS; FEBRUARY 2026 under a purple sky a giant hand reaches from the building, DROP THOSE LIMITS, and the founder crosses arms under a big NO; four FEDERAL AGENCY doors slam as Claude gets a red SUPPLY-CHAIN RISK stamp; a courthouse then three cards A COURT · LARGELY SIDED WITH ANTHROPIC → APPEALS COURT · UPHELD ONE RISK LABEL → FULL COURT · ASKED TO LOOK AGAIN; an hourglass still running while Claude climbs stairs to a STOCK EXCHANGE door', {
    mood: 'light', Component: Pentagon, beats: Object.values(KPE), sfx: [['s131:no', 'pop', 0.05], ['s132:risk', 'tick', 0.05]] }),
  makePiece('anr-ipo', 'Alive redraw, s136–s141: three big tiles I · P · O drop onto a dark stage and unfold INITIAL · PUBLIC · OFFERING; a private room PRIVATE · UNTIL NOW with FOUNDERS, STAFF, INVESTORS holding certificates while the public waits behind a velvet rope; a STOCK EXCHANGE board of ▲▼ prices as orange tickets hop between a bouncing crowd, NEW SHARES — ANYONE CAN BUY AND SELL THEM; a ticker panel SHARES ~825 MILLION · PRICE $70 – $78 EACH · EXCHANGE NASDAQ · TICKER ANT; NEW certificates fly out of the Anthropic building', {
    mood: 'light', Component: Ipo, beats: Object.values(KI), sfx: [['s136:ipo', 'pop', 0.05], ['s140:ant', 'pop', 0.05]] }),
  makePiece('anr-price', 'Alive redraw, s142–s147: a slider from $70 to $78 settles at $74 as a green cash pile grows, ≈ $61 BILLION OF SHARES; a GOOGLE tower slides four gold blocks onto the pile, + $10B MORE · SAME PRICE; a gold $ coin splits into MORE COMPUTER POWER (blinking racks) and MORE STAFF (new desks); two big calendars NOVEMBER 18 FINAL PRICE SET → NEXT DAY 19 TRADING STARTS with a ringing bell; a dark range bar filling orange from ≈ $916B to $1.02 TRILLION; a pencilled $70 – $78 A SHARE with an eraser wiggling over it, THAT PRICE ISN\'T FINAL', {
    mood: 'light', Component: Price, beats: Object.values(KPR), sfx: [['s142:sixtyone', 'pop', 0.05], ['s146:trillion', 'pop', 0.05]] }),
  makePiece('anr-end', 'Alive redraw, s148–s154: the sunset road again, the little Claude card travelling past LEFT OPENAI · SAFETY AT THE CENTRE · BUILT CLAUDE · A WRITTEN RULEBOOK · SOLD TO BUSINESSES; two glowing cards $41M → ~$81B, then $1,440 → $104 SPENT PER $100; a storm cloud with lightning over Claude between two red LIMIT signs, STILL FIGHTING OVER THE LIMITS IT SET FOR ITS OWN AI; a bouncing crowd before the Anthropic building under a swinging gold $ ? tag as you hold up a ticket, NEXT WEEK — FOR THE FIRST TIME, THE PUBLIC DECIDES WHAT IT\'S WORTH', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s151:eightyone', 'pop', 0.05], ['s154:decide', 'pop', 0.06]] }),
]
