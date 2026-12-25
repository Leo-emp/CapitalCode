// ============================================================
// MSX part c — s56–s96.
// ms-win95 (s56–s60): August 1995 launch night: a queue around a computer shop, boxes stacked to the ceiling, a counter
//   racing to 1M+ copies in 4 days; Office beside it (WORD for writing, EXCEL for numbers); an office floor where every
//   desk lights the window tiles — and a storm cloud PROBLEM forming over it.
// ms-court (s61–s71): May 1998 a marble court, the US government + 20 states vs Microsoft; the browser as a front door to
//   websites; Windows arrives with its own browser bolted inside; a big hand squeezing the rival browser NETSCAPE;
//   2000 the judge's gavel and a saw line splitting the building in two (WINDOWS | EVERYTHING ELSE); APPEALED;
//   June 2001 the higher court tears up the order; settlement: share technical details + outside checks for 5 years;
//   the building stays ONE PIECE; Europe fines €497M.
// ms-phones (s72–s84): the danger is in people's pockets; Jan 2000 a CEO desk nameplate handed over; Windows + Office
//   money keeps pouring; the next big computer = a smartphone; a crowd holds phones running other companies' software;
//   2013 the phone factory deal, closed April 2014 at $7.2B; IT DIDN'T WORK; 2015 a $7.6B write-down drawn as an accounts
//   book with a red eraser; still rich, but missed a generation.
// ms-cloud (s85–s96): a new direction: Feb 2014 a new CEO; the CLOUD at the centre of the plans (AZURE, open since Feb
//   2010); STEP 1 Microsoft builds huge data-centre halls; STEP 2 an online shop needs computers for its website; it
//   rents them over the internet instead of buying; STEP 3 a busy sale day rents more, a quiet day less; STEP 4 pays only
//   for what it uses like an electricity meter; never buys, fixes or replaces a machine; Microsoft earns every time.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag, Tiles, BeigePC } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a classical courthouse / corporate HQ building that can be split in two
const Hall: React.FC<{ x: number; y: number; s?: number; split?: number; label?: string; col?: string }> = ({ x, y, s = 1, split = 0, label, col = '#E8DCC0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((side) => <g key={side} transform={`translate(${side * split * 120} 0) rotate(${side * split * 4})`}>
      <path d={side < 0 ? 'M-420 -420 L0 -560 L0 -420 Z' : 'M0 -560 L420 -420 L0 -420 Z'} fill="#C8B090" stroke={INK} strokeWidth={6} />
      <rect x={side < 0 ? -420 : 0} y={-420} width={420} height={420} fill={col} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 3 }, (_, k) => <rect key={k} x={(side < 0 ? -380 : 50) + k * 120} y={-380} width={44} height={340} fill="#F4ECDC" stroke={INK} strokeWidth={4} />)}
    </g>)}
    {label && <text y={-450} textAnchor="middle" style={BB(40)} fill={INK}>{label}</text>}
  </g>
)

