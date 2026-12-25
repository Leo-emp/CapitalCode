// ============================================================
// MSX part b — s27–s55.
// ms-ibm (s27–s36): 1980, a giant blue-striped tower of a computer company wants a PERSONAL computer; it needs an operating
//   system (the base layer every program stands on, drawn as a stage under actors); talks with another firm fall through
//   (a torn contract); IBM knocks on Microsoft's door; ONE PROBLEM: an empty shelf; shopping trip to a little Seattle
//   company with a box "86-DOS"; STEP 1 Dec 1980 $25,000 (right to use + sell to others), STEP 2 Jul 1981 +$50,000 to own
//   it; $75,000 total; delivered to IBM, renamed PC DOS.
// ms-msdos (s37–s43): THE CLEVER PART: the contract keeps MS-DOS in Microsoft's hands; lookalike computers pour off
//   other makers' lines; every one needs MS-DOS → a toll booth where each brand pays; whichever wins, Microsoft gets paid;
//   later the Seattle company sues — $1M settlement.
// ms-windows (s44–s48): black screen with green typed commands; Nov 1985 WINDOWS 1.0 with boxes and a mouse pointer;
//   March 1986 a stock exchange floor, $21 a share, $61M raised, the ticker climbs to $28 by close.
// ms-shares (s49–s55): imagine you bought ONE share; nine splits drawn as a pizza cut into more slices (7× doubles,
//   2× ×1.5) → 288 shares; Nov 12 2026 close $523 each → ~$150,000, before dividends.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag, Tiles, HobbyBox, BeigePC } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a big striped-blue corporate tower (the computer giant)
const Giant: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-260} y={-700} width={520} height={700} fill="#1E3A7A" stroke={INK} strokeWidth={8} />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={-260} y={-680 + k * 74} width={520} height={30} fill="#3A6AC8" />)}<rect x={-80} y={-140} width={160} height={140} fill="#BDE6FF" stroke={INK} strokeWidth={5} /></g>
)
// # a software box (retail style)
const SoftBox: React.FC<{ x: number; y: number; s?: number; t: string; col?: string; o?: number; r?: number }> = ({ x, y, s = 1, t, col = '#E8E0D0', o = 1, r = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><path d="M-110 -150 L-80 -180 H140 L110 -150 Z" fill="#C8C0B0" stroke={INK} strokeWidth={5} /><path d="M110 -150 L140 -180 V120 L110 150 Z" fill="#A8A090" stroke={INK} strokeWidth={5} /><rect x={-110} y={-150} width={220} height={300} fill={col} stroke={INK} strokeWidth={5} /><text y={10} textAnchor="middle" style={BB(Math.min(56, 300 / t.length * 1.5))} fill={INK}>{t}</text></g>
)

// ------------------------------------------------------------ ms-ibm (s27–s36)
const KB = {
  s27: 's27', eighty: 's27:eighty', ibm: 's27:ibm', giant: 's27:giant', wanted: 's27:wanted', personal: 's27:personal',
  s28: 's28', needed: 's28:needed', operating: 's28:operating', system: 's28:system', starts: 's28:starts', runs: 's28:runs', everything: 's28:everything',
  s29: 's29', another: 's29:another', firm: 's29:firm', fell: 's29:fell', through: 's29:through', turned: 's29:turned', microsoft: 's29:microsoft',
  s30: 's30', problem: 's30:problem', didn: "s30:didn't", have: 's30:have',
  s31: 's31', went: 's31:went', shopping: 's31:shopping',
  s32: 's32', seattle: 's32:seattle', written: 's32:written', eightysix: 's32:eightysix', dos: 's32:dos',
  s33: 's33', december: 's33:december', paid: 's33:paid', twentyfive: 's33:twentyfive', right: 's33:right', use: 's33:use', other: 's33:other', companies: 's33:companies',
  s34: 's34', july: 's34:july', eightyone: 's34:eightyone', month: 's34:month', came: 's34:came', fifty: 's34:fifty', own: 's34:own', completely: 's34:completely',
  s35: 's35', seventyfive: 's35:seventyfive', all: 's35:all',
  s36: 's36', supplied: 's36:supplied', ibm36: 's36:ibm', called: 's36:called', pc: 's36:pc', dos36: 's36:dos',
}
const Ibm: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'tower'], [q.s28 - 4, 'stage'], [q.s29 - 4, 'door'], [q.s31 - 4, 'shop'], [q.s33 - 4, 'steps'], [q.s36 - 4, 'deliver']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'tower' && (() => {
        // # 1980 skyline: the blue giant towers over small buildings; a boardroom window shows a sketch of a small desk computer
        return <g>
          <Grad id="mt2-sky" top="#9AC8F0" bottom="#EAF4FF" />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={720 - rr(k) * 160} width={150} height={400} fill={['#D8C8B8', '#C8D4E0', '#E0D0C0'][k % 3]} stroke={INK} strokeOpacity={0.4} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AA4B0" />
          <Giant x={960} y={FL} s={1.05} o={on(f, q.ibm, 10)} />
          <g transform={`translate(960 ${FL - 760}) scale(${pop(f, q.giant)})`}><rect x={-220} y={-60} width={440} height={100} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={8} textAnchor="middle" style={BB(56)} fill="#1E3A7A">IBM</text></g>
          <g transform={`translate(1500 420) scale(${pop(f, q.personal)})`}><rect x={-200} y={-150} width={400} height={300} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><g transform="translate(0 120) scale(0.5)"><BeigePC x={0} y={0} dark /></g><text y={-110} textAnchor="middle" style={BB(34)} fill={INK}>PLAN: A PERSONAL COMPUTER</text></g>
          <Calendar x={300} y={240} top="YEAR" big="1980" c={C.red} s={0.9} />
        </g>
      })()}
      {shot === 'stage' && (() => {
        // # what an operating system is: a theatre — the OS is the STAGE floor; actors (programs) can't perform until it's there
        const floor = on(f, q.operating, 18)
        return <g>
          <rect width={W} height={H} fill="#3A1E2E" />
          <rect x={0} y={0} width={220} height={H} fill="#A82A44" /><rect x={W - 220} y={0} width={220} height={H} fill="#A82A44" />
          <path d="M760 0 L520 900 H1400 L1160 0 Z" fill="#FFF4C8" opacity={0.15} />
          <g transform={`translate(960 ${lerp(1200, 860, floor)})`}><rect x={-700} y={0} width={1400} height={120} fill="#8A5A3A" stroke={INK} strokeWidth={8} />{Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${-700 + k * 100} 0 V120`} stroke="#6A4228" strokeWidth={4} />)}<text y={80} textAnchor="middle" style={BB(56)} fill="#FFE8A0">OPERATING SYSTEM</text></g>
          {[['WORD', '#2AA4F0'], ['GAMES', '#7AC43A'], ['NUMBERS', '#FFC21A']].map(([t, col], k) => { const up = on(f, q.runs + k * 6, 12) * floor; return <g key={t} transform={`translate(${560 + k * 400} ${lerp(1200, 860, up)})`}><rect x={-100} y={-220} width={200} height={220} rx={20} fill={col} stroke={INK} strokeWidth={6} /><circle cx={-40} cy={-150} r={14} fill="#FFFFFF" /><circle cx={40} cy={-150} r={14} fill="#FFFFFF" /><path d="M-30 -100 Q0 -80 30 -100" stroke={INK} strokeWidth={6} fill="none" /><text y={-30} textAnchor="middle" style={BB(40)} fill={INK}>{t}</text></g> })}
          <Tag x={960} y={140} t="STARTS THE COMPUTER · RUNS EVERYTHING ELSE" s={0.75} fill={C.paper} o={on(f, q.starts, 8)} />
        </g>
      })()}
      {shot === 'door' && (() => {
        // # a torn contract with ANOTHER FIRM fluttering away; the giant's messenger knocks on a little office door; inside, an
        //   empty shelf labelled OPERATING SYSTEM — ONE PROBLEM
        const empty = f >= q.s30
        return <g>
          <rect width={W} height={H} fill="#F4E8D0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          {!empty && <g>
            <g transform={`translate(${lerp(560, 300, on(f, q.fell, 20))} ${lerp(420, 260, on(f, q.fell, 20))}) rotate(${-on(f, q.fell, 20) * 30})`}><rect x={-160} y={-200} width={300} height={400} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-140} textAnchor="middle" style={BB(30)} fill={INK}>TALKS · ANOTHER FIRM</text>{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M-130 ${-90 + k * 40} H120`} stroke={C.grey} strokeWidth={5} />)}</g>
            <path d={`M560 220 L600 300 L540 380 L600 460 L560 620`} stroke={C.red} strokeWidth={10} fill="none" opacity={on(f, q.fell, 6)} />
            <g transform="translate(1360 900)"><rect x={-200} y={-520} width={400} height={520} fill="#F4E0C0" stroke={INK} strokeWidth={6} /><rect x={-80} y={-300} width={160} height={300} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><text y={-400} textAnchor="middle" style={BB(46)} fill={C.blue}>MICROSOFT</text></g>
            <Cast who="lawyer" pose={act(f, [[q.s29, 'walkA', 'neutral', 'walkB', 10], [q.turned, 'push', 'smiling']])} at={P(lerp(700, 1080, span(f, q.s29, q.turned)), FL + 80, 0.8)} f={f} seed={5} />
            <Tag x={1100} y={160} t="IBM TURNS TO MICROSOFT" s={0.8} fill="#B8F0A0" o={on(f, q.turned, 8)} />
          </g>}
          {empty && <g>
            <rect x={400} y={300} width={1120} height={30} fill={C.wood} stroke={INK} strokeWidth={5} /><rect x={400} y={560} width={1120} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
            <SoftBox x={540} y={280} s={0.55} t="BASIC" col="#BDE6FF" />
            <g transform="translate(960 450)"><rect x={-160} y={-120} width={320} height={240} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="18 12" /><text y={-10} textAnchor="middle" style={BB(36)} fill={C.red}>OPERATING SYSTEM</text><text y={40} textAnchor="middle" style={BB(44)} fill={C.red}>(NONE)</text></g>
            <Tag x={960} y={150} t="ONE PROBLEM" s={1} fill={C.red} ink="#FFFFFF" o={on(f, q.problem, 8)} />
            <Cast who="msFounderA" pose={act(f, [[q.s30, 'scratchHead', 'worried'], [q.have, 'shrug', 'worried']])} at={P(1500, FL + 80, 0.8)} f={f} flip seed={2} />
          </g>}
        </g>
      })()}
      {shot === 'shop' && (() => {
        // # a shopping trip: rainy Seattle street with a small shop; a box on the counter 86-DOS
        return <g>
          <Grad id="ms2-sky" top="#7A8AA8" bottom="#C8D0DC" />
          {Array.from({ length: 40 }, (_, k) => <path key={k} d={`M${(rr(k) * W + f * 6) % W} ${(rr(k + 2) * 600 + f * 14) % 700} l-8 26`} stroke="#E8F0FF" strokeWidth={3} opacity={0.6} />)}
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 260} 560 l60 -80 l60 80 Z`} fill="#3A5A4A" />)}
          <rect x={0} y={760} width={W} height={H - 760} fill="#5A6070" />
          <g transform="translate(1100 820)"><rect x={-460} y={-480} width={920} height={480} fill="#D8C8A8" stroke={INK} strokeWidth={6} /><rect x={-420} y={-300} width={480} height={240} fill="#FFF4D8" stroke={INK} strokeWidth={5} /><rect x={140} y={-300} width={200} height={300} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><rect x={-460} y={-520} width={920} height={60} fill={C.red} stroke={INK} strokeWidth={5} /><text y={-476} textAnchor="middle" style={BB(42)} fill="#FFFFFF">SMALL SEATTLE SOFTWARE CO.</text>
            <SoftBox x={-180} y={-150} s={0.6} t="86-DOS" col="#FFE8A0" o={on(f, q.eightysix - 8, 8)} /></g>
          <Tag x={700} y={160} t="SO IT WENT SHOPPING" s={0.9} fill={C.paper} o={on(f, q.shopping, 8)} />
          <Cast who="msFounderB" pose={act(f, [[q.s31, 'walkA', 'smiling', 'walkB', 10], [q.seattle, 'point', 'smiling'], [q.dos, 'taDa', 'smiling']])} at={P(lerp(200, 480, span(f, q.s31, q.seattle)), 1040, 0.8)} f={f} seed={3} />
        </g>
      })()}
      {shot === 'steps' && (() => {
        // # two-step purchase on a ledger table: STEP 1 Dec 1980 $25K — a USE + RESELL key; STEP 2 Jul 1981 +$50K — the whole
        //   box OWNED; then a big total $75,000
        const tot = f >= q.s35
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          {[[q.s33, 'STEP 1', 'DEC 1980', '$25,000', 'RIGHT TO USE + SELL TO OTHERS'], [q.s34, 'STEP 2', 'JUL 1981', '+$50,000', 'OWN IT COMPLETELY']].map(([at, st, dt, amt, what], k) => <g key={k} transform={`translate(${520 + k * 880} 470) scale(${pop(f, at as number)})`} opacity={tot ? 0.35 : 1}>
            <rect x={-380} y={-300} width={760} height={600} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-380} y={-300} width={760} height={90} rx={24} fill={k ? C.green : C.blue} stroke={INK} strokeWidth={6} /><text y={-238} textAnchor="middle" style={BB(56)} fill="#FFFFFF">{st as string} · {dt as string}</text>
            <text y={-80} textAnchor="middle" style={BB(130)} fill={INK}>{amt as string}</text>
            {k === 0 ? <g transform="translate(0 60)"><circle cx={-120} cy={0} r={40} fill="none" stroke={C.gold2} strokeWidth={16} /><rect x={-80} y={-10} width={200} height={20} fill={C.gold2} /><rect x={80} y={10} width={20} height={30} fill={C.gold2} /></g> : <SoftBox x={0} y={80} s={0.4} t="86-DOS" col="#FFE8A0" />}
            <text y={240} textAnchor="middle" style={BB(36)} fill={C.grey}>{what as string}</text></g>)}
          {tot && <Board x={960} y={480} w={700} h={240} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(44)} fill="#9AF0E0">IN ALL</text><text x={0} y={70} textAnchor="middle" style={BB(140)} fill={C.gold}>$75,000</text></Board>}
          <Tag x={1400} y={900} t="A MONTH BEFORE IBM'S PC CAME OUT" s={0.7} fill="#FFF0D8" o={on(f, q.month, 8) * (1 - on(f, q.s35, 8))} />
        </g>
      })()}
      {shot === 'deliver' && (() => {
        // # a delivery: the box goes in the giant's door; it comes out on the IBM PC screen as PC DOS (green prompt C:\>)
        return <g>
          <Grad id="md-sky" top="#9AC8F0" bottom="#EAF4FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AA4B0" />
          <Giant x={1500} y={FL} s={0.8} />
          <g transform={`translate(${lerp(300, 1500, span(f, q.supplied, q.called))} 860)`} opacity={1 - on(f, q.called, 6)}><SoftBox x={0} y={-60} s={0.5} t="DOS" col="#FFE8A0" /></g>
          <g transform={`translate(700 760) scale(${pop(f, q.called)})`}><BeigePC x={0} y={160} s={0.9} dark screen={<g><text x={-140} y={-30} style={BB(44)} fill="#5AE08A">PC DOS</text><text x={-140} y={30} style={BB(40)} fill="#5AE08A">{`C:\\>${Math.floor(f / 12) % 2 ? '_' : ''}`}</text></g>} /></g>
          <Tag x={700} y={140} t="IBM CALLED IT PC DOS" s={0.9} fill={C.paper} o={on(f, q.pc, 8)} />
        </g>
      })()}
      <WGrade id="mb" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s28 - 4} /><Flash f={f} at={q.s29 - 4} /><Flash f={f} at={q.s30} /><Flash f={f} at={q.s31 - 4} /><Flash f={f} at={q.s33 - 4} /><Flash f={f} at={q.s35} /><Flash f={f} at={q.s36 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-msdos (s37–s43)
const KD = {
  s37: 's37', clever: 's37:clever', part: 's37:part',
  s38: 's38', deal: 's38:deal', left: 's38:left', control: 's38:control', version: 's38:version', msdos: 's38:msdos',
  s39: 's39', soon: 's39:soon', other: 's39:other', building: 's39:building', computers: 's39:computers', run: 's39:run', same: 's39:same', programs: 's39:programs',
  s40: 's40', operating40: 's40:operating', makers: 's40:makers', needed: 's40:needed', sold: 's40:sold', msdos40: 's40:msdos',
  s41: 's41', matter: 's41:matter', brand: 's41:brand', won: 's41:won',
  s42: 's42', whichever: 's42:whichever', bought: 's42:bought', likely: 's42:likely', paid: 's42:paid',
  s43: 's43', years: 's43:years', seattle: 's43:seattle', sued: 's43:sued', hidden: 's43:hidden', cheaply: 's43:cheaply', received: 's43:received', million: 's43:million', settlement: 's43:settlement',
}
const MsDos: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KD)
  const shot = cut(f, [[0, 'contract'], [q.s39 - 4, 'clones'], [q.s41 - 4, 'toll'], [q.s43 - 4, 'court']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'contract' && (() => {
        // # a contract under a magnifying glass: one line highlighted — MICROSOFT KEEPS ITS OWN VERSION; a key labelled MS-DOS
        return <g>
          <rect width={W} height={H} fill="#EDE4D0" />
          <g transform="translate(760 540) rotate(-3)"><rect x={-360} y={-440} width={720} height={880} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-370} textAnchor="middle" style={BB(46)} fill={INK}>AGREEMENT</text>{Array.from({ length: 14 }, (_, k) => <path key={k} d={`M-300 ${-300 + k * 46} H${300 - (k % 3) * 60}`} stroke={C.grey} strokeWidth={6} />)}
            <rect x={-310} y={-60} width={620} height={60} fill="#FFE85A" opacity={on(f, q.left, 10) * 0.8} /><text x={0} y={-18} textAnchor="middle" style={BB(32)} fill={INK} opacity={on(f, q.control, 8)}>MICROSOFT KEEPS ITS OWN VERSION</text></g>
          <g transform={`translate(${lerp(1100, 860, on(f, q.left, 16))} 520)`}><circle r={150} fill="#D8F0FF" opacity={0.45} stroke={INK} strokeWidth={14} /><path d="M100 110 L220 230" stroke={C.wood2} strokeWidth={40} strokeLinecap="round" /></g>
          <g transform={`translate(1500 400) scale(${pop(f, q.msdos)})`}><circle cx={-140} cy={0} r={70} fill="none" stroke={C.gold2} strokeWidth={26} /><rect x={-80} y={-18} width={300} height={36} fill={C.gold2} stroke={INK} strokeWidth={3} /><rect x={160} y={18} width={30} height={50} fill={C.gold2} /><rect x={100} y={18} width={30} height={36} fill={C.gold2} /><text x={70} y={110} textAnchor="middle" style={BB(60)} fill={INK}>MS-DOS</text></g>
          <Tag x={960} y={110} t="THE CLEVER PART" s={1} fill={C.navy} ink={C.gold} o={on(f, q.clever, 8)} />
        </g>
      })()}
      {shot === 'clones' && (() => {
        // # three factory lines (different coloured brands) pumping out lookalike PCs; each one runs the same programs
        return <g>
          <rect width={W} height={H} fill="#E8ECF0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AA4B0" />
          {[0, 1, 2].map((r) => <g key={r} transform={`translate(0 ${300 + r * 240})`}>
            <rect x={0} y={60} width={W} height={24} fill="#5A6A88" stroke={INK} strokeWidth={3} />
            <rect x={40} y={-110} width={220} height={170} fill={['#C8664A', '#4A8A6A', '#8A6AB8'][r]} stroke={INK} strokeWidth={5} /><text x={150} y={-20} textAnchor="middle" style={BB(32)} fill="#FFFFFF">BRAND {['A', 'B', 'C'][r]}</text>
            {Array.from({ length: 6 }, (_, k) => { const x = ((f - q.soon) * 2.5 + k * 280) % 1600 + 300; return f > q.soon - 10 && <g key={k} transform={`translate(${x} 60) scale(0.32)`}><BeigePC x={0} y={0} dark={x < 900} screen={x >= 900 ? <Tiles x={0} y={0} s={0.9} /> : undefined} /></g> })}
          </g>)}
          <Tag x={1400} y={150} t="LOOKALIKES · SAME PROGRAMS AS IBM'S" s={0.75} fill={C.paper} o={on(f, q.same, 8)} />
          <Tag x={1400} y={1010} t="EACH NEEDS MS-DOS → MICROSOFT SELLS IT" s={0.7} fill="#B8F0A0" o={on(f, q.sold, 8)} />
        </g>
      })()}
      {shot === 'toll' && (() => {
        // # a race of PC brands on a track; whichever crosses first, they all pass the MS-DOS toll booth and drop coins in
        return <g>
          <Grad id="mtl-sky" top="#9AD4FF" bottom="#FFF0D8" />
          <rect x={0} y={640} width={W} height={H - 640} fill="#8A8A90" />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${700 + k * 90} H${W}`} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="40 30" />)}
          <g transform="translate(1300 640)"><rect x={-90} y={-300} width={180} height={300} fill="#FFE8A0" stroke={INK} strokeWidth={6} /><rect x={-120} y={-340} width={240} height={60} fill={C.red} stroke={INK} strokeWidth={5} /><text y={-298} textAnchor="middle" style={BB(40)} fill="#FFFFFF">MS-DOS</text><rect x={90} y={-120} width={400} height={20} fill={C.red} stroke={INK} strokeWidth={3} transform={`rotate(${-60 * Math.abs(Math.sin(f / 10))} 90 -110)`} /></g>
          {[0, 1, 2, 3].map((k) => { const x = ((f - q.s41) * (3 + k * 0.6) + k * 200) % 2200 - 200; return <g key={k} transform={`translate(${x} ${740 + k * 90})`}><rect x={-90} y={-50} width={180} height={60} rx={14} fill={['#C8664A', '#4A8A6A', '#8A6AB8', '#3A6AB8'][k]} stroke={INK} strokeWidth={4} /><circle cx={-50} cy={14} r={18} fill={INK} /><circle cx={50} cy={14} r={18} fill={INK} /><text y={-10} textAnchor="middle" style={BB(24)} fill="#FFFFFF">BRAND {'ABCD'[k]}</text>{x > 1300 && x < 1500 && <Coin x={0} y={-100 - (x - 1300) / 2} s={0.5} />}</g> })}
          <Board x={960} y={140} w={820} h={150} c="#0A1E2A" o={on(f, q.matter, 8)}><text x={0} y={-20} textAnchor="middle" style={BB(40)} fill="#9AF0E0">WHICH BRAND WON? DIDN'T MATTER</text><text x={0} y={46} textAnchor="middle" style={BB(56)} fill={C.gold} opacity={on(f, q.paid, 8)}>MICROSOFT GOT PAID</text></Board>
          <Cast who="msFounderA" pose={act(f, [[q.s41, 'armsCrossed', 'smiling'], [q.paid, 'fistPump', 'smiling']])} at={P(1640, 620, 0.6)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'court' && (() => {
        // # years later: the Seattle company's owner with a lawsuit — HIDDEN THE IBM DEAL TO BUY CHEAPLY; settles for $1M
        return <g>
          <rect width={W} height={H} fill="#F4ECDC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A5A3A" />
          <path d="M600 260 L960 140 L1320 260 Z" fill="#C8B090" stroke={INK} strokeWidth={5} />{[680, 820, 960, 1100, 1240].map((x) => <rect key={x} x={x - 20} y={260} width={40} height={440} fill="#E8DCC0" stroke={INK} strokeWidth={4} />)}
          <rect x={560} y={700} width={800} height={260} fill="#6A4228" stroke={INK} strokeWidth={6} />
          <g transform={`translate(400 460) rotate(-6) scale(${pop(f, q.sued)})`}><rect x={-170} y={-200} width={340} height={400} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-140} textAnchor="middle" style={BB(46)} fill={C.red}>LAWSUIT</text>{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M-130 ${-80 + k * 40} H130`} stroke={C.grey} strokeWidth={5} />)}<text y={150} textAnchor="middle" style={BB(26)} fill={INK} opacity={on(f, q.hidden, 8)}>"HID THE IBM DEAL TO BUY CHEAPLY"</text></g>
          <g transform={`translate(1500 440) scale(${pop(f, q.million)})`}><rect x={-200} y={-90} width={400} height={180} rx={14} fill="#0A1E2A" stroke={INK} strokeWidth={5} /><text y={-30} textAnchor="middle" style={BB(32)} fill="#9AF0E0">SETTLEMENT</text><text y={56} textAnchor="middle" style={BB(90)} fill={C.gold}>$1M</text></g>
          <Calendar x={1700} y={180} top="YEARS" big="LATER" c={C.grey} s={0.7} />
          <Cast who="bbDubin" pose={act(f, [[q.s43, 'angry', 'angry'], [q.sued, 'point', 'angry'], [q.received, 'holdChest', 'neutral']])} at={P(420, 1060, 0.78)} f={f} seed={8} />
        </g>
      })()}
      <WGrade id="md2" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s39 - 4} /><Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s43 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-windows (s44–s48)
const KW = {
  s44: 's44', early: 's44:early', type: 's44:type', commands: 's44:commands', dark: 's44:dark', screen: 's44:screen',
  s45: 's45', november: 's45:november', eightyfive: 's45:eightyfive', released: 's45:released', windows: 's45:windows', oh: 's45:oh', boxes: 's45:boxes', pointer: 's45:pointer', moved: 's45:moved', mouse: 's45:mouse',
  s46: 's46', months: 's46:months', march: 's46:march', eightysix: 's46:eightysix', sold: 's46:sold', shares: 's46:shares', public: 's46:public', first: 's46:first',
  s47: 's47', share: 's47:share', cost: 's47:cost', twentyone: 's47:twentyone', raised: 's47:raised', sixtyone: 's47:sixtyone', million: 's47:million',
  s48: 's48', end: 's48:end', day: 's48:day', price: 's48:price', climbed: 's48:climbed', twentyeight: 's48:twentyeight',
}
const Windows: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KW)
  const shot = cut(f, [[0, 'screen'], [q.s46 - 4, 'floor']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'screen' && (() => {
        // # one big monitor: green commands typed on black; then Nov 1985 the screen fills with tiled boxes and a pointer
        //   moved by a mouse on the desk
        const gui = on(f, q.released, 14)
        const cmds = ['C:\\> DIR', 'C:\\> COPY A:*.* B:', 'C:\\> FORMAT B:']
        const mx = Math.sin((f - q.moved) / 14) * 120
        return <g>
          <rect width={W} height={H} fill="#3A3048" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#6A4A30" />
          <rect x={200} y={860} width={1520} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g transform="translate(860 480)"><rect x={-520} y={-380} width={1040} height={760} rx={30} fill="#E8DCC0" stroke={INK} strokeWidth={8} /><rect x={-470} y={-330} width={940} height={620} rx={14} fill={gui > 0.5 ? '#2A8AC8' : '#0A120A'} stroke={INK} strokeWidth={5} />
            {gui <= 0.5 && cmds.map((t, k) => <text key={k} x={-430} y={-250 + k * 70} style={BB(48)} fill="#5AE08A" opacity={on(f, q.type + k * 10, 4)}>{t.slice(0, Math.round(t.length * span(f, q.type + k * 10, q.type + k * 10 + 20)))}</text>)}
            {gui > 0.5 && [[-420, -280, 420, 300, '#FFFFFF', 'NOTEPAD'], [20, -280, 400, 260, '#FFFDE8', 'CALENDAR'], [-420, 50, 360, 220, '#E8FFE8', 'CALCULATOR'], [-30, 10, 450, 260, '#FFF0F0', 'PAINT']].map(([x, y, w, h, col, t], k) => <g key={k} opacity={on(f, q.boxes + k * 4, 6)}><rect x={x as number} y={y as number} width={w as number} height={h as number} fill={col as string} stroke={INK} strokeWidth={4} /><rect x={x as number} y={y as number} width={w as number} height={36} fill="#1E3A7A" /><text x={(x as number) + 14} y={(y as number) + 28} style={BB(26)} fill="#FFFFFF">{t as string}</text></g>)}
            {gui > 0.5 && <path d={`M${mx} ${-40 + mx / 3} l0 60 l16 -14 l14 30 l12 -6 l-14 -28 l22 -2 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={3} opacity={on(f, q.pointer, 6)} />}</g>
          <g transform={`translate(${1500 + mx * 0.5} 830)`} opacity={on(f, q.mouse, 8)}><ellipse rx={60} ry={80} fill="#E8DCC0" stroke={INK} strokeWidth={5} /><path d="M0 -80 V-20 M-60 -20 H60" stroke={INK} strokeWidth={3} /><path d="M0 -80 Q20 -160 120 -180" stroke={INK} strokeWidth={4} fill="none" /></g>
          {gui > 0.5 && <Board x={1500} y={170} w={520} h={170} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(36)} fill="#9AF0E0">NOVEMBER 1985</text><text x={0} y={52} textAnchor="middle" style={BB(80)} fill={C.gold}>WINDOWS 1.0</text></Board>}
          {gui <= 0.5 && <Tag x={1500} y={170} t="TYPE COMMANDS ON A DARK SCREEN" s={0.7} fill={C.paper} o={on(f, q.commands, 8)} />}
        </g>
      })()}
      {shot === 'floor' && (() => {
        // # March 1986 a trading floor: a bell rings, the board shows MSFT opening $21 → climbing to $28 by the close;
        //   SHARES SOLD TO THE PUBLIC · $61M RAISED
        const px = f < q.price ? 21 : lerp(21, 28, span(f, q.price, q.twentyeight + 10))
        return <g>
          <rect width={W} height={H} fill="#1E2236" />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 240} y={0} width={20} height={600} fill="#2A2E48" />)}
          <rect x={0} y={760} width={W} height={H - 760} fill="#3A3048" />
          <Board x={960} y={300} w={1100} h={360} c="#0A1408"><text x={0} y={-110} textAnchor="middle" style={BB(50)} fill="#9AF0E0">MARCH 1986 · FIRST DAY OF TRADING</text>
            <text x={-300} y={40} textAnchor="middle" style={BB(140)} fill={f >= q.climbed ? '#5AE08A' : C.gold}>${px.toFixed(0)}</text>
            <path d={`M60 80 ${Array.from({ length: 12 }, (_, k) => `L${80 + k * 34} ${80 - (k / 11) * 120 * span(f, q.price, q.twentyeight + 10) + Math.sin(k * 2) * 10}`).join(' ')}`} stroke="#5AE08A" strokeWidth={8} fill="none" />
            <text x={0} y={150} textAnchor="middle" style={BB(40)} fill="#FFFFFF" opacity={on(f, q.raised, 8)}>OPENED $21 · RAISED $61M FOR THE COMPANY</text></Board>
          <g transform={`translate(1640 120) rotate(${Math.sin(f / 2) * 14 * on(f, q.s46, 6) * (1 - on(f, q.shares, 30))})`}><path d="M-50 40 Q-50 -40 0 -40 Q50 -40 50 40 Z" fill={C.gold} stroke={INK} strokeWidth={5} /><circle cy={50} r={12} fill={C.gold2} /></g>
          {Array.from({ length: 10 }, (_, k) => <Cast key={k} who={['lawyer', 'plDad', 'bbDubin', 'rtRetired', 'coder', 'bbSara', 'ikWorker', 'plMum', 'msFounderB', 'ubFriendA'][k]} pose={act(f, [[q.s46, 'phone', 'neutral'], [q.public + k * 2, k % 2 ? 'pointUp' : 'phone', 'smiling'], [q.climbed, 'celebrate', 'smiling']])} at={P(140 + k * 180, 1060, 0.58)} f={f} flip={k > 4} seed={k + 2} />)}
          {f > q.climbed && <Confetti f={f} at={q.climbed} />}
        </g>
      })()}
      <WGrade id="mw" tint="#FFB86A" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.released} /><Flash f={f} at={q.s46 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-shares (s49–s55)
const KS = {
  s49: 's49', imagine: 's49:imagine', bought: 's49:bought', one: 's49:one', shares: 's49:shares',
  s50: 's50', since: 's50:since', split: 's50:split', nine: 's50:nine', times: 's50:times',
  s51: 's51', doesn: "s51:doesn't", add: 's51:add', value: 's51:value', cuts: 's51:cuts', smaller: 's51:smaller', pieces: 's51:pieces', pizza: 's51:pizza', slices: 's51:slices',
  s52: 's52', seven: 's52:seven', became: 's52:became', two: 's52:two', twice: 's52:twice', three: 's52:three',
  s53: 's53', out53: 's53:out', share53: 's53:share', multiply: 's53:multiply', turned: 's53:turned', hundred: 's53:hundred', eightyeight: 's53:eightyeight',
  s54: 's54', november: 's54:november', twelfth: 's54:twelfth', closed: 's54:closed', five: 's54:five', twentythree: 's54:twentythree',
  s55: 's55', twentyone: 's55:twentyone', share: 's55:share', worth: 's55:worth', hundred55: 's55:hundred', fifty: 's55:fifty', thousand: 's55:thousand', before: 's55:before', dividends: 's55:dividends',
}
const Shares: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'one'], [q.s51 - 4, 'pizza'], [q.s52 - 4, 'grid'], [q.s54 - 4, 'value']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'one' && (() => {
        // # you at a 1986 broker desk holding ONE share certificate; a calendar flips forward; NINE SPLITS badge
        return <g>
          <rect width={W} height={H} fill="#F4E8D0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <g transform={`translate(860 480) rotate(-3) scale(${pop(f, q.one)})`}><rect x={-360} y={-220} width={720} height={440} rx={16} fill="#FFFDF0" stroke="#2A6A4A" strokeWidth={14} /><rect x={-320} y={-180} width={640} height={360} rx={10} fill="none" stroke="#2A6A4A" strokeWidth={4} /><text y={-90} textAnchor="middle" style={BB(56)} fill="#2A6A4A">SHARE CERTIFICATE</text><text y={30} textAnchor="middle" style={BB(110)} fill={INK}>1 SHARE</text><text y={120} textAnchor="middle" style={BB(40)} fill={C.grey}>BOUGHT AT $21 · 1986</text></g>
          <g transform={`translate(1600 340) scale(${pop(f, q.nine)})`}><circle r={130} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={-10} textAnchor="middle" style={BB(110)} fill={INK}>9</text><text y={60} textAnchor="middle" style={BB(40)} fill={INK}>SPLITS</text></g>
          <Cast who="hero" pose={act(f, [[q.s49, 'hold', 'smiling'], [q.bought, 'holdUp', 'smiling'], [q.split, 'think', 'thinking']])} at={P(300, FL + 80, 0.84)} f={f} />
        </g>
      })()}
      {shot === 'pizza' && (() => {
        // # a split = cutting a pizza into more slices: the pizza stays the same size, only the slice count changes
        const n = f < q.cuts ? 1 : f < q.smaller ? 2 : f < q.slices ? 4 : 8
        return <g>
          <rect width={W} height={H} fill="#FFF0DC" />
          {Array.from({ length: 16 }, (_, k) => <rect key={k} x={(k % 8) * 240} y={Math.floor(k / 8) * 540} width={120} height={540} fill="#FFE4C4" opacity={k % 2 ? 1 : 0} />)}
          <g transform="translate(860 560)"><circle r={330} fill="#E8B868" stroke={INK} strokeWidth={8} /><circle r={290} fill="#E8443A" /><circle r={270} fill="#FFE08A" />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={Math.cos(k * 2.3) * 180 * rr(k)} cy={Math.sin(k * 2.3) * 180 * rr(k)} r={26} fill="#C8443A" />)}
            {Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return <path key={k} d={`M0 0 L${Math.cos(a) * 340} ${Math.sin(a) * 340}`} stroke={INK} strokeWidth={8} /> })}</g>
          <Board x={1560} y={300} w={460} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(40)} fill="#9AF0E0">SLICES</text><text x={0} y={70} textAnchor="middle" style={BB(110)} fill={C.gold}>{n}</text></Board>
          <Tag x={1560} y={600} t="SAME PIZZA" s={0.9} fill="#B8F0A0" o={on(f, q.pizza, 8)} />
          <Tag x={1560} y={720} t="A SPLIT ADDS NO VALUE BY ITSELF" s={0.6} fill={C.paper} o={on(f, q.value, 8)} />
        </g>
      })()}
      {shot === 'grid' && (() => {
        // # the share multiplies: 1 → 2 → 4 … seven doublings, then two ×1.5 steps → a grid of 288 tiny certificates
        const steps = [1, 2, 4, 8, 16, 32, 64, 128, 192, 288]
        const st = f < q.twice ? Math.min(7, Math.floor(lerp(0, 7.99, span(f, q.seven, q.twice)))) : f < q.multiply ? 7 + Math.min(2, Math.floor(lerp(1, 2.99, span(f, q.twice, q.multiply)))) : 9
        const n = steps[st]
        return <g>
          <rect width={W} height={H} fill="#EAF4EE" />
          <g transform="translate(120 160)">{Array.from({ length: n }, (_, k) => { const cols = 24; return <rect key={k} x={(k % cols) * 52} y={Math.floor(k / cols) * 64} width={44} height={56} rx={4} fill="#FFFDF0" stroke="#2A6A4A" strokeWidth={3} /> })}</g>
          <Board x={1640} y={300} w={460} h={220} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(40)} fill="#9AF0E0">{st < 7 ? '× 2' : st < 9 ? '× 1.5' : 'IN THE END'}</text><text x={0} y={70} textAnchor="middle" style={BB(120)} fill={C.gold}>{n}</text></Board>
          <Tag x={1640} y={560} t="7 TIMES: EVERY SHARE → 2" s={0.6} fill="#FFF0D8" o={on(f, q.seven, 8)} />
          <Tag x={1640} y={660} t="TWICE: EVERY 2 → 3" s={0.6} fill="#FFF0D8" o={on(f, q.twice, 8)} />
          <Tag x={1640} y={800} t="1 SHARE → 288 SHARES" s={0.75} fill="#B8F0A0" o={on(f, q.eightyeight, 8)} />
        </g>
      })()}
      {shot === 'value' && (() => {
        // # Nov 12 2026: a price tag $523 on each; 288 × $523 → a vault door swings open on ~$150,000; small print BEFORE DIVIDENDS
        const open = on(f, q.worth, 20)
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A3448" />
          <Board x={560} y={260} w={760} h={260} c="#0A1408"><text x={0} y={-70} textAnchor="middle" style={BB(40)} fill="#9AF0E0">CLOSE · NOV 12 2026</text><text x={0} y={60} textAnchor="middle" style={BB(120)} fill={C.gold}>$523 × 288</text></Board>
          <g transform="translate(1340 560)"><circle r={300} fill="#5A6070" stroke={INK} strokeWidth={10} /><circle r={250} fill="#2A2E3A" />{Array.from({ length: 30 }, (_, k) => <Bill key={k} x={(rr(k) - 0.5) * 320} y={(rr(k + 9) - 0.5) * 300} s={0.6} r={rr(k + 4) * 60} o={open} />)}
            <g transform={`translate(${-300 * open} 0) scale(${1 - open * 0.7} 1)`}><circle r={300} fill="#8A92A0" stroke={INK} strokeWidth={10} />{[0, 60, 120].map((a) => <path key={a} d="M0 -180 V180" stroke={INK} strokeWidth={16} transform={`rotate(${a + f})`} />)}<circle r={60} fill={C.gold2} stroke={INK} strokeWidth={6} /></g></g>
          <g transform={`translate(1340 960) scale(${pop(f, q.thousand)})`}><rect x={-280} y={-70} width={560} height={140} rx={20} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={34} textAnchor="middle" style={BB(100)} fill={INK}>~$150,000</text></g>
          <Tag x={560} y={600} t="FROM ONE $21 SHARE" s={0.8} fill="#FFF0D8" o={on(f, q.twentyone, 8)} />
          <Tag x={560} y={720} t="BEFORE ANY DIVIDENDS" s={0.65} fill={C.paper} o={on(f, q.dividends, 8)} />
        </g>
      })()}
      <WGrade id="ms3" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s51 - 4} /><Flash f={f} at={q.s52 - 4} /><Flash f={f} at={q.s54 - 4} />
    </g>
  )
}