// ------------------------------------------------------------ ms-win95 (s56–s60)
const K5 = {
  s56: 's56', windows: 's56:windows', kept: 's56:kept', spreading: 's56:spreading',
  s57: 's57', ninetyfive: 's57:ninetyfive', came: 's57:came', august: 's57:august', million: 's57:million', copies: 's57:copies', sold: 's57:sold', four: 's57:four', days: 's57:days',
  s58: 's58', next: 's58:next', sat: 's58:sat', office: 's58:office', word: 's58:word', writing: 's58:writing', excel: 's58:excel', numbers: 's58:numbers',
  s59: 's59', put: 's59:put', computer: 's59:computer', office59: 's59:office', almost: 's59:almost', every: 's59:every', desk: 's59:desk', work: 's59:work',
  s60: 's60', being: 's60:being', brought: 's60:brought', brand: 's60:brand', problem: 's60:problem',
}
const Win95: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, K5)
  const shot = cut(f, [[0, 'launch'], [q.s58 - 4, 'boxes'], [q.s59 - 4, 'floor']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'launch' && (() => {
        // # launch night: a shop front under searchlights, a long queue, boxes flying off the shelves, a copies counter
        const n = Math.round(lerp(0, 1000000, span(f, q.copies, q.days + 10)))
        return <g>
          <rect width={W} height={H} fill="#1A1838" />
          {[0, 1].map((k) => <path key={k} d={`M${600 + k * 700} 1080 L${400 + k * 900 + Math.sin(f / 20 + k) * 200} 0 L${520 + k * 900 + Math.sin(f / 20 + k) * 200} 0 Z`} fill="#FFF4C8" opacity={0.12} />)}
          <rect x={0} y={FL - 100} width={W} height={H - FL + 100} fill="#3A3448" />
          <g transform="translate(1260 860)"><rect x={-460} y={-520} width={920} height={520} fill="#E8E0D0" stroke={INK} strokeWidth={6} /><rect x={-420} y={-400} width={840} height={300} fill="#FFF4C8" stroke={INK} strokeWidth={5} />{Array.from({ length: 14 }, (_, k) => <g key={k} transform={`translate(${-380 + (k % 7) * 120} ${-340 + Math.floor(k / 7) * 130})`}><rect x={-44} y={-50} width={88} height={110} fill="#2AA4F0" stroke={INK} strokeWidth={3} /><g transform="translate(0 0) scale(0.35)"><Tiles x={0} y={0} /></g></g>)}<rect x={-460} y={-570} width={920} height={60} fill={C.red} stroke={INK} strokeWidth={5} /><text y={-526} textAnchor="middle" style={BB(42)} fill="#FFFFFF">COMPUTER SHOP · OPEN AT MIDNIGHT</text></g>
          {Array.from({ length: 16 }, (_, k) => <Mini key={k} x={760 - k * 56} y={FL - 20 + (k % 2) * 10} s={2.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 6 + k)) * 6} />)}
          <Calendar x={260} y={220} top="AUGUST" big="1995" c={C.red} s={0.9} />
          <Board x={760} y={220} w={560} h={200} c="#0A1E2A" o={on(f, q.copies - 6, 8)}><text x={0} y={-40} textAnchor="middle" style={BB(36)} fill="#9AF0E0">WINDOWS 95 · COPIES · FIRST 4 DAYS</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={C.gold}>{n.toLocaleString('en-US')}{n >= 1000000 ? '+' : ''}</text></Board>
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.sold) / 30 + k / 6) % 1; return f > q.sold && <g key={k} transform={`translate(${lerp(900, 600 - k * 60, t)} ${FL - 60 - Math.sin(t * Math.PI) * 120})`}><rect x={-30} y={-36} width={60} height={72} fill="#2AA4F0" stroke={INK} strokeWidth={3} /></g> })}
        </g>
      })()}
      {shot === 'boxes' && (() => {
        // # two big retail boxes side by side: WINDOWS and OFFICE; OFFICE opens to show WORD (a letter) and EXCEL (a grid)
        const open = on(f, q.word, 16)
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C4D0" />
          <g transform="translate(520 900)"><rect x={-200} y={-560} width={400} height={560} fill="#2AA4F0" stroke={INK} strokeWidth={6} /><Tiles x={0} y={-340} s={1.3} /><text y={-100} textAnchor="middle" style={BB(60)} fill="#FFFFFF">WINDOWS</text></g>
          <g transform={`translate(1240 900) scale(${pop(f, q.office)})`}><rect x={-220} y={-560} width={440} height={560} fill="#F25A3A" stroke={INK} strokeWidth={6} /><text y={-460} textAnchor="middle" style={BB(66)} fill="#FFFFFF">OFFICE</text>
            <g transform={`translate(-110 ${-260 - open * 80})`} opacity={open}><rect x={-100} y={-120} width={200} height={240} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-100} y={-120} width={200} height={40} fill="#2A6AC8" /><text y={-92} textAnchor="middle" style={BB(28)} fill="#FFFFFF">WORD</text>{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M-80 ${-60 + k * 28} H${70 - (k % 2) * 40}`} stroke={C.grey} strokeWidth={6} />)}</g>
            <g transform={`translate(110 ${-260 - on(f, q.excel, 16) * 80})`} opacity={on(f, q.excel, 16)}><rect x={-100} y={-120} width={200} height={240} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-100} y={-120} width={200} height={40} fill="#2A8A4A" /><text y={-92} textAnchor="middle" style={BB(28)} fill="#FFFFFF">EXCEL</text>{Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, k) => <rect key={`${r}${k}`} x={-90 + k * 46} y={-70 + r * 36} width={44} height={34} fill={r === 0 ? '#D8F0D8' : '#FFFFFF'} stroke="#8AB08A" strokeWidth={2} />))}</g></g>
          <Tag x={880} y={140} t="SITTING RIGHT NEXT TO IT" s={0.8} fill={C.paper} o={on(f, q.sat, 8)} />
          <Tag x={1240} y={1010} t="WRITING · NUMBERS" s={0.7} fill="#B8F0A0" o={on(f, q.numbers, 8)} />
        </g>
      })()}
      {shot === 'floor' && (() => {
        // # an open-plan office: row after row of desks lighting up with the window tiles; then a dark storm cloud swells over it
        const storm = on(f, q.problem, 20)
        return <g>
          <rect width={W} height={H} fill={storm > 0.3 ? '#C8CCD8' : '#F4F0E8'} />
          {Array.from({ length: 4 }, (_, r) => Array.from({ length: 7 }, (_, k) => { const s = 0.5 + r * 0.15; const x = 960 + (k - 3) * 260 * s * 1.3; const y = 420 + r * 160; const lit = on(f, q.put + (r * 7 + k) * 2, 6); return <g key={`${r}${k}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={0} width={240} height={20} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={-80} y={-130} width={160} height={120} rx={8} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><rect x={-70} y={-120} width={140} height={100} fill={lit > 0.5 ? '#2A8AC8' : '#1A2030'} /><g transform="translate(0 -70) scale(0.5)" opacity={lit}><Tiles x={0} y={0} /></g></g> }))}
          <g transform={`translate(960 ${lerp(-300, 180, storm)})`} opacity={storm}>{[[-200, 0, 180], [0, -40, 220], [200, 0, 180], [-80, 60, 160], [120, 60, 160]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#4A4A5A" />)}<path d="M-20 120 L-60 240 L0 220 L-30 340" stroke={C.sun} strokeWidth={16} fill="none" opacity={(f % 20) < 6 ? 1 : 0.2} /></g>
          <Tag x={960} y={1010} t="ON ALMOST EVERY DESK AT WORK" s={0.8} fill={C.paper} o={on(f, q.desk, 8) * (1 - storm)} />
          <Tag x={960} y={1010} t="A BRAND NEW PROBLEM" s={0.9} fill={C.red} ink="#FFFFFF" o={storm} />
        </g>
      })()}
      <WGrade id="m95" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s58 - 4} /><Flash f={f} at={q.s59 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-court (s61–s71)
const KC = {
  s61: 's61', may: 's61:may', ninetyeight: 's61:ninetyeight', government: 's61:government', twenty: 's61:twenty', took: 's61:took', court: 's61:court',
  s62: 's62', web: 's62:web', browser: 's62:browser', visit: 's62:visit', websites: 's62:websites',
  s63: 's63', own: 's63:own', internet: 's63:internet', explorer: 's63:explorer', inside: 's63:inside', windows: 's63:windows',
  s64: 's64', said: 's64:said', grip: 's64:grip', squeeze: 's64:squeeze', rival: 's64:rival', netscape: 's64:netscape',
  s65: 's65', judge: 's65:judge', ruled: 's65:ruled', broken: 's65:broken', law: 's65:law', ordered: 's65:ordered', split: 's65:split', companies: 's65:companies',
  s66: 's66', keep: 's66:keep', windows66: 's66:windows', other: 's66:other', everything: 's66:everything', office: 's66:office',
  s67: 's67', appealed: 's67:appealed',
  s68: 's68', june: 's68:june', higher: 's68:higher', threw: 's68:threw', breakup: 's68:breakup', order: 's68:order',
  s69: 's69', companies69: 's69:companies', settled: 's69:settled', share: 's69:share', technical: 's69:technical', accept: 's69:accept', outside: 's69:outside', checks: 's69:checks', five: 's69:five', years: 's69:years',
  s70: 's70', stayed: 's70:stayed', piece: 's70:piece',
  s71: 's71', europe: 's71:europe', regulators: 's71:regulators', fined: 's71:fined', ninetyseven: 's71:ninetyseven', euros: 's71:euros',
}
const Court: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'steps'], [q.s62 - 4, 'browser'], [q.s64 - 4, 'squeeze'], [q.s65 - 4, 'split'], [q.s67 - 4, 'appeal'], [q.s71 - 4, 'eu']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'steps' && (() => {
        // # court steps: government lawyers and 20 state flags march up; a summons stamped MICROSOFT
        return <g>
          <Grad id="mc-sky" top="#9AB8E0" bottom="#EAF0F8" />
          <Hall x={960} y={760} s={1.1} label="COURT" col="#F0E8D8" />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={260 + k * 40} y={760 + k * 30} width={1400 - k * 80} height={30} fill="#E0D8C8" stroke={INK} strokeWidth={3} />)}
          <rect x={0} y={940} width={W} height={H - 940} fill="#C8C0B0" />
          {Array.from({ length: 20 }, (_, k) => <g key={k} transform={`translate(${120 + k * 88} ${1010 - (k % 2) * 20})`} opacity={on(f, q.twenty + k, 4)}><path d="M0 0 V-90" stroke={INK} strokeWidth={4} /><rect x={0} y={-90} width={50} height={32} fill={k % 3 === 0 ? '#C8443A' : k % 3 === 1 ? '#FFFFFF' : '#3A5AA8'} stroke={INK} strokeWidth={2} /></g>)}
          <Calendar x={260} y={220} top="MAY" big="1998" c={C.red} s={0.9} />
          <g transform={`translate(1600 300) rotate(4) scale(${pop(f, q.court)})`}><rect x={-200} y={-130} width={400} height={260} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-70} textAnchor="middle" style={BB(30)} fill={INK}>U.S. GOVERNMENT + 20 STATES</text><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>v.</text><text y={40} textAnchor="middle" style={BB(50)} fill={C.red}>MICROSOFT</text></g>
          {['lawyer', 'plDad', 'bbHost'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s61, 'walkA', 'neutral', 'walkB', 10], [q.court, 'point', 'angry']])} at={P(lerp(500 + k * 150, 760 + k * 150, span(f, q.s61, q.court)), 980 - k * 4, 0.6)} f={f} seed={k + 5} />)}
        </g>
      })()}
      {shot === 'browser' && (() => {
        // # the browser as a front door you open to visit websites; then a Windows box arrives with its own door bolted inside
        const inside = f >= q.s63
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C4D0" />
          {!inside && <g>
            <g transform="translate(760 900)"><rect x={-200} y={-560} width={400} height={560} fill="#8A5A3A" stroke={INK} strokeWidth={8} /><rect x={-170} y={-530} width={340} height={530} fill="#BDE6FF" transform={`scale(${1 - on(f, q.visit, 16) * 0.7} 1)`} /><circle cx={140} cy={-280} r={14} fill={C.gold} /><text y={-600} textAnchor="middle" style={BB(56)} fill={INK}>WEB BROWSER</text></g>
            {['NEWS', 'SHOP', 'MAIL'].map((t, k) => <g key={t} transform={`translate(${1300 + (k % 2) * 220} ${300 + k * 190}) scale(${pop(f, q.websites + k * 4)})`}><rect x={-120} y={-70} width={240} height={140} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-120} y={-70} width={240} height={34} rx={10} fill={MINI_C[k + 2]} /><text y={30} textAnchor="middle" style={BB(40)} fill={INK}>{t}</text></g>)}
            <Cast who="ubFriendA" pose={act(f, [[q.s62, 'walkA', 'smiling', 'walkB', 10], [q.visit, 'push', 'smiling']])} at={P(lerp(300, 520, span(f, q.s62, q.visit)), FL + 80, 0.8)} f={f} seed={4} />
          </g>}
          {inside && <g>
            <g transform="translate(860 900)"><rect x={-320} y={-620} width={640} height={620} fill="#2AA4F0" stroke={INK} strokeWidth={8} /><Tiles x={0} y={-500} s={1} /><text y={-370} textAnchor="middle" style={BB(56)} fill="#FFFFFF">WINDOWS</text>
              <g transform={`translate(0 ${lerp(-500, -40, on(f, q.inside, 18))})`}><rect x={-120} y={-260} width={240} height={260} fill="#8A5A3A" stroke={INK} strokeWidth={6} /><text y={-120} textAnchor="middle" style={BB(30)} fill="#FFFFFF">INTERNET</text><text y={-80} textAnchor="middle" style={BB(30)} fill="#FFFFFF">EXPLORER</text></g>
              {[-140, 140].map((bx) => <circle key={bx} cx={bx} cy={-150} r={16} fill="#9AA4B0" stroke={INK} strokeWidth={4} opacity={on(f, q.windows, 6)} />)}</g>
            <Tag x={1500} y={300} t="ITS OWN BROWSER, BUILT IN" s={0.8} fill="#FFF0D8" o={on(f, q.explorer, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'squeeze' && (() => {
        // # a giant blue hand (labelled WINDOWS GRIP) closes around a small rival browser door labelled NETSCAPE, which buckles
        const grip = on(f, q.squeeze, 20)
        return <g>
          <rect width={W} height={H} fill="#F4ECE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform={`translate(960 640) scale(${1 - grip * 0.35} ${1 - grip * 0.08})`}><rect x={-140} y={-280} width={280} height={400} fill="#3A8A8A" stroke={INK} strokeWidth={8} /><text y={-60} textAnchor="middle" style={BB(44)} fill="#FFFFFF">NETSCAPE</text></g>
          {[-1, 1].map((side) => <g key={side} transform={`translate(${960 + side * lerp(520, 240, grip)} 560) scale(${side} 1)`}><path d="M-260 -200 Q-60 -260 0 -120 L20 220 Q-60 300 -260 240 Z" fill="#2A6AC8" stroke={INK} strokeWidth={8} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${-100 + k * 80} Q60 ${-110 + k * 80} 70 ${-60 + k * 80}`} stroke={INK} strokeWidth={6} fill="#2A6AC8" />)}</g>)}
          <Tag x={960} y={140} t="USING ITS GRIP ON WINDOWS" s={0.9} fill={C.paper} o={on(f, q.grip, 8)} />
          <Tag x={960} y={1000} t="TO SQUEEZE OUT A RIVAL" s={0.8} fill="#FFF0D8" o={on(f, q.rival, 8)} />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # 2000: the gavel slams; a red dashed saw line runs down the HQ; the halves drift apart: WINDOWS | EVERYTHING ELSE (OFFICE…)
        const sp = on(f, q.split, 24)
        return <g>
          <rect width={W} height={H} fill="#F0ECE4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <Hall x={960} y={FL - 20} s={1.15} split={sp} label="MICROSOFT" col="#E8F0FA" />
          <path d={`M960 ${FL - 680} V${FL}`} stroke={C.red} strokeWidth={8} strokeDasharray="24 16" opacity={on(f, q.ordered, 8) * (1 - sp)} />
          <g transform={`translate(260 380) rotate(${-40 + 40 * Math.min(1, Math.max(0, 1 - Math.abs(f - q.ruled) / 6))})`}><rect x={-20} y={-10} width={220} height={24} fill={C.wood2} stroke={INK} strokeWidth={4} /><rect x={-80} y={-50} width={110} height={90} rx={12} fill={C.wood} stroke={INK} strokeWidth={5} /></g>
          <Calendar x={1700} y={200} top="YEAR" big="2000" c={C.red} s={0.8} />
          <Tag x={540} y={240} t="BROKE THE LAW → SPLIT IN TWO" s={0.7} fill={C.paper} o={on(f, q.broken, 8)} />
          {f >= q.s66 && <g><Tag x={560} y={1010} t="WINDOWS" s={0.9} fill="#BDE6FF" o={on(f, q.windows66, 8)} /><Tag x={1360} y={1010} t="EVERYTHING ELSE · OFFICE" s={0.8} fill="#FFE0D0" o={on(f, q.everything, 8)} /></g>}
        </g>
      })()}
      {shot === 'appeal' && (() => {
        // # APPEALED stamp; June 2001 a higher court rips the BREAKUP ORDER in half; settlement scroll: share technical details,
        //   outside checks for 5 years; the HQ glues back into ONE PIECE
        const rip = on(f, q.threw, 16)
        const settle = f >= q.s69
        return <g>
          <rect width={W} height={H} fill="#EEF0F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C0C4D0" />
          {!settle && <g>
            <g transform={`translate(${760 - rip * 120} 520) rotate(${-rip * 12})`}><rect x={-300} y={-320} width={300} height={640} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text x={-150} y={-240} textAnchor="middle" style={BB(40)} fill={INK}>BREAKUP</text></g>
            <g transform={`translate(${760 + rip * 120} 520) rotate(${rip * 12})`}><rect x={0} y={-320} width={300} height={640} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text x={150} y={-240} textAnchor="middle" style={BB(40)} fill={INK}>ORDER</text></g>
            <g transform={`translate(1460 300) rotate(-8) scale(${pop(f, q.appealed)})`}><rect x={-220} y={-56} width={440} height={112} rx={12} fill="none" stroke={C.blue} strokeWidth={10} /><text y={24} textAnchor="middle" style={BB(70)} fill={C.blue}>APPEALED</text></g>
            <Calendar x={1460} y={660} top="JUNE" big="2001" c={C.red} s={0.8} />
          </g>}
          {settle && <g>
            <g transform="translate(600 500)"><rect x={-300} y={-300} width={600} height={600} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-230} textAnchor="middle" style={BB(50)} fill={INK}>SETTLEMENT</text>
              {[['SHARE TECHNICAL DETAILS', q.technical], ['ACCEPT OUTSIDE CHECKS', q.outside], ['FOR 5 YEARS', q.five]].map(([t, at], k) => <g key={t as string} opacity={on(f, at as number, 6)}><circle cx={-240} cy={-120 + k * 120} r={22} fill={C.green} stroke={INK} strokeWidth={3} /><text x={-200} y={-106 + k * 120} style={BB(38)} fill={INK}>{t as string}</text></g>)}</g>
            <Hall x={1420} y={FL - 20} s={0.8} split={1 - on(f, q.stayed, 20)} label="ONE PIECE" col="#E8F0FA" />
          </g>}
        </g>
      })()}
      {shot === 'eu' && (() => {
        // # Europe: a blue starred banner; a fine ticket €497M slides across the desk
        return <g>
          <rect width={W} height={H} fill="#1E3A8A" />
          <g transform="translate(960 400)">{Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <path key={k} d="M0 -22 L6 -6 L22 -6 L10 4 L14 20 L0 10 L-14 20 L-10 4 L-22 -6 L-6 -6 Z" fill="#FFD21A" transform={`translate(${Math.cos(a) * 260} ${Math.sin(a) * 260})`} opacity={on(f, q.europe + k, 4)} /> })}</g>
          <g transform={`translate(${lerp(2200, 960, on(f, q.fined, 20))} 420) rotate(-4)`}><rect x={-340} y={-160} width={680} height={320} rx={16} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" style={BB(44)} fill={INK}>FINE · EUROPEAN REGULATORS</text><text y={60} textAnchor="middle" style={BB(140)} fill={C.red}>€497M</text></g>
          <rect x={0} y={FL - 60} width={W} height={H - FL + 60} fill="#2A4A9A" />
          <Tag x={960} y={900} t="IN EUROPE, LATER" s={0.9} fill={C.paper} o={on(f, q.regulators, 8)} />
        </g>
      })()}
      <WGrade id="mct" tint="#FFB86A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s62 - 4} /><Flash f={f} at={q.s63} /><Flash f={f} at={q.s64 - 4} /><Flash f={f} at={q.s65 - 4} /><Flash f={f} at={q.s67 - 4} /><Flash f={f} at={q.s69} /><Flash f={f} at={q.s71 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-phones (s72–s84)
const KP = {
  s72: 's72', biggest: 's72:biggest', danger: 's72:danger', wasn: "s72:wasn't", courtroom: 's72:courtroom',
  s73: 's73', show: 's73:show', pockets: 's73:pockets',
  s74: 's74', january: 's74:january', bill: 's74:bill', handed: 's74:handed', chief: 's74:chief', job: 's74:job', colleague: 's74:colleague', steve: 's74:steve', ballmer: 's74:ballmer',
  s75: 's75', office: 's75:office', kept: 's75:kept', plenty: 's75:plenty', money: 's75:money',
  s76: 's76', next: 's76:next', big: 's76:big', turned: 's76:turned', smartphone: 's76:smartphone',
  s77: 's77', phones: 's77:phones', bought: 's77:bought', ran: 's77:ran', apple: 's77:apple', google: 's77:google', not: 's77:not',
  s78: 's78', own: 's78:own', never: 's78:never', caught: 's78:caught',
  s79: 's79', thirteen: 's79:thirteen', agreed: 's79:agreed', buy: 's79:buy', nokia: "s79:nokia's", business: 's79:business', build: 's79:build',
  s80: 's80', deal: 's80:deal', closed: 's80:closed', april: 's80:april', seven: 's80:seven', billion: 's80:billion',
  s81: 's81', didn: "s81:didn't", work: 's81:work',
  s82: 's82', phone82: 's82:phone', fifteen: 's82:fifteen', wrote: 's82:wrote', six: 's82:six', billion82: 's82:billion', tied: 's82:tied',
  s83: 's83', writedown: 's83:writedown', means: 's83:means', admitting: 's83:admitting', accounts: 's83:accounts', worth: 's83:worth', less: 's83:less', thought: 's83:thought',
  s84: 's84', still: 's84:still', rich: 's84:rich', missed: 's84:missed', kind: 's84:kind', generation: 's84:generation',
}
const Phones: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'pocket'], [q.s74 - 4, 'desk'], [q.s76 - 4, 'crowd'], [q.s79 - 4, 'factory'], [q.s82 - 4, 'ledger']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'pocket' && (() => {
        // # the court shrinks into the background; a giant jeans pocket in front — a phone peeks out, glowing: THE DANGER
        const up = on(f, q.pockets, 20)
        return <g>
          <rect width={W} height={H} fill="#EAE4F0" />
          <g opacity={1 - on(f, q.s73, 14)}><Hall x={960} y={700} s={0.5} label="COURTROOM" /><Tag x={960} y={820} t="NOT HERE" s={0.7} fill={C.paper} o={on(f, q.wasn, 8)} /></g>
          <g transform={`translate(960 ${lerp(1400, 640, on(f, q.show, 20))})`}><path d="M-420 -200 Q-420 300 0 360 Q420 300 420 -200 Z" fill="#3A5A9A" stroke={INK} strokeWidth={8} /><path d="M-380 -200 Q0 -60 380 -200" stroke="#E8B84A" strokeWidth={6} strokeDasharray="20 12" fill="none" />
            <g transform={`translate(0 ${lerp(60, -240, up)})`}><Phone x={0} y={0} s={2.2}><circle cx={0} cy={0} r={18} fill={C.sun} opacity={0.4 + 0.4 * Math.sin(f / 4)} /></Phone></g></g>
          <Tag x={960} y={120} t="THE BIGGEST DANGER" s={1} fill={C.red} ink="#FFFFFF" o={on(f, q.danger, 8)} />
        </g>
      })()}
      {shot === 'desk' && (() => {
        // # Jan 2000: the chief-executive nameplate slides across the desk from the founder to his longtime colleague; meanwhile
        //   two money pipes (WINDOWS, OFFICE) keep pouring coins into a vault
        return <g>
          <rect width={W} height={H} fill="#F4ECDC" />
          <Window id="mdk-w" x={1300} y={100} w={480} h={340} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          {f < q.s75 && <g>
            <rect x={300} y={700} width={1100} height={40} fill={C.wood} stroke={INK} strokeWidth={6} />
            <g transform={`translate(${lerp(560, 1140, on(f, q.handed, 24))} 660)`}><rect x={-150} y={-40} width={300} height={80} fill={C.gold2} stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>CHIEF EXECUTIVE</text></g>
            <Cast who="msFounderA" pose={act(f, [[q.s74, 'present', 'smiling'], [q.handed, 'offer', 'smiling']])} at={P(380, FL + 80, 0.82)} f={f} seed={2} />
            <Cast who="bbDubin" pose={act(f, [[q.s74, 'idle', 'neutral'], [q.handed, 'receive', 'smiling'], [q.ballmer, 'fistPump', 'smiling']])} at={P(1400, FL + 80, 0.82)} f={f} flip seed={8} />
            <Tag x={380} y={300} t="BILL GATES" s={0.6} fill={C.paper} o={on(f, q.bill, 6)} /><Tag x={1400} y={300} t="STEVE BALLMER" s={0.6} fill={C.paper} o={on(f, q.steve, 6)} />
            <Calendar x={860} y={220} top="JANUARY" big="2000" c={C.red} s={0.8} />
          </g>}
          {f >= q.s75 && <g>
            {[['WINDOWS', '#2AA4F0', 500], ['OFFICE', '#F25A3A', 1100]].map(([t, col, x]) => <g key={t as string}><rect x={(x as number) - 60} y={0} width={120} height={520} fill={col as string} stroke={INK} strokeWidth={6} /><text x={x as number} y={260} textAnchor="middle" style={BB(40)} fill="#FFFFFF" transform={`rotate(-90 ${x} 260)`}>{t as string}</text>
              {Array.from({ length: 5 }, (_, k) => { const t2 = ((f - q.s75) / 24 + k / 5) % 1; return <Coin key={k} x={(x as number) + (rr(k) - 0.5) * 60} y={540 + t2 * 300} s={0.6} /> })}</g>)}
            <g transform="translate(800 900)"><rect x={-500} y={-60} width={1000} height={120} rx={10} fill="#5A6070" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(54)} fill={C.gold}>PLENTY OF MONEY</text></g>
          </g>}
        </g>
      })()}
      {shot === 'crowd' && (() => {
        // # the next big computer = a smartphone; a street crowd holding phones; each phone shows "APPLE" or "GOOGLE" software,
        //   a tiny Microsoft phone at the side with nobody holding it — NEVER CAUGHT UP
        return <g>
          <Grad id="mph-sky" top="#9AD4FF" bottom="#FFF0D8" />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={440 + rr(k) * 120} width={150} height={600} fill={['#E8D0C0', '#D0DCE8', '#E0E8D0'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          {f < q.s77 && <g transform={`translate(960 520) scale(${pop(f, q.s76)})`}><Phone x={0} y={0} s={4} /><text y={360} textAnchor="middle" style={BB(70)} fill={INK}>THE NEXT BIG COMPUTER</text></g>}
          {f >= q.s77 && <g>
            {Array.from({ length: 9 }, (_, k) => { const who = ['lawyer', 'bbSara', 'ikWorker', 'plMum', 'ubFriendA', 'coder', 'bbHost', 'plDad', 'arTeen'][k]; const appl = k % 2 === 0; return <g key={k}><Cast who={who} pose={act(f, [[q.s77, 'phone', 'smiling']])} at={P(140 + k * 200, 1060, 0.6)} f={f} flip={k > 4} seed={k + 3} /><g transform={`translate(${140 + k * 200} 460) scale(${pop(f, (appl ? q.apple : q.google) + k)})`}><rect x={-70} y={-32} width={140} height={64} rx={12} fill={appl ? '#EAEAEA' : '#DFF4E0'} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill={INK}>{appl ? 'APPLE' : 'GOOGLE'}</text></g></g> })}
            <g transform="translate(1780 900)" opacity={on(f, q.s78, 8)}><Phone x={0} y={0} s={1.2} /><text y={150} textAnchor="middle" style={BB(30)} fill={C.grey}>MICROSOFT'S</text></g>
            <Tag x={960} y={150} t="NOT MICROSOFT" s={0.9} fill={C.red} ink="#FFFFFF" o={on(f, q.not, 8) * (1 - on(f, q.s78, 8))} />
            <Tag x={960} y={150} t="NEVER CAUGHT UP" s={0.9} fill="#FFF0D8" o={on(f, q.never, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'factory' && (() => {
        // # 2013 deal: a big phone factory with a conveyor of phones; a handshake; April 2014 the stamp $7.2B; then the
        //   conveyor jams, phones pile up unsold — IT DIDN'T WORK
        const jam = on(f, q.didn, 14)
        return <g>
          <rect width={W} height={H} fill="#E8ECF2" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AA4B0" />
          <g transform="translate(960 600)"><rect x={-700} y={-420} width={1400} height={420} fill="#C8D0DC" stroke={INK} strokeWidth={6} />{[-500, -100, 300].map((x) => <path key={x} d={`M${x} -420 L${x + 100} -520 L${x + 200} -420`} fill="#B0B8C4" stroke={INK} strokeWidth={5} />)}<text y={-460} textAnchor="middle" style={BB(46)} fill={INK}>PHONE BUSINESS (NOKIA)</text></g>
          <rect x={200} y={720} width={1520} height={30} fill="#5A6A88" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 10 }, (_, k) => { const x = jam > 0.5 ? 1500 - (k % 5) * 50 : ((f - q.s79) * 3 + k * 160) % 1520 + 200; return <g key={k} transform={`translate(${x} ${jam > 0.5 ? 690 - Math.floor(k / 5) * 60 : 690})`}><Phone x={0} y={0} s={0.6} /></g> })}
          <Calendar x={260} y={200} top="DEAL" big="2013" c={C.blue} s={0.8} />
          {f >= q.s80 && <g transform={`translate(1500 200) rotate(-6) scale(${pop(f, q.closed)})`}><rect x={-240} y={-70} width={480} height={140} rx={14} fill="none" stroke={C.green2} strokeWidth={10} /><text y={-14} textAnchor="middle" style={BB(36)} fill={C.green2}>CLOSED · APRIL 2014</text><text y={44} textAnchor="middle" style={BB(60)} fill={C.green2}>$7.2B</text></g>}
          <Tag x={960} y={900} t="IT DIDN'T WORK" s={1.1} fill={C.red} ink="#FFFFFF" o={jam} />
          <Cast who="bbDubin" pose={act(f, [[q.s79, 'handshake', 'smiling'], [q.closed, 'celebrate', 'smiling'], [q.didn, 'facepalm', 'worried']])} at={P(300, FL + 80, 0.78)} f={f} seed={8} />
        </g>
      })()}
      {shot === 'ledger' && (() => {
        // # 2015: an accounts book; the PHONE BUSINESS line is rubbed out with a big red eraser: −$7.6B WRITE-DOWN; a little
        //   explainer: PAID → WORTH FAR LESS; then a big clock of eras — the smartphone generation train leaves without them
        const gen = f >= q.s84
        return <g>
          <rect width={W} height={H} fill={gen ? '#EAF0F8' : '#F4EEE0'} />
          {!gen && <g>
            <g transform="translate(760 520)"><rect x={-460} y={-360} width={920} height={720} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><path d="M0 -360 V360" stroke={INK} strokeWidth={4} /><text x={-230} y={-290} textAnchor="middle" style={BB(40)} fill={INK}>ACCOUNTS</text>
              {['WINDOWS', 'OFFICE', 'SERVERS', 'PHONE BUSINESS', 'XBOX'].map((t, k) => <g key={t}><text x={-420} y={-200 + k * 110} style={BB(40)} fill={INK}>{t}</text><text x={420} y={-200 + k * 110} textAnchor="end" style={BB(40)} fill={k === 3 && f > q.wrote ? C.red : INK}>{k === 3 ? (f > q.wrote ? '−$7.6B' : '$7.2B') : '✓'}</text></g>)}
              <rect x={-430} y={110} width={860} height={10} fill={C.red} opacity={on(f, q.wrote, 10)} transform={`scale(${on(f, q.wrote, 14)} 1)`} /></g>
            <g transform={`translate(${lerp(1000, 300, span(f, q.wrote, q.tied + 10))} 600) rotate(-20)`} opacity={on(f, q.wrote - 6, 6)}><rect x={-90} y={-40} width={180} height={80} rx={10} fill="#FF8A9A" stroke={INK} strokeWidth={5} /><rect x={-90} y={-40} width={70} height={80} rx={10} fill="#3A6AB8" stroke={INK} strokeWidth={5} /></g>
            <Calendar x={1460} y={220} top="YEAR" big="2015" c={C.red} s={0.8} />
            <g transform="translate(1520 600)" opacity={on(f, q.writedown, 8)}><rect x={-260} y={-150} width={520} height={300} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-90} textAnchor="middle" style={BB(40)} fill={INK}>A WRITE-DOWN =</text><text y={-20} textAnchor="middle" style={BB(34)} fill={INK} opacity={on(f, q.admitting, 6)}>ADMITTING IN YOUR BOOKS</text><text y={40} textAnchor="middle" style={BB(34)} fill={INK} opacity={on(f, q.worth, 6)}>IT'S WORTH FAR LESS</text><text y={100} textAnchor="middle" style={BB(34)} fill={INK} opacity={on(f, q.thought, 6)}>THAN YOU PAID</text></g>
          </g>}
          {gen && <g>
            <rect x={0} y={760} width={W} height={H - 760} fill="#B8C0CC" /><rect x={0} y={740} width={W} height={20} fill="#6A6A70" />
            <g transform={`translate(${lerp(700, 2400, span(f, q.missed, q.generation + 30))} 740)`}><rect x={-500} y={-220} width={1000} height={200} rx={30} fill="#2A8A6A" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-460 + k * 160} y={-190} width={120} height={80} fill="#BDE6FF" stroke={INK} strokeWidth={3} />)}<text y={-50} textAnchor="middle" style={BB(46)} fill="#FFFFFF">SMARTPHONE GENERATION</text></g>
            <Cast who="bbDubin" pose={act(f, [[q.s84, 'idle', 'neutral'], [q.missed, 'reachUp', 'worried'], [q.generation, 'slump', 'worried']])} at={P(360, 1000, 0.8)} f={f} seed={8} />
            <g transform="translate(360 400)"><Bill x={-60} y={0} s={0.8} /><Bill x={40} y={-20} s={0.8} /><Bill x={0} y={30} s={0.8} /></g>
            <Tag x={960} y={160} t="STILL RICH — BUT MISSED A GENERATION" s={0.75} fill={C.paper} o={on(f, q.still, 8)} />
          </g>}
        </g>
      })()}
      <WGrade id="mp" tint="#FFB86A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s74 - 4} /><Flash f={f} at={q.s75} /><Flash f={f} at={q.s76 - 4} /><Flash f={f} at={q.s77} /><Flash f={f} at={q.s79 - 4} /><Flash f={f} at={q.s82 - 4} /><Flash f={f} at={q.s84} />
    </g>
  )
}

// ------------------------------------------------------------ ms-cloud (s85–s96)
const KL = {
  s85: 's85', needed: 's85:needed', direction: 's85:direction', leader: 's85:leader',
  s86: 's86', february: 's86:february', named: 's86:named', satya: 's86:satya', nadella: 's86:nadella',
  s87: 's87', cloud: 's87:cloud', center: 's87:center', plans: 's87:plans',
  s88: 's88', azure: 's88:azure', opened: 's88:opened', paying: 's88:paying', customers: 's88:customers', ten: 's88:ten',
  s89: 's89', works: 's89:works', step: 's89:step',
  s90: 's90', one: 's90:one', builds: 's90:builds', huge: 's90:huge', buildings: 's90:buildings', computers: 's90:computers', centers: 's90:centers',
  s91: 's91', two: 's91:two', business: 's91:business', online: 's91:online', shop: 's91:shop', needs: 's91:needs', website: 's91:website',
  s92: 's92', instead: 's92:instead', buying: 's92:buying', machines: 's92:machines', rents: 's92:rents', internet: 's92:internet',
  s93: 's93', three: 's93:three', busy: 's93:busy', sale: 's93:sale', more: 's93:more', quiet: 's93:quiet', less: 's93:less',
  s94: 's94', four: 's94:four', pays: 's94:pays', only: 's94:only', uses: 's94:uses', electricity: 's94:electricity', bill: 's94:bill',
  s95: 's95', never: 's95:never', buy: 's95:buy', fix: 's95:fix', replace: 's95:replace', machine: 's95:machine',
  s96: 's96', earns: 's96:earns', money: 's96:money', every: 's96:every', work: 's96:work', someone: 's96:someone',
}
const Cloud: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'leader'], [q.s87 - 4, 'cloud'], [q.s89 - 4, 'dc'], [q.s91 - 4, 'shop'], [q.s93 - 4, 'dial'], [q.s94 - 4, 'meter']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'leader' && (() => {
        // # a compass needle swings to a NEW DIRECTION; Feb 2014 a new chief executive steps up to the window (named on a tag)
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          <Window id="ml-w" x={1180} y={120} w={600} h={460} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C4D0" />
          <g transform={`translate(520 440) scale(${pop(f, q.direction)})`}><circle r={220} fill="#FFFDF0" stroke={INK} strokeWidth={8} />{['N', 'E', 'S', 'W'].map((d, k) => <text key={d} x={Math.sin(k * Math.PI / 2) * 170} y={-Math.cos(k * Math.PI / 2) * 170 + 16} textAnchor="middle" style={BB(46)} fill={INK}>{d}</text>)}<g transform={`rotate(${lerp(-140, 40, on(f, q.direction, 30)) + Math.sin(f / 6) * 4})`}><path d="M0 -150 L24 0 L0 20 L-24 0 Z" fill={C.red} stroke={INK} strokeWidth={4} /><path d="M0 150 L24 0 L-24 0 Z" fill="#E8E8E8" stroke={INK} strokeWidth={4} /></g></g>
          <Calendar x={860} y={240} top="FEBRUARY" big="2014" c={C.red} s={0.8} />
          <Cast who="lawyer" pose={act(f, [[q.s86, 'walkA', 'smiling', 'walkB', 10], [q.named, 'present', 'smiling'], [q.nadella, 'waveA', 'smiling', 'waveB', 12]])} at={P(lerp(1900, 1460, span(f, q.s86, q.named)), FL + 80, 0.84)} f={f} flip seed={6} />
          <Tag x={1460} y={680} t="NEW CEO · SATYA NADELLA" s={0.7} fill={C.paper} o={on(f, q.satya, 8)} />
        </g>
      })()}
      {shot === 'cloud' && (() => {
        // # a planning table: the cloud token placed in the dead centre of the map; a sign AZURE, OPEN SINCE FEB 2010
        return <g>
          <Grad id="mcl-sky" top="#5AA8F0" bottom="#DDF0FF" />
          {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={(k * 380 + f * 0.6) % 2200 - 140} cy={160 + (k % 3) * 60} rx={160} ry={50} fill="#FFFFFF" opacity={0.7} />)}
          <rect x={0} y={760} width={W} height={H - 760} fill="#8A6A4A" />
          <g transform="translate(960 760)"><path d="M-760 0 L-640 -260 H640 L760 0 Z" fill="#E8DCC0" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-560 + (k % 4) * 300} y={-220 + Math.floor(k / 4) * 110} width={140} height={70} rx={8} fill={['#FFE8A0', '#C8E8FF', '#E8FFE0', '#FFE0E8'][k % 4]} stroke={INK} strokeWidth={3} opacity={0.6} />)}</g>
          <g transform={`translate(960 ${lerp(200, 600, on(f, q.center, 20))}) scale(${lerp(1.6, 1, on(f, q.center, 20))})`}><path d="M-160 40 Q-200 -40 -110 -60 Q-80 -140 10 -110 Q80 -170 140 -90 Q220 -80 190 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={0} textAnchor="middle" style={BB(56)} fill="#2A6AC8">CLOUD</text></g>
          <Board x={960} y={110} w={600} h={160} c="#0A1E2A" o={on(f, q.azure, 8)}><text x={0} y={-20} textAnchor="middle" style={BB(70)} fill={C.gold}>AZURE</text><text x={0} y={46} textAnchor="middle" style={BB(32)} fill="#9AF0E0" opacity={on(f, q.opened, 8)}>PAYING CUSTOMERS SINCE FEB 2010</text></Board>
          <Cast who="lawyer" pose={act(f, [[q.s87, 'reachDown', 'smiling'], [q.plans, 'present', 'smiling']])} at={P(1560, 1060, 0.74)} f={f} flip seed={6} />
        </g>
      })()}
      {shot === 'dc' && (() => {
        // # STEP 1: cranes finish a vast hall; the roof lifts to show thousands of humming computers — DATA CENTERS
        const roof = on(f, q.builds, 20)
        return <g>
          <Grad id="mdc-sky" top="#9AC8F0" bottom="#EAF4FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A9A80" />
          <path d="M200 960 V560" stroke={C.sun} strokeWidth={14} /><path d="M200 560 H700" stroke={C.sun} strokeWidth={12} /><path d="M640 560 V680" stroke={INK} strokeWidth={4} />
          <g transform="translate(1100 960)"><rect x={-700} y={-400} width={1400} height={400} fill="#C8D4E4" stroke={INK} strokeWidth={8} />
            {Array.from({ length: 4 }, (_, r) => Array.from({ length: 16 }, (_, k) => <g key={`${r}${k}`}><rect x={-660 + k * 84} y={-370 + r * 90} width={70} height={74} fill="#1E2A3E" stroke={INK} strokeWidth={2} opacity={roof} /><circle cx={-640 + k * 84} cy={-350 + r * 90} r={5} fill={(r + k + Math.floor(f / 5)) % 3 ? '#5AE08A' : '#7AF0C8'} opacity={roof} /></g>))}
            <g transform={`translate(0 ${-400 - roof * 200}) rotate(${-roof * 3})`}><rect x={-720} y={-40} width={1440} height={40} fill="#8A9AB0" stroke={INK} strokeWidth={6} /></g></g>
          <Board x={1100} y={140} w={620} h={100} c={C.navy} o={on(f, q.one, 8)}><text x={0} y={36} textAnchor="middle" style={BB(60)} fill={C.gold}>STEP 1 · DATA CENTERS</text></Board>
        </g>
      })()}
      {shot === 'shop' && (() => {
        // # STEP 2: a little online shop (laptop storefront) needs computers; instead of buying a pile of servers (crossed out)
        //   a glowing cable runs over the internet to rented machines in the Microsoft hall
        const rent = on(f, q.rents, 16)
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform="translate(420 760)"><rect x={-260} y={-360} width={520} height={360} fill="#FFE0E8" stroke={INK} strokeWidth={6} /><path d="M-280 -360 L-240 -440 H240 L280 -360 Z" fill="#F25A7A" stroke={INK} strokeWidth={6} /><text y={-390} textAnchor="middle" style={BB(40)} fill="#FFFFFF">ONLINE SHOP</text><rect x={-180} y={-300} width={360} height={220} rx={10} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><rect x={-164} y={-286} width={328} height={190} fill="#FFFFFF" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-150 + (k % 3) * 104} y={-270 + Math.floor(k / 3) * 90} width={92} height={78} fill={MINI_C[k]} opacity={0.5} />)}</g>
          <g transform="translate(960 760)" opacity={on(f, q.buying, 8) * (1 - rent * 0.6)}>{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-120 + (k % 3) * 80} y={-120 - Math.floor(k / 3) * 120} width={70} height={110} fill="#1E2A3E" stroke={INK} strokeWidth={3} />)}<path d="M-160 -300 L160 20 M160 -300 L-160 20" stroke={C.red} strokeWidth={14} opacity={on(f, q.instead, 8)} /></g>
          <g transform="translate(1560 760)"><rect x={-260} y={-380} width={520} height={380} fill="#C8D4E4" stroke={INK} strokeWidth={6} /><text y={-400} textAnchor="middle" style={BB(36)} fill={INK}>MICROSOFT'S MACHINES</text>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-220 + (k % 6) * 74} y={-340 + Math.floor(k / 6) * 170} width={60} height={150} fill={k < 3 && rent > 0.5 ? '#2A8A6A' : '#1E2A3E'} stroke={INK} strokeWidth={2} />)}</g>
          <path d="M600 500 Q1000 200 1360 480" stroke="#2AA4F0" strokeWidth={10} fill="none" strokeDasharray="30 18" strokeDashoffset={-f * 4} opacity={rent} />
          <Tag x={1000} y={200} t="RENTED OVER THE INTERNET" s={0.8} fill="#B8F0A0" o={on(f, q.internet, 8)} />
          <Tag x={420} y={200} t="STEP 2 · A SHOP NEEDS COMPUTERS" s={0.65} fill={C.paper} o={on(f, q.two, 8)} />
          <Cast who="hero" pose={act(f, [[q.s91, 'present', 'smiling'], [q.instead, 'crossNoA', 'smiling', 'crossNoB', 8], [q.rents, 'thumbsUp', 'smiling']])} at={P(780, FL + 80, 0.7)} f={f} />
        </g>
      })()}
      {shot === 'dial' && (() => {
        // # STEP 3: a sale-day dial — SALE! crowds → many machines glow; QUIET → just two glow
        const busy = f < q.quiet
        const n = busy ? Math.round(lerp(3, 12, on(f, q.more, 20))) : Math.round(lerp(12, 2, on(f, q.less, 20)))
        return <g>
          <rect width={W} height={H} fill={busy ? '#FFF0D8' : '#E8EEF4'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill={busy ? '#C8A87A' : '#A8B4C0'} />
          <g transform="translate(500 620)"><rect x={-300} y={-300} width={600} height={340} rx={16} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-280} y={-280} width={560} height={300} fill="#FFFFFF" /><text y={-140} textAnchor="middle" style={BB(80)} fill={busy ? C.red : C.grey}>{busy ? 'SALE!' : 'QUIET DAY'}</text>
            {busy && Array.from({ length: 10 }, (_, k) => <Mini key={k} x={-250 + k * 55} y={0} s={1.6} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 6} />)}</g>
          <g transform="translate(1360 760)"><rect x={-320} y={-400} width={640} height={400} fill="#C8D4E4" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-280 + (k % 6) * 94} y={-360 + Math.floor(k / 6) * 180} width={80} height={160} fill={k < n ? '#2AC88A' : '#1E2A3E'} stroke={INK} strokeWidth={3} />)}</g>
          <Board x={1360} y={180} w={520} h={140} c="#0A1E2A"><text x={0} y={-10} textAnchor="middle" style={BB(40)} fill="#9AF0E0">STEP 3 · RENTED</text><text x={0} y={50} textAnchor="middle" style={BB(60)} fill={C.gold}>{n} MACHINES</text></Board>
        </g>
      })()}
      {shot === 'meter' && (() => {
        // # STEP 4: an electricity-style meter spinning only while machines work; the bill prints just that; a toolbox, a new
        //   server and a repair van all crossed out (never buy · fix · replace); coins flow back to the Microsoft hall
        const kwh = Math.round(span(f, q.pays, q.s95) * 380)
        const tail = f >= q.s95
        return <g>
          <rect width={W} height={H} fill="#EEF4F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B0C0B8" />
          <g transform="translate(480 480)"><rect x={-220} y={-280} width={440} height={560} rx={30} fill="#E8E8E0" stroke={INK} strokeWidth={8} /><circle cy={-80} r={150} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M0 -80 L0 -200" stroke={C.red} strokeWidth={8} transform={`rotate(${f * 6} 0 -80)`} /><rect x={-160} y={110} width={320} height={80} rx={8} fill="#0A1408" /><text y={166} textAnchor="middle" style={BB(56)} fill="#5AE08A">{String(kwh).padStart(4, '0')} HRS</text></g>
          {!tail && <g transform={`translate(1160 520) scale(${pop(f, q.s94)})`}><rect x={-200} y={-240} width={400} height={480} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-170} textAnchor="middle" style={BB(44)} fill={INK}>YOUR BILL</text><text y={-90} textAnchor="middle" style={BB(32)} fill={C.grey}>ONLY WHAT YOU USED</text><text y={40} textAnchor="middle" style={BB(90)} fill={INK}>${(kwh * 1.2).toFixed(0)}</text></g>}
          {tail && <g>{[['BUY', q.buy], ['FIX', q.fix], ['REPLACE', q.replace]].map(([t, at], k) => <g key={t as string} transform={`translate(${1000 + k * 280} 420)`}><rect x={-110} y={-90} width={220} height={180} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text><path d="M-90 -70 L90 70 M90 -70 L-90 70" stroke={C.red} strokeWidth={12} opacity={on(f, at as number, 6)} /></g>)}
            <Tag x={1280} y={700} t="NEVER A SINGLE MACHINE" s={0.8} fill={C.paper} o={on(f, q.machine, 8)} /></g>}
          {f >= q.s96 && <g>{Array.from({ length: 8 }, (_, k) => { const t = ((f - q.s96) / 30 + k / 8) % 1; return <Coin key={k} x={lerp(700, 1700, t)} y={900 - Math.sin(t * Math.PI) * 160} s={0.6} /> })}<Tag x={1280} y={960} t="MICROSOFT EARNS EVERY TIME" s={0.8} fill="#B8F0A0" o={on(f, q.earns, 8)} /></g>}
          <Board x={480} y={110} w={480} h={90} c={C.navy} o={on(f, q.four, 8)}><text x={0} y={32} textAnchor="middle" style={BB(50)} fill={C.gold}>STEP 4 · PAY PER USE</text></Board>
        </g>
      })()}
      <WGrade id="mcd" tint="#9AD4FF" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s87 - 4} /><Flash f={f} at={q.s89 - 4} /><Flash f={f} at={q.s91 - 4} /><Flash f={f} at={q.s93 - 4} /><Flash f={f} at={q.s94 - 4} /><Flash f={f} at={q.s95} />
    </g>
  )
}

export const MSX_C = [
  makePiece('ms-win95', 'Alive redraw, s56–s60: August 1995 launch night — searchlights over a COMPUTER SHOP · OPEN AT MIDNIGHT, a long queue, blue boxes flying out as a counter races past 1,000,000 copies in 4 days; a WINDOWS box beside an OFFICE box that pops open WORD (a letter) and EXCEL (a grid), WRITING · NUMBERS; an open-plan office where row after row of desks light up with window tiles, ON ALMOST EVERY DESK AT WORK, then a storm cloud with lightning rolls over: A BRAND NEW PROBLEM', {
    mood: 'light', Component: Win95, beats: Object.values(K5), sfx: [['s57:days', 'pop', 0.05], ['s60:problem', 'tick', 0.05]] }),
  makePiece('ms-court', 'Alive redraw, s61–s71: May 1998, lawyers march up marble court steps past 20 state flags, U.S. GOVERNMENT + 20 STATES v. MICROSOFT; the web browser as a front door to NEWS / SHOP / MAIL; a Windows box with an INTERNET EXPLORER door bolted inside; two giant blue hands squeezing a small NETSCAPE door, USING ITS GRIP ON WINDOWS TO SQUEEZE OUT A RIVAL; 2000 a gavel slams and the MICROSOFT hall saws in two, WINDOWS | EVERYTHING ELSE · OFFICE; APPEALED stamp, June 2001 the BREAKUP ORDER torn in half; SETTLEMENT: share technical details, outside checks, 5 years, the hall rejoined ONE PIECE; a blue starred EU banner and a €497M fine', {
    mood: 'light', Component: Court, beats: Object.values(KC), sfx: [['s65:ruled', 'tick', 0.05], ['s68:threw', 'pop', 0.05], ['s71:fined', 'tick', 0.05]] }),
  makePiece('ms-phones', 'Alive redraw, s72–s84: the courtroom shrinks (NOT HERE) as a giant jeans pocket rises with a glowing phone, THE BIGGEST DANGER; January 2000 a CHIEF EXECUTIVE nameplate slides across a desk from BILL GATES to STEVE BALLMER; WINDOWS and OFFICE pipes pouring coins, PLENTY OF MONEY; THE NEXT BIG COMPUTER — a giant phone, then a street crowd on phones tagged APPLE / GOOGLE, NOT MICROSOFT, a lonely Microsoft phone, NEVER CAUGHT UP; 2013 a NOKIA phone factory deal, CLOSED · APRIL 2014 $7.2B, the conveyor jams, IT DIDN\'T WORK; 2015 an ACCOUNTS book where PHONE BUSINESS is erased to −$7.6B with A WRITE-DOWN explained; the SMARTPHONE GENERATION train pulling away from the reaching CEO, STILL RICH — BUT MISSED A GENERATION', {
    mood: 'light', Component: Phones, beats: Object.values(KP), sfx: [['s80:closed', 'pop', 0.05], ['s81:work', 'tick', 0.05], ['s82:wrote', 'tick', 0.05]] }),
  makePiece('ms-cloud', 'Alive redraw, s85–s96: a compass needle swinging to a new direction, FEBRUARY 2014 a NEW CEO · SATYA NADELLA waves; a cloud token dropped into the centre of a planning table, AZURE — PAYING CUSTOMERS SINCE FEB 2010; STEP 1 · DATA CENTERS: cranes and a vast hall whose roof lifts on rows of blinking computers; STEP 2: an ONLINE SHOP crosses out buying its own servers and links over the internet to MICROSOFT\'S MACHINES, RENTED OVER THE INTERNET; STEP 3: a SALE! screen lights 12 rented machines, a QUIET DAY drops to 2; STEP 4 · PAY PER USE: a spinning usage meter and YOUR BILL — ONLY WHAT YOU USED; BUY / FIX / REPLACE crossed out, NEVER A SINGLE MACHINE; coins arc back, MICROSOFT EARNS EVERY TIME', {
    mood: 'light', Component: Cloud, beats: Object.values(KL), sfx: [['s88:azure', 'pop', 0.05], ['s96:earns', 'pop', 0.05]] }),
]