export const MSX_B = [
  makePiece('ms-ibm', 'Alive redraw, s27–s36: 1980, a skyline dominated by a blue-striped IBM tower with a plan card A PERSONAL COMPUTER; a red-curtained stage whose wooden floor is the OPERATING SYSTEM and the WORD / GAMES / NUMBERS actors can only rise once it is there; a torn TALKS · ANOTHER FIRM contract flutters away and a messenger knocks on the MICROSOFT door (IBM TURNS TO MICROSOFT); an empty dashed shelf OPERATING SYSTEM (NONE), ONE PROBLEM; a rainy Seattle street, SO IT WENT SHOPPING, an 86-DOS box on a small shop counter; STEP 1 · DEC 1980 $25,000 (a key: right to use + sell to others), STEP 2 · JUL 1981 +$50,000 (own it), IN ALL $75,000; the box carried into IBM and booting as PC DOS C:\\>', {
    mood: 'light', Component: Ibm, beats: Object.values(KB), sfx: [['s30:problem', 'tick', 0.05], ['s35:seventyfive', 'pop', 0.05]] }),
  makePiece('ms-msdos', 'Alive redraw, s37–s43: THE CLEVER PART — a contract under a magnifying glass with the highlighted line MICROSOFT KEEPS ITS OWN VERSION and a gold MS-DOS key; three brand factory lines pumping out lookalike PCs (SAME PROGRAMS AS IBM\'S, EACH NEEDS MS-DOS); a race of brand cars on a highway all passing an MS-DOS toll booth and dropping coins, WHICH BRAND WON? DIDN\'T MATTER — MICROSOFT GOT PAID; years later a courtroom LAWSUIT "HID THE IBM DEAL TO BUY CHEAPLY", SETTLEMENT $1M', {
    mood: 'light', Component: MsDos, beats: Object.values(KD), sfx: [['s42:paid', 'pop', 0.05]] }),
  makePiece('ms-windows', 'Alive redraw, s44–s48: a big beige monitor typing green commands C:\\> DIR on black, then turning blue as NOTEPAD, CALENDAR, CALCULATOR and PAINT boxes pop open and a pointer follows a mouse on the desk, NOVEMBER 1985 WINDOWS 1.0; March 1986 a trading floor with a ringing bell and ten traders on phones, the board OPENED $21 · RAISED $61M climbing to $28 as everyone cheers under confetti', {
    mood: 'light', Component: Windows, beats: Object.values(KW), sfx: [['s45:windows', 'pop', 0.05], ['s48:twentyeight', 'pop', 0.05]] }),
  makePiece('ms-shares', 'Alive redraw, s49–s55: you holding a green-bordered certificate 1 SHARE bought at $21 in 1986, a gold 9 SPLITS badge; a pizza cut into 1 → 2 → 4 → 8 slices, SAME PIZZA, A SPLIT ADDS NO VALUE BY ITSELF; a grid of certificates multiplying ×2 seven times then ×1.5 twice to 288; NOV 12 2026 CLOSE $523 × 288 as a vault door spins open on cash, ~$150,000 FROM ONE $21 SHARE, BEFORE ANY DIVIDENDS', {
    mood: 'light', Component: Shares, beats: Object.values(KS), sfx: [['s53:eightyeight', 'pop', 0.05], ['s55:thousand', 'pop', 0.06]] }),
]
